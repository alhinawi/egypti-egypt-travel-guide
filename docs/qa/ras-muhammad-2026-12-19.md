# Ras Muhammad build-out, 2026-12-19

Place: `ras-muhammad-national-park` (محمية رأس محمد), South Sinai. The headland at the southern tip of Sinai where the Gulf of Suez and the Gulf of Aqaba meet, protected since 1983.

Before this pass the article had a one-line see blurb and no history items. Both were replaced: history lead and 6 items, see lead and 7 items, English and Egyptian Arabic.

## Sources fetched and used

| Source | What it gave |
| --- | --- |
| https://en.wikipedia.org/wiki/Ras_Muhammad_National_Park | the Cape of Muhammad naming and the bearded-profile explanation, Poseidion in antiquity, the protection from fishing with dynamite and knives and the 1983 EEAA reserve, the 480 square kilometres split 135 land and 345 water, Tiran and Sanafir as former park islands, the three-plate junction and the seismicity, the land cracks with their measurements, the reef and coral counts, the dive sites and the Thistlegorm, the wildlife counts and the turtles, and the 12 kilometre distance from Sharm |
| https://ar.wikipedia.org/wiki/محمية_رأس_محمد | the 12 kilometre distance and the two gulfs, the eastern edge as a rock wall with coral, the mangrove channel separating the peninsula from the island of al-Ba'ira at about 250 metres, the Nubian ibex and the nocturnal animals, the herons and gulls, the fossils, and the habitats the reserve was declared for |
| https://sis.gov.eg/Story/1051/Ras-Mohamed--Park?lang=en-us | the park as a marine reserve of 480 square kilometres managed by the Egyptian Environmental Affairs Agency, established 1983, the boundary line it gives, the coral and fish counts, and the migratory-bird bottleneck with the white stork |
| https://www.experienceegypt.eg/en/city/16/sharm-al-sheikh | the tourism authority's framing of the Sharm strip and the park as part of the Red Sea Riviera |

## Structure

- History: the name; the Greek name; why protection came; the size and the boundaries; the two islands that left; the geology and the cracks.
- See: the distance and the town base; the reef and its extent; the dive sites by name; the mangrove channel; the counted wildlife; the birds; the desert interior.

## Care points

- The mangrove channel length is a real conflict: 1.16 kilometres in the English reference, about 250 metres in the Arabic one. Both are in the copy, each attributed, and no verdict is given.
- The state information service's boundary sentence names the Gulf of Suez at both ends of the line, once for a point opposite the Qad Ibn Haddan lighthouse and once for the Nabq boundary, which the other sources do not do; the copy reports the line as that page gives it and says so, rather than tidying it.
- The protection history is told as damage first and rule second, because the English reference records dynamite and knives as the reason, not an abstract conservation principle.
- Tiran and Sanafir are carried as former park islands, with the cession to Saudi Arabia, because it explains why the water area is the figure it is.
- The desert interior is given as a guided half day, not as a wander from the car park.
- No prices and no hours: the park entrance arrangements are left as their own question, and the copy tells the reader to check the current position.
- The state information service page carries an image served over http; nothing from it is used, and no http URL appears in the article's sources.

## Files and tests

- `src/lib/encyclopedia/articles.json`: history and see rebuilt, `sourceLabels` for all four URLs, `map` point added from the English reference coordinates, `reviewedAt` 2026-12-19.
- `src/lib/encyclopedia/governorate-profiles.json`: `south-sinai` → `ras-muhammad-national-park` summary set to the see lead in both languages.
- `src/lib/atlas-places.json`: untouched; there is no atlas entry for this place, and the test pins that absence.
- `tests/ras-muhammad-article.test.ts`: 15 assertions, including the mangrove length conflict, the boundary line, the island cession, the named dive sites, the bird bottleneck, the blurb equality and the Arabic scans.

Build and tests: `npm run build` clean, `npm test` 1178 pass, 0 fail.
