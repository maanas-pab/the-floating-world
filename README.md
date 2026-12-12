<p align="center">
  <img src="assets/banner.svg" alt="The Floating World — the economics of Edo Japan" width="100%" />
</p>

<p align="center">
  <a href="https://maanas-pab.github.io/the-floating-world/"><img src="https://img.shields.io/badge/live-GitHub%20Pages-c8402f?style=for-the-badge&labelColor=16120e" alt="Live on GitHub Pages" /></a>
  <img src="https://img.shields.io/badge/rooms-5-c2a14b?style=for-the-badge&labelColor=16120e" alt="Five rooms" />
  <img src="https://img.shields.io/badge/dependencies-0-8fbf9f?style=for-the-badge&labelColor=16120e" alt="Zero dependencies" />
  <img src="https://img.shields.io/badge/build%20step-none-d98e6a?style=for-the-badge&labelColor=16120e" alt="No build step" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-e0d6b8?style=for-the-badge&labelColor=16120e" alt="MIT licence" /></a>
</p>

<p align="center">
  <b>An interactive museum exhibition on the money, markets and mass culture of Japan's Edo period (1603–1868)</b><br/>
  <sub>Rice exchanges · copper coins · woodblock print economics · the pleasure districts — told through ten public-domain ukiyo-e.</sub>
</p>

---

## 🎡 A short tour

<p align="center">
  <img src="docs/prints-tour.gif" alt="Animated tour of ten public-domain ukiyo-e prints" width="640" />
</p>

<p align="center"><sub>Ten public-domain masterworks, from Hokusai's <i>Great Wave</i> to Utamaro's teahouse waitress. Every print in the gallery ships with the commercial story behind it.</sub></p>

Edo was, for a while, the largest city on earth — and it ran on rice, copper and ink. This site walks through that economy in five rooms, the way a museum would: a wall text, a few numbers, something to touch.

The exhibition is plain HTML, CSS and JavaScript. There is no framework, no bundler and no `npm install`; the charts are hand-drawn SVG, and every animation is CSS. It runs by opening `index.html` in a browser.

---

## 🖼️ The five rooms

### 一 · The Economics of Edo — 江戸の経済

The Tokugawa shogunate froze society into four classes and then handed the economy to the last of them. Rice was salary, daimyo were paid in stipends they had to transport across the country, and the townsmen of Edo got rich selling everything else.

<p align="center"><img src="docs/economy.jpg" alt="The Economics of Edo room" width="100%" /></p>

- **Animated rice-price chart** — monme per *koku*, 1697–1866, drawn line-by-line on scroll
- **Currency converter** — ryō, bu, shu, monme, fun, rin, mon with a **debasement era selector** (1 ryō = 4,000 mon in 1700 → 7,000 by 1866)
- **Count-up statistics** — 265 years of peace, 1,000,000 people, 10 % urbanisation
- **Scrolling fact ticker** along the top of the room

### 二 · The Art Market — 絵師と版元

A single ukiyo-e print was a team product and a mass product: the publisher risked the capital, the artist sold the design, the carver cut cherry wood to a hair's breadth, and the printer pulled a few hundred impressions before the blocks wore away.

<p align="center"><img src="docs/art-market.jpg" alt="The Art Market room" width="100%" /></p>

- **The four hands** of a print — publisher (版元), artist (絵師), carver (彫師), printer (摺師)
- **Production-cost breakdown** — paper, blocks, labour and margin per sheet
- **Distribution flow** — from the Nakasendō paper houses to the stalls of Edo
- Kansei-era **price cap of 1795** and what it did to the trade

### 三 · The Cost of Living — モノの値段

What did an ordinary day in Edo cost? Choose a trade, set your basket, and watch the coins fall.

<p align="center"><img src="docs/cost-of-living.jpg" alt="The Cost of Living calculator" width="100%" /></p>

- **Interactive basket calculator** — soba at 16 mon, sushi at 9, a cotton kimono, rent, fuel, hairdressing
- **Wage comparisons** — day labourer 150–200 mon, carpenter 320–540 mon, shop servant by the hour
- **Live verdict** — what is left at the end of the month, in mon and in bowls of noodles
- Animated **coin spill** for every conversion

### 四 · The Floating World — 浮世の街

Fire rebuilt Edo twice, and each time it rose taller, louder and more commercial. The licensed quarter, the kabuki stage and the cotton kimono turned pleasure into an industry — and ukiyo-e was its advertising.

<p align="center"><img src="docs/floating-world.jpg" alt="The Floating World room with interactive Edo map" width="100%" /></p>

- **Interactive map of Edo** — click Nihonbashi, the Yoshiwara, Ryōgoku, Asakusa, the Sumida River, Edo Castle
- District cards with the **economics behind each address** (rice brokers, teahouses, actor hotels)
- Kabuki's **caste of stars**, and the fashion cycle of *ukiyo* prints

### 五 · The Art Gallery — 絵巻

Ten public-domain masterworks — each with the commercial story behind it: who sold it, how much it cost, and why that matters.

<p align="center"><img src="docs/gallery.jpg" alt="The Art Gallery with price tags" width="100%" /></p>

- **Filterable gallery** — landscapes, actors, beauties, city views
- **Lightbox** with keyboard navigation (← →, `Esc`)
- Every print wears a **price tag** — 16–20 mon, the cost of a bowl of noodles twice over
- Full **credits and provenance** for each sheet

---

## ✨ Everything that moves

| | | |
|---|---|---|
| 🌊 Animated SVG banner | 🌸 Drifting sakura & twinkling gold motes | 🌊 Scrolling *seigaiha* wave band |
| 📈 Line, bar & horizontal charts drawn from scratch | 🔢 Count-up statistics | 👀 Scroll-triggered reveals on every block |
| 🪙 Animated coin spill in the converter | 🧮 Live cost-of-living verdict bar | 🗺️ Clickable Edo map markers |
| 🔦 Gallery lightbox with keyboard controls | 🏷️ Category filters | 🎋 Custom *hanko* seal loader |
| 📱 Fully responsive | 🖨️ Works from `file://` — no server required | ♿ Semantic markup & reduced-motion support |

---

## 🔢 The numbers behind the site

Everything on the walls is grounded in the historical record:

| Quantity | Value | Notes |
|---|---|---|
| 1 ryō | 4 bu = 16 shu = 60 monme = **4,000 mon** (c. 1700) | 6,500 mon by 1842, 7,000 by 1866 — copper debased repeatedly |
| 1 mon | ≈ **¥25** today | rough purchasing-power yardstick |
| Bowl of soba | **16 mon** | the standard street meal |
| A colour print (*nishiki-e*) | **16–20 mon** | capped by the Kansei reforms of 1795 |
| Day labourer | **150–200 mon/day** | |
| Carpenter | **320–540 mon/day** | ≈ 3–5 monme, c. 1820 |
| Rice price | indicative **monme per koku** series, 1697–1866 | the Dōjima exchange was chartered in 1730 |
| Edo's population | **~1,000,000** by 1700 | the world's largest city |

---

## 🚀 Run it locally

```bash
# clone
git clone https://github.com/maanas-pab/the-floating-world.git
cd the-floating-world

# option 1 — just open it
open index.html            # works straight from file://

# option 2 — serve it
python3 -m http.server 8770
# → http://localhost:8770
```

No dependencies, no build, no configuration. If you can open a browser, you can run this.

---

## 📁 Project structure

```
the-floating-world/
├── index.html               # the whole exhibition — five rooms
├── css/
│   ├── base.css             # palette, type scale, resets
│   ├── layout.css           # hero, rooms, nav, footer
│   ├── components.css       # charts, cards, converter, coins
│   └── sections.css         # per-room detailing
├── js/
│   ├── app.js               # loader, nav, scroll reveals
│   ├── charts.js            # hand-rolled SVG chart engine
│   ├── data/                # every historical dataset, as plain JS
│   │   ├── economy.js  artmarket.js  costofliving.js
│   │   ├── floating.js      prints.js
│   └── sections/            # one renderer per room
│       ├── economy.js  artmarket.js  calculator.js
│       ├── floating.js      gallery.js
├── assets/
│   ├── banner.svg           # the animated README banner (generated)
│   └── img/                 # 10 public-domain ukiyo-e + manifest.json
├── docs/                    # README screenshots + prints-tour.gif
├── tools/                   # image downloader & asset generators
└── LICENSE
```

Everything lives on a single global `TFW` namespace so the site runs from `file://` as happily as from a server.

---

## 📚 Sources

Historical figures were cross-checked against standard scholarship on the Edo economy: the Dojima rice exchange and its 1730 charter, Kansei-era price regulation, domain stipend economics, and wage surveys for artisans and labourers c. 1800–1840. Exchange-rate drift (4,000 → 7,000 mon to the ryō) follows the documented debasements of the late Edo period. Prices are indicative rather than exact — as they were in Edo itself.

---

## 🖌️ Credits

- **Prints** — all ten ukiyo-e images are **public domain / CC0**, sourced from [Wikimedia Commons](https://commons.wikimedia.org/): Hokusai, Hiroshige, Sharaku, Kunisada and Utamaro. Full provenance for each sheet is in [`assets/img/manifest.json`](assets/img/manifest.json).
- **Design** — inspired by Japanese museum exhibition graphics: *hanko* seals, *seigaiha* waves, and a paper-and-ink palette.
- **Code** — written by hand: vanilla HTML, CSS and JavaScript. The chart engine, the map and the animations are all original.

<p align="center">
  <img src="assets/img/great-wave.jpg" width="18%" alt="The Great Wave off Kanagawa" />
  <img src="assets/img/red-fuji.jpg" width="18%" alt="Fine Wind, Clear Morning" />
  <img src="assets/img/sharaku-actor.jpg" width="18%" alt="Sharaku — Ōtani Oniji III" />
  <img src="assets/img/yoshiwara.jpg" width="18%" alt="Utamaro — The Courtesan Hanaōgi" />
  <img src="assets/img/shower-ohashi.jpg" width="18%" alt="Hiroshige — Sudden Shower over Shin-Ōhashi" />
</p>

---

<p align="center">
  <sub>Released under the <a href="LICENSE">MIT License</a> · © 2026 Maanas Pabbathi</sub><br/>
  <sub>浮世経済 — <i>the floating world, priced.</i></sub>
</p>
