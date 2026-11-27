/**
 * Village Hub - Document Guide (Dastavez Guide) Controller
 * Handles search, category filtering, hash-based deep linking,
 * detail modal rendering, print, WhatsApp sharing, and dynamic i18n.
 */

(function () {
  "use strict";

  // Category labels and icons mapping
  const CATEGORY_MAP = {
    pehchan: { labelHi: "पहचान पत्र", labelEn: "Identity Cards", icon: "🪪" },
    zameen: { labelHi: "ज़मीन व राजस्व", labelEn: "Land & Revenue", icon: "🌾" },
    kisan: { labelHi: "किसान योजना", labelEn: "Kisan Schemes", icon: "🚜" },
    bank: { labelHi: "बैंक और बीमा", labelEn: "Banking & Insurance", icon: "🏦" },
    praman: { labelHi: "प्रमाण पत्र", labelEn: "Certificates", icon: "📜" },
    pension: { labelHi: "पेंशन और स्वास्थ्य", labelEn: "Pension & Health", icon: "🏥" }
  };

  let activeCategory = "all";
  let searchQuery = "";
  let currentDocDetail = null;
  let activeDetailTab = "new"; // "new" or "update"

  // DOM Elements cache
  let gridEl = null;
  let searchInput = null;
  let searchClearBtn = null;
  let countDisplay = null;
  let categoryTabButtons = [];
  let detailOverlay = null;

  function isHindi() {
    return window.VillageHubI18n ? window.VillageHubI18n.getLang() === 'hi' : false;
  }

  /**
   * Initialize Document Guide page
   */
  function initDocumentGuide() {
    gridEl = document.getElementById("dg-grid");
    searchInput = document.getElementById("dg-search-input");
    searchClearBtn = document.getElementById("dg-search-clear");
    countDisplay = document.getElementById("dg-count-display");
    detailOverlay = document.getElementById("dg-detail-overlay");
    categoryTabButtons = document.querySelectorAll(".dg-tab-btn");

    if (!gridEl) return;

    // Setup Category Tabs
    categoryTabButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-category");
        setActiveCategory(cat);
      });
    });

    // Setup Search Input
    if (searchInput) {
      searchInput.addEventListener("input", e => {
        searchQuery = (e.target.value || "").trim().toLowerCase();
        if (searchClearBtn) {
          searchClearBtn.classList.toggle("dg-active", searchQuery.length > 0);
        }
        renderDocuments();
      });
    }

    // Setup Search Clear
    if (searchClearBtn && searchInput) {
      searchClearBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        searchClearBtn.classList.remove("dg-active");
        searchInput.focus();
        renderDocuments();
      });
    }

    // Setup Detail Overlay Click to Close
    if (detailOverlay) {
      detailOverlay.addEventListener("click", e => {
        if (e.target === detailOverlay) {
          closeDetailView();
        }
      });
    }

    // Keyboard ESC to close detail view
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && currentDocDetail) {
        closeDetailView();
      }
    });

    // Listen to hash changes (for back button navigation)
    window.addEventListener("hashchange", checkHashRouting);

    // Listen to language change events from i18n
    window.addEventListener("vh_language_changed", () => {
      updateCategoryCounts();
      renderDocuments();
      if (currentDocDetail) {
        renderDetailContent(currentDocDetail);
      }
    });

    // Initial render
    updateCategoryCounts();
    renderDocuments();
    checkHashRouting();
  }

  /**
   * Update category button badges with total counts and bilingual labels
   */
  function updateCategoryCounts() {
    const data = window.VILLAGE_DOCUMENTS_DATA || [];
    const counts = { all: data.length };
    const hi = isHindi();

    data.forEach(item => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });

    const categoryTextMap = {
      all: hi ? "✨ सब दिखाएं" : "✨ Show All",
      pehchan: hi ? "🪪 पहचान पत्र" : "🪪 Identity Cards",
      zameen: hi ? "🌾 ज़मीन व राजस्व" : "🌾 Land & Revenue",
      kisan: hi ? "🚜 किसान योजना" : "🚜 Kisan Schemes",
      bank: hi ? "🏦 बैंक और बीमा" : "🏦 Bank & Insurance",
      praman: hi ? "📜 प्रमाण पत्र" : "📜 Certificates",
      pension: hi ? "🏥 पेंशन व स्वास्थ्य" : "🏥 Pension & Health"
    };

    categoryTabButtons.forEach(btn => {
      const cat = btn.getAttribute("data-category");
      const labelSpan = btn.querySelector("span:first-child");
      const countSpan = btn.querySelector(".dg-tab-count");
      if (labelSpan && categoryTextMap[cat]) {
        labelSpan.textContent = categoryTextMap[cat];
      }
      if (countSpan && typeof counts[cat] !== "undefined") {
        countSpan.textContent = counts[cat];
      }
    });
  }

  /**
   * Set active category and re-render
   */
  function setActiveCategory(cat) {
    activeCategory = cat || "all";
    categoryTabButtons.forEach(btn => {
      const bCat = btn.getAttribute("data-category");
      btn.classList.toggle("dg-active", bCat === activeCategory);
    });
    renderDocuments();
  }

  /**
   * Filter and render document cards
   */
  function renderDocuments() {
    const data = window.VILLAGE_DOCUMENTS_DATA || [];
    if (!gridEl) return;
    const hi = isHindi();

    const filtered = data.filter(doc => {
      const matchesCat = activeCategory === "all" || doc.category === activeCategory;
      if (!matchesCat) return false;

      if (!searchQuery) return true;

      const haystack = [
        doc.titleHi,
        doc.titleEn,
        doc.aboutHi,
        doc.aboutEn,
        doc.officeHi,
        doc.officeEn,
        doc.helpline,
        ...(doc.requiredDocsHi || doc.requiredDocs || []),
        ...(doc.requiredDocsEn || []),
        CATEGORY_MAP[doc.category]?.labelHi || "",
        CATEGORY_MAP[doc.category]?.labelEn || ""
      ].join(" ").toLowerCase();

      return haystack.includes(searchQuery);
    });

    // Update count display
    if (countDisplay) {
      countDisplay.innerHTML = hi
        ? `कुल <strong>${filtered.length}</strong> दस्तावेज़ उपलब्ध`
        : `Total <strong>${filtered.length}</strong> Documents Available`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = hi ? `
        <div class="dg-empty-state">
          <div class="dg-empty-icon">🔍</div>
          <h3>कोई दस्तावेज़ नहीं मिला</h3>
          <p>"${escapeHtml(searchQuery)}" से संबंधित कोई दस्तावेज़ नहीं मिला। कृपया अन्य शब्द या श्रेणी चुनें।</p>
          <button class="btn btn-secondary btn-sm" onclick="window.dgResetFilters()">सभी दस्तावेज़ देखें</button>
        </div>
      ` : `
        <div class="dg-empty-state">
          <div class="dg-empty-icon">🔍</div>
          <h3>No Documents Found</h3>
          <p>No documents matched "${escapeHtml(searchQuery)}". Try another search keyword or category.</p>
          <button class="btn btn-secondary btn-sm" onclick="window.dgResetFilters()">View All Documents</button>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered.map(doc => createCardHtml(doc)).join("");
  }

  /**
   * Generate HTML for a single document card
   * Enforces single-language display:
   * In Hindi mode: only Hindi title & content (no English subtitle).
   * In English mode: only English title & content (no Hindi subtitle).
   */
  function createCardHtml(doc) {
    const hi = isHindi();
    const catInfo = CATEGORY_MAP[doc.category] || { labelHi: doc.category, labelEn: doc.category, icon: "📄" };
    const safeId = escapeHtml(doc.id);
    const catLabel = escapeHtml(hi ? catInfo.labelHi : catInfo.labelEn);
    const govBadge = hi ? "आधिकारिक" : "Official Govt";

    const title = escapeHtml(hi ? doc.titleHi : doc.titleEn);
    const about = escapeHtml(hi ? (doc.aboutHi || doc.about) : (doc.aboutEn || doc.about));
    const rawFees = hi ? (doc.feesHi || doc.fees) : (doc.feesEn || doc.fees);
    const rawTimeline = hi ? (doc.timelineHi || doc.timeline) : (doc.timelineEn || doc.timeline);
    const fees = escapeHtml(truncate(rawFees, 30));
    const timeline = escapeHtml(truncate(rawTimeline, 24));
    const safeHelpline = escapeHtml(doc.helpline || (hi ? "हेल्पलाइन उपलब्ध" : "Helpline Available"));
    const feesLabel = hi ? "सरकारी शुल्क:" : "Govt Fees:";
    const helplineLabel = hi ? "हेल्पलाइन:" : "Helpline:";
    const viewBtnText = hi ? "पूरी गाइड देखें →" : "View Full Guide →";

    return `
      <div class="dg-card" onclick="window.dgOpenDetail('${safeId}')" role="button" tabindex="0" onkeydown="if(event.key==='Enter')window.dgOpenDetail('${safeId}')">
        <div>
          <div class="dg-card-top">
            <span class="dg-card-category-badge">${catInfo.icon} ${catLabel}</span>
            <span class="dg-card-badge-gov">${govBadge}</span>
          </div>

          <h3 class="dg-card-title-hi">${title}</h3>
          <p class="dg-card-about">${about}</p>

          <div class="dg-card-meta">
            <div class="dg-card-meta-row">
              <span class="dg-card-meta-label">${feesLabel}</span>
              <span class="dg-card-meta-value">${fees}</span>
            </div>
            <div class="dg-card-meta-row">
              <span class="dg-card-meta-label">${helplineLabel}</span>
              <span class="dg-card-meta-value">${safeHelpline}</span>
            </div>
          </div>
        </div>

        <div class="dg-card-footer">
          <span class="dg-card-helpline">⏱️ ${timeline}</span>
          <button class="dg-card-view-btn" aria-label="${title}">
            ${viewBtnText}
          </button>
        </div>
      </div>
    `;
  }

  /**
   * Open Document Detail View
   */
  function openDetailView(docId) {
    const data = window.VILLAGE_DOCUMENTS_DATA || [];
    const doc = data.find(item => item.id === docId);
    if (!doc) return;

    currentDocDetail = doc;
    activeDetailTab = "new"; // Reset to 'new' application procedure by default

    // Update URL hash without jumping
    if (window.location.hash !== `#${doc.id}`) {
      history.pushState(null, "", `#${doc.id}`);
    }

    renderDetailContent(doc);

    if (detailOverlay) {
      detailOverlay.classList.add("dg-active");
      document.body.style.overflow = "hidden";
      detailOverlay.scrollTop = 0;
      const modal = detailOverlay.querySelector(".dg-detail-container");
      if (modal) modal.scrollTop = 0;
    }
  }

  /**
   * Render inner contents of Detail Modal
   * Displays strictly single-language fields based on current language
   */
  function renderDetailContent(doc) {
    if (!detailOverlay) return;
    const hi = isHindi();
    const catInfo = CATEGORY_MAP[doc.category] || { labelHi: doc.category, labelEn: doc.category, icon: "📄" };
    const catLabel = escapeHtml(hi ? catInfo.labelHi : catInfo.labelEn);

    // VIDEO Block
    let videoHtml = "";
    if (!doc.youtubeId || doc.youtubeId.trim() === "") {
      const vTitle = hi ? "वीडियो गाइड जल्द आ रहा है" : "Video Guide Coming Soon";
      const vDesc = hi
        ? "इस दस्तावेज़ के लिए आधिकारिक वीडियो ट्यूटोरियल प्रक्रिया तैयार की जा रही है। तब तक नीचे दी गई लिखित गाइड पढ़ें।"
        : "Official video tutorial procedure is being prepared for this document. Meanwhile, please read the step-by-step guide below.";
      videoHtml = `
        <div class="dg-video-block">
          <div class="dg-video-placeholder">
            <div class="dg-video-placeholder-icon">🎥</div>
            <h4>${vTitle}</h4>
            <p>${vDesc}</p>
          </div>
        </div>
      `;
    } else {
      videoHtml = `
        <div class="dg-video-block">
          <div class="dg-video-responsive">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(doc.youtubeId.trim())}"
              title="${escapeHtml(hi ? doc.titleHi : doc.titleEn)}"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              loading="lazy">
            </iframe>
          </div>
        </div>
      `;
    }

    // Steps list HTML based on active tab & language
    const rawSteps = hi
      ? (activeDetailTab === "new" ? (doc.newStepsHi || doc.newSteps) : (doc.updateStepsHi || doc.updateSteps))
      : (activeDetailTab === "new" ? (doc.newStepsEn || doc.newSteps) : (doc.updateStepsEn || doc.updateSteps));
    const stepsHtml = (rawSteps || []).map(step => `
      <li class="dg-step-item">${escapeHtml(step)}</li>
    `).join("");

    // Required Docs Checklist
    const rawDocs = hi ? (doc.requiredDocsHi || doc.requiredDocs) : (doc.requiredDocsEn || doc.requiredDocs);
    const reqDocsHtml = (rawDocs || []).map(d => `
      <li class="dg-checklist-item">
        <span class="dg-check-icon">✓</span>
        <span>${escapeHtml(d)}</span>
      </li>
    `).join("");

    // Official Links Buttons
    const linksHtml = (doc.officialLinks || []).map(link => {
      const label = hi ? (link.labelHi || link.label || link.labelEn) : (link.labelEn || link.label || link.labelHi);
      return `
        <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="dg-gov-btn">
          <span>🏛️ ${escapeHtml(label)}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </a>
      `;
    }).join("");

    // WhatsApp Share Text
    const shareUrl = window.location.origin + window.location.pathname + "#" + doc.id;
    const shareText = encodeURIComponent(
      hi
        ? `📄 *${doc.titleHi}*\nग्रामीण भाइयों के लिए दस्तावेज बनवाने व सुधार करने की पूरी गाइड:\n🔗 ${shareUrl}\n\nVillage Hub - पश्चिमी उप्र ग्रामीण विकास मंच`
        : `📄 *${doc.titleEn}*\nComplete guide to applying for and updating official government documents:\n🔗 ${shareUrl}\n\nVillage Hub - Western UP Rural Development Platform`
    );

    const title = escapeHtml(hi ? doc.titleHi : doc.titleEn);
    const about = escapeHtml(hi ? (doc.aboutHi || doc.about) : (doc.aboutEn || doc.about));
    const fees = escapeHtml(hi ? (doc.feesHi || doc.fees) : (doc.feesEn || doc.fees));
    const timeline = escapeHtml(hi ? (doc.timelineHi || doc.timeline) : (doc.timelineEn || doc.timeline));
    const office = escapeHtml(hi ? (doc.officeHi || doc.office) : (doc.officeEn || doc.office));
    const safeHelpline = escapeHtml(doc.helpline || (hi ? "हेल्पलाइन उपलब्ध" : "Helpline Available"));

    const tabNewText = hi ? "✨ नया बनवाएं (New Application)" : "✨ New Application";
    const tabUpdateText = hi ? "🔄 सुधार / अपडेट करें (Update / Correction)" : "🔄 Update / Correction";
    const reqDocsTitle = hi ? "📑 आवश्यक दस्तावेज (Checklist)" : "📑 Required Documents (Checklist)";
    const feesHeader = hi ? "सरकारी शुल्क (Fees)" : "Govt Fees";
    const timelineHeader = hi ? "समय सीमा (Timeline)" : "Timeline";
    const channelsTitle = hi ? "🏛️ आधिकारिक वेबसाइट एवं संपर्क केंद्र" : "🏛️ Official Portals & Contact Desks";
    const officeLabel = hi ? "ऑफिस / कहाँ जाना है:" : "Where to Go / Office:";
    const helplineLabel = hi ? "हेल्पलाइन नंबर:" : "Helpline Desk:";
    const disclaimerTitle = hi ? "महत्वपूर्ण सूचना:" : "Important Notice:";
    const disclaimerText = hi
      ? "सरकारी नियम, शुल्क और पोर्टल की प्रक्रियाएं समय-समय पर बदलती रहती हैं। आवेदन करने से पहले संबंधित आधिकारिक पोर्टल पर दिशा-निर्देश अवश्य जांच लें।"
      : "Government rules, fees, and procedures are subject to revision by respective authorities. Please verify details on the official government portal before applying.";
    const lastUpdatedLabel = hi ? "📅 आखिरी अपडेट:" : "📅 Last Updated:";
    const printText = hi ? "🖨️ प्रिंट करें" : "🖨️ Print";
    const copyLinkText = hi ? "🔗 लिंक कॉपी करें" : "🔗 Copy Link";
    const whatsappText = hi ? "📲 WhatsApp शेयर" : "📲 WhatsApp Share";
    const closeBtnTitle = hi ? "बंद करें (Esc)" : "Close (Esc)";

    detailOverlay.innerHTML = `
      <div class="dg-detail-container" role="dialog" aria-modal="true" aria-labelledby="dg-modal-title">
        <header class="dg-detail-header">
          <button class="dg-detail-close-btn" onclick="window.dgCloseDetail()" title="${closeBtnTitle}" aria-label="Close modal">&times;</button>
          <div class="dg-detail-header-top">
            <span class="dg-card-category-badge">${catInfo.icon} ${catLabel}</span>
            <span class="dg-card-badge-gov">Official Govt Process</span>
          </div>
          <h2 id="dg-modal-title" class="dg-detail-title-hi">${title}</h2>
          <p class="dg-detail-about">${about}</p>
        </header>

        <div class="dg-detail-body">
          <!-- Video Section -->
          ${videoHtml}

          <!-- Procedure Steps Tabs -->
          <div class="dg-procedure-box">
            <div class="dg-procedure-tabs">
              <button
                class="dg-proc-tab-btn ${activeDetailTab === 'new' ? 'dg-active' : ''}"
                onclick="window.dgSwitchProcTab('new')"
                aria-selected="${activeDetailTab === 'new'}">
                ${tabNewText}
              </button>
              <button
                class="dg-proc-tab-btn ${activeDetailTab === 'update' ? 'dg-active' : ''}"
                onclick="window.dgSwitchProcTab('update')"
                aria-selected="${activeDetailTab === 'update'}">
                ${tabUpdateText}
              </button>
            </div>
            <ol class="dg-steps-list">
              ${stepsHtml}
            </ol>
          </div>

          <!-- Required Docs Checklist -->
          <div class="dg-docs-checklist-box">
            <h3 class="dg-section-heading">${reqDocsTitle}</h3>
            <ul class="dg-checklist">
              ${reqDocsHtml}
            </ul>
          </div>

          <!-- Fees and Timeline Info Grid -->
          <div class="dg-info-grid">
            <div class="dg-info-card">
              <div class="dg-info-card-header">
                <span>💰</span>
                <span>${feesHeader}</span>
              </div>
              <div class="dg-info-card-value">${fees}</div>
            </div>
            <div class="dg-info-card">
              <div class="dg-info-card-header">
                <span>⏱️</span>
                <span>${timelineHeader}</span>
              </div>
              <div class="dg-info-card-value">${timeline}</div>
            </div>
          </div>

          <!-- Official Links & Contact Desk -->
          <div class="dg-channels-box">
            <h3 class="dg-section-heading">${channelsTitle}</h3>
            <div class="dg-links-group">
              ${linksHtml}
            </div>
            <div class="dg-contact-row">
              <div class="dg-contact-item">
                <strong>${officeLabel}</strong>
                <span>${office}</span>
              </div>
              <div class="dg-contact-item">
                <strong>${helplineLabel}</strong>
                <span><a href="tel:${escapeHtml((doc.helpline || '').split(' ')[0] || '')}">${safeHelpline}</a></span>
              </div>
            </div>
          </div>

          <!-- Disclaimer Box -->
          <div class="dg-disclaimer-box">
            <span class="dg-disclaimer-icon">⚠️</span>
            <div>
              <strong>${disclaimerTitle}</strong> ${disclaimerText}
            </div>
          </div>

          <!-- Detail Footer / Share & Print -->
          <div class="dg-detail-actions">
            <span class="dg-updated-date">${lastUpdatedLabel} ${escapeHtml(doc.lastUpdated || "2026-10")}</span>
            <div class="dg-action-buttons">
              <button class="dg-action-btn" onclick="window.print()">
                ${printText}
              </button>
              <button class="dg-action-btn" onclick="window.dgCopyLink('${escapeHtml(doc.id)}')">
                ${copyLinkText}
              </button>
              <a
                href="https://api.whatsapp.com/send?text=${shareText}"
                target="_blank"
                rel="noopener noreferrer"
                class="dg-action-btn dg-action-btn-whatsapp">
                ${whatsappText}
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Switch between New Application and Update tabs in Detail View
   */
  function switchProcTab(tabKey) {
    activeDetailTab = tabKey;
    if (currentDocDetail) {
      renderDetailContent(currentDocDetail);
    }
  }

  /**
   * Close Detail View and clear URL hash
   */
  function closeDetailView() {
    currentDocDetail = null;
    if (detailOverlay) {
      detailOverlay.classList.remove("dg-active");
      detailOverlay.innerHTML = "";
    }
    document.body.style.overflow = "";

    // Clear hash without reload
    if (window.location.hash) {
      history.pushState(null, "", window.location.pathname + window.location.search);
    }
  }

  /**
   * Check URL hash on page load or back/forward navigation
   */
  function checkHashRouting() {
    const hash = (window.location.hash || "").replace("#", "").trim();
    if (hash) {
      const data = window.VILLAGE_DOCUMENTS_DATA || [];
      const found = data.find(d => d.id === hash);
      if (found) {
        openDetailView(found.id);
        return;
      }
    }
    // If no matching hash and overlay is active, close it
    if (!hash && detailOverlay && detailOverlay.classList.contains("dg-active")) {
      closeDetailView();
    }
  }

  /**
   * Copy direct document link to clipboard
   */
  function copyLink(docId) {
    const hi = isHindi();
    const url = window.location.origin + window.location.pathname + "#" + docId;
    const msg = hi ? "दस्तावेज गाइड का लिंक कॉपी हो गया!" : "Document Guide link copied to clipboard!";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        showFeedbackToast(msg);
      }).catch(() => {
        fallbackCopy(url, msg);
      });
    } else {
      fallbackCopy(url, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const tempInput = document.createElement("input");
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand("copy");
      showFeedbackToast(msg);
    } catch (e) {
      showFeedbackToast(isHindi() ? "कृपया लिंक बार से कॉपी करें" : "Please copy link from browser address bar");
    }
    document.body.removeChild(tempInput);
  }

  /**
   * Show Toast Notification (integrates with Village Hub Toast or fallback)
   */
  function showFeedbackToast(msg) {
    if (window.Toast && typeof window.Toast.success === "function") {
      window.Toast.success(msg);
    } else if (window.showToast && typeof window.showToast === "function") {
      window.showToast(msg);
    } else {
      alert(msg);
    }
  }

  /**
   * Reset all search and category filters
   */
  function resetFilters() {
    if (searchInput) searchInput.value = "";
    searchQuery = "";
    if (searchClearBtn) searchClearBtn.classList.remove("dg-active");
    setActiveCategory("all");
  }

  /**
   * Helper utility functions
   */
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function truncate(str, len) {
    if (!str) return "";
    return str.length > len ? str.substring(0, len) + "..." : str;
  }

  // Expose global handlers for HTML onclick bindings
  window.dgOpenDetail = openDetailView;
  window.dgCloseDetail = closeDetailView;
  window.dgSwitchProcTab = switchProcTab;
  window.dgCopyLink = copyLink;
  window.dgResetFilters = resetFilters;

  // Initialize once DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDocumentGuide);
  } else {
    initDocumentGuide();
  }
})();
