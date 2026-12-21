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

1. **The museum opened in phases and the copy says so, in order**: a 2020 date lost to the pandemic, then late 2021, then late 2022 or early 2023, then May 2024, then a trial opening in October 2024, then 3 July 2025 postponed, then the museum closed to visitors on 15 October 2025 ahead of the ceremony, was inaugurated on 1 November 2025 and opened to the public on 4 November 2025, the anniversary of the discovery of Tutankhamun's tomb. The Arabic side says the same sequence.
2. **No construction cost is carried.** The earlier draft had the 1.2 billion dollar figure and the lenders note; both were removed on 2026-12-21 because a money figure on a page whose job is telling someone what to see reads like a visitor price.
3. **The Tutankhamun hall size contradicts itself inside the English page**: 7,500 m² in the introduction and 7,000 m² in the section on the halls. Both figures are carried with no verdict.
4. **The conservation tunnel is 200 m in English and 300 m in Arabic**, and both are given.
5. **The built area is measured differently on each page** (500,000 m² total, 167,000 built-up and 81,000 floor area in English; 100,000 m² of buildings with 45,000 for display in Arabic).
6. **The mummy stays in the Valley of the Kings**, and the copy says so, so nobody arrives expecting it.
7. **Tickets are not described.** The copy sends the reader to the official site and repeats the catalogue's own warning that eligibility depends on documentation, not the website's language; no prices, hours or category contents are carried.
8. **The Tahrir museum is cross-referenced**, not duplicated.

## Verification

- `npm run build` clean; full suite 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present.
