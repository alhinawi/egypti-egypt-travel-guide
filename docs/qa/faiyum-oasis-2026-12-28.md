# Faiyum Oasis — sources and numbers pass, 2026-12-28

One page, one patch: block-level sources, the number audit, and the test changes that go with them.

## Sources added
- Encyclopaedia Britannica, Al-Fayyum: https://www.britannica.com/place/Al-Fayyum-Egypt
- Encyclopaedia Britannica, Lake Qarun: https://www.britannica.com/place/Lake-Qarun
- Trismegistos, the Fayum Project (KU Leuven): https://www.trismegistos.org/fayum/fayum2/gen_intro.php
- UCL Digital Egypt, the Fayum: https://www.ucl.ac.uk/museums-static/digitalegypt/fayum/index.html

These sit alongside the existing English Wikipedia, Arabic Wikipedia and State Information Service sources, on both section leads and on every item. The `Faiyum-Egypt` and `Al-Fayyum` Britannica URLs both 404; `Al-Fayyum-Egypt` is the live one.

## Figures handled
Rule for this pass: a figure stays only if two independent publishers carry it; Wikipedia English and Arabic count as one publisher. Where a second publisher was not found, the figure was removed from both languages and the sentence kept.

| Figure | Where | First publisher | Second publisher checked | Outcome |
| --- | --- | --- | --- | --- |
| basin area 1,270 and 1,700 km² | history 1 | English Wikipedia | Britannica Al-Fayyum and Lake Qarun, Trismegistos, UCL — none gives an area | dropped, EN and AR; the copy now says the references do not agree on a single figure |
| 3000 BC (lake first appears) | history 2 | English Wikipedia | Britannica Lake Qarun, Trismegistos, UCL — none dates it | dropped, EN and AR; "the early dynastic period, about the time of Narmer" |
| 2300 BC (Bahr Yussef widened) | history 3 | English Wikipedia | same four — no date | dropped, EN and AR; "in the Old Kingdom" |
| 230 BC (nearest Nile branch shrinks) | history 3 | English Wikipedia | same four — no date | dropped, EN and AR |
| 1,000 km² by 1910, 20,000 acres, 1903-1905 | history 8 | English Wikipedia, quoting the 1911 Britannica | the 1911 Britannica is the same work, so it is not a second publisher | dropped, EN and AR; "by the early twentieth century", "within a few years" |
| 445,210 feddans | history 8 | SIS ("445, 21 thousand feddans") | no second publisher found | dropped, EN and AR |
| 24 km (Bahr Yussef, Lahun to Fayoum) | see 1 | English Wikipedia | SIS, Britannica, Trismegistos, UCL — none gives the length | dropped, EN and AR |
| 45 m below sea level (Birket Qarun) | see 2 | Arabic Wikipedia | Trismegistos Fayum Project ("about 45 m below sea level") | kept and declared |
| 254 m, 106 m, 50 m, 53 m, 78 m, 300 m, 350 m, 400 m, 15 km, 8-10 km (escarpments) | see 6 | Arabic Wikipedia only | Britannica, Trismegistos, UCL, USGS and the Egyptian Environmental Affairs Agency geology files carry the formations but not these heights | all dropped, EN and AR; the item now names the escarpments and the mesas without heights |
| 90 km south-west of Cairo | see lead | SIS ("south west of Cairo at 90 km distance") | English Wikipedia gives 62 miles, about 100 km; the two disagree by about 10 km | kept, because SIS carries the figure the copy prints; the disagreement is recorded here |

`node scripts/number-audit.mjs faiyum-oasis` reports 1 number checked, 1 declared with two publishers, 0 problems.

## Test changes in the same patch
- `tests/faiyum-oasis-article.test.ts`: the copy-keyword list drops `3000 bc`, `2300 bc`, `1910` and `445,210`; the area assertions now check that the copy declines a single figure; the canal assertion drops the 24 km; the escarpment test now checks the named escarpments and asserts that no height or distance is printed; `reviewedAt` and `numberAudit` move to `2026-12-28`; a new test compares the figure sets of every item between English and Arabic.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, and `sourceLabels` entries for the four new publishers.
