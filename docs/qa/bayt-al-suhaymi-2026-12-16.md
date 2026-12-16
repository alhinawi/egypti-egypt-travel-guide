# Bayt al-Suhaymi build-out, 16 December 2026

Place: Bayt al-Suhaymi (`bayt-al-suhaymi`), al-Gamaliyya, Cairo Governorate.

Sources read:
- https://egymonuments.gov.eg/en/monuments/bayt-al-suhaymi-house-of-suhaymi (ministry entry: the Darb al-Asfar address, the 1648 first section by al-Tablawi, the 1796 second section by Haj Ismail and the merge, the Suhaymi name and the 1931 sale for six thousand pounds, the mashrabiyya, maq'ad, reception hall, birthing chair, bath, wells, the saqiya and its surviving wooden gear, the bull-driven mill and the grain vessels)
- https://egymonuments.gov.eg/ar/monuments/bayt-al-suhaymi-house-of-suhaymi (the Arabic ministry page for the same facts and the same two dates)
- https://ar.wikipedia.org/wiki/بيت_السحيمي (the qibli and bahri sections and their dates, the date written on a wooden beam, the sale to the Committee for the Preservation of Arab Antiquities, the two courtyards and the takhtabush, the olive and the sidr, the qa'a with its two iwans and the Nahj al-Burda inscription, the shukhsheikha, the upper floor, the blue-tiled room, the mattresses, the bath, the three wells, the 1996 to 2000 restoration with the Arab Fund grant, ten million pounds and Dr Asaad Nadim, the creativity centre and its Sunday shows)
- https://en.wikipedia.org/wiki/Bayt_al_Suhaymi (Darb al-Asfar as a prestigious and expensive address, the Ottoman floor division, the courtyard, the 1996 restoration and the neighbouring houses in the complex)
- https://www.archnet.org/sites/2195 (salamlik and haramlik, the takhtabush used for morning business, the north-facing maq'ad used in the evening, the qa'a, the courtyard as a temperature regulator, the domed opening, the fountain, the malqaf, the screens that let the household see without being seen)
- https://dailynewsegypt.com/2023/08/01/bayt-al-suhaymi-all-you-need-to-know-about-cairos-unique-heritage-site/ (the 1796 date, the Ottoman floor division, the Suhaymi purchase, the 1996 restoration and the conversion to a creativity centre)
- https://www.cairo.gov.eg/en/culture/cultural-destinations/culture-houses-and-palaces/el-suhaymi-house/ (the 1796 date, Sheikh Shehab al-Din Ahmed al-Suhaymi buying the house in 1228 AH, 1813 AD, the mashrabiyya explained, the maq'ad, hammam, wells, cattle mill, birth chair and water wheel)

## What changed
- `articles.json` -> `bayt-al-suhaymi`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-16; `sourceLabels` added for all seven URLs. The stub's three placeholder see items (including "architectural details worth looking for, subject to current visitor access") were replaced. Existing nearby, eat, buy, wear, weather and photos blocks kept unchanged.
- `tests/bayt-al-suhaymi-article.test.ts`: 11 tests.
- No atlas entry and no governorate-profile entry exist for this place, so neither `atlas-places.json` nor `governorate-profiles.json` was touched. There is no hero blurb to keep in sync for this place.

## Why this place
The stub was two sentences about dates and a name, with a see section of placeholders. The house is the best surviving example of a Cairene merchant's house that a visitor can walk through, and the interesting part is not the dates: it is that the building is a working system for heat and for privacy, made of wood, water and the shape of the plan. The see section is built on that, room by room, so a visitor knows what each space was for at which hour.

## Care taken
- **The 1796 and 1797 dating is left open.** The ministry, the Cairo governorate portal and Daily News Egypt give 1211 AH, 1796 AD; the Arabic reference gives 1797. Both appear with their sources and no verdict.
- **The Suhaymi name is contested and both names are given.** The ministry names Shaykh Muhammad Amin al-Suhaymi, shaykh of the Turkish riwaq at al-Azhar. The Cairo portal and Daily News Egypt name Sheikh Shihab al-Din Ahmad al-Suhaymi, and the portal dates his purchase to 1228 AH, 1813 AD. The English reference puts a purchase by Sheikh Ahmed al-Suhaymi in 1796, the year the second section was finished. The copy carries all three statements with their sources rather than picking a man or a year.
- **A transliteration variant is not in the copy.** The ministry's English page renders the second builder as "Haji Ismail Chelebi" where the Arabic ministry page, the Cairo portal and Daily News Egypt have Haj Ismail Shalaby. Same man, same date, so the copy uses the majority spelling and this note records the variant.
- **The restoration cost is attributed, not asserted.** The Arabic reference's ten million pounds and Dr Asaad Nadim's role are named to that reference; the English reference's list of neighbouring houses in the same complex is named to it.
- **The creativity centre is described as a programme that changes.** The Sunday shows are attributed to the Arabic reference and the reader is told to check what is on rather than counting on a performance.
- **No prices and no hours.** Both ministry pages carry ticket prices and opening times; none of them are in the copy. A test blocks price markers and clock times in the see copy, and the practical item tells the reader to check the current position because hours, tickets and evening programmes have changed over the years.
- **Position in the living quarter is stated plainly.** The house is described as sitting on about half a feddan inside a packed residential lane in al-Gamaliyya, a few minutes from Bab al-Nasr, so arrival is through the life of the neighbourhood rather than a museum forecourt.
- Arabic history lead came in at 362 characters, over the 350 guard.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam or ba connectors. One pass fixed a wrong word for the prevailing wind.

## Checks
build, npm test 987 pass; live canonical fetch and live screenshots.
