# Red Pyramid — numbers pass, 2026-12-28

The page carried three measurements from one publisher (105 m high, a 220 m base, a 43-degree slope) and a ranking.

## Sources checked
- Encyclopaedia Britannica, Dahshur: https://www.britannica.com/place/Dahshur — names the Red Pyramid and dates the 4th dynasty, no dimensions.
- Ministry of Tourism and Antiquities, Dahshur: https://egymonuments.gov.eg/en/archaeological-sites/dahshur/ — describes the Red Pyramid and the Middle Kingdom pyramids, no dimensions.
- Ministry of Tourism and Antiquities, the Red Pyramid record: https://egymonuments.gov.eg/en/monuments/the-red-pyramid/ — short page, no dimensions.
Britannica's dedicated Red Pyramid entry returns 404.

## Figures handled
| Figure | Where | First publisher | Second publisher | Outcome |
| --- | --- | --- | --- | --- |
| 105 m high | see 1 | English Wikipedia | none of the three checked sources carries a height | removed, EN and AR |
| 220 m base | see 1 | English Wikipedia | none carries a base length | removed, EN and AR |
| 43-degree slope | see 1, see 3 | English Wikipedia | Britannica's Dahshur entry gives no angle for the Red Pyramid | removed as a figure; see 3 keeps "the same shallow angle as the upper part of the Bent Pyramid" |
| about a kilometre north | see 3 | English Wikipedia | no second publisher | removed; "just north of it" |
| ranking: largest at Dahshur, third largest in Egypt outside Giza | see 1 | English Wikipedia | no second publisher states the ranking | softened to a description: "one of the largest pyramids at Dahshur and among the biggest in Egypt outside Giza" |

`node scripts/number-audit.mjs red-pyramid` reports 0 numbers checked, 0 problems.

What the page still gives a visitor, without figures: that it is one of the largest pyramids at Dahshur, that its slope is as shallow as the upper part of the Bent Pyramid, that the entrance leads to interior chambers whose opening depends on the day, and that it stands just north of the Bent Pyramid.

## Test changes in the same patch
- `tests/saqqara-pyramids-article.test.ts`: the Red Pyramid keyword list drops `105`, `220` and `43-degree`, checks the softened ranking wording, and fails if any of the removed figures returns.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, with `sourceLabels` for the Britannica Dahshur page and the ministry's Dahshur record.
