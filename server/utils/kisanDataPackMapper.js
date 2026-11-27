/**
 * Mapping, validation, duplicate-key generation, and weather expiry helpers
 * for importing server/data/kisan_corner_data_pack.json into Kisan Corner storage.
 */

const SECTION_CONFIGS = {
    crop_calendar: {
        tableName: 'crop_calendar',
        endpoint: '/api/kisan/crop-calendar'
    },
    mandi_prices: {
        tableName: 'mandi_prices',
        endpoint: '/api/kisan/mandi-prices'
    },
    weather_advisories: {
        tableName: 'weather_advisories',
        endpoint: '/api/kisan/weather'
    },
    crop_production_stats: {
        tableName: 'crop_production_stats',
        endpoint: '/api/kisan/production-stats'
    }
};

function getTodayIST() {
    return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(new Date());
}

function normStr(val) {
    if (val === null || val === undefined) return '';
    return String(val).trim().replace(/\s+/g, ' ').toLowerCase();
}

function parseValidityDates(record) {
    let validFrom = record.valid_from ? String(record.valid_from).trim() : '';
    let validTo = record.valid_to ? String(record.valid_to).trim() : '';

    if ((!validFrom || !validTo) && record.forecast_period) {
        const rangeMatch = String(record.forecast_period).match(/(\d{4}-\d{2}-\d{2})\s*(?:to|–|-)\s*(\d{4}-\d{2}-\d{2})/i);
        if (rangeMatch) {
            if (!validFrom) validFrom = rangeMatch[1];
            if (!validTo) validTo = rangeMatch[2];
        } else {
            const singleDates = String(record.forecast_period).match(/\d{4}-\d{2}-\d{2}/g);
            if (singleDates && singleDates.length > 0) {
                if (!validFrom) validFrom = singleDates[0];
                if (!validTo) validTo = singleDates[singleDates.length - 1];
            }
        }
    }
    return { validFrom, validTo };
}

function enrichWeatherRecord(record, today = getTodayIST()) {
    const { validFrom, validTo } = parseValidityDates(record);
    const isExpired = Boolean(validTo && /^\d{4}-\d{2}-\d{2}$/.test(validTo) && validTo < today);
    return {
        ...record,
        valid_from: validFrom || record.valid_from || '',
        valid_to: validTo || record.valid_to || '',
        is_expired: isExpired,
        status: isExpired ? 'expired' : 'active'
    };
}

function dedupeKeyFor(section, record) {
    switch (section) {
        case 'crop_calendar':
            return [
                normStr(record.crop_name),
                normStr(record.crop_season),
                normStr(record.district)
            ].join('|');

        case 'mandi_prices':
            return [
                normStr(record.commodity),
                normStr(record.variety),
                normStr(record.mandi_name),
                normStr(record.district),
                normStr(record.price_date)
            ].join('|');

        case 'weather_advisories': {
            const { validFrom, validTo } = parseValidityDates(record);
            return [
                normStr(record.title),
                normStr(record.district),
                normStr(record.advisory_date),
                normStr(validFrom || record.forecast_period),
                normStr(validTo)
            ].join('|');
        }

        case 'crop_production_stats':
            return [
                normStr(record.crop_name),
                normStr(record.agricultural_year),
                normStr(record.district),
                normStr(record.geographic_level)
            ].join('|');

        default:
            return JSON.stringify(record);
    }
}

function validateMappedRecord(section, record) {
    if (!record || typeof record !== 'object') {
        return 'Record is not an object';
    }

    switch (section) {
        case 'crop_calendar':
            if (!record.crop_name || !String(record.crop_name).trim()) return 'Missing crop_name';
            if (!record.crop_season || !String(record.crop_season).trim()) return 'Missing crop_season';
            if (!record.sowing_period || !String(record.sowing_period).trim()) return 'Missing sowing_period';
            if (!record.harvesting_period || !String(record.harvesting_period).trim()) return 'Missing harvesting_period';
            if (!record.district || !String(record.district).trim()) return 'Missing district';
            if (!record.source || !String(record.source).trim()) return 'Missing source';
            return null;

        case 'mandi_prices': {
            if (!record.commodity || !String(record.commodity).trim()) return 'Missing commodity';
            if (!record.mandi_name || !String(record.mandi_name).trim()) return 'Missing mandi_name';
            if (!record.district || !String(record.district).trim()) return 'Missing district';
            if (record.modal_price === null || record.modal_price === undefined || Number.isNaN(Number(record.modal_price))) {
                return 'Missing or invalid modal_price';
            }
            if (record.min_price !== null && record.min_price !== undefined && Number.isNaN(Number(record.min_price))) {
                return 'Invalid min_price';
            }
            if (record.max_price !== null && record.max_price !== undefined && Number.isNaN(Number(record.max_price))) {
                return 'Invalid max_price';
            }
            if (!record.price_date || !/^\d{4}-\d{2}-\d{2}$/.test(String(record.price_date))) {
                return 'Missing or invalid ISO price_date (YYYY-MM-DD)';
            }
            if (!['live', 'historical', 'imported'].includes(record.data_type)) {
                return `Invalid data_type "${record.data_type}"`;
            }
            return null;
        }

        case 'weather_advisories':
            if (!record.title || !String(record.title).trim()) return 'Missing title';
            if (!record.district || !String(record.district).trim()) return 'Missing district';
            if (!record.source || !String(record.source).trim()) return 'Missing source';
            if (record.advisory_date && !/^\d{4}-\d{2}-\d{2}$/.test(String(record.advisory_date))) {
                return 'Invalid advisory_date';
            }
            return null;

        case 'crop_production_stats':
            if (!record.crop_name || !String(record.crop_name).trim()) return 'Missing crop_name';
            if (!record.agricultural_year || !String(record.agricultural_year).trim()) return 'Missing agricultural_year';
            if (!record.district || !String(record.district).trim()) return 'Missing district';
            if (!['Village', 'Block', 'District', 'State'].includes(record.geographic_level)) {
                return `Invalid geographic_level "${record.geographic_level}"`;
            }
            if (record.production === null || record.production === undefined || String(record.production).trim() === '') {
                return 'Missing production';
            }
            return null;

        default:
            return `Unknown section "${section}"`;
    }
}

function mapCropCalendarRecord(raw, preparedOn) {
    if (!raw || typeof raw !== 'object') return { error: 'Invalid cropCalendar entry' };

    const extraUrls = [];
    if (raw.additionalSourceUrl) extraUrls.push(`Additional source: ${raw.additionalSourceUrl}`);
    if (raw.harvestSourceUrl) extraUrls.push(`Harvest reference: ${raw.harvestSourceUrl}`);

    const baseAdvisory = raw.advisory ? String(raw.advisory).trim() : '';
    const advisory = extraUrls.length > 0
        ? (baseAdvisory ? `${baseAdvisory}\n${extraUrls.join(' | ')}` : extraUrls.join(' | '))
        : baseAdvisory;

    const mapped = {
        crop_name: raw.cropName ? String(raw.cropName).trim() : '',
        crop_season: raw.cropSeason ? String(raw.cropSeason).trim() : '',
        district: raw.district ? String(raw.district).trim() : '',
        sowing_period: raw.sowingPeriod ? String(raw.sowingPeriod).trim() : '',
        growth_stages: '',
        harvesting_period: raw.harvestingPeriod ? String(raw.harvestingPeriod).trim() : '',
        recommended_varieties: raw.recommendedVarieties ? String(raw.recommendedVarieties).trim() : '',
        estimated_yield: raw.estimatedYield !== null && raw.estimatedYield !== undefined
            ? String(raw.estimatedYield).trim()
            : '',
        advisory,
        reporting_year: '',
        source: raw.source ? String(raw.source).trim() : '',
        source_url: raw.sourceUrl ? String(raw.sourceUrl).trim() : '',
        last_updated_date: preparedOn || '',
        is_verified: true
    };

    const err = validateMappedRecord('crop_calendar', mapped);
    return err ? { error: err } : { record: mapped };
}

function mapMandiPriceRecord(raw, preparedOn) {
    if (!raw || typeof raw !== 'object') return { error: 'Invalid mandiPrices entry' };

    const arrivalDate = raw.arrivalDate ? String(raw.arrivalDate).trim() : '';
    const refDate = preparedOn || getTodayIST();
    // Never mark static pack rates as 'live'; distinguish latest-pack date ('imported') vs older arrival dates ('historical')
    const dataType = arrivalDate && arrivalDate < refDate ? 'historical' : 'imported';

    const mapped = {
        commodity: raw.commodity ? String(raw.commodity).trim() : '',
        variety: raw.variety ? String(raw.variety).trim() : '',
        mandi_name: raw.market ? String(raw.market).trim() : '',
        district: raw.district ? String(raw.district).trim() : '',
        min_price: raw.minPrice !== null && raw.minPrice !== undefined ? Number(raw.minPrice) : null,
        max_price: raw.maxPrice !== null && raw.maxPrice !== undefined ? Number(raw.maxPrice) : null,
        modal_price: raw.modalPrice !== null && raw.modalPrice !== undefined ? Number(raw.modalPrice) : null,
        price_unit: raw.unit ? String(raw.unit).trim() : 'INR/quintal',
        price_date: arrivalDate,
        source: raw.source ? String(raw.source).trim() : '',
        source_url: raw.sourceUrl ? String(raw.sourceUrl).trim() : '',
        data_type: dataType,
        is_verified: true
    };

    const err = validateMappedRecord('mandi_prices', mapped);
    return err ? { error: err } : { record: mapped };
}

function mapWeatherAdvisoryRecord(raw) {
    if (!raw || typeof raw !== 'object') return { error: 'Invalid weatherAdvisories entry' };

    const validFrom = raw.validFrom ? String(raw.validFrom).trim() : '';
    const validTo = raw.validTo ? String(raw.validTo).trim() : '';
    const forecastPeriod = (validFrom && validTo) ? `${validFrom} to ${validTo}` : (validFrom || validTo || '');

    const category = raw.category ? String(raw.category).trim() : 'general';
    const severity = raw.severity ? String(raw.severity).trim() : '';
    const crop = raw.crop ? String(raw.crop).trim() : '';
    const details = raw.details ? String(raw.details).trim() : '';

    const prefixParts = [];
    if (crop) prefixParts.push(`Crop focus: ${crop}`);
    if (severity) prefixParts.push(`Severity: ${severity}`);
    const description = prefixParts.length > 0
        ? `${prefixParts.join(' | ')}. ${details}`.trim()
        : details;

    // Only populate the alert warning banner field when the record is an actual warning
    const isWarning = category.toLowerCase().includes('warning') ||
        (severity && !severity.toLowerCase().includes('general'));

    const mapped = enrichWeatherRecord({
        district: raw.district ? String(raw.district).trim() : '',
        block_name: '',
        advisory_type: category,
        title: raw.title ? String(raw.title).trim() : '',
        description,
        temperature_min: '',
        temperature_max: '',
        rainfall_info: '',
        warnings: isWarning ? severity : '',
        forecast_period: forecastPeriod,
        valid_from: validFrom,
        valid_to: validTo,
        crop,
        severity,
        source: raw.source ? String(raw.source).trim() : '',
        source_url: raw.sourceUrl ? String(raw.sourceUrl).trim() : '',
        advisory_date: raw.advisoryDate ? String(raw.advisoryDate).trim() : null,
        is_verified: true
    });

    const err = validateMappedRecord('weather_advisories', mapped);
    return err ? { error: err } : { record: mapped };
}

function mapProductionStatRecord(raw, preparedOn) {
    if (!raw || typeof raw !== 'object') return { error: 'Invalid productionStats entry' };

    const district = raw.district ? String(raw.district).trim() : '';
    const isStateLevel = district.toLowerCase().includes('state-level') ||
        district.toLowerCase() === 'uttar pradesh';
    const geographicLevel = isStateLevel ? 'State' : 'District';

    const rawYear = raw.year ? String(raw.year).trim() : '';
    const season = raw.season ? String(raw.season).trim() : '';
    const agriculturalYear = season && !rawYear.toLowerCase().includes(season.toLowerCase())
        ? `${rawYear} (${season})`
        : rawYear;

    const hasArea = raw.areaHa !== null && raw.areaHa !== undefined && raw.areaHa !== '';
    const hasYield = raw.yieldKgPerHa !== null && raw.yieldKgPerHa !== undefined && raw.yieldKgPerHa !== '';

    const mapped = {
        crop_name: raw.cropName ? String(raw.cropName).trim() : '',
        agricultural_year: agriculturalYear,
        cultivated_area: hasArea ? String(raw.areaHa) : '',
        production: raw.productionTonnes !== null && raw.productionTonnes !== undefined
            ? String(raw.productionTonnes)
            : '',
        yield: hasYield ? String(raw.yieldKgPerHa) : '',
        area_unit: hasArea ? 'Hectares' : '',
        production_unit: 'Tonnes',
        yield_unit: hasYield ? 'Kg/Hectare' : '',
        district,
        geographic_level: geographicLevel,
        source: raw.source ? String(raw.source).trim() : '',
        source_url: raw.sourceUrl ? String(raw.sourceUrl).trim() : '',
        reporting_date: preparedOn || '',
        is_verified: true
    };

    const err = validateMappedRecord('crop_production_stats', mapped);
    return err ? { error: err } : { record: mapped };
}

function mapStateAdvanceEstimateRecord(raw, preparedOn) {
    if (!raw || typeof raw !== 'object') return { error: 'Invalid stateProductionOnly entry' };

    const district = raw.district ? String(raw.district).trim() : '';
    const hasArea = raw.areaHa !== null && raw.areaHa !== undefined && raw.areaHa !== '';
    const hasYield = raw.yieldKgPerHa !== null && raw.yieldKgPerHa !== undefined && raw.yieldKgPerHa !== '';
    const hasProd = raw.productionLakhTonnes !== null && raw.productionLakhTonnes !== undefined && raw.productionLakhTonnes !== '';

    const mapped = {
        crop_name: raw.cropName ? String(raw.cropName).trim() : '',
        agricultural_year: raw.year ? String(raw.year).trim() : '',
        cultivated_area: hasArea ? String(raw.areaHa) : '',
        production: hasProd ? String(raw.productionLakhTonnes) : '',
        yield: hasYield ? String(raw.yieldKgPerHa) : '',
        area_unit: hasArea ? 'Hectares' : '',
        production_unit: 'Lakh Tonnes',
        yield_unit: hasYield ? 'Kg/Hectare' : '',
        district,
        geographic_level: 'State',
        source: raw.source ? String(raw.source).trim() : 'Uttar Pradesh State-level 2025-26 2nd Advance Estimate',
        source_url: raw.sourceUrl ? String(raw.sourceUrl).trim() : '',
        reporting_date: preparedOn || '',
        is_verified: true
    };

    const err = validateMappedRecord('crop_production_stats', mapped);
    return err ? { error: err } : { record: mapped };
}

function mapDataPack(pack) {
    const preparedOn = (pack && pack.metadata && pack.metadata.prepared_on) || getTodayIST();
    const sections = {
        crop_calendar: { records: [], rejected: [] },
        mandi_prices: { records: [], rejected: [] },
        weather_advisories: { records: [], rejected: [] },
        production_stats_general: { records: [], rejected: [] },
        production_stats_state_2025_26: { records: [], rejected: [] }
    };

    (Array.isArray(pack.cropCalendar) ? pack.cropCalendar : []).forEach((item, index) => {
        const res = mapCropCalendarRecord(item, preparedOn);
        if (res.error) sections.crop_calendar.rejected.push({ index, reason: res.error, item });
        else sections.crop_calendar.records.push(res.record);
    });

    (Array.isArray(pack.mandiPrices) ? pack.mandiPrices : []).forEach((item, index) => {
        const res = mapMandiPriceRecord(item, preparedOn);
        if (res.error) sections.mandi_prices.rejected.push({ index, reason: res.error, item });
        else sections.mandi_prices.records.push(res.record);
    });

    (Array.isArray(pack.weatherAdvisories) ? pack.weatherAdvisories : []).forEach((item, index) => {
        const res = mapWeatherAdvisoryRecord(item);
        if (res.error) sections.weather_advisories.rejected.push({ index, reason: res.error, item });
        else sections.weather_advisories.records.push(res.record);
    });

    (Array.isArray(pack.productionStats) ? pack.productionStats : []).forEach((item, index) => {
        const res = mapProductionStatRecord(item, preparedOn);
        if (res.error) sections.production_stats_general.rejected.push({ index, reason: res.error, item });
        else sections.production_stats_general.records.push(res.record);
    });

    (Array.isArray(pack.stateProductionOnly2025_26SecondAdvanceEstimates)
        ? pack.stateProductionOnly2025_26SecondAdvanceEstimates
        : []).forEach((item, index) => {
        const res = mapStateAdvanceEstimateRecord(item, preparedOn);
        if (res.error) sections.production_stats_state_2025_26.rejected.push({ index, reason: res.error, item });
        else sections.production_stats_state_2025_26.records.push(res.record);
    });

    return { preparedOn, sections };
}

module.exports = {
    SECTION_CONFIGS,
    getTodayIST,
    parseValidityDates,
    enrichWeatherRecord,
    dedupeKeyFor,
    validateMappedRecord,
    mapDataPack
};
