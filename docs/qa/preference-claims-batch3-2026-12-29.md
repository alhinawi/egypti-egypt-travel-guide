# Preference claims, batch 3 — seven pages, 2026-12-29

Twenty-three ranking or uniqueness claims across philae, sannur-cave, abydos-egypt, qena, qus, kharga-oasis and farafra-egypt. Each one carried a preference word (largest, biggest, oldest, earliest, only, most important) with one publisher behind it or none, so each was softened, or the comparison dropped where softening would have left a claim nobody can check. Both languages were changed together and the Arabic mirrors every change.

| Page | Item | Claim | Publishers | Outcome |
| --- | --- | --- | --- | --- |
| philae | history 3 | "overtaking Elephantine as the most important sanctuary in the south" | one (English reference, named in the text) | softened to "as a pilgrimage centre of the south" |
| philae | history 4 | "The Ptolemies were not the only builders" | none | reworded to "Other rulers built here too" |
| philae | see 2 | "the oldest known Latin inscriptions in Egypt" | one (English reference) | softened to "among the oldest known Latin inscriptions" |
| philae | see 4 | "the one part of the group that reads as a pavilion" | none | "the part of the group that reads as a pavilion" |
| sannur-cave | history 3 | alabaster "cut since the earliest dynasties" | none for the date clause | softened to "since antiquity" |
| sannur-cave | history 4 | "the largest gour known in the world" | one (the survey) | softened to "one of the largest gours known" |
| sannur-cave | see 4 | quarries "worked from the earliest dynasties" | none | softened to "since antiquity ... abandoned in recent decades" |
| abydos-egypt | history 3 | Shunet el-Zebib "is the largest of the three" | one (Wikipedia; Britannica and abydos.org do not rank it) | comparison dropped, walls described instead |
| abydos-egypt | see 4 | "the largest of the mudbrick enclosures and the easiest to read" | one | rewritten as "the enclosure to read first" |
| abydos-egypt | see 1 | Seti temple "the one building here that is nearly whole" | none | "is nearly whole, and it is the reason most people come" |
| abydos-egypt | see 5 | Kom el-Sultan "the one mound of it you can see" | none | "the mound of it you can see" |
| qena | history 4 | mosque "the biggest building in the town" | none (Awqaf and SIS describe the mosque, not its rank in the town) | rewritten as "the building the town is known for" |
| qena | history 4 | "the qibla iwan on the east as the largest" | one (Awqaf) | "as the largest" dropped |
| qena | see 2 | "the largest facing the qibla on the east side" | one | "the one facing the qibla" |
| qus | history 3 | "the most important posting in the country after the vizierate" | one (Wikipedia) | softened to "one of the most important postings" |
| qus | see 5 | "you will be the only visitor at the mosque" | none, and it is a prediction | hedged to "most likely be the only visitor" |
| kharga-oasis | history 1 | "the biggest oasis in the Libyan Desert" | one (Wikipedia; Britannica does not rank the oases by size) | softened to "one of the largest oases" |
| kharga-oasis | history 4 | Bazaar of Heracleides "the only one of his works to come down to us in full" | one | reworded to "the work of his that has come down to us in full" |
| kharga-oasis | see 1 | Hibis "the one monument in Kharga that is a monument" | none | "the monument Kharga is known for" |
| kharga-oasis | see 1 | "the easiest site to see, which is why it is also the most visited" | none | "the site most visitors see" |
| farafra-egypt | history 1 | the name "the oldest thing about the town that still works" | none | reworded to "the spring behind the name still works" |
| farafra-egypt | see 1 | New Valley "the largest governorate in the country by area" | one (SIS) | softened to "one of the largest governorates ... by area" |
| farafra-egypt | see 1 | "the only settlement of any size" | none | "the main settlement" |

Two-word comparisons left alone because both items are named in the same sentence, the case already accepted for named-item counts: qena history 6 "The clay is the older industry" (clay against cane, both named), and qus see 2 "one of the oldest pulpits in Egypt" (already in the softened "one of the oldest" form).

`node scripts/number-audit.mjs` reports 0 problems on all seven pages: philae 5, sannur-cave 9, abydos-egypt 1, qena 1, qus 1, kharga-oasis 9, farafra-egypt 4.

Pre-existing English/Arabic number mismatches found on these pages while checking parity, not introduced by this patch and not touched here: philae history 6 and see 7, sannur-cave history 1, qena history 4, 5 and see 2, qus history 3, kharga-oasis history 2. The Arabic carries a figure the English does not, or the other way round; each needs its own check against two publishers and is left for a separate pass.
