# India Now — build brief for Claude Code

Paste this file into the project folder as `BRIEF.md`, open Claude Code there, and say:
"Read BRIEF.md and CLAUDE.md. Build step 1. Stop after each step's done-check and show me."

---

## What we're building

A one-page-per-section, public, static website about India. It answers three questions:

1. **What condition is India in today?** State-by-state maps on 8 measures.
2. **Where does India rank in the world?** Global indices with India's rank, score and year.
3. **How did India get here?** An interactive history timeline from the Indus Valley to 2026.

It is personal, but anyone can view it. It must look professional: calm, editorial, data-first, not a school project.

**Scope is fixed at these 3 sections plus a home page.** Anything else goes into `LATER.md`, not into the code.

## Hard rules

- **No number from memory.** Every figure on the site lives in a JSON or CSV file in `/data` with `value`, `year`, `source_name` and `source_url`. If a figure can't be verified from a live source page, leave it out and log it in `LATER.md`.
- **Use the newest edition of each index** and show its year next to the number.
- **History text is written fresh**, not copied. Wikipedia text may be quoted only briefly, with credit. Each era lists 2–3 sources at the bottom.
- **Politically neutral.** The party map only shows who is in office. Do not add any text that rates a party. Include the existing "How to read this fairly" notes.
- **Map boundaries follow the Survey of India.** Use the provided `data/india-states.json` as is. Its rings are already wound for d3, so don't rewind them.
- **Static output only.** No backend, no login, no tracking scripts.

## Stack

- **Astro** (static output) for pages and layout, with **d3** for the map and charts. Check the current docs for both (Context7 or the official docs) before writing config.
- Plain CSS with custom properties. No UI framework needed.
- Fonts: **Source Serif 4** (headings, big numbers) and **Inter** (body), self-hosted.
- Deploy: **Cloudflare Pages** at `india.advaitachandra.in`. The homelab tunnel is the fallback.

## Design system

- **Light theme.** Paper `#FAF8F4`, ink `#1C1C1E`, muted `#6B6B70`, rule lines `#E4E0D8`.
- **Dark theme**, following the system setting: paper `#121214`, ink `#EDEBE7`, muted `#9A9AA0`, rule lines `#2A2A2E`.
- **One accent:** saffron `#D9822B`, used sparingly for links, the active tab and highlights.
- **Data colours:**
  - Green ramp where higher is better: `#e6f2ec #b5dcc7 #78bd99 #3a9470 #17634a`.
  - Orange ramp where higher is worse: `#fdf1e4 #f8d2a8 #efa368 #d36a32 #9c3b16`.
  - Fixed band breaks, the same for every state. No rainbow scales and no red-to-green scales.
- **Layout:**
  - Max width 1120px.
  - Generous white space.
  - Cards with 1px rule borders and 10px corner radius.
  - Mobile first: it must read well at 360px wide.
- **Motion:** subtle 200ms fades only, and none at all if the user has reduced motion turned on.
- **Every chart:** has a tooltip, an `aria-label`, and its values printed somewhere readable without hovering.

## Pages

### `/` — Home

- One-line intro.
- 3 large cards linking to the 3 sections, each with one live headline figure from the data, e.g. "Literacy 80.9% (PLFS 2023–24)".

### `/today` — India today (port of the existing atlas)

- Data is already verified and provided in `/data`: `literacy.csv`, `poverty.csv`, `labour.csv`, `income.csv`, `hdi.csv`, `sdg.csv`, `government.csv`, `india-states.json`.
- Measure switcher with 8 chips: Literacy, Poverty, Unemployment, Employment, Income per person, HDI, SDG score, Who governs.
- Choropleth map with a legend. Tap a state to open a side panel with all 8 values and its rank.
- Ranked bar list below the map. Show a definition and source line for each measure.
- Fixed band breaks:
  - Literacy: 75 / 80 / 85 / 90.
  - Poverty: 2 / 5 / 10 / 20 (orange ramp).
  - Unemployment: 2 / 3 / 4 / 6 (orange ramp).
  - Employment: 50 / 55 / 60 / 65.
  - Income per person: ₹1.25L / 1.75L / 2.5L / 3.5L.
  - HDI: 0.65 / 0.70 / 0.75 / 0.80.
  - SDG score: 65 / 70 / 74 / 77.
- Who-governs colours:
  - BJP `#f08a24`.
  - NDA ally `#f7c896`.
  - INC `#1f78c8`.
  - INC ally `#9cc8ee`.
  - Neither alliance `#8c7bb8`.
  - No elected assembly `#d4d4d4`.
- Sources for each file:

  | File | Source |
  |---|---|
  | `literacy.csv` | PLFS 2023–24 |
  | `poverty.csv` | NITI Aayog MPI 2022–23 |
  | `labour.csv` | PLFS Jan–Dec 2025 |
  | `income.csv` | RBI Handbook Table 9, 2023–24 |
  | `hdi.csv` | Global Data Lab SHDI v10.2, 2023 |
  | `sdg.csv` | NITI SDG India Index 2023–24 |
  | `government.csv` | Wikipedia list of current chief ministers, as of 6 Dec 2026 |

### `/rankings` — India in the world

- Research each index below from its **official publisher's page**: India's rank, the number of countries, the score if there is one, the edition year and the URL. Save to `data/rankings.json`.
- **Economy:**
  - GDP (nominal) rank — IMF World Economic Outlook.
  - GDP per capita rank — IMF.
  - Global Innovation Index — WIPO.
- **People:**
  - Human Development Index — UNDP.
  - Global Hunger Index.
  - World Happiness Report.
  - Global Gender Gap Index — WEF.
- **Governance:**
  - Corruption Perceptions Index — Transparency International.
  - World Press Freedom Index — RSF.
  - Democracy Index — EIU.
- **Environment & safety:**
  - Environmental Performance Index — Yale.
  - Global Peace Index — IEP.
- **Power:**
  - Military strength — Global Firepower, labelled as a private ranking.
  - Passport rank — Henley.
- **Display:**
  - Cards grouped by category.
  - Each card shows rank as "#X of N", the score, the year and a source link.
  - Where earlier editions are easy to verify, add a small trend line of rank over the last 5 editions.
  - Add a filter by category and a sort by rank percentile.
- **Neutral framing:** show the ranking and what it measures. Add a one-line note on known criticism of the method where one exists. Do not editorialise.

### `/history` — How India got here

- An interactive vertical timeline with about 12 eras:
  1. Indus Valley.
  2. Vedic period.
  3. Mahajanapadas & Mauryas.
  4. Classical age (Guptas).
  5. Early medieval kingdoms.
  6. Delhi Sultanate.
  7. Mughal Empire.
  8. Company rule.
  9. British Raj and the freedom movement.
  10. Independence & Partition (1947).
  11. Republic era (1950–1991).
  12. Liberalisation to today (1991–2026).
- Each era has a year range, a 3–4 line summary, 4–6 key events (year + one line), and 2–3 sources.
- Eras collapse and expand. A sticky mini-map of the timeline sits on desktop. On mobile, an era jump menu replaces it.
- Data lives in `data/history.json`, so the text can be edited without touching code.

## Steps (time-boxed, one day)

| # | Step | Time | Done when |
|---|---|---|---|
| 1 | Scaffold Astro, fonts, theme tokens, nav, footer, light/dark | 45 min | Dev server runs; empty pages for all 4 routes; theme follows the system setting |
| 2 | `/today` — port the atlas | 75 min | Map plus all 8 measures work; tap a state to see all values; checks out at 360px |
| 3 | Research and write `data/rankings.json` | 75 min | Every index has rank, N, year and URL, each URL opened and checked; anything unverifiable is in `LATER.md` |
| 4 | `/rankings` UI | 60 min | Cards, filter and sort work; every card links to its source |
| 5 | Write `data/history.json` and build `/history` | 90 min | 12 eras with events and sources; expand/collapse and the jump menu work |
| 6 | Home, polish and deploy | 45 min | Lighthouse 90+ for performance and accessibility on mobile; live at `india.advaitachandra.in` |

**Plan B:**

- If step 3 runs long, ship the 8 most important indices first.
- If step 5 runs long, ship 6 eras and log the rest in `LATER.md`.
- The site goes live today either way.

## Before calling it done

- Open every `source_url` once. Any dead link gets replaced or the figure is removed.
- Check every page at 360px, in dark mode, and with keyboard-only navigation.
- Make sure no page has a figure that is missing its year and source.
