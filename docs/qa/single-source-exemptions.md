# Single-source exemptions

Items whose claim rests on one publisher, with the reason written on the item itself in the `singleSource`
field. The rule stays two independent publishers per item; an exemption keeps the sourced fact on the page
instead of dropping it, and it has to say why no second publisher was found. `tests/sources-verified.test.ts`
fails an exemption without a reason and fails when this list and the articles disagree, so nothing here is
hidden. Regenerate with `node scripts/single-source-exemptions.mjs`.

| Page | Item | Why one publisher |
| --- | --- | --- |
| dendera-temple-complex | history item 4 | The light-bulb reading and the lotus-and-snake counter-reading are discussed only by the English reference and its Arabic counterpart; the ministry pages, the French institute's Dendera record and the Louvre catalogue do not treat the crypt reliefs, so the item keeps the fact with one publisher and names the gap here. |
| edfu | history item 6 | The 2021 roof restoration and the Wurzburg mission that uncovered the painted scenes are reported by the ministry's own news page; no independent report of that work was found, so the fact stays with one publisher rather than being dropped. |
| edfu | see item 5 | The laboratory chamber and the recipes on its walls are described by the English reference only; the ministry page and the encyclopedia do not cover the chamber, so the fact stays with one publisher rather than being dropped. |
| giza-pyramids | history item 6 | the phrase 'in the last thirty years' says how scholarship has changed, not a measurement or a count; it is a period reference, so no figure is claimed for it |
| hatshepsut | history item 4 | The published study of the Polish conservation work gives the three terrace elevations but not the overall length, width and height; the 273.5 by 105 by 24.5 metres and the 37-metre causeway in front of the temple appear only on the English reference, so the item keeps those measurements with one publisher and says so here instead of dropping them. |
| karnak | history item 8 | No second publisher found for the travel history: Britannica's Karnak entry and the ministry page cover the monument and its excavation but not the 1589 Venetian description, the 1668 attestation of the name or Paul Lucas's 1704 drawing, and the digital Karnak project does not cover them either. |
