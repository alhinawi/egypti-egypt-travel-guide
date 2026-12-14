# Sannur Cave build-out, 15 December 2026

Place: Sannur Cave (`sannur-cave`), Beni Suef Governorate.

Sources read:
- https://en.wikipedia.org/wiki/Sannur_Cave (discovery, single chamber, alabaster, protectorate date, the 10 km distance)
- https://ar.wikipedia.org/wiki/محمية_كهف_وادي_سنور (Arabic reference: discovery, the 40 km distance, the two halls, the 1992 protection, the Eocene dating)
- https://whc.unesco.org/en/tentativelists/1812/ (UNESCO tentative list, Great Desert Landscapes: the quarries, the Tutankhamun alabaster, the 70 km distance, the crescent shape)
- https://mksegypt.org/ar/decisions/28143 (the text of Prime Ministerial decree 1204 of 1992 declaring the protectorate)
- https://digitalcommons.usf.edu/cgi/viewcontent.cgi?article=1221&context=ijs (Halliday, Caves and karsts of Northeast Africa: constructional origin, the 275 m rimstone basin, the 1991 blasting, the 1998 protected-area date)
- https://link.springer.com/article/10.1007/s00531-022-02177-2 (Sallam et al. 2022: 700 m by 15 m by 10 m, 70 km from Beni Suef, speleothem isotope work)
- https://www.bu.edu.eg/staff/emadsalam7-publications/46941 (the 2020 geological heritage assessment: the two alabaster quarries, the fossil-bearing rock, the geopark recommendation)
- https://www.elbalad.news/6318096 (2024 Cairo newspaper piece: the 40 km distance, the two halls as the reserve manager describes them, the 2014 Roman dam)

## What changed
- `articles.json` -> `sannur-cave`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-15. Existing wear, nearby, weather and eat blocks kept as they were.
- Hero blurb replaced with the see lead in `atlas-places.json` and `governorate-profiles.json` (`beni-suef` key_places).
- `tests/sannur-cave-article.test.ts`: 13 tests.

## Why this place
The stub called it a limestone cave known for its mineral formations east of the Nile. It is the one place in Egypt where the attraction is not what people built or what they buried but a hot spring: a single crescent chamber, a fossil rimstone basin that geologists rate as globally significant, sitting inside a quarry that supplied alabaster for the tombs. That is worth a full article and it is not served by the same template as a town.

## Care taken
- The cave is described as a constructional deposit, not a dissolved cavity, which is what the speleological survey establishes and what makes the site unusual. The English reference's framing of groundwater "traveling inside the limestone" is not repeated as the origin.
- The length is given as a live disagreement: 700 m in the reference pages, the newspaper and the 2022 study; 275 m in the survey of northeast African caves, which measures the rimstone basin. No verdict; the copy says the shape is settled and the tape measure is not.
- The distance is given three ways with their claimants (10 km, 40 km, 70 km) and the reader is told the coordinates agree while the numbers do not, with advice to ask in Beni Suef.
- The protection date is the decree, with its number and what it forbids; the survey's 1998 date is kept beside it rather than dropped.
- Access is not described as available: it is a single blasted entrance at the bottom of a pit, and the copy says check the current position on opening, on who to ask and on the road down.
- The 2014 Roman dam is given as a find in the open with no visitor arrangements, from the newspaper report that carries it.
- One claim I could not keep: an account of the cave flooding in the 1990s and a floor collapse with measurements came from a geophysics paper whose PDF would not load and whose only URL is plain http, so it is not cited and not in the copy. It is worth adding in a later pass if the paper becomes fetchable.
- Two Arabic slips caught by the scan before merge: a tatweel connector in the size item ("بـ 275") and the same connector form. Rewritten as "بحوالي 275". Final scan: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam/ba connectors.

## Checks
build, npm test 861 pass; live canonical fetch and live screenshots.
