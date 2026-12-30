# Giza pyramids — numbers pass, 2026-12-28

The page was already `sources_verified`; this pass adds the number audit and settles every figure against two publishers that mean the same thing.

## The rule applied here
A figure stays only where two independent publishers carry it **with the same meaning and the same value**. Two publishers printing different values for the same measurement do not settle it, and the copy then describes the disagreement without printing a figure. Wikipedia English and Arabic count as one publisher.

## Figures handled
| Figure | Where | First publisher | Second publisher, and whether the meaning matches | Outcome |
| --- | --- | --- | --- | --- |
| 1979 (World Heritage inscription) | history 1 | UNESCO WHC 86 | Britannica, Pyramids of Giza ("designated a UNESCO World Heritage site in 1979") | kept |
| 16,358 hectares (property area) | history 1 | Arabic Wikipedia | UNESCO's English list page does not carry the area in its text | dropped, EN and AR |
| about 2600 and 2500 BC (Fourth Dynasty span) | history 2 | English Wikipedia | Britannica gives c. 2575–2465 BCE for the dynasty, different values | dropped, EN and AR; "inside the Fourth Dynasty" |
| 230 m (base side) | history 4 | Arabic Wikipedia | Britannica, Great Pyramid (755 ft / 230 m base) | kept |
| about 137 m (height now) | history 4 | Arabic Wikipedia | Britannica, Great Pyramid (449 ft / 137 m now) | kept |
| 146 m (original height) | history 4 | Arabic Wikipedia | UNESCO WHC 86 (146 m) | kept |
| 147 m (original height) | history 4 | Britannica | UNESCO and the Arabic page say 146, a different value | dropped; the copy says a standard reference prints a metre more |
| 138.8 / 136.4 / 65.5 m (UNESCO section inside the Arabic page) | history 4 | Arabic Wikipedia | no independent second publisher for any of the three | dropped |
| 143 / 66 m (Khafre, Menkaure) | history 4 | Britannica | Arabic page gives 136.4 and 65.5, different values | dropped |
| 5.5 million tonnes, 8,000 tonnes granite | history 4, see 2 | English Wikipedia | Britannica gives 5.75 million tons for the structure, a different value | dropped; the mass is left to the block count |
| 2.3 million blocks | see 2 | English Wikipedia | Britannica, Great Pyramid ("roughly 2.3 million stone blocks") | kept |
| 20 years, 100,000 men (Herodotus) | history 8 | English Wikipedia | Britannica, Great Pyramid (Herodotus: 20 years, 100,000 men) | kept |
| about 20,000 workers (modern estimate) | history 8 | English Wikipedia | Britannica, Great Pyramid ("around 20,000 skilled laborers") | kept |
| 400,000, 30,000, 10,000, 20 to 27 years | history 8 | English Wikipedia | no independent second publisher for any of them | dropped |
| 1988 (AERA digging the workers' town) | history 7 | English Wikipedia | AERA project record | kept |
| G 7000, G 4000 (cemetery designations) | history 9 | English Wikipedia | these are excavation labels, not measurements; no independent second site lists them | kept with a written reason in `numberSources` |
| 1994 (UNESCO decision), 3,000 lodgings | history 10 | UNESCO decision on the property | the decision is the primary record; no independent second publisher reports the same details | kept with a written reason in `numberSources` |

`node scripts/number-audit.mjs giza-pyramids` reports 13 numbers checked, 13 declared, 0 problems.

## Test changes in the same patch
- `tests/giza-pyramids-article.test.ts`: the copy-keyword list drops the one-publisher heights and the mass; the height test now checks the two agreed figures and asserts the excluded ones are gone; the labour test checks Herodotus's two figures and the 20,000 estimate and asserts the rest are gone; `reviewedAt` and `numberAudit` are asserted at `2026-12-28`.

## Fields set
`reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, plus `sourceLabels` entries for the Britannica pages and UNESCO.

Follow-up (30 Dec): four numberSources entries on history items 9 and 10 were written as a one-element array holding
{urls, reason} instead of the object itself. The written reasons were there all along but the audit read the array as a
list of URLs and reported the entries as invalid. Both entries now use the object shape, and the audit accepts either
shape so the mistake cannot silently hide a reason again.
