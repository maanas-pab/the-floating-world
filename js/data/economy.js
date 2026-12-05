/* =========================================================
   data/economy.js — statistics, rice prices, currency, cities
   All figures are approximate; sources listed in the footer.
   ========================================================= */
window.TFW = window.TFW || {};

TFW.data = TFW.data || {};

TFW.data.economy = {
  /* headline counters */
  stats: [
    { value: 265, suffix: "", label: "years of uninterrupted peace under the Tokugawa (1603–1868)" },
    { value: 1.0, suffix: "M", decimals: 1, label: "people in Edo c. 1700 — the world's largest city" },
    { value: 10, suffix: "%", label: "of Japan lived in cities, perhaps the highest urbanisation on earth" },
    { value: 400, suffix: "+", label: "castle towns (jōkamachi) rebuilt as consumer marketplaces" }
  ],

  /* hero ticker facts */
  ticker: [
    ["1 koku", "≈ 180 L of rice — one person's annual ration, and the unit of samurai pay"],
    ["16 mon", "a bowl of soba — and the price of one ukiyo-e print"],
    ["1730", "the Dōjima rice exchange is chartered: the world's first futures market"],
    ["4,000 mon", "officially equal to 1 ryō of gold by 1700"],
    ["8,000", "residents packed into the Yoshiwara, the licensed quarter"],
    ["1 monme", "3.75 g of silver — the merchant's unit of account in Osaka"],
    ["1657", "the Great Meireki Fire destroys Edo — and rebuilds it taller"]
  ],

  /*
    Rice price at Osaka's Dojima market, silver monme per koku.
    Indicative decadal series (first half 17th c: 20–30 monme;
    later 18th–19th c: mostly 50–70, spiking in famine years).
  */
  rice: [
    { year: 1610, price: 24, note: "Early Edo: peace returns, roads reopen" },
    { year: 1630, price: 27, note: "Staple of the daimyo stipend system" },
    { year: 1650, price: 31, note: "Before the Great Meireki Fire of 1657" },
    { year: 1663, price: 38, note: "Post-fire rebuilding demand" },
    { year: 1680, price: 34, note: "Genroku era: the merchant boom begins" },
    { year: 1700, price: 40, note: "Shogunate fixes 1 ryō = 60 monme = 4,000 mon" },
    { year: 1720, price: 43, note: "Kyōhō reforms: frugality edicts" },
    { year: 1735, price: 42, note: "Price floor: 42 monme per koku in Osaka" },
    { year: 1750, price: 45, note: "Stable mid-century decades" },
    { year: 1770, price: 49, note: "Copper mines decline; debasement begins" },
    { year: 1783, price: 78, note: "Tenmei famine: crop failures & soaring prices" },
    { year: 1795, price: 58, note: "Recovery — and a cap on print prices" },
    { year: 1810, price: 55, note: "Bunka–Bunsei cultural flowering" },
    { year: 1833, price: 82, note: "Tenpō famine: another price shock" },
    { year: 1845, price: 63, note: "Tenpō reforms: sumptuary laws" },
    { year: 1860, price: 88, note: "Late Edo inflation, copper coins collapse" },
    { year: 1868, price: 102, note: "The Edo period ends; the Meiji begin" }
  ],

  riceMarkers: [
    { year: 1657, label: "Great Meireki Fire" },
    { year: 1730, label: "Dōjima chartered" },
    { year: 1783, label: "Tenmei famine" },
    { year: 1833, label: "Tenpō famine" }
  ],

  /* currency system */
  currency: {
    metals: [
      {
        id: "gold", kanji: "金", name: "Gold", unit: "ryō",
        units: ["ryō (両)", "bu (分)", "shu (朱)"],
        note: "The samurai's unit. Koban coins struck for domain accounts in Edo."
      },
      {
        id: "silver", kanji: "銀", name: "Silver", unit: "monme",
        units: ["monme (匁)", "fun (分)", "rin (厘)"],
        note: "The merchant's unit. Weighed by the gram in Osaka's counting houses."
      },
      {
        id: "copper", kanji: "銅", name: "Copper", unit: "mon",
        units: ["mon (文)", "kanmon (貫文)"],
        note: "The people's unit. Cast coins with a square hole — 1,000 mon = 1 kanmon."
      }
    ],
    /* official / market rates between units */
    rates: {
      "ryō→bu": 4, "bu→ryō": 1 / 4,
      "ryō→shu": 16, "shu→ryō": 1 / 16,
      "ryō→monme": 60, "monme→ryō": 1 / 60,
      "ryō→mon": 4000, "mon→ryō": 1 / 4000,
      "monme→mon": 67, "mon→monme": 1 / 67
    },
    /* era presets: 1 ryō expressed in copper mon */
    eras: [
      { year: 1700, label: "c. 1700 · Genroku", perRyo: 4000 },
      { year: 1780, label: "c. 1780 · Tenmei", perRyo: 5000 },
      { year: 1842, label: "c. 1842 · Tenpō", perRyo: 6500 },
      { year: 1866, label: "c. 1866 · Bakumatsu", perRyo: 7000 }
    ],
    yenPerMon: 25 /* crude modern yardstick: 1 mon ≈ ¥25 */
  },

  /* city populations, c. 1700 (thousands) */
  cities: [
    { name: "Edo", value: 1000, hl: true },
    { name: "Osaka", value: 380 },
    { name: "Kyoto", value: 350 },
    { name: "Nagoya", value: 100 },
    { name: "Kanazawa", value: 100 },
    { name: "Sakai", value: 50 },
    { name: "Nagasaki", value: 50 },
    { name: "Sendai", value: 45 },
    { name: "Kagoshima", value: 40 }
  ]
};
