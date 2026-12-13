# Lake Burullus build-out, 14 December 2026

Place: Lake Burullus (`lake-burullus`), Kafr el-Sheikh Governorate.

Sources read:
- https://en.wikipedia.org/wiki/Lake_Burullus
- https://rsis.ramsar.org/ris/408 (Ramsar Sites Information Service, site 408)
- https://sis.gov.eg/Story/180185/Kafr-El-Sheikh-Governorate?lang=en-us (State Information Service)
- https://www.keybiodiversityareas.org/en/site/factsheet/6192 (KBA factsheet)
- https://www.medconsortium.org/en/pilot-sites/lake-burullus/ (Mediterranean Biodiversity Consortium)
- https://www.almasryalyoum.com/news/details/3208928 (Almasry Alyoum, 8 July 2024: protected area, 28 islands, development phases)
- https://www.elwatannews.com/news/details/3253705 (El Watan: fesikh in Kafr el-Sheikh)

## What changed
- `articles.json` -> `lake-burullus`: history (lead + six items) and see (lead + six items), English and Egyptian Arabic; reviewedAt 2026-12-14. Existing wear, nearby, weather, eat and eat_note blocks kept as they were.
- Hero blurb replaced with the see lead in `atlas-places.json` and `governorate-profiles.json` (`kafr-el-sheikh` key_places).
- `tests/lake-burullus-article.test.ts`: 9 tests.

## Why this place
The stub said only that it was a coastal lagoon with wetland habitats. The lake is the second-largest coastal lagoon in Egypt, a working fishery that the governorate says produces about half the country's fish, and one of the least disturbed wetlands left in the Delta, with a bird count worth a winter trip. It also has a real history layer: a frontier port in the early Islamic period, a Greek name taken from the town behind it, and a naval action in 1956 that the governorate still keeps as its national day.

## Care taken
- Island count is contested between sources: the Egyptian press gives 28 islands and names al-Shakhlouba as the visitor island; the reference page and the KBA factsheet give about 50 islands and islets under one square kilometre in total. Both figures printed, attributed, no verdict.
- The two protection labels are dated separately (international listing late eighties, national protected area late nineties) and both are given, so the article does not imply one body did both.
- The 1956 action is printed as the governorate's own account ("by its own account"), not as settled naval history, and the ship is called a warship rather than a destroyer.
- The governorate's fish-production share is attributed to the governorate's own figures.
- The development programme is described by what it did to the water (inlet, channels, hish removal), not by its budget or by who ordered it.
- No prices, no hours, no boat fees; access is "arranged locally" and "check the current position".
- Lead carries no years and does not restate the items; items own the timeline.
- Arabic scan: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam/ba connectors.
- One test assertion was corrected deliberately: it looked for the word "Ramsar" in the history copy, and the copy says "international listing" and "wetlands in trouble" instead, because the jargon is not useful to a reader. The test now checks the words the copy actually uses; the copy was not bent to the test.

## Checks
build, typecheck, npm test 795 pass; live canonical fetch and live screenshots.
