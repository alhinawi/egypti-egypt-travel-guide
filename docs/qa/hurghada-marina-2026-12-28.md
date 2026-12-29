# Hurghada Marina — sources and numbers pass, 2026-12-28

One page, one patch: sources, the number audit, and the test changes that go with them.

## Sources
The block already carried the Arabic page, the Maritime Transport Sector port record, the Daily News Egypt opening report of June 2008 and the operator's own account. Every item now carries all four, so every numbered item has two independent publishers.

## Figures handled
Rule: a figure stays only if two independent publishers carry it; Wikipedia English and Arabic count as one publisher. Where no second publisher carries it, the figure goes from both languages and the sentence stays.

| Figure | Where | First publisher | Second publisher | Outcome |
| --- | --- | --- | --- | --- |
| early 2000s (boulevard developed) | history 1 | Arabic Wikipedia | the operator's own account ("developed in the early 2000s") | kept and declared |
| Republican Decree 141 of 2003 | history 2 | Arabic Wikipedia | Maritime Transport Sector port record ("قرار جمهوري (141) لسنة 2003") | kept and declared |
| 2008 (opened) | history 4, history 5, see 8 | Arabic Wikipedia | Daily News Egypt, June 2008 opening report | kept and declared |
| about 188 yachts (capacity) | lead, history 7, see 7 | Arabic Wikipedia, citing SIS and a sailing guide | no second publisher; a marina-industry listing gives 200 berths instead | dropped, EN and AR; the copy now says published capacity figures differ and prints none |
| 180 apartments, close to 100 shops, 8,000 m² retail | history 5, see 8 | Daily News Egypt | no second publisher | dropped, EN and AR; the sentences keep the apartments, the hotel, the shops and the sell-out without the counts |
| about 150,000 m² total, 61,497 m² water, 88,504 m² land | history 6, see 2 | Maritime Transport Sector port record | Arabic Wikipedia repeats the same sector data | kept and declared |
| about 30 yachts a year (traffic) | lead, history 7, see 7 | Maritime Transport Sector | Arabic Wikipedia | kept and declared |

`node scripts/number-audit.mjs hurghada-marina` reports 13 numbers checked, 13 declared with two publishers, 0 problems.

## Test changes in the same patch
- `tests/hurghada-marina-article.test.ts`: the copy-keyword list drops `180 apartments` and `188`; the boat-number test now checks that the traffic figure is carried and that no capacity figure is printed; the English/Arabic count pairs drop `188`, `180`, `8,000` and `100`; `reviewedAt` and `numberAudit` move to `2026-12-28`.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, and `sourceLabels` entries for the sector record, the Daily News Egypt report and the operator.
