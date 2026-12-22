# Khan el-Khalili build-out, 2026-12-22

Place: `khan-el-khalili` (خان الخليلي), Historic Cairo. It had two history items and three see items, sourced to the government street-history page over http, a museum-without-frontiers itinerary, Lonely Planet and Cairo Scene.

## What changed

- `src/lib/encyclopedia/articles.json`: history rebuilt as a lead plus 10 items, see rebuilt as 6 items, bilingual, every item carrying both Wikipedia references over https. `sourceLabels` trimmed to the two references actually used, `map` added at 30.0475 / 31.26222, `reviewedAt` 2026-12-22.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead.
- `tests/khan-el-khalili-article.test.ts`: 11 tests.

## Sources

- https://en.wikipedia.org/wiki/Khan_el-Khalili
- https://ar.wikipedia.org/wiki/خان_الخليلي

## Care points

1. **The founding date is given four ways and all are carried**: 1382 / 784 AH in the Arabic reference and the government street-history project, 1382-1389 (Barquq's first reign) in the English one, and al-Maqrizi's 1400 for the naming, quoted in the Arabic one. Nothing is chosen.
2. **The original khan is gone**, rebuilt by Sultan al-Ghuri in 1511 as Khan al-Fisqiya, later Wikala al-Qutn; the Arabic page gives a different cause (al-Khalili killed in Damascus) and both accounts are carried.
3. **The Fatimid layer is stated**: the site was the southern end of the eastern Fatimid palace and the burial place of the caliphs, Turbat al-Za'faran, and the English page's account of the bones being thrown on the rubbish hills is carried as the reference gives it.
4. **El Fishawy's date differs**: 1769 in Arabic, 1773 in English, both given.
5. **The 2005 and 2009 attacks are recorded plainly** with the casualty figures the English reference gives, and the page makes no claim about what happened to visitor numbers afterwards.
6. **The market is not presented as a monument**: the see section is about lanes, gates, workshops and coffeehouses, and the buying and bargaining material stays in the page's separate sections.
7. **The sources were replaced**: the old items cited an http government page, Lonely Planet and Cairo Scene, none of which belongs to the guide's source set; the rebuilt page uses the two Wikipedia references over https only.
8. **No prices, no hours, no money.**

## Verification

- `npm run build` clean; full suite green.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present, no money markers.
