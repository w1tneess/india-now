# Later

## /today
- No data in the provided CSVs, shown as "No data" on the map:
  - Income per person: Dadra and Nagar Haveli and Daman and Diu, Ladakh, Lakshadweep.
  - HDI: Dadra and Nagar Haveli and Daman and Diu, Ladakh.
- The brief asks for the "existing" How to read this fairly notes, but they were not in the starter zip. The page has a newly written neutral set; swap in the originals if they turn up.
- Small UTs (Chandigarh, Lakshadweep, Puducherry, Dadra and Nagar Haveli and Daman and Diu) are hard to tap on the map. They are reachable from the ranked list; consider inset markers.

## /rankings (data/rankings.json)
- **Democracy Index (EIU) left out.** The 2025 edition covers 167 countries, but India's rank and score are only in EIU's gated report. Secondary sources disagree on the rank (41st vs 47th). Add it if the official report or an EIU page can be checked.
- **GII score not shown.** WIPO's India page gives the rank and pillar scores but not the overall 2026 score.
- **Trend lines only where the publisher shows past ranks** (GII, WHR, IMF by year). Not added for HDI and GHI, whose publishers say ranks are not comparable across editions, or for CPI, RSF, GGGI, EPI, GPI, GFP and Henley, where five past editions weren't checked. RSF's page shows 2025 as 151st, if a two-point trend is wanted.
- **Henley ranks are shared**, so "#81 of 199 passports" overstates the spread; consider showing visa-free destinations as the headline instead.

## /history (data/history.json)
- **Rule used:** each event year appears in one of the sources listed for its era (checked 2026-12-06). Events no listed source backed were removed: Muhammad bin Qasim in Sindh (712), Vijayalaya's Chola line (c. 848), the Bengal Sati Regulation (1829), the Green Revolution as a dated event (it stays in the summary), and the 73rd Amendment (1993). Each can return with its own source if an era drops one of its three.
- **Also left out:** Faxian's visit under Chandragupta II and Rajendra Chola's raid on Srivijaya (no year in the sources), the accession of the princely states (1947–49, several dates), and India passing China in population (2023 needs a UN source).
- **Sources disagree on two dates.** UNESCO's Taj Mahal page gives 1631–1648 in its short description but 1632–1648 (and 1653 for the complex) in its main text; the site uses the latter. UNESCO dates Nalanda's remains from the 3rd century BCE, while the 427 CE founding comes from Wikipedia's Nalanda article.
- **Era boundaries are conventions**; others draw them differently (for example, Company rule is sometimes dated from 1765).
- **Mostly Wikipedia sources**, plus UNESCO. Before launch, consider adding a scholarly or government reference to each era.

## History photographs
- Ten eras carry one Wikimedia Commons photograph each; file, author, licence and source live in `data/history.json` (`photo`), and the credits line on /history is built from that.
- No photograph yet for the independence era (1946–1948) or the liberalisation era: the only Commons frames found were a distant view of Parliament House and an LVM3 rocket picture that may be a model. Add one only with a clean, clearly sourced frame of a subject named in that era's events.
- Alt text was written for this site. The Rigveda page is checked against the Schøyen Collection record (MS 2162: Dasatayipratisakhya of Saunakacarya, a grammar of the Rigveda, paper, India, 1665).
