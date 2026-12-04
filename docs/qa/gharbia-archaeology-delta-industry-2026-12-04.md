# Gharbia archaeology, Tanta and Delta industry - 2026-12-04

## Scope
Gharbia enriched with five history layers (Sais, Samannud, Abusir Bana, Tanta and
al-Badawi, El-Mahalla textiles) and two geography layers (between the Rosetta and
Damietta branches, Zifta and flax). Pure JSON content plus tests; no component,
catalog, map, photo, provider, booking or outreach change.

## Sources read
- EES Expedition to Sais overview (Durham): Sa el-Hagar, Neith, 7th-6th c. BC
  capital, Herodotus c. 450 BC, 1997 survey, enclosure about 750 by 700 m, Kom
  Rebwa, Great Pit, alluvial burial. https://sais.webspace.durham.ac.uk/overview/
- Wikipedia Sais: 24th and 26th Dynasty seat, Neith from the 1st Dynasty,
  medical school, quarrying. https://en.wikipedia.org/wiki/Sais%2C_Egypt
- Wikipedia Samannud and Manetho: 30th Dynasty 380-343 BC, Nectanebo II, Manetho,
  Anhur and Mehit temple, 641 resistance, three patriarchs, bishopric.
  https://en.wikipedia.org/wiki/Samannud https://en.wikipedia.org/wiki/Manetho
- Wikipedia Abusir Bana and Global Egyptian Museum: Per-Wesir, Djedu, 9th nome,
  Isis festival, Bahheyt ruins, Busir Samannud.
  https://en.wikipedia.org/wiki/Abusir_Bana https://www.globalegyptianmuseum.org/glossary.aspx?id=100
- AUC Press interview with Catherine Mayeur-Jaouen, Wikipedia Tanta and Ahmad
  al-Badawi Mosque: 1230s settlement, mosque phases, moulid, regional shrinkage,
  1836 capital. https://aucpress.com/blog/2021/12/10/the-legendary-mulid-of-al-sayyid-al-badawi-of-tanta/
  https://en.wikipedia.org/wiki/Tanta https://en.wikipedia.org/wiki/Ahmad_al-Badawi_Mosque
- Encyclopedia.com Mahalla al-Kubra: silk, 1927 Misr Spinning and Weaving, one
  quarter of industrial revenue as of 2002.
  https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/mahalla-al-kubra-al
- SIS Gharbia: location between the branches, 1,943.27 sq km, crops, Zifta 80
  per cent linen and barley, Datoura barrages.
  https://www.sis.gov.eg/Story/181712/Gharbia-Governorate?lang=en-us

## Framing decisions
- The Zifta 80 per cent figure is attributed to the State Information Service
  and not endorsed.
- The moulid text reports Mayeur-Jaouen's view and her note that attendance has
  shrunk; no dates, crowd numbers, fees or hours are stated.
- Sais is described as mostly buried; no visit or access claim.
- Mahalla is framed as a working industrial city, not a monument site.
- Arabic numeric ranges are written with words, not hyphens, to avoid RTL reversal.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `gharbia.history.items` (5),
  `gharbia.geography.items` (2).
- `tests/gharbia-history-context.test.ts` (3 unit tests) and
  `tests/gharbia-history-context.spec.ts` (ar/en x 390/1280).
