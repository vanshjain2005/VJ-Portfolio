import { sweepReveals, showToast } from "./effects.js";

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getFocusable(container) {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => {
    if (el.closest("[hidden]") || el.closest("[inert]")) return false;
    const style = window.getComputedStyle(el);
    return style.display !== "none" && style.visibility !== "hidden";
  });
}

function trapFocusIn(container, event) {
  if (event.key !== "Tab") return;
  const items = getFocusable(container);
  if (!items.length) {
    event.preventDefault();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  if (!container.contains(document.activeElement)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
    return;
  }
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

export function positionThumb(container, activeEl) {
  if (!container || !activeEl) return;
  const thumb = container.querySelector(":scope > .lg-thumb");
  if (!thumb) return;
  const cRect = container.getBoundingClientRect();
  const aRect = activeEl.getBoundingClientRect();
  if (!cRect.width || !aRect.width) return;

  const tx = aRect.left - cRect.left;
  const ty = aRect.top - cRect.top;
  thumb.style.setProperty("--tx", `${tx.toFixed(1)}px`);
  thumb.style.setProperty("--ty", `${ty.toFixed(1)}px`);
  thumb.style.setProperty("--tw", `${aRect.width.toFixed(1)}px`);
  thumb.style.setProperty("--th", `${aRect.height.toFixed(1)}px`);
}

export function initInteractions(data) {
  const {
    PROFILE,
    HERO_MODES,
    SKILL_CATEGORIES,
    PROJECTS,
    EXPERTISE_MODES
  } = data;

  const modalEl = document.getElementById("project-modal");
  const modalPanel = document.getElementById("project-modal-panel");
  const cmdEl = document.getElementById("cmd-palette");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");
  const mobileMenu = document.getElementById("mobile-menu");
  const navBurger = document.getElementById("nav-burger");
  const mobileClose = document.getElementById("mobile-close");

  let activeOverlay = null;
  let lastTriggerEl = null;

  function isInsideAnyOverlay(el) {
    return Boolean(
      el &&
        ((modalEl && modalEl.contains(el)) ||
          (cmdEl && cmdEl.contains(el)) ||
          (mobileMenu && mobileMenu.contains(el)))
    );
  }

  function isVisibleFocusable(el) {
    if (!el || !el.isConnected || el.closest("[hidden]") || el.closest("[inert]")) return false;
    if (el.getClientRects().length === 0) return false;
    const st = window.getComputedStyle(el);
    return st.display !== "none" && st.visibility !== "hidden";
  }

  function captureTrigger(trigger) {
    const candidate = trigger || document.activeElement;
    if (!activeOverlay && candidate && !isInsideAnyOverlay(candidate) && candidate !== document.body) {
      lastTriggerEl = candidate;
    }
  }

  function restoreFocus(preferredFallback = null) {
    let target = lastTriggerEl;
    lastTriggerEl = null;
    if (!isVisibleFocusable(target) || typeof target.focus !== "function") {
      const cmdOpenBtn = document.getElementById("cmd-open-btn");
      if (isVisibleFocusable(preferredFallback)) {
        target = preferredFallback;
      } else if (isVisibleFocusable(navBurger)) {
        target = navBurger;
      } else if (isVisibleFocusable(cmdOpenBtn)) {
        target = cmdOpenBtn;
      } else {
        target = null;
      }
    }
    if (target && typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
  }

  function syncBodyLock() {
    const anyOpen =
      (modalEl && !modalEl.hidden) ||
      (cmdEl && !cmdEl.hidden) ||
      (mobileMenu && !mobileMenu.hidden);
    document.body.classList.toggle("is-locked", Boolean(anyOpen));
  }

  function closeMobileMenu(restore = false) {
    if (!mobileMenu || mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    mobileMenu.classList.remove("is-open");
    if (navBurger) {
      navBurger.setAttribute("aria-expanded", "false");
      navBurger.classList.remove("is-open");
    }
    if (activeOverlay === "mobile") activeOverlay = null;
    syncBodyLock();
    if (restore) restoreFocus(navBurger);
  }

  function closeProjectModal(restore = false) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.classList.remove("is-open");
    modalEl.hidden = true;
    if (activeOverlay === "modal") activeOverlay = null;
    syncBodyLock();
    if (restore) restoreFocus();
  }

  function closeCmdPalette(restore = false) {
    if (!cmdEl || cmdEl.hidden) return;
    cmdEl.classList.remove("is-open");
    cmdEl.hidden = true;
    if (activeOverlay === "cmd") activeOverlay = null;
    syncBodyLock();
    if (restore) restoreFocus();
  }

  function closeAllOverlays(except = null) {
    if (except !== "mobile") closeMobileMenu(false);
    if (except !== "modal") closeProjectModal(false);
    if (except !== "cmd") closeCmdPalette(false);
  }

  /* ── 1. Navigation, Scroll-Spy & Mobile Drawer ── */
  const siteNav = document.getElementById("site-nav");
  const navLinksWrap = document.getElementById("nav-links");
  const desktopNavLinks = Array.from(document.querySelectorAll("#nav-links a[data-nav]"));
  const mobileNavLinks = Array.from(document.querySelectorAll("#mobile-nav-list a[data-nav]"));

  function setActiveNav(id) {
    desktopNavLinks.forEach((a) => {
      const isMatch = a.dataset.nav === id;
      a.classList.toggle("active", isMatch);
      if (isMatch) positionThumb(navLinksWrap, a);
    });
    mobileNavLinks.forEach((a) => {
      a.classList.toggle("active", a.dataset.nav === id);
    });
  }

  const updateNavScrolled = () => {
    if (siteNav) siteNav.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", updateNavScrolled, { passive: true });
  updateNavScrolled();

  const spySections = Array.from(
    document.querySelectorAll("main > section[id]")
  );
  if (spySections.length && typeof IntersectionObserver !== "undefined") {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );
    spySections.forEach((sec) => spyObserver.observe(sec));
  }

  const initialActive = desktopNavLinks.find((a) => a.classList.contains("active")) || desktopNavLinks[0];
  if (initialActive) {
    requestAnimationFrame(() => positionThumb(navLinksWrap, initialActive));
  }

  if (navBurger && mobileMenu) {
    navBurger.addEventListener("click", () => {
      if (!mobileMenu.hidden) {
        closeMobileMenu(true);
        return;
      }
      captureTrigger(navBurger);
      closeAllOverlays("mobile");
      mobileMenu.hidden = false;
      void mobileMenu.offsetWidth;
      mobileMenu.classList.add("is-open");
      navBurger.setAttribute("aria-expanded", "true");
      navBurger.classList.add("is-open");
      activeOverlay = "mobile";
      syncBodyLock();
      if (mobileClose) mobileClose.focus({ preventScroll: true });
    });

    if (mobileClose) {
      mobileClose.addEventListener("click", () => closeMobileMenu(true));
    }

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileMenu(false);
        requestAnimationFrame(sweepReveals);
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080 && !mobileMenu.hidden) {
        closeMobileMenu(false);
      }
      const cur = desktopNavLinks.find((a) => a.classList.contains("active"));
      if (cur) positionThumb(navLinksWrap, cur);
    });
  }

  /* ── 2. Hero 3-Mode Focus Switcher ── */
  const heroSeg = document.getElementById("hero-seg");
  const heroTabs = Array.from(document.querySelectorAll("#hero-seg .hero-tab"));
  const heroTitleLayers = Array.from(document.querySelectorAll("#hero-title-stack .hero-title-layer"));
  const heroCopyLayers = Array.from(document.querySelectorAll("#hero-copy-stack .hero-copy-layer"));
  let heroIdx = 0;
  let heroTimer = 0;
  let heroPaused = false;
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setHeroMode(idx) {
    if (!heroTabs.length) return;
    heroIdx = (idx + HERO_MODES.length) % HERO_MODES.length;
    heroTabs.forEach((tab, i) => {
      const active = i === heroIdx;
      tab.classList.toggle("on", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      const fill = tab.querySelector(".hero-tab-progress-fill");
      if (fill) {
        fill.classList.remove("is-running");
        if (active && !reducedMotion()) {
          void fill.offsetWidth;
          fill.classList.add("is-running");
        }
      }
      if (active) positionThumb(heroSeg, tab);
    });
    heroTitleLayers.forEach((el, i) => el.classList.toggle("is-active", i === heroIdx));
    heroCopyLayers.forEach((el, i) => el.classList.toggle("is-active", i === heroIdx));
    scheduleHeroCycle();
  }

  function scheduleHeroCycle() {
    window.clearTimeout(heroTimer);
    if (heroPaused || reducedMotion() || HERO_MODES.length < 2) return;
    heroTimer = window.setTimeout(() => setHeroMode(heroIdx + 1), 6500);
  }

  if (heroSeg && heroTabs.length) {
    heroTabs.forEach((tab, i) => {
      tab.addEventListener("click", () => setHeroMode(i));
    });
    heroSeg.addEventListener("pointerenter", () => {
      heroPaused = true;
      heroSeg.classList.add("is-paused");
      window.clearTimeout(heroTimer);
    });
    heroSeg.addEventListener("pointerleave", () => {
      heroPaused = false;
      heroSeg.classList.remove("is-paused");
      scheduleHeroCycle();
    });
    heroSeg.addEventListener("focusin", () => {
      heroPaused = true;
      heroSeg.classList.add("is-paused");
      window.clearTimeout(heroTimer);
    });
    heroSeg.addEventListener("focusout", (e) => {
      if (!heroSeg.contains(e.relatedTarget)) {
        heroPaused = false;
        heroSeg.classList.remove("is-paused");
        scheduleHeroCycle();
      }
    });
    requestAnimationFrame(() => setHeroMode(0));
  }

  /* ── 3. Skills Domain Filter & Live Search ── */
  const skFiltersWrap = document.getElementById("sk-filters");
  const skFilterBtns = Array.from(document.querySelectorAll("#sk-filters .sk-filter"));
  const skSearchInput = document.getElementById("sk-q");
  const skClearBtn = document.getElementById("sk-clear");
  const skStatus = document.getElementById("sk-status");
  const skCards = Array.from(document.querySelectorAll("#sk-grid .sk-state"));
  const totalSkillsCount = SKILL_CATEGORIES.reduce((acc, c) => acc + c.skills.length, 0);
  let activeDomain = "all";

  function applySkillsState() {
    const query = (skSearchInput?.value || "").trim().toLowerCase();
    if (skClearBtn) skClearBtn.hidden = query.length === 0;

    let hitCount = 0;
    let domainMatches = 0;

    skCards.forEach((card) => {
      const catId = card.dataset.cat;
      const chips = Array.from(card.querySelectorAll(".sk-chip"));
      let cardHits = 0;

      chips.forEach((chip) => {
        const text = chip.textContent.trim().toLowerCase();
        if (!query) {
          chip.classList.remove("hit", "miss");
        } else if (text.includes(query)) {
          chip.classList.add("hit");
          chip.classList.remove("miss");
          cardHits++;
          hitCount++;
        } else {
          chip.classList.remove("hit");
          chip.classList.add("miss");
        }
      });

      if (query) {
        card.classList.toggle("is-focus", cardHits > 0);
        card.classList.toggle("is-dim", cardHits === 0);
      } else if (activeDomain === "all") {
        card.classList.remove("is-focus", "is-dim");
      } else {
        const match = catId === activeDomain;
        if (match) domainMatches = chips.length;
        card.classList.toggle("is-focus", match);
        card.classList.toggle("is-dim", !match);
      }
    });

    if (skStatus) {
      if (query) {
        skStatus.textContent = hitCount
          ? `Showing ${hitCount} matching skill${hitCount === 1 ? "" : "s"} for "${skSearchInput.value.trim()}"`
          : `No skills matched "${skSearchInput.value.trim()}"`;
      } else if (activeDomain === "all") {
        skStatus.textContent = `Showing all ${totalSkillsCount} capabilities across ${SKILL_CATEGORIES.length} domains`;
      } else {
        const cat = SKILL_CATEGORIES.find((c) => c.id === activeDomain);
        skStatus.textContent = `Focused on ${cat ? cat.title : activeDomain} (${domainMatches} capabilities)`;
      }
    }
  }

  if (skFiltersWrap && skFilterBtns.length) {
    skFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDomain = btn.dataset.domain || "all";
        if (skSearchInput && skSearchInput.value) {
          skSearchInput.value = "";
        }
        skFilterBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle("on", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        positionThumb(skFiltersWrap, btn);
        applySkillsState();
      });
    });

    if (skSearchInput) {
      skSearchInput.addEventListener("input", () => {
        if (skSearchInput.value.trim() && activeDomain !== "all") {
          activeDomain = "all";
          const allBtn = skFilterBtns[0];
          skFilterBtns.forEach((b) => {
            const on = b === allBtn;
            b.classList.toggle("on", on);
            b.setAttribute("aria-selected", on ? "true" : "false");
          });
          positionThumb(skFiltersWrap, allBtn);
        }
        applySkillsState();
      });
      skSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && skSearchInput.value) {
          e.stopPropagation();
          skSearchInput.value = "";
          applySkillsState();
        }
      });
    }

    if (skClearBtn && skSearchInput) {
      skClearBtn.addEventListener("click", () => {
        skSearchInput.value = "";
        applySkillsState();
        skSearchInput.focus();
      });
    }

    const activeSkBtn = skFilterBtns.find((b) => b.classList.contains("on")) || skFilterBtns[0];
    requestAnimationFrame(() => {
      positionThumb(skFiltersWrap, activeSkBtn);
      applySkillsState();
    });
  }

  /* ── 4. 3D Perspective Project Carousel ── */
  const projStage = document.getElementById("proj-stage");
  const projSlots = Array.from(document.querySelectorAll("#proj-track .proj-slot"));
  const projTiles = Array.from(document.querySelectorAll("#proj-index .proj-tile"));
  const projPrev = document.getElementById("proj-prev");
  const projNext = document.getElementById("proj-next");
  const projCounter = document.getElementById("proj-counter");
  const totalProjects = PROJECTS.length;
  let projIndex = 0;

  function signedOffset(idx, active, total) {
    let diff = idx - active;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
  }

  function renderCarousel() {
    if (!projSlots.length) return;
    const isMobile = window.innerWidth <= 900;
    const xSpread = isMobile ? 88 : 74;
    const adjScale = isMobile ? 0.9 : 0.84;
    const adjOpacity = isMobile ? 0.32 : 0.42;

    projSlots.forEach((slot, i) => {
      const l = signedOffset(i, projIndex, totalProjects);
      const card = slot.querySelector(".proj-card");
      const hitBtn = slot.querySelector(".proj-hit");
      const innerControls = slot.querySelectorAll(".proj-card a, .proj-card button");
      slot.dataset.slot = String(l);

      if (l === 0) {
        slot.style.transform = "translateX(0%) scale(1) rotateY(0deg)";
        slot.style.opacity = "1";
        slot.style.zIndex = "3";
        slot.style.visibility = "visible";
        slot.style.pointerEvents = "auto";
        if (card) {
          card.classList.add("is-active");
          card.removeAttribute("inert");
          card.removeAttribute("aria-hidden");
        }
        innerControls.forEach((el) => el.removeAttribute("tabindex"));
        if (hitBtn) {
          hitBtn.disabled = true;
          hitBtn.setAttribute("aria-hidden", "true");
        }
      } else if (Math.abs(l) === 1) {
        slot.style.transform = `translateX(${l * xSpread}%) scale(${adjScale}) rotateY(${-l * 12}deg)`;
        slot.style.opacity = String(adjOpacity);
        slot.style.zIndex = "2";
        slot.style.visibility = "visible";
        slot.style.pointerEvents = "auto";
        if (card) {
          card.classList.remove("is-active");
          card.setAttribute("inert", "");
          card.setAttribute("aria-hidden", "true");
        }
        innerControls.forEach((el) => el.setAttribute("tabindex", "-1"));
        if (hitBtn) {
          hitBtn.disabled = false;
          hitBtn.removeAttribute("aria-hidden");
          hitBtn.setAttribute("tabindex", "-1");
        }
      } else {
        slot.style.transform = `translateX(${l * 110}%) scale(0.72) rotateY(${-Math.sign(l) * 16}deg)`;
        slot.style.opacity = "0";
        slot.style.zIndex = "1";
        slot.style.visibility = "hidden";
        slot.style.pointerEvents = "none";
        if (card) {
          card.classList.remove("is-active");
          card.setAttribute("inert", "");
          card.setAttribute("aria-hidden", "true");
        }
        innerControls.forEach((el) => el.setAttribute("tabindex", "-1"));
        if (hitBtn) {
          hitBtn.disabled = true;
          hitBtn.setAttribute("aria-hidden", "true");
        }
      }
    });

    if (projCounter) {
      const n = String(projIndex + 1).padStart(2, "0");
      const tot = String(totalProjects).padStart(2, "0");
      projCounter.innerHTML = `${n} <span>/ ${tot}</span>`;
    }

    projTiles.forEach((tile, i) => {
      const on = i === projIndex;
      tile.classList.toggle("on", on);
      tile.setAttribute("aria-current", on ? "true" : "false");
    });
  }

  function goToProject(idx) {
    projIndex = ((idx % totalProjects) + totalProjects) % totalProjects;
    renderCarousel();
  }

  if (projSlots.length) {
    projSlots.forEach((slot, i) => {
      const hit = slot.querySelector(".proj-hit");
      if (hit) {
        hit.addEventListener("click", () => goToProject(i));
      }
    });

    projTiles.forEach((tile, i) => {
      tile.addEventListener("click", () => goToProject(i));
    });

    if (projPrev) projPrev.addEventListener("click", () => goToProject(projIndex - 1));
    if (projNext) projNext.addEventListener("click", () => goToProject(projIndex + 1));

    if (projStage) {
      projStage.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goToProject(projIndex - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goToProject(projIndex + 1);
        }
      });

      let dragStartX = 0;
      let dragging = false;
      projStage.addEventListener("pointerdown", (e) => {
        if (e.target instanceof Element && e.target.closest("a, button:not(.proj-hit)")) return;
        dragging = true;
        dragStartX = e.clientX;
      });
      projStage.addEventListener("pointerup", (e) => {
        if (!dragging) return;
        dragging = false;
        const dx = e.clientX - dragStartX;
        if (Math.abs(dx) > 42) {
          goToProject(projIndex + (dx < 0 ? 1 : -1));
        }
      });
      projStage.addEventListener("pointercancel", () => {
        dragging = false;
      });
    }

    window.addEventListener("resize", renderCarousel);
    renderCarousel();
  }

  /* ── 5. Project Case Study Modal ── */
  function openProjectModal(projectId, trigger = null) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !modalEl || !modalPanel) return;

    captureTrigger(trigger);
    closeAllOverlays("modal");

    const processHtml = (project.process || [])
      .map(
        (step) => `
        <div class="pm-step">
          <span class="label">STEP ${escapeHtml(step.step)}</span>
          <strong>${escapeHtml(step.title)}</strong>
          <p>${escapeHtml(step.description)}</p>
        </div>`
      )
      .join("");

    const techDetailsHtml = (project.technicalDetails || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const stackHtml = (project.stack || [])
      .map((t) => `<span class="tag sm">${escapeHtml(t)}</span>`)
      .join("");

    modalPanel.innerHTML = `
      <div class="pm-head">
        <div>
          <span class="chip">// PROJECT ${escapeHtml(project.num)} · ${escapeHtml(project.year)}</span>
          <h2 class="pm-title" id="modal-title">${escapeHtml(project.title)}</h2>
          <p class="pm-meta">${escapeHtml(project.role)} · ${escapeHtml(project.category)}</p>
        </div>
        <button type="button" class="lg lg-frost lg-btn lg-sm" id="modal-close" aria-label="Close case study">
          <span class="lg-label">Close ✕</span>
        </button>
      </div>

      <div class="pm-hero-img">
        <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} showcase preview" />
      </div>

      <div class="pm-section">
        <h3>Overview</h3>
        <p>${escapeHtml(project.overview)}</p>
      </div>

      <div class="pm-two-col">
        <div class="pm-box">
          <h3>The Problem</h3>
          <p>${escapeHtml(project.problem)}</p>
        </div>
        <div class="pm-box">
          <h3>The Solution</h3>
          <p>${escapeHtml(project.solution)}</p>
        </div>
      </div>

      <div class="pm-section">
        <h3>Process</h3>
        <div class="pm-process">${processHtml}</div>
      </div>

      <div class="pm-section">
        <h3>Technical Details</h3>
        <ul class="pm-list">${techDetailsHtml}</ul>
      </div>

      <div class="pm-section">
        <h3>Outcome</h3>
        <p>${escapeHtml(project.outcome)}</p>
      </div>

      <div class="pm-foot">
        <div class="exp-tags">${stackHtml}</div>
        <a class="lg lg-crystal lg-btn lg-sm" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" data-cursor="view">
          <span class="lg-label">Visit Live Site ↗</span>
        </a>
      </div>
    `;

    modalEl.hidden = false;
    void modalEl.offsetWidth;
    modalEl.classList.add("is-open");
    activeOverlay = "modal";
    syncBodyLock();

    const closeBtn = document.getElementById("modal-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeProjectModal(true));
      closeBtn.focus({ preventScroll: true });
    }
  }

  document.addEventListener("click", (e) => {
    const btn = e.target instanceof Element ? e.target.closest("[data-open-project]") : null;
    if (!btn) return;
    openProjectModal(btn.dataset.openProject, btn);
  });

  if (modalEl) {
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) closeProjectModal(true);
    });
  }

  /* ── 6. Expertise Dual-Mode Tabs ── */
  const dsTabsWrap = document.getElementById("ds-tabs");
  const dsTabBtns = Array.from(document.querySelectorAll("#ds-tabs .ds-tab"));
  const dsPanelWrap = document.getElementById("ds-panel-wrap");

  function renderExpertisePanel(modeIdx) {
    if (!dsPanelWrap || !EXPERTISE_MODES.modes[modeIdx]) return;
    const mode = EXPERTISE_MODES.modes[modeIdx];

    const pointsHtml = mode.points
      .map(
        (pt) => `
        <li>
          <strong>${escapeHtml(pt.title)}</strong>
          <span>${escapeHtml(pt.detail)}</span>
        </li>`
      )
      .join("");

    const schematicSvg =
      mode.schematicType === "services"
        ? `
        <svg class="ds-svg" viewBox="0 0 360 190" aria-hidden="true">
          <line class="ds-thresh" x1="20" y1="45" x2="340" y2="45" />
          <polyline class="ds-line" points="28,145 86,118 144,126 202,82 260,64 318,34" />
          <circle class="ds-dot" cx="28" cy="145" r="4" />
          <circle class="ds-dot" cx="86" cy="118" r="4" />
          <circle class="ds-dot" cx="144" cy="126" r="4" />
          <circle class="ds-dot" cx="202" cy="82" r="4" />
          <circle class="ds-dot" cx="260" cy="64" r="4" />
          <circle class="ds-dot-peak" cx="318" cy="34" r="5.5" />
          <text class="ds-svg-label" x="24" y="34">CONVERSION VELOCITY</text>
          <text class="ds-svg-label" x="24" y="176">DISCOVERY → MOTION → SHIP (&lt;1s)</text>
        </svg>`
        : `
        <svg class="ds-svg" viewBox="0 0 360 190" aria-hidden="true">
          <line class="ds-edge" x1="180" y1="95" x2="72" y2="46" />
          <line class="ds-edge" x1="180" y1="95" x2="288" y2="46" />
          <line class="ds-edge" x1="180" y1="95" x2="64" y2="144" />
          <line class="ds-edge" x1="180" y1="95" x2="296" y2="144" />
          <line class="ds-edge" x1="72" y1="46" x2="288" y2="46" />
          <circle class="ds-node main" cx="180" cy="95" r="14" />
          <circle class="ds-node" cx="72" cy="46" r="8" />
          <circle class="ds-node" cx="288" cy="46" r="8" />
          <circle class="ds-node" cx="64" cy="144" r="8" />
          <circle class="ds-node" cx="296" cy="144" r="8" />
          <text class="ds-svg-label" x="24" y="176">DESIGN + CODE + SPEED + CONVERSION</text>
        </svg>`;

    dsPanelWrap.innerHTML = `
      <div class="ds-panel" role="tabpanel" id="ds-panel-${escapeHtml(mode.id)}" aria-labelledby="ds-tab-${escapeHtml(mode.id)}">
        <ul class="ds-points">${pointsHtml}</ul>
        <figure class="ds-figure">
          <figcaption class="label">ARCHITECTURE</figcaption>
          ${schematicSvg}
        </figure>
      </div>
    `;
  }

  function selectExpertiseMode(idx) {
    dsTabBtns.forEach((btn, i) => {
      const on = i === idx;
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
      if (on) positionThumb(dsTabsWrap, btn);
    });
    renderExpertisePanel(idx);
  }

  if (dsTabsWrap && dsTabBtns.length) {
    dsTabBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => selectExpertiseMode(idx));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next = (idx + (e.key === "ArrowRight" ? 1 : -1) + dsTabBtns.length) % dsTabBtns.length;
          selectExpertiseMode(next);
          dsTabBtns[next].focus();
        }
      });
    });
    requestAnimationFrame(() => selectExpertiseMode(0));
  }

  /* ── 7. Command Palette (⌘K / Ctrl+K) ── */
  const cmdTriggers = Array.from(document.querySelectorAll(".cmd-trigger"));
  const cmdCloseBtn = document.getElementById("cmd-close-btn");

  const copyEmail = async () => {
    const email = PROFILE.contacts.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const label = document.getElementById("copy-email-label");
    if (label) {
      label.textContent = "Copied!";
      window.setTimeout(() => {
        label.textContent = "Copy Email";
      }, 2000);
    }
    showToast(`Email copied: ${email}`);
  };

  const cmdActions = [
    { id: "nav-home", group: "Section", title: "Jump to Home", run: () => jumpToSection("#home") },
    { id: "nav-about", group: "Section", title: "Jump to About", run: () => jumpToSection("#about") },
    { id: "nav-exp", group: "Section", title: "Jump to Experience", run: () => jumpToSection("#experience") },
    { id: "nav-skills", group: "Section", title: "Jump to Skills", run: () => jumpToSection("#skills") },
    { id: "nav-work", group: "Section", title: "Jump to Projects", run: () => jumpToSection("#work") },
    { id: "nav-expertise", group: "Section", title: "Jump to Expertise", run: () => jumpToSection("#expertise") },
    { id: "nav-cred", group: "Section", title: "Jump to Credentials", run: () => jumpToSection("#credentials") },
    { id: "nav-contact", group: "Section", title: "Jump to Contact", run: () => jumpToSection("#contact") },
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: "Project",
      title: `Case Study: ${p.title}`,
      run: () => openProjectModal(p.id, lastTriggerEl)
    })),
    { id: "act-copy", group: "Action", title: `Copy Email (${PROFILE.contacts.email})`, run: copyEmail },
    { id: "act-gh", group: "External", title: "Open GitHub Profile", run: () => window.open(PROFILE.contacts.github, "_blank", "noopener,noreferrer") },
    { id: "act-li", group: "External", title: "Open LinkedIn Profile", run: () => window.open(PROFILE.contacts.linkedin, "_blank", "noopener,noreferrer") },
    { id: "act-wa", group: "External", title: "Message on WhatsApp", run: () => window.open(PROFILE.contacts.whatsapp, "_blank", "noopener,noreferrer") }
  ];

  function jumpToSection(hash) {
    const target = document.querySelector(hash);
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
    if (typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
    requestAnimationFrame(sweepReveals);
  }

  let filteredCmds = cmdActions;
  let selectedCmdIdx = 0;

  function renderCmdList() {
    if (!cmdList) return;
    if (!filteredCmds.length) {
      cmdList.innerHTML = `<li class="cmd-empty">No matching commands found.</li>`;
      return;
    }
    if (selectedCmdIdx >= filteredCmds.length) selectedCmdIdx = 0;
    cmdList.innerHTML = filteredCmds
      .map(
        (item, i) => `
        <li role="option" aria-selected="${i === selectedCmdIdx ? "true" : "false"}">
          <button type="button" class="cmd-item ${i === selectedCmdIdx ? "is-selected" : ""}" data-cmd-idx="${i}">
            <span class="cmd-item-title">${escapeHtml(item.title)}</span>
            <span class="cmd-item-group">${escapeHtml(item.group)}</span>
          </button>
        </li>`
      )
      .join("");
  }

  function openCmdPalette(trigger = null) {
    if (!cmdEl || !cmdInput) return;
    captureTrigger(trigger);
    closeAllOverlays("cmd");
    cmdInput.value = "";
    filteredCmds = cmdActions;
    selectedCmdIdx = 0;
    renderCmdList();

    cmdEl.hidden = false;
    void cmdEl.offsetWidth;
    cmdEl.classList.add("is-open");
    activeOverlay = "cmd";
    syncBodyLock();
    cmdInput.focus({ preventScroll: true });
  }

  function executeCmd(item) {
    if (!item) return;
    const isProject = item.id.startsWith("proj-");
    const isSectionNav = item.id.startsWith("nav-");
    if (isSectionNav) {
      lastTriggerEl = null;
    }
    closeCmdPalette(!isProject && !isSectionNav);
    item.run();
  }

  if (cmdEl && cmdInput && cmdList) {
    cmdTriggers.forEach((btn) => {
      btn.addEventListener("click", () => openCmdPalette(btn));
    });
    if (cmdCloseBtn) {
      cmdCloseBtn.addEventListener("click", () => closeCmdPalette(true));
    }
    cmdEl.addEventListener("click", (e) => {
      if (e.target === cmdEl) closeCmdPalette(true);
    });

    cmdInput.addEventListener("input", () => {
      const q = cmdInput.value.trim().toLowerCase();
      filteredCmds = q
        ? cmdActions.filter(
            (a) =>
              a.title.toLowerCase().includes(q) ||
              a.group.toLowerCase().includes(q)
          )
        : cmdActions;
      selectedCmdIdx = 0;
      renderCmdList();
    });

    cmdInput.addEventListener("keydown", (e) => {
      if (!filteredCmds.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedCmdIdx = (selectedCmdIdx + 1) % filteredCmds.length;
        renderCmdList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedCmdIdx = (selectedCmdIdx - 1 + filteredCmds.length) % filteredCmds.length;
        renderCmdList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeCmd(filteredCmds[selectedCmdIdx]);
      }
    });

    cmdList.addEventListener("click", (e) => {
      const btn = e.target instanceof Element ? e.target.closest("[data-cmd-idx]") : null;
      if (!btn) return;
      const idx = Number(btn.dataset.cmdIdx);
      executeCmd(filteredCmds[idx]);
    });
  }

  /* ── Global Keyboard Shortcuts, Escape & Focus Trapping ── */
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdEl && !cmdEl.hidden) {
        closeCmdPalette(true);
      } else {
        openCmdPalette(document.activeElement);
      }
      return;
    }

    if (e.key === "Escape") {
      if (activeOverlay === "cmd") {
        e.preventDefault();
        closeCmdPalette(true);
      } else if (activeOverlay === "modal") {
        e.preventDefault();
        closeProjectModal(true);
      } else if (activeOverlay === "mobile") {
        e.preventDefault();
        closeMobileMenu(true);
      }
      return;
    }

    if (e.key === "Tab") {
      if (activeOverlay === "cmd" && cmdEl) trapFocusIn(cmdEl, e);
      else if (activeOverlay === "modal" && modalEl) trapFocusIn(modalEl, e);
      else if (activeOverlay === "mobile" && mobileMenu) trapFocusIn(mobileMenu, e);
    }
  });

  /* ── 8. Contact Live Payload Preview, Validation & Copy ── */
  const cForm = document.getElementById("contact-form");
  const cName = document.getElementById("c-name");
  const cEmail = document.getElementById("c-email");
  const cMsg = document.getElementById("c-message");
  const cConsent = document.getElementById("c-consent");
  const cSent = document.getElementById("contact-sent");
  const payloadEl = document.getElementById("payload-preview");
  const copyBtn = document.getElementById("copy-email-btn");
  const footerEmail = document.getElementById("footer-email");

  function renderPayloadPreview() {
    if (!payloadEl) return;
    const nameVal = (cName?.value || "").trim();
    const emailVal = (cEmail?.value || "").trim();
    const msgVal = (cMsg?.value || "").trim();

    const fmt = (val, placeholder) =>
      val
        ? `<span class="pv-val">"${escapeHtml(val)}"</span>`
        : `<span class="pv-wait">[${escapeHtml(placeholder)}]</span>`;

    payloadEl.innerHTML = [
      `<span class="pv-com">// payload_preview.json</span>`,
      `<span class="pv-key">sender:</span> ${fmt(nameVal, "Awaiting Name")}`,
      `<span class="pv-key">email:</span> ${fmt(emailVal, "Awaiting Email")}`,
      `<span class="pv-key">message:</span> ${fmt(msgVal, "Awaiting Message")}<span class="pv-caret" aria-hidden="true">_</span>`
    ].join("\n");
  }

  function setFieldError(inputEl, errId, message) {
    const errEl = document.getElementById(errId);
    if (inputEl) {
      if (message) inputEl.setAttribute("aria-invalid", "true");
      else inputEl.removeAttribute("aria-invalid");
    }
    if (errEl) {
      errEl.textContent = message || "";
      errEl.hidden = !message;
    }
  }

  if (cForm) {
    [cName, cEmail, cMsg].forEach((el) => {
      if (!el) return;
      el.addEventListener("input", () => {
        renderPayloadPreview();
        if (el === cName) setFieldError(cName, "err-name", "");
        if (el === cEmail) setFieldError(cEmail, "err-email", "");
        if (el === cMsg) setFieldError(cMsg, "err-message", "");
      });
    });

    if (cConsent) {
      cConsent.addEventListener("change", () => setFieldError(null, "err-consent", ""));
    }

    cForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const nameVal = (cName?.value || "").trim();
      const emailVal = (cEmail?.value || "").trim();
      const msgVal = (cMsg?.value || "").trim();

      if (!nameVal) {
        setFieldError(cName, "err-name", "Please enter your name.");
        valid = false;
      } else {
        setFieldError(cName, "err-name", "");
      }

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(cEmail, "err-email", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError(cEmail, "err-email", "");
      }

      if (!msgVal) {
        setFieldError(cMsg, "err-message", "Please share a quick summary of your project.");
        valid = false;
      } else {
        setFieldError(cMsg, "err-message", "");
      }

      if (cConsent && !cConsent.checked) {
        setFieldError(null, "err-consent", "Please confirm permission to reply to your email.");
        valid = false;
      } else {
        setFieldError(null, "err-consent", "");
      }

      if (!valid) return;

      const subject = encodeURIComponent(`Project Inquiry from ${nameVal}`);
      const body = encodeURIComponent(`Name: ${nameVal}\nEmail: ${emailVal}\n\n${msgVal}`);
      const mailtoHref = `mailto:${PROFILE.contacts.email}?subject=${subject}&body=${body}`;
      const waHref = `https://wa.me/918296025261?text=${encodeURIComponent(`Hi Vansh, I'm ${nameVal} (${emailVal}). ${msgVal}`)}`;

      if (cSent) {
        cSent.hidden = false;
        cSent.innerHTML = `Transmission ready for <strong>${escapeHtml(nameVal)}</strong> — <a href="${escapeHtml(mailtoHref)}">Send via Email ↗</a> or <a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer">Continue on WhatsApp ↗</a>.`;
      }
      showToast("Transmission ready — Email & WhatsApp links generated");
    });

    renderPayloadPreview();
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", copyEmail);
  }
  if (footerEmail) {
    footerEmail.addEventListener("click", (e) => {
      e.preventDefault();
      copyEmail();
    });
  }

  /* ── Recalculate sliding thumbs once fonts finish loading ── */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const activeNav = desktopNavLinks.find((a) => a.classList.contains("active"));
      if (activeNav) positionThumb(navLinksWrap, activeNav);
      if (heroTabs[heroIdx]) positionThumb(heroSeg, heroTabs[heroIdx]);
      const activeSk = skFilterBtns.find((b) => b.classList.contains("on"));
      if (activeSk) positionThumb(skFiltersWrap, activeSk);
      const activeDs = dsTabBtns.find((b) => b.classList.contains("on"));
      if (activeDs) positionThumb(dsTabsWrap, activeDs);
    });
  }
}
