/* =========================================================
   data/floating.js — map of Edo, night economy, fashion notes
   ========================================================= */
window.TFW = window.TFW || {};
TFW.data = TFW.data || {};

TFW.data.floating = {
  /* simplified geography, coordinates in a 800×560 viewBox */
  map: {
    viewBox: "0 0 800 560",
    river: "M 640 0 C 610 90, 645 150, 620 220 C 600 285, 560 320, 545 395 C 533 455, 545 510, 560 560",
    moat: "M 205 205 C 260 175, 355 178, 392 232 C 428 285, 415 355, 355 388 C 300 418, 225 405, 192 350 C 160 296, 165 235, 205 205 Z",
    coast: "M 0 470 C 140 455, 300 480, 430 505 C 540 526, 660 520, 800 498",
    roads: [
      "M 430 265 L 500 190 L 520 120",
      "M 430 265 L 610 150",
      "M 430 265 L 355 388",
      "M 430 265 L 640 240"
    ],
    pois: [
      {
        id: "castle", x: 292, y: 292, r: 7, label: "Edo Castle", lp: "start", dx: -96, dy: 4,
        jp: "江戸城", title: "Edo Castle",
        text: "Seat of the Tokugawa shogun and anchor of the city: inside and around the walls lived hundreds of thousands of samurai — a captive market with no choice but to buy.",
        econ: "<b>Economic note:</b> samurai stipends arrived as rice domain by domain; Edo merchants converted them into cash, credit and profit."
      },
      {
        id: "nihonbashi", x: 430, y: 265, r: 7, label: "Nihonbashi", lp: "start", dx: 14, dy: 6,
        jp: "日本橋", title: "Nihonbashi — Bridge of Japan",
        text: "Milestone of the five highways and the city's commercial heart. Rice brokers of the Kome Nakamachi traded domain stipends here; money-changers and dry-goods shops followed.",
        econ: "<b>Economic note:</b> domain rice was sold through Nihonbashi brokers, turning samurai income into merchant liquidity."
      },
      {
