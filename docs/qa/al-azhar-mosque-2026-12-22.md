# Al-Azhar Mosque build-out, 2026-12-22

Place: `al-azhar-mosque` (الجامع الأزهر), Historic Cairo. It had a two-sentence history with zero items and three see items, all sourced to one Cairo Governorate page.

## What changed

- `src/lib/encyclopedia/articles.json`: history rebuilt as a lead plus 10 items, see rebuilt as 6 items, bilingual, every item carrying both Wikipedia references. `sourceLabels` added, `map` added at 30.045709 / 31.262683, `reviewedAt` 2026-12-22.
- `src/lib/cairo-rich-places.json`: the catalogue blurb now equals the see lead.
- `tests/al-azhar-mosque-article.test.ts`: 11 tests.

## Sources

- https://en.wikipedia.org/wiki/Al-Azhar_Mosque
- https://ar.wikipedia.org/wiki/الجامع_الأزهر

## Care points

1. **The scholar count contradicts itself on one page**: 35 scholars in 989 in the English introduction, 45 hired the year before in the English body, and thirty-five men in the Arabic page. All three are carried.
2. **The name is a theory on both pages**: the Fatima al-Zahra derivation is stated as unconfirmed in any Arabic source, and the al-Qusur al-Zahira derivation is carried beside it.
3. **The minaret count differs**: five in the English infobox, four in the Arabic one, so the see section names the three visible from the courtyard rather than claiming a total.
4. **The Fatimid dates are carried as given**: work from 4 April 970 (Jumada al-Awwal 359 AH) to completion in 972, with the first Friday prayer on 22 June 972 in Ramadan 361 AH.
5. **Saladin's century is stated plainly**, including the banned khutba, the stripped silver band and the hundred years before Baibars restored it on 16 January 1266.
6. **The French chapter is recorded**, with the 21 October 1798 revolt from the mosque, the bombardment from the Citadel, the desecration, and the closure after Kleber's assassination until August 1801.
7. **The mosque is framed as a working institution**: prayer and classes set the visit, and the see section says so instead of promising a monument.
8. **No prices, no hours, no money**: the Ayyubid dirhem figures and every ticket or visiting claim are excluded.

## Verification

- `npm run build` clean; full suite green.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present, no money markers.
