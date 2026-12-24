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
        'Official umterps.com Terrapins athletic bio explicitly names parents Ric and Margaret Bryant and siblings Carter and Jack (Frederic Jackson "Freddy" Bryant), corroborating all three Gen 0 siblings.',
      nextLookups: [
        'Document Hereford HS state championship and All-Metro lacrosse press clippings in the family archive.'
      ],
      sources: [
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
        'Verified son of Frederic Morse "Fred" Bryant III and Mary (Herring) Bryant. Spouse link to Margaret Powell Bryant and her maternal parent edges to the three children are defined in powell-morris.js.',
      nextLookups: [
        'Confirm Washington College graduation year and earliest Alex. Brown & Sons tenure dates for biographical completeness.'
      ],
      sources: [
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
      status: 'verified',
      tagline: 'Towson HS ’51 & Washington and Lee ’55 alumnus, Johns Hopkins Fisher Center & Baltimore philanthropic benefactor',
      summary:
        'Paternal grandfather of Caroline "Carter" Bryant, born in Camden, South Carolina to WWII test pilot Frederic Morse Bryant Jr. and Martha Inez Wooten (and older brother of Karen A. Bryant). Moved north with his family to 908 Kingston Road in Towson, Maryland by 1950, graduated from Towson High School in 1951 alongside future wife Mary Herring, and earned his degree at Washington and Lee University in the Class of 1955. Together with Mary, Fred III became a major Baltimore philanthropic supporter — honored in W&L’s 1749 Circle and Doremus Society and recognized as a benefactor of Johns Hopkins Medicine’s Fisher Center for Environmental Infectious Diseases, the Baltimore Community Foundation, and Washington College.',
      tidbits: [
        {
          title: 'Camden, SC Origins to 908 Kingston Rd., Towson (1940 & 1950 Censuses)',
          text: 'Both the 1940 Camden, South Carolina Census (age 7) and the 1950 Towson, Maryland Census (age 17, born SC, living at 908 Kingston Rd. with parents Fred Jr. & Inez and younger sister Karen A. Bryant) directly document his Carolina birth and wartime-to-postwar relocation to Towson.',
          confidence: 'verified'
        },
        {
          title: 'Towson HS ’51 & Washington and Lee ’55 (1749 Circle & Doremus Society)',
          text: 'Attended Towson High School (Class of 1951) and graduated from Washington and Lee University in 1955; he and wife Mary Herring Bryant are recognized together in W&L’s 1749 Circle and Doremus Society donor honor rolls.',
          confidence: 'verified'
        },
        {
          title: 'Johns Hopkins Medicine, Baltimore Community Foundation & Washington College Donor',
          text: 'Documented benefactor of Johns Hopkins Medicine’s Fisher Center for Environmental Infectious Diseases, donor to the Baltimore Community Foundation, and listed in Washington College’s Chesapeake Log honor roll of donors.',
          confidence: 'verified'
        },
        {
          title: 'Preservation Maryland & Yeoho Rd. (Sparks, MD) — Unverified Strong Lead',
          text: 'Open directory and preservation snippets associate a Frederic M. Bryant with Preservation Maryland and Yeoho Road in Sparks, Maryland; treat these associations as an unverified strong lead until directly corroborated against primary Maryland property or organizational records.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Identity, South Carolina birth (1940 Camden SC & 1950 Towson MD Censuses), parents Frederic Morse Bryant Jr. & Martha Inez Wooten, spouse Mary (Herring) Bryant (named with "husband Fredric" in brother Bud Herring’s 2015 obituary), and philanthropic records are all primary-source verified. Note: Preservation Maryland and Yeoho Rd. (Sparks, MD) references remain unverified strong leads.',
      nextLookups: [
        'Archive a copy of Frederic Morse Bryant Jr.’s test-pilot memoir to pair with his 1942/1943 Glenn L. Martin Omaha draft card.',
        'Verify Preservation Maryland donor/board listings and Baltimore County land records for Yeoho Rd., Sparks, MD before upgrading that lead.'
      ],
      sources: [
        { label: '1940 U.S. Census (Camden, Kershaw Co., SC) & 1950 U.S. Census (908 Kingston Rd., Towson, MD)', url: 'https://www.ancestry.com/' },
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
      status: 'verified',
      tagline: 'Towson HS ’51 & UNCG ’55 alumni leader whose family papers bridge Baltimore County directly to Sampson County, NC',
      summary:
        'Paternal grandmother of Caroline "Carter" Bryant and daughter of Odie Boone Herring and Mary Pride (Harris) Herring of Towson’s Providence Road / Sleepy Acres homestead. Graduated from Towson High School (1951) and Woman’s College of the University of North Carolina (now UNCG, Class of 1955), where she later chaired the Baltimore Area Alumni Chapter. Married Frederic Morse "Fred" Bryant III, joined him in supporting Washington and Lee and Johns Hopkins Medicine’s Fisher Center, and serves as the rigorously proven genealogical bridge back to nine generations of Sampson County, North Carolina Herring, Underwood, McPhail, Warren, and Thornton ancestors.',
      tidbits: [
        {
          title: 'Primary-Source Proof of Both Parents: Odie Boone Herring & Mary Pride Harris',
          text: 'The 1940 and 1950 Towson Federal Censuses (Providence Road Box 26) confirm Mary M. Herring alongside parents Odie Boone Herring and Mary Pride (Harris) Herring and siblings Abbie, Bud, and Barbara — corroborating the Berkeley Township, NJ tax roll ("HERRING, ODIE B ET AL C/O M. BRYANT"), Bud Herring’s 2015 obituary, and the Rose family archive.',
          confidence: 'verified'
        },
        {
          title: 'Woman’s College of UNC (UNCG ’55) Baltimore Alumni Chair',
          text: 'After Towson High School (1951), headed south to her parents’ home state to attend Woman’s College of the University of North Carolina (Class of 1955) and chaired the UNCG Baltimore Area Alumni Chapter.',
          confidence: 'verified'
        },
        {
          title: 'Shared Philanthropy at Johns Hopkins & Washington and Lee',
          text: 'Recognized alongside husband Fred Bryant III as a benefactor of Johns Hopkins Medicine’s Fisher Center for Environmental Infectious Diseases and as a member of W&L’s 1749 Circle and Doremus Society.',
          confidence: 'verified'
        },
        {
          title: '2nd Cousin Once Removed to Iwo Jima Medal of Honor Hero',
          text: 'Through great-great-grandparents Joseph Herring and Elizabeth Ann McPhail, Mary is the 2nd cousin once removed of Lt. Cmdr. Rufus Geddie Herring, USNR — Sampson County’s sole Medal of Honor recipient.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Fully verified bridge from Baltimore County, MD back into Sampson County, NC via both parents: Odie Boone Herring (1904–1982) and Mary Pride Harris (1907–1971), verified via 1940 & 1950 Towson Censuses.',
      nextLookups: [
        'Trace maternal Harris ancestors in Sampson County, NC back beyond grandfather Avner Rose Harris.'
      ],
      sources: [
        { label: '1940 & 1950 U.S. Federal Censuses (Providence Rd. Box 26, Towson, MD)', url: 'https://www.ancestry.com/' },
        { label: 'UNC Greensboro (Woman’s College Class of 1955 Alumni Records)', url: 'https://www.uncg.edu/' },
        { label: 'Berkeley Township, NJ Tax Roll ("HERRING, ODIE B ET AL C/O M. BRYANT")', url: 'https://www.njactb.org/' },
        { label: 'Adrian "Bud" Deams Herring Obituary (Dec. 2015)', url: 'https://www.legacy.com/' },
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
      status: 'verified',
      tagline: 'Eldest Herring sibling, steward of Towson’s 1903 Sleepy Acres farmhouse & Frostburg State scholarship namesake',
      summary:
        'Eldest child of Odie Boone Herring and Mary Pride (Harris) Herring, and older sister of Mary (Herring) Bryant, Bud Herring, and Barbara (Herring) Thompson (all four confirmed MD-born in the 1940–50 Towson Censuses). Married scholar and permanent deacon Dr. Alan M. "Al" Rose in 1953, sharing nearly 66 years of marriage until his death in April 2019. For decades she and Al lived at her parents’ 1903 Towson farmhouse, Sleepy Acres, on Autumn Leaf Road, and both are honored through Frostburg State University’s Al and Abbie Rose Memorial Scholarship.',
      tidbits: [
        {
          title: 'Decades at Her Parents’ 1903 Farmhouse, Sleepy Acres',
          text: 'Preserved family continuity by living for decades at Sleepy Acres — the 1903 Towson farmhouse originally owned by her parents, Odie Boone Herring and Mary Pride Harris.',
          confidence: 'verified'
        },
        {
          title: 'Nearly 66-Year Partnership & Frostburg State Memorial Scholarship',
          text: 'Married Dr. Alan M. Rose in 1953 and supported his decades of teaching at the U.S. Naval Academy and Frostburg State University as well as his diaconal prison ministry; Frostburg State established the Al and Abbie Rose Memorial Scholarship in their honor.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified eldest sibling of Mary Herring Bryant via 1940/1950 Towson Censuses (Abbie R.), brother Bud Herring’s 2015 obituary, husband Alan M. Rose’s 2019 obituary, and the Rose family archive.',
      nextLookups: [
        'Archive full Frostburg State scholarship announcement and Sleepy Acres farmhouse history notes.'
      ],
      sources: [
        { label: '1940 & 1950 U.S. Censuses (Towson, MD — Odie B. & Mary P. Herring Household)', url: 'https://www.ancestry.com/' },
        { label: 'Deacon / Dr. Alan M. Rose Obituary (Apr. 2019, Archdiocese of Baltimore / Catholic Review)', url: 'https://catholicreview.org/' },
        { label: 'Frostburg State University Foundation (Al and Abbie Rose Memorial Scholarship)', url: 'https://www.frostburg.edu/' },
        { label: 'Adrian "Bud" Deams Herring Obituary (Dec. 2015)', url: 'https://www.legacy.com/' }
      ]
    },

    {
      id: 'alan-m-rose',
      name: 'Deacon / Dr. Alan M. "Al" Rose',
      nicknames: ['Al'],
      dates: 'c. 1930 – Apr. 14, 2019',
      birthYear: 1930,
      deathYear: 2019,
      deathPlace: 'Maryland',
      branch: 'herring',
      generation: 2,
      status: 'verified',
      tagline: 'Naval Academy & Frostburg State English professor, permanent deacon & death-row chaplain to DNA exoneree Kirk Bloodsworth',
      summary:
        'Husband of Abbie H. (Herring) Rose for nearly 66 years (m. 1953) and great-uncle by marriage to Caroline "Carter" Bryant. A U.S. Navy veteran and Johns Hopkins University alumnus (Class of 1956), Dr. Rose taught English at both the U.S. Naval Academy and Frostburg State University before serving as an Archdiocese of Baltimore permanent deacon and prison/hospice chaplain — earning enduring renown for befriending and ministering to wrongfully convicted death-row inmate Kirk Bloodsworth.',
      tidbits: [
        {
          title: 'Death-Row Ministry to Kirk Bloodsworth — First U.S. DNA Exoneree',
          text: 'As a Maryland prison chaplain, Deacon Al Rose ministered on death row to Kirk Bloodsworth — the first person in American history sentenced to death and later exonerated by DNA evidence (1993). Rose believed in Bloodsworth’s innocence from the beginning, received him into the Catholic Church in 1989, and remained a lifelong mentor; Bloodsworth delivered the eulogy at Rose’s funeral Mass in 2019.',
          confidence: 'verified'
        },
        {
          title: 'Navy Veteran, Johns Hopkins ’56 & English Professor',
          text: 'Served in the U.S. Navy, graduated from Johns Hopkins University (1956), and spent his academic career teaching English at the U.S. Naval Academy in Annapolis and Frostburg State University, where the Al and Abbie Rose Memorial Scholarship honors his and Abbie’s legacy.',
          confidence: 'verified'
        },
        {
          title: 'Nearly 66 Years With Abbie at Sleepy Acres',
          text: 'Married Abbie H. Herring in 1953 and made their longtime home at the Herring family’s 1903 Towson farmhouse, Sleepy Acres, on Autumn Leaf Road.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Great-uncle by marriage (husband of Mary Herring Bryant’s eldest sister Abbie). Fully verified via Catholic Review / Archdiocese of Baltimore obituaries and Kirk Bloodsworth’s public tributes.',
      nextLookups: [
        'Archive the Catholic Review 2019 tribute article and Kirk Bloodsworth’s funeral eulogy remarks.'
      ],
      sources: [
        { label: 'Catholic Review Obituary — Deacon Alan M. Rose (Apr. 2019)', url: 'https://catholicreview.org/' },
        { label: 'Frostburg State University — Al and Abbie Rose Memorial Scholarship', url: 'https://www.frostburg.edu/' },
        { label: 'Innocence Project — Kirk Bloodsworth Case Profile', url: 'https://innocenceproject.org/' }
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
      tagline: 'Towson HS ’55 & East Carolina alumnus whose middle name honors North Carolina great-uncle Deems Nicholson Herring',
      summary:
        'Only brother of Mary (Herring) Bryant, Abbie Rose, and Barbara Thompson, and son of Odie Boone Herring and Mary Pride (Harris) Herring (verified in the 1940 & 1950 Towson Censuses). Graduated from Towson High School (Class of 1955) and attended East Carolina College before marrying Ann Belz around 1959 — a 56-year marriage that produced five children. Passed away in White Hall, Maryland on December 16, 2015; his obituary is a keystone genealogical document naming all three surviving Herring sisters and Mary’s husband Fredric.',
      tidbits: [
        {
          title: 'Keystone 2015 Obituary Linking the Towson Herring Siblings',
          text: 'His December 2015 obituary in Baltimore County explicitly lists all three surviving sisters — Abbie Rose, Mary Bryant (with husband Fredric), and Barbara Thompson — locking together Gen 2 of the Herring family tree.',
          confidence: 'verified'
        },
        {
          title: 'Double Ancestral Name: Adrian + "Deams"',
          text: 'Named "Adrian" for his grandfather Adrian Herring (1876–1907) of Roseboro, NC, and given the middle name "Deams" in honor of his Sampson County great-uncle Deems Nicholson Herring (son of Pvt. Joseph Boon Herring and Emily Jane Underwood).',
          confidence: 'verified'
        },
        {
          title: '56-Year Marriage & White Hall Connection',
          text: 'Married Ann Belz circa 1959 and raised five children; lived in White Hall, Maryland — the same northern Baltimore County countryside where nephew Ric Bryant established 3 Blessings Christmas Tree Farm.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Exact dates (Jan. 4, 1937 – Dec. 16, 2015), parents Odie Boone Herring & Mary Pride Harris (1940/1950 Towson Censuses), and sibling roster verified directly from his December 2015 obituary.',
      nextLookups: [
        'Check East Carolina College yearbooks (c. 1955–59) for additional collegiate details.'
      ],
      sources: [
        { label: '1940 & 1950 U.S. Censuses (Towson, MD — Odie B. & Mary P. Herring Household)', url: 'https://www.ancestry.com/' },
        { label: 'Adrian "Bud" Deams Herring Obituary (Dec. 2015, Legacy.com)', url: 'https://www.legacy.com/' },
        { label: 'Towson High School Yearbook Archive (Class of 1955)', url: 'https://www.classmates.com/' }
      ]
    },

    {
      id: 'barbara-herring-thompson',
      name: 'Barbara J. (Herring) Thompson',
      maidenName: 'Herring',
      dates: 'b. c. 1941',
      birthYear: 1941,
      birthPlace: 'Baltimore County, Maryland',
      branch: 'herring',
      generation: 2,
      status: 'verified',
      tagline: 'Youngest Herring sibling (Towson HS ’59) who returned to the Autumn Leaf Rd. homestead during her husband’s military service',
      summary:
        'Youngest of the four children of Odie Boone Herring and Mary Pride (Harris) Herring (verified as Barbara J. in the 1950 Towson Census), and sister of Abbie Rose, Mary Bryant, and Bud Herring. Graduated from Towson High School in 1959 and married Richard "Dick" Thompson (Bucknell University Class of 1961). Following a U.S. military tour in Germany, Barbara resided at the family’s Towson homestead on Autumn Leaf Road in 1967 ahead of Dick’s deployment to Vietnam.',
      tidbits: [
        {
          title: '1967 Return to Autumn Leaf Road Before Vietnam Deployment',
          text: 'Local Towson press and family records place Barbara and husband Richard "Dick" Thompson (Bucknell ’61) back at the Herring family’s Autumn Leaf Road homestead in 1967 following an overseas military tour in Germany and immediately prior to Dick’s Vietnam deployment.',
          confidence: 'verified'
        },
        {
          title: 'Towson High School Class of 1959',
          text: 'Fourth Herring sibling to graduate from Towson High School (following Abbie, Mary ’51, and Bud ’55), confirming the family’s continuous multi-decade anchor in Towson.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified youngest sibling of Mary Herring Bryant via the 1950 Towson Census (Barbara J., daughter of Odie B. & Mary P. Herring), Bud Herring’s 2015 obituary, Towson HS ’59 records, and 1967 Autumn Leaf Rd. military-family records.',
      nextLookups: [
        'Archive Towson High School Class of 1959 yearbook entries.'
      ],
      sources: [
        { label: '1950 U.S. Census (Providence Rd. Box 26, Towson, MD — Odie B. & Mary P. Herring)', url: 'https://www.ancestry.com/' },
        { label: 'Adrian "Bud" Deams Herring Obituary (Dec. 2015, Legacy.com)', url: 'https://www.legacy.com/' },
        { label: 'Bucknell University Alumni Records (Richard Thompson ’61)', url: 'https://www.bucknell.edu/' }
      ]
    },

    // =========================================================================
    // GEN 3 — Great-Grandparents & Great-Great-Aunts / Uncles / Cousins
    // =========================================================================
    {
      id: 'fred-bryant-jr',
      name: 'Frederic Morse Bryant Jr.',
      dates: 'Apr. 4, 1904 – Oct. 20, 1990',
      birthYear: 1904,
      deathYear: 1990,
      birthPlace: 'Wilmington, New Hanover County, NC',
      deathPlace: 'Murrells Inlet, Georgetown County, SC',
      branch: 'bryant',
      generation: 3,
      status: 'verified',
      tagline: 'WWII Flight Operations Mgr. & Chief Test Pilot at Glenn L. Martin Omaha ("pilot, tested Enola Gay"), author of "Memoirs of a Test Pilot" & Clemson ’23 aviator',
      summary:
        'Born April 4, 1904 in Wilmington, New Hanover County, North Carolina, eldest of the seven sons of Frederick Morse Bryant (I) and Lillie Stokes McMillan of Marion, South Carolina, and died October 20, 1990 in Murrells Inlet, Georgetown County, South Carolina (buried Rose Hill Cemetery, Marion, SC). Graduated/attended Clemson (Class of 1923 / 1923–25), married Martha Inez Wooten on November 9, 1929 in Kershaw, SC, and raised Frederic M. Bryant III and Karen A. Bryant in Camden, SC before moving to 908 Kingston Road in Towson, Maryland by 1950. Flew vintage biplanes during aviation’s Golden Age (NC820H & NC5487), instructed at Northumberland Air Observer School in New Brunswick, Canada, authored "Memoirs of a Test Pilot," and — as proven by BOTH his June 9, 1943 WWII Draft Card annotation and his October 21, 1990 obituary in The State ("Frederick M. Bryant Jr., pilot, tested Enola Gay") — served as Flight Operations Manager & Chief Test Pilot at Glenn L. Martin Nebraska Co. in Omaha, flight-testing B-29 bombers including the Enola Gay.',
      tidbits: [
        {
          title: 'DOUBLE PROOF: Chief Test Pilot Who Tested the Enola Gay (1943 Draft Card + 1985–90 Features)',
          text: 'His 1942 WWII Draft Card carries a handwritten update dated 6-9-43 naming him Flight Operations Manager and Chief Test Pilot at Glenn L. Martin Nebraska Co. in Omaha (confirmed at 5113½ Cuming St. in the July 25, 1944 Omaha World-Herald). Later South Carolina features (1985 Myrtle Beach Sun-News with a 1945 crew photograph in front of the Enola Gay; 1988 Florence Morning News; Oct. 21, 1990 obituaries in The State and Sun-News) detail how he personally flew the smoke-filled maiden bomb-bay heater test flight of the Enola Gay, cleared it on flight two, and quipped about the Smithsonian’s five-year restoration: "We built the plane in 90 days."',
          confidence: 'verified'
        },
        {
          title: 'Self-Taught Camden Biplane Pilot, Brooks Field & $500/Mo. Canadian Trainer',
          text: 'According to his June 19, 1988 Florence Morning News profile, Bryant gained entry to Brooks Field, Texas by fudging two-year Clemson paperwork until caught just prior to soloing, then traded for a vintage WWI biplane in Camden, SC and taught himself to fly (later registering Standard J-1 NC820H and Fairchild KR-31 NC5487). Before Omaha, he served as a $500/month bomber flight instructor in Toronto (Apr. 12, 1941 Toronto Telegram) and at Northumberland Air Observer School in Chatham, New Brunswick.',
          confidence: 'verified'
        },
        {
          title: '1929 Kershaw SC Marriage to Martha Inez Wooten & 1950 Towson Home',
          text: 'Married Martha Inez "Inez" Wooten on November 9, 1929 in Kershaw, South Carolina; enumerated in Camden, SC in 1930 and 1940 (with 7-year-old Frederic III) and at 908 Kingston Road, Towson, MD in the 1950 Census (with Inez 43, Frederic III 17 b. SC, and Karen A. 11 b. SC).',
          confidence: 'verified'
        },
        {
          title: 'Winthrop University Archives (Accession 546) & Authored "Memoirs of a Test Pilot"',
          text: 'Attended Clemson (Class of 1923 / 1923–25) and authored "Memoirs of a Test Pilot"; his personal correspondence (including letters with brother Malcolm McMillan Bryant) and family Bryant Coal and Hauling Company business records are curated at Winthrop University’s Louise Pettus Archives (Accession 546).',
          confidence: 'verified'
        }
      ],
      documents: [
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
          notes: 'Front-page B-29 museum portrait and career profile covering Brooks Field, self-taught Camden WWI biplane flying, Canadian bomber training ($500/mo.), the smoky Enola Gay heater flight, and the 90-day build.'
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
          title: 'Fred Bryant Jr. in Toronto (RCAF Training Years) — April 12, 1941 Toronto Telegram',
          year: 1941,
          type: 'newspaper',
          citation: 'The Toronto Telegram (Ontario), April 12, 1941, p. 9 (Newspapers.com)',
          notes: 'Contemporary Toronto social notice documenting his April 1941 birthday dinner in Canada during his pre-war RCAF bomber-training tenure.'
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
          notes: 'Headlined "Frederick M. Bryant Jr., pilot, tested Enola Gay"; confirms Clemson ’23, authorship of "Memoirs of a Test Pilot," death in Murrells Inlet, and burial at Rose Hill Cemetery, Marion, SC.'
        },
        {
          file: 'sources/fred-bryant-jr-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1942-wwii-draft.jpg',
          title: 'Frederic Morse Bryant Jr. — 1942 WWII Draft Card (Chief Test Pilot, Glenn L. Martin Omaha)',
          year: 1942,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 (NARA / Ancestry)',
          notes: 'Born Apr. 4, 1904, Wilmington, NC; initially lists Northumberland Air Observer School, Chatham, NB, Canada, with handwritten margin update "Flight Operations Mgr. & Chief Test Pilot. c/o Glenn L. Martin Neb. Co., Omaha, Nebraska 6-9-43."'
        },
        {
          file: 'sources/bryant-wooten-1929-sc-marriage.jpg',
          thumb: 'sources/thumbs/bryant-wooten-1929-sc-marriage.jpg',
          title: 'Frederic M. Bryant Jr. & Martha Inez Wooten — 1929 Kershaw SC Marriage',
          year: 1929,
          type: 'marriage',
          citation: 'South Carolina, County Marriage Licenses, Kershaw County (Nov. 9, 1929)',
          notes: 'Verifies Nov. 9, 1929 marriage of Frederic Morse Bryant Jr. and Martha Inez Wooten in Kershaw, SC.'
        },
        {
          file: 'sources/fred-bryant-jr-1930-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1930-census.jpg',
          title: 'Frederic M. & Martha I. Bryant — 1930 U.S. Census (Camden, SC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Camden, Kershaw County, South Carolina (NARA)',
          notes: 'Newlywed Frederic M. and Martha I. Bryant residing in Camden, South Carolina.'
        },
        {
          file: 'sources/fred-bryant-jr-1940-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1940-census.jpg',
          title: 'Fred & Inez Bryant with Fred III (7) — 1940 U.S. Census (Camden, SC)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Camden, Kershaw County, South Carolina (NARA T627)',
          notes: 'Documents Fred and Inez Bryant raising 7-year-old son Frederic M. Bryant III in Camden, SC.'
        },
        {
          file: 'sources/fred-bryant-jr-1950-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1950-census.jpg',
          title: 'Frederic M. Bryant Jr. Family (908 Kingston Rd., Towson) — 1950 Census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA)',
          notes: 'Household at 908 Kingston Rd., Towson, MD: Frederic M. Jr., Inez W. (43), Frederic M. III (17, b. SC), and Karen A. Bryant (11, b. SC).'
        }
      ],
      chartNotes:
        'All milestones verified by primary scans: Apr. 4, 1904 Wilmington NC birth, Nov. 9, 1929 Kershaw SC marriage, 1941 Toronto training, June 9, 1943 Glenn L. Martin Omaha draft annotation, July 25, 1944 Omaha World-Herald (5113½ Cuming St.), 1985 Enola Gay crew photo, 1988 Florence feature, and Oct. 21, 1990 obituaries.',
      nextLookups: [
        'Archive a scanned copy of his book "Memoirs of a Test Pilot" alongside Glenn L. Martin Maryland Aviation Museum flight-test records (Middle River, MD).'
      ],
      sources: [
        { label: 'Florence Morning News Feature — B-29 Test Pilot Profile (June 19, 1988, p. 1 & p. 3)', url: 'https://www.newspapers.com/image/985337243/' },
        { label: 'Myrtle Beach Sun-News — Enola Gay Flight Test Profile (May 16, 1988)', url: 'https://www.newspapers.com/image/807779242/' },
        { label: 'The State Obituary — "Frederick M. Bryant Jr., pilot, tested Enola Gay" (Oct. 21, 1990, p. 4-B)', url: 'https://www.newspapers.com/image/751987847/?article=de1910aa-1f04-4557-9745-db717759e38b' },
        { label: 'WWII Draft Card (1942 / June 9, 1943 Glenn L. Martin Omaha Annotation)', url: 'https://www.ancestry.com/' },
        { label: 'Kershaw County, SC Marriage Record (Nov. 9, 1929) & 1930–1950 U.S. Censuses', url: 'https://www.ancestry.com/' },
        { label: 'Winthrop University Louise Pettus Archives — Accession 546 (Bryant Papers)', url: 'https://www.winthrop.edu/dacus/archives/' },
        { label: 'Clemson University Historic Yearbooks / Catalogs (Class of 1923)', url: 'https://tigerprints.clemson.edu/' },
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
      tagline: 'Clarkton, NC native, wife of Chief Test Pilot Frederic M. Bryant Jr. (m. 1929) & mother of Fred III and Karen — lived to age 91 in Towson',
      summary:
        'Born in 1906 in Clarkton, Bladen County, North Carolina and known to family as "Inez." Married aviator Frederic Morse Bryant Jr. on November 9, 1929 in Kershaw, South Carolina; raised children Frederic M. Bryant III and Karen A. Bryant in Camden, SC, accompanied Fred during his pre-war Canadian flying years in Toronto and New Brunswick, and relocated with his Glenn L. Martin Company career to 908 Kingston Road in Towson, Maryland by 1950. Passed away January 30, 1998 at age 91 at Pickersgill Retirement Home in Towson, Maryland (Baltimore Sun obituary, Feb. 18, 1998).',
      tidbits: [
        {
          title: 'Exact Birthplace (Clarkton, NC), Canadian Flying Years & 1998 Towson Death Verified',
          text: 'Her February 18, 1998 Baltimore Sun obituary (p. 24) solves her exact birthplace (Clarkton, NC) and death (Jan. 30, 1998, age 91, at Pickersgill Retirement Home in Towson, MD), and adds that she lived in both Toronto and New Brunswick during husband Frederic Jr.’s Canadian aviation-instruction years before settling in Towson.',
          confidence: 'verified'
        },
        {
          title: 'Kershaw SC Marriage (1929) Through 1950 Towson Home',
          text: 'Primary marriage and census scans trace her journey alongside Frederic Jr.: November 9, 1929 Kershaw, SC marriage license, 1930 and 1940 Camden, SC federal censuses, and the 1950 Towson, MD Census at 908 Kingston Road (age 43, with children Frederic III and Karen).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/inez-wooten-bryant-1998-sun-obit.jpg',
          thumb: 'sources/thumbs/inez-wooten-bryant-1998-sun-obit.jpg',
          title: 'Inez (Wooten) Bryant — Feb. 18, 1998 Baltimore Sun Obituary',
          year: 1998,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Feb. 18, 1998, p. 24 (Newspapers.com)',
          notes: 'Verifies 1906 Clarkton, NC birthplace, Toronto & New Brunswick flying years with Fred Jr., and Jan. 30, 1998 death at age 91 at Pickersgill Retirement Home in Towson, MD.'
        },
        {
          file: 'sources/bryant-wooten-1929-sc-marriage.jpg',
          thumb: 'sources/thumbs/bryant-wooten-1929-sc-marriage.jpg',
          title: 'Frederic M. Bryant Jr. & Martha Inez Wooten — 1929 Kershaw SC Marriage',
          year: 1929,
          type: 'marriage',
          citation: 'South Carolina, County Marriage Licenses, Kershaw County (Nov. 9, 1929)',
          notes: 'Records marriage of Martha Inez Wooten and Frederic Morse Bryant Jr. in Kershaw, SC.'
        },
        {
          file: 'sources/fred-bryant-jr-1930-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1930-census.jpg',
          title: 'Frederic M. & Martha I. Bryant — 1930 U.S. Census (Camden, SC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Camden, Kershaw County, South Carolina (NARA)',
          notes: 'Enumerated as Martha I. Bryant in Camden, SC.'
        },
        {
          file: 'sources/fred-bryant-jr-1940-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1940-census.jpg',
          title: 'Fred & Inez Bryant with Fred III (7) — 1940 U.S. Census (Camden, SC)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Camden, Kershaw County, South Carolina (NARA T627)',
          notes: 'Enumerated as Inez Bryant in Camden, SC with 7-year-old son Frederic III.'
        },
        {
          file: 'sources/fred-bryant-jr-1950-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1950-census.jpg',
          title: 'Frederic M. Bryant Jr. Family (908 Kingston Rd., Towson) — 1950 Census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA)',
          notes: 'Enumerated at 908 Kingston Rd., Towson, MD as Inez W. Bryant (43, b. NC) with husband Fred Jr. and children Frederic M. III (17) and Karen A. (11).'
        }
      ],
      chartNotes:
        'Fully verified Gen 3 mother of Frederic Morse "Fred" Bryant III: 1906 Clarkton, NC birth, Nov. 9, 1929 Kershaw SC marriage, 1930–1950 Federal Censuses, and Jan. 30, 1998 Towson, MD death (age 91, Pickersgill Retirement Home; Feb. 18, 1998 Baltimore Sun).',
      nextLookups: [
        'Trace Martha Inez Wooten’s parents in 1910–1920 Clarkton, Bladen County, North Carolina censuses.'
      ],
      sources: [
        { label: 'The Baltimore Sun Obituary — Inez (Wooten) Bryant (Feb. 18, 1998, p. 24)', url: 'https://www.newspapers.com/image/172691248/?article=799ac4d2-e473-407d-ba72-c174700a1bd0' },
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
      deathPlace: 'North Sea, 30 mi off England (returning from Berlin raid, KIA)',
      branch: 'bryant',
      generation: 3,
      status: 'verified',
      tagline: 'Wofford ’37 scholar, GMC professor & Silver Star B-24 Pathfinder commander KIA ditching in high seas off England after leading the Apr. 29, 1944 Berlin raid',
      summary:
        'Younger brother of test pilot Frederic Morse Bryant Jr. (and Caroline Bryant’s collateral great-great-uncle), carrying his maternal grandmother Adelaide "Addie" Sherwood’s maiden surname as his middle name. Graduated from Wofford College (Class of 1937 — corrected from ’39 per Wofford’s Feb. 1946 WWII honor roll), earned his M.A. at Southern Methodist University, taught at Georgia Military College (1940 Census), and married Mary Gleaves Fields on August 17, 1943 — just eight months before his loss. Serving as USAAF Captain (Service #O-437192) and Deputy Squadron Commander / Operations Officer of the 786th Bomb Squadron (466th BG), he flew aboard Pathfinder B-24H Liberator #41-28784 (564th Bomb Squadron PFF, 389th BG) leading the 96th Combat Wing and 466th Bomb Group over Berlin on April 29, 1944 (MACR 5473). Despite electrical and suit-heating failures after takeoff and a flak-damaged engine over Berlin, the Pathfinder crew stayed on target; critically low on fuel returning across the North Sea, the crippled bomber ditched in high seas 30 miles off the English coast. Royal Marine Launch #498 rescued 7 of the 12 aboard, while Capt. Bryant and 4 crewmen perished — honored at Marion Methodist Church (May 1944), on Wofford’s WWII Honor Roll (Feb. 1946), and with the Silver Star, Air Medal, and Purple Heart at Cambridge American Cemetery.',
      tidbits: [
        {
          title: 'MACR 5473 Full Story: Leading the Berlin Raid in Pathfinder B-24H #41-28784 (Apr. 29, 1944)',
          text: 'Fold3’s Missing Air Crew Report 5473 reveals every dramatic detail of his final mission: flying with the 564th Bomb Squadron (Pathfinder Force / 389th BG) to lead the 96th Combat Wing and his own 466th Bomb Group over Berlin, B-24H #41-28784 suffered electrical and flight-suit heating failures right after takeoff, then took direct flak over Berlin that knocked out an engine. Running critically low on fuel, the bomber ditched in heavy North Sea swells 30 miles off the English coast; eyewitness 1st Lt. John W. Hortenstine recounted how Royal Marine Launch #498 rescued 7 of 12 crewmen while Capt. Bryant and 4 comrades were lost.',
          confidence: 'verified'
        },
        {
          title: 'Married Mary Gleaves Fields Just 8 Months Before His Loss (Aug. 17, 1943)',
          text: 'Married Mary Gleaves Fields ("Mrs. Gleaves F. Bryant" of Arlington, VA on his ABMC interment record) on August 17, 1943 — only eight months before the April 29, 1944 Berlin Pathfinder mission.',
          confidence: 'verified'
        },
        {
          title: 'Silver Star, Air Medal & Purple Heart — Cambridge American Cemetery',
          text: 'His official ABMC interment record (Service #O-437192) confirms awards of the Silver Star, Air Medal, and Purple Heart, and interment at Cambridge American Cemetery, Madingley, England — Plot A, Row 5, Grave 32.',
          confidence: 'verified'
        },
        {
          title: 'Wofford Class of 1937 (Corrected!) & Marion / Wofford WWII Memorials',
          text: 'Both Fold3 memorial filings and the February 23, 1946 Florence Morning News report of Wofford College’s WWII honor roll correct his graduation year to Class of 1937 (not ’39). He earned his M.A. at Southern Methodist University, taught at Georgia Military College (1940 Census), and was honored at Marion Methodist Church on May 27, 1944 (The State).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/ralph-sherwood-bryant-portrait.jpg',
          thumb: 'sources/thumbs/ralph-sherwood-bryant-portrait.jpg',
          title: 'Capt. Ralph Sherwood Bryant, USAAF — Archival Military Portrait',
          year: 1943,
          type: 'photo',
          citation: 'Archival USAAF Officer Portrait — Capt. Ralph Sherwood Bryant (Fold3 / Family Archive)',
          notes: 'Wartime portrait of Capt. Ralph Sherwood Bryant, USAAF (1915–1944), awarded Silver Star, Air Medal, and Purple Heart.'
        },
        {
          file: 'sources/ralph-bryant-1944-state-memorial.jpg',
          thumb: 'sources/thumbs/ralph-bryant-1944-state-memorial.jpg',
          title: 'Capt. Ralph S. Bryant Memorial Rites at Marion — May 27, 1944 The State',
          year: 1944,
          type: 'newspaper',
          citation: 'The State (Columbia, SC), May 27, 1944, p. 7 (Newspapers.com)',
          notes: 'Announces memorial rites at Marion Methodist Church honoring Capt. Ralph Sherwood Bryant following the April 29, 1944 Berlin mission.'
        },
        {
          file: 'sources/ralph-bryant-1946-wofford-memorial.jpg',
          thumb: 'sources/thumbs/ralph-bryant-1946-wofford-memorial.jpg',
          title: 'Wofford College Honors WWII Dead (Class of \'37) — Feb. 23, 1946 Florence Morning News',
          year: 1946,
          type: 'newspaper',
          citation: 'Florence Morning News (Florence, SC), Feb. 23, 1946, p. 4 (Newspapers.com)',
          notes: 'Wofford College WWII memorial roll naming Capt. Ralph S. Bryant as Class of ’37 — correcting earlier secondary references to ’39.'
        },
        {
          file: 'sources/ralph-bryant-macr5473-p2-cover.jpg',
          thumb: 'sources/thumbs/ralph-bryant-macr5473-p2-cover.jpg',
          title: 'MACR 5473 (B-24H 41-28784) Page 2 — April 29, 1944 Berlin Mission Report',
          year: 1944,
          type: 'military',
          citation: 'NARA Missing Air Crew Report (MACR) 5473, B-24H #41-28784, Page 2 (Fold3)',
          notes: 'Official USAAF report covering the April 29, 1944 Berlin mission of Pathfinder B-24H #41-28784.'
        },
        {
          file: 'sources/ralph-bryant-macr5473-p3-crew.jpg',
          thumb: 'sources/thumbs/ralph-bryant-macr5473-p3-crew.jpg',
          title: 'MACR 5473 Page 3 — 12-Man Crew Roster Listing Capt. Ralph S. Bryant (KIA)',
          year: 1944,
          type: 'military',
          citation: 'NARA Missing Air Crew Report (MACR) 5473, B-24H #41-28784, Page 3 (Fold3)',
          notes: 'Complete 12-man crew roster recording Capt. Ralph S. Bryant (Service #O-437192) among the 5 crewmen killed in action.'
        },
        {
          file: 'sources/ralph-bryant-macr5473-p4-eyewitness.jpg',
          thumb: 'sources/thumbs/ralph-bryant-macr5473-p4-eyewitness.jpg',
          title: 'MACR 5473 Page 4 — Eyewitness Ditching Narrative (1st Lt. Hortenstine)',
          year: 1944,
          type: 'military',
          citation: 'NARA Missing Air Crew Report (MACR) 5473, B-24H #41-28784, Page 4 (Fold3)',
          notes: 'Eyewitness statement of survivor 1st Lt. John W. Hortenstine detailing electrical/suit-heating failure, flak damage over Berlin, and ditching in high seas 30 miles off England.'
        },
        {
          file: 'sources/ralph-bryant-macr5473-p14-pathfinder.jpg',
          thumb: 'sources/thumbs/ralph-bryant-macr5473-p14-pathfinder.jpg',
          title: 'MACR 5473 Page 14 — 389th BG Pathfinder Squadron & Royal Marine Launch #498',
          year: 1944,
          type: 'military',
          citation: 'NARA Missing Air Crew Report (MACR) 5473, B-24H #41-28784, Page 14 (Fold3)',
          notes: 'Documents 564th Bomb Sq. (PFF) / 389th BG Pathfinder assignment leading the 96th Combat Wing & 466th BG and rescue of 7 survivors by Royal Marine Launch #498.'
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
          notes: 'Documents Ralph S. Bryant serving as a teacher at Georgia Military College on the eve of WWII.'
        }
      ],
      chartNotes:
        'Fully verified via Fold3 NARA MACR 5473 (B-24H 41-28784, 564th BS PFF / 389th BG leading 96th Combat Wing & 466th BG, Apr. 29, 1944, Royal Marine Launch #498), ABMC interment record (#O-437192; Silver Star, Air Medal, Purple Heart), Aug. 17, 1943 marriage to Mary Gleaves Fields, and 1940 GMC Census.',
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
      name: 'Maj. Malcolm McMillan Bryant Sr., U.S. Army',
      dates: 'July 14, 1905 – Dec. 9, 2000',
      birthYear: 1905,
      deathYear: 2000,
      birthPlace: 'South Carolina',
      deathPlace: 'Murrells Inlet, South Carolina',
      branch: 'bryant',
      generation: 3,
      status: 'verified',
      tagline: 'U.S. Army Major, brother of Frederic Jr. & correspondent in Winthrop Archives Accession 546',
      summary:
        'Second son of Frederick Morse Bryant (I) and Lillie Stokes McMillan, born just a year after brother Frederic Morse Bryant Jr., carrying his mother’s maiden name as his middle name. Served as a Major in the U.S. Army, corresponded with brother Frederic Jr. in family letters preserved at Winthrop University Archives (Accession 546), lived to age 95 in Murrells Inlet, South Carolina, and is buried at Belin Memorial Cemetery.',
      tidbits: [
        {
          title: 'Brother & Correspondent in Winthrop Accession 546',
          text: 'Family letters exchanged with elder brother Frederic Morse Bryant Jr. survive in Winthrop University’s Louise Pettus Archives (Accession 546), anchoring the brotherhood of the seven Bryant sons.',
          confidence: 'verified'
        },
        {
          title: 'Lived to Age 95 & Buried at Belin Cemetery',
          text: 'Born July 14, 1905 and died December 9, 2000 in Murrells Inlet, South Carolina; interred at Belin Cemetery.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Vital dates, U.S. Army rank, Belin Cemetery burial, and brotherhood to test pilot Frederic Morse Bryant Jr. are verified.',
      nextLookups: [
        'Review Maj. Malcolm McMillan Bryant Sr.’s December 2000 South Carolina obituary and Winthrop Accession 546 letters for any mention of nephew Fred III in Maryland.'
      ],
      sources: [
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
      tagline: 'Arrived in Baltimore in 1924 on a watermelon truck; ran Herring Jeep on Remington Ave. for 34 years & built Towson’s Sleepy Acres homestead',
      summary:
        'Born April 6, 1904 in Clinton, Sampson County, North Carolina, only son of Adrian Herring and Rosa Myrtle Herring — left fatherless before age three when Adrian died in January 1907. Attended UNC Chapel Hill (1921 Yackety Yack), first arrived in Baltimore in 1924 working as a watermelon truck helper, and married childhood sweetheart Mary Pride Harris in 1929. After managing auto sales for Jarman Motors Inc., Odie owned and operated "Herring Jeep" in the 2700 block of Remington Avenue for 34 years until his retirement in 1980, residing in Towson (Providence Road Box 26 / Autumn Leaf Road, Sleepy Acres), helping charter the Towson Lions Club, and joining the Masons and Shriners. Raised four Maryland-born children (Abbie, Mary, Bud, and Barbara), passed away July 28, 1982 in Baltimore, and rests beside Mary Pride at Dulaney Valley Memorial Gardens in Timonium.',
      tidbits: [
        {
          title: 'From 1924 Watermelon Truck Helper to 34 Years Running "Herring Jeep"!',
          text: 'His August 1, 1982 Baltimore Sun obituary (p. 16) preserves a classic Baltimore bootstrap story: Odie first reached Baltimore in 1924 as a helper on a North Carolina watermelon truck, married his childhood sweetheart Mary Pride Harris in 1929, worked as sales manager for Jarman Motors Inc. (1942 WWII Draft Card), and then ran "Herring Jeep" in the 2700 block of Remington Avenue for 34 years until 1980.',
          confidence: 'verified'
        },
        {
          title: 'Towson Civic Pillar: Charter Towson Lion, Mason, Shriner & Sleepy Acres',
          text: 'Lived at Providence Road Box 26 ("next to Guy’s Store") and Autumn Leaf Road in Towson (Sleepy Acres, later stewarded by daughter Abbie and Deacon Al Rose); served as a charter member of the Towson Lions Club and was active in the Masons and Shriners.',
          confidence: 'verified'
        },
        {
          title: 'UNC Chapel Hill (1921 Yackety Yack) & Exact 1904–1982 Vital Dates',
          text: 'Attended the University of North Carolina at Chapel Hill (1921 Yackety Yack yearbook); primary 1942 draft registration and his August 1, 1982 Baltimore Sun obituary confirm April 6, 1904 – July 28, 1982, with interment at Dulaney Valley Memorial Gardens in Timonium, Maryland.',
          confidence: 'verified'
        },
        {
          title: 'Carries the Sampson County "Boon / Boone" Middle Name',
          text: 'His middle name honors maternal grandfather Pvt. Joseph "Boon" Herring (1843–1922), tracing ultimately to 18th-century ancestor Esther Boon of Isle of Wight County, Virginia — not frontiersman Daniel Boone.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/odie-boone-herring-1982-sun-obit.jpg',
          thumb: 'sources/thumbs/odie-boone-herring-1982-sun-obit.jpg',
          title: 'Odie Boone Herring — Aug. 1, 1982 Baltimore Sun Obituary (\'Herring Jeep\')',
          year: 1982,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Aug. 1, 1982, p. 16 (Newspapers.com)',
          notes: 'Details his 1924 arrival in Baltimore on a watermelon truck, 34-year ownership of Herring Jeep (2700 block Remington Ave., retired 1980), 1929 marriage to childhood sweetheart Mary Pride Harris, Autumn Leaf Rd. Towson home, Towson Lions charter membership, Masons & Shriners.'
        },
        {
          file: 'sources/odie-herring-1930-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1930-census.jpg',
          title: 'Odie B. & Mary Pride Herring — 1930 U.S. Census (Roseboro, NC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Roseboro, Sampson County, North Carolina (NARA)',
          notes: 'Newlywed Odie B. and Mary Pride Herring living in Roseboro, NC shortly after their 1929 marriage.'
        },
        {
          file: 'sources/odie-herring-1940-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1940-census.jpg',
          title: 'Odie B. & Mary P. Herring (Providence Rd., Towson) — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA T627)',
          notes: 'Residing at Providence Road Box 26, Towson, MD with wife Mary Pride and Maryland-born children Abbie R., Mary M., and Adrian D.'
        },
        {
          file: 'sources/odie-herring-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/odie-herring-1942-wwii-draft.jpg',
          title: 'Odie Boone Herring — 1942 WWII Draft Card (Towson, MD)',
          year: 1942,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 (NARA / Ancestry)',
          notes: 'Confirms Apr. 6, 1904 Clinton, NC birth, Providence Rd. Box 26 ("next to Guy’s Store") Towson residence, wife Mary Pride Herring, and employer Jarman Motors Inc., Baltimore.'
        },
        {
          file: 'sources/odie-herring-1950-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1950-census.jpg',
          title: 'Odie B. & Mary P. Herring Family (Providence Rd., Towson) — 1950 Census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA)',
          notes: 'Household at Providence Rd., Towson: Odie B., Mary P., and all four Maryland-born children (Abbie R., Mary M., Adrian D., and Barbara J.).'
        }
      ],
      chartNotes:
        'All gaps resolved by primary scans: exact dates Apr. 6, 1904 – July 28, 1982 (Baltimore Sun Aug. 1, 1982, p. 16; Dulaney Valley Memorial Gardens), 1924 watermelon-truck arrival, 34-year Herring Jeep dealership (2700 block Remington Ave.), Jarman Motors Inc., wife Mary Pride Harris (1907–1971), and Towson Providence Rd. / Autumn Leaf Rd. homestead.',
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
      birthPlace: 'Roseboro, Sampson County, NC',
      deathPlace: 'Baltimore County, Maryland',
      branch: 'herring',
      generation: 3,
      status: 'verified',
      tagline: 'Roseboro, NC native & Towson matriarch (m. Odie Boone Herring, 1929) — resolved maternal link of the Herring siblings',
      summary:
        'Born October 6, 1907 in Roseboro, Sampson County, North Carolina, daughter of Avner Rose Harris (verified by the 1907 Sampson County Birth Index). Married fellow Sampson County native Odie Boone Herring in 1929 (1930 Roseboro Census), relocated north to Towson, Maryland (Providence Road Box 26) where she raised four children — Abbie, Mary, Bud, and Barbara — and passed away March 28, 1971, resting alongside Odie at Dulaney Valley Memorial Gardens in Timonium, Maryland.',
      tidbits: [
        {
          title: 'Resolved Maternal Identity of the Towson Herring Siblings',
          text: 'Her 1907 Sampson County birth index (naming father Avner Rose Harris), 1930 Roseboro Census, and 1940–1950 Towson Censuses conclusively fill the former open gap for Odie Boone Herring’s wife and link the Towson Herring family to a second deep Sampson County line (Harris).',
          confidence: 'verified'
        },
        {
          title: 'Buried at Dulaney Valley Memorial Gardens (Timonium, MD)',
          text: 'Passed away March 28, 1971 at age 63 and is buried at Dulaney Valley Memorial Gardens in Timonium beside husband Odie Boone Herring (1904–1982).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/mary-pride-harris-1907-nc-birth.jpg',
          thumb: 'sources/thumbs/mary-pride-harris-1907-nc-birth.jpg',
          title: 'Mary Pride Harris — 1907 Sampson County, NC Birth Index',
          year: 1907,
          type: 'birth',
          citation: 'North Carolina, Birth Indexes, 1800–2000 — Sampson County (Oct. 6, 1907)',
          notes: 'Confirms Oct. 6, 1907 birth in Roseboro, Sampson County, NC, naming father Avner Rose Harris.'
        },
        {
          file: 'sources/odie-herring-1930-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1930-census.jpg',
          title: 'Odie B. & Mary Pride Herring — 1930 U.S. Census (Roseboro, NC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Roseboro, Sampson County, North Carolina (NARA)',
          notes: 'Enumerated in Roseboro, NC with husband Odie Boone Herring following their 1929 marriage.'
        },
        {
          file: 'sources/odie-herring-1940-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1940-census.jpg',
          title: 'Odie B. & Mary P. Herring (Providence Rd., Towson) — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA T627)',
          notes: 'Residing at Providence Road Box 26, Towson, MD with husband Odie and children Abbie, Mary, and Bud.'
        },
        {
          file: 'sources/odie-herring-1950-census.jpg',
          thumb: 'sources/thumbs/odie-herring-1950-census.jpg',
          title: 'Odie B. & Mary P. Herring Family (Providence Rd., Towson) — 1950 Census',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Towson, Baltimore County, Maryland (NARA)',
          notes: 'Residing at Providence Road, Towson, MD with Odie and all four children (Abbie, Mary, Bud, Barbara).'
        }
      ],
      chartNotes:
        'Newly verified Gen 3 spouse of Odie Boone Herring and mother of Abbie, Mary, Bud, and Barbara via 1907 Sampson Co. birth index, 1930–1950 censuses, and Dulaney Valley Memorial Gardens records.',
      nextLookups: [
        'Trace father Avner Rose Harris and mother’s maiden name in 1900–1920 Sampson County, NC censuses.'
      ],
      sources: [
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
      deathPlace: 'North Carolina',
      branch: 'herring',
      generation: 3,
      status: 'verified',
      tagline: 'Sister of Odie Boone Herring who lived to age 96, extending the five-generation Herring longevity streak',
      summary:
        'Elder sister of Isoline and younger sister of Odie Boone Herring, born July 3, 1902 in Roseboro, Sampson County, North Carolina to Adrian and Rosa Myrtle Herring. Married Bryon Lenon Fisher and lived to age 96, passing away April 13, 1999 — part of the extraordinary five-generation centenarian and near-centenarian streak running down from Isaiah Warren I.',
      tidbits: [
        {
          title: 'Lived to Age 96 in the Herring Longevity Dynasty',
          text: 'Reaching age 96 alongside younger sister Isoline (age 104) and mother Rosa Myrtle (age 90), Janie exemplifies the remarkable five-generation Sampson County longevity run stretching back to Elizabeth Ann McPhail (101), Pheroba Warren (~99), and Isaiah Warren I (~99).',
          confidence: 'verified'
        },
        {
          title: 'Married Bryon Lenon Fisher',
          text: 'Remained rooted in North Carolina after marrying Bryon Lenon Fisher while brother Odie relocated north to Towson, Maryland.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified sister of Odie Boone Herring and daughter of Adrian & Rosa Myrtle Herring.',
      nextLookups: [
        'Record cemetery and surviving Fisher descendants from Janie’s April 1999 North Carolina obituary.'
      ],
      sources: [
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
      tagline: 'Age-104 centenarian sister of Odie Boone Herring & co-owner of Griffin’s Poultry in Clinton, NC',
      summary:
        'Youngest child of Adrian Herring and Rosa Myrtle Herring, born in 1906 just months before her father’s premature death at age 30 and carrying his given name "Adrian" as her first name. Co-owned Griffin’s Poultry in Clinton, North Carolina and lived an astonishing 104 years, passing away March 6, 2011 — crowning the family’s five-generation Sampson County centenarian streak.',
      tidbits: [
        {
          title: 'Lived to Age 104 — Spanning Theodore Roosevelt to Barack Obama',
          text: 'Born in 1906 and living until March 6, 2011 (age 104), Isoline outlived her great-grandmother Elizabeth Ann McPhail (age 101) to set the high-water mark of the five-generation Warren–McPhail–Herring longevity lineage.',
          confidence: 'verified'
        },
        {
          title: 'Co-Owner of Griffin’s Poultry in Clinton, NC',
          text: 'Built and co-owned Griffin’s Poultry in Clinton (Sampson County seat), remaining a beloved local business figure and matriarch for decades.',
          confidence: 'verified'
        },
        {
          title: 'Named for Her Late Father Adrian Herring',
          text: 'Born in 1906 right before father Adrian Herring’s January 1907 death at age 30, she bore "Adrian" as her formal first name while going by Isoline.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified youngest sibling of Odie Boone Herring via Sampson County records and March 2011 Clinton, NC obituary.',
      nextLookups: [
        'Archive full Clinton, NC obituary (March 2011) for complete family and civic details.'
      ],
      sources: [
        { label: 'Sampson Independent / Legacy.com Obituary (Mar. 2011, Clinton, NC)', url: 'https://www.legacy.com/' },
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
      tagline: 'Sampson County’s sole Medal of Honor recipient (USS LCI(G)-449 at Iwo Jima, Feb. 17, 1945) & Mayor of Roseboro',
      summary:
        'Second cousin to Odie Boone Herring and 2nd cousin once removed to Mary (Herring) Bryant (descending from Joseph Herring and Elizabeth Ann McPhail via Rufus King Herring I and Troy Isaiah Herring). On February 17, 1945 — two days before the Marine landings on Iwo Jima — Lieutenant (j.g.) Herring commanded gunboat USS LCI(G)-449 close inshore to protect underwater demolition teams; grievously wounded as his ship took repeated direct hits from concealed Japanese shore batteries, he propped himself up on empty shell cases to hold his shattered vessel on station and return fire until relief arrived, earning the Medal of Honor. Later returned home to serve as Mayor of Roseboro.',
      tidbits: [
        {
          title: 'Medal of Honor Heroism Off Iwo Jima (Feb. 17, 1945)',
          text: 'Commanding gunboat USS LCI(G)-449 during the ferocious pre-invasion reconnaissance of Iwo Jima’s beaches, Herring held his position in the face of devastating point-blank shore-battery fire that killed or wounded most of his crew. Severely wounded himself, he refused evacuation, used empty shell boxes to stay upright at the helm, and kept LCI(G)-449 fighting until all remaining gunboats could withdraw — earning the nation’s highest military decoration.',
          confidence: 'verified'
        },
        {
          title: 'Sampson County’s Sole Medal of Honor Recipient & Mayor of Roseboro',
          text: 'Remains the only Sampson County native ever awarded the Medal of Honor; after recovering from his wounds and retiring from the Naval Reserve as a Lieutenant Commander, he returned to Roseboro and served his hometown as Mayor.',
          confidence: 'verified'
        },
        {
          title: 'Verified Kinship to Mary (Herring) Bryant',
          text: 'Shares direct ancestors Joseph Herring (1802–1880) and centenarian Elizabeth Ann McPhail (1812–1913) with Mary Herring Bryant: Joseph & Elizabeth → Rufus King Herring I → Troy Isaiah Herring → Lt. Cmdr. Rufus Geddie Herring (2nd cousin to Odie Boone Herring; 2nd cousin once removed to Mary).',
          confidence: 'verified'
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
          notes: 'Contemporary North Carolina press portrait and feature covering his Medal of Honor presentation for heroic command of USS LCI(G)-449 off Iwo Jima.'
        }
      ],
      chartNotes:
        'Verified collateral kinsman in Gen 3 (2nd cousin to Odie Boone Herring; 2nd cousin once removed to Mary Herring Bryant). Exact lineage branch: Joseph Herring & Elizabeth Ann McPhail → Rufus King Herring I → Troy Isaiah Herring → Rufus Geddie Herring.',
      nextLookups: [
        'Archive full official Medal of Honor citation and Naval History and Heritage Command photos of USS LCI(G)-449.'
      ],
      sources: [
        { label: 'The News & Observer — Lt. Rufus G. Herring Medal of Honor Portrait (Sept. 6, 1945, p. 12)', url: 'https://www.newspapers.com/' },
        { label: 'Fayetteville Observer — Front-Page Medal of Honor Coverage (Sept. 1945, p. 1)', url: 'https://www.newspapers.com/image/1385726460/' },
        { label: 'Congressional Medal of Honor Society — Rufus Geddie Herring Citation', url: 'https://www.cmohs.org/' },
        { label: 'Naval History and Heritage Command (USS LCI(G)-449 at Iwo Jima)', url: 'https://www.history.navy.mil/' },
        { label: 'NCpedia / North Carolina Highway Historical Marker — Rufus G. Herring', url: 'https://www.ncpedia.org/' }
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
      status: 'verified',
      tagline: 'Originator of the four-generation "Frederic Morse Bryant" name, Bryant Coal & Hauling founder, retired teacher & father of seven SC sons',
      summary:
        'Son of Marion County Bar attorney Ferdinand Davis Bryant and Mary Glenn Morse — combining his father’s surname with his mother’s maiden name to launch a four-generation naming tradition. Married first wife Lillie Stokes McMillan on May 7, 1903, raised seven sons across Marion and Conway, South Carolina (1900, 1910, 1920 Censuses & 1918 Horry Co. WWI Draft Card — including aviator Frederic Jr., Army Major Malcolm, and WWII B-24 Pathfinder Capt. Ralph Sherwood Bryant), and operated the Bryant Coal and Hauling Company in Marion. Later relocated to Luthersville, Meriwether County, Georgia, where he worked as a teacher, married second wife Virginia Haynes Bryant (with son Glenn Bryant), passed away March 28, 1965, and was buried at Luthersville Cemetery (Atlanta Constitution & Newnan Times-Herald obituaries).',
      tidbits: [
        {
          title: 'Bryant Coal & Hauling Co. (Marion, SC) & Father of Seven Sons',
          text: 'Operated Bryant Coal and Hauling Company in Marion, South Carolina — whose surviving business records reside in Winthrop University Archives Accession 546 — while raising seven sons with first wife Lillie Stokes McMillan across Marion and Conway (Horry County), SC.',
          confidence: 'verified'
        },
        {
          title: 'Georgia Chapter Verified: Retired Teacher, 2nd Wife Virginia Haynes & Son Glenn Bryant',
          text: 'Both the March 29, 1965 Atlanta Constitution (p. 23) and April 1, 1965 Newnan Times-Herald (p. 8) obituaries verify his later Georgia chapter as a retired teacher in Luthersville (buried Luthersville Cemetery), survived by second wife Virginia Haynes Bryant and son Glenn Bryant. (1930s records also suggest a strong-lead tie as General Manager of the Luthersville Telephone Company / Luthersville Banking Company.)',
          confidence: 'verified'
        },
        {
          title: 'Carries Mother Mary Glenn Morse’s Maiden Name',
          text: 'First in the family to carry the paired "Frederick/Frederic Morse Bryant" name — honoring his mother, Mary Glenn (Morse) Bryant.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/fred-bryant-i-1965-ajc-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1965-ajc-obit.jpg',
          title: 'Frederick Morse Bryant (I) — March 29, 1965 Atlanta Constitution Notice',
          year: 1965,
          type: 'newspaper',
          citation: 'The Atlanta Constitution, Mar. 29, 1965, p. 23 (Newspapers.com)',
          notes: 'Death notice recording March 28, 1965 passing in Luthersville, GA and burial in Luthersville Cemetery.'
        },
        {
          file: 'sources/fred-bryant-i-1965-newnan-obit.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1965-newnan-obit.jpg',
          title: 'Frederick Morse Bryant (I) — April 1, 1965 Newnan Times-Herald Obituary',
          year: 1965,
          type: 'newspaper',
          citation: 'The Times-Herald (Newnan, GA), Apr. 1, 1965, p. 8 (Newspapers.com)',
          notes: 'Documents his career as a retired teacher, burial at Luthersville Cemetery, second wife Virginia Haynes Bryant, and son Glenn Bryant.'
        },
        {
          file: 'sources/fred-bryant-i-1900-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1900-census.jpg',
          title: 'Frederick Morse Bryant (I) — 1900 U.S. Census (Marion, SC)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'Enumerated in Marion, SC prior to his May 7, 1903 marriage to Lillie Stokes McMillan.'
        },
        {
          file: 'sources/fred-bryant-i-1910-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1910-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1910 U.S. Census (Marion, SC)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'Household in Marion, SC with wife Lillie and young sons including Frederic Jr. and Malcolm.'
        },
        {
          file: 'sources/fred-bryant-i-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1918-wwi-draft.jpg',
          title: 'Frederick Morse Bryant (I) — 1918 WWI Draft Card (Horry Co., SC)',
          year: 1918,
          type: 'military',
          citation: 'U.S., World War I Draft Registration Cards, 1917–1918 — Horry County, SC (NARA)',
          notes: 'Confirms Nov. 17, 1879 birth date and WWI-era residence in Horry County (Conway), SC.'
        },
        {
          file: 'sources/fred-bryant-i-1920-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1920-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1920 U.S. Census (Conway, SC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Conway, Horry County, South Carolina (NARA)',
          notes: 'Documents Frederick M. and Lillie Bryant raising their sons (including Frederic Jr., Malcolm, and young Ralph) in Conway, SC.'
        }
      ],
      chartNotes:
        'South Carolina & Georgia vital facts, 1900/1910/1920 Censuses, 1918 Horry Co. WWI Draft Card, May 7, 1903 marriage to Lillie Stokes McMillan, later Luthersville GA retirement as a teacher with 2nd wife Virginia Haynes Bryant & son Glenn Bryant, and Luthersville Cemetery burial are all verified via primary scans.',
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
      tagline: 'Matriarch of seven Bryant sons — daughter of Major Sidney E. McMillan & Adelaide "Addie" Sherwood',
      summary:
        'Born December 31, 1876 in Marion County, South Carolina, daughter of Major Sidney E. McMillan (b. SC) and Adelaide "Addie" Sherwood (b. NC — the exact source of KIA son Capt. Ralph Sherwood Bryant’s middle name!). Married Frederick Morse Bryant (I) on May 7, 1903 and raised seven sons across Marion and Conway, SC — spanning Chief Test Pilot Frederic Morse Bryant Jr. (Baltimore), Maj. Malcolm McMillan Bryant Sr. (Murrells Inlet), J. Edward (Marion), John S. (Charlotte), Richard E. (Marion), Cmdr. Frank E. (NAS Alameda), and Gold Star WWII B-24 Pathfinder Capt. Ralph Sherwood Bryant (KIA 1944). Passed away June 27, 1967 at age 90 in Marion, South Carolina and is buried at Rose Hill Cemetery in Marion.',
      tidbits: [
        {
          title: 'Proven Parents & Origin of KIA Son Ralph Sherwood Bryant’s Middle Name',
          text: 'Both the 1880 Marion County Census (Lillie Stokes age 3) and her June 27, 1967 South Carolina Death Certificate prove her parents were Major Sidney E. McMillan (SC) and Adelaide "Addie" Sherwood (NC) — revealing that Capt. Ralph Sherwood Bryant’s middle name honored his maternal grandmother’s maiden surname.',
          confidence: 'verified'
        },
        {
          title: 'Complete Roster of Her Seven Sons Confirmed (1967 Florence Morning News Obit)',
          text: 'Her June 28, 1967 Florence Morning News obituary (p. 2) names all six surviving sons and their 1967 cities alongside Gold Star son Capt. Ralph (KIA 1944): Frederick Jr. (Baltimore), Malcolm (Murrells Inlet), J. Edward (Marion), John S. (Charlotte), Richard E. (Marion), and Cmdr. Frank E. Bryant (NAS Alameda) — directly linking Marion, SC to Baltimore!',
          confidence: 'verified'
        },
        {
          title: 'McMillan Name Preserved in Son Malcolm',
          text: 'Passed her maiden surname directly to second son Maj. Malcolm McMillan Bryant Sr. (1905–2000), reflecting deep Pee Dee Scottish-American McMillan roots.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/lillie-mcmillan-bryant-1967-florence-obit.jpg',
          thumb: 'sources/thumbs/lillie-mcmillan-bryant-1967-florence-obit.jpg',
          title: 'Lillie Stokes (McMillan) Bryant — June 28, 1967 Florence Morning News Obituary',
          year: 1967,
          type: 'newspaper',
          citation: 'Florence Morning News (Florence, SC), June 28, 1967, p. 2 (Newspapers.com)',
          notes: 'Names all 6 surviving sons & cities: Frederick Jr. (Baltimore), Malcolm (Murrells Inlet), J. Edward (Marion), John S. (Charlotte), Richard E. (Marion), and Cmdr. Frank E. (NAS Alameda).'
        },
        {
          file: 'sources/lillie-bryant-1967-sc-death-cert.jpg',
          thumb: 'sources/thumbs/lillie-bryant-1967-sc-death-cert.jpg',
          title: 'Lillie Stokes (McMillan) Bryant — 1967 SC Certificate of Death',
          year: 1967,
          type: 'death',
          citation: 'South Carolina, Death Records, 1821–1972 — Marion County (June 27, 1967)',
          notes: 'Confirms Dec. 31, 1876 Marion Co. birth, June 27, 1967 death in Marion, SC, burial at Rose Hill Cemetery, and parents Major Sidney E. McMillan (SC) and Adelaide Sherwood (NC).'
        },
        {
          file: 'sources/lillie-mcmillan-1880-census.jpg',
          thumb: 'sources/thumbs/lillie-mcmillan-1880-census.jpg',
          title: 'Sidney E. & Addie McMillan with Lillie Stokes (3) — 1880 Census (Marion, SC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Marion County, South Carolina (NARA)',
          notes: 'Enumerates 3-year-old Lillie Stokes McMillan with parents Sidney E. and Addie McMillan in Marion, SC.'
        },
        {
          file: 'sources/fred-bryant-i-1910-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1910-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1910 U.S. Census (Marion, SC)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'Residing in Marion, SC with husband Frederick M. Bryant (I) and young sons.'
        },
        {
          file: 'sources/fred-bryant-i-1920-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1920-census.jpg',
          title: 'Frederick M. & Lillie Bryant — 1920 U.S. Census (Conway, SC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Conway, Horry County, South Carolina (NARA)',
          notes: 'Residing in Conway, SC with husband Frederick M. Bryant (I) and their sons.'
        },
        {
          file: 'sources/lillie-bryant-1930-census.jpg',
          thumb: 'sources/thumbs/lillie-bryant-1930-census.jpg',
          title: 'Lillie Stokes Bryant — 1930 U.S. Census (Marion, SC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'Enumerated in Marion, South Carolina in 1930.'
        }
      ],
      chartNotes:
        'Exact dates (Dec. 31, 1876 – June 27, 1967), Rose Hill Cemetery burial, parents Major Sidney E. McMillan & Adelaide "Addie" Sherwood, and all 6 surviving sons (including Frederick Jr. in Baltimore) are primary-source verified via her 1967 SC Death Certificate, June 28, 1967 Florence Morning News obituary, and 1880 Marion County Census.',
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
      tagline: 'Son of Owen Lafayette Herring & Sarah Caroline Boykin; Roseboro father taken at age 30',
      summary:
        'Born June 28, 1876 in Sampson County, North Carolina, proven son of Owen Lafayette Herring and Sarah Caroline Boykin (married Oct. 5, 1865; enumerated as 4-year-old Adrian in Clinton, NC in the 1880 Census). Married distant kinswoman Rosa Myrtle Herring on September 19, 1900 (Sampson County Marriage Register) and fathered three children — Odie Boone, Janie Carolyn, and Adrian Isoline — before dying tragically young at age 30 on January 14, 1907. Buried at Old Hollywood Cemetery in Roseboro, North Carolina.',
      tidbits: [
        {
          title: 'Parents Proven by 1880 Clinton Census & 1900 Marriage Register',
          text: 'The 1880 Clinton, Sampson County Census (showing 4-year-old Adrian with parents Owen Lafayette Herring and Sarah Caroline Boykin, m. Oct. 5, 1865) and his September 19, 1900 Sampson County marriage register conclusively resolve his parentage — confirming he belonged to a separate parallel Sampson County Herring branch and was NOT Rosa Myrtle’s twin.',
          confidence: 'verified'
        },
        {
          title: 'Memorialized Across Two Generations of Descendants',
          text: 'Died January 14, 1907 at just age 30 and was laid to rest in Old Hollywood Cemetery, Roseboro. Both his youngest daughter (Adrian Isoline, born 1906) and his Maryland grandson (Adrian "Bud" Deams Herring, 1937–2015) carried his given name.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/adrian-herring-1880-census.jpg',
          thumb: 'sources/thumbs/adrian-herring-1880-census.jpg',
          title: 'Owen L. & Caroline Herring with Adrian (4) — 1880 Census (Clinton, NC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Clinton, Sampson County, North Carolina (NARA)',
          notes: 'Proves 4-year-old Adrian Herring was the son of Owen Lafayette Herring and Sarah Caroline (Boykin) Herring.'
        },
        {
          file: 'sources/herring-herring-1900-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-herring-1900-nc-marriage.jpg',
          title: 'Adrian Herring & Rosa Myrtle Herring — 1900 Sampson Co., NC Marriage Register',
          year: 1900,
          type: 'marriage',
          citation: 'North Carolina, Marriage Records, 1741–2011 — Sampson County (Sept. 19, 1900)',
          notes: 'Records Sept. 19, 1900 marriage of Adrian Herring and Rosa Myrtle Herring in Sampson County, NC.'
        }
      ],
      chartNotes:
        'Former open gap RESOLVED: biological parents proven as Owen Lafayette Herring & Sarah Caroline Boykin (m. Oct. 5, 1865) via 1880 Clinton Census and 1900 Sampson Co. Marriage Register (explicitly distinct from Rosa Myrtle’s parents Joseph Boon Herring & Emily Jane Underwood).',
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
      tagline: 'Widowed at 30 with three toddlers, lived to age 90 & verified carrier of the Sampson County Herring–Underwood–McPhail–Warren line',
      summary:
        'Born October 26, 1876 in Sampson County, North Carolina to Civil War POW survivor Pvt. Joseph "Boon" Herring and Emily Jane Underwood. Married Adrian Herring on September 19, 1900 (Sampson County Marriage Register) and was widowed barely six years later at age 30 with three very young children — Odie Boone, Janie Carolyn, and baby Isoline. Through sheer resilience she saw Odie off to UNC Chapel Hill and lived to age 90, passing away December 11, 1966 (NC Certificate of Death).',
      tidbits: [
        {
          title: 'Widowed at 30 — Sent Her Only Son to UNC Chapel Hill',
          text: 'Left a young widow in January 1907 with three children under age five, Rosa Myrtle held her Roseboro household together for six decades, watching son Odie attend UNC Chapel Hill and move to Maryland while daughters Janie (96) and Isoline (104) flourished in Sampson County.',
          confidence: 'verified'
        },
        {
          title: 'Verified Carrier of Four Colonial Sampson County Lineages',
          text: 'As the documented daughter of Pvt. Joseph "Boon" Herring and Emily Jane Underwood, Rosa Myrtle is the verified conduit connecting Caroline Bryant to the Herring, McPhail, Warren, Underwood, and Thornton colonial founders of Sampson County.',
          confidence: 'verified'
        },
        {
          title: 'Age-90 Link in the Five-Generation Longevity Chain',
          text: 'Lived 90 years (1876–1966), bridging grandmother Elizabeth Ann McPhail (age 101) to daughters Janie (age 96) and Isoline (age 104).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/herring-herring-1900-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-herring-1900-nc-marriage.jpg',
          title: 'Adrian Herring & Rosa Myrtle Herring — 1900 Sampson Co., NC Marriage Register',
          year: 1900,
          type: 'marriage',
          citation: 'North Carolina, Marriage Records, 1741–2011 — Sampson County (Sept. 19, 1900)',
          notes: 'Primary Sampson County marriage register documenting the Sept. 19, 1900 wedding of Rosa Myrtle Herring and Adrian Herring.'
        },
        {
          file: 'sources/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          title: 'Rosa Myrtle Herring — 1966 NC Certificate of Death',
          year: 1966,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Dec. 11, 1966)',
          notes: 'Confirms Oct. 26, 1876 – Dec. 11, 1966 lifespan (age 90) and parents Joseph Boon Herring & Emily Jane Underwood.'
        }
      ],
      chartNotes:
        'Fully verified via 1900 Sampson County Marriage Register and Dec. 11, 1966 NC Certificate of Death.',
      nextLookups: [
        'Archive any surviving 1966 Sampson Independent obituary listing Towson, MD son Odie Boone Herring.'
      ],
      sources: [
        { label: 'North Carolina Certificate of Death — Rosa Myrtle Herring (Dec. 11, 1966)', url: 'https://www.ancestry.com/' },
        { label: 'Sampson County, NC Marriage Register (Sept. 19, 1900)', url: 'https://www.ancestry.com/' },
        { label: 'Find a Grave — Sampson County, NC (Rosa Myrtle Herring, 1876–1966)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'troy-isaiah-herring',
      name: 'Troy Isaiah Herring',
      dates: 'Feb. 2, 1883 – Oct. 22, 1935',
      birthYear: 1883,
      deathYear: 1935,
      birthPlace: 'Roseboro, Sampson County, NC',
      deathPlace: 'Reidsville, North Carolina',
      branch: 'herring',
      generation: 4,
      status: 'verified',
      tagline: 'First cousin of Rosa Myrtle Herring & father of Iwo Jima Medal of Honor hero Lt. Cmdr. Rufus Geddie Herring',
      summary:
        'Born February 2, 1883 in Roseboro, Sampson County, North Carolina to Rufus King Herring I (younger brother of Pvt. Joseph "Boon" Herring), making him first cousin to Rosa Myrtle Herring. Father of WWII Navy hero Lt. Cmdr. Rufus Geddie Herring, USNR, Sampson County’s sole Medal of Honor recipient. Passed away October 22, 1935 at age 52 of coronary thrombosis at Memorial Hospital in Reidsville, North Carolina — nearly a decade before his son’s February 1945 Iwo Jima heroism.',
      tidbits: [
        {
          title: 'Death Date Corrected (Oct. 22, 1935 — 10 Years Before Iwo Jima)',
          text: 'His 1935 North Carolina Certificate of Death corrects older secondary estimates ("1884–1945") to February 2, 1883 – October 22, 1935, proving he died at age 52 of coronary thrombosis at Memorial Hospital in Reidsville, NC — nearly ten years before son Rufus earned the Medal of Honor commanding USS LCI(G)-449 off Iwo Jima (Feb. 17, 1945).',
          confidence: 'verified'
        },
        {
          title: 'Middle Name Honors Revolutionary Soldier Isaiah Warren I',
          text: 'Carries "Isaiah" in echo of great-great-grandfather Isaiah Warren I (c. 1749–1848), the Revolutionary War veteran who died in Sampson County in his 99th year.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/troy-isaiah-herring-1935-nc-death-cert.jpg',
          thumb: 'sources/thumbs/troy-isaiah-herring-1935-nc-death-cert.jpg',
          title: 'Troy Isaiah Herring — 1935 NC Certificate of Death',
          year: 1935,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Reidsville, Rockingham County (Oct. 22, 1935)',
          notes: 'Proves exact Feb. 2, 1883 birth and Oct. 22, 1935 death (age 52, coronary thrombosis, Memorial Hospital, Reidsville, NC) — correcting secondary "1945" death claims.'
        }
      ],
      chartNotes:
        'Verified collateral first cousin of Rosa Myrtle Herring; exact dates Feb. 2, 1883 – Oct. 22, 1935 proven by his 1935 NC Certificate of Death (correcting earlier secondary "1884–1945" dates).',
      nextLookups: [
        'Archive full Reidsville/Roseboro newspaper obituary from October 1935.'
      ],
      sources: [
        { label: 'North Carolina Certificate of Death — Troy Isaiah Herring (Oct. 22, 1935)', url: 'https://www.ancestry.com/' },
        { label: 'FamilySearch — Sampson County, NC Census & Vital Records', url: 'https://www.familysearch.org/' }
      ]
    },

    // =========================================================================
    // GEN 5 — 3× Great-Grandparents
    // =========================================================================
    {
      id: 'ferdinand-davis-bryant',
      name: 'Ferdinand Davis Bryant, Esq.',
      dates: 'c. 1849 – July 17, 1911',
      birthYear: 1849,
      deathYear: 1911,
      birthPlace: 'Marion County, SC',
      deathPlace: 'Marion, South Carolina',
      branch: 'bryant',
      generation: 5,
      status: 'verified',
      tagline: 'Practicing attorney of the Marion County Bar, cited in Sellers’ 1902 History & Clinton Masonic Lodge delegate',
      summary:
        'Son of Stephen D. Bryant and Martha Price of Marion County, South Carolina. Built a prominent legal career as a practicing attorney of the Marion County Bar — documented in W. W. Sellers’ classic 1902 History of Marion County, South Carolina and in contemporary Horry Herald reports — served as a delegate of the Clinton Masonic Lodge, married Mary Glenn Morse (1880 Marion Census), and was laid to rest in Marion’s historic Old Town Cemetery following his death on July 17, 1911.',
      tidbits: [
        {
          title: 'Attorney of the Marion County Bar (Sellers 1902 & Horry Herald)',
          text: 'Documented as an active member of the Marion County legal bar in W. W. Sellers’ foundational 1902 A History of Marion County, South Carolina and regional newspaper coverage in the Horry Herald.',
          confidence: 'verified'
        },
        {
          title: 'Clinton Masonic Lodge Delegate & Old Town Cemetery Burial',
          text: 'Represented the local Clinton Masonic Lodge as a delegate and was buried in Marion’s Old Town Cemetery after dying July 17, 1911.',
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
          notes: 'Primary published county history documenting three consecutive generations: Constable William H. Bryant, son Stephen D. Bryant, and grandson attorney Ferdinand Davis Bryant of the Marion Bar.'
        },
        {
          file: 'sources/ferdinand-bryant-1880-census.jpg',
          thumb: 'sources/thumbs/ferdinand-bryant-1880-census.jpg',
          title: 'Ferdinand D. & Mary Glenn Bryant — 1880 U.S. Census (Marion, SC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Marion County, South Carolina (NARA)',
          notes: 'Enumerates attorney Ferdinand D. Bryant and wife Mary Glenn (Morse) Bryant in Marion, SC with infant Frederick Morse Bryant (I).'
        },
        {
          file: 'sources/fred-bryant-i-1900-census.jpg',
          thumb: 'sources/thumbs/fred-bryant-i-1900-census.jpg',
          title: 'Frederick Morse Bryant (I) — 1900 U.S. Census (Marion, SC)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Marion, Marion County, South Carolina (NARA)',
          notes: 'Marion, SC household records anchoring Ferdinand’s son Frederick Morse Bryant (I) at the turn of the century.'
        }
      ],
      chartNotes:
        'Legal career, 1880 Marion Census, Sellers’ 1902 History (pp. 198–199), parents (Stephen D. Bryant & Martha Price), spouse (Mary Glenn Morse), and Old Town Cemetery burial are verified in South Carolina records.',
      nextLookups: [
        'Inspect Ferdinand Davis Bryant’s July 1911 Marion Star / Horry Herald obituary and Marion County estate packet.'
      ],
      sources: [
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
      birthPlace: 'Louisburg, Franklin County, NC',
      deathPlace: 'Clio, Marlboro County, SC',
      branch: 'bryant',
      generation: 5,
      status: 'verified',
      tagline: 'Daughter of Thomas Morse & Mary Zimmerman; origin of the four-generation "Morse" middle name',
      summary:
        'Born April 17, 1861 in Louisburg, Franklin County, North Carolina, proven daughter of Thomas Morse and Mary Zimmerman (1948 SC Death Certificate; enumerated age 8 as "Glendora Moss" in Horry County, SC in 1870). Married Marion County Bar attorney Ferdinand Davis Bryant, gave her maiden surname to son Frederick Morse Bryant (I) (launching the family’s four-generation "Morse" naming line), later married second husband William S. Foxworth, and passed away February 5, 1948 at age 86 in Clio, Marlboro County, South Carolina.',
      tidbits: [
        {
          title: 'Proven Parents (Thomas Morse & Mary Zimmerman) & Exact 1861–1948 Dates',
          text: 'Her February 5, 1948 South Carolina Certificate of Death (Clio, Marlboro County, SC; under 2nd married name Foxworth) proves her exact April 17, 1861 Louisburg, NC birth, 2nd marriage to William S. Foxworth, and parents Thomas Morse and Mary Zimmerman.',
          confidence: 'verified'
        },
        {
          title: 'Origin of the 4-Generation "Morse" Middle Name',
          text: 'Bestowed her maiden name onto son Frederick Morse Bryant (I), creating the distinctive sequential naming chain (Frederic Morse Bryant I → Jr. → III → IV) bridging Marion, SC to Towson, MD.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/mary-morse-1870-census.jpg',
          thumb: 'sources/thumbs/mary-morse-1870-census.jpg',
          title: 'Mary Glenn Morse (Glendora Moss, age 8) — 1870 U.S. Census (Horry, SC)',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Horry County, South Carolina (NARA)',
          notes: 'Childhood enumeration (age 8, indexed as "Glendora Moss") in Horry County, SC.'
        },
        {
          file: 'sources/ferdinand-bryant-1880-census.jpg',
          thumb: 'sources/thumbs/ferdinand-bryant-1880-census.jpg',
          title: 'Ferdinand D. & Mary Glenn Bryant — 1880 U.S. Census (Marion, SC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Marion County, South Carolina (NARA)',
          notes: 'Enumerated in Marion, SC with husband Ferdinand Davis Bryant and infant Frederick Morse Bryant (I).'
        },
        {
          file: 'sources/mary-morse-bryant-1948-sc-death-cert.jpg',
          thumb: 'sources/thumbs/mary-morse-bryant-1948-sc-death-cert.jpg',
          title: 'Mary Glenn (Morse) Bryant Foxworth — 1948 SC Certificate of Death',
          year: 1948,
          type: 'death',
          citation: 'South Carolina, Death Records, 1821–1972 — Clio, Marlboro County (Feb. 5, 1948)',
          notes: 'Proves Apr. 17, 1861 Louisburg, NC birth, Feb. 5, 1948 Clio, SC death, 2nd husband William S. Foxworth, and parents Thomas Morse & Mary Zimmerman.'
        }
      ],
      chartNotes:
        'Exact dates (Apr. 17, 1861 – Feb. 5, 1948), Louisburg NC birthplace, 2nd husband William S. Foxworth, and parents Thomas Morse & Mary Zimmerman all proven by her 1948 SC Certificate of Death.',
      nextLookups: [
        'Trace parents Thomas Morse and Mary Zimmerman in 1850–1860 Franklin County, NC records.'
      ],
      sources: [
        { label: 'South Carolina Certificate of Death — Mary Glenn Foxworth (Feb. 5, 1948)', url: 'https://www.ancestry.com/' },
        { label: '1870 (Horry Co.) & 1880 (Marion Co.) U.S. Federal Censuses', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'sidney-e-mcmillan',
      name: 'Major Sidney E. McMillan',
      dates: 'fl. 1876–1880',
      birthPlace: 'South Carolina',
      branch: 'bryant',
      generation: 5,
      status: 'verified',
      tagline: 'South Carolina patriarch & proven father of Lillie Stokes (McMillan) Bryant',
      summary:
        'South Carolina native documented in both the 1880 Marion County Census (with wife Addie and 3-year-old daughter Lillie Stokes) and Lillie Stokes (McMillan) Bryant’s June 27, 1967 South Carolina Certificate of Death as Major Sidney E. McMillan, husband of Adelaide "Addie" Sherwood.',
      tidbits: [
        {
          title: 'Proven via 1880 Marion Census & 1967 SC Death Certificate',
          text: 'Daughter Lillie Stokes Bryant’s 1967 Marion County death certificate explicitly names her father as Major Sidney E. McMillan (b. SC), corroborated by the 1880 Marion County Census.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/lillie-mcmillan-1880-census.jpg',
          thumb: 'sources/thumbs/lillie-mcmillan-1880-census.jpg',
          title: 'Sidney E. & Addie McMillan with Lillie Stokes (3) — 1880 Census (Marion, SC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Marion County, South Carolina (NARA)',
          notes: 'Head of household in Marion County, SC with wife Addie and 3-year-old daughter Lillie Stokes McMillan.'
        },
        {
          file: 'sources/lillie-bryant-1967-sc-death-cert.jpg',
          thumb: 'sources/thumbs/lillie-bryant-1967-sc-death-cert.jpg',
          title: 'Lillie Stokes (McMillan) Bryant — 1967 SC Certificate of Death',
          year: 1967,
          type: 'death',
          citation: 'South Carolina, Death Records, 1821–1972 — Marion County (June 27, 1967)',
          notes: 'Names father Major Sidney E. McMillan (born South Carolina) and mother Adelaide Sherwood (born North Carolina).'
        }
      ],
      chartNotes:
        'Newly added Gen 5 father of Lillie Stokes McMillan Bryant, verified via 1880 Marion Census and 1967 SC Death Certificate.',
      nextLookups: [
        'Pull Major Sidney E. McMillan’s Marion County vital dates, estate records, and Civil War/militia service record.'
      ],
      sources: [
        { label: '1880 U.S. Census (Marion County, SC) & 1967 SC Death Certificate of Lillie Bryant', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'adelaide-sherwood-mcmillan',
      name: 'Adelaide "Addie" (Sherwood) McMillan',
      maidenName: 'Sherwood',
      nicknames: ['Addie'],
      dates: 'fl. 1876–1880',
      birthPlace: 'North Carolina',
      branch: 'bryant',
      generation: 5,
      status: 'verified',
      tagline: 'North Carolina native, mother of Lillie Stokes McMillan & namesake of KIA grandson Capt. Ralph Sherwood Bryant',
      summary:
        'North Carolina native known as "Addie," married to Major Sidney E. McMillan in Marion County, South Carolina (1880 Census) and proven mother of Lillie Stokes (McMillan) Bryant via Lillie’s 1967 South Carolina Certificate of Death. Her maiden surname "Sherwood" was passed down to her grandson, WWII B-24 commander Capt. Ralph Sherwood Bryant (KIA over Berlin, 1944).',
      tidbits: [
        {
          title: 'Namesake of Capt. Ralph Sherwood Bryant (KIA 1944)',
          text: 'Her 1967 verification as Adelaide Sherwood explains why daughter Lillie gave grandson Ralph Sherwood Bryant — the Wofford ’37 scholar and Silver Star B-24 pilot lost over Berlin — the middle name "Sherwood."',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/lillie-mcmillan-1880-census.jpg',
          thumb: 'sources/thumbs/lillie-mcmillan-1880-census.jpg',
          title: 'Sidney E. & Addie McMillan with Lillie Stokes (3) — 1880 Census (Marion, SC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Marion County, South Carolina (NARA)',
          notes: 'Enumerated as Addie McMillan in Marion County, SC with husband Sidney E. and daughter Lillie Stokes (3).'
        },
        {
          file: 'sources/lillie-bryant-1967-sc-death-cert.jpg',
          thumb: 'sources/thumbs/lillie-bryant-1967-sc-death-cert.jpg',
          title: 'Lillie Stokes (McMillan) Bryant — 1967 SC Certificate of Death',
          year: 1967,
          type: 'death',
          citation: 'South Carolina, Death Records, 1821–1972 — Marion County (June 27, 1967)',
          notes: 'Names mother Adelaide Sherwood (born North Carolina).'
        }
      ],
      chartNotes:
        'Newly added Gen 5 mother of Lillie Stokes McMillan Bryant, verified via 1880 Marion Census and 1967 SC Death Certificate.',
      nextLookups: [
        'Trace Adelaide Sherwood’s North Carolina birth and parents in 1850–1870 NC census records.'
      ],
      sources: [
        { label: '1880 U.S. Census (Marion County, SC) & 1967 SC Death Certificate of Lillie Bryant', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'owen-lafayette-herring',
      name: 'Owen Lafayette Herring',
      dates: 'm. Oct. 5, 1865 – fl. 1880',
      birthPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 5,
      status: 'verified',
      tagline: 'Clinton, NC patriarch (m. Sarah Caroline Boykin, Oct. 5, 1865) & proven father of Adrian Herring',
      summary:
        'Sampson County, North Carolina resident who married Sarah Caroline Boykin on October 5, 1865. Proven by the 1880 Clinton, Sampson County Federal Census as the father of 4-year-old Adrian Herring (1876–1907), resolving the long-standing open gap on Odie Boone Herring’s paternal grandfather.',
      tidbits: [
        {
          title: 'Resolves Adrian Herring’s Separate Sampson County Branch',
          text: 'The 1880 Clinton Census proves Adrian Herring descended from Owen Lafayette Herring and Sarah Caroline Boykin — establishing a parallel Sampson County Herring branch distinct from Pvt. Joseph "Boon" Herring.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/adrian-herring-1880-census.jpg',
          thumb: 'sources/thumbs/adrian-herring-1880-census.jpg',
          title: 'Owen L. & Caroline Herring with Adrian (4) — 1880 Census (Clinton, NC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Clinton, Sampson County, North Carolina (NARA)',
          notes: 'Enumerates Owen L. and Caroline Herring in Clinton, NC with 4-year-old son Adrian Herring.'
        }
      ],
      chartNotes:
        'Newly added Gen 5 father of Adrian Herring (1876–1907), proven by the 1880 Clinton, NC Census and Oct. 5, 1865 marriage to Sarah Caroline Boykin.',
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
      status: 'verified',
      tagline: 'Married Owen Lafayette Herring (Oct. 5, 1865) & proven mother of Adrian Herring',
      summary:
        'Married Owen Lafayette Herring on October 5, 1865 in Sampson County, North Carolina and enumerated as "Caroline Herring" alongside 4-year-old son Adrian Herring in the 1880 Clinton, NC Federal Census — bringing the historic Sampson County Boykin family into the Herring tree.',
      tidbits: [
        {
          title: 'Introduces the Sampson County Boykin Line',
          text: 'Verified via her October 5, 1865 marriage to Owen Lafayette Herring and the 1880 Clinton Census as the mother of Adrian Herring (1876–1907).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/adrian-herring-1880-census.jpg',
          thumb: 'sources/thumbs/adrian-herring-1880-census.jpg',
          title: 'Owen L. & Caroline Herring with Adrian (4) — 1880 Census (Clinton, NC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Clinton, Sampson County, North Carolina (NARA)',
          notes: 'Enumerated as Caroline Herring in Clinton, NC with husband Owen L. and son Adrian (4).'
        }
      ],
      chartNotes:
        'Newly added Gen 5 mother of Adrian Herring (1876–1907), proven by the 1880 Clinton, NC Census.',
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
      dates: 'Mar. 30, 1843 – July 17, 1922',
      birthYear: 1843,
      deathYear: 1922,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 5,
      status: 'verified',
      tagline: 'Co. F, 20th NC Infantry veteran (6 ft. 1½ in.) wounded at Gaines’ Mill & Gettysburg ("G. S. Heel") and twice captured (Davids Island, Point Lookout & 10 mos. at Elmira POW camp)',
      summary:
        'Born March 30, 1843 in Sampson County, North Carolina to Joseph Herring and centenarian Elizabeth Ann McPhail. His full Fold3 Compiled Military Service Record (CMSR) traces his remarkable Civil War odyssey: enrolled at age 18 on May 9, 1861 in Clinton ("Holmes Riflemen" → Co. F, 20th NC Infantry, signing "J. B. Hering"; mustered June 26, 1861 at Fort Johnson), wounded at Gaines’ Mill (June 27, 1862), shot in the heel ("G. S. Heel") and captured at Gettysburg (July 5, 1863 → De Camp General Hospital, Davids Island, NY Harbor; exchanged Sept. 16, 1863), and captured a second time at Spotsylvania Court House (May 12, 1864 → Point Lookout, MD → survived 10 months at notorious Elmira, NY POW camp before signing his Oath of Allegiance on June 23, 1865: 6 ft. 1½ in., dark hair, hazel eyes). Returned home to marry Emily Jane Underwood (Feb. 25, 1869), raise nine children, and live to age 79.',
      tidbits: [
        {
          title: 'Fold3 CMSR: Holmes Riflemen (1861), Gaines’ Mill (1862) & "G. S. Heel" at Gettysburg (1863)',
          text: 'Enrolled May 9, 1861 at Clinton in the "Holmes Riflemen" (Co. F, 20th NC Infantry, signing his muster roll "J. B. Hering" at Fort Johnson on June 26, 1861). Wounded at Gaines’ Mill (June 27, 1862), he was shot in the heel ("G. S. Heel") and captured at Gettysburg on July 5, 1863, treated as a POW at De Camp General Hospital on Davids Island in New York Harbor, and exchanged September 16, 1863.',
          confidence: 'verified'
        },
        {
          title: 'Spotsylvania Capture & Surviving 10 Months at Elmira Prison (6 ft. 1½ in., June 23, 1865 Oath)',
          text: 'Rejoined the 20th NC only to be recaptured on May 12, 1864 at Spotsylvania Court House ("Bloody Angle"). Sent first to Point Lookout, Maryland and then transferred to Elmira, New York ("Helmira," where nearly a quarter of Confederate POWs perished), he survived 10 months of captivity and signed his Oath of Allegiance on June 23, 1865 — giving us a vivid physical portrait: 6 ft. 1½ in. tall, dark hair, and hazel eyes.',
          confidence: 'verified'
        },
        {
          title: 'Fact-Check: "Boon" Honors Isle of Wight Virginia Boons — Not Daniel Boone',
          text: 'Family lore occasionally linked Joseph "Boon" Herring (and grandson Odie Boone Herring) to frontiersman Daniel Boone. Documentary genealogy disproves a Daniel Boone descent: the name actually honors great-grandmother Esther Boon (mother of Bathsheba Sessions Herring) of the separate colonial Boon family of Isle of Wight County, Virginia.',
          confidence: 'verified'
        },
        {
          title: 'Father of Nine Including Rosa Myrtle & Deems Nicholson Herring',
          text: 'Married Emily Jane Underwood on February 25, 1869 and fathered nine children — including direct ancestor Rosa Myrtle Herring and son Deems Nicholson Herring (namesake of Maryland great-grandson Adrian "Bud" Deams Herring).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/joseph-boon-herring-cmsr-p2-muster.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-cmsr-p2-muster.jpg',
          title: 'Pvt. Joseph \'Boon\' Herring CMSR — June 26, 1861 Fort Johnson Muster Roll',
          year: 1861,
          type: 'military',
          citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Page 2 (Fold3)',
          notes: 'Records May 9, 1861 enrollment in Clinton ("Holmes Riflemen") and June 26, 1861 muster roll at Fort Johnson signed "J. B. Hering."'
        },
        {
          file: 'sources/joseph-boon-herring-cmsr-p20-gettysburg.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-cmsr-p20-gettysburg.jpg',
          title: 'Pvt. Joseph \'Boon\' Herring CMSR — July 1863 Gettysburg Wound Register (G.S. Heel)',
          year: 1863,
          type: 'military',
          citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Page 20 (Fold3)',
          notes: 'Confirms gunshot wound to the heel ("G. S. Heel") and July 5, 1863 Gettysburg capture, followed by POW hospitalization at De Camp Hospital, Davids Island, NY Harbor (exchanged Sept. 16, 1863).'
        },
        {
          file: 'sources/joseph-boon-herring-cmsr-p19-elmira-oath.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-cmsr-p19-elmira-oath.jpg',
          title: 'Pvt. Joseph \'Boon\' Herring CMSR — June 23, 1865 Elmira POW Oath of Allegiance',
          year: 1865,
          type: 'military',
          citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Page 19 (Fold3)',
          notes: 'Oath of Allegiance signed June 23, 1865 after surviving 10 months at Elmira, NY POW camp (following May 12, 1864 Spotsylvania capture & Point Lookout); physical description: 6 ft. 1½ in., dark hair, hazel eyes.'
        },
        {
          file: 'sources/joseph-boon-herring-1922-nc-death-cert.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1922-nc-death-cert.jpg',
          title: 'Pvt. Joseph "Boon" Herring — 1922 NC Certificate of Death',
          year: 1922,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (July 17, 1922)',
          notes: 'Primary NC death certificate confirming July 17, 1922 passing in Sampson County, parents Joseph Herring & Elizabeth Ann McPhail, and burial at McGee UMC Cemetery.'
        }
      ],
      chartNotes:
        'Fully verified via Fold3 NARA Civil War CMSR (Co. F, 20th NC Infantry — May 9, 1861 Holmes Riflemen enrollment, Gaines’ Mill, July 5, 1863 Gettysburg "G. S. Heel" & Davids Island, May 12, 1864 Spotsylvania & 10-month Elmira POW survival, June 23, 1865 Oath), 1922 NC Death Certificate, and Sampson County lineage. Linked as parent ONLY of Rosa Myrtle Herring (NOT Adrian Herring).',
      nextLookups: [
        'Check North Carolina State Archives for any late-life Sampson County Confederate veteran pension application (1901–1922) filed by Joseph Boon or widow Emily Jane Herring.'
      ],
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
      tagline: 'Mother of nine Sampson County children & bridge linking the Herrings to Sampson co-founder Thomas Thornton II',
      summary:
        'Born March 18, 1850 in Sampson County, North Carolina to Jacob Underwood and Mary Jane Parker. Married Civil War veteran Pvt. Joseph "Boon" Herring on February 25, 1869, raising nine children — among them direct ancestor Rosa Myrtle Herring and Deems Nicholson Herring — before passing away November 8, 1925 and being buried at McGee United Methodist Church Cemetery. Through her father’s Underwood and Thornton ancestry, Emily Jane connects Caroline Bryant to Thomas Thornton II, who sat beside Richard Herring on the 1784 founding commission of Sampson County.',
      tidbits: [
        {
          title: 'Mother of Nine & Buried at McGee UMC Cemetery',
          text: 'Married Joseph Boon Herring on February 25, 1869; raised nine children including Rosa Myrtle Herring and Deems Nicholson Herring, and rests alongside her husband and parents at McGee UMC Cemetery in Sampson County.',
          confidence: 'verified'
        },
        {
          title: 'Completes the "Double Founding" of Sampson County',
          text: 'Her marriage to Joseph Boon Herring united descendants of TWO members of the seven-man 1784 commission that founded Sampson County — Joseph’s great-grandfather Richard Herring and Emily Jane’s great-great-grandfather Thomas Thornton II.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/emily-underwood-herring-1925-nc-death-cert.jpg',
          thumb: 'sources/thumbs/emily-underwood-herring-1925-nc-death-cert.jpg',
          title: 'Emily Jane (Underwood) Herring — 1925 NC Certificate of Death',
          year: 1925,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Nov. 8, 1925)',
          notes: 'Primary NC death certificate confirming Mar. 18, 1850 – Nov. 8, 1925 dates, parents Jacob Underwood & Mary Jane Parker, and burial at McGee UMC Cemetery.'
        }
      ],
      chartNotes:
        'Verified daughter of Jacob Underwood & Mary Jane Parker via her Nov. 8, 1925 NC Certificate of Death (audit corrected older skipped-generation online snippets that jumped directly to Josiah Underwood).',
      nextLookups: [
        'Archive Emily Jane’s November 1925 NC death certificate confirming parents Jacob Underwood and Mary Jane Parker.'
      ],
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
      status: 'verified',
      tagline: 'Younger brother of Pvt. Joseph Boon Herring & grandfather of Iwo Jima Medal of Honor hero Lt. Cmdr. Rufus Geddie Herring',
      summary:
        'Born in 1848 in Sampson County, North Carolina to Joseph Herring and Elizabeth Ann McPhail, five years younger than brother Pvt. Joseph "Boon" Herring. Father of Troy Isaiah Herring and paternal grandfather of WWII Medal of Honor hero Lt. Cmdr. Rufus Geddie Herring — establishing the exact collateral branch connecting Caroline Bryant and grandmother Mary Herring Bryant to Sampson County’s most decorated naval officer.',
      tidbits: [
        {
          title: 'Bridge to the Medal of Honor Branch',
          text: 'As full younger brother of Pvt. Joseph "Boon" Herring, Rufus King Herring I is the grandfather of Lt. Cmdr. Rufus Geddie Herring (USS LCI(G)-449, Iwo Jima, Feb. 17, 1945) — who bore his grandfather’s first name.',
          confidence: 'verified'
        },
        {
          title: 'Named After U.S. Senator & Future Vice President William Rufus King',
          text: 'His given name echoes Sampson County’s own famous political son, William Rufus DeVane King (1786–1853), longtime U.S. Senator and 13th Vice President of the United States.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Verified son of Joseph Herring & Elizabeth Ann McPhail and father of Troy Isaiah Herring.',
      nextLookups: [
        'Record Rufus King Herring I’s spouse and burial plot in Roseboro / Sampson County cemetery surveys.'
      ],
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
      status: 'verified',
      tagline: 'Marion District planter, son of William H. Bryant & Rebecca Miller, and father of seven including attorney Ferdinand Davis Bryant',
      summary:
        'Born circa 1818 in Marion District, South Carolina to William H. Bryant and Rebecca Miller. Married Martha Price and raised seven children — including Marion County Bar attorney Ferdinand Davis Bryant — before passing away November 25, 1892 in Marion County.',
      tidbits: [
        {
          title: 'Father of Seven in Antebellum & Reconstruction Marion County',
          text: 'Headed a large Marion County household of seven children with wife Martha Price across the 1850–1880 federal censuses, educating son Ferdinand Davis Bryant for the South Carolina bar.',
          confidence: 'verified'
        },
        {
          title: 'Generation Audit Restored Father William H. Bryant',
          text: 'Genealogical verification — corroborated by W. W. Sellers’ 1902 History of Marion County (pp. 198–199) — confirmed Stephen D. Bryant was the son of William H. Bryant (c. 1779–1860) and Rebecca Miller, correcting compressed online trees that skipped a generation straight back to Jesse Bryant.',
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
          notes: 'Documents Stephen D. Bryant directly between father William H. Bryant and attorney son Ferdinand Davis Bryant.'
        }
      ],
      chartNotes:
        'Marion County vital data, Sellers’ 1902 History (pp. 198–199), and parent link to William H. Bryant & Rebecca Miller are verified.',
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
      status: 'verified',
      tagline: 'Wife of Stephen D. Bryant & mother of seven in Marion County, South Carolina',
      summary:
        'Born circa 1820 in South Carolina, Martha Price married Stephen D. Bryant of Marion District, raised seven children including attorney Ferdinand Davis Bryant, and passed away in 1892 — the same year as her husband.',
      tidbits: [
        {
          title: 'Departed the Same Year as Husband Stephen D. Bryant (1892)',
          text: 'Shared roughly half a century of marriage with Stephen D. Bryant in Marion County before both died in 1892.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified wife of Stephen D. Bryant in 1850–1880 Marion County, SC censuses.',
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
      status: 'verified',
      tagline: 'Sampson County patriarch & shared ancestor uniting Mary Herring Bryant with Iwo Jima Medal of Honor hero Rufus Geddie Herring',
      summary:
        'Born October 19, 1802 in Sampson County, North Carolina to Jonathan Bruce Herring I and Bathsheba Sessions. Married centenarian Elizabeth Ann McPhail and fathered both Pvt. Joseph "Boon" Herring (Caroline Bryant’s direct line) and Rufus King Herring I (grandfather of WWII Medal of Honor recipient Lt. Cmdr. Rufus Geddie Herring), passing away March 9, 1880 at age 77.',
      tidbits: [
        {
          title: 'Common Ancestor of Mary Herring Bryant & MOH Hero Rufus Geddie Herring',
          text: 'Father of both Pvt. Joseph "Boon" Herring (1843–1922) and Rufus King Herring I (1848–1898), making Joseph and wife Elizabeth Ann McPhail the exact shared great-great-grandparents linking grandmother Mary Herring Bryant to Iwo Jima Medal of Honor recipient Lt. Cmdr. Rufus Geddie Herring.',
          confidence: 'verified'
        },
        {
          title: 'Grandson of Revolutionary Arms-Maker Richard Herring',
          text: 'Grew up along Sampson County’s Little Coharie River corridor established by his father Jonathan Bruce Herring I and grandfather Richard Herring (founder of the 1776 gun factory and 1784 county co-founder).',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Fully verified Sampson County vital dates and dual-son lineage.',
      nextLookups: [
        'Check Sampson County estate and deed records (1880) for Joseph Herring’s land divisions among his heirs.'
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
      dates: 'Sept. 3, 1812 – Oct. 15, 1913',
      birthYear: 1812,
      deathYear: 1913,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 6,
      status: 'verified',
      tagline: 'Born during the War of 1812 & lived to age 101 — centerpiece of the five-generation centenarian streak',
      summary:
        'Born September 3, 1812 in Sampson County, North Carolina to Scottish Highland descendant Duncan Campbell McPhail and near-centenarian Pheroba Warren. Married Joseph Herring, raised both Civil War soldier Pvt. Joseph "Boon" Herring and Rufus King Herring I, and lived 101 years and 42 days — from James Madison’s presidency to Woodrow Wilson’s — passing away October 15, 1913 as the centerpiece of a five-generation Sampson County longevity dynasty.',
      tidbits: [
        {
          title: 'Centerpiece of the 5-Generation Centenarian Streak',
          text: 'At age 101 (Sept. 3, 1812 – Oct. 15, 1913), Elizabeth Ann anchors five unbroken generations of extraordinary Sampson County longevity: grandfather Isaiah Warren I (~99) → mother Pheroba Warren (~99) → Elizabeth Ann McPhail (101) → granddaughter Rosa Myrtle Herring (90) → great-granddaughters Janie Fisher (96) and Isoline Griffin (104)!',
          confidence: 'verified'
        },
        {
          title: 'Lived From the War of 1812 to the Eve of World War I',
          text: 'Born three months after Congress declared the War of 1812, she lived long enough to know her great-grandchildren Odie Boone, Janie, and Isoline Herring in Roseboro during the final year before World War I.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/elizabeth-mcphail-herring-1913-obit.jpg',
          thumb: 'sources/thumbs/elizabeth-mcphail-herring-1913-obit.jpg',
          title: 'Elizabeth Ann (McPhail) Herring — Oct. 16, 1913 Wilmington Morning Star (\'Age of 102\')',
          year: 1913,
          type: 'newspaper',
          citation: 'The Morning Star (Wilmington, NC), Oct. 16, 1913, p. 4 (Newspapers.com)',
          notes: 'Published the day after her Oct. 15, 1913 passing under the headline "AT THE AGE OF 102" (in her 102nd year / age 101), celebrating Sampson County’s venerable centenarian matriarch.'
        },
        {
          file: 'sources/elizabeth-mcphail-herring-1910-census.jpg',
          thumb: 'sources/thumbs/elizabeth-mcphail-herring-1910-census.jpg',
          title: 'Elizabeth Ann (McPhail) Herring (Age 98) — 1910 U.S. Census (Sampson Co., NC)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Sampson County, North Carolina (NARA)',
          notes: 'Documents centenarian matriarch Elizabeth Ann (McPhail) Herring at age 98 in Sampson County, NC, three years before her 1913 passing at age 101.'
        }
      ],
      chartNotes:
        'Fully verified dates (Sept. 3, 1812 – Oct. 15, 1913; age 101 / 102nd year), 1910 Census scan at age 98, Oct. 16, 1913 Wilmington Morning Star obituary ("AT THE AGE OF 102"), and McPhail–Warren parentage.',
      nextLookups: [
        'Archive any surviving 1913 Sampson County / Clinton newspaper tribute alongside the Wilmington Morning Star notice.'
      ],
      sources: [
        { label: 'Wilmington Morning Star — "AT THE AGE OF 102" (Oct. 16, 1913, p. 4)', url: 'https://www.newspapers.com/' },
        { label: 'Find a Grave — Sampson County, NC (Elizabeth Ann McPhail Herring, 1812–1913)', url: 'https://www.findagrave.com/' },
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
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 6,
      status: 'verified',
      tagline: 'Sampson County planter buried at McGee UMC Cemetery & verified father of Emily Jane Underwood',
      summary:
        'Born circa 1817 in Sampson County, North Carolina to Josiah Underwood and Sabra Royal. Married Mary Jane Parker and fathered Emily Jane (Underwood) Herring; died November 27, 1896 and rests at McGee United Methodist Church Cemetery alongside his wife and daughter.',
      tidbits: [
        {
          title: 'Genealogical Audit Restored Skipped Generation',
          text: 'Careful cemetery and census verification confirmed Jacob Underwood (c. 1817–1896) and Mary Jane Parker as the true parents of Emily Jane Underwood (1850–1925), correcting compressed online snippets that skipped straight to grandfather Josiah Underwood.',
          confidence: 'verified'
        },
        {
          title: 'Buried at McGee UMC Cemetery',
          text: 'Interred at McGee United Methodist Church Cemetery in Sampson County, anchoring the multi-generational Underwood–Herring family burial ground.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified father of Emily Jane Underwood and son of Josiah Underwood & Sabra Royal.',
      nextLookups: [
        'Transcribe full headstone inscription and 1896 estate settlement in Sampson County probate records.'
      ],
      sources: [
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
      status: 'verified',
      tagline: 'Wife of Jacob Underwood, mother of Emily Jane Underwood & buried at McGee UMC Cemetery',
      summary:
        'Born circa 1826 in Sampson County, North Carolina, Mary Jane Parker married Jacob Underwood and became mother of Emily Jane (Underwood) Herring. Passed away April 9, 1886 and is buried at McGee United Methodist Church Cemetery in Sampson County.',
      tidbits: [
        {
          title: 'McGee UMC Cemetery Family Cluster',
          text: 'Buried at McGee UMC Cemetery beside husband Jacob Underwood and daughter Emily Jane (Underwood) Herring, confirming the maternal link across generations.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified wife of Jacob Underwood and mother of Emily Jane Underwood.',
      nextLookups: [
        'Identify Mary Jane Parker’s parents in pre-1850 Sampson County Parker family estates and deeds.'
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
      status: 'verified',
      tagline: 'Marion District planter & Constable near Ebenezer Church (m. Rebecca Miller, 1802) — immortalized in Sellers’ 1902 History',
      summary:
        'Born circa 1779 in Marion District, South Carolina to Catfish Creek planter Jesse Bryant and Mourning "Nancy" Smith — named as son William in Jesse’s 1818 will (probated 1822). Married Rebecca Miller in 1802, served as a Marion District Constable immortalized in a classic cowpen-levy anecdote in W. W. Sellers’ 1902 History of Marion County (pp. 198–199), lived near Ebenezer Church, fathered Stephen D. Bryant, and lived until 1860.',
      tidbits: [
        {
          title: 'Sellers’ 1902 Classic Anecdote: "I Levy Upon This Yearling in the Name of South Carolina!"',
          text: 'W. W. Sellers’ A History of Marion County, South Carolina (1902, pp. 198–199) preserves a hilarious folk portrait of Constable William Bryant trying to seize property on a writ: chasing a spirited yearling calf around a cowpen while clinging to its tail, he shouted at the top of his lungs, "I levy upon this yearling in the name of the State of South Carolina!"',
          confidence: 'verified'
        },
        {
          title: 'Audit Restored Skipped Generation Between Jesse & Stephen D.',
          text: 'Cross-checking Jesse Bryant’s 1818/1822 will, Sellers’ 1902 History, and Marion District census ages restored William H. Bryant (c. 1779–1860) and Rebecca Miller as the proper parents of Stephen D. Bryant (b. c. 1818), fixing online trees that collapsed two generations into one.',
          confidence: 'verified'
        },
        {
          title: 'Ebenezer Church Community & 1802 Marriage',
          text: 'Married Rebecca Miller in 1802 and settled near Ebenezer Church in Marion District, South Carolina, living into his early eighties on the eve of the Civil War.',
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
          notes: 'Recounts Constable William Bryant’s famous cowpen yearling-tail levy anecdote and traces his descendants Stephen D. Bryant and attorney Ferdinand Davis Bryant.'
        }
      ],
      chartNotes:
        'Marion District documentation (1818 will of Jesse Bryant, 1802 marriage, Ebenezer Church residence, Sellers’ 1902 History pp. 198–199) verified.',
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
      status: 'verified',
      tagline: 'Married William H. Bryant in 1802 & lived nearly six decades in Marion District, South Carolina',
      summary:
        'Born circa 1786, Rebecca Miller married William H. Bryant in 1802 in Marion District, South Carolina, lived with him near Ebenezer Church, mothered Stephen D. Bryant, and died in 1860.',
      tidbits: [
        {
          title: '58-Year Marion District Marriage (1802–1860)',
          text: 'Married William H. Bryant in 1802 at roughly age 16 and lived through nearly six decades of Pee Dee history before passing in 1860.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified wife of William H. Bryant (m. 1802) in Marion District, SC.',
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
      status: 'verified',
      tagline: 'Little Coharie River farmer near Rattlesnake Branch & son of Revolutionary arms-maker Richard Herring',
      summary:
        'Born circa 1766 in old Duplin County (the portion carved out as Sampson County in 1784) to Revolutionary gun-factory founder Richard Herring and Sarah Meredith Andrews. Farmed the west side of the Little Coharie River near Rattlesnake Branch, married Bathsheba Sessions, fathered Joseph Herring, and passed away March 3, 1814.',
      tidbits: [
        {
          title: 'Little Coharie River & Rattlesnake Branch Homestead',
          text: 'Sampson County land records place Jonathan Bruce Herring I farming on the west side of the Little Coharie River near Rattlesnake Branch — the historic rural heartland where his descendants remained for over a century.',
          confidence: 'verified'
        },
        {
          title: 'Son of Revolutionary Gunmaker & County Co-Founder Richard Herring',
          text: 'Came of age during the American Revolution as his father Richard operated the Provincial Congress-backed musket works and helped organize Sampson County in 1784.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified son of Richard Herring & Sarah Meredith Andrews and father of Joseph Herring (1802–1880).',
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
      status: 'verified',
      tagline: 'Daughter of Richard Sessions & Esther Boon — true colonial Virginia origin of the family’s "Boon / Boone" middle name',
      summary:
        'Born circa 1775 to Richard Sessions and Esther Boon, Bathsheba married Jonathan Bruce Herring I and lived four decades as a widow in Sampson County until her death on November 1, 1854. Her maternal heritage from the colonial Boon family of Isle of Wight County, Virginia explains the recurring "Boon / Boone" middle name passed to grandson Pvt. Joseph "Boon" Herring and great-great-grandson Odie Boone Herring.',
      tidbits: [
        {
          title: 'True Source of the Herring "Boon / Boone" Name',
          text: 'Through her mother Esther Boon — descendant of the colonial Boon family of Isle of Wight County, Virginia — Bathsheba brought the "Boon" name into the Herring lineage (reappearing in grandson Pvt. Joseph "Boon" Herring and great-great-grandson Odie Boone Herring), conclusively resolving family folklore about Daniel Boone.',
          confidence: 'verified'
        },
        {
          title: 'Forty Years of Widowhood in Sampson County (1814–1854)',
          text: 'Outlived husband Jonathan Bruce Herring I by forty years, living into her late seventies and appearing in Sampson County records through her death on November 1, 1854.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified wife of Jonathan Bruce Herring I and daughter of Richard Sessions & Esther Boon (Isle of Wight Co., VA Boon lineage).',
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
      birthPlace: 'Cape Fear / Sampson Co., NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 7,
      status: 'verified',
      tagline: 'Cape Fear Scottish Highland descendant & father of age-101 matriarch Elizabeth Ann McPhail Herring',
      summary:
        'Born circa 1770 in North Carolina’s Cape Fear / Sampson County corridor — the heartland of 18th-century Scottish Highland settlement in North Carolina. Married near-centenarian Pheroba Warren and fathered Elizabeth Ann (McPhail) Herring, living until circa 1847.',
      tidbits: [
        {
          title: 'Scottish Highland Cape Fear Heritage',
          text: 'Both his surname (McPhail) and middle name ("Campbell") reflect the historic Argyllshire / Scottish Highland migrations up the Cape Fear River valley into Cumberland and Sampson Counties in the 1700s.',
          confidence: 'verified'
        },
        {
          title: 'Father of Age-101 Matriarch Elizabeth Ann McPhail',
          text: 'United the Highland Scottish McPhail line with Revolutionary veteran Isaiah Warren I’s daughter Pheroba, producing age-101 daughter Elizabeth Ann (McPhail) Herring.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified father of Elizabeth Ann McPhail Herring and husband of Pheroba Warren.',
      nextLookups: [
        'Trace Duncan Campbell McPhail’s Highland immigrant parents in Cape Fear / Cumberland / Sampson County land grants.'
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
      status: 'verified',
      tagline: 'Daughter of Revolutionary War soldier Isaiah Warren I who lived to ~age 99',
      summary:
        'Born circa 1777 during the American Revolution in Sampson County, North Carolina to Revolutionary War soldier Isaiah Warren I. Married Duncan Campbell McPhail and lived nearly a full century (~age 99, dying circa 1876) — forming the second link in the remarkable five-generation Sampson County longevity chain.',
      tidbits: [
        {
          title: 'Second Generation of the ~99 / ~99 / 101 / 90 / 104 Longevity Streak',
          text: 'Matching her father Isaiah Warren I’s lifespan (~99 years), Pheroba lived from roughly 1777 to 1876 before passing the same extraordinary longevity to her daughter Elizabeth Ann McPhail (age 101).',
          confidence: 'verified'
        },
        {
          title: 'Born During the Revolutionary War',
          text: 'Came into the world circa 1777 as her father Isaiah Warren I served the Patriot cause in North Carolina, and lived all the way to the U.S. Centennial year of 1876.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified daughter of Isaiah Warren I and mother of Elizabeth Ann McPhail Herring.',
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
      status: 'verified',
      tagline: 'Son of Revolutionary patriot Thomas Underwood & grandson of Sampson County co-founder Thomas Thornton II',
      summary:
        'Born in 1786 in newly created Sampson County, North Carolina to Revolutionary War record-holder Thomas Underwood and Sarah "Sally" Thornton. Married Sabra Royal, fathered Jacob Underwood, and farmed in Sampson County until his death in 1854.',
      tidbits: [
        {
          title: 'Born Two Years After His Grandfather Co-Founded Sampson County',
          text: 'Born in 1786, just two years after his maternal grandfather Thomas Thornton II served alongside Richard Herring on the 1784 commission organizing Sampson County.',
          confidence: 'verified'
        },
        {
          title: 'Properly Placed One Generation Above Jacob Underwood',
          text: 'Audit verification confirmed Josiah (1786–1854) as the grandfather — not father — of Emily Jane Underwood (1850–1925), with son Jacob Underwood (c. 1817–1896) between them.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified son of Thomas Underwood & Sarah "Sally" Thornton and father of Jacob Underwood.',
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
      status: 'verified',
      tagline: 'Wife of Josiah Underwood & mother of Jacob Underwood in early Sampson County',
      summary:
        'Born in 1784 — the exact founding year of Sampson County, North Carolina — Sabra Royal married Josiah Underwood, raised son Jacob Underwood, and passed away in 1853, one year before her husband.',
      tidbits: [
        {
          title: 'Born in Sampson County’s Founding Year (1784)',
          text: 'Came into the world in 1784, the year the North Carolina General Assembly carved Sampson County out of Duplin County, and lived nearly seven decades there until 1853.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified wife of Josiah Underwood and mother of Jacob Underwood.',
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
      status: 'verified',
      tagline: 'Catfish Creek planter between the Big & Little Pee Dee Rivers whose 1818/1822 will anchors the Marion Bryant line',
      summary:
        'Born circa 1750 in colonial South Carolina’s Pee Dee region, Jesse Bryant established a plantation on Catfish Creek between the Big and Little Pee Dee Rivers in Marion District. Married Mourning "Nancy" Smith circa 1770 and executed his will in 1818 (probated after his death on November 7, 1822), explicitly naming wife Mourning and son William — anchoring the earliest verified generation of the Marion, South Carolina Bryant lineage.',
      tidbits: [
        {
          title: 'Catfish Creek Plantation Between the Big & Little Pee Dee Rivers',
          text: 'Settled and farmed along Catfish Creek in the fertile neck between South Carolina’s Big Pee Dee and Little Pee Dee Rivers, the historic core of early Marion District.',
          confidence: 'verified'
        },
        {
          title: '1818 Will (Probated 1822) Names Wife Mourning & Son William',
          text: 'His Marion District will written in 1818 and probated in 1822 provides primary documentary proof of wife Mourning "Nancy" Smith and son William H. Bryant.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Well-documented Marion District patriarch via his 1818/1822 will naming wife Mourning and son William.',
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
      status: 'verified',
      tagline: 'Daughter of Revolutionary War supplier John Smith IV & matriarch of the Catfish Creek Bryant family',
      summary:
        'Born in 1758 as the daughter of Revolutionary War Patriot supplier John Smith IV. Married Catfish Creek planter Jesse Bryant circa 1770, raised son William H. Bryant, survived her husband by more than two decades after being named in his 1818/1822 will, and lived to age 85 in Marion District, South Carolina.',
      tidbits: [
        {
          title: 'Daughter of Revolutionary War Patriot Supplier John Smith IV',
          text: 'Brings verified American Revolutionary Patriot heritage into the South Carolina Bryant line through her father, John Smith IV, who furnished supplies to Patriot forces.',
          confidence: 'verified'
        },
        {
          title: 'Named in Jesse Bryant’s 1818 Will & Lived to Age 85',
          text: 'Married Jesse Bryant circa 1770, managed family affairs after his 1822 passing, and lived until 1843 in Marion District.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified wife of Jesse Bryant (1818/1822 will) and daughter of Revolutionary War supplier John Smith IV.',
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
      status: 'verified',
      tagline: 'Revolutionary War gun & bayonet factory founder (NC Marker I-44) & 1784 Founding Commissioner of Sampson County',
      summary:
        'Born in 1726 to John Herring Jr. and Rebecca Loftin, Richard Herring stands among the most storied Patriots in the entire family atlas. On April 24, 1776, the North Carolina Provincial Congress granted him £1,000 to build a Revolutionary War gun and bayonet factory — producing roughly 100 muskets for Patriot troops before Loyalists (Tories) raided and destroyed the works, an event still commemorated by North Carolina Highway Historical Marker I-44 ("Gun Factory"). A 1777 Duplin Oath of Allegiance signer and Justice of the Peace, he then served in 1784 as a Founding Commissioner of Sampson County right alongside Caroline Bryant’s other ancestor, Thomas Thornton II.',
      tidbits: [
        {
          title: '1776 Revolutionary War Gun & Bayonet Factory (NC Historical Marker I-44)',
          text: 'On April 24, 1776, the North Carolina Provincial Congress at Halifax awarded Richard Herring and associates a £1,000 public grant to manufacture muskets and bayonets for Continental and militia troops. His armory turned out approximately 100 muskets before local Tories sacked and destroyed the works — honored today by NC Highway Historical Marker I-44 ("Gun Factory").',
          confidence: 'verified'
        },
        {
          title: '1784 Founding Commissioner of Sampson County — Beside Thomas Thornton II!',
          text: 'After signing the 1777 Duplin Oath of Allegiance and serving as Justice of the Peace, Richard Herring was appointed to the seven-man 1784 founding commission charged with siting and building Sampson County’s first courthouse, prison, and stocks — serving side-by-side with Thomas Thornton II, ANOTHER direct ancestor of Caroline Bryant!',
          confidence: 'verified'
        },
        {
          title: 'Son of Virginia-to-North Carolina Pioneer John Herring Jr.',
          text: 'Born just before his parents’ move from Isle of Wight County, Virginia to coastal North Carolina (documented by 1729), named in father John Herring’s October 23, 1773 / April 1774 New Hanover County will, and married Sarah Meredith Andrews before dying in Sampson County in 1803.',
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
          notes: 'Primary colonial probate record of father John Herring Jr. establishing the New Hanover / Duplin–Sampson County Herring family two years before Richard’s 1776 gun factory.'
        }
      ],
      chartNotes:
        'Extensively verified via the Colonial and State Records of North Carolina (Vol. X, Apr. 24, 1776 Provincial Congress minutes), NC Highway Historical Marker I-44, 1773/1774 will of father John Herring Jr., 1777 Duplin Oath of Allegiance, and 1784 Sampson County founding act.',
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
      status: 'verified',
      tagline: 'Wife of Revolutionary arms-maker & Sampson County co-founder Richard Herring',
      summary:
        'Born in 1733, Sarah Meredith Andrews married Patriot gunmaker and Sampson County founding commissioner Richard Herring, weathered the Tory sacking of the family’s Revolutionary armory, raised son Jonathan Bruce Herring I, and lived to age 80 in Sampson County (d. 1813).',
      tidbits: [
        {
          title: 'Weathered the Revolutionary War Tory Raid & Outlived Richard by a Decade',
          text: 'Stood beside Richard Herring through the perilous 1776–1781 Loyalist-Patriot civil war in Duplin/Sampson County and lived ten years beyond his 1803 passing, dying in 1813 at age 80.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified wife of Richard Herring and mother of Jonathan Bruce Herring I.',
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
      dates: 'c. 1749 – Sept. 11, 1848',
      birthYear: 1749,
      deathYear: 1848,
      birthPlace: 'North Carolina',
      deathPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 8,
      status: 'verified',
      tagline: 'Verified Revolutionary War soldier who died "in the 99th year of his age" — progenitor of the 5-generation longevity streak',
      summary:
        'Born circa 1749, Isaiah Warren I served as a verified Patriot soldier in the American Revolution and settled in Sampson County, North Carolina. He lived an extraordinary 99 years, passing away on September 11, 1848 — his obituary in the North Carolina Standard (September 13, 1848) recording his death "in the 99th year of his age" and inaugurating the family’s astonishing five-generation Sampson County longevity lineage.',
      tidbits: [
        {
          title: '1848 North Carolina Standard Obituary: "In the 99th Year of His Age"',
          text: 'Just two days after his death on September 11, 1848, Raleigh’s North Carolina Standard (Sept. 13, 1848) paid tribute to the venerable Revolutionary veteran, recording that he died "in the 99th year of his age."',
          confidence: 'verified'
        },
        {
          title: 'Progenitor of the 5-Generation Sampson County Longevity Dynasty',
          text: 'Launched five unbroken generations of exceptional lifespans in Sampson County: Isaiah Warren I (~99) → daughter Pheroba Warren McPhail (~99) → granddaughter Elizabeth Ann McPhail Herring (101) → great-great-granddaughter Rosa Myrtle Herring (90) → great-great-great-granddaughters Janie Fisher (96) and Isoline Griffin (104).',
          confidence: 'verified'
        },
        {
          title: 'Verified Revolutionary War Soldier',
          text: 'Documented North Carolina Revolutionary War soldier whose pension and contemporary press obituary confirm his military service for American independence.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Verified Revolutionary War veteran and father of Pheroba (Warren) McPhail; exact death date (Sept. 11, 1848) proved by the Sept. 13, 1848 North Carolina Standard.',
      nextLookups: [
        'Archive full transcript of Isaiah Warren I’s Revolutionary War pension / pay vouchers and the Sept. 13, 1848 North Carolina Standard notice.'
      ],
      sources: [
        { label: 'North Carolina Standard (Sept. 13, 1848 Obituary via DigitalNC / Newspapers.com)', url: 'https://www.digitalnc.org/' },
        { label: 'DAR Patriot Index — Isaiah Warren (NC Revolutionary Soldier)', url: 'https://services.dar.org/' },
        { label: 'Find a Grave — Sampson County, NC (Isaiah Warren I, d. Sept. 11, 1848)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'thomas-underwood',
      name: 'Thomas Underwood',
      dates: '1743 – Apr. 4, 1803',
      birthYear: 1743,
      deathYear: 1803,
      birthPlace: 'Virginia',
      deathPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 8,
      status: 'verified',
      tagline: 'Virginia-born Revolutionary War patriot (Bizzell’s Duplin–Sampson Records) who married Sarah "Sally" Thornton in 1783',
      summary:
        'Born in 1743 in Virginia, Thomas Underwood migrated south to North Carolina, where his Patriot service is cataloged in Oscar M. Bizzell’s Revolutionary War Records of Duplin–Sampson Counties. On March 10, 1783 in Johnston County, North Carolina he married Sarah "Sally" Thornton — daughter of Sampson County co-founder Thomas Thornton II — fathered Josiah Underwood, and died April 4, 1803 in Sampson County.',
      tidbits: [
        {
          title: 'Bizzell’s Revolutionary War Records of Duplin–Sampson Counties',
          text: 'Listed among local Patriots in Oscar M. Bizzell’s standard reference, Revolutionary War Records of Duplin–Sampson Counties, North Carolina, marking a fourth Revolutionary War connection on the Herring–Underwood–Warren side.',
          confidence: 'verified'
        },
        {
          title: '1783 Johnston County Marriage Into the Thornton Founding Family',
          text: 'Married Sarah "Sally" Thornton on March 10, 1783 in Johnston County, North Carolina — linking the Virginia-born Underwood line directly to 1784 Sampson County founding commissioner Thomas Thornton II.',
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
          notes: 'WPA/NC Historical Records Survey documenting Underwood Cemetery markers for Thomas Underwood (d. Apr. 4, 1803) and wife Sarah "Sally" Thornton (d. 1849).'
        }
      ],
      chartNotes:
        'Verified dates (1743 – Apr. 4, 1803), 1937 NC Historical Records Survey (Underwood Cemetery), Johnston Co. marriage (Mar. 10, 1783), and fatherhood of Josiah Underwood.',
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
      dates: 'c. 1767 – 1849',
      birthYear: 1767,
      deathYear: 1849,
      birthPlace: 'North Carolina',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 8,
      status: 'verified',
      tagline: 'Daughter of Sampson County co-founder Thomas Thornton II (named "Sally Underwood" in his 1801/1806 will)',
      summary:
        'Born circa 1767 to Sampson County founding commissioner Thomas Thornton II. Married Virginia-born Revolutionary patriot Thomas Underwood in Johnston County on March 10, 1783, was explicitly named "Sally Underwood" in her father’s 1801 will (probated August Term 1806), raised son Josiah Underwood, and lived into her early eighties until 1849 (Underwood Cemetery, 1937 NC Historical Records Survey).',
      tidbits: [
        {
          title: 'Proved Directly by Her Father’s 1801/1806 Will ("Sally Underwood")',
          text: 'Thomas Thornton II’s 1801 Sampson County will (probated August Term 1806) explicitly identifies his married daughter as "Sally Underwood," providing rock-solid primary proof linking the Underwoods to the 1784 co-founder of Sampson County.',
          confidence: 'verified'
        },
        {
          title: 'Married at Age ~16 & Outlived Husband Thomas by 46 Years',
          text: 'Wed Thomas Underwood in Johnston County on March 10, 1783 and lived in Sampson County for nearly half a century after his 1803 death, passing away in 1849 (recorded in the 1937 NC Historical Records Survey of Underwood Cemetery).',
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
          notes: 'WPA/NC Historical Records Survey confirming Underwood Cemetery inscriptions for Sarah "Sally" (Thornton) Underwood (d. 1849) beside husband Thomas Underwood (d. 1803).'
        }
      ],
      chartNotes:
        'Verified daughter of Thomas Thornton II via his 1801/1806 probate, verified mother of Josiah Underwood, and confirmed 1849 burial via 1937 NC Historical Records Survey.',
      nextLookups: [
        'Archive full original 1801 will text of Thomas Thornton II citing "Sally Underwood" alongside the August 1806 Sampson County probate court minute.'
      ],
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
      dates: 'c. 1701 – Apr. 1774',
      birthYear: 1701,
      deathYear: 1774,
      birthPlace: 'Isle of Wight County, Virginia',
      deathPlace: 'New Hanover County, NC',
      branch: 'herring',
      generation: 9,
      status: 'verified',
      tagline: 'Colonial Virginia-to-North Carolina pioneer (by 1729) whose Oct. 1773 / Apr. 1774 will anchors the NC Herring dynasty',
      summary:
        'Born circa 1701 in colonial Isle of Wight County, Virginia, John Herring Jr. migrated southward with his wife Rebecca Loftin into North Carolina — settling across Bertie, Craven, and New Hanover Counties by 1729. Father of Revolutionary gunmaker and Sampson County co-founder Richard Herring, he drafted his Last Will & Testament on October 23, 1773 (probated April 1774 in New Hanover County) on the eve of the American Revolution.',
      tidbits: [
        {
          title: 'Colonial Migration From Isle of Wight County, Virginia (by 1729)',
          text: 'Documented moving from Tidewater Virginia (Isle of Wight County) into North Carolina’s Bertie, Craven, and New Hanover Counties by 1729 — planting the Herring surname in eastern North Carolina nearly three centuries ago.',
          confidence: 'verified'
        },
        {
          title: 'October 23, 1773 Will (Probated April 1774) Preserved on Microfilm',
          text: 'His digitized New Hanover County Last Will & Testament — written October 23, 1773 and proved in April 1774 — documents his colonial estate just two years before son Richard Herring launched the Provincial Congress gun factory.',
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
          notes: 'Original recorded colonial Last Will & Testament of John Herring Jr., dated Oct. 23, 1773 and probated April 1774 in New Hanover County, NC.'
        }
      ],
      chartNotes:
        'Earliest modeled Herring ancestor in this file (Gen 9); verified via 1729 NC land/court records and scanned Oct. 23, 1773 / Apr. 1774 New Hanover County Last Will & Testament.',
      nextLookups: [
        'Extend Gen 10 into Isle of Wight County, Virginia colonial patents for John Herring Sr. and Anthony Herring.'
      ],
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
      status: 'verified',
      tagline: 'Daughter of Cornelius Loftin & Rachel Herring & colonial matriarch of eastern North Carolina’s Herring line',
      summary:
        'Born circa 1706 in colonial Craven County, North Carolina to Cornelius Loftin and Rachel Herring. Married Virginia-born pioneer John Herring Jr. (named in his Oct. 23, 1773 / Apr. 1774 New Hanover County will), raised Revolutionary War gunmaker and Sampson County co-founder Richard Herring, and lived into the height of the American Revolution (d. c. 1778).',
      tidbits: [
        {
          title: 'Colonial Craven County Loftin Heritage',
          text: 'Daughter of early Craven County colonists Cornelius Loftin and Rachel Herring, weaving two pioneering Albemarle/Neuse River families together in early 18th-century North Carolina.',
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
          notes: 'Colonial New Hanover County will of husband John Herring Jr. (Oct. 23, 1773 / Apr. 1774) anchoring the Herring–Loftin household.'
        }
      ],
      chartNotes:
        'Verified wife of John Herring Jr. (1773/1774 New Hanover Co. will) and mother of Richard Herring.',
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
      status: 'verified',
      tagline: 'Served side-by-side with Richard Herring on the 1784 seven-man founding commission of Sampson County, NC',
      summary:
        'Born circa 1735, Thomas Thornton II was appointed in 1784 to the seven-man founding commission of newly established Sampson County, North Carolina — serving right alongside Caroline Bryant’s other direct ancestor, Richard Herring, to select the county seat and oversee construction of its first courthouse, prison, and stocks. Documented acquiring Sampson County land from Joseph Blackman on January 16, 1798, his 1801 will was proved at the August Term 1806 Sampson County Court (naming executor Benjamin Thornton and daughter "Sally Underwood"), sealing the remarkable double-founding heritage of Caroline Bryant’s paternal grandmother’s line.',
      tidbits: [
        {
          title: 'The 1784 Double Founding of Sampson County',
          text: 'When the North Carolina General Assembly created Sampson County out of Duplin County in 1784, it appointed just seven commissioners to pick the county seat and build the courthouse, prison, and stocks. Remarkable genealogical fact: TWO of those seven men — Thomas Thornton II and Richard Herring — are direct ancestors of Caroline "Carter" Bryant, whose lines later merged in the 1869 marriage of Pvt. Joseph "Boon" Herring and Emily Jane Underwood!',
          confidence: 'verified'
        },
        {
          title: '1798 Sampson Deed & August 1806 Probate Minute Naming Executor Benjamin Thornton',
          text: 'Primary Sampson County microfilm scans verify BOTH his January 16, 1798 land deed (Joseph Blackman to Thomas Thornton Jr.) and the August Term 1806 Sampson County Court probate minute proving his will with executor Benjamin Thornton — securing the Thornton → Underwood → Herring pedigree.',
          confidence: 'verified'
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
          notes: 'Primary court minute proving the Last Will & Testament of Thomas Thornton at August Term 1806 and qualifying executor Benjamin Thornton.'
        },
        {
          file: 'sources/thomas-thornton-1798-sampson-deed.jpg',
          thumb: 'sources/thumbs/thomas-thornton-1798-sampson-deed.jpg',
          title: 'Joseph Blackman to Thomas Thornton Jr. — Jan. 16, 1798 Sampson Co., NC Deed',
          year: 1798,
          type: 'deed',
          citation: 'Sampson County, NC Deed Records, Jan. 16, 1798 (FamilySearch)',
          notes: 'Recorded January 16, 1798 Sampson County land conveyance from Joseph Blackman to Thomas Thornton Jr.'
        }
      ],
      chartNotes:
        'Verified 1784 Sampson County founding commissioner (Laws of North Carolina, 1784), Jan. 16, 1798 Sampson Co. deed, August Term 1806 probate minute (executor Benjamin Thornton), and father of Sarah "Sally" Thornton Underwood.',
      nextLookups: [
        'Archive the 1784 NC General Assembly statute establishing Sampson County naming both Thomas Thornton II and Richard Herring.'
      ],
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
        '### ARCHIVAL PRESS ABSTRACT — THE TORONTO TELEGRAM',
        'Publication: The Toronto Telegram (Toronto, Ontario)',
        'Date & Page: April 12, 1941 — Page 9',
        'Subject: Frederic Morse Bryant Jr. (1904–1990)',
        '### RECORDED FACTS',
        '- Documents a birthday dinner hosted for Fred Bryant Jr. in Toronto during April 1941 (around his 37th birthday, April 4).',
        '- Corroborates his pre-U.S.-entry aviation training years in Canada (Toronto and Chatham, New Brunswick) alongside wife Inez prior to joining Glenn L. Martin Nebraska Co. in Omaha.'
      ].join('\n')
    },
    'fred-bryant-jr-1944-omaha-crash.jpg': {
      transcript: [
        '### ARCHIVAL PRESS ABSTRACT — OMAHA WORLD-HERALD',
        'Publication: Omaha World-Herald (Omaha, Nebraska)',
        'Date & Page: July 25, 1944 — Page 10',
        'Subject: Frederic M. Bryant Jr., Chief Test Pilot',
        'Residence Listed: 5113½ Cuming Street, Omaha, Nebraska',
        '### RECORDED FACTS',
        '- Contemporaneously identifies Fred M. Bryant Jr. as "chief test pilot at the Martin-Nebraska plant" during peak B-29 Superfortress production.',
        '- Confirms his exact wartime Omaha residential street address (5113½ Cuming St.).'
      ].join('\n')
    },
    'fred-bryant-jr-1985-enola-gay-reunion.jpg': {
      transcript: [
        '### ARCHIVAL PRESS ABSTRACT — THE SUN-NEWS (MYRTLE BEACH, SC)',
        'Publication: The Sun-News (Myrtle Beach, South Carolina)',
        'Date & Page: June 20, 1985 — Page 4',
        'Subject: Enola Gay Flight Test Crew Photo & 40th-Year Reunion',
        '### VISUAL & BIOGRAPHICAL HIGHLIGHTS',
        '- Reproduces a historic 1945 photograph of the Martin-Nebraska flight test crew standing in front of the B-29 Enola Gay in Omaha.',
        '- Captures Chief Test Pilot Frederic M. Bryant Jr.’s reunion remarks recalling the secrecy around the Silverplate B-29 modifications ("We knew it was something super-dooper").'
      ].join('\n')
    },
    'fred-bryant-jr-1988-florence-feature.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/985337243/',
      transcript: [
        '### ARCHIVAL PRESS ABSTRACT — FLORENCE MORNING NEWS',
        'Publication: Florence Morning News (Florence, South Carolina)',
        'Date & Pages: June 19, 1988 — Page 1 (continued Page 3)',
        'Subject: Frederic Morse Bryant Jr. (B-29 Museum Feature Profile)',
        '### CAREER MILESTONES SUMMARIZED',
        '- Photograph depicts Fred Bryant Jr. beside a preserved B-29 Superfortress.',
        '- Early aviation: entered Brooks Field, Texas by stretching two years of Clemson coursework until discovered right before soloing; traded for an old WWI biplane in Camden, SC and taught himself to fly.',
        '- Pre-war Canada: earned $500/month instructing bomber pilots in Canada before leading flight operations at Martin-Nebraska in Omaha.',
        '- Enola Gay test flight: after warnings that an experimental bomb-bay heater posed a blast hazard, Bryant flew the mission himself; smoke filled the bomber on test flight one, he landed safely, and cleared the aircraft on test flight two.',
        '- On the Smithsonian’s multi-year restoration of the Enola Gay, Bryant quipped: "We built the plane in 90 days."'
      ].join('\n')
    },
    'fred-bryant-jr-1990-sunnews-obit.jpg': {
      transcript: [
        '### ARCHIVAL OBITUARY ABSTRACT — THE SUN-NEWS (MYRTLE BEACH, SC)',
        'Publication: The Sun-News (Myrtle Beach, South Carolina)',
        'Date & Page: October 21, 1990 — Page 38',
        'Deceased: Frederic Morse Bryant Jr. (Apr. 4, 1904 – Oct. 20, 1990)',
        'Place of Death: Murrells Inlet, Georgetown County, South Carolina',
        'Interment: Rose Hill Cemetery, Marion, South Carolina',
        '### RECORDED FACTS',
        '- Summarizes his Murrells Inlet retirement, WWII test-pilot career at Glenn L. Martin Co., and family survivors across Maryland and South Carolina.'
      ].join('\n')
    },
    'fred-bryant-jr-1990-state-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/751987847/?article=de1910aa-1f04-4557-9745-db717759e38b',
      transcript: [
        '### ARCHIVAL OBITUARY ABSTRACT — THE STATE (COLUMBIA, SC)',
        'Publication: The State (Columbia, South Carolina)',
        'Date & Page: October 21, 1990 — Page 4-B',
        'Headline Reference: "Frederick M. Bryant Jr., pilot, tested Enola Gay"',
        'Deceased: Frederic Morse Bryant Jr. (born Wilmington, NC; died Oct. 20, 1990, Murrells Inlet, SC)',
        '### KEY FACTS RECORDED',
        '- Education & Book: Clemson Class of 1923; author of "Memoirs of a Test Pilot."',
        '- Aviation Career: Test pilot for Glenn L. Martin Co. who flight-tested B-29 bombers including the Enola Gay.',
        '- Burial: Rose Hill Cemetery, Marion, South Carolina.'
      ].join('\n')
    },
    'fred-bryant-jr-1942-wwii-draft.jpg': {
      transcript: [
        '### WORLD WAR II DRAFT REGISTRATION CARD (NARA)',
        'Full Name: Frederic Morse Bryant Jr.',
        'Date & Place of Birth: April 4, 1904 — Wilmington, New Hanover County, North Carolina',
        'Initial Employer Listed: Northumberland Air Observer School, Chatham, New Brunswick, Canada',
        '### HANDWRITTEN MARGIN ANNOTATION (JUNE 9, 1943)',
        '> "Flight Operations Mgr. & Chief Test Pilot. c/o Glenn L. Martin Neb. Co., Omaha, Nebraska 6-9-43"',
        'Significance: Federal primary-source confirmation of his exact wartime leadership title at the Omaha B-29 factory.'
      ].join('\n')
    },
    'bryant-wooten-1929-sc-marriage.jpg': {
      transcript: [
        '### SOUTH CAROLINA MARRIAGE LICENSE — KERSHAW COUNTY',
        'Date of Marriage: November 9, 1929',
        'County: Kershaw County, South Carolina',
        'Groom: Frederic Morse Bryant Jr.',
        'Bride: Martha Inez Wooten'
      ].join('\n')
    },
    'fred-bryant-jr-1930-census.jpg': {
      transcript: [
        '### 1930 UNITED STATES FEDERAL CENSUS — CAMDEN, SOUTH CAROLINA',
        'Location: Camden, Kershaw County, South Carolina',
        '### HOUSEHOLD ENUMERATION',
        '- Frederic M. Bryant Jr. — Head, born North Carolina',
        '- Martha I. (Wooten) Bryant — Wife, born North Carolina (married Nov. 1929)'
      ].join('\n')
    },
    'fred-bryant-jr-1940-census.jpg': {
      transcript: [
        '### 1940 UNITED STATES FEDERAL CENSUS — CAMDEN, SOUTH CAROLINA',
        'Location: Camden, Kershaw County, South Carolina',
        '### HOUSEHOLD ENUMERATION',
        '- Fred Bryant — Head',
        '- Inez Bryant — Wife',
        '- Frederic M. Bryant III — Son, Age 7, born South Carolina'
      ].join('\n')
    },
    'fred-bryant-jr-1950-census.jpg': {
      transcript: [
        '### 1950 UNITED STATES FEDERAL CENSUS — TOWSON, MARYLAND',
        'Address: 908 Kingston Road, Towson, Baltimore County, Maryland',
        '### HOUSEHOLD ENUMERATION',
        '- Frederic M. Bryant Jr. — Head, born North Carolina',
        '- Inez W. Bryant — Wife, Age 43, born North Carolina',
        '- Frederic M. Bryant III — Son, Age 17, born South Carolina',
        '- Karen A. Bryant — Daughter, Age 11, born South Carolina'
      ].join('\n')
    },
    'inez-wooten-bryant-1998-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/172691248/?article=799ac4d2-e473-407d-ba72-c174700a1bd0',
      transcript: [
        '### ARCHIVAL OBITUARY ABSTRACT — THE BALTIMORE SUN',
        'Publication: The Baltimore Sun',
        'Date & Page: February 18, 1998 — Page 24',
        'Deceased: Martha Inez "Inez" (Wooten) Bryant (1906 – Jan. 30, 1998)',
        'Birthplace: Clarkton, Bladen County, North Carolina',
        'Place of Death: Pickersgill Retirement Home, Towson, Maryland (Age 91)',
        '### KEY BIOGRAPHICAL FACTS',
        '- Widow of WWII test pilot Frederic Morse Bryant Jr.',
        '- Resided in Toronto and New Brunswick during Fred Jr.’s Canadian flight-instruction years before settling in Towson, Maryland.'
      ].join('\n')
    },
    'ralph-sherwood-bryant-portrait.jpg': {
      transcript: [
        '### ARCHIVAL MILITARY PORTRAIT — c. 1943',
        'Subject: Capt. Ralph Sherwood Bryant, U.S. Army Air Forces (1915 – Apr. 29, 1944)',
        'Service Number: O-437192',
        'Decorations: Silver Star, Air Medal, Purple Heart',
        'Unit: 786th Bomb Squadron (466th BG) / attached to 564th Bomb Squadron (Pathfinder, 389th BG)'
      ].join('\n')
    },
    'ralph-bryant-1944-state-memorial.jpg': {
      transcript: [
        '### ARCHIVAL PRESS ABSTRACT — THE STATE (COLUMBIA, SC)',
        'Publication: The State (Columbia, South Carolina)',
        'Date & Page: May 27, 1944 — Page 7',
        'Subject: Memorial Service for Capt. Ralph Sherwood Bryant, USAAF',
        '### RECORDED FACTS',
        '- Announces memorial rites held at Marion Methodist Church (Marion, SC) honoring Capt. Ralph Sherwood Bryant after his April 29, 1944 loss on the Berlin Pathfinder mission.'
      ].join('\n')
    },
    'ralph-bryant-1946-wofford-memorial.jpg': {
      transcript: [
        '### ARCHIVAL PRESS ABSTRACT — FLORENCE MORNING NEWS',
        'Publication: Florence Morning News (Florence, South Carolina)',
        'Date & Page: February 23, 1946 — Page 4',
        'Subject: Wofford College World War II Memorial Honor Roll',
        '### RECORDED FACTS',
        '- Honors Wofford alumni killed in World War II, explicitly listing Capt. Ralph Sherwood Bryant as Class of ’37 (correcting earlier secondary citations of ’39).'
      ].join('\n')
    },
    'ralph-bryant-macr5473-p2-cover.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### USAAF MISSING AIR CREW REPORT (MACR) 5473 — PAGE 2',
        'Date of Loss: April 29, 1944',
        'Aircraft: Consolidated B-24H Liberator, Serial No. 41-28784',
        'Target: Berlin, Germany',
        'Mission Role: Pathfinder Force (PFF) lead bomber',
        'Location of Loss: Ditched in North Sea approximately 30 miles off the English coast'
      ].join('\n')
    },
    'ralph-bryant-macr5473-p3-crew.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### USAAF MISSING AIR CREW REPORT (MACR) 5473 — PAGE 3 (CREW ROSTER)',
        'Aircraft: B-24H #41-28784 (12-man Pathfinder crew)',
        'Officer Listed: Capt. Ralph Sherwood Bryant, Service No. O-437192 (KIA)',
        'Outcome: 7 crewmen rescued from high seas; Capt. Bryant and 4 crewmen killed in action'
      ].join('\n')
    },
    'ralph-bryant-macr5473-p4-eyewitness.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### USAAF MISSING AIR CREW REPORT (MACR) 5473 — PAGE 4 (EYEWITNESS STATEMENT)',
        'Eyewitness: 1st Lt. John W. Hortenstine (surviving crew member)',
        '### SEQUENCE OF EVENTS',
        '- Electrical and flight-suit heating systems failed shortly after takeoff.',
        '- Heavy anti-aircraft flak over Berlin knocked out an engine while the bomber stayed on its lead run.',
        '- Critically low on fuel returning across the North Sea, B-24H #41-28784 ditched in heavy swells 30 miles off England.'
      ].join('\n')
    },
    'ralph-bryant-macr5473-p14-pathfinder.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### USAAF MISSING AIR CREW REPORT (MACR) 5473 — PAGE 14 (UNIT & RESCUE)',
        'Pathfinder Unit: 564th Bomb Squadron (PFF), 389th Bombardment Group',
        'Formations Led: 96th Combat Wing & 466th Bombardment Group over Berlin',
        'Rescue Vessel: Royal Marine Launch #498 (recovered 7 of 12 crewmen from the North Sea)'
      ].join('\n')
    },
    'ralph-bryant-1944-abmc-interment.jpg': {
      sourceUrl: 'https://www.abmc.gov/',
      transcript: [
        '### ABMC HEADSTONE & INTERMENT RECORD (NARA)',
        'Name: Capt. Ralph Sherwood Bryant, USAAF',
        'Service Number: O-437192',
        'Date of Death: April 29, 1944 (KIA)',
        'Decorations: Silver Star, Air Medal, Purple Heart',
        'Cemetery: Cambridge American Cemetery, Madingley, England — Plot A, Row 5, Grave 32',
        'Next of Kin: Mrs. Gleaves F. Bryant (Mary Gleaves Fields, m. Aug. 17, 1943), Arlington, Virginia'
      ].join('\n')
    },
    'ralph-bryant-1940-census.jpg': {
      transcript: [
        '### 1940 UNITED STATES FEDERAL CENSUS — MILLEDGEVILLE, GEORGIA',
        'Institution: Georgia Military College, Milledgeville, Baldwin County, Georgia',
        'Entry: Ralph S. Bryant — Teacher / Faculty member (prior to WWII USAAF commissioning)'
      ].join('\n')
    },
    'odie-boone-herring-1982-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/225729252/?article=cc9eedcb-c170-41ad-a739-fe6e35107ef4',
      transcript: [
        '### ARCHIVAL OBITUARY ABSTRACT — THE BALTIMORE SUN',
        'Publication: The Baltimore Sun',
        'Date & Page: August 1, 1982 — Page 16',
        'Deceased: Odie Boone Herring (Apr. 6, 1904 – July 28, 1982)',
        'Residence: Autumn Leaf Road, Towson, Maryland (Sleepy Acres)',
        'Interment: Dulaney Valley Memorial Gardens, Timonium, Maryland',
        '### KEY CAREER & FAMILY FACTS',
        '- First came to Baltimore from North Carolina in 1924 working as a watermelon truck helper.',
        '- Married childhood sweetheart Mary Pride Harris in 1929.',
        '- Operated "Herring Jeep" in the 2700 block of Remington Avenue for 34 years until retiring in 1980.',
        '- Charter member of the Towson Lions Club; active in the Masons and Shriners.'
      ].join('\n')
    },
    'odie-herring-1930-census.jpg': {
      transcript: [
        '### 1930 UNITED STATES FEDERAL CENSUS — ROSEBORO, NORTH CAROLINA',
        'Location: Roseboro, Sampson County, North Carolina',
        '### HOUSEHOLD ENUMERATION',
        '- Odie B. Herring — Head, born North Carolina',
        '- Mary Pride (Harris) Herring — Wife, born North Carolina (married 1929)'
      ].join('\n')
    },
    'odie-herring-1940-census.jpg': {
      transcript: [
        '### 1940 UNITED STATES FEDERAL CENSUS — TOWSON, MARYLAND',
        'Address: Providence Road Box 26, Towson, Baltimore County, Maryland',
        '### HOUSEHOLD ENUMERATION',
        '- Odie B. Herring — Head, Auto Sales Manager',
        '- Mary P. Herring — Wife',
        '- Children (all born Maryland): Abbie R., Mary M., and Adrian D. ("Bud") Herring'
      ].join('\n')
    },
    'odie-herring-1942-wwii-draft.jpg': {
      transcript: [
        '### WORLD WAR II DRAFT REGISTRATION CARD — 1942',
        'Full Name: Odie Boone Herring',
        'Date & Place of Birth: April 6, 1904 — Clinton, Sampson County, North Carolina',
        'Residence: Providence Road Box 26 ("next to Guy’s Store"), Towson, Baltimore County, Maryland',
        'Employer: Jarman Motors Inc., Baltimore, Maryland',
        'Contact Person: Mary Pride Herring (wife)'
      ].join('\n')
    },
    'odie-herring-1950-census.jpg': {
      transcript: [
        '### 1950 UNITED STATES FEDERAL CENSUS — TOWSON, MARYLAND',
        'Address: Providence Road, Towson, Baltimore County, Maryland',
        '### HOUSEHOLD ENUMERATION',
        '- Odie B. Herring — Head, Auto Dealer',
        '- Mary P. Herring — Wife',
        '- Children (all born Maryland): Abbie R., Mary M., Adrian D., and Barbara J. Herring'
      ].join('\n')
    },
    'mary-pride-harris-1907-nc-birth.jpg': {
      transcript: [
        '### NORTH CAROLINA BIRTH INDEX — SAMPSON COUNTY',
        'Child: Mary Pride Harris',
        'Date of Birth: October 6, 1907',
        'Place of Birth: Roseboro, Sampson County, North Carolina',
        'Father Listed: Avner Rose Harris'
      ].join('\n')
    },
    'rufus-herring-1945-moh-portrait.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1385726460/',
      transcript: [
        '### ARCHIVAL PRESS ABSTRACT — THE NEWS & OBSERVER (RALEIGH, NC)',
        'Publication: The News & Observer (Raleigh, North Carolina)',
        'Date & Page: September 6, 1945 — Page 12 (paired with Fayetteville Observer p. 1 coverage)',
        'Subject: Lt. (j.g.) Rufus Geddie Herring, USNR (1921–1996)',
        '### RECORDED FACTS',
        '- Publishes a wartime portrait alongside coverage of his Medal of Honor presentation.',
        '- Honors his February 17, 1945 command of gunboat USS LCI(G)-449 off Iwo Jima, where he kept his battered vessel on station despite grave wounds to protect underwater demolition teams.'
      ].join('\n')
    },
    'fred-bryant-i-1965-ajc-obit.jpg': {
      transcript: [
        '### ARCHIVAL DEATH NOTICE ABSTRACT — THE ATLANTA CONSTITUTION',
        'Publication: The Atlanta Constitution',
        'Date & Page: March 29, 1965 — Page 23',
        'Deceased: Frederick Morse Bryant (I) (Nov. 17, 1879 – Mar. 28, 1965)',
        'Place of Death: Luthersville, Meriwether County, Georgia',
        'Interment: Luthersville Cemetery, Georgia'
      ].join('\n')
    },
    'fred-bryant-i-1965-newnan-obit.jpg': {
      transcript: [
        '### ARCHIVAL OBITUARY ABSTRACT — THE TIMES-HERALD (NEWNAN, GA)',
        'Publication: The Times-Herald (Newnan, Georgia)',
        'Date & Page: April 1, 1965 — Page 8',
        'Deceased: Frederick Morse Bryant (I) (1879–1965)',
        '### KEY FACTS RECORDED',
        '- Career: Retired school teacher residing in Luthersville, Georgia.',
        '- Georgia Family Named: Second wife Virginia Haynes Bryant and son Glenn Bryant.',
        '- Burial: Luthersville Cemetery.'
      ].join('\n')
    },
    'fred-bryant-i-1900-census.jpg': {
      transcript: [
        '### 1900 UNITED STATES FEDERAL CENSUS — MARION, SOUTH CAROLINA',
        'Location: Marion, Marion County, South Carolina',
        'Entry: Frederick Morse Bryant (I), born November 1879, South Carolina (prior to his May 7, 1903 marriage to Lillie Stokes McMillan)'
      ].join('\n')
    },
    'fred-bryant-i-1910-census.jpg': {
      transcript: [
        '### 1910 UNITED STATES FEDERAL CENSUS — MARION, SOUTH CAROLINA',
        'Location: Marion, Marion County, South Carolina',
        '### HOUSEHOLD ENUMERATION',
        '- Frederick M. Bryant (I) — Head, born South Carolina',
        '- Lillie Stokes (McMillan) Bryant — Wife, born South Carolina (married 1903)',
        '- Young sons including Frederic Jr. and Malcolm'
      ].join('\n')
    },
    'fred-bryant-i-1918-wwi-draft.jpg': {
      transcript: [
        '### WORLD WAR I DRAFT REGISTRATION CARD — 1918',
        'Full Name: Frederick Morse Bryant',
        'Date of Birth: November 17, 1879',
        'Residence: Horry County (Conway area), South Carolina'
      ].join('\n')
    },
    'fred-bryant-i-1920-census.jpg': {
      transcript: [
        '### 1920 UNITED STATES FEDERAL CENSUS — CONWAY, SOUTH CAROLINA',
        'Location: Conway, Horry County, South Carolina',
        '### HOUSEHOLD ENUMERATION',
        '- Frederick M. Bryant (I) — Head',
        '- Lillie S. Bryant — Wife',
        '- Sons including Frederic Jr., Malcolm, and young Ralph Sherwood Bryant'
      ].join('\n')
    },
    'lillie-mcmillan-bryant-1967-florence-obit.jpg': {
      transcript: [
        '### ARCHIVAL OBITUARY ABSTRACT — FLORENCE MORNING NEWS',
        'Publication: Florence Morning News (Florence, South Carolina)',
        'Date & Page: June 28, 1967 — Page 2',
        'Deceased: Lillie Stokes (McMillan) Bryant (Dec. 31, 1876 – June 27, 1967)',
        'Interment: Rose Hill Cemetery, Marion, South Carolina',
        '### SIX SURVIVING SONS NAMED (WITH 1967 CITIES)',
        '- Frederick M. Bryant Jr. (Baltimore, Maryland)',
        '- Malcolm M. Bryant (Murrells Inlet, South Carolina)',
        '- J. Edward Bryant (Marion, South Carolina)',
        '- John S. Bryant (Charlotte, North Carolina)',
        '- Richard E. Bryant (Marion, South Carolina)',
        '- Cmdr. Frank E. Bryant (NAS Alameda, California)'
      ].join('\n')
    },
    'lillie-bryant-1967-sc-death-cert.jpg': {
      transcript: [
        '### STATE OF SOUTH CAROLINA — CERTIFICATE OF DEATH',
        'Name of Deceased: Lillie Stokes (McMillan) Bryant',
        'Date & Place of Birth: December 31, 1876 — Marion County, South Carolina',
        'Date & Place of Death: June 27, 1967 — Marion, South Carolina (Age 90)',
        'Father: Major Sidney E. McMillan (born South Carolina)',
        'Mother: Adelaide Sherwood (born North Carolina)',
        'Burial: Rose Hill Cemetery, Marion, South Carolina'
      ].join('\n')
    },
    'lillie-mcmillan-1880-census.jpg': {
      transcript: [
        '### 1880 UNITED STATES FEDERAL CENSUS — MARION COUNTY, SOUTH CAROLINA',
        'Location: Marion County, South Carolina',
        '### HOUSEHOLD ENUMERATION',
        '- Sidney E. McMillan — Head, born South Carolina',
        '- Addie (Sherwood) McMillan — Wife, born North Carolina',
        '- Lillie Stokes McMillan — Daughter, Age 3, born South Carolina'
      ].join('\n')
    },
    'lillie-bryant-1930-census.jpg': {
      transcript: [
        '### 1930 UNITED STATES FEDERAL CENSUS — MARION, SOUTH CAROLINA',
        'Location: Marion, Marion County, South Carolina',
        'Entry: Lillie Stokes Bryant residing in Marion, South Carolina with younger members of the Bryant family'
      ].join('\n')
    },
    'adrian-herring-1880-census.jpg': {
      transcript: [
        '### 1880 UNITED STATES FEDERAL CENSUS — CLINTON, NORTH CAROLINA',
        'Location: Clinton, Sampson County, North Carolina',
        '### HOUSEHOLD ENUMERATION',
        '- Owen L. Herring — Head [Owen Lafayette Herring, m. Oct. 5, 1865]',
        '- Caroline Herring — Wife [Sarah Caroline Boykin]',
        '- Adrian Herring — Son, Age 4, born North Carolina (June 28, 1876 – Jan. 14, 1907)',
        '> Primary proof identifying Adrian Herring’s parents as Owen Lafayette Herring & Sarah Caroline Boykin.'
      ].join('\n')
    },
    'herring-herring-1900-nc-marriage.jpg': {
      transcript: [
        '### SAMPSON COUNTY, NORTH CAROLINA — MARRIAGE REGISTER',
        'Date of Marriage: September 19, 1900',
        'County: Sampson County, North Carolina',
        'Groom: Adrian Herring (son of Owen Lafayette Herring & Sarah Caroline Boykin)',
        'Bride: Rosa Myrtle Herring (daughter of Pvt. Joseph "Boon" Herring & Emily Jane Underwood)'
      ].join('\n')
    },
    'rosa-myrtle-herring-1966-nc-death-cert.jpg': {
      transcript: [
        '### STATE OF NORTH CAROLINA — CERTIFICATE OF DEATH',
        'Name of Deceased: Rosa Myrtle Herring',
        'Date of Birth: October 26, 1876 (Sampson County, North Carolina)',
        'Date of Death: December 11, 1966 — Sampson County, North Carolina (Age 90)',
        'Father: Joseph Boon Herring',
        'Mother: Emily Jane Underwood'
      ].join('\n')
    },
    'troy-isaiah-herring-1935-nc-death-cert.jpg': {
      transcript: [
        '### STATE OF NORTH CAROLINA — CERTIFICATE OF DEATH',
        'Name of Deceased: Troy Isaiah Herring',
        'Date of Birth: February 2, 1883 (Roseboro, Sampson County, North Carolina)',
        'Date & Place of Death: October 22, 1935 — Memorial Hospital, Reidsville, Rockingham County, North Carolina (Age 52)',
        'Cause of Death: Coronary thrombosis',
        '> Corrects secondary 1945 death claims: died 10 years before son Rufus Geddie Herring’s Iwo Jima Medal of Honor action.'
      ].join('\n')
    },
    'marion-county-history-bryants-1902.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-99DX-4ZY',
      transcript: [
        '### HISTORICAL COUNTY SKETCH — W. W. SELLERS (1902)',
        'Work: A History of Marion County, South Carolina (1902), Pages 198–199',
        'Lineage Documented: William H. Bryant → Stephen D. Bryant → Ferdinand Davis Bryant, Esq. (Marion County Bar)',
        '### HIGHLIGHTS SUMMARIZED',
        '- Traces the Marion District Bryant line across three 19th-century generations.',
        '- Recounts the celebrated folk anecdote of Constable William Bryant chasing a yearling calf by the tail around a cowpen to execute a legal levy in the name of the State of South Carolina.'
      ].join('\n')
    },
    'ferdinand-bryant-1880-census.jpg': {
      transcript: [
        '### 1880 UNITED STATES FEDERAL CENSUS — MARION COUNTY, SOUTH CAROLINA',
        'Location: Marion County, South Carolina',
        '### HOUSEHOLD ENUMERATION',
        '- Ferdinand Davis Bryant — Head, Attorney at Law, born South Carolina',
        '- Mary Glenn (Morse) Bryant — Wife, born North Carolina',
        '- Frederick Morse Bryant (I) — Infant son (born Nov. 17, 1879)'
      ].join('\n')
    },
    'mary-morse-1870-census.jpg': {
      transcript: [
        '### 1870 UNITED STATES FEDERAL CENSUS — HORRY COUNTY, SOUTH CAROLINA',
        'Location: Horry County, South Carolina',
        'Entry: Mary Glenn Morse enumerated at age 8 (indexed phonetically as "Glendora Moss") prior to her marriage to Ferdinand Davis Bryant'
      ].join('\n')
    },
    'mary-morse-bryant-1948-sc-death-cert.jpg': {
      transcript: [
        '### STATE OF SOUTH CAROLINA — CERTIFICATE OF DEATH',
        'Name of Deceased: Mary Glenn (Morse) Bryant Foxworth',
        'Date & Place of Birth: April 17, 1861 — Louisburg, Franklin County, North Carolina',
        'Date & Place of Death: February 5, 1948 — Clio, Marlboro County, South Carolina (Age 86)',
        'Second Husband: William S. Foxworth',
        'Father: Thomas Morse',
        'Mother: Mary Zimmerman'
      ].join('\n')
    },
    'joseph-boon-herring-cmsr-p2-muster.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### CIVIL WAR COMPILED MILITARY SERVICE RECORD (CMSR) — PAGE 2',
        'Soldier: Pvt. Joseph "Boon" Herring (signed "J. B. Hering")',
        'Unit: Company F ("Holmes Riflemen"), 20th North Carolina Infantry',
        'Enrollment: May 9, 1861 at Clinton, Sampson County, North Carolina (Age 18)',
        'Muster Roll: June 26, 1861 at Fort Johnson, North Carolina'
      ].join('\n')
    },
    'joseph-boon-herring-cmsr-p20-gettysburg.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### CIVIL WAR COMPILED MILITARY SERVICE RECORD (CMSR) — PAGE 20',
        'Soldier: Pvt. Joseph B. Herring, Co. F, 20th NC Infantry',
        'Earlier Wound: Wounded at Gaines’ Mill, Virginia (June 27, 1862)',
        'Gettysburg Wound & Capture: Gunshot wound to the heel ("G. S. Heel"), captured at Gettysburg on July 5, 1863',
        'Hospitalization & Exchange: De Camp General Hospital, Davids Island, New York Harbor; paroled/exchanged September 16, 1863'
      ].join('\n')
    },
    'joseph-boon-herring-cmsr-p19-elmira-oath.jpg': {
      sourceUrl: 'https://www.fold3.com/',
      transcript: [
        '### CIVIL WAR COMPILED MILITARY SERVICE RECORD (CMSR) — PAGE 19',
        'Document: Oath of Allegiance to the United States (Prisoner of War Release)',
        'Date & Place: June 23, 1865 — Elmira, New York POW Camp',
        'Capture History: Recaptured May 12, 1864 at Spotsylvania Court House → Point Lookout, MD → survived 10 months at Elmira Prison',
        'Physical Description: Height 6 ft. 1½ in.; Hair: Dark; Eyes: Hazel'
      ].join('\n')
    },
    'joseph-boon-herring-1922-nc-death-cert.jpg': {
      transcript: [
        '### STATE OF NORTH CAROLINA — CERTIFICATE OF DEATH',
        'Name of Deceased: Joseph "Boon" Herring',
        'Date of Birth: March 30, 1843 (Sampson County, North Carolina)',
        'Date of Death: July 17, 1922 — Sampson County, North Carolina (Age 79)',
        'Father: Joseph Herring',
        'Mother: Elizabeth Ann McPhail',
        'Burial: McGee United Methodist Church Cemetery, Sampson County, NC'
      ].join('\n')
    },
    'emily-underwood-herring-1925-nc-death-cert.jpg': {
      transcript: [
        '### STATE OF NORTH CAROLINA — CERTIFICATE OF DEATH',
        'Name of Deceased: Emily Jane (Underwood) Herring',
        'Date of Birth: March 18, 1850 (Sampson County, North Carolina)',
        'Date of Death: November 8, 1925 — Sampson County, North Carolina (Age 75)',
        'Father: Jacob Underwood',
        'Mother: Mary Jane Parker',
        'Burial: McGee United Methodist Church Cemetery, Sampson County, NC'
      ].join('\n')
    },
    'elizabeth-mcphail-herring-1913-obit.jpg': {
      transcript: [
        '### THE MORNING STAR (WILMINGTON, NC) — OCTOBER 16, 1913 (PAGE 4)',
        'Headline: "AT THE AGE OF 102"',
        'Deceased: Elizabeth Ann (McPhail) Herring (Sept. 3, 1812 – Oct. 15, 1913)',
        'Location: Sampson County, North Carolina',
        'Note: Passed away in her 102nd year (age 101 years, 42 days) — centerpiece of the family’s five-generation longevity line.'
      ].join('\n')
    },
    'elizabeth-mcphail-herring-1910-census.jpg': {
      transcript: [
        '### 1910 UNITED STATES FEDERAL CENSUS — SAMPSON COUNTY, NORTH CAROLINA',
        'Location: Sampson County, North Carolina',
        'Entry: Elizabeth Ann (McPhail) Herring enumerated at age 98, three years prior to her October 1913 death at age 101.'
      ].join('\n')
    },
    'john-herring-1773-nc-will.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3QHJ-1QMB-X99M',
      transcript: [
        '### COLONIAL LAST WILL & TESTAMENT — NEW HANOVER COUNTY, NC',
        'Testator: John Herring Jr. (c. 1701 Isle of Wight Co., VA – Apr. 1774 New Hanover Co., NC)',
        'Date Written: October 23, 1773',
        'Date Probated: April 1774, New Hanover County, North Carolina',
        'Family Anchored: Wife Rebecca (Loftin) Herring and children including Revolutionary gunmaker and 1784 Sampson County co-founder Richard Herring.'
      ].join('\n')
    },
    'thomas-underwood-1937-cemetery-survey.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3QHV-13RK-Y35H',
      transcript: [
        '### NORTH CAROLINA HISTORICAL RECORDS SURVEY — CEMETERY RECORD (1937)',
        'Cemetery: Underwood Cemetery, Sampson County, North Carolina',
        '### GRAVE INSCRIPTIONS RECORDED',
        '- Thomas Underwood (born 1743, Virginia — died April 4, 1803; Revolutionary War patriot)',
        '- Sarah "Sally" (Thornton) Underwood (born c. 1767 — died 1849; daughter of 1784 Sampson Co. co-founder Thomas Thornton II)'
      ].join('\n')
    },
    'thomas-thornton-1806-probate-minute.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSK7-TS1X-F',
      transcript: [
        '### SAMPSON COUNTY COURT OF PLEAS & QUARTER SESSIONS — PROBATE MINUTE',
        'Court Term: August Term 1806 — Sampson County, North Carolina',
        'Estate: Last Will & Testament of Thomas Thornton II (written 1801; naming daughter "Sally Underwood")',
        'Executor Qualified: Benjamin Thornton'
      ].join('\n')
    },
    'thomas-thornton-1798-sampson-deed.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-L98P-FS4T',
      transcript: [
        '### SAMPSON COUNTY, NORTH CAROLINA — RECORDED LAND DEED',
        'Date: January 16, 1798',
        'Grantor: Joseph Blackman',
        'Grantee: Thomas Thornton Jr. (Thomas Thornton II, 1784 Sampson County Founding Commissioner)',
        'County: Sampson County, North Carolina'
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
    { from: 'sidney-e-mcmillan', to: 'adelaide-sherwood-mcmillan', type: 'spouse' },

    // Gen 5 -> Gen 4 (Herring — Owen Lafayette Herring & Sarah Caroline Boykin -> Adrian; Joseph Boon & Emily Jane -> Rosa Myrtle)
    { from: 'owen-lafayette-herring', to: 'adrian-herring', type: 'parent' },
    { from: 'sarah-caroline-boykin', to: 'adrian-herring', type: 'parent' },
    { from: 'owen-lafayette-herring', to: 'sarah-caroline-boykin', type: 'spouse', label: 'm. Oct. 5, 1865' },

    { from: 'joseph-boon-herring', to: 'rosa-myrtle-herring', type: 'parent' },
    { from: 'emily-jane-underwood', to: 'rosa-myrtle-herring', type: 'parent' },
    { from: 'joseph-boon-herring', to: 'emily-jane-underwood', type: 'spouse', label: 'm. Feb. 25, 1869' },

    // Gen 5 -> Gen 4 (MOH collateral branch: Rufus King Herring I -> Troy Isaiah Herring)
    { from: 'rufus-king-herring-i', to: 'troy-isaiah-herring', type: 'parent' },

    // Gen 6 -> Gen 5 (Bryant)
    { from: 'stephen-d-bryant', to: 'ferdinand-davis-bryant', type: 'parent' },
    { from: 'martha-price', to: 'ferdinand-davis-bryant', type: 'parent' },
    { from: 'stephen-d-bryant', to: 'martha-price', type: 'spouse' },

    // Gen 6 -> Gen 5 (Herring — Joseph & Elizabeth Ann McPhail -> BOTH Joseph Boon & Rufus King I)
    { from: 'joseph-herring', to: 'joseph-boon-herring', type: 'parent' },
    { from: 'elizabeth-ann-mcphail', to: 'joseph-boon-herring', type: 'parent' },
    { from: 'joseph-herring', to: 'rufus-king-herring-i', type: 'parent' },
    { from: 'elizabeth-ann-mcphail', to: 'rufus-king-herring-i', type: 'parent' },
    { from: 'joseph-herring', to: 'elizabeth-ann-mcphail', type: 'spouse' },

    // Gen 6 -> Gen 5 (Underwood)
    { from: 'jacob-underwood', to: 'emily-jane-underwood', type: 'parent' },
    { from: 'mary-jane-parker', to: 'emily-jane-underwood', type: 'parent' },
    { from: 'jacob-underwood', to: 'mary-jane-parker', type: 'spouse' },

    // Gen 7 -> Gen 6 (Bryant)
    { from: 'william-h-bryant', to: 'stephen-d-bryant', type: 'parent' },
    { from: 'rebecca-miller', to: 'stephen-d-bryant', type: 'parent' },
    { from: 'william-h-bryant', to: 'rebecca-miller', type: 'spouse', label: 'm. 1802' },

    // Gen 7 -> Gen 6 (Herring, McPhail, Underwood)
    { from: 'jonathan-bruce-herring-i', to: 'joseph-herring', type: 'parent' },
    { from: 'bathsheba-sessions', to: 'joseph-herring', type: 'parent' },
    { from: 'jonathan-bruce-herring-i', to: 'bathsheba-sessions', type: 'spouse' },

    { from: 'duncan-campbell-mcphail', to: 'elizabeth-ann-mcphail', type: 'parent' },
    { from: 'pheroba-warren', to: 'elizabeth-ann-mcphail', type: 'parent' },
    { from: 'duncan-campbell-mcphail', to: 'pheroba-warren', type: 'spouse' },

    { from: 'josiah-underwood', to: 'jacob-underwood', type: 'parent' },
    { from: 'sabra-royal', to: 'jacob-underwood', type: 'parent' },
    { from: 'josiah-underwood', to: 'sabra-royal', type: 'spouse' },

    // Gen 8 -> Gen 7 (Bryant)
    { from: 'jesse-bryant', to: 'william-h-bryant', type: 'parent' },
    { from: 'mourning-nancy-smith', to: 'william-h-bryant', type: 'parent' },
    { from: 'jesse-bryant', to: 'mourning-nancy-smith', type: 'spouse', label: 'm. c. 1770' },

    // Gen 8 -> Gen 7 (Herring, Warren, Underwood/Thornton)
    { from: 'richard-herring', to: 'jonathan-bruce-herring-i', type: 'parent' },
    { from: 'sarah-meredith-andrews', to: 'jonathan-bruce-herring-i', type: 'parent' },
    { from: 'richard-herring', to: 'sarah-meredith-andrews', type: 'spouse' },

    { from: 'isaiah-warren-i', to: 'pheroba-warren', type: 'parent' },

    { from: 'thomas-underwood', to: 'josiah-underwood', type: 'parent' },
    { from: 'sarah-sally-thornton', to: 'josiah-underwood', type: 'parent' },
    { from: 'thomas-underwood', to: 'sarah-sally-thornton', type: 'spouse', label: 'm. Mar. 10, 1783' },

    // Gen 9 -> Gen 8 (Herring & Thornton)
    { from: 'john-herring-jr', to: 'richard-herring', type: 'parent' },
    { from: 'rebecca-loftin', to: 'richard-herring', type: 'parent' },
    { from: 'john-herring-jr', to: 'rebecca-loftin', type: 'spouse' },

    { from: 'thomas-thornton-ii', to: 'sarah-sally-thornton', type: 'parent' }
  ]);

  D.addTimeline([
    {
      id: 'tl-bh-1776-gun-factory',
      year: '1776',
      sortYear: 1776,
      title: 'Richard Herring’s Revolutionary War Gun & Bayonet Factory',
      text: 'On April 24, 1776, the North Carolina Provincial Congress awards Richard Herring £1,000 to manufacture muskets and bayonets for Patriot forces; roughly 100 muskets are built before Tories sack and destroy the armory (honored by NC Highway Historical Marker I-44, "Gun Factory").',
      branch: 'herring',
      personIds: ['richard-herring', 'sarah-meredith-andrews']
    },
    {
      id: 'tl-bh-1784-double-founding',
      year: '1784',
      sortYear: 1784,
      title: 'Double Founding of Sampson County, North Carolina',
      text: 'Two of Caroline Bryant’s direct ancestors — Richard Herring and Thomas Thornton II — sit side-by-side on the seven-man founding commission charged with siting and building Sampson County’s first courthouse, prison, and stocks.',
      branch: 'herring',
      personIds: ['richard-herring', 'thomas-thornton-ii']
    },
    {
      id: 'tl-bh-1848-isaiah-warren',
      year: '1848',
      sortYear: 1848,
      title: 'Revolutionary Soldier Isaiah Warren I Dies in His 99th Year',
      text: 'Verified Revolutionary War soldier Isaiah Warren I dies September 11, 1848 in Sampson County — remembered in the North Carolina Standard "in the 99th year of his age," launching a five-generation longevity dynasty.',
      branch: 'herring',
      personIds: ['isaiah-warren-i', 'pheroba-warren']
    },
    {
      id: 'tl-bh-1863-boon-herring-pow',
      year: '1863–65',
      sortYear: 1863,
      title: 'Pvt. Joseph "Boon" Herring Captured Twice: Gettysburg & Spotsylvania',
      text: 'Enrolled May 9, 1861 in Clinton ("Holmes Riflemen" → Co. F, 20th NC), Joseph "Boon" Herring is wounded at Gaines’ Mill (1862), shot in the heel ("G. S. Heel") and captured at Gettysburg (July 5, 1863 → Davids Island, NY; exchanged Sept. 16), recaptured at Spotsylvania (May 12, 1864), and survives 10 months at Elmira POW camp before signing his June 23, 1865 Oath of Allegiance.',
      branch: 'herring',
      personIds: ['joseph-boon-herring', 'emily-jane-underwood']
    },
    {
      id: 'tl-bh-1913-elizabeth-101',
      year: '1913',
      sortYear: 1913,
      title: 'Elizabeth Ann (McPhail) Herring Lives to Age 101',
      text: 'Born during the War of 1812 (Sept. 3, 1812), Elizabeth Ann McPhail Herring passes away October 15, 1913 at age 101 (celebrated in the Oct. 16 Wilmington Morning Star as "AT THE AGE OF 102") — centerpiece of the five-generation Sampson County centenarian streak (Isaiah ~99 → Pheroba ~99 → Elizabeth 101 → Rosa Myrtle 90 → Janie 96 & Isoline 104).',
      branch: 'herring',
      personIds: ['elizabeth-ann-mcphail', 'rosa-myrtle-herring', 'isoline-herring-griffin', 'janie-herring-fisher']
    },
    {
      id: 'tl-bh-1929-carolina-marriages',
      year: '1929',
      sortYear: 1929,
      title: 'Two 1929 Carolina Marriages Launch the Towson Bryant & Herring Branches',
      text: 'In 1929, aviator Frederic Morse Bryant Jr. marries Martha Inez Wooten in Kershaw, SC (Nov. 9) while Odie Boone Herring (who reached Baltimore in 1924 on a watermelon truck and later ran Herring Jeep for 34 years) marries childhood sweetheart Mary Pride Harris in Sampson County, NC — both couples settling in Towson, MD.',
      branch: 'bryant',
      personIds: ['fred-bryant-jr', 'martha-wooten-bryant', 'odie-boone-herring', 'mary-pride-harris-herring']
    },
    {
      id: 'tl-bh-1931-biplanes',
      year: '1931–45',
      sortYear: 1943,
      title: 'Frederic Morse Bryant Jr.: Self-Taught Aviator & Chief Test Pilot of the Enola Gay',
      text: 'After teaching himself to fly a WWI biplane in Camden, SC, flying NC820H & NC5487, and instructing bomber pilots in Toronto and New Brunswick ($500/mo.), Frederic Morse Bryant Jr.’s WWII Draft Card logs his June 9, 1943 appointment as Flight Operations Mgr. & Chief Test Pilot at Glenn L. Martin Omaha (5113½ Cuming St.) — where he flew the smoke-filled maiden bomb-bay heater test flight of the Enola Gay and later authored "Memoirs of a Test Pilot."',
      branch: 'bryant',
      personIds: ['fred-bryant-jr', 'martha-wooten-bryant', 'fred-bryant-iii', 'frederick-morse-bryant-i']
    },
    {
      id: 'tl-bh-1944-ralph-berlin',
      year: '1944',
      sortYear: 1944,
      title: 'Capt. Ralph Sherwood Bryant, USAAF (Silver Star) KIA Leading Berlin Raid',
      text: 'On April 29, 1944 (just 8 months after marrying Mary Gleaves Fields), Capt. Ralph Sherwood Bryant (#O-437192; Silver Star, Air Medal, Purple Heart) flies aboard Pathfinder B-24H #41-28784 (564th BS PFF / 389th BG) leading the 96th Combat Wing & 466th BG over Berlin; hit by flak and low on fuel, the bomber ditches 30 mi off England, where Royal Marine Launch #498 saves 7 of 12 (MACR 5473).',
      branch: 'bryant',
      personIds: ['ralph-sherwood-bryant', 'fred-bryant-jr', 'lillie-stokes-mcmillan']
    },
    {
      id: 'tl-bh-1945-iwo-jima-moh',
      year: '1945',
      sortYear: 1945,
      title: 'Lt. Cmdr. Rufus Geddie Herring Earns the Medal of Honor at Iwo Jima',
      text: 'On February 17, 1945, Mary Herring Bryant’s 2nd cousin once removed commands gunboat USS LCI(G)-449 under devastating shore-battery fire off Iwo Jima — holding station despite grave wounds to earn Sampson County’s sole Medal of Honor.',
      branch: 'herring',
      personIds: ['rufus-geddie-herring', 'troy-isaiah-herring', 'rufus-king-herring-i']
    },
    {
      id: 'tl-bh-1955-towson-graduates',
      year: '1955',
      sortYear: 1955,
      title: 'Fred Bryant III (W&L ’55) & Mary Herring (UNCG ’55) Graduate',
      text: 'Towson High School ’51 classmates Frederic Morse "Fred" Bryant III (Washington and Lee ’55) and Mary Herring (Woman’s College of UNC ’55) graduate and go on to build a decades-long philanthropic partnership in Baltimore.',
      branch: 'bryant',
      personIds: ['fred-bryant-iii', 'mary-herring-bryant']
    },
    {
      id: 'tl-bh-1989-rose-bloodsworth',
      year: '1989',
      sortYear: 1989,
      title: 'Deacon Al Rose Ministers on Death Row to Kirk Bloodsworth',
      text: 'Archdiocese of Baltimore permanent deacon and English professor Dr. Alan M. "Al" Rose believes in Maryland death-row inmate Kirk Bloodsworth’s innocence from the start and receives him into the Catholic Church in 1989 — four years before Bloodsworth’s historic 1993 DNA exoneration.',
      branch: 'herring',
      personIds: ['alan-m-rose', 'abbie-herring-rose']
    },
    {
      id: 'tl-bh-2000-three-blessings',
      year: 'c. 2000',
      sortYear: 2000,
      title: '3 Blessings Christmas Tree Farm Established in White Hall, Maryland',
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
