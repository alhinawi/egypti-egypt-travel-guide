# serapeum-saqqara — number audit, 2026-12-30

The page had no `numberAudit`. Five figures stood on Britannica and Wikipedia, and three of them were a single
publisher's.

Publishers kept: the **ministry** (the tomb's use from Amenhotep III to the Ptolemaic period, no year), **Britannica**
(1400 BC, Ramses II, Mariette in 1851, 64 bulls) and **Wikipedia** (at least sixty bulls, 1,400 years).

## Kept

| Figure | Where | Publishers |
| --- | --- | --- |
| 1851 (Mariette enters the chambers) | see 3 | Britannica records the year and the English reference dates his work to 1851 |

## Dropped

| Figure | Item | Publisher found | Second checked | Why it failed |
| --- | --- | --- | --- | --- |
| as early as 1400 BC | see 1 | Britannica | the ministry dates the use from Amenhotep III instead | one publisher for the year and the ministry gives a different anchor; the sentence now names the ministry's span and drops the figure |
| 64 bulls | see 3 | Britannica | Wikipedia counts at least sixty | the two counts disagree and the disagreement survives rounding; the copy keeps «about sixty» as the working figure with no digit |
| about 1,400 years | see 3 | Wikipedia | Britannica gives no span | one publisher; the sentence no longer states the span |

كميات حروف اتفحصت: 1 — «about sixty» / «حوالي ستين», the working figure the item keeps in words because the two publishers
disagree on the count.

`node scripts/number-audit.mjs serapeum-saqqara` reports 1 number checked, 1 declared, 0 problems. Parity is 0.
