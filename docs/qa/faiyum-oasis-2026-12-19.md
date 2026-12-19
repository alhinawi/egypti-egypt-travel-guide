# Faiyum Oasis build-out, 2026-12-19

Place: `faiyum-oasis` (واحة الفيوم / منخفض الفيوم), Fayoum. The depression west of the Nile that the Bahr Yussef fills, the one oasis in Egypt fed by the river rather than by springs.

Before this pass the article had a two-line history and a one-line see blurb, with no items. Both were replaced: history lead and 8 items, see lead and 7 items, English and Egyptian Arabic.

## Sources fetched and used

| Source | What it gave |
| --- | --- |
| https://en.wikipedia.org/wiki/Faiyum_Oasis | the basin as a depression west of the Nile with the Bahr Yussef draining into Lake Moeris, the size estimate between 1,270 and 1,700 square kilometres, the canal at 24 kilometres from El Lahun, the lake first recorded around 3000 BC with Neolithic settlements and Crocodilopolis on the ridge, the 2300 BC widening of the canal with its three purposes, the Twelfth Dynasty reservoir and the classical impression of a dug lake, the lake let go from 230 BC, the nome name Atef-Pehu with Shedyt, Crocodilopolis and the Arsinoe renaming (flagged as needing a source), the earliest farming in Egypt, the Twelfth Dynasty and Ptolemaic building, the Roman breadbasket, the Sobek cult with the five villages, the mummy portraits and their technique, the later contraction with Karanis and the papyri, the 1910 cultivation figures and the Aswan Low Dam years |
| https://ar.wikipedia.org/wiki/منخفض_الفيوم | the structural and erosion explanation of the depression, the 1,700 square kilometres, the Lahun gap and the Nile silt, the lake at 45 metres below sea level, the three escarpments with their heights, the mesas at Qarat al-Gindi, al-Harsha and al-Faras, and Gebel Qatrani with its basalt cap and the Qasr al-Sagha escarpment |
| https://www.sis.gov.eg/Story/68572 | the governorate 90 kilometres south-west of Cairo, its place among the governorates of northern Upper Egypt, the 445,210 feddans of cultivated land and the crops |

## Structure

- History: the erosion that made the hollow; the lake and the first settlements; the canal and what it was for; the names; farming and the Roman breadbasket; Sobek and the priests; the portraits and the contraction; the modern numbers.
- See: the ring and the water; the lake; the town at the edge; Karanis; the portraits as a museum stop; the escarpments and the mesas; the neighbours.

## Care points

- The basin's size is a genuine difference and it is reported rather than smoothed: the English reference estimates between 1,270 and 1,700 square kilometres, the Arabic one gives 1,700. Both are in the copy, each attributed.
- The Arsinoe renaming is marked in the English reference as needing a source; the copy says so in the sentence.
- The lake is given as salt water now and fresh water in prehistory, which is the point most summaries lose.
- Karanis is carried with the English reference's own warning that recent redevelopment has greatly reduced the archaeological features, so the reader is not sold a reconstructed town.
- The portraits are placed in museums rather than in the fields, which is where a visitor actually meets them.
- Wadi al-Hitan and Wadi el-Rayan have their own built-out entries in this guide; the see layer points at them and does not repeat them.
- Living facts stay with the town: the basin is described as a district to drive through with stops, not a site with a gate.
- No prices and no hours anywhere in the copy.
- The 1910 figures are carried as the Encyclopaedia Britannica eleventh edition through the English reference, with the year attached, not as current conditions.

## Files and tests

- `src/lib/encyclopedia/articles.json`: history and see rebuilt, `sourceLabels` for all three URLs, `map` point kept from the English reference coordinates, `reviewedAt` 2026-12-19.
- `src/lib/encyclopedia/governorate-profiles.json`: `fayoum` → `faiyum-oasis` summary set to the see lead in both languages.
- `src/lib/atlas-places.json`: `faiyum-oasis` description set to the see lead in both languages, since this place does hold an atlas entry.
- `tests/faiyum-oasis-article.test.ts`: 15 assertions, including the size difference, the flagged renaming, the canal and lake figures, the Karanis warning, the escarpment heights, the blurb equality in both files and the Arabic scans.

Build and tests: `npm run build` clean, `npm test` 1193 pass, 0 fail.
