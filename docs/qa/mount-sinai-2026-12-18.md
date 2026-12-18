# Mount Sinai build-out, 2026-12-18

Place: `mount-sinai` (جبل موسى), South Sinai. Jabal Musa, the mountain above Saint Catherine's Monastery.

Before this pass the article had a two-line history and a 45-character see line, with no items. Both were replaced: history lead and 6 items, see lead and 6 items, English and Egyptian Arabic.

## Sources fetched and used

| Source | What it gave |
| --- | --- |
| https://en.wikipedia.org/wiki/Mount_Sinai | the 2,285 metre height and Mount Catherine at 2,629, the ring complex of alkaline granites, the Jewish, Christian and Islamic accounts including Tur Sina, Tur Sinin, al-Tur and al-Jabal and Wadi Tuwa, the summit chapel built in 1934 on a sixteenth-century church and Moses' cave, the two routes with Siket El Bashait and the 3,750 steps of penitence, the guide requirement, the midnight ascents, the camp below the summit and the café stalls, the monastery immediately north |
| https://ar.wikipedia.org/wiki/جبل_موسى_(مصر) | the four names and the Sinai/Horeb argument with Calvin and Ibn Ezra, the disputed location and the Christian tradition placing Horeb beside the monastery, the etymology suggestions, the small mosque on the summit, the snow in winter, the 2,287 metre infobox figure |
| https://whc.unesco.org/en/list/954/ | the Saint Catherine Area listing, which records the monastery at the foot of Mount Horeb, the mountain known to Muslims as Jebel Musa, and the area sacred to three religions |
| https://egymonuments.gov.eg/en/archaeological-sites/saint-catherine-s-monastery/ | the monastery built by Justinian's order between 548 and 565 for monks living in Sinai since the fourth century, and the saint's body found on the neighbouring mountain in the ninth century |

The ministry's monastery page also carries opening hours and a day off. None of it is in the copy, and the test blocks price and clock-time markers.

## Structure

- History: the names and the argument over them; the identification as tradition; the three faiths; the summit buildings; the rock and the two heights; the monastery at the foot.
- See: the two routes; the time of day and what is on the trail; the summit as a built place; the view; the weather; starting and finishing at the monastery.

## Care points

- The identification is kept as a religious tradition, as the old stub had it, and both references are quoted for the dispute rather than a verdict being issued.
- The etymology (Horeb as glow or heat, Sinai possibly from a moon god) is labelled as suggestion, which is what the Arabic reference presents it as.
- The height conflict is given both ways: 2,285 metres in the English reference and in the Arabic reference's text, 2,287 metres in the Arabic infobox. Mount Catherine's 2,629 metres comes from the English reference.
- The guide requirement is stated as the English reference states it, with the explicit warning that such arrangements change and should be checked locally; the copy does not present it as current rule.
- No prices anywhere: the trail stalls and the camp below the summit are described without costs, and the page says outright that it gives no prices because they change.
- The monastery is treated as the trailhead here and its own detail is kept short, because the guide has a separate article for it; the two are described as different places with different histories that cannot be separated in practice.
- The weather item rests on the Arabic reference's snow note and the English reference's note on the lack of year-round rain, not on general knowledge.

## Files and tests

- `src/lib/encyclopedia/articles.json`: history and see rebuilt, `sourceLabels` for the four URLs, `map` point added from the English reference coordinates, `reviewedAt` 2026-12-18.
- `src/lib/encyclopedia/governorate-profiles.json`: `south-sinai` → `mount-sinai` summary set to the see lead in both languages.
- `src/lib/atlas-places.json`: untouched; no entry exists for this place and the test asserts that.
- `tests/mount-sinai-article.test.ts`: 14 assertions, including the tradition framing, the etymology as suggestion, the three faiths, the routes and the no-prices rule, the two heights, the weather sourcing, the blurb equality and the Arabic scans.

Build and tests: `npm run build` clean, `npm test` 1124 pass, 0 fail.
