# Bab al-Nasr build-out, 16 December 2026

Place: Bab al-Nasr (`bab-al-nasr`), Cairo Governorate.

Sources read:
- https://en.wikipedia.org/wiki/Bab_al-Nasr_(Cairo) (Jawhar's brick gate of 969 and Badr al-Jamali's stone replacement, the renaming to Bab al-'Izz and the survival of the old name, the 480 AH inscription and its text, the Shi'i shahada panel, the arrow slits and projecting towers, the helicoidal stair vaults, Napoleon's tower names)
- https://ar.wikipedia.org/wiki/باب_النصر_(القاهرة) (the sultans who entered with prisoners, the sira of Baybars, the stone stair and the vaulted rooms, the Napoleonic names still carved, the attribution of the stone gate to Jawhar in its opening line)
- https://egymonuments.gov.eg/en/monuments/bab-al-nasr (ministry entry: 480 AH/1087, Badr al-Jamali under al-Mustansir, the displaced brick gate, the square towers and the carved shields, al-Gamaliya street)

## What changed
- `articles.json` -> `bab-al-nasr`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-16; `sourceLabels` added. The stub's three placeholder see items ("architectural details worth looking for") were replaced. Existing nearby, weather, photos, buy, eat and wear blocks kept.
- `tests/bab-al-nasr-article.test.ts`: 10 tests.
- No atlas entry and no governorate-profile entry exist for this place, so neither file was touched; the see lead is written to blurb length anyway in case it is added later.

## Why this place
The stub described a gate of 1087 with square towers. What it left out is the part that makes the gate worth standing in front of: it replaced an earlier brick gate, its builder renamed it and the city refused the new name, its facade carries its own foundation text down to the month, the panel over the arch states Fatimid belief in public, the stair vaults are the earliest of their kind, and the towers still carry the names of Napoleon's officers. The see side is built so a reader can read the gate from the street, then the writing, then walk through it.

## Care taken
- **The rival attribution is stated, not resolved.** The Arabic reference's opening line gives the stone gate to Jawhar al-Siqilli, while the ministry and the English reference both give the present gate to Badr al-Jamali in 1087, replacing Jawhar's earlier brick gate. The copy gives both, names who says what, and does not pick a winner.
- **The inscription is described, not quoted at length.** The foundation text is long and largely praise of Badr; the copy says what it contains and its date rather than reproducing it. The shahada panel is described as the Fatimid state's own statement of belief.
- **The Napoleonic names are given as a survival, not a curiosity.** The east tower as Tour Courbin and the west as Tour Julien, with Julien identified as Bonaparte's aide-de-camp.
- **No prices and no hours.** The gate is described as part of a working street rather than a ticketed visit, and access to the towers is described as changing with a plain instruction to check the current position. A test blocks price markers and clock times in the see copy.
- **The surviving fragment is named as a fragment.** The copy says the rest of the Fatimid circuit is under the living city rather than implying a complete wall.
- Arabic history lead came in at 334 characters on the first pass, under the 350 guard, so a closing sentence was added on the gate being military building from the start rather than a converted mosque or tomb.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam/ba connectors.

## Checks
build, npm test 955 pass; live canonical fetch and live screenshots.

## Follow-up, same day
The list of sultans who entered with prisoners read "Baybars, Qalawun, al-Ashraf Khalil and al-Nasir Qalawun", which looks like a duplicate to anyone who does not know that the last is al-Nasir Muhammad ibn Qalawun. Both languages now name him in full: al-Nasir Muhammad, الناصر محمد بن قلاوون.
