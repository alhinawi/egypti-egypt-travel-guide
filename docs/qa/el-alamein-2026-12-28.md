# El Alamein — sources and numbers pass, 2026-12-28

One page, one patch: block-level sources, the number audit, and the test changes that go with them.

## Sources added
- Encyclopaedia Britannica, El-Alamein: https://www.britannica.com/place/El-Alamein
- Encyclopaedia Britannica, Battles of El-Alamein: https://www.britannica.com/event/battles-of-El-Alamein
- National Army Museum, Second Battle of El Alamein: https://www.nam.ac.uk/explore/battle-alamein
- BBC History, Second Battle of El Alamein: https://www.bbc.com/history/worldwars/wwtwo/ff5_second_alamein.shtml
- Italian Army, the El Alamein military shrine: https://www.esercito.difesa.it/storia/pagine/il-sacrario-militare-di-el-alamein.aspx
- City Population, Al-Alamayn: https://citypopulation.de/en/egypt/admin/ma%E1%B9%ADr%C5%AB%E1%B8%A5/3306__al_alamayn/

Every history and see item now carries two independent publishers, and both section leads carry the whole set.

## Figures handled
Rule for this pass: a figure stays only if two independent publishers carry it; Wikipedia English and Arabic count as one publisher. Where a second publisher was not found, the figure was removed from both languages and the sentence kept.

| Figure | Where | First publisher | Second publisher | Outcome |
| --- | --- | --- | --- | --- |
| 1 to 27 July 1942 (First Battle) | history 1 | English Wikipedia | Britannica, Battles of El Alamein (July 1-27) | kept, declared |
| 23 October 1942, 4 November 1942 (Second Battle) | history 2 | English Wikipedia | National Army Museum and BBC (23 October to 4 November) | kept, declared |
| 5,200 graves (Italian shrine) | history 3, see 2 | English Wikipedia | Italian Army shrine page ("oltre 5.200 salme") | kept, reworded to "more than 5,200 graves" |
| about 12,500 population | history 4, history 5 | English Wikipedia | City Population, Al-Alamayn kism: 12,580 (2020) | kept as "about 12,500", declared |
| 106 km west of Alexandria | history 5, see 5 | English Wikipedia | Britannica and BBC both give 60 miles / 100 km | figure changed to "about 100 kilometres", declared |
| 300 km from Cairo | history 5, see 5 | English Wikipedia | none found on Britannica, BBC, NAM, City Population or the Italian Army page | dropped in both languages |
| sixty-six miles east (Alexandria, see 4) | see 4 | English Wikipedia (words, not digits) | no second publisher for 66 miles; the other publishers say 60 miles / 100 km | dropped in both languages |
| 1939 to 1945 war (headstone wording) | see 1 | English Wikipedia | National Army Museum ("Second World War (1939-45)") | kept, declared |

Note on the battle end date: Britannica gives 23 October to 11 November 1942, while the National Army Museum and the BBC give 23 October to 4 November. The copy follows the 4 November date, which two publishers carry, and this entry records the disagreement.

`node scripts/number-audit.mjs el-alamein` reports 14 numbers checked, 14 declared with two publishers, 0 problems.

## Test changes in the same patch
- `tests/el-alamein-article.test.ts`: `reviewedAt` moves to `2026-12-28` and `numberAudit` is asserted; a new test compares the figure sets of every item between English and Arabic.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, and `sourceLabels` entries for the six publishers.
