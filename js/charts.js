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

