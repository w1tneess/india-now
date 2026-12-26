# India Now · Project brief

[Overview and setup](README.md) · [Source notes and backlog](LATER.md) · [Review checklist](#review-checklist)

India Now helps readers compare places, interpret rankings and trace change over time. A reader should be able to find a figure, understand its limits and follow it back to its source on a phone or a desktop.

## Editorial principles

1. **Cite the figure.** Check the publisher’s table or report, record its URL and year, and distinguish the edition from the period measured. Prefer the newest verifiable edition. Record unresolved conflicts in [LATER.md](LATER.md).
2. **Preserve uncertainty.** Keep missing values distinct from zero. Give dates a range when the evidence supports only a range. Explain breaks in a series.
3. **Keep political coverage descriptive.** Identify the office, party, election and date. Avoid judgements about parties or attributing state outcomes to the party in office.
4. **Keep the site static.** Build from versioned data with Astro. Keep accounts, tracking and runtime data services out of the reading experience.

## Page responsibilities

| Page | Reader interaction | Source of truth |
| --- | --- | --- |
| [Home](src/pages/index.astro) | Switch among four map measures and open a state in Today. Follow the headline figures to the full sections. | The same datasets as the section pages |
| [Today](src/pages/today.astro) | Choose a measure, find a state, compare its values and share a selection using `measure` and `state` query parameters. | [Atlas](src/lib/atlas.ts) and [source register](data/sources.json) |
| [Rankings](src/pages/rankings.astro) | Filter categories, sort relative positions and open an index via `#idx-<id>`. | [rankings.json](data/rankings.json) |
| [History](src/pages/history.astro) | Open an era by its fragment ID, use the desktop timeline or jump menu, and expand or collapse the eras. | [history.json](data/history.json) |
| [Politics](src/pages/politics.astro) | Select a year on the seats chart, inspect turnout and follow prime ministerial terms. | [politics.json](data/politics.json) |

## Updating the atlas

Match state names exactly across the CSV files and [boundary file](data/india-states.json). Preserve the supplied Survey of India boundaries and ring winding for D3. Check the corresponding file, column, year, publisher and URL in [sources.json](data/sources.json) whenever a CSV changes.

The five colour bands use four fixed cut points per numeric measure. Keep the legend and thresholds together in [atlas.ts](src/lib/atlas.ts). The [view helpers](src/lib/atlas-view.ts) format the map, list and details panel.

| Measure | Input | Cut points | Scale |
| --- | --- | --- | --- |
| Literacy | [literacy.csv](data/literacy.csv) | 75, 80, 85, 90% | Green |
| Multidimensional poverty | [poverty.csv](data/poverty.csv) | 2, 5, 10, 20% | Orange |
| Unemployment | [labour.csv](data/labour.csv) | 2, 3, 4, 6% | Orange |
| Employment | [labour.csv](data/labour.csv) | 50, 55, 60, 65% | Green |
| Income per person | [income.csv](data/income.csv) | ₹1.25, 1.75, 2.5, 3.5 lakh | Green |
| Human Development Index | [hdi.csv](data/hdi.csv) | 0.65, 0.70, 0.75, 0.80 | Green |
| SDG score | [sdg.csv](data/sdg.csv) | 65, 70, 74, 77 | Green |
| Who governs | [government.csv](data/government.csv) | Party or assembly status | Categorical |

Use the shared `PARTY_COLOURS` mapping for BJP, NDA ally, INC, INC ally, neither alliance and no elected assembly. Preserve the distinction between a territory without an elected assembly and a missing observation.

## Updating the other sections

### Rankings

Keep IDs stable so shared links continue to work. Check the rank, denominator, available score, edition, data year and methodology against the publisher. The sort uses rank divided by the number ranked. A smaller fraction places the entry closer to the top. Ties and changes in coverage limit comparisons. Show historical ranks only when the editions are comparable.

### History

Write original summaries and check each event date against the era’s linked sources. Keep two or three references per era. Explain disputed boundaries in the notes. For a photograph, add the WebP files to [public/history/](public/history/) and record the dimensions, paths, alt text, author, licence and original source in the era’s `photo` field. The page generates credits from these fields.

### Politics

Check the election year, house size, filled seats, party totals and turnout separately. The majority line uses half the full house size rounded down, plus one. The residual seat count uses filled seats. Keep the 1977 and 1980 gaps in the BJS/BJP series. Check adjacent prime ministerial term dates for continuity. The duration of an ongoing term reflects the build date.

## Visual and interaction design

- The [brand component](src/components/Brand.astro) pairs the [sunrise mark](public/favicon.svg) with the English and Hindi wordmark in both header and footer.
- [Base.astro](src/layouts/Base.astro) owns navigation, reading progress and theme preference. Below 640px the five navigation links sit at the bottom. On wider screens the header retreats on downward scroll and returns on upward scroll. At intermediate widths the brand provides the home link.
- [Global CSS](src/styles/global.css) defines sandstone paper, kohl text and rani-pink controls, with an aubergine dark theme. Fraunces sets headings and large figures. Instrument Sans sets controls and body copy. [Astro](astro.config.mjs) builds the font assets.
- Preserve visible keyboard focus, reduced-motion support and readable values outside chart tooltips. The theme follows the system until a reader chooses an override.

## Review checklist

- [ ] Check changed values, dates, captions and source URLs against the cited publications. Update the source notes for discrepancies.
- [ ] Run `npm run build` and then `npm run preview`. Inspect all five pages and a missing URL.
- [ ] Check 360px, tablet and wide layouts in both themes. Test keyboard navigation, reduced motion, the mobile tab bar and theme persistence.
- [ ] Open a state from Home, switch measures, find a small territory in the list, and reload a shared state URL.
- [ ] Filter and sort rankings, follow a direct index link, expand a history era, and select an election from the chart.
- [ ] After visible changes, refresh the [light](docs/home-light.png) and [dark](docs/home-dark.png) README previews from the production build. The current images use a 1360 × 1080 viewport.
- [ ] For a release, check mobile performance and accessibility against the project’s Lighthouse target of 90 or higher in each category. See the [deployment command](README.md#run-locally).
