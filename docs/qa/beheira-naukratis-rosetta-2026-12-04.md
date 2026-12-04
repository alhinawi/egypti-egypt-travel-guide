# Beheira: Naukratis, Rosetta, Kom el-Hisn, Wadi el-Natrun - 2026-12-04

## Scope
Beheira enriched with five history layers (Naukratis, Rosetta as an Ottoman river
port, Kom el-Hisn, Wadi el-Natrun and the desert monasteries, the Fraser
expedition of 1807) and two geography layers (the western Delta coast and lakes,
the Natrun depression). JSON content plus tests only. Also carries the Arabic
adjective correction in the Monufia craft item from the previous batch.

## Sources read
- British Museum, Naukratis - Greeks in Egypt: founded in the 7th century BC,
  earliest Greek settlement in Egypt, contact until the 7th century AD,
  rediscovery in the late 19th century, finds across more than 70 collections,
  project 2004-2024.
  https://www.britishmuseum.org/research/projects/naukratis-greeks-egypt
- Cambridge Centre for Greek Studies, Naukratis as a Greek emporion.
  https://www.ccgs.csah.cam.ac.uk/naukratis-greek-emporion-egypt-new-cypriot-and-phoenician-graffiti
- UNESCO tentative list, Historic quarters and monuments of Rosetta/Rachid:
  Bolbitine, growth as Alexandria declined, 16th to 18th century golden age,
  Qaitbay citadel of 1479, Rosetta Stone found there in 1799, 38 houses listed
  and 22 surviving, later decline.
  https://whc.unesco.org/en/tentativelists/1831/
- Wikipedia Rosetta: 9th-century foundation, Ottoman boom, 19th-century decline.
  https://en.wikipedia.org/wiki/Rosetta
- Wikipedia Kom el-Hisn and the Lockwood Press volume: Old Kingdom settlement,
  third nome, Sekhmet-Hathor temple, Petrie 1881, Griffith 1885-1887, Daressy
  1902, two Ramesses II statues still on site.
  https://en.wikipedia.org/wiki/Kom_el-Hisn
  https://www.lockwoodpressonline.com/index.php/ebooks/catalog/book/36
- Wikipedia Wadi El Natrun: Scetis, Macarius around 330, four communities, four
  monasteries still in use, natron use, Roman glass furnaces, lake chemistry.
  https://en.wikipedia.org/wiki/Wadi_El_Natrun
- SIS Beheira: location and borders, area 9,826 sq km, largest agricultural area,
  Edfina barrage, Wadi el-Natrun monasteries and patriarchs' tombs, Rosetta
  lighthouse, 19 September national day.
  https://www.sis.gov.eg/Story/170578/Beheira-Governorate?lang=en-us
- Wikipedia Alexandria expedition of 1807: Fraser's occupation of Alexandria,
  the fighting at Rosetta, the withdrawal in September.
  https://en.wikipedia.org/wiki/Alexandria_expedition_of_1807

## Framing decisions
- Naukratis is described as a site, not a reconstructed monument; no visit claim.
- Rosetta's stone is dated to its 1799 find at the citadel; no museum logistics.
- The 1807 item keeps to the campaign's course and Beheira's national day; it
  does not repeat the casualty tables, which the cited article itself flags.
- Wadi el-Natrun's monastery count is given as the "said to" figure it is.
- Arabic ranges use words, not hyphens.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `beheira.history.items` (5),
  `beheira.geography.items` (2), and the Monufia craft adjective correction.
- `tests/beheira-history-context.test.ts` (4 unit tests) and
  `tests/beheira-history-context.spec.ts` (ar/en x 390/1280).
