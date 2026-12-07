# North Sinai: the road, the gate, the fort and the lagoon

Date: 2026-12-07
Profile key: `north-sinai` (page slug `north-sinai`)

## What changed

`src/lib/encyclopedia/governorate-profiles.json` for `north-sinai`: `history` and `geography` were single strings and are now the layered shape used by the other governorates.

- History: 4 layers. The road out of Egypt (Way of Horus, Via Maris, the border towns, the Sultan's Road and the 2026 Asila caravanserai). Pelusium, the eastern gate. El Arish from Rinokoroura to the fort. The war and the people.
- Geography: 2 layers. The Bardawil lagoon behind its sandbar. One wadi and a very empty interior.

One correction outside the governorate: the South Sinai geography summary shipped as "with Egypt highest peaks" and now reads "with Egypt's highest peaks". One word, in the same PR rather than a PR of its own.

## Sources

- https://en.wikipedia.org/wiki/North_Sinai_Governorate
- https://en.wikipedia.org/wiki/Way_of_Horus
- https://en.wikipedia.org/wiki/Pelusium
- https://en.wikipedia.org/wiki/Arish
- https://en.wikipedia.org/wiki/Lake_Bardawil
- https://en.wikipedia.org/wiki/Sheikh_Zuweid
- https://en.wikipedia.org/wiki/Sinai_insurgency
- https://www.sis.gov.eg/Story/171927/North-Sinai?lang=en

## Framing decisions

- Pelusium is placed honestly: Tell el-Farama is about 30 km southeast of Port Said, at the eastern edge of the Delta. The page already lists it as a key place, so the history layer says where the site actually is instead of implying it sits in the middle of the governorate.
- The 373 BC and c. 340 BC events are attributed to the right kings: Nectanebo I flooded the land and blocked the channels before Pharnabazus and Iphicrates withdrew, and Nectanebo II lost the pitched battle after which the city surrendered. The first draft of my notes had those two swapped; the source settles it.
- El Arish's own history is told with its names, including the Greek explanation of Rinokoroura and the note that the name el-Arish is unexplained. The 1903 proposal to settle Jews at El Arish is included as town history, stated plainly with the reason the plan was dropped. Leaving it out would be a sanitised history of a place that is also in the guide for other reasons.
- The 1967 allegations around El Arish airport are deliberately left out. They are contested claims attributed to one organisation and to survivors, with graves reported in 1995, and a guide entry on a city does not need them to describe the place. This is an omission, not a denial.
- The security layer is dated and sourced and makes no access claim: insurgency 5 February 2011 to 25 January 2023, the 2014 pledge to the Islamic State, Operation Eagle and Operation Sinai, the buffer zone and its demolitions and evacuations, the 14 October 2016 checkpoint attack and the 27 November 2017 al-Rawda mosque attack with its toll, the declaration of victory, and the Islamic State's Sinai Province dormant by then. The text says the guide states no access conditions, because conditions change and sources age. The existing `travel_caution` field still carries the FCDO position with its check date.
- Zaranik is named as the protectorate at the lagoon's edge and nothing more. The Zaranik source could not be fetched, so no Zaranik detail is asserted.
- The area field stays at the City Population figure already on the page. Wikipedia's governorate page gives 27,574 km², ten square kilometres more, and the text therefore talks about the share of Egypt's area rather than restating a number that the page would then contradict.
- Population: the retained figure is the one already in the profile. A CAPMAS January 2024 total of 450,531 conflicts with the January 2023 total of 504,201 in the same table series, which suggests different definitions rather than a drop of 54,000 people. The layer uses the historical series and the urbanisation rate, and adds no new contested total.
- No ticket prices, opening hours, entry conditions, guide fees, site access or transport timetables anywhere in the new text.

## Arabic

Checked for hyphenated numeric ranges, Latin fragments and tatweel: none. Names are transliterated (الفرما، تل الفرما، العريش، رينوكورورا، بحيرة البردويل، سبخة الملاحة، سبخة الشيخ زويد، زارانيك، عسيلة، أوستراكينه، كاسيون، قادش برنيع، وادي العريش، رفح، نخل، القنطرة، سنحاريب، كامبيس التاني، نكتانبو الأول، نكتانبو التاني، فارنابازوس، إيفيكراتيس، الإسكندر، بليني، جستنيان، عمرو بن العاص، بالدوين الأول، جوزيف تشامبرلين، ثيودور هرتزل، روبرت لوريمر، سوزومين، سالومون).

Written in Egyptian, and the numbers are in English digits. The calque guard test still passes; the new copy carries no literal renderings of institutional English.

## Verification

- `npm run build`
- `npm test` (unit suite including `tests/north-sinai-road-gate-lagoon.test.ts`)
- `npx playwright test tests/north-sinai-road-gate-lagoon.spec.ts` at 390 and 1280, both languages
- Canonical pages inspected at 390 and 1280 in both languages after deploy
