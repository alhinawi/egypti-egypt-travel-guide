# Grand Egyptian Museum — number audit (2027-01-01)

147 figures came off this page. Twenty-four are left, and every one of them is declared in `numberSources`.

The page had one publisher behind everything: every history and see item was sourced to English and Arabic Wikipedia, which count as one publisher. The second publishers found were the BBC's opening report, the Egyptian Gazette's opening report, and the museum's own story page.

## Kept, and why

| figure | publishers |
| --- | --- |
| 1 November 2025 | BBC opening report + English reference |
| 5,398 (Tutankhamun pieces) | Egyptian Gazette + English reference |
| 500,000 square metres (site) | BBC + English reference |
| 100,000 artefacts (collection) | BBC + English reference |
| 1992 (project launched) | gem.eg museum story + English reference |
| 10,000 square metres (Grand Hall) | Egyptian Gazette + English reference |
| 11 metres (colossus) | Egyptian Gazette + English reference |
| 4,600 years (Khufu boats) | Egyptian Gazette + English reference |

## Removed, and why

- **Conflicts that survive rounding:** 117 feddans against 117 acres for the same site; 5 million visitors a year against the BBC's 8 million forecast; the English page's own 7,500 against 7,000 square metres for the same two Tutankhamun halls; 200 against 300 metres for the conservation tunnel; the English and Arabic building areas.
- **One publisher only:** the 2 km distance to the pyramids, 167,000 / 81,000 / 100,000 / 45,000 / 20,000 square metres, the 110 kg gold coffin, 83 tons for the colossus, the 2006 and 2018 moves, the 6,000 square metre staircase and its 50 metres, the 2006 and 2010 conservation centre and its 19 laboratories and six storage rooms, the 5,000 square metre children's museum, the August 2021 and August 2024 dates, 4,000 visitors a day, 1.5 million in ten months, 18,000 on the first day, and the whole postponement chain from 2020 to the June 2025 delay.

## Rewritten sentences

Both languages were rewritten, not patched: the history lead, h1 (position and size), h2 (origins), h3 (the opening), h4 (the Tutankhamun halls), h5 (the hall-size disagreement), h6 (the building), h7 (the conservation centre), h8 (boats and crowds), and see 3 and see 5. Each rewrite keeps the substance and drops the figure, and the next sentence was read for pronouns that pointed at a removed number.

## Checks

- `node scripts/number-audit.mjs grand-egyptian-museum` — 24 numbers checked, 24 declared, 0 problems.
- Parity — zero differences between English and Arabic.
- Page tests updated: the phased-opening test, the hall-size test, the tunnel test and the area test now assert the disagreement is reported without a figure, and a new test keeps every dropped figure out of both languages.

كميات حروف اتفحصت: 0 — no spelled-out unit quantity on this page.
