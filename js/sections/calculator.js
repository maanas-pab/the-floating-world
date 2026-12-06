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
