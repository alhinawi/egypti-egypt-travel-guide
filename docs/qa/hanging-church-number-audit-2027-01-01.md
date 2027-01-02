# Hanging Church — number audit (2027-01-01)

Scope: every figure in the `history` and `see` items and in both section intros of `hanging-church`.
Rule applied: a year or a count stays only with two independent publishers; an estimate stays with one
publisher when the sentence names it and the wording is approximate.

## Kept, with the second publisher

| figure | where | publishers |
| --- | --- | --- |
| 831 to 849 (patriarch Joseph I) | history 3 | English Wikipedia + Rosicrucian Egyptian Museum (Coptic monuments) |
| 1998, 2011 (restoration) | history 6 | English Wikipedia + State Information Service (1998) and the Coptic monuments page (2011) |
| around 1300 (door panels) | history 6, see 3 | English Wikipedia + British Museum collection record, "1300 (circa)" |
| about 23 by 18.5 by 9.5 metres | history 8, see 2 | Arabic Wikipedia + State Information Service, which gives 23 by 18.5 by 9.5 |
| eight columns on each side | history 8 | Arabic Wikipedia + State Information Service |
| about six metres of risen ground | history 1, see 6 | estimate, English reference named in the sentence |

## Carried as a named disagreement instead of a figure

The icon count is stated as a disagreement, not as one number: the State Information Service says 90,
the English and Arabic references say 110, and the Ministry of Tourism page puts the oldest icons in the
fifteenth century where the English reference puts them in the eighth. The sentence names each publisher.

## Removed, and what the sentence says now

| removed | where | before → after |
| --- | --- | --- |
| 284 (carved beam date) | history 3 | "a carved beam over the entrance dated 284, the start of the Coptic era" → "a carved beam over the entrance that is read as carrying a date from the start of the Coptic era" |
| 19th century BCE, 6th century BCE (fortress origin) | history 2 | "some date it to the 19th century BCE after Pharaoh Sesostris … others to the late 6th century BCE under Nebuchadnezzar" → "some date it to a campaign of Pharaoh Sesostris against the Babylonians … others to Nebuchadnezzar's conquest of Egypt" |
| 840 (governor Ali ibn Yahia) | history 4 | "in 840 the governor Ali ibn Yahia the Armenian partly destroyed the church" → "the governor Ali ibn Yahia the Armenian partly destroyed the church" |
| 1047 (pope moves to Cairo) | history 4 | "at this church in 1047, under Pope Christodolos" → "at this church under Pope Christodolos" |
| 1983 (chapel ceiling collapse) | history 6 | "collapsed in 1983 when an engineer removed an interior column" → "collapsed when an engineer removed an interior column" |
| 1992 (earthquake) | history 6 | "the 1992 Cairo earthquake damaged the walls" → "an earthquake damaged the walls" |
| 1898 (Nakhla al-Baraty Bey) | history 7 | "in 1898 when he was overseer" → "when he was overseer" |
| 1967 (Zeitoun) | history 7 | "the apparition of the Virgin at Zeitoun after 1967" → "the apparition of the Virgin at Zeitoun" |
| 15 columns on the ambon | history 8 | "with 15 Islamic columns mounted on a white marble slab" → "mounted on marble columns"; the ministry page gives ten columns, so the count is a disagreement with no second voice |
| twenty-nine steps | history 1 | "approached by twenty-nine steps" → "reached by a long flight of steps" |
| ten wooden panels | history 6, see 3 | "a set of ten wooden panels" → "a set of carved wooden panels" |
| 110 icons in the intro and the see intro | history intro, see intro | "it still holds 110 icons, the oldest from the 8th century" → "a wall of icons the sources count differently" |

## Gates

- `node scripts/number-audit.mjs hanging-church` — 18 numbers checked, 18 declared, 0 problems.
- `node scripts/number-parity.mjs` — 0 items where the two languages carry different numbers.
- `tests/hanging-church-article.test.ts` — 16 tests, including a negative test that fails if any removed
  figure returns to the reader text, and one that fails if a figure in an item is not declared in that
  item's `numberSources`.

كميات حروف اتفحصت: 4 («six metres» / «ستة متر» في history 1 و see 6، و«eight columns» / «تمانية عواميد»
في history 8 بلا وحدة قياس فمش داخلة البوابة). الأربعة كلهم متسجلين في numberSources أو مش عليهم وحدة.

`numberAudit` moved to 2027-01-01; `reviewedAt` stays 2026-12-21.
