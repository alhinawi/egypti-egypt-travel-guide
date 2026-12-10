# White Desert National Park build-out, 10 December 2026

Place: White Desert National Park (`white-desert-national-park`), New Valley governorate, in the northern Farafra depression.
Sources read for this pass: the Wikipedia page https://en.wikipedia.org/wiki/White_Desert_National_Park and the White Desert Protected Area management plan of 2007 from the Egyptian Environmental Affairs Agency (https://www.eeaa.gov.eg/Uploads/Project/Files/20221211122056634.pdf), which carries the geology, the climate normals, the species list and the management issues.

## What changed

- `src/lib/encyclopedia/articles.json` -> `white-desert-national-park`
  - history: two lead paragraphs and five sourced items, English and Egyptian Arabic, replacing a one-line placeholder.
  - see: a lead and five items, English and Egyptian Arabic.
  - reviewedAt set to 2026-12-10.
- `src/lib/atlas-places.json` and `src/lib/encyclopedia/governorate-profiles.json` (`new-valley` -> `key_places`): hero blurb replaced with the see lead in both languages; the profile summary keeps its sources.
- `tests/white-desert-national-park-article.test.ts`: new guard, 8 tests.
- `tests/guide-search-photos.test.ts`: the fixture expected a search for "Farafra" to return no photos. It now returns the White Desert, because the blurb names Farafra. The guard keeps its no-result tokens (Meir, Talkha, Baltim, a nonsense string, an empty string, an injection string) and asserts the new, correct result for "Farafra" instead of dropping the case.

## Why this place came next

The misleading-silence test, and here the silence was about access. A reader could reach this page with no idea that the visit is made with a local guide and a permit, that there is no water inside, or that the foxes at the camps are a recorded management problem rather than a photo opportunity. It is also the place where a visitor can do real damage in an afternoon: off-track driving, fires from living plants, names on the rock.

## Named-claimant notes

1. Area figures measure different objects: about 300 square kilometres for the park, about 980 for the Farafra depression the management plan describes.
2. The climate normals are the management plan's figures from its 2007 drafting, not a forecast.

## What the copy refuses to do

- It does not present the visit as a free-form drive into the desert, and it states no permit price or guide fee.
- It does not describe the chalk as sand or as limestone rubble; it names the formation and the mechanism.
- It does not turn the foxes into a feature.

## Checks run

- `npm run build`, `npm test` (620 pass), `npm run typecheck`, `npm run verify:export`
- local screenshots at 1280 and 390, then live screenshots after deploy
- Arabic scan: no Latin, no hyphenated numeric ranges, no tatweel, no Persian letter forms
