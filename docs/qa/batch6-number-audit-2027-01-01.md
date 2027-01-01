# Batch 6 — number audit for eight priority pages (2027-01-01)

Pages: saqqara · mount-sinai · wadi-el-gemal-national-park · saint-catherine-s-monastery · djoser-step-pyramid · fuwwah · wadi-degla · petrified-forest-cairo.

Audited pages after this batch: 94. Numbers checked: 715, declared 616, problems 0.

## saqqara (5 declared)

The Cairo distance is gone: the English reference gives 30 km and the ministry page 40 km, and the disagreement survives rounding, so the lead now says the sources measure it differently and the visitor should treat any figure as approximate. Kept: 1979 (UNESCO property documentation + ministry page), 1850 and 1851 (Britannica Serapeum + English reference).

## mount-sinai (8 declared)

Kept 2,285 metres (English reference + Rough Guides), 3,750 steps (English reference + Lonely Planet), 548 and 565 (ministry + English reference). Dropped 2,287 (a two-metre variant that disappears on rounding), 2,629 for Mount Catherine (one publisher; the peak is still named), and 1934 for the summit chapel (one publisher).

## wadi-el-gemal-national-park (8 declared)

Kept 2003 and 7,450 square kilometres (State Information Service + English reference), 1817 (phys.org + English reference). Dropped the 4,770 land / 2,100 marine split, the 450 coral and 1,200 fish counts, and the 24 km coast distance: each rested on the English reference alone.

## saint-catherine-s-monastery (13 declared)

Kept 548 and 565 (ministry page gives the Justinian building 548-565 and his reign 527-565), 527 (same page, library founding), 1106 (ministry Fatimid mosque page, 500 AH / 1106 AD), 1844, 1859 and 1933 (Codex Sinaiticus project history + English reference), 2002 and 954 (UNESCO decision 26 COM 23.5), 2017 (Reuters + English reference), 2025 (EIPR + English reference). Dropped 1505 and 1507 (sack and Baumgarten visit), 1869 and 2003 (donation act and its discovery), the 380s (written as the late fourth century in both languages), and the three peak distances.

## djoser-step-pyramid (9 declared)

Height kept at about 62 metres: Britannica gives about 200 feet (61 m) and the English reference 62.5 m, which agree at rounding, so the figure is written as approximate and both publishers are named. Kept 14 years and 2020 (Ahram Online + English reference). Dropped the 109 by 121 metre base, 2006 and 2011. "27th century BC" is now "twenty-seventh century BC" in English to match the Arabic.

## fuwwah (1 declared)

The mosque count stays as "more than 300" from the Ahram daily, the approximate form the rule allows on one publisher, and the page says the governorate publishes an exact count of its own that is left out for want of a second publisher. Dropped the exact 365, the 1885 census population, 1824, 1250, and the 181 km / 98 km distances.

## wadi-degla (1 declared)

1999 stays (cabinet decision text on the Egyptian law site + Nature Conservation Egypt). Dropped the 30 km length, the 50 metre walls, the 60 million year age (now "tens of millions of years"), the 17 January date and the 1983 law year: each had one publisher.

## petrified-forest-cairo (5 declared)

Kept 1989 (Cairo portal + FAO decree record), 70 and 100 metres for the formation thickness (Cairo portal + the geological study), 944 (FAO + study). Dropped the 28 metre trunk length and the 30 km distance from the city.

## Checks

- `node scripts/number-audit.mjs` — 94 pages, 715 numbers, 616 declared, 0 problems.
- Parity — zero differences on all eight pages.
- `tests/batch6-audit.test.ts` gates the batch: every page carries the audit, every dropped figure stays out in both languages, and every kept figure names a publisher that is not Wikipedia alone. All three fail when the old state is restored.

كميات حروف اتفحصت: 0 — no spelled-out unit quantity on these pages; the debt file stays empty.
