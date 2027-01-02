# Great Sphinx — number audit (2027-01-01)

Second publishers used: Encyclopaedia Britannica's entry on the Great Sphinx and the Ministry of Tourism
and Antiquities page for the monument.

## Kept

| figure | where | publishers |
| --- | --- | --- |
| 73 metres long, 20 metres high | history 1, both leads | English Wikipedia + Britannica (240 feet, 66 feet) |
| around 2500 BC | history 3 | English Wikipedia + Britannica + the ministry page, all placing the carving in Khafre's reign |

## Removed, and what the sentence says now

Every other figure on this page came from one reference, and the copy keeps the name or the event and drops
the year or the measurement:

| removed | where | before → after |
| --- | --- | --- |
| 19 metres across the haunches | history 1 | dropped; the two dimensions two publishers carry stay |
| 2600 BC | history 3 | "between 2600 and 2500 BC" → "around 2500 BC", the conventional date, said as conventional |
| 1886, 1949, 2004 | history 3, history 4 | Maspero, Selim Hassan, Borchardt, Budge and Dobrev stay as names without the years of their arguments |
| 1400 BC, 1925 | history 5, see 2 | "around 1400 BC Thutmose IV dug out the front paws" → the digging out stays; the re-excavation stays without its year |
| 1365, 1378, 1384, 1737 | history 6, see 3 | the claims stay as claims; the years attached to al-Maqrizi, Ibn Qadi Shuhba and Norden's drawings go |
| 12 metres (Roman stairway), 166 AD (stela) | history 7 | "a stairway more than twelve metres wide … a stela of 166 AD" → "a broad stairway … a stela recording repair of the retaining walls in the Roman period" |
| 1565-66, 1837, 27 feet, 1926, 1931, 1931-32, 1978, 1853 | history 7, history 8, see 5 | the holes, the tunnels and the repairs stay; the dates and the depths go, with a sentence saying they are the page's own |

## Gates

- `node scripts/number-audit.mjs great-sphinx` — 9 numbers checked, 9 declared, 0 problems.
- `node scripts/number-parity.mjs` — 0 items where the two languages carry different numbers.
- `tests/great-sphinx-article.test.ts` — 13 tests, including a negative test for every removed figure and a
  test that pins the 73 metre, 20 metre and 2500 BC declarations to their publishers.

كميات حروف اتفحصت: 2 («twelve metres» / «اتناشر متر» في history 7 — اتشالوا لأن ناشر واحد بس كان بيديهم،
فما بقاش فيه كمية مكتوبة بالحروف على الصفحة).

`numberAudit` moved to 2027-01-01; `reviewedAt` unchanged.
