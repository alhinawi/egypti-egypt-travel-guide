# New Valley: the forty-day road, the temples, the water

Date: 2026-12-07
Profile key: `new-valley` (page slug `new-valley`)

## What changed

`src/lib/encyclopedia/governorate-profiles.json` for `new-valley`: `history` and `geography` were single strings and are now the layered shape used by the other governorates.

- History: 4 layers. The forty-day road (Darb El Arba'in, the Roman fort chain, Dakhla's third-millennium record, Farafra's name). The temples of the oases (Hibis in detail, Dush, Deir el-Hagar). A cemetery, a monastery and an exile (El Bagawat, Nestorius, the monastic remains). The governorate and the project (the New Valley Project, the population and divisions, the 2011 clashes and the 2014 Farafra ambush).
- Geography: 2 layers. Four depressions, not one oasis (Kharga, Dakhla, Farafra, the White Desert, and Kharga's modernised town). The water under the sand (the Nubian Aquifer, the drying of the Sahara, Ain Bishay, the qanats, and the groundwater threat to Hibis).

## Sources

- https://en.wikipedia.org/wiki/New_Valley_Governorate
- https://en.wikipedia.org/wiki/Kharga_Oasis
- https://en.wikipedia.org/wiki/Dakhla_Oasis
- https://en.wikipedia.org/wiki/Farafra_Oasis
- https://en.wikipedia.org/wiki/Temple_of_Hibis

Two fetches failed or landed on the wrong page and are therefore not used as sources: the White Desert article did not fetch, and the Bagawat and Al-Qasr URLs resolved to a 1982 Hindi film and a disambiguation page. The White Desert, El Bagawat and Qasr ad-Dakhla material in the layers comes from the Farafra, Kharga and Dakhla articles instead, which describe them directly.

## Framing decisions

- Hibis is described as the only Saite-Persian structure in Egypt surviving in relatively good condition, which is the source's own hedge, and the dating is given as 664 to 404 BC. The building sequence names Psamtik II as the likely founder with Darius I credited for the decoration, and the later additions by Hakor, both Nectanebos, possibly Ptolemy IV and at least one Roman emperor.
- The groundwater threat to Hibis is stated because it is in the source, and it is the kind of fact a guide should carry: the temple is endangered, not simply standing.
- Kharga's town is described as the most modernised of the western oases with almost nothing of the old architecture left. A guide that let a reader arrive expecting an old mud-brick town would be setting up a disappointment the source warns about.
- The 2011 Kharga clashes and the 2014 Farafra ambush are stated with dates and tolls and nothing more: the claim that police fired live ammunition is attributed as a claim, and no motive is asserted for the ambush.
- Population: the layer uses the January 2024 total of 270,854 and the January 2023 division figures, both from the same article and the same CAPMAS series. The profile's own population field stays as it is.
- Nestorius is included as oasis history, with the Council of Ephesus date, the exile, the bandit raid and the Bazaar of Heracleides. It is the most concrete link between this desert and the wider Christian world, and it is a fact, not a confession.
- No ticket prices, opening hours, entry conditions, permits, guide fees or transport timetables. The White Desert is described as a national park, which it is, without any statement about visiting it.

## Arabic

Checked for hyphenated numeric ranges, Latin fragments and tatweel: none. One fix before commit: the Persian-period range was first written with a tatweel (لـ404), which the check caught, and now reads إلى 404. Names are transliterated (الخارجة، الداخلة، الفرافرة، باريس، بلاط، هيبس، دوش، دير الحجر، البجوات، درب الأربعين، أسيوط، دارفور، الفاشر، سلمى، بير النطرون، أوكسيرينخوس، عين عسيل، الشيخ مفتاح، بسماتيك التاني، داريوس الأول، هاكور، نكتانبو، بطليموس الرابع، نيرون، فسبازيان، تيتوس، دوميتيان، نسطوريوس، بازار هرقليدس، دير المنيرة، دير مصطفى كاشف، عين شمس الدين، عين بيشاي، بير ستة، بحيرة المفيد، قصر اللبخة، أم الدبادب، الصحرا البيضاء، شرق العوينات، خزان الحجر الرملي النوبي).

The calque guard test still passes on the new copy.

## Verification

- `npm run build`
- `npm test` (unit suite including `tests/new-valley-oases-temples-water.test.ts`)
- `npx playwright test tests/new-valley-oases-temples-water.spec.ts` at 390 and 1280, both languages
- Canonical pages inspected at 390 and 1280 in both languages after deploy
