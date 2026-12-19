# Deir el-Muharraq build-out, 2026-12-20

Place: `deir-el-muharraq` (دير المحرق), Asyut governorate. The atlas entry and the Asyut key place existed with a one-line blurb; this pass builds the full article.

## What changed

- `src/lib/encyclopedia/articles.json`: `deir-el-muharraq` history rewritten to 6 items, see to 6 items, bilingual, every item carrying its own https source URLs. `map` set to 27.3845 / 30.7795 (English Wikipedia coordinate, the same point the Asyut profile already uses). `reviewedAt` 2026-12-20.
- `src/lib/atlas-places.json`: `description` now equals the see lead.
- `src/lib/encyclopedia/governorate-profiles.json`: `asyut.key_places[deir-el-muharraq].summary` now equals the see lead.
- `tests/deir-el-muharraq-article.test.ts`: 12 tests.
- The old history lead carried an editorial note-to-self inside the reader copy ("should be understood as a faith tradition"). It is gone: the copy now states that the stay is a tradition of the church, in the voice of the page, and a test blocks the note-to-self phrasing from coming back.

## Sources

- https://en.wikipedia.org/wiki/Deir_el-Muharraq
- https://ar.wikipedia.org/wiki/دير_المحرق

## Source independence

The Arabic Wikipedia page is a translation of the English one: same reference list, same sentences, same figures. They are not two independent witnesses, so this article stages no contradiction between them. Thesis: where a fact appears in both, it is one source in two languages, and the QA note says so instead of presenting agreement as corroboration.

## Care points

1. **The Holy Family stay.** Carried as a tradition of the church, attributed, never as history and never debunked. The 747 altar stone and the cave are given as the physical facts underneath the tradition.
2. **The veneration claim.** The references note that many Copts venerate the church as one of the first Christian churches in Egypt, with the English page marking the claim citation-needed, and that a Marian visionary event was claimed in the early 2000s. Neither claim is in the article as a fact; the page says people venerate the church and leaves the claim with the people who make it.
3. **The 2013 arson.** Given with its date, the 15 homes destroyed, the others damaged, and the manuscript fate unknown as of the references. No editorialising, no blame beyond what the reference says (rioters set fire to the monastery).
4. **Access.** No hours, no prices, no ticket figures. The see section tells the visitor to check the current position on visiting, and treats the library as something to ask about rather than count on.
5. **A working monastery.** The page says plainly that about 100 monks live there and that the visit happens inside their working day, with modest dress and low voices.

## Verification

- `npm run build`: clean.
- `npx tsx --test tests/*.test.ts`: 1297 pass, 0 fail.
- Visual pass: 1280 and 390 widths, EN and AR, three scroll positions each.
- Live check after deploy: both canonical pages, key phrases present, no `http://` source links.
