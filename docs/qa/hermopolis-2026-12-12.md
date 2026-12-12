# Hermopolis build-out, 12 December 2026

Place: Hermopolis (`hermopolis`, el-Ashmunein), Minya Governorate.
Source read: https://en.wikipedia.org/wiki/Hermopolis.

## What changed
- `articles.json` -> `hermopolis`: history (two lead paragraphs, five items) and see (lead, five items), English and Egyptian Arabic; reviewedAt 2026-12-12. Existing wear, nearby, weather and eat blocks kept.
- Hero blurb replaced with the see lead in `atlas-places.json` and `governorate-profiles.json` (`minya` key_places).
- `tests/hermopolis-article.test.ts`: 8 tests.

## Why this place
Big ancient name, two-line page. The silence hides that almost nothing stands: a portico, a basilica and two baboon statues in farmland beside a village. The copy says so plainly and separates the village from the ancient city.

## Care taken
- Column dimensions come from an older description quoted on the page; the copy marks them approximate.
- No prices, no hours; access is "check the current position".
- Lead carries no years; items own the timeline.
- Arabic scan: no Latin, no hyphen ranges, no tatweel (one connector rewritten), no Persian letters.

## Checks
build, typecheck, verify:export (542 pages), npm test 726 pass; local and live screenshots.
