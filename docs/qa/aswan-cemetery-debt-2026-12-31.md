# aswan-cemetery — word-form debt cleared, 2026-12-31

The Aswan cemetery carried 5 of the spelled-out unit quantities in `scripts/number-words-debt.json`: the strip's width
and length, and the area of the mashhad's square.

All five were single-publisher figures — Archnet for the strip, the Arabic reference for the mashhad's square — and the
sentences now describe the shape instead of measuring it:

- history 1: «a strip about half a kilometre wide running nearly two kilometres along the road» → «a long strip running
  along the road», and the Arabic with it.
- history 5: «a square of about twelve square metres» → «a square room», and the Arabic with it.

The five entries are deleted from the debt file and its ceiling moves down in the same patch.

`node scripts/number-audit.mjs aswan-cemetery` reports 2 numbers checked, 2 declared, 0 problems. Parity is 0.
