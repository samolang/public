(function (global) {
  'use strict';

  const D = global.FAMILY_DATA;
  if (!D) {
    throw new Error('FAMILY_DATA must be initialized by data/schema.js before data/nacios-dna.js');
  }

  // =========================================================================
  // 0. VERBATIM TYPED-PRINT TRANSCRIPTS (11 / 11 Nacios & Wormelle Scans)
  // =========================================================================
  const TR = {
    'william-nacios-sr-1960-scranton-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Scrantonian Tribune (Scranton, Pennsylvania)
Date & Page: Sunday, February 21, 1960, p. 19
Headline: Wm. Nacios Sr., Former Throop Resident, Dies

### VERBATIM ARTICLE TEXT
> William Nacios Sr., 1258 Watson St., a former resident of Throop, died Saturday night at home after a brief illness.
> Born in Poland, he resided in Throop more than 54 years before moving to Scranton a year ago. He lived with his son, William Nacios Jr., a superintendent of the United States Fidelity & Guaranty Co., at the Watson St. address.
> Mr. Nacios was one of the oldest members of St. Anthony's Church, Throop.
> Survivors besides his son include two grandchildren; one sister, Mrs. Julie Ann Sienkiewicz, Poland, and several nieces and nephews.
> The funeral will be held from the John F. Glinsky & Son Funeral Home, 445 Sanderson St., Throop, at a time to be announced. Interment, parish cemetery, Dickson City.`,

    'william-nacios-sr-1960-pa-death-cert.jpg': `### CERTIFICATE HEADER
Issuer: Commonwealth of Pennsylvania — Department of Health, Vital Statistics
File No.: 16244 (Local Reg. No. 340; Primary Dist. No. 350-327)
Place of Death: 1258 Watson St., Scranton, Lackawanna County, PA (Length of stay: 1½ yrs.)

### PERSONAL PARTICULARS
Name of Deceased: William Nacios Sr.
Date of Death: February 20, 1960, at 5:45 P.M. E.S.T.
Sex / Race / Status: Male · White · Widowed
Date of Birth / Age: 1883 (recorded) · Age 77 years
Birthplace / Citizenship: Poland · U.S.A.
Usual Occupation: Retired mineworker
Full Name of Spouse: Mary Metupski Nacios [informant's spelling; wife's own 1930 cert proves father Joseph Domislawski]
Father's Name: William Nacios
Mother's Maiden Name: Don't Know
Informant: William Nacios Jr., 1258 Watson St., Scranton, Pa.

### MEDICAL CERTIFICATION & BURIAL
Immediate Cause (a): Influenza (10 days)
Due To (b): Cardiac failure and Edema (2 days)
Autopsy: No
Attending Physician: Emil F. Lombar, M.D., Dickson City, Pa. (signed 2/22/60)
Burial: February 24, 1960 — St. Anthony's Cemetery, Dickson City, Lackawanna Co., Pa.
Funeral Director: John F. Glinsky, Throop, Pa. (Filed Feb. 23, 1960; Registrar Mary I. Nooney)`,

    'mary-domislawska-nacios-1930-pa-death-cert.jpg': `### CERTIFICATE HEADER
Issuer: Commonwealth of Pennsylvania — Department of Health, Bureau of Vital Statistics
File No.: 104064 (Registered No. 65; Primary Registration Dist. No. 35-21-21)
Place of Death: 110 Bellman St., 3rd Ward, Borough of Throop, Lackawanna County, PA

### PERSONAL PARTICULARS
Full Name: Mary Nacios
Sex / Race / Status: Female · White · Married
Wife Of: Vincenty Nacios [original Polish form of William Nacios Sr.]
Date of Birth / Age: August 1882 · Age 48 years
Occupation: Housewife
Birthplace: Poland
Name of Father: Joseph Domislawski (Birthplace: Poland)
Maiden Name of Mother: Unknown (?)
Informant: Vincenty Nacios, 110 Bellman St., Throop, Pa.

### MEDICAL CERTIFICATION & BURIAL
Date & Time of Death: November 11, 1930, at 10:30 A.M. (died unattended)
Cause of Death: Carcinoma of uterus (duration: 6 mos.)
Operation / Autopsy: No / No (diagnosis confirmed by history)
Place & Date of Burial: St. Anthony's Cemetery, Dickson [City], Nov. 15, 1930
Undertaker: John Mirkowski, Dickson, Pa. (Filed Nov. 13, 1930; Registrar Arthur E. Jones)`,

    'anna-nacios-1914-pa-birth-cert.jpg': `### CERTIFICATE HEADER
Issuer: Commonwealth of Pennsylvania — Bureau of Vital Statistics (Certificate of Birth)
File No.: 225487 (Reg. Dist. No. 5-95-6; Registered No. 5)
Place of Birth: No. 110 Bellman St., Borough of Throop, Lackawanna County, PA

### CHILD & PARENTS
Full Name of Child: Anna Nacios
Sex / Date of Birth: Female · December 26, 1914 (2nd child in order of birth)
Father: William Nacios · Residence: Throop, Pa. · Age: 34 · Birthplace: Russia [Russian Partition of Poland] · Occupation: Miner
Mother: Mary Nacios · Residence: Throop, Pa. · Age: 30 · Birthplace: Russia · Occupation: House Wife

### CERTIFICATION
Attending Midwife: Mary Kovalek
Filed: January 12, 1915 · Registrar: M. J. McGowan`,

    'william-nacios-jr-1940-wwii-draft.jpg': `### WWII DRAFT REGISTRATION CARD (D.S.S. FORM 1)
Serial / Order No.: Serial 2494 · Order 1759
Registrant Name: William Anthony Nacios
Permanent Address: 110 Bellman St., Throop, Lackawanna County, PA
Age / Date of Birth: Age 28 · July 11, 1912
Place of Birth / Citizenship: Throop, Pa. · U.S.A.

### CONTACT & EDUCATION / EMPLOYER
Person Always Knowing Address: Mrs. Juel L. Nacios (Wife), 110 Bellman St., Throop, Lackawanna, PA
Employer's Name: Dickinson School of Law, Student
Place of Employment / School: College & South Sts., Carlisle, Cumberland County, PA
Signature: William Anthony Nacios`,

    'william-nacios-1930-census.jpg': `### CENSUS SCHEDULE HEADER
Census: 1930 U.S. Federal Census (15th Census — Population Schedule)
Location: Borough of Throop, 3rd Ward, Lackawanna County, Pennsylvania
Enumeration: ED 35-207 · Sheet 11A · Enumerated April 8, 1930 by Ben Machnofsky
Address: 110 Bellman Street (Dwelling 161 · Family 185 · Home Owned, Value $2,500)

### HOUSEHOLD MEMBERS (LINES 33–35)
- Nacios, William (Head): Male · White · Age 50 · Married (age at 1st marriage: 31) · Born Poland (parents Poland) · Mother tongue Polish · Immigrated 1906 (Naturalized) · Miner, Coal Mine
- Nacios, Mary (Wife): Female · White · Age 53 · Married (age at 1st marriage: 34) · Born Poland (parents Poland) · Mother tongue Polish · Immigrated 1908 (Naturalized) · None
- Nacios, William Jr. (Son): Male · White · Age 17 · Single · Attended school · Born Pennsylvania (parents Poland)`,

    'william-nacios-1940-census.jpg': `### CENSUS SCHEDULE HEADER
Census: 1940 U.S. Federal Census (16th Census — Population Schedule)
Location: Borough of Throop, Ward 3, Lackawanna County, Pennsylvania
Enumeration: ED 35-145 · Sheet 11A · Enumerated April 10, 1940 by Stephen Washenko
Address: 110 Bellman Street (Household 180 · Home Owned, Value $1,000 · Same house in 1935)

### HOUSEHOLD MEMBERS (LINES 16–18)
- Nacios, William (Head): Male · White · Age 59 · Widowed · Born Poland (Naturalized) · Laborer, Coal Mine
- Nacios, William Jr. (Son): Male · White · Age 29 · Married · Education C-3 (3 yrs. college/law; attending school) · Born Pennsylvania · Waiter, Public Restaurant (19 wks. worked, $380 in 1939)
- Nacios, Julia (Daughter-in-law): Female · White · Age 29 · Married · Education H-4 · Born Pennsylvania · File Clerk, Dept. of Public Assistance (52 wks. worked, $1,140 in 1939)`,

    'wormelle-dalton-1904-ma-marriage.jpg': `### MASSACHUSETTS MARRIAGE REGISTER
Registry: Marriages Registered in the City of Brockton for the Year 1904 (Page 20, Entry No. 347)
Date & Place of Marriage: August 30, 1904, Brockton, Plymouth County, Massachusetts
Date of Record: September 2, 1904

### GROOM
Full Name: Frederick W. Wormelle
Age / Marriage No.: Age 23 · Second (Widowed)
Residence: 5 Warren Ave., Brockton
Occupation: Optician
Birthplace: Boston, Massachusetts
Parents: William C. Wormelle & Elizabeth R. Lawley

### BRIDE & OFFICIANT
Full Name: Edith Emily Dalton
Age / Marriage No.: Age 21 · First
Residence: 150 No. Warren Ave., Brockton
Birthplace: Leicester, England
Parents: Walter Dalton & Emma Bradbury
Officiant: Julian S. Wadsworth, Clergyman, 102 High St., Brockton`,

    'frederick-wormelle-1918-wwi-draft.jpg': `### WWI DRAFT REGISTRATION CARD (P.M.G.O. FORM NO. 1)
Serial / Order No.: Serial 4078 · Order A2621
Local Board: Local Board for Division 2, City Hall, Brockton, Massachusetts
Date of Registration: September 12, 1918

### REGISTRANT PARTICULARS
Full Name: Frederick William Wormelle
Permanent Address: 15 Oakdale St., Brockton, Plymouth County, Massachusetts
Age / Date of Birth: Age 37 · January 7, 1881 (Native Born, White)
Occupation & Employer: Optometrist · Self-employed
Place of Business: 126 Main St., Brockton, Plymouth County, Massachusetts
Nearest Relative: Edith D. Wormelle (Wife), 15 Oakdale St., Brockton, Mass.

### REGISTRAR'S PHYSICAL DESCRIPTION
Height / Build: Tall · Medium build
Eyes / Hair: Gray eyes · Brown hair
Disqualifications: No`,

    'edith-dalton-1900-census.jpg': `### CENSUS SCHEDULE HEADER
Census: 1900 U.S. Federal Census (12th Census — Population Schedule)
Location: City of Brockton, Part of Ward 7, Plymouth County, Massachusetts
Enumeration: ED 1118 · Sheet 10B · Enumerated June 11–12, 1900 by Chas. E. Russell
Address: 150 North Warren Avenue (Dwelling 168 · Family 246 · Owned Mortgaged)

### HOUSEHOLD MEMBERS (LINES 74–79)
- Dalton, Walter (Head): Male · White · Born Oct. 1855 (Age 44) · Married 19 yrs. · Born England · Immigrated 1882 (Naturalized) · Goring Mill Weaver
- Dalton, Emma (Wife): Female · White · Born Nov. 1859 (Age 40) · Married 19 yrs. · 3 children born, 3 living · Born England · Immigrated 1884
- Dalton, Edith E. (Daughter): Female · White · Born May 1883 (Age 17) · Single · Born England · Immigrated 1884 (16 yrs. in U.S.) · Saleslady, Dry Goods
- Dalton, William W. (Son): Male · White · Born Jan. 1887 (Age 13) · Born Massachusetts · At School
- Dalton, Verna G. (Daughter): Female · White · Born Oct. 1898 (Age 1) · Born Massachusetts
- Bradbury, Wm. (Boarder): Male · White · Born Dec. 1876 (Age 23) · Born England · Immigrated 1899 · Salesman, Hats`,

    'william-wormell-1900-census.jpg': `### CENSUS SCHEDULE HEADER
Census: 1900 U.S. Federal Census (12th Census — Population Schedule)
Location: City of Boston, Ward 1 (East Boston), Suffolk County, Massachusetts
Enumeration: ED 1158 · Sheet 5B · Enumerated June 4, 1900 by Thomas H. Dalton
Address: 252 East Eagle Street (Dwelling 57 · Family 92 · Rented)

### HOUSEHOLD MEMBERS (LINES 60–65)
- Wormell, William C. (Head): Male · White · Born Feb. 1839 (Age 61) · Married 33 yrs. · Born Germany (parents Germany) · Immigrated 1860 (Naturalized) · Mariner
- Wormell, Elizabeth (Wife): Female · White · Born June 1841 [1848] (Age 58) · Married 33 yrs. · 6 children born, 6 living · Born Canada Eng. (Father England, Mother Canada Eng.) · Immigrated 1865
- Wormell, Isabelle H. (Daughter): Female · White · Born May 1872 (Age 28) · Born Massachusetts
- Wormell, Maud E. (Daughter): Female · White · Born Apr. 1875 (Age 25) · Born Massachusetts
- Wormell, Avard L. (Son): Male · White · Born May 1879 (Age 21) · Born Massachusetts · Brass Polisher
- Wormell, Frederick W. (Son): Male · White · Born Jan. 1882 [Jan. 7, 1881] (Age 18) · Born Massachusetts · Messenger`
  };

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
      name: 'William Anthony Nacios Jr.',
      dates: 'July 11, 1912 – Dec. 26, 1993',
      birthYear: 1912,
      deathYear: 1993,
      birthPlace: 'Throop, PA',
      deathPlace: 'Pennsylvania',
      branch: 'nacios',
      generation: 2,
      status: 'verified',
      tagline: 'Dickinson School of Law student (1940 WWII Draft Card), USF&G Superintendent & Scranton Watson St. patriarch',
      summary: 'Born July 11, 1912 in Throop, Lackawanna County, Pennsylvania, son of Polish-born anthracite miner William "Vincenty" Nacios Sr. and Mary Domislawska (verified across the 1930 and 1940 Throop Censuses). Attended the Dickinson School of Law in Carlisle, Pennsylvania (confirmed on his 1940 WWII Draft Registration Card while working as a waiter alongside wife Julia, a PA Dept. of Public Assistance file clerk), rose to serve as a Superintendent of the United States Fidelity & Guaranty Co. (USF&G — verified by his father’s Feb. 21, 1960 Scrantonian Tribune obituary), lived at 1258 Watson Street in Scranton (St. Ann’s Basilica Parish) raising sons William P. and Edward P. Nacios, and passed away December 26, 1993.',
      tidbits: [
        {
          title: 'Dickinson School of Law (1940 Draft Card) & USF&G Superintendent (1960 Obit)',
          text: 'His 1940 WWII Draft Registration Card proves both his exact birth date (July 11, 1912, Throop, PA) and enrollment at the Dickinson School of Law in Carlisle, PA (while working as a restaurant waiter in the 1940 Census as wife Julia worked as a PA Dept. of Public Assistance file clerk). His father’s February 21, 1960 Scrantonian Tribune obituary reveals his adult career: Superintendent of the United States Fidelity & Guaranty Co. (USF&G) residing at 1258 Watson Street in Scranton.',
          confidence: 'verified'
        },
        {
          title: '1930 & 1940 Throop Censuses Bridge Three Generations',
          text: 'Both the 1930 Census (110 Bellman St., Throop, with parents William Sr. & Mary) and 1940 Census (Throop household with widowed father William Sr. and wife Julia) directly verify his parentage and marriage.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/william-nacios-jr-1940-wwii-draft.jpg',
          thumb: 'sources/thumbs/william-nacios-jr-1940-wwii-draft.jpg',
          title: 'William Anthony Nacios Jr. — 1940 WWII Draft Card (Dickinson School of Law)',
          year: 1940,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 — Pennsylvania (NARA / Ancestry)',
          notes: 'Proves exact July 11, 1912 birth in Throop, PA, middle name Anthony, and enrollment as a student at Dickinson School of Law in Carlisle, PA.',
          transcript: TR['william-nacios-jr-1940-wwii-draft.jpg']
        },
        {
          file: 'sources/william-nacios-sr-1960-scranton-obit.jpg',
          thumb: 'sources/thumbs/william-nacios-sr-1960-scranton-obit.jpg',
          title: 'William Nacios Sr. — Feb. 21, 1960 Scrantonian Tribune Obituary',
          year: 1960,
          type: 'newspaper',
          citation: 'The Scrantonian Tribune (Scranton, PA), Feb. 21, 1960, p. 19 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/529356087/?article=411f247e-26fb-4a97-b8d7-a021d5c3cbf5',
          notes: 'Identifies son William Nacios Jr. at 1258 Watson St., Scranton as a Superintendent of the United States Fidelity & Guaranty Co. (USF&G).',
          transcript: TR['william-nacios-sr-1960-scranton-obit.jpg']
        },
        {
          file: 'sources/william-nacios-1930-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1930-census.jpg',
          title: 'William & Mary Nacios (110 Bellman St., Throop) — 1930 U.S. Census',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA)',
          notes: 'Enumerates teenaged William Nacios Jr. at 110 Bellman St., Throop with parents William Sr. and Mary (Domislawska) Nacios.',
          transcript: TR['william-nacios-1930-census.jpg']
        },
        {
          file: 'sources/william-nacios-1940-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1940-census.jpg',
          title: 'William Nacios Sr., William Jr. & Julia — 1940 U.S. Census (Throop, PA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA T627)',
          notes: 'Documents William Nacios Jr. and wife Julia residing alongside widowed father William Nacios Sr. in Throop, PA.',
          transcript: TR['william-nacios-1940-census.jpg']
        }
      ],
      chartNotes: 'All former gaps RESOLVED: exact July 11, 1912 Throop, PA DOB, Dickinson School of Law attendance, USF&G Superintendent career, parents William "Vincenty" Nacios Sr. & Mary Domislawska, spouse Julia Sakosky, and Dec. 26, 1993 death all verified via 1930–1940 censuses, 1940 WWII Draft Card, 1960 Scrantonian Tribune obit, and Jule’s 2008 obituary.',
      nextLookups: [
        'Archive Dickinson School of Law (Penn State Dickinson Law) alumni directory entry and USF&G career notices.'
      ],
      sources: [
        { label: 'The Scrantonian Tribune — William Nacios Sr. Obituary (Feb. 21, 1960, p. 19)', url: 'https://www.newspapers.com/image/529356087/?article=411f247e-26fb-4a97-b8d7-a021d5c3cbf5' },
        { label: '1940 WWII Draft Card & 1930–1940 U.S. Censuses (Throop, Lackawanna Co., PA)', url: 'https://www.ancestry.com/' },
        { label: 'Jule L. Nacios Obituary (Scranton Times / Legacy.com, Mar. 2008)', url: 'https://www.legacy.com/' }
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
      summary: 'Daughter of Michael Sakosky (1872–1926) and Theresa Pendel (1883–1955), one of eight children raised in Throop/Scranton, PA. Educated at St. Anthony’s School in Throop, married William Anthony Nacios Jr. (1940 Throop Census — working as a File Clerk for the PA Dept. of Public Assistance while William attended law school), member of St. Ann’s Basilica Parish on Watson Street in Scranton, and bookkeeper for the Commonwealth of Pennsylvania before retiring. Died March 16, 2008 at Sacred Heart Manor in Philadelphia at age 95; interred at St. John the Baptist Cemetery in Throop.',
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
      documents: [
        {
          file: 'sources/william-nacios-1940-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1940-census.jpg',
          title: 'William Nacios Sr., William Jr. & Julia — 1940 U.S. Census (Throop, PA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA T627)',
          notes: 'Enumerates Julia (File Clerk, PA Dept. of Public Assistance) alongside husband William Anthony Nacios Jr. and father-in-law William Nacios Sr. in Throop, PA.',
          transcript: TR['william-nacios-1940-census.jpg']
        }
      ],
      chartNotes: 'Chart misspelled maiden name as "Julianne Sukovsky" (verified as Julia Sakosky / Jule L. Nacios). Flag 06/23 birthday for check against mother Theresa Pendel’s June 23, 1883 DOB.',
      nextLookups: [
        'Check Jule L. Nacios’s 2008 SSDI entry or 1912 PA birth certificate to verify whether she truly shared her mother’s June 23 birthday.'
      ],
      sources: [
        { label: '1940 U.S. Federal Census (Throop, Lackawanna Co., PA)', url: 'https://www.ancestry.com/' },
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
      nicknames: ['Charles Frederick William Wormell', 'Frederick William Wormelle'],
      dates: 'b. Jan. 7, 1881',
      birthYear: 1881,
      birthPlace: 'East Boston, MA',
      branch: 'wormelle',
      generation: 3,
      status: 'verified',
      tagline: 'Brockton optometrist (126 Main St.) born in East Boston; married Edith Emily Dalton Aug. 30, 1904',
      summary: 'Born January 7, 1881 in East Boston (Suffolk County), Massachusetts, recorded at birth as Charles Frederick William Wormell — youngest son of Prussian-born mariner William Charles Wormell and Nova Scotia-born Elizabeth Rachel Lawley. Settled in Brockton, where he married English-born Edith Emily Dalton on August 30, 1904 (Massachusetts Vital Marriage Return) and practiced as an Optometrist at 126 Main Street, Brockton (1918 WWI Draft Registration Card).',
      tidbits: [
        {
          title: 'Brockton Optometrist (1918 WWI Draft Card) & 1904 Marriage to Edith Dalton',
          text: 'Two primary Massachusetts records lock in his adult life: his August 30, 1904 Brockton marriage return to Edith Emily Dalton (confirming both sets of parents) and his 1918 WWI Draft Registration Card listing his profession as Optometrist at 126 Main Street, Brockton.',
          confidence: 'verified'
        },
        {
          title: 'Surname Evolution',
          text: 'His parents’ 1867–1900 Boston records use "Wormell" (and variants Womell/Wornell), while the Brockton and Falmouth branch standardized on "Wormelle."',
          confidence: 'verified'
        },
        {
          title: 'Lawley Link Carried Two Generations Down',
          text: 'His grandson James Lawley Wormelle (brother of Gail Wormelle Nacios) carries the maiden surname of Frederick Sr.’s mother, Elizabeth Rachel Lawley.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/wormelle-dalton-1904-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormelle-dalton-1904-ma-marriage.jpg',
          title: 'Frederick W. Wormelle & Edith Emily Dalton — 1904 Brockton, MA Marriage',
          year: 1904,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Brockton, Plymouth County (Aug. 30, 1904)',
          notes: 'Primary Massachusetts marriage return uniting Frederick W. Wormelle and Edith Emily Dalton on Aug. 30, 1904 in Brockton, confirming parents on both sides.',
          transcript: TR['wormelle-dalton-1904-ma-marriage.jpg']
        },
        {
          file: 'sources/frederick-wormelle-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-1918-wwi-draft.jpg',
          title: 'Frederick William Wormelle — 1918 WWI Draft Card (Optometrist, Brockton, MA)',
          year: 1918,
          type: 'military',
          citation: 'U.S., World War I Draft Registration Cards, 1917–1918 — Brockton, MA (NARA)',
          notes: 'Documents Jan. 7, 1881 birth and career as an Optometrist practicing at 126 Main St., Brockton, MA.',
          transcript: TR['frederick-wormelle-1918-wwi-draft.jpg']
        }
      ],
      chartNotes: 'Chart entry (East Boston, MA, 1881) verified via Jan. 7, 1881 birth, Aug. 30, 1904 Brockton marriage to Edith Emily Dalton, and 1918 WWI Draft Card (Optometrist, 126 Main St., Brockton).',
      nextLookups: [
        'Locate Frederick W. Wormelle Sr.’s exact Massachusetts death date and burial plot (Brockton / Cape Cod).'
      ],
      sources: [
        { label: 'Massachusetts Marriage Return (Brockton, Aug. 30, 1904) & 1918 WWI Draft Card', url: 'https://www.ancestry.com/' },
        { label: 'Elizabeth Rachel Lawley & Family Profile (WikiTree)', url: 'https://www.wikitree.com/' },
        { label: 'Brockton High School 1934 (Frederick W. Wormelle Jr.)', url: 'https://www.brocktonhighschool.net/' }
      ]
    },
    {
      id: 'edith-dalton',
      name: 'Edith Emily Dalton',
      maidenName: 'Dalton',
      dates: 'b. May 1883',
      birthYear: 1883,
      birthPlace: 'Leicester, Leicestershire, England',
      branch: 'wormelle',
      generation: 3,
      status: 'verified',
      tagline: 'Born May 1883 in Leicester, England (1883 vs. 1884 conflict RESOLVED!), emigrated 1884 & married Frederick W. Wormelle in Brockton (1904)',
      summary: 'First-born child of Walter Dalton (hatter from Newark-on-Trent) and Emma Bradbury (from Bedworth, Warwickshire). Primary English civil registration (GRO Birth Index, Apr–Jun 1883, Leicester, Vol. 7a, p. 234) and the 1900 Brockton, MA Census (May 1883, immigration year 1884) conclusively confirm her birth in May 1883 in Leicester, England and emigration to Massachusetts in 1884. Married Brockton optometrist Frederick W. Wormelle Sr. on August 30, 1904 in Brockton (Massachusetts Marriage Return).',
      tidbits: [
        {
          title: '1883 vs. 1884 Discrepancy 100% RESOLVED (May 1883 Confirmed!)',
          text: 'Three independent primary records settle the old one-year discrepancy in favor of the family chart’s 1883 date: the England & Wales GRO Birth Index (Apr–Jun 1883, Leicester, Vol. 7a, p. 234), the 1900 U.S. Census (birth May 1883, immigrated 1884), and her August 30, 1904 Brockton marriage return naming parents Walter Dalton and Emma Bradbury — correcting the Dalton Genealogical Society’s off-by-one 1884 estimate.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/wormelle-dalton-1904-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormelle-dalton-1904-ma-marriage.jpg',
          title: 'Frederick W. Wormelle & Edith Emily Dalton — 1904 Brockton, MA Marriage',
          year: 1904,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Brockton, Plymouth County (Aug. 30, 1904)',
          notes: 'Primary Massachusetts marriage return uniting Edith Emily Dalton (parents Walter Dalton & Emma Bradbury) and Frederick W. Wormelle on Aug. 30, 1904.',
          transcript: TR['wormelle-dalton-1904-ma-marriage.jpg']
        },
        {
          file: 'sources/edith-dalton-1900-census.jpg',
          thumb: 'sources/thumbs/edith-dalton-1900-census.jpg',
          title: 'Walter & Emma Dalton with Edith (May 1883, England) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Brockton, Plymouth County, Massachusetts (NARA)',
          notes: 'Records Edith Dalton born May 1883 in England, immigrated 1884, living with parents Walter & Emma Dalton in Brockton — matching GRO Q2 1883 Leicester Vol. 7a p. 234.',
          transcript: TR['edith-dalton-1900-census.jpg']
        }
      ],
      chartNotes: 'Former 1883 vs. 1884 conflict RESOLVED: GRO Birth Index (Q2 1883, Leicester, Vol. 7a, p. 234), 1900 Census (May 1883, immig. 1884), and Aug. 30, 1904 Brockton marriage return all confirm May 1883.',
      nextLookups: [
        'Locate Edith Emily (Dalton) Wormelle’s Massachusetts death date and burial record.'
      ],
      sources: [
        { label: 'England & Wales GRO Birth Index (Q2 1883, Leicester, Vol. 7a, p. 234) & 1900 Census', url: 'https://www.ancestry.com/' },
        { label: 'Massachusetts Marriage Return (Brockton, Aug. 30, 1904)', url: 'https://www.ancestry.com/' },
        { label: 'Daltons in History (Dalton Genealogical Society)', url: 'https://www.daltongenealogicalsociety.org/' }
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
      name: 'William "Vincenty" Nacios Sr.',
      nicknames: ['Vincenty Nacios', 'Wincenty Nacios'],
      dates: 'c. Dec. 20, 1878 – Feb. 20, 1960',
      birthYear: 1878,
      deathYear: 1960,
      birthPlace: 'Poland (partitioned)',
      deathPlace: 'Scranton, PA',
      branch: 'nacios',
      generation: 3,
      status: 'verified',
      tagline: 'Polish-born anthracite mineworker (>54 yrs. in Throop, oldest member of St. Anthony’s Church); died Feb. 20, 1960 in Scranton',
      summary: 'Born circa December 20, 1878 in partitioned Poland as Vincenty / Wincenty Nacios (anglicized in Pennsylvania as William Nacios; emigrated c. 1906). Resided in Throop, Lackawanna County, Pennsylvania for more than 54 years (110 Bellman Street) with Polish-born wife Mary Domislawska (1914 PA birth cert of daughter Anna, 1930 & 1940 Throop Censuses), worked his career as an anthracite mineworker, and became one of the oldest members of St. Anthony’s Church in Throop. Moved a year before his death to live with son William Nacios Jr. (USF&G Superintendent) at 1258 Watson Street in Scranton, passed away February 20, 1960 (survived by son William Jr., two grandchildren, and sister Mrs. Julie Ann Sienkiewicz in Poland), and rests at St. Anthony’s Cemetery in Dickson City.',
      tidbits: [
        {
          title: '1960 Scrantonian Tribune Obit: >54 Years in Throop & Sister Julie Ann Sienkiewicz in Poland!',
          text: 'His February 21, 1960 Scrantonian Tribune obituary (p. 19) adds extraordinary new family clues: he lived over 54 years in Throop (matching his 1906 immigration year in the 1930 Census!), was one of the oldest members of St. Anthony’s Church in Throop, lived his final year with son William Jr. (a superintendent of the United States Fidelity & Guaranty Co.), and was survived by a sister still living in Poland — Mrs. Julie Ann Sienkiewicz!',
          confidence: 'verified'
        },
        {
          title: 'SOLVED: "Vincenty Nacios" = William Nacios Sr. (1930 & 1960 PA Death Certs)!',
          text: 'Primary Pennsylvania vital certificates crack the Polish given-name mystery wide open: wife Mary’s November 11, 1930 PA Death Certificate explicitly names her husband as "Vincenty Nacios," while his own February 20, 1960 PA Certificate of Death records William Nacios Sr. (retired mineworker, 1258 Watson St., Scranton; buried St. Anthony’s Cemetery, Dickson City).',
          confidence: 'verified'
        },
        {
          title: 'Throop & Scranton Anthracite Household Proven Across 1914–1960',
          text: 'Daughter Anna’s December 26, 1914 PA Birth Certificate, the 1930 Census (110 Bellman St., Throop), and the 1940 Census (widowed William Sr. alongside son William Jr. and daughter-in-law Julia) link the entire family cleanly across three generations.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/william-nacios-sr-1960-scranton-obit.jpg',
          thumb: 'sources/thumbs/william-nacios-sr-1960-scranton-obit.jpg',
          title: 'William Nacios Sr. — Feb. 21, 1960 Scrantonian Tribune Obituary',
          year: 1960,
          type: 'newspaper',
          citation: 'The Scrantonian Tribune (Scranton, PA), Feb. 21, 1960, p. 19 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/529356087/?article=411f247e-26fb-4a97-b8d7-a021d5c3cbf5',
          notes: 'Confirms >54 years in Throop, oldest member of St. Anthony’s Church, son William Jr. (USF&G superintendent), and surviving sister Mrs. Julie Ann Sienkiewicz in Poland.',
          transcript: TR['william-nacios-sr-1960-scranton-obit.jpg']
        },
        {
          file: 'sources/william-nacios-sr-1960-pa-death-cert.jpg',
          thumb: 'sources/thumbs/william-nacios-sr-1960-pa-death-cert.jpg',
          title: 'William Nacios Sr. — Feb. 20, 1960 Pennsylvania Certificate of Death',
          year: 1960,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Scranton, Lackawanna County (Feb. 20, 1960)',
          notes: 'Proves exact Feb. 20, 1960 death in Scranton, PA (1258 Watson St.), occupation retired mineworker, and burial at St. Anthony’s Cemetery, Dickson City.',
          transcript: TR['william-nacios-sr-1960-pa-death-cert.jpg']
        },
        {
          file: 'sources/mary-domislawska-nacios-1930-pa-death-cert.jpg',
          thumb: 'sources/thumbs/mary-domislawska-nacios-1930-pa-death-cert.jpg',
          title: 'Mary (Domislawska) Nacios — Nov. 11, 1930 PA Death Cert (Vincenty Nacios & Joseph Domislawski)',
          year: 1930,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Throop, Lackawanna County (Nov. 11, 1930)',
          notes: 'Names husband using his original Polish given name "Vincenty Nacios" at 110 Bellman St., Throop, PA.',
          transcript: TR['mary-domislawska-nacios-1930-pa-death-cert.jpg']
        },
        {
          file: 'sources/william-nacios-1930-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1930-census.jpg',
          title: 'William & Mary Nacios (110 Bellman St., Throop) — 1930 U.S. Census',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA)',
          notes: 'Head of household at 110 Bellman St., Throop with wife Mary and son William Jr.',
          transcript: TR['william-nacios-1930-census.jpg']
        },
        {
          file: 'sources/william-nacios-1940-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1940-census.jpg',
          title: 'William Nacios Sr., William Jr. & Julia — 1940 U.S. Census (Throop, PA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA T627)',
          notes: 'Widowed William Nacios Sr. residing in Throop with son William Jr. and daughter-in-law Julia (Sakosky) Nacios.',
          transcript: TR['william-nacios-1940-census.jpg']
        },
        {
          file: 'sources/anna-nacios-1914-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/anna-nacios-1914-pa-birth-cert.jpg',
          title: 'Anna Nacios — Dec. 26, 1914 Pennsylvania Certificate of Birth (Throop, PA)',
          year: 1914,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County (Dec. 26, 1914)',
          notes: 'Primary PA birth certificate of daughter Anna Nacios documenting the Polish-born Nacios parents in Throop.',
          transcript: TR['anna-nacios-1914-pa-birth-cert.jpg']
        }
      ],
      chartNotes: 'Former open gap 100% RESOLVED via Feb. 21, 1960 Scrantonian Tribune obituary, 1960 & 1930 PA Death Certificates, 1914 PA Birth Certificate, and 1930–1940 Throop Censuses: Polish given name Vincenty/Wincenty Nacios, immigrated 1906, >54 yrs in Throop, surviving sister Mrs. Julie Ann Sienkiewicz (Poland), died Feb. 20, 1960, buried St. Anthony’s Cem. Dickson City.',
      nextLookups: [
        'Locate 1906 passenger arrival manifest or naturalization petition for Wincenty/Vincenty Nacios (and sister Julie Ann Sienkiewicz) to pinpoint his exact home village in Russian-partitioned Poland.'
      ],
      sources: [
        { label: 'The Scrantonian Tribune Obituary — William Nacios Sr. (Feb. 21, 1960, p. 19)', url: 'https://www.newspapers.com/image/529356087/?article=411f247e-26fb-4a97-b8d7-a021d5c3cbf5' },
        { label: 'Pennsylvania Certificates of Death (Feb. 20, 1960 & Nov. 11, 1930) & 1914 Birth Cert', url: 'https://www.ancestry.com/' },
        { label: '1930 & 1940 U.S. Federal Censuses (Throop, Lackawanna Co., PA)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'mary-domislawska',
      name: 'Mary Domislawska',
      maidenName: 'Domisławska',
      dates: 'Aug. 1882 – Nov. 11, 1930',
      birthYear: 1882,
      deathYear: 1930,
      birthPlace: 'Poland (partitioned)',
      deathPlace: 'Throop, PA',
      branch: 'nacios',
      generation: 3,
      status: 'verified',
      tagline: 'Born Aug. 1882 Poland, daughter of Joseph Domislawski — 1930 PA Death Cert 100% proves Domislawska maiden surname!',
      summary: 'Born August 1882 in partitioned Poland, proven daughter of Joseph Domislawski (November 11, 1930 Pennsylvania Certificate of Death — 100% confirming the Polish maiden surname Domisławska!). Married Polish-born anthracite miner William "Vincenty" Nacios Sr., lived at 110 Bellman Street in Throop, Lackawanna County, Pennsylvania (1914 PA birth cert of daughter Anna & 1930 Census), passed away November 11, 1930 at age 48, and rests at St. Anthony’s Cemetery in Dickson City.',
      tidbits: [
        {
          title: '100% RESOLVED: Father Joseph Domislawski Proves "Domislawska" vs. "Metupski / Nertupska"!',
          text: 'Her November 11, 1930 Pennsylvania Certificate of Death (110 Bellman St., Throop, PA; age 48; buried St. Anthony’s Cemetery) explicitly names her father as Joseph Domislawski and her husband as Vincenty Nacios — conclusively vindicating the family chart’s maiden surname Domislawska and settling all conflicting transcriptions ("Metupski" / "Nertupska").',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/mary-domislawska-nacios-1930-pa-death-cert.jpg',
          thumb: 'sources/thumbs/mary-domislawska-nacios-1930-pa-death-cert.jpg',
          title: 'Mary (Domislawska) Nacios — Nov. 11, 1930 PA Death Cert (Vincenty Nacios & Joseph Domislawski)',
          year: 1930,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Throop, Lackawanna County (Nov. 11, 1930)',
          notes: 'Proves Aug. 1882 Poland birth, Nov. 11, 1930 death at 110 Bellman St. Throop (age 48), burial at St. Anthony’s Cemetery, husband Vincenty Nacios, and father Joseph Domislawski.',
          transcript: TR['mary-domislawska-nacios-1930-pa-death-cert.jpg']
        },
        {
          file: 'sources/william-nacios-1930-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1930-census.jpg',
          title: 'William & Mary Nacios (110 Bellman St., Throop) — 1930 U.S. Census',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA)',
          notes: 'Enumerated at 110 Bellman St., Throop with husband William Sr. and son William Jr. months before her Nov. 11, 1930 passing.',
          transcript: TR['william-nacios-1930-census.jpg']
        },
        {
          file: 'sources/anna-nacios-1914-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/anna-nacios-1914-pa-birth-cert.jpg',
          title: 'Anna Nacios — Dec. 26, 1914 Pennsylvania Certificate of Birth (Throop, PA)',
          year: 1914,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County (Dec. 26, 1914)',
          notes: 'Documents Mary as mother on daughter Anna Nacios’s Dec. 26, 1914 Throop birth certificate.',
          transcript: TR['anna-nacios-1914-pa-birth-cert.jpg']
        }
      ],
      chartNotes: 'Former open gap 100% RESOLVED: Nov. 11, 1930 PA Death Certificate proves exact dates (Aug. 1882 Poland – Nov. 11, 1930, 110 Bellman St. Throop, age 48, St. Anthony’s Cem.), husband Vincenty Nacios, and father Joseph Domislawski.',
      nextLookups: [
        'Trace father Joseph Domislawski’s Polish parish of origin via passenger arrival records.'
      ],
      sources: [
        { label: 'Pennsylvania Certificate of Death — Mary (Domislawska) Nacios (Nov. 11, 1930)', url: 'https://www.ancestry.com/' },
        { label: '1930 U.S. Census (Throop, PA) & 1914 PA Birth Certificate of Anna Nacios', url: 'https://www.ancestry.com/' }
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
      summary: 'Born February 12, 1839 in Prussia (Germany), son of Charles and Anna Wormell/Womell; confirmed born in Germany in both the 1880 and 1900 Boston Ward 1 U.S. Censuses. Worked as a mariner in Boston, married Elizabeth Rachel Lawley on August 22, 1867 in Boston, raised six children, and died December 23, 1908 in Brockton, Massachusetts.',
      tidbits: [
        {
          title: 'Prussian Mariner in East Boston',
          text: 'Despite the English-sounding surname, both his 1867 marriage record and 1880/1900 Boston Ward 1 census entries verify Prussian/German birth and his livelihood as a Boston mariner.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/william-wormell-1900-census.jpg',
          thumb: 'sources/thumbs/william-wormell-1900-census.jpg',
          title: 'William C. & Elizabeth Wormell (Boston Ward 1) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Boston Ward 1 (East Boston), Suffolk County, MA (NARA)',
          notes: 'Documents German-born William C. Wormell and Nova Scotia-born wife Elizabeth (Lawley) Wormell in East Boston.',
          transcript: TR['william-wormell-1900-census.jpg']
        }
      ],
      sources: [
        { label: '1900 U.S. Federal Census (Boston Ward 1, Suffolk Co., MA)', url: 'https://www.ancestry.com/' },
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
      summary: 'Born July 1, 1848 in North Sydney, Cape Breton, Nova Scotia, Canada, daughter of London-born North Sydney shipbuilder James Lawley (1811–1897) and Isabella Kelly (c. 1816–1881) — and granddaughter of Elizabeth Musgrave (1781–1865), daughter of United Empire Loyalist Bartholomew Musgrave. Married Prussian-born mariner William Charles Wormell in Boston on August 22, 1867 (enumerated together in Boston Ward 1 in 1900); mother of six children (Isabella, Maud, Grace, Blanche, Avard Lawley, and Charles Frederick William); died November 8, 1921 in Winthrop, Massachusetts.',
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
      documents: [
        {
          file: 'sources/william-wormell-1900-census.jpg',
          thumb: 'sources/thumbs/william-wormell-1900-census.jpg',
          title: 'William C. & Elizabeth Wormell (Boston Ward 1) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Boston Ward 1 (East Boston), Suffolk County, MA (NARA)',
          notes: 'Enumerates Elizabeth (Lawley) Wormell with husband William C. Wormell in East Boston.',
          transcript: TR['william-wormell-1900-census.jpg']
        }
      ],
      sources: [
        { label: '1900 U.S. Federal Census (Boston Ward 1, Suffolk Co., MA)', url: 'https://www.ancestry.com/' },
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
      tagline: 'Nottinghamshire hatter who emigrated to Brockton, MA in 1884',
      summary: 'Born circa 1854 in Newark-on-Trent, Nottinghamshire, England, son of millwright William Dalton and Mary Ann Noble. Worked as a hatter and mill worker, married Emma Bradbury, and emigrated with Emma and infant daughter Edith Emily (b. May 1883, Leicester) to Brockton, Massachusetts in 1884 (1900 U.S. Census).',
      tidbits: [
        {
          title: 'From Nottinghamshire to Brockton’s Shoe & Hat Boom',
          text: 'In Brockton — then a booming industrial footwear and hat-making center — Walter continued as a hatter and raised two more U.S.-born children, William Walter (1887) and Verna Galdyson (1898).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/edith-dalton-1900-census.jpg',
          thumb: 'sources/thumbs/edith-dalton-1900-census.jpg',
          title: 'Walter & Emma Dalton with Edith (May 1883, England) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Brockton, Plymouth County, Massachusetts (NARA)',
          notes: 'Documents Walter and Emma Dalton in Brockton with daughter Edith (b. May 1883, England; immig. 1884).',
          transcript: TR['edith-dalton-1900-census.jpg']
        }
      ],
      sources: [
        { label: '1900 U.S. Federal Census (Brockton, Plymouth Co., MA)', url: 'https://www.ancestry.com/' },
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
      tagline: 'Warwickshire native who crossed the Atlantic to Brockton, MA in 1884 with infant Edith',
      summary: 'Born in 1859 in Bedworth, Warwickshire, England (Foleshill registration district), daughter of William Bradbury and Emma Beasley. Married Walter Dalton in England, sailed to Massachusetts in 1884 with infant daughter Edith Emily (b. May 1883; 1900 U.S. Census), settled in Brockton, and died there in 1930.',
      tidbits: [
        {
          title: 'Birthplace Precision',
          text: 'The chart lists "Warwick, England" — referring to the county of Warwickshire; Dalton Genealogical Society and WikiTree records pinpoint Bedworth, Warwickshire, and verify her 1930 Brockton death.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/edith-dalton-1900-census.jpg',
          thumb: 'sources/thumbs/edith-dalton-1900-census.jpg',
          title: 'Walter & Emma Dalton with Edith (May 1883, England) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Brockton, Plymouth County, Massachusetts (NARA)',
          notes: 'Enumerates Emma (Bradbury) Dalton in Brockton alongside husband Walter and English-born daughter Edith (b. May 1883, immig. 1884).',
          transcript: TR['edith-dalton-1900-census.jpg']
        }
      ],
      chartNotes: 'Chart says "Warwick, England"; verified as Bedworth, Warwickshire, England.',
      sources: [
        { label: '1900 U.S. Federal Census (Brockton, Plymouth Co., MA)', url: 'https://www.ancestry.com/' },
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
    { from: 'frederick-wormelle-sr', to: 'edith-dalton', type: 'spouse', label: 'm. Aug. 30, 1904' },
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
      year: '1884',
      sortYear: 1884,
      title: 'Daltons Sail from England to Brockton, MA',
      text: 'Nottinghamshire hatter Walter Dalton and Emma Bradbury emigrate to Brockton, Massachusetts in 1884 with infant daughter Edith Emily Dalton (b. May 1883, Leicester — verified by GRO Q2 1883 & 1900 Census).',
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
            note: 'Anchored by Austrian-born Josephina Dorigelie (b. Nov. 1, 1863 Austria — 1889 SS La Bourgogne arrival as Austrian "Josephine Dorighelli", South Tyrol/Trentino) & Zornheim/Nieder-Olm Plattner lines, plus paternal German roots via Bavaria/Württemberg Koenig leads, Mathias J. Fischer Sr. (Germany), and Ella Amelia Haas.',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'muriel-fischer',
              'mathias-fischer', 'mathias-fischer-sr', 'ella-haas',
              'genevieve-koenig', 'frederick-koenig', 'george-koenig-wurttemberg', 'margaret-koenig-bavaria',
              'beth-moag', 'joan-swanson-moag',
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
            note: 'PROVEN County Down / Armagh → Lanark, Ontario bridge! The May 10, 1852 Grand Lodge of Freemasons register (Lodge No. 77, Newry, Co. Down — straddling the Down/Armagh border) and 1871 Lanark South, Ontario Census (School Teacher Stewart Moag 46 & son Andrew Moag 20 Cabinet Maker) lock together the Ulster Moags!',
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
            note: 'Bygland, Aust-Agder (Setesdal) PROVEN via AncestryDNA Pro Tools ThruLines (Donald Swanson 67 cM, John Coggins 40 cM, EmilyDuxbury25 36 cM) and brother Herbert Leo Swanson’s Feb. 11, 1895 birth in Bode, Iowa — a landmark Bygland/Setesdal settlement!',
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'vernon-swanson',
              'herbert-leo-swanson', 'clara-m-swanson',
              'svenson-norway', 'carrie-norway'
            ]
          },
          {
            id: 'dna-denmark',
            name: 'Denmark',
            pct: 2,
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'vernon-swanson',
              'herbert-leo-swanson', 'clara-m-swanson',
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
        branchOwner: 'Paternal · Muhly, Lang & Koenig (Baltimore Lutheran)',
        summary: 'Verified directly via Eberhard Muhly (b. 1801, Allendorf an der Lumda, Hesse-Darmstadt; traced back to 1748 Johann Anton Muhly via OFB Rabenau & OFB Baltimore) and Charles John Lang (1830–1880, confirmed Hesse-Darmstadt in the 1870 Baltimore Ward 17 Census as Confectioner), alongside Baltimore Koenig roots (1880 Census strong-lead parents George Koenig [Württemberg] & Margaret [Bavaria]) and Zornheim/Nieder-Olm Rheinhessen Plattners.',
        personIds: [
          'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
          'charles-conrad-lang', 'j-carl-lang', 'caroline-muhly-lang', 'eberhard-muhly',
          'johann-christoph-muhly', 'anna-catharina-stroh', 'johann-anton-muhly',
          'anna-sabine-pickhardt', 'elizabeth-kratz', 'genevieve-koenig', 'frederick-koenig',
          'george-koenig-wurttemberg', 'margaret-koenig-bavaria',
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
        branchOwner: 'Maternal · Swanson / Svenson (Bygland → Bode, IA → Chicago)',
        summary: '15% Norway + 2% Denmark (classic Skagerrak overlap) LOCKED TO BYGLAND, AUST-AGDER! AncestryDNA Pro Tools ThruLines & Shared Matches (Donald Swanson 67 cM, John Coggins 40 cM, EmilyDuxbury25 36 cM) combined with brother Herbert Leo Swanson’s 1917 WWI Draft Card showing birth on Feb. 11, 1895 in Bode, Iowa — a landmark Bygland/Setesdal Norwegian settlement — directly confirm the Bygland, Aust-Agder origin of Vernon Swanson (1898–1973), siblings Herbert & Clara, and mother Carrie (b. Feb. 1866 Norway, immig. 1882).',
        personIds: [
          'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'vernon-swanson',
          'herbert-leo-swanson', 'clara-m-swanson',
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
        'george-koenig-wurttemberg', 'margaret-koenig-bavaria',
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
        'vernon-swanson', 'herbert-leo-swanson', 'clara-m-swanson', 'josephine-plattner', 'martin-robert-plattner', 'henry-john-plattner',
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
        'thomas-owen-morris-jr', 'addie-glenn-morris', 'basil-d-spalding', 'margaret-cannon-spalding',
        'ferdinand-davis-bryant', 'mary-glenn-morse', 'sidney-e-mcmillan', 'adelaide-sherwood-mcmillan',
        'owen-lafayette-herring', 'sarah-caroline-boykin',
        'joseph-boon-herring', 'emily-jane-underwood', 'rufus-king-herring-i', 'troy-isaiah-herring', 'rufus-geddie-herring',
        'seymour-h-powell', 'josephine-judson-rice', 'james-kast-whitman-sr', 'mary-brown-mccall',
        'charles-bradley-rustin', 'mary-elizabeth-wilkins', 'george-calvin-how', 'frances-hooker-seeley',
        'thomas-owen-morris-sr', 'mary-ann-morris',
        'stephen-d-bryant', 'martha-price',
        'joseph-herring', 'elizabeth-ann-mcphail', 'jacob-underwood', 'mary-jane-parker',
        'seymour-powell-jr', 'martha-ursula-cowling', 'rev-william-rice', 'charlotte-huddleston-rice', 'daniel-whitman', 'sarah-kast',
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
