# Sohag: Abydos, Akhmim and the monasteries - 2026-12-06

## Scope
Sohag enriched with four history layers (Abydos and the first kings, Akhmim and
Panopolis, Shenoute and the White and Red monasteries, Girga and the modern
province) and two geography layers (the long thin province along the river,
sugar and clay at the desert edge). JSON content plus tests only.

## Sources read
- Wikipedia Abydos: the eighth nome and the position west of the Nile, the name
  Abedju, Khentiamentiu and his absorption into Osiris, the reinterpretation of
  Djer's tomb as the tomb of Osiris, Umm el-Qa'ab and the first dynasty tombs of
  Narmer and Aha, the second dynasty tombs, the funerary enclosures mistaken for
  forts and the Shunet el-Zebib of Khasekhemwy at about 9 m, the nine or ten
  temples on one site, the Seti I temple with seven chapels and the king list
  omitting the Hyksos and Akhenaten, the Osireion and the water in it, the
  February 2021 brewery find dated to Narmer, the town buried under modern
  building. https://en.wikipedia.org/wiki/Abydos%2C_Egypt
- Wikipedia Akhmim: the east bank position 6 km from Sohag, Ipu and the ninth
  nome, Min and the Greek Panopolis, Yuya as a suggested native, Herodotus on
  Perseus and the games, Strabo on linen weaving and stone cutting, the cemetery
  as a source of Roman and Christian textiles, Pachomius and Tkahshmin,
  Shenoute at Athribis, the death of Nestorius nearby, Nonnus born at
  Panopolis, the thirteenth-century temple and its later removal, the 1981 find
  of colossal statues of Ramesses II and Meritamen, the modern trades and weekly
  market. https://en.wikipedia.org/wiki/Akhmim
- Wikipedia Sohag Governorate: the capital moved from Girga in 1960 and the
  former name, the April 2019 tomb of Toutou at al-Dayabat, the January 2026
  Byzantine monastic complex at Al-Qarya bi-Al-Duweir in the Tima district with
  its cells, courtyards, church and Coptic ostraca, the municipal divisions, the
  2024 population and urbanisation rate, the list of important sites.
  https://en.wikipedia.org/wiki/Sohag_Governorate
- Wikipedia Sohag: the city on the west bank and its position 6 km from Akhmim,
  the 1960 move of the capital, the two Nile islands and which is inhabited, the
  economy of trade, carpets, furniture, spinning, weaving and sugar, the Sidi
  Arif mosque. https://en.wikipedia.org/wiki/Sohag
- Wikipedia White Monastery: the foundation by Pigol, Shenoute as abbot, the
  growth to 2,200 monks and 1,800 nuns and 12,800 acres by 466, the library of
  about 1,000 codices with roughly a tenth surviving and its dispersal, the
  Armenian monks of the eleventh and twelfth centuries, the sack and burning by
  the Mamluks in 1798 and the rebuilding from 1802 under Muhammad Ali, the
  basilica plan and the triconch sanctuary.
  https://en.wikipedia.org/wiki/White_Monastery
- Wikipedia Red Monastery: the dedication to Pshay, the fifth-century basilica of
  red brick, the position 4 km from the White Monastery at the edge of the
  cultivated land, the painted triconch and its date between the late fifth and
  the early seventh century, the claim that it holds the only complete late
  antique architectural, sculptural and painted ensemble in the Mediterranean,
  the ARCE conservation from 2003 with USAID funding, the 2017 keep work and the
  ceramic pipe system. https://en.wikipedia.org/wiki/Red_Monastery
- Wikipedia Shenoute: the abbacy from about 385 to his death in 465, the
  Council of Ephesus in 431, the covenant and the expulsion rule, the trades and
  the literacy requirement, the landholding, the size of his Coptic corpus at
  around 25,000 folios, his advocacy for peasants.
  https://en.wikipedia.org/wiki/Shenoute
- Wikipedia Sohag University: independence in 2006 and the earlier status as a
  branch of South Valley University. https://en.wikipedia.org/wiki/Sohag_University
- SIS, Sohag Governorate: Abydos as capital through the first four dynasties and
  Thinis as the home of Narmer, the Girga province and the 1960 change, the
  national day of 10 April for the Juhayna fight of 1799, the emblem as the head
  of King Mina, the borders, the 125 km along the Nile and 467 km from Cairo,
  the 11,218.10 sq km area and the 1.1 percent share of Egypt, the dry desert
  climate, the 11 markazes, the 322 thousand feddans of cultivated land, the
  crops and the second place in sugarcane after Qena, the four industrial zones
  and the industries, the raw clay, marble, calcite and limestone.
  https://www.sis.gov.eg/Story/68574/Sohag-Governorate

## Framing decisions
- The White Monastery's foundation year is not stated: the article gives 442 with
  a query on the date, so the layer gives Pigol as founder and Shenoute's
  abbacy from about 385 instead.
- Shenoute's birth year is left out, since the article treats 348 as traditional
  rather than settled, and his death is given as 465 with the age left aside.
- The Red Monastery's claim to hold the only complete late antique painted
  ensemble in the Mediterranean is kept but attributed to the site's own
  literature through the article, not asserted flatly.
- The brewery found in 2021 is described as possibly the oldest in the world,
  which is how the source words it.
- Abydos as the capital through the first four dynasties is given as the
  governorate's own account, because that is where it comes from.
- The January 2026 monastic complex is presented as a reported find with its
  contents, not as something a visitor can see.
- No fees, opening hours or access claims for Abydos, the monasteries or the
  museums.
- Arabic ranges use words, not hyphens; Arabic strings carry no Latin fragments.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `sohag.history.items` (4),
  `sohag.geography.items` (2).
- `tests/sohag-abydos-monasteries.test.ts` (3 unit tests) and
  `tests/sohag-abydos-monasteries.spec.ts` (ar/en x 390/1280).
