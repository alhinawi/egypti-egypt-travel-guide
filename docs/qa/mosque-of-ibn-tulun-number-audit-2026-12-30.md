# mosque-of-ibn-tulun — number audit, 2026-12-30

The page had no `numberAudit` and its only sources were the English and Arabic Wikipedia pages, one publisher family between them. A dedicated round found more publishers before anything was cut:

- **Ministry of Tourism and Antiquities** (egymonuments): construction began 263 AH / 876 AD, finished 265 AH / 879 AD.
- **Archnet** (`archnet.org/sites/1522`): 868 as governor, the 905 destruction, Lajin's minaret of 1296.
- **Discover Islamic Art, Museum With No Frontiers**: 26,318 sq m, 128 pierced-stucco windows, the 92 m courtyard, Lajin 1296/1297.
- **Asharq Al-Awsat, 28 August 2004** ("اكتمال أعمال ترميم جامع أحمد بن طولون"): the 2004 completion, the 1992 earthquake, and 265 AH.

## Kept, with two families

| Figure | Item | Publishers |
| --- | --- | --- |
| 263 AH, 265 AH, 876, 879 | history 2 | ministry + Wikipedia (265 also Asharq Al-Awsat) |
| 868 | history 2 | Archnet + Wikipedia |
| 905 | history 5 | Archnet + Wikipedia |
| 1296 | history 6, see 2, see 6 | Archnet + Discover Islamic Art + Wikipedia |
| 1992, 2004 | history 8 | Asharq Al-Awsat + Wikipedia |
| 26,318 sq m | see 1 | Discover Islamic Art + Wikipedia |
| 128 windows | see 2 | Discover Islamic Art + Wikipedia |

## Dropped, with what was checked

| Figure | Item | First publisher | Second checked | Why it failed |
| --- | --- | --- | --- | --- |
| 877 (the AD form of 263 AH) | history 2 | Arabic Wikipedia | ministry page | the ministry pairs 263 AH with 876 AD, not 877 |
| "the 10th-century writer al-Balawi" | history 4 | Wikipedia | Archnet, ministry | not dated by either; the copy now says "the medieval writer al-Balawi" |
| 10,000 dinars | history 4 | Arabic Wikipedia | Archnet, ministry | absent; the reward story stays, the amount goes |
| 1131, 1077, 1263 | history 5 | Arabic Wikipedia | Archnet, ministry, Asharq Al-Awsat | absent; the repairs and the grain store stay without years |
| 1846, 1847, 1880, 1927 | history 7 | Wikipedia | Archnet, ministry, Asharq Al-Awsat | absent after a dedicated restoration round; the Clot Bey asylum, the Comite closure and the rebuilt ceiling stay in words |
| 2002 start and 2.5 million dollars | history 8 | Wikipedia | Asharq Al-Awsat, Archnet | the newspaper reports the 2004 completion and gives neither the start year nor the cost |
| 1890, 1918, 1978 | history 8 | Arabic Wikipedia | Archnet, ministry, Asharq Al-Awsat | absent; the campaign and the later resumption stay in words |
| 814 Qur'ans | see 3 | Arabic Wikipedia | Archnet, ministry, Asharq Al-Awsat, isidore.science note on the endowed library (abstract only) | no second publisher for the number; the copy says al-Hakim sent Qur'ans to the mosque |
| "nearly 2 kilometres" and "a fifteenth of the book" | see 3 | Wikipedia | Discover Islamic Art, Archnet | absent; the frieze stays described without a length or a fraction, and the sentence no longer refers to a length it does not give |
| 1094 | see 5 | Wikipedia | Discover Islamic Art, ministry | absent; the al-Afdal Shahinshah niche stays without the year |
| 1462, 1482, "16th and 17th-century" | see 6 | Wikipedia | Discover Islamic Art, Archnet | absent; the sabil-kuttab attribution and the Gayer-Anderson houses stay in words |
| "six and a half feddans" | see 1 | Arabic Wikipedia | Discover Islamic Art, ministry | a written-out quantity with one publisher; 26,318 sq m is already declared in the same sentence, so the feddan figure added nothing. The sentence now reads "26,318 square metres, which makes it one of the largest mosques in Egypt", with no reference to a second figure it no longer gives |

The restoration block was searched before cutting: ministry page, Archnet's full record, the 2004 Asharq Al-Awsat report, and an Arabic archive search. That round is what kept 1992 and 2004.

## Tooling

`scripts/number-words.mjs` now also catches a written-out quantity that ends in "and a half" (English) and the feddan nouns in both languages (`feddans?`, `فدان|أفدنة`). The change is report-level for ordinary prose and gate-level only for magnitude words, as before. Checked after the change: every audited page still passes the word gate (0 problems); the pages the new pattern surfaces (luxor-museum, tanta, ahmad-al-badawi-mosque, monastery-of-saint-macarius-the-great, shubra-el-kheima, ezbet-el-borg) are pages without an audit yet, and they will carry the same requirement when their audit pass comes.

`node scripts/number-audit.mjs mosque-of-ibn-tulun` reports 13 numbers checked, 13 declared, 0 problems. The page test was updated in the same patch: it now asserts the area and asserts that the feddan figure is gone.
