# Eel Garden build-out, 2026-12-20

Place: `eel-garden` (إيل جاردن), Dahab, South Sinai. It was a stub with a short see blurb and one source.

## What changed

- `src/lib/encyclopedia/articles.json`: `eel-garden` see section rebuilt to 5 sourced items and a full lead, English and Egyptian Arabic. No history section, which is this catalogue's convention for nature and market entries and is pinned by `tests/nature-market-sections.test.ts`. `map` set to 28.50503 / 34.52009 from the PADI site entry. `reviewedAt` 2026-12-20.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/eel-garden-article.test.ts`: 10 tests.

## Sources

- https://www.padi.com/dive-site/egypt/eel-garden-3/
- https://dahab101.com/dive-sites/eel-garden

## Care points

1. **The entry is two descriptions.** PADI has a nine-metre canyon reached over the reef plate; Dahab101 has a shore entry at the north end of the promenade over uneven ground. Both are in the copy, each attributed, and the copy does not pick one.
2. **The depth is a profile, not a promise.** Dahab101 gives about 5 to 25 metres for the recreational profile, most dives shallower; PADI's flat reef section at about 20 metres is given as its own detail.
3. **Sightings are not promises.** The PADI list of sharks, whales, dolphins and turtles is carried with the sentence that none of it is promised on any given day.
4. **The name.** The copy keeps the existing guard that the "garden" is an animal colony rather than a park on land, which the section test also pins.
5. **No prices, no hours.** Arrangements are a licensed centre's call and the copy says to check the current position.
6. **The sand.** The silt and bottom-contact point is carried because it is the site's real conservation issue, in the source's own terms.

## Verification

- `npm run build` clean; full suite 1339 tests, 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, all read.
- Live check after deploy: both canonical pages, key phrases present.
