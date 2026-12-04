# Qalyubia: Athribis, the Delta Barrage - 2026-12-04

## Scope
Qalyubia enriched with five history layers (Athribis at Tell Atrib, Tell
el-Yahudiya and the temple of Onias, the Delta Barrage, Muhammad Ali's Shubra
palace, Banha and the Delta railways) and two geography layers (the head of the
Delta, Shubra el-Kheima). JSON content plus tests only.

## Sources read
- Polish Centre of Mediterranean Archaeology, Tell Atrib: Athribis as capital of
  the tenth nome, Taharqa and Amasis temple foundations with deposits, Roman bath
  complex rebuilt under Trajan and Hadrian, Kom Sidi Youssuf residential quarter,
  Ptolemaic pottery and faience workshops, two Ptolemaic baths, Roman villa, the
  4th-century basilica search at the Coptic Committee's request, mission dates
  1957-1999 and directors. https://pcma.uw.edu.pl/en/2019/01/18/tell-atrib-2/
- Wikipedia Tell el-Yahudiya: occupation from the Middle Kingdom, Tell
  el-Yahudiyeh ware, 515 by 490 m earthwork enclosures read as a Hyksos fort,
  Ramesses II temple and palace, Ramesses III palace, Onias temple under
  Ptolemy VI, the Leontopolis identification debate.
  https://en.wikipedia.org/wiki/Tell_el-Yahudiya
- Wikipedia Delta Barrage and SIS Qalyubia: construction dates, foundation
  problems, 1880s repairs and their effect on cotton, the 1936-1939 replacement,
  the 1843 foundation and 1868 opening with 71 openings, 30 August national day.
  https://en.wikipedia.org/wiki/Delta_Barrage
  https://www.sis.gov.eg/en/egypt/system-of-government/executive-authority/qalyubia/
- SIS Qalyubia: location and borders, area 1,001.09 sq km, Shubra palace dates
  and dimensions, Qanater figures, Shubra el-Kheima industry.
- Wikipedia Banha: 48 km north of Cairo, Delta rail junction, canals off the
  Delta Barrage, attar of roses, electronics.
  https://en.wikipedia.org/wiki/Banha

## Source conflicts and framing
- The barrage's construction dates differ: Wikipedia gives 1833-1862 and the SIS
  gives a 1843 foundation with a 30 August 1868 opening. Both are stated with
  attribution; neither is presented as settled.
- Wikipedia's Banha article says the Athribis site "has never been systematically
  investigated by archaeologists". That contradicts the PCMA record of 1957-1999
  excavations, which is the primary account of the work, so the profile follows
  the PCMA record and does not repeat the Wikipedia claim.
- Tell el-Yahudiya's identification with Leontopolis is presented as debated.
- No fees, hours, transport or visit claims.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `qalyubia.history.items` (5),
  `qalyubia.geography.items` (2).
- `tests/qalyubia-history-context.test.ts` (4 unit tests) and
  `tests/qalyubia-history-context.spec.ts` (ar/en x 390/1280).
