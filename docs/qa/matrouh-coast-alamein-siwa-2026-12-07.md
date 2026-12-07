# Matrouh: the grain port, Alamein, the graves and Siwa

Date: 2026-12-07
Profile key: `matrouh` (page slug `matrouh`)

## What changed

`src/lib/encyclopedia/governorate-profiles.json` for `matrouh`: `history` and `geography` were single strings and are now the layered shape used by the other governorates. This is the last of the 27 governorates to get layers.

- History: 4 layers. Paraitonion, the grain port (the Ramesses II temple, the port of the Siwan oracle, the Ptolemaic frontier, the Libycus nome and the Halfaya boundary, wheat for Rome, Ovid's Isis, the Byzantine chapel, the name al-Baritun). Alamein, and why the line held (the 64-kilometre front to the Qattara Depression, the First Battle, Alam el Halfa, the Second Battle with the force numbers and the minefields, Churchill, Operation Torch). The graves and the mines (the German ossuary and the Italian memorial at Tel el-Eisa, the Greek and Commonwealth cemeteries, and the mine estimate with its status as an estimate). Siwa, the oracle and the long silence (the 26th Dynasty necropolis, Alexander in 331 BC, the medieval geographers on the Berber population, Browne in 1792, the 1820 annexation, the 1926 rain and the abandonment of Shali, the road in the 1980s, and the Siwi language).
- Geography: 2 layers. The coast that gets the rain (the limestone plateau, the rainfall, the fig and olive holdings, the Bedouin, the coolest summer days, the distances along the coast, the 1936 railway). Two depressions (Qattara's depth and extent, its escarpment, marsh and dry lake floor, Qara as the only permanent settlement, the 1917 barometer measurement, Siwa's depression and springs, and the Great Sand Sea).

## Sources

- https://en.wikipedia.org/wiki/Marsa_Matrouh
- https://en.wikipedia.org/wiki/Matrouh_Governorate
- https://en.wikipedia.org/wiki/Second_Battle_of_El_Alamein
- https://en.wikipedia.org/wiki/El_Alamein
- https://en.wikipedia.org/wiki/Siwa_Oasis
- https://en.wikipedia.org/wiki/Siwi_language
- https://www.britannica.com/place/Siwa-Oasis
- https://en.wikipedia.org/wiki/Qattara_Depression
- https://en.wikipedia.org/wiki/Great_Sand_Sea

One fetch failed and is not used: the Alamein war cemeteries article did not fetch. The cemetery detail in the layers comes from the El Alamein article and the Matrouh governorate article instead, which describe the cemeteries directly.

## Framing decisions

- The battle layer leads with the ground rather than the generals, because the reason the front held where it did is the Qattara Depression, and that is the fact a reader can use when they stand there.
- Alexander's visit is stated as what his own court historians alleged. The source says his motives remain contested, and the layer says so rather than choosing between belief and politics.
- The mine figure of 16 million is labelled a long-repeated estimate and not a survey, and the layer says nobody can say how many are still armed. The governorate article carries the number from Egyptian press reporting; presenting it as a measurement would be a stale claim dressed as a fact. The clearance that has gone on for decades is stated as continuing, without a completion date.
- The cemeteries are described as what they are, with the Commonwealth dedication noted as it is written on the site. No opening hours, no ticket, no claim about access.
- Siwa's Berber history is taken from the medieval geographers named in the source (Al-Bakri, Al-Idrisi, Al-Maqrizi) rather than stated as a general fact about the population, because that is how the record actually runs.
- The oasis's twentieth-century social history in the source includes material that has no place in a travel guide. It is left out. Omission is not denial, and nothing in the layers contradicts it.
- Shali is described as broken by the 1926 rain and abandoned, which is what happened, without turning it into a ruin-and-romance passage. The source notes only one building in the complex, a mosque, has been repaired.
- Population and area fields in the profile are unchanged; the layers carry no new population figure.
- No ticket prices, opening hours, entry conditions, permits, guide fees, or transport timetables. No statement that anywhere can be visited.

## Arabic

Checked for hyphenated numeric ranges, Latin fragments and tatweel: none. Names are transliterated (بارايتونيوم، أبيس، السلوم، حلفايا، مارماريكا، أوفيد، إيزيس، البارتون، العلمين، علم الحلفا، رومل، مونتجمري، تشرشل، تل العيسة، الكومنولث، سيوة، آمون، هيرودوت، الإسكندر الأكبر، البكري، الإدريسي، المقريزي، زناتة، ويليام جورج براون، محمد علي، شالي، الكرشيف، قارة، القطارة، بحيرة عسل، بحر الرمال العظيم، فوكة، بورسعيد).

The five classes from the Arabic review are applied here rather than swept afterwards:

1. English adjective order on a place name: the temple is "معبد لرمسيس التاني", and the Italian memorial is "النصب الإيطالي وجبانته اللي فيها 5200 قبر" instead of a stacked chain of adjectives.
2. Literal technical terms: no "أوسوار" and no borrowed "أوراكل". The German cemetery is "مبنى بيضم الرفات على شكل قلعة من العصور الوسطى" and the oracle is "معبد الوحي بتاع آمون".
3. Numbers with their waw: "الأسرة السادسة والعشرين", "القرن الحداشر", "الخمستاشر", "التامن", "التاني".
4. Literal English idioms: Churchill's sentence is named rather than quoted as an Arabic proverb ("جملة تشرشل عن نهاية البداية"), so the Arabic points at a known English line instead of inventing an Egyptian equivalent for it.
5. Fronted English-shaped clauses: the geography of the front is written as full Egyptian sentences with their verbs ("الخط كان ماشي من البحر... والمنخفض ما بتعديهوش المدرعات، فمفيش طرف فيهم قدر يلتف").

The calque guard test still passes on the new copy.

## Verification

- `npm run build`, then `npm test`: 398 tests, 0 fail (4 new for Matrouh).
- `npx playwright test tests/matrouh-coast-alamein-siwa.spec.ts`: 4 passed (ar and en at 390 and 1280). Four history layers and two geography layers render, no horizontal overflow, the governorate directory links to the page.
- Screenshots inspected: `egypti-b406-siwa-ar-390.png` and `egypti-b406-depressions-en-1280.png`.
