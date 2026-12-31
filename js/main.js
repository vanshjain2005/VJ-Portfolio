import { VANSH_DATA } from "./data.js";
import { initEffects } from "./effects.js";
import { initInteractions } from "./interactions.js";

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getSkillIcon(type) {
  const icons = {
    code: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    sparkles: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    cube: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    layout: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    zap: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
  };
  return icons[type] || icons.code;
}

function renderChars(text, startIdx = 0) {
  return Array.from(text)
    .map((ch, i) =>
      ch === " "
        ? '<span class="hero-char" style="--i:' + (startIdx + i) + '">&nbsp;</span>'
        : `<span class="hero-char" style="--i:${startIdx + i}">${escapeHtml(ch)}</span>`
    )
    .join("");
}

function mountPortfolio() {
  const {
    PROFILE,
    HERO_MODES,
    MARQUEE_ITEMS,
    EXPERIENCE,
    CASE_STUDY,
    SKILL_CATEGORIES,
    PROJECTS,
    EXPERTISE_MODES,
    COMMUNITY,
    CREDENTIALS,
    CONTACT_LINKS
  } = VANSH_DATA;

  /* ── Hero ── */
  const heroStatus = document.getElementById("hero-status-text");
  if (heroStatus) heroStatus.textContent = PROFILE.statusBadge;

  const heroTitleStack = document.getElementById("hero-title-stack");
  if (heroTitleStack) {
    heroTitleStack.innerHTML = HERO_MODES.map(
      (mode, idx) => `
      <span class="hero-title-layer ${idx === 0 ? "is-active" : ""}" data-hero-mode="${escapeHtml(mode.id)}">
        <span class="hero-line">${renderChars(mode.line1, 0)}</span>
        <span class="hero-line">${renderChars(mode.line2, mode.line1.length)}</span>
      </span>`
    ).join("");
  }

  const heroCopyStack = document.getElementById("hero-copy-stack");
  if (heroCopyStack) {
    heroCopyStack.innerHTML = HERO_MODES.map(
      (mode, idx) => `
      <div class="hero-copy-layer ${idx === 0 ? "is-active" : ""}" data-hero-copy="${escapeHtml(mode.id)}">
        <p class="label hero-tag">${escapeHtml(mode.tag)}</p>
        <p class="hero-desc">${escapeHtml(mode.description)}</p>
      </div>`
    ).join("");
  }

  const heroSeg = document.getElementById("hero-seg");
  if (heroSeg) {
    const thumb = heroSeg.querySelector(".lg-thumb")?.outerHTML || '<span class="lg-thumb" aria-hidden="true"></span>';
    heroSeg.innerHTML =
      thumb +
      HERO_MODES.map(
        (mode, idx) => `
        <button type="button" class="lg-seg-item hero-tab ${idx === 0 ? "on" : ""}" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" data-mode-idx="${idx}">
          <span class="mono hero-tab-num">${escapeHtml(mode.num)}</span>
          <span>${escapeHtml(mode.label)}</span>
          <span class="hero-tab-progress" aria-hidden="true"><span class="hero-tab-progress-fill"></span></span>
        </button>`
      ).join("");
  }

  const heroFacts = document.getElementById("hero-facts");
  if (heroFacts) {
    const topStats = [PROFILE.stats[0], PROFILE.stats[1], PROFILE.stats[3]];
    heroFacts.innerHTML = topStats
      .map(
        (s) => `
        <div>
          <dt class="label">${escapeHtml(s.label)}</dt>
          <dd>${escapeHtml(s.value)}</dd>
        </div>`
      )
      .join("");
  }

  /* ── Marquee ── */
  const marqueeTrack = document.getElementById("marquee-track");
  if (marqueeTrack) {
    const primaryHtml = MARQUEE_ITEMS.map(
      (item) => `<span class="marquee-item"><span>${escapeHtml(item)}</span><span class="marquee-sep" aria-hidden="true"></span></span>`
    ).join("");
    const duplicateHtml = MARQUEE_ITEMS.map(
      (item) => `<span class="marquee-item" aria-hidden="true"><span>${escapeHtml(item)}</span><span class="marquee-sep"></span></span>`
    ).join("");
    marqueeTrack.innerHTML = primaryHtml + duplicateHtml;
  }

  /* ── About ── */
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText("about-availability", PROFILE.availability);
  setText("about-location-chip", "Worldwide Remote");
  setText("about-name", PROFILE.name);
  setText("about-short-bio", PROFILE.shortBio);

  const aboutExt = document.getElementById("about-extended-bio");
  if (aboutExt) {
    aboutExt.innerHTML = PROFILE.extendedBio.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  }

  const aboutStats = document.getElementById("about-stats");
  if (aboutStats) {
    aboutStats.innerHTML = PROFILE.stats
      .map(
        (s) => `
        <div class="glass spot about-stat">
          <strong>${escapeHtml(s.value)}</strong>
          <span class="label">${escapeHtml(s.label)}</span>
          <span class="about-stat-sub">${escapeHtml(s.sub)}</span>
        </div>`
      )
      .join("");
  }

  const aboutFacts = document.getElementById("about-facts");
  if (aboutFacts) {
    aboutFacts.innerHTML = PROFILE.facts
      .map(
        (f) => `
        <div>
          <dt class="label">${escapeHtml(f.label)}</dt>
          <dd>${escapeHtml(f.value)}</dd>
        </div>`
      )
      .join("");
  }

  /* ── Experience ── */
  const expList = document.getElementById("experience-list");
  if (expList) {
    expList.innerHTML = EXPERIENCE.map(
      (role, idx) => `
      <article class="glass spot exp-role reveal" style="--i: ${idx}">
        <div class="exp-role-head">
          <div>
            <span class="chip"><span class="dot" aria-hidden="true"></span>${escapeHtml(role.period)} · ${escapeHtml(role.org)}</span>
            <h3 class="exp-company">${escapeHtml(role.role)}</h3>
            <p class="exp-meta">${escapeHtml(role.summary)}</p>
          </div>
          <div class="exp-role-actions">
            <span class="tag">${escapeHtml(role.badge)}</span>
          </div>
        </div>
        <ul class="exp-resp">
          ${role.points
            .map(
              (pt) => `
              <li>
                <span class="mono">${escapeHtml(pt.num)}</span>
                <span>${escapeHtml(pt.text)}</span>
              </li>`
            )
            .join("")}
        </ul>
      </article>`
    ).join("");
  }

  const caseStudyEl = document.getElementById("featured-case-study");
  if (caseStudyEl) {
    caseStudyEl.innerHTML = `
      <div class="exp-case-top">
        <span class="chip"><span class="dot" aria-hidden="true"></span>${escapeHtml(CASE_STUDY.badge)}</span>
        <span class="label">${escapeHtml(CASE_STUDY.label)}</span>
      </div>
      <div class="exp-case-grid">
        <div class="exp-case-copy">
          <h3 class="display exp-case-name glow">${escapeHtml(CASE_STUDY.title)}</h3>
          <p class="exp-case-exp">${escapeHtml(CASE_STUDY.subtitle)}</p>
          ${CASE_STUDY.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
          <div class="exp-scope">
            <span class="label">KEY DELIVERABLES</span>
            <ul>
              ${CASE_STUDY.scope.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>
          <div class="exp-case-ctas">
            <button type="button" class="lg lg-crystal lg-btn lg-sm magnetic" data-open-project="${escapeHtml(CASE_STUDY.projectId)}">
              <span class="lg-label">Read Case Study</span>
            </button>
            <a class="lg lg-frost lg-btn lg-sm" href="${escapeHtml(CASE_STUDY.liveUrl)}" target="_blank" rel="noopener noreferrer" data-cursor="view">
              <span class="lg-label">Visit Live Site ↗</span>
            </a>
          </div>
        </div>
        <aside class="exp-spec">
          <div>
            <span class="label">ROLE</span>
            <p>${escapeHtml(CASE_STUDY.role)}</p>
          </div>
          <div>
            <span class="label">FOCUS</span>
            <p>${escapeHtml(CASE_STUDY.focus)}</p>
          </div>
          <div>
            <span class="label">CORE STACK</span>
            <div class="exp-tags">
              ${CASE_STUDY.coreStack.map((t) => `<span class="tag sm">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
          <div>
            <span class="label">ECOSYSTEM</span>
            <div class="exp-tags">
              ${CASE_STUDY.ecosystem.map((t) => `<span class="tag sm">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  /* ── Skills ── */
  const totalSkills = SKILL_CATEGORIES.reduce((sum, c) => sum + c.skills.length, 0);
  setText(
    "skills-lead",
    `${totalSkills} capabilities across ${SKILL_CATEGORIES.length} core domains — filter a domain or search for a specific technology.`
  );

  const skFilters = document.getElementById("sk-filters");
  if (skFilters) {
    const thumb = skFilters.querySelector(".lg-thumb")?.outerHTML || '<span class="lg-thumb" aria-hidden="true"></span>';
    skFilters.innerHTML =
      thumb +
      `<button type="button" class="lg-seg-item sk-filter on" role="tab" aria-selected="true" data-domain="all">
        <span>All</span>
        <span class="mono sk-filter-count">${totalSkills}</span>
      </button>` +
      SKILL_CATEGORIES.map(
        (cat) => `
        <button type="button" class="lg-seg-item sk-filter" role="tab" aria-selected="false" data-domain="${escapeHtml(cat.id)}">
          <span>${escapeHtml(cat.short)}</span>
          <span class="mono sk-filter-count">${cat.skills.length}</span>
        </button>`
      ).join("");
  }

  const skGrid = document.getElementById("sk-grid");
  if (skGrid) {
    skGrid.innerHTML = SKILL_CATEGORIES.map((cat, idx) => {
      const spanCls = idx === SKILL_CATEGORIES.length - 1 ? "sk-span-full" : "";
      const num = String(idx + 1).padStart(2, "0");
      return `
        <div class="sk-card-wrap ${spanCls} reveal" style="--i: ${idx % 3}">
          <div class="sk-state" data-cat="${escapeHtml(cat.id)}">
            <div class="halo sk-halo" aria-hidden="true"></div>
            <article class="glass spot sk-card">
              <div class="sk-head">
                <span class="sk-icon" aria-hidden="true">${getSkillIcon(cat.icon)}</span>
                <span class="label">// DOMAIN ${num}</span>
                <span class="mono sk-count">${String(cat.skills.length).padStart(2, "0")}</span>
              </div>
              <h3 class="sk-title">${escapeHtml(cat.title)}</h3>
              <p class="sk-sub">${escapeHtml(cat.subtitle)}</p>
              <ul class="sk-list">
                ${cat.skills.map((sk) => `<li class="sk-chip">${escapeHtml(sk)}</li>`).join("")}
              </ul>
            </article>
          </div>
        </div>`;
    }).join("");
  }

  /* ── Projects 3D Carousel ── */
  const projTrack = document.getElementById("proj-track");
  if (projTrack) {
    projTrack.innerHTML = PROJECTS.map(
      (proj) => `
      <div class="proj-slot" data-proj-id="${escapeHtml(proj.id)}">
        <button type="button" class="proj-hit" aria-label="Select ${escapeHtml(proj.title)}"></button>
        <article class="glass spot proj-card">
          <div class="proj-head">
            <div class="proj-head-left">
              <span class="proj-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>
              </span>
              <span class="label">// PROJECT ${escapeHtml(proj.num)} · ${escapeHtml(proj.year)}</span>
            </div>
            <span class="tag sm">${escapeHtml(proj.subCategory)}</span>
          </div>

          <div class="proj-thumb">
            <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)} preview" loading="eager" decoding="async" />
          </div>

          <h3 class="proj-title">${escapeHtml(proj.title)}</h3>
          <p class="proj-tagline">${escapeHtml(proj.category)}</p>
          <p class="proj-desc">${escapeHtml(proj.description)}</p>

          <ul class="proj-points">
            ${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>

          <div class="proj-foot">
            <div class="proj-tech">
              ${proj.stack.slice(0, 4).map((t) => `<span class="tag sm">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="proj-links">
              <button type="button" class="lg lg-frost lg-btn lg-sm proj-case-btn" data-open-project="${escapeHtml(proj.id)}">
                <span class="lg-label">Case Study</span>
              </button>
              <a class="lg lg-crystal lg-btn lg-sm" href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" data-cursor="view">
                <span class="lg-label">Live Site ↗</span>
              </a>
            </div>
          </div>
        </article>
      </div>`
    ).join("");
  }

  const projIndexEl = document.getElementById("proj-index");
  if (projIndexEl) {
    projIndexEl.innerHTML = PROJECTS.map(
      (proj, idx) => `
      <li>
        <button type="button" class="lg proj-tile ${idx === 0 ? "on" : ""}" data-proj-jump="${idx}">
          <span class="mono proj-index-num">${escapeHtml(proj.num)}</span>
          <span class="proj-index-title">${escapeHtml(proj.title)}</span>
        </button>
      </li>`
    ).join("");
  }

  /* ── Expertise & Community ── */
  const expBadge = document.getElementById("expertise-badge");
  if (expBadge) expBadge.textContent = EXPERTISE_MODES.badge;
  setText("expertise-lead", EXPERTISE_MODES.summary);

  const expCard = document.getElementById("expertise-card");
  if (expCard) {
    expCard.innerHTML = `
      <div class="ds-head">
        <div>
          <span class="chip"><span class="dot" aria-hidden="true"></span>${escapeHtml(EXPERTISE_MODES.label)}</span>
          <h3 class="display ds-name glow">${escapeHtml(EXPERTISE_MODES.title)}</h3>
          <p class="ds-tagline">${escapeHtml(EXPERTISE_MODES.tagline)}</p>
        </div>
        <a class="lg lg-crystal lg-btn lg-sm ds-cta magnetic" href="#contact">
          <span class="lg-label">Start a Project ↗</span>
        </a>
      </div>

      <p class="ds-summary">${escapeHtml(EXPERTISE_MODES.summary)}</p>

      <div class="ds-modes">
        <div class="lg lg-frost lg-seg ds-tabs" id="ds-tabs" role="tablist" aria-label="Expertise mode">
          <span class="lg-thumb" aria-hidden="true"></span>
          ${EXPERTISE_MODES.modes
            .map(
              (m, i) => `
              <button type="button" class="lg-seg-item ds-tab ${i === 0 ? "on" : ""}" id="ds-tab-${escapeHtml(m.id)}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" aria-controls="ds-panel-${escapeHtml(m.id)}">
                <span class="mono ds-tab-k">MODE ${i + 1}</span>
                <span class="ds-tab-t">${escapeHtml(m.label)} — ${escapeHtml(m.title)}</span>
              </button>`
            )
            .join("")}
        </div>
        <div class="ds-panel-wrap" id="ds-panel-wrap"></div>
      </div>

      <dl class="ds-metrics">
        ${EXPERTISE_MODES.metrics
          .map(
            (m) => `
            <div>
              <dt class="label">${escapeHtml(m.label)}</dt>
              <dd>${escapeHtml(m.value)}</dd>
            </div>`
          )
          .join("")}
      </dl>

      <div class="ds-tech">
        ${EXPERTISE_MODES.tags.map((t) => `<span class="tag sm">${escapeHtml(t)}</span>`).join("")}
      </div>
    `;
  }

  const commCard = document.getElementById("community-card");
  if (commCard) {
    commCard.innerHTML = `
      <div class="res-top">
        <span class="chip"><span class="dot" aria-hidden="true"></span>${escapeHtml(COMMUNITY.badge)}</span>
        <span class="label">${escapeHtml(COMMUNITY.label)}</span>
      </div>
      <div class="res-grid">
        <div>
          <h3 class="res-title">${escapeHtml(COMMUNITY.title)}</h3>
          <p class="lead">${escapeHtml(COMMUNITY.description)}</p>
          <div class="res-links">
            ${COMMUNITY.links
              .map(
                (l) => `
                <a class="lg lg-frost lg-btn lg-sm" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer" data-cursor="view">
                  <span class="lg-label">${escapeHtml(l.label)}</span>
                </a>`
              )
              .join("")}
          </div>
        </div>
        <dl class="res-specs">
          ${COMMUNITY.specs
            .map(
              (sp) => `
              <div>
                <dt class="label">${escapeHtml(sp.label)}</dt>
                <dd>${escapeHtml(sp.value)}</dd>
              </div>`
            )
            .join("")}
        </dl>
      </div>
    `;
  }

  /* ── Credentials & Milestones ── */
  const credFound = document.getElementById("cred-foundations");
  if (credFound) {
    const f = CREDENTIALS.foundations;
    credFound.innerHTML = `
      <div class="cred-edu-top">
        <span class="chip">${escapeHtml(f.period)}</span>
        <span class="label">FOUNDATIONS</span>
      </div>
      <h3 class="cred-inst">${escapeHtml(f.title)}</h3>
      <p class="cred-degree">${escapeHtml(f.subtitle)}</p>

      <div class="cred-cgpa">
        <div>
          <span class="label">${escapeHtml(f.label)}</span>
          <strong>${escapeHtml(f.metricValue)}<small>${escapeHtml(f.metricSuffix)}</small></strong>
        </div>
        <p>${escapeHtml(f.metricDesc)}</p>
      </div>

      <div class="cred-secondary">
        <span class="label">ADDITIONAL FOCUS</span>
        <div>
          ${f.secondary
            .map(
              (sec) => `
              <div class="cred-sec-item">
                <span class="label">${escapeHtml(sec.period)}</span>
                <strong>${escapeHtml(sec.title)}</strong>
                <span>${escapeHtml(sec.desc)}</span>
              </div>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  const credListCard = document.getElementById("cred-milestones");
  if (credListCard) {
    credListCard.innerHTML = `
      <div class="cred-list-head">
        <span class="label">// KEY MILESTONES &amp; HONORS</span>
        <span class="label">${String(CREDENTIALS.milestones.length).padStart(2, "0")} VERIFIED</span>
      </div>
      <ul class="cred-list focus-list">
        ${CREDENTIALS.milestones
          .map(
            (m) => `
            <li>
              <span class="mono cred-idx">${escapeHtml(m.num)}</span>
              <div>
                <strong>${escapeHtml(m.title)}</strong>
                <span class="cred-issuer">${escapeHtml(m.org)}</span>
              </div>
              <span class="tag sm">${escapeHtml(m.badge)}</span>
            </li>`
          )
          .join("")}
      </ul>
    `;
  }

  /* ── Contact & Socials ── */
  setText("contact-status-badge", PROFILE.availability);
  setText("contact-location-label", PROFILE.location);
  setText("footer-status-text", PROFILE.availability);

  const collabTags = document.getElementById("contact-collab-tags");
  if (collabTags) {
    collabTags.innerHTML = EXPERTISE_MODES.tags
      .map((t) => `<span class="tag sm">${escapeHtml(t)}</span>`)
      .join("");
  }

  const contactLinksEl = document.getElementById("contact-links");
  if (contactLinksEl) {
    contactLinksEl.innerHTML = CONTACT_LINKS.map((link) => {
      const isMail = link.href.startsWith("mailto:");
      return `
        <li>
          <a class="contact-link" href="${escapeHtml(link.href)}" ${isMail ? "" : 'target="_blank" rel="noopener noreferrer"'} data-cursor="view">
            <span class="label">${escapeHtml(link.num)}</span>
            <span class="cl-name">${escapeHtml(link.name)}</span>
            <span class="mono cl-handle">${escapeHtml(link.handle)}</span>
            <span class="cl-arrow" aria-hidden="true">↗</span>
          </a>
        </li>`;
    }).join("");
  }

  const socialHtml = CONTACT_LINKS.filter((c) => c.name !== "Email")
    .map(
      (c) => `
      <a class="lg-pill" href="${escapeHtml(c.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.name)}</a>`
    )
    .join("");

  const mobileSocials = document.getElementById("mobile-socials");
  if (mobileSocials) mobileSocials.innerHTML = socialHtml;

  const footerConnect = document.getElementById("footer-connect-links");
  if (footerConnect) {
    footerConnect.innerHTML = CONTACT_LINKS.map((c) => {
      const isMail = c.href.startsWith("mailto:");
      return `<li><a class="lg-pill" href="${escapeHtml(c.href)}" ${isMail ? "" : 'target="_blank" rel="noopener noreferrer"'}>${escapeHtml(c.name)}</a></li>`;
    }).join("");
  }

  const footerEmail = document.getElementById("footer-email");
  if (footerEmail) {
    footerEmail.href = `mailto:${PROFILE.contacts.email}`;
    footerEmail.textContent = PROFILE.contacts.email;
  }
}

mountPortfolio();
initEffects();
initInteractions(VANSH_DATA);
