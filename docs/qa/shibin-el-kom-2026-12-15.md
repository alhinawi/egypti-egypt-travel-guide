# Shibin El Kom build-out, 15 December 2026

Place: Shibin El Kom (`shibin-el-kom`), Monufia Governorate.

Sources read:
- https://ar.wikipedia.org/wiki/شبين_الكوم (the name Shaybin as-Sarya, the French scholars and the ruins, the 1826 move of the administration, Muhammad Ali's works, the 1935 school strike, the shape and growth of the built area, the population series, the Abbasi mosque, the university, the rural resort villages)
- https://en.wikipedia.org/wiki/Shibin_El_Kom (etymology through the Latin word for veterans, facilities, the Denshway Museum, the climate records, population 2021)
- https://www.britannica.com/place/Shibin-al-Kawm (60 km north-west of Cairo, 16 km east of the Rosetta branch, the Shibin canal from the Delta Barrage, textiles and cigarettes, the railway links, 2006 population)
- https://en.wikipedia.org/wiki/Monufia_Governorate (Menoufia University and its faculties, the textile industry as the largest employer, the Denshawai incident as a symbol, the burning pigeon tower on the emblem)
- https://en.wikipedia.org/wiki/Denshawai_incident (the officers, the pigeons, the scuffle, the death from heatstroke, the arrest of fifty-two men, the trial of 24 June with no minutes, the four hangings, the floggings, the museum)

## What changed
- `articles.json` -> `shibin-el-kom`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-15. Existing wear, nearby, weather and eat blocks kept.
- Hero blurb replaced with the see lead in `atlas-places.json` and `governorate-profiles.json` (`monufia` key_places).
- `tests/shibin-el-kom-article.test.ts`: 12 tests.

## Why this place
The stub said the administrative capital of Monufia. It is a capital that exists because it was in the middle of its province, and it carries three things a stub cannot hold: the first industrial works a modernising state put up in the delta, a student strike that belongs to the nationalist movement, and the museum for the Denshawai incident, which happened in a village of the same governorate and is still on its emblem.

## Care taken
- The name is presented as a chain of suggestions rather than a fact: the Arabic reference's Shaybin as-Sarya, the English reference's grey/old and then veterans and the Roman camp hypothesis, and the French travellers' ruins. The copy ends on what is certain, which is an old mound with a shrine and a worn-down name.
- The 1826 move is given with its exception (the period when a rival province had Tanta as its capital), because dropping the exception would make the town's primacy look older and cleaner than it is.
- Muhammad Ali's works are listed with the counts the Arabic reference gives (seventy spinning wheels, thirty combs), not summarised into "a textile factory".
- Denshawai is told as the record has it, including the detail that the officer most likely died of heatstroke, the trial with no minutes and thirty-four minutes of testimony, the four hangings and the eight floggings. The copy does not editorialise; the facts do the work.
- The see block says plainly that the museum is a single-subject provincial one and to check the current position on opening, and the same for the two commercial resort villages.
- Population figures carry their years; the 2025 figure is labelled as an estimate.
- Lead carries no years and the history lead names none of the item subjects; items own the timeline.
- One of my own test assertions was malformed on first write (`of['en','ar']as const`), fixed before the suite ran; the suite is green at 885.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam/ba connectors.

## Checks
build, npm test 885 pass; live canonical fetch and live screenshots.
