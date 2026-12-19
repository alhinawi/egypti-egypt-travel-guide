# Marsa Alam build-out, 2026-12-19

Place: `marsa-alam` (مرسى علم), Red Sea. The southern Red Sea resort town built in the 1990s, with a reef coast in front of it and a Bedouin and mining desert behind it.

Before this pass the article had a one-line see blurb and no history items. Both were replaced: history lead and 6 items, see lead and 6 items, English and Egyptian Arabic.

## Sources fetched and used

| Source | What it gave |
| --- | --- |
| https://en.wikipedia.org/wiki/Marsa_Alam | the name as anchorage mountain, the Red Sea Governorate location, the elevation of 18 metres in the infobox against about 60 in the text, the 1995 development by the Kuwaiti Al-Kharafi Group and the 2003 airport, the Egyptian Maldives nickname, the area and population figures in both places they appear, Abu Dabbab's reported wildlife, kitesurfing and safaris, the emerald mines and the Temple of Seti I at Khanais, and the Wadi El Gemal park figures with its zones, Mount Hamata and the sooty falcon |
| https://ar.wikipedia.org/wiki/مرسى_علم | the airport's construction from 1999 with commercial flights in 2001 and the official opening in 2003, its capacity and the 120 kilometres of coast it serves, the Ababda and Bishariya population and their livelihoods, the Sukari gold mine with its concession and investment, the three villages of Bernice, Abu al-Hasan al-Shazli and Abu Ghosoun, and the 38,433 square kilometres and 5,583 population figures |
| https://www.experienceegypt.eg/en/city/21/marsa-alam- | the tourism authority's framing of the coast: the dugong at Abu Dabbab, the mangroves, the dolphins and the kitesurfing |

## Structure

- History: the name and the site; the 1990s town and the airport; the Ababda and Bishariya; the mining hinterland; the numbers that do not agree; the three villages.
- See: Abu Dabbab and the dugong; Wadi El Gemal; the wind and the safaris; the desert side; the villages; what kind of coast this is.

## Care points

- The figures are a genuine mess and are reported rather than tidied: the English reference gives 14,184 square kilometres in its infobox against 38,433 in its own geography section, which the Arabic reference also gives; the population appears as 9,001 for 2021, about 11,497 in the same English text, and 5,583 for 2024 in the Arabic infobox. All are in the copy with their source and year, and no verdict is given.
- The elevation disagrees inside one reference: 18 metres in the infobox, about 60 in the text. Noted in the sentence.
- The Wadi El Gemal park's parts, 4,770 land plus 2,100 sea, do not sum to the 7,450 total the same reference gives. The copy says so rather than quietly fixing it.
- The Bedouin population section exists only in the Arabic reference, and the copy says that explicitly instead of presenting it as a general fact.
- Abu Dabbab's wildlife is given as what visitors report and what the tourism authority describes, not as a guarantee, and the copy says so.
- The Egyptian Maldives line is carried as a marketing nickname and read honestly, so the article does not sell a resort strip as a discovery.
- Living facts stay with the town: the villages are described as belonging to the town administratively but not to its economy, and the resort strip is described as a strip.
- No prices and no hours. Wadi El Gemal, the mines and the temples are left as their own arrangements rather than as stops on the way to the beach.
- Wadi El Gemal has its own built-out entry in this guide; the see layer points at it as a separate day and does not repeat its content.

## Files and tests

- `src/lib/encyclopedia/articles.json`: history and see rebuilt, `sourceLabels` for all three URLs, `map` point kept from the English reference coordinates, `reviewedAt` 2026-12-19.
- `src/lib/encyclopedia/governorate-profiles.json`: `red-sea` → `marsa-alam` summary set to the see lead in both languages.
- `src/lib/atlas-places.json`: untouched; there is no atlas entry for this place, and the test pins that absence.
- `tests/marsa-alam-article.test.ts`: 15 assertions, including the area and population spread, the elevation disagreement, the park arithmetic, the dugong caveat, the blurb equality and the Arabic scans.

Build and tests: `npm run build` clean, `npm test` 1208 pass, 0 fail.
