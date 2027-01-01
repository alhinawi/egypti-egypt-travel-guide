# Wikalat al-Ghuri — number audit (2026-12-31)

Seven figures across history 2 and see 1, 2 and 4, all dates. Every one is declared in `numberSources`.

## Publishers

- Ministry of Tourism and Antiquities, open-sites guide, Wikala al-Ghuri page: dates the building to 909 AH / 1503 AD.
- Discover Islamic Art (Museum With No Frontiers): "Hegira 909–10 / AD 1503–5".
- English Wikipedia, *Wikala of al-Ghuri*: 1504–1505, and the restoration.
- Archnet, site 4258: the wikala in the Ghuri complex.

## Decisions

- **1503** stands: the ministry says 909 AH / 1503 AD and Discover Islamic Art's range opens at 1503. Two publishers.
- **1504 and 1505** stand: Discover Islamic Art gives AD 1503–5 and the English reference gives 1504–1505. Two publishers, same building, same pair.
- The page already explains the disagreement between 1503 and 1504–1505 in history 2 and tells the writer to use "early sixteenth century" unless explaining it. That hedge stays.
- **2004 (restoration)** was carried by the English reference alone, so the year was removed and the sentence now says "records a restoration" with no year. The ministry page does not date the restoration.
- English "16th century" in history 2 was written as "sixteenth century" so both languages spell the century the same way.

## Checks

- `node scripts/number-audit.mjs wikalat-al-ghuri` — 7 numbers checked, 7 declared, 0 problems.
- Parity — zero differences between English and Arabic.
- The removed 2004 left no dangling reference: the next clause names the workshops and studios, not the year.

كميات حروف اتفحصت: 0 — no spelled-out unit quantity on this page; the debt file has no wikalat-al-ghuri entry.
