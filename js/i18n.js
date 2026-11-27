/**
 * Village Hub — i18n Engine
 * Supports EN (default) and HI.
 * Load order: lang/hi.js → js/i18n.js (both deferred)
 *
 * API:
 *   window.VillageHubI18n.t(key, fallback)  — translate a key
 *   window.VillageHubI18n.getLang()          — current language code
 *   window.VillageHubI18n.setLang(lang)      — switch language
 *   window.VillageHubI18n.applyTranslations() — re-apply to DOM
 *
 * DOM attributes:
 *   data-i18n="key"             — sets textContent
 *   data-i18n-html="key"        — sets innerHTML
 *   data-i18n-placeholder="key" — sets placeholder
 *   data-i18n-title="key"       — sets title attr
 *   data-i18n-aria="key"        — sets aria-label
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'hi'];
  var currentLang = 'en';

  /* ——— Persistence ——— */
  function readLang() {
    try {
      var v = localStorage.getItem('vh_lang');
      return SUPPORTED.indexOf(v) !== -1 ? v : 'en';
    } catch (e) { return 'en'; }
  }

  function saveLang(lang) {
    try { localStorage.setItem('vh_lang', lang); } catch (e) {}
  }

  /* ——— Dictionary ——— */
  function getDict() {
    return (currentLang === 'hi' && window.VILLAGE_HUB_TRANSLATIONS_HI)
      ? window.VILLAGE_HUB_TRANSLATIONS_HI : null;
  }

  /* ——— Public: translate ——— */
  function t(key, fallback) {
    var dict = getDict();
    if (dict && dict[key] && typeof dict[key] === 'string' && dict[key].trim() !== '') {
      return dict[key];
    }
    return (fallback !== undefined) ? fallback : key;
  }

  /* ——— Helper: decode common HTML entities in textContent ——— */
  function decodeEntities(str) {
    if (typeof str !== 'string') return str;
    return str.replace(/&rarr;/g, '→')
              .replace(/&larr;/g, '←')
              .replace(/&amp;/g, '&')
              .replace(/&gt;/g, '>')
              .replace(/&lt;/g, '<')
              .replace(/&bull;/g, '•');
  }

  /* ——— Village, Block & District Translation Helpers ——— */
  function getVillageName(name) {
    if (!name) return '';
    if (currentLang === 'hi' && window.VILLAGE_TRANSLATIONS_HI && window.VILLAGE_TRANSLATIONS_HI.villages) {
      return window.VILLAGE_TRANSLATIONS_HI.villages[name] || name;
    }
    return name;
  }

  function getBlockName(block) {
    if (!block) return '';
    if (currentLang === 'hi' && window.VILLAGE_TRANSLATIONS_HI && window.VILLAGE_TRANSLATIONS_HI.blocks) {
      return window.VILLAGE_TRANSLATIONS_HI.blocks[block] || block;
    }
    return block;
  }

  function getDistrictName(dist) {
    if (!dist) return '';
    if (currentLang === 'hi' && window.VILLAGE_TRANSLATIONS_HI && window.VILLAGE_TRANSLATIONS_HI.districts) {
      return window.VILLAGE_TRANSLATIONS_HI.districts[dist] || dist;
    }
    return dist;
  }

  /* ——— DOM Attribute Applier ——— */
  function applyTranslations() {
    var dict = getDict();

    /* textContent */
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!el.hasAttribute('data-i18n-orig')) {
        el.setAttribute('data-i18n-orig', el.textContent || '');
      }
      var val = (dict && dict[key] && typeof dict[key] === 'string' && dict[key].trim() !== '')
        ? dict[key]
        : (el.getAttribute('data-i18n-orig') || '');
      el.textContent = decodeEntities(val);
    });

    /* innerHTML */
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (!el.hasAttribute('data-i18n-html-orig')) {
        el.setAttribute('data-i18n-html-orig', el.innerHTML || '');
      }
      el.innerHTML = (dict && dict[key] && typeof dict[key] === 'string' && dict[key].trim() !== '')
        ? dict[key]
        : (el.getAttribute('data-i18n-html-orig') || '');
    });

    /* placeholder */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (!el.hasAttribute('data-i18n-ph-orig')) {
        el.setAttribute('data-i18n-ph-orig', el.placeholder || '');
      }
      el.placeholder = (dict && dict[key] && typeof dict[key] === 'string' && dict[key].trim() !== '')
        ? dict[key]
        : (el.getAttribute('data-i18n-ph-orig') || '');
    });

    /* title */
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-title');
      if (!el.hasAttribute('data-i18n-title-orig')) {
        el.setAttribute('data-i18n-title-orig', el.title || '');
      }
      el.title = (dict && dict[key] && typeof dict[key] === 'string' && dict[key].trim() !== '')
        ? dict[key]
        : (el.getAttribute('data-i18n-title-orig') || '');
    });

    /* aria-label */
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (!el.hasAttribute('data-i18n-aria-orig')) {
        el.setAttribute('data-i18n-aria-orig', el.getAttribute('aria-label') || '');
      }
      el.setAttribute('aria-label',
        (dict && dict[key] && typeof dict[key] === 'string' && dict[key].trim() !== '')
          ? dict[key]
          : (el.getAttribute('data-i18n-aria-orig') || '')
      );
    });
  }

  /* ——— Toggle Button UI ——— */
  function updateToggleUI() {
    document.querySelectorAll('.lang-toggle-btn').forEach(function (btn) {
      btn.querySelectorAll('.lang-opt').forEach(function (opt) {
        opt.classList.toggle('active', opt.getAttribute('data-lang') === currentLang);
      });
    });
  }

  /* ——— Public: setLang ——— */
  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    currentLang = lang;
    saveLang(lang);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.classList.toggle('lang-hi', lang === 'hi');
    applyTranslations();
    updateToggleUI();
    /* Notify app.js / documents.js to re-render dynamic content */
    window.dispatchEvent(new CustomEvent('vh_language_changed', { detail: { lang: lang } }));
  }

  /* ——— Wire Toggle Buttons ——— */
  function wireButtons() {
    document.querySelectorAll('.lang-toggle-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(currentLang === 'en' ? 'hi' : 'en');
      });
    });
  }

  /* ——— Boot ——— */
  currentLang = readLang();
  document.documentElement.setAttribute('lang', currentLang);
  document.documentElement.classList.toggle('lang-hi', currentLang === 'hi');

  /* Expose public API */
  window.VillageHubI18n = {
    t: t,
    getLang: function () { return currentLang; },
    setLang: setLang,
    applyTranslations: applyTranslations,
    getVillageName: getVillageName,
    getBlockName: getBlockName,
    getDistrictName: getDistrictName
  };

  function onReady() {
    wireButtons();
    updateToggleUI();
    if (currentLang !== 'en') applyTranslations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();

