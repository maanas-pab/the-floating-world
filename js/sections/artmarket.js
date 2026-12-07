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

  const gross = 200 * 16;
  function showDetail(seg) {
    const mon = Math.round((gross * seg.pct) / 100);
    detail.innerHTML = `
      <b>${seg.label}</b> · <span class="num">${seg.pct}%</span> ≈
      <span class="num">${C.fmt(mon)} mon</span> of the edition's
      <span class="num">${C.fmt(gross)} mon</span> gross take
      <span class="tag tag--note">${D.costCaption}</span>
      <p style="margin-top:10px">${seg.detail}</p>`;
  }
  showDetail(D.cost[0]);

  bar.querySelectorAll(".costbar__seg").forEach((node) => {
    const seg = D.cost.find((s) => s.key === node.dataset.key);
    node.addEventListener("mouseenter", () => showDetail(seg));
    node.addEventListener("focus", () => showDetail(seg));
    node.addEventListener("click", () => {
      bar.querySelectorAll(".costbar__seg").forEach((n) => n.classList.remove("is-on"));
      node.classList.add("is-on");
      showDetail(seg);
    });
  });

  /* ---------- careers ---------- */
  TFW.charts.timelineChart(document.getElementById("artistTimeline"), {
    data: D.artists,
    aria: "Lifespans and active years of ukiyo-e artists"
  });

  /* ---------- facts ---------- */
  document.getElementById("printFacts").innerHTML = D.facts.map((f) => `
    <div class="fact reveal">
      <b>${f.b}</b>
      <p>${f.p}</p>
    </div>`).join("");
};
