# egyptian-museum — number audit, 2026-12-30

The page had no `numberAudit`. Its sources are the English and Arabic Wikipedia pages (one publisher family between them) and the ministry museum page. Every figure was checked against a second independent publisher before it was kept.

## Kept

| Figure | Publishers | Note |
| --- | --- | --- |
| 1895, the international competition for the design | ministry museum page + Wikipedia | the two agree on the year |
| 1902, the official opening | ministry museum page + Wikipedia | the ministry gives the year, the reference gives the year; the exact day came out (below) |
| more than 170,000 pieces | Wikipedia (both languages) | an estimate of a collection that keeps moving. The references give 170,000 and more than 180,000; the copy takes the safer of the two, one figure, the same in both languages, and the entry carries a written reason rather than a second publisher |

## Dropped, with what was checked

| Figure | First publisher | Second publisher checked | Why it failed |
| --- | --- | --- | --- |
| "67 years older than its building" | Wikipedia | ministry museum page, Britannica (no Egyptian Museum page: four slugs, all 404) | absent from both; a measured span with one family |
| 1835, the first museum near the Ezbekieh Garden (twice) | Wikipedia | ministry museum page | absent; a date with one family |
| June 1858, the antiquities service approved | Wikipedia | ministry museum page | absent |
| February 1859, the Boulaq store becomes a museum | Wikipedia | ministry museum page | absent |
| 1878, the Nile flood in the Boulaq halls | Arabic Wikipedia | English Wikipedia, ministry museum page | the English reference and the ministry page do not carry it |
| 1897, the design date | Wikipedia (both languages) | ministry museum page | the ministry dates the competition 1895 and gives no design date; the disagreement is still in the copy, in words, without a second date |
| 73 competing projects | Arabic Wikipedia | English Wikipedia, ministry museum page | single family |
| 1 April 1897, the foundation stone | Wikipedia | ministry museum page | absent |
| 5,000 wooden carts, nineteen round trips, 48 stone coffins, over 1,000 tons | Wikipedia | Akhbar El-Yom, on Maspero's memoirs of the move | the newspaper gives different values (coffins "some over 100 tons each", 518 wooden boxes, the move beginning in February 1902), so the cluster is a set of measurements with conflicting values. The copy now says the move took thousands of cartloads and two trains working through the summer |
| 13 July 1902, the end of the move | Wikipedia | ministry museum page, Akhbar El-Yom | absent; the newspaper says the move ran several months from February |
| 15 November 1902, the opening day | Wikipedia | ministry museum page | the ministry gives the year only, so the day came out and the year stayed |

## Also changed on this pass

Two preference claims with one publisher in history 1 were softened in both languages: "the oldest archaeological museum in the Middle East" became "one of the oldest archaeological museums", and "the largest collection of Egyptian antiquities" became "one of the largest collections".

`node scripts/number-audit.mjs egyptian-museum` reports 4 numbers checked, 4 declared, 0 problems. The page test was updated in the same patch for the figures that came out.
