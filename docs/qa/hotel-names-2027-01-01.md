# Hotel card names: Arabic coverage and one wrong entity

Date: 2027-01-01

## What changed

`src/lib/hotels.json` carried `name_ar: null` for most cards, so the Arabic pages showed English hotel names. Each card now states in `name_ar_status` where its Arabic name came from, or why it has none.

- 129 hotel cards across 56 place keys.
- 100 cards now carry an Arabic name:
  - 92 from the Wikidata label in Arabic, with hidden bidi control characters stripped.
  - 6 from an Arabic listing title (see the caveat below).
  - 2 hand-corrected: the Wikidata label for Philae Hotel reads «فبدق فيلة», an obvious typo for «فندق فيلة». The label is kept, the typo is fixed.
- 29 cards (10 unique hotels) stay in English because neither the hotel's own website nor Wikidata carries an Arabic name.

## Caveat on listing titles

Three names come from an Arabic listing title on a booking or review site, not from the hotel's own site: «فندق دهب بلازا» (Tripadvisor, ar), «منتجع بيراميدز بارك القاهرة» (KAYAK, ar), «سيجال بيتش ريزورت» (Tripadvisor, ar). These are the names Arabic readers search for, but they are not official names, and `name_ar_status` says so on each card.

## Corrected wrong entity: Swiss Inn Resort Hurghada

The card in `hurghada-museum` pointed at `Q18509281`, whose entity is **Hilton Hurghada Resort** - a different hotel, about 100 m away. The card therefore showed the Swiss Inn name over the Hilton's coordinates and the Hilton's Commons photograph.

- Repointed to `Q106202917` (Swiss Inn Resort Hurghada, resort in Hurghada, 27.159167, 33.826944, official site swissinn.net).
- Arabic name from that entity's label: «منتجع سويس إن الغردقة».
- The photograph was dropped: the only file on disk (`/photos/hotels/Q18509281.webp`) depicts the Hilton, and `Q106202917` has no Commons image. The card renders the honest no-photo variant instead of another hotel's picture.

## Hotels that stay in English, and why

Neither the hotel's own site nor Wikidata carries an Arabic name:

1. Ali Baba Hotel (Dahab) - alibabahotel.net is English only.
2. Blue Beach Club (Dahab) - bluebeachclub.com is English only.
3. Coral Coast Hotel (Dahab) - coralcoasthotel.com is English only.
4. Arabella Azur Resort (Hurghada) - Azur Hospitality site is English only.
5. Sunny Days Palma De Mirette Resort & Spa (Hurghada) - sunnydaysegypt.com is English only.
6. New Memnon Hotel (Luxor) - newmemnon.com is English only.
7. Nour El Gourna (Luxor) - no official site found, no Arabic label.
8. The Mango Guest House (Aswan) - themangoguesthouse.com is English only.
9. Eskaleh Nubian Ecolodge (Abu Simbel) - eskaleh.net is English only.

A made-up Arabic name is worse than a correct English one, so these stay English until a real Arabic source appears.

## Gate

`tests/hotel-arabic-names.test.ts`: no Arabic hotel name may carry a hidden bidi mark; every card must say where its Arabic name came from or why it has none; every English-only card must say why. Negative test: injecting a U+200F into «مينا هاوس» fails the first check (verified), restoring it passes.
