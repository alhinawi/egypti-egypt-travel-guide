# Aswan: Swenett, Nubia, the dams and the rescue

Date: 2026-12-07
Profile key: `aswan` (page slug `aswan`)

## What changed

`src/lib/encyclopedia/governorate-profiles.json` for `aswan`: `history` and `geography` were single strings and are now the layered shape used by the other governorates (`{en, ar, sources, items:[{name, text:{en, ar, sources}}]}`).

- History: 4 layers, Swenett and Elephantine, Nubia and Kom Ombo, the dams and the UNESCO rescue, the modern governorate.
- Geography: 2 layers, the cataract and the granite, then the desert climate.

## Sources

- https://en.wikipedia.org/wiki/Aswan
- https://en.wikipedia.org/wiki/Aswan_Governorate
- https://en.wikipedia.org/wiki/Elephantine
- https://en.wikipedia.org/wiki/Unfinished_obelisk
- https://en.wikipedia.org/wiki/Nubia
- https://en.wikipedia.org/wiki/Kom_Ombo
- https://en.wikipedia.org/wiki/Aswan_Dam
- https://en.wikipedia.org/wiki/Philae_temple_complex
- https://en.wikipedia.org/wiki/Abu_Simbel
- https://whc.unesco.org/en/list/88/

## Framing decisions

- The obelisk dimensions (41.75 m, about 1,090 tonnes) come from the source as stated. The "largest known ancient obelisk" claim is the source's and is attributed in the text.
- Abu Simbel block weights are the contract limits the relocation project worked to (20 tonnes in the chambers, 30 on the facades), not a measured figure for every block.
- The relocation dates used are the ones the sources give: Abu Simbel reassembled by 1968, Philae dismantled and rebuilt 1977 to 1980. The wider campaign is dated 1960 to 1980 per the UNESCO listing.
- No number is given for the Nubian resettlement. The sources state that communities were moved; none of the ones gathered gives a defensible figure, so the text says resettled without a count.
- Population and area are dated (January 2024, 62,726 km2) and the markaz figures are labelled as markaz totals, not city populations, because the source table mixes both.
- The November 2021 storm is described by what it did (hail, flash floods in the wadis). The source's account of scorpions being driven out is not repeated.
- No ticket prices, opening hours, access conditions or visit logistics. Those live in `src/lib/visiting-hours.ts` and the place guides with their own verification dates.

## Arabic

Checked for hyphenated numeric ranges (`\d-\d`) and Latin fragments (`[A-Za-z]{2,}`): none. Place and people names are transliterated into Arabic script (سوينيت، إلفنتين، أجيليكيا، سوبك، حور، بياي، نوباتيا، مقرة، علوة), and UNESCO is written as اليونسكو.

## Verification

- `npm run build`
- `npm test` (unit suite including `tests/aswan-first-cataract-dams-rescue.test.ts`)
- `npx playwright test tests/aswan-first-cataract-dams-rescue.spec.ts` at 390 and 1280, both languages
- Canonical pages inspected at 390 and 1280 in both languages after deploy
