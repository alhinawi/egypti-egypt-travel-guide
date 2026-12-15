# Amr ibn al-As Mosque, Damietta, build-out, 15 December 2026

Place: Amr ibn al-As Mosque (`amr-ibn-al-as-mosque-damietta`), Damietta Governorate.

Sources read:
- https://en.wikipedia.org/wiki/Amr_ibn_al-As_Mosque_(Damietta) (Miqdad, O'Kane's doubt, the Byzantine burning, the 1106 renovation, both Crusader conversions, John Tristan's baptism, the Mamluk demolition of the town, the 1369 minbar, the 2004 to 2009 reconstruction, the plan, 3,420 square metres)
- https://ar.wikipedia.org/wiki/مسجد_عمرو_بن_العاص_(دمياط) (the Arabic account: second mosque in Egypt, the kufic inscriptions and Roman columns, the iwans, the Fatimid renovation, the reopening on 8 May 2009, the ground water and the raised floor)
- https://awkafonline.gov.eg/about/mosques/76/مسجد-عمرو-بن-العاص-بدمياط (Ministry of Awqaf page: the Grand Cemetery location, Al-Fateh and Abu al-Ma'ati names, the registration under Abu al-Ma'ati, the 4,600 square metres, the Ramadan use)
- https://sis.gov.eg/Story/26537 (State Information Service: the mosque as the biggest and oldest in Damietta, 60 m by 54 m, the national day on 8 May tied to the Crusader defeat, dated there to 1125)

## What changed
- `articles.json` -> `amr-ibn-al-as-mosque-damietta`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-15. Existing wear, nearby, weather and eat blocks kept.
- Hero blurb replaced with the see lead in `atlas-places.json` and `governorate-profiles.json` (`damietta` key_places).
- `tests/amr-ibn-al-as-mosque-damietta-article.test.ts`: 13 tests.

## Why this place
The stub had the Crusader conversion and a note that the second-mosque claim is local tradition. The article keeps that caution and adds the rest of what the building has been through: a foundation attributed to a Companion, a burning, a Fatimid rebuilding, two conversions, a baptism, a demolished town around it, a fourteenth-century minbar, and a reconstruction finished in 2009 that reopened on the town's national day.

## Care taken
- The second-mosque claim is given with its owners: the Arabic reference states it, the English one attributes it to some local sources, the ministry's page weakens it to "one of the oldest". The copy says the ranking depends on which foundation you count, since the Fustat mosque is the first.
- The building is called a reconstruction in both the history item and the see lead, and O'Kane's doubt about whether the present mosque is the original is stated with his name.
- Three different areas are given (3,420, about 4,600, and 60 by 54 metres) with no verdict, and the copy tells the reader the shape is agreed and the number is not.
- The state information service dates the town's national-day victory to 1125, which does not fit the 1219 to 1250 campaign the rest of the record describes. The copy reports the discrepancy rather than picking the tidy date.
- The two possible locations (the Grand Cemetery in the heart of the city, and the far east of the town) are both given; the copy only commits to the mosque being inside the built-up area.
- Access is not promised: it is a working mosque, and the copy says dress for worship, stay out of the prayer hall during prayers, and check the current position on times.
- Arabic history lead was 332 characters on first pass, under the 350 guard, so it was extended with a sentence about the length of a visit rather than padding with facts.
- One test assertion of mine was case-sensitive against copy that reads "check the current position" mid-sentence; the assertion was made case-insensitive rather than changing the copy.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam/ba connectors.

## Checks
build, npm test 898 pass; live canonical fetch and live screenshots.
