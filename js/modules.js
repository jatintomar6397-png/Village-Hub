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

        // Tab 1: Crop Calendar (Static JSON driven — data/up-crop-calendar.json)
        const cropSeasonPills = document.getElementById('crop-season-pills');
        const cropSearchInput = document.getElementById('crop-search-input');
        const cropContent = document.getElementById('crop-calendar-content');

        const CROP_MONTHS = {
            hi: ['जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
            en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        };
        const REVIEW_MONTHS = {
            hi: ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
            en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
        };
        const SEASON_FILTER_LABELS = {
            all:    { hi: 'सभी', en: 'All' },
            rabi:   { hi: 'रबी', en: 'Rabi' },
            kharif: { hi: 'खरीफ', en: 'Kharif' },
            zaid:   { hi: 'जायद', en: 'Zaid' },
            long:   { hi: 'लंबी अवधि', en: 'Long-duration' }
        };

        const CROP_UI = {
            hi: {
                searchPlaceholder: 'फसल का नाम खोजें...',
                searchAria: 'फसल का नाम खोजें',
                loading: 'फसल कैलेंडर लोड हो रहा है...',
                error: 'फसल कैलेंडर लोड नहीं हो सका। कृपया पेज रीलोड करें।',
                emptyTitle: 'कोई फसल नहीं मिली',
                emptyDesc: 'चुने गए मौसम या खोज के लिए कोई फसल उपलब्ध नहीं है।',
                resetBtn: 'सभी फसलें देखें',
                reviewedPrefix: 'जानकारी अपडेट:',
                sowShort: 'बुवाई',
                harvestShort: 'कटाई',
                bothShort: 'बुवाई/<wbr>कटाई',
                bothTitle: 'बुवाई और कटाई दोनों',
                legendBoth: 'बुवाई/कटाई',
                sowingLabel: 'बुवाई:',
                harvestLabel: 'कटाई:',
                varietiesLabel: 'किस्में:',
                showLess: 'कम दिखाएं',
                moreSuffix: 'और',
                detailsBtn: 'पूरी जानकारी',
                adviceBtn: 'कृषि सलाह',
                yieldLabel: 'अनुमानित पैदावार:',
                varietiesNoteLabel: 'किस्म जानकारी:',
                regionLabel: 'क्षेत्र:',
                sourceLabel: 'स्रोत:',
                sourceLinkText: 'स्रोत वेबसाइट देखें →'
            },
            en: {
                searchPlaceholder: 'Search crop name...',
                searchAria: 'Search crop name',
                loading: 'Loading crop calendar...',
                error: 'Failed to load crop calendar. Please refresh the page.',
                emptyTitle: 'No Crops Found',
                emptyDesc: 'No crops match your selected season or search text.',
                resetBtn: 'Show All Crops',
                reviewedPrefix: 'Last updated:',
                sowShort: 'Sowing',
                harvestShort: 'Harvest',
                bothShort: 'Sowing/<wbr>Harvest',
                bothTitle: 'Sowing and Harvest',
                legendBoth: 'Sowing/Harvest',
                sowingLabel: 'Sowing:',
                harvestLabel: 'Harvest:',
                varietiesLabel: 'Varieties:',
                showLess: 'Show less',
                moreSuffix: 'more',
                detailsBtn: 'Full Details',
                adviceBtn: 'Farm Advice',
                yieldLabel: 'Estimated yield:',
                varietiesNoteLabel: 'Variety note:',
                regionLabel: 'Region:',
                sourceLabel: 'Source:',
                sourceLinkText: 'Visit source →'
            }
        };

        let cachedCropData = null;
        let selectedCropSeason = 'all';

        const getCropLang = () => {
            if (window.VillageHubI18n && typeof window.VillageHubI18n.getLang === 'function') {
                return window.VillageHubI18n.getLang() === 'hi' ? 'hi' : 'en';
            }
            return document.documentElement.getAttribute('lang') === 'hi' ? 'hi' : 'en';
        };

        const pickLangText = (obj, lang) => {
            if (!obj || typeof obj !== 'object') return '';
            const val = obj[lang];
            return typeof val === 'string' ? val.trim() : '';
        };

        const formatLastReviewed = (ym, lang) => {
            const raw = String(ym || '').trim();
            if (!raw) return '';
            const match = raw.match(/^(\d{4})-(\d{2})$/);
            if (!match) return `${CROP_UI[lang].reviewedPrefix} ${raw}`;
            const monthIdx = parseInt(match[2], 10) - 1;
            const monthName = REVIEW_MONTHS[lang][monthIdx] || match[2];
            return `${CROP_UI[lang].reviewedPrefix} ${monthName} ${match[1]}`;
        };

        const translateCropControls = (lang) => {
            if (cropSeasonPills) {
                cropSeasonPills.querySelectorAll('.crop-season-pill').forEach(btn => {
                    const key = btn.getAttribute('data-season') || 'all';
                    const label = SEASON_FILTER_LABELS[key] && SEASON_FILTER_LABELS[key][lang];
                    if (label) btn.textContent = label;
                });
            }
            if (cropSearchInput) {
                cropSearchInput.placeholder = CROP_UI[lang].searchPlaceholder;
                cropSearchInput.setAttribute('aria-label', CROP_UI[lang].searchAria);
            }
        };

        const buildMonthStripHTML = (crop, lang) => {
            const sowSet = new Set(Array.isArray(crop.sowMonths) ? crop.sowMonths : []);
            const harvestSet = new Set(Array.isArray(crop.harvestMonths) ? crop.harvestMonths : []);
            const months = CROP_MONTHS[lang];
            const ui = CROP_UI[lang];

            const cellsHtml = months.map((mName, idx) => {
                const mNum = idx + 1;
                const isSow = sowSet.has(mNum);
                const isHarvest = harvestSet.has(mNum);
                let stateClass = '';
                let tagHtml = '';
                let titleAttr = '';

                if (isSow && isHarvest) {
                    stateClass = 'is-both';
                    tagHtml = `<span class="crop-mcell-tag">${ui.bothShort}</span>`;
                    titleAttr = ` title="${escapeHTML(mName + ' — ' + ui.bothTitle)}"`;
                } else if (isSow) {
                    stateClass = 'is-sow';
                    tagHtml = `<span class="crop-mcell-tag">${escapeHTML(ui.sowShort)}</span>`;
                } else if (isHarvest) {
                    stateClass = 'is-harvest';
                    tagHtml = `<span class="crop-mcell-tag">${escapeHTML(ui.harvestShort)}</span>`;
                }

                return `<div class="crop-mcell${stateClass ? ' ' + stateClass : ''}"${titleAttr}><span class="crop-mcell-name">${escapeHTML(mName)}</span>${tagHtml}</div>`;
            }).join('');

            const hasSplit = Array.from(sowSet).some(m => harvestSet.has(m));
            return `
                <div class="crop-month-strip">
                    <div class="crop-month-grid">${cellsHtml}</div>
                    <div class="crop-month-legend">
                        <span class="crop-legend-item"><span class="crop-legend-dot is-sow"></span>${escapeHTML(ui.sowShort)}</span>
                        <span class="crop-legend-item"><span class="crop-legend-dot is-harvest"></span>${escapeHTML(ui.harvestShort)}</span>
                        ${hasSplit ? `<span class="crop-legend-item"><span class="crop-legend-dot is-both"></span>${escapeHTML(ui.legendBoth)}</span>` : ''}
                    </div>
                </div>
            `;
        };

        const buildVarietiesHTML = (varieties, cropId, lang) => {
            const list = Array.isArray(varieties)
                ? varieties.map(v => String(v || '').trim()).filter(Boolean)
                : [];
            if (list.length === 0) return '';

            const ui = CROP_UI[lang];
            const firstThree = list.slice(0, 3);
            const rest = list.slice(3);
            const chipsHtml = firstThree
                .map(v => `<span class="crop-var-chip">${escapeHTML(v)}</span>`)
                .join('') +
                rest.map(v => `<span class="crop-var-chip crop-var-extra" data-var-group="${escapeHTML(cropId)}" hidden>${escapeHTML(v)}</span>`).join('');

            const moreBtn = rest.length > 0
                ? `<button type="button" class="crop-var-more-btn" data-var-target="${escapeHTML(cropId)}" data-more-count="${rest.length}" aria-expanded="false">+${rest.length} ${escapeHTML(ui.moreSuffix)}</button>`
                : '';

            return `
                <div class="crop-info-line crop-var-line">
                    <span class="crop-info-label">${escapeHTML(ui.varietiesLabel)}</span>
                    ${chipsHtml}
                    ${moreBtn}
                </div>
            `;
        };

        const renderCropCalendarCards = () => {
            if (!cropContent || !cachedCropData) return;
            const lang = getCropLang();
            translateCropControls(lang);

            const ui = CROP_UI[lang];
            const meta = cachedCropData.meta || {};
            const seasonsMap = cachedCropData.seasons || {};
            const allCrops = Array.isArray(cachedCropData.crops) ? cachedCropData.crops : [];

            const query = cropSearchInput ? String(cropSearchInput.value || '').trim().toLowerCase() : '';
            const filtered = allCrops.filter(item => {
                if (selectedCropSeason !== 'all' && item.season !== selectedCropSeason) return false;
                if (!query) return true;
                const nameEn = pickLangText(item.name, 'en').toLowerCase();
                const nameHi = pickLangText(item.name, 'hi').toLowerCase();
                const idText = String(item.id || '').toLowerCase();
                return nameEn.includes(query) || nameHi.includes(query) || idText.includes(query);
            });

            const disclaimerText = pickLangText(meta.disclaimer, lang);
            const reviewedText = formatLastReviewed(meta.lastReviewed, lang);
            const bannerHtml = (disclaimerText || reviewedText) ? `
                <div class="crop-meta-banner" role="note">
                    ${disclaimerText ? `<p class="crop-meta-disclaimer">${escapeHTML(disclaimerText)}</p>` : ''}
                    ${reviewedText ? `<div class="crop-meta-reviewed">${escapeHTML(reviewedText)}</div>` : ''}
                </div>
            ` : '';

            if (filtered.length === 0) {
                cropContent.innerHTML = `
                    ${bannerHtml}
                    <div class="module-empty-state">
                        <div class="empty-icon">🌾</div>
                        <h3>${escapeHTML(ui.emptyTitle)}</h3>
                        <p>${escapeHTML(ui.emptyDesc)}</p>
                        <button type="button" class="btn btn-outline" id="crop-reset-filters-btn" style="margin-top:1rem;">${escapeHTML(ui.resetBtn)}</button>
                    </div>
                `;
                return;
            }

            const metaSourceText = pickLangText(meta.source, lang);
            const metaSourceUrl = meta.sourceUrl && /^https?:\/\//i.test(String(meta.sourceUrl).trim())
                ? String(meta.sourceUrl).trim() : '';
            const metaRegionText = pickLangText(meta.region, lang);

            const cardsHtml = filtered.map((crop, idx) => {
                const cid = String(crop.id || ('crop-' + idx)).replace(/[^a-z0-9_-]/gi, '-');
                const cropTitle = pickLangText(crop.name, lang) || pickLangText(crop.name, 'en');
                const seasonLabel = pickLangText(seasonsMap[crop.season], lang);

                const sowingText = pickLangText(crop.sowing, lang);
                const harvestText = pickLangText(crop.harvest, lang);
                const varietiesHtml = buildVarietiesHTML(crop.varieties, cid, lang);

                const yieldText = pickLangText(crop.yield, lang);
                const varietiesNoteText = pickLangText(crop.varietiesNote, lang);
                const adviceArr = (crop.advice && Array.isArray(crop.advice[lang]))
                    ? crop.advice[lang].map(a => String(a || '').trim()).filter(Boolean)
                    : [];

                const hasDetails = Boolean(yieldText || varietiesNoteText || metaSourceText || metaSourceUrl || metaRegionText);
                const hasAdvice = adviceArr.length > 0;

                const detailsId = `crop-details-${cid}`;
                const adviceId = `crop-advice-${cid}`;

                return `
                    <article class="crop-calendar-card">
                        <header class="crop-cal-card-head">
                            <h3 class="crop-cal-title">${escapeHTML(cropTitle)}</h3>
                            ${seasonLabel ? `<span class="crop-cal-season-pill">${escapeHTML(seasonLabel)}</span>` : ''}
                        </header>

                        ${buildMonthStripHTML(crop, lang)}

                        <div class="crop-info-lines">
                            ${sowingText ? `<p class="crop-info-line"><span class="crop-info-label">${escapeHTML(ui.sowingLabel)}</span>${escapeHTML(sowingText)}</p>` : ''}
                            ${harvestText ? `<p class="crop-info-line"><span class="crop-info-label">${escapeHTML(ui.harvestLabel)}</span>${escapeHTML(harvestText)}</p>` : ''}
                            ${varietiesHtml}
                        </div>

                        ${(hasDetails || hasAdvice) ? `
                            <div class="crop-card-actions">
                                ${hasDetails ? `<button type="button" class="crop-btn-details" data-drawer-target="${detailsId}" data-drawer-type="details" aria-expanded="false">${escapeHTML(ui.detailsBtn)} ▾</button>` : ''}
                                ${hasAdvice ? `<button type="button" class="crop-btn-advice" data-drawer-target="${adviceId}" data-drawer-type="advice" aria-expanded="false">${escapeHTML(ui.adviceBtn)}</button>` : ''}
                            </div>
                        ` : ''}

                        ${hasDetails ? `
                            <div class="crop-drawer" id="${detailsId}" hidden>
                                ${yieldText ? `<p class="crop-drawer-row"><span class="crop-info-label">${escapeHTML(ui.yieldLabel)}</span>${escapeHTML(yieldText)}</p>` : ''}
                                ${varietiesNoteText ? `<p class="crop-drawer-row"><span class="crop-info-label">${escapeHTML(ui.varietiesNoteLabel)}</span>${escapeHTML(varietiesNoteText)}</p>` : ''}
                                ${metaRegionText ? `<p class="crop-drawer-row"><span class="crop-info-label">${escapeHTML(ui.regionLabel)}</span>${escapeHTML(metaRegionText)}</p>` : ''}
                                ${metaSourceText ? `<p class="crop-drawer-row"><span class="crop-info-label">${escapeHTML(ui.sourceLabel)}</span>${escapeHTML(metaSourceText)}</p>` : ''}
                                ${metaSourceUrl ? `<a href="${escapeHTML(metaSourceUrl)}" target="_blank" rel="noopener noreferrer" class="crop-cal-source-link">${escapeHTML(ui.sourceLinkText)}</a>` : ''}
                            </div>
                        ` : ''}

                        ${hasAdvice ? `
                            <div class="crop-drawer crop-drawer-advice" id="${adviceId}" hidden>
                                <ul class="crop-advice-list">
                                    ${adviceArr.map(pt => `<li>${escapeHTML(pt)}</li>`).join('')}
                                </ul>
                            </div>
                        ` : ''}
                    </article>
                `;
            }).join('');

            cropContent.innerHTML = `
                ${bannerHtml}
                <div class="crop-calendar-grid">${cardsHtml}</div>
            `;
        };

        const loadCropCalendar = async () => {
            if (!cropContent) return;
            const lang = getCropLang();
            translateCropControls(lang);

            if (cachedCropData) {
                renderCropCalendarCards();
                return;
            }

            try {
                cropContent.innerHTML = `<p class="crop-cal-loading">${escapeHTML(CROP_UI[lang].loading)}</p>`;
                const res = await fetch('data/up-crop-calendar.json');
                if (!res.ok) throw new Error('HTTP ' + res.status);
                cachedCropData = await res.json();
                renderCropCalendarCards();
            } catch (err) {
                console.error('Error loading crop calendar JSON:', err);
                const curLang = getCropLang();
                cropContent.innerHTML = `<p style="color:#f87171; text-align:center; padding:2rem; font-size:1rem;">${escapeHTML(CROP_UI[curLang].error)}</p>`;
            }
        };

        if (cropContent) {
            cropContent.addEventListener('click', (e) => {
                // Reset filters from empty state
                const resetBtn = e.target.closest('#crop-reset-filters-btn');
                if (resetBtn) {
                    selectedCropSeason = 'all';
                    if (cropSearchInput) cropSearchInput.value = '';
                    if (cropSeasonPills) {
                        cropSeasonPills.querySelectorAll('.crop-season-pill').forEach(p => {
                            p.classList.toggle('active', p.getAttribute('data-season') === 'all');
                        });
                    }
                    renderCropCalendarCards();
                    return;
                }

                // "+N more / +N और" varieties toggle
                const varBtn = e.target.closest('.crop-var-more-btn');
                if (varBtn) {
                    const group = varBtn.getAttribute('data-var-target');
                    const count = varBtn.getAttribute('data-more-count') || '';
                    const isExpanded = varBtn.getAttribute('aria-expanded') === 'true';
                    const card = varBtn.closest('.crop-calendar-card');
                    const lang = getCropLang();
                    const ui = CROP_UI[lang];

                    if (card && group) {
                        card.querySelectorAll(`.crop-var-extra[data-var-group="${group}"]`).forEach(chip => {
                            chip.hidden = isExpanded;
                        });
                    }
                    varBtn.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
                    varBtn.textContent = isExpanded ? `+${count} ${ui.moreSuffix}` : ui.showLess;
                    return;
                }

                // "पूरी जानकारी ▾" & "कृषि सलाह" collapsible drawers
                const drawerBtn = e.target.closest('[data-drawer-target]');
                if (drawerBtn) {
                    const targetId = drawerBtn.getAttribute('data-drawer-target');
                    const drawerEl = targetId ? document.getElementById(targetId) : null;
                    if (!drawerEl) return;

                    const card = drawerBtn.closest('.crop-calendar-card');
                    const wasOpen = drawerBtn.getAttribute('aria-expanded') === 'true';
                    const lang = getCropLang();
                    const ui = CROP_UI[lang];

                    // Close sibling drawers in the same card for tidy card heights
                    if (card) {
                        card.querySelectorAll('.crop-drawer').forEach(d => { d.hidden = true; });
                        card.querySelectorAll('[data-drawer-target]').forEach(b => {
                            b.setAttribute('aria-expanded', 'false');
                            if (b.getAttribute('data-drawer-type') === 'details') {
                                b.textContent = `${ui.detailsBtn} ▾`;
                            }
                        });
                    }

                    if (!wasOpen) {
                        drawerEl.hidden = false;
                        drawerBtn.setAttribute('aria-expanded', 'true');
                        if (drawerBtn.getAttribute('data-drawer-type') === 'details') {
                            drawerBtn.textContent = `${ui.detailsBtn} ▴`;
                        }
                    }
                }
            });
        }

        if (cropSeasonPills) {
            cropSeasonPills.addEventListener('click', (e) => {
                const pill = e.target.closest('.crop-season-pill');
                if (!pill) return;
                selectedCropSeason = pill.getAttribute('data-season') || 'all';
                cropSeasonPills.querySelectorAll('.crop-season-pill').forEach(p => {
                    p.classList.toggle('active', p === pill);
                });
                renderCropCalendarCards();
            });
        }

        if (cropSearchInput) {
            cropSearchInput.addEventListener('input', () => {
                if (cachedCropData) renderCropCalendarCards();
            });
        }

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
                const selectedMandiDistrict = mandiDistrictFilter ? mandiDistrictFilter.value : '';
                const hasRecentHapur = selectedMandiDistrict === 'Hapur'
                    ? records.some(p => p.price_date && p.price_date >= '2026-11-25')
                    : true;

                mandiContent.innerHTML = `
                    <p class="geo-disclaimer" style="margin-top:0; margin-bottom:1rem;">
                        All figures are <strong>Wholesale Modal Prices per quintal (100 kg)</strong> — <em>not</em> retail prices or MSP. Each card displays its actual <strong>AGMARKNET Arrival Date</strong>.
                    </p>
                    ${selectedMandiDistrict === 'Hapur' && !hasRecentHapur ? `
                        <p class="geo-disclaimer" style="margin-top:0; margin-bottom:1rem;">
                            <strong>Hapur District Coverage Note:</strong> No verified recent Hapur district market feed was reported in the 27 Nov update (entries grouped under Ghaziabad were excluded to prevent misattribution). Only prior historical entries are shown below.
                        </p>
                    ` : ''}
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
                                <div class="mandi-price-type-label">
                                    ${escapeHTML(p.price_type || 'Wholesale modal price')} &bull; per quintal (not MSP/retail)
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
                                ${p.explanation ? `<p class="mandi-explanation-note">${escapeHTML(p.explanation)}</p>` : ''}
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
                    <p class="geo-disclaimer" style="margin-top:0; margin-bottom:1rem;">
                        <strong>Forecast vs Official IMD Warnings:</strong> Forecast temperatures, hazy sunshine and 0% precipitation probabilities come from the forecast provider (no numeric AQI supplied). IMD's 28 Nov Dense Fog warning is a <strong>West UP subdivision-level warning for isolated places</strong>, not a guaranteed district-specific alert.
                    </p>
                    <div class="timeline-grid">
                        ${activeRecords.map(w => {
                            const { validTo } = getWeatherExpiry(w);
                            const periodLabel = w.forecast_period || (w.valid_from && validTo ? (w.valid_from === validTo ? w.valid_from : `${w.valid_from} to ${validTo}`) : validTo);
                            const hasImdWarning = Boolean(w.warnings && w.warnings !== 'None');
                            const hasTemp = Boolean(w.temperature_min || w.temperature_max);
                            const imdNotice = w.official_imd_warning || '';
                            const displaySummary = w.farmer_guidance || w.description || '';

                            return `
                            <div class="crop-card">
                                <div>
                                    <div class="card-top">
                                        <div>
                                            <h3 class="card-title">${escapeHTML(w.title || 'Weather Advisory')}</h3>
                                            <span style="font-size:0.85rem; color:var(--text-muted);">${escapeHTML(w.district)} ${w.block_name ? '(' + escapeHTML(w.block_name) + ')' : ''}</span>
                                        </div>
                                        <span class="card-badge badge-verified">Active${validTo ? ' • ' + escapeHTML(validTo) : ''}</span>
                                    </div>
                                    <div class="card-meta-list">
                                        <div class="meta-item"><span>Category:</span><strong>${escapeHTML(w.advisory_type || 'General')}</strong></div>
                                        ${w.advisory_date ? `<div class="meta-item"><span>Issued / Checked:</span><strong>${escapeHTML(w.advisory_date)}</strong></div>` : ''}
                                        ${periodLabel ? `<div class="meta-item"><span>Valid Date:</span><strong>${escapeHTML(periodLabel)}</strong></div>` : ''}
                                    </div>

                                    ${hasTemp || w.rainfall_info || w.air_quality_outlook ? `
                                        <div class="weather-forecast-box">
                                            <div class="weather-subbox-label">Forecast Summary (${escapeHTML(w.data_type || 'Forecast')})</div>
                                            ${hasTemp ? `<div class="meta-item"><span>Forecast Temp:</span><strong>${escapeHTML(w.temperature_min || '—')}°C – ${escapeHTML(w.temperature_max || '—')}°C</strong></div>` : ''}
                                            ${w.rainfall_info ? `<div class="meta-item"><span>Sky / Rain Prob:</span><strong>${escapeHTML(w.rainfall_info)}</strong></div>` : ''}
                                            ${w.air_quality_outlook ? `<div class="meta-item"><span>Air Quality:</span><strong>${escapeHTML(w.air_quality_outlook)}</strong></div>` : ''}
                                        </div>
                                    ` : ''}

                                    ${hasImdWarning ? `
                                        <div class="weather-imd-warning-box">
                                            <strong>Official IMD Subdivision Warning (Isolated Places — Not District-Specific):</strong>
                                            <div>${escapeHTML(w.official_imd_warning || w.warnings)}</div>
                                            ${w.warning_scope ? `<div style="font-size:0.78rem; margin-top:0.25rem; opacity:0.9;">Scope: ${escapeHTML(w.warning_scope)}</div>` : ''}
                                        </div>
                                    ` : (imdNotice ? `
                                        <div class="weather-imd-neutral-box">
                                            <strong>Official IMD Subdivision Bulletin:</strong> ${escapeHTML(imdNotice)}
                                        </div>
                                    ` : '')}

                                    ${displaySummary ? `<p style="font-size:0.86rem; color:var(--text-secondary); margin-top:0.65rem; line-height:1.5;">${escapeHTML(displaySummary)}</p>` : ''}
                                </div>
                                <div class="card-footer-info">
                                    <span>Source: ${escapeHTML(w.source || 'IMD')}</span>
                                    ${w.source_url ? `<a href="${escapeHTML(w.source_url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent); font-weight:600;">IMD Bulletin &rarr;</a>` : ''}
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
            loadCropCalendar();
            loadMandiPrices();
            loadWeather();
            loadProductionStats();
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
