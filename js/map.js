/**
 * Village Hub — Interactive Village-Level Live Map Controller (map.html ONLY)
 * Reads live directory records (/api/villages?limit=500) and joins them with
 * verified BharatMaps/LGD & Census 2011 PC11 GeoJSON boundaries + transparent audit data.
 * Strictly never invents coordinates or boundaries for unmatched/ambiguous entries.
 */
(function () {
  'use strict';

  var DISTRICTS = [
    'Ghaziabad',
    'Hapur',
    'Meerut',
    'Gautam Buddh Nagar',
    'Aligarh',
    'Bulandshahr'
  ];

  var DIST_COLORS = {
    'Ghaziabad': '#2563EB',
    'Hapur': '#D97706',
    'Meerut': '#16A34A',
    'Gautam Buddh Nagar': '#7C3AED',
    'Aligarh': '#0891B2',
    'Bulandshahr': '#DB2777'
  };

  var REGION_BOUNDS = [[27.45, 77.15], [29.32, 78.62]];

  var state = {
    lang: 'en',
    villages: [],
    villageById: {},
    districtGeo: null,
    villageGeo: null,
    featureById: {},
    auditData: null,
    unresolvedById: {},
    activeDistrict: 'ALL',
    activeStatus: 'ALL',
    searchQuery: '',
    showDistricts: true,
    showPolygons: true,
    showMarkers: true,
    selectedVillageId: null,
    basemap: 'osm'
  };

  var map = null;
  var renderer = null;
  var tileLayers = {};
  var districtLayerGroup = null;
  var districtLayersByName = {};
  var polygonLayerGroup = null;
  var markerLayerGroup = null;
  var polyLayersById = {};
  var markerLayersById = {};

  function getI18n() {
    return window.VillageHubI18n || null;
  }

  function isHi() {
    var i18n = getI18n();
    if (i18n && typeof i18n.getLang === 'function') {
      return i18n.getLang() === 'hi';
    }
    return document.documentElement.lang === 'hi';
  }

  function txt(en, hi) {
    return isHi() ? hi : en;
  }

  function escHtml(v) {
    if (v === null || v === undefined) return '';
    return String(v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtNum(n) {
    if (n === null || n === undefined || n === '' || isNaN(Number(n))) return txt('N/A', 'उपलब्ध नहीं');
    return Number(n).toLocaleString('en-IN');
  }

  function fmtLiteracy(rate) {
    if (rate === null || rate === undefined || rate === '') return '';
    var num = Number(rate);
    if (isNaN(num)) return String(rate);
    return (num <= 1 ? (num * 100).toFixed(1) : num.toFixed(1)) + '%';
  }

  function tVillage(name) {
    var i18n = getI18n();
    return (i18n && i18n.getVillageName) ? i18n.getVillageName(name) : (name || '');
  }

  function tBlock(block) {
    var i18n = getI18n();
    return (i18n && i18n.getBlockName) ? i18n.getBlockName(block) : (block || '');
  }

  function tDist(dist) {
    var i18n = getI18n();
    return (i18n && i18n.getDistrictName) ? i18n.getDistrictName(dist) : (dist || '');
  }

  function statusMeta(matchStatus) {
    switch (matchStatus) {
      case 'LGD_VERIFIED':
        return {
          cls: 'badge-lgd',
          label: txt('LGD Official', 'LGD आधिकारिक')
        };
      case 'PC11_CENSUS_VERIFIED':
        return {
          cls: 'badge-pc11',
          label: txt('Census 2011 / PC11', 'जनगणना 2011 / PC11')
        };
      case 'LGD_URBAN_ULB':
        return {
          cls: 'badge-ulb',
          label: txt('Town / ULB (NP/NPP)', 'कस्बा / नगर निकाय')
        };
      case 'LGD_SOI_MAUZA':
        return {
          cls: 'badge-soi',
          label: txt('SOI Mauza Polygon', 'SOI मौज़ा सीमा')
        };
      case 'CROSS_DISTRICT_VERIFIED':
        return {
          cls: 'badge-cross',
          label: txt('Cross-District / Carve-out', 'अंतर-जिला / पुनर्गठित')
        };
      case 'AMBIGUOUS':
        return {
          cls: 'badge-ambiguous',
          label: txt('Ambiguous Match', 'अस्पष्ट मिलान')
        };
      default:
        return {
          cls: 'badge-unmatched',
          label: txt('Unmatched', 'सीमा उपलब्ध नहीं')
        };
    }
  }

  function devStatusLabel(status) {
    if (!status) return txt('Under Assessment', 'समीक्षाधीन');
    if (isHi()) {
      var mapHi = {
        'Completed': 'पूर्ण',
        'In Progress': 'प्रगति पर',
        'Development Started': 'कार्य शुरू',
        'Under Assessment': 'समीक्षाधीन'
      };
      return mapHi[status] || status;
    }
    return status;
  }

  function normalizeRecord(v) {
    var vid = Number(v.id || v.serialNo);
    var vname = v.villageName || v.name || '';
    var feat = state.featureById[vid] || null;
    var unres = state.unresolvedById[vid] || null;
    var mStatus = feat ? feat.properties.matchStatus : (unres ? unres.matchStatus : 'UNMATCHED');
    var mNote = feat ? feat.properties.matchNote : (unres ? unres.matchNote : txt('No official LGD boundary match verified.', 'आधिकारिक LGD सीमा उपलब्ध नहीं।'));
    return {
      id: vid,
      raw: v,
      name: vname,
      district: v.district || '',
      block: v.developmentBlock || v.tehsil || '',
      tehsil: v.tehsil || '',
      censusPop: v.censusPopulation !== undefined && v.censusPopulation !== null ? Number(v.censusPopulation) : null,
      estPop2026: v.estimatedPopulation2026 || v.population || null,
      households: v.households || null,
      literacyRate: v.literacyRate || null,
      devStatus: v.developmentStatus || v.status || '',
      problems: Array.isArray(v.problems) ? v.problems : [],
      feature: feat,
      mapped: Boolean(feat),
      matchStatus: mStatus,
      matchNote: mNote,
      vilLgd: feat ? feat.properties.vilLgd : null,
      vilCode11: feat ? feat.properties.vilCode11 : null,
      officialName: feat ? feat.properties.officialName : null,
      officialGp: feat ? feat.properties.officialGp : null,
      officialBlock: feat ? feat.properties.officialBlock : null,
      officialDistrict: feat ? feat.properties.officialDistrict : null,
      source: feat ? feat.properties.source : null,
      centroidLat: feat ? feat.properties.centroidLat : null,
      centroidLng: feat ? feat.properties.centroidLng : null
    };
  }

  function isVillageInStatusFilter(item) {
    var f = state.activeStatus;
    if (f === 'ALL') return true;
    if (f === 'MAPPED') return item.mapped;
    if (f === 'UNRESOLVED') return !item.mapped;
    if (f === 'SOI_CROSS') return item.matchStatus === 'LGD_SOI_MAUZA' || item.matchStatus === 'CROSS_DISTRICT_VERIFIED';
    return item.matchStatus === f;
  }

  function matchesSearch(item, q) {
    if (!q) return true;
    var needle = q.toLowerCase().trim();
    if (!needle) return true;
    var hay = [
      item.name,
      tVillage(item.name),
      item.district,
      tDist(item.district),
      item.block,
      tBlock(item.block),
      item.officialName || '',
      item.officialGp || '',
      item.vilLgd ? String(item.vilLgd) : '',
      item.vilCode11 ? String(item.vilCode11) : ''
    ].join(' | ').toLowerCase();
    return hay.indexOf(needle) !== -1;
  }

  function getFilteredVillages() {
    return state.villages.filter(function (item) {
      if (state.activeDistrict !== 'ALL' && item.district !== state.activeDistrict) return false;
      if (!isVillageInStatusFilter(item)) return false;
      if (!matchesSearch(item, state.searchQuery)) return false;
      return true;
    });
  }

  function buildPopupHtml(item) {
    var badge = statusMeta(item.matchStatus);
    var displayName = tVillage(item.name);
    var subParts = [];
    if (displayName !== item.name) subParts.push(item.name);
    subParts.push(tDist(item.district));
    if (item.block) subParts.push(txt('Block: ', 'ब्लॉक: ') + tBlock(item.block));

    var lgdDisplay = item.vilLgd
      ? String(item.vilLgd)
      : (item.vilCode11 ? String(item.vilCode11) : txt('Unindexed (SOI Mauza)', 'गैर-सूचीबद्ध (SOI मौज़ा)'));

    var noteHtml = '';
    if (item.matchStatus !== 'LGD_VERIFIED' || (item.officialDistrict && item.officialDistrict !== item.district)) {
      noteHtml = '<div class="vh-popup-note">' + escHtml(item.matchNote) + '</div>';
    }

    return (
      '<div class="vh-popup-body">' +
        '<div class="vh-popup-head">' +
          '<div class="vh-popup-title">' + escHtml(displayName) + '</div>' +
          '<span class="map-badge ' + badge.cls + '">' + escHtml(badge.label) + '</span>' +
        '</div>' +
        '<div class="vh-popup-sub">' + escHtml(subParts.join(' • ')) + '</div>' +
        '<div class="vh-popup-grid">' +
          '<div class="vh-popup-metric">' +
            '<span class="vh-popup-metric-label">' + escHtml(txt('Official LGD Code', 'आधिकारिक LGD कोड')) + '</span>' +
            '<span class="vh-popup-metric-val">' + escHtml(lgdDisplay) + '</span>' +
          '</div>' +
          '<div class="vh-popup-metric">' +
            '<span class="vh-popup-metric-label">' + escHtml(txt('Official Boundary Unit', 'आधिकारिक सीमा इकाई')) + '</span>' +
            '<span class="vh-popup-metric-val">' + escHtml(item.officialName || item.name) + '</span>' +
          '</div>' +
          '<div class="vh-popup-metric">' +
            '<span class="vh-popup-metric-label">' + escHtml(txt('Est. 2026 Pop.', 'अनुमानित 2026 जनसंख्या')) + '</span>' +
            '<span class="vh-popup-metric-val">' + escHtml(fmtNum(item.estPop2026)) + '</span>' +
          '</div>' +
          '<div class="vh-popup-metric">' +
            '<span class="vh-popup-metric-label">' + escHtml(txt('Census 2011 Pop.', 'जनगणना 2011')) + '</span>' +
            '<span class="vh-popup-metric-val">' + escHtml(fmtNum(item.censusPop)) + '</span>' +
          '</div>' +
          '<div class="vh-popup-metric">' +
            '<span class="vh-popup-metric-label">' + escHtml(txt('Households', 'परिवार')) + '</span>' +
            '<span class="vh-popup-metric-val">' + escHtml(fmtNum(item.households)) + '</span>' +
          '</div>' +
          '<div class="vh-popup-metric">' +
            '<span class="vh-popup-metric-label">' + escHtml(txt('Literacy / Status', 'साक्षरता / स्थिति')) + '</span>' +
            '<span class="vh-popup-metric-val">' +
              escHtml((fmtLiteracy(item.literacyRate) ? fmtLiteracy(item.literacyRate) + ' • ' : '') + devStatusLabel(item.devStatus)) +
            '</span>' +
          '</div>' +
        '</div>' +
        noteHtml +
        '<div style="font-size:0.68rem;color:var(--text-muted);margin-bottom:0.55rem;">' +
          escHtml(txt('Boundary Source: ', 'सीमा स्रोत: ') + (item.source || '')) +
        '</div>' +
        '<div class="vh-popup-actions">' +
          '<button type="button" class="vh-popup-btn primary" data-map-action="zoom-village" data-vid="' + item.id + '">' +
            escHtml(txt('Zoom to Boundary', 'सीमा पर ज़ूम करें')) +
          '</button>' +
          '<a class="vh-popup-btn" href="villages.html?district=' + encodeURIComponent(item.district) + '&search=' + encodeURIComponent(item.name) + '">' +
            escHtml(txt('Directory →', 'सूची →')) +
          '</a>' +
        '</div>' +
      '</div>'
    );
  }

  function showUnmappedBanner(item) {
    var banner = document.getElementById('map-status-banner');
    if (!banner || !item) return;
    var badge = statusMeta(item.matchStatus);
    var titleEl = document.getElementById('map-status-banner-title');
    var descEl = document.getElementById('map-status-banner-desc');
    if (titleEl) {
      titleEl.innerHTML =
        escHtml(tVillage(item.name)) + ' (' + escHtml(tDist(item.district)) + ' • ' + escHtml(tBlock(item.block)) + ') ' +
        '<span class="map-badge ' + badge.cls + '" style="margin-left:0.35rem;">' + escHtml(badge.label) + '</span>';
    }
    if (descEl) {
      descEl.innerHTML =
        '<strong>' + escHtml(txt('No boundary plotted (no fabricated coordinates): ', 'कोई काल्पनिक निर्देशांक नहीं (सीमा चिन्हित नहीं): ')) + '</strong>' +
        escHtml(item.matchNote) +
        '<br><span style="color:var(--text-muted);">' +
          escHtml(
            txt('Directory Data: ', 'डायरेक्टरी विवरण: ') +
            txt('Est. 2026 Pop: ', '2026 जनसंख्या: ') + fmtNum(item.estPop2026) +
            ' • ' + txt('Households: ', 'परिवार: ') + fmtNum(item.households) +
            (fmtLiteracy(item.literacyRate) ? (' • ' + txt('Literacy: ', 'साक्षरता: ') + fmtLiteracy(item.literacyRate)) : '')
          ) +
        '</span>';
    }
    banner.classList.add('visible');
  }

  function hideStatusBanner() {
    var banner = document.getElementById('map-status-banner');
    if (banner) banner.classList.remove('visible');
  }

  function getPolyStyle(item, selected) {
    var color = DIST_COLORS[item.district] || '#2563EB';
    if (selected) {
      return {
        color: '#111827',
        weight: 3.2,
        opacity: 1,
        fillColor: color,
        fillOpacity: 0.45
      };
    }
    return {
      color: color,
      weight: 1.5,
      opacity: 0.88,
      fillColor: color,
      fillOpacity: 0.2
    };
  }

  function updateMarkerSizes() {
    if (!map) return;
    var z = map.getZoom();
    var baseR = z >= 12 ? 6.5 : (z >= 10 ? 5.2 : 4.2);
    Object.keys(markerLayersById).forEach(function (vidStr) {
      var m = markerLayersById[vidStr];
      if (!m) return;
      var isSel = Number(vidStr) === state.selectedVillageId;
      m.setRadius(isSel ? baseR + 2.5 : baseR);
    });
  }

  function selectVillage(vid, shouldZoom) {
    var item = state.villageById[Number(vid)];
    if (!item) return;

    var prevId = state.selectedVillageId;
    state.selectedVillageId = item.id;

    if (prevId && polyLayersById[prevId] && state.villageById[prevId]) {
      polyLayersById[prevId].setStyle(getPolyStyle(state.villageById[prevId], false));
    }

    if (item.mapped) {
      hideStatusBanner();
      // Ensure filters reveal selected village if currently filtered out
      if (state.activeDistrict !== 'ALL' && state.activeDistrict !== item.district) {
        state.activeDistrict = item.district;
      }
      if (!isVillageInStatusFilter(item)) {
        state.activeStatus = 'ALL';
      }
      if (state.searchQuery && !matchesSearch(item, state.searchQuery)) {
        state.searchQuery = '';
        var inp = document.getElementById('map-village-search');
        if (inp) inp.value = '';
      }
      syncControlUI();
      applyMapFilters();

      var pLayer = polyLayersById[item.id];
      var mLayer = markerLayersById[item.id];
      if (pLayer) {
        pLayer.setStyle(getPolyStyle(item, true));
        if (pLayer.bringToFront) pLayer.bringToFront();
      }
      if (mLayer && mLayer.bringToFront) {
        mLayer.bringToFront();
      }
      updateMarkerSizes();

      var openPopupNow = function () {
        if (mLayer && state.showMarkers && map.hasLayer(markerLayerGroup)) {
          mLayer.setPopupContent(buildPopupHtml(item));
          mLayer.openPopup();
        } else if (pLayer && map.hasLayer(polygonLayerGroup)) {
          pLayer.setPopupContent(buildPopupHtml(item));
          pLayer.openPopup([item.centroidLat, item.centroidLng]);
        }
      };

      if (shouldZoom && pLayer) {
        var b = pLayer.getBounds();
        if (b && b.isValid()) {
          map.once('moveend', openPopupNow);
          map.flyToBounds(b.pad(0.45), { maxZoom: 14, duration: 0.45 });
        } else {
          openPopupNow();
        }
      } else {
        openPopupNow();
      }
    } else {
      if (map) map.closePopup();
      showUnmappedBanner(item);
      if (shouldZoom && districtLayersByName[item.district]) {
        var db = districtLayersByName[item.district].getBounds();
        if (db && db.isValid()) {
          map.flyToBounds(db.pad(0.08), { maxZoom: 11, duration: 0.45 });
        }
      }
    }

    renderVillageList();
    var rowEl = document.querySelector('.map-list-item[data-vid="' + item.id + '"]');
    if (rowEl && rowEl.scrollIntoView) {
      rowEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  function applyMapFilters() {
    if (!map) return;

    // Districts visibility & emphasis
    if (districtLayerGroup) {
      if (state.showDistricts) {
        if (!map.hasLayer(districtLayerGroup)) map.addLayer(districtLayerGroup);
      } else {
        if (map.hasLayer(districtLayerGroup)) map.removeLayer(districtLayerGroup);
      }
      Object.keys(districtLayersByName).forEach(function (dName) {
        var layer = districtLayersByName[dName];
        var isActive = (state.activeDistrict === 'ALL' || state.activeDistrict === dName);
        var color = DIST_COLORS[dName] || '#475569';
        layer.setStyle({
          color: color,
          weight: state.activeDistrict === dName ? 2.8 : 1.8,
          dashArray: state.activeDistrict === dName ? null : '5 4',
          opacity: isActive ? 0.85 : 0.25,
          fillColor: color,
          fillOpacity: state.activeDistrict === dName ? 0.04 : 0.01
        });
      });
    }

    // Villages polygons + centroid markers
    if (polygonLayerGroup) {
      if (state.showPolygons && !map.hasLayer(polygonLayerGroup)) map.addLayer(polygonLayerGroup);
      if (!state.showPolygons && map.hasLayer(polygonLayerGroup)) map.removeLayer(polygonLayerGroup);
    }
    if (markerLayerGroup) {
      if (state.showMarkers && !map.hasLayer(markerLayerGroup)) map.addLayer(markerLayerGroup);
      if (!state.showMarkers && map.hasLayer(markerLayerGroup)) map.removeLayer(markerLayerGroup);
    }

    state.villages.forEach(function (item) {
      if (!item.mapped) return;
      var visible = (state.activeDistrict === 'ALL' || item.district === state.activeDistrict) &&
                    isVillageInStatusFilter(item) &&
                    matchesSearch(item, state.searchQuery);
      var pLayer = polyLayersById[item.id];
      var mLayer = markerLayersById[item.id];
      if (pLayer && polygonLayerGroup) {
        if (visible && !polygonLayerGroup.hasLayer(pLayer)) polygonLayerGroup.addLayer(pLayer);
        if (!visible && polygonLayerGroup.hasLayer(pLayer)) polygonLayerGroup.removeLayer(pLayer);
      }
      if (mLayer && markerLayerGroup) {
        if (visible && !markerLayerGroup.hasLayer(mLayer)) markerLayerGroup.addLayer(mLayer);
        if (!visible && markerLayerGroup.hasLayer(mLayer)) markerLayerGroup.removeLayer(mLayer);
      }
    });
  }

  function renderMapLayers() {
    var mapEl = document.getElementById('live-village-map');
    if (!mapEl || typeof L === 'undefined') return;

    renderer = L.canvas({ padding: 0.5 });

    map = L.map(mapEl, {
      center: [28.45, 77.82],
      zoom: 9,
      minZoom: 8,
      maxZoom: 17,
      preferCanvas: true,
      zoomControl: true
    });

    map.attributionControl.setPrefix(false);
    map.attributionControl.addAttribution(
      'Boundaries: <a href="https://lgdirectory.gov.in" target="_blank" rel="noopener">LGD / BharatMaps</a> &amp; Census 2011 / SHRUG v2.0'
    );

    tileLayers.osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    });

    tileLayers.sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: '&copy; Esri World Imagery'
    });

    tileLayers.osm.addTo(map);

    districtLayerGroup = L.layerGroup().addTo(map);
    polygonLayerGroup = L.layerGroup().addTo(map);
    markerLayerGroup = L.layerGroup().addTo(map);

    // 1. Render 6 official District Boundaries
    if (state.districtGeo && Array.isArray(state.districtGeo.features)) {
      state.districtGeo.features.forEach(function (df) {
        var dName = df.properties.district;
        var color = DIST_COLORS[dName] || '#475569';
        var layer = L.geoJSON(df, {
          renderer: renderer,
          style: {
            color: color,
            weight: 1.8,
            dashArray: '5 4',
            opacity: 0.8,
            fillColor: color,
            fillOpacity: 0.02
          }
        });
        layer.on('click', function () {
          setDistrictFilter(dName, true);
        });
        layer.addTo(districtLayerGroup);
        districtLayersByName[dName] = layer;
      });
    }

    // 2. Render 223 Verified Village Boundary Polygons + Centroid Circle Markers
    state.villages.forEach(function (item) {
      if (!item.mapped || !item.feature) return;
      var color = DIST_COLORS[item.district] || '#2563EB';
      var geoLayer = L.geoJSON(item.feature, {
        renderer: renderer,
        style: function () {
          return getPolyStyle(item, item.id === state.selectedVillageId);
        }
      });

      var pLayer = geoLayer.getLayers()[0] || geoLayer;
      pLayer.bindTooltip(function () {
        var b = statusMeta(item.matchStatus);
        return '<strong>' + escHtml(tVillage(item.name)) + '</strong><br>' +
          escHtml(tDist(item.district) + ' • ' + tBlock(item.block)) +
          (item.vilLgd ? ('<br>LGD: ' + escHtml(item.vilLgd)) : '') +
          ' • ' + escHtml(b.label);
      }, { sticky: true, className: 'vh-map-tooltip', direction: 'top' });

      pLayer.bindPopup(function () {
        return buildPopupHtml(item);
      }, { className: 'vh-map-popup', maxWidth: 320 });

      pLayer.on('mouseover', function () {
        if (item.id !== state.selectedVillageId) {
          pLayer.setStyle({ weight: 2.6, fillOpacity: 0.36 });
        }
      });
      pLayer.on('mouseout', function () {
        if (item.id !== state.selectedVillageId) {
          pLayer.setStyle(getPolyStyle(item, false));
        }
      });
      pLayer.on('click', function () {
        selectVillage(item.id, false);
      });

      polyLayersById[item.id] = pLayer;
      polygonLayerGroup.addLayer(pLayer);

      // Individual interactive centroid marker (keeps tiny villages visible & clickable at all zoom levels)
      var marker = L.circleMarker([item.centroidLat, item.centroidLng], {
        renderer: renderer,
        radius: 4.5,
        color: '#ffffff',
        weight: 1.4,
        opacity: 0.95,
        fillColor: color,
        fillOpacity: 0.92
      });
      marker.bindTooltip(function () {
        return '<strong>' + escHtml(tVillage(item.name)) + '</strong> (' + escHtml(tDist(item.district)) + ')' +
          (item.vilLgd ? (' • LGD ' + escHtml(item.vilLgd)) : '');
      }, { className: 'vh-map-tooltip', direction: 'top', offset: [0, -4] });

      marker.bindPopup(function () {
        return buildPopupHtml(item);
      }, { className: 'vh-map-popup', maxWidth: 320 });

      marker.on('click', function () {
        selectVillage(item.id, false);
      });

      markerLayersById[item.id] = marker;
      markerLayerGroup.addLayer(marker);
    });

    map.on('zoomend', updateMarkerSizes);
    map.fitBounds(REGION_BOUNDS, { padding: [16, 16] });
    updateMarkerSizes();

    // Delegate popup button click ("Zoom to Boundary")
    mapEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-map-action="zoom-village"]');
      if (btn) {
        var vid = Number(btn.getAttribute('data-vid'));
        selectVillage(vid, true);
      }
    });
  }

  function setDistrictFilter(dist, fitZoom) {
    state.activeDistrict = dist || 'ALL';
    syncControlUI();
    applyMapFilters();
    renderVillageList();

    if (fitZoom && map) {
      if (state.activeDistrict === 'ALL') {
        map.fitBounds(REGION_BOUNDS, { padding: [16, 16] });
      } else if (districtLayersByName[state.activeDistrict]) {
        var b = districtLayersByName[state.activeDistrict].getBounds();
        if (b && b.isValid()) {
          map.flyToBounds(b.pad(0.06), { maxZoom: 11, duration: 0.45 });
        }
      }
    }
  }

  function renderStatsStrip() {
    var audit = state.auditData || {};
    var total = audit.totalDirectoryVillages || state.villages.length || 270;
    var matched = audit.matchedCount || 0;
    var pct = total ? ((matched / total) * 100).toFixed(1) : '0.0';

    var elTotal = document.getElementById('stat-total-val');
    var elMatched = document.getElementById('stat-matched-val');
    var elMatchedSub = document.getElementById('stat-matched-sub');

    if (elTotal) elTotal.textContent = String(total);
    if (elMatched) elMatched.textContent = String(matched);
    if (elMatchedSub) elMatchedSub.textContent = pct + '% ' + txt('of directory mapped', 'गाँव मानचित्र पर');
  }

  function renderDistrictPills() {
    var container = document.getElementById('map-district-pills');
    if (!container) return;
    var auditByDist = (state.auditData && state.auditData.byDistrict) ? state.auditData.byDistrict : {};
    var html = '';

    var allActive = state.activeDistrict === 'ALL' ? ' active' : '';
    html += '<button type="button" class="map-dist-pill' + allActive + '" data-dist="ALL">' +
      escHtml(txt('All Districts', 'सभी ज़िले')) + ' (270)</button>';

    DISTRICTS.forEach(function (d) {
      var act = state.activeDistrict === d ? ' active' : '';
      var info = auditByDist[d] || { total: 45, matched: 0 };
      var color = DIST_COLORS[d] || '#2563EB';
      html += '<button type="button" class="map-dist-pill' + act + '" data-dist="' + escHtml(d) + '">' +
        '<span class="dist-dot" style="background:' + color + ';"></span>' +
        escHtml(tDist(d)) + ' (' + info.matched + '/' + info.total + ')' +
      '</button>';
    });

    container.innerHTML = html;
  }

  function renderStatusSelectOptions() {
    var sel = document.getElementById('map-status-filter');
    if (!sel) return;
    var sb = (state.auditData && state.auditData.statusBreakdown) ? state.auditData.statusBreakdown : {};
    var mappedTotal = state.auditData ? state.auditData.matchedCount : 0;
    var unresolvedTotal = state.auditData ? (state.auditData.ambiguousCount + state.auditData.unmatchedCount) : 0;
    var soiCross = (sb.LGD_SOI_MAUZA || 0) + (sb.CROSS_DISTRICT_VERIFIED || 0);

    var opts = [
      ['ALL', txt('All Directory Records (270)', 'सभी 270 गाँव दिखाएँ')],
      ['MAPPED', txt('Mapped Boundaries (' + mappedTotal + ')', 'मानचित्र पर उपलब्ध (' + mappedTotal + ')')],
      ['LGD_VERIFIED', txt('Official LGD Villages (' + (sb.LGD_VERIFIED || 0) + ')', 'आधिकारिक LGD गाँव (' + (sb.LGD_VERIFIED || 0) + ')')],
      ['PC11_CENSUS_VERIFIED', txt('Census 2011 / PC11 (' + (sb.PC11_CENSUS_VERIFIED || 0) + ')', 'जनगणना 2011 / PC11 (' + (sb.PC11_CENSUS_VERIFIED || 0) + ')')],
      ['LGD_URBAN_ULB', txt('Town / ULB Fallback (' + (sb.LGD_URBAN_ULB || 0) + ')', 'कस्बा / नगर निकाय (' + (sb.LGD_URBAN_ULB || 0) + ')')],
      ['SOI_CROSS', txt('SOI Mauza & Cross-District (' + soiCross + ')', 'SOI मौज़ा व अंतर-जिला (' + soiCross + ')')],
      ['UNRESOLVED', txt('Unmatched & Ambiguous (' + unresolvedTotal + ')', 'अस्पष्ट व अमिलान (' + unresolvedTotal + ')')]
    ];

    sel.innerHTML = opts.map(function (o) {
      var selected = o[0] === state.activeStatus ? ' selected' : '';
      return '<option value="' + escHtml(o[0]) + '"' + selected + '>' + escHtml(o[1]) + '</option>';
    }).join('');
  }

  function renderSearchDropdown() {
    var dd = document.getElementById('map-search-dropdown');
    var clearBtn = document.getElementById('map-search-clear');
    if (!dd) return;

    var q = state.searchQuery.trim();
    if (clearBtn) clearBtn.classList.toggle('visible', q.length > 0);

    if (!q) {
      dd.classList.remove('open');
      dd.innerHTML = '';
      return;
    }

    var needle = q.toLowerCase();
    var matches = state.villages.filter(function (item) {
      return matchesSearch(item, q);
    });

    // Prioritize startsWith matches and mapped boundaries while keeping small & unmatched villages searchable
    matches.sort(function (a, b) {
      var aStart = (a.name.toLowerCase().indexOf(needle) === 0 || tVillage(a.name).toLowerCase().indexOf(needle) === 0) ? 0 : 1;
      var bStart = (b.name.toLowerCase().indexOf(needle) === 0 || tVillage(b.name).toLowerCase().indexOf(needle) === 0) ? 0 : 1;
      if (aStart !== bStart) return aStart - bStart;
      if (a.mapped !== b.mapped) return a.mapped ? -1 : 1;
      return a.name.localeCompare(b.name);
    });

    var top = matches.slice(0, 14);
    if (!top.length) {
      dd.innerHTML = '<div class="map-search-item"><span class="map-search-item-sub">' +
        escHtml(txt('No matching village or LGD code found.', 'कोई मिलता-जुलता गाँव या LGD कोड नहीं मिला।')) +
        '</span></div>';
      dd.classList.add('open');
      return;
    }

    dd.innerHTML = top.map(function (item) {
      var b = statusMeta(item.matchStatus);
      return '<button type="button" class="map-search-item" data-search-vid="' + item.id + '">' +
        '<div class="map-search-item-main">' +
          '<span class="map-search-item-name">' + escHtml(tVillage(item.name)) + '</span>' +
          '<span class="map-search-item-sub">' +
            escHtml(tDist(item.district) + ' • ' + tBlock(item.block)) +
            (item.vilLgd ? (' • LGD ' + escHtml(item.vilLgd)) : '') +
          '</span>' +
        '</div>' +
        '<span class="map-badge ' + b.cls + '">' + escHtml(b.label) + '</span>' +
      '</button>';
    }).join('');
    dd.classList.add('open');
  }

  function renderVillageList() {
    var listEl = document.getElementById('map-village-list');
    var countEl = document.getElementById('map-list-count');
    if (!listEl) return;

    var mappedVillages = state.villages.filter(function (item) { return item.mapped; });
    if (countEl) {
      countEl.textContent = mappedVillages.length + '/' + mappedVillages.length;
    }

    if (!mappedVillages.length) {
      listEl.innerHTML = '<div style="padding:1.25rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">' +
        escHtml(txt('No verified villages loaded.', 'कोई सत्यापित गाँव लोड नहीं हुआ।')) +
        '</div>';
      return;
    }

    listEl.innerHTML = mappedVillages.map(function (item) {
      var badge = statusMeta(item.matchStatus);
      var selCls = item.id === state.selectedVillageId ? ' selected' : '';
      var popLabel = item.estPop2026 ? (txt('Pop: ', 'जन.: ') + fmtNum(item.estPop2026)) : '';
      var lgdLabel = item.vilLgd ? ('LGD ' + item.vilLgd) : 'SOI Mauza';
      var metaParts = [tDist(item.district), tBlock(item.block), lgdLabel, popLabel].filter(Boolean);

      return '<button type="button" class="map-list-item' + selCls + '" data-vid="' + item.id + '">' +
        '<div class="map-list-row1">' +
          '<span class="map-list-name">' + escHtml(tVillage(item.name)) + '</span>' +
          '<span class="map-badge ' + badge.cls + '">' + escHtml(badge.label) + '</span>' +
        '</div>' +
        '<div class="map-list-meta">' + escHtml(metaParts.join(' • ')) + '</div>' +
      '</button>';
    }).join('');
  }

  function renderLegendAndAudit() {
    var legendItems = document.getElementById('map-legend-items');
    var auditByDist = (state.auditData && state.auditData.byDistrict) ? state.auditData.byDistrict : {};
    if (legendItems) {
      legendItems.innerHTML = DISTRICTS.map(function (d) {
        var info = auditByDist[d] || { total: 45, matched: 0 };
        var color = DIST_COLORS[d] || '#2563EB';
        return '<span class="map-legend-item">' +
          '<span style="width:10px;height:10px;border-radius:50%;background:' + color + ';display:inline-block;"></span>' +
          '<strong>' + escHtml(tDist(d)) + ':</strong> ' + info.matched + '/' + info.total + ' ' + escHtml(txt('mapped', 'चिन्हित')) +
        '</span>';
      }).join('');
    }

    var auditDistGrid = document.getElementById('map-audit-dist-grid');
    if (auditDistGrid) {
      auditDistGrid.innerHTML = DISTRICTS.map(function (d) {
        var info = auditByDist[d] || { total: 45, matched: 0, ambiguous: 0, unmatched: 0 };
        return '<div class="map-audit-dist-box">' +
          '<div style="font-weight:700;color:var(--text-primary);margin-bottom:0.2rem;">' + escHtml(tDist(d)) + '</div>' +
          '<div style="color:var(--text-secondary);">' +
            escHtml(txt('Mapped', 'मानचित्रित')) + ': <strong>' + info.matched + '</strong> / ' + info.total +
            ' • ' + escHtml(txt('Ambiguous', 'अस्पष्ट')) + ': <strong>' + info.ambiguous + '</strong>' +
            ' • ' + escHtml(txt('Unmatched', 'अमिलान')) + ': <strong>' + info.unmatched + '</strong>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    var tbody = document.getElementById('map-unresolved-tbody');
    if (tbody && state.auditData && Array.isArray(state.auditData.unresolved)) {
      tbody.innerHTML = state.auditData.unresolved.map(function (u) {
        var b = statusMeta(u.matchStatus);
        return '<tr>' +
          '<td>#' + escHtml(u.id) + '</td>' +
          '<td><strong>' + escHtml(tVillage(u.name)) + '</strong>' + (tVillage(u.name) !== u.name ? ('<br><small>' + escHtml(u.name) + '</small>') : '') + '</td>' +
          '<td>' + escHtml(tDist(u.district)) + '<br><small>' + escHtml(tBlock(u.block)) + '</small></td>' +
          '<td><span class="map-badge ' + b.cls + '">' + escHtml(b.label) + '</span></td>' +
          '<td>' + escHtml(u.matchNote) + '</td>' +
        '</tr>';
      }).join('');
    }
  }

  function syncControlUI() {
    renderDistrictPills();
    renderStatusSelectOptions();
    document.querySelectorAll('.map-stat-card').forEach(function (card) {
      var target = card.getAttribute('data-stat-filter');
      card.classList.toggle('active',
        (target === 'ALL' && state.activeStatus === 'ALL') ||
        (target === 'MAPPED' && state.activeStatus === 'MAPPED') ||
        (target === 'UNRESOLVED' && state.activeStatus === 'UNRESOLVED')
      );
    });
  }

  function translateStaticLabels() {
    var searchInp = document.getElementById('map-village-search');
    if (searchInp) {
      searchInp.placeholder = txt(
        'Search 270 villages by name, block, district or LGD code...',
        'नाम, ब्लॉक, ज़िले या LGD कोड से 270 गाँव खोजें...'
      );
    }
    var mapElText = {
      'map-reset-btn-text': ['Reset View', 'पूरा क्षेत्र देखें'],
      'map-toggle-districts-text': ['Districts', 'ज़िला सीमा'],
      'map-toggle-polygons-text': ['Boundaries', 'ग्राम सीमाएँ'],
      'map-toggle-markers-text': ['Markers', 'केंद्र बिंदु'],
      'map-list-title': ['Village Explorer', 'ग्राम सूची'],
      'stat-total-label': ['Directory Villages', 'कुल गाँव'],
      'stat-total-sub': ['6 West UP districts (45 each)', '6 पश्चिमी यूपी ज़िले (प्रत्येक 45)'],
      'stat-matched-label': ['Verified Boundaries', 'सत्यापित सीमाएँ'],
      'map-audit-title': ['LGD Verification & Unmatched Villages Audit (47 Unplotted)', 'LGD सत्यापन व अमिलान गाँव ऑडिट (47 अचिन्हित गाँव)'],
      'map-audit-sub': ['Inspect why 13 ambiguous and 34 unmatched records are intentionally omitted rather than assigned fake pins', 'देखें कि 13 अस्पष्ट व 34 अमिलान प्रविष्टियों पर काल्पनिक पिन क्यों नहीं लगाए गए'],
      'basemap-osm-btn': ['Street Map', 'सड़क मानचित्र'],
      'basemap-sat-btn': ['Satellite', 'सैटेलाइट'],
      'map-header-desc': [
        'Interactive village-level GIS map of 270 directory villages across Ghaziabad, Hapur, Meerut, Gautam Buddh Nagar, Aligarh, and Bulandshahr — displaying 223 LGD & Census 2011 verified boundaries with transparent reporting for 47 unresolved entries.',
        'गाज़ियाबाद, हापुड़, मेरठ, गौतम बुद्ध नगर, अलीगढ़ और बुलंदशहर के 270 गाँवों का इंटरैक्टिव मानचित्र — 223 सत्यापित LGD एवं जनगणना 2011 ग्राम सीमाओं और 47 अस्पष्ट/अमिलान प्रविष्टियों के पारदर्शी विवरण सहित।'
      ]
    };
    Object.keys(mapElText).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = txt(mapElText[id][0], mapElText[id][1]);
    });
  }

  function wireControls() {
    var searchInp = document.getElementById('map-village-search');
    var clearBtn = document.getElementById('map-search-clear');
    var dropdown = document.getElementById('map-search-dropdown');

    if (searchInp) {
      searchInp.addEventListener('input', function () {
        state.searchQuery = searchInp.value || '';
        renderSearchDropdown();
        applyMapFilters();
        renderVillageList();
      });
      searchInp.addEventListener('focus', function () {
        if ((searchInp.value || '').trim()) renderSearchDropdown();
      });
      searchInp.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && dropdown) {
          dropdown.classList.remove('open');
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.searchQuery = '';
        if (searchInp) searchInp.value = '';
        renderSearchDropdown();
        applyMapFilters();
        renderVillageList();
      });
    }

    if (dropdown) {
      dropdown.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-search-vid]');
        if (!btn) return;
        var vid = Number(btn.getAttribute('data-search-vid'));
        dropdown.classList.remove('open');
        selectVillage(vid, true);
      });
    }

    document.addEventListener('click', function (e) {
      if (dropdown && !e.target.closest('.map-search-wrap')) {
        dropdown.classList.remove('open');
      }
    });

    var pillsEl = document.getElementById('map-district-pills');
    if (pillsEl) {
      pillsEl.addEventListener('click', function (e) {
        var pill = e.target.closest('[data-dist]');
        if (!pill) return;
        setDistrictFilter(pill.getAttribute('data-dist'), true);
      });
    }

    var statusSel = document.getElementById('map-status-filter');
    if (statusSel) {
      statusSel.addEventListener('change', function () {
        state.activeStatus = statusSel.value || 'ALL';
        syncControlUI();
        applyMapFilters();
        renderVillageList();
      });
    }

    var resetBtn = document.getElementById('map-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.activeDistrict = 'ALL';
        state.activeStatus = 'ALL';
        state.searchQuery = '';
        state.selectedVillageId = null;
        if (searchInp) searchInp.value = '';
        hideStatusBanner();
        if (map) map.closePopup();
        renderSearchDropdown();
        syncControlUI();
        applyMapFilters();
        renderVillageList();
        if (map) map.fitBounds(REGION_BOUNDS, { padding: [16, 16] });
      });
    }

    var togDist = document.getElementById('map-toggle-districts');
    var togPoly = document.getElementById('map-toggle-polygons');
    var togMark = document.getElementById('map-toggle-markers');
    if (togDist) togDist.addEventListener('change', function () { state.showDistricts = togDist.checked; applyMapFilters(); });
    if (togPoly) togPoly.addEventListener('change', function () { state.showPolygons = togPoly.checked; applyMapFilters(); });
    if (togMark) togMark.addEventListener('change', function () { state.showMarkers = togMark.checked; applyMapFilters(); });

    var listEl = document.getElementById('map-village-list');
    if (listEl) {
      listEl.addEventListener('click', function (e) {
        var row = e.target.closest('[data-vid]');
        if (!row) return;
        selectVillage(Number(row.getAttribute('data-vid')), true);
      });
    }

    var bannerClose = document.getElementById('map-status-banner-close');
    if (bannerClose) bannerClose.addEventListener('click', hideStatusBanner);

    document.querySelectorAll('.map-stat-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var filterKey = card.getAttribute('data-stat-filter');
        if (filterKey === 'UNRESOLVED') {
          state.activeStatus = 'UNRESOLVED';
          var body = document.getElementById('map-audit-body');
          var chev = document.getElementById('map-audit-chevron');
          if (body) body.classList.add('open');
          if (chev) chev.textContent = '▴';
        } else {
          state.activeStatus = filterKey || 'ALL';
        }
        syncControlUI();
        applyMapFilters();
        renderVillageList();
      });
    });

    var auditToggle = document.getElementById('map-audit-toggle');
    if (auditToggle) {
      auditToggle.addEventListener('click', function () {
        var body = document.getElementById('map-audit-body');
        var chev = document.getElementById('map-audit-chevron');
        if (!body) return;
        var willOpen = !body.classList.contains('open');
        body.classList.toggle('open', willOpen);
        auditToggle.setAttribute('aria-expanded', String(willOpen));
        if (chev) chev.textContent = willOpen ? '▴' : '▾';
      });
    }

    var osmBtn = document.getElementById('basemap-osm-btn');
    var satBtn = document.getElementById('basemap-sat-btn');
    if (osmBtn && satBtn) {
      osmBtn.addEventListener('click', function () {
        if (!map || state.basemap === 'osm') return;
        state.basemap = 'osm';
        if (map.hasLayer(tileLayers.sat)) map.removeLayer(tileLayers.sat);
        tileLayers.osm.addTo(map);
        osmBtn.classList.add('active');
        satBtn.classList.remove('active');
      });
      satBtn.addEventListener('click', function () {
        if (!map || state.basemap === 'sat') return;
        state.basemap = 'sat';
        if (map.hasLayer(tileLayers.osm)) map.removeLayer(tileLayers.osm);
        tileLayers.sat.addTo(map);
        satBtn.classList.add('active');
        osmBtn.classList.remove('active');
      });
    }

    window.addEventListener('vh_language_changed', function () {
      state.lang = isHi() ? 'hi' : 'en';
      translateStaticLabels();
      renderStatsStrip();
      syncControlUI();
      renderVillageList();
      renderLegendAndAudit();
      if (state.selectedVillageId && state.villageById[state.selectedVillageId]) {
        var selItem = state.villageById[state.selectedVillageId];
        if (!selItem.mapped) {
          showUnmappedBanner(selItem);
        } else {
          var selM = markerLayersById[selItem.id];
          var selP = polyLayersById[selItem.id];
          if (selM && selM.isPopupOpen && selM.isPopupOpen()) {
            selM.setPopupContent(buildPopupHtml(selItem));
          } else if (selP && selP.isPopupOpen && selP.isPopupOpen()) {
            selP.setPopupContent(buildPopupHtml(selItem));
          }
        }
      }
    });
  }

  function fetchVillagesList() {
    if (window.VillageHubAPI && typeof window.VillageHubAPI.getVillages === 'function') {
      return window.VillageHubAPI.getVillages({ limit: 500 }).then(function (res) {
        if (res && Array.isArray(res.data) && res.data.length) return res.data;
        throw new Error('Empty API response');
      });
    }
    return fetch('/api/villages?limit=500').then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (res) {
      return res.data || [];
    });
  }

  function init() {
    var mapEl = document.getElementById('live-village-map');
    if (!mapEl) return;

    translateStaticLabels();
    wireControls();

    Promise.all([
      fetchVillagesList(),
      fetch('data/wup-districts.geojson').then(function (r) { return r.json(); }),
      fetch('data/wup-villages-geo.geojson').then(function (r) { return r.json(); }),
      fetch('data/wup-villages-audit.json').then(function (r) { return r.json(); })
    ]).then(function (results) {
      var apiVillages = results[0];
      state.districtGeo = results[1];
      state.villageGeo = results[2];
      state.auditData = results[3];

      if (state.villageGeo && Array.isArray(state.villageGeo.features)) {
        state.villageGeo.features.forEach(function (f) {
          state.featureById[Number(f.properties.villageId)] = f;
        });
      }
      if (state.auditData && Array.isArray(state.auditData.unresolved)) {
        state.auditData.unresolved.forEach(function (u) {
          state.unresolvedById[Number(u.id)] = u;
        });
      }

      state.villages = apiVillages.map(normalizeRecord);
      state.villages.forEach(function (item) {
        state.villageById[item.id] = item;
      });

      renderStatsStrip();
      syncControlUI();
      renderVillageList();
      renderLegendAndAudit();
      renderMapLayers();
      applyMapFilters();

      // Deep link support (?village=ID or ?district=NAME)
      var params = new URLSearchParams(window.location.search);
      var qDist = params.get('district');
      var qVid = params.get('village');
      if (qDist && DISTRICTS.indexOf(qDist) !== -1) {
        setDistrictFilter(qDist, true);
      }
      if (qVid && state.villageById[Number(qVid)]) {
        selectVillage(Number(qVid), true);
      }
    }).catch(function (err) {
      console.error('Live Map initialization failed:', err);
      mapEl.innerHTML = '<div style="padding:2rem;text-align:center;color:var(--text-secondary);">' +
        escHtml(txt('Unable to load verified village boundary data. Please ensure the local server is running.', 'सत्यापित ग्राम सीमा डेटा लोड नहीं हो सका। कृपया स्थानीय सर्वर जांचें।')) +
        '</div>';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
