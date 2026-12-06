/* =========================================================
   sections/economy.js — stats, rice chart, converter, cities
   ========================================================= */
window.TFW = window.TFW || {};

TFW.sections = TFW.sections || {};

TFW.sections.economy = function () {
  const D = TFW.data.economy;
  const C = TFW.charts;

  /* ---------- headline stats ---------- */
  const statsHost = document.getElementById("economyStats");
  statsHost.innerHTML = D.stats.map((s) => `
    <div class="stat reveal">
      <div class="stat__value" data-count="${s.value}" data-suffix="${s.suffix || ""}" data-decimals="${s.decimals || 0}">0</div>
      <div class="stat__label">${s.label}</div>
    </div>`).join("");

