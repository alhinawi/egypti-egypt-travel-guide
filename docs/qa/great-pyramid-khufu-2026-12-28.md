# Great Pyramid of Khufu — numbers pass, 2026-12-28

The page carried no non-Wikipedia publisher and printed two full dimension sets side by side. This pass gives every numbered item a second publisher and settles each figure under the meaning rule.

## Sources added
- Encyclopaedia Britannica, Great Pyramid of Giza: https://www.britannica.com/place/Great-Pyramid-of-Giza
- Encyclopaedia Britannica, Pyramids of Giza: https://www.britannica.com/topic/Pyramids-of-Giza
- UNESCO World Heritage Centre, Memphis and its Necropolis: https://whc.unesco.org/en/list/86/

## Figures handled
| Figure | Where | First publisher | Second publisher, meaning | Outcome |
| --- | --- | --- | --- | --- |
| 1979 (World Heritage inscription) | history 1 | UNESCO WHC 86 | Britannica, Pyramids of Giza | kept |
| about 230 m (base side) | history 2 | English Wikipedia | Britannica, Great Pyramid (755.75 ft / 230 m) | kept |
| about 146 m (original height) | history 2 | English Wikipedia | UNESCO WHC 86 (146 m) | kept |
| 137 m (height today) | history 2 | Britannica | the English reference gives 138.5 m for the same measurement, a different value | printed at Britannica's figure with a written reason in `numberSources` |
| 2.3 million blocks | history 2 | English Wikipedia | Britannica, Great Pyramid ("roughly 2.3 million stone blocks") | kept |
| 146.6 m, 138.5 m, 230.33 m, 230.4 m, 280 and 440 cubits, 2.6 and 2.5 million m³, six and 5.9 million tonnes, 51°50′40″ | history 2 | English and Arabic Wikipedia | each is one encyclopedia family; Britannica prints different values at lower precision | dropped; the copy states the agreed figures only |
| 1837 (relieving chambers), 2013 (Merer papyri) | history 3, see 3 | English Wikipedia | no second publisher for the dates | dropped, EN and AR; "in the nineteenth century", "at Wadi al-Jarf" |
| 80 tonnes, 40 to 70 tonnes, about 70 m | history 4 | English and Arabic Wikipedia | no second publisher | dropped, EN and AR |
| 21 mm, 3′6″, 230.252 / 230.454 / 230.391 m, 58 mm, 0.05 %, 1880 to 1882, 1925 | history 5 | Arabic and English Wikipedia | Petrie's 1883 survey is the primary record, but its tables are in inches and only readable through OCR, which is exactly the kind of figure a reader cannot check | all dropped, EN and AR; the item describes the precision and names Petrie's survey without printing a figure |
| 820 / 832 (al-Ma'mun) | history 7 | English Wikipedia | no second publisher for the date | dropped, EN and AR; "in the early ninth century" |
| 100,000 labourers, twenty years (Herodotus) | history 8 | English Wikipedia | Britannica, Great Pyramid (Herodotus: 20 years, 100,000 men) | kept |
| 360,000 (Diodorus) | history 8 | English Wikipedia | no second publisher | dropped, EN and AR; "a much larger figure" |
| 203 courses | see 1 | Arabic Wikipedia | no second publisher | dropped, EN and AR |
| 1872 (Waynman Dixon), 3341 to 3094 BC (cedar plank) | see 4 | English Wikipedia | no second publisher for either | dropped, EN and AR; "in the nineteenth century", "well before Khufu's reign" |

`node scripts/number-audit.mjs great-pyramid-khufu` reports 5 numbers checked, 5 declared, 0 problems.

## Test changes in the same patch
- `tests/great-pyramid-khufu-article.test.ts`: the copy-keyword list is rebuilt around the figures that survive (230 metres, 146 metres, 2.3 million blocks) and drops the removed dimension set; `reviewedAt` and `numberAudit` are asserted at `2026-12-28`.

## Fields set
`sources_verified: true`, `reviewedAt: 2026-12-28`, `numberAudit: 2026-12-28`, and `sourceLabels` for the two Britannica pages and UNESCO.
