/* =========================================================
   charts.js — tiny dependency-free SVG chart engine
   ========================================================= */
window.TFW = window.TFW || {};

(function () {
  const NS = "http://www.w3.org/2000/svg";

  function el(name, attrs, parent) {
    const node = document.createElementNS(NS, name);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  function fmt(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  /* -------------------------------------------------------
     Animated line chart (rice prices)
     ------------------------------------------------------- */
  function lineChart(host, opts) {
    const data = opts.data;
    const W = 760, H = 320;
    const pad = { t: 30, r: 18, b: 38, l: 52 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;

    const xs = data.map((d) => d.year);
    const ys = data.map((d) => d.price);
    const x0 = Math.min(...xs), x1 = Math.max(...xs);
    const y1 = Math.max(...ys) * 1.12;

    const X = (v) => pad.l + ((v - x0) / (x1 - x0)) * iw;
    const Y = (v) => pad.t + ih - (v / y1) * ih;

    host.innerHTML = "";
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": opts.aria || "chart" }, host);

    const defs = el("defs", {}, svg);
    const grad = el("linearGradient", { id: "riceGrad", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el("stop", { offset: "0%", "stop-color": "#c8402f", "stop-opacity": 0.42 }, grad);
    el("stop", { offset: "100%", "stop-color": "#c8402f", "stop-opacity": 0.02 }, grad);

