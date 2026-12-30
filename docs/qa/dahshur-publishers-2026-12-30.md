# dahshur — second publishers and the break height, 2026-12-30 (second pass)

The page already had `numberAudit` and every figure declared, but a third of the declarations rested on one publisher
with a written reason: 54.5 degrees and the break height on Belmonte and Magli alone, and the Red Pyramid's 220 m and
105 m on ancient-egypt.org plus Wikipedia, which is one family. This pass gives each of those a second independent
publisher, and settles the break height against the sources rather than against the first paper that was read.

## What changed

| Figure | Before | Now |
| --- | --- | --- |
| about 54.5 degrees | Belmonte and Magli only | Belmonte and Magli (54°28') **and the BBC**, which reports the original 54-degree angle: the same face once rounded |
| 220 m base, 105 m height | ancient-egypt.org + Wikipedia | ancient-egypt.org **and Belmonte and Magli's Table 1**, the same pair |
| about 43 degrees | three voices already | reason rewritten to name both measurements (43°22' and 43°40') |
| the break height | about 49 metres, on Belmonte alone | **about 47 to 49 metres**: Belmonte and Magli state 49 m, Monnier and Puchkov (ENiM 9, 2016) measure 47.04 m, and the BBC rounds it to 45 m. Two peer-reviewed measurements that disagree, so the copy publishes the range instead of one paper's number |
| about 79 metres (tunnel) | removed in the first pass | **restored**, on Ahram Online (79 m) and Reuters (79 metres, 86 yards) |

## Judgment on the break height

The first pass dropped the figure because three publishers gave three heights. That was too quick: 49 m and 47.04 m are
both peer-reviewed measurements of the same break, and a range states what the evidence actually says. Monnier and
Puchkov's paper is published over http only, so it is named in the `numberSources` reason rather than listed as a
`source_urls` entry, because every source URL on the site is https.

Every item now also names a publisher outside Wikipedia in `source_urls`: Belmonte and Magli, ancient-egypt.org, the
ministry's site and news page, the BBC, Ahram Online, Reuters and UNESCO.

كميات حروف اتفحصت: 2 — history 5 «two chambers» and see 5 «مقبرة واحدة»; neither is a measurement.

`node scripts/number-audit.mjs dahshur` reports 33 numbers checked, 33 declared, 0 problems. Parity between the two
languages is 0 on this page.
