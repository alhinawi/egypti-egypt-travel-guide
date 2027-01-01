# A negative gate must put the forbidden text where the gate looks

Written after a gate passed when it should have failed, on 2027-01-01.

A `doesNotMatch` assertion reads a specific place in the article, usually the item texts
(`history.items[n].text.en`, `see.items[n].text`), not the section lead. When proving such a gate by
putting the removed wording back, the wording has to go into **that item**, not into `history.en`.

What happened: the dakhla gate `doesNotMatch(joined, /ten kilometres/i)` was tested by appending the
distance to `history.en`. CI came back green, because `joined` is built from `history.items` and
`see.items` only. The gate was never exercised; it looked proven and was not.

Rule: before calling a negative gate proven, read the assertion to see which field it reads, put the
text exactly there, and confirm CI fails **in the `npm test` step**. A green run means the text went
somewhere the gate does not look.
