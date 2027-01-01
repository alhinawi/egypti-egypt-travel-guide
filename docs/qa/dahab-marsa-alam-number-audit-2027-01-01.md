# Dahab and Marsa Alam — number audit (2027-01-01)

## Dahab

Three figures left, all declared: 1973 and 1982 (Britannica's Sinai entry + the Arabic reference) and 1992 for Ras Abu Galum (State Information Service + the Arabic reference).

Removed:
- **106 AD** and the Nabataean port date: the Arabic reference alone.
- **The 1990s** as a year figure: reworded to "the 1990s" as a decade of change without a printed number, since only the Arabic reference and a state page carry it.
- **3,169 (2023), 4,479 (2006), 1,083 square kilometres, 21 metres**: each on one publisher, and the two population figures do not agree.
- **The four distances to Sharm el-Sheikh** (80, 81, 90, 100): four publishers, four numbers, and the disagreement survives rounding, so the item now says the sources disagree and prints none.
- **75 percent** for al-Asala: the Arabic reference alone; the sentence now says most of the town's residents.
- **The Blue Hole depths** (100 m, 6 m saddle, 26 m tunnel, 55 m ceiling, 120 m, the 1,000 m seabed): the English reference alone, and the tourism authority gives a different depth for the same hole. The deaths estimate is now "more than a hundred" rather than 130, and the 2012 and 15-year figures are gone.

## Marsa Alam

One figure left: 7,450 square kilometres for Wadi El Gemal (State Information Service + the English reference).

Removed:
- **The development and airport years** (1995, 1999, 2001, 2003) and the airport's capacity and distances: the two Wikipedia references only, which count as one publisher.
- **The Sukari mine figures** (160 square kilometres, 2005, 420 million dollars): the Arabic reference alone.
- **The area and population figures** (14,184, 38,433, 9,001, 11,497, 5,583): they contradict each other inside one page, and the English page contradicts its own infobox.
- **The elevation** (18 against 60 metres): the same page disagrees with itself.
- **The coast distances** (274 km, 134 km, 34 nautical miles): the English reference alone.
- **The Wadi El Gemal land and marine split** (4,770 and 2,100): the English reference alone, as on the park's own page.

## Checks

- `node scripts/number-audit.mjs` — 97 pages, 743 numbers, 644 declared, 0 problems.
- Parity — zero differences on both pages.
- The atlas hero blurb and the Red Sea profile summary were re-synced to the new see leads, which the page tests enforce.
- Page tests updated for both pages, including negative assertions for every removed figure.

كميات حروف اتفحصت: 0 — no spelled-out unit quantity on either page.
