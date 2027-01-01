# Catacombs of Kom el-Shoqafa: number audit

Date: 2027-01-01
Page: `catacombs-of-kom-el-shoqafa` · `numberAudit` set to 2027-01-01 · `reviewedAt` unchanged at 2026-12-21 (no editorial re-review, numbers only).

Every figure on the page traced to a publisher. Wikipedia EN + AR count as one publisher; the page's own in-text attributions to "the Arabic reference" / "the English reference" are both that one publisher.

## Publishers read in full

- **Alexandria Portal**, the governorate's official English page for the site: second century AD; excavations started **1892**; the catacombs were not found until **1900**, when a donkey drawing a cart fell into a pit; three stories cut in the rock; eight pillars on the parapet; five stone heads from the shaft bottom; three rock-cut sarcophagi; more than **300** loculi in two rows.
- **Ministry of Tourism and Antiquities** (Arabic page): second century AD; private tomb of a wealthy Roman family; later a public cemetery; in use to the end of the fourth century; three rock-cut floors; vaulted burial chamber.
- **ScholarsMine, 3-D stability analysis of the central rotunda** (peer-reviewed): the rotunda is **9 m** in width, **12 m** below the ground surface, with **six** supporting rock piers.
- **IntechOpen, seismic response analysis** (peer-reviewed): the rotunda with its **six** supporting rock piers excavated in sandy oolitic limestone.
- **npj Heritage Science** papers on Alexandria: climate and groundwater context, no dimensions for this monument.

## Figures kept

| Figure | Publishers |
|---|---|
| 1892 (digging started) | Alexandria Portal + Wikipedia |
| 1900 (discovery) | Alexandria Portal + Wikipedia |
| 2nd century AD, 1st century, 4th century | Alexandria Portal + MOTA + Wikipedia |
| five heads | Alexandria Portal ("five stone heads") + Wikipedia |
| six columns / six-pillared shaft | two peer-reviewed papers + Wikipedia |
| about 8.5 by 9 m triclinium | Wikipedia, written as an approximation with the reference named in the sentence |
| about 8.5 m rotunda well | same |
| about 6 m across, about 10 m deep, about 1.20 m steps | same |

The three-levels-against-four-floors disagreement stays as it was: both readings are carried with no verdict, and Alexandria Portal (three stories) and MOTA (three floors) agree with the English side.

## Figures removed

كميات حروف اتفحصت: 7 — 91 inches · 28 September 1900 · 12 metres (shaft depth) · five rows of stones · two metres (couch width) · 15 steps · 215 CE.

Each rested on Wikipedia alone. The 12 metres in the rotunda paper describes how far the rotunda sits below the ground surface, not the depth of the access shaft, so it could not stand in as a second publisher. 215 CE for the horses of Caracalla appeared only on travel sites, not on a publisher strong enough to carry a year, so the hall keeps its name and the horses and loses the date. Both languages were repaired sentence by sentence, not just stripped of digits.

## What the reader now sees

The sources a number rests on are rendered under the paragraphs, from `sources` / `source_urls` / `sourceLabels`. Order: the official and peer-reviewed publishers first, Wikipedia last.

- history: وزارة السياحة والآثار · Centre d'Études Alexandrines · CNN عربي · English Wikipedia · Arabic Wikipedia
- see: the rotunda stability paper (ScholarsMine) · the seismic paper (IntechOpen) · وزارة السياحة والآثار · English Wikipedia · Arabic Wikipedia

The Alexandria Portal (governorate) stays in `numberSources` only: its site serves http and has no https address, and this project only shows https sources. It is therefore not counted as the visible support for any figure.

## The discovery date is now shown as a dispute

The Centre d'Études Alexandrines' catalogue page for its own guide credits Giuseppe Botti with the discovery in **1892**. The same centre's guide text (Empereur, 1996) opens on **28 September 1900**, with the ground on the Hill of Potsherds opening and a donkey disappearing into the crevasse, and CNN عربي carries the 1900 donkey account. The page now says the date is disputed and gives both readings with their sources, instead of picking one.

## Gate

`tests/catacombs-kom-el-shoqafa-article.test.ts` now asserts that none of the seven removed figures survives in either language, that the kept figures are still there, and that `numberAudit` moved while `reviewedAt` did not. Negative test: putting "91 inches" back into `see[3]` fails the gate (verified), restoring it passes 12/12.
