# Beni Suef: Oxyrhynchus, Meidum, Herakleopolis - 2026-12-04

## Scope
Beni Suef enriched with four history layers (Oxyrhynchus and its papyri, the
Meidum pyramid, Herakleopolis Magna at Ihnasya, the town and its economy) and two
geography layers (the narrow valley and the Bahr Yusuf, limestone and cement at
the desert edge). JSON content plus tests only.

Four history layers rather than five: the other candidate sites in the
governorate did not have two independent sources behind them, so they were left
out rather than padded.

## Sources read
- Oxyrhynchus Papyri project introduction (John Rea, 1998): the city's temples,
  streets, theatre and hippodrome, the loss of the stone, Grenfell and Hunt's
  1896/7 season, the rubbish mounds, six seasons of digging, 65 published
  volumes, the literary and documentary finds, el-Bahnasa, the Bahr Yusuf and the
  desert-edge location.
  https://oxyrhynchus.site.ox.ac.uk/introduction
- Egypt Exploration Society, the Oxyrhynchus Papyri collection page.
  https://www.ees.ac.uk/collections/papyri.html
- Egyptian Ministry of Tourism and Antiquities, the Pyramid of Meidum: Sneferu,
  the E1, E2 and E3 phases with heights and base lengths, the stratified debris
  and gradual loss, the corbelled ceiling, Djed Sneferu, the Ankhkheperreseneb
  inscription. https://egymonuments.gov.eg/en/monuments/the-pyramid-of-meidum/
- Wikipedia Meidum. https://en.wikipedia.org/wiki/Meidum
- UCL Digital Egypt, Ihnasya (Herakleopolis Magna): the twentieth Upper Egyptian
  province, First Intermediate Period kings, Herishef, Naville 1891 and Petrie
  1904, the Roman and Byzantine houses, the Spanish mission.
  https://www.ucl.ac.uk/museums-static/digitalegypt/ehnasya/index.html
- Spanish Archaeological Mission at Herakleopolis Magna, project page.
  https://www.man.es/man/en/estudio/proyectos-investigacion/egipto/heracleopolis.html
- SIS, the Beni Suef Museum: the governorate as an agricultural centre known for
  textile production, pharaonic finds from Abusir and Herakleopolis on the first
  floor, Coptic and Islamic objects on the second.
  https://sis.gov.eg/section/515/7300?lang=en-u
- Wikipedia Beni Suef Governorate: the capital about 120 km south of Cairo on the
  west bank, northern Upper Egypt, the cement industry, Meidum as the prominent
  site. https://en.wikipedia.org/wiki/Beni_Suef_Governorate

## Framing decisions
- The Meidum heights and base lengths follow the ministry page, including its
  correction that the debris is stratified and the loss gradual.
- Oxyrhynchus is described through the rubbish mounds and the publication series;
  no museum hours or visit arrangements are given.
- The SIS museum page's opening hours are not repeated, since they date from 2017
  and cannot be verified as current.
- No fees, transport or ticketing claims.
- Arabic ranges use words, not hyphens; Arabic strings carry no Latin fragments.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `beni-suef.history.items` (4),
  `beni-suef.geography.items` (2).
- `tests/beni-suef-history-context.test.ts` (3 unit tests) and
  `tests/beni-suef-history-context.spec.ts` (ar/en x 390/1280).
