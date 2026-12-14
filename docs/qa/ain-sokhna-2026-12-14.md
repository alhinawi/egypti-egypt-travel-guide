# Ain Sokhna build-out, 14 December 2026

Place: Ain Sokhna (`ain-sokhna`), Suez Governorate.

Sources read:
- https://en.wikipedia.org/wiki/Ain_Sokhna (position, ancient port, expedition records, sea temperature table)
- https://www.sis.gov.eg/Story/168167/Suez-Governorate?lang=en-us (State Information Service, Suez: the spring described, coral reefs)
- https://ar.wikipedia.org/wiki/العين_السخنة (Arabic reference: springs used for healing, distances, 2006 finds, port, Galala)

## What changed
- `articles.json` -> `ain-sokhna`: history (lead + five items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-14. Existing wear, nearby, weather and eat blocks kept.
- Hero blurb replaced with the see lead in `atlas-places.json` and `governorate-profiles.json` (`suez` key_places).
- `tests/ain-sokhna-article.test.ts`: 10 tests.

## Why this place
The stub was one line, "a Gulf of Suez beach destination". The town is the easiest sea stop from Cairo, and it has three layers stacked on one coast: a pharaonic harbour with expedition inscriptions and rock-cut galleries, a modern container port with heavy industry beside it, and the resort strip on top. That is more than a beach page, and it is the part a beach page would never tell you.

## Care taken
- Cairo distance is given three different ways across the sources: about 120 kilometres east of the capital in the reference page, about 88 kilometres by the Cairo to Ain Sokhna road in the Arabic reference, and about 140 in that same article's tourism section. All three printed, attributed, no verdict. Suez city is 55 kilometres, which the two sources agree on.
- The ancient port is described as an archaeological site with no described public access or museum, and the see copy says so plainly rather than implying a visitable attraction.
- The spring is described as a natural outflow rather than a spa, so nobody arrives expecting changing rooms.
- The port's capacity figure is given as an expected capacity, not a current one.
- No prices, no day-use fees, no hours: day access is "check the current position at the place you pick".
- The 2006 finds are reported as the Arabic reference records them (a French mission's treasure, a German mission's colossal statue), attributed.
- Lead carries no years and the history lead names none of the item subjects; items own the timeline.
- Arabic scan caught two of my own slips before merge ("بـ22.3" and "لـ28"), both rewritten. Final scan: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam/ba connectors.

## Checks
build, npm test 825 pass; live canonical fetch and live screenshots.
