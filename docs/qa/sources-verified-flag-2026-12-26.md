# `sources_verified` flag and its guard, 26 December 2026

## Why

The per-page article tests assert `source_urls.length >= 2`, and Arabic plus English Wikipedia pass that while being one encyclopedia. Every page that was declared finished on that basis can carry a numbered claim on a single site, and the live Khan el-Khalili page did: a 21-dead figure that the BBC's own reporting contradicts.

## What this adds

- `sources_verified: true` on an article in `src/lib/encyclopedia/articles.json` is an opt-in claim that the page meets the sourcing rule.
- `tests/sources-verified.test.ts` enforces the rule on opted-in pages only: every history or see item, and every lead paragraph, that contains a digit needs two independent hosts, with `*.wikipedia.org` counting once; the same for eat, wear, buy and nearby items. A verified page must also be bilingual with a `reviewedAt` date.
- Pages without the flag are untouched, so the guard does not collide with work in flight and the list grows page by page.

## State

No page carries the flag yet. Qalawun and Khan el-Khalili are closer but not there: Qalawun's item 1 still gives the English reference's month counts, and item 3 its 1776 and 1817 dates; Khan el-Khalili's item 6, item 9 and see item 3 are still one site. Those get finished, then flagged.

## Checks

The guard was written against the current data: with no page flagged it passes by construction. It has not been run in this sandbox (no node_modules); CI runs it on the PR.
