# Bab al-Futuh build-out, 17 December 2026

Place: Bab al-Futuh (`bab-al-futuh`), northern end of Al-Muizz Street, Cairo.

Sources read:
- https://egymonuments.gov.eg/en/monuments/bab-al-futuh/ (ministry entry: the gate as one of the northern wall's gates opening onto Al-Muizz Street, Badr al-Jamali's build in 480 AH, 1087 AD under al-Mustansir, the three gates as rare pre-Crusade military architecture, the Bab al-Iqbal foundation name and the survival of the older name, the rounded tower fronts and the platform, the shafts for boiling oil, the splayed arch with its lozenge lattice and carved shapes, and the corbels)
- https://egymonuments.gov.eg/ar/monuments/bab-al-futuh/ (the same facts in Arabic, with the naming reason and the platform shafts)
- https://en.wikipedia.org/wiki/Bab_al-Futuh (the 969 brick foundation by Jawhar and Badr al-Jamali's stone rebuilding, the 1087 completion with Bab al-Nasr, the 22 by 23 metre dimensions and the two-thirds solid stone construction, the finer work than Bab al-Nasr, the suggested Syrian or Byzantine hand, the splayed arch with rosettes and crosses, the machicoulis-like overhang on brackets with two rams' heads and the al-Qahir link, the blind arches with cushion voussoirs, the arrow slits, the looped molding as an early Mamluk motif, the absence of an inscription on the gate's own facade and the Kufic one to its east, the vestibule dome on pendentives, the Sidi Zouk tomb and the vaulted chamber, and Carpaccio's 1502 painting)
- https://ar.wikipedia.org/wiki/باب_الفتوح_(القاهرة) (the gate at the head of Al-Muizz Street next to the al-Hakim Mosque, the two large niches beside the towers, the two routes to Bab al-Nasr over and under the wall, and the naming stories)

## What changed
- `articles.json` -> `bab-al-futuh`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-17; `sourceLabels` added for all four URLs. The stub's see lead ("Architectural details worth looking for, subject to current visitor access") and its three generic items were replaced. The existing nearby, eat, buy, wear, weather and photos blocks are unchanged.
- `tests/bab-al-futuh-article.test.ts`: 11 tests.
- No atlas entry and no governorate-profile entry exist for this place, so neither `atlas-places.json` nor `governorate-profiles.json` was touched.

## Why this place
The stub had the date and the naming fact and then three items that told a visitor to look at a gate. The gate is worth a full article because the stonework carries the argument: the overhang with its rams' heads, the lozenge arch, the looped molding that later became a Mamluk staple, the shafts in the passage floor, and the fact that a Fatimid gate in Cairo turns up in a Carpaccio painting. The history is built on how the stone wall came about and what the two names mean, and the see section takes the gate in the order a person meets it.

## Care taken
- **The Arabic reference's slip is not repeated.** That article says the gate was built in 1087 by Jawhar al-Siqilli and later renewed by Badr al-Jamali, which cannot be right, since Jawhar built the original brick walls in 969 and died in the tenth century. The copy follows the ministry and the English reference, which both give Badr al-Jamali's stone rebuilding and the 1087 completion with Bab al-Nasr, and gives Jawhar only the 969 brick foundation.
- **The naming stories are labelled as stories.** The Maghribi traders, the armies leaving here and returning through Bab al-Nasr, and the match with four gate names in Fes are all attributed to the Arabic reference and marked as the stories that grew around the name, next to the ministry's plain statement that the people kept the older gate's name.
- **The defence is described as the ministry describes it.** The shafts for boiling oil are given as the ministry gives them; the Sidi Zouk tomb and the vaulted chamber are given as the English reference gives them, with no claim that they are open.
- **No prices and no hours.** The ministry page lists the gate as free of charge; that is not repeated in the copy, which instead tells the reader to check access to the towers, the wall walk and the rooms inside on the day. A test blocks price markers, clock times and the phrase "free of charge" in the see copy.
- **Position is stated plainly.** The gate is placed as the northern doorway of Al-Muizz Street, with the al-Hakim Mosque alongside and the street running south to Bab Zuwayla, used as a street rather than an exhibit.
- Arabic history lead came in at 443 characters, over the 350 guard.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam or ba connectors.

## Checks
build, npm test 1020 pass; live canonical fetch and live screenshots.
