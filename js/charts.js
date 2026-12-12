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

    /* grid + y labels */
    const grid = el("g", { class: "chart__grid" }, svg);
    const axis = el("g", { class: "chart__axis" }, svg);
    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const v = (y1 / ticks) * i;
      el("line", { x1: pad.l, x2: W - pad.r, y1: Y(v), y2: Y(v) }, grid);
      const t = el("text", { x: pad.l - 10, y: Y(v) + 4, "text-anchor": "end" }, axis);
      t.textContent = fmt(v);
    }
    /* x labels */
    let lastLabelX = -Infinity;
    data.forEach((d, i) => {
      const show = (i % 3 === 0 || i === data.length - 1) && X(d.year) - lastLabelX > 54;
      if (!show) return;
      lastLabelX = X(d.year);
      const t = el("text", { x: X(d.year), y: H - pad.b + 22, "text-anchor": "middle" }, axis);
      t.textContent = d.year;
    });

    /* event markers */
    const markers = el("g", { class: "chart__marker" }, svg);
    (opts.markers || []).forEach((m) => {
      el("line", { x1: X(m.year), x2: X(m.year), y1: pad.t, y2: H - pad.b }, markers);
      el("circle", { cx: X(m.year), cy: pad.t - 6, r: 3.5 }, markers);
      const label = el("text", { x: X(m.year), y: pad.t - 14, "text-anchor": "middle" }, markers);
      label.textContent = m.label;
    });

    /* area + line */
    let path = `M ${X(xs[0])} ${Y(ys[0])}`;
    for (let i = 1; i < data.length; i++) {
      const px = X(xs[i - 1]), py = Y(ys[i - 1]);
      const cx = X(xs[i]), cy = Y(ys[i]);
      const mx = (px + cx) / 2;
      path += ` C ${mx} ${py}, ${mx} ${cy}, ${cx} ${cy}`;
    }
    const area = el("path", {
      class: "chart__area",
      d: `${path} L ${X(xs[xs.length - 1])} ${Y(0)} L ${X(xs[0])} ${Y(0)} Z`
    }, svg);
    const line = el("path", { class: "chart__line", d: path }, svg);
    const len = line.getTotalLength ? line.getTotalLength() : 2000;
    line.style.setProperty("--len", len);

    /* dots */
    const dots = el("g", {}, svg);
    data.forEach((d) => {
      el("circle", { class: "chart__dot", cx: X(d.year), cy: Y(d.price), r: 4 }, dots);
    });

    /* hover cursor */
    const cursor = el("line", { class: "chart__cursor", x1: 0, x2: 0, y1: pad.t, y2: H - pad.b }, svg);
    const readBg = el("rect", {
      x: 0, y: pad.t - 4, width: 168, height: 24, rx: 3,
      fill: "#16130f", stroke: "rgba(242,236,224,0.25)", opacity: 0
    }, svg);
    const readout = el("text", { class: "chart__readout", x: 0, y: pad.t + 13, opacity: 0 }, svg);

    function move(evt) {
      const rect = svg.getBoundingClientRect();
      const px = ((evt.touches ? evt.touches[0].clientX : evt.clientX) - rect.left) / rect.width * W;
      if (px < pad.l || px > W - pad.r) return;
      const year = x0 + ((px - pad.l) / iw) * (x1 - x0);
      let best = data[0];
      data.forEach((d) => { if (Math.abs(d.year - year) < Math.abs(best.year - year)) best = d; });

      const bx = X(best.year);
      cursor.setAttribute("x1", bx);
      cursor.setAttribute("x2", bx);
      cursor.style.opacity = 1;

      const label = `${best.year} · ${best.price} monme / koku`;
      const tw = label.length * 7.2 + 18;
      const rx = Math.min(Math.max(bx - tw / 2, pad.l), W - pad.r - tw);
      readBg.setAttribute("x", rx);
      readBg.setAttribute("width", tw);
      readBg.setAttribute("opacity", 1);
      readout.setAttribute("x", rx + tw / 2);
      readout.setAttribute("text-anchor", "middle");
      readout.setAttribute("opacity", 1);
      readout.textContent = label;

      if (opts.onHover) opts.onHover(best);
    }
    svg.addEventListener("mousemove", move);
    svg.addEventListener("touchmove", move, { passive: true });
    svg.addEventListener("mouseleave", () => {
      cursor.style.opacity = 0;
      readBg.setAttribute("opacity", 0);
      readout.setAttribute("opacity", 0);
      if (opts.onLeave) opts.onLeave();
    });

    return svg;
  }

  /* -------------------------------------------------------
     Vertical bar chart (city populations)
     ------------------------------------------------------- */
  function barChart(host, opts) {
    const data = opts.data;
    const W = 760, H = 300;
    const pad = { t: 34, r: 12, b: 34, l: 12 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;
    const max = Math.max(...data.map((d) => d.value)) * 1.1;
    const bw = iw / data.length;
    const barW = Math.min(bw * 0.6, 74);

    host.innerHTML = "";
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": opts.aria || "bar chart" }, host);

    data.forEach((d, i) => {
      const h = (d.value / max) * ih;
      const x = pad.l + i * bw + (bw - barW) / 2;
      const y = pad.t + ih - h;

      const rect = el("rect", {
        class: "bar" + (d.hl ? " bar--hl" : ""),
        x, y, width: barW, height: Math.max(h, 2),
        rx: 2,
        style: `transition-delay:${i * 90}ms; transform-origin:${x + barW / 2}px ${pad.t + ih}px`
      }, svg);
      rect.style.transformBox = "view-box";

      const val = el("text", {
        class: "bar-value", x: x + barW / 2, y: y - 9, "text-anchor": "middle"
      }, svg);
      val.textContent = d.value >= 1000 ? (d.value / 1000) + "M" : d.value + "k";

      const lab = el("text", { x: x + barW / 2, y: H - pad.b + 20, "text-anchor": "middle" }, svg);
      lab.textContent = d.name;
    });

    return svg;
  }

  /* -------------------------------------------------------
     Horizontal bars (night spending)
     ------------------------------------------------------- */
  function hbarChart(host, opts) {
    const data = opts.data;
    const W = 560;
    const rowH = 44;
    const H = data.length * rowH + 16;
    const labelW = 178;
    const max = Math.max(...data.map((d) => d.value)) * 1.08;

    host.innerHTML = "";
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": opts.aria || "chart" }, host);

    data.forEach((d, i) => {
      const y = 8 + i * rowH;
      const bw = ((W - labelW - 74) * d.value) / max;

      const lab = el("text", { x: labelW - 12, y: y + 21, "text-anchor": "end" }, svg);
      lab.textContent = d.name;

      el("rect", {
        x: labelW, y: y + 6, width: W - labelW - 74, height: 24, rx: 3,
        fill: "rgba(242,236,224,0.06)"
      }, svg);

      const bar = el("rect", {
        class: "bar", x: labelW, y: y + 6, width: Math.max(bw, 3), height: 24, rx: 3,
        fill: d.hl ? "#c8402f" : "#3f6d95",
        style: `transition-delay:${i * 100}ms; transform-origin:${labelW}px ${y + 18}px`
      }, svg);
      bar.style.transformBox = "view-box";

      const val = el("text", {
        class: "bar-value", x: labelW + bw + 10, y: y + 23
      }, svg);
      val.textContent = d.value + " mon";
    });

    return svg;
  }

  /* -------------------------------------------------------
     Artist timeline (lifespan + active years)
     ------------------------------------------------------- */
  function timelineChart(host, opts) {
    const data = opts.data;
    const W = 760;
    const rowH = 42;
    const H = data.length * rowH + 54;
    const labelW = 176;
    const x0 = 1750, x1 = 1875;
    const X = (v) => labelW + ((v - x0) / (x1 - x0)) * (W - labelW - 24);

    host.innerHTML = "";
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "artist careers" }, host);

    /* decade ticks */
    for (let yr = 1750; yr <= 1875; yr += 25) {
      el("line", {
        x1: X(yr), x2: X(yr), y1: 14, y2: H - 34,
        stroke: "rgba(242,236,224,0.1)", "stroke-dasharray": "2 5"
      }, svg);
      const t = el("text", { x: X(yr), y: H - 16, "text-anchor": "middle", class: "tl-years" }, svg);
      t.textContent = yr;
    }

    data.forEach((d, i) => {
      const y = 30 + i * rowH;
      const name = el("text", { x: labelW - 12, y: y + 5, "text-anchor": "end" }, svg);
      name.textContent = d.name;

      el("line", {
        class: "tl-life", x1: X(d.born), x2: X(d.died), y1: y, y2: y
      }, svg);

      const bar = el("rect", {
        class: "tl-bar" + (d.highlight ? " is-active" : ""),
        x: X(d.active[0]), y: y - 7,
        width: Math.max(X(d.active[1]) - X(d.active[0]), 5), height: 14, rx: 7
      }, svg);
      bar.style.transformBox = "view-box";
      bar.style.transformOrigin = `${X(d.active[0])}px ${y}px`;
      bar.style.transform = "scaleX(0)";
      bar.style.transition = `transform 0.8s cubic-bezier(0.22,0.8,0.28,1) ${i * 110}ms`;
      requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transform = "scaleX(1)"; }));

      const yrs = el("text", { x: X(d.died) + 8, y: y + 4, class: "tl-years" }, svg);
      yrs.textContent = `${d.born}–${d.died}`;
    });

    return svg;
  }

  /* count-up animation for stats */
  function countUp(node, target, opts) {
    const decimals = opts && opts.decimals ? opts.decimals : 0;
    const suffix = (opts && opts.suffix) || "";
    const dur = 1400;
    let start;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = target * eased;
      node.textContent = (decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US")) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  TFW.charts = { lineChart, barChart, hbarChart, timelineChart, countUp, fmt, el, NS };
})();
