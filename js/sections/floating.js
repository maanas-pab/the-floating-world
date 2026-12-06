/* =========================================================
   sections/floating.js — interactive map of Edo + night economy
   ========================================================= */
window.TFW = window.TFW || {};

TFW.sections = TFW.sections || {};

TFW.sections.floating = function () {
  const D = TFW.data.floating;
  const C = TFW.charts;

  /* ---------- build the map ---------- */
  const host = document.getElementById("edoMap");
  const m = D.map;
  const svg = C.el("svg", {
    viewBox: m.viewBox,
    role: "img",
    "aria-label": "Simplified map of Edo with points of interest"
  }, host);

