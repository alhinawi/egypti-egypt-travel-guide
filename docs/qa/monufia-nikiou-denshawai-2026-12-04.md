# Monufia: Nikiou, Quesna, Denshawai - 2026-12-04

## Scope
Monufia enriched with five history layers (Nikiou and the battle of 646, the
Quesna falcon necropolis and Ptolemaic-Roman cemetery, Denshawai 1906, Menouf as
the old capital, the craft villages of Ashmoun) and two geography layers (the
triangle between the two branches, geziras). JSON content plus tests only.

## Sources read
- Wikipedia Battle of Nikiou and the Claremont Coptic Encyclopedia entry on John
  of Nikiou: May 646, Manuel's Byzantine force after Alexandria was retaken,
  Amr ibn al-As, Nikiou as Pashati, retreat to Alexandria.
  https://en.wikipedia.org/wiki/Battle_of_Nikiou
  https://ccdl.claremont.edu/digital/collection/cce/id/1119/
- Joanne Rowland, "The Ptolemaic-Roman Cemetery at the Quesna Archaeological
  Area", JEA 94 (2008): Minufiyeh Archaeological Survey from 2005, Quesna
  gezira, 1980s mausoleum find, SCA work in the 1990s, pit, mud-brick and
  ceramic-coffin burials, falcon gallery, entrance building, skeletal study.
  https://www.romansociety.org/Portals/0/J_Rowland_JEA_Ptolemaic-Roman_Cemetery.pdf
- University of Edinburgh, Quesna I (2006-2012) publication record.
  https://www.research.ed.ac.uk/en/publications/quesna-i-investigations-in-the-ptolemaic-roman-necropolis-2006-20/
- Wikipedia Denshawai incident: 13 June 1906, the pigeon shoot, the deaths, the
  ten-day tribunal, four hangings, eight floggings, political aftermath.
  https://en.wikipedia.org/wiki/Denshawai_incident
- SIS Menofia: location and triangle shape, borders, area 2,499 sq km,
  cultivated area, crops, craft villages, Denshway Museum, 13 June national day.
  https://sis.gov.eg/Story/180527/Menofia-Governorate?lang=en-us
- Wikipedia Menouf: Coptic Panouf from the good island, Onouphis, bishop at the
  362 synod, capital until 1826, 19th-century description.
  https://en.wikipedia.org/wiki/Menouf
- Wikipedia Monufia Governorate: districts, Sadat west of the Rosetta branch at
  35.7 per cent of the area, industry summary.
  https://en.wikipedia.org/wiki/Monufia_Governorate

## Framing decisions
- The battle troop figures are labelled as chroniclers' numbers, not records.
- Denshawai names the British officers, the tribunal, the four hangings and the
  floggings, and the heatstroke finding as the likely cause of the officer's
  death, following the cited account.
- Quesna and the Ashmoun craft villages state that no visitor facilities or
  visit arrangements are verified.
- The gezira layer explains the geology and cites the survey method; it does not
  turn the mounds into a visitor route.
- Arabic numeric ranges use words, not hyphens.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `monufia.history.items` (5),
  `monufia.geography.items` (2).
- `tests/monufia-history-context.test.ts` (3 unit tests) and
  `tests/monufia-history-context.spec.ts` (ar/en x 390/1280).
