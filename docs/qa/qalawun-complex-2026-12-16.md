# Qalawun complex build-out, 16 December 2026

Place: Qalawun complex (`qalawun-complex`), Cairo Governorate.

Sources read:
- https://en.wikipedia.org/wiki/Complex_of_Sultan_Qalawun (the Western Palace site, the thirteen-month build with the hospital in under six, Sanjar al-Shuja'i and al-Maqrizi on forced labour and evictions, the Roda island columns, the 1302 earthquake and al-Nasir's rebuild, Katkhuda's sabil, Pascal Coste, the plan and the iwans)
- https://ar.wikipedia.org/wiki/مجموعة_السلطان_قلاوون (the founder and his line, the mausoleum description, the claim that the tomb is the second most beautiful after the Taj Mahal, the neighbours on the street, the bimaristan)
- https://egymonuments.gov.eg/monuments/madrasa-mausaleum-and-bimaristan-of-al-mansur-qalawun/ (ministry entry: the dates, the four parts, the gilding and motifs at the entrances, the hospital's treatment of nervous and psychological conditions, the eye and dentistry hospital today, the inclusive ticket)
- https://islamicart.museumwnf.org/database_item.php?id=monument%3BISL%3Beg%3BMon01%3B15%3Ben (Museum With No Frontiers: the 67 m facade and 20 m height, the thuluth inscription band, the 35 m square and the octagon under the dome, the mihrab, the four iwans and what was taught, the vow after Qalawun's illness and the Damascus hospital, Sitt al-Mulk's hall)
- https://www.archnet.org/sites/1551 (Archnet: the dome lost in the eighteenth century and rebuilt in concrete by Max Herz Bey in 1903 as a copy of al-Ashraf Khalil's dome)

## What changed
- `articles.json` -> `qalawun-complex`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-16; `sourceLabels` added. The stub's placeholder see items ("architectural details worth looking for") were replaced. Existing nearby, weather, photos, buy, eat and wear blocks kept.
- `tests/qalawun-complex-article.test.ts`: 10 tests.
- No atlas entry and no governorate-profile entry exist for this place, so neither file was touched.

## Why this place
The stub had one line about a complex of 1284-1285 with a madrasa, mausoleum and bimaristan. The building is the standard example of the Mamluk complex and has the story to carry it: it was built in thirteen months by forced labour on ground taken from a Fatimid palace, its columns were recycled from an earlier sultan's palace, its dome fell and was replaced by a twentieth-century copy, and its hospital is still a working clinic. The see side reads the wall, the dome chamber, the remains of the school and the hospital in the order the building presents them.

## Care taken
- **The forced-labour record is not softened.** The copy says the complex was built in thirteen months using builders, passers-by and Mongol prisoners, that property was seized and residents evicted, that al-Maqrizi records the abuse, and that some scholars called for such complexes to be boycotted.
- **The dome is not passed off as medieval.** The copy says the medieval dome was lost in the eighteenth century and that the present concrete one was built in 1903 by Max Herz Bey as a copy of al-Ashraf Khalil's dome. A test enforces this.
- **The "second most beautiful tomb after the Taj Mahal" line is attributed.** It is a popular claim the Arabic reference repeats, and the copy says exactly that rather than asserting it.
- **The dates are given with their conversion.** The ministry gives 683-684 AH as 1283-1284 and the English reference gives 1284-1285; the copy uses the AH range and the 1284 to August 1285 construction window, which is where the sources actually agree.
- **The working hospital is credited to the ministry.** The claim that the bimaristan treated nervous and psychological conditions and now houses an eye and dentistry hospital is the ministry's own entry, not an inference from the plan.
- **No prices and no hours.** The copy says an inclusive ticket covers this group and its neighbours and tells the reader to confirm coverage and hours; a test blocks price markers and clock times.
- Arabic history lead came in at 355 characters, just over the 350 guard.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam/ba connectors.

## Checks
build, npm test 965 pass; live canonical fetch and live screenshots.

## Follow-up, same day
The Arabic first item read "قاعة كانت ملك السيدة الملك سُت الملك", which stacks two honorifics on the name. It now reads "قاعة كانت ملك سُت الملك بنت الخليفة العزيز".
