# Small-page batch — 2026-12-28

Five pages with few or no figures, done as one batch: friday-market, dahab-mountains, memphis-mit-rahina, lake-manzala, bab-al-nasr. Same rules as the single-page passes: a figure stays only where two publishers carry it with the same meaning and value; otherwise the claim is removed, never respelled as a word.

| Page | Figures found | What happened |
| --- | --- | --- |
| friday-market | none | no figures in the copy; `sources_verified`, `numberAudit` and `reviewedAt` set, block sources already two sites |
| dahab-mountains | 90 km and 87 km from Sharm el-Sheikh and Nuweiba | 90 is carried by the State Information Service and by the Egyptian tourism guide, so it stays and is declared; 87 is on the SIS page only, so it is removed from both languages |
| memphis-mit-rahina | 3100 BC (ministry) and 2900 BCE (Britannica) for the foundation; 1979 for the World Heritage listing | the two foundation years are one claim with two values and one publisher each, so both are removed and the copy says the two sources give different years; 1979 is carried by both, so it stays and is declared |
| lake-manzala | "31 August 2007" (photo date) and "September 2026" (agency statement) | neither has a second publisher; both time claims are removed and the sentences describe the photo and the statement without dates |
| bab-al-nasr | 969 (city laid out), 1087 (the present gate), 480 AH (the inscription) | 1087 and 480 are carried by the ministry's monument record and by the English reference, so they stay and are declared; 969 is on the references only, so it is removed |

`node scripts/number-audit.mjs` is clean on all five (friday-market 0, dahab-mountains 1, memphis-mit-rahina 1, lake-manzala 0, bab-al-nasr 3; 0 problems).

## Test changes in the same patch
- `tests/dahab-mountains-article.test.ts`: the copy-keyword list drops `87`.
- `tests/bab-al-nasr-article.test.ts`: the keyword list drops `969`; `reviewedAt` and `numberAudit` move to `2026-12-28`.
- `tests/serapeum-memphis-article.test.ts`: the Memphis assertion now checks that no foundation year is printed and that the copy says the sources give different years.
- `tests/friday-market-article.test.ts`: `reviewedAt` and `numberAudit` set to `2026-12-28` where the test asserted the date.

## Fields set
All five pages: `sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`.
