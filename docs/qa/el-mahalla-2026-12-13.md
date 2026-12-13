# El Mahalla El Kubra build-out, 13 December 2026

Place: El Mahalla El Kubra (`el-mahalla-el-kubra`), Gharbia Governorate.

Sources read:
- https://en.wikipedia.org/wiki/El_Mahalla_El_Kubra
- https://en.wikipedia.org/wiki/Misr_Spinning_and_Weaving_Company
- https://www.egypttoday.com/Article/6/20815/Tanta-and-Mahalla-cities-of-trade-industry-and-agriculture
- https://beta.sis.gov.eg/en/egypt/political-system/executive-authority/gharbia-governorate/

## What changed
- `articles.json` -> `el-mahalla-el-kubra`: history (lead + six items) and see (lead + five items), English and Egyptian Arabic; reviewedAt 2026-12-13. Existing wear, nearby and weather blocks kept.
- Hero blurb replaced with the see lead in `atlas-places.json` and `governorate-profiles.json` (`gharbia` key_places).
- `tests/el-mahalla-article.test.ts`: 10 tests.

## Why this place
Two lines in the article, and underneath it the strongest industrial story in Egypt: a Delta market town turned into the country's largest factory by Bank Misr, then the place where Egyptian labour politics were invented, from the 1938 eight-hour strike to the 2008 riots and the 2012 declaration of autonomy. The see section is honest that there is no monument and no tour: the city is the sight.

## Care taken
- The city's size is given two ways (largest in the Delta, or second largest). Both are printed with what the two pages agree on.
- The 1320 capital claim on the reference page is marked uncited there, and the copy says so.
- No prices, no hours; access and the mill are "check the current position", and the mill is described as a working factory with no tours.
- The absence of any marker for the labour history is stated as what the sources show, not as a fact about the town's intentions.
- Lead carries no years and no period names; items own the timeline.
- Arabic scan: no Latin, no Arabic-Indic digits, no hyphen ranges, no tatweel, no Persian letters, no lam/bā connectors.

## Checks
build, typecheck, verify:export, npm test 756 pass; local and live screenshots.
