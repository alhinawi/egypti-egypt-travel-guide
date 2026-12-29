# Hurghada markets — sources and numbers pass, 2026-12-28

One page, one patch. The page has no `history` section: it is a `see`-only page of four items.

## Sources
The block already carried the Egyptian tourism guide and English Wikipedia; every item now carries both, so each item has two publishers.

## Figures handled
The page ends this pass with **0 numbers**, so every candidate figure is listed with why it failed.

| Figure | Where | First publisher | Second publisher checked | Outcome |
| --- | --- | --- | --- | --- |
| close to 40 km (length of the Hurghada strip) | see 2 | English Wikipedia | the tourism guide and the SIS Hurghada page carry neither a length nor a distance | dropped, EN and AR; "stretching a long way along the coast" |
| late 19th century (Ababda settlement) | see 4 | English Wikipedia | tourism guide says only "what started as a fishing village"; SIS gives no date | dropped as a numeral, EN and AR; "the late nineteenth century" |
| 1905 (city officially established) | see 4 | English Wikipedia | tourism guide and SIS give no founding date | dropped, EN and AR; "the early twentieth century" |

`node scripts/number-audit.mjs hurghada-markets` reports 0 numbers checked and 0 problems.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`.

## Test changes in the same patch
None needed for the page itself; `tests/hurghada-markets-fold-in.test.ts` and the nature/market tests still cover it, and the global sources-verified checks now apply.
