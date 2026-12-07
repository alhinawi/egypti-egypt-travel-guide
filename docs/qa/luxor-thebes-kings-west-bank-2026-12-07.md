# Luxor: Thebes, Karnak and the west bank

Date: 2026-12-07
Profile key: `luxor` (page slug `luxor`)

## What changed

`src/lib/encyclopedia/governorate-profiles.json` for `luxor`: `history` and `geography` were single strings and are now the layered shape used by Sohag, Giza, Alexandria and Cairo (`{en, ar, sources, items:[{name, text:{en, ar, sources}}]}`).

- History: 4 layers, Waset and Karnak, the west bank necropolis, the late antique city and the 2009 governorate.
- Geography: 2 layers, the two banks and the river setting, then the desert climate and the cultivated strip.

## Sources

- https://en.wikipedia.org/wiki/Luxor
- https://en.wikipedia.org/wiki/Luxor_Governorate
- https://en.wikipedia.org/wiki/Karnak
- https://en.wikipedia.org/wiki/Luxor_Temple
- https://en.wikipedia.org/wiki/Valley_of_the_Kings
- https://en.wikipedia.org/wiki/Deir_el-Bahari
- https://en.wikipedia.org/wiki/Deir_el-Medina
- https://en.wikipedia.org/wiki/Medinet_Habu
- https://en.wikipedia.org/wiki/Avenue_of_Sphinxes
- https://whc.unesco.org/en/list/87/

## Framing decisions

- Karnak's column counts, the 5,000 m2 hall and the 70-tonne architrave estimate are stated as the source states them. The architrave figure is marked as an estimate because the source gives it as one.
- The Avenue of Sphinxes is dated by its construction (begun under Amenhotep III, final form under Nectanebo I in the fourth century BC). The 2021 reopening ceremony is not asserted here; it is a press event rather than a fact about the monument, and it was not verified against a primary source in this batch.
- No ticket prices, opening hours, access conditions or visit logistics were added. Those live in `src/lib/visiting-hours.ts` and the place guides, with their own verification dates.
- Population figures are labelled by year and source (2023 estimate for the governorate, 2023 for the city). The poverty rate that appears in the governorate source is not reproduced: a single percentage without its methodology and year would read as a current claim.
- Colossi of Memnon and the mortuary temple of Amenhotep III are not covered in this batch; the sources gathered did not support the detail.

## Arabic

Checked for hyphenated numeric ranges (`\d-\d`) and Latin fragments (`[A-Za-z]{2,}`): none. Tomb numbers are written as Arabic ordinals ("مقبرة رقم 5") rather than Latin KV codes.

## Verification

- `npm run build`
- `npm test` (unit suite including `tests/luxor-thebes-kings-west-bank.test.ts`)
- `npx playwright test tests/luxor-thebes-kings-west-bank.spec.ts` at 390 and 1280, both languages
- Canonical pages inspected at 390 and 1280 in both languages after deploy
