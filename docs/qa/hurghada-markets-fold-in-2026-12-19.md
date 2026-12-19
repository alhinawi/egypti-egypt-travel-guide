# Hurghada fold-in: markets, fish market, mountains, 2026-12-19

Change: the Hurghada-area material that had been sitting in separate stub articles was folded into the main `hurghada` article as see items, as the parent decided on 18 December.

## What was folded and what was not

- Folded in as three new see items: the popular markets of El Dahar, the fish market, and the mountains west of the city.
- The desert item already existed in the Hurghada see layer and was left as it is, so the desert is covered once and not twice.
- The lighthouse was **not** folded in, because neither the English nor the Arabic reference, nor the tourism authority's page, mentions a lighthouse at Hurghada. The only lighthouse material in the repo belongs to Dahab, where the name is a reef site rather than a tower. Writing a Hurghada lighthouse item would have meant inventing it.
- The stubs `hurghada-markets` and `hurghada-desert` are **kept** in `articles.json`, not deleted. They are referenced from `place-index.json`, `place-photos.json`, `place-galleries.json`, `gallery-photos.json`, `tours.json`, `hotels.json` and several tests, so removing them would break pages, photo lookups and specs in one go. The folded content lives in the main article; the stubs stay as their own short pages until a deliberate retirement pass that also cleans those indexes.

## Sources used for the new items

| Source | What it gave |
| --- | --- |
| https://ar.wikipedia.org/wiki/الغردقة | El Dahar as the old city and centre with the popular markets, shops and the fish market, the tourist roads, El Saqqala as the port and tourism quarter, and the city bounded west by the Red Sea mountains with the old town held in a strip between two limestone plateaus |
| https://en.wikipedia.org/wiki/Hurghada | El Dahar, El Saqqala and El Ahyaa as the main districts with the newer hotels and shops along the coast |
| https://www.experienceegypt.eg/en/city/23/hurghada | Hurghada described as the small fishing village that became a global tourist destination |

## Care points

- The weekly market day is not given by either reference, so the copy says to check it locally rather than planning a trip around a guess. The parent's list named the Friday market; for Hurghada that day is not sourced, and inventing it would have been the easy wrong move.
- The two stub articles carried an `http://` redsea.gov.eg source. That URL is not carried into the folded items, and the article now has no http source anywhere; a test pins that.
- The markets item keeps the working town and the resort line apart, which is the same split the article's lead already makes.
- No prices and no hours.

## Files and tests

- `src/lib/encyclopedia/articles.json`: three see items added to `hurghada`, the three https sources registered in the see sources and `sourceLabels`, `reviewedAt` moved to 2026-12-19.
- `tests/hurghada-markets-fold-in.test.ts`: 8 assertions, including the nine-item count, the fish-market framing, the unsourced market day, the https-only sources, the http scan and the Arabic scans.
- `tests/hurghada-article.test.ts`: the reviewedAt assertion moved to 2026-12-19, since the article was reviewed again with new sourced material.

Build and tests: `npm run build` clean, `npm test` 1271 pass, 0 fail.
