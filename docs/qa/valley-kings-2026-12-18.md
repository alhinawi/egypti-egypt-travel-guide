# Valley of the Kings build-out, 2026-12-18

Place: `valley-kings` (وادي الملوك), Luxor. The New Kingdom royal necropolis on the west bank.

Before this pass the article had a two-line history and a 72-character see line, with no items. Both were replaced: history lead and 7 items, see lead and 6 items, English and Egyptian Arabic.

## Sources fetched and used

| Source | What it gave |
| --- | --- |
| https://egymonuments.gov.eg/en/archaeological-sites/valley-of-the-kings | the New Kingdom date range, the east and west valleys, the reasoning behind the west bank and the pyramid-shaped peak, Hathor as Mistress of the West, Thutmose I as the first confirmed royal burial, the names of the tombs and the pit-only unfinished ones, the "over sixty tombs" figure |
| https://egymonuments.gov.eg/ar/archaeological-sites/valley-of-the-kings | the same page in Arabic, including Ineni's line in Arabic, used for the Arabic source label and wording checks |
| https://en.wikipedia.org/wiki/Valley_of_the_Kings | the two valleys and the Valley of the Monkeys, 65 tombs and chambers against at least 63 in its own history section, KV54 and KV5's 120 chambers, the official ancient name Ta-sekhet-ma'at, al-Qurn and ta dehent, the Medjay, Ineni's inscription, the 1539 to 1075 BC range, the geology and the shale, Setnakhte, Amenmesse and Twosret, Ramesses II's bent axis, the robbing in antiquity, Tutankhamun in 1922 and the visitor centre |
| https://ar.wikipedia.org/wiki/وادي_الملوك | the 63 figure, the discovery of KV63 in 2006 and the two entrances in 2008, the curse stories around the Tutankhamun find, the same geology in Arabic, the coordinates used for the map point |
| https://whc.unesco.org/en/list/87/ | the 1979 inscription of Ancient Thebes with its Necropolis, which is how the valley is listed |

The ministry page also carries opening hours and ticket prices. None of it is in the copy, and the test blocks price and clock-time markers.

## Structure

- History: the peak and the choice of site; the first royal burial and Ineni; the ancient name of the place; who is actually buried there and how many tombs; the tombs and their decoration; the rock and the plans it forced; Tutankhamun, the curse stories and the UNESCO listing.
- See: the two valleys; the peak as a choice; the walls as a script; the emptiness; the walls as engineering; the find against the story about the find.

## Care points

- The tomb count is a live contradiction and is given as such: the English reference's summary says 65 tombs and chambers while its own history section says at least 63, the Arabic reference says 63, and the ministry says over sixty with an additional twenty unfinished pits. The copy gives the 65 and the 63 with the sentence that each is given as it stands.
- The curse material is labelled as a story about the excavation rather than a finding of it, in both the history item and the see item.
- Thutmose I is given as the first confirmed royal burial, with the English reference's own doubts about the identification of his tomb and about Amenhotep I kept.
- The geology is not decoration: Setnakhte's accidental break into Amenmesse's tomb and Ramesses II's return to a bent axis are given as the examples the English reference uses.
- No prices, no hours, and no claim about which tombs are open on a given day. The schedule of openings was in my briefing as a possible line, but nothing fetched establishes it, so it is not in the copy.
- One id mismatch handled: the article is filed as `valley-kings` while the governorate profile files the same place as `valley-of-the-kings`. The blurb was written to the profile entry under the longer id, and the test asserts that specific id so the mismatch cannot drift silently.
- No atlas-places entry exists for this place, and the test asserts that absence.

## Files and tests

- `src/lib/encyclopedia/articles.json`: history and see rebuilt, `sourceLabels` for all five URLs, `map` point added from the Arabic reference coordinates, `reviewedAt` 2026-12-18.
- `src/lib/encyclopedia/governorate-profiles.json`: `luxor` → `valley-of-the-kings` summary set to the see lead in both languages.
- `tests/valley-kings-article.test.ts`: 13 assertions, including the two tomb counts, the peak and the Medjay, the shale and the bent axis, the curse as a story, the blurb equality under the longer id, the no-prices rule and the Arabic scans.
- The stub's claims (New Kingdom burials, painted funerary texts, the 1922 discovery) are now carried by dates, names and figures instead of asserted.

Build and tests: `npm run build` clean, `npm test` 1110 pass, 0 fail.
