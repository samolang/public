(function (global) {
  'use strict';

  const FAMILY_DATA = global.FAMILY_DATA;
  if (!FAMILY_DATA) return;

  FAMILY_DATA.addPeople([
    {
      id: 'joan-swanson-moag',
      name: 'Joan C. Swanson Moag',
      maidenName: 'Swanson',
      dates: 'Mar. 19, 1933 – Apr. 18, 2011',
      birthYear: 1933,
      deathYear: 2011,
      birthPlace: 'Chicago, Illinois',
      deathPlace: 'Baltimore, Maryland',
      branch: 'swanson',
      generation: 2,
      status: 'verified',
      tagline: 'Matriarch & co-founder of "The Paper People" wallpapering business in Baltimore',
      summary:
        'Born in Chicago (enumerated age 17 on Ingleside Avenue in 1950 next door to future husband John A. Moag Sr.), educated at Aquinas HS and Loyola University Chicago. Married John in 1953, lived in Heidelberg during his Army service, moved to Baltimore in 1963, and co-founded The Paper People wallpapering business while raising six children. Died April 18, 2011 at age 78, 57 days before John.',
      tidbits: [
        {
          title: 'Two addresses on Ingleside Avenue',
          text: 'The Swansons lived at 7946 and the Moags at 7926. The schedules document proximity. They do not describe a courtship.',
          confidence: 'verified'
        },
        {
          title: 'Lone National Honor Society Inductee at Aquinas',
          text: 'Attended Aquinas Dominican High School on Chicago’s South Shore and Loyola University Chicago; classmates writing in her 2011 Legacy.com guestbook remembered her as smart, fun, and the only member of her friend group inducted into the National Honor Society.',
          confidence: 'strong-lead'
        },
        {
          title: '1961 Hazel Crest Academy Awards Contest Winner',
          text: 'While living at 3119 W. 172nd St. in Hazel Crest, Illinois (1959–63), the Homewood-Flossmoor Star (Apr. 23, 1961) recorded her winning a 30-day family movie pass in a local Academy Awards contest, alongside neighborhood hosting notes (Sept. 22, 1959).',
          confidence: 'strong-lead'
        },
        {
          title: '"The Paper People" Wallpapering Business & Departing 57 Days Before John Sr.',
          text: 'Per Jacques Kelly’s April 23, 2011 Baltimore Sun feature obituary, Joan co-founded The Paper People wallpapering business with Barbara D. Effinger to help rent a summer house at Bethany Beach while raising six children, taking classes at the Renaissance Institute, chairing the St. Ignatius Church booth at Flowermart, volunteering for Meals on Wheels of Central Maryland, supporting St. Ignatius Academy on Calvert Street, and donating her body to Johns Hopkins medical research. Died April 18, 2011 at age 78 at Blakehurst, 57 days before John A. Moag Sr.',
          confidence: 'verified'
        }
      ],
      dnaLinks: [
        'journey-norway',
        'dna-norway',
        'dna-denmark',
        'dna-n-italy',
        'dna-switzerland',
        'dna-bavaria-austria'
      ],
      documents: [
        {
          file: 'sources/vernon-swanson-1950-census.jpg',
          thumb: 'sources/thumbs/vernon-swanson-1950-census.jpg',
          title: 'Vernon, Josephine & Joan Swanson (7946 Ingleside Ave.) — 1950 Census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Chicago, Cook County, Illinois (ED 103-1952, 7946 Ingleside Ave.)',
          notes: 'Vernon, Josephine and Joan lived at 7946 Ingleside Avenue in 1950. Compare the Moag household at 7926 in the same district.'
        },
        {
          file: 'sources/joan-swanson-moag-2011-sun-obit.jpg',
          thumb: 'sources/thumbs/joan-swanson-moag-2011-sun-obit.jpg',
          title: 'Joan C. (Swanson) Moag — Apr. 23, 2011 Baltimore Sun Feature Obituary',
          year: 2011,
          type: 'newspaper',
          citation: 'The Baltimore Sun, April 23, 2011, p. A14 (Newspapers.com)',
          notes: 'Full feature obituary by Jacques Kelly detailing her Chicago upbringing, 1953 marriage to neighbor John A. Moag, Heidelberg Army years, Baltimore move, co-founding of The Paper People wallpapering business, and April 18, 2011 passing at age 78.'
        }
      ],
      chartNotes:
        'Chart DOB 03/19/1933 matches both the 1950 Census (age 17 in April 1950) and her attached April 23, 2011 Baltimore Sun obituary (died Apr. 18, 2011, age 78). Conflation alert: distinct from St. Joseph, MO’s Nora “Joan” Swanson (also born Mar. 19, 1933; d. Nov. 2, 2023).',
      sources: [
        { label: '1950 U.S. Federal Census (7946 Ingleside Ave., Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: 'The Baltimore Sun — Joan C. Moag Feature Obituary (Apr. 23, 2011, p. A14)', url: 'https://www.newspapers.com/image/252931327/' },
        { label: 'Homewood-Flossmoor Star (Sept. 22, 1959 & Apr. 23, 1961 via NewspaperArchive)', url: 'https://newspaperarchive.com/' }
      ]
    },

    {
      id: 'vernon-swanson',
      name: 'Vernon Swanson',
      dates: 'Dec. 13, 1898 – Aug. 30, 1973',
      birthYear: 1898,
      deathYear: 1973,
      birthPlace: 'Chicago, Illinois',
      deathPlace: 'Towson / Baltimore, Maryland',
      branch: 'swanson',
      generation: 3,
      status: 'conflict',
      tagline: 'Express company accountant in San Francisco and railway express clerk in Chicago',
      summary:
        'Vernon’s signed draft card gives December 13, 1898. The 1900 census gives January 1899. In 1930 he and Josephine were renting in San Francisco. In 1950 the family was back in Chicago.',
      tidbits: [
        {
          title: 'Two dates for Vernon',
          text: 'The draft card names sister Clara at the same address. Both appear in the 1900 census with their mother. Compare a Cook County birth entry with the dates on these records.',
          confidence: 'conflict'
        },
        {
          title: '1930 San Francisco Chapter (2136 California St.)',
          text: 'The 1930 U.S. Federal Census reveals an unexpected California interlude: Vernon and Josephine were living in San Francisco at 2136 California St., where Vernon had advanced from railway express clerk to Accountant for an Express Company, before returning to Chicago ahead of Joan’s March 1933 birth.',
          confidence: 'verified'
        },
        {
          title: '1950 Ingleside Ave. Neighbor to the Moag Family & Towson Retirement',
          text: 'Vernon, Josephine and Joan lived at 7946 Ingleside Avenue in 1950. Compare the Moag household at 7926 in the same district.',
          confidence: 'verified'
        },
        {
          title: 'Parents’ birthplaces',
          text: 'The 1900, 1930 and 1950 returns support Norway for both parents. The 1910 enumerator gave Illinois for the father of all three children. None gives a farm or a father’s name.',
          confidence: 'conflict'
        },
        {
          title: 'Identifying the registrant',
          text: 'Match the address and the sister named on the signed 1918 card with the Chicago census household before using another Vernon Swanson record.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-norway', 'dna-norway', 'dna-denmark'],
      documents: [
        {
          file: 'sources/carrie-svenson-1900-census.jpg',
          thumb: 'sources/thumbs/carrie-svenson-1900-census.jpg',
          title: 'Carr Svenson (Divorced) & Vernon (1) — 1900 U.S. Census (Chicago)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Chicago, Cook County, Illinois (56 North Ann St.)',
          notes: 'Records 1-year-old Vernon living at 56 North Ann St. with divorced Norwegian-born mother Carr Svenson (b. Feb. 1866, Washwoman) and sister Clara (age 9).'
        },
        {
          file: 'sources/carrie-swenson-1910-census.jpg',
          thumb: 'sources/thumbs/carrie-swenson-1910-census.jpg',
          title: 'Carrie Swenson & Children — 1910 U.S. Census (Chicago, IL)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Chicago, Cook County, Illinois (411 Campbell Ave.)',
          notes: 'Lists 11-year-old Vernon Swenson at 411 Campbell Ave. with mother Carrie Swenson and older siblings Clara (19) and Herbert (15).'
        },
        {
          file: 'sources/vernon-swanson-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/vernon-swanson-1918-wwi-draft.jpg',
          title: 'Vernon Swanson — 1918 WWI Draft Card (Chicago, IL)',
          year: 1918,
          type: 'military',
          citation: 'U.S. World War I Draft Registration Cards, 1917–1918, Chicago, Cook County, Illinois',
          notes: 'The card gives December 13, 1898, the address 5050 Glenwood, clerk, employer “Amer. Railway Co.” and sister Clara as nearest relative.'
        },
        {
          file: 'sources/vernon-swanson-1930-sf-census.jpg',
          thumb: 'sources/thumbs/vernon-swanson-1930-sf-census.jpg',
          title: 'Vernon & Josephine Swanson — 1930 U.S. Census (San Francisco, CA)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, San Francisco, San Francisco County, California (2136 California St.)',
          notes: 'Shows Vernon and Josephine living at 2136 California St. in San Francisco, with Vernon working as an Accountant for an Express Company.'
        },
        {
          file: 'sources/vernon-swanson-1950-census.jpg',
          thumb: 'sources/thumbs/vernon-swanson-1950-census.jpg',
          title: 'Vernon, Josephine & Joan Swanson (7946 Ingleside Ave.) — 1950 Census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Chicago, Cook County, Illinois (7946 Ingleside Ave.)',
          notes: 'Vernon, Josephine and Joan lived at 7946 Ingleside Avenue in 1950. Compare the Moag household at 7926 in the same district.'
        },
        {
          file: 'sources/vernon-swanson-1973-sun-obit.jpg',
          thumb: 'sources/thumbs/vernon-swanson-1973-sun-obit.jpg',
          title: 'Vernon Swanson — Aug. 31, 1973 Baltimore Sun Death Notice',
          year: 1973,
          type: 'newspaper',
          citation: 'The Baltimore Sun, August 31, 1973, p. C14 / p. 34 (Newspapers.com)',
          notes: 'Verifies exact death date August 30, 1973, wife Josephine Swanson (née Plattner), daughter Mrs. John Moag, all six Moag grandchildren, Mitchell-Wiedefeld service, and Dulaney Valley Memorial Cemetery interment.'
        }
      ],
      chartNotes:
        'December 13, 1898 is the self-reported date, and his Aug. 31, 1973 Baltimore Sun death notice verifies his August 30, 1973 passing and Dulaney Valley Memorial Cemetery burial.',
      sources: [
        { label: 'The Baltimore Sun — Vernon Swanson Death Notice (Aug. 31, 1973, p. C14)', url: 'https://www.newspapers.com/image/377344374/' },
        { label: '1918 WWI Draft Registration Card (Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: '1900, 1910, 1920 & 1950 U.S. Federal Censuses (Chicago, IL) & 1930 Census (San Francisco, CA)', url: 'https://www.ancestry.com/' },
        { label: 'AncestryDNA Pro Tools ThruLines (Bygland, Aust-Agder / Bode, IA Shared Match Cluster)', url: 'https://www.ancestry.com/' },
        { label: 'Donnellan Funeral Home (Elimination of Evanston’s Vernon Salem Swanson, 1926–2014)', url: 'https://www.donnellanfuneral.com/' }
      ]
    },

    {
      id: 'herbert-leo-swanson',
      name: 'Herbert Leo Swanson',
      dates: 'Feb. 11, 1895 – 1968',
      birthYear: 1895,
      deathYear: 1968,
      birthPlace: 'Bode, Humboldt County, Iowa',
      deathPlace: 'Illinois (prob.)',
      branch: 'swanson',
      generation: 3,
      status: 'verified',
      tagline: 'Vernon’s older brother, born in Bode, Iowa',
      summary:
        'Herbert’s 1917 registration gives Bode, Iowa, February 11, 1895, and 5050 Glenwood Avenue, Chicago. Vernon used this address in 1918. The 1910 census lists both boys with Carrie.',
      tidbits: [
        {
          title: 'Iowa birthplace',
          text: 'The census reports Iowa. The draft card narrows the search for a baptism to Bode.',
          confidence: 'verified'
        },
        {
          title: 'Norwegian farm still unidentified',
          text: 'A birthplace in Iowa cannot identify the parents’ Norwegian parish. Look for both parents on the baptism before searching Norwegian departure lists.',
          confidence: 'strong-lead'
        },
        {
          title: '1923 Augustana Lutheran Marriage & Family',
          text: 'Married Lillian Bulkey in 1923 at Augustana Lutheran Church; lived until 1968.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-norway', 'dna-norway', 'dna-denmark'],
      documents: [
        {
          file: 'sources/carrie-swenson-1910-census.jpg',
          thumb: 'sources/thumbs/carrie-swenson-1910-census.jpg',
          title: 'Carrie Swenson & Children — 1910 U.S. Census (Chicago, IL)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Chicago, Cook County, Illinois (411 Campbell Ave.)',
          notes: 'Records 15-year-old Herbert Swenson living in Chicago with mother Carrie and siblings Clara (19) and Vernon (11).'
        },
        {
          file: 'sources/herbert-swanson-1917-wwi-draft.jpg',
          thumb: 'sources/thumbs/herbert-swanson-1917-wwi-draft.jpg',
          title: 'Herbert Leo Swanson — 1917 WWI Draft Card (Born Bode, Iowa)',
          year: 1917,
          type: 'military',
          citation: 'U.S. World War I Draft Registration Cards, 1917–1918 (5050 Glenwood Ave., Chicago, IL)',
          notes: 'Herbert gave Bode, Iowa as his birthplace. The card supplies no Norwegian parish or farm.'
        }
      ],
      chartNotes:
        'The draft card establishes Herbert’s reported birthplace. It gives no parental names.',
      sources: [
        { label: '1917 WWI Draft Registration Card (Herbert Leo Swanson, b. Bode, IA)', url: 'https://www.ancestry.com/' },
        { label: '1910 U.S. Federal Census (411 Campbell Ave., Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: 'AncestryDNA Pro Tools ThruLines & Augustana Lutheran Marriage Record (1923)', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'clara-m-swanson',
      name: 'Clara M. Swanson',
      dates: 'c. 1891 – post-1920',
      birthYear: 1891,
      birthPlace: 'Illinois',
      branch: 'swanson',
      generation: 3,
      status: 'verified',
      tagline: 'Sister named by Vernon in his 1918 registration',
      summary:
        'Clara was born in January 1891 according to the 1900 schedule. She appears with Carrie in 1900 and 1910 and is Vernon’s nearest relative in 1918.',
      tidbits: [
        {
          title: 'Anchor Sister Across Three Decades of Chicago Censuses (1900–1920)',
          text: 'The 1920 sheet begins with Clara, a 28-year-old stenographer. Her relationship reads sister, but her sibling’s name is on a different sheet.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-norway', 'dna-norway', 'dna-denmark'],
      documents: [
        {
          file: 'sources/carrie-svenson-1900-census.jpg',
          thumb: 'sources/thumbs/carrie-svenson-1900-census.jpg',
          title: 'Carr Svenson (Divorced) & Children — 1900 U.S. Census (Chicago)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Chicago, Cook County, Illinois (56 North Ann St.)',
          notes: 'Records 9-year-old Clara living with divorced Norwegian-born mother Carr Svenson and baby brother Vernon (1).'
        },
        {
          file: 'sources/carrie-swenson-1910-census.jpg',
          thumb: 'sources/thumbs/carrie-swenson-1910-census.jpg',
          title: 'Carrie Swenson & Children — 1910 U.S. Census (Chicago, IL)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Chicago, Cook County, Illinois (411 Campbell Ave.)',
          notes: 'Shows 19-year-old Clara Swenson with mother Carrie and younger brothers Herbert (15) and Vernon (11).'
        },
        {
          file: 'sources/vernon-swanson-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/vernon-swanson-1918-wwi-draft.jpg',
          title: 'Vernon Swanson — 1918 WWI Draft Card (Names Sister Clara)',
          year: 1918,
          type: 'military',
          citation: 'U.S. World War I Draft Registration Cards, 1917–1918 (5050 Glenwood Ave., Chicago, IL)',
          notes: 'Vernon Swanson names sister Clara Swanson as his nearest relative.'
        },
        {
          file: 'sources/vernon-swanson-1920-census.jpg',
          thumb: 'sources/thumbs/vernon-swanson-1920-census.jpg',
          title: 'Clara Swanson — 1920 Chicago census, continuation sheet',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. census, Chicago, Cook County, line 51, dwelling 80, family 212.',
          notes: 'Clara is listed as sister, age 28. The head of household is on the preceding page. This scan does not name Vernon.'
        }
      ],
      chartNotes:
        'Collateral great-aunt (elder sister of Vernon and Herbert Leo Swanson).',
      sources: [
        { label: '1900, 1910 & 1920 U.S. Federal Censuses (Chicago, IL) & 1918 WWI Draft Card', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'josephine-plattner',
      name: 'Josephine Anna Plattner',
      maidenName: 'Plattner',
      dates: 'Oct. 2, 1898 – Sept. 20, 1988',
      birthYear: 1898,
      deathYear: 1988,
      birthPlace: 'Chicago, Illinois',
      deathPlace: 'Towson, Maryland',
      branch: 'plattner',
      generation: 3,
      status: 'verified',
      tagline: 'Gage Park daughter of Henry Plattner & Josephina Dorigelie; lived in 1930 San Francisco, 1950 Ingleside Ave. & Towson, MD',
      summary:
        'The Plattner census returns show Josephine with her brothers in Chicago. In 1930 she appears with Vernon in San Francisco. In 1950 she worked as an insurance clerk in Chicago.',
      tidbits: [
        {
          title: 'Birth month in the Chicago schedule',
          text: 'The 1900 household lists Josephine, one, born in October 1898. The exact dates on the family chart require independent documentation.',
          confidence: 'strong-lead'
        },
        {
          title: 'Multi-Generational Gage Park Household (1900, 1910 & 1920 Censuses)',
          text: 'Appears in the 1900 and 1910 Chicago Censuses living with parents Henry and Josephina, brothers Martin and Henry John, and paternal grandmother Amalia (Amelia) Plattner; after her mother’s June 1916 death and Henry John’s WWI loss, the 1920 Census shows her still at home with father Henry and stepmother Frieda.',
          confidence: 'verified'
        },
        {
          title: 'From San Francisco (1930) to 7946 Ingleside Ave. (1950) to Towson, MD',
          text: 'Vernon, Josephine and Joan lived at 7946 Ingleside Avenue in 1950. Compare the Moag household at 7926 in the same district.',
          confidence: 'verified'
        },
        {
          title: 'A newspaper index entry to check',
          text: 'Check the masthead in the February 1925 Suburbanite Economist before associating the indexed editor with Josephine.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['dna-n-italy', 'dna-switzerland', 'dna-bavaria-austria'],
      documents: [
        {
          file: 'sources/henry-plattner-1900-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1900-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1900 U.S. Census (Chicago)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Records infant Josephine Plattner in the Chicago household of Henry and Josephina Plattner alongside brothers Martin and Henry John and grandmother Amelia Plattner.'
        },
        {
          file: 'sources/henry-plattner-1910-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1910-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1910 U.S. Census (Chicago)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Shows 11-year-old Josephine Plattner living with parents Henry & Josephina, brothers, and grandmother Amelia Plattner in Chicago.'
        },
        {
          file: 'sources/henry-plattner-1920-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1920-census.jpg',
          title: 'Henry, Frieda & Josephine Plattner — 1920 U.S. Census (Chicago)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Records unmarried Josephine living with father Henry Plattner and his second wife Frieda prior to her marriage to Vernon Swanson.'
        },
        {
          file: 'sources/vernon-swanson-1930-sf-census.jpg',
          thumb: 'sources/thumbs/vernon-swanson-1930-sf-census.jpg',
          title: 'Vernon & Josephine Swanson — 1930 U.S. Census (San Francisco, CA)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, San Francisco, California (2136 California St.)',
          notes: 'Documents Josephine living in San Francisco with husband Vernon Swanson (Accountant, Express Co.).'
        },
        {
          file: 'sources/vernon-swanson-1950-census.jpg',
          thumb: 'sources/thumbs/vernon-swanson-1950-census.jpg',
          title: 'Vernon, Josephine & Joan Swanson (7946 Ingleside Ave.) — 1950 Census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Chicago, Cook County, Illinois (7946 Ingleside Ave.)',
          notes: 'Vernon, Josephine and Joan lived at 7946 Ingleside Avenue in 1950. Compare the Moag household at 7926 in the same district.'
        },
        {
          file: 'sources/josephine-plattner-1988-sun-obit.jpg',
          thumb: 'sources/thumbs/josephine-plattner-1988-sun-obit.jpg',
          title: 'Josephine A. (Plattner) Swanson — Sept. 23, 1988 Baltimore Sun Death Notice',
          year: 1988,
          type: 'newspaper',
          citation: 'The Baltimore Sun, September 23, 1988, p. C13 / p. 37 (Newspapers.com)',
          notes: 'Verifies Sept. 20, 1988 passing, maiden name Plattner, Cathedral of Mary Our Queen Mass, Dulaney Valley Memorial Gardens burial, daughter Joan C. Moag, son-in-law John A. Moag Sr., and all six Moag grandchildren.'
        }
      ],
      chartNotes:
        'The 1900 household gives October 1898 in Illinois, and her Sept. 23, 1988 Baltimore Sun death notice verifies her Sept. 20, 1988 death, maiden name Plattner, and Dulaney Valley Memorial Gardens interment.',
      sources: [
        { label: 'The Baltimore Sun — Josephine A. Swanson Death Notice (Sept. 23, 1988, p. C13)', url: 'https://www.newspapers.com/image/378183895/' },
        { label: '1900, 1910, 1920 & 1950 Chicago Censuses & 1930 San Francisco Census', url: 'https://www.ancestry.com/' },
        { label: 'FamilySearch Ancestors (Plattner–Dorigalie Family Group)', url: 'https://ancestors.familysearch.org/' }
      ]
    },

    {
      id: 'svenson-norway',
      name: 'Svenson (father unidentified)',
      dates: '19th century',
      branch: 'swanson',
      generation: 4,
      status: 'open-gap',
      tagline: 'Identity and birthplace unresolved',
      summary:
        'No father appears with Carrie in 1900 or 1910. The children’s census entries differ on his birthplace, and a shared father for all three remains a hypothesis.',
      tidbits: [
        {
          title: '1900 vs. 1910 Census Marital & Parentage Clues',
          text: 'On the 1900 Chicago census (56 North Ann St.), Carrie Svenson is recorded as Divorced (D) with Clara (9) and Vernon (1), both reporting father born in Norway; the 1910 census (411 Campbell Ave.) marks Carrie widowed and lists Illinois as the father’s birthplace for Clara, Herbert, and Vernon. Neither schedule records the father’s given name, and a single shared father for all three children remains unproven without a marriage, divorce, or baptismal record.',
          confidence: 'verified'
        },
        {
          title: 'Setesdal (Bygland & Valle) DNA-Guided Search Area & Bode, Iowa Clue',
          text: 'Samuel Lang’s AncestryDNA Journey highlights Southern Norway’s Setesdal corridor (Bygland & Valle, Aust-Agder / neighboring Telemark–Vest-Agder), and Herbert Leo Swanson’s 1917 draft card records his birthplace as Bode, Humboldt County, Iowa — a community settled heavily by Setesdal emigrants. Together these narrow the research target to Bode Lutheran registers and Setesdal, though Setesdal remains a DNA-guided search area rather than paper-proven without a baptism naming both parents.',
          confidence: 'strong-lead'
        },
        {
          title: 'Pre-1923 Norwegian Patronymics & Farm Names',
          text: 'Before Norway’s 1923 Name Act (Lov om personnavn), rural Aust-Agder records typically combined a given name, a patronymic (-sen/-son), and a farm name (gårdsnavn). Because late-1800s emigrants frequently froze an inherited patronymic (such as Svendsen/Svenson) as an American surname, locating a Bode, Iowa baptism or Cook County marriage/divorce file is essential before searching Digitalarkivet departure lists.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'The spelling comes from the household surname. No given name, farm or divorce decree is documented.',
      nextLookups: [
        'Locate Herbert’s Bode-area baptism in 1895 and compare the parents with the Iowa state census. Record all names as written before searching Norway.',
        'Search Cook County Circuit/Superior Court divorce dockets (c. 1898–1900) and Chicago Norwegian Lutheran baptisms for Vernon (Dec. 13, 1898).'
      ],
      sources: [
        { label: '1900 U.S. Federal Census (Carrie Svenson marked Divorced, Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: 'Setesdalswiki (Setesdal Emigration & Bygland/Valle Farm Histories)', url: 'https://setesdalswiki.no/' },
        { label: 'Wikipedia: Setesdalslaget i Amerika (Est. June 30, 1909)', url: 'https://en.wikipedia.org/wiki/Setesdalslaget' },
        { label: 'Digitalarkivet (National Archives of Norway)', url: 'https://www.digitalarkivet.no/' }
      ]
    },

    {
      id: 'carrie-norway',
      name: 'Carrie Svenson / Swenson',
      nicknames: ['Carr Svenson', 'Kari', 'Karine', 'Karoline'],
      dates: 'Feb. 1866 – ?',
      birthYear: 1866,
      birthPlace: 'Norway',
      branch: 'swanson',
      generation: 4,
      status: 'conflict',
      tagline: 'Chicago washwoman born in Norway',
      summary:
        'In 1900 Carrie reported February 1866, immigration in 1882 and two children living. In 1910 Herbert appears alongside Clara and Vernon. The two schedules differ on age, marital status and the children’s paternal birthplace.',
      tidbits: [
        {
          title: 'The 1900 return',
          text: 'Carrie is marked divorced. The 1910 entry appears to read widowed. Neither supplies a husband’s name.',
          confidence: 'conflict'
        },
        {
          title: '1910 Census Adds Brother Herbert (Age 15) at 411 Campbell Ave.',
          text: 'Ten years later, the 1910 Chicago Census lists “Carrie Swenson” at 411 Campbell Ave. with three children in the household: Clara (19), son Herbert (15), and Vernon (11) — revealing a previously unknown older brother of Vernon Swanson.',
          confidence: 'verified'
        },
        {
          title: 'Tracing the family to Norway',
          text: 'The 1900 schedule names Norway but gives no parish. The 1910 immigration year is hard to read. Start with an Iowa baptism for Herbert.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-norway', 'dna-norway', 'dna-denmark'],
      documents: [
        {
          file: 'sources/carrie-svenson-1900-census.jpg',
          thumb: 'sources/thumbs/carrie-svenson-1900-census.jpg',
          title: 'Carr Svenson (Divorced) & Vernon (1) — 1900 U.S. Census (Chicago)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Chicago, Cook County, Illinois (56 North Ann St.)',
          notes: 'In 1900 the enumerator recorded February 1866, Norway, immigration in 1882, divorced status and two children, Clara and Vernon. Compare the differing entries in 1910.'
        },
        {
          file: 'sources/carrie-swenson-1910-census.jpg',
          thumb: 'sources/thumbs/carrie-swenson-1910-census.jpg',
          title: 'Carrie Swenson & Children — 1910 U.S. Census (Chicago, IL)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Chicago, Cook County, Illinois (411 Campbell Ave.)',
          notes: 'Documents Carrie Swenson at 411 Campbell Ave. with daughter Clara (19), son Herbert (15), and son Vernon (11).'
        }
      ],
      chartNotes:
        'Compare a Chicago marriage or divorce record with the 1895 Iowa records. Setesdal remains a search area only.',
      nextLookups: [
        'Locate Carrie’s Chicago death record and compare the parents and birth date with a Norwegian baptism and emigration entry.'
      ],
      sources: [
        { label: '1900 & 1910 U.S. Federal Censuses (Chicago, Cook Co., IL)', url: 'https://www.ancestry.com/' },
        { label: 'Setesdalswiki (Amerikafeber i Setesdal & Bygland/Valle Emigration)', url: 'https://setesdalswiki.no/' },
        { label: 'Digitalarkivet & Historisk befolkningsregister (Histreg.no)', url: 'https://histreg.no/' }
      ]
    },

    {
      id: 'henry-plattner',
      name: 'Henry Plattner',
      nicknames: ['Henricus Plattner', 'Henry Platner'],
      dates: 'May 17, 1870 – Aug. 2, 1947',
      birthYear: 1870,
      deathYear: 1947,
      birthPlace: 'Germany',
      deathPlace: 'DeMotte, Jasper County, Indiana',
      branch: 'plattner',
      generation: 4,
      status: 'verified',
      tagline: 'Chicago tinsmith and later resident of DeMotte, Indiana',
      summary:
        'Henry’s death certificate gives May 17, 1870 in Germany and names his parents. He naturalized in Cook County on October 6, 1892. His 1900 occupation was tinsmith. The 1910 schedule lists a clerk in Cook County employment.',
      tidbits: [
        {
          title: 'Cook County naturalization',
          text: 'The index card lists Germany and witness Rudolph Plattner. Neither the birth town nor a kinship with Rudolph is stated.',
          confidence: 'verified'
        },
        {
          title: '1947 Indiana Death Certificate Solves Parents & Death Place (DeMotte, IN)',
          text: 'The certificate gives Henry’s death in DeMotte, August 2, 1947, and St. Mary’s Cemetery in Evergreen Park for burial. His son Martin is the informant. The form supplies no grave number.',
          confidence: 'verified'
        },
        {
          title: 'Multi-Generational Home (1900–1910) & Second Wife Frieda (1920)',
          text: 'The 1900 and 1910 Chicago Censuses show Henry’s widowed mother Amalia (Amelia) Plattner living right in his household with Josephina and their children. Following Josephina’s June 1916 death, the 1920 Census reveals Henry had remarried a second wife named Frieda while daughter Josephine remained at home.',
          confidence: 'verified'
        },
        {
          title: '5234 S. Maplewood Ave. (Built 1893) & Latinized Catholic Register',
          text: 'His Gage Park single-family home at 5234 S. Maplewood Ave. (~954 sq. ft.) was built in 1893 (World’s Columbian Exposition year), and son Martin’s Jan. 16, 1895 Cook County birth register records him in Catholic Latin as Henricus Plattner.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['dna-bavaria-austria', 'dna-switzerland', 'dna-n-italy'],
      documents: [
        {
          file: 'sources/josephine-plattner-1916-il-death-cert.jpg',
          thumb: 'sources/thumbs/josephine-plattner-1916-il-death-cert.jpg',
          title: 'Josephine (Dorigelie) Plattner — June 21, 1916 Illinois Certificate of Death',
          year: 1916,
          type: 'death',
          citation: 'Illinois Certificate of Death #17831 (5234 S. Maplewood Ave., Chicago, June 21, 1916; FamilySearch ARK)',
          notes: 'Records cause of death (Apoplexy & Mitral regurgitation, 3 yrs 2 mos), Father Dorigelie (Austria), Mother Unknown (Austria), informant Henry Plattner, and St. Mary’s Cemetery burial via undertaker Joseph A. Kowske.'
        },
        {
          file: 'sources/martin-plattner-1918-euripides-outgoing.jpg',
          thumb: 'sources/thumbs/martin-plattner-1918-euripides-outgoing.jpg',
          title: 'Pvt. Martin R. Plattner — June 20, 1918 SS Euripides Outgoing Transport (Fold3)',
          year: 1918,
          type: 'military',
          citation: 'U.S. Army Transport Service Outgoing Passenger Lists (SS Euripides, Hoboken, June 20, 1918; Fold3)',
          notes: 'Documents Martin R. Plattner (#2095962) departing Hoboken for France aboard SS Euripides on June 20, 1918.'
        },
        {
          file: 'sources/martin-plattner-1919-maui-return.jpg',
          thumb: 'sources/thumbs/martin-plattner-1919-maui-return.jpg',
          title: 'Wagoner Martin R. Plattner (109th Inf., 28th Div.) — 1919 USS Maui Return Manifest',
          year: 1919,
          type: 'military',
          citation: 'U.S. Army Transport Service Incoming Passenger Lists (USS Maui, St. Nazaire Apr. 21 → Philadelphia May 3, 1919)',
          notes: 'Lists Wagoner Martin R. Plattner (#2095962), Supply Co., 109th Infantry, 28th Division returning home from France aboard USS Maui.'
        },
        {
          file: 'sources/henry-j-plattner-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/henry-j-plattner-1918-wwi-draft.jpg',
          title: 'Henry John Plattner — 1918 WWI Draft Card (Chicago, IL)',
          year: 1918,
          type: 'military',
          citation: 'U.S. World War I Draft Registration Cards, 1917–1918 (Chicago, Cook County, Illinois)',
          notes: 'The registrant reported November 22, 1896 and Chicago. The unit appears on his burial card.'
        },
        {
          file: 'sources/henry-j-plattner-1919-burial-front.jpg',
          thumb: 'sources/thumbs/henry-j-plattner-1919-burial-front.jpg',
          title: 'Pvt. Henry John Plattner — 1919 WWI Burial Card Front (Drowned in Ahr River, Germany)',
          year: 1919,
          type: 'military',
          citation: 'U.S. Army WWI Burial Case File Card (Front), Service #4246159, Co. C, 54th Inf. (Fold3)',
          notes: 'The burial card lists Pvt. Henry J. Plattner (#4246159, Co. C, 54th Inf.) “Rep’d drowned in Ahr River” May 14, 1919 and buried Grave #500, German Communal Cemetery, Adenau, Germany.'
        },
        {
          file: 'sources/henry-plattner-1892-naturalization.jpg',
          thumb: 'sources/thumbs/henry-plattner-1892-naturalization.jpg',
          title: 'Henry Plattner — 1892 Cook County Naturalization Card',
          year: 1892,
          type: 'vital',
          citation: 'Cook County, Illinois Naturalization Index Card (Oct. 6, 1892)',
          notes: 'Henry’s index card names witness Rudolph Plattner and gives October 6, 1892. It has no date or port of arrival.'
        },
        {
          file: 'sources/henry-plattner-1900-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1900-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1900 U.S. Census (Chicago)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Henry is a tinsmith. His wife’s birthplace is written as Germany here, against Austria in 1910 and 1916.'
        },
        {
          file: 'sources/henry-plattner-1910-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1910-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1910 U.S. Census (Chicago)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Henry’s occupation reads clerk, Cook County. The household includes Josephine, three children and his widowed mother.'
        },
        {
          file: 'sources/henry-plattner-1920-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1920-census.jpg',
          title: 'Henry, Frieda & Josephine Plattner — 1920 U.S. Census (Chicago)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Reveals Henry remarried to second wife Frieda following Josephina’s 1916 death, with daughter Josephine still living at home.'
        },
        {
          file: 'sources/henry-plattner-1947-in-death-cert.jpg',
          thumb: 'sources/thumbs/henry-plattner-1947-in-death-cert.jpg',
          title: 'Henry Plattner — 1947 Indiana Certificate of Death (DeMotte, IN)',
          year: 1947,
          type: 'death',
          citation: 'Indiana State Board of Health Certificate of Death (DeMotte, Jasper County, IN, Aug. 2, 1947)',
          notes: 'The certificate records death on August 2, 1947 in DeMotte. The informant reported May 17, 1870 in Germany and named Phillipp Plattner and Amelia Schlussel as the parents.'
        },
        {
          file: 'sources/henry-plattner-1947-tribune-obit.jpg',
          thumb: 'sources/thumbs/henry-plattner-1947-tribune-obit.jpg',
          title: 'Henry Plattner — Aug. 4, 1947 Chicago Tribune Death Notice',
          year: 1947,
          type: 'newspaper',
          citation: 'Chicago Tribune, August 4, 1947, p. 24 (Newspapers.com)',
          notes: 'Death notice linking DeMotte, IN back to 5234 S. Maplewood Ave., Chicago, naming wife Frieda, children Martin R., Josephine Swanson, late Henry, stepson Arthur E., St. Clare of Montefalco Church, and St. Mary’s Cemetery.'
        }
      ],
      chartNotes:
        'Seek Henry’s May 1870 baptism and the marriage of his parents. Zornheim and Nieder-Olm are search leads only.',
      sources: [
        { label: 'Chicago Tribune — Henry Plattner Death Notice (Aug. 4, 1947, p. 24)', url: 'https://www.newspapers.com/image/370459533/' },
        { label: 'Indiana Certificate of Death (DeMotte, Jasper Co., IN, Aug. 2, 1947)', url: 'https://www.ancestry.com/' },
        { label: 'Cook County Naturalization Index (Oct. 6, 1892) & 1900/1910/1920 Chicago Censuses', url: 'https://www.ancestry.com/' },
        { label: 'FamilySearch Ancestors (Henricus Plattner / Martin Robert Plattner)', url: 'https://ancestors.familysearch.org/' }
      ]
    },

    {
      id: 'josephine-dorigalie',
      name: 'Josephina (Dorigelie) Plattner',
      maidenName: 'Dorigelie (Dorigalie and Dorigell are search variants)',
      dates: 'Nov. 1, 1863 – June 21, 1916',
      birthYear: 1863,
      deathYear: 1916,
      birthPlace: 'Austria (1910 and 1916) or Germany (1900)',
      deathPlace: 'Chicago, Illinois',
      branch: 'plattner',
      generation: 4,
      status: 'conflict',
      tagline: 'Chicago resident at 5234 Maplewood, birthplace disputed',
      summary:
        'Josephine’s death certificate reports Austria and November 1, 1863. The 1910 census also records Austria. The 1900 schedule gives Germany for her and both parents. The passenger identification is uncertain.',
      tidbits: [
        {
          title: 'An age discrepancy on line 397',
          text: 'The Austrian passenger Josephine Dorighelli is 30. The Chicago woman would have been 25. A similar surname and an immigration year are insufficient to identify her.',
          confidence: 'conflict'
        },
        {
          title: 'June 21, 1916 Illinois Death Certificate #17831 & Undertaker Joseph A. Kowske',
          text: 'Henry Plattner was informant on the certificate. It gives the father’s surname and describes the mother as unknown. The medical entries read apoplexy and mitral regurgitation.',
          confidence: 'verified'
        },
        {
          title: 'Parish still unknown',
          text: 'Neither Austria nor the surname establishes Tyrol or Trentino. Compare the Chicago marriage entry with a parish baptism before assigning a village.',
          confidence: 'strong-lead'
        },
        {
          title: 'Surname on the death certificate',
          text: 'The certificate gives Dorigelie. Compare the spellings in the original marriage and children’s birth entries before identifying the passenger as the same woman.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['dna-n-italy', 'dna-switzerland', 'dna-bavaria-austria'],
      documents: [
        {
          file: 'sources/josephine-dorighelli-1889-arrival.jpg',
          thumb: 'sources/thumbs/josephine-dorighelli-1889-arrival.jpg',
          title: 'Josephine Dorighelli — possible 1889 manifest match, line 397',
          year: 1889,
          type: 'vital',
          citation: 'New York Passenger Arrival Lists, SS La Bourgogne from Le Havre (July 29, 1889)',
          notes: 'Passenger 397 is Josephine Dorighelli, 30, from Austria. The age is several years too high for a November 1863 birth. The page lacks the vessel heading. Treat this as a possible match.'
        },
        {
          file: 'sources/henry-plattner-1900-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1900-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1900 U.S. Census (Chicago)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'The schedule gives November 1863, Germany, immigration 1889, four children born and three living. Compare Austria on the death return and in 1910.'
        },
        {
          file: 'sources/henry-plattner-1910-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1910-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1910 U.S. Census (Chicago)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'The 1910 census gives Austria for Josephine. The 1900 census gives Germany. Henry’s mother Amelia is listed in the household.'
        },
        {
          file: 'sources/josephine-plattner-1916-il-death-cert.jpg',
          thumb: 'sources/thumbs/josephine-plattner-1916-il-death-cert.jpg',
          title: 'Josephine (Dorigelie) Plattner — June 21, 1916 Illinois Certificate of Death',
          year: 1916,
          type: 'death',
          citation: 'Illinois Certificate of Death #17831 (5234 S. Maplewood Ave., Chicago, June 21, 1916; FamilySearch ARK)',
          notes: 'Records cause of death (Apoplexy & Mitral regurgitation, 3 yrs 2 mos), Father Dorigelie (Austria), Mother Unknown (Austria), informant Henry Plattner, and St. Mary’s Cemetery burial via undertaker Joseph A. Kowske.'
        }
      ],
      chartNotes:
        'Passenger age and reported birthplace need reconciliation. The informant did not give either parent’s first name.',
      nextLookups: [
        'Obtain the Chicago church marriage entry for Henry and Josephine, then search the named parish for a baptism near November 1, 1863. Check the La Bourgogne manifest header and adjacent pages.'
      ],
      sources: [
        { label: 'Illinois Certificate of Death #17831 (June 21, 1916, FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-89GX-BKD1' },
        { label: 'SS La Bourgogne NY Passenger Arrival (July 29, 1889) & 1900/1910 Chicago Censuses', url: 'https://www.ancestry.com/' },
        { label: 'Trentino Genealogy (Dorighelli / Dorigatti / Dorigo Surname Origins)', url: 'https://trentinogenealogy.com/' },
        { label: 'Degree of Honor Protective Association History', url: 'https://www.degreeofhonor.com/' }
      ]
    },

    {
      id: 'phillip-plattner-ii',
      nextLookups: [
        "Obtain the Cook County death returns for the proposed couple in 1895 and 1919. Check a German birthplace against Henry’s original baptism before assigning a parish."
      ],
      name: 'Phillip Plattner II',
      dates: '1835 – July 4, 1895',
      birthYear: 1835,
      deathYear: 1895,
      birthPlace: 'Germany',
      deathPlace: 'Chicago, Illinois',
      branch: 'plattner',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Father named on Henry’s 1947 death record',
      summary:
        'The Indiana certificate gives a father named Phillipp Plattner, born in Germany. It provides no suffix, birth town or death date.',
      tidbits: [
        {
          title: 'Father named in Henry’s death record',
          text: 'Compare the father named by Martin R. Plattner in 1947 with Henry’s German baptism. The generational suffix is a research label.',
          confidence: 'verified'
        },
        {
          title: 'Possible Chicago death and burial',
          text: 'Check the Cook County death register for July 4, 1895 and the Mount Greenwood burial ledger for an address or next of kin linking this man to Henry.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['dna-bavaria-austria', 'dna-switzerland'],
      documents: [
        {
          file: 'sources/henry-plattner-1947-in-death-cert.jpg',
          thumb: 'sources/thumbs/henry-plattner-1947-in-death-cert.jpg',
          title: 'Henry Plattner — 1947 Indiana Certificate of Death (Names Parents)',
          year: 1947,
          type: 'death',
          citation: 'Indiana State Board of Health Certificate of Death (DeMotte, IN, Aug. 2, 1947)',
          notes: 'Explicitly records Henry Plattner’s parents as Phillip Plattner and Amelia Schlussel.'
        }
      ],
      sources: [
        { label: 'Henry Plattner 1947 Indiana Certificate of Death (Naming Phillip Plattner)', url: 'https://www.ancestry.com/' },
        { label: 'Chicago / Mount Greenwood Cemetery Burial Record (July 4, 1895)', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'amalia-schlussel-plattner',
      nextLookups: [
        "Obtain the Cook County death returns for the proposed couple in 1895 and 1919. Check a German birthplace against Henry’s original baptism before assigning a parish."
      ],
      name: 'Amalia Rosalia (Schlüssel) Plattner',
      maidenName: 'Schlüssel',
      nicknames: ['Amelia Schlussel'],
      dates: 'Oct. 1, 1834 – June 12, 1919',
      birthYear: 1834,
      deathYear: 1919,
      birthPlace: 'Germany',
      deathPlace: 'Chicago, Illinois',
      branch: 'plattner',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Henry’s widowed mother in the Chicago census',
      summary:
        'The 1900 schedule lists Amelia, born October 1834 in Germany. The 1947 certificate gives her surname as Schlussel. The specific village and additional names need confirmation.',
      tidbits: [
        {
          title: 'Maiden name in the Indiana return',
          text: 'Martin R. Plattner supplied the information on Henry’s death record. A German marriage entry would help verify Amelia’s parentage.',
          confidence: 'verified'
        },
        {
          title: 'Two Decades Inside Son Henry’s Household (1900 & 1910 Censuses)',
          text: 'The 1900 census gives 1884 as the immigration year for both Amelia and Henry. It does not say that they travelled together. Amelia is still listed in his household in 1910.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-bavaria-austria'],
      documents: [
        {
          file: 'sources/henry-plattner-1900-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1900-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1900 U.S. Census (Chicago)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Lists widowed mother Amelia Plattner (b. Oct. 1834 Germany, immig. 1884) living in son Henry Plattner’s Chicago home.'
        },
        {
          file: 'sources/henry-plattner-1910-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1910-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1910 U.S. Census (Chicago)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Shows Amelia Plattner still residing in son Henry’s household in Chicago at age 75.'
        },
        {
          file: 'sources/henry-plattner-1947-in-death-cert.jpg',
          thumb: 'sources/thumbs/henry-plattner-1947-in-death-cert.jpg',
          title: 'Henry Plattner — 1947 Indiana Certificate of Death (Names Amelia Schlussel)',
          year: 1947,
          type: 'death',
          citation: 'Indiana State Board of Health Certificate of Death (DeMotte, IN, Aug. 2, 1947)',
          notes: 'Confirms Henry Plattner’s mother as Amelia Schlussel.'
        }
      ],
      sources: [
        { label: '1900 & 1910 U.S. Federal Censuses (Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: 'Illinois Deaths & Stillbirths Index (Amalia Plattner, June 12, 1919, father John Schlissel)', url: 'https://www.ancestry.com/' },
        { label: 'Henry Plattner 1947 Indiana Certificate of Death', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'martin-robert-plattner',
      name: 'Martin Robert Plattner',
      dates: 'Jan. 15, 1895 – July 12, 1963',
      birthYear: 1895,
      deathYear: 1963,
      birthPlace: 'Chicago, Illinois',
      deathPlace: 'Illinois (buried Forest Park, Illinois)',
      branch: 'plattner',
      generation: 3,
      status: 'verified',
      tagline: 'Wagoner, Supply Company, 109th Infantry, serial 2095962',
      summary:
        'His 1917 draft card gives January 15, 1895, Chicago. The Euripides outbound list and Maui return list agree on his serial number and his father’s name and address.',
      tidbits: [
        {
          title: 'Exact WWI Troopships & Service Number (#2095962): Camp Pike → SS Euripides → USS Maui',
          text: 'Martin is on line 158 of the Euripides list, June 20, 1918, with serial 2095962 entered below a cancelled number. Line 86 of the Maui list repeats 2095962 and names his father at the same address.',
          confidence: 'verified'
        },
        {
          title: 'Change in rank between transport lists',
          text: 'Private on the outbound list, Martin appears as a wagoner in the 109th Infantry on the return. These records do not describe individual combat.',
          confidence: 'verified'
        },
        {
          title: 'American Legion Couple at 5617 S. Homan Ave. (Three Links Post No. 361)',
          text: 'Moved just 8 blocks west of his childhood home to 5617 S. Homan Ave. in Gage Park. On Sept. 15, 1938 (Southtown Economist), wife Alice Plattner was slated for installation as 2nd Vice President of Three Links Unit No. 361, American Legion Auxiliary (Pythian Temple, 6455 S. Marshfield); on Sept. 24, 1941 (Suburbanite Economist, p. 24), Martin served as installing officer at Three Links American Legion Hall for Outrite Inc., Council No. 3.',
          confidence: 'strong-lead'
        },
        {
          title: 'Family & Concordia Cemetery Burial',
          text: 'Married Alice Bertha Rempet (1898–1986) on Nov. 23, 1921 in Cook County, Illinois; father of Robert Martin Plattner (1923–2010) and Marilyn Jane (Edward) Riebow (per his July 14, 1963 Chicago Tribune death notice). Died July 12, 1963 at age 68 with interment at Concordia Cemetery [Forest Park, Illinois]. Distinct from elder German-born Martin Plattner (b. ~1872) at 6107 S. Artesian Ave.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['dna-n-italy', 'dna-switzerland', 'dna-bavaria-austria'],
      documents: [
        {
          file: 'sources/henry-plattner-1920-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1920-census.jpg',
          title: 'Henry, Frieda & Josephine Plattner — 1920 U.S. Census (Chicago)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Records unmarried Josephine living with father Henry Plattner and his second wife Frieda prior to her marriage to Vernon Swanson.'
        },
        {
          file: 'sources/henry-plattner-1947-in-death-cert.jpg',
          thumb: 'sources/thumbs/henry-plattner-1947-in-death-cert.jpg',
          title: 'Henry Plattner — 1947 Indiana Certificate of Death (DeMotte, IN)',
          year: 1947,
          type: 'death',
          citation: 'Indiana State Board of Health Certificate of Death (DeMotte, Jasper County, IN, Aug. 2, 1947)',
          notes: 'The certificate records death on August 2, 1947 in DeMotte. The informant reported May 17, 1870 in Germany and named Phillipp Plattner and Amelia Schlussel as the parents.'
        },
        {
          file: 'sources/henry-plattner-1900-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1900-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1900 U.S. Census (Chicago)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Shows 5-year-old Martin Plattner living with parents Henry & Josephina, younger siblings Henry and Josephine, and grandmother Amelia.'
        },
        {
          file: 'sources/henry-plattner-1910-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1910-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1910 U.S. Census (Chicago)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Lists 15-year-old Martin Plattner in his parents’ Chicago household prior to WWI service.'
        },
        {
          file: 'sources/martin-plattner-1917-wwi-draft.jpg',
          thumb: 'sources/thumbs/martin-plattner-1917-wwi-draft.jpg',
          title: 'Martin Robert Plattner — 1917 WWI Draft Card (Chicago, IL)',
          year: 1917,
          type: 'military',
          citation: 'U.S. World War I Draft Registration Cards, 1917–1918 (Chicago, Cook County, Illinois)',
          notes: 'Martin gave January 15, 1895 and Chicago, Illinois. His employer is listed separately from the place of employment.'
        },
        {
          file: 'sources/martin-plattner-1918-euripides-outgoing.jpg',
          thumb: 'sources/thumbs/martin-plattner-1918-euripides-outgoing.jpg',
          title: 'Pvt. Martin R. Plattner — June 20, 1918 SS Euripides Outgoing Transport (Fold3)',
          year: 1918,
          type: 'military',
          citation: 'U.S. Army Transport Service Outgoing Passenger Lists (SS Euripides, Hoboken, June 20, 1918; Fold3)',
          notes: 'Documents Martin R. Plattner (#2095962) departing Hoboken for France aboard SS Euripides on June 20, 1918.'
        },
        {
          file: 'sources/martin-plattner-1919-maui-return.jpg',
          thumb: 'sources/thumbs/martin-plattner-1919-maui-return.jpg',
          title: 'Wagoner Martin R. Plattner (109th Inf., 28th Div.) — 1919 USS Maui Return Manifest',
          year: 1919,
          type: 'military',
          citation: 'U.S. Army Transport Service Incoming Passenger Lists (USS Maui, St. Nazaire Apr. 21 → Philadelphia May 3, 1919)',
          notes: 'Lists Wagoner Martin R. Plattner (#2095962), Supply Co., 109th Infantry, 28th Division returning home from France aboard USS Maui.'
        },
        {
          file: 'sources/martin-robert-plattner-1963-tribune-obit.jpg',
          thumb: 'sources/thumbs/martin-robert-plattner-1963-tribune-obit.jpg',
          title: 'Martin R. Plattner — July 14, 1963 Chicago Tribune Death Notice',
          year: 1963,
          type: 'newspaper',
          citation: 'Chicago Tribune, July 14, 1963, p. 48 (Newspapers.com)',
          notes: 'Confirms wife Alice née Rempet, children Robert M. (Lila) and Marilyn Jane (Edward) Riebow, sister Josephine (Vernon) Swanson, late brother Henry, stepmother Frieda Plattner, stepbrother Arthur Plattner, and Concordia Cemetery [Forest Park] burial.'
        }
      ],
      chartNotes:
        'Both manifests identify Martin. Use January 15 as the date he reported, pending comparison with the original Chicago birth register.',
      sources: [
        { label: 'Chicago Tribune — Martin R. Plattner Death Notice (July 14, 1963, p. 48)', url: 'https://www.newspapers.com/image/374667227/' },
        { label: 'Fold3 — SS Euripides Outgoing Army Transport Manifest (June 20, 1918)', url: 'https://www.fold3.com/sub-image/623220491' },
        { label: '1917 WWI Draft Card & 1919 USS Maui Return Manifest (Ancestry/NARA)', url: 'https://www.ancestry.com/' },
        { label: 'The Twenty-Eighth Division: Pennsylvania’s Guard in the World War (Internet Archive)', url: 'https://archive.org/' },
        { label: 'Southtown Economist (Sept. 15, 1938) & Suburbanite Economist (Sept. 24, 1941, p. 24) via NewspaperArchive', url: 'https://newspaperarchive.com/' }
      ]
    },

    {
      id: 'henry-john-plattner',
      name: 'Henry John Plattner',
      dates: 'Nov. 22, 1896 – May 14, 1919',
      birthYear: 1896,
      deathYear: 1919,
      birthPlace: 'Chicago, Illinois',
      deathPlace: 'Ahr River, Germany (reported drowning)',
      branch: 'plattner',
      generation: 3,
      status: 'verified',
      tagline: 'Private, Company C, 54th Infantry, serial 4246159',
      summary:
        'His draft registration gives November 22, 1896 in Chicago. The Army recorded a reported drowning in the Ahr River on May 14, 1919, followed by burial at Adenau. His remains reached Chicago the following year.',
      tidbits: [
        {
          title: 'Reported drowning',
          text: 'The card reads “Rep’d drowned in Ahr River” and gives May 14, 1919. Adenau is the recorded burial site.',
          confidence: 'verified'
        },
        {
          title: 'From Grave #500 in Adenau, Germany Home Aboard USAT Princess Matoika (1920)',
          text: 'The reverse traces removal on August 9, 1920, shipment via Antwerp and Hoboken and receipt in Chicago on September 24.',
          confidence: 'verified'
        },
        {
          title: 'A name common to two records',
          text: 'Joseph A. Kowske appears on Josephine’s death certificate and as consignee on the removal card. The card’s final cemetery field is blank.',
          confidence: 'verified'
        },
        {
          title: 'Two Maplewood addresses on the 1918 card',
          text: 'Henry John recorded 5338 S. Maplewood for himself and 5234 for his nearest relative Henry. The burial card identifies the elder Henry as his father.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-n-italy', 'dna-switzerland', 'dna-bavaria-austria'],
      documents: [
        {
          file: 'sources/henry-plattner-1900-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1900-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1900 U.S. Census (Chicago)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Records young Henry John Plattner in his parents’ Chicago household alongside brother Martin, baby sister Josephine, and grandmother Amelia.'
        },
        {
          file: 'sources/henry-plattner-1910-census.jpg',
          thumb: 'sources/thumbs/henry-plattner-1910-census.jpg',
          title: 'Henry, Josephine & Mother Amelia Plattner — 1910 U.S. Census (Chicago)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Chicago, Cook County, Illinois',
          notes: 'Shows teenage Henry John Plattner in Chicago eight years before his WWI service with the 54th U.S. Infantry.'
        },
        {
          file: 'sources/henry-j-plattner-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/henry-j-plattner-1918-wwi-draft.jpg',
          title: 'Henry John Plattner — 1918 WWI Draft Card (Chicago, IL)',
          year: 1918,
          type: 'military',
          citation: 'U.S. World War I Draft Registration Cards, 1917–1918 (Chicago, Cook County, Illinois)',
          notes: 'The registrant reported November 22, 1896 and Chicago. The unit appears on his burial card.'
        },
        {
          file: 'sources/henry-j-plattner-1919-burial-front.jpg',
          thumb: 'sources/thumbs/henry-j-plattner-1919-burial-front.jpg',
          title: 'Pvt. Henry John Plattner — 1919 WWI Burial Card Front (Drowned in Ahr River, Germany)',
          year: 1919,
          type: 'military',
          citation: 'U.S. Army WWI Burial Case File Card (Front), Service #4246159, Co. C, 54th Inf. (Fold3)',
          notes: 'The burial card lists Pvt. Henry J. Plattner (#4246159, Co. C, 54th Inf.) “Rep’d drowned in Ahr River” May 14, 1919 and buried Grave #500, German Communal Cemetery, Adenau, Germany.'
        },
        {
          file: 'sources/henry-j-plattner-1920-burial-back.jpg',
          thumb: 'sources/thumbs/henry-j-plattner-1920-burial-back.jpg',
          title: 'Pvt. Henry John Plattner — 1920 WWI Burial Card Back (Repatriated USAT Princess Matoika)',
          year: 1920,
          type: 'military',
          citation: 'U.S. Army WWI Burial Case File Card (Back), Service #4246159 (Fold3)',
          notes: 'The card traces shipment via Antwerp and Hoboken to Chicago. Joseph A. Kowske is the consignee. The reburial and cemetery fields are blank.'
        },
        {
          file: 'sources/henry-john-plattner-1919-minneapolis-casualties.jpg',
          thumb: 'sources/thumbs/henry-john-plattner-1919-minneapolis-casualties.jpg',
          title: 'Pvt. Henry J. Plattner (Official Army Casualty List) — July 14, 1919 Minneapolis Journal',
          year: 1919,
          type: 'newspaper',
          citation: 'The Minneapolis Journal (MN), July 14, 1919, p. 6 (Newspapers.com)',
          notes: 'Official U.S. Army WWI casualty release listing "Private Henry J. Plattner, Chicago" under "DIED FROM ACCIDENT, OTHER CAUSES."'
        },
        {
          file: 'sources/henry-john-plattner-1919-comeback-missing.jpg',
          thumb: 'sources/thumbs/henry-john-plattner-1919-comeback-missing.jpg',
          title: 'Pvt. Henry J. Plattner ("Port of Missing Men" Inquiry) — Aug. 6, 1919 Walter Reed Come-Back',
          year: 1919,
          type: 'newspaper',
          citation: 'The Come-Back (Walter Reed General Hospital, Washington, D.C.), August 6, 1919, p. 10 (Newspapers.com)',
          notes: 'Inquiry filed by across-the-street neighbor Miss Louise C. Hummel (5233 S. Maplewood Ave., Chicago) noting Henry’s captain unofficially reported June 2, 1919 that he drowned at Hönningen, Germany on May 14, 1919.'
        }
      ],
      chartNotes:
        'Obtain the cemetery interment register or Chicago burial permit for the final resting place.',
      sources: [
        { label: 'The Minneapolis Journal — U.S. Army Casualty List (July 14, 1919, p. 6)', url: 'https://www.newspapers.com/image/810807495/' },
        { label: 'The Come-Back (Walter Reed) — "The Port of Missing Men" Inquiry (Aug. 6, 1919, p. 10)', url: 'https://www.newspapers.com/image/1141880026/' },
        { label: 'Fold3 — WWI Burial Card Front (#4246159, Drowned in Ahr River, May 14, 1919)', url: 'https://www.fold3.com/image/705196847' },
        { label: 'Fold3 — WWI Burial Card Back (Disinterred Aug. 9, 1920; USAT Princess Matoika)', url: 'https://www.fold3.com/image/705196848' },
        { label: '1918 WWI Draft Card (Chicago, IL, DOB Nov. 22, 1896)', url: 'https://www.ancestry.com/' },
        { label: 'Recollections of a Recruit: Official History of the 54th U.S. Infantry (Internet Archive, 1919)', url: 'https://archive.org/stream/recollectionsofr00mabr/recollectionsofr00mabr_djvu.txt' }
      ]
    },

    {
      id: 'elder-martin-plattner',
      name: 'Martin Plattner (Sr.)',
      dates: 'c. 1872 – July 1948',
      birthYear: 1872,
      deathYear: 1948,
      birthPlace: 'Germany',
      deathPlace: 'Chicago, Illinois',
      branch: 'plattner',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Past Master of John B. Sherman Lodge No. 880 (6107 S. Artesian Ave.); candidate sibling of Henry Plattner',
      summary:
        'German-born Chicago namesake (b. c. 1872) living one street east of Henry Plattner at 6107 S. Artesian Avenue; died mid-July 1948 (funeral July 17, 1948 at Auburn Park Masonic Temple, Fairmount Cemetery). His July 16, 1948 Chicago Tribune death notice names late wife Christine, four children (John, Ann, Fred, and Thomas), six grandchildren, and Masonic leadership as Past Master of John B. Sherman Lodge No. 880. Keep distinct from Henry’s son Martin Robert Plattner (1895–1963); exact kinship to Henry remains provisional pending a record naming his parents.',
      tidbits: [
        {
          title: 'July 16, 1948 Chicago Tribune Notice: 6107 S. Artesian Ave. & Masonic Past Master',
          text: 'The July 16, 1948 Chicago Tribune resolves his death to mid-July 1948, confirms his 6107 S. Artesian Avenue home, late wife Christine, four children (John, Ann, Fred, and Thomas), six grandchildren, Past Master status in John B. Sherman Lodge No. 880 A.F. & A.M., service at Auburn Park Masonic Temple (7832 S. Union Ave.), and burial at Fairmount Cemetery.',
          confidence: 'verified'
        },
        {
          title: 'Proposed family connection',
          text: 'A shared surname and neighboring South Side Chicago addresses (6107 S. Artesian vs. 5234 S. Maplewood) make kinship plausible, but his 1948 Cook County death certificate or German baptismal entry is needed to verify whether his parents were Phillip Plattner and Amelia Schlussel.',
          confidence: 'strong-lead'
        },
        {
          title: 'Martin Robert Plattner',
          text: 'The military transport records identify Martin R. Plattner by service number 2095962. They supply no evidence of the older Martin’s parentage.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/elder-martin-plattner-1948-tribune-obit.jpg',
          thumb: 'sources/thumbs/elder-martin-plattner-1948-tribune-obit.jpg',
          title: 'Martin Plattner (6107 S. Artesian Ave., Masonic Past Master) — July 16, 1948 Chicago Tribune',
          year: 1948,
          type: 'newspaper',
          citation: 'Chicago Tribune, Friday, July 16, 1948, p. 29 (Death Notices, Newspapers.com)',
          notes: 'Resolves death to mid-July 1948, confirms 6107 S. Artesian Ave., late wife Christine, four children (John, Ann, Fred, Thomas), Past Master of John B. Sherman Lodge No. 880, and Fairmount Cemetery burial.'
        }
      ],
      chartNotes:
        'The July 16, 1948 Tribune notice places his death in mid-July 1948 and confirms his address, wife Christine, and four children. The dashed line to Henry Plattner remains a proposed sibling relationship until a record naming his parents is checked.',
      nextLookups: [
        'Pull the July 1948 Cook County death certificate for Martin Plattner (6107 S. Artesian Ave.) to verify his exact death day and parents’ names against Henry Plattner’s parents.'
      ],
      sources: [
        { label: 'Chicago Tribune — Martin Plattner Death Notice (July 16, 1948, p. 29 via Newspapers.com)', url: 'https://www.newspapers.com/image/371947015/' },
        { label: 'Southtown Economist (Dec. 6, 1944, p. 23 via NewspaperArchive)', url: 'https://newspaperarchive.com/' },
        { label: 'FamilySearch Ancestors (Son Thomas Albert Plattner, 1905–1976)', url: 'https://ancestors.familysearch.org/' }
      ]
    }
  ]);

  FAMILY_DATA.addEdges([
    { from: 'vernon-swanson', to: 'joan-swanson-moag', type: 'parent' },
    { from: 'josephine-plattner', to: 'joan-swanson-moag', type: 'parent' },
    { from: 'svenson-norway', to: 'vernon-swanson', type: 'candidate-parent' },
    { from: 'carrie-norway', to: 'vernon-swanson', type: 'parent' },
    { from: 'svenson-norway', to: 'herbert-leo-swanson', type: 'candidate-parent' },
    { from: 'carrie-norway', to: 'herbert-leo-swanson', type: 'parent' },
    { from: 'svenson-norway', to: 'clara-m-swanson', type: 'candidate-parent' },
    { from: 'carrie-norway', to: 'clara-m-swanson', type: 'parent' },
    { from: 'henry-plattner', to: 'josephine-plattner', type: 'parent' },
    { from: 'josephine-dorigalie', to: 'josephine-plattner', type: 'parent' },
    { from: 'henry-plattner', to: 'martin-robert-plattner', type: 'parent' },
    { from: 'josephine-dorigalie', to: 'martin-robert-plattner', type: 'parent' },
    { from: 'henry-plattner', to: 'henry-john-plattner', type: 'parent' },
    { from: 'josephine-dorigalie', to: 'henry-john-plattner', type: 'parent' },
    { from: 'phillip-plattner-ii', to: 'henry-plattner', type: 'parent' },
    { from: 'amalia-schlussel-plattner', to: 'henry-plattner', type: 'parent' },
    { from: 'vernon-swanson', to: 'josephine-plattner', type: 'spouse' },
    { from: 'svenson-norway', to: 'carrie-norway', type: 'candidate-spouse' },
    { from: 'henry-plattner', to: 'josephine-dorigalie', type: 'spouse' },
    { from: 'phillip-plattner-ii', to: 'amalia-schlussel-plattner', type: 'spouse' },
    {
      from: 'henry-plattner',
      to: 'elder-martin-plattner',
      type: 'candidate-sibling',
      label: 'Possible brother / cousin',
      note: 'German-born Martin Plattner (b. c. 1872) lived one street east at 6107 S. Artesian Ave. and married Dec. 1894 — one month before Henry named his eldest son Martin.'
    }
  ]);

  FAMILY_DATA.addTimeline([
    {
      id: 'tl-sp-rheinhessen-1834',
      year: '1834–35',
      sortYear: 1834,
      title: 'Proposed birth years of Henry Plattner’s parents',
      text: 'The 1900 census gives October 1834 and Germany for Amelia. Henry’s death certificate names both parents and gives Germany for each. Phillip’s year and the proposed villages need parish records.',
      branch: 'plattner',
      personIds: ['amalia-schlussel-plattner', 'phillip-plattner-ii']
    },
    {
      id: 'tl-sp-dorigelie-1863',
      year: 'Nov. 1, 1863',
      sortYear: 1863,
      title: 'Josephine Plattner’s reported birth in Austria',
      text: 'Her 1916 death certificate reports November 1, 1863 in Austria. The 1900 Chicago schedule gives the same month and year but records Germany.',
      branch: 'plattner',
      personIds: ['josephine-dorigalie']
    },
    {
      id: 'tl-sp-carrie-1866',
      year: 'Feb. 1866',
      sortYear: 1866,
      title: 'Carrie’s reported birth in Norway',
      text: 'The 1900 census gives February 1866, Norway and immigration in 1882. The farm and parish remain unknown.',
      branch: 'swanson',
      personIds: ['carrie-norway', 'svenson-norway']
    },
    {
      id: 'tl-sp-henry-1870',
      year: 'May 17, 1870',
      sortYear: 1870,
      title: 'Henry Plattner’s reported birth in Germany',
      text: 'His Indiana death certificate gives May 17, 1870, Germany and names both parents. The town is absent.',
      branch: 'plattner',
      personIds: ['henry-plattner', 'phillip-plattner-ii', 'amalia-schlussel-plattner']
    },
    {
      id: 'tl-sp-dorighelli-1889',
      year: 'July 29, 1889',
      sortYear: 1889,
      title: 'Possible passenger match for Josephine Dorighelli',
      text: 'The manifest attributed to La Bourgogne includes a 30-year-old Austrian woman on line 397. A November 1863 birth would make Josephine 25 in July 1889. Verify the voyage header and search for a second identifying record.',
      branch: 'plattner',
      personIds: ['josephine-dorigalie']
    },
    {
      id: 'tl-sp-marriage-1892',
      year: 'Oct. 6, 1892',
      sortYear: 1892,
      title: 'Henry Plattner naturalizes in Cook County',
      text: 'The naturalization card gives October 6 and names Rudolph Plattner as witness. It records no marriage date or relationship to Rudolph.',
      branch: 'plattner',
      personIds: ['henry-plattner', 'josephine-dorigalie']
    },
    {
      id: 'tl-sp-bode-1895',
      year: 'Feb. 11, 1895',
      sortYear: 1895,
      title: 'Herbert Leo Swanson born in Bode, Iowa',
      text: 'His June 1917 draft registration gives February 11, 1895 and Bode, Iowa. The 1910 census reports Iowa for Herbert.',
      branch: 'swanson',
      personIds: ['herbert-leo-swanson', 'carrie-norway', 'svenson-norway']
    },
    {
      id: 'tl-sp-gagepark-1895',
      year: 'Jan. 15, 1895',
      sortYear: 1895,
      title: 'Martin Robert Plattner born in Chicago',
      text: 'Martin gives January 15, 1895 on his signed draft card. Compare the original Cook County birth register.',
      branch: 'plattner',
      personIds: ['martin-robert-plattner', 'henry-plattner', 'josephine-dorigalie']
    },
    {
      id: 'tl-sp-vernon-josephine-1898',
      year: 'Oct.–Dec. 1898',
      sortYear: 1898,
      title: 'Josephine Plattner and Vernon Swanson',
      text: 'The 1900 Plattner schedule gives October 1898 for Josephine. Vernon’s draft card gives December 13, 1898, while the 1900 Svenson household gives January 1899.',
      branch: 'swanson',
      personIds: ['vernon-swanson', 'josephine-plattner']
    },
    {
      id: 'tl-sp-carrie-census-1900',
      year: '1900–10',
      sortYear: 1900,
      title: 'The Svenson and Swenson households in Chicago',
      text: 'The 1900 schedule lists Clara and Vernon with their mother. Herbert is also present in 1910. The returns differ on Carrie’s marital status and the children’s paternal birthplace.',
      branch: 'swanson',
      personIds: ['carrie-norway', 'clara-m-swanson', 'herbert-leo-swanson', 'vernon-swanson']
    },
    {
      id: 'tl-sp-josephina-1916',
      year: 'June 21, 1916',
      sortYear: 1916,
      title: 'Death of Josephina Dorigelie Plattner (Age 52, IL Death Cert #17831)',
      text: 'Josephine died at 5234 Maplewood in Chicago. The certificate gives apoplexy with mitral regurgitation contributing. Henry was the informant.',
      branch: 'plattner',
      personIds: ['josephine-dorigalie', 'henry-plattner', 'josephine-plattner']
    },
    {
      id: 'tl-sp-wwi-1918',
      year: '1918–19',
      sortYear: 1918,
      title: 'Vernon registers and Martin sails on Euripides',
      text: 'In September, Vernon names Clara on his registration. Martin’s June outbound list gives private, infantry, serial 2095962. The 1919 return list calls him a wagoner in the 109th Infantry.',
      branch: 'plattner',
      personIds: ['vernon-swanson', 'clara-m-swanson', 'martin-robert-plattner', 'amalia-schlussel-plattner']
    },
    {
      id: 'tl-sp-henry-john-1919',
      year: 'May 14, 1919',
      sortYear: 1919,
      title: 'Henry J. Plattner reported drowned in the Ahr River',
      text: 'His burial card records May 14, 1919 and burial the next day in grave 500 at Adenau. The reverse traces his remains to a Chicago undertaker in September 1920.',
      branch: 'plattner',
      personIds: ['henry-john-plattner', 'henry-plattner', 'josephine-dorigalie']
    },
    {
      id: 'tl-sp-sf-1930',
      year: '1930',
      sortYear: 1930,
      title: 'Vernon & Josephine Swanson Live in San Francisco (2136 California St.)',
      text: 'The schedule at 2136 California Street, San Francisco, lists Vernon as an accountant at an express company and Josephine as his wife. Both are 31.',
      branch: 'swanson',
      personIds: ['vernon-swanson', 'josephine-plattner']
    },
    {
      id: 'tl-sp-joan-1933',
      year: '1933',
      sortYear: 1933,
      title: 'Research lead · Birth of Joan C. Swanson in Chicago',
      text: 'Born Mar. 19, 1933 in Chicago to Vernon Swanson and Josephine Anna Plattner; later excels at Aquinas Dominican High School (National Honor Society).',
      branch: 'swanson',
      personIds: ['joan-swanson-moag', 'vernon-swanson', 'josephine-plattner']
    },
    {
      id: 'tl-sp-legion-1938',
      year: '1938–41',
      sortYear: 1938,
      title: 'Research lead · Martin & Alice Plattner Lead Three Links American Legion Post No. 361',
      text: 'Residing at 5617 S. Homan Ave. in Gage Park, Alice Bertha (Rempet) Plattner is installed as 2nd VP of Three Links Auxiliary Unit No. 361 (Sept. 1938) and Martin officiates installations at Three Links American Legion Hall (Sept. 1941).',
      branch: 'plattner',
      personIds: ['martin-robert-plattner']
    },
    {
      id: 'tl-sp-henry-1947',
      year: 'Aug. 2, 1947',
      sortYear: 1947,
      title: 'Passing of Henry Plattner in DeMotte, Indiana',
      text: 'The Indiana certificate reports death from cerebral hemorrhage on August 2, age 77, and lists St. Mary’s Cemetery, Evergreen Park, Illinois, for burial on August 5. It gives no grave number.',
      branch: 'plattner',
      personIds: ['henry-plattner', 'phillip-plattner-ii', 'amalia-schlussel-plattner']
    },
    {
      id: 'tl-sp-ingleside-1950',
      year: '1950',
      sortYear: 1950,
      title: 'Two families on Ingleside Avenue',
      text: 'The Swansons at 7946 and Moags at 7926 appear in Chicago enumeration district 103-948. The census does not record when Joan and John met.',
      branch: 'swanson',
      personIds: ['vernon-swanson', 'josephine-plattner', 'joan-swanson-moag']
    },
    {
      id: 'tl-sp-towson-1973',
      year: '1973–88',
      sortYear: 1973,
      title: 'Research lead · Vernon & Josephine Swanson Retire to Towson, Maryland',
      text: 'Following daughter Joan’s 1963 move to Baltimore, Vernon dies in Towson/Baltimore in Aug. 1973 and Josephine passes away Sept. 20, 1988 in Towson at age 89.',
      branch: 'swanson',
      personIds: ['vernon-swanson', 'josephine-plattner']
    },
    {
      id: 'tl-sp-joan-2011',
      year: '2011',
      sortYear: 2011,
      title: 'Passing of Joan C. Swanson Moag in Baltimore',
      text: 'Dies April 18, 2011 in Baltimore at age 78 — just 57 days before husband John A. Moag Sr. — remembered by Pinehurst neighbors and Aquinas classmates as bright, warm, and deeply loved.',
      branch: 'swanson',
      personIds: ['joan-swanson-moag']
    }
  ]);

  // =========================================================================
  // TYPED PRINT EXTRACTS (20/20 SWANSON & PLATTNER SCANS)
  // =========================================================================
  const DOC_PRINTS = {
    'sources/carrie-svenson-1900-census.jpg': {
      transcript: [
        '### TWELFTH CENSUS OF THE UNITED STATES — 1900',
        'Location: Chicago, Cook County, Illinois',
        'Street Address: 56 North Ann Street',
        '### HOUSEHOLD SCHEDULE',
        'Head: Carr Svenson — Female, White, Born Feb. 1866 (Age 34), Divorced (D)',
        'Birthplace & Parentage: Born Norway; Father Norway; Mother Norway',
        'Immigration Year: 1882 (18 years in U.S.)',
        'Occupation: Washwoman',
        'Daughter: Clara, born January 1891 in Illinois, age 9, parents born in Norway',
        'Son: Vernon, born January 1899 in Illinois, age 1, parents born in Norway',
        '### ARCHIVAL NOTE',
        '- Line 24 reports two children born and two living. Herbert appears in 1910. Compare Vernon’s draft card for the December 1898 date.'
      ].join('\n')
    },
    'sources/carrie-swenson-1910-census.jpg': {
      transcript: [
        '### THIRTEENTH CENSUS OF THE UNITED STATES — 1910',
        'Location: Chicago, Cook County, Illinois',
        'Street Address: 411 Campbell Avenue',
        '### HOUSEHOLD SCHEDULE',
        'Head: Carrie Swenson, 42, Wd [widowed], Norway, children born [count unclear], three living. Immigration year 18[?]8.',
        'Daughter: Clara M., 19, Illinois, stenographer, telephone business',
        'Son: Herbert Swenson — Male, Age 15, Single (b. Iowa)',
        'Son: Vernon Swenson — Male, Age 11, Single (b. Illinois)',
        '### ARCHIVAL NOTE',
        '- Lines 37–39 give Illinois as the father’s birthplace and Norway for the mother. Compare Norway for both parents on the 1900 schedule.'
      ].join('\n')
    },
    'sources/herbert-swanson-1917-wwi-draft.jpg': {
      transcript: [
        '### U.S. WORLD WAR I DRAFT REGISTRATION CARD (FORM 1)',
        'Registration Date: June 5, 1917 (Ward 25, Precinct 52, Chicago, Illinois)',
        'Registration No.: 98 (Stamp: 12-2-27-A)',
        'Full Name: Herbert Leo Swanson (Age 22)',
        'Home Address: 5050 Glenwood Ave., Chicago, Ill.',
        'Date of Birth: February 11, 1895',
        'Citizenship: Natural Born',
        'Place of Birth: Bode, Iowa, U.S.A.',
        'Present Occupation: Salesman, Furniture',
        'Employer: Spiegels House Furnishing Co., 115 So. Wabash Ave., Chicago',
        'Marital Status & Race: Single — Caucasian',
        'Dependents / Exemption: No / No',
        'Signature: H. L. Swanson',
        '### REGISTRAR’S PHYSICAL DESCRIPTION',
        'Height & Build: Medium height, Medium build',
        'Eyes & Hair: Blue eyes, Light hair (Not bald; no physical disability)',
        'Registrar: Thomas H. Fergus',
        '### BIRTHPLACE AS RECORDED',
        '- Bode is the Iowa birthplace on the card. No European origin is given.'
      ].join('\n')
    },
    'sources/vernon-swanson-1918-wwi-draft.jpg': {
      transcript: [
        '### U.S. WORLD WAR I DRAFT REGISTRATION CARD (P.M.G.O. FORM 1)',
        'Registration Date: Sept. 12, 1918',
        'Local Board: Division No. 56, City of Chicago (Clarendon Bathing Beach, Chicago, Ill.)',
        'Serial / Order No.: Serial 3804 / Order 3433 (Stamp: 12-2-27-C)',
        'Full Name: Vernon Swanson (Age 19)',
        'Permanent Home Address: 5050 Glenwood Ave., Chicago, Cook, Ill.',
        'Date of Birth: December 13, 1898',
        'Race & Citizenship: White — Native Born U.S. Citizen',
        'Present Occupation: Clerk',
        'Employer: Amer. Railway Co. [as written]',
        'Place of Employment: 817 S. Wells St., Chicago, Cook, Ill.',
        'Nearest Relative: Clara Swanson (Sister), 5050 Glenwood Ave., Chicago, Cook, Ill.',
        'Signature: Vernon Swanson',
        '### REGISTRAR’S PHYSICAL DESCRIPTION',
        'Height & Build: Medium height, Slender build',
        'Eyes & Hair: Blue eyes, Blond hair (No physical disqualifications)',
        'Registrar: Stella Reichman'
      ].join('\n')
    },
    'sources/vernon-swanson-1920-census.jpg': {
      transcript: [
        '### FOURTEENTH CENSUS OF THE UNITED STATES — 1920',
        'Location: Chicago, Cook County, Illinois',
        'Household: Dwelling 80, family 212 [continuation]',
        '### HOUSEHOLD SCHEDULE',
        'Clara Swanson: Sister [corrected above the relationship field], age 28, single, born Illinois, stenographer',
        'Parents’ birthplaces: U.S. and Norway',
        '### ARCHIVAL NOTE',
        '- Only Clara appears here, on line 51. Check the previous sheet for the head of household.'
      ].join('\n')
    },
    'sources/vernon-swanson-1930-sf-census.jpg': {
      transcript: [
        '### FIFTEENTH CENSUS OF THE UNITED STATES — 1930',
        'Location: San Francisco, San Francisco County, California',
        'Street Address: 2136 California Street',
        '### HOUSEHOLD SCHEDULE',
        'Head: Vernon Swanson, 31, married, first married at 30, born Illinois, parents Norway, rent $50, radio',
        'Occupation: Accountant — Express Company',
        'Wife: Josephine Swanson, 31, married, first married at 30, born Illinois, both parents Germany [compare mother’s death record]',
        '### ARCHIVAL NOTE',
        '- Household 56, lines 90–91. The schedule places them in California in 1930.'
      ].join('\n')
    },
    'sources/vernon-swanson-1950-census.jpg': {
      transcript: [
        '### SEVENTEENTH CENSUS OF THE UNITED STATES — 1950',
        'Location: Chicago, Cook County, Illinois, ED 103-948, lines 15–17, serial 64',
        'Street Address: 7946 Ingleside Avenue',
        '### HOUSEHOLD SCHEDULE',
        'Head: Vernon Swanson, 51, married, Illinois, express clerk, railway express, 40 hours',
        'Wife: Josephine Swanson, 51, married, Illinois, insurance clerk, insurance company, 25 hours',
        'Daughter: Joan, 17, never married, Illinois',
        '### SUPPLEMENTAL QUESTIONS FOR LINE 15',
        'Vernon: Father and mother born in Norway. Worked 50 weeks in 1949 and reported $3,600 in wages.'
      ].join('\n')
    },
    'sources/josephine-dorighelli-1889-arrival.jpg': {
      transcript: [
        '### PASSENGER ENTRY — POSSIBLE MATCH',
        'Voyage: [La Bourgogne, July 29, 1889 per catalog. Vessel and date are outside this image.]',
        '### PASSENGER ENTRY (LINE 397)',
        'Name: Dorighelli, Josephine',
        'Age and sex: 30, female',
        'Country: Austria',
        'Intended Destination: New York',
        'Compartment & Baggage: Steerage (Aft) — 1 piece of baggage',
        'Status: Immigrant',
        'Ship Recapitulation: 716 Total Passengers (210 1st Class, 77 2nd Class, 429 Steerage)',
        '### ARCHIVAL NOTE',
        '- The age conflicts with 25 expected from the 1916 certificate. No village or family relationship is recorded here.'
      ].join('\n')
    },
    'sources/henry-plattner-1892-naturalization.jpg': {
      transcript: [
        '### U.S. NATURALIZATION INDEX CARD (SOUNDEX P 435)',
        'Form: U.S. Dept. of Labor, Immigration & Naturalization Service, Form No. 1-IP',
        'Family Name: Plattner',
        'Given Name: Henry',
        'Address: 4805 Justine St., Chicago, Ill.',
        'Court: Criminal Court, Cook Co., Ill.',
        'Certificate No.: Minor-4828',
        'Country of Birth / Allegiance: Germany',
        'Date of Naturalization: Oct. 6, 1892',
        'Witness: Rudolph Plattner — 4736 Frazer St.',
        '### ARCHIVAL NOTE',
        'Birth and U.S. arrival: Both fields marked x. The card gives no port, arrival date or age.'
      ].join('\n')
    },
    'sources/henry-plattner-1900-census.jpg': {
      transcript: [
        '### TWELFTH CENSUS OF THE UNITED STATES — 1900',
        'Location: Chicago, Cook County, Illinois',
        '### HOUSEHOLD SCHEDULE',
        'Head: Henry Plattner, May 1870, Germany, immigrated 1884, naturalized, married seven years, tinsmith',
        'Wife: Josephine, November 1863, Germany, immigrated 1889, married seven years, four children born, three living',
        'Son: Martin Plattner — b. Jan. 1895 Illinois (Age 5)',
        'Son: Henry Plattner — b. Nov. 1896 Illinois (Age 3)',
        'Daughter: Josephine Plattner — b. Oct. 1898 Illinois (Age 1)',
        'Mother: Amelia Plattner — b. Oct. 1834 Germany (Age 65, Widowed, immig. 1884)'
      ].join('\n')
    },
    'sources/henry-plattner-1910-census.jpg': {
      transcript: [
        '### THIRTEENTH CENSUS OF THE UNITED STATES — 1910',
        'Location: Chicago, Cook County, Illinois (Gage Park)',
        '### HOUSEHOLD SCHEDULE',
        'Head: Henry Plattner, 39, Germany, clerk, Cook County',
        'Wife: Josephine, 46, Austria, married 18 years, four children born and three living',
        'Son: Martin R. Plattner — Age 15, b. Illinois',
        'Son: Henry J. Plattner — Age 13, b. Illinois',
        'Daughter: Josephine A. Plattner — Age 11, b. Illinois',
        'Mother: Amelia Plattner — Age 75, Widowed, b. Germany'
      ].join('\n')
    },
    'sources/josephine-plattner-1916-il-death-cert.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-89GX-BKD1',
      transcript: [
        '### STATE OF ILLINOIS — STANDARD CERTIFICATE OF DEATH',
        'Registration Dist. No.: 3104 — Registered No.: 17831',
        'Place of Death: Cook County, City of Chicago, 5234 Maplewood Ave., 29th Ward',
        'Full Name: Josephine Plattner',
        'Sex / Race / Status: Female — White — Married',
        'Date of Birth: November 1st, 1863',
        'Age: 52 years, 7 months, 20 days',
        'Occupation: Housewife',
        'Birthplace: Austria',
        '### PARENTAGE & INFORMANT',
        'Name of Father: Dorigelie (Birthplace: Austria)',
        'Maiden Name of Mother: Unknown (Birthplace: Austria)',
        'Informant: Henry Plattner — 5234 S. Maplewood',
        '### MEDICAL CERTIFICATION',
        'Date of Death: June 21st, 1916 at 4:55 a.m.',
        'Medical Attendance: Attended June 15, 1916 to June 21, 1916 (last seen alive June 21, 1916)',
        'Cause of Death: Apoplexy',
        'Contributory (Secondary): Mitral regurgitation (Duration: 3 yrs, 2 mos)',
        'Attending Physician: O. B. Rensch, M.D., 4725 S. Western Blvd. (Signed June 22, 1916)',
        '### BURIAL',
        'Place & Date of Burial: St. Mary’s [Cemetery], June 24, 1916',
        'Undertaker: Joseph A. Kowske, 1501 W. 51st St.',
        'Filed: June 22, 1916, 5:07 P.M. (Registrar: M. O. Heckard)',
        '### COMPARISON WITH THE TRANSPORT RECORD',
        '- Joseph A. Kowske also appears as consignee on Henry J. Plattner’s 1920 removal card.'
      ].join('\n')
    },
    'sources/henry-plattner-1920-census.jpg': {
      transcript: [
        '### FOURTEENTH CENSUS OF THE UNITED STATES — 1920',
        'Location: Chicago, Cook County, Illinois',
        '### HOUSEHOLD SCHEDULE',
        'Head: Henry Plattner, 49, Germany, married, sheet metal work. Household 159, lines 30–34.',
        'Wife: Frieda, 32, Illinois',
        'Stepson: Arthur, 11, Illinois [surname difficult to read]',
        'Son: Martin Plattner, 25, single, Illinois',
        'Daughter: Josephine Plattner, 21, single, Illinois, operator, switchboard'
      ].join('\n')
    },
    'sources/henry-plattner-1947-in-death-cert.jpg': {
      transcript: [
        '### INDIANA STATE BOARD OF HEALTH — CERTIFICATE OF DEATH',
        'Local No.: 327 (p. 325) — Registered No.: 24925',
        'Place of Death & Residence: DeMotte (Rural Route), Jasper County, Indiana (11 years in community)',
        'Full Name: Henry Plattner',
        'Sex / Race / Status: Male — White — Married',
        'Spouse: Freda [spelling uncertain] Plattner, 59',
        'Date of birth: May 17, 1870. Age 77 [month and day figures indistinct].',
        'Birthplace: Germany',
        'Usual Occupation: Sheet Metal Worker',
        '### PARENTAGE & INFORMANT',
        'Father: Phillipp Plattner (Birthplace: Germany)',
        'Mother (Maiden Name): Amelia Schlussel (Birthplace: Germany)',
        'Informant: Martin R. Plattner — 5617 S. Homan Ave., Chicago',
        '### ATTENDING PHYSICIAN’S CERTIFICATION',
        'Date of Death: Aug. 2, 1947 at 5:00 A.M.',
        'Attended: July 24, 1947 to Aug. 2, 1947',
        'Immediate Cause of Death: Cerebral Hemorrhage due to Arteriosclerotic Heart Disease',
        'Other Conditions: Hemiplegia due to previous cerebral hemorrhage',
        'Attending Physician: Martin J. O’Neill, M.D., DeMotte, Ind. (Signed Aug. 2, 1947)',
        '### BURIAL',
        'Burial Date: Aug. 5, 1947',
        'Cemetery: St. Mary’s Cem., Evergreen Park, Ill.',
        'Filed: Aug. 8, 1947 (Health Officer: C. E. Johnson, M.D.)'
      ].join('\n')
    },
    'sources/martin-plattner-1917-wwi-draft.jpg': {
      transcript: [
        '### U.S. WORLD WAR I DRAFT REGISTRATION CARD (FORM 1)',
        'Registration Date: June 5, 1917 (Precinct 32, Chicago, Cook County, Illinois)',
        'Registration No.: 183 (Stamp: 12-1-32-A)',
        'Full Name: Martin Robert Plattner (Age 22)',
        'Home Address: 5234 S. Maplewood Ave., Chicago',
        'Date of Birth: Jan. 15, 1895',
        'Citizenship & Birthplace: American — Chicago, Ill., U.S.A.',
        'Present Occupation: Iron worker',
        'Employer: Ralph H. Simpson & Co. (Place: Western Electric Co.)',
        'Marital Status & Race: Single — White',
        'Prior Military / Exemption: None / No',
        'Signature: Martin Robert Plattner',
        '### REGISTRAR’S PHYSICAL DESCRIPTION',
        'Height & Build: Medium height, Medium build',
        'Eyes & Hair: Brown eyes, Brown hair (Not bald; no disability)',
        'Registrar: Lucy A. Benson'
      ].join('\n')
    },
    'sources/martin-plattner-1918-euripides-outgoing.jpg': {
      sourceUrl: 'https://www.fold3.com/sub-image/623220491',
      transcript: [
        '### U.S. ARMY TRANSPORT SERVICE — OUTGOING PASSENGER LIST',
        'Port of Embarkation: Hoboken, New Jersey (New York, N.Y.)',
        'Vessel: SS Euripides (Third Class, Sheet No. 5)',
        'Date of Sailing: June 20, 1918',
        'Organization: Camp Pike June Automatic Replacement Draft — Infantry Company No. 10',
        '### ENTRY (LINE 158)',
        'Name: PLATTNER, MARTIN R.',
        'Army Serial No.: 2095962',
        'Rank & Branch: Pvt., Infantry',
        'Emergency Contact: Henry Plattner (Father)',
        'Address: 5234 S. Maplewood Ave., Chicago, Ill.',
        'Company Commander: Russell T. Lafferty, 2nd Lt., Inf., N.A.',
        '### NEIGHBORHOOD NOTE',
        '- The contact for Joe Nowaczewski on line 148 has a nearby address, 5204 S. Maplewood. These are emergency addresses.'
      ].join('\n')
    },
    'sources/martin-plattner-1919-maui-return.jpg': {
      transcript: [
        '### U.S. ARMY TRANSPORT SERVICE — RETURNING PASSENGER LIST',
        'Organization: Supply Company, 109th Infantry',
        'Vessel: U.S.S. Maui (Third Class, Sheet No. 7)',
        'Port & Date of Sailing: St. Nazaire, France — April 21, 1919',
        'Port & Date of Arrival: Philadelphia, Pa. — May 3, 1919 (Stamped: Camp Dix, N.J.)',
        'Authority: Troop Movement Order 36, Hdqrs. A.E.F., April 10, 1919',
        '### ENTRY (LINE 86)',
        'Name: PLATTNER, MARTIN R.',
        'Army Serial No.: 2095962',
        'Rank & Organization: Wagoner (WAG INF), Supply Co., 109th Infantry',
        'Emergency Contact: Henry Plattner (Father)',
        'Address: 5234 South Maplewood Avenue, Chicago, Illinois',
        'Commanding Officer: Noah F. Frailey, Capt., Personnel Adjutant'
      ].join('\n')
    },
    'sources/henry-j-plattner-1918-wwi-draft.jpg': {
      transcript: [
        '### U.S. WORLD WAR I DRAFT REGISTRATION CARD (P.M.G.O. FORM 1)',
        'Registration Date: June 5, 1918',
        'Local Board: Division No. 68, 6311 S. St. Louis Ave., Chicago, Ill.',
        'Serial No.: 44 (Stamp: 12-1-32-B)',
        'Full Name: Henry John Plattner (Age 21)',
        'Home Address: 5338 S. Maplewood Ave., Chicago, Ill.',
        'Date & Place of Birth: Nov. 22, 1896 — Chicago, Ill., U.S.A. (Native Citizen)',
        'Father’s Birthplace: Germany',
        'Employer: Lake Superior Fish Co., 203 N. Union Ave., Chicago, Ill.',
        'Nearest Relative: Henry Plattner, 5234 S. Maplewood Ave., Chicago, Ill.',
        'Race: White',
        'Signature: Henry John Plattner',
        '### REGISTRAR’S PHYSICAL DESCRIPTION',
        'Height & Build: Medium height, Medium build',
        'Eyes & Hair: Dark brown eyes, Dark brown hair (No disability)',
        'Registrar: A. E. Perkins'
      ].join('\n')
    },
    'sources/henry-j-plattner-1919-burial-front.jpg': {
      sourceUrl: 'https://www.fold3.com/image/705196847',
      transcript: [
        '### U.S. ARMY GRAVES REGISTRATION SERVICE — WWI BURIAL CARD (FRONT)',
        'Form: G.R.S. Form 13 (Revised Jan. 25, 1920) — File No.: 109991',
        'Name: PLATTNER, Henry J.',
        'Army Serial No.: 4246159',
        'Cablegram No.: 580 - 47',
        'Rank & Organization: Pvt., Co. C, 54th Inf.',
        'Cause of Death: Rep’d drowned in Ahr River',
        'Date of Death: 5/14/19 (May 14, 1919)',
        'Date of Burial: 5/15/19 (May 15, 1919)',
        '### CONFIRMED INITIAL OVERSEAS BURIAL',
        'Authority File No. D: 9745',
        'Place of Burial: Grave #500, German Communal Cty., Adenau, Germany',
        'Cemetery Commune No.: 1734',
        'Grave Marker: Cross (Yes) — Ident. Tags on grave marker (Yes)',
        'R.B. Sketch / Photo No.: Sketch 5872 / Photograph J-1109',
        'Emergency Address: Mr. Henry Plattner (Father), 5234 S. Maplewood Ave., Chicago, Ill.',
        'Notified: 6/14/20 - F. 107',
        'Remarks: Form 8-W sent 11/14/19 for CC number. 4/2/20 - F. 115 — [Stamped: OVER]'
      ].join('\n')
    },
    'sources/joan-swanson-moag-2011-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/252931327/',
      transcript: [
        '### THE BALTIMORE SUN • APRIL 23, 2011, P. A14',
        'Headline: Joan C. Moag — Matriarch started a wallpapering business on a whim and led her family by example',
        'Byline: By Jacques Kelly (with portrait photo)',
        'Vital Details: Died April 18, 2011, age 78, at Blakehurst retirement community after cancer and Alzheimer’s disease.',
        'Early Life & Family: Born Joan Swanson in Chicago (Aquinas High School & Loyola University Chicago); married neighborhood friend John Andrew Moag in 1953, spent Army years in Heidelberg, Germany, and moved to Baltimore in 1963.',
        'Entrepreneurship & Service: Co-founded The Paper People wallpapering business with Barbara D. Effinger to help rent a Bethany Beach summer house; took classes at the Renaissance Institute, chaired the St. Ignatius Church booth at Flowermart, volunteered for Meals on Wheels of Central Maryland, supported St. Ignatius Academy on Calvert Street, and donated her body to Johns Hopkins medical research. Survived by husband of 57 years, six children (John Jr., Tony, Gavin, Brendan, Elizabeth, and Jennifer), 18 grandchildren, and five great-grandchildren.'
      ].join('\n')
    },
    'sources/josephine-plattner-1988-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/378183895/',
      transcript: [
        '### THE BALTIMORE SUN • SEPTEMBER 23, 1988, P. C13 (P. 37)',
        'Heading: SWANSON',
        'Vital Details: Josephine A. (née Plattner) Swanson died September 20, 1988; Mass of Christian Burial at the Lady Chapel, Cathedral of Mary Our Queen; interment Dulaney Valley Memorial Gardens.',
        'Survivors Named: Daughter Joan C. Moag, son-in-law John A. Moag Sr., six grandchildren (John Moag Jr., Beth Lang, Jennifer Black, Tony Moag, Gavin Moag, and Brandan [Brendan] Moag), and nine great-grandchildren.'
      ].join('\n')
    },
    'sources/henry-j-plattner-1920-burial-back.jpg': {
      sourceUrl: 'https://www.fold3.com/image/705196848',
      transcript: [
        '### U.S. ARMY GRAVES REGISTRATION SERVICE — REMOVAL PROJECT INFORMATION (BACK)',
        'Body Disinterred: 8-9-20 (Aug. 9, 1920) for preparation and shipment',
        'Arrived at European Port: Antwerp — 8-16-20 (Aug. 16, 1920)',
        'Shipped to U.S. Port: Hoboken — 8-18-20 aboard Prss Matoika [USAT Princess Matoika]',
        'Arrived at U.S. Port: Hoboken — 9-5-20 (Sept. 5, 1920)',
        'Shipped to Consignee: 9-22-20 to Joseph A. Kowske, Und., Chicago, Ill.',
        'Received at Destination: 9-24-20 (Sept. 24, 1920) by Above.',
        '### REBURIAL',
        'Reburial date and cemetery number: [blank]. Receipt in Chicago is the last completed step.'
      ].join('\n')
    },
    'sources/vernon-swanson-1973-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/377344374/',
      transcript: [
        '### THE BALTIMORE SUN • AUGUST 31, 1973, P. C14 (P. 34)',
        'Heading: SWANSON',
        'Notice: On August 30, 1973, Vernon, beloved husband of Josephine Swanson (née Plattner), devoted father of Mrs. John Moag, grandfather of Johnny, Beth, Jennifer, Tony, Gavin, and Brendan Moag. Services at Mitchell-Wiedefeld Home, 6500 York Rd.; interment in Dulaney Valley Memorial Cemetery.'
      ].join('\n')
    },
    'sources/martin-robert-plattner-1963-tribune-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/374667227/',
      transcript: [
        '### CHICAGO TRIBUNE • JULY 14, 1963, P. 48 (DEATH NOTICES)',
        'Heading: Plattner',
        'Notice: Martin R. Plattner, beloved husband of Alice née Rempet; fond father of Robert M. (Lila) and Marilyn Jane (Edward) Riebow; grandfather of four; dear brother of Josephine (Vernon) Swanson and the late Henry; stepson of Frieda Plattner; stepbrother of Arthur Plattner. Service Monday at Bourne Chapel, Kedzie Ave. at 65th Pl.; interment Concordia Cemetery.'
      ].join('\n')
    },
    'sources/henry-john-plattner-1919-minneapolis-casualties.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/810807495/',
      transcript: [
        '### THE MINNEAPOLIS JOURNAL • JULY 14, 1919, P. 6',
        'Headline: ARMY CASUALTIES — DIED FROM ACCIDENT, OTHER CAUSES',
        'Entry: Private Henry J. Plattner, Chicago.'
      ].join('\n')
    },
    'sources/henry-john-plattner-1919-comeback-missing.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1141880026/',
      transcript: [
        '### THE COME-BACK (WALTER REED GENERAL HOSPITAL, D.C.) • AUGUST 6, 1919, P. 10',
        'Feature: THE PORT OF MISSING MEN',
        'Entry: Private Henry J. Plattner, Company C, 54th Infantry, 6th Division (4246159). Unofficially reported June 2, 1919, by his captain to have been drowned while at Honningen, Germany, May 14, 1919. No official information received to date. Inquiry made by Miss Louise C. Hummel, 5233 S. Maplewood Avenue, Chicago, Ill.'
      ].join('\n')
    },
    'sources/henry-plattner-1947-tribune-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/370459533/',
      transcript: [
        '### CHICAGO TRIBUNE • AUGUST 4, 1947, P. 24 (DEATH NOTICES)',
        'Heading: PLATTNER',
        'Notice: Henry Plattner, late of DeMotte, Ind., formerly of 5234 S. Maplewood Ave., loving husband of Frieda Plattner, beloved father of Martin R., Josephine Swanson, and the late Henry, stepfather of Arthur E. Funeral Tuesday, Aug. 5, from chapel at 5112 S. Western Ave. to St. Clare of Montefalco Church; interment St. Mary’s Cemetery.'
      ].join('\n')
    },
    'sources/elder-martin-plattner-1948-tribune-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/371947015/',
      transcript: [
        '### CHICAGO TRIBUNE • FRIDAY, JULY 16, 1948, P. 29 (DEATH NOTICES)',
        'Heading: PLATTNER—Martin Plattner',
        'Residence & Family: 6107 S. Artesian Ave., Chicago; widower of the late Christine; father of John, Ann, Fred, and Thomas; grandfather of six',
        'Fraternal Office: Past Master of John B. Sherman Lodge No. 880, A.F. & A.M.',
        'Service & Burial: Resting at chapel, 7030 S. Halsted St., until 12 noon Saturday, July 17; service at Auburn Park Masonic Temple, 7832 S. Union Ave., at 2 p.m.; interment Fairmount Cemetery'
      ].join('\n')
    }
  };

  for (const person of Object.values(FAMILY_DATA.people)) {
    if (!Array.isArray(person.documents)) continue;
    for (const doc of person.documents) {
      const print = DOC_PRINTS[doc.file];
      if (!print) continue;
      if (print.transcript && !doc.transcript) doc.transcript = print.transcript;
      if (print.sourceUrl && !doc.sourceUrl) doc.sourceUrl = print.sourceUrl;
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
