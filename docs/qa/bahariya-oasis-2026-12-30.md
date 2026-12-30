# bahariya-oasis — number audit, 2026-12-30

The page had no `numberAudit`. Every figure on it came from one publisher: Wikipedia, English and Arabic, which count
as one family. The audit found 26 numbers and 6 word-form unit quantities across 16 items.

Publishers added: **experienceegypt.eg** (Egyptian Tourism Authority), **sis.gov.eg** (Egypt State Information Service,
2016 and 2023 pages) and **science.nasa.gov** (Earth Observatory). Britannica has no Bahariya article; the ministry's
site has no Bahariya archaeological-area page (checked, 404).

## Kept

| Figure | Where | Publishers |
| --- | --- | --- |
| about 370 km from Cairo | history 1 and the section intro | en.wikipedia and experienceegypt both say 370; ar.wikipedia and SIS say 365 from Giza, which is the same figure once rounded, so the copy writes «حوالي 370» and names the disagreement |
| about 10,000 mummies (estimate) | history 5 | NASA and SIS both state it as an estimate of what the cemetery may hold; the copy writes «حوالي عشرة آلاف» and says plainly that nothing like that has been excavated |
| 25th Dynasty | history 2 | a dynasty name, written in words in both languages: «الأسرة الخامسة والعشرين» / «السادسة والعشرين», like every other dynasty on the site |

## Dropped

| Figure | Item | Publisher found | Second checked | Why it failed |
| --- | --- | --- | --- | --- |
| 94 km long, 42 km wide, about 2,000 km² | history 1, intro | Wikipedia EN | experienceegypt, SIS, NASA, Britannica (no article) | no second publisher for the dimensions |
| 365 km south-west of Giza | history 1 | ar.wikipedia + SIS | — | kept only as the rounded 370, since the two distances are the same figure once rounded |
| 45 CE | history 2 | Wikipedia EN | SIS | no second publisher for the Latin date |
| found 1995, digging from 1999 | history 5 | Wikipedia EN | giza.gov.eg (2000), Hawass (1996) | three publishers, three years: a real conflict, so no year is published |
| about 34 tombs excavated | history 5 | Wikipedia EN | Hawass, SIS | not carried by either |
| 2010 find, 14 tombs, 19 structures, 2019, 2021, August 2026 | history 7 | Wikipedia EN | SIS, ministry news | no second publisher for any of the seasons; the item now describes the finds without dates or counts |
| 100 to 95 million years | history 8 | Wikipedia EN | no geology publisher found | the copy says Late Cretaceous / Cenomanian and gives no span |
| 1912 | history 8 and see 5 | ar.wikipedia | — | no second publisher; the copy says «أول القرن اللي فات» |
| about 400 springs | see 1, intro | ar.wikipedia + SIS (2016) | SIS (2023) gives 268 | the two official counts disagree and the disagreement survives rounding, so no figure is published and the copy no longer names the 400 either: the item states only that the counts differ and why |
| about 50 km, about ten kilometres | see 2 | Wikipedia EN | — | no second publisher for either distance |
| a few hundred metres | see 7 | Wikipedia EN | — | word-form unit quantity with one publisher; the sentence now ends at the last palm |
| 32,815 (2006 census) | see 8 | Wikipedia EN | NASA gives 27,000 without a date | the two disagree and the gap is larger than a decade of growth, so no population figure is published; the 2006 census year is declared as the count being set aside |

## Word-form quantities

كميات حروف اتفحصت: 6 (see 2 «ten kilometres» / «عشرة كيلومتر», see 7 «hundred metres» / «مية متر»). All six were
removed with their sentences rather than left standing on one publisher; the page adds no debt entry.

`node scripts/number-audit.mjs bahariya-oasis` reports 7 numbers checked, 7 declared, 0 problems.

Dynasty names on this page are written in words, not Latin digits: «الأسرة الخامسة والعشرين», «السادسة والعشرين». The
guard in `tests/arabic-ordinals.test.ts` now fails on «الأسرة» or «للأسرة» followed by a Latin digit anywhere in the
Arabic prose.
