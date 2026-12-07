# Red Sea: the desert ports, the hills, the resorts and the reefs

Date: 2026-12-07
Profile key: `red-sea` (page slug `red-sea`)

## What changed

`src/lib/encyclopedia/governorate-profiles.json` for `red-sea`: `history` and `geography` were single strings and are now the layered shape used by the other governorates.

- History: 4 layers, the desert road to the sea, the Beja and Ababda, the fishing villages that became resorts, the modern governorate.
- Geography: 2 layers, the Eastern Desert between the Nile and the sea, then the reef coast, mangroves and wind.

## Sources

- https://en.wikipedia.org/wiki/Red_Sea_Governorate
- https://en.wikipedia.org/wiki/Hurghada
- https://en.wikipedia.org/wiki/Marsa_Alam
- https://en.wikipedia.org/wiki/Safaga
- https://en.wikipedia.org/wiki/El_Qoseir
- https://en.wikipedia.org/wiki/Eastern_Desert
- https://en.wikipedia.org/wiki/Red_Sea_Hills
- https://en.wikipedia.org/wiki/Wadi_El_Gemal_National_Park
- https://en.wikipedia.org/wiki/Elba_Protected_Area

## Framing decisions

- The area used is the infobox figure for the governorate (119,099 km2). The profile's `area` field carries a City Population figure (120,000 km2) with its own note; the two are close and both are sourced, so the text uses the infobox value and the field keeps its attribution.
- Population is January 2024 (410,229) from the governorate article, and the density figure follows it. The older 2023 estimate in the profile field is left as it is, dated and attributed.
- The Halaib Triangle is described as disputed between Egypt and Sudan, and Gabal Elba is described as including most of it. No position is taken on sovereignty.
- The 70 percent oil-production claim for Ras Gharib in the source is flagged there as needing a citation, so the text says the coast pumps oil around Ras Gharib without the percentage.
- The 2025 Ghozza shackles discovery is dated and described as evidence of forced labour in Ptolemaic gold mining, which is what the source reports.
- The reef decline figure (about half in three decades) is attributed to a study cited by the Hurghada article rather than presented as a measured government figure.
- No ticket prices, opening hours, dive-site conditions or access claims. Booking and site logistics stay outside this batch.

## Arabic

Checked for hyphenated numeric ranges, Latin fragments and tatweel: none. Names are transliterated into Arabic script (مرسى جاواسيس، ميوث هورموس، برنيكي، مونس كلاوديانوس، وادي الحمامات، غوزة، إتباي، البجا، العبابدة، جفتون، حماطة، روزالي مولر). Two proofread fixes before commit: "دهب غزة" read as Gaza and became "دهب غوزة", and porphyry became البورفير rather than a literal calque.

## Verification

- `npm run build`
- `npm test` (unit suite including `tests/red-sea-ports-desert-reefs.test.ts`)
- `npx playwright test tests/red-sea-ports-desert-reefs.spec.ts` at 390 and 1280, both languages
- Canonical pages inspected at 390 and 1280 in both languages after deploy
