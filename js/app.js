/* =========================================================
   app.js — loader, navigation, scroll reveals, parallax
   ========================================================= */
window.TFW = window.TFW || {};

(function () {
  /* ---------- intro loader ---------- */
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("is-done"), 950);
  });
  /* safety: never trap the page behind the loader */
  setTimeout(() => loader.classList.add("is-done"), 3500);

  /* ---------- boot sections ---------- */
  function boot() {
    Object.keys(TFW.sections).forEach((name) => {
      try {
        TFW.sections[name]();
      } catch (err) {
        console.error(`[TFW] section "${name}" failed:`, err);
      }
    });
    observeReveals();
    observeDraws();
  }

  /* ---------- reveal on scroll ---------- */
  function observeReveals() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });

    document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
    document.querySelectorAll(".room__head").forEach((n) => io.observe(n));
  }

  /* ---------- chart / map draw-in ---------- */
  function observeDraws() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.3 });

    document.querySelectorAll(".chart, .map").forEach((n) => io.observe(n));
  }

  /* ---------- navigation ---------- */
  const nav = document.getElementById("siteNav");
  const toggle = document.getElementById("navToggle");
  const links = document.querySelector(".site-nav__links");
  let lastY = 0;

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("is-visible", y > 260);
    nav.classList.toggle("is-solid", y > 260);
    lastY = y;

    /* hero parallax */
    const bg = document.getElementById("heroBg");
    if (bg && y < window.innerHeight * 1.2) {
      bg.style.transform = `translate3d(0, ${y * 0.28}px, 0)`;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      links.classList.remove("is-open");
      toggle.classList.remove("is-open");
    }
  });

  /* active section highlighting */
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === id));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("section.room").forEach((s) => spy.observe(s));

  /* ---------- go ---------- */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
