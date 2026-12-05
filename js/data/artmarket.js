/* =========================================================
   data/artmarket.js — the four hands behind every print
   ========================================================= */
window.TFW = window.TFW || {};
TFW.data = TFW.data || {};

TFW.data.artmarket = {
  crew: [
    {
      kanji: "版元", role: "The Publisher", jp: "Hanmoto",
      share: "45%",
      text: "Bought the design, paid for paper and woodblocks, took the financial risk, and distributed the sheets through his shop — often with a subsidy from a daimyo's retainers.",
      pay: "Risk capital · earned the edition's profit or its loss"
    },
    {
      kanji: "絵師", role: "The Artist", jp: "Eshi",
      share: "15%",
      text: "Sold a design — not a painting. The brushwork left the studio the moment the outline was drawn; everything after belonged to the block.",
      pay: "A lump-sum design fee, sometimes a small royalty"
    },
    {
      kanji: "彫師", role: "The Carver", jp: "Horishi",
      share: "20%",
      text: "Cut the key block from mountain cherry, then one block per colour. A full-colour nishiki-e could need ten blocks, each aligned to a hair.",
      pay: "Paid per block — the steadiest hands in Edo"
    },
    {
      kanji: "摺師", role: "The Printer", jp: "Surishi",
      share: "20%",
      text: "Inked the blocks with a brush, laid the paper by hand and burnished it with a baren. A skilled printer pulled 200 clean impressions before the wood wore.",
      pay: "Piece-rate — speed and consistency decided the wage"
    }
  ],

  /* illustrative division of one edition: 200 sheets × 16 mon */
  cost: [
    {
      key: "wood", label: "Blocks & carving", pct: 24, color: "#8a6d3b",
      detail: "Cherry wood, the carver's fee and the key block plus one block per colour. A ten-block set for a full-colour print was the single biggest outlay."
    },
    {
      key: "paper", label: "Paper & pigments", pct: 18, color: "#5b7b8f",
      detail: "Mino and Echizen washi, imported indigo, safflower red and shell white. Pigments were traded globally — indigo from Bengal via Dutch ships."
    },
    {
      key: "print", label: "Printing", pct: 20, color: "#7d8a5a",
      detail: "The printer's piece-rate across roughly 200 impressions per colour run — the most labour-intensive stage of production."
    },
    {
      key: "artist", label: "Artist fee", pct: 13, color: "#c8402f",
      detail: "The design fee paid to the artist's studio — often in advance, and often the smallest slice of a successful edition."
    },
    {
      key: "shop", label: "Shop, tax & overhead", pct: 12, color: "#9a8f7a",
      detail: "Nihonbashi rent, licence fees, the machibure price ordinance of 1795 (capping new nishiki-e at 16 mon), and unsold stock."
    },
    {
      key: "profit", label: "Publisher profit", pct: 13, color: "#c2a14b",
      detail: "What made the hanmoto a merchant rather than a craftsman — and what paid for the next commission before a single sheet sold."
    }
  ],

  costCaption: "200 sheets × 16 mon = 3,200 mon gross · reconstructed illustration",

  /* lifespans & active years of the great designers */
  artists: [
    { name: "Utagawa Toyokuni I", born: 1769, died: 1825, active: [1790, 1825] },
    { name: "Kitagawa Utamaro", born: 1753, died: 1806, active: [1790, 1804] },
    { name: "Tōshūsai Sharaku", born: 1763, died: 1806, active: [1794, 1795] },
    { name: "Katsushika Hokusai", born: 1760, died: 1849, active: [1798, 1849] },
    { name: "Utagawa Kuniyoshi", born: 1798, died: 1861, active: [1825, 1861] },
    { name: "Utagawa Hiroshige", born: 1797, died: 1858, active: [1830, 1858] },
    { name: "Utagawa Kunisada", born: 1826, died: 1865, active: [1842, 1865] }
  ],

  facts: [
    {
      b: "16 mon for a masterpiece",
      p: "The Kansei ordinance of 1795 capped new full-colour prints at 16 mon — a bowl of soba's price, fixed by city law."
    },
    {
      b: "≈ 200 impressions",
      p: "How many sheets a set of cherry-wood blocks could pull before the lines softened; then the blocks were re-cut or scrapped."
    },
    {
      b: "10+ blocks per colour",
      p: "A nishiki-e ('brocade picture') needed a key block plus one block for every colour, registered by kentō notches."
    },
    {
      b: "Censorship as regulation",
      p: "The Tenpō reforms of 1842 banned actor and courtesan portraits — proof that the print market was worth regulating."
    }
  ]
};
