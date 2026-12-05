# Ismailia: the company town and the canal's middle - 2026-12-06

## Scope
Ismailia enriched with four history layers (the company town and its
headquarters, Wadi Tumilat and the pharaohs' canal, the Canal Zone capital and
1952, the 1973 battle south of the city) and two geography layers (Lake Timsah
and the Bitter Lakes, the governorate split by the canal). JSON content plus
tests only.

## Sources read
- Suez Canal Authority, Suez Canal Museum: the first administrative headquarters
  of the Suez Canal Company built in 1862 on de Lesseps's resolution, the 1869
  inauguration by Khedive Ismail, the plan around a central patio with more than
  a hundred chambers, the 10,000 sq m site, the extensions of 1906, 1911, 1920,
  1924 and 1946, the 1956 nationalisation, the museum's 2,000 objects in twelve
  halls. https://www.suezcanal.gov.eg/English/Resources/Pages/SuezCanalMuseum.aspx
- Wikipedia Ismailia: the 1863 founding and the naming for Khedive Ismail, the
  British base after 1882, the Suez Canal Authority head office on Lake Timsah,
  the British and French era buildings, the First World War air base and the
  Ismailia war cemetery by Robert Lorimer, the Muslim Brotherhood's founding in
  1928, the British military headquarters and the 25 January 1952 attack, the
  1954 withdrawal, the 1973 battle.
  https://en.wikipedia.org/wiki/Ismailia
- Wikipedia Lake Timsah: the Crocodile Lake name, the fault basin, the 1800
  Wadi Tumilat flood and the 1862 filling from the Red Sea, the 5.4 sq mile
  surface, the marsh and the shallow depth, the founding of Ismailia on the
  northern bank on 4 March 1863, the pharaonic and Achaemenid canal junction.
  https://en.wikipedia.org/wiki/Lake_Timsah
- Wikipedia Great Bitter Lake: the dry salt valley before 1869, the flooding on
  opening, the 24 km length and 194 sq km area, the salinity figures and the
  effect of the 1967-1975 closure.
  https://en.wikipedia.org/wiki/Great_Bitter_Lake
- El-Serehy et al., "Assessing water quality ... Lake Timsah" (Saudi Journal of
  Biological Sciences, 2018): the 14 sq km surface area and the salinity
  stratification of the lake. https://pmc.ncbi.nlm.nih.gov/articles/PMC6252019/
- Griffith Institute, Artefacts of Excavation, Tell el-Maskhuta: the 210 m
  square mud-brick enclosure, the Hyksos origin, the refounding by Nectanebo II
  with the canal, the completion and stelae of Darius I, the trading amphorae.
  https://egyptartefacts.griffith.ox.ac.uk/node/1173/
- Steven Snape, "Fortress-Towns of the Eastern Delta and Wadi Tumilat" (2014):
  Pithom as Per-Tem-Tjeku, Herodotus's Patoumos, Naville in 1883, Holladay's
  Toronto excavation of 1977 to 1985.
  https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/Egypt-Libya/NileDelta/WadiTumilat-Snape2014.pdf
- SIS, Ismailia Governorate (2022): the eastern gateway framing, the predynastic
  origin and Tell el-Maskhuta as the oldest capital, the De Lesseps museum, the
  Ismailia archaeology museum of 1913, the Abu Atwa tanks museum, Tabet
  el-Shagara and the Bar Lev line, the Jabal Maryam memorial, Lake Timsah at 14
  sq km, the 1898 Abbasid mosque, the Ptolemaic and Roman citadels at Qantara,
  the 5,066 sq km area, the 2022 population, the governorate emblem, 16 October
  as the national day, the 2015 channel from the wind area to Deversoir.
  https://www.sis.gov.eg/Story/172210/Ismailia-Governorate?lang=en-us
- Wikipedia Battle of Ismailia: the 18-22 October 1973 fighting south of the
  city, the Deversoir breakout, the paratroopers and commandos, the last line on
  the Ismailia canal and the repulse before the ceasefire.
  https://en.wikipedia.org/wiki/Battle_of_Ismailia

## Framing decisions
- The founding date of the town is given as 4 March 1863, which is the Lake
  Timsah article's date; the city article says only 1863.
- The 25 January 1952 attack is described without a casualty count, since the
  sources read here do not agree on one.
- The Muslim Brotherhood's founding in the city is one neutral sentence of
  historical fact, with no characterisation of the organisation.
- No museum hours, ticket prices or visit arrangements, although the SIS page
  lists several museums; the museums are mentioned as places that exist, not as
  things to book.
- The Bitter Lakes salinity is given as the 2017 measurement the source reports
  (about 4.1 percent), with the early twentieth-century figure left out.
- Arabic ranges use words, not hyphens; Arabic strings carry no Latin fragments.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `ismailia.history.items`
  (4), `ismailia.geography.items` (2).
- `tests/ismailia-company-town.test.ts` (3 unit tests) and
  `tests/ismailia-company-town.spec.ts` (ar/en x 390/1280).
