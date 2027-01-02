# Menkaure pyramid — number audit (2027-01-01)

Second publishers used: the Ministry of Tourism and Antiquities page for the Menkaure complex, Britannica's
Pyramids of Giza entry, and PBS NOVA's Menkaure page.

## Kept

| figure | where | publishers |
| --- | --- | --- |
| around 2500 BC, the reign | history 1 | English Wikipedia + PBS (2490 to 2472 BC) |
| about 65 metres, original height | history 2 | reference (65 and 65.5) + ministry page (65) + PBS (65.5) + Britannica (66) |
| about 61 metres today | history 2 | reference (61) + PBS (62) |
| a base of about 105 metres, range 102 to 109 | history 2 | reference (102.2, 104.6, 108.5) + Britannica (109) + PBS (105) |
| 51 degrees of slope | history 2 | reference + PBS |
| more than 800 kilometres from Aswan | history 3 | the ministry page |

## Removed, and what the sentence says now

| removed | where | before → after |
| --- | --- | --- |
| 125 and 200 cubits, 235,183 cubic metres | history 2 | the cubits and the volume go, the metric figures with a second publisher stay |
| sixteen courses, sixteen to eighteen layers, seven remaining, more than 20 metres | history 3, see 1 | the granite casing and its interrupted courses stay, the counts go with a note |
| 1196, eight months, one or two stones a day, twenty metres up | history 4, see 2, lead, see lead | al-Aziz Uthman's attempt stays as a failed demolition, the year and the rate go |
| seven to eight courses, three visible | history 5, see 3 | the stepped core stays, the course counts go |
| 4.2 metres, eleven niches, three slabs, nine pairs, six storerooms | history 7, see 4 | the decorated antechamber, the portcullis and the chevron roof stay, the counts go |
| 1837, 1838, 1212 and 846 BC | history 8, see 4 | the Beatrice, the basalt sarcophagus and the radiocarbon lid stay, the years go with a note |

## Gates

- `node scripts/number-audit.mjs menkaure-pyramid` — 32 numbers checked, 32 declared, 0 problems.
- `node scripts/number-parity.mjs` — 0 items where the two languages carry different numbers.
- `tests/menkaure-pyramid-article.test.ts` — 13 tests, including a negative test for every removed figure and
  a declaration test that pins 65 metres to four publishers.

كميات حروف اتفحصت: 0 — الصفحة مفيهاش كميات مكتوبة بالحروف بوحدات قياس.

`numberAudit` moved to 2027-01-01; `reviewedAt` stays 2026-12-24.
