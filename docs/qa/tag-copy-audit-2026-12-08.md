# Tag and chip labels in Arabic - audit, 2026-12-08

Every label the site renders as a tag, chip or pill comes from four maps: `vibeNames`,
`eraNames` and `regions` in `src/lib/encyclopedia.ts`, and `categoryNames` in
`src/lib/data.ts`. Nothing else renders a chip label. Each one below is checked for
whether the Arabic says what the English says.

## Wrong, fixed in this PR

| key | English | was | now | why |
| --- | --- | --- | --- | --- |
| vibeNames.historic | Historic | وسط التاريخ | تاريخي | "وسط التاريخ" means "in the middle of history", a location in time, not "a historic place". It also duplicates the Luxor kicker "امشي وسط التاريخ", where the phrase is correct and stays. |

## Correct as it stands

| key | English | Arabic | note |
| --- | --- | --- | --- |
| vibeNames.foodie | Food & coffee | أكل وقهاوي | colloquial, matches the register of the other chips |
| vibeNames.lively | Lively | حركة وحياة | |
| vibeNames.museum | Museums | متاحف وحكايات | |
| vibeNames.sea | By the sea | بحر وهوا | |
| vibeNames.nature | Nature | قريب من الطبيعة | mood phrase, reads as intended |
| vibeNames.relaxing | Slow down | على مهلك | |
| vibeNames.adventure | Adventure | روح المغامرة | |
| vibeNames.crafts | Crafts | حِرف وصنعة | |
| vibeNames.gardens | Gardens | خضرة وجناين | |
| vibeNames.arts | Arts & culture | فن وثقافة | |
| vibeNames.city | City life | حياة المدينة | |
| eraNames.ancient-egypt | Ancient Egypt | مصر القديمة | |
| eraNames.islamic | Islamic periods | العصور الإسلامية | plural in both |
| categoryNames.culture | Culture | آثار وثقافة | narrows slightly to antiquities, which is what the category holds |
| categoryNames.sea | Sea | بحر | |
| categoryNames.nature | Nature | طبيعة | |
| categoryNames.city | City & markets | تمشية وأسواق | |
| regions (9) | Greater Cairo, Nile Delta, Mediterranean coast, Canal cities, Sinai, Red Sea, Middle Egypt, Upper Egypt, Western Desert | القاهرة الكبرى، الدلتا، ساحل المتوسط، مدن القناة، سيناء، البحر الأحمر، مصر الوسطى، الصعيد، الصحراء الغربية | all literal and correct |

## Decided, with the trigger that reopens each one

- `vibeNames.shopping` stays لفّة في السوق. Twelve of these chips are written in a living
  register, and تسوّق would be the only flat, office word in the row; a filter label that
  sounds like a form is worse than one that sounds like a person. **Reopened when:** the
  chip is first applied to a place that is not a market or a bazaar (a mall, a shopping
  street, a single shop). At that point the label is revisited for that use. Until then it
  stays as it is, and this is a decision, not an open question.
- `categoryNames.culture` stays آثار وثقافة. The category holds antiquity sites, and a
  label narrower than the English but true to what it labels beats one that is exactly as
  wide and tells the reader nothing. **Reopened when:** the category first holds a place
  that is not an antiquity site.

## Guard
`tests/tag-labels.test.ts` pins تاريخي, keeps the Luxor kicker phrase out of the label
maps, and requires both languages on every label in all four maps.
