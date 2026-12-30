# Arabic century names — 2026-12-30

Rule (parent's decision, 30 Dec): a century name is a fixed MSA term even on a page written in Egyptian dialect. Only
the century name is touched; the same colloquial numerals elsewhere (dynasty names, «السنة التامنة», ordinary counting)
stay as they are, because there the dialect is the voice, not a term.

How it was counted, after QA's finding that the first count missed three shapes: per **sentence**. A sentence that
mentions a century at all («القرن», «للقرن», «بالقرن», «القرنين», «قرون») may not carry a dialect ordinal. That catches
the lam before the word («للقرن الحداشر»), the dual («القرنين الستاشر والتاسع عشر») and the omission after the first
mention («آخر القرن الثاني عشر أو أول التلاتاشر», «أغلبها من التمنتاشر»).

| File | Century names before | After |
| --- | --- | --- |
| src/lib/encyclopedia/articles.json | 216 | 0 |
| src/lib/encyclopedia/governorate-profiles.json | 55 | 0 |
| src/lib/cairo-rich-places.json | 1 | 0 |
| **Total** | **272** | **0** |

Dynasty names are the same kind of fixed term, and they are feminine: «الأسرة الثامنة عشرة», «التاسعة عشرة»,
«الثانية عشرة», «الثالثة عشرة», «الثانية والعشرين», «الحادية عشرة», «الثالثة», «الثانية». 57 in `articles.json`, 8 in
`governorate-profiles.json`, 3 in `data.ts`, 1 in `cairo-rich-places.json` — every one read in its context, none
replaced blind. Two mistakes from the first pass are fixed here: «الأسرة الثاني عشر» (hawara) is now «الأسرة الثانية
عشرة», and «بعد سادس عشر قرن» (monastery-of-saint-macarius) was a count of centuries, not a name, and reads «بعد ستة
عشر قرنًا» again.

**Out of scope on purpose — royal names.** 30 spots in the same pass were personal names, not periods: «بطلميوس
الثاني», «رمسيس الثاني», «تحتمس الثالث», «أمنحتب الثاني», «سنفرو» and the like. The MSA ordinal is right for a name, so
they stay as they are; they are recorded here so nobody reads them later as scope creep.

Forms found and fixed: التسعتاشر/التسعاشر (→ التاسع عشر), الحداشر (→ الحادي عشر), الاتناشر (→ الثاني عشر),
التلتاشر/التلاتاشر (→ الثالث عشر), الاربعتاشر/أربعتاشر (→ الرابع عشر), الخمستاشر/خمساشر (→ الخامس عشر), الستاشر
(→ السادس عشر), السبعتاشر (→ السابع عشر), التمنتاشر (→ الثامن عشر), التامن (→ الثامن), التالت (→ الثالث), التاني
(→ الثاني), with their و/ف/ب/ل/لل/بال/ولل prefixes.

«القرن العشرين» was left as it is, all 49 occurrences (45 + 3 + 1): after a preposition the ordinal is genitive, so
«في القرن العشرين» is correct and «العشرون» belongs only in the nominative. It is not in the blacklist.

Every other file that holds Arabic was checked with `grep -rl '[ء-ي]'` across `*.json`, `*.ts`, `*.tsx`, `*.mjs` and
`*.md`: `hotels.json`, `place-photos.json`, `atlas-places.json`, `gallery-photos.json`, `maps.json`, `tours.json`,
`programs.json`, the components and the app routes hold Arabic but never write a century name.

The guard runs on section intros as well as items (that is where both mistakes were), and it only treats an ordinal as
a century name when it comes after the century word: «بعد ستة عشر قرنًا» counts centuries, «آخر القرن التامن» names one.
A negative test pins both directions.

The misspelling «التسعاشر» was not in the repo before this work: it came in with this session's own edit to
hatshepsut history 10, and is fixed there. The guard in `tests/arabic-ordinals.test.ts` runs the same sentence check, so
«للقرن» and the dual can no longer slip past it.
