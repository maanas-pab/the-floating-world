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

  /* base: city landmass */
  C.el("path", {
    class: "land",
    d: "M 60 60 C 200 30, 420 40, 560 90 C 660 128, 700 220, 690 330 C 682 430, 600 470, 470 480 " +
       "C 330 492, 160 470, 90 400 C 30 340, 20 180, 60 60 Z"
  }, svg);

  /* bay */
  C.el("path", {
    class: "river",
    d: m.coast,
    style: "stroke:#1d3448; stroke-width:26; opacity:.95"
  }, svg);

  /* river */
  const river = C.el("path", { class: "river draw", d: m.river }, svg);
  river.style.setProperty("--len", river.getTotalLength ? river.getTotalLength() : 1200);

  /* castle moat */
  const moat = C.el("path", { class: "moat draw", d: m.moat }, svg);
  moat.style.setProperty("--len", moat.getTotalLength ? moat.getTotalLength() : 1200);

  /* roads from Nihonbashi */
  m.roads.forEach((d) => {
    const road = C.el("path", { class: "road draw", d }, svg);
    road.style.setProperty("--len", road.getTotalLength ? road.getTotalLength() : 600);
    road.style.transitionDelay = "0.5s";
  });

