# Saqqara: page-level sourcing pass, 26 December 2026

Sources gathered for the page in one pass: the Ministry of Tourism and Antiquities Saqqara page, UNESCO's 2022 reactive monitoring report for the Memphis property, Britannica's Serapeum entry, Ahram Online on the dog catacomb, and Cardiff University's Catacombs of Anubis project.

## Added

- History lead and item 0: the ministry's page added. It puts the site 40 kilometres southwest of Cairo where the English reference gives about 30 south, so both figures are printed and neither is chosen. The 7 by 1.5 kilometre area came out: no source in the set carries it. UNESCO's report added for the 1979 inscription.
- Item 5 (Serapeum): Britannica added. It records Mariette's discovery in 1850, his entry into the chambers in 1851 and sixty-four Apis burials.
- Item 6 (the missions): the ministry page added. The individual years for Lepsius, Mariette, Barsanti, Quibell, Firth and the Egypt Exploration Society came out; the sequence of names and the periods stay in words.
- Item 7 (looting and finds): Ahram Online and Cardiff added for the almost-eight-million animal mummies. The 2011 and 2018 dates and the "first since 1939" and "500 graves" figures came out for lack of a second source; the events stay.
- See item 4: Britannica for Mariette's 1851 entry, Ahram Online and Cardiff for the eight million.
- See item 5: the ministry page added for the distance; the 32,112 population figure came out.
- See lead: the "30 kilometres south of Cairo" was dropped from the opening line so the lead is not a single-sourced figure; the governorate profile summary in `governorate-profiles.json` was updated with it (shared file, this place only).

## Opening sentences

"Start with the size and the position", "Read the site in bands" and "Plan the day around two facts" became statements, in both languages.

## Flag

`sources_verified: true`. Saqqara is off the PENDING list in `tests/article-heading-names.test.ts`.

## Tests

`tests/saqqara-article.test.ts`: the pinned figures that came out (the 7 by 1.5 km area, 2011, 1939, 2018) are no longer pinned, and `reviewedAt` is this pass.
