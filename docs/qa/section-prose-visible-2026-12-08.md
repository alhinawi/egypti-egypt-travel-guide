# Section prose that was written and never rendered

Date: 2026-12-08

## What was wrong

Two place-article sections dropped their own lead paragraph whenever the
section also carried items:

- `see`: the body was `a.see[lang] && (items.length ? items : prose + sources)`,
  so once a section had items the prose never rendered. 52 articles.
- `nearby`: the body was `items.length ? items : null`, so the prose never
  rendered at all, with or without items. 49 articles carry nearby prose.

That is 101 place pages where a written, sourced lead paragraph existed in the
data and appeared on no page, in either language. It is the same failure as the
history items in PR #407, in the other direction.

## Change

`see` and `nearby` now render the same way `history` does: prose first, then the
items when there are any, with section-level source links only when there are
no items. No duplicate source row.

## Guard

`tests/section-prose-visible.test.ts` reads the built pages under `out/` and
checks, for every article in both languages, that the section prose in the data
is in the served HTML and that the first item of that section is still there.
It also re-checks history. Proven both ways: it fails on the previous template
(2 of 3 subtests fail) and passes on this one.

## Pre-deploy visual check

Rendered from the branch build and inspected before any deploy: hatshepsut and
saqqara (`see`), khan-el-khalili and qaitbay (`nearby`), luxor-temple (nearby
with section sources and no items), each in en at 1280 and ar at 390. The prose
sits above the items, item sources stay under their own item, and no page shows
the section sources twice. Nothing overflows at 390.

## Note on the existing pages

The text was already written and reviewed; this change only makes it visible.
No copy was rewritten in this PR.
