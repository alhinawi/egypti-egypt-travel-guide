# Catacombs of Kom El Shoqafa build-out, 2026-12-21

Place: `catacombs-of-kom-el-shoqafa` (مقابر كوم الشقافة), Alexandria. It had a three-line history with no items and an empty see section.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 8 items, see to 6 items, bilingual, every item carrying its own https source URLs. `sourceLabels` added, `map` kept at 31.178558 / 29.892954, `reviewedAt` 2026-12-21.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/catacombs-kom-el-shoqafa-article.test.ts`: 11 tests.

## Sources

- https://en.wikipedia.org/wiki/Catacombs_of_Kom_El_Shoqafa
- https://ar.wikipedia.org/wiki/مقابر_كوم_الشقافة

## Care points

1. **The number of levels conflicts and both are carried**: three rock-cut levels in the English reference, four floors with one above ground that has disappeared in the Arabic one. The copy says three against four and resolves nothing; both agree the deepest part has been under water.
2. **The dates are close but not identical**: the Antonine age and the 2nd century CE in English, late 1st to mid 2nd century with coins of Trajan and Claudius the Younger in Arabic, both ending in the 4th century.
3. **The discovery is dated and measured by the Arabic page**: 28 September 1900, a donkey into the shaft, 12 metres deep, after digging in the area since 1892.
4. **The measurements come from the Arabic page** where the English one has none: the 6 metre light shaft, 1.20 metre steps, the 8.5 metre rotunda well, the triclinium at about 8.5 by 9 metres, the 15 steps to the second level.
5. **The confined underground visit is stated plainly**, because that is the practical fact before anyone goes.
6. **The Serapeum is disambiguated**: the Alexandrian one is by Pompey's Pillar, and the guide's `serapeum-saqqara` page is a different site in a different city.
7. **No prices, no hours, no money of any kind.**

## Verification

- `npm run build` clean; full suite 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present.
