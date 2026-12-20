# Cairo Citadel build-out, 2026-12-20

Place: `cairo-citadel` (قلعة صلاح الدين), Cairo. It had a four-line history with no items, a three-item see section and a one-line blurb.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 8 items, see to 6 items, bilingual, every item carrying its own https source URLs. `sourceLabels` added, `map` set to 30.02944444 / 31.26138889, `reviewedAt` 2026-12-20.
- `src/lib/encyclopedia/governorate-profiles.json`: the Cairo key-place summary now equals the see lead.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/cairo-citadel-article.test.ts`: 10 tests.

## Sources

- https://en.wikipedia.org/wiki/Cairo_Citadel
- https://ar.wikipedia.org/wiki/قلعة_صلاح_الدين_الأيوبي_(القاهرة)

The Arabic page is a disambiguation title, so the (القاهرة) article is the one cited, not the bare title.

## Care points

1. **The mosque dates contradict the same English page.** Its history section gives 1828-1848; its mosques section gives 1830-1848, completed only in 1857 under Said Pasha. The Arabic page keeps 1828-1848. All three readings are in the copy and nothing is resolved.
2. **The massacre of 1811 is told as the founding act of the Muhammad Ali layer**, with the banquet, the road to Bab al-Azab and the gunmen firing from above, as both pages describe it.
3. **Two enclosures, one working military site.** The northern enclosure was the garrison and holds the National Military Museum; the southern was the sultan's residence and holds the mosque. The page says plainly that the military still keeps part of the site and that only some of the four mosques are open.
4. **The mosque has its own page in the guide**, so this article cross-references it and does not duplicate it.
5. **The Mamluk layer is mostly gone.** The Ablaq Palace, the Great Iwan and the aqueduct are described, with the note that most of it fell into ruin in the Ottoman period and was demolished in 1825.
6. **The Arabic page carries the defensive detail the English one does not**: 18 towers in the northern enclosure, half-round Ayyubid towers against square-based ones from al-Adil's reign, and the arrow slits it calls mazaghill.
7. **No prices, no hours, no clock times.** The page says to check the current position on opening, tickets and which museums are running.

## Verification

- `npm run build` clean; full suite 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present.
