const REDUCED_MOTION = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const FINE_POINTER = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let revealObserver = null;

export function sweepReveals() {
  const reveals = document.querySelectorAll(".reveal");
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const reduced = REDUCED_MOTION();

  reveals.forEach((el) => {
    if (el.classList.contains("is-in")) return;
    if (reduced) {
      el.classList.add("is-in");
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.98) {
      el.classList.add("is-in");
      if (revealObserver) revealObserver.unobserve(el);
    }
  });
}

function initReveals() {
  const reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;

  if (REDUCED_MOTION() || typeof IntersectionObserver === "undefined") {
    reveals.forEach((el) => el.classList.add("is-in"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
  );

  reveals.forEach((el) => revealObserver.observe(el));
  sweepReveals();
  window.addEventListener("hashchange", () => {
    requestAnimationFrame(sweepReveals);
  });
}

function initScrollProgressAndParallax() {
  const root = document.documentElement;
  const heroPortrait = document.querySelector(".hero-portrait-out");
  const heroAmbient = document.querySelector(".hero-ambient");
  const canParallax = () => FINE_POINTER() && !REDUCED_MOTION();

  let targetMx = 0;
  let targetMy = 0;
  let curMx = 0;
  let curMy = 0;
  let rafId = 0;

  const updateScroll = () => {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    root.style.setProperty("--scroll-p", p.toFixed(4));

    if (heroPortrait && !REDUCED_MOTION()) {
      const heroShift = Math.min(90, window.scrollY * 0.14);
      heroPortrait.style.setProperty("--py-out", `${heroShift.toFixed(1)}px`);
    }
    sweepReveals();
  };

  const tickParallax = () => {
    curMx += (targetMx - curMx) * 0.1;
    curMy += (targetMy - curMy) * 0.1;

    if (heroPortrait && canParallax()) {
      heroPortrait.style.setProperty("--px-out", `${(curMx * 14).toFixed(2)}px`);
    }
    if (heroAmbient && canParallax()) {
      heroAmbient.style.setProperty("--hx", `${(curMx * -24).toFixed(2)}px`);
      heroAmbient.style.setProperty("--hy", `${(curMy * -18).toFixed(2)}px`);
    }

    if (Math.abs(targetMx - curMx) > 0.002 || Math.abs(targetMy - curMy) > 0.002) {
      rafId = requestAnimationFrame(tickParallax);
    } else {
      rafId = 0;
    }
  };

  window.addEventListener(
    "pointermove",
    (e) => {
      if (!canParallax()) return;
      targetMx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetMy = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(tickParallax);
    },
    { passive: true }
  );

  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll, { passive: true });
  updateScroll();
}

function initSpotlights() {
  if (!FINE_POINTER()) return;
  document.addEventListener(
    "pointermove",
    (e) => {
      const target = e.target instanceof Element ? e.target.closest(".spot, .lg-btn") : null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      target.style.setProperty("--mx", `${x.toFixed(1)}%`);
      target.style.setProperty("--my", `${y.toFixed(1)}%`);
    },
    { passive: true }
  );
}

function initMagnetic() {
  if (!FINE_POINTER() || REDUCED_MOTION()) return;
  const items = document.querySelectorAll(".magnetic");
  items.forEach((el) => {
    el.addEventListener(
      "pointermove",
      (e) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        el.style.setProperty("--mag-x", `${dx.toFixed(2)}px`);
        el.style.setProperty("--mag-y", `${dy.toFixed(2)}px`);
      },
      { passive: true }
    );
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--mag-x", "0px");
      el.style.setProperty("--mag-y", "0px");
    });
  });
}

function initCursor() {
  const cursor = document.querySelector(".cursor");
  if (!cursor) return;
  if (!FINE_POINTER() || REDUCED_MOTION()) {
    cursor.hidden = true;
    return;
  }

  const labelEl = cursor.querySelector(".cursor-label");
  document.documentElement.classList.add("has-cursor");

  let tx = -100;
  let ty = -100;
  let cx = -100;
  let cy = -100;
  let raf = 0;

  const setState = (state, text = "") => {
    cursor.dataset.state = state;
    if (labelEl) labelEl.textContent = text;
  };

  const detectState = (target) => {
    if (!(target instanceof Element)) return ["default", ""];
    if (target.closest("input:not([type='checkbox']):not([type='radio']):not([type='submit']), textarea")) {
      return ["text", ""];
    }
    const copyEl = target.closest("[data-cursor='copy']");
    if (copyEl) return ["copy", "COPY"];
    const viewEl = target.closest("[data-cursor='view'], .proj-card a[target='_blank']");
    if (viewEl) return ["view", "OPEN ↗"];
    const linkEl = target.closest("a[href], button:not(:disabled), [role='button'], [role='tab'], .consent");
    if (linkEl) return ["link", ""];
    const dragEl = target.closest("[data-drag]");
    if (dragEl) return ["drag", "← DRAG →"];
    return ["default", ""];
  };

  const loop = () => {
    cx += (tx - cx) * 0.24;
    cy += (ty - cy) * 0.24;
    cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
      raf = requestAnimationFrame(loop);
    } else {
      raf = 0;
    }
  };

  window.addEventListener(
    "pointermove",
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!cursor.classList.contains("is-on")) {
        cx = tx;
        cy = ty;
        cursor.classList.add("is-on");
      }
      const [state, label] = detectState(e.target);
      setState(state, label);
      if (!raf) raf = requestAnimationFrame(loop);
    },
    { passive: true }
  );

  window.addEventListener("pointerdown", () => {
    cursor.dataset.press = "1";
  });
  window.addEventListener("pointerup", () => {
    delete cursor.dataset.press;
  });
  document.addEventListener("mouseleave", () => {
    cursor.classList.remove("is-on");
  });
}

export function showToast(message, durationMs = 2800) {
  const wrap = document.querySelector(".toast-wrap");
  if (!wrap) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = message;
  wrap.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("is-visible");
  });

  window.setTimeout(() => {
    toast.classList.remove("is-visible");
    window.setTimeout(() => {
      toast.remove();
    }, 320);
  }, durationMs);
}

export function initEffects() {
  initReveals();
  initScrollProgressAndParallax();
  initSpotlights();
  initMagnetic();
  initCursor();
}
