# Luxor Temple build-out, 2026-12-18

Place: `luxor-temple` (معبد الأقصر), Luxor. The east-bank temple of Ipet-resyt, in the middle of the modern city.

Before this pass the article had a two-line history and a 49-character see line, with no items. Both were replaced: history lead and 7 items, see lead and 6 items, English and Egyptian Arabic.

## Sources fetched and used

| Source | What it gave |
| --- | --- |
| https://egymonuments.gov.eg/en/monuments/luxor-temple/ | Ipet-resyt and the southward position three kilometres from Karnak, the processional way with sphinxes, the northward axis and the reason for it, the Opet Festival, the Hatshepsut shrine as the oldest structure, Amenhotep III's core and the Divine Birth scenes, the Great Colonnade of two rows of seven columns finished under Tutankhamun and Horemheb, Ramesses II's courtyard, pylon, colossal statues and the pair of 25 metre obelisks with one moved to Paris in 1836, the Roman camp and the Diocletian paintings over plaster |
| https://egymonuments.gov.eg/ar/monuments/luxor-temple/ | the same page in Arabic, used for the Arabic source label and to check the ministry's own Arabic wording |
| https://en.wikipedia.org/wiki/Luxor_Temple | the temple dedicated to the renewal of kingship rather than a cult god, the Epigraphic Survey's royal ka reading, the sandstone from Gebel el-Silsila, the obelisk illusion, the Opet Festival's two readings, the Mut chapel becoming a Tetrarchy chapel and then a church, the medieval settlement and the 14.5 to 15 metre rubble hill, Maspero from 1884 and the sporadic work until 1960, the working mosque, the UNESCO reference 87-002 |
| https://ar.wikipedia.org/wiki/معبد_الأقصر | Amenhotep son of Hapu as architect, the Hatshepsut and Thutmose III chapels rebuilt by Ramesses II, the pylon at 24 metres with the Kadesh reliefs and the Twenty-Fifth Dynasty additions, the birth room, the north-south axis and the sphinx road, the reason Amenhotep III needed the divine birth |
| https://whc.unesco.org/en/list/87/ | the 1979 inscription of Ancient Thebes with its Necropolis and UNESCO's own description of Luxor among the Theban monuments |

The ministry page also carries opening hours and ticket prices. None of it is in the copy, and the test blocks price and clock-time markers.

## Structure

- History: the name and the purpose; who built what; Amenhotep III's theological core; Ramesses II and the entrance; the Opet Festival and the axis; the Roman camp and the church; the buried temple and its excavation.
- See: the axis and the sphinx road; the pylon and the obelisks; the Great Colonnade; the dark rooms at the back; the mosque; the Roman paint.

## Care points

- The purpose is given with its two readings and no verdict: the renewal of kingship in the English reference's general account, and the Epigraphic Survey's more specific argument for the cult of the royal ka, against the older reading of the Opet Festival as a fertility rite for Amun-Ra and the pharaoh. The copy says the readings are given as they stand.
- The Arabic reference's motive for Amenhotep III (legitimacy and the priests of Amun) is attributed to that reference, not presented as settled.
- The obelisks are given as the ministry has them, 25 metres, with the Paris one dated to 1836; the English reference's note that the two were never equal in height and were laid out to look it is kept because it is the kind of detail a visitor can check.
- The pylon height differs between references, 24 metres in the Arabic one and no figure in the ministry's; only the 24 is stated, and it is attributed in context to the Arabic reference's description.
- The mosque is the fact that carries the "living town" rule: it is a working mosque inside the temple that the excavation never removed, and the copy uses it to explain why the building survived as a building.
- No prices, no hours. The copy also does not promise the evening lighting or the sound and light show, since nothing fetched establishes a schedule.
- UNESCO is cited for the inscription only, with the reference number 87-002 in the English copy; the Arabic copy omits the number, because the Arabic scan forbids hyphenated digit runs and the number is not needed in a sentence.

## Files and tests

- `src/lib/encyclopedia/articles.json`: history and see rebuilt, `sourceLabels` for all five URLs, `map` point added from the English reference coordinates, `reviewedAt` 2026-12-18.
- `src/lib/encyclopedia/governorate-profiles.json`: `luxor` → `luxor-temple` summary set to the see lead in both languages.
- `src/lib/atlas-places.json`: untouched. Luxor Temple has no atlas entry, only the Luxor profile key place, so the blurb sync applied once; the test asserts that absence.
- `tests/luxor-temple-article.test.ts`: 13 assertions, including the two readings of the temple's purpose, the obelisk dates, the burial and excavation numbers, the mosque, the blurb equality, the no-prices rule and the Arabic scans.
- The stub's claim that the temple "developed mainly under New Kingdom rulers including Amenhotep III and Ramesses II" is now carried by the actual building sequence, and the stub's mention of Roman and Christian layers is now the Roman camp item and the Mut chapel sequence.

Build and tests: `npm run build` clean, `npm test` 1097 pass, 0 fail.
