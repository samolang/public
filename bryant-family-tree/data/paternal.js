(function (global) {
  'use strict';
  const DATA = global.FAMILY_DATA;
  if (!DATA) return;

  DATA.addPeople([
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
      name: 'Robert A. Lang',
      dates: '1929 – 2011',
      birthYear: 1929,
      deathYear: 2011,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Maryland',
      branch: 'lang',
      generation: 2,
      status: 'verified',
      tagline: 'VP of C.C. Lang & Son who conceived "Real Kool"—America\'s 1956 push-button aerosol soda concentrate',
      summary: 'Born in 1929 in Baltimore, Maryland, the fourth and youngest child of Charles Gottlieb Lang and Genevieve I. "Jennie" Koenig. Served as Vice President of C.C. Lang & Son, Inc., where at age 26–27 he conceived the ambitious "Real Kool" aerosol fruit-drink concentrate. Married Mara Donovan c. 1950–51 (verified in the 1963 History of Walpole, NH) and resided along the Harford Road corridor in Glen Arm, Maryland.',
      tidbits: [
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
          text: 'Maryland residential directory listings link Robert A. Lang to the Harford Road corridor in Glen Arm, Maryland (21057), directly beside the Lang family\'s historic Langvalley Farm.',
          confidence: 'strong-lead'
        },
        {
          title: 'Multiple Namesake Traps Eliminated',
          text: 'Must not be confused with Spc. 5 Robert Allen Lang of Upperco/Carroll County, MD (d. Feb. 1976, age 22, son of Jacob O. Lang Jr.), Robert A. Lang of New Hyde Park, NY (1927–2011), Robert G. Lang of DeLand, FL (1926–2011), or WBAL anchor Robert Lang.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany', 'dna-bavaria-austria'],
      chartNotes: 'PDF tree correctly records Baltimore, MD and 1929. Verbatim confirmation as 4th child of Charles Gottlieb Lang & Jennie Koenig via German Marylanders (public FamilySearch hides him because undated profiles <110 yrs old are masked). Marriage to Mara Donovan verbatim verified in A History of Walpole, New Hampshire (1963).',
      nextLookups: [
        'Locate standalone 2011 obituary in Baltimore Sun archives (Enoch Pratt / Newspapers.com) and confirm whether both Robert and older brother Bud (d. Jan. 7, 2011) passed in 2011',
        'Check Baltimore City/County marriage records c. 1950–1951 for Robert A. Lang & Mara Donovan'
      ],
      sources: [
        { label: 'Advertising Age, May 21, 1956 (Internet Archive)', url: 'https://archive.org/' },
        { label: 'German Marylanders — Charles Gottlieb Lang Family', url: 'https://www.germanmarylanders.org/' },
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' },
        { label: 'Maryland Directory Listings (Scribd)', url: 'https://www.scribd.com/' }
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
      summary: 'Born September 23, 1932 (exact DOB verified in the 1963 History of Walpole, NH; birthplace New Jersey per family chart) to Frank Robert Donovan and Muriel Ethel Fischer. Graduated from Friends School of Baltimore (Class of 1950), married Robert A. Lang c. 1950–51, and raised Michael Allen Lang and his siblings. Around 1979–80 she married Louis A. "Lou" Dudrow for 43 years, passing away July 31, 2023, at age 90 in Frederick, Maryland—less than six months after Lou.',
      tidbits: [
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
          title: 'Walpole, NH Estate Co-Heir Deed With Siblings',
          text: 'Primary Cheshire County, NH deeds record her as "MARA D. LANG, now Mara Dudrow, married, of Baltimore, Baltimore County, Maryland" co-signing the final joint warranty deed for her mother Muriel E. Dayhoff\'s remaining 20.4-acre Ramsay Hill tract alongside brother Robert F. Donovan (who also lived in Baltimore in 1965–66 before moving to Big Sky, MT) and sister Muriel D. Nicholas (Ridgefield, CT).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster', 'dna-netherlands', 'dna-england', 'dna-bavaria-austria', 'dna-central-east'],
      chartNotes: 'PDF tree DOB 09/23/1932 is 100% verbatim verified by A History of Walpole, New Hampshire (1963), which also confirms her marriage to Robert A. Lang and older siblings Robert (1928) and Muriel (1929). Primary Cheshire County, NH deeds independently confirm her marriage transition ("Mara D. Lang, now Mara Dudrow") in Baltimore alongside both siblings.',
      sources: [
        { label: 'Mara Dudrow Obituary — Frederick News-Post / Legacy (2023)', url: 'https://www.legacy.com/us/obituaries/fredericknewspost/name/mara-dudrow-obituary-1263764' },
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
      sources: [
        { label: 'FamilySearch — Charles Gottlieb Lang Family', url: 'https://www.familysearch.org/' },
        { label: 'German Marylanders — Charles Gottlieb Lang', url: 'https://www.germanmarylanders.org/' }
      ]
    },
    {
      id: 'charlotte-lang-downey',
      name: 'Charlotte E. Lang Downey',
      maidenName: 'Lang',
      dates: '1922 – 1996',
      birthYear: 1922,
      deathYear: 1996,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 2,
      status: 'verified',
      tagline: 'Sister of Robert A. Lang; married into the Baltimore Downey family',
      summary: 'Born in 1922 in Baltimore, Maryland, and died in 1996. Third child of Charles Gottlieb Lang and Genevieve I. "Jennie" Koenig; married into the Downey family as recorded in Social Security NUMIDENT files.',
      tidbits: [
        {
          title: 'Documented via Social Security NUMIDENT',
          text: 'Appears in the 1930 and 1940 Baltimore censuses with her parents and later as Charlotte Lang Downey in federal NUMIDENT vital records.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse'],
      sources: [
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
      summary: 'Born May 25, 1928, eldest child of Frank Robert Donovan and Muriel Ethel Fischer; died June 9, 2020, at age 92 in Bozeman, Montana (Dokken-Nelson Funeral Service). Primary Cheshire County, NH probate and land deeds document him living in Baltimore County, Maryland in 1965–66 while serving as executor under his mother Muriel E. Dayhoff\'s will, and later residing in Big Sky, Gallatin County, Montana when co-signing the final joint warranty deed with sisters Mara and Muriel.',
      tidbits: [
        {
          title: 'Executor of Mother Muriel E. Dayhoff\'s Walpole Estate (1965–66)',
          text: 'Named in Cheshire County Probate Court licenses (Oct. 1, 1965 & Mar. 18, 1966) as "Robert F. Donovan, of Baltimore, Baltimore County, Maryland, executor under the will of Muriel E. Dayhoff, late of Walpole, New Hampshire," conveying Sparhawk Hill Farm ($30,000) and a 9.15-acre Ramsay Hill parcel ($14,000).',
          confidence: 'verified'
        },
        {
          title: 'Joint Warranty Deed Locks Big Sky / Bozeman, Montana Identity',
          text: 'The later joint warranty deed conveying the remaining 20.4 Walpole acres identifies him verbatim as "ROBERT F. DONOVAN, married, of Big Sky, Gallatin County, Montana"—100% confirming the exact-DOB (May 25, 1928 – June 9, 2020) Bozeman, Gallatin County obituary.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-bavaria-austria'],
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
      tagline: 'Pickle magnate (~700 employees rivaling Heinz), owner of Eakins\'s "Baby at Play" & Glen Arm\'s $37,000 Guernsey bull',
      summary: 'Born February 6, 1890, in Baltimore, Maryland, to Charles Conrad Lang and Elizabeth Kratz; died August 27, 1956, at age 66 (Baltimore Sun obit Aug. 28, 1956; buried Loudon Park Cemetery). Transformed C.C. Lang & Son (725 N. Haven St.) into a multi-state pickle and sauerkraut empire across MD, VA, NC, SC, NY, MI, and WI rivaling H.J. Heinz, while collecting fine art and champion Guernsey cattle at Langvalley Farm in Glen Arm.',
      tidbits: [
        {
          title: 'Multi-State Pickle & Kraut Empire (~700 Employees)',
          text: 'Operated Baltimore HQ at 725 N. Haven St. (installed a Vincent Corp. pickle-waste press in 1955; still active in Aug. 1958 ICC Docket MC 117466; Leonard Paper moved into 725 N. Haven St. by 1979), a Black Creek, WI kraut plant (built c. 1946–48, sold 1956 to Frank Pure Food Co.), Midwest Division HQ in Fremont, MI, Virginia receiving stations (Crewe/Burkeville/Amelia/Blackstone/Church Road, 1946), and North Carolina plants (Washington 1931, Plymouth, Elizabeth City). Brands: Lang\'s Pickles, Real Kraut, Real Kool.',
          confidence: 'verified'
        },
        {
          title: 'Federal Labor Law Precedent: NLRB v. C.C. Lang & Son (1954)',
          text: 'In NLRB v. C.C. Lang & Son, Inc., 102 N.L.R.B. 1667 (1953), enforced 212 F.2d 436 (6th Cir. Apr. 21, 1954)—arising in Michigan—the Sixth Circuit ruled Lang unlawfully refused to bargain under NLRA § 8(a) by claiming permanent impasse after the union dropped its wage demand. Still cited in labor-law scholarship.',
          confidence: 'verified'
        },
        {
          title: 'Record $37,000 Guernsey Bull (Dec. 1945 — Date Corrected!)',
          text: 'Purchased the world-record $37,000 two-year-old Guernsey bull Curtiss Franchester Levity Ace in December 1945 (not 1948 as often cited) for Glen Arm\'s Langvalley Farm (now inside the 6,000+ acre Long Green Valley Historic District; MHT BA-1920 Lang-Dietz Farm sits at 5606 Glen Arm Rd).',
          confidence: 'verified'
        },
        {
          title: 'Thomas Eakins\'s "Baby at Play" Provenance Twist',
          text: 'Per the National Gallery of Art (nga.gov), Lang bought Eakins\'s masterpiece from M. Knoedler & Co. in April 1946, consigned it back to Knoedler in 1950, and Knoedler sold it to John Hay Whitney in May 1954—meaning it hung in the Lang home from 1946 to 1950.',
          confidence: 'verified'
        },
        {
          title: '1951 Corporate Patent & 1940 FDA Seizure',
          text: 'C.C. Lang & Son held corporate patent US2536507A ("Agricultural picker and assorter", filed 1947, granted Jan. 2, 1951; inventor unnamed in open snippets) and a longitudinal cucumber slicer preserved at the Baltimore Museum of Industry. Earlier, FDA Notice of Judgment No. 30933 (Mar. 1940, U.S. v. 49 Cases of Peas) resulted in a misbranding condemnation decree.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany', 'dna-bavaria-austria'],
      chartNotes: 'PDF tree correctly lists Baltimore, MD and 1890. Corrected bull purchase date from 1948 to Dec. 1945 and clarified MHT BA-1920 Lang-Dietz Farm address as 5606 Glen Arm Rd.',
      sources: [
        { label: 'German Marylanders — Charles Gottlieb Lang', url: 'https://www.germanmarylanders.org/' },
        { label: 'National Gallery of Art — Baby at Play Provenance', url: 'https://www.nga.gov/' },
        { label: 'NLRB v. C.C. Lang & Son, 212 F.2d 436 (Justia)', url: 'https://law.justia.com/' },
        { label: 'Baltimore Museum of Industry — C.C. Lang & Son', url: 'https://www.thebmi.org/' },
        { label: 'Maryland Historical Trust — BA-1920 (5606 Glen Arm Rd)', url: 'https://mht.maryland.gov/' },
        { label: 'NIH/NLM — FDA Notice of Judgment No. 30933 (1940)', url: 'https://fdanj.nlm.nih.gov/' },
        { label: 'Google Patents — US2536507A (Corporate Assignee)', url: 'https://patents.google.com/patent/US2536507A/en' }
      ]
    },
    {
      id: 'genevieve-koenig',
      name: 'Genevieve I. "Jennie" Koenig',
      maidenName: 'Koenig',
      nicknames: ['Jennie'],
      dates: '1891 – 1983',
      birthYear: 1891,
      deathYear: 1983,
      birthPlace: 'Baltimore, Maryland',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 3,
      status: 'verified',
      tagline: 'Wife of Charles Gottlieb Lang who outlived him by 27 years; matriarch of the four Lang children',
      summary: 'Born in 1891 in Maryland and died in 1983 at age ~92 in Baltimore. Married Baltimore industrialist Charles Gottlieb Lang around 1914 and raised Elizabeth Mary (1915), Charles Edwin "Bud" (1917), Charlotte E. (1922), and Robert A. (1929). Outlived Charles by 27 years and is buried alongside him in Loudon Park Cemetery, Baltimore.',
      tidbits: [
        {
          title: '27 Years as Family Matriarch After 1956',
          text: 'Survived Charles Gottlieb Lang by nearly three decades, witnessing the post-1956 winding down of C.C. Lang & Son and the birth of grandchildren including Michael Allen Lang.',
          confidence: 'verified'
        },
        {
          title: 'Buried at Loudon Park Cemetery',
          text: 'Interred in the Lang family burial grounds at historic Loudon Park Cemetery in Baltimore alongside husband Charles Gottlieb Lang and son Bud Lang.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'PDF tree correctly shows Genevieve Koenig, Maryland, 1891. Exact 1983 death date and full middle name for initial "I." remain unindexed in open web databases.',
      nextLookups: [
        'Pull 1983 Baltimore Sun obituary at Enoch Pratt Free Library for exact death date and surviving family list',
        'Check 1900 & 1910 Baltimore Census (login-gated FamilySearch/Ancestry) under Koenig/König/King & Jennie/Genevieve'
      ],
      sources: [
        { label: 'FamilySearch — Genevieve I. "Jennie" Koenig Lang', url: 'https://www.familysearch.org/' },
        { label: 'German Marylanders — Charles Gottlieb Lang Family', url: 'https://www.germanmarylanders.org/' }
      ]
    },
    {
      id: 'frank-robert-donovan',
      name: 'Frank Robert Donovan',
      nicknames: ['Frank R. Donovan'],
      dates: 'June 6, 1906 – Sept. 26, 1975*',
      birthYear: 1906,
      deathYear: 1975,
      birthPlace: 'Connecticut* (chart says New York, NY)',
      deathPlace: 'Norwalk / Weston, Connecticut*',
      branch: 'donovan',
      generation: 3,
      status: 'strong-lead',
      tagline: 'Father of Mara Donovan (m. Muriel Fischer Dec. 25, 1925); strong lead = Pathé News VP & prolific American Heritage historian',
      summary: 'Born June 6, 1906; married Muriel Ethel Fischer on Christmas Day, December 25, 1925 (he was 19, she was 16), fathering Robert (1928), Muriel (1929), and Mara (1932) before divorcing prior to 1951. Shares exact 3-part name and exact June 6, 1906 birthdate with prolific American Heritage / Horizon historian and Pathé News executive Frank Robert Donovan (d. Sept. 26, 1975, Norwalk/Weston, CT), who remarried ~1946 to former Rockette Gwendolyn Joan Orner.',
      tidbits: [
        {
          title: 'Christmas Day Wedding (Dec. 25, 1925)',
          text: 'Verbatim Walpole, NH genealogy (1963) confirms Frank Robert Donovan (b. June 6, 1906) married Muriel Ethel Fischer (b. May 9, 1909 NYC) on December 25, 1925, having children Robert (May 25, 1928), Muriel (July 2, 1929), and Mara (Sept. 23, 1932).',
          confidence: 'verified'
        },
        {
          title: 'Pathé News Executive Turned 30-Book Historian (Strong Lead)',
          text: 'If identical to Connecticut\'s Frank R. Donovan (same rare full name + exact June 6, 1906 DOB), he began as a newspaperman, ad copywriter, and Pathé News scriptwriter/VP (co-producing 1939\'s Television: An RCA Presentation with Frederic Ullman Jr., overseeing Dionne Quintuplets & Bermuda/Reno newsreel units) before authoring 30+ history books including The Vikings, Ironclads of the Civil War, Mr. Lincoln\'s Proclamation, and Never on a Broomstick.',
          confidence: 'strong-lead'
        },
        {
          title: 'Seamless ~1946 Remarriage to a Radio City Rockette',
          text: 'Author Frank R. Donovan married former Radio City Music Hall Rockette & Follies-Bergere dancer Gwendolyn Joan Orner around 1946 ("married 29 years until his death in 1975")—fitting cleanly after his 1925–1932 marriage to Muriel Fischer—and had two sons, Michael and Kevin Donovan.',
          confidence: 'strong-lead'
        },
        {
          title: 'Major Parent Conflict & DNA Clue',
          text: 'Two competing parent pairs exist: FamilySearch links June 6, 1906 Frank R. Donovan (b. CT) to John Q. Donovan × Naomi DeGraw (colonial NY/NJ Dutch DeGraw directly explaining Samuel\'s 2% Netherlands + 5% England DNA!), while the uploaded PDF chart lists Frank Donovan (1884) × Lotti O\'Donnell (1880 NY)—unverified in open records and undercut by 0% Donegal DNA.',
          confidence: 'strong-lead'
        },
        {
          title: 'Two Conflations Explicitly Eliminated',
          text: 'Do NOT conflate with older NYC filmmaker Frank P. Donovan (1892–1969, credited on 1940 short Siege) or attribute White House press secretary Gertrude "Gerry" Burch van der Heuvel (1918–2009) as his wife.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster', 'dna-netherlands', 'dna-england'],
      chartNotes: 'Death date (Sept. 26, 1975) and Connecticut birthplace carry * because they belong to the matching June 6, 1906 author/FamilySearch profile—not yet 100% locked to Mara\'s father without the Dec. 25, 1925 marriage certificate or Sept. 1975 Norwalk Hour obituary.',
      nextLookups: [
        'Pull Dec. 25, 1925 marriage certificate (Frank Robert Donovan × Muriel Ethel Fischer, NY/NJ) — names Frank\'s parents & birthplace definitively',
        'Pull Sept. 1975 Norwalk Hour / Bridgeport Post obituary for Frank R. Donovan (Weston/Norwalk, CT) to check whether Mara, Muriel, and Robert are named alongside Michael and Kevin',
        'Check June 6, 1906 birth certificate in CT Vital Records and NYC DORIS'
      ],
      sources: [
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' },
        { label: 'FamilySearch — Frank R. Donovan (1906–1975)', url: 'https://www.familysearch.org/' },
        { label: 'Johns Hopkins Univ. Press — Reviews of Frank R. Donovan', url: 'https://www.jhu.edu/' },
        { label: 'National Film Preservation Foundation — Pathé News', url: 'https://www.filmpreservation.org/' },
        { label: 'American Heritage — Frank R. Donovan Bibliography', url: 'https://www.americanheritage.com/' },
        { label: 'AuthorAndBookInfo — Frank Robert Donovan (1906–1975)', url: 'https://www.authorandbookinfo.com/' }
      ]
    },
    {
      id: 'gwendolyn-joan-orner',
      name: 'Gwendolyn Joan "Joan" Orner',
      maidenName: 'Orner',
      nicknames: ['Joan Donovan'],
      dates: 'June 3, 1914 – May 24, 2003',
      birthYear: 1914,
      deathYear: 2003,
      birthPlace: 'Garden City, Kansas',
      deathPlace: 'Dawsonville, Georgia',
      branch: 'donovan',
      generation: 3,
      status: 'strong-lead',
      tagline: 'Radio City Music Hall Rockette & Follies-Bergere dancer; ~1946 remarriage spouse of author Frank R. Donovan',
      summary: 'Born June 3, 1914, in Garden City, Kansas, to Willis Byron Orner and Lillian Grace Hutchison; died May 24, 2003, at age 88 in Dawsonville, Georgia. Married Frank R. Donovan (1906–1975) around 1946 for 29 years, living in Hempstead, Nassau County, NY (1950 Census) and Weston, CT, with two sons: Michael Donovan (Key Largo, FL) and Kevin Donovan (Dawsonville, GA).',
      tidbits: [
        {
          title: 'Rockettes, Paris Follies-Bergere & WWII Egypt',
          text: 'Per her May 2003 obituary (GenealogyBuff / Atlanta Journal-Constitution), she performed professionally with the Rockettes at Radio City Music Hall (home of RKO!), at the Follies-Bergere Theater in Paris, and entertained British troops in Alexandria, Egypt, during World War II.',
          confidence: 'verified'
        },
        {
          title: 'Potential Half-Uncles of Michael Allen Lang',
          text: 'If Frank R. Donovan (1906–1975) is indeed Mara Donovan\'s father, her sons Michael Donovan and Kevin Donovan are Mara\'s younger half-brothers.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'GenealogyBuff — Gwendolyn Joan Donovan Obituary (May 2003)', url: 'https://www.genealogybuff.com/' },
        { label: 'Legacy / Atlanta Journal-Constitution (May 28, 2003)', url: 'https://www.legacy.com/' },
        { label: 'FamilySearch — Joan Gwendolyn Orner & 1950 Census', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'muriel-fischer',
      name: 'Muriel Ethel Fischer',
      maidenName: 'Fischer',
      nicknames: ['Muriel Fisher', 'Muriel E. Donovan', 'Muriel E. Dayhoff'],
      dates: 'May 9, 1909 – c. 1964–1965',
      birthYear: 1909,
      deathYear: 1965,
      birthPlace: 'New York, New York',
      deathPlace: 'Walpole, New Hampshire (late of)',
      branch: 'fischer',
      generation: 3,
      status: 'verified',
      tagline: 'Mother of Mara Donovan; NYC-born Fischer who remarried Don Richard Dayhoff (1951), acquired Sparhawk Hill Farm & Ramsay Hill in Walpole, NH (1961–64), and passed away 1964–1965',
      summary: 'Born May 9, 1909, in New York City to Mathias Fischer and Ella Haas (surname spelled Fischer at birth and anglicized to Fisher on the family chart). Married Frank Robert Donovan on December 25, 1925, at age 16, bearing Robert (1928), Muriel (1929), and Mara (1932). Later divorced and married Don Richard Dayhoff on July 26, 1951 (widowed Mar. 25, 1958). Primary Cheshire County, NH deeds trace her from Saxtons River, VT to Sparhawk Hill Farm (Sept. 7, 1961) and Ramsay Hill Road (May 1, 1964) in Walpole, NH, before her passing between May 1, 1964 and October 1, 1965 (age 54–56), with son Robert F. Donovan serving as executor of her will.',
      tidbits: [
        {
          title: 'Primary Deeds Trace Saxtons River, VT → Walpole, NH (1961–1964)',
          text: 'On Sept. 7, 1961 (recorded Sept. 12, 1961, Cheshire Co. Vol. 686, p. 34), Guy H. & Marion K. Bemis conveyed the 5.9-acre Sparhawk Hill Farm tract (from the Dec. 9, 1958 Sherwin tract, Vol. 651, p. 438) to "Muriel E. Dayhoff" of Saxtons River, Town of Rockingham, Windham County, VT. On May 1, 1964 (recorded May 4, 1964, Vol. 719, p. 226), Ethel O./R. Selkirk conveyed a second ~29.55-acre Walpole parcel on Ramsay Hill Road to Muriel E. Dayhoff—proving she was alive at age 54.',
          confidence: 'verified'
        },
        {
          title: 'Death Window Locked (May 1964 – Sept. 1965) & Estate Settlement',
          text: 'Licensed by Cheshire County Probate Court on Oct. 1, 1965, son "Robert F. Donovan, of Baltimore, Baltimore County, Maryland, executor under the will of Muriel E. Dayhoff, late of Walpole, New Hampshire" sold Sparhawk Hill Farm for $30,000 (Oct. 15, 1965; rec. May 10, 1966) to Reginald F. & Marion S. Cahalane (Albuquerque, NM) and 9.15 acres of Ramsay Hill for $14,000 (Mar. 18, 1966, Vol. 748, p. 98) to Penelope R. Otis. All three heirs—Robert F. Donovan (Big Sky, MT), Mara D. Lang now Mara Dudrow (Baltimore, MD), and Muriel D. Nicholas (Ridgefield, CT)—later jointly conveyed the remaining 20.4 acres (surveyed Mar. 1966 by Heman Chase) to Alexander E. & Barbara K. Breckwoldt of Keene, NH.',
          confidence: 'verified'
        },
        {
          title: 'Reconciling Family Memory With Primary Records',
          text: 'While later family memory placed Muriel\'s loss earlier during Mara\'s teen years, primary Cheshire County deeds and the 1963 Walpole town history prove she lived to age 54–56 and remained active in Walpole real estate through at least May 1, 1964. Her exact death date and medical cause await the public 1964/1965 Walpole Annual Town Report and NH/VT death certificate.',
          confidence: 'verified'
        },
        {
          title: 'Her 1951 Remarriage Unlocked Three Generations',
          text: 'Because she married Don Richard Dayhoff in 1951 and settled in Walpole, New Hampshire, Martha McDanolds Frizzell\'s 1963 town history preserved her May 9, 1909 NYC birthdate, both parents (Mathias Fischer & Ella Haas), her 1925 marriage to Frank Robert Donovan, and all three Donovan children—including Mara\'s marriage to Robert A. Lang.',
          confidence: 'verified'
        },
        {
          title: 'Maiden Name Anglicization: Fischer → Fisher',
          text: 'Born Muriel Ethel Fischer in New York City; her surname was later anglicized to Fisher on the family tree chart, explaining the mysterious "Fisher" clue from earlier summaries.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-bavaria-austria', 'dna-central-east'],
      chartNotes: 'PDF tree correctly shows New York, NY and 1909; birth spelling was Fischer (anglicized to Fisher). Primary Cheshire County deeds lock her passing to between May 1, 1964 and Oct. 1, 1965 (age 54–56) as "Muriel E. Dayhoff, late of Walpole, New Hampshire."',
      nextLookups: [
        'Check the 1964 & 1965 Walpole Annual Town Reports (vital-statistics death tables at scholars.unh.edu/walpole_nh_reports/) for exact date & place of death',
        'Pull her public pre-1976 death certificate (open under NH\'s 50-year rule) via NH DVRA / Walpole Town Clerk (NHVRINplus) or Vermont Vital Records (Bellows Falls/Rockingham Hospital)',
        'Search FamilySearch NUMIDENT (familysearch.org/search/collection/5000016) by DOB May 9, 1909 + Mathias Fischer / Ella Haas for exact death month/ZIP',
        'Pull Muriel Ethel Fischer\'s May 9, 1909 NYC birth certificate free on NYC DORIS (a860-historicalvitalrecords.nyc.gov) for parents\' exact birthplaces, ages, and address'
      ],
      sources: [
        { label: 'Cheshire County Registry of Deeds (NH) — Vols. 686 p. 34, 719 p. 226, 748 p. 98 & Estate Deeds', url: 'https://www.nhdeeds.org/' },
        { label: 'UNH Scholars\' Repository — Walpole, NH Annual Town Reports (1964–1965 Vital Stats)', url: 'https://scholars.unh.edu/walpole_nh_reports/' },
        { label: 'A History of Walpole, New Hampshire, Vols. I–II (1963)', url: 'https://archive.org/' },
        { label: 'LDSGenealogy — Walpole NH Dayhoff Entry', url: 'https://www.ldsgenealogy.com/' }
      ]
    },
    {
      id: 'don-richard-dayhoff',
      name: 'Don Richard Dayhoff',
      dates: 'Jan. 3, 1898 – Mar. 25, 1958',
      birthYear: 1898,
      deathYear: 1958,
      birthPlace: 'Hutchinson, Kansas',
      deathPlace: 'Walpole, New Hampshire',
      branch: 'fischer',
      generation: 3,
      status: 'verified',
      tagline: 'Second husband of Muriel Ethel Fischer (m. July 26, 1951); son of two-term Kansas State Supt. Insley LeYantis Dayhoff',
      summary: 'Born January 3, 1898, in Hutchinson, Kansas, son of Insley LeYantis Dayhoff (two-term Kansas State Superintendent of Public Instruction, 1903–1907) and Lydia Almira Mossman; died March 25, 1958. Married Muriel E. (Fischer) Donovan on July 26, 1951.',
      tidbits: [
        {
          title: 'Son of Kansas State Superintendent Insley LeYantis Dayhoff',
          text: 'His father, Insley LeYantis Dayhoff, served two terms as Kansas State Superintendent of Public Instruction (1903–1907) before his family\'s later New York and New England ties.',
          confidence: 'verified'
        },
        {
          title: 'Key Genealogical Rosetta Stone',
          text: 'His biographical sketch in Volume II of A History of Walpole, New Hampshire (1963) provided the single printed primary link tying together Ella Haas, Mathias Fischer, Muriel Ethel Fischer, Frank Robert Donovan, Mara Donovan, and Robert A. Lang.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' }
      ]
    },

    // =========================================================================
    // GENERATION 4 — PATERNAL 2x GREAT-GRANDPARENTS (INCLUDING CANDIDATE PARENTS)
    // =========================================================================
    {
      id: 'charles-conrad-lang',
      name: 'Charles Conrad Lang',
      nicknames: ['C.C. Lang'],
      dates: 'c. 1853–54 – bef. 1910',
      birthYear: 1854,
      birthPlace: 'Maryland (or Germany; see note)',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 4,
      status: 'verified',
      tagline: 'Founder of C.C. Lang & Son (1881) in Baltimore at age ~27',
      summary: 'Born around 1853–54 (age ~36 when son Charles Gottlieb Lang was born on Feb. 6, 1890), son of J. Carl ("Charles") Lang and Caroline Muhly. Founded the Baltimore pickle and sauerkraut manufacturer C.C. Lang & Son in 1881. Married widow Elizabeth Kratz (formerly Eckhardt) and died before the 1910 Baltimore Census, where Elizabeth heads the household.',
      tidbits: [
        {
          title: 'Founded C.C. Lang & Son in 1881',
          text: 'Matches the iconic initials "C.C. Lang" at age ~27 in 1881, launching the Baltimore pickle and sauerkraut business that his son Charles Gottlieb Lang later scaled to rival H.J. Heinz.',
          confidence: 'verified'
        },
        {
          title: 'Untangling the "German Immigrant C.C. Lang" Legend',
          text: 'FamilySearch 1880/1900/1910 Baltimore census summaries list Charles Conrad Lang as born in Maryland (to German-immigrant father J. Carl Lang), while a few secondary summaries list Germany. Public blurbs calling the 1881 founder a "German immigrant" likely referred loosely to a first-generation German-American or blurred father Carl and son C.C.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'PDF tree omits middle name Conrad and lists Maryland / German, matching FamilySearch census summaries. Exact birthplace (MD vs. Germany) awaits direct image inspection of 1870/1880/1900 Baltimore census manuscripts.',
      nextLookups: [
        'Inspect 1870 Baltimore Ward 17 Census image (Film M 7244-1, p. 514) and 1880/1900 schedules to lock Charles Conrad Lang\'s exact birthplace and death year'
      ],
      sources: [
        { label: 'FamilySearch — Charles Conrad Lang & Elizabeth Kratz', url: 'https://www.familysearch.org/' },
        { label: 'German Marylanders — C.C. Lang & Son', url: 'https://www.germanmarylanders.org/' }
      ]
    },
    {
      id: 'elizabeth-kratz',
      name: 'Elizabeth Kratz',
      maidenName: 'Kratz',
      nicknames: ['Elizabeth Eckhardt', 'Elizabeth Lang'],
      dates: 'c. 1847–48 – aft. 1910',
      birthYear: 1848,
      birthPlace: 'Germany',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 4,
      status: 'verified',
      tagline: 'German-born matriarch who brought two Eckhardt children from a prior marriage into the Lang household',
      summary: 'Born around 1847–48 in Germany (~age 42 at son Charles Gottlieb Lang\'s birth on Feb. 6, 1890, roughly six years older than husband Charles Conrad Lang). Previously married an Eckhardt in Baltimore before marrying Charles Conrad Lang, raising a blended German-American household in Baltimore and heading the family by the 1910 Census.',
      tidbits: [
        {
          title: 'Hidden Prior Marriage to an Eckhardt',
          text: 'FamilySearch records reveal Elizabeth Kratz was married first to an Eckhardt, bringing stepchildren August Henry Eckhardt and Louisa "Nettie" J. Eckhardt into the Baltimore home alongside her Lang children Charles Gottlieb (1890), William E., George, and Caroline Elizabeth (named for grandmother Caroline Muhly Lang and mother Elizabeth Kratz). This cleanly explains her 6-year age edge over Charles Conrad Lang.',
          confidence: 'verified'
        },
        {
          title: 'Critical Namesake Warning',
          text: 'Must NOT be confused with Baltimore\'s Mary Elizabeth Kratz (Oct. 18, 1870 – Dec. 30, 1962, buried Loudon Park Sec. W Lot 165), who married Thomas Albert Pietsch in 1894 (documented in Univ. of Washington\'s Pietsch Genealogy).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-nw-germany', 'dna-bavaria-austria'],
      chartNotes: 'PDF tree omits maiden surname Kratz (showing only "Elizabeth / Germany / German"). Exact German state/village and exact death date remain open.',
      nextLookups: [
        'Locate Elizabeth in the 1870 Baltimore Census (under Eckhardt or Kratz, age ~22–23) to capture her exact German state (HDAR/HCAS/PRUS/BAVA)',
        'Check Baltimore Lutheran church marriage/burial registers and Maryland State Archives death index post-1910'
      ],
      sources: [
        { label: 'FamilySearch — Elizabeth Kratz & Charles Conrad Lang', url: 'https://www.familysearch.org/' },
        { label: 'Univ. of Washington Pietsch Genealogy (Conflation Check)', url: 'https://www.washington.edu/' }
      ]
    },
    {
      id: 'frederick-koenig',
      name: 'Frederick Koenig',
      dates: 'b. c. 1865',
      birthYear: 1865,
      birthPlace: 'Maryland',
      branch: 'lang',
      generation: 4,
      status: 'open-gap',
      tagline: 'Father of Genevieve "Jennie" Koenig (chart typo: "Fredrick"); prime 1870 Baltimore father candidate from Hesse-Cassel',
      summary: 'Listed on the family tree PDF as "Fredrick Koenig" (Maryland, 1865, German), father of Genevieve I. "Jennie" Koenig (1891–1983). Open census indexes have not yet confirmed his 1900/1910 household, but the official Maryland State Archives 1870 index highlights a prime father candidate in adjacent South Baltimore born in Hesse-Cassel (HCAS).',
      tidbits: [
        {
          title: 'Prime 1870 Father Candidate: Hesse-Cassel (HCAS)',
          text: 'Maryland State Archives 1870 Census Index (MSA S 453-1-57682) lists KOENIG, FREDERIC, age 32 (b. c. 1838), birthplace HCAS (Hesse-Cassel / Kurhessen), living in Baltimore\'s 15th Ward (directly adjacent to the Lang/Muhly 17th Ward / Federal Hill!). If a ~5-year-old MD-born son Frederick appears on Film M 7243, p. 37, Koenig also feeds Samuel\'s Hesse DNA Journey.',
          confidence: 'strong-lead'
        },
        {
          title: 'Spelling & Conflation Notes',
          text: '"Fredrick" on the PDF chart is a probable typo for Frederick (or Friedrich). Unrelated to Kansas City\'s 1981 "Anthology of the Fred Koenig Family", early-1800s importer Frederick Koenig, or Frederick Koenig Dannenberg.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'Chart spells given name "Fredrick". Exact birth/death dates and parental linkage await login-gated 1870/1900/1910 Baltimore Census image review.',
      nextLookups: [
        'Inspect 1870 Baltimore Ward 15 Census (Film M 7243, p. 37) for KOENIG, FREDERIC (age 32, HCAS) to check for a ~5-yr-old son Frederick',
        'Search 1900 & 1910 Baltimore Census for Frederick/Fred Koenig (b. ~1865 MD) with wife Genevieve (b. ~1870 MD) and daughter Jennie/Genevieve (b. 1891)'
      ],
      sources: [
        { label: 'Maryland State Archives — 1870 Baltimore Census Index (MSA S 453)', url: 'https://msa.maryland.gov/msa/speccol/sc5800/sc5881/000001/html/s453.html' },
        { label: 'FamilySearch — Genevieve I. Koenig Lang', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'genevieve-koenig-sr',
      name: 'Genevieve Koenig',
      dates: 'b. c. 1870',
      birthYear: 1870,
      birthPlace: 'Maryland',
      branch: 'lang',
      generation: 4,
      status: 'open-gap',
      tagline: 'Mother of Genevieve "Jennie" Koenig (1891–1983); maiden surname still unknown in open records',
      summary: 'Listed on the family tree PDF as "Genevieve" (Maryland, 1870, German), wife of Frederick Koenig and mother of Genevieve I. "Jennie" Koenig Lang (1891–1983). Her maiden surname and vital dates have not surfaced in open-web Baltimore indexes.',
      tidbits: [
        {
          title: 'Confessional Clue in Given Name',
          text: 'The German-Catholic-leaning name Genevieve (Genovefa) suggests checking Baltimore German Catholic parish registers alongside Lutheran/Evangelical churches when searching for her c. 1888–1890 marriage to Frederick Koenig.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'Maiden name missing on PDF chart and unverified in open indexes.',
      nextLookups: [
        'Check Maryland State Archives Baltimore City marriage index (c. 1885–1891) for Frederick Koenig to uncover her maiden name',
        'Check 1900 & 1910 Baltimore Census for her parents\' birthplaces'
      ],
      sources: [
        { label: 'Maryland State Archives — Vital Records Portal', url: 'https://msa.maryland.gov/' }
      ]
    },
    {
      id: 'john-q-donovan',
      name: 'John Q. Donovan',
      dates: 'b. c. 1885',
      birthYear: 1885,
      birthPlace: 'Connecticut / Northeast (Irish heritage)',
      branch: 'donovan',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Candidate father #1 of Frank R. Donovan (1906) — FamilySearch + DNA-backed match with Naomi DeGraw',
      summary: 'Recorded on FamilySearch (age ~21 in 1906) as the father of author Frank R. Donovan (born June 6, 1906, in Connecticut; died Sept. 26, 1975, in Norwalk, CT) alongside wife Naomi DeGraw. Directly competes with the PDF chart\'s unverified "Frank Donovan (1884) × Lotti O\'Donnell" pair.',
      tidbits: [
        {
          title: 'Munster Irish Surname Backing DNA Journey',
          text: 'Donovan (Ó Donnabháin) is a quintessential County Cork / Munster Gaelic sept (from 10th-c. Limerick Uí Fidgenti to Carbery & Castle Donovan in West Cork), aligning with Samuel Lang\'s 6% Munster / North Kerry & North Cork AncestryDNA Journey.',
          confidence: 'verified'
        },
        {
          title: 'Why FamilySearch + DNA Favor This Pair',
          text: 'Paired with colonial Dutch wife Naomi DeGraw, this couple accounts simultaneously for Samuel\'s Munster Irish, 2% Netherlands, and 5% England DNA—whereas no open records confirm Frank Donovan (1884) × Lotti O\'Donnell and Samuel has 0% Donegal DNA.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster'],
      chartNotes: 'Not on the uploaded PDF chart (which lists Frank Donovan [1884] × Lotti O\'Donnell). Needs verification via Frank Robert Donovan\'s Dec. 25, 1925 marriage certificate and June 6, 1906 birth certificate.',
      nextLookups: [
        'Check 1910 & 1920 U.S. Census (CT/NY/NJ) for John Q. Donovan (b. ~1885) & Naomi DeGraw (b. ~1882) with son Frank (b. 1906)'
      ],
      sources: [
        { label: 'FamilySearch — Frank R. Donovan (1906–1975) Parents', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'naomi-degraw',
      name: 'Naomi DeGraw',
      maidenName: 'DeGraw',
      dates: 'b. c. 1882',
      birthYear: 1882,
      birthPlace: 'New York / New Jersey / Connecticut',
      branch: 'donovan',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Candidate mother #1 of Frank R. Donovan (1906) — colonial NY/NJ Dutch DeGraw surname directly explaining 2% Netherlands DNA!',
      summary: 'Recorded on FamilySearch (age ~24 in 1906) as the mother of Frank R. Donovan (born June 6, 1906, in Connecticut; died Sept. 26, 1975, in Norwalk, CT) with husband John Q. Donovan. Her surname DeGraw provides a striking DNA clue pointing directly to Samuel Lang\'s 2% Netherlands ancestry.',
      tidbits: [
        {
          title: 'DNA Bullseye: Colonial NY/NJ Dutch "DeGraw"',
          text: 'DeGraw (originally Dutch De Graaf / De Grauw) is a classic New Netherland colonial surname deeply rooted in Bergen County, NJ, Rockland & Kings Counties, NY, and Connecticut. A 2x great-grandmother of mixed colonial Dutch–English stock (~6.25% expected DNA) cleanly explains Samuel\'s 2% Netherlands and part of his 5% England!',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['dna-netherlands', 'dna-england'],
      chartNotes: 'Candidate mother competing with the PDF chart\'s Lotti O\'Donnell. Verify via Frank Robert Donovan\'s Dec. 25, 1925 marriage certificate and June 6, 1906 birth record.',
      nextLookups: [
        'Check 1900–1920 NY/NJ/CT censuses under DeGraw / De Grow for Naomi (b. c. 1882) and John Q. Donovan'
      ],
      sources: [
        { label: 'FamilySearch — Naomi DeGraw & John Q. Donovan', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'frank-donovan-1884',
      name: 'Frank Donovan (1884)',
      dates: 'b. c. 1884',
      birthYear: 1884,
      birthPlace: 'Ireland / New York (Irish heritage)',
      branch: 'donovan',
      generation: 4,
      status: 'conflict',
      tagline: 'PDF chart candidate father #2 of Frank Donovan (1906) — unverified in open records & conflicts with FamilySearch\'s John Q. Donovan',
      summary: 'Listed on the uploaded family tree PDF as "Frank Donovan" (1884, Irish), husband of Lotti O\'Donnell and father of Frank Donovan (1906, NY). No open NYC marriage, birth, or 1900–1930 census record confirms this couple, and FamilySearch assigns the June 6, 1906 Frank R. Donovan to John Q. Donovan × Naomi DeGraw instead.',
      tidbits: [
        {
          title: 'Open Documentary Conflict',
          text: 'Either the PDF chart misattributed Frank Donovan (1906)\'s parents, or two different men named Frank Robert Donovan were born on the exact same date (June 6, 1906) in the NY/CT corridor—a conflict resolvable immediately by pulling the Dec. 25, 1925 marriage certificate.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster'],
      chartNotes: 'Flagged as CONFLICT against FamilySearch\'s John Q. Donovan × Naomi DeGraw. Search NYC vital archives under both "Frank" and "Francis" Donovan.',
      nextLookups: [
        'Check NYC DORIS Historical Vital Records for a 1900–1906 marriage between Frank/Francis Donovan and Charlotte/Lottie O\'Donnell',
        'Check Dec. 25, 1925 marriage certificate of Frank Robert Donovan & Muriel Ethel Fischer'
      ],
      sources: [
        { label: 'NYC DORIS Historical Vital Records Portal', url: 'https://a860-historicalvitalrecords.nyc.gov/' }
      ]
    },
    {
      id: 'lotti-odonnell',
      name: 'Lotti O\'Donnell',
      maidenName: 'O\'Donnell',
      nicknames: ['Lottie', 'Charlotte O\'Donnell'],
      dates: 'b. c. 1880',
      birthYear: 1880,
      birthPlace: 'New York',
      branch: 'donovan',
      generation: 4,
      status: 'conflict',
      tagline: 'PDF chart candidate mother #2 of Frank Donovan (1906) — unverified in open NYC records & undercut by 0% Donegal DNA',
      summary: 'Listed on the uploaded family tree PDF as "Lotti O\'Donnell" (New York, 1880, Irish), married to Frank Donovan (1884). No open NYC marriage or census record verifies her link to Frank Robert Donovan (b. June 6, 1906), and Samuel Lang\'s AncestryDNA shows 0% Donegal (O\'Donnell\'s home county) while showing 2% Netherlands (favoring Naomi DeGraw).',
      tidbits: [
        {
          title: 'Spelling & DNA Tension',
          text: '"Lotti" is likely a shortening/typo for Lottie or Charlotte. O\'Donnell is County Donegal\'s iconic royal sept (Tyrconnell), yet Samuel\'s AncestryDNA shows 0% Donegal and no Donegal journey—strengthening the case for FamilySearch\'s Naomi DeGraw.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Flagged as CONFLICT pending Frank Robert Donovan\'s 1906 birth certificate and Dec. 25, 1925 marriage certificate.',
      nextLookups: [
        'Search NYC DORIS marriages (1900–1906) and 1900–1920 NY Censuses for Charlotte/Lottie O\'Donnell (b. ~1880 NY) married to Frank/Francis Donovan'
      ],
      sources: [
        { label: 'NYC DORIS Historical Vital Records Portal', url: 'https://a860-historicalvitalrecords.nyc.gov/' }
      ]
    },
    {
      id: 'mathias-fischer',
      name: 'Mathias Fischer',
      dates: 'b. c. 1886',
      birthYear: 1886,
      birthPlace: 'Vienna, Austria-Hungary',
      branch: 'fischer',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Father of Muriel Ethel Fischer (b. May 9, 1909 NYC); chart typo "Mathais" fixed & NYC namesake 100% ruled out',
      summary: 'Confirmed via A History of Walpole, New Hampshire (1963) as Mathias Fischer, husband of Ella Haas and father of Muriel Ethel Fischer (born May 9, 1909, in New York City). The PDF chart places his birth in Vienna (~1886, Austrian)—strongly supported by Samuel Lang\'s 19% Austro-Hungarian DNA cluster after our 1910 Brooklyn Census check eliminated a NYC-born namesake.',
      tidbits: [
        {
          title: 'NYC Namesake 100% Ruled Out by 1910 Brooklyn Census',
          text: 'Mathias Joseph Fischer (b. Apr. 23, 1886 NYC – d. 1965, son of Mathias Fischer & Louisa Draeger; later married Laura Merwin in Orange, NJ in 1921) was enumerated SINGLE living with his parents and brothers in the April 1910 Brooklyn Census—11 months AFTER our Muriel Ethel Fischer was born (May 9, 1909)! That definitively eliminates the NYC namesake and keeps Vienna intact.',
          confidence: 'verified'
        },
        {
          title: 'Strong Fit for 19% Austro-Hungarian DNA Cluster',
          text: 'Samuel Lang\'s 15% Bavaria & Western Austria + 2% Western Czechia + 2% Western Carpathian Basin (19% total) is a textbook genetic signature of imperial Vienna, which drew families from Lower/Upper Austria, Bohemia (Western Czechia), and Hungary/Burgenland (Western Carpathian Basin).',
          confidence: 'strong-lead'
        },
        {
          title: 'Chart Typo Fixed: "Mathais" → "Mathias"',
          text: 'The uploaded PDF spells his given name "Mathais"; the 1963 Walpole, NH genealogy confirms the standard spelling Mathias Fischer.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-bavaria-austria', 'dna-central-east'],
      chartNotes: 'Typo on PDF chart: "Mathais" should be "Mathias". Vienna birthplace & 1886 DOB are not yet directly indexed on the open web but are strongly reinforced by DNA and elimination of the NYC namesake.',
      nextLookups: [
        'Pull Muriel Ethel Fischer\'s May 9, 1909 NYC birth certificate on NYC DORIS (a860-historicalvitalrecords.nyc.gov) — lists Mathias\'s exact age, birthplace, and NYC address',
        'Pull Mathias Fischer × Ella Haas NYC marriage certificate (1905–1909) on NYC DORIS',
        'Check 1910/1920 NY/NJ Census & SDNY/EDNY naturalization petitions for Mathias/Matthias Fischer (b. ~1886 Austria)'
      ],
      sources: [
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' },
        { label: 'FamilySearch — Elimination of NYC Mathias Joseph Fischer (1910 Census)', url: 'https://www.familysearch.org/' },
        { label: 'NYC DORIS Historical Vital Records Portal', url: 'https://a860-historicalvitalrecords.nyc.gov/' }
      ]
    },
    {
      id: 'ella-haas',
      name: 'Ella Haas',
      maidenName: 'Haas',
      nicknames: ['Ella Fischer'],
      dates: 'd. c. 1918–19? (Spanish Flu tradition)',
      birthPlace: 'Austria / Central Europe (unverified)',
      deathPlace: 'New York / New Jersey area (unverified)',
      branch: 'fischer',
      generation: 4,
      status: 'verified',
      tagline: 'Newly identified! Fills the PDF tree\'s unnamed "(Austrian?) Died during Spanish Flu" box',
      summary: 'Identified verbatim via A History of Walpole, New Hampshire (1963) as Ella Haas, wife of Mathias Fischer and mother of Muriel Ethel Fischer (born May 9, 1909, in New York City). Family tradition on the PDF chart records that Muriel\'s unnamed mother was possibly Austrian and died during the 1918–1919 Spanish Flu pandemic.',
      tidbits: [
        {
          title: 'Major Chart Mystery Solved: Her Name Was Ella Haas',
          text: 'The uploaded family tree PDF left her box blank with only "(Austrian?) Died during Spanish Flu". The 1963 Walpole, NH genealogy of her daughter Muriel\'s second husband restored her full maiden name: Ella Haas.',
          confidence: 'verified'
        },
        {
          title: 'Austrian / Bohemian-German Surname Fit',
          text: 'Haas is a classic surname across Austria, Vienna, Bohemia, and southern Germany—harmonizing seamlessly with Samuel Lang\'s 15% Bavaria & Western Austria + 2% Western Czechia + 2% Western Carpathian Basin DNA.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['dna-bavaria-austria', 'dna-central-east'],
      chartNotes: 'Name Ella Haas verified via 1963 printed genealogy; her Austrian birthplace and 1918–19 Spanish Flu cause of death remain to be confirmed via NYC/NJ death certificates.',
      nextLookups: [
        'Search NYC DORIS 1918–1919 death certificates (a860-historicalvitalrecords.nyc.gov) & NJ State Archives for Ella / Eleonora / Helen / Clara Fischer/Fisher (née Haas/Hass)',
        'Pull Muriel Ethel Fischer\'s May 9, 1909 NYC birth certificate for Ella Haas\'s exact age and birthplace'
      ],
      sources: [
        { label: 'A History of Walpole, New Hampshire, Vol. II (1963)', url: 'https://archive.org/' },
        { label: 'NYC DORIS Historical Vital Records Portal', url: 'https://a860-historicalvitalrecords.nyc.gov/' }
      ]
    },

    // =========================================================================
    // GENERATION 5 — J. CARL LANG, CAROLINE MUHLY LANG & CHRISTIAN MUHLY
    // =========================================================================
    {
      id: 'j-carl-lang',
      name: 'J. Carl Lang',
      nicknames: ['Charles Lang'],
      dates: 'c. 1830 – c. 1880',
      birthYear: 1830,
      deathYear: 1880,
      birthPlace: 'Hesse-Darmstadt, Germany (strong lead)',
      deathPlace: 'Baltimore, Maryland',
      branch: 'lang',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Son-in-law of Eberhard Muhly; prime 1870 Baltimore 17th Ward census match born in Hesse-Darmstadt (HDAR)',
      summary: 'German-born husband of Caroline Muhly and father of C.C. Lang founder Charles Conrad Lang. In the 1870 Baltimore Ward 17 Census, father-in-law "Everhart Muhley" (Eberhard Muhly) lives inside the household of "Charles Lang" (German Carl = English Charles). Official Maryland State Archives 1870 index points straight to Hesse-Darmstadt (HDAR).',
      tidbits: [
        {
          title: 'Prime 1870 Baltimore Ward 17 Census Match: Hesse-Darmstadt (HDAR)',
          text: 'The official Maryland State Archives 1870 Census Index (MSA S 453-1-59141) records LANG, CHARLES, age 40 (b. c. 1830), birthplace HDAR (Hesse-Darmstadt), in Baltimore\'s 17th Ward (South Baltimore / Federal Hill—the exact Muhly & Martini Lutheran neighborhood, Film M 7244-1, p. 514). Directly matches Samuel\'s Hesse DNA Journey!',
          confidence: 'strong-lead'
        },
        {
          title: 'Living With Father-in-Law Eberhard Muhly in 1870',
          text: 'FamilySearch indexes "Everhart Muhley" (b. 1801) enumerated inside Charles Lang\'s 1870 Baltimore household, anchoring the Lang–Muhly marriage in primary federal records.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      chartNotes: 'One-click confirmation needed: inspect login-gated NARA/FamilySearch image for 1870 Baltimore Ward 17, Film M 7244-1, p. 514 to verify Caroline, Conrad, and Everhart Muhley directly under LANG, CHARLES (age 40, HDAR).',
      nextLookups: [
        'Inspect 1870 Baltimore Ward 17 Census image (Film M 7244-1, p. 514) for Charles Lang (age 40, HDAR)',
        'Check Baltimore Martini Lutheran burial/death records c. 1875–1882 for J. Carl / Charles Lang'
      ],
      sources: [
        { label: 'Maryland State Archives — 1870 Baltimore Census Index (MSA S 453)', url: 'https://msa.maryland.gov/msa/speccol/sc5800/sc5881/000001/html/s453.html' },
        { label: 'FamilySearch — 1870 Baltimore Census (Charles Lang & Everhart Muhley)', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'caroline-muhly-lang',
      name: 'Caroline Muhly Lang',
      maidenName: 'Muhly',
      dates: 'c. 1830 – aft. 1892',
      birthYear: 1830,
      birthPlace: 'Elberfeld (Wuppertal), Rhineland, Prussia',
      deathPlace: 'Baltimore, Maryland',
      branch: 'muhly',
      generation: 5,
      status: 'verified',
      tagline: 'Sparked Baltimore\'s Augsburg Lutheran Home on her Jan. 28, 1892 birthday with a $3.00 "Augsburg Acorn" collection',
      summary: 'Born around 1830 in or near Elberfeld (modern Wuppertal, Prussia), biological daughter of Eberhard Muhly and his first wife Johanna Carolina Klotz (d. 1839), and raised in Baltimore by stepmother Louisa Eitel. Married J. Carl ("Charles") Lang and became the mother of C.C. Lang & Son founder Charles Conrad Lang. A pillar of Martini German Evangelical Lutheran Church, she sparked the founding of the Augsburg Home in 1892.',
      tidbits: [
        {
          title: 'The $3.00 "Augsburg Acorn" (Jan. 28, 1892)',
          text: 'On her birthday, January 28, 1892, after hearing of two homeless orphans, Caroline Lang gathered Martini Lutheran friends and took up a $3.00 collection—dubbed the "Augsburg Acorn"—launching the Ladies Society (May 1892) and Baltimore\'s historic Augsburg Lutheran Home (746 W. Lexington St. in 1893; Campfield Rd. in 1921).',
          confidence: 'verified'
        },
        {
          title: 'Solved: "C. Lang\'s Wife" vs. "C.C. Lang\'s Wife"',
          text: 'German Marylanders quotes earlier sources calling her "C Lang\'s wife, Caroline", which later retellings erroneously turned into "wife of C.C. Lang" (or even "Charles Gottlieb Lang"). Impossible in Jan. 1892: Charles Gottlieb was 23 months old and Charles Conrad was married to Elizabeth Kratz! "C. Lang" was her late husband Carl/Charles Lang—making her C.C. Lang\'s MOTHER.',
          confidence: 'strong-lead'
        },
        {
          title: 'Distinct From Half-Sister Louiza Caroline Muhly (1845)',
          text: 'Eberhard Muhly\'s second wife Louisa Eitel later bore a younger daughter Louiza Caroline Muhly (Sept. 4, 1845 – 1926); Caroline Muhly Lang (~1830) was the elder half-sister born from Eberhard\'s first Elberfeld marriage to Johanna Carolina Klotz.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      sources: [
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
          title: 'Homeopathic Physician & Martini Lutheran Founder',
          text: 'After handing the bakery to son Christian post-war, Eberhard practiced homeopathic medicine on Light Street until his death in 1885. Elected 1st president of Martini German Evangelical Lutheran Church (org. May 1867), where descendants donated a "Christ Healing the Sick" stained-glass window and hung his portrait. Buried in Martini Lutheran\'s St. Paul\'s Cemetery inside Druid Hill Park (some FamilySearch indexes misattribute this to Kingsville, MD).',
          confidence: 'verified'
        },
        {
          title: 'Wild True-Crime Footnote: "The Keepers" (1969)',
          text: 'Muhly\'s later operated a branch at Edmondson Village (and a Hecht Co. counter). On November 7, 1969—the night Sister Cathy Cesnik disappeared—Baltimore police found a box of buns from Edmondson Village\'s Muhly\'s Bakery inside her abandoned car.',
          confidence: 'verified'
        },
        {
          title: 'Birth & Immigration Dates Corrected',
          text: 'German Marylanders erroneously prints "June 8, 1804 / immigrated ~1852." Primary CompGen OFB Rabenau (113 Muhly entries in Allendorf an der Lumda) and FamilySearch records confirm June 8, 1801, and Baltimore residence by March 1840 (marriage to Louisa Eitel & 1841–1858 Baltimore-born children).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-hesse', 'dna-nw-germany'],
      sources: [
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
  ]);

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
    { from: 'frank-robert-donovan', to: 'gwendolyn-joan-orner', type: 'candidate-spouse', label: 'Remarriage ~1946 (strong lead)' },
    { from: 'muriel-fischer', to: 'don-richard-dayhoff', type: 'spouse', label: 'Remarriage July 26, 1951' },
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

    // Gen 4 -> Gen 3 (Koenig)
    { from: 'frederick-koenig', to: 'genevieve-koenig-sr', type: 'spouse' },
    { from: 'frederick-koenig', to: 'genevieve-koenig', type: 'parent' },
    { from: 'genevieve-koenig-sr', to: 'genevieve-koenig', type: 'parent' },

    // Gen 4 -> Gen 3 (Donovan — Dual Candidate Parent Pairs)
    { from: 'john-q-donovan', to: 'naomi-degraw', type: 'candidate-spouse', label: 'FamilySearch + DNA-backed pair' },
    { from: 'john-q-donovan', to: 'frank-robert-donovan', type: 'candidate-parent', label: 'Strong lead (FamilySearch + DNA)' },
    { from: 'naomi-degraw', to: 'frank-robert-donovan', type: 'candidate-parent', label: 'Strong lead (DeGraw → 2% Netherlands)' },
    { from: 'frank-donovan-1884', to: 'lotti-odonnell', type: 'candidate-spouse', label: 'PDF chart pair (unverified)' },
    { from: 'frank-donovan-1884', to: 'frank-robert-donovan', type: 'candidate-parent', label: 'PDF chart conflict (unverified)' },
    { from: 'lotti-odonnell', to: 'frank-robert-donovan', type: 'candidate-parent', label: 'PDF chart conflict (0% Donegal)' },

    // Gen 4 -> Gen 3 (Fischer & Haas)
    { from: 'mathias-fischer', to: 'ella-haas', type: 'spouse' },
    { from: 'mathias-fischer', to: 'muriel-fischer', type: 'parent' },
    { from: 'ella-haas', to: 'muriel-fischer', type: 'parent' },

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
      title: 'Muriel Ethel Fischer Born in New York City',
      text: 'Born May 9, 1909, in NYC to Vienna-born Mathias Fischer and Ella Haas (newly identified in 1963 Walpole, NH genealogy; family tradition recalls Ella dying in the 1918–19 Spanish Flu).',
      branch: 'fischer',
      personIds: ['muriel-fischer', 'mathias-fischer', 'ella-haas']
    },
    {
      year: '1925',
      sortYear: 1925,
      title: 'Christmas Day Wedding: Frank Robert Donovan & Muriel Fischer',
      text: 'Frank Robert Donovan (b. June 6, 1906) marries Muriel Ethel Fischer on December 25, 1925; their children include Robert (1928), Muriel (1929), and Mara Donovan (Sept. 23, 1932).',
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
      text: 'In December 1945, Charles Gottlieb Lang buys champion Guernsey bull Curtiss Franchester Levity Ace for a world-record $37,000 for his Glen Arm farm (MHT BA-1920, 5606 Glen Arm Rd).',
      branch: 'lang',
      personIds: ['charles-g-lang', 'genevieve-koenig']
    },
    {
      year: '1946',
      sortYear: 1946,
      title: 'Charles G. Lang Acquires Thomas Eakins\'s "Baby at Play"',
      text: 'Charles Gottlieb Lang buys Thomas Eakins\'s painting Baby at Play from M. Knoedler & Co. in April 1946 (consigned back 1950; now in the National Gallery of Art). The same year, author Frank R. Donovan marries Radio City Rockette Gwendolyn Joan Orner.',
      branch: 'lang',
      personIds: ['charles-g-lang', 'frank-robert-donovan', 'gwendolyn-joan-orner']
    },
    {
      year: '1954',
      sortYear: 1954,
      title: 'NLRB v. C.C. Lang & Son Reaches the Sixth Circuit',
      text: 'The U.S. Sixth Circuit enforces 102 N.L.R.B. 1667 in NLRB v. C.C. Lang & Son, Inc. (212 F.2d 436), establishing a frequently cited federal labor-law precedent on collective-bargaining impasse.',
      branch: 'lang',
      personIds: ['charles-g-lang']
    },
    {
      year: '1956',
      sortYear: 1956,
      title: 'Robert A. Lang Launches "Real Kool"; Charles G. Lang Passes',
      text: 'In May 1956, Advertising Age highlights VP Robert A. Lang\'s push-button aerosol soda Real Kool (7 flavors, 39¢/18 glasses, $500k–$2M campaign). Just three months later, president Charles Gottlieb Lang dies August 27, 1956, at age 66.',
      branch: 'lang',
      personIds: ['robert-a-lang', 'charles-g-lang']
    },
    {
      year: '1961–65',
      sortYear: 1965,
      title: 'Muriel E. Dayhoff\'s Walpole, NH Estate & 1964–1965 Passing',
      text: 'Primary Cheshire County deeds trace Muriel E. Dayhoff from Saxtons River, VT to Sparhawk Hill Farm (Sept. 7, 1961) and Ramsay Hill Road (May 1, 1964) in Walpole, NH before her passing between May 1964 and Oct. 1965 (age 54–56). Son Robert F. Donovan (then in Baltimore, MD, later Big Sky, MT) administered her estate alongside co-heir sisters Mara Dudrow (Baltimore, MD) and Muriel D. Nicholas (Ridgefield, CT).',
      branch: 'fischer',
      personIds: ['muriel-fischer', 'robert-donovan-1928', 'mara-donovan', 'muriel-donovan-1929']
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
