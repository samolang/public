/**
 * Family Atlas — Powell, Rustin/Hooker/Willett & Morris Lineages (70 people)
 * Maternal-in-law lines entering through Margaret (Powell) Bryant.
 * Loaded after data/schema.js (zero-dependency, file:// safe).
 */
(function (global) {
  'use strict';

  const D = global.FAMILY_DATA;
  if (!D) return;

  // =========================================================================
  // 1. PEOPLE — POWELL, RUSTIN/HOOKER/WILLETT & MORRIS (70 people, Gen 1–12)
  // =========================================================================
  D.addPeople([
    // -----------------------------------------------------------------------
    // GENERATION 1 — POWELL SIBLINGS (4 people)
    // -----------------------------------------------------------------------
    {
      id: 'margaret-powell-bryant',
      name: 'Margaret (Powell) Bryant',
      maidenName: 'Powell',
      nicknames: ['Margaret Cannon Rustin Powell'],
      dates: 'Living',
      birthPlace: 'Baltimore, Maryland',
      branch: 'powell',
      generation: 1,
      status: 'verified',
      tagline: 'Mother of Carter, Rustin & Freddy Bryant; co-host of White Hall’s 3 Blessings Christmas Tree Farm',
      summary:
        'Daughter of Philip Noble Powell and Margaret Glenn "Margie" Morris (full maiden name Margaret Cannon Rustin Powell per her July 1985 Baltimore Sun engagement notice), raised in Baltimore’s Towson/Ruxton community. As a young girl she was photographed by Richard Stacks in The Baltimore Sun’s Easter Sunday 1963 feature hugging a woolly sheep named "Lambchop." Married Frederic Morse "Ric" Bryant IV; mother of Caroline "Carter" Bryant, Rustin Bryant, and Frederic Jackson "Freddy" Bryant. Together with Ric she co-hosts White Hall’s 3 Blessings Christmas Tree Farm in northern Baltimore County, bridging the Powell–Rustin–Morris episcopal and colonial-heritage lines with the Bryant–Herring family.',
      tidbits: [
        {
          title: 'Easter Sunday 1963 Baltimore Sun Photo With "Lambchop"',
          text: 'Featured on April 14, 1963 in The Baltimore Sun’s "Children’s Fun At Easter" photo spread (by Richard Stacks), beaming in an Easter dress while hugging a large woolly sheep: "Margaret Powell, daughter of Mr. and Mrs. Philip Noble Powell, of Towson, gives playful hug to Lambchop."',
          confidence: 'verified'
        },
        {
          title: 'White Hall’s 3 Blessings Christmas Tree Farm',
          text: 'Co-hosts the family’s 3 Blessings Christmas Tree Farm in White Hall, Maryland alongside husband Ric M. Bryant, carrying forward her mother Margie Powell’s lifelong love of Maryland horticulture and hospitality.',
          confidence: 'verified'
        },
        {
          title: 'Carrying Forward Ancestral Names',
          text: 'Her full maiden name Margaret Cannon Rustin Powell honors great-grandmother Margaret Cannon and grandmother Mary Wilkins (Rustin) Powell, while son Rustin Bryant carries the Rustin name forward another generation.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/margaret-powell-1963-sun-lambchop.jpg',
          thumb: 'sources/thumbs/margaret-powell-1963-sun-lambchop.jpg',
          title: 'Margaret Powell Hugging "Lambchop" — Apr. 14, 1963 Baltimore Sun Easter Photo',
          year: 1963,
          type: 'newspaper',
          citation: 'The Baltimore Sun, April 14, 1963, Sec. B, p. 12 / p. 64 (Sunpapers photo by Richard Stacks, Newspapers.com)',
          notes: 'Easter Sunday feature photograph showing young Margaret Powell of Towson smiling and wrapping her arms around a woolly sheep named Lambchop.'
        },
        {
          file: 'sources/ric-bryant-1985-sun-engagement.jpg',
          thumb: 'sources/thumbs/ric-bryant-1985-sun-engagement.jpg',
          title: 'Bryant–Powell Engagement (Portrait) — July 14, 1985 Baltimore Sun',
          year: 1985,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, July 14, 1985, p. 118 / 10G (Newspapers.com)',
          notes: 'Engagement portrait and announcement naming Margaret Cannon Rustin Powell (Bachelors Cotillon, Johns Hopkins master’s candidate) and Frederic Morse Bryant 4th.'
        },
        {
          file: 'sources/ric-bryant-1985-sun-wedding.jpg',
          thumb: 'sources/thumbs/ric-bryant-1985-sun-wedding.jpg',
          title: 'Bryant–Powell Wedding Announcement — Oct. 20, 1985 Baltimore Sun',
          year: 1985,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, October 20, 1985, p. 138 / 14G (Newspapers.com)',
          notes: 'Announces marriage at Episcopal Church of the Good Shepherd with sisters Mrs. J. McDonnell Finney and Mrs. W. Ross Adams as honor attendants.'
        }
      ],
      sources: [
        { label: 'The Baltimore Sun — "Children’s Fun At Easter" Photo with Lambchop (Apr. 14, 1963, p. 64)', url: 'https://www.newspapers.com/image/376366108/' },
        { label: 'The Baltimore Sun — Bryant–Powell Engagement (July 14, 1985, p. 10G)', url: 'https://www.newspapers.com/image/377784721/' },
        { label: 'The Baltimore Sun — Bryant–Powell Wedding (Oct. 20, 1985, p. 14G)', url: 'https://www.newspapers.com/image/377758480/' },
        { label: 'Margaret Glenn "Margie" Morris Powell Obituary (2026)', url: 'https://www.legacy.com/' },
        { label: 'Priscilla "Missy" Powell Adams Obituary (Apr. 2026)', url: 'https://www.legacy.com/' }
      ]
    },

    {
      id: 'missy-powell-adams',
      name: 'Priscilla Spalding "Missy" (Powell) Adams',
      maidenName: 'Powell',
      nicknames: ['Missy', 'Priscilla Spalding Powell'],
      dates: 'Sept. 28, 1956 – Apr. 17, 2026',
      birthYear: 1956,
      deathYear: 2026,
      birthPlace: 'Baltimore, MD',
      deathPlace: 'Denver, CO',
      branch: 'powell',
      generation: 1,
      status: 'strong-lead',
      tagline: 'Co-founder of Themis Bar Review, Sweet Briar alumna & Gibson Island sailor',
      summary:
        'Daughter of Philip Noble Powell and Margaret Glenn "Margie" Morris (full maiden name Priscilla Spalding Powell per her May 30, 1982 Baltimore Sun engagement notice). Educated at St. Paul’s School for Girls in Brooklandville and Sweet Briar College (her mother’s alma mater), Missy built a celebrated career in education and legal test preparation—teaching, working with BarBri, and co-founding Themis Bar Review. She married William Ross "Bubba" Adams (of Roland Park and Rochester, NY) in September 1982 after meeting him sailing at Gibson Island, later settling in Denver, Colorado, where they raised sons Philip and Whitman.',
      tidbits: [
        {
          title: 'Co-Founder of Themis Bar Review',
          text: 'After early work as a teacher and with BarBri, Missy helped launch Themis Bar Review, transforming online legal bar preparation for tens of thousands of law school graduates nationwide.',
          confidence: 'strong-lead'
        },
        {
          title: 'Gibson Island Sailing Romance & Ancestral Names',
          text: 'Met husband William Ross "Bubba" Adams (a University of Rochester graduate then with Baker, Watts & Co.) sailing at Gibson Island on the Chesapeake Bay. Their sons Philip and Whitman honor both her father Philip Noble Powell and her great-grandmother Mary "Mamie" Irving (Whitman) Powell.',
          confidence: 'strong-lead'
        },
        {
          title: 'St. Paul’s School for Girls, Sweet Briar & 1982 Baltimore Sun Engagement',
          text: 'Her May 30, 1982 Baltimore Sun engagement portrait confirms graduation from St. Paul’s School for Girls and Sweet Briar College, presentation at the Bachelors Cotillon, early work as catering sales manager at the Baltimore Convention Center, and her September 1982 wedding to William Ross Adams.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/missy-powell-adams-1982-sun-engagement.jpg',
          thumb: 'sources/thumbs/missy-powell-adams-1982-sun-engagement.jpg',
          title: 'Adams–Powell Engagement (Portrait) — May 30, 1982 Baltimore Sun',
          year: 1982,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, May 30, 1982, p. E10 / p. 90 (Newspapers.com)',
          notes: 'Engagement portrait and announcement naming Priscilla Spalding Powell (St. Paul’s School for Girls, Sweet Briar College, Bachelors Cotillon) and William Ross Adams of Roland Park.'
        },
        {
          file: 'sources/philip-noble-powell-2018-sun-obit.jpg',
          thumb: 'sources/thumbs/philip-noble-powell-2018-sun-obit.jpg',
          title: 'Philip Noble Powell — Oct. 3, 2018 Baltimore Sun Obituary (with Portrait)',
          year: 2018,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Oct. 3, 2018, p. A14 (by Frederick N. Rasmussen)',
          notes: 'The notice says Saturday. September 29, 2018 is the preceding Saturday based on the October 3 issue date.'
        }
      ],
      sources: [
        { label: 'The Baltimore Sun — Adams–Powell Engagement Portrait (May 30, 1982, p. 90 via Newspapers.com)', url: 'https://www.newspapers.com/image/377730571/' },
        { label: 'Priscilla "Missy" Powell Adams Obituary (Apr. 2026)', url: 'https://www.legacy.com/' },
        { label: 'Themis Bar Review Leadership History', url: 'https://www.themisbar.com/' }
      ],
      chartNotes: 'Her 1982 engagement notice verifies her full maiden name, education, and spouse; her 2026 death date and Themis Bar Review biography await an original death notice and professional records.',
    },

    {
      id: 'noby-powell',
      name: 'Philip Noble "Noby" Powell Jr.',
      nicknames: ['Noby', 'Noble'],
      dates: 'b. c. 1958–59',
      birthYear: 1958,
      birthPlace: 'Baltimore, MD',
      branch: 'powell',
      generation: 1,
      status: 'strong-lead',
      tagline: 'Managing Director at Maury, Donnelly & Parr (colleague firm of Brendan Moag) & Pride of Baltimore supporter',
      summary:
        'Only son of Philip Noble Powell and Margaret Glenn "Margie" Morris, carrying both his father’s and grandfather Bishop Noble Cilley Powell’s names. Graduated from Episcopal High School and attended Washington College; married Anne Elizabeth "Betsy" Berndt of Monkton on June 14, 1986 at Old St. Paul’s Episcopal Church (with his father as honor attendant). Serves as Managing Director and Practice Leader for Asset Management Insurance at Baltimore’s historic brokerage Maury, Donnelly & Parr, Inc. (est. 1875)—a remarkable Baltimore crossover, as Samuel Lang’s uncle Brendan Moag works at the very same firm.',
      tidbits: [
        {
          title: 'Baltimore Crossover: Maury, Donnelly & Parr, Inc.',
          text: 'Managing Director and Practice Leader (Asset Management Insurance) at Maury, Donnelly & Parr, Inc. in Baltimore—the exact same firm where Samuel Lang’s maternal uncle Brendan Moag works.',
          confidence: 'strong-lead'
        },
        {
          title: 'June 14, 1986 Wedding at Old St. Paul’s & Maritime Heritage',
          text: 'The June 29, 1986 Baltimore Sun documents his June 14, 1986 marriage to Anne Elizabeth Berndt (daughter of Mr. and Mrs. William E. Berndt of Monkton) at Old St. Paul’s Episcopal Church, with Philip N. Powell Sr. as honor attendant; also a longtime supporter of Pride of Baltimore.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/noby-powell-1986-sun-wedding.jpg',
          thumb: 'sources/thumbs/noby-powell-1986-sun-wedding.jpg',
          title: 'Powell–Berndt Wedding (Portrait) — June 29, 1986 Baltimore Sun',
          year: 1986,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, June 29, 1986, p. 123 (Weddings, Newspapers.com)',
          notes: 'Wedding announcement with bridal portrait confirming June 14, 1986 marriage at Old St. Paul’s Episcopal Church, groom’s education at Episcopal High School and Washington College, and father as honor attendant.'
        }
      ],
      sources: [
        { label: 'The Baltimore Sun — Powell–Berndt Wedding Notice (June 29, 1986, p. 123 via Newspapers.com)', url: 'https://www.newspapers.com/image/378233366/' },
        { label: 'Maury, Donnelly & Parr Leadership Profile', url: 'https://www.mdpins.com/' }
      ]
    },

    {
      id: 'molly-powell-finney',
      name: 'Mary Blair "Molly" (Powell) Finney',
      maidenName: 'Powell',
      nicknames: ['Molly', 'Mary Blair Powell'],
      dates: 'Living',
      birthPlace: 'Baltimore, Maryland',
      branch: 'powell',
      generation: 1,
      status: 'verified',
      tagline: 'Daughter of Philip & Margie Powell; married to James McDonnell "Mac" Finney',
      summary:
        'Daughter of Philip Noble Powell and Margaret Glenn "Margie" Morris (full maiden name Mary Blair Powell per her Feb. 25, 1979 Baltimore Sun lead engagement announcement), and sister of Margaret Bryant, Missy Adams, and Noby Powell. Educated at St. Paul’s School for Girls, Stratford College (Danville, VA), and Towson State University, and presented at the Bachelors Cotillon. Engaged in February 1979 for a June wedding to James McDonnell "Mac" Finney (Gilman School & Bowdoin College, son of Dr. & Mrs. William H. M. Finney and grandson of Johns Hopkins surgeon Dr. John M. T. Finney).',
      tidbits: [
        {
          title: 'Feb. 25, 1979 Baltimore Sun Lead Engagement ("Miss Powell Is Engaged")',
          text: 'Featured with a large portrait at the top of The Baltimore Sun’s society page on Feb. 25, 1979 announcing Mary Blair Powell’s engagement to James McDonnell Finney, tracing both sets of grandparents (Mr. & Mrs. Owen Morris of Richmond, Bishop Noble C. Powell & Mrs. Powell of Guilford, and Dr. & Mrs. John M. T. Finney of Roland Park).',
          confidence: 'verified'
        },
        {
          title: 'Four Powell Siblings',
          text: 'One of the four children raised by Philip and Margie Powell in Towson/Ruxton alongside Margaret Bryant, Missy Adams, and Philip "Noby" Powell Jr.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/molly-powell-finney-1979-sun-engagement.jpg',
          thumb: 'sources/thumbs/molly-powell-finney-1979-sun-engagement.jpg',
          title: '"Miss Powell Is Engaged" (Mary Blair Powell & James McDonnell Finney) — Feb. 25, 1979 Baltimore Sun',
          year: 1979,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, February 25, 1979, p. 66 (Newspapers.com)',
          notes: 'Lead society engagement portrait and announcement naming Mary Blair Powell (St. Paul’s School for Girls, Stratford College, Towson State, Bachelors Cotillon) and James McDonnell Finney.'
        }
      ],
      sources: [
        { label: 'The Baltimore Sun — "Miss Powell Is Engaged" (Feb. 25, 1979, p. 66 via Newspapers.com)', url: 'https://www.newspapers.com/image/373393798/' },
        { label: 'Margaret Glenn "Margie" Morris Powell Obituary (2026)', url: 'https://www.legacy.com/' },
        { label: 'Priscilla "Missy" Powell Adams Obituary (Apr. 2026)', url: 'https://www.legacy.com/' }
      ]
    },

    // -----------------------------------------------------------------------
    // GENERATION 2 — POWELL & MORRIS (6 people)
    // -----------------------------------------------------------------------
    {
      id: 'philip-noble-powell',
      name: 'Philip Noble Powell (Sr.)',
      dates: 'Jan. 12, 1930 – Sept. 29, 2018',
      birthYear: 1930,
      deathYear: 2018,
      birthPlace: 'Charlottesville, Virginia',
      deathPlace: 'Ruxton, Baltimore County, Maryland',
      branch: 'powell',
      generation: 2,
      status: 'verified',
      tagline: 'UVA ’52 & Johns Hopkins ’60 mechanical engineer (Walter Rankin & Co.), Gilman/Andover ’48 & Ruxton patriarch',
      summary:
        'Born January 12, 1930 in Charlottesville (Albemarle County), Virginia (VA Birth Cert 1930000068), elder son of The Rt. Rev. Noble Cilley Powell (9th Episcopal Bishop of Maryland) and Mary Wilkins Rustin, and older brother of orthopedic surgeon Dr. Thomas Hooker Powell. Educated at Gilman School, Phillips Academy Andover (1948), the University of Virginia (B.A. 1952), and Johns Hopkins University (1960, Mechanical Engineering), building his career in hydraulic and pneumatic engineering before retiring from Walter Rankin & Co. Married Margaret Glenn "Margie" Morris on August 28, 1954 at St. James’s Episcopal Church in Richmond (officiated by his father Bishop Noble C. Powell) and shared a 64-year marriage raising four children on L’Hirondelle Club Rd. in Ruxton. Died peacefully in his sleep on Saturday, September 29, 2018 at age 88 and rests in the Church of the Good Shepherd Memorial Garden in Ruxton.',
      tidbits: [
        {
          title: 'Born in Charlottesville During Father’s UVA “Parson Powell” Years (Jan. 12, 1930)',
          text: 'The 1930 Charlottesville schedule gives Philip N. Powell’s age as three months. It supplies no exact birthday.',
          confidence: 'verified'
        },
        {
          title: 'Gilman, Andover ’48, UVA ’52 & Johns Hopkins ’60 Mechanical Engineering',
          text: 'Frederick N. Rasmussen’s Oct. 3, 2018 Baltimore Sun obituary (p. A14) traces his complete academic and engineering path: Gilman School, Phillips Academy Andover (1948), University of Virginia (B.A. 1952), and Johns Hopkins University (1960, Mechanical Engineering), followed by a long career in hydraulic and pneumatic engineering retiring from Walter Rankin & Co.',
          confidence: 'strong-lead'
        },
        {
          title: '64-Year Marriage Officiated by Bishop Powell (Aug. 28, 1954)',
          text: 'His verified Virginia marriage certificate lists his occupation as Engineer and confirms that his own father, Bishop Noble Cilley Powell, officiated his August 28, 1954 marriage to Margaret Glenn "Margie" Morris at St. James’s Episcopal Church in Richmond — launching a 64-year partnership.',
          confidence: 'verified'
        },
        {
          title: 'Ruxton Home on L’Hirondelle Club Rd., Blue Ridge Cabin & Missy’s Quote (d. Sept. 29, 2018)',
          text: 'With Margie, raised Margaret, Missy, Noby, and Molly on L’Hirondelle Club Rd., volunteering each spring for the Maryland House and Garden Pilgrimage, hiking the Blue Ridge Mountains, and retreating to a Virginia family cabin built by Bishop Powell. Daughter Missy Adams recalled with a laugh in his Baltimore Sun obituary: “He liked projects that he could only improve himself.” Former president of the Churchman’s Club and member of the Bachelors’ Cotillon; died in his sleep Sept. 29, 2018 (age 88) and rests at Church of the Good Shepherd.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/noble-powell-1930-census.jpg',
          thumb: 'sources/thumbs/noble-powell-1930-census.jpg',
          title: 'Noble C. & Mary R. Powell with Infant Philip — 1930 Census (Charlottesville)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Charlottesville, Virginia (Chancellor St.)',
          notes: 'The infant’s age supports a birth early in 1930. No exact birthday appears.'
        },
        {
          file: 'sources/noble-powell-1941-consecration-family.jpg',
          thumb: 'sources/thumbs/noble-powell-1941-consecration-family.jpg',
          title: 'Dean Powell’s scheduled consecration (Family Photo) — Oct. 17, 1941 Baltimore Sun',
          year: 1941,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Oct. 17, 1941, p. 32',
          notes: 'Features a family portrait of 11-year-old Philip N. Powell alongside Bishop Noble C. Powell, Mary Rustin Powell, and brother Thomas H. Powell on consecration morning.'
        },
        {
          file: 'sources/powell-morris-1954-va-marriage.jpg',
          thumb: 'sources/thumbs/powell-morris-1954-va-marriage.jpg',
          title: 'Philip Noble Powell & Margaret Glenn Morris — 1954 VA Marriage Certificate',
          year: 1954,
          type: 'marriage',
          citation: 'Virginia Certificate of Marriage (Richmond, VA, Aug. 28, 1954)',
          notes: 'Lists Philip Noble Powell as Engineer marrying Margaret Glenn Morris (daughter of Owen Morris & Priscilla Spalding), officiated by groom’s father Bishop Noble C. Powell.'
        },
        {
          file: 'sources/powell-morris-1954-timesdispatch-wedding.jpg',
          thumb: 'sources/thumbs/powell-morris-1954-timesdispatch-wedding.jpg',
          title: '"Miss Margaret Glenn Morris Weds Philip Noble Powell" — Aug. 30, 1954 Richmond Times-Dispatch',
          year: 1954,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Monday, August 30, 1954, p. 18 (Newspapers.com)',
          notes: 'Detailed wedding report naming Bishop Noble C. Powell and Rev. Dr. Churchill J. Gibson as officiants, Lt. Thomas Hooker Powell as best man, Katharine Spalding Morris as maid of honor, and Owen Morris Jr. as usher.'
        },
        {
          file: 'sources/philip-noble-powell-2018-sun-obit.jpg',
          thumb: 'sources/thumbs/philip-noble-powell-2018-sun-obit.jpg',
          title: 'Philip Noble Powell — Oct. 3, 2018 Baltimore Sun Obituary (with Portrait)',
          year: 2018,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Oct. 3, 2018, p. A14 (by Frederick N. Rasmussen)',
          notes: 'The notice says Saturday. September 29, 2018 is the preceding Saturday based on the October 3 issue date.'
        }
      ],
      chartNotes: 'The obituary reports death on a Saturday. The date September 29, 2018 follows from the October 3 issue date. Check the death return for independent confirmation.',
      sources: [
        { label: 'The Baltimore Sun Obituary (Oct. 3, 2018, p. A14 via Newspapers.com)', url: 'https://www.newspapers.com/image/491319266/?article=53174b35-87da-4572-8f09-a14ec6593da2' },
        { label: 'Richmond Times-Dispatch Wedding Report (Aug. 30, 1954 via Newspapers.com)', url: 'https://www.newspapers.com/image/828637025/' },
        { label: 'Virginia Birth Certificate #1930000068 (Jan. 12, 1930) & 1954 VA Marriage Certificate', url: 'https://www.ancestry.com/' },
        { label: 'Phillips Academy, Andover Alumni Directory (Class of 1948)', url: 'https://www.andover.edu/' }
      ]
    },

    {
      id: 'thomas-hooker-powell',
      name: 'Dr. Thomas Hooker Powell, M.D.',
      dates: 'b. Sept. 26, 1932',
      birthYear: 1932,
      birthPlace: 'Baltimore, MD',
      branch: 'powell',
      generation: 2,
      status: 'strong-lead',
      tagline: 'Younger brother of Philip Noble Powell',
      summary:
        'The 1941 Baltimore Sun family photograph names Philip N. and Thomas H. Powell. The 1950 Baltimore schedule records Thomas H., 17, as a son of Noble C. Powell, living with Noble and Mary.',
      tidbits: [
        {
          title: 'The Hooker middle name',
          text: 'The name alone cannot establish descent. Verify each parent and child through the How, Seeley, Cowles and Hooker records.',
          confidence: 'strong-lead'
        },
        {
          title: 'Orthopedic Surgeon in Wartime South Vietnam (Nov. 1967 Baltimore Sun)',
          text: 'The Nov. 7, 1967 Baltimore Sun ("Doctor Is Viet Volunteer") confirms that Dr. Thomas H. Powell of the 5900 block Charlesmeade Road, an orthopedic surgeon at Johns Hopkins Hospital, was serving in South Vietnam for two months; secondary alumni and family records note he volunteered treating civilian and wartime trauma cases in the Mekong Delta.',
          confidence: 'verified'
        },
        {
          title: 'Princeton, U.S. Army & Johns Hopkins Medicine',
          text: 'Princeton A.B. (1954), U.S. Army 1st Lieutenant (1954–56; named Lt. Thomas Hooker Powell as best man at brother Philip’s Aug. 1954 Richmond wedding), Johns Hopkins M.D. (1962), and Johns Hopkins orthopedic surgery faculty.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-hooker-powell-1967-sun-vietnam.jpg',
          thumb: 'sources/thumbs/thomas-hooker-powell-1967-sun-vietnam.jpg',
          title: '"Doctor Is Viet Volunteer" — Nov. 7, 1967 Baltimore Sun',
          year: 1967,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Tuesday, November 7, 1967, p. C15 / p. 35 (Newspapers.com)',
          notes: 'Brief metro notice reporting Johns Hopkins Hospital orthopedic surgeon Dr. Thomas H. Powell serving a two-month volunteer tour in South Vietnam.'
        }
      ],
      chartNotes:
        'Privacy guard: only the public 1967 newspaper notice is attached directly to this potentially living profile (no vital, census, or portrait files); Thomas H. Powell also appears in Bishop Noble C. Powell’s Oct. 17, 1941 Baltimore Sun family photograph and 1950 Baltimore census records.',
      sources: [
        { label: 'The Baltimore Sun — "Doctor Is Viet Volunteer" (Nov. 7, 1967, p. 35 via Newspapers.com)', url: 'https://www.newspapers.com/image/377291615/' },
        { label: 'Johns Hopkins Medicine & Princeton ’54 Alumni Records', url: 'https://alumni.princeton.edu/' },
        { label: 'David Hein, Noble Powell and the Episcopal Establishment in the Twentieth Century (2001)', url: 'https://www.worldcat.org/' }
      ]
    },

    {
      id: 'margie-morris-powell',
      name: 'Margaret Glenn "Margie" (Morris) Powell',
      maidenName: 'Morris',
      nicknames: ['Margie'],
      dates: 'Oct. 3, 1931 – Oct. 16, 2026',
      birthYear: 1931,
      deathYear: 2026,
      birthPlace: 'Richmond, Virginia',
      deathPlace: 'Towson, MD',
      branch: 'morris',
      generation: 2,
      status: 'strong-lead',
      tagline: 'Margaret Glenn Morris in the 1954 Richmond marriage register',
      summary:
        'The 1940 census lists eight-year-old Margaret in Owen and Priscilla Morris’s household. In Richmond on August 28, 1954, Bishop Noble C. Powell officiated at Margaret’s marriage to his son Philip. Her certificate gives age 22 and Richmond as her birthplace.',
      tidbits: [
        {
          title: '50 Years & 20-Year Executive Director: Maryland House & Garden Pilgrimage',
          text: 'Stewarded Maryland’s premier historic-preservation home tour for five decades—named on the MHGP central committee in the Apr. 22, 1979 Baltimore Sun and quoted as Executive Director in the Feb. 1, 2008 Bay Times & Record Observer ("our planning begins a year in advance as [our] committee members seek out the most interesting sites, some of which have never before been open to the public").',
          confidence: 'verified'
        },
        {
          title: 'Names on the marriage certificate',
          text: 'The certificate names the bride Margaret Glenn Morris. The form gives Owen Morris and Priscilla Spalding as her parents. It gives no reason for her middle name.',
          confidence: 'verified'
        },
        {
          title: 'Missed Her 60th Sweet Briar Reunion Gardening!',
          text: 'A devoted hands-in-the-soil gardener with the Hardy Garden Club, Margie famously missed her 60th Sweet Briar College reunion after throwing out her back gardening just three days before the trip.',
          confidence: 'strong-lead'
        },
        {
          title: 'Colonial Dames (NSCDA-MD) & Baltimore Philanthropy',
          text: 'Active member of the National Society of the Colonial Dames of America in Maryland, as well as Art for Hospitals and the Sheppard Pratt Women’s Board.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/philip-noble-powell-2018-sun-obit.jpg',
          thumb: 'sources/thumbs/philip-noble-powell-2018-sun-obit.jpg',
          title: 'Philip Noble Powell — Oct. 3, 2018 Baltimore Sun Obituary (with Portrait)',
          year: 2018,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Oct. 3, 2018, p. A14 (by Frederick N. Rasmussen)',
          notes: 'The notice says Saturday. September 29, 2018 is the preceding Saturday based on the October 3 issue date.'
        },
        {
          file: 'sources/owen-morris-1940-census.jpg',
          thumb: 'sources/thumbs/owen-morris-1940-census.jpg',
          title: 'Owen & Priscilla Morris with Margaret (8) — 1940 U.S. Census (Richmond, VA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Richmond, Virginia (street uncertain)',
          notes: 'Four household members aged 36, 34, eight and four. Street name uncertain.'
        },
        {
          file: 'sources/powell-morris-1954-va-marriage.jpg',
          thumb: 'sources/thumbs/powell-morris-1954-va-marriage.jpg',
          title: 'Philip Noble Powell & Margaret Glenn Morris — 1954 VA Marriage Certificate',
          year: 1954,
          type: 'marriage',
          citation: 'Virginia Certificate of Marriage (Richmond, VA, Aug. 28, 1954)',
          notes: 'Confirms parents Owen Morris & Priscilla Spalding and documents Bishop Noble C. Powell officiating her marriage to Philip Noble Powell.'
        },
        {
          file: 'sources/powell-morris-1954-timesdispatch-wedding.jpg',
          thumb: 'sources/thumbs/powell-morris-1954-timesdispatch-wedding.jpg',
          title: '"Miss Margaret Glenn Morris Weds Philip Noble Powell" — Aug. 30, 1954 Richmond Times-Dispatch',
          year: 1954,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Monday, August 30, 1954, p. 18 (Newspapers.com)',
          notes: 'Wedding report describing her white organdie gown, bridal party including sister Katharine Spalding Morris (maid of honor) and brother Owen Morris Jr., and ceremony at St. James’s Episcopal Church.'
        },
        {
          file: 'sources/margie-powell-1979-sun-mhgp.jpg',
          thumb: 'sources/thumbs/margie-powell-1979-sun-mhgp.jpg',
          title: '"House and Garden Pilgrimage Set" (Central Committee) — Apr. 22, 1979 Baltimore Sun',
          year: 1979,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Sunday, April 22, 1979, p. E2 / p. 66 (Newspapers.com)',
          notes: 'Names Mrs. Philip N. Powell on the central committee of the Maryland House and Garden Pilgrimage.'
        },
        {
          file: 'sources/margie-powell-2008-baytimes-mhgp.jpg',
          thumb: 'sources/thumbs/margie-powell-2008-baytimes-mhgp.jpg',
          title: 'Maryland House & Garden Pilgrimage Feature (Executive Director Quote) — Feb. 1, 2008 Bay Times',
          year: 2008,
          type: 'newspaper',
          citation: 'Bay Times and Record Observer (Centreville, MD), Friday, February 1, 2008, p. A6 (by Jennifer Gunshannon, Newspapers.com)',
          notes: 'Quotes Margaret Powell as Executive Director of the 71st annual Maryland House and Garden Pilgrimage.'
        }
      ],
      chartNotes:
        'The 1954 certificate and press notices verify her parentage, wedding, and decades of MHGP leadership. Exact 2026 death date and Colonial Dames application details remain to be confirmed from primary records.',
      nextLookups: [
        'Request Margie Morris Powell’s qualifying ancestor record from NSCDA-MD (Mount Clare Museum House / Baltimore archives).'
      ],
      sources: [
        { label: 'Richmond Times-Dispatch Wedding Report (Aug. 30, 1954 via Newspapers.com)', url: 'https://www.newspapers.com/image/828637025/' },
        { label: 'The Baltimore Sun — MHGP Central Committee (Apr. 22, 1979, p. 66 via Newspapers.com)', url: 'https://www.newspapers.com/image/373458905/' },
        { label: 'Bay Times & Record Observer — MHGP Executive Director Feature (Feb. 1, 2008, p. A6 via Newspapers.com)', url: 'https://www.newspapers.com/image/115890387/' },
        { label: 'Virginia Certificate of Marriage (Aug. 28, 1954) & 1940 Richmond Census', url: 'https://www.ancestry.com/' },
        { label: 'Margaret Glenn "Margie" Morris Powell Obituary (Oct. 2026)', url: 'https://www.legacy.com/' }
      ]
    },

    {
      id: 'owen-morris-jr',
      name: 'Owen Morris Jr.',
      dates: 'c. 1935–36 – Nov. 20, 2011',
      birthYear: 1935,
      deathYear: 2011,
      birthPlace: 'Richmond, VA',
      deathPlace: 'Richmond, VA',
      branch: 'morris',
      generation: 2,
      status: 'verified',
      tagline: 'Brother of Margie Powell; purchasing executive for iconic American food brands & St. James’s pillar',
      summary:
        'Brother of Margaret Glenn "Margie" (Morris) Powell and Katharine "Kathy" (Morris) Loomis, and only son of Owen Morris Sr. and Priscilla Moore Spalding. Educated at Thomas Jefferson High School, Episcopal High School, the University of Virginia, and the University of Richmond (graduate), with service in the U.S. Army. Built an executive career with American Tobacco Co., Eskimo Pie, C.F. Sauer Co., and (after relocating to Philadelphia in 1977) as Director of Purchasing for Whitman’s Chocolates and Tasty Baking Co. Married Elsie Tucker Ellerson for 51 years; served on the vestry and as Sunday School Superintendent of St. James’s Episcopal Church in Richmond; died Nov. 20, 2011 at age 75.',
      tidbits: [
        {
          title: 'Executive Behind Five Classic American Brands',
          text: 'His Nov. 27, 2011 Richmond Times-Dispatch obituary confirms his career with American Tobacco Co., Eskimo Pie, Richmond’s C.F. Sauer Co., and (from 1977 in Philadelphia) as Director of Purchasing for Whitman’s Chocolates and Tasty Baking Co.',
          confidence: 'verified'
        },
        {
          title: 'St. James’s Episcopal Church & Family Croquet Champion',
          text: 'Former Sunday School Superintendent and vestry member at St. James’s Episcopal Church (1205 W. Franklin St.), member of the Commonwealth Club and Westmoreland Club, and longtime competitor in the family’s 50+ year "East Coast Championship" annual croquet tournament.',
          confidence: 'verified'
        },
        {
          title: '51-Year Marriage to Elsie Tucker Ellerson',
          text: 'Married Elsie Tucker Ellerson for 51 years, raising Tucker Morris Taylor, Owen Morris III, and Sarah Morris Walker; survived by eight grandchildren and sisters Margaret Morris Powell (Philip) of Baltimore and Katharine Morris Loomis (Robert) of Virginia Beach.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/owen-morris-jr-2011-timesdispatch-obit.jpg',
          thumb: 'sources/thumbs/owen-morris-jr-2011-timesdispatch-obit.jpg',
          title: 'Owen Morris Jr. — Nov. 27, 2011 Richmond Times-Dispatch Obituary',
          year: 2011,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Sunday, November 27, 2011, p. B11 (Newspapers.com)',
          notes: 'Full obituary confirming Nov. 20, 2011 death at age 75, 51-year marriage to Elsie Tucker Ellerson, purchasing career across five American food brands, and surviving sisters Margaret Morris Powell and Katharine Morris Loomis.'
        },
        {
          file: 'sources/priscilla-spalding-morris-1978-va-death-cert.jpg',
          thumb: 'sources/thumbs/priscilla-spalding-morris-1978-va-death-cert.jpg',
          title: 'Priscilla Spalding Morris — Dec. 14, 1978 Virginia Certificate of Death',
          year: 1978,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death (Richmond, VA, Dec. 14, 1978)',
          notes: 'Named informant (“Owen Morris, Jr.”, son) on mother Priscilla Spalding Morris’s Dec. 14, 1978 Virginia death certificate.'
        },
        {
          file: 'sources/owen-morris-1960-va-death-cert.jpg',
          thumb: 'sources/thumbs/owen-morris-1960-va-death-cert.jpg',
          title: 'Owen Morris — 1960 VA Certificate of Death (Richmond, VA)',
          year: 1960,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death (Richmond, VA, Jan. 27, 1960)',
          notes: 'Named informant (“Owen Morris, Jr.”, 2118 Stuart Ave.) on father Owen Morris’s Jan. 27, 1960 Virginia death certificate.'
        },
        {
          file: 'sources/owen-morris-1940-census.jpg',
          thumb: 'sources/thumbs/owen-morris-1940-census.jpg',
          title: 'Owen & Priscilla Morris Household — 1940 U.S. Census (Richmond, VA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Richmond, Virginia (street uncertain)',
          notes: 'Four household members aged 36, 34, eight and four. Street name uncertain.'
        }
      ],
      sources: [
        { label: 'Richmond Times-Dispatch Obituary — Owen Morris Jr. (Nov. 27, 2011, p. B11 via Newspapers.com)', url: 'https://www.newspapers.com/image/838148668/' },
        { label: '1940 U.S. Federal Census (Richmond, VA)', url: 'https://www.ancestry.com/' },
        { label: 'Hollywood Cemetery, Richmond, VA Interment Records', url: 'https://www.hollywoodcemetery.org/' }
      ]
    },

    {
      id: 'kathy-morris-loomis',
      name: 'Katharine Spalding "Kathy" (Morris) Loomis',
      maidenName: 'Morris',
      nicknames: ['Kathy', 'Katharine Spalding Morris'],
      dates: 'Living',
      birthPlace: 'Richmond, VA',
      branch: 'morris',
      generation: 2,
      status: 'verified',
      tagline: 'Younger surviving sister of Margie Morris Powell; 58-year partner of CDR Bob Loomis in Virginia Beach',
      summary:
        'Younger daughter of Owen Morris Sr. and Priscilla Moore Spalding of Richmond, Virginia (full maiden name Katharine Spalding Morris), and surviving sister of Margaret Glenn "Margie" (Morris) Powell and Owen Morris Jr. Married U.S. Navy Lt. (later Commander) Robert Charles "Bob" Loomis Jr. on November 14, 1964 at St. James’s Episcopal Church in Richmond before relocating with him to Hawaii and later settling in Virginia Beach, Virginia. Her married surname was the source of an earlier mix-up that mistakenly listed Margie’s maiden name as Loomis.',
      tidbits: [
        {
          title: 'Nov. 14, 1964 St. James’s Wedding & Full Powell–Morris Bridal Party',
          text: 'The Nov. 15, 1964 Richmond Times-Dispatch features her bridal portrait and names brother Owen Morris Jr. giving her in marriage, sister Mrs. Philip Noble Powell as matron of honor, Philip Noble Powell as usher, nieces Mary Blair Powell and Priscilla Spalding Powell as junior bridesmaids, and Margaret Cannon Rustin Powell & Elsie Tucker Morris as flower girls.',
          confidence: 'verified'
        },
        {
          title: 'Resolves the "Loomis" Maiden-Name Mix-Up & 58-Year Marriage',
          text: 'Katharine "Kathy" Morris married Bob Loomis, explaining why Loomis appeared in secondary family notes near Margie Powell—both sisters were born Morris in Richmond; shared 58 years of marriage with CDR Loomis in Hawaii and Virginia Beach.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/kathy-morris-loomis-1964-timesdispatch-wedding.jpg',
          thumb: 'sources/thumbs/kathy-morris-loomis-1964-timesdispatch-wedding.jpg',
          title: 'Loomis–Morris Wedding (Portrait) — Nov. 15, 1964 Richmond Times-Dispatch',
          year: 1964,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Sunday, November 15, 1964, p. 4-B / p. 104 (Newspapers.com)',
          notes: 'Bridal portrait and report of Katharine Spalding Morris’s Nov. 14, 1964 marriage to Lt. Robert Charles Loomis Jr., USN, at St. James’s Episcopal Church, Richmond.'
        }
      ],
      sources: [
        { label: 'Richmond Times-Dispatch — Loomis–Morris Wedding Portrait (Nov. 15, 1964, p. 104 via Newspapers.com)', url: 'https://www.newspapers.com/image/829033605/' },
        { label: 'Owen Morris Jr. Obituary (Richmond Times-Dispatch, Nov. 27, 2011 via Newspapers.com)', url: 'https://www.newspapers.com/image/838148668/' },
        { label: 'CDR Robert Charles "Bob" Loomis Obituary (Jan. 2023)', url: 'https://www.legacy.com/' }
      ]
    },

    {
      id: 'bob-loomis',
      name: 'CDR Robert Charles "Bob" Loomis, USN (Ret.)',
      nicknames: ['Bob'],
      dates: 'c. 1937 – Jan. 22, 2023',
      birthYear: 1937,
      deathYear: 2023,
      deathPlace: 'Virginia Beach, VA',
      branch: 'morris',
      generation: 2,
      status: 'strong-lead',
      tagline: '25-year U.S. Navy commander: Mekong Delta Mobile Riverine Force, Antarctic support & Audubon naturalist',
      summary:
        'Husband of Katharine Spalding "Kathy" (Morris) Loomis (married Nov. 14, 1964 at St. James’s Episcopal Church, Richmond, as Lt. Robert Charles Loomis Jr., USN, of Washington, before posting to Hawaii) and brother-in-law of Margie Morris Powell. Served 25 years as a U.S. Navy officer in remarkably varied theaters—from combat duty with the Mobile Riverine Force in Vietnam’s Mekong Delta to Antarctic logistical support based in Christchurch, New Zealand. Retired in Virginia Beach, where he was an active birder and member of the Virginia Beach Audubon Society.',
      tidbits: [
        {
          title: 'From Vietnam’s Mekong Delta to Antarctica',
          text: 'His 25-year naval career spanned opposite ends of the globe: beginning with a Hawaii posting after his Nov. 14, 1964 Richmond wedding, serving with the Mekong Delta Mobile Riverine Force in Vietnam (paralleling Dr. Thomas Hooker Powell’s 1967–68 surgical service in nearby Can Tho!) and supporting Antarctic operations out of Christchurch, New Zealand.',
          confidence: 'strong-lead'
        },
        {
          title: 'Virginia Beach Audubon Society',
          text: 'Dedicated conservationist and member of the Virginia Beach Audubon Society during his retirement years in coastal Virginia.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/kathy-morris-loomis-1964-timesdispatch-wedding.jpg',
          thumb: 'sources/thumbs/kathy-morris-loomis-1964-timesdispatch-wedding.jpg',
          title: 'Loomis–Morris Wedding (Portrait) — Nov. 15, 1964 Richmond Times-Dispatch',
          year: 1964,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Sunday, November 15, 1964, p. 4-B / p. 104 (Newspapers.com)',
          notes: 'Reports Nov. 14, 1964 wedding of Lt. Robert Charles Loomis Jr., USN (son of Mr. & Mrs. Loomis of Washington, with father as best man) to Katharine Spalding Morris; couple moving to Hawaii.'
        }
      ],
      sources: [
        { label: 'Richmond Times-Dispatch — Loomis–Morris Wedding (Nov. 15, 1964, p. 104 via Newspapers.com)', url: 'https://www.newspapers.com/image/829033605/' },
        { label: 'CDR Robert Charles "Bob" Loomis Obituary (Virginian-Pilot / Legacy.com, Jan. 2023)', url: 'https://www.legacy.com/' }
      ],
      chartNotes: 'His Nov. 14, 1964 marriage and USN commission are verified by the Times-Dispatch; vital dates and later naval postings await an original 2023 death notice and service records.',
    },

    // -----------------------------------------------------------------------
    // GENERATION 3 — BISHOP POWELL, RUSTIN SISTERS & OWEN/PRISCILLA MORRIS (5 people)
    // -----------------------------------------------------------------------
    {
      id: 'noble-cilley-powell',
      name: 'The Rt. Rev. Noble Cilley Powell',
      nicknames: ['Parson Powell'],
      dates: 'Oct. 27, 1891 – Nov. 28, 1968',
      birthYear: 1891,
      deathYear: 1968,
      birthPlace: 'Lowndesboro, AL',
      deathPlace: 'Baltimore, MD',
      branch: 'powell',
      generation: 3,
      status: 'verified',
      tagline: 'Beloved UVA "Parson Powell," Dean of Washington National Cathedral (1937–41) & 9th Bishop of Maryland (1943–63)',
      summary:
        'Born in Lowndesboro, Alabama to Benjamin Shelley Powell and Mary "Mamie" Irving Whitman and raised Baptist before entering the Episcopal Church. Educated at Alabama Polytechnic Institute (Auburn — where he signed his 1917 WWI Draft Card), the University of Virginia (1915–17), and Virginia Theological Seminary (B.D. 1920; recipient of VTS’s very first honorary D.D. in 1930). As chaplain and rector of St. Paul’s Memorial Church at UVA (1920–31; 1930 Census at Chancellor St.), "Parson Powell" became an institutional legend, winning the 1929 Algernon Sydney Sullivan Award. He subsequently served as Rector of Emmanuel Church in Baltimore (1931–37), Dean of Washington National Cathedral (1937–41; 1940 Census at 4500 Cathedral Ave NW), and 9th Episcopal Bishop of Maryland (1943–63; 1950 Census at 3601 N. Charles St., Baltimore), chronicled in historian David Hein’s 2001 biography. Officiated son Philip’s 1954 Richmond wedding; buried beside Mary at St. Thomas’ Episcopal Church in Owings Mills.',
      tidbits: [
        {
          title: 'Beloved "Parson Powell" of UVA & Prohibition-Era Defense',
          text: 'The 1930 census lists Noble, Mary and their infant son in Charlottesville. The 1941 newspaper describes Noble’s work as rector.',
          confidence: 'strong-lead'
        },
        {
          title: 'Dean of Washington National Cathedral & 9th Bishop of Maryland',
          text: 'Called from Baltimore’s Emmanuel Church (1931–37) to serve as Dean of Washington National Cathedral (1937–41; 4500 Cathedral Ave NW in the 1940 Census), then elected Bishop Coadjutor (1941) and 9th Episcopal Bishop of Maryland (1943–63; 3601 N. Charles St. in the 1950 Census, listed simply as “Bishop, Church”).',
          confidence: 'strong-lead'
        },
        {
          title: 'Plans for the October 17, 1941 consecration',
          text: 'On October 17 the Sun reported that his mother, 85, and sister had arrived from Alabama. The article anticipated that his mother, wife and children would occupy the front pew at Emmanuel Church.',
          confidence: 'verified'
        },
        {
          title: 'First Honorary D.D. of Virginia Theological Seminary & 2001 Biography',
          text: 'Earned his B.D. from VTS in 1920 and received the seminary’s inaugural honorary Doctor of Divinity in 1930. Officiated son Philip Noble Powell’s August 28, 1954 wedding at St. James’s, Richmond. His leadership is chronicled in David Hein’s scholarly biography (2001).',
          confidence: 'strong-lead'
        },
        {
          title: 'Namesake Inference: Dr. Philip Noble Cilley (1821–1912)',
          text: 'Almost certainly named for Lowndesboro’s prominent longtime physician Dr. Philip Noble Cilley (1821–1912), a family neighbor and probable attending doctor—explaining how both "Philip" and "Noble" entered the Powell family naming tradition.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/philip-noble-powell-2018-sun-obit.jpg',
          thumb: 'sources/thumbs/philip-noble-powell-2018-sun-obit.jpg',
          title: 'Philip Noble Powell — Oct. 3, 2018 Baltimore Sun Obituary (with Portrait)',
          year: 2018,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Oct. 3, 2018, p. A14 (by Frederick N. Rasmussen)',
          notes: 'The notice says Saturday. September 29, 2018 is the preceding Saturday based on the October 3 issue date.'
        },
        {
          file: 'sources/mamie-powell-1910-census.jpg',
          thumb: 'sources/thumbs/mamie-powell-1910-census.jpg',
          title: 'Mamie W. Powell and household — 1910 Lowndesboro census',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama',
          notes: 'Mamie W. is head of household. Benjamin is not listed on this page.'
        },
        {
          file: 'sources/noble-powell-1917-wwi-draft.jpg',
          thumb: 'sources/thumbs/noble-powell-1917-wwi-draft.jpg',
          title: 'Noble Cilley Powell — 1917 WWI Draft Card (Auburn, AL)',
          year: 1917,
          type: 'military',
          citation: 'U.S. World War I Draft Registration Cards, 1917–1918 (Auburn, Lee County, Alabama)',
          notes: 'Confirms birth date Oct. 27, 1891 in Lowndesboro, Alabama during his Auburn / Virginia seminary transition.'
        },
        {
          file: 'sources/noble-powell-1924-omaha-wedding.jpg',
          thumb: 'sources/thumbs/noble-powell-1924-omaha-wedding.jpg',
          title: 'Powell–Rustin Easter Monday Wedding Notice — Apr. 20, 1924 Omaha World-Herald',
          year: 1924,
          type: 'newspaper',
          citation: 'Sunday World-Herald (Omaha), April 20, 1924, p. 36 (Newspapers.com)',
          notes: 'Announces Easter Monday (Apr. 21, 1924) marriage of Rev. Noble C. Powell (rector of St. Paul’s, University, VA) and Mary Rustin, granddaughter of Omaha pioneers Capt. & Mrs. C. B. Rustin.'
        },
        {
          file: 'sources/noble-powell-1924-dailyprogress-wedding.jpg',
          thumb: 'sources/thumbs/noble-powell-1924-dailyprogress-wedding.jpg',
          title: 'Powell–Rustin Wedding Report — Apr. 21, 1924 Charlottesville Daily Progress',
          year: 1924,
          type: 'newspaper',
          citation: 'The Daily Progress (Charlottesville, VA), Monday, April 21, 1924, p. 3 (Newspapers.com)',
          notes: 'Wedding-day report of Rev. Noble Cilley Powell and Mary Wilkins Rustin marrying at 4 p.m. at St. Paul’s Memorial Chapel, with sister Jennette Rustin as only attendant.'
        },
        {
          file: 'sources/noble-powell-1930-census.jpg',
          thumb: 'sources/thumbs/noble-powell-1930-census.jpg',
          title: 'Noble C. & Mary R. Powell with Infant Philip — 1930 Census (Charlottesville)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Charlottesville, Virginia (Chancellor St.)',
          notes: 'The infant’s age supports a birth early in 1930. No exact birthday appears.'
        },
        {
          file: 'sources/noble-powell-1941-consecration-family.jpg',
          thumb: 'sources/thumbs/noble-powell-1941-consecration-family.jpg',
          title: 'Dean Powell’s scheduled consecration (Family Photo) — Oct. 17, 1941 Baltimore Sun',
          year: 1941,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Oct. 17, 1941, p. 32',
          notes: 'Front-page/metro feature with portrait of Mary, Noble, Philip & Thomas Powell and report of 85-year-old mother Mrs. Benjamin S. Powell traveling from Lowndesboro, AL for Emmanuel Church consecration.'
        },
        {
          file: 'sources/noble-powell-1950-census.jpg',
          thumb: 'sources/thumbs/noble-powell-1950-census.jpg',
          title: 'Bishop Noble C. & Mary R. Powell (3601 N. Charles St.) — 1950 Census (Baltimore)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Baltimore, Maryland (3601 N. Charles St.)',
          notes: 'Records Bishop Noble C. Powell at age 58 (matching Oct. 27, 1891 birth and 1930 age 38), with wife Mary (50, 1 yr off 1930 age 29) and son Thomas H. (17).'
        },
        {
          file: 'sources/powell-morris-1954-va-marriage.jpg',
          thumb: 'sources/thumbs/powell-morris-1954-va-marriage.jpg',
          title: 'Philip Noble Powell & Margaret Glenn Morris — 1954 VA Marriage Certificate',
          year: 1954,
          type: 'marriage',
          citation: 'Virginia Certificate of Marriage (Richmond, VA, Aug. 28, 1954)',
          notes: 'Signed by Bishop Noble C. Powell as officiating clergyman at son Philip’s wedding to Margie Morris in Richmond.'
        },
        {
          file: 'sources/noble-cilley-powell-1968-sun-obit.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1968-sun-obit.jpg',
          title: '"Episcopal Bishop Dies — Rt. Rev. Noble C. Powell, 77" — Nov. 30, 1968 Baltimore Sun',
          year: 1968,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Saturday, November 30, 1968, p. B20 / p. 36 (Newspapers.com)',
          notes: 'Portrait obituary reporting his death late Thursday night (Nov. 28, 1968) at Church Home and Hospital at age 77, tribute from successor Bishop Harry Lee Doll, and Emmanuel Church funeral.'
        }
      ],
      sources: [
        { label: 'The Baltimore Sun Obituary (Nov. 30, 1968, p. 36 via Newspapers.com)', url: 'https://www.newspapers.com/image/377351138/' },
        { label: 'Omaha World-Herald (Apr. 20, 1924) & Daily Progress (Apr. 21, 1924) Wedding Notices', url: 'https://www.newspapers.com/image/862754310/' },
        { label: 'The Baltimore Sun Consecration Feature & Portrait (Oct. 17, 1941, p. 32)', url: 'https://www.newspapers.com/' },
        { label: '1917 WWI Draft Card & 1910/1930/1940/1950 Federal Censuses', url: 'https://www.ancestry.com/' },
        { label: 'David Hein, Noble Powell and the Episcopal Establishment in the Twentieth Century (Univ. of Illinois Press, 2001)', url: 'https://www.worldcat.org/' },
        { label: 'Episcopal Diocese of Maryland — Historical Bishops Archive', url: 'https://episcopalmaryland.org/' }
      ]
    },

    {
      id: 'mary-wilkins-rustin',
      name: 'Mary Wilkins (Rustin) Powell',
      maidenName: 'Rustin',
      dates: 'Mar. 6, 1901 – May 28, 1974',
      birthYear: 1901,
      deathYear: 1974,
      birthPlace: 'Omaha, Nebraska',
      deathPlace: 'Baltimore County, Maryland',
      branch: 'rustin',
      generation: 3,
      status: 'verified',
      tagline: 'Mary Rustin, wife of Noble Cilley Powell',
      summary:
        'In the 1910 Omaha census Mary appears with her widowed mother Grace. The 1941 Baltimore Sun photograph identifies Mrs. Powell with Noble, Philip and Thomas. Philip’s 1954 marriage certificate names his parents as Noble C. Powell and Mary Rustin.',
      tidbits: [
        {
          title: 'April 21, 1924 Charlottesville Wedding to "Parson Powell"',
          text: 'A graduate of Miss Porter’s School in Farmington, Connecticut, she met Rev. Noble Cilley Powell as a Sunday School teacher at St. Paul’s Memorial Church, Charlottesville, marrying him on Easter Monday, April 21, 1924 (documented in both The Daily Progress and Omaha World-Herald), before serving beside him in Washington and Baltimore.',
          confidence: 'verified'
        },
        {
          title: 'Proposed New England ancestry',
          text: 'The proposed connection through How and Seeley to Cowles, Hooker and Willett depends on successive town and probate entries. The saved twentieth-century records do not establish that chain.',
          confidence: 'strong-lead'
        },
        {
          title: 'Namesake of Great-Grandson Rustin Bryant',
          text: 'Her maiden surname lives on in Baltimore as the given name of her great-grandson Rustin Bryant (son of Margaret Powell & Ric Bryant). Both she and Bishop Powell are buried at St. Thomas’ Episcopal Church Cemetery, Owings Mills.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/philip-noble-powell-2018-sun-obit.jpg',
          thumb: 'sources/thumbs/philip-noble-powell-2018-sun-obit.jpg',
          title: 'Philip Noble Powell — Oct. 3, 2018 Baltimore Sun Obituary (with Portrait)',
          year: 2018,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Oct. 3, 2018, p. A14 (by Frederick N. Rasmussen)',
          notes: 'The notice says Saturday. September 29, 2018 is the preceding Saturday based on the October 3 issue date.'
        },
        {
          file: 'sources/powell-morris-1954-va-marriage.jpg',
          thumb: 'sources/thumbs/powell-morris-1954-va-marriage.jpg',
          title: 'Philip Noble Powell & Margaret Glenn Morris — 1954 VA Marriage Certificate',
          year: 1954,
          type: 'marriage',
          citation: 'Virginia Certificate of Marriage (Richmond, VA, Aug. 28, 1954)',
          notes: 'Names Mary Rustin alongside Bishop Noble C. Powell as parents of groom Philip Noble Powell.'
        },
        {
          file: 'sources/grace-rustin-1910-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1910-census.jpg',
          title: 'Mary W. & Widowed Grace Rustin with Mary (9) — 1910 Census (Omaha, NE)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'Jennette’s birthplace reads Connecticut. Compare the 1900 return.'
        },
        {
          file: 'sources/noble-powell-1930-census.jpg',
          thumb: 'sources/thumbs/noble-powell-1930-census.jpg',
          title: 'Noble C. & Mary R. Powell with Infant Philip — 1930 Census (Charlottesville)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Charlottesville, Virginia (Chancellor St.)',
          notes: 'The infant’s age supports a birth early in 1930. No exact birthday appears.'
        },
        {
          file: 'sources/noble-powell-1941-consecration-family.jpg',
          thumb: 'sources/thumbs/noble-powell-1941-consecration-family.jpg',
          title: 'Dean Powell’s scheduled consecration (Family Photo) — Oct. 17, 1941 Baltimore Sun',
          year: 1941,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Oct. 17, 1941, p. 32',
          notes: 'Portrait of Mary Rustin Powell beside husband Noble C. Powell and sons Philip and Thomas on his consecration day at Emmanuel Church.'
        },
        {
          file: 'sources/noble-powell-1950-census.jpg',
          thumb: 'sources/thumbs/noble-powell-1950-census.jpg',
          title: 'Bishop Noble C. & Mary R. Powell (3601 N. Charles St.) — 1950 Census (Baltimore)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Baltimore, Maryland (3601 N. Charles St.)',
          notes: 'Lists Mary at age 50 (one year older than her 1930 age of 29 / b. 1901) alongside Bishop Noble C. Powell (58) and son Thomas H. (17).'
        },
        {
          file: 'sources/noble-powell-1924-omaha-wedding.jpg',
          thumb: 'sources/thumbs/noble-powell-1924-omaha-wedding.jpg',
          title: 'Powell–Rustin Easter Monday Wedding Notice — Apr. 20, 1924 Omaha World-Herald',
          year: 1924,
          type: 'newspaper',
          citation: 'Sunday World-Herald (Omaha), April 20, 1924, p. 36 (Newspapers.com)',
          notes: 'Omaha hometown notice of Miss Mary Rustin (dau. of Mrs. Fred Rustin, granddaughter of Capt. & Mrs. C. B. Rustin) marrying Rev. Noble C. Powell on Easter Monday, Apr. 21, 1924.'
        },
        {
          file: 'sources/noble-powell-1924-dailyprogress-wedding.jpg',
          thumb: 'sources/thumbs/noble-powell-1924-dailyprogress-wedding.jpg',
          title: 'Powell–Rustin Wedding Report — Apr. 21, 1924 Charlottesville Daily Progress',
          year: 1924,
          type: 'newspaper',
          citation: 'The Daily Progress (Charlottesville, VA), Monday, April 21, 1924, p. 3 (Newspapers.com)',
          notes: 'Wedding-day report describing her white chiffon velvet gown, sister Jennette Rustin as only attendant, and St. Paul’s Memorial Chapel ceremony.'
        },
        {
          file: 'sources/mary-rustin-powell-1974-sun-obit.jpg',
          thumb: 'sources/thumbs/mary-rustin-powell-1974-sun-obit.jpg',
          title: '"Mrs. Powell Dies at 73; Was Widow of Bishop" (Portrait) — May 29, 1974 Baltimore Sun',
          year: 1974,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Wednesday, May 29, 1974, p. A15 / p. 15 (Newspapers.com)',
          notes: 'Portrait obituary confirming May 28, 1974 death at 48 Hamill Ct., Cross Keys, age 73, Miss Porter’s School education, NSCDA-MD & Mount Vernon Club leadership, sons Philip & Dr. Thomas H. Powell, and sister Jennette Rustin.'
        }
      ],
      sources: [
        { label: 'The Baltimore Sun Obituary (May 29, 1974, p. 15 via Newspapers.com)', url: 'https://www.newspapers.com/image/377008458/' },
        { label: 'Omaha World-Herald (Apr. 20, 1924) & Daily Progress (Apr. 21, 1924) Wedding Reports', url: 'https://www.newspapers.com/image/862754310/' },
        { label: '1910 Omaha, 1930 Charlottesville, 1940 DC & 1950 Baltimore Censuses', url: 'https://www.ancestry.com/' },
        { label: 'David Hein, Noble Powell and the Episcopal Establishment (2001)', url: 'https://www.worldcat.org/' }
      ]
    },

    {
      id: 'jennette-how-rustin',
      name: 'Jennette How Rustin',
      dates: 'Aug. 9, 1899 – Feb. 7, 1985',
      birthYear: 1899,
      deathYear: 1985,
      birthPlace: 'New Canaan, Connecticut',
      deathPlace: 'Lutherville, Maryland',
      branch: 'rustin',
      generation: 3,
      status: 'verified',
      tagline: 'UPenn & UVA scholar, Albemarle Garden Club president & Garden Club of Virginia daffodil leader',
      summary: 'Born in 1899 in New Canaan, Connecticut to Dr. Frederick Rustin and Grace Frances How; enumerated in Omaha in 1900 and 1910. Educated in Paris, Miss Wheeler’s School (Providence, RI), Vassar College, the University of Pennsylvania, and the University of Virginia (M.S.). Moved to Charlottesville in 1920 with her mother and sister Mary, serving as parish secretary of St. Paul’s Memorial Church, president of the Albemarle Garden Club, and Daffodil Test Committee chair for the Garden Club of Virginia. Died February 7, 1985 in Lutherville, Maryland (correcting earlier secondary "Nov. 1985" notes).',
      tidbits: [
        {
          title: 'Born in New Canaan, CT & Educated in Paris, Vassar, UPenn & UVA',
          text: 'Her Feb. 10, 1985 Daily Progress obituary specifies New Canaan, Connecticut (corroborating 1900 & 1910 Omaha censuses listing Connecticut) and traces her education in Paris, Miss Wheeler’s School (Providence, RI), Vassar College, University of Pennsylvania, and an M.S. from the University of Virginia.',
          confidence: 'verified'
        },
        {
          title: 'Charlottesville Civic & Horticultural Leader (1920–1983) & Feb. 7, 1985 Passing',
          text: 'Moved to Charlottesville in 1920 with her mother Grace and sister Mary; served as parish secretary of St. Paul’s Memorial Church, president of the Albemarle Garden Club, and chair of the Garden Club of Virginia’s Daffodil Test Committee (honored by the annual Jennette H. Rustin Trophy). Spent her final two years in Lutherville, MD near nephews Philip & Dr. Thomas H. Powell, dying Feb. 7, 1985.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/frederick-rustin-1900-census.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1900-census.jpg',
          title: 'Rustin household continuation — 1900 Omaha census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'Page begins mid-household. Frederick and Henry’s listed occupations conflict with other records.'
        },
        {
          file: 'sources/grace-rustin-1910-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1910-census.jpg',
          title: 'Mary W. & Widowed Grace Rustin with Children — 1910 Census (Omaha, NE)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'Jennette’s birthplace reads Connecticut. Compare the 1900 return.'
        },
        {
          file: 'sources/jennette-how-rustin-1985-dailyprogress-obit.jpg',
          thumb: 'sources/thumbs/jennette-how-rustin-1985-dailyprogress-obit.jpg',
          title: 'Jennette How Rustin — Feb. 10, 1985 Charlottesville Daily Progress Obituary',
          year: 1985,
          type: 'newspaper',
          citation: 'The Daily Progress (Charlottesville, VA), Sunday, February 10, 1985, p. C2 / p. 26 (Newspapers.com)',
          notes: 'Corrects death date to Feb. 7, 1985 in Lutherville, MD, specifies New Canaan, CT birthplace, details Paris/Vassar/UPenn/UVA education and Garden Club of Virginia leadership, and names nephews Philip & Dr. Thomas H. Powell and cousins Dr. Rustin McIntosh & Mrs. William D. Siceloff.'
        }
      ],
      sources: [
        { label: 'The Daily Progress Obituary (Feb. 10, 1985, p. 26 via Newspapers.com)', url: 'https://www.newspapers.com/image/965535776/' },
        { label: '1900 & 1910 U.S. Federal Censuses (Omaha, NE)', url: 'https://www.ancestry.com/' },
        { label: 'Garden Club of Virginia — Daffodil Show Trophies & Awards', url: 'https://www.gcvirginia.org/' },
        { label: 'University of Virginia Graduate Theses (M.S. Economics, 1930)', url: 'https://search.lib.virginia.edu/' }
      ],
      chartNotes: 'Feb. 7, 1985 death in Lutherville, MD and 1899 New Canaan, CT birth are verified by The Daily Progress; check New Canaan birth registers for exact August 9 day.',
    },

    {
      id: 'owen-morris-sr',
      name: 'Owen Morris (Sr.)',
      dates: 'May 19, 1904 – Jan. 27, 1960',
      birthYear: 1904,
      deathYear: 1960,
      birthPlace: 'Nashville, Tennessee',
      deathPlace: 'Richmond, Virginia',
      branch: 'morris',
      generation: 3,
      status: 'strong-lead',
      tagline: 'Richmond civil engineer and Owens-Corning Fiberglas employee',
      summary: 'Owen Morris married Priscilla Moore Spalding in Richmond on June 7, 1930. His 1942 registration gives May 19, 1904 in Nashville and names Owens-Corning Fiberglas in Atlanta. He died January 27, 1960 at Richmond Memorial Hospital. His certificate lists civil engineering and concrete structures.',
      tidbits: [
        {
          title: 'Nashville Boyhood at 605 Demonbreun St. (1910 & 1920 Censuses)',
          text: 'Enumerated at age 5 in 1910 and age 15 (Owen T. Morris) on Sheet 9B in 1920 alongside older brother Glenn S. Morris and widowed father Thomas O. Morris Jr. in grandparents Thomas O. Morris Sr. & Mary Ann’s household at 605 Demonbreun St., Nashville.',
          confidence: 'verified'
        },
        {
          title: 'Roofing, Contracting, Owens-Corning Fiberglas & Civil Engineering Career',
          text: 'Saved primary records trace his career arc: wholesale roofing district manager living at Richmond’s University Club (1930) → contracting president (1940, C-4 education) → Owens-Corning Fiberglas Corp. employee in Atlanta (1942 WWII draft card; no job title printed) → Civil Engineer in Concrete Structures on his Jan. 27, 1960 Virginia death certificate. (Press obituary also cites Vanderbilt University and the Commonwealth Club, pending rolls.)',
          confidence: 'verified'
        },
        {
          title: 'June 7, 1930 Richmond Marriage & Hollywood Cemetery Burial (1960)',
          text: 'Married Priscilla Moore Spalding on June 7, 1930 in Richmond (officiated by Rev. Churchill Gibson; groom’s mother recorded as Annie Glenn here vs. Addie Glenn on his 1960 death cert). Passed away Jan. 27, 1960 at Richmond Memorial Hospital (age 55, 2118 Stuart Ave.) and was buried Jan. 29 at Richmond’s Hollywood Cemetery.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-owen-morris-1910-nashville-census.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1910-nashville-census.jpg',
          title: 'T. O. Morris Sr. & Jr. with Owen (5) (605 Demonbreun) — 1910 Census (Nashville)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Nashville, Davidson County, Tennessee (605 Demonbreun St.)',
          notes: 'The designation widowed does not identify the deceased wife.'
        },
        {
          file: 'sources/thomas-owen-morris-1920-nashville-census-p2.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1920-nashville-census-p2.jpg',
          title: 'Glenn S. & Owen T. Morris (15) (Sheet 9B) — 1920 U.S. Census (Nashville, TN)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Nashville, Davidson County, Tennessee (Sheet 9B)',
          notes: 'The grandsons appear on sheet 9B.'
        },
        {
          file: 'sources/owen-morris-1930-census.jpg',
          thumb: 'sources/thumbs/owen-morris-1930-census.jpg',
          title: 'Owen Morris (University Club) — 1930 U.S. Census (Richmond, VA)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Richmond, Virginia (University Club)',
          notes: 'The entry includes a middle initial. The 1942 registration gives no middle name.'
        },
        {
          file: 'sources/morris-spalding-1930-va-marriage.jpg',
          thumb: 'sources/thumbs/morris-spalding-1930-va-marriage.jpg',
          title: 'Owen Morris & Priscilla Moore Spalding — 1930 Richmond, VA Marriage Register',
          year: 1930,
          type: 'marriage',
          citation: 'Virginia Marriage Register (Richmond, VA, June 7, 1930)',
          notes: 'The handwritten return names both sets of parents. The groom’s mother is Annie here and Addie on his death record (resolved as Addie Martin Glenn by her 1910 Tennessean obituary).'
        },
        {
          file: 'sources/owen-morris-1930-timesdispatch-wedding.jpg',
          thumb: 'sources/thumbs/owen-morris-1930-timesdispatch-wedding.jpg',
          title: 'Morris–Spalding Wedding Report — June 8, 1930 Richmond Times-Dispatch',
          year: 1930,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Sunday, June 8, 1930, p. 45 (Society, Newspapers.com)',
          notes: 'Reports June 7, 1930 St. James’s wedding officiated by Rev. Churchill Gibson, brother Glenn Morris as best man, sister Mary H. Spalding as maid of honor, reception at 1108 Grove Ave., and father T. O. Morris Jr. among guests.'
        },
        {
          file: 'sources/owen-morris-1940-census.jpg',
          thumb: 'sources/thumbs/owen-morris-1940-census.jpg',
          title: 'Owen & Priscilla Morris with Margaret (8) — 1940 U.S. Census (Richmond, VA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Richmond, Virginia (street uncertain)',
          notes: 'Four household members aged 36, 34, eight and four. Street name uncertain.'
        },
        {
          file: 'sources/owen-morris-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/owen-morris-1942-wwii-draft.jpg',
          title: 'Owen Morris — 1942 WWII Draft Card (Owens-Corning Fiberglas, Atlanta)',
          year: 1942,
          type: 'military',
          citation: 'U.S. World War II Draft Registration Cards (1942, Atlanta, GA)',
          notes: 'The registration names the employer and location, without a job title.'
        },
        {
          file: 'sources/powell-morris-1954-va-marriage.jpg',
          thumb: 'sources/thumbs/powell-morris-1954-va-marriage.jpg',
          title: 'Philip Noble Powell & Margaret Glenn Morris — 1954 VA Marriage Certificate',
          year: 1954,
          type: 'marriage',
          citation: 'Virginia Certificate of Marriage (Richmond, VA, Aug. 28, 1954)',
          notes: 'Names Owen Morris and Priscilla Spalding as parents of bride Margaret Glenn Morris.'
        },
        {
          file: 'sources/owen-morris-1960-va-death-cert.jpg',
          thumb: 'sources/thumbs/owen-morris-1960-va-death-cert.jpg',
          title: 'Owen Morris — 1960 VA Certificate of Death (Richmond, VA)',
          year: 1960,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death (Richmond, VA, Jan. 27, 1960)',
          notes: 'The return gives Tennessee and May 19, 1904. Owen died January 27, 1960, age 55, at Richmond Memorial Hospital.'
        },
        {
          file: 'sources/owen-morris-sr-1960-timesdispatch-obit.jpg',
          thumb: 'sources/thumbs/owen-morris-sr-1960-timesdispatch-obit.jpg',
          title: '"Owen Morris, 55, Engineer, Dies" — Jan. 28, 1960 Richmond Times-Dispatch',
          year: 1960,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Thursday, January 28, 1960, p. 8 (Newspapers.com)',
          notes: 'Obituary confirming 2118 Stuart Ave., Vanderbilt University graduation, St. James’s Episcopal Church, Commonwealth Club, Sigma Chi, Hollywood Cemetery service, and surviving family.'
        }
      ],
      chartNotes: 'The 1960 Times-Dispatch obituary corroborates his Vanderbilt graduation, Commonwealth Club, and Sigma Chi ties; mother’s given name is resolved as Addie Martin Glenn by her 1910 Nashville obituary.',
      sources: [
        { label: 'Richmond Times-Dispatch Obituary (Jan. 28, 1960, p. 8 via Newspapers.com)', url: 'https://www.newspapers.com/image/828749469/' },
        { label: 'Richmond Times-Dispatch Wedding Report (June 8, 1930, p. 45 via Newspapers.com)', url: 'https://www.newspapers.com/image/827822510/' },
        { label: '1930 & 1940 Richmond Censuses, 1930 VA Marriage, 1942 WWII Draft & 1960 VA Death Cert', url: 'https://www.ancestry.com/' },
        { label: 'Owen Morris Jr. Obituary (Richmond Times-Dispatch, Nov. 27, 2011 via Newspapers.com)', url: 'https://www.newspapers.com/image/838148668/' },
        { label: 'Hollywood Cemetery, Richmond, VA Interment Records', url: 'https://www.hollywoodcemetery.org/' }
      ],
      nextLookups: ["Check the Vanderbilt commencement rolls and the Owens-Corning personnel directory for Owen Morris, born May 19, 1904."],
    },

    {
      id: 'priscilla-spalding-morris',
      name: 'Priscilla Moore (Spalding) Morris',
      maidenName: 'Spalding',
      dates: 'Oct. 16, 1906 – Dec. 14, 1978',
      birthYear: 1906,
      deathYear: 1978,
      birthPlace: 'Richmond, Virginia',
      deathPlace: 'Richmond, Virginia',
      branch: 'morris',
      generation: 3,
      status: 'verified',
      tagline: 'Priscilla Moore Spalding in Virginia birth entry 764',
      summary: 'Her birth entry records October 16, 1906 with parents B. D. and M. C. Spalding. The Richmond marriage entry names Margaret Cannon. The 1920 schedule places the family in Harford County. She died in Richmond on December 14, 1978.',
      tidbits: [
        {
          title: 'Priscilla Moore Spalding Confirmed in 1906 Birth Entry #764 & 1930 Marriage',
          text: 'Both her Oct. 16, 1906 Virginia birth entry (#764, parents B. D. and M. C. Spalding) and her June 7, 1930 Richmond marriage register (#695, naming parents Dr. B. D. Spalding & Margaret Cannon) record her full maiden name as Priscilla Moore Spalding.',
          confidence: 'verified'
        },
        {
          title: 'Richmond (1910) & Harford County, Maryland (1920) Childhood',
          text: 'Enumerated at age 3 in Richmond (1910) with physician father Basil D. Spalding and mother Margaret, then at age 13 in Harford County, Maryland (1920 ED 92, District 3, Precinct 2; incorporated-place field blank) — foreshadowing daughter Margie’s Maryland life.',
          confidence: 'verified'
        },
        {
          title: '2118 Stuart Ave., Richmond & Hollywood Cemetery Burial (Dec. 14, 1978)',
          text: 'Resided at 2118 Stuart Ave. in Richmond; her Dec. 14, 1978 Virginia death certificate (informant son Owen Morris Jr.) records age 72, Richmond birthplace, myocardial infarction/gastrointestinal bleeding in Part I (with ovarian cancer moved to Part II), clerical father spelling “Bosie Spalding,” and burial at Hollywood Cemetery.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/priscilla-spalding-1906-va-birth.jpg',
          thumb: 'sources/thumbs/priscilla-spalding-1906-va-birth.jpg',
          title: 'Priscilla Moore Spalding — Oct. 16, 1906 Virginia Birth Register (#764)',
          year: 1906,
          type: 'birth',
          citation: 'Virginia Register of Births, Richmond (#764, Oct. 16, 1906)',
          notes: 'The name reads Priscilla Moore Spalding. The parents appear by initials. The later death return supplies Richmond.'
        },
        {
          file: 'sources/basil-spalding-1910-richmond-census.jpg',
          thumb: 'sources/thumbs/basil-spalding-1910-richmond-census.jpg',
          title: 'Basil D. & Margaret C. Spalding with Priscilla (3) — 1910 Census (Richmond, VA)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Richmond, Virginia',
          notes: 'The entry describes Basil’s medical practice and household.'
        },
        {
          file: 'sources/basil-spalding-1920-bel-air-census.jpg',
          thumb: 'sources/thumbs/basil-spalding-1920-bel-air-census.jpg',
          title: 'Spalding household — 1920 Harford County census',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Harford County, Maryland, ED 92, sheet 1B, lines 63–68',
          notes: 'The district is listed. The incorporated-place field is blank.'
        },
        {
          file: 'sources/morris-spalding-1930-va-marriage.jpg',
          thumb: 'sources/thumbs/morris-spalding-1930-va-marriage.jpg',
          title: 'Owen Morris & Priscilla Moore Spalding — 1930 Richmond, VA Marriage Register',
          year: 1930,
          type: 'marriage',
          citation: 'Virginia Marriage Register (Richmond, VA, June 7, 1930)',
          notes: 'The handwritten return names both sets of parents. The groom’s mother is Annie here and Addie on his death record.'
        },
        {
          file: 'sources/owen-morris-1930-timesdispatch-wedding.jpg',
          thumb: 'sources/thumbs/owen-morris-1930-timesdispatch-wedding.jpg',
          title: 'Morris–Spalding Wedding Report — June 8, 1930 Richmond Times-Dispatch',
          year: 1930,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Sunday, June 8, 1930, p. 45 (Society, Newspapers.com)',
          notes: 'Describes Priscilla Moore Spalding’s June 7, 1930 wedding at St. James’s Episcopal Church, given in marriage by father Dr. Basil D. Spalding, sister Mary H. Spalding as maid of honor, brother Henry Spalding as groomsman, and reception at 1108 Grove Ave.'
        },
        {
          file: 'sources/owen-morris-1940-census.jpg',
          thumb: 'sources/thumbs/owen-morris-1940-census.jpg',
          title: 'Owen & Priscilla Morris with Margaret (8) — 1940 U.S. Census (Richmond, VA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Richmond, Virginia (street uncertain)',
          notes: 'Four household members aged 36, 34, eight and four. Street name uncertain.'
        },
        {
          file: 'sources/powell-morris-1954-va-marriage.jpg',
          thumb: 'sources/thumbs/powell-morris-1954-va-marriage.jpg',
          title: 'Philip Noble Powell & Margaret Glenn Morris — 1954 VA Marriage Certificate',
          year: 1954,
          type: 'marriage',
          citation: 'Virginia Certificate of Marriage (Richmond, VA, Aug. 28, 1954)',
          notes: 'Lists Priscilla Spalding alongside Owen Morris as mother of bride Margaret Glenn Morris.'
        },
        {
          file: 'sources/owen-morris-1960-va-death-cert.jpg',
          thumb: 'sources/thumbs/owen-morris-1960-va-death-cert.jpg',
          title: 'Owen Morris — 1960 VA Certificate of Death (Richmond, VA)',
          year: 1960,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death (Richmond, VA, Jan. 27, 1960)',
          notes: 'Records Priscilla Spalding Morris as surviving spouse at Owen Morris Sr.’s passing in January 1960.'
        },
        {
          file: 'sources/priscilla-spalding-morris-1978-va-death-cert.jpg',
          thumb: 'sources/thumbs/priscilla-spalding-morris-1978-va-death-cert.jpg',
          title: 'Priscilla Spalding Morris — Dec. 14, 1978 Virginia Certificate of Death',
          year: 1978,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death (Richmond, VA, Dec. 14, 1978)',
          notes: 'Confirms exact death date Dec. 14, 1978 in Richmond (age 72, 2118 Stuart Ave.), parents Bosie [clerical typo for Basil] Spalding & Margaret Cannon, Part II ovarian cancer, and burial at Hollywood Cemetery.'
        },
        {
          file: 'sources/priscilla-morris-1978-timesdispatch-obit.jpg',
          thumb: 'sources/thumbs/priscilla-morris-1978-timesdispatch-obit.jpg',
          title: 'Priscilla Spalding Morris — Dec. 15, 1978 Richmond Times-Dispatch Obituary',
          year: 1978,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Dec. 15, 1978, p. 18 (Area Obituaries)',
          notes: 'Lists “Mrs. Priscilla Spalding Morris, of 2118 Stuart Ave., widow of Owen Morris.”'
        }
      ],
      chartNotes: 'The birth card supplies no town. The death record gives Richmond. Ovarian cancer appears in Part II after the entry in Part I was struck through.',
      sources: [
        { label: 'Richmond Times-Dispatch Wedding Report (June 8, 1930, p. 45 via Newspapers.com)', url: 'https://www.newspapers.com/image/827822510/' },
        { label: '1906 VA Birth Reg #764, 1910 Richmond & 1920 Harford County MD Censuses, 1930 Marriage & 1978 VA Death Cert', url: 'https://www.ancestry.com/' },
        { label: 'Hollywood Cemetery, Richmond, VA Interment Records', url: 'https://www.hollywoodcemetery.org/' }
      ]
    },

    // -----------------------------------------------------------------------
    // GENERATION 4 — POWELL/WHITMAN, RUSTIN/HOW, MORRIS/GLENN & SPALDING/CANNON (9 people)
    // -----------------------------------------------------------------------
    {
      id: 'basil-d-spalding',
      name: 'Dr. Basil Dennis Spalding, M.D.',
      dates: 'c. 1864 – Feb. 17, 1934',
      birthYear: 1864,
      deathYear: 1934,
      birthPlace: 'Maryland',
      deathPlace: 'Richmond, Virginia',
      branch: 'morris',
      generation: 4,
      status: 'verified',
      tagline: 'Richmond & Harford County physician (1108 Grove Ave., Richmond)',
      summary:
        'Born in Maryland c. 1864; enumerated as a general-practice physician in Richmond (1910, age 46) and as a doctor in Harford County, Maryland (1920, age 53) with wife Margaret Cannon and children. Returned to Richmond (1108 Grove Ave.), where he hosted daughter Priscilla’s June 1930 wedding reception. Died at 11:30 p.m. on Saturday, February 17, 1934 at 1108 Grove Avenue in his 71st year (age 70), leaving his widow, two sons, two daughters, two grandchildren, and a sister.',
      tidbits: [
        {
          title: 'Physician in Richmond (1910) & Harford County, Maryland (1920)',
          text: 'Documented as a general-practice physician in Richmond (1910, age 46) and as “B. D. Spalding, doctor” (age 53) in Harford County, Maryland (1920 ED 92, District 3, Precinct 2; incorporated-place field blank) with wife Margaret C. and four children including Priscilla.',
          confidence: 'verified'
        },
        {
          title: 'Full Name & Feb. 17, 1934 Death Verified (Richmond Times-Dispatch)',
          text: 'Both the Feb. 18 ("Too Late to Classify") and Feb. 19, 1934 Richmond Times-Dispatch notices supply his full name—Dr. Basil Dennis Spalding—and confirm his death at 11:30 p.m. on Feb. 17, 1934 at his 1108 Grove Avenue home in Richmond at age 70 (71st year).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/morris-spalding-1930-va-marriage.jpg',
          thumb: 'sources/thumbs/morris-spalding-1930-va-marriage.jpg',
          title: 'Owen Morris & Priscilla Moore Spalding — 1930 Richmond, VA Marriage Register',
          year: 1930,
          type: 'marriage',
          citation: 'Virginia Marriage Register (Richmond, VA, June 7, 1930)',
          notes: 'The handwritten return names both sets of parents. The groom’s mother is Annie here and Addie on his death record.'
        },
        {
          file: 'sources/priscilla-spalding-1906-va-birth.jpg',
          thumb: 'sources/thumbs/priscilla-spalding-1906-va-birth.jpg',
          title: 'Priscilla Moore Spalding — Oct. 16, 1906 Virginia Birth Register (#764)',
          year: 1906,
          type: 'birth',
          citation: 'Virginia Register of Births, Richmond (#764, Oct. 16, 1906)',
          notes: 'The name reads Priscilla Moore Spalding. The parents appear by initials. The later death return supplies Richmond.'
        },
        {
          file: 'sources/basil-spalding-1910-richmond-census.jpg',
          thumb: 'sources/thumbs/basil-spalding-1910-richmond-census.jpg',
          title: 'Basil D. & Margaret C. Spalding with Priscilla (3) — 1910 Census (Richmond, VA)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Richmond, Virginia',
          notes: 'The entry describes Basil’s medical practice and household.'
        },
        {
          file: 'sources/basil-spalding-1920-bel-air-census.jpg',
          thumb: 'sources/thumbs/basil-spalding-1920-bel-air-census.jpg',
          title: 'Spalding household — 1920 Harford County census',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Harford County, Maryland, ED 92, sheet 1B, lines 63–68',
          notes: 'The district is listed. The incorporated-place field is blank.'
        },
        {
          file: 'sources/basil-spalding-1934-timesdispatch-brief.jpg',
          thumb: 'sources/thumbs/basil-spalding-1934-timesdispatch-brief.jpg',
          title: 'Dr. Basil Dennis Spalding Death Notice — Feb. 18, 1934 Richmond Times-Dispatch',
          year: 1934,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Sunday, February 18, 1934, p. 2 ("Too Late to Classify", Newspapers.com)',
          notes: 'Confirms death Feb. 17, 1934 at 11:30 p.m., 1108 Grove Ave., Richmond, revealing full name Dr. Basil Dennis Spalding in his 71st year.'
        },
        {
          file: 'sources/basil-spalding-1934-timesdispatch-obit.jpg',
          thumb: 'sources/thumbs/basil-spalding-1934-timesdispatch-obit.jpg',
          title: '"Dr. Basil D. Spalding To Be Buried Today" — Feb. 19, 1934 Richmond Times-Dispatch',
          year: 1934,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Monday, February 19, 1934, p. 10 (Newspapers.com)',
          notes: 'Funeral report confirming Dr. Basil Dennis Spalding, age 70, 1108 Grove Ave., survived by widow, two sons, two daughters, two grandchildren, and a sister.'
        },
        {
          file: 'sources/priscilla-spalding-morris-1978-va-death-cert.jpg',
          thumb: 'sources/thumbs/priscilla-spalding-morris-1978-va-death-cert.jpg',
          title: 'Priscilla Spalding Morris — Dec. 14, 1978 Virginia Certificate of Death',
          year: 1978,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death (Richmond, VA, Dec. 14, 1978)',
          notes: 'The return names Margaret Cannon. Compare the father’s name with the initials on the birth card.'
        }
      ],
      sources: [
        { label: 'Richmond Times-Dispatch — Dr. Basil Dennis Spalding Death & Funeral Notices (Feb. 18–19, 1934 via Newspapers.com)', url: 'https://www.newspapers.com/image/827795127/' },
        { label: '1906 VA Birth Reg #764, 1910 Richmond & 1920 Harford County MD Censuses & 1978 VA Death Cert', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'margaret-cannon-spalding',
      name: 'Margaret (Cannon) Spalding',
      maidenName: 'Cannon',
      dates: 'c. 1878 – Oct. 9, 1943',
      birthYear: 1878,
      deathYear: 1943,
      birthPlace: 'Virginia',
      deathPlace: 'Richmond, Virginia',
      branch: 'morris',
      generation: 4,
      status: 'verified',
      tagline: 'Richmond Woman’s Club & St. James’s communicant; widow of Dr. Basil D. Spalding',
      summary:
        'Born in Virginia c. 1878 (Cannon family of Richmond); enumerated with physician husband Dr. Basil Dennis Spalding in Richmond (1910, age 32) and Harford County, Maryland (1920, age 42). Communicant of St. James’s Episcopal Church and member of the Woman’s Club of Richmond. Died at 11:02 a.m. on Saturday, October 9, 1943 at age 65 at her home in the Berkeley Apartments, Richmond, and was buried at Hollywood Cemetery.',
      tidbits: [
        {
          title: 'Oct. 9, 1943 Obituary Names Four Children & Three Cannon Siblings',
          text: 'The Oct. 10, 1943 Richmond Times-Dispatch (news obituary and paid death notice) resolves her death date (Oct. 9, 1943, 11:02 a.m., age 65, Berkeley Apartments; interment Hollywood Cemetery) and names her children (Basil D. Spalding Jr., Dr. Henry C. Spalding, Mrs. Harold Osterman of Richmond, Mrs. Owen Morris of Atlanta), brothers Thomas B. & Arthur M. Cannon of Richmond, sister Mrs. Milnor Price of Virginia Beach, and nine grandchildren.',
          confidence: 'verified'
        },
        {
          title: 'Richmond (1910) & Harford County, Maryland (1920) Households',
          text: 'Enumerated with physician husband Basil D. Spalding at age 32 in Richmond (1910) and age 42 in Harford County, Maryland (1920 ED 92) raising children Henry C., Priscilla M., Mary, and Basil D.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/morris-spalding-1930-va-marriage.jpg',
          thumb: 'sources/thumbs/morris-spalding-1930-va-marriage.jpg',
          title: 'Owen Morris & Priscilla Moore Spalding — 1930 Richmond, VA Marriage Register',
          year: 1930,
          type: 'marriage',
          citation: 'Virginia Marriage Register (Richmond, VA, June 7, 1930)',
          notes: 'The handwritten return names both sets of parents. The groom’s mother is Annie here and Addie on his death record.'
        },
        {
          file: 'sources/priscilla-spalding-1906-va-birth.jpg',
          thumb: 'sources/thumbs/priscilla-spalding-1906-va-birth.jpg',
          title: 'Priscilla Moore Spalding — Oct. 16, 1906 Virginia Birth Register (#764)',
          year: 1906,
          type: 'birth',
          citation: 'Virginia Register of Births, Richmond (#764, Oct. 16, 1906)',
          notes: 'The name reads Priscilla Moore Spalding. The parents appear by initials. The later death return supplies Richmond.'
        },
        {
          file: 'sources/basil-spalding-1910-richmond-census.jpg',
          thumb: 'sources/thumbs/basil-spalding-1910-richmond-census.jpg',
          title: 'Basil D. & Margaret C. Spalding with Priscilla (3) — 1910 Census (Richmond, VA)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Richmond, Virginia',
          notes: 'The entry describes Basil’s medical practice and household.'
        },
        {
          file: 'sources/basil-spalding-1920-bel-air-census.jpg',
          thumb: 'sources/thumbs/basil-spalding-1920-bel-air-census.jpg',
          title: 'Spalding household — 1920 Harford County census',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Harford County, Maryland, ED 92, sheet 1B, lines 63–68',
          notes: 'The district is listed. The incorporated-place field is blank.'
        },
        {
          file: 'sources/margaret-cannon-spalding-1943-timesdispatch-obit.jpg',
          thumb: 'sources/thumbs/margaret-cannon-spalding-1943-timesdispatch-obit.jpg',
          title: 'Margaret Cannon Spalding — Oct. 10, 1943 Richmond Times-Dispatch Obituary & Notice',
          year: 1943,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Sunday, October 10, 1943, p. 28 / p. 12-B (Newspapers.com)',
          notes: 'News obituary and paid death notice confirming Oct. 9, 1943 death at age 65, Hollywood Cemetery burial, four children, and three Cannon siblings.'
        },
        {
          file: 'sources/priscilla-spalding-morris-1978-va-death-cert.jpg',
          thumb: 'sources/thumbs/priscilla-spalding-morris-1978-va-death-cert.jpg',
          title: 'Priscilla Spalding Morris — Dec. 14, 1978 Virginia Certificate of Death',
          year: 1978,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death (Richmond, VA, Dec. 14, 1978)',
          notes: 'Corroborates Margaret Cannon as mother of Priscilla Spalding Morris.'
        }
      ],
      sources: [
        { label: 'Richmond Times-Dispatch Obituary & Death Notice (Oct. 10, 1943, p. 28 via Newspapers.com)', url: 'https://www.newspapers.com/image/828037125/' },
        { label: '1906 VA Birth Reg #764, 1910 Richmond & 1920 Harford County MD Censuses & 1978 VA Death Cert', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'thomas-owen-morris-jr',
      name: 'Thomas Owen Morris Jr.',
      dates: 'c. 1871–72 – Oct. 10, 1930',
      birthYear: 1871,
      deathYear: 1930,
      birthPlace: 'Nashville, Tennessee',
      deathPlace: 'Nashville, Tennessee',
      branch: 'morris',
      generation: 4,
      status: 'verified',
      tagline: 'Prominent Nashville broker, produce merchant & son of former Nashville Mayor T. O. Morris',
      summary:
        'Born and reared in Nashville, son of former Nashville Mayor Thomas Owen Morris Sr. and Mary Snow Morris. Married Addie Martin Glenn (c. 1900; widowed Jan. 9, 1910), raising sons Glenn S. and Owen Morris at 605 Demonbreun Street while working as a Nashville merchandise broker (1910) and produce merchant (1920). Died suddenly Friday night, October 10, 1930 at age 59 after a few hours’ illness; buried at Mount Olivet Cemetery, Nashville.',
      tidbits: [
        {
          title: 'Oct. 13, 1930 Front-Page Obituary Reveals Former Mayor Father & Mother’s Maiden Name',
          text: 'The Nashville Banner’s Oct. 13, 1930 front-page obituary ("Services Held for Thomas O. Morris") resolves his death date (Friday night, Oct. 10, 1930, age 59; burial Mt. Olivet Cemetery; services at 605 Demonbreun St. by Dr. James I. Vance) and identifies him as son of the late former Nashville Mayor T. O. Morris and surviving mother Mrs. Mary Snow Morris, leaving sons Owen and Glenn, brothers E. L. and Dr. Henry Morris, and sister Miss Katherine Morris.',
          confidence: 'verified'
        },
        {
          title: 'Nashville Merchandise Broker (1910) & Produce Merchant (1920) at 605 Demonbreun',
          text: 'Both the 1910 (merchandise broker) and 1920 (produce merchant, age 48) Nashville censuses place widowed Thomas Owen Morris Jr. in his parents’ household at 605 Demonbreun Street alongside sons Glenn S. (8 / 17) and Owen T. Morris (5 / 15).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-owen-morris-1910-nashville-census.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1910-nashville-census.jpg',
          title: 'T. O. Morris Sr. & Jr. with Owen (5) (605 Demonbreun) — 1910 Census (Nashville)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Nashville, Davidson County, Tennessee (605 Demonbreun St.)',
          notes: 'Enumerated as widowed shortly after wife Addie Martin Glenn Morris’s Jan. 9, 1910 death.'
        },
        {
          file: 'sources/thomas-owen-morris-1920-nashville-census-p1.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1920-nashville-census-p1.jpg',
          title: 'Thomas O. Morris Sr. & Jr. (Sheet 9A) — 1920 U.S. Census (Nashville, TN)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Nashville, Davidson County, Tennessee (Sheet 9A)',
          notes: 'The magistrate and the produce merchant are different generations.'
        },
        {
          file: 'sources/thomas-owen-morris-1920-nashville-census-p2.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1920-nashville-census-p2.jpg',
          title: 'Glenn S. & Owen T. Morris (15) (Sheet 9B) — 1920 U.S. Census (Nashville, TN)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Nashville, Davidson County, Tennessee (Sheet 9B)',
          notes: 'The grandsons appear on sheet 9B.'
        },
        {
          file: 'sources/morris-spalding-1930-va-marriage.jpg',
          thumb: 'sources/thumbs/morris-spalding-1930-va-marriage.jpg',
          title: 'Owen Morris & Priscilla Moore Spalding — 1930 Richmond, VA Marriage Register',
          year: 1930,
          type: 'marriage',
          citation: 'Virginia Marriage Register (Richmond, VA, June 7, 1930)',
          notes: 'The handwritten return names both sets of parents. The groom’s mother is Annie here and Addie on his death record.'
        },
        {
          file: 'sources/thomas-owen-morris-jr-1930-banner-obit.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-jr-1930-banner-obit.jpg',
          title: '"Services Held for Thomas O. Morris" — Oct. 13, 1930 Nashville Banner (Front Page)',
          year: 1930,
          type: 'newspaper',
          citation: 'Nashville Banner, Monday, October 13, 1930, p. 1 (Newspapers.com)',
          notes: 'Front-page obituary resolving Oct. 10, 1930 death (age 59, Mt. Olivet Cemetery), confirming father T. O. Morris Sr. as former Mayor of Nashville and naming surviving mother Mrs. Mary Snow Morris.'
        },
        {
          file: 'sources/owen-morris-1960-va-death-cert.jpg',
          thumb: 'sources/thumbs/owen-morris-1960-va-death-cert.jpg',
          title: 'Owen Morris — 1960 VA Certificate of Death (Richmond, VA)',
          year: 1960,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death (Richmond, VA, Jan. 27, 1960)',
          notes: 'The return names Thomas Owen Morris and Addie Glenn. No generational suffix appears.'
        }
      ],
      sources: [
        { label: 'Nashville Banner Front-Page Obituary (Oct. 13, 1930, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/604851837/' },
        { label: '1910 & 1920 Nashville Censuses (605 Demonbreun St.), 1930 VA Marriage & 1960 VA Death Cert', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'addie-glenn-morris',
      name: 'Addie Martin (Glenn) Morris',
      maidenName: 'Glenn',
      nicknames: ['Addie', 'Annie'],
      dates: 'd. Jan. 9, 1910',
      deathYear: 1910,
      birthPlace: 'Tennessee',
      deathPlace: 'Nashville, Tennessee',
      branch: 'morris',
      generation: 4,
      status: 'verified',
      tagline: 'Daughter of John L. Glenn & wife of Thomas O. Morris Jr.; died of pneumonia Jan. 9, 1910',
      summary: 'Born Addie Martin Glenn, daughter of the late Mr. and Mrs. John L. Glenn of Nashville (sister of Dr. W. F. Glenn, C. B. Glenn, and Mrs. Joseph Olwill). Married Thomas Owen Morris Jr. (son of ex-Mayor T. O. Morris) around 1900 and raised two young sons, Glenn and Owen. Died at 8:15 p.m. on Sunday, January 9, 1910 at her Linden Avenue home in Nashville after a two-week illness with pneumonia—just three months before her husband was enumerated as widowed in the April 1910 census.',
      tidbits: [
        {
          title: 'Resolved: Full Legal Name "Addie Martin Glenn" & Jan. 9, 1910 Death',
          text: 'The Tennessean’s Jan. 10, 1910 obituary and death notice resolve the clerical discrepancy between son Owen’s 1930 Richmond marriage ("Annie Glenn") and 1960 death certificate ("Addie Glenn"): her full name was Addie Martin Glenn Morris, who died Jan. 9, 1910 at 8:15 p.m. on Linden Avenue of pneumonia, leaving husband T. O. Morris Jr. and young sons Glenn (aged 8) and Owen.',
          confidence: 'verified'
        },
        {
          title: 'Nashville Glenn Family Ties Revealed',
          text: 'Her Jan. 10, 1910 obituary names her late parents Mr. and Mrs. John L. Glenn, two brothers (Dr. W. F. Glenn and C. B. Glenn), and sister Mrs. Joseph Olwill—explaining the "Glenn" middle name passed to both son Glenn S. Morris and granddaughter Margaret Glenn Morris.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/addie-glenn-morris-1910-tennessean-obit.jpg',
          thumb: 'sources/thumbs/addie-glenn-morris-1910-tennessean-obit.jpg',
          title: 'Mrs. Addie Martin Glenn Morris — Jan. 10, 1910 Nashville Tennessean Obituary & Notice',
          year: 1910,
          type: 'newspaper',
          citation: 'The Nashville Tennessean, Monday, January 10, 1910, p. 3 (Newspapers.com)',
          notes: 'Resolves "Addie" vs. "Annie" conflict and exact death date (Jan. 9, 1910, 8:15 p.m., Linden Ave., pneumonia), naming parents Mr. & Mrs. John L. Glenn, husband T. O. Morris Jr. (son of ex-Mayor T. O. Morris), and sons Glenn (8) & Owen.'
        },
        {
          file: 'sources/morris-spalding-1930-va-marriage.jpg',
          thumb: 'sources/thumbs/morris-spalding-1930-va-marriage.jpg',
          title: 'Owen Morris & Priscilla Moore Spalding — 1930 Richmond, VA Marriage Register',
          year: 1930,
          type: 'marriage',
          citation: 'Virginia Marriage Register (Richmond, VA, June 7, 1930)',
          notes: 'Clerically renders the groom’s deceased mother as "Annie Glenn" (resolved as Addie Martin Glenn by her 1910 Tennessean obituary).'
        },
        {
          file: 'sources/owen-morris-1960-va-death-cert.jpg',
          thumb: 'sources/thumbs/owen-morris-1960-va-death-cert.jpg',
          title: 'Owen Morris — 1960 VA Certificate of Death (Richmond, VA)',
          year: 1960,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death (Richmond, VA, Jan. 27, 1960)',
          notes: 'The mother’s name reads Addie Glenn, matching her Jan. 10, 1910 Tennessean obituary.'
        }
      ],
      sources: [
        { label: 'The Nashville Tennessean Obituary & Death Notice (Jan. 10, 1910, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/604192669/' },
        { label: '1910 Nashville Census (Husband Widowed), 1930 VA Marriage & 1960 VA Death Cert', url: 'https://www.ancestry.com/' }
      ],
      chartNotes: 'Previously flagged as a given-name conflict ("Annie" in 1930 vs. "Addie" in 1960); resolved by her Jan. 10, 1910 Tennessean obituary naming Mrs. Addie Martin Glenn Morris, daughter of Mr. & Mrs. John L. Glenn.',
    },

    {
      id: 'benjamin-shelley-powell',
      name: 'Benjamin Shelley "Shell" Powell',
      nicknames: ['Shell'],
      dates: 'Nov. 1, 1859 – Oct. 3, 1928',
      birthYear: 1859,
      deathYear: 1928,
      birthPlace: 'Lowndesboro, Alabama',
      deathPlace: 'Montgomery, Alabama',
      branch: 'powell',
      generation: 4,
      status: 'strong-lead',
      tagline: 'B. S. Powell married Mamie Whitman in Lowndes County; triangulated son of Seymour H. & Josephine Powell',
      summary: 'The December 18, 1890 Lowndes County marriage return names B. S. Powell and Mamie Whitman. Saved Lowndesboro census schedules triangulate his parents as Seymour H. Powell and Josephine Judson Rice across 1860 (B. S. 7/12 & W. S. 7), 1870 (Benjamen 11 & William S. 17), 1880 (Shelley 20 with brothers Frank & Marion), and 1910 (where William S., 57, lives as Mamie’s brother-in-law).',
      tidbits: [
        {
          title: 'Parentage Triangulated Across 1860, 1870, 1880, 1890 & 1910 Scans',
          text: 'The 1860 Lowndes Co. continuation (J. J. Powell 27, W. S. 7, Kate E. 5, C. R. 3, B. S. 7/12) matches Seymour H. & Josephine J. Powell’s 1870 household 1-for-1 (William S. 17, Kate E. 15, Charlotte R. 13, Benjamen 11, Frank C. 6, Marion 1/12); 1880 repeats Shelley (20) alongside Frank & Marion; and Mamie’s 1910 household (enumerated by son Noble C. Powell) lists William S. (57, single) explicitly as Brother-in-law.',
          confidence: 'verified'
        },
        {
          title: 'December 18, 1890 Lowndesboro Marriage to Mamie Whitman',
          text: 'Lowndes County Marriage Book p. 393 records the Dec. 17, 1890 license and Dec. 18, 1890 marriage of B. S. Powell and Mamie Whitman at Lowndesboro, officiated by G. L. Anderson.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/seymour-powell-1860-census.jpg',
          thumb: 'sources/thumbs/seymour-powell-1860-census.jpg',
          title: 'J. J. and infant B. S. — 1860 Lowndes County continuation',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Lowndes County, Alabama',
          notes: 'The initials could represent Josephine and Benjamin. Compare the running household with the preceding page.'
        },
        {
          file: 'sources/seymour-powell-1870-census.jpg',
          thumb: 'sources/thumbs/seymour-powell-1870-census.jpg',
          title: 'Seymour H. & Josephine Powell with Benjamin (11) — 1870 Census (Lowndesboro)',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama',
          notes: 'Records 11-year-old “Benjamen” in Seymour H. & Josephine Powell’s Lowndesboro home.'
        },
        {
          file: 'sources/seymour-powell-1880-census.jpg',
          thumb: 'sources/thumbs/seymour-powell-1880-census.jpg',
          title: 'Shelley, 20 — 1880 Lowndesboro continuation',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama',
          notes: 'The relationship is son, but neither parent appears here.'
        },
        {
          file: 'sources/powell-whitman-1890-al-marriage.jpg',
          thumb: 'sources/thumbs/powell-whitman-1890-al-marriage.jpg',
          title: 'B. S. Powell & Mamie Whitman — 1890 Lowndes County, AL Marriage',
          year: 1890,
          type: 'marriage',
          citation: 'Alabama County Marriage Records, Lowndes County (Dec. 18, 1890)',
          notes: 'Confirms Dec. 18, 1890 marriage of B. S. Powell and Mamie Whitman.'
        },
        {
          file: 'sources/benjamin-shelley-powell-1928-advertiser-obit.jpg',
          thumb: 'sources/thumbs/benjamin-shelley-powell-1928-advertiser-obit.jpg',
          title: 'Benjamin Shelly Powell — Oct. 4, 1928 Montgomery Advertiser Obituary',
          year: 1928,
          type: 'newspaper',
          citation: 'The Montgomery Advertiser, Thursday, October 4, 1928, p. 6 (Newspapers.com)',
          notes: 'Reports his Oct. 3, 1928 death at 5:40 p.m. at a Montgomery infirmary (age 69), naming wife, Rev. Noble Powell of Charlottesville, daughters Mrs. A. C. Mitchell Jr. & Miss Josephine Powell, brothers Gaston & Frank C. Powell, and sister Miss Kate Powell.'
        },
      ],
      chartNotes: 'Parentage to Seymour H. Powell and Josephine Judson Rice is triangulated across the saved 1860, 1870, 1880, 1890, and 1910 Lowndesboro records and corroborated by his 1928 Montgomery Advertiser obituary (naming siblings Gaston, Frank C., and Kate Powell). Inspect the original Oct. 3, 1928 Alabama death certificate (#25130) at an FSC/affiliate for cause of death and informant.',
      nextLookups: [
        '[FSC/Affiliate Lookup] View scanned Oct. 3, 1928 Alabama Certificate of Death (FHL Film 1908458, DGS 004025729, Image 2780, Cert #25130, ARK https://www.familysearch.org/ark:/61903/1:1:JDNM-9R9) for medical cause of death and informant.'
      ],
      sources: [
        { label: 'The Montgomery Advertiser Obituary (Oct. 4, 1928, p. 6 via Newspapers.com)', url: 'https://www.newspapers.com/image/413598459/' },
        { label: 'Alabama Deaths Index (Oct. 3, 1928, Cert #25130, FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/1:1:JDNM-9R9' },
        { label: '1860, 1870, 1880 & 1910 Lowndes Co. Censuses & 1890 AL Marriage', url: 'https://www.ancestry.com/' },
        { label: 'Oakview Cemetery, Lowndesboro, AL Memorials (Find a Grave)', url: 'https://www.findagrave.com/' },
        { label: 'David Hein, Noble Powell and the Episcopal Establishment (2001)', url: 'https://www.worldcat.org/' }
      ]
    },

    {
      id: 'mary-whitman-powell',
      name: 'Mary "Mamie" Irving (Whitman) Powell',
      maidenName: 'Whitman',
      nicknames: ['Mamie'],
      dates: 'Dec. 23, 1857 – Apr. 19, 1942',
      birthYear: 1857,
      deathYear: 1942,
      birthPlace: 'Lowndesboro, AL',
      deathPlace: 'Mobile, AL',
      branch: 'powell',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Mamie Whitman married B. S. Powell in 1890',
      summary: 'Mamie W. Powell is named as head of the Lowndesboro household in 1910, married 19 years. Noble, Louise, Josephine and William appear on the page.',
      tidbits: [
        {
          title: '1890 Lowndesboro Marriage & 1910 Household (Enumerated by Son Noble)',
          text: 'Married B. S. Powell at Lowndesboro on Dec. 18, 1890 (Lowndes Co. p. 393). In the 1910 Lowndesboro census (enumerated by 18-year-old son Noble C. Powell), Mamie W. Powell (51, married 19 yrs; parents born Virginia & South Carolina) heads the household with children Noble C. (18), Louise H. (13), Josephine S. (11), and brother-in-law William S. Powell (57).',
          confidence: 'verified'
        },
        {
          title: 'Front Pew at Son Noble’s Oct. 17, 1941 Baltimore Consecration',
          text: 'The Oct. 17, 1941 Baltimore Sun (p. 32) reported that 85-year-old Mrs. Benjamin S. Powell had arrived from Lowndesboro, Alabama with daughter Mrs. J. M. Richardson to sit in the front pew at Emmanuel Church for her son’s consecration as Bishop Coadjutor of Maryland.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/mary-whitman-1860-census.jpg',
          thumb: 'sources/thumbs/mary-whitman-1860-census.jpg',
          title: 'Whitman household with M. B., age three — 1860 census',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Lowndes County, Alabama',
          notes: 'The child’s identification as Mamie needs another record.'
        },
        {
          file: 'sources/powell-whitman-1890-al-marriage.jpg',
          thumb: 'sources/thumbs/powell-whitman-1890-al-marriage.jpg',
          title: 'B. S. Powell & Mamie Whitman — 1890 Lowndes County, AL Marriage',
          year: 1890,
          type: 'marriage',
          citation: 'Alabama County Marriage Records, Lowndes County (Dec. 18, 1890)',
          notes: 'Confirms Mamie Whitman’s Dec. 18, 1890 wedding to B. S. Powell in Lowndes County.'
        },
        {
          file: 'sources/mamie-powell-1910-census.jpg',
          thumb: 'sources/thumbs/mamie-powell-1910-census.jpg',
          title: 'Mamie W. Powell and household — 1910 Lowndesboro census',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama',
          notes: 'Mamie W. is head of household. Benjamin is not listed on this page.'
        },
        {
          file: 'sources/noble-powell-1941-consecration-family.jpg',
          thumb: 'sources/thumbs/noble-powell-1941-consecration-family.jpg',
          title: 'Dean Powell’s scheduled consecration (85-Year-Old Mother Arrives) — Oct. 17, 1941 Baltimore Sun',
          year: 1941,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Oct. 17, 1941, p. 32',
          notes: 'Reports that 85-year-old Mrs. Benjamin S. Powell traveled from Lowndesboro, AL with daughter Mrs. J. M. Richardson to sit in the front pew at son Noble’s consecration as Bishop Coadjutor of Maryland.'
        },
        {
          file: 'sources/mary-whitman-powell-1942-sun-obit.jpg',
          thumb: 'sources/thumbs/mary-whitman-powell-1942-sun-obit.jpg',
          title: '"Bishop N. C. Powell At Mother’s Rites" — Apr. 22, 1942 Baltimore Sun',
          year: 1942,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Wednesday, April 22, 1942, p. 4 (Newspapers.com)',
          notes: 'Reports Bishop Noble C. Powell attending funeral rites in Lowndesboro, AL for his mother Mrs. Mary Whitman Powell, age 85, who died Sunday, April 19, 1942.'
        }
      ],
      sources: [
        { label: 'The Baltimore Sun — "Bishop N. C. Powell At Mother’s Rites" (Apr. 22, 1942, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/373842602/' },
        { label: '1860 & 1910 Lowndes Co. Censuses, 1890 AL Marriage & Apr. 19, 1942 AL Death Record', url: 'https://www.ancestry.com/' },
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman of Weymouth, Mass. (1889)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The 1860 entry gives only M. B., age three. The identification and both parental links require another source.',
    },

    {
      id: 'frederick-rustin',
      name: 'Dr. Frederick Rustin, M.D.',
      dates: 'Jan. 22, 1870 – Sept. 2, 1908',
      birthYear: 1870,
      deathYear: 1908,
      birthPlace: 'Omaha, NE',
      deathPlace: 'Omaha, NE',
      branch: 'rustin',
      generation: 4,
      status: 'verified',
      tagline: 'Omaha physician in the 1898 Haverhill marriage register',
      summary: 'Frederick Rustin married Grace F. How on June 14, 1898. The marriage return identifies him as a doctor. The 1900 occupations for Frederick and Henry appear reversed. In 1908 he died following a shooting near his Omaha home. The inquest heard allegations of a pact. The jury acquitted Charles Davis in December.',
      tidbits: [
        {
          title: 'Omaha Boyhood (1880 Census) & June 14, 1898 Haverhill Marriage',
          text: 'Appears at age 10 in the 1880 Omaha household of Charles B. & Mary Rustin alongside brothers Henry (14) and Wilkins (8). On June 14, 1898 in Haverhill, Massachusetts (Entry 195, Rev. G. H. Reed), “Frederick Rustin, Doctor, age 28, Omaha” married Grace F. How, naming all four parents: Charles B. Rustin & Mary W. (Wilkins), George C. How & Frances (Seeley).',
          confidence: 'verified'
        },
        {
          title: 'Last of Three Rustin Brothers (Sept. 2, 1908 Omaha Daily News)',
          text: 'A Sept. 2, 1908 Omaha Daily News front-page feature noted he was the last of Capt. Charles B. Rustin’s three sons to meet an untimely end — following electrical engineer Henry (consumption) and brother Wilkins (who ran into a wagon tongue while blindfolded during a Yale hazing).',
          confidence: 'verified'
        },
        {
          title: 'The 1908 Farnam Street Shooting, Inquest & Davis Acquittal',
          text: 'Fatally shot near his Farnam Street residence (~3:00–3:30 a.m. Sept. 2, 1908; died 7:00 a.m. at Clarkson Memorial Hospital). The Sept. 10 coroner’s jury found the gunshot was fired by some man with intent to cause death but deemed evidence too indefinite to identify the shooter; Charles E. Davis was arrested on $5,000 bond after Mrs. Abbie C. Rice’s inquest testimony and acquitted unanimously on Dec. 10, 1908.',
          confidence: 'verified'
        },
        {
          title: 'Louisville Insurance Litigation ($31,200 Jury Verdict, 1910)',
          text: 'Following five insurers’ suicide defenses, widow Grace Rustin brought consolidated actions in Louisville, Kentucky ($33,170 across five companies) and won a $31,200 jury verdict on Nov. 15, 1910 (with appeal still possible, later reflected in Nebraska appellate proceedings).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/charles-rustin-1880-census.jpg',
          thumb: 'sources/thumbs/charles-rustin-1880-census.jpg',
          title: 'Charles B. & Mary Rustin with Fred (10) — 1880 U.S. Census (Omaha, NE)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'The mother is entered as Sarah, 79. Confirm her maiden name independently.'
        },
        {
          file: 'sources/rustin-how-1898-ma-marriage.jpg',
          thumb: 'sources/thumbs/rustin-how-1898-ma-marriage.jpg',
          title: 'Dr. Frederick Rustin & Grace F. How — 1898 Haverhill, MA Marriage Register',
          year: 1898,
          type: 'marriage',
          citation: 'Massachusetts Marriage Register, Haverhill, Essex County (June 14, 1898)',
          notes: 'Locks June 14, 1898 marriage of Dr. Frederick Rustin & Grace F. How (officiated by Rev. G. H. Reed) and explicitly names all four parents: Charles B. Rustin & Mary W. (Wilkins); George C. How & Frances (Seeley).'
        },
        {
          file: 'sources/frederick-rustin-1900-census.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1900-census.jpg',
          title: 'Rustin household continuation — 1900 Omaha census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'Page begins mid-household. Frederick and Henry’s listed occupations conflict with other records.'
        },
        {
          file: 'sources/frederick-rustin-1908-omaha-bee.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-omaha-bee.jpg',
          title: 'Dr. Frederick Rustin — Sept. 2, 1908 Omaha Evening Bee Front-Page Report',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Evening Bee, Sept. 2, 1908, Front Page (p. 1)',
          notes: 'Headlined “BULLET KILLS DR. RUSTIN / POLICE DOUBT SUICIDE THEORY” — reports the ~3 a.m. .38 pistol shooting at 4106 Farnam St. and death at 7 a.m. at Clarkson Memorial Hospital.'
        },
        {
          file: 'sources/frederick-rustin-1908-shot-frontpage.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-shot-frontpage.jpg',
          title: 'Eight Detectives Investigate Rustin Mystery — Sept. 2, 1908 Omaha Daily News',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Sept. 2, 1908, p. 1',
          notes: 'Reports eight city detectives assigned under Chief of Detectives Savage calling for a coroner’s inquest into murder vs. suicide.'
        },
        {
          file: 'sources/frederick-rustin-1908-three-brothers.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-three-brothers.jpg',
          title: '“Last of Three Brothers to Meet Untimely Death” — Sept. 2, 1908 Omaha Daily News',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Sept. 2, 1908, p. 1',
          notes: 'Recalls the tragic deaths of all three Rustin sons (Henry of consumption, Wilkins in a blindfolded Yale hazing wagon-tongue accident, and Frederick) plus father C. B. Rustin in Alaska.'
        },
        {
          file: 'sources/frederick-rustin-1908-suicide-pact.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-suicide-pact.jpg',
          title: '“Case of Suicide by Proxy” (Mrs. Rice Inquest Testimony) — Sept. 9, 1908 Omaha Daily News',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Sept. 9, 1908, p. 1',
          notes: 'Front-page account of Mrs. Abbie C. Rice (alias Leona Bunnell) testifying at the coroner’s inquest to an alleged murder-suicide pact and naming Charles Edward Davis.'
        },
        {
          file: 'sources/frederick-rustin-1908-davis-arrested.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-davis-arrested.jpg',
          title: 'Charles E. Davis Arrested After Coroner’s Verdict — Sept. 10, 1908 Omaha World-Herald',
          year: 1908,
          type: 'newspaper',
          citation: 'Morning World-Herald (Omaha), Sept. 10, 1908, Front Page (p. 1)',
          notes: 'Prints full coroner’s jury verdict, Charles E. Davis’s arrest and $5,000 bond, Grace Rustin’s dignified reaction, and Mrs. Rice’s insistence Dr. Rustin did not commit suicide.'
        },
        {
          file: 'sources/frederick-rustin-1908-davis-acquitted.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-davis-acquitted.jpg',
          title: '“Charles E. Davis Not Guilty” (Verbatim Verdict) — Dec. 10, 1908 Omaha Evening Bee',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily Bee (Evening), Dec. 10, 1908, Front Page (p. 1)',
          notes: 'Prints verbatim jury acquittal signed by Foreman G. W. Barber at 6:14 a.m. after 13 hours of deliberation.'
        },
        {
          file: 'sources/grace-rustin-1909-insurance-suits.jpg',
          thumb: 'sources/thumbs/grace-rustin-1909-insurance-suits.jpg',
          title: 'Mrs. Grace Rustin Files $33,170 Insurance Suits — March 17, 1909 Evening World-Herald',
          year: 1909,
          type: 'newspaper',
          citation: 'Evening World-Herald (Omaha), March 17, 1909, p. 4',
          notes: 'Four suits and five insurers appear in this account ($33,170 aggregate). The newspaper speculates about the choice of Louisville venue.'
        },
        {
          file: 'sources/grace-rustin-1910-verdict-31200.jpg',
          thumb: 'sources/thumbs/grace-rustin-1910-verdict-31200.jpg',
          title: '“Mrs. Rustin Gets $31,200 Insurance” (Louisville Verdict) — Nov. 15, 1910 Omaha Daily News',
          year: 1910,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Nov. 15, 1910, Front Page (p. 1)',
          notes: 'Front-page announcement of widow Grace Rustin winning the full $31,200 accident-indemnity verdict after an eight-day Louisville trial.'
        }
      ],
      sources: [
        { label: 'The Omaha Evening Bee Front-Page Report (Sept. 2, 1908 via Newspapers.com)', url: 'https://www.newspapers.com/image/743890110/?match=1&terms=%22Frederick%20Rustin%22' },
        { label: 'Hartford Courant — Rustin v. Aetna Nebraska Supreme Court Appeal (1915 via Newspapers.com)', url: 'https://www.newspapers.com/image/369091910/' },
        { label: '1880 & 1900 Omaha Censuses & 1898 Haverhill, MA Marriage Register', url: 'https://www.ancestry.com/' },
        { label: 'Yale University Obituary Record / Class of 1894S', url: 'https://elischolar.library.yale.edu/' },
        { label: 'Rustin v. Aetna Life Insurance Co. (Nebraska Supreme Court Reports)', url: 'https://www.courtlistener.com/' }
      ],
      chartNotes: 'The newspaper accounts include conflicting testimony. The inquest did not identify a shooter. The 1910 newspaper reports a civil verdict, with an appeal still possible.',
    },

    {
      id: 'grace-frances-how',
      name: 'Grace Frances (How) Rustin',
      maidenName: 'How',
      dates: 'July 18, 1871 – Jan. 12, 1943',
      birthYear: 1871,
      deathYear: 1943,
      birthPlace: 'Haverhill, Massachusetts',
      deathPlace: 'Charlottesville, Virginia',
      branch: 'rustin',
      generation: 4,
      status: 'verified',
      tagline: 'Haverhill bride and plaintiff in the Rustin insurance litigation',
      summary: 'The 1898 marriage return names George C. How and Frances Seeley as Grace’s parents. In 1910 she lived with her daughters and Mary W. Rustin. The newspaper reported a $31,200 insurance verdict. The Virginia certificate records death in Charlottesville on January 12, 1943.',
      tidbits: [
        {
          title: 'June 14, 1898 Haverhill Wedding & 1910 Omaha Household',
          text: 'Married Omaha physician Dr. Frederick Rustin on June 14, 1898 in Haverhill, Massachusetts (Entry 195; parents George C. How & Frances (Seeley)). After her husband’s Sept. 1908 death, the 1910 Omaha census shows her living alongside mother-in-law Mary W. Rustin (75) and daughters Jennette (10) and Mary (9).',
          confidence: 'verified'
        },
        {
          title: 'Louisville Accident-Insurance Litigation ($31,200 Verdict, Nov. 15, 1910)',
          text: 'In March 1909 the Evening World-Herald reported four Louisville circuit-court actions across five insurers totaling $33,170; on Nov. 15, 1910 the Omaha Daily News reported a jury verdict awarding her $31,200 after an eight-day trial (with appeal still possible).',
          confidence: 'verified'
        },
        {
          title: 'Estate “Pentucket” in Charlottesville & Removal to Haverhill (Jan. 12, 1943)',
          text: 'Her primary Jan. 12, 1943 Virginia Certificate of Death confirms exact dates (July 18, 1871 – Jan. 12, 1943), parents George C. How (Haverhill, MA) & Frances Seeley (Farmington, CT), usual residence “Pentucket” in Charlottesville (named for Haverhill’s indigenous name), and removal to Haverhill, Massachusetts.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/rustin-how-1898-ma-marriage.jpg',
          thumb: 'sources/thumbs/rustin-how-1898-ma-marriage.jpg',
          title: 'Dr. Frederick Rustin & Grace F. How — 1898 Haverhill, MA Marriage Register',
          year: 1898,
          type: 'marriage',
          citation: 'Massachusetts Marriage Register, Haverhill, Essex County (June 14, 1898)',
          notes: 'Confirms June 14, 1898 marriage to Dr. Frederick Rustin (officiated by Rev. G. H. Reed) and names parents George C. How & Frances (Seeley).'
        },
        {
          file: 'sources/frederick-rustin-1900-census.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1900-census.jpg',
          title: 'Rustin household continuation — 1900 Omaha census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'Page begins mid-household. Frederick and Henry’s listed occupations conflict with other records.'
        },
        {
          file: 'sources/frederick-rustin-1908-shot-frontpage.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-shot-frontpage.jpg',
          title: 'Eight Detectives Investigate Rustin Mystery — Sept. 2, 1908 Omaha Daily News',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Sept. 2, 1908, p. 1',
          notes: 'Initial police investigation into Dr. Frederick Rustin’s porch shooting.'
        },
        {
          file: 'sources/frederick-rustin-1908-three-brothers.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-three-brothers.jpg',
          title: '“Last of Three Brothers to Meet Untimely Death” — Sept. 2, 1908 Omaha Daily News',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Sept. 2, 1908, p. 1',
          notes: 'Notes Grace How of Haverhill, Mass. met Dr. Rustin while visiting Omaha relatives about twelve years earlier before wedding in Haverhill.'
        },
        {
          file: 'sources/frederick-rustin-1908-suicide-pact.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-suicide-pact.jpg',
          title: '“Case of Suicide by Proxy” (Mrs. Rice Inquest Testimony) — Sept. 9, 1908 Omaha Daily News',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Sept. 9, 1908, p. 1',
          notes: 'Inquest testimony of Mrs. Abbie C. Rice alleging a murder-suicide scheme.'
        },
        {
          file: 'sources/frederick-rustin-1908-davis-arrested.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-davis-arrested.jpg',
          title: 'Charles E. Davis Arrested After Coroner’s Verdict — Sept. 10, 1908 Omaha World-Herald',
          year: 1908,
          type: 'newspaper',
          citation: 'Morning World-Herald (Omaha), Sept. 10, 1908, Front Page (p. 1)',
          notes: 'Quotes Grace Rustin’s measured reaction to the coroner’s jury verdict.'
        },
        {
          file: 'sources/frederick-rustin-1908-davis-acquitted.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-davis-acquitted.jpg',
          title: '“Charles E. Davis Not Guilty” (Verbatim Verdict) — Dec. 10, 1908 Omaha Evening Bee',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily Bee (Evening), Dec. 10, 1908, Front Page (p. 1)',
          notes: 'Reports the jury’s acquittal of Charles E. Davis in the Rustin murder trial.'
        },
        {
          file: 'sources/grace-rustin-1909-insurance-suits.jpg',
          thumb: 'sources/thumbs/grace-rustin-1909-insurance-suits.jpg',
          title: 'Mrs. Grace Rustin Files $33,170 Insurance Suits — March 17, 1909 Evening World-Herald',
          year: 1909,
          type: 'newspaper',
          citation: 'Evening World-Herald (Omaha), March 17, 1909, p. 4',
          notes: 'Four suits and five insurers appear in this account. The newspaper speculates about the choice of venue.'
        },
        {
          file: 'sources/grace-rustin-1910-verdict-31200.jpg',
          thumb: 'sources/thumbs/grace-rustin-1910-verdict-31200.jpg',
          title: '“Mrs. Rustin Gets $31,200 Insurance” (Louisville Verdict) — Nov. 15, 1910 Omaha Daily News',
          year: 1910,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Nov. 15, 1910, Front Page (p. 1)',
          notes: 'Front-page report of Grace Rustin winning the full $31,200 accident indemnity verdict after an 8-day Louisville trial.'
        },
        {
          file: 'sources/grace-rustin-1910-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1910-census.jpg',
          title: 'Mary W. & Widowed Grace Rustin with Mary (9) — 1910 Census (Omaha, NE)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'Jennette’s birthplace reads Connecticut. Compare the 1900 return.'
        },
        {
          file: 'sources/grace-rustin-1943-va-death-cert.jpg',
          thumb: 'sources/thumbs/grace-rustin-1943-va-death-cert.jpg',
          title: 'Grace How Rustin (“Pentucket”) — 1943 VA Certificate of Death (Charlottesville)',
          year: 1943,
          type: 'death',
          citation: 'Virginia Certificate of Death (Charlottesville, VA, Jan. 12, 1943)',
          notes: 'Corrects exact lifespan to July 18, 1871 – Jan. 12, 1943, names estate “Pentucket,” and records removal to Haverhill, MA.'
        },
        {
          file: 'sources/grace-rustin-1943-dailyprogress-obit.jpg',
          thumb: 'sources/thumbs/grace-rustin-1943-dailyprogress-obit.jpg',
          title: 'Mrs. Grace H. Rustin — Jan. 12, 1943 Charlottesville Daily Progress Obituary',
          year: 1943,
          type: 'newspaper',
          citation: 'The Daily Progress (Charlottesville, VA), Tuesday, January 12, 1943, p. 7 (Newspapers.com)',
          notes: 'Reports death at "Pentucket" on Meadowbrook Hills, parents George C. & Frances Seeley How of Haverhill, MA, St. Paul’s funeral conducted by Bishop Powell & Rev. Stephen Davenport, and Haverhill interment.'
        }
      ],
      chartNotes: 'Pentucket appears as the usual residence. The earlier newspaper’s explanation of venue is conjecture. The saved reports do not establish the outcome of an appeal.',
      sources: [
        { label: 'The Daily Progress Obituary (Jan. 12, 1943, p. 7 via Newspapers.com)', url: 'https://www.newspapers.com/image/1070034469/' },
        { label: 'Hartford Courant — Rustin v. Aetna Nebraska Supreme Court Appeal (1915 via Newspapers.com)', url: 'https://www.newspapers.com/image/369091910/' },
        { label: '1900/1910 Omaha Censuses, 1898 MA Marriage & Jan. 12, 1943 VA Death Cert', url: 'https://www.ancestry.com/' },
        { label: 'Rustin v. Aetna Life Insurance Co. Case File', url: 'https://www.courtlistener.com/' },
        { label: 'First Congregational Church, Haverhill, MA — How Memorial Window Records', url: 'https://archive.org/' }
      ],
      nextLookups: ["Locate the How household on an original Haverhill 1880 schedule, checking names, ages, district, sheet and line numbers. Obtain the Louisville court judgment and appellate disposition."],
    },

    {
      id: 'henry-b-rustin',
      name: 'Henry B. Rustin',
      dates: 'Sept. 4, 1865 – Feb. 27, 1906',
      birthYear: 1865,
      deathYear: 1906,
      birthPlace: 'Omaha, NE',
      deathPlace: 'Florence (Omaha), NE',
      branch: 'rustin',
      generation: 4,
      status: 'verified',
      tagline: 'Gilded Age electrical engineer who illuminated Omaha (1898), Buffalo (1901) & St. Louis (1904) World’s Fairs',
      summary:
        'Born September 4, 1865 in Omaha to Capt. Charles B. Rustin and Mary Elizabeth Wilkins; elder brother of Dr. Frederick Rustin. Graduated from Phillips Academy, Andover (1883) and Yale Sheffield Scientific School (1886). Electrified Portland, Oregon’s streetcar system (3 to 50 miles) before achieving international fame directing the electrical illumination of the 1898–99 Omaha expositions, the 1901 Pan-American Exposition in Buffalo, and the 1904 St. Louis World’s Fair (300,000 white bulbs, 80,000 colored bulbs, 80,000 arc lamps). Married Lola Goodwin in 1894; died of consumption on February 27, 1906 at his home at Florence near Omaha.',
      tidbits: [
        {
          title: 'Three World’s Fairs (1898, 1901, 1904) — Verified in 1901 & 1906 Omaha World-Herald',
          text: 'Both the Nov. 9, 1901 front-page feature ("Rustin’s Next Exposition; Night Turned Into Day") and his full Feb. 28, 1906 portrait obituary document his electrical leadership across Omaha (1898–99), Buffalo (1901), and the 1904 St. Louis World’s Fair—designing 300,000 white bulbs, 80,000 colored lights, 80,000 arc lamps, 150,000 Pike lights, and 30,000 Philippine reservation lights.',
          confidence: 'verified'
        },
        {
          title: 'Andover ’83, Yale Sheffield ’86, Portland Streetcars & 1894 Marriage to Lola Goodwin',
          text: 'His Feb. 28, 1906 obituary confirms exact birth date (Sept. 4, 1865), Phillips Andover (1883), Yale Sheffield Scientific School (1886), five years wiring Portland, Oregon’s electric streetcar network, and his 1894 Vancouver marriage to Miss Lola Goodwin (daughter of Capt. W. P. Goodwin [printed Goodman], 14th Infantry), leaving wife, two children, mother Mrs. C. B. Rustin, brother Dr. Frederick Rustin, and sister Mrs. J. H. McIntosh of New York.',
          confidence: 'verified'
        },
        {
          title: 'Sacrificed His Health at St. Louis (d. Feb. 27, 1906)',
          text: 'Contracted a severe lung cold during the wintry St. Louis dedication week and refused physicians’ orders to abandon his work until the fair’s opening; after serving a year as superintendent of the Omaha Water Company, succumbed to consumption on Feb. 27, 1906 at Florence.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/frederick-rustin-1900-census.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1900-census.jpg',
          title: 'Rustin household continuation — 1900 Omaha census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'Page begins mid-household. Frederick and Henry’s listed occupations conflict with other records.'
        },
        {
          file: 'sources/charles-rustin-1880-census.jpg',
          thumb: 'sources/thumbs/charles-rustin-1880-census.jpg',
          title: 'Charles B. & Mary Rustin Household — 1880 U.S. Census (Omaha, NE)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'The mother is entered as Sarah, 79. Confirm her maiden name independently.'
        },
        {
          file: 'sources/henry-b-rustin-1901-omaha-worldsfair.jpg',
          thumb: 'sources/thumbs/henry-b-rustin-1901-omaha-worldsfair.jpg',
          title: '"Rustin’s Next Exposition; Night Turned Into Day" — Nov. 9, 1901 Evening World-Herald',
          year: 1901,
          type: 'newspaper',
          citation: 'Evening World-Herald (Omaha), Saturday, November 9, 1901, p. 1 (Newspapers.com)',
          notes: 'Front-page interview with Henry B. Rustin on dismantling Buffalo’s Pan-American electrical plant and taking full charge of electricity and illumination for the St. Louis World’s Fair.'
        },
        {
          file: 'sources/henry-b-rustin-1906-omaha-obit.jpg',
          thumb: 'sources/thumbs/henry-b-rustin-1906-omaha-obit.jpg',
          title: '"Henry Rustin Dies at His Home at Florence" (Portrait) — Feb. 28, 1906 Omaha World-Herald',
          year: 1906,
          type: 'newspaper',
          citation: 'Morning World-Herald (Omaha), Wednesday, February 28, 1906, p. 5 (Newspapers.com)',
          notes: 'Three-column portrait obituary verifying exact dates (Sept. 4, 1865 – Feb. 27, 1906), Andover/Yale training, Portland streetcars, all three World’s Fairs, 1894 marriage to Lola Goodwin, and surviving family.'
        },
        {
          file: 'sources/frederick-rustin-1908-three-brothers.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-three-brothers.jpg',
          title: '“Last of Three Brothers to Meet Untimely Death” — Sept. 2, 1908 Omaha Daily News',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Sept. 2, 1908, p. 1',
          notes: 'Recalls electrical engineer Henry Rustin’s death from quick consumption alongside brothers Wilkins (Yale hazing tragedy) and Dr. Frederick Rustin.'
        }
      ],
      chartNotes:
        'Collateral great-great-uncle: elder brother of Dr. Frederick Rustin (child of Charles Bradley Rustin & Mary Elizabeth Wilkins), NOT a direct ancestor.',
      sources: [
        { label: 'Evening World-Herald — St. Louis World’s Fair Feature (Nov. 9, 1901, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/859691343/' },
        { label: 'Morning World-Herald — Henry B. Rustin Portrait Obituary (Feb. 28, 1906, p. 5 via Newspapers.com)', url: 'https://www.newspapers.com/image/860061541/' },
        { label: '1880 U.S. Federal Census (Omaha, NE)', url: 'https://www.ancestry.com/' },
        { label: 'Electrical World & Engineer — Henry B. Rustin Tribute (1906)', url: 'https://archive.org/' }
      ]
    },

    // -----------------------------------------------------------------------
    // GENERATION 5 — ALABAMA POWELLS, WHITMANS, OMAHA RUSTINS, HOW/SEELEY & NASHVILLE MORRIS (10 people)
    // -----------------------------------------------------------------------
    {
      id: 'thomas-owen-morris-sr',
      name: 'Thomas Owen Morris Sr.',
      dates: 'c. 1845 – Nov. 8, 1924',
      birthYear: 1845,
      deathYear: 1924,
      birthPlace: 'Near Saundersville, Sumner County, TN',
      deathPlace: 'Nashville, TN',
      branch: 'morris',
      generation: 5,
      status: 'verified',
      tagline: 'Mayor of Nashville (1905–1907), TN legislator, Board of Education president, County Court magistrate & Mason',
      summary:
        'Mayor of Nashville (1905–1907), Tennessee state legislator, Board of Education president, Davidson County Court magistrate, and prominent Nashville wholesale grocer (Morris & Stratton; Morris, Grantland & ...). Born near Saundersville, Sumner County, TN to prominent Nashville merchant Henry Morris; educated in Nashville public schools and Crocker School near Nashville; raised Master Mason in Cumberland Lodge No. 8 on March 4, 1867. Died suddenly at 7 a.m. on November 8, 1924 at his 605 Demonbreun Street residence, age 79, survived by widow Mary Snow Morris, daughter Miss Katherine Morris, and four sons (Dr. Henry S., E. L., K. J., and T. O. Morris Jr.).',
      tidbits: [
        {
          title: 'Mayor of Nashville (1905–07), Legislator & County Court Magistrate (Nov. 1924 Obituaries)',
          text: 'Both his Nov. 8, 1924 Nashville Banner front-page obituary and Nov. 9, 1924 Tennessean obituary confirm his exact death (Nov. 8, 1924, ~7 a.m. at 605 Demonbreun St., age 79; Banner cites angina pectoris, Tennessean acute indigestion), 1905–1907 mayoral term, one term in the Tennessee Legislature, presidency of the Board of Education, and 6-year Davidson County Court tenure.',
          confidence: 'verified'
        },
        {
          title: 'Born Near Saundersville to Merchant Henry Morris & 57-Year Mason (Cumberland Lodge No. 8)',
          text: 'Born near Saundersville, Sumner County, TN (where parents were residing temporarily), son of prominent Nashville merchant Henry Morris; raised to Master Mason in Cumberland Lodge No. 8 on March 4, 1867. Honorary pallbearers included Maxwell House Coffee founder Joel O. Cheek and Judge Litton Hickman.',
          confidence: 'verified'
        },
        {
          title: 'Produce Merchant (1910) & Magistrate (1920) at 605 Demonbreun St.',
          text: 'Enumerated at 605 Demonbreun St. as a produce merchant in 1910 and as a 74-year-old magistrate ("Own Office") in 1920 alongside wife Mary, widowed son Thomas O. Jr., and grandsons Glenn S. and Owen T.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-owen-morris-1910-nashville-census.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1910-nashville-census.jpg',
          title: 'T. O. Morris Sr. & Jr. with Owen (5) (605 Demonbreun) — 1910 Census (Nashville)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Nashville, Davidson County, Tennessee (605 Demonbreun St.)',
          notes: 'The designation widowed does not identify the deceased wife.'
        },
        {
          file: 'sources/thomas-owen-morris-1920-nashville-census-p1.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1920-nashville-census-p1.jpg',
          title: 'Thomas O. Morris Sr. & Jr. (Sheet 9A) — 1920 U.S. Census (Nashville, TN)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Nashville, Davidson County, Tennessee (Sheet 9A)',
          notes: 'The magistrate and the produce merchant are different generations.'
        },
        {
          file: 'sources/thomas-owen-morris-1920-nashville-census-p2.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1920-nashville-census-p2.jpg',
          title: 'Glenn S. & Owen T. Morris (15) (Sheet 9B) — 1920 U.S. Census (Nashville, TN)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Nashville, Davidson County, Tennessee (Sheet 9B)',
          notes: 'The grandsons appear on sheet 9B.'
        },
        {
          file: 'sources/thomas-owen-morris-sr-1924-banner-obit.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-sr-1924-banner-obit.jpg',
          title: '"T. O. Morris, Sr., Dies Suddenly" (Mayor 1905–07, Father Henry Morris) — Nov. 8, 1924 Nashville Banner',
          year: 1924,
          type: 'newspaper',
          citation: 'Nashville Banner, Saturday, November 8, 1924, p. 1 (Newspapers.com)',
          notes: 'Front-page obituary confirming Nov. 8, 1924 death at 605 Demonbreun St. (age 79, angina pectoris), Mayor 1905–07, birth near Saundersville, father Henry Morris, Morris & Stratton firm, widow Mary Snow Morris, and five children.'
        },
        {
          file: 'sources/thomas-owen-morris-sr-1924-tennessean-obit.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-sr-1924-tennessean-obit.jpg',
          title: '"Former Mayor’s Funeral Today" (Masonry & Pallbearers) — Nov. 9, 1924 The Tennessean',
          year: 1924,
          type: 'newspaper',
          citation: 'The Tennessean (Nashville, TN), Sunday, November 9, 1924, p. 9 (Newspapers.com)',
          notes: 'Details 1905 mayoral election, Board of Education presidency, state legislature term, Master Mason Cumberland Lodge No. 8 (Mar. 4, 1867), widow & five children, and honorary/active pallbearers including Joel O. Cheek.'
        },
        {
          file: 'sources/thomas-owen-morris-jr-1930-banner-obit.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-jr-1930-banner-obit.jpg',
          title: '"Services Held for Thomas O. Morris" — Oct. 13, 1930 Nashville Banner (Front Page)',
          year: 1930,
          type: 'newspaper',
          citation: 'Nashville Banner, Monday, October 13, 1930, p. 1 (Newspapers.com)',
          notes: 'Identifies Thomas Owen Morris Jr. as "son of the late T. O. Morris, former mayor here."'
        }
      ],
      sources: [
        { label: 'Nashville Banner — Ex-Mayor T. O. Morris Sr. Front-Page Obituary (Nov. 8, 1924, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/604892949/' },
        { label: 'The Tennessean — Former Mayor’s Funeral & Masonry Sketch (Nov. 9, 1924, p. 9 via Newspapers.com)', url: 'https://www.newspapers.com/image/178421831/' },
        { label: 'Nashville Banner — Thomas O. Morris Jr. Obituary (Oct. 13, 1930, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/604851837/' },
        { label: '1910 & 1920 U.S. Federal Censuses (Nashville, Davidson County, TN)', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'mary-ann-morris',
      name: 'Mary Ann "Mary" (Snow) Morris',
      maidenName: 'Snow',
      dates: 'c. 1847 – Mar. 28, 1934',
      birthYear: 1847,
      deathYear: 1934,
      birthPlace: 'Nashville, TN',
      deathPlace: 'Nashville, TN',
      branch: 'morris',
      generation: 5,
      status: 'verified',
      tagline: 'Widow of Nashville Mayor T. O. Morris Sr., dau. of Anthony & Catherine Stratton Snow; lived & died at 605 Demonbreun St.',
      summary:
        'Lifelong Nashville resident born circa 1847 to Anthony Snow and Catherine Stratton Snow; educated at Elliot Female Academy and longtime active member of Hillsboro Presbyterian Church. Married future Nashville Mayor Thomas Owen Morris Sr. and remarkably died on March 28, 1934 (at 5:50 p.m., age 87, after a Tuesday-night stroke of paralysis) inside the very 605 Demonbreun Street house where she spent her childhood. Buried in Mount Olivet Cemetery; her March 29, 1934 Tennessean obituary explicitly names grandson Owen Morris of Richmond, Va.',
      tidbits: [
        {
          title: 'Mar. 29, 1934 Tennessean Obituary: Parents Anthony & Catherine Stratton Snow + Childhood Home',
          text: 'Her Mar. 29, 1934 Tennessean obituary (p. 3) locks her death date (Wed., Mar. 28, 1934, 5:50 p.m., age 87), names her parents Anthony Snow and Catherine Stratton Snow, notes she died in the 605 Demonbreun St. house of her childhood (after 15 years as an invalid), cites Elliot Female Academy and Hillsboro Presbyterian Church, burial at Mount Olivet Cemetery, and names surviving daughter Miss Katherine Morris (Y.W.C.A. secretary), sons Dr. Henry S. & E. L. Morris, and five grandsons including Owen Morris of Richmond, Va.',
          confidence: 'verified'
        },
        {
          title: 'Three-Generation Nashville Household (1910 & 1920 Censuses)',
          text: 'Recorded as “Mary Ann” in 1910 and “Mary” (age 72) in 1920 (ED 30, Sheet 9A) at 605 Demonbreun St., Nashville alongside husband Thomas O. Morris Sr., widowed son Thomas O. Jr., adult children Katherine and Kindred J., and grandsons Glenn S. (8 / 17) and Owen T. (5 / 15).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-owen-morris-1910-nashville-census.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1910-nashville-census.jpg',
          title: 'T. O. Morris Sr. & Jr. with Owen (5) (605 Demonbreun) — 1910 Census (Nashville)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Nashville, Davidson County, Tennessee (605 Demonbreun St.)',
          notes: 'The designation widowed does not identify the deceased wife.'
        },
        {
          file: 'sources/thomas-owen-morris-1920-nashville-census-p1.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1920-nashville-census-p1.jpg',
          title: 'Thomas O. Morris Sr. & Jr. (Sheet 9A) — 1920 U.S. Census (Nashville, TN)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Nashville, Davidson County, Tennessee (Sheet 9A)',
          notes: 'The magistrate and the produce merchant are different generations.'
        },
        {
          file: 'sources/thomas-owen-morris-1920-nashville-census-p2.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-1920-nashville-census-p2.jpg',
          title: 'Glenn S. & Owen T. Morris (15) (Sheet 9B) — 1920 U.S. Census (Nashville, TN)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Nashville, Davidson County, Tennessee (Sheet 9B)',
          notes: 'The grandsons appear on sheet 9B.'
        },
        {
          file: 'sources/thomas-owen-morris-jr-1930-banner-obit.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-jr-1930-banner-obit.jpg',
          title: '"Services Held for Thomas O. Morris" — Oct. 13, 1930 Nashville Banner (Front Page)',
          year: 1930,
          type: 'newspaper',
          citation: 'Nashville Banner, Monday, October 13, 1930, p. 1 (Newspapers.com)',
          notes: 'Names surviving mother "Mrs. Mary Snow Morris," supplying maiden surname Snow.'
        },
        {
          file: 'sources/mary-ann-morris-1934-tennessean-obit.jpg',
          thumb: 'sources/thumbs/mary-ann-morris-1934-tennessean-obit.jpg',
          title: '"Mrs. Morris, Widow Of Former Mayor T. O. Morris, Dies" — Mar. 29, 1934 The Tennessean',
          year: 1934,
          type: 'newspaper',
          citation: 'The Tennessean (Nashville, TN), Thursday, March 29, 1934, p. 3 (Newspapers.com)',
          notes: 'Confirms Mar. 28, 1934 death at age 87 in her childhood home (605 Demonbreun St.), parents Anthony Snow & Catherine Stratton Snow, Mount Olivet burial, and grandson Owen Morris of Richmond, Va.'
        }
      ],
      sources: [
        { label: 'The Tennessean — Mrs. Mary Snow Morris Obituary (Mar. 29, 1934, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/168072485/' },
        { label: 'Nashville Banner — Thomas O. Morris Jr. Obituary (Oct. 13, 1930, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/604851837/' },
        { label: '1910 & 1920 U.S. Federal Censuses (Nashville, Davidson County, TN)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'seymour-h-powell',
      name: 'Seymour H. Powell',
      dates: 'Jan. 20, 1817 – Mar. 16, 1902',
      birthYear: 1817,
      deathYear: 1902,
      birthPlace: 'Oglethorpe County, GA',
      deathPlace: 'Lowndesboro, AL',
      branch: 'powell',
      generation: 5,
      status: 'verified',
      tagline: 'Lowndesboro pioneer planter since 1819 (83 yrs in AL); 1852 marriage & 1902 Montgomery Advertiser obit',
      summary: 'Born in Oglethorpe County, Georgia in January 1817 and brought by his parents in 1819 to the dense woodland site of Lowndesboro, Alabama, where he spent the remaining 83 years of his life as a respected planter. Married Josephine Rice on August 24, 1852 (48 years married in 1900; 7 surviving children) and died at Lowndesboro on Sunday, March 16, 1902 (corroborated by his March 18, 1902 Montgomery Advertiser obituary).',
      tidbits: [
        {
          title: 'Mar. 18, 1902 Montgomery Advertiser Obituary: 83 Years in Lowndesboro Since 1819',
          text: 'Reports his Sunday, Mar. 16, 1902 death at home in Lowndesboro—born in Oglethorpe Co., GA in 1817, brought to Alabama by his parents in 1819 to the wooded site of Lowndesboro, where he spent 83 years as a planter—survived by widow, five sons and two daughters (including Gaston Powell and Mrs. Arthur Tyson of Montgomery), with Methodist funeral by Rev. A. Hood.',
          confidence: 'verified'
        },
        {
          title: 'Aug. 24, 1852 Lowndes County Marriage & 48-Year Partnership (1900 Census)',
          text: 'Lowndes County Marriage Book p. 138 records the Aug. 19 license and Aug. 24, 1852 wedding of Seymour H. Powell and Josephine Rice (officiated by David B. Smedley, M.G.); the 1900 Lowndesboro census confirms 48 years married (Seymour 83, b. Jan. 1817 GA; Josephine 66, 8 children born, 7 living).',
          confidence: 'verified'
        },
        {
          title: '1860–1910 Lowndesboro Triangulation Proves Son Benjamin Shelley Powell',
          text: 'The 1870 Lowndesboro schedule lists Seymour H. (53), Josephine J. (37), William S. (17), Benjamen (11), Frank C. (6), and Marion (1/12) — matching the 1860 continuation (B. S. 7/12 & W. S. 7), the 1880 continuation (Shelley 20, Frank, Marion), and Mamie Whitman Powell’s 1910 household naming William S. (57) as Brother-in-law.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/powell-rice-1852-al-marriage.jpg',
          thumb: 'sources/thumbs/powell-rice-1852-al-marriage.jpg',
          title: 'Seymour H. Powell & Josephine Rice — 1852 Lowndes County, AL Marriage',
          year: 1852,
          type: 'marriage',
          citation: 'Alabama County Marriage Records, Lowndes County (Aug. 24, 1852)',
          notes: 'Proves exact marriage date Aug. 24, 1852 in Lowndes County, AL (settling earlier 1852 vs. 1853 uncertainty).'
        },
        {
          file: 'sources/seymour-powell-1870-census.jpg',
          thumb: 'sources/thumbs/seymour-powell-1870-census.jpg',
          title: 'Seymour H. & Josephine Powell with Benjamin (11) — 1870 Census (Lowndesboro)',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama',
          notes: 'Confirms 11-year-old son “Benjamen” in Seymour H. & Josephine Powell’s Lowndesboro household.'
        },
        {
          file: 'sources/seymour-powell-1900-census.jpg',
          thumb: 'sources/thumbs/seymour-powell-1900-census.jpg',
          title: 'Seymour H. & Josephine Powell — 1900 U.S. Census (Lowndesboro, AL)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama',
          notes: 'The census records eight births and seven surviving children.'
        },
        {
          file: 'sources/seymour-h-powell-1902-advertiser-obit.jpg',
          thumb: 'sources/thumbs/seymour-h-powell-1902-advertiser-obit.jpg',
          title: '"Death of Mr. Powell — Venerable Citizen of Lowndes County" — Mar. 18, 1902 Montgomery Advertiser',
          year: 1902,
          type: 'newspaper',
          citation: 'The Montgomery Advertiser, Tuesday, March 18, 1902, p. 5 (Newspapers.com)',
          notes: 'Confirms Mar. 16, 1902 death at Lowndesboro, 1817 Oglethorpe Co. GA birth, 1819 arrival in Alabama, widow, five sons & two daughters (incl. Gaston Powell & Mrs. Arthur Tyson of Montgomery), and Methodist funeral.'
        }
      ],
      chartNotes: 'Mar. 18, 1902 Montgomery Advertiser obituary corroborates Oglethorpe Co. GA birth (1817), 1819 migration to Lowndesboro, Mar. 16, 1902 death, and son Gaston Powell (brother of Benjamin Shelley Powell); keep separate from Seymour Powell Jr. via Lowndes probate.',
      sources: [
        { label: 'The Montgomery Advertiser — Seymour Powell Obituary (Mar. 18, 1902, p. 5 via Newspapers.com)', url: 'https://www.newspapers.com/image/412297890/' },
        { label: '1852 Lowndes Co. Marriage & 1860, 1870, 1880, 1900 Lowndes Co. Censuses', url: 'https://www.ancestry.com/' },
        { label: 'Lowndes County, AL Probate — Estate of Slaughter Cowling (1837/38)', url: 'https://www.familysearch.org/' },
        { label: 'Oakview Cemetery, Lowndesboro, AL Gravestone (1817–1902)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'josephine-judson-rice',
      name: 'Josephine Judson (Rice) Powell',
      maidenName: 'Rice',
      dates: 'June 1833 – Jan. 3, 1909',
      birthYear: 1833,
      deathYear: 1909,
      birthPlace: 'Prattville, Autauga County, Alabama',
      deathPlace: 'Lowndesboro, AL',
      branch: 'powell',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Josephine Rice in the 1852 Lowndes County marriage record',
      summary: 'The 1900 census reports June 1833 and eight children born, seven living. A handwritten obituary abstract names Rev. William Rice and Charlotte Huddleston. It reports death on January 3, 1909.',
      tidbits: [
        {
          title: '1852 Marriage & 1860–1900 Lowndesboro Family Records',
          text: 'Married Seymour H. Powell on Aug. 24, 1852 (Lowndes Co. p. 138); enumerated across 1860 (J. J. Powell 27 with W. S. 7 & infant B. S. 7/12), 1870 (Josephine J. 37 with William S. 17 & Benjamen 11), and 1900 (b. June 1833 AL, married 48 yrs, 8 born, 7 living).',
          confidence: 'verified'
        },
        {
          title: 'Feb. 18, 1909 Alabama Christian Advocate Obituary Abstract',
          text: 'A handwritten archival abstract of the Feb. 18, 1909 Alabama Christian Advocate names her parents as Rev. William Rice & first wife Charlotte Huddleston, records birth near Prattville in June 1833 (day left blank), marriage Aug. 24, 1852, death Jan. 3, 1909 in Lowndesboro, and 7 surviving children.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/powell-rice-1852-al-marriage.jpg',
          thumb: 'sources/thumbs/powell-rice-1852-al-marriage.jpg',
          title: 'Seymour H. Powell & Josephine Rice — 1852 Lowndes County, AL Marriage',
          year: 1852,
          type: 'marriage',
          citation: 'Alabama County Marriage Records, Lowndes County (Aug. 24, 1852)',
          notes: 'Proves exact marriage date Aug. 24, 1852 in Lowndes County, AL.'
        },
        {
          file: 'sources/seymour-powell-1860-census.jpg',
          thumb: 'sources/thumbs/seymour-powell-1860-census.jpg',
          title: 'J. J. and infant B. S. — 1860 Lowndes County continuation',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Lowndes County, Alabama',
          notes: 'The initials could represent Josephine and Benjamin. Compare the running household with the preceding page.'
        },
        {
          file: 'sources/seymour-powell-1870-census.jpg',
          thumb: 'sources/thumbs/seymour-powell-1870-census.jpg',
          title: 'Seymour H. & Josephine Powell with Benjamin (11) — 1870 Census (Lowndesboro)',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama',
          notes: 'Lists Josephine Powell with 11-year-old son Benjamen in Lowndesboro.'
        },
        {
          file: 'sources/seymour-powell-1900-census.jpg',
          thumb: 'sources/thumbs/seymour-powell-1900-census.jpg',
          title: 'Seymour H. & Josephine Powell — 1900 U.S. Census (Lowndesboro, AL)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama',
          notes: 'The census records eight births and seven surviving children.'
        },
        {
          file: 'sources/josephine-rice-powell-1909-advocate-abstract.jpg',
          thumb: 'sources/thumbs/josephine-rice-powell-1909-advocate-abstract.jpg',
          title: 'Josephine Judson (Rice) Powell — Feb. 18, 1909 Alabama Christian Advocate Abstract',
          year: 1909,
          type: 'newspaper',
          citation: 'Alabama Christian Advocate, Feb. 18, 1909 (FamilySearch ARK)',
          notes: 'The handwritten abstract reports a birth near Prattville in June 1833 with the day left blank.'
        }
      ],
      chartNotes: 'The day of birth is blank in the abstract. Check the complete Alabama Christian Advocate notice and the original Rice family entries.',
      sources: [
        { label: 'Alabama Christian Advocate Abstract (Feb. 18, 1909, FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-C3SH-W367-6' },
        { label: '1852 Lowndes Co. Marriage & 1860, 1870, 1880, 1900 Lowndes Co. Censuses', url: 'https://www.ancestry.com/' },
        { label: 'Oakview Cemetery, Lowndesboro, AL Memorial (1833–1909)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'james-kast-whitman-sr',
      name: 'James Kast Whitman Sr.',
      dates: 'Dec. 13, 1813 – Mar. 23, 1880',
      birthYear: 1813,
      deathYear: 1880,
      birthPlace: 'Halifax, Virginia',
      deathPlace: 'Lowndesboro, AL',
      branch: 'powell',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Halifax, VA–born father of Mary "Mamie" Whitman Powell; preserved Salem apothecary Sarah Kast’s surname in Alabama',
      summary:
        'Born December 13, 1813 in Halifax, Virginia (confirmed on daughter Mamie’s 1942 Alabama death record) to New England transplant Daniel Whitman (of Stow, Massachusetts) and Sarah Kast (of Salem, Massachusetts). Preserved his mother’s distinctive colonial surname as his middle name and settled in Lowndesboro, Alabama. Married Mary Brown McCall of Camden, South Carolina; parents of Mary "Mamie" Irving (Whitman) Powell.',
      tidbits: [
        {
          title: 'Preserving the Colonial Kast Surname (Birthplace Confirmed: Halifax, VA)',
          text: 'His middle name directly honors his mother Sarah (Kast) Whitman and maternal grandfather Dr. Philip Godfrid Kast, colonial Salem’s noted apothecary and merchant; Mamie’s 1942 Alabama death record specifies his birthplace as Halifax, Virginia.',
          confidence: 'strong-lead'
        },
        {
          title: 'North-to-South Migration Bridge',
          text: 'Born in Halifax, Virginia during his parents’ southward migration from Massachusetts and New Hampshire to Tennessee, before planting the Whitman line firmly in Lowndesboro, Alabama.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/mary-whitman-1860-census.jpg',
          thumb: 'sources/thumbs/mary-whitman-1860-census.jpg',
          title: 'Whitman household with M. B., age three — 1860 census',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Lowndes County, Alabama',
          notes: 'The child’s identification as Mamie needs another record.'
        },
        {
          file: 'sources/james-kast-whitman-1880-greenville-obit.jpg',
          thumb: 'sources/thumbs/james-kast-whitman-1880-greenville-obit.jpg',
          title: 'James K. Whitman Death Notice (Lowndesboro) — Apr. 1, 1880 Greenville Advocate',
          year: 1880,
          type: 'newspaper',
          citation: 'The Greenville Advocate (Greenville, AL), Thursday, April 1, 1880, p. 3 (Newspapers.com)',
          notes: 'Lowndes County News brief: "Mr. James K. Whitman died at Lowndesboro last week, aged 68" (corroborating late-March 1880 death in Lowndesboro; prints age 68 vs. Dec. 1813 birth).'
        }
      ],
      sources: [
        { label: 'The Greenville Advocate — Lowndes County News Death Brief (Apr. 1, 1880, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/244614479/' },
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman of Weymouth, Mass. (1889)', url: 'https://archive.org/' },
        { label: 'Lowndes County, AL 1860 Census & Mamie Powell 1942 AL Death Record', url: 'https://www.ancestry.com/' }
      ],
      chartNotes: 'The Apr. 1, 1880 Greenville Advocate confirms James K. Whitman died at Lowndesboro in late March 1880 (printing age 68 vs. 1813 birth). The 1860 schedule supplies initials and no relationships; verify parentage and children via probate distribution.',
    },

    {
      id: 'mary-brown-mccall',
      name: 'Mary Brown (McCall) Whitman',
      maidenName: 'McCall',
      dates: 'Jan. 15, 1818 – Mar. 15, 1874',
      birthYear: 1818,
      deathYear: 1874,
      birthPlace: 'Camden, Kershaw Co., SC',
      deathPlace: 'Lowndesboro, AL',
      branch: 'powell',
      generation: 5,
      status: 'strong-lead',
      tagline: 'South Carolina–born wife of James Kast Whitman Sr. & grandmother of Bishop Noble Cilley Powell',
      summary:
        'Born January 15, 1818 in Camden, Kershaw County, South Carolina (corroborated on daughter Mamie’s 1942 Alabama death record) to Hugh McCall and Mary Brown. Married James Kast Whitman Sr. and settled in Lowndesboro, Alabama, appearing with 3-year-old daughter Mary "Mamie" Irving (Whitman) Powell in the 1860 Lowndes County Census.',
      tidbits: [
        {
          title: 'Camden, South Carolina Roots & 1860 Lowndes County Census',
          text: 'Daughter of Hugh McCall and Mary Brown of historic Camden, Kershaw County, South Carolina (confirmed as Camden, SC on Mamie’s 1942 death record), linking Scots-Irish Carolina stock with the Massachusetts Whitman–Kast lineage in Alabama.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/mary-whitman-1860-census.jpg',
          thumb: 'sources/thumbs/mary-whitman-1860-census.jpg',
          title: 'Whitman household with M. B., age three — 1860 census',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Lowndes County, Alabama',
          notes: 'The child’s identification as Mamie needs another record.'
        }
      ],
      sources: [
        { label: '1860 Lowndes County, AL Census & Mamie Powell 1942 AL Death Record', url: 'https://www.ancestry.com/' },
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman (1889)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The 1860 schedule supplies initials and no relationships. Verify the identification with a marriage record and probate distribution.',
    },

    {
      id: 'charles-bradley-rustin',
      name: 'Charles Bradley Rustin',
      nicknames: ['Capt. Rustin'],
      dates: 'Mar. 29, 1836 – July 18, 1900',
      birthYear: 1836,
      deathYear: 1900,
      birthPlace: 'Wallingford, VT',
      deathPlace: 'Alaska (Cape Nome; buried Forest Lawn, Omaha)',
      branch: 'rustin',
      generation: 5,
      status: 'verified',
      tagline: 'Charles B. Rustin of Omaha, reported dead in Nome on July 18, 1900',
      summary:
        'The 1880 Omaha household includes Charles, Mary and sons Henry, Fred and Wilkins. The Omaha Daily Bee reported that Charles died of pneumonia in Nome on July 18, 1900. The saved 1900 Omaha schedule is a continuation and does not show Charles.',
      tidbits: [
        {
          title: 'Builder of Omaha Industry (ASARCO, Tramways & White Lead)',
          text: 'Co-founded and directed major pillars of Omaha’s industrial boom, including the Omaha Smelting & Refining Co. (later merged into the American Smelting and Refining Company / ASARCO), the Omaha Cable Tramway Co., and the Omaha White Lead Co.',
          confidence: 'strong-lead'
        },
        {
          title: 'Civil War Service on the Iowa Frontier (1862–63)',
          text: 'Commissioned 1st Lieutenant of Company E, Iowa Northern Border Brigade (1862–63), protecting northwestern Iowa settlements during the Civil War; later widely known in Nebraska by the honorific "Capt. C. B. Rustin."',
          confidence: 'strong-lead'
        },
        {
          title: '“Back From Frozen North” — Died of Pneumonia in Nome City (July 18, 1900)',
          text: 'The Omaha Daily Bee (Aug. 6, 1900, p. 1) recounted his dramatic final voyage: sailing north in May 1900 as adviser to three Omaha prospectors (John Coad, Ned French, and A. K. Lipe), quarantined 8–10 days offshore during a smallpox scare, trekking to Anvil Creek for mining claims, falling ill July 13, and dying of pneumonia July 18 in Nome City before his three companions escorted his embalmed remains home to 205 S. 37th St., Omaha (Forest Lawn Cemetery).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/charles-rustin-1880-census.jpg',
          thumb: 'sources/thumbs/charles-rustin-1880-census.jpg',
          title: 'Charles B. & Mary Rustin with Fred (10) — 1880 U.S. Census (Omaha, NE)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'The mother is entered as Sarah, 79. Confirm her maiden name independently.'
        },
        {
          file: 'sources/rustin-how-1898-ma-marriage.jpg',
          thumb: 'sources/thumbs/rustin-how-1898-ma-marriage.jpg',
          title: 'Dr. Frederick Rustin & Grace F. How — 1898 Haverhill, MA Marriage Register',
          year: 1898,
          type: 'marriage',
          citation: 'Massachusetts Marriage Register, Haverhill, Essex County (June 14, 1898)',
          notes: 'Names Charles B. Rustin and Mary W. Wilkins as parents of groom Dr. Frederick Rustin.'
        },
        {
          file: 'sources/charles-rustin-1900-nome-alaska.jpg',
          thumb: 'sources/thumbs/charles-rustin-1900-nome-alaska.jpg',
          title: '“Back From Frozen North” — Capt. Charles B. Rustin Dies in Nome Gold Rush (Aug. 6, 1900)',
          year: 1900,
          type: 'newspaper',
          citation: 'The Omaha Daily Bee, Aug. 6, 1900, Front Page (p. 1)',
          notes: 'The article describes the return from Nome and attributes the account of the illness to Mr. French.'
        },
        {
          file: 'sources/frederick-rustin-1908-three-brothers.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-three-brothers.jpg',
          title: '“Last of Three Brothers to Meet Untimely Death” — Sept. 2, 1908 Omaha Daily News',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Sept. 2, 1908, p. 1',
          notes: 'Summarizes the passing of Col./Capt. C. B. Rustin in Alaska and all three of his sons (Henry, Wilkins, and Frederick).'
        }
      ],
      sources: [
        { label: '1880 & 1900 Omaha Censuses & 1898 Haverhill, MA Marriage Register', url: 'https://www.ancestry.com/' },
        { label: 'Roster and Record of Iowa Soldiers in the War of the Rebellion (Northern Border Brigade)', url: 'https://archive.org/' },
        { label: 'Omaha World-Herald / Omaha Daily Bee Obituary (July 1900) & Forest Lawn Cemetery', url: 'https://chroniclingamerica.loc.gov/' },
        { label: 'Arthur C. Wakeley, Omaha: The Gate City and Douglas County, Nebraska (1917)', url: 'https://archive.org/' }
      ]
    },

    {
      id: 'mary-elizabeth-wilkins',
      name: 'Mary Elizabeth (Wilkins) Rustin',
      maidenName: 'Wilkins',
      dates: 'Feb. 4, 1835 – Aug. 3, 1922',
      birthYear: 1835,
      deathYear: 1922,
      birthPlace: 'West Union, OH',
      deathPlace: 'Omaha, NE',
      branch: 'rustin',
      generation: 5,
      status: 'conflict',
      tagline: 'Mary W. Wilkins on Frederick’s marriage return',
      summary: 'The 1880 household lists Mary at 44. The 1900 schedule records February 1836, age 64, and the 1910 schedule gives age 75.',
      tidbits: [
        {
          title: 'Omaha Matriarch Across Three Censuses & Birth-Year Conflict (1835 vs. 1836)',
          text: 'Named “Mary W. (Wilkins)” on son Dr. Frederick Rustin’s 1898 Haverhill marriage register; enumerated in Omaha in 1880 (44), 1900 (recorded as Feb. 1836, age 64 — conflicting by one year with the reported Feb. 4, 1835 birth date), and 1910 (age 75, living with widowed daughter-in-law Grace and granddaughters Jennette and Mary).',
          confidence: 'conflict'
        },
        {
          title: 'Frontier Teacher Lead (Sioux City 1857 & Blue Book of Nebraska Women)',
          text: 'Regional histories and the 1916 Blue Book of Nebraska Women credit Ohio-born Mary Elizabeth Wilkins with a 27-day 1857 Missouri River steamboat passage to open Sioux City’s first school before marrying Charles Bradley Rustin.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/charles-rustin-1880-census.jpg',
          thumb: 'sources/thumbs/charles-rustin-1880-census.jpg',
          title: 'Charles B. & Mary Rustin with Fred (10) — 1880 U.S. Census (Omaha, NE)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'The mother is entered as Sarah, 79. Confirm her maiden name independently.'
        },
        {
          file: 'sources/rustin-how-1898-ma-marriage.jpg',
          thumb: 'sources/thumbs/rustin-how-1898-ma-marriage.jpg',
          title: 'Dr. Frederick Rustin & Grace F. How — 1898 Haverhill, MA Marriage Register',
          year: 1898,
          type: 'marriage',
          citation: 'Massachusetts Marriage Register, Haverhill, Essex County (June 14, 1898)',
          notes: 'Records Mary W. Wilkins as mother of Dr. Frederick Rustin.'
        },
        {
          file: 'sources/frederick-rustin-1900-census.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1900-census.jpg',
          title: 'Rustin household continuation — 1900 Omaha census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'Page begins mid-household. Frederick and Henry’s listed occupations conflict with other records.'
        },
        {
          file: 'sources/grace-rustin-1910-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1910-census.jpg',
          title: 'Mary W. & Widowed Grace Rustin with Mary (9) — 1910 Census (Omaha, NE)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Omaha, Douglas County, Nebraska',
          notes: 'Jennette’s birthplace reads Connecticut. Compare the 1900 return.'
        },
        {
          file: 'sources/charles-rustin-1900-nome-alaska.jpg',
          thumb: 'sources/thumbs/charles-rustin-1900-nome-alaska.jpg',
          title: '“Back From Frozen North” — Return of Capt. Charles B. Rustin’s Remains (Aug. 6, 1900)',
          year: 1900,
          type: 'newspaper',
          citation: 'The Omaha Daily Bee, Aug. 6, 1900, Front Page (p. 1)',
          notes: 'The article describes the return from Nome and attributes the account of the illness to Mr. French.'
        },
        {
          file: 'sources/frederick-rustin-1908-three-brothers.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-three-brothers.jpg',
          title: '“Last of Three Brothers to Meet Untimely Death” — Sept. 2, 1908 Omaha Daily News',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily News, Sept. 2, 1908, p. 1',
          notes: 'Names Mrs. C. B. Rustin and daughter Mrs. J. M. McIntosh as surviving mother and sister after the deaths of all three Rustin sons.'
        }
      ],
      sources: [
        { label: '1880, 1900 & 1910 Omaha Censuses & 1898 Haverhill, MA Marriage Register', url: 'https://www.ancestry.com/' },
        { label: 'Winona Evans Reeves, The Blue Book of Nebraska Women (1916)', url: 'https://archive.org/' },
        { label: 'Sioux City Public Museum — Early Pioneer Schools History', url: 'https://www.siouxcitymuseum.org/' }
      ],
      chartNotes: 'Check the Ohio birth entry or a family register for the reported 1835 date.',
    },

    {
      id: 'george-calvin-how',
      name: 'George Calvin How',
      dates: 'July 13, 1846 – Dec. 14, 1912',
      birthYear: 1846,
      deathYear: 1912,
      birthPlace: 'Haverhill, MA',
      deathPlace: 'Haverhill, MA',
      branch: 'rustin',
      generation: 5,
      status: 'verified',
      tagline: '40-year Haverhill, MA shoe manufacturer (Main St.) & father of Grace Frances (How) Rustin',
      summary: 'Veteran Haverhill, Massachusetts shoe manufacturer for 40 years (verified by his Dec. 14, 1912 Boston Globe obituary, which spells the surname "Howe" and reports his sudden death at his Main Street residence after returning from a New York business trip). Named George C. How on daughter Grace’s 1898 Haverhill marriage register and 1943 Charlottesville death certificate.',
      tidbits: [
        {
          title: 'Dec. 14, 1912 Boston Globe Obituary: 40 Years in Haverhill Shoe Manufacturing',
          text: 'The Dec. 14, 1912 Boston Globe ("Death of George C. Howe", p. 3) identifies him as one of Haverhill’s oldest active shoe manufacturers (40 years in the business), taken ill at his Main St. home after returning from a New York business trip and dying 10 hours later.',
          confidence: 'verified'
        },
        {
          title: 'Father of Grace Frances (How) Rustin in 1898 & 1943 Primary Records',
          text: 'Named “George C. How” on daughter Grace’s June 14, 1898 Haverhill marriage register (#195) and again as “George C. How” (birthplace Haverhill, Massachusetts) on Grace’s Jan. 12, 1943 Charlottesville death certificate. (An unrelated 1880 census page formerly linked here has been quarantined.)',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/rustin-how-1898-ma-marriage.jpg',
          thumb: 'sources/thumbs/rustin-how-1898-ma-marriage.jpg',
          title: 'Dr. Frederick Rustin & Grace F. How — 1898 Haverhill, MA Marriage Register',
          year: 1898,
          type: 'marriage',
          citation: 'Massachusetts Marriage Register, Haverhill, Essex County (June 14, 1898)',
          notes: 'Names George C. How and Frances (Seeley) as parents of bride Grace F. How.'
        },
        {
          file: 'sources/george-calvin-how-1912-globe-obit.jpg',
          thumb: 'sources/thumbs/george-calvin-how-1912-globe-obit.jpg',
          title: '"Death of George C. Howe [How]" (40-Year Haverhill Shoe Manufacturer) — Dec. 14, 1912 Boston Globe',
          year: 1912,
          type: 'newspaper',
          citation: 'The Boston Globe, Saturday, December 14, 1912, p. 3 (Newspapers.com)',
          notes: 'Confirms Dec. 14, 1912 death at Main St., Haverhill and 40-year career as a Haverhill shoe manufacturer (prints surname as "Howe").'
        },
        {
          file: 'sources/grace-rustin-1943-va-death-cert.jpg',
          thumb: 'sources/thumbs/grace-rustin-1943-va-death-cert.jpg',
          title: 'Grace How Rustin — 1943 VA Certificate of Death (Names Parents)',
          year: 1943,
          type: 'death',
          citation: 'Virginia Certificate of Death (Charlottesville, VA, Jan. 12, 1943)',
          notes: 'Corroborates George C. How (born Haverhill, Massachusetts) & Frances Seeley (born Farmington, Connecticut) as parents of Grace How Rustin.'
        }
      ],
      sources: [
        { label: 'The Boston Globe — Death of George C. How(e) (Dec. 14, 1912, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/430647847/' },
        { label: '1898 MA Marriage Register & 1943 VA Death Cert', url: 'https://www.ancestry.com/' },
        { label: 'Massachusetts Vital Records (Haverhill Births 1846 & Deaths 1912)', url: 'https://www.familysearch.org/' },
        { label: 'Daniel Wait Howe, Howe Genealogies (1929)', url: 'https://archive.org/' }
      ],
      chartNotes: 'Dec. 14, 1912 Boston Globe obituary confirms death date, Main St. Haverhill residence, and 40-year shoe-manufacturing career (spelling "Howe"). Confirm George’s parents from his own marriage return.',
    },

    {
      id: 'frances-hooker-seeley',
      name: 'Frances Hooker (Seeley) How',
      maidenName: 'Seeley',
      dates: 'Aug. 31, 1846 – Jan. 1, 1913',
      birthYear: 1846,
      deathYear: 1913,
      birthPlace: 'Farmington, Connecticut',
      deathPlace: 'Haverhill, MA',
      branch: 'rustin',
      generation: 5,
      status: 'verified',
      tagline: 'Daughter of Rev. Raymond H. Seeley & widow of George C. How; died Jan. 1, 1913 in Haverhill',
      summary: 'Born in Farmington, Connecticut (per daughter Grace’s 1943 death certificate) and married Haverhill shoe manufacturer George Calvin How. Her January 1, 1913 Boston Globe obituary confirms her death at the Main Street home just over two weeks after her husband, explicitly identifying "Mrs. Frances H. How" as daughter of the late Rev. Raymond H. Seeley (pastor of North Congregational Church) and mother of two daughters — Mrs. [Grace, misprinted Mary] Rustin of Omaha (then living in Paris) and Mrs. Albert Douglas of Columbia, S.C.',
      tidbits: [
        {
          title: 'Jan. 1, 1913 Boston Globe Obituary Proves Paternity of Rev. Raymond H. Seeley',
          text: 'The Jan. 1, 1913 Boston Globe ("Mrs. George C. How Dead", p. 4) directly links Mrs. Frances H. How (widow of George C. How, died Main St. after 10 hours’ illness of heart trouble) as daughter of the late Rev. Raymond H. Seeley of North Congregational Church, survived by daughters Mrs. [Grace, misprinted Mary] Rustin of Omaha (then residing in Paris) and Mrs. Albert Douglas of Columbia, S.C.',
          confidence: 'verified'
        },
        {
          title: 'Named on Grace’s 1898 Marriage & 1943 Death Certificate (Farmington, CT)',
          text: 'Recorded as “Frances (Seeley)” on daughter Grace’s June 14, 1898 Haverhill marriage register (#195) and as “Frances Seeley” (birthplace Farmington, Connecticut) on Grace’s Jan. 12, 1943 Virginia death certificate.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/rustin-how-1898-ma-marriage.jpg',
          thumb: 'sources/thumbs/rustin-how-1898-ma-marriage.jpg',
          title: 'Dr. Frederick Rustin & Grace F. How — 1898 Haverhill, MA Marriage Register',
          year: 1898,
          type: 'marriage',
          citation: 'Massachusetts Marriage Register, Haverhill, Essex County (June 14, 1898)',
          notes: 'Confirms Frances (Seeley) as mother of bride Grace F. How.'
        },
        {
          file: 'sources/frances-hooker-seeley-1913-globe-obit.jpg',
          thumb: 'sources/thumbs/frances-hooker-seeley-1913-globe-obit.jpg',
          title: '"Mrs. George C. How Dead" (Dau. of Rev. Raymond H. Seeley) — Jan. 1, 1913 Boston Globe',
          year: 1913,
          type: 'newspaper',
          citation: 'The Boston Globe, Wednesday, January 1, 1913, p. 4 (Newspapers.com)',
          notes: 'Proves Mrs. Frances H. How (d. Jan. 1, 1913 at Main St., Haverhill) was daughter of the late Rev. Raymond H. Seeley; notes daughter Mrs. [Grace, misprinted Mary] Rustin of Omaha was then living in Paris.'
        },
        {
          file: 'sources/grace-rustin-1943-va-death-cert.jpg',
          thumb: 'sources/thumbs/grace-rustin-1943-va-death-cert.jpg',
          title: 'Grace How Rustin — 1943 VA Certificate of Death (Names Parents)',
          year: 1943,
          type: 'death',
          citation: 'Virginia Certificate of Death (Charlottesville, VA, Jan. 12, 1943)',
          notes: 'Names Frances Seeley (born Farmington, Connecticut) as mother of Grace How Rustin.'
        }
      ],
      sources: [
        { label: 'The Boston Globe — Mrs. George C. How Obituary (Jan. 1, 1913, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/430621758/' },
        { label: '1898 MA Marriage Register & 1943 VA Death Cert', url: 'https://www.ancestry.com/' },
        { label: 'Calvin Duvall Cowles, Genealogy of the Cowles Families in America (1929)', url: 'https://archive.org/' },
        { label: 'Massachusetts Vital Records (Deaths 1913)', url: 'https://www.familysearch.org/' }
      ],
      chartNotes: 'Jan. 1, 1913 Boston Globe obituary directly confirms middle initial H., Jan. 1, 1913 death in Haverhill, and paternity of Rev. Raymond H. Seeley; obtain the How–Seeley marriage return and Farmington birth entry to verify full middle name "Hooker" and maternal link to Catharine Cowles.',
    },

    // -----------------------------------------------------------------------
    // GENERATION 6 — LOWNDES CO. CLERK, REV. RICE, WHITMAN–KAST, VERMONT RUSTIN & PARIS PASTOR (10 people)
    // -----------------------------------------------------------------------
    {
      id: 'rev-william-rice',
      name: 'Rev. William Rice',
      dates: 'fl. 1833 (Autauga Co., AL)',
      birthPlace: 'Alabama / Southern States',
      branch: 'powell',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Pioneer Alabama Baptist minister (Prattville / Autauga Co.) & great-grandfather of Bishop Noble Cilley Powell',
      summary:
        'The 1909 obituary abstract identifies Josephine Judson Powell’s parents as Rev. William Rice and his first wife Charlotte Huddleston. Obtain the original notice and a contemporary birth or baptism entry.',
      tidbits: [
        {
          title: 'Parents in the 1909 obituary abstract',
          text: 'Josephine Judson (Rice) Powell’s Feb. 18, 1909 obituary abstract in the Alabama Christian Advocate explicitly identifies her as daughter of Rev. William Rice and his first wife Charlotte Huddleston, born near Prattville, Autauga County, Alabama.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/josephine-rice-powell-1909-advocate-abstract.jpg',
          thumb: 'sources/thumbs/josephine-rice-powell-1909-advocate-abstract.jpg',
          title: 'Josephine Judson (Rice) Powell — Feb. 18, 1909 Alabama Christian Advocate Abstract',
          year: 1909,
          type: 'newspaper',
          citation: 'Alabama Christian Advocate, Feb. 18, 1909 (FamilySearch ARK)',
          notes: 'Names Rev. William Rice and first wife Charlotte Huddleston as parents of Josephine Judson (Rice) Powell (b. June 1833 near Prattville, Autauga Co., AL).'
        }
      ],
      sources: [
        { label: 'Alabama Christian Advocate Abstract (Feb. 18, 1909, FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-C3SH-W367-6' }
      ],
      chartNotes: 'The derivative obituary abstract identifies the couple. Check the original notice and a marriage or probate file before extending either line.',
    },

    {
      id: 'charlotte-huddleston-rice',
      name: 'Charlotte (Huddleston) Rice',
      maidenName: 'Huddleston',
      dates: 'fl. 1833 (Autauga Co., AL)',
      birthPlace: 'Alabama / Southern States',
      branch: 'powell',
      generation: 6,
      status: 'strong-lead',
      tagline: 'First wife of Baptist minister Rev. William Rice & mother of Josephine Judson (Rice) Powell',
      summary:
        'The abstract of Josephine Judson Powell’s 1909 obituary identifies Charlotte Huddleston as her mother and as Rev. William Rice’s first wife. Check the original notice against a marriage entry.',
      tidbits: [
        {
          title: 'Documented in 1909 Alabama Christian Advocate',
          text: 'Named explicitly as the first wife of Rev. William Rice and mother of Josephine Judson (Rice) Powell in the Feb. 18, 1909 Alabama Christian Advocate obituary abstract.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/josephine-rice-powell-1909-advocate-abstract.jpg',
          thumb: 'sources/thumbs/josephine-rice-powell-1909-advocate-abstract.jpg',
          title: 'Josephine Judson (Rice) Powell — Feb. 18, 1909 Alabama Christian Advocate Abstract',
          year: 1909,
          type: 'newspaper',
          citation: 'Alabama Christian Advocate, Feb. 18, 1909 (FamilySearch ARK)',
          notes: 'Identifies Charlotte Huddleston (1st wife of Rev. William Rice) as mother of Josephine Judson (Rice) Powell.'
        }
      ],
      sources: [
        { label: 'Alabama Christian Advocate Abstract (Feb. 18, 1909, FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-C3SH-W367-6' }
      ],
      chartNotes: 'The derivative obituary abstract identifies the couple. Check the original notice and a marriage or probate file before extending either line.',
    },
    {
      id: 'seymour-powell-jr',
      name: 'Seymour Powell Jr.',
      dates: 'fl. 1814–1838',
      birthPlace: 'Virginia / Oglethorpe Co., GA',
      deathPlace: 'Lowndes County, AL',
      branch: 'powell',
      generation: 6,
      status: 'strong-lead',
      tagline: 'First Clerk of the Circuit Court of Lowndes County, AL (1830–31) who recorded the 1831 Hayneville town deed',
      summary:
        'Proposed family history pending verification. Son of Seymour Powell Sr. (named in his 1816/1818 Oglethorpe County, Georgia will). Married Martha Ursula Cowling on October 1, 1814 in Oglethorpe County, Georgia, before pioneering west to Alabama’s Black Belt. Upon the creation of Lowndes County in 1830, Seymour Powell Jr. became its very first Clerk of the Circuit Court (1830–31) and officially recorded the foundational 1831 Hayneville town square deed. Father of seven children—including Seymour H. Powell and Confederate soldier Josiah Whittaker Powell—Reported in Slaughter Cowling’s 1837/38 will.',
      tidbits: [
        {
          title: 'First Circuit Court Clerk of Lowndes County, Alabama (1830–31)',
          text: 'Helped organize Lowndes County’s earliest judicial administration and officially recorded the landmark 1831 Hayneville town square deed when the county seat was established.',
          confidence: 'strong-lead'
        },
        {
          title: 'October 1, 1814 Oglethorpe County Marriage & Alabama Migration',
          text: 'Married Martha Ursula Cowling in Oglethorpe County, Georgia on October 1, 1814; named in father Seymour Powell Sr.’s 1816/1818 Oglethorpe will before moving his family into newly opened Lowndes County, Alabama.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'The proposed link to Seymour H. Powell lacks a local primary record. Compare the Oglethorpe and Lowndes estate files, including the Cowling distribution. Distinguish each Seymour by spouse, residence and heirs.',
      sources: [
        { label: 'Oglethorpe County, GA Marriage & Will Records (1814, 1816–18)', url: 'https://www.familysearch.org/' },
        { label: 'Lowndes County, AL Deed Book A (1831 Hayneville Town Square Deed)', url: 'https://archives.alabama.gov/' }
      ]
    },

    {
      id: 'martha-ursula-cowling',
      name: 'Martha Ursula (Cowling) Powell',
      maidenName: 'Cowling',
      dates: 'fl. 1814–1838',
      birthPlace: 'Georgia / Virginia',
      deathPlace: 'Lowndes County, AL',
      branch: 'powell',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Daughter of Slaughter Cowling (1837/38 will proves 7 children); colonial Isle of Wight/Nansemond VA Cowling roots',
      summary:
        'Proposed family history pending verification. Daughter of Slaughter Cowling, descending from colonial Cowling families of Isle of Wight and Nansemond Counties, Virginia. Married Seymour Powell Jr. on October 1, 1814 in Oglethorpe County, Georgia, and moved with him to Lowndes County, Alabama. Her father Slaughter Cowling’s 1837/38 Lowndes County will provides ironclad genealogical proof naming her seven children, including Seymour H. Powell and CSA soldier Josiah Whittaker Powell.',
      tidbits: [
        {
          title: 'Locate Slaughter Cowling’s 1837–38 estate file',
          text: 'Her father’s Lowndes County estate settlement explicitly enumerates her seven Powell children—including Seymour H. Powell and Josiah Whittaker Powell—making the Cowling probate the keystone proof for this generation.',
          confidence: 'strong-lead'
        },
        {
          title: 'Tidewater Virginia Cowling Ancestry',
          text: 'The Cowling line traces from Georgia and Alabama back to early colonial planters of Isle of Wight and Nansemond Counties, Virginia.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'The proposed link to Seymour H. Powell lacks a local primary record. Compare the Oglethorpe and Lowndes estate files, including the Cowling distribution. Distinguish each Seymour by spouse, residence and heirs.',
      sources: [
        { label: 'Lowndes County, AL Probate — Will of Slaughter Cowling (1837/38)', url: 'https://www.familysearch.org/' },
        { label: 'Oglethorpe County, GA Marriage Book (Oct. 1, 1814)', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'daniel-whitman',
      name: 'Daniel Whitman',
      dates: 'Mar. 7, 1765 – Sept. 13, 1834',
      birthYear: 1765,
      deathYear: 1834,
      birthPlace: 'Stow, MA',
      deathPlace: 'Bedford County, TN',
      branch: 'powell',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Stow, Massachusetts native who wed Sarah Kast in New Hampshire & carried the Whitman line south to Tennessee',
      summary:
        'Proposed family history pending verification. Born March 7, 1765 in Stow, Massachusetts to Revolutionary War patriot Pvt. Zachariah Whitman II and Elizabeth Gates. Married Sarah Kast on May 6, 1792 in Henniker, New Hampshire. In a dramatic post-Revolutionary migration, Daniel and Sarah left New England, living in Virginia (where son James Kast Whitman Sr. was born in 1813) before settling in Bedford County, Tennessee, where Daniel died in 1834.',
      tidbits: [
        {
          title: 'Oct. 1, 1834 Nashville Death Notice ("Captain Daniel Whitman")',
          text: 'The October 1, 1834 National Banner and Daily Advertiser (Nashville, TN, p. 3) carries a brief contemporary death notice: "In Bedford county, Captain Daniel Whitman"—corroborating his September 1834 death in Bedford County, Tennessee and preserving his title Captain.',
          confidence: 'verified'
        },
        {
          title: 'Uniting Rebel & Loyalist Households (1792)',
          text: 'Son of Massachusetts Revolutionary War militia patriot Zachariah Whitman II, Daniel married Sarah Kast—daughter of Salem Loyalist apothecary Dr. Philip Godfrid Kast—in Henniker, New Hampshire on May 6, 1792, symbolically healing the Revolution’s divide within one family.',
          confidence: 'strong-lead'
        },
        {
          title: 'From Stow, Massachusetts to Bedford County, Tennessee',
          text: 'Carried the 1638 Weymouth Puritan Whitman line down the Appalachian corridor through Virginia to Middle Tennessee, setting the stage for his son’s move to Lowndesboro, Alabama.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/daniel-whitman-1834-nashville-obit.jpg',
          thumb: 'sources/thumbs/daniel-whitman-1834-nashville-obit.jpg',
          title: 'Captain Daniel Whitman (Bedford County, TN) — Oct. 1, 1834 National Banner & Daily Advertiser',
          year: 1834,
          type: 'newspaper',
          citation: 'National Banner and Daily Advertiser (Nashville, TN), Wednesday, October 1, 1834, p. 3 (Newspapers.com)',
          notes: 'Contemporary Tennessee death listing: "In Bedford county, Captain Daniel Whitman."'
        }
      ],
      sources: [
        { label: 'National Banner & Daily Advertiser — Capt. Daniel Whitman Notice (Oct. 1, 1834, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/603624843/' },
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman of Weymouth, Mass. (1889)', url: 'https://archive.org/' },
        { label: 'New Hampshire Marriage Records (Henniker, May 6, 1792)', url: 'https://www.familysearch.org/' }
      ],
      chartNotes: 'Oct. 1, 1834 Nashville notice corroborates Captain Daniel Whitman’s death in Bedford County, TN; the proposed link to James Kast Whitman Sr. still awaits probate distribution and town records.',
    },

    {
      id: 'sarah-kast',
      name: 'Sarah (Kast) Whitman',
      maidenName: 'Kast',
      dates: '1772 – 1863',
      birthYear: 1772,
      deathYear: 1863,
      birthPlace: 'Salem, MA',
      deathPlace: 'Tennessee or Alabama',
      branch: 'powell',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Salem-born daughter of Loyalist apothecary Dr. Philip Godfrid Kast; lived 91 years from colonial Salem to the Civil War',
      summary:
        'Proposed family history pending verification. Born in Salem, Massachusetts in 1772 to prominent apothecary Dr. Philip Godfrid Kast and Sarah McHard, just two years before her father’s famous "Sign of the Lion and Mortar" broadside and political departure from Salem. Raised in New Hampshire after her father’s 1781 fatal horse accident, she married Daniel Whitman in Henniker, New Hampshire on May 6, 1792 and accompanied him south to Virginia and Tennessee, living to age 91.',
      tidbits: [
        {
          title: 'A 91-Year Life Spanning Colonial Salem to the Civil War',
          text: 'Born under King George III in pre-Revolutionary Salem (1772) and lived until 1863—passing her rare surname Kast on to her son James Kast Whitman Sr.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman (1889)', url: 'https://archive.org/' },
        { label: 'Salem, Massachusetts Vital Records (Births, 1772)', url: 'https://ma-vitalrecords.org/' }
      ],
      chartNotes: 'The proposed link to James Kast Whitman Sr. lacks a local primary record. Check town births, marriage intentions and probate distributions for the couple and the named child.',
    },

    {
      id: 'james-rustin',
      name: 'James Rustin',
      dates: '1783 – June 17, 1848',
      birthYear: 1783,
      deathYear: 1848,
      deathPlace: 'Wallingford, VT',
      branch: 'rustin',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Wallingford, VT hatter & landowner (1848 Rutland Probate Court notice); proposed father of Capt. C. B. Rustin',
      summary:
        'Settled in Wallingford, Rutland County, Vermont, where a July 12, 1848 Rutland Weekly Herald probate notice (Special Probate Court, July 8, 1848, Judge Wm. Hall) documents "James Rustin, late of Wallingford, in said District, deceased intestate," with administrator Harvey Button petitioning to convey the 16-acre Hulett Lot and the north part of his house lot "with the hatter’s shop, barns and other buildings thereon." Married Sarah Louise Dickerman; father of Omaha industrialist Charles Bradley Rustin.',
      tidbits: [
        {
          title: 'July 12, 1848 Rutland Weekly Herald Probate Notice: Wallingford Hatter’s Shop',
          text: 'Special Probate Court notice of July 8, 1848 (published July 12, 1848, p. 3) establishes James Rustin, late of Wallingford, deceased intestate, with administrator Harvey Button conveying the 16-acre Hulett Lot and house lot with "the hatter’s shop, barns and other buildings thereon" to Abraham and Warren Adams of Ludlow, Vt.',
          confidence: 'verified'
        },
        {
          title: 'Wallingford, Vermont Origin of the Omaha Rustins',
          text: 'Anchored the Rustin surname in Rutland County, Vermont in the early 1800s before son Charles Bradley Rustin carried the name westward to Iowa, Omaha, and Cape Nome, Alaska.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/james-rustin-1848-rutland-probate.jpg',
          thumb: 'sources/thumbs/james-rustin-1848-rutland-probate.jpg',
          title: 'Estate of James Rustin (Wallingford Hatter’s Shop) — July 12, 1848 Rutland Weekly Herald',
          year: 1848,
          type: 'newspaper',
          citation: 'Rutland Weekly Herald (VT), Wednesday, July 12, 1848, p. 3 (Newspapers.com)',
          notes: 'Rutland District Probate Court notice (July 8, 1848) for James Rustin, late of Wallingford, deceased intestate, describing his 16-acre Hulett Lot and house lot with hatter’s shop, barns, and other buildings.'
        }
      ],
      sources: [
        { label: 'Rutland Weekly Herald — Estate of James Rustin Probate Notice (July 12, 1848, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/533693313/' },
        { label: 'Vermont Vital Records & Wallingford Cemetery Inscriptions (1848)', url: 'https://www.familysearch.org/' },
        { label: 'Edward Dwight Dickerman & George Sherwood Dickerman, Families of Dickerman Ancestry (1897)', url: 'https://archive.org/' }
      ],
      chartNotes: 'July 12, 1848 Rutland probate notice verifies his death intestate in Wallingford by July 8, 1848 and hatter’s shop property; verify his direct link to Charles Bradley Rustin via Rutland probate distribution and Wallingford town records.',
    },

    {
      id: 'sarah-louise-dickerman',
      name: 'Sarah Louise (Dickerman) Rustin',
      maidenName: 'Dickerman',
      dates: 'Dec. 3, 1801 – Mar. 9, 1890',
      birthYear: 1801,
      deathYear: 1890,
      birthPlace: 'Vermont',
      deathPlace: 'Omaha, NE',
      branch: 'rustin',
      generation: 6,
      status: 'verified',
      tagline: 'Mother of Capt. C. B. & Gilbert Rustin; died Mar. 9, 1890 at 1622 Harney St., Omaha, age 88',
      summary:
        'Born December 3, 1801 in Vermont (daughter of Simeon Dickerman and granddaughter of Revolutionary War officer Lt. Isaac Dickerman per Dickerman Ancestry) and married James Rustin of Wallingford, Vermont. Moved west to live with her son in Omaha, Nebraska (enumerated as 79-year-old mother Sarah in Charles B. Rustin’s 1880 household). Her March 10, 1890 Omaha Daily World-Herald front-page notice proves she died Sunday morning, March 9, 1890 at age 88 at Capt. C. B. Rustin’s home, 1622 Harney Street, having attended Omaha’s First Baptist Church regularly until a week before her death.',
      tidbits: [
        {
          title: 'Mar. 10, 1890 Omaha World-Herald Proves Omaha Death & Motherhood of Capt. C. B. Rustin',
          text: 'Front-page notice reports "Mrs. Sarah L. Rustin, mother of Captain C. B. Rustin and Gilbert Rustin, died yesterday morning [Mar. 9, 1890] at the captain’s residence, 1622 Harney street," age 88, regular attendee of First Baptist Church—correcting secondary claims of a Wallingford, VT death place and corroborating the 1880 Omaha census.',
          confidence: 'verified'
        },
        {
          title: 'Documented in Families of Dickerman Ancestry (1897)',
          text: 'Connects the Vermont–Omaha Rustin line to New Haven/Hamden’s colonial Dickerman family and Revolutionary War veteran Lt. Isaac Dickerman.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/sarah-louise-dickerman-1890-omaha-obit.jpg',
          thumb: 'sources/thumbs/sarah-louise-dickerman-1890-omaha-obit.jpg',
          title: 'Mrs. Sarah L. Rustin (Mother of Capt. C. B. & Gilbert Rustin) — Mar. 10, 1890 Omaha World-Herald',
          year: 1890,
          type: 'newspaper',
          citation: 'Omaha Daily World-Herald, Monday, March 10, 1890, p. 1 (Newspapers.com)',
          notes: 'Proves March 9, 1890 death at Capt. C. B. Rustin’s home (1622 Harney St., Omaha) at age 88, First Baptist Church membership, and motherhood of Capt. C. B. Rustin and Gilbert Rustin.'
        }
      ],
      sources: [
        { label: 'Omaha Daily World-Herald — Mrs. Sarah L. Rustin Death Notice (Mar. 10, 1890, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/857828444/' },
        { label: 'Families of Dickerman Ancestry (New Haven, 1897)', url: 'https://archive.org/' },
        { label: 'Vermont Vital Records & 1880 Omaha Federal Census', url: 'https://www.familysearch.org/' }
      ],
      chartNotes: 'Mar. 10, 1890 Omaha World-Herald directly proves her death in Omaha (correcting Wallingford, VT) and confirms her as mother of Capt. C. B. Rustin; check Vermont marriage/town records for maiden surname Dickerman.',
    },

    {
      id: 'raymond-hoyt-seeley',
      name: 'Rev. Raymond Hoyt Seeley, D.D.',
      dates: 'Feb. 19, 1812 – Sept. 7, 1885',
      birthYear: 1812,
      deathYear: 1885,
      birthPlace: 'South Norwalk, CT',
      deathPlace: 'Haverhill, MA',
      branch: 'rustin',
      generation: 6,
      status: 'verified',
      tagline: 'Founding pastor of North Church, Haverhill (1859–85), American Chapel in Paris & father of Frances H. How',
      summary:
        'Born February 19, 1812 in Norwalk, Connecticut, son of Rufus and Mary Seeley and direct descendant of early colonist Capt. Robert Seeley (confirmed by his Sept. 8, 1885 Boston Evening Transcript obituary). Educated at Yale, NYU, and Union Theological Seminary (D.D.); married Catharine Lucina Cowles of Farmington, CT (1843). Preached at North Congregational Church in Springfield, MA, served as pastor of the American Chapel in Paris (1858–60), and in 1859/60 became founding pastor of North Congregational Church in Haverhill, MA until his death on September 7, 1885. Confirmed father of Mrs. Frances H. How in her 1913 Boston Globe obituary.',
      tidbits: [
        {
          title: 'Sept. 8, 1885 Boston Evening Transcript Obituary: Norwalk Birth, Parents & Haverhill Pastorate',
          text: 'Reports the death of Rev. Raymond H. Seeley, D.D. on Sept. 7, 1885 at his Haverhill residence; formerly preached at Springfield, became first pastor of North Church, Haverhill upon its 1859 formation (assisted in his final year by Rev. Nehemiah Boynton); born in Norwalk, CT, son of Rufus and Mary Seeley, direct descendant of Capt. Robert Seeley.',
          confidence: 'verified'
        },
        {
          title: 'Confirmed Father of Mrs. Frances H. (Seeley) How (1913 Boston Globe)',
          text: 'Daughter Frances H. How’s Jan. 1, 1913 Boston Globe obituary explicitly identifies her as "a daughter of the late Rev. Raymond H. Seeley, who for many years served as pastor of the North Congregational Church."',
          confidence: 'verified'
        },
        {
          title: 'Pastor of the American Chapel in Paris (1858–60)',
          text: 'Ministered to the American expatriate community in Napoleon III’s Paris from 1858 to 1860—an extraordinary nineteenth-century transatlantic chapter later echoed in the family’s cosmopolitan ministry.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/raymond-hoyt-seeley-1885-transcript-obit.jpg',
          thumb: 'sources/thumbs/raymond-hoyt-seeley-1885-transcript-obit.jpg',
          title: 'Rev. Raymond H. Seeley, D.D. — Sept. 8, 1885 Boston Evening Transcript Obituary',
          year: 1885,
          type: 'newspaper',
          citation: 'Boston Evening Transcript, Tuesday, September 8, 1885, p. 4 (Newspapers.com)',
          notes: 'Confirms Sept. 7, 1885 death in Haverhill, MA, former Springfield ministry, founding 1859 pastorate of North Church Haverhill, Norwalk CT birth, parents Rufus & Mary Seeley, and descent from Capt. Robert Seeley.'
        },
        {
          file: 'sources/frances-hooker-seeley-1913-globe-obit.jpg',
          thumb: 'sources/thumbs/frances-hooker-seeley-1913-globe-obit.jpg',
          title: '"Mrs. George C. How Dead" (Names Father Rev. Raymond H. Seeley) — Jan. 1, 1913 Boston Globe',
          year: 1913,
          type: 'newspaper',
          citation: 'The Boston Globe, Wednesday, January 1, 1913, p. 4 (Newspapers.com)',
          notes: 'Explicitly identifies Mrs. Frances H. How (widow of George C. How) as daughter of the late Rev. Raymond H. Seeley.'
        }
      ],
      sources: [
        { label: 'Boston Evening Transcript — Rev. Raymond H. Seeley Obituary (Sept. 8, 1885, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/735331327/' },
        { label: 'The Boston Globe — Daughter Mrs. George C. How Obituary (Jan. 1, 1913, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/430621758/' },
        { label: 'Union Theological Seminary Alumni Catalogue & Yale Biographical Sketches', url: 'https://archive.org/' },
        { label: 'North Congregational Church, Haverhill, MA — Memorial Discourse for Rev. R. H. Seeley (1885)', url: 'https://archive.org/' }
      ],
      chartNotes: '1885 Boston Evening Transcript and 1913 Boston Globe obituaries confirm his death, parents Rufus & Mary Seeley, Haverhill pastorate, and paternity of Frances H. (Seeley) How.',
    },

    {
      id: 'catharine-lucina-cowles',
      name: 'Catharine Lucina (Cowles) Seeley',
      maidenName: 'Cowles',
      dates: 'Mar. 21, 1817 – May 19, 1854',
      birthYear: 1817,
      deathYear: 1854,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Springfield, MA',
      branch: 'rustin',
      generation: 6,
      status: 'verified',
      tagline: 'Wife of Rev. R. H. Seeley (d. May 19, 1854, age 37, Springfield, MA) & dau. of Amistad host Maj. Timothy Cowles',
      summary:
        'Born March 21, 1817 in Farmington, Connecticut to Maj. Timothy Cowles and Catherine Deming, growing up inside Farmington’s 1815 Timothy Cowles House on Main Street. Married Rev. Raymond Hoyt Seeley on October 9, 1843 in Farmington and accompanied him to Springfield, Massachusetts, where the May 20, 1854 Springfield Daily Republican confirms her death on May 19, 1854 at age 37 as wife of Rev. R. H. Seeley, pastor of the North Congregational Church.',
      tidbits: [
        {
          title: 'May 20, 1854 Springfield Daily Republican Death Notice',
          text: 'Verifies exact death date (May 19, 1854 in Springfield, MA), age 37, name "Catharine L.", marriage to Rev. R. H. Seeley (pastor of the North Congregational church), and Sabbath funeral from North Church at 3:30 p.m.',
          confidence: 'verified'
        },
        {
          title: 'Raised in Farmington’s 1815 Timothy Cowles House',
          text: 'Spent her young adulthood at 87 Main Street in Farmington (today part of Miss Porter’s School), during the very years her father Maj. Timothy Cowles welcomed the freed Mende child Kagne from the Amistad.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/catharine-lucina-cowles-1854-republican-obit.jpg',
          thumb: 'sources/thumbs/catharine-lucina-cowles-1854-republican-obit.jpg',
          title: 'Catharine L. Seeley (Age 37, Wife of Rev. R. H. Seeley) — May 20, 1854 Springfield Daily Republican',
          year: 1854,
          type: 'newspaper',
          citation: 'Springfield Daily Republican (Springfield, MA), Saturday, May 20, 1854, p. 2 (Newspapers.com)',
          notes: 'Confirms May 19, 1854 death in Springfield, MA at age 37 as wife of Rev. R. H. Seeley, pastor of the North Congregational Church.'
        }
      ],
      sources: [
        { label: 'Springfield Daily Republican — Catharine L. Seeley Death Notice (May 20, 1854, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/1061587633/' },
        { label: 'Calvin Duvall Cowles, Genealogy of the Cowles Families in America (1929)', url: 'https://archive.org/' },
        { label: 'Farmington, Connecticut Vital Records (Marriage, Oct. 9, 1843)', url: 'https://www.familysearch.org/' }
      ],
      chartNotes: 'May 20, 1854 Springfield Daily Republican confirms her death date, age 37, and marriage to Rev. R. H. Seeley; obtain Farmington birth/marriage records to lock maternity of Frances H. (Seeley) How and parentage to Maj. Timothy Cowles.',
    },

    // -----------------------------------------------------------------------
    // GENERATION 7 — POWELL SR., PATRIOT WHITMAN, LOYALIST KAST & AMISTAD HERO COWLES (8 people)
    // -----------------------------------------------------------------------
    {
      id: 'seymour-powell-sr',
      name: 'Seymour Powell Sr.',
      dates: 'c. 1748 – 1818',
      birthYear: 1748,
      deathYear: 1818,
      birthPlace: 'York / Surry County, VA',
      deathPlace: 'Oglethorpe County, GA',
      branch: 'powell',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Virginia-born Oglethorpe County, Georgia planter whose 1816/1818 will names son Seymour Powell Jr.',
      summary:
        'Proposed family history pending verification. Born c. 1748 in York or Surry County, Virginia to Edward Powell Sr. (c. 1720–1798) and Mary Jefferys. Migrated from Tidewater Virginia southward into frontier Oglethorpe County, Georgia, where his 1816 will (probated 1818) explicitly names son Seymour Powell Jr., founding the distinctive "Seymour Powell" naming chain carried into Alabama.',
      tidbits: [
        {
          title: '1816/1818 Oglethorpe County Will Anchors the Virginia–Georgia–Alabama Chain',
          text: 'Son of Edward Powell Sr. (c. 1720–1798) & Mary Jefferys of York/Surry Co., Virginia; his Oglethorpe County, Georgia will (written 1816, proved 1818) directly documents son Seymour Powell Jr.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'The proposed link to Seymour Powell Jr. lacks a local primary record. Compare the Oglethorpe and Lowndes estate files, including the Cowling distribution. Distinguish each Seymour by spouse, residence and heirs.',
      sources: [
        { label: 'Oglethorpe County, GA Will Book B (Will of Seymour Powell Sr., 1816/1818)', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'zachariah-whitman-ii',
      name: 'Pvt. Zachariah Whitman II',
      dates: '1722 – 1793',
      birthYear: 1722,
      deathYear: 1793,
      birthPlace: 'Stow, MA',
      deathPlace: 'Stow, MA',
      branch: 'powell',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Proposed Revolutionary War Patriot (Massachusetts Militia; DAR Patriot #A124947)',
      summary:
        'Proposed family history pending verification. Born in Stow, Massachusetts in 1722 to Deacon John Whitman and Margaret Clark. Served in the Massachusetts Militia during the American Revolution—Reported in the Daughters of the American Revolution as Patriot Ancestor #A124947. Married Elizabeth Gates on February 14, 1746; father of Daniel Whitman.',
      tidbits: [
        {
          title: 'Proposed DAR Revolutionary War Patriot (#A124947)',
          text: 'Served as a Private in the Massachusetts Militia during the American Revolutionary War; fully documented in DAR Patriot Index #A124947 and Massachusetts Soldiers and Sailors of the Revolutionary War.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'DAR Genealogical Research System — Patriot #A124947 (Zachariah Whitman)', url: 'https://services.dar.org/' },
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman (1889)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Daniel Whitman lacks a local primary record. Compare original town births and probate distributions. Distinguish the repeated John and Zachariah names by spouse and residence.',
    },

    {
      id: 'elizabeth-gates',
      name: 'Elizabeth (Gates) Whitman',
      maidenName: 'Gates',
      dates: '1724 – 1791',
      birthYear: 1724,
      deathYear: 1791,
      birthPlace: 'Stow, MA',
      deathPlace: 'Stow, MA',
      branch: 'powell',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Wife of Revolutionary War Patriot Pvt. Zachariah Whitman II; descendant of 1638 settler Stephen Gates',
      summary:
        'Proposed family history pending verification. Born in 1724, daughter of Daniel Gates and descendant of 1638 Massachusetts Bay settler Stephen Gates (who arrived aboard the Diligent from Hingham, Norfolk). Married Pvt. Zachariah Whitman II on February 14, 1746 in Stow, Massachusetts; mother of Daniel Whitman.',
      tidbits: [
        {
          title: '1638 Diligent Immigrant Heritage',
          text: 'Through her father Daniel Gates, she traces to early Massachusetts Bay colonist Stephen Gates, who sailed to Hingham, Massachusetts in 1638—the same year Deacon John Whitman settled neighboring Weymouth.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Stow, Massachusetts Vital Records (Marriage, Feb. 14, 1746)', url: 'https://ma-vitalrecords.org/' },
        { label: 'Charles Otis Gates, Stephen Gates of Hingham and Lancaster, Mass. (1898)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Daniel Whitman lacks a local primary record. Compare original town births and probate distributions. Distinguish the repeated John and Zachariah names by spouse and residence.',
    },

    {
      id: 'philip-godfrid-kast',
      name: 'Dr. Philip Godfrid Kast',
      dates: 'c. 1739 – Sept. 6, 1781',
      birthYear: 1739,
      deathYear: 1781,
      birthPlace: 'Massachusetts / German-American heritage',
      deathPlace: 'Londonderry / East Derry, NH',
      branch: 'powell',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Colonial Salem apothecary ("At the Sign of the Lion & Mortar"), Loyalist & Masonic gravestone mystery',
      summary:
        'Proposed family history pending verification. Prominent colonial apothecary, physician, and importer operating in Boston, Haverhill, and Salem, Massachusetts—where his renowned 1774 broadside (preserved at the New York Public Library) and trade card engraved by master silversmith Nathaniel Hurd advertised medicines “At the Sign of the Lion and Mortar.” A Loyalist who signed the 1774 address welcoming Royal Governor Thomas Gage, he relocated inland to Londonderry, New Hampshire. On September 6, 1781, he died tragically from a fall off his horse while riding to visit a patient, and lies beneath an ornate Masonic gravestone in East Derry’s Forest Hill Cemetery.',
      tidbits: [
        {
          title: '“At the Sign of the Lion and Mortar” (1774 Broadside & Nathaniel Hurd Trade Card)',
          text: 'His famous 1774 Salem shop broadside survives in the New York Public Library’s rare collections, complemented by an engraved trade card executed by famed Boston engraver Nathaniel Hurd (contemporary of Paul Revere).',
          confidence: 'strong-lead'
        },
        {
          title: 'Loyalist Signatory to Gov. Thomas Gage',
          text: 'Signed the Loyalist address of Salem merchants to General Thomas Gage in 1774; as revolutionary fervor mounted, he moved his apothecary practice north to Londonderry, New Hampshire.',
          confidence: 'strong-lead'
        },
        {
          title: 'Fatal 1781 Horse Fall & The Uncarved Masonic Gravestone Error',
          text: 'Killed September 6, 1781 after falling from his horse on a house call. Because the stonecutter in East Derry left the final digits of his death year uncarved on his ornate Masonic headstone, numerous secondary online trees wrongly print 1791 instead of his verified 1781 probate/newspaper death date.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'The proposed link to Sarah (Kast) Whitman lacks a local primary record. Check town births, marriage intentions and probate distributions for the couple and the named child.',
      sources: [
        { label: 'New York Public Library Digital Collections — Philip Godfrid Kast 1774 Salem Broadside', url: 'https://digitalcollections.nypl.org/' },
        { label: 'Forest Hill Cemetery, East Derry, NH — Masonic Gravestone & Rockingham Probate (1781)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'sarah-mchard',
      name: 'Sarah (McHard) Kast',
      maidenName: 'McHard',
      dates: '1738 – 1835',
      birthYear: 1738,
      deathYear: 1835,
      birthPlace: 'Haverhill, MA',
      deathPlace: 'New Hampshire',
      branch: 'powell',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Wife of Dr. Philip Godfrid Kast who weathered his 1781 sudden death and lived to age 97',
      summary:
        'Proposed family history pending verification. Born in 1738 and married Dr. Philip Godfrid Kast c. 1770, sharing his Salem and Londonderry, New Hampshire years before his sudden 1781 horse-fall fatality. Raised daughter Sarah (Kast) Whitman and lived an extraordinary 97 years until 1835.',
      tidbits: [
        {
          title: 'Nearly a Full Century of American History (1738–1835)',
          text: 'Widowed suddenly at age 43 in 1781, she outlived her Loyalist apothecary husband by 54 years—witnessing the French and Indian War, the Revolution, and Andrew Jackson’s presidency.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Haverhill, MA & Londonderry, NH Vital & Probate Records', url: 'https://www.familysearch.org/' }
      ],
      chartNotes: 'The proposed link to Sarah (Kast) Whitman lacks a local primary record. Check town births, marriage intentions and probate distributions for the couple and the named child.',
    },

    {
      id: 'simeon-dickerman',
      name: 'Simeon Dickerman',
      dates: 'July 20, 1766 – Sept. 27, 1841',
      birthYear: 1766,
      deathYear: 1841,
      birthPlace: 'Mt. Carmel / Hamden, CT',
      deathPlace: 'Norton, Summit County, OH (res. Mt. Holly, VT)',
      branch: 'rustin',
      generation: 7,
      status: 'verified',
      tagline: 'Mt. Holly, VT resident who died of typhus in Norton, OH (Sept. 27, 1841); son of Lt. Isaac Dickerman',
      summary:
        'Born July 20, 1766 in Mount Carmel (Hamden), Connecticut to Revolutionary War officer Lt. Isaac Dickerman and Sybil Sperry; resided in Mount Holly, Rutland County, Vermont. Contemporary Ohio and Vermont notices verify his death of typhus fever on September 27, 1841 in his 77th year in Norton, Summit County, Ohio (while still a resident of Mt. Holly, Vt.), followed 17 days later by second wife Mrs. Lydia Dickerman dying of chill fever in Norton on October 14, 1841.',
      tidbits: [
        {
          title: '1841 Akron & Rutland Notices: Died of Typhus in Norton, Ohio (Sept. 27, 1841)',
          text: 'The Sept. 29, 1841 Summit County Beacon (Akron, OH, p. 2) reports Simeon Dickerman died of typhus fever in Norton, Summit Co. on Sept. 27, 1841 in his 77th year ("a resident of Mt. Holly Vt."); the Nov. 2, 1841 Rutland Weekly Herald confirms his consort Mrs. Lydia Dickerman died in Norton 17 days later (Oct. 14, 1841, 57th year) of chill fever.',
          confidence: 'verified'
        },
        {
          title: 'Connecticut-to-Vermont Pioneer Link',
          text: 'Carried the colonial New Haven Dickerman line northward into Rutland County, Vermont, where daughter Sarah Louise married James Rustin.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/simeon-dickerman-1841-beacon-obit.jpg',
          thumb: 'sources/thumbs/simeon-dickerman-1841-beacon-obit.jpg',
          title: 'Simeon Dickerman Death Notice (Typhus, Norton, OH / Mt. Holly, VT) — Sept. 29, 1841 Summit County Beacon',
          year: 1841,
          type: 'newspaper',
          citation: 'The Summit County Beacon (Akron, OH), Wednesday, September 29, 1841, p. 2 (Newspapers.com)',
          notes: 'Verifies death of typhus fever on Sept. 27, 1841 in Norton, Summit Co., OH, in 77th year, while a resident of Mt. Holly, Vt.'
        },
        {
          file: 'sources/simeon-dickerman-1841-rutland-wife-obit.jpg',
          thumb: 'sources/thumbs/simeon-dickerman-1841-rutland-wife-obit.jpg',
          title: 'Mrs. Lydia Dickerman ("Consort of the Late Simeon Dickerman") — Nov. 2, 1841 Rutland Weekly Herald',
          year: 1841,
          type: 'newspaper',
          citation: 'Rutland Weekly Herald (Rutland, VT), Tuesday, November 2, 1841, p. 3 (Newspapers.com)',
          notes: 'Records death of wife Mrs. Lydia Dickerman in Norton, Summit Co., OH on Oct. 14, 1841 (57th year), consort of the late Simeon Dickerman, late of Mt. Holly, Vt.'
        }
      ],
      sources: [
        { label: 'The Summit County Beacon — Simeon Dickerman Death Notice (Sept. 29, 1841, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/228843403/' },
        { label: 'Rutland Weekly Herald — Mrs. Lydia Dickerman Notice (Nov. 2, 1841, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/534063917/' },
        { label: 'Edward Dwight Dickerman, Families of Dickerman Ancestry (1897)', url: 'https://archive.org/' }
      ],
      chartNotes: '1841 Summit County Beacon and Rutland Weekly Herald lock his exact death date (Sept. 27, 1841), typhus cause, Norton OH death location, and Mt. Holly VT residence (note 1-year age gap: Beacon prints "in the 77th year of his age" vs. secondary July 20, 1766 birth date, age 75 / 76th yr; Rutland Herald calls Lydia his "consort," without specifying second wife); check town/probate records for link to Sarah Louise (Dickerman) Rustin.',
    },

    {
      id: 'timothy-cowles',
      name: 'Maj. Timothy Cowles',
      dates: 'Apr. 24, 1784 – Apr. 26, 1858',
      birthYear: 1784,
      deathYear: 1858,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 7,
      status: 'verified',
      tagline: 'Builder of Farmington’s 1815 Cowles House (d. Apr. 26, 1858, age 74) who sheltered freed Amistad survivor Kagne',
      summary:
        'Born April 24, 1784 in Farmington, Connecticut to Lt. Col. Isaac Cowles and Lucina Hooker; died April 26, 1858 in Farmington at age 74 (verified by the April 29, 1858 Hartford Courant). A leading merchant, militia Major, and civic pillar of Farmington, he built the landmark 1815 Timothy Cowles House at 87 Main Street (today part of Miss Porter’s School). In 1841—following the U.S. Supreme Court’s ruling freeing the African captives of La Amistad—Maj. Timothy Cowles sheltered Kagne, one of the three young Mende girls among the survivors, while brother Horace sheltered Teme.',
      tidbits: [
        {
          title: 'Apr. 29, 1858 Hartford Courant Death Notice (Age 74, Farmington)',
          text: 'Verifies his exact death date (April 26, 1858 in Farmington, Æ 74) and funeral at his late residence on Thursday, April 29, 1858 at 1 p.m. (family/Cowles genealogy places his birth on April 24, 1784).',
          confidence: 'verified'
        },
        {
          title: 'Sheltered Freed Amistad Child Kagne (1841) & 1815 Cowles House',
          text: 'After John Quincy Adams argued the Amistad captives’ freedom before the U.S. Supreme Court in March 1841, abolitionist Farmington became their refuge before returning to Sierra Leone; his 1815 residence at 87 Main Street still stands as part of Miss Porter’s School and the Amistad Freedom Trail.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/timothy-cowles-1858-courant-obit.jpg',
          thumb: 'sources/thumbs/timothy-cowles-1858-courant-obit.jpg',
          title: 'Timothy Cowles (Farmington, Apr. 26, Æ 74) — Apr. 29, 1858 Hartford Courant',
          year: 1858,
          type: 'newspaper',
          citation: 'Hartford Courant (Hartford, CT), Thursday, April 29, 1858, p. 2 (Newspapers.com)',
          notes: 'Verifies April 26, 1858 death in Farmington, CT at age 74, with funeral at his late residence April 29 at 1 p.m.'
        }
      ],
      sources: [
        { label: 'Hartford Courant — Timothy Cowles Death Notice (Apr. 29, 1858, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/369034190/' },
        { label: 'National Park Service — Amistad: Farmington, Connecticut (Timothy Cowles House)', url: 'https://www.nps.gov/' },
        { label: 'Connecticut Freedom Trail (CT.gov) — Farmington Amistad Sites', url: 'https://portal.ct.gov/' },
        { label: 'Calvin Duvall Cowles, Genealogy of the Cowles Families in America (1929)', url: 'https://archive.org/' }
      ],
      chartNotes: 'Apr. 29, 1858 Hartford Courant locks exact death date (Apr. 26, 1858, Æ 74, Farmington); compare Farmington town birth and probate distributions for direct link to Catharine Lucina (Cowles) Seeley.',
    },

    {
      id: 'catherine-deming',
      name: 'Catherine (Deming) Cowles',
      maidenName: 'Deming',
      dates: 'Feb. 5, 1787 – Oct. 30, 1859',
      birthYear: 1787,
      deathYear: 1859,
      birthPlace: 'Connecticut',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 7,
      status: 'verified',
      tagline: 'Widow of Timothy Cowles, Esq. (d. Oct. 30, 1859, age 73, Farmington) & 1841 Amistad refuge hostess',
      summary:
        'Born February 5, 1787 in Connecticut; married Maj. Timothy Cowles on November 5, 1809, presiding over the 1815 Timothy Cowles House on Main Street in Farmington—including the 1841 months when the household cared for freed Amistad child Kagne. Her November 1, 1859 Hartford Courant death notice confirms her exact death date as October 30, 1859 in Farmington at age 73 ("Catharine, widow of the late Timothy Cowles, Esq.").',
      tidbits: [
        {
          title: 'Nov. 1, 1859 Hartford Courant Confirms Exact Death Date (Oct. 30, 1859, Æ 73)',
          text: 'Verifies death in Farmington on Oct. 30, 1859 at age 73 ("Catharine, widow of the late Timothy Cowles, Esq.") with funeral Wednesday, Nov. 2 at 1 p.m.',
          confidence: 'verified'
        },
        {
          title: 'Hostess of the 1841 Farmington Refuge',
          text: 'Alongside husband Maj. Timothy Cowles, welcomed and cared for young Mende survivor Kagne at 87 Main Street while the Amistad Africans studied and raised funds for their return to Sierra Leone.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/catherine-deming-1859-courant-obit.jpg',
          thumb: 'sources/thumbs/catherine-deming-1859-courant-obit.jpg',
          title: 'Catharine, Widow of Timothy Cowles, Esq. (Oct. 30, Æ 73) — Nov. 1, 1859 Hartford Courant',
          year: 1859,
          type: 'newspaper',
          citation: 'Hartford Courant (Hartford, CT), Tuesday, November 1, 1859, p. 2 (Newspapers.com)',
          notes: 'Locks exact death date Oct. 30, 1859 in Farmington, CT at age 73 as widow of Timothy Cowles, Esq.'
        }
      ],
      sources: [
        { label: 'Hartford Courant — Catharine Cowles Death Notice (Nov. 1, 1859, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/367416329/' },
        { label: 'Calvin Duvall Cowles, Genealogy of the Cowles Families in America (1929)', url: 'https://archive.org/' },
        { label: 'Connecticut Vital Records (Marriage, Nov. 5, 1809)', url: 'https://www.familysearch.org/' }
      ],
      chartNotes: 'Nov. 1, 1859 Hartford Courant confirms Oct. 30, 1859 death in Farmington (Æ 73) as widow of Timothy Cowles, Esq.; check Farmington vital/probate entries for maiden surname Deming and daughter Catharine Seeley.',
    },

    // -----------------------------------------------------------------------
    // GENERATION 8 — STOW DEACON, REV WAR LT. DICKERMAN & COWLES–HOOKER BRIDGE (6 people)
    // -----------------------------------------------------------------------
    {
      id: 'deacon-john-whitman-1688',
      name: 'Deacon John Whitman',
      dates: '1688 – 1772',
      birthYear: 1688,
      deathYear: 1772,
      birthPlace: 'Hull, MA',
      deathPlace: 'Stow, MA',
      branch: 'powell',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Magistrate and long-serving church deacon of Stow, Massachusetts; son of Harvard grad Rev. Zachariah Whitman',
      summary:
        'Proposed family history pending verification. Born in Hull, Massachusetts in 1688 to Rev. Zachariah Whitman (Harvard 1668) and Sarah Alcock. Settled in Stow, Massachusetts, where he served as town magistrate and church deacon for decades. Married his third wife Margaret Clark on March 5, 1718/19; parents of Revolutionary War patriot Pvt. Zachariah Whitman II.',
      tidbits: [
        {
          title: 'Magistrate & Deacon of Stow, Massachusetts',
          text: 'Carried his grandfather Deacon John Whitman’s title and public civic spirit into interior Middlesex County, serving Stow as both civil magistrate and church deacon.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman (1889)', url: 'https://archive.org/' },
        { label: 'Stow, Massachusetts Vital Records (1718/19–1772)', url: 'https://ma-vitalrecords.org/' }
      ],
      chartNotes: 'The proposed link to Pvt. Zachariah Whitman II lacks a local primary record. Compare original town births and probate distributions. Distinguish the repeated John and Zachariah names by spouse and residence.',
    },

    {
      id: 'margaret-clark',
      name: 'Margaret (Clark) Whitman',
      maidenName: 'Clark',
      dates: '1687 – 1758',
      birthYear: 1687,
      deathYear: 1758,
      birthPlace: 'Massachusetts',
      deathPlace: 'Stow, MA',
      branch: 'powell',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Daughter of Thomas Clark & third wife of Stow Magistrate Deacon John Whitman',
      summary:
        'Proposed family history pending verification. Born in 1687, daughter of Thomas Clark. Married Deacon John Whitman of Stow, Massachusetts as his third wife on March 5, 1718/19, becoming the mother of Revolutionary War patriot Pvt. Zachariah Whitman II.',
      tidbits: [
        {
          title: 'Mother of Stow’s Revolutionary Whitman Branch',
          text: 'Her marriage to Deacon John Whitman on March 5, 1718/19 established the Stow branch that fought in the Revolution and later migrated to Alabama.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman (1889)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Pvt. Zachariah Whitman II lacks a local primary record. Check town births, marriage intentions and probate distributions for the couple and the named child.',
    },

    {
      id: 'isaac-dickerman',
      name: 'Lt. Isaac Dickerman',
      dates: '1740 – 1801',
      birthYear: 1740,
      deathYear: 1801,
      birthPlace: 'New Haven / Hamden, CT',
      deathPlace: 'Hamden, CT',
      branch: 'rustin',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Proposed Revolutionary War Patriot: 2nd Lieutenant in Wadsworth’s Brigade during the 1776 New York Campaign',
      summary:
        'Proposed family history pending verification. Born in 1740 in the New Haven / Hamden area of Connecticut, descending from early New Haven Colony settlers. Served as a verified Revolutionary War Patriot—commissioned 2nd Lieutenant in Capt. Samuel Peck’s Company, Col. William Douglas’s Regiment, Gen. James Wadsworth’s Brigade during the desperate 1776 New York Campaign (Long Island, Kip’s Bay, and White Plains). Married Sybil Sperry; father of Simeon Dickerman.',
      tidbits: [
        {
          title: '1776 New York Campaign Officer (Wadsworth’s Brigade)',
          text: 'Commissioned 2nd Lieutenant under Capt. Samuel Peck and Col. William Douglas in Gen. James Wadsworth’s Connecticut Brigade, marching to reinforce General George Washington in the critical summer–autumn 1776 defense of New York.',
          confidence: 'strong-lead'
        },
        {
          title: 'Second Proposed Revolutionary War Patriot in the Powell–Rustin Tree',
          text: 'Alongside Pvt. Zachariah Whitman II on the Powell side, Lt. Isaac Dickerman gives the Bryant–Powell descendants documented Revolutionary War officer lineage on both maternal great-grandparent branches.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Record of Service of Connecticut Men in the War of the Revolution (Wadsworth’s Brigade, 1776)', url: 'https://archive.org/' },
        { label: 'Edward Dwight Dickerman, Families of Dickerman Ancestry (1897)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Simeon Dickerman lacks a local primary record. Check town births, marriage intentions and probate distributions for the couple and the named child.',
    },

    {
      id: 'sybil-sperry',
      name: 'Sybil (Sperry) Dickerman',
      maidenName: 'Sperry',
      dates: '1744 – 1822',
      birthYear: 1744,
      deathYear: 1822,
      birthPlace: 'New Haven, CT',
      deathPlace: 'Hamden, CT',
      branch: 'rustin',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Wife of Revolutionary War officer Lt. Isaac Dickerman & descendant of early New Haven Sperrys',
      summary:
        'Proposed family history pending verification. Born in 1744 into the early New Haven Colony Sperry family. Married Revolutionary War Patriot Lt. Isaac Dickerman and raised their family in Mount Carmel / Hamden, Connecticut; mother of Simeon Dickerman.',
      tidbits: [
        {
          title: 'Colonial New Haven Heritage',
          text: 'Represented the historic Sperry family of New Haven and Woodbridge, Connecticut, marrying Lt. Isaac Dickerman prior to the Revolutionary War.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Edward Dwight Dickerman, Families of Dickerman Ancestry (1897)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Simeon Dickerman lacks a local primary record. Check town births, marriage intentions and probate distributions for the couple and the named child.',
    },

    {
      id: 'isaac-cowles',
      name: 'Lt. Col. Isaac Cowles',
      dates: 'July 29, 1756 – June 5, 1837',
      birthYear: 1756,
      deathYear: 1837,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 8,
      status: 'verified',
      tagline: 'Connecticut militia Colonel (d. June 1837, age 81, Farmington) & father of Amistad host Maj. Timothy Cowles',
      summary:
        'Born July 29, 1756 in Farmington, Connecticut, where he spent his 80-year life as a farmer, tavern keeper, and Connecticut militia Lieutenant Colonel ("Col. Isaac Cowles, aged 81" in his June 15, 1837 Litchfield Enquirer death notice). Married Lucina Hooker on December 27, 1781, joining two of Farmington’s foremost founding families; parents of Amistad host Maj. Timothy Cowles.',
      tidbits: [
        {
          title: 'June 15, 1837 Litchfield Enquirer Death Notice ("Col. Isaac Cowles, aged 81")',
          text: 'Contemporary Connecticut death listing confirms "In Farmington, ... Col. Isaac Cowles, aged 81," corroborating his June 1837 death and militia colonel rank.',
          confidence: 'verified'
        },
        {
          title: 'Farmington Militia Commander & Tavern Keeper',
          text: 'Rose to Lieutenant Colonel in the Connecticut militia while running a respected Farmington farm and tavern—passing both civic stature and abolitionist independence to his sons Timothy and Horace Cowles.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/isaac-cowles-1837-litchfield-obit.jpg',
          thumb: 'sources/thumbs/isaac-cowles-1837-litchfield-obit.jpg',
          title: 'Col. Isaac Cowles (Farmington, Aged 81) — June 15, 1837 Litchfield Enquirer',
          year: 1837,
          type: 'newspaper',
          citation: 'Litchfield Enquirer (Litchfield, CT), Thursday, June 15, 1837, p. 3 (Newspapers.com)',
          notes: 'Contemporary Farmington death listing: "Col. Isaac Cowles, aged 81."'
        }
      ],
      sources: [
        { label: 'Litchfield Enquirer — Col. Isaac Cowles Death Notice (June 15, 1837, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/884030329/' },
        { label: 'Calvin Duvall Cowles, Genealogy of the Cowles Families in America (1929)', url: 'https://archive.org/' },
        { label: 'Farmington, Connecticut Vital Records (Marriage, Dec. 27, 1781)', url: 'https://www.familysearch.org/' }
      ],
      chartNotes: 'June 15, 1837 Litchfield Enquirer confirms death in Farmington at age 81 and militia title Col.; compare town birth and probate distribution for direct link to Maj. Timothy Cowles.',
    },

    {
      id: 'lucina-hooker',
      name: 'Lucina (Hooker) Cowles',
      maidenName: 'Hooker',
      dates: 'Mar. 11, 1758 – Apr. 5, 1817',
      birthYear: 1758,
      deathYear: 1817,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Daughter of Roger Hooker & Anna Kellogg who bridged Connecticut’s Hooker dynasty into the Cowles family',
      summary:
        'Proposed family history pending verification. Born March 11, 1758 in Farmington, Connecticut to Roger Hooker and Anna Kellogg, and great-great-granddaughter of Rev. Thomas Hooker. Married Lt. Col. Isaac Cowles on December 27, 1781 in Farmington, uniting the Hooker–Willett colonial lineage with the Cowles family and becoming mother of Maj. Timothy Cowles.',
      tidbits: [
        {
          title: 'Keystone Bridge Between Hooker and Cowles',
          text: 'Her 1781 Farmington marriage to Lt. Col. Isaac Cowles carried the verified line of Judge John Hooker, Rev. Samuel Hooker, Rev. Thomas Hooker, and Capt. Thomas Willett down into the Cowles–Seeley–How–Rustin–Powell chain.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Edward Hooker, The Descendants of Rev. Thomas Hooker, Hartford, Connecticut, 1586–1908 (1909)', url: 'https://archive.org/' },
        { label: 'Calvin Duvall Cowles, Genealogy of the Cowles Families in America (1929)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Maj. Timothy Cowles lacks a local primary record. Compare the town birth entry with the family named in the original will or distribution. A shared surname or public office cannot establish this connection.',
    },

    // -----------------------------------------------------------------------
    // GENERATION 9 — HARVARD 1668 MINISTER & FARMINGTON HOOKERS (4 people)
    // -----------------------------------------------------------------------
    {
      id: 'zachariah-whitman-1644',
      name: 'Rev. Zachariah Whitman',
      dates: '1644 – Nov. 5, 1726',
      birthYear: 1644,
      deathYear: 1726,
      birthPlace: 'Weymouth, MA',
      deathPlace: 'Hull, MA',
      branch: 'powell',
      generation: 9,
      status: 'strong-lead',
      tagline: 'Harvard College Class of 1668 & first settled minister of Hull, Massachusetts (56-year pastorate)',
      summary:
        'Proposed family history pending verification. Born in Weymouth, Massachusetts in 1644, son of 1638 Puritan settler Deacon John Whitman. Graduated from Harvard College in the Class of 1668—just 32 years after Harvard’s founding—and was ordained as the very first settled minister of Hull, Massachusetts on the outer rim of Boston Harbor, serving that coastal congregation for an astonishing 56 years until his death in 1726. Married Sarah Alcock; parents of Stow magistrate Deacon John Whitman.',
      tidbits: [
        {
          title: 'Harvard College Class of 1668',
          text: 'Educated in seventeenth-century Cambridge, Massachusetts as a member of Harvard’s Class of 1668 (documented in Sibley’s Harvard Graduates), joining Rev. Samuel Hooker (Harvard 1653) as the second 1600s Harvard alumnus in this tree.',
          confidence: 'strong-lead'
        },
        {
          title: '56 Years as Hull’s First Settled Minister',
          text: 'Called to the windswept peninsula of Hull, Massachusetts in 1670 and faithfully led the town’s church for 56 uninterrupted years until age 82.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'John Langdon Sibley, Biographical Sketches of Graduates of Harvard University (Class of 1668)', url: 'https://archive.org/' },
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman (1889)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Deacon John Whitman lacks a local primary record. Compare original town births and probate distributions. Distinguish the repeated John and Zachariah names by spouse and residence.',
    },

    {
      id: 'sarah-alcock',
      name: 'Sarah (Alcock) Whitman',
      maidenName: 'Alcock',
      dates: '1650 – 1715',
      birthYear: 1650,
      deathYear: 1715,
      birthPlace: 'Massachusetts Bay',
      deathPlace: 'Hull, MA',
      branch: 'powell',
      generation: 9,
      status: 'strong-lead',
      tagline: 'Wife of Harvard-educated Rev. Zachariah Whitman & parsonage matriarch of Hull, Massachusetts',
      summary:
        'Proposed family history pending verification. Born in 1650 in Massachusetts Bay Colony and married Rev. Zachariah Whitman, presiding over Hull’s first parsonage across four decades of coastal New England life. Mother of Deacon John Whitman of Stow.',
      tidbits: [
        {
          title: 'First Parsonage of Hull, Massachusetts',
          text: 'Partnered with Rev. Zachariah Whitman throughout the formative decades of Hull’s first settled church (1670–1715).',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman (1889)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Deacon John Whitman lacks a local primary record. Compare original town births and probate distributions. Distinguish the repeated John and Zachariah names by spouse and residence.',
    },

    {
      id: 'roger-hooker',
      name: 'Roger Hooker',
      dates: '1710 – 1774',
      birthYear: 1710,
      deathYear: 1774,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 9,
      status: 'strong-lead',
      tagline: 'Son of Connecticut Superior Court Judge John Hooker; father of Lucina (Hooker) Cowles',
      summary:
        'Proposed family history pending verification. Born in Farmington, Connecticut in 1710, son of Hon. John Hooker, Esq. and Abigail Stanley. Married his second wife Anna Kellogg; parents of Lucina (Hooker) Cowles. Passed away in Farmington in 1774 on the eve of the American Revolution.',
      tidbits: [
        {
          title: 'Fourth Generation of Connecticut’s Founding Hooker Family',
          text: 'Bridged the judicial era of his father Judge John Hooker (1664–1745) to the Revolutionary generation of daughter Lucina and son-in-law Lt. Col. Isaac Cowles.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Edward Hooker, The Descendants of Rev. Thomas Hooker (1909)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Lucina (Hooker) Cowles lacks a local primary record. Compare the town birth entry with the family named in the original will or distribution. A shared surname or public office cannot establish this connection.',
    },

    {
      id: 'anna-kellogg',
      name: 'Anna (Kellogg) Hooker',
      maidenName: 'Kellogg',
      dates: '1720 – 1797',
      birthYear: 1720,
      deathYear: 1797,
      birthPlace: 'Connecticut',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 9,
      status: 'strong-lead',
      tagline: 'Second wife of Roger Hooker & mother of Lucina (Hooker) Cowles',
      summary:
        'Proposed family history pending verification. Born in 1720 into the early Connecticut Kellogg family. Married Roger Hooker of Farmington as his second wife, becoming mother of Lucina (Hooker) Cowles and living until 1797.',
      tidbits: [
        {
          title: 'Early Connecticut Kellogg Lineage',
          text: 'Brought Connecticut’s historic Kellogg surname into the Farmington Hooker household, living through the Revolutionary War and the founding of the United States.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Edward Hooker, The Descendants of Rev. Thomas Hooker (1909)', url: 'https://archive.org/' },
        { label: 'Timothy Hopkins, The Kelloggs in the Old World and the New (1903)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Lucina (Hooker) Cowles lacks a local primary record. Compare the town birth entry with the family named in the original will or distribution. A shared surname or public office cannot establish this connection.',
    },

    // -----------------------------------------------------------------------
    // GENERATION 10 — 1638 WEYMOUTH SETTLER & CT SUPERIOR COURT JUDGE HOOKER (3 people)
    // -----------------------------------------------------------------------
    {
      id: 'deacon-john-whitman-1602',
      name: 'Deacon John Whitman',
      dates: 'c. 1602 – Nov. 13, 1692',
      birthYear: 1602,
      deathYear: 1692,
      birthPlace: 'England',
      deathPlace: 'Weymouth, MA',
      branch: 'powell',
      generation: 10,
      status: 'strong-lead',
      tagline: '1638 Puritan settler, ensign & founding deacon of Weymouth, Massachusetts',
      summary:
        'Proposed family history pending verification. Born in England c. 1602 and emigrated to Massachusetts Bay Colony by 1638, becoming one of the most respected founders of Weymouth, Massachusetts. Served as freeman (1638/39), town officer, military ensign, and deacon of the Weymouth church until his death at roughly age 90 on November 13, 1692. Father of Harvard graduate Rev. Zachariah Whitman and progenitor of the entire Whitman line reaching Alabama and Maryland.',
      tidbits: [
        {
          title: '1638 Weymouth Puritan Founder, Ensign & Deacon',
          text: 'Admitted freeman of Massachusetts Bay in March 1638/39 and appointed Weymouth’s first military ensign and church deacon; lived to ~90 years old and left a massive recorded New England posterity.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman of Weymouth, Mass. (1889)', url: 'https://archive.org/' },
        { label: 'Robert Charles Anderson, The Great Migration Directory (NEHGS)', url: 'https://www.americanancestors.org/' }
      ],
      chartNotes: 'The proposed link to Rev. Zachariah Whitman lacks a local primary record. Compare original town births and probate distributions. Distinguish the repeated John and Zachariah names by spouse and residence.',
    },

    {
      id: 'hon-john-hooker',
      name: 'Hon. John Hooker, Esq.',
      dates: 'Feb. 20, 1664 – Feb. 21, 1745',
      birthYear: 1664,
      deathYear: 1745,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 10,
      status: 'strong-lead',
      tagline: 'Judge of the Connecticut Superior Court (1724–32), six-term House Speaker & resident under the "Hooker Elm"',
      summary:
        'Proposed family history pending verification. Born February 20, 1664 in Farmington, Connecticut to Rev. Samuel Hooker (Harvard 1653) and Mary Willett (daughter of NYC’s first English Mayor). One of colonial Connecticut’s towering jurists and statesmen: Speaker of the Connecticut Lower House for six sessions, Assistant on the Governor’s Council for 11 years, and Judge of the Connecticut Superior Court (1724–32). He lived in Farmington beneath the famed towering “Hooker Elm” and died one day after his 81st birthday in 1745.',
      tidbits: [
        {
          title: 'Connecticut Superior Court Judge & Six-Term House Speaker',
          text: 'Served six sessions as Speaker of the Connecticut Lower House, 11 years as an Assistant on the Governor’s Council, and eight years as a Judge of the Superior Court of Connecticut (1724–32).',
          confidence: 'strong-lead'
        },
        {
          title: 'Homestead Beneath Farmington’s Historic "Hooker Elm"',
          text: 'His Farmington residence was celebrated for generations for the monumental "Hooker Elm" shading the property; his remarkable dual pedigree united Connecticut founder Rev. Thomas Hooker and NYC Mayor Capt. Thomas Willett.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Edward Hooker, The Descendants of Rev. Thomas Hooker (1909)', url: 'https://archive.org/' },
        { label: 'Public Records of the Colony of Connecticut (1700–1735)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Roger Hooker lacks a local primary record. Compare the town birth entry with the family named in the original will or distribution. A shared surname or public office cannot establish this connection.',
    },

    {
      id: 'abigail-stanley',
      name: 'Abigail (Stanley) Hooker',
      maidenName: 'Stanley',
      dates: '1669 – 1743',
      birthYear: 1669,
      deathYear: 1743,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 10,
      status: 'strong-lead',
      tagline: 'Wife of Connecticut Superior Court Judge John Hooker; daughter of early Hartford/Farmington Stanleys',
      summary:
        'Proposed family history pending verification. Born in 1669 into the prominent colonial Stanley family of Hartford and Farmington, Connecticut. Married Hon. John Hooker, Esq. and shared more than half a century with him at Farmington’s Hooker homestead; mother of Roger Hooker.',
      tidbits: [
        {
          title: 'Founding Farmington Alliance',
          text: 'United the pioneering Stanley family with the Hookers of Farmington, living to age 74.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Edward Hooker, The Descendants of Rev. Thomas Hooker (1909)', url: 'https://archive.org/' },
        { label: 'Israel P. Warren, The Stanley Families of America (1887)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Roger Hooker lacks a local primary record. Compare the town birth entry with the family named in the original will or distribution. A shared surname or public office cannot establish this connection.',
    },

    // -----------------------------------------------------------------------
    // GENERATION 11 — HARVARD 1653 MINISTER & DAUGHTER OF NYC'S FIRST MAYOR (2 people)
    // -----------------------------------------------------------------------
    {
      id: 'rev-samuel-hooker',
      name: 'Rev. Samuel Hooker',
      dates: '1633 – Nov. 6, 1697',
      birthYear: 1633,
      deathYear: 1697,
      birthPlace: 'England / Massachusetts Bay',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 11,
      status: 'strong-lead',
      tagline: 'Harvard College Class of 1653, Fellow of Harvard & second minister of Farmington, Connecticut',
      summary:
        'Proposed family history pending verification. Born in 1633, son of Connecticut founder Rev. Thomas Hooker. Graduated from Harvard College in the Class of 1653 (also serving as a Fellow of Harvard College) and was ordained in 1661 as the second settled minister of Farmington, Connecticut, where he served 36 years until his death in 1697. Married Mary Willett—daughter of Plymouth magistrate and future New York City Mayor Capt. Thomas Willett—on September 22, 1658; parents of Superior Court Judge John Hooker.',
      tidbits: [
        {
          title: '1908 Marble Memorial Tablet in Farmington Congregational Church (Hartford Courant)',
          text: 'The March 4, 1908 Hartford Courant (p. 6) reports descendants placing a marble tablet (designed by Charles O. Whitmore) on the south wall of Farmington Congregational Church beside Noah Porter’s tablet, quoting Cotton Mather’s tribute: "An able, faithful, useful minister" (note: the tablet inscribes "Born in 1635" vs. 1633 in secondary sketches).',
          confidence: 'verified'
        },
        {
          title: 'Harvard College Class of 1653 & Fellow',
          text: 'One of Harvard’s earliest graduates (Class of 1653, just 17 years after the college’s founding) and elected a Fellow of Harvard College before succeeding his brother-in-law Roger Newton in the Farmington pulpit.',
          confidence: 'strong-lead'
        },
        {
          title: 'September 22, 1658 Union of Two Colonial Giants',
          text: 'His marriage to Mary Willett in Plymouth Colony joined the son of Hartford’s founder (Rev. Thomas Hooker) with the daughter of New York City’s future First English Mayor (Capt. Thomas Willett).',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/rev-samuel-hooker-1908-courant-tablet.jpg',
          thumb: 'sources/thumbs/rev-samuel-hooker-1908-courant-tablet.jpg',
          title: '"Marble Memorial to Rev. Samuel Hooker" (Farmington Church Tablet) — Mar. 4, 1908 Hartford Courant',
          year: 1908,
          type: 'newspaper',
          citation: 'Hartford Courant (Hartford, CT), Wednesday, March 4, 1908, p. 6 (Newspapers.com)',
          notes: 'Reports placement of marble tablet in Farmington Congregational Church by descendants, reproducing the full inscription and Cotton Mather tribute (note: tablet states "Born in 1635" vs. 1633).'
        }
      ],
      sources: [
        { label: 'Hartford Courant — Marble Memorial to Rev. Samuel Hooker (Mar. 4, 1908, p. 6 via Newspapers.com)', url: 'https://www.newspapers.com/image/369447423/' },
        { label: 'John Langdon Sibley, Biographical Sketches of Graduates of Harvard University (Vol. 1, Class of 1653)', url: 'https://archive.org/' },
        { label: 'Edward Hooker, The Descendants of Rev. Thomas Hooker (1909)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Hon. John Hooker, Esq. lacks a local primary record. Compare the town birth entry with the family named in the original will or distribution. A shared surname or public office cannot establish this connection.',
    },

    {
      id: 'mary-willett',
      name: 'Mary (Willett) Hooker',
      maidenName: 'Willett',
      dates: '1637 – June 24, 1712',
      birthYear: 1637,
      deathYear: 1712,
      birthPlace: 'Plymouth Colony',
      deathPlace: 'Norwalk, CT',
      branch: 'rustin',
      generation: 11,
      status: 'strong-lead',
      tagline: 'Plymouth Colony–born daughter of NYC’s First English Mayor Capt. Thomas Willett (inscribed on her Norwalk gravestone)',
      summary:
        'Proposed family history pending verification. Born in Plymouth Colony in 1637, eldest child of Plymouth magistrate and future First English Mayor of New York City Capt. Thomas Willett and Mary Browne. Married Rev. Samuel Hooker on September 22, 1658 and served beside him in Farmington for 36 years before marrying Rev. Thomas Buckingham late in life. Her surviving gravestone in Norwalk, Connecticut explicitly honors her as daughter of Capt. Thomas Willett, First Mayor of New York.',
      tidbits: [
        {
          title: 'Norwalk Gravestone Explicitly Proves Mayor Willett Parentage',
          text: 'Her historic Connecticut gravestone records her birth and lineage explicitly as the daughter of “Capt. Thomas Willett, first Mayor of New York,” providing stone-carved primary documentation of the Willett–Hooker bridge.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Norwalk, Connecticut Historic Gravestone Inscriptions (1712)', url: 'https://www.findagrave.com/' },
        { label: 'Edward Hooker, The Descendants of Rev. Thomas Hooker (1909)', url: 'https://archive.org/' }
      ],
      chartNotes: 'The proposed link to Hon. John Hooker, Esq. lacks a local primary record. Compare the town birth entry with the family named in the original will or distribution. A shared surname or public office cannot establish this connection.',
    },

    // -----------------------------------------------------------------------
    // GENERATION 12 — COLONIAL FOUNDERS: FATHER OF CONNECTICUT & 1ST MAYOR OF NYC (3 people)
    // -----------------------------------------------------------------------
    {
      id: 'rev-thomas-hooker',
      name: 'Rev. Thomas Hooker',
      dates: 'July 5, 1586 – July 7, 1647',
      birthYear: 1586,
      deathYear: 1647,
      birthPlace: 'Marfield, Leicestershire, England',
      deathPlace: 'Hartford, CT',
      branch: 'rustin',
      generation: 12,
      status: 'strong-lead',
      tagline: 'Co-founder of Hartford & "Father of Connecticut" whose 1638 sermon inspired the Fundamental Orders of Connecticut (1639)',
      summary:
        'Proposed family history pending verification. Born July 5, 1586 in Marfield, Leicestershire, England and educated at Emmanuel College, Cambridge. A towering Puritan theologian exiled to the Netherlands before sailing to Massachusetts Bay aboard the Griffin in 1633, Hooker led his Newtown (Cambridge) congregation overland through the wilderness in 1636 to co-found Hartford and the Colony of Connecticut. His electrifying May 31, 1638 sermon declaring that “the foundation of authority is laid, firstly, in the free consent of the people” directly inspired the Fundamental Orders of Connecticut (January 1639)—widely hailed as one of history’s earliest written constitutional frameworks.',
      tidbits: [
        {
          title: '1949 Bronze Statue Commissioned by Descendants of the Founders of Hartford',
          text: 'The August 8, 1949 Hartford Courant (p. 4) reports completion of the 8-foot bronze Thomas Hooker statue sculpted by Mrs. Robert H. Wadsworth of Simsbury (commissioned 1941, delayed by WWII) for placement at Hartford’s Old State House.',
          confidence: 'verified'
        },
        {
          title: 'The May 1638 Sermon & Fundamental Orders of Connecticut (1639)',
          text: 'Preached on May 31, 1638 before the Connecticut General Court that “the foundation of authority is laid, firstly, in the free consent of the people” and that those who appoint magistrates also hold power to set their bounds—shaping the Fundamental Orders of 1639.',
          confidence: 'strong-lead'
        },
        {
          title: '1636 Overland Trek to Found Hartford',
          text: 'Led roughly 100 settlers and 160 head of cattle from Newtown (Cambridge), Massachusetts across 100 miles of forest to the Connecticut River valley in June 1636, founding Hartford.',
          confidence: 'strong-lead'
        },
        {
          title: 'Honored 300 Years Later in Baltimore',
          text: 'Nearly three centuries after his death in Hartford, his descendant Dr. Thomas Hooker Powell (b. 1932, Baltimore) was christened directly in his honor.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/rev-thomas-hooker-1949-courant-statue.jpg',
          thumb: 'sources/thumbs/rev-thomas-hooker-1949-courant-statue.jpg',
          title: '"Cast Statue Of Hooker Is Finished" (Old State House Memorial) — Aug. 8, 1949 Hartford Courant',
          year: 1949,
          type: 'newspaper',
          citation: 'Hartford Courant (Hartford, CT), Monday, August 8, 1949, p. 4 (Newspapers.com)',
          notes: 'Reports completion of the 8-foot bronze statue of Hartford founder Thomas Hooker sculpted by Mrs. Robert H. Wadsworth for the Society of the Descendants of the Founders of Hartford.'
        }
      ],
      sources: [
        { label: 'Hartford Courant — Cast Statue of Thomas Hooker Finished (Aug. 8, 1949, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/370038224/' },
        { label: 'ConnecticutHistory.org — Thomas Hooker, "Father of Connecticut"', url: 'https://connecticuthistory.org/' },
        { label: 'Edward Hooker, The Descendants of Rev. Thomas Hooker (1909)', url: 'https://archive.org/' },
        { label: 'Fundamental Orders of Connecticut (1639, Avalon Project — Yale Law School)', url: 'https://avalon.law.yale.edu/' }
      ],
      chartNotes: 'The proposed link to Rev. Samuel Hooker lacks a local primary record. Compare the town birth entry with the family named in the original will or distribution. A shared surname or public office cannot establish this connection.',
    },

    {
      id: 'capt-thomas-willett',
      name: 'Capt. Thomas Willett',
      dates: 'c. 1605 – Aug. 4, 1674',
      birthYear: 1605,
      deathYear: 1674,
      birthPlace: 'Barley, Hertfordshire, England',
      deathPlace: 'Swansea, Plymouth Colony',
      branch: 'rustin',
      generation: 12,
      status: 'strong-lead',
      tagline: 'First English Mayor of New York City (1665 & 1667), Plymouth Colony magistrate & co-founder of Swansea',
      summary:
        'Proposed family history pending verification. Born c. 1605 in Barley, Hertfordshire, England, raised among the Pilgrim congregation in Leiden, Netherlands (where he became fluent in Dutch), and sailed to Plymouth Colony around 1630. A prosperous transatlantic merchant, Plymouth Assistant (magistrate), and military captain who replaced Myles Standish as commander of Plymouth’s militia. Following England’s peaceful 1664 takeover of New Amsterdam, Governor Richard Nicolls appointed Willett as the First English Mayor of New York City (serving 1665–66 and 1667–68) specifically because his fluency in Dutch and trusted character united Dutch burghers and English newcomers. Later co-founded Swansea, Massachusetts, where he is buried at Little Neck Cemetery (East Providence, RI).',
      tidbits: [
        {
          title: '1913 New York Times Monument Unveiling & NYC City Hall Tablet (Henry Bacon)',
          text: 'Two major 1913 New York Times features chronicle the City Club of New York’s Oct. 18, 1913 Westerly granite boulder dedication at Bullock’s Cove, East Providence (with halftone photos of both the monument and his original 1674 slate headstone!) and Mayor Gaynor’s committee commissioning Lincoln Memorial architect Henry Bacon to design a City Hall memorial tablet in Willett’s honor.',
          confidence: 'verified'
        },
        {
          title: 'First English Mayor of New York City (1665 & 1667)',
          text: 'Selected by Royal Governor Richard Nicolls in June 1665 to inaugurate English municipal government in newly renamed New York City—winning over Dutch New Amsterdammers through his Leiden upbringing, fluent Dutch, and reputation for fair dealing.',
          confidence: 'strong-lead'
        },
        {
          title: 'Plymouth Colony Magistrate & Successor to Capt. Myles Standish',
          text: 'Arrived in Plymouth Colony c. 1630, married Mary Browne in 1636, managed Plymouth’s Kennebec trading post, served as Assistant to the Governor, and succeeded Myles Standish as Captain of Plymouth’s militia.',
          confidence: 'strong-lead'
        },
        {
          title: 'Willett Memorial Boulder at Little Neck Cemetery',
          text: 'Co-founded Swansea, Plymouth Colony; his 1674 slate headstone and 1913 boulder grave marker in East Providence, Rhode Island read: “Here lyeth ye body of ye wor Thomas Willett esq who died August ye 4 in ye 64th year of his age, 1674 — Ye First Mayor of New York and Twice Did Sustain ye Place.”',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/capt-thomas-willett-1913-nyt-monument.jpg',
          thumb: 'sources/thumbs/capt-thomas-willett-1913-nyt-monument.jpg',
          title: '"City Club Honors Thomas Willett, First Mayor of NYC" (Monument & 1674 Headstone Photos) — Oct. 19, 1913 NYT',
          year: 1913,
          type: 'newspaper',
          citation: 'The New York Times, Sunday, October 19, 1913, p. 34 (Newspapers.com)',
          notes: 'Illustrated feature covering the Oct. 18, 1913 Westerly granite boulder unveiling at East Providence, RI by the City Club of New York, with halftone photos of both the boulder (inscribed 1610–1674) and the original 1674 slate headstone.'
        },
        {
          file: 'sources/capt-thomas-willett-1913-nyt-tablet.jpg',
          thumb: 'sources/thumbs/capt-thomas-willett-1913-nyt-tablet.jpg',
          title: '"City Hall Tablet to First Mayor" (Designed by Henry Bacon) — Nov. 17, 1913 New York Times',
          year: 1913,
          type: 'newspaper',
          citation: 'The New York Times, Monday, November 17, 1913, p. 3 (Newspapers.com)',
          notes: 'Reports Mayor Gaynor’s committee commissioning Lincoln Memorial architect Henry Bacon to design a City Hall memorial tablet honoring Thomas Willett, recounting his peacemaking role across English, Dutch, French, and Indigenous communities.'
        }
      ],
      sources: [
        { label: 'The New York Times — City Club Monument Unveiling & 1674 Headstone Photo (Oct. 19, 1913, p. 34 via Newspapers.com)', url: 'https://www.newspapers.com/image/20327198/' },
        { label: 'The New York Times — City Hall Memorial Tablet by Henry Bacon (Nov. 17, 1913, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/20320120/' },
        { label: 'NYC Department of Records — Mayors of New York City (Thomas Willett, 1665 & 1667)', url: 'https://www.nyc.gov/' },
        { label: 'Robert Charles Anderson, The Great Migration Begins (NEHGS — Thomas Willett)', url: 'https://www.americanancestors.org/' },
        { label: 'Little Neck Cemetery, East Providence, RI — Capt. Thomas Willett Gravestone', url: 'https://www.findagrave.com/' }
      ],
      chartNotes: 'The proposed link to Mary (Willett) Hooker lacks a local primary record. Compare the town birth entry with the family named in the original will or distribution. A shared surname or public office cannot establish this connection.',
    },

    {
      id: 'mary-browne',
      name: 'Mary (Browne) Willett',
      maidenName: 'Browne',
      dates: 'c. 1612 – Jan. 8, 1669',
      birthYear: 1612,
      deathYear: 1669,
      birthPlace: 'England',
      deathPlace: 'Swansea, Plymouth Colony',
      branch: 'rustin',
      generation: 12,
      status: 'strong-lead',
      tagline: 'Wife of NYC’s First English Mayor Capt. Thomas Willett & daughter of Plymouth Colony Assistant John Browne',
      summary:
        'Proposed family history pending verification. Born c. 1612 in England, daughter of prominent Plymouth Colony magistrate and Rehoboth/Swansea founder John Browne. Married Capt. Thomas Willett in Plymouth Colony on July 6, 1636; together they raised 13 children, including Mary (Willett) Hooker. Died January 8, 1669 in Swansea, Plymouth Colony.',
      tidbits: [
        {
          title: 'Plymouth Colony First Family (Married July 6, 1636)',
          text: 'Her father John Browne was a close Leiden-era ally of the Pilgrims and a Plymouth Colony Assistant; her 1636 marriage to Capt. Thomas Willett united two foundational Plymouth merchant-magistrate households.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Robert Charles Anderson, The Great Migration Begins (NEHGS — John Browne & Thomas Willett)', url: 'https://www.americanancestors.org/' },
        { label: 'Plymouth Colony Vital Records (Marriage, July 6, 1636)', url: 'https://www.familysearch.org/' }
      ],
      chartNotes: 'The proposed link to Mary (Willett) Hooker lacks a local primary record. Compare the town birth entry with the family named in the original will or distribution. A shared surname or public office cannot establish this connection.',
    }
  ]);

  // =========================================================================
  // 2. EDGES — CROSS-FILE BRYANT BRIDGE + FULL POWELL / RUSTIN / MORRIS GRAPH
  // =========================================================================
  D.addEdges([
    // --- Cross-file bridge into Bryant (Gen 1 -> Gen 0 & Gen 1 spouse) ---
    { from: 'ric-bryant', to: 'margaret-powell-bryant', type: 'spouse' },
    { from: 'margaret-powell-bryant', to: 'caroline-bryant', type: 'parent' },
    { from: 'margaret-powell-bryant', to: 'rustin-bryant', type: 'parent' },
    { from: 'margaret-powell-bryant', to: 'jack-bryant', type: 'parent' },

    // --- Gen 2 -> Gen 1 (Philip Noble Powell & Margie Morris Powell -> 4 children) ---
    { from: 'philip-noble-powell', to: 'margie-morris-powell', type: 'spouse' },
    { from: 'philip-noble-powell', to: 'margaret-powell-bryant', type: 'parent' },
    { from: 'margie-morris-powell', to: 'margaret-powell-bryant', type: 'parent' },
    { from: 'philip-noble-powell', to: 'missy-powell-adams', type: 'parent' },
    { from: 'margie-morris-powell', to: 'missy-powell-adams', type: 'parent' },
    { from: 'philip-noble-powell', to: 'noby-powell', type: 'parent' },
    { from: 'margie-morris-powell', to: 'noby-powell', type: 'parent' },
    { from: 'philip-noble-powell', to: 'molly-powell-finney', type: 'parent' },
    { from: 'margie-morris-powell', to: 'molly-powell-finney', type: 'parent' },

    // --- Gen 2 Morris spouse ---
    { from: 'kathy-morris-loomis', to: 'bob-loomis', type: 'spouse' },

    // --- Gen 3 -> Gen 2 (Bishop Noble Powell & Mary Wilkins Rustin -> Philip & Dr. Thomas Hooker Powell) ---
    { from: 'noble-cilley-powell', to: 'mary-wilkins-rustin', type: 'spouse' },
    { from: 'noble-cilley-powell', to: 'philip-noble-powell', type: 'parent' },
    { from: 'mary-wilkins-rustin', to: 'philip-noble-powell', type: 'parent' },
    { from: 'noble-cilley-powell', to: 'thomas-hooker-powell', type: 'parent' },
    { from: 'mary-wilkins-rustin', to: 'thomas-hooker-powell', type: 'parent' },

    { from: 'owen-morris-sr', to: 'priscilla-spalding-morris', type: 'spouse' },
    { from: 'owen-morris-sr', to: 'margie-morris-powell', type: 'parent' },
    { from: 'priscilla-spalding-morris', to: 'margie-morris-powell', type: 'parent' },
    { from: 'owen-morris-sr', to: 'owen-morris-jr', type: 'parent' },
    { from: 'priscilla-spalding-morris', to: 'owen-morris-jr', type: 'parent' },
    { from: 'owen-morris-sr', to: 'kathy-morris-loomis', type: 'parent' },
    { from: 'priscilla-spalding-morris', to: 'kathy-morris-loomis', type: 'parent' },

    // --- Gen 4 -> Gen 3 (Morris, Spalding, Powell & Rustin) ---
    { from: 'thomas-owen-morris-jr', to: 'addie-glenn-morris', type: 'spouse' },
    { from: 'thomas-owen-morris-jr', to: 'owen-morris-sr', type: 'parent' },
    { from: 'addie-glenn-morris', to: 'owen-morris-sr', type: 'parent' },

    { from: 'basil-d-spalding', to: 'margaret-cannon-spalding', type: 'spouse' },
    { from: 'basil-d-spalding', to: 'priscilla-spalding-morris', type: 'parent' },
    { from: 'margaret-cannon-spalding', to: 'priscilla-spalding-morris', type: 'parent' },

    { from: 'benjamin-shelley-powell', to: 'mary-whitman-powell', type: 'spouse' },
    { from: 'benjamin-shelley-powell', to: 'noble-cilley-powell', type: 'parent' },
    { from: 'mary-whitman-powell', to: 'noble-cilley-powell', type: 'parent' },

    { from: 'frederick-rustin', to: 'grace-frances-how', type: 'spouse' },
    { from: 'frederick-rustin', to: 'mary-wilkins-rustin', type: 'parent' },
    { from: 'grace-frances-how', to: 'mary-wilkins-rustin', type: 'parent' },
    { from: 'frederick-rustin', to: 'jennette-how-rustin', type: 'parent' },
    { from: 'grace-frances-how', to: 'jennette-how-rustin', type: 'parent' },

    // --- Gen 5 -> Gen 4 (All verified: Morris, Powell, Whitman, Rustin, How) ---
    { from: 'thomas-owen-morris-sr', to: 'mary-ann-morris', type: 'spouse' },
    { from: 'thomas-owen-morris-sr', to: 'thomas-owen-morris-jr', type: 'parent' },
    { from: 'mary-ann-morris', to: 'thomas-owen-morris-jr', type: 'parent' },

    { from: 'seymour-h-powell', to: 'josephine-judson-rice', type: 'spouse' },
    { from: 'seymour-h-powell', to: 'benjamin-shelley-powell', type: 'parent' },
    { from: 'josephine-judson-rice', to: 'benjamin-shelley-powell', type: 'parent' },

    { from: 'james-kast-whitman-sr', to: 'mary-brown-mccall', type: 'spouse' },
    { from: 'james-kast-whitman-sr', to: 'mary-whitman-powell', type: 'candidate-parent' },
    { from: 'mary-brown-mccall', to: 'mary-whitman-powell', type: 'candidate-parent' },

    { from: 'charles-bradley-rustin', to: 'mary-elizabeth-wilkins', type: 'spouse' },
    { from: 'charles-bradley-rustin', to: 'frederick-rustin', type: 'parent' },
    { from: 'mary-elizabeth-wilkins', to: 'frederick-rustin', type: 'parent' },
    { from: 'charles-bradley-rustin', to: 'henry-b-rustin', type: 'parent' },
    { from: 'mary-elizabeth-wilkins', to: 'henry-b-rustin', type: 'parent' },

    { from: 'george-calvin-how', to: 'frances-hooker-seeley', type: 'spouse' },
    { from: 'george-calvin-how', to: 'grace-frances-how', type: 'parent' },
    { from: 'frances-hooker-seeley', to: 'grace-frances-how', type: 'parent' },

    // --- Gen 6 -> Gen 5 ---
    { from: 'seymour-powell-jr', to: 'martha-ursula-cowling', type: 'spouse' },
    { from: 'seymour-powell-jr', to: 'seymour-h-powell', type: 'candidate-parent' },
    { from: 'martha-ursula-cowling', to: 'seymour-h-powell', type: 'candidate-parent' },

    { from: 'rev-william-rice', to: 'charlotte-huddleston-rice', type: 'spouse' },
    { from: 'rev-william-rice', to: 'josephine-judson-rice', type: 'parent' },
    { from: 'charlotte-huddleston-rice', to: 'josephine-judson-rice', type: 'parent' },

    { from: 'daniel-whitman', to: 'sarah-kast', type: 'spouse' },
    { from: 'daniel-whitman', to: 'james-kast-whitman-sr', type: 'candidate-parent' },
    { from: 'sarah-kast', to: 'james-kast-whitman-sr', type: 'candidate-parent' },

    { from: 'james-rustin', to: 'sarah-louise-dickerman', type: 'spouse' },
    { from: 'james-rustin', to: 'charles-bradley-rustin', type: 'candidate-parent' },
    { from: 'sarah-louise-dickerman', to: 'charles-bradley-rustin', type: 'parent' },

    { from: 'raymond-hoyt-seeley', to: 'catharine-lucina-cowles', type: 'spouse' },
    { from: 'raymond-hoyt-seeley', to: 'frances-hooker-seeley', type: 'parent' },
    { from: 'catharine-lucina-cowles', to: 'frances-hooker-seeley', type: 'candidate-parent' },

    // --- Gen 7 -> Gen 6 ---
    { from: 'seymour-powell-sr', to: 'seymour-powell-jr', type: 'candidate-parent' },

    { from: 'zachariah-whitman-ii', to: 'elizabeth-gates', type: 'spouse' },
    { from: 'zachariah-whitman-ii', to: 'daniel-whitman', type: 'candidate-parent' },
    { from: 'elizabeth-gates', to: 'daniel-whitman', type: 'candidate-parent' },

    { from: 'philip-godfrid-kast', to: 'sarah-mchard', type: 'spouse' },
    { from: 'philip-godfrid-kast', to: 'sarah-kast', type: 'candidate-parent' },
    { from: 'sarah-mchard', to: 'sarah-kast', type: 'candidate-parent' },

    { from: 'simeon-dickerman', to: 'sarah-louise-dickerman', type: 'candidate-parent' },

    { from: 'timothy-cowles', to: 'catherine-deming', type: 'spouse' },
    { from: 'timothy-cowles', to: 'catharine-lucina-cowles', type: 'candidate-parent' },
    { from: 'catherine-deming', to: 'catharine-lucina-cowles', type: 'candidate-parent' },

    // --- Gen 8 -> Gen 7 ---
    { from: 'deacon-john-whitman-1688', to: 'margaret-clark', type: 'spouse' },
    { from: 'deacon-john-whitman-1688', to: 'zachariah-whitman-ii', type: 'candidate-parent' },
    { from: 'margaret-clark', to: 'zachariah-whitman-ii', type: 'candidate-parent' },

    { from: 'isaac-dickerman', to: 'sybil-sperry', type: 'spouse' },
    { from: 'isaac-dickerman', to: 'simeon-dickerman', type: 'candidate-parent' },
    { from: 'sybil-sperry', to: 'simeon-dickerman', type: 'candidate-parent' },

    { from: 'isaac-cowles', to: 'lucina-hooker', type: 'spouse' },
    { from: 'isaac-cowles', to: 'timothy-cowles', type: 'candidate-parent' },
    { from: 'lucina-hooker', to: 'timothy-cowles', type: 'candidate-parent' },

    // --- Gen 9 -> Gen 8 ---
    { from: 'zachariah-whitman-1644', to: 'sarah-alcock', type: 'spouse' },
    { from: 'zachariah-whitman-1644', to: 'deacon-john-whitman-1688', type: 'candidate-parent' },
    { from: 'sarah-alcock', to: 'deacon-john-whitman-1688', type: 'candidate-parent' },

    { from: 'roger-hooker', to: 'anna-kellogg', type: 'spouse' },
    { from: 'roger-hooker', to: 'lucina-hooker', type: 'candidate-parent' },
    { from: 'anna-kellogg', to: 'lucina-hooker', type: 'candidate-parent' },

    // --- Gen 10 -> Gen 9 ---
    { from: 'deacon-john-whitman-1602', to: 'zachariah-whitman-1644', type: 'candidate-parent' },

    { from: 'hon-john-hooker', to: 'abigail-stanley', type: 'spouse' },
    { from: 'hon-john-hooker', to: 'roger-hooker', type: 'candidate-parent' },
    { from: 'abigail-stanley', to: 'roger-hooker', type: 'candidate-parent' },

    // --- Gen 11 -> Gen 10 ---
    { from: 'rev-samuel-hooker', to: 'mary-willett', type: 'spouse' },
    { from: 'rev-samuel-hooker', to: 'hon-john-hooker', type: 'candidate-parent' },
    { from: 'mary-willett', to: 'hon-john-hooker', type: 'candidate-parent' },

    // --- Gen 12 -> Gen 11 ---
    { from: 'rev-thomas-hooker', to: 'rev-samuel-hooker', type: 'candidate-parent' },

    { from: 'capt-thomas-willett', to: 'mary-browne', type: 'spouse' },
    { from: 'capt-thomas-willett', to: 'mary-willett', type: 'candidate-parent' },
    { from: 'mary-browne', to: 'mary-willett', type: 'candidate-parent' }
  ]);

  // =========================================================================
  // 3. CHRONOLOGICAL TIMELINE — POWELL, RUSTIN/HOOKER/WILLETT & MORRIS (29 entries)
  // =========================================================================
  D.addTimeline([
    {
      id: 'tl-powell-hooker-1636',
      year: '1636–39',
      sortYear: 1636,
      title: 'Research lead · Rev. Thomas Hooker Founds Hartford & Inspires the Fundamental Orders of Connecticut',
      text: 'The family connection and event need independent documentation. Puritan theologian Rev. Thomas Hooker leads settlers overland from Cambridge to found Hartford (1636) and preaches his landmark May 31, 1638 sermon (“the foundation of authority is laid in the free consent of the people”), inspiring the Fundamental Orders of Connecticut (1639).',
      branch: 'rustin',
      personIds: ['rev-thomas-hooker', 'rev-samuel-hooker']
    },
    {
      id: 'tl-powell-whitman-1638',
      year: '1638',
      sortYear: 1638,
      title: 'Research lead · Deacon John Whitman Settles in Weymouth, Massachusetts',
      text: 'The family connection and event need independent documentation. English Puritan immigrant Deacon John Whitman (c. 1602–1692) settles in Weymouth, Massachusetts Bay, becoming town ensign, church deacon, and progenitor of the Whitman line reaching Alabama and Baltimore.',
      branch: 'powell',
      personIds: ['deacon-john-whitman-1602', 'zachariah-whitman-1644']
    },
    {
      id: 'tl-powell-willett-1665',
      year: '1665 & 1667',
      sortYear: 1665,
      title: 'Research lead · Capt. Thomas Willett Becomes First English Mayor of New York City',
      text: 'The family connection and event need independent documentation. Following England’s 1664 acquisition of New Amsterdam, Leiden-raised, Dutch-speaking Plymouth magistrate Capt. Thomas Willett is appointed First English Mayor of New York City, serving two terms (1665 & 1667).',
      branch: 'rustin',
      personIds: ['capt-thomas-willett', 'mary-browne', 'mary-willett']
    },
    {
      id: 'tl-powell-harvard-1668',
      year: '1668',
      sortYear: 1668,
      title: 'Research lead · Rev. Zachariah Whitman Graduates Harvard College (Class of 1668)',
      text: 'The family connection and event need independent documentation. Following Rev. Samuel Hooker (Harvard 1653), Weymouth-born Zachariah Whitman graduates Harvard College in 1668 and serves an extraordinary 56 years as the first settled minister of Hull, Massachusetts.',
      branch: 'powell',
      personIds: ['zachariah-whitman-1644', 'sarah-alcock', 'rev-samuel-hooker']
    },
    {
      id: 'tl-powell-hooker-court-1724',
      year: '1724–32',
      sortYear: 1724,
      title: 'Research lead · Hon. John Hooker Serves on the Connecticut Superior Court',
      text: 'The family connection and event need independent documentation. Six-term Speaker of the Connecticut Lower House and 11-year Governor’s Council Assistant Hon. John Hooker, Esq.—grandson of both Rev. Thomas Hooker and Capt. Thomas Willett—sits on the Connecticut Superior Court from his homestead beneath Farmington’s "Hooker Elm."',
      branch: 'rustin',
      personIds: ['hon-john-hooker', 'abigail-stanley']
    },
    {
      id: 'tl-powell-kast-1774',
      year: '1774–81',
      sortYear: 1774,
      title: 'Research lead · Dr. Philip Godfrid Kast’s “Sign of the Lion and Mortar” in Salem',
      text: 'The family connection and event need independent documentation. Salem colonial apothecary Dr. Philip Godfrid Kast issues his famous 1774 broadside (now at NYPL) with a trade card by Nathaniel Hurd, signs the Loyalist address to Gov. Gage, relocates to Londonderry, NH, and dies Sept. 6, 1781 from a horse fall while visiting a patient.',
      branch: 'powell',
      personIds: ['philip-godfrid-kast', 'sarah-mchard', 'sarah-kast']
    },
    {
      id: 'tl-powell-revwar-1776',
      year: '1776',
      sortYear: 1776,
      title: 'Research lead · Lt. Isaac Dickerman (New York Campaign) & Pvt. Zachariah Whitman II Serve in the Revolution',
      text: 'The family connection and event need independent documentation. 2nd Lt. Isaac Dickerman marches with Gen. James Wadsworth’s Connecticut Brigade in the 1776 New York Campaign, while Pvt. Zachariah Whitman II (DAR Patriot #A124947) serves in the Massachusetts Militia.',
      branch: 'rustin',
      personIds: ['isaac-dickerman', 'zachariah-whitman-ii']
    },
    {
      id: 'tl-powell-lowndes-1830',
      year: '1830–31',
      sortYear: 1830,
      title: 'Research lead · Seymour Powell Jr. Becomes First Circuit Court Clerk of Lowndes County, Alabama',
      text: 'The family connection and event need independent documentation. Pioneer Seymour Powell Jr. serves as the inaugural Circuit Court Clerk of newly formed Lowndes County, recording the 1831 Hayneville town square deed.',
      branch: 'powell',
      personIds: ['seymour-powell-jr', 'martha-ursula-cowling', 'seymour-h-powell']
    },
    {
      id: 'tl-powell-rice-1833',
      year: 'June 1833',
      sortYear: 1833,
      title: 'Josephine Judson Rice Born Near Prattville, Autauga County, Alabama',
      text: 'The handwritten obituary abstract places Josephine Rice’s birth near Prattville in June 1833. The space for the day is blank.',
      branch: 'powell',
      personIds: ['rev-william-rice', 'charlotte-huddleston-rice', 'josephine-judson-rice']
    },
    {
      id: 'tl-powell-amistad-1841',
      year: '1841',
      sortYear: 1841,
      title: 'Research lead · Maj. Timothy Cowles Shelters Freed Amistad Survivor Kagne in Farmington',
      text: 'The family connection and event need independent documentation. Following the U.S. Supreme Court’s landmark 1841 ruling freeing the African captives of La Amistad, Maj. Timothy Cowles shelters young Mende girl Kagne at his 1815 Main Street home in Farmington, CT (now part of Miss Porter’s School), while brother Horace shelters Teme.',
      branch: 'rustin',
      personIds: ['timothy-cowles', 'catherine-deming', 'catharine-lucina-cowles']
    },
    {
      id: 'tl-powell-marriage-1852',
      year: 'Aug. 24, 1852',
      sortYear: 1852,
      title: 'Seymour H. Powell and Josephine Rice marry in Lowndes County',
      text: 'The August 19 license names the couple and the return gives August 24, 1852. This record predates the birth of Benjamin Shelley Powell. The 1880 continuation page omits the parents.',
      branch: 'powell',
      personIds: ['seymour-h-powell', 'josephine-judson-rice', 'benjamin-shelley-powell']
    },
    {
      id: 'tl-powell-wilkins-1857',
      year: '1857',
      sortYear: 1857,
      title: 'Research lead · Mary Elizabeth Wilkins’s 27-Day Steamboat Voyage to Found Sioux City’s First School',
      text: 'Ohio-born educator Mary Elizabeth Wilkins (later Mrs. Charles Bradley Rustin) endures a 27-day Missouri River steamboat passage to open the very first school in Sioux City and northwestern Iowa.',
      branch: 'rustin',
      personIds: ['mary-elizabeth-wilkins', 'charles-bradley-rustin']
    },
    {
      id: 'tl-powell-seeley-paris-1858',
      year: '1858–60',
      sortYear: 1858,
      title: 'Research lead · Rev. Raymond Hoyt Seeley Leads the American Chapel in Paris',
      text: 'The family connection and event need independent documentation. Yale-educated clergyman Rev. Raymond Hoyt Seeley, D.D. serves as pastor of the American Chapel in Paris, France during the Second Empire before returning to found North Congregational Church in Haverhill, MA.',
      branch: 'rustin',
      personIds: ['raymond-hoyt-seeley', 'frances-hooker-seeley']
    },
    {
      id: 'tl-powell-rustin-1898',
      year: 'June 14, 1898',
      sortYear: 1898,
      title: 'Dr. Frederick Rustin & Grace Frances How Marry in Haverhill, Massachusetts',
      text: 'The Haverhill marriage register names Frederick Rustin and Grace F. How and their parents Charles B. Rustin, Mary W. Wilkins, George C. How and Frances Seeley.',
      branch: 'rustin',
      personIds: ['frederick-rustin', 'grace-frances-how', 'charles-bradley-rustin', 'george-calvin-how']
    },
    {
      id: 'tl-powell-henry-rustin-1898',
      year: '1898–1904',
      sortYear: 1898,
      title: 'Research lead · Henry B. Rustin Illuminates Three Consecutive World’s Fairs',
      text: 'Omaha electrical pioneer Henry B. Rustin assists Luther Stieringer at the 1898 Omaha Trans-Mississippi Exposition, directs the glowing Electric Tower at the 1901 Buffalo Pan-American Exposition, and serves as Chief Electrical Engineer of the 1904 St. Louis World’s Fair.',
      branch: 'rustin',
      personIds: ['henry-b-rustin', 'charles-bradley-rustin']
    },
    {
      id: 'tl-powell-nome-1900',
      year: 'July 1900',
      sortYear: 1900,
      title: 'Charles B. Rustin’s death in Nome',
      text: 'The August 6 Omaha Daily Bee reports that Charles B. Rustin died of pneumonia on July 18 and that three men returned with his body.',
      branch: 'rustin',
      personIds: ['charles-bradley-rustin', 'mary-elizabeth-wilkins']
    },
    {
      id: 'tl-powell-spalding-1906',
      year: '1906–20',
      sortYear: 1906,
      title: 'Priscilla Spalding in Virginia and Maryland',
      text: 'Entry 764 gives October 16, 1906 and parents B. D. and M. C. Spalding. Her death certificate supplies Richmond. The 1920 schedule places the family in Harford County, Maryland.',
      branch: 'morris',
      personIds: ['priscilla-spalding-morris', 'basil-d-spalding', 'margaret-cannon-spalding', 'thomas-owen-morris-sr', 'mary-ann-morris', 'thomas-owen-morris-jr']
    },
    {
      id: 'tl-powell-rustin-shooting-1908',
      year: 'Sept.–Dec. 1908',
      sortYear: 1908,
      title: 'Omaha shooting, inquest and acquittal of Charles Davis',
      text: 'The inquest heard testimony about an alleged agreement. The verdict did not identify the shooter. Charles Davis was prosecuted and acquitted in December.',
      branch: 'rustin',
      personIds: ['frederick-rustin', 'grace-frances-how', 'mary-wilkins-rustin', 'jennette-how-rustin']
    },
    {
      id: 'tl-powell-louisville-1910',
      year: 'Nov. 15, 1910',
      sortYear: 1910,
      title: 'Louisville jury awards Grace Rustin $31,200',
      text: 'The 1910 report describes five suits combined for trial. It reports a $31,200 verdict and anticipates a possible appeal. The earlier paper speculated about the widow’s motives.',
      branch: 'rustin',
      personIds: ['grace-frances-how', 'frederick-rustin']
    },
    {
      id: 'tl-powell-morris-1930',
      year: '1930',
      sortYear: 1930,
      title: 'Philip Noble Powell Born in Charlottesville; Owen Morris & Priscilla Spalding Wed in Richmond',
      text: 'Philip N. Powell is three months old on the Charlottesville schedule. Owen Morris and Priscilla Moore Spalding married in Richmond on June 7.',
      branch: 'morris',
      personIds: ['philip-noble-powell', 'owen-morris-sr', 'priscilla-spalding-morris', 'thomas-owen-morris-jr', 'addie-glenn-morris']
    },
    {
      id: 'tl-powell-bishop-1937',
      year: '1937–63',
      sortYear: 1937,
      title: 'Research lead · Bishop Noble Cilley Powell: Dean of Washington National Cathedral & 9th Bishop of Maryland',
      text: 'After beloved years as UVA’s "Parson Powell" and Rector of Emmanuel Church Baltimore, Noble Cilley Powell serves as Dean of Washington National Cathedral (1937–41, 4500 Cathedral Ave NW) and 9th Episcopal Bishop of Maryland (1943–63, 3601 N. Charles St.).',
      branch: 'powell',
      personIds: ['noble-cilley-powell', 'mary-wilkins-rustin']
    },
    {
      id: 'tl-powell-consecration-1941',
      year: 'Oct. 17, 1941',
      sortYear: 1941,
      title: 'The Sun announces Noble Powell’s consecration',
      text: 'The newspaper identifies Noble, his wife and sons Philip and Thomas in the photograph. It reports his mother’s arrival and the arrangements for the ceremony at Emmanuel Church.',
      branch: 'powell',
      personIds: ['noble-cilley-powell', 'mary-wilkins-rustin', 'philip-noble-powell', 'mary-whitman-powell']
    },
    {
      id: 'tl-powell-pentucket-1943',
      year: 'Jan. 12, 1943',
      sortYear: 1943,
      title: 'Grace How Rustin dies in Charlottesville',
      text: 'Her Virginia certificate records death in Charlottesville on January 12, 1943 and lists Pentucket as her usual residence.',
      branch: 'rustin',
      personIds: ['grace-frances-how', 'mary-wilkins-rustin', 'jennette-how-rustin']
    },
    {
      id: 'tl-powell-wedding-1954',
      year: 'Aug. 28, 1954',
      sortYear: 1954,
      title: 'Philip Noble Powell and Margaret Glenn Morris marry in Richmond',
      text: 'Bishop Noble C. Powell officiated on August 28. The Virginia certificate names Owen Morris and Priscilla Spalding as the bride’s parents. The groom was an engineer.',
      branch: 'morris',
      personIds: ['philip-noble-powell', 'margie-morris-powell', 'owen-morris-sr', 'priscilla-spalding-morris', 'noble-cilley-powell']
    },
    {
      id: 'tl-powell-morris-1960',
      year: 'Jan. 27, 1960',
      sortYear: 1960,
      title: 'Owen Morris Sr. Dies in Richmond After Fiberglas & Civil Engineering Career',
      text: 'Owen Morris died January 27 at Richmond Memorial Hospital. The death return lists civil engineering and concrete structures. A 1942 draft card names Owens-Corning Fiberglas.',
      branch: 'morris',
      personIds: ['owen-morris-sr', 'priscilla-spalding-morris', 'margie-morris-powell', 'owen-morris-jr', 'kathy-morris-loomis']
    },
    {
      id: 'tl-powell-vietnam-1967',
      year: '1967–68',
      sortYear: 1967,
      title: 'Research lead · Dr. Thomas Hooker Powell Serves as Orthopedic Surgeon in South Vietnam',
      text: 'Princeton ’54 and Johns Hopkins M.D. ’62 orthopedic surgeon Dr. Thomas Hooker Powell serves at Can Tho Municipal Hospital in South Vietnam’s Mekong Delta during 1967–68.',
      branch: 'powell',
      personIds: ['thomas-hooker-powell']
    },
    {
      id: 'tl-powell-mhgp-1975',
      year: '1970s–2010s',
      sortYear: 1975,
      title: 'Research lead · Margie Morris Powell’s 50-Year Stewardship of the Maryland House & Garden Pilgrimage',
      text: 'Margaret Glenn "Margie" Morris Powell devotes five decades—including 20 years as Executive Director—to the Maryland House and Garden Pilgrimage alongside NSCDA-MD, Hardy Garden Club, and Sheppard Pratt service.',
      branch: 'morris',
      personIds: ['margie-morris-powell', 'margaret-powell-bryant']
    },
    {
      id: 'tl-powell-themis-2008',
      year: '2008–26',
      sortYear: 2008,
      title: 'Research lead · Priscilla "Missy" (Powell) Adams Co-Founds Themis Bar Review',
      text: 'Educator and legal-prep pioneer Priscilla "Missy" (Powell) Adams (1956–2026) co-founds Themis Bar Review while her siblings Margaret Bryant, Noby Powell, and Molly Finney carry forward Baltimore’s Powell–Morris traditions.',
      branch: 'powell',
      personIds: ['missy-powell-adams', 'margaret-powell-bryant', 'noby-powell', 'molly-powell-finney']
    },
    {
      id: 'tl-powell-philip-2018',
      year: 'Sept. 29, 2018',
      sortYear: 2018,
      title: 'Philip Noble Powell dies in Ruxton at 88',
      text: 'The October 3 Sun obituary says he died at home on Saturday, corresponding to September 29. It reports 64 years of marriage to Margaret Morris.',
      branch: 'powell',
      personIds: ['philip-noble-powell', 'margie-morris-powell']
    }
  ]);

  // =========================================================================
  // 4. STRUCTURED TYPED PRINT TRANSCRIPTS (92/92 POWELL, RUSTIN & MORRIS SCANS)
  // =========================================================================
  const DOC_PRINTS = {
    'sources/powell-rice-1852-al-marriage.jpg': {
      transcript: [
        '### LOWNDES COUNTY, ALABAMA — MARRIAGE LICENSE & RETURN (PAGE 138)',
        'State & County: The State of Alabama, Lowndes County',
        'License Issued: 19th day of August, A.D. 1852 (77th Year of American Independence)',
        'Probate Judge: E. H. Cook [Seal], J.P.L.C.',
        '### VERBATIM LICENSE TEXT',
        '> "To any ordained or licensed Minister of the Gospel, Judge of the Circuit or County Court, or Justice of the Peace — Greeting: You are hereby authorized to celebrate the rites of Matrimony between Seymour H. Powell and Josephine Rice, and this shall be your sufficient authority for so doing."',
        '### CERTIFICATE OF EXECUTION',
        'Date Executed: 24th day of August, 1852',
        'Officiant: David B. Smedley, M.G. [Minister of the Gospel]'
      ].join('\n')
    },
    'sources/seymour-powell-1860-census.jpg': {
      transcript: [
        '### LOWNDES COUNTY • 1860 • PAGE 18',
        'Post office: Hayneville, Ala.',
        'Line 1: J. J. Powell, 27, female, Alabama',
        'Line 5: B. S. [ditto Powell], 7/12 [seven months], male, Alabama',
        '[Seymour is not visible here. The schedule supplies no relationship column.]'
      ].join('\n')
    },
    'sources/mary-whitman-1860-census.jpg': {
      transcript: [
        '### LOWNDES COUNTY • 1860',
        'Lines: 18–27',
        'James K. Whitman: 45, merchant, Virginia',
        'M. B.: 37, South Carolina',
        'M. B.: 3, Alabama',
        '[The entries give initials and no relationships.]'
      ].join('\n')
    },
    'sources/seymour-powell-1870-census.jpg': {
      transcript: [
        '### NINTH CENSUS OF THE UNITED STATES — 1870',
        'Location: Lowndesboro, Lowndes County, Alabama',
        '### HOUSEHOLD SCHEDULE',
        'Head: Seymour H. Powell — Male, White, b. Georgia',
        'Wife: Josephine Powell — Female, White, b. Alabama',
        'Son: Benjamen [Benjamin Shelley] Powell — Male, Age 11, b. Alabama'
      ].join('\n')
    },
    'sources/seymour-powell-1880-census.jpg': {
      transcript: [
        '### LOWNDESBORO • 1880 • PAGE 7',
        'Entry: Shelley, son, 20, farming, born Alabama',
        'Father’s birthplace: Georgia',
        'Mother’s birthplace: Alabama',
        '[No surname or parental names visible. Obtain the preceding sheet.]'
      ].join('\n')
    },
    'sources/charles-rustin-1880-census.jpg': {
      transcript: [
        '### OMAHA • 1880',
        'Charles and Mary Rustin: 44 each',
        'Sons: Henry 14, Fred 10, Wilkins 8',
        'Mother: Sarah, 79, Connecticut'
      ].join('\n')
    },
    'sources/powell-whitman-1890-al-marriage.jpg': {
      transcript: [
        '### LOWNDES COUNTY, ALABAMA — MARRIAGE LICENSE & RETURN (PAGE 393)',
        'State & County: The State of Alabama, Lowndes County',
        'License Issued: 17th day of December, A.D. 1890',
        'Probate Judge: [signature blank in the lower-right entry]',
        '### VERBATIM MARRIAGE ENTRY',
        '> "You are hereby Authorized To celebrate the Rites of Matrimony between B. S. Powell and Mamie Whitman and this shall be your sufficient authority for so doing."',
        '### CERTIFICATE OF MARRIAGE',
        'Place & Date: Married at Lowndesboro on the 18th day of December, A.D. 1890',
        'Officiant: G. L. Anderson'
      ].join('\n')
    },
    'sources/rustin-how-1898-ma-marriage.jpg': {
      transcript: [
        '### MASSACHUSETTS MARRIAGE REGISTER — CITY OF HAVERHILL (1898, PAGE 12 / 350)',
        'Entry Number: 195',
        'Date & Place of Marriage: June 14, 1898 — Haverhill, Mass. (Recorded June 17, 1898)',
        '### GROOM',
        'Name: Frederick Rustin (First Marriage)',
        'Residence & Age: Omaha, Neb. — Age 28',
        'Occupation & Birthplace: Doctor — Omaha, Neb.',
        'Parents: Charles B. Rustin & Mary W. (Wilkins)',
        '### BRIDE',
        'Name: Grace F. How (First Marriage)',
        'Residence & Age: Haverhill — Age 26',
        'Occupation & Birthplace: Home — Haverhill',
        'Parents: George C. How & Frances (Seeley)',
        '### OFFICIANT',
        'Clergyman: G. H. Reed [Rev. George Hale Reed], Haverhill'
      ].join('\n')
    },
    'sources/seymour-powell-1900-census.jpg': {
      transcript: [
        '### LOWNDESBORO • 1900',
        'Seymour H. Powell: January 1817, Georgia, 83',
        'Josephine Powell: June 1833, Alabama, 66',
        'Years married: 48',
        'Children: Eight born, seven living'
      ].join('\n')
    },
    'sources/frederick-rustin-1900-census.jpg': {
      transcript: [
        '### OMAHA • 1900 • CONTINUATION',
        'Mary W.: February 1836, 64, Ohio',
        'Frederick: Electrician [as entered]',
        'Henry: Physician [as entered]',
        'Grace: Massachusetts',
        'Jennette: Connecticut',
        '[The occupations appear reversed compared with the 1898 register and press accounts. Charles is outside this image.]'
      ].join('\n')
    },
    'sources/charles-rustin-1900-nome-alaska.jpg': {
      transcript: [
        '### OMAHA DAILY BEE • AUGUST 6, 1900',
        'Headline: Back from Frozen North',
        'Subject: Return of the body of Captain Charles B. Rustin from Nome',
        '### ACCOUNT',
        '- Three young men returned with the body. The article gives July 18 as the death date.',
        '- Mr. French described the ship quarantine and the captain’s subsequent illness. Rustin was moved from the hotel to a hospital and died of pneumonia.',
        '- The report gives the family address as 205 South Thirty-seventh Street and names the Rev. Hubert C. Herring.'
      ].join('\n')
    },
    'sources/priscilla-spalding-1906-va-birth.jpg': {
      transcript: [
        '### VIRGINIA • BIRTH ENTRY 764',
        'Name: Priscilla Moore Spalding',
        'Date of birth: Oct. 16, 1906',
        'Parents: B. D. and M. C. Spalding',
        '[No city appears on this card.]'
      ].join('\n')
    },
    'sources/frederick-rustin-1908-omaha-bee.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/743890110/?match=1&terms=%22Frederick%20Rustin%22',
      transcript: [
        '### THE OMAHA EVENING BEE — SEPTEMBER 2, 1908 (FRONT PAGE, P. 1)',
        'Headline: BULLET KILLS DR. RUSTIN — POLICE DOUBT SUICIDE THEORY',
        'Location of Shooting: Front porch of 4106 Farnam Street, Omaha, Nebraska',
        'Time & Weapon: Shot with a .38-caliber pistol around 3:00 a.m.',
        'Hospital & Death: Taken to Clarkson Memorial Hospital; died at 7:00 a.m., Sept. 2, 1908',
        '### SUMMARY',
        '> Front-page breaking report detailing Omaha police skepticism toward suicide in the fatal early-morning porch shooting of prominent Omaha surgeon and former Yale baseball captain Dr. Frederick Rustin.'
      ].join('\n')
    },
    'sources/frederick-rustin-1908-shot-frontpage.jpg': {
      transcript: [
        '### THE OMAHA DAILY NEWS — SEPTEMBER 2, 1908 (FRONT PAGE SIDEBAR)',
        'Headline: Eight of Them Are Trying to Solve Mystery of the Tragedy',
        '### VERBATIM TEXT',
        '> "Eight of the city detectives are working on the Rustin case."',
        '> "Chief of Detectives Savage says that it is his intention to call for an inquest and let the jury decide the question whether Dr. Rustin was killed or committed sicide [sic]."',
        '> "Coroner Brewer has not been notified of the death of Dr. Rustin and cannot say if an inquest will be held."'
      ].join('\n')
    },
    'sources/frederick-rustin-1908-three-brothers.jpg': {
      transcript: [
        '### THE OMAHA DAILY NEWS — SEPTEMBER 2, 1908 (PAGE 1 BOXED FEATURE)',
        'Headline: LAST OF THREE BROTHERS TO MEET UNTIMELY DEATH',
        '### VERBATIM TEXT',
        '> "Dr. Rustin was the last of three sons of the late Captain C. B. Rustin, and his tragic death this morning recalls the fact that all of them met untimely deaths."',
        '> "Henry Rustin, an elder brother, an electrical engineer, contracted quick consumption and died a few years ago."',
        '> "Wilkins Rustin, another brother, died of injuries sustained while being hazed at Yale college. He had been blindfolded and ran into a wagon tongue, which penetrated his abdomen."',
        '> "Dr. Rustin’s mother, Mrs. C. B. Rustin, and one sister, Mrs. J. M. McIntosh, wife of a prominent New York attorney, are the only surviving relatives besides his wife and two daughters."',
        '> "Mrs. Frederick Rustin was Miss Grace Howe [How] of Haverhill, Mass., and it was while visiting relatives in this city about twelve years ago that she met Dr. Rustin. The wedding was held in the Massachusetts city."',
        '> "Colonel C. B. Rustin, father of the dead physician, met his death in Alaska. While on the way there he contracted pneumonia and died soon after landing. His body was brought to Omaha for burial."'
      ].join('\n')
    },
    'sources/frederick-rustin-1908-suicide-pact.jpg': {
      transcript: [
        '### THE OMAHA DAILY NEWS — SEPTEMBER 9, 1908 (FRONT PAGE, P. 1)',
        'Headline: CASE OF SUICIDE BY PROXY',
        '### VERBATIM TEXT',
        '> "An astounding, amazing and almost incredible tale of a cunning murder and suicide compact between Dr. Frederick Rustin and Mrs. Abbie C. Rice, alias Leona Bunnell, was told by Mrs. Rice at the coroner’s inquest Tuesday afternoon."',
        '> "Dr. Rustin bargained with the woman to shoot and kill him. She was to use the same revolver to commit suicide after murdering him, the double tragedy to be covered up by a cunning plan."',
        '> "Dr. Rustin’s cunning scheme to avoid her suicide being connected with his murder, almost the creation of a disordered brain, was as follows: She was to shoot him through the abdomen. The empty cartridge was then to be removed. She was to reload the weapon, take it away with her and commit suicide. This would leave only one—not two—empty cartridges in the revolver. Her death and his murder could not then be connected to the disgrace of his family, which would, however, secure his life insurance money."',
        '> "He was to be shot through the abdomen so that it would not be considered a case of suicide. They plotted the murder and suicide pact two weeks ago. Three times the woman held the revolver at Dr. Rustin’s body with her finger on the trigger to fire the fatal shot and keep the murderous pact. Three times her nerve failed her."',
        '### GOT A MAN TO DO IT',
        '> "Angered at her failure to kill him and keep their ghoulish bargain, Mrs. Rice said Dr. Rustin secured Charles Edward Davis, brother of F. H. Davis, vice president of the First National bank, as her substitute in the murder-suicidal pact."'
      ].join('\n')
    },
    'sources/frederick-rustin-1908-davis-arrested.jpg': {
      transcript: [
        '### MORNING WORLD-HERALD (OMAHA) — THURSDAY, SEPTEMBER 10, 1908 (FRONT PAGE)',
        'Headline: CHARLES E. DAVIS ARRESTED AND RELEASED ON BOND',
        'Subhead excerpt: Against the Man Suspected of the Crime',
        '### VERBATIM CORONER’S JURY VERDICT',
        '> "We find that the late Frederick Rustin came to his death by a gunshot wound about 3:30 o’clock on Wednesday, September 2, at or near his residence, 4108 Farnam street. We are clearly of the opinion that the shot was fired by some man with the intention of producing death. Also as to the manner of how or by whom the shot was fired, it is our opinion that the evidence is too indefinite to ascertain, but we recommend that the authorities continue to make a thorough investigation as to the conduct of Charles Davis in connection with the circumstances pertaining to the death of Frederick Rustin, and particularly about the time of the shooting."',
        'Coroner’s Jury: Edwin Haney (Foreman), W. L. Selby, A. I. Creigh, Frank Barrett, Charles E. Black, Victor White',
        '### ARREST, BOND & REACTIONS',
        'Bond: Charles E. Davis arrested Wednesday afternoon by Chief Donahue; released on $5,000 bond signed by brother Frederick H. Davis (VP, First National Bank).',
        'Grace Rustin: “It is not all that I had anticipated,” [she declined to discuss it further].',
        'Mrs. Abbie Rice’s Interview: Emphatically denied Dr. Rustin could have committed suicide: "He never talked of suicide but once, and that was when my nerve failed me and I could not shoot him. Then he threatened to first shoot me and kill himself afterwards."'
      ].join('\n')
    },
    'sources/frederick-rustin-1908-davis-acquitted.jpg': {
      transcript: [
        '### THE OMAHA EVENING BEE • DECEMBER 10, 1908',
        'Headline: CHARLES E. DAVIS NOT GUILTY — Acquitted on Charge of Murdering Dr. Fred Rustin',
        'Subhead: AT WORK IN BANK LADIES’ OFFICE — Mrs. Rice Is Released From Custody, but Chooses to Remain With Matron at City Jail for the Present',
        '### VERBATIM JURY VERDICT',
        '> "We, the jury duly empanelled and sworn to well and truly try and true deliverance make, between the state of Nebraska and Charles E. Davis, the prisoner at the bar, do find the defendant not guilty. — G. W. BARBER, Foreman."',
        '### TRIAL CHRONOLOGY & QUOTES',
        'Deliberations: Initial first-degree vote 11–1. Initial second-degree vote 10–2. Ninth manslaughter ballot unanimous at 6:14 a.m. [19th overall as reported].',
        'Davis, excerpt: “I knew I was not guilty and I never thought for a minute that the jury would convict me.”',
        'County Attorney English, excerpt: “I did my best to make a vigorous prosecution. Of course, it is not for me to comment on the verdict of the jury. The trial is over and the case closed.”'
      ].join('\n')
    },
    'sources/josephine-rice-powell-1909-advocate-abstract.jpg': {
      sourceUrl: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-C3SH-W367-6',
      transcript: [
        '### ALABAMA CHRISTIAN ADVOCATE — FEBRUARY 18, 1909 (ARCHIVAL ABSTRACT, P. 9)',
        'Publication Date: Feb. 18, 1909 ("2.18.09 CONT’D")',
        '### VERBATIM TRANSCRIPTION',
        '> "Powell, Mrs. Josephine Judson, b. 6.__.33 Autauga Co. nr Prattville, d. 1.3.09 Lowndesboro, Ala., m. 8.24.52 Seymour H. Powell, 7 children, all living. (dau. of Rev. Wm Rice & 1st wife Charlotte Huddleston.) — REV. G. K. WILLIAMS"',
        '### READING THE ABSTRACT',
        'Birth: June [day blank] 1833, near Prattville, Autauga County, Alabama',
        'Parents named: Rev. William Rice and first wife Charlotte Huddleston',
        'Marriage reported: August 24, 1852 to Seymour H. Powell',
        'Death reported: January 3, 1909 in Lowndesboro, Alabama',
        'Children: Seven living [compare the 1900 return for total children born]'
      ].join('\n')
    },
    'sources/grace-rustin-1909-insurance-suits.jpg': {
      transcript: [
        '### EVENING WORLD-HERALD (OMAHA) — WEDNESDAY, MARCH 17, 1909 (PAGE 4)',
        'Headline: MRS. RUSTIN FILES SUIT FOR INSURANCE',
        'Subhead: Four Actions Are Brought for an Aggregate of $33,170 on Life of Her Late Husband — Suits Were Brought in Louisville, Ky.',
        'Dateline: Louisville, Ky., March 16. Circuit court.',
        'Counsel: T. J. Mahoney of Omaha and W. Marshall Bullitt of Louisville',
        '### FIVE INSURERS • AMOUNTS SUED FOR [FIGURES BLURRED]',
        'Employers’ Liability Assurance Corp.: $5,500 [?]',
        'Travelers’ Insurance Co.: $6,120 [?]',
        'Casualty Company of America: $5,250',
        'Aetna Life Insurance Co.: $11,200 [?]',
        'The Fidelity and Casualty Company of New York: $5,100',
        '### NEWSPAPER SPECULATION ABOUT VENUE',
        '> where the element of local interest would be far less than in Omaha.'
      ].join('\n')
    },
    'sources/grace-rustin-1910-verdict-31200.jpg': {
      transcript: [
        '### THE OMAHA DAILY NEWS — TUESDAY, NOVEMBER 15, 1910 (FRONT PAGE, P. 1)',
        'Headline: MRS. RUSTIN GETS $31,200 INSURANCE',
        'Subhead: Widow of Dr. Frederick Rustin Awarded Accident Indemnity — GIVEN FULL AMOUNT — Trial at Louisville, Lasting Eight Days, Ended This Morning',
        'Dateline: Louisville, Ky., Nov. 15',
        '### VERBATIM SUMMARY',
        '> "Mrs. Grace Rustin, widow of Dr. Frederick T. Rustin, who was found dying from a bullet wound on the porch of his home in Omaha two years ago, will receive the full amount of accident insurance, $31,200, carried by her husband, according to the verdict of a jury this morning."',
        '> "Mrs. Rustin was in the courtroom during the whole of the arguments and appeared composed."',
        '### CONSOLIDATED POLICIES AWARDED',
        'Aetna Life Insurance Company: $11,200',
        'Employers’ Liability Assurance Corp.: $5,000',
        'Fidelity and Casualty Company: $5,000',
        'Travelers’ Insurance Company: $5,000',
        'Casualty Company of America: $5,000'
      ].join('\n')
    },
    'sources/mamie-powell-1910-census.jpg': {
      transcript: [
        '### LOWNDESBORO • 1910',
        'Head: Mamie W. Powell, 51, married 19 years',
        'Household: Noble C. 18, Louise H. 13, Josephine S. 11',
        'Brother-in-law: William S., 57',
        '[Benjamin is absent from the visible entries.]'
      ].join('\n')
    },
    'sources/grace-rustin-1910-census.jpg': {
      transcript: [
        '### OMAHA • 1910',
        'Mary W. Rustin: 75, Ohio',
        'Grace: 38, Massachusetts',
        'Jennette: 10, Connecticut',
        'Mary: 9, Nebraska'
      ].join('\n')
    },
    'sources/basil-spalding-1910-richmond-census.jpg': {
      transcript: [
        '### RICHMOND • 1910',
        'Basil D. Spalding: 46, physician, general practice',
        'Margaret: 32',
        'Child: Priscilla'
      ].join('\n')
    },
    'sources/thomas-owen-morris-1910-nashville-census.jpg': {
      transcript: [
        '### NASHVILLE • 1910',
        'Line 28: T. O. Morris, head, merchant, produce',
        'Line 29: Mary Ann, wife',
        'Line 30: T. O. Jr., widowed son, broker, merchandise',
        'Lines 44–45: Grandsons Glenn, 8, and Owen, 5'
      ].join('\n')
    },
    'sources/noble-powell-1917-wwi-draft.jpg': {
      transcript: [
        '### U.S. WORLD WAR I DRAFT REGISTRATION CARD (FORM 1)',
        'Registration Date: June 5, 1917 (Precinct 6, Lee County, Alabama)',
        'Registration No.: 167 (Stamp: 1-1-16-A)',
        'Full Name: Noble Cilley Powell (Age 25)',
        'Home Address: Auburn, Ala.',
        'Date & Place of Birth: Oct. 27, 1891 — Lowndesboro, Ala., U.S.A. (Natural Born)',
        'Present Occupation: Theological Student',
        'Marital Status & Race: Single — Caucasian',
        'Prior Military Service: 30 [unit unclear], student training, U. of Va.',
        'Claim Exemption: No',
        'Signature: Noble Cilley Powell',
        '### REGISTRAR’S PHYSICAL DESCRIPTION',
        'Height & Build: Tall, Slender',
        'Eyes & Hair: Gray eyes, Dark brown hair (Not bald; no disability)',
        'Registrar: P. P. Powell'
      ].join('\n')
    },
    'sources/basil-spalding-1920-bel-air-census.jpg': {
      transcript: [
        '### HARFORD COUNTY • 1920',
        'Location: District 3, precinct 2, ED 92, sheet 1B, lines 63–68',
        'Incorporated place: [blank]',
        'Road: [uncertain]',
        'B. D. Spalding: 53, doctor',
        'Margaret C.: 42',
        'Children: Henry C., 16, Priscilla M., 13, Mary, 8, and Basil D., 3 [fraction unclear]',
        '[The incorporated place is blank. The road wording is indistinct.]'
      ].join('\n')
    },
    'sources/thomas-owen-morris-1920-nashville-census-p1.jpg': {
      transcript: [
        '### NASHVILLE • 1920 • SHEET 9A',
        'Address: 605 Demonbreun [dwelling 138, family 249]',
        'Lines: 48–50',
        'Thomas O.: 74, magistrate, own office',
        'Mary: 72',
        'Thomas O. Jr.: 48, widowed, merchant, produce',
        '[See 9B for the grandsons.]'
      ].join('\n')
    },
    'sources/thomas-owen-morris-1920-nashville-census-p2.jpg': {
      transcript: [
        '### NASHVILLE • 1920 • SHEET 9B',
        'District: ED 30, Nashville, Davidson County, Tennessee',
        'Line 51: Katherine [spelling uncertain], daughter, 46',
        'Line 52: [given name unclear], son, 44',
        'Lines 53–54: Glenn S., 17, and Owen T., 15, grandsons',
        '[See the previous sheet for the head of household.]'
      ].join('\n')
    },
    'sources/noble-powell-1930-census.jpg': {
      transcript: [
        '### CHARLOTTESVILLE • 1930',
        'Street: Chancellor Street [number unclear]',
        'Head: Noble C. Powell, 38, Alabama, clergyman',
        'Wife: Mary R., 29, Nebraska',
        'Son: Philip N., 3/12 [three months], Virginia'
      ].join('\n')
    },
    'sources/owen-morris-1930-census.jpg': {
      transcript: [
        '### RICHMOND • 1930',
        'Residence: University Club',
        'Entry: Owen T. Morris, 25, single, born Tennessee',
        'Occupation: District manager, wholesale roofing'
      ].join('\n')
    },
    'sources/morris-spalding-1930-va-marriage.jpg': {
      transcript: [
        '### RICHMOND MARRIAGE REGISTER • ENTRY 695',
        'Date of marriage: June 7, 1930',
        'Groom: Owen Morris, Nashville, Tenn., manager',
        'Groom’s parents: T. O. Morris Jr. and Annie Glenn',
        'Bride: Priscilla Moore Spalding, 23, Richmond',
        'Bride’s parents: Dr. B. D. Spalding and Margaret Cannon',
        'Clergyman: Churchill Gibson'
      ].join('\n')
    },
    'sources/owen-morris-1940-census.jpg': {
      transcript: [
        '### RICHMOND • 1940',
        'Address: 107 Morris [?]',
        'Head: Owen Morris, 36, Tennessee, president, contracting',
        'Wife: Priscilla, 34, Virginia',
        'Daughter: Margaret, 8',
        'Son: Owen, 4'
      ].join('\n')
    },
    'sources/noble-powell-1941-consecration-family.jpg': {
      transcript: [
        '### THE SUN (BALTIMORE) — FRIDAY MORNING, OCTOBER 17, 1941 (PAGE 32)',
        'Photo Caption: Incoming Coadjutor Bishop And Family — MRS. POWELL, DEAN NOBLE C. POWELL, PHILIP N. POWELL, THOMAS H. POWELL',
        'Headline: DEAN POWELL WILL BECOME BISHOP TODAY',
        'Subhead: To Be Consecrated At Emmanuel Church, Where He Served As Rector — His 85-Year-Old Mother And Many Friends Will Witness Ceremonies',
        '### VERBATIM EXCERPTS',
        '> "The Very Reverend Noble C. Powell, dean of the Washington Cathedral, in the presence of his 85-year-old mother and hosts of friends in Washington and Baltimore, will be consecrated bishop coadjutor of the Protestant Episcopal diocese of Maryland today."',
        '> "Dean Powell’s mother, Mrs. Benjamin S. Powell, of Lowndesboro, Ala., accompanied by Mrs. J. M. Richardson, the dean’s sister, arrived in Baltimore yesterday. Mrs. Powell, together with the dean’s wife and children, will occupy the front pew in Emmanuel Church for the ceremony."',
        'Consecrator & Co-Consecrators: Presiding Bishop Henry St. George Tucker, Bishop Edward T. Helfenstein, and Bishop James E. Freeman.',
        'Preacher: Bishop Beverly Dandridge Tucker (Ohio), Dean Powell’s predecessor at St. Paul’s Memorial Church, Charlottesville.',
        'Presenting Bishops: Bishop Thomas Campbell Darst (East Carolina) and Bishop John James Gravatt (Upper South Carolina) — "Both are from Alabama," Dean Powell noted.'
      ].join('\n')
    },
    'sources/owen-morris-1942-wwii-draft.jpg': {
      transcript: [
        '### REGISTRATION CARD • 1942',
        'Serial: T 776',
        'Order: T 10,217',
        'Name: Owen (None) Morris',
        'Residence: 3754 Peachtree Road, Atlanta, Georgia',
        'Birth: May 19, 1904, Nashville, Tennessee',
        'Employer: Owens-Corning Fiberglas Corp., Toledo, Ohio',
        'Place of employment: 1007 Norris Bldg., Atlanta, Ga.',
        'Signature: Owen Morris'
      ].join('\n')
    },
    'sources/grace-rustin-1943-va-death-cert.jpg': {
      transcript: [
        '### COMMONWEALTH OF VIRGINIA — CERTIFICATE OF DEATH',
        'Registration Dist. No.: 2010 — State File No.: 45 — Registered No.: 9',
        'Place of Death: Charlottesville, Albemarle County, Virginia (within corporate limits)',
        'Usual Residence: "Pentucket", Charlottesville, Albemarle County, Virginia',
        'Full Name: Grace How Rustin',
        'Sex / Race / Status: Female — White — Widowed (Husband: Dr. Frederick Rustin)',
        'Date of Birth: July 18, 1871 (Age: 71 years, 5 months, 24 days)',
        'Birthplace: Haverhill, Massachusetts',
        'Usual Occupation: Home',
        '### PARENTAGE & INFORMANT',
        'Father: George C. How (Birthplace: Haverhill, Massachusetts)',
        'Mother (Maiden Name): Frances Seeley (Birthplace: Farmington, Connecticut)',
        'Informant: Miss Jennette [?] Rustin, “Pentucket”, City',
        '### MEDICAL CERTIFICATION',
        'Date of Death: January 12, 1943 at 10:00 A.M.',
        'Medical Attendance: Attended Dec. 16, 1942 to Jan. 12, 1943',
        'Immediate Cause: Cerebral Accident (Duration: 17 days)',
        'Due To: Generalized Arteriosclerosis (Duration: yrs)',
        'Attending Physician: John F. McGavock, M.D., Charlottesville, Va. (Signed Jan. 13, 1943)',
        '### REMOVAL & BURIAL',
        'Disposition: Removal to Haverhill, Mass. — Date: January 14, 1943',
        'Funeral Director: Hill & Irving, Inc., Charlottesville, Va.'
      ].join('\n')
    },
    'sources/noble-powell-1950-census.jpg': {
      transcript: [
        '### 1950 • POWELL HOUSEHOLD',
        'Head: Noble C. Powell, 58',
        'Wife: Mary, 50',
        'Son: Thomas H., 17, Maryland'
      ].join('\n')
    },
    'sources/powell-morris-1954-va-marriage.jpg': {
      transcript: [
        '### COMMONWEALTH OF VIRGINIA — CERTIFICATE OF MARRIAGE',
        'Jurisdiction: City of Richmond — Clerk’s No.: 21682 (A-COPY)',
        'License Issued: August 17, 1954 (Thos. R. Miller, Clerk of Hustings Court)',
        '### GROOM',
        'Full Name: Philip Noble Powell — Age 24, White, Single',
        'Occupation: Engineer',
        'Birthplace: Charlottesville, Va.',
        'Residence: Baltimore, Maryland',
        'Parents: Noble C. Powell & Mary Rustin',
        '### BRIDE',
        'Full Name: Margaret Glenn Morris — Age 22, White, Single',
        'Birthplace: Richmond, Va.',
        'Residence: 2118 A Stuart Ave., Richmond, Va.',
        'Parents: Owen Morris & Priscilla Spalding',
        '### CELEBRANT’S CERTIFICATE (OFFICIATED BY GROOM’S FATHER)',
        '> "I, Noble C. Powell, a Bishop of the Protestant Episcopal Church, do certify that on the 28th day of August, 1954, City of Richmond, Virginia, under authority of this license, I joined together in the Holy State of Matrimony the persons named and described therein... Given under my hand this 28th day of August, 1954. — Address of celebrant: Baltimore, Md. — Signed: Noble C. Powell."'
      ].join('\n')
    },
    'sources/owen-morris-1960-va-death-cert.jpg': {
      transcript: [
        '### COMMONWEALTH OF VIRGINIA — CERTIFICATE OF DEATH',
        'Registration Dist. No.: 2430 — Registered No.: 316 — State File No.: 1289',
        'Place of Death: Richmond Memorial Hospital, Richmond, Virginia',
        'Usual Residence: 2118 Stuart Ave., Richmond, Virginia',
        'Full Name: Owen Morris',
        'Date of Death: Jan. 27, 1960 at 7:30 A.M.',
        'Date of Birth: May 19, 1904 (Age: 55 years)',
        'Sex / Race / Status: Male — White — Married (Spouse: Priscilla Spalding Morris)',
        'Occupation & Industry: Civil Engineer — Concrete Structures',
        'Birthplace: Tennessee',
        '### PARENTAGE & INFORMANT',
        'Father: Thomas Owen Morris',
        'Mother (Maiden Name): Addie Glenn',
        'Informant: Owen Morris, Jr. — 2118 Stuart Ave., Richmond, Va.',
        '### MEDICAL CERTIFICATION',
        'Immediate Cause (a): Exsanguination',
        'Due To (b): Lacerated esophageal vein or varix',
        'Due To (c): Cirrhosis of liver',
        'Autopsy performed: Yes. Attended Dec. 10, 1959 to Jan. 26, 1960.',
        '### BURIAL',
        'Burial Date & Cemetery: Jan. 29, 1960 — Hollywood Cemetery, Richmond, Va.',
        'Funeral Director: L. T. Christian, Richmond, Va.'
      ].join('\n')
    },
    'sources/priscilla-spalding-morris-1978-va-death-cert.jpg': {
      transcript: [
        '### COMMONWEALTH OF VIRGINIA — CERTIFICATE OF DEATH',
        'Registration Area: 222 — Cert. No.: 3943 — State File No.: 78 037235',
        'Full Name: Priscilla Spalding Morris',
        'Sex / Race / Status: Female — White — Widowed (Spouse: Owen Morris)',
        'Date of Death: Dec. 14, 1978 at 3:00 A.M. (Age: 72 years)',
        'Date & Place of Birth: Oct. 16, 1906 — Richmond, Va.',
        'Place of Death: Richmond Memorial Hospital, 1300 Westwood Ave., Richmond, Va.',
        'Usual Residence: 2118 Stuart Ave., Richmond, Va. 23220',
        'Usual Occupation: Homemaker',
        '### PARENTAGE & INFORMANT',
        'Father: Bosie [Basil] Spalding',
        'Mother (Maiden Name): Margaret Cannon',
        'Informant: Owen Morris, Jr. (son)',
        '### MEDICAL CERTIFICATION',
        'Immediate Cause (a): Myocardial Infarction (Interval: 2 days)',
        'Due To (b): Gastrointestinal Bleeding (Interval: 2 weeks)',
        'Part II, other significant condition: Ovarian cancer [crossed out in Part I(c) together with the two-year interval].',
        'Autopsy: No — Attending Physician: M. C. Schwarz, M.D., 1400 Westwood (Signed Dec. 15, 1978)',
        '### BURIAL',
        'Cemetery: Hollywood Cemetery, Richmond, Virginia',
        'Funeral Home: Joseph W. Bliley, Richmond, Va.'
      ].join('\n')
    },
    'sources/priscilla-morris-1978-timesdispatch-obit.jpg': {
      transcript: [
        '### RICHMOND TIMES-DISPATCH — DECEMBER 15, 1978 (PAGE 18, AREA OBITUARIES)',
        '### VERBATIM ENTRY',
        '> "Mrs. Priscilla Spalding Morris, of 2118 Stuart Ave., widow of Owen Morris."'
      ].join('\n')
    },
    'sources/philip-noble-powell-2018-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/491319266/?article=53174b35-87da-4572-8f09-a14ec6593da2',
      transcript: [
        '### BALTIMORE SUN • OCTOBER 3, 2018, A14',
        'Headline: Philip N. Powell, retired engineer',
        'Byline: Frederick N. Rasmussen',
        'Death reported: Saturday, at home in Ruxton, age 88 [September 29, 2018 from the issue date]',
        'Parents: The Rev. Noble C. Powell and Mary Rustin Powell',
        'Education: Phillips Academy Andover, University of Virginia and Johns Hopkins University',
        'Career: Mechanical engineer specializing in hydraulic and pneumatic engineering. Retired from Walter Rankin & Co.',
        '### FAMILY AND SERVICE',
        'Wife: The former Margaret Morris, married 64 years',
        'Children: Missy Adams, Noble Powell, Molly Finney and Margaret Bryant',
        'Brother: Dr. Thomas Hooker Powell',
        'Grandchildren: Seven',
        'Service announced: October 19, 3 p.m., Episcopal Church of the Good Shepherd, Ruxton'
      ].join('\n')
    },
    'sources/margaret-powell-1963-sun-lambchop.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/376366108/',
      transcript: [
        '### THE BALTIMORE SUN • APRIL 14, 1963 (EASTER SUNDAY), SEC. B, P. 12 (P. 64)',
        'Feature: [Children’s Fun At Easter — Sunpapers photos by Richard Stacks]',
        'Caption: "Margaret Powell, daughter of Mr. and Mrs. Philip Noble Powell, of Towson, gives playful hug to Lambchop."',
        'Scene: Young Margaret Powell in an Easter dress smiling broadly while wrapping her arms around a woolly sheep.'
      ].join('\n')
    },
    'sources/ric-bryant-1985-sun-engagement.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/377784721/',
      transcript: [
        '### THE BALTIMORE SUN • SUNDAY, JULY 14, 1985, P. 10G (P. 118)',
        'Headline: Bryant–Powell (with portrait of Margaret Powell)',
        'Announcement: Mr. and Mrs. Philip N. Powell of Ruxton announce the engagement of daughter Margaret Cannon Rustin Powell to Frederic Morse Bryant 4th of Falls Road, son of Mr. and Mrs. Frederic M. Bryant 3rd of Ruxton',
        'Details: Bride-elect presented to society at Bachelors Cotillon and master’s candidate at Johns Hopkins University; prospective bridegroom is a graduate of Washington College; September wedding planned'
      ].join('\n')
    },
    'sources/ric-bryant-1985-sun-wedding.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/377758480/',
      transcript: [
        '### THE BALTIMORE SUN • SUNDAY, OCTOBER 20, 1985, P. 14G (P. 138)',
        'Headline: Bryant–Powell',
        'Announcement: Marriage of Margaret Cannon Rustin Powell (dau. of Mr. & Mrs. Philip N. Powell of Ruxton) and Frederic Morse Bryant 4th (son of Mr. & Mrs. Frederic M. Bryant 3rd of Ruxton) performed at the Episcopal Church of the Good Shepherd',
        'Honor attendants: Mrs. J. McDonnell Finney, Mrs. W. Ross Adams (sisters of the bride), and Stephen Carney'
      ].join('\n')
    },
    'sources/powell-morris-1954-timesdispatch-wedding.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/828637025/',
      transcript: [
        '### RICHMOND TIMES-DISPATCH • MONDAY, AUGUST 30, 1954, P. 18',
        'Headline: Miss Margaret Glenn Morris Weds Philip Noble Powell',
        'Wedding: Saturday, August 28 [1954] at 5 P.M., St. James Episcopal Church, Richmond; officiated by Bishop Noble C. Powell (Episcopal Diocese of Maryland, groom’s father) and Rev. Dr. Churchill J. Gibson',
        'Bride & Parents: Miss Margaret Glenn Morris, daughter of Mr. and Mrs. Owen Morris of Richmond; given in marriage by her father in white organdie appliqued with Swiss embroidery',
        'Groom & Parents: Philip Noble Powell of Baltimore, son of Rt. Rev. Noble C. Powell and Mrs. Powell',
        'Bridal Party: Mrs. William Moore Passano Jr. (matron of honor); Miss Kathrine Spalding Morris [printed Morriss], sister of bride ([maid of honor; cropped in scan]); attendants [Mrs. George E. Hamilton III; cropped in scan] (Washington), Miss Penelope Hamilton Norman (Much Hadham, England), Miss Elinor Ludlow Vorys (Columbus, OH), Miss Ann Spalding Osterman (Richmond)',
        'Groomsmen: Lt. Thomas Hooker Powell of Baltimore (brother, best man); ushers Lt. W. Conwell Smith Jr., Lt. William Moore Passano Jr., Richard Fownes Blue, John Hubner Rice Jr., James Dunlop King Jr., Frank Furnival Peard Jr., John Barton Kayan, and Owen Morris (brother of bride, Richmond)'
      ].join('\n')
    },
    'sources/margie-powell-2008-baytimes-mhgp.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/115890387/',
      transcript: [
        '### BAY TIMES AND RECORD OBSERVER (CENTREVILLE, MD) • FRIDAY, FEBRUARY 1, 2008, P. A6',
        'Headline: Celebrate spring with annual House and Garden Pilgrimage / Tour scheduled to visit Kent County on May 3',
        'Byline: Jennifer Gunshannon, Staff Writer',
        'Summary: Previews the 71st annual Maryland House and Garden Pilgrimage (over 60 historic sites across Maryland, including 11 Kent County stops on May 3, 2008).',
        'Key Quote: "To ensure that the tours will have something for everyone our planning begins a year in advance as [our] committee members seek out the most interesting sites, some of which have never before been open to the public," said Margaret Powell, executive director, in a press release.'
      ].join('\n')
    },
    'sources/margie-powell-1979-sun-mhgp.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/373458905/',
      transcript: [
        '### THE BALTIMORE SUN • SUNDAY, APRIL 22, 1979, P. E2 (P. 66)',
        'Headline: House and garden pilgrimage set',
        'Summary: Announces the 1979 Maryland House and Garden Pilgrimage tour schedule (April 28–May 13, 1979, proceeds benefiting historic preservation including the Hammond-Harwood House in Annapolis).',
        'Central Committee: Lists Mrs. Philip N. Powell among the members of the central committee.'
      ].join('\n')
    },
    'sources/noby-powell-1986-sun-wedding.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/378233366/',
      transcript: [
        '### THE BALTIMORE SUN • SUNDAY, JUNE 29, 1986, P. 123 (WEDDINGS)',
        'Headline: Powell–Berndt (with bridal portrait captioned "Mrs. P. N. Powell Jr.")',
        'Wedding: June 14 [1986] at Old St. Paul’s Episcopal Church',
        'Couple: Anne Elizabeth Berndt (dau. of Mr. & Mrs. William E. Berndt of Monkton; St. Paul’s School for Girls, attending Notre Dame College) and Philip Noble Powell Jr. (son of Mr. & Mrs. Philip N. Powell of Ruxton; graduate of Episcopal High School, attended Washington College)',
        'Honor Attendants: Kathleen Berndt and the bridegroom’s father (Philip Noble Powell)'
      ].join('\n')
    },
    'sources/missy-powell-adams-1982-sun-engagement.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/377730571/',
      transcript: [
        '### THE BALTIMORE SUN • SUNDAY, MAY 30, 1982, P. E10 (P. 90, ENGAGEMENTS)',
        'Headline: Adams–Powell (with portrait captioned "PRISCILLA POWELL")',
        'Announcement: Mr. and Mrs. Philip Noble Powell of Ruxton announce engagement of daughter Priscilla Spalding Powell to William Ross Adams of Roland Park, son of Mr. & Mrs. O. Ross Adams of Rochester, NY',
        'Details: Bride-elect presented at Bachelors Cotillon, graduated St. Paul’s School for Girls & Sweet Briar College, catering sales manager at Baltimore Convention Center; prospective bridegroom graduated Brighton High School & Univ. of Rochester, department manager of evaluation services at Baker, Watts & Co.; September wedding planned'
      ].join('\n')
    },
    'sources/molly-powell-finney-1979-sun-engagement.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/373393798/',
      transcript: [
        '### THE BALTIMORE SUN • SUNDAY, FEBRUARY 25, 1979, P. 66',
        'Headline: Miss Powell is engaged (with large portrait by Leonard L. Greif Jr.)',
        'Announcement: Mr. and Mrs. Philip Noble Powell of Ruxton announce engagement of daughter Mary Blair Powell to James McDonnell Finney of Charlesmeade Rd., son of Dr. & Mrs. William H. M. Finney',
        'Details: Bride-elect presented at Bachelors Cotillon, graduated St. Paul’s School for Girls, attended Stratford College (Danville, VA) & Towson State Univ.; granddaughter of late Mr. & Mrs. Owen Morris of Richmond and late Rt. Rev. Noble C. Powell (Bishop of Maryland) & late Mrs. Powell of Guilford. Groom graduated Gilman School and attended Bowdoin College (Brunswick, ME); grandson of late Mr. & Mrs. Auville Eager and late Dr. & Mrs. John M. T. Finney of Roland Park; June wedding planned'
      ].join('\n')
    },
    'sources/thomas-hooker-powell-1967-sun-vietnam.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/377291615/',
      transcript: [
        '### THE BALTIMORE SUN • TUESDAY, NOVEMBER 7, 1967, P. C15 (P. 35)',
        'Headline: Doctor Is Viet Volunteer',
        'Brief: Reports Dr. Thomas H. Powell of the 5900 block Charlesmeade Road, an orthopedic surgeon at the Johns Hopkins Hospital, is serving in South Vietnam for two months [as a volunteer physician; clip truncated at bottom of column].'
      ].join('\n')
    },
    'sources/owen-morris-jr-2011-timesdispatch-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/838148668/',
      transcript: [
        '### RICHMOND TIMES-DISPATCH • SUNDAY, NOVEMBER 27, 2011, P. B11',
        'Subject: MORRIS, Owen Jr. — died November 20, 2011 in Richmond, VA, age 75',
        'Survivors: Wife of 51 years Elsie Tucker Ellerson Morris; children Tucker Morris Taylor (Jack) of Alexandria, Owen Morris III (Alexandra) of Wilmington DE, Sarah Morris Walker (Richard) of Charlotte NC; eight grandchildren; two sisters Margaret Morris Powell (Philip) of Baltimore MD & Katharine Morris Loomis (Robert) of Virginia Beach VA',
        'Education & Career: Thomas Jefferson High School, Episcopal High School, Univ. of Virginia, graduate of Univ. of Richmond; U.S. Army service; worked for American Tobacco Co., Eskimo Pie, C.F. Sauer Co. (Richmond); moved to Philadelphia in 1977 as Director of Purchasing for Whitman’s Chocolates and later Tasty Baking Co.',
        'Civic & Service: Former Sunday School Superintendent and vestry member, St. James’s Episcopal Church (1205 W. Franklin St.); Commonwealth Club, Westmoreland Club, Richmond Assembly; 50+ yr family "East Coast Championship" croquet tournament; memorial service Monday 1 p.m. at St. James’s Episcopal Church'
      ].join('\n')
    },
    'sources/kathy-morris-loomis-1964-timesdispatch-wedding.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/829033605/',
      transcript: [
        '### RICHMOND TIMES-DISPATCH • SUNDAY, NOVEMBER 15, 1964, P. 4-B (P. 104)',
        'Headline: Couples [Exchange Promises] — Loomis–Morris (with Wendell Powell portrait of "Mrs. Robert Charles Loomis Jr., Formerly Miss Katharine Spalding Morris")',
        'Wedding: yesterday [Saturday, November 14, 1964] at St. James’s Episcopal Church, Richmond; officiated by Rev. Richard R. Baker III',
        'Couple: Miss Katharine Spalding Morris (dau. of Mrs. Owen Morris of Richmond & late Mr. Morris) and Lt. Robert Charles Loomis Jr., USN (son of Mr. & Mrs. Loomis of Washington)',
        'Bridal Party: Given in marriage by brother Owen Morris Jr.; matron of honor Mrs. Philip Noble Powell of Ruxton, MD; maid of honor Miss Ann Spalding Osterman of Richmond; attendants Mrs. Owen Morris Jr. & Mrs. David Matthew Krause; junior bridesmaids Mary Blair Powell & Priscilla Spalding Powell of Ruxton; flower girls Elsie Tucker Morris & Margaret Cannon Rustin Powell of Ruxton; best man Mr. Loomis; ushers Henry Cannon Spalding Jr., Emil Otto Nolting Williams Jr., and Philip Noble Powell of Ruxton',
        'Residence: The couple will live in Hawaii.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1968-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/377351138/',
      transcript: [
        '### THE BALTIMORE SUN • SATURDAY, NOVEMBER 30, 1968, P. B20 (P. 36)',
        'Headline: EPISCOPAL BISHOP DIES / Rt. Rev. Noble C. Powell, 77, Retired In 1963 (with portrait)',
        'Summary: Reports the death of retired Maryland Episcopal Bishop Noble C. Powell late Thursday night [Nov. 28, 1968] at Church Home and Hospital after a long illness, age 77. Lying in state at Cathedral of the Incarnation and Peace Chapel at Emmanuel Church; funeral Monday noon at Emmanuel Church (where he was rector 1931–37). Quotes successor Rt. Rev. Harry Lee Doll praising him as "a jovial, outgoing, loving person" who unified the diocese. (Continued on p. B8, col. 3.)'
      ].join('\n')
    },
    'sources/noble-powell-1924-dailyprogress-wedding.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1070321070/',
      transcript: [
        '### THE DAILY PROGRESS (CHARLOTTESVILLE, VA) • MONDAY, APRIL 21, 1924, P. 3',
        'Section: Social and Personal — Powell–Rustin',
        'Summary: Reports the 4 p.m. wedding at St. Paul’s Memorial Chapel of Miss Mary Wilkins Rustin (daughter of Mrs. Frederick Rustin of the University) to Rev. Noble Cilley Powell (rector of St. Paul’s), officiated by Rev. Beverly Tucker assisted by Rev. Roy Mason and Canon de Vries of Washington. Bride entered with cousin Mr. Russell Bradford and was given in marriage by her mother; sister Miss Jennette Rustin was her only attendant; best man was Rev. Paul Bowden of Warrenton, Va.; wedding reception followed at Mrs. Rustin’s home; Rev. and Mrs. Powell will reside at the University.'
      ].join('\n')
    },
    'sources/noble-powell-1924-omaha-wedding.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/862754310/',
      transcript: [
        '### SUNDAY WORLD-HERALD (OMAHA, NE) • APRIL 20, 1924, P. 36',
        '### VERBATIM NOTICE',
        '> "Powell-Rustin. An out of town wedding which will take place on Easter Monday will be of local interest. On that day Miss Mary Rustin, daughter of Mrs. Fred Rustin of University, Va., formerly of Omaha, and a granddaughter of the late Captain and Mrs. C. B. Rustin, well known pioneers, and the Rev. Noble C. Powell, rector of St. Paul’s church of University, Va., will be married."'
      ].join('\n')
    },
    'sources/mary-rustin-powell-1974-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/377008458/',
      transcript: [
        '### THE BALTIMORE SUN • WEDNESDAY, MAY 29, 1974, P. A15 (P. 15)',
        'Headline: Mrs. Powell dies at 73; was widow of bishop (with 1963 portrait captioned "MRS. NOBLE C. POWELL")',
        'Death & Service: Died yesterday [May 28, 1974] after a short illness at her home, 48 Hamill Court in Cross Keys, age 73; funeral tomorrow 11 a.m. at Church of the Good Shepherd, Ruxton',
        'Biography: Born in Omaha, Mary Wilkins Rustin graduated from Miss Porter’s School in Farmington, CT; met Rev. Noble C. Powell while teaching Sunday School at St. Paul’s Church in Charlottesville; lived in Washington, Charlottesville, and Baltimore. Member of Mount Vernon Club, Guilford Garden Club, National Society of Colonial Dames in the State of Maryland; former president women’s board of Church Home and Hospital, former member of the Junior League; active in United Fund and 1953 women’s division chair for National Foundation for Arthritis and Rheumatism',
        'Survivors: Two sons Philip Noble Powell (Ruxton) and Dr. Thomas Hooker Powell (Baltimore); sister Jennette Howe [sic] Rustin (Charlottesville); four grandchildren'
      ].join('\n')
    },
    'sources/jennette-how-rustin-1985-dailyprogress-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/965535776/',
      transcript: [
        '### THE DAILY PROGRESS (CHARLOTTESVILLE, VA) • SUNDAY, FEBRUARY 10, 1985, P. C2 (P. 26)',
        'Headline: JENNETTE H. RUSTIN (Death Notice + Paid Obituary)',
        'Death: Died Thursday, February 7, 1985 in Lutherville, Maryland, where she had resided for two years',
        'Birth & Parents: Born 1899 in New Canaan, Connecticut, daughter of the late Dr. and Mrs. Frederick How [sic] Rustin',
        'Education: Educated in Paris; graduate of Miss Wheeler’s School (Providence, RI); attended Vassar College; graduated Univ. of Pennsylvania; master’s degree from Univ. of Virginia',
        'Charlottesville Years: Moved to Charlottesville in 1920 with mother and sister (former Mrs. Noble C. Powell); active member and parish secretary of St. Paul’s Memorial Church; former president Albemarle Garden Club; chairman Daffodil Test Committee for The Garden Club of Virginia',
        'Survivors & Service: Nephews Dr. Thomas H. Powell and Philip Powell, three great-nieces and one great-nephew (all of Baltimore); cousins Dr. Rustin McIntosh (Tyringham, MA) and Mrs. William D. Siceloff (High Point, NC); memorial service St. Paul’s Memorial Church, 11 a.m. March 23'
      ].join('\n')
    },
    'sources/grace-rustin-1943-dailyprogress-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1070034469/',
      transcript: [
        '### THE DAILY PROGRESS (CHARLOTTESVILLE, VA) • TUESDAY, JANUARY 12, 1943, P. 7',
        'Heading: MRS. GRACE H. RUSTIN',
        'Death & Residence: Widow of Dr. Frederick Rustin; died this morning [Jan. 12, 1943] at her home, "Pentucket," on Meadowbrook Hills, after an extended illness',
        'Origins & Parents: Native of Haverhill, Mass., daughter of late George C. and Frances Seeley How',
        'Survivors: Daughters Miss Jeannette Rustin (Charlottesville) and Mrs. Mary Wilkins Powell (wife of Dr. Noble C. Powell, Bishop Coadjutor of Maryland, Baltimore)',
        'Service & Burial: Funeral Thursday 3:30 p.m., St. Paul’s Memorial Church at the University, conducted by Bishop Powell and rector Rev. Stephen Davenport; interment in Haverhill, Mass.'
      ].join('\n')
    },
    'sources/henry-b-rustin-1901-omaha-worldsfair.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/859691343/',
      transcript: [
        '### EVENING WORLD-HERALD (OMAHA, NE) • SATURDAY, NOVEMBER 9, 1901, P. 1',
        'Headline: RUSTIN’S NEXT EXPOSITION; NIGHT TURNED INTO DAY / Old Sol Will Be Compelled to Play Second Fiddle at the Great St. Louis Fair.',
        'Summary: Front-page interview with Omaha native Henry B. Rustin while visiting Omaha relatives before returning to Buffalo to dismantle the Pan-American Exposition electrical features and relocating to St. Louis as chief in full charge of electricity and illumination for the St. Louis World’s Fair [1904; scheduled in 1901 for 1903] ($30,000,000 exposition budget vs. $6,000,000 at Buffalo). Recalls his electrical leadership at both Omaha expositions (1898–99) and Buffalo (1901), noting railroad rates and President McKinley’s assassination hurt Buffalo attendance.'
      ].join('\n')
    },
    'sources/henry-b-rustin-1906-omaha-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/860061541/',
      transcript: [
        '### MORNING WORLD-HERALD (OMAHA, NE) • WEDNESDAY, FEBRUARY 28, 1906, P. 5',
        'Headline: HENRY RUSTIN DIES AT HIS HOME AT FLORENCE / Omahan Who Gained Fame by Illuminating Three Great Expositions Succumbs to Consumption (with portrait)',
        'Birth & Death: Born in Omaha September 4, 1865, son of pioneer Capt. Charles B. Rustin; died Tuesday morning [Feb. 27, 1906] at his home at Florence of consumption after a relapse following a year as superintendent of the Omaha Water Company',
        'Education & Early Career: Omaha public schools; Phillips Academy, Andover (grad. chemical & electrical dept. 1883); Yale Sheffield Scientific School (grad. 1886); bank cashier in Iowa (2 yrs); 5 years wiring Portland, OR (expanding electric streetcar mileage from 3 to 50 miles); 1893 Hazelton [Hazleton], PA (Hazelton Mfg. Co. power dept.)',
        'World’s Fairs: Superintendent of electrical dept. at Omaha’s 1898 Trans-Mississippi & 1899 Greater America Expositions; electrical chief at Buffalo’s 1901 Pan-American Exposition; Chief Mechanical & Electrical Engineer of 1904 St. Louis World’s Fair (300,000 white bulbs, 80,000 colored lights, 80,000 arc lamps, 150,000 Pike lights, 30,000 Philippine reservation lights), where wintry dedication cold ruined his lungs',
        'Family: Married Miss Lola Goodwin (dau. of Capt. W. P. Goodwin [printed Goodman], 14th Infantry) at Vancouver in 1894; leaves wife, two children, mother Mrs. C. B. Rustin, brother Dr. Frederick Rustin, and sister Mrs. J. H. McIntosh of New York'
      ].join('\n')
    },
    'sources/owen-morris-sr-1960-timesdispatch-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/828749469/',
      transcript: [
        '### RICHMOND TIMES-DISPATCH • THURSDAY, JANUARY 28, 1960, P. 8',
        'Headline: Owen Morris, 55, Engineer, Dies',
        'Death & Residence: Civil engineer Owen Morris, 55, of 2118 Stuart Ave., died Wednesday [Jan. 27, 1960] at a Richmond hospital',
        'Background & Affiliations: Native of Nashville; graduated from Vanderbilt University; member of St. James’s Episcopal Church, the Commonwealth Club, and Sigma Chi fraternity',
        'Survivors & Burial: Wife Mrs. Priscilla Spalding Morris; daughters Mrs. Philip N. Powell (Baltimore) & Miss Katharine S. Morris (Richmond); son Owen Morris Jr. (Richmond); brother Glenn S. Morris (Nashville, TN); three grandchildren; funeral Friday noon at family section of Hollywood Cemetery (flowers omitted)'
      ].join('\n')
    },
    'sources/owen-morris-1930-timesdispatch-wedding.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/827822510/',
      transcript: [
        '### RICHMOND TIMES-DISPATCH • SUNDAY, JUNE 8, 1930, P. 45 (SOCIETY)',
        'Headline: Marriage Took Place Yesterday.',
        'Wedding: Saturday evening, June 7, 1930, 6:30 p.m., St. James Episcopal Church, Richmond; officiated by Rev. Churchill Gibson',
        'Couple: Miss Priscilla Moore Spalding (dau. of Dr. & Mrs. Basil D. Spalding) and Owen Morris (son of Thomas Owen Morris Jr. of Nashville [printed "Memphis"], Tenn.)',
        'Bridal Party & Guests: Given in marriage by father; maid of honor [sister] Miss Mary H. Spalding; best man [brother] Glenn Morris; groomsmen included [brother] Henry Spalding; reception at 1108 Grove Avenue; out-of-town guests included T. O. Morris Jr., Mr. and Mrs. Walter Morris, and Misses Mary & Elise Morris [text continues on following page]'
      ].join('\n')
    },
    'sources/basil-spalding-1934-timesdispatch-brief.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/827794413/',
      transcript: [
        '### RICHMOND TIMES-DISPATCH • SUNDAY, FEBRUARY 18, 1934, P. 2 (TOO LATE TO CLASSIFY — DEATHS)',
        'Heading: [S]PALDING',
        'Notice: Dr. Basil Dennis Spalding died February 17 [1934] at 11:30 p.m. at his residence, 1108 Grove Avenue, in his 71st year; funeral notice to follow'
      ].join('\n')
    },
    'sources/basil-spalding-1934-timesdispatch-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/827795127/',
      transcript: [
        '### RICHMOND TIMES-DISPATCH • MONDAY, FEBRUARY 19, 1934, P. 10 (OBITUARIES)',
        'Headline: Dr. Basil D. Spalding To Be Buried Today',
        'Death & Funeral: Dr. Basil Dennis Spalding, age 70, died Saturday night [Feb. 17, 1934] at home, 1108 Grove Avenue; funeral services at 3 p.m. Monday from the residence',
        'Survivors: Widow, two sons, two daughters, two grandchildren, and a sister'
      ].join('\n')
    },
    'sources/margaret-cannon-spalding-1943-timesdispatch-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/828037125/',
      transcript: [
        '### RICHMOND TIMES-DISPATCH • SUNDAY, OCTOBER 10, 1943, P. 28 (P. 12-B)',
        'News Obituary: "Mrs. Spaulding [sic] Dies at Home In Richmond" — Mrs. Margaret Cannon Spalding, 65, widow of Dr. Basil D. Spalding, died Saturday morning [Oct. 9, 1943] at her home in the Berkeley Apartments; communicant of St. James’s Episcopal Church and member of Woman’s Club of Richmond; funeral Monday 4 p.m. at residence of son Dr. Henry C. [news typo G.] Spalding, 1414 Park Ave., by Rev. Churchill J. Gibson & Rev. Clayton Torrance; burial Hollywood Cemetery',
        'Paid Death Notice: "SPALDING—Died at her home in the Berkeley Apartments, October 9, 1943, at 11:02 A.M., Mrs. Margaret Cannon Spalding, widow of the late Dr. Basil D. Spalding... Interment in Hollywood."',
        'Survivors: Two sons Basil D. Spalding Jr. & Dr. Henry C. Spalding (Richmond); two daughters Mrs. Harold Osterman (Richmond) & Mrs. Owen Morris (Atlanta, GA); two brothers Thomas B. Cannon & Arthur M. Cannon (Richmond); sister Mrs. Milnor Price (Virginia Beach); nine grandchildren'
      ].join('\n')
    },
    'sources/thomas-owen-morris-jr-1930-banner-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/604851837/',
      transcript: [
        '### NASHVILLE BANNER • MONDAY, OCTOBER 13, 1930, P. 1',
        'Headline: SERVICES HELD FOR THOMAS O. MORRIS / Prominent Broker Succumbs Friday Night After Few Hours’ Illness.',
        'Summary: Funeral services for Thomas Owen Morris, 59, prominent Nashville broker and son of the late T. O. Morris, former mayor here, who died Friday night [Oct. 10, 1930], conducted Monday at 11 a.m. from 605 Demonbreun Street by Dr. James I. Vance; burial in Mt. Olivet Cemetery. Born and reared in Nashville; although in failing health, visited his brokerage offices daily and was ill only a few hours prior to death.',
        'Survivors: Mother Mrs. Mary Snow Morris; two sons Owen and Glenn Morris; two brothers E. L. and Dr. Henry Morris; sister Miss Katherine Morris'
      ].join('\n')
    },
    'sources/addie-glenn-morris-1910-tennessean-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/604192669/',
      transcript: [
        '### THE NASHVILLE TENNESSEAN • MONDAY, JANUARY 10, 1910, P. 3',
        'Headline: OBITUARY — MRS. THOMAS O. MORRIS, JR. / Popular Young Woman Dies After Very Brief Illness.',
        'Death Notice: "MORRIS—At her home on Linden avenue, Sunday, Jan. 9, 1910, at 8:15 o’clock p.m., Addie Glenn, wife of T. O. Morris, Jr."',
        'Summary: Mrs. Addie Martin Glenn Morris, wife of Thomas O. Morris Jr., died last night at her Linden Avenue home after a two-week illness with pneumonia. Married about ten years earlier to a son of ex-Mayor T. O. Morris; survived by husband and two young sons, Glenn (aged 8) and Owen (a few years younger). Her parents Mr. and Mrs. John L. Glenn died some years ago; leaves two brothers Dr. W. F. Glenn and C. B. Glenn, and sister Mrs. Joseph Olwill.'
      ].join('\n')
    },
    'sources/benjamin-shelley-powell-1928-advertiser-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/413598459/',
      transcript: [
        '### THE MONTGOMERY ADVERTISER • THURSDAY, OCTOBER 4, 1928, P. 6',
        'Heading: BENJAMIN SHELLY [sic] POWELL',
        'Death & Church: Age 69, of Lowndesboro, Ala.; died Wednesday afternoon at 5:40 p.m. [Oct. 3, 1928] at a Montgomery infirmary after an extended illness; member of the Methodist Church',
        'Survivors & Arrangements: Wife; son Rev. Noble Powell (Charlottesville); daughters Mrs. A. C. Mitchell Jr. (Mobile, AL) & Miss Josephine Powell (Lowndesboro, AL); brothers Gaston Powell (Montgomery) & Frank C. Powell (Birmingham, AL); sister Miss Kate Powell (Montgomery); funeral arrangements by Leak Company'
      ].join('\n')
    },
    'sources/mary-whitman-powell-1942-sun-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/373842602/',
      transcript: [
        '### THE BALTIMORE SUN • WEDNESDAY, APRIL 22, 1942, P. 4',
        'Headline: Bishop N. C. Powell At Mother’s Rites',
        'Summary: Reports Rt. Rev. Noble C. Powell (Bishop Coadjutor of Maryland) attended funeral services yesterday [Apr. 21, 1942] at Lowndesboro, Ala., for his mother, longtime resident Mrs. Mary Whitman Powell, age 85, who died Sunday [Apr. 19, 1942]; widow of Benjamin S. Powell'
      ].join('\n')
    },
    'sources/thomas-owen-morris-sr-1924-banner-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/604892949/',
      transcript: [
        '### NASHVILLE BANNER • SATURDAY, NOVEMBER 8, 1924, P. 1',
        'Headline: T. O. MORRIS, SR., DIES SUDDENLY / Member of County Court Succumbs From Attack of Heart Trouble. / Served One Term as Mayor of Nashville From 1905 to 1907—Record for Quarter Century. / PROMINENT IN MASONRY / WAS HIGHLY RESPECTED',
        '### VERBATIM EXTRACT',
        '> "Esquire T. O. Morris, former mayor of Nashville and member of the Davidson County Court for a number of years, died suddenly of angina pectoris about 7 o’clock this morning at his home, 605 Demonbreun street. He was 79 years old. After arising he complained of suffering a sharp pain and fifteen minutes later he was dead, the end coming while he was seated in his chair."',
        '> "He is survived by his widow, Mrs. Mary Snow Morris; a daughter, Miss Katherine Morris, and four sons, Dr. Henry S., E. L., K. J. and T. O. Morris, Jr."',
        '> "Squire Morris was one of the best-known and most highly-respected men in Nashville, where he had filled various public offices throughout the past quarter century or more. His term as mayor of Nashville was from 1905 to 1907."',
        '> "MASONIC RECORD. Squire Morris was born near Saundersville in Sumner county, where his parents were residing temporarily. His father, Henry Morris, was a prominent merchant of Nashville. He was educated in the public schools of Nashville and at the Crocker school near this city. His first business connection was with the firm of Morris & Stratton, later entering business as a partner in the firm of Morris, Grantland &..." [column continues below].'
      ].join('\n')
    },
    'sources/thomas-owen-morris-sr-1924-tennessean-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/178421831/',
      transcript: [
        '### THE TENNESSEAN (NASHVILLE, TN) • SUNDAY, NOVEMBER 9, 1924, P. 9',
        'Headline: FORMER MAYOR’S FUNERAL TODAY / T. O. Morris, Sr., Ranked High in Tennessee Masonry.',
        '### VERBATIM TEXT',
        '> "Funeral services for Esquire T. O. Morris, Sr., 79, prominent in local and state politics and an influential leader in Masonic activities of Tennessee, who died suddenly from an attack of acute indigestion at his home, 605 Demonbreun street, Saturday at 7 a. m., will be at the residence Sunday at 3 p. m., in charge of the Rev. L. C. Kirks."',
        '> "Mr. Morris had been a resident of Nashville practically all of his life and had been closely identified with the public life of the city. He entered business here soon after his graduation from school. In 1905 he was elected mayor, retiring from the office at the end of his first term to serve as a justice of the peace. Mr. Morris was also a member of the board of education for several years and was at one [printed once] time president of the board. He served one term in the state legislature and was serving a term of six years as a member of the county court at the time of his death."',
        '> "Ranks High As Mason. Aside from occupying a prominent place in politics Mr. Morris was a power in Tennessee Masonry. He enjoyed a long and enviable record of success and service in the order since he was raised to the degree of Master Mason in Cumberland Lodge No. 8 of Nashville on March 4, 1867."',
        '> "He is survived by his widow, Mary Snow Morris; a daughter, Miss Katherine Morris, and four sons, Dr. Henry S., E. L., K. J., and T. O. Morris, Jr."',
        'Pallbearers: Honorary—H. C. Weber, Judge Litton Hickman, Edward Buford Sr., Charles M. Eastman, Joel O. Cheek, Duncan McKay, Jordon Stokes Sr., Hamilton Parks, B. F. Cornelius Sr., E. R. Burr, C. H. Smartt, John Bell Keeble. Active—Fred J. Fuller, W. C. Pollard, Sheffield Clark, John H. DeWitt, George Dibrell, Arch Trawick, Henry Benagh Jr., Gilbert Lackey.'
      ].join('\n')
    },
    'sources/mary-ann-morris-1934-tennessean-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/168072485/',
      transcript: [
        '### THE TENNESSEAN (NASHVILLE, TN) • THURSDAY, MARCH 29, 1934, P. 3',
        'Headline: Mrs. Morris, Widow Of Former Mayor T. O. Morris, Dies',
        'Vital Details: Mrs. Mary Snow Morris, 87, widow of former Nashville Mayor T. O. Morris (d. 1924), died Wednesday [Mar. 28, 1934] at 5:50 p.m. at her lifelong/childhood home, 605 Demonbreun St., following a Tuesday-night stroke of paralysis (invalid 15 years)',
        'Parents & Background: Daughter of Anthony Snow and Catherine Stratton Snow; educated at Elliot Female Academy; active member of Hillsboro Presbyterian Church; late husband served one term as mayor, chaired Board of Education, sat in state legislature, and was long connected with wholesale grocery firm Morris and Stratton',
        'Survivors: Daughter Miss Katherine Morris (Y.W.C.A. business & professional dept. secretary); two sons Dr. Henry S. Morris and E. L. Morris; five grandsons — T. O., James M., Glenn S., and E. L. Morris Jr. (all of Nashville) and Owen Morris (Richmond, Va.); four great-grandchildren',
        'Services & Burial: Friday 10 a.m. at residence by Rev. Howard I. Kerr and Dr. E. P. Dandridge; burial Mount Olivet Cemetery; pallbearers grandsons T. O., E. L., and James Morris, Springfield Mayor John Erwin Garner, Henry Benagh, and John L. Kennedy'
      ].join('\n')
    },
    'sources/seymour-h-powell-1902-advertiser-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/412297890/',
      transcript: [
        '### THE MONTGOMERY ADVERTISER • TUESDAY, MARCH 18, 1902, P. 5',
        'Headline: DEATH OF MR. POWELL. / Venerable Citizen of Lowndes County Passes Away.',
        '### VERBATIM TEXT',
        '> "Seymour Powell, an aged citizen of Lowndes County died at his home in Lowndesboro Sunday [Mar. 16, 1902]. He was one of the first settlers of Lowndes County, a county in which he had lived since 1819."',
        '> "Mr. Powell was born in Oglethorpe County, Georgia, in 1817, but he was brought to Alabama by his parents two years later. His parents settled on the ground now occupied by Lowndesboro, but which was then a dense wood. This section of Alabama was then overrun with Indians and Mr. Powell’s early life was spent among them. He lived eighty-three years in Alabama and all that time was spent in the neighborhood in which he died."',
        '> "He was a planter and he was universally esteemed by those who knew him for his integrity and upright bearing among his fellow men. He leaves a widow and five sons and two daughters. One son, Gaston Powell, and one daughter, Mrs. Arthur Tyson live in Montgomery."',
        '> "The funeral took place yesterday. The services were conducted by Rev. A. Hood of the Methodist Church who spoke eloquently of the life of the deceased. The following gentlemen served as pall bearers: W. H. Whetstone, L. H. McCurdy, Frank Gordon, R. Meadows, J. F. Dickson, C. M. Smith, E. H. Dickson and C. E. Reese. The funeral cortege was one of the largest ever seen in Lowndesboro."'
      ].join('\n')
    },
    'sources/james-kast-whitman-1880-greenville-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/244614479/',
      transcript: [
        '### THE GREENVILLE ADVOCATE (GREENVILLE, AL) • THURSDAY, APRIL 1, 1880, P. 3',
        'Heading: LOWNDES COUNTY NEWS.',
        '### VERBATIM ITEM',
        '> "Mr. James K. Whitman died at Lowndesboro last week, aged 68."'
      ].join('\n')
    },
    'sources/george-calvin-how-1912-globe-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/430647847/',
      transcript: [
        '### THE BOSTON GLOBE • SATURDAY, DECEMBER 14, 1912, P. 3',
        'Heading: Death of George C. Howe. [sic: How]',
        '### VERBATIM DISPATCH',
        '> "HAVERHILL, Dec 14—George C. Howe, one of the oldest active shoe manufacturers of this city, died today at his home on Main st. Mr Howe, who had been engaged in the shoe business for the past 40 years, returned yesterday from a business trip to New York and was taken ill during the night. He seemed to revive after a physician was called this morning, but later gradually failed, death taking place 10 hours after he was stricken."'
      ].join('\n')
    },
    'sources/frances-hooker-seeley-1913-globe-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/430621758/',
      transcript: [
        '### THE BOSTON GLOBE • WEDNESDAY, JANUARY 1, 1913, P. 4',
        'Headline: MRS GEORGE C. HOW DEAD. / Haverhill Woman, Grieving Over Recent Death of Her Husband, Is Stricken With Heart Disease.',
        '### VERBATIM DISPATCH',
        '> "HAVERHILL, Jan 1—Mrs Frances H. How, the widow of George C. How, who died two weeks ago, died this morning at the family home on Main st, after 10 hours’ illness of heart trouble."',
        '> "Mrs How was a daughter of the late Rev Raymond H. Seeley, who for many years served as pastor of the North Congregational Church, and she had always been prominent in social, charitable and religious circles."',
        '> "Since the death of her husband, who also died after a brief illness, Mrs How had been ailing, having grieved over the affliction. After she retired last evening she was stricken with an attack of heart trouble. She had apparently recovered, and her death this morning was sudden. She left two daughters, Mrs Mary [sic: Grace] Rustin of Omaha, Neb, who is at present living in Paris, and Mrs Albert Douglas of Columbia, S C."'
      ].join('\n')
    },
    'sources/raymond-hoyt-seeley-1885-transcript-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/735331327/',
      transcript: [
        '### BOSTON EVENING TRANSCRIPT • TUESDAY, SEPTEMBER 8, 1885, P. 4 (RECENT DEATHS)',
        '### VERBATIM NOTICE',
        '> "Rev. Raymond H. Seeley, D. D., died at his residence in Haverhill, Mass., last night [Sept. 7, 1885]. Deceased was a leading minister in the Congregational denomination in that section. He formerly preached at Springfield, but upon the formation of the North Church, in 1859, removed to Haverhill and became the first pastor of that sanctuary, continuing in that relation until about one year ago, when Rev. Nehemiah Boynton became associate pastor with him. He was a prominent man in the community. Dr. Seeley was born in Norwalk, Conn., and was a son of Rufus and Mary Seeley, and a direct descendant of Captain Robert Seeley, [o]ne of the early colonists."'
      ].join('\n')
    },
    'sources/catharine-lucina-cowles-1854-republican-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/1061587633/',
      transcript: [
        '### SPRINGFIELD DAILY REPUBLICAN (SPRINGFIELD, MA) • SATURDAY, MAY 20, 1854, P. 2 (DIED)',
        '### VERBATIM NOTICE',
        '> "In this city, 19th [May 19, 1854], CATHARINE L., 37, wife of Rev R. H. Seeley, pastor of the North Congregational church. Funeral [printed Fune al] from the North church to-morrow (Sabbath) afternoon, at half past three."'
      ].join('\n')
    },
    'sources/sarah-louise-dickerman-1890-omaha-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/857828444/',
      transcript: [
        '### OMAHA DAILY WORLD-HERALD • MONDAY, MARCH 10, 1890, P. 1',
        '### VERBATIM NOTICE',
        '> "Mrs. Sarah L. Rustin, mother of Captain C. B. Rustin and Gilbert Rustin, died yesterday morning [Mar. 9, 1890] at the captain’s residence, 1622 Harney street. Mrs. Rustin was 88 years of age, and up to within one week of her death attended the First Baptist church regularly."'
      ].join('\n')
    },
    'sources/james-rustin-1848-rutland-probate.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/533693313/',
      transcript: [
        '### RUTLAND WEEKLY HERALD (RUTLAND, VT) • WEDNESDAY, JULY 12, 1848, P. 3 (PROBATE NOTICE)',
        '### VERBATIM EXTRACT',
        '> "STATE OF VERMONT, District of Rutland:—ss. BE it remembered that at a special Probate Court holden at Rutland within and for the District of Rutland aforesaid on the 8th day of July, A. D. 1848. Present WM. HALL, Judge."',
        '> "Whereas, Harvey Button, administrator of the estate of James Rustin, late of Wallingford, in said District, deceased intestate, has this day made application to said Court, in writing, representing that the said deceased in his life time entered into a contract binding in law and equity to deed certain real estate to Abraham Adams and Warren Adams both of Ludlow, Vt., for certain considerations mentioned in said contract, & that said real estate so contracted to be conveyed consists of the following described tracts viz:—one tract of land situated in said Wallingford, containing about 16 acres of land called the Hulett Lot, bounded on the North by land of David Holden, West and South by lands of Thomas Hulett and East by lands of Lydia G. Moon—also one other tract, being the North part of the house lot beginning three feet North of the Northeast corner of the dwelling house thence Westerly to a butternut stump, thence Westerly to land of J. Parker, so as to divide the land West of the butternut stump into two equal parts, thence Northerly on land of said Parker to land of H. Button, thence Easterly on said Button’s lot to the road, thence Southerly on the road to the place began at with the hatter’s shop, barns and other buildings thereon—and therefore praying said court to..." [notice continues below].'
      ].join('\n')
    },
    'sources/daniel-whitman-1834-nashville-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/603624843/',
      transcript: [
        '### NATIONAL BANNER AND DAILY ADVERTISER (NASHVILLE, TN) • WEDNESDAY, OCTOBER 1, 1834, P. 3 (DIED)',
        '### VERBATIM LINE',
        '> "DIED, ... In Bedford county, Captain Daniel Whitman."'
      ].join('\n')
    },
    'sources/timothy-cowles-1858-courant-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/369034190/',
      transcript: [
        '### HARTFORD COURANT (HARTFORD, CT) • THURSDAY, APRIL 29, 1858, P. 2 (DEATHS)',
        '### VERBATIM NOTICE',
        '> "In Farmington, April 26, Timothy Cowles, Æ 74. [Funeral services at his late residence, on Thursday, 29th inst., at 1 o’clock P. M ]"'
      ].join('\n')
    },
    'sources/catherine-deming-1859-courant-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/367416329/',
      transcript: [
        '### HARTFORD COURANT (HARTFORD, CT) • TUESDAY, NOVEMBER 1, 1859, P. 2 (DEATHS)',
        '### VERBATIM NOTICE',
        '> "In Farmington, Oct. 30, Catharine, widow of the late Timothy Cowles, Esq., Æ 73. [Funeral services on Wednesday, Nov. 2, at 1 o’clock P. M.]"'
      ].join('\n')
    },
    'sources/simeon-dickerman-1841-beacon-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/228843403/',
      transcript: [
        '### THE SUMMIT COUNTY BEACON (AKRON, OH) • WEDNESDAY, SEPTEMBER 29, 1841, P. 2 (DIED)',
        '### VERBATIM NOTICE',
        '> "Of Typhus fever, in Norton, Summit Co. Sept. 27th, Simeon Dickerman, in the 77th year of his age, a resident of Mt. Holly Vt. Rutland Herald will please notice the above."'
      ].join('\n')
    },
    'sources/simeon-dickerman-1841-rutland-wife-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/534063917/',
      transcript: [
        '### RUTLAND WEEKLY HERALD (RUTLAND, VT) • TUESDAY, NOVEMBER 2, 1841, P. 3 (DIED)',
        '### VERBATIM NOTICE',
        '> "Of chill fever, in Norton, Summit county, Ohio, Oct. 14, Mrs. Lydia Dickerman, in the 57th year of her age, consort of the late Simeon Dickerman, late of Mt. Holly, Vt."'
      ].join('\n')
    },
    'sources/isaac-cowles-1837-litchfield-obit.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/884030329/',
      transcript: [
        '### LITCHFIELD ENQUIRER (LITCHFIELD, CT) • THURSDAY, JUNE 15, 1837, P. 3 (DIED)',
        '### VERBATIM EXTRACT',
        '> "In Farmington, Martha H. daughter of the late John Mix, Esq. aged 44; Mr. Artemas Root, aged 63; Col. Isaac Cowles, aged 81."'
      ].join('\n')
    },
    'sources/rev-thomas-hooker-1949-courant-statue.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/370038224/',
      transcript: [
        '### HARTFORD COURANT • MONDAY, AUGUST 8, 1949, P. 4',
        'Headline: Cast Statue Of Hooker Is Finished / Memorial Will Stay Temporarily at Least In Old State House',
        'Commission & Sculptor: Reports completion of an 8-foot bronze statue of Thomas Hooker commissioned in 1941 by the Society of the Descendants of the Founders of Hartford (formed before the 1935 tercentenary; statue chosen 1938), sculpted by Mrs. Robert H. Wadsworth [printed Wasdworth in para. 3] of Simsbury',
        'Status & Proposed Sites: After WWII interrupted work on the plasticene model, the statue was cast in plaster of paris and finally in bronze for temporary placement in the Old State House while permanent placement (Green east of Old State House or Old Burying Ground at Center Church) is funded'
      ].join('\n')
    },
    'sources/rev-samuel-hooker-1908-courant-tablet.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/369447423/',
      transcript: [
        '### HARTFORD COURANT • WEDNESDAY, MARCH 4, 1908, P. 6',
        'Headline: MARBLE MEMORIAL TO REV. SAMUEL HOOKER. / Tablet Put in Farmington Congregational Church By Descendants.',
        'Summary: Reports placement of a marble tablet (2 ft × 3 ft 6 in, pavanazza border and sienna center, designed by architect Charles O. Whitmore and made by White & Whitmore) on the south wall of Farmington Congregational Church beside the Noah Porter tablet through the efforts of descendants of Rev. Samuel Hooker.',
        '### VERBATIM TABLET INSCRIPTION',
        '> "In Memory of the Reverend Samuel Hooker, second son of the Reverend Thomas Hooker of Hartford. Born in 1635. Graduated from Harvard College in 1653 and Fellow of Harvard College 1650–1656 [sic; 1654–1656]. Minister of the Church in Farmington from 1661 until his death in November, 1697. \'An able, faithful, useful minister.\' — Cotton Mather."'
      ].join('\n')
    },
    'sources/capt-thomas-willett-1913-nyt-monument.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/20327198/',
      transcript: [
        '### THE NEW YORK TIMES • SUNDAY, OCTOBER 19, 1913, P. 34 (ILLUSTRATED FEATURE)',
        'Headline: CITY CLUB HONORS THOMAS WILLETT, FIRST MAYOR OF NEW YORK CITY / After 239 Years a Monument Marks His Rhode Island Tomb. / LIES WHERE HE ONCE LIVED / Twice New York’s Executive, He Was Also Farmer, Shipbuilder, Soldier, and Diplomat.',
        'Photographs: "Monument Over Thomas Willett’s Grave" (Westerly granite boulder enclosed in granite posts and chains) with inset photograph of original 1674 slate headstone ("1674 / Here lyeth ye body / of ye wor Thomas / Willett esq who died / [August ye 4 ...; cropped in scan]").',
        'Key Details: Datelined Riverside, R.I., Oct. 18 — dedication by the City Club of New York (President Charles H. Strong; Willett Memorial Committee Chairman John Harsen Rhoades; closing address by Manhattan Borough President George McAneny; unveiled by Mrs. Lewis E. White; remarks by Prof. Wilfred H. Munro [printed Munroe] of RI Historical Society). Boulder inscription: "THOMAS WILLETT, 1610–1674. First Mayor of New York. Served 1665 and 1667. Erected by the City Club of New York." Footstone quoted: "Ye First Mayor of New York and Twice Did Sustain ye Place."'
      ].join('\n')
    },
    'sources/capt-thomas-willett-1913-nyt-tablet.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/20320120/',
      transcript: [
        '### THE NEW YORK TIMES • MONDAY, NOVEMBER 17, 1913, P. 3',
        'Headline: CITY HALL TABLET TO FIRST MAYOR / Thomas Willett, Appointed by English Governor in 1664, to be Honored Now. / MAYOR GAYNOR’S PROPOSAL / His Committee Sought in Vain for a Picture—The Tablet Designed by Henry Bacon.',
        'Summary: Chairman Alexander H. Spencer reports to Mayor Kline on the City Hall memorial tablet honoring New York’s first English Mayor Thomas Willett (funded largely through lineal descendant Andrew A. Bonton, designed by [Lincoln Memorial architect] Henry Bacon, with Art Commission members R. T. H. Halsey and John Quincy Adams). Recounts [Col. Richard] Nicolls’s 1664 peaceful takeover from Gov. Peter Stuyvesant and Willett’s command of English, Dutch, French, and "not improbably" some Indigenous dialects as peacemaker and diplomat.'
      ].join('\n')
    }
  };

  for (const person of Object.values(D.people)) {
    if (!Array.isArray(person.documents)) continue;
    for (const doc of person.documents) {
      const print = DOC_PRINTS[doc.file];
      if (!print) continue;
      if (print.transcript && !doc.transcript) doc.transcript = print.transcript;
      if (print.sourceUrl && !doc.sourceUrl) doc.sourceUrl = print.sourceUrl;
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
