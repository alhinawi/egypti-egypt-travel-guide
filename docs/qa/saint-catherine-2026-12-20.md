# Saint Catherine's Monastery build-out, 2026-12-20

Place: `saint-catherine-s-monastery` (دير سانت كاترين), South Sinai. It was a stub with a one-line blurb and no items.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 9 items, see to 6 items, bilingual, every item carrying its own https source URLs. `map` set to 28.55556 / 33.97611. `reviewedAt` 2026-12-20.
- `src/lib/encyclopedia/governorate-profiles.json`: the South Sinai key-place summary now equals the see lead.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/saint-catherine-article.test.ts`: 13 tests.
- The place keeps `culture` and carries `religious`, per the additive model.

## Sources

- https://en.wikipedia.org/wiki/Saint_Catherine%27s_Monastery
- https://ar.wikipedia.org/wiki/دير_سانت_كاترين

## Care points the parent asked for

1. **Religious traditions stay traditions.** The burning bush, the bramble, the Well of Moses and Zipporah, the finding of Catherine's body, the relics and the dream: all carried as what the references say, in the page's own words, never as history. The copy says plainly that it is carrying traditions.
2. **No security advice of our own.** The only security fact in the article is the one the reference records: the April 2017 attack at a checkpoint near the monastery, with its casualty figures. There is no warning, no advice, no invented assessment; a test blocks the words that would smuggle one in.
3. **The 2025 court case.** The Ismailia Court of Appeal ruling of May 2025 between the South Sinai governorate and the Church of Sinai, the usufruct finding, the public-domain and antiquity classification, the governorate's request for clarification and the fact that the case is still running: all attributed, none resolved. The Great Transfiguration Project and the October 2025 enthronement of Symeon VI are in the same item.
4. **The Codex is not here.** The page says the Codex Sinaiticus left in the nineteenth century and is in the British Library, so a visitor is not sent looking for it in the monastery.
5. **The Catherine dates are left as the reference has them.** The Arabic page puts her birth in 194 and, on the same page, has her relics surface about three centuries after her death and the monastery take her name in the eleventh century. Both are in the copy with no verdict, per the house rule.
6. **The Bedouin link is thin in the sources.** Neither reference names the Jebaliya. The Arabic page records only that some Bedouin from the area help run the monastery, and that is all the copy says. Naming the tribe would have been invention.
7. **No prices, no hours.** The Arabic page carries visiting times; none of it is in the copy. The see section says to check the current position on visiting.

## Verification

- `npm run build` clean; full suite 1352 tests, 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present, no `http://` source links.
