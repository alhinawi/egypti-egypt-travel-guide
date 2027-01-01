# Sources a number rests on must appear on the page

Date: 2027-01-01 · patch A of three

## The problem

`numberSources` is an audit field: it records the publishers behind a figure. The page renders its chips from `sources` / `source_urls` / `sourceLabels` — per item, falling back to the section. So a figure could be audited against the Ministry of Tourism, a peer-reviewed paper or the Arabic press while the reader only ever saw "Wikipedia".

Counted on 2027-01-01: **27 audited pages, 69 distinct URLs** in that state.

## What this patch does

- Seven visitor-facing pages now carry their real publishers in the item's `source_urls`, so the chips show them: marsa-alam · dahab · grand-egyptian-museum · saint-catherine-s-monastery · mount-sinai · mosque-of-ibn-tulun · wadi-el-gemal-national-park.
- Every one of those URLs has a `sourceLabels` entry, ordered official and peer-reviewed first, Wikipedia last.
- `tests/number-sources-visible.test.ts` is the new gate. It fails when a figure's publisher is declared in the audit but absent from the page, and it fails when a page listed as debt is already clean (the list only shrinks).
- `scripts/source-visibility-debt.json` holds the 20 pages still to migrate; patches B and C empty it.

## http-only publishers

A publisher that serves only http cannot be a chip (this project links https only), so it stays in `numberSources` and the gate ignores it. Three of the twelve http URLs turned out to be https-capable and were upgraded rather than dropped: the EJARS paper at Sohag University (`ejars.sohag-univ.edu.eg`) and the architecture blog for Rosetta. Two remain audit-only because they have no https address: `giza.gov.eg` (Golden Mummies) and `newvalley.gov.eg` (Farafra tourism). Neither leaves a figure on a single publisher — `tests/sources-verified.test.ts` still passes on both pages — so no number had to be removed for this reason.

كميات حروف اتفحصت: 0 — no figure was removed or reworded in this patch; it only makes existing sources visible.

## Gates

build ✅ · typecheck ✅ · verify:export ✅ (566 pages) · `npm test` 2118/0. Negative case: the gate fails on the 20 pages still in the debt list, which is exactly the condition it exists to catch.
