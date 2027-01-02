# Ras Muhammad National Park — number audit (2027-01-01)

Rule: a year or a count stays only with two independent publishers; a figure the sources give
differently is either rounded where the difference disappears, or stated as a named disagreement.

Second publishers used: the State Information Service page on Ras Mohamed Park
(`sis.gov.eg/Story/1051`) and the Nature Conservation Sector report on the park hosted by the
Egyptian Environmental Affairs Agency (`eeaa.gov.eg/.../20221211131315491.pdf`).

## Kept

| figure | where | publishers |
| --- | --- | --- |
| 1983, the declaration | history 3 | English Wikipedia + SIS + the agency report |
| 480 square kilometres | history 4 | English Wikipedia + SIS + the agency report |
| 12 kilometres from Sharm el-Sheikh | see 1, see lead | English and Arabic Wikipedia + SIS |
| more than 1,000 fish, 40 starfish, 25 sea urchins, more than 100 molluscs, 150 crustaceans | see 5 | English Wikipedia + SIS, which gives the same five figures |

## Stated as a named disagreement

- Land and water split: the reference gives 135 and 345, the agency's own report gives 143 and 337.
  The total, 480, is agreed. The sentence gives both splits rather than choosing one.
- Coral count: the reference says more than 220 with 125 soft, SIS says 200 with 125 soft, the agency
  report says about 205 hard and about 120 soft. The copy says "more than 200 coral species, about 120
  of them soft coral" and names each publisher.

## Removed, and what the sentence says now

| removed | where | before → after |
| --- | --- | --- |
| 0.9 hectares, 1.16 kilometres, about 250 metres (mangrove) | see 4 | the two measurements came from one reference each and disagree → "the copy carries the channel and not a length" |
| 8 to 9 kilometres (reef belt width) | see 2 | "a reef belt that in places on the western coast runs 8 to 9 kilometres wide" → dropped, no second publisher |
| 150 metres inland, 40 metres long, 0.2 to 1.5 metres wide, 14 metres deep (cracks) | history 6 | "cracks in the land near the mangrove, about 150 metres inland, one of them roughly 40 metres long…" → "cracks in the land near the mangrove, some of them long enough to hold pools of water inside them; the measurements are given only by that one reference, so they are not here" |

## Gates

- `node scripts/number-audit.mjs ras-muhammad-national-park` — 18 numbers checked, 18 declared, 0 problems.
- `node scripts/number-parity.mjs` — 0 items where the two languages carry different numbers.
- `tests/ras-muhammad-article.test.ts` — 21 tests, including a negative test that fails if any removed
  figure returns, one that pins the species counts to two publishers, and one that pins the split as a
  stated disagreement.

كميات حروف اتفحصت: 0 — الصفحة مفيهاش كميات مكتوبة بالحروف بوحدات قياس.

`numberAudit` moved to 2027-01-01; `reviewedAt` stays 2026-12-26.
