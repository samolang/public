(function (global) {
  'use strict';
  const DATA = global.FAMILY_DATA;
  if (!DATA) return;

  const PATERNAL_PEOPLE = [
    // =========================================================================
    // GENERATION 0 — CORE SUBJECT & PATERNAL SIBLINGS
    // =========================================================================
    {
      id: 'samuel-lang',
      name: 'Samuel Lang',
      dates: 'Living',
      birthPlace: 'Baltimore area, Maryland',
      branch: 'core',
      generation: 0,
      status: 'verified',
      tagline: 'Tree subject & AncestryDNA reference profile bridging Baltimore German-industrial and Chicago Irish-Norwegian-Alpine roots',
      summary: 'Subject of the family atlas and AncestryDNA profile (45% Western Europe, 23% Celtic & Gaelic, 17% Nordic, 6% Northern Italy, 5% England, 4% Central & Eastern Europe). Son of software entrepreneur Michael Allen Lang and nurse Elizabeth "Beth" Moag, and brother of Brooke, Cara, Meaghy, and Michael Jr.',
      tidbits: [
        {
          title: 'Four Pinpointed Ancestral Journeys',
          text: 'AncestryDNA resolves four distinct regional clusters across his grandparents: Hesse/Baden-Württemberg (Muhly & Lang), Saarland Gusenburg–Hemmersdorf (Ida Bies), North Kerry & North Cork (Donovan & Clancy), and Setesdal Norway (Bygland & Valle, Svenson/Carrie).',
          confidence: 'verified'
        },
        {
          title: 'Two-Coast Family Convergence',
          text: 'Unites five generations of historic Baltimore German-American food empires (C.C. Lang & Son pickles and Muhly\'s Gem Bakery) with Midwest railroad, sports-finance, and Chicago immigrant lineages.',
          confidence: 'verified'
        }
      ],
      dnaLinks: [
        'journey-hesse',
        'journey-munster',
        'dna-nw-germany',
        'dna-bavaria-austria',
        'dna-central-east',
        'dna-netherlands',
        'dna-england',
        'dna-munster'
      ],
      sources: [
        { label: 'Michael Allen Lang Obituary (Evans Funeral Chapel, 2021)', url: 'https://www.evansfuneralchapel.com/' },
        { label: 'Tribute Archive — Michael Allen Lang', url: 'https://www.tributearchive.com/' }
      ]
    },
    {
      id: 'brooke-lang',
      name: 'Brooke Lang Jones',
      maidenName: 'Lang',
      nicknames: ['Brooke Jones'],
      dates: 'Living',
      birthPlace: 'Baltimore area, Maryland',
      branch: 'core',
      generation: 0,
      status: 'verified',
      tagline: 'Sister of Samuel, Cara, Meaghy & Michael Jr.; married to Todd Jones',
      summary: 'Daughter of Michael Allen Lang and Elizabeth "Beth" Moag, and one of the five Lang siblings alongside Cara, Meaghy, Michael Jr., and Samuel. Married to Todd Jones; named in Michael Allen Lang\'s September 2021 obituary.',
      tidbits: [
        {
          title: 'Five Lang Siblings',
          text: 'Listed first among Michael Allen Lang\'s five Lang children—Brooke Jones (Todd), Cara Morin (Nick), Meaghy Nacios (Jim), Michael Lang Jr. (Jessica), and Samuel Lang (Carter)—in his 2021 Sparks/Monkton obituary.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'journey-munster'],
      sources: [
        { label: 'Michael Allen Lang Obituary (Evans Funeral Chapel, 2021)', url: 'https://www.evansfuneralchapel.com/' },
        { label: 'Tribute Archive — Michael Allen Lang', url: 'https://www.tributearchive.com/' }
      ]
    },
    {
      id: 'cara-lang',
      name: 'Cara Lang Morin',
      maidenName: 'Lang',
      nicknames: ['Cara Morin'],
      dates: 'Living',
      birthPlace: 'Baltimore area, Maryland',
      branch: 'core',
      generation: 0,
      status: 'verified',
      tagline: 'Sister of Samuel, Brooke, Meaghy & Michael Jr.; married to Nick Morin',
      summary: 'Daughter of Michael Allen Lang and Elizabeth "Beth" Moag, and one of the five Lang siblings alongside Brooke, Meaghy, Michael Jr., and Samuel. Married to Nick Morin; named in Michael Allen Lang\'s September 2021 obituary.',
      tidbits: [
        {
          title: 'Five Lang Siblings',
          text: 'Listed alongside sisters Brooke Jones and Meaghy Nacios and brothers Michael Lang Jr. and Samuel Lang in Michael Allen Lang\'s 2021 obituary.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'journey-munster'],
      sources: [
        { label: 'Michael Allen Lang Obituary (Evans Funeral Chapel, 2021)', url: 'https://www.evansfuneralchapel.com/' },
        { label: 'Tribute Archive — Michael Allen Lang', url: 'https://www.tributearchive.com/' }
      ]
    },
    {
      id: 'meaghy-lang',
      name: 'Meaghy Lang',
      nicknames: ['Meaghy Nacios'],
      dates: 'b. Feb. 7, 1984',
      birthYear: 1984,
      birthPlace: 'Baltimore, Maryland',
      branch: 'core',
      generation: 0,
      status: 'verified',
      tagline: 'Sister of Samuel Lang; connects the Lang–Moag tree to the Nacios & Wormelle families',
      summary: 'Born February 7, 1984, in Baltimore, Maryland. Daughter of Michael Allen Lang and Elizabeth "Beth" Moag, and wife of James Nacios.',
      tidbits: [
        {
          title: 'Bridge to the Nacios & Wormelle Atlas',
          text: 'Her marriage to James Nacios links this Baltimore/Chicago tree with Cape Cod maritime/manufacturing roots (F.C. Phillips golf spikes & The Flying Bridge restaurant) and Lackawanna County, Pennsylvania Polish/Austro-Hungarian lineages.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'journey-munster'],
      sources: [
        { label: 'Michael Allen Lang Obituary (Tribute Archive, 2021)', url: 'https://www.tributearchive.com/' }
      ]
    },
    {
      id: 'michael-lang-jr',
      name: 'Michael Lang Jr.',
      dates: 'Living',
      birthPlace: 'Maryland',
      branch: 'core',
      generation: 0,
      status: 'verified',
      tagline: 'Semantic-web & data solutions specialist who worked alongside his father at Revelytix',
      summary: 'Son of Michael Allen Lang and Elizabeth "Beth" Moag. Worked alongside his father at Sparks/Cockeysville, Maryland semantic-web company Revelytix and participated in W3C semantic-data standards work.',
      tidbits: [
        {
          title: 'Father–Son Semantic Web Collaboration',
          text: 'Worked directly with his father at Revelytix on enterprise semantic-data tooling and ontology engineering prior to Teradata\'s 2014 acquisition.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'journey-munster'],
      sources: [
        { label: 'W3C PROV Working Group Credits', url: 'https://www.w3.org/TR/prov-dm/' },
        { label: 'Michael Allen Lang Obituary (Tribute Archive, 2021)', url: 'https://www.tributearchive.com/' }
      ]
    },

    // =========================================================================
    // GENERATION 1 — FATHER & STEP-SPOUSE
    // =========================================================================
    {
      id: 'michael-allen-lang',
      name: 'Michael Allen Lang',
      dates: 'Apr. 4, 1952 – Sept. 22, 2021',
      birthYear: 1952,
      deathYear: 2021,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Sparks / Monkton, Maryland',
      branch: 'lang',
      generation: 1,
      status: 'verified',
      tagline: 'Enterprise data & semantic-web pioneer: co-founder of MetaMatrix (Red Hat) & Revelytix (Teradata), W3C PROV contributor',
      summary: 'Born April 4, 1952, in Baltimore, Maryland, and died September 22, 2021, at age 69 in Sparks/Monkton, Maryland. Son of Robert A. Lang and Mara Donovan. Co-founded two landmark enterprise data-integration companies—MetaMatrix (acquired by Red Hat in 2007) and Revelytix (acquired by Teradata in 2014)—and helped shape W3C data-provenance standards.',
      tidbits: [
        {
          title: 'MetaMatrix → Red Hat Teiid & ModeShape (1998–2007)',
          text: 'Co-founder and EVP of Development at MetaMatrix (~1998), pioneering Enterprise Information Integration (EII) and model-driven virtual databases widely adopted across the U.S. DoD and intelligence community. Acquired by Red Hat in June 2007, where the codebase became open-source Teiid and ModeShape.',
          confidence: 'verified'
        },
        {
          title: 'Revelytix → Teradata Acquisition (2014)',
          text: 'Co-founder and CEO of Revelytix (Sparks/Cockeysville, MD), building Knoodl (an Amazon EC2 semantic wiki and OWL/RDF ontology registry used by DoD communities of interest) and Loom (Hadoop dataset management, provenance, and SQL/SPARQL/HiveQL/R analytics). Acquired by Teradata in July 2014 alongside Hadapt.',
          confidence: 'verified'
        },
        {
          title: 'Credited Across 8 W3C PROV Specifications',
          text: 'Officially credited on w3.org representing Revelytix across eight W3C Provenance Working Group documents: PROV-DM, PROV-O, PROV-N, PROV-AQ, PROV-Dictionary, PROV-Primer, PROV-Links, and PROV-Overview.',
          confidence: 'verified'
        },
        {
          title: 'Large Blended Family Legacy',
          text: 'Survived by wife Kathryn A. Lang (née Asam), mother Mara Dudrow (and husband Lou), seven children (Brooke Jones, Cara Morin, Meaghy Nacios, Michael Lang Jr., Samuel Lang, William Rogers, and late Leigh Rogers), and 16 grandchildren.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'journey-munster', 'dna-nw-germany', 'dna-bavaria-austria', 'dna-central-east', 'dna-netherlands', 'dna-munster'],
      chartNotes: 'PDF tree correctly shows Baltimore, MD and 04/04/1952. Full legal name confirmed as Michael Allen Lang via Evans Funeral Chapel / Tribute Archive. No standalone U.S. patents surfaced in Google Patents—his lasting technical legacy is open-source platforms and W3C standards.',
      sources: [
        { label: 'Evans Funeral Chapel — Michael Allen Lang (2021)', url: 'https://www.evansfuneralchapel.com/' },
        { label: 'Tribute Archive — Michael Allen Lang', url: 'https://www.tributearchive.com/' },
        { label: 'W3C PROV-DM Specification Credits', url: 'https://www.w3.org/TR/prov-dm/' },
        { label: 'Red Hat Acquires MetaMatrix (2007)', url: 'https://www.redhat.com/' },
        { label: 'Computerworld — Teradata Acquires Revelytix (2014)', url: 'https://www.computerworld.com/' },
        { label: 'CRN — Revelytix & Loom Coverage', url: 'https://www.crn.com/' }
      ]
    },
    {
      id: 'kathryn-asam',
      name: 'Kathryn A. Lang',
      maidenName: 'Asam',
      dates: 'Living',
      birthPlace: 'Maryland',
      branch: 'lang',
      generation: 1,
      status: 'verified',
      tagline: 'Wife of Michael Allen Lang at his passing in 2021',
      summary: 'Kathryn A. Lang (née Asam), wife of Michael Allen Lang in Sparks/Monkton, Maryland. Named in Michael Allen Lang\'s September 2021 obituary alongside their blended family.',
      tidbits: [
        {
          title: 'Sparks/Monkton Blended Family',
          text: 'Michael Allen Lang\'s 2021 obituary honors their blended family of seven children and 16 grandchildren in northern Baltimore County.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Tribute Archive — Michael Allen Lang Obituary (2021)', url: 'https://www.tributearchive.com/' }
      ]
    },

    // =========================================================================
    // GENERATION 2 — PATERNAL GRANDPARENTS, STEP-GRANDFATHER & GREAT-AUNTS/UNCLES
    // =========================================================================
    {
      id: 'robert-a-lang',
      name: 'Robert Allen Lang',
      nicknames: ['Robert A. Lang'],
      dates: 'Sept. 30, 1928 – Aug. 12, 2011',
      birthYear: 1928,
      deathYear: 2011,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Sarasota, Florida',
      branch: 'lang',
      generation: 2,
      status: 'verified',
      tagline: 'McDonogh School alumnus & VP of C.C. Lang & Son who conceived "Real Kool"—America\'s 1956 push-button aerosol soda concentrate',
      summary: 'Born September 30, 1928, in Baltimore, Maryland (DOB verified on his 1946 draft registration card, correcting the PDF chart\'s 1929), fourth and youngest child of Charles Gottlieb Lang and Genevieve I. "Jennie" Koenig; died August 12, 2011, in Sarasota, Florida, at age 82. Attended McDonogh School and served as Vice President of C.C. Lang & Son, Inc., where at age 27 he conceived the ambitious "Real Kool" aerosol fruit-drink concentrate. Married Mara Donovan c. 1950–51 (verified in the 1963 History of Walpole, NH) and resided along the Harford Road corridor in Glen Arm, Maryland.',
      tidbits: [
        {
          title: '1946 Draft Card Corrects DOB to Sept. 30, 1928 & Confirms McDonogh School',
          text: 'His primary October 1946 Selective Service registration card locks his exact birthdate as September 30, 1928 (not 1929), lists him as a student at Baltimore\'s prestigious McDonogh School, and documents him living at Glen Arm with father Charles G. Lang.',
          confidence: 'verified'
        },
        {
          title: '"Real Kool" Push-Button Soda Concentrate (May 1956)',
          text: 'Per Advertising Age (May 21, 1956, "Real Kool Spurts Across U.S. in Push Button Can"), VP Robert Lang conceived Real Kool around 1955—triggering C.C. Lang & Son\'s first-ever consumer ad campaign in its 75-year history. Designed with American Can Co., each 16-oz lithographed dome-top pressure can made ~18 glasses at ~39¢ ("less than 3¢ a glass") in 7 flavors: orange, grape, lemon-lime, cola, root beer, strawberry, and black cherry.',
          confidence: 'verified'
        },
        {
          title: '$500K–$2M National Rollout Cut Short',
          text: 'Working with Baltimore agency Marc Smith & Associates ("sight and sound of push button cans"), Real Kool launched in Miami, hit 43 markets by June 1956, and targeted 93 markets east of the Mississippi plus Canada ($500k initial budget, $2M projected for 1957). Its rapid disappearance coincided with president Charles G. Lang\'s sudden death 3 months later (Aug. 27, 1956) and industry-wide food-aerosol failures (sugar-clogged nozzles, acid/can corrosion, and 5¢ Kool-Aid competition).',
          confidence: 'strong-lead'
        },
        {
          title: 'Glen Arm / Harford Road Footprint',
          text: 'Appears in the 1930, 1940 (305 Northfield Pl.), and 1950 (Glenarm Rd.) federal censuses with his parents, and in later Maryland directory listings along the Harford Road corridor in Glen Arm (21057) before retiring to Sarasota, Florida.',
          confidence: 'verified'
        },
        {
          title: 'Multiple Namesake Traps Eliminated',
          text: 'Must not be confused with Spc. 5 Robert Allen Lang of Upperco/Carroll County, MD (d. Feb. 1976, age 22, son of Jacob O. Lang Jr.), Robert A. Lang of New Hyde Park, NY (1927–2011), Robert G. Lang of DeLand, FL (1926–2011), or WBAL anchor Robert Lang.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany', 'dna-bavaria-austria'],
      chartNotes: 'PDF tree listed 1929; primary 1946 Selective Service draft registration card corrects exact birth date to Sept. 30, 1928 (died Aug. 12, 2011 in Sarasota, FL). Marriage to Mara Donovan verbatim verified in A History of Walpole, New Hampshire (1963) and Cheshire County, NH estate deeds.',
      documents: [
        {
          file: 'sources/robert-a-lang-1946-draft.jpg',
          thumb: 'sources/thumbs/robert-a-lang-1946-draft.jpg',
          title: 'Robert Allen Lang — 1946 Draft Card (McDonogh School)',
          year: 1946,
          type: 'military',
          citation: 'U.S., World War II / Post-War Selective Service Registration Cards, Maryland (1946)',
          notes: 'Proves exact DOB Sept. 30, 1928 (correcting chart\'s 1929), full middle name Allen, Glen Arm residence, and student enrollment at McDonogh School.'
        },
        {
          file: 'sources/charles-g-lang-1930-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1930-census.jpg',
          title: 'Charles G. & Jennie Lang — 1930 U.S. Census (Baltimore, MD)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Baltimore, Maryland (309 Pontiac Ave.)',
          notes: 'Enumerates toddler Robert A. Lang in the 309 Pontiac Ave. household of Charles G. and Jennie Lang alongside siblings Elizabeth, Charles E. "Bud," and Charlotte.'
        },
        {
          file: 'sources/charles-g-lang-1940-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1940-census.jpg',
          title: 'Charles G. & Jennie Lang (305 Northfield Pl.) — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Baltimore, Maryland (305 Northfield Pl.)',
          notes: 'Shows 11-year-old Robert A. Lang living with parents Charles G. and Jennie Lang at 305 Northfield Place, Baltimore.'
        },
        {
          file: 'sources/charles-g-lang-1950-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1950-census.jpg',
          title: 'Charles G., Jennie & Robert A. Lang (Glen Arm Rd.) — 1950 U.S. Census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Baltimore County, Maryland (Glenarm Rd.)',
          notes: 'Enumerates Robert A. Lang with parents Charles G. and Jennie Lang on Glen Arm Road alongside two Latvian Displaced Persons household workers.'
        }
      ],
      sources: [
        { label: 'Ancestry U.S. Obituary Collection — Robert Allen Lang (Aug. 12, 2011)', url: 'https://www.ancestry.com/search/collections/7545/records/314305233' },
        { label: 'Selective Service Registration Card — Robert Allen Lang (1946)', url: 'https://www.ancestry.com/' },
        { label: 'Advertising Age, May 21, 1956 (Internet Archive)', url: 'https://archive.org/' },
        { label: 'German Marylanders — Charles Gottlieb Lang Family', url: 'https://www.germanmarylanders.org/' },
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' }
      ]
    },
    {
      id: 'mara-donovan',
      name: 'Mara Donovan',
      maidenName: 'Donovan',
      nicknames: ['Mara Donovan Dudrow', 'Mara Lang'],
      dates: 'Sept. 23, 1932 – July 31, 2023',
      birthYear: 1932,
      deathYear: 2023,
      birthPlace: 'New Jersey',
      deathPlace: 'Frederick, Maryland',
      branch: 'donovan',
      generation: 2,
      status: 'verified',
      tagline: 'Friends School \'50 lifelong Class Secretary, First & Franklin Presbyterian mainstay, and Homewood "Treasure Corner" leader',
      summary: 'Born September 23, 1932, in New Jersey to Frank Robert Donovan and Muriel Ethel Fischer. Grew up in South Orange, NJ (240 Thorndon St., 1940 Census) before moving to Roland Park, Baltimore (37 Club Rd., 1950 Census, steps from Friends School) with her divorced mother Muriel and brother Robert. Graduated from Friends School of Baltimore (Class of 1950), married Robert Allen Lang c. 1950–51, and raised Michael Allen Lang and his siblings. Around 1979–80 she married Louis A. "Lou" Dudrow for 43 years, passing away July 31, 2023, at age 90 in Frederick, Maryland—less than six months after Lou.',
      tidbits: [
        {
          title: '1940 South Orange, NJ → 1950 Roland Park, Baltimore (37 Club Rd.)',
          text: 'The 1940 Census places 7-year-old Mara at 240 Thorndon St., South Orange, NJ with both parents; by April 1950, she was 17 and living with divorced mother Muriel E. Donovan and older brother Robert (22) at 37 Club Rd., Roland Park—just blocks from Friends School of Baltimore as she graduated in the Class of 1950.',
          confidence: 'verified'
        },
        {
          title: 'Friends School of Baltimore Class of 1950 Secretary',
          text: 'Served for decades as Class Secretary for the Class of 1950 in Friends School\'s Collection magazine and supported alumni philanthropy including the Setting the Stage campaign.',
          confidence: 'verified'
        },
        {
          title: 'Heart of Homewood\'s "Treasure Corner"',
          text: 'At Homewood at Frederick (Spring House Estates), Mara energetically led and managed the volunteer-run "Treasure Corner" resale shop inside the Catoctin Country Store, raising funds for the Homewood Foundation Benevolent Fund.',
          confidence: 'verified'
        },
        {
          title: 'First & Franklin Presbyterian All Saints\' Roll',
          text: 'Longtime beloved members of Baltimore\'s historic First & Franklin Presbyterian Church (Mount Vernon), which memorialized Mara and Lou together with memorial flowers on its November 5, 2023 All Saints\' Day roll.',
          confidence: 'verified'
        },
        {
          title: 'Poignant Mirror of the Maternal Grandparents',
          text: 'Passed away July 31, 2023, fewer than six months after her husband of 43 years, Lou Dudrow (d. Feb. 2, 2023)—echoing maternal grandparents Joan Swanson Moag and John A. Moag Sr. dying 57 days apart in 2011.',
          confidence: 'verified'
        },
        {
          title: 'Walpole, NH Estate Co-Heir Deed & Father\'s 1975 Obituary',
          text: 'Named as "Mara Lang" in her father Frank R. Donovan\'s Sept. 28, 1975 Hartford Courant obituary, and recorded on Cheshire County, NH deeds as "MARA D. LANG, now Mara Dudrow, married, of Baltimore, Baltimore County, Maryland" co-signing the final joint warranty deed for mother Muriel E. Dayhoff\'s remaining 20.4-acre Ramsay Hill tract alongside brother Robert F. Donovan and sister Muriel D. Nicholas.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster', 'dna-netherlands', 'dna-england', 'dna-bavaria-austria', 'dna-central-east'],
      chartNotes: 'PDF tree DOB 09/23/1932 and New Jersey birthplace are 100% verified by the 1940 South Orange NJ Census, 1950 Roland Park Baltimore Census (37 Club Rd.), A History of Walpole, New Hampshire (1963), Frank R. Donovan\'s Sept. 28, 1975 Hartford Courant obituary, and Cheshire County, NH deeds.',
      documents: [
        {
          file: 'sources/frank-donovan-1940-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1940-census.jpg',
          title: 'Frank & Muriel Donovan & Mara (7) — 1940 U.S. Census (South Orange, NJ)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, South Orange, Essex County, New Jersey (240 Thorndon St.)',
          notes: 'Enumerates 7-year-old Mara Donovan living with parents Frank R. Donovan (Vice President, $5,000 income) and Muriel E. Donovan and older siblings Robert and Muriel.'
        },
        {
          file: 'sources/muriel-donovan-1950-census.jpg',
          thumb: 'sources/thumbs/muriel-donovan-1950-census.jpg',
          title: 'Muriel E. Donovan & Mara (17) — 1950 U.S. Census (37 Club Rd., Baltimore)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Baltimore, Maryland (37 Club Rd., Roland Park)',
          notes: 'Enumerates 17-year-old Mara Donovan living with divorced mother Muriel E. Donovan and brother Robert (22) in Roland Park, steps from Friends School.'
        }
      ],
      sources: [
        { label: 'Mara Dudrow Obituary — Frederick News-Post / Legacy (2023)', url: 'https://www.legacy.com/us/obituaries/fredericknewspost/name/mara-dudrow-obituary-1263764' },
        { label: '1940 South Orange, NJ & 1950 Baltimore, MD Federal Censuses', url: 'https://www.ancestry.com/' },
        { label: 'Cheshire County Registry of Deeds (NH) — Muriel E. Dayhoff Estate Deeds', url: 'https://www.nhdeeds.org/' },
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' },
        { label: 'Friends School of Baltimore Collection & In Memoriam (Issuu)', url: 'https://issuu.com/' },
        { label: 'First & Franklin Presbyterian Church Bulletins (2023)', url: 'https://www.firstfranklin.org/' },
        { label: 'Homewood Living Ministries — The Fireside', url: 'https://www.homewoodlivingministries.com/' }
      ]
    },
    {
      id: 'lou-dudrow',
      name: 'Louis A. "Lou" Dudrow',
      nicknames: ['Lou'],
      dates: '1924 – Feb. 2, 2023',
      birthYear: 1924,
      deathYear: 2023,
      birthPlace: 'Granville, Ohio',
      deathPlace: 'Frederick, Maryland',
      branch: 'donovan',
      generation: 2,
      status: 'verified',
      tagline: 'Denison \'45 grad, Naval Reserve officer, Maryland banking executive, and Mara Donovan\'s husband of 43 years',
      summary: 'Born in 1924 in Granville, Ohio, and died February 2, 2023, at age 98 in Frederick, Maryland. Married Mara Donovan c. 1979–80 and shared 43 years of marriage with her across Baltimore\'s First & Franklin Presbyterian community and Homewood at Frederick.',
      tidbits: [
        {
          title: 'Granville High School Science Whiz to Denison \'45',
          text: 'Earned Ohio state scholarship honors in chemistry and physics at Granville High School (Class of 1941), ran photoelectric demonstrations, led Hi-Y, and graduated from Denison University (Class of 1945, Lambda Chi Alpha fraternity).',
          confidence: 'verified'
        },
        {
          title: 'Naval Reserve Officer & Maryland Banker',
          text: 'Served as a U.S. Naval Reserve officer before building a corporate banking career in Maryland, appearing in late-1960s bank condition reports as a Maryland bank Secretary-Treasurer.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'First & Franklin Presbyterian Church Memorial Notice (Feb. 2023)', url: 'https://www.firstfranklin.org/' },
        { label: 'Denison Magazine Alumni Notes (Issuu)', url: 'https://issuu.com/' },
        { label: 'Granville & Maryland Historical Clips (NewspaperArchive)', url: 'https://newspaperarchive.com/' },
        { label: 'Homewood Living Ministries — The Fireside', url: 'https://www.homewoodlivingministries.com/' }
      ]
    },
    {
      id: 'charles-e-lang',
      name: 'Charles Edwin "Bud" Lang',
      nicknames: ['Bud'],
      dates: 'July 9, 1917 – Jan. 7, 2011',
      birthYear: 1917,
      deathYear: 2011,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Easton, Maryland',
      branch: 'lang',
      generation: 2,
      status: 'verified',
      tagline: 'Older brother of Robert A. Lang & patented inventor of the 1942 "Pickle pricker" (US2302701A)',
      summary: 'Born July 9, 1917, in Baltimore, Maryland, and died January 7, 2011, at age 93 in Easton on Maryland\'s Eastern Shore. Son of Charles Gottlieb Lang and Genevieve Koenig. Married Gertrude "Trudy" Garman (1920–2019) on August 29, 1942, celebrating 69 years of marriage and raising five children (Jane, Charlie, Mary, Peter, and late Richard). Buried at Loudon Park Cemetery.',
      tidbits: [
        {
          title: 'Patented Inventor of the "Pickle Pricker" (1942)',
          text: 'Filed U.S. Patent US2302701A ("Pickle pricker") on April 4, 1941, granted November 24, 1942, and assigned to C.C. Lang & Son, Inc. Some secondary histories mistakenly credit his father Charles Gottlieb Lang rather than Charles E. Lang.',
          confidence: 'verified'
        },
        {
          title: '69-Year Marriage & Eastern Shore Retirement',
          text: 'Raised his family in Baltimore County before retiring to Maryland\'s Eastern Shore with wife Trudy; laid to rest in the Lang family burial grounds at Loudon Park Cemetery.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'Keep Charles E. Lang credited strictly for US2302701A ("Pickle pricker"). Do NOT attribute C.C. Lang & Son\'s 1951 corporate patent US2536507A ("Agricultural picker and assorter") to him, as its individual inventor is unnamed in open snippets.',
      documents: [
        {
          file: 'sources/charles-g-lang-1930-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1930-census.jpg',
          title: 'Charles G. & Jennie Lang — 1930 U.S. Census (Baltimore, MD)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Baltimore, Maryland (309 Pontiac Ave.)',
          notes: 'Enumerates Charles E. "Bud" Lang in the 309 Pontiac Ave. Baltimore household of Charles G. and Jennie Lang.'
        }
      ],
      sources: [
        { label: 'U.S. Patent US2302701A — Pickle Pricker (Google Patents)', url: 'https://patents.google.com/patent/US2302701A/en' },
        { label: 'Eastern Shore Records — Charles Edwin Lang (Jan. 2011)', url: 'https://www.easternshorerecords.com/' },
        { label: 'Gertrude "Trudy" Garman Lang Obituary (Legacy, 2019)', url: 'https://www.legacy.com/' },
        { label: 'FamilySearch — Charles Edwin Lang', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'elizabeth-mary-lang',
      name: 'Elizabeth Mary Lang',
      dates: '1915 – 1963',
      birthYear: 1915,
      deathYear: 1963,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 2,
      status: 'verified',
      tagline: 'Eldest child of Charles Gottlieb Lang & Genevieve Koenig',
      summary: 'Born in 1915 in Baltimore, Maryland, and died in 1963 at age ~48. Eldest of the four children of pickle magnate Charles Gottlieb Lang and Genevieve I. "Jennie" Koenig.',
      tidbits: [
        {
          title: 'Eldest Sister of the C.C. Lang Generation',
          text: 'Enumerated alongside parents Charles Gottlieb Lang and Genevieve Koenig in the 1930 and 1940 Baltimore Federal Censuses.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse'],
      documents: [
        {
          file: 'sources/charles-g-lang-1930-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1930-census.jpg',
          title: 'Charles G. & Jennie Lang — 1930 U.S. Census (Baltimore, MD)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Baltimore, Maryland (309 Pontiac Ave.)',
          notes: 'Enumerates eldest daughter Elizabeth Mary Lang with parents Charles G. and Jennie Lang at 309 Pontiac Ave.'
        }
      ],
      sources: [
        { label: 'FamilySearch — Charles Gottlieb Lang Family', url: 'https://www.familysearch.org/' },
        { label: 'German Marylanders — Charles Gottlieb Lang', url: 'https://www.germanmarylanders.org/' }
      ]
    },
    {
      id: 'charlotte-lang-downey',
      name: 'Charlotte Emma Lang Downey',
      maidenName: 'Lang',
      nicknames: ['Charlotte E. Lang'],
      dates: '1922 – 1996',
      birthYear: 1922,
      deathYear: 1996,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 2,
      status: 'verified',
      tagline: 'Sister of Robert A. Lang; 1922 Baltimore birth certificate verifies full name Charlotte Emma Lang',
      summary: 'Born in 1922 in Baltimore, Maryland (full name Charlotte Emma Lang verified on her 1922 Baltimore Birth Certificate), and died in 1996. Third child of Charles Gottlieb Lang and Genevieve I. "Jennie" Koenig; married into the Downey family as recorded in Social Security NUMIDENT files.',
      tidbits: [
        {
          title: '1922 Baltimore Birth Certificate & NUMIDENT',
          text: 'Her 1922 Baltimore Birth Certificate verifies her full name as Charlotte Emma Lang, daughter of Charles Gottlieb Lang and Genevieve Koenig; she later appears as Charlotte Lang Downey in federal NUMIDENT vital records.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse'],
      documents: [
        {
          file: 'sources/charlotte-lang-1922-birth-cert.jpg',
          thumb: 'sources/thumbs/charlotte-lang-1922-birth-cert.jpg',
          title: 'Charlotte Emma Lang — 1922 Baltimore Birth Certificate',
          year: 1922,
          type: 'birth',
          citation: 'Baltimore City, Maryland Birth Certificate (1922)',
          notes: 'Primary birth registration for Charlotte Emma Lang, naming parents Charles Gottlieb Lang and Genevieve "Jennie" Koenig.'
        },
        {
          file: 'sources/charles-g-lang-1930-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1930-census.jpg',
          title: 'Charles G. & Jennie Lang — 1930 U.S. Census (Baltimore, MD)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Baltimore, Maryland (309 Pontiac Ave.)',
          notes: 'Enumerates Charlotte Lang in the 309 Pontiac Ave. Baltimore household of Charles G. and Jennie Lang.'
        }
      ],
      sources: [
        { label: 'Baltimore City Birth Certificate — Charlotte Emma Lang (1922)', url: 'https://www.ancestry.com/' },
        { label: 'FamilySearch — Charlotte E. Lang Downey', url: 'https://www.familysearch.org/' },
        { label: 'German Marylanders — Charles Gottlieb Lang', url: 'https://www.germanmarylanders.org/' }
      ]
    },
    {
      id: 'robert-donovan-1928',
      name: 'Robert F. "Bob" Donovan',
      nicknames: ['Bob Donovan', 'Robert Donovan'],
      dates: 'May 25, 1928 – June 9, 2020',
      birthYear: 1928,
      deathYear: 2020,
      birthPlace: 'New York / New Jersey area',
      deathPlace: 'Bozeman, Montana',
      branch: 'donovan',
      generation: 2,
      status: 'verified',
      tagline: 'Eldest brother of Mara Donovan; Baltimore-based executor of mother Muriel E. Dayhoff\'s 1965–66 NH estate who later settled in Big Sky / Bozeman, MT',
      summary: 'Born May 25, 1928, eldest child of Frank Robert Donovan and Muriel Ethel Fischer; died June 9, 2020, at age 92 in Bozeman, Montana (Dokken-Nelson Funeral Service). Raised in Maplewood (1930) and South Orange, NJ (1940) before moving to Roland Park, Baltimore (37 Club Rd., 1950 Census, age 22) with mother Muriel and sister Mara. Served as informant on his mother\'s April 20, 1965 NH death certificate and as Baltimore-based executor of her Walpole estate in 1965–66 before relocating to Big Sky, Gallatin County, Montana.',
      tidbits: [
        {
          title: 'Informant & Executor for Mother Muriel E. Dayhoff (1965–66)',
          text: 'Listed as informant ("Robert Donovan," Baltimore, MD) on Muriel\'s April 20, 1965 NH death certificate and licensed by Cheshire County Probate Court (Oct. 1, 1965 & Mar. 18, 1966) as "Robert F. Donovan, of Baltimore, Baltimore County, Maryland, executor under the will of Muriel E. Dayhoff, late of Walpole, New Hampshire," conveying Sparhawk Hill Farm ($30,000) and a 9.15-acre Ramsay Hill parcel ($14,000).',
          confidence: 'verified'
        },
        {
          title: 'Joint Warranty Deed Locks Big Sky / Bozeman, Montana Identity',
          text: 'The later joint warranty deed conveying the remaining 20.4 Walpole acres identifies him verbatim as "ROBERT F. DONOVAN, married, of Big Sky, Gallatin County, Montana"—100% confirming the exact-DOB (May 25, 1928 – June 9, 2020) Bozeman, Gallatin County obituary.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-bavaria-austria'],
      documents: [
        {
          file: 'sources/frank-donovan-1930-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1930-census.jpg',
          title: 'Frank R. & Muriel Donovan — 1930 U.S. Census (Maplewood, NJ)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Maplewood, Essex County, New Jersey',
          notes: 'Enumerates young Robert Donovan with parents Frank R. and Muriel Donovan and baby sister Muriel.'
        },
        {
          file: 'sources/frank-donovan-1940-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1940-census.jpg',
          title: 'Frank & Muriel Donovan & Mara (7) — 1940 U.S. Census (South Orange, NJ)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, South Orange, Essex County, New Jersey (240 Thorndon St.)',
          notes: 'Enumerates Robert Donovan with parents Frank and Muriel Donovan and sisters Muriel and Mara at 240 Thorndon St.'
        },
        {
          file: 'sources/muriel-donovan-1950-census.jpg',
          thumb: 'sources/thumbs/muriel-donovan-1950-census.jpg',
          title: 'Muriel E. Donovan & Mara (17) — 1950 U.S. Census (37 Club Rd., Baltimore)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Baltimore, Maryland (37 Club Rd., Roland Park)',
          notes: 'Enumerates Robert Donovan (age 22) living with divorced mother Muriel E. Donovan and sister Mara (17) at 37 Club Rd., Roland Park.'
        },
        {
          file: 'sources/muriel-dayhoff-1966-estate-deed.jpg',
          thumb: 'sources/thumbs/muriel-dayhoff-1966-estate-deed.jpg',
          title: 'Muriel E. Dayhoff Estate — 1966 Fiduciary Deed by Executor Robert F. Donovan',
          year: 1966,
          type: 'deed',
          citation: 'Cheshire County Registry of Deeds, NH (Vol. 748, p. 98, Mar. 1966)',
          notes: 'Fiduciary deed executed by Robert F. Donovan of Baltimore, MD as executor under the will of Muriel E. Dayhoff, late of Walpole, NH.'
        }
      ],
      sources: [
        { label: 'Cheshire County Registry of Deeds (NH) — Vol. 748 p. 98 & Fiduciary/Warranty Deeds', url: 'https://www.nhdeeds.org/' },
        { label: 'Dokken-Nelson Funeral Service / Tribute Archive — Robert F. Donovan (2020)', url: 'https://www.tributearchive.com/' },
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' }
      ]
    },
    {
      id: 'muriel-donovan-1929',
      name: 'Muriel Donovan Nicholas',
      maidenName: 'Donovan',
      dates: 'b. July 2, 1929',
      birthYear: 1929,
      birthPlace: 'New York / New Jersey area',
      branch: 'donovan',
      generation: 2,
      status: 'verified',
      tagline: 'Older sister of Mara Donovan; married Bayard Nicholas (Orange, NJ) & later resided in Ridgefield, CT',
      summary: 'Born July 2, 1929, second child of Frank Robert Donovan and Muriel Ethel Fischer. Named after her mother; married Bayard Nicholas and resided in Orange, New Jersey (where son Christopher B. Nicholas was born Feb. 18, 1955; d. Nov. 14, 2018, Hinesburg, VT). Primary Cheshire County, NH estate deeds later identify her as a co-heir living in Ridgefield, Fairfield County, Connecticut.',
      tidbits: [
        {
          title: 'Orange, NJ Family & Hinesburg, VT Son',
          text: 'Son Christopher B. Nicholas\'s November 2018 Legacy obituary (Hinesburg, VT, formerly of Orange, NJ) names his parents as "Bayard and Muriel (née Donavan) Nicholas."',
          confidence: 'verified'
        },
        {
          title: 'Ridgefield, CT Co-Heir on Mother\'s Walpole Estate Deed',
          text: 'Co-signed the final Cheshire County, NH joint warranty deed for Muriel E. Dayhoff\'s remaining 20.4 Ramsay Hill acres as "MURIEL D. NICHOLAS, single [crossed out \'married\'], of Ridgefield, Fairfield County, Connecticut" alongside siblings Robert F. Donovan and Mara Dudrow.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-bavaria-austria'],
      sources: [
        { label: 'Cheshire County Registry of Deeds (NH) — Joint Estate Warranty Deed', url: 'https://www.nhdeeds.org/' },
        { label: 'Legacy.com — Christopher B. Nicholas Obituary (Nov. 2018)', url: 'https://www.legacy.com/' },
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' }
      ]
    },
    {
      id: 'sonny-muhly',
      name: 'Edwin C. "Sonny" Muhly Jr.',
      nicknames: ['Sonny'],
      dates: '20th – 21st c.',
      birthPlace: 'Baltimore, Maryland',
      branch: 'muhly',
      generation: 2,
      status: 'verified',
      tagline: 'Late-era operator of Muhly\'s Gem Bakery at Lexington Market—carrying the 1855 bakery to ~165 years',
      summary: 'Later-generation Muhly descendant who, alongside wife Kathleen L. Muhly (d. January 2021), operated Muhly\'s Bakery Lexington Market, Inc. long after the 1113–1115 S. Charles Street flagship closed in the 1990s.',
      tidbits: [
        {
          title: 'Kept the 1855 Bakery Alive Into the 2020s (~165 Years!)',
          text: 'While Federal Hill\'s flagship became Mother\'s Federal Hill Grille in 1997, the Lexington Market stall (est. mid-1930s) survived 25+ extra years—receiving a Maryland Small Business COVID-19 Emergency Relief Grant in July 2020 before permanently closing c. 2020–21 ahead of the market\'s 2022 rebuild.',
          confidence: 'verified'
        },
        {
          title: 'Iconic Baltimore Cakes',
          text: 'Famous across generations for Federal Hill Cake (crumb-topped sheet cake with cream/custard middle layer) and Baltimore Peach Cake (yeasted sheet cake with sliced peaches and cinnamon sugar).',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Barranco Funeral Home — Kathleen L. Muhly Obituary (Jan. 2021)', url: 'https://www.barrancofuneralhome.com/' },
        { label: 'CBS Baltimore — Muhly\'s Bakery & Baltimore Peach Cake', url: 'https://www.cbsnews.com/baltimore/' },
        { label: 'SouthBMore — Former Muhly\'s / Mother\'s Federal Hill Site', url: 'https://www.southbmore.com/' }
      ]
    },

    // =========================================================================
    // GENERATION 3 — PATERNAL GREAT-GRANDPARENTS & REMARRIAGE SPOUSES
    // =========================================================================
    {
      id: 'charles-g-lang',
      name: 'Charles Gottlieb Lang',
      dates: 'Feb. 6, 1890 – Aug. 27, 1956',
      birthYear: 1890,
      deathYear: 1956,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 3,
      status: 'verified',
      tagline: 'Head of "the world\'s largest packers of pickles and sauerkraut" (~700 staff), Eakins art patron, $37,000 Guernsey breeder & Orioles box holder',
      summary: 'Born February 6, 1890, in Baltimore, Maryland, to Charles Conrad Lang and Elizabeth Kratz; died August 27, 1956, at Union Memorial Hospital, Baltimore, at age 66 (Baltimore Sun & Evening Sun obituaries Aug. 28, 1956; buried Loudon Park Cemetery; honored by Maryland House Resolution H.R. 63 on Mar. 13, 1957). Built his father\'s 1881 South Baltimore backyard pickle-wagon business into C.C. Lang & Son, Inc. (725 N. Haven St., incorporated 1934 for $300,000)—"the world\'s largest packers of pickles and sauerkraut," employing ~700 across MD, VA, SC, NC, NY, MI, and WI. Known for modesty and reserve, he was an active Lutheran, former youth baseball player with a Memorial Stadium Orioles box, fine-art collector lending to a $2.5M museum loan show alongside the Met and National Gallery, and champion Guernsey cattle breeder at Langvalley Farm (Glen Arm) with a second summer farm on the Choptank River near Cambridge, MD.',
      tidbits: [
        {
          title: '1930 Plant Acquisition → 1934 $300K Incorporation → 700-Employee Empire',
          text: 'Before buying the former Gelfand Manufacturing Co. 2-story, 20,000-sq-ft concrete plant with rail siding at 725 Haven St. (Orangeville) in Dec. 1930 (from Kraft-Phoenix Cheese Corp.), the firm operated at 28 E. Wheeling St. & 1122–26 Race St. with branches in Hall, NY, Preston, MD, and Milford, VA. Incorporated C.C. Lang & Son, Inc. on Apr. 4, 1934 ($300,000 capital: 3,000 shares @ $100 par) with brother-in-law Henry Wittich and George H. Myers—scaling to ~700 employees across MD, VA, SC, NC, NY, MI, and WI before its corporate charter was forfeited in Oct. 1969.',
          confidence: 'verified'
        },
        {
          title: 'Jan. 7, 1953 Six-Alarm Fire at Monument & Haven Sts. ("Fire and Snow")',
          text: 'Around 8:30 p.m. on Jan. 7, 1953 during a winter storm, a dramatic 6-alarm fire drew 36 Baltimore fire companies for 90 minutes, gutting one wing of the Monument & Haven Sts. pickle plant and slightly injuring three firemen—immortalized on page 34 of the Jan. 8, 1953 Baltimore Sun ("FIRE AND SNOW" / "PICKLE PLANT IS GUTTED BY 6-ALARM FIRE").',
          confidence: 'verified'
        },
        {
          title: '1953 Fremont, MI 87-Day Strike & Sixth Circuit Precedent (1954)',
          text: 'Following RWDSU-CIO Local 530\'s July 6, 1950 election and a 2.5-year NLRB ruling, workers struck the Fremont, MI plant on Aug. 11, 1953 (chronicled in the Nov. 5, 1953 Muskegon Chronicle). In NLRB v. C.C. Lang & Son, Inc., 102 N.L.R.B. 1667 (1953), enforced 212 F.2d 436 (6th Cir. Apr. 21, 1954), the Sixth Circuit established a frequently cited federal labor-law precedent on collective-bargaining impasse.',
          confidence: 'verified'
        },
        {
          title: 'World-Record $37,000 Guernsey Bull (Dec. 13, 1945 Evening Sun)',
          text: 'Per The Evening Sun (Dec. 13, 1945, p. 39), Charles G. Lang of Langvalley Farms, Glen Arm paid a world-record $37,000 (breaking the prior $35,000 Guernsey record) for the 2-year-old Guernsey bull Curtiss Franchester Levity Ace from Otto Schnering (Curtiss Candy Co., Chicago) and Charles B. Bolton (Franchester Farms, Cleveland). Also kept a second summer farm on the Choptank River near Cambridge, MD.',
          confidence: 'verified'
        },
        {
          title: 'Fine Art Patronage: Eakins\'s "Baby at Play" & 1949 $2.5M Loan Exhibition',
          text: 'Per the National Gallery of Art (nga.gov), Lang owned Thomas Eakins\'s masterpiece Baby at Play (bought Apr. 1946 from M. Knoedler & Co.; consigned back 1950). The March 12, 1949 Fort Worth Star-Telegram (p. 3) lists Charles G. Lang as a private lender to a $2,500,000 loan exhibition alongside the Metropolitan Museum, Boston MFA, National Gallery of Art, and Walters Art Gallery.',
          confidence: 'verified'
        },
        {
          title: 'Orioles Box, Lutheran Faith, 1950 Latvian D.P. Staff & MD House Resolution H.R. 63',
          text: 'His Aug. 28, 1956 Sun & Evening Sun obituaries recall his lifelong modesty, active Lutheran membership, youth baseball days, and Memorial Stadium Orioles box. Chairman of the Board at his death (sons Charles E. Lang President, Robert A. Lang VP), he was honored posthumously by Maryland House Resolution H.R. 63 (Mar. 13, 1957). The 1950 Census on Glenarm Rd. also records two Latvian Displaced Persons (D.P.) household workers; C.C. Lang & Son held 1951 corporate patent US2536507A ("Agricultural picker and assorter").',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany', 'dna-bavaria-austria'],
      chartNotes: 'PDF tree correctly lists Baltimore, MD and 1890. Dec. 13, 1945 Evening Sun verifies the $37,000 bull was a 2-year-old Guernsey bull (breaking the prior $35,000 Guernsey record) bought from Otto Schnering & Charles B. Bolton. Residential sequence: 309 Potomac/Pontiac Ave. (1926–30) → 305 Northfield Pl. (1940) → Langvalley Farm, Glen Arm Rd. (1942–56) + Choptank River farm near Cambridge, MD.',
      documents: [
        {
          file: 'sources/charles-g-lang-1956-sun-p34-obit.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1956-sun-p34-obit.jpg',
          title: 'Charles G. Lang — Aug. 28, 1956 Baltimore Sun Obituary (Page 34)',
          year: 1956,
          type: 'newspaper',
          citation: 'The Baltimore Sun, August 28, 1956, p. 34 (Newspapers.com)',
          notes: 'Front obituary detailing his death at Union Memorial Hospital (age 66), rise of C.C. Lang & Son into "the world\'s largest packers of pickles and sauerkraut" (~700 staff across 6 states), Orioles box, and farms in Glen Arm & on the Choptank River.'
        },
        {
          file: 'sources/charles-g-lang-1956-sun-p13-obit.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1956-sun-p13-obit.jpg',
          title: 'Charles G. Lang — Aug. 28, 1956 Baltimore Sun Obituary (Page 13 Continuation)',
          year: 1956,
          type: 'newspaper',
          citation: 'The Baltimore Sun, August 28, 1956, p. 13 (Newspapers.com)',
          notes: 'Continuation detailing surviving family (wife Jennie, sons Charles E. Lang President & Robert A. Lang VP, daughters), Lutheran faith, and Loudon Park Cemetery burial.'
        },
        {
          file: 'sources/charles-g-lang-1956-eveningsun-obit.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1956-eveningsun-obit.jpg',
          title: 'Charles Gottlieb Lang — Aug. 28, 1956 Baltimore Evening Sun Obituary',
          year: 1956,
          type: 'newspaper',
          citation: 'The Evening Sun (Baltimore), August 28, 1956, p. 4 (Newspapers.com)',
          notes: 'Evening Sun tribute noting his modest, reserved temperament, transition from Chairman of the Board, prize purebred cattle at Langvalley Farm, and summer farm on the Choptank River near Cambridge, MD.'
        },
        {
          file: 'sources/cc-lang-1930-gelfand-plant-purchase.jpg',
          thumb: 'sources/thumbs/cc-lang-1930-gelfand-plant-purchase.jpg',
          title: 'C. C. Lang & Son Buys 725 Haven St. Plant — Dec. 5, 1930 Baltimore Sun',
          year: 1930,
          type: 'newspaper',
          citation: 'The Baltimore Sun, December 5, 1930, p. 19 (Newspapers.com)',
          notes: 'Reports acquisition of the former Gelfand Manufacturing Co. 2-story, 20,000-sq-ft concrete plant at 725 Haven St. (Orangeville) with railroad siding from Kraft-Phoenix Cheese Corp.; lists earlier sites (28 E. Wheeling St., 1122–26 Race St.) and branches in Hall, NY, Preston, MD, and Milford, VA.'
        },
        {
          file: 'sources/cc-lang-1934-incorporation.jpg',
          thumb: 'sources/thumbs/cc-lang-1934-incorporation.jpg',
          title: 'C. C. Lang & Son, Inc. ($300,000 Incorporation) — April 4, 1934 Baltimore Sun',
          year: 1934,
          type: 'newspaper',
          citation: 'The Baltimore Sun, April 4, 1934, p. 20 (Newspapers.com)',
          notes: 'Incorporation notice for C. C. Lang & Son, Inc. by Charles G. Lang, brother-in-law Henry Wittich, and George H. Myers with $300,000 capital stock (3,000 shares @ $100 par).'
        },
        {
          file: 'sources/charles-g-lang-1945-guernsey-bull.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1945-guernsey-bull.jpg',
          title: 'Charles G. Lang Buys World-Record $37,000 Guernsey Bull — Dec. 13, 1945 Evening Sun',
          year: 1945,
          type: 'newspaper',
          citation: 'The Evening Sun (Baltimore), December 13, 1945, p. 39 (Newspapers.com)',
          notes: 'Confirms Langvalley Farms (Glen Arm) paid a world-record $37,000 for a 2-year-old Guernsey bull (beating prior $35,000 Guernsey mark) from Otto Schnering (Curtiss Candy Co.) and Charles B. Bolton (Franchester Farms).'
        },
        {
          file: 'sources/charles-g-lang-1949-art-loan.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1949-art-loan.jpg',
          title: 'Charles G. Lang Private Art Lender ($2.5M Loan Show) — March 12, 1949 Star-Telegram',
          year: 1949,
          type: 'newspaper',
          citation: 'Fort Worth Star-Telegram, March 12, 1949, p. 3 (Newspapers.com)',
          notes: 'Lists Charles G. Lang as private fine-art lender to a $2,500,000 loan exhibition alongside the Metropolitan Museum, Boston MFA, National Gallery of Art, and Walters Art Gallery.'
        },
        {
          file: 'sources/cc-lang-1953-fire-photo.jpg',
          thumb: 'sources/thumbs/cc-lang-1953-fire-photo.jpg',
          title: '\'Fire and Snow\' — Jan. 8, 1953 C. C. Lang & Son Pickle Plant Fire Photo',
          year: 1953,
          type: 'newspaper',
          citation: 'The Baltimore Sun, January 8, 1953, p. 34 (Newspapers.com)',
          notes: 'Dramatic press photograph titled "FIRE AND SNOW" showing firemen battling the Jan. 7, 1953 six-alarm winter blaze at C.C. Lang & Son\'s Monument & Haven Sts. plant.'
        },
        {
          file: 'sources/cc-lang-1953-six-alarm-fire.jpg',
          thumb: 'sources/thumbs/cc-lang-1953-six-alarm-fire.jpg',
          title: 'C. C. Lang Pickle Plant Gutted by 6-Alarm Fire — Jan. 8, 1953 Baltimore Sun',
          year: 1953,
          type: 'newspaper',
          citation: 'The Baltimore Sun, January 8, 1953, p. 34 (Newspapers.com)',
          notes: 'Full report ("PICKLE PLANT IS GUTTED BY 6-ALARM FIRE"): 36 fire companies fought 1.5 hours starting ~8:30 p.m. Jan. 7, 1953; one wing gutted, 3 firemen slightly injured.'
        },
        {
          file: 'sources/cc-lang-1953-fremont-strike.jpg',
          thumb: 'sources/thumbs/cc-lang-1953-fremont-strike.jpg',
          title: 'C. C. Lang Fremont, MI Plant Strike & NLRB History — Nov. 5, 1953 Muskegon Chronicle',
          year: 1953,
          type: 'newspaper',
          citation: 'The Muskegon Chronicle (MI), November 5, 1953, p. 45 (Newspapers.com)',
          notes: 'Details RWDSU-CIO Local 530\'s July 6, 1950 NLRB election, 2.5-year NLRB ruling, and Aug. 11, 1953 strike at C.C. Lang & Son\'s Fremont, Michigan plant.'
        },
        {
          file: 'sources/charles-g-lang-headstone.jpg',
          thumb: 'sources/thumbs/charles-g-lang-headstone.jpg',
          title: 'Charles Gottlieb Lang (1890–1956) — Headstone Photograph',
          year: 1956,
          type: 'photo',
          citation: 'Loudon Park Cemetery, Baltimore, Maryland',
          notes: 'Headstone verifying Charles Gottlieb Lang (Feb. 6, 1890 – Aug. 27, 1956) at Loudon Park Cemetery.'
        },
        {
          file: 'sources/charlotte-lang-1922-birth-cert.jpg',
          thumb: 'sources/thumbs/charlotte-lang-1922-birth-cert.jpg',
          title: 'Charlotte Emma Lang — 1922 Baltimore Birth Certificate',
          year: 1922,
          type: 'birth',
          citation: 'Baltimore City, Maryland Birth Certificate (1922)',
          notes: 'Lists Charles Gottlieb Lang and Genevieve Koenig as parents of daughter Charlotte Emma Lang.'
        },
        {
          file: 'sources/charles-g-lang-1930-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1930-census.jpg',
          title: 'Charles G. & Jennie Lang — 1930 U.S. Census (Baltimore, MD)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Baltimore, Maryland (309 Pontiac Ave.)',
          notes: 'Enumerates Charles G. and Jennie Lang with all four children (Elizabeth, Charles E., Charlotte, and Robert) at 309 Pontiac Ave.'
        },
        {
          file: 'sources/charles-g-lang-1940-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1940-census.jpg',
          title: 'Charles G. & Jennie Lang (305 Northfield Pl.) — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Baltimore, Maryland (305 Northfield Pl.)',
          notes: 'Enumerates the Charles G. Lang family at 305 Northfield Place, Baltimore.'
        },
        {
          file: 'sources/charles-g-lang-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1942-wwii-draft.jpg',
          title: 'Charles Gottlieb Lang — 1942 WWII Draft Card (Glen Arm, MD)',
          year: 1942,
          type: 'military',
          citation: 'U.S., World War II Draft Registration Cards (Old Man\'s Draft, 1942), Baltimore County, MD',
          notes: 'Verifies Feb. 6, 1890 Baltimore birth, Glenarm, MD residence, and C.C. Lang & Son business leadership.'
        },
        {
          file: 'sources/charles-g-lang-1950-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1950-census.jpg',
          title: 'Charles G., Jennie & Robert A. Lang (Glen Arm Rd.) — 1950 U.S. Census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Baltimore County, Maryland (Glenarm Rd.)',
          notes: 'Shows Charles G., Jennie, and Robert A. Lang on Glen Arm Road alongside two Latvian Displaced Persons household workers.'
        }
      ],
      sources: [
        { label: 'Baltimore Sun — 725 Haven St. Plant Purchase (Dec. 5, 1930, p. 19)', url: 'https://www.newspapers.com/image/373478135/' },
        { label: 'Baltimore Sun — C. C. Lang & Son $300K Incorporation (Apr. 4, 1934, p. 20)', url: 'https://www.newspapers.com/image/373828184/' },
        { label: 'Evening Sun — World-Record $37,000 Guernsey Bull (Dec. 13, 1945, p. 39)', url: 'https://www.newspapers.com/image/369688565/' },
        { label: 'Fort Worth Star-Telegram — $2.5M Loan Art Collection (Mar. 12, 1949, p. 3)', url: 'https://www.newspapers.com/image/637922621/' },
        { label: 'Baltimore Sun — 6-Alarm Pickle Plant Fire Photo & Report (Jan. 8, 1953, p. 34)', url: 'https://www.newspapers.com/image/373684529/' },
        { label: 'Muskegon Chronicle — Fremont, MI Plant Strike & NLRB (Nov. 5, 1953, p. 45)', url: 'https://www.newspapers.com/image/1078402080/' },
        { label: 'National Gallery of Art — Baby at Play Provenance', url: 'https://www.nga.gov/' },
        { label: 'NLRB v. C.C. Lang & Son, 212 F.2d 436 (Justia)', url: 'https://law.justia.com/' },
        { label: 'Baltimore Museum of Industry — C.C. Lang & Son', url: 'https://www.thebmi.org/' },
        { label: 'Maryland Historical Trust — BA-1920 (5606 Glen Arm Rd)', url: 'https://mht.maryland.gov/' },
        { label: 'Google Patents — US2536507A (Corporate Assignee)', url: 'https://patents.google.com/patent/US2536507A/en' }
      ]
    },
    {
      id: 'genevieve-koenig',
      name: 'Genevieve I. "Jennie" Koenig',
      maidenName: 'Koenig',
      nicknames: ['Jennie'],
      dates: 'May 1, 1891 – Apr. 25, 1983',
      birthYear: 1891,
      deathYear: 1983,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 3,
      status: 'verified',
      tagline: 'Wife of Charles Gottlieb Lang who outlived him by 27 years; daughter of William F. Koenig & Mary Jenny Kummer',
      summary: 'Born May 1, 1891, in Baltimore, Maryland, daughter of William Frederick Koenig and Mary Jenny Kummer (verified via 1900 & 1910 Baltimore Censuses); died April 25, 1983, at age 91 in Baltimore. Married industrialist Charles Gottlieb Lang around 1914 and raised Elizabeth Mary (1915), Charles Edwin "Bud" (1917), Charlotte Emma (1922), and Robert Allen (1928). Outlived Charles by 27 years and is buried alongside him in Loudon Park Cemetery, Baltimore.',
      tidbits: [
        {
          title: '27 Years as Family Matriarch After 1956',
          text: 'Survived Charles Gottlieb Lang by nearly three decades, witnessing the post-1956 winding down of C.C. Lang & Son and the birth of grandchildren including Michael Allen Lang.',
          confidence: 'verified'
        },
        {
          title: 'Buried at Loudon Park Cemetery & Sisters Confirmed (1983 Sun Obit)',
          text: 'Her April 27, 1983 Baltimore Sun obituary (p. 47) and headstone at Loudon Park Cemetery confirm exact vital dates (May 1, 1891 – April 25, 1983), surviving children Charles, Charlotte Downey, and Robert, and surviving sisters Alverta Narer and Lillian Braun.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'Exact vital dates (May 1, 1891 – Apr. 25, 1983) locked via headstone photograph and April 27, 1983 Baltimore Sun obituary; parents verified via 1900 & 1910 Baltimore Censuses as William Frederick Koenig & Mary Jenny Kummer.',
      documents: [
        {
          file: 'sources/jennie-koenig-lang-1983-sun-obit.jpg',
          thumb: 'sources/thumbs/jennie-koenig-lang-1983-sun-obit.jpg',
          title: 'Jennie (Koenig) Lang — April 27, 1983 Baltimore Sun Obituary',
          year: 1983,
          type: 'newspaper',
          citation: 'The Baltimore Sun, April 27, 1983, p. 47 (Newspapers.com)',
          notes: 'Confirms death April 25, 1983, interment at Loudon Park Cemetery, children Charles, Charlotte Downey, and Robert, and sisters Alverta Narer and Lillian Braun.'
        },
        {
          file: 'sources/jennie-koenig-lang-headstone.jpg',
          thumb: 'sources/thumbs/jennie-koenig-lang-headstone.jpg',
          title: 'Genevieve \'Jennie\' Koenig Lang (1891–1983) — Headstone Photograph',
          year: 1983,
          type: 'photo',
          citation: 'Loudon Park Cemetery, Baltimore, Maryland',
          notes: 'Headstone confirming exact lifespan May 1, 1891 – April 25, 1983 for Genevieve "Jennie" Koenig Lang.'
        },
        {
          file: 'sources/william-koenig-1900-census.jpg',
          thumb: 'sources/thumbs/william-koenig-1900-census.jpg',
          title: 'William F. & Mary J. Koenig — 1900 U.S. Census (Baltimore, MD)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Baltimore, Maryland',
          notes: 'Enumerates young Jennie Koenig (b. May 1891) in the household of parents William F. Koenig and Mary Jenny (Kummer) Koenig.'
        },
        {
          file: 'sources/william-koenig-1910-census.jpg',
          thumb: 'sources/thumbs/william-koenig-1910-census.jpg',
          title: 'William F. & Mary J. Koenig — 1910 U.S. Census (Baltimore, MD)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Baltimore, Maryland',
          notes: 'Shows Jennie Koenig living with parents William F. and Mary J. Koenig in Baltimore shortly before her marriage to Charles G. Lang.'
        },
        {
          file: 'sources/charlotte-lang-1922-birth-cert.jpg',
          thumb: 'sources/thumbs/charlotte-lang-1922-birth-cert.jpg',
          title: 'Charlotte Emma Lang — 1922 Baltimore Birth Certificate',
          year: 1922,
          type: 'birth',
          citation: 'Baltimore City, Maryland Birth Certificate (1922)',
          notes: 'Names Genevieve Koenig as mother of daughter Charlotte Emma Lang.'
        },
        {
          file: 'sources/charles-g-lang-1930-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1930-census.jpg',
          title: 'Charles G. & Jennie Lang — 1930 U.S. Census (Baltimore, MD)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Baltimore, Maryland (309 Pontiac Ave.)',
          notes: 'Enumerates Jennie Lang with husband Charles G. Lang and all four children at 309 Pontiac Ave.'
        },
        {
          file: 'sources/charles-g-lang-1940-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1940-census.jpg',
          title: 'Charles G. & Jennie Lang (305 Northfield Pl.) — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Baltimore, Maryland (305 Northfield Pl.)',
          notes: 'Enumerates Jennie and Charles G. Lang at 305 Northfield Place, Baltimore.'
        },
        {
          file: 'sources/charles-g-lang-1950-census.jpg',
          thumb: 'sources/thumbs/charles-g-lang-1950-census.jpg',
          title: 'Charles G., Jennie & Robert A. Lang (Glen Arm Rd.) — 1950 U.S. Census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Baltimore County, Maryland (Glenarm Rd.)',
          notes: 'Shows Jennie Lang with Charles G. and Robert A. Lang on Glen Arm Road.'
        }
      ],
      sources: [
        { label: 'Baltimore Sun Obituary — Jennie (Koenig) Lang (Apr. 27, 1983, p. 47)', url: 'https://www.newspapers.com/image/377525163/?article=8432d5bd-2cb6-44e8-b7b0-cc91c8fbefa3' },
        { label: 'Loudon Park Cemetery Headstone — Genevieve Koenig Lang (1891–1983)', url: 'https://www.ancestry.com/' },
        { label: '1900 & 1910 Baltimore Federal Censuses (William F. Koenig)', url: 'https://www.ancestry.com/' },
        { label: 'FamilySearch — Genevieve I. "Jennie" Koenig Lang', url: 'https://www.familysearch.org/' },
        { label: 'German Marylanders — Charles Gottlieb Lang Family', url: 'https://www.germanmarylanders.org/' }
      ]
    },
    {
      id: 'frank-robert-donovan',
      name: 'Frank Robert Donovan',
      nicknames: ['Frank R. Donovan'],
      dates: 'June 6, 1906 – Sept. 26, 1975',
      birthYear: 1906,
      deathYear: 1975,
      birthPlace: 'New York, New York',
      deathPlace: 'Norwalk, Connecticut',
      branch: 'donovan',
      generation: 3,
      status: 'verified',
      tagline: 'Two-time Oscar-winning RKO short-subjects producer, Pathé News VP & author of 32 history books; father of Mara Donovan',
      summary: 'Born June 6, 1906, in New York City, son of Frank Timothy Donovan (b. MA) and Margaret Charlotte "Lottie" O\'Donnell (b. NY)—proven by the 1910 Manhattan Census (West 146th St.). Died September 26, 1975, at Norwalk Hospital (res. 15 Glory Rd., Weston, CT; CT Death File #18344). Began as a New York ad copywriter (VP at age 20) and Wall Street Magazine business manager before becoming Vice President of Pathé News Inc. and an RKO short-subjects producer who won TWO Academy Awards in a single year (Dionne Quintuplets & Information Please), later producing GM and Chrysler PR films and freelancing from 1958 as the author of 32 books. Married Muriel Ethel Fischer Dec. 25, 1925 (bearing Robert, Muriel, and Mara) and 2nd wife Gwendolyn "Joan" Orner Nov. 15, 1947 in Stamford, CT (bearing Lt. Michael, USN, and Kevin).',
      tidbits: [
        {
          title: 'Two Academy Awards in One Year at RKO & 32 Published Books',
          text: 'His Sept. 27, 1975 Danbury News-Times (p. 8) and Oct. 2, 1975 Ridgefield Press (p. 2) obituaries chronicle a dazzling media arc: NY ad copywriter → agency VP at age 20 → Wall Street Magazine business manager → Pathé News VP → RKO short-subjects producer winning TWO Academy Awards in a single year (Dionne Quintuplets & Information Please) → GM/Chrysler PR film producer → full-time freelance writer from 1958, authoring 32 books across American Heritage, Horizon, and Dodd, Mead (The Vikings, Ironclads of the Civil War, Mr. Lincoln\'s Proclamation, Never on a Broomstick).',
          confidence: 'verified'
        },
        {
          title: 'Filming the Dionne Quintuplets at −20°F (Jan. 30, 1938 Baltimore Sun)',
          text: 'The January 30, 1938 Baltimore Sun (p. 40) profiled his sub-zero RKO Pathé News shoot in Ontario: "First the cameras froze, then the microphones and finally the film. Production Manager Frank Donovan learned that even ink in a fountain pen can turn to black ice."',
          confidence: 'verified'
        },
        {
          title: 'Pathé News Inc. VP Confirmed on 1940 WWII Draft Card',
          text: 'His primary October 1940 WWII Draft Registration Card lists employer "Pathé News Inc., 35 West 45th St., NYC" (confirming his role co-producing 1939\'s Television: An RCA Presentation and newsreel specials), while the April 1940 South Orange, NJ Census (240 Thorndon St.) lists him as Vice President earning $5,000/year.',
          confidence: 'verified'
        },
        {
          title: '1975 Danbury, Ridgefield & Hartford Obituaries Lock Family Roster',
          text: 'Died Sept. 26, 1975 at Norwalk Hospital (res. 15 Glory Rd., Weston, CT); his 1975 Connecticut obituaries explicitly name wife "Joan Douglas" (Joan Douglas-Donovan), daughters "Mrs. Muriel Nicholas" and "Mrs. Mara Lang" (Baltimore), and sons Robert (Baltimore), Lt. Michael (USN), and Kevin (Weston).',
          confidence: 'verified'
        },
        {
          title: '1910 Manhattan Census Resolves Parents Conflict',
          text: 'The 1910 U.S. Census on West 146th St., Manhattan (Frank T. Donovan 26 b. MA, Lottie 30 b. NY, son Frank 4 b. NY, mother-in-law Sarah J. O\'Donnell 59) proves his parents were Frank Timothy Donovan × Margaret Charlotte "Lottie" O\'Donnell—definitively ruling out the earlier FamilySearch John Q. Donovan × Naomi DeGraw conflation.',
          confidence: 'verified'
        },
        {
          title: 'Christmas Day Wedding (1925) & 1947 Remarriage to a Rockette',
          text: 'Married Muriel Ethel Fischer on December 25, 1925 (NYC Marriage License Index), then married former Radio City Music Hall Rockette & Follies-Bergere dancer Gwendolyn "Joan" Orner on November 15, 1947 in Stamford, CT.',
          confidence: 'verified'
        },
        {
          title: 'Namesake Conflations Explicitly Eliminated',
          text: 'Distinct from older NYC filmmaker Frank P. Donovan (1892–1969, Siege), White House press secretary Gertrude "Gerry" Burch van der Heuvel (1918–2009), and FamilySearch\'s unrelated John Q. Donovan × Naomi DeGraw pair.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster', 'dna-england'],
      chartNotes: 'Both prior open mysteries are 100% resolved by primary records: (1) the 1910 Manhattan Census confirms the PDF chart\'s Frank Timothy Donovan × Lottie O\'Donnell parents (ruling out John Q. Donovan × Naomi DeGraw); (2) his 1940 WWII Draft Card (Pathé News Inc.) and Sept.–Oct. 1975 Danbury News-Times / Ridgefield Press / Hartford Courant obituaries (naming "Mrs. Mara Lang" of Baltimore, two Academy Awards at RKO, and 32 books) lock his full biography.',
      documents: [
        {
          file: 'sources/frank-donovan-1975-danbury-obit.jpg',
          thumb: 'sources/thumbs/frank-donovan-1975-danbury-obit.jpg',
          title: 'Frank R. Donovan — Sept. 27, 1975 Danbury News-Times Obituary (2 Academy Awards)',
          year: 1975,
          type: 'newspaper',
          citation: 'The News-Times (Danbury, CT), Sept. 27, 1975, p. 8 (Newspapers.com)',
          notes: 'Chronicles his full career from NY ad copywriter (VP at 20) & Wall Street Magazine mgr. to Pathé News VP, two-time Academy Award-winning RKO short-subjects producer (Dionne Quintuplets & Information Please), GM/Chrysler PR films, and author of 32 books.'
        },
        {
          file: 'sources/frank-donovan-1975-ridgefield-obit.jpg',
          thumb: 'sources/thumbs/frank-donovan-1975-ridgefield-obit.jpg',
          title: 'Frank R. Donovan — Oct. 2, 1975 Ridgefield Press Obituary (Names Mara Lang)',
          year: 1975,
          type: 'newspaper',
          citation: 'The Ridgefield Press (CT), Oct. 2, 1975, p. 2 (Newspapers.com)',
          notes: 'Reports Sept. 26, 1975 death at Norwalk Hospital (res. 15 Glory Rd., Weston) and lists wife Joan Douglas, daughters Mrs. Muriel Nicholas & Mrs. Mara Lang (Baltimore), and sons Robert (Baltimore), Lt. Michael (USN), and Kevin (Weston).'
        },
        {
          file: 'sources/frank-donovan-1910-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1910-census.jpg',
          title: 'Frank T. & Lottie Donovan — 1910 U.S. Census (Manhattan, NY)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Manhattan, New York (West 146th St.)',
          notes: 'Proves 4-year-old Frank R. Donovan (b. NY) was the son of Frank T. Donovan (26, b. MA) and Lottie O\'Donnell (30, b. NY), living with grandmother Sarah J. O\'Donnell (59).'
        },
        {
          file: 'sources/donovan-fischer-1925-nyc-marriage-index.jpg',
          thumb: 'sources/thumbs/donovan-fischer-1925-nyc-marriage-index.jpg',
          title: 'Frank Donovan & Muriel Fischer — 1925 NYC Marriage License Index',
          year: 1925,
          type: 'marriage',
          citation: 'New York City Marriage License Index (Dec. 1925)',
          notes: 'Primary NYC marriage license index linking Frank Robert Donovan and Muriel Ethel Fischer for their Dec. 25, 1925 wedding.'
        },
        {
          file: 'sources/frank-donovan-1930-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1930-census.jpg',
          title: 'Frank R. & Muriel Donovan — 1930 U.S. Census (Maplewood, NJ)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Maplewood, Essex County, New Jersey',
          notes: 'Lists Frank R. Donovan as an Advertising Salesman living with wife Muriel and children Robert and Muriel.'
        },
        {
          file: 'sources/frank-donovan-1940-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1940-census.jpg',
          title: 'Frank & Muriel Donovan & Mara (7) — 1940 U.S. Census (South Orange, NJ)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, South Orange, Essex County, New Jersey (240 Thorndon St.)',
          notes: 'Shows Frank R. Donovan as Vice President ($5,000 income) with wife Muriel and children Robert, Muriel, and Mara (7).'
        },
        {
          file: 'sources/frank-donovan-1940-wwii-draft.jpg',
          thumb: 'sources/thumbs/frank-donovan-1940-wwii-draft.jpg',
          title: 'Frank Robert Donovan — 1940 WWII Draft Card (Pathé News Inc.)',
          year: 1940,
          type: 'military',
          citation: 'U.S., World War II Draft Registration Cards (Oct. 1940), South Orange, NJ',
          notes: 'Smoking-gun employer proof: names "Pathé News Inc., 35 West 45th St., NYC" and confirms June 6, 1906 NYC birth.'
        }
      ],
      sources: [
        { label: 'Baltimore Sun Feature — Frank Donovan Filming Dionne Quints at −20°F (Jan. 30, 1938, p. 40)', url: 'https://www.newspapers.com/image/374038827/' },
        { label: 'Danbury News-Times Obituary — Frank R. Donovan (Sept. 27, 1975, p. 8)', url: 'https://www.newspapers.com/image/1316572472/?article=924d0404-4bd6-4be7-a0bb-fac7883a6db1' },
        { label: 'Ridgefield Press Obituary — Frank R. Donovan (Oct. 2, 1975, p. 2)', url: 'https://www.newspapers.com/image/1301263645/?article=bd14df12-3a4e-4c8f-9ddd-bdeca7bca5b6' },
        { label: '1910 Manhattan, 1930 Maplewood & 1940 South Orange Censuses + 1940 WWII Draft Card', url: 'https://www.ancestry.com/' },
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' },
        { label: 'National Film Preservation Foundation — Pathé News', url: 'https://www.filmpreservation.org/' },
        { label: 'American Heritage — Frank R. Donovan Bibliography', url: 'https://www.americanheritage.com/' },
        { label: 'AuthorAndBookInfo — Frank Robert Donovan (1906–1975)', url: 'https://www.authorandbookinfo.com/' }
      ]
    },
    {
      id: 'gwendolyn-joan-orner',
      name: 'Gwendolyn Joan "Joan" Orner',
      maidenName: 'Orner',
      nicknames: ['Joan Donovan', 'Joan Douglas-Donovan'],
      dates: 'June 3, 1914 – May 24, 2003',
      birthYear: 1914,
      deathYear: 2003,
      birthPlace: 'Garden City, Kansas',
      deathPlace: 'Dawsonville, Georgia',
      branch: 'donovan',
      generation: 3,
      status: 'verified',
      tagline: 'Radio City Music Hall Rockette & Follies-Bergere dancer; verified 2nd wife of Frank Robert Donovan (m. Nov. 15, 1947, Stamford, CT)',
      summary: 'Born June 3, 1914, in Garden City, Kansas, to Willis Byron Orner and Lillian Grace Hutchison; died May 24, 2003, at age 88 in Dawsonville, Georgia. Verified second wife of Frank Robert Donovan (1906–1975)—married November 15, 1947, in Stamford, Connecticut—living in Hempstead, Nassau County, NY (1950 Census) and 15 Glory Rd., Weston, CT, and raising sons Lt. Michael Donovan (USN; later Key Largo, FL) and Kevin Donovan (Dawsonville, GA).',
      tidbits: [
        {
          title: 'Rockettes, Paris Follies-Bergere & WWII Egypt',
          text: 'Per her May 2003 obituary (GenealogyBuff / Atlanta Journal-Constitution), she performed professionally with the Rockettes at Radio City Music Hall (home of RKO!), at the Follies-Bergere Theater in Paris, and entertained British troops in Alexandria, Egypt, during World War II.',
          confidence: 'verified'
        },
        {
          title: 'Verified Half-Uncles of Michael Allen Lang',
          text: 'Frank R. Donovan\'s 1975 Danbury News-Times and Ridgefield Press obituaries confirm her marriage ("Joan Douglas") and name all five children together: Robert, Mrs. Muriel Nicholas, Mrs. Mara Lang, Lt. Michael (USN), and Kevin—locking Michael and Kevin Donovan as Mara\'s younger half-brothers.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/frank-donovan-1975-ridgefield-obit.jpg',
          thumb: 'sources/thumbs/frank-donovan-1975-ridgefield-obit.jpg',
          title: 'Frank R. Donovan — Oct. 2, 1975 Ridgefield Press Obituary (Names Joan Douglas)',
          year: 1975,
          type: 'newspaper',
          citation: 'The Ridgefield Press (CT), Oct. 2, 1975, p. 2 (Newspapers.com)',
          notes: 'Names surviving wife Joan Douglas at 15 Glory Rd., Weston, CT alongside sons Lt. Michael (USN) and Kevin and stepchildren Robert, Muriel Nicholas, and Mara Lang.'
        }
      ],
      sources: [
        { label: 'Ridgefield Press — Frank R. Donovan Obituary (Oct. 2, 1975, p. 2)', url: 'https://www.newspapers.com/image/1301263645/?article=bd14df12-3a4e-4c8f-9ddd-bdeca7bca5b6' },
        { label: 'Connecticut Marriage Index — Stamford, CT (Nov. 15, 1947)', url: 'https://www.ancestry.com/' },
        { label: 'GenealogyBuff — Gwendolyn Joan Donovan Obituary (May 2003)', url: 'https://www.genealogybuff.com/' },
        { label: 'Legacy / Atlanta Journal-Constitution (May 28, 2003)', url: 'https://www.legacy.com/' }
      ]
    },
    {
      id: 'muriel-fischer',
      name: 'Muriel Ethel Fischer',
      maidenName: 'Fischer',
      nicknames: ['Muriel Fisher', 'Muriel Elenor Fischer', 'Muriel E. Donovan', 'Murial E. Dayhoff'],
      dates: 'May 9, 1909 – Apr. 20, 1965',
      birthYear: 1909,
      deathYear: 1965,
      birthPlace: 'Brooklyn, New York',
      deathPlace: 'Keene, New Hampshire',
      branch: 'fischer',
      generation: 3,
      status: 'verified',
      tagline: 'Mother of Mara Donovan; Brooklyn-born daughter of NYC banker Mathias J. Fischer & Ella Haas, Roland Park resident (1950), Walpole landowner & Apr. 20, 1965 Keene, NH death verified',
      summary: 'Born May 9, 1909, at 775 Washington Ave., Brooklyn, New York (NYC Birth Cert #14183, recorded as Muriel Elenor Fischer) to NYC Corn Exchange Bank banker Mathias Joseph Fischer and Brooklyn-born Ella Amelia Haas (surname anglicized to Fisher on the family chart). Lost her mother around age 9–10 (living with widowed father Mathias in Bloomfield, NJ in 1920), married Frank Robert Donovan on December 25, 1925 at age 16, and raised Robert (1928), Muriel (1929), and Mara (1932) in Maplewood and South Orange, NJ before moving to 37 Club Rd., Roland Park, Baltimore (1950 Census). Married Parker Pen Sales Manager Don Richard Dayhoff on July 26, 1951 in Nashua, NH (widowed Mar. 25, 1958 in Bellows Falls, VT), purchased Sparhawk Hill Farm (1961) and Ramsay Hill (1964) in Walpole, NH, and died April 20, 1965, at age 55 in Keene, New Hampshire (State File 65-2421).',
      tidbits: [
        {
          title: 'April 20, 1965 NH Certificate of Death (State File 65-2421)',
          text: 'Primary NH Death Certificate (printed "Murial E. Dayhoff," usual residence Walpole, NH; age 55, 19 days shy of her 56th birthday—Mara was 32, not a teenager) records her death on Chesterfield Road, Keene, NH (length of stay 15 Hours) from "Ingestion Monoxide Gas" (ICD-7 W 973.1, Manner: SUICIDE; Autopsy: YES; certified Apr. 23, 1965 by Medical Referee James M. Ballou, M.D., "* Seen after death"). Status is checked WIDOWED (husband Donald Dayhoff had died 7 years earlier in 1958), father "Mathaias J. Fischer," mother "Unknown," informant son Robert Donovan (Baltimore, MD), birthplace misheard as "Brookline New Hampshire" for Brooklyn, NY; cremated Apr. 27, 1965 at Springfield Cemetery, Springfield, MA. Printed on p. 110 of the 1965 Walpole Annual Town Report.',
          confidence: 'verified'
        },
        {
          title: 'Brooklyn Birth (1909), Bloomfield NJ (1920) & Roland Park Baltimore (1950)',
          text: 'NYC Birth Cert #14183 proves her May 9, 1909 birth at 775 Washington Ave., Brooklyn. After losing mother Ella Haas around 1918–1920, she appears age 10 with widowed father Mathias in Bloomfield, NJ (1920 Census). Following her divorce from Frank R. Donovan, the 1950 Census captures her at 37 Club Rd., Roland Park, Baltimore with Robert (22) and Mara (17), steps from Friends School, before her July 26, 1951 Nashua, NH marriage to Don Richard Dayhoff (then residing at Buck Hill Falls, PA with her father).',
          confidence: 'verified'
        },
        {
          title: 'Primary Deeds Trace Saxtons River, VT → Walpole, NH (1961–1966)',
          text: 'On Sept. 7, 1961 (Cheshire Co. Vol. 686, p. 34), Guy H. & Marion K. Bemis conveyed the 5.9-acre Sparhawk Hill Farm tract to "Muriel E. Dayhoff" of Saxtons River, VT; on May 1, 1964 (Vol. 719, p. 226), Ethel O./R. Selkirk conveyed ~29.55 acres on Ramsay Hill Road. Following her April 1965 passing, Cheshire County Probate Court licensed son Robert F. Donovan (Baltimore, MD) as executor to sell Sparhawk Hill Farm ($30,000, Oct. 15, 1965) and 9.15 acres of Ramsay Hill ($14,000, Mar. 18, 1966, Vol. 748, p. 98); all three children—Robert (Big Sky, MT), Mara Dudrow (Baltimore, MD), and Muriel Nicholas (Ridgefield, CT)—later jointly conveyed the remaining 20.4 acres.',
          confidence: 'verified'
        },
        {
          title: 'Her 1951 Remarriage Unlocked Three Generations',
          text: 'Because she married Don Richard Dayhoff in 1951 and settled in Walpole, New Hampshire, Martha McDanolds Frizzell\'s 1963 town history preserved her May 9, 1909 birthdate, both parents (Mathias Fischer & Ella Haas), her 1925 marriage to Frank Robert Donovan, and all three Donovan children—including Mara\'s marriage to Robert A. Lang.',
          confidence: 'verified'
        },
        {
          title: 'Maiden Name Anglicization: Fischer → Fisher',
          text: 'Born Muriel Elenor/Ethel Fischer in Brooklyn; her surname was later anglicized to Fisher on the family tree chart, explaining the mysterious "Fisher" clue from earlier summaries.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-nw-germany', 'dna-bavaria-austria'],
      chartNotes: 'Every vital detail is now 100% locked by primary records: May 9, 1909 Brooklyn birth (#14183), 1910–1950 censuses, 1925 & 1951 marriages, 1961–1966 Walpole deeds, and April 20, 1965 NH Certificate of Death (State File 65-2421, where "Brookline New Hampshire" was a clerical mishearing of Brooklyn, NY, and "Murial" a phonetic spelling).',
      documents: [
        {
          file: 'sources/muriel-dayhoff-1965-nh-death-cert.jpg',
          thumb: 'sources/thumbs/muriel-dayhoff-1965-nh-death-cert.jpg',
          title: 'Murial E. Dayhoff — 1965 NH Certificate of Death',
          year: 1965,
          type: 'death',
          citation: 'New Hampshire Certificate of Death, State File No. 65-2421 (Apr. 20, 1965, Keene, NH)',
          notes: 'Records death Apr. 20, 1965 on Chesterfield Rd., Keene, NH (age 55, res. Walpole, Widowed, Ingestion Monoxide Gas, ICD-7 W 973.1, Manner: Suicide, Autopsy: Yes; cremated Apr. 27, 1965 Springfield, MA; informant son Robert Donovan, Baltimore, MD).'
        },
        {
          file: 'sources/dayhoff-donovan-1951-nh-marriage.jpg',
          thumb: 'sources/thumbs/dayhoff-donovan-1951-nh-marriage.jpg',
          title: 'Don Richard Dayhoff & Muriel Elinor Donovan — 1951 NH Marriage',
          year: 1951,
          type: 'marriage',
          citation: 'New Hampshire Marriage Record (July 26, 1951, Nashua, NH)',
          notes: 'Documents 2nd marriage of Muriel Elinor (Fischer) Donovan (res. Buck Hill Falls, PA with father Mathias J. Fischer) to Don Richard Dayhoff on July 26, 1951.'
        },
        {
          file: 'sources/don-dayhoff-1958-brattleboro-obit.jpg',
          thumb: 'sources/thumbs/don-dayhoff-1958-brattleboro-obit.jpg',
          title: 'Don R. Dayhoff — March 26, 1958 Brattleboro Reformer Obituary',
          year: 1958,
          type: 'newspaper',
          citation: 'The Brattleboro Reformer (VT), March 26, 1958, p. 12 (Newspapers.com)',
          notes: 'Obituary of husband Don R. Dayhoff (retired Parker Pen sales manager), naming widow Muriel and stepchildren Robert Donovan, Mrs. Robert Lang (Mara), and Mrs. Bayard Nicholas.'
        },
        {
          file: 'sources/muriel-donovan-1950-census.jpg',
          thumb: 'sources/thumbs/muriel-donovan-1950-census.jpg',
          title: 'Muriel E. Donovan & Mara (17) — 1950 U.S. Census (37 Club Rd., Baltimore)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Baltimore, Maryland (37 Club Rd., Roland Park)',
          notes: 'Enumerates divorced Muriel E. Donovan at 37 Club Rd., Roland Park, Baltimore with children Robert (22) and Mara (17).'
        },
        {
          file: 'sources/muriel-dayhoff-1961-walpole-deed.jpg',
          thumb: 'sources/thumbs/muriel-dayhoff-1961-walpole-deed.jpg',
          title: 'Muriel E. Dayhoff — 1961 Sparhawk Hill Farm Warranty Deed (Walpole, NH)',
          year: 1961,
          type: 'deed',
          citation: 'Cheshire County Registry of Deeds, NH (Vol. 686, p. 34, Sept. 7, 1961)',
          notes: 'Guy H. & Marion K. Bemis convey 5.9-acre Sparhawk Hill Farm tract in Walpole, NH to Muriel E. Dayhoff of Saxtons River, VT.'
        },
        {
          file: 'sources/muriel-dayhoff-1966-estate-deed.jpg',
          thumb: 'sources/thumbs/muriel-dayhoff-1966-estate-deed.jpg',
          title: 'Muriel E. Dayhoff Estate — 1966 Fiduciary Deed by Executor Robert F. Donovan',
          year: 1966,
          type: 'deed',
          citation: 'Cheshire County Registry of Deeds, NH (Vol. 748, p. 98, Mar. 1966)',
          notes: 'Probate fiduciary deed executed by son Robert F. Donovan (Baltimore, MD), executor under the will of Muriel E. Dayhoff, late of Walpole, NH.'
        },
        {
          file: 'sources/donovan-fischer-1925-nyc-marriage-index.jpg',
          thumb: 'sources/thumbs/donovan-fischer-1925-nyc-marriage-index.jpg',
          title: 'Frank Donovan & Muriel Fischer — 1925 NYC Marriage License Index',
          year: 1925,
          type: 'marriage',
          citation: 'New York City Marriage License Index (Dec. 1925)',
          notes: 'Indexes 1st marriage of Muriel Ethel Fischer (age 16) and Frank Robert Donovan (Dec. 25, 1925).'
        },
        {
          file: 'sources/frank-donovan-1930-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1930-census.jpg',
          title: 'Frank R. & Muriel Donovan — 1930 U.S. Census (Maplewood, NJ)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Maplewood, Essex County, New Jersey',
          notes: 'Enumerates Muriel Donovan with husband Frank R. Donovan and children Robert and Muriel in Maplewood, NJ.'
        },
        {
          file: 'sources/frank-donovan-1940-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1940-census.jpg',
          title: 'Frank & Muriel Donovan & Mara (7) — 1940 U.S. Census (South Orange, NJ)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, South Orange, Essex County, New Jersey (240 Thorndon St.)',
          notes: 'Shows Muriel Donovan with Frank R. Donovan and all three children (Robert, Muriel, Mara) at 240 Thorndon St., South Orange, NJ.'
        },
        {
          file: 'sources/mathias-fischer-1910-census.jpg',
          thumb: 'sources/thumbs/mathias-fischer-1910-census.jpg',
          title: 'Mathias & Ella Fischer — 1910 U.S. Census (Brooklyn, NY)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Brooklyn, Kings County, New York (390 Crescent St.)',
          notes: 'Enumerates infant Muriel Fischer at 390 Crescent St., Brooklyn with parents Mathias J. Fischer and Ella Amelia (Haas) Fischer.'
        },
        {
          file: 'sources/mathias-fischer-1920-census.jpg',
          thumb: 'sources/thumbs/mathias-fischer-1920-census.jpg',
          title: 'Mathias J. Fischer (Widowed) & Muriel — 1920 U.S. Census (Bloomfield, NJ)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Bloomfield, Essex County, New Jersey',
          notes: 'Shows 10-year-old Muriel living with widowed father Mathias J. Fischer after mother Ella Haas\'s ~1918–1920 passing.'
        }
      ],
      sources: [
        { label: 'New Hampshire Certificate of Death — State File 65-2421 (Apr. 20, 1965)', url: 'https://www.ancestry.com/' },
        { label: 'New York City Birth Certificate #14183 — Muriel Elenor Fischer (May 9, 1909)', url: 'https://a860-historicalvitalrecords.nyc.gov/' },
        { label: 'Cheshire County Registry of Deeds (NH) — Vols. 686 p. 34, 719 p. 226, 748 p. 98 & Estate Deeds', url: 'https://www.nhdeeds.org/' },
        { label: 'UNH Scholars\' Repository — 1965 Walpole Annual Town Report (p. 110)', url: 'https://scholars.unh.edu/walpole_nh_reports/' },
        { label: 'A History of Walpole, New Hampshire, Vols. I–II (1963)', url: 'https://archive.org/' }
      ]
    },
    {
      id: 'don-richard-dayhoff',
      name: 'Don Richard Dayhoff',
      dates: 'Jan. 3, 1898 – Mar. 25, 1958',
      birthYear: 1898,
      deathYear: 1958,
      birthPlace: 'Hutchinson, Kansas',
      deathPlace: 'Bellows Falls, Windham County, Vermont',
      branch: 'fischer',
      generation: 3,
      status: 'verified',
      tagline: 'Parker Pen Co. Sales Mgr. & 2nd husband of Muriel Ethel Fischer (m. July 26, 1951); died Mar. 25, 1958 in Bellows Falls, VT',
      summary: 'Born January 3, 1898, in Hutchinson, Kansas, son of Insley Leyantis Dayhoff (b. IN; two-term Kansas State Superintendent of Public Instruction, 1903–1907) and Almira Mossman / Bordeaux (b. IN/KS). Worked as Sales Manager for the Parker Pen Co. (earlier residing on Lees Hill Rd., New Vernon, NJ) and married Muriel Elinor (Fischer) Donovan on July 26, 1951 in Nashua, NH. Died March 25, 1958, at age 60 at Rockingham Memorial Hospital in Bellows Falls, Windham County, Vermont (residence: Leach Rd., Saxtons River, VT), seven years before Muriel—explaining her "Widowed" status on her 1965 death certificate.',
      tidbits: [
        {
          title: '1958 Vermont Certificate of Death (State File #0798)',
          text: 'Verified VT Death Certificate confirms he died March 25, 1958 (age 60) at Rockingham Memorial Hospital, Bellows Falls, VT of brain metastasis secondary to primary bronchogenic (lung) carcinoma (since 1954) and heart disease; informant Mrs. Muriel Dayhoff; cremated March 27, 1958 at Gardner Earl Crematory, Troy, NY.',
          confidence: 'verified'
        },
        {
          title: 'Son of Kansas State Superintendent Insley Leyantis Dayhoff',
          text: 'His father, Insley Leyantis Dayhoff, served two terms as Kansas State Superintendent of Public Instruction (1903–1907) before Don\'s executive career with Parker Pen Co. in New Jersey, New York, and Vermont.',
          confidence: 'verified'
        },
        {
          title: 'Key Genealogical Rosetta Stone',
          text: 'His biographical sketch in Volume II of A History of Walpole, New Hampshire (1963) provided the printed primary link tying together Ella Haas, Mathias Fischer, Muriel Ethel Fischer, Frank Robert Donovan, Mara Donovan, and Robert A. Lang.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/don-dayhoff-1958-vt-death-cert.jpg',
          thumb: 'sources/thumbs/don-dayhoff-1958-vt-death-cert.jpg',
          title: 'Don Richard Dayhoff — 1958 VT Certificate of Death',
          year: 1958,
          type: 'death',
          citation: 'Vermont Certificate of Death, State File #0798 (Mar. 25, 1958, Bellows Falls, VT)',
          notes: 'Records death Mar. 25, 1958 (age 60) at Rockingham Memorial Hospital (res. Leach Rd., Saxtons River, VT), Parker Pen Co. Sales Manager, brain metastasis from primary lung carcinoma; informant Mrs. Muriel Dayhoff; cremated Mar. 27, 1958 at Gardner Earl Crematory, Troy, NY.'
        },
        {
          file: 'sources/don-dayhoff-1958-brattleboro-obit.jpg',
          thumb: 'sources/thumbs/don-dayhoff-1958-brattleboro-obit.jpg',
          title: 'Don R. Dayhoff — March 26, 1958 Brattleboro Reformer Obituary',
          year: 1958,
          type: 'newspaper',
          citation: 'The Brattleboro Reformer (VT), March 26, 1958, p. 12 (Newspapers.com)',
          notes: 'Reports death of retired Parker Pen Co. sales manager Don R. Dayhoff, naming widow Muriel, stepson Robert Donovan, and stepdaughters Mrs. Robert Lang (Mara) and Mrs. Bayard Nicholas.'
        },
        {
          file: 'sources/dayhoff-donovan-1951-nh-marriage.jpg',
          thumb: 'sources/thumbs/dayhoff-donovan-1951-nh-marriage.jpg',
          title: 'Don Richard Dayhoff & Muriel Elinor Donovan — 1951 NH Marriage',
          year: 1951,
          type: 'marriage',
          citation: 'New Hampshire Marriage Record (July 26, 1951, Nashua, NH)',
          notes: 'Primary NH marriage return for Don Richard Dayhoff and Muriel Elinor (Fischer) Donovan on July 26, 1951.'
        }
      ],
      sources: [
        { label: 'Brattleboro Reformer Obituary — Don R. Dayhoff (Mar. 26, 1958, p. 12)', url: 'https://www.newspapers.com/image/547980143/' },
        { label: 'Vermont Certificate of Death — State File #0798 (Mar. 25, 1958)', url: 'https://www.ancestry.com/' },
        { label: 'New Hampshire Marriage Record — Nashua, NH (July 26, 1951)', url: 'https://www.ancestry.com/' },
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' }
      ]
    },

    // =========================================================================
    // GENERATION 4 — PATERNAL 2x GREAT-GRANDPARENTS
    // =========================================================================
    {
      id: 'charles-conrad-lang',
      name: 'Charles Conrad Lang',
      nicknames: ['C.C. Lang'],
      dates: 'July 29, 1853 – Mar. 14, 1926',
      birthYear: 1853,
      deathYear: 1926,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 4,
      status: 'verified',
      tagline: 'Founder of C.C. Lang & Son (1881) in Baltimore; Mar. 16, 1926 Sun notice & 1910 Census ("Pickles & Sour Kraut")',
      summary: 'Born July 29, 1853, in Baltimore, Maryland (exact dates verified on headstone), son of Hesse-Darmstadt immigrant baker Charles John Lang and Caroline Lisette Maria Muhly; died March 14, 1926, in Baltimore at age 72 (Baltimore Sun notice Mar. 16, 1926, p. 24: funeral from son Charles G. Lang\'s home at 309 Potomac St., Brooklyn; interment Loudon Park Cemetery). Founded Baltimore pickle and sauerkraut manufacturer C.C. Lang & Son in 1881 at age ~27. Married German-born widow Elizabeth Kratz (formerly Eckhardt) and resided at 1213 and 1216 Hanover Street ("Pickles & Sour Kraut," 1900 & 1910 Censuses), outliving Elizabeth by nearly nine years.',
      tidbits: [
        {
          title: 'Founded C.C. Lang & Son in 1881 (Confirmed in 1926 Sun Notice)',
          text: 'Both the March 16, 1926 Baltimore Sun notice (p. 24) and the 1910 Census at 1216 Hanover St. ("Pickles & Sour Kraut") confirm he launched his Baltimore pickle and sauerkraut business in 1881—before his son Charles Gottlieb Lang scaled it into the world\'s largest pickle packer.',
          confidence: 'verified'
        },
        {
          title: 'Primary Censuses, 1926 Sun Notice & Headstone Lock 1926 Passing',
          text: 'The 1880, 1900 (1213 Hanover St.), and 1910 (1216 Hanover St.) Baltimore censuses confirm his Maryland birth to Hesse-Darmstadt father Charles John Lang; his headstone and Mar. 16, 1926 Baltimore Sun death notice (funeral from son Charles G. Lang\'s residence, 309 Potomac St., Brooklyn) lock his lifespan as July 29, 1853 – March 14, 1926.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'Exact vital dates (July 29, 1853 – Mar. 14, 1926), 1881 pickle founding, and Loudon Park Cemetery burial verified via Mar. 16, 1926 Baltimore Sun notice, headstone photograph, and 1880/1900/1910 Baltimore censuses.',
      documents: [
        {
          file: 'sources/charles-c-lang-1926-sun-obit.jpg',
          thumb: 'sources/thumbs/charles-c-lang-1926-sun-obit.jpg',
          title: 'Charles Conrad Lang — March 16, 1926 Baltimore Sun Death Notice',
          year: 1926,
          type: 'newspaper',
          citation: 'The Baltimore Sun, March 16, 1926, p. 24 (Newspapers.com)',
          notes: 'Reports March 14, 1926 death, 1881 start of pickle business, funeral from son Charles G. Lang\'s residence at 309 Potomac St., Brooklyn, and Loudon Park Cemetery interment.'
        },
        {
          file: 'sources/charles-c-lang-headstone.jpg',
          thumb: 'sources/thumbs/charles-c-lang-headstone.jpg',
          title: 'Charles Conrad Lang (1853–1926) — Headstone Photograph',
          year: 1926,
          type: 'photo',
          citation: 'Baltimore Cemetery Headstone — Charles Conrad Lang (1853–1926)',
          notes: 'Confirms exact dates July 29, 1853 – March 14, 1926 for C.C. Lang & Son founder Charles Conrad Lang.'
        },
        {
          file: 'sources/charles-c-lang-1900-census.jpg',
          thumb: 'sources/thumbs/charles-c-lang-1900-census.jpg',
          title: 'Charles C. & Elizabeth Lang — 1900 U.S. Census (Baltimore, MD)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Baltimore, Maryland (1213 Hanover St.)',
          notes: 'Enumerates Charles C. and Elizabeth (Kratz) Lang at 1213 Hanover St., Baltimore with children including Charles Gottlieb Lang.'
        },
        {
          file: 'sources/charles-c-lang-1910-census.jpg',
          thumb: 'sources/thumbs/charles-c-lang-1910-census.jpg',
          title: 'Charles C. Lang (Pickles & Kraut) — 1910 U.S. Census (Baltimore, MD)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Baltimore, Maryland (1216 Hanover St.)',
          notes: 'Explicitly lists Charles C. Lang\'s business as "Pickles & Sour Kraut" at 1216 Hanover St. alongside wife Elizabeth.'
        },
        {
          file: 'sources/charles-j-lang-1880-census.jpg',
          thumb: 'sources/thumbs/charles-j-lang-1880-census.jpg',
          title: 'John C. & Caroline Lang with Eberhard Muhly (79) — 1880 U.S. Census (Baltimore)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Baltimore, Maryland (294 Light St.)',
          notes: 'Shows Charles Conrad Lang in his parents\' Light St. household alongside maternal grandfather Eberhard Muhly (age 79) the year before launching C.C. Lang & Son.'
        }
      ],
      sources: [
        { label: 'Baltimore Sun Death Notice — Charles Conrad Lang (Mar. 16, 1926, p. 24)', url: 'https://www.newspapers.com/article/the-baltimore-sun-obituary-for-charles-c/212790974/' },
        { label: '1880, 1900 & 1910 Baltimore Federal Censuses + Headstone Photo', url: 'https://www.ancestry.com/' },
        { label: 'FamilySearch — Charles Conrad Lang & Elizabeth Kratz', url: 'https://www.familysearch.org/' },
        { label: 'German Marylanders — C.C. Lang & Son', url: 'https://www.germanmarylanders.org/' }
      ]
    },
    {
      id: 'elizabeth-kratz',
      name: 'Elizabeth Kratz',
      maidenName: 'Kratz',
      nicknames: ['Elizabeth Eckhardt', 'Elizabeth Lang'],
      dates: 'July 30, 1847 – May 7, 1917',
      birthYear: 1847,
      deathYear: 1917,
      birthPlace: 'Germany',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 4,
      status: 'verified',
      tagline: 'German-born matriarch (immig. 1865; mother of 11 children, 8 living) who bridged prior Eckhardt & C.C. Lang families',
      summary: 'Born July 30, 1847, in Germany (immigrated 1865 per 1900/1910 censuses) and died May 7, 1917, in Baltimore, Maryland, at age 69. Previously married an Eckhardt in Baltimore before marrying C.C. Lang & Son founder Charles Conrad Lang (six years her junior), bearing 11 children (8 surviving per 1900/1910 censuses) across their blended Hanover Street household.',
      tidbits: [
        {
          title: 'Hidden Prior Marriage & Large Hanover St. Household',
          text: 'Primary censuses confirm she immigrated in 1865 and bore 11 children (8 living), bringing stepchildren August Henry Eckhardt and Louisa "Nettie" J. Eckhardt into the Baltimore home alongside Lang children Charles Gottlieb (1890), William E., George, and Caroline Elizabeth.',
          confidence: 'verified'
        },
        {
          title: 'Critical Namesake Warning',
          text: 'Must NOT be confused with Baltimore\'s Mary Elizabeth Kratz (Oct. 18, 1870 – Dec. 30, 1962, buried Loudon Park Sec. W Lot 165), who married Thomas Albert Pietsch in 1894 (documented in Univ. of Washington\'s Pietsch Genealogy).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-nw-germany', 'dna-bavaria-austria'],
      chartNotes: 'PDF tree omits maiden surname Kratz. Exact vital dates (July 30, 1847 – May 7, 1917) and 1865 immigration year are now verified via primary 1900/1910 Baltimore censuses and family burial records.',
      documents: [
        {
          file: 'sources/charles-c-lang-headstone.jpg',
          thumb: 'sources/thumbs/charles-c-lang-headstone.jpg',
          title: 'Charles Conrad Lang (1853–1926) — Headstone Photograph',
          year: 1926,
          type: 'photo',
          citation: 'Baltimore Family Plot — Charles C. & Elizabeth (Kratz) Lang',
          notes: 'Family burial plot photograph documenting the C.C. Lang & Elizabeth Kratz family.'
        },
        {
          file: 'sources/charles-c-lang-1900-census.jpg',
          thumb: 'sources/thumbs/charles-c-lang-1900-census.jpg',
          title: 'Charles C. & Elizabeth Lang — 1900 U.S. Census (Baltimore, MD)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Baltimore, Maryland (1213 Hanover St.)',
          notes: 'Documents Elizabeth (Kratz) Lang\'s 1865 immigration from Germany and 11 children born / 8 living at 1213 Hanover St.'
        },
        {
          file: 'sources/charles-c-lang-1910-census.jpg',
          thumb: 'sources/thumbs/charles-c-lang-1910-census.jpg',
          title: 'Charles C. Lang (Pickles & Kraut) — 1910 U.S. Census (Baltimore, MD)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Baltimore, Maryland (1216 Hanover St.)',
          notes: 'Enumerates Elizabeth Lang alongside Charles C. Lang at 1216 Hanover St., Baltimore.'
        }
      ],
      sources: [
        { label: '1900 & 1910 Baltimore Federal Censuses (1213–1216 Hanover St.)', url: 'https://www.ancestry.com/' },
        { label: 'FamilySearch — Elizabeth Kratz & Charles Conrad Lang', url: 'https://www.familysearch.org/' },
        { label: 'Univ. of Washington Pietsch Genealogy (Conflation Check)', url: 'https://www.washington.edu/' }
      ]
    },
    {
      id: 'frederick-koenig',
      name: 'William Frederick Koenig',
      nicknames: ['Frederick Koenig', 'Fred Koenig'],
      dates: 'Feb. 1865 – bef. Mar. 1927',
      birthYear: 1865,
      deathYear: 1927,
      birthPlace: 'Maryland',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 4,
      status: 'verified',
      tagline: 'Baltimore cooper (1880), watchman & ladies\' garment tailor (1900–1910); father of Genevieve "Jennie" Koenig Lang',
      summary: 'Born in February 1865 in Maryland and died before March 1927 in Baltimore (wife Mary Jenny Kummer\'s March 20, 1927 Baltimore Sun notice). Verified across the 1900 and 1910 Baltimore Federal Censuses as William Frederick Koenig—working as a watchman and ladies\' garment tailor—husband of Mary Jenny Kummer and father of Genevieve I. "Jennie" Koenig Lang (1891–1983). The 1880 Baltimore Census (25 N. Caroline St.) points strongly to Württemberg-born George Koenig and Bavaria-born Margaret as his parents (enumerating 16-year-old Maryland-born cooper William Koenig).',
      tidbits: [
        {
          title: 'Full Name & Trades Verified (1880, 1900 & 1910 Baltimore Censuses)',
          text: 'Primary 1900 and 1910 Baltimore Census schedules confirm the PDF chart\'s "Fredrick Koenig (1865)" was William Frederick Koenig (b. Feb. 1865, MD), employed as a watchman and ladies\' garment tailor, matching 16-year-old cooper William Koenig in the 1880 census at 25 N. Caroline St.',
          confidence: 'verified'
        },
        {
          title: 'Strong-Lead Parents in 1880 Census: George (Württemberg) & Margaret (Bavaria)',
          text: 'The 1880 Baltimore Census at 25 N. Caroline St. lists George Koenig (b. c. 1823 Württemberg) and Margaret (b. c. 1832 Bavaria) with Maryland-born son William (age 16, Cooper)—fitting William Frederick Koenig\'s Feb. 1865 DOB closely (tagged Strong Lead pending a Baltimore marriage certificate).',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany', 'dna-bavaria-austria'],
      chartNotes: 'Chart spelled given name "Fredrick" (1865). Primary 1900 & 1910 Baltimore censuses lock his full name as William Frederick Koenig (b. Feb. 1865 MD) and identify his wife as Mary Jenny Kummer; 1880 Baltimore Census (25 N. Caroline St.) provides strong-lead parents George (Württemberg) & Margaret (Bavaria).',
      documents: [
        {
          file: 'sources/william-koenig-1880-census.jpg',
          thumb: 'sources/thumbs/william-koenig-1880-census.jpg',
          title: 'George & Margaret Koenig with William (16) — 1880 U.S. Census (Baltimore)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Baltimore, Maryland (25 N. Caroline St.)',
          notes: 'Strong-lead parental household: enumerates 16-year-old MD-born cooper William Koenig with German-born parents George (Württemberg) and Margaret (Bavaria).'
        },
        {
          file: 'sources/william-koenig-1900-census.jpg',
          thumb: 'sources/thumbs/william-koenig-1900-census.jpg',
          title: 'William F. & Mary J. Koenig — 1900 U.S. Census (Baltimore, MD)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Baltimore, Maryland',
          notes: 'Verifies William F. Koenig (b. Feb. 1865, MD) with wife Mary J. (Kummer) Koenig (b. Jan. 1870, MD) and daughter Jennie (b. May 1891).'
        },
        {
          file: 'sources/william-koenig-1910-census.jpg',
          thumb: 'sources/thumbs/william-koenig-1910-census.jpg',
          title: 'William F. & Mary J. Koenig — 1910 U.S. Census (Baltimore, MD)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Baltimore, Maryland',
          notes: 'Documents William F. Koenig (watchman / ladies\' garment tailor) with wife Mary J. and daughter Jennie in Baltimore.'
        }
      ],
      sources: [
        { label: '1880, 1900 & 1910 Baltimore Federal Censuses — Koenig Households', url: 'https://www.ancestry.com/' },
        { label: 'FamilySearch — Genevieve I. Koenig Lang', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'genevieve-koenig-sr',
      name: 'Mary Jenny Kummer',
      maidenName: 'Kummer',
      nicknames: ['Mary J. Koenig', 'Jenny Kummer', 'Genevieve Koenig'],
      dates: 'Jan. 1870 – Mar. 19, 1927',
      birthYear: 1870,
      deathYear: 1927,
      birthPlace: 'Maryland',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 4,
      status: 'verified',
      tagline: 'Solved! Maiden name Kummer (1900/1910 Censuses & Mar. 20, 1927 Baltimore Sun notice); died Mar. 19, 1927, Loudon Park Cem.',
      summary: 'Born in January 1870 in Maryland and died March 19, 1927, at 1120 Eighth St., Morrell Park, Baltimore (Baltimore Sun death notice March 20, 1927, p. 29; buried Loudon Park Cemetery). Previously listed on the PDF chart only as "Genevieve (1870, MD)" without a maiden surname; primary 1900 & 1910 Baltimore Censuses and her 1927 Baltimore Sun notice ("Mary J. Koenig nee Kummer") identify her as Mary Jenny Kummer, wife of William Frederick Koenig and mother of Genevieve "Jennie" I. Koenig Lang (1891–1983).',
      tidbits: [
        {
          title: 'Chart Mystery Solved: "Mary J. Koenig nee Kummer" (d. Mar. 19, 1927)',
          text: 'The PDF tree copied daughter Genevieve "Jennie"\'s first name onto her mother; the 1900 & 1910 Baltimore Censuses and the March 20, 1927 Baltimore Sun (p. 29, 1120 Eighth St., Morrell Park, interment Loudon Park Cemetery) lock her exact maiden name and death date.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'Chart listed her only as "Genevieve (1870)" with no maiden name; 1900/1910 Baltimore censuses & Mar. 20, 1927 Baltimore Sun notice verify Mary Jenny Kummer (Jan. 1870 – Mar. 19, 1927, Loudon Park Cemetery).',
      documents: [
        {
          file: 'sources/mary-kummer-koenig-1927-sun-obit.jpg',
          thumb: 'sources/thumbs/mary-kummer-koenig-1927-sun-obit.jpg',
          title: 'Mary J. (Kummer) Koenig — March 20, 1927 Baltimore Sun Death Notice',
          year: 1927,
          type: 'newspaper',
          citation: 'The Baltimore Sun, March 20, 1927, p. 29 (Newspapers.com)',
          notes: 'Primary death notice for "Mary J. Koenig nee Kummer," died March 19, 1927 at 1120 Eighth St., Morrell Park, with interment at Loudon Park Cemetery.'
        },
        {
          file: 'sources/william-koenig-1900-census.jpg',
          thumb: 'sources/thumbs/william-koenig-1900-census.jpg',
          title: 'William F. & Mary J. Koenig — 1900 U.S. Census (Baltimore, MD)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Baltimore, Maryland',
          notes: 'Records Mary J. Koenig (b. Jan. 1870, MD) with husband William F. Koenig and daughter Jennie.'
        },
        {
          file: 'sources/william-koenig-1910-census.jpg',
          thumb: 'sources/thumbs/william-koenig-1910-census.jpg',
          title: 'William F. & Mary J. Koenig — 1910 U.S. Census (Baltimore, MD)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Baltimore, Maryland',
          notes: 'Enumerates Mary J. (Kummer) Koenig with William F. Koenig and daughter Jennie in Baltimore.'
        }
      ],
      sources: [
        { label: 'Baltimore Sun Death Notice — Mary J. Koenig nee Kummer (Mar. 20, 1927, p. 29)', url: 'https://www.newspapers.com/image/373106161/?article=bd45b688-fbdb-45f5-bfe3-fdbe1fd34be3' },
        { label: '1900 & 1910 Baltimore Federal Censuses — William F. Koenig', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'frank-donovan-1884',
      name: 'Frank Timothy Donovan',
      nicknames: ['Frank Donovan'],
      dates: 'b. July 6, 1884',
      birthYear: 1884,
      birthPlace: 'Wilbraham, Massachusetts',
      branch: 'donovan',
      generation: 4,
      status: 'verified',
      tagline: 'Massachusetts-born father of Frank Robert Donovan (1906–1975); 1910 Manhattan Census proves PDF chart & rules out DeGraw conflict',
      summary: 'Born July 6, 1884, in Wilbraham, Massachusetts. Verified by the 1910 Manhattan Federal Census (West 146th St., age 26, b. MA) as husband of Margaret Charlotte "Lottie" O\'Donnell (30, b. NY) and father of 4-year-old Frank Robert Donovan (b. NY)—confirming the family chart and definitively ruling out the earlier FamilySearch John Q. Donovan × Naomi DeGraw conflict.',
      tidbits: [
        {
          title: '1910 Manhattan Census Solves the Donovan Parent Conflict',
          text: 'Enumerated on West 146th Street in Manhattan with wife Lottie (30, b. NY), son Frank (4, b. NY), and mother-in-law Sarah J. O\'Donnell (59)—100% proving the PDF chart\'s Frank Donovan × Lottie O\'Donnell lineage and anchoring Munster Irish roots via Massachusetts to New York.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster'],
      chartNotes: 'Conflict fully resolved! 1910 Manhattan Census verifies Wilbraham, MA-born Frank Timothy Donovan as father of Frank Robert Donovan (1906–1975), ruling out John Q. Donovan × Naomi DeGraw.',
      documents: [
        {
          file: 'sources/frank-donovan-1910-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1910-census.jpg',
          title: 'Frank T. & Lottie Donovan — 1910 U.S. Census (Manhattan, NY)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Manhattan, New York (West 146th St.)',
          notes: 'Lists Frank T. Donovan (age 26, b. MA), wife Lottie (30, b. NY), son Frank (4, b. NY), and mother-in-law Sarah J. O\'Donnell (59).'
        }
      ],
      sources: [
        { label: '1910 U.S. Federal Census — Manhattan, NY (West 146th St.)', url: 'https://www.ancestry.com/' },
        { label: 'Massachusetts Vital Records — Wilbraham Birth (July 6, 1884)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'lotti-odonnell',
      name: 'Margaret Charlotte "Lottie" O\'Donnell',
      maidenName: 'O\'Donnell',
      nicknames: ['Lottie O\'Donnell', 'Lotti O\'Donnell'],
      dates: 'Sept. 1876 – Feb. 20, 1940',
      birthYear: 1876,
      deathYear: 1940,
      birthPlace: 'New York, New York',
      deathPlace: 'New York, New York',
      branch: 'donovan',
      generation: 4,
      status: 'verified',
      tagline: 'Manhattan-born mother of Frank Robert Donovan (1906–1975); daughter of Robert O\'Donnell & Sarah J. Mayfield',
      summary: 'Born in September 1876 in New York City, daughter of Irish-born Robert O\'Donnell (c. 1837–1893) and NYC-born Sarah J. Mayfield (c. 1851–1915); died February 20, 1940, in New York City. Verified by the 1910 Manhattan Census (West 146th St., Lottie Donovan age 30 b. NY, husband Frank T. Donovan 26, son Frank 4, and widowed mother Sarah J. O\'Donnell 59)—resolving the prior conflict and ruling out Naomi DeGraw.',
      tidbits: [
        {
          title: 'Mother-in-Law Sarah J. O\'Donnell Anchors Three Generations on West 146th St.',
          text: 'The 1910 Manhattan Census shows Margaret Charlotte "Lottie" (O\'Donnell) Donovan living with husband Frank T. Donovan, 4-year-old son Frank Robert Donovan, and her widowed mother Sarah J. (Mayfield) O\'Donnell (age 59), locking both her maternity of Frank R. Donovan and her own O\'Donnell–Mayfield parentage.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster', 'dna-england'],
      chartNotes: 'Chart listed "Lotti O\'Donnell (1880, NY)". Primary NYC & 1910 Manhattan Census records confirm Margaret Charlotte "Lottie" O\'Donnell (Sept. 1876 – Feb. 20, 1940) and definitively rule out Naomi DeGraw.',
      documents: [
        {
          file: 'sources/frank-donovan-1910-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1910-census.jpg',
          title: 'Frank T. & Lottie Donovan — 1910 U.S. Census (Manhattan, NY)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Manhattan, New York (West 146th St.)',
          notes: 'Enumerates Lottie Donovan (30, b. NY) with husband Frank T. Donovan, son Frank (4), and widowed mother Sarah J. O\'Donnell (59).'
        }
      ],
      sources: [
        { label: '1910 U.S. Federal Census — Manhattan, NY (West 146th St.)', url: 'https://www.ancestry.com/' },
        { label: 'NYC Vital Death Index — Margaret Charlotte Donovan (Feb. 20, 1940)', url: 'https://a860-historicalvitalrecords.nyc.gov/' }
      ]
    },
    {
      id: 'mathias-fischer',
      name: 'Mathias Joseph Fischer',
      nicknames: ['Mathias J. Fischer', 'Mathias Fischer'],
      dates: 'Apr. 23, 1886 – July 30, 1965',
      birthYear: 1886,
      deathYear: 1965,
      birthPlace: 'New York, New York',
      deathPlace: 'Buck Hill Falls, Monroe County, Pennsylvania',
      branch: 'fischer',
      generation: 4,
      status: 'verified',
      tagline: 'MAJOR CORRECTION: NYC-born Corn Exchange Bank banker (NOT Vienna!), father of Muriel; died July 30, 1965 in Buck Hill Falls, PA—3 months after Muriel',
      summary: 'Born April 23, 1886, in New York City, son of German-born Mathias J. Fischer Sr. and Maryland-born Louise Draeger (100% proven by his 1965 PA Death Certificate, 1910/1920 Censuses, 1918 WWI Draft Card, Muriel\'s 1909 Brooklyn Birth Cert #14183, and Muriel\'s 1951 NH Marriage—retracting earlier Vienna birth assumptions!). Worked as a bank clerk and banker at Corn Exchange Bank (13 William St., NYC). Married Brooklyn-born Ella Amelia Haas on April 2, 1907 (res. 390 Crescent St., Brooklyn in 1910; 63 Essex Ave., Orange, NJ in 1918; widowed in Bloomfield, NJ in 1920 with 10-year-old Muriel), later remarried Laura Mervin Fischer and retired to Buck Hill Falls, Monroe County, PA. Died July 30, 1965 (age 79) of myocardial failure due to metastatic carcinoma—just three months after daughter Muriel\'s death; cremated July 31, 1965 at Rosedale Crematory, Orange, NJ.',
      tidbits: [
        {
          title: 'Major Correction: NYC-Born Corn Exchange Bank Banker (Vienna Retracted)',
          text: 'Primary scans (Muriel\'s 1909 Brooklyn Birth Cert #14183, 1910 Brooklyn Census at 390 Crescent St., 1918 WWI Draft Card at 63 Essex Ave., Orange, NJ, 1920 Bloomfield NJ Census, Muriel\'s 1951 NH Marriage listing Buck Hill Falls, PA, and PA Death Cert #070409-65) 100% prove Mathias Joseph Fischer (Apr. 23, 1886 NYC – July 30, 1965 PA) IS our ancestor—retracting the PDF chart\'s "Vienna" birthplace and our earlier premature elimination of the NYC namesake.',
          confidence: 'verified'
        },
        {
          title: 'Tragic 1965 Convergence: Outlived Daughter Muriel by Just 3 Months',
          text: 'Muriel lived with Mathias and his 2nd wife Laura Mervin Fischer at Buck Hill Falls, PA prior to her July 1951 marriage to Don Dayhoff. Mathias died July 30, 1965 (age 79) at Buck Hill Falls of myocardial failure due to metastatic carcinoma—just 101 days after Muriel\'s April 20, 1965 death in Keene, NH.',
          confidence: 'verified'
        },
        {
          title: 'Surprise Maryland Mother: Louise Draeger',
          text: 'His 1965 Pennsylvania Death Certificate (#070409-65) confirms his parents were German-born Mathias J. Fischer Sr. and Maryland-born Louise Draeger—adding an unexpected early Maryland root on the Fischer side decades before Mara moved to Baltimore.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-nw-germany', 'dna-bavaria-austria'],
      chartNotes: 'MAJOR CORRECTION: PDF chart misspelled given name "Mathais" and listed "Vienna / Austrian". Primary birth, census, WWI draft, marriage, and 1965 PA death records prove he was Mathias Joseph Fischer, born Apr. 23, 1886 in NYC to Mathias J. Fischer Sr. (Germany) & Louise Draeger (Maryland).',
      documents: [
        {
          file: 'sources/mathias-fischer-1910-census.jpg',
          thumb: 'sources/thumbs/mathias-fischer-1910-census.jpg',
          title: 'Mathias & Ella Fischer — 1910 U.S. Census (Brooklyn, NY)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Brooklyn, Kings County, New York (390 Crescent St.)',
          notes: 'Enumerates Mathias J. Fischer (bank clerk), wife Ella Amelia (Haas) Fischer, and infant daughter Muriel at 390 Crescent St., Brooklyn.'
        },
        {
          file: 'sources/mathias-fischer-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/mathias-fischer-1918-wwi-draft.jpg',
          title: 'Mathias Joseph Fischer — 1918 WWI Draft Card',
          year: 1918,
          type: 'military',
          citation: 'U.S., World War I Draft Registration Cards (Sept. 10, 1918), Orange, Essex County, NJ',
          notes: 'Proves exact DOB Apr. 23, 1886, Corn Exchange Bank (13 William St., NYC) employment, 63 Essex Ave., Orange, NJ address, and confirms wife Ella alive Sept. 10, 1918.'
        },
        {
          file: 'sources/mathias-fischer-1920-census.jpg',
          thumb: 'sources/thumbs/mathias-fischer-1920-census.jpg',
          title: 'Mathias J. Fischer (Widowed) & Muriel — 1920 U.S. Census (Bloomfield, NJ)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Bloomfield, Essex County, New Jersey',
          notes: 'Lists Mathias J. Fischer as Widowed in Bloomfield, NJ raising 10-year-old daughter Muriel—bounding Ella Haas\'s passing to Sept. 1918 – Jan. 1920.'
        },
        {
          file: 'sources/mathias-fischer-1965-pa-death-cert.jpg',
          thumb: 'sources/thumbs/mathias-fischer-1965-pa-death-cert.jpg',
          title: 'Mathias J. Fischer — 1965 PA Certificate of Death',
          year: 1965,
          type: 'death',
          citation: 'Pennsylvania Certificate of Death #070409-65 (July 30, 1965, Buck Hill Falls, Monroe County, PA)',
          notes: 'Confirms Apr. 23, 1886 NYC birth, retired banker, wife Laura Mervin Fischer, parents Mathias J. Fischer Sr. (Germany) & Louise Draeger (MD), death July 30, 1965 (age 79), cremated July 31, 1965 at Rosedale Crematory, Orange, NJ.'
        }
      ],
      sources: [
        { label: 'Pennsylvania Certificate of Death #070409-65 — Mathias J. Fischer (July 30, 1965)', url: 'https://www.ancestry.com/' },
        { label: '1910 Brooklyn, 1918 WWI Draft & 1920 Bloomfield Censuses', url: 'https://www.ancestry.com/' },
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' }
      ]
    },
    {
      id: 'ella-haas',
      name: 'Ella Amelia Haas',
      maidenName: 'Haas',
      nicknames: ['Ella Fischer'],
      dates: 'Dec. 28, 1888 – Mar. 4, 1919',
      birthYear: 1888,
      deathYear: 1919,
      birthPlace: 'Brooklyn, New York',
      deathPlace: 'Orange, Essex County, New Jersey',
      branch: 'fischer',
      generation: 4,
      status: 'verified',
      tagline: 'EXACT DEATH DATE SOLVED: Died Mar. 4, 1919 at 63 Essex Ave., Orange, NJ (age 30, NYT Mar. 6, 1919 & NJ Death Index) during the Spanish Flu era',
      summary: 'Born December 28, 1888, in Brooklyn, New York; married Corn Exchange Bank banker Mathias Joseph Fischer on April 2, 1907, in Kings County, New York (NYC Marriage Index), bearing Muriel Elenor/Ethel Fischer on May 9, 1909 at 775 Washington Ave., Brooklyn. Died March 4, 1919, at home at 63 Essex Ave., Orange, Essex County, New Jersey, in her 31st year (age 30, when daughter Muriel was 9)—verified by her March 6, 1919 New York Times death notice (p. 11) and the New Jersey Death Index, locking her passing squarely inside the 1918–1919 Spanish Flu pandemic.',
      tidbits: [
        {
          title: 'March 4, 1919 Death Solved via New York Times & NJ Death Index!',
          text: 'The March 6, 1919 New York Times (p. 11) and March 1919 New Jersey Death Index confirm Ella Amelia (Haas) Fischer died March 4, 1919 at her home, 63 Essex Ave., Orange, NJ, in her 31st year (age 30, leaving 9-year-old Muriel)—validating the family chart\'s 1918–19 Spanish Flu memory to the exact day.',
          confidence: 'verified'
        },
        {
          title: 'Brooklyn Birth & April 2, 1907 Marriage Verified',
          text: 'NYC Marriage Index confirms her April 2, 1907 Kings County wedding to Mathias Joseph Fischer, and Muriel\'s May 9, 1909 Birth Cert #14183 + 1910 Brooklyn Census lock her full name as Ella Amelia Haas (b. Dec. 28, 1888, Brooklyn).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-nw-germany', 'dna-bavaria-austria'],
      chartNotes: 'PDF chart left her box blank with "(Austrian?) Died during Spanish Flu." Primary records restore full name Ella Amelia Haas (b. Dec. 28, 1888, Brooklyn, NY; m. Apr. 2, 1907) and lock her exact death date to March 4, 1919 at 63 Essex Ave., Orange, NJ (age 30).',
      documents: [
        {
          file: 'sources/ella-haas-fischer-1919-nyt-obit.jpg',
          thumb: 'sources/thumbs/ella-haas-fischer-1919-nyt-obit.jpg',
          title: 'Ella A. (Haas) Fischer — March 6, 1919 New York Times Death Notice',
          year: 1919,
          type: 'newspaper',
          citation: 'The New York Times, March 6, 1919, p. 11 (Newspapers.com)',
          notes: 'Reports her death on March 4, 1919 at her residence, 63 Essex Ave., Orange, NJ, in her 31st year (age 30), when daughter Muriel was 9.'
        },
        {
          file: 'sources/ella-haas-fischer-1919-nj-death-index.jpg',
          thumb: 'sources/thumbs/ella-haas-fischer-1919-nj-death-index.jpg',
          title: 'Ella A. Fischer — 1919 New Jersey Death Index (Orange, Essex Co., NJ)',
          year: 1919,
          type: 'death',
          citation: 'New Jersey State Death Index (March 1919, Orange, Essex County, NJ)',
          notes: 'State vital index confirming Ella A. Fischer\'s March 1919 death in Orange, Essex County, New Jersey.'
        },
        {
          file: 'sources/mathias-fischer-1910-census.jpg',
          thumb: 'sources/thumbs/mathias-fischer-1910-census.jpg',
          title: 'Mathias & Ella Fischer — 1910 U.S. Census (Brooklyn, NY)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Brooklyn, Kings County, New York (390 Crescent St.)',
          notes: 'Enumerates Brooklyn-born Ella Amelia (Haas) Fischer with husband Mathias J. Fischer and infant Muriel at 390 Crescent St.'
        },
        {
          file: 'sources/mathias-fischer-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/mathias-fischer-1918-wwi-draft.jpg',
          title: 'Mathias Joseph Fischer — 1918 WWI Draft Card',
          year: 1918,
          type: 'military',
          citation: 'U.S., World War I Draft Registration Cards (Sept. 10, 1918), Orange, Essex County, NJ',
          notes: 'Names wife Ella Fischer as nearest relative at 63 Essex Ave., Orange, NJ—just six months before her March 4, 1919 death.'
        }
      ],
      sources: [
        { label: 'New York Times Death Notice — Ella A. (Haas) Fischer (Mar. 6, 1919, p. 11)', url: 'https://www.newspapers.com/image/20480242/?article=51b6df37-8523-4567-a10d-662414a6deb8' },
        { label: 'New Jersey Death Index — Ella A. Fischer (Mar. 1919, Orange, NJ)', url: 'https://www.ancestry.com/' },
        { label: 'NYC Marriage Index (Apr. 2, 1907) & Birth Cert #14183 (May 9, 1909)', url: 'https://a860-historicalvitalrecords.nyc.gov/' },
        { label: '1910 Brooklyn Census & 1918 Orange, NJ WWI Draft Card', url: 'https://www.ancestry.com/' },
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' }
      ]
    },

    // =========================================================================
    // GENERATION 5 — LANG, MUHLY, KOENIG, O'DONNELL/MAYFIELD & FISCHER/DRAEGER
    // =========================================================================
    {
      id: 'george-koenig-wurttemberg',
      name: 'George Koenig',
      dates: 'b. c. 1823',
      birthYear: 1823,
      birthPlace: 'Württemberg, Germany',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Strong-lead Württemberg-born father of William Frederick Koenig (1880 Baltimore Census, 25 N. Caroline St.)',
      summary: 'Born circa 1823 in Württemberg, Germany; enumerated in the 1880 Baltimore Federal Census at 25 N. Caroline St. with Bavarian-born wife Margaret (b. c. 1832) and Maryland-born son William Koenig (age 16, Cooper)—closely matching William Frederick Koenig\'s February 1865 Maryland birth. Classified Strong Lead pending direct marriage-record confirmation.',
      tidbits: [
        {
          title: '1880 Baltimore Census Match (25 N. Caroline St.)',
          text: 'Enumerates George Koenig (Württemberg) and wife Margaret (Bavaria) raising 16-year-old cooper William Koenig in Baltimore—aligning seamlessly with Samuel Lang\'s Baden-Württemberg & Hesse Journey and Bavaria & Western Austria DNA.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'Strong-lead Gen 5 father of William Frederick Koenig via the 1880 Baltimore Census (25 N. Caroline St.); verify via Baltimore marriage/church records.',
      documents: [
        {
          file: 'sources/william-koenig-1880-census.jpg',
          thumb: 'sources/thumbs/william-koenig-1880-census.jpg',
          title: 'George & Margaret Koenig with William (16) — 1880 U.S. Census (Baltimore)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Baltimore, Maryland (25 N. Caroline St.)',
          notes: 'Enumerates Württemberg-born George Koenig (b. c. 1823) and Bavarian-born Margaret with 16-year-old cooper son William Koenig.'
        }
      ],
      sources: [
        { label: '1880 U.S. Federal Census — Baltimore, MD (25 N. Caroline St.)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'margaret-koenig-bavaria',
      name: 'Margaret Koenig',
      dates: 'b. c. 1832',
      birthYear: 1832,
      birthPlace: 'Bavaria, Germany',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Strong-lead Bavaria-born mother of William Frederick Koenig (1880 Baltimore Census, 25 N. Caroline St.)',
      summary: 'Born circa 1832 in Bavaria, Germany; enumerated in the 1880 Baltimore Federal Census at 25 N. Caroline St. with Württemberg-born husband George Koenig (b. c. 1823) and 16-year-old Maryland-born son William Koenig (Cooper). Classified Strong Lead pending direct marriage-record confirmation.',
      tidbits: [
        {
          title: 'Bavarian Root in 1880 Baltimore Census',
          text: 'Her Bavarian birth alongside husband George Koenig\'s Württemberg origin adds a compelling southern German anchor on the Koenig branch behind Jennie Koenig Lang.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['dna-bavaria-austria', 'journey-hesse'],
      chartNotes: 'Strong-lead Gen 5 mother of William Frederick Koenig via 1880 Baltimore Census; maiden surname awaits marriage/church record.',
      documents: [
        {
          file: 'sources/william-koenig-1880-census.jpg',
          thumb: 'sources/thumbs/william-koenig-1880-census.jpg',
          title: 'George & Margaret Koenig with William (16) — 1880 U.S. Census (Baltimore)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Baltimore, Maryland (25 N. Caroline St.)',
          notes: 'Enumerates Bavaria-born Margaret Koenig (b. c. 1832) with husband George Koenig and son William (16, Cooper).'
        }
      ],
      sources: [
        { label: '1880 U.S. Federal Census — Baltimore, MD (25 N. Caroline St.)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'robert-odonnell',
      name: 'Robert O\'Donnell',
      dates: 'c. 1837 – Jan. 18, 1893',
      birthYear: 1837,
      deathYear: 1893,
      birthPlace: 'Ireland',
      deathPlace: 'Manhattan, New York',
      branch: 'donovan',
      generation: 5,
      status: 'verified',
      tagline: 'Irish-born Manhattan ancestor; father of Margaret Charlotte "Lottie" O\'Donnell',
      summary: 'Born circa 1837 in Ireland and died January 18, 1893, in Manhattan, New York. Married NYC-born Sarah J. Mayfield; father of Margaret Charlotte "Lottie" O\'Donnell (1876–1940) and maternal grandfather of Frank Robert Donovan (1906–1975).',
      tidbits: [
        {
          title: 'Irish Immigrant Ancestor of the Donovan–O\'Donnell Line',
          text: 'Emigrated from Ireland to Manhattan, where he married New York native Sarah J. Mayfield and raised daughter Lottie O\'Donnell.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster'],
      sources: [
        { label: 'NYC Vital Death Index — Robert O\'Donnell (Jan. 18, 1893, Manhattan)', url: 'https://a860-historicalvitalrecords.nyc.gov/' }
      ]
    },
    {
      id: 'sarah-mayfield',
      name: 'Sarah J. Mayfield',
      maidenName: 'Mayfield',
      nicknames: ['Sarah J. O\'Donnell'],
      dates: 'c. 1851 – May 25, 1915',
      birthYear: 1851,
      deathYear: 1915,
      birthPlace: 'New York, New York',
      deathPlace: 'Bronx, New York',
      branch: 'donovan',
      generation: 5,
      status: 'verified',
      tagline: 'NYC-born mother of Lottie O\'Donnell; lived with Frank T. & Lottie Donovan on West 146th St. in 1910',
      summary: 'Born circa 1851 in New York City and died May 25, 1915, in the Bronx, New York. Wife of Irish-born Robert O\'Donnell (c. 1837–1893) and mother of Margaret Charlotte "Lottie" O\'Donnell. Enumerated at age 59 in the 1910 Manhattan Census on West 146th St. as mother-in-law inside the household of Frank Timothy Donovan, Lottie, and 4-year-old grandson Frank Robert Donovan.',
      tidbits: [
        {
          title: 'Three-Generation West 146th St. Household (1910 Census)',
          text: 'Her presence as mother-in-law "Sarah J. O\'Donnell" (age 59) in the 1910 West 146th St. Manhattan household of Frank T. and Lottie Donovan directly bridges the O\'Donnell–Mayfield and Donovan lines.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-england'],
      documents: [
        {
          file: 'sources/frank-donovan-1910-census.jpg',
          thumb: 'sources/thumbs/frank-donovan-1910-census.jpg',
          title: 'Frank T. & Lottie Donovan — 1910 U.S. Census (Manhattan, NY)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Manhattan, New York (West 146th St.)',
          notes: 'Enumerates widowed mother-in-law Sarah J. O\'Donnell (age 59, b. NY) living with Frank T. Donovan, Lottie, and grandson Frank (4).'
        }
      ],
      sources: [
        { label: '1910 U.S. Federal Census — Manhattan, NY (West 146th St.)', url: 'https://www.ancestry.com/' },
        { label: 'NYC Vital Death Index — Sarah J. O\'Donnell (May 25, 1915, Bronx)', url: 'https://a860-historicalvitalrecords.nyc.gov/' }
      ]
    },
    {
      id: 'mathias-fischer-sr',
      name: 'Mathias J. Fischer Sr.',
      dates: '19th c.',
      birthPlace: 'Germany',
      deathPlace: 'New York',
      branch: 'fischer',
      generation: 5,
      status: 'verified',
      tagline: 'German-born father of NYC banker Mathias Joseph Fischer (1886–1965)',
      summary: 'Born in Germany; married Maryland-born Louise Draeger and settled in New York City, where son Mathias Joseph Fischer was born April 23, 1886. Documented as father on Mathias Joseph Fischer\'s July 30, 1965 Pennsylvania Certificate of Death (#070409-65).',
      tidbits: [
        {
          title: 'Proven via Son\'s 1965 Pennsylvania Death Certificate',
          text: 'Pennsylvania Death Certificate #070409-65 confirms German-born Mathias J. Fischer Sr. and Maryland-born Louise Draeger as the parents of Corn Exchange Bank banker Mathias Joseph Fischer.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-nw-germany', 'dna-bavaria-austria'],
      documents: [
        {
          file: 'sources/mathias-fischer-1965-pa-death-cert.jpg',
          thumb: 'sources/thumbs/mathias-fischer-1965-pa-death-cert.jpg',
          title: 'Mathias J. Fischer — 1965 PA Certificate of Death',
          year: 1965,
          type: 'death',
          citation: 'Pennsylvania Certificate of Death #070409-65 (July 30, 1965, Buck Hill Falls, PA)',
          notes: 'Names Mathias J. Fischer Sr. (born Germany) and Louise Draeger (born Maryland) as parents of Mathias Joseph Fischer.'
        }
      ],
      sources: [
        { label: 'Pennsylvania Certificate of Death #070409-65 — Mathias J. Fischer (1965)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'louise-draeger',
      name: 'Louise Draeger',
      maidenName: 'Draeger',
      nicknames: ['Louisa Draeger', 'Louise Fischer'],
      dates: '19th c.',
      birthPlace: 'Maryland',
      deathPlace: 'New York',
      branch: 'fischer',
      generation: 5,
      status: 'verified',
      tagline: 'Maryland-born mother of NYC banker Mathias Joseph Fischer (1886–1965)',
      summary: 'Born in Maryland; married German-born Mathias J. Fischer Sr. and raised son Mathias Joseph Fischer (b. Apr. 23, 1886, NYC) in New York. Documented on her son\'s July 30, 1965 Pennsylvania Certificate of Death (#070409-65)—revealing an early Maryland root on the Fischer line.',
      tidbits: [
        {
          title: 'Unexpected Early Maryland Root on the Fischer Line',
          text: 'Son Mathias Joseph Fischer\'s 1965 PA death certificate records his mother Louise Draeger as born in Maryland—nearly a century before granddaughter Mara Donovan settled in Baltimore.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-nw-germany'],
      documents: [
        {
          file: 'sources/mathias-fischer-1965-pa-death-cert.jpg',
          thumb: 'sources/thumbs/mathias-fischer-1965-pa-death-cert.jpg',
          title: 'Mathias J. Fischer — 1965 PA Certificate of Death',
          year: 1965,
          type: 'death',
          citation: 'Pennsylvania Certificate of Death #070409-65 (July 30, 1965, Buck Hill Falls, PA)',
          notes: 'Lists Louise Draeger (born Maryland) as mother of Mathias Joseph Fischer.'
        }
      ],
      sources: [
        { label: 'Pennsylvania Certificate of Death #070409-65 — Mathias J. Fischer (1965)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'j-carl-lang',
      name: 'Charles John Lang',
      nicknames: ['J. Carl Lang', 'John C. Lang', 'Charles Lang'],
      dates: 'Feb. 12, 1830 – Dec. 11, 1880',
      birthYear: 1830,
      deathYear: 1880,
      birthPlace: 'Hesse-Darmstadt, Germany',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 5,
      status: 'verified',
      tagline: 'Hesse-Darmstadt immigrant confectioner & baker at 294 Light St., Baltimore; son-in-law of Eberhard Muhly',
      summary: 'Born February 12, 1830, in Hesse-Darmstadt, Germany, and died December 11, 1880, in Baltimore, Maryland, at age 50. Operated as a confectioner and baker at 294 Light Street in South Baltimore. Married Caroline Lisette Maria Muhly (daughter of bakery founder Eberhard Muhly) and fathered C.C. Lang & Son founder Charles Conrad Lang. Both the 1870 and 1880 Baltimore censuses show father-in-law Eberhard Muhly living directly in their household.',
      tidbits: [
        {
          title: 'Confectioner & Baker at 294 Light St. (1860, 1870 & 1880 Censuses)',
          text: 'Verified across the 1860, 1870 (Ward 17, p. 154, Dwelling 1228 — Confectioner, birthplace explicitly recorded "Hesse Darmstadt"), and 1880 (294 Light St.) Baltimore Federal Censuses as a South Baltimore confectioner/baker—directly anchoring Samuel\'s Hesse DNA Journey alongside father-in-law Eberhard Muhly (age 79 in their 1880 home).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'Exact vital dates (Feb. 12, 1830 – Dec. 11, 1880), 294 Light St. bakery/confectionery trade, and Hesse-Darmstadt birthplace verified across primary 1860, 1870 (Ward 17, Dwelling 1228), and 1880 Baltimore censuses.',
      documents: [
        {
          file: 'sources/charles-j-lang-1860-census.jpg',
          thumb: 'sources/thumbs/charles-j-lang-1860-census.jpg',
          title: 'Charles J. & Caroline Lang — 1860 U.S. Census (Baltimore, MD)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Baltimore, Maryland',
          notes: 'Enumerates Charles J. Lang and wife Caroline (Muhly) Lang with young son Charles Conrad Lang in Baltimore.'
        },
        {
          file: 'sources/charles-j-lang-1870-census.jpg',
          thumb: 'sources/thumbs/charles-j-lang-1870-census.jpg',
          title: 'Charles J. & Caroline Lang (Hesse-Darmstadt) — 1870 U.S. Census (Baltimore Ward 17)',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Baltimore Ward 17, Maryland (p. 154, Dwelling 1228)',
          notes: 'Records Confectioner Charles J. Lang with explicit birthplace "Hesse Darmstadt" alongside wife Caroline and household.'
        },
        {
          file: 'sources/charles-j-lang-1880-census.jpg',
          thumb: 'sources/thumbs/charles-j-lang-1880-census.jpg',
          title: 'John C. & Caroline Lang with Eberhard Muhly (79) — 1880 U.S. Census (Baltimore)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Baltimore, Maryland (294 Light St.)',
          notes: 'Shows John C. ("Charles") & Caroline Lang operating at 294 Light St. with father-in-law Eberhardt Muhley (age 79) living in their home just months before Charles\'s Dec. 1880 death.'
        }
      ],
      sources: [
        { label: '1860, 1870 (Ward 17) & 1880 (294 Light St.) Baltimore Federal Censuses', url: 'https://www.ancestry.com/' },
        { label: 'Maryland State Archives — 1870 Baltimore Census Index (MSA S 453)', url: 'https://msa.maryland.gov/msa/speccol/sc5800/sc5881/000001/html/s453.html' },
        { label: 'FamilySearch — 1870 Baltimore Census (Charles Lang & Everhart Muhley)', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'caroline-muhly-lang',
      name: 'Caroline Lisette Maria Muhly',
      maidenName: 'Muhly',
      nicknames: ['Caroline Muhly Lang'],
      dates: 'Mar. 7, 1830 – Nov. 21, 1908',
      birthYear: 1830,
      deathYear: 1908,
      birthPlace: 'Elberfeld (Wuppertal), Rhineland, Prussia',
      deathPlace: 'Baltimore, Maryland',
      branch: 'muhly',
      generation: 5,
      status: 'verified',
      portrait: 'sources/caroline-muhly-lang-portrait.jpg',
      tagline: 'Sparked Baltimore\'s Augsburg Lutheran Home on her 1892 birthday with a $3.00 "Augsburg Acorn" collection; archival portrait preserved',
      summary: 'Born March 7, 1830, in Elberfeld (modern Wuppertal, Prussia), biological daughter of Eberhard Muhly and his first wife Johanna Carolina Klotz (d. 1839), and raised in Baltimore by stepmother Louisa Eitel; died November 21, 1908, at 916 Light St., Baltimore at age 78 (Baltimore Sun death notice Nov. 22, 1908, p. 4; funeral at Martini German Lutheran Church, Sharp & Henrietta Sts.). Married Light Street confectioner/baker Charles John ("J. Carl") Lang and became the mother of C.C. Lang & Son founder Charles Conrad Lang. A pillar of Martini German Evangelical Lutheran Church, she sparked the founding of the Augsburg Home in 1892.',
      tidbits: [
        {
          title: 'The $3.00 "Augsburg Acorn" (1892)',
          text: 'After hearing of two homeless orphans in early 1892, Caroline Lang gathered Martini Lutheran friends and took up a $3.00 collection—dubbed the "Augsburg Acorn"—launching the Ladies Society (May 1892) and Baltimore\'s historic Augsburg Lutheran Home (746 W. Lexington St. in 1893; Campfield Rd. in 1921).',
          confidence: 'verified'
        },
        {
          title: 'Solved: "C. Lang\'s Wife" vs. "C.C. Lang\'s Wife"',
          text: 'German Marylanders quotes earlier sources calling her "C Lang\'s wife, Caroline", which later retellings erroneously turned into "wife of C.C. Lang" (or even "Charles Gottlieb Lang"). Impossible in 1892: Charles Gottlieb was 2 years old and Charles Conrad was married to Elizabeth Kratz! "C. Lang" was her late husband Charles John Lang—making her C.C. Lang\'s MOTHER.',
          confidence: 'verified'
        },
        {
          title: 'Distinct From Half-Sister Louiza Caroline Muhly (1845)',
          text: 'Eberhard Muhly\'s second wife Louisa Eitel later bore a younger daughter Louiza Caroline Muhly (Sept. 4, 1845 – 1926); Caroline Lisette Maria Muhly (Mar. 7, 1830 – Nov. 21, 1908) was the elder half-sister born from Eberhard\'s first Elberfeld marriage to Johanna Carolina Klotz.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      documents: [
        {
          file: 'sources/caroline-muhly-lang-portrait.jpg',
          thumb: 'sources/thumbs/caroline-muhly-lang-portrait.jpg',
          title: 'Caroline Lisette Maria (Muhly) Lang — Archival Portrait',
          year: 1895,
          type: 'photo',
          citation: 'Family Archival Photograph — Caroline Lisette Maria (Muhly) Lang (1830–1908)',
          notes: 'Preserved archival studio portrait of Caroline Muhly Lang, daughter of Eberhard Muhly and mother of C.C. Lang founder Charles Conrad Lang.'
        },
        {
          file: 'sources/caroline-muhly-lang-1908-sun-obit.jpg',
          thumb: 'sources/thumbs/caroline-muhly-lang-1908-sun-obit.jpg',
          title: 'Caroline L. (Muhly) Lang — Nov. 22, 1908 Baltimore Sun Death Notice',
          year: 1908,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Nov. 22, 1908, p. 4 (Newspapers.com)',
          notes: 'Reports her death Nov. 21, 1908 at 916 Light St., Baltimore, with funeral services at Martini German Lutheran Church (Sharp & Henrietta Sts.).'
        },
        {
          file: 'sources/charles-j-lang-1860-census.jpg',
          thumb: 'sources/thumbs/charles-j-lang-1860-census.jpg',
          title: 'Charles J. & Caroline Lang — 1860 U.S. Census (Baltimore, MD)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Baltimore, Maryland',
          notes: 'Enumerates Caroline (Muhly) Lang with husband Charles J. Lang and son Charles Conrad Lang in Baltimore.'
        },
        {
          file: 'sources/charles-j-lang-1870-census.jpg',
          thumb: 'sources/thumbs/charles-j-lang-1870-census.jpg',
          title: 'Charles J. & Caroline Lang (Hesse-Darmstadt) — 1870 U.S. Census (Baltimore Ward 17)',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Baltimore Ward 17, Maryland (p. 154, Dwelling 1228)',
          notes: 'Enumerates Caroline Lang in Ward 17 alongside Hesse-Darmstadt confectioner husband Charles J. Lang.'
        },
        {
          file: 'sources/charles-j-lang-1880-census.jpg',
          thumb: 'sources/thumbs/charles-j-lang-1880-census.jpg',
          title: 'John C. & Caroline Lang with Eberhard Muhly (79) — 1880 U.S. Census (Baltimore)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Baltimore, Maryland (294 Light St.)',
          notes: 'Shows Caroline Lang at 294 Light St. with husband John C. Lang, son Charles Conrad, and her 79-year-old father Eberhardt Muhley living right in their home.'
        }
      ],
      sources: [
        { label: 'Baltimore Sun Death Notice — Caroline L. (Muhly) Lang (Nov. 22, 1908, p. 4)', url: 'https://www.newspapers.com/image/372970689/?article=a80a2759-5039-4569-8414-09b0fce415fc' },
        { label: '1860, 1870 & 1880 Baltimore Federal Censuses + Archival Portrait', url: 'https://www.ancestry.com/' },
        { label: 'German Marylanders — Augsburg Home & C.C. Lang', url: 'https://www.germanmarylanders.org/' },
        { label: 'FamilySearch — Eberhard Muhly & Johanna Carolina Klotz', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'christian-muhly',
      name: 'Christian Muhly',
      dates: '1841 – 1887',
      birthYear: 1841,
      deathYear: 1887,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Baltimore, Maryland',
      branch: 'muhly',
      generation: 5,
      status: 'verified',
      tagline: 'Eldest Baltimore-born son of Eberhard Muhly & Louisa Eitel who took over Muhly\'s Bakery post–Civil War',
      summary: 'Born in 1841 in Baltimore, Maryland (disproving secondary claims that Eberhard Muhly immigrated as late as 1852), and died in 1887. Younger half-brother of Caroline Muhly Lang. Inherited day-to-day operations of Muhly\'s Bakery on S. Charles Street after the Civil War when Eberhard pivoted to homeopathic medicine, launching a Baltimore bakery dynasty that lasted ~165 years.',
      tidbits: [
        {
          title: 'Proof of Pre-1841 Muhly Immigration',
          text: 'Christian\'s 1841 birth in Baltimore (alongside eight younger Baltimore-born siblings through 1858) proves Eberhard Muhly settled in Maryland by early 1840—more than a decade earlier than German Marylanders\' erroneous "~1852" date.',
          confidence: 'verified'
        },
        {
          title: 'Successor to Federal Hill\'s Muhly Bakery',
          text: 'Took over his father\'s 1115 S. Charles Street bakery after the Civil War, keeping the family name on Baltimore loaves, cakes, and pastries across four generations.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'FamilySearch — Christian Muhly (1841–1887)', url: 'https://www.familysearch.org/' },
        { label: 'WikiTree — Muhly Family of Baltimore', url: 'https://www.wikitree.com/' },
        { label: 'German Marylanders — Eberhard Muhly', url: 'https://www.germanmarylanders.org/' }
      ]
    },

    // =========================================================================
    // GENERATION 6 — EBERHARD MUHLY & HIS TWO WIVES
    // =========================================================================
    {
      id: 'eberhard-muhly',
      name: 'Eberhard Muhly',
      nicknames: ['Everhart Muhley'],
      dates: 'June 8, 1801 – Aug. 22, 1885',
      birthYear: 1801,
      deathYear: 1885,
      birthPlace: 'Allendorf an der Lumda, Hesse-Darmstadt',
      deathPlace: 'Baltimore, Maryland',
      branch: 'muhly',
      generation: 6,
      status: 'verified',
      tagline: 'Cabinetmaker → 1855 bakery founder → Civil War gingerbread baker → Light St. homeopathic doctor → 1st president of Martini Lutheran',
      summary: 'Born June 8, 1801, in Allendorf an der Lumda, Hesse-Darmstadt (Gießen district, Middle Hesse—dead center of Samuel Lang\'s Hesse DNA Journey!), son of Johann Christoph Muhly and Anna Catharina Stroh; died August 22, 1885, in Baltimore. Worked as a cabinetmaker (Schreiner) in Elberfeld (m. Johanna Carolina Klotz May 17, 1829; d. 1839), immigrated to Baltimore by early 1840 (m. Louisa Eitel Mar. 29, 1840), built a backyard brick bread oven at 1115 S. Charles St. that spawned a ~165-year Baltimore bakery institution, later practiced homeopathic medicine on Light Street, and served as first president of Martini German Evangelical Lutheran Church (1867).',
      tidbits: [
        {
          title: 'From Scrap Carpentry Wood to a ~165-Year Bakery Dynasty',
          text: 'Built a backyard brick oven on S. Charles Street fired with scrap carpentry wood to feed his large family, charged neighborhood women 2¢/loaf to bake their own dough, began selling his own loaves for 5¢, and quit carpentry by 1855. Muhly\'s Gem Bakery survived until c. 2020–21 (receiving a July 2020 Maryland COVID grant at Lexington Market)!',
          confidence: 'verified'
        },
        {
          title: 'Civil War Gingerbread Under Gen. Benjamin Butler',
          text: 'When Union Gen. Benjamin Butler\'s troops occupied Federal Hill in 1861, they commandeered Eberhard\'s bakery on S. Charles Street—and Union soldiers stationed on the hill famously prized his gingerbread.',
          confidence: 'verified'
        },
        {
          title: 'Dr. Eberhard Muhly: 30 Years as a South Baltimore Homeopathic Physician (1885 Sun Notice!)',
          text: 'His August 25, 1885 Baltimore Sun career & funeral notice (p. 4) reveals he was styled "Dr. Eberhard Muhly" (296 Light St.), having practiced as a homeopathic physician in South Baltimore continuously from 1855 until his death on August 22, 1885 (in his 84th year). Elected 1st president of Martini German Evangelical Lutheran Church (org. May 1867), where descendants donated a "Christ Healing the Sick" stained-glass window; funeral held at St. Paul\'s German Lutheran Church with interment in German Lutheran Cemetery inside Druid Hill Park.',
          confidence: 'verified'
        },
        {
          title: 'Wild True-Crime Footnote: "The Keepers" (1969)',
          text: 'Muhly\'s later operated a branch at Edmondson Village (and a Hecht Co. counter). On November 7, 1969—the night Sister Cathy Cesnik disappeared—Baltimore police found a box of buns from Edmondson Village\'s Muhly\'s Bakery inside her abandoned car.',
          confidence: 'verified'
        },
        {
          title: 'Birth & Immigration Dates Verified (June 1801; Baltimore 1836–1840)',
          text: 'German Marylanders erroneously prints "June 8, 1804 / immigrated ~1852." Primary CompGen OFB Rabenau (113 Muhly entries in Allendorf an der Lumda) and the Aug. 25, 1885 Baltimore Sun confirm June 1801 birth; the 1885 Sun states he came to Baltimore in 1836, while Baltimore marriage records confirm his Mar. 29, 1840 wedding to Louisa Eitel and 1841–1858 Baltimore-born children.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      documents: [
        {
          file: 'sources/eberhard-muhly-1885-sun-obit.jpg',
          thumb: 'sources/thumbs/eberhard-muhly-1885-sun-obit.jpg',
          title: 'Dr. Eberhard Muhly — Aug. 25, 1885 Baltimore Sun Funeral & Career Notice',
          year: 1885,
          type: 'newspaper',
          citation: 'The Baltimore Sun, August 25, 1885, p. 4 (Newspapers.com)',
          notes: 'Major career notice for "Dr. Eberhard Muhly" (296 Light St.): born June 1801 in Germany, came to Baltimore in 1836, practiced as a South Baltimore homeopathic physician from 1855 until his death Aug. 22, 1885 (in his 84th year); funeral at St. Paul\'s German Lutheran Church, interment German Lutheran Cemetery (Druid Hill Park).'
        },
        {
          file: 'sources/charles-j-lang-1880-census.jpg',
          thumb: 'sources/thumbs/charles-j-lang-1880-census.jpg',
          title: 'John C. & Caroline Lang with Eberhard Muhly (79) — 1880 U.S. Census (Baltimore)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Baltimore, Maryland (294 Light St.)',
          notes: 'Primary 1880 census enumerating Grandfather "Eberhardt Muhley" (age 79) living in the 294 Light St. home of daughter Caroline and son-in-law Charles John Lang.'
        }
      ],
      sources: [
        { label: 'Baltimore Sun — Dr. Eberhard Muhly Career & Funeral Notice (Aug. 25, 1885, p. 4)', url: 'https://www.newspapers.com/image/371778415/' },
        { label: '1880 Baltimore Federal Census (294 Light St.)', url: 'https://www.ancestry.com/' },
        { label: 'CompGen OFB Rabenau — Allendorf an der Lumda (113 Muhly Entries)', url: 'https://www.online-ofb.de/rabenau/' },
        { label: 'CompGen OFB Baltimore — Sister Christina Muhly (b. 1812 Allendorf)', url: 'https://www.online-ofb.de/baltimore/' },
        { label: 'Martini Lutheran Church — Heritage & Eberhard Muhly', url: 'https://www.martinilutheran.org/' },
        { label: 'German Marylanders — Eberhard Muhly & Muhly\'s Bakery', url: 'https://www.germanmarylanders.org/' },
        { label: 'FamilySearch — Eberhard Muhly (1801–1885)', url: 'https://www.familysearch.org/' },
        { label: 'Wikipedia — Murder of Cathy Cesnik (Edmondson Village Muhly\'s Buns)', url: 'https://en.wikipedia.org/wiki/Murder_of_Cathy_Cesnik' }
      ]
    },
    {
      id: 'johanna-carolina-klotz',
      name: 'Johanna Carolina Klotz',
      maidenName: 'Klotz',
      dates: 'm. May 17, 1829 – d. 1839',
      deathYear: 1839,
      birthPlace: 'Elberfeld (Wuppertal), Rhineland, Prussia',
      deathPlace: 'Elberfeld (Wuppertal), Rhineland, Prussia',
      branch: 'muhly',
      generation: 6,
      status: 'verified',
      tagline: 'First wife of Eberhard Muhly & biological 4x great-grandmother of the Lang line via daughter Caroline Muhly',
      summary: 'Married cabinetmaker (Schreiner) Eberhard Muhly on May 17, 1829, in Elberfeld, Rhineland, Prussia (now Wuppertal, an early industrial textile and craft center in North Rhine-Westphalia). Died in Elberfeld in 1839 without immigrating to Baltimore, leaving young daughter Caroline Muhly (~1830) as the biological bridge to the Lang family.',
      tidbits: [
        {
          title: 'Biological Ancestor (Distinct From Stepmother Louisa Eitel)',
          text: 'Because Caroline Muhly Lang was born c. 1830 near Wuppertal/Elberfeld—a year after Johanna Carolina Klotz\'s May 17, 1829 Elberfeld marriage and a decade before Eberhard married Louisa Eitel in Baltimore—Johanna Carolina Klotz is the true biological ancestor of the Lang line.',
          confidence: 'strong-lead'
        },
        {
          title: 'NW Germany DNA Anchor',
          text: 'Her roots in Elberfeld / Wuppertal (Bergisches Land, North Rhine-Westphalia) directly support Samuel Lang\'s 15% Northwestern Germany ancestry. Local 1829–30 Elberfeld maps even mark a Klotzbach/Klotzbahn district (familial link unproven).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-nw-germany'],
      nextLookups: [
        'Inspect Elberfeld Zivilstandsregister (May 17, 1829 marriage record via Stadtarchiv Wuppertal / FamilySearch film) for Johanna Carolina Klotz\'s parents and Caroline\'s exact 1830 birth record'
      ],
      sources: [
        { label: 'FamilySearch — May 17, 1829 Elberfeld Marriage', url: 'https://www.familysearch.org/' },
        { label: 'Wuppertal Historical Archive Context (mi-wuppertal.de)', url: 'https://www.mi-wuppertal.de/' }
      ]
    },
    {
      id: 'louisa-eitel',
      name: 'Louisa Eitel',
      maidenName: 'Eitel',
      nicknames: ['Luisa Eitel', 'Louisa Muhly'],
      dates: 'c. 1815 – 1861',
      birthYear: 1815,
      deathYear: 1861,
      birthPlace: 'Germany',
      deathPlace: 'Baltimore, Maryland',
      branch: 'muhly',
      generation: 6,
      status: 'verified',
      tagline: 'Second wife of Eberhard Muhly (m. Mar. 29, 1840 Baltimore); raised Caroline & bore 9 Baltimore-born Muhly children',
      summary: 'Born around 1815 in Germany and died in 1861 in Baltimore at age ~46. Married widower Eberhard Muhly on March 29, 1840, in Baltimore, Maryland, becoming stepmother to young Caroline Muhly and mother of nine American-born children—including Christian Muhly, who took over the family bakery.',
      tidbits: [
        {
          title: 'Matriarch of Nine Baltimore-Born Children (1841–1858)',
          text: 'Bore Christian (1841–1887), George Heinrich (1843–1874), Louiza Caroline (Sept. 4, 1845 – 1926), Catherine (1847–1850), Henry Anton (1850–1933), John Eberhard (1852–1933), Eberhard (1854–1854), Catherine (1855–1879), and Elizabeth Maria (1858–1936).',
          confidence: 'verified'
        },
        {
          title: 'Poignant 1861 Passing on the Eve of Federal Hill\'s Occupation',
          text: 'Died in 1861 at approximately age 46—the very year the Civil War broke out and Union Gen. Benjamin Butler\'s army occupied Federal Hill and commandeered Eberhard\'s bakery.',
          confidence: 'verified'
        }
      ],
      nextLookups: [
        'Check 1840 Baltimore German Lutheran/Reformed marriage registers and 1861 burial ledgers for Louisa Eitel\'s exact German hometown, parents, and exact death date'
      ],
      sources: [
        { label: 'FamilySearch — Louisa (Luisa) Eitel & Eberhard Muhly', url: 'https://www.familysearch.org/' },
        { label: 'WikiTree — Baltimore Muhly Children', url: 'https://www.wikitree.com/' }
      ]
    },

    // =========================================================================
    // GENERATION 7 — ALLENDORF AN DER LUMDA, HESSE ROOTS
    // =========================================================================
    {
      id: 'johann-christoph-muhly',
      name: 'Johann Christoph Muhly',
      dates: 'b. July 4, 1779',
      birthYear: 1779,
      birthPlace: 'Allendorf an der Lumda, Hesse-Darmstadt',
      deathPlace: 'Hesse-Darmstadt, Germany',
      branch: 'muhly',
      generation: 7,
      status: 'verified',
      tagline: 'Born July 4, 1779 in Allendorf an der Lumda, Hesse; father of Baltimore bakery founder Eberhard Muhly',
      summary: 'Born July 4, 1779, in Allendorf an der Lumda, Gießen district, Hesse-Darmstadt (corroborated across CompGen OFB Rabenau/Gießen and WikiTree), son of Johann Anton Muhly and Anna Sabine Pickhardt. Married Anna Catharina Stroh and fathered Eberhard Muhly (b. June 8, 1801) and sister Christina Muhly (1812–1879, who also emigrated to Baltimore).',
      tidbits: [
        {
          title: '113 Muhly Entries in OFB Rabenau & Exact 1779 DOB',
          text: 'CompGen\'s Ortsfamilienbuch Rabenau/Gießen corroborates his exact birth date (July 4, 1779—age 21 years 11 months at Eberhard\'s June 8, 1801 birth) among 113 Muhly entries anchored in Allendorf an der Lumda, dead-center inside Samuel Lang\'s AncestryDNA Hesse Journey.',
          confidence: 'verified'
        },
        {
          title: 'Sibling Chain Migration to Baltimore',
          text: 'OFB Baltimore independently documents his daughter Christina Muhly (b. June 2, 1812, Allendorf an der Lumda; d. 1879 Baltimore City), showing Eberhard was not the only Allendorf Muhly sibling to settle in Baltimore.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      sources: [
        { label: 'CompGen OFB Rabenau / Gießen — Allendorf an der Lumda', url: 'https://www.online-ofb.de/rabenau/' },
        { label: 'CompGen OFB Baltimore — Christina Muhly (1812–1879)', url: 'https://www.online-ofb.de/baltimore/' },
        { label: 'WikiTree — Johann Christoph Muhly (b. 1779)', url: 'https://www.wikitree.com/' },
        { label: 'FamilySearch — Johann Christoph Muhly', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'anna-catharina-stroh',
      name: 'Anna Catharina Stroh',
      maidenName: 'Stroh',
      dates: 'b. Dec. 13, 1779',
      birthYear: 1779,
      birthPlace: 'Allendorf an der Lumda, Hesse-Darmstadt',
      deathPlace: 'Hesse-Darmstadt, Germany',
      branch: 'muhly',
      generation: 7,
      status: 'verified',
      tagline: 'Born Dec. 13, 1779 in Allendorf an der Lumda, Hesse; mother of Eberhard Muhly',
      summary: 'Born December 13, 1779, in Allendorf an der Lumda, Hesse-Darmstadt (indexed verbatim in CompGen\'s OFB Rabenau as "STROH, Anna Catharina ✶ 13.12.1779 in Allendorf/Lumda"—age 21.5 at Eberhard\'s June 8, 1801 birth). Wife of Johann Christoph Muhly and mother of Baltimore bakery founder Eberhard Muhly.',
      tidbits: [
        {
          title: 'Middle Hesse Ancestral Anchor (OFB Rabenau)',
          text: 'With her husband Johann Christoph Muhly (also born 1779 in Allendorf an der Lumda), anchors the paternal Hessian lineage ~65 km north of Frankfurt.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse'],
      nextLookups: [
        'Request the Allendorf an der Lumda Stroh Familienbogen (OFB Rabenau compiler / Archion Hesse parish churchbooks) to identify Anna Catharina Stroh\'s parents'
      ],
      sources: [
        { label: 'CompGen OFB Rabenau — Anna Catharina Stroh (Dec. 13, 1779)', url: 'https://www.online-ofb.de/rabenau/' },
        { label: 'FamilySearch — Eberhard Muhly Parents', url: 'https://www.familysearch.org/' }
      ]
    },

    // =========================================================================
    // GENERATION 8 — 18TH-CENTURY ALLENDORF AN DER LUMDA, HESSE
    // =========================================================================
    {
      id: 'johann-anton-muhly',
      name: 'Johann Anton Muhly',
      dates: 'Apr. 10, 1748 – 1812',
      birthYear: 1748,
      deathYear: 1812,
      birthPlace: 'Allendorf an der Lumda, Hesse-Darmstadt',
      deathPlace: 'Lumda, Gießen, Hesse-Darmstadt',
      branch: 'muhly',
      generation: 8,
      status: 'strong-lead',
      tagline: '1748 patriarch of the Allendorf an der Lumda Muhly clan; earliest dated ancestor on the paternal line',
      summary: 'Born April 10, 1748, in Allendorf an der Lumda (Gießen district, Hesse-Darmstadt) and died in 1812 in Lumda. Corroborated across WikiTree and CompGen OFB Gießen/Rabenau as husband of Anna Sabine Pickhardt and father of Johann Christoph Muhly (b. July 4, 1779).',
      tidbits: [
        {
          title: 'Allendorf Muhly Roots Dating Back to 1578',
          text: 'Local Hessian records in Allendorf an der Lumda document Muhly taxpayers as early as 1578, establishing more than two and a half centuries of deep Lumda-valley ancestry prior to Eberhard Muhly\'s 1840 migration to Baltimore.',
          confidence: 'verified'
        },
        {
          title: 'Family Naming Echo in Baltimore',
          text: 'His middle name Anton echoed across generations in Baltimore when grandson Eberhard Muhly named one of his American-born sons Henry Anton Muhly (1850–1933).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'Corroborated across WikiTree (exact lineage chain) and CompGen OFB Gießen/Rabenau (exact DOB 10.04.1748 & son\'s DOB 04.07.1779). Classified Strong Lead pending direct inspection of the July 1779 Allendorf parish baptismal book.',
      nextLookups: [
        'Inspect July 1779 Allendorf an der Lumda evangelical baptismal register (Archion / Hessisches Staatsarchiv Marburg) to lock Johann Anton Muhly\'s direct parentage of Johann Christoph Muhly and trace Gen 9'
      ],
      sources: [
        { label: 'CompGen OFB Gießen / Rabenau — Johann Anton Muhly (Apr. 10, 1748)', url: 'https://www.genealogy.net/' },
        { label: 'WikiTree — Johann Anton Muhly (1748–1812)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'anna-sabine-pickhardt',
      name: 'Anna Sabine Pickhardt',
      maidenName: 'Pickhardt',
      dates: '1759 – 1816',
      birthYear: 1759,
      deathYear: 1816,
      birthPlace: 'Lumda (Allendorf an der Lumda), Hesse-Darmstadt',
      deathPlace: 'Lumda, Gießen, Hesse-Darmstadt',
      branch: 'muhly',
      generation: 8,
      status: 'strong-lead',
      tagline: '18th-century Lumda, Hesse matriarch; wife of Johann Anton Muhly & grandmother of Eberhard Muhly',
      summary: 'Born in 1759 in Lumda (Allendorf an der Lumda, Gießen district, Hesse-Darmstadt) and died there in 1816. Wife of Johann Anton Muhly (1748–1812) and mother of Johann Christoph Muhly (b. July 4, 1779) on WikiTree and regional Lumda genealogies.',
      tidbits: [
        {
          title: 'Lumda Valley Pickhardt–Muhly Union',
          text: 'Both the Pickhardt and Muhly surnames appear extensively across the historic parish registers of the Lumda / Rabenau valley in Middle Hesse.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      nextLookups: [
        'Inspect Allendorf an der Lumda marriage & baptismal registers (c. 1775–1779, Archion / Marburg) for her exact marriage date to Johann Anton Muhly and her parents\' names'
      ],
      sources: [
        { label: 'WikiTree — Anna Sabine Pickhardt (1759–1816)', url: 'https://www.wikitree.com/' },
        { label: 'CompGen OFB Rabenau — Lumda Valley Families', url: 'https://www.online-ofb.de/rabenau/' }
      ]
    }
  ];

  // ===========================================================================
  // ARCHIVAL COMPUTER-PRINT TRANSCRIPTS & SOURCE URLS (All 53 Paternal Scans)
  // Hydrated onto every paternal document for the Lightbox Scan | Typed Print toggle
  // ===========================================================================
  const PATERNAL_TRANSCRIPTS = {
    'muriel-dayhoff-1965-nh-death-cert.jpg': {
      transcript: [
        '### STATE OF NEW HAMPSHIRE — CERTIFICATE OF DEATH',
        'State File No.: 65-2421',
        'Name of Deceased: Murial E. Dayhoff',
        'Date of Death: April 20, 1965',
        'Place of Death: Chesterfield Road, Keene, Cheshire County, New Hampshire',
        'Length of Stay at Place: 15 Hours',
        'Usual Residence: Walpole, Cheshire County, New Hampshire',
        'Sex / Marital Status: Female — WIDOWED (Husband: Donald Dayhoff)',
        'Date of Birth / Age: May 9, 1909 — Age 55 years, 11 months, 11 days',
        'Birthplace (as typed): Brookline, New Hampshire [clerical mishearing of Brooklyn, New York]',
        'Father: Mathaias J. Fischer',
        'Mother: Unknown [verified elsewhere as Ella Amelia Haas]',
        'Informant: Robert Donovan (son), Baltimore, Maryland',
        '### MEDICAL CERTIFICATION',
        'Cause of Death: Ingestion Monoxide Gas',
        'ICD-7 Classification: W 973.1 (Self-inflicted poisoning by motor vehicle exhaust gas)',
        'Manner of Death: SUICIDE',
        'Autopsy Performed: YES',
        'Certifying Medical Referee: James M. Ballou, M.D. ("* Seen after death"), dated April 23, 1965',
        '### DISPOSITION',
        'Method & Date: Cremation — April 27, 1965',
        'Crematory: Springfield Cemetery, Springfield, Massachusetts',
        'Funeral Director: Frank J. Foley',
        '> Printed in the 1965 Walpole Annual Town Report (p. 110): "Apr. 20 | Keene | Murial E. Dayhoff | 55."'
      ].join('\n')
    },
    'dayhoff-donovan-1951-nh-marriage.jpg': {
      transcript: [
        '### STATE OF NEW HAMPSHIRE — MARRIAGE RECORD',
        'Date & Place of Marriage: July 26, 1951 — Nashua, Hillsborough County, New Hampshire',
        'Groom: Don Richard Dayhoff',
        'Bride: Muriel Elinor (Fischer) Donovan',
        'Bride Residence: Buck Hill Falls, Monroe County, Pennsylvania (with father Mathias J. Fischer)',
        'Bride Parents: Mathias J. Fischer & Ella Amelia Haas (last residence noted: Orange, New Jersey)',
        'Prior Marital Status: Bride divorced from Frank Robert Donovan (1st marriage Dec. 25, 1925)'
      ].join('\n')
    },
    'don-dayhoff-1958-vt-death-cert.jpg': {
      transcript: [
        '### STATE OF VERMONT — CERTIFICATE OF DEATH',
        'State File No.: 0798',
        'Name of Deceased: Don Richard Dayhoff',
        'Date of Death: March 25, 1958',
        'Place of Death: Rockingham Memorial Hospital, Bellows Falls, Windham County, Vermont',
        'Usual Residence: Leach Road, Saxtons River, Town of Rockingham, Vermont',
        'Date of Birth / Age: January 3, 1898 (Hutchinson, Kansas) — Age 60',
        'Occupation: Sales Manager, Parker Pen Co. (formerly Lees Hill Rd., New Vernon, NJ)',
        'Father: Insley Leyantis Dayhoff (born Indiana)',
        'Mother: Almira Mossman / Bordeaux (born Indiana / Kansas)',
        'Informant: Mrs. Muriel Dayhoff (wife)',
        '### MEDICAL CERTIFICATION & DISPOSITION',
        'Cause of Death: Brain metastasis secondary to primary bronchogenic (lung) carcinoma (onset 1954) & heart disease',
        'Disposition: Cremated March 27, 1958 at Gardner Earl Crematory, Troy, New York'
      ].join('\n')
    },
    'don-dayhoff-1958-brattleboro-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/547980143/',
      transcript: [
        '### THE BRATTLEBORO REFORMER — MARCH 26, 1958 (PAGE 12)',
        'Subject: Don R. Dayhoff (1898–1958)',
        'Residence: Saxtons River, Vermont',
        'Career: Retired Sales Manager, Parker Pen Company',
        'Date & Place of Death: March 25, 1958, Rockingham Memorial Hospital, Bellows Falls, Vermont',
        '### SURVIVING FAMILY NAMED',
        'Widow: Mrs. Muriel Dayhoff',
        'Stepson: Robert Donovan',
        'Stepdaughters: Mrs. Robert Lang [Mara Donovan Lang] and Mrs. Bayard Nicholas [Muriel Donovan Nicholas]',
        '> Contemporary Vermont press confirmation linking Don R. Dayhoff directly to Muriel and all three Donovan children.'
      ].join('\n')
    },
    'muriel-dayhoff-1961-walpole-deed.jpg': {
      sourceUrl: 'https://www.nhdeeds.org/',
      transcript: [
        '### CHESHIRE COUNTY REGISTRY OF DEEDS — WARRANTY DEED',
        'Book & Page: Volume 686, Page 34',
        'Date Executed: September 7, 1961 (Recorded September 12, 1961)',
        'Grantors: Guy H. Bemis & Marion K. Bemis, of Walpole, Cheshire County, New Hampshire',
        'Grantee: Muriel E. Dayhoff, of Saxtons River, Town of Rockingham, Windham County, Vermont',
        'Property Conveyed: 5.9 acres — Sparhawk Hill Farm (North Road, East End, Walpole, NH), part of the Dec. 9, 1958 Sherwin tract (Vol. 651, p. 438)',
        '> Establishes Muriel E. Dayhoff\'s exact move from Saxtons River, VT to Sparhawk Hill Farm in Walpole, NH.'
      ].join('\n')
    },
    'muriel-dayhoff-1966-estate-deed.jpg': {
      sourceUrl: 'https://www.nhdeeds.org/',
      transcript: [
        '### CHESHIRE COUNTY REGISTRY OF DEEDS — EXECUTOR FIDUCIARY DEED',
        'Book & Page: Volume 748, Page 98 (Recorded March 21, 1966)',
        'Probate License: Cheshire County Probate Court License dated March 18, 1966 (following Oct. 1, 1965 license for Sparhawk Hill)',
        'Grantor: Robert F. Donovan, of Baltimore, Baltimore County, Maryland, executor under the will of Muriel E. Dayhoff, late of Walpole, New Hampshire',
        'Grantee: Penelope R. Otis',
        'Consideration: $14,000.00',
        'Property Conveyed: 9.15 acres of the Ramsay Hill Road tract (acquired by Muriel E. Dayhoff from Ethel O./R. Selkirk on May 1, 1964, Vol. 719, p. 226)',
        '### RELATED ESTATE CONVEYANCES',
        'Oct. 15, 1965 Fiduciary Deed: Executor Robert F. Donovan sold 5.9-acre Sparhawk Hill Farm for $30,000.00 to Reginald F. & Marion S. Cahalane (Albuquerque, NM)',
        'Joint Heirs Warranty Deed: Remaining 20.4 acres (surveyed Mar. 1966 by Heman Chase) conveyed to Alexander E. & Barbara K. Breckwoldt (Keene, NH) jointly by Robert F. Donovan (married, Big Sky, Gallatin Co., MT), Mara D. Lang now Mara Dudrow (married, Baltimore, MD), and Muriel D. Nicholas (single, Ridgefield, Fairfield Co., CT)'
      ].join('\n')
    },
    'muriel-donovan-1950-census.jpg': {
      transcript: [
        '### 1950 UNITED STATES FEDERAL CENSUS — BALTIMORE, MARYLAND',
        'Address: 37 Club Road, Roland Park, Baltimore, Maryland (steps from Friends School of Baltimore)',
        '### HOUSEHOLD ENUMERATION',
        '- Muriel E. Donovan — Head, Female, Divorced (age ~40, born New York)',
        '- Robert Donovan — Son, Age 22',
        '- Mara Donovan — Daughter, Age 17 (Friends School of Baltimore Class of 1950)',
        '> Captures Muriel living in Roland Park with Robert and Mara just before Mara\'s marriage to Robert A. Lang and Muriel\'s 1951 marriage to Don Dayhoff.'
      ].join('\n')
    },
    'mathias-fischer-1910-census.jpg': {
      transcript: [
        '### 1910 UNITED STATES FEDERAL CENSUS — BROOKLYN, NEW YORK',
        'Location: 390 Crescent Street, Brooklyn, Kings County, New York',
        '### HOUSEHOLD ENUMERATION',
        '- Mathias J. Fischer — Head, born Apr. 1886, New York; Occupation: Bank Clerk (Corn Exchange Bank)',
        '- Ella Amelia (Haas) Fischer — Wife, born Dec. 1888, New York (married Apr. 2, 1907)',
        '- Muriel Fischer — Daughter, infant (born May 9, 1909 at 775 Washington Ave., Brooklyn, Cert #14183)',
        '> Primary proof refuting earlier Vienna assumptions and establishing Mathias J. Fischer & Ella Haas as Muriel\'s NYC-born parents.'
      ].join('\n')
    },
    'mathias-fischer-1918-wwi-draft.jpg': {
      transcript: [
        '### WORLD WAR I DRAFT REGISTRATION CARD — SEPTEMBER 10, 1918',
        'Full Name: Mathias Joseph Fischer',
        'Date of Birth: April 23, 1886 (Age 32)',
        'Residence: 63 Essex Avenue, Orange, Essex County, New Jersey',
        'Employer: Corn Exchange Bank, 13 William Street, New York City',
        'Nearest Relative: Ella Fischer (wife), 63 Essex Avenue, Orange, New Jersey',
        '> Proves Ella Amelia (Haas) Fischer was alive on Sept. 10, 1918—six months before her March 4, 1919 death at 63 Essex Ave.'
      ].join('\n')
    },
    'mathias-fischer-1920-census.jpg': {
      transcript: [
        '### 1920 UNITED STATES FEDERAL CENSUS — BLOOMFIELD, NEW JERSEY',
        'Location: Bloomfield, Essex County, New Jersey',
        '### HOUSEHOLD ENUMERATION',
        '- Mathias J. Fischer — Head, Age 33, WIDOWED, born New York; Banker',
        '- Muriel Fischer — Daughter, Age 10, born New York',
        '> Confirms Mathias raising 10-year-old Muriel alone following Ella Amelia Haas\'s March 4, 1919 passing.'
      ].join('\n')
    },
    'mathias-fischer-1965-pa-death-cert.jpg': {
      transcript: [
        '### COMMONWEALTH OF PENNSYLVANIA — CERTIFICATE OF DEATH',
        'Certificate No.: 070409-65',
        'Name of Deceased: Mathias Joseph Fischer',
        'Date of Death: July 30, 1965 (just 101 days after daughter Muriel\'s Apr. 20, 1965 death)',
        'Place of Death: Buck Hill Falls, Monroe County, Pennsylvania',
        'Date of Birth / Age: April 23, 1886 (New York City) — Age 79',
        'Occupation: Retired Banker (Corn Exchange Bank)',
        'Surviving Spouse: Laura Mervin Fischer (2nd wife)',
        'Father: Mathias J. Fischer Sr. (born Germany)',
        'Mother: Louise Draeger (born Maryland)',
        '### MEDICAL & DISPOSITION',
        'Cause of Death: Myocardial failure due to metastatic carcinoma',
        'Disposition: Cremated July 31, 1965 at Rosedale Crematory, Orange, New Jersey'
      ].join('\n')
    },
    'ella-haas-fischer-1919-nyt-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/20480242/?article=51b6df37-8523-4567-a10d-662414a6deb8',
      transcript: [
        '### THE NEW YORK TIMES — MARCH 6, 1919 (PAGE 11)',
        'Subject: Ella Amelia (Haas) Fischer',
        'Date of Death: March 4, 1919',
        'Residence: 63 Essex Avenue, Orange, Essex County, New Jersey',
        'Age: In her 31st year (born Dec. 28, 1888, Brooklyn — age 30; daughter Muriel was 9)',
        '> Locks the exact date of Ella\'s passing right inside the 1918–1919 Spanish Flu pandemic window recalled on the family chart.'
      ].join('\n')
    },
    'ella-haas-fischer-1919-nj-death-index.jpg': {
      transcript: [
        '### NEW JERSEY STATE DEATH INDEX — MARCH 1919',
        'Name: Ella A. Fischer',
        'Month & Year of Death: March 1919 (March 4, 1919 per NYT notice)',
        'Place of Death: Orange, Essex County, New Jersey'
      ].join('\n')
    },
    'frank-donovan-1910-census.jpg': {
      transcript: [
        '### 1910 UNITED STATES FEDERAL CENSUS — MANHATTAN, NEW YORK',
        'Location: West 146th Street, Manhattan, New York',
        '### HOUSEHOLD ENUMERATION',
        '- Frank T. Donovan — Head, Age 26, born Massachusetts [Frank Timothy Donovan, b. July 6, 1884, Wilbraham, MA]',
        '- Lottie Donovan — Wife, Age 30, born New York [Margaret Charlotte "Lottie" O\'Donnell, 1876–1940]',
        '- Frank Donovan — Son, Age 4, born New York [Frank Robert Donovan, b. June 6, 1906]',
        '- Sarah J. O\'Donnell — Mother-in-law, Age 59, Widowed, born New York [Sarah J. Mayfield, c. 1851–1915]',
        '> Definitively resolves the Donovan parent conflict and rules out FamilySearch\'s unrelated John Q. Donovan × Naomi DeGraw pair.'
      ].join('\n')
    },
    'donovan-fischer-1925-nyc-marriage-index.jpg': {
      transcript: [
        '### NEW YORK CITY MARRIAGE LICENSE INDEX — DECEMBER 1925',
        'Groom: Frank Robert Donovan (born June 6, 1906)',
        'Bride: Muriel Ethel Fischer (born May 9, 1909, Brooklyn)',
        'Wedding Date: December 25, 1925 (Christmas Day)'
      ].join('\n')
    },
    'frank-donovan-1930-census.jpg': {
      transcript: [
        '### 1930 UNITED STATES FEDERAL CENSUS — MAPLEWOOD, NEW JERSEY',
        'Location: Maplewood, Essex County, New Jersey',
        '### HOUSEHOLD ENUMERATION',
        '- Frank R. Donovan — Head, Age 23, born New York; Occupation: Advertising Salesman',
        '- Muriel Donovan — Wife, Age 20, born New York',
        '- Robert Donovan — Son (born May 25, 1928)',
        '- Muriel Donovan — Daughter (born July 2, 1929)'
      ].join('\n')
    },
    'frank-donovan-1940-census.jpg': {
      transcript: [
        '### 1940 UNITED STATES FEDERAL CENSUS — SOUTH ORANGE, NEW JERSEY',
        'Address: 240 Thorndon Street, South Orange, Essex County, New Jersey',
        '### HOUSEHOLD ENUMERATION',
        '- Frank R. Donovan — Head, Age 33, born New York; Occupation: Vice President; 1939 Income: $5,000',
        '- Muriel E. Donovan — Wife, Age 30, born New York',
        '- Robert Donovan — Son, Age 11',
        '- Muriel Donovan — Daughter, Age 10',
        '- Mara Donovan — Daughter, Age 7, born New Jersey'
      ].join('\n')
    },
    'frank-donovan-1940-wwii-draft.jpg': {
      transcript: [
        '### WORLD WAR II DRAFT REGISTRATION CARD — OCTOBER 1940',
        'Full Name: Frank Robert Donovan',
        'Date & Place of Birth: June 6, 1906 — New York, New York',
        'Residence: 240 Thorndon Street, South Orange, Essex County, New Jersey',
        'Employer: Pathé News Inc., 35 West 45th Street, New York City',
        '> Primary federal proof linking Mara Donovan\'s father directly to Pathé News Inc. in Manhattan.'
      ].join('\n')
    },
    'frank-donovan-1975-danbury-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1316572472/?article=924d0404-4bd6-4be7-a0bb-fac7883a6db1',
      transcript: [
        '### THE NEWS-TIMES (DANBURY, CT) — SEPTEMBER 27, 1975 (PAGE 8)',
        'Subject: Frank R. Donovan (June 6, 1906 – Sept. 26, 1975)',
        'Residence: 15 Glory Road, Weston, Connecticut',
        'Place of Death: Norwalk Hospital, Norwalk, Connecticut (CT Death File #18344)',
        '### CAREER HIGHLIGHTS REPORTED',
        '- New York advertising copywriter who became an agency Vice President at age 20',
        '- Business Manager of Wall Street Magazine',
        '- Vice President of Pathé News Inc.',
        '- Producer of short subjects for RKO, winning TWO Academy Awards in one year (Dionne Quintuplets & Information Please)',
        '- Producer of industrial and public-relations films for General Motors and Chrysler',
        '- Full-time freelance author starting in 1958, writing 32 published books (American Heritage, Horizon, Dodd, Mead)'
      ].join('\n')
    },
    'frank-donovan-1975-ridgefield-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1301263645/?article=bd14df12-3a4e-4c8f-9ddd-bdeca7bca5b6',
      transcript: [
        '### THE RIDGEFIELD PRESS (CT) — OCTOBER 2, 1975 (PAGE 2)',
        'Subject: Frank R. Donovan, Author & Film Executive',
        'Date & Place of Death: September 26, 1975, Norwalk Hospital (res. 15 Glory Rd., Weston, CT)',
        '### SURVIVING FAMILY NAMED',
        'Wife: Joan Douglas (Gwendolyn Joan Orner, m. Nov. 15, 1947)',
        'Daughters: Mrs. Muriel Nicholas and Mrs. Mara Lang (Baltimore, Maryland)',
        'Sons: Robert Donovan (Baltimore, Maryland), Lt. Michael Donovan (U.S. Navy), and Kevin Donovan (Weston, Connecticut)',
        '> Locks 100% identity between Mara Donovan Lang\'s father and the two-time Oscar-winning RKO / Pathé News executive and 32-book historian.'
      ].join('\n')
    },
    'robert-a-lang-1946-draft.jpg': {
      transcript: [
        '### SELECTIVE SERVICE REGISTRATION CARD — OCTOBER 1946',
        'Full Name: Robert Allen Lang',
        'Date & Place of Birth: September 30, 1928 — Baltimore, Maryland (corrects PDF chart\'s 1929)',
        'Residence: Glen Arm, Baltimore County, Maryland',
        'School / Employer: Student, McDonogh School',
        'Contact Person: Charles G. Lang (father), Glen Arm, Maryland'
      ].join('\n')
    },
    'charles-g-lang-1956-sun-p34-obit.jpg': {
      transcript: [
        '### THE BALTIMORE SUN — AUGUST 28, 1956 (PAGE 34)',
        'Headline: Charles G. Lang, Pickle Packer, Dies at 66',
        'Date & Place of Death: August 27, 1956 — Union Memorial Hospital, Baltimore, Maryland',
        'Corporate Role: Chairman of the Board, C. C. Lang & Son, Inc. (725 N. Haven St.)',
        'Scale of Business: Expanded his father\'s 1881 South Baltimore backyard pickle-wagon trade into "the world\'s largest packers of pickles and sauerkraut," employing ~700 across plants in Maryland, Virginia, South Carolina, North Carolina, New York, and Michigan',
        'Estates & Recreation: Purebred Guernsey cattle breeder at Langvalley / Long Valley Farm in Glen Arm; second summer farm on the Choptank River near Cambridge, MD; youth baseball player who maintained a Memorial Stadium Orioles box',
        '> Posthumously honored by Maryland House of Delegates Resolution H.R. 63 (March 13, 1957).'
      ].join('\n')
    },
    'charles-g-lang-1956-sun-p13-obit.jpg': {
      transcript: [
        '### THE BALTIMORE SUN — AUGUST 28, 1956 (PAGE 13 CONTINUATION)',
        'Subject: Charles Gottlieb Lang (1890–1956)',
        'Company Succession: Sons Charles E. Lang (President) and Robert A. Lang (Vice President) of C. C. Lang & Son, Inc.',
        'Survivors: Wife Genevieve "Jennie" (Koenig) Lang, sons Charles E. and Robert A., and daughters Elizabeth and Charlotte Downey',
        'Faith & Burial: Active Lutheran layman; interment at Loudon Park Cemetery, Baltimore',
        'Note: C. C. Lang & Son, Inc. corporate charter was later forfeited in October 1969.'
      ].join('\n')
    },
    'charles-g-lang-1956-eveningsun-obit.jpg': {
      transcript: [
        '### THE EVENING SUN (BALTIMORE) — AUGUST 28, 1956 (PAGE 4)',
        'Subject: Charles Gottlieb Lang (Feb. 6, 1890 – Aug. 27, 1956)',
        'Character & Civic Life: Remembered across Baltimore industry for modesty and quiet reserve despite leading the world\'s largest pickle and sauerkraut packing operation',
        'Farms: Raised champion purebred cattle at Langvalley Farm in Glen Arm and summered on his Choptank River farm near Cambridge, Maryland',
        'Interment: Loudon Park Cemetery, Baltimore, Maryland'
      ].join('\n')
    },
    'cc-lang-1930-gelfand-plant-purchase.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/373478135/',
      transcript: [
        '### THE BALTIMORE SUN — DECEMBER 5, 1930 (PAGE 19)',
        'Transaction: C. C. Lang & Son purchases the former Gelfand Manufacturing Company plant',
        'New Headquarters: 725 Haven Street (Orangeville), Baltimore — 2-story concrete building, 20,000 sq. ft., private railroad siding, on a 2-acre tract',
        'Seller Background: Gelfand Manufacturing Co. had previously been acquired by Kraft-Phoenix Cheese Corp.',
        'Prior Baltimore Quarters: 28 East Wheeling Street & 1122–26 Race Street',
        'Early Out-of-State Branches: Hall, New York; Preston, Maryland; and Milford, Virginia'
      ].join('\n')
    },
    'cc-lang-1934-incorporation.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/373828184/',
      transcript: [
        '### THE BALTIMORE SUN — APRIL 4, 1934 (PAGE 20)',
        'Corporate Filing: Incorporation of C. C. Lang & Son, Inc.',
        'Incorporators: Charles G. Lang, Henry Wittich (brother-in-law), and George H. Myers',
        'Authorized Capital Stock: $300,000 (3,000 shares at $100 par value)'
      ].join('\n')
    },
    'charles-g-lang-1945-guernsey-bull.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/369688565/',
      transcript: [
        '### THE EVENING SUN (BALTIMORE) — DECEMBER 13, 1945 (PAGE 39)',
        'Buyer: Charles G. Lang, Langvalley Farms, Glen Arm, Maryland',
        'Purchase Price: $37,000 — breaking the prior $35,000 world record for the Guernsey breed',
        'Animal: 2-year-old purebred Guernsey bull (Curtiss Franchester Levity Ace)',
        'Sellers: Otto Schnering (Curtiss Candy Co., Chicago) and Charles B. Bolton (Franchester Farms, Cleveland)',
        '> Primary contemporary press confirmation correcting later misreadings: the record $37,000 bull was a 2-year-old Guernsey.'
      ].join('\n')
    },
    'charles-g-lang-1949-art-loan.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/637922621/',
      transcript: [
        '### FORT WORTH STAR-TELEGRAM — MARCH 12, 1949 (PAGE 3)',
        'Headline: "Art Lovers Crowd Library to View $2,500,000 Loan Collection Opening"',
        'Private Lender Named: Charles G. Lang (Baltimore / Glen Arm, Maryland)',
        'Institutional Co-Lenders: Metropolitan Museum of Art, Museum of Fine Arts Boston, National Gallery of Art, and Walters Art Gallery',
        '> Places Charles G. Lang\'s private art collection directly alongside America\'s foremost museums during the years he owned Thomas Eakins\'s "Baby at Play" (1946–1950).'
      ].join('\n')
    },
    'cc-lang-1953-fire-photo.jpg': {
      sourceUrl: 'https://www.newspapers.com/article/the-baltimore-sun-january-8-1953-lpc/145324171/',
      transcript: [
        '### THE BALTIMORE SUN — JANUARY 8, 1953 (PAGE 34 PHOTOGRAPH)',
        'Caption: "FIRE AND SNOW"',
        'Scene: Baltimore firefighters directing heavy hose streams into the snow-swept, blazing C. C. Lang & Son pickle plant at Monument & Haven Streets on the night of January 7, 1953.'
      ].join('\n')
    },
    'cc-lang-1953-six-alarm-fire.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/373684529/',
      transcript: [
        '### THE BALTIMORE SUN — JANUARY 8, 1953 (PAGE 34)',
        'Headline: "PICKLE PLANT IS GUTTED BY 6-ALARM FIRE"',
        'Date & Time: January 7, 1953, beginning ~8:30 p.m. during snow',
        'Location: C. C. Lang & Son, Inc., Monument & Haven Streets, East Baltimore',
        'Response & Damage: 36 fire companies fought the blaze for 1.5 hours; one wing of the plant was gutted and three firemen suffered minor injuries.'
      ].join('\n')
    },
    'cc-lang-1953-fremont-strike.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1078402080/',
      transcript: [
        '### THE MUSKEGON CHRONICLE (MI) — NOVEMBER 5, 1953 (PAGE 45)',
        'Subject: 87-Day Strike & NLRB History at C. C. Lang & Son\'s Fremont, Michigan Plant',
        'Union: RWDSU-CIO Local 530',
        'Chronology: July 6, 1950 NLRB union election → 2.5-year NLRB administrative ruling (102 N.L.R.B. 1667) → August 11, 1953 plant strike → preceded the landmark Sixth Circuit enforcement decision NLRB v. C.C. Lang & Son, Inc., 212 F.2d 436 (Apr. 21, 1954).'
      ].join('\n')
    },
    'charles-g-lang-headstone.jpg': {
      transcript: [
        '### LOUDON PARK CEMETERY — HEADSTONE INSCRIPTION',
        'Name: Charles Gottlieb Lang',
        'Dates: February 6, 1890 – August 27, 1956',
        'Location: Loudon Park Cemetery, Baltimore, Maryland'
      ].join('\n')
    },
    'jennie-koenig-lang-headstone.jpg': {
      transcript: [
        '### LOUDON PARK CEMETERY — HEADSTONE INSCRIPTION',
        'Name: Genevieve I. "Jennie" (Koenig) Lang',
        'Dates: May 1, 1891 – April 25, 1983',
        'Location: Loudon Park Cemetery, Baltimore, Maryland'
      ].join('\n')
    },
    'jennie-koenig-lang-1983-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/377525163/?article=8432d5bd-2cb6-44e8-b7b0-cc91c8fbefa3',
      transcript: [
        '### THE BALTIMORE SUN — APRIL 27, 1983 (PAGE 47)',
        'Subject: Jennie (Koenig) Lang (May 1, 1891 – Apr. 25, 1983)',
        'Widow of: Charles Gottlieb Lang (d. Aug. 27, 1956)',
        'Surviving Children: Charles E. Lang, Charlotte Downey, and Robert A. Lang',
        'Surviving Sisters: Alverta Narer and Lillian Braun',
        'Interment: Loudon Park Cemetery, Baltimore, Maryland'
      ].join('\n')
    },
    'charlotte-lang-1922-birth-cert.jpg': {
      transcript: [
        '### BALTIMORE CITY — CERTIFICATE OF BIRTH (1922)',
        'Child: Charlotte Emma Lang',
        'Year & Place: 1922 — Baltimore, Maryland',
        'Father: Charles Gottlieb Lang',
        'Mother: Genevieve "Jennie" Koenig'
      ].join('\n')
    },
    'charles-g-lang-1930-census.jpg': {
      transcript: [
        '### 1930 UNITED STATES FEDERAL CENSUS — BALTIMORE, MARYLAND',
        'Address: 309 Pontiac Avenue, Baltimore, Maryland',
        '### HOUSEHOLD ENUMERATION',
        '- Charles G. Lang — Head, Age 40, born Maryland; Pickle Manufacturer',
        '- Jennie (Koenig) Lang — Wife, Age 38, born Maryland',
        '- Elizabeth Mary Lang — Daughter (b. 1915)',
        '- Charles E. "Bud" Lang — Son (b. 1917)',
        '- Charlotte Emma Lang — Daughter (b. 1922)',
        '- Robert Allen Lang — Son (b. Sept. 30, 1928)'
      ].join('\n')
    },
    'charles-g-lang-1940-census.jpg': {
      transcript: [
        '### 1940 UNITED STATES FEDERAL CENSUS — BALTIMORE, MARYLAND',
        'Address: 305 Northfield Place, Baltimore, Maryland',
        '### HOUSEHOLD ENUMERATION',
        '- Charles G. Lang — Head, Age 50, Executive, C. C. Lang & Son',
        '- Jennie Lang — Wife, Age 48',
        '- Robert A. Lang — Son, Age 11'
      ].join('\n')
    },
    'charles-g-lang-1942-wwii-draft.jpg': {
      transcript: [
        '### WORLD WAR II DRAFT REGISTRATION CARD ("OLD MAN\'S DRAFT") — 1942',
        'Full Name: Charles Gottlieb Lang',
        'Date & Place of Birth: February 6, 1890 — Baltimore, Maryland',
        'Residence: Glenarm, Baltimore County, Maryland',
        'Employer: C. C. Lang & Son, Inc., 725 N. Haven Street, Baltimore'
      ].join('\n')
    },
    'charles-g-lang-1950-census.jpg': {
      transcript: [
        '### 1950 UNITED STATES FEDERAL CENSUS — BALTIMORE COUNTY, MARYLAND',
        'Address: Glenarm Road, Glen Arm, Baltimore County, Maryland',
        '### HOUSEHOLD ENUMERATION',
        '- Charles G. Lang — Head, Age 60, President / Pickle Packing',
        '- Jennie Lang — Wife, Age 58',
        '- Robert A. Lang — Son, Age 21',
        '- Household Staff: Two post-WWII Latvian Displaced Persons (D.P.) household workers'
      ].join('\n')
    },
    'charles-c-lang-1926-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/article/the-baltimore-sun-obituary-for-charles-c/212790974/',
      transcript: [
        '### THE BALTIMORE SUN — MARCH 16, 1926 (PAGE 24)',
        'Subject: Charles Conrad Lang (July 29, 1853 – March 14, 1926)',
        'Business Legacy: Noted as having started making pickles in Baltimore in 1881 (founder of C. C. Lang & Son)',
        'Funeral Location: Residence of son Charles G. Lang, 309 Potomac Street, Brooklyn (Baltimore)',
        'Interment: Loudon Park Cemetery, Baltimore, Maryland'
      ].join('\n')
    },
    'charles-c-lang-headstone.jpg': {
      transcript: [
        '### BALTIMORE CEMETERY — HEADSTONE INSCRIPTION',
        'Name: Charles Conrad Lang',
        'Dates: July 29, 1853 – March 14, 1926',
        'Spouse: Elizabeth (Kratz) Lang (July 30, 1847 – May 7, 1917)'
      ].join('\n')
    },
    'charles-c-lang-1900-census.jpg': {
      transcript: [
        '### 1900 UNITED STATES FEDERAL CENSUS — BALTIMORE, MARYLAND',
        'Address: 1213 Hanover Street, South Baltimore, Maryland',
        '### HOUSEHOLD ENUMERATION',
        '- Charles C. Lang — Head, born July 1853, Maryland (parents born Germany)',
        '- Elizabeth (Kratz) Lang — Wife, born July 1847, Germany; Immigrated 1865; 11 children born / 8 living',
        '- Children: Including 9-year-old Charles Gottlieb Lang (born Feb. 1890, Maryland)'
      ].join('\n')
    },
    'charles-c-lang-1910-census.jpg': {
      transcript: [
        '### 1910 UNITED STATES FEDERAL CENSUS — BALTIMORE, MARYLAND',
        'Address: 1216 Hanover Street, South Baltimore, Maryland',
        '### HOUSEHOLD ENUMERATION',
        '- Charles C. Lang — Head, Age 56, born Maryland; Occupation / Industry: "Pickles & Sour Kraut"',
        '- Elizabeth Lang — Wife, Age 62, born Germany (immigrated 1865)',
        '> Directly records C.C. Lang\'s South Baltimore pickle and sauerkraut manufacturing trade.'
      ].join('\n')
    },
    'william-koenig-1880-census.jpg': {
      transcript: [
        '### 1880 UNITED STATES FEDERAL CENSUS — BALTIMORE, MARYLAND',
        'Address: 25 North Caroline Street, Baltimore, Maryland',
        '### HOUSEHOLD ENUMERATION (STRONG-LEAD PARENTS)',
        '- George Koenig — Head, born c. 1823, Württemberg, Germany',
        '- Margaret Koenig — Wife, born c. 1832, Bavaria, Germany',
        '- William Koenig — Son, Age 16, born Maryland; Occupation: Cooper (strong-lead match for William Frederick Koenig, b. Feb. 1865)'
      ].join('\n')
    },
    'william-koenig-1900-census.jpg': {
      transcript: [
        '### 1900 UNITED STATES FEDERAL CENSUS — BALTIMORE, MARYLAND',
        '### HOUSEHOLD ENUMERATION',
        '- William F. Koenig — Head, born February 1865, Maryland',
        '- Mary J. (Kummer) Koenig — Wife, born January 1870, Maryland',
        '- Jennie (Genevieve I.) Koenig — Daughter, born May 1891, Maryland'
      ].join('\n')
    },
    'william-koenig-1910-census.jpg': {
      transcript: [
        '### 1910 UNITED STATES FEDERAL CENSUS — BALTIMORE, MARYLAND',
        '### HOUSEHOLD ENUMERATION',
        '- William F. Koenig — Head, Age 45, born Maryland; Occupation: Watchman / Ladies\' Garment Tailor',
        '- Mary J. (Kummer) Koenig — Wife, Age 40, born Maryland',
        '- Jennie Koenig — Daughter, Age 18, born Maryland (shortly before marrying Charles G. Lang)'
      ].join('\n')
    },
    'mary-kummer-koenig-1927-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/373106161/?article=bd45b688-fbdb-45f5-bfe3-fdbe1fd34be3',
      transcript: [
        '### THE BALTIMORE SUN — MARCH 20, 1927 (PAGE 29)',
        'Name as Printed: Mary J. Koenig (née Kummer)',
        'Date of Death: March 19, 1927',
        'Residence: 1120 Eighth Street, Morrell Park, Baltimore',
        'Interment: Loudon Park Cemetery, Baltimore, Maryland',
        '> Primary death notice solving the PDF chart\'s missing maiden name ("Genevieve") for Jennie Koenig Lang\'s mother.'
      ].join('\n')
    },
    'caroline-muhly-lang-portrait.jpg': {
      transcript: [
        '### ARCHIVAL STUDIO PORTRAIT — c. 1895',
        'Subject: Caroline Lisette Maria (Muhly) Lang (Mar. 7, 1830 – Nov. 21, 1908)',
        'Lineage: Daughter of Dr. Eberhard Muhly & Johanna Carolina Klotz; wife of Charles John Lang; mother of C. C. Lang founder Charles Conrad Lang; sparked Baltimore\'s Augsburg Lutheran Home (1892).'
      ].join('\n')
    },
    'caroline-muhly-lang-1908-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/372970689/?article=a80a2759-5039-4569-8414-09b0fce415fc',
      transcript: [
        '### THE BALTIMORE SUN — NOVEMBER 22, 1908 (PAGE 4)',
        'Subject: Caroline L. (Muhly) Lang (Mar. 7, 1830 – Nov. 21, 1908)',
        'Residence at Death: 916 Light Street, South Baltimore, Maryland',
        'Funeral Church: Martini German Lutheran Church, Sharp & Henrietta Streets, Baltimore',
        '> Confirms her lifelong anchor in South Baltimore\'s Light Street and Martini Lutheran community.'
      ].join('\n')
    },
    'charles-j-lang-1860-census.jpg': {
      transcript: [
        '### 1860 UNITED STATES FEDERAL CENSUS — BALTIMORE, MARYLAND',
        '### HOUSEHOLD ENUMERATION',
        '- Charles J. Lang — Head, Age 30, born Germany; Confectioner / Baker',
        '- Caroline (Muhly) Lang — Wife, Age 30, born Prussia (Elberfeld)',
        '- Charles Conrad Lang — Son, Age 6, born Maryland'
      ].join('\n')
    },
    'charles-j-lang-1870-census.jpg': {
      transcript: [
        '### 1870 UNITED STATES FEDERAL CENSUS — BALTIMORE WARD 17, MARYLAND',
        'Location: Ward 17, Page 154, Dwelling 1228, South Baltimore',
        '### HOUSEHOLD ENUMERATION',
        '- Charles J. Lang — Head, Age 40; Occupation: Confectioner; Birthplace explicitly recorded: "Hesse Darmstadt"',
        '- Caroline (Muhly) Lang — Wife, Age 40',
        '- Children: Including teenage Charles Conrad Lang',
        '> Direct federal birthplace proof anchoring the Lang paternal line inside Samuel Lang\'s Hesse AncestryDNA Journey.'
      ].join('\n')
    },
    'charles-j-lang-1880-census.jpg': {
      transcript: [
        '### 1880 UNITED STATES FEDERAL CENSUS — BALTIMORE, MARYLAND',
        'Address: 294 Light Street, South Baltimore, Maryland',
        '### HOUSEHOLD ENUMERATION',
        '- John C. ("Charles") Lang — Head, Age 50, born Hesse-Darmstadt; Baker / Confectioner (died Dec. 11, 1880)',
        '- Caroline (Muhly) Lang — Wife, Age 50, born Prussia',
        '- Charles Conrad Lang — Son, Age 26, born Maryland (launched C. C. Lang & Son the next year, 1881)',
        '- Eberhardt Muhley — Father-in-law, Age 79, born Hesse-Darmstadt (living directly in his daughter\'s home)',
        '> Links three foundational Baltimore German-American generations under one Light Street roof.'
      ].join('\n')
    },
    'eberhard-muhly-1885-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/371778415/',
      transcript: [
        '### THE BALTIMORE SUN — AUGUST 25, 1885 (PAGE 4)',
        'Subject: Dr. Eberhard Muhly (June 1801 – August 22, 1885)',
        'Residence: 296 Light Street, South Baltimore, Maryland',
        'Age & Birth: Died August 22, 1885 in his 84th year; born June 1801 in Germany (Allendorf an der Lumda, Hesse-Darmstadt)',
        'Arrival in Baltimore: Noted as coming to Baltimore in 1836',
        'Medical Career: Practiced continuously as a homeopathic physician in South Baltimore from 1855 until his death in 1885',
        'Funeral & Burial: Services at St. Paul\'s German Lutheran Church; interment at German Lutheran Cemetery in Druid Hill Park',
        '> Major contemporary press confirmation of his 30-year South Baltimore medical practice alongside his famous Muhly bakery legacy.'
      ].join('\n')
    }
  };

  for (const person of PATERNAL_PEOPLE) {
    if (!Array.isArray(person.documents)) continue;
    for (const doc of person.documents) {
      if (!doc || !doc.file) continue;
      const slug = doc.file.replace(/^sources\//, '');
      const meta = PATERNAL_TRANSCRIPTS[slug];
      if (!meta) continue;
      if (meta.transcript && !doc.transcript) doc.transcript = meta.transcript;
      if (meta.sourceUrl && !doc.sourceUrl) doc.sourceUrl = meta.sourceUrl;
    }
  }

  DATA.addPeople(PATERNAL_PEOPLE);

  // ===========================================================================
  // PATERNAL EDGES (Cross-file Moag & Nacios edges live in moag-weber.js & nacios-dna.js)
  // ===========================================================================
  DATA.addEdges([
    // Gen 1 -> Gen 0
    { from: 'michael-allen-lang', to: 'brooke-lang', type: 'parent' },
    { from: 'michael-allen-lang', to: 'cara-lang', type: 'parent' },
    { from: 'michael-allen-lang', to: 'meaghy-lang', type: 'parent' },
    { from: 'michael-allen-lang', to: 'michael-lang-jr', type: 'parent' },
    { from: 'michael-allen-lang', to: 'samuel-lang', type: 'parent' },
    { from: 'michael-allen-lang', to: 'kathryn-asam', type: 'spouse', label: 'Remarriage' },

    // Gen 2 -> Gen 1
    { from: 'robert-a-lang', to: 'mara-donovan', type: 'spouse', label: 'm. c. 1950–51 (div.)' },
    { from: 'mara-donovan', to: 'lou-dudrow', type: 'spouse', label: 'Remarriage ~1979–80 (43 yrs)' },
    { from: 'robert-a-lang', to: 'michael-allen-lang', type: 'parent' },
    { from: 'mara-donovan', to: 'michael-allen-lang', type: 'parent' },

    // Gen 3 -> Gen 2 (Lang)
    { from: 'charles-g-lang', to: 'genevieve-koenig', type: 'spouse', label: 'm. c. 1914' },
    { from: 'charles-g-lang', to: 'elizabeth-mary-lang', type: 'parent' },
    { from: 'genevieve-koenig', to: 'elizabeth-mary-lang', type: 'parent' },
    { from: 'charles-g-lang', to: 'charles-e-lang', type: 'parent' },
    { from: 'genevieve-koenig', to: 'charles-e-lang', type: 'parent' },
    { from: 'charles-g-lang', to: 'charlotte-lang-downey', type: 'parent' },
    { from: 'genevieve-koenig', to: 'charlotte-lang-downey', type: 'parent' },
    { from: 'charles-g-lang', to: 'robert-a-lang', type: 'parent' },
    { from: 'genevieve-koenig', to: 'robert-a-lang', type: 'parent' },

    // Gen 3 -> Gen 2 (Donovan & Fischer)
    { from: 'frank-robert-donovan', to: 'muriel-fischer', type: 'spouse', label: 'm. Dec. 25, 1925 (div.)' },
    { from: 'frank-robert-donovan', to: 'gwendolyn-joan-orner', type: 'spouse', label: 'Remarriage Nov. 15, 1947 (Stamford, CT)' },
    { from: 'muriel-fischer', to: 'don-richard-dayhoff', type: 'spouse', label: 'Remarriage July 26, 1951 (Nashua, NH)' },
    { from: 'frank-robert-donovan', to: 'robert-donovan-1928', type: 'parent' },
    { from: 'muriel-fischer', to: 'robert-donovan-1928', type: 'parent' },
    { from: 'frank-robert-donovan', to: 'muriel-donovan-1929', type: 'parent' },
    { from: 'muriel-fischer', to: 'muriel-donovan-1929', type: 'parent' },
    { from: 'frank-robert-donovan', to: 'mara-donovan', type: 'parent' },
    { from: 'muriel-fischer', to: 'mara-donovan', type: 'parent' },

    // Gen 4 -> Gen 3 (Lang)
    { from: 'charles-conrad-lang', to: 'elizabeth-kratz', type: 'spouse' },
    { from: 'charles-conrad-lang', to: 'charles-g-lang', type: 'parent' },
    { from: 'elizabeth-kratz', to: 'charles-g-lang', type: 'parent' },

    // Gen 4 -> Gen 3 (Koenig & Kummer)
    { from: 'frederick-koenig', to: 'genevieve-koenig-sr', type: 'spouse' },
    { from: 'frederick-koenig', to: 'genevieve-koenig', type: 'parent' },
    { from: 'genevieve-koenig-sr', to: 'genevieve-koenig', type: 'parent' },

    // Gen 4 -> Gen 3 (Donovan — Verified via 1910 Manhattan Census)
    { from: 'frank-donovan-1884', to: 'lotti-odonnell', type: 'spouse' },
    { from: 'frank-donovan-1884', to: 'frank-robert-donovan', type: 'parent' },
    { from: 'lotti-odonnell', to: 'frank-robert-donovan', type: 'parent' },

    // Gen 4 -> Gen 3 (Fischer & Haas)
    { from: 'mathias-fischer', to: 'ella-haas', type: 'spouse', label: 'm. Apr. 2, 1907 (Brooklyn, NY)' },
    { from: 'mathias-fischer', to: 'muriel-fischer', type: 'parent' },
    { from: 'ella-haas', to: 'muriel-fischer', type: 'parent' },

    // Gen 5 -> Gen 4 (Koenig Strong Lead via 1880 Baltimore Census)
    { from: 'george-koenig-wurttemberg', to: 'margaret-koenig-bavaria', type: 'candidate-spouse', label: '1880 Baltimore Census (25 N. Caroline St.)' },
    { from: 'george-koenig-wurttemberg', to: 'frederick-koenig', type: 'candidate-parent', label: 'Strong lead (1880 Census: William, 16, Cooper)' },
    { from: 'margaret-koenig-bavaria', to: 'frederick-koenig', type: 'candidate-parent', label: 'Strong lead (1880 Census: Bavaria)' },

    // Gen 5 -> Gen 4 (O'Donnell / Mayfield & Fischer / Draeger)
    { from: 'robert-odonnell', to: 'sarah-mayfield', type: 'spouse' },
    { from: 'robert-odonnell', to: 'lotti-odonnell', type: 'parent' },
    { from: 'sarah-mayfield', to: 'lotti-odonnell', type: 'parent' },
    { from: 'mathias-fischer-sr', to: 'louise-draeger', type: 'spouse' },
    { from: 'mathias-fischer-sr', to: 'mathias-fischer', type: 'parent' },
    { from: 'louise-draeger', to: 'mathias-fischer', type: 'parent' },

    // Gen 5 -> Gen 4 (Lang)
    { from: 'j-carl-lang', to: 'caroline-muhly-lang', type: 'spouse' },
    { from: 'j-carl-lang', to: 'charles-conrad-lang', type: 'parent' },
    { from: 'caroline-muhly-lang', to: 'charles-conrad-lang', type: 'parent' },

    // Gen 6 -> Gen 5 (Muhly)
    { from: 'eberhard-muhly', to: 'johanna-carolina-klotz', type: 'spouse', label: '1st wife, m. May 17, 1829 (Elberfeld)' },
    { from: 'eberhard-muhly', to: 'louisa-eitel', type: 'spouse', label: '2nd wife, m. Mar. 29, 1840 (Baltimore)' },
    { from: 'eberhard-muhly', to: 'caroline-muhly-lang', type: 'parent' },
    { from: 'johanna-carolina-klotz', to: 'caroline-muhly-lang', type: 'parent', label: 'Biological mother' },
    { from: 'eberhard-muhly', to: 'christian-muhly', type: 'parent' },
    { from: 'louisa-eitel', to: 'christian-muhly', type: 'parent' },

    // Gen 5 -> Gen 2 (Late-era Muhly bakery descendant link)
    { from: 'christian-muhly', to: 'sonny-muhly', type: 'candidate-parent', label: 'Later-generation Muhly bakery line' },

    // Gen 7 -> Gen 6 (Muhly)
    { from: 'johann-christoph-muhly', to: 'anna-catharina-stroh', type: 'spouse' },
    { from: 'johann-christoph-muhly', to: 'eberhard-muhly', type: 'parent' },
    { from: 'anna-catharina-stroh', to: 'eberhard-muhly', type: 'parent' },

    // Gen 8 -> Gen 7 (Muhly — Allendorf an der Lumda, Hesse)
    { from: 'johann-anton-muhly', to: 'anna-sabine-pickhardt', type: 'spouse' },
    { from: 'johann-anton-muhly', to: 'johann-christoph-muhly', type: 'parent' },
    { from: 'anna-sabine-pickhardt', to: 'johann-christoph-muhly', type: 'parent' }
  ]);

  // ===========================================================================
  // PATERNAL TIMELINE MILESTONES (1748 → 2023)
  // ===========================================================================
  DATA.addTimeline([
    {
      year: '1748',
      sortYear: 1748,
      title: 'Johann Anton Muhly Born in Allendorf an der Lumda, Hesse',
      text: 'Born April 10, 1748, in Allendorf an der Lumda (where Muhly taxpayers appear as early as 1578). With wife Anna Sabine Pickhardt (1759–1816), anchors Gen 8 of the paternal Hesse lineage.',
      branch: 'muhly',
      personIds: ['johann-anton-muhly', 'anna-sabine-pickhardt', 'johann-christoph-muhly']
    },
    {
      year: '1801',
      sortYear: 1801,
      title: 'Eberhard Muhly Born in Hesse-Darmstadt',
      text: 'Born June 8, 1801, in Allendorf an der Lumda, Middle Hesse, to Johann Christoph Muhly and Anna Catharina Stroh—anchoring Samuel Lang\'s Hesse AncestryDNA Journey.',
      branch: 'muhly',
      personIds: ['eberhard-muhly', 'johann-christoph-muhly', 'anna-catharina-stroh']
    },
    {
      year: '1829',
      sortYear: 1829,
      title: 'Elberfeld Wedding of Eberhard Muhly & Johanna Carolina Klotz',
      text: 'Cabinetmaker (Schreiner) Eberhard Muhly marries Johanna Carolina Klotz on May 17, 1829, in Elberfeld (Wuppertal), Prussia; daughter Caroline Muhly is born c. 1830.',
      branch: 'muhly',
      personIds: ['eberhard-muhly', 'johanna-carolina-klotz', 'caroline-muhly-lang']
    },
    {
      year: '1840',
      sortYear: 1840,
      title: 'Eberhard Muhly Marries Louisa Eitel in Baltimore',
      text: 'Following Johanna Carolina Klotz\'s 1839 death in Elberfeld, Eberhard immigrates to Baltimore and marries Louisa Eitel on March 29, 1840, raising Caroline and nine Baltimore-born children.',
      branch: 'muhly',
      personIds: ['eberhard-muhly', 'louisa-eitel', 'christian-muhly']
    },
    {
      year: '1855',
      sortYear: 1855,
      title: 'Muhly\'s Bakery Launches on South Charles Street',
      text: 'Eberhard Muhly quits carpentry after his scrap-wood backyard brick oven (2¢ neighborhood bakes, 5¢ loaves) at 1115 S. Charles St. becomes a thriving bakery—beginning a ~165-year Baltimore institution.',
      branch: 'muhly',
      personIds: ['eberhard-muhly', 'christian-muhly']
    },
    {
      year: '1861',
      sortYear: 1861,
      title: 'Union Troops Command Muhly\'s Bakery; Louisa Eitel Dies',
      text: 'As Union Gen. Benjamin Butler occupies Federal Hill and commandeers Muhly\'s Bakery—where troops prize Eberhard\'s gingerbread—second wife Louisa Eitel passes away at age ~46.',
      branch: 'muhly',
      personIds: ['eberhard-muhly', 'louisa-eitel']
    },
    {
      year: '1867',
      sortYear: 1867,
      title: 'First President of Martini Lutheran Church',
      text: 'Eberhard Muhly helps organize Martini German Evangelical Lutheran Church in May 1867 and serves as its first president while practicing homeopathic medicine on Light Street.',
      branch: 'muhly',
      personIds: ['eberhard-muhly']
    },
    {
      year: '1881',
      sortYear: 1881,
      title: 'C.C. Lang & Son Founded in Baltimore',
      text: 'Charles Conrad Lang (~age 27) launches the Baltimore pickle and sauerkraut business that will grow into a multi-state rival to H.J. Heinz.',
      branch: 'lang',
      personIds: ['charles-conrad-lang', 'elizabeth-kratz']
    },
    {
      year: '1892',
      sortYear: 1892,
      title: 'Caroline Muhly Lang\'s $3.00 "Augsburg Acorn"',
      text: 'On her birthday, January 28, 1892, widow Caroline Muhly Lang rallies Martini Lutheran friends with a $3.00 collection after hearing of two homeless orphans, sparking Baltimore\'s Augsburg Lutheran Home.',
      branch: 'muhly',
      personIds: ['caroline-muhly-lang', 'j-carl-lang']
    },
    {
      year: '1909',
      sortYear: 1909,
      title: 'Muriel Ethel Fischer Born in Brooklyn, New York',
      text: 'Born May 9, 1909, at 775 Washington Ave., Brooklyn (NYC Birth Cert #14183) to NYC Corn Exchange Bank banker Mathias Joseph Fischer and Brooklyn-born Ella Amelia Haas (who passed away March 4, 1919 at 63 Essex Ave., Orange, NJ at age 30 during the Spanish Flu era).',
      branch: 'fischer',
      personIds: ['muriel-fischer', 'mathias-fischer', 'ella-haas']
    },
    {
      year: '1925',
      sortYear: 1925,
      title: 'Christmas Day Wedding: Frank Robert Donovan & Muriel Fischer',
      text: 'Frank Robert Donovan (b. June 6, 1906, NYC, son of Frank T. Donovan & Lottie O\'Donnell) marries Muriel Ethel Fischer on December 25, 1925; their children include Robert (1928), Muriel (1929), and Mara Donovan (Sept. 23, 1932).',
      branch: 'donovan',
      personIds: ['frank-robert-donovan', 'muriel-fischer', 'mara-donovan']
    },
    {
      year: '1930–34',
      sortYear: 1930,
      title: 'C.C. Lang & Son Buys 725 Haven St. & Incorporates for $300,000',
      text: 'In Dec. 1930, C.C. Lang & Son acquires the 20,000-sq-ft Gelfand concrete plant with rail siding at 725 Haven St. (Orangeville) from Kraft-Phoenix Cheese Corp., then incorporates on Apr. 4, 1934 for $300,000 with Charles G. Lang, Henry Wittich, and George H. Myers.',
      branch: 'lang',
      personIds: ['charles-g-lang']
    },
    {
      year: '1938–40',
      sortYear: 1940,
      title: 'Frank Robert Donovan: −20°F Dionne Quints, Pathé News VP & Two Oscars',
      text: 'In Jan. 1938 The Baltimore Sun profiled RKO Pathé News Production Manager Frank Donovan filming the Dionne Quintuplets at −20°F as cameras and fountain pens froze; his RKO short subjects (Dionne Quintuplets & Information Please) won TWO Academy Awards in one year before he authored 32 books.',
      branch: 'donovan',
      personIds: ['frank-robert-donovan', 'muriel-fischer', 'mara-donovan']
    },
    {
      year: '1942',
      sortYear: 1942,
      title: 'Charles E. "Bud" Lang Patents the "Pickle Pricker"',
      text: 'On November 24, 1942, Charles Edwin Lang receives U.S. Patent US2302701A ("Pickle pricker"), assigned to C.C. Lang & Son, Inc.',
      branch: 'lang',
      personIds: ['charles-e-lang', 'charles-g-lang']
    },
    {
      year: '1945',
      sortYear: 1945,
      title: '$37,000 World-Record Guernsey Bull at Langvalley Farm',
      text: 'On Dec. 13, 1945, The Evening Sun reports Charles Gottlieb Lang paid a world-record $37,000 (breaking the prior $35,000 Guernsey record) for the 2-year-old Guernsey bull Curtiss Franchester Levity Ace for his Glen Arm farm.',
      branch: 'lang',
      personIds: ['charles-g-lang', 'genevieve-koenig']
    },
    {
      year: '1946–49',
      sortYear: 1946,
      title: 'Eakins\'s "Baby at Play," $2.5M Loan Show, McDonogh Draft & Rockette Wedding',
      text: 'Charles G. Lang acquires Thomas Eakins\'s Baby at Play (Apr. 1946) and lends to a $2.5M museum show alongside the Met and National Gallery (Mar. 1949); Robert Allen Lang registers at McDonogh School (1946); Frank R. Donovan marries Radio City Rockette Gwendolyn "Joan" Orner (Nov. 15, 1947).',
      branch: 'lang',
      personIds: ['charles-g-lang', 'robert-a-lang', 'frank-robert-donovan', 'gwendolyn-joan-orner']
    },
    {
      year: '1950–51',
      sortYear: 1950,
      title: '37 Club Rd. (Roland Park) & Muriel\'s Marriage to Don Dayhoff',
      text: 'The 1950 Census places divorced Muriel E. Donovan at 37 Club Rd., Roland Park, Baltimore with Robert (22) and Friends School senior Mara (17), while Charles G., Jennie, and Robert Lang reside on Glen Arm Rd. On July 26, 1951 in Nashua, NH, Muriel marries Parker Pen Sales Manager Don Richard Dayhoff.',
      branch: 'fischer',
      personIds: ['muriel-fischer', 'mara-donovan', 'robert-donovan-1928', 'don-richard-dayhoff']
    },
    {
      year: '1953–54',
      sortYear: 1953,
      title: 'Six-Alarm Pickle Plant Fire, Fremont Strike & Sixth Circuit Precedent',
      text: 'On Jan. 7, 1953, 36 Baltimore fire companies battle a snow-swept 6-alarm fire at Monument & Haven Sts.; an Aug. 1953 Fremont, MI strike leads to NLRB v. C.C. Lang & Son, Inc. (212 F.2d 436, Apr. 1954), a lasting federal labor-law precedent.',
      branch: 'lang',
      personIds: ['charles-g-lang']
    },
    {
      year: '1956',
      sortYear: 1956,
      title: 'Robert A. Lang Launches "Real Kool"; Charles G. Lang Passes (H.R. 63)',
      text: 'In May 1956, Advertising Age highlights VP Robert A. Lang\'s push-button aerosol soda Real Kool (7 flavors, 39¢/18 glasses). Just three months later, Chairman Charles Gottlieb Lang dies Aug. 27, 1956 at Union Memorial Hospital (honored by Maryland House Resolution H.R. 63 in Mar. 1957).',
      branch: 'lang',
      personIds: ['robert-a-lang', 'charles-g-lang']
    },
    {
      year: '1958–65',
      sortYear: 1965,
      title: 'Don Dayhoff (1958), Walpole Estates & 1965 Deaths of Muriel & Mathias',
      text: 'Widowed when Don Richard Dayhoff died Mar. 25, 1958 in Bellows Falls, VT, Muriel E. Dayhoff acquired Sparhawk Hill Farm (Sept. 7, 1961) and Ramsay Hill (May 1, 1964) in Walpole, NH before her tragic death on Apr. 20, 1965 in Keene, NH (age 55, State File 65-2421)—just three months before her father Mathias Joseph Fischer died July 30, 1965 in Buck Hill Falls, PA. Son Robert F. Donovan administered her Walpole estate alongside co-heir sisters Mara Dudrow and Muriel D. Nicholas.',
      branch: 'fischer',
      personIds: ['muriel-fischer', 'don-richard-dayhoff', 'mathias-fischer', 'robert-donovan-1928', 'mara-donovan', 'muriel-donovan-1929']
    },
    {
      year: '1969',
      sortYear: 1969,
      title: 'Muhly\'s Bakery Appears in "The Keepers" True-Crime Case',
      text: 'On November 7, 1969, police investigating the disappearance of Sister Cathy Cesnik recover a box of buns from the Edmondson Village branch of Muhly\'s Bakery inside her abandoned car.',
      branch: 'muhly',
      personIds: ['eberhard-muhly', 'sonny-muhly']
    },
    {
      year: '2007',
      sortYear: 2007,
      title: 'Red Hat Acquires Michael Allen Lang\'s MetaMatrix',
      text: 'In June 2007, Red Hat acquires enterprise data-virtualization pioneer MetaMatrix (co-founded by Michael Allen Lang), open-sourcing its codebase as Red Hat Teiid and ModeShape.',
      branch: 'lang',
      personIds: ['michael-allen-lang']
    },
    {
      year: '2014',
      sortYear: 2014,
      title: 'Teradata Acquires Revelytix; W3C PROV Legacy Cemented',
      text: 'In July 2014, Teradata acquires Sparks, MD semantic-web firm Revelytix (co-founded and led by CEO Michael Allen Lang alongside son Michael Lang Jr.), creator of Knoodl and Loom.',
      branch: 'lang',
      personIds: ['michael-allen-lang', 'michael-lang-jr']
    },
    {
      year: '2020',
      sortYear: 2020,
      title: 'Muhly\'s Lexington Market Stall Wins COVID Grant Before Closing',
      text: 'After ~165 years of Baltimore baking, Muhly\'s Bakery Lexington Market (run by Sonny & Kathleen Muhly) receives a July 2020 Maryland COVID-19 grant before closing c. 2020–21 ahead of the market\'s 2022 rebuild.',
      branch: 'muhly',
      personIds: ['sonny-muhly', 'eberhard-muhly']
    },
    {
      year: '2023',
      sortYear: 2023,
      title: 'Mara Donovan Dudrow & Lou Dudrow Pass Within Six Months',
      text: 'Lou Dudrow passes away February 2, 2023 (age 98), followed less than six months later by Mara Donovan Dudrow on July 31, 2023 (age 90), after 43 years of marriage.',
      branch: 'donovan',
      personIds: ['mara-donovan', 'lou-dudrow']
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
