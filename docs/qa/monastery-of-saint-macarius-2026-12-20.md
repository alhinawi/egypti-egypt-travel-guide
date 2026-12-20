# Monastery of Saint Macarius the Great build-out, 2026-12-20

Place: `monastery-of-saint-macarius-the-great` (دير الأنبا مقار), Beheira governorate, Wadi el-Natrun. The atlas entry and the Beheira key place existed with a one-line blurb; this pass builds the full article.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 8 items, see to 6 items, bilingual, every item carrying its own https source URLs. `map` set to 30.29139 / 30.47611. `reviewedAt` 2026-12-20.
- `src/lib/atlas-places.json`: `description` now equals the see lead.
- `src/lib/encyclopedia/governorate-profiles.json`: `beheira.key_places[monastery-of-saint-macarius-the-great].summary` now equals the see lead.
- `tests/monastery-of-saint-macarius-article.test.ts`: 12 tests, including one that the place keeps `culture` and carries `religious` (the additive model settled the same day).

## Sources

- https://en.wikipedia.org/wiki/Monastery_of_Saint_Macarius_the_Great
- https://ar.wikipedia.org/wiki/دير_الأنبا_مقار

Both https. The Arabic page is a close parallel of the English one but carries details of its own, notably the visiting rules and the vacant abbatial seat; each is attributed where used.

## Care points

1. **The relics.** John the Baptist and Elisha are carried as a claim, with the 1976 discovery, the November 1978 announcement and the dispute it caused, including the Muslim position that prophets' bodies do not decay and the existing shrines attributed to those prophets. Nothing is asserted.
2. **The abbot's killing.** The 2018 killing of Anba Epiphanius is stated with its date and the vacant seat, factually, with no editorialising.
3. **Visiting rules.** Given as the Arabic reference records them: prior permission needed, not during fasting periods, group trips not permitted, personal and small family visits allowed, and the page tells the reader to check the current position. No hours and no prices anywhere.
4. **A working monastery.** The see section says the qallali are the monks' homes rather than exhibits, and asks the visitor to dress modestly and ask before photographing anyone.
5. **Where it sits.** The page places it in Wadi El Natrun, on the edge of the depression and facing the south-western entrance of Sadat City, 92 km from Cairo on the desert road, and keeps Sadat City as an orientation point rather than a town to visit.

## Verification

- `npm run build` clean; full suite 1314 tests, 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections, all read.
- Live check after deploy: both canonical pages, key phrases present, no `http://` source links.
