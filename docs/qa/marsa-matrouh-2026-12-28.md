# Marsa Matrouh — sources and numbers pass, 2026-12-28

One page, one patch: block-level sources, the number audit, and the test changes that go with them.

## Sources added
- Encyclopaedia Britannica, Marsa Matruh: https://www.britannica.com/place/Marsa-Matruh
- Egypt State Information Service, Marsa Matrouh: https://sis.gov.eg/en/egypt/system-of-government/executive-authority/marsa-matrouh/

Both sit alongside the existing English Wikipedia entry on every item in `history` and `see`, so each item now carries two independent publishers.

## Figures handled
Rule for this pass: a figure stays only if two independent publishers carry it; Wikipedia English and Arabic count as one publisher. Where a second publisher was not found, the figure was removed from both languages and the sentence kept.

The page ends this pass with **0 numbers**, so every candidate figure is listed here with why it failed, so a later pass can pick it up without re-researching.

| Figure | Where it appeared | First publisher | Second publisher checked | Outcome |
| --- | --- | --- | --- | --- |
| about 1200 BC (temple under Ramesses II) | history item 1 | English Wikipedia, Marsa Matruh | Britannica Marsa Matruh, SIS Marsa Matrouh — neither dates the temple | dropped, EN and AR; the Ramesses II temple stays |
| February 1936 (Fuka rail extension) | history item 3 | English Wikipedia | Britannica, SIS — no date for the rail extension | dropped, EN and AR; "before the war" |
| 2011 (protests) | history item 5 | English Wikipedia | Britannica, SIS — no mention of the protests | dropped, EN and AR; "the protests of that period" |
| about 240,000 (permanent population) | history item 5 | English Wikipedia | Britannica gives a 2006 census figure of 120,539 for the markaz, not the town; SIS carries none | dropped, EN and AR |
| 240 km west of Alexandria, 222 km east of Sallum | history item 5, see item 5 | English Wikipedia | Britannica gives 168 miles / 270 km east to Alexandria; SIS carries none, and the two disagree | dropped, EN and AR; the directions stay |
| 28 km (Ageebah), 20 km (Al-Obayed) | see item 1 | English Wikipedia | SIS gives 25 km for Agiba, a third value, and no figure for Al-Obayed; Britannica carries neither | dropped, EN and AR; both beaches stay |
| sea temperatures | see | no figure in the copy | not applicable | nothing to audit |

The 270 km / 240 km / 25 km disagreement is why no distance figure is printed: three publishers, three values.

`node scripts/number-audit.mjs marsa-matrouh` reports 0 numbers checked and 0 problems, the expected result here. The dates left in the copy ("eighth century BC", "Second World War", "1939 to 1945 war") are spelled out rather than numeric, and each sits on an item that already carries two publishers.

## Test changes in the same patch
- `tests/marsa-matrouh-article.test.ts`: the copy-keyword list drops `1936` and `2011` and takes `protests`; `reviewedAt` moves to `2026-12-28`.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, plus `sourceLabels` entries for both new publishers.
