(function (global) {
  'use strict';

  const D = global.FAMILY_DATA;
  if (!D) {
    throw new Error('FAMILY_DATA must be initialized by data/schema.js before data/nacios-dna.js');
  }

  // =========================================================================
  // 1. NACIOS & WORMELLE / PHILLIPS / DALTON / PRATT PEOPLE (27 people)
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
      dates: 'b. July 19, 1883',
      birthYear: 1883,
      birthPlace: 'Stoughton, MA',
      branch: 'wormelle',
      generation: 3,
      status: 'verified',
      tagline: 'One of 12 surviving Pratt children featured in a 1903 Boston Globe profile',
      summary: 'Born July 19, 1883 in Stoughton, Norfolk County, Massachusetts, seventh of twelve surviving children of Civil War veteran and Stoughton Selectmen Chair George William Pratt and Clara Isabelle "Carrie" Pierce. Married Stoughton manufacturer Fred C. Phillips on July 18, 1914.',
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
      summary: 'Born July 1, 1848 in North Sydney, Cape Breton, Nova Scotia, Canada, daughter of James Lawley and Isabella (Elizabeth) Musgrave. Married Prussian-born mariner William Charles Wormell in Boston on August 22, 1867; mother of six children (Isabella, Maud, Grace, Blanche, Avard Lawley, and Charles Frederick William); died November 8, 1921 in Winthrop, Massachusetts.',
      tidbits: [
        {
          title: 'Surname Echoed Across Generations',
          text: 'Her Cape Breton maiden name Lawley was passed as a middle name to both her son Avard Lawley Wormell (1878) and her great-grandson James Lawley Wormelle.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Elizabeth Rachel Lawley Profile (WikiTree)', url: 'https://www.wikitree.com/' }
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
      dates: 'b. c. 1859',
      birthYear: 1859,
      birthPlace: 'Bedworth, Warwickshire, England',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Warwickshire native who crossed the Atlantic with a 9-month-old infant',
      summary: 'Born circa 1859 in Bedworth, Warwickshire, England (near the Leicestershire border). Married Walter Dalton in England and sailed to Massachusetts with their nine-month-old daughter Edith Emily around early 1885, settling in Brockton.',
      tidbits: [
        {
          title: 'Birthplace Precision',
          text: 'The chart lists "Warwick, England" — referring to the county of Warwickshire; Dalton Genealogical Society records pinpoint the specific town of Bedworth, Warwickshire.',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Chart says "Warwick, England"; verified as Bedworth, Warwickshire, England.',
      sources: [
        { label: 'Daltons in History (Dalton Genealogical Society)', url: 'https://www.daltongenealogicalsociety.org/' }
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
      summary: 'Born July 10, 1843 in Chelsea, Massachusetts; lineal descendant of 1623 Plymouth Colony settler Phineas Pratt. Served in Company H, 43rd Massachusetts Infantry during the Civil War, married Clara Isabelle "Carrie" Pierce in May 1868, moved to Stoughton in 1878, and served as Chairman of the Board of Selectmen, G.A.R. adjutant, and President of the Stoughton Historical Society (1922–1927).',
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
    }
  ]);

  // =========================================================================
  // 2. EDGES (35 edges — stitches cleanly to meaghy-lang in data/paternal.js)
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
    { from: 'theresa-pendel', to: 'mary-visotski', type: 'parent' }
  ]);

  // =========================================================================
  // 3. TIMELINE MILESTONES (Nacios / Wormelle / Phillips / Pratt)
  // =========================================================================
  D.addTimeline([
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
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'muriel-fischer',
              'mathias-fischer', 'ella-haas', 'beth-moag', 'joan-swanson-moag',
              'josephine-plattner', 'henry-plattner', 'josephine-dorigalie'
            ]
          },
          {
            id: 'dna-nw-germany',
            name: 'Northwestern Germany',
            pct: 15,
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
              'charles-conrad-lang', 'j-carl-lang', 'caroline-muhly-lang', 'eberhard-muhly',
              'johanna-carolina-klotz', 'johann-christoph-muhly', 'anna-catharina-stroh',
              'elizabeth-kratz', 'genevieve-koenig', 'frederick-koenig', 'genevieve-koenig-sr',
              'beth-moag', 'john-a-moag-sr', 'marie-weber', 'joseph-weber', 'ida-bies'
            ]
          },
          {
            id: 'dna-belgium',
            name: 'Belgium',
            pct: 5,
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'marie-weber', 'ida-bies', 'joseph-weber'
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
            name: 'France',
            pct: 2,
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'marie-weber', 'ida-bies', 'joseph-weber'
            ]
          },
          {
            id: 'dna-switzerland',
            name: 'Switzerland',
            pct: 2,
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'josephine-plattner',
              'henry-plattner', 'josephine-dorigalie'
            ]
          },
          {
            id: 'dna-netherlands',
            name: 'The Netherlands',
            pct: 2,
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan', 'naomi-degraw'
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
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
              'john-q-donovan', 'frank-donovan-1884', 'beth-moag', 'john-a-moag-sr',
              'john-andrew-moag', 'mary-clancy'
            ]
          },
          {
            id: 'dna-wales',
            name: 'Southern Wales',
            pct: 5,
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'stewart-moag-1871'
            ]
          },
          {
            id: 'dna-ulster',
            name: 'Ulster, Ireland',
            pct: 5,
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'john-andrew-moag',
              'stewart-moag-1871', 'stewart-moag-1823', 'john-moag-ballycrune',
              'stewart-moag-1783', 'john-moag-1747', 'mary-petticrew'
            ]
          },
          {
            id: 'dna-leinster',
            name: 'Leinster, Ireland',
            pct: 3,
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
              'john-q-donovan', 'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'mary-clancy'
            ]
          },
          {
            id: 'dna-scotland',
            name: 'Scotland (Lowlands 3% · NE Scotland 1%)',
            pct: 4,
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'john-andrew-moag',
              'stewart-moag-1871', 'stewart-moag-1823', 'john-moag-ballycrune',
              'stewart-moag-1783', 'john-moag-1747', 'mary-petticrew'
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
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan', 'naomi-degraw'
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
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'muriel-fischer',
              'mathias-fischer', 'ella-haas'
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
        summary: 'Verified directly via Eberhard Muhly (b. 1801, Allendorf an der Lumda, Hesse-Darmstadt; OFB Rabenau & OFB Baltimore) and strongly supported by the 1870 Baltimore Ward 17 census lead for Charles/J. Carl Lang (HDAR, Hesse-Darmstadt) plus adjacent 15th Ward Koenig father candidate Frederic Koenig (HCAS, Hesse-Cassel).',
        personIds: [
          'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
          'charles-conrad-lang', 'j-carl-lang', 'caroline-muhly-lang', 'eberhard-muhly',
          'johann-christoph-muhly', 'anna-catharina-stroh', 'elizabeth-kratz',
          'genevieve-koenig', 'frederick-koenig'
        ]
      },
      {
        id: 'journey-munster',
        title: 'Munster, Ireland',
        subregions: [
          'North Kerry & North Cork'
        ],
        branchOwner: 'Paternal Donovan & Maternal Mary Clancy',
        summary: 'Dual-sided Munster heritage: paternal Donovan (West Cork Ó Donnabháin sept) via Frank Robert Donovan & Mara Donovan, plus maternal Mary Clancy (Clare/Thomond sept spilling into N. Kerry & N. Cork). Zero Donegal DNA weakens Lotti O’Donnell while 2% Netherlands + 5% England supports colonial NY/NJ Dutch Naomi DeGraw.',
        personIds: [
          'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
          'john-q-donovan', 'frank-donovan-1884', 'beth-moag', 'john-a-moag-sr',
          'john-andrew-moag', 'mary-clancy'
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
        summary: '15% Norway + 2% Denmark (classic Skagerrak overlap) fits one fully Southern Norwegian great-grandfather — Vernon Swanson, son of Svenson & Carrie (b. ~1866 Norway, peak year of Setesdal’s Amerikafeber migration from Bygland & Valle to Chicago).',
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
        branchOwner: 'Maternal · Ida Bies & Joseph Weber (Chicago Catholic)',
        summary: 'All paternal Baltimore Lutheran lines checked negative in Saarland/Hochwald OFBs. Instead, Ida Bies’s uncommon surname peaks in Landkreis Saarlouis (Nalbach, Piesbach, Bilsdorf, Roden) — ~7 mi E of Hemmersdorf and ~17 mi SW of Gusenburg, dead-center inside this Catholic border corridor (also explaining Belgium 5% & France 2%).',
        personIds: [
          'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'marie-weber', 'ida-bies', 'joseph-weber'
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
      description: 'Clean 4-generation starting view (Samuel, all 4 siblings, parents, 4 grandparents & 8 great-grandparents) — click +N on any card to expand deeper.',
      focusId: 'samuel-lang',
      visibleIds: [
        'brooke-lang', 'cara-lang', 'meaghy-lang', 'michael-lang-jr', 'samuel-lang',
        'michael-allen-lang', 'beth-moag',
        'robert-a-lang', 'mara-donovan', 'john-a-moag-sr', 'joan-swanson-moag',
        'charles-g-lang', 'genevieve-koenig', 'frank-robert-donovan', 'muriel-fischer',
        'john-andrew-moag', 'marie-weber', 'vernon-swanson', 'josephine-plattner'
      ]
    },
    {
      id: 'paternal',
      label: 'Paternal Deep (Lang · Muhly · Donovan · Fischer)',
      description: 'Full paternal ancestry to 1801 Allendorf/Hesse (Muhly & Lang), plus Bud Lang, Lou Dudrow, Rockette Joan Orner, Mathias Fischer & Ella Haas.',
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
        'john-q-donovan', 'naomi-degraw', 'frank-donovan-1884', 'lotti-odonnell',
        'mathias-fischer', 'ella-haas',
        'j-carl-lang', 'caroline-muhly-lang', 'christian-muhly', 'sonny-muhly',
        'eberhard-muhly', 'johanna-carolina-klotz', 'louisa-eitel',
        'johann-christoph-muhly', 'anna-catharina-stroh'
      ]
    },
    {
      id: 'maternal',
      label: 'Maternal Deep (Moag · Weber · Swanson · Plattner)',
      description: 'Full maternal ancestry to 1747 Ballymurphy Co. Down, Setesdal Norway, Saarlouis Ida Bies, Tyrol Plattner/Dorigalie, Baltimore Moag siblings, Prof. Joseph Moag & WWI Plattners.',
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
        'stewart-moag-1823',
        'stewart-moag-1783', 'john-moag-ballycrune',
        'john-moag-1747', 'mary-petticrew'
      ]
    },
    {
      id: 'nacios',
      label: 'Meaghy & James Nacios Tree',
      description: 'Ceres, Odin & Nova with Meaghy & James Nacios, connecting Michael/Beth and Edward/Gail to the Wormelle–Phillips–Dalton–Pratt and Scranton Nacios–Sakosky–Pendel lines.',
      focusId: 'meaghy-lang',
      visibleIds: [
        'ceres-nacios', 'odin-nacios', 'nova-nacios',
        'brooke-lang', 'cara-lang', 'michael-lang-jr', 'samuel-lang', 'meaghy-lang', 'james-nacios',
        'michael-allen-lang', 'beth-moag', 'edward-nacios', 'gail-wormelle',
        'frederick-wormelle-jr', 'beatrice-phillips', 'william-nacios-jr', 'julia-sakosky', 'mary-visotski',
        'frederick-wormelle-sr', 'edith-dalton', 'frederick-phillips', 'ethel-pratt',
        'william-nacios-sr', 'mary-domislawska', 'michael-sakosky', 'theresa-pendel',
        'william-wormell', 'elizabeth-lawley', 'walter-dalton', 'emma-bradbury',
        'moses-phillips', 'viola-hall', 'george-pratt', 'carrie-pierce'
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
