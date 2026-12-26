# Khan el-Khalili: second independent sites for five items, 26 December 2026

## What changed

`articles.json` -> `khan-el-khalili`:

- history item 0: added UNESCO World Heritage list 89 (Historic Cairo, date of inscription 1979), which is the claim the item makes.
- history item 3: added Discover Islamic Art (Museum With No Frontiers), which dates Amir Jaharqas al-Khalili's inn to AH 786 / AD 1384, and the copy now carries that as the fourth date it says it carries.
- history item 4: added Discover Islamic Art, which records al-Ghuri destroying the khan in AH 917 / AD 1511 and building the Wikalat al-Kotn in its place.
- history item 8: the "killed 21 people, eleven Egyptians, two French tourists, one American and seven foreigners" figure came from the English reference alone and the BBC's own reporting contradicts it. The BBC reported four dead by 11 April 2005, including the man believed to be the bomber and a French visitor who died of his injuries on the flight home; the copy now carries the BBC figures for both attacks (7 April 2005 and 22 February 2009, at least one dead and twelve injured) and drops the unsourced toll and the nationalities list.
- see item 1: added Discover Islamic Art for the 1511 replacement of the khan by the Wikalat al-Kotn.
- reviewedAt 2026-12-26.

## Still single-site, and why

- history item 6 (21 khans and wikalas by the end of the Mamluk period, about 39 by the end of the eighteenth century, the 1837 Wikala of Sulayman Agha al-Silahdar, the cutting of al-Muski Street, Princess Shawikar's blocks in the late 1930s): the English reference alone. Needs an independent source for the counts and the 1837 date.
- history item 9 (Midaq Alley, 1947) and see item 3 (Fishawy 1769 or 1773): English or Arabic reference alone.

## Checks

- JSON parses; item counts unchanged (10 history, 6 see); Arabic has no Latin letters, no Arabic-Indic digits, no tatweel.
- Test updated: the old assertion pinned "killed 21 people", which is the figure that failed verification; it now pins the BBC figure and blocks the old one from returning.
- The suite was not run in this session: `npm ci` does not finish inside the run window in this sandbox.
