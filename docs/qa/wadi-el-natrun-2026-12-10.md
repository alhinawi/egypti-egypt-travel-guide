# Wadi El Natrun build-out, 10 December 2026

Place: Wadi El Natrun (`wadi-el-natrun`), Beheira governorate, the depression on the Cairo to Alexandria desert road.
Sources read for this pass: the Wikipedia page https://en.wikipedia.org/wiki/Wadi_El_Natrun, the Natron page https://en.wikipedia.org/wiki/Natron for what the mineral actually is, and the Monastery of Saint Macarius page https://en.wikipedia.org/wiki/Monastery_of_Saint_Macarius_the_Great, which has its own entry in this guide.

## What changed

- `src/lib/encyclopedia/articles.json` -> `wadi-el-natrun`
  - history: two lead paragraphs and five sourced items, English and Egyptian Arabic, replacing a one-line placeholder.
  - see: a lead and five items, English and Egyptian Arabic.
  - reviewedAt set to 2026-12-10.
- `src/lib/atlas-places.json` and `src/lib/encyclopedia/governorate-profiles.json` (`beheira` -> `key_places`): hero blurb replaced with the see lead in both languages; the profile summary keeps its sources.
- `tests/wadi-el-natrun-article.test.ts`: new guard, 8 tests.

## Why this place came next

The misleading-silence test. The page described a valley of living monasteries and said nothing about the natron that named the place, the glass industry it fed under Rome, or the fact that the monasteries are homes with rules rather than monuments. It also left a reader free to imagine empty desert, which this is not.

## Named-claimant notes

1. The area figures measure different objects: about 500 square kilometres for the depression in the geography literature, 688 square kilometres and 88,380 people for the administrative markaz in 2021.
2. The Saint-Exupéry crash site is a best identification, not a fixed point, and the link to The Little Prince is a claim about inspiration.

## What the copy refuses to do

- It does not present the monasteries as ruins or as a photo set, and it says each sets its own rules on dress, photography and hours.
- It states no prices and no opening hours; the access item says to check with the monastery before setting out.
- It does not call the lakes swimming water.

## Checks run

- `npm run build`, `npm test` (612 pass), `npm run typecheck`, `npm run verify:export`
- local screenshots at 1280 and 390, then live screenshots after deploy
- Arabic scan: no Latin, no hyphenated numeric ranges, no tatweel (the first draft used the "لـ" connector twice and was rewritten to "من X إلى Y"), no Persian letter forms
