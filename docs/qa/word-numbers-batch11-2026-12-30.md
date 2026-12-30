# Word-form numbers, batch 11 — 2026-12-30

Six numbers written as words that the audit's digit scan could not see. Each was settled by class: a measurement or a count needs two publishers or the claim comes out, an estimate may stand on one publisher if the copy says it is approximate and the source is named, and a phrase that is not a claim at all goes on the exemption list with a reason.

| Page | Item | Phrase | Class | Outcome |
| --- | --- | --- | --- | --- |
| egyptian-museum | history 9 | "about three thousand years old" (the stolen bracelet) | estimate, with "about" and the reference named | kept, declared in numberSources with a written reason |
| egyptian-museum | see 1 | "what two thousand years did to them" (the papyri) | a span presented as fact, one publisher | became "what the centuries did to them" in both languages |
| giza-pyramids | history 7 | "in the last thirty years" (how the scholarship changed) | not a claim about the site | kept, on the exemption list via the item's `singleSource` with the reason written out |
| suez | history 3 | "counted twenty ships a year" (Niebuhr) | count, one publisher | the number came out: "counted the ships sailing from here to Jeddah in a year" |
| qena | history 4 | "sixty years before the saint's death" (the Awqaf dating) | the item reports a disagreement between two official accounts | the number came out and the disagreement stays: "well before the saint's death", with the two accounts still given |
| tuna-el-gebel | see 5 | "twenty coffins including five carved limestone anthropoid sarcophagi" (the 2020 mission) | count, one press report | became "a group of coffins including carved limestone anthropoid sarcophagi" in both languages |

`node scripts/number-audit.mjs` reports 0 problems on all five pages: egyptian-museum 3, giza-pyramids 13, suez 9, qena 1, tuna-el-gebel 4. `node scripts/single-source-exemptions.mjs` regenerated `docs/qa/single-source-exemptions.md` with the new row. The qena test was updated in the same patch.
