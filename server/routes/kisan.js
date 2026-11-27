/**
 * Village Hub — Kisan Corner API Routes
 * Handles: Crop Calendar, Mandi Prices, Weather Advisories, Crop Production Stats
 */
const express = require('express');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const {
    supabaseAdmin,
    isConfigured,
    isAvailable,
    isAdminAvailable,
    getReadClient,
    isFallbackError
} = require('../config/supabase');
const { JsonStore } = require('../config/db');
const {
    SECTION_CONFIGS,
    getTodayIST,
    enrichWeatherRecord,
    dedupeKeyFor,
    validateMappedRecord
} = require('../utils/kisanDataPackMapper');

const router = express.Router();

const isSchemaError = (err) => isFallbackError(err);
const normalizeItem = (item) => (item ? { ...item, id: item.id || item._id } : item);

// Strip non-SQL metadata fields if inserting/updating against Supabase SQL tables
const SQL_COLUMNS = {
    crop_calendar: ['crop_name', 'crop_season', 'sowing_period', 'growth_stages', 'harvesting_period',
        'recommended_varieties', 'estimated_yield', 'advisory', 'district', 'reporting_year',
        'source', 'source_url', 'last_updated_date', 'is_verified', 'updated_by'],
    mandi_prices: ['commodity', 'variety', 'mandi_name', 'district', 'min_price', 'max_price',
        'modal_price', 'price_unit', 'price_date', 'source', 'source_url', 'data_type', 'is_verified', 'updated_by'],
    weather_advisories: ['district', 'block_name', 'advisory_type', 'title', 'description',
        'temperature_min', 'temperature_max', 'rainfall_info', 'warnings', 'forecast_period',
        'source', 'source_url', 'advisory_date', 'is_verified', 'updated_by'],
    crop_production_stats: ['crop_name', 'agricultural_year', 'cultivated_area', 'production', 'yield',
        'area_unit', 'production_unit', 'yield_unit', 'district', 'geographic_level',
        'source', 'source_url', 'reporting_date', 'is_verified', 'updated_by']
};

const pickSqlFields = (tableName, record) => {
    const cols = SQL_COLUMNS[tableName] || Object.keys(record);
    const out = {};
    cols.forEach(c => {
        if (record[c] !== undefined) out[c] = record[c];
    });
    return out;
};

const useSupabase = () => Boolean(isConfigured && isAdminAvailable());

// Persist expired state in JsonStore when a weather advisory's validity period has passed
const syncWeatherExpiryInStore = (store, today) => {
    const rawItems = store.getAll();
    let changed = false;
    const updated = rawItems.map(item => {
        const enriched = enrichWeatherRecord(item, today);
        if (item.is_expired !== enriched.is_expired || item.status !== enriched.status) {
            changed = true;
            return {
                ...item,
                valid_from: enriched.valid_from,
                valid_to: enriched.valid_to,
                is_expired: enriched.is_expired,
                status: enriched.status,
                updatedAt: new Date().toISOString()
            };
        }
        return item;
    });
    if (changed) {
        store._write(updated);
    }
    return updated.map(item => enrichWeatherRecord(normalizeItem(item), today));
};

// Generic CRUD builder for a Supabase table with JsonStore fallback
const crudFor = (tableName, allowedFields) => {
    const store = new JsonStore(tableName);

    const pickFields = (body) => {
        const data = {};
        allowedFields.forEach(f => {
            if (body[f] !== undefined) data[f] = body[f];
        });
        return data;
    };

    const filterAndSort = (items, query) => {
        const today = getTodayIST();
        let list = items.map(normalizeItem);

        if (tableName === 'weather_advisories') {
            list = list.map(item => enrichWeatherRecord(item, today));
        }

        if (query.district) {
            const d = String(query.district).trim();
            if (tableName === 'weather_advisories' && d.toLowerCase() === 'west uttar pradesh') {
                list = list.filter(i => i.district && i.district.toLowerCase().includes('west uttar pradesh'));
            } else if (tableName === 'crop_calendar' && ['all western up', 'western up'].includes(d.toLowerCase())) {
                // Match both "All Western UP" and "Western UP" regional crop calendar entries
                list = list.filter(i =>
                    i.district && ['all western up', 'western up'].includes(i.district.toLowerCase())
                );
            } else if (tableName === 'crop_calendar') {
                // Regional Western UP crop calendar records apply across Western UP districts
                list = list.filter(i =>
                    i.district === d ||
                    (i.district && ['all western up', 'western up'].includes(i.district.toLowerCase()))
                );
            } else {
                list = list.filter(i => i.district === d);
            }
        }

        if (query.crop_name) {
            const cn = String(query.crop_name).toLowerCase();
            list = list.filter(i => i.crop_name && i.crop_name.toLowerCase().includes(cn));
        }

        const season = query.crop_season || query.season;
        if (season) {
            const s = String(season).toLowerCase();
            list = list.filter(i => i.crop_season && i.crop_season.toLowerCase().includes(s));
        }

        if (query.commodity) {
            const comm = String(query.commodity).toLowerCase();
            list = list.filter(i => i.commodity && i.commodity.toLowerCase().includes(comm));
        }

        if (query.geographic_level) {
            list = list.filter(i => i.geographic_level === query.geographic_level);
        }

        if (query.search) {
            const s = String(query.search).toLowerCase();
            list = list.filter(i =>
                (i.crop_name && i.crop_name.toLowerCase().includes(s)) ||
                (i.district && i.district.toLowerCase().includes(s)) ||
                (i.commodity && i.commodity.toLowerCase().includes(s)) ||
                (i.mandi_name && i.mandi_name.toLowerCase().includes(s)) ||
                (i.title && i.title.toLowerCase().includes(s))
            );
        }

        if (tableName === 'weather_advisories') {
            if (query.active_only === 'true' || query.status === 'active') {
                list = list.filter(i => !i.is_expired);
            } else if (query.status === 'expired') {
                list = list.filter(i => i.is_expired);
            }
            list.sort((a, b) => {
                if (a.is_expired !== b.is_expired) return a.is_expired ? 1 : -1;
                const advCmp = String(b.advisory_date || '').localeCompare(String(a.advisory_date || ''));
                if (advCmp !== 0) return advCmp;
                const vfCmp = String(a.valid_from || '').localeCompare(String(b.valid_from || ''));
                if (vfCmp !== 0) return vfCmp;
                return String(a.district || '').localeCompare(String(b.district || ''));
            });
        }

        if (tableName === 'mandi_prices') {
            list.sort((a, b) => {
                const dateCmp = String(b.price_date || '').localeCompare(String(a.price_date || ''));
                if (dateCmp !== 0) return dateCmp;
                return String(a.district || '').localeCompare(String(b.district || '')) ||
                    String(a.commodity || '').localeCompare(String(b.commodity || ''));
            });
        }

        return list;
    };

    return {
        store,
        pickFields,

        // GET all records with optional filters
        getAll: async (req, res) => {
            try {
                const readClient = getReadClient();
                if (isConfigured && readClient && isAvailable()) {
                    let query = readClient.from(tableName).select('*');
                    if (req.query.district && tableName !== 'crop_calendar' && tableName !== 'weather_advisories') {
                        query = query.eq('district', req.query.district);
                    }
                    if (req.query.crop_name) query = query.ilike('crop_name', `%${req.query.crop_name}%`);
                    const season = req.query.crop_season || req.query.season;
                    if (season) query = query.ilike('crop_season', `%${season}%`);
                    if (req.query.commodity) query = query.ilike('commodity', `%${req.query.commodity}%`);
                    if (req.query.geographic_level) query = query.eq('geographic_level', req.query.geographic_level);
                    const { data, error } = await query.order('id', { ascending: true });
                    if (!error) {
                        if (data && data.length > 0) {
                            const filtered = filterAndSort(data, req.query);
                            return res.json({ success: true, data: filtered, count: filtered.length });
                        }
                        // If table in Supabase has 0 rows (unseeded) while local JSON dataset exists, serve local JSON cleanly
                        if (store.getAll().length > 0) {
                            const { count: totalRows, error: cntErr } = await readClient
                                .from(tableName)
                                .select('id', { count: 'exact', head: true });
                            if (!cntErr && totalRows > 0) {
                                return res.json({ success: true, data: [], count: 0 });
                            }
                        } else {
                            return res.json({ success: true, data: [], count: 0 });
                        }
                    } else if (!isSchemaError(error)) {
                        throw error;
                    }
                }

                // Fallback to local JsonStore
                const today = getTodayIST();
                const raw = tableName === 'weather_advisories'
                    ? syncWeatherExpiryInStore(store, today)
                    : store.getAll();
                const items = filterAndSort(raw, req.query);
                return res.json({ success: true, data: items, count: items.length });
            } catch (error) {
                return res.status(500).json({ success: false, message: error.message });
            }
        },

        // GET single record
        getOne: async (req, res) => {
            try {
                const { id } = req.params;
                const today = getTodayIST();
                const readClient = getReadClient();
                if (isConfigured && readClient && isAvailable()) {
                    const { data, error } = await readClient.from(tableName).select('*').eq('id', id).maybeSingle();
                    if (!error && data) {
                        const normalized = tableName === 'weather_advisories' ? enrichWeatherRecord(data, today) : data;
                        return res.json({ success: true, data: normalized });
                    }
                    if (error && !isSchemaError(error) && String(error.code) !== '22P02') {
                        throw error;
                    }
                }

                if (tableName === 'weather_advisories') syncWeatherExpiryInStore(store, today);
                const item = store.getById(id);
                if (!item) return res.status(404).json({ success: false, message: 'Record not found' });
                const normalized = normalizeItem(item);
                return res.json({
                    success: true,
                    data: tableName === 'weather_advisories' ? enrichWeatherRecord(normalized, today) : normalized
                });
            } catch (error) {
                return res.status(500).json({ success: false, message: error.message });
            }
        },

        // POST create record (admin only)
        create: async (req, res) => {
            try {
                let record = pickFields(req.body);
                if (req.user) record.updated_by = req.user.email || req.user.id;
                if (tableName === 'weather_advisories') {
                    record = enrichWeatherRecord(record, getTodayIST());
                }

                if (useSupabase()) {
                    const sqlRecord = pickSqlFields(tableName, record);
                    const { data, error } = await supabaseAdmin.from(tableName).insert(sqlRecord).select().single();
                    if (!error) {
                        const out = tableName === 'weather_advisories' ? enrichWeatherRecord(data, getTodayIST()) : data;
                        return res.status(201).json({ success: true, data: out });
                    }
                    if (!isSchemaError(error)) throw error;
                }

                const created = store.create(record);
                const out = normalizeItem(created);
                return res.status(201).json({
                    success: true,
                    data: tableName === 'weather_advisories' ? enrichWeatherRecord(out, getTodayIST()) : out
                });
            } catch (error) {
                return res.status(500).json({ success: false, message: error.message });
            }
        },

        // PUT update record (admin only)
        update: async (req, res) => {
            try {
                const { id } = req.params;
                const record = pickFields(req.body);
                if (req.user) record.updated_by = req.user.email || req.user.id;

                if (useSupabase()) {
                    const sqlRecord = pickSqlFields(tableName, record);
                    const { data, error } = await supabaseAdmin.from(tableName).update(sqlRecord).eq('id', id).select().maybeSingle();
                    if (!error) {
                        if (!data) return res.status(404).json({ success: false, message: 'Record not found' });
                        const out = tableName === 'weather_advisories' ? enrichWeatherRecord(data, getTodayIST()) : data;
                        return res.json({ success: true, data: out });
                    }
                    if (!isSchemaError(error)) throw error;
                }

                const updated = store.update(id, record);
                if (!updated) return res.status(404).json({ success: false, message: 'Record not found' });
                const normalized = normalizeItem(updated);
                return res.json({
                    success: true,
                    data: tableName === 'weather_advisories' ? enrichWeatherRecord(normalized, getTodayIST()) : normalized
                });
            } catch (error) {
                return res.status(500).json({ success: false, message: error.message });
            }
        },

        // DELETE record (admin only)
        remove: async (req, res) => {
            try {
                const { id } = req.params;
                if (useSupabase()) {
                    try {
                        const { data, error } = await supabaseAdmin.from(tableName).delete().eq('id', id).select();
                        if (!error && data && data.length > 0) {
                            return res.json({ success: true, message: 'Record deleted' });
                        }
                    } catch (_) {}
                }

                const deleted = store.delete(id);
                if (deleted) {
                    return res.json({ success: true, message: 'Record deleted' });
                }
                return res.json({ success: true, message: 'Record deleted or already removed' });
            } catch (error) {
                return res.status(500).json({ success: false, message: error.message });
            }
        }
    };
};

// --- Crop Calendar ---
const cropCalendarFields = ['crop_name', 'crop_season', 'sowing_period', 'growth_stages', 'harvesting_period',
    'recommended_varieties', 'estimated_yield', 'advisory', 'district', 'reporting_year',
    'source', 'source_url', 'last_updated_date', 'is_verified'];
const cropCalendar = crudFor('crop_calendar', cropCalendarFields);

router.get('/crop-calendar', cropCalendar.getAll);
router.get('/crop-calendar/:id', cropCalendar.getOne);
router.post('/crop-calendar', [auth, admin], cropCalendar.create);
router.put('/crop-calendar/:id', [auth, admin], cropCalendar.update);
router.delete('/crop-calendar/:id', [auth, admin], cropCalendar.remove);

// --- Mandi Prices ---
const mandiFields = ['commodity', 'variety', 'mandi_name', 'district', 'min_price', 'max_price',
    'modal_price', 'price_unit', 'price_date', 'price_type', 'explanation', 'last_checked_at',
    'source', 'source_url', 'data_type', 'is_verified'];
const mandiPrices = crudFor('mandi_prices', mandiFields);

router.get('/mandi-prices', mandiPrices.getAll);
router.get('/mandi-prices/:id', mandiPrices.getOne);
router.post('/mandi-prices', [auth, admin], mandiPrices.create);
router.put('/mandi-prices/:id', [auth, admin], mandiPrices.update);
router.delete('/mandi-prices/:id', [auth, admin], mandiPrices.remove);

// --- Weather Advisories ---
const weatherFields = ['district', 'block_name', 'advisory_type', 'title', 'description',
    'temperature_min', 'temperature_max', 'rainfall_info', 'warnings', 'forecast_period',
    'valid_from', 'valid_to', 'crop', 'severity', 'status', 'is_expired',
    'forecast_condition', 'precipitation_day_pct', 'precipitation_night_pct',
    'air_quality_outlook', 'official_imd_warning', 'warning_scope', 'warning_issued_on',
    'farmer_guidance', 'data_type', 'retrieved_at', 'source_note',
    'source', 'source_url', 'advisory_date', 'is_verified'];
const weatherAdvisories = crudFor('weather_advisories', weatherFields);

router.get('/weather', weatherAdvisories.getAll);
router.get('/weather/:id', weatherAdvisories.getOne);
router.post('/weather', [auth, admin], weatherAdvisories.create);
router.put('/weather/:id', [auth, admin], weatherAdvisories.update);
router.delete('/weather/:id', [auth, admin], weatherAdvisories.remove);

// --- Crop Production Stats ---
const prodFields = ['crop_name', 'agricultural_year', 'cultivated_area', 'production', 'yield',
    'area_unit', 'production_unit', 'yield_unit', 'district', 'geographic_level',
    'source', 'source_url', 'reporting_date', 'is_verified'];
const prodStats = crudFor('crop_production_stats', prodFields);

router.get('/production-stats', prodStats.getAll);
router.get('/production-stats/:id', prodStats.getOne);
router.post('/production-stats', [auth, admin], prodStats.create);
router.put('/production-stats/:id', [auth, admin], prodStats.update);
router.delete('/production-stats/:id', [auth, admin], prodStats.remove);

// --- Idempotent Admin Bulk Import ---
// POST /api/kisan/import (admin only)
// Accepts { section: 'crop_calendar' | 'mandi_prices' | 'weather_advisories' | 'crop_production_stats', records: [...] }
const sectionHandlers = {
    crop_calendar: cropCalendar,
    mandi_prices: mandiPrices,
    weather_advisories: weatherAdvisories,
    crop_production_stats: prodStats
};

router.post('/import', [auth, admin], async (req, res) => {
    try {
        const { section, records } = req.body || {};
        if (!section || !SECTION_CONFIGS[section] || !sectionHandlers[section]) {
            return res.status(400).json({
                success: false,
                message: `Invalid section "${section}". Expected one of: ${Object.keys(sectionHandlers).join(', ')}`
            });
        }
        if (!Array.isArray(records)) {
            return res.status(400).json({ success: false, message: 'records must be an array' });
        }

        const handler = sectionHandlers[section];
        const tableName = SECTION_CONFIGS[section].tableName;
        const today = getTodayIST();

        // Fetch existing records for duplicate detection
        let existing = [];
        if (useSupabase()) {
            const { data, error } = await supabaseAdmin.from(tableName).select('*');
            if (!error) {
                existing = data || [];
            } else if (!isSchemaError(error)) {
                throw error;
            } else {
                existing = handler.store.getAll();
            }
        } else {
            existing = handler.store.getAll();
        }

        const seenKeys = new Set(existing.map(r => dedupeKeyFor(section, r)));
        const toInsert = [];
        const skippedDuplicates = [];
        const rejected = [];

        records.forEach((rawRecord, index) => {
            const picked = handler.pickFields(rawRecord || {});
            if (req.user) picked.updated_by = req.user.email || req.user.id;
            const prepared = section === 'weather_advisories'
                ? enrichWeatherRecord(picked, today)
                : picked;

            const validationError = validateMappedRecord(section, prepared);
            if (validationError) {
                rejected.push({ index, reason: validationError, record: rawRecord });
                return;
            }

            const key = dedupeKeyFor(section, prepared);
            if (seenKeys.has(key)) {
                skippedDuplicates.push({ index, key });
                return;
            }

            seenKeys.add(key);
            toInsert.push(prepared);
        });

        let inserted = [];
        if (toInsert.length > 0) {
            if (useSupabase()) {
                const sqlRows = toInsert.map(r => pickSqlFields(tableName, r));
                const { data, error } = await supabaseAdmin.from(tableName).insert(sqlRows).select();
                if (!error) {
                    inserted = (data || []).map(d =>
                        section === 'weather_advisories' ? enrichWeatherRecord(d, today) : d
                    );
                } else if (!isSchemaError(error)) {
                    throw error;
                } else {
                    inserted = toInsert.map(r => normalizeItem(handler.store.create(r)));
                }
            } else {
                inserted = toInsert.map(r => normalizeItem(handler.store.create(r)));
            }
        }

        return res.status(200).json({
            success: true,
            section,
            imported: inserted.length,
            skipped: skippedDuplicates.length,
            rejectedCount: rejected.length,
            rejected,
            data: inserted
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
