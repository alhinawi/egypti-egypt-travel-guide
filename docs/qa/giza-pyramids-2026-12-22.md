# Giza pyramids build-out, 2026-12-22

Place: `giza-pyramids` (أهرامات الجيزة). It had two thin history items and three see items, all sourced only to the ministry page.

## What changed

- `src/lib/encyclopedia/articles.json`: history rebuilt as a lead plus 10 items, see rebuilt as 6 items, bilingual, every item carrying both references. `sourceLabels` added, `map` added at 29.97611 / 31.13278, `reviewedAt` 2026-12-22.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/giza-pyramids-article.test.ts`: 11 tests.

## Sources

- https://en.wikipedia.org/wiki/Giza_pyramid_complex
- https://ar.wikipedia.org/wiki/أهرام_الجيزة
- https://en.wikipedia.org/wiki/Great_Sphinx_of_Giza
- https://egymonuments.gov.eg/archaeological-sites/giza-plateau/

## Care points

1. **The Great Pyramid's height contradicts itself inside one page**: 146 metres original and about 137 today in the Arabic text, against 138.8 metres in the same page's UNESCO section, with Khafre at 136.4 and Menkaure at 65.5. All the figures are carried and none is chosen.
2. **The labour numbers disagree, and one page disagrees with itself**: Herodotus is reported as 100,000 men over 20 years in three-month shifts, and further down the same page as 400,000 men over 20 years at 100,000 at a time; the Arabic page gives him 20 years for the pyramid plus 10 for the causeways. Modern estimates on the same page run at 20,000-30,000 year-round workers over 20-27 years, with tomb evidence at 10,000 in shifts over about 30 years.
3. **The Sphinx is limited to what the references support**: the head is Khafre's by consensus, and everything else about when and by whom the body was carved is stated as argued outside these pages and not settled here.
4. **The city is stated first**: Khufu's valley temple lies under Nazlet el-Samman and the causeway was largely destroyed when the village was built; the Arabic page carries the fight over urban encroachment, the 1990s highway stopped after UNESCO threatened delisting, and the refused tunnel south of the pyramids.
5. **The builders are the archaeological story, not the legend**: the Wadi el-Jarf papyri and Merer's diary, and Lehner's workers' town with bakeries, breweries, a hospital and a cemetery with trauma injuries, dated to the middle Fourth Dynasty.
6. **The casing is explained**: Tura limestone stripped over the centuries, a few stones left at Khufu's base, Khafre's apex cap, nothing left on Menkaure.
7. **No money and no hours**: the ministry page's ticket and visiting data and the sound-and-light material are excluded; which pyramid interiors are open is stated as something to check on the day.

## Verification

- `npm run build` clean; full suite green.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present, no money markers.
