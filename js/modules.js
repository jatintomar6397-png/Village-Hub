/**
 * Village Hub — New Modules Client Logic
 * Handles interactive tabs, filtering, and data rendering for:
 * 1. Kisan Corner (kisan.html)
 * 2. Education & Healthcare (education.html)
 * 3. Panchayat Funds (panchayat-funds.html)
 */

document.addEventListener('DOMContentLoaded', () => {
    const API = window.VillageHubAPI || window.API;

    // -------------------------------------------------------------------------
    // Utility helpers
    // -------------------------------------------------------------------------
    const formatCurrency = (val) => {
        if (val === null || val === undefined || val === '') return '—';
        const num = Number(val);
        if (isNaN(num)) return val;
        return '₹' + num.toLocaleString('en-IN');
    };

    const escapeHTML = (str) => {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    };

    const getTodayIST = () => {
        try {
            return new Intl.DateTimeFormat('en-CA', {
                timeZone: 'Asia/Kolkata',
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            }).format(new Date());
        } catch (_) {
            return new Date().toISOString().split('T')[0];
        }
    };

    const getWeatherExpiry = (w) => {
        let validTo = w.valid_to || '';
        if (!validTo && w.forecast_period) {
            const dates = String(w.forecast_period).match(/\d{4}-\d{2}-\d{2}/g);
            if (dates && dates.length > 0) validTo = dates[dates.length - 1];
        }
        const today = getTodayIST();
        const isExpired = Boolean(
            w.is_expired === true ||
            w.status === 'expired' ||
            (validTo && /^\d{4}-\d{2}-\d{2}$/.test(validTo) && validTo < today)
        );
        return { validTo, isExpired };
    };

    // -------------------------------------------------------------------------
    // 1. KISAN CORNER CONTROLLER (kisan.html)
    // -------------------------------------------------------------------------
    const kisanTabsContainer = document.getElementById('kisan-tabs');
    if (kisanTabsContainer) {
        // Tab switching
        const tabBtns = kisanTabsContainer.querySelectorAll('.module-tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const targetId = 'panel-' + btn.getAttribute('data-tab');
                document.querySelectorAll('.module-panel').forEach(panel => {
                    panel.classList.remove('active');
                });
                const targetPanel = document.getElementById(targetId);
                if (targetPanel) targetPanel.classList.add('active');
            });
        });

        // Tab 1: Crop Calendar
        const cropDistrictFilter = document.getElementById('crop-filter-district');
        const cropSeasonFilter = document.getElementById('crop-filter-season');
        const cropContent = document.getElementById('crop-calendar-content');

        const isRegionalCoverage = (district) => {
            const d = String(district || '').trim().toLowerCase();
            return d === 'all western up' || d === 'western up' || d.includes('west uttar pradesh');
        };

        const hasReliableCropSource = (crop) => {
            const hasSource = Boolean(crop.source && String(crop.source).trim());
            const hasUrl = Boolean(crop.source_url && /^https?:\/\//i.test(String(crop.source_url).trim()));
            return Boolean(crop.is_verified && hasSource && hasUrl);
        };

        const parseCropAdvisory = (rawAdvisory) => {
            const raw = String(rawAdvisory || '').trim();
            if (!raw) return { text: '', extraLinks: [] };

            const extraLinks = [];
            const cleanedLines = [];
            raw.split(/\r?\n/).forEach(line => {
                const trimmed = line.trim();
                if (!trimmed) return;
                if (/^(Additional source|Harvest reference):/i.test(trimmed)) {
                    trimmed.split('|').forEach(part => {
                        const match = part.trim().match(/^(Additional source|Harvest reference)\s*:\s*(https?:\/\/\S+)/i);
                        if (match) {
                            const label = /harvest/i.test(match[1]) ? 'Harvest Data' : 'Additional Reference';
                            extraLinks.push({ label, url: match[2] });
                        }
                    });
                } else {
                    cleanedLines.push(trimmed);
                }
            });

            return {
                text: cleanedLines.join(' ').trim(),
                extraLinks
            };
        };

        const isIndicativeText = (val) => /\b(indicative|varies|depends|not a district|variety-specific|not a guaranteed)\b/i.test(String(val || ''));

        const loadCropCalendar = async () => {
            if (!cropContent) return;
            const params = {};
            const selectedDistrict = cropDistrictFilter ? cropDistrictFilter.value : '';
            const selectedSeason = cropSeasonFilter ? cropSeasonFilter.value : '';
            if (selectedDistrict) params.district = selectedDistrict;
            if (selectedSeason) params.season = selectedSeason;

            try {
                cropContent.innerHTML = '<p class="crop-cal-loading">Loading verified crop calendar...</p>';
                const res = await API.getCropCalendar(params);
                const records = res.data || [];

                if (records.length === 0) {
                    cropContent.innerHTML = `
                        <div class="module-empty-state">
                            <div class="empty-icon">🌱</div>
                            <h3>Seasonal Crop Calendar</h3>
                            <p>No crop records found for the selected filter. Try selecting <strong>All Districts</strong> or <strong>All Seasons</strong>.</p>
                            <p class="geo-disclaimer">Regional crops for Western UP: Wheat, Rapeseed–Mustard, Potato, Sugarcane.</p>
                            <div style="margin-top:1.25rem;">
                                <a href="https://upagriculture.com/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Official UP Agriculture Dept &rarr;</a>
                            </div>
                        </div>
                    `;
                    return;
                }

                const hasRegionalInResults = records.some(c => isRegionalCoverage(c.district));
                const districtBanner = (selectedDistrict && !isRegionalCoverage(selectedDistrict) && hasRegionalInResults)
                    ? `<div class="crop-cal-scope-banner" role="note">
                        Showing regional Western UP advisories applicable to <strong>${escapeHTML(selectedDistrict)}</strong>. Regional guidance is <strong>not district-specific yield or date data</strong>; confirm local schedules with your district KVK.
                       </div>`
                    : (hasRegionalInResults
                        ? `<div class="crop-cal-scope-banner" role="note">
                            Showing <strong>${records.length}</strong> crop calendar ${records.length === 1 ? 'record' : 'records'}. Regional Western UP entries cover all Western UP districts and distinguish <strong>indicative</strong> ranges from official bulletin dates.
                           </div>`
                        : '');

                cropContent.innerHTML = `
                    ${districtBanner}
                    <div class="crop-calendar-grid">
                        ${records.map((crop, idx) => {
                            const verified = hasReliableCropSource(crop);
                            const regional = isRegionalCoverage(crop.district);
                            const { text: advisoryText, extraLinks } = parseCropAdvisory(crop.advisory);
                            const advId = `crop-adv-${idx}`;
                            const needsToggle = advisoryText.length > 135;

                            const hasYield = Boolean(crop.estimated_yield && String(crop.estimated_yield).trim());
                            const harvestIndicative = isIndicativeText(crop.harvesting_period);
                            const yieldIndicative = !hasYield || isIndicativeText(crop.estimated_yield);

                            const links = [];
                            if (crop.source_url && /^https?:\/\//i.test(String(crop.source_url).trim())) {
                                links.push({ label: 'Official Source', url: String(crop.source_url).trim() });
                            }
                            extraLinks.forEach(l => {
                                if (!links.some(existing => existing.url === l.url)) links.push(l);
                            });

                            return `
                            <article class="crop-calendar-card">
                                <header class="crop-cal-card-head">
                                    <div class="crop-cal-title-block">
                                        <span class="crop-cal-eyebrow">Crop Name</span>
                                        <h3 class="crop-cal-title">${escapeHTML(crop.crop_name)}</h3>
                                        <div class="crop-cal-season-row">
                                            <span class="crop-cal-season-label">Season:</span>
                                            <span class="crop-cal-season-pill">${escapeHTML(crop.crop_season || 'All Seasons')}</span>
                                        </div>
                                    </div>
                                    <span class="card-badge ${verified ? 'badge-verified' : 'badge-unverified'}" title="${verified ? 'Sourced from verified agricultural publication' : 'Indicative or awaiting source verification'}">
                                        ${verified ? '✓ VERIFIED' : 'Indicative'}
                                    </span>
                                </header>

                                <dl class="crop-cal-rows">
                                    <div class="crop-cal-row">
                                        <dt>District</dt>
                                        <dd>
                                            <span>${escapeHTML(crop.district || 'All Western UP')}</span>
                                            <span class="crop-cal-tag ${regional ? 'crop-cal-tag-regional' : 'crop-cal-tag-district'}">
                                                ${regional ? 'Regional (Not District-Specific)' : 'District-Specific'}
                                            </span>
                                        </dd>
                                    </div>
                                    <div class="crop-cal-row">
                                        <dt>Sowing Period</dt>
                                        <dd>${escapeHTML(crop.sowing_period || 'Not specified')}</dd>
                                    </div>
                                    <div class="crop-cal-row">
                                        <dt>Harvesting Period</dt>
                                        <dd>
                                            <span>${escapeHTML(crop.harvesting_period || 'Not specified')}</span>
                                            ${harvestIndicative ? '<span class="crop-cal-tag crop-cal-tag-indicative">Indicative Range</span>' : ''}
                                        </dd>
                                    </div>
                                    <div class="crop-cal-row">
                                        <dt>Recommended Varieties</dt>
                                        <dd>${escapeHTML(crop.recommended_varieties || 'Not specified — confirm with local KVK')}</dd>
                                    </div>
                                    <div class="crop-cal-row">
                                        <dt>Estimated Yield</dt>
                                        <dd>
                                            <span class="${hasYield ? '' : 'crop-cal-empty-val'}">${hasYield ? escapeHTML(crop.estimated_yield) : 'Not published in bulletin (not a district average)'}</span>
                                            ${yieldIndicative ? `<span class="crop-cal-tag crop-cal-tag-indicative">${hasYield ? 'Indicative / Varietal' : 'Not Reported'}</span>` : ''}
                                        </dd>
                                    </div>
                                </dl>

                                <section class="crop-cal-advisory" aria-label="Agricultural Advisory">
                                    <div class="crop-cal-advisory-head">
                                        <span class="crop-cal-advisory-label">Agricultural Advisory</span>
                                        <span class="crop-cal-tag ${verified ? 'crop-cal-tag-official' : 'crop-cal-tag-indicative'}">${verified ? 'Official Advisory' : 'Indicative Note'}</span>
                                    </div>
                                    ${advisoryText
                                        ? `<p class="crop-cal-advisory-text ${needsToggle ? 'is-clamped' : ''}" id="${advId}">${escapeHTML(advisoryText)}</p>
                                           ${needsToggle ? `<button type="button" class="crop-cal-read-more" data-target="${advId}" aria-expanded="false">Read More</button>` : ''}`
                                        : '<p class="crop-cal-advisory-text crop-cal-empty-val">No specific advisory published. Confirm local recommendations with your nearest KVK.</p>'
                                    }
                                </section>

                                <footer class="crop-cal-footer">
                                    <div class="crop-cal-source-name">
                                        <strong>Source:</strong>
                                        <span>${escapeHTML(crop.source || 'Source not specified')}</span>
                                    </div>
                                    ${links.length > 0 ? `
                                        <div class="crop-cal-source-links">
                                            ${links.map(l => `<a href="${escapeHTML(l.url)}" target="_blank" rel="noopener noreferrer" class="crop-cal-source-link">${escapeHTML(l.label)} &rarr;</a>`).join('')}
                                        </div>
                                    ` : ''}
                                </footer>
                            </article>
                            `;
                        }).join('')}
                    </div>
                `;
            } catch (err) {
                console.error('Error loading crop calendar:', err);
                cropContent.innerHTML = `<p style="color:#f87171; text-align:center; padding:2rem;">Failed to load crop calendar. Please try again later.</p>`;
            }
        };

        if (cropContent) {
            cropContent.addEventListener('click', (e) => {
                const btn = e.target.closest('.crop-cal-read-more');
                if (!btn) return;
                const targetId = btn.getAttribute('data-target');
                const textEl = targetId ? document.getElementById(targetId) : null;
                if (!textEl) return;
                const isExpanded = btn.getAttribute('aria-expanded') === 'true';
                textEl.classList.toggle('is-clamped', isExpanded);
                btn.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
                btn.textContent = isExpanded ? 'Read More' : 'Read Less';
            });
        }

        if (cropDistrictFilter) cropDistrictFilter.addEventListener('change', loadCropCalendar);
        if (cropSeasonFilter) cropSeasonFilter.addEventListener('change', loadCropCalendar);
        loadCropCalendar();

        // Tab 2: Mandi Prices
        const mandiDistrictFilter = document.getElementById('mandi-filter-district');
        const mandiCommodityFilter = document.getElementById('mandi-filter-commodity');
        const mandiSearch = document.getElementById('mandi-search');
        const mandiContent = document.getElementById('mandi-prices-content');

        const loadMandiPrices = async () => {
            if (!mandiContent) return;
            const params = {};
            if (mandiDistrictFilter && mandiDistrictFilter.value) params.district = mandiDistrictFilter.value;
            if (mandiCommodityFilter && mandiCommodityFilter.value) params.commodity = mandiCommodityFilter.value;
            else if (mandiSearch && mandiSearch.value) params.commodity = mandiSearch.value;

            try {
                mandiContent.innerHTML = '<p style="text-align:center; padding:2rem; color:var(--text-muted);">Loading verified mandi prices...</p>';
                const res = await API.getMandiPrices(params);
                const records = res.data || [];

                if (records.length === 0) {
                    mandiContent.innerHTML = `
                        <div class="module-empty-state">
                            <div class="empty-icon">💹</div>
                            <h3>Mandi Market Prices</h3>
                            <p>No mandi price records found for this selection. Data will appear here once verified datasets are imported by an administrator.</p>
                            <p class="geo-disclaimer">Official Source: AGMARKNET portal (agmarknet.gov.in). Never fabricated.</p>
                            <div style="margin-top:1.25rem;">
                                <a href="https://agmarknet.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Check Live Prices on AGMARKNET &rarr;</a>
                            </div>
                        </div>
                    `;
                    return;
                }

                const todayIST = getTodayIST();
                mandiContent.innerHTML = `
                    <p class="geo-disclaimer" style="margin-top:0; margin-bottom:1rem;">
                        Each rate shows its exact <strong>AGMARKNET Arrival Date</strong>. Prior-day entries reflect historical arrivals, not current live rates.
                    </p>
                    <div class="price-grid">
                        ${records.map(p => {
                            const arrivalDate = p.price_date || '';
                            const isTrueLiveToday = p.data_type === 'live' && arrivalDate === todayIST;
                            const isOlderThanToday = Boolean(arrivalDate && arrivalDate < todayIST);
                            const badgeLabel = isTrueLiveToday
                                ? `● Live (${escapeHTML(arrivalDate)})`
                                : (isOlderThanToday
                                    ? `Arrival: ${escapeHTML(arrivalDate)} (Past)`
                                    : (arrivalDate ? `Arrival: ${escapeHTML(arrivalDate)}` : 'Dated Import'));
                            const badgeClass = isTrueLiveToday ? 'badge-verified' : (isOlderThanToday ? 'badge-unverified' : 'badge-type');

                            return `
                            <div class="price-card">
                                <div class="card-top">
                                    <div>
                                        <h3 class="card-title">${escapeHTML(p.commodity)}</h3>
                                        <span style="font-size:0.82rem; color:var(--text-muted);">${escapeHTML(p.mandi_name)} (${escapeHTML(p.district)})</span>
                                    </div>
                                    <span class="card-badge ${badgeClass}">
                                        ${badgeLabel}
                                    </span>
                                </div>
                                <div class="price-highlight">
                                    ${p.modal_price !== null && p.modal_price !== undefined ? `₹${escapeHTML(p.modal_price)}` : '—'}
                                    <span style="font-size:0.85rem; font-weight:normal; color:var(--text-muted);">${escapeHTML(p.price_unit || 'INR/quintal')}</span>
                                </div>
                                <div class="card-meta-list" style="margin-top:0.5rem;">
                                    <div class="meta-item"><span>Variety:</span><strong>${escapeHTML(p.variety || 'Standard')}</strong></div>
                                    <div class="meta-item"><span>Min / Max:</span><strong>${p.min_price !== null && p.min_price !== undefined ? '₹' + escapeHTML(p.min_price) : '—'} / ${p.max_price !== null && p.max_price !== undefined ? '₹' + escapeHTML(p.max_price) : '—'}</strong></div>
                                    <div class="meta-item"><span>Arrival Date:</span><strong>${escapeHTML(arrivalDate || '—')}</strong></div>
                                </div>
                                <div class="card-footer-info">
                                    <span>Source: ${escapeHTML(p.source || 'AGMARKNET')}</span>
                                    ${p.source_url ? `<a href="${escapeHTML(p.source_url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">Source &rarr;</a>` : ''}
                                </div>
                            </div>
                        `;
                        }).join('')}
                    </div>
                `;
            } catch (err) {
                console.error('Error loading mandi prices:', err);
                mandiContent.innerHTML = `<p style="color:#f87171; text-align:center; padding:2rem;">Failed to load mandi prices.</p>`;
            }
        };

        if (mandiDistrictFilter) mandiDistrictFilter.addEventListener('change', loadMandiPrices);
        if (mandiCommodityFilter) mandiCommodityFilter.addEventListener('change', loadMandiPrices);
        if (mandiSearch) {
            let timeout = null;
            mandiSearch.addEventListener('input', () => {
                clearTimeout(timeout);
                timeout = setTimeout(loadMandiPrices, 400);
            });
        }
        loadMandiPrices();

        // Tab 3: Weather Advisories
        const weatherDistrictFilter = document.getElementById('weather-filter-district');
        const weatherContent = document.getElementById('weather-content') || document.getElementById('weather-advisory-content');

        const loadWeather = async () => {
            if (!weatherContent) return;
            const params = {};
            if (weatherDistrictFilter && weatherDistrictFilter.value) params.district = weatherDistrictFilter.value;

            try {
                weatherContent.innerHTML = '<p style="text-align:center; padding:2rem; color:var(--text-muted);">Loading weather advisories...</p>';
                const res = await API.getWeatherAdvisories(params);
                const records = res.data || [];
                const activeRecords = records.filter(w => !getWeatherExpiry(w).isExpired);
                const expiredCount = records.length - activeRecords.length;

                if (activeRecords.length === 0) {
                    weatherContent.innerHTML = `
                        <div class="module-empty-state">
                            <div class="empty-icon">🌦️</div>
                            <h3>Agricultural Weather Advisories</h3>
                            <p>No active weather advisories published for this selection currently.${expiredCount > 0 ? ` (${expiredCount} past-validity advisory expired and hidden from active alerts.)` : ''} Real-time forecasts are provided directly by IMD.</p>
                            <p class="geo-disclaimer">Official Source: India Meteorological Department (IMD Mausam).</p>
                            <div style="margin-top:1.25rem;">
                                <a href="https://mausam.imd.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Open IMD Mausam Official Portal &rarr;</a>
                            </div>
                        </div>
                    `;
                    return;
                }

                weatherContent.innerHTML = `
                    <div class="timeline-grid">
                        ${activeRecords.map(w => {
                            const { validTo } = getWeatherExpiry(w);
                            const periodLabel = w.forecast_period || (w.valid_from && validTo ? `${w.valid_from} to ${validTo}` : validTo);
                            return `
                            <div class="crop-card">
                                <div>
                                    <div class="card-top">
                                        <div>
                                            <h3 class="card-title">${escapeHTML(w.title || 'Weather Advisory')}</h3>
                                            <span style="font-size:0.85rem; color:var(--text-muted);">${escapeHTML(w.district)} ${w.block_name ? '(' + escapeHTML(w.block_name) + ')' : ''}</span>
                                        </div>
                                        <span class="card-badge badge-verified">Active${validTo ? ' • Till ' + escapeHTML(validTo) : ''}</span>
                                    </div>
                                    <div class="card-meta-list">
                                        <div class="meta-item"><span>Category:</span><strong>${escapeHTML(w.advisory_type || 'General')}</strong></div>
                                        ${w.advisory_date ? `<div class="meta-item"><span>Issued Date:</span><strong>${escapeHTML(w.advisory_date)}</strong></div>` : ''}
                                        ${w.temperature_min || w.temperature_max ? `<div class="meta-item"><span>Temperature:</span><strong>${escapeHTML(w.temperature_min || '—')} - ${escapeHTML(w.temperature_max || '—')} °C</strong></div>` : ''}
                                        ${w.rainfall_info ? `<div class="meta-item"><span>Rainfall Info:</span><strong>${escapeHTML(w.rainfall_info)}</strong></div>` : ''}
                                        ${periodLabel ? `<div class="meta-item"><span>Validity Period:</span><strong>${escapeHTML(periodLabel)}</strong></div>` : ''}
                                        ${w.warnings && w.warnings !== 'None' ? `<div style="margin-top:0.5rem; background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3); color:#fca5a5; padding:0.6rem; border-radius:6px; font-size:0.85rem;"><strong>Warning:</strong> ${escapeHTML(w.warnings)}</div>` : ''}
                                        ${w.description ? `<p style="font-size:0.88rem; color:var(--text-secondary); margin-top:0.6rem;">${escapeHTML(w.description)}</p>` : ''}
                                    </div>
                                </div>
                                <div class="card-footer-info">
                                    <span>Source: ${escapeHTML(w.source || 'IMD')}</span>
                                    ${w.source_url ? `<a href="${escapeHTML(w.source_url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">Official Source &rarr;</a>` : ''}
                                </div>
                            </div>
                        `;
                        }).join('')}
                    </div>
                    ${expiredCount > 0 ? `<p style="font-size:0.82rem; color:var(--text-muted); margin-top:1rem;">Note: ${expiredCount} expired advisor${expiredCount === 1 ? 'y has' : 'ies have'} passed validity and ${expiredCount === 1 ? 'is' : 'are'} not displayed as active.</p>` : ''}
                `;
            } catch (err) {
                console.error('Error loading weather:', err);
                weatherContent.innerHTML = `<p style="color:#f87171; text-align:center; padding:2rem;">Failed to load weather advisories.</p>`;
            }
        };

        if (weatherDistrictFilter) weatherDistrictFilter.addEventListener('change', loadWeather);
        loadWeather();

        // Tab 4: Production Stats
        const prodLevelFilter = document.getElementById('prod-filter-level');
        const prodDistrictFilter = document.getElementById('prod-filter-district');
        const prodCropFilter = document.getElementById('prod-filter-crop');
        const prodContent = document.getElementById('production-stats-content');

        const renderProdCard = (s) => {
            const hasArea = s.cultivated_area !== null && s.cultivated_area !== undefined && String(s.cultivated_area).trim() !== '';
            const hasProd = s.production !== null && s.production !== undefined && String(s.production).trim() !== '';
            const hasYield = s.yield !== null && s.yield !== undefined && String(s.yield).trim() !== '';

            return `
                <div class="crop-card">
                    <div>
                        <div class="card-top">
                            <div>
                                <h3 class="card-title">${escapeHTML(s.crop_name)}</h3>
                                <span style="font-size:0.85rem; color:var(--text-muted);">${escapeHTML(s.agricultural_year)} &bull; ${escapeHTML(s.district)}</span>
                            </div>
                            <span class="card-badge badge-type">${escapeHTML(s.geographic_level || 'District')}</span>
                        </div>
                        <div class="card-meta-list">
                            <div class="meta-item"><span>Cultivated Area:</span><strong>${hasArea ? `${escapeHTML(s.cultivated_area)} ${escapeHTML(s.area_unit || '')}`.trim() : '— (Not reported)'}</strong></div>
                            <div class="meta-item"><span>Total Production:</span><strong>${hasProd ? `${escapeHTML(s.production)} ${escapeHTML(s.production_unit || '')}`.trim() : '— (Not reported)'}</strong></div>
                            <div class="meta-item"><span>Yield:</span><strong>${hasYield ? `${escapeHTML(s.yield)} ${escapeHTML(s.yield_unit || '')}`.trim() : '— (Not reported)'}</strong></div>
                        </div>
                    </div>
                    <div class="card-footer-info">
                        <span>Source: ${escapeHTML(s.source || 'UP Ag Stats')}</span>
                        ${s.source_url ? `<a href="${escapeHTML(s.source_url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">View Report &rarr;</a>` : ''}
                    </div>
                </div>
            `;
        };

        const loadProductionStats = async () => {
            if (!prodContent) return;
            const params = {};
            if (prodLevelFilter && prodLevelFilter.value) params.geographic_level = prodLevelFilter.value;
            if (prodDistrictFilter && prodDistrictFilter.value) params.district = prodDistrictFilter.value;
            if (prodCropFilter && prodCropFilter.value) params.crop_name = prodCropFilter.value;

            try {
                prodContent.innerHTML = '<p style="text-align:center; padding:2rem; color:var(--text-muted);">Loading production statistics...</p>';
                const res = await API.getProductionStats(params);
                const records = res.data || [];

                if (records.length === 0) {
                    prodContent.innerHTML = `
                        <div class="module-empty-state">
                            <div class="empty-icon">📊</div>
                            <h3>Historical Production Statistics</h3>
                            <p>No production statistics currently loaded for this filter. District-level and Uttar Pradesh state-level statistics are kept strictly separate and missing district or area/yield values are never fabricated.</p>
                            <p class="geo-disclaimer">Source: UP Agriculture Statistics Directorate &amp; DES.</p>
                            <div style="margin-top:1.25rem;">
                                <a href="https://upagriculture.com/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Visit UP Agriculture Statistics Portal &rarr;</a>
                            </div>
                        </div>
                    `;
                    return;
                }

                const districtRecords = records.filter(s =>
                    s.geographic_level !== 'State' &&
                    !String(s.district || '').toLowerCase().includes('state-level')
                );
                const stateRecords = records.filter(s =>
                    s.geographic_level === 'State' ||
                    String(s.district || '').toLowerCase().includes('state-level')
                );

                let html = '';
                if (districtRecords.length > 0) {
                    html += `
                        <div style="margin-bottom:2rem;">
                            <h3 style="margin:0 0 0.5rem 0; color:var(--accent);">District-Level Production Statistics</h3>
                            <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">Official district-wise Area, Production and Yield (APY) records.</p>
                            <div class="timeline-grid">
                                ${districtRecords.map(renderProdCard).join('')}
                            </div>
                        </div>
                    `;
                }

                if (stateRecords.length > 0) {
                    html += `
                        <div>
                            <h3 style="margin:0 0 0.5rem 0; color:var(--accent);">Uttar Pradesh State-Level Totals &amp; 2025–26 Advance Estimates</h3>
                            <p class="geo-disclaimer" style="margin-top:0; margin-bottom:1rem;">
                                State-wide Uttar Pradesh figures are shown separately from district data. Missing district breakdowns and unreported area/yield values are left blank.
                            </p>
                            <div class="timeline-grid">
                                ${stateRecords.map(renderProdCard).join('')}
                            </div>
                        </div>
                    `;
                }

                prodContent.innerHTML = html;
            } catch (err) {
                console.error('Error loading production stats:', err);
                prodContent.innerHTML = `<p style="color:#f87171; text-align:center; padding:2rem;">Failed to load production statistics.</p>`;
            }
        };

        if (prodLevelFilter) prodLevelFilter.addEventListener('change', loadProductionStats);
        if (prodDistrictFilter) prodDistrictFilter.addEventListener('change', loadProductionStats);
        if (prodCropFilter) prodCropFilter.addEventListener('change', loadProductionStats);
        loadProductionStats();

        window.addEventListener('vh_language_changed', () => {
            const activeTab = kisanTabsContainer.querySelector('.module-tab-btn.active');
            const tabId = activeTab ? activeTab.getAttribute('data-tab') : 'crop-calendar';
            if (tabId === 'crop-calendar') loadCropCalendar();
            else if (tabId === 'mandi-prices') loadMandiPrices();
            else if (tabId === 'weather') loadWeather();
            else if (tabId === 'production') loadProductionStats();
        });
    }

    // -------------------------------------------------------------------------
    // 2. EDUCATION & HEALTHCARE CONTROLLER (education.html)
    // -------------------------------------------------------------------------
    const eduTabsContainer = document.getElementById('edu-tabs');
    if (eduTabsContainer) {
        // Tab switching
        const tabBtns = eduTabsContainer.querySelectorAll('.module-tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const targetId = 'panel-' + btn.getAttribute('data-tab');
                document.querySelectorAll('.module-panel').forEach(panel => panel.classList.remove('active'));
                const targetPanel = document.getElementById(targetId);
                if (targetPanel) targetPanel.classList.add('active');
            });
        });

        // Tab 1: Schools
        const schoolDistrictFilter = document.getElementById('school-filter-district');
        const schoolTypeFilter = document.getElementById('school-filter-type');
        const schoolsContent = document.getElementById('schools-content');

        const loadSchools = async () => {
            if (!schoolsContent) return;
            const params = {};
            if (schoolDistrictFilter && schoolDistrictFilter.value) params.district = schoolDistrictFilter.value;
            if (schoolTypeFilter && schoolTypeFilter.value) params.type = schoolTypeFilter.value;

            try {
                schoolsContent.innerHTML = '<p style="text-align:center; padding:2rem; color:var(--text-muted);">Loading verified school statistics...</p>';
                const res = await API.getSchools(params);
                const records = res.data || [];

                if (records.length === 0) {
                    schoolsContent.innerHTML = `
                        <div class="module-empty-state">
                            <div class="empty-icon">🎓</div>
                            <h3>School Information — Western UP</h3>
                            <p>No school records currently found for the selected filter. School count, student enrolment and teacher figures are verified through official UDISE+ publications.</p>
                            <p class="geo-disclaimer">⚠️ Statistics clearly identify whether they cover a Village, Block, or District. Village-level figures are never substituted with broader estimates.</p>
                            <div style="margin-top:1.25rem;">
                                <a href="https://udiseplus.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Visit UDISE+ Official Portal &rarr;</a>
                            </div>
                        </div>
                    `;
                    return;
                }

                schoolsContent.innerHTML = `
                    <div class="timeline-grid">
                        ${records.map(s => `
                            <div class="school-card">
                                <div>
                                    <div class="card-top">
                                        <div>
                                            <h3 class="card-title">${escapeHTML(s.school_name || s.district + ' School Statistics')}</h3>
                                            <span style="font-size:0.85rem; color:var(--accent); font-weight:600;">${escapeHTML(s.school_type)} &bull; ${escapeHTML(s.academic_year || 'Current')}</span>
                                        </div>
                                        <span class="card-badge badge-type">${escapeHTML(s.geographic_level || 'District')}</span>
                                    </div>
                                    <div class="card-meta-list">
                                        <div class="meta-item"><span>District:</span><strong>${escapeHTML(s.district)}</strong></div>
                                        ${s.block_name ? `<div class="meta-item"><span>Block:</span><strong>${escapeHTML(s.block_name)}</strong></div>` : ''}
                                        ${s.village ? `<div class="meta-item"><span>Village:</span><strong>${escapeHTML(s.village)}</strong></div>` : ''}
                                        ${s.total_students ? `<div class="meta-item"><span>Total Students:</span><strong>${s.total_students.toLocaleString('en-IN')}</strong></div>` : ''}
                                        ${s.boys_enrolment || s.girls_enrolment ? `<div class="meta-item"><span>Enrolment (B / G):</span><strong>${s.boys_enrolment || '—'} / ${s.girls_enrolment || '—'}</strong></div>` : ''}
                                        ${s.total_teachers ? `<div class="meta-item"><span>Total Teachers:</span><strong>${s.total_teachers}</strong></div>` : ''}
                                        ${s.facilities ? `<div style="margin-top:0.5rem; font-size:0.85rem; color:var(--text-secondary); background:rgba(255,255,255,0.03); padding:0.6rem; border-radius:6px;"><strong style="color:var(--text-primary);">Facilities:</strong> ${escapeHTML(s.facilities)}</div>` : ''}
                                    </div>
                                </div>
                                <div class="card-footer-info">
                                    <span>Source: ${escapeHTML(s.source || 'UDISE+')}</span>
                                    ${s.source_url ? `<a href="${escapeHTML(s.source_url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">UDISE+ &rarr;</a>` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
            } catch (err) {
                console.error('Error loading schools:', err);
                schoolsContent.innerHTML = `<p style="color:#f87171; text-align:center; padding:2rem;">Failed to load school information.</p>`;
            }
        };

        if (schoolDistrictFilter) schoolDistrictFilter.addEventListener('change', loadSchools);
        if (schoolTypeFilter) schoolTypeFilter.addEventListener('change', loadSchools);
        loadSchools();

        // Tab 2: Healthcare
        const healthDistrictFilter = document.getElementById('health-filter-district');
        const healthTypeFilter = document.getElementById('health-filter-type');
        const healthcareContent = document.getElementById('healthcare-content');

        const loadHealthcare = async () => {
            if (!healthcareContent) return;
            const params = {};
            if (healthDistrictFilter && healthDistrictFilter.value) params.district = healthDistrictFilter.value;
            if (healthTypeFilter && healthTypeFilter.value) params.type = healthTypeFilter.value;

            try {
                healthcareContent.innerHTML = '<p style="text-align:center; padding:2rem; color:var(--text-muted);">Loading healthcare facilities...</p>';
                const res = await API.getHealthcare(params);
                const records = res.data || [];

                if (records.length === 0) {
                    healthcareContent.innerHTML = `
                        <div class="module-empty-state">
                            <div class="empty-icon">🏥</div>
                            <h3>Healthcare Facilities — Western UP</h3>
                            <p>No healthcare facility records currently found for the selected filter. Verified records for Primary Health Centres (PHCs), CHCs, Sub-Centres and District Hospitals will appear here.</p>
                            <p class="geo-disclaimer">Official Source: Uttar Pradesh Department of Medical Health and Family Welfare.</p>
                            <div style="margin-top:1.25rem;">
                                <a href="https://uphealth.up.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Visit UP Health Department Portal &rarr;</a>
                            </div>
                        </div>
                    `;
                    return;
                }

                healthcareContent.innerHTML = `
                    <div class="timeline-grid">
                        ${records.map(h => `
                            <div class="health-card">
                                <div>
                                    <div class="card-top">
                                        <div>
                                            <h3 class="card-title">${escapeHTML(h.facility_name)}</h3>
                                            <span style="font-size:0.85rem; color:var(--accent); font-weight:600;">${escapeHTML(h.facility_type)}</span>
                                        </div>
                                        <span class="card-badge ${h.operational_status === 'Operational' ? 'badge-verified' : 'badge-unverified'}">
                                            ${escapeHTML(h.operational_status || 'Reported')}
                                        </span>
                                    </div>
                                    <div class="card-meta-list">
                                        <div class="meta-item"><span>District:</span><strong>${escapeHTML(h.district)}</strong></div>
                                        ${h.block_name ? `<div class="meta-item"><span>Block:</span><strong>${escapeHTML(h.block_name)}</strong></div>` : ''}
                                        ${h.village ? `<div class="meta-item"><span>Village:</span><strong>${escapeHTML(h.village)}</strong></div>` : ''}
                                        ${h.bed_capacity ? `<div class="meta-item"><span>Bed Capacity:</span><strong>${h.bed_capacity} Beds</strong></div>` : ''}
                                        ${h.doctors_count ? `<div class="meta-item"><span>Doctors / Staff:</span><strong>${h.doctors_count} Doctors / ${h.staff_count || '—'} Staff</strong></div>` : ''}
                                        ${h.services ? `<div style="margin-top:0.5rem; font-size:0.85rem; color:var(--text-secondary); background:rgba(255,255,255,0.03); padding:0.6rem; border-radius:6px;"><strong style="color:var(--text-primary);">Services:</strong> ${escapeHTML(h.services)}</div>` : ''}
                                        ${h.contact_details ? `<div class="meta-item" style="margin-top:0.4rem;"><span>Contact:</span><strong>${escapeHTML(h.contact_details)}</strong></div>` : ''}
                                    </div>
                                </div>
                                <div class="card-footer-info">
                                    <span>Source: ${escapeHTML(h.source || 'UP Health Dept')}</span>
                                    ${h.source_url ? `<a href="${escapeHTML(h.source_url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">Official Record &rarr;</a>` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
            } catch (err) {
                console.error('Error loading healthcare:', err);
                healthcareContent.innerHTML = `<p style="color:#f87171; text-align:center; padding:2rem;">Failed to load healthcare information.</p>`;
            }
        };

        if (healthDistrictFilter) healthDistrictFilter.addEventListener('change', loadHealthcare);
        if (healthTypeFilter) healthTypeFilter.addEventListener('change', loadHealthcare);
        loadHealthcare();

        window.addEventListener('vh_language_changed', () => {
            const activeTab = eduTabsContainer.querySelector('.module-tab-btn.active');
            const tabId = activeTab ? activeTab.getAttribute('data-tab') : 'schools';
            if (tabId === 'schools') loadSchools();
            else if (tabId === 'healthcare') loadHealthcare();
        });
    }

    // -------------------------------------------------------------------------
    // 3. PANCHAYAT FUNDS CONTROLLER (panchayat-funds.html)
    // -------------------------------------------------------------------------
    const pfContent = document.getElementById('panchayat-funds-content');
    if (pfContent) {
        const pfDistrictFilter = document.getElementById('pf-filter-district');
        const pfFyFilter = document.getElementById('pf-filter-fy');
        const pfSearch = document.getElementById('pf-search');

        const loadPanchayatFunds = async () => {
            const params = {};
            if (pfDistrictFilter && pfDistrictFilter.value) params.district = pfDistrictFilter.value;
            if (pfFyFilter && pfFyFilter.value) params.financial_year = pfFyFilter.value;
            if (pfSearch && pfSearch.value) params.search = pfSearch.value;

            try {
                pfContent.innerHTML = '<p style="text-align:center; padding:2rem; color:var(--text-muted);">Loading Panchayat financial records...</p>';
                const res = await API.getPanchayatFunds(params);
                const records = res.data || [];

                if (records.length === 0) {
                    pfContent.innerHTML = `
                        <div class="module-empty-state">
                            <div class="empty-icon">💰</div>
                            <h3>Panchayat Financial Data</h3>
                            <p>No Panchayat fund records currently loaded for this selection. Public development records can be imported by an administrator from authorized eGramSwaraj or Meri Panchayat datasets.</p>
                            <p style="font-size:0.85rem; color:var(--text-muted); margin-top:0.5rem;">
                                Financial fields (Sanctioned, Released, Expenditure, Balance) are strictly defined and never conflated.
                            </p>
                            <div style="display:flex; gap:0.75rem; flex-wrap:wrap; justify-content:center; margin-top:1.25rem;">
                                <a href="https://egramswaraj.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Visit eGramSwaraj &rarr;</a>
                                <a href="https://panchayat.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Visit Meri Panchayat &rarr;</a>
                            </div>
                        </div>
                    `;
                    return;
                }

                pfContent.innerHTML = `
                    <div class="pf-table-wrapper">
                        <table class="admin-table">
                            <thead>
                                <tr>
                                    <th>Gram Panchayat</th>
                                    <th>District (Block)</th>
                                    <th>Financial Year</th>
                                    <th>Scheme / Work</th>
                                    <th>Sanctioned Amount</th>
                                    <th>Released Amount</th>
                                    <th>Expenditure</th>
                                    <th>Balance</th>
                                    <th>Status / Progress</th>
                                    <th>Source</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${records.map(r => `
                                    <tr>
                                        <td><strong>${escapeHTML(r.gram_panchayat)}</strong></td>
                                        <td>${escapeHTML(r.district)} (${escapeHTML(r.block_name || 'Block')})</td>
                                        <td><span class="status-badge status-progress">${escapeHTML(r.financial_year)}</span></td>
                                        <td>
                                            <strong>${escapeHTML(r.scheme_name || '—')}</strong>
                                            ${r.work_name ? `<br><span style="font-size:0.8rem; color:var(--text-secondary);">${escapeHTML(r.work_name)}</span>` : ''}
                                        </td>
                                        <td class="pf-financial-val">${formatCurrency(r.sanctioned_amount)}</td>
                                        <td class="pf-financial-val">${formatCurrency(r.released_amount)}</td>
                                        <td class="pf-financial-val">${formatCurrency(r.expenditure)}</td>
                                        <td class="pf-financial-val">${formatCurrency(r.balance)}</td>
                                        <td>
                                            <span class="status-badge ${r.work_status === 'Completed' ? 'status-completed' : 'status-assessment'}">
                                                ${escapeHTML(r.work_status || r.physical_progress || 'Reported')}
                                            </span>
                                        </td>
                                        <td>
                                            <span style="font-size:0.8rem; color:var(--text-muted);">${escapeHTML(r.source || 'eGramSwaraj')}</span>
                                            ${r.source_url ? `<br><a href="${escapeHTML(r.source_url)}" target="_blank" rel="noopener noreferrer" style="font-size:0.75rem; color:var(--accent);">Report &rarr;</a>` : ''}
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `;
            } catch (err) {
                console.error('Error loading panchayat funds:', err);
                pfContent.innerHTML = `<p style="color:#f87171; text-align:center; padding:2rem;">Failed to load Panchayat financial records.</p>`;
            }
        };

        if (pfDistrictFilter) pfDistrictFilter.addEventListener('change', loadPanchayatFunds);
        if (pfFyFilter) pfFyFilter.addEventListener('change', loadPanchayatFunds);
        if (pfSearch) {
            let timeout = null;
            pfSearch.addEventListener('input', () => {
                clearTimeout(timeout);
                timeout = setTimeout(loadPanchayatFunds, 400);
            });
        }
        loadPanchayatFunds();

        window.addEventListener('vh_language_changed', () => {
            loadPanchayatFunds();
        });
    }
});
