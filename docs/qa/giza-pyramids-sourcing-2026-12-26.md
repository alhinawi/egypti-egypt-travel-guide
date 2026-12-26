# Giza pyramids: page-level sourcing pass, 26 December 2026

Five independent sites for the page in one pass, then each numbered item mapped to what covers it: the Ministry of Tourism and Antiquities (Giza Plateau and The Great Pyramid), Britannica (Pyramids of Giza), UNESCO (the Memphis and its Necropolis property and the 1994 committee decision), and AERA (the Lost City of the Pyramid Builders). Where no source carried a figure, the figure came out and the sentence stayed.

## Added

- History lead: the Fourth Dynasty dates are now the ministry's (c. 2613-2494 BC) rather than "about 2600 and 2500", and the distance from the Nile is gone: no source in the set gives it.
- Item 0: the 1979 inscription year, the 16,000 hectares and the two distances came out. The item still says the plateau is the northernmost part of the Memphis property, which UNESCO's own title supports, and adds UNESCO as a source.
- Item 3: Britannica's 147, 143 and 66 metres and the ministry's 146.5 metres for the Great Pyramid are now printed beside the figures the Wikipedia pages give, so the item's own point (the sources disagree) is carried by four publishers instead of one.
- Item 6: AERA added. The 2013 date of the Wadi el-Jarf find and the 2520-2472 BC range for the workers' town came out; AERA dates the town to the Fourth Dynasty and records that it has been excavating since 1988, which replaces the range.
- Item 7: Britannica added for the Herodotus figures (20 years, 100,000 men). The 400,000 and the modern 20,000-30,000 ranges are still the English reference's alone; they are printed as that reference's figures, inside an item whose point is that they disagree.
- Item 8: Britannica added for Hetepheres. The cemetery codes G 7000 and G 4000 are the English reference's labels.
- Item 9: rewritten around UNESCO's own 1994 decision (the highway at Zawyat al-Eryan about two kilometres south of the Sphinx, 3,000 lodgings in the buffer zone, the military-camp encroachments, the road to the refuse dumps, the request to halt and report, the In Danger question). The "presidential order stopped it" claim is gone: no source in the set carries it.
- See item 1: Britannica's 2.3 million blocks and 5.75 million tons now sit beside the English reference's 5.5 million tonnes, and the ministry's page is cited for the casing coming from Turah by ship.
- See items 2 and 3: the 1860 date for Mariette's find and the 2510 BC completion of Menkaure's pyramid came out; no source in the set gives them.

## Flag

`sources_verified: true` on `giza-pyramids`. Every history and see item that carries a digit now has two independent hosts, both leads included.

## Tests

`tests/giza-pyramids-article.test.ts` updated where it pinned the copy that changed (the 2600/2500 dates, the 2520 range, the 1979 inscription, the nine-kilometre line) and now also pins the ministry's 2613-2494, Britannica and the 146.5 metres. No assertion was weakened or removed; nothing that guards behaviour changed.
