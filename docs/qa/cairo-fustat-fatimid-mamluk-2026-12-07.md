# Cairo: Babylon, al-Qahira and the modern capital - 2026-12-07

## Scope
Cairo enriched with four history layers (Babylon, Fustat and the first mosque;
al-Qahira, the Victorious; the Mamluk golden age and the Ottoman city; the
modern capital) and two geography layers (the river, the islands and the
Muqattam; desert climate, dust and sprawl). JSON content plus tests only.

## Sources read
- Wikipedia Cairo: the 9.8 million city population and 22 million metropolitan
  figure, the Fustat origin and the 969 foundation with 973 as Fatimid capital,
  the "city of a thousand minarets" title and the 1979 UNESCO inscription, the
  name al-Qahira and the Mars story, the Babylon fortress of Diocletian and the
  Trajan canal, the siege of 640-641 and Amr ibn al-As, the Coptic churches of
  Old Cairo, the Mamluk period from 1250 to 1517, Ibn Battuta in 1326 and 1348,
  the more than fifty plague outbreaks, the rab' apartment buildings, the
  Ottoman conquest in 1517 and Cairo as the empire's second city, Napoleon in
  1798 and a population under 300,000, Muhammad Ali and Ismail's Parisian
  rebuild, the 1882-1937 growth from 347,000 to 1.3 million, Heliopolis in 1906,
  the 1952 Cairo Fire and Nasser's Tahrir and Corniche, the 1987 metro, the
  Nile's eastward movement, Geziret al-Fil in 1174, Bulaq, the climate and the
  dust storms from March to May. https://en.wikipedia.org/wiki/Cairo
- Wikipedia Cairo Governorate: the six satellite cities, the New Administrative
  Capital as the official seat of national government from April 2024, the
  Helwan governorate split of 2008 and reincorporation in 2011, the districts.
  https://en.wikipedia.org/wiki/Cairo_Governorate
- Wikipedia Islamic Cairo: the UNESCO 1979 citation and the fourteenth-century
  golden age, the sequence of capitals, Jawhar al-Siqilli and the 970
  foundation, the palace-city closed to commoners, Badr al-Jamali's walls of
  1087-1092, the density of historic architecture.
  https://en.wikipedia.org/wiki/Islamic_Cairo
- Wikipedia Al-Azhar Mosque: the 970 commission, the 972 dedication, the 35
  scholars of 989, the university's standing and the 1961 reform, the Saladin
  and Mamluk reversals. https://en.wikipedia.org/wiki/Al-Azhar_Mosque
- Wikipedia Citadel of Cairo: the 1176 start by Saladin, the Muqattam
  promontory, nearly 700 years as the seat of government, the Muhammad Ali
  rebuilding. https://en.wikipedia.org/wiki/Citadel_of_Cairo
- Wikipedia Bab Zuweila: the 1092 gate of Badr al-Jamali and its 1415-1422
  minarets, the three surviving gates. https://en.wikipedia.org/wiki/Bab_Zuweila
- Wikipedia Mosque of Ibn Tulun: the 876-879 construction, the Samarra model,
  the oldest well-preserved mosque in Egypt, al-Qata'i from 870.
  https://en.wikipedia.org/wiki/Mosque_of_Ibn_Tulun
- Wikipedia Khan el-Khalili: the Mamluk-era bazaar and the caravanserai it is
  named for. https://en.wikipedia.org/wiki/Khan_el-Khalili
- Wikipedia Cairo Metro: the 1987 opening of Line 1 between Helwan and Ramses
  Square at 29 km, the first metro in Africa, and the May 2024 figures of three
  lines, 84 stations and 106.8 km. https://en.wikipedia.org/wiki/Cairo_Metro

## Framing decisions
- The Giza separation is kept explicit: the geography layer states that the
  pyramids are in Giza governorate, not Cairo, matching the warning that was
  already in the profile and the rule that Greater Cairo must not pull Giza
  attractions into this governorate.
- The 9.8 million and 22 million figures are given as city and metropolitan
  populations; the profile's own CAPMAS estimate field is untouched.
- The Mars derivation of the name is given as a story the sources tell, not as
  established fact.
- The New Administrative Capital is dated to April 2024 as the official seat of
  national government, following the governorate article.
- No fees, opening hours, ticket prices or access conditions anywhere.
- No claim is made about current security, traffic times or transport schedules.

## Verification
- npm run build clean; 368 unit tests pass (3 new).
- Playwright local 4/4 on /governorates/cairo/ at 390 and 1280 in both
  languages.
- Screenshots proofread for RTL numerals and paragraph direction.
