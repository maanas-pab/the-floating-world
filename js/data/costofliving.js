/* =========================================================
   data/costofliving.js — wages, prices, everyday goods
   Late-Edo figures (mostly Bunka–Bunsei, c. 1820–40).
   ========================================================= */
window.TFW = window.TFW || {};
TFW.data = TFW.data || {};

TFW.data.costofliving = {
  /* occupations: daily earning power in copper mon */
  jobs: [
    {
      id: "laborer", name: "Day labourer", jp: "日雇い",
      wage: 175, period: "day", range: "150–200 mon / day",
      note: "Hired at Nihonbashi each dawn. A full day bought soba, sake and the bath — with little left over."
    },
    {
      id: "carpenter", name: "Carpenter", jp: "大工",
      wage: 430, period: "day", range: "320–540 mon / day",
      note: "3–5 monme of silver a day around 1820 — one of the best-paid trades in the city."
    },
    {
      id: "servant", name: "Shop servant", jp: "店員",
      wage: 110, period: "day", range: "3–4 mon per hour",
      note: "Housed and fed by the master; cash wages were small — the real pay was board and lodging."
    },
    {
      id: "artisan", name: "Artisan couple", jp: "職人夫婦",
      wage: 620, period: "day", range: "two earners, combined",
      note: "A dyer and his wife working together could out-earn many minor samurai households."
    },
    {
      id: "samurai", name: "Samurai, 100 koku", jp: "侍",
      wage: 2900, period: "month", range: "≈ net cash per month",
      note: "The stipend looked grand in rice; after agents' fees, retainers and official duties, disposable cash often matched a shop clerk's. Many lived on credit from merchants."
    }
  ],

  /* the basket — every item is clickable into the calculator */
  goods: [
    { id: "soba",     icon: "🍜", name: "Bowl of soba",        mon: 16,  era: "late Edo", qty: 1,
      note: "The benchmark price of pleasure: one print cost the same." },
    { id: "sushi",    icon: "🍣", name: "Piece of sushi",      mon: 9,   era: "late Edo", qty: 2,
      note: "Nigiri sold at river stalls — fast food of the floating world." },
    { id: "bath",     icon: "♨️", name: "Public bath",         mon: 8,   era: "late Edo", qty: 3,
      note: "Sentō culture: hygiene, gossip and news, eight mon at a time." },
    { id: "sake",     icon: "🍶", name: "Sake (one cup)",      mon: 20,  era: "late Edo", qty: 2,
      note: "Breweries were among Edo's largest businesses and taxpayers." },
    { id: "haircut",  icon: "✂️", name: "Haircut & shave",     mon: 32,  era: "late Edo", qty: 0.5,
      note: "Barbers kept the samurai topknot and the townsmen's shimada." },
    { id: "rice",     icon: "🍚", name: "Rice (1 sho)",        mon: 60,  era: "c. 1830", qty: 2,
      note: "1.8 litres of white rice — bought daily, never hoarded." },
    { id: "print",    icon: "🖼️", name: "Ukiyo-e print",       mon: 18,  era: "1795 cap", qty: 1,
      note: "16 mon by ordinance; 20 mon for premium sheets." },
    { id: "kabuki",   icon: "🎭", name: "Kabuki, standing",    mon: 10,  era: "late Edo", qty: 1,
      note: "The ōmukō gallery — cheap seats, loud crowd." },
    { id: "masuseki", icon: "💺", name: "Kabuki, box seat",    mon: 110, era: "late Edo", qty: 0,
      note: "A masuseki box for four: the price of status." },
    { id: "inn",      icon: "🛏️", name: "Night at an inn",     mon: 155, era: "mid→late", qty: 0,
      note: "110 mon in the mid-18th century, 200 by the 1800s." },
    { id: "futon",    icon: "🌙", name: "Futon rental, night", mon: 8,   era: "late Edo", qty: 0,
      note: "Teahouses rented bedding by the night for summer all-nighters." },
    { id: "kiseru",   icon: "🚬", name: "Tobacco & pipe",      mon: 5,   era: "late Edo", qty: 4,
      note: "Tobacco shops doubled as the internet cafés of their day." },
    { id: "lantern",  icon: "🏮", name: "Paper lantern",       mon: 12,  era: "late Edo", qty: 0,
      note: "Every shopfront needed one — and every publisher's crest printed on it." },
    { id: "cotton",   icon: "🧵", name: "Cotton kimono cloth", mon: 120, era: "mid Edo", qty: 0,
      note: "A full outfit's cloth; cheaper cotton transformed commoner fashion." }
  ],

  /* rent & fixed costs (monthly) */
  rent: {
    nagaya: { name: "Nagaya tenement, month", mon: 750, note: "500–1,000 mon for a 4½-mat room" }
  },

  defaults: { job: "laborer", days: 18, qty: { soba: 8, sushi: 6, bath: 12, sake: 6, haircut: 1, rice: 5, print: 3, kabuki: 3, kiseru: 15, nagaya: 1 } }
};
