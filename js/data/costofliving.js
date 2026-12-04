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
