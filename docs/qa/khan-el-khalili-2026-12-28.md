# Khan el-Khalili — numbers pass, 2026-12-28

One page, one patch: sources, the number audit, and the test changes that go with them.

## Sources added
- UNESCO World Heritage Centre, Historic Cairo: https://whc.unesco.org/en/list/89/
- Discover Islamic Art (Museum With No Frontiers), Khan al-Khalili: https://islamicart.museumwnf.org/database_item.php?id=monument%3BISL%3Beg%3BMon01%3B18%3Ben
- BBC News, the April 2005 bazaar attack and the February 2009 bomb attack

Every item now carries two sites, and the block carries the full set.

## Figures handled
Rule: a figure stays only where two publishers carry it with the same meaning and the same value; where they disagree the copy describes the event and prints no year, and the rejected values are recorded here and in `numberSources`.

| Figure | Where | First publisher | Second publisher, meaning | Outcome |
| --- | --- | --- | --- | --- |
| 1979 (Historic Cairo inscribed) | history 1 | UNESCO | English Wikipedia | kept |
| founding year: 1382 (Arabic reference, street-history project), 1384 (Discover Islamic Art, AH 786), 1382 to 1389 (English reference), 1400 (al-Maqrizi for the naming), 784 AH | history 4 | Arabic Wikipedia and the government street-history project | Discover Islamic Art gives 1384 for the same event, a different value | no year printed; the copy says the sources give four dates and settles on "a Mamluk amir's inn in the late fourteenth century" |
| 1511 (al-Ghuri rebuild) | history 5, see 2 | English Wikipedia | Discover Islamic Art dates the same rebuilding to AH 917 / AD 1511, which agrees, but the founding-year conflict on the same page makes a printed year read as settled | dropped as a figure; "in the early sixteenth century", documented here |
| 21 khans and wikalas, about 39, 1517, 1837, the 1930s | history 7 | English Wikipedia | no second publisher for any of them | dropped, EN and AR; "more than a score", "about twice as many", "after the Ottoman conquest", "in the nineteenth century", "in the nineteen-thirties" |
| 7 April 2005, 11 April, four dead | history 9 | BBC News | English Wikipedia | kept and declared |
| 22 February 2009, twelve injured | history 9 | BBC News | English Wikipedia | kept and declared |
| 1947 (Midaq Alley) | history 10 | English Wikipedia | no second publisher | dropped, EN and AR |
| 1837 (Wikala al-Silahdar) | see 2 | English Wikipedia | no second publisher | dropped, EN and AR; "the nineteenth-century Wikala al-Silahdar" |
| 1769 and 1773 (El Fishawy founding) | see 4 | Arabic Wikipedia | English Wikipedia gives 1773 for the same coffeehouse, a different value | dropped, EN and AR; "a few years apart in the eighteenth century" |
| 1960s (Mahfouz among the regulars) | see 4 | Arabic Wikipedia | no second publisher | dropped as a figure, EN and AR; "in the nineteen-sixties" |

`node scripts/number-audit.mjs khan-el-khalili` reports 6 numbers checked, 6 declared with two publishers, 0 problems.

## Test changes in the same patch
- `tests/khan-el-khalili-article.test.ts`: the copy-keyword list is rebuilt without the year strings; the founding-date test now checks that no year is printed and that the copy says so; the al-Ghuri and Fishawy assertions follow the new wording; `reviewedAt` and `numberAudit` are asserted at `2026-12-28`.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, and `sourceLabels` for UNESCO, Discover Islamic Art and the two BBC reports.
