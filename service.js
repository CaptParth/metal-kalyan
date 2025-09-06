/*******************************
 * Theme toggle + persistence
 *******************************/
(function () {
  const storageKey = "mk-theme";
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    toggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    toggle.title =
      theme === "light" ? "Switch to dark theme" : "Switch to light theme";
  }

  function getInitialTheme() {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") return saved;
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  }

  const initial = getInitialTheme();
  applyTheme(initial);

  function toggleTheme() {
    const current =
      root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    applyTheme(next);
    localStorage.setItem(storageKey, next);
  }

  toggle.addEventListener("click", toggleTheme);
  toggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleTheme();
    }
  });
})();

/*******************************
 * Service Images and Content Data
 *******************************/
const serviceData = [
  {
    mainImage: "./Assets/IWG.webp",
    cardImage: "./Assets/IWG.webp",
    text: "Strong yet sleek grills that provide safety without blocking your view. A modern solution for homes and offices.",
    title: "Invisible Window Grill",
  },
  {
    mainImage: "./Assets/mbfs.webp",
    cardImage: "./Assets/mbfs.webp",
    text: "Durable metal furniture designed for strength and long life. Stylish and functional for everyday comfort.",
    title: "Metal Bed Frames and Sofa",
  },
  {
    mainImage: "./Assets/rs.jpeg",
    cardImage: "./Assets/rs.jpeg",
    text: "Secure and easy-to-use shutters for shops, garages, and warehouses. Built to protect against theft and harsh weather.",
    title: "Rolling Shutters",
  },
  {
    mainImage: "./Assets/ssms.webp",
    cardImage: "./Assets/ssms.webp",
    text: "Stainless steel and mild steel railings that add safety and style. Perfect for balconies, stairs, and terraces.",
    title: "SS & MS Railing",
  },
  {
    mainImage: "./Assets/bwr.jpeg",
    cardImage: "./Assets/bwr.jpeg",
    text: "Sturdy and decorative railings for boundary walls. Enhances both security and appearance of your property.",
    title: "Boundaray Wall Railing",
  },
  {
    mainImage: "./Assets/cg.webp",
    cardImage: "./Assets/cg.webp",
    text: "Space-saving gates that fold smoothly while ensuring safety. Ideal for entrances, shops, and buildings.",
    title: "Collapsible Gates",
  },
  {
    mainImage: "./Assets/wg.webp",
    cardImage: "./Assets/wg.webp",
    text: "Protective grills for windows that keep your home safe. Designed with durability and neat finishes.",
    title: "Window Grill",
  },
  {
    mainImage: "./Assets/ig.jpeg",
    cardImage: "./Assets/ig.jpeg",
    text: "Heavy-duty iron gates that offer maximum strength and security. Customizable design to suit your space.",
    title: "Iron Gates",
  },
];

let currentServiceIndex = 0;
let progressTimeout;
let isUserInteracting = false;
let sectionInView = false;
let autoProgressActive = false; // Add this flag

const mainImage = document.getElementById("mainImage");
const cardImage = document.getElementById("cardImage");
const cardText = document.getElementById("cardText");
const serviceButtons = document.querySelectorAll(".os-btn");

// Fixed duration constants
const PROGRESS_DURATION = 3000; // 5 seconds for consistent timing
const TRANSITION_DURATION = 300; // 300ms for image transitions
const USER_INTERACTION_DELAY = 3000; // 3 seconds before resuming auto-progress

function updateService(index, smooth = true) {
  if (index === currentServiceIndex && smooth) return; // Prevent unnecessary updates

  const service = serviceData[index];

  if (smooth) {
    // Smooth transition with consistent timing
    gsap.to([mainImage, cardImage, cardText], {
      opacity: 0,
      duration: TRANSITION_DURATION / 1000 / 2, // Half of transition for fade out
      ease: "power2.inOut",
      onComplete: () => {
        mainImage.src = service.mainImage;
        cardImage.src = service.cardImage;
        cardText.textContent = service.text;

        gsap.to([mainImage, cardImage, cardText], {
          opacity: 1,
          duration: TRANSITION_DURATION / 1000 / 2, // Half of transition for fade in
          ease: "power2.inOut",
        });
      },
    });
  } else {
    // Instant update for initialization
    mainImage.src = service.mainImage;
    cardImage.src = service.cardImage;
    cardText.textContent = service.text;
    gsap.set([mainImage, cardImage, cardText], { opacity: 1 });
  }

  // Update button states
  serviceButtons.forEach((btn, i) => {
    btn.classList.toggle("active", i === index);
    btn.classList.remove("loading");
  });

  currentServiceIndex = index;
}
function startAutoProgress() {
  // Prevent multiple instances
  if (autoProgressActive || isUserInteracting || !sectionInView) return;

  autoProgressActive = true;
  const currentBtn = serviceButtons[currentServiceIndex];

  // Add loading state
  currentBtn.classList.add("loading");

  progressTimeout = setTimeout(() => {
    if (autoProgressActive && !isUserInteracting && sectionInView) {
      const nextIndex = (currentServiceIndex + 1) % serviceData.length;
      updateService(nextIndex, true);

      // Reset flag and continue
      autoProgressActive = false;

      // Small delay before starting next cycle
      setTimeout(() => {
        if (!isUserInteracting && sectionInView) {
          startAutoProgress();
        }
      }, 100);
    } else {
      autoProgressActive = false;
    }
  }, PROGRESS_DURATION);
}

function stopAutoProgress() {
  clearTimeout(progressTimeout);
  autoProgressActive = false;
  serviceButtons.forEach((btn) => btn.classList.remove("loading"));
}
function resetAutoProgress() {
  stopAutoProgress();
  if (sectionInView && !isUserInteracting) {
    // Consistent delay before restarting
    setTimeout(() => {
      if (!isUserInteracting && sectionInView) {
        startAutoProgress();
      }
    }, USER_INTERACTION_DELAY);
  }
}

serviceButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    if (index !== currentServiceIndex) {
      isUserInteracting = true;
      stopAutoProgress();
      updateService(index, true);

      // Reset user interaction flag after delay
      setTimeout(() => {
        isUserInteracting = false;
        if (sectionInView) {
          startAutoProgress();
        }
      }, USER_INTERACTION_DELAY);
    }
  });

  btn.addEventListener("mouseenter", () => {
    if (!isUserInteracting && autoProgressActive) {
      stopAutoProgress();
    }
  });

  // Resume on leave (if not user interacting)
  btn.addEventListener("mouseleave", () => {
    if (!isUserInteracting && sectionInView) {
      setTimeout(() => {
        if (!isUserInteracting && sectionInView && !autoProgressActive) {
          startAutoProgress();
        }
      }, 500); // Small delay
    }
  });

  // Keyboard support
  btn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      btn.click();
    }
  });
});

// Enhanced section observer
const servicesSection = document.querySelector(".our-services");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const wasInView = sectionInView;
      sectionInView = entry.isIntersecting && entry.intersectionRatio > 0.3;

      if (sectionInView && !wasInView && !isUserInteracting) {
        // Just came into view - start with a delay
        setTimeout(() => {
          if (sectionInView && !isUserInteracting && !autoProgressActive) {
            startAutoProgress();
          }
        }, 1000); // 1 second delay when section comes into view
      } else if (!sectionInView && wasInView) {
        // Just went out of view - stop immediately
        stopAutoProgress();
      }
    });
  },
  {
    threshold: [0.1, 0.3, 0.7], // Multiple thresholds for better detection
    rootMargin: "-50px 0px -50px 0px", // Some margin to prevent flicker
  }
);

if (servicesSection) {
  sectionObserver.observe(servicesSection);
}

// Initialize with first service
updateService(0, false);

// Enhanced cleanup
window.addEventListener("beforeunload", () => {
  stopAutoProgress();
  if (sectionObserver) sectionObserver.disconnect();
});

// Handle visibility changes (tab switching)
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopAutoProgress();
  } else if (sectionInView && !isUserInteracting) {
    setTimeout(() => {
      if (sectionInView && !isUserInteracting) {
        startAutoProgress();
      }
    }, 1000);
  }
});

/*******************************
 * Mobile menu functionality
 *******************************/
let menuTL;
let storedScrollY = 0;

function lockScroll() {
  storedScrollY = window.scrollY;
  document.body.style.position = "fixed";
  document.body.style.top = `-${storedScrollY}px`;
  document.body.style.width = "100%";
  document.body.style.left = "0"; // Add this
  document.body.style.right = "0"; // Add this
  document.documentElement.style.overflow = "hidden"; // Add this
}

function unlockScroll() {
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.width = "";
  document.body.style.left = ""; // Add this
  document.body.style.right = ""; // Add this
  document.documentElement.style.overflow = ""; // Add this
  window.scrollTo(0, storedScrollY);
}
function closeMobileMenu() {
  if (menuTL && menuTL.progress() > 0 && !menuTL.reversed()) {
    menuTL.reverse();
  }
}

function initMobileMenu() {
  const menuBtn = document.getElementById("menu");
  const menuBar = document.getElementById("menuBar");
  const closeBtn = document.getElementById("closeMenu");

  if (!menuBtn || !menuBar || !closeBtn) return;

  // Initial setup - ensure menu is properly hidden
  gsap.set(menuBar, {
    right: "-100%",
    opacity: 0,
    display: "none",
    pointerEvents: "none",
    transform: "translateX(0)", // Ensure no transform offset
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

  menuBar.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => closeMobileMenu());
  });

  menuTL.eventCallback("onReverseComplete", () => {
    // Ensure proper cleanup
    gsap.set(menuBar, {
      display: "none",
      pointerEvents: "none",
      right: "-100%",
      transform: "translateX(0)",
    });
    unlockScroll();

    // Force reflow to ensure styles are applied
    menuBar.offsetHeight;
  });
}
/*******************************
 * Initialize everything
 *******************************/
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  initMobileMenu();
});

// Scroll progress bar
const progress = document.getElementById("progressBar");
const updateProgress = () => {
  const scrollTop =
    document.documentElement.scrollTop || document.body.scrollTop;
  const docHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const percentage = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progress.style.width = percentage + "%";
};
document.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// GSAP Animations
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".mk-feature-title", {
    scale: 0.5,
    opacity: 0,
    duration: 1,
    scrollTrigger: { trigger: ".mk-feature-strip", scrub:2,start: "top 80%" },
  });
  
  gsap.from(".mk-left" , {
    x:90,
    opacity: 0.5,
    duration: 1,
    scrollTrigger: { trigger: ".mk-feature-strip", scrub:2,start: "top 80%" },
  });
  
  gsap.from(".mk-right", {
    x:-90,
    opacity: 0.5,
    duration: 1,
    scrollTrigger: { trigger: ".mk-feature-strip", scrub:2,start: "top 80%" },
  });
  
  
  gsap.from(".os-heading", {
    x: -50,
    opacity: 0,
    duration: 0.8,
    scrollTrigger: { trigger: ".our-services", start: "top 80%" },
  });
  gsap.from(".os-main-img", {
    scale: 0.9,
    opacity: 0,
    duration: 1,
    scrollTrigger: { trigger: ".os-media", start: "top 80%" },
  });
  gsap.from(".os-card", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    delay: 0.3,
    scrollTrigger: { trigger: ".os-media", start: "top 80%" },
  });
  gsap.from(".svc-cta-band", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    scrollTrigger: { trigger: "#cta", start: "top 85%" },
  });
  gsap.from(".progress-item", {
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    scrollTrigger: { trigger: ".progress-grid", start: "top 80%" },
  });
}

// Smooth scroll for local anchors
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#" || href === "") return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Cleanup on unload
window.addEventListener("beforeunload", () => {
  stopAutoProgress();
  if (sectionObserver) sectionObserver.disconnect();
});
function ensureProperLayout() {
  const menuBar = document.getElementById("menuBar");

  // Reset any potential overflow issues
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.width = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.documentElement.style.overflow = "";

  // Ensure menuBar is properly positioned
  if (menuBar && menuBar.style.display === "none") {
    gsap.set(menuBar, {
      right: "-100%",
      transform: "translateX(0)",
      opacity: 0,
    });
  }
}

// Call this on window resize and orientation change
window.addEventListener("resize", ensureProperLayout);
window.addEventListener("orientationchange", () => {
  setTimeout(ensureProperLayout, 100);
});