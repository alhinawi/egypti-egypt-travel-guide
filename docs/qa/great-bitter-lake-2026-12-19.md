# Great Bitter Lake build-out, 2026-12-19

Place: `great-bitter-lake` (البحيرة المرة الكبرى), Ismailia. The salt lake inside the Suez Canal that was a dry valley until the canal filled it.

Before this pass the article had a two-line history and a one-line see blurb. Both were replaced: history lead and 7 items, see lead and 6 items, English and Egyptian Arabic.

## Sources fetched and used

| Source | What it gave |
| --- | --- |
| https://en.wikipedia.org/wiki/Great_Bitter_Lake | the lake as part of the Suez Canal with the canal as both inflow and outflow, the 24 by 13 kilometre dimensions, 194 square kilometres, 18 metre average and 28 maximum depth, the 4.1 percent salinity against the early twentieth century's 4.9, the Greek, Latin and ancient Egyptian names, the Pyramid Texts, Darius and the Canal of the Pharaohs with the Suez Inscriptions and the Chalouf Stele, Trajan's Amnis Traianus, the 641 or 642 reopening by Amr ibn al-As and the 767 closure, the 1800 flood through Wadi Tumilat, the 1859 to 1869 construction with the corvée and the labour estimates, the 1862 refilling, the salinity mechanics and the deposit dissolving, the current reversals, the Lessepsian migration and the mollusc study |
| https://ar.wikipedia.org/wiki/البحيرات_المرة_الكبرى | the two bitter lakes between the northern and southern canal, the combined 250 square kilometres, the 23.2 kilometre length, the canal passing Lake Manzala and Lake Timsah to the north, the lakes as a barrier against tidal currents, the 14 February 1945 Quincy meeting, and the fourteen ships held from 1967 to 1975 that became the Yellow Fleet with their crews' stamps |

## Structure

- History: what the water is; the dimensions and the salt; the names; the old canal; the dry centuries; the modern construction; the ships and the meeting.
- See: the lake as a passing lane; the salt and what lives in it; the migration; the currents; the two dates; what a visit actually is.

## Care points

- The areas are given for different things and the copy says which: 194 square kilometres for the Great Bitter Lake alone in the English reference, about 250 for the two bitter lakes together in the Arabic one. Not treated as a contradiction, and not smoothed into one number.
- The length differs slightly, 24 kilometres against 23.2, and both are stated.
- The salinity is given with its own history, 4.9 percent in the early twentieth century against about 4.1 now, and with the comparisons the reference uses, which is what makes the figure mean something.
- The lake's strangeness is stated plainly: it has been recreated twice, once by a flood in 1800 and once by engineers between 1862 and 1869.
- The 1945 meeting and the Yellow Fleet are carried with their dates and their detail, and both come from the Arabic reference, which the copy reflects.
- The visit is framed honestly: no beach, no reserve, the shores are canal banks, and the lake is seen from the water or from the road with Fayed or Abu Sultan as the land reference.
- No prices and no hours.
- The Lessepsian migration and the mollusc numbers are in the see layer because they are the lake's real importance, and the copy says so rather than leaving the lake as a view.

## Files and tests

- `src/lib/encyclopedia/articles.json`: history and see rebuilt, `sourceLabels` for both URLs, `map` point kept from the English reference coordinates, `reviewedAt` 2026-12-19.
- `src/lib/encyclopedia/governorate-profiles.json`: `ismailia` → `great-bitter-lake` summary set to the see lead in both languages.
- `src/lib/atlas-places.json`: `great-bitter-lake` description set to the see lead in both languages, since this place holds an atlas entry.
- `tests/great-bitter-lake-article.test.ts`: 13 assertions, including the two area figures, the salinity history, the recreation, the 1945 and 1967 dates, the canal framing and the Arabic scans.

Build and tests: `npm run build` clean, `npm test` 1263 pass, 0 fail.
