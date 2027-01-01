# Rhoda Island Nilometer — number audit (2027-01-01)

Seven figures survive, all in `history` items 2, 3 and 5. Every one is declared in that item's `numberSources`.

## Publishers

- Ministry of Tourism and Antiquities, Rawda Island Nilometer page: the standing building ordered by al-Mutawakkil in 247 AH / 861 AD, the oldest post-conquest building surviving in its original form.
- Discover Islamic Art (Museum With No Frontiers): the octagonal marble pillar, and Ibn Khallikan's note that al-Mutawakkil's name and the year 247 / 861 were engraved in the well's inscription.
- UNESCO tentative-list entry for the Rawda nilometer: the new well completed in 715 under Sulayman.
- English Wikipedia, *Roda Island* and *Nilometer*: the first nilometer of 715, the 861 rebuilding, and the cubit grades.
- islam.museum, nilometer entry: al-Masudi's grades, sixteen cubits for the full tax, seventeen the perfect flood, eighteen a quarter of Egypt.

## Decisions

- **715** stays: the Roda Island reference dates the first nilometer to 715 and the UNESCO entry says the well was completed in 715. Two publishers.
- **247 and 861** stay: the ministry, Discover Islamic Art and the English reference all carry the pair.
- **16, 17, 18** stay: the English reference gives the scale and islam.museum carries the same grades from al-Masudi. Two publishers.
- **14 (cubits) removed.** Only the English reference gives the fourteen-cubit grade; the second publisher's scale begins at sixteen. The sentence now runs sixteen, seventeen, eighteen, which both sources support.
- **24,000 dirhams removed.** The cost is Maqrizi's, quoted by the English reference alone; no second publisher carries it.
- **1201 and 1202 removed.** The two dry years come from the English reference alone.
- **Nineteen cubits removed from see 1.** The ministry gives 19 cubits for the pillar, Discover Islamic Art gives 16 cubits (10.50 m) and the UNESCO entry gives 18 cubits. The disagreement survives rounding, so the pillar is described without a length.

## Checks

- `node scripts/number-audit.mjs rhoda-nilometer` — 7 numbers checked, 7 declared, 0 problems.
- Parity — zero differences between English and Arabic; the cubit grades are written as figures in both languages so the two texts match.
- Two new tests: one gates the removed figures, one gates the kept declarations and their publishers. Both fail when the old text returns.

كميات حروف اتفحصت: 0 — no spelled-out unit quantity on this page.
