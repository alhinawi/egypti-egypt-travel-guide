# Hurghada Museum — sources and numbers pass, 2026-12-28

One page, one patch: sources, the number audit, and the test changes that go with them.

## Sources
The block already carried the ministry's news page, Ahram Weekly, Arabic Wikipedia, Al-Masry Al-Youm and El-Watan. The Institute of Nautical Archaeology's Sadana Island shipwreck project (`https://nauticalarch.org/projects/the-sadana-island-shipwreck/`) is added, and every item now carries both Arabic Wikipedia and the INA record alongside its own sources.

## Figures handled
Rule: a figure stays only if two independent publishers carry it; Wikipedia English and Arabic count as one publisher. Where no second publisher carries it, the figure goes from both languages and the sentence stays.

| Figure | Where | First publisher | Second publisher | Outcome |
| --- | --- | --- | --- | --- |
| 29 February 2020 (opening) | lead, history 2 | Al-Masry Al-Youm (29-02-2020) | El-Watan and Ahram Weekly (March 2020) | kept and declared |
| 4 March (Ahram Weekly date) | history 2 | Ahram Weekly | no second publisher for the date | dropped, EN and AR; "the following week" |
| about 3,000 m² (display halls, building) | history 5 | Arabic Wikipedia (three thousand sq m of halls) | Ahram Weekly ("covering 3,000 sq m") | kept and declared |
| about 10,000 m² (complex), 100,000 m² (site), 22,000 m² (site) | history 5 | Arabic Wikipedia, Al-Masry Al-Youm, El-Watan respectively | each has one publisher, and the three disagree | all dropped, EN and AR; the copy says no site area is printed |
| close to 2,000 pieces | history 6, see 8 | Arabic Wikipedia ("ما يقارب 2000 قطعة") | Al-Masry Al-Youm headline ("يضم 2000 قطعة أثرية") | kept and declared |
| 120 m² (Other World case) | history 7, see 4 | Al-Masry Al-Youm | Arabic Wikipedia does not carry it | dropped, EN and AR; "a tomb built inside a showcase" |
| more than 900 tons burden (Sadana) | history 8, see 6 | Al-Masry Al-Youm | Institute of Nautical Archaeology ("more than 900 tons burden") | kept and declared |
| 24 pieces from the wreck | history 8, see 6 | Al-Masry Al-Youm | no second publisher; the 2024 piece is the same paper | dropped, EN and AR |
| 5.3 km south of Hurghada | history 8, see 6 | Al-Masry Al-Youm | the INA and the Dutch cultural-heritage record give about 40 km instead | dropped, EN and AR; the publishers disagree |
| 27 to 45 m depth | history 8, see 6 | Al-Masry Al-Youm | the Dutch cultural-heritage record gives 30 to 42 m | dropped, EN and AR |
| 50 m long, 18 m wide | history 8, see 6 | Al-Masry Al-Youm | no second publisher | dropped, EN and AR |
| about 1,392 pieces (2024) | see 8 | El-Watan | no second publisher | dropped, EN and AR; "a smaller figure" |

`node scripts/number-audit.mjs hurghada-museum` reports 7 numbers checked, 7 declared with two publishers, 0 problems.

## Test changes in the same patch
- `tests/hurghada-museum-article.test.ts`: the size test now checks the single agreed figure and asserts the site figures are gone; the collection test checks the "smaller figure" wording; the wreck test checks the tonnage and asserts the single-publisher measurements are gone; the English/Arabic count pairs drop the removed figures; `reviewedAt` and `numberAudit` are asserted at `2026-12-28`.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, and `sourceLabels` entries for the INA record, Ahram Weekly, Al-Masry Al-Youm, El-Watan and the ministry page.
