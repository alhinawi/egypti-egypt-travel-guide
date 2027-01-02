# Bab Zuweila — number audit (2027-01-01)

Second publishers used: the Ministry of Tourism and Antiquities page (English and Arabic), the Cairo
governorate page, Archnet's record for the gate, and Qantara's entry on the three Fatimid gates.

## Kept

| figure | where | publishers |
| --- | --- | --- |
| 969, the Fatimid founding and the Zawila soldiers | history 1, history 3 | English Wikipedia + Archnet |
| 1092, and 485 AH | history 2, history 5 | Wikipedia + ministry page + Cairo governorate + Archnet |
| 24 metres, the height | history 2 | Arabic Wikipedia + Archnet |
| 1415, the mosque and minarets | history 5, see 5 | ministry page + Cairo governorate + Archnet |
| 1517, Tuman Bay | history 6 | ministry page + Cairo governorate |
| 2003, the end of the restoration | history 8, see 4, see 6 | Wikipedia + ministry page |

## Stated as a named disagreement

The end of the mosque build: Archnet and the reference give 1422, the ministry page gives 1421. The start,
1415, is agreed. The history item says so in one sentence instead of picking a side.

## Removed, and what the sentence says now

| removed | where | before → after |
| --- | --- | --- |
| 100 metres (position of the first gate) | history 1 | "stood about 100 metres north of the present one" → the sentence now gives the founding and leaves the position to the street |
| 25 metres deep, 25.72 metres wide | history 2 | "a block 25 metres deep, 25.72 metres wide and 24 metres high" → only the height stays, because two publishers carry it |
| 1160, 1218 | history 4 | "the al-Salih Tala'i Mosque built on its south side in 1160 … In 1218 the food store was replaced by a prison" → the buildings stay, the years go, with a sentence saying the years are the page's own |
| 1408 | history 5 | "in 1408 he built a small prayer room" → the prayer room and water dispensary stay without the year |
| 1260 and the six envoys | history 6 | "in 1260 … sent 6 envoys" → the story stays, the year and the count go |
| 1650, 1869, 1860, 1875, 1880 | history 8 | the repairs stay, the years go, with a sentence saying they are the page's own |
| 1999 (start of the restoration) | history 8, see 4, see 6 | "the restoration of 1999 to 2003" → "the restoration that ended in 2003" |
| 3.5 tons (door leaf), nearly 2 metres (ground rise) | see 4 | the doors and the excavation stay, the two measurements go with a note |
| 300 years | history lead, see lead | "300 years later" → "about three centuries" |

## Gates

- `node scripts/number-audit.mjs bab-zuweila` — 17 numbers checked, 17 declared, 0 problems.
- `node scripts/number-parity.mjs` — 0 items where the two languages carry different numbers.
- `tests/bab-zuweila-article.test.ts` — 14 tests, including a negative test for every removed figure, a
  test that pins the 1092 and 24 metre declarations to their publishers, and the named disagreement test.
- The hero blurb in `src/lib/data.ts` was moved with the see lead so the catalogue and the page still match.

كميات حروف اتفحصت: 0 — الصفحة مفيهاش كميات مكتوبة بالحروف بوحدات قياس.

`numberAudit` moved to 2027-01-01; `reviewedAt` stays 2026-12-24.
