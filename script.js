if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
} else {
  console.warn(
    "GSAP or ScrollTrigger not found. Make sure the CDN scripts are loaded before script.js"
  );
}

// Utility shortcuts
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// Debounce helper
const debounce = (fn, wait = 150) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(null, args), wait);
  };
};

// Footer Year
function setFooterYear() {
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// Dynamic script loader
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

// ---------- THEME HANDLING (robust) ----------
function injectThemeStyles() {
  if ($("#theme-style-overrides")) return;
  const style = document.createElement("style");
  style.id = "theme-style-overrides";
  style.textContent = `
    :root[data-theme="light"]{
      /* duplicates kept minimal - main variables already defined in CSS file */
    }
    #themeToggle{
      position: fixed;
      right: 24px;
      bottom: 24px;
      width: 52px;
      height: 52px;
      border: none;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: var(--bg-soft);
      color: var(--text);
      box-shadow: 0 10px 30px rgba(0,0,0,.12), inset 0 0 0 1px rgba(255,255,255,.03);
      cursor: pointer;
      z-index: 99999;
      transition: transform .2s ease, box-shadow .2s ease, background .2s ease, color .2s ease;
      backdrop-filter: blur(6px);
    }
    #themeToggle:hover{ transform: translateY(-3px); }
    #themeToggle i{ font-size: 22px; line-height: 1; }
  `;
  document.head.appendChild(style);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("mk-theme", theme);
  const icon = $("#themeToggle i");
  if (icon) {
    // When in light mode show moon (to switch to dark), in dark mode show sun (to switch to light)
    icon.className = theme === "light" ? "ri-moon-line" : "ri-sun-line";
  }
}

function initTheme() {
  injectThemeStyles();
  let btn = $("#themeToggle");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "themeToggle";
    btn.setAttribute("aria-label", "Toggle color theme");
    btn.innerHTML = `<i class="ri-sun-line" aria-hidden="true"></i>`;
    document.body.appendChild(btn);
  }

  const saved = localStorage.getItem("mk-theme");
  const prefersLight =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(saved || (prefersLight ? "light" : "dark"));

  btn.addEventListener("click", () => {
    const current =
      document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
    // small visual refresh to let variable transitions run
    document.body.style.transition = "background .25s ease, color .25s ease";
  });
}

function initTextAnimation() {
  const textElement = document.querySelector("#ta");
  if (!textElement) return;

  // Split text into spans
  let clutter = "";
  textElement.textContent.split("").forEach(function (char) {
    clutter += `<span style="color: var(--muted)">${char}</span>`;
  });
  textElement.innerHTML = clutter;

  // Animate the spans on scroll
  gsap.to("#ta span", {
    scrollTrigger: {
      trigger: "#ta",
      start: "top 80%",
      end: "bottom 60%",
      scrub: 2,
      toggleActions: "play none none reverse",
    },
    stagger: 0.02,
    color: "var(--text)",
    ease: "none",
  });
}
function initTextAnimation1() {
  const textElement = document.querySelector("#tl");
  if (!textElement) return;

  // Split text into spans
  let clutter = "";
  textElement.textContent.split("").forEach(function (char) {
    clutter += `<span style="color: var(--muted)">${char}</span>`;
  });
  textElement.innerHTML = clutter;

  // Animate the spans on scroll
  gsap.to("#tl span", {
    scrollTrigger: {
      trigger: "#tl",
      start: "top 80%",
      end: "bottom 60%",
      scrub: 2,
      toggleActions: "play none none reverse",
    },
    stagger: 0.02,
    color: "var(--text)",
    ease: "none",
  });
}
function initTextAnimation2() {
  const textElement = document.querySelector("#tr");
  if (!textElement) return;

  // Split text into spans
  let clutter = "";
  textElement.textContent.split("").forEach(function (char) {
    clutter += `<span style="color: var(--muted)">${char}</span>`;
  });
  textElement.innerHTML = clutter;

  // Animate the spans on scroll
  gsap.to("#tr span", {
    scrollTrigger: {
      trigger: "#tr",
      start: "top 80%",
      end: "bottom 60%",
      scrub: 2,
      toggleActions: "play none none reverse",
    },
    stagger: 0.02,
    color: "var(--text)",
    ease: "none",
  });
}
// ---------- LOADER (GSAP) ----------
let loaderEl, loaderTL;
function createLoader() {
  // inject loader markup
  loaderEl = document.createElement("div");
  loaderEl.id = "mk-loader";
  loaderEl.style.cssText = `
    position:fixed; inset:0; z-index:999999; display:grid; place-items:center;
    background: linear-gradient(180deg, var(--bg), var(--bg-soft));
    color:var(--text);`;
  loaderEl.innerHTML = `
    <div style="text-align:center; max-width:380px; width:90%;">
      <div style="font-weight:900; font-size:28px; margin-bottom:14px;">METAL<span style="color:var(--accent)">KRAFT</span></div>
      <div id="mk-loader-bar" style="height:8px; background: rgba(255,255,255,0.06); border-radius:999px; overflow:hidden;">
        <div id="mk-loader-progress" style="width:6%; height:100%; background:linear-gradient(90deg,var(--accent),var(--accent-soft));"></div>
      </div>
      <div style="margin-top:16px; color:var(--muted); font-size:0.95rem;">Crafting the site...</div>
    </div>
  `;
  document.body.appendChild(loaderEl);

  // build gsap timeline
  loaderTL = gsap.timeline({ paused: true });
  loaderTL
    .to("#mk-loader-progress", {
      width: "80%",
      duration: 1.2,
      ease: "power2.out",
    })
    .to("#mk-loader-progress", {
      width: "98%",
      duration: 0.8,
      ease: "power1.out",
    })
    .to(
      loaderEl,
      {
        opacity: 0,
        duration: 0.6,
        pointerEvents: "none",
        onComplete: () => {
          if (loaderEl && loaderEl.parentNode)
            loaderEl.parentNode.removeChild(loaderEl);
        },
      },
      "+=0.2"
    );
  loaderTL.play();
}

// we also finish loader on full load
function finishLoaderNow() {
  if (!loaderTL) return;
  loaderTL.progress(1);
}

// ---------- Lenis (smooth scroll) ----------
let lenis = null;
async function initLenis() {
  if (window.Lenis) {
    startLenis();
    return;
  }
  try {
    await loadScript(
      "https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.35/dist/lenis.min.js"
    );
    startLenis();
  } catch (e) {
    console.warn("Lenis failed to load. Falling back to native scroll.", e);
    document.documentElement.style.scrollBehavior = "smooth";
  }
}
function startLenis() {
  lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    smoothTouch: false,
    wheelMultiplier: 1.2,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  const header = $(".site-header");
  const headerH = () => (header ? header.offsetHeight : 0);

  // anchor links scroll handling
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeMobileMenu(); // close if mobile open
      if (lenis) {
        lenis.scrollTo(target, { offset: -headerH(), duration: 1.1 });
      } else {
        const y =
          target.getBoundingClientRect().top + window.scrollY - headerH();
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    });
  });
}

// ---------- Mobile menu (improved) ----------
let menuTL;
let storedScrollY = 0;
function lockScroll() {
  storedScrollY = window.scrollY;
  document.body.style.position = "fixed";
  document.body.style.top = `-${storedScrollY}px`;
  document.body.style.width = "100%";
  if (lenis) lenis.stop();
}
function unlockScroll() {
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.width = "";
  window.scrollTo(0, storedScrollY);
  if (lenis) lenis.start();
}
function closeMobileMenu() {
  if (menuTL && menuTL.progress() > 0 && !menuTL.reversed()) {
    menuTL.reverse();
  }
}
function initMobileMenu() {
  const menuBtn = $("#menu");
  const menuBar = $("#menuBar");
  const closeBtn = $("#closeMenu");
  if (!menuBtn || !menuBar || !closeBtn) return;

  gsap.set(menuBar, {
    right: "-100%",
    opacity: 0,
    display: "none",
    pointerEvents: "none",
  });
  gsap.set(menuBar.querySelectorAll("a"), { opacity: 0, x: 30 });

  menuTL = gsap
    .timeline({ paused: true, defaults: { ease: "power3.out" } })
    .set(menuBar, { display: "flex", pointerEvents: "auto" })
    .to(menuBar, { right: 0, opacity: 1, duration: 0.5 })
    .to(
      menuBar.querySelectorAll("a"),
      { opacity: 1, x: 0, duration: 0.4, stagger: 0.08 },
      "-=0.25"
    );

  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    lockScroll();
    menuTL.play();
  });
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeMobileMenu();
  });
  menuBar.addEventListener("click", (e) => {
    if (e.target === menuBar) closeMobileMenu();
  });
  $$("#menuBar a").forEach((a) => {
    a.addEventListener("click", () => closeMobileMenu());
  });

  menuTL.eventCallback("onReverseComplete", () => {
    gsap.set(menuBar, { display: "none", pointerEvents: "none" });
    unlockScroll();
  });
}

// ---------- Parallax & other subtle animations ----------
function initParallax() {
  const headline = $("#page2 .headline");
  if (headline) {
    gsap.fromTo(
      headline,
      { scale: 0.85, opacity: 0.6 },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#page2 .top-section",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }
}

function initEntranceAnimations() {
  // header slide in
  gsap.timeline().from("header.site-header", {
    y: -40,
    opacity: 0,
    duration: 0.8,
  });

  // nav links (desktop)
  gsap.timeline().from("nav.main-nav a", {
    duration: 0.6,
  });
  // hero contents
  gsap.timeline().from(".hero-title", {
    y: 20,
    opacity: 0,
    duration: 0.9,
    delay: 0.2,
  });
  gsap.timeline().from(".hero-subtitle", {
    y: 10,
    opacity: 0,
    duration: 0.7,
    delay: 0.35,
  });

  // stagger work cards
  gsap.from("#page4 .work-card", {
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".work-cards",
      start: "top 85%",
    },
  });

  // Animate tags separately after cards appear
  gsap.from("#page4 .tech-tag", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".work-cards",
      start: "top 80%",
    },
  });
  // testimonials fade

  // subtle footer reveal
  gsap.from("footer", {
    opacity: 0,
    duration: 0.8,
    scrollTrigger: { trigger: "footer", start: "top 95%" },
  });

  // small hover-lift on cards already exists in CSS
}
document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const section = document.querySelector("#page3");
  const wrapper = section.querySelector(".services-wrapper");

  function getScrollDistance() {
    const totalCards = wrapper.children.length;
    const cardWidth = wrapper.children[0].offsetWidth;
    const gap = parseInt(getComputedStyle(wrapper).gap) || 0;
    return (totalCards - 3.1) * (cardWidth + gap);
  }

  ScrollTrigger.batch(".service-card", {
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { autoAlpha: 0, y: 50, scale: 0.9 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
        }
      ),
    once: true,
  });

  gsap.fromTo(
    wrapper,
    { x: 0 },
    {
      x: () => -getScrollDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        start: "top top",
        end: () => "+=" + getScrollDistance(),
        invalidateOnRefresh: true,
        snap: {
          snapTo: 1 / (wrapper.children.length - 1),
          duration: 0.4,
          ease: "power1.inOut",
        },
      },
    }
  );
});
// ---------- Scroll Progress Bar ----------
function initProgress() {
  const bar = $("#progressBar");
  function onScroll() {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    bar.style.width = (scrolled * 100).toFixed(2) + "%";
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}
document.querySelectorAll("#page4 .work-card").forEach((card) => {
  const bg = card.getAttribute("data-bg");
  if (bg) card.style.backgroundImage = `url(${bg})`;
});

document.addEventListener("DOMContentLoaded", async () => {
  setFooterYear();
  createLoader();
  initProgress();
  initTheme();
  initMobileMenu();
  await initLenis();
  initParallax();
  initTextAnimation();
  initTextAnimation1();
  initTextAnimation2();
  setTimeout(() => ScrollTrigger.refresh(), 120);
  initEntranceAnimations();
});

// When everything is truly loaded (images/fonts/etc), finish the loader
window.addEventListener("load", () => {
  finishLoaderNow();
  // small extra: ensure ScrollTrigger/lenis refreshed after load
  setTimeout(() => ScrollTrigger.refresh(), 80);
});
gsap.to(".image-placeholder img", {
  scale: 1.1,
  rotate: "20deg",
  scrollTrigger: {
    trigger: ".image-placeholder",
    start: "top 80%",
    end: "top 60%",
    scrub: true,
  },
});