# Alexandria: the Pharos, the library and the modern port - 2026-12-06

## Scope
Alexandria enriched with four history layers (Alexander's city on the spit; the
Mouseion and the library; Roman grain and Christian quarrels; cotton,
bombardment and the modern city) and two geography layers (two harbours and a
lake; Mediterranean weather on low ground). JSON content plus tests only.

## Sources read
- Wikipedia Alexandria: the foundation in April 331 BC, Rhakotis and the
  Egyptian quarter, Dinocrates and the grid, Ptolemy's move of the capital in
  305 BC, the Heptastadion and Ras al-Tin, the 10 km2 grid under Augustus and
  the Roman population of 500,000 to 600,000, the Septuagint, the 145 BC purge,
  Caesar's fire in 48 BC, the Serapeum demolition in 391, the patriarchate and
  Saint Mark, Hypatia and Orestes, Pompey's Pillar's dimensions, Kom el-Shoqafa
  found in 1900, the 641 conquest and Fustat, the Mahmoudiyah Canal of 1820,
  the cotton trade, the 1882 bombardment, the departures after 1956 and the
  1961 nationalisations, Montazah, the 40 km coastal extent, Lake Mariout, the
  BSh/BWh climate, the 211 mm of rain, the flooding, sea-level exposure, the
  Lochias subsidence, the 1994 French dive finds, the April 2025 Kom el-Nugus
  discovery. https://en.wikipedia.org/wiki/Alexandria
- Wikipedia Alexandria Governorate: the 70 km coastal stretch, the borders with
  Beheira and Matrouh, the municipal divisions, the list of monuments.
  https://en.wikipedia.org/wiki/Alexandria_Governorate
- Wikipedia Lighthouse of Alexandria: the Ptolemy II date range of 280 to 247
  BC, the height estimate of at least 100 m, the earthquakes from 956 to 1303,
  the reuse of its stone for the Citadel of Qaitbay, the 1,200 m mole, the
  1994 underwater finds. https://en.wikipedia.org/wiki/Lighthouse_of_Alexandria
- Wikipedia Library of Alexandria: the Mouseion, Demetrius of Phalerum,
  Ptolemy II, the scholars named, the Pinakes, Eratosthenes, the 145 BC purge,
  the 48 BC fire and its disputed scale, the end of membership in the 260s, the
  391 demolition. https://en.wikipedia.org/wiki/Library_of_Alexandria
- Wikipedia Bibliotheca Alexandrina: the 1974 proposal, the 1988 competition
  won by Snohetta from 524 entries, construction from 1995, the October 2002
  opening, the eight million shelf space and the 20,000 m2 reading room on
  eleven levels. https://en.wikipedia.org/wiki/Bibliotheca_Alexandrina
- Wikipedia Hypatia: the c. 350-370 birth, the teaching of philosophy,
  astronomy and mathematics, the astrolabes and hydrometers, the advice to
  Orestes and the feud with Cyril, the killing in March 415.
  https://en.wikipedia.org/wiki/Hypatia
- Wikipedia Bombardment of Alexandria: the 11-13 July 1882 dates, the ten and a
  half hour bombardment, the occupation that followed.
  https://en.wikipedia.org/wiki/Bombardment_of_Alexandria
- SIS Alexandria Governorate: the city as capital until the Arab conquest and
  the foundation of Fustat, and the governorate's standing second to Cairo in
  importance. https://sis.gov.eg/Story/167045/Alexandria-Governorate?lang=en-us
- Cairo Portal, national days of Egypt's cities: Alexandria's national day on
  26 July. https://www.cairo.gov.eg/en/culture/cultural-days-and-festivals/national-days-of-egypt-s-cities/

## Framing decisions
- The foundation year is given as 331 BC from the city article; SIS says 332 BC.
  The more specific source is used and the conflict is recorded here.
- No governorate area figure appears in the new copy. The profile already
  carries the unresolved conflict between 2,300 and 2,818 km2 and still
  publishes no single value; the 10 square kilometres mentioned are the ancient
  built-up grid under Augustus, not the modern governorate. A test asserts the
  area field stays unresolved.
- The scale of Caesar's fire and the end of the library are described as
  disputed, matching the source's own caveat that the record mixes history and
  legend.
- Hypatia's death is given as a mob killing in March 415 following the source,
  without dramatising the method.
- Pompey's Pillar is described with its dimensions and with the note that the
  name is a later European one.
- The Bibliotheca is given its opening month and design competition facts; no
  ticket prices or hours.
- The April 2025 Kom el-Nugus find is reported as a discovery, not as something
  a visitor can see.
- No fees, opening hours or access conditions anywhere in the new copy.

## Verification
- npm run build clean; typecheck clean; 365 unit tests pass (3 new).
- Playwright local 4/4 on /governorates/alexandria/ at 390 and 1280 in both
  languages.
- Screenshots proofread for RTL numerals and paragraph direction.
