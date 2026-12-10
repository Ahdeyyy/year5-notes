/**
 * Zero-dependency browser runtime bundled as assets/app.js.
 * Handles:
 * - Light/Dark Baseline theme toggle (persisted in localStorage)
 * - Full-text search on Index page (title, tags, lecturers, headings, body snippets)
 * - Global Ctrl+K / Cmd+K Quick Search modal across every page
 * - Table of Contents scroll-spy
 * - Copy-code buttons
 * - Lightbox zoom for images & Pele Mermaid SVG diagrams
 * - Mobile sidebar navigation drawer
 */
export const CLIENT_JS = `(() => {
  const THEME_KEY = "school-notes-theme";
  const body = document.body;
  const rootPrefix = body.dataset.root || ".";

  function applyTheme(theme) {
    body.classList.remove("theme-dark", "theme-light");
    body.classList.add(theme === "light" ? "theme-light" : "theme-dark");
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
      btn.dataset.theme = theme;
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  } else {
    applyTheme(body.classList.contains("theme-light") ? "light" : "dark");
  }

  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = body.classList.contains("theme-dark") ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  // Mobile sidebar drawer
  const mobileNavBtn = document.getElementById("mobile-nav-btn");
  const leftSidebar = document.getElementById("left-sidebar");
  if (mobileNavBtn && leftSidebar) {
    mobileNavBtn.addEventListener("click", () => {
      leftSidebar.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (
        leftSidebar.classList.contains("open") &&
        !leftSidebar.contains(e.target) &&
        !mobileNavBtn.contains(e.target)
      ) {
        leftSidebar.classList.remove("open");
      }
    });
  }

  // Copy code buttons
  document.querySelectorAll(".copy-code-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const wrap = btn.closest(".code-block-wrap");
      const codeEl = wrap && wrap.querySelector("code");
      if (!codeEl) return;
      try {
        await navigator.clipboard.writeText(codeEl.textContent || "");
        const prev = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = prev || "Copy"; }, 1400);
      } catch {
        btn.textContent = "Failed";
        setTimeout(() => { btn.textContent = "Copy"; }, 1400);
      }
    });
  });

  // Helper: read natural SVG dimensions from Pele attributes or viewBox
  function getSvgNaturalSize(svg, fig) {
    const attrW = parseFloat(fig && fig.dataset.naturalWidth) || parseFloat(svg.getAttribute("width")) || 0;
    const attrH = parseFloat(fig && fig.dataset.naturalHeight) || parseFloat(svg.getAttribute("height")) || 0;
    if (attrW > 0 && attrH > 0) return { width: attrW, height: attrH };
    const vb = (svg.getAttribute("viewBox") || "").trim().split(/[\\s,]+/).map(Number);
    if (vb.length === 4 && vb[2] > 0 && vb[3] > 0) {
      return { width: vb[2], height: vb[3] };
    }
    const rect = svg.getBoundingClientRect();
    return { width: rect.width || 600, height: rect.height || 300 };
  }

  // Interactive Full-Screen Lightbox (Zoom, Pan, Fit, 100%, Wheel, Drag)
  let lightbox = document.getElementById("lightbox-backdrop");
  if (!lightbox) {
    lightbox = document.createElement("div");
    lightbox.id = "lightbox-backdrop";
    lightbox.className = "lightbox-backdrop";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.innerHTML =
      '<div class="lightbox-shell">' +
        '<div class="lightbox-toolbar">' +
          '<span class="lightbox-title" id="lightbox-title">Diagram</span>' +
          '<div class="lightbox-controls">' +
            '<button type="button" class="mermaid-ctrl-btn" id="lb-zoom-out" title="Zoom out (-)" aria-label="Zoom out">−</button>' +
            '<span class="lightbox-zoom-label" id="lb-zoom-label">100%</span>' +
            '<button type="button" class="mermaid-ctrl-btn" id="lb-zoom-in" title="Zoom in (+)" aria-label="Zoom in">+</button>' +
            '<button type="button" class="mermaid-ctrl-btn" id="lb-fit" title="Fit to window (0)">Fit</button>' +
            '<button type="button" class="mermaid-ctrl-btn" id="lb-actual" title="Actual size (1:1)">100%</button>' +
            '<button type="button" class="mermaid-ctrl-btn" id="lb-close" title="Close (Esc)" aria-label="Close">✕</button>' +
          "</div>" +
        "</div>" +
        '<div class="lightbox-stage pele" id="lightbox-stage">' +
          '<div class="lightbox-stage-inner" id="lightbox-stage-inner"></div>' +
        "</div>" +
        '<div class="lightbox-hint">Scroll / pinch or use + / − to zoom · Drag to pan · Double-click to toggle Fit / 150% · Esc to close</div>' +
      "</div>";
    document.body.appendChild(lightbox);
  }

  const lbTitle = lightbox.querySelector("#lightbox-title");
  const lbStage = lightbox.querySelector("#lightbox-stage");
  const lbInner = lightbox.querySelector("#lightbox-stage-inner");
  const lbZoomLabel = lightbox.querySelector("#lb-zoom-label");
  const lbZoomOut = lightbox.querySelector("#lb-zoom-out");
  const lbZoomIn = lightbox.querySelector("#lb-zoom-in");
  const lbFit = lightbox.querySelector("#lb-fit");
  const lbActual = lightbox.querySelector("#lb-actual");
  const lbClose = lightbox.querySelector("#lb-close");

  let lbState = {
    el: null,
    naturalW: 600,
    naturalH: 400,
    scale: 1,
    fitScale: 1,
  };

  function applyLightboxScale(nextScale, keepCenter) {
    if (!lbState.el) return;
    const clamped = Math.max(0.2, Math.min(6, nextScale));
    const prevW = lbState.naturalW * lbState.scale;
    const prevH = lbState.naturalH * lbState.scale;
    const cxRatio = prevW > 0 ? (lbStage.scrollLeft + lbStage.clientWidth / 2) / Math.max(prevW, lbStage.clientWidth) : 0.5;
    const cyRatio = prevH > 0 ? (lbStage.scrollTop + lbStage.clientHeight / 2) / Math.max(prevH, lbStage.clientHeight) : 0.5;

    lbState.scale = clamped;
    const w = Math.round(lbState.naturalW * clamped);
    const h = Math.round(lbState.naturalH * clamped);
    lbState.el.style.width = w + "px";
    lbState.el.style.height = h + "px";
    lbState.el.style.maxWidth = "none";
    lbState.el.style.maxHeight = "none";
    if (lbZoomLabel) {
      lbZoomLabel.textContent = Math.round(clamped * 100) + "%";
    }

    if (keepCenter) {
      lbStage.scrollLeft = Math.max(0, cxRatio * Math.max(w, lbStage.clientWidth) - lbStage.clientWidth / 2);
      lbStage.scrollTop = Math.max(0, cyRatio * Math.max(h, lbStage.clientHeight) - lbStage.clientHeight / 2);
    }
  }

  function computeFitScale(naturalW, naturalH) {
    const availW = Math.max(200, lbStage.clientWidth - 64);
    const availH = Math.max(200, lbStage.clientHeight - 64);
    return Math.min(availW / naturalW, availH / naturalH);
  }

  function openLightboxWithElement(el, naturalW, naturalH, title, preferReadableMin) {
    lbInner.innerHTML = "";
    lbInner.appendChild(el);
    if (lbTitle) lbTitle.textContent = title || "Preview";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";

    lbState.el = el;
    lbState.naturalW = Math.max(1, naturalW);
    lbState.naturalH = Math.max(1, naturalH);

    // Wait a frame so stage layout dimensions are settled
    requestAnimationFrame(() => {
      const fit = computeFitScale(lbState.naturalW, lbState.naturalH);
      lbState.fitScale = fit;
      // For wide/small diagrams, open at a comfortable readable scale (never tiny)
      let initialScale = Math.min(Math.max(fit, preferReadableMin ? 1 : 0.35), 2.5);
      if (preferReadableMin && fit > 1 && fit <= 2.5) {
        initialScale = fit;
      }
      applyLightboxScale(initialScale, false);
      lbStage.scrollLeft = Math.max(0, (lbStage.scrollWidth - lbStage.clientWidth) / 2);
      lbStage.scrollTop = Math.max(0, (lbStage.scrollHeight - lbStage.clientHeight) / 2);
    });
  }

  function closeLightbox() {
    if (!lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lbInner.innerHTML = "";
    lbState.el = null;
    document.body.style.overflow = "";
  }

  lbClose.addEventListener("click", closeLightbox);
  lbZoomIn.addEventListener("click", () => applyLightboxScale(lbState.scale * 1.25, true));
  lbZoomOut.addEventListener("click", () => applyLightboxScale(lbState.scale / 1.25, true));
  lbFit.addEventListener("click", () => {
    lbState.fitScale = computeFitScale(lbState.naturalW, lbState.naturalH);
    applyLightboxScale(lbState.fitScale, false);
  });
  lbActual.addEventListener("click", () => applyLightboxScale(1, true));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Wheel zoom inside lightbox
  lbStage.addEventListener("wheel", (e) => {
    if (!lightbox.classList.contains("open")) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    applyLightboxScale(lbState.scale * factor, true);
  }, { passive: false });

  // Double-click to toggle Fit <-> 150%
  lbStage.addEventListener("dblclick", () => {
    if (!lbState.el) return;
    const isNearFit = Math.abs(lbState.scale - lbState.fitScale) < 0.08;
    applyLightboxScale(isNearFit ? Math.max(1.5, lbState.fitScale * 1.5) : lbState.fitScale, true);
  });

  // Click-and-drag panning inside lightbox stage
  let dragState = null;
  lbStage.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    dragState = {
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: lbStage.scrollLeft,
      scrollTop: lbStage.scrollTop,
    };
    lbStage.classList.add("is-dragging");
  });
  window.addEventListener("mousemove", (e) => {
    if (!dragState) return;
    lbStage.scrollLeft = dragState.scrollLeft - (e.clientX - dragState.startX);
    lbStage.scrollTop = dragState.scrollTop - (e.clientY - dragState.startY);
  });
  window.addEventListener("mouseup", () => {
    if (!dragState) return;
    dragState = null;
    lbStage.classList.remove("is-dragging");
  });

  // Zoomable images -> open in interactive lightbox
  document.querySelectorAll("img[data-zoomable='true']").forEach((img) => {
    img.addEventListener("click", () => {
      const clone = document.createElement("img");
      clone.src = img.src;
      clone.alt = img.alt || "";
      const natW = img.naturalWidth || img.clientWidth || 800;
      const natH = img.naturalHeight || img.clientHeight || 600;
      openLightboxWithElement(clone, natW, natH, img.alt || "Image", false);
    });
  });

  // Inline Pele Mermaid diagram controls (zoom in/out/fit + click anywhere to expand)
  document.querySelectorAll(".mermaid-diagram").forEach((fig) => {
    const wrap = fig.querySelector(".mermaid-svg-wrap");
    const svg = wrap && wrap.querySelector("svg");
    if (!wrap || !svg) return;

    const natural = getSvgNaturalSize(svg, fig);
    const typeLabel = fig.dataset.diagramType ? "Mermaid · " + fig.dataset.diagramType : "Mermaid Diagram";
    const btnIn = fig.querySelector(".mermaid-zoom-in");
    const btnOut = fig.querySelector(".mermaid-zoom-out");
    const btnReset = fig.querySelector(".mermaid-zoom-reset");
    const btnExpand = fig.querySelector(".mermaid-expand-btn");

    let inlineScale = null; // null = Fit mode

    function updateInlineZoom(nextScale) {
      if (nextScale === null) {
        inlineScale = null;
        wrap.classList.remove("is-zoomed");
        svg.style.width = "";
        svg.style.height = "";
        svg.style.maxWidth = "100%";
        if (btnReset) btnReset.textContent = "Fit";
        return;
      }
      inlineScale = Math.max(0.35, Math.min(3.5, nextScale));
      wrap.classList.add("is-zoomed");
      svg.style.maxWidth = "none";
      svg.style.width = Math.round(natural.width * inlineScale) + "px";
      svg.style.height = Math.round(natural.height * inlineScale) + "px";
      if (btnReset) btnReset.textContent = Math.round(inlineScale * 100) + "%";
    }

    function openDiagramLightbox() {
      const clone = svg.cloneNode(true);
      clone.style.maxWidth = "none";
      clone.style.maxHeight = "none";
      openLightboxWithElement(clone, natural.width, natural.height, typeLabel, true);
    }

    if (btnIn) {
      btnIn.addEventListener("click", (e) => {
        e.stopPropagation();
        const base = inlineScale === null
          ? Math.min(1, (wrap.clientWidth - 32) / natural.width)
          : inlineScale;
        updateInlineZoom(base * 1.25);
      });
    }
    if (btnOut) {
      btnOut.addEventListener("click", (e) => {
        e.stopPropagation();
        const base = inlineScale === null
          ? Math.min(1, (wrap.clientWidth - 32) / natural.width)
          : inlineScale;
        updateInlineZoom(base / 1.25);
      });
    }
    if (btnReset) {
      btnReset.addEventListener("click", (e) => {
        e.stopPropagation();
        updateInlineZoom(null);
      });
    }
    if (btnExpand) {
      btnExpand.addEventListener("click", (e) => {
        e.stopPropagation();
        openDiagramLightbox();
      });
    }

    // Clicking anywhere on the diagram opens the larger interactive lightbox
    // (avoid triggering if user just finished dragging the resize handle)
    let pointerDownBox = null;
    wrap.addEventListener("mousedown", () => {
      pointerDownBox = { w: wrap.offsetWidth, h: wrap.offsetHeight };
    });
    wrap.addEventListener("click", (e) => {
      if (pointerDownBox && (pointerDownBox.w !== wrap.offsetWidth || pointerDownBox.h !== wrap.offsetHeight)) {
        return;
      }
      // Don't hijack clicks on the resize grip in bottom-right corner
      const rect = wrap.getBoundingClientRect();
      if (rect.right - e.clientX < 18 && rect.bottom - e.clientY < 18) return;
      openDiagramLightbox();
    });
    wrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDiagramLightbox();
      }
    });
  });

  // Keep active note link visible in left sidebar on load
  const activeLeftLink = document.querySelector(".left-sidebar .sidebar-nav-link.active");
  if (activeLeftLink) {
    activeLeftLink.scrollIntoView({ block: "center" });
  }

  // Table of Contents active heading scroll-spy + auto-scrolling TOC sidebar
  const tocContainer = document.querySelector(".right-toc");
  const tocLinks = Array.from(document.querySelectorAll(".toc-item a"));
  if (tocLinks.length > 0) {
    const targets = tocLinks
      .map((a) => {
        const id = (a.getAttribute("href") || "").replace(/^#/, "");
        return { link: a, el: document.getElementById(id) };
      })
      .filter((item) => item.el);

    let lastActiveLink = null;
    let rafPending = false;

    function scrollTocToActive(activeLink) {
      if (!tocContainer || !activeLink) return;
      const containerRect = tocContainer.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      const relativeTop = linkRect.top - containerRect.top + tocContainer.scrollTop;
      const desiredTop = relativeTop - tocContainer.clientHeight * 0.38;
      const visibleTop = tocContainer.scrollTop + 48;
      const visibleBottom = tocContainer.scrollTop + tocContainer.clientHeight - 64;
      if (relativeTop < visibleTop || relativeTop > visibleBottom) {
        tocContainer.scrollTo({
          top: Math.max(0, desiredTop),
          behavior: "smooth",
        });
      }
    }

    function updateToc() {
      rafPending = false;
      if (!targets.length) return;

      const offset = 120;
      let current = targets[0];

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      if (atBottom) {
        current = targets[targets.length - 1];
      } else {
        for (const item of targets) {
          if (item.el.getBoundingClientRect().top <= offset) {
            current = item;
          } else {
            break;
          }
        }
      }

      if (current.link !== lastActiveLink) {
        for (const item of targets) {
          item.link.classList.toggle("active", item === current);
        }
        lastActiveLink = current.link;
        scrollTocToActive(current.link);
      }
    }

    function scheduleTocUpdate() {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(updateToc);
    }

    window.addEventListener("scroll", scheduleTocUpdate, { passive: true });
    window.addEventListener("resize", scheduleTocUpdate, { passive: true });
    updateToc();
  }

  // Search Engine (shared between Index Page and Global Ctrl+K Modal)
  let searchIndexPromise = null;
  function loadSearchIndex() {
    if (!searchIndexPromise) {
      searchIndexPromise = fetch(rootPrefix + "/search-index.json")
        .then((res) => (res.ok ? res.json() : []))
        .catch(() => []);
    }
    return searchIndexPromise;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^$()|[\\]\\\\]/g, "\\\\$&");
  }

  function highlightTerms(text, terms) {
    if (!terms.length) return escapeHtml(text);
    const pattern = new RegExp("(" + terms.map(escapeRegex).join("|") + ")", "gi");
    return escapeHtml(text).replace(pattern, "<mark>$1</mark>");
  }

  function buildSnippet(content, terms) {
    const lower = content.toLowerCase();
    let bestIdx = -1;
    for (const term of terms) {
      const idx = lower.indexOf(term);
      if (idx !== -1 && (bestIdx === -1 || idx < bestIdx)) {
        bestIdx = idx;
      }
    }
    if (bestIdx === -1) return "";
    const start = Math.max(0, bestIdx - 70);
    const end = Math.min(content.length, bestIdx + 170);
    const prefix = start > 0 ? "..." : "";
    const suffix = end < content.length ? "..." : "";
    return prefix + highlightTerms(content.slice(start, end).trim(), terms) + suffix;
  }

  function scoreNote(note, rawQuery, activeTag) {
    if (activeTag && activeTag !== "all") {
      const noteTags = (note.tags || []).map((t) => t.toLowerCase());
      if (!noteTags.includes(activeTag.toLowerCase())) return null;
    }

    const q = rawQuery.trim().toLowerCase();
    if (!q) {
      return { note, score: 1, snippet: "", matchedHeadings: [] };
    }

    const terms = q.split(/\\s+/).filter(Boolean);
    const titleLower = (note.title || "").toLowerCase();
    const filenameLower = (note.filename || "").toLowerCase();
    const tagsLower = (note.tags || []).join(" ").toLowerCase();
    const lecturersLower = (note.lecturers || []).join(" ").toLowerCase();
    const courseLower = (note.course || "").toLowerCase();
    const contentLower = (note.content || "").toLowerCase();

    let score = 0;
    for (const term of terms) {
      let termMatched = false;
      if (titleLower.includes(term)) {
        score += titleLower.startsWith(term) ? 40 : 25;
        termMatched = true;
      }
      if (filenameLower.includes(term)) {
        score += 18;
        termMatched = true;
      }
      if (tagsLower.includes(term) || courseLower.includes(term)) {
        score += 14;
        termMatched = true;
      }
      if (lecturersLower.includes(term)) {
        score += 12;
        termMatched = true;
      }
      if (contentLower.includes(term)) {
        score += 6;
        termMatched = true;
      }
      if (!termMatched) return null;
    }

    const matchedHeadings = (note.headings || [])
      .filter((h) => terms.some((t) => h.text.toLowerCase().includes(t)))
      .slice(0, 3);
    if (matchedHeadings.length > 0) score += 12;

    const snippet = buildSnippet(note.content || "", terms);
    return { note, score, snippet, matchedHeadings, terms };
  }

  // Index Page live search & tag filter
  const indexInput = document.getElementById("index-search-input");
  const indexGrid = document.getElementById("notes-grid");
  const indexStatus = document.getElementById("search-status");
  const clearBtn = document.getElementById("search-clear-btn");
  const filterChips = Array.from(document.querySelectorAll(".filter-chip"));

  if (indexInput && indexGrid) {
    let activeTag = "all";
    let allNotes = [];

    function renderIndexCards(query) {
      const results = [];
      for (const note of allNotes) {
        const hit = scoreNote(note, query, activeTag);
        if (hit) results.push(hit);
      }
      if (query.trim()) {
        results.sort((a, b) => b.score - a.score);
      }

      if (clearBtn) {
        clearBtn.classList.toggle("visible", query.trim().length > 0);
      }

      if (indexStatus) {
        if (query.trim() || activeTag !== "all") {
          indexStatus.textContent = "Showing " + results.length + " of " + allNotes.length + " notes";
        } else {
          indexStatus.textContent = "";
        }
      }

      if (results.length === 0) {
        indexGrid.innerHTML = '<div class="empty-state">No published notes matched your search.</div>';
        return;
      }

      const terms = query.trim().toLowerCase().split(/\\s+/).filter(Boolean);
      indexGrid.innerHTML = results.map(({ note, snippet, matchedHeadings }) => {
        const href = rootPrefix + "/" + note.url;
        const titleHtml = terms.length ? highlightTerms(note.title, terms) : escapeHtml(note.title);
        const badges = [];
        if (note.aiGenerated) badges.push('<span class="badge badge-ai">AI Note</span>');
        if (note.status === "complete") badges.push('<span class="badge badge-complete">Complete</span>');
        else if (note.status === "in-progress") badges.push('<span class="badge badge-progress">In Progress</span>');

        const bodyHtml = snippet
          ? '<p class="note-card-snippet">' + snippet + "</p>"
          : '<p class="note-card-excerpt">' + escapeHtml(note.excerpt || "") + "</p>";

        const headingsHtml = matchedHeadings && matchedHeadings.length > 0
          ? '<div class="note-card-headings">' +
              matchedHeadings.map((h) => '<span class="heading-hit"># ' + highlightTerms(h.text, terms) + "</span>").join("") +
            "</div>"
          : "";

        const tagsHtml = (note.tags || []).slice(0, 5)
          .map((t) => '<span class="tag-pill">#' + escapeHtml(t) + "</span>")
          .join("");

        const readTime = Math.max(1, Math.round((note.wordCount || 0) / 220)) + " min read";

        return '<a class="note-card" href="' + escapeHtml(href) + '">' +
          '<div class="note-card-top">' +
            '<h2 class="note-card-title">' + titleHtml + "</h2>" +
            '<div class="note-card-badges">' + badges.join("") + "</div>" +
          "</div>" +
          bodyHtml +
          headingsHtml +
          '<div class="note-card-meta">' +
            '<div class="tag-list">' + tagsHtml + "</div>" +
            "<span>" + escapeHtml(readTime) + "</span>" +
          "</div>" +
        "</a>";
      }).join("");
    }

    loadSearchIndex().then((notes) => {
      allNotes = notes;
      if (indexInput.value.trim()) renderIndexCards(indexInput.value);
    });

    indexInput.addEventListener("input", () => {
      if (allNotes.length) renderIndexCards(indexInput.value);
      else loadSearchIndex().then((notes) => { allNotes = notes; renderIndexCards(indexInput.value); });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        indexInput.value = "";
        renderIndexCards("");
        indexInput.focus();
      });
    }

    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        activeTag = chip.dataset.tag || "all";
        filterChips.forEach((c) => c.classList.toggle("active", c === chip));
        if (allNotes.length) renderIndexCards(indexInput.value);
        else loadSearchIndex().then((notes) => { allNotes = notes; renderIndexCards(indexInput.value); });
      });
    });
  }

  // Global Quick Search Modal (Ctrl+K / Cmd+K)
  const searchModalBackdrop = document.getElementById("search-modal-backdrop");
  const searchModalInput = document.getElementById("search-modal-input");
  const searchModalResults = document.getElementById("search-modal-results");
  const searchTriggerBtn = document.getElementById("search-trigger-btn");

  let modalNotes = [];
  let selectedIdx = 0;

  function renderModalResults(query) {
    if (!searchModalResults) return;
    const hits = [];
    for (const note of modalNotes) {
      const hit = scoreNote(note, query, "all");
      if (hit) hits.push(hit);
    }
    if (query.trim()) hits.sort((a, b) => b.score - a.score);
    const top = hits.slice(0, 12);
    selectedIdx = 0;

    if (!top.length) {
      searchModalResults.innerHTML = '<div class="empty-state" style="padding:28px 16px;">No matching notes found.</div>';
      return;
    }

    const terms = query.trim().toLowerCase().split(/\\s+/).filter(Boolean);
    searchModalResults.innerHTML = top.map(({ note, snippet, matchedHeadings }, idx) => {
      const firstHeading = matchedHeadings && matchedHeadings[0];
      const href = rootPrefix + "/" + note.url + (firstHeading ? "#" + firstHeading.slug : "");
      const titleHtml = terms.length ? highlightTerms(note.title, terms) : escapeHtml(note.title);
      const subHtml = snippet || escapeHtml(note.excerpt || "");
      return '<a class="search-modal-item' + (idx === 0 ? " selected" : "") + '" href="' + escapeHtml(href) + '">' +
        '<div class="search-modal-title">' + titleHtml + "</div>" +
        '<div class="search-modal-snippet">' + subHtml + "</div>" +
      "</a>";
    }).join("");
  }

  function openSearchModal() {
    if (!searchModalBackdrop || !searchModalInput) return;
    searchModalBackdrop.classList.add("open");
    searchModalInput.value = "";
    searchModalInput.focus();
    loadSearchIndex().then((notes) => {
      modalNotes = notes;
      renderModalResults("");
    });
  }

  function closeSearchModal() {
    if (!searchModalBackdrop) return;
    searchModalBackdrop.classList.remove("open");
  }

  if (searchTriggerBtn) {
    searchTriggerBtn.addEventListener("click", openSearchModal);
  }
  if (searchModalBackdrop) {
    searchModalBackdrop.addEventListener("click", (e) => {
      if (e.target === searchModalBackdrop) closeSearchModal();
    });
  }
  if (searchModalInput) {
    searchModalInput.addEventListener("input", () => {
      renderModalResults(searchModalInput.value);
    });
    searchModalInput.addEventListener("keydown", (e) => {
      const items = Array.from(searchModalResults.querySelectorAll(".search-modal-item"));
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle("selected", i === selectedIdx));
        items[selectedIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle("selected", i === selectedIdx));
        items[selectedIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (items[selectedIdx]) items[selectedIdx].click();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeSearchModal();
      if (leftSidebar) leftSidebar.classList.remove("open");
      return;
    }
    if (lightbox && lightbox.classList.contains("open")) {
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        applyLightboxScale(lbState.scale * 1.25, true);
        return;
      }
      if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        applyLightboxScale(lbState.scale / 1.25, true);
        return;
      }
      if (e.key === "0") {
        e.preventDefault();
        lbState.fitScale = computeFitScale(lbState.naturalW, lbState.naturalH);
        applyLightboxScale(lbState.fitScale, false);
        return;
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchModalBackdrop && searchModalBackdrop.classList.contains("open")) {
        closeSearchModal();
      } else {
        openSearchModal();
      }
      return;
    }
    if (
      e.key === "/" &&
      document.activeElement &&
      !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
    ) {
      e.preventDefault();
      if (indexInput) {
        indexInput.focus();
      } else {
        openSearchModal();
      }
    }
  });
})();
`;
