# South Sinai: the mines, the mountain, the occupation and the reefs

Date: 2026-12-07
Profile key: `south-sinai` (page slug `south-sinai`)

## What changed

`src/lib/encyclopedia/governorate-profiles.json` for `south-sinai`: `history` and `geography` were single strings and are now the layered shape used by the other governorates.

- History: 4 layers, the land bridge and its mines, the mountain and the monastery, war and occupation and return, the least populated governorate.
- Geography: 2 layers, the granite massif between the two gulfs, then the reefs at Ras Muhammad and the mist zone at Saint Catherine.

## Sources

- https://en.wikipedia.org/wiki/South_Sinai_Governorate
- https://en.wikipedia.org/wiki/Sinai_Peninsula
- https://en.wikipedia.org/wiki/Serabit_el-Khadim
- https://en.wikipedia.org/wiki/Mount_Sinai
- https://en.wikipedia.org/wiki/Saint_Catherine%27s_Monastery
- https://en.wikipedia.org/wiki/Sharm_El_Sheikh
- https://en.wikipedia.org/wiki/Dahab
- https://en.wikipedia.org/wiki/Ras_Muhammad_National_Park
- https://whc.unesco.org/en/list/954/

## Framing decisions

- Mount Sinai is described as one of several sites claimed as the biblical Sinai, not as the settled location. The monastery is described as built on the traditional site of the burning bush. Both follow the sources, which hedge the same way.
- The 1904 date is used for Petrie's discovery of the Proto-Sinaitic inscriptions, the date the Serabit article gives.
- The 1956, 1967, 1973, 1979, 1982 and 1989 dates are stated plainly, including the occupation and the Ofira settlement. A guide that describes Sharm without that history would be describing a place that appeared from nothing.
- The 2000s bombings are named by place and year with the effect on the hotels, and no motive is asserted. The source's claim that they were driven by Bedouin poverty is an interpretation attributed to investigators and would read as blaming a community, so it is left out.
- The Tiran and Sanafir transfer to Saudi Arabia is not covered: a live sovereignty question, not needed to describe the park.
- No ticket prices, opening hours, guide fees, monastery visiting conditions or dive-site conditions. The text says guides are required on the mountain because the source states that as a standing rule.

## Arabic

Checked for hyphenated numeric ranges and Latin fragments: none. Names are transliterated (سرابيط الخادم، أبو زنيمة، جبل موسى، جبل كاترين، سانت كاترين، الطور، نويبع، دهب، طابا، شرم الشيخ، رأس محمد، أوفيرا، ثيستلجورم، المخطوطة السينائية، سيكت الباشيت، سيكت سيدنا موسى).

Proofread fixes before commit: "خمساشر" corrected to "خمستاشر", the two mountain routes transliterated consistently instead of half-translated, and the roof truss written as جملون rather than a literal "wooden roof".

## Verification

- `npm run build`
- `npm test` (unit suite including `tests/south-sinai-mines-mountain-reefs.test.ts`)
- `npx playwright test tests/south-sinai-mines-mountain-reefs.spec.ts` at 390 and 1280, both languages
- Canonical pages inspected at 390 and 1280 in both languages after deploy
