# Shubra El Kheima build-out, 17 December 2026

Place: Shubra El Kheima (`shubra-el-kheima`), Qalyubia Governorate, on the northern edge of Cairo.

Sources read:
- https://en.wikipedia.org/wiki/Shubra_El_Kheima (the city's position in Qalyubia and in the Greater Cairo conurbation, the 1832 establishment date, the village and Muhammad Ali's 1808 palace retreat, the twentieth-century industrial growth and workers' housing, the 2021 population figure and the 2017 census split into two districts and five shiakhas, and the metro's second line ending there)
- https://ar.wikipedia.org/wiki/شبرا_الخيمة (the old name Shubru in al-Maqdisi, the Coptic derivation, al-Idrisi's description of the village, the name in Ibn Mammati and Ibn al-Ji'an, Maqrizi's account of the name and the festival al-Nasir Muhammad abolished, and the 1871 administrative centre)
- https://egymonuments.gov.eg/en/monuments/muhammad-ali-palace-in-shubra/ (ministry entry: the 1808 start and 1821 completion, the fifty-acre estate now in Shubra al-Kheima, the residence palace, fountain palace, Jabaliya kiosk, bird tower, boat harbour, saqiyas and Shubra stables, the Italian and French manner of the paintings, the first modern lighting system fitted by the English engineer Galloway, the 2005 reopening, the closure after 2011 and the 2018 restoration with the Armed Forces Engineering Authority including the lake and the link to the Nile pier)
- https://egymonuments.gov.eg/ar/monuments/muhammad-ali-palace-in-shubra/ (the same facts in Arabic, including the fifty-feddan figure and the lakeside work)
- https://www.aljazeera.net/culture/2024/3/23/... (the 2024 feature: the seventy feddans from the Nile bank to Birket al-Hajj, the villages taken to assemble the estate, the motive of a palace away from Cairo and the Mamluks before the 1811 Citadel massacre, the Mamluk-era promenade on the Shubra bank, the garden-palace type with a few doors in a great wall, the fountain palace's four porticoes, the artists from France, Italy, Greece and Armenia, and the reading of the site as a group of palaces built at different times)

## What changed
- `articles.json` -> `shubra-el-kheima`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-17; `sourceLabels` added for all five URLs. The stub had no items at all and a one-line see lead; both sections are new. The existing nearby, eat, wear, weather and photos blocks are unchanged.
- `atlas-places.json` -> the `shubra-el-kheima` entry's description set to the see lead in both languages, with the ministry page as its source.
- `governorate-profiles.json` -> the `qalyubia` key place's summary set to the see lead in both languages, with the ministry and English Wikipedia URLs added to its sources.
- `tests/shubra-el-kheima-article.test.ts`: 12 tests, including one that holds the atlas blurb equal to the see lead.

## Why this place
This is the first town in the run rather than a single monument, and it has a real site behind it: the Muhammad Ali palace, which the ministry publishes and which a 2024 Al Jazeera feature covers in detail. The town is worth the article because the palace and the city are the same story told twice, a garden built to escape Cairo that the city then grew around.

## Care taken
- **The estate size is left open.** The ministry gives fifty acres; Al Jazeera gives seventy feddans from the Nile bank to Birket al-Hajj. Both are in the copy with their sources and no figure is picked.
- **The name's etymology is Maqrizi's account, not a verdict.** The Coptic derivation is given as the Arabic reference gives it, and Maqrizi's festival story is explicitly labelled as his account of the name rather than the settled etymology.
- **The population is attributed and dated.** The 1.24 million figure is given as the English reference's 2021 figure, and the 2017 census split is given as that reference gives it, rather than as a current count. The Arabic copy says over a million, which the same reference supports.
- **The palace's closures are stated.** The 2005 reopening, the closure after 2011 and the 2018 restoration are all in the copy, and both the history and the see section tell the reader to check current opening arrangements rather than trusting an old page.
- **No prices and no hours.** A test blocks price markers and clock times in the see copy.
- **Position is stated plainly.** The palace is placed inside a city of over a million people at the northern edge of Cairo and the end of the metro's second line, a green island in a dense working city rather than a park on its outskirts.
- Arabic history lead came in at 423 characters, over the 350 guard.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam or ba connectors. One pass corrected an inflated population phrase in the Arabic see item.

## Checks
build, npm test 1032 pass; live canonical fetch and live screenshots.
