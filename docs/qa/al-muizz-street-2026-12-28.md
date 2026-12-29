# Al-Muizz Street — numbers pass, 2026-12-28

The page was sourced only to the English and Arabic references and carried dates on nearly every monument. This pass adds a second publisher, keeps the two figures it can support, and removes the rest outright.

## Sources added
- UNESCO World Heritage Centre, Historic Cairo: https://whc.unesco.org/en/list/89/
On the block and on every item, alongside the two references.

## Figures handled
Test for each figure: is it carried by two publishers with the same meaning? If yes it stays. If not, the claim is removed from the sentence. No figure was respelled as a word and no century was substituted for a date.

| Figure | Where | First publisher | Second publisher, meaning | Outcome |
| --- | --- | --- | --- | --- |
| 969 (Fatimids take Egypt, Cairo founded) | history 2 | UNESCO ("Cairo was founded... in 969 AD") | English and Arabic references | kept |
| 1176 (Saladin begins the Citadel) | history 3 | UNESCO | English and Arabic references | kept |
| 11th century (Badr al-Jamali's walls), 1937 (street renamed) | history 1 | Arabic Wikipedia | no second publisher | both removed; the vizier and the caliph stay in the sentence |
| 970 (city planned) | history 2 | English Wikipedia | no second publisher | removed; "he then planned and built" |
| 1171 (end of the Fatimid regime) | history 3 | English Wikipedia | no second publisher | removed; "after the Fatimid regime ended under Saladin" |
| 1013, 1839, 1125, 1744, 1339, 1828, 1456, 1229, 1386, 1304, 1285, 1535, 1250, 1425, 1744 | history 4, see 1 | English Wikipedia | no second publisher for any of them | dates removed from the monument list; the names and the order stay |
| 16th-century (al-Ghuri complex), 1505, 1735, 1820, 1420, 1796, 1160, 1650 | history 5, see 3 | English Wikipedia | no second publisher | dates removed; the monuments stay |
| 1997, 1998, 34 monuments, about 67 nearby, 33 restored, 210 monuments, the 1992 earthquake, about 600 m, about 80 cm | history 6 | English and Arabic Wikipedia | no second publisher | removed; the project is described, and the first phase is described without measurements |
| one kilometre, about 2.5 kilometres, about 8 kilometres | history 7 | English and Arabic Wikipedia give different distances for the same walk | no single figure survives | all removed; the copy says the two references measure the walk differently and describes the short walk and the half-day round without distances |
| 40 per cent of the architectural fabric | history 8, see 6 | Arabic Wikipedia | no second publisher | removed; "a large part" |
| 1456, 1796 (see 6) | see 6 | English Wikipedia | no second publisher | removed |

`node scripts/number-audit.mjs al-muizz-street` reports 2 numbers checked, 2 declared with two publishers, 0 problems.

## Test changes in the same patch
- `tests/al-muizz-street-article.test.ts`: the copy-keyword list is rebuilt around the figures that survive; the walk-distance test now asserts that no distance is printed; the restoration test asserts that no restoration date or count is printed; `reviewedAt` and `numberAudit` are asserted at `2026-12-28`.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, and a `sourceLabels` entry for UNESCO Historic Cairo.
