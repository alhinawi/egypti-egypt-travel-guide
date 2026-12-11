# El Alamein build-out, 11 December 2026

Place: El Alamein (`el-alamein`), the Matrouh coastal town where the North African campaign turned.
Source read for this pass: https://en.wikipedia.org/wiki/El_Alamein.

## What changed

- `src/lib/encyclopedia/articles.json` -> `el-alamein`
  - history: two lead paragraphs and five sourced items, English and Egyptian Arabic, replacing a short summary with no items.
  - see: a lead and five items, English and Egyptian Arabic.
  - reviewedAt set to 2026-12-11.
- `src/lib/atlas-places.json` and `src/lib/encyclopedia/governorate-profiles.json` (`matrouh` -> `key_places`): hero blurb replaced with the see lead in both languages, and the stale Siwa source on the Matrouh key place replaced with the El Alamein page. A guard now fails if a Siwa source comes back on that entry.
- `tests/el-alamein-article.test.ts`: new guard, 8 tests.

## Why this place came next

The misleading-silence test. El Alamein is sold twice over: to Egyptians a summer coast, to the rest of the world two battles and a Commonwealth memorial. The old page said "battles and memorials" and stopped, which is exactly enough to walk past whichever half you did not come for.

## Note on figures

The reference page gives no casualty totals for either battle and no register of who lies in which cemetery beyond the Italian count of 5,200 graves. The note attached to the cemeteries item says so, and the page keeps to the figures the source states rather than importing totals from elsewhere.

## What the copy refuses to do

- It does not turn the cemeteries into attractions: the Commonwealth site gets "treat it as a cemetery".
- It does not invent a visitor centre or a single ticket; the sites are separate stops and the reader is told to check current arrangements.
- It does not state hours or prices, and it does not claim the coast is clean beyond "cooler and cleaner-feeling than Alexandria".

## Checks run

- `npm run build`, `npm test` (668 pass), `npm run typecheck`, `npm run verify:export`
- local screenshots at 1280 and 390, then live screenshots after deploy
- Arabic scan: no Latin, no hyphenated numeric ranges, no tatweel (two "لـ" date connectors rewritten to "إلى"), no Persian letter forms
- the lead carries no years, so the timeline stays in the items (guard added)
