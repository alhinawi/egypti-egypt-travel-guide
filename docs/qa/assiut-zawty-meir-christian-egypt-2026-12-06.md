# Assiut: Zawty, Meir and the Christian centuries - 2026-12-06

## Scope
Assiut enriched with four history layers (Zawty and the war of the nomes, Meir
and Cusae, Lycopolis in the Christian centuries, the Forty Days Road and the
modern city) and two geography layers (the narrow valley between two mountains,
water and stone). JSON content plus tests only.

## Sources read
- Wikipedia Asyut: the thirteenth nome and the 3100 BC date, Anubis and
  Wepwawet, Khety I, Tefibi and Khety II as Herakleopolitan allies with the nome
  as the southern limit of their domain, the defeat by the eleventh dynasty, the
  necropolis with ninth, tenth and twelfth dynasty tombs and the Ramessid tombs
  of Siese and Amenhotep, the statue of Yuny, the Greek name Lycopolis and the
  wolf tradition, the Lycopolitan Coptic dialect, the monasteries on Gebel
  Asyut, the Forty Days Road, the barrage of 1902 with the hydroelectric plant
  of the 1980s, the textiles and silver appliqué shawls, the Coptic Catholic
  eparchy of 1947, the two mountain ranges of about 600 m, the climate and the
  16 degree day-night difference, the area of the city.
  https://en.wikipedia.org/wiki/Asyut
- Wikipedia Asyut Governorate: the 25,926 sq km area, the 2023 population, the
  municipal divisions, the 500 rock-cut tombs and quarries, the Meir and Durunka
  sites, the industrial zones.
  https://en.wikipedia.org/wiki/Asyut_Governorate
- Wikipedia Meir: the cemetery of Cusae for the nomarchs of the fourteenth nome
  from the sixth to the twelfth dynasty, the Hathor cult and its priestesses,
  Blackman's work from 1912 to 1950 and his six volumes, Kamal's excavation of
  the smaller tombs in 1910 to 1914, Pepyankh the Middle as the largest tomb and
  its discovery in March 1913, the roughly 75 decorated tombs, the commoner
  cemetery below, the pillaging for timber and the burning of fragments, the
  distance from Assiut and from el-Qusiya.
  https://en.wikipedia.org/wiki/Meir%2C_Egypt
- Wikipedia Deir el-Muharraq: the fourth-century foundation at Mount Qusqam, the
  sixth or seventh century fortress, the ancient Church of the Virgin over a
  cave with the altar stone dated 747, the tradition of six months and ten days
  with the Holy Family, the Ethiopian monks of the seventeenth century, the
  manuscript library, the arson of August 2013 with fifteen Coptic houses
  destroyed and the manuscripts' fate unknown, the distance from el-Qusiya.
  https://en.wikipedia.org/wiki/Deir_el-Muharraq
- Wikipedia Melitius of Lycopolis: the bishop who died in 327, the refusal of
  communion from around 305, the Church of the Martyrs, the spread into
  Palestine, the Council of Nicaea of 325 and its restrictions, the survival of
  the sect into the fifth century.
  https://en.wikipedia.org/wiki/Melitius_of_Lycopolis
- Wikipedia Assiut Barrage: Willcocks's design, John Aird and Company, the
  construction from 1898 to 1903, the cost of £870,000 against an estimate of
  £525,000, the 844 m masonry dam with 111 arched openings, the diversion into
  the Ibrahimiya Canal, the Ibrahimiya head regulator built at the same time, the
  repairs of 1934 to 1938 and later, the hydro-power scheme of the 2000s.
  https://en.wikipedia.org/wiki/Assiut_Barrage
- Wikipedia Assiut University: the October 1957 foundation as the first
  university in Upper Egypt, the faculties.
  https://en.wikipedia.org/wiki/Assiut_University
- Wikipedia Wepwawet: the jackal or wolf god whose cult centre was Asyut, the
  meaning of the name, the standard carried ahead in procession, the position at
  the prow of the sun barque, the association with Anubis.
  https://en.wikipedia.org/wiki/Wepwawet
- Wikipedia Darb El Arba'in: the route as the easternmost of the north-south
  caravan roads, the roughly 1,800 km from Darfur and the nearer sixty days of
  real travel, the 280 km limit on a waterless stage, the goods carried, the
  slave trade and its blockade in the last decade of the nineteenth century.
  https://en.wikipedia.org/wiki/Forty_Days_Road
- SIS, Assiut Governorate (English page, dated 2023): the valley width of 10 to
  20 km between the two ranges, the neighbouring governorates, the 25,926 sq km
  area, the emblem as the Assiut Barrage, the national day of 18 April and the
  village of Bani Uday under Sheikh Hassan al-Khatib, the Meir tombs 65 km
  northwest of Assiut, Deir el-Muharraq 12 km from el-Qusiya, the Monastery of
  the Virgin Mary on the western mountain about a hundred metres above the
  plain, the Majzoub bridge of 1836 under Muhammad Ali, the Wadi al-Assiuti
  reserve 60 km out at about 5,000 acres, the industries and the kilim weaving,
  the six industrial zones.
  https://www.sis.gov.eg/Story/180455/Assiut-Governorate?lang=en-us
- UCL Digital Egypt, Tombs of Nomarchs and Mayors: the First Intermediate Period
  tombs at Asyut as a source for the political history of the period, and Meir
  as a cemetery with Old Kingdom tombs and Middle Kingdom tombs from Amenemhat I
  to Senusret III.
  https://www.ucl.ac.uk/museums-static/digitalegypt/province/mktombs.html

## Framing decisions
- The barrage is given as built between 1898 and 1903, following the article on
  the structure itself. The city article gives 1902 as the completion year; the
  two accounts differ, so the entry states the construction span instead of
  picking a completion date.
- The Holy Family's stay at Deir el-Muharraq is presented as tradition held by
  the monastery, not as a historical finding.
- The slave trade on the Forty Days Road is stated plainly, with the date of its
  blockade, because it is part of what the road carried.
- Melitius is described through the schism he founded, without taking a
  theological side and without the disputed detail of whether he ordained Arius.
- The 2013 arson is given with the one consequence that is documented, the
  destroyed houses, and the manuscripts are left as unresolved rather than
  guessed at.
- No fees, opening hours, ticket prices or visit arrangements; no claim about
  what is currently accessible at Meir or the monasteries.
- The governorate's own description of marble ridges is kept as description, and
  the figures for area and valley width carry the SIS attribution.
- Arabic ranges use words, not hyphens; Arabic strings carry no Latin fragments.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `asyut.history.items` (4),
  `asyut.geography.items` (2).
- `tests/assiut-zawty-meir-christian-egypt.test.ts` (3 unit tests) and
  `tests/assiut-zawty-meir-christian-egypt.spec.ts` (ar/en x 390/1280).
- Note: the profile key and the page slug are `asyut`, while the profile's own
  `id` is `assiut`; the route is `/governorates/asyut/`.
