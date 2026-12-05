# Port Said: the canal city - 2026-12-05

## Scope
Port Said enriched with four history layers (the founding of the city, the
lighthouse, 1956 and the evacuation, the free zone and the container economy)
and two geography layers (the made land and Lake Manzala, Port Fouad and the
Asian bank). JSON content plus tests only.

## Sources read
- Howard J. Dooley, "Port Said, Egypt: Canal Gateway to Global Hub?", World
  History Connected 13:1 (2016): the ground breaking on 25 April 1859, the
  naming for Said, the absence of local materials, kit houses, the concrete
  block jetties, the population figures for 1864 and 1867, the inauguration
  ceremony, the 1895 canal administration building.
  https://worldhistoryconnected.press.uillinois.edu/13.1/forum_dooley.html
- Suez Canal Authority, Canal History: the 1854 concession, the digging from
  25 April 1859, completion on 18 August 1869 and the inauguration on 17
  November 1869, the 1956 nationalisation, the closure after 1967 and the
  reopening in June 1975.
  https://www.suezcanal.gov.eg/English/About/SuezCanal/Pages/CanalHistory.aspx
- Wikipedia Port Said: the founding account, the Coignet concrete, the 1868
  population split, the European and Arab quarters, the 1902 cotton export and
  1904 railway, the 1956 landing and the 23 December withdrawal, the closure and
  the 1976 duty-free status.
  https://en.wikipedia.org/wiki/Port_Said
- Wikipedia Port Said Lighthouse: Coignet as designer, the 20 to 25 cm concrete
  lifts with iron ties, 56 m octagonal tower, the silt that left it inland, the
  January 2011 national monument registration.
  https://en.wikipedia.org/wiki/Port_Said_Lighthouse
- Port Said governorate heritage office, "Fanar Bur Sa'id": the lighthouse as
  the first concrete tower, the electric carbon arc light with the De Meritens
  dynamo, the two-floor cap on Kitchener Street buildings, the uninstalled
  cathedral statue, the lowered minarets of the Peace Mosque.
  https://e3rafportsaid.portsaid.gov.eg/PortsaidStory/StoryDetails?storyid=34
- SIS, Port Said: the location between the Mediterranean, Sinai and Lake
  Manzala, Port Fouad across the canal by ferry, the 1956 and 1967-1973
  experience, the museums and the removed De Lesseps statue.
  https://sis.gov.eg/Story/1142/Port-Said?lang=en-us
- Mostafa Mohieldin Lotfy, "Biographies of Port-Said" (AUC MA thesis, 2018):
  the 1868 population of 2,700 Egyptian men and 6,000 foreigners, the filling of
  Lake Manzala with canal spoil, the 1976 free trade zone under infitah, the sea
  and land trading economies, al-tahgeer after June 1967.
  https://fount.aucegypt.edu/cgi/viewcontent.cgi?article=2393&context=etds
- CNRS, "An Atlas of Contemporary Egypt: the Canal Towns": the canal at 193 km
  with no locks, the canal towns on the front line from 1956 to 1973, the
  mid-1970s free zones and the extraterritorial status that built shopping
  tourism in Port Said.
  https://books.openedition.org/editionscnrs/58495?lang=en
- Jadaliyya, "Mapping the Counter-Histories of Port Said": the communal mapping
  periods, including the free-trade zone from 1976 to 2001.
  https://www.jadaliyya.com/Details/33966
- ITF/OECD, Ports Policy Review of the Suez Canal Economic Zone: the SCZone
  under law 83 of 2002 as amended in 2015, 461 sq km, six ports, 80 million
  tonnes and 5 million TEU in 2024, 3.30 million TEU at East Port Said.
  https://www.itf-oecd.org/sites/default/files/repositories/ports-policy-review-suez-egypt.pdf
- Maritime Heritage, Egypt ports: the city on made land, the 180 to 270 m sand
  strip, breakwaters completed in 1868, the 231 hectare outer harbour, the
  Port Fouad quarter built for the dry dock workforce.
  https://www.maritimeheritage.org/ports/egypt.html
- Wikipedia Lake Manzala: the 47 km by 30 km extent, the 1.2 to 1.5 m depth over
  soft clay, the 47 km of canal along the lake, the loss of about 80 percent of
  the lake to drainage by 2001.
  https://en.wikipedia.org/wiki/Lake_Manzala
- Fanack, The Nile River in Egypt: Lake Manzala at about 1,360 sq km as the
  largest coastal lake. https://water.fanack.com/publications/nile-river-in-egypt/
- Wikipedia Port Fouad: the 1926 founding, the École des Beaux-Arts design, the
  300 houses, the island, the ferry and the 2016 floating bridge, the 2004
  container terminal, the Egyptian hold on Port Fouad after 1967.
  https://en.wikipedia.org/wiki/Port_Fuad
- Wikipedia Suez Canal: the canal at 193.3 km after enlargement, originally
  164 km, the 2015 Ballah bypass widening. https://en.wikipedia.org/wiki/Suez_Canal

## Framing decisions
- The inauguration date follows the Suez Canal Authority, 17 November 1869.
  Dooley's article says 16 November; the authority's own history is used.
- Lake Manzala's area is given as two attributed figures, about 1,360 sq km in a
  water-resources survey and about 405 sq km on the presidency's development
  page, with the reclamation gap named rather than one figure chosen.
- The lighthouse claims that come only from the governorate heritage office (the
  first electric lighthouse, the De Meritens dynamo, the cathedral statue and
  the lowered minarets) are attributed to that office in the text.
- The end of the free-zone era is dated 2001 by the Jadaliyya mapping project and
  is presented as that project's dating, not as a settled fact.
- No museum hours, fees, ferry times or visit arrangements, since the SIS page
  describing the museums dates from 2016 and cannot be verified as current.
- Arabic ranges use words, not hyphens; Arabic strings carry no Latin fragments.

## Changes
- `src/lib/encyclopedia/governorate-profiles.json`: `port-said.history.items`
  (4), `port-said.geography.items` (2).
- `tests/port-said-canal-city.test.ts` (3 unit tests) and
  `tests/port-said-canal-city.spec.ts` (ar/en x 390/1280).
