# Religious sites becomes an additive category, 2026-12-20

Parent decision: `religious` is an additional category, not a replacement. Every mosque, church, monastery and synagogue in the catalogue carries `religious` alongside the `culture` category it already had, and nothing leaves `culture`. Deir el-Muharraq stays in `religious` and gains `culture` back.

## Model

`Place` gains an optional `categories?: Category[]` for additional categories; `inCategory(place, category)` is the single predicate and matches the primary category or any additional one. Every category filter now goes through it: the atlas filter, the category photo scopes, the destination finder, the encyclopedia browse and the governorate coverage.

Categories are no longer a partition. The four tests that asserted an exact partition (atlas category choices, atlas scopes, category photo scopes, destination finder, governorate coverage) now assert coverage instead: every place sits in at least one category, each category's membership equals its filter, and each place's own governorate categories include it.

## Who carries religious now (19)

al-Azhar, al-Hussein, Muhammad Ali, Sultan Hassan, al-Rifa'i, Amr ibn al-As (Cairo), Amr ibn al-As (Damietta), Ahmad al-Badawi, Ibn Tulun, al-Aqmar, Sultan Barquq, the Hanging Church, Abu Serga, Ben Ezra, Saint Catherine's, the White Monastery, the Red Monastery, Saint Macarius, and Deir el-Muharraq.

Deir el-Muharraq: primary `religious`, additional `culture`. All the others: primary `culture`, additional `religious`.

## Left out, decided in the report rather than guessed

- Hatshepsut at Deir al-Bahari: a mortuary temple, and its Arabic name carries the word دير. Not a place of worship; left in `culture` only.
- Popular shrines and mausoleums that are venerated rather than used for congregational worship are not in the catalogue as their own entries, so nothing to decide yet.

## Checks

- `npm run build` clean; 1302 tests pass, 0 fail.
- Visual pass: the religious category page in both languages, the atlas category grid, and Deir el-Muharraq's own page.
- Every re-filed place still appears under `culture` in its old filters, which the additive test pins.
