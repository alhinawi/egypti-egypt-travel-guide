# Rawda Island Nilometer build-out, 17 December 2026

Place: Rawda Island Nilometer (`rhoda-nilometer`), Roda Island, Old Cairo district, Cairo Governorate.

Sources read:
- https://egymonuments.gov.eg/en/monuments/rawda-island-nilometer (ministry entry: the purpose of nilometers, the 247 AH / 861 AD foundation under al-Mutawakkil, the claim that it is the oldest building after the Arab conquest surviving in its original form, the seven-day flood celebration attended by the sultan, the octagonal marble column of nineteen cubits, the stone-lined well that is rectangular at the top and circular at the bottom, the Qur'anic texts on water, vegetation and prosperity, the measuring marks and the spiral stair)
- https://egymonuments.gov.eg/ar/monuments/rawda-island-nilometer (the same facts in Arabic)
- https://en.wikipedia.org/wiki/Nilometer (the three nilometer designs and the cubit calibration, the 715 Umayyad foundation and Maqrizi's 24,000 dirhams, the 861 construction under al-Mutawakkil with al-Farghani supervising and Ibn Khallikan's al-Hasib, Yaqut on the measuring being taken from the Christians, Ibn Tulun's 872 to 873 restoration at a thousand dinars and the removal of al-Mutawakkil's name from the Kufic inscription with Creswell's reading of it, Amr ibn al-As's cubit scale reported to Umar, al-Baghdadi's figures, the dry years of 1201 and 1202, the 1937 draining and excavation by Kamil Bey Ghalib, and the Aswan dams ending the flood)
- https://ar.wikipedia.org/wiki/مقياس_النيل (the general account of nilometer types, the flood season and the tax use, the Rawda structure as the surviving example of the column design)
- https://en.wikipedia.org/wiki/Roda_Island (Roda as an island neighbourhood of the Old Cairo district, the 715 nilometer at the southern tip opposite the mouth of the Khalij canal, the replacement in 861, the Ayyubid palace near it, the Manasterly Palace built in 1851 on the palace ruins, and the island as a bustling neighbourhood today)

## What changed
- `articles.json` -> `rhoda-nilometer`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-17; `sourceLabels` added for all five URLs. The stub's see lead ("Details to look for, subject to the areas open during your visit") and its three generic items were replaced with the actual instrument. The existing nearby, eat, buy, wear, weather, photos and visiting blocks are unchanged.
- `tests/rhoda-nilometer-article.test.ts`: 11 tests.
- No atlas entry and no governorate-profile entry exist for this place, so neither `atlas-places.json` nor `governorate-profiles.json` was touched.

## Why this place
The stub had one sentence of foundation date and one of purpose, and a see section that told the reader to look for a column, some walls and a stair without saying what any of them was for. The Nilometer is the rare monument that is a machine: the column is a scale, the walls carry the prayer that went with the reading, the stair is how a person reached the water, and the whole state's food and tax bill hung on the number. The article is built around that, so the visit reads as reading an instrument.

## Care taken
- **The builder is left contested.** The English reference names the astronomer al-Farghani as supervisor sent from Baghdad, and records Ibn Khallikan's Ahmad ibn Muhammad al-Hasib as the architect, with Creswell and Wiet arguing they are the same man. All of that is in the copy with its source, and no one is picked.
- **The erased inscription is reported, not asserted as visible.** The copy says the English reference records that al-Mutawakkil's name was removed from the Kufic inscription and that the ruler who removed it did not put his own name in its place, quoting Creswell's reading. It does not claim a visitor can see the erasure today.
- **The Umayyad foundation and the Abbasid rebuild are kept apart.** The first nilometer on the island is given as 715 with Maqrizi's cost figure attributed to the reference that cites him; the standing structure is given as 861. The article does not merge the two into one date.
- **The cubit scale is attributed.** Amr ibn al-As's fourteen, sixteen, seventeen and eighteen cubits are given as what the English reference records him writing to Umar, with al-Baghdadi's later figures and the dry years of 1201 and 1202, rather than as a general rule about the Nile.
- **No prices and no hours.** Both ministry pages publish them; neither is in the copy. A test blocks price markers and clock times in the see copy, and the practical item points at the page's own published panel and tells the reader to check the current position because the site has been through closures and works.
- **Position is stated plainly.** The shaft is placed at the southern tip of Roda Island, an island neighbourhood inside the Old Cairo district, with the Manasterly Palace next door and the Old Cairo churches across the water, reached through a working residential quarter rather than a museum park.
- **The stair is not promised.** The see item and the existing visiting block both leave it open whether the stair is available on the day, and the reader is told to ask on site.
- Arabic history lead came in at 445 characters, over the 350 guard; the first draft was 287 and was extended with the state-scale point without adding facts.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam or ba connectors.

## Checks
build, npm test 998 pass; live canonical fetch and live screenshots.
