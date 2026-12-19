# Lake Bardawil build-out, 2026-12-19

Place: `lake-bardawil` (بحيرة البردويل), North Sinai. The hypersaline lagoon on the north Sinai shore, with the Zaranik reserve at its eastern end and a working fishery on it.

Before this pass the article had a one-line see blurb and no history items. Both were replaced: history lead and 6 items, see lead and 6 items, English and Egyptian Arabic.

## Sources fetched and used

| Source | What it gave |
| --- | --- |
| https://en.wikipedia.org/wiki/Lake_Bardawil | the very saline lagoon on the north Sinai coast and its place among the three major Sinai lakes, the three sabkhas between Port Said and Rafah, the 30 by 14 kilometre dimensions and the 59,500 hectare surface with the Ramsar designation of 9 September 1988 and reference 407, the 3 metre depth and the sandbar, the shrinking into playa or sabkha, the six habitats, the 30 percent share of Sinai's Mediterranean species, the little tern and the threatened flora with four endemics, the sea turtles and bottlenose dolphins with the mortality concern, the Zaranik insect and waterbird note, the Pi-Hahiroth and Serbonian Bog suggestions, the Baldwin I naming, and the First World War canal attempt |
| https://ar.wikipedia.org/wiki/بحيرة_البردويل | the Bir al-Abd administrative setting, the 90 kilometre length, 22 kilometre width and 700 square kilometre area, the same 3 metre depth and sandbar, and the fishery production of 2,000 to 3,000 tons reaching 4,000 tons in 2021 |
| https://www.sis.gov.eg/Story/171927/North-Sinai?lang=en | the Zaraniq reserve as 250 square kilometres including the eastern part of the lake, its three boundaries, the Kentish plover breeding note, and the fish on the governorate emblem as the reference to fishing in the Mediterranean and the lake |

## Structure

- History: what kind of water this is; the measurements; the sandbar and the depth; the Crusader name; the older names; the two modern uses of the water.
- See: the reserve and its edges; the birds; the habitats; the animals in the water; the fishery; the expectation.

## Care points

- The dimensions are a real conflict and are reported: about 30 by 14 kilometres with 59,500 hectares in the English reference against about 90 by 22 with 700 square kilometres in the Arabic one. Both are in the copy with their source, and no verdict is given.
- The Pi-Hahiroth identification and the Serbonian Bog suggestion are carried as what their writers propose, not as facts about the lake.
- The Baldwin I naming is given with the death at El-Arish in 1118, which is the whole of the connection, and the copy says so.
- The turtle mortality is stated with the study's own framing, and the copy turns it into a rule for the visit rather than a warning against going.
- The lake is framed as one to look at rather than swim in, because both references describe it as shallow, hypersaline and shrinking.
- Living facts are kept separate: the fishery and its tonnage sit in their own item, and the Bir al-Abd setting and the Arish to Qantara road are given as the practical geography.
- No prices and no hours.
- The Zaranik boundaries come from the state information service and are attributed to it, since the English reference does not give them.

## Files and tests

- `src/lib/encyclopedia/articles.json`: history and see rebuilt, `sourceLabels` for all three URLs, `map` point kept from the English reference coordinates, `reviewedAt` 2026-12-19.
- `src/lib/encyclopedia/governorate-profiles.json`: `north-sinai` → `lake-bardawil` summary set to the see lead in both languages.
- `src/lib/atlas-places.json`: `lake-bardawil` description set to the see lead in both languages, since this place holds an atlas entry.
- `tests/lake-bardawil-article.test.ts`: 14 assertions, including the dimension conflict, the suggested identifications, the reserve boundaries, the turtle framing, the fishery figures, the blurb equality in both files and the Arabic scans.

Build and tests: `npm run build` clean, `npm test` 1249 pass, 0 fail.
