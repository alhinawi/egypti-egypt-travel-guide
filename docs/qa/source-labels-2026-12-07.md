# Readable source labels on the governorate pages

Date: 2026-12-07
Files: `src/lib/source-labels.ts`, `src/components/place-article.tsx`, plus five Arabic corrections in `new-valley`.

## The problem

`SourceLinks` fell back to `new URL(url).hostname`, so every governorate page showed its sources as bare domains. Across the 27 governorate profiles that is 799 rendered source links over 228 distinct URLs showing only 22 distinct labels, and 143 of the 228 are `en.wikipedia.org`, so the majority of the sources on every page were indistinguishable from each other on screen.

## What changed

- New `src/lib/source-labels.ts` with `sourceLabel(url)`. For Wikipedia it reads the article title from the URL path (`/wiki/New_Valley_Governorate` becomes `New Valley Governorate · Wikipedia`), skipping namespace paths such as `File:`. For publishers whose name the domain states, it uses the publisher name: `sis.gov.eg` and `beta.sis.gov.eg` and `www.sis.gov.eg` all become State Information Service, `gate.`, `english.` and `agri.ahram.org.eg` all become Al-Ahram, and `nodc.noaa.gov` becomes NOAA NODC. Everything else keeps the bare hostname.
- `SourceLinks` now calls it as the fallback, so the place articles that pass an explicit label map are unaffected and the governorate pages, climate tables and place key summaries all pick up readable labels in one change.
- The three publisher pairs are collapsed: sis to one label, ahram to one label, noaa to one label.

No title is ever guessed. An unrecognised path returns the hostname, because a wrong label is worse than a bare domain. The only labels derived from a path are Wikipedia article titles, which are the path, and the only other labels are publisher names the domain itself states.

## Five Arabic corrections in New Valley, in the same change

The Arabic layer for Hibis was reviewed line by line and five defects were found. They are fixed here rather than waiting for the wider sweep, because they are live:

1. `القدس` for the sanctuary read as Jerusalem. Now `قدس الأقداس`, in both places in that layer.
2. `معبد دير الحجر الرملي الروماني` carried the English word order and buried the place name. The sentence now leads with the location and names the site as a name: `فيه معبد دير الحجر: معبد رملي روماني ...`.
3. `الأسرة الستة وعشرين` was missing its waw. Now `الأسرة الستة والعشرين`.
4. `البنا الوحيد` reads as a typo. Now `البناء الوحيد`.
5. `ممر مصفوف بأبو الهول` used مصفوف, which means arranged, for lined. Now `ممر مصطف بأبو الهول على الجانبين`.

A grep for the same words elsewhere in the shipped layers found `القدس` in three more places, all of which are Jerusalem in the North Sinai text about Baldwin I, except one in Qalyubia to check in the wider sweep, and `البنا` once in Ismailia. The wider sweep of English word order, literal technical terms and numbers without their waw is still owed and is scheduled after Matrouh.

## Verification

- `npm run build`
- `npm test` (unit suite including `tests/source-labels.test.ts`, which also asserts that every source URL in every governorate profile gets a non-empty label that is not a URL)
- `npx playwright test tests/governorate-source-labels.spec.ts` at 390 and 1280, both languages
- Canonical pages inspected at 390 and 1280 in both languages after deploy
