# Kafr el-Sheikh archaeology, lake and national day - 2026-12-04

## Scope
Kafr el-Sheikh, the thinnest remaining governorate profile, enriched with five
history layers and two geography layers. Pure JSON content; no component,
destination, catalog, map, photo, provider, booking or outreach change. 154
places unchanged.

## Sources read
- German Archaeological Institute, Buto project: settlement history spanning
  more than 4000 years, site inside Kafr el-Sheikh, three mounds, main mound up
  to 20 m above the plain, DAI fieldwork since 1983, 2100 m2 excavated with an
  uninterrupted sequence from the early 4th millennium to about 2700 BC,
  imported goods and local imitations, Early Dynastic palatial complex, hiatus
  between the late 3rd and early 1st millennia BCE, visible structures mainly
  Graeco-Roman, earlier layers below the water table.
  https://www.dainst.org/en/research/projects/noslug/5094
- Griffith Institute, Artefacts of Excavation, Tell el-Fara'in: three mounds
  (two settlement, one temple), Wadjit as tutelary goddess, occupation from the
  Predynastic, Early Dynastic palace, abandonment in the Old Kingdom and
  resettlement in the 8th century BCE.
  https://egyptartefacts.griffith.ox.ac.uk/node/1172/
- Wikipedia, Buto: Per-Wadjet meaning "House of Wadjet", Lower Egypt's
  counterpart to Hierakonpolis, Buto-Ma'adi culture, walled palace complex at
  least 50 m wide, the roughly 1500-year settlement gap, resettlement under the
  Saite kings, occupation ending around the 6th-7th century CE, Kom A/B/C.
  https://en.wikipedia.org/wiki/Buto
- Wikipedia, Sakha: Khasut/Xois, island between Nile branches, Xoite nome,
  Manetho's 76 Xoite kings and the modern Avaris reading, diocese active
  through at least 700, Ibn Hawqal and Yaqut descriptions.
  https://en.wikipedia.org/wiki/Sakha%2C_Egypt
- Wikipedia, Fuwwah: al-Dimashqi's comparison with Cairo, prosperity from
  Rosetta's decline, provincial capital, bishopric active into the late 13th
  century, boat transport on the Rosetta branch, fez factory ordered in 1824 by
  Muhammad Ali Pasha.
  https://en.wikipedia.org/wiki/Fuwwah
- Middle East Journal of Culture and Communication / Research Commons (2023),
  historic fez factory at Fuwwah: one of two Ottoman-era military fez factories
  on the Nile bank southwest of the city.
  https://mej.researchcommons.org/cgi/viewcontent.cgi?article=3174&context=home
- State Information Service, Kafr El-Sheikh Governorate: name origin, rice,
  beet, wheat and cotton, 100 km of Mediterranean coast, 85 km along the
  Rosetta branch, emblem with wheat ears for rice, national day on 4 November
  for the 1956 Battle of El-Burj, Sakha described as the seat of the sixth Delta
  province.
  https://sis.gov.eg/Story/180185/Kafr-El-Sheikh-Governorate?lang=en-us
- Ramsar Sites Information Service, site 408 Lake Burullus: 46,200 ha,
  designated 9 September 1988, Montreux Record 4 July 1990, shallow saline
  lagoon with islands and a narrow sea channel, bird habitat, salinity gradient
  and nutrient enrichment, 1991 advisory mission.
  https://rsis.ramsar.org/ris/408
- FAOLEX, Prime Minister Decree 1444 of 1998 establishing the Lake Burullus
  nature reserve.
  https://www.fao.org/faolex/en/documents/LEX-FAOC207919/prime-minister-decree-no-1444-of-1998-regarding-the-establis-egy-1998
- Arabic Wikipedia, Battle of El-Burj: infobox records the result as an
  Anglo-French victory, 4 November 1956, north-east of Lake Burullus.
  https://ar.wikipedia.org/wiki/معركة_البرلس
- El Watan News (4 November 2023): the governorate's 67th national day, and an
  account dating the engagement to 1954.
  https://www.elwatannews.com/news/details/6904018

## Framing decisions
- Buto is split into two blocks: what the site is and what the excavation
  sequence shows, then the long abandonment and what actually stands today.
- Distances for Buto are deliberately omitted: DAI gives about 10 km east of the
  Rosetta branch and 40 km from the coast, Wikipedia gives 15 km and 30 km. The
  text says north-western Delta, east of the branch, inland from the coast.
- Sakha's Fourteenth Dynasty is presented as Manetho's account with the modern
  Avaris reading beside it; the guide does not pick one.
- The national day block states the official date and then the disagreement:
  Egyptian accounts describe the Jean Bart being damaged or sunk, the Arabic
  Wikipedia infobox records an Anglo-French victory, and one 2023 press account
  dates the fighting to 1954. No version is endorsed.
- The State Information Service page calls Tell el-Fara'in the site of Egypt's
  first capital under Menes; that claim is not repeated, because the excavation
  record describes an Early Dynastic palace complex rather than a verified
  national capital.
- No hours, fees, transport schedules, driving times or visit arrangements are
  asserted.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `kafr-el-sheikh.history.items`
  (5) and `kafr-el-sheikh.geography.items` (2). No other key touched.
- `tests/kafr-el-sheikh-history-context.test.ts` (unit, 3 tests) and
  `tests/kafr-el-sheikh-history-context.spec.ts` (browser, ar/en x 390/1280,
  plus a Qena regression check).

## Verification
Typecheck, unit tests, focused browser tests on the branch head, merged main,
the immutable production deployment and the canonical origin; canonical and
immutable parity; unmocked checks; canonical screenshots inspected. Results are
recorded in the batch report.
