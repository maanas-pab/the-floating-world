/* =========================================================
   sections/calculator.js — wage, basket, price board
   ========================================================= */
window.TFW = window.TFW || {};

TFW.sections = TFW.sections || {};

TFW.sections.calculator = function () {
  const D = TFW.data.costofliving;
  const C = TFW.charts;

  const state = {
    job: D.defaults.job,
    days: D.defaults.days,
    qty: Object.assign({}, D.defaults.qty)
  };

  /* ---------- build panels ---------- */
  const host = document.getElementById("calculator");
  host.innerHTML = `
    <div class="calculator__panel reveal">
      <h3>Choose a trade</h3>
      <div class="joblist" id="jobList">
        ${D.jobs.map((j) => `
          <button class="job ${j.id === state.job ? "is-on" : ""}" data-job="${j.id}">
            <span>${j.name}<small>${j.jp} · ${j.range}</small></span>
            <span class="num">${C.fmt(j.wage)}</span>
          </button>`).join("")}
      </div>
      <div class="slider">
        <div class="slider__label">
          <span>Working days / month</span><b id="daysOut">${state.days}</b>
        </div>
        <input type="range" id="daysRange" min="4" max="30" value="${state.days}" />
      </div>
      <p class="budget__hint" id="jobNote" style="margin-top:16px"></p>
    </div>

    <div class="budget reveal" id="budgetPanel">
      <div class="budget__top">
        <div class="budget__verdict">
          <b id="verdictValue" class="ok">—</b>
          <span id="verdictLabel">monthly balance</span>
        </div>
        <div class="budget__verdict" style="text-align:right">
          <b id="incomeValue">—</b>
          <span id="incomeLabel">income / month</span>
        </div>
      </div>
      <div class="budget__meter">
        <div class="budget__fill" id="budgetFill"></div>
        <div class="budget__marker" id="budgetMarker"></div>
      </div>
      <div class="budget__items" id="budgetItems"></div>
      <p class="budget__hint" id="basketHint"></p>
    </div>`;

  /* ---------- price board ---------- */
  const grid = document.getElementById("priceGrid");
  grid.innerHTML = D.goods.map((g) => `
    <button class="pricecard reveal" data-good="${g.id}" title="${g.note}">
      <span class="pricecard__era">${g.era}</span>
      <div class="pricecard__icon">${g.icon}</div>
      <div class="pricecard__name">${g.name}</div>
      <div class="pricecard__mon">${g.mon} mon</div>
      <div class="pricecard__yen">≈ ¥${C.fmt(g.mon * 25)}</div>
    </button>`).join("") + `
    <button class="pricecard reveal" data-good="nagaya" title="${D.rent.nagaya.note}">
      <span class="pricecard__era">per month</span>
      <div class="pricecard__icon">🏠</div>
      <div class="pricecard__name">${D.rent.nagaya.name}</div>
      <div class="pricecard__mon">${D.rent.nagaya.mon} mon</div>
      <div class="pricecard__yen">≈ ¥${C.fmt(D.rent.nagaya.mon * 25)}</div>
    </button>`;

  /* ---------- helpers ---------- */
  function currentJob() {
    return D.jobs.find((j) => j.id === state.job);
  }

  function income() {
    const j = currentJob();
    return j.period === "day" ? j.wage * state.days : j.wage;
  }

  function basketRows() {
    const rows = [];
    D.goods.forEach((g) => {
      const q = state.qty[g.id] || 0;
      if (q > 0) rows.push({ id: g.id, icon: g.icon, name: g.name, mon: g.mon, qty: q });
    });
    const nq = state.qty.nagaya || 0;
    if (nq > 0) {
      rows.push({
        id: "nagaya", icon: "🏠", name: D.rent.nagaya.name,
        mon: D.rent.nagaya.mon, qty: nq
      });
    }
    return rows;
  }

  function total(rows) {
    return rows.reduce((sum, r) => sum + r.mon * r.qty, 0);
  }

  /* ---------- render ---------- */
  function render() {
    const j = currentJob();
    const inc = income();
    const rows = basketRows();
    const cost = total(rows);
    const bal = inc - cost;
    const denom = Math.max(cost, inc, 1);

    /* verdict */
    const v = document.getElementById("verdictValue");
    const vl = document.getElementById("verdictLabel");
    if (bal >= 0) {
      v.className = "ok";
      v.textContent = `+${C.fmt(bal)} mon`;
      vl.textContent = `left after basics — ${(inc ? Math.round((bal / inc) * 100) : 0)}% of income for everything else`;
    } else {
      v.className = "over";
      v.textContent = `${C.fmt(bal)} mon`;
      vl.textContent = "shortfall — this basket does not fit this trade";
    }
    document.getElementById("incomeValue").textContent = `${C.fmt(inc)} mon`;
    document.getElementById("incomeLabel").textContent =
      j.period === "day"
        ? `${j.name} · ${C.fmt(j.wage)} × ${state.days} days`
        : `${j.name} · net cash / month`;

    /* meter */
    const fill = document.getElementById("budgetFill");
    const marker = document.getElementById("budgetMarker");
    const fillPct = Math.min((cost / denom) * 100, 100);
    fill.style.width = fillPct + "%";
    fill.classList.toggle("over", bal < 0);
    marker.style.left = Math.min((inc / denom) * 100, 100) + "%";

    /* rows */
    const items = document.getElementById("budgetItems");
    if (!rows.length) {
      items.innerHTML = `<p class="budget__hint">Your basket is empty — add items from the price board below.</p>`;
    } else {
      items.innerHTML = rows.map((r) => `
        <div class="budget__item">
          <i>${r.icon}</i>
          <span>${r.name}</span>
          <span class="qty">× ${r.qty} × ${r.mon} mon</span>
          <span class="cost">${C.fmt(r.mon * r.qty)} mon</span>
          <button data-remove="${r.id}" aria-label="Remove ${r.name}">✕</button>
        </div>`).join("");
    }

    const dayRef = D.jobs[0].wage;
    document.getElementById("basketHint").innerHTML =
      `Basket total: <b style="color:#c2a14b">${C.fmt(cost)} mon / month</b> · ` +
      `that's <b style="color:#c2a14b">${(cost / dayRef).toFixed(1)}×</b> a labourer's single day of work ` +
      `(<span style="color:#c8402f">${dayRef} mon</span>).`;

    /* price card pin state */
    grid.querySelectorAll(".pricecard").forEach((card) => {
      card.classList.toggle("is-pinned", (state.qty[card.dataset.good] || 0) > 0);
    });

    /* job note */
    document.getElementById("jobNote").textContent = j.note;
  }

  /* ---------- events ---------- */
  document.getElementById("jobList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-job]");
    if (!btn) return;
    state.job = btn.dataset.job;
    document.querySelectorAll(".job").forEach((b) => b.classList.toggle("is-on", b === btn));
    render();
  });

  const range = document.getElementById("daysRange");
  function paintRange() {
    const pct = ((range.value - range.min) / (range.max - range.min)) * 100;
    range.style.setProperty("--p", pct + "%");
    document.getElementById("daysOut").textContent = range.value;
  }
  range.addEventListener("input", () => {
    state.days = parseInt(range.value, 10);
    paintRange();
    render();
  });
  paintRange();

  grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-good]");
    if (!card) return;
    const id = card.dataset.good;
    state.qty[id] = (state.qty[id] || 0) + 1;
    render();
    document.getElementById("budgetPanel").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.getElementById("budgetItems").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove]");
    if (!btn) return;
    state.qty[btn.dataset.remove] = 0;
    render();
  });

  render();
};
