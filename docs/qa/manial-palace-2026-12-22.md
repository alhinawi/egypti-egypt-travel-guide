# Manial Palace build-out, 2026-12-22

Place: `manial-palace` (قصر الأمير محمد علي بالمنيل), Manial, Roda Island, Cairo. It had a two-sentence history with no items and a four-item see section sourced only to the ministry page.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 12 items, see to 6 items, bilingual, every item carrying its own https source URLs. `sourceLabels` added, `map` added at 30.0274 / 31.2298, `reviewedAt` 2026-12-22. The `visiting.details` note no longer says phone photography is free.
- `src/lib/cairo-rich-places.json`: the catalogue blurb now equals the see lead.
- `tests/manial-palace-article.test.ts`: 12 tests.

## Sources

- https://en.wikipedia.org/wiki/Manial_Palace_and_Museum
- https://ar.wikipedia.org/wiki/قصر_المنيل
- https://egymonuments.gov.eg/en/museums/manial-palace-museum/

## Care points

1. **The building dates disagree three ways and all are carried**: 1319-1348 AH / 1900-1929 from the ministry, 1901 with a 1902 purchase from both Wikipedia texts, and 1875 from the English infobox on the same page. The copy states all three and resolves none of them; what every source agrees on is that the Residence Palace came first and the compound was finished in 1929.
2. **The private museum contradicts its own count**: fifteen halls in the description, fourteen in the list that follows, on both pages. Carried as fifteen against fourteen.
3. **The garden is out of the tour**: the ministry says so plainly, so the see section says it and the visit is framed as rooms and stairs. That was already in the old copy and is kept.
4. **The hotel in the garden is part of the history**: the 1964 handover, the 180-room chalet hotel, the 1991 holding-company dispute and the prime ministerial decision to demolish the chalets.
5. **The prince's own inscription is the evidence for who designed it**: dated 1348 AH, naming the prince as designer and Mohamed Afifi as the builder.
6. **No money of any kind**: the ministry page gives ticket prices in EGP and a photography charge, and the English page gives a ticket table; none of it is in the copy. The phrase about phone photography is stated as permission, not as a price.
7. **No hours**: the ministry visiting window and the last-ticket time are excluded, and access is stated as something to check on the day.

## Verification

- `npm run build` clean; full suite green.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present, no money markers.
