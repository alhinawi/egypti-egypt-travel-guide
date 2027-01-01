# Khayyamiyya (Street of the Tentmakers) — number audit (2027-01-01)

Three figures survive on the page, all in `see`: 2004 in item 1, 1656 in item 1, 1869 in item 3. Every one is declared in that item's `numberSources`.

## Publishers

- Archnet, site 2385 (Qasaba Radwan Bey): mid-seventeenth century, the last surviving covered street in Cairo, Radwan Bey in Cairo politics 1631–1656, partial restoration of the upper western side completed 2003, renovation of the eastern dwellings 2004.
- Textile Research Centre, Leiden: houses built mainly in the mid-seventeenth century by Ridwan Bey al-Faqari, who died in 1656; Pharaonic scenes related to the opening of the Suez Canal in 1869.
- English Wikipedia, *Qasaba of Radwan Bey*: dates the market to c. 1650 and puts restoration works between 2002 and 2004.
- Britannica, *Suez Canal*: the canal completed in 1869.

## Decisions

- **1656** stays: Archnet ends Radwan's dominance in 1656 and the Textile Research Centre says he died that year. Two publishers.
- **2004** stays: Archnet dates the eastern dwellings' renovation to 2004 and the English reference puts the works between 2002 and 2004. Two publishers.
- **2003 was removed.** Only Archnet states it, and the English reference gives a 2002–2004 range without naming 2003, so the year had one publisher. The sentence now says the western and eastern work was finished in 2004, which both publishers support. Re-read the next clause: it turns to the Textile Research Centre's account of Ridwan Bey, so nothing points back at the dropped year.
- **1869** stays: the Textile Research Centre names the canal opening in 1869 and Britannica dates the canal to 1869.
- Century names moved to words in both languages (mid-seventeenth, late nineteenth, منتصف القرن السابع عشر, آخر القرن التاسع عشر), which keeps parity at zero and leaves no century as a bare figure.

## Checks

- `node scripts/number-audit.mjs khayyamiyya` — 3 numbers checked, 3 declared, 0 problems.
- Parity — zero differences between English and Arabic.
- Test: the page test no longer expects 2003 and now asserts the page carries no 2003 restoration year; it fails when the year is put back.

كميات حروف اتفحصت: 0 — no spelled-out unit quantity on this page; the debt file has no khayyamiyya entry.
