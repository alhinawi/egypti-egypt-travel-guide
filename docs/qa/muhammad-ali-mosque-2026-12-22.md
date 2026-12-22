# Muhammad Ali Mosque build-out, 2026-12-22

Place: `muhammad-ali-mosque` (مسجد محمد علي), inside the Citadel of Cairo. It had a two-sentence history with zero items and three see items sourced only to the ministry page.

## What changed

- `src/lib/encyclopedia/articles.json`: history rebuilt as a lead plus 10 items, see rebuilt as 6 items, bilingual, every item carrying both references. `sourceLabels` added, `map` added at 30.028611 / 31.259722, `reviewedAt` 2026-12-22.
- `src/lib/cairo-rich-places.json`: the catalogue blurb now equals the see lead.
- `tests/muhammad-ali-mosque-article.test.ts`: 11 tests.

## Sources

- https://en.wikipedia.org/wiki/Mosque_of_Muhammad_Ali
- https://ar.wikipedia.org/wiki/مسجد_محمد_علي
- https://egymonuments.gov.eg/en/monuments/muhammad-ali-mosque/

## Care points

1. **The build dates conflict three ways and all are carried**: 1246-1265 AH / 1830-1848 with 1848 as the foundation year in the Arabic reference, "built between 1832 and 1857" in the English opening, and groundbreaking 1830 with completion 1857 in the same page. The copy states all three and resolves none.
2. **The architect is settled differently on each page**: Yusuf Bushnaq, a Turkish engineer, named by the Arabic reference in 1830; the English reference has Pascal Coste's neo-Mamluk proposal rejected and the Ottoman design's architect unknown, probably Greek or Armenian. Both are carried; both pages agree the executing engineer is unidentified.
3. **The courtyard is measured differently**: 55 by 57 metres in English against 53 by 54 in Arabic. Both figures stay.
4. **The minaret height differs**: over 80 metres against 84 metres, with the Arabic page's 256 steps to the second balcony.
5. **The clock's date differs**: 1845 in the Arabic reference, around 1846 in the English one, both as a gift from Louis Philippe of France.
6. **The alabaster is told as a decision and a loss**: chosen to revive a declining local industry, then the upper panels taken for Abbas I's palaces and replaced with wood painted to look like marble.
7. **The citadel's access is separated from the mosque's**: the site is partly military, so access to the fortress is not access to the mosque, and the Cairo Citadel page already covers the fortress. The neighbouring Mamluk mosques are cross-referenced rather than repeated.
8. **No money and no hours**: the English page's restoration costs in Egyptian pounds, the ministry's ticket and visiting data are all excluded.

## Verification

- `npm run build` clean; full suite 1514 pass, 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present, no money markers.
