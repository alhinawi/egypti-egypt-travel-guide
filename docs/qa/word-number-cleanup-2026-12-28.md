# Word-number cleanup — 2026-12-28

Eight places in pages delivered earlier in the day carried a figure written out as a word, or a century standing in for a date the sources do not support. Writing a number as a word does not make it sourced, so each one is settled here.

Test applied to each: is the period itself carried by two publishers? If yes, keep a named period and record that the exact figure was removed. If no, remove the time claim from the sentence entirely.

| Page, item | What was there | Test result | Now |
| --- | --- | --- | --- |
| hurghada, history 5 | "in the late twentieth century" (standing in for 1980s) | no publisher carries the date | time claim removed: "Egyptian and foreign investment, and gives the coastline" |
| hurghada-markets, see 4 | "late nineteenth century" and "early twentieth century" (standing in for the 19th century and 1905) | no publisher carries either | removed: "settling the harbour area and the city being officially established later" |
| great-pyramid-khufu, history 3 | "in the nineteenth century" (standing in for 1837) | no publisher carries the date | removed: "four relieving chambers above the King's Chamber were reached by tunnelling" |
| great-pyramid-khufu, history 5 | "Petrie's survey of the eighteen-eighties" | Britannica does not date the survey, and the OCR of Petrie's tables is not usable as a second publisher | removed: "Petrie's survey as the basis of almost all later reports" |
| great-pyramid-khufu, see 3 | "in the nineteenth century" (standing in for 1837) | no publisher carries the date | removed |
| great-pyramid-khufu, see 4 | "in the nineteenth century" (standing in for 1872) | no publisher carries the date | removed: "Waynman Dixon opened the lower pair of air shafts" |
| khan-el-khalili, history 7 | "more than a score", "about twice as many", "in the nineteenth century", "in the twentieth century", "in the nineteen-thirties", "a couple of dozen" | none of these figures has a second publisher | all removed; the caravanserais are described as a cluster that grew, the wikala is described without a date, and the Muski cut and Shawikar's blocks are described without a date or a count |
| khan-el-khalili, see 2 | "the nineteenth-century Wikala al-Silahdar" | no publisher carries the date | removed |
| khan-el-khalili, see 4 | "a few years apart in the eighteenth century", "in the nineteen-sixties" | no publisher carries either | removed |
| faiyum-oasis, history 8 | "by the early twentieth century" (standing in for 1910) | no publisher carries the date | replaced with "by the modern period" |

Counts of named things in the same sentence (for example "four mosques" followed by their names) are left as they are: they are not claims about the world outside the page.

`node scripts/number-audit.mjs` is clean on all five pages touched here (hurghada 6, hurghada-markets 0, great-pyramid-khufu 5, khan-el-khalili 6, faiyum-oasis 1, all 0 problems).

## Fields
No `reviewedAt` or `numberAudit` date changes: these pages were audited earlier the same day and keep their dates.
