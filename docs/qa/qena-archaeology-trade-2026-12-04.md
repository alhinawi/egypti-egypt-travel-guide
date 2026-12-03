# Qena archaeology and trade-route layers - 2026-12-04

## Scope
Qena governorate profile enriched with five history layers and two geography
layers, the first enrichment outside Dakahlia. Pure JSON content; no component,
destination, catalog, map, photo, provider, booking or outreach change. 154
places unchanged.

## Sources read
- UNESCO tentative list, Pharaonic temples of the Ptolemaic and Roman periods:
  Hathor temple begun 54 BC under Ptolemy XII Auletes, continued under
  Cleopatra and her brothers, Roman cartouches from Octavius (30 BC) to Marcus
  Aurelius, hypostyle decorated 34 AD under Tiberius, Pepi I cartouche in the
  goddess's chapel, Roman and Ptolemaic mammisi, Domitian's brick wall, the
  Dendera zodiac from an Osiris chapel on the terrace now in the Louvre and
  replaced by a copy, Cleopatra and Caesarion relief.
  https://whc.unesco.org/en/tentativelists/1824/
- Ministry of Tourism and Antiquities, Temple of Dendera: Ptolemaic temple with
  evidence of older structures back to Pepy I, astronomical ceiling
  engravings. Cited for those two facts only; the same page carries live
  opening hours and ticket prices, which are deliberately not reproduced.
  https://egymonuments.gov.eg/en/monuments/temple-of-dendera/
- UCLA Encyclopedia of Egyptology, Coptos (Pantalacci 2012): town at the mouth
  of Wadi Qena and Wadi Hammamat, occupied from Predynastic times, visible
  buildings mostly Ptolemaic and Roman, Coptos Tariff of Domitian (90 CE) on
  tolls for the desert roads to the Red Sea ports.
  https://escholarship.org/uc/item/2sx1v5nh
- UCL Digital Egypt, Koptos under the Greeks and Romans: station on the desert
  routes to the Red Sea, Berenike founded by Ptolemy II around 255 BC, elephant
  imports and trade with India and Arabia, Mons Claudianus quarry road.
  https://www.ucl.ac.uk/museums-static/digitalegypt/koptos/grrom.html
- Claremont Coptic Encyclopedia, Qus (Garcin): Apollonopolis Parva, Aydhab
  route diverted from Aswan to Qus after the crises from 1067, administrative
  centre of Upper Egypt, mint 1122, first madrasah 1210, pilgrim traffic
  avoiding Crusader-held Palestine, decline after the Aydhab road closed in
  1365-66 and the plague of 1405-06, qadi moved to Qina under the Ottomans.
  https://ccdl.claremont.edu/digital/collection/cce/id/1650/
- Wikipedia, Qus: Apollonopolis Parva naming and the 13th-century commercial
  peak, when Qus replaced Qift as the main centre for trade with Africa, India
  and Arabia.
  https://en.wikipedia.org/wiki/Qus
- Egypt Exploration Society, Naqada Regional Archaeological Survey: Petrie at
  Nubt in 1894 with Quibell, the initial misreading, de Morgan's evidence,
  sequence dating, occupation from Middle Palaeolithic to Late Antique, the
  naming confusion between Nubt and modern Naqada.
  https://www.ees.ac.uk/resource/the-naqada-regional-archaeological-survey-and-site-management-project.html
- Wikipedia, Naqada culture: culture named for the town of Naqada in Qena.
  https://en.wikipedia.org/wiki/Naqada_culture
- NASA Earth Observatory, Nile Bend, Egypt: the Nile turning east and back
  west between the Delta and Lake Nasser, floodplain inside a meandering
  valley, cliffs narrowing the cultivated strip, Qena in the northeast.
  https://science.nasa.gov/earth/earth-observatory/nile-bend-egypt-8770/
- Arabian Journal of Geosciences (open access, 2023): Wadi Qena running north
  to south, about 40 km wide, roughly 18,000 km2, between Precambrian Red Sea
  mountains to the east and sedimentary rocks to the west, joining the Nile at
  the Qena bend.
  https://link.springer.com/article/10.1007/s12517-022-11145-8
- MDPI Information 14(4):249: the Qena Bend as a distinct morphological
  feature with dense wadi drainage networks and dissected plateaus.
  https://www.mdpi.com/2078-2489/14/4/249

## Framing decisions
- Order is chronological: Naqada/Nubt, Qift/Coptos, the Dendera temple, the
  Dendera zodiac and what is original, then Qus.
- The two Dendera blocks split the monument's construction history from what a
  visitor actually sees, so the Louvre zodiac and the copy are stated plainly.
- Qus dates are attributed by source: the Coptic Encyclopedia traces the shift
  to the Fatimid period after 1067, while Wikipedia places the commercial peak
  in the 13th century. The text names both rather than choosing one.
- The Naqada block states the naming confusion between the type site Nubt and
  the modern town, so the map name is not read as the mound.
- No hours, fees, opening states, transport schedules or visit arrangements are
  asserted. The Dendera block says the profile does not verify them, and the
  existing unknowns list still carries the general caveat.
- Geography states only what the cited sources support; no distances between
  sites and no driving times are introduced.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `qena.history.items` (5) and
  `qena.geography.items` (2). No other key touched.
- `tests/qena-history-context.test.ts` (unit, 3 tests) and
  `tests/qena-history-context.spec.ts` (browser, ar/en x 390/1280, Cairo
  regression).

## Verification
Typecheck, unit tests, focused browser tests on the branch head, merged main,
the immutable production deployment and the canonical origin; canonical and
immutable parity; unmocked checks; canonical screenshots inspected. Results are
recorded in the batch report.
