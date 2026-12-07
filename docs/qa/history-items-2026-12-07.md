# History items: making sourced history blocks visible

Date: 2026-12-07

## What was wrong

`place-article.tsx` rendered only the prose of a place article's `history`
section. Five articles had written, sourced `history.items` blocks that the
component never read, so the text existed in `articles.json` and in tests but
never reached a reader.

Affected: khan-el-khalili, egyptian-museum, giza-pyramids, khayyamiyya,
wikalat-al-ghuri.

## Change

- `Article` type now allows `history?: SourcedText & { items?: ArticleItem[] }`.
- The history section renders the prose, then the items when present, each item
  with its own source links. Section-level source links render only when there
  are no items, so a page never shows the same sources twice.
- New guards: `tests/history-items-visible.test.ts` (items are bilingual,
  sourced, non-trivial in length, and no article carries an empty item list)
  and `tests/history-items-visible.spec.ts` (each of the five places, both
  languages, 390 and 1280).

## Pre-deploy visual check

Rendered from the branch build before any deploy, inspected page by page:
khan-el-khalili, egyptian-museum, giza-pyramids, khayyamiyya and
wikalat-al-ghuri in en and ar at 390 and 1280, plus hatshepsut, which is written
to render without items.

Result: items appear on all five, each with its own sources, no duplicate
section source row, no overflow at 390. Hatshepsut renders prose and a single
section source row, as intended.

## Defects found in the newly visible text

Text that had never rendered had never been read on a page. The check turned up
three, all fixed forward in this PR:

1. `wikalat-al-ghuri`, history item 2 (ar) carried a hyphenated numeric range
   ("1504-1505"), the documented Arabic defect class. Now reads
   "بتستخدم 1504 و1505".
2. `khan-el-khalili`, history item 1 (ar) carried a tatweel connector before a
   digit ("القرن الـ14"). Now reads "القرن الرابع عشر".
3. `khan-el-khalili` and `wikalat-al-ghuri` repeated their own first item in the
   lead prose, word for word in the khan's case. Both leads were rewritten as a
   frame for the items rather than a summary of them, in both languages.

The tatweel pass remains its own queued PR; item 2 above is a single connector
inside a newly visible block, not that sweep.
