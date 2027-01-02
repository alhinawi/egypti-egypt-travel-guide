# Khafre pyramid — number audit (2027-01-01)

Second publishers used: the Ministry of Tourism and Antiquities page for the Khafre complex, Britannica's
Pyramids of Giza entry, and PBS NOVA's Khafre page.

## Kept

| figure | where | publishers |
| --- | --- | --- |
| 2558 to 2532 BC, the reign | history 1 | English Wikipedia + the ministry page |
| 143.5 metres, original height | history 2 | reference + ministry page + Britannica + PBS |
| about 136 metres today | history 2 | reference (136.4) + PBS (446 feet) |
| about 215 metres of base | history 2 | reference (215.25 and 215.5) + Britannica (216) + PBS (704 feet) |
| 53 degrees of slope | history 2 | reference + PBS |

The copy states the disagreement itself: the reference's infobox and its own text give different base and
slope values, and Britannica and PBS give their own, so the sentence names each publisher and rounds.

## Removed, and what the sentence says now

| removed | where | before → after |
| --- | --- | --- |
| 411 and 274 cubits, 2,211,096 cubic metres | history 2 | the cubit and volume figures go, the metric figures with a second publisher stay |
| ten metres higher bedrock | history 1, lead | "bedrock about ten metres higher" → "slightly higher ground", which is what the ministry page says |
| 50 centimetres (apex stones) | history 3 | the stones still shrink towards the apex, the measurement goes |
| 11.54 metres, 12 metres, 30 metres (entrances) | history 5, see 2 | the two entrances and the theories stay, the distances go with a note |
| 14.15 by 5 metres (burial chamber) | history 6, see 3 | the chamber stays, the measurements go with a note |
| 1372, 1646, 1818, 1837, 1853, 1858 | history 7 | Ibn Abd al-Salam, Greaves, Belzoni, Perring and Mariette stay as names without the years |
| 494.6 metres, 19 per cent, 1969, 100 and 400 tonnes, twenty-three statues | history 8, see 4, see 5 | the causeway, the muon survey and the temple stay, the numbers go with a note |

## Gates

- `node scripts/number-audit.mjs khafre-pyramid` — 25 numbers checked, 25 declared, 0 problems.
- `node scripts/number-parity.mjs` — 0 items where the two languages carry different numbers.
- `tests/khafre-pyramid-article.test.ts` — 13 tests, including a negative test for every removed figure.

كميات حروف اتفحصت: 0 — الصفحة مفيهاش كميات مكتوبة بالحروف بوحدات قياس.

`numberAudit` moved to 2027-01-01; `reviewedAt` stays 2026-12-24.
