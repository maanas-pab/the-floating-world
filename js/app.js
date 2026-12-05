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

