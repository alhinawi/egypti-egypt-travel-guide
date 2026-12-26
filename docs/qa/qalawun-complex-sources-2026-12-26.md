# Qalawun complex: second sources for three history items, 26 December 2026

Place: `qalawun-complex`, Cairo, al-Muizz Street at Bayn al-Qasrayn.

## What changed

`src/lib/encyclopedia/articles.json` -> `qalawun-complex.history.items`:

- item 1 (construction speed): added Archnet (`https://www.archnet.org/sites/1551`, "1284-5") and Discover Islamic Art / Museum With No Frontiers (`islamicart.museumwnf.org`, AH 683 / AD 1284 to AH 684 / AD 1285, and the supervisor mobilising the workforce and forbidding it to work elsewhere to speed completion).
- item 3 (damage and repair): added Museum With No Frontiers, which records the 1302 earthquake and al-Nasir Muhammad's 1303 restoration of the minaret with its dated inscription.
- item 4 (twentieth-century dome): added the English reference beside Archnet; both give Max Herz Bey's 1903 concrete dome as a copy of al-Ashraf Khalil's.

No copy changed, English or Arabic; every sentence stays attributed as before.

## What remains single-source inside these items

- The 1776 Katkhuda sabil across the street and Pascal Coste's 1817 measurements in item 3 are given only by the English reference. The item now carries two independent sites, but those two dates do not. Options: find a second source for the sabil's date, or drop the two dates.
- The thirteen months, the under-six-month hospital and the four-month mausoleum in item 1 are the English reference's figures; Archnet and Museum With No Frontiers corroborate the 1284-1285 span and the forced pace, not the month counts.

## Checks

- JSON parses; item counts unchanged (history 6, see 6); no bilingual text touched.
- `tests/qalawun-complex-article.test.ts` asserts copy strings that are unchanged, so it should still pass. The suite was not run in this session: `npm ci` in this sandbox did not finish inside the run window, so no test run and no visual pass happened here.
