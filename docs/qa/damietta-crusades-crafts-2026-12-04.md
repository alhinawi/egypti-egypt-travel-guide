# Damietta: crusades, furniture and boats - 2026-12-04

## Scope
Damietta enriched with five history layers (the Fifth Crusade at the river mouth,
Louis IX and 1249, the furniture cluster, boatbuilding at Ezbet el-Borg, the
Urabi fortress) and two geography layers (the peninsula, Ras el-Bar and the
Lesan). JSON content plus tests only.

## Sources read
- Wikipedia Siege of Damietta 1218-1219 and USNI Naval History: three walls, 28
  towers, moat, the chain and river tower, the twin-hull siege engine, the
  November 1219 entry, the 1221 evacuation, Francis of Assisi and al-Kamil.
  https://en.wikipedia.org/wiki/Siege_of_Damietta_(1218%E2%80%931219)
  https://www.usni.org/magazines/naval-history-magazine/2022/june/navies-god-siege-damietta
- Wikipedia Siege of Damietta 1249: 6 June 1249, little resistance, the flood
  delay, the 24 captured trebuchets used as camp timber.
  https://en.wikipedia.org/wiki/Siege_of_Damietta_(1249)
- SIS Damietta: peninsula location, 910.3 sq km, Ras el-Bar and the Lesan, the
  furniture, sweets and cheese trades, Tal el-Brachia and Tal el-Deir, the 8 May
  national day with the Faraskur fighting and Louis IX's captivity in Mansoura.
  https://www.sis.gov.eg/Story/170607/Damietta-Governorate?lang=en-us
- Nermen Abdelmoula, AUC 2024 policy thesis on the Damietta furniture cluster,
  citing the 2015 Social Fund for Development mapping: about 37,000
  establishments, 20 large factories, 200,000-250,000 workers, 90 per cent micro
  and small, 80 per cent of national furniture output, 70 per cent of imported
  wood, Damietta Furniture City at Shata on 331 feddans.
  https://fount.aucegypt.edu/cgi/viewcontent.cgi?article=3471&context=etds
- Daily News Egypt, 22 November 2020, interview with a Damietta yard owner: 65
  per cent of Egyptian ships and fishing boats, 3,650 boats at Ezbet el-Borg,
  about 1,000 workers, the post-1967 Greece and Cyprus episode, export markets.
  https://dailynewsegypt.com/2020/11/22/damietta-continues-to-spread-its-sails-as-egypts-ship-building-centre/
- Arabic Wikipedia, Tabiat Urabi (Damietta): al-Mutawakkil's two towers after the
  853 raid, the chain, the name of Ezbet el-Borg, the 1798 revolt, the French
  works, Muhammad Ali, Abbas I and Ismail, 1882 and Abd el-Aal Helmy, the 1956
  third floor.
  https://ar.wikipedia.org/wiki/%D8%B7%D8%A7%D8%A8%D9%8A%D8%A9_%D8%B9%D8%B1%D8%A7%D8%A8%D9%8A_(%D8%AF%D9%85%D9%8A%D8%A7%D8%B7)
- Wikipedia Ras el-Barr: 25,000 permanent residents, 250,000 in season, foreshore
  dunes and natural levee, the Lesan at the tip.
  https://en.wikipedia.org/wiki/Ras_el-Barr
- Wikipedia Damietta Governorate. https://en.wikipedia.org/wiki/Damietta_Governorate

## Framing decisions
- The furniture figures are attributed to the SFD mapping via the AUC thesis; the
  boatbuilding figures are attributed to the yard owner and labelled as not a
  statistical survey.
- The 1249 entry uses the SIS account for the national day and the Faraskur
  fighting and the Wikipedia account for the flood delay and the trebuchet wood.
- No fees, hours, transport, hotel or beach-service claims; Ras el-Bar is
  described by season and population only.
- Arabic ranges use words, not hyphens.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `damietta.history.items` (5),
  `damietta.geography.items` (2).
- `tests/damietta-history-context.test.ts` (4 unit tests) and
  `tests/damietta-history-context.spec.ts` (ar/en x 390/1280).
