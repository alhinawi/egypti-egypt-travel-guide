# Baron Empain Palace build-out, 16 December 2026

Place: Baron Empain Palace (`baron-empain-palace`), Cairo Governorate.

Sources read:
- https://en.wikipedia.org/wiki/Baron_Empain_Palace (Empain and the Heliopolis scheme, Alexandre Marcel and Georges-Louis Claude, the Angkor Wat and Odisha models, the reinforced concrete, the animal and deity ornament, the legends of the hidden daughter and the suicide, the 1929 death and Egyptian burial, the post-1952 abandonment and the 1990s trespassing, the 2005 purchase and 2007 listing, the 2012 Belgian agreement and the 2016 restoration start)
- https://ar.wikipedia.org/wiki/قصر_البارون_إمبان (the baron's biography and the Belgian title, the land bought at a pound a feddan, the metro line into Cairo, the 1905 Paris exhibition design, the 1906 to 1911 build, the 2017 to 2020 restoration, the basilica burial)
- https://egymonuments.gov.eg/monuments/baron-empain-palace (ministry entry: the 1907 to 1911 dates, the basement, ground floor and first floor plan, the spiral staircase and elevator, the roof, the separate roof ticket)
- https://english.ahram.org.eg/News/373255.aspx (the 29 June 2020 inauguration and the 30 June opening, the Armed Forces Engineering Authority and Arab Contractors, the budget figure, the exhibition on Heliopolis)

## What changed
- `articles.json` -> `baron-empain-palace`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-16; `sourceLabels` added. The stub's placeholder see items ("look for these features where current access permits") were replaced. Existing nearby, eat, buy, wear, weather, photos and visiting blocks kept.
- `tests/baron-empain-palace-article.test.ts`: 11 tests.
- No atlas entry and no governorate-profile entry exist for this place, so neither file was touched.

## Why this place
The stub had two sentences about a Belgian businessman and a French architect. The house is the strangest building in Cairo and the story behind it is better than the legends attached to it: a tramway magnate who bought desert at a pound a feddan, laid a metro line to make his own suburb sellable, and then built himself a Hindu temple in reinforced concrete, with a European medieval interior. The see side separates what is there to look at from the stories that grew on it.

## Care taken
- **The start date is contested and is left contested.** The ministry and the English reference give 1907 to 1911; the Arabic reference starts in 1906; the English article's own opening line says 1905. The copy gives all three with their sources and says the inauguration year, 1911, is what everyone agrees on.
- **The legends are labelled as legends.** The hidden daughter, the suicide and the haunting are given as widely repeated stories, and the 1990s trespassing is described without repeating the rumours as fact.
- **Both restoration budgets are attributed.** Ahram's more than a hundred million pounds and the ministry newsletter's 175 million including sixteen million from Belgium are both in the copy, with their sources, rather than one figure being picked.
- **The Belgian title is credited correctly.** One presidency page credits the King of France with granting the barony; the Arabic reference and the ministry both say the King of Belgium, and the copy follows them without repeating the slip.
- **No prices and no hours.** The palace is described as ticketed with the roof as a separate ticket, and the reader is told to confirm hours and arrangements because they have changed since the reopening. A test blocks price markers and clock times in the see copy.
- Arabic history lead came in at 374 characters, over the 350 guard.
- Arabic scan clean before merge: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam/ba connectors. A first pass had a lam-tatweel connector in the date range and a duplicated tram reference in the lead, and both were rewritten.

## Checks
build, npm test 976 pass; live canonical fetch and live screenshots.
