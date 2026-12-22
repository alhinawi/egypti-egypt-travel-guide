# Hatshepsut temple build-out, 2026-12-22

Place: `hatshepsut` (معبد حتشبسوت بالدير البحري), Deir el-Bahari, Luxor west bank. It had a long four-paragraph history with no items, a three-item see section sourced only to the English page, and no source labels or map point.

## What changed

- `src/lib/encyclopedia/articles.json`: history rebuilt as a lead plus 11 items, see extended from 3 to 6 items, bilingual, every item carrying its own https source URLs and both references. `sourceLabels` added, `map` added at 25.738278 / 32.606583, `reviewedAt` 2026-12-22.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/hatshepsut-temple-article.test.ts`: rewritten for the item model, keeping the old guards (unknowns stay unknown, no visit logistics, Arabic calques and tatweel).
- `tests/hatshepsut-temple-article.spec.ts`: item count 3 to 6.

## Sources

- https://en.wikipedia.org/wiki/Mortuary_temple_of_Hatshepsut
- https://ar.wikipedia.org/wiki/معبد_حتشبسوت
- https://en.wikipedia.org/wiki/Hatshepsut

## Care points

1. **The architect is settled on one page and open on the other**: the English reference says the identity is unclear and names Senenmut and Hapuseneb as candidates; the Arabic reference states that Senenmut designed and executed it. Both are carried, and the copy says which page says what.
2. **The height disagrees**: 24.5 metres in the English reference against 97 feet, about 30 metres, in the Arabic one. Both figures stay, with no verdict.
3. **The monastery's lifetime disagrees**: to the eighth century in English, to the eleventh in Arabic. Both are given.
4. **The Arabic page carries its own judgement on the early twentieth-century reconstruction**, calling it misguided. It is carried as that page's judgement and set beside the Polish mission's work rather than over it.
5. **The pharaoh herself is now in the history**, because the temple is her argument: the regency for Thutmose III, the co-rule from about 1479 to about 1458 BC, the male presentation in a patriarchy, and the building programme at Karnak and here.
6. **Where it sits is stated first**: a bay in the cliffs on the west bank opposite Luxor, with the Valley of the Kings behind the same mountain, and the site as a separate day from the town and the east bank.
7. **No prices and no hours**: nothing from the ministry page's visiting data is used, and the "opened to the public in March 2023" line was dropped so the page makes no access claim beyond checking the current position.

## Verification

- `npm run build` clean; full suite green.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present, no money markers.
