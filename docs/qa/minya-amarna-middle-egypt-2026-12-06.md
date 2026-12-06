# Minya: Amarna, Beni Hasan and Middle Egypt - 2026-12-06

## Scope
Minya enriched with four history layers (Akhetaten and its boundary stelae,
Beni Hasan and the Oryx nome, Hermopolis with Tuna el-Gebel and Antinoopolis,
the modern province and the Ibrahimiya canal) and two geography layers (the
valley between two deserts, the quarries and the cement industry). JSON content
plus tests only.

## Sources read
- Amarna Project, Boundary Stelae: the extent of the sacred territory, the
  carving of the stelae and their royal statues, Petrie's recording and lettering
  in 1891/2, the later additions of Stela X and Stela H, the two proclamations of
  year 5 and year 6 with the year 8 reaffirmation, the cleared paths to the
  stelae. https://www.amarnaproject.com/amarna-the-place/boundary-stelae/
- Wikipedia Amarna: the 1346 BC foundation and the abandonment after 1332 BC,
  the talatat blocks and their dimensions, the mudbrick construction with stone
  facing, the occupation by year 8, the survival of the city plan, the fourteen
  boundary stelae, the Workmen's Village 1.2 km out, the Great Aten Temple, the
  position relative to Minya.
  https://en.wikipedia.org/wiki/Amarna
- Wikipedia Beni Hasan: the 39 rock-cut tombs of the upper cemetery and the
  twelve painted ones, the Oryx nome and Zawyet Sultan, the tombs of Baqet III,
  Khety, Amenemhat and Khnumhotep II, the Aamu procession in BH3, the lower
  cemetery of about 900 graves with 888 recorded in 1902-1904, the distance from
  Minya. https://en.wikipedia.org/wiki/Beni_Hasan
- UCL Digital Egypt, Tombs of Nomarchs and Mayors: the provincial rock-cut tombs
  and the hereditary office of nomarch.
  https://www.ucl.ac.uk/museums-static/digitalegypt/province/mktombs.html
- Wikipedia Tuna el-Gebel: the necropolis of Hermopolis Magna as the largest
  known Greco-Roman cemetery in Egypt, the ibis and baboon galleries, the tomb of
  Petosiris and its reliefs, the Greek pilgrim inscriptions.
  https://en.wikipedia.org/wiki/Tuna_el-Gebel
- Wikipedia Antinoopolis: the AD 130 foundation by Hadrian, the site of Hir-we
  and Besa, the grid plan, the theatre and hippodrome, the later destruction of
  the temple for lime, the abandonment around the tenth century.
  https://en.wikipedia.org/wiki/Antinoopolis
- Wikipedia Minya: the city on the west bank about 245 km south of Cairo, the
  Greco-Roman period, Hermopolis as the regional capital, Petosiris and
  Antinoopolis. https://en.wikipedia.org/wiki/Minya,_Egypt
- Wikipedia Ibrahimiya Canal: the 350 km length and the 1873 completion.
  https://en.wikipedia.org/wiki/Ibrahimiya_Canal
- SIS, Minya Governorate (Arabic, 2025): the agricultural crops, the industries
  at Samalut, Abu Qurqas, Minya and Maghagha, the Mallawi museum, the Ashmunayn
  and Tuna el-Gebel sites, the 32,279 sq km area and the 2022 population, the
  Nefertiti emblem, the 18 March national day and the 1919 train burning at Deir
  Mawas and Mallawi.
  https://sis.gov.eg/Story/297576/%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A9-%D8%A7%D9%84%D9%85%D9%86%D9%8A%D8%A7?lang=ar
- University of Liverpool news, 2 November 2018: the Hatnub alabaster quarries,
  the ramp system found with the French Institute in Cairo, the rope grooves and
  post holes, the 4,500-year date.
  https://news.liverpool.ac.uk/2018/11/02/ancient-quarry-ramp-system-may-have-helped-workers-build-egypts-great-pyramids/
- Wikipedia Hatnub: the alabaster quarries in the eastern desert behind Amarna.
  https://en.wikipedia.org/wiki/Hatnub

## Framing decisions
- Amarna's dates are given as the article's approximate BC years (1346 and 1332)
  alongside the regnal years, so the two ways of dating do not conflict.
- The Beni Hasan climb is described as steep, which follows from the tombs being
  cut halfway up the cliff; no access, ticket or opening claims are made.
- Antinoopolis's destruction is stated plainly (the temple broken up for lime in
  the nineteenth century) because it is the reason so little stands there.
- The Coptic population share that one source gives for Minya is not repeated,
  since it is a rough figure and not needed.
- No museum hours, fees or visit arrangements, though the Mallawi museum is
  mentioned only through the governorate's own description and not as a booking.
- Arabic ranges use words, not hyphens; Arabic strings carry no Latin fragments.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `minya.history.items` (4),
  `minya.geography.items` (2).
- `tests/minya-amarna-middle-egypt.test.ts` (3 unit tests) and
  `tests/minya-amarna-middle-egypt.spec.ts` (ar/en x 390/1280).
