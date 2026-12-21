# Mosque-Madrasa of Sultan Hasan build-out, 2026-12-21

Place: `sultan-hassan-mosque` (مسجد ومدرسة السلطان حسن), Cairo. It had a three-line history with no items and a three-item see section. The place is held in `articles.json` only; it has no entry in `data.ts`, `atlas-places.json` or the governorate profiles, so no blurb needed syncing.

## What changed

- `src/lib/encyclopedia/articles.json`: history rewritten to 8 items, see to 6 items, bilingual, every item carrying its own https source URLs. `sourceLabels` added, `map` set to 30.0319 / 31.2567 (the coordinates on the English page), `reviewedAt` 2026-12-21.
- `tests/sultan-hassan-article.test.ts`: 11 tests.

## Sources

- https://en.wikipedia.org/wiki/Mosque-Madrasa_of_Sultan_Hasan
- https://ar.wikipedia.org/wiki/مسجد_ومدرسة_السلطان_الناصر_حسن

## Care points

1. **The patron's end is stated plainly.** Hasan was killed in 1361 and, per the Arabic reference, strangled and thrown into the sea, so the mausoleum behind the qibla wall never received a body. The copy says the dome stands over an empty tomb rather than implying a burial.
2. **The collapse of 1361 explains the building's shape.** Two more minarets were planned over the portal; one fell during construction and killed about three hundred people, including children in the school below, and the rest were abandoned. The copy ties that to why the mosque has two minarets and not four.
3. **The architect is genuinely unknown.** The Arabic reference records that Herz Pasha argued from the style for a foreigner, probably Byzantine, trained in a Seljuk country, while the builder named in the inscription is the amir Muhammad ibn Biylik al-Muhsini, identified in 1944 by Hasan Abd al-Wahhab. Both are attributed.
4. **The unfinished decoration is part of the visit.** Uncarved outlines and the single arabesque medallion with no twin are described, because they show how the carving was divided between a master and apprentices.
5. **The original doors are elsewhere.** Sultan Mu'ayyad bought them for his own mosque, where they still are, so the entrance is not the one made for it.
6. **It is a working mosque.** A children's Qur'an school and cultural sessions run inside, and the copy says so and asks the reader to dress for a mosque.
7. **No prices, no hours, no money of any kind.** The references carry restoration costs in pounds and construction costs in dinars; none of that is copied, and a test blocks money words as well as price and clock markers.

## Verification

- `npm run build` clean; full suite 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, story and see sections.
- Live check after deploy: both canonical pages, key phrases present.
