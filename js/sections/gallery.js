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

