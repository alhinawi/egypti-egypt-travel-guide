# Ezbet El Borg build-out, 15 December 2026

Place: Ezbet El Borg (`ezbet-el-borg`), Damietta Governorate.

Sources read:
- https://en.wikipedia.org/wiki/Ezbet_El_Borg (the tower and the name, 15 km from Damietta, 210 km from Cairo, ten thousand fishermen, the largest fishing fleet, the Edfina sardine cannery, ship and yacht building, the 1869 tower claim marked unsourced)
- https://ar.wikipedia.org/wiki/عزبة_البرج (position, the tower's submerged trace, the distance figures)
- https://ar.wikipedia.org/wiki/طابية_عرابي_(دمياط) (al-Mutawakkil's two towers and the chain, the French reprisal and the tabia, the Orabi garrison and the 1882 arrest, the plan, the 60,000 square metres, the 1987 protected zone, the 1956 use)
- https://www.sis.gov.eg/Story/233694/محافظة-دمياط?lang=ar (the fort at 122,500 square metres, eighteenth-century construction, part of the coastal fortification chain)
- https://sis.gov.eg/Story/26537 (the biggest fishing fleet in the Mediterranean, half of Egypt's fleets, sardine and shrimp processing)
- https://u.aa.com.tr/.../1293658 (the 2018 Anadolu report: 40,000 square metres of yards, about 5,000 workers, boats of 12 to 55 metres and 20 tons of wood, two thirds of Egypt's fishing fleet, the timber price complaint)
- https://www.youm7.com/story/2026/2/12/.../7302862 (the 2026 report: the castle standing when the French arrived, Napoleon's demolition and rebuild, 14.3 feddans, the campaign to restore it)

## What changed
- `articles.json` -> `ezbet-el-borg`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-15. Existing wear, nearby, weather and eat blocks kept.
- Hero blurb replaced with the see lead in `atlas-places.json` and `governorate-profiles.json` (`damietta` key_places).
- `tests/ezbet-el-borg-article.test.ts`: 13 tests.

## Why this place
The stub had a defensive tower in the name and a fishing identity. The real material is better: a tower that is now a shallow patch in the river, a fort built over a French reprisal and renamed for the men who defended it in 1882, and a town that builds wooden hulls by hand and lands a large share of the country's catch. That is a place with a story, not a place name.

## Care taken
- The fort's origin is given both ways: the Arabic reference has the French demolishing the village and building the tabia, the 2026 newspaper has the castle already standing and Napoleon demolishing then rebuilding it. The copy states the disagreement and says what both agree on.
- The area is kept as a disagreement: 60,000 square metres (Arabic reference and the newspaper, about fourteen feddans) against 122,500 (state information service). No verdict.
- The fleet share is kept as a disagreement too: half of Egypt's fleets (state information service) against two thirds (the agency report). The copy says the shares disagree while the fact of being the largest does not.
- The 1869 tower claim is carried with the note that the page making it marks it unsourced, and the see block tells the reader not to go looking for a tower at all.
- The fort is not sold as an attraction: the copy says it is not kept up for visitors, that the recent reporting is about a campaign to restore it, and that a visitor should expect no entrance and no guide.
- The boatyards item tells the reader to ask before walking in or photographing, because it is a workplace.
- Arabic history lead came in at 286 characters, under the 350 guard, so it was extended with a sentence about how the town reads rather than with new facts.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam/ba connectors.

## Checks
build, npm test 911 pass; live canonical fetch and live screenshots.
