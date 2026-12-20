# Al-Muizz Street build-out, 2026-12-20

Place: `al-muizz-street` (شارع المعز لدين الله الفاطمي), Cairo. It had a four-line history with no items, a three-item see section and a one-line blurb.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 8 items, see to 6 items, bilingual, every item carrying its own https source URLs. `sourceLabels` added, `map` set to 30.04667 / 31.26, `reviewedAt` 2026-12-20.
- `src/lib/data.ts`: the catalogue blurb now equals the see lead. This place is held in `data.ts` only, not in `atlas-places.json` or the governorate profiles.
- `tests/al-muizz-street-article.test.ts`: 10 tests.

## Sources

- https://en.wikipedia.org/wiki/Muizz_Street
- https://ar.wikipedia.org/wiki/شارع_المعز_لدين_الله

## Care points

1. **The restoration numbers differ between the pages.** The English reference starts the project in 1997 and records 34 monuments restored along the street plus about 67 nearby; the Arabic reference starts it in 1998, frames it as saving 210 monuments damaged in the 1992 earthquake over four phases, and records 33 restored. Both are given, with no verdict.
2. **The walking distances differ too.** The English reference puts the street inside the walls at about one kilometre; the Arabic reference describes the Bab al-Futuh to Bab Zuweila route as about 2.5 km and a longer round through al-Hussein and Sayyida Nafisa as about 8 km. Both are carried and the copy says plainly that neither figure is corrected.
3. **The street is a walk, not a single monument.** The history gives the monument list north to south with dates, and the see section tells the reader which of them already have their own pages in this guide (Bab al-Futuh, Bab Zuweila, al-Aqmar, Bayt al-Suhaymi, Qalawun, Barquq, Khan al-Khalili, al-Azhar, al-Hussein) instead of duplicating them.
4. **The al-Azhar Street cut is the reason the monument list splits in two**, and the copy says so in both the history and the visit.
5. **The living street is kept in view.** The Dhawq mausoleum and the saying about taste never leaving Egypt are given as the Arabic page tells them, with its three versions of who is buried there, alongside the sabil-kuttabs, the hammam and the wikala.
6. **No prices, no hours, no clock times.** The copy says to check the current position on which monuments are open or under restoration.

## Verification

- `npm run build` clean; full suite 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present.
