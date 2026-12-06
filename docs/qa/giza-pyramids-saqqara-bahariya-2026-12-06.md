# Giza: Memphis, the plateau and Bahariya - 2026-12-06

## Scope
Giza enriched with four history layers (Memphis and the white walls; the Giza
plateau; Saqqara, Abusir and Dahshur; from necropolis to metropolis) and two
geography layers (the plateau above the valley; Bahariya and the desert half).
JSON content plus tests only. No existing field removed.

## Sources read
- UNESCO listing 86, Memphis and its Necropolis, the Pyramid Fields from Giza
  to Dahshur: the 16,000 ha serial property, the Old Kingdom capital, the Ptah
  temple at Mit Rahina, the sun temples of Abu Ghurab and Abusir, the Serapeum.
  https://whc.unesco.org/en/list/86/
- Wikipedia Memphis: Inebu-hedj ("white walls") as the Egyptian name and
  Men-nefer as the later one, Manetho's attribution to Menes, the capital
  through the Early Dynastic period and Old Kingdom, the port of Peru-nefer,
  Ptah and Hut-ka-Ptah as the root of "Aigyptos"/Egypt, the decline after
  Alexandria, the ruins at Mit Rahina in Badrashin, the open-air museum.
  https://en.wikipedia.org/wiki/Memphis%2C_Egypt
- Wikipedia Giza Governorate: the west bank position opposite Cairo, the small
  east bank portion at Ghammazah al-Kubra and El-Saf, the 13,184 km2 area, the
  merger of the 6th of October governorate on 14 April 2011 that brought
  Bahariya in, the municipal divisions including El Wahat El Bahariya at
  43,501, the industrial zones, the Grand Egyptian Museum opening in 2025.
  https://en.wikipedia.org/wiki/Giza_Governorate
- Wikipedia Giza: third-largest city in Egypt, 4.4 million, 45,300 per km2,
  Greater Cairo, the Giza Zoo as the first zoo in Africa, the 14.7 million
  visitors reported for 2025, the city's districts and new towns.
  https://en.wikipedia.org/wiki/Giza
- Wikipedia Giza pyramid complex: the Fourth Dynasty date range, the 9 km
  distance from the Nile and 13 km from central Cairo, the 16,000 ha UNESCO
  property and its 1979 inscription, the Mokattam Formation as the limestone
  source, the three pyramids and their queens' pyramids, the boat pits and the
  Khufu ship, Khentkaus I, the workers' village.
  https://en.wikipedia.org/wiki/Giza_pyramid_complex
- Wikipedia Great Pyramid of Giza: the original 146.6 m and current 138.5 m
  heights, the 230.3 m base, the 2.3 million blocks, Tura casing and Aswan
  granite up to 80 tonnes, the 1954 boat pits, the Diary of Merer found at Wadi
  al-Jarf in 2013 and the name Akhet Khufu. https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza
- Wikipedia Great Sphinx: the 73 m length and 20 m height, the bedrock carving,
  the disputed identity of the face, the deliberately broken nose and the
  Napoleon myth, Hor-em-akhet and the Dream Stele of Thutmose IV.
  https://en.wikipedia.org/wiki/Great_Sphinx_of_Giza
- Wikipedia Saqqara: the position 30 km south of Cairo and the 7 by 1.5 km
  extent, the Step Pyramid as the oldest complete stone building complex, the
  sixteen other royal pyramids, the 3,000-year use of the cemetery, Unas and
  the Pyramid Texts, Khaemweset's restoration and the Serapeum, Mariette in
  1851, the animal catacombs, the Coptic monasteries, the 2018 Polish cache
  and the 2020 shaft finds. https://en.wikipedia.org/wiki/Saqqara
- Wikipedia Dahshur: the Bent Pyramid, the Red Pyramid at 104 m and 43 degrees,
  the White Pyramid of Amenemhat II, the Black Pyramid of Amenemhat III,
  Senusret III's galleries and the princesses' tombs, the 13th dynasty
  pyramids, the UNESCO listing. https://en.wikipedia.org/wiki/Dahshur
- Wikipedia Bahariya Oasis: the 370 km distance from Cairo, the 94 km by 42 km
  oval, Bawiti and Qasr, El Heiz at about 50 km, the springs, guavas, mangoes,
  dates and olives, iron ore, the asphalt road of the early 1970s, the Valley
  of the Golden Mummies found in 1995 and dug from 1999 with about 34 tombs,
  the 2010 Roman mummy at el-Harrah, the fifth-century churches, the Bahariya
  Formation dinosaurs at 100 to 95 million years.
  https://en.wikipedia.org/wiki/Bahariya_Oasis
- Wikipedia Grand Egyptian Museum: the 2 km distance from the pyramids, the
  1992 announcement, the 2005 start of construction, the 1 November 2025
  opening, the 12 galleries, the Tutankhamun collection of 5,398 pieces in two
  halls, the second solar boat of Khufu. https://en.wikipedia.org/wiki/Grand_Egyptian_Museum
- SIS Giza Governorate: the national day of 31 March for the 1919 fight at
  Nazlet el-Shobak, and the statement that Giza ranks after Luxor in the
  abundance of Pharaonic monuments. Its stated total area (121 km2) is the
  city figure and conflicts with the governorate area, so the 13,184 km2 figure
  already in the profile from City Population is kept and the SIS area is not
  used. https://www.sis.gov.eg/Story/68557/Giza-Governorate?lang=en-us

## Framing decisions
- The Sphinx's creator is left open: the source gives Khufu or Khafre and says
  no consensus exists, so the text does not assign it.
- The nose is described as deliberately broken at an unknown date, with the
  Napoleon story explicitly denied, following the source.
- The 14.7 million visitors are given as the count reported for 2025, not as an
  independently verified figure.
- The Grand Egyptian Museum is described as open, with its opening date, and
  no ticket prices or opening hours are given.
- The White Desert is stated to lie in New Valley, not Giza, matching the
  existing profile text and the source's account of tours running outward from
  Bahariya.
- The Dahshur pyramid dates are given as the source's range for the two Sneferu
  pyramids rather than as precise regnal years.
- No fees, opening hours or access conditions anywhere in the new copy.

## Verification
- npm run build clean; typecheck clean; 362 unit tests pass (3 new).
- Playwright local 4/4 on /governorates/giza/ at 390 and 1280 in both languages.
- Screenshots proofread for RTL numerals and paragraph direction.
