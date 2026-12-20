# Mosque of Ibn Tulun build-out, 2026-12-21

Place: `mosque-of-ibn-tulun` (مسجد ابن طولون), Cairo. It had a four-line history with no items and a three-item see section.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 8 items, see to 6 items, bilingual, every item carrying its own https source URLs. `sourceLabels` added, `map` kept at 30.02888889 / 31.24944444, `reviewedAt` 2026-12-21.
- `src/lib/encyclopedia/governorate-profiles.json`: the Cairo key-place summary now equals the see lead.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/mosque-of-ibn-tulun-article.test.ts`: 12 tests.

## Sources

- https://en.wikipedia.org/wiki/Mosque_of_Ibn_Tulun
- https://ar.wikipedia.org/wiki/مسجد_ابن_طولون

## Care points

1. **The construction dates differ slightly.** The Arabic reference gives 263 AH, which it reads as 877; the English reference follows al-Maqrizi for a start in 876 and an inscription slab for completion in Ramadan 265 AH, April to May 879. Both are in the copy, with no verdict.
2. **The architect is a real dispute**, not a gap: al-Nasrani the Christian builder per al-Balawi, or an Iraqi engineer, with Ahmad ibn Muhammad al-Hasib named by some, because the design follows Samarra and uses brick piers instead of marble columns. Every position is attributed.
3. **The minaret dating is an open scholarly argument.** Creswell, Bloom, Behrens-Abouseif and Swelim are each given their position, and the copy does not pick one.
4. **The area is given twice**: 26,318 square metres including the ziyada in the English reference, about six and a half feddans in the Arabic one.
5. **The 19th-century uses differ by a year** (a mental asylum in 1846 then a poorhouse in English, a home for the destitute in 1847 in Arabic), and both are given.
6. **The 2002-2004 restoration and its criticism are carried.** The courtyard paving trapped humidity and was criticised by scholars including Caroline Williams; the copy says so.
7. **The Gayer-Anderson Museum and the mosque's own history of reuse** are cross-referenced rather than duplicated.
8. **No prices, no hours, no clock times.** The copy says to check the current position.

## Verification

- `npm run build` clean; full suite 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present.
