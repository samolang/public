/**
 * Family Atlas — Bryant & Herring Branches (Caroline "Carter" Bryant's Paternal Lineage)
 * Covers Gen 0 (Caroline, Rustin, Freddy) through Gen 9 (John Herring Jr., Rebecca Loftin, Thomas Thornton II).
 * Loaded after schema.js / paternal.js / moag-weber.js / swanson-plattner.js / nacios-dna.js.
 */
(function (global) {
  'use strict';

  const D = global.FAMILY_DATA;
  if (!D) return;

  const BRYANT_HERRING_PEOPLE = [
    // =========================================================================
    // GEN 0 — Subject & Siblings
    // =========================================================================
    {
      id: 'caroline-bryant',
      name: 'Caroline "Carter" Bryant',
      nicknames: ['Carter'],
      dates: 'Living',
      birthPlace: 'Baltimore area, Maryland',
      branch: 'core',
      generation: 0,
      status: 'verified',
      tagline: 'Interior designer featured in American Farmhouse Style & wife of Samuel Lang',
      summary:
        'Baltimore-area interior designer known professionally and to family as "Carter." Eldest child of Ric and Margaret (Powell) Bryant, she designed the farmhouse at her parents’ 100-acre 3 Blessings Christmas Tree Farm in White Hall, Maryland — work highlighted in American Farmhouse Style — and married Samuel Lang on February 25, 2017 in Baltimore, uniting the Lang–Moag and Bryant–Herring–Powell lineages.',
      tidbits: [
        {
          title: 'Featured in American Farmhouse Style',
          text: 'Designed the interior of her parents’ White Hall farmhouse on the 100-acre 3 Blessings Christmas Tree Farm, earning a national feature in American Farmhouse Style celebrating the family’s Maryland rural retreat.',
          confidence: 'verified'
        },
        {
          title: 'February 25, 2017 Baltimore Wedding',
          text: 'Married Samuel Lang in Baltimore, Maryland on February 25, 2017, bridging Maryland’s Baltimore County / Carolina / Virginia Bryant–Herring–Powell lines with the Lang–Moag–Swanson–Plattner archive.',
          confidence: 'verified'
        },
        {
          title: 'Namesake Third of "3 Blessings"',
          text: 'Along with younger brothers Rustin and Freddy (Frederic Jackson Bryant), Carter is one of the three Bryant children honored in the name of their father’s White Hall farm, 3 Blessings Christmas Tree Farm.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Core anchor node on the Bryant–Herring–Powell side; linked to spouse Samuel Lang (defined in paternal.js) and father Ric Bryant here, while maternal edges to Margaret Powell Bryant are defined in powell-morris.js.',
      nextLookups: [
        'Archive full print/PDF tearsheet of the American Farmhouse Style farmhouse design feature for family records.'
      ],
      sources: [
        { label: 'American Farmhouse Style (3 Blessings Farmhouse Design Feature)', url: 'https://www.americanfarmhousestyle.com/' },
        { label: '3 Blessings Christmas Tree Farm (White Hall, MD)', url: 'https://www.3blessingstreefarm.com/' }
      ]
    },

    {
      id: 'rustin-bryant',
      name: 'James "Rustin" Bryant',
      nicknames: ['Rustin'],
      dates: 'Living',
      birthPlace: 'Baltimore area, Maryland',
      branch: 'bryant',
      generation: 0,
      status: 'verified',
      tagline: 'Hereford HS All-Metro lacrosse Player of the Year, UMD Terrapins attackman & RCR Wealth Advisors AVP',
      summary:
        'Brother of Caroline "Carter" Bryant and Frederic Jackson "Freddy" Bryant. Starred at Hereford High School as Baltimore Sun All-Metro Lacrosse Player of the Year before playing 30 games as an attackman for the University of Maryland Terrapins (Class of 2014). Joined his father’s practice as Assistant Vice President and financial advisor at RCR Wealth Advisors / Janney Montgomery Scott; married Anne, with whom he has three daughters (Poppy, Mimi, and Eloise).',
      tidbits: [
        {
          title: 'Hereford HS All-Metro Player of the Year & Maryland Terrapin (2014)',
          text: 'Named All-Metro Boys Lacrosse Player of the Year out of Hereford High School in Baltimore County and appeared in 30 games as an attackman for the University of Maryland Terrapins men’s lacrosse program (Class of 2014).',
          confidence: 'verified'
        },
        {
          title: 'Two-Generation Advisory Team at RCR Wealth Advisors',
          text: 'Serves alongside father Ric Bryant as Assistant Vice President / Financial Advisor with RCR Wealth Advisors of Janney Montgomery Scott in Towson, Maryland.',
          confidence: 'verified'
        },
        {
          title: 'Middle Name Honors Great-Grandmother Mary Wilkins Rustin',
          text: 'Carries "Rustin" in honor of his maternal great-grandmother Mary Wilkins Rustin, linking the modern Bryant brothers directly to the maternal Powell–Rustin heritage.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Official umterps.com Terrapins athletic bio explicitly names parents Ric and Margaret Bryant and siblings Carter and Jack (Frederic Jackson "Freddy" Bryant); June 10, 2010 Baltimore Sun feature documents his All-Metro Boys Lacrosse Player of the Year honor and three straight Hereford HS state titles.',
      documents: [
        {
          file: 'sources/rustin-bryant-2010-sun-lacrosse.jpg',
          thumb: 'sources/thumbs/rustin-bryant-2010-sun-lacrosse.jpg',
          title: 'All-Metro Boys Lacrosse Player of the Year (Portrait) — June 10, 2010 Baltimore Sun',
          year: 2010,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Thursday, June 10, 2010, p. D6 / Varsity Spring All-Metro (Newspapers.com)',
          notes: 'Portrait profile naming Hereford senior attack Rustin Bryant 2010 Baltimore Sun All-Metro Boys Lacrosse Player of the Year after a state-record 7 goals in the 3A-2A title win and a 54–4 varsity run with 3 state championships.'
        }
      ],
      nextLookups: [
        'Archive University of Maryland Terrapins lacrosse career highlights.'
      ],
      sources: [
        { label: 'The Baltimore Sun — 2010 All-Metro Boys Lacrosse Player of the Year (June 10, 2010, p. D6)', url: 'https://www.newspapers.com/image/252375884/' },
        { label: 'University of Maryland Athletics (umterps.com — Rustin Bryant Bio)', url: 'https://umterps.com/' },
        { label: 'RCR Wealth Advisors / Janney Montgomery Scott (Towson, MD)', url: 'https://www.janney.com/' }
      ]
    },

    {
      id: 'jack-bryant',
      name: 'Frederic Jackson "Freddy" Bryant',
      nicknames: ['Freddy', 'Jack'],
      dates: 'Living',
      birthPlace: 'Baltimore area, Maryland',
      branch: 'bryant',
      generation: 0,
      status: 'verified',
      tagline: 'Youngest of the three children of Ric & Margaret Powell Bryant; carries the family’s multi-generational Frederic name',
      summary:
        'Youngest child of Frederic Morse "Ric" Bryant IV and Margaret (Powell) Bryant, and younger brother of Caroline "Carter" Bryant and James "Rustin" Bryant. Known to family as "Freddy" (and listed as "Jack" in brother Rustin’s University of Maryland athletic bio), his full name Frederic Jackson Bryant carries forward the Bryant family’s five-generation Frederic naming tradition and makes him one of the three children honored in the name of 3 Blessings Christmas Tree Farm.',
      tidbits: [
        {
          title: 'Fifth-Generation Bearer of the "Frederic" Name',
          text: 'Named Frederic Jackson Bryant (preserving the family’s distinctive no-"k" spelling) and known as "Freddy," continuing the naming line running from Frederick Morse Bryant (I) (b. 1879) through Frederic Jr., Fred III, and father Ric (Frederic IV).',
          confidence: 'verified'
        },
        {
          title: 'One of the "3 Blessings"',
          text: 'With older siblings Carter and Rustin, inspired the name of the family’s 100-acre White Hall Christmas tree farm, 3 Blessings (also referenced as "Jack" in Rustin’s umterps.com bio).',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Full name Frederic Jackson Bryant ("Freddy") confirmed directly by family; canonical node ID kept as jack-bryant for cross-link continuity (also appears as "Jack" in Rustin’s umterps.com roster bio).',
      nextLookups: [
        'Add family-supplied educational and career highlights as desired.'
      ],
      sources: [
        { label: 'Family Confirmation (Frederic Jackson "Freddy" Bryant)', url: '' },
        { label: 'University of Maryland Athletics (umterps.com — Rustin Bryant Bio)', url: 'https://umterps.com/' }
      ]
    },

    // =========================================================================
    // GEN 1 — Parents
    // =========================================================================
    {
      id: 'ric-bryant',
      name: 'Frederic Morse "Ric" Bryant IV',
      nicknames: ['Ric', 'Ric M. Bryant'],
      dates: 'Living',
      birthPlace: 'Baltimore area, Maryland',
      branch: 'bryant',
      generation: 1,
      status: 'verified',
      tagline: 'Managing Director at RCR Wealth Advisors / Janney, former Alex. Brown Director & owner of 3 Blessings Christmas Tree Farm',
      summary:
        'Fourth-generation bearer of the Frederic Morse Bryant name and father of Carter, Rustin, and Freddy. A Washington College alumnus and graduate of the Wharton Securities Industry Institute (SIA) program, Ric previously served as a Director at historic Baltimore investment bank Alex. Brown & Sons before leading RCR Wealth Advisors of Janney Montgomery Scott in Towson (recognized on Forbes Best-in-State Wealth Management Teams). Outside finance, he is sole proprietor of the 100-acre 3 Blessings Christmas Tree Farm in White Hall, Maryland, and a prolific Maryland conservation and civic leader.',
      tidbits: [
        {
          title: 'Alex. Brown & Sons to Forbes-Ranked RCR Wealth Advisors',
          text: 'Built a long Baltimore wealth-management career starting at storied Alex. Brown & Sons (Director) and continuing as Managing Director of RCR Wealth Advisors / Janney Montgomery Scott in Towson, honored among Forbes Best-in-State Wealth Management Teams.',
          confidence: 'verified'
        },
        {
          title: 'Sole Proprietor of 3 Blessings Christmas Tree Farm (White Hall, MD)',
          text: 'Owns and operates the 100-acre Canaan and Concolor fir farm at 2605 Hunter Mill Rd., White Hall, Maryland — named "3 Blessings" after his three children, Carter, Rustin, and Freddy (Frederic Jackson Bryant).',
          confidence: 'verified'
        },
        {
          title: 'Maryland Conservation, Sportsmen & Civic Leadership',
          text: 'Has served as Past Vice Chair of Special Olympics Maryland, Past President of the Baltimore County Land Trust Alliance and the Pro Sports Chapter of Ducks Unlimited, former board member of the Presbyterian Home of Maryland, and Director of the Loch Raven Skeet & Trap Club.',
          confidence: 'verified'
        },
        {
          title: 'Fourth Generation of the "Frederic Morse Bryant" Name',
          text: 'Carries the exact sequential name passed down from Frederic Morse Bryant III (b. c. 1933), test-pilot grandfather Frederic Morse Bryant Jr. (1904–1990), and Frederick Morse Bryant (I) (1879–1965), whose middle name traces to Mary Glenn Morse.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'July 14 and October 20, 1985 Baltimore Sun engagement and wedding reports independently verify parents Frederic M. Bryant 3rd & Mary Bryant of Ruxton, Washington College degree, and marriage to Margaret Cannon Rustin Powell at Episcopal Church of the Good Shepherd.',
      documents: [
        {
          file: 'sources/ric-bryant-1985-sun-engagement.jpg',
          thumb: 'sources/thumbs/ric-bryant-1985-sun-engagement.jpg',
          title: 'Bryant–Powell Engagement (with Portrait of Margaret Powell) — July 14, 1985 Baltimore Sun',
          year: 1985,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, July 14, 1985, p. 118 / 10G (Newspapers.com)',
          notes: 'Announces engagement of Margaret Cannon Rustin Powell and Frederic Morse Bryant 4th (Washington College graduate, son of Mr. & Mrs. Frederic M. Bryant 3rd of Ruxton).'
        },
        {
          file: 'sources/ric-bryant-1985-sun-wedding.jpg',
          thumb: 'sources/thumbs/ric-bryant-1985-sun-wedding.jpg',
          title: 'Bryant–Powell Wedding Announcement — Oct. 20, 1985 Baltimore Sun',
          year: 1985,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, October 20, 1985, p. 138 / 14G (Newspapers.com)',
          notes: 'Reports the marriage of Margaret Cannon Rustin Powell and Frederic Morse Bryant 4th at the Episcopal Church of the Good Shepherd.'
        }
      ],
      nextLookups: [
        'Confirm Washington College graduation year and earliest Alex. Brown & Sons tenure dates for biographical completeness.'
      ],
      sources: [
        { label: 'The Baltimore Sun — Bryant–Powell Engagement (July 14, 1985, p. 10G)', url: 'https://www.newspapers.com/image/377784721/' },
        { label: 'The Baltimore Sun — Bryant–Powell Wedding (Oct. 20, 1985, p. 14G)', url: 'https://www.newspapers.com/image/377758480/' },
        { label: 'RCR Wealth Advisors / Janney Montgomery Scott (Leadership Profile)', url: 'https://www.janney.com/' },
        { label: 'Forbes Best-in-State Wealth Management Teams', url: 'https://www.forbes.com/' },
        { label: '3 Blessings Christmas Tree Farm (2605 Hunter Mill Rd., White Hall, MD)', url: 'https://www.3blessingstreefarm.com/' },
        { label: 'Washington College Alumni & Donor Publications', url: 'https://www.washcoll.edu/' }
      ]
    },

    // =========================================================================
    // GEN 2 — Grandparents & Great-Aunts / Great-Uncles
    // =========================================================================
    {
      id: 'fred-bryant-iii',
      name: 'Frederic Morse "Fred" Bryant III',
      nicknames: ['Fred'],
      dates: 'b. c. 1933',
      birthYear: 1933,
      birthPlace: 'Camden, South Carolina',
      branch: 'bryant',
      generation: 2,
      status: 'strong-lead',
      tagline: 'Towson HS ’51 & Washington and Lee ’55 alumnus, Johns Hopkins Fisher Center & Baltimore philanthropic benefactor',
      summary:
        'The Camden schedule shows a seven-year-old son, Fred Jr., born in South Carolina, in the household of Fred and Inez Bryant. The 1950 Kingston Road return lists Frederic, age 17, with Frederic and Inez W. Bryant.',
      tidbits: [
        {
          title: 'Camden, SC Origins to Kingston Rd., Towson (1940 & 1950 Censuses)',
          text: 'The two schedules give the family’s residences in 1940 and 1950. Neither establishes the date of the move.',
          confidence: 'strong-lead'
        },
        {
          title: 'Towson HS ’51 & Washington and Lee ’55 (1749 Circle & Doremus Society)',
          text: 'Attended Towson High School (Class of 1951) and graduated from Washington and Lee University in 1955; he and wife Mary Herring Bryant are recognized together in W&L’s 1749 Circle and Doremus Society donor honor rolls.',
          confidence: 'strong-lead'
        },
        {
          title: 'Johns Hopkins Medicine, Baltimore Community Foundation & Washington College Donor',
          text: 'Documented benefactor of Johns Hopkins Medicine’s Fisher Center for Environmental Infectious Diseases, donor to the Baltimore Community Foundation, and listed in Washington College’s Chesapeake Log honor roll of donors.',
          confidence: 'strong-lead'
        },
        {
          title: 'Preservation Maryland & Yeoho Rd. (Sparks, MD) — Unverified Strong Lead',
          text: 'Open directory and preservation snippets associate a Frederic M. Bryant with Preservation Maryland and Yeoho Road in Sparks, Maryland; treat these associations as an unverified strong lead until directly corroborated against primary Maryland property or organizational records.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'July 17, 1955 Baltimore Sun engagement notice verifies parents Frederic M. Bryant Jr. of Stoneleigh, Washington & Lee (Phi Gamma Delta), University of Maryland study, and betrothal to Mary Herring. His 1985 son’s wedding notices place them in Ruxton.',
      documents: [
        {
          file: 'sources/fred-bryant-iii-1955-sun-engagement.jpg',
          thumb: 'sources/thumbs/fred-bryant-iii-1955-sun-engagement.jpg',
          title: 'Betrothed To Mr. Bryant (Engagement to Mary Herring) — July 17, 1955 Baltimore Sun',
          year: 1955,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, July 17, 1955, Sec. B, p. 16 / p. 106 (Newspapers.com)',
          notes: 'Announces engagement of Miss Mary Herring (Woman’s College UNC, Phi Beta Kappa) to Frederic Morse Bryant 3d (son of Mr. & Mrs. Frederic M. Bryant Jr. of Stoneleigh; Washington & Lee, Phi Gamma Delta; Univ. of Maryland).'
        }
      ],
      nextLookups: [
        'Archive a copy of Frederic Morse Bryant Jr.’s test-pilot memoir to pair with his 1942/1943 Glenn L. Martin Omaha draft card.',
        'Verify Preservation Maryland donor/board listings and Baltimore County land records for Yeoho Rd., Sparks, MD before upgrading that lead.'
      ],
      sources: [
        { label: 'The Baltimore Sun — Herring–Bryant Engagement (July 17, 1955, p. 106)', url: 'https://www.newspapers.com/image/374904576/' },
        { label: '1940 U.S. Census (Camden, Kershaw Co., SC) & 1950 U.S. Census (Kingston Rd., Towson, MD)', url: 'https://www.ancestry.com/' },
        { label: 'Washington and Lee University Donor Honor Roll (Class of 1955 / 1749 Circle & Doremus Society)', url: 'https://www.wlu.edu/' },
        { label: 'Johns Hopkins Medicine — Fisher Center for Environmental Infectious Diseases', url: 'https://www.hopkinsmedicine.org/' },
        { label: 'Baltimore Community Foundation Annual Report', url: 'https://www.bcf.org/' },
        { label: 'Washington College Chesapeake Log Donor Roll', url: 'https://www.washcoll.edu/' }
      ]
    },

    {
      id: 'mary-herring-bryant',
      name: 'Mary (Herring) Bryant',
      maidenName: 'Herring',
      dates: 'b. c. 1933',
      birthYear: 1933,
      birthPlace: 'Baltimore County, Maryland',
      branch: 'herring',
      generation: 2,
      status: 'strong-lead',
      tagline: 'Mary in the Providence Road household in 1940',
      summary:
        'The 1940 Providence Road census shows Mary, six, with Odie and Mary Herring, Abbie and Adrian. Both parents have North Carolina birthplaces. Four children appear on the 1950 practice sheet. Earlier Sampson County connections still require original records.',
      tidbits: [
        {
          title: 'The Herring household in 1940 and 1950',
          text: 'The 1940 return lists three children born in Maryland. The 1950 practice sheet lists children aged 19, 16, 13 and 8.',
          confidence: 'strong-lead'
        },
        {
          title: 'Woman’s College of UNC (UNCG ’55) Baltimore Alumni Chair',
          text: 'After Towson High School (1951), headed south to her parents’ home state to attend Woman’s College of the University of North Carolina (Class of 1955) and chaired the UNCG Baltimore Area Alumni Chapter.',
          confidence: 'strong-lead'
        },
        {
          title: 'Shared Philanthropy at Johns Hopkins & Washington and Lee',
          text: 'Recognized alongside husband Fred Bryant III as a benefactor of Johns Hopkins Medicine’s Fisher Center for Environmental Infectious Diseases and as a member of W&L’s 1749 Circle and Doremus Society.',
          confidence: 'strong-lead'
        },
        {
          title: 'Possible Herring connection',
          text: 'The proposed relationship to Rufus Geddie Herring depends on identifying the father of Troy Herring.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'July 17, 1955 Baltimore Sun engagement notice verifies Woman’s College of UNC (Phi Beta Kappa), parents Mr. & Mrs. Odie B. Herring of Towson, and betrothal to Frederic Morse Bryant 3d.',
      documents: [
        {
          file: 'sources/fred-bryant-iii-1955-sun-engagement.jpg',
          thumb: 'sources/thumbs/fred-bryant-iii-1955-sun-engagement.jpg',
          title: 'Betrothed To Mr. Bryant (Mary Herring Engagement) — July 17, 1955 Baltimore Sun',
          year: 1955,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, July 17, 1955, Sec. B, p. 16 / p. 106 (Newspapers.com)',
          notes: 'Verifies Mary Herring (dau. of Mr. & Mrs. Odie B. Herring of Towson, Phi Beta Kappa at Woman’s College of UNC) engaged to Frederic Morse Bryant 3d.'
        }
      ],
      nextLookups: [
        'Trace maternal Harris ancestors in Sampson County, NC back beyond grandfather Avner Rose Harris.'
      ],
      sources: [
        { label: 'The Baltimore Sun — Herring–Bryant Engagement (July 17, 1955, p. 106)', url: 'https://www.newspapers.com/image/374904576/' },
        { label: '1940 & 1950 U.S. Federal Censuses (Providence Rd. Box 26, Towson, MD)', url: 'https://www.ancestry.com/' },
        { label: 'UNC Greensboro (Woman’s College Class of 1955 Alumni Records)', url: 'https://www.uncg.edu/' },
        { label: 'Berkeley Township, NJ Tax Roll ("HERRING, ODIE B ET AL C/O M. BRYANT")', url: 'https://www.njactb.org/' },
        { label: 'Adrian "Bud" Deams Herring Obituary (The Baltimore Sun, Dec. 18, 2015, p. A16)', url: 'https://www.newspapers.com/image/263024783/' },
        { label: 'Johns Hopkins Medicine — Fisher Center for Environmental Infectious Diseases', url: 'https://www.hopkinsmedicine.org/' }
      ]
    },

    {
      id: 'abbie-herring-rose',
      name: 'Abbie H. (Herring) Rose',
      maidenName: 'Herring',
      dates: 'b. c. 1931–32',
      birthYear: 1931,
      birthPlace: 'Baltimore County, Maryland',
      branch: 'herring',
      generation: 2,
      status: 'strong-lead',
      tagline: 'Eldest Herring sibling, steward of Towson’s 1903 Sleepy Acres farmhouse & Frostburg State scholarship namesake',
      summary:
        'Eldest child of Odie Boone Herring and Mary Pride (Harris) Herring, and older sister of Mary (Herring) Bryant, Bud Herring, and Barbara (Herring) Thompson. Married scholar and permanent deacon Dr. Alan M. "Al" Rose in 1953, sharing nearly 66 years of marriage until his death in April 2019. For decades she and Al lived at her parents’ 1903 Towson farmhouse, Sleepy Acres, on Autumn Leaf Road, and both are honored through Frostburg State University’s Al and Abbie Rose Memorial Scholarship.',
      tidbits: [
        {
          title: 'Decades at Her Parents’ 1903 Farmhouse, Sleepy Acres',
          text: 'Preserved family continuity by living for decades at Sleepy Acres — the 1903 Towson farmhouse originally owned by her parents, Odie Boone Herring and Mary Pride Harris.',
          confidence: 'strong-lead'
        },
        {
          title: 'Nearly 66-Year Partnership & Frostburg State Memorial Scholarship',
          text: 'Married Dr. Alan M. Rose in 1953 and supported his decades of teaching at the U.S. Naval Academy and Frostburg State University as well as his diaconal prison ministry; Frostburg State established the Al and Abbie Rose Memorial Scholarship in their honor.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Husband Alan M. Rose’s Apr. 20, 2019 Baltimore Sun obituary verifies their 66-year marriage, their Autumn Leaf Rd. Towson home ("lived at Sleepy Acres, once the home of Odie Boone Herring, on Autumn Leaf Road in Towson, that dates to 1903"), and surviving sons Scott Rose (Frederick, also a deacon) and Dean Rose (Pocatello, Idaho).',
      documents: [
        {
          file: 'sources/alan-m-rose-2019-sun-obit.jpg',
          thumb: 'sources/thumbs/alan-m-rose-2019-sun-obit.jpg',
          title: 'Deacon Alan M. Rose Obituary (Names Wife Abbie Herring Rose) — Apr. 20, 2019 Baltimore Sun',
          year: 2019,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Saturday, April 20, 2019, p. A8 (by Frederick N. Rasmussen, Newspapers.com)',
          notes: 'Documents 66-year marriage to Abbie Herring Rose and their home ("lived at Sleepy Acres, once the home of Odie Boone Herring, on Autumn Leaf Road in Towson, that dates to 1903").'
        }
      ],
      nextLookups: [
        'Archive full Frostburg State scholarship announcement and Sleepy Acres farmhouse history notes.'
      ],
      sources: [
        { label: 'The Baltimore Sun — Deacon Alan M. Rose Obituary (Apr. 20, 2019, p. A8)', url: 'https://www.newspapers.com/image/555842658/' },
        { label: '1940 & 1950 U.S. Censuses (Towson, MD — Odie B. & Mary P. Herring Household)', url: 'https://www.ancestry.com/' },
        { label: 'Frostburg State University Foundation (Al and Abbie Rose Memorial Scholarship)', url: 'https://www.frostburg.edu/' },
        { label: 'The Baltimore Sun — Adrian "Bud" Deams Herring Obituary (Dec. 18, 2015, p. A16)', url: 'https://www.newspapers.com/image/263024783/' }
      ]
    },

    {
      id: 'alan-m-rose',
      name: 'Deacon / Dr. Alan M. "Al" Rose',
      nicknames: ['Al'],
      dates: '1930 – Apr. 14, 2019',
      birthYear: 1930,
      deathYear: 2019,
      birthPlace: 'Chicago, Illinois',
      deathPlace: 'Towson, Maryland',
      branch: 'herring',
      generation: 2,
      status: 'verified',
      tagline: 'Naval Academy & Frostburg State English professor, permanent deacon & death-row chaplain to DNA exoneree Kirk Bloodsworth',
      summary:
        'Born in Chicago (son of Alvin & Anita Rose); husband of Abbie H. (Herring) Rose for 66 years and great-uncle by marriage to Caroline "Carter" Bryant. A U.S. Navy veteran (1950–54), Johns Hopkins University alumnus (B.A. 1956, Phi Beta Kappa), and Columbia University Ph.D. in English, Dr. Rose served on the U.S. Naval Academy faculty (1958–68) while coaching fencing at St. John’s College in Annapolis and taught at Frostburg State University (1968–89) before ordination as a permanent deacon in 1989 and serving as prison chaplain — earning enduring renown for ministering on death row to DNA exoneree Kirk N. Bloodsworth. Died April 14, 2019 of cancer at Gilchrist Center Towson, age 88 (resided at Oak Crest Retirement Community in Parkville since 2015).',
      tidbits: [
        {
          title: 'Death-Row Ministry to Kirk Bloodsworth — First U.S. DNA Exoneree',
          text: 'His April 20, 2019 Baltimore Sun obituary by Frederick N. Rasmussen details how Deacon Rose ministered on death row to Kirk N. Bloodsworth (exonerated by DNA in 1993), received him into the Catholic Church, accompanied him to his mother’s viewing in Cambridge, and remained a lifelong mentor.',
          confidence: 'verified'
        },
        {
          title: 'Navy Veteran, Johns Hopkins ’56 (Phi Beta Kappa), Columbia Ph.D. & USNA/Frostburg Professor',
          text: 'Served in the Navy (1950–54), graduated Phi Beta Kappa from Johns Hopkins (1956), earned his M.A. and Ph.D. from Columbia, served on the U.S. Naval Academy faculty (1958–68) while coaching fencing at St. John’s College in Annapolis, and taught at Frostburg State (1968–89; where the Al and Abbie Rose Memorial Scholarship honors them).',
          confidence: 'verified'
        },
        {
          title: '66 Years With Abbie at Sleepy Acres on Autumn Leaf Road, Towson',
          text: 'Shared 66 years of marriage with Abbie Herring Rose ("lived at Sleepy Acres, once the home of Odie Boone Herring, on Autumn Leaf Road in Towson, that dates to 1903") before moving to Oak Crest Retirement Community in Parkville in 2015; survived by wife Abbie, son Scott Rose of Frederick (also a deacon), son Dean Rose of Pocatello, Idaho, brother Peter Rose of Durham, N.H., and four grandchildren.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/alan-m-rose-2019-sun-obit.jpg',
          thumb: 'sources/thumbs/alan-m-rose-2019-sun-obit.jpg',
          title: 'Alan M. Rose (1930–2019) Portrait Obituary — Apr. 20, 2019 Baltimore Sun',
          year: 2019,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Saturday, April 20, 2019, p. A8 (by Frederick N. Rasmussen, Newspapers.com)',
          notes: 'Full staff portrait obituary documenting Chicago birth, Navy/Hopkins/Columbia credentials, USNA faculty & St. John’s College fencing coach, Frostburg State professorship, 1989 diaconal ordination, death-row ministry to Kirk N. Bloodsworth, and 66-year marriage to Abbie Herring Rose.'
        }
      ],
      chartNotes: 'Verified by Frederick N. Rasmussen’s Apr. 20, 2019 Baltimore Sun staff obituary (p. A8), confirming death at Gilchrist Center Towson (residence: Oak Crest Retirement Community, Parkville), Sleepy Acres on Autumn Leaf Rd., and survivors.',
      nextLookups: [
        'Archive Kirk Bloodsworth’s 2019 funeral eulogy remarks.'
      ],
      sources: [
        { label: 'The Baltimore Sun — Alan M. Rose Obituary (Apr. 20, 2019, p. A8)', url: 'https://www.newspapers.com/image/555842658/' },
        { label: 'Catholic Review Obituary — Deacon Alan M. Rose (Apr. 2019)', url: 'https://catholicreview.org/' },
        { label: 'Frostburg State University — Al and Abbie Rose Memorial Scholarship', url: 'https://www.frostburg.edu/' }
      ]
    },

    {
      id: 'bud-herring',
      name: 'Adrian "Bud" Deams Herring',
      nicknames: ['Bud'],
      dates: 'Jan. 4, 1937 – Dec. 16, 2015',
      birthYear: 1937,
      deathYear: 2015,
      birthPlace: 'Baltimore County, Maryland',
      deathPlace: 'White Hall, Maryland',
      branch: 'herring',
      generation: 2,
      status: 'verified',
      tagline: 'Towson HS ’55 & East Carolina alumnus; White Hall patriarch linking all four Towson Herring siblings',
      summary:
        'Only brother of Mary (Herring) Bryant, Abbie Rose, and Barbara Thompson, and son of Odie Boone Herring and Mary Pride (Harris) Herring. Graduated from Towson High School (Class of 1955) and attended East Carolina College before marrying Ann Belz for 56 years and raising five children in White Hall, Maryland. Died December 16, 2015; his December 18, 2015 Baltimore Sun obituary names all three surviving Herring sisters and their husbands.',
      tidbits: [
        {
          title: 'Keystone Dec. 18, 2015 Baltimore Sun Obituary Linking the Towson Herring Siblings',
          text: 'His December 18, 2015 Baltimore Sun death notice (p. A16) explicitly names wife Ann (née Belz) Herring (56 yrs), all five children (Jennifer Beeker, John, David, Christopher, Timothy), and all three surviving sisters — Abbie Rose (& Alan), Mary Bryant (& Fredric), and Barbara Thompson (& Richard).',
          confidence: 'verified'
        },
        {
          title: 'Double Ancestral Name: Adrian + "Deams"',
          text: 'Named "Adrian" for his grandfather Adrian Herring (1876–1907) of Roseboro, NC, and given the middle name "Deams" in honor of his Sampson County great-uncle Deems Nicholson Herring (son of Pvt. Joseph Boon Herring and Emily Jane Underwood).',
          confidence: 'strong-lead'
        },
        {
          title: '56-Year Marriage & White Hall Connection',
          text: 'Married Ann Belz for 56 years and resided in White Hall, Maryland — the same northern Baltimore County countryside where nephew Ric Bryant established 3 Blessings Christmas Tree Farm; memorials directed to St. James’ Episcopal Church, Parkton, MD.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/bud-herring-2015-sun-obit.jpg',
          thumb: 'sources/thumbs/bud-herring-2015-sun-obit.jpg',
          title: 'Adrian "Bud" Deams Herring Death Notice — Dec. 18, 2015 Baltimore Sun',
          year: 2015,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Friday, December 18, 2015, p. A16 (Newspapers.com)',
          notes: 'Verifies Dec. 16, 2015 death, White Hall residence, 56-year marriage to Ann (née Belz) [misprinted "beloved wife"], five children, and sisters Abbie Rose, Mary Bryant & Barbara Thompson.'
        }
      ],
      chartNotes: 'Death date, White Hall residence, wife Ann Belz, five children, and all three sisters verified by his Dec. 18, 2015 Baltimore Sun notice (p. A16).',
      nextLookups: [
        'Check East Carolina College yearbooks (c. 1955–59) for additional collegiate details.'
      ],
      sources: [
        { label: 'The Baltimore Sun — Adrian "Bud" Deams Herring Notice (Dec. 18, 2015, p. A16)', url: 'https://www.newspapers.com/image/263024783/' },
        { label: '1940 & 1950 U.S. Censuses (Towson, MD — Odie B. & Mary P. Herring Household)', url: 'https://www.ancestry.com/' },
        { label: 'Towson High School Yearbook Archive (Class of 1955)', url: 'https://www.classmates.com/' }
      ]
    },

    {
      id: 'barbara-herring-thompson',
      name: 'Barbara Jane (Herring) Thompson',
      maidenName: 'Herring',
      dates: 'b. c. 1941',
      birthYear: 1941,
      birthPlace: 'Baltimore County, Maryland',
      branch: 'herring',
      generation: 2,
      status: 'verified',
      tagline: 'Youngest Herring sibling (Towson HS ’59); married Owen Richard Thompson Sept. 23, 1961',
      summary:
        'Youngest of the four children of Odie Boone Herring and Mary Pride (Harris) Herring, and sister of Abbie Rose, Mary Bryant, and Bud Herring. Graduated from Towson High School in 1959 and married Owen Richard "Dick" Thompson (son of Mr. & Mrs. Owen P. Thompson of Canton, Mass.) on September 23, 1961 at Providence Methodist Church in Towson, with sister Mary Bryant as matron of honor and brother Adrian Herring as usher; resided in Tucson, Arizona by 1971.',
      tidbits: [
        {
          title: 'September 23, 1961 Providence Methodist Church Wedding (Baltimore Sun)',
          text: 'The October 15, 1961 Baltimore Sun ("Miss Herring Is Wed", p. 90) verifies her full maiden name Barbara Jane Herring, her September 23, 1961 marriage to Owen Richard Thompson of Canton, Mass., sister Mrs. Frederick M. Bryant as matron of honor, and brother Adrian Herring as usher.',
          confidence: 'verified'
        },
        {
          title: 'Towson High School Class of 1959 & 1971 Tucson Residence',
          text: 'Fourth Herring sibling to graduate from Towson High School (following Abbie, Mary ’51, and Bud ’55); named "Mrs. Owen R. Thompson, of Tucson, Ariz." in her mother’s March 30, 1971 Baltimore Sun obituary.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/barbara-herring-1961-sun-wedding.jpg',
          thumb: 'sources/thumbs/barbara-herring-1961-sun-wedding.jpg',
          title: 'Miss Barbara Jane Herring Wedding to Owen Richard Thompson — Oct. 15, 1961 Baltimore Sun',
          year: 1961,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, October 15, 1961, Sec. B, p. 26 / p. 90 (Newspapers.com)',
          notes: 'Verifies Sept. 23, 1961 wedding at Providence Methodist Church, parents Mr. & Mrs. Odie B. Herring, groom Owen Richard Thompson of Canton, MA, matron of honor Mrs. Frederick M. Bryant, and usher Adrian Herring.'
        }
      ],
      chartNotes:
        'Sept. 23, 1961 marriage to Owen Richard Thompson verified by Oct. 15, 1961 Baltimore Sun wedding report (p. 90) and corroborated by mother Mary Pride Herring’s Mar. 30, 1971 Baltimore Sun notice.',
      nextLookups: [
        'Archive Towson High School Class of 1959 yearbook entries.'
      ],
      sources: [
        { label: 'The Baltimore Sun — "Miss Herring Is Wed" (Oct. 15, 1961, p. 90)', url: 'https://www.newspapers.com/image/377631289/' },
        { label: 'The Baltimore Sun — Mary P. Herring Notice (Mar. 30, 1971, p. C10)', url: 'https://www.newspapers.com/image/377249561/' },
        { label: 'The Baltimore Sun — Adrian "Bud" Deams Herring Notice (Dec. 18, 2015, p. A16)', url: 'https://www.newspapers.com/image/263024783/' }
      ]
    },

    // =========================================================================
    // GEN 3 — Great-Grandparents & Great-Great-Aunts / Uncles / Cousins
    // =========================================================================
    {
      id: 'fred-bryant-jr',
      name: 'Frederic Morse Bryant Jr.',
      dates: 'Apr. 7, 1904 – Oct. 20, 1990',
      birthYear: 1904,
      deathYear: 1990,
      birthPlace: 'Wilmington, New Hanover County, NC',
      deathPlace: 'Murrells Inlet, Georgetown County, SC',
      branch: 'bryant',
      generation: 3,
      status: 'verified',
      tagline: 'Flight operations manager and chief test pilot at Glenn L. Martin in Omaha',
      summary:
        'Bryant’s signed WWII registration gives April 7, 1904 in Wilmington, N.C. (signed Frederic) and records an employer in Chatham, New Brunswick, with a June 9, 1943 margin note naming his Omaha test-pilot role. On November 9, 1929 he married Martha I. Wooten in Kershaw County, S.C.',
      tidbits: [
        {
          title: 'Chief Test Pilot at Glenn L. Martin Omaha & 1945 Enola Gay Flight Test Crew',
          text: 'His 1942 WWII draft card carries a June 9, 1943 margin update naming him Flight Operations Manager and Chief Test Pilot at Glenn L. Martin Nebraska Co. in Omaha — corroborated contemporaneously at 5113½ Cuming St. in the July 25, 1944 Omaha World-Herald. Later press (June 20, 1985 Myrtle Beach Sun-News with a 1945 crew photo before the Enola Gay; June 19, 1988 Florence Morning News; Oct. 21, 1990 obituaries) details his B-29 testing and authorship of "Memoirs of a Test Pilot."',
          confidence: 'verified'
        },
        {
          title: 'One Year at Clemson Confirmed by BOTH 1940 & 1950 Censuses + Self-Taught Biplane Pilot',
          text: 'While The State’s Oct. 21, 1990 obituary called him a "1923 graduate," four independent sources corroborate one year of college at Clemson: his 1940 Camden (C-1) and 1950 Towson (C 1) census returns plus his 1985 Sun-News and 1988 Florence Morning News interviews (recounting his ouster from Brooks Field for lacking two college years, self-taught WWI biplane flying in Camden, B-26 spin recovery dubbed "Bryant’s Spinner," and RCAF bomber instruction in Canada).',
          confidence: 'verified'
        },
        {
          title: '1929 Kershaw SC Marriage to Martha I. Wooten Through 1950 Towson Home',
          text: 'Kershaw County Marriage Register File 6685 confirms his November 9, 1929 marriage to Martha I. Wooten of Florence. Censuses trace the family from Camden, S.C. (1930 coal dealer; 1940 coal-yard operator at 1518 Fair St. with children Fred Jr., 7, and Karen, 1) to 908 Kingston Rd., Towson, Md. in 1950 (plumbing salesman, $4,900, with wife Inez W., 43, Frederic, 17, and Karen A., 11).',
          confidence: 'verified'
        },
        {
          title: 'Winthrop University Archives (Accession 546) & Rose Hill Cemetery Burial',
          text: 'Family correspondence and Bryant Coal and Hauling Co. records reside at Winthrop University’s Louise Pettus Archives (Accession 546). Following his October 20, 1990 death in Murrells Inlet, S.C., he was buried at Rose Hill Cemetery in Marion.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/fred-bryant-i-1920-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1920-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1920 U.S. Census (Conway, SC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Conway, Horry County, South Carolina (NARA)',
          notes: 'The schedule names Ralph without a middle name.'
        },
        {
          file: 'sources/fred-bryant-i-1910-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1910-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1910 U.S. Census (Marion, SC)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'The return records marriage duration and four sons.'
        },
        {
          file: 'sources/fred-bryant-jr-1985-enola-gay-reunion.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1985-enola-gay-reunion.jpg',
          title: 'Enola Gay Flight Test Crew Photo & Reunion — June 20, 1985 Myrtle Beach Sun-News',
          year: 1985,
          type: 'newspaper',
          citation: 'The Sun-News (Myrtle Beach, SC), June 20, 1985, p. 4 (Newspapers.com)',
          notes: 'Features the 1945 archival photograph of the Martin-Nebraska flight test crew standing before the Enola Gay along with Bryant’s reunion recollections.'
        },
        {
          file: 'sources/fred-bryant-jr-1988-florence-feature.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1988-florence-feature.jpg',
          title: '\'Ex-Pilot, 82, Doesn\'t Have Feet on Ground\' (B-29 Photo) — June 19, 1988 Florence Morning News',
          year: 1988,
          type: 'newspaper',
          citation: 'Florence Morning News (Florence, SC), June 19, 1988, p. 1 (cont. p. 3, Newspapers.com)',
          notes: 'The printed age differs from the draft card. The continuation is outside the saved image.'
        },
        {
          file: 'sources/fred-bryant-jr-1944-omaha-crash.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1944-omaha-crash.jpg',
          title: 'Martin-Nebraska Chief Test Pilot Fred M. Bryant Jr. — July 25, 1944 Omaha World-Herald',
          year: 1944,
          type: 'newspaper',
          citation: 'Omaha World-Herald, July 25, 1944, p. 10 (Newspapers.com)',
          notes: 'Contemporary Omaha press report confirming address 5113½ Cuming St., Omaha and his wartime role as chief test pilot at the Martin-Nebraska plant.'
        },
        {
          file: 'sources/fred-bryant-jr-1941-toronto-telegram.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1941-toronto-telegram.jpg',
          title: 'Fred Bryant Jr. in Toronto — April 12, 1941, Evening Telegram',
          year: 1941,
          type: 'newspaper',
          citation: 'The Toronto Telegram (Ontario), April 12, 1941, p. 9 (Newspapers.com)',
          notes: 'The caption identifies a dancing partner. The clipping gives no details of flight training.'
        },
        {
          file: 'sources/fred-bryant-jr-1990-sunnews-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1990-sunnews-obit.jpg',
          title: 'Frederic M. Bryant Jr. — Oct. 21, 1990 Myrtle Beach Sun-News Obituary',
          year: 1990,
          type: 'newspaper',
          citation: 'The Sun-News (Myrtle Beach, SC), Oct. 21, 1990, p. 38 (Newspapers.com)',
          notes: 'Local Grand Strand obituary following his October 20, 1990 passing in Murrells Inlet, SC, confirming Marion burial and aviation career.'
        },
        {
          file: 'sources/fred-bryant-jr-1990-state-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1990-state-obit.jpg',
          title: 'Frederic M. Bryant Jr. — Oct. 21, 1990 The State Obituary (\'pilot, tested Enola Gay\')',
          year: 1990,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Oct. 21, 1990, p. 4-B (Newspapers.com)',
          notes: 'The State describes Bryant as a 1923 Clemson graduate. The other obituary and the 1988 profile differ.'
        },
        {
          file: 'sources/fred-bryant-jr-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1942-wwii-draft.jpg',
          title: 'Frederic Morse Bryant Jr. — 1942 WWII Draft Card (Chief Test Pilot, Glenn L. Martin Omaha)',
          year: 1942,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 (NARA / Ancestry)',
          notes: 'The birth day reads 7. A marginal update gives the Omaha role. The date of that note does not establish his start date.'
        },
        {
          file: 'sources/bryant-wooten-1929-sc-marriage.jpg',
          thumb: 'sources/thumbs/bryant-wooten-1929-sc-marriage.jpg',
          title: 'Frederic M. Bryant Jr. & Martha Inez Wooten — 1929 Kershaw SC Marriage',
          year: 1929,
          type: 'marriage',
          citation: 'South Carolina, County Marriage Licenses, Kershaw County (Nov. 9, 1929)',
          notes: 'The register gives initials for the groom and the bride’s middle name.'
        },
        {
          file: 'sources/martha-wooten-bryant-1929-state-wedding.jpg',
          thumb: 'sources/thumbs/martha-wooten-bryant-1929-state-wedding.jpg',
          title: 'Wooten–Bryant Wedding Report (Kershaw, SC) — Nov. 18, 1929 The State',
          year: 1929,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Monday, November 18, 1929, p. 3 (Newspapers.com)',
          notes: 'Details Kershaw wedding officiated by Rev. G. P. Watson at Dr. & Mrs. W. C. McDowell’s home, naming mother Mrs. F. M. Bryant Sr., grandmother Mrs. W. M. Foxworth, aunt Mrs. S. C. Miles, and [brothers] J. Edward & Ralph Bryant.'
        },
        {
          file: 'sources/fred-bryant-jr-1930-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1930-census.jpg',
          title: 'Frederic M. & Martha I. Bryant — 1930 U.S. Census (Camden, SC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Camden, Kershaw County, South Carolina (NARA)',
          notes: 'The reported South Carolina birthplace differs from the signed registration.'
        },
        {
          file: 'sources/fred-bryant-jr-1940-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1940-census.jpg',
          title: 'Fred and Inez Bryant household — 1940 Camden census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Camden, Kershaw County, South Carolina (NARA T627)',
          notes: 'The enumerator used Jr. for the seven-year-old. The birthplaces differ from other records.'
        },
        {
          file: 'sources/fred-bryant-jr-1950-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1950-census.jpg',
          title: 'Bryant family on Kingston Road — 1950 census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA)',
          notes: 'Lines 5–8. The house number is overwritten.'
        }
      ],
      chartNotes:
        'Signed 1942 WWII draft card gives April 7, 1904 (earlier family summaries cited April 4); 1988 feature prints age 82. Both 1940 (C-1) and 1950 (C 1) censuses corroborate 1 year at Clemson (matching the 1985/1988 features and 1990 Sun-News obit against The State’s "1923 graduate" claim).',
      nextLookups: [
        'Archive a scanned copy of his book "Memoirs of a Test Pilot" alongside Glenn L. Martin Maryland Aviation Museum flight-test records (Middle River, MD).'
      ],
      sources: [
        { label: 'The State (Columbia, SC) — Wooten–Bryant Wedding Report (Nov. 18, 1929, p. 3)', url: 'https://www.newspapers.com/image/748540172/' },
        { label: 'Florence Morning News Feature — B-29 Test Pilot Profile (June 19, 1988, p. 1 & p. 3)', url: 'https://www.newspapers.com/image/985337243/' },
        { label: 'Myrtle Beach Sun-News — Enola Gay Flight Test Profile (May 16, 1988)', url: 'https://www.newspapers.com/image/807779242/' },
        { label: 'The State Obituary — "Frederick M. Bryant Jr., pilot, tested Enola Gay" (Oct. 21, 1990, p. 4-B)', url: 'https://www.newspapers.com/image/751987847/?article=de1910aa-1f04-4557-9745-db717759e38b' },
        { label: 'WWII Draft Card (1942 / June 9, 1943 Glenn L. Martin Omaha Annotation)', url: 'https://www.ancestry.com/' },
        { label: 'Kershaw County, SC Marriage Record (Nov. 9, 1929) & 1930–1950 U.S. Censuses', url: 'https://www.ancestry.com/' },
        { label: 'Winthrop University Louise Pettus Archives — Accession 546 (Bryant Papers)', url: 'https://www.winthrop.edu/dacus/archives/' },
        { label: 'Clemson University Historic Yearbooks / Catalogs (1923 attendance; 1 yr per 1940/1950 censuses)', url: 'https://tigerprints.clemson.edu/' },
        { label: 'U.S. Civil Aircraft Register — Golden Age Biplanes (NC820H & NC5487)', url: 'https://www.aerofiles.com/' }
      ]
    },

    {
      id: 'martha-wooten-bryant',
      name: 'Martha Inez "Inez" (Wooten) Bryant',
      maidenName: 'Wooten',
      nicknames: ['Inez'],
      dates: '1906 – Jan. 30, 1998',
      birthYear: 1906,
      deathYear: 1998,
      birthPlace: 'Clarkton, North Carolina',
      deathPlace: 'Towson, Maryland',
      branch: 'bryant',
      generation: 3,
      status: 'verified',
      tagline: 'Florence bride in 1929 and Camden resident in 1940',
      summary: 'Martha I. Wooten of Florence married F. M. Bryant Jr. on November 9, 1929. The 1940 Camden census lists Inez (2 years of college) and lodger John H. Wooten. The family lived at 908 Kingston Road, Towson in 1950.',
      tidbits: [
        {
          title: '1929 Kershaw SC Marriage Through 1950 Towson Home (With 2 Years at USC)',
          text: 'Kershaw County Marriage Register File 6685 confirms her November 9, 1929 marriage to F. M. Bryant Jr. (age 23, of Florence, S.C.). The 1940 Camden census (1518 Fair St.) records C-2 (two years of college) — matching her 1998 obituary’s statement that she attended the University of South Carolina for two years and taught before marrying — and the 1950 census places the family at 908 Kingston Rd., Towson, Md.',
          confidence: 'verified'
        },
        {
          title: 'Clarkton NC Birth, Canadian Wartime Years & Complete 1998 Baltimore Sun Obituary',
          text: 'Her complete February 18, 1998 Baltimore Sun obituary (p. 24) records her 1906 birth in Clarkton, N.C., two years at USC and teaching prior to marriage, wartime years in Toronto and New Brunswick hosting younger couples, Stoneleigh home, Murrells Inlet retirement, DAR / Colonial Dames XVII Century / Magna Carta Dames / Waccamaw Garden Club memberships, and surviving son Frederic M. Bryant III (Ruxton), daughter Karen Prelip (Murrells Inlet, SC), sister Sara W. Knight (Raleigh, NC), brother ret. Lt. Col. John H. Wooten III (Port Republic, MD), 5 grandchildren, and 11 great-grandchildren.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/martha-wooten-bryant-1929-state-wedding.jpg',
          thumb: 'sources/thumbs/martha-wooten-bryant-1929-state-wedding.jpg',
          title: 'Wooten–Bryant Wedding Report (Kershaw, SC) — Nov. 18, 1929 The State',
          year: 1929,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Monday, November 18, 1929, p. 3 (Newspapers.com)',
          notes: 'Kershaw dispatch reporting Saturday wedding (Nov. 16 vs. Nov. 9 license return) at aunt & uncle Dr. and Mrs. W. C. McDowell’s home, naming [sister] Miss Sara Wooten of Guyton, GA and groom’s family.'
        },
        {
          file: 'sources/fred-bryant-jr-1990-state-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1990-state-obit.jpg',
          title: 'Frederic M. Bryant Jr. — Oct. 21, 1990 The State Obituary (\'pilot, tested Enola Gay\')',
          year: 1990,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Oct. 21, 1990, p. 4-B (Newspapers.com)',
          notes: 'The State describes Bryant as a 1923 Clemson graduate. The other obituary and the 1988 profile differ.'
        },
        {
          file: 'sources/fred-bryant-jr-1990-sunnews-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1990-sunnews-obit.jpg',
          title: 'Frederic M. Bryant Jr. — Oct. 21, 1990 Myrtle Beach Sun-News Obituary',
          year: 1990,
          type: 'newspaper',
          citation: 'The Sun-News (Myrtle Beach, SC), Oct. 21, 1990, p. 38 (Newspapers.com)',
          notes: 'Local Grand Strand obituary following his October 20, 1990 passing in Murrells Inlet, SC, confirming Marion burial and aviation career.'
        },
        {
          file: 'sources/inez-wooten-bryant-1998-sun-obit.jpg',
          thumb: 'sources/thumbs/inez-wooten-bryant-1998-sun-obit.jpg',
          title: 'Inez W. Bryant, 91, Homemaker — Complete Feb. 18, 1998 Baltimore Sun Obituary',
          year: 1998,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Feb. 18, 1998, p. 24 (Newspapers.com)',
          notes: 'Complete two-column obituary recording Jan. 30, 1998 death at Pickersgill Retirement Home, Clarkton NC birth, USC, wartime Canada, Stoneleigh & Murrells Inlet years, son Frederic M. Bryant III, daughter Karen Prelip, sister Sara W. Knight, and brother Lt. Col. John H. Wooten III.'
        },
        {
          file: 'sources/bryant-wooten-1929-sc-marriage.jpg',
          thumb: 'sources/thumbs/bryant-wooten-1929-sc-marriage.jpg',
          title: 'Frederic M. Bryant Jr. & Martha Inez Wooten — 1929 Kershaw SC Marriage',
          year: 1929,
          type: 'marriage',
          citation: 'South Carolina, County Marriage Licenses, Kershaw County (Nov. 9, 1929)',
          notes: 'The register gives initials for the groom and the bride’s middle name.'
        },
        {
          file: 'sources/fred-bryant-jr-1930-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1930-census.jpg',
          title: 'Frederic M. & Martha I. Bryant — 1930 U.S. Census (Camden, SC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Camden, Kershaw County, South Carolina (NARA)',
          notes: 'The reported South Carolina birthplace differs from the signed registration.'
        },
        {
          file: 'sources/fred-bryant-jr-1940-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1940-census.jpg',
          title: 'Fred and Inez Bryant household — 1940 Camden census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Camden, Kershaw County, South Carolina (NARA T627)',
          notes: 'The enumerator used Jr. for the seven-year-old. The birthplaces differ from other records.'
        },
        {
          file: 'sources/fred-bryant-jr-1950-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1950-census.jpg',
          title: 'Bryant family on Kingston Road — 1950 census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA)',
          notes: 'Lines 5–8. The house number is overwritten.'
        }
      ],
      chartNotes: 'Complete Feb. 18, 1998 Baltimore Sun obituary and Nov. 18, 1929 State wedding report now archived. Note minor date discrepancy between Nov. 9 marriage return and Nov. 18 State dispatch ("high noon Saturday" = Nov. 16).',
      nextLookups: [
        'Trace Martha Inez Wooten’s parents in 1910–1920 Clarkton, Bladen County, North Carolina censuses.'
      ],
      sources: [
        { label: 'The Baltimore Sun Obituary — Inez W. Bryant (Feb. 18, 1998, p. 24)', url: 'https://www.newspapers.com/image/172691248/' },
        { label: 'The State — Wooten–Bryant Wedding Report (Nov. 18, 1929, p. 3)', url: 'https://www.newspapers.com/image/748540172/' },
        { label: 'Kershaw County, SC Marriage Record (Nov. 9, 1929)', url: 'https://www.ancestry.com/' },
        { label: '1930, 1940 & 1950 U.S. Federal Censuses (Camden, SC & Towson, MD)', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'ralph-sherwood-bryant',
      name: 'Capt. Ralph Sherwood Bryant, USAAF',
      portrait: 'sources/ralph-sherwood-bryant-portrait.jpg',
      dates: '1915 – Apr. 29, 1944',
      birthYear: 1915,
      deathYear: 1944,
      birthPlace: 'Georgia',
      deathPlace: 'English Channel, about 30 miles off England (MACR 5473, image 14)',
      branch: 'bryant',
      generation: 3,
      status: 'verified',
      tagline: 'Wofford Class of 1937 and teacher aboard the lead B-24 on the April 29, 1944 Berlin mission',
      summary:
        'The Florence Morning News lists Ralph Sherwood Bryant with Wofford’s Class of 1937. In 1940 he was a teacher in Milledgeville, Georgia. His interment card gives his unit as the 786th Bomb Squadron, 466th Bomb Group. On April 29, 1944 he flew aboard B-24H 41-28784, which led the 96th Combat Bomb Wing over Berlin. The crew reported generator trouble, flak damage and low fuel. The bomber ditched in the Channel about 30 miles from England. The crew roster marks Bryant killed in action.',
      tidbits: [
        {
          title: 'MACR 5473 Full Mission Record: Command Aboard Lead B-24H #41-28784 Over Berlin (Apr. 29, 1944)',
          text: 'MACR 5473 (images 2–4 and 14) records Capt. Ralph S. Bryant (O-437192) in the Command slot — with 1st Lt. Alfred H. Locke as Pilot — aboard B-24H #41-28784 leading the 96th Combat Bomb Wing over Berlin. A handwritten "466 Bm Gp" annotation beside his serial on page 3 bridges his 786th BS / 466th BG assignment to the 389th BG / 564th BS (PFF) Pathfinder mission led with 1st Lt. Kenneth O. Reed. After electrical/suit-heating failures, flak damage to an engine, and a fuel leak, the bomber ditched ~30 miles off England, where Royal Marine Launch #498 rescued survivors while Bryant was lost.',
          confidence: 'verified'
        },
        {
          title: 'Silver Star, Air Medal & Purple Heart — Cambridge American Cemetery',
          text: 'His official ABMC interment record (O-437192, 786th Bomb Sq., 466th Bomb Gp.) confirms awards of the Silver Star, Air Medal, and Purple Heart, interment at Cambridge American Cemetery (Plot A, Row 5, Grave 32), and next of kin Mrs. Gleaves F. Bryant (4115 N. Henderson Rd., Arlington, Va.).',
          confidence: 'verified'
        },
        {
          title: 'Wofford Class of 1937, Georgia Military College Teacher & Marion Memorial',
          text: 'The Feb. 23, 1946 Florence Morning News confirms Wofford Class of ’37. The 1940 Milledgeville, Ga. census (Georgia Military College, line 10) lists him at age 24 teaching high school ($1,275; 1935 residence Spartanburg, S.C.), and The State (May 27, 1944) announced May 28 memorial services at Marion Methodist Church.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/lillie-bryant-1930-census.jpg',
          thumb: 'sources/thumbs/lillie-bryant-1930-census.jpg',
          title: 'Lillie Stokes Bryant — 1930 U.S. Census (Marion, SC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'Adelaide appears in a separate household on the same page.'
        },
        {
          file: 'sources/fred-bryant-i-1920-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1920-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1920 U.S. Census (Conway, SC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Conway, Horry County, South Carolina (NARA)',
          notes: 'The schedule names Ralph without a middle name.'
        },
        {
          file: 'sources/ralph-sherwood-bryant-portrait.jpg',
          thumb: 'sources/thumbs/ralph-sherwood-bryant-portrait.jpg',
          title: 'Capt. Ralph Sherwood Bryant, USAAF — Archival Military Portrait',
          type: 'photo',
          citation: 'Archival USAAF Officer Portrait — Capt. Ralph Sherwood Bryant (Fold3 / Family Archive)',
          notes: 'Undated portrait attributed to Capt. Ralph Sherwood Bryant.'
        },
        {
          file: 'sources/ralph-bryant-1944-state-memorial.jpg',
          thumb: 'sources/thumbs/ralph-bryant-1944-state-memorial.jpg',
          title: 'Marion memorial planned for May 28 — The State, May 27, 1944',
          year: 1944,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), May 27, 1944, p. 7 (Newspapers.com)',
          notes: 'Notice for Sunday, May 28 at 5 p.m. May 27 is the issue date.'
        },
        {
          file: 'sources/ralph-bryant-1946-wofford-memorial.jpg',
          thumb: 'sources/thumbs/ralph-bryant-1946-wofford-memorial.jpg',
          title: 'Wofford College Honors WWII Dead (Class of \'37) — Feb. 23, 1946 Florence Morning News',
          year: 1946,
          type: 'newspaper',
          citation: 'Florence Morning News (Florence, SC), Feb. 23, 1946, p. 4 (Newspapers.com)',
          notes: 'The article names Ralph Sherwood Bryant, class of ’37, among three former Wofford students.'
        },
        {
          file: 'sources/ralph-bryant-macr5473-p2-cover.jpg',
          thumb: 'sources/thumbs/ralph-bryant-macr5473-p2-cover.jpg',
          title: 'MACR 5473 (B-24H 41-28784) Page 2 — April 29, 1944 Berlin Mission Report',
          year: 1944,
          type: 'military',
          citation: 'NARA Missing Air Crew Report (MACR) 5473, B-24H #41-28784, Page 2 (Fold3)',
          notes: 'First page of the report, image 2. The later account on image 14 supplies details about the ditching.'
        },
        {
          file: 'sources/ralph-bryant-macr5473-p3-crew.jpg',
          thumb: 'sources/thumbs/ralph-bryant-macr5473-p3-crew.jpg',
          title: 'MACR 5473 Page 3 — 12-Man Crew Roster Listing Capt. Ralph S. Bryant (KIA)',
          year: 1944,
          type: 'military',
          citation: 'NARA Missing Air Crew Report (MACR) 5473, B-24H #41-28784, Page 3 (Fold3)',
          notes: 'The roster lists Capt. Ralph S. Bryant, O-437192, as KIA and identifies Alfred H. Locke as pilot. Several casualty entries have handwritten changes.'
        },
        {
          file: 'sources/ralph-bryant-macr5473-p4-eyewitness.jpg',
          thumb: 'sources/thumbs/ralph-bryant-macr5473-p4-eyewitness.jpg',
          title: 'MACR 5473 Page 4 — Eyewitness Ditching Narrative (1st Lt. Hortenstine)',
          year: 1944,
          type: 'military',
          citation: 'NARA Missing Air Crew Report (MACR) 5473, B-24H #41-28784, Page 4 (Fold3)',
          notes: 'Lt. Cuff interviewed 1st Lt. Hortenstine about generator trouble, flak damage and low fuel. The August letter describes the rescue.'
        },
        {
          file: 'sources/ralph-bryant-macr5473-p14-pathfinder.jpg',
          thumb: 'sources/thumbs/ralph-bryant-macr5473-p14-pathfinder.jpg',
          title: 'MACR 5473 Page 14 — Letter on Lt. Reed and the Channel rescue',
          year: 1944,
          type: 'military',
          citation: 'NARA Missing Air Crew Report (MACR) 5473, B-24H #41-28784, Page 14 (Fold3)',
          notes: 'August 23 correspondence about Lt. Reed records his 564th Squadron assignment, the Channel ditching and the rescue. Bryant’s own interment card lists the 786th.'
        },
        {
          file: 'sources/ralph-bryant-1944-abmc-interment.jpg',
          thumb: 'sources/thumbs/ralph-bryant-1944-abmc-interment.jpg',
          title: 'Capt. Ralph Sherwood Bryant — ABMC Cambridge American Cemetery Record',
          year: 1944,
          type: 'military',
          citation: 'U.S., Headstone and Interment Records for U.S., Military Cemeteries on Foreign Soil, 1942–1949 (ABMC / NARA)',
          notes: 'Service #O-437192; confirms Silver Star, Air Medal, and Purple Heart awards, Apr. 29, 1944 KIA date, Cambridge American Cemetery Plot A Row 5 Grave 32, and next of kin Mrs. Gleaves F. Bryant (Arlington, VA).'
        },
        {
          file: 'sources/ralph-bryant-1940-census.jpg',
          thumb: 'sources/thumbs/ralph-bryant-1940-census.jpg',
          title: 'Ralph S. Bryant (Georgia Military College) — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Milledgeville, Baldwin County, Georgia (NARA T627)',
          notes: 'Line 10 of the Georgia Military College schedule lists him as a teacher. The industry column reads High School.'
        }
      ],
      chartNotes:
        'MACR 5473 distinguishes Bryant from pilot Alfred H. Locke. The August letter identifies Lt. Reed as the 564th Squadron Pathfinder navigator. The interment card names Mrs. Gleaves F. Bryant. A marriage date and her full maiden name require a marriage record.',
      nextLookups: [
        'Archive full official Silver Star General Orders citation from Eighth Air Force / 2nd Air Division records.'
      ],
      sources: [
        { label: 'Fold3 / NARA Missing Air Crew Report (MACR 5473 — B-24H 41-28784, Apr. 29, 1944)', url: 'https://www.fold3.com/' },
        { label: 'American Battle Monuments Commission (Cambridge American Cemetery — Plot A, Row 5, Grave 32)', url: 'https://www.abmc.gov/' },
        { label: '1940 U.S. Census (Georgia Military College, Milledgeville, GA)', url: 'https://www.ancestry.com/' },
        { label: '466th Bomb Group (Heavy) Historical Association / RAF Attlebridge Archives', url: 'https://www.466bg.org/' }
      ]
    },

    {
      id: 'malcolm-m-bryant',
      name: 'Maj. Malcolm McMillan "Mac" Bryant Sr., U.S. Army',
      nicknames: ['Mac'],
      dates: 'July 14, 1905 – Dec. 9, 2000',
      birthYear: 1905,
      deathYear: 2000,
      birthPlace: 'Wilmington, North Carolina',
      deathPlace: 'Murrells Inlet, South Carolina',
      branch: 'bryant',
      generation: 3,
      status: 'verified',
      tagline: 'Retired U.S. Army Major (WWII & Korea), brother of Frederic Jr. & correspondent in Winthrop Archives Accession 546',
      summary:
        'Second son of Frederick Morse Bryant (I) and Lillie Stokes McMillan, born July 14, 1905 in Wilmington, North Carolina. Retired as a Major from the U.S. Army in 1959 after service in North Africa, Italy, Germany, and Korea. Married Catherine DeLoache of Camden for 56 years (sons Malcolm M. Jr. & Benjamin D.) and later Margaret McKenzie Harris for 15 years; died December 9, 2000 at age 95 in Murrells Inlet, South Carolina, with graveside inurnment at Belin Cemetery.',
      tidbits: [
        {
          title: 'WWII & Korea Army Career (Retired 1959) & Dec. 11, 2000 Sun News Obituary',
          text: 'His December 11, 2000 Myrtle Beach Sun News obituary verifies his July 14, 1905 Wilmington, N.C. birth, parents Fred M. and Lillie McMillan Bryant, U.S. Army service in North Africa, Italy, Germany, and Korea (retiring 1959), VFW Post 1042, Belin UMC, surviving sons Malcolm M. Jr. & Benjamin D., brother Franklin D. Bryant, and Belin Cemetery inurnment.',
          confidence: 'verified'
        },
        {
          title: 'Brother & Correspondent in Winthrop Accession 546',
          text: 'Family letters exchanged with elder brother Frederic Morse Bryant Jr. survive in Winthrop University’s Louise Pettus Archives (Accession 546), anchoring the brotherhood of the seven Bryant sons.',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Birthplace (Wilmington, NC), dates, military theaters, marriages, and Belin Cemetery inurnment verified by his Dec. 11, 2000 Myrtle Beach Sun News obituary (p. 9C).',
      nextLookups: [
        'Review Winthrop Accession 546 letters for additional family correspondence.'
      ],
      documents: [
        {
          file: 'sources/malcolm-m-bryant-2000-sunnews-obit.jpg',
          thumb: 'sources/thumbs/malcolm-m-bryant-2000-sunnews-obit.jpg',
          title: 'Maj. Malcolm M. "Mac" Bryant Obituary — Dec. 11, 2000 Myrtle Beach Sun News',
          year: 2000,
          type: 'newspaper',
          citation: 'The Sun News (Myrtle Beach, SC), Monday, December 11, 2000, p. 29 / 9C (Newspapers.com)',
          notes: 'Full obituary confirming July 14, 1905 Wilmington NC birth, Dec. 9, 2000 Murrells Inlet death (age 95), parents Fred M. & Lillie McMillan Bryant, Army service in WWII & Korea, wives Catherine DeLoache & Margaret McKenzie Harris, and Belin Cemetery burial.'
        },
        {
          file: 'sources/fred-bryant-i-1920-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1920-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1920 U.S. Census (Conway, SC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Conway, Horry County, South Carolina (NARA)',
          notes: 'The schedule names Ralph without a middle name.'
        },
        {
          file: 'sources/fred-bryant-i-1910-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1910-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1910 U.S. Census (Marion, SC)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'The return records marriage duration and four sons.'
        },
        {
          file: 'sources/fred-bryant-jr-1990-state-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1990-state-obit.jpg',
          title: 'Frederic M. Bryant Jr. — Oct. 21, 1990 The State Obituary (\'pilot, tested Enola Gay\')',
          year: 1990,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Oct. 21, 1990, p. 4-B (Newspapers.com)',
          notes: 'The State describes Bryant as a 1923 Clemson graduate. The other obituary and the 1988 profile differ.'
        },
        {
          file: 'sources/fred-bryant-jr-1990-sunnews-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1990-sunnews-obit.jpg',
          title: 'Frederic M. Bryant Jr. — Oct. 21, 1990 Myrtle Beach Sun-News Obituary',
          year: 1990,
          type: 'newspaper',
          citation: 'The Sun-News (Myrtle Beach, SC), Oct. 21, 1990, p. 38 (Newspapers.com)',
          notes: 'Local Grand Strand obituary following his October 20, 1990 passing in Murrells Inlet, SC, confirming Marion burial and aviation career.'
        }
      ],
      sources: [
        { label: 'The Sun News (Myrtle Beach) — Malcolm M. Bryant Obituary (Dec. 11, 2000, p. 9C)', url: 'https://www.newspapers.com/image/809165937/' },
        { label: 'Winthrop University Louise Pettus Archives — Accession 546 (Bryant Papers)', url: 'https://www.winthrop.edu/dacus/archives/' },
        { label: 'Find a Grave — Belin Memorial Cemetery (Murrells Inlet, SC)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'odie-boone-herring',
      name: 'Odie Boone Herring',
      dates: 'Apr. 6, 1904 – July 28, 1982',
      birthYear: 1904,
      deathYear: 1982,
      birthPlace: 'Clinton, Sampson County, NC',
      deathPlace: 'Baltimore, Maryland',
      branch: 'herring',
      generation: 3,
      status: 'verified',
      tagline: 'Towson automobile dealer whose draft card spells his middle name Boon',
      summary: 'The delayed birth index and signed registration agree on April 6, 1904. His card gives Clinton, North Carolina and Jarman Motors in Baltimore. The 1940 census records a sales manager in used trucks. The obituary describes his 34-year Herring Jeep dealership.',
      tidbits: [
        {
          title: 'From 1924 Watermelon Truck Helper to 34 Years Running "Herring Jeep"',
          text: 'His August 1, 1982 Baltimore Sun obituary (p. 16) recounts that after attending UNC Chapel Hill, Odie came to Baltimore in 1924 as a helper on a watermelon truck, married childhood sweetheart Mary Pride Harris in 1929, and operated Herring Jeep in the 2700 block of Remington Avenue for 34 years until 1980 — famously "doing business on a handshake."',
          confidence: 'verified'
        },
        {
          title: 'Towson Providence Road Neighbor to Guy’s Store & Civic Pillar',
          text: 'His 1942 WWII draft card (spelling his middle name "Boon") lists Clinton, N.C. (Apr. 6, 1904), Jarman Motors Inc. (301 W. 29th St., Baltimore), and Providence Rd. "next to Guy’s Store" with contact Willim Guy — directly corroborated by next-door neighbor William Guy (Proprietor, General Store) on line 46 of his 1940 Baltimore County census! His 1982 obituary also notes his charter membership in the Towson Lions Club, Elks, Masons, and Shriners.',
          confidence: 'verified'
        },
        {
          title: 'Sampson County Delayed Birth Index Shares Page With Wife Mary Pride Harris',
          text: 'Sampson County Delayed Birth Index Book 13 lists both Odie Boone Herring (p. 182, Apr. 6, 1904, parent Adrian Herring) and future wife Mary Pride Harris (p. 178, Oct. 6, 1907, parent Avner Rose Harris) on the same index sheet.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/mary-pride-harris-1907-nc-birth.jpg',
          thumb: 'sources/thumbs/mary-pride-harris-1907-nc-birth.jpg',
          title: 'Mary Pride Harris and Odie Boone Herring — delayed birth index, book 13',
          year: 1907,
          type: 'birth',
          citation: 'North Carolina, Birth Indexes, 1800–2000 — Sampson County (Oct. 6, 1907)',
          notes: 'Two entries on the same index page, citing separate records.'
        },
        {
          file: 'sources/odie-boone-herring-1982-sun-obit.jpg',
          thumb: 'sources/thumbs/odie-boone-herring-1982-sun-obit.jpg',
          title: 'Odie Boone Herring — Aug. 1, 1982 Baltimore Sun Obituary (\'Herring Jeep\')',
          year: 1982,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Aug. 1, 1982, p. 16 (Newspapers.com)',
          notes: 'The birthplace in the article differs from his registration.'
        },
        {
          file: 'sources/odie-herring-1930-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1930-census.jpg',
          title: 'Odie B. & Mary Pride Herring — 1930 U.S. Census (Roseboro, NC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Roseboro, Sampson County, North Carolina (NARA)',
          notes: 'Names and ages of the couple. The schedule supplies no maiden name or exact wedding date.'
        },
        {
          file: 'sources/odie-herring-1940-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1940-census.jpg',
          title: 'Odie B. & Mary P. Herring (Providence Rd., Towson) — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA T627)',
          notes: 'The box number is on the later sheet.'
        },
        {
          file: 'sources/odie-herring-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/odie-herring-1942-wwii-draft.jpg',
          title: 'Odie Boone Herring — 1942 WWII Draft Card (Towson, MD)',
          year: 1942,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 (NARA / Ancestry)',
          notes: 'The contact appears to be a member of the Guy family. The card spells the middle name Boon.'
        },
        {
          file: 'sources/odie-herring-1950-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1950-census.jpg',
          title: 'Herring household — 1950 crew leader’s practice sheet',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA)',
          notes: 'The heading identifies this page as a practice sheet.'
        }
      ],
      chartNotes: 'The 1982 obituary prints South Carolina in conflict with the registration. Only the 1950 practice sheet gives Box 26.',
      nextLookups: [
        'Archive historic Baltimore city directory ads or photographs of Herring Jeep in the 2700 block of Remington Avenue (1946–1980).'
      ],
      sources: [
        { label: 'The Baltimore Sun Obituary — Odie Boone Herring (Aug. 1, 1982, p. 16)', url: 'https://www.newspapers.com/image/225729252/?article=cc9eedcb-c170-41ad-a739-fe6e35107ef4' },
        { label: '1942 WWII Draft Card & 1930–1950 U.S. Censuses (Roseboro, NC & Towson, MD)', url: 'https://www.ancestry.com/' },
        { label: 'UNC Chapel Hill — Yackety Yack Yearbook (1921, DigitalNC)', url: 'https://www.digitalnc.org/' },
        { label: 'Berkeley Township, NJ Tax Roll ("HERRING, ODIE B ET AL C/O M. BRYANT")', url: 'https://www.njactb.org/' }
      ]
    },

    {
      id: 'mary-pride-harris-herring',
      name: 'Mary Pride (Harris) Herring',
      maidenName: 'Harris',
      dates: 'Oct. 6, 1907 – Mar. 28, 1971',
      birthYear: 1907,
      deathYear: 1971,
      birthPlace: 'Sampson County, North Carolina',
      deathPlace: 'Baltimore County, Maryland',
      branch: 'herring',
      generation: 3,
      status: 'verified',
      tagline: 'Mary Pride Harris in the Sampson County delayed birth index',
      summary: 'The Sampson County delayed index lists Mary Pride Harris, October 6, 1907, with Avner Rose Harris. In 1930 she lived with Odie in Roseboro.',
      tidbits: [
        {
          title: 'Sampson County Delayed Birth Index & Roseboro-to-Towson Censuses',
          text: 'Book 13, page 178 of the Sampson County Delayed Birth Index confirms her October 6, 1907 birth and parent Avner Rose Harris (on the same sheet as husband Odie Boone Herring, p. 182). The 1930 Roseboro census and 1940–1950 Towson Providence Road schedules trace her household with Odie and children Abbie, Mary, Adrian, and Barbara.',
          confidence: 'verified'
        },
        {
          title: '1929 Marriage & 1971 Passing Noted in Husband’s Obituary',
          text: 'Odie Boone Herring’s August 1, 1982 Baltimore Sun obituary remembers Mary Pride Harris as his childhood sweetheart whom he married in 1929 and notes her passing in 1971.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/mary-pride-herring-1971-sun-obit.jpg',
          thumb: 'sources/thumbs/mary-pride-herring-1971-sun-obit.jpg',
          title: 'Mary P. Herring Death Notice — Mar. 30, 1971 Baltimore Sun',
          year: 1971,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Tuesday, March 30, 1971, p. C10 / p. 34 (Newspapers.com)',
          notes: 'Verifies Mar. 28, 1971 death, husband Odie B. Herring, children Mrs. Abbie Rose (Frostburg), Mrs. Fred M. Bryant 3d (Ruxton), Adrian D. Herring (White Hall), and Mrs. Owen R. Thompson (Tucson, AZ), Providence UMC service, and Dulaney Valley Memorial Gardens interment.'
        },
        {
          file: 'sources/mary-pride-harris-1907-nc-birth.jpg',
          thumb: 'sources/thumbs/mary-pride-harris-1907-nc-birth.jpg',
          title: 'Mary Pride Harris and Odie Boone Herring — delayed birth index, book 13',
          year: 1907,
          type: 'birth',
          citation: 'North Carolina, Birth Indexes, 1800–2000 — Sampson County (Oct. 6, 1907)',
          notes: 'Two entries on the same index page, citing separate records.'
        },
        {
          file: 'sources/odie-herring-1930-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1930-census.jpg',
          title: 'Odie B. & Mary Pride Herring — 1930 U.S. Census (Roseboro, NC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Roseboro, Sampson County, North Carolina (NARA)',
          notes: 'Names and ages of the couple. The schedule supplies no maiden name or exact wedding date.'
        },
        {
          file: 'sources/odie-herring-1940-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1940-census.jpg',
          title: 'Odie B. & Mary P. Herring (Providence Rd., Towson) — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA T627)',
          notes: 'The box number is on the later sheet.'
        },
        {
          file: 'sources/odie-herring-1950-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1950-census.jpg',
          title: 'Herring household — 1950 crew leader’s practice sheet',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA)',
          notes: 'The heading identifies this page as a practice sheet.'
        }
      ],
      chartNotes: 'The township field in the delayed index is blank. Obtain the actual delayed return for supporting evidence.',
      nextLookups: [
        'Trace father Avner Rose Harris and mother’s maiden name in 1900–1920 Sampson County, NC censuses.'
      ],
      sources: [
        { label: 'The Baltimore Sun — Mary P. Herring Death Notice (Mar. 30, 1971, p. C10)', url: 'https://www.newspapers.com/image/377249561/' },
        { label: 'North Carolina Birth Indexes — Sampson County (Oct. 6, 1907, Avner Rose Harris)', url: 'https://www.ancestry.com/' },
        { label: '1930, 1940 & 1950 U.S. Federal Censuses (Roseboro, NC & Towson, MD)', url: 'https://www.ancestry.com/' },
        { label: 'Find a Grave — Dulaney Valley Memorial Gardens, Timonium, MD', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'janie-herring-fisher',
      name: 'Janie Carolyn (Herring) Fisher',
      maidenName: 'Herring',
      dates: 'July 3, 1902 – Apr. 13, 1999',
      birthYear: 1902,
      deathYear: 1999,
      birthPlace: 'Roseboro, NC',
      deathPlace: 'Clinton, North Carolina',
      branch: 'herring',
      generation: 3,
      status: 'verified',
      tagline: 'Sister of Odie Boone Herring who lived to age 96, extending the five-generation Herring longevity streak',
      summary:
        'Elder sister of Odie Boone Herring and Isoline Herring Griffin, born July 3, 1902 in Roseboro, Sampson County, North Carolina to Adrian and Rosa Myrtle Herring. Married Bryon Lenon Fisher, worked in real estate and farming in Roseboro, and died April 13, 1999 at Sampson Regional Medical Center in Clinton at age 96 (buried Roseboro Cemetery).',
      tidbits: [
        {
          title: 'Lived to Age 96 in the Herring Longevity Dynasty',
          text: 'Her April 14, 1999 Fayetteville Observer-Times obituary confirms her death at age 96 on April 13, 1999, Roseboro UMC membership, real-estate and farming career, daughter Iris F. Goodwin, son Lenon H. Fisher, surviving sister Isoline H. Griffin, five grandchildren, six great-grandchildren, and Roseboro Cemetery burial.',
          confidence: 'verified'
        },
        {
          title: 'Married Bryon Lenon Fisher',
          text: 'Remained rooted in Roseboro, North Carolina at 313 E. Roseboro St. while brother Odie relocated north to Towson, Maryland.',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Death date, age 96, residence (313 E. Roseboro St.), surviving children, sister Isoline H. Griffin, and Roseboro Cemetery burial verified by her Apr. 14, 1999 Fayetteville Observer-Times obituary.',
      nextLookups: [
        'Obtain Sampson County birth return for July 3, 1902 if desired.'
      ],
      documents: [
        {
          file: 'sources/janie-herring-fisher-1999-fayetteville-obit.jpg',
          thumb: 'sources/thumbs/janie-herring-fisher-1999-fayetteville-obit.jpg',
          title: 'Mrs. Janie H. Fisher Obituary — Apr. 14, 1999 Fayetteville Observer-Times',
          year: 1999,
          type: 'newspaper',
          citation: 'The Fayetteville Observer-Times (NC), Wednesday, April 14, 1999, p. 4B / p. 18 (Newspapers.com)',
          notes: 'Verifies Apr. 13, 1999 death at age 96 in Clinton, Roseboro UMC, daughter Iris F. Goodwin, son Lenon H. Fisher, sister Isoline H. Griffin, and Roseboro Cemetery burial.'
        },
        {
          file: 'sources/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          title: 'Rosa Myrtle Herring — 1966 NC Certificate of Death',
          year: 1966,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Dec. 11, 1966)',
          notes: 'Filed under Myrtle H. Herring. The informant was Mrs. Janie Fisher. Her relationship is not specified here.'
        }
      ],
      sources: [
        { label: 'The Fayetteville Observer-Times — Mrs. Janie H. Fisher Obituary (Apr. 14, 1999, p. 4B)', url: 'https://www.newspapers.com/image/1390462086/' },
        { label: 'Find a Grave / North Carolina Vital Records (Janie Carolyn Herring Fisher)', url: 'https://www.findagrave.com/' },
        { label: 'FamilySearch — Sampson County, NC Records', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'isoline-herring-griffin',
      name: 'Adrian Isoline (Herring) Griffin',
      maidenName: 'Herring',
      dates: '1906 – Mar. 6, 2011',
      birthYear: 1906,
      deathYear: 2011,
      birthPlace: 'Roseboro, Sampson County, NC',
      deathPlace: 'Clinton, NC',
      branch: 'herring',
      generation: 3,
      status: 'verified',
      tagline: 'Centenarian sister of Odie Boone Herring (age 104, d. Mar. 6, 2011)',
      summary: 'Youngest daughter of Adrian and Rosa Myrtle Herring of Roseboro, North Carolina, named in mother Myrtle’s 1966 obituary, brother Odie’s 1982 Baltimore Sun obituary, and sister Janie’s 1999 obituary. Died March 6, 2011 in Clinton, North Carolina at age 104; buried at Clinton Cemetery.',
      tidbits: [
        {
          title: 'Centenarian Verified Across Four Family Obituaries (1966–2011)',
          text: 'Named as surviving daughter/sister across Myrtle H. Herring’s 1966 obituary, Odie Boone Herring’s 1982 Baltimore Sun obituary, and Janie H. Fisher’s 1999 obituary; her own March 7, 2011 Fayetteville Observer obituary confirms her death at age 104 on March 6, 2011 (2550 Roseboro Highway, Clinton), surviving son Jack, four grandchildren, and four great-grandchildren.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/isoline-herring-griffin-2011-fayetteville-obit.jpg',
          thumb: 'sources/thumbs/isoline-herring-griffin-2011-fayetteville-obit.jpg',
          title: 'Mrs. Adrian Isoline Herring Griffin (Age 104) Obituary — Mar. 7, 2011 Fayetteville Observer',
          year: 2011,
          type: 'newspaper',
          citation: 'The Fayetteville Observer (NC), Monday, March 7, 2011, p. 5B / p. 13 (Newspapers.com)',
          notes: 'Verifies Mar. 6, 2011 death at age 104 in Clinton, NC (2550 Roseboro Highway), surviving son Jack, four grandchildren, four great-grandchildren, and Clinton Cemetery burial.'
        }
      ],
      chartNotes: 'Verified by Mar. 7, 2011 Fayetteville Observer obituary (age 104) and corroborated as daughter/sister across 1966, 1982, and 1999 family obituaries.',
      nextLookups: [
        'Obtain Sampson County birth return for exact 1906 birthday.'
      ],
      sources: [
        { label: 'The Fayetteville Observer — Adrian H. Griffin Obituary (Mar. 7, 2011, p. 5B)', url: 'https://www.newspapers.com/image/1393692826/' },
        { label: 'The Fayetteville Observer — Myrtle H. Herring Obituary (Dec. 12, 1966, p. 10B)', url: 'https://www.newspapers.com/image/1390829570/' },
        { label: 'Find a Grave — Sampson County, NC (Adrian Isoline Herring Griffin)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'rufus-geddie-herring',
      name: 'Lt. Cmdr. Rufus Geddie Herring, USNR (MOH)',
      dates: 'June 11, 1921 – Jan. 31, 1996',
      birthYear: 1921,
      deathYear: 1996,
      birthPlace: 'Roseboro, NC',
      deathPlace: 'Roseboro, North Carolina',
      branch: 'herring',
      generation: 3,
      status: 'verified',
      tagline: 'North Carolina’s only WWII Naval Medal of Honor recipient (LCI(G) 449 at Iwo Jima)',
      summary:
        'Born June 11, 1921 in Roseboro, North Carolina, son of Troy I. Herring and Susan Geddie Herring (Davidson College B.S. ’42). Awarded the Congressional Medal of Honor by President Truman in 1945 for commanding rocket gunboat LCI(G) 449 off Iwo Jima on Feb. 17, 1945 despite critical wounds; died January 31, 1996 at age 74 in Roseboro. Collateral Sampson County kinship to Odie Boone Herring rests on resolving Troy I. Herring’s father ("R-T. Herring" vs. Rufus King Herring Sr.).',
      tidbits: [
        {
          title: 'Medal of Honor Action Off Iwo Jima Aboard LCI(G) 449 (1945 Press & 1996 Obituary)',
          text: 'Documented across both the September 6, 1945 Fayetteville Observer front page and Raleigh News & Observer (p. 12), plus his Feb. 1, 1996 News & Observer portrait obituary: North Carolina’s only Naval Medal of Honor recipient (one of 35 Navy WWII recipients and the only officer at Iwo Jima), who propped himself against empty shell cases at the helm of LCI(G) 449 while critically wounded to keep firing.',
          confidence: 'verified'
        },
        {
          title: 'Proposed Sampson County Collateral Kinship & 1931 R. K. Herring Link',
          text: 'Brother R. K. Herring’s March 1931 obituary proves Troy I. Herring had a brother Rufus King Herring, supporting (though not yet formally proving via civil/estate record) father Rufus King Herring Sr. against the typed "R-T. Herring" on Troy’s 1935 death certificate.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/rufus-herring-1945-moh-portrait.jpg',
          thumb: 'sources/thumbs/rufus-herring-1945-moh-portrait.jpg',
          title: 'Lt. Rufus G. Herring Receives Medal of Honor (Portrait) — Sept. 6, 1945 News & Observer',
          year: 1945,
          type: 'newspaper',
          citation: 'The News & Observer (Raleigh, NC), Sept. 6, 1945, p. 12 (Newspapers.com)',
          notes: 'The caption names the lieutenant and his vessel. It supplies no genealogical connection.'
        },
        {
          file: 'sources/rufus-herring-1945-fayetteville-moh.jpg',
          thumb: 'sources/thumbs/rufus-herring-1945-fayetteville-moh.jpg',
          title: 'Navy Awards Rufus Herring Medal Of Honor (Front Page) — Sept. 6, 1945 Fayetteville Observer',
          year: 1945,
          type: 'newspaper',
          citation: 'The Fayetteville Observer (NC), Thursday, September 6, 1945, p. 1 (Newspapers.com)',
          notes: 'Front-page dispatch recounting Lt. (jg) Rufus G. Herring’s Feb. 17, 1945 pre-invasion Iwo Jima action aboard LCI(G) 449 and Presidential Unit Citation to LCI(G) Group 8.'
        },
        {
          file: 'sources/rufus-herring-1996-newsobserver-obit.jpg',
          thumb: 'sources/thumbs/rufus-herring-1996-newsobserver-obit.jpg',
          title: 'R. Geddie Herring Portrait Obituary — Feb. 1, 1996 News & Observer',
          year: 1996,
          type: 'newspaper',
          citation: 'The News and Observer (Raleigh, NC), Thursday, February 1, 1996, p. 6B / p. 20 (Newspapers.com)',
          notes: 'Full portrait obituary confirming June 11, 1921 birth, Jan. 31, 1996 death (age 74), parents Troy I. & Susan Geddie Herring, Davidson ’42, Medal of Honor, wife Lt. Virginia Lee Higgs, children, and Order of the Long Leaf Pine.'
        }
      ],
      chartNotes:
        'Identity, parents Troy I. & Susan Geddie Herring, and Medal of Honor career verified by 1945 and 1996 NC press scans; exact cousin degree to Odie Boone Herring awaits formal proof of Troy I. Herring’s father.',
      nextLookups: [
        'Archive full official Medal of Honor citation and Naval History and Heritage Command photos of USS LCI(G)-449.'
      ],
      sources: [
        { label: 'The Fayetteville Observer — Front-Page Medal of Honor Coverage (Sept. 6, 1945, p. 1)', url: 'https://www.newspapers.com/image/1385726460/' },
        { label: 'The News & Observer — R. Geddie Herring Portrait Obituary (Feb. 1, 1996, p. 6B)', url: 'https://www.newspapers.com/image/656863173/' },
        { label: 'The News & Observer — Lt. Rufus G. Herring Medal of Honor Portrait (Sept. 6, 1945, p. 12)', url: 'https://www.newspapers.com/' },
        { label: 'Congressional Medal of Honor Society — Rufus Geddie Herring Citation', url: 'https://www.cmohs.org/' }
      ]
    },

    // =========================================================================
    // GEN 4 — 2× Great-Grandparents (and Collateral Cousin Troy Isaiah Herring)
    // =========================================================================
    {
      id: 'frederick-morse-bryant-i',
      name: 'Frederick Morse Bryant (I)',
      dates: 'Nov. 17, 1879 – Mar. 28, 1965',
      birthYear: 1879,
      deathYear: 1965,
      birthPlace: 'Marion, SC',
      deathPlace: 'Luthersville, GA',
      branch: 'bryant',
      generation: 4,
      status: 'conflict',
      tagline: 'Farmer and teacher with conflicting birth years in the census and obituary',
      summary: 'Fred Morse is six months old in June 1880. The 1900 schedule gives November 1879 and the draft card November 17, 1879. He farmed in Adrian at registration. The Newnan paper reports death on March 28 at home and names his wife Virginia.',
      tidbits: [
        {
          title: 'Marion & Horry County Years Through 1918 Draft Registration & 1920 Conway Census',
          text: 'Enumerated at age 6/12 in Marion in June 1880 and age 20 (Nov. 1879) in 1900, Fred M. Bryant farmed in Marion (1910) and Adrian/Conway, Horry County (1918 WWI draft card giving Nov. 17, 1879; 1920 census with wife Lilly M. and six young sons including Frederick Jr., Malcolm, and Ralph).',
          confidence: 'verified'
        },
        {
          title: 'Later Georgia Chapter & 1965 Obituaries (Conflicting 1880 Birth Year)',
          text: 'The March 29, 1965 Atlanta Constitution notice and April 1, 1965 Newnan Times-Herald obituary document his retirement as a school teacher in Luthersville, Ga., burial in Luthersville Cemetery, wife Virginia Haynes Bryant, son Glenn Bryant, and Mrs. Eva Stackhouse of Mullins, S.C. — while printing November 17, 1880 (age 84), which conflicts physically with his June 1880 census enumeration.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/ferdinand-bryant-1880-census.jpg',
          thumb: 'sources/thumbs/ferdinand-bryant-1880-census.jpg',
          title: 'Ferdinand D. & Mary Glenn Bryant — 1880 U.S. Census (Marion, SC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Marion County, South Carolina (NARA)',
          notes: 'The infant’s age suggests late 1879. The schedule lists three people together without specifying relationships.'
        },
        {
          file: 'sources/fred-bryant-jr-1990-state-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1990-state-obit.jpg',
          title: 'Frederic M. Bryant Jr. — Oct. 21, 1990 The State Obituary (\'pilot, tested Enola Gay\')',
          year: 1990,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Oct. 21, 1990, p. 4-B (Newspapers.com)',
          notes: 'Obituary of eldest son Frederic M. Bryant Jr. noting Marion, S.C. family ties and Rose Hill Cemetery burial.'
        },
        {
          file: 'sources/fred-bryant-jr-1990-sunnews-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1990-sunnews-obit.jpg',
          title: 'Frederic M. Bryant Jr. — Oct. 21, 1990 Myrtle Beach Sun-News Obituary',
          year: 1990,
          type: 'newspaper',
          citation: 'The Sun-News (Myrtle Beach, SC), Oct. 21, 1990, p. 38 (Newspapers.com)',
          notes: 'Local Grand Strand obituary following his October 20, 1990 passing in Murrells Inlet, SC, confirming Marion burial and aviation career.'
        },
        {
          file: 'sources/fred-bryant-i-1965-ajc-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1965-ajc-obit.jpg',
          title: 'Frederick Morse Bryant (I) — March 29, 1965 Atlanta Constitution Notice',
          year: 1965,
          type: 'newspaper',
          citation: 'The Atlanta Constitution, Mar. 29, 1965, p. 23 (Newspapers.com)',
          notes: 'Graveside service notice. The Newnan paper gives the death date.'
        },
        {
          file: 'sources/fred-bryant-i-1965-newnan-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1965-newnan-obit.jpg',
          title: 'Frederick Morse Bryant (I) — April 1, 1965 Newnan Times-Herald Obituary',
          year: 1965,
          type: 'newspaper',
          citation: 'The Times-Herald (Newnan, GA), Apr. 1, 1965, p. 8 (Newspapers.com)',
          notes: 'The reported year differs from the draft registration. The notice does not specify the order of marriages.'
        },
        {
          file: 'sources/fred-bryant-i-1900-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1900-census.jpg',
          title: 'Frederick Morse Bryant (I) — 1900 U.S. Census (Marion, SC)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'Line 2 gives November 1879 and age 20. No marriage date appears.'
        },
        {
          file: 'sources/fred-bryant-i-1910-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1910-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1910 U.S. Census (Marion, SC)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'The return records marriage duration and four sons.'
        },
        {
          file: 'sources/fred-bryant-i-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1918-wwi-draft.jpg',
          title: 'Fred M. Bryant — 1918 draft registration, Adrian, SC',
          year: 1918,
          type: 'military',
          citation: 'U.S., World War I Draft Registration Cards, 1917–1918 — Horry County, SC (NARA)',
          notes: 'The address is Adrian. Conway is the registration board.'
        },
        {
          file: 'sources/fred-bryant-i-1920-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1920-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1920 U.S. Census (Conway, SC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Conway, Horry County, South Carolina (NARA)',
          notes: 'The schedule names Ralph without a middle name.'
        }
      ],
      chartNotes: 'The obituary gives November 17, 1880 and age 84. A child already enumerated in June 1880 could not have been born that November. Check a South Carolina church register.',
      nextLookups: [
        'Verify 1930s Meriwether County / Luthersville Telephone Co. corporate listings to corroborate his local business role alongside his teaching career.'
      ],
      sources: [
        { label: 'The Atlanta Constitution (Mar. 29, 1965, p. 23) & Newnan Times-Herald (Apr. 1, 1965, p. 8)', url: 'https://www.newspapers.com/' },
        { label: '1900, 1910 & 1920 U.S. Censuses & 1918 WWI Draft Card (Marion & Horry Cos., SC)', url: 'https://www.ancestry.com/' },
        { label: 'Winthrop University Louise Pettus Archives — Accession 546 (Bryant Coal & Hauling Co.)', url: 'https://www.winthrop.edu/dacus/archives/' },
        { label: 'Find a Grave — Frederick Morse Bryant (1879–1965)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'lillie-stokes-mcmillan',
      name: 'Lillie Stokes (McMillan) Bryant',
      maidenName: 'McMillan',
      dates: 'Dec. 31, 1876 – June 27, 1967',
      birthYear: 1876,
      deathYear: 1967,
      birthPlace: 'Marion County, SC',
      deathPlace: 'Marion, South Carolina',
      branch: 'bryant',
      generation: 4,
      status: 'verified',
      tagline: 'Marion mother whose 1967 certificate names Sidney and Adelaide',
      summary: 'Lillie McMillan Bryant’s death return names her husband Fred Bryant Sr., father Major Sidney McMillan and mother Adelaide Sherwood. J. Edward Bryant was the informant.',
      tidbits: [
        {
          title: '1967 SC Death Certificate Proves Parents & Origin of Son Ralph’s Middle Name',
          text: 'Her June 27, 1967 South Carolina death certificate (informant J. Edward Bryant; Rose Hill Cemetery burial) confirms her December 31, 1876 birth and parents Major Sidney McMillan and Adelaide Sherwood — explaining the "Sherwood" middle name carried by KIA son Capt. Ralph Sherwood Bryant.',
          confidence: 'verified'
        },
        {
          title: 'Six Surviving Sons & Cities Listed in June 28, 1967 Florence Morning News Obituary',
          text: 'Her Florence obituary lists surviving sons Fredrick M. Jr. (Baltimore, Md.), Macolm M. (Murrells Inlet), J. Edward (Marion), John S. (Charlotte, N.C.), Richard E. (Marion), and Commander Frank E. Bryant (NAS Alameda, Calif.), plus sister Mrs. Cecil Miles, 14 grandchildren, and 12 great-grandchildren.',
          confidence: 'verified'
        },
        {
          title: '1930 Marion Census Lists Mother Adelaide McMillan (Age 90) Nearby',
          text: 'On the same 1930 Marion census page (line 23) as Lillie’s household (lines 25–29), her widowed mother Adelaide McMillan appears at age 90 in the Miles household (born N.C., parents born N.Y. and N.J.).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/fred-bryant-i-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1918-wwi-draft.jpg',
          title: 'Fred M. Bryant — 1918 draft registration, Adrian, SC',
          year: 1918,
          type: 'military',
          citation: 'U.S., World War I Draft Registration Cards, 1917–1918 — Horry County, SC (NARA)',
          notes: 'The address is Adrian. Conway is the registration board.'
        },
        {
          file: 'sources/fred-bryant-jr-1990-state-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1990-state-obit.jpg',
          title: 'Frederic M. Bryant Jr. — Oct. 21, 1990 The State Obituary (\'pilot, tested Enola Gay\')',
          year: 1990,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Oct. 21, 1990, p. 4-B (Newspapers.com)',
          notes: 'Obituary of eldest son Frederic M. Bryant Jr. confirming family burial plot at Rose Hill Cemetery in Marion, S.C.'
        },
        {
          file: 'sources/fred-bryant-jr-1990-sunnews-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1990-sunnews-obit.jpg',
          title: 'Frederic M. Bryant Jr. — Oct. 21, 1990 Myrtle Beach Sun-News Obituary',
          year: 1990,
          type: 'newspaper',
          citation: 'The Sun-News (Myrtle Beach, SC), Oct. 21, 1990, p. 38 (Newspapers.com)',
          notes: 'Local Grand Strand obituary following his October 20, 1990 passing in Murrells Inlet, SC, confirming Marion burial and aviation career.'
        },
        {
          file: 'sources/lillie-mcmillan-bryant-1967-florence-obit.jpg',
          thumb: 'sources/thumbs/lillie-mcmillan-bryant-1967-florence-obit.jpg',
          title: 'Lillie Stokes (McMillan) Bryant — June 28, 1967 Florence Morning News Obituary',
          year: 1967,
          type: 'newspaper',
          citation: 'Florence Morning News (Florence, SC), June 28, 1967, p. 2 (Newspapers.com)',
          notes: 'The newspaper spells her mother’s name Adeladia. No birth date appears.'
        },
        {
          file: 'sources/lillie-bryant-1967-sc-death-cert.jpg',
          thumb: 'sources/thumbs/lillie-bryant-1967-sc-death-cert.jpg',
          title: 'Lillie Stokes (McMillan) Bryant — 1967 SC Certificate of Death',
          year: 1967,
          type: 'death',
          citation: 'South Carolina, Death Records, 1821–1972 — Marion County (June 27, 1967)',
          notes: 'The certificate gives Major Sidney McMillan and Adelaide Sherwood. No parental birthplaces appear.'
        },
        {
          file: 'sources/lillie-mcmillan-1880-census.jpg',
          thumb: 'sources/thumbs/lillie-mcmillan-1880-census.jpg',
          title: 'L Stokes, daughter, 3 — 1880 continuation page',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Marion County, South Carolina (NARA)',
          notes: 'Possible match. Obtain the preceding sheet before identifying the family.'
        },
        {
          file: 'sources/fred-bryant-i-1910-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1910-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1910 U.S. Census (Marion, SC)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'The return records marriage duration and four sons.'
        },
        {
          file: 'sources/fred-bryant-i-1920-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1920-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1920 U.S. Census (Conway, SC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Conway, Horry County, South Carolina (NARA)',
          notes: 'The schedule names Ralph without a middle name.'
        },
        {
          file: 'sources/lillie-bryant-1930-census.jpg',
          thumb: 'sources/thumbs/lillie-bryant-1930-census.jpg',
          title: 'Lillie Stokes Bryant — 1930 U.S. Census (Marion, SC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'Adelaide appears in a separate household on the same page.'
        }
      ],
      chartNotes: 'The 1880 continuation has L Stokes with no surname. Check the preceding household and a baptism for the full name.',
      nextLookups: [
        'Trace Major Sidney E. McMillan’s Civil War / militia record and Adelaide Sherwood’s North Carolina family in 1850–1870 censuses.'
      ],
      sources: [
        { label: 'Florence Morning News Obituary — Lillie Stokes (McMillan) Bryant (June 28, 1967, p. 2)', url: 'https://www.newspapers.com/' },
        { label: 'South Carolina Certificate of Death — Lillie Stokes Bryant (June 27, 1967)', url: 'https://www.ancestry.com/' },
        { label: '1880, 1910, 1920 & 1930 U.S. Censuses (Marion & Horry Cos., SC)', url: 'https://www.ancestry.com/' },
        { label: 'Find a Grave — Rose Hill Cemetery, Marion, SC (Lillie Stokes McMillan Bryant)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'adrian-herring',
      name: 'Adrian Herring',
      dates: 'June 28, 1876 – Jan. 14, 1907',
      birthYear: 1876,
      deathYear: 1907,
      birthPlace: 'Clinton, Sampson County, NC',
      deathPlace: 'Roseboro, Sampson County, NC',
      branch: 'herring',
      generation: 4,
      status: 'verified',
      tagline: 'Clinton Township son listed in 1880 and groom in 1900',
      summary: 'Adrian, age four, is listed as a son in the household of O. L. Herring with wife Caroline in Clinton Township in 1880. He married Myrtle Herring on September 19, 1900. The delayed index names Adrian as a parent of Odie.',
      tidbits: [
        {
          title: '1880 Clinton Township Household Establishes Separate Herring Branch',
          text: 'The 1880 Clinton Township, Sampson County census (lines 33–41) lists four-year-old Adrian as a son of farmer O. L. Herring (41) and wife Caroline (41), establishing a parallel Sampson County Herring branch distinct from bride Myrtle’s parents.',
          confidence: 'verified'
        },
        {
          title: 'September 19, 1900 Sampson County Marriage & Delayed Birth Index',
          text: 'The Sampson County Marriage Register records Adrian Herring (24) marrying Myrtle Herring (23) on September 19, 1900 at J. B. Herring’s (officiant Rev. A. B. Crumpler; witnesses C. N. Herring, D. C. Williams, W. T. Herring), and Book 13, p. 182 of the Delayed Birth Index names Adrian as parent of Odie Boone Herring.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/mary-pride-harris-1907-nc-birth.jpg',
          thumb: 'sources/thumbs/mary-pride-harris-1907-nc-birth.jpg',
          title: 'Mary Pride Harris and Odie Boone Herring — delayed birth index, book 13',
          year: 1907,
          type: 'birth',
          citation: 'North Carolina, Birth Indexes, 1800–2000 — Sampson County (Oct. 6, 1907)',
          notes: 'Two entries on the same index page, citing separate records.'
        },
        {
          file: 'sources/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          title: 'Rosa Myrtle Herring — 1966 NC Certificate of Death',
          year: 1966,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Dec. 11, 1966)',
          notes: 'Filed under Myrtle H. Herring. The informant was Mrs. Janie Fisher. Her relationship is not specified here.'
        },
        {
          file: 'sources/adrian-herring-1880-census.jpg',
          thumb: 'sources/thumbs/adrian-herring-1880-census.jpg',
          title: 'O. L. Herring, Caroline and Adrian — 1880 Clinton Township',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Clinton, Sampson County, North Carolina (NARA)',
          notes: 'The schedule gives the father’s initials and the mother’s first name. It does not supply her maiden surname.'
        },
        {
          file: 'sources/herring-herring-1900-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-herring-1900-nc-marriage.jpg',
          title: 'Adrian Herring and Myrtle Herring — September 1900 marriage',
          year: 1900,
          type: 'marriage',
          citation: 'North Carolina, Marriage Records, 1741–2011 — Sampson County (Sept. 19, 1900)',
          notes: 'No parents are listed. The place of marriage alone does not identify the bride’s father.'
        }
      ],
      chartNotes: 'The marriage register supplies no parent fields. A maiden surname for Caroline and full names for O. L. require independent evidence.',
      nextLookups: [
        'Trace Owen Lafayette Herring’s earlier Sampson County Herring lineage to determine his exact kinship degree to Pvt. Joseph "Boon" Herring.'
      ],
      sources: [
        { label: '1880 U.S. Census (Clinton, Sampson Co., NC — Owen L. & Caroline Herring)', url: 'https://www.ancestry.com/' },
        { label: 'Sampson County, NC Marriage Register (Sept. 19, 1900)', url: 'https://www.ancestry.com/' },
        { label: 'Find a Grave — Old Hollywood Cemetery, Roseboro, NC (Adrian Herring, 1876–1907)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'rosa-myrtle-herring',
      name: 'Rosa Myrtle Herring',
      maidenName: 'Herring',
      dates: 'Oct. 26, 1876 – Dec. 11, 1966',
      birthYear: 1876,
      deathYear: 1966,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 4,
      status: 'verified',
      tagline: 'Myrtle Herring in the marriage and death registers',
      summary: 'Myrtle Herring married Adrian at J. B. Herring’s in 1900. Her 1966 certificate gives J. Boone Herring and Emily Jane Underwood as her parents and Mrs. Janie Fisher as informant.',
      tidbits: [
        {
          title: '1966 NC Certificate of Death Proves Age-90 Lifespan & Parentage',
          text: 'North Carolina Death Certificate #41749 ("Myrtle H. Herring") documents her October 26, 1876 birth, December 11, 1966 death at age 90 on N.C. Highway 242 in Roseboro, widowhood of Adrian Herring, parents J. Boone Herring and Emily Jane Underwood, informant Mrs. Janie Fisher, and burial at Roseboro Cemetery.',
          confidence: 'verified'
        },
        {
          title: '1900 Marriage at J. B. Herring’s Residence',
          text: 'Married Adrian Herring on September 19, 1900 at J. B. Herring’s in Sampson County before Rev. A. B. Crumpler and witnesses C. N. Herring, D. C. Williams, and W. T. Herring.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/rosa-myrtle-herring-1966-fayetteville-obit.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1966-fayetteville-obit.jpg',
          title: 'Mrs. Myrtle H. Herring Obituary — Dec. 12, 1966 Fayetteville Observer',
          year: 1966,
          type: 'newspaper',
          citation: 'The Fayetteville Observer (NC), Monday, December 12, 1966, p. 10B / p. 26 (Newspapers.com)',
          notes: 'Verifies Dec. 11, 1966 death at age 90, Roseboro Methodist Church funeral & Roseboro Cemetery burial, daughters Janie Fisher & Isolene Griffin, son Oddie Boone Herring (Towson, MD), sisters Anna Matthews & Lossie Fisher, and brother Hannibal Herring.'
        },
        {
          file: 'sources/joseph-boon-herring-1922-nc-death-cert.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1922-nc-death-cert.jpg',
          title: 'Pvt. Joseph "Boon" Herring — 1922 NC Certificate of Death',
          year: 1922,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (July 17, 1922)',
          notes: 'Birth year 1844 and age 78 differ from the age of 18 on the 1861 muster card.'
        },
        {
          file: 'sources/herring-herring-1900-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-herring-1900-nc-marriage.jpg',
          title: 'Adrian Herring and Myrtle Herring — September 1900 marriage',
          year: 1900,
          type: 'marriage',
          citation: 'North Carolina, Marriage Records, 1741–2011 — Sampson County (Sept. 19, 1900)',
          notes: 'No parents are listed. The place of marriage alone does not identify the bride’s father.'
        },
        {
          file: 'sources/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          title: 'Rosa Myrtle Herring — 1966 NC Certificate of Death',
          year: 1966,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Dec. 11, 1966)',
          notes: 'Filed under Myrtle H. Herring. The informant was Mrs. Janie Fisher. Her relationship is not specified here.'
        }
      ],
      chartNotes: 'The marriage register and death certificate both use Myrtle. Verify Rosa in a birth or baptismal record.',
      nextLookups: [
        'Archive any surviving 1966 Sampson Independent obituary listing Towson, MD son Odie Boone Herring.'
      ],
      sources: [
        { label: 'The Fayetteville Observer — Mrs. Myrtle H. Herring Obituary (Dec. 12, 1966, p. 10B)', url: 'https://www.newspapers.com/image/1390829570/' },
        { label: 'North Carolina Certificate of Death — Rosa Myrtle Herring (Dec. 11, 1966)', url: 'https://www.ancestry.com/' },
        { label: 'Sampson County, NC Marriage Register (Sept. 19, 1900)', url: 'https://www.ancestry.com/' },
        { label: 'Find a Grave — Sampson County, NC (Rosa Myrtle Herring, 1876–1966)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'troy-isaiah-herring',
      name: 'Troy Isaiah Herring',
      dates: 'c. 1883 – Oct. 22, 1935',
      birthYear: 1883,
      deathYear: 1935,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Reidsville, North Carolina',
      branch: 'herring',
      generation: 4,
      status: 'conflict',
      tagline: 'Roseboro cotton mill manufacturer & brother of R. K. Herring Jr. (father "R-T." vs. Rufus King Sr. unresolved)',
      summary:
        'Educated at Newton Grove Academy and State College (NC State), Troy I. Herring was a prominent Roseboro banker, lumberman, cotton ginner, and mill owner. Died of coronary thrombosis on October 22, 1935 at Memorial Hospital in Reidsville, age 52. Brother R. K. Herring’s March 1931 obituary links Troy to brother Rufus King Herring and five identical sisters — supporting Rufus King Herring Sr. as father against the typed "R-T. Herring" on Troy’s 1935 death certificate.',
      tidbits: [
        {
          title: '1935 Obituaries & Death Certificate Correct Secondary "1945" Claims',
          text: 'Both the Oct. 23, 1935 Fayetteville Observer (p. 1) and Oct. 24, 1935 Raleigh News & Observer (p. 2) corroborate NC Death Certificate #110: Troy I. Herring, 52, died Oct. 22, 1935 at Memorial Hospital in Reidsville following a heart attack while visiting relatives, leaving widow, sons Troy Marvin & Rufus Geddie Herring, and five sisters (Mrs. J. Henry Highsmith, Vara, Eugenia, Mary Belle Herring of Raleigh, and Mrs. James B. Sloo of Memphis).',
          confidence: 'verified'
        },
        {
          title: 'Breakthrough: Brother R. K. Herring’s 1931 Obituary Points Toward Father Rufus King Herring Sr.',
          text: 'The March 28, 1931 Fayetteville Observer obituary of R. K. Herring (d. San Francisco, CA) names "one brother, Troy I. Herring of Roseboro" and the exact same five sisters — explaining how "R. K. Herring" was likely misread as "R-T. Herring" on Troy’s 1935 death certificate while still awaiting a primary Sampson County census/estate record naming parents.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/troy-isaiah-herring-1935-fayetteville-obit.jpg',
          thumb: 'sources/thumbs/troy-isaiah-herring-1935-fayetteville-obit.jpg',
          title: 'Troy I. Herring Dies Reidsville (Front Page) — Oct. 23, 1935 Fayetteville Observer',
          year: 1935,
          type: 'newspaper',
          citation: 'The Fayetteville Observer (NC), Wednesday, October 23, 1935, p. 1 (Newspapers.com)',
          notes: 'Front-page obituary noting Roseboro Masonic Lodge No. 585, Rotary Club, farming, cotton ginning and other businesses, widow, sons Troy Marvin & Geddie Herring, and five sisters.'
        },
        {
          file: 'sources/troy-isaiah-herring-1935-newsobserver-obit.jpg',
          thumb: 'sources/thumbs/troy-isaiah-herring-1935-newsobserver-obit.jpg',
          title: 'Troy I. Herring Obituary — Oct. 24, 1935 Raleigh News & Observer',
          year: 1935,
          type: 'newspaper',
          citation: 'The News and Observer (Raleigh, NC), Thursday, October 24, 1935, p. 2 (Newspapers.com)',
          notes: 'Records Newton Grove Academy & State College education, banking/lumber career, sons Troy Marvin & Rufus Geddie Herring, five sisters, and active/honorary pallbearers.'
        },
        {
          file: 'sources/rufus-k-herring-1931-fayetteville-obit.jpg',
          thumb: 'sources/thumbs/rufus-k-herring-1931-fayetteville-obit.jpg',
          title: 'Brother R. K. Herring Obituary (Names Troy I. Herring & 5 Sisters) — Mar. 28, 1931 Fayetteville Observer',
          year: 1931,
          type: 'newspaper',
          citation: 'The Fayetteville Observer (NC), Saturday, March 28, 1931, p. 2 (Newspapers.com)',
          notes: 'Genealogical bridge proving Rufus K. Herring (d. Mar. 19, 1931 in San Francisco) was Troy I. Herring’s brother alongside the exact same five sisters — pointing toward father Rufus King Herring Sr.'
        },
        {
          file: 'sources/troy-isaiah-herring-1935-nc-death-cert.jpg',
          thumb: 'sources/thumbs/troy-isaiah-herring-1935-nc-death-cert.jpg',
          title: 'Troy Isaiah Herring — 1935 NC Certificate of Death',
          year: 1935,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Reidsville, Rockingham County (Oct. 22, 1935)',
          notes: 'The age supports an 1883 birth estimate. No birth month or day appears. The father’s initials read R-T., which conflicts with the proposed link to Rufus King Herring.'
        }
      ],
      chartNotes:
        'Brother R. K. Herring’s Mar. 1931 obituary links Troy I. Herring and all five sisters to Rufus K. Herring, strongly suggesting Field 13 "R-T. Herring" on Troy’s 1935 death cert is a misreading of R. K. Herring Sr.; primary 1900 Sampson County census / estate verification remains open.',
      nextLookups: ['Check 1900 Sampson County census (with Mrs. Mary F. Herring) and the estate of Rufus King Herring for named sons Troy and Rufus Jr.'],
      sources: [
        { label: 'The Fayetteville Observer — Troy I. Herring Obituary (Oct. 23, 1935, p. 1)', url: 'https://www.newspapers.com/image/1387887424/' },
        { label: 'The News & Observer — Troy I. Herring Obituary (Oct. 24, 1935, p. 2)', url: 'https://www.newspapers.com/image/651300710/' },
        { label: 'The Fayetteville Observer — Brother R. K. Herring Obituary (Mar. 28, 1931, p. 2)', url: 'https://www.newspapers.com/image/1389252312/' },
        { label: 'North Carolina Certificate of Death — Troy Isaiah Herring (Oct. 22, 1935)', url: 'https://www.ancestry.com/' }
      ]
    },

    // =========================================================================
    // GEN 5 — 3× Great-Grandparents
    // =========================================================================
    {
      id: 'ferdinand-davis-bryant',
      name: 'Ferdinand Davis Bryant, Esq.',
      dates: 'c. 1848–49 – July 17, 1911',
      birthYear: 1849,
      deathYear: 1911,
      birthPlace: 'Marion County, SC',
      deathPlace: 'Mullins, Marion County, SC',
      branch: 'bryant',
      generation: 5,
      status: 'verified',
      tagline: '40-year Marion County, SC attorney (d. July 17, 1911, age 63); father of Fred M. Bryant & Eva Stackhouse',
      summary:
        'Prominent Marion, South Carolina attorney for 40 years (cited in W. W. Sellers’ 1902 History of Marion County as "F. D. Bryant, Esq., of the Marion bar"). His July 18, 1911 Columbia State obituary confirms his death on July 17, 1911 at 6:45 p.m. at his daughter’s home in Mullins, age 63, leaving two children — Mrs. G. B. Stackhouse of Mullins and Fred M. Bryant — with burial in Marion cemetery, locking the 1880 Marion census household directly to the Marion attorney.',
      tidbits: [
        {
          title: 'July 18, 1911 Columbia State Obituary Locks Attorney Career & Children',
          text: 'The July 18, 1911 State ("Deaths in South Carolina — Fred D. Bryant", p. 3) confirms he died July 17, 1911 at 6:45 p.m. at his daughter’s home in Mullins after falling ill at the seashore four weeks earlier, age 63, after 40 years practicing law in South Carolina; names children Mrs. G. B. Stackhouse of Mullins and Fred M. Bryant [printed "of Lenoir, Ga."] with burial in Marion cemetery.',
          confidence: 'verified'
        },
        {
          title: '1880 Marion Household & Sellers’ 1902 History Citation',
          text: 'The June 7, 1880 Marion census (p. 13, lines 28–30) enumerates lawyer Ferd. D. Bryant (31), M. Glennie (19, born N.C., mother born Washington, D.C.), and infant Fred Morse (6/12). W. W. Sellers’ 1902 History of Marion County (p. 198) cites "F. D. Bryant, Esq., of the Marion bar" while qualifying his account of earlier generations.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/marion-county-history-bryants-1902.jpg',
          thumb: 'sources/thumbs/marion-county-history-bryants-1902.jpg',
          title: 'W. W. Sellers — History of Marion County, SC (pp. 198–199, William, Stephen & F. D. Bryant)',
          year: 1902,
          type: 'vital',
          citation: 'W. W. Sellers, A History of Marion County, South Carolina (1902), pp. 198–199 (FamilySearch)',
          notes: 'Secondary account on p. 198. Sellers first gives alternatives for Stephen’s relationship to F. D., later calls him father and expressly qualifies the family account.'
        },
        {
          file: 'sources/ferdinand-bryant-1880-census.jpg',
          thumb: 'sources/thumbs/ferdinand-bryant-1880-census.jpg',
          title: 'Ferdinand D. & Mary Glenn Bryant — 1880 U.S. Census (Marion, SC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Marion County, South Carolina (NARA)',
          notes: 'The infant’s age suggests late 1879. The schedule lists three people together without specifying relationships.'
        },
        {
          file: 'sources/fred-bryant-i-1900-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1900-census.jpg',
          title: 'Frederick Morse Bryant (I) — 1900 U.S. Census (Marion, SC)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'Line 2 gives November 1879 and age 20. No marriage date appears.'
        },
        {
          file: 'sources/ferdinand-davis-bryant-1911-state-obit.jpg',
          thumb: 'sources/thumbs/ferdinand-davis-bryant-1911-state-obit.jpg',
          title: 'Fred D. Bryant (40-Year SC Lawyer) — July 18, 1911 Columbia State Obituary',
          year: 1911,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Tuesday, July 18, 1911, p. 3 (Newspapers.com)',
          notes: 'Confirms July 17, 1911 death in Mullins, SC at age 63 after 40 years of SC law practice, surviving children Mrs. G. B. Stackhouse (Mullins) & Fred M. Bryant [printed "of Lenoir, Ga."], and Marion cemetery burial.'
        }
      ],
      chartNotes:
        'July 18, 1911 State obituary links the 40-year Marion attorney directly to son Fred M. Bryant and daughter Mrs. G. B. Stackhouse; his parentage to Stephen D. Bryant still awaits Marion County estate/probate proof.',
      nextLookups: [
        'Inspect Ferdinand Davis Bryant’s 1911 Marion County estate packet to verify parentage to Stephen D. Bryant.'
      ],
      sources: [
        { label: 'The State (Columbia, SC) — Fred D. Bryant Obituary (July 18, 1911, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/746952662/' },
        { label: 'W. W. Sellers, A History of Marion County, SC (1902, pp. 198–199 — FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-99DX-4ZY' },
        { label: '1880 U.S. Federal Census (Marion County, SC)', url: 'https://www.ancestry.com/' },
        { label: 'Chronicling America — Horry Herald (Marion Bar & Masonic Mentions)', url: 'https://chroniclingamerica.loc.gov/' },
        { label: 'Find a Grave — Old Town Cemetery, Marion, SC (Ferdinand Davis Bryant)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'mary-glenn-morse',
      name: 'Mary Glenn (Morse) Bryant Foxworth',
      maidenName: 'Morse',
      nicknames: ['Glendora Moss'],
      dates: 'Apr. 17, 1861 – Feb. 5, 1948',
      birthYear: 1861,
      deathYear: 1948,
      birthPlace: 'North Carolina (town uncertain)',
      deathPlace: 'Clio, Marlboro County, SC',
      branch: 'bryant',
      generation: 5,
      status: 'verified',
      tagline: 'Mother of Fred M. Bryant & Eva Stackhouse; remarried W. S. Foxworth (proved by 1948 State obit)',
      summary:
        'Wife of Marion attorney Ferdinand Davis Bryant and later widow of William S. Foxworth. Her February 6, 1948 Columbia State obituary ("Mrs. W. S. Foxworth", age 86, of Mullins) proves the Bryant–Foxworth identity conclusively by naming her surviving son Fred Bryant of Luthersville, Ga., daughter Mrs. Eva B. Stackhouse of Mullins, and grandson J. Edward Bryant (from whose home her funeral was held), corroborating South Carolina Death Certificate 02032 (Apr. 17, 1861 – Feb. 5, 1948).',
      tidbits: [
        {
          title: 'Feb. 6, 1948 State Obituary Proves Bryant–Foxworth Identity',
          text: 'The Feb. 6, 1948 Columbia State ("Mrs. W. S. Foxworth", p. 2) reports services for Mrs. W. S. Foxworth, 86, of Mullins from grandson J. Edward Bryant’s home, naming surviving son Fred Bryant of Luthersville [printed Lutherville], Ga., daughter Mrs. Eva B. Stackhouse of Mullins, three stepdaughters (Mrs. Will Martin, Mrs. J. M. Thompson, Mrs. Virginia Winters), stepson Howard Foxworth, 11 grandchildren, and 19 great-grandchildren.',
          confidence: 'verified'
        },
        {
          title: '1948 SC Death Certificate ("Mrs. Mary Glenn Foxworth") & 1880 Marion Census',
          text: 'South Carolina State File 02032 (Clio, Marlboro Co., Feb. 5, 1948) records Mrs. Mary Glenn Foxworth, widow of William S. Foxworth, age 86y 9m 18d (b. Apr. 17, 1861, N.C.), with faint parental surnames reading Thomas Mor[se?] and Mary [Zimmerman?]. On the 1880 Marion census (p. 13, line 29), M. Glennie (19) lists her mother’s birthplace as Washington, D.C.',
          confidence: 'verified'
        },
        {
          title: '1870 Horry County Candidate ("Glendora Moss, 8")',
          text: 'The 1870 Bayboro Township, Horry County census lists North Carolina-born siblings Charles (12), Henry (10), and Glendora Moss (8) in William and Mary E. Privett’s household; a marriage or estate record is needed to prove whether Glendora Moss is Mary Glenn Morse.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/mary-morse-1870-census.jpg',
          thumb: 'sources/thumbs/mary-morse-1870-census.jpg',
          title: 'Glendora Moss, 8 — possible match, Horry County 1870',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Horry County, South Carolina (NARA)',
          notes: 'The connection to Mary Glenn Morse is unproved.'
        },
        {
          file: 'sources/ferdinand-bryant-1880-census.jpg',
          thumb: 'sources/thumbs/ferdinand-bryant-1880-census.jpg',
          title: 'Ferdinand D. & Mary Glenn Bryant — 1880 U.S. Census (Marion, SC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Marion County, South Carolina (NARA)',
          notes: 'The infant’s age suggests late 1879. The schedule lists three people together without specifying relationships.'
        },
        {
          file: 'sources/mary-morse-bryant-1948-sc-death-cert.jpg',
          thumb: 'sources/thumbs/mary-morse-bryant-1948-sc-death-cert.jpg',
          title: 'Mary Glenn (Morse) Bryant Foxworth — 1948 SC Certificate of Death',
          year: 1948,
          type: 'death',
          citation: 'South Carolina, Death Records, 1821–1972 — Clio, Marlboro County (Feb. 5, 1948)',
          notes: 'Certificate in the name Mary Glenn Foxworth. The birthplace and parents’ surnames are difficult to read.'
        },
        {
          file: 'sources/mary-glenn-morse-1948-state-obit.jpg',
          thumb: 'sources/thumbs/mary-glenn-morse-1948-state-obit.jpg',
          title: 'Mrs. W. S. Foxworth (Names Son Fred Bryant & Eva Stackhouse) — Feb. 6, 1948 Columbia State',
          year: 1948,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Friday, February 6, 1948, p. 2 (Newspapers.com)',
          notes: 'Proves Mrs. W. S. Foxworth (86, Mullins) was mother of Fred Bryant of Luthersville, Ga. and Mrs. Eva B. Stackhouse of Mullins, with funeral from grandson J. Edward Bryant’s home.'
        }
      ],
      chartNotes:
        'Feb. 6, 1948 State obituary proves Mary Glenn Foxworth was the mother of Fred M. Bryant and Eva B. Stackhouse; the 1870 Glendora Moss match and Morse–Zimmerman parentage remain provisional.',
      nextLookups: [
        'Trace parents Thomas Morse and Mary Zimmerman in 1850–1860 Franklin County, NC records.'
      ],
      sources: [
        { label: 'The State (Columbia, SC) — Mrs. W. S. Foxworth Obituary (Feb. 6, 1948, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/748888802/' },
        { label: 'South Carolina Certificate of Death — Mary Glenn Foxworth (Feb. 5, 1948)', url: 'https://www.ancestry.com/' },
        { label: '1870 (Horry Co.) & 1880 (Marion Co.) U.S. Federal Censuses', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'sidney-e-mcmillan',
      name: 'Major Sidney E. McMillan',
      dates: 'c. 1833 – Oct. 15, 1902',
      birthYear: 1833,
      deathYear: 1902,
      birthPlace: 'Tabernacle, Marion County, SC',
      deathPlace: 'Tabernacle, Marion County, SC',
      branch: 'bryant',
      generation: 5,
      status: 'verified',
      tagline: 'Major, 10th SC Regt. ("Bloody Tenth"), Marion & Tabernacle Postmaster & editor of the Marion Crescent',
      summary:
        'Born circa 1833 at Tabernacle, nine miles below Marion, South Carolina ("nearing the allotted three score and ten" at his sudden death from heart disease on the night of October 15, 1902). Served as pre-war postmaster at Marion, helped organize a company in the famed 10th South Carolina Regiment ("Bloody Tenth") and rose to Major before ill health forced his resignation to resume Confederate postmaster duties at Marion; later edited the "Marion Crescent" and served as Tabernacle postmaster. Married (1) Cary Richardson (fathering Marion physician Dr. John C. McMillan) and (2) Adelaide Sherwood of Wilmington, N.C., parents of Lillie Stokes (McMillan) Bryant.',
      tidbits: [
        {
          title: 'Oct. 17, 1902 Columbia State Obituary: "Bloody Tenth" Major, Postmaster & Editor',
          text: 'His detailed Oct. 17, 1902 Columbia State obituary (p. 2) documents his Oct. 15, 1902 death at Tabernacle, birth in Marion County (~1833), election as Major of a battalion in the 10th SC Regiment ("Bloody Tenth"), long postal tenure (pre-war and Confederate postmaster at Marion; late-life postmaster at Tabernacle), postwar editorship of the "Marion Crescent," and marriages to Cary Richardson (son Dr. John C. McMillan) and Adelaide Sherwood of Wilmington.',
          confidence: 'verified'
        },
        {
          title: 'Named Father on Daughter Lillie’s 1967 SC Death Certificate & Obituary',
          text: 'Both Lillie McMillan Bryant’s June 27, 1967 South Carolina death certificate and her June 28, 1967 Florence Morning News obituary identify her father as Major Sidney McMillan of Marion County.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/sidney-e-mcmillan-1902-state-obit.jpg',
          thumb: 'sources/thumbs/sidney-e-mcmillan-1902-state-obit.jpg',
          title: 'Major Sidney E. McMillan Obituary ("Bloody Tenth", Editor, Postmaster) — Oct. 17, 1902 Columbia State',
          year: 1902,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Friday, October 17, 1902, p. 2 (Newspapers.com)',
          notes: 'Full biographical obituary confirming Oct. 15, 1902 death at Tabernacle (~age 70), Major in 10th SC Regt. ("Bloody Tenth"), Marion/Tabernacle postmaster, editor of Marion Crescent, and marriages to Cary Richardson & Adelaide Sherwood.'
        },
        {
          file: 'sources/lillie-bryant-1967-sc-death-cert.jpg',
          thumb: 'sources/thumbs/lillie-bryant-1967-sc-death-cert.jpg',
          title: 'Lillie Stokes (McMillan) Bryant — 1967 SC Certificate of Death',
          year: 1967,
          type: 'death',
          citation: 'South Carolina, Death Records, 1821–1972 — Marion County (June 27, 1967)',
          notes: 'The certificate gives Major Sidney McMillan and Adelaide Sherwood. No parental birthplaces appear.'
        }
      ],
      chartNotes: 'Oct. 17, 1902 State obituary verifies exact death date (Oct. 15, 1902), Tabernacle origin, 10th SC "Bloody Tenth" Major rank, Marion Crescent editorship, and marriage to Adelaide Sherwood; obtain CMSR and 1880 Rowell Twp. page 4 for exact birthdate.',
      nextLookups: [
        'Pull Major Sidney E. McMillan’s 10th SC Regiment CMSR file and Marion County estate packet to verify exact birthdate and parents.'
      ],
      sources: [
        { label: 'The State (Columbia, SC) — Major Sidney E. McMillan Obituary (Oct. 17, 1902, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/746565297/' },
        { label: '1880 U.S. Census (Marion County, SC) & 1967 SC Death Certificate of Lillie Bryant', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'adelaide-sherwood-mcmillan',
      name: 'Adelaide "Addie" (Sherwood) McMillan',
      maidenName: 'Sherwood',
      nicknames: ['Addie'],
      dates: 'Oct. 31, 1839 – Aug. 18, 1933',
      birthYear: 1839,
      deathYear: 1933,
      birthPlace: 'Wilmington, New Hanover County, NC',
      deathPlace: 'Marion, South Carolina',
      branch: 'bryant',
      generation: 5,
      status: 'verified',
      tagline: 'Born Oct. 31, 1839 in Wilmington, NC; married Maj. McMillan Dec. 6, 1859 & died at 93 as Marion’s oldest citizen',
      summary:
        'Born October 31, 1839 in Wilmington, North Carolina (parents born N.Y. and N.J. per 1930 Marion census). Married Major Sidney E. McMillan on December 6, 1859 and made Marion, South Carolina her home for nearly 74 years. Died August 18, 1933 in her 94th year at daughter Mrs. Cecil Miles’s home as "the oldest citizen of Marion," with services by Rev. Peter Stokes, D.D., and burial beside her husband in the Methodist church cemetery; her August 19, 1933 Columbia State obituary explicitly confirms surviving daughter Mrs. Fred Bryant.',
      tidbits: [
        {
          title: 'Aug. 19, 1933 State Obituary Locks Exact DOB, Marriage Date, DOD & Daughter Mrs. Fred Bryant',
          text: 'The Aug. 19, 1933 Columbia State ("Mrs. S. A. [sic] McMillan", p. 7) establishes her exact birth date and place (Wilmington, N.C., Oct. 31, 1839), marriage date (Dec. 6, 1859), death date (Aug. 18, 1933 at Mrs. Cecil Miles’s home), burial beside her husband in the Methodist church cemetery (officiated by Rev. Peter Stokes, D.D.), and survivors: daughters Mrs. W. M. Monroe, Mrs. Fred Bryant & Mrs. Cecil Miles (Marion), Mrs. W. H. Waller (Ninety-Six), Mrs. J. D. Humphreys (Bishopville), son F. M. McMillan (Myrtle Beach), 28 grandchildren, and 19 great-grandchildren.',
          confidence: 'verified'
        },
        {
          title: 'Named on Lillie’s 1967 Certificate & Enumerated at Age 90 in 1930 Marion Census',
          text: 'Daughter Lillie’s 1967 death certificate gives Adelaide Sherwood as her mother (matching the middle name of grandson Capt. Ralph Sherwood Bryant). Line 23 of Lillie’s 1930 Marion census page lists widowed mother-in-law Adelaide McMillan, age 90, in the Miles household (born N.C.; father born N.Y., mother born N.J.).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/adelaide-sherwood-mcmillan-1933-state-obit.jpg',
          thumb: 'sources/thumbs/adelaide-sherwood-mcmillan-1933-state-obit.jpg',
          title: 'Mrs. Adelaide Sherwood McMillan ("Oldest Citizen of Marion") — Aug. 19, 1933 Columbia State',
          year: 1933,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), Saturday, August 19, 1933, p. 7 (Newspapers.com)',
          notes: 'Locks Oct. 31, 1839 Wilmington, NC birth, Dec. 6, 1859 marriage, Aug. 18, 1933 death at age 93 (94th year), Methodist cemetery burial, and surviving daughter Mrs. Fred Bryant (prints husband’s middle initial as "A." rather than "E.").'
        },
        {
          file: 'sources/lillie-bryant-1930-census.jpg',
          thumb: 'sources/thumbs/lillie-bryant-1930-census.jpg',
          title: 'Lillie Stokes Bryant — 1930 U.S. Census (Marion, SC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'Adelaide appears in a separate household (Mrs. Cecil Miles) on the same page.'
        },
        {
          file: 'sources/lillie-bryant-1967-sc-death-cert.jpg',
          thumb: 'sources/thumbs/lillie-bryant-1967-sc-death-cert.jpg',
          title: 'Lillie Stokes (McMillan) Bryant — 1967 SC Certificate of Death',
          year: 1967,
          type: 'death',
          citation: 'South Carolina, Death Records, 1821–1972 — Marion County (June 27, 1967)',
          notes: 'The certificate gives Major Sidney McMillan and Adelaide Sherwood. No parental birthplaces appear.'
        }
      ],
      chartNotes: 'Aug. 19, 1933 State obituary locks exact vital dates (Oct. 31, 1839 – Aug. 18, 1933), Wilmington birthplace, Dec. 6, 1859 marriage, and daughter Mrs. Fred Bryant; trace her NY/NJ-born Sherwood parents in 1850 Wilmington census.',
      nextLookups: [
        'Trace Adelaide Sherwood’s NY/NJ-born parents in the 1850 Wilmington, New Hanover County, NC federal census.'
      ],
      sources: [
        { label: 'The State (Columbia, SC) — Mrs. Adelaide Sherwood McMillan Obituary (Aug. 19, 1933, p. 7 via Newspapers.com)', url: 'https://www.newspapers.com/image/748646798/' },
        { label: '1880 & 1930 U.S. Censuses (Marion County, SC) & 1967 SC Death Certificate of Lillie Bryant', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'owen-lafayette-herring',
      name: 'Owen Lafayette Herring',
      dates: 'm. Oct. 5, 1865 – fl. 1880',
      birthPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Adult in Adrian Herring’s 1880 household',
      summary: 'The 1880 schedule names O. L. Herring, his wife Caroline and a son Adrian aged four. Both adults were recorded as 41 and born in North Carolina.',
      tidbits: [
        {
          title: '1880 Clinton Township Household Anchors Adrian’s Parallel Herring Line',
          text: 'The 1880 Clinton Township, Sampson County census (lines 33–41) records farmer O. L. Herring (41, born N.C.) with wife Caroline (41) and four-year-old son Adrian — separating Adrian’s paternal branch from Joseph Boon Herring’s household (expanded given names await a marriage return).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/adrian-herring-1880-census.jpg',
          thumb: 'sources/thumbs/adrian-herring-1880-census.jpg',
          title: 'O. L. Herring, Caroline and Adrian — 1880 Clinton Township',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Clinton, Sampson County, North Carolina (NARA)',
          notes: 'The schedule gives the father’s initials and the mother’s first name. It does not supply her maiden surname.'
        }
      ],
      chartNotes: 'The expanded names and Caroline’s maiden surname require a marriage return or other independent record.',
      nextLookups: [
        'Trace Owen Lafayette Herring’s exact birth/death dates and earlier Sampson County Herring ancestry in 1850–1870 censuses.'
      ],
      sources: [
        { label: '1880 U.S. Federal Census (Clinton, Sampson County, NC)', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'sarah-caroline-boykin',
      name: 'Sarah Caroline (Boykin) Herring',
      maidenName: 'Boykin',
      nicknames: ['Caroline'],
      dates: 'm. Oct. 5, 1865 – fl. 1880',
      birthPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Adult in Adrian Herring’s 1880 household',
      summary: 'The 1880 schedule names O. L. Herring, his wife Caroline and a son Adrian aged four. Both adults were recorded as 41 and born in North Carolina.',
      tidbits: [
        {
          title: '1880 Clinton Township Enumeration With O. L. & Adrian Herring',
          text: 'Recorded as Caroline (41, born N.C.) alongside husband O. L. Herring and son Adrian (4) in the 1880 Clinton Township census; her maiden surname Boykin and 1865 marriage date await an original Sampson County marriage return.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/adrian-herring-1880-census.jpg',
          thumb: 'sources/thumbs/adrian-herring-1880-census.jpg',
          title: 'O. L. Herring, Caroline and Adrian — 1880 Clinton Township',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Clinton, Sampson County, North Carolina (NARA)',
          notes: 'The schedule gives the father’s initials and the mother’s first name. It does not supply her maiden surname.'
        }
      ],
      chartNotes: 'The expanded names and Caroline’s maiden surname require a marriage return or other independent record.',
      nextLookups: [
        'Trace Sarah Caroline Boykin’s Sampson County Boykin parents and death record.'
      ],
      sources: [
        { label: '1880 U.S. Federal Census (Clinton, Sampson County, NC)', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'joseph-boon-herring',
      name: 'Pvt. Joseph "Boon" Herring',
      nicknames: ['Boon', 'J. B. Hering'],
      dates: 'Mar. 30, 1844? – July 17, 1922',
      birthYear: 1844,
      deathYear: 1922,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Roseboro, Sampson County, North Carolina',
      branch: 'herring',
      generation: 5,
      status: 'conflict',
      tagline: 'Holmes Riflemen farmer listed at Gettysburg and released at Elmira in 1865',
      summary:
        'The death certificate for Joseph Boon Herring names Joseph Herring and Elizabeth McPhail as his parents, Emily Jane Herring as his wife and Mrs. Myrtle Herring as informant. It gives a March 30, 1844 birth and a July 17, 1922 death. Joseph B. Herring enrolled May 9, 1861 in Clinton and mustered June 18 at Fort Johnson. The roll dated June 26 gives a height of 5 feet 10 inches. The later Elmira card records 6 feet 1½ inches.',
      tidbits: [
        {
          title: 'Three Saved CMSR Cards: Holmes Riflemen (1861), Gettysburg Heel Wound (1863) & Elmira Oath (1865)',
          text: 'His saved NARA service cards record enrollment May 9, 1861 at Clinton (mustered June 18 at Fort Johnson, Co. F, 20th N.C. Inf., age 18, 5 ft. 10 in., oath copied as "J. B. Hering"), a Gettysburg hospital register entry for "Boone Herring" with "G. S. Heel" (sent to Gen. Hosp. July 18), and an Elmira, N.Y. Oath of Allegiance release on June 23, 1865 (signed by mark, Warsaw residence, florid complexion, dark hair, hazel eyes, 6 ft. 1½ in.). Remaining CMSR cards are needed to confirm intermediate battles and prison transfers.',
          confidence: 'verified'
        },
        {
          title: '1922 NC Death Certificate & Birth-Year Conflict',
          text: 'Sampson County Death Register No. 8 confirms death on July 17, 1922 in Roseboro (burial at McGee Church Cemetery), wife Emily Jane Herring, informant Mrs. Myrtle Herring, and parents Joseph Herring and Elizabeth McPhail — giving a March 30, 1844 birth (age 78) that conflicts by roughly a year with age 18 on the June 1861 muster roll.',
          confidence: 'verified'
        },
        {
          title: 'Proposed "Boon" Naming Heritage (Not Daniel Boone)',
          text: 'Genealogical tradition attributes his middle name "Boon" (later echoed in grandson Odie Boone Herring) to colonial Isle of Wight, Virginia Boon ancestry via Bathsheba Sessions rather than frontiersman Daniel Boone, pending primary proof of Sessions–Boon estates.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          title: 'Rosa Myrtle Herring — 1966 NC Certificate of Death',
          year: 1966,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Dec. 11, 1966)',
          notes: 'Filed under Myrtle H. Herring. The informant was Mrs. Janie Fisher. Her relationship is not specified here.'
        },
        {
          file: 'sources/emily-underwood-herring-1925-nc-death-cert.jpg',
          thumb: 'sources/thumbs/emily-underwood-herring-1925-nc-death-cert.jpg',
          title: 'Emily Jane (Underwood) Herring — 1925 NC Certificate of Death',
          year: 1925,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Nov. 8, 1925)',
          notes: 'Spouse J. B. Herring, parents Jacob Underwood and Mary Jane Parker. The physician’s entries help interpret the faint death date.'
        },
        {
          file: 'sources/joseph-boon-herring-cmsr-p2-muster.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-cmsr-p2-muster.jpg',
          title: 'Pvt. Joseph \'Boon\' Herring CMSR — June 26, 1861 Fort Johnson Muster Roll',
          year: 1861,
          type: 'military',
          citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Page 2 (Fold3)',
          notes: 'Enrolled May 9 in Clinton, mustered June 18 at Fort Johnson. The roll is dated June 26. This is a copyist’s card.'
        },
        {
          file: 'sources/joseph-boon-herring-cmsr-p20-gettysburg.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-cmsr-p20-gettysburg.jpg',
          title: 'Pvt. Joseph \'Boon\' Herring CMSR — July 1863 Gettysburg Wound Register (G.S. Heel)',
          year: 1863,
          type: 'military',
          citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Page 20 (Fold3)',
          notes: 'Filed as Boone Herring. The register card records a heel wound and transfer to a general hospital. Capture, destination and exchange details require other records.'
        },
        {
          file: 'sources/joseph-boon-herring-cmsr-p19-elmira-oath.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-cmsr-p19-elmira-oath.jpg',
          title: 'Pvt. Joseph \'Boon\' Herring CMSR — June 23, 1865 Elmira POW Oath of Allegiance',
          year: 1865,
          type: 'military',
          citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Page 19 (Fold3)',
          notes: 'The card records the oath and release on June 23. The entry date at Elmira is absent.'
        },
        {
          file: 'sources/joseph-boon-herring-1922-nc-death-cert.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1922-nc-death-cert.jpg',
          title: 'Pvt. Joseph "Boon" Herring — 1922 NC Certificate of Death',
          year: 1922,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (July 17, 1922)',
          notes: 'Birth year 1844 and age 78 differ from the age of 18 on the 1861 muster card.'
        }
      ],
      chartNotes:
        'The 1922 certificate gives 1844 and age 78. The muster roll reports 18 in 1861, suggesting 1842 or 1843. The three service cards do not establish two captures, the route between prisons or the length of captivity.',
      nextLookups: ['Compare the 1850 and 1860 Sampson County households with a birth or baptism entry. Obtain the remaining CMSR cards and Elmira prisoner register for admission and capture dates.'],
      sources: [
        { label: 'Fold3 / NARA Compiled Military Service Records (CMSR — Co. F, 20th NC Infantry, 1861–1865)', url: 'https://www.fold3.com/' },
        { label: 'North Carolina Troops, 1861–1865: A Roster (Vol. VI — 20th NC Infantry, Co. F)', url: 'https://www.ncdcr.gov/' },
        { label: 'National Park Service — Civil War Soldiers and Sailors System', url: 'https://www.nps.gov/civilwar/' },
        { label: 'Find a Grave — McGee UMC Cemetery, Sampson County, NC (Joseph Boon Herring)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'emily-jane-underwood',
      name: 'Emily Jane (Underwood) Herring',
      maidenName: 'Underwood',
      dates: 'Mar. 18, 1850 – Nov. 8, 1925',
      birthYear: 1850,
      deathYear: 1925,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 5,
      status: 'verified',
      tagline: 'Daughter of Jacob Underwood and Mary Jane Parker of Sampson County',
      summary:
        'Emily Jane Herring’s death certificate records a March 18, 1850 birth and names her husband as J. B. Herring. Myrtle H. Herring’s death certificate gives her mother’s maiden name as Emily Jane Underwood.',
      tidbits: [
        {
          title: '1925 Sampson County Death Certificate Proves Parents & Burial',
          text: 'Sampson County Register No. 30 (Honeycutt Township; informant D. M. Herring, Clinton) records Mrs. Emily Jane Herring, widow of J. B. Herring, age 75y 7m 20d (b. Mar. 18, 1850), parents Jacob Underwood and Mary Jane Parker, cause diabetes with diabetic gangrene in foot, and burial at McGee’s Cemetery.',
          confidence: 'verified'
        },
        {
          title: 'Verified Mother of Rosa Myrtle Herring',
          text: 'Confirmed as Emily Jane Underwood on daughter Myrtle H. Herring’s 1966 death certificate and as wife Emily Jane Herring on Joseph Boon Herring’s 1922 death certificate.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          title: 'Rosa Myrtle Herring — 1966 NC Certificate of Death',
          year: 1966,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Dec. 11, 1966)',
          notes: 'Filed under Myrtle H. Herring. The informant was Mrs. Janie Fisher. Her relationship is not specified here.'
        },
        {
          file: 'sources/joseph-boon-herring-1922-nc-death-cert.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1922-nc-death-cert.jpg',
          title: 'Pvt. Joseph "Boon" Herring — 1922 NC Certificate of Death',
          year: 1922,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (July 17, 1922)',
          notes: 'Birth year 1844 and age 78 differ from the age of 18 on the 1861 muster card.'
        },
        {
          file: 'sources/emily-underwood-herring-1925-nc-death-cert.jpg',
          thumb: 'sources/thumbs/emily-underwood-herring-1925-nc-death-cert.jpg',
          title: 'Emily Jane (Underwood) Herring — 1925 NC Certificate of Death',
          year: 1925,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Nov. 8, 1925)',
          notes: 'Spouse J. B. Herring, parents Jacob Underwood and Mary Jane Parker. The physician’s entries help interpret the faint death date.'
        }
      ],
      chartNotes:
        'The two death certificates support the link to Myrtle. Earlier Underwood and Thornton generations require separate probate records.',
      nextLookups: ['Locate the Sampson County marriage register entry for Joseph B. Herring and Emily Jane Underwood, reportedly in 1869.'],
      sources: [
        { label: 'Find a Grave — McGee UMC Cemetery, Sampson County, NC (Emily Jane Underwood Herring)', url: 'https://www.findagrave.com/' },
        { label: 'FamilySearch — North Carolina Deaths (1925) & Sampson County Censuses', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'rufus-king-herring-i',
      name: 'Rufus King Herring I',
      dates: '1848 – 1898',
      birthYear: 1848,
      deathYear: 1898,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 5,
      status: 'conflict',
      tagline: 'Proposed father of Troy Herring in Sampson County',
      summary:
        'The chart tentatively places Rufus King Herring between Joseph Herring and Troy Herring. Troy’s death certificate gives different paternal initials.',
      tidbits: [
        {
          title: 'Proposed Collateral Bridge to Medal of Honor Branch (Unresolved)',
          text: 'If confirmed as son of Joseph Herring and father of Troy Isaiah Herring, Rufus King Herring I would link Mary Herring Bryant to Iwo Jima Medal of Honor recipient Lt. Cmdr. Rufus Geddie Herring; however, Troy’s 1935 death certificate gives father "R-T. Herring," keeping this link provisional pending census and probate proof.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'The certificate reads R-T. Herring. Establish the identities of both men through independent family records.',
      nextLookups: ['Read the Sampson County probate files for Joseph Herring (1880) and Rufus Herring (around 1898) for named heirs.'],
      sources: [
        { label: 'FamilySearch — Sampson County, NC 1850–1880 Censuses (Joseph Herring Household)', url: 'https://www.familysearch.org/' },
        { label: 'Find a Grave — Sampson County, NC (Rufus King Herring)', url: 'https://www.findagrave.com/' }
      ]
    },

    // =========================================================================
    // GEN 6 — 4× Great-Grandparents
    // =========================================================================
    {
      id: 'stephen-d-bryant',
      name: 'Stephen D. Bryant',
      dates: 'c. 1818 – Nov. 25, 1892',
      birthYear: 1818,
      deathYear: 1892,
      birthPlace: 'Marion District, SC',
      deathPlace: 'Marion County, South Carolina',
      branch: 'bryant',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Possible father of F. D. Bryant of the Marion bar',
      summary:
        'Sellers alternately calls Stephen the father or grandfather and the father of attorney F. D. Bryant. The account describes more than one William and more than one Jesse.',
      tidbits: [
        {
          title: 'Qualified Citation in W. W. Sellers’ 1902 History of Marion County',
          text: 'On page 198, Sellers first writes that Stephen Bryant "was the father or grand-father of F. D. Bryant, Esq., of the Marion bar," later calls him father, and expressly cautions that he is "not reasonably certain" of every particular — making Marion County probate and census verification essential.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/marion-county-history-bryants-1902.jpg',
          thumb: 'sources/thumbs/marion-county-history-bryants-1902.jpg',
          title: 'W. W. Sellers — History of Marion County, SC (pp. 198–199, William, Stephen & F. D. Bryant)',
          year: 1902,
          type: 'vital',
          citation: 'W. W. Sellers, A History of Marion County, South Carolina (1902), pp. 198–199 (FamilySearch)',
          notes: 'Secondary account on p. 198. Sellers first gives alternatives for Stephen’s relationship to F. D., later calls him father and expressly qualifies the family account.'
        }
      ],
      chartNotes:
        'The Stephen-to-Ferdinand and William-to-Stephen links are provisional. Page 198 omits their middle initials.',
      nextLookups: [
        'Review Stephen D. Bryant’s 1892 Marion County estate administration and cemetery marker.'
      ],
      sources: [
        { label: 'W. W. Sellers, A History of Marion County, SC (1902, pp. 198–199 — FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-99DX-4ZY' },
        { label: 'FamilySearch — Marion District/County, SC Censuses (1850–1880)', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'martha-price',
      name: 'Martha (Price) Bryant',
      maidenName: 'Price',
      dates: 'c. 1820 – 1892',
      birthYear: 1820,
      deathYear: 1892,
      birthPlace: 'Marion District, South Carolina',
      deathPlace: 'Marion County, South Carolina',
      branch: 'bryant',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Wife of Stephen D. Bryant & mother of seven in Marion County, South Carolina',
      summary:
        'Born circa 1820 in South Carolina, Martha Price married Stephen D. Bryant of Marion District, raised seven children including attorney Ferdinand Davis Bryant, and passed away in 1892 — the same year as her husband.',
      tidbits: [
        {
          title: 'Departed the Same Year as Husband Stephen D. Bryant (1892)',
          text: 'Shared roughly half a century of marriage with Stephen D. Bryant in Marion County before both died in 1892.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Identify Martha Price’s parents among the early Marion District Price families in 1820–1840 SC records.'
      ],
      sources: [
        { label: 'FamilySearch — Marion County, SC Censuses (1850–1880)', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'joseph-herring',
      name: 'Joseph Herring',
      dates: 'Oct. 19, 1802 – Mar. 9, 1880',
      birthYear: 1802,
      deathYear: 1880,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Father named on Joseph Boon Herring’s certificate',
      summary: 'The death certificate pairs Joseph Herring with Elizabeth McPhail. Elizabeth’s death notice names a husband Joseph. These sources do not list all of the couple’s children.',
      tidbits: [
        {
          title: 'Named Father of Joseph Boon Herring & Husband of Elizabeth McPhail',
          text: 'Joseph Boon Herring’s 1922 North Carolina death certificate identifies his parents as Joseph Herring and Elizabeth McPhail, corroborated by Elizabeth’s October 16, 1913 Morning Star death notice naming husband Joseph Herring (earlier Sampson County probate records are needed to verify all 11 children).',
          confidence: 'verified'
        }
      ],
      chartNotes: 'The proposed son Rufus King and Joseph’s own parents require independent estate or marriage evidence.',
      nextLookups: [
        'Check Sampson County estate and deed records (1880) for Joseph Herring’s land divisions among his heirs.'
      ],
      documents: [
        {
          file: 'sources/elizabeth-mcphail-herring-1913-obit.jpg',
          thumb: 'sources/thumbs/elizabeth-mcphail-herring-1913-obit.jpg',
          title: 'Elizabeth Herring death notice — Oct. 16, 1913, Morning Star',
          year: 1913,
          type: 'newspaper',
          citation: 'The Morning Star (Wilmington, NC), Oct. 16, 1913, p. 4 (Newspapers.com)',
          notes: 'Reports September 3, 1811 and age 102. The Clarkton headline and Clinton dateline leave the death locality uncertain.'
        },
        {
          file: 'sources/joseph-boon-herring-1922-nc-death-cert.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1922-nc-death-cert.jpg',
          title: 'Pvt. Joseph "Boon" Herring — 1922 NC Certificate of Death',
          year: 1922,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (July 17, 1922)',
          notes: 'Birth year 1844 and age 78 differ from the age of 18 on the 1861 muster card.'
        }
      ],
      sources: [
        { label: 'FamilySearch — Sampson County, NC 1850–1880 Censuses & Probate', url: 'https://www.familysearch.org/' },
        { label: 'Find a Grave — Sampson County, NC (Joseph Herring, 1802–1880)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'elizabeth-ann-mcphail',
      name: 'Elizabeth Ann (McPhail) Herring',
      maidenName: 'McPhail',
      dates: 'Sept. 3, 1811? – Oct. 15, 1913',
      birthYear: 1811,
      deathYear: 1913,
      birthPlace: 'North Carolina (county disputed)',
      deathPlace: 'North Carolina (locality uncertain)',
      branch: 'herring',
      generation: 6,
      status: 'conflict',
      tagline: 'Elizabeth Herring, age 98 in 1910 and reported as 102 in 1913',
      summary:
        'The Clinton dispatch of October 15 reports her death at the home of W. J. Butler, her son-in-law. It names Duncan McPhail as father and Joseph Herring as husband, and reports her birth on September 3, 1811 in Cumberland County.',
      tidbits: [
        {
          title: 'Age 98 in the April 1910 Sampson County Census',
          text: 'Line 5 of the 1910 Honeycutts Township census records widowed Elizabeth Herring at age 98 (11 children born, 6 living; father’s birthplace given as North Carolina) — consistent with a September 3, 1811 birth.',
          confidence: 'verified'
        },
        {
          title: 'Reported Age 102 in the October 16, 1913 Wilmington Morning Star',
          text: 'An October 15 Clinton dispatch printed the next day reports her death at age 102 at son-in-law W. J. Butler’s home, naming father Duncan McPhail ("a native of Scotland"), husband Joseph Herring, and 7 of 11 children surviving — conflicting with the 1910 census on her father’s birthplace (Scotland vs. N.C.) and surviving child count (7 vs. 6), while pairing a Clarkton headline with a Clinton dateline.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/joseph-boon-herring-1922-nc-death-cert.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1922-nc-death-cert.jpg',
          title: 'Pvt. Joseph "Boon" Herring — 1922 NC Certificate of Death',
          year: 1922,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (July 17, 1922)',
          notes: 'Birth year 1844 and age 78 differ from the age of 18 on the 1861 muster card.'
        },
        {
          file: 'sources/elizabeth-mcphail-herring-1913-obit.jpg',
          thumb: 'sources/thumbs/elizabeth-mcphail-herring-1913-obit.jpg',
          title: 'Elizabeth Herring death notice — Oct. 16, 1913, Morning Star',
          year: 1913,
          type: 'newspaper',
          citation: 'The Morning Star (Wilmington, NC), Oct. 16, 1913, p. 4 (Newspapers.com)',
          notes: 'Reports September 3, 1811 and age 102. The Clarkton headline and Clinton dateline leave the death locality uncertain.'
        },
        {
          file: 'sources/elizabeth-mcphail-herring-1910-census.jpg',
          thumb: 'sources/thumbs/elizabeth-mcphail-herring-1910-census.jpg',
          title: 'Elizabeth Ann (McPhail) Herring (Age 98) — 1910 U.S. Census (Sampson Co., NC)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Sampson County, North Carolina (NARA)',
          notes: 'Line 5, after several Butler entries. Age 98 in April is consistent with the September 1811 birth reported in the death notice.'
        }
      ],
      chartNotes:
        'Age 98 in April 1910 fits a birth in 1811. The census gives North Carolina for her father’s birthplace, the notice Scotland, and Joseph Boon’s death certificate Sampson County for his mother’s birthplace. The notice names no mother.',
      nextLookups: ['Obtain a contemporary birth or family Bible entry and the original 1913 death return. Check the Butler household on the previous 1910 census sheet.'],
      sources: [
        { label: 'Wilmington Morning Star — Elizabeth Herring death notice (Oct. 16, 1913, p. 4)', url: 'https://www.newspapers.com/' },
        { label: 'Find a Grave — Sampson County, NC (Elizabeth Ann McPhail Herring, died 1913)', url: 'https://www.findagrave.com/' },
        { label: 'FamilySearch — North Carolina Vital & Census Records (1850–1910)', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'jacob-underwood',
      name: 'Jacob Underwood',
      dates: 'c. 1817 – Nov. 27, 1896',
      birthYear: 1817,
      deathYear: 1896,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Honeycutts, Sampson County, NC',
      branch: 'herring',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Honeycutts Township, Sampson County citizen (d. Nov. 27, 1896) & father of Emily Jane Underwood',
      summary:
        'Sampson County resident of Honeycutts Township (verified on daughter Emily Jane Underwood Herring’s 1925 NC death certificate with Mary Jane Parker). His Dec. 3, 1896 Sampson Democrat obituary confirms death on Friday morning, November 27, 1896 at his home in Honeycutts and names surviving daughter Mrs. A. B. Crumpler (wife of Rev. A. B. Crumpler, who officiated granddaughter Myrtle Herring’s 1900 wedding) alongside Junius, Livius, Walter Underwood, and Mrs. Dan Cooper—though the weekly omitted daughter Emily Jane and estimated his age as "about eighty four."',
      tidbits: [
        {
          title: 'Dec. 3, 1896 Sampson Democrat Obituary (Honeycutts & Mrs. A. B. Crumpler Link)',
          text: 'Reports the death of "Mr. Jacob Underwood, a venerable and esteemed citizen of Honeycutts" on Friday morning, Nov. 27, 1896, a longtime Baptist, naming children Junius, Livius, Walter Underwood, Mrs. A. B. Crumpler (whose husband Rev. A. B. Crumpler officiated Emily Jane’s daughter Myrtle Herring’s Sept. 1900 wedding at J. B. Herring’s!), and Mrs. Dan Cooper. Note: the brief omits married daughter Emily Jane (Underwood) Herring and estimates age "about eighty four" (~1812 vs. c. 1817).',
          confidence: 'verified'
        },
        {
          title: 'Genealogical Audit Restored Skipped Generation & McGee UMC Burial',
          text: 'Emily Jane (Underwood) Herring’s 1925 Honeycutt Township death certificate proves Jacob Underwood and Mary Jane Parker as her parents, correcting compressed online snippets that skipped straight to Josiah Underwood; buried at McGee UMC Cemetery.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'The Dec. 3, 1896 Sampson Democrat matches exact death date (Friday, Nov. 27, 1896), Honeycutts Township, and family tie to Rev. A. B. Crumpler, but estimates age "about eighty four" (~1812 vs. c. 1817) and omits married daughter Emily Jane (Underwood) Herring; verify full heir list in Sampson County 1896 probate.',
      nextLookups: [
        'Transcribe full headstone inscription and 1896 estate settlement in Sampson County probate records to reconcile age and confirm all heirs including Emily Jane Herring.'
      ],
      documents: [
        {
          file: 'sources/jacob-underwood-1896-sampson-obit.jpg',
          thumb: 'sources/thumbs/jacob-underwood-1896-sampson-obit.jpg',
          title: 'Death of Mr. Jacob Underwood (Honeycutts, Nov. 27) — Dec. 3, 1896 Sampson Democrat',
          year: 1896,
          type: 'newspaper',
          citation: 'The Sampson Democrat (Clinton, NC), Thursday, December 3, 1896, p. 3 (Newspapers.com)',
          notes: 'Confirms Nov. 27, 1896 death in Honeycutts and surviving daughter Mrs. A. B. Crumpler (corroborating Rev. A. B. Crumpler officiating granddaughter Myrtle Herring’s 1900 wedding); note that the weekly omits daughter Emily Jane Herring and prints age "about eighty four."'
        },
        {
          file: 'sources/emily-underwood-herring-1925-nc-death-cert.jpg',
          thumb: 'sources/thumbs/emily-underwood-herring-1925-nc-death-cert.jpg',
          title: 'Emily Jane (Underwood) Herring — 1925 NC Certificate of Death',
          year: 1925,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Nov. 8, 1925)',
          notes: 'Spouse J. B. Herring, parents Jacob Underwood and Mary Jane Parker. The physician’s entries help interpret the faint death date.'
        }
      ],
      sources: [
        { label: 'The Sampson Democrat — Death of Mr. Jacob Underwood (Dec. 3, 1896, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/62635504/' },
        { label: 'Find a Grave — McGee UMC Cemetery, Sampson County, NC (Jacob Underwood, d. 1896)', url: 'https://www.findagrave.com/' },
        { label: 'FamilySearch — Sampson County, NC Censuses (1850–1880)', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'mary-jane-parker',
      name: 'Mary Jane (Parker) Underwood',
      maidenName: 'Parker',
      dates: 'c. 1826 – Apr. 9, 1886',
      birthYear: 1826,
      deathYear: 1886,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Wife of Jacob Underwood, mother of Emily Jane Underwood & buried at McGee UMC Cemetery',
      summary:
        'Born circa 1826 in Sampson County, North Carolina, Mary Jane Parker married Jacob Underwood and became mother of Emily Jane (Underwood) Herring. Passed away April 9, 1886 and is buried at McGee United Methodist Church Cemetery in Sampson County.',
      tidbits: [
        {
          title: 'McGee UMC Cemetery Family Cluster',
          text: 'Buried at McGee UMC Cemetery beside husband Jacob Underwood and daughter Emily Jane (Underwood) Herring, confirming the maternal link across generations.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Identify Mary Jane Parker’s parents in pre-1850 Sampson County Parker family estates and deeds.'
      ],
      documents: [
        {
          file: 'sources/emily-underwood-herring-1925-nc-death-cert.jpg',
          thumb: 'sources/thumbs/emily-underwood-herring-1925-nc-death-cert.jpg',
          title: 'Emily Jane (Underwood) Herring — 1925 NC Certificate of Death',
          year: 1925,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Nov. 8, 1925)',
          notes: 'Spouse J. B. Herring, parents Jacob Underwood and Mary Jane Parker. The physician’s entries help interpret the faint death date.'
        }
      ],
      sources: [
        { label: 'Find a Grave — McGee UMC Cemetery, Sampson County, NC (Mary Jane Parker Underwood)', url: 'https://www.findagrave.com/' },
        { label: 'FamilySearch — Sampson County, NC Censuses (1850–1880)', url: 'https://www.familysearch.org/' }
      ]
    },

    // =========================================================================
    // GEN 7 — 5× Great-Grandparents
    // =========================================================================
    {
      id: 'william-h-bryant',
      name: 'William H. Bryant',
      dates: 'c. 1779 – 1860',
      birthYear: 1779,
      deathYear: 1860,
      birthPlace: 'Marion District, SC',
      deathPlace: 'Marion District, South Carolina',
      branch: 'bryant',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Possible match to Constable William Bryant in Marion County',
      summary:
        'Sellers describes a constable named William and a William who became a Baptist preacher.',
      tidbits: [
        {
          title: 'Sellers’ 1902 Folklore: Constable William Bryant & the Bull Yearling Levy',
          text: 'W. W. Sellers’ 1902 History of Marion County (p. 198) tells how "old man William Bryant," long a Marion constable, chased a bull yearling around a cowpen by its tail to lay a magistrate’s writ upon its back, declaring, "I levy upon this yearling in the name of the State of South Carolina!" — while cautioning that his Bryant family sketch was not certain in every particular.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/marion-county-history-bryants-1902.jpg',
          thumb: 'sources/thumbs/marion-county-history-bryants-1902.jpg',
          title: 'W. W. Sellers — History of Marion County, SC (pp. 198–199, William, Stephen & F. D. Bryant)',
          year: 1902,
          type: 'vital',
          citation: 'W. W. Sellers, A History of Marion County, South Carolina (1902), pp. 198–199 (FamilySearch)',
          notes: 'Secondary account on p. 198. Sellers first gives alternatives for Stephen’s relationship to F. D., later calls him father and expressly qualifies the family account.'
        }
      ],
      chartNotes:
        'The constable’s identification as William H. and his relationships to Jesse and Stephen need independent evidence.',
      nextLookups: [
        'Pull William H. Bryant’s 1850/1860 Marion District Census entries and 1860 estate probate packet.'
      ],
      sources: [
        { label: 'W. W. Sellers, A History of Marion County, SC (1902, pp. 198–199 — FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-99DX-4ZY' },
        { label: 'South Carolina Wills & Estates — Marion District (Jesse Bryant Will, 1818/1822)', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'rebecca-miller',
      name: 'Rebecca (Miller) Bryant',
      maidenName: 'Miller',
      dates: 'c. 1786 – 1860',
      birthYear: 1786,
      deathYear: 1860,
      birthPlace: 'South Carolina',
      deathPlace: 'Marion District, South Carolina',
      branch: 'bryant',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Married William H. Bryant in 1802 & lived nearly six decades in Marion District, South Carolina',
      summary:
        'Born circa 1786, Rebecca Miller married William H. Bryant in 1802 in Marion District, South Carolina, lived with him near Ebenezer Church, mothered Stephen D. Bryant, and died in 1860.',
      tidbits: [
        {
          title: '58-Year Marion District Marriage (1802–1860)',
          text: 'Married William H. Bryant in 1802 at roughly age 16 and lived through nearly six decades of Pee Dee history before passing in 1860.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Investigate early Marion District Miller wills and Ebenezer Church records for Rebecca’s parents.'
      ],
      sources: [
        { label: 'FamilySearch — Marion District, SC Records & 1850 Census', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'jonathan-bruce-herring-i',
      name: 'Jonathan Bruce Herring I',
      dates: 'c. 1766 – Mar. 3, 1814',
      birthYear: 1766,
      deathYear: 1814,
      birthPlace: 'Duplin / Sampson Co., NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Little Coharie River farmer near Rattlesnake Branch & son of Revolutionary arms-maker Richard Herring',
      summary:
        'Born circa 1766 in old Duplin County (the portion carved out as Sampson County in 1784) to Revolutionary gun-factory founder Richard Herring and Sarah Meredith Andrews. Farmed the west side of the Little Coharie River near Rattlesnake Branch, married Bathsheba Sessions, fathered Joseph Herring, and passed away March 3, 1814.',
      tidbits: [
        {
          title: 'Little Coharie River & Rattlesnake Branch Homestead',
          text: 'Sampson County land records place Jonathan Bruce Herring I farming on the west side of the Little Coharie River near Rattlesnake Branch — the historic rural heartland where his descendants remained for over a century.',
          confidence: 'strong-lead'
        },
        {
          title: 'Son of Revolutionary Gunmaker & County Co-Founder Richard Herring',
          text: 'Came of age during the American Revolution as his father Richard operated the Provincial Congress-backed musket works and helped organize Sampson County in 1784.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Review 1814 Sampson County estate records for Jonathan Bruce Herring I’s land boundaries along Rattlesnake Branch.'
      ],
      sources: [
        { label: 'FamilySearch — Sampson County, NC Deeds & Probate (1784–1815)', url: 'https://www.familysearch.org/' },
        { label: 'Sampson County Historical Society — Herring Family Land Surveys', url: 'https://www.ncgenweb.us/sampson/' }
      ]
    },

    {
      id: 'bathsheba-sessions',
      name: 'Bathsheba (Sessions) Herring',
      maidenName: 'Sessions',
      dates: 'c. 1775 – Nov. 1, 1854',
      birthYear: 1775,
      deathYear: 1854,
      birthPlace: 'North Carolina',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Proposed spouse of Jonathan Herring',
      summary: 'Compare the Sessions and Herring estates for evidence identifying Bathsheba and her children. A repeated given name cannot establish the maternal line.',
      tidbits: [
        {
          title: 'Proposed Sessions–Boon Bridge Behind the Family "Boon" Middle Name',
          text: 'Traditional Sampson County reconstructions identify Bathsheba as daughter of Richard Sessions and Esther Boon (Isle of Wight, Va. Boon line), offering a colonial origin for the "Boon / Boone" middle name pending original estate proof.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Trace Richard Sessions and Esther Boon’s Sampson County and Isle of Wight County, VA estates for future Gen 8 expansion.'
      ],
      sources: [
        { label: 'FamilySearch — Sampson County, NC Records & Sessions–Boon Estates', url: 'https://www.familysearch.org/' },
        { label: 'NCGenWeb — Sampson County Pioneers (Herring & Sessions Families)', url: 'https://www.ncgenweb.us/sampson/' }
      ]
    },

    {
      id: 'duncan-campbell-mcphail',
      name: 'Duncan Campbell McPhail',
      dates: 'c. 1770 – c. 1847',
      birthYear: 1770,
      deathYear: 1847,
      birthPlace: 'Scotland or North Carolina (conflicting records)',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 7,
      status: 'conflict',
      tagline: 'Duncan McPhail, named in Elizabeth Herring’s death notice',
      summary:
        'The notice describes Duncan as a native of Scotland who settled in Cumberland County. Elizabeth’s 1910 census line gives North Carolina as her father’s birthplace.',
      tidbits: [
        {
          title: 'Conflicting Birthplace Evidence: Scotland (1913 Notice) vs. North Carolina (1910 Census)',
          text: 'Daughter Elizabeth’s October 16, 1913 Wilmington Morning Star death notice calls him "Duncan McPhail, a native of Scotland" who settled in Cumberland County, whereas Elizabeth’s own 1910 census return records North Carolina as her father’s birthplace.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'His middle name, marriage, birthplace and dates remain unconfirmed. Identify him in probate records before following a Scottish line.',
      nextLookups: ['Search Cumberland and Sampson probate files for an Elizabeth Herring among Duncan McPhail’s heirs.'],
      documents: [
        {
          file: 'sources/elizabeth-mcphail-herring-1913-obit.jpg',
          thumb: 'sources/thumbs/elizabeth-mcphail-herring-1913-obit.jpg',
          title: 'Elizabeth Herring death notice — Oct. 16, 1913, Morning Star',
          year: 1913,
          type: 'newspaper',
          citation: 'The Morning Star (Wilmington, NC), Oct. 16, 1913, p. 4 (Newspapers.com)',
          notes: 'Reports September 3, 1811 and age 102. The Clarkton headline and Clinton dateline leave the death locality uncertain.'
        }
      ],
      sources: [
        { label: 'FamilySearch — Sampson County, NC Censuses (1800–1840) & McPhail Estates', url: 'https://www.familysearch.org/' },
        { label: 'NCpedia — Highland Scots Settlement of the Cape Fear Valley', url: 'https://www.ncpedia.org/' }
      ]
    },

    {
      id: 'pheroba-warren',
      name: 'Pheroba (Warren) McPhail',
      maidenName: 'Warren',
      dates: 'c. 1777 – c. 1876',
      birthYear: 1777,
      deathYear: 1876,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Daughter of Revolutionary War soldier Isaiah Warren I who lived to ~age 99',
      summary:
        'Born circa 1777 during the American Revolution in Sampson County, North Carolina to Revolutionary War soldier Isaiah Warren I. Married Duncan Campbell McPhail and lived nearly a full century (~age 99, dying circa 1876) — forming the second link in the remarkable five-generation Sampson County longevity chain.',
      tidbits: [
        {
          title: 'Second Generation of the ~99 / ~99 / 102 / 90 / 104 Longevity Streak',
          text: 'Matching her father Isaiah Warren I’s lifespan (~99 years), Pheroba lived from roughly 1777 to 1876 before passing the same extraordinary longevity to her daughter Elizabeth Ann McPhail (reported age 102).',
          confidence: 'strong-lead'
        },
        {
          title: 'Born During the Revolutionary War',
          text: 'Came into the world circa 1777 as her father Isaiah Warren I served the Patriot cause in North Carolina, and lived all the way to the U.S. Centennial year of 1876.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Confirm Pheroba’s exact death date and burial site in 1870–1880 Sampson County mortality/cemetery records.'
      ],
      sources: [
        { label: 'FamilySearch — Sampson County, NC Censuses (1850–1870, Pheroba McPhail)', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'josiah-underwood',
      name: 'Josiah Underwood',
      dates: '1786 – 1854',
      birthYear: 1786,
      deathYear: 1854,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Son of Revolutionary patriot Thomas Underwood & grandson of Sampson County co-founder Thomas Thornton II',
      summary:
        'Born in 1786 in newly created Sampson County, North Carolina to Revolutionary War record-holder Thomas Underwood and Sarah "Sally" Thornton. Married Sabra Royal, fathered Jacob Underwood, and farmed in Sampson County until his death in 1854.',
      tidbits: [
        {
          title: 'Born Two Years After His Grandfather Co-Founded Sampson County',
          text: 'Born in 1786, just two years after his maternal grandfather Thomas Thornton II served alongside Richard Herring on the 1784 commission organizing Sampson County.',
          confidence: 'strong-lead'
        },
        {
          title: 'Properly Placed One Generation Above Jacob Underwood',
          text: 'Audit verification confirmed Josiah (1786–1854) as the grandfather — not father — of Emily Jane Underwood (1850–1925), with son Jacob Underwood (c. 1817–1896) between them.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Inspect Josiah Underwood’s 1854 Sampson County estate division naming son Jacob Underwood.'
      ],
      sources: [
        { label: 'FamilySearch — Sampson County, NC 1850 Census & Probate Records', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'sabra-royal',
      name: 'Sabra (Royal) Underwood',
      maidenName: 'Royal',
      dates: '1784 – 1853',
      birthYear: 1784,
      deathYear: 1853,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Wife of Josiah Underwood & mother of Jacob Underwood in early Sampson County',
      summary:
        'Born in 1784 — the exact founding year of Sampson County, North Carolina — Sabra Royal married Josiah Underwood, raised son Jacob Underwood, and passed away in 1853, one year before her husband.',
      tidbits: [
        {
          title: 'Born in Sampson County’s Founding Year (1784)',
          text: 'Came into the world in 1784, the year the North Carolina General Assembly carved Sampson County out of Duplin County, and lived nearly seven decades there until 1853.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Trace Sabra Royal’s parents among the early Sampson County Royal / Royall families.'
      ],
      sources: [
        { label: 'FamilySearch — Sampson County, NC 1850 Census (Josiah & Sabra Underwood)', url: 'https://www.familysearch.org/' }
      ]
    },

    // =========================================================================
    // GEN 8 — 6× Great-Grandparents
    // =========================================================================
    {
      id: 'jesse-bryant',
      name: 'Jesse Bryant',
      dates: 'c. 1750 – Nov. 7, 1822',
      birthYear: 1750,
      deathYear: 1822,
      birthPlace: 'Marion District, SC',
      deathPlace: 'Marion District, South Carolina',
      branch: 'bryant',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Catfish Creek planter between the Big & Little Pee Dee Rivers whose 1818/1822 will anchors the Marion Bryant line',
      summary:
        'Born circa 1750 in colonial South Carolina’s Pee Dee region, Jesse Bryant established a plantation on Catfish Creek between the Big and Little Pee Dee Rivers in Marion District. Married Mourning "Nancy" Smith circa 1770 and executed his will in 1818 (probated after his death on November 7, 1822), explicitly naming wife Mourning and son William — anchoring the earliest verified generation of the Marion, South Carolina Bryant lineage.',
      tidbits: [
        {
          title: 'Catfish Creek Plantation Between the Big & Little Pee Dee Rivers',
          text: 'Settled and farmed along Catfish Creek in the fertile neck between South Carolina’s Big Pee Dee and Little Pee Dee Rivers, the historic core of early Marion District.',
          confidence: 'strong-lead'
        },
        {
          title: '1818 Will (Probated 1822) Names Wife Mourning & Son William',
          text: 'His Marion District will written in 1818 and probated in 1822 provides primary documentary proof of wife Mourning "Nancy" Smith and son William H. Bryant.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Obtain full transcript of Jesse Bryant’s 1818 Marion District will (probated 1822) and check Revolutionary War audited accounts (Stub Indents) for any Patriot service.'
      ],
      sources: [
        { label: 'South Carolina Department of Archives and History — Marion District Wills (1818/1822)', url: 'https://scdah.sc.gov/' },
        { label: 'W. W. Sellers, A History of Marion County, South Carolina (1902)', url: 'https://archive.org/' }
      ]
    },

    {
      id: 'mourning-nancy-smith',
      name: 'Mourning "Nancy" (Smith) Bryant',
      maidenName: 'Smith',
      nicknames: ['Nancy'],
      dates: '1758 – 1843',
      birthYear: 1758,
      deathYear: 1843,
      birthPlace: 'South Carolina',
      deathPlace: 'Marion District, South Carolina',
      branch: 'bryant',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Daughter of Revolutionary War supplier John Smith IV & matriarch of the Catfish Creek Bryant family',
      summary:
        'Born in 1758 as the daughter of Revolutionary War Patriot supplier John Smith IV. Married Catfish Creek planter Jesse Bryant circa 1770, raised son William H. Bryant, survived her husband by more than two decades after being named in his 1818/1822 will, and lived to age 85 in Marion District, South Carolina.',
      tidbits: [
        {
          title: 'Daughter of Revolutionary War Patriot Supplier John Smith IV',
          text: 'Brings verified American Revolutionary Patriot heritage into the South Carolina Bryant line through her father, John Smith IV, who furnished supplies to Patriot forces.',
          confidence: 'strong-lead'
        },
        {
          title: 'Named in Jesse Bryant’s 1818 Will & Lived to Age 85',
          text: 'Married Jesse Bryant circa 1770, managed family affairs after his 1822 passing, and lived until 1843 in Marion District.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Verify John Smith IV’s DAR ancestor index entry and South Carolina Revolutionary Audited Account for full supply details.'
      ],
      sources: [
        { label: 'Daughters of the American Revolution (DAR Ancestor Search — John Smith IV)', url: 'https://services.dar.org/' },
        { label: 'FamilySearch — Marion District, SC Probate (Jesse Bryant Will, 1818/1822)', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'richard-herring',
      name: 'Richard Herring',
      dates: '1726 – 1803',
      birthYear: 1726,
      deathYear: 1803,
      birthPlace: 'North Carolina',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Son Richard named in John Herring’s will',
      summary:
        'The typed will gives Richard a feather bed and names an enslaved woman, Sally, in the same bequest. A different son, John, is executor.',
      tidbits: [
        {
          title: 'Named Son in John Herring’s 1773/1774 New Hanover County Will',
          text: 'John Herring’s will (dated October 23, 1773; proved April Court 1774) explicitly names son Richard Herring alongside executor-son John and daughters Sarah Treadwell and Martha Hawes; linking this Richard conclusively to the 1776 gun factory (NC Marker I-44) and 1784 Sampson County commission requires corroborating land and estate records.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/john-herring-1773-nc-will.jpg',
          thumb: 'sources/thumbs/john-herring-1773-nc-will.jpg',
          title: 'John Herring — Oct. 23, 1773 / April 1774 Last Will & Testament (New Hanover Co., NC)',
          year: 1774,
          type: 'probate',
          citation: 'North Carolina, Wills and Probate Records — New Hanover County (Oct. 23, 1773 / Apr. 1774, FamilySearch)',
          notes: 'Typed copy naming a son Richard. The testator’s son John is the sole executor.'
        }
      ],
      chartNotes:
        'The will does not identify Richard’s mother, wife or son. His identity as the arms maker and commissioner needs an independent link.',
      nextLookups: [
        'Photograph NC Highway Historical Marker I-44 ("Gun Factory") and archive Richard Herring’s 1803 Sampson County probate records.'
      ],
      sources: [
        { label: 'FamilySearch — John Herring Last Will & Testament (Oct. 23, 1773 / Apr. 1774, New Hanover Co., NC)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QHJ-1QMB-X99M' },
        { label: 'NC Office of Archives & History — Highway Historical Marker I-44 ("Gun Factory")', url: 'https://www.dncr.nc.gov/' },
        { label: 'Documenting the American South — Colonial & State Records of NC (Apr. 24, 1776)', url: 'https://docsouth.unc.edu/csr/' },
        { label: 'DAR Patriot Index — Richard Herring (NC Patriotic Service & Civil Officer)', url: 'https://services.dar.org/' }
      ]
    },

    {
      id: 'sarah-meredith-andrews',
      name: 'Sarah Meredith (Andrews) Herring',
      maidenName: 'Andrews',
      dates: '1733 – 1813',
      birthYear: 1733,
      deathYear: 1813,
      birthPlace: 'North Carolina',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Wife of Revolutionary arms-maker & Sampson County co-founder Richard Herring',
      summary:
        'Born in 1733, Sarah Meredith Andrews married Patriot gunmaker and Sampson County founding commissioner Richard Herring, weathered the Tory sacking of the family’s Revolutionary armory, raised son Jonathan Bruce Herring I, and lived to age 80 in Sampson County (d. 1813).',
      tidbits: [
        {
          title: 'Weathered the Revolutionary War Tory Raid & Outlived Richard by a Decade',
          text: 'Stood beside Richard Herring through the perilous 1776–1781 Loyalist-Patriot civil war in Duplin/Sampson County and lived ten years beyond his 1803 passing, dying in 1813 at age 80.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Treat this reconstruction as provisional. The saved documents do not establish both generations. Check the original wills, estate divisions and marriage entries for the named spouse and children before joining households.',
      nextLookups: [
        'Trace Sarah Meredith Andrews’ parents in colonial Duplin / New Hanover County Andrews deeds and wills.'
      ],
      sources: [
        { label: 'FamilySearch — Sampson County, NC Colonial & Early Statehood Records', url: 'https://www.familysearch.org/' },
        { label: 'DAR Ancestor Record — Richard Herring & Sarah Meredith Andrews', url: 'https://services.dar.org/' }
      ]
    },

    {
      id: 'isaiah-warren-i',
      name: 'Isaiah Warren I',
      dates: 'c. 1749–50 – Aug. 11, 1848',
      birthYear: 1749,
      deathYear: 1848,
      birthPlace: 'North Carolina',
      deathPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 8,
      status: 'verified',
      tagline: 'Revolutionary War soldier (d. Aug. 11, 1848, 99th yr) who refused a pension on patriotic principle',
      summary:
        'Verified by his contemporary September 5, 1848 Fayetteville Weekly Observer obituary: died in Sampson County "on Friday the 11th ult." (Friday, August 11, 1848 — correcting secondary September 11, 1848 transcriptions) in the 99th year of his age (98 completed years). A soldier of the American Revolution who refused on patriotic principle ever to draw a pension for his service, a staunch Whig, and survived by an aged widow (his fourth wife).',
      tidbits: [
        {
          title: 'Sept. 5, 1848 Fayetteville Weekly Observer: Corrects Death Date to Aug. 11, 1848 & Pension Refusal',
          text: 'The Sept. 5, 1848 Fayetteville Weekly Observer (p. 3) reports Isaiah Warren died in Sampson County "on Friday the 11th ult." (Friday, Aug. 11, 1848; Sept. 11 was a Monday 6 days after publication), in his 99th year, praising him as "a soldier of the American Revolution... endowed with such pure and patriotic principles, that he never would draw a pension for his services in that eventful struggle," survived by "an aged widow, which was his fourth wife," and steadfast Whig.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/isaiah-warren-i-1848-fayetteville-obit.jpg',
          thumb: 'sources/thumbs/isaiah-warren-i-1848-fayetteville-obit.jpg',
          title: 'Mr. Isaiah Warren (Revolutionary Soldier, 99th Year) — Sept. 5, 1848 Fayetteville Weekly Observer',
          year: 1848,
          type: 'newspaper',
          citation: 'Fayetteville Weekly Observer (Fayetteville, NC), Tuesday, September 5, 1848, p. 3 (Newspapers.com)',
          notes: 'Corrects death date to Friday, August 11, 1848 ("on Friday the 11th ult."), confirms 99th year, Revolutionary War service and refusal to draw a pension, aged widow (fourth wife), and Whig principles.'
        }
      ],
      chartNotes: 'Sept. 5, 1848 Fayetteville Weekly Observer locks his death date as Friday, Aug. 11, 1848 (99th year), Revolutionary service, refusal of a pension, and fourth wife; check Sampson County probate entries to prove parentage of Pheroba (Warren) McPhail.',
      nextLookups: [
        'Inspect Sampson County probate and estate records (1848–49) for Isaiah Warren I to document heir Pheroba McPhail and his four marriages.'
      ],
      sources: [
        { label: 'Fayetteville Weekly Observer — Isaiah Warren Obituary (Sept. 5, 1848, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/63248302/' },
        { label: 'DAR Patriot Index — Isaiah Warren (NC Revolutionary Soldier)', url: 'https://services.dar.org/' },
        { label: 'Find a Grave — Sampson County, NC (Isaiah Warren I, d. Aug. 11, 1848)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'thomas-underwood',
      name: 'Thomas Underwood',
      dates: 'c. 1743 – Apr. 4, 1803',
      birthYear: 1743,
      deathYear: 1803,
      birthPlace: 'Unconfirmed (Virginia proposed)',
      deathPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Underwood Cemetery survey reports death on April 4, 1803',
      summary:
        'The 1937 survey gives Thomas’s age as 60 and identifies Sarah as his wife and Eleanor as their daughter.',
      tidbits: [
        {
          title: '1937 Salemburg Cemetery Survey Records 1803 Death at Age 60',
          text: 'Page 232 of the 1937 North Carolina Historical Records Survey of Underwood Cemetery (Salemburg, Sampson Co.) records Thomas Underwood (d. April 4, 1803, age 60), wife Sarah Underwood (d. May 1849), and daughter Eleanor (age 40); Virginia origin, Revolutionary service, and son Josiah require probate corroboration.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-underwood-1937-cemetery-survey.jpg',
          thumb: 'sources/thumbs/thomas-underwood-1937-cemetery-survey.jpg',
          title: 'Underwood Cemetery — 1937 NC Historical Records Survey (Thomas d. 1803 & Sarah d. 1849)',
          year: 1937,
          type: 'vital',
          citation: 'North Carolina Historical Records Survey — Sampson County Cemetery Records (1937, FamilySearch)',
          notes: 'Survey lists Thomas, his wife Sarah and their daughter Eleanor. It supplies neither a maiden name for Sarah nor names of other children.'
        }
      ],
      chartNotes:
        'Birth about 1743 is calculated. Virginia origin, Revolutionary service and the link to Josiah require additional evidence.',
      nextLookups: [
        'Inspect Thomas Underwood’s 1803 Sampson County probate packet and Johnston County marriage bond image.'
      ],
      sources: [
        { label: 'FamilySearch — Underwood Cemetery 1937 NC Historical Records Survey (ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QHV-13RK-Y35H' },
        { label: 'Oscar M. Bizzell, Revolutionary War Records of Duplin–Sampson Counties, NC', url: 'https://www.ncgenweb.us/sampson/' },
        { label: 'FamilySearch — North Carolina Marriage Bonds (Johnston Co., Mar. 10, 1783)', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'sarah-sally-thornton',
      name: 'Sarah "Sally" (Thornton) Underwood',
      maidenName: 'Thornton',
      nicknames: ['Sally'],
      dates: 'c. 1767 – May 1849',
      birthYear: 1767,
      deathYear: 1849,
      birthPlace: 'North Carolina',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Sarah Underwood, wife of Thomas in the Salemburg survey',
      summary:
        'The 1937 cemetery survey records Sarah’s death in May 1849 and names a daughter Eleanor.',
      tidbits: [
        {
          title: '1937 Underwood Cemetery Survey & Proposed Thornton Maiden Name',
          text: 'The 1937 Salemburg cemetery survey confirms Sarah Underwood as wife of Thomas Underwood (d. May 1849) with daughter Eleanor; her maiden surname Thornton and parentage under Thomas Thornton await the full 1806 will text and 1783 Johnston County marriage bond.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-underwood-1937-cemetery-survey.jpg',
          thumb: 'sources/thumbs/thomas-underwood-1937-cemetery-survey.jpg',
          title: 'Underwood Cemetery — 1937 NC Historical Records Survey (Thomas d. 1803 & Sarah d. 1849)',
          year: 1937,
          type: 'vital',
          citation: 'North Carolina Historical Records Survey — Sampson County Cemetery Records (1937, FamilySearch)',
          notes: 'Survey lists Thomas, his wife Sarah and their daughter Eleanor. It supplies neither a maiden name for Sarah nor names of other children.'
        }
      ],
      chartNotes:
        'The survey gives no maiden name or birth date. The Thornton probate minute does not name Sally. The proposed link to Thomas Thornton is unresolved.',
      nextLookups: ['Retrieve the will presented by Benjamin Thornton and compare its beneficiaries with a Thomas Underwood marriage bond and estate division.'],
      sources: [
        { label: 'FamilySearch — Underwood Cemetery 1937 NC Historical Records Survey (ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QHV-13RK-Y35H' },
        { label: 'FamilySearch — Sampson County Court Minutes (Thomas Thornton Probate, Aug. 1806 ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSK7-TS1X-F' },
        { label: 'FamilySearch — Johnston County, NC Marriage Bonds (Mar. 10, 1783)', url: 'https://www.familysearch.org/' }
      ]
    },

    // =========================================================================
    // GEN 9 — 7× Great-Grandparents
    // =========================================================================
    {
      id: 'john-herring-jr',
      name: 'John Herring Jr.',
      dates: 'c. 1701 – by Apr. 1774',
      birthYear: 1701,
      deathYear: 1774,
      birthPlace: 'Unconfirmed (Virginia proposed)',
      deathPlace: 'New Hanover County, NC',
      branch: 'herring',
      generation: 9,
      status: 'strong-lead',
      tagline: 'New Hanover planter whose 1773 will names two sons and two daughters',
      summary:
        'The will dated October 23, 1773 names wife Rebecca, children Richard, Sarah, Martha and John, and makes son John sole executor. The typescript records probate in April Court 1774.',
      tidbits: [
        {
          title: 'October 23, 1773 New Hanover County Will (Proved April Court 1774)',
          text: 'The digitized New Hanover County will typescript names planter John Herring (without a "Jr." suffix), wife Rebecca Herring (lifetime maintenance, deferring estate division while she survived), sons Richard and sole executor John, and daughters Sarah Treadwell and Martha Hawes.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/john-herring-1773-nc-will.jpg',
          thumb: 'sources/thumbs/john-herring-1773-nc-will.jpg',
          title: 'John Herring — Oct. 23, 1773 / April 1774 Last Will & Testament (New Hanover Co., NC)',
          year: 1774,
          type: 'probate',
          citation: 'North Carolina, Wills and Probate Records — New Hanover County (Oct. 23, 1773 / Apr. 1774, FamilySearch)',
          notes: 'Typed copy naming a son Richard. The testator’s son John is the sole executor.'
        }
      ],
      chartNotes:
        'The testator appears as John Herring without a suffix. The Virginia origin and identification as Jr. remain provisional. Probate gives an upper bound on death.',
      nextLookups: ['Compare the original New Hanover probate file and land grants for John with the named executor and witnesses.'],
      sources: [
        { label: 'FamilySearch — John Herring Last Will & Testament (Oct. 23, 1773 / Apr. 1774, ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QHJ-1QMB-X99M' },
        { label: 'North Carolina State Archives — New Hanover County Wills (1773/1774)', url: 'https://archives.ncdcr.gov/' },
        { label: 'FamilySearch — Colonial Bertie, Craven & New Hanover County, NC Deeds', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'rebecca-loftin',
      name: 'Rebecca (Loftin) Herring',
      maidenName: 'Loftin',
      dates: 'c. 1706 – c. 1778',
      birthYear: 1706,
      deathYear: 1778,
      birthPlace: 'Craven County, NC',
      deathPlace: 'North Carolina',
      branch: 'herring',
      generation: 9,
      status: 'strong-lead',
      tagline: 'Rebecca Herring, wife named in the 1773 will',
      summary:
        'The testator provided lifetime maintenance for Rebecca and delayed division of the estate if she survived him.',
      tidbits: [
        {
          title: 'Lifetime Provision in John Herring’s 1773/1774 Will',
          text: 'Named "Rebecca Herring" in John Herring’s October 23, 1773 New Hanover County will with lifetime maintenance and deferred estate division; her proposed maiden surname Loftin and maternal link to Richard await Craven/New Hanover probate proof.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/john-herring-1773-nc-will.jpg',
          thumb: 'sources/thumbs/john-herring-1773-nc-will.jpg',
          title: 'John Herring — Oct. 23, 1773 / April 1774 Last Will & Testament (New Hanover Co., NC)',
          year: 1774,
          type: 'probate',
          citation: 'North Carolina, Wills and Probate Records — New Hanover County (Oct. 23, 1773 / Apr. 1774, FamilySearch)',
          notes: 'Typed copy naming a son Richard. The testator’s son John is the sole executor.'
        }
      ],
      chartNotes:
        'The will provides no maiden name, parents or explicit statement that she was Richard’s mother. Loftin is a proposed identification.',
      nextLookups: [
        'Review Craven County colonial probate records for father Cornelius Loftin for future Gen 10 expansion.'
      ],
      sources: [
        { label: 'FamilySearch — John Herring Last Will & Testament (Oct. 23, 1773 / Apr. 1774, ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QHJ-1QMB-X99M' },
        { label: 'FamilySearch — Colonial Craven & New Hanover County, NC Records', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'thomas-thornton-ii',
      name: 'Thomas Thornton II',
      dates: 'c. 1735 – bef. Aug. 1806',
      birthYear: 1735,
      deathYear: 1806,
      birthPlace: 'North Carolina',
      deathPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 9,
      status: 'strong-lead',
      tagline: 'Two Sampson County records for men named Thomas Thornton',
      summary:
        'The 1798 deed names Thomas Thornton Junior as grantee. Benjamin Thornton presented a will for a deceased Thomas Thornton in a separate court minute.',
      tidbits: [
        {
          title: '1798 Blackman Deed ("Junior") & August 1806 Probate Minute',
          text: 'Saved Sampson County microfilm captures both Joseph Blackman’s January 16, 1798 conveyance of 166 acres (86 + 80 acres, £260 specie) to "Thomas Thornton Junior" and a court minute (cited August Term 1806) showing Benjamin Thornton presenting the will of "Thomas Thornton Dec’d" — retrieving the original will text is needed to verify heir "Sally Underwood" and the 1784 founding commissioner link.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-thornton-1806-probate-minute.jpg',
          thumb: 'sources/thumbs/thomas-thornton-1806-probate-minute.jpg',
          title: 'Thomas Thornton Will Probate — Aug. 1806 Sampson County Court Minutes',
          year: 1806,
          type: 'probate',
          citation: 'Sampson County, NC Court of Pleas and Quarter Sessions Minutes, August Term 1806 (FamilySearch)',
          notes: 'Benjamin Thornton presented the will of Thomas Thornton. Neither a list of heirs nor an express qualification of Benjamin appears in this passage.'
        },
        {
          file: 'sources/thomas-thornton-1798-sampson-deed.jpg',
          thumb: 'sources/thumbs/thomas-thornton-1798-sampson-deed.jpg',
          title: 'Joseph Blackman to Thomas Thornton Jr. — Jan. 16, 1798 Sampson Co., NC Deed',
          year: 1798,
          type: 'deed',
          citation: 'Sampson County, NC Deed Records, Jan. 16, 1798 (FamilySearch)',
          notes: 'January 16 is the instrument date. The deed was proved in February and registered in November. The grantee’s identity remains open.'
        }
      ],
      chartNotes:
        'Neither record establishes that the grantee, the testator and the proposed 1784 commissioner were one man. The minute names no daughter.',
      nextLookups: ['Retrieve the will and estate sale and trace the two Blackman parcels in later conveyances.'],
      sources: [
        { label: 'FamilySearch — Sampson County Court Minutes (Thomas Thornton Probate, Aug. 1806 ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSK7-TS1X-F' },
        { label: 'FamilySearch — Joseph Blackman to Thomas Thornton Jr. Deed (Jan. 16, 1798 ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-L98P-FS4T' },
        { label: 'Documenting the American South — State Records of NC (1784 Act Establishing Sampson County)', url: 'https://docsouth.unc.edu/csr/' }
      ]
    }
  ];

  // ===========================================================================
  // ARCHIVAL COMPUTER-PRINT TRANSCRIPTS & SOURCE URLS (All 57 Bryant/Herring Scans)
  // Structured field abstracts & government-record transcriptions for Typed Print
  // ===========================================================================
  const BRYANT_HERRING_TRANSCRIPTS = {
    'fred-bryant-jr-1941-toronto-telegram.jpg': {
      transcript: [
        '### EVENING TELEGRAM • APRIL 12, 1941, P. 9',
        'Occasion: Birthday dance',
        'People named: Fred Bryant Jr. and Miss Isobel Ainslie'
      ].join('\n')
    },
    'fred-bryant-jr-1944-omaha-crash.jpg': {
      transcript: [
        '### MORNING WORLD-HERALD • OMAHA, JULY 25, 1944, P. 10',
        'Column: Omaha News at a Glance — Test Pilot in Car Crash',
        'Subject: Frederic M. Bryant, Jr., 40',
        'Residence: 5113½ Cuming Street, Omaha',
        'Role: Chief test pilot at the Martin-Nebraska bomber plant',
        'Incident: Injured in auto collision at Military Avenue and Saddle Creek Road en route to the plant (other driver William V. Wray uninjured)'
      ].join('\n')
    },
    'fred-bryant-jr-1985-enola-gay-reunion.jpg': {
      transcript: [
        '### THE SUN NEWS • MYRTLE BEACH, JUNE 20, 1985, P. 4-A',
        'Headline: Test crew for B-29 airplane used in Hiroshima bombing to meet here',
        'Subject: Fred Bryant, 81, of Murrells Inlet (shown center, second row in civilian clothes in the 1945 Martin-Nebraska flight test crew photo before the Enola Gay)',
        'Education reported: One year at Clemson (left Brooks Field, Texas after soloing because two years of college were required — corroborated by 1940 C-1 and 1950 C 1 census entries)',
        'Pre-Omaha work: Marion post office, Camden ice and fuel business, personal WWI biplane, and two years as RCAF civilian contract chief test pilot and operations manager in Canada',
        'Reunion: Martin-Nebraska crew gathering at St. John’s Inn, Myrtle Beach; Bryant planning a flying memoir'
      ].join('\n')
    },
    'fred-bryant-jr-1988-florence-feature.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/985337243/',
      transcript: [
        '### FLORENCE MORNING NEWS • JUNE 19, 1988',
        'Subject: Fred Bryant and a B-29 photograph',
        'Age reported: 82 [conflicts with the draft card]',
        'Education: One year at Clemson reported [corroborated by 1940 C-1 and 1950 C 1 census entries]',
        '[Only the opening page is saved.]'
      ].join('\n')
    },
    'fred-bryant-jr-1990-sunnews-obit.jpg': {
      transcript: [
        '### THE SUN-NEWS • MYRTLE BEACH, OCT. 21, 1990, P. 38',
        'Deceased: Frederic Morse Bryant Jr.',
        'Death: Oct. 20, 1990, Murrells Inlet, Georgetown County, S.C.',
        'Education reported: Enrolled at Clemson University in 1923 on a scholarship and left college early [consistent with 1940 C-1 and 1950 C 1 censuses]',
        'Career: WWII chief test pilot at Glenn L. Martin Co.',
        'Burial: Rose Hill Cemetery, Marion, S.C.'
      ].join('\n')
    },
    'fred-bryant-jr-1990-state-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/751987847/?article=de1910aa-1f04-4557-9745-db717759e38b',
      transcript: [
        '### THE STATE • COLUMBIA, OCT. 21, 1990, P. 4-B',
        'Headline: Frederick M. Bryant Jr., pilot, tested Enola Gay',
        'Deceased: Frederic Morse Bryant Jr. (born Wilmington, N.C.; died Oct. 20, 1990, Murrells Inlet, S.C.)',
        'Education as printed: 1923 graduate of Clemson University [conflicts with Sun-News 1985/1990, Florence 1988, and 1940 C-1 / 1950 C 1 censuses reporting one year of college]',
        'Career and book: Glenn L. Martin Co. test pilot who tested B-29 bombers including the Enola Gay; author of "Memoirs of a Test Pilot"',
        'Burial: Rose Hill Cemetery, Marion, S.C.'
      ].join('\n')
    },
    'fred-bryant-jr-1942-wwii-draft.jpg': {
      transcript: [
        '### REGISTRATION CARD',
        'Serial number: T 1570',
        'Order number: T 11,027-A',
        'Name as entered: Frederick Morse Bryant Jr.',
        'Residence: Marion, Marion County, S.C.',
        'Age: 38',
        'Date of birth: April 7, 1904',
        'Birthplace: Wilmington, North Carolina',
        'Contact: J. Edward Bryant, Marion, S.C.',
        'Employer: North Umberland Air Observer School, Chatham, New Brunswick, Canada',
        'Signature: Frederic Morse Bryant Jr.',
        'Margin: Flight operations manager and chief test pilot, Glenn L. Martin, Omaha [dated 6-9-43]'
      ].join('\n')
    },
    'bryant-wooten-1929-sc-marriage.jpg': {
      transcript: [
        '### KERSHAW COUNTY • FILE 6685',
        'Groom: F. M. Bryant Jr., 25, Camden',
        'Bride: Martha I. Wooten, 23, Florence',
        'License issued: October 31, 1929',
        'Date of marriage: November 9, 1929',
        'Returned: November 12, 1929'
      ].join('\n')
    },
    'fred-bryant-jr-1930-census.jpg': {
      transcript: [
        '### CAMDEN • 1930',
        'Lines: 9–10',
        'Head: Frederic M. Bryant, 25, South Carolina, coal dealer',
        'Wife: Martha I., 23, North Carolina',
        '[No suffix, maiden name or marriage date shown.]'
      ].join('\n')
    },
    'fred-bryant-jr-1940-census.jpg': {
      transcript: [
        '### CAMDEN • 1940',
        'Address: 1518 Fair Street',
        'Lines: 55–59',
        'Head: Fred Bryant, 36, operator, own coal yard, education C-1 [one year of college]',
        'Wife: Inez, 33, education C-2 [two years of college]',
        'Son: Fred Jr., 7 [suffix as entered]',
        'Daughter: Karen [written Karean/Korean], 1',
        'Lodger: John H. Wooten, 20, retail drug store salesman',
        'Birthplaces: South Carolina throughout'
      ].join('\n')
    },
    'fred-bryant-jr-1950-census.jpg': {
      transcript: [
        '### TOWSON • 1950',
        'Address: 908 Kingston Road [house number written over; sits in sequence 905–915]',
        'Lines: 5–8',
        'Head: Frederic, 46, Plumbing Salesman, income $4,900, education C 1 [one year of college]',
        'Wife: Inez W., 43',
        'Son: Frederic, 17',
        'Daughter: Karen A., 11'
      ].join('\n')
    },
    'inez-wooten-bryant-1998-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/172691248/',
      transcript: [
        '### THE BALTIMORE SUN • FEBRUARY 18, 1998, P. 24',
        'Headline: Inez W. Bryant, 91, homemaker',
        'Death: Jan. 30, 1998, of cancer at Pickersgill Retirement Home, Towson, age 91 (memorial service Feb. 3)',
        'Background: Born 1906 in Clarkton, N.C.; attended Univ. of South Carolina 2 yrs and taught 2 yrs before marrying Frederic M. Bryant Jr.',
        'Residences: Wartime Canada (Toronto & New Brunswick), Stoneleigh (Baltimore), retired in 1970s to Murrells Inlet, S.C., returned to Baltimore after husband died in 1990',
        'Societies: DAR, Chicora Chapter Colonial Dames XVII Century, Magna Carta Dames, Waccamaw Garden Club; painted landscapes',
        'Survivors: Son Frederic M. Bryant III (Ruxton), daughter Karen Prelip (Murrells Inlet, S.C.), sister Sara W. Knight (Raleigh, N.C.), brother ret. Lt. Col. John H. Wooten III (Port Republic), 5 grandchildren, 11 great-grandchildren'
      ].join('\n')
    },
    'martha-wooten-bryant-1929-state-wedding.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/748540172/',
      transcript: [
        '### THE STATE (COLUMBIA, SC) • MONDAY, NOVEMBER 18, 1929, P. 3',
        'Headline: Wooten—Bryant. (Special to The State — Kershaw, Nov. 17)',
        'Couple: Miss Martha Inez Wooten of Florence & Frederick Morse Bryant, Jr., of Marion and Camden',
        'Ceremony: High noon Saturday [Nov. 16, 1929; compare Nov. 9 marriage return], Rev. G. P. Watson of Camden officiating, at the home of Dr. and Mrs. W. C. McDowell (bride’s aunt and uncle)',
        'Honeymoon & home: Motor trip to Asheville, N.C., returning to live at Camden',
        'Out-of-town guests named: Mrs. F. M. Bryant, Sr. (mother of the bridegroom), Mrs. W. M. Foxworth (grandmother of the bridegroom), Mrs. S. C. Miles (aunt of the bridegroom), J. Edward and Ralph Bryant (all of Marion), Miss Sara Wooten (Guyton, Ga.), Miss Esther DeLoache (Camden), Mrs. T. B. McDowell (Augusta, Ga.), Mrs. Noel Johnson (Florence)'
      ].join('\n')
    },
    'rustin-bryant-2010-sun-lacrosse.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/252375884/',
      transcript: [
        '### THE BALTIMORE SUN • THURSDAY, JUNE 10, 2010, P. D6 (VARSITY SPRING ALL-METRO)',
        'Headline: Boys lacrosse — PLAYER OF THE YEAR: Rustin Bryant (Hereford, senior, attack)',
        'Photo: Portrait by Gene Sweeney Jr. / Baltimore Sun',
        'Highlights: State-record 7 goals in Hereford’s 13–9 win over River Hill for its 3rd straight Class 3A-2A state title; 72 goals & 44 assists senior year (129 goals, 72 assists career); 54–4 varsity record with 3 state championships (13 goals in state title wins); committed to play lacrosse at the University of Maryland'
      ].join('\n')
    },
    'fred-bryant-iii-1955-sun-engagement.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/374904576/',
      transcript: [
        '### THE BALTIMORE SUN • SUNDAY, JULY 17, 1955, SEC. B, P. 16 (P. 106)',
        'Headline: Betrothed To Mr. Bryant',
        'Announcement: Mr. and Mrs. Odie B. Herring of Towson announce the engagement of daughter Miss Mary Herring to Frederic Morse Bryant 3d, son of Mr. and Mrs. Frederic M. Bryant, Jr. of Stoneleigh',
        'Education: Miss Herring graduated from Woman’s College of the University of North Carolina (Phi Beta Kappa); Mr. Bryant attended Washington and Lee University (Phi Gamma Delta) and is studying at the University of Maryland'
      ].join('\n')
    },
    'alan-m-rose-2019-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/555842658/',
      transcript: [
        '### THE BALTIMORE SUN • SATURDAY, APRIL 20, 2019, P. A8',
        'Headline: Alan M. Rose — Roman Catholic deacon and prison chaplain brought hope to the incarcerated, also was a college English professor (By Frederick N. Rasmussen; includes portrait photo)',
        'Death: Sunday [Apr. 14, 2019] of cancer at Gilchrist Center Towson, age 88 (resident of Oak Crest Retirement Community, Parkville, since 2015); born Chicago (parents Alvin & Anita Rose)',
        'Career: U.S. Navy (1950–54), Johns Hopkins B.A. 1956 (Phi Beta Kappa), Columbia M.A./Ph.D.; U.S. Naval Academy faculty (1958–68) and fencing coach at St. John’s College in Annapolis; Frostburg State prof (1968–89)',
        'Ministry: Ordained permanent deacon 1989; prison chaplain at Md. State Penitentiary & Patuxent; mentored death-row inmate and future DNA exoneree Kirk N. Bloodsworth and brought him into the Catholic Church',
        'Family: Married 66 years to Abbie Herring Rose ("lived at Sleepy Acres, once the home of Odie Boone Herring, on Autumn Leaf Road in Towson, that dates to 1903"); survived by wife Abbie, son Scott Rose (Frederick, also a deacon), son Dean Rose (Pocatello, Idaho), brother Peter Rose (Durham, N.H.), and four grandchildren'
      ].join('\n')
    },
    'bud-herring-2015-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/263024783/',
      transcript: [
        '### THE BALTIMORE SUN • FRIDAY, DECEMBER 18, 2015, P. A16',
        'Headline: HERRING, Adrian "Bud" Deams',
        'Death: Dec. 16, 2015, of Whitehall; married 56 years to Ann (née Belz) Herring [newspaper misprints "beloved wife"]',
        'Survivors: Children Jennifer Herring Beeker (& Jeffrey), John (& Denise), David (& Mary), Christopher & Timothy Herring; sisters Abbie Rose (& Alan), Mary Bryant (& Fredric), Barbara Thompson (& Richard); six grandchildren & one great-grandchild',
        'Memorials: St. James’ Episcopal Church, 19200 York Road, Parkton, MD 21120'
      ].join('\n')
    },
    'barbara-herring-1961-sun-wedding.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/377631289/',
      transcript: [
        '### THE BALTIMORE SUN • SUNDAY, OCTOBER 15, 1961, SEC. B, P. 26 (P. 90)',
        'Headline: Miss Herring Is Wed',
        'Couple: Miss Barbara Jane Herring (dau. of Mr. & Mrs. Odie B. Herring, Towson) & Owen Richard Thompson (son of Mr. & Mrs. Owen P. Thompson, Canton, Mass.)',
        'Ceremony: Sept. 23 [1961], Providence Methodist Church, Rev. James P. Archibald officiating',
        'Bridal party: Sister Mrs. Frederick M. Bryant (matron of honor), Alfred Woodward (best man), brother Adrian Herring & John Goodyear (ushers)'
      ].join('\n')
    },
    'malcolm-m-bryant-2000-sunnews-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/809165937/',
      transcript: [
        '### THE SUN NEWS (MYRTLE BEACH, SC) • MONDAY, DECEMBER 11, 2000, P. 29 (9C)',
        'Headline: MURRELLS INLET — Malcolm M. Bryant',
        'Subject: Retired Army Maj. Malcolm McMillan "Mac" Bryant, 95, died Saturday Dec. 9, 2000 at home',
        'Birth & parents: Born July 14, 1905 in Wilmington, N.C., son of late Fred M. & Lillie McMillan Bryant',
        'Military: Retired from U.S. Army in 1959 after service in North Africa, Italy, Germany, and Korea; VFW Post 1042, past president Retired Officers Assn., Belin UMC',
        'Survivors: Sons Malcolm M. Jr. (Albuquerque) & Benjamin D. (West Palm Beach) from 56-yr marriage to late Catherine DeLoache of Camden; 2nd wife of 15 yrs Margaret McKenzie Harris Bryant; [5 stepchildren, listed as a daughter & four sons]; brother Franklin D. Bryant (Murrells Inlet); graveside inurnment Belin Cemetery'
      ].join('\n')
    },
    'mary-pride-herring-1971-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/377249561/',
      transcript: [
        '### THE BALTIMORE SUN • TUESDAY, MARCH 30, 1971, P. C10 (P. 34)',
        'Headline: HERRING',
        'Subject: Mary P. Herring, died March 28, 1971; beloved wife of Odie B. Herring',
        'Children: Mrs. Abbie Rose (Frostburg, Md.), Mrs. Fred M. Bryant, 3d (Ruxton, Md.), Mr. Adrian D. Herring (White Hall, Md.), and Mrs. Owen R. Thompson (Tucson, Ariz.)',
        'Service & burial: Providence United Methodist Church (Providence Rd. at Seminary Ave.), Tuesday 1 p.m.; interment Dulaney Valley Memorial Gardens'
      ].join('\n')
    },
    'janie-herring-fisher-1999-fayetteville-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1390462086/',
      transcript: [
        '### THE FAYETTEVILLE OBSERVER-TIMES (NC) • WEDNESDAY, APRIL 14, 1999, P. 4B (P. 18)',
        'Headline: Mrs. Janie H. Fisher',
        'Subject: Mrs. Janie Herring Fisher, 96, of 313 E. Roseboro St., Roseboro, died Tuesday [Apr. 13, 1999] at Sampson Regional Medical Center, Clinton',
        'Career & church: Roseboro United Methodist Church; worked in real estate and farming',
        'Survivors: Daughter Iris F. Goodwin (Roseboro), son Lenon H. Fisher (Roseboro), sister Isoline H. Griffin (Clinton), 5 grandchildren, 6 great-grandchildren; burial Roseboro Cemetery'
      ].join('\n')
    },
    'isoline-herring-griffin-2011-fayetteville-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1393692826/',
      transcript: [
        '### THE FAYETTEVILLE OBSERVER (NC) • MONDAY, MARCH 7, 2011, P. 5B (P. 13)',
        'Headline: Adrian H. Griffin',
        'Subject: Mrs. Adrian Isoline Herring Griffin, 104, of 2550 Roseboro Highway, Clinton, died Sunday March 6, 2011',
        'Survivors & burial: Son Jack, 4 grandchildren, 4 great-grandchildren; Royal-Hall Funeral Home, private graveside service at Clinton Cemetery'
      ].join('\n')
    },
    'rufus-herring-1945-fayetteville-moh.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1385726460/',
      transcript: [
        '### THE FAYETTEVILLE OBSERVER (NC) • THURSDAY, SEPTEMBER 6, 1945, P. 1',
        'Headline: Navy Awards Rufus Herring Medal Of Honor (AP dispatch, Washington, Sept. 6)',
        'Action: Lieut. Rufus G. Herring of Roseboro, N.C., commanding rocket gunboat LCI(G) 449 two days before the Iwo Jima landings, held his disabled, burning vessel in position despite critical wounds — propping himself against empty shell cases at the helm to rally his crew; Presidential Unit Citation also awarded to LCI(G) Group 8'
      ].join('\n')
    },
    'rufus-herring-1996-newsobserver-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/656863173/',
      transcript: [
        '### THE NEWS AND OBSERVER (RALEIGH, NC) • THURSDAY, FEBRUARY 1, 1996, P. 6B (P. 20)',
        'Headline: R. GEDDIE HERRING (with portrait photo)',
        'Subject: R. Geddie Herring, 74, of Roseboro — North Carolina’s only Naval Medal of Honor recipient — died Jan. 31, 1996; born June 11, 1921 in Roseboro, son of late Susan Geddie Herring and Troy I. Herring',
        'Military & career: Roseboro HS, Davidson College B.S. ’42, Ensign commanding LCI 449 in Central Pacific; awarded Medal of Honor by President Truman in 1945 (1 of 35 WWII Navy recipients, only officer at Iwo Jima); married Navy Nurse Lt. Virginia Lee Higgs while convalescing; disability discharge 1947; Roseboro business & civic leader, Sampson County Board of Education chair, National Guard Armory named in his honor Oct. 1995, Order of the Long Leaf Pine Jan. 1996',
        'Survivors: Wife Virginia Lee, daughter Martha Susan (Kinston), sons Geddie Maxwell & Stanley Bruce (Raleigh), grandson Geddie Maxwell II, five nephews (preceded by infant daughter Virginia Elaine)'
      ].join('\n')
    },
    'rosa-myrtle-herring-1966-fayetteville-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1390829570/',
      transcript: [
        '### THE FAYETTEVILLE OBSERVER (NC) • MONDAY, DECEMBER 12, 1966, P. 10B (P. 26)',
        'Dateline: ROSEBORO [MRS. MYRTLE H. HERRING]',
        'Subject: Mrs. Myrtle H. Herring, 90, of Roseboro, died Sunday [Dec. 11, 1966]; Roseboro Methodist Church, Order of Eastern Star; burial Roseboro Cemetery',
        'Survivors: Daughters Mrs. Janie Fisher (Roseboro) & Mrs. Isolene Griffin (Rt. 1, Clinton); son Oddie Boone Herring (Towson, Md.); sisters Mrs. Anna Matthews (Roseboro) & Mrs. Lossie Fisher (Clinton); brother Hannibal Herring (Monroe); eight grandchildren'
      ].join('\n')
    },
    'troy-isaiah-herring-1935-fayetteville-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1387887424/',
      transcript: [
        '### THE FAYETTEVILLE OBSERVER (NC) • WEDNESDAY, OCTOBER 23, 1935, P. 1',
        'Headline: TROY I. HERRING DIES REIDSVILLE — Was One of Sampson County’s Most Prominent Citizens',
        'Subject: Died around midnight [Oct. 22, 1935] in a Reidsville hospital after a heart attack while visiting relatives; Roseboro Masonic Lodge No. 585, Rotary Club, farming, cotton ginning and other businesses',
        'Survivors: Widow, two sons Troy Marvin and Geddie Herring, and five sisters — Misses Vera [Vara], Jean [Eugenia] and Mary Bell Herring and Mrs. J. Henry Highsmith (Raleigh), and Mrs. Jim Sloo (Memphis, Tenn.)'
      ].join('\n')
    },
    'troy-isaiah-herring-1935-newsobserver-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/651300710/',
      transcript: [
        '### THE NEWS AND OBSERVER (RALEIGH, NC) • THURSDAY, OCTOBER 24, 1935, P. 2',
        'Headline: DEATHS and FUNERALS — TROY I. HERRING.',
        'Subject: Troy I. Herring, 52, of Roseboro, died in Memorial Hospital, Reidsville after a heart attack; Sampson County native educated at Newton Grove Academy and State College; successful banker, lumberman, civic leader, Roseboro Methodist Church',
        'Survivors: Widow, two sons Troy Marvin and Rufus Geddie Herring, and five sisters (Mrs. J. Henry Highsmith, Miss Vara Herring, Miss Eugenia Herring, Miss Mary Belle Herring of Raleigh, and Mrs. Jame [James] B. Sloo of Memphis)'
      ].join('\n')
    },
    'rufus-k-herring-1931-fayetteville-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1389252312/',
      transcript: [
        '### THE FAYETTEVILLE OBSERVER (NC) • SATURDAY, MARCH 28, 1931, P. 2 (ROSEBORO NEWS)',
        'Headline: R. K. Herring Dies In California',
        'Subject: R. K. [Rufus King] Herring died Thursday [Mar. 19, 1931] in a government hospital in San Francisco, Calif. after a two-year battle with cancer; funeral Roseboro Methodist Church, burial Roseboro Cemetery',
        'Genealogical bridge: Survived by wife Gladys Jerome, son Rufus Jr., "one brother, Troy I. Herring of Roseboro," and the exact same five sisters — Misses Vara, Eugenia, and Mary Bell Herring, Mrs. J. H. Highsmith (Raleigh), and Mrs. Jim Sloo (Memphis, Tenn.)'
      ].join('\n')
    },
    'ralph-sherwood-bryant-portrait.jpg': {
      transcript: [
        '### PORTRAIT',
        'Description: Man in uniform with collar insignia.',
        '[Attributed to Ralph Sherwood Bryant. No visible caption or date.]'
      ].join('\n')
    },
    'ralph-bryant-1944-state-memorial.jpg': {
      transcript: [
        '### THE STATE • MARION DISPATCH, MAY 26',
        'Subject: Capt. Ralph S. Bryant, 28, lost April 29 on a bombing mission over Germany',
        'Service announced: Sunday, May 28 at 5 p.m., Methodist church in Marion',
        'Scheduled speakers: Maj. Harold E. Keller of Shaw Field and the Rev. B. L. Knight, pastor'
      ].join('\n')
    },
    'ralph-bryant-1946-wofford-memorial.jpg': {
      transcript: [
        '### FLORENCE MORNING NEWS • FEB. 23, 1946, P. 4',
        'Headline: Wofford Honors Marion County Men Who Died',
        'Entry: Ralph Sherwood Bryant, class of ’37',
        '[Near the bottom of the center column, above the oil advertisement.]'
      ].join('\n')
    },
    'ralph-bryant-macr5473-p2-cover.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### MISSING AIR CREW REPORT 5473 • FORM PAGE 1',
        'Organization: Eighth Air Force, 389th Group, 564th Squadron',
        'Departure: AAF 114, APO 558',
        'Destination: Berlin, Germany',
        'Mission: Operational',
        'Date: 29 April 1944',
        'Last known position: Off the coast of England (30 miles)',
        'Cause of loss: Details not available',
        'Aircraft: B-24 H, AAF serial 41-28784',
        'Engines: R 1830-43',
        'Installed weapons: Browning 50 Cal.',
        'Casualty classification: Battle casualty'
      ].join('\n')
    },
    'ralph-bryant-macr5473-p3-crew.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### MISSING AIR CREW REPORT 5473 • CREW',
        'Crew: 12',
        'Command: Bryant, Ralph S., Capt, O-437192 (KIA) [killed in action; handwritten "466 Bm Gp" beside serial bridges to his ABMC 786th BS / 466th BG card]',
        'Pilot: Locke, Alfred H., 1st Lt.',
        'Co-pilot: Self, Errol A., 1st Lt.',
        'Navigator: Hortenstine, John W., 1st Lt.',
        'Additional crew: Reed, Kenneth O., 1st Lt. and Bloznelis, John D., 2d Lt.',
        '### LAST KNOWLEDGE OF AIRCRAFT',
        'Witness: Hortenstine, John W., O-673077',
        '> Was on ship when it crashed.',
        'Report date: 26 May 1944',
        'Preparing officer: John P. Cuff, 1st Lt., Air Corps'
      ].join('\n')
    },
    'ralph-bryant-macr5473-p4-eyewitness.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### EYEWITNESS ACCOUNT OF CRASH OF A/C 41-28784',
        'Date: [29 April 1944 per cover]',
        'Interview: Lt. John P. Cuff with 1st Lt. Hortenstine',
        '> Generator trouble developed soon after take off. The entire electrical system was impaired. The heating system in the flying suits were useless.',
        '> Over the target an engine was knocked out by flak, and there was other battle damage. The ship led the formation over the target, but dropped out on the return trip.',
        '> A fuel reading revealed that fuel was low, so orders for ditching were carried out. The plane was ditched about [30 miles, handwritten correction] from the English coast.'
      ].join('\n')
    },
    'ralph-bryant-macr5473-p14-pathfinder.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### HQ 389TH BOMBARDMENT GROUP • 23 AUGUST 1944',
        'Subject: 1st Lt. Kenneth O. Reed, O-416197',
        'To: Commanding General, 2d Bomb Division',
        '### CORRESPONDENCE ABSTRACT',
        '- Reed transferred from the 448th Bomb Group on 4 April to the PFF Squadron (564th Bomb Sq) for Pathfinder navigator training.',
        '- Flying with the 466th Bomb Group on 29 April, his crew led the 96th Combat Bomb Wing to Berlin. Flak disabled an engine and a fuel leak developed.',
        '> As a result, the aircraft was forced to ditch in the Channel about 30 miles from the English coast.',
        '- Hortenstine reported Reed dead. Royal Marine Launch #498 picked up survivors within an hour. Reed remained officially missing.',
        'Aircraft number: 41-28784',
        'Pilot: 1st Lt. Alfred H. Locke, O-680460'
      ].join('\n')
    },
    'ralph-bryant-1944-abmc-interment.jpg': {
      sourceUrl: 'https://www.abmc.gov/',
      transcript: [
        '### HEADSTONE INSCRIPTION AND INTERMENT RECORD',
        'Name: Ralph S. Bryant',
        'Rank and unit: Capt, 786 Bomb Sq, 466 Bomb Gp (H) [Heavy]',
        'State: Georgia',
        'Death: Apr 29 1944',
        'Service number: 0437192 [O-437192 on crew roster]',
        'Decorations: AM [Air Medal], SS [Silver Star], PH [Purple Heart]',
        'Permanent cemetery: Cambridge 1601, block A, row 5, grave 32',
        'Marker: Cross',
        'Temporary cemetery: 1615, block D, row 7, grave 24',
        'Next of kin: Mrs. Gleaves F. Bryant, 4115 North Henderson Road, Arlington, Virginia'
      ].join('\n')
    },
    'ralph-bryant-1940-census.jpg': {
      transcript: [
        '### 1940 CENSUS • MILLEDGEVILLE, BALDWIN COUNTY, GEORGIA',
        'Schedule: Georgia Military College, April 8, sheet 4A, line 10',
        'Name: Bryant, Ralph S.',
        'Age and marital status: 24, single',
        'Birthplace: Georgia',
        'Residence in 1935: Spartanburg, South Carolina',
        'Occupation: Teacher',
        'Industry: High School',
        '1939 earnings: $1,275 for 36 weeks'
      ].join('\n')
    },
    'odie-boone-herring-1982-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/225729252/?article=cc9eedcb-c170-41ad-a739-fe6e35107ef4',
      transcript: [
        '### BALTIMORE SUN • AUGUST 1, 1982',
        'Name: Odie B. Herring',
        'Age: 78',
        'Death: Wednesday, Greater Baltimore Medical Center',
        'Birthplace as printed: Sampson County, South Carolina [compare the draft card, Clinton, North Carolina]',
        'Marriage: 1929. His wife died in 1971.',
        '[No birth date or interment in this clipping.]'
      ].join('\n')
    },
    'odie-herring-1930-census.jpg': {
      transcript: [
        '### 1930 • ROSEBORO',
        'Lines: 92–93',
        'Head: Odie Boone Herring, 25, North Carolina',
        'Wife: Mary Pride, 22, North Carolina'
      ].join('\n')
    },
    'odie-herring-1940-census.jpg': {
      transcript: [
        '### 1940 • BALTIMORE COUNTY, DISTRICT 9',
        'Road: Providence Road',
        'Lines: 51–55',
        'Head: Odie, 36, North Carolina, sales manager, used trucks',
        'Wife: Mary, 32, North Carolina',
        'Children: Abbie 9, Mary 6 and Adrian 3, born in Maryland'
      ].join('\n')
    },
    'odie-herring-1942-wwii-draft.jpg': {
      transcript: [
        '### REGISTRATION CARD',
        'Serial: T 717',
        'Name: Odie Boon Herring',
        'Residence: Providence Rd. next to Guy’s Store, Towson, Maryland',
        'Birth: April 6, 1904, Clinton, North Carolina',
        'Age: 38',
        'Contact: [William?] Guy, Providence Rd., Towson',
        'Employer: Jarman Motors Inc.',
        'Business: 301 W. 29th St., Baltimore, Md.',
        'Signature: Odie B. Herring'
      ].join('\n')
    },
    'odie-herring-1950-census.jpg': {
      transcript: [
        '### CREW LEADER’S PRACTICE SHEET • MARCH 11, 1950',
        'District: 3-113, sheet 20, lines 13–18',
        'Address: Providence Road, Box 26',
        'Head: O. B., 45, Auto Dealer — Automobiles',
        'Wife: Mary P., 42',
        'Children: Abbie R. 19, Mary M. 16, Adrien D. 13, Barbara J. 8'
      ].join('\n')
    },
    'mary-pride-harris-1907-nc-birth.jpg': {
      transcript: [
        '### SAMPSON COUNTY • DELAYED BIRTH INDEX',
        'Book 13, p. 178: Mary Pride Harris, Oct. 6, 1907. Parent Avner Rose Harris.',
        'Book 13, p. 182: Odie Boone Herring, Apr. 6, 1904. Parent Adrian Herring.',
        'Township: [blank]'
      ].join('\n')
    },
    'rufus-herring-1945-moh-portrait.jpg': {
      transcript: [
        '### NEWS & OBSERVER • SEPTEMBER 6, PAGE 12',
        'Dispatch: Associated Press, Sept. 5',
        'Subject: Lt. Rufus G. Herring, LCI(G) 449',
        'Action: Two days before the invasion',
        '[The saved page does not include the Fayetteville report.]'
      ].join('\n')
    },
    'fred-bryant-i-1965-ajc-obit.jpg': {
      transcript: [
        '### ATLANTA OBITUARY',
        'Name: Fredric Morse Bryant',
        'Service: March 29, 1965, 11 a.m., Luthersville Cemetery',
        'Also named: Glenn Bryant and Mrs. Eva Stackhouse',
        '[No birth or death date appears here.]'
      ].join('\n')
    },
    'fred-bryant-i-1965-newnan-obit.jpg': {
      transcript: [
        '### NEWNAN NOTICE',
        'Name: Fredric Morse Bryant',
        'Reported birth: Nov. 17, 1880',
        'Death: Sunday, March 28 at home, aged 84',
        'Wife: Virginia'
      ].join('\n')
    },
    'fred-bryant-i-1900-census.jpg': {
      transcript: [
        '### 1900 CENSUS • LINE 2',
        'Name: Fred M. Bryant',
        'Relationship: Son',
        'Birth: November 1879',
        'Age and status: 20, single, at school'
      ].join('\n')
    },
    'fred-bryant-i-1910-census.jpg': {
      transcript: [
        '### 1910 • MARION TOWN',
        'Lines: 21–26',
        'Head: Fred M. Bryant, 30, farmer',
        'Wife: Lilly M., 33',
        'Marriage duration: 7 years',
        'Children living: 4',
        'Sons: Fred M. Jr. 6, Malcolm 4, James 2, John 1'
      ].join('\n')
    },
    'fred-bryant-i-1918-wwi-draft.jpg': {
      transcript: [
        '### WWI REGISTRATION • SEPTEMBER 12, 1918',
        'Name: Fred M. Bryant',
        'Birth: November 17, 1879',
        'Residence and work: Adrian, S.C., farming',
        'Nearest relative: Mrs. F. M. Bryant',
        'Board: Conway'
      ].join('\n')
    },
    'fred-bryant-i-1920-census.jpg': {
      transcript: [
        '### 1920 • CONWAY TOWNSHIP',
        'Lines: 65–72',
        'Head: Fred M., 40, farmer',
        'Wife: Lilly M., 42',
        'Sons: Frederick 15, Malcom 14, James 12, John 10, Richard 8, Ralph 4 [fraction unclear]',
        'Birthplaces: Richard and Ralph both Georgia'
      ].join('\n')
    },
    'lillie-mcmillan-bryant-1967-florence-obit.jpg': {
      transcript: [
        '### FLORENCE OBITUARY',
        'Name: Mrs. Lillie McMillan Bryant, 90',
        'Death: Tuesday morning at home',
        'Parents as printed: Major Sidney and Adeladia Sherwood McMillan',
        'Names in sons list: Fredrick and Macolm [as printed]',
        'Sister: Mrs. Cecil Miles of Marion',
        'Descendants: 14 grandchildren and 12 great-grandchildren'
      ].join('\n')
    },
    'lillie-bryant-1967-sc-death-cert.jpg': {
      transcript: [
        '### SOUTH CAROLINA • DEATH CERTIFICATE',
        'Name: Lillie McMillan Bryant',
        'Date of birth: December 31, 1876',
        'Date of death: June 27, 1967',
        'Marital status: Widowed',
        'Husband: Fred Bryant Sr.',
        'Father: Major Sidney McMillan',
        'Mother: Adelaide Sherwood',
        'Informant: J. Edward Bryant',
        'Burial: Rose Hill, June 28, 1967'
      ].join('\n')
    },
    'lillie-mcmillan-1880-census.jpg': {
      transcript: [
        '### 1880 • ROWELL TOWNSHIP, MARION COUNTY',
        'Page: 5, line 5, continuation',
        'Entry: L Stokes, daughter, 3, South Carolina',
        'Parents’ birthplaces: South Carolina and North Carolina',
        '[No surname or names of parents visible.]'
      ].join('\n')
    },
    'lillie-bryant-1930-census.jpg': {
      transcript: [
        '### MARION TOWN • 1930',
        'Lines: 25–29',
        'Head: Lilly McM. Bryant, 53, married, age 26 at first marriage',
        'Sons: Edward 22, Richard 18, Ralph 15, Frank 9',
        '### MILES HOUSEHOLD • LINE 23',
        'Adelaide McMillan: 90, widowed, mother-in-law, born North Carolina. Father born New York and mother New Jersey.'
      ].join('\n')
    },
    'adrian-herring-1880-census.jpg': {
      transcript: [
        '### CLINTON TOWNSHIP • 1880',
        'Lines: 33–41',
        'Head: O. L. Herring, 41, farmer',
        'Wife: Caroline, 41',
        'Line 40: Adrian, son, 4',
        'Birthplaces: North Carolina'
      ].join('\n')
    },
    'herring-herring-1900-nc-marriage.jpg': {
      transcript: [
        '### SAMPSON COUNTY • MARRIAGE REGISTER',
        'Groom: Adrian Herring, 24',
        'Bride: Myrtle Herring, 23',
        'Issued: September 14, 1900',
        'Date of marriage: September 19, 1900',
        'Place: J. B. Herring’s',
        'Officiant: Rev. A. B. Crumpler',
        'Witnesses: C. N. Herring, D. C. Williams, W. T. Herring'
      ].join('\n')
    },
    'rosa-myrtle-herring-1966-nc-death-cert.jpg': {
      transcript: [
        '### NORTH CAROLINA • DEATH CERTIFICATE 41749',
        'Name: Myrtle H. Herring',
        'Residence and death: N.C. Highway No. 242, Roseboro, Little Coharie, Sampson County',
        'Born: 10-26-1876, North Carolina',
        'Died: Dec. 11th, 1966, 3 p.m., age 90',
        'Occupation: Domestic',
        'Marital status: Widowed',
        'Husband: Adrian Herring',
        'Father: J. Boone Herring',
        'Mother: Emily Jane Underwood',
        'Informant: Mrs. Janie Fisher, Roseboro',
        'Cause: Recurrent cancer of the lower sigmoid and rectum',
        'Burial: Roseboro Cemetery, Dec. 13, 1966'
      ].join('\n')
    },
    'troy-isaiah-herring-1935-nc-death-cert.jpg': {
      transcript: [
        '### NORTH CAROLINA • DEATH CERTIFICATE 110',
        'Name: Mr Troy Isiah Herring [spelling on form]',
        'Residence: Roseboro, N.C.',
        'Born: 1883 [year appears overtyped], Sampson County, N.C.',
        'Age: 52',
        'Industry: Mills – Owner',
        'Father: R-T. Herring [initials as typed]',
        'Mother: D-Know [unknown]',
        'Died: Oct. 22, 1935 at 11 a.m., Memorial Hospital, Reidsville, Rockingham County',
        'Principal cause: Coronary thrombosis, onset Oct. 13',
        'Burial: Roseboro, Oct. 23, 1935'
      ].join('\n')
    },
    'marion-county-history-bryants-1902.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-99DX-4ZY',
      transcript: [
        '### A HISTORY OF MARION COUNTY • PP. 198–199',
        'Source: W. W. Sellers, 1902 [retrospective account]',
        '### BRYANTS • PAGE 198',
        '> Stephen Bryant was the father or grand-father of F. D. Bryant, Esq., of the Marion bar.',
        '- A later line calls Stephen the father of F. D. Bryant. William Bryant is described as a constable.',
        '> The writer is not reasonably certain that his account of the Bryant family is correct in every particular—it is, however, in accord with the information obtained.',
        '[The Watson family entry starts on page 199.]'
      ].join('\n')
    },
    'ferdinand-bryant-1880-census.jpg': {
      transcript: [
        '### MARION • JUNE 7, 1880',
        'Page: 13, lines 28–30',
        'Ferd. D. [?] Bryant: 31, lawyer, South Carolina',
        'M. Glennie: 19, keeping house, North Carolina',
        'Fred Morse: 6/12, South Carolina',
        'Relationship column: [blank]'
      ].join('\n')
    },
    'mary-morse-1870-census.jpg': {
      transcript: [
        '### HORRY COUNTY • JULY 23, 1870',
        'Page: 41, lines 34–36',
        'Children: Charles Moss 12, Henry 10, Glendora 8, all born in North Carolina',
        '[No Mary Glenn Morse named in these entries.]'
      ].join('\n')
    },
    'mary-morse-bryant-1948-sc-death-cert.jpg': {
      transcript: [
        '### SOUTH CAROLINA • STATE FILE 02032',
        'Name: Mrs. Mary Glenn Foxworth',
        'Residence: Main Street, Marion, S.C.',
        'Place of death: Clio, Marlboro County, S.C.',
        'Date of death: Feb. 5, 1948',
        'Birth: April 17, 1861, [town unclear], N.C.',
        'Age: 86 years, 9 months, 18 days',
        'Status: Widowed',
        'Spouse: William S. Foxworth',
        'Father: Thomas Mor[se?]',
        'Mother: Mary [Zimmerman?]',
        'Burial: Marion, S.C., Feb. 6, 1948'
      ].join('\n')
    },
    'joseph-boon-herring-cmsr-p2-muster.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### COMPANY MUSTER-IN AND DESCRIPTIVE ROLL • COPYIST’S CARD',
        'Name: Joseph B. Herring, Pvt.',
        'Company: Capt. Owen L. Chesnutt’s Company (Holmes Riflemen), 10 Regt North Carolina Inf. (Vols.)',
        'Roll dated: Fort Johnson, June 26, 1861',
        'Birthplace: Sampson, N.C.',
        'Description: Age 18, farmer, 5 feet 10 inches',
        'Enrolled: May 9, 1861 at Clinton by O. L. Chesnutt',
        'Oath signature as copied: J. B. Hering',
        'Mustered: June 18, 1861 at Fort Johnson for one year',
        '[The printed footnote identifies the later designation as Company F, 20th Regiment North Carolina Infantry.]'
      ].join('\n')
    },
    'joseph-boon-herring-cmsr-p20-gettysburg.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### GETTYSBURG • HOSPITAL REGISTER ABSTRACT',
        'Soldier: Herring, Boone',
        'Rank and unit: Pvt, Co. F, 20 Regt N.C.',
        'Register: Sick and wounded Confederates in and about Gettysburg after July 1–3, 1863',
        'Complaint: G. S. Heel [gunshot wound to heel]',
        'Sent to Gen. Hosp.: July 18 [year left incomplete]',
        'Reference: Pa. Reg. No. 557 (Gettysburg), page 9'
      ].join('\n')
    },
    'joseph-boon-herring-cmsr-p19-elmira-oath.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### ELMIRA • OATH OF ALLEGIANCE ABSTRACT',
        'Name: J. B. Herring',
        'Rank and unit: Private, 20 N.C.',
        'Oath: To the United States at Elmira, N.Y., June 23, 1865',
        'Residence: Warsaw, N.C.',
        'Complexion: Florid',
        'Hair: Dark',
        'Eyes: Hazel',
        'Height: 6 ft. 1½ in.',
        'Release: June 23, 1865, under General Orders No. 109 of June 6, 1865',
        'Reference: Roll 66, sheet 4'
      ].join('\n')
    },
    'joseph-boon-herring-1922-nc-death-cert.jpg': {
      transcript: [
        '### NORTH CAROLINA • DEATH REGISTER NO. 8',
        'Name: Joseph Boon Herring',
        'Residence and death: Roseboro, Sampson County',
        'Spouse: Emily Jane Herring',
        'Birth: Mar. 30, 1844, Sampson County',
        'Age recorded: 78 years, 3 months, 18 days',
        'Father: Joseph Herring',
        'Mother: Elizabeth McPhail',
        'Informant: Mrs. Myrtle Herring, Roseboro',
        'Death: July 17, 1922 at 11 p.m.',
        'Cause: No physician in attendance. Death described as sudden, rheumatism given as probable cause.',
        'Burial: McGee Church Cemetery, July 18, 1922'
      ].join('\n')
    },
    'emily-underwood-herring-1925-nc-death-cert.jpg': {
      transcript: [
        '### NORTH CAROLINA • SAMPSON COUNTY, REGISTER NO. 30',
        'Township: Honeycutt',
        'Name: Mrs. Emily Jane Herring',
        'Status: Widowed',
        'Spouse: J B Herring',
        'Birth: March 18, 1850, Sampson County',
        'Age: 75 years, 7 months, 20 days',
        'Occupation: At home',
        'Father: Jacob Underwood [surname runs into margin]',
        'Mother: Mary Jane Parker',
        'Informant: D. M. Herring, Clinton, N.C.',
        'Death: Nov. [8], 1925 [day faint in field 16, see attendance and last-seen entries in field 17]',
        'Cause: Diabetes with diabetic gangrene in foot',
        'Burial: McGee Cemetery, Nov. 9, 1925'
      ].join('\n')
    },
    'elizabeth-mcphail-herring-1913-obit.jpg': {
      transcript: [
        '### MORNING STAR • CLINTON DISPATCH, OCT. 15, 1913',
        'Headline: Mrs. Elizabeth Herring Dead at Home Near Clarkton, N. C.',
        'Reported birth: September 3, 1811 in Cumberland County',
        'Father: Duncan McPhail, described as a native of Scotland',
        'Husband: Joseph Herring',
        'Children: 11, seven surviving',
        'Reported death: Age 102 at the home of son-in-law W. J. Butler',
        'Burial planned: Next day, 11 a.m., family burial ground',
        '[The headline says Clarkton. The Clinton dispatch says “near here.”]'
      ].join('\n')
    },
    'elizabeth-mcphail-herring-1910-census.jpg': {
      transcript: [
        '### 1910 CENSUS • SAMPSON COUNTY, NORTH CAROLINA',
        'Township: Honeycutts',
        'Line 5: Herring, Elizabeth',
        'Relationship: Appears to read step mother',
        'Age and status: 98, widowed',
        'Children: 11 born, 6 living',
        'Birthplace: North Carolina',
        'Father’s birthplace: North Carolina [differs from the 1913 newspaper account]'
      ].join('\n')
    },
    'john-herring-1773-nc-will.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3QHJ-1QMB-X99M',
      transcript: [
        '### WILL OF JOHN HERRING • TYPESCRIPT',
        'Testator: John Herring, planter, New Hanover County, Province of North Carolina',
        'Date: 23 October 1773',
        'Probate: April Court 1774',
        '### FAMILY NAMED',
        'Wife: Rebecca Herring, maintenance for life',
        'Sons: Richard Herring and John Herring',
        'Daughters: Sarah Treadwell and Martha [H]awes',
        'Executor: Son John Herring',
        '### BEQUESTS',
        '- The document names enslaved people including Sally, Mary, Isac, Ben and Jack.',
        '- Division of the estate is deferred during Rebecca’s lifetime if she survives the testator.',
        '[No suffix for the testator, maiden name for Rebecca or identification of Richard’s mother.]'
      ].join('\n')
    },
    'thomas-underwood-1937-cemetery-survey.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3QHV-13RK-Y35H',
      transcript: [
        '### UNDERWOOD CEMETERY • SALEMBURG, SAMPSON COUNTY',
        'Source: Historical Records Survey of North Carolina, 1937, page 232',
        'Eleanor Underwood: Daughter of Thos. & Sarah Underwood, age 40',
        'Sarah Underwood: Wife of Thomas Underwood, died May [day blank] 1849',
        'Thomas Underwood: Died 4-4-1803, age 60',
        '[The birth fields are blank. Faint text from another page shows through.]'
      ].join('\n')
    },
    'thomas-thornton-1806-probate-minute.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSK7-TS1X-F',
      transcript: [
        '### COURT MINUTES • TOP LEFT',
        'Term: [August 1806 per citation, term heading outside this image]',
        '> Benjamin Thornton Produced to this Court the last will and Testament of Thomas Thornton Dec’d which was admitted to probate by the Oath of two of the Subscribing Witnesses and Ordered to be filed',
        '- The next order directs the executor to sell property designated for sale and report to the next court.',
        '[Dec’d means deceased. This minute gives no heirs or generational suffix.]'
      ].join('\n')
    },
    'thomas-thornton-1798-sampson-deed.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-L98P-FS4T',
      transcript: [
        '### SAMPSON COUNTY DEED • PP. 462–463',
        'Indenture: January 16, 1798',
        'Grantor: Joseph Blackman, planter',
        'Grantee: Thomas Thornton Junior',
        'Consideration: Two hundred and sixty pounds specie',
        'Land: Two tracts, 86 acres and 80 acres, 166 acres more or less',
        'Prior owner: Joseph Blackman, deceased, father of the grantor',
        'Court: February Term 1798',
        'Registration: November 18, 1798',
        '[Junior identifies the grantee on this deed. The text does not identify his father or match him to the later probate.]'
      ].join('\n')
    },
    'ferdinand-davis-bryant-1911-state-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/746952662/',
      transcript: [
        '### THE STATE (COLUMBIA, SC) • TUESDAY, JULY 18, 1911, P. 3 (DEATHS IN SOUTH CAROLINA)',
        '### VERBATIM DISPATCH',
        '> "Fred D. Bryant. Special to The State. Mullins, July 17.—Fred D. Bryant of Marion died at 6:45 this afternoon at the home of his daughter in this city. Mr. Bryant was taken ill while on the seashore four weeks ago and was removed here. He was 63 years of age and leaves two children, Mrs. G. B. Stackhouse of Mullins and Fred M. Bryant of Lenoir, Ga. [sic]. Mr. Bryant was one of the oldest lawyers in this State. He has been practicing law for 40 years. Burial services will be conducted at the Marion cemetery tomorrow."'
      ].join('\n')
    },
    'mary-glenn-morse-1948-state-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/748888802/',
      transcript: [
        '### THE STATE (COLUMBIA, SC) • FRIDAY, FEBRUARY 6, 1948, P. 2',
        'Headline: MRS. W. S. FOXWORTH (Special dispatch, Marion, Feb. 5)',
        'Subject: Mrs. W. S. Foxworth, age 86, of Mullins',
        'Service: Conducted at 4 p.m. Friday [Feb. 6, 1948] from the home of her grandson, J. Edward Bryant',
        'Survivors: Son Fred Bryant of Lutherville [Luthersville], Ga.; daughter Mrs. Eva B. Stackhouse of Mullins; three step-daughters (Mrs. Will Martin, Mrs. J. M. Thompson, and Mrs. Virginia Winters, all of Marion); step-son Howard Foxworth; 11 grandchildren; and 19 great-grandchildren'
      ].join('\n')
    },
    'sidney-e-mcmillan-1902-state-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/746565297/',
      transcript: [
        '### THE STATE (COLUMBIA, SC) • FRIDAY, OCTOBER 17, 1902, P. 2',
        'Headline: MAJOR SIDNEY E. McMILLAN / Died Suddenly in Marion County Yesterday—Sketch of His Life.',
        '### VERBATIM DISPATCH',
        '> "Special to The State. Marion, Oct. 16.—Maj. Sidney E. McMillan died at his home in the Tabernacle community last night [Oct. 15, 1902]. His demise was very unexpected as he had been confined to his bed for only a few hours and his illness was not thought to be serious. Heart disease, attacks of which he had been subject to for several years, was probably the cause of his death."',
        '> "Although he was nearing the allotted three score and ten he appeared to be an active man, his erect soldierly bearing being a striking characteristic. Major McMillan was born in this county and practically his whole life was spent here in the town of Marion and at Tabernacle, about nine miles below here, which was the place of his birth. He was a useful and prominent man of the highest personal character and public spirit, and leaves behind him a record of honor."',
        '> "Prior to the civil war he held the position of postmaster at Marion. Soon after the commencement of hostilities in that internecine strife he was instrumental in organizing a company which became incorporated in the famouse [sic] Tenth regiment, known as the \'Bloody Tenth.\' A vacancy arising in the office of major in a battalion of this regiment the young officer was accorded the high honor of being selected to fill it. Not long afterwards ill health compelled him to resign and he returned to Marion holding the position of postmaster there under the Confederate government."',
        '> "Several years subsequent to the war he conducted a newspaper known as the \'Marion Crescent,\' with considerable success. Of late years he resided at Tabernacle. He was postmaster at this place up to a year or two ago. His connection with the postal service thus extending over a remarkably long period of time."',
        '> "Major McMillan was twice married; first to Miss Cary Richardson. Dr. John C. McMillan, one of Marion’s most prominent physicians, was born of this marriage. His second wife was a Miss Adelaide Sherwood of Wilmington. She, with several sons and daughters, survive him."'
      ].join('\n')
    },
    'adelaide-sherwood-mcmillan-1933-state-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/748646798/',
      transcript: [
        '### THE STATE (COLUMBIA, SC) • SATURDAY, AUGUST 19, 1933, P. 7',
        'Heading: MRS. S. A. [sic] McMILLAN (Special to The State, Marion, Aug. 18)',
        'Subject: Mrs. Adelaide Sherwood McMillan, widow of Maj. Sidney A. [sic: E.] McMillan, died Friday morning [Aug. 18, 1933] at the home of her daughter, Mrs. Cecil Miles',
        'Vital Details: Oldest citizen of Marion; born Wilmington, N.C., Oct. 31, 1839 (in her 94th year); married Dec. 6, 1859 and lived in Marion thereafter',
        'Service: Saturday afternoon at 5 p.m. at the Miles residence by Rev. Peter Stokes, D.D. (First Methodist Church); interment in the Methodist church cemetery beside her husband; six grandsons as pallbearers',
        'Survivors: Five daughters and one son — Mrs. W. M. Monroe, Mrs. Fred Bryant, and Mrs. Cecil Miles (Marion), Mrs. W. H. Waller (Ninety-Six), Mrs. J. D. Humphreys (Bishopville), and F. M. McMillan (Myrtle Beach); 28 grandchildren and 19 great-grandchildren'
      ].join('\n')
    },
    'jacob-underwood-1896-sampson-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/62635504/',
      transcript: [
        '### THE SAMPSON DEMOCRAT (CLINTON, NC) • THURSDAY, DECEMBER 3, 1896, P. 3',
        'Heading: Death of Mr. Jacob Underwood.',
        '### VERBATIM NOTICE',
        '> "Mr. Jacob Underwood, a venerable and esteemed citizen of Honeycutts, died at his home on Friday morning the 27th [Nov. 27, 1896] after a lingering illness from which the infirmatives [sic] of age forbade him to recover. Mr. Underwood was a man of the highest integrity, loved by his neighbors and respected by all who knew him. His christian virtues, square dealing with his fellow men, and uniformly inoffensive bearing, endeared him to all with whom he came in contact. He was at the time of his death about eighty four years of age. He had long been a member of the Baptist Church. His surviving children are Messrs. Junius, Livius, and Walter Underwood, and Mrs. A. B. Crumpler and Mrs. Dan Cooper."',
        '[Note: Matches Honeycutts Township, Nov. 27, 1896 death, and daughter Mrs. A. B. Crumpler (wife of Rev. A. B. Crumpler, officiant at Emily Jane’s daughter Myrtle Herring’s 1900 wedding), though the weekly omits married daughter Emily Jane (Underwood) Herring and estimates age ~84.]'
      ].join('\n')
    },
    'isaiah-warren-i-1848-fayetteville-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/63248302/',
      transcript: [
        '### FAYETTEVILLE WEEKLY OBSERVER (FAYETTEVILLE, NC) • TUESDAY, SEPTEMBER 5, 1848, P. 3',
        '### VERBATIM OBITUARY',
        '> "In Sampson county, on Friday the 11th ult. [Aug. 11, 1848], Mr. ISAIAH WARREN, a soldier of the American Revolution, in the 99th year of his age. In his death our country has lost a man endowed with such pure and patriotic principles, that he never would draw a pension for his services in that eventful struggle. He has left an aged widow, which was his fourth wife, and a large circle of relatives and friends, to mourn their irreparable loss. He died as he lived, a worthy member of society, and advocating all the great and patriotic measures advocated by the Whig party of the present day.—[Com."'
      ].join('\n')
    }
  };

  for (const person of BRYANT_HERRING_PEOPLE) {
    if (!Array.isArray(person.documents)) continue;
    for (const doc of person.documents) {
      if (!doc || !doc.file) continue;
      const slug = doc.file.replace(/^sources\//, '');
      const meta = BRYANT_HERRING_TRANSCRIPTS[slug];
      if (!meta) continue;
      if (meta.transcript && !doc.transcript) doc.transcript = meta.transcript;
      if (meta.sourceUrl && !doc.sourceUrl) doc.sourceUrl = meta.sourceUrl;
    }
  }

  D.addPeople(BRYANT_HERRING_PEOPLE);

  D.addEdges([
    // Cross-file marriage to Samuel Lang (defined in paternal.js)
    { from: 'samuel-lang', to: 'caroline-bryant', type: 'spouse', label: 'm. Feb. 25, 2017' },

    // Gen 1 -> Gen 0 (Ric Bryant's children; Margaret Powell Bryant's edges are in powell-morris.js)
    { from: 'ric-bryant', to: 'caroline-bryant', type: 'parent' },
    { from: 'ric-bryant', to: 'rustin-bryant', type: 'parent' },
    { from: 'ric-bryant', to: 'jack-bryant', type: 'parent' },

    // Gen 2 -> Gen 1 (Fred III & Mary Herring Bryant -> Ric Bryant)
    { from: 'fred-bryant-iii', to: 'ric-bryant', type: 'parent' },
    { from: 'mary-herring-bryant', to: 'ric-bryant', type: 'parent' },
    { from: 'fred-bryant-iii', to: 'mary-herring-bryant', type: 'spouse' },

    // Gen 2 Herring spouse
    { from: 'abbie-herring-rose', to: 'alan-m-rose', type: 'spouse', label: 'm. 1953 (nearly 66 yrs)' },

    // Gen 3 -> Gen 2 (Verified parent link: test pilot Frederic Morse Bryant Jr. & Martha Inez Wooten -> Fred III)
    { from: 'fred-bryant-jr', to: 'martha-wooten-bryant', type: 'spouse', label: 'm. Nov. 9, 1929' },
    { from: 'fred-bryant-jr', to: 'fred-bryant-iii', type: 'parent' },
    { from: 'martha-wooten-bryant', to: 'fred-bryant-iii', type: 'parent' },

    // Gen 3 -> Gen 2 (Odie Boone Herring & Mary Pride Harris -> 4 Towson children)
    { from: 'odie-boone-herring', to: 'mary-pride-harris-herring', type: 'spouse', label: 'm. 1929' },
    { from: 'odie-boone-herring', to: 'abbie-herring-rose', type: 'parent' },
    { from: 'mary-pride-harris-herring', to: 'abbie-herring-rose', type: 'parent' },
    { from: 'odie-boone-herring', to: 'mary-herring-bryant', type: 'parent' },
    { from: 'mary-pride-harris-herring', to: 'mary-herring-bryant', type: 'parent' },
    { from: 'odie-boone-herring', to: 'bud-herring', type: 'parent' },
    { from: 'mary-pride-harris-herring', to: 'bud-herring', type: 'parent' },
    { from: 'odie-boone-herring', to: 'barbara-herring-thompson', type: 'parent' },
    { from: 'mary-pride-harris-herring', to: 'barbara-herring-thompson', type: 'parent' },

    // Gen 4 -> Gen 3 (South Carolina Bryant brothers)
    { from: 'frederick-morse-bryant-i', to: 'fred-bryant-jr', type: 'parent' },
    { from: 'lillie-stokes-mcmillan', to: 'fred-bryant-jr', type: 'parent' },
    { from: 'frederick-morse-bryant-i', to: 'malcolm-m-bryant', type: 'parent' },
    { from: 'lillie-stokes-mcmillan', to: 'malcolm-m-bryant', type: 'parent' },
    { from: 'frederick-morse-bryant-i', to: 'ralph-sherwood-bryant', type: 'parent' },
    { from: 'lillie-stokes-mcmillan', to: 'ralph-sherwood-bryant', type: 'parent' },
    { from: 'frederick-morse-bryant-i', to: 'lillie-stokes-mcmillan', type: 'spouse', label: 'm. May 7, 1903' },

    // Gen 4 -> Gen 3 (Adrian & Rosa Myrtle Herring -> Odie, Janie, Isoline)
    { from: 'adrian-herring', to: 'odie-boone-herring', type: 'parent' },
    { from: 'rosa-myrtle-herring', to: 'odie-boone-herring', type: 'parent' },
    { from: 'adrian-herring', to: 'janie-herring-fisher', type: 'parent' },
    { from: 'rosa-myrtle-herring', to: 'janie-herring-fisher', type: 'parent' },
    { from: 'adrian-herring', to: 'isoline-herring-griffin', type: 'parent' },
    { from: 'rosa-myrtle-herring', to: 'isoline-herring-griffin', type: 'parent' },
    { from: 'adrian-herring', to: 'rosa-myrtle-herring', type: 'spouse', label: 'm. Sept. 19, 1900' },

    // Gen 4 -> Gen 3 (MOH collateral branch: Troy Isaiah -> Rufus Geddie Herring)
    { from: 'troy-isaiah-herring', to: 'rufus-geddie-herring', type: 'parent' },

    // Gen 5 -> Gen 4 (Bryant & McMillan)
    { from: 'ferdinand-davis-bryant', to: 'frederick-morse-bryant-i', type: 'parent' },
    { from: 'mary-glenn-morse', to: 'frederick-morse-bryant-i', type: 'parent' },
    { from: 'ferdinand-davis-bryant', to: 'mary-glenn-morse', type: 'spouse' },

    { from: 'sidney-e-mcmillan', to: 'lillie-stokes-mcmillan', type: 'parent' },
    { from: 'adelaide-sherwood-mcmillan', to: 'lillie-stokes-mcmillan', type: 'parent' },
    { from: 'sidney-e-mcmillan', to: 'adelaide-sherwood-mcmillan', type: 'spouse', label: 'm. Dec. 6, 1859' },

    // Gen 5 -> Gen 4 (Herring — Owen Lafayette Herring & Sarah Caroline Boykin -> Adrian; Joseph Boon & Emily Jane -> Rosa Myrtle)
    { from: 'owen-lafayette-herring', to: 'adrian-herring', type: 'parent' },
    { from: 'sarah-caroline-boykin', to: 'adrian-herring', type: 'parent' },
    { from: 'owen-lafayette-herring', to: 'sarah-caroline-boykin', type: 'spouse', label: 'm. Oct. 5, 1865' },

    { from: 'joseph-boon-herring', to: 'rosa-myrtle-herring', type: 'parent' },
    { from: 'emily-jane-underwood', to: 'rosa-myrtle-herring', type: 'parent' },
    { from: 'joseph-boon-herring', to: 'emily-jane-underwood', type: 'spouse', label: 'm. Feb. 25, 1869' },

    // Gen 5 -> Gen 4 (MOH collateral branch: Rufus King Herring I -> Troy Isaiah Herring)
    { from: 'rufus-king-herring-i', to: 'troy-isaiah-herring', type: 'candidate-parent' },

    // Gen 6 -> Gen 5 (Bryant)
    { from: 'stephen-d-bryant', to: 'ferdinand-davis-bryant', type: 'candidate-parent' },
    { from: 'martha-price', to: 'ferdinand-davis-bryant', type: 'candidate-parent' },
    { from: 'stephen-d-bryant', to: 'martha-price', type: 'spouse' },

    // Gen 6 -> Gen 5 (Herring — Joseph & Elizabeth Ann McPhail -> BOTH Joseph Boon & Rufus King I)
    { from: 'joseph-herring', to: 'joseph-boon-herring', type: 'parent' },
    { from: 'elizabeth-ann-mcphail', to: 'joseph-boon-herring', type: 'parent' },
    { from: 'joseph-herring', to: 'rufus-king-herring-i', type: 'candidate-parent' },
    { from: 'elizabeth-ann-mcphail', to: 'rufus-king-herring-i', type: 'candidate-parent' },
    { from: 'joseph-herring', to: 'elizabeth-ann-mcphail', type: 'spouse' },

    // Gen 6 -> Gen 5 (Underwood)
    { from: 'jacob-underwood', to: 'emily-jane-underwood', type: 'parent' },
    { from: 'mary-jane-parker', to: 'emily-jane-underwood', type: 'parent' },
    { from: 'jacob-underwood', to: 'mary-jane-parker', type: 'spouse' },

    // Gen 7 -> Gen 6 (Bryant)
    { from: 'william-h-bryant', to: 'stephen-d-bryant', type: 'candidate-parent' },
    { from: 'rebecca-miller', to: 'stephen-d-bryant', type: 'candidate-parent' },
    { from: 'william-h-bryant', to: 'rebecca-miller', type: 'spouse', label: 'm. 1802' },

    // Gen 7 -> Gen 6 (Herring, McPhail, Underwood)
    { from: 'jonathan-bruce-herring-i', to: 'joseph-herring', type: 'candidate-parent' },
    { from: 'bathsheba-sessions', to: 'joseph-herring', type: 'candidate-parent' },
    { from: 'jonathan-bruce-herring-i', to: 'bathsheba-sessions', type: 'spouse' },

    { from: 'duncan-campbell-mcphail', to: 'elizabeth-ann-mcphail', type: 'parent' },
    { from: 'pheroba-warren', to: 'elizabeth-ann-mcphail', type: 'candidate-parent' },
    { from: 'duncan-campbell-mcphail', to: 'pheroba-warren', type: 'spouse' },

    { from: 'josiah-underwood', to: 'jacob-underwood', type: 'candidate-parent' },
    { from: 'sabra-royal', to: 'jacob-underwood', type: 'candidate-parent' },
    { from: 'josiah-underwood', to: 'sabra-royal', type: 'spouse' },

    // Gen 8 -> Gen 7 (Bryant)
    { from: 'jesse-bryant', to: 'william-h-bryant', type: 'candidate-parent' },
    { from: 'mourning-nancy-smith', to: 'william-h-bryant', type: 'candidate-parent' },
    { from: 'jesse-bryant', to: 'mourning-nancy-smith', type: 'spouse', label: 'm. c. 1770' },

    // Gen 8 -> Gen 7 (Herring, Warren, Underwood/Thornton)
    { from: 'richard-herring', to: 'jonathan-bruce-herring-i', type: 'candidate-parent' },
    { from: 'sarah-meredith-andrews', to: 'jonathan-bruce-herring-i', type: 'candidate-parent' },
    { from: 'richard-herring', to: 'sarah-meredith-andrews', type: 'spouse' },

    { from: 'isaiah-warren-i', to: 'pheroba-warren', type: 'candidate-parent' },

    { from: 'thomas-underwood', to: 'josiah-underwood', type: 'candidate-parent' },
    { from: 'sarah-sally-thornton', to: 'josiah-underwood', type: 'candidate-parent' },
    { from: 'thomas-underwood', to: 'sarah-sally-thornton', type: 'spouse', label: 'm. Mar. 10, 1783' },

    // Gen 9 -> Gen 8 (Herring & Thornton)
    { from: 'john-herring-jr', to: 'richard-herring', type: 'parent' },
    { from: 'rebecca-loftin', to: 'richard-herring', type: 'candidate-parent' },
    { from: 'john-herring-jr', to: 'rebecca-loftin', type: 'spouse' },

    { from: 'thomas-thornton-ii', to: 'sarah-sally-thornton', type: 'candidate-parent' }
  ]);

  D.addTimeline([
    {
      id: 'tl-bh-1776-gun-factory',
      year: '1776',
      sortYear: 1776,
      title: 'Proposed connection to a wartime gun factory',
      text: 'Compare Richard Herring in the 1773 will with manufacturing accounts and land records before identifying him as the arms maker.',
      branch: 'herring',
      personIds: ['richard-herring', 'sarah-meredith-andrews']
    },
    {
      id: 'tl-bh-1784-double-founding',
      year: '1784',
      sortYear: 1784,
      title: 'Sampson County commissioners to identify',
      text: 'Compare the commissioners named in the 1784 statute with land and estate files. Neither the 1798 deed nor the court minute identifies a commissioner.',
      branch: 'herring',
      personIds: ['richard-herring', 'thomas-thornton-ii']
    },
    {
      id: 'tl-bh-1848-isaiah-warren',
      year: '1848',
      sortYear: 1848,
      title: 'Revolutionary soldier Isaiah Warren dies in his 99th year (Aug. 11, 1848)',
      text: 'The September 5, 1848 Fayetteville Weekly Observer reports Mr. Isaiah Warren, a Revolutionary War soldier who refused a pension on patriotic principle, died in Sampson County on Friday, August 11, 1848 in his 99th year, survived by his fourth wife. Link to Pheroba Warren awaits probate proof.',
      branch: 'herring',
      personIds: ['isaiah-warren-i', 'pheroba-warren']
    },
    {
      id: 'tl-bh-1863-boon-herring-pow',
      year: '1863–65',
      sortYear: 1863,
      title: 'A heel wound at Gettysburg and release at Elmira',
      text: 'A Confederate hospital register lists Boone Herring, Co. F, 20th North Carolina, with “G. S. Heel” and a July 18 transfer. A separate card records J. B. Herring taking the U.S. oath and being released at Elmira on June 23, 1865.',
      branch: 'herring',
      personIds: ['joseph-boon-herring', 'emily-jane-underwood']
    },
    {
      id: 'tl-bh-1913-elizabeth-101',
      year: '1913',
      sortYear: 1913,
      title: 'Elizabeth Herring’s death reported at age 102',
      text: 'An October 15 dispatch reports Elizabeth’s birth on September 3, 1811. Her age of 98 in the April 1910 census is consistent with that account. The county of birth and place of death need corroboration.',
      branch: 'herring',
      personIds: ['elizabeth-ann-mcphail', 'rosa-myrtle-herring', 'isoline-herring-griffin', 'janie-herring-fisher']
    },
    {
      id: 'tl-bh-1929-carolina-marriages',
      year: '1929',
      sortYear: 1929,
      title: 'A Kershaw County marriage and a Herring marriage reported later',
      text: 'The South Carolina return dates F. M. Bryant Jr. and Martha I. Wooten’s marriage to November 9. Odie Herring’s 1982 obituary gives 1929 for his marriage without identifying a county.',
      branch: 'bryant',
      personIds: ['fred-bryant-jr', 'martha-wooten-bryant', 'odie-boone-herring', 'mary-pride-harris-herring']
    },
    {
      id: 'tl-bh-1931-biplanes',
      year: '1943–44',
      sortYear: 1943,
      title: 'Frederic Bryant’s Omaha flight-test work',
      text: 'A note dated June 9, 1943 on the registration card names the Omaha role. The Omaha World-Herald identified Bryant as chief test pilot in July 1944.',
      branch: 'bryant',
      personIds: ['fred-bryant-jr', 'martha-wooten-bryant', 'fred-bryant-iii', 'frederick-morse-bryant-i']
    },
    {
      id: 'tl-bh-1944-ralph-berlin',
      year: '1944',
      sortYear: 1944,
      title: 'Capt. Ralph Sherwood Bryant lost on return from Berlin',
      text: 'The April 29 mission roster lists Capt. Ralph S. Bryant, O-437192, aboard B-24H 41-28784. The aircraft led the formation over Berlin and ditched in the Channel after flak damage and a fuel leak. Royal Marine Launch #498 picked up survivors. Bryant is marked killed in action (MACR 5473, images 2–4 and 14).',
      branch: 'bryant',
      personIds: ['ralph-sherwood-bryant', 'fred-bryant-jr', 'lillie-stokes-mcmillan']
    },
    {
      id: 'tl-bh-1945-iwo-jima-moh',
      year: '1945',
      sortYear: 1945,
      title: 'Rufus G. Herring and LCI(G) 449',
      text: 'A September Associated Press dispatch identifies Lt. Rufus G. Herring with landing craft 449 and describes action two days before the Iwo Jima invasion.',
      branch: 'herring',
      personIds: ['rufus-geddie-herring', 'troy-isaiah-herring', 'rufus-king-herring-i']
    },
    {
      id: 'tl-bh-1955-towson-graduates',
      year: '1955',
      sortYear: 1955,
      title: 'Research lead · Fred Bryant III (W&L ’55) & Mary Herring (UNCG ’55) Graduate',
      text: 'Towson High School ’51 classmates Frederic Morse "Fred" Bryant III (Washington and Lee ’55) and Mary Herring (Woman’s College of UNC ’55) graduate and go on to build a decades-long philanthropic partnership in Baltimore.',
      branch: 'bryant',
      personIds: ['fred-bryant-iii', 'mary-herring-bryant']
    },
    {
      id: 'tl-bh-1989-rose-bloodsworth',
      year: '1989',
      sortYear: 1989,
      title: 'Research lead · Deacon Al Rose Ministers on Death Row to Kirk Bloodsworth',
      text: 'Archdiocese of Baltimore permanent deacon and English professor Dr. Alan M. "Al" Rose believes in Maryland death-row inmate Kirk Bloodsworth’s innocence from the start and receives him into the Catholic Church in 1989 — four years before Bloodsworth’s historic 1993 DNA exoneration.',
      branch: 'herring',
      personIds: ['alan-m-rose', 'abbie-herring-rose']
    },
    {
      id: 'tl-bh-2000-three-blessings',
      year: 'c. 2000',
      sortYear: 2000,
      title: 'Research lead · 3 Blessings Christmas Tree Farm Established in White Hall, Maryland',
      text: 'Ric Bryant establishes the 100-acre Canaan and Concolor fir farm at 2605 Hunter Mill Rd. in White Hall, Maryland — named "3 Blessings" for children Carter, Rustin, and Freddy, with its farmhouse later designed by Carter and featured in American Farmhouse Style.',
      branch: 'bryant',
      personIds: ['ric-bryant', 'caroline-bryant', 'rustin-bryant', 'jack-bryant']
    },
    {
      id: 'tl-bh-2017-sam-carter-wedding',
      year: '2017',
      sortYear: 2017,
      title: 'Marriage of Samuel Lang & Caroline "Carter" Bryant in Baltimore',
      text: 'Samuel Lang and Caroline "Carter" Bryant marry in Baltimore, Maryland on February 25, 2017, uniting the Lang–Moag–Swanson–Plattner and Bryant–Herring–Powell family histories.',
      branch: 'core',
      personIds: ['samuel-lang', 'caroline-bryant', 'ric-bryant']
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
