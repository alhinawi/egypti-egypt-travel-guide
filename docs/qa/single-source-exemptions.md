# Single-source exemptions

Items whose claim rests on one publisher, with the reason written on the item itself in the `singleSource`
field. The rule stays two independent publishers per item; an exemption keeps the sourced fact on the page
instead of dropping it, and it has to say why no second publisher was found. `tests/sources-verified.test.ts`
fails an exemption without a reason and fails when this list and the articles disagree, so nothing here is
hidden. Regenerate with `node scripts/single-source-exemptions.mjs`.

| Page | Item | Why one publisher |
| --- | --- | --- |
| karnak | history item 8 | No second publisher found for the travel history: Britannica's Karnak entry and the ministry page cover the monument and its excavation but not the 1589 Venetian description, the 1668 attestation of the name or Paul Lucas's 1704 drawing, and the digital Karnak project does not cover them either. |
