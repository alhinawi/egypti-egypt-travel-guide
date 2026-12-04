# Sharqia archaeology and eastern-Delta routes - 2026-12-04

## Scope
Sharqia enriched with five history layers and two geography layers. Pure JSON
content; no component, destination, catalog, map, photo, provider, booking or
outreach change. 154 places unchanged.

## Sources read
- Mission francaise des fouilles de Tanis site presentation (Leclere and
  Payraudeau, hosted by EPHE): 21st Dynasty capital about 20 km from Piramesse,
  power limited to Lower Egypt while the High Priests of Amun held Upper Egypt,
  "Thebes of the North", Amun/Mut/Khonsu temples in two precincts, Psusennes I's
  Amun temple and tomb inside a bastioned mudbrick enclosure, settlement over
  200 ha, Mariette 1860-1864, Petrie 1884, Montet from 1929, tombs found between
  1939 and 1946, intact royal tombs besides Tutankhamun, Sân el-Hagar meaning
  "Tanis of the stones", stones from Piramesse, Ramesses II colossi re-erected,
  Osorkon II cartouches recarved, limestone burned for lime in Late Antiquity,
  Saite move to Sais with Tanis rebuilt into the Ptolemaic period.
  https://www.ephe.psl.eu/sites/default/files/2023-03/Presentation%20du%20site%20de%20Tanis%20en%20anglais.pdf
- Archaeology Magazine, "Treasures of Tanis" (2005): intact royal tombs found
  in the late 1930s and early 1940s with gold masks, silver coffins and
  jewellery.
  https://archive.archaeology.org/0505/abstracts/tanis.html
- National Geographic, Tanis: Djanet/Zoan naming, capital of the 21st and 22nd
  dynasties, Sân el-Hagar today.
  https://www.nationalgeographic.com/history/article/tanis-egypt
- University of Wurzburg Tell Basta Project: Bubastis occupied from the end of
  the 4th millennium BC to the Roman era, directly south of modern Zagazig, on
  the Pelusiac branch, near Wadi Tumilat as a main land route to Sinai, Bastet
  as lioness before the 1st millennium BC, cult attested in the 2nd Dynasty
  under Hotepsekhemwy around 2800 BC, Herodotus around 450 BC on the annual
  festival and the barque on the isheru canals.
  https://www.phil.uni-wuerzburg.de/en/tell-basta-bubastis/
- Griffith Institute, Artefacts of Excavation, Bubastis: site record and
  excavation seasons.
  https://egyptartefacts.griffith.ox.ac.uk/node/1070/
- Wikipedia, Battle of Tel el-Kebir: 13 September 1882, about 110 km
  north-north-east of Cairo, Wolseley's night approach, Urabi's entrenched
  force, decisive engagement of the Anglo-Egyptian War, casualty table.
  https://en.wikipedia.org/wiki/Battle_of_Tel_el-Kebir
- Royal Highland Fusiliers timeline, Tel-el-Kebir: regimental account of the
  same engagement.
  https://www.rhf.org.uk/history/timeline-1800s/tel-el-kebir/
- Wikipedia, Wadi Tumilat: about 50 km long dry valley east of the Delta from
  near Zagazig and Bubastis, a prehistoric Nile distributary, irrigation use
  today.
  https://en.wikipedia.org/wiki/Wadi_Tumilat
- Carol A. Redmount, "The Wadi Tumilat and the Canal of the Pharaohs" (1995):
  the ancient Nile-to-Red-Sea canal through the wadi.
  https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/Egypt-Libya/NileDelta/WadiTumilat-Redmount1995.pdf
- Wikipedia, Zagazig: founded 1830, area about 14 km2.
  https://en.wikipedia.org/wiki/Zagazig

## Framing decisions
- Tanis gets three blocks: the new capital, the royal necropolis, and the reuse
  of older monuments, because the site's story is mostly about stones moved from
  Piramesse and tombs found intact.
- The 1882 block gives the date, the commanders and the British casualty figure,
  then states that the roughly 2,000 Egyptian dead is an estimate repeated from
  British accounts and that this profile does not treat it as a verified count.
- Bubastis keeps the Herodotus description attributed to Herodotus and dated,
  rather than presented as a description of the site today.
- The Wadi Tumilat block names the canal periods (Persian, Ptolemaic, Roman,
  early Islamic) as the source does, without claiming a single continuous canal.
- No hours, fees, transport schedules, driving times or visit arrangements are
  asserted.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `sharqia.history.items` (5)
  and `sharqia.geography.items` (2). No other key touched.
- `tests/sharqia-history-context.test.ts` (unit, 3 tests) and
  `tests/sharqia-history-context.spec.ts` (browser, ar/en x 390/1280, plus a
  Kafr el-Sheikh regression check).

## Verification
Typecheck, unit tests, focused browser tests on the branch head, merged main,
the immutable production deployment and the canonical origin; canonical and
immutable parity; unmocked checks; canonical screenshots inspected. Results are
recorded in the batch report.
