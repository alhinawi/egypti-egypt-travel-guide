# Hatshepsut mortuary temple article: enrichment pass, 7 December 2026

Place: `hatshepsut` (Luxor). Before this pass the article was 201 characters of history and 56 characters of see, with no items.

## What changed

- `history` now runs in four paragraphs, English and Egyptian Arabic: the building and its unsettled architect, the reliefs and what they were arguing, the erasure and reuse of the temple, and the excavation and restoration that produced what a visitor walks through.
- `see` keeps its one-sentence lead and gains three named items: the lowest terrace and the causeway, the middle terrace with the Punt and divine birth reliefs, and the upper terrace with its Osiride statues and the view back to Karnak.
- Each see item carries its own `source_urls`. `reviewedAt` set to 2026-12-07.

## Sources

- https://en.wikipedia.org/wiki/Mortuary_temple_of_Hatshepsut (plan, terraces, statues, reliefs, defacement and excavation sequence)
- https://en.wikipedia.org/wiki/Deir_el-Bahari (site context, Coptic monastery, graffito date)
- https://www.britannica.com/topic/Dayr-al-Bahri (Deir el-Bahari summary)
- https://whc.unesco.org/en/list/87/ (World Heritage listing for the Theban necropolis)

## Deliberately not claimed

- No opening hours, ticket prices, entry route or guided-tour claims. The article describes the building, not the current visitor arrangements, and none of those were verified against an official source for this pass.
- The architect is presented as unsettled (Senenmut, Hapuseneb, or the queen's own involvement), not as a settled fact.
- The reason for the Thutmose III proscription is presented as argued, with the personal-grudge explanation marked as the least likely.
- No photography-rights statement was added; the existing `photos` block is unchanged.

## Arabic pass

Composed directly in Egyptian Arabic, then checked against the six documented defect classes in `docs/qa/arabic-five-classes-2026-12-07.md`:

- No Latin characters, no tatweel, no hyphenated number ranges; every numeric range is written with "بين ... و" or "من ... لسنة".
- No institutional calques (`بغرضه`, `في إطار`, `بشكل متعمد`).
- Hedges kept: "مهندسه مش محسوم" and "أقل الاحتمالات" mirror the English "not settled" and "least likely", so the Arabic does not claim more than the source.
- The English "26 columns" and "5.2 metres" keep English digits, and the first attempt at "بتفتح بـ26 عمود" was rewritten to "فيها 26 عمود" because the tatweel connector was a tatweel occurrence in new copy.

## Verification

- `npm run build` then `node --import tsx --test tests/hatshepsut-temple-article.test.ts`.
- Playwright `tests/hatshepsut-temple-article.spec.ts` at 390 and 1280 in both languages: history text length, three named see items, each with a source link, no horizontal overflow.
- Canonical pages inspected at https://egypti.pages.dev/en/places/hatshepsut/ and https://egypti.pages.dev/ar/places/hatshepsut/ after deploy.
