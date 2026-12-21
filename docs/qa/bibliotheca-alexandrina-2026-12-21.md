# Bibliotheca Alexandrina build-out, 2026-12-21

Place: `bibliotheca` (مكتبة الإسكندرية), Alexandria, on the Eastern Harbour at Chatby. It had a three-sentence history string and a one-sentence see line, with no items.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 10 items, see to 6 items, bilingual, every item carrying its own https source URLs. `sourceLabels` added, `map` added at 31.20889 / 29.90917, `reviewedAt` 2026-12-21.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/bibliotheca-alexandrina-article.test.ts`: 12 tests.

## Sources

- https://en.wikipedia.org/wiki/Bibliotheca_Alexandrina
- https://ar.wikipedia.org/wiki/مكتبة_الإسكندرية
- https://www.experienceegypt.eg/en/city/27/alexandria

## Care points

1. **The counts inside the complex conflict and both are carried**: four museums, four art galleries and 15 permanent exhibitions in the English reference; three museums, six art galleries and two permanent exhibitions in the Arabic one. The copy states the pairs and resolves nothing, and says the building has been rearranged more than once since 2002.
2. **The same English page dates the French donation twice**: 2009 in one place and 2010 in another, for the same 500,000 books from the Bibliotheque nationale de France. Both dates are given with no verdict, which is the house rule for one page contradicting itself.
3. **The shelf space and the actual collection are different numbers**: eight million books of shelf space against 500,000 books at the 2002 opening. Both are in the copy, attributed, because the gap is the substance of the criticism.
4. **The old library gets no settled ending**: the Arabic reference lays out Caesar in 48 BC, Theodosius in 391 and the Amr ibn al-As account, and then rejects the last one at length. The copy carries the whole argument and ends on the modest position, that the end cannot be dated.
5. **The criticism is carried, not softened**: the vanity-project argument, the censorship fears, and the Protocols of the Elders of Zion exhibit on opening day, which the library ordered removed. The 2011 human chain is carried in the same item, because both are part of what the references record.
6. **The entry count is 525 on the English page**; the Alexandria governorate profile in this repo says 524. The article uses 525 and this note records the mismatch; the profile was left alone.
7. **No money of any kind**: the English page gives the Aswan pledges, the construction cost and the Internet Archive donation in dollars, and none of those figures is in the copy. The funding paragraphs say pledges came, and from where, without an amount.
8. **No prices and no hours**: which halls are open, and whether a hall needs its own arrangement, is stated as a thing to check on the day.

## Verification

- `npm run build` clean; full suite 1487 tests, 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present, no money markers.
