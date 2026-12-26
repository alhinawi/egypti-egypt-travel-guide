# Lead-ins and headings in the guard, 26 December 2026

## What changed

- `tests/article-heading-names.test.ts`: the verb list now includes place, begin, arrive, book, bring, wear, eat, buy, stay, head, make, give, visit, choose, spend, allow, expect, try and avoid. "Place it before you go in" was a command that the old list did not recognise. No heading in the catalogue fails under the wider list, so this is a pure strengthening.
- `tests/sources-verified.test.ts`: a flagged page's history and see lead must not open with a command. The clause before the first colon is rendered as a bold lead-in, so it reads as a heading, and a lead-in that starts with a verb tells the reader what to do. Scoped to flagged pages for the same reason as the source rule: eleven pages outside this cluster still carry command lead-ins, and a global assertion would fail CI for work in flight.
- `al-aqmar-mosque`: its see lead opened with "Stand in the street and look at the facade"; it now opens "The facade from the street", with the Arabic changed the same way. `reviewedAt` 2026-12-26.

## Still carrying command lead-ins (other clusters)

luxor-temple, valley-kings, philae, elephantine, hurghada, ras-muhammad-national-park, dahab, giftun, lake-bardawil, and two in this cluster: great-bitter-lake and baltim, which need their atlas and profile hero blurbs changed with the lead.

## Checks

CI runs the suite on the PR. The heading test was re-run against the current catalogue by hand before the change: 700 headings, none failing under either verb list.
