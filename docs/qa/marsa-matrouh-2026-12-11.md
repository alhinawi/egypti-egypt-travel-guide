# Marsa Matrouh build-out, 11 December 2026

Place: Marsa Matrouh (`marsa-matrouh`), the bay capital of Matrouh Governorate on the Mediterranean, 222 km from the Libyan border.
Source read for this pass: https://en.wikipedia.org/wiki/Marsa_Matrouh.

## What changed

- `src/lib/encyclopedia/articles.json` -> `marsa-matrouh`
  - history: two lead paragraphs and five sourced items, English and Egyptian Arabic, replacing a two-sentence summary with no items.
  - see: a lead and five items, English and Egyptian Arabic.
  - reviewedAt set to 2026-12-11.
- `src/lib/atlas-places.json` and `src/lib/encyclopedia/governorate-profiles.json` (`matrouh` -> `key_places`): hero blurb replaced with the see lead in both languages, and the stale Siwa source removed from both the article's see section and the profile summary. The guard fails if a Siwa source comes back on either.
- `tests/marsa-matrouh-article.test.ts`: new guard, 8 tests.

## Why this place came next

The misleading-silence test, on two counts. The town is sold as a beach, and the page said "grain port and British base", which leaves a visitor unaware that three national war cemeteries, a Roman grain trade and a rock pool named for a queen are all inside the town. It is also the hinge of the western desert routes, which is worth knowing before planning a leg to Siwa or the border.

## Named-claimant note

1. Cleopatra's Bath, the drowned palace of Cleopatra and the drowned city of Caesar. The reference page lists all three as sights without an excavation report, a date or any source connecting them to Cleopatra or Caesar. The note says they are the page's list of names, keeps them as local names, and warns that repeating them as fact goes further than the record.

## What the copy refuses to do

- It does not date the bath to a queen, and it does not treat the drowned names as finds.
- It tells the reader that almost nothing of the old town survives, so nobody hunts for a medina that is not there.
- It treats the cemeteries as cemeteries, and the Libyan border as not a casual crossing, sending the reader to current arrangements and their own government's advice.
- No prices, no hours.

## Checks run

- `npm run build`, `npm test` (676 pass), `npm run typecheck`, `npm run verify:export`
- local screenshots at 1280 and 390, then live screenshots after deploy
- Arabic scan: no Latin, no hyphenated numeric ranges, no tatweel, no Persian letter forms
- the lead carries no years, so the timeline stays in the items (guard added)
