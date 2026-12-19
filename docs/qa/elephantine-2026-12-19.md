# Elephantine build-out, 2026-12-19

Place: `elephantine` (جزيرة إلفنتين), Aswan. The Nile island at the First Cataract that was a border post, a trading quay, a temple town and a granite quarry, and that still has two Nubian villages on it.

Before this pass the article had a one-line see blurb ("A Nile island beside Aswan with ancient remains and living communities") and a thin history, with no items. Both were replaced: history lead and 7 items, see lead and 6 items, English and Egyptian Arabic.

## Sources fetched and used

| Source | What it gave |
| --- | --- |
| https://en.wikipedia.org/wiki/Elephantine | the ancient name ꜣbw and the two naming explanations (shape like a tusk, or the rounded bank rocks), the position just downstream of the First Cataract at the border with Lower Nubia, the fort of about 3000 BC in the First Dynasty, the island as granite quarry, the temples of Satet and Khnum and their rebuilds, the triad and the Anuket debate, the Aramaic papyri and ostraca of 1893 to 1910 with the Yahweh temple destroyed in 410 BC, the collections and Berlin as the largest, the two nilometers with the 90 steps and the three numeral scripts, the Strabo correction on the Well of Eratosthenes, the German and Swiss excavation finds including the mummified ram of Khnum and the Calendar of Things, the 1822 demolition of the Thutmose III and Amenhotep III temples (marked unsourced in the reference), the dimensions of 1.6 kilometres by 450 metres, and the UNESCO listing with its odd fit |
| https://ar.wikipedia.org/wiki/جزيرة_إلفنتين | the Abu naming with the ivory-port explanation, the dimensions of about 1,500 metres by 500, the 5,800 residents overwhelmingly Nubian in the villages of Siyu and Kuti, their work in handicrafts, farming and tourism, the sandy streets and coloured houses, the four-temple sequence of Satet with its dates, the looted Khnum temple with only its two entrance columns left, the ram cemetery, and the chapels of the Elephantine governors including Heqaib |
| https://egymonuments.gov.eg/en/archaeological-sites/elephantine-1 | the ministry's own framing of the island as the gateway into Egypt for traders from Nubia, the houses, the Khnum and Satet temples, the nilometer, the museum with the German mission's finds, and the 1979 UNESCO inscription |
| https://egymonuments.gov.eg/ar/archaeological-sites/elephantine-1 | the same page in Arabic, used for the Arabic naming of the temples and the museum |
| https://whc.unesco.org/en/list/88/ | the Nubian Monuments from Abu Simbel to Philae inscription, cited for the listing the copy mentions |

## Structure

- History: the name and its two explanations; the position and what it made the island; the two temples and their rebuilds; the triad and the Anuket debate; the Jewish archive; the nilometers and the Eratosthenes correction; the 1822 demolition.
- See: the geography and the size disagreement; the living villages; the ruins at the southern tip; the nilometer; the museum; the crossing, the bank and the UNESCO framing.

## Care points

- The island's dimensions are a genuine conflict and are reported rather than smoothed: the English reference gives about 1.6 kilometres by 450 metres at the widest, the Arabic reference about 1,500 by 500. Both figures are in the copy, each attributed, and no verdict is given.
- The Well of Eratosthenes is a popular claim the English reference dismantles: Strabo's well was at Aswan, not Elephantine, and neither nilometer on the island suits the purpose. The copy carries the correction with the reference rather than repeating the legend.
- The 1822 demolition of the Thutmose III and Amenhotep III temples is marked unsourced in the English reference. The copy says so in the sentence itself, so the reader is not handed it as established fact.
- The Anuket genealogy is reported as debated, with both readings, and not resolved.
- The Aramaic archive is the island's least known layer and is given with its dates, its destruction in 410 BC and where the finds are, since the ministry's museum on the island is the only place a visitor can see any of it.
- Living town and ruins are kept in separate items: the villages of Siyu and Kuti with their residents and work come before the ruins, and the ruins are described as the southern tip rather than as the island.
- No prices and no hours. The ministry page carries both; neither is copied, and the copy tells the reader to check the current position instead.
- No mention of the island's hotels by name as a recommendation; the Old Cataract appears only as the orientation point the English reference uses to place the basin nilometer.

## Files and tests

- `src/lib/encyclopedia/articles.json`: history and see rebuilt, `sourceLabels` for all five URLs, `map` point added from the English reference coordinates, `reviewedAt` 2026-12-19.
- `src/lib/encyclopedia/governorate-profiles.json`: `aswan` → `elephantine` summary set to the see lead in both languages.
- `src/lib/atlas-places.json`: untouched; there is no atlas entry for this place, and the test pins that absence.
- `tests/elephantine-article.test.ts`: 14 assertions, including the size conflict, the Eratosthenes correction, the unsourced 1822 demolition, the villages and their numbers, the Anuket debate, the blurb equality and the Arabic scans.

Build and tests: `npm run build` clean, `npm test` 1163 pass, 0 fail.
