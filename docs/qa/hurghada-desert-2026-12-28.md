# Hurghada desert — sources and numbers pass, 2026-12-28

One page, one patch. The page has no `history` section: it is a `see`-only page of four items.

## Sources
The block already carried the Egyptian tourism guide and English Wikipedia. The Red Sea Governorate page (`https://www.redsea.gov.eg/cityDetails/3`) is added as the third publisher, and every item now carries two sites instead of one.

## Figures handled
The copy carries **no figures at all**: no digits in the lead, none in the four items. There was therefore nothing to declare in `numberSources`, and `node scripts/number-audit.mjs hurghada-desert` reports 0 numbers checked and 0 problems.

Candidate figures that were considered and are not in the copy, so a later pass does not go looking for them:
- distances from Hurghada to the Red Sea Mountains: the tourism guide and the governorate page describe the mountains without a distance
- dune field extents or trip lengths: neither publisher gives one
- any quad, jeep or camel trip price: prices are out of scope for this page and are not printed

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, plus a `sourceLabels` entry for the governorate page.

## Test changes in the same patch
None needed: the page has no dedicated test file. The global `tests/sources-verified.test.ts` checks now apply to it, and the nearby-context and nature/market tests already cover it.
