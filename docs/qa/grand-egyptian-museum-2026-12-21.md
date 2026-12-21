# Grand Egyptian Museum build-out, 2026-12-21

Place: `grand-egyptian-museum` (المتحف المصري الكبير), Giza. It had a three-line history with no items and a three-item see section.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 8 items, see to 6 items, bilingual, every item carrying its own https source URLs. `sourceLabels` added, `map` set to 29.995 / 31.1193 (the coordinates on the English page), `reviewedAt` 2026-12-21.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead. This place is held in `data.ts` only.
- `tests/grand-egyptian-museum-article.test.ts`: 13 tests.

## Sources

- https://en.wikipedia.org/wiki/Grand_Egyptian_Museum
- https://ar.wikipedia.org/wiki/المتحف_المصري_الكبير

The official ticketing site (`https://tickets.gem.eg/`) stays the place's declared source in `data.ts` and is where the copy sends the reader; it is not cited for facts in the article because its live pages carry prices and hours, which this guide does not copy.

## Care points

1. **The museum opened in phases and the copy says so**: a 2020 date lost to the pandemic, then late 2021, then late 2022 or early 2023, then May 2024, then a trial opening in October 2024, then 3 July 2025 postponed, then 1 November 2025, with a closure from 15 October to 3 November 2025 and a resumption on 4 November.
2. **The Tutankhamun hall size contradicts itself inside the English page**: 7,500 m² in the introduction and 7,000 m² in the section on the halls. Both figures are carried with no verdict.
3. **The conservation tunnel is 200 m in English and 300 m in Arabic**, and both are given.
4. **The built area is measured differently on each page** (500,000 m² total, 167,000 built-up and 81,000 floor area in English; 100,000 m² of buildings with 45,000 for display in Arabic).
5. **The mummy stays in the Valley of the Kings**, and the copy says so, so nobody arrives expecting it.
6. **Tickets are not described.** The copy sends the reader to the official site and repeats the catalogue's own warning that eligibility depends on documentation, not the website's language; no prices, hours or category contents are carried.
7. **The Tahrir museum is cross-referenced**, not duplicated.

## Verification

- `npm run build` clean; full suite 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present.
