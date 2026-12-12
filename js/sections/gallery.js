/* =========================================================
   sections/gallery.js — print grid, filters, lightbox
   ========================================================= */
window.TFW = window.TFW || {};

TFW.sections = TFW.sections || {};

TFW.sections.gallery = function () {
  const prints = TFW.data.prints;
  const cats = TFW.data.prints.categories;
  const grid = document.getElementById("galleryGrid");
  const filterHost = document.getElementById("galleryFilters");

  /* ---------- filters ---------- */
  filterHost.innerHTML = cats.map((c, i) => `
    <button class="filter-btn ${i === 0 ? "is-on" : ""}" data-cat="${c.id}">${c.label}</button>`).join("");

  filterHost.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    const cat = btn.dataset.cat;
    filterHost.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("is-on", b === btn));
    grid.querySelectorAll(".gitem").forEach((item) => {
      const show = cat === "all" || item.dataset.cat === cat;
      item.classList.toggle("hide", !show);
      if (show) {
        item.classList.remove("in");
        requestAnimationFrame(() => requestAnimationFrame(() => item.classList.add("in")));
      }
    });
  });

  /* ---------- grid ---------- */
  grid.innerHTML = prints.map((p, i) => `
    <article class="gitem" data-cat="${p.category}" data-index="${i}" tabindex="0"
             aria-label="${p.title} by ${p.artist}" style="transition-delay:${(i % 4) * 80}ms">
      <div class="gitem__img"><img src="${p.img}" alt="${p.title} — ${p.artist}" loading="lazy" /></div>
      <div class="gitem__meta">
        <div class="gitem__price">${p.price}</div>
        <div class="gitem__artist">${p.artist}</div>
        <div class="gitem__title">${p.title}</div>
        <div class="gitem__year">${p.year} · ${p.series}</div>
        <div class="gitem__note">${p.note}</div>
      </div>
    </article>`).join("");

  /* reveal-on-scroll for tiles */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  grid.querySelectorAll(".gitem").forEach((n) => io.observe(n));

  /* ---------- lightbox ---------- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  let current = 0;
  let visible = prints.map((_, i) => i);

  function open(index) {
    current = index;
    show();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function show() {
    const p = prints[current];
    lbImg.src = p.img;
    lbImg.alt = `${p.title} — ${p.artist}`;
    lbCap.innerHTML = `
      <b>${p.title} <span style="color:#a49a86;font-weight:400">(${p.jp})</span></b>
      ${p.artist} · ${p.year} · ${p.series}<br />
      <span style="color:#c2a14b">${p.note}</span><br />
      <small style="color:#7c7466">Published by ${p.publisher} · ${p.price} · ${p.credit}</small>`;
  }

  function close() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function step(dir) {
    const pos = visible.indexOf(current);
    const next = visible[(pos + dir + visible.length) % visible.length];
    current = next;
    show();
  }

  grid.addEventListener("click", (e) => {
    const item = e.target.closest(".gitem");
    if (!item) return;
    visible = Array.from(grid.querySelectorAll(".gitem:not(.hide)")).map((n) => parseInt(n.dataset.index, 10));
    open(parseInt(item.dataset.index, 10));
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const item = e.target.closest(".gitem");
    if (item) item.click();
  });

  document.getElementById("lightboxClose").addEventListener("click", close);
  document.getElementById("lightboxPrev").addEventListener("click", () => step(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
};
