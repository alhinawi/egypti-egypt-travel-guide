# Hanging Church build-out, 2026-12-21

Place: `hanging-church` (الكنيسة المعلقة), Old Cairo. It had a three-line history with no items and a three-item see section. The place is held in `articles.json` only, so no blurb needed syncing.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 8 items, see to 6 items, bilingual, every item carrying its own https source URLs. `sourceLabels` added, `map` set to 30.0054 / 31.2301 (the coordinates on the English page), `reviewedAt` 2026-12-21.
- `tests/hanging-church-article.test.ts`: 12 tests.

## Sources

- https://en.wikipedia.org/wiki/Hanging_Church
- https://ar.wikipedia.org/wiki/الكنيسة_المعلقة

## Care points

1. **The fortress under the church has three origin stories** and all three are carried as claims: Sesostris in the 19th century BCE or Nebuchadnezzar in the late 6th (both from Coptic historians as the English page reports them), and Trajan in the 2nd century CE (the Arabic page).
2. **The age is worded differently on each page.** English: one of the oldest churches in Egypt, dating to the third century, probably built under the patriarch Isaac, first mentioned in the 830s. Arabic: the oldest church still standing in Egypt. Both are attributed.
3. **The Holy Family is tradition, not history.** The Arabic page records the tradition that the church stands where the Holy Family sheltered during their three years in Egypt, and that others hold it was the cell of a monk or a nun. The copy labels it as tradition and does not debunk it.
4. **The mosque period is stated.** The church was partly destroyed in 840, converted into a mosque until the tenth century, then reconsecrated, and became the patriarchal seat in the 11th century, fixed in Cairo in 1047.
5. **What has left is disclosed**: none of the three ancient altars survived the 19th century, the ciboria were replaced, and ten carved wooden panels from a door (1300) are in the British Museum.
6. **The modern damage is named**: the 1983 chapel ceiling collapse after an engineer removed a column, and the 1992 earthquake, with restoration from 1998 completed in 2011.
7. **It is a place of worship in use**, and the copy says so and sends the reader to the church rather than this page for what is open.
8. **No prices, no hours, no money of any kind.**

## Verification

- `npm run build` clean; full suite 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present.
