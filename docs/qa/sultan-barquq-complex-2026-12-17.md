# Sultan Barquq complex build-out, 17 December 2026

Place: Madrasa and Khanqah of Sultan al-Zahir Barquq (`sultan-barquq-complex`), Bayn al-Qasrayn, Al-Muizz Street, Cairo.

Sources read:
- https://egymonuments.gov.eg/en/monuments/madrasa-and-khanaqah-of-sultan-al-zahir-barquq (ministry entry: the 786 to 788 AH, 1384 to 1386 dates, the four schools, the mosque and the Sufi khanqah, the dome with his father, wives and sons, the courtyard and four iwans with the south-eastern qibla iwan, its marble mihrab, wooden pulpit, Qur'an chair and muezzin's bench, the service spaces, the minaret above the entrance, the cursive inscriptions, coloured marble and the qibla iwan ceiling, and the combined ticket)
- https://egymonuments.gov.eg/ar/monuments/madrasa-and-khanaqah-of-sultan-al-zahir-barquq (the same facts in Arabic, with the service list and the combined ticket's coverage)
- https://en.wikipedia.org/wiki/Funerary_complex_of_Sultan_Barquq (Barquq's purchase and rise, the Burji name, the marriage to Baghdad Khatun, the Bayn al-Qasrayn site, the khan demolished for the build and the paid workers, the waqf's 125 students and sixty Sufis, al-Tuluni and Jarkas al-Khalili, the facade and its inscriptions, the bronze doors, the vestibule, the courtyard and four iwans, the wooden roof, the floor mosaics, the mausoleum and Fatima's tomb, Barquq's burial elsewhere, the 1893 dome, the thefts, and the 1970s use as a shelter)
- https://ar.wikipedia.org/wiki/مسجد_ومدرسة_الظاهر_برقوق (the Khan al-Zakat purchase on 12 Rajab 786 and the foundation stone, the al-Ajali stones, the 1386 opening with the banquet and the first Friday prayer, the dome's burials, the minaret's three tiers and thirty metres, the portal's marble, the silver-inlaid bronze doors, the vestibule dome, the qibla iwan and its gilded ceiling, the khanqah cells, the 1893 dome and 1896 fountain, the Jaqmaq pulpit, and Barquq's 1399 death and burial in the Mamluks' desert)
- https://www.archnet.org/sites/2217 (Barquq's legitimation through the Bahri legacy and the marriage, al-Tuluni and the family of court architects, Jarkas al-Khalili's name in the inauguration inscription, the facade as a continuous wall of competing monuments, Rogers on the complex setting Cairene decoration for 1400 to 1450, the octagonal carved minaret shaft, the blazon on cheap materials, and Behrens-Abouseif on the waqf's rab' and bayt vocabulary and the Sufi programme inside a madrasa)

## What changed
- `articles.json` -> `sultan-barquq-complex`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-17; `sourceLabels` added for all five URLs. The stub's see lead ("Architectural details worth looking for, subject to current visitor access") and its three generic items were replaced. The existing nearby, eat, buy, wear, weather and photos blocks are unchanged. The article has no `visiting` block and none was added, because the ministry's own page carries the hours and the combined ticket and the copy points at it.
- `tests/sultan-barquq-complex-article.test.ts`: 11 tests.
- No atlas entry and no governorate-profile entry exist for this place, so neither `atlas-places.json` nor `governorate-profiles.json` was touched.

## Why this place
The stub gave the dates and the four functions and then told the visitor to look for a courtyard, a mihrab and a minaret. The interesting thing about this building is why it exists in that spot and what it was arguing: a mamluk with no inherited claim building next door to the two sultans he had displaced, with the marble, the bronze and the wooden ceiling doing the arguing. The history is built on that, and the see section walks a visitor in the order the building was designed to be met.

## Care taken
- **The burial is not tidied into the dome.** The ministry says the dome holds Barquq's father, some of his wives and his sons; the English reference says it holds one of his daughters, Fatima, and that Barquq moved his father's remains in when the complex was finished; both agree he died in 1399 and was buried elsewhere, with the Arabic reference naming the Mamluks' desert and the tomb his son Faraj built there. All of it is in the copy with its sources and nothing is resolved.
- **Nineteenth-century work is labelled as such.** The dome rebuilt in 1893 and the courtyard fountain's dome of 1896 are given as committee work, and the see copy tells the visitor not to read the fountain as Mamluk.
- **The pulpit is not presented as original.** The Arabic reference records that the present pulpit was added by Sultan Jaqmaq with his name on it, and the English reference records the original minbar being stolen and replaced and the 2012 and 2013 thefts. Both are in the copy.
- **The waqf's terms are attributed.** The 125 students and sixty Sufis are given as the English reference reads the foundation deed, and Behrens-Abouseif's reading of the deed's rab' and bayt vocabulary is attributed to Archnet.
- **No prices and no hours.** The ministry page publishes both and sells a combined ticket covering several monuments on the stretch; neither figure is in the copy, and the practical item tells the reader to check what the ticket covers and the current hours before going. A test blocks price markers and clock times in the see copy.
- **Position is stated plainly.** The complex is placed in the al-Nahhasin stretch of Al-Muizz Street, a street that is still a working market rather than a museum corridor, a few minutes from Bab al-Nasr.
- Arabic history lead came in at 438 characters, over the 350 guard.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam or ba connectors. One pass removed a lam-tatweel before a student count and rewrote it as a plain phrase.

## Checks
build, npm test 1009 pass; live canonical fetch and live screenshots.
