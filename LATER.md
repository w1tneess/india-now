# India Now · Source notes and backlog

[Project overview](README.md) · [Maintenance guide](BRIEF.md) · [Data files](data/)

These notes record the checks behind the committed datasets. They describe the editions reviewed at the time. Revisit the original publications before changing a disputed value.

## Open work

| Area | Next useful change | Evidence or check needed |
| --- | --- | --- |
| Atlas | Improve selection of small territories on touchscreens. | Test inset markers alongside the existing list at 360px. |
| Rankings | Revisit the Democracy Index and the innovation score. | Find a publisher page confirming each missing figure. |
| History | Strengthen references and fill two photograph gaps. | Match dates to scholarly or government sources and confirm image licences. |
| Politics | Recheck disputed seat totals and term notes. | Compare official election returns and dated government records. |
| Engineering | Add repeatable checks for data and navigation. | Start with missing observations, shared URLs and keyboard access. |

## Today

[Measure sources](data/sources.json) · [Atlas logic](src/lib/atlas.ts)

- **Missing observations.** The map displays “No data” for these entries.
  - Income per person: Dadra and Nagar Haveli and Daman and Diu, Ladakh, Lakshadweep.
  - HDI: Dadra and Nagar Haveli and Daman and Diu, Ladakh.
- **Reading guidance.** The “How to read this fairly” notes were written for this version because the original text was unavailable.
- Small UTs (Chandigarh, Lakshadweep, Puducherry, Dadra and Nagar Haveli and Daman and Diu) are hard to tap on the map. They are reachable from the ranked list.

## Rankings

[Index records](data/rankings.json) · [Rank strip](src/components/RankStrip.astro)

- **Democracy Index (EIU) left out.** The 2025 edition covers 167 countries, but India's rank and score are only in EIU's gated report. Secondary sources disagree on the rank (41st vs 47th). Add it if the official report or an EIU page can be checked.
- **GII score not shown.** WIPO's India page gives the rank and pillar scores but not the overall 2026 score.
- **Trend lines only where the publisher shows past ranks** (GII, WHR, IMF by year). Not added for HDI and GHI, whose publishers say ranks are not comparable across editions, or for CPI, RSF, GGGI, EPI, GPI, GFP and Henley, where five past editions weren't checked. RSF's page shows 2025 as 151st, if a two-point trend is wanted.
- **Henley ranks are shared**, so "#81 of 199 passports" overstates the spread. Consider showing visa-free destinations as the headline instead.

The home strip shows the latest edition in each record. Comparing India directly with individual countries would require sourced peer data. The current records give India’s position in the full field.

## History

[Era records and credits](data/history.json) · [Photograph files](public/history/)

- **Event dates.** Each event year appears in one of the sources listed for its era (checked 2026-12-06). Events no listed source backed were removed: Muhammad bin Qasim in Sindh (712), Vijayalaya's Chola line (c. 848), the Bengal Sati Regulation (1829), the Green Revolution as a dated event (it stays in the summary), and the 73rd Amendment (1993). Each can return with its own source if an era drops one of its three.
- **Also left out:** Faxian's visit under Chandragupta II and Rajendra Chola's raid on Srivijaya (no year in the sources), the accession of the princely states (1947–49, several dates), and India passing China in population (2023 needs a UN source).
- **Sources disagree on two dates.** UNESCO's Taj Mahal page gives 1631–1648 in its short description but 1632–1648 (and 1653 for the complex) in its main text. The site uses the latter. UNESCO dates Nalanda's remains from the 3rd century BCE, while the 427 CE founding comes from Wikipedia's Nalanda article.
- **Era boundaries are conventions.** Historians draw them differently (for example, Company rule is sometimes dated from 1765).
- **Mostly Wikipedia sources**, plus UNESCO. Consider adding a scholarly or government reference to each era.

### Photographs

- Ten eras carry one Wikimedia Commons photograph each. The file, author, licence and source are recorded in `data/history.json` (`photo`), and the credits line on /history is built from that.
- No photograph yet for the independence era (1946–1948) or the liberalisation era: the only Commons frames found were a distant view of Parliament House and an LVM3 rocket picture that may be a model. Add one only with a clean, clearly sourced frame of a subject named in that era's events.
- Alt text was written for this site. The Rigveda page is checked against the Schøyen Collection record (MS 2162: Dasatayipratisakhya of Saunakacarya, a grammar of the Rigveda, paper, India, 1665).

## Politics

[Elections, terms and sources](data/politics.json) · Last recorded check on 8 December 2026

- **Out of scope for now:** Rajya Sabha, state elections, vote share, manifestos.
- **INC seats where Wikipedia tables differ:** the INC electoral-history table gives 153 (1977), 351 (1980) and 415 (1984). The site keeps 154 (1977 election page infobox), 353 (Lokniti-CSDS) and 414 (404 + 10, 1984 election page).
- **Janata Party 1977:** the 1977 election page's infobox shows 298 seats and its results table shows 295. The site uses 295.
- **Turnout:** the ECI Atlas is used throughout. Wikipedia's List of Indian general elections gives 45.44 (1957), 61.95 (1989) and 56.73 (1991). Lokniti gives 57.01 for 1980 against the Atlas's 56.9. The 2024 Wikipedia figure was not read.
- **1980 house size:** Lokniti says 12 Assam seats and 1 Meghalaya seat were not polled (529 + 13 = 542), while the ECI Atlas gives 543 seats. The site keeps 543. The majority line is 272 either way.
- **1991–92 note widened:** the 1991 election page says 2 Bihar seats and 1 Uttar Pradesh seat were also not polled, besides the 6 Jammu & Kashmir seats. That accounts for 534 filled, and the note says so.
- **1980 BJP note:** the sources checked say the BJP dates from 1980 but none gave the month, so the note says "later in 1980" instead of "April 1980".
- **Party labels where sources differ:** Wikipedia lists P. V. Narasimha Rao as INC(I). The original brief and the site say INC. The PMO page lists Chandra Shekhar as Janata Dal (S). Wikipedia and the site say Samajwadi Janata Party (R).
- **Deve Gowda's exit note** ("Resigned") comes from the brief. The marker on Wikipedia's row was not read.

## Build and testing

The site reads local files during the Astro build. Test missing data on Today, an empty state-finder result and the 404 page. The project has no dedicated lint, type-check or test scripts. Run `npm run build` and follow the [manual review checklist](BRIEF.md#review-checklist).
