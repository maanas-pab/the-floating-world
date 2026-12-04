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
