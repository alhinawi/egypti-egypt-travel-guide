# Mosque of Muhammad Ali — number audit (2027-01-01)

Second publishers used: the Ministry of Tourism and Antiquities page, the State Information Service story on
the mosque, the Museum With No Frontiers database entry, Britannica's Muhammad Ali entry and the Egyptian
presidency page on Muhammad Ali Pasha.

## Kept

| figure | where | publishers |
| --- | --- | --- |
| 1265 AH / 1848, the mosque's date and Muhammad Ali's death | history 3, history 8, history 10 | ministry page + SIS + MWNF + reference |
| 1246 AH / 1830, the start | history 3, history 4, history 10 | SIS + reference |
| 1805, the governorship | history 2, history 10 | SIS + reference |
| 84 metres, the minarets | history 7, see 3 | ministry page + SIS |
| 1769, the birth in Kavala | history 10 | Britannica + the Egyptian presidency |
| 1845 for the clock | history 7 | ministry page + reference |

## Stated as a named disagreement

- The build span: the ministry page, SIS and MWNF give 1830 to 1848; the English reference opens with 1832 to
  1857 and finishes the decoration under Said Pasha. The sentence gives 1830 and 1848 as the agreed points and
  labels 1832 to 1857 as the reference's own reading.
- The clock: 1845 on the ministry page, about 1846 in the reference. Both are in the sentence.
- The minarets: 84 metres in two Egyptian sources, over 80 in the reference. Both are in the sentence.

## Removed, and what the sentence says now

| removed | where | before → after |
| --- | --- | --- |
| 52 metres (dome height), 21 metres (span), 41 metres (hall) | lead, history 6, see 2 | the dome and the hall stay, the measurements go with a note that one page gives them |
| 55 by 57 and 53 by 54 metres (courtyard), 46 windows | history 6 | the fountain, the arcades and the windows stay, the measurements go |
| 256 steps to the second balcony | history 7, see 3 | the minarets stay, the step count goes |
| 29 December 1931, 11 February 1935, 0.8 metres, 1939, 2012, 2014, 2017 | history 9, see 4 | the collapse, the rebuilding, the reopening and the new pulpit stay, the years go with a note |
| 1841, the hereditary rule | history 10 | the fact stays, the year is marked in the sentence as coming from one page |
| 11 metres of alabaster | — | not used in the copy |
| 1820, 1827 (Coste's designs) | history 4 | Coste and Bushnaq stay, the years go |

## Gates

- `node scripts/number-audit.mjs muhammad-ali-mosque` — 23 numbers checked, 23 declared, 0 problems.
- `node scripts/number-parity.mjs` — 0 items where the two languages carry different numbers.
- `tests/muhammad-ali-mosque-article.test.ts` — 13 tests, including a negative test for every removed figure.

كميات حروف اتفحصت: 2 («three metres» / «تلاتة متر» في see 1 — اتشالوا لأن ناشر واحد بس كان بيديهم).

`numberAudit` moved to 2027-01-01; `reviewedAt` stays 2026-12-22.
