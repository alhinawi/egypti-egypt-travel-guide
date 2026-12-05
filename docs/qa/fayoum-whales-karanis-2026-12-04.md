# Fayoum: whales, Karanis, Medinet Madi, Hawara, Tunis - 2026-12-04

## Scope
Fayoum enriched with five history layers (Wadi el-Hitan, Karanis, Medinet Madi,
Hawara and the Labyrinth, Tunis village pottery) and two geography layers (the
Fayoum depression and Lake Qarun, Wadi el-Rayan). JSON content plus tests only.

## Sources read
- UNESCO, Wadi Al-Hitan: the whale transition, complete skeletons, the protected
  zone inside Wadi el-Rayan, Criterion (viii).
  https://whc.unesco.org/en/list/1186/
- UNEP-WCMC World Heritage datasheet for Wadi Al-Hitan.
  http://world-heritage-datasheets.unep-wcmc.org/datasheet/output/site/wadi-al-hitan-whale-valley/
- Karanis Collaboratory, University of Michigan: the 1924-25 excavations, Kelsey's
  aim to study ordinary life, dry-climate preservation, 46,415 artifacts at the
  Kelsey Museum.
  https://sites.lsa.umich.edu/karanis-collaboratory/um-excavations/
- Wikipedia Karanis: about 60 ha, peak population around 4,000, Ptolemy II
  foundation, Augustan canal repairs, houses, granaries, bath, two temples, the
  Neronian dedication to Pnepheros and Petesouchos, occupation to the seventh
  century. https://en.wikipedia.org/wiki/Karanis
- University of Pisa, Medinet Madi: Vogliano 1935-1939, the Middle Kingdom temple
  of Amenemhat III and IV to Renenutet, the only such temple with texts, the
  Ptolemaic courts and stoa, Isidore's four Greek hymns, ten churches, the 2007
  castrum, Pisa work since 1978.
  https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/
- Wikipedia Hawara and UCL Digital Egypt Hawara: the Amenemhat III pyramid, the
  robbed casing, the mortuary temple as the Labyrinth of Herodotus, Strabo and
  Diodorus, Petrie's 1911 Fayum portraits, Neferuptah's tomb.
  https://en.wikipedia.org/wiki/Hawara
  https://www.ucl.ac.uk/museums-static/digitalegypt/hawara1/index.html
- Ahram Online, 2 June 2021, on Evelyne Porret and the Fayoum Pottery School, and
  the 2017 village pottery festival report.
  https://english.ahram.org.eg/News/413447.aspx
  https://english.ahram.org.eg/News/251497.aspx
- Wikipedia Lake Qarun (Lake Moeris): the Bahr Yusuf, the prehistoric lake extent,
  the Middle Kingdom and Ptolemaic drainage, 202 sq km and 43 m below sea level,
  the introduced mullet, sole and tilapia fishery, 88 water bird species, Ramsar
  2012. https://en.wikipedia.org/wiki/Lake_Qarun
- Wikipedia Wadi El Rayan: 1,759 sq km, the two lakes of 50.9 and 62 sq km, the
  waterfalls, sulphur springs, agricultural drainage supply, Ramsar 2012.
  https://en.wikipedia.org/wiki/Wadi_El_Rayan
- Ramsar site records 2040 and 2041. https://rsis.ramsar.org/ris/2040
  https://rsis.ramsar.org/ris/2041

## Framing decisions
- Wadi el-Hitan is described as a fossil site, not a museum; no access, ticket or
  guided-tour claim.
- Karanis' granaries and temples are stated as excavated structures, and the
  Michigan collection figure is the museum's own count.
- Tunis is described through Porret and the school, with no workshop prices or
  opening times.
- Lake Qarun and Wadi el-Rayan figures come from the cited pages and the Ramsar
  records; the lake's ecological change is reported as described, not predicted.
- Arabic ranges use words, not hyphens; Arabic strings carry no Latin fragments.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `fayoum.history.items` (5),
  `fayoum.geography.items` (2).
- `tests/fayoum-history-context.test.ts` (3 unit tests) and
  `tests/fayoum-history-context.spec.ts` (ar/en x 390/1280).
