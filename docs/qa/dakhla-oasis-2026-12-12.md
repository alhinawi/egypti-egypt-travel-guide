# Dakhla Oasis build-out, 12 December 2026

Place: Dakhla Oasis (`dakhla-oasis`), the inner oasis of the Western Desert, in New Valley Governorate.
Source read for this pass: https://en.wikipedia.org/wiki/Dakhla_Oasis.

## What changed

- `src/lib/encyclopedia/articles.json` -> `dakhla-oasis`
  - history: two lead paragraphs and five sourced items, English and Egyptian Arabic, replacing a three-line summary with no items.
  - see: a lead and five items, English and Egyptian Arabic.
  - reviewedAt set to 2026-12-12.
- `src/lib/atlas-places.json` and `src/lib/encyclopedia/governorate-profiles.json` (`new-valley` -> `key_places`): hero blurb replaced with the see lead in both languages; profile sources kept.
- `tests/dakhla-oasis-article.test.ts`: new guard, 8 tests.

## Why this place came next

The misleading-silence test, on the inhabited layers. The old page listed "Ayn Asil, Deir el-Hagar and al-Qasr" as if they were one monument from one period, which leaves out the thing that makes Dakhla different from Kharga: the medieval town is still lived in, and the clay archive at Balat is a working administration rather than a temple.

## Named-claimant note

1. The minaret at al-Qasr. The reference page says the Ayyubids built the fortified town in the twelfth century and then dates the minaret to 924 CE, which is earlier than the town it stands in. The page gives no explanation, so the note states both dates and says the page does not choose between them.

## What the copy refuses to do

- It does not present al-Qasr as a museum: it is a lived-in village, with the "a doorway is somebody's front door" line.
- It does not send anyone into a working excavation: the digs are named as working sites, some fenced, some guarded.
- It does not pretend the oasis is day-trippable: 350 kilometres from the Nile, 80 kilometres across, a car and a driver are not optional.
- No prices, no hours.

## Checks run

- `npm run build`, `npm test` (692 pass), `npm run typecheck`, `npm run verify:export`
- local screenshots at 1280 and 390, then live screenshots after deploy
- Arabic scan: no Latin, no hyphenated numeric ranges, no tatweel, no Persian letter forms
- the lead carries no years, so the timeline stays in the items (guard added)
