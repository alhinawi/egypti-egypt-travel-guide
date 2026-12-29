# Preference claims, batch 1 — 2026-12-28

A preference word (largest, first, earliest, oldest, only, second largest) is a claim about the world just like a figure, and the number audit does not catch it. This batch handles the five the merger flagged, plus the corrected small-page batch.

Test applied to each, in order: two independent publishers stating the same ranking → keep it; one publisher, even when named in the text → soften to a description; no publisher → remove the claim.

| Page, item | Claim | Publishers | Outcome |
| --- | --- | --- | --- |
| lake-manzala, see 4 | "Wikipedia calls it the largest of Egypt's northern deltaic lakes" | one, and naming the source is not a second publisher | softened: "one of the largest of Egypt's northern deltaic lakes" |
| bab-al-nasr, history 3 | "the earliest of their kind in this setting" | none cited | ranking removed: "a distinctive form in this setting" |
| al-muizz-street, see 1 | "al-Hakim's mosque, the second largest in Cairo after Ibn Tulun" | one | softened: "one of the largest in Cairo" |
| cairo-citadel, see 4 | "Bab al-Mudarraj is the only surviving original gate" | one | softened to the fabric: "Bab al-Mudarraj preserves the original Ayyubid bent entrance" |
| cairo-citadel, history 3 | "Of the original gates only Bab al-Mudarraj survives" | one | softened: "Of the original gates, Bab al-Mudarraj still stands" |
| cairo-citadel, history 4 | "al-Kamil was the first ruler to actually move into the southern enclosure" | one | ranking removed: "al-Kamil moved the court into the southern enclosure" |

The red-pyramid ranking ("largest at Dahshur, third largest in Egypt outside Giza") was softened in its own patch, which is still pending.

## Small-page batch in the same patch
friday-market, dahab-mountains, memphis-mit-rahina, lake-manzala and bab-al-nasr: sources_verified, numberAudit and reviewedAt set; 90 km kept (SIS + Egyptian tourism guide) and 87 removed; the two Memphis foundation years removed and 1979 kept; the Manzala photo and statement dates removed; 1087 and 480 AH kept, 969 removed.

## Test changes
- `tests/dahab-mountains-article.test.ts`, `tests/bab-al-nasr-article.test.ts`, `tests/serapeum-memphis-article.test.ts`, `tests/manzala-visit-context.test.ts`, `tests/friday-market-article.test.ts`: keyword lists and `reviewedAt`/`numberAudit` assertions updated.
