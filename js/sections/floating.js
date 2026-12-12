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

  /* Yoshiwara district block */
  C.el("rect", { class: "district", x: 478, y: 78, width: 74, height: 54, rx: 4 }, svg);

  /* water labels */
  const bayLabel = C.el("text", { class: "label-sm", x: 250, y: 528 }, svg);
  bayLabel.textContent = "TŌKYŌ BAY ·東京湾";
  const riverLabel = C.el("text", { class: "label-sm", x: 648, y: 400, transform: "rotate(78 648 400)" }, svg);
  riverLabel.textContent = "SUMIDA RIVER";

  /* points of interest */
  const card = document.getElementById("mapCard");

  function select(poi) {
    svg.querySelectorAll(".poi").forEach((n) => n.classList.toggle("is-on", n.dataset.id === poi.id));
    card.classList.remove("mapcard__anim");
    void card.offsetWidth; /* restart animation */
    card.classList.add("mapcard__anim");
    card.innerHTML = `
      <div class="mapcard__jp">${poi.jp}</div>
      <h3>${poi.title}</h3>
      <p>${poi.text}</p>
      <div class="mapcard__econ">${poi.econ}</div>`;
  }

  m.pois.forEach((poi, i) => {
    const g = C.el("g", { class: "poi", "data-id": poi.id, tabindex: "0", role: "button", "aria-label": poi.title }, svg);
    g.style.opacity = 0;
    g.style.transition = `opacity .5s ${600 + i * 90}ms`;

    C.el("circle", { class: "ring", cx: poi.x, cy: poi.y, r: 9 }, g);
    C.el("circle", { class: "core", cx: poi.x, cy: poi.y, r: 6.5 }, g);

    const anchor = poi.lp || "start";
    const tx = poi.x + (poi.dx !== undefined ? poi.dx : 12);
    const ty = poi.y + (poi.dy !== undefined ? poi.dy : 4);
    const label = C.el("text", { x: tx, y: ty, "text-anchor": anchor }, g);
    label.textContent = poi.label;

    const pick = () => select(poi);
    g.addEventListener("click", pick);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
  });

  /* reveal -> show markers */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      svg.querySelectorAll(".poi").forEach((n) => { n.style.opacity = 1; });
      io.disconnect();
    });
  }, { threshold: 0.25 });
  io.observe(host);

  select(m.pois[1]); /* Nihonbashi first */

  /* ---------- night economy ---------- */
  C.hbarChart(document.getElementById("nightChart"), {
    data: D.night,
    aria: "Typical evening costs in mon"
  });

  /* ---------- tidbits ---------- */
  document.getElementById("tidbits").innerHTML = D.tidbits.map((t) => `
    <li>
      <i>${t.icon}</i>
      <span><b>${t.b}</b> ${t.p}</span>
    </li>`).join("");
};
