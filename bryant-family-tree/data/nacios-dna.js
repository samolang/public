(function (global) {
  'use strict';

  const D = global.FAMILY_DATA;
  if (!D) {
    throw new Error('FAMILY_DATA must be initialized by data/schema.js before data/nacios-dna.js');
  }

  // =========================================================================
  // 1. NACIOS & WORMELLE / PHILLIPS / DALTON / PRATT PEOPLE (45 people)
  // =========================================================================
  D.addPeople([
    // --- Gen -1 (Living minors: minimal & respectful) ---
    {
      id: 'ceres-nacios',
      name: 'Ceres Nacios',
      dates: 'b. 2013',
      birthYear: 2013,
      birthPlace: 'Baltimore, MD',
      branch: 'core',
      generation: -1,
      status: 'verified',
      tagline: 'Next generation uniting Lang–Moag and Nacios–Wormelle lines',
      summary: 'Child of Meaghy Lang and James Nacios, connecting Samuel Lang’s Baltimore/Chicago lineages with New England Wormelle–Phillips–Pratt and Scranton Nacios–Sakosky roots.',
      tidbits: []
    },
    {
      id: 'odin-nacios',
      name: 'Odin Nacios',
      dates: 'b. 2014',
      birthYear: 2014,
      birthPlace: 'Baltimore, MD',
      branch: 'core',
      generation: -1,
      status: 'verified',
      tagline: 'Next generation uniting Lang–Moag and Nacios–Wormelle lines',
      summary: 'Child of Meaghy Lang and James Nacios, connecting Samuel Lang’s Baltimore/Chicago lineages with New England Wormelle–Phillips–Pratt and Scranton Nacios–Sakosky roots.',
      tidbits: []
    },
    {
      id: 'nova-nacios',
      name: 'Nova Nacios',
      dates: 'b. 2017',
      birthYear: 2017,
      birthPlace: 'Baltimore, MD',
      branch: 'core',
      generation: -1,
      status: 'verified',
      tagline: 'Next generation uniting Lang–Moag and Nacios–Wormelle lines',
      summary: 'Child of Meaghy Lang and James Nacios, connecting Samuel Lang’s Baltimore/Chicago lineages with New England Wormelle–Phillips–Pratt and Scranton Nacios–Sakosky roots.',
      tidbits: []
    },

    // --- Gen 0 ---
    {
      id: 'james-nacios',
      name: 'James Nacios',
      nicknames: ['Jim'],
      dates: 'b. Sept. 11, 1984',
      birthYear: 1984,
      birthPlace: 'Bryn Mawr, PA',
      branch: 'nacios',
      generation: 0,
      status: 'verified',
      tagline: 'Husband of Meaghy Lang; bridges Scranton Polish/Slovak & New England roots',
      summary: 'Born September 11, 1984 in Bryn Mawr, Pennsylvania, son of Edward P. Nacios and Gail Wormelle. Married Meaghy Lang; listed alongside Meaghy in Michael Allen Lang’s 2021 obituary. Father of Ceres, Odin, and Nova Nacios.',
      tidbits: [
        {
          title: 'Two Distinct American Tapestries',
          text: 'James’s maternal tree is deeply anchored in industrial New England (Brockton/Stoughton/Cape Cod manufacturers, Civil War veterans, and 1623 Plymouth Colony roots), while his paternal tree descends from Scranton/Throop anthracite-region Polish and Austro-Hungarian/Slovak immigrants.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Michael Allen Lang Obituary (Evans Funeral Chapel, 2021)', url: 'https://www.evansfuneralchapel.com/' }
      ]
    },

    // --- Gen 1 ---
    {
      id: 'gail-wormelle',
      name: 'Gail Wormelle',
      maidenName: 'Wormelle',
      dates: 'b. Nov. 25, 1952',
      birthYear: 1952,
      birthPlace: 'Massachusetts',
      branch: 'wormelle',
      generation: 1,
      status: 'verified',
      tagline: 'Cape Cod Wormelle–Phillips daughter; resides in Chapel Hill, NC',
      summary: 'Daughter of Frederick Walter Wormelle Jr. and Beatrice Hall "Bea" Phillips; sister of Fred Phillips "Phil" Wormelle (1943–2010), James Lawley Wormelle, and Jeanne Sewall. Married Edward P. Nacios; resided in Chapel Hill, North Carolina.',
      tidbits: [
        {
          title: 'Family Lineage Bridge',
          text: 'Her brother Phil’s March 2010 Falmouth obituary names "Gail (and husband Ed) Nacios of Chapel Hill, North Carolina" and brother James Lawley Wormelle — preserving great-grandmother Elizabeth Lawley’s Nova Scotia maiden surname.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Fred Phillips Wormelle Obituary (Chapman Funeral, Mar. 2010)', url: 'https://www.chapmanfuneral.com/' },
        { label: 'Hall Families of New England (johnlisle.com)', url: 'https://www.johnlisle.com/' }
      ]
    },
    {
      id: 'edward-nacios',
      name: 'Edward P. Nacios',
      nicknames: ['Ed'],
      dates: 'b. Sept. 12, 1948',
      birthYear: 1948,
      birthPlace: 'Scranton, PA',
      branch: 'nacios',
      generation: 1,
      status: 'verified',
      tagline: 'Scranton-born son of William A. & Jule Nacios; resides in Chapel Hill, NC',
      summary: 'Edward Paul Nacios, born September 12, 1948 in Scranton, Pennsylvania, son of William A. Nacios and Julia "Jule L." (Sakosky) Nacios; brother of William P. Nacios. Married Gail Wormelle and resided in Chapel Hill, North Carolina.',
      tidbits: [
        {
          title: 'Scranton & Chapel Hill Links Verified',
          text: 'Independently confirmed in both his mother Jule L. Nacios’s March 2008 Scranton Times obituary ("Edward P. Nacios of Chapel Hill, N.C.") and his brother-in-law Phil Wormelle’s March 2010 Falmouth obituary.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Jule L. Nacios Obituary (Scranton Times / Legacy.com, Mar. 2008)', url: 'https://www.legacy.com/' },
        { label: 'Fred Phillips Wormelle Obituary (Chapman Funeral, Mar. 2010)', url: 'https://www.chapmanfuneral.com/' }
      ]
    },

    // --- Gen 2 (Pink: Wormelle & Phillips) ---
    {
      id: 'frederick-wormelle-jr',
      name: 'Frederick Walter Wormelle Jr.',
      dates: 'Apr. 16, 1916 – Dec. 20, 1999',
      birthYear: 1916,
      deathYear: 1999,
      birthPlace: 'Brockton, MA',
      deathPlace: 'Falmouth, MA',
      branch: 'wormelle',
      generation: 2,
      status: 'verified',
      tagline: 'Cape Cod marine & restaurant entrepreneur; can-opener inventor',
      summary: 'Born April 16, 1916 in Brockton, Plymouth County, Massachusetts (Brockton HS Class of 1934); died December 20, 1999 in Falmouth, Cape Cod. Moved to Falmouth with wife Beatrice Phillips around 1939, operating Falmouth Marine Railways and building The Flying Bridge Restaurant in 1958.',
      tidbits: [
        {
          title: 'Built Cape Cod’s Iconic Flying Bridge Restaurant (1958)',
          text: 'The Wormelle family built The Flying Bridge Restaurant on Falmouth Harbor in 1958 and operated Falmouth Marine Railways — turning Falmouth Harbor hospitality and marine services into a decades-long family enterprise.',
          confidence: 'verified'
        },
        {
          title: 'Patent Holder',
          text: 'Named inventor on U.S. patent filings for mechanical container/can-opener tooling in mid-20th-century Massachusetts.',
          confidence: 'verified'
        },
        {
          title: 'Middle Name Carries English Grandfather',
          text: 'His middle name "Walter" honors his maternal grandfather, English-born Brockton hatter Walter Dalton.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Hall Families of New England (johnlisle.com)', url: 'https://www.johnlisle.com/' },
        { label: 'Brockton High School Class of 1934', url: 'https://www.brocktonhighschool.net/' },
        { label: 'Fred Phillips Wormelle Obituary (Chapman Funeral, 2010)', url: 'https://www.chapmanfuneral.com/' },
        { label: 'Google Patents (Frederick W. Wormelle Jr.)', url: 'https://patents.google.com/' }
      ]
    },
    {
      id: 'beatrice-phillips',
      name: 'Beatrice Hall Phillips',
      maidenName: 'Phillips',
      nicknames: ['Bea'],
      dates: 'Jan. 8, 1916 – June 14, 1998',
      birthYear: 1916,
      deathYear: 1998,
      birthPlace: 'Stoughton, MA',
      deathPlace: 'Falmouth, MA',
      branch: 'wormelle',
      generation: 2,
      status: 'verified',
      tagline: 'Daughter of golf-spike industrialist Fred C. Phillips; Falmouth matriarch',
      summary: 'Born January 8, 1916 in Stoughton, Norfolk County, Massachusetts, daughter of Frederick Camille "Fred" Phillips and Ethel Alice Pratt. Married Frederick Walter Wormelle Jr. around 1939 in Wareham, Massachusetts, raising four children on Cape Cod before passing away June 14, 1998 in Falmouth.',
      tidbits: [
        {
          title: 'Middle Name Preserves Hall Lineage',
          text: 'Beatrice’s middle name "Hall" honors her paternal grandmother Viola Hall, linking the family into John Lisle’s Hall Families of New England database.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Hall Families of New England (johnlisle.com)', url: 'https://www.johnlisle.com/' },
        { label: 'Fred Phillips Wormelle Obituary (Chapman Funeral, 2010)', url: 'https://www.chapmanfuneral.com/' }
      ]
    },

    // --- Gen 2 (Green: Nacios & Sakosky) ---
    {
      id: 'william-nacios-jr',
      name: 'William A. Nacios',
      dates: 'c. 1912 – Dec. 26, 1993',
      birthYear: 1912,
      deathYear: 1993,
      birthPlace: 'Scranton, PA',
      deathPlace: 'Pennsylvania',
      branch: 'nacios',
      generation: 2,
      status: 'strong-lead',
      tagline: 'Scranton Watson St. patriarch; father of William P. & Edward P. Nacios',
      summary: 'Lived with wife Julia "Jule L." (Sakosky) Nacios on Watson Street in Scranton, Pennsylvania (St. Ann’s Basilica Parish), raising sons William P. and Edward P. Nacios. Died December 26, 1993.',
      tidbits: [
        {
          title: 'Chart DOB Red Flag (07/11/1912 vs. 07/11/1911)',
          text: 'The chart lists his birth as 07/11/1912, which is consistent with wife Jule (b. 1912). Notably, Lackawanna County Marriage License Index Vol. 103 p. 311 (1911) lists Wincenty Nacios remarrying after his previous marriage ended by death on 07/11/1911 — an eerie exact-day coincidence worth checking on William A.’s 1993 PA death certificate.',
          confidence: 'open-gap'
        }
      ],
      chartNotes: 'Existence, death date (Dec. 26, 1993), spouse Jule, and sons verified via Jule’s 2008 obituary. Exact 07/11/1912 birth date is unverified in open SSDI snippets.',
      nextLookups: [
        'Pull William A. Nacios’s Dec. 26, 1993 PA death certificate & Social Security SS-5 application (lists parents’ full names and mother’s maiden name).',
        'Check 1920 and 1930 U.S. Census for Scranton / Throop using wildcard Nac*.'
      ],
      sources: [
        { label: 'Jule L. Nacios Obituary (Scranton Times / Legacy.com, Mar. 2008)', url: 'https://www.legacy.com/' },
        { label: 'Lackawanna County Marriage Index Vol. 103 (PAGenWeb)', url: 'https://www.lackawannapagenweb.com/' }
      ]
    },
    {
      id: 'julia-sakosky',
      name: 'Julia "Jule L." Sakosky',
      maidenName: 'Sakosky',
      nicknames: ['Jule', 'Julianne'],
      dates: '1912 – Mar. 16, 2008',
      birthYear: 1912,
      deathYear: 2008,
      birthPlace: 'Scranton / Throop, PA',
      deathPlace: 'Philadelphia, PA',
      branch: 'nacios',
      generation: 2,
      status: 'verified',
      tagline: 'PA Commonwealth bookkeeper; chart misspelled maiden name as "Sukovsky"',
      summary: 'Daughter of Michael Sakosky (1872–1926) and Theresa Pendel (1883–1955), one of eight children raised in Throop/Scranton, PA. Educated at St. Anthony’s School in Throop, member of St. Ann’s Basilica Parish on Watson Street in Scranton, and bookkeeper for the Commonwealth of Pennsylvania before retiring. Died March 16, 2008 at Sacred Heart Manor in Philadelphia at age 95; interred at St. John the Baptist Cemetery in Throop.',
      tidbits: [
        {
          title: 'Two Chart Errors Fixed (Maiden Name & Likely Copied Birthday)',
          text: 'FamilySearch confirms her family surname was Sakosky (not "Sukovsky"). Her death at age 95 on March 16, 2008 mathematically proves a 1912 birth year — however, her mother Theresa Pendel’s verified birthday is June 23, 1883, suggesting the chart’s 06/23/1912 may have copied 06/23 from mother to daughter.',
          confidence: 'verified'
        },
        {
          title: 'Sister Link Independently Confirmed',
          text: 'FamilySearch lists sister Mary Gloria Sakosky (1914–2007), independently confirmed by Mary Visotski’s April 3, 2007 obituary (age 92, buried St. Anthony Cemetery, Dickson City), which names surviving sister "Jule Nacios."',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Chart misspelled maiden name as "Julianne Sukovsky" (verified as Julia Sakosky / Jule L. Nacios). Flag 06/23 birthday for check against mother Theresa Pendel’s June 23, 1883 DOB.',
      nextLookups: [
        'Check Jule L. Nacios’s 2008 SSDI entry or 1912 PA birth certificate to verify whether she truly shared her mother’s June 23 birthday.'
      ],
      sources: [
        { label: 'Jule L. Nacios Obituary (Scranton Times / Legacy.com, Mar. 2008)', url: 'https://www.legacy.com/' },
        { label: 'Sakosky–Pendel Family Group (FamilySearch)', url: 'https://www.familysearch.org/' },
        { label: 'Mary Visotski Obituary (PennLive, Apr. 2007)', url: 'https://www.pennlive.com/' }
      ]
    },
    {
      id: 'mary-visotski',
      name: 'Mary Gloria Sakosky',
      maidenName: 'Sakosky',
      nicknames: ['Mary Visotski'],
      dates: '1914 – Apr. 3, 2007',
      birthYear: 1914,
      deathYear: 2007,
      birthPlace: 'Throop, PA',
      deathPlace: 'Pennsylvania',
      branch: 'nacios',
      generation: 2,
      status: 'verified',
      tagline: 'Sister of Jule Nacios; obituary bridge confirming the Sakosky family',
      summary: 'Daughter of Michael Sakosky and Theresa Pendel, born c. 1914 in Throop, Lackawanna County, Pennsylvania. Married Edward Visotski and resided in Dickson City and Throop before passing away April 3, 2007 at age 92; buried at St. Anthony Cemetery in Dickson City.',
      tidbits: [
        {
          title: 'Key Genealogical Rosetta Stone',
          text: 'Her April 2007 obituary explicitly names surviving sister "Jule Nacios" and daughter Theresa Zack (named for mother Theresa Pendel), locking together Jule L. Nacios and FamilySearch’s Michael Sakosky × Theresa Pendel household.',
          confidence: 'verified'
        },
        {
          title: 'Conflation Guard',
          text: 'Distinct from an unrelated Mary (Krulewicz) Visotski (1921–2022, wife of Gustav Visotski) who also had Lackawanna County Polish roots.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Mary Visotski Obituary (PennLive, Apr. 2007)', url: 'https://www.pennlive.com/' },
        { label: 'Sakosky–Pendel Family Group (FamilySearch)', url: 'https://www.familysearch.org/' }
      ]
    },

    // --- Gen 3 (Pink: Wormelle, Dalton, Phillips, Pratt) ---
    {
      id: 'frederick-wormelle-sr',
      name: 'Frederick W. Wormelle Sr.',
      nicknames: ['Charles Frederick William Wormell'],
      dates: 'b. Jan. 7, 1881',
      birthYear: 1881,
      birthPlace: 'East Boston, MA',
      branch: 'wormelle',
      generation: 3,
      status: 'verified',
      tagline: 'Born Charles Frederick William Wormell in East Boston; moved to Brockton',
      summary: 'Born January 7, 1881 in East Boston (Suffolk County), Massachusetts, recorded at birth as Charles Frederick William Wormell — youngest son of Prussian-born mariner William Charles Wormell and Nova Scotia-born Elizabeth Rachel Lawley. Settled in Brockton, where he went by Frederick W. Wormelle Sr.',
      tidbits: [
        {
          title: 'Surname Evolution',
          text: 'His parents’ 1867–1881 Boston records use "Wormell" (and variants Womell/Wornell), while the Brockton and Falmouth branch standardized on "Wormelle."',
          confidence: 'verified'
        },
        {
          title: 'Lawley Link Carried Two Generations Down',
          text: 'His grandson James Lawley Wormelle (brother of Gail Wormelle Nacios) carries the maiden surname of Frederick Sr.’s mother, Elizabeth Rachel Lawley.',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Chart entry (East Boston, MA, 1881) verified as Jan. 7, 1881 birth of Charles Frederick William Wormell.',
      nextLookups: [
        'Pull Massachusetts vital marriage return (Brockton / Plymouth County, c. 1905–1915) linking Frederick W. Wormelle Sr. and Edith Emily Dalton.'
      ],
      sources: [
        { label: 'Elizabeth Rachel Lawley & Family Profile (WikiTree)', url: 'https://www.wikitree.com/' },
        { label: 'Brockton High School 1934 (Frederick W. Wormelle Jr.)', url: 'https://www.brocktonhighschool.net/' }
      ]
    },
    {
      id: 'edith-dalton',
      name: 'Edith Emily Dalton',
      maidenName: 'Dalton',
      dates: 'b. May 10, 1884',
      birthYear: 1884,
      birthPlace: 'Leicester, Leicestershire, England',
      branch: 'wormelle',
      generation: 3,
      status: 'conflict',
      tagline: 'Emigrated from Leicester to Brockton, MA at 9 months old (chart says 1883)',
      summary: 'First-born child of Walter Dalton (hatter from Newark-on-Trent) and Emma Bradbury (from Bedworth, Warwickshire). Born May 10, 1884 in Leicester, England according to the Dalton Genealogical Society, emigrating to Brockton, Massachusetts with her parents when roughly nine months old.',
      tidbits: [
        {
          title: 'One-Year Chart Discrepancy (1883 vs. May 10, 1884)',
          text: 'The family tree chart lists Edith Dalton’s birth year as 1883, whereas the Dalton Genealogical Society ("Daltons in History") gives May 10, 1884 in Leicester, with emigration at 9 months old (~Feb. 1885).',
          confidence: 'conflict'
        }
      ],
      chartNotes: 'Chart says "1883" — Dalton Genealogical Society records May 10, 1884 in Leicester, England (1-year discrepancy).',
      nextLookups: [
        'Verify Edith Emily Dalton’s birth quarter in England & Wales GRO Birth Index (Leicester district, Q2 1884 vs. 1883).'
      ],
      sources: [
        { label: 'Daltons in History (Dalton Genealogical Society)', url: 'https://www.daltongenealogicalsociety.org/' },
        { label: 'Dalton Data Bank (Brockton, MA)', url: 'https://www.daltondatabank.org/' }
      ]
    },
    {
      id: 'frederick-phillips',
      name: 'Frederick Camille "Fred" Phillips',
      nicknames: ['Fred'],
      dates: 'July 16, 1884 – May 7, 1963',
      birthYear: 1884,
      deathYear: 1963,
      birthPlace: 'North Wilbraham, MA',
      deathPlace: 'Fort Lauderdale, FL',
      branch: 'wormelle',
      generation: 3,
      status: 'verified',
      tagline: 'Founder of F.C. Phillips, Inc. (1911–2020) — "The Spike of Champions" golf spikes',
      summary: 'Born July 16, 1884 in North Wilbraham, Massachusetts, son of barber Moses Phillips and Viola Hall. Orphaned young (losing his father at ~3 and mother at ~15), he rose to become a prominent Stoughton industrialist. Founded F.C. Phillips, Inc. on December 16, 1911; married Ethel Alice Pratt on July 18, 1914; died May 7, 1963 in Fort Lauderdale, Florida.',
      tidbits: [
        {
          title: '"The Spike of Champions" — A 108-Year Manufacturing Empire',
          text: 'F.C. Phillips, Inc. on Washington Street in Stoughton produced precision screw-machine parts (including Ford Model A components) and became world-famous for removable steel golf shoe spikes with proprietary cam-lock wrenches. The company operated for over a century before closing in early 2020.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Fred C. Phillips Biography (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' },
        { label: 'Hall Families of New England (johnlisle.com)', url: 'https://www.johnlisle.com/' },
        { label: 'F.C. Phillips Closing History (Today’s Machining World, 2020)', url: 'https://www.todaysmachiningworld.com/' }
      ]
    },
    {
      id: 'ethel-pratt',
      name: 'Ethel Alice Pratt',
      maidenName: 'Pratt',
      dates: 'July 19, 1883 – Dec. 14, 1966',
      birthYear: 1883,
      deathYear: 1966,
      birthPlace: 'Stoughton, MA',
      deathPlace: 'Fort Lauderdale, FL',
      branch: 'wormelle',
      generation: 3,
      status: 'verified',
      tagline: 'One of 12 surviving Pratt children featured in a 1903 Boston Globe profile',
      summary: 'Born July 19, 1883 in Stoughton, Norfolk County, Massachusetts, seventh of twelve surviving children of Civil War veteran and Stoughton Selectmen Chair George William Pratt and Clara Isabelle "Carrie" Pierce. Married Stoughton manufacturer Fred C. Phillips on July 18, 1914; died December 14, 1966 in Fort Lauderdale, Florida.',
      tidbits: [
        {
          title: 'Featured in the March 1903 Boston Globe',
          text: 'Because all twelve children of George and Carrie Pratt survived to adulthood in Stoughton — an extraordinary rarity in the late 19th century — The Boston Globe profiled the family in March 1903.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'George W. Pratt Family Feature (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' },
        { label: 'Hall Families of New England (johnlisle.com)', url: 'https://www.johnlisle.com/' }
      ]
    },

    // --- Gen 3 (Green: Nacios, Domislawska, Sakosky, Pendel) ---
    {
      id: 'william-nacios-sr',
      name: 'William Nacios',
      dates: 'b. c. Dec. 20, 1878',
      birthYear: 1878,
      birthPlace: 'Poland (partitioned)',
      branch: 'nacios',
      generation: 3,
      status: 'open-gap',
      tagline: 'Polish-born Scranton ancestor; check Wincenty Nacios 1911 Lackawanna marriage',
      summary: 'Listed on the family chart as born December 20, 1878 in Poland, father of William A. Nacios (Jr.) of Scranton, PA. Open-web census and draft records have not yet yielded a direct match under "William Nacios," likely due to Polish given-name anglicization (e.g., Wincenty/Władysław) or phonetic transcription.',
      tidbits: [
        {
          title: 'Lackawanna County Wincenty Nacios Lead (1911)',
          text: 'Lackawanna County Marriage License Index Vol. 103, p. 311 (Lic. #2330, 1911) records "Wincenty Nacios" (Polish Wincenty often anglicized as William or Vincent) marrying Mary Anna Nertupska after his previous marriage ended by death on July 11, 1911 — an intriguing lead requiring primary inspection.',
          confidence: 'open-gap'
        }
      ],
      chartNotes: 'Unverifiable in open records under exact spelling/date (12/20/1878). Note Poland was partitioned (Russian/Austrian/Prussian) in 1878.',
      nextLookups: [
        'Inspect Lackawanna County Marriage License #2330 (Vol. 103, p. 311, 1911) for Wincenty Nacios’s age, birthplace, and parents.',
        'Search 1910–1930 Lackawanna County censuses and WWI draft cards for Wincenty / Wladyslaw / William Nac*.'
      ],
      sources: [
        { label: 'Lackawanna County Marriage License Index Vol. 103 (PAGenWeb)', url: 'https://www.lackawannapagenweb.com/' }
      ]
    },
    {
      id: 'mary-domislawska',
      name: 'Mary Domislawska',
      maidenName: 'Domisławska',
      dates: 'b. c. 1877',
      birthYear: 1877,
      birthPlace: 'Poland (partitioned)',
      branch: 'nacios',
      generation: 3,
      status: 'open-gap',
      tagline: 'Polish-born Scranton ancestor; check Mariana Nacios at St. Anthony’s Cemetery',
      summary: 'Listed on the family chart as born 1877 in Poland (authentic Polish feminine surname Domisławska, masculine Domisławski), mother of William A. Nacios (Jr.). No open-web record currently confirms the marriage directly under "Domislawska."',
      tidbits: [
        {
          title: 'St. Anthony’s Cemetery Lead ("Mariana Nacios")',
          text: 'St. Anthony’s Cemetery records in Lackawanna County (historic Polish parish in Throop/Dickson City) list a burial for "Mariana Nacios" (Polish Marianna = Mary), pointing directly to this immigrant generation.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Unverifiable in open records under "Domislawska"; check whether Mary Anna Nertupska (1911 Lackawanna license) reflects a prior married name or a collateral Nacios line.',
      nextLookups: [
        'Check St. Anthony’s Cemetery (Throop/Dickson City) burial register for Mariana Nacios’s exact birth/death dates.',
        'Confirm mother’s maiden name on William A. Nacios’s 1993 PA death certificate / SS-5.'
      ],
      sources: [
        { label: 'St. Anthony’s Cemetery Records — Mariana Nacios (historical-data.com)', url: 'https://www.historical-data.com/' }
      ]
    },
    {
      id: 'michael-sakosky',
      name: 'Michael Sakosky',
      dates: 'c. 1872 – 1926',
      birthYear: 1872,
      deathYear: 1926,
      birthPlace: 'Austria-Hungary',
      deathPlace: 'Throop, PA',
      branch: 'nacios',
      generation: 3,
      status: 'verified',
      tagline: 'Throop, PA coal-region patriarch; chart typo spelled surname "Sukovsky"',
      summary: 'Born circa 1872 in Austria-Hungary; married Theresa Pendel around 1901 and settled in Throop, Lackawanna County, Pennsylvania, where they raised eight children (Anna, Veronica "Vera", Margaret, Julia, Mary Gloria, Theresa, Michael, and Joseph). Died circa 1926.',
      tidbits: [
        {
          title: 'Chart Spelling Correction ("Sukovsky" → "Sakosky")',
          text: 'Verified across FamilySearch family records of all eight Throop-born children that the family used the spelling Sakosky (occasionally Sakovsky), not "Sukovsky."',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Chart misspelled surname as "Michael Sukovsky" (verified as Michael Sakosky, c. 1872–1926).',
      sources: [
        { label: 'Michael Sakosky & Theresa Pendel Family (FamilySearch)', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'theresa-pendel',
      name: 'Theresa Pendel',
      maidenName: 'Pendel',
      dates: 'June 23, 1883 – July 23, 1955',
      birthYear: 1883,
      deathYear: 1955,
      birthPlace: 'Austria-Hungary',
      deathPlace: 'Throop, PA',
      branch: 'nacios',
      generation: 3,
      status: 'verified',
      tagline: 'Immigrated c. 1900 to Throop, PA; chart had "Peudel" & anachronistic "Czechoslovakia"',
      summary: 'Born June 23, 1883 in Austria-Hungary, daughter of John Joseph Pendel Sr. and Mary Fletcher. Immigrated to the United States around 1900, married Michael Sakosky circa 1901, lived for decades in Throop, Lackawanna County, Pennsylvania, and raised eight children before passing away July 23, 1955.',
      tidbits: [
        {
          title: 'Two Clear Chart Fixes ("Peudel" → "Pendel"; No Czechoslovakia in 1883)',
          text: 'The chart’s "Peudel" is a classic misreading of handwritten "n" as "u" for Pendel. Likewise, Czechoslovakia was not formed until October 1918 — in 1883 her birthplace was the Austro-Hungarian Empire (recorded as "Austria" on FamilySearch, likely in the Slovak/Carpathian region).',
          confidence: 'verified'
        },
        {
          title: 'Source of the June 23 Birthday Flag',
          text: 'Theresa’s verified birthday is June 23, 1883 — identical in month and day to the chart’s 06/23/1912 entry for daughter Julia, suggesting a possible copy-paste slip on the chart.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Chart contained two clear errors: "Peudel" (verified Pendel) and "Czechoslovakia, 1883" (anachronistic; Austria-Hungary in 1883).',
      sources: [
        { label: 'Theresa Pendel Profile (FamilySearch)', url: 'https://www.familysearch.org/' }
      ]
    },

    // --- Gen 4 (Pink: Wormell, Lawley, Dalton, Bradbury, Phillips, Hall, Pratt, Pierce) ---
    {
      id: 'william-wormell',
      name: 'William Charles Wormell',
      nicknames: ['William Wormelle'],
      dates: 'Feb. 12, 1839 – Dec. 23, 1908',
      birthYear: 1839,
      deathYear: 1908,
      birthPlace: 'Prussia, Germany',
      deathPlace: 'Brockton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Prussian-born Boston mariner who married a Nova Scotian in 1867',
      summary: 'Born February 12, 1839 in Prussia (Germany), son of Charles and Anna Wormell/Womell; confirmed born in Germany in both the 1880 and 1900 U.S. Censuses. Worked as a mariner in Boston, married Elizabeth Rachel Lawley on August 22, 1867 in Boston, raised six children, and died December 23, 1908 in Brockton, Massachusetts.',
      tidbits: [
        {
          title: 'Prussian Mariner in East Boston',
          text: 'Despite the English-sounding surname, both his 1867 marriage record and 1880/1900 census entries verify Prussian/German birth and his livelihood as a Boston mariner.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'William Charles (Wormell) Wormelle Profile (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'elizabeth-lawley',
      name: 'Elizabeth Rachel Lawley',
      maidenName: 'Lawley',
      dates: 'July 1, 1848 – Nov. 8, 1921',
      birthYear: 1848,
      deathYear: 1921,
      birthPlace: 'North Sydney, Cape Breton, Nova Scotia',
      deathPlace: 'Winthrop, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Cape Breton, Nova Scotia native; matriarch of the Boston/Brockton Wormelles',
      summary: 'Born July 1, 1848 in North Sydney, Cape Breton, Nova Scotia, Canada, daughter of London-born North Sydney shipbuilder James Lawley (1811–1897) and Isabella Kelly (c. 1816–1881) — and granddaughter of Elizabeth Musgrave (1781–1865), daughter of United Empire Loyalist Bartholomew Musgrave. Married Prussian-born mariner William Charles Wormell in Boston on August 22, 1867; mother of six children (Isabella, Maud, Grace, Blanche, Avard Lawley, and Charles Frederick William); died November 8, 1921 in Winthrop, Massachusetts.',
      tidbits: [
        {
          title: 'Surname Echoed Across Generations',
          text: 'Her Cape Breton maiden name Lawley was passed as a middle name to both her son Avard Lawley Wormell (1878) and her great-grandson James Lawley Wormelle.',
          confidence: 'verified'
        },
        {
          title: 'Maternity Correction Verified (Isabella Kelly, Not Elizabeth Musgrave)',
          text: 'Her August 22, 1867 Boston marriage record explicitly names her parents as "James and Isabella Lawley." Earlier conflated trees substituted her maternal grandmother Elizabeth Musgrave (1781–1865, age 67 in 1848) for her actual mother, Isabella Kelly (c. 1816–1881).',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Elizabeth Rachel Lawley Profile (WikiTree)', url: 'https://www.wikitree.com/' },
        { label: 'North Sydney Shipbuilding & Loyalist Families (Nova Scotia Historical Review / novascotia.ca)', url: 'https://novascotia.ca/' }
      ]
    },
    {
      id: 'walter-dalton',
      name: 'Walter Dalton',
      dates: 'b. c. 1854',
      birthYear: 1854,
      birthPlace: 'Newark-on-Trent, Nottinghamshire, England',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Nottinghamshire hatter who emigrated to Brockton, MA c. 1885',
      summary: 'Born circa 1854 in Newark-on-Trent, Nottinghamshire, England, son of millwright William Dalton and Mary Ann Noble. Worked as a hatter and mill worker, married Emma Bradbury, and emigrated with Emma and infant daughter Edith Emily to Brockton, Massachusetts around early 1885.',
      tidbits: [
        {
          title: 'From Nottinghamshire to Brockton’s Shoe & Hat Boom',
          text: 'In Brockton — then a booming industrial footwear and hat-making center — Walter continued as a hatter and raised two more U.S.-born children, William Walter (1887) and Verna Galdyson (1898).',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Daltons in History (Dalton Genealogical Society)', url: 'https://www.daltongenealogicalsociety.org/' },
        { label: 'Dalton Data Bank', url: 'https://www.daltondatabank.org/' }
      ]
    },
    {
      id: 'emma-bradbury',
      name: 'Emma Bradbury',
      maidenName: 'Bradbury',
      dates: '1859 – 1930',
      birthYear: 1859,
      deathYear: 1930,
      birthPlace: 'Bedworth, Warwickshire, England',
      deathPlace: 'Brockton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Warwickshire native who crossed the Atlantic with a 9-month-old infant',
      summary: 'Born in 1859 in Bedworth, Warwickshire, England (Foleshill registration district), daughter of William Bradbury and Emma Beasley. Married Walter Dalton in England, sailed to Massachusetts with their nine-month-old daughter Edith Emily around early 1885, settled in Brockton, and died there in 1930.',
      tidbits: [
        {
          title: 'Birthplace Precision',
          text: 'The chart lists "Warwick, England" — referring to the county of Warwickshire; Dalton Genealogical Society and WikiTree records pinpoint Bedworth, Warwickshire, and verify her 1930 Brockton death.',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Chart says "Warwick, England"; verified as Bedworth, Warwickshire, England.',
      sources: [
        { label: 'Daltons in History (Dalton Genealogical Society)', url: 'https://www.daltongenealogicalsociety.org/' },
        { label: 'Emma Bradbury Profile (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'moses-phillips',
      name: 'Moses Phillips',
      dates: 'c. 1856 – 1887',
      birthYear: 1856,
      deathYear: 1887,
      birthPlace: 'Massachusetts',
      deathPlace: 'Massachusetts',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Massachusetts barber; died young in 1887 when son Fred C. Phillips was 3',
      summary: 'Native of Massachusetts who worked as a barber throughout his life until his early death in 1887. Married fellow Massachusetts native Viola Hall; father of Stoughton industrialist Frederick Camille "Fred" Phillips (1884–1963).',
      tidbits: [
        {
          title: 'Early Loss Shaped His Son’s Grit',
          text: 'Moses died in 1887 when Fred was just three years old, and Viola died in 1899 — leaving young Fred to forge his own path as a machinist and launch F.C. Phillips, Inc. at age 27.',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Name, Massachusetts nativity, barber trade, and 1887 death verified via Stoughton Historical Society; exact 1856 birth year not yet verified in open snippets.',
      nextLookups: [
        'Verify Moses Phillips’s exact 1856 birth record and Hampden County marriage to Viola Hall in Massachusetts Vital Records (1841–1910).'
      ],
      sources: [
        { label: 'Fred C. Phillips Biography (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' }
      ]
    },
    {
      id: 'viola-hall',
      name: 'Viola Hall',
      maidenName: 'Hall',
      dates: 'd. 1899',
      deathYear: 1899,
      birthPlace: 'Massachusetts',
      deathPlace: 'Massachusetts',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Massachusetts native; mother of golf-spike founder Fred C. Phillips',
      summary: 'Native of Massachusetts who married barber Moses Phillips and outlived him by twelve years before passing away in 1899. Her maiden surname "Hall" was passed down as the middle name of her granddaughter Beatrice Hall Phillips.',
      tidbits: [],
      nextLookups: [
        'Locate Viola Hall’s exact birth year and parents in Massachusetts Vital Records (Hampden/Berkshire counties).'
      ],
      sources: [
        { label: 'Fred C. Phillips Biography (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' }
      ]
    },
    {
      id: 'george-pratt',
      name: 'George William Pratt',
      dates: 'July 10, 1843 – c. 1927',
      birthYear: 1843,
      deathYear: 1927,
      birthPlace: 'Chelsea, MA',
      deathPlace: 'Stoughton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Civil War veteran, 1623 Plymouth Colony descendant & Stoughton civic pillar',
      summary: 'Born July 10, 1843 in Chelsea, Massachusetts, son of Chelsea real-estate owner Allen Pratt and Oriann Lawrence; lineal descendant of 1623 Plymouth Colony settler Phinehas Pratt and Mayflower passenger Degory Priest. Served in Company H, 43rd Massachusetts Infantry during the Civil War, married Clara Isabelle "Carrie" Pierce in May 1868, moved to Stoughton in 1878, and served as Chairman of the Board of Selectmen, G.A.R. adjutant, and President of the Stoughton Historical Society (1922–1927).',
      tidbits: [
        {
          title: 'Civil War Veteran & Historian',
          text: 'Served in Co. H of the 43rd Massachusetts Infantry during the Civil War and later authored historical accounts of the war while leading the Stoughton Historical Society from 1922 to 1927.',
          confidence: 'verified'
        },
        {
          title: '1623 Plymouth Colony Lineage',
          text: 'Lineal descendant of Phineas Pratt, an early Plymouth Colony settler who arrived in New England in 1622/1623 (just after the Mayflower).',
          confidence: 'verified'
        },
        {
          title: 'Father of 12 Surviving Children',
          text: 'George and Carrie raised 12 surviving children in Stoughton — a feat celebrated in a March 1903 feature article in The Boston Globe.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'George W. Pratt Biography & 1903 Boston Globe Feature (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' }
      ]
    },
    {
      id: 'carrie-pierce',
      name: 'Clara Isabelle "Carrie" Pierce',
      maidenName: 'Pierce',
      nicknames: ['Carrie'],
      dates: 'b. c. 1850',
      birthYear: 1850,
      birthPlace: 'West Townsend, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'West Townsend native; mother of 12 surviving Pratt children in Stoughton',
      summary: 'Born circa 1850 in West Townsend, Middlesex County, Massachusetts as Clara Isabelle Pierce (known as "Carrie"). Married Civil War veteran George William Pratt in May 1868 and moved to Stoughton in 1878, raising twelve children who all reached adulthood.',
      tidbits: [
        {
          title: 'Formal Given Name Verified',
          text: 'Town histories confirm "Carrie Pierce" on the chart was her nickname; her formal name was Clara Isabelle Pierce.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'George W. Pratt Family Feature (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' }
      ]
    },

    // --- Gen 4 (Green: Pendel parents) ---
    {
      id: 'john-joseph-pendel-sr',
      name: 'John Joseph Pendel Sr.',
      dates: 'b. c. 1850',
      birthYear: 1850,
      birthPlace: 'Austria-Hungary',
      branch: 'nacios',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Austro-Hungarian patriarch of the Pendel family (father of Theresa & 4 siblings)',
      summary: 'Born circa 1850 in the Austro-Hungarian Empire. Married Mary Fletcher; FamilySearch family records link them as parents of Theresa (Pendel) Sakosky (1883–1955, who immigrated c. 1900 to Throop, PA) alongside siblings John Joseph Pendel Jr., Andrew John Pendel, Elizabeth V. Pendel, and Mary (Pendel) Scepanik.',
      tidbits: [
        {
          title: 'Five-Child Pendel Sibling Cluster',
          text: 'FamilySearch links Theresa with four siblings — John Joseph Pendel Jr., Andrew John Pendel, Elizabeth V. Pendel, and Mary (Pendel) Scepanik — anchoring the family in the Lackawanna County anthracite region.',
          confidence: 'strong-lead'
        }
      ],
      nextLookups: [
        'Inspect Theresa Pendel’s 1955 PA death certificate and her siblings’ Lackawanna County marriage/naturalization records to verify exact village of origin in Austria-Hungary.'
      ],
      sources: [
        { label: 'John Joseph Pendel Sr. & Family (FamilySearch)', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'mary-fletcher',
      name: 'Mary Fletcher',
      maidenName: 'Fletcher',
      dates: 'b. c. 1855',
      birthYear: 1855,
      birthPlace: 'Austria-Hungary',
      branch: 'nacios',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Mother of Theresa Pendel; "Fletcher" may anglicize Fleischer or Fleszar',
      summary: 'Born circa 1855 in Austria-Hungary; married John Joseph Pendel Sr. and mothered Theresa (Pendel) Sakosky plus siblings John Joseph Jr., Andrew John, Elizabeth V., and Mary Scepanik.',
      tidbits: [
        {
          title: 'Possible Anglicization of Fleischer or Fleszar',
          text: 'For an Austro-Hungarian mother recorded in U.S. records as "Mary Fletcher," the surname frequently represents an anglicization of Central European Fleischer (German) or Fleszar (Polish/Slovak).',
          confidence: 'strong-lead'
        }
      ],
      nextLookups: [
        'Verify original European maiden spelling on Theresa (Pendel) Sakosky’s 1955 PA death certificate or her siblings’ parish records.'
      ],
      sources: [
        { label: 'Mary Fletcher & Pendel Family (FamilySearch)', url: 'https://www.familysearch.org/' }
      ]
    },

    // --- Gen 5 (Pink: Wormell, Lawley/Kelly, Dalton/Noble, Bradbury/Beasley, Pratt/Lawrence) ---
    {
      id: 'charles-wormell',
      name: 'Charles Wormell',
      nicknames: ['Charles Womell'],
      dates: 'fl. 1839',
      birthPlace: 'Prussia, Germany',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Prussian-born father of Boston mariner William Charles Wormell',
      summary: 'Named alongside his wife Anna as the parents of Prussian-born Boston mariner William Charles Wormell (b. Feb. 12, 1839) on William’s August 22, 1867 Boston, Massachusetts marriage record (surname indexed as both Wormell and Womell).',
      tidbits: [
        {
          title: 'Verified on 1867 Boston Marriage Record',
          text: 'Massachusetts vital records from William’s August 22, 1867 wedding to Elizabeth Rachel Lawley establish Charles and Anna Wormell as Prussian/German parents.',
          confidence: 'verified'
        }
      ],
      nextLookups: [
        'Check William Charles Wormell’s 1908 Brockton death certificate and Prussian emigration/church lists for Charles’s original German given name (Karl) and home province.'
      ],
      sources: [
        { label: 'William Charles Wormell 1867 Marriage & Parents (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'anna-wormell',
      name: 'Anna (Wormell)',
      dates: 'fl. 1839',
      birthPlace: 'Prussia, Germany',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Prussian-born mother of Boston mariner William Charles Wormell',
      summary: 'Named as "Anna" alongside husband Charles Wormell on son William Charles Wormell’s August 22, 1867 Boston marriage record. Her maiden surname and Prussian hometown remain open for primary German archive lookup.',
      tidbits: [],
      nextLookups: [
        'Inspect William Charles Wormell’s Dec. 23, 1908 Brockton, MA death record for Anna’s maiden surname.'
      ],
      sources: [
        { label: 'William Charles Wormell 1867 Marriage & Parents (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'james-lawley',
      name: 'James Lawley',
      dates: 'c. Nov. 4, 1811 – Nov. 9, 1897',
      birthYear: 1811,
      deathYear: 1897,
      birthPlace: 'Stepney, Middlesex (London), England',
      deathPlace: 'North Sydney, Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'London-born North Sydney shipbuilder of the Isabella (1842) & brig Alert (1843)',
      summary: 'Born circa November 4, 1811 in Stepney, Middlesex (London), England and baptized at St. Dunstan and All Saints (son of Richard Lawley). Emigrated to Cape Breton, Nova Scotia, where he became a prominent mariner and shipbuilder in North Sydney, married Isabella Kelly, fathered Elizabeth Rachel (Lawley) Wormell, and died November 9, 1897 in North Sydney.',
      tidbits: [
        {
          title: 'North Sydney Shipbuilder (Isabella & Alert)',
          text: 'Documented in Nova Scotia maritime histories as the builder of Cape Breton vessels including the Isabella (also recorded as Isabella Lawley, launched 1842 and named for his wife) and the brig Alert (1843).',
          confidence: 'verified'
        },
        {
          title: 'From East London’s "Church of the High Seas" to Cape Breton',
          text: 'Baptized at St. Dunstan and All Saints, Stepney — London’s historic parish of sailors and shipwrights — before carrying his maritime craft across the Atlantic to Sydney Harbour.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'North Sydney Shipbuilding & Lawley Family (Nova Scotia Historical Review / novascotia.ca)', url: 'https://novascotia.ca/' },
        { label: 'James Lawley Profile (WikiTree)', url: 'https://www.wikitree.com/' },
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' }
      ]
    },
    {
      id: 'isabella-kelly',
      name: 'Isabella Kelly',
      maidenName: 'Kelly',
      dates: 'c. 1816 – Dec. 20, 1881',
      birthYear: 1816,
      deathYear: 1881,
      birthPlace: 'Cape Breton, Nova Scotia',
      deathPlace: 'North Sydney, Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Cape Breton wife of shipbuilder James Lawley; namesake of his 1842 vessel Isabella',
      summary: 'Born circa 1816 in Cape Breton, Nova Scotia, daughter of Michael Kelly and Elizabeth Musgrave (and granddaughter of United Empire Loyalists Bartholomew Musgrave and Anne Sparling). Married London-born shipbuilder James Lawley, mothered Elizabeth Rachel Lawley (1848–1921), and died December 20, 1881 in North Sydney, Nova Scotia.',
      tidbits: [
        {
          title: 'Namesake Vessel & Maternity Verification',
          text: 'James Lawley named his 1842 North Sydney vessel Isabella after her. Daughter Elizabeth’s 1867 Boston marriage record explicitly names "James and Isabella Lawley," resolving earlier confusion with Isabella’s mother Elizabeth Musgrave (1781–1865).',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'North Sydney Shipbuilding & Kelly/Lawley Lineage (Nova Scotia Historical Review / novascotia.ca)', url: 'https://novascotia.ca/' },
        { label: 'Isabella Kelly Profile (WikiTree)', url: 'https://www.wikitree.com/' },
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' }
      ]
    },
    {
      id: 'william-dalton',
      name: 'William Dalton',
      dates: 'chr. Dec. 19, 1819',
      birthYear: 1819,
      birthPlace: 'Mansfield Woodhouse, Nottinghamshire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Nottinghamshire millwright; father of Brockton hatter Walter Dalton',
      summary: 'Born in Mansfield Woodhouse, Nottinghamshire, England and christened December 19, 1819 at St. Mary’s, Nottingham, son of Edward Dalton and Amy Taupin. Worked as a millwright in Nottinghamshire, married Mary Ann Noble, and fathered Walter Dalton (b. c. 1854, Newark-on-Trent), who emigrated to Brockton, Massachusetts.',
      tidbits: [
        {
          title: 'Traced by the Dalton Genealogical Society',
          text: 'Documented in the Dalton Genealogical Society’s Daltons in History (Vol. 7, No. 12, Dec. 2004), connecting his St. Mary’s Nottingham baptism to Walter Dalton’s Newark-on-Trent and Brockton family.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Daltons in History Vol. 7 No. 12 (Dalton Genealogical Society, Dec. 2004)', url: 'https://www.daltongenealogicalsociety.org/' }
      ]
    },
    {
      id: 'mary-ann-noble',
      name: 'Mary Ann Noble',
      maidenName: 'Noble',
      dates: 'fl. 1854',
      birthPlace: 'Nottinghamshire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Nottinghamshire wife of millwright William Dalton; mother of Walter Dalton',
      summary: 'Married Nottinghamshire millwright William Dalton and mothered Walter Dalton (born circa 1854 in Newark-on-Trent, Nottinghamshire), maternal great-grandfather of Gail (Wormelle) Nacios.',
      tidbits: [],
      sources: [
        { label: 'Daltons in History Vol. 7 No. 12 (Dalton Genealogical Society, Dec. 2004)', url: 'https://www.daltongenealogicalsociety.org/' }
      ]
    },
    {
      id: 'william-bradbury',
      name: 'William Bradbury',
      dates: 'c. 1814 – c. 1890',
      birthYear: 1814,
      deathYear: 1890,
      birthPlace: 'Bedworth, Warwickshire, England',
      deathPlace: 'Bedworth, Warwickshire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Bedworth, Warwickshire patriarch; father of Emma (Bradbury) Dalton',
      summary: 'Born circa 1814 in Bedworth, Warwickshire, England and died there circa 1890. Married Emma Beasley; father of Emma Bradbury (1859–1930), who married Walter Dalton and emigrated to Brockton, Massachusetts around 1885.',
      tidbits: [
        {
          title: 'Verified Against Conflated Bedworth Families',
          text: 'WikiTree links William Bradbury and Emma Beasley directly to daughter Emma’s 1930 Brockton, Massachusetts death — distinguishing them from an unrelated same-town Bedworth Bradbury family.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'William Bradbury & Emma Beasley Family (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'emma-beasley',
      name: 'Emma Beasley',
      maidenName: 'Beasley',
      dates: 'c. 1820 – 1892',
      birthYear: 1820,
      deathYear: 1892,
      birthPlace: 'Bedworth, Warwickshire, England',
      deathPlace: 'Bedworth, Warwickshire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Bedworth, Warwickshire matriarch; mother & namesake of Emma (Bradbury) Dalton',
      summary: 'Born circa 1820 in Bedworth, Warwickshire, England and died there in 1892. Married William Bradbury; mother and namesake of Emma Bradbury (1859–1930), who emigrated to Brockton, Massachusetts with husband Walter Dalton.',
      tidbits: [],
      sources: [
        { label: 'Emma Beasley Profile (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'allen-pratt',
      name: 'Allen Pratt',
      dates: 'Sept. 7, 1814 – Jan. 4, 1892',
      birthYear: 1814,
      deathYear: 1892,
      birthPlace: 'Massachusetts',
      deathPlace: 'Chelsea, MA',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Chelsea real-estate owner & 6th-gen descendant of 1622 Plymouth settler Phinehas Pratt & Mayflower lineage',
      summary: 'Born September 7, 1814 in Massachusetts and died January 4, 1892 in Chelsea, Massachusetts. Chelsea real-estate businessman who married Oriann Lawrence on February 25, 1843 and fathered Civil War veteran George William Pratt (b. July 10, 1843). Documented in the 1897 Phinehas Pratt genealogy as a 6th-generation descendant of 1622 Sparrow / 1623 Plymouth First Comer Phinehas Pratt and Mary Priest — a direct lineage to 1620 Mayflower passenger Degory Priest.',
      tidbits: [
        {
          title: 'Verified Mayflower & 1623 Plymouth First Comer Chain',
          text: 'Eleazer Franklin Pratt’s 1897 genealogy documents the exact six-generation line: Allen⁶ ← Thomas⁵ ← Thomas⁴ ← Aaron³ ← Aaron² ← Phinehas Pratt¹ (c. 1593–1680, arrived 1622 on the Sparrow; Plymouth First Comer 1623), who married Mary Priest, daughter of Mayflower passenger Degory Priest.',
          confidence: 'verified'
        },
        {
          title: 'Chelsea Real Estate & 1903 Globe Continuity',
          text: 'Allen’s Chelsea real-estate business anchored the Pratt family in Suffolk County; his widow Oriann was still living in Chelsea at age 89 when The Boston Globe profiled their son George’s twelve surviving children in March 1903.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Eleazer Franklin Pratt, Phinehas Pratt and Some of His Descendants (Boston, 1897 / archive.org)', url: 'https://archive.org/' },
        { label: 'Suffolk County / Boston Marriage Records (Genealogy Trails)', url: 'https://www.genealogytrails.com/' },
        { label: 'George W. Pratt Family & 1903 Boston Globe (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' }
      ]
    },
    {
      id: 'oriann-lawrence',
      name: 'Oriann Lawrence',
      maidenName: 'Lawrence',
      nicknames: ['Oriana'],
      dates: 'b. c. 1814 – living Mar. 1903',
      birthYear: 1814,
      birthPlace: 'Massachusetts',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Married Allen Pratt in 1843; living in Chelsea at age 89 in the 1903 Boston Globe',
      summary: 'Born circa 1814 (also recorded as Oriana Lawrence). Married Chelsea real-estate owner Allen Pratt on February 25, 1843 in Boston/Chelsea; mother of Civil War veteran and Stoughton Selectmen Chair George William Pratt. Confirmed still living in Chelsea at age 89 in the March 1903 Boston Globe feature on her son’s twelve surviving children.',
      tidbits: [
        {
          title: 'Age-89 Longevity Confirmed in 1903 Boston Globe',
          text: 'While one garbled secondary transcription printed an impossible 1823 death date (two decades before her 1843 marriage), the March 1903 Boston Globe explicitly confirms she was alive and living in Chelsea at age 89.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Suffolk County / Boston Marriage Records (Genealogy Trails)', url: 'https://www.genealogytrails.com/' },
        { label: 'George W. Pratt Family & 1903 Boston Globe (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' },
        { label: 'Phinehas Pratt and Some of His Descendants (1897 / archive.org)', url: 'https://archive.org/' }
      ]
    },

    // --- Gen 6 (Pink bonus: Kelly/Musgrave & Nottinghamshire Dalton/Taupin) ---
    {
      id: 'michael-kelly',
      name: 'Michael Kelly',
      dates: 'b. c. 1780',
      birthYear: 1780,
      branch: 'wormelle',
      generation: 6,
      status: 'verified',
      tagline: 'Cape Breton patriarch; married Loyalist daughter Elizabeth Musgrave in 1800',
      summary: 'Born circa 1780; married Elizabeth Musgrave (daughter of United Empire Loyalists Bartholomew Musgrave and Anne Sparling) in 1800 in Cape Breton, Nova Scotia. Father of Isabella (Kelly) Lawley (c. 1816–1881).',
      tidbits: [],
      sources: [
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' },
        { label: 'Musgrave & Kelly Cape Breton Lineage (simonhoyt.com)', url: 'https://www.simonhoyt.com/' }
      ]
    },
    {
      id: 'elizabeth-musgrave',
      name: 'Elizabeth Musgrave',
      maidenName: 'Musgrave',
      dates: '1781 – 1865',
      birthYear: 1781,
      deathYear: 1865,
      deathPlace: 'Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 6,
      status: 'verified',
      tagline: 'Daughter of United Empire Loyalists Bartholomew Musgrave & Anne Sparling',
      summary: 'Born in 1781 to United Empire Loyalists Bartholomew Musgrave (1757–1837) and Anne Sparling (1760–1833), who fled Revolutionary New York for Cape Breton, Nova Scotia in the 1780s. Married Michael Kelly in 1800, mothered Isabella (Kelly) Lawley, and died in 1865.',
      tidbits: [
        {
          title: 'Grandmother — Not Mother — of Elizabeth Rachel Lawley',
          text: 'Several online trees skipped a generation and attributed 1848-born Elizabeth Rachel Lawley directly to Elizabeth Musgrave (age 67 in 1848). Primary records confirm Elizabeth Musgrave was Isabella Kelly’s mother and Elizabeth Lawley’s maternal grandmother.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Nova Scotia Historical Review & Archives (novascotia.ca)', url: 'https://novascotia.ca/' },
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' },
        { label: 'Musgrave & Kelly Lineage (simonhoyt.com)', url: 'https://www.simonhoyt.com/' }
      ]
    },
    {
      id: 'edward-dalton',
      name: 'Edward Dalton',
      dates: 'fl. 1819',
      birthPlace: 'Nottinghamshire, England',
      branch: 'wormelle',
      generation: 6,
      status: 'verified',
      tagline: 'Nottinghamshire ancestor; father of millwright William Dalton (chr. 1819)',
      summary: 'Recorded alongside wife Amy Taupin in Nottinghamshire parish registers (via the Dalton Genealogical Society) as the parents of millwright William Dalton, born in Mansfield Woodhouse and christened December 19, 1819 at St. Mary’s, Nottingham.',
      tidbits: [],
      sources: [
        { label: 'Daltons in History Vol. 7 No. 12 (Dalton Genealogical Society, Dec. 2004)', url: 'https://www.daltongenealogicalsociety.org/' }
      ]
    },
    {
      id: 'amy-taupin',
      name: 'Amy Taupin',
      maidenName: 'Taupin',
      dates: 'fl. 1819',
      birthPlace: 'Nottinghamshire, England',
      branch: 'wormelle',
      generation: 6,
      status: 'verified',
      tagline: 'Nottinghamshire mother of millwright William Dalton (chr. 1819)',
      summary: 'Married Edward Dalton in Nottinghamshire, England; documented in St. Mary’s, Nottingham parish records (Dalton Genealogical Society) as the mother of millwright William Dalton (christened December 19, 1819).',
      tidbits: [],
      sources: [
        { label: 'Daltons in History Vol. 7 No. 12 (Dalton Genealogical Society, Dec. 2004)', url: 'https://www.daltongenealogicalsociety.org/' }
      ]
    },

    // --- Gen 7 (Pink bonus: United Empire Loyalists Musgrave & Sparling) ---
    {
      id: 'bartholomew-musgrave',
      name: 'Bartholomew Musgrave',
      dates: '1757 – 1837',
      birthYear: 1757,
      deathYear: 1837,
      birthPlace: 'Penrith, England',
      deathPlace: 'Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 7,
      status: 'verified',
      tagline: 'United Empire Loyalist from Penrith, England → Revolutionary NY → Cape Breton settler',
      summary: 'Born in 1757 in Penrith, Cumberland, England. Married Anne Sparling on September 27, 1778 in New York during the American Revolution; relocated as a United Empire Loyalist to Upper North Sydney, Cape Breton, Nova Scotia in the 1780s, where he died in 1837.',
      tidbits: [
        {
          title: 'United Empire Loyalist Founder on Sydney Harbour',
          text: 'Following the Revolutionary War evacuation from New York in the 1780s, Bartholomew and Anne settled at Upper North Sydney on Cape Breton Island — planting the Loyalist family root later linked to shipbuilder James Lawley and the Boston Wormelles.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Nova Scotia Historical Review & Archives (novascotia.ca)', url: 'https://novascotia.ca/' },
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' },
        { label: 'Musgrave Loyalist Genealogy (simonhoyt.com)', url: 'https://www.simonhoyt.com/' }
      ]
    },
    {
      id: 'anne-sparling',
      name: 'Anne Sparling',
      maidenName: 'Sparling',
      dates: '1760 – 1833',
      birthYear: 1760,
      deathYear: 1833,
      deathPlace: 'Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 7,
      status: 'verified',
      tagline: 'Married Loyalist Bartholomew Musgrave in 1778 NY; settled Cape Breton in the 1780s',
      summary: 'Born in 1760; married Bartholomew Musgrave in New York on September 27, 1778 during the American Revolution. Accompanied him as a United Empire Loyalist to Upper North Sydney, Cape Breton, Nova Scotia in the 1780s, mothered Elizabeth (Musgrave) Kelly (1781–1865), and died in 1833.',
      tidbits: [],
      sources: [
        { label: 'Nova Scotia Historical Review & Archives (novascotia.ca)', url: 'https://novascotia.ca/' },
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' },
        { label: 'Musgrave & Sparling Lineage (simonhoyt.com)', url: 'https://www.simonhoyt.com/' }
      ]
    }
  ]);

  // =========================================================================
  // 2. EDGES (69 edges — stitches cleanly to meaghy-lang in data/paternal.js)
  // =========================================================================
  D.addEdges([
    // Marriage linking paternal Lang/Moag line to James Nacios
    { from: 'meaghy-lang', to: 'james-nacios', type: 'spouse' },

    // Gen -1 children of Meaghy Lang & James Nacios
    { from: 'meaghy-lang', to: 'ceres-nacios', type: 'parent' },
    { from: 'james-nacios', to: 'ceres-nacios', type: 'parent' },
    { from: 'meaghy-lang', to: 'odin-nacios', type: 'parent' },
    { from: 'james-nacios', to: 'odin-nacios', type: 'parent' },
    { from: 'meaghy-lang', to: 'nova-nacios', type: 'parent' },
    { from: 'james-nacios', to: 'nova-nacios', type: 'parent' },

    // Gen 1 -> Gen 0 (Edward Nacios & Gail Wormelle -> James Nacios)
    { from: 'edward-nacios', to: 'gail-wormelle', type: 'spouse' },
    { from: 'edward-nacios', to: 'james-nacios', type: 'parent' },
    { from: 'gail-wormelle', to: 'james-nacios', type: 'parent' },

    // Gen 2 Pink -> Gen 1 (Frederick Wormelle Jr. & Beatrice Phillips -> Gail Wormelle)
    { from: 'frederick-wormelle-jr', to: 'beatrice-phillips', type: 'spouse', label: 'm. c. 1939' },
    { from: 'frederick-wormelle-jr', to: 'gail-wormelle', type: 'parent' },
    { from: 'beatrice-phillips', to: 'gail-wormelle', type: 'parent' },

    // Gen 3 Pink -> Gen 2 (Frederick Wormelle Sr. & Edith Dalton -> Frederick Wormelle Jr.)
    { from: 'frederick-wormelle-sr', to: 'edith-dalton', type: 'spouse' },
    { from: 'frederick-wormelle-sr', to: 'frederick-wormelle-jr', type: 'parent' },
    { from: 'edith-dalton', to: 'frederick-wormelle-jr', type: 'parent' },

    // Gen 4 Pink -> Gen 3 (William Wormell & Elizabeth Lawley -> Frederick Wormelle Sr.)
    { from: 'william-wormell', to: 'elizabeth-lawley', type: 'spouse', label: 'm. Aug. 22, 1867' },
    { from: 'william-wormell', to: 'frederick-wormelle-sr', type: 'parent' },
    { from: 'elizabeth-lawley', to: 'frederick-wormelle-sr', type: 'parent' },

    // Gen 4 Pink -> Gen 3 (Walter Dalton & Emma Bradbury -> Edith Dalton)
    { from: 'walter-dalton', to: 'emma-bradbury', type: 'spouse' },
    { from: 'walter-dalton', to: 'edith-dalton', type: 'parent' },
    { from: 'emma-bradbury', to: 'edith-dalton', type: 'parent' },

    // Gen 3 Pink -> Gen 2 (Frederick Phillips & Ethel Pratt -> Beatrice Phillips)
    { from: 'frederick-phillips', to: 'ethel-pratt', type: 'spouse', label: 'm. July 18, 1914' },
    { from: 'frederick-phillips', to: 'beatrice-phillips', type: 'parent' },
    { from: 'ethel-pratt', to: 'beatrice-phillips', type: 'parent' },

    // Gen 4 Pink -> Gen 3 (Moses Phillips & Viola Hall -> Frederick Phillips)
    { from: 'moses-phillips', to: 'viola-hall', type: 'spouse' },
    { from: 'moses-phillips', to: 'frederick-phillips', type: 'parent' },
    { from: 'viola-hall', to: 'frederick-phillips', type: 'parent' },

    // Gen 4 Pink -> Gen 3 (George Pratt & Carrie Pierce -> Ethel Pratt)
    { from: 'george-pratt', to: 'carrie-pierce', type: 'spouse', label: 'm. May 1868' },
    { from: 'george-pratt', to: 'ethel-pratt', type: 'parent' },
    { from: 'carrie-pierce', to: 'ethel-pratt', type: 'parent' },

    // Gen 2 Green -> Gen 1 (William Nacios Jr. & Julia Sakosky -> Edward Nacios)
    { from: 'william-nacios-jr', to: 'julia-sakosky', type: 'spouse' },
    { from: 'william-nacios-jr', to: 'edward-nacios', type: 'parent' },
    { from: 'julia-sakosky', to: 'edward-nacios', type: 'parent' },

    // Gen 3 Green -> Gen 2 (William Nacios Sr. & Mary Domislawska -> William Nacios Jr.)
    { from: 'william-nacios-sr', to: 'mary-domislawska', type: 'spouse' },
    { from: 'william-nacios-sr', to: 'william-nacios-jr', type: 'parent' },
    { from: 'mary-domislawska', to: 'william-nacios-jr', type: 'parent' },

    // Gen 3 Green -> Gen 2 (Michael Sakosky & Theresa Pendel -> Julia Sakosky & Mary Visotski)
    { from: 'michael-sakosky', to: 'theresa-pendel', type: 'spouse', label: 'm. c. 1901' },
    { from: 'michael-sakosky', to: 'julia-sakosky', type: 'parent' },
    { from: 'theresa-pendel', to: 'julia-sakosky', type: 'parent' },
    { from: 'michael-sakosky', to: 'mary-visotski', type: 'parent' },
    { from: 'theresa-pendel', to: 'mary-visotski', type: 'parent' },

    // Gen 4 Green -> Gen 3 (John Joseph Pendel Sr. & Mary Fletcher -> Theresa Pendel)
    { from: 'john-joseph-pendel-sr', to: 'mary-fletcher', type: 'spouse' },
    { from: 'john-joseph-pendel-sr', to: 'theresa-pendel', type: 'parent' },
    { from: 'mary-fletcher', to: 'theresa-pendel', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (Charles & Anna Wormell -> William Charles Wormell)
    { from: 'charles-wormell', to: 'anna-wormell', type: 'spouse' },
    { from: 'charles-wormell', to: 'william-wormell', type: 'parent' },
    { from: 'anna-wormell', to: 'william-wormell', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (James Lawley & Isabella Kelly -> Elizabeth Rachel Lawley)
    { from: 'james-lawley', to: 'isabella-kelly', type: 'spouse' },
    { from: 'james-lawley', to: 'elizabeth-lawley', type: 'parent' },
    { from: 'isabella-kelly', to: 'elizabeth-lawley', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (William Dalton & Mary Ann Noble -> Walter Dalton)
    { from: 'william-dalton', to: 'mary-ann-noble', type: 'spouse' },
    { from: 'william-dalton', to: 'walter-dalton', type: 'parent' },
    { from: 'mary-ann-noble', to: 'walter-dalton', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (William Bradbury & Emma Beasley -> Emma Bradbury)
    { from: 'william-bradbury', to: 'emma-beasley', type: 'spouse' },
    { from: 'william-bradbury', to: 'emma-bradbury', type: 'parent' },
    { from: 'emma-beasley', to: 'emma-bradbury', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (Allen Pratt & Oriann Lawrence -> George William Pratt)
    { from: 'allen-pratt', to: 'oriann-lawrence', type: 'spouse', label: 'm. Feb. 25, 1843' },
    { from: 'allen-pratt', to: 'george-pratt', type: 'parent' },
    { from: 'oriann-lawrence', to: 'george-pratt', type: 'parent' },

    // Gen 6 Pink -> Gen 5 (Michael Kelly & Elizabeth Musgrave -> Isabella Kelly)
    { from: 'michael-kelly', to: 'elizabeth-musgrave', type: 'spouse', label: 'm. 1800' },
    { from: 'michael-kelly', to: 'isabella-kelly', type: 'parent' },
    { from: 'elizabeth-musgrave', to: 'isabella-kelly', type: 'parent' },

    // Gen 6 Pink -> Gen 5 (Edward Dalton & Amy Taupin -> William Dalton)
    { from: 'edward-dalton', to: 'amy-taupin', type: 'spouse' },
    { from: 'edward-dalton', to: 'william-dalton', type: 'parent' },
    { from: 'amy-taupin', to: 'william-dalton', type: 'parent' },

    // Gen 7 Pink -> Gen 6 (Bartholomew Musgrave & Anne Sparling -> Elizabeth Musgrave)
    { from: 'bartholomew-musgrave', to: 'anne-sparling', type: 'spouse', label: 'm. Sept. 27, 1778' },
    { from: 'bartholomew-musgrave', to: 'elizabeth-musgrave', type: 'parent' },
    { from: 'anne-sparling', to: 'elizabeth-musgrave', type: 'parent' }
  ]);

  // =========================================================================
  // 3. TIMELINE MILESTONES (Nacios / Wormelle / Phillips / Pratt)
  // =========================================================================
  D.addTimeline([
    {
      id: 'tl-musgrave-loyalists-1778',
      year: '1778',
      sortYear: 1778,
      title: 'United Empire Loyalists Marry in Revolutionary New York',
      text: 'Penrith-born Bartholomew Musgrave (1757–1837) marries Anne Sparling on September 27, 1778 in New York before relocating as United Empire Loyalists to Upper North Sydney, Cape Breton, Nova Scotia in the 1780s.',
      branch: 'wormelle',
      personIds: ['bartholomew-musgrave', 'anne-sparling', 'elizabeth-musgrave']
    },
    {
      id: 'tl-allen-pratt-1814',
      year: '1814',
      sortYear: 1814,
      title: 'Birth of Allen Pratt (Mayflower & 1623 Plymouth Lineage)',
      text: 'Born September 7, 1814 in Massachusetts, Chelsea real-estate owner Allen Pratt stands 6th in descent from 1622 Sparrow / 1623 Plymouth First Comer Phinehas Pratt and Mary Priest — daughter of 1620 Mayflower passenger Degory Priest.',
      branch: 'wormelle',
      personIds: ['allen-pratt', 'oriann-lawrence', 'george-pratt']
    },
    {
      id: 'tl-lawley-shipbuilding-1842',
      year: '1842–43',
      sortYear: 1842,
      title: 'James Lawley Launches the Isabella & Alert in North Sydney',
      text: 'London-born shipbuilder James Lawley launches the vessel Isabella (1842, named for wife Isabella Kelly) and the brig Alert (1843) on Sydney Harbour in Cape Breton, Nova Scotia.',
      branch: 'wormelle',
      personIds: ['james-lawley', 'isabella-kelly', 'elizabeth-lawley']
    },
    {
      id: 'tl-wormell-marriage-1867',
      year: '1867',
      sortYear: 1867,
      title: 'Prussian Mariner Marries Cape Breton Bride in Boston',
      text: 'Prussian-born mariner William Charles Wormell (b. 1839) marries Nova Scotia native Elizabeth Rachel Lawley (b. 1848) in Boston on August 22, 1867.',
      branch: 'wormelle',
      personIds: ['william-wormell', 'elizabeth-lawley']
    },
    {
      id: 'tl-dalton-emigration-1885',
      year: 'c. 1885',
      sortYear: 1885,
      title: 'Daltons Sail from England to Brockton, MA',
      text: 'Nottinghamshire hatter Walter Dalton and Emma Bradbury emigrate to Brockton, Massachusetts with nine-month-old daughter Edith Emily Dalton (b. May 10, 1884, Leicester).',
      branch: 'wormelle',
      personIds: ['walter-dalton', 'emma-bradbury', 'edith-dalton']
    },
    {
      id: 'tl-pendel-immigration-1900',
      year: 'c. 1900',
      sortYear: 1900,
      title: 'Theresa Pendel Immigrates to Throop, PA',
      text: 'Theresa Pendel (b. June 23, 1883, Austria-Hungary) emigrates to the Scranton/Throop anthracite region and marries Michael Sakosky c. 1901, raising eight children.',
      branch: 'nacios',
      personIds: ['theresa-pendel', 'michael-sakosky']
    },
    {
      id: 'tl-pratt-globe-1903',
      year: '1903',
      sortYear: 1903,
      title: 'The Boston Globe Profiles the 12 Pratt Children',
      text: 'Civil War veteran and Stoughton Selectmen Chair George William Pratt and Clara "Carrie" Pierce are featured in The Boston Globe for raising 12 surviving children, including Ethel Alice Pratt.',
      branch: 'wormelle',
      personIds: ['george-pratt', 'carrie-pierce', 'ethel-pratt']
    },
    {
      id: 'tl-fc-phillips-1911',
      year: '1911',
      sortYear: 1911,
      title: 'Fred C. Phillips Founds F.C. Phillips, Inc. (Golf Spikes)',
      text: 'On December 16, 1911, machinist Fred C. Phillips launches F.C. Phillips, Inc. in Stoughton, MA — famous for "The Spike of Champions" removable steel golf spikes, operating for 108+ years until 2020.',
      branch: 'wormelle',
      personIds: ['frederick-phillips']
    },
    {
      id: 'tl-flying-bridge-1958',
      year: '1958',
      sortYear: 1958,
      title: 'Wormelle Family Builds The Flying Bridge Restaurant',
      text: 'Frederick Walter Wormelle Jr. and Beatrice (Phillips) Wormelle build the iconic Flying Bridge Restaurant on Falmouth Harbor, Cape Cod, alongside operating Falmouth Marine Railways.',
      branch: 'wormelle',
      personIds: ['frederick-wormelle-jr', 'beatrice-phillips']
    }
  ]);

  // =========================================================================
  // 4. SAMUEL LANG'S ANCESTRYDNA DATA (Exact percentages summing to 100%)
  // =========================================================================
  D.dna = {
    subjectId: 'samuel-lang',
    totalCheck: 100,
    groups: [
      {
        name: 'Western Europe',
        pct: 45,
        regions: [
          {
            id: 'dna-bavaria-austria',
            name: 'Bavaria & Western Austria',
            pct: 15,
            note: 'Anchored by Austrian-born Josephina Dorigelie (b. Nov. 1, 1863 Austria — Historic Austrian Tyrol/Trentino) & Zornheim/Nieder-Olm Plattner lines, plus paternal German roots via Mathias J. Fischer Sr. (Germany) and Ella Amelia Haas.',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'muriel-fischer',
              'mathias-fischer', 'mathias-fischer-sr', 'ella-haas', 'beth-moag', 'joan-swanson-moag',
              'josephine-plattner', 'henry-plattner', 'josephine-dorigalie',
              'phillip-plattner-ii', 'amalia-schlussel-plattner'
            ]
          },
          {
            id: 'dna-nw-germany',
            name: 'Northwestern Germany',
            pct: 15,
            note: 'Backed by Allendorf an der Lumda (Hesse) Muhly & Lang lines, Elberfeld (Wuppertal) Johanna Carolina Klotz, Bierfeld/Trier Weber–Simon & Bies lines, Zornheim/Nieder-Olm Plattners, and Mathias J. Fischer Sr. (Germany).',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
              'charles-conrad-lang', 'j-carl-lang', 'caroline-muhly-lang', 'eberhard-muhly',
              'johanna-carolina-klotz', 'johann-christoph-muhly', 'anna-catharina-stroh',
              'johann-anton-muhly', 'anna-sabine-pickhardt',
              'elizabeth-kratz', 'genevieve-koenig', 'frederick-koenig', 'genevieve-koenig-sr',
              'mara-donovan', 'muriel-fischer', 'mathias-fischer', 'mathias-fischer-sr', 'ella-haas',
              'beth-moag', 'john-a-moag-sr', 'marie-weber', 'joseph-weber', 'ida-bies',
              'matthew-weber', 'anna-maria-simon', 'jacob-simon-bierfeld', 'gertrudis-reisdorf',
              'peter-bies', 'henry-plattner', 'phillip-plattner-ii', 'amalia-schlussel-plattner'
            ]
          },
          {
            id: 'dna-belgium',
            name: 'Belgium',
            pct: 5,
            note: 'Border-region overlap with Trier (Matthew S. Weber), Bierfeld/Saarland (Anna Maria Simon), and Saarlouis/Alsace-Lorraine (Ida Louise Bies & mother Mary Sturzel).',
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'marie-weber', 'ida-bies', 'joseph-weber',
              'matthew-weber', 'anna-maria-simon', 'peter-bies', 'mary-sturzel-bies'
            ]
          },
          {
            id: 'dna-ne-germany',
            name: 'Northeastern Germany',
            pct: 4,
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
              'charles-conrad-lang', 'elizabeth-kratz', 'beth-moag', 'john-a-moag-sr',
              'marie-weber', 'joseph-weber'
            ]
          },
          {
            id: 'dna-france',
            name: 'France · Alsace-Lorraine (Mary Sturzel)',
            pct: 2,
            note: 'Corroborated by primary 1943 Illinois death record naming Alsace-Lorraine-born Mary Sturzel (mother of Ida Louise Bies), alongside adjacent Saarland/Trier border roots.',
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'marie-weber', 'ida-bies', 'joseph-weber',
              'peter-bies', 'mary-sturzel-bies', 'matthew-weber', 'anna-maria-simon'
            ]
          },
          {
            id: 'dna-switzerland',
            name: 'Switzerland',
            pct: 2,
            note: 'Alpine overlap via Austrian-born Josephina Dorigelie (Nov. 1, 1863 – June 21, 1916; Historic Austrian Tyrol/Trentino).',
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'josephine-plattner',
              'henry-plattner', 'josephine-dorigalie'
            ]
          },
          {
            id: 'dna-netherlands',
            name: 'The Netherlands',
            pct: 2,
            note: 'Low-Countries / Rhineland border overlap across Elberfeld (Wuppertal), Hesse, and Trier–Saarland German lines (earlier Naomi DeGraw lead ruled out by 1910 Manhattan Census).',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
              'charles-conrad-lang', 'caroline-muhly-lang', 'johanna-carolina-klotz',
              'beth-moag', 'john-a-moag-sr', 'marie-weber', 'joseph-weber', 'ida-bies',
              'matthew-weber', 'anna-maria-simon'
            ]
          }
        ]
      },
      {
        name: 'Celtic & Gaelic',
        pct: 23,
        regions: [
          {
            id: 'dna-munster',
            name: 'Munster, Ireland',
            pct: 6,
            note: 'Dual-sided Munster heritage via confirmed Frank Timothy Donovan (b. 1884 MA) × Margaret Charlotte "Lottie" O’Donnell (daughter of Irish-born Robert O’Donnell) and maternal Mary Ann Clancy (daughter of Irish-born John Clancy & Ann McFarlane).',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
              'frank-donovan-1884', 'lotti-odonnell', 'robert-odonnell',
              'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'mary-clancy',
              'john-clancy', 'ann-mcfarlane-clancy', 'thomas-clancy', 'ann-dolan-clancy',
              'john-mcfarlane', 'mary-mchugh-mcfarlane'
            ]
          },
          {
            id: 'dna-wales',
            name: 'Southern Wales · Proven (Jones & Phillips)',
            pct: 5,
            note: '100% proven by primary record: Isobelle Rachel (Jones) Moag’s Aug. 25, 1930 Michigan Death Certificate names both parents as born in Wales — Benjamin Jones (Wales) & Phoebe Phillips (Wales)!',
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'stewart-moag-1871',
              'isobelle-jones-moag', 'benjamin-jones-wales', 'phoebe-phillips-wales'
            ]
          },
          {
            id: 'dna-ulster',
            name: 'Ulster, Ireland',
            pct: 5,
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'john-andrew-moag',
              'stewart-moag-1871', 'andrew-moag', 'stuart-moag-ireland', 'margaret-smith-moag',
              'stewart-moag-1823', 'john-moag-ballycrune',
              'stewart-moag-1783', 'john-moag-1747', 'mary-petticrew', 'john-moak-carr'
            ]
          },
          {
            id: 'dna-leinster',
            name: 'Leinster, Ireland',
            pct: 3,
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
              'frank-donovan-1884', 'lotti-odonnell', 'robert-odonnell',
              'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'mary-clancy',
              'john-clancy', 'ann-mcfarlane-clancy'
            ]
          },
          {
            id: 'dna-scotland',
            name: 'Scotland (Lowlands 3% · NE Scotland 1%)',
            pct: 4,
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'john-andrew-moag',
              'stewart-moag-1871', 'andrew-moag', 'stuart-moag-ireland', 'margaret-smith-moag',
              'stewart-moag-1823', 'john-moag-ballycrune',
              'stewart-moag-1783', 'john-moag-1747', 'mary-petticrew', 'john-moak-carr'
            ]
          }
        ]
      },
      {
        name: 'Nordic',
        pct: 17,
        regions: [
          {
            id: 'dna-norway',
            name: 'Norway',
            pct: 15,
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'vernon-swanson',
              'svenson-norway', 'carrie-norway'
            ]
          },
          {
            id: 'dna-denmark',
            name: 'Denmark',
            pct: 2,
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'vernon-swanson',
              'svenson-norway', 'carrie-norway'
            ]
          }
        ]
      },
      {
        name: 'Italy',
        pct: 6,
        regions: [
          {
            id: 'dna-n-italy',
            name: 'Northern Italy (NE Italy 3% · NW Italy 3%)',
            pct: 6,
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'josephine-plattner',
              'josephine-dorigalie', 'henry-plattner'
            ]
          }
        ]
      },
      {
        name: 'England',
        pct: 5,
        regions: [
          {
            id: 'dna-england',
            name: 'England (SE England 4% · N. England 1%)',
            pct: 5,
            note: 'British Isles heritage across Sarah J. Mayfield (mother of Lottie O’Donnell), Maryland-born Louise Draeger (mother of Mathias J. Fischer), and Anglo-Welsh border overlap from Welsh-born Benjamin Jones & Phoebe Phillips.',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
              'lotti-odonnell', 'sarah-mayfield', 'mathias-fischer', 'louise-draeger',
              'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'stewart-moag-1871',
              'isobelle-jones-moag', 'benjamin-jones-wales', 'phoebe-phillips-wales'
            ]
          }
        ]
      },
      {
        name: 'Central & Eastern Europe',
        pct: 4,
        regions: [
          {
            id: 'dna-central-east',
            name: 'W. Carpathian Basin 2% · W. Czechia 2%',
            pct: 4,
            note: 'Central European overlap across Austrian-born Josephina Dorigelie (1863–1916) and paternal German-American Fischer/Haas lines (note: primary NYC/PA records proved Mathias J. Fischer was NYC-born to Mathias J. Fischer Sr. [Germany] & Louise Draeger [MD], retracting earlier Vienna speculation).',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'muriel-fischer',
              'mathias-fischer', 'mathias-fischer-sr', 'ella-haas', 'beth-moag', 'joan-swanson-moag',
              'josephine-plattner', 'josephine-dorigalie'
            ]
          }
        ]
      }
    ],
    journeys: [
      {
        id: 'journey-hesse',
        title: 'Baden-Württemberg & Hesse',
        subregions: [
          'Southern Rhineland-Palatinate, Hesse & Western Thuringia'
        ],
        branchOwner: 'Paternal · Muhly & Lang (Baltimore Lutheran)',
        summary: 'Verified directly via Eberhard Muhly (b. 1801, Allendorf an der Lumda, Hesse-Darmstadt; traced back to 1748 Johann Anton Muhly via OFB Rabenau & OFB Baltimore) and Charles John Lang (1830–1880, Hesse-Darmstadt, confirmed by 1860 & 1880 Baltimore Censuses with Eberhard Muhly age 79 in household), alongside Baltimore Koenig–Kummer roots and Zornheim/Nieder-Olm Rheinhessen Plattners.',
        personIds: [
          'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
          'charles-conrad-lang', 'j-carl-lang', 'caroline-muhly-lang', 'eberhard-muhly',
          'johann-christoph-muhly', 'anna-catharina-stroh', 'johann-anton-muhly',
          'anna-sabine-pickhardt', 'elizabeth-kratz', 'genevieve-koenig', 'frederick-koenig',
          'henry-plattner', 'phillip-plattner-ii', 'amalia-schlussel-plattner'
        ]
      },
      {
        id: 'journey-munster',
        title: 'Munster, Ireland',
        subregions: [
          'North Kerry & North Cork'
        ],
        branchOwner: 'Paternal Donovan & Maternal Mary Ann Clancy',
        summary: 'Dual-sided Munster heritage: paternal Donovan (West Cork Ó Donnabháin sept) via verified Pathé News VP / American Heritage author Frank Robert Donovan (1906–1975) and his 1910 Manhattan Census-proven parents Frank Timothy Donovan (b. 1884 MA) & Margaret Charlotte "Lottie" O’Donnell (daughter of Irish-born Robert O’Donnell & Sarah J. Mayfield — definitively ruling out the earlier John Q. Donovan × Naomi DeGraw lead), plus maternal Mary Ann Clancy (1874–1954, daughter of Irish-born John Clancy & Ann McFarlane).',
        personIds: [
          'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
          'frank-donovan-1884', 'lotti-odonnell', 'robert-odonnell', 'sarah-mayfield',
          'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'mary-clancy',
          'john-clancy', 'ann-mcfarlane-clancy', 'thomas-clancy', 'ann-dolan-clancy',
          'john-mcfarlane', 'mary-mchugh-mcfarlane'
        ]
      },
      {
        id: 'journey-norway',
        title: 'Southern & Southwestern Norway',
        subregions: [
          'Telemark & Aust-Agder',
          'Bygland & Valle (Setesdal)',
          'Vest-Agder & Aust-Agder'
        ],
        branchOwner: 'Maternal · Swanson / Svenson (Chicago)',
        summary: '15% Norway + 2% Denmark (classic Skagerrak overlap) fits one fully Southern Norwegian great-grandfather — Vernon Swanson (1898–1973), son of Norwegian-born Carrie Svenson/Swenson (b. Feb. 1866 Norway, immig. 1882; verified in 1900 & 1910 Chicago Censuses).',
        personIds: [
          'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'vernon-swanson',
          'svenson-norway', 'carrie-norway'
        ]
      },
      {
        id: 'journey-saarland',
        title: 'The Rhineland → Saarland',
        subregions: [
          'Saarland State, Germany',
          'Trier to Saarlouis, Germany',
          'Gusenburg to Hemmersdorf, Germany'
        ],
        branchOwner: 'Maternal · Anna Maria Simon (Bierfeld), Matthew Weber (Trier) & Ida Bies',
        summary: '100% primary-source bullseye! The 1826 civil birth register of Otzenhausen (Kreis Trier, Act #130) proves maternal ancestor Anna Maria Simon was born Nov. 21, 1826 in Bierfeld, Saarland — just 3 miles from Gusenburg, dead-center inside this Gusenburg-to-Hemmersdorf corridor! Daughter of nail smith (Nagelschmied) Jacob Simon & Gertrudis Reisdorf, she married Trier-born Matthew S. Weber (1824–1892). Their son Joseph B. Weber married Ida Louise Bies (daughter of Peter Bies [Germany] & Alsace-Lorraine-born Mary Sturzel, corroborating 2% France & 5% Belgium) — while on the adjacent Moag branch, Isobelle Rachel (Jones) Moag’s 1930 MI Death Cert 100% proves 5% Southern Wales via Welsh-born parents Benjamin Jones & Phoebe Phillips.',
        personIds: [
          'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'marie-weber', 'ida-bies', 'joseph-weber',
          'matthew-weber', 'anna-maria-simon', 'jacob-simon-bierfeld', 'gertrudis-reisdorf',
          'peter-bies', 'mary-sturzel-bies'
        ]
      }
    ]
  };

  // =========================================================================
  // 5. VIEW PRESETS (5 clean presets using exact canonical IDs)
  // =========================================================================
  D.presets = [
    {
      id: 'core',
      label: 'Core Tree (Samuel Lang)',
      description: 'Clean 4-generation starting view (Samuel, Caroline, siblings, parents, 4 grandparents & 8 great-grandparents) — click +N on any card to expand deeper.',
      focusId: 'samuel-lang',
      visibleIds: [
        'brooke-lang', 'cara-lang', 'meaghy-lang', 'michael-lang-jr', 'samuel-lang', 'caroline-bryant',
        'michael-allen-lang', 'beth-moag',
        'robert-a-lang', 'mara-donovan', 'john-a-moag-sr', 'joan-swanson-moag',
        'charles-g-lang', 'genevieve-koenig', 'frank-robert-donovan', 'muriel-fischer',
        'john-andrew-moag', 'marie-weber', 'vernon-swanson', 'josephine-plattner'
      ]
    },
    {
      id: 'paternal',
      label: 'Paternal Deep (Lang · Muhly · Donovan · Fischer)',
      description: 'Full paternal ancestry to 1748 Allendorf/Hesse (Muhly & Lang), plus Bud Lang, Lou Dudrow, Rockette Joan Orner, Mathias Fischer & Ella Haas.',
      focusId: 'michael-allen-lang',
      visibleIds: [
        'brooke-lang', 'cara-lang', 'meaghy-lang', 'michael-lang-jr', 'samuel-lang',
        'michael-allen-lang', 'kathryn-asam', 'beth-moag',
        'robert-a-lang', 'mara-donovan', 'lou-dudrow',
        'charles-e-lang', 'charlotte-lang-downey', 'elizabeth-mary-lang',
        'robert-donovan-1928', 'muriel-donovan-1929',
        'charles-g-lang', 'genevieve-koenig', 'frank-robert-donovan',
        'gwendolyn-joan-orner', 'muriel-fischer', 'don-richard-dayhoff',
        'charles-conrad-lang', 'elizabeth-kratz', 'frederick-koenig', 'genevieve-koenig-sr',
        'frank-donovan-1884', 'lotti-odonnell',
        'mathias-fischer', 'ella-haas',
        'robert-odonnell', 'sarah-mayfield', 'mathias-fischer-sr', 'louise-draeger',
        'j-carl-lang', 'caroline-muhly-lang', 'christian-muhly', 'sonny-muhly',
        'eberhard-muhly', 'johanna-carolina-klotz', 'louisa-eitel',
        'johann-christoph-muhly', 'anna-catharina-stroh',
        'johann-anton-muhly', 'anna-sabine-pickhardt'
      ]
    },
    {
      id: 'maternal',
      label: 'Maternal Deep (Moag · Weber · Swanson · Plattner)',
      description: 'Full maternal ancestry to 1826 Bierfeld Saarland (Anna Maria Simon), Welsh-born Jones/Phillips (5% Wales), Alsace-Lorraine Mary Sturzel (2% France), Zornheim/Nieder-Olm Plattners, Setesdal Norway & pre-1738 Co. Down.',
      focusId: 'beth-moag',
      visibleIds: [
        'brooke-lang', 'cara-lang', 'meaghy-lang', 'michael-lang-jr', 'samuel-lang',
        'beth-moag', 'michael-allen-lang',
        'john-a-moag-jr', 'jennifer-moag-black', 'tony-moag', 'gavin-moag', 'brendan-moag',
        'john-a-moag-sr', 'joan-swanson-moag', 'prof-joseph-stewart-moag', 'james-moag',
        'john-andrew-moag', 'beatrice-flemming', 'edwin-stewart-moag', 'marie-weber',
        'vernon-swanson', 'josephine-plattner', 'martin-robert-plattner', 'henry-john-plattner',
        'stewart-moag-1871', 'mary-clancy', 'joseph-weber', 'ida-bies',
        'svenson-norway', 'carrie-norway', 'henry-plattner', 'josephine-dorigalie', 'elder-martin-plattner',
        'andrew-moag', 'isobelle-jones-moag', 'john-clancy', 'ann-mcfarlane-clancy',
        'matthew-weber', 'anna-maria-simon', 'peter-bies', 'mary-sturzel-bies',
        'phillip-plattner-ii', 'amalia-schlussel-plattner',
        'stuart-moag-ireland', 'margaret-smith-moag', 'benjamin-jones-wales', 'phoebe-phillips-wales',
        'thomas-clancy', 'ann-dolan-clancy', 'john-mcfarlane', 'mary-mchugh-mcfarlane',
        'jacob-simon-bierfeld', 'gertrudis-reisdorf',
        'stewart-moag-1823',
        'stewart-moag-1783', 'john-moag-ballycrune',
        'john-moag-1747', 'mary-petticrew',
        'john-moak-carr'
      ]
    },
    {
      id: 'nacios',
      label: 'Meaghy & James Nacios Tree',
      description: 'Ceres, Odin & Nova with Meaghy & James Nacios, connecting Michael/Beth and Edward/Gail to Gen 5 Wormelle–Lawley–Dalton–Bradbury–Pratt (Mayflower/1623 Plymouth) & Scranton Pendel lines — click +2 on Isabella Kelly or William Dalton to unfold Loyalist Gen 6–7.',
      focusId: 'meaghy-lang',
      visibleIds: [
        'ceres-nacios', 'odin-nacios', 'nova-nacios',
        'brooke-lang', 'cara-lang', 'michael-lang-jr', 'samuel-lang', 'meaghy-lang', 'james-nacios',
        'michael-allen-lang', 'beth-moag', 'edward-nacios', 'gail-wormelle',
        'frederick-wormelle-jr', 'beatrice-phillips', 'william-nacios-jr', 'julia-sakosky', 'mary-visotski',
        'frederick-wormelle-sr', 'edith-dalton', 'frederick-phillips', 'ethel-pratt',
        'william-nacios-sr', 'mary-domislawska', 'michael-sakosky', 'theresa-pendel',
        'william-wormell', 'elizabeth-lawley', 'walter-dalton', 'emma-bradbury',
        'moses-phillips', 'viola-hall', 'george-pratt', 'carrie-pierce',
        'john-joseph-pendel-sr', 'mary-fletcher',
        'charles-wormell', 'anna-wormell', 'james-lawley', 'isabella-kelly',
        'william-dalton', 'mary-ann-noble', 'william-bradbury', 'emma-beasley',
        'allen-pratt', 'oriann-lawrence'
      ]
    },
    {
      id: 'bryant-core',
      label: 'Caroline Core (Bryant · Herring · Powell · Morris)',
      description: 'Clean 4-generation starting tree for Caroline "Carter" Bryant (with Samuel Lang, brothers Rustin & Freddy, parents Ric & Margaret, 4 grandparents & great-grandparents) — click +N on any card to unfold colonial & historic branches.',
      focusId: 'caroline-bryant',
      visibleIds: [
        'samuel-lang', 'caroline-bryant', 'rustin-bryant', 'jack-bryant',
        'ric-bryant', 'margaret-powell-bryant',
        'fred-bryant-iii', 'mary-herring-bryant', 'philip-noble-powell', 'margie-morris-powell',
        'fred-bryant-jr', 'martha-wooten-bryant', 'odie-boone-herring', 'mary-pride-harris-herring',
        'noble-cilley-powell', 'mary-wilkins-rustin', 'owen-morris-sr', 'priscilla-spalding-morris'
      ]
    },
    {
      id: 'bryant-deep',
      label: 'Bryant & Powell Deep (to 1630s CT & NYC Founders)',
      description: 'Full Caroline Bryant heritage — 3 Blessings Tree Farm, Marion SC aviators (Glenn L. Martin Chief Test Pilot), Sampson County NC Revolutionary gun factory & Civil War POW, Bishop Noble C. Powell, 1908 Omaha Rustin mystery, Amistad shelterer Maj. Timothy Cowles, Rev. Thomas Hooker & Capt. Thomas Willett.',
      focusId: 'caroline-bryant',
      visibleIds: [
        'samuel-lang', 'caroline-bryant', 'rustin-bryant', 'jack-bryant',
        'ric-bryant', 'margaret-powell-bryant', 'missy-powell-adams', 'noby-powell', 'molly-powell-finney',
        'fred-bryant-iii', 'mary-herring-bryant', 'abbie-herring-rose', 'alan-m-rose', 'bud-herring', 'barbara-herring-thompson',
        'philip-noble-powell', 'thomas-hooker-powell', 'margie-morris-powell', 'owen-morris-jr', 'kathy-morris-loomis', 'bob-loomis',
        'fred-bryant-jr', 'martha-wooten-bryant', 'ralph-sherwood-bryant', 'malcolm-m-bryant',
        'odie-boone-herring', 'mary-pride-harris-herring', 'janie-herring-fisher', 'isoline-herring-griffin',
        'noble-cilley-powell', 'mary-wilkins-rustin', 'jennette-how-rustin', 'owen-morris-sr', 'priscilla-spalding-morris',
        'frederick-morse-bryant-i', 'lillie-stokes-mcmillan',
        'adrian-herring', 'rosa-myrtle-herring',
        'benjamin-shelley-powell', 'mary-whitman-powell',
        'frederick-rustin', 'grace-frances-how', 'henry-b-rustin',
        'thomas-owen-morris-jr', 'addie-glenn-morris',
        'ferdinand-davis-bryant', 'mary-glenn-morse', 'sidney-e-mcmillan', 'adelaide-sherwood-mcmillan',
        'owen-lafayette-herring', 'sarah-caroline-boykin',
        'joseph-boon-herring', 'emily-jane-underwood', 'rufus-king-herring-i', 'troy-isaiah-herring', 'rufus-geddie-herring',
        'seymour-h-powell', 'josephine-judson-rice', 'james-kast-whitman-sr', 'mary-brown-mccall',
        'charles-bradley-rustin', 'mary-elizabeth-wilkins', 'george-calvin-how', 'frances-hooker-seeley',
        'stephen-d-bryant', 'martha-price',
        'joseph-herring', 'elizabeth-ann-mcphail', 'jacob-underwood', 'mary-jane-parker',
        'seymour-powell-jr', 'martha-ursula-cowling', 'daniel-whitman', 'sarah-kast',
        'james-rustin', 'sarah-louise-dickerman', 'raymond-hoyt-seeley', 'catharine-lucina-cowles',
        'william-h-bryant', 'rebecca-miller',
        'jonathan-bruce-herring-i', 'bathsheba-sessions', 'duncan-campbell-mcphail', 'pheroba-warren', 'josiah-underwood', 'sabra-royal',
        'seymour-powell-sr', 'zachariah-whitman-ii', 'elizabeth-gates', 'philip-godfrid-kast', 'sarah-mchard',
        'simeon-dickerman', 'timothy-cowles', 'catherine-deming',
        'jesse-bryant', 'mourning-nancy-smith',
        'richard-herring', 'sarah-meredith-andrews', 'isaiah-warren-i', 'thomas-underwood', 'sarah-sally-thornton',
        'deacon-john-whitman-1688', 'margaret-clark', 'isaac-dickerman', 'sybil-sperry', 'isaac-cowles', 'lucina-hooker',
        'john-herring-jr', 'rebecca-loftin', 'thomas-thornton-ii',
        'zachariah-whitman-1644', 'sarah-alcock', 'roger-hooker', 'anna-kellogg',
        'deacon-john-whitman-1602', 'hon-john-hooker', 'abigail-stanley',
        'rev-samuel-hooker', 'mary-willett',
        'rev-thomas-hooker', 'capt-thomas-willett', 'mary-browne'
      ]
    },
    {
      id: 'all',
      label: 'Full Family Atlas',
      description: 'Every verified ancestor, sibling, candidate bridge, and extended family branch across all generations.',
      focusId: 'samuel-lang',
      visibleIds: 'ALL'
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
