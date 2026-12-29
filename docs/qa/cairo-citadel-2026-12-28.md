# Cairo Citadel — numbers pass, 2026-12-28

The page carried no non-Wikipedia publisher and a dense run of construction dates. This pass gives it a second publisher, settles every figure, and removes the claims it cannot support.

## Sources added
- UNESCO World Heritage Centre, Historic Cairo: https://whc.unesco.org/en/list/89/
It sits on the block and on every item alongside the English and Arabic references, and it carries the two figures that survive.

## Figures handled
| Figure | Where | First publisher | Second publisher, meaning | Outcome |
| --- | --- | --- | --- | --- |
| 1979 (Historic Cairo inscribed) | history 1 | UNESCO | English Wikipedia | kept |
| 1176 (Saladin begins the citadel) | history 2 | UNESCO ("During the Ayyubid state (1176 AD), the citadel was established") | English and Arabic references | kept |
| 20 km (Saladin's wall) | history 2 | English Wikipedia | no second publisher | claim removed, EN and AR; "a long wall" |
| 1183, 1184 (citadel completed), 1238 (wall still building) | history 2, history 3 | English Wikipedia | no second publisher | dates removed, EN and AR; the sentences say "within a few years" and "still being built later" |
| 85 m (Yusuf's Well) | history 3, history 8 | English and Arabic Wikipedia | no second publisher | claim removed; "a deep shaft" |
| 1206, 1293, 1341, 1313-1314, 1312 | history 4 | English Wikipedia | no second publisher | dates removed; the periods are named (Ayyubid, Mamluk) |
| 1805, 1811, 1816, 1825, 1828, 1848 | history 5 | English Wikipedia | UNESCO dates the Ottoman period 1517-1805 and the Muhammad Ali mosque 1815-1865, which does not match the spans the copy used | dates removed; "during his rule", "later in his rule" |
| 1828-1848, 1830-1848, 1857, 1318 | history 6, see 2 | English Wikipedia | no second publisher | dates removed; "in Muhammad Ali's reign", "Mamluk hypostyle mosque" |
| 1946, 1983 | history 7, see 3 | English Wikipedia | no second publisher | dates removed; "until the British left", "later opened" |
| 18 towers | history 8 | Arabic Wikipedia | no second publisher | the count is dropped entirely; the copy says "towers" and makes no number claim |
| 1857, 1300s, 1937, 1949, 1982, 1993, 1814, 1983, 1310, 1825 | see 2, see 3, see 4 | English Wikipedia | no second publisher | dates removed; periods named instead |
| a chandelier of about a thousand kilograms | see 3 | English Wikipedia | no second publisher | the weight claim is dropped; the chandelier and its donor stay |

## No figure is written out as a word
Every claim removed above was removed outright, not respelled. The page does not say "eighteen towers", "a score of" or "in the nineteenth century" where the figure had one publisher. Where a time reference was needed, it is a named period a publisher supports (Ayyubid, Mamluk, Ottoman, Muhammad Ali's reign, the modern era), never a century standing in for a date.

`node scripts/number-audit.mjs cairo-citadel` reports 2 numbers checked, 2 declared with two publishers, 0 problems.

## Test changes in the same patch
- `tests/cairo-citadel-article.test.ts`: the history keyword list is rebuilt around the figures that survive; the mosque-date test now checks the descriptive wording and asserts that no mosque date is printed; `reviewedAt` and `numberAudit` are asserted at `2026-12-28`.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, and a `sourceLabels` entry for UNESCO Historic Cairo.
