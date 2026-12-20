# Abu Simbel build-out, 2026-12-20

Place: `abu-simbel` (أبو سمبل), Aswan governorate, Nubia. It was a stub with a one-line see blurb and no items.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 8 items, see to 6 items, bilingual, every item carrying its own https source URLs. `map` set to 22.33694 / 31.62556. `reviewedAt` 2026-12-20.
- `src/lib/encyclopedia/governorate-profiles.json`: the Aswan key-place summary now equals the see lead.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/abu-simbel-article.test.ts`: 10 tests.

## Sources

- https://en.wikipedia.org/wiki/Abu_Simbel
- https://ar.wikipedia.org/wiki/أبو_سمبل

## Care points

1. **The two distances are both given.** The English reference puts the site about 230 km south-west of Aswan, or about 300 km by road; the Arabic reference gives about 290 km. Both figures are in the copy and nothing is resolved.
2. **The construction dates contradict each other across and inside the pages.** Both references date the building from about 1264 to 1244 BCE in their body text, while the Arabic infobox gives 1274 BCE for the foundation. The copy carries the range and the earlier figure side by side with no verdict, and the test pins that shape.
3. **The rescue is the second half of the story, not a footnote.** The 1959 campaign, the lake rising up to 60 m, the rival schemes, the Swedish VBB proposal of June 1963, blocks up to 30 tons averaging 20, the new site 65 m higher and 200 m back, work from 1964 and the complex in place by 1968.
4. **The façade numbers are sourced to the Arabic page.** Four colossi at up to 20 m, a 35 m façade, 22 baboons, and the earthquake-broken colossus with its head and torso at its feet.
5. **The sun-alignment legend is left out.** Neither reference supports the twice-a-year date story, so no date is asserted and a test blocks it from creeping in.
6. **The name story is attributed.** The boy who led explorers back to the buried temple is given as what local guides say, alongside Burckhardt in March 1813 and Belzoni in 1817.
7. **No prices, no hours.** The copy says to check the current position on opening and tickets.

## Verification

- `npm run build` clean; full suite 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present.
