# Suez: Kolzum, the canal gate and the front line - 2026-12-05

## Scope
Suez enriched with four history layers (Kolzum and the Nile-Red Sea canals, the
canal gate and the oil city, 1967 to 1973 and the battle for the city, the
rebuilding and the tunnel) and two geography layers (the desert setting and its
springs, Ain Sokhna and the gulf coast). JSON content plus tests only.

## Sources read
- Wikipedia Suez: Clysma as the city's predecessor, the Darius inscriptions at
  Wadi Tumilat, Kolzum as the eastern terminus of Amr ibn al-As's canal, the
  filling in 770 and al-Mahdi's partial restoration, al-Muqaddasi in 986, the
  Qarmatian victory in 971, Saladin's fortifications, Kolzum in ruins by the
  thirteenth century, Niebuhr's fleet, the town's state in 1798 and 1800, the
  three ports, the refineries and the governorate emblem, the 1973 battle and
  the 2011 uprising. https://en.wikipedia.org/wiki/Suez
- Wikipedia History of Suez: the canal's effect on the town after 1869 and the
  pre-modern sequence. https://en.wikipedia.org/wiki/History_of_Suez
- John Peter Cooper, "Egypt's Nile-Red Sea canals: chronology, location,
  seasonality and function" (2009): the Achaemenid, Ptolemaic and Roman canals,
  the port at the Red Sea mouth called Clysma, the Arab re-excavation.
  https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/Egypt-Libya/NileDelta/WadiTumilat-Cooper2009.pdf
- Suez Canal Authority, Canal History: the canal of the pharaohs, Amr ibn al-As
  and the Amir al-Mu'minin canal, al-Mansur's filling of it, the 1869 opening.
  https://www.suezcanal.gov.eg/English/About/SuezCanal/Pages/CanalHistory.aspx
- SIS, Suez Governorate (2022): the governorate between Ataqa, the gulf, the
  canal and the northern lakes, the 9,002 sq km area, the 2021 population,
  Oyoun Moussa, the Ain Sokhna spring and its reefs, Genefa and the Sesostris
  canal, the Ahmed Hamdi tunnel, the Bar-Lev fortified point, the governorate
  emblem, 24 October as the national day.
  https://www.sis.gov.eg/Story/168167/Suez-Governorate
- John Spencer and Jayson Geroux, "Urban Warfare Project Case Study #4: Battle
  of Suez City", Modern War Institute at West Point: the defenders and their
  commander, the 2,000-strong militia of essential workers, the year of
  preparation, the wired gates, the kill zones, the Israeli withdrawal, and the
  differing loss figures.
  https://mwi.westpoint.edu/urban-warfare-project-case-study-4-battle-of-suez-city/
- Wikipedia Battle of Suez: the 24-25 October 1973 sequence and the ceasefire.
  https://en.wikipedia.org/wiki/Battle_of_Suez
- Aramco World, "Suez Reborn" (May-June 1977): the evacuation of about a
  million people from the canal region, the 5,000 left in Suez out of 250,000,
  the shelling from 1969 to 1970, the reconstruction from 1974.
  https://archive.aramcoworld.com/issue/197705/suez.reborn.htm
- Wikipedia Ain Sokhna: the 1999 identification of the ancient harbour, the Old
  Kingdom and Middle Kingdom expeditions, the rock-cut galleries and their
  contents, the town's distance from Suez and Cairo.
  https://en.wikipedia.org/wiki/Ain_Sokhna
- SCZone, Sokhna port: the 23 sq km area, the 17 m basin and its 680 m entrance,
  DP World as operator of the first two basins, the 1.1 million TEU terminal.
  https://sczone.eg/services/ain-sokhna-port/

## Framing decisions
- Israeli losses in the October 1973 battle are given as the ranges the sources
  disagree over, 80 or 88 killed and 28 or 40 armoured vehicles, and Egyptian
  losses are described as never reliably recorded. No figure is endorsed.
- The SIS tunnel paragraph is internally inconsistent (a 1,640 m tunnel against
  a 5,912 m total with approach lengths that do not add up), so only the tunnel
  length and its two lanes are used.
- The city's population is not stated: the sources differ by year and by
  definition (SIS gives the governorate at 773,889 in 2021; Wikipedia gives the
  city at 690,000 in 2024). The governorate area of 9,002 sq km is used instead.
- The 2011 uprising is one neutral sentence, since Suez's role in it is part of
  the city's modern history; no political characterisation beyond the nickname
  Egyptians use.
- No fees, hours, ferry times or museum arrangements, and no claim that the Ain
  Sokhna excavation site can be visited.
- Arabic ranges use words, not hyphens; Arabic strings carry no Latin fragments.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `suez.history.items` (4),
  `suez.geography.items` (2).
- `tests/suez-kolzum-front-line.test.ts` (3 unit tests) and
  `tests/suez-kolzum-front-line.spec.ts` (ar/en x 390/1280).
