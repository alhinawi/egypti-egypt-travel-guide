# Blue Lagoon build-out, 2026-12-20

Place: `blue-lagoon` (البلو لاجون), South Sinai, inside the Abu Galum protected area. It was a stub with a one-line see blurb and no sources of its own.

## What changed

- `src/lib/encyclopedia/articles.json`: `blue-lagoon` see section rebuilt to 5 sourced items and a full lead, English and Egyptian Arabic, each item carrying its own https source URLs. No history section, which is this catalogue's convention for nature and market entries and is pinned by `tests/nature-market-sections.test.ts`. `reviewedAt` 2026-12-20.
- `src/lib/data.ts`: the catalogue description now equals the see lead, and the entry's `source` is the Arabic Wikipedia page for the protectorate. `tests/guide.test.ts` now also accepts `ar.wikipedia.org` in its source allowlist, since this is an Arabic-language guide and the protectorate has no English Wikipedia page.
- `tests/blue-lagoon-article.test.ts`: 10 tests.
- `tests/nearby-context.test.ts` and `tests/coverage.test.ts`: unchanged counts stay 146, because no history was added.

## Sources

- https://ar.wikipedia.org/wiki/محمية_أبو_جالوم
- https://ecoegyptexperiences.com/protected-areas/abu-galum-protected-area/

## Care points

1. **The protectorate facts.** Decree 1511 of 1992, amended by 33 of 1996; about 500 km², of which 350 land and 150 marine; the boundaries; 165 plant species of which 44 are local; the underwater cave system reaching more than 100 m and described by the source as unstable. All attributed, none generalised.
2. **The three sites.** The page keeps the lagoon, the reef and the Blue Hole apart and says plainly not to treat them as one beach.
3. **No prices.** The source material includes entry fees and camp rates in Egyptian pounds; none of it is in the copy. The page says transport, stays and sea conditions are local arrangements and tells the reader to check the current position, including the travel advice for the area.
4. **A Bedouin coast, not a facility.** The see lead says there are no resorts and no beach furniture on the protected shore.

## Verification

- `npm run build` clean; full suite 1324 tests, 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, and the catalogue card that carries the blurb.
- Live check after deploy: both canonical pages, key phrases present, no `http://` source links.
