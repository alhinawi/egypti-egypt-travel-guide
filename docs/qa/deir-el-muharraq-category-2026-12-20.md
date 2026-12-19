# Deir el-Muharraq category fix, 2026-12-20

## What was wrong

The Deir el-Muharraq place page carried two chips that misdescribe it:

- the atlas category `city`, which renders as **City & markets / تمشية وأسواق**;
- the place-index vibe `city`, which renders as **City life / حياة المدينة**.

A working Coptic monastery was being filed as a market walk. The parent asked for a religious category and for both wrong chips to go.

## What changed

- `src/lib/data.ts`: `Category` gains `religious`; `categoryNames.religious` = `{en:'Religious sites', ar:'مواقع دينية'}`.
- `src/lib/atlas-places.json`: `deir-el-muharraq.category` `city` -> `religious`.
- `src/lib/encyclopedia/place-index.json`: `deir-el-muharraq.vibes` `["city"]` -> `["historic"]`.
- `tests/religious-category.test.ts`: 4 tests. They pin the new category's labels in both languages, the monastery's filing in both catalogues and its vibe, a guard that no place of worship is filed under `city`, and that the new category is not empty and every place in it has a photo.

## The other religious places, checked

20 places in the catalogue are places of worship or religious complexes: al-Azhar, al-Hussein, Muhammad Ali, Sultan Hassan, al-Rifa'i, Amr ibn al-As (Cairo and Damietta), Ahmad al-Badawi, Ibn Tulun, al-Aqmar, Sultan Barquq, the Hanging Church, Abu Serga, Ben Ezra, Saint Catherine's, the White and Red monasteries, Saint Macarius, and Deir el-Muharraq.

Only Deir el-Muharraq carried the wrong chips. All the others are already `culture` with the `historic` vibe, which is right for a monument-mosque and is not the market-and-walk label. They are left as they are. Moving them into `religious` is a taxonomy decision with wide filter and photo-collection effects, and it is the parent's call, not this pass's.

## Filters and pages

`atlasCategories` and `/categories/[id]` are both generated from `categoryNames`, so the new category appears in the atlas category choices and gets its own browse page without further wiring. Full test suite green, and the new category page was opened live and photographed as part of the visual pass.

## Consequence to watch

`religious` currently holds one place. That is truthful, but the atlas category choice card and the browse page will look thin until more places move in. The two options, for the parent: widen `religious` to the monasteries and churches above, or fold Deir el-Muharraq back into `culture` and accept that the only wrong part was the vibe.
