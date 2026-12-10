# Siwa Oasis build-out, 10 December 2026

Place: Siwa Oasis (`siwa-oasis`), Matrouh governorate, Western Desert.
Source read for this pass: https://en.wikipedia.org/wiki/Siwa_Oasis (read 10 December 2026).

## What changed

- `src/lib/encyclopedia/articles.json` -> `siwa-oasis`
  - history: three paragraphs in English and Egyptian Arabic, replacing the three-sentence placeholder. Covers the depression and its water, the names and the unsettled etymology, the oracle of Amun and Alexander, the medieval Berber record from al-Bakri to al-Maqrizi, Browne's 1792 visit, the 1820 annexation, the Sanusiyya years, both world wars, Shali and the 1926 rains, and the road that ended the isolation.
  - history items: five, bilingual and sourced. The three readings of the name; the oracle and the court historians' account; Shali's kershif construction and collapse; the camel-track economy and the 1980s road; the modern political layer from Muhammad Ali to the 1942 puppet government.
  - see: a lead and five items that say what the place is and how to behave in it: Shali, the oracle remains at Aghurmi and Umm Ubeida, Gebel al-Mawta, the springs and salt lakes, and the local rules with the Siyaha festival corrected.
  - reviewedAt set to 2026-12-10.
- `src/lib/atlas-places.json` and `src/lib/encyclopedia/governorate-profiles.json` (`matrouh` -> `key_places`): hero blurb replaced with the article's see lead in both languages, and the summary keeps its `sources` array.
- `tests/siwa-oasis-article.test.ts`: new guard, 8 tests.

## Named-claimant notes

1. The name: Champollion through Coptic, Basset through a Berber tribal name, Ilahiane (following Chafik) through the Shilha word for a bird of prey and so to Amun-Ra. All three stay; none is chosen.
2. Alexander and the oracle: the claim that the oracle named him divine and pharaoh is his own court historians' account, and the reference page says his motives remain contested.
3. The Siyaha festival: the name is often read as being about tourism, and the page records that it predates tourism and is a reconciliation feast.
4. Shali is unstable ground: deep cracks in the surface and in the walls, so the copy says to keep to the marked ways and stay off the walls.

## Editorial note

The reference page carries a long section on historical Siwan sexual customs. It is not reproduced here: it is not what a visitor needs in order to behave well in the oasis, and the page itself records that the record on it is contested locally. What the see layer does carry is the practical etiquette that matters on the ground: dress, asking before photographs, and leaving the palms and salt flats alone.

## Checks run

- `npm run build`, `npm test`, `npm run typecheck`, `npm run verify:export`
- local screenshots at 1280 and 390, then live screenshots after deploy
