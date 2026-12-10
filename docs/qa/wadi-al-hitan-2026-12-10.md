# Wadi al-Hitan build-out, 10 December 2026

Place: Wadi al-Hitan (`wadi-al-hitan`), Fayoum governorate, inside the Wadi El Rayan protected area, about 150 km south-west of Cairo.
Sources read for this pass: https://en.wikipedia.org/wiki/Wadi_El_Hitan (read 10 December 2026), with the UNESCO listing page https://whc.unesco.org/en/list/1186/ cited alongside it.

## What changed

- `src/lib/encyclopedia/articles.json` -> `wadi-al-hitan`
  - history: three paragraphs in English and Egyptian Arabic, replacing the three-sentence placeholder. Covers the valley and the 2005 World Heritage inscription; the Eocene rocks and the three formations; Basilosaurus, Dorudon and what the skeletons kept; the other fauna including the 2021 pelican; the 1902 find, the eighty years of neglect, the 1980s four-wheel drive years and the collectors; the park as it is now; Garet Gohannam.
  - history items: five, bilingual and sourced. The 1902 find and the long neglect; the collectors and the conservation that followed; the whale skeletons and what they show; the burrow layer and its reinterpretation; the 2007 Belgian diplomats incident.
  - see: a lead and five items that say there is no monument here, how the visit works, what to look at on the ground, the mountain at sunset, and how not to damage the site.
  - reviewedAt set to 2026-12-10.
- `src/lib/atlas-places.json` and `src/lib/encyclopedia/governorate-profiles.json` (`fayoum` -> `key_places`): hero blurb replaced with the article's see lead in both languages, and the summary keeps its `sources` array, now carrying both pages.
- `tests/wadi-al-hitan-article.test.ts`: new guard, 8 tests.

## Named-claimant notes

1. The white layer in the cliffs: long read as fossil mangrove roots, now read as animal burrows. The note names the 2018 authors (Gee, Sander, Peters, El-Hennawy, Antar, Zalmout and Gingerich) and says the reading is published work rather than a settled textbook line.
2. The July 2007 incident: the Egyptian government's account of ten million dollars of damage against the Belgian government's denial, both on the record, neither tested, unresolved. The note says plainly that nothing should be read as a finding against either side.
3. The visitor figure: about a thousand a year comes from the protected-area literature, and the note tells the reader to treat it as an order of magnitude rather than a current count.
4. The wildlife list is the park's own, with some wider counts marked as uncited on the reference page, so the copy names only animals a visitor might actually meet.

## What the copy refuses to do

- It does not sell the site as a monument, and it does not state hours or prices.
- It tells the reader to stay on the walkways and not to take a fossil home, because collection is what damaged the site in the first place.

## Checks run

- `npm run build`, `npm test`, `npm run typecheck`, `npm run verify:export`
- local screenshots at 1280 and 390, then live screenshots after deploy

## Revision after review, same day

The first version of the lead summarised the chronology and the history items then restated it, so the 1902 find and the four-wheel-drive years appeared twice within one screen. The lead now carries only what the place is and why the science matters, in two paragraphs, and the items own the timeline. The species measurements and the wider fauna list moved down into the third item so the lead does not restate them either. The landscape and wildlife lines (Garet Gohannam, the fennec foxes) were already in the see items, so they came out of the history lead; a test now holds that split. Arabic was rewritten in the same shape rather than patched.
