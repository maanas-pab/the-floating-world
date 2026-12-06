/* =========================================================
   sections/artmarket.js — crew, cost breakdown, timeline
   ========================================================= */
window.TFW = window.TFW || {};

TFW.sections = TFW.sections || {};

TFW.sections.artmarket = function () {
  const D = TFW.data.artmarket;
  const C = TFW.charts;

  /* ---------- the four hands ---------- */
  const crew = document.getElementById("crewCards");
  crew.innerHTML = D.crew.map((c) => `
    <article class="crewcard reveal" data-share="${c.share}">
      <div class="crewcard__kanji">${c.kanji}</div>
      <h4>${c.role}</h4>
      <div class="crewcard__jp">${c.jp}</div>
      <p>${c.text}</p>
      <div class="crewcard__pay">${c.pay}</div>
    </article>`).join("");

  /* ---------- cost breakdown ---------- */
  const bar = document.getElementById("costBar");
  const detail = document.getElementById("costDetail");

  bar.innerHTML = D.cost.map((seg, i) => `
    <div class="costbar__seg" data-key="${seg.key}"
         style="flex-grow:${seg.pct}; background:${seg.color}; transition-delay:${i * 70}ms"
         tabindex="0" role="button" aria-label="${seg.label}">
      <span>${seg.pct}%</span>
    </div>`).join("");

