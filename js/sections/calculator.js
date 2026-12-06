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

