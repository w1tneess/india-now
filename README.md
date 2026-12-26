<div align="center">

<img src="public/favicon.svg" alt="" width="68" height="68">

# India Now · इंडिया नाउ

**Explore India through its states, global rankings, history and elections.**

[Visit India Now](https://india.advaitachandra.in) · [Run locally](#run-locally) · [Browse the data](data/) · [Read the project brief](BRIEF.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/home-dark.png">
  <img src="docs/home-light.png" alt="India Now home page with the state literacy map, national figures and links to their sources" width="100%">
</picture>

</div>

## Four ways to explore

| Section | What you can do |
| :--- | :--- |
| [**Today**](https://india.advaitachandra.in/today) | Compare 36 states and union territories across eight measures. Select a place on the map or find it in the ranked list. |
| [**Rankings**](https://india.advaitachandra.in/rankings) | Explore 13 global indices by category, check the edition and data year, and read how each ranking works. |
| [**History**](https://india.advaitachandra.in/history) | Follow 60 events across 12 eras, from the Indus Valley to modern India. Expand an era to see its sources. |
| [**Politics**](https://india.advaitachandra.in/politics) | Trace seats and turnout across 18 Lok Sabha elections and follow prime ministerial terms since 1947. |

Try [Kerala’s literacy figures](https://india.advaitachandra.in/today?measure=literacy&state=Kerala), [India’s nominal GDP rank](https://india.advaitachandra.in/rankings#idx-gdp) or [the Mughal era](https://india.advaitachandra.in/history#mughal). Each view has a link you can share.

## Reading the figures

India Now is an independent, non-partisan reference site. Each release uses a snapshot of the [project data](data/). The year beside a measure matters because publishers release their figures on different schedules.

- **States** use fixed colour bands. Missing values appear as “No data” and stay out of the ranking.
- **Global indices** have different coverage. Read the rank alongside the number of places included and the publisher’s method.
- **Elections** show seats won and turnout. A party’s seat count alone cannot tell you its vote share.

See the [source notes and open questions](LATER.md) for gaps, conflicting figures and editorial decisions.

## Run locally

Use **Node.js 22.23.4 or newer** and **npm 9.6.5 or newer**. The first build needs internet access to download the fonts.

```sh
git clone https://github.com/w1tneess/india-now.git
cd india-now
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321) or the address Astro prints in your terminal. No database, API key or account is needed.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Astro with live updates. |
| `npm run build` | Generate the static site in `dist/`. |
| `npm run preview` | Serve the last production build locally. |
| `npm run deploy` | Build and publish to the Cloudflare Pages project `india-now` on `main`. Requires an authorised Wrangler session. |

## Inside the project

Astro renders the pages at build time. D3 turns the boundary data into SVG paths. Browser scripts handle map selection, filters, timeline controls and theme preferences. The site has no tracking scripts or application server.

| Where | What lives there |
| --- | --- |
| [data/](data/) | CSV measures, geography, source metadata and editorial datasets |
| [src/lib/](src/lib/) | Map projection, measure definitions, colour bands and ranking logic |
| [src/pages/](src/pages/) | Home, the four sections and the 404 page |
| [src/layouts/](src/layouts/) · [src/components/](src/components/) | Shared navigation, theme controls, branding and rank strip |
| [src/styles/](src/styles/) · [public/](public/) | Design tokens, illustrations, favicon, photographs and hosting headers |

## Suggest a correction

[Open an issue](https://github.com/w1tneess/india-now/issues) with the page link, the figure or passage in question, and a source that identifies the relevant year or edition. For a code change, follow the [maintenance and review checklist](BRIEF.md#review-checklist).

History photographs come from Wikimedia Commons. Each image has its own author, source and licence in [history.json](data/history.json) and in the credits on the [History page](https://india.advaitachandra.in/history).
