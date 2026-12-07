# The five Arabic defect classes

Date: 2026-12-07
Scope: every history and geography layer in `src/lib/encyclopedia/governorate-profiles.json`, 27 governorates, 175 layers, about 118,800 Arabic characters.

This file exists so the next author does not rediscover these. Every one of them is a place where Arabic written by translating reads as fluent and wrong, which is worse than clumsy and wrong, because a reader skims past it.

## 1. English adjective order carried onto a place name or a noun phrase

English stacks modifiers before the noun, in its own order. Egyptian Arabic does not, and when the stack is carried over whole it produces a phrase that is grammatical and sounds like a caption.

- Bad: `معبد دير الحجر الرملي الروماني`
- Good: `معبد دير الحجر، اللي اتبنى من الحجر الرملي في العهد الروماني`

The fix is almost never reordering the adjectives. It is breaking the stack into a clause, because the stack only exists in English.

## 2. A technical term borrowed literally

Some English technical words have an Arabic word that means the same thing and a transliteration that means nothing to a reader. Borrowing the wrong one produces text that looks learned and communicates nothing.

- Bad: `sanctuary` rendered as `القدس` in a temple description, when the Arabic for the inner shrine is `قدس الأقداس` and `القدس` is Jerusalem.
- Bad: `naos` left as `ناوس` with no explanation, when the thing is a `مقصورة حجرية` that held the god's statue.
- Bad: `register` as `سجل` where the sense is a list of names, which needs `قايمة أسماء`.

Rule: if the reader would need the English to understand the Arabic, the term is wrong.

## 3. Arabic numbers missing their waw

The counted noun governs the form of the number, and the waw is part of the number, not decoration.

- Bad: `الأسرة الست وعشرين`
- Good: `الأسرة السادسة والعشرين`

Same for `الثامن والعشرين`, `التاسع عشر`, `الحداشر`. A number chain that drops the waw reads as two separate numbers.

## 4. A literal English idiom that reads as fluent Arabic and means the wrong thing

The most dangerous class, because the Arabic is smooth. An idiom is carried across word by word, the sentence stays grammatical, and the meaning quietly goes missing.

- Bad: `وتكويناتها أمثلة مدرسية على ...` for "its formations are textbook ventifacts". No Egyptian says a rock formation is a school example; the phrase means nothing here.
- Good: `ودي أشهر مثال في الكتب على الشكل ده`
- Also fixed: `التل اللي شكله زي لا شيء` for "a mound that looks like nothing", and `تفصيلتين بيفضلوا في الدماغ` for "two details stay in the mind".

Rule: if you can translate the Arabic back into the English sentence word for word and it still works, that is the warning sign.

## 5. An English-shaped clause fronted without its verb

English can front a long prepositional phrase and lean on a comma. Arabic needs the verb, or the sentence has no engine and the reader waits for one that never comes.

- Bad: `وشمال مدينة الفرافرة، على حوالي 45 كيلومتر، الصحرا البيضاء، محمية وطنية ...` — three fronted fragments and then a noun, with no verb anywhere.
- Good: `واللي شمال مدينة الفرافرة، على حوالي 45 كيلومتر، هي الصحرا البيضاء، محمية وطنية ...`

## 6. A hedge dropped, so the Arabic claims more than the source

The five classes above were the brief. This sixth one turned up while preparing a layer for a read, after the sweep had already shipped, and it is the most damaging of the lot because nothing about the Arabic looks wrong.

- English: the Ibn Tulun mosque is "the oldest well-preserved mosque in Egypt".
- Arabic as written: `أقدم جامع محفوظ في مصر`, the oldest preserved mosque in Egypt.
- Arabic now: `أقدم جامع فضل محفوظ بحالة كويسة في مصر`.

Dropping "well" turned a careful claim into a strong one. A reader of the Arabic is told the mosque is the oldest preserved; a reader of the English is told it is the oldest that survived in good condition, which is a different and smaller claim. No Egyptian reader would stumble on the sentence, and no mechanical check would catch it. It is found only by putting the Arabic next to the English sentence it came from and asking what the English hedged.

Rule: whenever the English qualifies a claim with well, largely, probably, reported, or one of, the Arabic needs the same qualification in its own words. A hedge is a fact, not padding.

## How the pass ran

Two passes, both over all 175 layers.

The mechanical pass searched every layer for: number chains without the waw; a list of borrowed technical terms (`ناوس`, `أوراكل`, `هايبوستايل`, `قدس`, `مذبح`, `بازيليكا`, `مقصور`, `بورتيكو`, `تيراس`, `أوبليسك`) with every hit read in context; runs of four or more definite adjectives in one phrase; a list of rendered idioms; Latin characters inside Arabic copy; and hyphenated numeric ranges.

The close read then read every layer end to end and compared each one against its English source text, which is the only way classes 1, 4 and 5 show up. It found 22 defects, all fixed in this change. The sixth class above was found afterwards, in the layer sent for a read, and is fixed separately.

## What changed, layer by layer

1. `new-valley/geography/0` — the White Desert sentence rebuilt. Three classes at once: the fronted clause, the adjective chain on the chalk, and `أمثلة مدرسية`.
2. `new-valley/history/3` — `والأرقام بتقول معنى ده على الأرض` became `والأرقام بتوضح المعنى ده بالظبط`.
3. `cairo/geography/1` — `والنمو قوة تانية على الأرض` became `والنمو قوة تانية بتغيّر الأرض`.
4. `qalyubia/history/0` — a run-on with the subject missing: `بازيليكا من القرن الرابع المصادر العربية بتقول` now has its comma and its subject, and the basilica claim is attributed to the tell.
5. `south-sinai/history/1` — `بـ3750 درجة توبة` for "3,750 steps of penitence" became `فيه حوالي 3750 درجة وبيتسمى درب التوبة`.
6. `damietta/history/1` — `تفصيلتين بيفضلوا في الدماغ` became `وفي تفصيلتين صعب يتنسوا`.
7. `sharqia/history/0` — `مقر وحوض ملوك الرعامسة` had the wrong noun; now `مقر وبيت`.
8. `sharqia/history/4` — `شمال شمال شرق` printed twice.
9. `gharbia/history/3` — `الصالة` was a typo for `الصلاة`.
10. `gharbia/history/4` — Latin `Encyclopedia.com` inside the Arabic, now `موسوعة إلكترونية`.
11. `dakahlia/geography/1` — Latin `«JAIMECA»`, now `«جايميكا»`.
12. `dakahlia/history/3` — `لتكون سادس جامعة` was MSA dropped into an Egyptian sentence; now `وبقت سادس جامعة`.
13. `monufia/geography/1` — `التل اللي شكله زي لا شيء` became `التل اللي مش باين منه حاجة`.
14. `kafr-el-sheikh/history/1` — `أغليه` was a typo for `أغلبه`.
15. `kafr-el-sheikh/history/0` — `الموقع اتسمّت` did not agree; now `اتسمى`.
16. `port-said/geography/0` — `ضحلتة` was a typo for `ضحلة`.
17. `ismailia/history/3` — `وحاجتين بيفضلوا فاكرين` became `وفي حاجتين الواحد مش بينساهم`.
18. `fayoum/history/4` — `طلبتها` was the wrong word for the potter's students; now `وتلاميذها`.
19. `beni-suef/history/0` — `في موسمهم التاني` referred to nobody; now `في موسم 1896 و1897`.
20. `qena/history/1` — Latin `UCLA` and `Digital Egypt`, now `جامعة كاليفورنيا في لوس أنجلوس` and `إيجبت ديجيتال`.
21. `alexandria/geography/1` — `حَبَقَر` was not a word; now `مطر تقيل`.

## Two false positives, named

I flagged `حسن البنا` in `ismailia/history/2` as a missing hamza and `القدس` in `qalyubia/history/1` as a borrowed term. Both are correct: البنا is how the man's name is written, and the Qalyubia sentence is the temple modelled on Jerusalem's, which is exactly what the English says. They are recorded here because a findings list that only reports its hits is not checkable.

## Out of scope, reported separately

Tatweel: 30 occurrences across 22 layers, all of the shape `لـ` for a range, `بـ` for an instrument, or `الـ16` as an ordinal prefix. New Valley already avoids it. Each one needs the right replacement in context, so it is its own pass, not a find-and-replace in this change.

## Verification

- `npm run build`, `npm test`, `npm run typecheck`, `npm run verify:export`.
- `tests/arabic-sweep-guards.test.ts` guards the fixed strings, Latin characters and hyphenated ranges across every layer.
- The governorate Playwright specs at ar and en, 390 and 1280.
