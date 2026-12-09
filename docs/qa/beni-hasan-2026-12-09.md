# Beni Hasan build-out, 9 December 2026

Place: Beni Hasan (`beni-hasan`), Minya governorate, east bank, about 20 km south of Minya.
Sources read for this pass: https://en.wikipedia.org/wiki/Beni_Hasan (read 9 December 2026); the site's ministry page https://egymonuments.gov.eg/en/archaeological-sites/beni-hasan/ is cited for the visitor-facing side.

## What changed

- `src/lib/encyclopedia/articles.json` -> `beni-hasan`
  - history: three paragraphs in English and Egyptian Arabic, replacing the two-sentence placeholder. Covers the setting on the east bank and the terrace halfway up the cliff; the Oryx nome and its capital Hebenu (Zawyet Sultan); Menat Khufu, which nobody has located; the chronological range from the late Old Kingdom to the Middle Kingdom; the 39 rock-cut tombs split 13 and 26 by a break in the terrace; the lower cemetery's 900 shaft tombs; the hereditary nomarchs and the change under Senusret III; the painted subjects; the Aamu procession in BH3; the wrestling cycles in BH15 and BH17; and Hatshepsut's temple to Pakhet in the wadi.
  - history items: five, bilingual and sourced. The Oryx nome and the end of the great provincial tombs; the Aamu procession and its 15 against 37; the wrestling cycles; Garstang's 888 lower-cemetery burials and the Macquarie tracing project; the nineteenth-century recorders and the present condition of BH14.
  - see: a lead and five items that put the terrace in relation to the village at the foot and say what a visitor actually gets.
  - reviewedAt set to 2026-12-09.
- `src/lib/atlas-places.json` and `src/lib/encyclopedia/governorate-profiles.json` (`minya` -> `key_places`): hero blurb replaced with the article's see lead in both languages, and the summary keeps its `sources` array.
- `tests/beni-hasan-article.test.ts`: new guard, 8 tests.

## Named-claimant notes

1. The end of the big provincial tombs: the common reading is that Senusret III broke the power of the local families; a caution the reference page cites under the name Connor holds that the pattern may reflect what evidence survived and a change in how power was expressed.
2. The Aamu scene contradicts its own caption: fifteen figures painted, thirty-seven recorded in the text. Both numbers stay, and neither is treated as the correction of the other.
3. Condition, not a date: the reference page records that the BH14 paintings are degraded by time, human intervention, weather and salt, with some details obliterated.

## Access

The reference page lists four tombs as open (Amenemhat, Khnumhotep II, Baqet III, Khety) and describes access as limited. The copy says to check the position on the day rather than relying on the page. No hours or prices are stated.

## Arabic

Tomb numbers are given by owner in the Arabic copy, not as BH codes, so the Arabic carries no Latin fragments, no hyphenated numeric ranges and no tatweel.

## Checks run

- `npm run build`, `npm test`, `npm run typecheck`, `npm run verify:export`
- local screenshots at 1280 and 390, then live screenshots after deploy
