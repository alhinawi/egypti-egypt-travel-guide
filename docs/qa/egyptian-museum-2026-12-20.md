# Egyptian Museum build-out, 2026-12-20

Place: `egyptian-museum` (المتحف المصري بالتحرير), Cairo. It was a stub with a two-item history, a three-item see section and a one-line blurb.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 9 items, see to 6 items, bilingual, every item carrying its own https source URLs. `sourceLabels` added for the three sources, `map` set to 30.047778 / 31.233333, `reviewedAt` 2026-12-20.
- `src/lib/encyclopedia/governorate-profiles.json`: the Cairo key-place summary now equals the see lead.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/egyptian-museum-article.test.ts`: 11 tests.

## Sources

- https://en.wikipedia.org/wiki/Egyptian_Museum
- https://ar.wikipedia.org/wiki/المتحف_المصري
- https://egymonuments.gov.eg/en/museums/egyptian-museum/ (the ministry page already used as this place's source in `data.ts`)

## Care points

1. **The collection count differs and both figures stay.** The English infobox gives 170,000 items; the Arabic reference says more than 180,000 pieces. Both are in the copy, with no preference.
2. **The competition year differs.** The ministry page dates the international competition to 1895; both Wikipedia references put the design at 1897, and the Arabic one says 73 projects competed. Each is attributed.
3. **The 2011 theft figures differ.** The English reference has 25 of 54 objects found soon after and one shabti still missing; the Arabic reference has 29 pieces still missing. Both are given.
4. **The photography rule differs.** The ministry page says phone photography is free and asks for no flash; both Wikipedia pages describe personal photography for a payment, excluding the Golden Mask hall and the royal mummy halls. The copy says to check the current position rather than picking a side.
5. **The museum has been handing its stars to newer museums.** Tutankhamun's gold mask, throne, canopic box, sceptre and iron dagger, the Khafre statue catalogued 38, the Amenemhat I statue from the garden and the Karnak dyad are recorded as moved to the Grand Egyptian Museum; the 22 royal mummies went to NMEC on 3 April 2021 in the Pharaohs' Golden Parade; the Thutmose IV chariot went to NMEC too. The see section says plainly to check before crossing Cairo for one object.
6. **No prices, no hours, no clock times.** The ministry page carries a full ticket table and opening hours; none of it is copied, and a test blocks price and time markers.
7. **What is still here is named by period** rather than promised by gallery, because the 2018 display script and the transfers have moved things.

## Verification

- `npm run build` clean; full suite 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present.
