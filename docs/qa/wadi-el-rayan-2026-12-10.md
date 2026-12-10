# Wadi El Rayan build-out, 10 December 2026

Place: Wadi El Rayan (`wadi-el-rayan`), Fayoum governorate, the depression south-west of Fayoum city that holds Wadi al-Hitan on its north-western side.
Sources read for this pass: the Wikipedia page https://en.wikipedia.org/wiki/Wadi_El_Rayan, the Wadi El-Rayan Protected Area business plan of 2007 from the Egyptian Environmental Affairs Agency (https://www.eeaa.gov.eg/Uploads/Project/Files/20221211131315485.pdf), the Ramsar information sheet for site 2041 (https://rsis.ramsar.org/RISapp/files/RISrep/EG2041RIS.pdf), the BirdLife fact sheet for the site (https://datazone.birdlife.org/site/factsheet/6196-wadi-el-rayan-protected-area), the EOLSS chapter on the lakes (https://www.eolss.net/sample-chapters/C07/E2-08-60-01.pdf) and the Tutcetus page (https://en.wikipedia.org/wiki/Tutcetus).

## What changed

- `src/lib/encyclopedia/articles.json` -> `wadi-el-rayan`
  - history: two lead paragraphs and five sourced items, English and Egyptian Arabic, replacing a one-line placeholder.
  - see: a lead and five items, English and Egyptian Arabic.
  - reviewedAt set to 2026-12-10.
- `src/lib/atlas-places.json` and `src/lib/encyclopedia/governorate-profiles.json` (`fayoum` -> `key_places`): hero blurb replaced with the see lead in both languages; the profile summary keeps its sources.
- `tests/wadi-el-rayan-article.test.ts`: new guard, 8 tests.

## Why this place came next

The test is where a reader standing there is most misled by silence. At Wadi El Rayan the silence was loud: the page sold lakes and waterfalls and said nothing about the water being the governorate's farm drainage, about the falls being the spillway between two artificial lakes, or about the lower lake having no outlet. A visitor who swims there thinking it is a spring-fed oasis has been misled by the page, not by the place.

## Named-claimant notes

1. The Coptic salt lake Pilihēy: that it is this depression is an identification by Heuser (1929) and Timm (1988), not a certainty.
2. The canal and tunnel lengths: 7 km and 7.7 km in one account, 9 and 8 in another, 5.9 plus 5 in a third. The page gives the shape of the work and leaves the numbers with their sources.
3. The falls: the park's own business plan calls them the only waterfalls in Egypt, the reference page calls them the largest. Both are claims about a spillway, not measurements.
4. The wildlife counts: the wetland survey counts 11 reptiles, 9 mammals and 39 birds, the park plan counts 14 reptiles, 24 mammals and 174 birds, because they cover different ground.

## What the copy refuses to do

- It does not call the water natural, and it says plainly that swimming and fishing are the park's decision.
- It states no hours and no ticket price; the access item says to check the current position with the park.
- It does not promise wildlife sightings.

## Checks run

- `npm run build`, `npm test` (604 pass), `npm run typecheck`, `npm run verify:export`
- local screenshots at 1280 and 390, then live screenshots after deploy
- Arabic scan: no Latin, no hyphenated numeric ranges, no tatweel, no Persian letter forms
