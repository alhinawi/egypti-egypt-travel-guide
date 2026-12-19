# Lake Timsah build-out, 2026-12-19

Place: `lake-timsah` (بحيرة التمساح), Ismailia governorate. Atlas entry and Ismailia key place already existed with a one-line see blurb; this pass builds the full article.

## What changed

- `src/lib/encyclopedia/articles.json`: `lake-timsah` history rewritten to 6 items, see to 6 items, both bilingual, every item carrying its own https source URLs. Hero `map` set to 30.56667 / 32.28333 (English Wikipedia coordinate). `reviewedAt` 2026-12-19.
- `src/lib/atlas-places.json`: `lake-timsah.description` now equals the see lead.
- `src/lib/encyclopedia/governorate-profiles.json`: `ismailia.key_places[lake-timsah].summary` now equals the see lead.
- `tests/lake-timsah-article.test.ts`: 14 tests pinning the claims, the bilingual/sourced contract, the no-prices/no-hours rule, Arabic purity, and hero-blurb equality in both files.

## Sources

- https://en.wikipedia.org/wiki/Lake_Timsah
- https://ar.wikipedia.org/wiki/بحيرة_التمساح

Both https. No `http://` link was carried in.

## Live check

- https://egypti.pages.dev/en/places/lake-timsah/
- https://egypti.pages.dev/ar/places/lake-timsah/
- Deploy: https://a2bfd8f2.egypti.pages.dev (filled in after deploy)

## Contradictions kept in the copy, unattributed to a verdict

1. **Who dug the first canal through the basin.** English: possibly the Middle Kingdom about 4,000 years ago, expanded by Darius I. Arabic: first dug under Senusret III in the Middle Kingdom (the canal of Sesostris), re-dug and widened in 600 BC under Necho II, last dug under the Abbasid caliph al-Mansur. Both accounts are in the copy, each with its reference named, and no verdict.
2. **Depth.** English: rarely exceeds about 0.91 metres. Arabic: does not exceed one metre. Both figures are given; the difference is 9 cm and the copy does not pick one.

## Care points

- The pollution section is carried straight from the Arabic reference, including that the water is unfit for swimming, the register of about 20 drains, and the fish-stock decline. The copy tells the reader to use the public beaches as places to sit rather than to swim. The 2002 PAH study is given with its finding (crabs highest, clams lowest) and no extrapolation.
- No beach hours, fees or ticket prices are stated; the page test blocks price and clock-time markers.
- Beach names are listed as the references list them (Moslem Youth, Fayrouz, Melaha, Bahary, Taawen, plus Suez Canal Authority beaches); no claim is made about their current condition or access.
- The lake is framed as the centre of Ismailia, and the city's founding date and name (4 March 1863, Ismail Pasha) are in the history, not the see lead.

## Verification

- `npm run build`: clean, prerender OK.
- `npx tsx --test tests/*.test.ts`: 1285 pass, 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, three scroll positions each.
