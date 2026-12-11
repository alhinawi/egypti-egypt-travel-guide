# Kharga Oasis build-out, 11 December 2026

Place: Kharga Oasis (`kharga-oasis`), the southernmost and largest of Egypt's western oases, and the capital of New Valley.
Source read for this pass: https://en.wikipedia.org/wiki/Kharga_Oasis.

## What changed

- `src/lib/encyclopedia/articles.json` -> `kharga-oasis`
  - history: two lead paragraphs and five sourced items, English and Egyptian Arabic, replacing a two-sentence summary with no items.
  - see: a lead and five items, English and Egyptian Arabic.
  - reviewedAt set to 2026-12-11.
- `src/lib/atlas-places.json` and `src/lib/encyclopedia/governorate-profiles.json` (`new-valley` -> `key_places`): hero blurb replaced with the see lead in both languages; profile sources kept.
- `tests/kharga-oasis-article.test.ts`: new guard, 8 tests.

## Why this place came next

The misleading-silence test, on the archaeology. The old page said the oasis was the Southern Oasis and the New Valley capital, which tells a visitor nothing about the two things they would come for: Hibis two kilometres out of town and El Bagawat, plus the chain of Roman forts that is the actual reason the oasis has a history. It also never says the sites are spread across a 160-kilometre depression and need a car.

## Named-claimant note

1. The iron in Tutankhamun's dagger. A 2016 study matched the blade's metal proportions to a meteorite found near the oasis and named after it, and the reference page says the iron was presumably from the same meteor shower. The note keeps that word and treats the link as a published inference about metal composition, not a fact about where the iron came from.

## What the copy refuses to do

- It does not send anyone to look for the meteorite: there is nothing on site.
- It does not promise the fort sites are maintained: Hibis has a gate and a guardian, Umm El Dabadib and the rest are mud brick in open desert.
- It says plainly that the old town is gone and that there is no train, after the 1996 line was decommissioned.
- No prices, no hours.

## Checks run

- `npm run build`, `npm test` (684 pass), `npm run typecheck`, `npm run verify:export`
- local screenshots at 1280 and 390, then live screenshots after deploy
- Arabic scan: no Latin, no hyphenated numeric ranges, no tatweel, no Persian letter forms
- the lead carries no years, so the timeline stays in the items (guard added)
