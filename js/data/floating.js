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
        id: "yoshiwara", x: 505, y: 105, r: 7, label: "Yoshiwara", lp: "start", dx: 14, dy: 4,
        jp: "吉原", title: "The Yoshiwara",
        text: "The licensed pleasure quarter, laid out in 1617 and rebuilt outside the fire line after 1657. Gated at night, it ran its own economy: teahouses, dressmakers, printers, hairdressers.",
        econ: "<b>Economic note:</b> some 8,000 residents; courtesan fashion set national trends, and every season required new kimono, combs and woodblock prints."
      },
      {
        id: "ryogoku", x: 620, y: 236, r: 7, label: "Ryōgoku", lp: "end", dx: -14, dy: -8,
        jp: "両国橋", title: "Ryōgoku Bridge",
        text: "A double-decked toll bridge built across the Sumida after the Great Fire of 1657, drawing fireworks, sumo tournaments, hawkers and ferry traffic.",
        econ: "<b>Economic note:</b> bridge tolls, boat hire and food stalls made the river corridor one of the city's leisure spending strips."
      },
      {
        id: "asakusa", x: 606, y: 132, r: 7, label: "Asakusa", lp: "end", dx: -14, dy: 4,
        jp: "浅草", title: "Asakusa & Sensō-ji",
        text: "The temple district: pilgrims, souvenir stalls, street performers and the annual Sanja festival. Asakusa was the people's playground.",
        econ: "<b>Economic note:</b> temple fairs (enbu) were licensed markets — devotion and commerce shared the same square."
      },
      {
        id: "zooji", x: 352, y: 415, r: 7, label: "Zōjō-ji", lp: "start", dx: -10, dy: 18,
        jp: "増上寺", title: "Zōjō-ji",
        text: "The Tokugawa family temple in Shiba, where daimyo procession routes began and ended, and where the city came for its great festival floats.",
        econ: "<b>Economic note:</b> daimyo processions (sankinkōtai) were mandated travel — a stimulus package flowing into Edo's inns and stables."
      },
      {
        id: "tsukuda", x: 548, y: 352, r: 6, label: "Tsukudajima", lp: "end", dx: -14, dy: 4,
        jp: "佃島", title: "Tsukudajima",
        text: "An island fishing village whose fishermen supplied the capital with sea product; their preserves — tsukudani — became a national staple.",
        econ: "<b>Economic note:</b> fishing rights and preservation techniques created one of Edo's earliest branded food industries."
      },
      {
        id: "hamarikyu", x: 470, y: 430, r: 6, label: "Hamarikyū", lp: "start", dy: 18,
        jp: "浜離宮", title: "Hamarikyū Gardens",
        text: "Shogunal retreat by the bay, surrounded by tidal salt fields where seawater was dried into salt under a government monopoly.",
        econ: "<b>Economic note:</b> salt, whale oil and seaweed from the bay fed both the castle and the city's kitchens."
      },
      {
        id: "sumida", x: 668, y: 70, r: 6, label: "Sumida River", lp: "end", dx: -14, dy: -6,
        jp: "隅田川", title: "The Sumida River",
        text: "The highway of heavy goods: timber, tile, rice and charcoal poled upstream from the bay to the warehouses of the city.",
        econ: "<b>Economic note:</b> water freight kept Edo's building boom cheap — the city consumed a forest a year, floated in as logs."
      }
    ]
  },

  /* night-time spending, late Edo (mon) */
  night: [
    { name: "Public bath", value: 8 },
    { name: "Standing kabuki", value: 10 },
    { name: "Bowl of soba", value: 16 },
    { name: "Box seat, kabuki", value: 110 },
    { name: "Night at an inn", value: 200 },
    { name: "Haircut & shave", value: 32 }
  ],

  /* consumer-culture tidbits */
  tidbits: [
    {
      icon: "👘",
      b: "Fashion changed twice a year.",
      p: "Kimono patterns followed the theatre and the courtesans; dressmakers in the Yoshiwara set trends that townswomen copied in cotton."
    },
    {
      icon: "🎆",
      b: "Summer nights belonged to the river.",
      p: "Ryōgoku fireworks, all-night riverfront dining and futon rentals turned warm evenings into a spending season."
    },
    {
      icon: "📜",
      b: "Guidebooks were bestsellers.",
      p: "Map books and travel guides (meisho-zue) sold in the tens of thousands — the print trade fed a tourism boom."
    },
    {
      icon: "🚫",
      b: "Luxury bans failed.",
      p: "Sumptuary edicts of the Tenpō era (1840s) capped fabric, prices and ceremony — consumption simply went underground."
    },
    {
      icon: "🧧",
      b: "New Year, new everything.",
      p: "By the twelfth month every household ordered fresh cloth, decorations and prints — the retail peak of the Edo year."
    }
  ]
};
