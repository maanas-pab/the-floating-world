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

  statsHost.querySelectorAll("[data-count]").forEach((node) => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        C.countUp(node, parseFloat(node.dataset.count), {
          suffix: node.dataset.suffix,
          decimals: parseInt(node.dataset.decimals, 10)
        });
        io.disconnect();
      });
    }, { threshold: 0.6 });
    io.observe(node);
  });

  /* ---------- hero ticker ---------- */
  const ticker = document.getElementById("heroTicker");
  const items = D.ticker.map(([k, v]) => `<span><b>${k}</b>${v}</span>`).join("");
  ticker.innerHTML = items + items; /* duplicated for seamless loop */

  /* ---------- rice price chart ---------- */
  const legend = document.getElementById("riceLegend");
  const defaultNote = "Indicative decadal series of Osaka Dojima market prices, in silver monme per koku of rice. Hover the chart to read a year.";
  legend.innerHTML = `<span>${defaultNote}</span>`;

  C.lineChart(document.getElementById("riceChart"), {
    data: D.rice,
    markers: D.riceMarkers,
    aria: "Rice price per koku, 1610 to 1868",
    onHover: (d) => {
      legend.innerHTML = `<span><strong style="color:#f2ece0">${d.year}</strong> · ${d.price} monme per koku — ${d.note}</span>`;
    },
    onLeave: () => { legend.innerHTML = `<span>${defaultNote}</span>`; }
  });

  /* ---------- currency converter ---------- */
  const conv = document.getElementById("converter");
  conv.innerHTML = `
    <div class="converter__metal" id="convMetal">
      ${D.currency.metals.map((m, i) => `
        <button class="converter__chip ${i === 0 ? "is-on" : ""}" data-metal="${m.id}">
          <i>${m.kanji}</i>${m.name} · ${m.unit}
        </button>`).join("")}
    </div>
    <div class="converter__row">
      <div class="converter__field">
        <label for="convAmount">Amount</label>
        <input id="convAmount" type="number" min="0" step="1" value="1" />
      </div>
      <button class="converter__swap" id="convSwap" title="Swap" aria-label="Swap units">⇄</button>
      <div class="converter__field">
        <label for="convFrom">From → to mon</label>
        <select id="convFrom"></select>
      </div>
    </div>
    <div class="converter__row" style="margin-top:12px; grid-template-columns:1fr">
      <div class="converter__field">
        <label for="convEra">Market rate of the era — copper debasement</label>
        <select id="convEra">
          ${D.currency.eras.map((e, i) => `
            <option value="${i}" ${i === 0 ? "selected" : ""}>${e.label} · 1 ryō = ${e.perRyo.toLocaleString("en-US")} mon</option>`).join("")}
        </select>
      </div>
    </div>
    <div class="converter__out">
      <b id="convResult">—</b>
      <span id="convNote"></span>
      <div class="converter__coins" id="convCoins"></div>
    </div>`;

  const sel = document.getElementById("convFrom");
  const eraSel = document.getElementById("convEra");
  const amount = document.getElementById("convAmount");
  const result = document.getElementById("convResult");
  const note = document.getElementById("convNote");
  const coins = document.getElementById("convCoins");
  let metal = "gold";

  function unitRates() {
    const perRyo = D.currency.eras[parseInt(eraSel.value, 10) || 0].perRyo;
    return {
      "ryō (両)": perRyo,
      "bu (分)": perRyo / 4,
      "shu (朱)": perRyo / 16,
      "monme (匁)": 67,
      "fun (分)": 6.7,
      "rin (厘)": 0.67,
      "mon (文)": 1,
      "kanmon (貫文)": 1000
    };
  }

  function fillUnits() {
    const m = D.currency.metals.find((x) => x.id === metal);
    sel.innerHTML = m.units.map((u) => `<option value="${u}">${u} → mon</option>`).join("");
  }

  function render() {
    const from = sel.value;
    const n = Math.max(0, parseFloat(amount.value) || 0);
    const mon = n * unitRates()[from];

    const era = D.currency.eras[parseInt(eraSel.value, 10) || 0];
    const yen = mon * D.currency.yenPerMon;
    const soba = mon / 16;

    result.textContent = `${C.fmt(mon)} mon`;
    note.innerHTML =
      `at the ${era.label} rate · rough modern yardstick: <b>¥${C.fmt(yen)}</b> · ` +
      `in the market of that year: <b>${soba >= 10 ? C.fmt(soba) : soba.toFixed(1)} bowls of soba</b>`;

    /* animated coin spill */
    const metalClass = metal === "gold" ? "coin--gold" : metal === "silver" ? "coin--silver" : "coin--copper";
    const howMany = Math.min(Math.max(Math.round(Math.cbrt(mon)), 1), 22);
    const denom = mon / howMany;
    coins.innerHTML = Array.from({ length: howMany }, (_, i) =>
      `<span class="coin ${metalClass}" style="animation-delay:${i * 45}ms">${
        denom >= 1000 ? (denom / 1000).toFixed(1) + "k" : Math.max(Math.round(denom), 1)
      }</span>`).join("");
  }

  document.getElementById("convMetal").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-metal]");
    if (!btn) return;
    metal = btn.dataset.metal;
    document.querySelectorAll(".converter__chip").forEach((c) => c.classList.toggle("is-on", c === btn));
    fillUnits();
    render();
  });
  sel.addEventListener("change", render);
  eraSel.addEventListener("change", render);
  amount.addEventListener("input", render);
  document.getElementById("convSwap").addEventListener("click", () => {
    amount.value = Math.max(1, Math.round(parseFloat(result.textContent.replace(/[^\d.]/g, "")) || 1));
    render();
  });
  fillUnits();
  render();

  /* ---------- city population chart ---------- */
  C.barChart(document.getElementById("cityChart"), {
    data: D.cities,
    aria: "Populations of Japan's largest cities around 1700"
  });
};
