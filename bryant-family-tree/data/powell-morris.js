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
          title: 'St. Paul’s School for Girls Class of 1978 Alumna Listing',
          text: 'Public alumnae listings in The St. Paul’s Schools: Connections through Innovation (2020–2021 Impact Report, p. 18) and St. Paul’s School for Girls Spiritus (Winter 2020–21, p. 66) record Margaret Powell Bryant under the Class of 1978 (public alumna class listing only; no personal authorship or exact graduation date stated).',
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
        { label: 'The St. Paul’s Schools — 2020–21 Community Impact Report (p. 18, Class of 1978 Alumna Listing)', url: 'https://resources.finalsite.net/images/v1636995533/spsfg/yza81i9mvnqrr2f7m7gf/TSPS2020-21FullImpactReport_r03.pdf' },
        { label: 'St. Paul’s School for Girls — Spiritus Magazine (Winter 2020–21, p. 66, Class of 1978 Listing)', url: 'https://resources.finalsite.net/images/v1612456446/spsfg/rco5glvflpxn0fxnz04n/SPSG_Spiritus_WI20-21_web.pdf#page=66' },
        { label: 'University of Maryland — 2014 Men’s Lacrosse Roster (Rustin Bryant Bio)', url: 'https://umterps.com/sports/mens-lacrosse/roster/rustin-bryant/3104' },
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
        },
        {
          title: 'Sweet Briar Class of ’78 Notes (2007–09) & Walters Art Museum Rosters (2007 & 2013)',
          text: 'Sweet Briar Alumnae Magazine Class of 1978 columns record brief attributed remarks from Missy Powell Adams on working full time (Winter 2007–08, p. 54; no employer named) and wanting to visit Sweet Briar to see extensive campus renovations after hearing Reunion ’08 news from Mary Page Stewart (Winter 2008–09, p. 49; reunion mention does not prove attendance). The Walters Art Museum Annual Reports also list Patrons William Ross and Missy Adams (2007, p. 35), Associate Member Missy Adams (2007, p. 41), and Women’s Committee Active Affiliate Missy Adams (2013, p. 64, chair Anne Apgar; chairmanship date unestablished from these rosters).',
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
          file: 'sources/missy-powell-adams-2007-sweetbriar-work.jpg',
          thumb: 'sources/thumbs/missy-powell-adams-2007-sweetbriar-work.jpg',
          title: 'Missy Powell Adams Class Note on Full-Time Work — Winter 2007–08 Sweet Briar Alumnae Magazine',
          year: 2007,
          type: 'newspaper',
          citation: 'Sweet Briar Alumnae Magazine, Vol. 79 No. 1 (Winter 2007–08), p. 54, col. 1 (Internet Archive)',
          notes: 'Two-line Class of 1978 note reporting Missy Powell Adams’s brief remark on working full time (no employer identified; family context omitted).'
        },
        {
          file: 'sources/missy-powell-adams-2008-sweetbriar-campus.jpg',
          thumb: 'sources/thumbs/missy-powell-adams-2008-sweetbriar-campus.jpg',
          title: 'Missy Powell Adams on Campus Renovations — Winter 2008–09 Sweet Briar Alumnae Magazine',
          year: 2008,
          type: 'newspaper',
          citation: 'Sweet Briar Alumnae Magazine, Vol. 80 No. 1 (Winter 2008–09), p. 49, col. 2 (Internet Archive)',
          notes: 'Class of 1978 Reunion ’08 note summarizing Missy’s interest in seeing campus renovations (reunion mention does not establish her attendance; original correspondence unseen).'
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
        { label: 'Sweet Briar College — The Briar Patch (1978 Senior Portrait & 1979 Admission Office, Internet Archive)', url: 'https://archive.org/download/briarpatch1978swee/briarpatch1978swee.pdf#page=6' },
        { label: 'Sweet Briar College Alumnae Magazine — Alumnae Daughters & Admissions Staff (1976–79, Internet Archive)', url: 'https://archive.org/download/alumnaemagazine4548swee/alumnaemagazine4548swee.pdf#page=303' },
        { label: 'Sweet Briar Alumnae Magazine — Vol. 79 No. 1 (Winter 2007–08, p. 54, Internet Archive)', url: 'https://archive.org/details/alumnaemagazine791swee/page/n57/mode/1up' },
        { label: 'Sweet Briar Alumnae Magazine — Vol. 80 No. 1 (Winter 2008–09, p. 49, Internet Archive)', url: 'https://archive.org/details/alumnaemagazine801swee/page/n50/mode/1up' },
        { label: 'The Walters Art Museum — 2007 Annual Report (p. 35 Patrons & p. 41 Associate Members)', url: 'https://media.thewalters.org/pdf/annual-report/2007-walters-art-museum-annual-report.pdf#page=35' },
        { label: 'The Walters Art Museum — 2013 Annual Report (p. 64 Women’s Committee Active Affiliates)', url: 'https://media.thewalters.org/pdf/annual-report/2013-walters-art-museum-annual-report.pdf#page=64' },
        { label: 'Priscilla "Missy" Powell Adams Obituary (Apr. 2026)', url: 'https://www.legacy.com/' },
        { label: 'Themis Bar Review Leadership History', url: 'https://www.themisbar.com/' }
      ],
      chartNotes: 'Her 1982 engagement notice, Sweet Briar College 1976–79 and 2007–09 publications, and Walters Art Museum 2007/2013 annual reports verify her full maiden name, nickname "Missy," class of 1978, Admission Counselor role, and Baltimore museum ties; her 2026 death date, Walters chairmanship date, and Themis Bar Review founding details await original records.',
      nextLookups: [
        'Check earlier Walters Art Museum Women’s Committee officer rosters (pre-2009) for a dated chairmanship credit, and retrieve the June 27, 2001 Maryland Daily Record article on Baltimore BarBri outreach.'
      ]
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
          title: 'Baltimore Crossover & 30+ Years in Asset Management Insurance (Willis & Maury, Donnelly & Parr)',
          text: 'Public trade and firm publications document over three decades specializing in investment-adviser and mutual-fund insurance: earlier Senior Vice President at Willis (Financial Advisor, Apr. 9, 2013, paraphrasing Noble "Noby" Powell on transaction-monitoring software for advisers — not credited as writer of the separate Willis report), and Managing Director & Practice Leader (P. Noble Powell, Jr., CIC, RA) of Asset Management Insurance at Baltimore’s Maury, Donnelly & Parr, Inc. — the exact same firm where Samuel Lang’s maternal uncle Brendan Moag works. Cited as an industry source in The Investment Lawyer (June 2021, Vol. 28 No. 6, reprint pp. 10–11 & n. 46) on fund directors’ cybersecurity liability exposure ("vicarious at best"), profiled in the firm’s 2024 AMI brochure (p. 2), and quoted in MDP’s Apr. 23/24, 2025 announcement welcoming Damian Clar to AMI.',
          confidence: 'verified'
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
        { label: 'Financial Advisor — "Advisor Liability Insurance Rates Point Upward" (Apr. 9, 2013, Ted Knutson — Willis SVP)', url: 'https://www.fa-mag.com/news/advisor-liability-insurance-rates-point-upward-13917.html' },
        { label: 'The Investment Lawyer Vol. 28 No. 6 — "Sleepless over Cybersecurity" (June 2021, reprint pp. 10–11 & n. 46)', url: 'https://www.gklaw.com/Godfrey-Kahn/Full-PDFs/InvestmentLawyerArticlereBestCybersecurityPracticesJune2021002.pdf#page=10' },
        { label: 'Maury, Donnelly & Parr — 2024 AMI Marketing Brochure (p. 2: P. Noble Powell, Jr., CIC, RA)', url: 'https://www.mdpins.com/wp-content/uploads/2024/04/2-AMI-Marketing-Brochure-2024.pdf#page=2' },
        { label: 'Maury, Donnelly & Parr — "Damian Clar joins AMI" (Apr. 23/24, 2025, Joslyn Bredholt)', url: 'https://www.mdpins.com/blog/damian-clar-joins-ami/' },
        { label: 'Maury, Donnelly & Parr — Meet Our Team Staff Directory', url: 'https://www.mdpins.com/about-our-agency/meet-our-team/' }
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
          title: 'Ruxton Home on L’Hirondelle Club Rd., Retirement Lab Work, Sanibel Winters & Missy’s Quote (d. Sept. 29, 2018)',
          text: 'With Margie, raised Margaret, Missy, Noby, and Molly on L’Hirondelle Club Rd., volunteering each spring for the Maryland House and Garden Pilgrimage, hiking the Blue Ridge Mountains, and retreating to a Virginia family cabin built by Bishop Powell. In the Spring/Summer 2006 Sweet Briar Alumnae Magazine (p. 45, indirect class-correspondent summary of a written update from Margie), she reported that after retiring from engineering Philip worked part-time for a pathology lab (employer unnamed), wintered each year at the Island Inn on Sanibel Island, gardened at home, and cared for two rescued dogs. Daughter Missy Adams recalled with a laugh in his Baltimore Sun obituary: “He liked projects that he could only improve himself.” Former president of the Churchman’s Club and member of the Bachelors’ Cotillon; died in his sleep Sept. 29, 2018 (age 88) and rests at Church of the Good Shepherd.',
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
          file: 'sources/noble-powell-1940-dc-census.jpg',
          thumb: 'sources/thumbs/noble-powell-1940-dc-census.jpg',
          title: 'Dean Noble C. & Mary Powell with Philip (10) — 1940 U.S. Census (Washington, D.C.)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Washington, D.C., ED 1-254, sheet 5A, lines 26–30 (4500 Cathedral Ave. NW)',
          notes: 'Enumerates 10-year-old Virginia-born son Philip alongside parents Dean Noble C. & Mary Powell at 4500 Cathedral Ave. NW (1935 residence: Baltimore, MD).'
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
          file: 'sources/philip-noble-powell-1948-andover-yearbook.jpg',
          thumb: 'sources/thumbs/philip-noble-powell-1948-andover-yearbook.jpg',
          title: 'Philip Noble "Phil" Powell — 1948 Phillips Academy, Andover Yearbook (Pot Pourri, p. 80)',
          year: 1948,
          type: 'photo',
          citation: 'Phillips Academy, Andover, The 1948 Pot Pourri, p. 80 (Internet Archive)',
          notes: 'Senior portrait and biography listing 3601 N. Charles St., Baltimore, Jan. 12, 1930 birth in Charlottesville, VA, Glee Club, J.V. Football, and J.V. Lacrosse (notes prospective college Princeton; he matriculated at UVA).'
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
          file: 'sources/margie-philip-powell-2006-sweetbriar-update.jpg',
          thumb: 'sources/thumbs/margie-philip-powell-2006-sweetbriar-update.jpg',
          title: 'Margie & Philip Powell Retirement Update — Spring/Summer 2006 Sweet Briar Alumnae Magazine (p. 45)',
          year: 2006,
          type: 'newspaper',
          citation: 'Sweet Briar Alumnae Magazine, Spring/Summer 2006, Class of 1954 notes, p. 45 (Internet Archive)',
          notes: 'Class correspondent’s indirect summary of a written update from Margie reporting Philip’s post-retirement part-time pathology lab job (employer unnamed), winter trips to Sanibel Island’s Island Inn, home gardening, and two rescued dogs.'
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
      chartNotes: 'The obituary reports death on a Saturday (Sept. 29, 2018 from the Oct. 3 issue date); Phillips Academy 1948 Pot Pourri (p. 80) and Johns Hopkins Conferring of Degrees (June 14, 1960, p. 12, B.S. in Engineering) directly corroborate his Andover and Hopkins milestones. Check the death return for independent confirmation.',
      sources: [
        { label: 'The Baltimore Sun Obituary (Oct. 3, 2018, p. A14 via Newspapers.com)', url: 'https://www.newspapers.com/image/491319266/?article=53174b35-87da-4572-8f09-a14ec6593da2' },
        { label: '1940 U.S. Federal Census — Washington, D.C. ED 1-254, Sheet 5A (NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/dc/district-of-columbia-county/ed/1-254/m-t0627-00561-00635.jpg' },
        { label: 'Phillips Academy, Andover — The 1948 Pot Pourri, p. 80 (Internet Archive)', url: 'https://archive.org/download/potpourri00unse_55/potpourri00unse_55.pdf#page=84' },
        { label: 'Johns Hopkins University — Conferring of Degrees, June 14, 1960, p. 12 (JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/4591f3d1-fb51-485d-84aa-9e0147118616/content#page=14' },
        { label: 'Sweet Briar Alumnae Magazine — Class of 1954 Retirement Update on Margie & Philip (Spring/Summer 2006, p. 45, Internet Archive)', url: 'https://archive.org/details/alumnaemagazine7576swee/page/n562/mode/1up' },
        { label: 'Richmond Times-Dispatch Wedding Report (Aug. 30, 1954 via Newspapers.com)', url: 'https://www.newspapers.com/image/828637025/' },
        { label: 'Virginia Birth Certificate #1930000068 (Jan. 12, 1930) & 1954 VA Marriage Certificate', url: 'https://www.ancestry.com/' }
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
      tagline: 'Princeton ’54, Johns Hopkins M.D. ’62 orthopedic surgeon & AMA Volunteer Physician for Viet Nam',
      summary:
        'Younger brother of Philip Noble Powell; named in the 1941 Baltimore Sun family photograph and the 1950 Baltimore federal census (age 17, son of Noble C. and Mary Powell). Earned his Princeton A.B. in History (1954) and Johns Hopkins University M.D. (June 12, 1962), and served two two-month volunteer orthopedic surgery tours in South Vietnam under the AMA Volunteer Physicians for Viet Nam program (1967–69), receiving a Medical and Chirurgical Faculty of the State of Maryland plaque in Baltimore on April 9, 1969.',
      tidbits: [
        {
          title: 'The Hooker middle name',
          text: 'The name alone cannot establish descent. Verify each parent and child through the How, Seeley, Cowles and Hooker records.',
          confidence: 'strong-lead'
        },
        {
          title: 'Princeton ’54 History Thesis & Johns Hopkins M.D. (June 12, 1962)',
          text: 'Princeton Thesis Central catalogues a 1954 History senior thesis by "Powell, Thomas Hooker" titled "John Quincy Adams and the Growth of Democracy" (handle 88435/dsp01gf06g3815; metadata-only catalogue record held at Mudd Manuscript Library — thesis text and signature not inspected). Johns Hopkins University’s June 12, 1962 commencement program (Keyser Quadrangle, Homewood, pp. 17–18) links full name, city, and college by listing "Thomas Hooker Powell, of Baltimore, Md., A. B. Princeton University, 1954" among the Doctors of Medicine. Earlier, an Aug. 1954 Richmond wedding notice identified him as Lt. Thomas Hooker Powell serving as best man for brother Philip.',
          confidence: 'verified'
        },
        {
          title: 'AMA Volunteer Physicians for Viet Nam — Two Two-Month Orthopedic Tours (1967–69) & MedChi Plaque',
          text: 'Seven Maryland State Medical Journal (MSMJ) notices corroborate and extend the Nov. 7, 1967 Baltimore Sun report ("Doctor Is Viet Volunteer") that Johns Hopkins Hospital orthopedic surgeon Dr. Thomas H. Powell of Baltimore was serving a two-month volunteer tour in South Vietnam: MSMJ Nov. 1967 (Vol. 16, Executive Secretary’s Newsletter) names Baltimore orthopedic surgeon Thomas H. Powell, M.D., in the Volunteer Physician for Viet Nam program; Jan. 1968 (Vol. 17, News Notes) names Powell and Baltimore colleague Michael B. Flynn, M.D., in the American Medical Association program (issue date alone does not establish a second tour); Nov. 1968 (Vol. 17, pp. 69, 71; Sept. 6 Ocean City House of Delegates) defers Viet Nam plaque presentations for Thomas Powell, Louis Padovano, and Glendon E. Royson; Jan. 1969 (Vol. 18, p. 37) reports that Powell and Padovano volunteered for a second tour; June 1969 (Vol. 18, pp. 35, 37; Apr. 9, 1969 171st Annual Session at The Alcazar, Baltimore) records MedChi awarding AMA Viet Nam plaques to five Baltimore physicians including Thomas H. Powell, M.D. (no speech or personal attendance recorded); Jan. 1970 (Vol. 19, p. 54) specifically credits Powell and Padovano with two two-month tours each (giving no service dates or hospital assignment); and Dec. 1972 (Vol. 21, p. 27, Doctors in the News) summarizes the AMA’s Volunteer Physicians for Viet Nam Maryland honor roll under his full name "Thomas Hooker Powell" alongside Flynn and Padovano, tying the 1967–70 notices directly to his 1962 Johns Hopkins M.D.',
          confidence: 'verified'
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
        'Privacy guard: potentially living profile — only the pre-existing public Nov. 7, 1967 Baltimore Sun clip is attached directly (zero new scans, PDFs, vital/census files, or portraits); public academic and 1967–72 MSMJ service records are cited by canonical URL only, and he also appears in Bishop Noble C. Powell’s Oct. 17, 1941 Sun family photo and 1950 Baltimore census. Unconfirmed publication leads (not attributed): Orthopedics Vol. 7 No. 12 annual index (Dec. 1984, pp. 1868, 1872; Archive.org sim_orthopedics_1984_7_index/page/n3/mode/1up) indexes a Jan. 1984 p. 12 letter under "Powell TH" (DOI 10.3928/0147-7447-19840101-03 metadata also names Robert D. D’Ambrosia; no institution, full middle name, or text inspected — do not presume a joint letter or attribute authorship), and PubMed lists three initials-only "Powell TH" entries in Orthopaedic Review: Feb. 1987 16(2):127–128 Letter "Cervical radiculopathy." (PMID 3453964), Dec. 1987 16(12):963–964 Letter "Manipulative therapy." (PMID 2976149), and May 1988 17(5):441–442 Journal Article "Manipulative therapy." (PMID 2971917) — no affiliations, given names, or abstracts available.',
      nextLookups: [
        'Request or inspect the Princeton Mudd Manuscript Library 1954 History senior thesis (ark:/88435/dsp01gf06g3815) if examining thesis text or signature.',
        'Locate the original AMA publication "Volunteer Physicians for Viet Nam" (summarized in Dec. 1972 MSMJ p. 27) for exact tour dates and hospital assignments.',
        'Verify whether the initials-only "Powell TH" items in Orthopedics (Jan. 1984 p. 12) and Orthopaedic Review (1987–88) belong to this Baltimore orthopedic surgeon before attributing authorship.'
      ],
      sources: [
        { label: 'The Baltimore Sun — "Doctor Is Viet Volunteer" (Nov. 7, 1967, p. 35 via Newspapers.com)', url: 'https://www.newspapers.com/image/377291615/' },
        { label: 'Princeton Thesis Central — "John Quincy Adams and the Growth of Democracy" (1954 History thesis, metadata-only catalogue record)', url: 'https://theses-dissertations.princeton.edu/items/49a21c75-59f6-4026-8e98-801dfb131183' },
        { label: 'Johns Hopkins University — Conferring of Degrees Commencement Program (June 12, 1962, pp. 17–18, JScholarship)', url: 'https://jscholarship.library.jhu.edu/bitstream/handle/1774.2/36816/commencement1962.pdf#page=20' },
        { label: 'Maryland State Medical Journal Vol. 16 (Nov. 1967, Executive Secretary’s Newsletter, PDF p. 1609 — Volunteer Physician for Viet Nam)', url: 'https://archive.org/details/2985229RX3.nlm.nih.gov/page/n1608/mode/1up' },
        { label: 'Maryland State Medical Journal Vol. 17 (Jan. 1968, Executive Secretary’s Newsletter, PDF pp. 19–20 — Powell & Flynn, AMA program)', url: 'https://archive.org/details/2985229RX4.nlm.nih.gov/page/n19/mode/1up' },
        { label: 'Maryland State Medical Journal Vol. 17 (Nov. 1968, pp. 69, 71 — Sept. 6 Ocean City House of Delegates deferral)', url: 'https://archive.org/details/2985229RX4.nlm.nih.gov/page/n1598/mode/1up' },
        { label: 'Maryland State Medical Journal Vol. 18 (Jan. 1969, p. 37 — Medical News, volunteered for a second tour)', url: 'https://archive.org/details/2985229RX5.nlm.nih.gov/page/n38/mode/1up' },
        { label: 'Maryland State Medical Journal Vol. 18 (June 1969, pp. 35, 37 — Apr. 9, 1969 MedChi House of Delegates Viet Nam plaque)', url: 'https://archive.org/details/2985229RX5.nlm.nih.gov/page/n716/mode/1up' },
        { label: 'Maryland State Medical Journal Vol. 19 (Jan. 1970, p. 54 — credited with two two-month tours in Vietnam)', url: 'https://archive.org/details/2985229RX6.nlm.nih.gov/page/n55/mode/1up' },
        { label: 'Maryland State Medical Journal Vol. 21 (Dec. 1972, p. 27 — AMA Volunteer Physicians for Viet Nam full-name honor roll)', url: 'https://archive.org/details/2985229RX8.nlm.nih.gov/page/n1216/mode/1up' }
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
          title: '50 Years & MHGP Leadership: Sweet Briar Alumnae Columns (1967–2006) & 2004 Washington Post',
          text: 'Contemporary Sweet Briar College Alumnae Magazine Class of 1954 columns trace Margie’s four-decade civic and teaching arc: judging flower shows and giving ballet lessons (Summer 1967, p. 24); teaching tennis and geriatric movement therapy (Winter 1979, p. 44); serving in Baltimore as MHGP executive secretary and teaching an exercise class (Winter 1983, p. 34 — compare Winter 1994, p. 31 noting 30 volunteer years and an executive secretary post); stepping into the new Executive Director role with secretarial support (Winter 1996, p. 30) and hosting two visiting Sweet Briar Classics Club students for a November Walters Art Gallery trip (Spring 1996, p. 13); and writing in Spring/Summer 2006 (p. 45) about her part-time MHGP directorship, Philip’s post-retirement pathology lab work, winters at the Island Inn on Sanibel Island, home gardening, and two rescued dogs. In The Washington Post (Apr. 28/29, 2004, by Sandra Travis-Bildahl), Margaret Powell — described as 11-year MHGP executive director (tenure estimate) — spoke about preserving Annapolis historic houses ("This day recalls a gracious way of living"), joining her Apr. 22, 1979 Baltimore Sun and Feb. 1, 2008 Bay Times MHGP appearances.',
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
          file: 'sources/owen-morris-1950-richmond-census.jpg',
          thumb: 'sources/thumbs/owen-morris-1950-richmond-census.jpg',
          title: 'Owen & Priscilla Morris with Margaret G. (18) — 1950 U.S. Census (2118 Stuart Ave., Richmond)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Richmond, Virginia, ED 119-253, sheet 8, lines 15–19 (NARA)',
          notes: 'Enumerates Margaret G. Morris (18, single, attending school) with parents Owen Sr. & Priscilla S. Morris and siblings at 2118 Stuart Ave.'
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
          file: 'sources/margie-powell-1967-sweetbriar-ballet.jpg',
          thumb: 'sources/thumbs/margie-powell-1967-sweetbriar-ballet.jpg',
          title: 'Flower-Show Judging & Ballet Lessons — Summer 1967 Sweet Briar Alumnae Magazine (p. 24)',
          year: 1967,
          type: 'newspaper',
          citation: 'Sweet Briar Alumnae Magazine, Summer 1967, Class of 1954 notes, p. 24 (Internet Archive)',
          notes: 'Classmate report via Dodo noting Margie Morris Powell judging flower shows and giving ballet lessons (no direct statement from Margie).'
        },
        {
          file: 'sources/margie-powell-1979-sweetbriar-tennis.jpg',
          thumb: 'sources/thumbs/margie-powell-1979-sweetbriar-tennis.jpg',
          title: 'Tennis Instruction & Movement Therapy — Winter 1979 Sweet Briar Alumnae Magazine (p. 44)',
          year: 1979,
          type: 'newspaper',
          citation: 'Sweet Briar Alumnae Magazine, Winter 1979, 25th Reunion page, p. 44, col. 3 (Internet Archive)',
          notes: 'Reports Margie giving tennis lessons and teaching movement therapy to geriatric patients (also mentions daughter Missy ’78; no employer or credential stated).'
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
          file: 'sources/margie-powell-1983-sweetbriar-mhgp.jpg',
          thumb: 'sources/thumbs/margie-powell-1983-sweetbriar-mhgp.jpg',
          title: 'MHGP Executive Secretary & Exercise Class — Winter 1983 Sweet Briar Alumnae Magazine (p. 34)',
          year: 1983,
          type: 'newspaper',
          citation: 'Sweet Briar Alumnae Magazine, Vol. 54 No. 2 (Winter 1983), p. 34, col. 4 (Internet Archive)',
          notes: 'Identifies Margie Morris Powell of Baltimore as executive secretary of the Maryland House and Garden Pilgrimage and exercise instructor (trailing dog-obedience remark belongs to the class correspondent).'
        },
        {
          file: 'sources/margie-powell-1994-sweetbriar-maryland.jpg',
          thumb: 'sources/thumbs/margie-powell-1994-sweetbriar-maryland.jpg',
          title: '30 Volunteer Years & MHGP Invitation — Winter 1994 Sweet Briar Alumnae Magazine (p. 31)',
          year: 1994,
          type: 'newspaper',
          citation: 'Sweet Briar Alumnae Magazine, Winter 1994, p. 31, cols. 2–3 (Internet Archive)',
          notes: 'Notes 30 years of volunteering and executive secretary role (compare 1983 title) plus Maryland tourism slogan attributed by class writer.'
        },
        {
          file: 'sources/margie-powell-1996-sweetbriar-director.jpg',
          thumb: 'sources/thumbs/margie-powell-1996-sweetbriar-director.jpg',
          title: 'New MHGP Executive Director Role — Winter 1996 Sweet Briar Alumnae Magazine (p. 30)',
          year: 1996,
          type: 'newspaper',
          citation: 'Sweet Briar Alumnae Magazine, Vol. 66 No. 2 (Winter 1996), p. 30, col. 1 (Internet Archive)',
          notes: 'Reports Margie’s new Executive Director title with secretarial support and vow not to miss another Sweet Briar reunion (predates 2014).'
        },
        {
          file: 'sources/margie-philip-powell-2006-sweetbriar-update.jpg',
          thumb: 'sources/thumbs/margie-philip-powell-2006-sweetbriar-update.jpg',
          title: 'Margie & Philip Powell Retirement Update — Spring/Summer 2006 Sweet Briar Alumnae Magazine (p. 45)',
          year: 2006,
          type: 'newspaper',
          citation: 'Sweet Briar Alumnae Magazine, Spring/Summer 2006, Class of 1954 notes, p. 45 (Internet Archive)',
          notes: 'Indirect class-correspondent summary of a written update from Margie detailing her part-time MHGP directorship, Philip’s pathology lab job, Sanibel Island winters, gardening, and two rescued dogs.'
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
        'The 1950 census, 1954 certificate, Sweet Briar College 1951–95 yearbooks/directories, Boxwood Bulletin (Jan. 1999), and press notices verify her parentage, wedding, Sweet Briar Class of 1954 affiliation, and decades of MHGP leadership. Exact 2026 death date and Colonial Dames application details remain to be confirmed from primary records.',
      nextLookups: [
        'Request Margie Morris Powell’s qualifying ancestor record from NSCDA-MD (Mount Clare Museum House / Baltimore archives).',
        'Check Maryland House and Garden Pilgrimage board minutes (1983 and 1993–96) to clarify title/payroll transitions between executive secretary and Executive Director, and Sweet Briar Class of 1954 correspondent files for Spring/Summer 2006.'
      ],
      sources: [
        { label: '1950 U.S. Federal Census — Richmond, VA ED 119-253, Sheet 8 (NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Virginia/43290879-Virginia-028019/43290879-Virginia-028019-0009.jpg' },
        { label: 'Richmond Times-Dispatch Wedding Report (Aug. 30, 1954 via Newspapers.com)', url: 'https://www.newspapers.com/image/828637025/' },
        { label: 'Sweet Briar Alumnae Magazine — Summer 1967, p. 24 (Flower Shows & Ballet, Internet Archive)', url: 'https://archive.org/details/alumnaemagazine3740swee/page/n163/mode/1up' },
        { label: 'Sweet Briar Alumnae Magazine — Winter 1979, p. 44 (Tennis & Movement Therapy, Internet Archive)', url: 'https://archive.org/details/alumnaemagazine4952swee/page/n297/mode/1up' },
        { label: 'The Baltimore Sun — MHGP Central Committee (Apr. 22, 1979, p. 66 via Newspapers.com)', url: 'https://www.newspapers.com/image/373458905/' },
        { label: 'Sweet Briar Alumnae Magazine — Winter 1983, p. 34 (MHGP Executive Secretary, Internet Archive)', url: 'https://archive.org/details/alumnaemagazine5356swee/page/n297/mode/1up' },
        { label: 'Sweet Briar Alumnae Magazine — Winter 1994, p. 31 (30 Volunteer Years & MHGP, Internet Archive)', url: 'https://archive.org/details/alumnaemagazine6466swee/page/n84/mode/1up' },
        { label: 'Sweet Briar Alumnae Magazine — Winter 1996, p. 30 (MHGP Executive Director, Internet Archive)', url: 'https://archive.org/details/alumnaemagazine6466swee/page/n483/mode/1up' },
        { label: 'Sweet Briar Alumnae Magazine — Spring 1996, p. 13 (Classics Club Baltimore Host, Internet Archive)', url: 'https://archive.org/details/alumnaemagazine6466swee/page/n510/mode/1up' },
        { label: 'The Boxwood Bulletin (Jan. 1999, p. 63) & Ruxton Newsletter (Spring 2003) — MHGP Executive Director', url: 'https://boxwoodsociety.org/uploads/38_3_1999_January.pdf#page=23' },
        { label: 'The Washington Post — "Looking Back At ’Gracious Way of Living’" (Apr. 28/29, 2004, Sandra Travis-Bildahl)', url: 'https://www.washingtonpost.com/archive/local/2004/04/29/looking-back-at-gracious-way-of-living/3d70f2a7-93c9-461b-86e3-b3e83615ccac/' },
        { label: 'Sweet Briar Alumnae Magazine — Spring/Summer 2006, p. 45 (Margie & Philip Update, Internet Archive)', url: 'https://archive.org/details/alumnaemagazine7576swee/page/n562/mode/1up' },
        { label: 'Bay Times & Record Observer — MHGP Executive Director Feature (Feb. 1, 2008, p. A6 via Newspapers.com)', url: 'https://www.newspapers.com/image/115890387/' },
        { label: 'Sweet Briar College — Briar Patch (1951–52) & Alumnae Directories (1960–95, Internet Archive)', url: 'https://archive.org/download/sweetbriaralumna1995unse/sweetbriaralumna1995unse.pdf#page=185' },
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
          title: 'Executive Behind Five Classic American Brands (1977–90 Business Press)',
          text: 'Contemporary Richmond and Philadelphia business press corroborates his Nov. 27, 2011 obituary career arc across American Tobacco Co., Eskimo Pie, C.F. Sauer Co., Whitman’s Chocolates, and Tasty Baking Co.: the Mar. 25, 1977 Richmond Times-Dispatch (p. 16, Business Briefs) reports Owen Morris Jr., commodity buyer for The C. F. Sauer Co., leaving to become director of purchasing for the Whitman’s Chocolates division of Pet, Inc. (succeeded at Sauer by W. H. G. Stevenson III; effective date not specified); the May 1, 1981 Philadelphia Inquirer (p. 12-C, Ewart Rouse) reports chairman Philip J. Baur Jr.’s announcement promoting purchasing agent Owen Morris (no suffix printed) to succeed retiring director of purchasing Peter Kaiser at Tasty Baking Co.; and the Nov. 25, 1990 Philadelphia Inquirer (viewer p. 33, Julia C. Martinez) quotes director of purchasing Owen Morris Jr. estimating that unbudgeted fuel, delivery, and packaging cost increases could cost Tasty Baking several hundred thousand dollars (continuation on p. 9-C not inspected).',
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
        },
        {
          file: 'sources/owen-morris-1950-richmond-census.jpg',
          thumb: 'sources/thumbs/owen-morris-1950-richmond-census.jpg',
          title: 'Owen & Priscilla Morris with Owen Jr. (14) — 1950 U.S. Census (2118 Stuart Ave., Richmond)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Richmond, Virginia, ED 119-253, sheet 8, lines 15–19 (NARA)',
          notes: 'Enumerates Owen Morris Jr. (14, b. Virginia) at 2118 Stuart Ave. with parents Owen Sr. & Priscilla S. Morris.'
        }
      ],
      chartNotes: '1977 Richmond and 1981/1990 Philadelphia Inquirer business notices confirm the Sauer → Whitman’s (Pet, Inc.) → Tasty Baking purchasing-director arc (note the Nov. 25, 1990 continuation on p. 9-C was not inspected, and neither the 1977 nor 2011 Richmond notices connect Owen Jr. to a separate Richmond IRS adviser named Owen Morris — leave that attribution open).',
      sources: [
        { label: '1950 U.S. Federal Census — Richmond, VA ED 119-253, Sheet 8 (NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Virginia/43290879-Virginia-028019/43290879-Virginia-028019-0009.jpg' },
        { label: 'Thomas Jefferson High School — The Monticello (1953 Junior Roster, p. 70, Internet Archive)', url: 'https://archive.org/download/classmates-yearbook-24968-1953-thomas-jefferson-high-school/24968.pdf#page=76' },
        { label: 'Richmond Times-Dispatch — Business Briefs: C. F. Sauer to Whitman’s Chocolates (Mar. 25, 1977, p. 16 via Newspapers.com)', url: 'https://www.newspapers.com/image/829971201/' },
        { label: 'The Philadelphia Inquirer — "Changes continue at Tasty Baking" (May 1, 1981, p. 12-C via Newspapers.com)', url: 'https://www.newspapers.com/image/172061612/' },
        { label: 'The Philadelphia Inquirer — "How one firm is coping with fuel costs" (Nov. 25, 1990, viewer p. 33 via Newspapers.com)', url: 'https://www.newspapers.com/image/175607028/' },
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
          title: 'U.S. Navy Register Progression: OCS Ensign (1959) to Regular Navy LCDR (1968)',
          text: 'Six annual NAVPERS 15018 Navy Registers trace his active-duty rise: Line Ensign from Nov. 20, 1959 (Jan. 1, 1960, p. 467, OCS Source Code 06, USNR 1105), LTJG May 20, 1961 (1962), Unrestricted Line Lieutenant from Dec. 1, 1963 (Jan. 1, 1964), augmented to Regular Navy (Designator 1100, Source Code 51, Service Date 60) between Jan. 1964 and Jan. 1, 1965 (1965 p. 222 & 1968 p. 169), and Unrestricted Line Lieutenant Commander from Oct. 1, 1968 (Jan. 1, 1970 p. 133).',
          confidence: 'verified'
        },
        {
          title: 'Second Vietnam Tour (1969) & Christchurch Operation Deep Freeze Command (1974–76)',
          text: 'Following a Hawaii posting after his Nov. 14, 1964 Richmond wedding, a Feb. 12, 1969 Baltimore Sun Norfolk notice placed Lt. Cmdr. Robert C. Loomis Jr. on his second Vietnam tour (no unit or dates stated; family/obit accounts cite Mekong Delta Mobile Riverine Force service, paralleling Dr. Thomas Hooker Powell’s 1967–68 Navy surgical service in Vietnam). By Nov. 1, 1974 (Sarasota Journal; Nov. 3 Herald-Tribune), he had succeeded LCDR Toner C. Haskins Jr. as Officer in Charge of the U.S. Navy Communications Unit in Christchurch, New Zealand—supervising 20 enlisted personnel linking the staging base with the Operation Deep Freeze Antarctic task force (also pictured in the Christchurch office on Dec. 12, 1974, and quoted as Deep Freeze spokesman in an Aug. 30, 1976 UPI Wellington dispatch confirming unimpaired McMurdo communications after demonstrators toppled an antenna).',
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
          file: 'sources/bob-loomis-1960-navy-register.jpg',
          thumb: 'sources/thumbs/bob-loomis-1960-navy-register.jpg',
          title: 'Ens. Robert Charles Loomis Jr. — Jan. 1, 1960 U.S. Navy Register (OCS / USNR)',
          year: 1960,
          type: 'military',
          citation: 'Register of Commissioned and Warrant Officers of the U.S. Navy and Marine Corps, Jan. 1, 1960 (NAVPERS 15,018, p. 467 / leaf n484, Internet Archive)',
          notes: 'Official Navy Register excerpt under Line Ensigns listing Robert Charles Loomis Jr. (Source Code 06 = OCS, Service Date blank, Designator 1105 = USNR, Date of Present Rank Nov. 20, 1959). Predates his 1962 LTJG entry; names no relatives or duty station.'
        },
        {
          file: 'sources/bob-loomis-1964-navy-register.jpg',
          thumb: 'sources/thumbs/bob-loomis-1964-navy-register.jpg',
          title: 'Lt. Robert Charles Loomis Jr. — Jan. 1, 1964 U.S. Navy Register (OCS / USNR)',
          year: 1964,
          type: 'military',
          citation: 'Register of Commissioned and Warrant Officers of the U.S. Navy and Marine Corps, Jan. 1, 1964 (NAVPERS 15,018, Internet Archive)',
          notes: 'Official Navy Register excerpt listing Robert Charles Loomis Jr., Unrestricted Line Lieutenant from Dec. 1, 1963 (Source Code 06 = OCS, Designator 1105 = USNR; augmented to Regular Navy 1100 between Jan. 1964 and Jan. 1, 1965 per the 1965 register).'
        },
        {
          file: 'sources/kathy-morris-loomis-1964-timesdispatch-wedding.jpg',
          thumb: 'sources/thumbs/kathy-morris-loomis-1964-timesdispatch-wedding.jpg',
          title: 'Loomis–Morris Wedding (Portrait) — Nov. 15, 1964 Richmond Times-Dispatch',
          year: 1964,
          type: 'newspaper',
          citation: 'Richmond Times-Dispatch, Sunday, November 15, 1964, p. 4-B / p. 104 (Newspapers.com)',
          notes: 'Reports Nov. 14, 1964 wedding of Lt. Robert Charles Loomis Jr., USN (son of Mr. & Mrs. Loomis of Washington, with father as best man) to Katharine Spalding Morris; couple moving to Hawaii.'
        },
        {
          file: 'sources/bob-loomis-1970-navy-register.jpg',
          thumb: 'sources/thumbs/bob-loomis-1970-navy-register.jpg',
          title: 'Lt. Cmdr. Robert Charles Loomis Jr. — Jan. 1, 1970 U.S. Navy Register (USN 1100)',
          year: 1970,
          type: 'military',
          citation: 'Register of Commissioned and Warrant Officers of the U.S. Navy and Marine Corps, Jan. 1, 1970 (NAVPERS 15,018, p. 133 / leaf n162, Internet Archive)',
          notes: 'Official Navy Register excerpt under Unrestricted Line Lieutenant Commanders listing Robert Charles Loomis Jr. (Service Date 60, Designator 1100 = Regular Navy, Date of Present Rank Oct. 1, 1968). Confirms LCDR grade (distinct from full Commander) with no command assignment shown.'
        }
      ],
      sources: [
        { label: 'U.S. Navy Officer Register (Jan. 1, 1960, p. 467 / leaf n484 — Ensign 11/20/1959, Internet Archive)', url: 'https://archive.org/details/registerofcommis1960wash/page/n484' },
        { label: 'U.S. Navy Officer Register (Jan. 1, 1964, leaf n271 — LT 12/01/1963, Internet Archive)', url: 'https://archive.org/details/registerofcommis1964wash/page/n271' },
        { label: 'U.S. Navy Officer Register (Jan. 1, 1965, p. 222 / leaf n247 — Regular Navy 1100 Augmentation, Internet Archive)', url: 'https://archive.org/details/registerofcommis1965wash/page/n247' },
        { label: 'U.S. Navy Officer Registers (1966 leaf n229 & Jan. 1, 1968 p. 169 / leaf n192, Internet Archive)', url: 'https://archive.org/details/registerofcommis1968wash/page/n192' },
        { label: 'U.S. Navy Officer Register (Jan. 1, 1970, p. 133 / leaf n162 — LCDR 10/01/1968, Internet Archive)', url: 'https://archive.org/details/registerofcommis1970wash/page/n162' },
        { label: 'Richmond Times-Dispatch — Loomis–Morris Wedding (Nov. 15, 1964, p. 104 via Newspapers.com)', url: 'https://www.newspapers.com/image/829033605/' },
        { label: 'The Baltimore Sun — Norfolk Notice: Second Vietnam Tour (Feb. 12, 1969, p. 16 via Newspapers.com)', url: 'https://www.newspapers.com/image/377481168/' },
        { label: 'Sarasota Journal — Christchurch Navy Communications Unit Command (Nov. 1, 1974, p. 26; cf. Nov. 3 Herald-Tribune p. 25, Newspapers.com)', url: 'https://www.newspapers.com/image/1246212617/' },
        { label: 'The Star-Herald (Kosciusko, MS) — "A Promotion Smoke" Christchurch Office Photo (Dec. 12, 1974, p. 14 via Newspapers.com)', url: 'https://www.newspapers.com/image/314316693/' },
        { label: 'The Herald-Mail (Hagerstown, MD) — UPI Wellington Dispatch on McMurdo Communications (Aug. 30, 1976, p. 5 via Newspapers.com)', url: 'https://www.newspapers.com/image/1359650625/' },
        { label: 'CDR Robert Charles "Bob" Loomis Obituary (Virginian-Pilot / Legacy.com, Jan. 2023)', url: 'https://www.legacy.com/' }
      ],
      chartNotes: 'Six U.S. Navy Officer Registers (1960, 1962, 1964, 1965, 1968, 1970) lock his progression from OCS Ensign (Nov. 20, 1959) and LTJG (May 20, 1961) to LT (Dec. 1, 1963), Regular Navy augmentation (1105 to 1100 between Jan. 1964 and Jan. 1, 1965), and LCDR (Oct. 1, 1968). Press notices add a 2nd Vietnam tour (Feb. 1969; no unit/dates or proof of 1st tour) and Christchurch, New Zealand Navy Communications Unit command for Operation Deep Freeze (Nov. 1974–Aug. 1976; count Sarasota Journal/Herald-Tribune appointment once; note Dec. 1974 photo’s promotion and May 1973 arrival date belong to the sailor on the right, and Christchurch postings do not prove a personal Antarctic landing). Full Commander promotion, retirement date, Mobile Riverine Force orders, and exact birth/death dates await post-1970 registers, Navy records, and the full 2023 obituary.',
      nextLookups: [
        'Check post-1970 U.S. Navy Officer Registers / promotion lists for full Commander (CDR) date of rank and retirement year.',
        'Check Operation Deep Freeze 1974–1976 command histories and change-of-command records for exact Christchurch tenure and any personal Antarctic travel.',
        'Consult official Navy service records for Vietnam tour dates/units (including Mobile Riverine Force) and retrieve the complete Jan. 2023 Virginian-Pilot obituary for exact birth date.'
      ]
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
        'Born October 27, 1891 in Lowndesboro, Alabama to Benjamin Shelley Powell and Mary "Mamie" Irving Whitman and raised Baptist before entering the Episcopal Church. Educated at Alabama Polytechnic Institute (Auburn — where he signed his 1917 WWI Draft Card), the University of Virginia (1915–17), and Virginia Theological Seminary (ordained deacon June 4, 1920, priest Jan. 9, 1921; honorary D.D. June 4, 1930). As chaplain and rector of St. Paul’s Memorial Church at UVA (1920–31; 1930 Census at Chancellor St.), "Parson Powell" became an institutional legend, winning the 1929 Algernon Sydney Sullivan Award. He subsequently served as Rector of Emmanuel Church in Baltimore (1931–37), Dean of Washington National Cathedral (1937–41; 1940 Census at 4500 Cathedral Ave NW), and 9th Episcopal Bishop of Maryland (consecrated Coadjutor Oct. 17, 1941; Diocesan 1943–63; 1950 Census at 3601 N. Charles St., Baltimore), chronicled in historian David Hein’s 2001 biography. Officiated son Philip’s 1954 Richmond wedding; died November 28, 1968 at Church Home & Hospital, Baltimore (Maryland death cert CE502-493; cremated Dec. 2, 1968 at Greenmount Crematory; interred beside Mary at St. Thomas’ Episcopal Church, Owings Mills).',
      tidbits: [
        {
          title: 'Beloved "Parson Powell" of UVA & Episcopal Ordination Records (1920–31)',
          text: 'Diocese of Virginia journals and The Living Church document his diaconal ordination at Immanuel Chapel, VTS (June 4, 1920), priesthood ordination at St. Paul’s Memorial Church, University (Jan. 9, 1921), rectorate beginning July 1, 1920, 1926 Virginia Bishop Coadjutor nomination, and 1930 Charlottesville household on Chancellor St.',
          confidence: 'verified'
        },
        {
          title: 'Dean of Washington National Cathedral (1940 Census) & 9th Bishop of Maryland',
          text: 'Called from Baltimore’s Emmanuel Church (1931–37) to serve as Dean of Washington National Cathedral (1937–41; enumerated at 4500 Cathedral Ave NW in the 1940 D.C. Census; twice elected and declined Bishop of Louisiana in 1939), then consecrated Bishop Coadjutor Oct. 17, 1941 (General Convention Registrar instrument CDXXVIII) and 9th Episcopal Bishop of Maryland (1943–63; 3601 N. Charles St. in 1950).',
          confidence: 'verified'
        },
        {
          title: 'Plans for the October 17, 1941 consecration',
          text: 'On October 17 the Sun reported that his mother, 85, and sister had arrived from Alabama. The article anticipated that his mother, wife and children would occupy the front pew at Emmanuel Church.',
          confidence: 'verified'
        },
        {
          title: 'Virginia Theological Seminary D.D. (June 4, 1930) & 1968 Maryland Death Certificate',
          text: 'The Living Church (June 21, 1930, p. 276) confirms VTS conferred his honorary D.D. on June 4, 1930 (earlier June 19, 1920 issue lists three prior VTS D.D. recipients, correcting secondary claims that his was the seminary’s very first). His Baltimore City death certificate (MSA CE502-493) verifies death Nov. 28, 1968 at 9:05 p.m. at Church Home & Hospital (cerebrovascular accident / severe dehydration), parents Benjamin Powell & Mary Whitman, and Dec. 2 cremation at Greenmount Crematory.',
          confidence: 'verified'
        },
        {
          title: 'Namesake Note: Dr. Philip Noble Cilley (1821–1912)',
          text: 'Lowndesboro’s longtime physician Dr. Philip Noble Cilley was married to Mary "Mamie" Whitman’s sister Sarah (1880 Lowndesboro Census p. 8), making him Mamie’s brother-in-law; while the family connection is clear, primary birth records do not explicitly state he attended the birth or that Noble was named after him.',
          confidence: 'strong-lead'
        },
        {
          title: 'Surviving Public Voices: Virginia Councils (1921–30), U.S. Senate Prayers (1939–40) & Civic Statements (1945–63)',
          text: 'Primary journals and the Congressional Record preserve his public voice across four decades: Virginia Diocesan Council resolutions and reports (1921–30, including the 1925 St. Paul’s UVA student-ministry request, 1926 ministry-shortage report with J. Y. Downman, 1929 Blue Ridge reorganization petition signed solely for the board, and 1930 joint placement proposal); two U.S. Senate opening prayers as National Cathedral dean (Oct. 12, 1939 & Sept. 18, 1940); a 1946 General Convention Clergy Placement report he chaired (pp. 385–387, chair/signatories on pp. 384 & 388) and the 1949 Seabury House joint report; his Oct. 4, 1951 protest to Sen. Herbert R. O’Conor against removing crosses from military graves in Hawaii; public stands against mandatory transport segregation (The Witness, Feb. 15, 1945, p. 4) and for peaceful school desegregation in Baltimore — notably The Baltimore Sun (Oct. 3, 1954, pp. 38 & 36), which links both his "way of peace, and justice, and right" appeal (The Living Church, Oct. 31) and his "rightful heritage of true democracy" warning (The Witness, Oct. 21) in one continuous attribution; and heading the Apr. 19, 1963 collective consecration instrument for Bishop Cedric Earl Mills of the Virgin Islands at St. James’ Church, Baltimore. (No handwriting specimen appears in these printed records; committee motions and consecration instruments reflect collective responsibility.)',
          confidence: 'verified'
        },
        {
          title: 'Washington Cathedral Deanery, 1939 Hale Sermon, Harris & Ewing Photos (1937–42) & 1948 Lambeth Interview',
          text: 'Library of Congress Harris & Ewing photographs (May–Sept. 1937) and The Cathedral Age (1937–42) richly document his tenure as Dean of Washington National Cathedral and Warden of the College of Preachers: May 6, 1937 installation (with Bishop Freeman; note Spring 1937 biographical sketch lead prints conflicting Lowndesboro vs. Bessemer birthplaces and unverified "Seymour Herb Powell"), Spring 1937 "From the Warden’s Study" alumni letter and Canon William Levering De Vries tribute (p. 35), his 25th Annual Hale Memorial Sermon "The Post-Ordination Training of the Clergy" (preached Jan. 26, 1939 at Seabury-Western Theological Seminary on II Timothy 1:6; published in Midsummer & Autumn 1939 issues and acknowledged Nov. 20, 1939 by seminary secretary Ruth Meier), his Autumn 1940 bylined College of Preachers article (1,700+ monthly circulating-library readers), 1937–40 speaking tours (Brookline, Wickcliffe, Georgia) & Oct. 19, 1939 St. Albans editorial on twice declining Louisiana, 1941–42 consecration/successor/Church Pension Fund/Camp Meade Christmas Eucharist milestones, and his 1948 Lambeth Conference coverage (July 19 London dispatch quoting his quip "Which palace?" and Aug. 20 Sun interview after arriving Aug. 19 in NY aboard the America, praising the conclave’s "complete equality").',
          confidence: 'verified'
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
          file: 'sources/noble-cilley-powell-1921-va-council-notice.pdf',
          title: 'Rev. Noble C. Powell Resolution on Advance Notice to Parishes — May 20, 1921 VA Council',
          year: 1921,
          type: 'vital',
          citation: 'Diocese of Virginia, 126th Annual Council Journal (May 20, 1921), printed pp. 82–83 (PDF p. 43)',
          notes: 'Presents resolution requiring Council business summaries to be sent to clergy and vacant-parish wardens two weeks in advance (lost; presentation does not prove sole authorship).'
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
          file: 'sources/noble-cilley-powell-1925-va-council-stpauls.pdf',
          title: 'St. Paul’s UVA Student-Ministry Budget Request (Led by Powell) — May 28, 1925 VA Council',
          year: 1925,
          type: 'vital',
          citation: 'Diocese of Virginia, 130th Annual Council Journal (May 28, 1925), printed p. 83 (PDF p. 42)',
          notes: 'Noble C. Powell heads four UVA delegates requesting $1,922 toward St. Paul’s Memorial Parish House maintenance in the 1926 budget; adopted (joint request, no individual drafter named).'
        },
        {
          file: 'sources/noble-cilley-powell-1926-va-council-ministry.pdf',
          title: 'Committee Report on Increase of the Ministry (Powell & Downman) — May 20, 1926 VA Council',
          year: 1926,
          type: 'vital',
          citation: 'Diocese of Virginia, 131st Annual Council Journal (May 20, 1926), printed pp. 66–67 (PDF p. 34)',
          notes: 'Presented by Mr. Powell and jointly signed Noble C. Powell & J. Y. Downman, calling for trained candidates, adequate clerical stipends, and hands-on parish experience.'
        },
        {
          file: 'sources/noble-cilley-powell-1929-va-council-blueridge.pdf',
          title: 'Blue Ridge Archdeaconry Advisory Board Petition (Submitted by Powell) — May 15, 1929 VA Council',
          year: 1929,
          type: 'vital',
          citation: 'Diocese of Virginia, 134th Annual Council Journal (Richmond, May 15, 1929), printed pp. 44–45 (PDF p. 23)',
          notes: 'Presented by Rev. Noble C. Powell as sole printed signatory acting for the Advisory Board, seeking reorganization under a three-member Diocesan Missionary Society Executive Committee.'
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
          file: 'sources/noble-cilley-powell-1937-loc-handshake.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1937-loc-handshake.jpg',
          title: 'Bishop Freeman Congratulating Dean Noble C. Powell (Harris & Ewing) — May 6, 1937',
          year: 1937,
          type: 'photo',
          citation: 'Library of Congress, Prints & Photographs Division, Harris & Ewing Collection, hec.22666 (May 6, 1937)',
          notes: 'Public-domain glass-negative photograph showing newly installed Dean Noble Cilley Powell (left) shaking hands with Bishop James E. Freeman at Washington National Cathedral.'
        },
        {
          file: 'sources/noble-cilley-powell-1937-loc-portrait.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1937-loc-portrait.jpg',
          title: 'Dean Noble C. Powell & Bishop James E. Freeman Closer Portrait (Harris & Ewing) — 1937',
          year: 1937,
          type: 'photo',
          citation: 'Library of Congress, Prints & Photographs Division, Harris & Ewing Collection, hec.22929 (1937)',
          notes: 'Public-domain portrait of Dean Powell (left) in conversation with Bishop Freeman at Washington National Cathedral (catalog supplies year 1937 without exact day).'
        },
        {
          file: 'sources/noble-cilley-powell-1937-loc-choir.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1937-loc-choir.jpg',
          title: 'Dean Noble C. Powell Presenting Cathedral Choir Awards (Harris & Ewing) — June 1937',
          year: 1937,
          type: 'photo',
          citation: 'Library of Congress, Harris & Ewing Collection, hec.23051 (June 1937; compare Cathedral Age p. 99)',
          notes: 'Dean Powell (left) with three choirboys; preserves date and awardee caption conflict between LOC (June 26, naming Burr Piggott) and The Cathedral Age p. 99 (June 27, naming Louis Hood Jr. & noting Piggott absent).'
        },
        {
          file: 'sources/noble-cilley-powell-1937-loc-transept.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1937-loc-transept.jpg',
          title: 'Dean Powell & Bishop Freeman Inspecting Cathedral North Transept (Harris & Ewing) — Sept. 14, 1937',
          year: 1937,
          type: 'photo',
          citation: 'Library of Congress, Prints & Photographs Division, Harris & Ewing Collection, hec.23359 (Sept. 14, 1937)',
          notes: 'Inspecting the newly completed crossing and north transept beneath the rose window before opening for public worship.'
        },
        {
          file: 'sources/noble-cilley-powell-1937-wardens-study.pdf',
          title: '"From the Warden’s Study" — Message to College of Preachers Alumni (Spring 1937 Cathedral Age)',
          year: 1937,
          type: 'vital',
          citation: 'The Cathedral Age Vol. XII No. 1 (Spring 1937), pp. 50–51 (PDF pp. 52–53, Internet Archive)',
          notes: 'Printed signed message ("Noble C. Powell, Warden Elect") below Bishop Rhinelander’s farewell, noting the July 1 changeover and his service since the first conference.'
        },
        {
          file: 'sources/noble-cilley-powell-1939-senate-prayer-p1.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1939-senate-prayer-p1.jpg',
          title: 'Dean Noble Cilley Powell’s U.S. Senate Opening Prayer (Part 1, p. 308) — Oct. 12, 1939',
          year: 1939,
          type: 'vital',
          citation: 'Congressional Record — Senate, Vol. 85, Thursday, Oct. 12, 1939 (legislative day Oct. 4), p. 308 (GovInfo)',
          notes: 'Opening half of Dean Powell’s Senate prayer as Dean of the Cathedral of Saints Peter and Paul, Washington, D.C. (continues on p. 309).'
        },
        {
          file: 'sources/noble-cilley-powell-1939-senate-prayer-p2.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1939-senate-prayer-p2.jpg',
          title: 'Dean Noble Cilley Powell’s U.S. Senate Opening Prayer (Part 2, p. 309) — Oct. 12, 1939',
          year: 1939,
          type: 'vital',
          citation: 'Congressional Record — Senate, Vol. 85, Thursday, Oct. 12, 1939 (legislative day Oct. 4), p. 309 (GovInfo)',
          notes: 'Concluding half of Dean Powell’s Oct. 12, 1939 Senate prayer praying for freedom from prejudice and guidance into peace.'
        },
        {
          file: 'sources/noble-powell-1940-dc-census.jpg',
          thumb: 'sources/thumbs/noble-powell-1940-dc-census.jpg',
          title: 'Dean Noble C. & Mary Powell with Philip (10) — 1940 U.S. Census (Washington, D.C.)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Washington, D.C., ED 1-254, sheet 5A, lines 26–30 (4500 Cathedral Ave. NW)',
          notes: 'Records Noble C. Powell (48, Alabama, Dean at National Cathedral) with informant wife Mary (39) and sons Philip (10) & Thomas (7) at 4500 Cathedral Ave. NW.'
        },
        {
          file: 'sources/noble-cilley-powell-1940-senate-prayer.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1940-senate-prayer.jpg',
          title: 'Dean Noble C. Powell’s U.S. Senate Opening Prayer (p. 12234) — Sept. 18, 1940',
          year: 1940,
          type: 'vital',
          citation: 'Congressional Record — Senate, Vol. 86, Wednesday, Sept. 18, 1940, p. 12234 (GovInfo)',
          notes: 'Complete printed Senate invocation at lower right praying that senators discern righteous duty amid conflicting counsel (Speaker Bankhead memorial above is separate).'
        },
        {
          file: 'sources/noble-cilley-powell-1940-college-preachers.pdf',
          title: '"The College of Preachers" by Very Rev. Noble C. Powell, Warden — Autumn 1940 Cathedral Age',
          year: 1940,
          type: 'vital',
          citation: 'The Cathedral Age Vol. XV No. 3 (Autumn 1940), pp. 31–32 (PDF pp. 33–34, Internet Archive)',
          notes: 'Bylined article by Warden Noble C. Powell detailing post-ordination training, Rev. Theodore O. Wedel, the 1,700+ reader circulating library, and the Associates’ two rules of life.'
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
          file: 'sources/noble-cilley-powell-1941-cathedral-consecration.pdf',
          title: '"Maryland’s New Bishop" — Oct. 17, 1941 Consecration Photo & Report (Cathedral Age XVI:4)',
          year: 1941,
          type: 'newspaper',
          citation: 'The Cathedral Age Vol. XVI No. 4 (Winter 1941 masthead / cataloged Winter 1942), p. 28 (Internet Archive)',
          notes: 'Captioned photograph (Dean Phillips, Bishop Powell, Bishop Freeman, Bishop Helfenstein) and consecration summary drawing on The Baltimore Sun (not a separate independent witness to Sun facts).'
        },
        {
          file: 'sources/noble-cilley-powell-1946-clergy-placement.pdf',
          title: 'General Convention Commission on Clergy Placement (Chaired by Powell, pp. 385–387) — 1946',
          year: 1946,
          type: 'vital',
          citation: 'Episcopal General Convention Journal (1946), Appendix 9, printed pp. 385–387 (PDF pp. 430–432)',
          notes: 'Core middle pages of the joint placement report (chair & signatory attribution appears on pp. 384 and 388 of the 1946 Journal), detailing returning-chaplain placement hurdles and proposing a national bureau.'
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
          file: 'sources/noble-cilley-powell-1951-oconor-crosses.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1951-oconor-crosses.jpg',
          title: 'Bishop Powell’s Message to Sen. Herbert R. O’Conor on Military Grave Crosses — Oct. 4, 1951',
          year: 1951,
          type: 'vital',
          citation: 'Congressional Record — Senate, Vol. 97, Oct. 4, 1951, p. 12575, center column (GovInfo)',
          notes: 'First-person protest by Noble C. Powell, Bishop of Maryland, read into the Congressional Record by Sen. O’Conor opposing removal of crosses from military graves in Hawaii.'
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
          file: 'sources/noble-cilley-powell-1954-livingchurch-deseg-p1.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1954-livingchurch-deseg-p1.jpg',
          title: '"Race Relations — Peace, Justice, Right" (Bishop Powell Appeal, p. 9) — Oct. 31, 1954 Living Church',
          year: 1954,
          type: 'newspaper',
          citation: 'The Living Church, October 31, 1954, p. 9 (lower right; Living Church Back Issues)',
          notes: 'Contemporary press quotation of Bishop Powell’s newspaper appeal during Baltimore school desegregation protests (portrait at center is Dean Leffler, NOT Bishop Powell; continues on p. 10).'
        },
        {
          file: 'sources/noble-cilley-powell-1954-livingchurch-deseg-p2.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1954-livingchurch-deseg-p2.jpg',
          title: '"Race Relations — Peace, Justice, Right" (Bishop Powell Appeal, p. 10) — Oct. 31, 1954 Living Church',
          year: 1954,
          type: 'newspaper',
          citation: 'The Living Church, October 31, 1954, p. 10 (upper left; Living Church Back Issues)',
          notes: 'Concluding lines of Bishop Powell’s appeal urging parents to set a sober, law-abiding example during school desegregation (Washington paragraph below is separate; ellipsis indicates omitted text).'
        },
        {
          file: 'sources/noble-cilley-powell-1963-mills-consecration.pdf',
          title: 'Consecration Instrument of Bishop Cedric Earl Mills (Headed by Bishop Powell) — Apr. 19, 1963',
          year: 1963,
          type: 'vital',
          citation: 'Episcopal General Convention Journal (1964), Appendix 30, Entry DXCIII, pp. 863–864 (PDF pp. 901–902)',
          notes: 'Collective consecration instrument for Cedric Earl Mills, Bishop of the Virgin Islands, at St. James’ Church, Baltimore; Noble Cilley Powell heads the text and signs first (printed seal markers, no autograph).'
        },
        {
          file: 'sources/noble-cilley-powell-1968-md-death-cert.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1968-md-death-cert.jpg',
          title: 'Rev. Noble C. Powell — Nov. 28, 1968 Baltimore City Death Certificate Extract',
          year: 1968,
          type: 'death',
          citation: 'Maryland State Archives, Baltimore City Death Certificates, CE502-493, image n126 (Nov. 28, 1968; privacy-masked extract)',
          notes: 'Confirms death Nov. 28, 1968 at 9:05 p.m. at Church Home & Hospital (age 77, b. Oct. 27, 1891 AL), parents Benjamin Powell & Mary Whitman, cerebrovascular accident/dehydration, and Dec. 2 cremation at Greenmount Crematory.'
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
        { label: 'Baltimore City Death Certificate — Rev. Noble C. Powell (MSA CE502-493, n126, Internet Archive)', url: 'https://archive.org/download/reclaim-the-records-baltimore-city-death-certificates-msa-ce-502-000388-523/Reclaim_The_Records_-_Baltimore_City_Death_Certificates_-_msa_ce502_000493/page/n126.jpg' },
        { label: '1940 U.S. Federal Census — Washington, D.C. ED 1-254, Sheet 5A (NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/dc/district-of-columbia-county/ed/1-254/m-t0627-00561-00635.jpg' },
        { label: 'Diocese of Virginia 126th Annual Council Journal (May 20, 1921, p. 82 — Advance Notice Resolution)', url: 'https://episcopalvirginia.org/wp-content/uploads/2024/04/1921-Diocese-Journal.pdf#page=43' },
        { label: 'Diocese of Virginia 130th Annual Council Journal (May 28, 1925, p. 83 — St. Paul’s UVA Budget Request)', url: 'https://episcopalvirginia.org/wp-content/uploads/2024/04/1925-Diocese-Journal.pdf#page=42' },
        { label: 'Diocese of Virginia 131st Annual Council Journal (May 20, 1926, pp. 66–67 — Increase of Ministry Report)', url: 'https://episcopalvirginia.org/wp-content/uploads/2024/04/1926-Diocese-Journal.pdf#page=34' },
        { label: 'Diocese of Virginia 134th Annual Council Journal (May 15, 1929, pp. 44–45 — Blue Ridge Board Petition)', url: 'https://episcopalvirginia.org/wp-content/uploads/2024/04/1929-Diocese-Journal.pdf#page=23' },
        { label: 'Diocese of Virginia 135th Annual Council Journal (May 21, 1930, pp. 32–35 — Joint Placement Proposal)', url: 'https://episcopalvirginia.org/wp-content/uploads/2024/04/1930-Diocese-Journal.pdf#page=17' },
        { label: 'Library of Congress Harris & Ewing — Bishop Freeman Congratulating Dean Powell (May 6, 1937, hec.22666)', url: 'https://www.loc.gov/item/2016871642/' },
        { label: 'Library of Congress Harris & Ewing — Powell & Freeman Closer Portrait (1937, hec.22929)', url: 'https://www.loc.gov/item/2016871905/' },
        { label: 'Library of Congress Harris & Ewing — Dean Powell Presenting Choir Awards (June 1937, hec.23051)', url: 'https://www.loc.gov/item/2016872026/' },
        { label: 'Library of Congress Harris & Ewing — Inspecting Cathedral North Transept (Sept. 14, 1937, hec.23359)', url: 'https://www.loc.gov/item/2016872333/' },
        { label: 'The Cathedral Age (Spring 1937, pp. 50–51) — "From the Warden’s Study" Alumni Message (Internet Archive)', url: 'https://archive.org/download/sim_cathedral-age_spring-1937_12_1/sim_cathedral-age_spring-1937_12_1.pdf#page=52' },
        { label: 'The Cathedral Age (Spring 1937, pp. 4–17, 33–36) — Dean Installation, Bio Sketch Lead & Canon De Vries Tribute', url: 'https://archive.org/download/sim_cathedral-age_spring-1937_12_1/sim_cathedral-age_spring-1937_12_1.pdf#page=6' },
        { label: 'The Cathedral Age (Midsummer–Autumn 1937, p. 99) — Choir Awards Caption Conflict (June 27 vs. LOC June 26)', url: 'https://archive.org/download/sim_cathedral-age_midsummer-autumn-1937_12_2-3/sim_cathedral-age_midsummer-autumn-1937_12_2-3.pdf#page=101' },
        { label: 'The Cathedral Age (Midsummer 1939, pp. 35–41) — 25th Annual Hale Memorial Sermon, Parts I–II (Internet Archive)', url: 'https://archive.org/download/sim_cathedral-age_midsummer-1939_14_2/sim_cathedral-age_midsummer-1939_14_2.pdf#page=37' },
        { label: 'The Cathedral Age (Autumn 1939, pp. 35–40 & p. 58) — Hale Sermon Part III & St. Albans Editorial', url: 'https://archive.org/download/sim_cathedral-age_autumn-1939_14_3/sim_cathedral-age_autumn-1939_14_3.pdf#page=37' },
        { label: 'The Cathedral Age (Winter 1939–40, p. 32) — Seabury-Western Seminary Acknowledgment of Hale Sermon', url: 'https://archive.org/download/sim_cathedral-age_winter-1939-1940_14_4/sim_cathedral-age_winter-1939-1940_14_4.pdf#page=34' },
        { label: 'Congressional Record Vol. 85 — U.S. Senate Opening Prayer (Oct. 12, 1939, p. 308, GovInfo)', url: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1939-pt1-v85/pdf/GPO-CRECB-1939-pt1-v85-12-1.pdf#page=1' },
        { label: 'Congressional Record Vol. 85 — U.S. Senate Opening Prayer Continuation (Oct. 12, 1939, p. 309, GovInfo)', url: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1939-pt1-v85/pdf/GPO-CRECB-1939-pt1-v85-12-1.pdf#page=2' },
        { label: 'Congressional Record Vol. 86 — U.S. Senate Opening Prayer (Sept. 18, 1940, p. 12234, GovInfo)', url: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1940-pt11-v86/pdf/GPO-CRECB-1940-pt11-v86-8-2.pdf#page=4' },
        { label: 'The Cathedral Age (Autumn 1940, pp. 31–32) — "The College of Preachers" by Warden Noble C. Powell', url: 'https://archive.org/download/sim_cathedral-age_autumn-1940_15_3/sim_cathedral-age_autumn-1940_15_3.pdf#page=33' },
        { label: 'The Cathedral Age (Vol. XVI No. 4, p. 28) — "Maryland’s New Bishop" Oct. 17, 1941 Consecration Report', url: 'https://archive.org/download/sim_cathedral-age_winter-1942_16_4/sim_cathedral-age_winter-1942_16_4.pdf#page=30' },
        { label: 'The Living Church (Dec. 31, 1941, p. 4) — Church Pension Fund Trustee & (Jan. 7, 1942, p. 5) Camp Meade Eucharist', url: 'https://living-church-back-issues.s3.us-east-2.amazonaws.com/tlc/1941/12.31.1941.pdf#page=4' },
        { label: 'Episcopal General Convention Registrar — Oct. 17, 1941 Consecration Certificate CDXXVIII (1943 Journal, p. 503)', url: 'https://www.episcopalarchives.org/files/publications/1943_GC_Journal.pdf#page=554' },
        { label: 'The Witness — "Maryland Bishop Speaks Out" on Transport Segregation Repeal (Feb. 15, 1945, p. 4; DFMS archive)', url: 'https://digitalarchives.episcopalarchives.org/the_witness/pdf/1945_Watermarked/Witness_19450215.pdf#page=4' },
        { label: 'Episcopal General Convention Journal 1946 — Appendix 9, Clergy Placement Report (pp. 385–387)', url: 'https://www.episcopalarchives.org/files/publications/1946_GC_Journal.pdf#page=430' },
        { label: 'The Baltimore Sun — London Lambeth Dispatch (July 19, 1948, p. 9) & Post-Lambeth Interview (Aug. 20, 1948, p. 7)', url: 'https://www.newspapers.com/image/373963951/' },
        { label: 'Episcopal General Convention Journal 1949 — Appendix 22, Joint Seabury House Report (pp. 446–449)', url: 'https://www.episcopalarchives.org/files/publications/1949_GC_Journal.pdf#page=490' },
        { label: 'Congressional Record Vol. 97 — Message to Sen. Herbert R. O’Conor on Military Grave Crosses (Oct. 4, 1951, p. 12575)', url: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1951-pt10/pdf/GPO-CRECB-1951-pt10-2-1.pdf#page=4' },
        { label: 'The Baltimore Sun — "19 Groups O.K. School Board Firmness On Desegregation" (Oct. 3, 1954, pp. 38 & 36)', url: 'https://www.newspapers.com/image/374864866/' },
        { label: 'The Witness — "Washington-Baltimore Clergy Act On Segregation" (Oct. 21, 1954, p. 5; DFMS archive)', url: 'https://digitalarchives.episcopalarchives.org/the_witness/pdf/1954_Watermarked/Witness_19541021.pdf#page=5' },
        { label: 'The Living Church — "Race Relations: Peace, Justice, Right" (Oct. 31, 1954, p. 9)', url: 'https://living-church-back-issues.s3.us-east-2.amazonaws.com/tlc/1954/10.31.1954.pdf#page=9' },
        { label: 'The Living Church — "Race Relations: Peace, Justice, Right" Continuation (Oct. 31, 1954, p. 10)', url: 'https://living-church-back-issues.s3.us-east-2.amazonaws.com/tlc/1954/10.31.1954.pdf#page=10' },
        { label: 'Episcopal General Convention Journal 1964 — Appendix 30, Entry DXCIII: Cedric Earl Mills Consecration (pp. 863–864)', url: 'https://www.episcopalarchives.org/files/publications/1964_GC_Journal.pdf#page=901' },
        { label: 'Episcopal Maryland — From the Archives: Lambeth Conference, 1948 (Mary Klein, Aug. 21, 2018)', url: 'https://episcopalmaryland.org/2018/08/21/from-the-archives-lambeth-conference-1948/' },
        { label: 'The Living Church — VTS Degrees Conferred (June 21, 1930, p. 276) & Earlier D.D.s (June 19, 1920)', url: 'https://living-church-back-issues.s3.us-east-2.amazonaws.com/tlc/1930/6.21.1930.pdf#page=16' },
        { label: 'The Baltimore Sun Obituary (Nov. 30, 1968, p. 36 via Newspapers.com)', url: 'https://www.newspapers.com/image/377351138/' },
        { label: 'Omaha World-Herald (Apr. 20, 1924) & Daily Progress (Apr. 21, 1924) Wedding Notices', url: 'https://www.newspapers.com/image/862754310/' },
        { label: '1917 WWI Draft Card & 1910/1930/1950 Federal Censuses', url: 'https://www.ancestry.com/' },
        { label: 'David Hein, Noble Powell and the Episcopal Establishment in the Twentieth Century (Univ. of Illinois Press, 2001)', url: 'https://www.worldcat.org/' }
      ],
      nextLookups: [
        'Diocese of Maryland Archives: check Bishop Noble C. Powell’s 1945 transport-desegregation correspondence, Oct. 1951 outgoing messages, Oct. 1954 school desegregation statements, and annual diocesan addresses',
        'Washington National Cathedral Archives: check Dean Powell’s 1939–40 files for copies of the two Senate prayers, autumn 1939 Louisiana declination letters, and the June 1937 choir-awards ledger (June 26 vs. June 27 conflict)',
        'Seabury-Western Theological Seminary historical files: locate the 1939 Hale Memorial Sermon program and any retained manuscript of "The Post-Ordination Training of the Clergy"'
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
          title: '1920 Charlottesville Rugby Road Fire, Mar. 1924 Engagement & Easter Monday Wedding',
          text: 'Before marrying Rev. Noble Cilley Powell on Easter Monday, April 21, 1924 (announced Mar. 18, 1924 in Charlottesville’s Daily Progress describing Mary Rustin as "of the University of Virginia" [place description only, not proof of enrollment], with Apr. 20–21 wedding reports in Omaha and Charlottesville), the Dec. 11, 1920 Daily Progress (p. 1) credited Miss Mary Rustin with throwing wet blankets and rugs on an oil-stove fire at Mrs. Frederick Rustin’s Rugby Road home alongside two UVA students. A graduate of Miss Porter’s School in Farmington, Connecticut, she served beside Noble in Charlottesville, Washington, and Baltimore.',
          confidence: 'verified'
        },
        {
          title: 'Washington National Cathedral All Hallows Guild & 1941 Flower Mart (1938–41)',
          text: 'The Cathedral Age documents Mary’s active civic leadership at Washington National Cathedral: serving on the All Hallows Guild Garden Committee (Spring 1938, pp. 54–55), hosting Central Committee meetings at the Deanery (May 16, 1938 & May 1, 1941), assisting at the Flower Mart potted-plants booth (Midsummer 1939, p. 15; provisional 1940 surname-only/"Mrs. Nobel Powell" leads), attending Bishop Freeman’s May 1, 1940 golden wedding dinner, and appearing second from left in the captioned May 7, 1941 Flower Mart photograph of the second-prize Fruits and Vegetables booth (Spring 1941, PDF p. 20).',
          confidence: 'verified'
        },
        {
          title: '1948 Lambeth Interview ("Britons Endure Hardships Gamely"), Letter Excerpts & Community Chest Chair',
          text: 'Contemporary Baltimore press preserves Mary’s own voice upon returning from the 1948 Lambeth Conference: in The Evening Sun (Aug. 18, 1948, p. 38, with captioned portrait), she laughed that crossing aboard the America was "the first time in 24 years I’ve known exactly where to find my husband," praised British resilience under Blitz damage and rationing, and recalled Canterbury and St. Paul’s Cathedral on July 4. Note a travel-date caveat: the July 19 Sun dispatch mentions a shorter stay including Scotland, the Aug. 18 Evening Sun reports she returned ahead of Bishop Powell via New York (he arrived Aug. 19), whereas archivist Mary Klein’s Aug. 21, 2018 Episcopal Maryland feature (quoting unverified Maryland Churchman excerpts of Mary’s thank-you letter to Emmanuel Church — recalling Canterbury snapdragons in ruined stone and the Buckingham Palace garden party) cites an Aug. 13 departure; leave her exact homeward sailing open pending manifests. Weeks later, The Baltimore Sun (Sept. 26, Oct. 17 & Oct. 21, 1948) documents her appointment and presidency as Women’s Division chairman of Baltimore’s Community Chest leading 3,000 volunteers (preserving the printed division goal discrepancy of $147,880 vs. $151,800).',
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
          file: 'sources/grace-rustin-1920-albemarle-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1920-albemarle-census.jpg',
          title: 'Grace H., Jeanette & Mary Rustin (at Cousin Russell Bradford’s) — 1920 Census (Albemarle Co., VA)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Charlottesville Dist., Albemarle Co., VA, ED 2, sheet 3A, lines 7–9',
          notes: 'Lodging with cousin Russell Bradford; enumerates Mary (indexed "Rastin", age 20 — 1 yr high for Mar. 1901 birth, b. Nebraska) beside widowed Grace H. and sister Jeanette.'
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
          file: 'sources/noble-powell-1940-dc-census.jpg',
          thumb: 'sources/thumbs/noble-powell-1940-dc-census.jpg',
          title: 'Dean Noble C. & Mary Powell with Philip (10) — 1940 U.S. Census (Washington, D.C.)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Washington, D.C., ED 1-254, sheet 5A, lines 26–30 (4500 Cathedral Ave. NW)',
          notes: 'Enumerates Mary Powell (39, b. Nebraska, marked informant) at 4500 Cathedral Ave. NW with Dean Noble C. Powell and sons Philip (10) & Thomas (7).'
        },
        {
          file: 'sources/mary-rustin-powell-1941-flower-mart.pdf',
          title: 'Mrs. Noble C. Powell at All Hallows Guild Flower Mart (2nd-Prize Booth Photo) — May 7, 1941',
          year: 1941,
          type: 'photo',
          citation: 'The Cathedral Age Vol. XVI No. 2 (Spring 1941), unnumbered picture plate at p. 18 (PDF p. 20, Internet Archive)',
          notes: 'Center photograph on the Pilgrim Steps of Washington Cathedral explicitly identifies Mrs. Noble C. Powell second from left with the second-prize Fruits and Vegetables booth team.'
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
        { label: '1920 U.S. Federal Census — Albemarle Co., VA ED 2, Sheet 3A (Internet Archive)', url: 'https://archive.org/download/14thcensusofpopu1878unit/page/n35.jpg' },
        { label: 'The Daily Progress (Charlottesville) — Rugby Road Fire (Dec. 11, 1920, p. 1) & Engagement (Mar. 18, 1924, p. 6)', url: 'https://www.newspapers.com/image/1071433279/' },
        { label: 'The Daily Progress (Charlottesville) — Powell–Rustin Engagement Announced (Mar. 18, 1924, p. 6)', url: 'https://www.newspapers.com/image/1070318052/' },
        { label: '1940 U.S. Federal Census — Washington, D.C. ED 1-254, Sheet 5A (NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/dc/district-of-columbia-county/ed/1-254/m-t0627-00561-00635.jpg' },
        { label: 'The Cathedral Age (Spring 1938, pp. 53–55; Midsummer 1939, p. 15) — All Hallows Guild & Committees', url: 'https://archive.org/download/sim_cathedral-age_spring-1938_13_1/sim_cathedral-age_spring-1938_13_1.pdf#page=56' },
        { label: 'The Cathedral Age (Spring 1941, PDF p. 20) — All Hallows Guild Annual Flower Mart Photo (May 7, 1941)', url: 'https://archive.org/download/sim_cathedral-age_spring-1941_16_2/sim_cathedral-age_spring-1941_16_2.pdf#page=20' },
        { label: 'The Evening Sun (Baltimore) — "Britons Endure Hardships Gamely, Mrs. Powell Says" (Aug. 18, 1948, p. 38)', url: 'https://www.newspapers.com/image/369833399/' },
        { label: 'The Baltimore Sun — Community Chest Women’s Division Chair (Sept. 26 p. 32, Oct. 17 p. 30, Oct. 21 p. 36, 1948)', url: 'https://www.newspapers.com/image/373605487/' },
        { label: 'Episcopal Maryland — From the Archives: Lambeth Conference, 1948 (Mary Klein, Aug. 21, 2018)', url: 'https://episcopalmaryland.org/2018/08/21/from-the-archives-lambeth-conference-1948/' },
        { label: 'The Baltimore Sun Obituary (May 29, 1974, p. 15 via Newspapers.com)', url: 'https://www.newspapers.com/image/377008458/' },
        { label: 'Omaha World-Herald (Apr. 20, 1924) & Daily Progress (Apr. 21, 1924) Wedding Reports', url: 'https://www.newspapers.com/image/862754310/' },
        { label: '1910 Omaha, 1930 Charlottesville & 1950 Baltimore Censuses', url: 'https://www.ancestry.com/' },
        { label: 'David Hein, Noble Powell and the Episcopal Establishment (2001)', url: 'https://www.worldcat.org/' }
      ],
      nextLookups: [
        'Diocese of Maryland Archives: locate the Sept.–Dec. 1948 issues of The Maryland Churchman and Emmanuel Church women’s records for Mary Rustin Powell’s original Lambeth letter',
        'Check July–Aug. 1948 New York inbound passenger manifests to establish Mary’s exact return sailing separately from Bishop Powell’s Aug. 19 arrival aboard the America, and Baltimore Community Chest 1948 women’s division files for the $147,880 vs. $151,800 target variance'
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
          title: 'Born in New Canaan, CT & Educated in Paris, Vassar, UPenn (1924 School of Education Freshmen) & UVA',
          text: 'Her Feb. 10, 1985 Daily Progress obituary specifies New Canaan, Connecticut (corroborating 1900 & 1910 Omaha censuses listing Connecticut) and traces her education in Paris, Miss Wheeler’s School (Providence, RI), Vassar College, University of Pennsylvania, and an M.S. from the University of Virginia. The 1924 UPenn Women’s Yearbook (pp. 133, 143, 145) explicitly lists "Rustin, Jennette How" under The School of Education — Freshmen, home residence "University, Va.", Philadelphia address "2105 Chestnut St." (note: yearbook entry confirms freshman enrollment only — it does not prove graduation, degree, or the later reported Virginia thesis).',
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
          file: 'sources/grace-rustin-1920-albemarle-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1920-albemarle-census.jpg',
          title: 'Grace H., Jeanette & Mary Rustin (at Cousin Russell Bradford’s) — 1920 Census (Albemarle Co., VA)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Charlottesville Dist., Albemarle Co., VA, ED 2, sheet 3A, lines 7–9',
          notes: 'Lodging with cousin Russell Bradford; records Jeanette (22, single; birthplace erroneously given as Nebraska here vs. Connecticut in 1900, 1910, 1930 & 1940).'
        },
        {
          file: 'sources/jennette-how-rustin-1924-penn-freshmen.jpg',
          thumb: 'sources/thumbs/jennette-how-rustin-1924-penn-freshmen.jpg',
          title: 'Jennette How Rustin (School of Education Freshmen, 2105 Chestnut St.) — 1924 UPenn Women’s Yearbook',
          year: 1924,
          type: 'vital',
          citation: 'University of Pennsylvania Women’s Yearbook (1924), pp. 133, 143, 145 / PDF pp. 126, 136, 138 (UPenn Archives)',
          notes: 'Lists "Rustin, Jennette How" under The School of Education Freshmen, Residence "University, Va.", City Address "2105 Chestnut St." (confirms 1924 enrollment only — does NOT establish graduation, degree, or UVA thesis).'
        },
        {
          file: 'sources/grace-rustin-1930-albemarle-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1930-albemarle-census.jpg',
          title: 'Grace H. & Jennette Rustin (Meadowbrook Hills) — 1930 Census (Albemarle Co., VA)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Charlottesville Dist., Albemarle Co., VA, ED 2-1, sheet 11B, lines 89–92',
          notes: 'Enumerates Janette [Jennette] (30, single, b. Connecticut) with mother Grace H. Rustin and 83-year-old widowed aunt Janet Hale at Meadowbrook Hills.'
        },
        {
          file: 'sources/grace-rustin-1940-charlottesville-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1940-charlottesville-census.jpg',
          title: 'Grace H. & Jennette Rustin — 1940 U.S. Census (Charlottesville, VA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Charlottesville, Virginia, ED 104-8, sheet 61A, lines 26–28 (NARA)',
          notes: 'Enumerates Jennette (40, single, C-4 education, b. Connecticut, office secretary) as census respondent living with widowed mother Grace H. Rustin.'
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
        { label: '1920 U.S. Federal Census — Albemarle Co., VA ED 2, Sheet 3A (Internet Archive)', url: 'https://archive.org/download/14thcensusofpopu1878unit/page/n35.jpg' },
        { label: 'University of Pennsylvania — 1924 Women’s Yearbook (School of Education Freshmen, pp. 133, 143, 145, UPenn Archives)', url: 'https://archives.upenn.edu/wp-content/uploads/2018/02/womens-yearbook-1924.pdf#page=138' },
        { label: '1930 U.S. Federal Census — Albemarle Co., VA ED 2-1, Sheet 11B (Internet Archive)', url: 'https://archive.org/download/15thcensus2434unit/page/n24.jpg' },
        { label: '1940 U.S. Federal Census — Charlottesville, VA ED 104-8, Sheet 61A (NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/va/charlottesville-city-county/ed/104-8/m-t0627-04305-00667.jpg' },
        { label: 'Garden Club of Virginia — Daffodil Day 2026 Horticulture Schedule (Jennette H. Rustin Trophy, p. 23)', url: 'https://gcvirginia.org/wp-content/uploads/2026/01/Daffodil-Day-2026-Horticulture-Schedule.pdf' },
        { label: 'Smithsonian Institution Archives — RU 7335 S. Stillman Berry Papers Finding Aid (p. 39: unconfirmed 1942 "Jeannette H. Rustin" lead)', url: 'https://sirismm.si.edu/EADpdfs/SIA.FARU7335.pdf#page=41' },
        { label: 'The Daily Progress Obituary (Feb. 10, 1985, p. 26 via Newspapers.com)', url: 'https://www.newspapers.com/image/965535776/' },
        { label: '1900 & 1910 U.S. Federal Censuses (Omaha, NE)', url: 'https://www.ancestry.com/' }
      ],
      chartNotes: 'Feb. 7, 1985 death in Lutherville, MD and 1899 New Canaan, CT birth are verified by The Daily Progress; check New Canaan birth registers for exact August 9 day. The 1924 UPenn Women’s Yearbook (pp. 133, 143, 145) confirms School of Education Freshman enrollment (University, Va. / 2105 Chestnut St.) without proving graduation, degree, or the later reported UVA thesis (searchable 1925–27 Penn yearbooks & 1924–29 commencement snippets showed no continuation). Unconfirmed correspondence lead: Smithsonian Institution Archives RU 7335 (S. Stillman Berry Papers, Series 3 Horticultural Correspondence, Box 8 of 15, folder "Rud-Rus, general", p. 39) lists "Jeannette H. Rustin, 1942" (matching her 1937/1938 daffodil spelling, but town, direction, and identity remain unconfirmed until the physical letter is inspected).',
      nextLookups: [
        'UPenn Archives / Registrar: seek School of Education registration or withdrawal records after 1924, and UVA graduate registers for M.S. degree/thesis verification.',
        'Smithsonian Institution Archives, RU 7335 (S. Stillman Berry Papers), Series 3, Box 8 of 15, folder "Rud-Rus, general": inspect the 1942 "Jeannette H. Rustin" item for Charlottesville address, salutation, direction of correspondence, and signature.'
      ]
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
          file: 'sources/owen-morris-1950-richmond-census.jpg',
          thumb: 'sources/thumbs/owen-morris-1950-richmond-census.jpg',
          title: 'Owen & Priscilla Morris — 1950 U.S. Census (2118 Stuart Ave., Richmond, VA)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Richmond, Virginia, ED 119-253, sheet 8, lines 15–19 (NARA)',
          notes: 'Lists Owen Morris Sr. (45, b. Tennessee) as District Manager for Fiber glass Corp. at 2118 Stuart Ave., Richmond with wife Priscilla S. and children Margaret G., Owen Jr., and Georgia-born Katharine S.'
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
      chartNotes: 'The 1950 Richmond census (district manager, Fiber glass Corp.), 1941–47 Atlanta telephone directories (Norris & Whitehead Bldgs. alongside Owens-Corning Fiberglas Corp.), and May 23, 1941 internal company report corroborate his Owens-Corning career; Vanderbilt graduation awaits university rolls. The Nov. 9, 1926 Nashville Banner obituary of uncle K. J. Morris (605 Demonbreun St.) explicitly distinguishes brother T. O. Morris Jr. from intended pallbearers T. O. Morris III, Glenn S. Morris, and Owen Morris (grouping five nephews and two cousins without stating each man’s parents — keep T. O. III and Owen distinct in searches). Indirect Atlanta subscriber lead (July 1946 p. 272, June 1947 p. 303, Jan. 1948 pp. 300/317/320): E. S. Parks replaces Owen at 3754 Peachtree Rd. NE (CHerokee-8121) by July 1946, while Owens-Corning retains the Whitehead Bldg. office and CYpress-6491 in Jan. 1948 after Owen’s individual line drops out (indirect directory lead only — names neither spouse and cannot alone establish an exact move, transfer, or sale date).',
      sources: [
        { label: 'Nashville Banner — K. J. Morris Obituary (Nov. 9, 1926, p. 1 — Distinguishing T. O. Jr., T. O. III & Owen via Newspapers.com)', url: 'https://www.newspapers.com/image/604821769/' },
        { label: '1950 U.S. Federal Census — Richmond, VA ED 119-253, Sheet 8 (NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Virginia/43290879-Virginia-028019/43290879-Virginia-028019-0009.jpg' },
        { label: 'Atlanta Telephone Directories (1941–47, Owen Morris & Owens-Corning Fiberglas Corp., Library of Congress)', url: 'https://tile.loc.gov/image-services/iiif/public:gdcmassbookdig:usteledirec06215:usteledirec06215_0366/full/4600,/0/default.jpg' },
        { label: 'Southern Bell Atlanta Telephone Directories (July 1946 p. 272, June 1947 p. 303 & Jan. 1948 pp. 300/317/320 — Peachtree/Whitehead Lead, LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06212/?sp=150' },
        { label: 'Owens-Corning Fiberglas Corp. Internal Report (May 23, 1941, Toxic Docs OC068)', url: 'https://www.toxicdocs.org/d/g2kyXLbv2yMgKqbgpB6dNV2gJ' },
        { label: 'Richmond Times-Dispatch Obituary (Jan. 28, 1960, p. 8 via Newspapers.com)', url: 'https://www.newspapers.com/image/828749469/' },
        { label: 'Richmond Times-Dispatch Wedding Report (June 8, 1930, p. 45 via Newspapers.com)', url: 'https://www.newspapers.com/image/827822510/' },
        { label: '1930 & 1940 Richmond Censuses, 1930 VA Marriage, 1942 WWII Draft & 1960 VA Death Cert', url: 'https://www.ancestry.com/' },
        { label: 'Owen Morris Jr. Obituary (Richmond Times-Dispatch, Nov. 27, 2011 via Newspapers.com)', url: 'https://www.newspapers.com/image/838148668/' },
        { label: 'Hollywood Cemetery, Richmond, VA Interment Records', url: 'https://www.hollywoodcemetery.org/' }
      ],
      nextLookups: [
        'Check Vanderbilt University engineering commencement and Sigma Chi rolls (1922–28) for Owen Morris (b. May 19, 1904).',
        'Check 1945–48 Fulton County deed indexes for 3754 Peachtree Rd. NE, Richmond city directories for 2118 Stuart Ave., and University of Toledo Canaday Center MSS-222 (Owens-Corning PR boxes 15–18) for his Richmond transfer date.'
      ],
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
          file: 'sources/basil-spalding-1930-richmond-census.jpg',
          thumb: 'sources/thumbs/basil-spalding-1930-richmond-census.jpg',
          title: 'Basil D., Margaret & Priscilla M. Spalding (1108 Grove Ave.) — 1930 Census (Richmond, VA)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Richmond, Virginia, ED 116-33, sheet 5B, lines 84–88',
          notes: 'Two months before her June wedding: Priscilla M. Spalding (23, single, attending school) in parents Dr. Basil D. & Margaret Spalding’s home at 1108 Grove Ave.'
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
          file: 'sources/owen-morris-1950-richmond-census.jpg',
          thumb: 'sources/thumbs/owen-morris-1950-richmond-census.jpg',
          title: 'Owen & Priscilla Morris — 1950 U.S. Census (2118 Stuart Ave., Richmond, VA)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Richmond, Virginia, ED 119-253, sheet 8, lines 15–19 (NARA)',
          notes: 'Lists Priscilla S. Morris (43, b. Virginia; misindexed "Davis" from preceding household) at 2118 Stuart Ave. with husband Owen Sr. and children Margaret G., Owen Jr., and Katharine S.'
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
        { label: '1930 U.S. Federal Census — Richmond, VA ED 116-33, Sheet 5B (Internet Archive)', url: 'https://archive.org/download/15thcensus2477unit/page/n209.jpg' },
        { label: '1950 U.S. Federal Census — Richmond, VA ED 119-253, Sheet 8 (NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Virginia/43290879-Virginia-028019/43290879-Virginia-028019-0009.jpg' },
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
      dates: 'Aug. 23, 1863 – Feb. 17, 1934',
      birthYear: 1863,
      deathYear: 1934,
      birthPlace: 'Charles County, Maryland',
      deathPlace: 'Richmond, Virginia',
      branch: 'morris',
      generation: 4,
      status: 'verified',
      tagline: 'University of Maryland M.D. (1891); Richmond & Harford County specialist physician',
      summary:
        'Born August 23, 1863 in Charles County, Maryland (per 1934 Virginia death certificate; AMA medical directories list birth year 1864), son of Basil D. Spalding and Sarah Ann P. Moore of Charles County. Graduated from the University of Maryland School of Medicine in 1891 (licensed in Virginia 1892), opened early Richmond practice by 1892 (Franklin cor. 5th; later 208 E. Franklin, 113 E. Grace, 317 W. Franklin, and 1108 Grove Ave.) specializing in diseases of the eye, ear, nose, and throat, and resided in Aberdeen/Churchville, Harford County, Maryland by Oct. 1917 through 1923 before returning to Richmond. Died at 11:30 p.m. on February 17, 1934 at 1108 Grove Avenue, Richmond (age 70 yrs 5 mos 24 days, myocardial degeneration; March 1934 Virginia Medical Monthly obituary prints Feb. 18); buried February 19 at Hollywood Cemetery.',
      tidbits: [
        {
          title: 'Feb. 17, 1934 Virginia Death Certificate & Mar. 1934 Virginia Medical Monthly Obituary',
          text: 'Virginia Certificate of Death #3103 (informant son Dr. H. C. Spalding, Memorial Hospital) identifies parents Basil D. Spalding and Sarah Ann P. Moore (Charles County, MD), wife Margaret Cannon, residence 1108 Grove Ave., myocardial degeneration with bundle branch block, Hollywood Cemetery burial, birth Aug. 23, 1863 (vs. 1864 in 1906–23 AMA directories), and death at 11:30 p.m. on Feb. 17, 1934. The March 1934 Virginia Medical Monthly obituary (Vol. 60, p. 762) explicitly ties his full name Dr. Basil Dennis Spalding to the University of Maryland class of 1891 and eye, ear, nose, and throat specialty, noting health retirement roughly fifteen years earlier and split residence in Maryland and Richmond while printing Feb. 18 (preserve both dates; favor certificate for exact timing).',
          confidence: 'verified'
        },
        {
          title: 'University of Maryland M.D. (1891), 1892 Richmond Directory & 1914–23 Virginia–Maryland Arc',
          text: 'The 1892 Physicians’, Dentists’ and Druggists’ Directory (G. Gonsier & Co., p. 212) already places "Spalding, B. D. (R)" in Richmond at Franklin cor. 5th (hours 9–1, 4–5; Tel. 967 — the exact address, hours, and telephone printed three entries above for Medical College of Virginia EENT lecturer Dr. Chas. M. Shields), citing Uni. Md. 1891 and Virginia/Richmond Academy society memberships. Virginia Medical Semi-Monthly / Monthly notices trace his later moves between Richmond and Maryland — Oct. 23, 1914 (p. 364: 317 W. Franklin after a summer in MD), Feb. 23, 1917 (p. 570: of MD visiting friends), Oct. 12, 1917 (p. 333: formerly of Richmond, now of Aberdeen, Md. — six years before the 1923 AMA directory!), Feb. 1918 (p. 528), and Feb. 1919 (p. 300) — alongside 1906–23 AMA directories and 1910–30 censuses.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/basil-d-spalding-1892-physicians-directory.pdf',
          title: 'B. D. Spalding, M.D. (Franklin cor. 5th, Richmond) — 1892 Physicians’, Dentists’ & Druggists’ Directory',
          year: 1892,
          type: 'vital',
          citation: 'Physicians’, Dentists’ and Druggists’ Directory of Maryland, D.C. and Virginia (G. Gonsier & Co., 1892), title/key, p. 209 & p. 212 (Internet Archive)',
          notes: 'Three-page archival extract (title/key, Richmond heading p. 209, entry p. 212) listing "Spalding, B. D. (R) Franklin cor. 5th. 9 to 1, 4 to 5. Tel. 967. Uni. Md. 1891. Mem. Va. and Rich. Acad. Socs." (sharing address, hours, and Tel. 967 with EENT lecturer Chas. M. Shields).'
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
          file: 'sources/basil-spalding-1930-richmond-census.jpg',
          thumb: 'sources/thumbs/basil-spalding-1930-richmond-census.jpg',
          title: 'Basil D., Margaret & Priscilla M. Spalding (1108 Grove Ave.) — 1930 Census (Richmond, VA)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Richmond, Virginia, ED 116-33, sheet 5B, lines 84–88',
          notes: 'Records Basil D. Spalding (64, Maryland, specialist physician, $22,500 home at 1108 Grove Ave.) with Margaret (51), Priscilla M. (23), Mary H. (19), and Basil D. Jr. (13).'
        },
        {
          file: 'sources/basil-d-spalding-1934-va-death-cert.jpg',
          thumb: 'sources/thumbs/basil-d-spalding-1934-va-death-cert.jpg',
          title: 'Dr. Basil Dennis Spalding — Feb. 17, 1934 Virginia Certificate of Death (#3103)',
          year: 1934,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death, Richmond #3103 / local 412 (Feb. 17, 1934)',
          notes: 'Names wife Margaret Cannon, parents Basil D. Spalding & Sarah Ann P. Moore (Charles Co., MD), birth Aug. 23, 1863 (conflicts with 1864 in AMA directories), informant son Dr. H. C. Spalding, and Hollywood Cemetery burial.'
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
          file: 'sources/basil-d-spalding-1934-va-medical-monthly-obit.jpg',
          thumb: 'sources/thumbs/basil-d-spalding-1934-va-medical-monthly-obit.jpg',
          title: 'Dr. Basil Dennis Spalding — Mar. 1934 Virginia Medical Monthly Obituary (p. 762)',
          year: 1934,
          type: 'newspaper',
          citation: 'Virginia Medical Monthly, Vol. 60 (March 1934), p. 762 / PDF p. 836 (Obituary Record, Internet Archive)',
          notes: 'Links full name to University of Maryland class of 1891 and eye, ear, nose, and throat specialty, citing ~15-year health retirement and split Maryland/Richmond residence; prints Feb. 18 (preserve alongside Feb. 17 11:30 p.m. on VA death certificate #3103).'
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
      chartNotes: 'Date & spelling notes: (1) Birth year — 1934 VA death certificate #3103 gives Aug. 23, 1863 in Charles Co., MD vs. 1864 in 1906–23 AMA directories; seek Charles Co. baptismal register. (2) Death date — VA death certificate #3103 and Feb. 18 Times-Dispatch give 11:30 p.m. Feb. 17, 1934, whereas March 1934 Virginia Medical Monthly (p. 762) prints Feb. 18; retain both and favor the certificate for timing. (3) Probable licensing & alumni leads (variant "Dennis Spaulding", omitting Basil): May 1892 Virginia Medical Monthly XIX(2) (PDF p. 171) lists "Dr. Dennis Spaulding, Hosp. of U. of Md., Balt., University of Maryland 1891" granted a Virginia license after Apr. 20–21, 1892 exams (seek original board application), and Cordell’s 1907 University of Maryland Vol. II (p. 52) repeats "Spaulding, Dennis, 1891." (4) Initials-only leads in Virginia Medical Semi-Monthly: Mar. 13, 1914 (p. 599, B. D. Spalding offices at 400 E. Franklin) and May 21, 1915 (p. 104, B. D. Spalding returning from Maryland) — verify 400 E. Franklin in city directory; neither the 1917–19 Aberdeen notices nor the 1919 specialty article prove wartime service or society meeting attendance.',
      nextLookups: [
        'Locate April 20–21, 1892 Virginia Medical Examining Board application (under Dennis Spaulding / Basil D. Spalding) and Richmond Academy of Medicine membership applications for a personal signature.',
        'Check Charles County, MD baptismal registers for Aug. 23, 1863 vs. 1864 birth year, and Richmond city directories (1914–15) for 400 E. Franklin vs. 317 W. Franklin St.'
      ],
      sources: [
        { label: 'Physicians’, Dentists’ and Druggists’ Directory (1892, p. 212 — B. D. Spalding, Richmond, Internet Archive)', url: 'https://archive.org/download/physiciansdentis00unse/physiciansdentis00unse.pdf#page=128' },
        { label: 'Virginia Medical Monthly XIX(2) (May 1892, PDF p. 171 — Apr. 20–21 VA License Lead: Dennis Spaulding, Internet Archive)', url: 'https://archive.org/download/virginiamedicalm1918unse/virginiamedicalm1918unse.pdf#page=171' },
        { label: 'Eugene F. Cordell, University of Maryland 1807–1907 Vol. II (1907, p. 52 — Alumni Roll: Dennis Spaulding, Internet Archive)', url: 'https://archive.org/download/universityofmary02cord/universityofmary02cord.pdf#page=562' },
        { label: 'Virginia Medical Semi-Monthly (Oct. 23, 1914, p. 364 — Basil D. Spalding, 317 W. Franklin St., Internet Archive)', url: 'https://archive.org/download/virginiamedicals1919unse/page/n377.jpg' },
        { label: 'Virginia Medical Semi-Monthly (Feb. 23, 1917, p. 570 & Oct. 12, 1917, p. 333 — Aberdeen, MD, Internet Archive)', url: 'https://archive.org/download/virginiamedicals2219unse/page/n342.jpg' },
        { label: 'Virginia Medical Monthly (Feb. 1918, p. 528 & Feb. 1919, p. 300 — Aberdeen, MD Visits, Internet Archive)', url: 'https://archive.org/download/virginiamedicalm4519medi/virginiamedicalm4519medi.pdf#page=310' },
        { label: 'Virginia Medical Monthly Vol. 60 (Mar. 1934, p. 762 — Obituary Record: Dr. Basil Dennis Spalding, Internet Archive)', url: 'https://archive.org/download/virginiamedicalm60unse/virginiamedicalm60unse.pdf#page=836' },
        { label: 'Virginia Certificate of Death — Basil Dennis Spalding (#3103, Feb. 17, 1934 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9278/images/43004_172028008151_0103-00169' },
        { label: '1930 U.S. Federal Census — Richmond, VA ED 116-33, Sheet 5B (Internet Archive)', url: 'https://archive.org/download/15thcensus2477unit/page/n209.jpg' },
        { label: 'American Medical Directories (1906, 1912, 1921 Churchville & 1923 Aberdeen — Md. 1 ’91, Internet Archive)', url: 'https://archive.org/download/americanmedicald1921ameruoft/page/n716.jpg' },
        { label: 'Richmond Times-Dispatch — Dr. Basil Dennis Spalding Death & Funeral Notices (Feb. 18–19, 1934 via Newspapers.com)', url: 'https://www.newspapers.com/image/827795127/' }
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
        },
        {
          title: 'Acknowledged Data Contributor in Blairs of Richmond, Virginia (1933)',
          text: 'The William Byrd Press volume Blairs of Richmond, Virginia (1933, Acknowledgments p. ix / PDF p. 15) thanks "Mrs. Basil Dennis Spalding" among persons who furnished data for the genealogy, and p. 51 entry 362 names "Margaret Antoinette Cannon" as wife of Richmond/Maryland physician Basil Dennis Spalding, M.D. Strict caveat: this is an editorial acknowledgment credit only — content, medium, and date of her contribution are unspecified, with no claim that she authored entry 362 or that the compiled volume independently proves kinship.',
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
          file: 'sources/basil-spalding-1930-richmond-census.jpg',
          thumb: 'sources/thumbs/basil-spalding-1930-richmond-census.jpg',
          title: 'Basil D., Margaret & Priscilla M. Spalding (1108 Grove Ave.) — 1930 Census (Richmond, VA)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Richmond, Virginia, ED 116-33, sheet 5B, lines 84–88',
          notes: 'Enumerates Margaret Spalding (51, Virginia) at 1108 Grove Ave. with husband Dr. Basil D. Spalding and three children.'
        },
        {
          file: 'sources/margaret-cannon-spalding-1933-blairs-ack.jpg',
          thumb: 'sources/thumbs/margaret-cannon-spalding-1933-blairs-ack.jpg',
          title: 'Blairs of Richmond, Virginia (1933) — Acknowledgments Credit & Entry 362',
          year: 1933,
          type: 'vital',
          citation: 'Louisa Coleman Gordon Blair, ed., Blairs of Richmond, Virginia (William Byrd Press, 1933), title, Acknowledgments p. ix & p. 51 entry 362 (Internet Archive)',
          notes: 'Editorial acknowledgment thanking Mrs. Basil Dennis Spalding for furnishing data, plus p. 51 entry 362 naming "Margaret Antoinette Cannon"; acknowledgment credit only (no authorship claim and compiled volume does not independently prove kinship).'
        },
        {
          file: 'sources/basil-d-spalding-1934-va-death-cert.jpg',
          thumb: 'sources/thumbs/basil-d-spalding-1934-va-death-cert.jpg',
          title: 'Dr. Basil Dennis Spalding — Feb. 17, 1934 Virginia Certificate of Death (#3103)',
          year: 1934,
          type: 'death',
          citation: 'Virginia Department of Health Certificate of Death, Richmond #3103 / local 412 (Feb. 17, 1934)',
          notes: 'Names Margaret Cannon as wife of Dr. Basil Dennis Spalding.'
        },
        {
          file: 'sources/margaret-cannon-spalding-1940-richmond-census.jpg',
          thumb: 'sources/thumbs/margaret-cannon-spalding-1940-richmond-census.jpg',
          title: 'Widowed Margaret Spaulding with Osterman & Cannon Relatives — 1940 Census (Richmond, VA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Richmond, Virginia, ED 118-151, sheet 9B, lines 74–79 (329 N. Harrison St.)',
          notes: 'Lists widowed head Margaret C. [indexed G.] Spaulding (age 59 vs. ~61–62 implied by 1878 birth) with daughter Margaret S. & J. Harold Osterman, grandson, brother Thomas B. Cannon, and sister Elizabeth Christian.'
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
      chartNotes: 'Blairs of Richmond, Virginia (1933, p. ix) credits Mrs. Basil Dennis Spalding as an acknowledged contributor of data (content, medium, and date unspecified — do NOT claim authorship of p. 51 entry 362) and supplies "Margaret Antoinette Cannon" as a search variant; her verified death date remains Oct. 9, 1943 (Oct. 10, 1943 Richmond Times-Dispatch).',
      nextLookups: [
        'Search Virginia archival repositories for Louisa Coleman Gordon Blair or Rolfe Eldridge Glover correspondence and contributor forms (winter 1930 – July 1933) behind Blairs of Richmond, Virginia (1933).'
      ],
      sources: [
        { label: 'Blairs of Richmond, Virginia (William Byrd Press, 1933, p. ix Acknowledgments & p. 51 entry 362, Internet Archive)', url: 'https://archive.org/download/blairsofrichmond00blai/blairsofrichmond00blai.pdf#page=15' },
        { label: '1930 U.S. Federal Census — Richmond, VA ED 116-33, Sheet 5B (Internet Archive)', url: 'https://archive.org/download/15thcensus2477unit/page/n209.jpg' },
        { label: 'Virginia Certificate of Death — Basil Dennis Spalding (#3103, Feb. 17, 1934 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9278/images/43004_172028008151_0103-00169' },
        { label: '1940 U.S. Federal Census — Richmond, VA ED 118-151, Sheet 9B (NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/va/richmond-city-county/ed/118-151/m-t0627-04324-00541.jpg' },
        { label: 'Richmond Times-Dispatch Obituary & Death Notice (Oct. 10, 1943, p. 28 via Newspapers.com)', url: 'https://www.newspapers.com/image/828037125/' }
      ]
    },

    {
      id: 'thomas-owen-morris-jr',
      name: 'Thomas Owen Morris Jr.',
      dates: 'Aug. 2, 1871 – Oct. 10, 1930',
      birthYear: 1871,
      deathYear: 1930,
      birthPlace: 'Nashville, Tennessee',
      deathPlace: 'Nashville, Tennessee',
      branch: 'morris',
      generation: 4,
      status: 'verified',
      tagline: 'Prominent Nashville merchandise & fruit broker; son of former Nashville Mayor T. O. Morris',
      summary:
        'Born August 2, 1871 in Nashville (corroborated by his 1930 Tennessee death certificate and 1900 Nashville census), son of former Nashville Mayor Thomas Owen Morris Sr. and Mary Snow Morris. Married Addie Martin Glenn on May 29, 1901 at Dr. Frank Glenn’s home on West Broad Street in Nashville (Nashville Banner, May 30, 1901; widowed Jan. 9, 1910), raising sons Glenn S. and Owen Morris at 605 Demonbreun Street while working as a merchandise/fruit broker (1910–30). Died of angina pectoris at 11:20 p.m. on Friday, October 10, 1930 at 605 Demonbreun Street, age 59 years 2 months 8 days; buried October 13 at Mount Olivet Cemetery.',
      tidbits: [
        {
          title: 'Oct. 10, 1930 Tennessee Death Certificate & May 29, 1901 Nashville Banner Wedding',
          text: 'Tennessee Certificate of Death #22464 (informant son Glenn Morris) verifies exact birth (Aug. 2, 1871), death (Oct. 10, 1930, 11:20 p.m., angina pectoris, 605 Demonbreun St., age 59y 2m 8d), deceased wife Mrs. Addie G. Morris, and parents Thomas O. Morris & Mary Snow; the May 30, 1901 Nashville Banner locks his quiet wedding to Addie Glenn on May 29, 1901 at Dr. Frank Glenn’s West Broad St. residence.',
          confidence: 'verified'
        },
        {
          title: 'Nashville Merchandise & Fruit Broker Across 1910, 1920 & 1930 Censuses + 1901–26 Press',
          text: 'Enumerated at 605 Demonbreun Street across 1910 (merchandise broker), 1920 (produce merchant, 48), and April 1930 (fruit broker, 58, living with 83-year-old widowed mother Mary Morris and son Glenn S.). Contemporary Nashville notices corroborate the May 1901 license list (Nashville American May 30, p. 7 & Banner p. 9: "T. O. Morris, Jr., and Addie M. Glenn" next to Wade–Kain; reported list only, no register number), the couple’s June 3 return from Cincinnati to the Demonbreun Street home (American June 4, p. 8, printed "Demonbruen"), Addie’s Jan. 10, 1910 Banner obituary (home at Linden & 16th Aves.), and brother K. J. Morris’s Nov. 9, 1926 Banner obituary (605 Demonbreun St.) explicitly separating brother T. O. Morris Jr. from intended pallbearers T. O. Morris III, Glenn S. Morris, and Owen Morris.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/morris-glenn-1901-banner-wedding.jpg',
          thumb: 'sources/thumbs/morris-glenn-1901-banner-wedding.jpg',
          title: 'Morris–Glenn Wedding Report (May 29, 1901) — May 30, 1901 Nashville Banner',
          year: 1901,
          type: 'newspaper',
          citation: 'Nashville Banner, Thursday, May 30, 1901, p. 5 (Society, Newspapers.com)',
          notes: 'Reports quiet May 29, 1901 wedding of Thomas O. Morris Jr. and Addie Glenn at Dr. Frank Glenn’s West Broad St. residence, officiated by Dr. W. M. Anderson.'
        },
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
          file: 'sources/mary-ann-morris-1930-nashville-census.jpg',
          thumb: 'sources/thumbs/mary-ann-morris-1930-nashville-census.jpg',
          title: 'Mary & Thomas Morris (605 Demonbreun St.) — April 3, 1930 Census (Nashville, TN)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Nashville, Davidson County, Tennessee, ED 19-22, sheet 2A, lines 47–50',
          notes: 'Six months before his death: widowed Thomas Morris (58, Fruit Broker) living with 83-year-old mother Mary Morris and Glenn S. at 605 Demonbreun St.'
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
          file: 'sources/thomas-owen-morris-jr-1930-tn-death-cert.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-jr-1930-tn-death-cert.jpg',
          title: 'Thomas Owen Morris Jr. — Oct. 10, 1930 Tennessee Certificate of Death (#22464)',
          year: 1930,
          type: 'death',
          citation: 'Tennessee State Department of Health Certificate of Death, Davidson Co. #22464 / local 2284 (Oct. 10, 1930)',
          notes: 'Confirms birth Aug. 2, 1871 (age 59y 2m 8d), widower of Addie G. Morris, merchandise broker, parents Thomas O. Morris & Mary Snow, angina pectoris at 605 Demonbreun, informant Glenn Morris, Mt. Olivet burial.'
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
      chartNotes: 'The Nov. 9, 1926 Nashville Banner obituary of youngest brother K. J. Morris explicitly distinguishes T. O. Morris Jr. from younger-generation pallbearers T. O. Morris III, Glenn S. Morris, and Owen Morris (without stating whether Jr. resided at 605 Demonbreun in 1926); seek Davidson County’s original late-May 1901 marriage license return adjacent to Wade–Kain.',
      sources: [
        { label: 'Tennessee Certificate of Death — Thomas Owen Morris Jr. (#22464, Oct. 10, 1930 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2376/images/33113_257937-02486' },
        { label: 'Nashville Banner — Morris–Glenn Wedding (May 30, 1901, p. 5 via Newspapers.com)', url: 'https://www.newspapers.com/image/603723896/' },
        { label: 'The Nashville American — Marriage Licenses & Cincinnati Return (May 30 p. 7 & June 4, 1901 p. 8 via Newspapers.com)', url: 'https://www.newspapers.com/image/604241165/' },
        { label: 'The Nashville American — Woman and Society: Return to Demonbreun St. (June 4, 1901, p. 8 via Newspapers.com)', url: 'https://www.newspapers.com/image/604242068/' },
        { label: 'Nashville Banner — Mrs. T. O. Morris Jr. Obituary (Jan. 10, 1910, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/604415023/' },
        { label: 'Nashville Banner — K. J. Morris Obituary (Nov. 9, 1926, p. 1 — T. O. Jr., T. O. III & Owen via Newspapers.com)', url: 'https://www.newspapers.com/image/604821769/' },
        { label: '1930 U.S. Federal Census — Nashville, TN ED 19-22, Sheet 2A (Internet Archive)', url: 'https://archive.org/download/15thcensus2239unit/page/n1040.jpg' },
        { label: '1880 & 1900 Nashville Censuses (Demonbreun St., Internet Archive)', url: 'https://archive.org/download/12thcensusofpopu1564unit/12thcensusofpopu1564unit.pdf#page=198' },
        { label: 'Nashville Banner Front-Page Obituary (Oct. 13, 1930, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/604851837/' }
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
      summary: 'Born Addie Martin Glenn, daughter of the late Mr. and Mrs. John L. Glenn of Nashville (sister of Dr. W. F. Glenn, C. B. Glenn, and Mrs. Joseph Olwill). Married Thomas Owen Morris Jr. (son of ex-Mayor T. O. Morris) on May 29, 1901 at Dr. Frank Glenn’s West Broad Street residence (Nashville Banner, May 30, 1901) and raised two young sons, Glenn and Owen. Died at 8:15 p.m. on Sunday, January 9, 1910 at her Linden Avenue home in Nashville after a two-week illness with pneumonia—just three months before her husband was enumerated as widowed in the April 1910 census.',
      tidbits: [
        {
          title: 'Resolved: Full Legal Name "Addie Martin Glenn," May 29, 1901 Wedding & Jan. 9, 1910 Death',
          text: 'The May 30, 1901 Nashville Banner dates her quiet wedding to Thomas O. Morris Jr. to May 29, 1901 (at Dr. Frank Glenn’s home on West Broad St., officiated by Dr. W. M. Anderson); the Jan. 10, 1910 Tennessean resolves "Addie" vs. "Annie" and confirms her pneumonia death Jan. 9, 1910 on Linden Ave.',
          confidence: 'verified'
        },
        {
          title: 'Nashville Glenn Family Ties, First Presbyterian Membership & Jan. 10, 1910 Banner Witness',
          text: 'Her Jan. 10, 1910 Tennessean obituary names late parents Mr. and Mrs. John L. Glenn, brothers Dr. W. F. Glenn and C. B. Glenn, and sister Mrs. Joseph Olwill; a separate Jan. 10, 1910 Nashville Banner notice (p. 2) adds that she had long been a consistent member of the First Presbyterian Church, places her home at Linden and Sixteenth avenues, identifies Dr. Frank Glenn (host of her 1901 wedding) and Dr. James Glenn of Jackson, TN among her brothers (flagging an inconsistent honorific before Charles Glenn for check), and announces Dr. W. M. Anderson officiating with planned Mt. Olivet burial. The May 30 (p. 7, license list) and June 4, 1901 (p. 8, return from Cincinnati to Demonbreun St.) Nashville American notices corroborate her wedding week.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/morris-glenn-1901-banner-wedding.jpg',
          thumb: 'sources/thumbs/morris-glenn-1901-banner-wedding.jpg',
          title: 'Morris–Glenn Wedding Report (May 29, 1901) — May 30, 1901 Nashville Banner',
          year: 1901,
          type: 'newspaper',
          citation: 'Nashville Banner, Thursday, May 30, 1901, p. 5 (Society, Newspapers.com)',
          notes: 'Reports quiet May 29, 1901 wedding of Addie Glenn and Thomas O. Morris Jr. at Dr. Frank Glenn’s residence on West Broad St., followed by a trip to Cincinnati before living on Demonbreun St.'
        },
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
          file: 'sources/thomas-owen-morris-jr-1930-tn-death-cert.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-jr-1930-tn-death-cert.jpg',
          title: 'Thomas Owen Morris Jr. — Oct. 10, 1930 Tennessee Certificate of Death (#22464)',
          year: 1930,
          type: 'death',
          citation: 'Tennessee State Department of Health Certificate of Death, Davidson Co. #22464 / local 2284 (Oct. 10, 1930)',
          notes: 'Identifies decedent Thomas Owen Morris Jr. as widower of "Mrs Addie G. Morris."'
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
        { label: 'Nashville Banner — Morris–Glenn Wedding (May 30, 1901, p. 5 via Newspapers.com)', url: 'https://www.newspapers.com/image/603723896/' },
        { label: 'The Nashville American — Marriage Licenses: T. O. Morris Jr. & Addie M. Glenn (May 30, 1901, p. 7 via Newspapers.com)', url: 'https://www.newspapers.com/image/604241165/' },
        { label: 'The Nashville American — Woman and Society: Return from Cincinnati (June 4, 1901, p. 8 via Newspapers.com)', url: 'https://www.newspapers.com/image/604242068/' },
        { label: 'Nashville Banner — "Mrs. T. O. Morris, Jr., Dies of Pneumonia" (Jan. 10, 1910, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/604415023/' },
        { label: 'The Nashville Tennessean Obituary & Death Notice (Jan. 10, 1910, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/604192669/' },
        { label: 'Tennessee Certificate of Death — Thomas Owen Morris Jr. (#22464, Oct. 10, 1930 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2376/images/33113_257937-02486' }
      ],
      nextLookups: [
        'Locate Davidson County’s original late-May 1901 marriage license application and return (adjacent to Wade–Kain, listed alongside Morris–Glenn in the May 30 American p. 7 and Banner p. 9), and check Nashville First Presbyterian Church session rolls and women’s society minutes.'
      ],
      chartNotes: 'Previously flagged as a given-name conflict ("Annie" in 1930 vs. "Addie" in 1960); resolved by her Jan. 10, 1910 Tennessean and Banner obituaries naming Mrs. Addie Martin Glenn Morris (Linden & 16th Aves., First Presbyterian Church, daughter of Mr. & Mrs. John L. Glenn and sister of wedding host Dr. Frank Glenn).',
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
          file: 'sources/powell-whitman-1891-alabama-baptist-wedding.jpg',
          thumb: 'sources/thumbs/powell-whitman-1891-alabama-baptist-wedding.jpg',
          title: 'B. S. Powell & Mamie I. Whitman Wedding — Jan. 8, 1891 The Alabama Baptist',
          year: 1891,
          type: 'newspaper',
          citation: 'The Alabama Baptist (Montgomery, AL), Vol. 18 No. 2, January 8, 1891, p. 2, col. 6 (Samford Univ.)',
          notes: 'Reports Dec. 18, 1890 wedding in the Lowndesboro Baptist church by Rev. G. S. Anderson (vs. "G. L. Anderson" in marriage book) and supplies Mamie’s middle initial "I."'
        },
        {
          file: 'sources/benjamin-shelley-powell-1920-al-census.jpg',
          thumb: 'sources/thumbs/benjamin-shelley-powell-1920-al-census.jpg',
          title: 'Shelly B. & Mamie Powell Household — 1920 U.S. Census (Lowndesboro, AL)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama, ED 117, sheet 7B, lines 82–86',
          notes: 'Enumerates Shelly B. Powell (62, general farm manager) with wife Mamie (62), daughters Louise (23) & Josephine (21), and boarder Cavis Cilly (66).'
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
        {
          file: 'sources/noble-cilley-powell-1968-md-death-cert.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1968-md-death-cert.jpg',
          title: 'Rev. Noble C. Powell — Nov. 28, 1968 Baltimore City Death Certificate Extract',
          year: 1968,
          type: 'death',
          citation: 'Maryland State Archives, Baltimore City Death Certificates, CE502-493, image n126 (Nov. 28, 1968; privacy-masked extract)',
          notes: 'Names Benjamin Powell and Mary Whitman as parents of Bishop Noble C. Powell.'
        }
      ],
      chartNotes: 'Parentage to Seymour H. Powell and Josephine Judson Rice is triangulated across the 1860, 1870, 1880 (pp. 6–7), 1890, 1910, and 1920 Lowndesboro records and corroborated by his 1928 Montgomery Advertiser obituary (naming siblings Gaston, Frank C., and Kate Powell). Published July 1976 Oakview Cemetery survey (Lowndes Co. Historical Society IX:3, p. 10) transcribes "Benjamin Shell Powell, B. 1 November, 1859, D. _ October, 1928" with the death day left blank — transcription only (does not supply the death day or settle Shelley vs. Shelly). Sampling 1900 Alabama Soundex roll T1030 r.125 (P400) excluded a Dale Co. March 1879 namesake and located no B. S./Mary household (do not infer absence — check Cilley or P4xx index variants). Inspect the original Oct. 3, 1928 Alabama death certificate (#25130) at an FSC/affiliate for cause of death and informant.',
      nextLookups: [
        '[FSC/Affiliate Lookup] View scanned Oct. 3, 1928 Alabama Certificate of Death (FHL Film 1908458, DGS 004025729, Image 2780, Cert #25130, ARK https://www.familysearch.org/ark:/61903/1:1:JDNM-9R9) for medical cause of death and informant.'
      ],
      sources: [
        { label: 'The Alabama Baptist — Powell–Whitman Wedding (Jan. 8, 1891, p. 2 via Samford University)', url: 'https://library.samford.edu/digitallibrary/tab/1891/1891010801rc.pdf#page=2' },
        { label: '1920 U.S. Federal Census — Lowndesboro, AL ED 117, Sheet 7B (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/6061/images/4294325-00995' },
        { label: 'Baltimore City Death Certificate — Rev. Noble C. Powell (MSA CE502-493, n126, Internet Archive)', url: 'https://archive.org/download/reclaim-the-records-baltimore-city-death-certificates-msa-ce-502-000388-523/Reclaim_The_Records_-_Baltimore_City_Death_Certificates_-_msa_ce502_000493/page/n126.jpg' },
        { label: 'The Montgomery Advertiser Obituary (Oct. 4, 1928, p. 6 via Newspapers.com)', url: 'https://www.newspapers.com/image/413598459/' },
        { label: 'Lowndes County Historical Society IX:3 — Oakview Cemetery Survey (July 1976, p. 10, ADAH)', url: 'https://digital.archives.alabama.gov/digital/collection/hgpub/id/38904' },
        { label: 'Alabama Deaths Index (Oct. 3, 1928, Cert #25130, FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/1:1:JDNM-9R9' }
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
          file: 'sources/james-kast-whitman-sr-1870-lowndes-census.jpg',
          thumb: 'sources/thumbs/james-kast-whitman-sr-1870-lowndes-census.jpg',
          title: 'James K. & Mary B. Whitman with Mary (11) — June 10, 1870 Census (Beat 2, Lowndesboro, AL)',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Beat No. 2, Lowndesboro, Lowndes County, AL, M593 r.25, p. 34, dwelling 267, family 288, lines 33–40 (cont. p. 35; Internet Archive)',
          notes: 'Lists Mary (11, AL, attending school — 1 yr under Dec. 1857 birth) in James K. (56, VA) & Mary B. (51, SC) Whitman’s household in exact Farnam #14122–14125 order (William 18, Harrison 16, Mary 11, Halifax 9); no relationship column — parentage remains provisional.'
        },
        {
          file: 'sources/mary-whitman-1880-lowndesboro-census.jpg',
          thumb: 'sources/thumbs/mary-whitman-1880-lowndesboro-census.jpg',
          title: 'Mary Whitman (22, Sister-in-Law of Dr. Philip Cilley) — 1880 Census (Lowndesboro, AL)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Village of Lowndesboro, Lowndes County, AL, ED 111, p. 8, lines 33–38',
          notes: 'Lists single Mary Whitman (22, Alabama; father b. Virginia, mother b. South Carolina) as sister-in-law in physician Philip Cilley and wife Sarah’s Lowndesboro home.'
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
          file: 'sources/powell-whitman-1891-alabama-baptist-wedding.jpg',
          thumb: 'sources/thumbs/powell-whitman-1891-alabama-baptist-wedding.jpg',
          title: 'B. S. Powell & Mamie I. Whitman Wedding — Jan. 8, 1891 The Alabama Baptist',
          year: 1891,
          type: 'newspaper',
          citation: 'The Alabama Baptist (Montgomery, AL), Vol. 18 No. 2, January 8, 1891, p. 2, col. 6 (Samford Univ.)',
          notes: 'Names "Miss Mamie I. Whitman" marrying B. S. Powell on Dec. 18, 1890 in the Lowndesboro Baptist church by Rev. G. S. Anderson.'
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
          file: 'sources/benjamin-shelley-powell-1920-al-census.jpg',
          thumb: 'sources/thumbs/benjamin-shelley-powell-1920-al-census.jpg',
          title: 'Shelly B. & Mamie Powell Household — 1920 U.S. Census (Lowndesboro, AL)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama, ED 117, sheet 7B, lines 82–86',
          notes: 'Lists Mamie Powell (62) with husband Shelly B. (62), daughters Louise (23) & Josephine (21), and boarder Cavis Cilly (66); reports father born Georgia (vs. Virginia in 1880 & 1910).'
        },
        {
          file: 'sources/mary-whitman-powell-1930-al-census.jpg',
          thumb: 'sources/thumbs/mary-whitman-powell-1930-al-census.jpg',
          title: 'Widowed Mamie Powell & Daughter Josephine — 1930 Census (Lowndesboro, AL)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama, ED 43-19, sheet 13B, lines 87–89',
          notes: 'Records widowed Mamie Powell (72, first married at 32, home $3,000) with daughter Josephine (31) and Davis Cilly (75, listed as stepsister).'
        },
        {
          file: 'sources/mary-whitman-powell-1940-al-census.jpg',
          thumb: 'sources/thumbs/mary-whitman-powell-1940-al-census.jpg',
          title: 'Mamie W. Powell (Age 82) — 1940 U.S. Census (Lowndesboro, AL)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Lowndesboro, Lowndes County, Alabama, ED 43-20, sheet 2A, lines 8–9 (NARA)',
          notes: 'Lists widowed head Mamie W. Powell (82, informant, owned home $2,500) with widowed niece Louise C. Cilly (70).'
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
        },
        {
          file: 'sources/noble-cilley-powell-1968-md-death-cert.jpg',
          thumb: 'sources/thumbs/noble-cilley-powell-1968-md-death-cert.jpg',
          title: 'Rev. Noble C. Powell — Nov. 28, 1968 Baltimore City Death Certificate Extract',
          year: 1968,
          type: 'death',
          citation: 'Maryland State Archives, Baltimore City Death Certificates, CE502-493, image n126 (Nov. 28, 1968; privacy-masked extract)',
          notes: 'Names Mary Whitman alongside Benjamin Powell as parents of Bishop Noble C. Powell.'
        }
      ],
      sources: [
        { label: '1870 U.S. Federal Census — Lowndesboro, AL Beat 2, Sheet 34 (James K. & Mary B. Whitman with Mary, 11, Internet Archive)', url: 'https://archive.org/download/populationschedu0025unit/populationschedu0025unit.pdf#page=125' },
        { label: '1880 U.S. Federal Census — Lowndesboro, AL ED 111, p. 8 (Mary Whitman in Cilley Home, Internet Archive)', url: 'https://archive.org/download/10thcensus0021unit/page/n4.jpg' },
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman (1889, p. 941 entry 14124: Mary Irvin, Internet Archive)', url: 'https://archive.org/download/historyofdescenda00farn/historyofdescenda00farn.pdf#page=958' },
        { label: 'The Alabama Baptist — Powell–Whitman Wedding (Jan. 8, 1891, p. 2 via Samford University)', url: 'https://library.samford.edu/digitallibrary/tab/1891/1891010801rc.pdf#page=2' },
        { label: '1920 U.S. Federal Census — Lowndesboro, AL ED 117, Sheet 7B (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/6061/images/4294325-00995' },
        { label: '1930 U.S. Federal Census — Lowndesboro, AL ED 43-19, Sheet 13B (Internet Archive)', url: 'https://archive.org/download/15thcensus36usce/page/n552.jpg' },
        { label: '1940 U.S. Federal Census — Lowndesboro, AL ED 43-20, Sheet 2A (NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/al/lowndes-county/ed/43-20/m-t0627-00054-00545.jpg' },
        { label: 'Baltimore City Death Certificate — Rev. Noble C. Powell (MSA CE502-493, n126, Internet Archive)', url: 'https://archive.org/download/reclaim-the-records-baltimore-city-death-certificates-msa-ce-502-000388-523/Reclaim_The_Records_-_Baltimore_City_Death_Certificates_-_msa_ce502_000493/page/n126.jpg' },
        { label: 'The Baltimore Sun — "Bishop N. C. Powell At Mother’s Rites" (Apr. 22, 1942, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/373842602/' },
        { label: 'Lowndes County Historical Society IX:3 — Oakview Cemetery Survey (July 1976, pp. 10 & 12, ADAH)', url: 'https://digital.archives.alabama.gov/digital/collection/hgpub/id/38904' },
        { label: 'ADAH Watts Files — Cecil D. Whitman Letter (Feb. 11, 1864, Probable Collateral Lead, ADAH 45843)', url: 'https://digital.archives.alabama.gov/digital/collection/cwrg/id/45843' }
      ],
      nextLookups: [
        'Obtain original Apr. 19, 1942 Alabama death certificate or James K. Whitman estate distribution to confirm parentage and settle middle-name variant Irvin (Farnam) vs. Irving.',
        'Search 1900 Alabama census schedules under Cilley or P4xx Soundex misreadings for Benjamin and Mary Powell (no household located in P400 Soundex roll 125; do not infer absence).'
      ],
      chartNotes: 'The June 10, 1870 Lowndesboro Beat 2 census (sheet 34, dwelling 267: James K. 56 VA, Mary B. 51 SC, William 18, Harrison 16, Mary 11, Halifax 9 — matching Farnam #14122–14125 order with a 1-year age variance) and the 1880 Lowndesboro household of physician Philip Cilley & wife Sarah (matching Virginia/South Carolina parental birthplaces) strongly bridge 1860 child M. B. Whitman (3) to Mamie I. Whitman (m. 1890) and 1910–40 Mamie W. Powell, though 1870 lacks a relationship column so parentage remains provisional pending original 1942 Alabama death certificate or estate distribution. Middle-name variant: Charles H. Farnam (1889, p. 941 entry 14124, secondary) clearly prints "Mary Irvin, b. Dec. 23, 1857" — preserve Irvin alongside profile’s Irving and the 1891 wedding notice’s "Mamie I." The July 1976 Oakview Cemetery survey (p. 10, transcription only) prints "Mary Whitman Powell, Dec. 23, 1857 – Apr. 19, 1942" near James K. & Mary B. Whitman and Mrs. S. K. Cilley (noting p. 10 prints "Dr. P. M. Cilley" vs. "Dr. Philip Noble Cilley" on p. 12, where Caroline Sarah’s stated age 26 conflicts with 1830–57 arithmetic); cemetery proximity alone does not prove parentage. ADAH 45843 (Feb. 11, 1864 letter of probable brother Cecil D. Whitman to Gov. Watts) does not name Mamie.',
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
          title: 'The 1908 Farnam Street Shooting, All Saints Funeral, Inquest & Davis Acquittal (14 Omaha Daily Bee Issues)',
          text: 'Fatally shot near 4106 Farnam St. (~3:00 a.m. Sept. 2, 1908; died 7:00 a.m. at Clarkson Memorial Hospital; autopsy by Dr. W. R. Lavender recovered an 86-grain .32-caliber bullet with slight vest scorching, contradicting the initial Sept. 3 police report of .38 caliber). Fourteen Library of Congress Omaha Daily Bee issues (Sept. 3 – Dec. 11, 1908) document the contemporary press record (all mediated through reporters, no certified transcript or autograph): Sept. 3 police-mediated reply ("I’ve been shot"; Dr. J. P. Lord did not check his watch); Sept. 5 funeral at All Saints Episcopal Church & Forest Lawn burial (Sept. 6 Sunday Bee quoting Rev. T. J. Mackay’s "clearing house" sermon, poems by Dodge & Riley, 10 pallbearers, and "it is said" Sunday-evening piano singing of "There’s a Green Hill Far Away" and "Tarry With Me, O, My Savior"); Sept. 8–9 inquest Q&A of Grace How Rustin ("A man shot me", 40th & Farnam parting vs. 41st & Farnam shot impression, "$75,000" burden); Sept. 10 disputed $500 Aug. 28 check testimony (no check reproduced); Sept. 25 preliminary hearing ("Polly, oh, Polly" indistinct sounds) and Dec. 5 testimony that Rice used "Polly" on her own office letter while court reporter Frank J. Sutcliffe read Davis’s inquest transcript; Dec. 2–3 trial (Judge Sears admitting "A man shot me", Grace estimating ~$78,000 total / $28,000 accident coverage — not a payout record — and local Bee assigning the 10:15 p.m. sighting to Hannah Dineen and 4:10 a.m. sighting to watchman Benjamin A. Pease); Dec. 4 First National note testimony & Dec. 8 testimony by agent John Dale describing a signed but unreturned Aetna premium extension note to Sept. 12; Dec. 9 closing argument & disputed Margaret Anderson / Mrs. Allen identification; and Dec. 10–11 unanimous acquittal of Charles E. Davis after 13 hours deliberation as Grace departed for Haverhill, MA.',
          confidence: 'verified'
        },
        {
          title: 'Louisville Insurance Litigation & Kentucky Court of Appeals Affirmance (151 Ky. 103, 1912)',
          text: 'Following five insurers’ suicide defenses, widow Grace Rustin won a $31,200 Louisville jury verdict on Nov. 15, 1910; on Dec. 10, 1912 the Kentucky Court of Appeals (151 Ky. 103, Chief Justice Hobson; rehearing denied 152 Ky. 42, Feb. 4, 1913) affirmed her judgment on the accident policies (a separate life-policy dispute reached the Nebraska Supreme Court in 98 Neb. 426, 1915).',
          confidence: 'verified'
        },
        {
          title: 'Phillips Academy Editor, Delegate & Captain (1890–91) + Yale ’95 S. Baseball Captain (1893–95)',
          text: 'Contemporary Phillips Academy Andover issues of The Phillipian trace his school leadership: elected to The Phillipian editorial board at noon June 2, 1890 (Vol. XII No. 61 p. 2, with L. W. Smith, J. O. Moré, and S. W. Tylor; on the ’91 masthead by June 7 through Feb. 11, 1891, with no individual byline), elected delegate to the Yale Andover Club supper on Feb. 11, 1891 (No. 37) and listed responding to the "P. A." toast at the first joint Andover–Exeter banquet in New Haven on Feb. 25 (Feb. 28, No. 42 p. 1; exact remarks unreported), elected spring-term president of P. S. ’91 as "Fred Rustin" on Mar. 25 (No. 49, separate from P. A. ’91), praised editorially on June 17 (No. 69) for his cool, confident pregame address as baseball captain (no quotation), and honored by a unanimous school vote of thanks on June 23, 1891 (No. 70 p. 1; batting line prints 22 G, 36 R, 31 SB, 84 AB, 37 BH, .429 BA — preserve printed .429 alongside 37/84 = .440). At Yale Sheffield (’95 S.), Spalding’s Official Base Ball Guides identify him as plate #4 ("F. Rustin") on the 1894 team (1895 Guide plate & p. 165 key) and shortstop on Yale’s undefeated 4–0 (1.000) 1895 Big Three champions (1896 Guide plate & pp. 110–113, 122–123: .353 in 4 championship games, .245 in 27 games; caption places Rustin between Carter and Speer without assigning faces solely by horizontal order), while Welch & Camp (1899, p. 575) confirm him on the 1893–95 Yale varsity rosters and as 1895 captain.',
          confidence: 'verified'
        },
        {
          title: 'NYU M.D. (1897), Presbyterian Hospital NY, Creighton Surgery Chair & Drs. Lord & Rustin (1904)',
          text: 'Institutional rosters confirm Yale Sheffield Ph.B. (1895), NYU University Medical College M.D. (1897), Presbyterian Hospital surgical house surgeon (1898–1900), and Professor of Surgical & Regional Anatomy and Clinical Surgery at John A. Creighton Medical College, Omaha (1900–04), where he and Dr. J. P. Lord installed St. Joseph’s Hospital’s new X-ray machine in 1900. The Jan. 15, 1904 Western Medical Review (Vol. IX No. 1, adv. p. x) carries the professional card of "Drs. Lord and Rustin" (Dr. John Prentiss Lord & Dr. Frederick Rustin, practice limited to general surgery, Paxton Block, 16th & Farnam Sts., Omaha), and Lord’s Mar. 15, 1904 paper "Extra-Uterine Pregnancy" (pp. 71–73, read Feb. 16 to the Platte County Medical Society) credits Dr. Le Roy Crummer and Dr. Rustin with administering intravenous infusion during his abdominal operation.',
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
          file: 'sources/frederick-rustin-1890-phillipian-editor.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1890-phillipian-editor.jpg',
          title: 'F. Rustin Elected Editor of The Phillipian — June 2, 1890 (Phillips Academy Andover)',
          year: 1890,
          type: 'newspaper',
          citation: 'The Phillipian (Phillips Academy, Andover, MA), Vol. XII No. 61, June 2, 1890, pp. 1–2',
          notes: 'Announces election of L. W. Smith, F. Rustin, J. O. Moré, and S. W. Tylor to the editorial board at noon; no individual article byline assigned.'
        },
        {
          file: 'sources/frederick-rustin-1891-phillipian-yale-banquet.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1891-phillipian-yale-banquet.jpg',
          title: 'Andover–Exeter Banquet at Yale ("P. A., Rustin, ’91" Toast) — Feb. 28, 1891 The Phillipian',
          year: 1891,
          type: 'newspaper',
          citation: 'The Phillipian (Phillips Academy, Andover, MA), Vol. XIII No. 42, February 28, 1891, p. 1',
          notes: 'Reports the first united Andover–Exeter Club banquet at Yale (Feb. 25, New Haven) listing "P. A., Rustin, ’91" on the toast list following his Feb. 11 school-delegate election; precise wording unreported.'
        },
        {
          file: 'sources/frederick-rustin-1891-phillipian-captain-vote.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1891-phillipian-captain-vote.jpg',
          title: 'Unanimous Vote of Thanks to Capt. Rustin & Batting Line — June 23, 1891 The Phillipian',
          year: 1891,
          type: 'newspaper',
          citation: 'The Phillipian (Phillips Academy, Andover, MA), Vol. XIII No. 70, June 23, 1891, p. 1',
          notes: 'Prints Capt. Rustin’s season batting line (22 G, 36 R, 3 SH, 31 SB, 84 AB, 37 BH, 43 TB, .429 BA, .512 TBA — preserving printed .429 vs. 37/84 = .440) and unanimous school vote of thanks.'
        },
        {
          file: 'sources/frederick-rustin-1894-yale-baseball-team.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1894-yale-baseball-team.jpg',
          title: 'Yale Baseball Team of 1894 (Printed Key #4: F. Rustin) — Spalding’s 1895 Base Ball Guide',
          year: 1894,
          type: 'photo',
          citation: 'Henry Chadwick, ed., Base Ball Guide and Official League Book for 1895 (New York, 1895), plate "Yale Team, ’94." (PDF p. 149) & key p. 165 (PDF p. 193, Internet Archive)',
          notes: 'Numbered team photograph accompanied by printed p. 165 key identifying plate #4 as F. Rustin (playing season 1894, not degree year; plate key number, not uniform number).'
        },
        {
          file: 'sources/frederick-rustin-1895-yale-baseball-team.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1895-yale-baseball-team.jpg',
          title: 'Yale Base Ball Team of 1895 (Undefeated Big Three Champions, Shortstop & Captain) — Spalding’s 1896 Guide',
          year: 1895,
          type: 'photo',
          citation: 'Henry Chadwick, ed., Spalding’s Base Ball Guide and Official League Book for 1896 (New York, 1896), plate "Yale Base Ball Team—1895" (PDF p. 338) & pp. 110–113, 122–123 (Internet Archive)',
          notes: 'Captioned team photograph (listing Rustin between Carter and Speer — do not assign face solely by horizontal alignment); pp. 110–113 & 123 document shortstop play on Yale’s 4–0 (1.000) Big Three champions (.353 championship BA) and Welch & Camp p. 575 confirms 1895 captaincy.'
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
          file: 'sources/frederick-rustin-1904-western-medical-practice.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1904-western-medical-practice.jpg',
          title: 'Drs. John Prentiss Lord & Frederick Rustin (General Surgery, Paxton Block) — Jan. 15, 1904 Western Medical Review',
          year: 1904,
          type: 'newspaper',
          citation: 'Western Medical Review (Lincoln, NE), Vol. IX No. 1, January 15, 1904, adv. p. x / PDF pp. 12, 15 (Internet Archive)',
          notes: 'Professional surgical card for Dr. John Prentiss Lord and Dr. Frederick Rustin, practice limited to general surgery, Paxton Block, Sixteenth and Farnam Streets, Omaha, Neb. (repeated near March issue, PDF p. 94).'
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
          file: 'sources/frederick-rustin-1908-09-03-bee-police-talk.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-09-03-bee-police-talk.jpg',
          title: '"Bullet Kills Dr. Rustin / Doctor and Wife Talk" — Sept. 3, 1908 Omaha Daily Bee (p. 1)',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily Bee, Vol. XXXVIII No. 66, Thursday, Sept. 3, 1908, p. 1 (LOC Chronicling America sn99021999)',
          notes: 'Morning edition police-mediated account via Chief of Detectives Savage ("I’ve been shot"; Dr. Lord did not check his watch; ~$75,000 insurance estimate) — distinct from Sept. 2 evening paper and Sept. 9 inquest Q&A.'
        },
        {
          file: 'sources/frederick-rustin-1908-09-06-bee-funeral.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-09-06-bee-funeral.jpg',
          title: '"Dr. Fred Rustin Is at Rest" (All Saints & Forest Lawn) — Sept. 6, 1908 Omaha Sunday Bee (p. 11)',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Sunday Bee, Sept. 6, 1908, p. 11, cols. 1–2 (LOC Chronicling America sn99021999)',
          notes: 'Reports Saturday All Saints Episcopal funeral (Rev. T. J. Mackay), Forest Lawn burial, 10 pallbearers, sister Mrs. J. H. McIntosh & Mrs. How, and "it is said" Sunday-evening piano hymns (Dodge/Riley poems read by rector, not written by couple).'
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
          file: 'sources/grace-rustin-1908-09-09-bee-inquest.jpg',
          thumb: 'sources/thumbs/grace-rustin-1908-09-09-bee-inquest.jpg',
          title: '"Mrs. Rustin Testifies" (Grace How Rustin Inquest Q&A) — Sept. 9, 1908 Omaha Daily Bee (p. 2)',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily Bee, Wednesday, Sept. 9, 1908, p. 2 (continuing to p. 3; LOC Chronicling America sn99021999)',
          notes: 'Inquest Q&A under Grace How Rustin’s name (6:30 p.m. dinner, 40th & Farnam goodbye, 10:30 phone call, "$75,000" burden, continuing on p. 3 to "A man shot me", Dr. Lavender’s .32-caliber autopsy & Dr. Langfeld).'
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
          file: 'sources/grace-rustin-1908-12-11-bee-haverhill.jpg',
          thumb: 'sources/thumbs/grace-rustin-1908-12-11-bee-haverhill.jpg',
          title: 'Davis Acquittal Continuation & "Mrs. Rustin Leaves Omaha" — Dec. 11, 1908 Omaha Daily Bee (p. 2)',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily Bee, Friday, Dec. 11, 1908, p. 2 (LOC Chronicling America sn99021999)',
          notes: 'Morning edition follow-up (distinct from Dec. 10 evening issue) covering English’s response, Mrs. Rice’s release, and Grace leaving Tuesday (Dec. 8) with both daughters for Haverhill, MA.'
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
        },
        {
          file: 'sources/frederick-rustin-1912-ky-appeal.pdf',
          title: 'Aetna Life Insurance Co. v. Rustin (151 Ky. 103, Affirming Judgment) — Dec. 10, 1912',
          year: 1912,
          type: 'probate',
          citation: 'Kentucky Reports, Vol. 151, pp. 103–109 (Court of Appeals of Kentucky, Dec. 10, 1912; Caselaw Access Project)',
          notes: 'Official appellate opinion by Chief Justice Hobson affirming Grace H. Rustin’s Louisville jury verdict against four accident insurers on Dr. Frederick Rustin’s Sept. 2, 1908 shooting.'
        }
      ],
      sources: [
        { label: 'The Phillipian — Editorial Board Election (June 2, 1890, p. 2, Phillips Academy Archives)', url: 'https://pdf.phillipian.net/1890/06021890.pdf#page=2' },
        { label: 'The Phillipian — Yale Delegate Election & Masthead (Feb. 11, 1891, p. 1, Phillips Academy Archives)', url: 'https://pdf.phillipian.net/1891/02111891.pdf#page=1' },
        { label: 'The Phillipian — Andover–Exeter Banquet at Yale (Feb. 28, 1891, p. 1, Phillips Academy Archives)', url: 'https://pdf.phillipian.net/1891/02281891.pdf#page=1' },
        { label: 'The Phillipian — P. S. ’91 Spring President Fred Rustin (Mar. 25, 1891, p. 1, Phillips Academy Archives)', url: 'https://pdf.phillipian.net/1891/03251891.pdf#page=1' },
        { label: 'The Phillipian — Capt. Rustin Pregame Talk & Unanimous Vote (June 17 & June 23, 1891, p. 1, Phillips Academy Archives)', url: 'https://pdf.phillipian.net/1891/06231891.pdf#page=1' },
        { label: 'Spalding’s Official Base Ball Guide for 1895 — Yale Team ’94 Plate & Key p. 165 (Internet Archive)', url: 'https://archive.org/download/spaldingquotsba1895/spaldingquotsba1895.pdf#page=149' },
        { label: 'Spalding’s Official Base Ball Guide for 1896 — Yale Team 1895 Plate & Scores pp. 110–123 (Internet Archive)', url: 'https://archive.org/download/spaldingquotsba1895/spaldingquotsba1895.pdf#page=338' },
        { label: 'Welch & Camp, Yale, Her Campus, Class-Rooms, and Athletics (1899, p. 575 — 1893–95 Rosters & 1895 Capt., Internet Archive)', url: 'https://archive.org/download/yalehercampuscla00welc/yalehercampuscla00welc.pdf#page=765' },
        { label: 'Western Medical Review Vol. IX No. 1 — Drs. Lord & Rustin Practice Card (Jan. 15, 1904, PDF p. 12, Internet Archive)', url: 'https://archive.org/download/westernmedicalre9141unse/westernmedicalre9141unse.pdf#page=12' },
        { label: 'Western Medical Review — Dr. John Prentiss Lord, "Extra-Uterine Pregnancy" (Mar. 15, 1904, pp. 71–73, Internet Archive)', url: 'https://archive.org/download/westernmedicalre9141unse/westernmedicalre9141unse.pdf#page=113' },
        { label: 'Aetna Life Insurance Co. v. Rustin — 151 Ky. 103 (Dec. 10, 1912, Caselaw Access Project PDF)', url: 'https://static.case.law/ky/151/case-pdfs/0103-01.pdf' },
        { label: 'Aetna Life v. Rustin Rehearing (152 Ky. 42, 1913) & Rustin v. Aetna Life (98 Neb. 426, 1915)', url: 'https://static.case.law/neb/98/case-pdfs/0426-01.pdf' },
        { label: 'NYU Medical Alumni Catalogue (Class of 1897) & Creighton Medical College Bulletins (1900–04)', url: 'https://archive.org/download/alumnicat00generalnewyrich/alumnicat00generalnewyrich.pdf#page=542' },
        { label: 'Yale Sheffield Class of 1895 Quindecennial Record (1912, Portrait & Bio, Internet Archive)', url: 'https://archive.org/download/quindecennialrec00yalerich/quindecennialrec00yalerich.pdf#page=148' },
        { label: 'The Omaha Daily Bee — "Doctor and Wife Talk" (Sept. 3, 1908, pp. 1 & 3, LOC Chronicling America)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-03/ed-1/?sp=1' },
        { label: 'The Omaha Daily Bee — Funeral Plans & Arrivals (Sept. 4 & Sept. 5, 1908, p. 1, LOC Chronicling America)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-04/ed-1/?sp=1' },
        { label: 'The Omaha Daily Bee — Family Arrivals & Forest Lawn Plans (Sept. 5, 1908, p. 1, LOC Chronicling America)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-05/ed-1/?sp=1' },
        { label: 'The Omaha Sunday Bee — "Dr. Fred Rustin Is at Rest" (Sept. 6, 1908, p. 11, LOC Chronicling America)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-06/ed-1/?sp=11' },
        { label: 'The Omaha Daily Bee — Grace How Rustin Inquest Q&A & Autopsy (Sept. 9, 1908, pp. 2–3, LOC Chronicling America)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-09/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — "About That Check" ($500 Aug. 28 Check Testimony, Sept. 10, 1908, p. 2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-10/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — Preliminary Hearing ("Polly, oh, Polly", Sept. 25, 1908, p. 2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-25/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — Trial Testimony & Insurance Estimates (Dec. 2 & Dec. 3, 1908, p. 2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-02/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — Dineen/Pease Sightings & Cross-Examination (Dec. 3, 1908, pp. 1–2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-03/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — Rice on First National Bank Note (Dec. 4, 1908, p. 1, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-04/ed-1/?sp=1' },
        { label: 'The Omaha Daily Bee — Rice’s Own "Polly" Office Letter & Sutcliffe Inquest Transcript (Dec. 5, 1908, pp. 1 & 5, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-05/ed-1/?sp=1' },
        { label: 'The Omaha Daily Bee — Agent John Dale on Unreturned Signed Aetna Extension Note (Dec. 8, 1908, p. 3, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-08/ed-1/?sp=3' },
        { label: 'The Omaha Daily Bee — Closing Argument & Contested Identification (Dec. 9, 1908, pp. 1–2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-09/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — Davis Acquittal & "Mrs. Rustin Leaves Omaha" (Dec. 11, 1908, pp. 1–2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-11/ed-1/?sp=2' },
        { label: 'The Omaha Evening Bee Front-Page Report (Sept. 2, 1908 via Newspapers.com)', url: 'https://www.newspapers.com/image/743890110/?match=1&terms=%22Frederick%20Rustin%22' }
      ],
      nextLookups: [
        'Check New Haven coverage (Feb. 26–28, 1891) and Yale Andover Club minutes for the text of Rustin’s Feb. 25, 1891 banquet toast; inspect Andover class annuals/musical programs to determine whether the surname-only "Rustin" selected for the Sept. 27, 1890 Banjo Club was Frederick or a brother.',
        'Search Douglas County coroner proceedings (Sept. 8–9, 1908, incl. Frank J. Sutcliffe’s transcript), State v. Charles E. Davis district court exhibits (Dec. 1908, Judge Sears, incl. John Dale’s unreturned signed Aetna extension note), and Nebraska Supreme Court case 18004 (1915) / Jefferson Circuit Court RG6275 civil files (1910–13).',
        'Search Yale 1894–95 baseball captain/manager papers for signed correspondence, and seek Nebraska State Medical Association discussion transcripts separate from his 1906 paper.'
      ],
      chartNotes: 'All 14 Omaha Daily Bee LOC reports (Sept. 3 – Dec. 11, 1908) are reporter-mediated accounts — no certified court transcript, autograph, or reproduced check/note survives in press coverage. Evidentiary distinctions preserved: Sept. 3 police account ("I’ve been shot", .38 cal.) vs. Sept. 9 inquest Q&A ("A man shot me", Dr. Lavender’s .32-cal. autopsy); Sept. 6 Sunday Bee erroneous middle initial "Frederick T. Rustin" & qualified ("it is said") piano hymns; Sept. 9 "$75,000" vs. Dec. 2 "$78,000 / $28,000 accident" estimates (neither documents actual payout); Sept. 10 disputed $500 check, Dec. 4 First National note, Dec. 5 Rice’s own incoming "Polly" letter, and Dec. 8 John Dale’s signed/unreturned Aetna extension note remain separate items (distinct from the July 1906 joint loan in 98 Neb. 426). Kentucky Court of Appeals 151 Ky. 103 (1912; reh’g 152 Ky. 42) affirmed Grace’s Louisville accident-insurance verdict. Andover/Yale caveats: Sept. 27, 1890 Phillipian Banjo Club surname-only "Rustin" stays a lead (brother also played sports; June 10, 1891 Phillipian places a brother on Yale’s freshman nine); no individual Phillipian editorial or speech text attributed.',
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
          title: 'Louisville Accident-Insurance Litigation & 1912 Kentucky Appellate Affirmance (151 Ky. 103)',
          text: 'In March 1909 Grace filed consolidated Louisville circuit-court suits totaling $33,170 and won a $31,200 jury verdict on Nov. 15, 1910; on Dec. 10, 1912 the Kentucky Court of Appeals (151 Ky. 103; reh’g 152 Ky. 42, 1913) affirmed her judgment against the four accident insurers (separate life-policy appeal decided in 98 Neb. 426, 1915).',
          confidence: 'verified'
        },
        {
          title: 'Sept.–Dec. 1908 Omaha Daily Bee Inquest Q&A, Trial Testimony & Departure for Haverhill',
          text: 'Local Omaha Daily Bee reports (LOC Chronicling America, Sept. 3 – Dec. 11, 1908) supply primary Omaha reporting that clarifies and resolves the later Pacific Northwest wire dispatches (Morning Astorian vs. Morning Oregonian): after the early Sept. 3 police-mediated summary ("I’ve been shot") and Sept. 5 All Saints Episcopal funeral (Sept. 6 Sunday Bee noting her mother Mrs. How arriving from near Boston and "it is said" Sunday-evening piano hymns with Frederick), the Sept. 9 Bee (pp. 2–3) prints Grace How Rustin’s 75-minute inquest Q&A — dining with Fred at 6:30 p.m. Sept. 1, walking with her little daughter to 40th & Farnam ("Fred, kiss me goodbye and come in early"), his 10:30 phone call, waking to a shot she thought came from 41st & Farnam, going downstairs ("This.", pressing her black-gloved hand to her heart), and hearing "A man shot me." In the Sept. 25 preliminary hearing and Dec. 2–3 trial before Judge Sears, she could not interpret indistinct "Polly, oh, Polly" sounds (denying it was her name; Rice later admitted on Dec. 5 using "Polly" on her own office letter), estimated ~$78,000 total / $28,000 accident insurance (compare Sept. 9 "$75,000" — neither documents payout), and the Dec. 3 Bee resolves the Astorian/Oregonian wire conflict by explicitly attributing the 10:15 p.m. 40th & Farnam sighting to servant Hannah Dineen and a separate 4:10 a.m. sighting to watchman Benjamin A. Pease (neither to Grace; Dec. 9 also notes Margaret Anderson disputing Mrs. Allen’s identification claim). On Dec. 11 (p. 2), after Davis’s Dec. 10 acquittal, the Bee reported Grace had left Omaha Tuesday (Dec. 8) with both daughters for her parents’ Haverhill, MA home (though 1910 census records her back in Omaha before Charlottesville by 1920).',
          confidence: 'verified'
        },
        {
          title: 'Estate “Pentucket” in Charlottesville (1920–40 Censuses) & Removal to Haverhill (Jan. 12, 1943)',
          text: 'Federal censuses trace her 1920 arrival in Albemarle County lodging with cousin Russell Bradford, her 1930 home on Meadowbrook Hills with daughter Jennette and 83-year-old widowed aunt Janet Hale, and her 1940 Charlottesville residence. Her Jan. 12, 1943 Virginia death certificate names estate “Pentucket,” parents George C. How & Frances Seeley, and removal to Haverhill, MA.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/george-calvin-how-1880-haverhill-census.jpg',
          thumb: 'sources/thumbs/george-calvin-how-1880-haverhill-census.jpg',
          title: 'George & Frances How(e) with Grace F. (8) — 1880 U.S. Census (Haverhill, MA)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Ward 1, Haverhill, Essex County, MA, ED 182, p. 53, lines 2–5 (82 Main St.)',
          notes: 'Enumerates 8-year-old Grace F. How(e) at 82 Main St. with parents George & Frances and 2-year-old sister Jennette (distinct generation from granddaughter Jennette How Rustin).'
        },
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
          file: 'sources/frederick-rustin-1908-09-03-bee-police-talk.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-09-03-bee-police-talk.jpg',
          title: '"Bullet Kills Dr. Rustin / Doctor and Wife Talk" — Sept. 3, 1908 Omaha Daily Bee (p. 1)',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily Bee, Vol. XXXVIII No. 66, Thursday, Sept. 3, 1908, p. 1 (LOC Chronicling America sn99021999)',
          notes: 'Early police-mediated statement attributed through Chief Savage ("I’ve been shot"; p. 3 walk to 40th & Farnam) — compare Sept. 9 inquest wording.'
        },
        {
          file: 'sources/frederick-rustin-1908-09-06-bee-funeral.jpg',
          thumb: 'sources/thumbs/frederick-rustin-1908-09-06-bee-funeral.jpg',
          title: '"Dr. Fred Rustin Is at Rest" (All Saints & Forest Lawn) — Sept. 6, 1908 Omaha Sunday Bee (p. 11)',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Sunday Bee, Sept. 6, 1908, p. 11, cols. 1–2 (LOC Chronicling America sn99021999)',
          notes: 'Reports Grace (All Saints member) bearing bereavement with fortitude beside aged mother-in-law Mary W. Rustin, arrival of mother Mrs. How from near Boston, and "it is said" Sunday-evening piano hymns.'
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
          file: 'sources/grace-rustin-1908-09-09-bee-inquest.jpg',
          thumb: 'sources/thumbs/grace-rustin-1908-09-09-bee-inquest.jpg',
          title: '"Mrs. Rustin Testifies" (Grace How Rustin Inquest Q&A) — Sept. 9, 1908 Omaha Daily Bee (p. 2)',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily Bee, Wednesday, Sept. 9, 1908, p. 2 (continuing to p. 3; LOC Chronicling America sn99021999)',
          notes: 'Full reporter-mediated inquest Q&A of Grace How Rustin: 6:30 p.m. dinner, 40th & Farnam parting ("Fred, kiss me goodbye and come in early"), 10:30 phone call, and (p. 3) 41st & Farnam shot impression, "This." gesture, and "A man shot me."'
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
          file: 'sources/grace-rustin-1908-astorian-dec2-testifies.jpg',
          thumb: 'sources/thumbs/grace-rustin-1908-astorian-dec2-testifies.jpg',
          title: '"Mrs. Rustin Testifies" (Omaha Trial Day 1 Dispatch) — Dec. 2, 1908 Morning Astorian',
          year: 1908,
          type: 'newspaper',
          citation: 'The Morning Astorian (Astoria, OR), Wednesday, Dec. 2, 1908, p. 1, col. 1 (Univ. of Oregon)',
          notes: 'Omaha Dec. 1 dispatch placing Mrs. Rustin among the first witnesses in State v. Charles E. Davis and noting her alertness under cross-examination (no first name or direct quote).'
        },
        {
          file: 'sources/grace-rustin-1908-astorian-dec3-completes.jpg',
          thumb: 'sources/thumbs/grace-rustin-1908-astorian-dec3-completes.jpg',
          title: '"Mrs. Rustin Completes Her Testimony at Omaha" — Dec. 3, 1908 Morning Astorian',
          year: 1908,
          type: 'newspaper',
          citation: 'The Morning Astorian (Astoria, OR), Thursday, Dec. 3, 1908, p. 1, upper right (Univ. of Oregon)',
          notes: 'Omaha Dec. 2 dispatch attributing the midnight sighting of a man resembling Davis to Mrs. Rustin (corroborated by servant Hannah Dineen) — directly conflicting with same day’s Oregonian.'
        },
        {
          file: 'sources/grace-rustin-1908-oregonian-dec3-testimony.jpg',
          thumb: 'sources/thumbs/grace-rustin-1908-oregonian-dec3-testimony.jpg',
          title: '"Widow Rustin Is Cool" (Insurance Cross-Examination & Dr. Langfeldt) — Dec. 3, 1908 Morning Oregonian',
          year: 1908,
          type: 'newspaper',
          citation: 'The Morning Oregonian (Portland, OR), Thursday, Dec. 3, 1908, p. 2, cols. 2–3 (Univ. of Oregon)',
          notes: 'Reports cross-examination on life policies and Dr. Millard Langfeldt’s recollection (NOT Grace’s verbatim transcript), while attributing the midnight sighting solely to Hannah Dineen (conflicts with Astorian).'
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
          file: 'sources/grace-rustin-1908-12-11-bee-haverhill.jpg',
          thumb: 'sources/thumbs/grace-rustin-1908-12-11-bee-haverhill.jpg',
          title: 'Davis Acquittal Continuation & "Mrs. Rustin Leaves Omaha" — Dec. 11, 1908 Omaha Daily Bee (p. 2)',
          year: 1908,
          type: 'newspaper',
          citation: 'The Omaha Daily Bee, Friday, Dec. 11, 1908, p. 2 (LOC Chronicling America sn99021999)',
          notes: 'Reports Grace leaving Omaha Tuesday (Dec. 8) with her two little girls for her parents’ home (Mr. and Mrs. How) in Haverhill, Mass.; reported intention to remain permanently does not prove later residence (1910 census shows her back in Omaha).'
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
          file: 'sources/frederick-rustin-1912-ky-appeal.pdf',
          title: 'Aetna Life Insurance Co. v. Rustin (151 Ky. 103, Affirming Judgment) — Dec. 10, 1912',
          year: 1912,
          type: 'probate',
          citation: 'Kentucky Reports, Vol. 151, pp. 103–109 (Court of Appeals of Kentucky, Dec. 10, 1912; Caselaw Access Project)',
          notes: 'Kentucky Court of Appeals affirms Grace H. Rustin’s Louisville jury verdict against four accident insurers.'
        },
        {
          file: 'sources/grace-rustin-1920-albemarle-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1920-albemarle-census.jpg',
          title: 'Grace H., Jeanette & Mary Rustin (at Cousin Russell Bradford’s) — 1920 Census (Albemarle Co., VA)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Charlottesville Dist., Albemarle Co., VA, ED 2, sheet 3A, lines 7–9',
          notes: 'Documents widowed Grace H. Rustin (43, MA) with Jeanette & Mary lodging at cousin Russell Bradford’s residence in Charlottesville district.'
        },
        {
          file: 'sources/grace-rustin-1930-albemarle-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1930-albemarle-census.jpg',
          title: 'Grace H. & Jennette Rustin (Meadowbrook Hills) — 1930 Census (Albemarle Co., VA)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Charlottesville Dist., Albemarle Co., VA, ED 2-1, sheet 11B, lines 89–92',
          notes: 'Documents Grace H. Rustin (58, widow, owned $25,000 home on Meadowbrook Hills) with daughter Jennette (30) and 83-year-old widowed aunt Janet Hale.'
        },
        {
          file: 'sources/grace-rustin-1940-charlottesville-census.jpg',
          thumb: 'sources/thumbs/grace-rustin-1940-charlottesville-census.jpg',
          title: 'Grace H. & Jennette Rustin — 1940 U.S. Census (Charlottesville, VA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Charlottesville, Virginia, ED 104-8, sheet 61A, lines 26–28 (NARA)',
          notes: 'Enumerates widowed Grace H. Rustin (68, MA, owned $10,000 home) with daughter Jennette (40, CT, office secretary).'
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
      chartNotes: 'The 1880 Haverhill census (ED 182 p. 53) and Kentucky Court of Appeals opinion (151 Ky. 103, 1912) verify her childhood household and accident-insurance affirmance. Local Omaha Daily Bee coverage (LOC Chronicling America, Sept. 3 – Dec. 11, 1908) resolves the earlier Dec. 3 Pacific Northwest wire conflict: the local Dec. 3 Bee attributes the 10:15 p.m. sighting to servant Hannah Dineen and a 4:10 a.m. sighting to watchman Benjamin A. Pease (neither to Grace), and confirms Dr. Millard Langfeld’s Sept. 9 recollection is distinct from Grace’s own inquest Q&A. Preserve evidentiary distinctions: reporter-mediated press accounts (no certified court transcript); Sept. 3 police version ("I’ve been shot") vs. Sept. 9 inquest ("A man shot me"); Sept. 9 "$75,000" vs. Dec. 2 "$78,000 / $28,000 accident" estimates (not payout proof); Dec. 11 reported intention to settle permanently in Haverhill did not prevent her 1910 Omaha return before Charlottesville by 1920.',
      sources: [
        { label: '1880 U.S. Federal Census — Haverhill, MA ED 182, p. 53 (Internet Archive)', url: 'https://archive.org/download/10thcensus0529unit/page/n479.jpg' },
        { label: 'The Omaha Daily Bee — "Doctor and Wife Talk" (Sept. 3, 1908, pp. 1 & 3, LOC Chronicling America)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-03/ed-1/?sp=1' },
        { label: 'The Omaha Daily Bee — Funeral Plans & Arrivals (Sept. 4 & Sept. 5, 1908, p. 1, LOC Chronicling America)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-04/ed-1/?sp=1' },
        { label: 'The Omaha Daily Bee — Family Arrivals & Forest Lawn Plans (Sept. 5, 1908, p. 1, LOC Chronicling America)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-05/ed-1/?sp=1' },
        { label: 'The Omaha Sunday Bee — "Dr. Fred Rustin Is at Rest" (Sept. 6, 1908, p. 11, LOC Chronicling America)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-06/ed-1/?sp=11' },
        { label: 'The Omaha Daily Bee — Grace How Rustin Inquest Q&A (Sept. 9, 1908, pp. 2–3, LOC Chronicling America)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-09/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — Preliminary Hearing ("Polly, oh, Polly", Sept. 25, 1908, p. 2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-09-25/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — Grace H. Rustin Trial Testimony & Insurance Estimates (Dec. 2, 1908, p. 2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-02/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — Dineen/Pease Sightings & Cross-Examination (Dec. 3, 1908, pp. 1–2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-03/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — Contested Identification Testimony (Dec. 9, 1908, pp. 1–2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-09/ed-1/?sp=2' },
        { label: 'The Omaha Daily Bee — Davis Acquittal & "Mrs. Rustin Leaves Omaha" (Dec. 11, 1908, pp. 1–2, LOC)', url: 'https://www.loc.gov/resource/sn99021999/1908-12-11/ed-1/?sp=2' },
        { label: 'Morning Astorian — "Mrs. Rustin Testifies" (Dec. 2, 1908, p. 1, Historic Oregon Newspapers)', url: 'https://oregonnews.uoregon.edu/lccn/sn85042400/1908-12-02/ed-1/seq-1.pdf' },
        { label: 'Morning Astorian — "Mrs. Rustin Completes Her Testimony at Omaha" (Dec. 3, 1908, p. 1, Historic Oregon Newspapers)', url: 'https://oregonnews.uoregon.edu/lccn/sn85042400/1908-12-03/ed-1/seq-1.pdf' },
        { label: 'Morning Oregonian — "Widow Rustin Is Cool" (Dec. 3, 1908, p. 2, Historic Oregon Newspapers)', url: 'https://oregonnews.uoregon.edu/lccn/sn83025138/1908-12-03/ed-1/seq-2.pdf' },
        { label: 'Aetna Life Insurance Co. v. Rustin — 151 Ky. 103 (Dec. 10, 1912, Caselaw Access Project PDF)', url: 'https://static.case.law/ky/151/case-pdfs/0103-01.pdf' },
        { label: '1920 U.S. Federal Census — Albemarle Co., VA ED 2, Sheet 3A (Internet Archive)', url: 'https://archive.org/download/14thcensusofpopu1878unit/page/n35.jpg' },
        { label: '1930 U.S. Federal Census — Albemarle Co., VA ED 2-1, Sheet 11B (Internet Archive)', url: 'https://archive.org/download/15thcensus2434unit/page/n24.jpg' },
        { label: '1940 U.S. Federal Census — Charlottesville, VA ED 104-8, Sheet 61A (NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/va/charlottesville-city-county/ed/104-8/m-t0627-04305-00667.jpg' },
        { label: 'The Daily Progress Obituary (Jan. 12, 1943, p. 7 via Newspapers.com)', url: 'https://www.newspapers.com/image/1070034469/' }
      ],
      nextLookups: [
        'Douglas County Coroner proceedings (Sept. 8–9, 1908, incl. court reporter Frank J. Sutcliffe’s transcript) and District Court criminal appearance docket for State v. Charles E. Davis (Judge Sears, Dec. 1–10, 1908) to obtain certified stenographic records.'
      ]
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
          title: 'In His Own Print: Buffalo 1901 Essay ("The Exposition Illuminated") & Sept. 7 Rebuttal Letter',
          text: 'Two newly audited contemporary publications preserve Henry Rustin’s own published voice at the 1901 Pan-American Exposition: (1) his signed essay "The Exposition Illuminated" in David Gray’s Art Hand-Book (pp. 23–24, distinct from the editor’s bracketed preface), explaining low-mounted ornamental clusters eliminating shadows, the gradual crescendo to the Electric Tower (visible 20+ miles), his exposition-first reduction to 8-candle-power incandescent lamps to eliminate arc-light glare, and full-current rheostat dimming from zero to full brightness; and (2) his Sept. 7, 1901 letter in Electrical World and Engineer (pp. 385–386, signed "Buffalo, N. Y. / Henry Rustin"), rebuking the Aug. 24 underwriters’ hazard report (p. 298) as "manifestly unfair" and rooted in a dispute between the National and Buffalo Boards of Underwriters (preserved without resolving the merits).',
          confidence: 'verified'
        },
        {
          title: 'Three World’s Fairs (1898, 1901, 1904) — AIEE Rosters, Official Guides & Press Coverage',
          text: 'Contemporary institutional and exposition sources independently lock his career arc: elected an AIEE Associate on Oct. 24, 1900 while Chief of Buffalo’s Mechanical & Electrical Bureau (Vol. XVII pp. 787, 805; Official Catalogue p. 7 separates him from Chief Engineer S. J. Fields and Electrical Exhibits Supt. G. F. Sever); recipient of North Bay electric fountain plans with consulting engineer Luther Stieringer (EWE Feb. 9, 1901 pp. 242–243); honored with a fireworks likeness on Electrical Day (EWE Aug. 31, 1901 p. 341, alongside a two-hour cable outage unrelated to the Aug. 24 claim); listed at the St. Louis World’s Fair in AIEE Vol. XVIII (1902 p. 1026) and as "Chief Electrical and Mechanical Engineer of World’s Fair, St. Louis, Mo." in AIEE Vol. XX (1904 p. 390); credited by St. Louis’s 1904 Authentic Guide (pp. 44, 46 & Varied Industries night frontispiece; publisher claims 200,000+ lamps & 20,000 cascade globes); profiled in the Nov. 9, 1901 Omaha World-Herald; and recorded on AIEE’s 1906 death roll (Vol. XXV p. 939) alongside his Feb. 28, 1906 portrait obituary.',
          confidence: 'verified'
        },
        {
          title: 'Andover ’83, Yale Sheffield ’86, Portland Streetcars & 1894 Marriage to Lola Goodwin',
          text: 'His Feb. 28, 1906 obituary confirms exact birth date (Sept. 4, 1865), Phillips Andover (1883), Yale Sheffield Scientific School (1886), five years wiring Portland, Oregon’s electric streetcar network, and his 1894 Vancouver marriage to Miss Lola Goodwin (daughter of Capt. W. P. Goodwin [printed Goodman], 14th Infantry), leaving wife, two children, mother Mrs. C. B. Rustin, brother Dr. Frederick Rustin, and sister Mrs. J. H. McIntosh of New York.',
          confidence: 'verified'
        },
        {
          title: 'In His Own Words: 1903 Omaha Exposition "Machinery and Electricity" Report (UNL)',
          text: 'The University of Nebraska–Lincoln electronic transcription of John A. Wakefield’s May 1903 History of the Trans-Mississippi & International Exposition preserves Henry Rustin’s complete 37-paragraph departmental report as Superintendent of Machinery and Electricity. Writing with dry wit, he recounts scavenging steam piping and "doctoring" assorted copper wire from Nashville’s closed exposition; executing the bold shift from arc lights to ~15,000 architectural incandescent bulbs (kept secret until opening night, when "the cheer which the first night crowd gave... meant more to me than any other occasion in my life"); abolishing wasteful belt countershafts in favor of individual electric motors; keeping two Government Building stations running 4,500 consecutive hours against "Nebraska zephyrs"; and tallying $119,273.81 total cost less $28,550.96 revenue = $90,722.85 net cost. (Electronic transcription; no scan of the original typescript or signature located.)',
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
          file: 'sources/henry-b-rustin-1901-exposition-illuminated.pdf',
          title: 'Henry Rustin, "The Exposition Illuminated" — 1901 Pan-American Exposition Art Hand-Book (pp. 23–24)',
          year: 1901,
          type: 'vital',
          citation: 'David Gray, Art Hand-Book: Official Handbook of Architecture and Sculpture and Art Catalogue to the Pan-American Exposition (Buffalo, 1901), title, concession & pp. 23–24 (Library of Congress / Internet Archive)',
          notes: 'Complete printed essay credited to Henry Rustin, Chief of Mechanical and Electrical Bureau (separating the opening bracketed Editor’s note), detailing low ornamental lamp clusters, 8-candle-power incandescent diffusion, Electric Tower crescendo, and rheostat dimming.'
        },
        {
          file: 'sources/henry-b-rustin-1901-ewe-hazard-letter.jpg',
          thumb: 'sources/thumbs/henry-b-rustin-1901-ewe-hazard-letter.jpg',
          title: 'Henry Rustin Letter: "The Pan-American Electrical Hazard" — Sept. 7, 1901 Electrical World & Engineer (p. 386)',
          year: 1901,
          type: 'newspaper',
          citation: 'Electrical World and Engineer, Vol. XXXVIII, No. 10, Sept. 7, 1901, pp. 385–386 (shown: p. 386 closing & printed signature, Internet Archive)',
          notes: 'Henry Rustin’s printed rebuttal ("Buffalo, N. Y. / Henry Rustin") protesting the Aug. 24, 1901 underwriters’ hazard report (p. 298) as "manifestly unfair" and alleging a quarrel between the National and Buffalo Boards of Underwriters (no autograph; underlying dispute left unresolved).'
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
          file: 'sources/henry-b-rustin-1904-st-louis-guide.pdf',
          title: 'St. Louis World’s Fair Illumination Credit & Varied Industries Night View — 1904 Authentic Guide (pp. 44, 46)',
          year: 1904,
          type: 'vital',
          citation: 'The Official Guide Company, World’s Fair Authentic Guide to St. Louis and the Louisiana Purchase Exposition (1904), frontispiece, title & pp. 44, 46 (Internet Archive)',
          notes: 'Credits installation of the Exposition’s electrical illumination to "Henry Rustin, late chief engineer of the Mechanical and Electrical Department of the Division of Works," with publisher claims of 200,000+ lamps, 20,000 cascade color globes, rheostat control, and night frontispiece of Varied Industries Building.'
        },
        {
          file: 'sources/henry-b-rustin-1904-aiee-st-louis.pdf',
          title: 'AIEE Roster Naming Henry Rustin Chief Electrical & Mechanical Engineer, St. Louis — Vol. XX (1904, p. 390)',
          year: 1904,
          type: 'vital',
          citation: 'Transactions of the American Institute of Electrical Engineers, Vol. XX (July–Dec. 1902, published 1904), title & Associates list p. 390 (Internet Archive)',
          notes: 'Professional roster entry: "Rustin, Henry, Chief Electrical and Mechanical Engineer of World’s Fair, St. Louis, Mo. Oct. 24, 1900" (date is his AIEE Associate election date per Vol. XVII p. 787, not his St. Louis appointment date).'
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
        'Collateral great-great-uncle: elder brother of Dr. Frederick Rustin (child of Charles Bradley Rustin & Mary Elizabeth Wilkins), NOT a direct ancestor. His 1901 Art Hand-Book essay and Sept. 7 Electrical World and Engineer letter are verified printed writings (no autograph recovered). Note AIEE Vol. XX p. 390 date "Oct. 24, 1900" is his AIEE election date (not St. Louis hiring date), and Feb. 9, 1901 North Bay fountain plans identify him as recipient alongside consulting engineer Luther Stieringer without proving authorship or completion.',
      nextLookups: [
        'Locate the Jan. 1901 Pan-American Magazine electrical articles by Henry Rustin and G. F. Sever noticed in Electrical World and Engineer (Feb. 16, 1901 p. 295).',
        'Request Henry Rustin’s Oct. 24, 1900 AIEE Associate membership application/references and inspect Buffalo Dept. of Works correspondence and St. Louis Exposition payrolls for exact appointment dates.'
      ],
      sources: [
        { label: 'Transactions of the AIEE Vol. XVII (1901, pp. 787, 805 — Elected Associate Oct. 24, 1900, Internet Archive)', url: 'https://archive.org/download/transactionsame62unkngoog/transactionsame62unkngoog.pdf#page=802' },
        { label: 'Pan-American Exposition Official Catalogue & Guide Book (1901, p. 7 — Dept. of Works Roster, Internet Archive)', url: 'https://archive.org/download/officialcatalog00panaa/officialcatalog00panaa.pdf#page=9' },
        { label: 'Henry Rustin, "The Exposition Illuminated" — 1901 Pan-American Art Hand-Book (pp. 23–24, Internet Archive)', url: 'https://archive.org/download/arthandbooksculp00gray/arthandbooksculp00gray.pdf#page=29' },
        { label: 'Electrical World & Engineer — O. E. Dunlap, North Bay Fountain Plans Sent to Rustin (Feb. 9, 1901, pp. 242–243, Internet Archive)', url: 'https://archive.org/download/sim_electrical-world_1901-02-09_37_6/sim_electrical-world_1901-02-09_37_6.pdf#page=22' },
        { label: 'Electrical World & Engineer — Notice of Jan. Pan-American Magazine Articles (Feb. 16, 1901, p. 295, Internet Archive)', url: 'https://archive.org/download/sim_electrical-world_1901-02-16_37_7/sim_electrical-world_1901-02-16_37_7.pdf#page=35' },
        { label: 'Electrical World & Engineer — "The Electrical Hazard at the Pan-American" Context (Aug. 24, 1901, p. 298, Internet Archive)', url: 'https://archive.org/download/sim_electrical-world_1901-08-24_38_8/sim_electrical-world_1901-08-24_38_8.pdf#page=18' },
        { label: 'Electrical World & Engineer — Electrical Day Fireworks Depicting Rustin (Aug. 31, 1901, p. 341, Internet Archive)', url: 'https://archive.org/download/sim_electrical-world_1901-08-31_38_9/sim_electrical-world_1901-08-31_38_9.pdf#page=23' },
        { label: 'Electrical World & Engineer — Henry Rustin Letter: "The Pan-American Electrical Hazard" (Sept. 7, 1901, pp. 385–386, Internet Archive)', url: 'https://archive.org/download/sim_electrical-world_1901-09-07_38_10/sim_electrical-world_1901-09-07_38_10.pdf#page=23' },
        { label: 'Transactions of the AIEE Vol. XVIII (1902, p. 1026 — St. Louis World’s Fair Directory, Internet Archive)', url: 'https://archive.org/download/transactions34unkngoog/transactions34unkngoog.pdf#page=1051' },
        { label: 'World’s Fair Authentic Guide (St. Louis, 1904, pp. 44, 46 & Varied Industries Night Frontispiece, Internet Archive)', url: 'https://archive.org/download/worldsfairauthen00offi/worldsfairauthen00offi.pdf#page=50' },
        { label: 'Transactions of the AIEE Vol. XX (1904, p. 390 — Chief Electrical & Mechanical Engineer, St. Louis, Internet Archive)', url: 'https://archive.org/download/transactions-american-institute-of-electrical-engineers_july-1-december-31-1902_20/transactions-american-institute-of-electrical-engineers_july-1-december-31-1902_20.pdf#page=404' },
        { label: 'Transactions of the AIEE Vol. XXV (1906/07, p. 939 — Annual Report Deaths, Associates, Internet Archive)', url: 'https://archive.org/download/transactions56unkngoog/transactions56unkngoog.pdf#page=934' },
        { label: 'Henry Rustin, "Machinery and Electricity" in John A. Wakefield’s 1903 Omaha Exposition History (UNL Transcription)', url: 'https://trans-mississippi.unl.edu/texts/view/transmiss.book.wakefield.1903.html' },
        { label: 'Evening World-Herald — St. Louis World’s Fair Feature (Nov. 9, 1901, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/859691343/' },
        { label: 'Morning World-Herald — Henry B. Rustin Portrait Obituary (Feb. 28, 1906, p. 5 via Newspapers.com)', url: 'https://www.newspapers.com/image/860061541/' },
        { label: 'Electrical World — Henry Rustin Obituary (Mar. 3, 1906, Vol. 47 No. 9, p. 505, Internet Archive)', url: 'https://archive.org/download/sim_electrical-world_1906-03-03_47_9/sim_electrical-world_1906-03-03_47_9.pdf#page=69' },
        { label: '1898 Omaha Exposition Staff Roster (p. 12) & 1901 Pan-American Exposition Guide (Internet Archive)', url: 'https://archive.org/download/reportofgenerals00tranrich/reportofgenerals00tranrich.pdf#page=20' },
        { label: 'Yale Sheffield Catalogues (1883–86) & Yale Obituary Record (1906, Internet Archive)', url: 'https://archive.org/download/1900t10obituary00yaleuoft/1900t10obituary00yaleuoft.pdf#page=659' }
      ]
    },

    // -----------------------------------------------------------------------
    // GENERATION 5 — ALABAMA POWELLS, WHITMANS, OMAHA RUSTINS, HOW/SEELEY & NASHVILLE MORRIS (10 people)
    // -----------------------------------------------------------------------
    {
      id: 'thomas-owen-morris-sr',
      name: 'Thomas Owen Morris Sr.',
      dates: 'Aug. 2, 1845 – Nov. 8, 1924',
      birthYear: 1845,
      deathYear: 1924,
      birthPlace: 'Near Saundersville, Sumner County, TN',
      deathPlace: 'Nashville, TN',
      branch: 'morris',
      generation: 5,
      status: 'verified',
      tagline: 'Mayor of Nashville (1905–1907), TN House (1889–90), County Court magistrate & 57-year Mason',
      summary:
        'Mayor of Nashville (1905–1907; pictured in the 1907 Tennessee State Fair Official Souvenir), 46th Tennessee General Assembly representative (1889–90), Board of Education president, Davidson County Court magistrate, and wholesale grocer (Morris & Stratton). His Nov. 8, 1924 Tennessee death certificate (#2398, informant daughter Miss Kittie Morris) names parents Henry Morris and Cornelie Wills (both Tennessee) and enters birth Aug. 2, 1845 (with overtyped year — matching his son’s Aug. 2 birthday, worth cross-checking). Initiated Dec. 17, 1866 and raised Master Mason Mar. 4, 1867 in Cumberland Lodge No. 8; died suddenly of angina pectoris at 7 a.m. on Nov. 8, 1924 at 605 Demonbreun St., Nashville, age 79; buried Nov. 9 at Mount Olivet Cemetery.',
      tidbits: [
        {
          title: 'Nov. 8, 1924 Tennessee Death Certificate (#2398) & 1907 Mayoral Portrait',
          text: 'Tennessee Certificate of Death #2398 confirms death at 605 Demonbreun St. on Nov. 8, 1924 (age 79, justice of the peace, angina pectoris, burial Nov. 9 at Mt. Olivet) and supplies parents Henry Morris & Cornelie Wills (informant Miss Kittie Morris); the 1907 Tennessee State Fair souvenir (p. 95) preserves his contemporary portrait captioned "Mayor T. O. Morris," and the 46th General Assembly composite (1889–90) documents his Tennessee House service.',
          confidence: 'verified'
        },
        {
          title: 'Grand Master of Tennessee (1886–87) & Jan. 25, 1887 Annual Address',
          text: 'Elected Grand Master of the Grand Lodge of Tennessee at Nashville on Jan. 26–27, 1886 (NC Grand Lodge Jan. 1887 appendix pp. 141–142), succeeding Henry M. Aiken. His Jan. 25, 1887 73rd Annual Communication address—dated in NC’s 1888 appendix (p. 59) and extracted at length in Maryland’s May 1887 proceedings (pp. 132–134; one single address)—eulogized D. J. Pierce and Robert Thompson, issued 15 rulings (including separating church and Masonic jurisdiction), chided Masons for rushing out of lodge without shaking hands, and proposed a $2 annual tax on unaffiliated Masons (which the Jurisprudence Committee declined as too "heroic").',
          confidence: 'verified'
        },
        {
          title: 'Mayor of Nashville (Oct. 17, 1905 – Oct. 15, 1907): Inaugural Pledge, Railway Wit & Water Veto',
          text: 'Sworn in Tuesday night, Oct. 17, 1905 by Judge William Hart (Oct. 18 Nashville American p. 9 & Banner p. 2), declaring "a public office is a public trust"—locking his 1905–07 term against later 1906–08 errors. Three days later (Oct. 21 Banner p. 5) he welcomed visiting railway officials with a crowd-pleasing pun on Illinois Central President Fish ("I thought he was a whale, thirty-seven yards wide and all wool"). Named "present mayor" in the 1907 Book of American Municipalities (p. 105), he closed his term on Oct. 15, 1907 (Oct. 16 Banner p. 2) with a unanimously sustained veto of Bill No. 405 opposing city water extensions outside city limits before Mayor J. S. Brown took the oath.',
          confidence: 'verified'
        },
        {
          title: 'Born Near Saundersville to Merchant Henry Morris & Cumberland Lodge No. 8 Mason',
          text: 'Cumberland Lodge No. 8’s 1912 roster records initiation Dec. 17, 1866 (before his Mar. 4, 1867 raising reported in the Nov. 9, 1924 Tennessean); honorary pallbearers included Maxwell House founder Joel O. Cheek and Judge Litton Hickman.',
          confidence: 'verified'
        },
        {
          title: 'Demonbreun Street Household Across Five Censuses (1880–1920)',
          text: 'Enumerated at 104 Demonbreun St. in 1880 (35, salesman, with brother H. Baxter Morris) and at 605 Demonbreun St. across 1900 (wholesale grocer), 1910 (produce merchant), and 1920 (74, magistrate, "Own Office") alongside wife Mary, widowed son Thomas O. Jr., and grandsons Glenn S. and Owen T.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-owen-morris-sr-1887-masonic-address.pdf',
          title: 'Grand Master Thomas O. Morris — Jan. 25, 1887 Tennessee Masonic Address (Maryland Grand Lodge Proceedings, May 1887)',
          year: 1887,
          type: 'vital',
          citation: 'Proceedings of the Grand Lodge of Ancient Free & Accepted Masons of Maryland, Semi-Annual Communication, May 10–12, 1887, Report on Foreign Correspondence (Tennessee), pp. 132–134 (PDF pp. 10, 324, 455–457, Internet Archive)',
          notes: 'Contemporary printed extracts of Grand Master Thomas O. Morris’s address at the 73rd Annual Communication in Nashville (dated Jan. 25, 1887 in NC Grand Lodge 1888 appendix p. 59 — same single address): tributes to D. J. Pierce & Robert Thompson, 2 new lodge dispensations, rulings 1/2/12 (separate church vs. Masonic jurisdiction), critique of hasty meetings, and proposed $2 annual tax on unaffiliated Masons (rejected by Jurisprudence Committee; Caswell A. Goodloe elected successor). Separate committee/reporter voices; no autograph.'
        },
        {
          file: 'sources/thomas-owen-morris-sr-1907-municipalities.pdf',
          title: 'Nashville Profile Naming "T. O. Morris ... present mayor" — 1907 Book of American Municipalities (p. 105)',
          year: 1907,
          type: 'vital',
          citation: 'League of American Municipalities, The Book of American Municipalities: What Is What in Our Cities (1907), title & p. 105 (PDF pp. 5, 109, Internet Archive)',
          notes: 'Contemporary national municipal handbook profiling Nashville (~125,000 pop., 9.88 sq. mi., 1883/1901 charter, Cumberland River waterworks, 1902 municipal electric plant) and closing with "T. O. Morris is the present mayor of the city." No byline or oath date; exact 1905–1907 term dates come from Nashville council coverage.'
        },
        {
          file: 'sources/thomas-owen-morris-sr-1907-mayor-portrait.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-sr-1907-mayor-portrait.jpg',
          title: 'Mayor T. O. Morris Portrait — 1907 Tennessee State Fair Official Souvenir (p. 95)',
          year: 1907,
          type: 'photo',
          citation: 'Tennessee State Fair Official Souvenir (1907), p. 95 ("Nashville — Queen City of the South", Internet Archive)',
          notes: 'Contemporary mayoral portrait captioned "Mayor T. O. Morris."'
        },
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
          file: 'sources/thomas-owen-morris-sr-1924-tn-death-cert.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-sr-1924-tn-death-cert.jpg',
          title: 'Thomas Owen Morris — Nov. 8, 1924 Tennessee Certificate of Death (#2398)',
          year: 1924,
          type: 'death',
          citation: 'Tennessee State Department of Health Certificate of Death, Davidson Co. Reg. Dist. 21901, File #2398 (Nov. 8, 1924)',
          notes: 'Confirms Nov. 8, 1924 death at 605 Demonbreun St. (age 79, Justice of Peace, angina pectoris), parents Henry Morris & Cornelie Wills (TN), Mt. Olivet burial Nov. 9, and overtyped birth Aug. 2, 1845.'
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
          file: 'sources/thomas-owen-morris-jr-1930-tn-death-cert.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-jr-1930-tn-death-cert.jpg',
          title: 'Thomas Owen Morris Jr. — Oct. 10, 1930 Tennessee Certificate of Death (#22464)',
          year: 1930,
          type: 'death',
          citation: 'Tennessee State Department of Health Certificate of Death, Davidson Co. #22464 / local 2284 (Oct. 10, 1930)',
          notes: 'Names Thomas O. Morris and Mary Snow as parents of Thomas Owen Morris Jr.'
        },
        {
          file: 'sources/thomas-owen-morris-jr-1930-banner-obit.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-jr-1930-banner-obit.jpg',
          title: '"Services Held for Thomas O. Morris" — Oct. 13, 1930 Nashville Banner (Front Page)',
          year: 1930,
          type: 'newspaper',
          citation: 'Nashville Banner, Monday, October 13, 1930, p. 1 (Newspapers.com)',
          notes: 'Identifies Thomas Owen Morris Jr. as "son of the late T. O. Morris, former mayor here."'
        },
        {
          file: 'sources/mary-ann-morris-1934-tn-death-cert.jpg',
          thumb: 'sources/thumbs/mary-ann-morris-1934-tn-death-cert.jpg',
          title: 'Mary Snow Morris — Mar. 28, 1934 Tennessee Certificate of Death (#5000)',
          year: 1934,
          type: 'death',
          citation: 'Tennessee State Department of Health Certificate of Death, Davidson Co. #5000 / local 757 (Mar. 28, 1934)',
          notes: 'Records Mary Snow Morris as widow of T. O. Morris at 605 Demonbreun St.'
        }
      ],
      chartNotes: 'Verify the Aug. 2, 1845 birth date on his 1924 death certificate (where the year is overtyped and day/month match son Thomas O. Morris Jr.’s Aug. 2 birthday) against an earlier family or census record. Contemporary Nashville council coverage (Oct. 17, 1905 oath; Oct. 15, 1907 outgoing veto & successor oath) locks his mayoral term to 1905–1907, refuting the secondary "1906–08" error in Ralph L. Scott Jr.’s Grand Masters of Tennessee Book 1 (p. 86). Portrait warning: the lower photograph on Scott p. 86 depicts Thomas O. Martin, Sr.—do NOT reassign it to Morris; Scott attributes Morris’s 1886 Grand Master oil portrait to W. A. Clendenning and points to the Aug. 6, 1886 Masonic Widows and Orphans Home charter.',
      nextLookups: [
        'Check Davidson County Marriage Book 5 p. 341 for the May 27, 1866 Thomas O. Morris – Mary Snow marriage cited in Scott’s secondary Grand Masters sketch.',
        'Locate the original 1887 Tennessee Grand Lodge Proceedings for the full text of his Jan. 25, 1887 address and verify his Aug. 6, 1886 Masonic Widows and Orphans Home charter role.',
        'Cross-check his Aug. 2, 1845 birth date against 1850–1870 Sumner/Davidson County censuses or family Bible records.'
      ],
      sources: [
        { label: 'Maryland Grand Lodge Proceedings (May 1887, pp. 132–134 — Grand Master Thomas O. Morris Jan. 25, 1887 Address, Internet Archive)', url: 'https://archive.org/download/proceedingsgran05freegoog/proceedingsgran05freegoog.pdf#page=455' },
        { label: 'North Carolina Grand Lodge Proceedings (Jan. 1887 app. pp. 141–142 — Jan. 1886 Election as TN Grand Master, Internet Archive)', url: 'https://archive.org/download/proceedingsofgr1887free_0/proceedingsofgr1887free_0.pdf#page=144' },
        { label: 'North Carolina Grand Lodge Proceedings (Jan. 1888 app. p. 59 — Dates 73rd TN Communication to Jan. 25, 1887, Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1888free/proceedingsofgra1888free.pdf#page=149' },
        { label: 'The Nashville American — Mayor T. O. Morris Inaugural Oath & Speech (Oct. 18, 1905, p. 9; cf. Oct. 18 Banner p. 2, Newspapers.com)', url: 'https://www.newspapers.com/image/119522535/' },
        { label: 'Nashville Banner — First Official Function Welcoming Railway Officials (Oct. 21, 1905, p. 5 via Newspapers.com)', url: 'https://www.newspapers.com/image/603681996/' },
        { label: 'The Book of American Municipalities (1907, p. 105 — Nashville Profile & Present Mayor T. O. Morris, Internet Archive)', url: 'https://archive.org/download/bookofamericanmu00leagrich/bookofamericanmu00leagrich.pdf#page=109' },
        { label: 'Nashville Banner — Outgoing Veto of Bill No. 405 & Incoming Mayor Brown Oath (Oct. 16, 1907, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/604101266/' },
        { label: 'Tennessee State Fair Official Souvenir (1907, p. 95 — Mayor T. O. Morris Portrait, Internet Archive)', url: 'https://archive.org/download/officialsouvenir00tenn/page/n96.jpg' },
        { label: 'Tennessee Certificate of Death — Thomas Owen Morris (#2398, Nov. 8, 1924 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2376/images/33113_257858-00890' },
        { label: 'Tennessee Certificate of Death — Thomas Owen Morris Jr. (#22464, Oct. 10, 1930 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2376/images/33113_257937-02486' },
        { label: 'Tennessee Certificate of Death — Mary Snow Morris (#5000, Mar. 28, 1934 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2376/images/33113_257983-02511' },
        { label: 'Tennessee House 46th General Assembly Composite (1889–90, T. O. Morris of Davidson)', url: 'https://capitol.tn.gov/house/archives/46GA/46composite.jpg' },
        { label: 'Cumberland Lodge No. 8 Roster (1912, p. 19 — Initiated Dec. 17, 1866, Internet Archive)', url: 'https://archive.org/download/rosterofcumberla00free/page/n22.jpg' },
        { label: '1880 & 1900 Nashville Censuses (104 & 605 Demonbreun St., Internet Archive)', url: 'https://archive.org/download/populationsc18801250unit/populationsc18801250unit.pdf#page=45' },
        { label: 'Nashville Banner — Ex-Mayor T. O. Morris Sr. Front-Page Obituary (Nov. 8, 1924, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/604892949/' },
        { label: 'The Tennessean — Former Mayor’s Funeral & Masonry Sketch (Nov. 9, 1924, p. 9 via Newspapers.com)', url: 'https://www.newspapers.com/image/178421831/' },
        { label: 'Nashville Banner — Thomas O. Morris Jr. Obituary (Oct. 13, 1930, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/604851837/' },
        { label: 'Lead (Caveated Secondary): Ralph L. Scott Jr., Grand Masters of Tennessee Book 1 (p. 86 — 1906–08 error; lower photo is Thomas O. Martin, Sr.)', url: 'https://www.unity95.org/storage/35179/01a0d163-8818-7157-b64b-bf2290ae2c30/grand_masters_of_tennessee_book1.pdf#page=86' }
      ]
    },

    {
      id: 'mary-ann-morris',
      name: 'Mary Ann "Mary" (Snow) Morris',
      maidenName: 'Snow',
      dates: 'Feb. 5, 1847 – Mar. 28, 1934',
      birthYear: 1847,
      deathYear: 1934,
      birthPlace: 'Nashville, TN',
      deathPlace: 'Nashville, TN',
      branch: 'morris',
      generation: 5,
      status: 'verified',
      tagline: 'Widow of Nashville Mayor T. O. Morris Sr., dau. of Anthony & Katherine Stratton Snow; lived & died at 605 Demonbreun St.',
      summary:
        'Lifelong Nashville resident born February 5, 1847 in Tennessee (per her 1934 Tennessee death certificate #5000, informant son E. L. Morris of Madison), daughter of Anthony Snow and Katherine Stratton; educated at Elliot Female Academy and longtime active member of Hillsboro Presbyterian Church. Married future Nashville Mayor Thomas Owen Morris Sr. and headed 605 Demonbreun Street as an 83-year-old widow in April 1930 alongside son Thomas Jr. Died at 5:50 p.m. on March 28, 1934 (age 87 years 1 month 23 days, cerebral hemorrhage) inside her lifelong 605 Demonbreun Street home; buried March 30 at Mount Olivet Cemetery.',
      tidbits: [
        {
          title: 'Mar. 28, 1934 Tennessee Death Certificate (#5000), Tennessean Bio & Banner Death Notice',
          text: 'Tennessee Certificate of Death #5000 (informant son E. L. Morris) locks exact birth date (Feb. 5, 1847), exact age (87y 1m 23d), cause (cerebral hemorrhage / arteriosclerosis & hypertension), parents Anthony Snow & Katherine Stratton (TN), widowhood of T. O. Morris, and Mar. 30 Mt. Olivet burial (note: certificate enters "Mary Snow Morris" without "Ann"). The Mar. 29 Tennessean obituary adds Elliot Female Academy, Hillsboro Presbyterian Church, and grandson Owen Morris of Richmond, Va.; a separate Mar. 29 Nashville Banner death notice (p. 23) independently confirms Wednesday Mar. 28 death at 605 Demonbreun St. (distinguishing death from the Friday Mar. 30 home service by Rev. Howard I. Kerr & Dr. E. P. Dandridge and clearing erroneous April search metadata).',
          confidence: 'verified'
        },
        {
          title: 'Four-Decade 605 Demonbreun Street Matriarch (1900, 1910, 1920 & 1930 Censuses)',
          text: 'Enumerated at 605 Demonbreun St. in 1900 ("Mollie", 5 children born / 5 living), 1910 ("Mary Ann"), 1920 ("Mary", 72), and April 3, 1930 (83-year-old widowed head of household with widowed son Thomas Jr., 58, six months before his death).',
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
          file: 'sources/mary-ann-morris-1930-nashville-census.jpg',
          thumb: 'sources/thumbs/mary-ann-morris-1930-nashville-census.jpg',
          title: 'Mary & Thomas Morris (605 Demonbreun St.) — April 3, 1930 Census (Nashville, TN)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Nashville, Davidson County, Tennessee, ED 19-22, sheet 2A, lines 47–50',
          notes: 'Enumerates 83-year-old widowed head Mary Morris at 605 Demonbreun St. with widowed son Thomas (58, Fruit Broker).'
        },
        {
          file: 'sources/thomas-owen-morris-jr-1930-tn-death-cert.jpg',
          thumb: 'sources/thumbs/thomas-owen-morris-jr-1930-tn-death-cert.jpg',
          title: 'Thomas Owen Morris Jr. — Oct. 10, 1930 Tennessee Certificate of Death (#22464)',
          year: 1930,
          type: 'death',
          citation: 'Tennessee State Department of Health Certificate of Death, Davidson Co. #22464 / local 2284 (Oct. 10, 1930)',
          notes: 'Names Mary Snow (born Tennessee) alongside Thomas O. Morris as parents of Thomas Owen Morris Jr.'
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
          file: 'sources/mary-ann-morris-1934-tn-death-cert.jpg',
          thumb: 'sources/thumbs/mary-ann-morris-1934-tn-death-cert.jpg',
          title: 'Mary Snow Morris — Mar. 28, 1934 Tennessee Certificate of Death (#5000)',
          year: 1934,
          type: 'death',
          citation: 'Tennessee State Department of Health Certificate of Death, Davidson Co. #5000 / local 757 (Mar. 28, 1934)',
          notes: 'Locks birth Feb. 5, 1847 (age 87y 1m 23d), widow of T. O. Morris at 605 Demonbreun St., parents Anthony Snow & Katherine Stratton, cerebral hemorrhage, and Mt. Olivet burial Mar. 30.'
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
      chartNotes: 'The Mar. 29, 1934 Nashville Banner death notice (p. 23) names officiating clergy (Rev. Howard I. Kerr and Dr. E. P. Dandridge), which alone does not prove denominational membership (Hillsboro Presbyterian comes from the separate Tennessean obituary). Two secondary/wartime leads remain provisional: (1) Ralph L. Scott Jr.’s Grand Masters of Tennessee Book 1 (p. 86) lists a May 27, 1866 marriage and reproduces a portrait of Mary Snow without archival provenance; (2) Rose Long Gilmore’s Davidson County Women in the World War, 1914–1919 (1923, pp. 203 & 210) lists "Mrs. T. O. Morris" (between Miss Mary Anne Morris and Mrs. C. C. Morrison) among general Nashville Red Cross Knitting Department supporters (distinct from exceptional knitters)—because it uses married initials without address, attribution remains unproved even though daughter-in-law Addie Glenn Morris died in 1910.',
      nextLookups: [
        'Verify the May 27, 1866 Thomas O. Morris – Mary Snow marriage in Davidson County Marriage Book 5 p. 341 and trace archival provenance for the portrait in Scott’s Grand Masters compilation.',
        'Check original WWI Nashville Red Cross Knitting Department wool ledgers to see whether "Mrs. T. O. Morris" links to 605 Demonbreun St.'
      ],
      sources: [
        { label: '1930 U.S. Federal Census — Nashville, TN ED 19-22, Sheet 2A (Internet Archive)', url: 'https://archive.org/download/15thcensus2239unit/page/n1040.jpg' },
        { label: 'Tennessee Certificate of Death — Mary Snow Morris (#5000, Mar. 28, 1934 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2376/images/33113_257983-02511' },
        { label: 'Tennessee Certificate of Death — Thomas Owen Morris Jr. (#22464, Oct. 10, 1930 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2376/images/33113_257937-02486' },
        { label: '1880 & 1900 Nashville Censuses (104 & 605 Demonbreun St., Internet Archive)', url: 'https://archive.org/download/12thcensusofpopu1564unit/12thcensusofpopu1564unit.pdf#page=198' },
        { label: 'The Tennessean — Mrs. Mary Snow Morris Obituary (Mar. 29, 1934, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/168072485/' },
        { label: 'Nashville Banner — Mary Snow Morris Death Notice (Mar. 29, 1934, p. 23 via Newspapers.com)', url: 'https://www.newspapers.com/image/605253237/' },
        { label: 'Nashville Banner — Thomas O. Morris Jr. Obituary (Oct. 13, 1930, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/604851837/' },
        { label: 'Lead (Caveated): Rose Long Gilmore, Davidson County Women in the World War (1923, pp. 203 & 210 — "Mrs. T. O. Morris" Knitting Lead, Internet Archive)', url: 'https://archive.org/download/davidsoncountywo01gilm/davidsoncountywo01gilm.pdf#page=218' },
        { label: 'Lead (Caveated Secondary): Ralph L. Scott Jr., Grand Masters of Tennessee Book 1 (p. 86 — May 27, 1866 Marriage & Unprovenanced Portrait)', url: 'https://www.unity95.org/storage/35179/01a0d163-8818-7157-b64b-bf2290ae2c30/grand_masters_of_tennessee_book1.pdf#page=86' }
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
      tagline: 'Lowndesboro pioneer planter since 1819 (83 yrs in AL); grandson & executor in Slaughter Cowling’s 1837/38 will',
      summary: 'Born in Oglethorpe County, Georgia in January 1817 and brought in 1819 to Lowndesboro, Alabama, where he spent the next 83 years as a planter. Maternal grandfather Slaughter Cowling’s July 23, 1837 Lowndes County will (proved Feb. 5, 1838; recorded Mar. 14, 1838) explicitly names him first among the seven children of "my beloved daughter Martha U Powell" and appoints "my grandson Seymour H Powell" co-executor alongside his mother and Joseph H. Howard (proving maternal lineage without naming his father). Registered to vote in Lowndes Precinct 2 on June 27, 1867; married Josephine Rice on August 24, 1852 (48 years married in 1900; 7 surviving children) and died at Lowndesboro on Sunday, March 16, 1902.',
      tidbits: [
        {
          title: 'Slaughter Cowling’s July 23, 1837 Will Proves Maternal Lineage & Co-Executorship',
          text: 'Lowndes County Will Book pp. 63–65 (will dated July 23, 1837, proved Feb. 5, 1838 by C. T. Oliver, recorded Mar. 14, 1838 by clerk John Varner) leaves Slaughter Cowling’s estate (including 35 named enslaved people) for four years to daughter Martha U. Powell and her seven children — listing Seymour H. Powell first — and appoints "my grandson Seymour H Powell" co-executor. It proves his mother Martha U. Powell and maternal grandfather without naming his father or expanding "U."',
          confidence: 'verified'
        },
        {
          title: '1850–83 Lowndes County Press, 1855 State Census & Complete 1850–1900 Household Run',
          text: 'Contemporary Hayneville/Lowndesboro notices trace his public and plantation life: Apr. 20, 1850 Lowndes County Chronicle (p. 3, Mar. 29 Orphans’ Court order by clerk W. A. Rice) recording Seymour H. Powell filing his guardianship annual account and vouchers (compare J. H. Howard in 1847; approval not established); June 5, 1851 Chronicle (p. 2) naming S. H. Powell third on the Lowndesboro Southern Rights Club delegate list for Montgomery (no speech or proof of attendance); July 31, 1851 Chronicle (p. 3) naming Seymour H. Powell with John G. Rogers and J. H. Howard as requested Lowndesboro election managers; the 1855 Alabama State Census (Lowndes Co. p. 48) enumerating S. H. Powell (4 white, 26 enslaved, total 30 — immediately ahead of M. U., J. W., and W. F. Powell; unnamed counts only); June 27, 1867 Reconstruction voter registration (Vol. 1 p. 44, Oath Book B p. 88); the 1880 Lowndesboro p. 6–7 household bridging across the reel boundary to "Shelley" (20); and Nov. 21, 1883 Hayneville Citizen-Examiner (p. 4) reporting the Nov. 14 burning of S. H. Powell’s Lowndesboro gin house and 4–5 bales of cotton (noting the Nov. 23 Montgomery Advertiser added "accidental / no insurance" without independent backing in the local report).',
          confidence: 'verified'
        },
        {
          title: 'Aug. 24, 1852 Marriage & Mar. 18, 1902 Montgomery Advertiser Obituary',
          text: 'Married Josephine Rice on Aug. 24, 1852 (Lowndes Book p. 138; 48 years married in 1900, 8 born / 7 living); his Mar. 18, 1902 Montgomery Advertiser obituary confirms death Mar. 16, 1902 at Lowndesboro after 83 years in Alabama, survived by widow, five sons (incl. Gaston), and two daughters (incl. Mrs. Arthur Tyson).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/slaughter-cowling-1837-will-p1.jpg',
          thumb: 'sources/thumbs/slaughter-cowling-1837-will-p1.jpg',
          title: 'Will of Slaughter Cowling (Names Daughter Martha U. & Grandson Seymour H. Powell) — July 23, 1837',
          year: 1837,
          type: 'probate',
          citation: 'Lowndes County, Alabama Will Book, pp. 63–64 (Ancestry Film 005175961, image 59; dated July 23, 1837)',
          notes: 'Proves Martha U. Powell is mother of Seymour H. Powell (listed first of her seven children) and appoints grandson Seymour H. Powell co-executor; does NOT expand middle initial U. or name Seymour’s father.'
        },
        {
          file: 'sources/slaughter-cowling-1838-will-proof.jpg',
          thumb: 'sources/thumbs/slaughter-cowling-1838-will-proof.jpg',
          title: 'Slaughter Cowling Will — Codicil, Witness Proof (Feb. 5, 1838) & Clerk Recording (Mar. 14, 1838)',
          year: 1838,
          type: 'probate',
          citation: 'Lowndes County, Alabama Will Book, pp. 64–65 (Ancestry Film 005175961, image 60; proved Feb. 5 / recorded Mar. 14, 1838)',
          notes: 'Confirms execution date July 23, 1837 (refuting Ancestry’s July 22 index), witness C. T. Oliver’s Feb. 5, 1838 proof, clerk John Varner’s Mar. 14, 1838 recording, and codicil referencing Camden Co. GA Satilla River grants.'
        },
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
          file: 'sources/seymour-h-powell-1855-lowndes-census.jpg',
          thumb: 'sources/thumbs/seymour-h-powell-1855-lowndes-census.jpg',
          title: 'S. H. Powell Household (4 White, 26 Enslaved, Total 30) — 1855 Alabama State Census (Lowndes Co., p. 48)',
          year: 1855,
          type: 'census',
          citation: '1855 Alabama State Census, Lowndes County, p. 48 left leaf (Tracking Your Roots DSC01152)',
          notes: 'Lists S. H. Powell (1 white male <21, 1 >21; 1 white female <21, 1 >21 = 4 white; 26 enslaved; total 30) first in a block of four Powell entries ahead of M. U., J. W., and W. F. Powell; only heads are named — counts neither prove kinship nor identify the 26 unnamed enslaved individuals.'
        },
        {
          file: 'sources/seymour-h-powell-1867-al-voter-reg.jpg',
          thumb: 'sources/thumbs/seymour-h-powell-1867-al-voter-reg.jpg',
          title: 'S. H. Powell (Precinct 2, June 27, 1867) — Alabama Reconstruction Voter Registration',
          year: 1867,
          type: 'vital',
          citation: 'Alabama 1867 Voter Registration Books, Lowndes County Vol. 1, p. 44, Oath Book B p. 88 (ADAH image 3717)',
          notes: 'Registers S. H. Powell (White, June 27, 1867) on the same Lowndes County page as brothers Wm. F. Powell and J. W. Powell.'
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
          file: 'sources/seymour-h-powell-1880-lowndesboro-census-p6.jpg',
          thumb: 'sources/thumbs/seymour-h-powell-1880-lowndesboro-census-p6.jpg',
          title: 'Seymour & Josephine Powell (Head Page, Lines 46–50) — 1880 Census (Lowndesboro, AL)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Lowndesboro, Lowndes County, AL, ED 111, p. 6, lines 46–50 (continues to p. 7)',
          notes: 'Supplies the missing head sheet for the 1880 Lowndesboro household: Seymour Powell (63, GA), Josephine (48, AL), William (26), Kate (24), and Sallie (22), continuing onto p. 7 line 1 ("Shelley", 20).'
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
      chartNotes: 'Slaughter Cowling’s July 23, 1837 will (Lowndes Will Book pp. 63–65) proves maternal parentage to Martha U. Powell (upgraded to verified parent), while paternal parentage to Seymour Powell Jr. remains candidate-parent pending Lowndes estate distribution naming Seymour H. as son of Seymour Powell dec’d. Note 1850 Lowndes census sheet 167A lists Seymour H. at age 31 (vs. 33 for Jan. 1817) in brother Wm. F. Powell’s household with "Martha A." (50), whereas 1860 p. 503 lists S. H. Powell (43, GA) near a separate 65-yr-old Georgia-born "M. U. Powell." A Mar. 17, 1881 Hayneville Citizen-Examiner (p. 1; repeated Mar. 24 — count once) commissioner’s notice in M. E. Russell as guardian v. "S. H., J. W. Powell, et al." sets a Mar. 24, 1881 probate sale of "the house and lot known as the Mrs. M. U. Powell residence in Lowndesboro" (five commissioners Shemei Gresham through W. R. Polley; initials alone neither prove kinship nor confirm sale completion). Candidate 1866 Alabama State Census lead (NOT attached as scan): Lowndes Co. Schedule 3 p. 63 (T15 R14, Tracking Your Roots DSC01203) and Schedule 1 p. 27 (DSC01237, between E. Alexander and Rug[e]ly) list a 7-person white household (4 males, 3 females; male 40–50, female 30–40 matching Seymour & Josephine) whose first initial resembles S but is web-indexed "L. H. Powell" — check T15 R14 tax/land registers before confirming identity. NARA 1900 Alabama Soundex (T1030 r.125 P400, image 3869, ED 90 sheet 15 line 26) indexes S. H. (Jan. 1817, GA) with Josephine, William, and Kate (reference index only, not an independent birth record). Published July 1976 Oakview Cemetery survey (p. 4, transcription only) records Oglethorpe Co., GA Jan. 20, 1817 – Mar. 16, 1902 and Aug. 24, 1852 Hayneville marriage to Josephine J. Rice (noting nearby "Mrs. Martha U. Powell, d. Dec. 10, 1865, age 21" is a younger woman — do NOT conflate with elder Martha Ursula Cowling).',
      nextLookups: [
        'Inspect Lowndes County partition proceedings (M. E. Russell, guardian v. S. H., J. W. Powell, et al., Mar. 1881), commissioners’ return, and Lowndesboro deed for the "Mrs. M. U. Powell residence" alongside John W. Powell’s Jan. 2, 1866 administration petition.',
        'Inspect Lowndes County Orphans’ Court minutes (Mar. 29 & May 1850 settlement docket) for Seymour H. Powell’s signed guardianship account/vouchers, T15 R14 1866 tax rolls to test "L. H. vs. S. H. Powell", and NARA M1900 roll 25 vols. 196–199 (Montgomery Freedmen’s Bureau contracts) if Lowndesboro township appears.'
      ],
      sources: [
        { label: 'Lowndes County, AL Will Book pp. 63–65 — Will of Slaughter Cowling (July 23, 1837 / Mar. 14, 1838 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8799/images/005175961_00059' },
        { label: 'Lowndes County Chronicle — Guardianship Account Notice (Apr. 20, 1850, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/607518098/' },
        { label: 'Lowndes County Chronicle — Southern Rights Club Delegate (June 5, 1851, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/607523593/' },
        { label: 'Lowndes County Chronicle — Lowndesboro Election Managers (July 31, 1851, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/607524167/' },
        { label: '1855 Alabama State Census — Lowndes Co., p. 48: S. H. Powell (Tracking Your Roots DSC01152)', url: 'https://www.trackingyourroots.com/images/1855Lowndes/DSC01152.JPG' },
        { label: '1866 Alabama State Census Leads — Lowndes Co. Sched. 3 p. 63 & Sched. 1 p. 27 (L. H. / S. H. Powell, Tracking Your Roots)', url: 'https://www.trackingyourroots.com/images/1866Lowndes/DSC01203.JPG' },
        { label: 'Alabama 1867 Voter Registration — Lowndes Co. Vol. 1, p. 44 (S. H. Powell, ADAH)', url: 'https://digital.archives.alabama.gov/iiif/2/voter1867:3717/full/full/0/default.jpg' },
        { label: '1880 U.S. Federal Census — Lowndesboro, AL ED 111, p. 6 (Internet Archive)', url: 'https://archive.org/download/10thcensus0020unit/page/n820.jpg' },
        { label: 'The Citizen-Examiner (Hayneville) — Commissioner’s Sale of Mrs. M. U. Powell Residence (M. E. Russell v. S. H., J. W. Powell et al., Mar. 17, 1881, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/272940110/' },
        { label: 'The Citizen-Examiner (Hayneville) — S. H. Powell Gin Fire (Nov. 21, 1883, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/272948360/' },
        { label: '1900 Alabama Soundex Card — S. H. Powell (NARA T1030 r.125 P400, image 3869, Internet Archive)', url: 'https://archive.org/download/soundex1900al125/soundex1900al125.pdf#page=3869' },
        { label: '1850 & 1860 Lowndes County, AL Censuses (Sheet 167A, Sheet 503 & 1860 Schedule 2, Internet Archive)', url: 'https://archive.org/download/7thcensus0007unit/7thcensus0007unit.pdf#page=579' },
        { label: 'The Montgomery Advertiser — Seymour Powell Obituary (Mar. 18, 1902, p. 5 via Newspapers.com)', url: 'https://www.newspapers.com/image/412297890/' },
        { label: 'The Montgomery Advertiser — Death of Mrs. Josephine Powell (Jan. 7, 1909, p. 5 via Newspapers.com)', url: 'https://www.newspapers.com/image/412794076/' },
        { label: 'Lowndes County Historical Society IX:3 — Oakview Cemetery Survey (July 1976, p. 4, ADAH)', url: 'https://digital.archives.alabama.gov/digital/collection/hgpub/id/38898' },
        { label: '1852 Lowndes Co. Marriage & 1870, 1900 Lowndes Co. Censuses', url: 'https://www.ancestry.com/' }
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
      status: 'verified',
      tagline: 'Daughter of Methodist Protestant minister Rev. William Rice & Charlotte Huddleston; 1850–1900 Lowndes records',
      summary: 'Enumerated at age 17 (Alabama-born) in Methodist Protestant clergyman William Rice and Charlotte’s Lowndes District household in September 1850, two years before her August 24, 1852 Lowndes County marriage to Seymour H. Powell. Head-page 1880 Lowndesboro (p. 6) and 1900 schedules record June 1833 birth and eight children born, seven living; a handwritten Feb. 18, 1909 Alabama Christian Advocate obituary abstract names parents Rev. William Rice and first wife Charlotte Huddleston and dates her death to January 3, 1909.',
      tidbits: [
        {
          title: '1850 Lowndes District Household of Rev. William & Charlotte Rice',
          text: 'The Sept. 17, 1850 Lowndes District census (sheet 104, family 16) lists "Josephine J." (age 17, born Alabama) in the household of Virginia-born "M P Clergyman" [Methodist Protestant] William Rice (63) and Georgia-born Charlotte (57) alongside Wesley P. (22) and Rebecca C. (19) — directly corroborating her 1909 obituary abstract.',
          confidence: 'verified'
        },
        {
          title: '1852 Marriage & 1860–1900 Lowndesboro Family Records',
          text: 'Married Seymour H. Powell on Aug. 24, 1852 (Lowndes Co. p. 138); enumerated across 1860 (J. J. Powell 27 with infant B. S. 7/12), 1870 (Josephine J. 37 with Benjamen 11), 1880 (p. 6: Josephine 48, wife of Seymour 63, continuing to Shelley 20 on p. 7), and 1900 (b. June 1833 AL, married 48 yrs, 8 born, 7 living).',
          confidence: 'verified'
        },
        {
          title: 'Jan. 7, 1909 Montgomery Advertiser & Feb. 18, 1909 Alabama Christian Advocate Obituaries',
          text: 'Two independent 1909 notices document her Jan. 3, 1909 death in Lowndesboro: (1) The Montgomery Advertiser (Jan. 7, 1909, p. 5, Lowndesboro correspondent Jan. 6) identifies "Mrs. Josephine Powell, relict of S. H. Powell", age ~75, buried Monday afternoon (Jan. 4), lifelong Methodist who took an active part in church affairs, naming six survivors — Mrs. S. A. Tyson and Gaston Powell (Montgomery), Frank Powell (Birmingham), Mr. Marian [sic] Powell (Chicago), Miss Kate Powell and Will Powell (local) — while omitting seventh living child Benjamin Shelley (compare 1880 pp. 6–7 & 1900 "7 living"); and (2) the Feb. 18, 1909 Alabama Christian Advocate abstract naming parents Rev. William Rice & first wife Charlotte Huddleston, birth near Prattville in June 1833 (day blank), marriage Aug. 24, 1852, death Jan. 3, 1909, and 7 surviving children.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/william-rice-1850-lowndes-census.pdf',
          title: 'Rev. William & Charlotte Rice with Josephine J. (17) — Sept. 17, 1850 Census (Lowndes Dist., AL)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Lowndes District, Lowndes County, AL, sheet 104, family 16 (Sept. 17, 1850; Internet Archive)',
          notes: 'Lists 17-year-old Josephine J. [Rice] (born Alabama) in the Lowndes household of Virginia-born M.P. [Methodist Protestant] Clergyman William Rice (63) and Georgia-born Charlotte (57).'
        },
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
          file: 'sources/seymour-h-powell-1880-lowndesboro-census-p6.jpg',
          thumb: 'sources/thumbs/seymour-h-powell-1880-lowndesboro-census-p6.jpg',
          title: 'Seymour & Josephine Powell (Head Page, Lines 46–50) — 1880 Census (Lowndesboro, AL)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Lowndesboro, Lowndes County, AL, ED 111, p. 6, lines 46–50 (continues to p. 7)',
          notes: 'Lists Josephine Powell (48, wife, AL) with Seymour (63, GA) and older children William, Kate, and Sallie before Shelley (20) on p. 7.'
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
      chartNotes: 'The 1850 Lowndes census (sheet 104, family 16) independently places 17-year-old Josephine J. in Rev. William & Charlotte Rice’s home (showing M.P. Clergyman, not Baptist); the day of birth remains blank in the 1909 Advocate abstract. Published July 1976 Oakview Cemetery survey (p. 4, transcription only) prints "B. 12th June, 1833 / D. 3rd January, 1909" — seek stone photographs, original cemetery register, or family Bible before elevating June 12 as verified. Note the Jan. 7, 1909 Montgomery Advertiser obituary omits son Benjamin Shelley among six listed survivors (whereas 1860–80 censuses, 1900 "7 living", and 1909 Advocate "7 surviving children" include him — check Hayneville church/estate notices). NARA 1900 Alabama Soundex (T1030 r.125 P400, image 3869) indexes Josephine (June 1833, AL) in S. H. Powell’s household.',
      nextLookups: [
        'Inspect Oakview Cemetery headstone photographs or original register to verify the June 12, 1833 birth day reported in the July 1976 Lowndes County Historical Society survey (p. 4), and check Jan. 1909 Hayneville church/estate notices for Benjamin Shelley.'
      ],
      sources: [
        { label: '1850 U.S. Federal Census — Lowndes District, AL Sheet 104 (William Rice Household, Internet Archive)', url: 'https://archive.org/download/7thcensus0007unit/7thcensus0007unit.pdf#page=453' },
        { label: '1880 U.S. Federal Census — Lowndesboro, AL ED 111, p. 6 (Internet Archive)', url: 'https://archive.org/download/10thcensus0020unit/page/n820.jpg' },
        { label: '1900 Alabama Soundex Card — S. H. & Josephine Powell (NARA T1030 r.125, image 3869, Internet Archive)', url: 'https://archive.org/download/soundex1900al125/soundex1900al125.pdf#page=3869' },
        { label: 'The Montgomery Advertiser — Death of Mrs. Josephine Powell (Jan. 7, 1909, p. 5 via Newspapers.com)', url: 'https://www.newspapers.com/image/412794076/' },
        { label: 'Alabama Christian Advocate Abstract (Feb. 18, 1909, FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-C3SH-W367-6' },
        { label: 'Lowndes County Historical Society IX:3 — Oakview Cemetery Survey (July 1976, p. 4, ADAH)', url: 'https://digital.archives.alabama.gov/digital/collection/hgpub/id/38898' },
        { label: '1852 Lowndes Co. Marriage & 1860, 1870, 1900 Lowndes Co. Censuses', url: 'https://www.ancestry.com/' }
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
      tagline: 'Virginia-born Lowndesboro merchant (1850–60 censuses, Whitman & Tatum 1846–47); proposed father of Mamie Whitman Powell',
      summary:
        'Virginia-born Lowndesboro merchant documented in the 1840 Lowndes census (J. K. Whitman), 1843 Lowndes County Chronicle ("J. K. Whitman, Esq."), 1850 Lowndes District census (sheet 123B: "James K Whitmon", 37, merchant, Virginia, with South Carolina-born Mary B., 31, and five children including Sarah K.), 1860 census (with 3-year-old M. B.), and April 1, 1880 Greenville Advocate death brief ("died at Lowndesboro last week, aged 68"). Proposed son of Daniel Whitman and Sarah Kast and proposed father of Mary "Mamie" Irving (Whitman) Powell.',
      tidbits: [
        {
          title: '1850–70 Lowndesboro Censuses, 1851 Civic/Legal Notices, 1852 Promissory Note & 1870 Mortgage',
          text: 'Expanded primary records trace his Lowndesboro merchant and farming career across three decades: Oct. 21, 1850 Lowndes census (sheet 123B: "James K Whitmon", 37, merchant, VA; Mary B., 31, SC; 5 children); Apr. 17, 1851 Lowndes County Chronicle (p. 4, notice dated Sept. 24, 1850) naming "J. K. WHITMAN, Secretary" alongside President H. B. McCall for the Lowndesboro Male and Female Academies (plus a J. K. Whitman & Co. retail plaster notice); Dec. 18, 1851 Chronicle (p. 3) printing "JA’S K. WHITMAN, Adm’r." on William Gordon’s estate and separate chancery notice Whitman v. Jacob & Shadrach Bonnett; ADAH Alabama Supreme Court Case 4111 (Duramus v. Harrison & Whitman, 26 Ala. 326, Jan. 1855; transcript p. 3 copying a Feb. 1, 1852 $1,500 joint promissory note by James Harrison & James K. Whitman to Henry G. Doramus/Duramus — copyist’s hand, reversed & remanded, payment unknown); 1855 Alabama State Census (Lowndes Co. p. 45: J. K. Whitman, 9 white, 21 enslaved, 1 free person of color, total 31); June 10, 1870 Beat 2 census (sheet 34, dwelling 267: James K. 56 VA farmer $500 personal, Mary B. 51 SC $1,200 real estate, William 18, Harrison 16, Mary 11, Halifax 9, plus Black domestic servants continuing to sheet 35 — no relationship column, parentage of Mary stays provisional); and Dec. 31, 1870 Montgomery Advertiser (p. 2; repeated Jan. 17, 1871) advertising J. Beasley’s mortgage sale under a Sept. 28 [1866?] deed by James K. & Mary B. Whitman (Lowndes Mortgage Book C pp. 257–258; completion unestablished). Note also 1846–47 Whitman & Tatum probate voucher and 1843 James Powell namesake warning.',
          confidence: 'verified'
        },
        {
          title: 'Two Original Autographs: 1864 Circuit Clerk Surety Bond & 1865 Beat 2 Justice of the Peace Oath',
          text: 'Two Alabama Department of Archives and History governor-file manuscripts carry matching cursive "J K Whitman" autographs attributable to the elder James K. Whitman (son James K. Jr., b. Sept. 1847 per Farnam 14119, would have been ~16–17): (1) Aug. 8, 1864 $10,000 penal bond of Lowndes Circuit Clerk John J. McCane (ADAH 44489; approved Aug. 12 by Probate Judge James W. Graham, recorded Bond Book p. 604 Aug. 15, filed Aug. 20 by Sec. of State P. H. Brittan), naming James K. Whitman in the body and signed "J K Whitman" third in the surety column below Thomas Polly and above S. P. McCall, H. P. Reid, and Ben Harrison (bond shows no payment); and (2) Aug. 4, 1865 printed Oath of Office as Justice of the Peace for Beat No. 2, Lowndes County (ADAH 50583; "boro" struck through after "Lowndes"), containing prescribed U.S. allegiance and emancipation clauses and subscribed "J K Whitman" before Judge Graham (compare Jan. 1847 receipt signature whose earlier "J" has a broader loop; neither document names a relative).',
          confidence: 'verified'
        },
        {
          title: 'Preserving the Colonial Kast Surname & Apr. 1, 1880 Greenville Advocate Notice',
          text: 'Middle initial "K." and eldest daughter "Sarah K." echo proposed mother Sarah (Kast) Whitman (b. Salem, MA 1772, d. New Market, AL 1863); the Apr. 1, 1880 Greenville Advocate confirms death at Lowndesboro in late March 1880 (printing age 68 vs. Dec. 1813 birth).',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/james-kast-whitman-1850-lowndes-census.pdf',
          title: 'James K. & Mary B. Whitmon [Whitman] Household — Oct. 21, 1850 Census (Lowndes Co., AL)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Lowndes District, Lowndes County, AL, sheet 123B, lines 34–40 (Internet Archive)',
          notes: 'Enumerates James K. Whitmon (37, merchant, Virginia) and Mary B. (31, South Carolina) with Sarah K. (9), Hugh B. (7), Cecil (5), Margaret (3), and James (1) — predating 1857 birth of Mamie.'
        },
        {
          file: 'sources/james-kast-whitman-sr-1854-appeal-note.jpg',
          thumb: 'sources/thumbs/james-kast-whitman-sr-1854-appeal-note.jpg',
          title: 'Duramus v. Harrison & Whitman (Copied Feb. 1, 1852 $1,500 Note, p. 3) — Fall 1854 Lowndes Appeal',
          year: 1854,
          type: 'probate',
          citation: 'ADAH Alabama Supreme Court Case Files, SC00119, 2nd Div. Jan. 1855, Case 4111, certified transcript p. 3 (also printed 26 Ala. 326–331)',
          notes: 'Clerk’s certified transcript (copyist’s hand, NOT autograph) copying joint $1,500 note dated Feb. 1, 1852 (due Feb. 1, 1854) by James Harrison & James K. Whitman to Henry G. Doramus/Duramus; reversed & remanded Feb. 1855.'
        },
        {
          file: 'sources/james-kast-whitman-sr-1855-lowndes-census.jpg',
          thumb: 'sources/thumbs/james-kast-whitman-sr-1855-lowndes-census.jpg',
          title: 'J. K. Whitman Household (9 White, 21 Enslaved, 1 Free Person of Color) — 1855 AL State Census (p. 45)',
          year: 1855,
          type: 'census',
          citation: '1855 Alabama State Census, Lowndes County, p. 45 right leaf, entry 18 (Tracking Your Roots DSC01150)',
          notes: 'Records J. K. Whitman between Thos. Kennedy and E. A. Hearne (9 white, 21 enslaved, 1 free person of color, total 31; P. N. Cilley 6 rows above, separate Priscilla Whitman 2 rows below); counts alone identify no unnamed residents.'
        },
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
          file: 'sources/james-kast-whitman-sr-1864-lowndes-clerk-bond.jpg',
          thumb: 'sources/thumbs/james-kast-whitman-sr-1864-lowndes-clerk-bond.jpg',
          title: 'Lowndes Circuit Clerk Bond ($10,000, "J K Whitman" Surety Autograph) — Aug. 8, 1864 (ADAH)',
          year: 1864,
          type: 'probate',
          citation: 'Alabama Dept. of Archives & History, Gov. Watts Administrative Files, RSG00256 f. 3, Q142977–78 (Aug. 8, 1864; approved Aug. 12; recorded Bond Book p. 604 Aug. 15)',
          notes: 'Joint $10,000 official bond for Circuit Clerk John J. McCane naming James K. Whitman in the body and carrying his cursive autograph "J K Whitman" third among sureties (above S. P. McCall); names no relatives and shows no payment.'
        },
        {
          file: 'sources/james-kast-whitman-sr-1865-lowndes-jp-oath.jpg',
          thumb: 'sources/thumbs/james-kast-whitman-sr-1865-lowndes-jp-oath.jpg',
          title: 'Justice of the Peace Oath of Office (Beat No. 2, "J K Whitman" Autograph) — Aug. 4, 1865 (ADAH)',
          year: 1865,
          type: 'vital',
          citation: 'Alabama Dept. of Archives & History, Gov. Parsons Administrative Files, RSG00670 f. 11, Q155867–68 (Aug. 4, 1865)',
          notes: 'Printed Reconstruction oath of U.S. allegiance and emancipation clauses for Justice of the Peace, Beat No. 2, Lowndes County ("boro" struck through), subscribed "J K Whitman" before Probate Judge James W. Graham; prescribed form text, no age or family stated.'
        },
        {
          file: 'sources/james-kast-whitman-sr-1870-lowndes-census.jpg',
          thumb: 'sources/thumbs/james-kast-whitman-sr-1870-lowndes-census.jpg',
          title: 'James K. & Mary B. Whitman with Mary (11) — June 10, 1870 Census (Beat 2, Lowndesboro, AL)',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Beat No. 2, Lowndesboro, Lowndes County, AL, M593 r.25, p. 34, dwelling 267, family 288, lines 33–40 (cont. p. 35; Internet Archive)',
          notes: 'Lists James K. (56, VA, farmer, $500 personal) and Mary B. (51, SC, $1,200 real estate) with William (18), Harrison (16), Mary (11, attending school), Halifax (9), and Black domestic servants continuing to p. 35; no relationship column (parentage of Mary stays provisional).'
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
        { label: '1850 U.S. Federal Census — Lowndes District, AL Sheet 123B (Whitman Household, Internet Archive)', url: 'https://archive.org/download/7thcensus0007unit/7thcensus0007unit.pdf#page=492' },
        { label: 'Lowndes County Chronicle — Lowndesboro Academies Secretary J. K. Whitman (Apr. 17, 1851, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/607523141/' },
        { label: 'Lowndes County Chronicle — Wm. Gordon Adm’r & Whitman v. Bonnett (Dec. 18, 1851, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/607525908/' },
        { label: 'ADAH Alabama Supreme Court Case 4111 — Duramus v. Harrison & Whitman (1854 Transcript p. 3 & 26 Ala. 326)', url: 'https://digital.archives.alabama.gov/digital/collection/supreme_court/id/42324' },
        { label: '1855 Alabama State Census — Lowndes Co., p. 45: J. K. Whitman (Tracking Your Roots DSC01150)', url: 'https://www.trackingyourroots.com/images/1855Lowndes/DSC01150.JPG' },
        { label: 'ADAH Watts Files — Lowndes Circuit Clerk Bond, J. K. Whitman Surety Autograph (Aug. 8, 1864, ADAH 44489)', url: 'https://digital.archives.alabama.gov/digital/collection/cwrg/id/44489' },
        { label: 'ADAH Parsons Files — Oath of Office, James K. Whitman JP Beat 2 (Aug. 4, 1865, ADAH 50583)', url: 'https://digital.archives.alabama.gov/digital/collection/cwrg/id/50583' },
        { label: 'ADAH 1867 Voter Register — Lowndes Co. Vol. 1, p. 50 (Precinct 2 Clerk Lead: [J./F.] K. & Cecil D. Whitman, ADAH 3723)', url: 'https://digital.archives.alabama.gov/digital/collection/voter1867/id/3723' },
        { label: 'NARA Atlanta RG 21 — Montgomery Bankruptcy Case 693 (James K. Whitman, Apr. 25, 1868) & Case 798 (Cecil D. Whitman)', url: 'https://www.archives.gov/atlanta/finding-aids/rg21-74033237' },
        { label: '1870 U.S. Federal Census — Lowndesboro, AL Beat 2, Sheet 34 (James K. & Mary B. Whitman, Internet Archive)', url: 'https://archive.org/download/populationschedu0025unit/populationschedu0025unit.pdf#page=125' },
        { label: 'The Montgomery Advertiser — J. Beasley Mortgage Sale on James K. & Mary B. Whitman Deed (Dec. 31, 1870, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/355642301/' },
        { label: 'ADAH Watts Files — Cecil D. Whitman Letter to Gov. Watts (Feb. 11, 1864, Collateral Lead, ADAH 45843)', url: 'https://digital.archives.alabama.gov/digital/collection/cwrg/id/45843' },
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman (1889, pp. 923–929 entry 13904 & H. T. Carr Letters; pp. 940–941 entries 14104–14125, Internet Archive)', url: 'https://archive.org/download/historyofdescenda00farn/historyofdescenda00farn.pdf#page=958' },
        { label: 'Harrison Thomas Carr to Charles H. Farnam (Apr. 26–27, 1886, Farnam pp. 923–929, Entry 13904 Lists James Kast Tenth, Internet Archive)', url: 'https://archive.org/details/historyofdescenda00farn/page/n941/mode/1up' },
        { label: 'Lowndes County Historical Society IX:3 — Oakview Cemetery Survey (July 1976, p. 10, ADAH)', url: 'https://digital.archives.alabama.gov/digital/collection/hgpub/id/38904' },
        { label: 'Lowndes County, AL Probate Vouchers — Caroline M. Powell / Whitman & Tatum (1846–47, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8799/images/007736899_02879' },
        { label: 'Namesake Warning — 1843 Estate of James Powell (Misfiled under Seymour Powell Tab, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8799/images/007736899_03118' },
        { label: 'Lowndes Court House (1843 J. K. Whitman, Esq., p. 89) & 1840–60 Lowndes Censuses (Internet Archive)', url: 'https://archive.org/download/lowndescourthouse/lowndescourthouse.pdf#page=105' },
        { label: 'The Greenville Advocate — Lowndes County News Death Brief (Apr. 1, 1880, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/244614479/' }
      ],
      nextLookups: [
        'Inspect NARA Atlanta RG 21 Montgomery bankruptcy case 693 (James K. Whitman, Lowndes, Apr. 25, 1868 — separate from Cecil D. Whitman case 798 on May 18, 1868; check petition signature & age to distinguish elder James from son James K. Jr.).',
        'Pull Lowndes County Mortgage Book C pp. 257–258 (1866? joint deed by James K. & Mary B. Whitman to J. Beasley), Lowndes Circuit Court Mar. 1854 original note in Duramus v. Harrison & Whitman, William Gordon Dec. 1851 estate bond/vouchers, 1867 Voter Oath Book B pp. 180 & 187, and James K. Whitman’s Lowndes probate distribution.'
      ],
      chartNotes: 'The 1850 (sheet 123B), 1855 (p. 45), and 1870 (Beat 2 sheet 34: James K. 56 VA, Mary B. 51 SC, William 18, Harrison 16, Mary 11, Halifax 9) censuses plus two ADAH autographs (Aug. 8, 1864 bond & Aug. 4, 1865 Beat 2 JP oath) anchor his Lowndesboro life (note 1854 Supreme Court case 4111 / 26 Ala. 326 copies the Feb. 1, 1852 $1,500 note in a clerk’s hand — NOT autograph — and reversed/remanded with unknown final collection). NARA Atlanta RG 21 lists Montgomery bankruptcy case 693 "WHITMAN, JAMES K., Lowndes, 4/25/1868" separately from case 798 Cecil D. Whitman (5/18/1868; May 31, 1868 Advertiser warrant belongs to Cecil D., NOT James K.) — younger son James K. Jr. (b. Sept. 1847) remains a possible namesake until the petition is inspected. Leads not copied as scans: 1867 Lowndes Precinct 2 voter register Vol. 1 p. 50 clerk entry no. 1360 "[J./F.] K. Whitman"; Feb. 11, 1864 Cecil D. Whitman collateral letter (ADAH 45843); Farnam 1889 pp. 923–929 (entry 13904 listing James Kast tenth, preceding nephew Harrison T. Carr’s Apr. 26, 1886 recollections of Halifax/Huntsville — editorial linkage still conflicts with 1880 Henniker history) & pp. 940–941 (secondary; "Mary Irvin"); July 1976 Oakview Cemetery survey p. 10 (transcription only). Namesake caution: 1843 Lowndes probate accounts (frames 3118–3121) belong to decedent James Powell, NOT Seymour Powell; ADAH case 2692 constable Walter C. Whitman is a different man.',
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
      tagline: 'South Carolina–born wife of James Kast Whitman Sr. (1850 & 1860 Lowndes censuses)',
      summary:
        'South Carolina–born Mary B. Whitman enumerated in Lowndes County, Alabama in 1850 (sheet 123B, age 31, born South Carolina, with Virginia-born merchant James K. Whitmon and children Sarah K., Hugh B., Cecil, Margaret, and James) and 1860 (age 37, with 3-year-old M. B.). Secondary Whitman genealogy and daughter Mamie’s 1942 death index identify her as Mary Brown McCall, born January 15, 1818 in Camden, Kershaw County, South Carolina.',
      tidbits: [
        {
          title: '1850 & 1860 Lowndes County Censuses & Camden, SC Roots',
          text: 'The 1850 Lowndes District census (sheet 123B, lines 34–40) lists South Carolina–born Mary B. (31) alongside merchant James K. Whitmon (37, VA) and five children — including Hugh B. (echoing proposed father Hugh McCall) and Sarah K. (matching 1880 sister-in-law Sarah Cilley).',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/james-kast-whitman-1850-lowndes-census.pdf',
          title: 'James K. & Mary B. Whitmon [Whitman] Household — Oct. 21, 1850 Census (Lowndes Co., AL)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Lowndes District, Lowndes County, AL, sheet 123B, lines 34–40 (Internet Archive)',
          notes: 'Lists South Carolina-born Mary B. (31) with merchant James K. Whitmon (37, VA) and five children.'
        },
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
          file: 'sources/james-kast-whitman-sr-1870-lowndes-census.jpg',
          thumb: 'sources/thumbs/james-kast-whitman-sr-1870-lowndes-census.jpg',
          title: 'James K. & Mary B. Whitman with Mary (11) — June 10, 1870 Census (Beat 2, Lowndesboro, AL)',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Beat No. 2, Lowndesboro, Lowndes County, AL, M593 r.25, p. 34, dwelling 267, family 288, lines 33–40 (cont. p. 35; Internet Archive)',
          notes: 'Lists Mary B. Whitman (51, South Carolina, keeping house) with $1,200 real estate valuation on her line alongside James K. (56, VA, $500 personal) and four Alabama-born youths including Mary (11); enumerator valuation cannot settle legal title and schedule gives no maiden name or relationships.'
        }
      ],
      sources: [
        { label: '1850 U.S. Federal Census — Lowndes District, AL Sheet 123B (Whitman Household, Internet Archive)', url: 'https://archive.org/download/7thcensus0007unit/7thcensus0007unit.pdf#page=492' },
        { label: '1870 U.S. Federal Census — Lowndesboro, AL Beat 2, Sheet 34 (James K. & Mary B. Whitman, Internet Archive)', url: 'https://archive.org/download/populationschedu0025unit/populationschedu0025unit.pdf#page=125' },
        { label: 'The Montgomery Advertiser — J. Beasley Mortgage Sale on James K. & Mary B. Whitman Deed (Dec. 31, 1870, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/355642301/' },
        { label: 'Charles H. Farnam, History of the Descendants of John Whitman (1889, pp. 940–941 entry 14104, Internet Archive)', url: 'https://archive.org/download/historyofdescenda00farn/historyofdescenda00farn.pdf#page=958' },
        { label: 'Lowndes County Historical Society IX:3 — Oakview Cemetery Survey (July 1976, p. 10, ADAH)', url: 'https://digital.archives.alabama.gov/digital/collection/hgpub/id/38904' },
        { label: 'ADAH Watts Files — Cecil D. Whitman Letter (Feb. 11, 1864, Probable Collateral Lead, ADAH 45843)', url: 'https://digital.archives.alabama.gov/digital/collection/cwrg/id/45843' },
        { label: '1860 Lowndes County, AL Census & Mamie Powell 1942 AL Death Record', url: 'https://www.ancestry.com/' }
      ],
      nextLookups: [
        'Inspect Lowndes County Mortgage Book C pp. 257–258 (Sept. 28 [1866?] joint deed by James K. & Mary B. Whitman to J. Beasley), pre-1870 deeds explaining the $1,200 real estate valuation on Mary B.’s 1870 census line, original 1837 marriage return, and post-1874 estate records.'
      ],
      chartNotes: 'The 1850, 1860, and June 10, 1870 (Beat 2 sheet 34: Mary B., 51, SC, $1,200 real estate on her line) schedules plus J. Beasley’s Dec. 31, 1870 Montgomery Advertiser mortgage sale notice (Lowndes Mortgage Book C pp. 257–258, repeated Jan. 17, 1871; signatures and sale completion unestablished) document Mary B. alongside James K. Whitman without stating maiden surname McCall or explicit relationships; Farnam (1889, p. 940 entry 14104, secondary) names Mary Brown McCall (b. Camden, SC Jan. 15, 1818; d. Mar. 15, 1874) and the July 1976 Oakview Cemetery survey (p. 10, transcription only) reads "Mary B., consort of James K. Whitman, B. in Camden, S. C. 15th January, 1818 / D. 15th March, 1874" (explicitly linking only adjacent Willie R. to J. K. & M. B. Whitman; Cecil D. Whitman’s Feb. 11, 1864 letter ADAH 45843 does not name her). Verify via original marriage return, headstone photographs, and probate distribution.',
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
      tagline: 'Vermont-born Sioux City pioneer, 1875 Nebraska State Senator, Omaha smelter capitalist & Nome Gold Rush fatality',
      summary:
        'Born March 1836 in Vermont (Mt. Holly 1850 census places 15-year-old Charles Rustin in farmer Orlando B. Dickerman’s household; Sioux City June 6, 1860 census records 24-year-old Vermont-born C. B. Rustin and Ohio-born Mary, married within the year). Served as District 5 Nebraska State Senator and smelter in 1875, signed the 1880 Omaha branch-mint Senate memorial, and headed the 205 S. 37th St. household as "Broker, Cap’t’list" on Sheet 1A of the June 1, 1900 Omaha census (married 41 years) while sailing north to Cape Nome, Alaska — where he died of pneumonia on July 18, 1900 (buried Forest Lawn Cemetery, Omaha, Aug. 6, 1900).',
      tidbits: [
        {
          title: 'Mar. 28, 1849 Rutland Probate Guardian Order: Heir of James Rustin Under Sally L. Rustin',
          text: 'Two consecutive District of Rutland Probate Court orders in the Mar. 28, 1849 Rutland Weekly Herald (p. 3, certified by Register Henry Hall; Apr. 11 repeat counted once) record Mar. 20 applications for Apr. 16 hearings by "Sally L. Rustin, guardian of Charles B. Rustin" and immediately below by "Lincoln Andrus, guardian of Gilbert Rustin" to sell each ward’s undivided fifth (plus dower reversion) of the Wallingford village house and lot of "James Rustin, late of Wallingford," deceased intestate, putting proceeds at interest. This contemporary court record links James, Charles B., and Gilbert as heirs and helps explain Charles and Gilbert’s separate 1850 households (compare Andrus vs. census Andrews), though the printed orders call them heirs rather than sons, omit Sally’s maiden name/signature, and do not confirm a completed sale.',
          confidence: 'verified'
        },
        {
          title: 'Mount Holly, VT (1850) → Sioux City Newlyweds (1860) → 1875 Nebraska Senator & 1900 Sheet 1A',
          text: 'Newly audited primary schedules bridge his entire westward arc: age 15 with Orlando B. Dickerman in Mt. Holly, VT (Sept. 7, 1850) → newlywed farmer C. B. Rustin (24, VT) & Mary (24, OH, married within year) in Sioux City, IA (June 6, 1860, one sheet after brother Gilbert & mother Sarah) → 1875 Nebraska State Senator & smelter (age 39, District 5) → 1880 & 1900 Omaha (Sheet 1A line 50: "Chas B.", b. Mar. 1836, age 64, M-41, Broker / Capitalist at 205 S. 37th St.).',
          confidence: 'verified'
        },
        {
          title: 'Builder of Omaha Industry (Smelting, Board of Trade, Tramways & Iowa Frontier Service)',
          text: 'Listed as Omaha smelter in the 1875 Nebraska Legislative Manual (serving on Finance, Incorporations, and Railroads committees) and signer of the May 3, 1880 Omaha Board of Trade U.S. Senate mint memorial; regional histories also credit him with the Omaha Smelting & Refining Co. (ASARCO), Cable Tramway Co., and 1862–63 service as 1st Lt., Co. E, Iowa Northern Border Brigade.',
          confidence: 'verified'
        },
        {
          title: '“Back From Frozen North” — Died of Pneumonia in Nome City (July 18, 1900)',
          text: 'The Omaha Daily Bee (Aug. 6 front page & Aug. 7 p. 7 funeral report) recounted his final voyage north in May 1900 with John Coad, Ned French, and A. K. Lipe, offshore smallpox quarantine, Anvil Creek trek, fatal pneumonia July 18 in Nome City, and Aug. 6 funeral by Rev. H. C. Herring at 205 S. 37th St. with Forest Lawn interment.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/charles-bradley-rustin-1850-mt-holly-census.jpg',
          thumb: 'sources/thumbs/charles-bradley-rustin-1850-mt-holly-census.jpg',
          title: 'Charles Rustin (15, in Orlando B. Dickerman Household) — Sept. 7, 1850 Census (Mt. Holly, VT)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Mount Holly, Rutland County, Vermont, dwelling 1087, family 1110, lines 40–42 (Ancestry)',
          notes: 'Enumerates Vermont-born schoolboy Charles Rustin (15; ~1 yr high for Mar. 1836 birth) in the Mount Holly home of farmer Orlando B. Dickerman (54) — bridging Wallingford/Mt. Holly Rustin and Dickerman families.'
        },
        {
          file: 'sources/charles-bradley-rustin-1860-sioux-city-census.jpg',
          thumb: 'sources/thumbs/charles-bradley-rustin-1860-sioux-city-census.jpg',
          title: 'C. B. & Mary Rustin (Married Within Year) — June 6, 1860 Census (Sioux City, IA)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Sioux City, Woodbury County, Iowa, p. 9, dwelling 99, family 80, lines 27–28 (Ancestry)',
          notes: 'Lists C. B. Rustin (24, farmer, Vermont) and Mary (24, Ohio) marked married within the year, one page after brother Gilbert and mother Sarah Rustin.'
        },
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
          file: 'sources/charles-bradley-rustin-1900-omaha-census-1a.jpg',
          thumb: 'sources/thumbs/charles-bradley-rustin-1900-omaha-census-1a.jpg',
          title: 'Chas. B. Rustin (Head, 205 S. 37th St., Sheet 1A) — June 1, 1900 Census (Omaha, NE)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Omaha Ward 9, Douglas County, NE, ED 96, sheet 1A, line 50 (continues on sheet 1B)',
          notes: 'Supplies the previously missing head line of Family 9: Chas. B. Rustin (b. Mar. 1836, 64, M-41, Vermont, "Broker / Cap’t’list"); wife Mary W. & sons continue on Sheet 1B.'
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
      chartNotes: 'The Mar. 28, 1849 Rutland Weekly Herald probate orders prove Charles B. & Gilbert Rustin were heirs of intestate James Rustin of Wallingford under separate guardians Sally L. Rustin and Lincoln Andrus (without expressly stating "sons" or confirming a completed sale). Secondary leads (NOT copied): Past and Present of Sioux City and Woodbury County, Iowa (1904, pp. 800, 807) attributes two 1857 joint plats to C. B. Rustin (May 10 & June 8, 1857 — verify original signatures); Winona Evans Reeves’s 1916 Blue Book of Nebraska Women (pp. 138–139) explicitly links Charles Bradley Rustin & Mary Elizabeth Wilkins in Omaha and credits Charles with the frontier ride/telegram (retrospective compilation; verify in Gov. Kirkwood’s papers).',
      nextLookups: [
        'Inspect Rutland District Probate special sessions of Mar. 20 & Apr. 16, 1849 (original guardian applications, orders & guardian’s deeds) for Sally L. Rustin’s signature and explicit heirship of Charles B. & Gilbert Rustin.',
        'Woodbury County Recorder (Sioux City, IA): inspect original May 10, 1857 (C. B. Rustin & Co. Addition) and June 8, 1857 (Central Sioux City) plat acknowledgments for C. B. Rustin’s signature, plus post-1859 deeds naming Mary Rustin, Gov. Kirkwood papers for the frontier telegram, and 1875 Nebraska Senate journals/committee reports.'
      ],
      sources: [
        { label: 'Rutland Weekly Herald — District of Rutland Probate Guardian Orders for Charles B. & Gilbert Rustin (Mar. 28, 1849, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/519096245/' },
        { label: '1850 U.S. Federal Census — Mount Holly, VT (Charles Rustin in Orlando Dickerman Home, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8054/images/4206190_00731' },
        { label: 'Past and Present of Sioux City and Woodbury County, Iowa (1904, pp. 800 & 807 — 1857 Plat Leads, Internet Archive)', url: 'https://archive.org/download/pastpresentofsio00inmark/pastpresentofsio00inmark.pdf#page=807' },
        { label: '1860 U.S. Federal Census — Sioux City, IA p. 9 (C. B. & Mary Rustin, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7667/images/4230555_00451' },
        { label: '1900 U.S. Federal Census — Omaha Ward 9, ED 96, Sheet 1A (Chas. B. Rustin, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7602/images/4119887_00341' },
        { label: 'Nebraska Legislative Manual (1875, p. 6 — Senator C. B. Rustin, Smelter)', url: 'https://govdocs.nebraska.gov/epubs/L3000/H001-1875.pdf#page=5' },
        { label: 'Omaha Daily Bee — Funeral of Capt. C. B. Rustin (Aug. 7, 1900, p. 7 via Library of Congress)', url: 'https://tile.loc.gov/image-services/iiif/service:ndnp:nbu:batch_nbu_julius_ver01:data:sn99021999:00237284975:1900080701:0166/full/full/0/default.jpg' },
        { label: 'Congressional Record, U.S. Senate (May 3, 1880, p. 2942 — Omaha Mint Memorial, GovInfo)', url: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1880-pt3-v10/pdf/GPO-CRECB-1880-pt3-v10-28.pdf' },
        { label: 'Lead — Winona Evans Reeves, The Blue Book of Nebraska Women (1916, pp. 138–139, Google Books)', url: 'https://books.google.com/books?id=RBo1AQAAMAAJ&pg=PA138' }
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
      tagline: 'Ohio-born Sioux City newlywed (1860) & Omaha matriarch; Mary W. Wilkins on Frederick’s 1898 marriage return',
      summary: 'Enumerated in Sioux City, Iowa on June 6, 1860 (age 24, born Ohio, marked married within the year alongside C. B. Rustin, 24, Vermont) and across three Omaha censuses: 1880 (age 44), 1900 (recorded as Feb. 1836, age 64, married 41 years, 5 children born / 3 living), and 1910 (age 75). Named Mary W. (Wilkins) on son Frederick’s 1898 Haverhill marriage register.',
      tidbits: [
        {
          title: 'Sioux City Newlyweds (1860) & Birth-Year Conflict (1835 vs. 1836)',
          text: 'The June 6, 1860 Sioux City census (p. 9, dwelling 99) captures Ohio-born Mary (24) and C. B. Rustin (24, VT) marked married within the year, corroborating their 41-year marriage count in 1900. Across censuses her implied birth year favors Feb. 1836 (1860 age 24, 1880 age 44, 1900 "Feb. 1836, age 64"), conflicting by one year with her reported Feb. 4, 1835 birth date and 1910 age 75.',
          confidence: 'conflict'
        },
        {
          title: 'Secretary of Omaha First Church Mission Society (1891, 1894 & 1895 WBMI Reports)',
          text: 'Annual reports of the Woman’s Board of Missions of the Interior document "Mrs. C. B. Rustin" as secretary of the Omaha First Congregational Church auxiliary across three years: 1891 (23rd Report, p. 77 Omaha attendees list & p. 111 society secretary at "1623 Har[u/n]ey St."), 1894 (26th Report, p. 125 printing "305 So. 37th St."), and 1895 (27th Report, p. 116 printing "205 So. 37th St." — matching Frederick’s 1897 Phillips Academy catalogue and Capt. Rustin’s 1900 funeral notice; society contributions such as $51.10 in 1895 represent the auxiliary, not personal gifts).',
          confidence: 'verified'
        },
        {
          title: 'Frontier Teacher & Civic Lead (1916 Blue Book of Nebraska Women, pp. 138–139)',
          text: 'Winona Evans Reeves’s 1916 Blue Book of Nebraska Women (pp. 138–139, retrospective compilation) explicitly links "Mrs. Charles B. Rustin," Omaha, Mary Elizabeth Wilkins, and Charles Bradley Rustin, names her Omaha Garden Club president and active in civic associations, and prints an 1836 birth year (matching 1860–1900 censuses against the 1835 profile date; verify dates and roles independently).',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/charles-bradley-rustin-1860-sioux-city-census.jpg',
          thumb: 'sources/thumbs/charles-bradley-rustin-1860-sioux-city-census.jpg',
          title: 'C. B. & Mary Rustin (Married Within Year) — June 6, 1860 Census (Sioux City, IA)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Sioux City, Woodbury County, Iowa, p. 9, dwelling 99, family 80, lines 27–28 (Ancestry)',
          notes: 'Lists Ohio-born Mary (24, $75 personal estate) with Vermont-born C. B. Rustin (24), both marked married within the year.'
        },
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
          file: 'sources/mary-elizabeth-wilkins-1895-wbmi-omaha.pdf',
          title: 'Mrs. C. B. Rustin, Secretary of Omaha 1st Church Society (205 So. 37th St.) — 1895 WBMI 27th Report (p. 116)',
          year: 1895,
          type: 'vital',
          citation: 'Twenty-Seventh Annual Report of the Woman’s Board of Missions of the Interior (Chicago, 1895), title & p. 116 (Google Books)',
          notes: 'Lists "Mrs. C. B. Rustin, 205 So. 37th St." as secretary of Omaha 1st Church society ($51.10 society contribution, not a personal gift); address agrees with 1897/1900 records while preserving the 1894 report’s "305 So. 37th St." discrepancy.'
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
        { label: '1860 U.S. Federal Census — Sioux City, IA p. 9 (C. B. & Mary Rustin, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7667/images/4230555_00451' },
        { label: 'Woman’s Board of Missions of the Interior — 23rd Annual Report (1891, pp. 77 & 111, 1623 Har[u/n]ey St., Google Books)', url: 'https://books.google.com/books?id=SdhMAAAAMAAJ&pg=PA111' },
        { label: 'Woman’s Board of Missions of the Interior — 26th Annual Report (1894, p. 125, 305 So. 37th St. Discrepancy, Google Books)', url: 'https://books.google.com/books?id=sAPohUp2_xQC&pg=PA125' },
        { label: 'Woman’s Board of Missions of the Interior — 27th Annual Report (1895, p. 116, Mrs. C. B. Rustin, 205 So. 37th St., Google Books)', url: 'https://books.google.com/books?id=OthMAAAAMAAJ&pg=PA116' },
        { label: 'Lead — Winona Evans Reeves, The Blue Book of Nebraska Women (1916, pp. 138–139, 1836 vs. 1835 Conflict, Google Books)', url: 'https://books.google.com/books?id=RBo1AQAAMAAJ&pg=PA138' },
        { label: '1880, 1900 & 1910 Omaha Censuses & 1898 Haverhill, MA Marriage Register', url: 'https://www.ancestry.com/' },
        { label: 'Yale Sheffield Class of 1895 Quindecennial Record (1912, Internet Archive)', url: 'https://archive.org/download/quindecennialrec00yalerich/quindecennialrec00yalerich.pdf#page=148' }
      ],
      nextLookups: [
        'Test the three WBMI Omaha addresses (1891 "1623 Har[u/n]ey St.", 1894 "305 So. 37th St.", 1895 "205 So. 37th St.") against 1891–95 Omaha city directories, check Omaha Garden Club presidential correspondence, and retrieve the 1859–60 Woodbury County marriage return and Ohio birth record.'
      ],
      chartNotes: 'The 1860 Sioux City census (age 24, married within year), 1880/1900 Omaha schedules, and 1916 Blue Book of Nebraska Women (pp. 138–139) favor a Feb. 1836 birth year over 1835 (1910 census age 75). WBMI reports confirm her 1891–95 Omaha First Church society secretaryship while preserving the 1894 "305" vs. 1895 "205 So. 37th St." and 1891 "1623 Har[u/n]ey St." printings (society contributions are not personal donations).',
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
      tagline: '40-year Haverhill shoe manufacturer (82 Main St.), North Church clerk & library trustee; son of Moses How & Harriet Gale',
      summary: 'Born July 13, 1846 in Haverhill, Massachusetts to Methuen-born Moses How and Haverhill-born Harriet N. Gale (verified by his Oct. 14, 1868 Haverhill marriage register #122 and Dec. 14, 1912 Massachusetts death certificate #702). Married Frances H. Seeley on October 14, 1868 (officiated by bride’s father Rev. R. H. Seeley). Manufactured shoes in Haverhill for 40 years (Kimball Block in 1880; 23 Essex St. by 1889–1902) while residing at 82 Main Street, serving as North Congregational Church clerk and Haverhill Public Library trustee. Died Dec. 14, 1912 at 82 Main Street of heart disease/chronic myocarditis; buried Dec. 17 at Linwood Cemetery.',
      tidbits: [
        {
          title: 'Oct. 14, 1868 Haverhill Marriage (#122) & Dec. 14, 1912 Death Certificate (#702)',
          text: 'Both primary Massachusetts vital returns lock his parents as Moses How (Methuen) and Harriet N. Gale (Haverhill), his Oct. 14, 1868 marriage to Frances H. Seeley (both 22, officiated by Rev. R. H. Seeley), his 82 Main St. residence, heart-disease death Dec. 14, 1912 (informant Mrs. George C. How), and Dec. 17 burial at Linwood Cemetery (note: death cert enters age 65y 11m 7d vs. July 13, 1846 birth, age 66).',
          confidence: 'verified'
        },
        {
          title: '1880 Census, Haverhill Board of Trade (1889), Library Life Trustee (1890–1910) & Trade Listings',
          text: 'The 1880 Haverhill Ward 1 census (ED 182 p. 53, 82 Main St., spelled "Howe") enumerates George (34, shoe manufacturer), Frances (33, CT), Grace (8), and Jennett[e] (2); Greenough’s 1880 directory (p. 260) lists George C. How at Kimball Block, Washington St., and the 1911 St. Louis Shoe and Leather Encyclopedia (pp. 47, 59) still lists "How, Geo. C., Haverhill, Mass." separately from C. M. How. Civic publications document his leadership: Haverhill, Massachusetts: An Industrial and Commercial Center (Board of Trade, 1889, pp. 7–10) lists George C. How among the Board’s vice presidents (p. 8) and on the Standing Committee on Manufacturing and Mercantile Affairs (p. 10); Haverhill Board of Trade’s History of the City of Haverhill (1905, p. 99) and the Haverhill Public Library Trustees’ Annual Reports for 1905–1909 record his 1890 life election as Trustee and continuous Library Committee service (corporate reports signed in print by secretary Albert L. Bartlett — no individual drafting attributed to How); and the 1907 Report’s Whittier Centenary Exhibition account (pp. 34–38, reprinting the Apr. 25, 1908 Haverhill Gazette) credits George C. How (separately from James How) among donors/lenders to the exhibition (no specific item assigned).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/how-seeley-1868-ma-marriage.jpg',
          thumb: 'sources/thumbs/how-seeley-1868-ma-marriage.jpg',
          title: 'George C. How & Frances H. Seeley — Oct. 14, 1868 Haverhill Marriage Register (#122)',
          year: 1868,
          type: 'marriage',
          citation: 'Massachusetts Marriage Register, Haverhill, Essex County, p. 7 / archival p. 189, #122 (Oct. 14, 1868)',
          notes: 'Locks Oct. 14, 1868 marriage of George C. How (22, shoe mfr., parents Moses & Harriet N. How) and Frances H. Seeley (22, parents Raymond H. & Catharine L. Seeley), officiated by Rev. R. H. Seeley.'
        },
        {
          file: 'sources/george-calvin-how-1880-haverhill-census.jpg',
          thumb: 'sources/thumbs/george-calvin-how-1880-haverhill-census.jpg',
          title: 'George & Frances How(e) with Grace F. (8) — 1880 U.S. Census (Haverhill, MA)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Ward 1, Haverhill, Essex County, MA, ED 182, p. 53, lines 2–5 (82 Main St.)',
          notes: 'Replaces quarantined census page with true 82 Main St. family (spelled Howe): George 34 shoe manufacturer, Frances 33 CT, Grace 8, Jennett[e] 2.'
        },
        {
          file: 'sources/george-calvin-how-1880-haverhill-directory.jpg',
          thumb: 'sources/thumbs/george-calvin-how-1880-haverhill-directory.jpg',
          title: 'George C. How (Shoe Manufacturer, Kimball Block) — 1880 Haverhill Directory (p. 260)',
          year: 1880,
          type: 'vital',
          citation: 'Greenough’s Haverhill City Directory (1880), p. 260 ("Shoe Manufacturers", Internet Archive)',
          notes: 'Lists George C. How among Haverhill shoe manufacturers at Kimball Block, Washington Street.'
        },
        {
          file: 'sources/george-calvin-how-1889-board-of-trade.pdf',
          title: 'Haverhill Board of Trade Vice President & Manufacturing Committee — 1889 Publication (pp. 7–10)',
          year: 1889,
          type: 'vital',
          citation: 'Haverhill, Massachusetts: An Industrial and Commercial Center (Board of Trade, 1889), title & pp. 7–10 (Internet Archive)',
          notes: 'Lists George C. How among Board of Trade Vice Presidents (p. 8) and on the Standing Committee on Manufacturing and Mercantile Affairs (p. 10); organization account dated 1888.'
        },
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
          file: 'sources/george-calvin-how-1907-whittier-exhibition.pdf',
          title: 'Whittier Centenary Exhibition Contributor List — 1907 Haverhill Public Library Report (pp. 34–38)',
          year: 1907,
          type: 'vital',
          citation: '33rd Annual Report of the Trustees of the Haverhill Public Library (for 1907, pub. 1908), pp. 34–38 (Google Books)',
          notes: 'Reprints the Apr. 25, 1908 Haverhill Gazette exhibition account and lists George C. How (separately from James How) on p. 38 among those making gifts or loans (no specific item assigned to George).'
        },
        {
          file: 'sources/george-calvin-how-1911-shoe-leather-enc.pdf',
          title: 'Geo. C. How, Haverhill, Mass. — 1911 Shoe and Leather Encyclopedia (pp. 47, 59)',
          year: 1911,
          type: 'vital',
          citation: 'Shoe and Leather Encyclopedia (Shoe and Leather Gazette, St. Louis, 1911), cover, pp. 47 & 59 (Internet Archive)',
          notes: 'Lists "How, Geo. C., Haverhill, Mass." (p. 59, fifth line, separate from C. M. How immediately above) among 1,200 American shoe manufacturers.'
        },
        {
          file: 'sources/george-calvin-how-1912-ma-death-cert.jpg',
          thumb: 'sources/thumbs/george-calvin-how-1912-ma-death-cert.jpg',
          title: 'George C. How — Dec. 14, 1912 Massachusetts Certificate of Death (#702)',
          year: 1912,
          type: 'death',
          citation: 'Massachusetts Vital Records, Haverhill Deaths 1912, p. 357, #702 (Dec. 14, 1912; Ancestry)',
          notes: 'Names parents Moses How (Methuen) & Harriet Gale (Haverhill), informant Mrs. George C. How, residence 82 Main St., chronic myocarditis, and Linwood Cemetery burial Dec. 17.'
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
          file: 'sources/frances-hooker-seeley-1913-ma-death-cert.jpg',
          thumb: 'sources/thumbs/frances-hooker-seeley-1913-ma-death-cert.jpg',
          title: 'Frances Seeley How — Jan. 1, 1913 Massachusetts Certificate of Death (#3)',
          year: 1913,
          type: 'death',
          citation: 'Massachusetts Vital Records, Haverhill Deaths 1913, p. 362, #3 (Jan. 1, 1913; Ancestry)',
          notes: 'Identifies Frances Seeley How as widow of George Calvin How at 82 Main St.'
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
        { label: 'Massachusetts Marriage Register — George C. How & Frances H. Seeley (#122, Oct. 14, 1868 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139170-00189' },
        { label: '1880 U.S. Federal Census — Haverhill, MA ED 182, p. 53 (Internet Archive)', url: 'https://archive.org/download/10thcensus0529unit/page/n479.jpg' },
        { label: 'Greenough’s 1880 Haverhill Directory (p. 260 — Shoe Manufacturers, Internet Archive)', url: 'https://archive.org/download/greenoughsdirect1880unse/page/n564.jpg' },
        { label: 'Haverhill Board of Trade — An Industrial and Commercial Center (1889, pp. 7–10, Internet Archive)', url: 'https://archive.org/download/haverhillmassach00have/haverhillmassach00have.pdf#page=22' },
        { label: 'Haverhill Board of Trade — History of the City of Haverhill (1905, p. 99 Library Trustees, Internet Archive)', url: 'https://archive.org/download/historyofcityofh00have/historyofcityofh00have.pdf#page=107' },
        { label: 'Haverhill Public Library — Trustees’ Annual Reports (1905–09: Life Election 1890, Google Books)', url: 'https://books.google.com/books?id=OyJFAQAAMAAJ&pg=PA3' },
        { label: 'Haverhill Public Library 1907 Report — Whittier Centenary Exhibition Contributors (pp. 34–38, Google Books)', url: 'https://books.google.com/books?id=OyJFAQAAMAAJ&pg=RA2-PA38' },
        { label: 'Shoe and Leather Encyclopedia (St. Louis, 1911, pp. 47 & 59: Geo. C. How, Internet Archive)', url: 'https://archive.org/download/shoeleatherencyc00sain/shoeleatherencyc00sain.pdf#page=59' },
        { label: 'Congregational Library & Archives — RG5027 North Church Records Finding Aid (p. 22: 1908 Appreciation & Clerk Records)', url: 'https://www.congregationallibrary.org/wp-content/uploads/2023/08/HaverhillMAFirst-5027.pdf#page=25' },
        { label: 'Haverhill Public Library — MSS 55, MSS-B, MSS 86 (George How House) & HG1 Finding Aids', url: 'https://haverhillpl.org/wp-content/uploads/2024/08/Winfield_Scott_Thomas_WPA_FA_rvsd2024.pdf#page=8' },
        { label: 'Massachusetts Certificate of Death — George C. How (#702, Dec. 14, 1912 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b132141-00357' },
        { label: 'Massachusetts Certificate of Death — Frances Seeley How (#3, Jan. 1, 1913 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b132251-00362' },
        { label: '1870 & 1900 Haverhill Censuses (Ward 1 / 82 Main St., Internet Archive)', url: 'https://archive.org/download/12thcensusofpopu641unit/12thcensusofpopu641unit.pdf#page=677' },
        { label: 'The Boston Globe — Death of George C. How(e) (Dec. 14, 1912, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/430647847/' }
      ],
      nextLookups: [
        'Congregational Library & Archives RG5027 (North Church, Haverhill): inspect Box 1 f. 17 (1908 George C. How appreciation), Box 1 f. 15 (clerk’s reports 1895–1910), and Box 2 vols. 2–3 (clerk’s records spanning 1878).',
        'Haverhill Public Library Special Collections: inspect MSS 55 (North Church 1896–1916 record book, container 9), MSS-B (undated How folder, box 6), MSS 86 container 2 f. 38 (1934 Winfield Scott Thomas WPA artwork of George How House, 204–206 / formerly 82–84 Main St.), and HG1 (1/19 Whittier Centennial 1907 loan register; 9/145 Haverhill Board of Trade 1892–1905).'
      ],
      chartNotes: 'The 1868 Haverhill marriage register and 1912 death certificate lock his parents as Moses How (Methuen) and Harriet N. Gale (Haverhill); note a 1-year age discrepancy on his 1912 death return (65y 11m 7d vs. July 13, 1846 birth in 1900 census & Haverhill births). 1905–09 Haverhill Public Library Trustees’ Reports confirm his 1890 life election and Library Committee service (reports signed by secretary Albert L. Bartlett — no individual drafting attributed to How). Archival finding aids RG5027, MSS 55, MSS-B, MSS 86, and HG1 are recorded as manuscript lookups only.',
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
      tagline: 'Daughter of Rev. Raymond H. Seeley & Catharine L. Cowles; wife of George C. How (1868 marriage & 1913 MA death cert)',
      summary: 'Born August 31, 1846 in Farmington, Connecticut (corroborated by the 1850 Springfield census, 1865 Essex North sketch, and 1900 Haverhill census; her 1913 death certificate enters Aug. 31, 1847 / "Farrington, Conn."), daughter of Rev. Raymond Hoyt Seeley and Catharine Lucina Cowles (both parents proved directly by her Oct. 14, 1868 Haverhill marriage register #122, officiated by her father). Married shoe manufacturer George Calvin How and raised their family at 82 Main Street, Haverhill (four children born, two living in 1900). Died January 1, 1913 at 9:30 a.m. at 82 Main Street of arteriosclerosis/chronic myocarditis, just 18 days after her husband; buried January 4 at Linwood Cemetery.',
      tidbits: [
        {
          title: 'Oct. 14, 1868 Haverhill Marriage Register (#122) Proves Both Parents',
          text: 'Haverhill Marriage Entry #122 (Oct. 14, 1868, officiated by bride’s father Rev. R. H. Seeley) names Frances H. Seeley (age 22, favoring 1846) as daughter of Raymond H. & Catharine L. Seeley (clerically entering birthplace "Farmington NH" vs. Connecticut on the 1850/1880/1900 censuses and 1913/1943 death certificates) — directly upgrading Catharine L. Cowles to verified mother.',
          confidence: 'verified'
        },
        {
          title: '1850 Springfield Childhood, 1865 Essex North Sketch & 1913 Death Certificate (#3)',
          text: 'Appears at age 4 (CT) with Raymond H. & Catharine Seeley in 1850 Springfield; the 1865 Essex North ministerial sketch supplies full name "Frances Hooker" and birth Aug. 31, 1846; her Jan. 1, 1913 Haverhill death certificate (#3, informant Miss Caroline T. How, Linwood Cemetery Jan. 4) records widowhood of George Calvin How and parents Raymond H. Seeley (Norwalk) & "Catherine C. Coles" [clerical for Catharine L. Cowles] while printing birth year Aug. 31, 1847.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/raymond-hoyt-seeley-1850-springfield-census.jpg',
          thumb: 'sources/thumbs/raymond-hoyt-seeley-1850-springfield-census.jpg',
          title: 'Rev. Raymond H. & Catharine Seeley with Frances H. (4) — Aug. 8, 1850 Census (Springfield, MA)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Springfield, Hampden County, MA, dwelling 666, family 762, lines 5–8 (Aug. 8, 1850)',
          notes: 'Lists Frances H. Seeley (age 4, born Connecticut — supporting 1846 over 1847) in parents Raymond H. (38) and Catharine’s (33) Springfield household.'
        },
        {
          file: 'sources/how-seeley-1868-ma-marriage.jpg',
          thumb: 'sources/thumbs/how-seeley-1868-ma-marriage.jpg',
          title: 'George C. How & Frances H. Seeley — Oct. 14, 1868 Haverhill Marriage Register (#122)',
          year: 1868,
          type: 'marriage',
          citation: 'Massachusetts Marriage Register, Haverhill, Essex County, p. 7 / archival p. 189, #122 (Oct. 14, 1868)',
          notes: 'Proves Frances H. Seeley (22) is daughter of Raymond H. and Catharine L. Seeley; officiated by Rev. R. H. Seeley (clerically enters birthplace "Farmington NH").'
        },
        {
          file: 'sources/george-calvin-how-1880-haverhill-census.jpg',
          thumb: 'sources/thumbs/george-calvin-how-1880-haverhill-census.jpg',
          title: 'George & Frances How(e) with Grace F. (8) — 1880 U.S. Census (Haverhill, MA)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Ward 1, Haverhill, Essex County, MA, ED 182, p. 53, lines 2–5 (82 Main St.)',
          notes: 'Lists Frances How(e) (33, CT) with husband George (34) and daughters Grace (8) and Jennett[e] (2) at 82 Main St.'
        },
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
          file: 'sources/george-calvin-how-1912-ma-death-cert.jpg',
          thumb: 'sources/thumbs/george-calvin-how-1912-ma-death-cert.jpg',
          title: 'George C. How — Dec. 14, 1912 Massachusetts Certificate of Death (#702)',
          year: 1912,
          type: 'death',
          citation: 'Massachusetts Vital Records, Haverhill Deaths 1912, p. 357, #702 (Dec. 14, 1912; Ancestry)',
          notes: 'Records Mrs. George C. How as informant on husband George C. How’s Dec. 14, 1912 death certificate.'
        },
        {
          file: 'sources/frances-hooker-seeley-1913-ma-death-cert.jpg',
          thumb: 'sources/thumbs/frances-hooker-seeley-1913-ma-death-cert.jpg',
          title: 'Frances Seeley How — Jan. 1, 1913 Massachusetts Certificate of Death (#3)',
          year: 1913,
          type: 'death',
          citation: 'Massachusetts Vital Records, Haverhill Deaths 1913, p. 362, #3 (Jan. 1, 1913; Ancestry)',
          notes: 'Records widow of George Calvin How dying Jan. 1, 1913 at 82 Main St., parents Raymond H. Seeley & "Catherine C. Coles", Linwood Cemetery Jan. 4; prints Aug. 31, 1847 / "Farrington, Conn." (conflicting with 1846 in 1850/1900 censuses & 1865 sketch).'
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
        { label: '1850 U.S. Federal Census — Springfield, MA Family 762 (Seeley Household, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8054/images/4199348_00098' },
        { label: 'Massachusetts Marriage Register — George C. How & Frances H. Seeley (#122, Oct. 14, 1868 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139170-00189' },
        { label: '1880 U.S. Federal Census — Haverhill, MA ED 182, p. 53 (Internet Archive)', url: 'https://archive.org/download/10thcensus0529unit/page/n479.jpg' },
        { label: 'Haverhill Public Library — MSS-B Biographical Files (How & Seeley) & MSS 86 (George How House 82–84 Main St.)', url: 'https://haverhillpl.org/wp-content/uploads/2023/09/Haverhill_Public_Library_Biographical_File_Collection.pdf#page=14' },
        { label: 'Massachusetts Certificate of Death — George C. How (#702, Dec. 14, 1912 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b132141-00357' },
        { label: 'Massachusetts Certificate of Death — Frances Seeley How (#3, Jan. 1, 1913 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b132251-00362' },
        { label: 'Essex North Association Sketch (1865, pp. 215–216 — Frances Hooker, b. Aug. 31, 1846, Internet Archive)', url: 'https://archive.org/download/contributionstoe00esse/contributionstoe00esse.pdf#page=231' },
        { label: 'The Boston Globe — Mrs. George C. How Obituary (Jan. 1, 1913, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/430621758/' }
      ],
      nextLookups: [
        'Haverhill Public Library Special Collections: check MSS-B (box 6 How & box 9 Seeley undated surname folders), MSS 86 container 2 f. 38 (1934 WPA artwork of 82–84 / 204–206 Main St.), and Congregational Library RG5027 box 3 folders 10–11 for any North Church signatures.'
      ],
      chartNotes: 'The 1868 Haverhill marriage register directly proves Catharine L. Seeley (Cowles) as her mother (upgraded to verified parent), and the 1865 Essex North sketch supplies middle name "Hooker" and birth Aug. 31, 1846 (confirming 1850/1900 censuses against the 1847 typo on her 1913 death certificate). Note the 1882 Pentucket Housewife lists recipe credits for "Mrs. R. H. Seeley", "Phebe How", and "Mrs. M. C. How" — none securely identifies Frances (do NOT assign "Mrs. R. H. Seeley" on married name alone).',
    },

    // -----------------------------------------------------------------------
    // GENERATION 6 — LOWNDES CO. CLERK, REV. RICE, WHITMAN–KAST, VERMONT RUSTIN & PARIS PASTOR (10 people)
    // -----------------------------------------------------------------------
    {
      id: 'rev-william-rice',
      name: 'Rev. William Rice',
      dates: 'c. 1787 – after 1860',
      birthYear: 1787,
      birthPlace: 'Virginia',
      branch: 'powell',
      generation: 6,
      status: 'verified',
      tagline: 'Virginia-born Methodist Protestant minister (NOT Baptist!) in Lowndes Co., AL (1840–50) & Escambia Co., FL (1860)',
      summary:
        'Virginia-born Methodist Protestant clergyman (correcting the earlier Baptist label!) documented in the 1840 Lowndes County census, 1841–43 Lowndes County Chronicle extracts ("Methodist-Protestant church"), and the Sept. 17, 1850 Lowndes District census (sheet 104, family 16: William Rice, 63, "M P Clergyman", Virginia, with Georgia-born Charlotte, 57, Wesley P., 22, Rebecca C., 19, and Josephine J., 17). Named with first wife Charlotte Huddleston in Josephine Judson (Rice) Powell’s 1909 Alabama Christian Advocate obituary abstract; by June 1860 a matching Virginia-born Wm. Rice (73) appears in Escambia County, Florida with second wife Elizabeth (25, GA) near W. P. Rice.',
      tidbits: [
        {
          title: '1831–34 Alabama Methodist Protestant Conferences Alongside Seymour Powell (Big Swamp & Cedar Creek)',
          text: 'Contemporary Baltimore issues of Mutual Rights and Methodist Protestant prove his early Alabama ministry two decades before daughter Josephine married Seymour H. Powell: (1) Dec. 16, 1831 (pp. 397–398, Sept. 15, 1831 conference at Lebanon, Big Swamp Circuit, Seymour Powell Secretary) lists Wm. Rice as Big Swamp Deacon, elected to elders’ orders, co-manager of the presidential election, and placed with John Crumpton in charge of Big Swamp; (2) Feb. 22, 1833 (front page, Seymour Powell’s Lowndes dispatch dated Jan. 15, 1833 reporting the Oct. 17, 1832 Catoma camp ground conference) lists Elder William Rice on the newly united Cedar Creek Circuit; (3) Aug. 16, 1833 (p. 264) records a joint subscription remittance by "Seymoure Powell, for himself, and Wm. Rice"; and (4) Jan. 17, 1834 (front page, Oct. 16, 1833 Dallas Co. conference certified by S. Powell) marks Elder *William Rice absent yet assigns him assistant on Cedar Creek.',
          confidence: 'verified'
        },
        {
          title: '1839–57 Alabama Press: Weddings, Hayneville Courthouse Committee, School Petition & Circuit Preaching',
          text: 'Seven newly audited Alabama press notices trace his Lowndes and central Alabama ministry: officiated Lowndes marriages of Thomas J. Judge & Susan Graves (Feb. 2, 1839 Daily Selma Reporter p. 3; problematic "17th inst." date needs civil return) and William Zeigler & Nancy Graves (Sept. 15, 1857 Wetumpka Spectator p. 2, married Sept. 10 — distinct from the unverified Sept. 6 Wheeler marriage lead); served on the Oct. 1841 Hayneville courthouse committee (with John Varner, John L. Powell, and E. Marvin) obtaining Judge John D. Phelan’s published sentencing address to Isaac Davis (Dec. 18, 1841 Huntsville Democrat p. 4); named prospective speaker alongside Rev. P. S. Alexander for the Union Juvenile Bible Society at Hayneville’s M.P. Church (Aug. 24, 1850 Hayneville Chronicle p. 2; delivery unproved); headed the June 24, 1851 Hayneville Academies petition as "Wm. Rice, Sen." while "Wm. A. Rice" signed separately in the right column (July 10, 1851 Chronicle p. 4); cited as Lowndes reference for Miss Jessie E. Gill’s Montgomery M.P. Church school (Jan. 10, 1855 Weekly Advertiser p. 3); and announced as expected minister for the July 11–12 Rocky Mount Circuit quarterly meeting at Prattville (June 25, 1857 Autauga Citizen p. 2; attendance unproved).',
          confidence: 'verified'
        },
        {
          title: 'Denomination Corrected: Methodist Protestant Clergyman (1841–43 Chronicle & 1850 Census)',
          text: 'Both the Sept. 17, 1850 Lowndes District census (explicitly reading "M P Clergyman") and 1841–43 Lowndes County Chronicle church reports (quoted in Russell, Lowndes Court House pp. 78–79) identify Rev. William Rice as a Methodist Protestant minister — refuting the earlier Baptist attribution. (1850 Lowndes and 1860 Escambia Schedule 2 returns also record 8 and 5 unnamed enslaved people under his name.)',
          confidence: 'verified'
        },
        {
          title: '1850 Lowndes Household Corroborates 1909 Obituary & 1860 Escambia Co., FL Continuation',
          text: 'The 1850 Lowndes household places Josephine J. (17, AL) directly with William (63, VA) and Charlotte (57, GA), matching the Feb. 18, 1909 Alabama Christian Advocate abstract calling Charlotte his first wife; by June 29, 1860 (Escambia Co., FL, family 88, near son W. P. Rice), Virginia-born Wm. Rice (73) is enumerated with younger wife Elizabeth (25, GA) and two young children.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/seymour-powell-jr-1831-mp-alabama-minutes.jpg',
          thumb: 'sources/thumbs/seymour-powell-jr-1831-mp-alabama-minutes.jpg',
          title: 'Alabama M.P. Conference Minutes (Wm. Rice Elected Elder, Seymour Powell Sec.) — Dec. 16, 1831 Methodist Protestant (p. 397)',
          year: 1831,
          type: 'newspaper',
          citation: 'Mutual Rights and Methodist Protestant (Baltimore), Vol. 1, No. 50, Dec. 16, 1831, p. 397 (cont. pp. 398, 400; Internet Archive)',
          notes: 'Reports Sept. 15, 1831 Alabama Annual Conference at Lebanon, Big Swamp Circuit (Seymour Powell Secretary & Lay Delegate): Wm. Rice listed as Big Swamp Deacon, elected to elders’ orders, co-manager of presidential election, and (p. 398) placed with John Crumpton in charge of Big Swamp. (See Seymour Powell Jr.’s profile for the Feb. 22, 1833 & Jan. 17, 1834 conference scans.)'
        },
        {
          file: 'sources/william-rice-1850-lowndes-census.pdf',
          title: 'Rev. William & Charlotte Rice with Josephine J. (17) — Sept. 17, 1850 Census (Lowndes Dist., AL)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Lowndes District, Lowndes County, AL, sheet 104, family 16 (Sept. 17, 1850; Internet Archive)',
          notes: 'Records William Rice (63, "M P Clergyman" [Methodist Protestant], born Virginia) with Charlotte (57, GA), Wesley P. (22), Rebecca C. (19), and Josephine J. (17, AL).'
        },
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
        { label: 'Mutual Rights & Methodist Protestant — Alabama Conference Minutes (Dec. 16, 1831, pp. 397–398, Internet Archive)', url: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1831-12-16_1_50/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1831-12-16_1_50.pdf#page=5' },
        { label: 'Mutual Rights & Methodist Protestant — Lowndes Co. Jan. 15, 1833 Dispatch (Feb. 22, 1833, front page, Internet Archive)', url: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1833-02-22_3_8/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1833-02-22_3_8.pdf#page=1' },
        { label: 'Mutual Rights & Methodist Protestant — "Seymoure Powell, for himself, and Wm. Rice" Remittance (Aug. 16, 1833, p. 264, Internet Archive)', url: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1833-08-16_3_33/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1833-08-16_3_33.pdf#page=8' },
        { label: 'Mutual Rights & Methodist Protestant — Certified Alabama Minutes (*William Rice Absent, Jan. 17, 1834, p. 17, Internet Archive)', url: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1834-01-17_4_3/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1834-01-17_4_3.pdf#page=1' },
        { label: 'The Daily Selma Reporter — Judge–Graves Wedding Officiant Rev. Wm. Rice (Feb. 2, 1839, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/571077792/' },
        { label: 'The Democrat (Huntsville) — Hayneville Public Meeting & Judge Phelan Reply (Dec. 18, 1841, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/348705872/' },
        { label: 'Lead — Fifth M.P. General Conference, Baltimore (May 1850, IA mislabeled 1842, p. 5: W. Rice* Absent, Internet Archive)', url: 'https://archive.org/download/per_journal-of-the-general-conference-of-the-metho_1842/per_journal-of-the-general-conference-of-the-metho_1842.pdf#page=2' },
        { label: 'Hayneville Chronicle — Union Juvenile Bible Society Prospective Speaker (Aug. 24, 1850, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/607518812/' },
        { label: '1850 U.S. Federal Census — Lowndes District, AL Sheet 104 (William Rice, M.P. Clergyman, Internet Archive)', url: 'https://archive.org/download/7thcensus0007unit/7thcensus0007unit.pdf#page=453' },
        { label: 'Hayneville Chronicle — Hayneville Academies Petition Headed by Wm. Rice, Sen. (July 10, 1851, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/607524017/' },
        { label: 'The Weekly Advertiser (Montgomery) — Miss Jessie E. Gill School Reference (Jan. 10, 1855, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/349597823/' },
        { label: '1855 & 1866 Alabama State Census Leads — Lowndes Co. Wm Rice sen./Sr. (Tracking Your Roots DSC01147, 1166, 1181, 1237)', url: 'https://www.trackingyourroots.com/images/1855Lowndes/DSC01147.JPG' },
        { label: 'Namesake Exclusions — 1855 Wm A Rice (DSC01151) & 1866 W A Rice (DSC01213, Tracking Your Roots)', url: 'https://www.trackingyourroots.com/images/1855Lowndes/DSC01151.JPG' },
        { label: 'The Autauga Citizen (Prattville) — Rocky Mount Circuit Quarterly Meeting Notice (June 25, 1857, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/307771985/' },
        { label: 'Wetumpka Spectator — Zeigler–Graves Wedding Officiant Rev. Wm. Rice (Sept. 15, 1857, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/577386349/' },
        { label: 'Lowndes County Chronicle Extracts (1841–43, Methodist-Protestant Church, Russell p. 78–79, Internet Archive)', url: 'https://archive.org/download/lowndescourthouse/lowndescourthouse.pdf#page=94' },
        { label: '1860 U.S. Federal Census — Escambia County, FL Family 88 (Wm. & Elizabeth Rice, Internet Archive)', url: 'https://archive.org/download/populationschedu106unit/populationschedu106unit.pdf#page=423' },
        { label: 'Alabama Christian Advocate Abstract (Feb. 18, 1909, FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-C3SH-W367-6' }
      ],
      nextLookups: [
        'Check Maryland State Archives Methodist Protestant microfilm reels SC 3879/3881 (SCM 8673-7 / 8674-1 for Charlotte late 1855–56; SCM 8675-1 for William from Feb. 1867) and ADAH Church Records box 023/folder 003 (Greenville/Lowndes M.P. minute book 1867–79) & box 163/folder 007 (1862 Autaugaville conference).',
        'Check Lowndes County T12 R15 land/probate records, Cedar Creek 1832 quarterly conference minutes, original June 24, 1851 Hayneville Academies appeal, and Lowndes civil marriage returns (1839 Judge–Graves & 1857 Zeigler–Graves) alongside Escambia Co., FL probate.'
      ],
      chartNotes: 'The 1831–34 Mutual Rights and Methodist Protestant minutes, 1839–57 Alabama press, 1841–43 Chronicle, and 1850 Lowndes census ("M P Clergyman") lock his Methodist Protestant ministry and Virginia birth (~1787). Lead caveats: (1) May 1850 Baltimore Fifth General Conference journal (mislabeled 1842 on Internet Archive, p. 5) lists "W. Rice*" as absent Alabama minister — Illinois layman Joel Rice (p. 4) is the active layman "Rice", so do NOT credit votes/motions to Rev. William Rice; (2) explicit namesake exclusions (NOT copied): separate younger "Wm A Rice" in 1855 (DSC01151: 6 white, 6 enslaved) and "W A Rice" in 1866 (DSC01213, Sched. 1 p. 3: 10 white), separate "Wm. A. Rice" on the July 10, 1851 Hayneville Academies petition, and Hunley v. Hunley witness William A. Rice — do NOT merge with "Wm Rice sen./Sr." (1855 DSC01147; 1866 DSC01181/1237; DSC01166 cancelled) or infer kinship.',
    },

    {
      id: 'charlotte-huddleston-rice',
      name: 'Charlotte (Huddleston) Rice',
      maidenName: 'Huddleston',
      dates: 'c. 1793 – 1850s',
      birthYear: 1793,
      birthPlace: 'Georgia',
      branch: 'powell',
      generation: 6,
      status: 'verified',
      tagline: 'Georgia-born first wife of Methodist Protestant minister Rev. William Rice (1850 Lowndes census)',
      summary:
        'Georgia-born first wife of Methodist Protestant minister Rev. William Rice, enumerated at age 57 in the Sept. 17, 1850 Lowndes District, Alabama census (sheet 104, family 16) alongside William (63, VA) and Alabama-born children Wesley P. (22), Rebecca C. (19), and Josephine J. (17). Named as Charlotte Huddleston, first wife of Rev. William Rice, in daughter Josephine Judson (Rice) Powell’s Feb. 18, 1909 Alabama Christian Advocate obituary abstract; apparently deceased before William’s 1860 Escambia County, Florida household with younger wife Elizabeth.',
      tidbits: [
        {
          title: '1850 Lowndes Census (Born Georgia, c. 1793) & 1909 Obituary Abstract',
          text: 'The Sept. 17, 1850 Lowndes census supplies her approximate birth year (c. 1793, age 57) and Georgia birthplace alongside daughter Josephine J. (17), corroborating the Feb. 18, 1909 Alabama Christian Advocate abstract identifying her as Charlotte Huddleston, Rev. William Rice’s first wife.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/william-rice-1850-lowndes-census.pdf',
          title: 'Rev. William & Charlotte Rice with Josephine J. (17) — Sept. 17, 1850 Census (Lowndes Dist., AL)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Lowndes District, Lowndes County, AL, sheet 104, family 16 (Sept. 17, 1850; Internet Archive)',
          notes: 'Records Charlotte (57, born Georgia) with M.P. Clergyman William Rice (63, VA) and Josephine J. (17, AL).'
        },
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
        { label: '1850 U.S. Federal Census — Lowndes District, AL Sheet 104 (William & Charlotte Rice, Internet Archive)', url: 'https://archive.org/download/7thcensus0007unit/7thcensus0007unit.pdf#page=453' },
        { label: 'Alabama Christian Advocate Abstract (Feb. 18, 1909, FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-C3SH-W367-6' }
      ],
      chartNotes: 'The 1850 Lowndes census establishes Georgia birthplace (~1793) and household with William & Josephine J. Rice; seek a Georgia/Alabama marriage record confirming maiden surname Huddleston and her exact 1850s death date.',
    },
    {
      id: 'seymour-powell-jr',
      name: 'Seymour Powell Jr.',
      dates: 'fl. 1814 – d. before 1845',
      birthPlace: 'Virginia / Oglethorpe Co., GA',
      deathPlace: 'Lowndes County, AL',
      branch: 'powell',
      generation: 6,
      status: 'conflict',
      tagline: 'Columbia Co., GA groom (Oct. 4, 1814); Lowndes Co., AL Circuit Clerk (1830), Hayneville commissioner (1831) & surety',
      summary:
        'Visually audited Columbia County, Georgia Marriage Book A (p. 80) corrects the long-repeated Oglethorpe Oct. 1 marriage error: license issued Oct. 1, 1814, marriage of Seymour Powell and Martha U. [possibly W.] Cowling solemnized Oct. 4, 1814 by Drury Powell and registered Oct. 11, 1814 (no "Jr." suffix, expanded "Ursula", or parents stated). In Lowndes County, Alabama, Seymour Powell served as circuit court clerk on the Aug. 17, 1830 venire, surety on a Nov. 15, 1830 $800 guardianship bond (described as "since deceased" in Alabama Supreme Court case 2674, Turner & Wife v. Esselman, Jan. 1849), and Hayneville incorporation commissioner (Dec. 15, 1831) — though the Aug. 1831 town square deed extract does NOT name him. Candidate son of Seymour Powell Sr. (Oglethorpe will May 24, 1816 / proved June 15, 1818) and candidate father of Seymour H. Powell.',
      tidbits: [
        {
          title: 'Secretary of the Alabama Methodist Protestant Conference (1831–34) & Colleague of Rev. William Rice',
          text: 'Contemporary Baltimore issues of Mutual Rights and Methodist Protestant place adult layman Seymour Powell (distinct from teenage Seymour H. Powell, b. 1817) at the center of Alabama’s early Methodist Protestant Church alongside Rev. William Rice: Secretary & Big Swamp Lay Delegate at Lebanon on Sept. 15, 1831 (Dec. 16, 1831 pp. 397–398, 400); author of the printed Lowndes County dispatch dated Jan. 15, 1833 (Feb. 22, 1833 p. 57, signed "Seymour Powell, Secretary" & "S. P.") reporting the Oct. 17, 1832 Catoma camp ground conference where he won election as Secretary and Standing Committee layman; joint remitter ("Seymoure Powell, for himself, and Wm. Rice", Aug. 16, 1833 p. 264); and Secretary certifying the Oct. 16, 1833 Dallas Co. conference minutes (Jan. 17, 1834 p. 17, "S. Powell, Secretary", named alternate General Conference lay representative). Earlier/interim publisher notices (Sept. 16 & 23, 1831; Feb. 15, 1833) also acknowledge mailings/subscriptions without stated subject or address.',
          confidence: 'verified'
        },
        {
          title: 'Columbia County, GA Marriage Corrected: License Oct. 1, Wedding Oct. 4, 1814',
          text: 'Georgia Archives Columbia County Ordinary Court Book A p. 80 (indexed under Cowling->Powell) proves license Oct. 1, 1814 (A. Crawford Clk), marriage Oct. 4, 1814 returned by Drury Powell, and registration Oct. 11, 1814 — correcting the erroneous "Oglethorpe County, Oct. 1, 1814" claim. Neither parents, "Jr.", nor "Ursula" appear on the return.',
          confidence: 'verified'
        },
        {
          title: 'Lowndes County Public Offices (1830–31) & 1849 Alabama Supreme Court Bond Proof',
          text: 'Named clerk on the Aug. 17, 1830 Lowndes Circuit Court venire (Russell p. 20; the Aug. 1831 town square deed extract on pp. 19–20 does NOT name him), appointed Hayneville incorporation commissioner on Dec. 15, 1831 (Acts of AL 1831–32 pp. 56–57), and identified in Alabama Supreme Court Case 2674 (Jan. 1849, p. 4; 15 Ala. 690) as "one Seymour Powell, since deceased," surety on Hugh P. Caffey’s Nov. 15, 1830 guardianship bond — distinguishing this adult Seymour from Seymour H. Powell (b. 1817). (Federal land patent cert. 2637 also names assignee Howell Tatum of Seymour Powell for SE¼ s.13 T15N R14E.)',
          confidence: 'verified'
        },
        {
          title: 'Critical Conflicts & Namesake Warning (1834 vs. 1844; Martha U. vs. Martha A.; James Powell Misfiling)',
          text: 'Three archival traps require strict caution: (1) Ancestry mislabels a Nov. 26, 1835 $160 horse receipt to Martha U. Powell as "petition papers" implying an 1835 death, though it names NO decedent; (2) Alabama Supreme Court appeals 7 Ala. 582 (1845) & 10 Ala. 900 (1846) name "Martha A. / M. A. Powell" as administratrix of deceased Seymour Powell (sole executor of Drury Powell’s will) while giving conflicting death years 1834 (bill, p. 902) vs. 1844 (answer, p. 903); (3) Lowndes probate images 3118–3121 under the Seymour Powell tab actually belong to an unrelated decedent James Powell (admr. George E. Harbison) — do NOT attach those 1843 accounts to Seymour!',
          confidence: 'conflict'
        }
      ],
      documents: [
        {
          file: 'sources/seymour-powell-martha-cowling-1814-ga-marriage.jpg',
          thumb: 'sources/thumbs/seymour-powell-martha-cowling-1814-ga-marriage.jpg',
          title: 'Seymour Powell & Martha U. Cowling — Oct. 4, 1814 Columbia County, GA Marriage (Book A, p. 80)',
          year: 1814,
          type: 'marriage',
          citation: 'Georgia Archives, Columbia County Ordinary Court Marriage Book A (1806–29), p. 80, GRG 1-5666/5667 (Oct. 1/4/11, 1814)',
          notes: 'Corrects Oglethorpe Oct. 1 error: Columbia County license Oct. 1, marriage Oct. 4, 1814 by Drury Powell, registered Oct. 11; clerk writes "Martha U. [possibly W.] Cowling" with no Jr. suffix or parents.'
        },
        {
          file: 'sources/seymour-powell-sr-1816-oglethorpe-will.jpg',
          thumb: 'sources/thumbs/seymour-powell-sr-1816-oglethorpe-will.jpg',
          title: 'Will of Seymour Powell Sr. (8th Clause Naming Son Seymour Powell) — May 24, 1816 (Oglethorpe Co., GA)',
          year: 1816,
          type: 'probate',
          citation: 'Oglethorpe County, Georgia Estate Packet, Film 007702317, p. 4 / image 1056 (dated May 24, 1816; proved June 15, 1818)',
          notes: '8th clause devises the 300-acre home tract (after wife Elizabeth’s death/remarriage), named enslaved people, and still to "my beloved son Seymour Powell"; does not name son’s wife or Alabama move.'
        },
        {
          file: 'sources/seymour-powell-jr-1833-mp-lowndes-letter.jpg',
          thumb: 'sources/thumbs/seymour-powell-jr-1833-mp-lowndes-letter.jpg',
          title: 'Seymour Powell’s Lowndes Dispatch (Jan. 15, 1833, Initialed "S. P.") — Feb. 22, 1833 Methodist Protestant (p. 57)',
          year: 1833,
          type: 'newspaper',
          citation: 'Mutual Rights and Methodist Protestant (Baltimore), Vol. 3, No. 8 / Whole No. 112, Feb. 22, 1833, front page [p. 57] (Internet Archive)',
          notes: 'Printed dispatch headed "Lowndes County, Jan. 15, 1833" (NOT OCR Jan. 1) reporting the Oct. 17, 1832 Catoma camp ground conference, naming Big Swamp lay delegate Seymour Powell as Secretary & Standing Committee member alongside Elder William Rice, closing "Seymour Powell, Secretary / Yours, &c. S. P." (no autograph or Jr. suffix; see Rev. William Rice’s profile for the Dec. 16, 1831 conference scan).'
        },
        {
          file: 'sources/seymour-powell-jr-1834-mp-certified-extracts.jpg',
          thumb: 'sources/thumbs/seymour-powell-jr-1834-mp-certified-extracts.jpg',
          title: 'Alabama M.P. Conference Certified Extracts ("S. Powell, Secretary") — Jan. 17, 1834 Methodist Protestant (p. 17)',
          year: 1834,
          type: 'newspaper',
          citation: 'Mutual Rights and Methodist Protestant (Baltimore), Vol. 4, No. 3 / Whole No. 159, Jan. 17, 1834, front page [p. 17] (p. 24 misprints 1833; Internet Archive)',
          notes: 'Oct. 16, 1833 Dallas Co. conference minutes naming Seymour Powell Secretary & alternate General Conference lay representative and closing "The above are correct extracts from the minutes. S. Powell, Secretary" (p. 24 notes letter from Powell and misprints 1833 twice).'
        },
        {
          file: 'sources/martha-u-powell-1835-horse-receipt.jpg',
          thumb: 'sources/thumbs/martha-u-powell-1835-horse-receipt.jpg',
          title: 'Martha U. Powell $160 Sorrel-Horse Receipt (Seymour Powell Jacket) — Nov. 26, 1835 (Lowndesboro)',
          year: 1835,
          type: 'probate',
          citation: 'Lowndes County, Alabama Estate Files (Seymour Powell jacket), Film 007736899, frame 2547 (Nov. 26, 1835; Ancestry)',
          notes: 'Lowndesboro receipt for $160 from Martha U. Powell for two sorrel horses; names NO decedent or death date (refuting Ancestry’s 1835 "petition papers" inference) while independently proving initial "U."'
        },
        {
          file: 'sources/caroline-powell-1847-whitman-voucher.jpg',
          thumb: 'sources/thumbs/caroline-powell-1847-whitman-voucher.jpg',
          title: 'Miss Caroline M. Powell Account (Whitman & Tatum / Guardian J. H. Howard) — 1846–47 (Lowndes Co., AL)',
          year: 1847,
          type: 'probate',
          citation: 'Lowndes County, Alabama Estate Files (Seymour Powell jacket), Film 007736899, frame 2879 (Jan. 1847; Ancestry)',
          notes: 'Voucher in Seymour Powell jacket showing Miss Caroline M. Powell’s 1846 Whitman & Tatum account ($15.39) paid Jan. 1847 via guardian J. H. Howard and signed J. K. Whitman (compare Caroline M. Powell & Joseph H. Howard in Slaughter Cowling’s will).'
        },
        {
          file: 'sources/seymour-powell-jr-1849-al-supreme-court.jpg',
          thumb: 'sources/thumbs/seymour-powell-jr-1849-al-supreme-court.jpg',
          title: 'Turner & Wife v. Esselman (Case 2674, p. 4 — "Seymour Powell, Since Deceased") — Jan. 1849',
          year: 1849,
          type: 'probate',
          citation: 'Alabama Supreme Court Case Files, SC00082, Case 2674 (Jan. 1849), manuscript p. 4 (ADAH)',
          notes: 'Names "one Seymour Powell, since deceased" as surety on Hugh P. Caffey’s Nov. 15, 1830 Lowndes County guardianship bond ($800), separating this adult Seymour from Seymour H. Powell (b. 1817).'
        }
      ],
      chartNotes: 'Keep BOTH edges (seymour-powell-sr -> seymour-powell-jr and seymour-powell-jr -> seymour-h-powell) as candidate-parent: Oglethorpe 1816 will does not follow son Seymour to Columbia Co./Alabama, Slaughter Cowling’s 1837/38 will proves Martha U. -> Seymour H. without naming Seymour H.’s father, and the 1831–34 Methodist Protestant minutes prove his adult Lowndes leadership alongside Rev. William Rice without using "Jr." or stating family ties. In Seymour Powell Sr.’s 1818 Oglethorpe probate packet (film 007702317, frame 1063), a separate executors’ statement valuing $2,105.17 of estate property in the Alabama Territory (incl. an $81.17 Drury Powell note dated/due Nov. 16, 1817) carries the bracketed names "Thos Powell" & "Sey. Powell" (no "Jr.", no stated Alabama county or residence, and unverified handwriting). Also check Georgia Archives RG 209-2-6 court files (1811 Robert Allison v. Seymour Powell — defendant identity unverified; 1812 Stephen Upson v. Hudson & Seymour Powell, Sr.). Exclude July 21, 1838 Cahawba postal list entry "Seymore B. Powell" (different initial/date). Published July 1976 Oakview Cemetery survey (p. 8, ADAH 38902, transcription only) transcribes Josiah Whittaker Powell (1832–91) as "son of Seymour Powell and Martha Ursula Cowling" (no "Jr." suffix on Seymour) — a late cemetery transcription cannot by itself prove the parents of Seymour H. Resolve 1834 vs. 1844 death year and Martha U. vs. Martha A. in full Lowndes probate packet (excluding misfiled frames 3118–3121 of James Powell).',
      nextLookups: [
        'Inspect Maryland State Archives Methodist Protestant microfilm SC 3879 reel SCM 8672-1 (winter 1834–35, Dec. 1834 Montgomery conference minutes) for a replacement secretary or memorial for Seymour Powell, and seek original 1831–33 conference manuscripts sent to publisher John J. Harrod.',
        'Inspect Oglethorpe County executor bonds, receipted vouchers, Drury Powell’s Nov. 16, 1817 note, and Georgia Archives RG 209-2-6 court files (Allison v. Seymour Powell 1811; Upson v. Hudson & Seymour Powell Sr. 1812) alongside Lowndes probate heir distributions and patent 2636.'
      ],
      sources: [
        { label: 'Georgia Archives — Columbia County Marriage Book A, p. 80 (Oct. 1/4, 1814)', url: 'https://vault.georgiaarchives.org/digital/collection/countyfilm/id/41562/' },
        { label: 'Oglethorpe County, GA Estate Packet — Will of Seymour Powell Sr. (1816–18 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8635/images/007702317_01056' },
        { label: 'Oglethorpe County, GA Estate Packet — 1818 Alabama Territory Executors’ Return ("Thos Powell" & "Sey. Powell", Frame 1063 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8635/images/007702317_01063' },
        { label: 'Georgia Archives RG 209-2-6 — Oglethorpe Unbound Court Inventory (1811–15 Powell Debts & Cases)', url: 'https://georgiaarchives.org/what_do_we_have/online_indexes/pdi/RG209/209-02-006.htm' },
        { label: 'Mutual Rights & Methodist Protestant — Leads: Letters/Remittances (Sept. 16 p. 296, Sept. 23 p. 304, 1831 & Feb. 15, 1833 p. 56, Internet Archive)', url: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1831-09-23_1_38/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1831-09-23_1_38.pdf#page=8' },
        { label: 'Mutual Rights & Methodist Protestant — Alabama Conference Minutes (Dec. 16, 1831, pp. 397–398, Internet Archive)', url: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1831-12-16_1_50/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1831-12-16_1_50.pdf#page=5' },
        { label: 'Mutual Rights & Methodist Protestant — Lowndes Co. Jan. 15, 1833 Dispatch (Feb. 22, 1833, front page, Internet Archive)', url: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1833-02-22_3_8/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1833-02-22_3_8.pdf#page=1' },
        { label: 'Mutual Rights & Methodist Protestant — "Seymoure Powell, for himself, and Wm. Rice" Remittance (Aug. 16, 1833, p. 264, Internet Archive)', url: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1833-08-16_3_33/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1833-08-16_3_33.pdf#page=8' },
        { label: 'Mutual Rights & Methodist Protestant — Certified Alabama Minutes (Jan. 17, 1834, p. 17, Internet Archive)', url: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1834-01-17_4_3/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1834-01-17_4_3.pdf#page=1' },
        { label: 'Lowndes County Estate Jacket — Martha U. Powell Horse Receipt (Nov. 26, 1835 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8799/images/007736899_02547' },
        { label: 'Lowndes County Estate Jacket — Caroline M. Powell / J. K. Whitman Voucher (Jan. 1847 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8799/images/007736899_02879' },
        { label: 'Alabama Supreme Court Case 2674 — Turner & Wife v. Esselman, p. 4 (Jan. 1849, ADAH)', url: 'https://digital.archives.alabama.gov/iiif/2/supreme_court:6659/full/full/0/default.jpg' },
        { label: 'Lowndes Circuit Court Venire (Aug. 17, 1830, Russell p. 20) & Hayneville Incorporation Act (Dec. 15, 1831)', url: 'https://archive.org/download/lowndescourthouse/lowndescourthouse.pdf#page=36' },
        { label: 'Powell v. Powell Administratrix — 7 Ala. 582 (1845) & 10 Ala. 900 (1846) (Martha A. / 1834 vs. 1844, Caselaw)', url: 'https://static.case.law/ala/10/case-pdfs/0900-01.pdf' },
        { label: 'Namesake Warning — 1843 Estate of James Powell Misfiled Under Seymour Powell Tab (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8799/images/007736899_03118' },
        { label: 'Lowndes County Historical Society IX:3 — Oakview Cemetery Survey (July 1976, p. 8 Josiah W. Powell, ADAH)', url: 'https://digital.archives.alabama.gov/digital/collection/hgpub/id/38902' },
        { label: 'Alabama Secretary of State — Patent Cert. 2637 (Howell Tatum, Assignee of Seymour Powell; cite-only)', url: 'https://arc-sos.state.al.us/ucp/B03043AA.C02.PDF' }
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
      status: 'verified',
      tagline: 'Daughter of Slaughter Cowling (July 23, 1837 will proves 7 children incl. Seymour H. Powell); Columbia Co., GA bride (Oct. 4, 1814)',
      summary:
        'Columbia County, Georgia Marriage Book A (p. 80) records license Oct. 1, 1814 and marriage Oct. 4, 1814 (by Drury Powell, registered Oct. 11) of Seymour Powell and "Martha U. [possibly W.] Cowling" — correcting the earlier Oglethorpe Co. Oct. 1 error. In Lowndes County, Alabama, a Nov. 26, 1835 Lowndesboro horse receipt ($160) independently confirms initial "U.", and her father Slaughter Cowling’s July 23, 1837 will (Lowndes Will Book pp. 63–65; proved Feb. 5, 1838; recorded Mar. 14, 1838) explicitly names "my beloved daughter Martha U Powell" as executrix and lists her seven children — headed by "my grandson Seymour H Powell" — proving her maternity of Seymour H. Powell while never expanding "U." to "Ursula" or naming Seymour H.’s father.',
      tidbits: [
        {
          title: 'Slaughter Cowling’s July 23, 1837 Will (Lowndes Will Book pp. 63–65) Proves Seven Children',
          text: 'Visually audited register copy (dated July 23, 1837 by mark, refuting Ancestry’s July 22 index; witness C. T. Oliver proof Feb. 5, 1838; clerk John Varner recording Mar. 14, 1838) devises estate and 35 named enslaved people for four years to daughter Martha U. Powell and her seven children — Seymour H., William F., James [H.?], Clementine M., Josiah W., Caroline M. Powell, and Rebecca E. Howard — appointing Martha U. executrix and grandson Seymour H. & Joseph H. Howard executors (upgrading martha-ursula-cowling -> seymour-h-powell to verified parent).',
          confidence: 'verified'
        },
        {
          title: 'Middle Initial Evidence & Conflicts ("Martha U." vs. "Martha A. / M. A." — "Ursula" Unproved)',
          text: 'Three primary records support initial "U." (1814 Columbia Co. marriage index & p. 80 [U. or W.], Nov. 26, 1835 Lowndesboro $160 horse receipt, and 1837/38 Cowling will), while none expands "U." to "Ursula." By contrast, 1845–46 Alabama Supreme Court appeals (7 Ala. 582; 10 Ala. 900) call deceased Seymour Powell’s administratrix "Martha A. / M. A. Powell," and the 1850 Lowndes census lists a 50-year-old "Martha A." with Wm. F. & Seymour H. Powell while 1860 lists a separate 65-year-old "M. U. Powell" nearby — preserve both initials until original estate settlements resolve the discrepancy.',
          confidence: 'conflict'
        },
        {
          title: '1866 Letters of Administration & 1881 Lowndesboro Residence Partition Sale (Press Notices)',
          text: 'Two newly audited Lowndes legal notices preserve her exact initial "U.": (1) Feb. 9, 1866 Montgomery Advertiser (p. 6) prints "Administrator’s Notice" by John W. Powell reporting Lowndes County probate letters of administration granted Jan. 2, 1866 on the estate of "Martha U. Powell, deceased" (no death date, age, maiden name, or kinship stated — compare also the younger "Mrs. Martha U. Powell, d. Dec. 10, 1865, age 21" in Oakview Cemetery survey p. 4 before assigning the 1866 estate!); and (2) Mar. 17, 1881 Hayneville Citizen-Examiner (p. 1; repeated Mar. 24 — count once) advertises a Mar. 24 probate commissioner’s sale in M. E. Russell as guardian v. "S. H., J. W. Powell, et al." of "the house and lot known as the Mrs. M. U. Powell residence in Lowndesboro" (residence label does not imply survival in 1881; initials alone do not prove kinship or completed sale).',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/seymour-powell-martha-cowling-1814-ga-marriage.jpg',
          thumb: 'sources/thumbs/seymour-powell-martha-cowling-1814-ga-marriage.jpg',
          title: 'Seymour Powell & Martha U. Cowling — Oct. 4, 1814 Columbia County, GA Marriage (Book A, p. 80)',
          year: 1814,
          type: 'marriage',
          citation: 'Georgia Archives, Columbia County Ordinary Court Marriage Book A (1806–29), p. 80, GRG 1-5666/5667 (Oct. 1/4/11, 1814)',
          notes: 'Corrects Oglethorpe Oct. 1 error: Columbia Co., GA license Oct. 1, marriage Oct. 4, 1814 by Drury Powell; reads "Martha U. [possibly W.] Cowling" without expanding middle name.'
        },
        {
          file: 'sources/martha-u-powell-1835-horse-receipt.jpg',
          thumb: 'sources/thumbs/martha-u-powell-1835-horse-receipt.jpg',
          title: 'Martha U. Powell $160 Sorrel-Horse Receipt (Seymour Powell Jacket) — Nov. 26, 1835 (Lowndesboro)',
          year: 1835,
          type: 'probate',
          citation: 'Lowndes County, Alabama Estate Files (Seymour Powell jacket), Film 007736899, frame 2547 (Nov. 26, 1835; Ancestry)',
          notes: 'Receipt from Martha U. Powell for $160 for two sorrel horses; names NO decedent or death date (refuting Ancestry’s 1835 probate inference) while proving initial "U."'
        },
        {
          file: 'sources/slaughter-cowling-1837-will-p1.jpg',
          thumb: 'sources/thumbs/slaughter-cowling-1837-will-p1.jpg',
          title: 'Will of Slaughter Cowling (Names Daughter Martha U. & Grandson Seymour H. Powell) — July 23, 1837',
          year: 1837,
          type: 'probate',
          citation: 'Lowndes County, Alabama Will Book, pp. 63–64 (Ancestry Film 005175961, image 59; dated July 23, 1837)',
          notes: 'Proves Martha U. Powell is daughter of Slaughter Cowling and mother of seven Powell/Howard children headed by Seymour H. Powell; does not expand "U." or name Seymour H.’s father.'
        },
        {
          file: 'sources/slaughter-cowling-1838-will-proof.jpg',
          thumb: 'sources/thumbs/slaughter-cowling-1838-will-proof.jpg',
          title: 'Slaughter Cowling Will — Codicil, Witness Proof (Feb. 5, 1838) & Clerk Recording (Mar. 14, 1838)',
          year: 1838,
          type: 'probate',
          citation: 'Lowndes County, Alabama Will Book, pp. 64–65 (Ancestry Film 005175961, image 60; proved Feb. 5 / recorded Mar. 14, 1838)',
          notes: 'Confirms will date July 23, 1837, witness proof Feb. 5, 1838, recording Mar. 14, 1838, and Camden Co. GA codicil.'
        },
        {
          file: 'sources/caroline-powell-1847-whitman-voucher.jpg',
          thumb: 'sources/thumbs/caroline-powell-1847-whitman-voucher.jpg',
          title: 'Miss Caroline M. Powell Account (Whitman & Tatum / Guardian J. H. Howard) — 1846–47 (Lowndes Co., AL)',
          year: 1847,
          type: 'probate',
          citation: 'Lowndes County, Alabama Estate Files (Seymour Powell jacket), Film 007736899, frame 2879 (Jan. 1847; Ancestry)',
          notes: 'Lowndes voucher for daughter Caroline M. Powell paid via guardian J. H. Howard (executor Joseph H. Howard of Slaughter Cowling’s will) and signed J. K. Whitman.'
        }
      ],
      chartNotes: 'Slaughter Cowling’s July 23, 1837 will proves martha-ursula-cowling -> seymour-h-powell (upgraded to verified parent), though no primary contemporary record yet expands "U." to "Ursula" or reconciles "Martha U." with "Martha A. / M. A. Powell" in 7 Ala. 582, 10 Ala. 900, and the 1850 census. Explicit 1866 namesake exclusions (NOT copied): Lowndes 1866 State Census Schedule 3 p. 61 T15 R13 (DSC01202: "Mrs Martha Powell" next to a Cowling, 2 males / 3 females) and Schedule 1 p. 32 (DSC01242: female bands <10, 10–20, 40–50) have NO female old enough to be the Oct. 1814 bride — exclusion only, NOT proof of survival in 1866. Test the Jan. 2, 1866 Lowndes letters of administration (John W. Powell, admr. of Martha U. Powell dec’d) against both elder Martha U. Cowling Powell and the younger "Mrs. Martha U. Powell, d. Dec. 10, 1865, age 21" transcribed on Oakview Cemetery survey p. 4 (p. 8 also transcribes Josiah Whittaker Powell [1832–91] as "son of Seymour Powell and Martha Ursula Cowling").',
      nextLookups: [
        'Pull Lowndes County Probate Jan. 2, 1866 administration order, bond, petition, and heir list for Martha U. Powell (John W. Powell, admr.) plus the Mar. 1881 partition file (M. E. Russell guardian v. S. H., J. W. Powell et al.) for the Mrs. M. U. Powell residence in Lowndesboro.'
      ],
      sources: [
        { label: 'Georgia Archives — Columbia County Marriage Book A, p. 80 (Oct. 1/4, 1814)', url: 'https://vault.georgiaarchives.org/digital/collection/countyfilm/id/41562/' },
        { label: 'Lowndes County Estate Jacket — Martha U. Powell Horse Receipt (Nov. 26, 1835 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8799/images/007736899_02547' },
        { label: 'Lowndes County, AL Will Book pp. 63–65 — Will of Slaughter Cowling (July 23, 1837 / Mar. 14, 1838 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8799/images/005175961_00059' },
        { label: 'Lowndes County Estate Jacket — Caroline M. Powell / J. K. Whitman Voucher (Jan. 1847 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8799/images/007736899_02879' },
        { label: 'The Montgomery Advertiser — Letters of Administration for Martha U. Powell (Jan. 2 / Feb. 9, 1866, p. 6 via Newspapers.com)', url: 'https://www.newspapers.com/image/355697404/' },
        { label: 'Namesake Exclusions — 1866 Lowndes State Census Martha Powell (Oldest Female 40–50, Tracking Your Roots DSC01202 & DSC01242)', url: 'https://www.trackingyourroots.com/images/1866Lowndes/DSC01242.JPG' },
        { label: 'The Citizen-Examiner (Hayneville) — Court Sale of Mrs. M. U. Powell Residence (Mar. 17, 1881, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/272940110/' },
        { label: 'Lowndes County Historical Society IX:3 — Oakview Cemetery Survey (July 1976, p. 8 Josiah W. Powell, ADAH)', url: 'https://digital.archives.alabama.gov/digital/collection/hgpub/id/38902' },
        { label: 'Powell v. Powell Administratrix — 7 Ala. 582 (1845) & 10 Ala. 900 (1846) (Martha A. Discrepancy, Caselaw)', url: 'https://static.case.law/ala/7/case-pdfs/0582-01.pdf' }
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
      status: 'conflict',
      tagline: 'Born Mar. 7, 1765 in Stow, MA (parents Zachariah & Elizabeth) & "Capt. Daniel Whitman" d. Bedford Co., TN (1834) — Henniker 1750 conflict flagged',
      summary:
        'Stow Vital Records (p. 98) record "Daniel, s. Zachariah and Elizabeth, Mar. 7, 1765," and the Oct. 1, 1834 National Banner and Daily Advertiser (Nashville) notices the death "In Bedford county, Captain Daniel Whitman." However, Leander W. Cogswell’s 1880 History of Henniker, NH (pp. 778–779) assigns the May 6, 1792 marriage to Sally Kast of Hopkinton to a DIFFERENT Daniel Whitman — a Boston-born merchant (June 8, 1750) first married June 15, 1773 (impossible for the 1765 Stow child!) who allegedly died in Virginia. Original Henniker marriage/land records and Bedford County probate are required before merging these identities.',
      tidbits: [
        {
          title: '1820 Halifax, VA & 1830 Madison, AL Censuses Track the Southward Migration (Ages Match 1765/1772)',
          text: 'Two newly audited federal schedules bridge New England to northern Alabama: (1) 1820 Halifax County, VA (M33 r.131 p. 73 / n87, margin ending in "[Me]adsville") enumerates Daniel Whitman immediately above William P. Carr (named as daughter Elizabeth’s husband in Farnam entry 13906; enumerator names neither wife nor daughter); and (2) 1830 Madison County, AL (M19 r.4 p. 81 / n163–164) lists Daniel Whitman with 17 free white persons including a male aged 60–69 and female 50–59—fitting Daniel b. Mar. 1765 (age 65, whereas the 1750 Boston candidate would be 79!) and Sarah b. Apr. 1772 (age 58), though a younger Daniel (b. 1796) is also known and tallies name no individuals. Crucially, the right continuation (n164, total 22) records marks for 4 enslaved people and 1 free person of color in the household—preserve that tension against grandson Carr’s p. 927 claim ("He could never be induced to own slaves"), since household counts do not prove legal ownership.',
          confidence: 'strong-lead'
        },
        {
          title: 'Grandson Harrison Thomas Carr’s Apr. 26, 1886 Letter (Farnam pp. 923–929): Halifax Tavern to Huntsville',
          text: 'In printed letters from Winchester, TN (Apr. 26–27, 1886, Farnam pp. 924–929), grandson Harrison Thomas Carr distinguishes boyhood memories from family lore: recalling Daniel’s New England lumber/store business (supposedly supplying timber for the USS Constitution), marriage to "Sallie Kast," Virginia land-speculator fraud, keeping a Halifax County village tavern near 1808, emigrating in Nov. 1829 past Ross’s Landing (Dec. 24) and Christmas dinner at Gunter’s Landing (Dec. 25, 1829, keeping "close under my grandmother’s arm"), reaching Huntsville Jan. 1, 1830, and Daniel’s mild temper, dislike of whistling, and peaceful death at his Bedford County, TN farm. (Retrospective portrait containing period racial language; printed initials only, no autograph.)',
          confidence: 'strong-lead'
        },
        {
          title: 'Stow Birth Register (Mar. 7, 1765) & Oct. 1, 1834 Bedford County, TN Death Notice',
          text: 'Stow Vital Records p. 98 directly confirm Daniel born Mar. 7, 1765 to Zachariah and Elizabeth (no maternal maiden name printed); the Oct. 1, 1834 Nashville National Banner and Daily Advertiser confirms "In Bedford county, Captain Daniel Whitman."',
          confidence: 'verified'
        },
        {
          title: 'Major Identity Conflict: 1880 Henniker History Assigns Sally Kast to Boston-Born 1750 Daniel',
          text: 'Cogswell’s History of Henniker (1880, pp. 778–779) claims Sally Kast of Hopkinton married on May 6, 1792 (as second wife) a Daniel Whitman born in Boston June 8, 1750 (1st marriage June 15, 1773, died in Virginia), while a Daniel Whitman already heads a 5-person Henniker household in the 1790 NH census. Even though the 1830 Madison male 60–69 tally favors the 1765 Stow birth over 1750, do not combine the 1765 Stow son, 1792 Henniker groom, and 1834 Tennessee captain without original NH marriage/deed and TN probate proofs.',
          confidence: 'conflict'
        }
      ],
      documents: [
        {
          file: 'sources/stow-whitman-1765-births.pdf',
          title: 'Stow Vital Records — Daniel (Mar. 7, 1765), Zacheriah (1722) & Zechariah (1747) Whitman Births',
          year: 1765,
          type: 'vital',
          citation: 'Vital Records of Stow, Massachusetts, to the Year 1850 (NEHGS, 1911), pp. 98–100 (Internet Archive)',
          notes: 'Records "Daniel, s. Zachariah and Elizabeth, Mar. 7, 1765" alongside older generations Zacheriah (1722) and John Esq. (1688, Hull); no maternal maiden names stated.'
        },
        {
          file: 'sources/daniel-whitman-1820-halifax-census.jpg',
          thumb: 'sources/thumbs/daniel-whitman-1820-halifax-census.jpg',
          title: 'Daniel Whitman Above William P. Carr (Meadsville Margin) — 1820 Census (Halifax Co., VA, p. 73)',
          year: 1820,
          type: 'census',
          citation: '1820 U.S. Federal Census, Halifax County, Virginia, M33 roll 131, stamped p. 73 / penned 308, scan n87 upper half, 7th head (Internet Archive)',
          notes: 'Lists Daniel Whitman (left margin ending in "[Me]adsville") immediately above William P. Carr (matching Farnam entry 13906 p. 928); names neither Sarah nor Elizabeth and proximity alone does not prove marriage or parentage.'
        },
        {
          file: 'sources/daniel-whitman-1830-madison-census.jpg',
          thumb: 'sources/thumbs/daniel-whitman-1830-madison-census.jpg',
          title: 'Daniel Whitman Household (Male 60–69, Female 50–59) — 1830 Census (Madison Co., AL, p. 81 Left)',
          year: 1830,
          type: 'census',
          citation: '1830 U.S. Federal Census, Madison County, Alabama, M19 roll 4, stamped p. 81, scan n163 (left half; cont. on n164, Internet Archive)',
          notes: '4th household up from bottom (above George Kelley): 17 free white persons including male 60–69 and female 50–59 (fitting 1765/1772 dates over 1750 Boston candidate, though younger Daniel b. 1796 exists). Right continuation (n164, total 22) records 4 enslaved persons & 1 free person of color — preserve tension with Carr p. 927.'
        },
        {
          file: 'sources/daniel-whitman-1834-nashville-obit.jpg',
          thumb: 'sources/thumbs/daniel-whitman-1834-nashville-obit.jpg',
          title: 'Captain Daniel Whitman (Bedford County, TN) — Oct. 1, 1834 National Banner & Daily Advertiser',
          year: 1834,
          type: 'newspaper',
          citation: 'National Banner and Daily Advertiser (Nashville, TN), Wednesday, October 1, 1834, p. 3 (Newspapers.com)',
          notes: 'Contemporary Tennessee death listing: "In Bedford county, Captain Daniel Whitman."'
        },
        {
          file: 'sources/daniel-whitman-1886-carr-letter-p924.jpg',
          thumb: 'sources/thumbs/daniel-whitman-1886-carr-letter-p924.jpg',
          title: 'Grandson Harrison T. Carr’s Apr. 26, 1886 Letter on Daniel & Sallie Whitman — Farnam (1889, p. 924)',
          year: 1886,
          type: 'vital',
          citation: 'Charles H. Farnam, History of the Descendants of John Whitman of Weymouth, Mass. (1889), pp. 923–929 (shown: p. 924 opening of Apr. 26, 1886 letter, Internet Archive)',
          notes: 'Representative opening page of grandson Harrison Thomas Carr’s printed recollections from Winchester, TN (pp. 924–929, following editorial entry 13904 on p. 923), recalling Halifax tavern, Sallie Kast, Christmas 1829 at Gunter’s Landing, Jan. 1, 1830 arrival at Huntsville, and Bedford Co. death. Preserve Henniker 1880 & enslavement-tally conflicts.'
        }
      ],
      sources: [
        { label: 'Vital Records of Stow, MA — Whitman Births (pp. 98–100, Daniel Mar. 7, 1765, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=100' },
        { label: '1820 U.S. Federal Census — Halifax County, VA p. 73 (Daniel Whitman & William P. Carr, Internet Archive)', url: 'https://archive.org/download/populationsc18200131unit/page/n87.jpg' },
        { label: '1830 U.S. Federal Census — Madison County, AL p. 81 Left (Daniel Whitman Free White Tallies, Internet Archive)', url: 'https://archive.org/download/populationsc18300004unit/page/n163.jpg' },
        { label: '1830 U.S. Federal Census — Madison County, AL p. 81 Right Continuation (Total 22 incl. Enslaved/Free Colored Columns, Internet Archive)', url: 'https://archive.org/download/populationsc18300004unit/page/n164.jpg' },
        { label: 'National Banner & Daily Advertiser — Capt. Daniel Whitman Notice (Oct. 1, 1834, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/603624843/' },
        { label: 'Harrison Thomas Carr to Charles H. Farnam (Apr. 26–27, 1886, Farnam pp. 923–929, Internet Archive)', url: 'https://archive.org/details/historyofdescenda00farn/page/n941/mode/1up' },
        { label: 'Lead — Farnam Collateral Whitman Entries (1889, pp. 930–937: Ellen, Edward, Robert, William, Internet Archive)', url: 'https://archive.org/details/historyofdescenda00farn/page/n947/mode/1up' },
        { label: 'Lead — William Fenno Whitman Gravestone, New Market, AL (IMG 9653, 1809–1888)', url: 'https://smtc-website.s3.us-east-2.amazonaws.com/AlabamaCemeteriesImages/MadisonCounty/WhitmanCem/IMG_9653.JPG' },
        { label: 'Lead — Whitman-Cobb House NRHP 82002057 Section 8 (William F. Whitman 1849 Purchase, NPS)', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/82002057_text#page=3' },
        { label: 'Conflict Lead — L. W. Cogswell, History of Henniker, NH (1880, pp. 778–779 — Boston 1750 Daniel, Internet Archive)', url: 'https://archive.org/download/historyoftownofh00cogs/historyoftownofh00cogs.pdf#page=829' },
        { label: 'Lead — Ezekiel Whitman, Memoir of John Whitman (1832, pp. 25, 35 — Places Sons Daniel & John at Henniker, Internet Archive)', url: 'https://archive.org/download/memoirjohnwhitm00whitgoog/memoirjohnwhitm00whitgoog.pdf#page=8' },
        { label: 'Lead — Farnam (1889, pp. 67–70 Entry 528 Impossible Feb. 29, 1829 Death vs. Entry 13904 Sept. 13, 1834, Internet Archive)', url: 'https://archive.org/download/historyofdescend01farn/historyofdescend01farn.pdf#page=157' },
        { label: 'Lead — Farnam (1889, pp. 654–655 Entry 8839 Separate Annapolis Co. Daniel b. 1750, Internet Archive)', url: 'https://archive.org/download/historyofdescend02farn/historyofdescend02farn.pdf#page=69' },
        { label: '1790 U.S. Federal Census — Henniker, Hillsborough Co., NH (Daniel Whitman, Internet Archive)', url: 'https://archive.org/download/populationsc17900005unit/populationsc17900005unit.pdf#page=171' }
      ],
      nextLookups: [
        'Obtain the original May 6, 1792 New Hampshire marriage record plus Pattee-to-Whitman / Whitman-to-Joseph Smith deeds (Warner/Henniker/Hopkinton) to resolve the 1765 Stow vs. 1750 Boston conflict.',
        'Check Halifax Co., VA marriage register (William P. Carr), tavern licenses, personal property lists, and deed books (DB 36 p. 653 witness Daniel W. Whitman; DB 42 p. 12, DB 49 p. 510, DB 50 p. 45 Edward & Susannah).',
        'Check 1834 Bedford County, TN estate papers, Madison Co., AL 1850 folios 342B & 359A, and Farnam papers for Carr’s original Apr. 26–27, 1886 manuscripts.'
      ],
      chartNotes: 'Identity conflict flagged: Stow VRs prove Daniel b. Mar. 7, 1765 to Zachariah & Elizabeth, 1820 Halifax & 1830 Madison censuses fit the southward migration and 1765/1772 ages (male 60–69 vs. 79 for 1750 candidate), and 1834 press confirms Capt. Daniel Whitman d. Bedford Co., TN—yet Cogswell’s 1880 Henniker history gives Sally Kast’s 1792 husband as a Boston-born 1750 Daniel Whitman. Additional secondary leads/conflicts (0 copied): Ezekiel Whitman (1832, pp. 25, 35) places Zechariah’s sons Daniel & John at Henniker without wife or birth dates; Farnam entry 528 (p. 70) prints an impossible death date "February 29, 1829" contradicting his own entry 13904 (Sept. 13, 1834); and Farnam entry 8839 (pp. 654–655) places the separate Stow-born Daniel of 1750 (son of John & Marcy, also named in Deacon John’s 1767 will) at Rosette, Annapolis County with Sarah Kendall (do NOT conflate with Henniker Daniel by year alone). Farnam also contains internal discrepancies (Elizabeth’s marriage printed "Meadsville, Pa." vs. Philip’s death "Meadsville, Va."; Elizabeth 1795 vs. Betsey 1794; Philip’s marriage ~1815 vs. before Virginia; "William Fenn" vs. "Fenno"; "McCard" vs. "McHard"). Preserve tension between 1830 Madison right-page enslaved tallies (n164: 4 enslaved, 1 free person of color, total 22) and Carr’s p. 927 claim, plus collateral leads (IMG 9653; NRHP 82002057; Farnam pp. 930–937). Keep parent and child links as candidate-parent until NH marriage/land and TN/AL probate records resolve both identities.',
    },

    {
      id: 'sarah-kast',
      name: 'Sarah (Kast) Whitman',
      maidenName: 'Kast',
      dates: 'Apr. 3, 1772 – May 6, 1863',
      birthYear: 1772,
      deathYear: 1863,
      birthPlace: 'Salem, MA',
      deathPlace: 'New Market, Madison Co., AL',
      branch: 'powell',
      generation: 6,
      status: 'verified',
      tagline: 'Born Apr. 3, 1772 in Salem, MA (dau. of Philip Godfrid & Sally Kast) & died May 6, 1863 in New Market, AL (gravestone)',
      summary:
        'Salem Vital Records (p. 480) record "Sarah, d. Philip Godfrid and Sally [Kast], Apr. 3, 1772," matching verbatim the surviving Whitman Cemetery headstone in New Market, Madison County, Alabama: "Sarah K. Whitman, Born in Salem Mass April 3, 1772 and died at New market Ala. May 6, 1863." That exact 91-year lifespan directly bridges colonial Salem apothecary Dr. Philip Godfrid Kast’s household to northern Alabama (though her headstone does not name her husband or children, and Cogswell’s 1880 Henniker history conflicts on which Daniel Whitman Sally Kast married in May 1792).',
      tidbits: [
        {
          title: 'Exact Birth-to-Grave Match: Salem Register (Apr. 3, 1772) → New Market, AL Headstone (May 6, 1863)',
          text: 'Salem Vital Records p. 480 ("Sarah, d. Philip Godfrid and Sally, Apr. 3, 1772") matches word-for-word her carved marker in Whitman Cemetery, New Market, Madison County, Alabama ("Born in Salem Mass April 3, 1772 and died at New market Ala. May 6, 1863") — proving the Massachusetts-to-Alabama migration of Sarah K. Whitman across 91 years (headstone carves middle initial "K." only and names no spouse or child; nearby stone IMG 9653 marks possible son William Fenno Whitman, b. Halifax Co. Mar. 27, 1809, d. New Market Mar. 10, 1888, without naming parents).',
          confidence: 'verified'
        },
        {
          title: '1820 Halifax, 1830 Madison & Grandson Carr’s 1886 Christmas 1829 Recollection ("Sallie Kast")',
          text: 'Grandson Harrison Thomas Carr’s Apr. 26, 1886 letter to Farnam (pp. 924–928) names "the brave little beauty and wit, Sallie Kast," credits his grandmother and mother for family stories, and recalls her accepting a Christmas 1829 dinner invitation at Gunter’s Landing (Guntersville, AL) while he "kept close under my grandmother’s arm," arriving in Huntsville Jan. 1, 1830—matching the 1820 Halifax Co., VA schedule (Daniel Whitman above William P. Carr, Meadsville margin) and 1830 Madison Co., AL schedule (p. 81: female aged 50–59 fitting age 58 for Apr. 1772; neither census names her).',
          confidence: 'strong-lead'
        },
        {
          title: 'Henniker 1792 Marriage Conflict Preserved',
          text: 'Secondary sources place her May 6, 1792 marriage in Henniker, NH to Daniel Whitman, but Cogswell’s 1880 Henniker history (pp. 778–779) identifies Sally Kast’s husband as a 1750 Boston-born Daniel Whitman rather than the 1765 Stow man; obtain original NH marriage and Madison/Lowndes estate records to confirm husband and son James Kast Whitman Sr.',
          confidence: 'conflict'
        }
      ],
      documents: [
        {
          file: 'sources/salem-kast-1772-births.pdf',
          title: 'Salem Vital Records — Sarah, Daughter of Philip Godfrid & Sally Kast (Apr. 3, 1772)',
          year: 1772,
          type: 'vital',
          citation: 'Vital Records of Salem, Massachusetts, to the End of the Year 1849, Vol. I (Essex Institute, 1916), pp. 479–480 (Internet Archive)',
          notes: 'Records "Sarah, d. Philip Godfrid and Sally, Apr. 3, 1772" alongside 1770 entries for Margaret McHard Kast and Elisabeth McHard Kast; mother’s maiden name unstated.'
        },
        {
          file: 'sources/daniel-whitman-1820-halifax-census.jpg',
          thumb: 'sources/thumbs/daniel-whitman-1820-halifax-census.jpg',
          title: 'Daniel Whitman Above William P. Carr (Meadsville Margin) — 1820 Census (Halifax Co., VA, p. 73)',
          year: 1820,
          type: 'census',
          citation: '1820 U.S. Federal Census, Halifax County, Virginia, M33 roll 131, stamped p. 73 / penned 308, scan n87 upper half, 7th head (Internet Archive)',
          notes: 'Possible household of Daniel and Sarah in Halifax Co., VA immediately above son-in-law candidate William P. Carr; enumerator names neither Sarah nor Elizabeth.'
        },
        {
          file: 'sources/daniel-whitman-1830-madison-census.jpg',
          thumb: 'sources/thumbs/daniel-whitman-1830-madison-census.jpg',
          title: 'Daniel Whitman Household (Female 50–59 Matching Apr. 1772) — 1830 Census (Madison Co., AL, p. 81 Left)',
          year: 1830,
          type: 'census',
          citation: '1830 U.S. Federal Census, Madison County, Alabama, M19 roll 4, stamped p. 81, scan n163 (left half; cont. on n164, Internet Archive)',
          notes: 'Includes a free white female aged 50–59 matching Sarah’s age 58 in 1830 alongside male 60–69; household tallies name no individual residents (right continuation n164 lists 4 enslaved persons & 1 free person of color, total 22).'
        },
        {
          file: 'sources/sarah-kast-whitman-1863-gravestone.jpg',
          thumb: 'sources/thumbs/sarah-kast-whitman-1863-gravestone.jpg',
          title: 'Sarah K. Whitman Gravestone (Apr. 3, 1772 Salem, MA – May 6, 1863 New Market, AL)',
          year: 1863,
          type: 'photo',
          citation: 'Whitman Cemetery, New Market, Madison County, Alabama — Image 9643 (Southern Madison / SMTC Cemetery Listing)',
          notes: 'Carved stone reads: "Sarah K. Whitman / Born in Salem Mass April 3, 1772 and died at New market Ala. May 6, 1863." Matches Salem birth entry verbatim; names no husband, parents, or children.'
        },
        {
          file: 'sources/daniel-whitman-1886-carr-letter-p924.jpg',
          thumb: 'sources/thumbs/daniel-whitman-1886-carr-letter-p924.jpg',
          title: 'Grandson Harrison T. Carr’s Apr. 26, 1886 Letter Recalling "Sallie Kast" — Farnam (1889, p. 924)',
          year: 1886,
          type: 'vital',
          citation: 'Charles H. Farnam, History of the Descendants of John Whitman of Weymouth, Mass. (1889), pp. 923–929 (shown: p. 924 opening of Apr. 26, 1886 letter, Internet Archive)',
          notes: 'Grandson’s printed recollections crediting grandmother Sallie Kast for family lore and recalling her Christmas 1829 dinner at Gunter’s Landing (p. 926); retrospective account only, no autograph.'
        }
      ],
      sources: [
        { label: 'Vital Records of Salem, MA, Vol. I — Kast Births (pp. 479–480, Apr. 3, 1772, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofsa01sale/vitalrecordsofsa01sale.pdf#page=483' },
        { label: '1820 U.S. Federal Census — Halifax County, VA p. 73 (Daniel Whitman & William P. Carr, Internet Archive)', url: 'https://archive.org/download/populationsc18200131unit/page/n87.jpg' },
        { label: '1830 U.S. Federal Census — Madison County, AL p. 81 Left (Daniel Whitman Household, Internet Archive)', url: 'https://archive.org/download/populationsc18300004unit/page/n163.jpg' },
        { label: '1830 U.S. Federal Census — Madison County, AL p. 81 Right Continuation (Total 22, Internet Archive)', url: 'https://archive.org/download/populationsc18300004unit/page/n164.jpg' },
        { label: 'Whitman Cemetery, New Market, Madison Co., AL — Sarah K. Whitman Gravestone (Image 9643)', url: 'https://jparkes.github.io/smtc-website/AlabamaCemeteriesWeb/MadisonCounty/WhitmanCem/WhitmanCemListing.html' },
        { label: 'Lead — William Fenno Whitman Gravestone, New Market, AL (IMG 9653, 1809–1888)', url: 'https://smtc-website.s3.us-east-2.amazonaws.com/AlabamaCemeteriesImages/MadisonCounty/WhitmanCem/IMG_9653.JPG' },
        { label: 'Lead — Whitman-Cobb House NRHP 82002057 Section 8 (William F. Whitman 1849 Purchase, NPS)', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/82002057_text#page=3' },
        { label: 'Harrison Thomas Carr to Charles H. Farnam (Apr. 26–27, 1886, Farnam pp. 923–929, Internet Archive)', url: 'https://archive.org/details/historyofdescenda00farn/page/n941/mode/1up' },
        { label: 'Lead — Farnam Collateral Whitman Entries (1889, pp. 930–937, Internet Archive)', url: 'https://archive.org/details/historyofdescenda00farn/page/n947/mode/1up' },
        { label: 'Conflict Lead — L. W. Cogswell, History of Henniker, NH (1880, pp. 778–779, Internet Archive)', url: 'https://archive.org/download/historyoftownofh00cogs/historyoftownofh00cogs.pdf#page=829' }
      ],
      chartNotes: 'Exact April 3, 1772 Salem birth and May 6, 1863 New Market, AL death are visually verified, and the 1820 Halifax, 1830 Madison, and 1886 Carr recollections bridge New England to northern Alabama (note Farnam p. 923 prints mother’s maiden name as "McCard" vs. Salem/Hopkinton "McHard", and NRHP 82002057 Whitman-Cobb House does not establish residence by Sarah or Daniel). Keep parent link to James Kast Whitman Sr. as candidate-parent pending probate/deed linking Sarah K. Whitman of Madison Co. to James K. Whitman of Lowndesboro.',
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
      tagline: 'Wallingford, VT hatter, Aqueduct Society incorporator (1820) & landowner (1848 Rutland Probate Court notice)',
      summary:
        'Settled in Wallingford, Rutland County, Vermont, where the Vermont Legislature named him an incorporator of the Wallingford Aqueduct Society (Oct. 27, 1820, Ch. 118), the 1840 Wallingford census recorded his 7-person household (1 in manufactures/trades), and a July 12, 1848 Rutland Weekly Herald probate notice (Special Probate Court, July 8, 1848, Judge Wm. Hall) documented "James Rustin, late of Wallingford, in said District, deceased intestate," conveying his 16-acre Hulett Lot and house lot "with the hatter’s shop, barns and other buildings thereon." Wife Sarah L. Rustin’s March 11, 1890 Omaha Daily Bee profile recounts their 1830 marriage, his 1848 death, and children Sarah, Gilbert, and Charles B. Rustin.',
      tidbits: [
        {
          title: 'Wallingford Aqueduct Incorporator (1820), 1840 Census & 1848 Hatter’s Shop Probate Notice',
          text: 'Named among six incorporators of the Wallingford Aqueduct Society (Oct. 27, 1820, VT Session Laws Ch. 118), enumerated in Wallingford in 1840 (5 males incl. 50–59, 2 females incl. 40–49 [note: Sarah b. Dec. 1801 would be 38]), and confirmed deceased intestate by July 8, 1848 in the July 12 Rutland Weekly Herald conveying his 16-acre Hulett Lot and house lot with hatter’s shop.',
          confidence: 'verified'
        },
        {
          title: 'Mar. 28, 1849 Rutland Probate Orders Link Intestate Estate to Heirs Charles B. & Gilbert Rustin',
          text: 'Two consecutive District of Rutland Probate Court orders (Rutland Weekly Herald, Mar. 28, 1849, p. 3; Apr. 11 repeat counted once; Register Henry Hall) publish Mar. 20 applications (set for Apr. 16 hearings) by Sally L. Rustin (guardian of Charles B. Rustin) and Lincoln Andrus (guardian of Gilbert Rustin) to sell each ward’s undivided fifth (plus dower reversion) of James Rustin’s Wallingford village house and lot—expressly identifying James as deceased intestate and both Charles B. and Gilbert as heirs (though not using the word "sons" or confirming a completed sale).',
          confidence: 'verified'
        },
        {
          title: 'Mar. 11, 1890 Omaha Daily Bee Retrospective Sketch of Widow Sarah L. Rustin',
          text: 'Wife Sarah L. Rustin’s Mar. 11, 1890 Omaha Daily Bee obituary ("Honorable Old Age," p. 8) retrospectively names James Rustin as her husband (m. 1830, d. 1848) and father of Sarah (1832), Gilbert (1833), and Charles B. (1836) — though its "over fifty years" widowhood wording internally conflicts with 1848.',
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
        { label: 'Rutland Weekly Herald — Probate Guardian Sale Orders for Heirs Charles B. & Gilbert Rustin (Mar. 28, 1849, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/519096245/' },
        { label: 'Vermont Session Laws (Oct. 27, 1820, Ch. 118 — Wallingford Aqueduct Society Incorporator)', url: 'https://www.waterworkshistory.us/VT/Wallingford/1820VTchap118.pdf' },
        { label: '1840 U.S. Federal Census — Wallingford, Rutland Co., VT (James Rustin, Internet Archive)', url: 'https://archive.org/download/populationsch1840545unit/populationsch1840545unit.pdf#page=321' },
        { label: 'Lead — H. P. Smith & W. S. Rann, History of Rutland County, VT (1886, pp. 840–841: Harris Informants, Hat Shop & 1815 Schoolhouse, Internet Archive)', url: 'https://archive.org/download/historyofrutland00smit/historyofrutland00smit.pdf#page=920' },
        { label: 'Lead — Walter Thorpe, History of Wallingford, VT (1911, pp. 106, 154: Gilbert Hart Library Site & 1818 Schoolhouse Conflict, Internet Archive)', url: 'https://archive.org/download/historyofwalling00thor/historyofwalling00thor.pdf#page=112' },
        { label: 'Omaha Daily Bee — "Honorable Old Age" (Sarah L. Rustin, Mar. 11, 1890, p. 8 via Library of Congress)', url: 'https://www.loc.gov/resource/sn99021999/1890-03-11/ed-1/?sp=8' }
      ],
      nextLookups: [
        'Inspect Rutland District Probate special sessions of Mar. 20 & Apr. 16, 1849 (original guardian applications by Sally L. Rustin & Lincoln Andrus, decrees, and guardian’s deeds) plus full 1848–49 heir distribution naming the five fifth-shares.',
        'Check Wallingford school district minutes (1814–19) to settle the 1815 vs. 1818 Ives–Rustin schoolhouse date conflict, plus Wallingford land deeds (house, hat shop & garden before/after 1848, transfer to Sherman Pratt) and the Oct. 16, 1826 Howard Harris – Pamela Rustin marriage.'
      ],
      chartNotes: '1820 Vermont act, 1840 Wallingford census, July 12, 1848 probate notice, and Mar. 28, 1849 guardian orders anchor James Rustin in Wallingford and directly prove Charles B. & Gilbert Rustin were fifth-share heirs of his intestate village house and lot (though the 1849 printed notices say "heir" without "son" — keep candidate-parent pending the full Rutland probate distribution). Two retrospective town-history leads (NOT copied) add site detail and a date conflict: Smith & Rann (1886, pp. 840–841, crediting informants Mr. & Mrs. Howard Harris) identify James as father of Pamela Rustin (m. Howard Harris Oct. 16, 1826), place his hat shop just north of his home at the later Main & Depot junction (later Sherman Pratt), and imply the Lent Ives & James Rustin schoolhouse was operating by 1815—conflicting with Walter Thorpe’s 1911 History of Wallingford (pp. 106, 154), which places the shop near the Gilbert Hart Library site and dates the Ives–Rustin school building to 1818.',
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
      tagline: 'Mother of Capt. C. B. & Gilbert Rustin; Sioux City (1860) & Omaha (1880–90); died Mar. 9, 1890 at 1622 Harney St., age 88',
      summary:
        'Born December 3, 1801 near Wallingford, Vermont (per March 11, 1890 Omaha Daily Bee sketch printing maiden surname "Dickermann"; proposed daughter of Simeon Dickerman). After husband James Rustin’s 1848 death in Wallingford, she moved west to Ohio and then Sioux City, Iowa — where the June 6, 1860 census enumerates Vermont-born Sarah (entered age 52, conflicting with age 58 for Dec. 1801, holding $2,000 personal estate) in son Gilbert Rustin’s household, one sheet before son C. B. Rustin — and settled in Omaha (1880 census, age 79). Died Sunday morning, March 9, 1890 at age 88 at Capt. C. B. Rustin’s home, 1622 Harney Street, Omaha.',
      tidbits: [
        {
          title: 'Sioux City (1860), Omaha (1880) & Four March 1890 Omaha Notices',
          text: 'The June 6, 1860 Sioux City census (p. 8, family 71) shows Vermont-born Sarah (age 52 — 6-year conflict with Dec. 1801 — with $2,000 personal estate) in Gilbert Rustin’s home right beside newlywed C. B. Rustin on p. 9; both the Mar. 10 Omaha World-Herald and three Omaha Daily Bee notices (Mar. 10, 11, 13, 1890) confirm her Mar. 9, 1890 death at 1622 Harney St. (age 88), First Baptist attendance, and motherhood of Capt. C. B. and Gilbert Rustin.',
          confidence: 'verified'
        },
        {
          title: 'Mar. 28, 1849 Rutland Probate Guardian Order ("Sally L. Rustin, Guardian of Charles B. Rustin")',
          text: 'A Mar. 28, 1849 Rutland Weekly Herald probate order (p. 3, certified by Register Henry Hall; Apr. 11 repeat counted once) records the Mar. 20 application of "Sally L. Rustin, guardian of Charles B. Rustin" (heard Apr. 16 alongside Lincoln Andrus as guardian of Gilbert Rustin) to sell Charles’s undivided fifth and dower reversion in intestate James Rustin’s Wallingford village house and lot, putting proceeds at interest. The order provides contemporary Vermont evidence linking Sally, Charles B., and James’s estate without stating Sally’s maiden surname, calling her Charles’s mother, or carrying her signature.',
          confidence: 'verified'
        },
        {
          title: 'Dickerman Connection & 1850 Mount Holly Clue',
          text: 'The Mar. 11, 1890 Omaha Daily Bee names her maiden surname "Dickermann" and traces her Wallingford birth (Dec. 3, 1801), 1830 marriage to James Rustin, and moves to Ohio (1851), Sioux City (1859), and Omaha (1864); five months before that Ohio move, son Charles Rustin (15) was living with farmer Orlando B. Dickerman in Mount Holly, VT (Sept. 7, 1850 census).',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/sarah-louise-dickerman-1860-sioux-city-census.jpg',
          thumb: 'sources/thumbs/sarah-louise-dickerman-1860-sioux-city-census.jpg',
          title: 'Sarah Rustin (in Son Gilbert Rustin’s Household) — June 6, 1860 Census (Sioux City, IA)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Sioux City, Woodbury County, Iowa, p. 8, dwelling 89, family 71, lines 33–37 (Ancestry)',
          notes: 'Enumerates Vermont-born Sarah (entered age 52 vs. 58 implied by Dec. 1801 birth; $2,000 personal estate) in Gilbert Rustin’s household, one page before C. B. Rustin.'
        },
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
        { label: 'Rutland Weekly Herald — Sally L. Rustin Guardian Application for Charles B. Rustin (Mar. 28, 1849, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/519096245/' },
        { label: '1860 U.S. Federal Census — Sioux City, IA p. 8 (Gilbert & Sarah Rustin, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7667/images/4230555_00450' },
        { label: 'Omaha Daily World-Herald — Mrs. Sarah L. Rustin Death Notice (Mar. 10, 1890, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/857828444/' },
        { label: 'Omaha Daily Bee — "Honorable Old Age" (Mar. 11, 1890, p. 8 via Library of Congress)', url: 'https://www.loc.gov/resource/sn99021999/1890-03-11/ed-1/?sp=8' },
        { label: '1850 U.S. Federal Census — Mount Holly, VT (Son Charles with Orlando B. Dickerman, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8054/images/4206190_00731' }
      ],
      nextLookups: [
        'Inspect the original Mar. 20 & Apr. 16, 1849 Rutland District Probate guardianship petitions and deeds for Sally L. Rustin’s autograph, and verify parentage to Simeon Dickerman via Vermont vital/probate records.'
      ],
      chartNotes: 'Mar. 28, 1849 Rutland probate notice ("Sally L. Rustin, guardian of Charles B. Rustin"), 1860 Sioux City census (flagging age 52 vs. 58 conflict), 1880 Omaha census, and four March 1890 Omaha press reports establish her guardianship, Omaha death, and motherhood of Capt. C. B. & Gilbert Rustin; verify parentage to Simeon Dickerman via Vermont vital/probate records.',
    },

    {
      id: 'raymond-hoyt-seeley',
      name: 'Rev. Raymond Hoyt Seeley, D.D.',
      dates: 'Feb. 19, 1812 – Sept. 7, 1885',
      birthYear: 1812,
      deathYear: 1885,
      birthPlace: 'Norwalk, CT',
      deathPlace: 'Haverhill, MA',
      branch: 'rustin',
      generation: 6,
      status: 'verified',
      tagline: 'NYU ’39 (D.D. ’64) & Union Seminary ’42; Paris American Chapel chaplain (1858–59) & North Church Haverhill pastor (1860–85)',
      summary:
        'Born February 19, 1812 in Norwalk, Connecticut, son of Rufus Seeley (New York) and Nancy Raymond (Norwalk) — verified by his Sept. 7, 1885 Haverhill death register (#268, "Rufus & Nancy R.") and his own 1865 Essex North sketch, correcting "Mary" in the Boston Evening Transcript. Educated at the University of the City of New York / NYU (A.B. 1839, A.M. 1842, D.D. 1864; Alpha Delta Phi Urban chapter) and Union Theological Seminary (1839–42) — NOT Yale! Married Catharine Lucina Cowles in Oct. 1843 (Oct. 7 in Essex North/NYU vs. Oct. 9 in Bristol Church; widowed May 19, 1854 in Springfield; remarried Frances B. Stiles Nov. 18, 1857). Served as chaplain of the American Chapel in Paris from Feb. 1858 until returning to the U.S. in Nov. 1859 (correcting 1860), and installed Aug. 8, 1860 as first pastor of North Congregational Church in Haverhill (d. Sept. 7, 1885, age 73y 6m 19d, cerebral anaemia; commemorated by a 1904 Tiffany Ascension window).',
      tidbits: [
        {
          title: 'Sept. 7, 1885 Haverhill Death Register (#268) Corrects Mother’s Name to Nancy R.',
          text: 'Haverhill Death Entry #268 (recorded Sept. 9, 1885: age 73y 6m 19d, Norwalk CT, cerebral anaemia) enters parents Rufus (NY) and Nancy R. (Norwalk) — matching his own 1865 Essex North sketch ("Rufus and Nancy (Raymond)") and correcting the Sept. 8, 1885 Boston Evening Transcript error printing "Mary."',
          confidence: 'verified'
        },
        {
          title: 'Education & Paris Timeline Corrected: NYU ’39 / UTS ’42 (Not Yale) & Paris 1858–Nov. 1859',
          text: 'Union Theological Seminary’s 1865 triennial catalogue (p. 16), Alpha Delta Phi’s 1851 catalogue (Urban = NYU, separate from Yale), and NYU’s 1894 alumni catalogue prove NYU A.B. 1839 / A.M. 1842 / D.D. 1864 and UTS 1842 with ZERO Yale affiliation. Likewise, the American and Foreign Christian Union’s June 1860 Annual Report (p. 196) proves he sailed Feb. 6, 1858 aboard the Fulton, dedicated the Paris chapel May 2, 1858, and returned to the U.S. in November 1859 (not 1860) before his Aug. 8, 1860 installation at North Church, Haverhill.',
          confidence: 'verified'
        },
        {
          title: '1850 Springfield Census & 1868 Officiant at Daughter Frances’s Wedding',
          text: 'The Aug. 8, 1850 Springfield census (family 762) enumerates Raymond H. (38, CT, $10,000), Catharine (33, CT), Jenett D. (6, CT), and Frances H. (4, CT); on Oct. 14, 1868 he personally officiated at daughter Frances H. Seeley’s Haverhill wedding to George C. How (Entry #122).',
          confidence: 'verified'
        },
        {
          title: '1856 Massachusetts Election Sermon (4,000 Copies Ordered) & London Regeneration Abridgment',
          text: 'The newly audited British Library copy of his printed Election Sermon (Boston: William White, 1856, pp. 7–31, BL:A0021938911) locks delivery to Wednesday, Jan. 2, 1856 before Gov. Henry J. Gardner and the Legislature (House orders Jan. 3 & 15 printing 4,000 copies) on 2 Samuel 23:3–4 (both verses, correcting the Jan. 3–4 Springfield Daily Republican correspondent’s sketch—one single delivery—which cited only v. 3 and differed in phrasing on pp. 23 & 31). His Nov. 1851 American National Preacher sermon on Hosea 6:4 was also reprinted in London as an abridged Religious Tract Society chapter in Regeneration; being Five Discourses (ca. 1860, pp. 135–158, ending just before p. 264 Concluding Remarks — counted ONCE as a composition). Earlier Bristol ABS reports (1847 p. 191, 1848 p. 205) list "Seely, Rev. Raymond H., Bristol, Conn." as a life member, and an Apr. 10, 1854 Springfield Daily Republican note records his fruit-culture remarks before the Hampden Agricultural Debating Society.',
          confidence: 'verified'
        },
        {
          title: 'Paris American Chapel: Signed Jan. 18, 1858 Letter ("In Essentials Unity") & Aug. 1858 Evangelist Tribute',
          text: 'Before sailing to Paris, Seeley published a signed letter in the Jan. 19, 1858 Springfield Daily Republican (p. 2, dated Springfield, Jan. 18, "R. H. SEELEY.") correcting three press errors on the American Chapel—estimating ~1,000 permanent American residents (incl. 250 students) and 2,000–5,000 visitors, explaining that worship would unite American Protestants under "in essentials unity, in non-essentials charity" (prompting a separate Jan. 23 Republican editorial), and clarifying Dr. Kirk never resigned Mount Vernon Church. After dedicating the Rue de Berri chapel on May 2, 1858 with his sermon Christian Unity (24-page Paris pamphlet by N. Chaix catalogued at BnF FRBNF31344774 [D2-11232 / BR-27718] & Drew p. 951), New York’s The Evangelist (Aug. 12, 1858, p. 1) printed a Paris letter dated July 10 by friend "H. M. F." (Henry M. Field) praising his tact, pastoral care for American medical students and the sick, and bipartisan worship.',
          confidence: 'verified'
        },
        {
          title: 'Essex Farming Wit (1867–68) & Posthumous Paris "M. Zilet" Footnote',
          text: 'His Sept. 25, 1867 Haverhill Annual Address to the Essex Agricultural Society (pp. 3–35, asking "What shall I do with my Farm?" and recalling New York’s Brevoort House paying $19 plus express for five pecks of Boston pears) and 1868 fruit committee report (pp. 76–79, refusing to call sugared fruit or "Stalks of Rhubarb!" mixtures "Wine" — signed "For the Committee—R. H. Seeley", alongside Dr. George B. Loring’s p. 25 quotation) showcase his dry humor; his posthumous Sketches and Notes on the Life and Times of Robert Seeley (pp. 8–31, p. 10 fn.) laughs that Paris tradesmen billed him as "M. Zilet" (historical essay only; does not establish descent from Robert Seeley).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/raymond-hoyt-seeley-1850-springfield-census.jpg',
          thumb: 'sources/thumbs/raymond-hoyt-seeley-1850-springfield-census.jpg',
          title: 'Rev. Raymond H. & Catharine Seeley with Frances H. (4) — Aug. 8, 1850 Census (Springfield, MA)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Springfield, Hampden County, MA, dwelling 666, family 762, lines 5–8 (Aug. 8, 1850)',
          notes: 'Enumerates Congregational clergyman Raymond H. Seeley (38, CT, $10,000 real estate) with Catharine (33) and daughters age 6 and Frances H. (4), all born Connecticut.'
        },
        {
          file: 'sources/raymond-hoyt-seeley-1856-election-sermon.jpg',
          thumb: 'sources/thumbs/raymond-hoyt-seeley-1856-election-sermon.jpg',
          title: 'Massachusetts Annual Election Sermon (Title Leaf, Jan. 2, 1856) — Boston: William White',
          year: 1856,
          type: 'vital',
          citation: 'Raymond H. Seeley, A Sermon Delivered Before His Excellency Henry J. Gardner... at the Annual Election, Wednesday, Jan. 2, 1856 (Boston: William White, 1856), title, House orders & pp. 7–31 (British Library BL:A0021938911 / Google Books)',
          notes: 'Title leaf of Seeley’s printed Jan. 2, 1856 Massachusetts Election Sermon (House orders Jan. 3 & 15 for 4,000 copies; text 2 Sam. 23:3–4; theme on p. 9 "The Character and Influence of Good Rulers"; no autograph).'
        },
        {
          file: 'sources/raymond-hoyt-seeley-1856-palmer-election-sermon.pdf',
          title: 'Palmer Journal Report of Rev. R. H. Seeley’s Boston Election Sermon — Jan. 5, 1856',
          year: 1856,
          type: 'newspaper',
          citation: 'The Journal (Palmer, MA), Saturday, January 5, 1856, col. 6 ("Massachusetts Legislature", Internet Archive)',
          notes: 'Reports Rev. Raymond H. Seeley of Springfield preached the Annual Election Sermon at Old South Church, Boston on Wednesday (Jan. 2, 1856) — proving 1856 over the erroneous 1857 date in Essex North (1865).'
        },
        {
          file: 'sources/raymond-hoyt-seeley-1858-evangelist-paris.jpg',
          thumb: 'sources/thumbs/raymond-hoyt-seeley-1858-evangelist-paris.jpg',
          title: '"The American Chapel in Paris" (Paris Letter by H. M. F. on Rev. Seeley) — Aug. 12, 1858 The Evangelist (p. 1)',
          year: 1858,
          type: 'newspaper',
          citation: 'The Evangelist (New York), Vol. XXIX, No. 32 / Whole No. 1481, Aug. 12, 1858, p. 1, cols. 1–2 (Internet Archive)',
          notes: 'July 10, 1858 Paris letter signed "H. M. F." praising Rev. Mr. Seeley of Springfield, naming his May Christian Unity dedication sermon, and describing his pastoral visits to American medical students and sick visitors (observer’s voice; neither claims H. M. F. attended dedication nor credits Seeley as letter author).'
        },
        {
          file: 'sources/raymond-hoyt-seeley-1860-regeneration-london.jpg',
          thumb: 'sources/thumbs/raymond-hoyt-seeley-1860-regeneration-london.jpg',
          title: 'London Abridgment of 1851 Hosea Sermon: Regeneration; Being Five Discourses — ca. 1860 (RTS)',
          year: 1860,
          type: 'vital',
          citation: 'Regeneration; Being Five Discourses by Daniel Wilson... R. H. Seeley (London: The Religious Tract Society, ca. 1860), title & pp. 135–158 (Internet Archive)',
          notes: 'Title leaf crediting R. H. Seeley in the Religious Tract Society’s London reprint of his Nov. 1851 American National Preacher sermon on Hosea 6:4 (abridged before p. 264 Concluding Remarks; counted ONCE as a composition).'
        },
        {
          file: 'sources/raymond-hoyt-seeley-1868-essex-fruit-report.pdf',
          title: 'Essex Agricultural Society 1868 Fruit Report (R. H. Seeley) & Dr. Loring on 1867 Address',
          year: 1868,
          type: 'vital',
          citation: 'Transactions of the Essex Agricultural Society in Massachusetts for 1868 (Peabody, 1868), pp. 25, 76–79 (Internet Archive)',
          notes: 'Dr. George B. Loring (p. 25) dates & quotes Seeley’s Sept. 25, 1867 Haverhill address; pp. 76–79 print the fruit committee report rejecting "Wine" labels for sugared/rhubarb mixtures ("For the Committee—R. H. Seeley").'
        },
        {
          file: 'sources/how-seeley-1868-ma-marriage.jpg',
          thumb: 'sources/thumbs/how-seeley-1868-ma-marriage.jpg',
          title: 'George C. How & Frances H. Seeley — Oct. 14, 1868 Haverhill Marriage Register (#122)',
          year: 1868,
          type: 'marriage',
          citation: 'Massachusetts Marriage Register, Haverhill, Essex County, p. 7 / archival p. 189, #122 (Oct. 14, 1868)',
          notes: 'Names Raymond H. and Catharine L. Seeley as parents of bride Frances H. Seeley and records Rev. R. H. Seeley as officiating clergyman.'
        },
        {
          file: 'sources/raymond-hoyt-seeley-1885-ma-death-cert.jpg',
          thumb: 'sources/thumbs/raymond-hoyt-seeley-1885-ma-death-cert.jpg',
          title: 'Raymond Hoyt Seeley — Sept. 7, 1885 Haverhill, MA Death Register (#268)',
          year: 1885,
          type: 'death',
          citation: 'Massachusetts Vital Records, Haverhill Deaths 1885, p. 219, #268 (Sept. 7, 1885; Ancestry)',
          notes: 'Records death Sept. 7, 1885 (age 73y 6m 19d, Norwalk CT, Cerebral Anaemia) and proves parents Rufus (NY) & Nancy R. (Norwalk), correcting "Mary" in the Boston Evening Transcript.'
        },
        {
          file: 'sources/raymond-hoyt-seeley-1885-transcript-obit.jpg',
          thumb: 'sources/thumbs/raymond-hoyt-seeley-1885-transcript-obit.jpg',
          title: 'Rev. Raymond H. Seeley, D.D. — Sept. 8, 1885 Boston Evening Transcript Obituary',
          year: 1885,
          type: 'newspaper',
          citation: 'Boston Evening Transcript, Tuesday, September 8, 1885, p. 4 (Newspapers.com)',
          notes: 'Confirms Sept. 7, 1885 death in Haverhill, MA, former Springfield ministry, and North Church pastorate (erroneously prints mother’s name as "Mary" vs. "Nancy R." on the civil death register).'
        },
        {
          file: 'sources/frances-hooker-seeley-1913-ma-death-cert.jpg',
          thumb: 'sources/thumbs/frances-hooker-seeley-1913-ma-death-cert.jpg',
          title: 'Frances Seeley How — Jan. 1, 1913 Massachusetts Certificate of Death (#3)',
          year: 1913,
          type: 'death',
          citation: 'Massachusetts Vital Records, Haverhill Deaths 1913, p. 362, #3 (Jan. 1, 1913; Ancestry)',
          notes: 'Names Raymond H. Seeley (Norwalk, CT) as father of Frances Seeley How.'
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
        { label: 'American Bible Society Annual Reports 31 & 32 (1847 p. 191 & 1848 p. 205 — Rev. Raymond H. Seely, Bristol, CT, Google Books)', url: 'https://books.google.com/books?id=MnXRJy4pC-oC&pg=RA1-PA191' },
        { label: '1850 U.S. Federal Census — Springfield, MA Family 762 (Seeley Household, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8054/images/4199348_00098' },
        { label: 'The American National Preacher Vol. XXV No. 11 (Nov. 1851, Sermon DLX, pp. 253–268, Internet Archive)', url: 'https://archive.org/download/sim_national-preacher-and-village-pulpit_1851-11_25_11/sim_national-preacher-and-village-pulpit_1851-11_25_11.pdf#page=9' },
        { label: 'The Springfield Daily Republican — Hampden Fruit Culture Remarks (Apr. 10, 1854, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/1061585205/' },
        { label: 'Boston Evening Transcript — Catharine L. Seeley Death Notice Naming North Congregational Church (May 24, 1854, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/735181496/' },
        { label: 'Raymond H. Seeley, Massachusetts Election Sermon (Jan. 2, 1856, Boston: William White, BL:A0021938911, Google Books)', url: 'https://books.google.com/books?id=IyI_Jx_1Xu4C&pg=PA1' },
        { label: 'The Springfield Daily Republican — Election Sermon Sketch (Jan. 3 & 4, 1856, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/1061550541/' },
        { label: 'The Journal (Palmer, MA) — Jan. 5, 1856 Report of Boston Election Sermon (Internet Archive)', url: 'https://archive.org/download/janfeb1856images/JanFeb1856.pdf#page=2' },
        { label: 'The Springfield Daily Republican — Signed Letter "R. H. Seeley: The American Chapel in Paris" (Jan. 19, 1858, p. 2; cf. Jan. 23 editorial p. 4, Newspapers.com)', url: 'https://www.newspapers.com/image/1062378209/' },
        { label: 'The Evangelist — Paris Letter by H. M. F. on Rev. Seeley & American Chapel (Aug. 12, 1858, p. 1, Internet Archive)', url: 'https://archive.org/download/sim_evangelist-and-religious-review_1858-08-12_29_32/sim_evangelist-and-religious-review_1858-08-12_29_32.pdf#page=1' },
        { label: 'BnF Catalogue FRBNF31344774 — Christian Unity (Paris: N. Chaix, 1858, 24 pp.; Tolbiac D2-11232 & Arsenal BR-27718)', url: 'https://catalogue.bnf.fr/ark:/12148/cb313447749' },
        { label: 'Drew University Methodist Library Pamphlets Finding Aid (p. 951 — R. H. Seeley, Christian Unity, Paris 1858)', url: 'https://drew.edu/wp-content/uploads/2024/02/Methodist_FindingAids_MethodistLibraryPamphlets_20240207.pdf#page=951' },
        { label: 'Regeneration; Being Five Discourses — R. H. Seeley London Abridgment (RTS ca. 1860, pp. 135–158, Internet Archive)', url: 'https://archive.org/download/MN41640ucmf_4/MN41640ucmf_4.pdf#page=138' },
        { label: 'Transactions of the Essex Agricultural Society for 1867 — Annual Address by Rev. R. H. Seeley (pp. 3–35, Internet Archive)', url: 'https://archive.org/download/transactionsofes6670esse/transactionsofes6670esse.pdf#page=127' },
        { label: 'Transactions of the Essex Agricultural Society for 1868 — Dr. Loring p. 25 & Fruit Committee Report pp. 76–79 (Internet Archive)', url: 'https://archive.org/download/transactionsofes6670esse/transactionsofes6670esse.pdf#page=346' },
        { label: 'R. H. Seeley, Sketches and Notes on the Life and Times of Robert Seeley (pp. 8–31, Paris "M. Zilet" fn. p. 10, Internet Archive)', url: 'https://archive.org/download/sketchesnotesonl00seel/sketchesnotesonl00seel.pdf#page=18' },
        { label: 'Massachusetts Marriage Register — George C. How & Frances H. Seeley (#122, Oct. 14, 1868 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139170-00189' },
        { label: 'Massachusetts Vital Records — Haverhill Death Register #268 (Sept. 7, 1885 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b139326-00219' },
        { label: 'Massachusetts Certificate of Death — Frances Seeley How (#3, Jan. 1, 1913 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b132251-00362' },
        { label: 'Union Theological Seminary 1865 Triennial Catalogue (p. 16 — NYU ’39 / D.D. ’64, UTS ’42, Paris 1858–59)', url: 'https://archive.org/download/triennialcatalog00unio/triennialcatalog00unio.pdf#page=26' },
        { label: 'American & Foreign Christian Union Eleventh Annual Report (June 1860, p. 196 — Nov. 1859 Return)', url: 'https://archive.org/download/americanforeignc116amer/americanforeignc116amer.pdf#page=39' },
        { label: 'Essex North Association Sketch (1865, pp. 215–216, Internet Archive) & NYU 1894 Catalogue', url: 'https://archive.org/download/contributionstoe00esse/contributionstoe00esse.pdf#page=231' },
        { label: 'Boston Evening Transcript — Rev. Raymond H. Seeley Obituary (Sept. 8, 1885, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/735331327/' },
        { label: 'Haverhill Public Library — MSS 55 North Congregational Church Finding Aid (p. 6: 1862 Autograph, 1874 Letter & Manuscript Sermons)', url: 'https://haverhillpl.org/wp-content/uploads/2024/08/North_Congregational_Church_Records_FA_rvsd2024.2.pdf#page=6' },
        { label: 'The Boston Globe — Daughter Mrs. George C. How Obituary (Jan. 1, 1913, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/430621758/' }
      ],
      chartNotes: 'Four corrections/clarifications from primary scans: (1) mother was Nancy R. (Raymond), NOT Mary; (2) educated at NYU (1839, D.D. 1864) and Union Theological Seminary (1842), NOT Yale; (3) preached the Massachusetts Election Sermon Jan. 2, 1856 (printed British Library pamphlet + Jan. 3–5 press — count as one delivery), NOT 1857; (4) returned from Paris in Nov. 1859 (not 1860) and was installed at North Church Haverhill Aug. 8, 1860. Note London RTS Regeneration (ca. 1860) is an abridgment of his Nov. 1851 Hosea sermon (count ONCE as a composition), and distinguish three separate 1858 Paris voices: Seeley’s signed Jan. 18 letter, the Republican’s Jan. 23 editorial, and H. M. F.’s Aug. 12 Evangelist tribute. Archival locators: Haverhill Public Library MSS 55 (p. 6: 1862 autograph, 1874 letter, manuscript sermons — "Holt" vs. "Hoyt" typo); BnF FRBNF31344774 & Drew p. 951 for the 1858 Christian Unity pamphlet.',
      nextLookups: [
        'Obtain scans of the 24-page May 2, 1858 Paris dedication pamphlet Christian Unity (Paris: N. Chaix, 1858) via BnF (Tolbiac D2-11232 / Arsenal BR-27718) or Drew University Methodist Library (p. 951).',
        'Haverhill Public Library Special Collections, MSS 55 (North Congregational Church Records): inspect container 2 f. 5 (1862 autograph & 1874 letter) and containers 2/6 & 10 (manuscript sermons of Rev. R. H. Seeley).',
        'Check Springfield Daily Republican (spring 1858–59) for follow-up Paris letters promised in his Jan. 18, 1858 closing, plus Centennial Contrasts (1876, OCLC 1530657551) and his library sale catalogue (LCCN 14003327).'
      ]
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
      tagline: 'Daughter of Maj. Timothy Cowles; died in childbirth May 19, 1854 in Springfield, MA (age 37)',
      summary:
        'Born March 21, 1817 in Farmington, Connecticut to Maj. Timothy Cowles (verified directly on her May 19, 1854 Springfield death register #40) and Catherine Deming (1865 Essex North sketch). Married Rev. Raymond Hoyt Seeley in October 1843 (Oct. 9 in the 1852 Bristol Church history vs. Oct. 7 in the 1865 Essex North sketch) and enumerated in Springfield in August 1850 (age 33, CT) with daughters age 6 and Frances H. (4). Her May 19, 1854 Springfield civil death register (#40, misindexed "Catharin L Suley, Southwick") proves she died of "Child Birth" at age 37; her Oct. 14, 1868 Haverhill marriage register for daughter Frances H. Seeley proves her maternity.',
      tidbits: [
        {
          title: 'May 19, 1854 Springfield Death Register (#40): Died in Childbirth; Names Father Timothy Cowles',
          text: 'Massachusetts Vital Records (Springfield 1854, Entry #40 — misindexed online as "Catharin L Suley, Southwick") confirms "Catharin L Seeley", age 37, born Farmington, CT, dying May 19, 1854 in Springfield of "Child Birth," naming parent "Timothy Cowles" — directly upgrading timothy-cowles -> catharine-lucina-cowles to verified parent.',
          confidence: 'verified'
        },
        {
          title: 'Maternity of Frances H. Seeley Proved (1868 Marriage) & Oct. 7 vs. Oct. 9, 1843 Marriage Conflict',
          text: 'Daughter Frances H. Seeley’s Oct. 14, 1868 Haverhill marriage register (#122, officiated by Rev. R. H. Seeley) names parents Raymond H. & Catharine L. Seeley (upgrading catharine-lucina-cowles -> frances-hooker-seeley to verified parent). Note a 2-day conflict on Catharine’s wedding date: Oct. 9, 1843 in the 1852 Bristol Congregational Church history (pp. 15–16, which also records her Aug. 2, 1847 letter from Farmington) vs. Oct. 7, 1843 in the 1865 Essex North sketch.',
          confidence: 'verified'
        },
        {
          title: 'Farmington American Tract Society Life Roll (1836 & 1838), 1849 Art-Union Lead & Boston Transcript Notice',
          text: 'The American Tract Society’s 11th (May 1836, p. 142) and 13th (May 1838, p. 183) Annual Reports list "Catharine L. Cowles" under Farmington, CT alongside Mrs. Catharine Cowles, Chauncey D. Cowles, and Timothy Cowles, Esq. (keeping separate Mrs. Rachel Cowles and Charlotte L. Cowles distinct; lists do not prove parentage or payment dates). A Dec. 1849 American Art-Union supplement (p. 12, #7509) lists probable Springfield subscriber "Mrs. R. H. Seeley" by married initials only; and a separate May 24, 1854 Boston Evening Transcript death notice (p. 2) records her May 19 death (age 37) as wife of Rev. R. H. Seeley, "Pastor of the North Congregational Church" (naming neither maiden surname nor children).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/cowles-family-1836-farmington-ats.pdf',
          title: 'Farmington Life Members (Catharine L., Mrs. Catharine & Timothy Cowles, Esq.) — 1836 ATS 11th Report (p. 142)',
          year: 1836,
          type: 'vital',
          citation: 'Eleventh Annual Report of the American Tract Society (New York, May 1836), title & p. 142 (Google Books)',
          notes: 'Lists Catharine L. Cowles, Mrs. Catharine Cowles, Chauncey D. Cowles, and Timothy Cowles, Esq. under Farmington life members (separately from Mrs. Rachel Cowles); does not state parentage or date of admission.'
        },
        {
          file: 'sources/raymond-hoyt-seeley-1850-springfield-census.jpg',
          thumb: 'sources/thumbs/raymond-hoyt-seeley-1850-springfield-census.jpg',
          title: 'Rev. Raymond H. & Catharine Seeley with Frances H. (4) — Aug. 8, 1850 Census (Springfield, MA)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Springfield, Hampden County, MA, dwelling 666, family 762, lines 5–8 (Aug. 8, 1850)',
          notes: 'Enumerates Catharine Seeley (33, CT) with husband Raymond H. (38) and daughters age 6 and Frances H. (4).'
        },
        {
          file: 'sources/catharine-lucina-cowles-1854-ma-death-cert.jpg',
          thumb: 'sources/thumbs/catharine-lucina-cowles-1854-ma-death-cert.jpg',
          title: 'Catharine L. Seeley (Childbirth, Father Timothy Cowles) — May 19, 1854 Springfield Death Register (#40)',
          year: 1854,
          type: 'death',
          citation: 'Massachusetts Vital Records, Springfield Deaths 1854, p. 237, #40 (May 19, 1854; Ancestry)',
          notes: 'Proves father Timothy Cowles, Farmington CT birthplace, May 19, 1854 death in Springfield at age 37, and explicit cause "Child Birth" (misindexed "Catharin L Suley").'
        },
        {
          file: 'sources/catharine-lucina-cowles-1854-republican-obit.jpg',
          thumb: 'sources/thumbs/catharine-lucina-cowles-1854-republican-obit.jpg',
          title: 'Catharine L. Seeley (Age 37, Wife of Rev. R. H. Seeley) — May 20, 1854 Springfield Daily Republican',
          year: 1854,
          type: 'newspaper',
          citation: 'Springfield Daily Republican (Springfield, MA), Saturday, May 20, 1854, p. 2 (Newspapers.com)',
          notes: 'Confirms May 19, 1854 death in Springfield, MA at age 37 as wife of Rev. R. H. Seeley, pastor of the North Congregational Church.'
        },
        {
          file: 'sources/how-seeley-1868-ma-marriage.jpg',
          thumb: 'sources/thumbs/how-seeley-1868-ma-marriage.jpg',
          title: 'George C. How & Frances H. Seeley — Oct. 14, 1868 Haverhill Marriage Register (#122)',
          year: 1868,
          type: 'marriage',
          citation: 'Massachusetts Marriage Register, Haverhill, Essex County, p. 7 / archival p. 189, #122 (Oct. 14, 1868)',
          notes: 'Proves Catharine L. Seeley alongside Raymond H. Seeley as mother of bride Frances H. Seeley.'
        },
        {
          file: 'sources/frances-hooker-seeley-1913-ma-death-cert.jpg',
          thumb: 'sources/thumbs/frances-hooker-seeley-1913-ma-death-cert.jpg',
          title: 'Frances Seeley How — Jan. 1, 1913 Massachusetts Certificate of Death (#3)',
          year: 1913,
          type: 'death',
          citation: 'Massachusetts Vital Records, Haverhill Deaths 1913, p. 362, #3 (Jan. 1, 1913; Ancestry)',
          notes: 'Lists Frances’s mother as "Catherine C. Coles" of "Farrington" [clerical garbling of Catharine L. Cowles of Farmington].'
        }
      ],
      sources: [
        { label: 'American Tract Society 11th Annual Report (May 1836, p. 142 — Farmington Cowles Life Members, Google Books)', url: 'https://books.google.com/books?id=TZdVAAAAYAAJ&pg=RA10-PA142' },
        { label: 'American Tract Society 13th Annual Report (May 1838, p. 183 — Continuing Farmington Roll, Google Books)', url: 'https://books.google.com/books?id=gm0yAAAAYAAJ&pg=RA1-PA183' },
        { label: 'Lead — Bulletin of the American Art-Union (Dec. 1849 Supplement p. 12, #7509 "Mrs. R. H. Seeley", Springfield, Google Books)', url: 'https://books.google.com/books?id=8XBFAQAAMAAJ&pg=RA15-PA12' },
        { label: '1850 U.S. Federal Census — Springfield, MA Family 762 (Seeley Household, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8054/images/4199348_00098' },
        { label: 'Massachusetts Vital Records — Springfield Death Register #40 (May 19, 1854 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_B139047-00237' },
        { label: 'Springfield Daily Republican — Catharine L. Seeley Death Notice (May 20, 1854, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/1061587633/' },
        { label: 'Boston Evening Transcript — Catharine L. Seeley Death Notice Naming North Congregational Church (May 24, 1854, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/735181496/' },
        { label: 'Massachusetts Marriage Register — George C. How & Frances H. Seeley (#122, Oct. 14, 1868 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139170-00189' },
        { label: 'Massachusetts Certificate of Death — Frances Seeley How (#3, Jan. 1, 1913 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b132251-00362' },
        { label: 'Bristol Congregational Church History (1852, pp. 15–16, 68–70 — Oct. 9, 1843 Marriage, Internet Archive)', url: 'https://archive.org/download/historicalsketch00firs_2/historicalsketch00firs_2.pdf#page=37' },
        { label: 'Essex North Association Sketch (1865, pp. 215–216 — Oct. 7, 1843 Marriage & Mother Catharine Deming)', url: 'https://archive.org/download/contributionstoe00esse/contributionstoe00esse.pdf#page=231' }
      ],
      nextLookups: [
        'Check Farmington church letters of dismission, Bristol Congregational admission (Aug. 1847), and transfer to Springfield, plus Farmington birth/probate records confirming maternity of Catherine Deming.'
      ],
      chartNotes: 'Both timothy-cowles -> catharine-lucina-cowles (1854 death register) and catharine-lucina-cowles -> frances-hooker-seeley (1868 marriage register) are verified parents (note neither the 1836/38 ATS rolls nor the May 24, 1854 Boston Evening Transcript notice independently proves parentage or Frances’s maternity); keep catherine-deming -> catharine-lucina-cowles as candidate-parent pending Farmington birth/probate record. Note Oct. 7 vs. Oct. 9, 1843 marriage date conflict and caveated Dec. 1849 Art-Union lead ("Mrs. R. H. Seeley", #7509, Springfield, initials only).',
    },

    // -----------------------------------------------------------------------
    // GENERATION 7 — POWELL SR., PATRIOT WHITMAN, LOYALIST KAST & AMISTAD HERO COWLES (8 people)
    // -----------------------------------------------------------------------
    {
      id: 'seymour-powell-sr',
      name: 'Seymour Powell Sr.',
      dates: 'c. 1748 – by June 15, 1818',
      birthYear: 1748,
      deathYear: 1818,
      birthPlace: 'York / Surry County, VA',
      deathPlace: 'Oglethorpe County, GA',
      branch: 'powell',
      generation: 7,
      status: 'verified',
      tagline: 'Oglethorpe County, Georgia planter whose May 24, 1816 will (proved June 15, 1818) names son Seymour Powell',
      summary:
        'Oglethorpe County, Georgia planter ("Seymour Powell senior" in his estate packet) whose will dated May 24, 1816 and codicil were proved before the Court of Ordinary on June 15, 1818 (establishing death by June 15, 1818; estate appraised June 30, 1818). Names wife Elizabeth and sons Thomas, Edward W., Drury, Hudson, and in the eighth clause "my beloved son Seymour Powell" (devising the 300-acre home tract after Elizabeth’s death or remarriage, enslaved people Jim, Sterling, Nan & children, Jinny, and Pharo, and a 69-gallon still). Because the packet does not name son Seymour’s wife or Alabama move, the bridge to Lowndes County remains a candidate-parent link.',
      tidbits: [
        {
          title: 'Oglethorpe County Tax Digests (1799–1802, Long Creek) & 1805 Land Lottery Drawer Lead',
          text: 'Four consecutive Georgia Archives tax digests in Capt. Isaac Collier’s District (Long Creek, Oglethorpe Co.) trace Seymour Powell before his will (no "Sr." suffix or personal signature): 1799 (p. 31 no. 36, immediately after Thomas: 522 ac L.C., 16 enslaved people, grantee Thomas Rutledge, adjoining George Young), 1800 (p. 32 "for Seymour Powell": 422 ac, 15 enslaved, grantee Geo. Lumpkin, adjoining Geo. Young — preserve acreage/grantee difference), 1801 (p. 37 no. 37: 522 ac, 14 enslaved, Thos. Rutledge / Charles Smith; next page p. 38 keeps separate John Powell’s 300-ac tract distinct), and 1802 (p. 39 nos. 57–59: 522 ac, 14 enslaved, Thos. Rutledge / Geo. Young, followed immediately by "for Thomas Powell" and "for Edward W. Powell"). On the 1805 Oglethorpe Land Lottery eligible-drawers list (p. 10, nos. 40–43, lead only — neither winning draw nor deed), "Semore" Powell (2 draws) precedes Thomas, Edward W., and Drury Powell (1 draw each).',
          confidence: 'verified'
        },
        {
          title: 'May 24, 1816 Will, Codicil, Scrivener Oath (Thomas W. Cobb) & 1818 Alabama Territory Return',
          text: 'Detailed readings of Oglethorpe Film 007702317 (pp. 2–9) clarify authorship and estate scope: testator "Seymour Powell senior" devised land/bequests across wife Elizabeth (life/widowhood estate in 300-acre home tract) and sons Thomas (Buffalo Fork of Long Creek), Edward W. (Long Creek — do not silently expand "W." to Whitaker), Drury ($600), Hudson (Long Creek & $300), and Seymour (Clause 8: 300-acre home tract after Elizabeth, enslaved people incl. Jane & children, 69-gallon still; Clause 10 four-part division). A codicil altered the bequests of two enslaved boys (Lemon/London and Major) between Thomas and Drury; on June 15, 1818 witness Thos. W. Cobb swore he wrote the will and codicil at the testator’s request and saw him subscribe (so the retained pages show Cobb’s hand, not a verified signature sample of Seymour Sr.). On frame 1063 (separate from the June 30 appraisers’ certification on frame 1067), a joint return of $2,105.17 of estate property in the Alabama Territory (incl. three enslaved boys, tools, livestock & an $81.17 Drury Powell note dated/due Nov. 16, 1817) carries the bracketed names "Thos Powell" & "Sey. Powell" as Executors (no Alabama county, stated residence, or confirmed autographs).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/seymour-powell-sr-1799-oglethorpe-tax.jpg',
          thumb: 'sources/thumbs/seymour-powell-sr-1799-oglethorpe-tax.jpg',
          title: 'Seymour Powell (522 Acres Long Creek, 16 Enslaved) — 1799 Oglethorpe Co., GA Tax Digest (p. 31)',
          year: 1799,
          type: 'vital',
          citation: 'Georgia Archives, Oglethorpe County Tax Digests (1795–1799), Capt. Isaac Collier’s District, p. 31, no. 36, image 12991',
          notes: 'Lists Seym[o/u]r Powell immediately after Thomas Powell (522 acres 2nd-quality oak & hickory on Long Creek, 16 enslaved people, grantee Thomas Rutledge, adjoining George Young, tax $6.55¼); official register with no "Sr." suffix or personal signature.'
        },
        {
          file: 'sources/seymour-powell-sr-1802-oglethorpe-tax.jpg',
          thumb: 'sources/thumbs/seymour-powell-sr-1802-oglethorpe-tax.jpg',
          title: 'Seymour Powell (522 Acres L.C.) With Returns for Thomas & Edward W. Powell — 1802 Oglethorpe Tax Digest (p. 39)',
          year: 1802,
          type: 'vital',
          citation: 'Georgia Archives, Oglethorpe County Tax Digests (1800–1805), Capt. Collier’s District, p. 39, nos. 57–59, image 13304',
          notes: 'Lists Seymour Powell (522 acres Long Creek, 14 enslaved people, grantee Thos. Rutledge, adjoining Geo. Young, tax $5.99¼) followed immediately by "for Thomas Powell" and "for Edward W. Powell" (no personal signature or suffix).'
        },
        {
          file: 'sources/seymour-powell-sr-1816-oglethorpe-will.jpg',
          thumb: 'sources/thumbs/seymour-powell-sr-1816-oglethorpe-will.jpg',
          title: 'Will of Seymour Powell Sr. (8th Clause Naming Son Seymour Powell) — May 24, 1816 (Oglethorpe Co., GA)',
          year: 1816,
          type: 'probate',
          citation: 'Oglethorpe County, Georgia Estate Packet, Film 007702317, p. 4 / image 1056 (dated May 24, 1816; proved June 15, 1818)',
          notes: 'Clause 8 devises the 300-acre home tract (after wife Elizabeth’s death/remarriage), named enslaved people, and 69-gallon still to "my beloved son Seymour Powell" (body written by scrivener Thos. W. Cobb per June 15, 1818 oath on frame 1062); does not name son’s wife or Alabama migration.'
        }
      ],
      chartNotes: '1799–1802 Collier’s District tax digests anchor Seymour Powell on 522 acres on Long Creek alongside Thomas & Edward W. Powell (keep separate 1801 p. 38 John Powell’s 300-acre tract distinct from Seymour’s 1816 300-acre home tract; keep 1800 422-ac/Geo. Lumpkin entry noted without silently altering to 522). Note witness Thomas W. Cobb wrote the 1816 will & codicil (do NOT attach the 1818 executors’ names on frame 1063 as handwriting of Seymour Sr.), and keep Georgia Archives RG 209-2-6 court inventory entries (1812 Upson v. Hudson & Seymour Powell, Sr.; 1811 Allison v. Seymour Powell [identity unverified]) as lookup leads. Keep seymour-powell-sr -> seymour-powell-jr as candidate-parent pending Oglethorpe estate receipts/deeds.',
      nextLookups: [
        'Check 1798 and 1803–05 Oglethorpe tax digests for the 522-acre Thomas Rutledge Long Creek tract and trace its original grant/chain of title alongside the Buffalo Fork parcel.',
        'Request Georgia Archives RG 209-2-6 unbound Oglethorpe court files (1811 Allison v. Seymour Powell; 1812 Upson v. Hudson & Seymour Powell Sr.; 1811 Freeman v. Hudson & Whitaker Powell; 1815 Hudson Powell v. Nowel) and full 1818 executor bonds/vouchers.'
      ],
      sources: [
        { label: 'Georgia Archives — 1799 Oglethorpe Tax Digest, Collier’s District p. 31 (Seymour Powell, 522 ac, Image 12991)', url: 'https://vault.georgiaarchives.org/digital/collection/tax/id/12991' },
        { label: 'Georgia Archives — 1800 Oglethorpe Tax Digest, Collier’s District p. 32 ("for Seymour Powell", 422 ac, Image 13201)', url: 'https://vault.georgiaarchives.org/digital/collection/tax/id/13201' },
        { label: 'Georgia Archives — 1801 Oglethorpe Tax Digest, Collier’s District p. 37 (Seymour Powell, 522 ac, Image 13254; cf. p. 38 John Powell 13255)', url: 'https://vault.georgiaarchives.org/digital/collection/tax/id/13254' },
        { label: 'Georgia Archives — 1802 Oglethorpe Tax Digest, Collier’s District p. 39 (Seymour, Thomas & Edward W. Powell, Image 13304)', url: 'https://vault.georgiaarchives.org/digital/collection/tax/id/13304' },
        { label: 'Lead — Georgia Archives 1805 Oglethorpe Land Lottery Eligible Drawers p. 10 (Semore, Thomas, Edward W., Drury Powell, Image 42550)', url: 'https://vault.georgiaarchives.org/digital/collection/tax/id/42550' },
        { label: 'Oglethorpe County, GA Estate Packet — Will, Codicil & Thomas W. Cobb Oath (1816–18, Frames 1056–1062 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8635/images/007702317_01056' },
        { label: 'Oglethorpe County, GA Estate Packet — 1818 Alabama Territory Executors’ Return (Frame 1063 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8635/images/007702317_01063' },
        { label: 'Georgia Archives RG 209-2-6 — Oglethorpe Unbound Court Inventory (1811–15 Powell Debts & Cases)', url: 'https://georgiaarchives.org/what_do_we_have/online_indexes/pdi/RG209/209-02-006.htm' }
      ]
    },

    {
      id: 'zachariah-whitman-ii',
      name: 'Pvt. Zachariah Whitman II',
      dates: 'Nov. 18, 1722 – 1793',
      birthYear: 1722,
      deathYear: 1793,
      birthPlace: 'Stow, MA',
      deathPlace: 'Stow, MA',
      branch: 'powell',
      generation: 7,
      status: 'verified',
      tagline: 'Born Nov. 18, 1722 in Stow (proved son of John Whitman in 1767/72 will); 1776 Middlesex alarm list (ages 50–60)',
      summary:
        'Born November 18, 1722 in Stow, Massachusetts ("Zacheriah, s. John and Margret," Stow VRs p. 100) and directly proved as son of Deacon John Whitman in John’s Oct. 15, 1767 will (Middlesex file 24574, proved Sept. 8, 1772, leaving "my Son Zechariah Whitman" half his pine land east of Boons Pond plus livestock and furnishings). Published marriage intention (NOT wedding date!) with Elizabeth Gates in Stow on February 14, 1746/47; Stow VRs p. 98 record son Daniel born March 7, 1765 to Zachariah and Elizabeth (distinguish from his son Zechariah b. Aug. 22, 1747 and Westminster namesakes). Listed on Capt. Benjamin Munroe’s Middlesex alarm list (ages 50–60, probably 1776 — no rank "Private" printed; separate from the Bristol alarm sergeant).',
      tidbits: [
        {
          title: 'Proved Son of Deacon John Whitman in 1767/72 Middlesex Will (#24574) & 1771 Stow Tax Index',
          text: 'Close reading of Middlesex Probate File 24574 (film 007553818, frames 896–897; will dated Oct. 15, 1767, proved Sept. 8, 1772) details John’s exact legacy to "my Son Zechariah Whitman": half of his pine land easterly of Boons Pond, the bed & proper furniture on which John usually slept in the westerly front room, the looking glass, desk, and large table in that room, one [line-back?] cow, half the sheep, and a pair of two-year-old steers (upgrading deacon-john-whitman-1688 -> zachariah-whitman-ii to verified parent; note the preceding clause names a DIFFERENT Daniel, child of deceased son John, and witness Benjamin Munroe is not yet proved the 1776 captain; no signature of Zechariah or mention of Elizabeth). Independently, the 1771 Stow tax valuation name index (New Horizons, W block) lists Charles, Zechariah, and Zechariah Jr. simultaneously before Zechariah Jr.’s Dec. 23, 1773 marriage intention to Abigail Wood (name index only; no values, ages, or stated kinship).',
          confidence: 'verified'
        },
        {
          title: 'Stow Intention (Feb. 14, 1746/47) & 1776 Middlesex Alarm List Distinction',
          text: 'Stow Vital Records p. 222 record "Zechariah and Elizabeth Gates, int. Feb. 14, 1746–7" (an intention ONLY, not the wedding date!). Massachusetts Soldiers & Sailors Vol. XVII p. 193 places Zachariah on Capt. Benjamin Munroe’s 6th Co., 4th Middlesex Regt. alarm list (ages 50–60, c. 1776 — fitting 1722 and excluding 1747, without printing rank "Private" — keep separate from Lt. Joshua Alden’s Bristol alarm sergeant and the 1790 Westminster namesake).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/whitman-gates-1747-stow-intention.pdf',
          title: 'Stow Vital Records — Zechariah Whitman & Elizabeth Gates Marriage Intention (Feb. 14, 1746/47)',
          year: 1747,
          type: 'vital',
          citation: 'Vital Records of Stow, Massachusetts, to the Year 1850 (NEHGS, 1911), pp. 37, 222 (Internet Archive)',
          notes: 'Records marriage intention (NOT wedding date) published Feb. 14, 1746/47 in Stow; p. 37 also lists candidate Elizabeth Gates b. May 30, 1724 alongside other Elizabeths.'
        },
        {
          file: 'sources/stow-whitman-1765-births.pdf',
          title: 'Stow Vital Records — Daniel (Mar. 7, 1765), Zacheriah (1722) & Zechariah (1747) Whitman Births',
          year: 1765,
          type: 'vital',
          citation: 'Vital Records of Stow, Massachusetts, to the Year 1850 (NEHGS, 1911), pp. 98–100 (Internet Archive)',
          notes: 'Documents Zacheriah (s. John & Margret, Nov. 18, 1722), son Zechariah (s. Zechariah & Elizabeth, Aug. 22, 1747), and son Daniel (s. Zachariah & Elizabeth, Mar. 7, 1765).'
        },
        {
          file: 'sources/deacon-john-whitman-1772-will.jpg',
          thumb: 'sources/thumbs/deacon-john-whitman-1772-will.jpg',
          title: 'Will of Deacon John Whitman of Stow (Names Son Zechariah & Orders Boston’s Freedom) — 1767/1772',
          year: 1772,
          type: 'probate',
          citation: 'Middlesex County, MA Probate File 24574, image 000896 / p. 3 (will dated Oct. 15, 1767; proved Sept. 8, 1772; Ancestry)',
          notes: 'Proves "my Son Zechariah Whitman" (half pine land east of Boons Pond & personal property) and contains interlined clause directing executor Charles Whitman to support and free enslaved man Boston after John’s death.'
        }
      ],
      sources: [
        { label: 'Middlesex County Probate File 24574 — Will of John Whitman of Stow (1767/1772, Frames 896–897 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9069/images/007553818_00895' },
        { label: 'Index — 1771 Massachusetts Tax Valuation List, Stow (Charles, Zechariah & Zechariah Jr., New Horizons)', url: 'https://mail.newhorizonsgenealogicalservices.com/ma-tax-list/ma-tax-list-1771-stow-middlesex.htm' },
        { label: 'Vital Records of Stow, MA — Whitman Births (pp. 98–100, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=100' },
        { label: 'Vital Records of Stow, MA — Gates Birth & Whitman Intention (pp. 37, 222, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=39' },
        { label: 'Massachusetts Soldiers & Sailors of the Revolutionary War Vol. XVII, p. 193 (1776 Alarm List, Internet Archive)', url: 'https://archive.org/download/massachusettssol17mass/massachusettssol17mass.pdf#page=203' },
        { label: '1790 U.S. Federal Census — Stow (p. 561) vs. Westminster (p. 663) Zachariah Whitmans (Internet Archive)', url: 'https://archive.org/download/populationsc17900004unit/populationsc17900004unit.pdf#page=606' },
        { label: 'Lead — Ezekiel Whitman, Memoir of John Whitman (1832, pp. 25, 35, Internet Archive)', url: 'https://archive.org/download/memoirjohnwhitm00whitgoog/memoirjohnwhitm00whitgoog.pdf#page=8' },
        { label: 'Lead — Farnam (1889, pp. 45–46, 67–70 & 840–841 — Stow vs. Westminster Conflicts, Internet Archive)', url: 'https://archive.org/download/historyofdescend01farn/historyofdescend01farn.pdf#page=113' },
        { label: 'Lead — W. S. Heywood, History of Westminster (1893, Pt. 2 p. 915 Lot 88 Deed Lead & Pt. 1 p. 210 1798 Tax, Internet Archive)', url: 'https://archive.org/download/historyofwestmin2172heyw/historyofwestmin2172heyw.pdf#page=911' }
      ],
      nextLookups: [
        'Inspect Worcester Registry of Deeds for the reported Feb. 18, 1773 father-to-son sale of Westminster Lot 88, 2nd Division (cited in Heywood Pt. 2 p. 915), checking acknowledgment/recording dates and any dower release signed/marked by Elizabeth.',
        'Inspect Middlesex deeds after 1772/1793 for John’s Stow pine land east of Boons Pond, original Stow 1771 tax sheets (Mass. Archives vols. 132–134), and original signed Capt. Benjamin Munroe alarm roll.'
      ],
      chartNotes: 'Middlesex file 24574 proves deacon-john-whitman-1688 -> zachariah-whitman-ii (upgraded to verified parent). Secondary leads & conflicts (0 copied): (1) Ezekiel Whitman (1832, pp. 25, 35) places sons Daniel & John at Henniker, Thomas at Stow, and Zechariah at Westminster without naming a wife; (2) Farnam (1889, pp. 45–46, 67–70, 840–841) misdates John’s 1767 will to 1757, cross-references 515 to Thomas (#303) instead of Zechariah (#304), prints Elizabeth Gates b. 1727 (vs. 1724 candidate), gives an impossible Feb. 29, 1829 death for Daniel (#528 vs. Sept. 13, 1834 in #13904), and splits younger Zechariah’s birth between Aug. 22 (#516, matching Stow VRs) and Aug. 12 (#12732 & Heywood p. 915); (3) Heywood Pt. 1 pp. 207–211 ($3,040 Westminster valuation on p. 210, exceeded by at least three names on p. 207) documents the YOUNGER Westminster Zachariah in 1798—NOT proof of the elder Stow man surviving to 1798! Keep zachariah-whitman-ii -> daniel-whitman as candidate-parent until the Henniker 1750 vs. Stow 1765 conflict is resolved.',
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
      tagline: 'Published marriage intention with Zechariah Whitman in Stow on Feb. 14, 1746/47; mother of Daniel (b. Mar. 7, 1765)',
      summary:
        'Stow Vital Records (p. 222) record the marriage intention (not wedding date) of Zechariah Whitman and Elizabeth Gates on February 14, 1746/47, and Stow births (pp. 98–100) list children of Zachariah/Zechariah and Elizabeth including Zechariah (Aug. 22, 1747) and Daniel (Mar. 7, 1765). Stow p. 37 lists a candidate Elizabeth born May 30, 1724 to Daniel and Anna Gates alongside other Stow Elizabeths (note: Middlesex will #8942 of 1778 belongs to a younger Daniel Gates in U.S. service, NOT the Daniel who died in 1759, and an inscribed family spoon fails to prove maiden name "Eveleth" for Anna).',
      tidbits: [
        {
          title: 'Stow Intention (Feb. 14, 1746/47) & Candidate Daniel & Anna Gates Birth (May 30, 1724)',
          text: 'Stow VRs p. 222 confirm the Feb. 14, 1746/47 marriage intention to Zechariah Whitman (correcting earlier claims that Feb. 14, 1746 was the wedding date). Stow p. 37 records Elizabeth, daughter of Daniel & Anna Gates, May 30, 1724 alongside other Elizabeths; caution: do NOT cite 1778 Middlesex probate #8942 (a younger soldier Daniel Gates, brother of Oliver) as the 1759 decedent Daniel Gates.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/whitman-gates-1747-stow-intention.pdf',
          title: 'Stow Vital Records — Zechariah Whitman & Elizabeth Gates Marriage Intention (Feb. 14, 1746/47)',
          year: 1747,
          type: 'vital',
          citation: 'Vital Records of Stow, Massachusetts, to the Year 1850 (NEHGS, 1911), pp. 37, 222 (Internet Archive)',
          notes: 'Records marriage intention Feb. 14, 1746/47 (not wedding date) and candidate Elizabeth, d. Daniel & Anna Gates, May 30, 1724.'
        },
        {
          file: 'sources/stow-whitman-1765-births.pdf',
          title: 'Stow Vital Records — Daniel (Mar. 7, 1765), Zacheriah (1722) & Zechariah (1747) Whitman Births',
          year: 1765,
          type: 'vital',
          citation: 'Vital Records of Stow, Massachusetts, to the Year 1850 (NEHGS, 1911), pp. 98–100 (Internet Archive)',
          notes: 'Names Elizabeth alongside Zachariah/Zechariah as mother of Zechariah (1747) and Daniel (Mar. 7, 1765) without stating maternal maiden name.'
        }
      ],
      sources: [
        { label: 'Vital Records of Stow, MA — Gates Birth & Whitman Intention (pp. 37, 222, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=39' },
        { label: 'Vital Records of Stow, MA — Whitman Births (pp. 98–100, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=100' },
        { label: 'Vital Records of Stow, MA — Gates Family Birth Group (pp. 41–42, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=43' },
        { label: 'Lead — Farnam (1889, p. 68 Entry 515: Elizabeth Gates b. 1727 Conflict, Internet Archive)', url: 'https://archive.org/download/historyofdescend01farn/historyofdescend01farn.pdf#page=157' },
        { label: 'Lead — W. S. Heywood, History of Westminster (1893, Pt. 2 p. 915 — Feb. 18, 1773 Lot 88 Deed Lookup, Internet Archive)', url: 'https://archive.org/download/historyofwestmin2172heyw/historyofwestmin2172heyw.pdf#page=911' }
      ],
      nextLookups: [
        'Check Worcester Registry of Deeds for the reported Feb. 18, 1773 Westminster Lot 88 deed by Zachariah Whitman for any dower release signed or marked by Elizabeth, plus Middlesex heir releases distinguishing Daniel & Anna Gates (1741 deed) from later Daniel Gates (1778).'
      ],
      chartNotes: 'Feb. 14, 1746/47 is a marriage intention only (without parents, age, or wedding day). Secondary date conflict: Farnam entry 515 (p. 68) gives Elizabeth Gates born 1727, conflicting with the May 30, 1724 Stow candidate (daughter of Daniel & Anna Gates, p. 37), and Heywood (1893, Pt. 2 p. 915) expressly lacks her maiden surname while pointing to a testable Feb. 18, 1773 Westminster Lot 88 deed. Keep elizabeth-gates -> daniel-whitman as candidate-parent pending resolution of the Henniker 1750 vs. Stow 1765 Daniel Whitman conflict.',
    },

    {
      id: 'philip-godfrid-kast',
      name: 'Dr. Philip Godfrid Kast',
      dates: 'c. 1739 – 1781',
      birthYear: 1739,
      deathYear: 1781,
      birthPlace: 'Massachusetts / German-American heritage',
      deathPlace: 'Londonderry / East Derry, NH',
      branch: 'powell',
      generation: 7,
      status: 'verified',
      tagline: 'Salem apothecary ("At the Sign of the Lion & Mortar", 1761–75) & Londonderry, NH physician (1781 insolvent estate #4740)',
      summary:
        'Colonial apothecary and physician in Salem, Massachusetts—documented five years earlier than previously known in Essex Institute transcriptions of his June 8, 1761 opening notice (below the Friends’ Meeting House, opposite the Snow Tavern) and Jan. 23, 1764 Lyon and Mortar mail-order advertisement, followed by 1766–73 press ads, his 1772 Essex Gazette note citing an unnamed brother in London, and his c. 1774 trade card (by April 25, 1775 Jonathan Waldo advertised the shop "lately improved by Dr. Kast"). Haverhill records show a Jan. 22, 1770 marriage license for Philip Godfrid Kast, Salem physician (age 31), and Sarah Duncan (age 29), and Salem VRs p. 480 record daughter Sarah born Apr. 3, 1772 to Philip Godfrid & Sally Kast. Relocated to Londonderry, New Hampshire, where Rockingham Probate #4740 (bond Sept. 26, 1781, £2,000, insolvent) names widow Sally Kast and Boston physician Thomas Kast as administrators with Haverhill merchant James McHard as co-surety.',
      tidbits: [
        {
          title: 'Salem Apothecary From June 1761 & “At the Sign of the Lyon and Mortar” (1764–75)',
          text: 'Essex Institute Historical Collections transcriptions extend his Salem shop back to 1761: (1) Vol. 48 (1912, p. 92, citing Boston Evening Gazette, June 8, 1761) announces Philip Godfrid Kast’s newly opened apothecary shop below the Friends’ Meeting House, opposite the Snow Tavern in Salem, promising Boston prices on medicines and spices (predating his 1766 Post-Boy ad; no age/family); and (2) Vol. 49 (1913, p. 143, citing Boston Gazette, Jan. 23, 1764) advertises London-imported medicines, teeth-drawers, lancets, marble mortars, and silver-tipped instrument pouches at the "Sign of the Lyon and Mortar" in Salem, inviting country practitioners to order by letter ("used as well by Letters, as if present themselves"). Later 1766–73 ads (incl. June 9, 1772 naming an unnamed brother in London) and his c. 1774 trade card continue the shop until Jonathan Waldo’s Apr. 25, 1775 notice.',
          confidence: 'verified'
        },
        {
          title: 'Sept. 26, 1781 Londonderry Probate (#4740) & Separate Boston Physician Namesake Warning',
          text: 'Comparative reading of Rockingham Estate #4740 (film 007129595, frames 421, 429, 431, 442, 446) sharpens both family links and namesake boundaries: the Sept. 26, 1781 £2,000 bond names widow Sally Kast & Boston physician Thomas Kast as administrators with fourth signer "James McHard of Haverhill, Merchant" as co-surety (McHard also holds a £65 10s creditor claim — share £8 0s 11¾d — on the Jan. 1784/distribution lists), while a SEPARATE creditor listed as "Dr. Philip Godfrid Kast" holds a £477 10s 6d claim (share £58 12s 8¾d)! Likewise, Clark v. Kast (Mass. Superior Court of Judicature, 1760–62, Ames Foundation pp. 309–310, 549–551) preserves two Mar. 17, 1761 acknowledgments by a Boston physician Phil./Ph. Godfrid Kast (witness Arodi Thayer; 1759 assault suit) — do NOT attribute those Boston court receipts or Boston King’s Chapel 1757/67 entries to the Salem man.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/philip-godfrid-kast-1761-salem-shop-essex.jpg',
          thumb: 'sources/thumbs/philip-godfrid-kast-1761-salem-shop-essex.jpg',
          title: 'Philip Godfrid Kast Opens Salem Apothecary Shop (June 8, 1761 Notice) — Essex Inst. Hist. Coll. 48 (p. 92)',
          year: 1761,
          type: 'newspaper',
          citation: 'Essex Institute Historical Collections Vol. 48 (1912), p. 92 (transcribing Boston Evening Gazette, June 8, 1761; Internet Archive)',
          notes: 'Earliest verified Salem shop notice ("a little below the Friend’s Meeting House, opposite to the Snow Tavern in SALEM"), predating his 1766 ad by nearly five years; later 1912 transcription with no autograph, age, or family named.'
        },
        {
          file: 'sources/philip-godfrid-kast-1764-lyon-mortar-essex.jpg',
          thumb: 'sources/thumbs/philip-godfrid-kast-1764-lyon-mortar-essex.jpg',
          title: 'Philip Godfrid Kast Mail-Order Notice ("Sign of the Lyon and Mortar", Jan. 23, 1764) — Essex Inst. Vol. 49 (p. 143)',
          year: 1764,
          type: 'newspaper',
          citation: 'Essex Institute Historical Collections Vol. 49 (1913), p. 143 (transcribing Boston Gazette, Jan. 23, 1764; Internet Archive)',
          notes: 'Advertises London-imported medicines, teeth-drawers, lancets, and silver-tipped pocket instrument pouches at the Lyon and Mortar in Salem, offering practitioners equal service by letter; later 1913 transcription, provisional bridge to Londonderry estate.'
        },
        {
          file: 'sources/kast-mchard-1770-haverhill-marriages.pdf',
          title: 'Haverhill Vital Records — Sarah McHard/Duncan (1764) & Dr. Philip G. Kast License (Jan. 22, 1770)',
          year: 1770,
          type: 'vital',
          citation: 'Vital Records of Haverhill, Massachusetts, to the End of the Year 1849, Vol. II (Topsfield, 1911), pp. 95–96, 186, 210 (Internet Archive)',
          notes: 'Records Jan. 22, 1770 license of Philip Godfrid Kast (Salem physician, 31) and Sarah Duncan (29), alongside earlier Jan. 21, 1764 marriage of Sarah McHard and George Duncan of Boston.'
        },
        {
          file: 'sources/salem-kast-1772-births.pdf',
          title: 'Salem Vital Records — Sarah, Daughter of Philip Godfrid & Sally Kast (Apr. 3, 1772)',
          year: 1772,
          type: 'vital',
          citation: 'Vital Records of Salem, Massachusetts, to the End of the Year 1849, Vol. I (Essex Institute, 1916), pp. 479–480 (Internet Archive)',
          notes: 'Records Sarah born Apr. 3, 1772 to Philip Godfrid & Sally Kast (matching Sarah K. Whitman’s New Market, AL headstone) plus 1770 Margaret & Elisabeth McHard Kast entries.'
        },
        {
          file: 'sources/philip-godfrid-kast-1772-essex-gazette.jpg',
          thumb: 'sources/thumbs/philip-godfrid-kast-1772-essex-gazette.jpg',
          title: 'P. G. Kast Advertisement (Brother in London Buying Drugs) — June 9, 1772 Essex Gazette',
          year: 1772,
          type: 'newspaper',
          citation: 'The Essex Gazette (Salem, MA), June 9, 1772 (reproduced by The Adverts 250 Project)',
          notes: 'Signed "P. G. Kast" at the Sign of the Lion & Mortar in Salem, reporting his unnamed brother resides in London purchasing drugs for cash, with Ipswich agent Joseph Gowen.'
        },
        {
          file: 'sources/philip-godfrid-kast-1774-trade-card.jpg',
          thumb: 'sources/thumbs/philip-godfrid-kast-1774-trade-card.jpg',
          title: 'Philip Godfrid Kast Engraved Salem Apothecary Trade Card ("Lion & Mortar") — c. 1774',
          year: 1774,
          type: 'photo',
          citation: 'Philip Godfrid Kast Trade Card, Salem, MA (c. 1774, Readex Report Apr. 2011)',
          notes: 'Shop sign and printed heading advertising Philip Godfrid Kast’s Salem apothecary and medicines imported from London.'
        },
        {
          file: 'sources/philip-godfrid-kast-1781-probate-bond.jpg',
          thumb: 'sources/thumbs/philip-godfrid-kast-1781-probate-bond.jpg',
          title: 'Administration Bond for Dr. Philip Godfrid Kast (Sally Kast, Dr. Thomas Kast & James McHard) — Sept. 26, 1781',
          year: 1781,
          type: 'probate',
          citation: 'Rockingham County, New Hampshire Probate File 4740, Film 007129595, frame 431 (Sept. 26, 1781; Ancestry)',
          notes: '£2,000 bond naming widow Sally Kast (Londonderry) & physician Thomas Kast (Boston) administrators of physician Philip Godfrid Kast late of Londonderry, with co-sureties John Calfe & fourth signer James McHard (Haverhill merchant, separate £65 10s creditor alongside separate £477 10s 6d creditor "Dr Philip Godfrid Kast").'
        }
      ],
      chartNotes: 'Salem VRs (Apr. 3, 1772) match Sarah K. Whitman’s Alabama headstone verbatim, though no explicit probate legacy yet links the 1772 Salem child to the 1863 Alabama widow — keep philip-godfrid-kast -> sarah-kast as candidate-parent pending estate/deed confirmation (and keep the 1761–75 Salem apothecary’s link to the 1781 Londonderry decedent provisional). Namesake warning: do NOT attribute to this Salem man either the Boston physician receipts in Clark v. Kast (Mar. 17, 1761, Mass. SCJ Ames Foundation pp. 309–310, 549–551, witness Arodi Thayer), the 1757/67 Boston King’s Chapel entries, the separate £477 10s 6d creditor "Dr Philip Godfrid Kast" in Estate #4740 (frames 442/446), or the 1791 Essex probate file 15263.',
      nextLookups: [
        'Inspect 1791 Essex County probate file 15263 (separate Dr. Kast estate) for any Londonderry estate claims, check original June 8, 1761 & Jan. 23, 1764 Boston Gazette issues against the 1912–13 Essex Institute transcriptions, and keep Boston SCJ reel 7942988 (images 123 & 220) separate.'
      ],
      sources: [
        { label: 'Essex Institute Historical Collections Vol. 48 (1912, p. 92 — June 8, 1761 Salem Shop Opening Notice, Internet Archive)', url: 'https://archive.org/details/essexinstitutehi48esseuoft/page/n111/mode/1up' },
        { label: 'Essex Institute Historical Collections Vol. 49 (1913, p. 143 — Jan. 23, 1764 Lyon & Mortar Notice, Internet Archive)', url: 'https://archive.org/details/historicalcollec49esse/page/n158/mode/1up' },
        { label: 'Namesake Warning — Clark v. Kast (1760–62 Mass. SCJ, Ames Foundation pp. 309–310 & 549–551, Boston Physician Receipts)', url: 'https://amesfoundation.law.harvard.edu/MassSCJ/1760-1762.pdf#page=313' },
        { label: 'Vital Records of Haverhill, MA Vol. II — Duncan/McHard/Kast Marriages (pp. 95–96, 186, 210, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofha02have/vitalrecordsofha02have.pdf#page=101' },
        { label: 'Vital Records of Salem, MA Vol. I — Kast Births (pp. 479–480, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofsa01sale/vitalrecordsofsa01sale.pdf#page=483' },
        { label: 'The Essex Gazette — P. G. Kast Advertisement (June 9, 1772, Adverts 250 Project)', url: 'https://adverts250project.org/wp-content/uploads/2022/06/Jun-9-1772-Essex-Gazette.jpg' },
        { label: 'Philip Godfrid Kast Salem Trade Card (c. 1774, Readex)', url: 'https://www.readex.com/sites/default/files/Readex/newsletters/The%20Readex%20Report/April2011/images/kast.jpg' },
        { label: 'Rockingham County, NH Probate File 4740 — Administration Bond & Estate (1781–84, Frames 421–446 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8996/images/007129595_00430' },
        { label: 'Old Hopkinton Cemetery Survey (Section D, Row 5 Pos. 20 — Widow Sarah Kast d. May 17, 1835)', url: 'https://www.hopkinton-nh.gov/sites/g/files/vyhlif716/f/uploads/06-section_d.pdf#page=26' }
      ]
    },

    {
      id: 'sarah-mchard',
      name: 'Sarah (McHard) Kast',
      maidenName: 'McHard',
      dates: 'c. 1738 – May 17, 1835',
      birthYear: 1738,
      deathYear: 1835,
      birthPlace: 'Haverhill, MA',
      deathPlace: 'Hopkinton, NH',
      branch: 'powell',
      generation: 7,
      status: 'verified',
      tagline: 'Widow of Dr. Philip Godfrid Kast (1781 Londonderry probate bond w/ James McHard); died May 17, 1835 in Hopkinton, NH (98th yr)',
      summary:
        'Haverhill Vital Records record Sarah McHard marrying George Duncan of Boston on Jan. 21, 1764 and a Jan. 22, 1770 license for Dr. Philip Godfrid Kast (31) and Sarah Duncan (29); Salem VRs p. 480 list Margaret & Elisabeth McHard Kast (1770) and Sarah (Apr. 3, 1772, parents Philip Godfrid & Sally Kast). On Sept. 26, 1781 in Rockingham County, NH (File 4740), widow "Sally Kast" of Londonderry administered her late husband’s insolvent estate alongside Dr. Thomas Kast of Boston — with Haverhill merchant James McHard signing her £2,000 bond as co-surety! Town of Hopkinton’s Old Hopkinton Cemetery survey (Section D, row 5 pos. 20) records Mrs. Sarah Kast, widow of Dr. Philip G. Kast, dying May 17, 1835 in her 98th year (implying c. 1737–38; distinct from adjacent pos. 21 Sarah, wife of Thomas Kast, d. Apr. 10, 1836).',
      tidbits: [
        {
          title: 'Rockingham Probate #4740 Comparative Readings: Three "Sally Kast" Signatures & Haverhill Merchant James McHard',
          text: 'Close comparative reading of Rockingham File 4740 (film 007129595, frames 421, 429, 431, 442, 446) documents three signatures by widow Sally Kast across the Sept. 26, 1781 bond (signed Sally Kast, Tho: Kast, John Calfe, James McHard of Haverhill, Merchant), the Haverhill household articles list (crimson curtains, bed quilt, mahogany dining table, marble slab, pewter still/dishes — signed Tho: Kast then Sally Kast), and her Nov. 17, 1784 sworn account (£215 8s 7d incl. £30 widow’s allowance & maintenance for two unnamed children under age 7 [note Sarah b. Apr. 1772 was already over 9 in Sept. 1781], plus an N.B. noting two lots sold for taxes and mill charges exceeding twice its value). James McHard also appears as a £65 10s creditor (distinct from separate creditor Dr. Philip Godfrid Kast’s £477 10s 6d claim); the bond and accounts prove neither Sally’s maiden surname, her exact kinship to McHard, nor authorship of the body/note text.',
          confidence: 'verified'
        },
        {
          title: 'Old Hopkinton Cemetery Grave (May 17, 1835, 98th Year) — Distinguish From Adjacent Sarah Kast',
          text: 'The official Town of Hopkinton Old Hopkinton Cemetery survey (Section D, p. 26, row 5 pos. 20) transcribes the grave of Mrs. Sarah Kast, widow of Dr. Philip G. Kast, died May 17, 1835 in her 98th year (c. 1737–38). Caution: adjacent position 21 belongs to a DIFFERENT Sarah Kast, wife of Thomas Kast, who died April 10, 1836 — never merge them.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/kast-mchard-1770-haverhill-marriages.pdf',
          title: 'Haverhill Vital Records — Sarah McHard/Duncan (1764) & Dr. Philip G. Kast License (Jan. 22, 1770)',
          year: 1770,
          type: 'vital',
          citation: 'Vital Records of Haverhill, Massachusetts, to the End of the Year 1849, Vol. II (Topsfield, 1911), pp. 95–96, 186, 210 (Internet Archive)',
          notes: 'Pairs Jan. 21, 1764 marriage of Sarah McHard & George Duncan with Jan. 22, 1770 license of Philip Godfrid Kast (31) & Sarah Duncan (29).'
        },
        {
          file: 'sources/salem-kast-1772-births.pdf',
          title: 'Salem Vital Records — Sarah, Daughter of Philip Godfrid & Sally Kast (Apr. 3, 1772)',
          year: 1772,
          type: 'vital',
          citation: 'Vital Records of Salem, Massachusetts, to the End of the Year 1849, Vol. I (Essex Institute, 1916), pp. 479–480 (Internet Archive)',
          notes: 'Names Sally Kast with Philip Godfrid Kast as parents of Sarah (Apr. 3, 1772) alongside 1770 McHard-middle-named Kast children.'
        },
        {
          file: 'sources/philip-godfrid-kast-1781-probate-bond.jpg',
          thumb: 'sources/thumbs/philip-godfrid-kast-1781-probate-bond.jpg',
          title: 'Administration Bond for Dr. Philip Godfrid Kast (Sally Kast, Dr. Thomas Kast & James McHard) — Sept. 26, 1781',
          year: 1781,
          type: 'probate',
          citation: 'Rockingham County, New Hampshire Probate File 4740, Film 007129595, frame 431 (Sept. 26, 1781; Ancestry)',
          notes: 'Signed by widow Sally Kast (Londonderry) and Dr. Thomas Kast (Boston) with co-surety James McHard of Haverhill, Merchant.'
        }
      ],
      sources: [
        { label: 'Vital Records of Haverhill, MA Vol. II — McHard/Duncan/Kast Entries (Internet Archive)', url: 'https://archive.org/download/vitalrecordsofha02have/vitalrecordsofha02have.pdf#page=101' },
        { label: 'Collateral Lead — Vital Records of Haverhill Vol. II pp. 439–440 (Three James McHard Deaths 1736–1823, Internet Archive)', url: 'https://archive.org/details/vitalrecordsofha02have/page/n444/mode/2up' },
        { label: 'Vital Records of Salem, MA Vol. I — Kast Births (pp. 479–480, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofsa01sale/vitalrecordsofsa01sale.pdf#page=483' },
        { label: 'Rockingham County, NH Probate File 4740 — Administration Bond & Accounts (1781–84, Frames 421–446 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8996/images/007129595_00430' },
        { label: 'Town of Hopkinton, NH — Old Hopkinton Cemetery Survey Section D, Row 5 Pos. 20 (May 17, 1835)', url: 'https://www.hopkinton-nh.gov/sites/g/files/vyhlif716/f/uploads/06-section_d.pdf#page=26' }
      ],
      nextLookups: [
        'Test the Nov. 27, 1746 Haverhill-born James McHard (d. Apr. 1823 Hopkinton, state unspecified) against 1772 Essex probate for his father James McHard and 1823 Hopkinton (NH/MA) probate for a matching signature and named sisters/heirs linking him to Sally Kast.'
      ],
      chartNotes: '1764/1770 Haverhill entries, 1770 Salem McHard middle names, and James McHard’s 1781 bond signature/£65 10s claim strongly triangulate Sarah McHard -> Sarah Duncan -> Sally Kast—though Rockingham #4740 proves neither her maiden name, her exact kinship to McHard, nor body-text authorship, and her Jan. 1770 age 29 (~1740) sits uneasily against both the Jan. 24, 1738/9 Haverhill birth and her 98th year in May 1835 (~1737–38). Collateral lead (Haverhill VRs II pp. 439–440): rules out older James McHard (husband of Margret Whitely, d. June 1772) and infant son James (d. July 31, 1736) from signing the 1781 bond, pointing to son James born Nov. 27, 1746 who died Apr. 1823 at Hopkinton (state unspecified; identification still unproved). Keep sarah-mchard -> sarah-kast as candidate-parent pending estate record naming daughter Sarah Whitman.',
    },

    {
      id: 'simeon-dickerman',
      name: 'Simeon Dickerman',
      dates: 'July 20, 1766 – Sept. 27, 1841',
      birthYear: 1766,
      deathYear: 1841,
      birthPlace: 'New Haven (Mt. Carmel / Hamden), CT',
      deathPlace: 'Norton, Summit County, OH (res. Mt. Holly, VT)',
      branch: 'rustin',
      generation: 7,
      status: 'verified',
      tagline: 'Born July 20, 1766 in New Haven (son of Isaac Dickerman); 1810–40 Mt. Holly, VT resident who died of typhus in Norton, OH (1841)',
      summary:
        'New Haven Vital Records (p. 377) record "Simeon ye Son of Isaac Dickerman" born July 20, 1766 (no mother named in that entry). Enumerated continuously in Mount Holly, Rutland County, Vermont across four federal censuses (1810, 1820, 1830, and 1840). Contemporary Ohio and Vermont notices verify his death of typhus fever on September 27, 1841 in Norton, Summit County, Ohio (printing "in the 77th year of his age" — 1 yr high for July 1766 — "a resident of Mt. Holly Vt."), followed 17 days later by consort Mrs. Lydia Dickerman dying of chill fever in Norton on October 14, 1841.',
      tidbits: [
        {
          title: 'New Haven Birth Register (July 20, 1766) & 1810–1840 Mount Holly, VT Censuses',
          text: 'New Haven Vital Records Part I p. 377 confirm "Simeon ye Son of Isaac Dickerman was born July 20th A.D. 1766" (omitting his mother’s name, while later pp. 390 & 433 list children of Isaac & Sibel alongside a separate Isaac & Hannah). Four consecutive federal schedules (1810–40) trace Simeon Dickerman in Mount Holly, Rutland Co., VT.',
          confidence: 'verified'
        },
        {
          title: '1841 Akron & Rutland Notices: Died of Typhus in Norton, Ohio (Sept. 27, 1841)',
          text: 'The Sept. 29, 1841 Summit County Beacon (Akron, OH, p. 2) reports Simeon Dickerman died of typhus fever in Norton, Summit Co. on Sept. 27, 1841 in his 77th year ("a resident of Mt. Holly Vt."); the Nov. 2, 1841 Rutland Weekly Herald confirms his consort Mrs. Lydia Dickerman died in Norton 17 days later (Oct. 14, 1841, 57th year) of chill fever.',
          confidence: 'verified'
        },
        {
          title: 'Mount Holly First Baptist Church Clerk (1804–1828) & Town Clerk (1794–1796)',
          text: 'Dr. John Crowley’s Mount Holly history in Hemenway’s Vermont Historical Gazetteer Vol. 3 (Claremont, NH, 1877 imprint superseding IA 1867 metadata; pp. 845–849, 851) names Bro. Simeon Dickerman first clerk of the Mount Holly Baptist Church upon its Sept. 6, 1804 organization (with Edmund Bryant moderator, ~30 members incl. 12 males), officiating until 1828 (succeeded by Daniel Packer), and records him as Mount Holly town clerk for 1794–96 (between Stephen Clark and David Bent). Only the quoted 1804–12 corporate minutes (pp. 847–848 — incl. two distinct printed Nov. 12, 1805 "2d" votes needing comparison against the original minute book) are primary in transmission; neither autograph nor proof that Simeon wrote every entry follows. Keep later clerk Merritt H. Dickerman, deacon/rep. Isaac Dickerman, adviser Lyman Dickerman, and town clerk Hiram Dickerman separate.',
          confidence: 'verified'
        },
        {
          title: 'Secondary 1792 Town-Office Lead (Lyon) & Unresolved 1791 Wallingford "Simeon Dickerson" Candidate',
          text: 'Clarke Seth Lyon’s secondary town history (The Building of a Vermont Town, VHS Parts 1–3, pp. 9–10, 37–38, 89, 91) names Simeon treasurer and lister at Mount Holly’s first town meeting (Nov. 19, 1792; Stephen Clark clerk), gives a conflicting church founding date of Dec. 6, 1804 (23 members), cites the Gazetteer on p. 89 (so agreement is not independent confirmation), and notes town meeting vols. 1–3 in the town clerk’s office (Union Church subscription text names no signers). Separately, the 1791 Wallingford, VT first federal census return (NARA M637 roll 12 p. 260 PDF 188 & 1907 printed p. 45, counted once as one enumeration) lists "Simeon Dickerson" (2 free white males 16+, dash, 2 free white females, between Dunmore and Douglass); retain as an unresolved surname candidate pending pre-1792 Wallingford lists.',
          confidence: 'lead'
        }
      ],
      documents: [
        {
          file: 'sources/dickerman-1766-new-haven-births.pdf',
          title: 'New Haven Vital Records — Simeon, Son of Isaac Dickerman (July 20, 1766) & Siblings',
          year: 1766,
          type: 'vital',
          citation: 'Vital Records of New Haven, 1649–1850, Part I (CT Historical Society, 1917), pp. 377, 390, 433 (Internet Archive)',
          notes: 'Records Simeon born July 20, 1766 as son of Isaac Dickerman (mother omitted in this entry; pp. 390 & 433 name Isaac & Sibel on later children and a distinct Isaac & Hannah).'
        },
        {
          file: 'sources/simeon-dickerman-1804-mount-holly-baptist-clerk.jpg',
          thumb: 'sources/thumbs/simeon-dickerman-1804-mount-holly-baptist-clerk.jpg',
          title: 'Mount Holly Baptist Church Organization & First Clerk Simeon Dickerman (Sept. 6, 1804) — Hemenway Gazetteer Vol. 3 (p. 847)',
          year: 1804,
          type: 'vital',
          citation: 'Abby Maria Hemenway, ed., The Vermont Historical Gazetteer, Vol. III (Claremont, NH, 1877 imprint; IA metadata 1867), Dr. John Crowley, "Mt. Holly," p. 847 (with pp. 845–849, 851; Internet Archive)',
          notes: 'Records Sept. 6, 1804 dismissal from Wallingford and organization of the Mount Holly Baptist Church choosing Bro. Edmund Bryant moderator and Bro. Simeon Dickerman church clerk, opening quoted 1804–12 minutes (p. 849 reports clerkship to 1828; p. 851 reports town clerk 1794–96). Only quoted minutes are primary in transmission; no autograph.'
        },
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
        { label: 'Vital Records of New Haven Part I — Dickerman Births (pp. 377, 390, 433, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofne01orde/vitalrecordsofne01orde.pdf#page=395' },
        { label: 'Hemenway, Vermont Historical Gazetteer Vol. III (1877 imprint, Dr. John Crowley, Mt. Holly pp. 845–849, 851 — Baptist Clerk & Town Clerk, Internet Archive)', url: 'https://archive.org/download/vermonthistorica03heme/vermonthistorica03heme.pdf#page=863' },
        { label: 'Clarke Seth Lyon, The Building of a Vermont Town — Part 1 pp. 9–10 (1792 Town Meeting Lead, Vermont Historical Society)', url: 'https://vermonthistory.org/documents/digital/MountHolly1.pdf#page=16' },
        { label: 'Clarke Seth Lyon, The Building of a Vermont Town — Part 2 pp. 37–38 (Dec. 6, 1804 Church Date Lead, VHS)', url: 'https://vermonthistory.org/documents/digital/MountHolly2.pdf#page=12' },
        { label: 'Clarke Seth Lyon, The Building of a Vermont Town — Part 3 pp. 89–91 (Town Meeting Vols. 1–3 & Gazetteer Citation, VHS)', url: 'https://vermonthistory.org/documents/digital/MountHolly3.pdf#page=29' },
        { label: '1791 U.S. Census Manuscript (NARA M637 roll 12, Wallingford VT p. 260 — Unresolved Candidate "Simeon Dickerson", Internet Archive)', url: 'https://archive.org/download/populationsc17900012unit/populationsc17900012unit.pdf#page=188' },
        { label: 'Heads of Families 1790 Vermont (1907 Census Bureau Print p. 45 — Same Wallingford "Simeon Dickerson" Candidate, Internet Archive)', url: 'https://archive.org/download/headsoffamiliesavt00unit/headsoffamiliesavt00unit.pdf#page=97' },
        { label: '1810–1840 U.S. Federal Censuses — Mount Holly, Rutland Co., VT (Simeon Dickerman, Internet Archive)', url: 'https://archive.org/download/populationsch1840545unit/populationsch1840545unit.pdf#page=201' },
        { label: 'The Summit County Beacon — Simeon Dickerman Death Notice (Sept. 29, 1841, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/228843403/' },
        { label: 'Rutland Weekly Herald — Mrs. Lydia Dickerman Notice (Nov. 2, 1841, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/534063917/' }
      ],
      chartNotes: 'New Haven VRs p. 377 lock Simeon b. July 20, 1766 to Isaac Dickerman (without naming mother Sybil; distinct Isaac & Hannah also appear on p. 433); Hemenway Vol. 3 (1877 imprint, pp. 847–849, 851), 1810–40 Mt. Holly censuses, and 1841 notices lock his VT–OH career. Next lookups: (1) original Mount Holly Baptist Church minute book (1804–28) & Wallingford church dismissal records (resolve Sept. 6 vs. Dec. 6, 1804 & two Nov. 12, 1805 "2d" votes); (2) Mount Holly town meeting vols. 1–3 in town clerk’s office (test Lyon’s 1792 offices & signed 1794–96 clerk entries); (3) test variants Dickerson/Dickenson alongside Dickerman in pre-1792 Wallingford lists before merging the 1791 "Simeon Dickerson" (2-0-2) line; (4) probate distribution linking New Haven Simeon -> Mt. Holly Simeon -> Sarah Louise (Dickerman) Rustin (keep parent/child links candidate-parent).',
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
      tagline: 'CT militia Major (1811–18), builder of 1815 Farmington Cowles House, Amistad host & proved father of Catharine L. Seeley',
      summary:
        'Born April 24, 1784 in Farmington, Connecticut (proposed son of Lt. Col. Isaac Cowles and Lucina Hooker); died April 26, 1858 in Farmington at age 74 (Hartford Courant, Apr. 29, 1858). Connecticut Registers (1811–18) trace his militia rise from Lieutenant and Captain of the Grenadier Company (15th Regt.) to Major of the 15th/14th Regiment, and clockmaker Chauncey Jerome’s 1860 autobiography (p. 29) explicitly recalls helping build Major Timothy Cowles’s Farmington house c. 1815. Enumerated in Farmington from 1810 through 1850 (dwelling 380: Timothy 66, Farmer $35,000, Catharine 63, Cynthia Goodyear 36); directly proved as father of Catharine L. (Cowles) Seeley on her May 19, 1854 Springfield death register (#40).',
      tidbits: [
        {
          title: 'Proved Father of Catharine L. Seeley (1854 Death Register) & 1810–50 Farmington Censuses',
          text: 'Daughter Catharine L. Seeley’s May 19, 1854 Springfield death register (#40) explicitly names parent "Timothy Cowles" (upgrading timothy-cowles -> catharine-lucina-cowles to verified parent). Five federal schedules (1810–50, including 1830 p. 299 with 7 persons and Aug. 20, 1850 dwelling 380: Timothy 66, $35,000 farm, Catharine 63) place him continuously in Farmington.',
          confidence: 'verified'
        },
        {
          title: 'Connecticut Militia Major (May 1815 Assembly Appt.), 1815 Cowles House & 1841 Amistad Refuge',
          text: 'The Public Records of the State of Connecticut XVII (pp. 308–309) record the May 1815 General Assembly appointment of "Timothy Cowles Esquire Major of the 15th Regiment of Militia in this State" — bridging his Captain (1813–15) and Major (1816–18) Connecticut Register listings (note May 15 Foot Guards dates below do not date this appointment; no signed commission, exact day, or field service claim; keep George Cowles, Lt. Col. 17th Regt. p. 308 distinct). Chauncey Jerome (1860, p. 29) recounts working for Capt. Selah Porter building Major Timothy Cowles’s house at the close of the War of 1812 (87 Main St., today part of Miss Porter’s School, celebrated on the Connecticut Freedom Trail for sheltering freed Amistad child Kagne in 1841).',
          confidence: 'verified'
        },
        {
          title: 'CT Legislature (1834–44), 3rd District Senator & Yale Corporation (1836) and Savings Bank President (1851–53)',
          text: 'Connecticut Registers list Timothy Cowles as Farmington House representative in 1834 (with Sidney Wadsworth), 1839 (with Edward Hooker), 1843 (with Simeon Hart), and 1844 (with Harmanus M. Welch; assistant clerk Thomas Cowles is distinct — publication years may lag election years). Elected 3rd District State Senator in 1835 (1850 Register p. 22 selective vote table: Cowles of Farmington 1,331 vs. Mitchell 1,310, margin 21; CT Elections Database contest 26164 / doc 455 p. 196), he appears in the 1836 Register both on the Senate roll (scan n26) and ex officio as "Hon. Timothy Cowles" on the Yale College Corporation roster (pp. 91–92, scans n94–95; printed lists do not prove attendance or authorship). The 1852 (p. 175: inc. 1851, 63 depositors, $1,698 deposits) and 1853 (pp. 170–171: 194 depositors, $10,422 deposits) Registers list Timothy Cowles as president and Simeon Hart as treasurer of the Farmington Savings Bank (printed institutional returns, no signature).',
          confidence: 'verified'
        },
        {
          title: 'Town Committee, Bank Directorship & 1881 Yale Obituary Leads (Caveated)',
          text: 'Keep 1834 (p. 75) and 1840 (scan n832) Hartford Bank director listings without residence strictly as leads given a separate Middletown Timothy Cowles. Mabel S. Hurlburt (Farmington Town Clerks and Their Times, 1943) places Timothy last of nine members on the Nov. 18 & 29, 1833 town committee setting conditions (75×50 ft cap, occupancy limit) for a proposed Methodist meetinghouse on the public green (pp. 161–162 — later quotation/paraphrase without drafter, vote, or signature; seek original town minutes), dates the Cowles–Hart House choice relative to 1841 (p. 175), and retrospectively dates his savings bank presidency 1851–53 with John Treadwell Norton succeeding (p. 210). The June 28, 1881 Yale Obituary Record (no. 40, Class of 1834, p. 23) names "Timothy and Catharine (Deming) Cowles" as parents of son Chauncey Deming Cowles (b. June 27, 1812 Farmington, d. Jan. 12, 1881 Farmington; retrospective, proving neither Catharine’s ancestry nor wedding date).',
          confidence: 'lead'
        },
        {
          title: 'Father Isaac Cowles’s 1832 Will & Sons’ Signed Apr. 9, 1838 Declination (Farmington Probate File 727)',
          text: 'Farmington Probate District File 727 (film 007628044, fr. 244–248) preserves two complementary primary texts linking Timothy to Isaac Cowles: Isaac’s signed Jan. 3, 1832 will (read fr. 246 before 245; Apr. 1838 endorsement fr. 247) twice calls Timothy his son ("To my Sons Horace and Timothy and my Daughter Lucy Andrews what I have heretofore given them and no more," and directing "my said four Sons Horace Timothy Richard & Solomon" to share support equally if needed and serve as executors), and on Apr. 9, 1838 (fr. 248) Horace Cowles, Timothy Cowles, and Richard Cowles jointly signed a declination as "sons of Isaac Cowles, late of Farmington deceased" stepping aside as executors in favor of Solomon Cowles [2d?]. This declination concerns the office of executor only (no release of inheritance); neither document identifies the children’s mother (Lucina) or body-text scribe.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/timothy-cowles-1815-major-15th-regt.jpg',
          thumb: 'sources/thumbs/timothy-cowles-1815-major-15th-regt.jpg',
          title: 'May 1815 Appointment as Major, 15th Regiment of Militia — CT Public Records XVII (p. 309)',
          year: 1815,
          type: 'military',
          citation: 'The Public Records of the State of Connecticut, Vol. XVII (Douglas M. Arnold, ed., 2000), May 1815 session, pp. 308–309 (Internet Archive)',
          notes: 'Appointing formula begins on p. 308; line 6 of p. 309 appoints "Timothy Cowles Esquire Major of the 15th Regiment of Militia in this State." Bridges 1811–15 Captain and 1816–19 Major directories; Foot Guards dates below (May 15, 1815) do not date this entry, and no signed commission, exact day, or field service is shown.'
        },
        {
          file: 'sources/timothy-cowles-1830-farmington-census.jpg',
          thumb: 'sources/thumbs/timothy-cowles-1830-farmington-census.jpg',
          title: 'Timothy Cowles Household (7 Persons) — 1830 U.S. Census (Farmington, CT)',
          year: 1830,
          type: 'census',
          citation: '1830 U.S. Federal Census, Farmington, Hartford County, CT, M19 roll 7, sheet 299, household 17 (Internet Archive)',
          notes: 'Lists Timothy Cowles below Gad Cowles and above Selah Porter with 7 household members (incl. male 40–49 and female 40–49).'
        },
        {
          file: 'sources/timothy-cowles-1836-yale-corporation-register.jpg',
          thumb: 'sources/thumbs/timothy-cowles-1836-yale-corporation-register.jpg',
          title: 'Hon. Timothy Cowles, Yale College Corporation Roster (3rd Dist. Senator) — 1836 CT Register (p. 92)',
          year: 1836,
          type: 'vital',
          citation: 'Green’s Connecticut Annual Register for 1836, Yale College Corporation pp. 91–92 (scan n95; with 3rd Dist. Senate roll scan n26; Internet Archive)',
          notes: 'Lists "Hon. Timothy Cowles." between Hon. Theron Rockwell and Hon. Joel Hinman on the continuing Yale Corporation roster (ex officio as 3rd District State Senator, linked to Farmington by the 1835 vote table in the 1850 Register p. 22). Does not establish attendance or authorship; check Yale RU 307 minutes.'
        },
        {
          file: 'sources/cowles-family-1836-farmington-ats.pdf',
          title: 'Farmington Life Members (Timothy Cowles, Esq., Mrs. Catharine & Catharine L. Cowles) — 1836 ATS 11th Report (p. 142)',
          year: 1836,
          type: 'vital',
          citation: 'Eleventh Annual Report of the American Tract Society (New York, May 1836), title & p. 142 (Google Books)',
          notes: 'Lists Timothy Cowles, Esq., Mrs. Catharine Cowles, Catharine L. Cowles, and Chauncey D. Cowles under Farmington life members (separately from Mrs. Rachel Cowles; repeated in 1838 p. 183); does not prove parentage or date of admission.'
        },
        {
          file: 'sources/timothy-cowles-1850-farmington-census.pdf',
          title: 'Timothy (66, $35,000) & Catharine (63) Cowles — Aug. 20, 1850 Census (Farmington, CT)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Farmington, Hartford County, CT, M432 roll 34, dwelling 380, family 415, lines 35–37 (Internet Archive)',
          notes: 'Enumerates Timothy Cowles (66, Farmer, $35,000 real estate, CT), Catharine (63, CT), and Cynthia Goodyear (36, CT).'
        },
        {
          file: 'sources/timothy-cowles-1852-farmington-savings-bank.jpg',
          thumb: 'sources/thumbs/timothy-cowles-1852-farmington-savings-bank.jpg',
          title: 'Farmington Savings Bank — President Timothy Cowles & Treasurer Simeon Hart (1852 CT Register, p. 175)',
          year: 1852,
          type: 'vital',
          citation: 'The Connecticut Register for 1852 (Hartford: Brown & Parsons, 1852), "Savings Banks and Societies," p. 175, row 6 (Internet Archive)',
          notes: 'Lists Farmington Savings Bank (inc. 1851) with President Timothy Cowles and Treasurer Simeon Hart, 63 depositors, and $1,698 in deposits (repeated in 1853 Register pp. 170–171 with 194 depositors and $10,422). Printed institutional return without signature.'
        },
        {
          file: 'sources/catharine-lucina-cowles-1854-ma-death-cert.jpg',
          thumb: 'sources/thumbs/catharine-lucina-cowles-1854-ma-death-cert.jpg',
          title: 'Catharine L. Seeley (Childbirth, Father Timothy Cowles) — May 19, 1854 Springfield Death Register (#40)',
          year: 1854,
          type: 'death',
          citation: 'Massachusetts Vital Records, Springfield Deaths 1854, p. 237, #40 (May 19, 1854; Ancestry)',
          notes: 'Names Timothy Cowles as father of Farmington-born Catharine L. Seeley (age 37, d. Springfield May 19, 1854 in childbirth).'
        },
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
        { label: 'Public Records of the State of Connecticut Vol. XVII (May 1815, pp. 308–309 — Appointed Major, 15th Regt., Internet Archive)', url: 'https://archive.org/details/publicre1817unse/page/n352/mode/1up' },
        { label: '1830 U.S. Federal Census — Farmington, CT Sheet 299 (Timothy Cowles, Internet Archive)', url: 'https://archive.org/download/populationsc18300007unit/page/n563.jpg' },
        { label: 'Green’s Connecticut Annual Register (1834, pp. 26, 75 — Farmington House Roll & Unresolved Hartford Bank Lead, Internet Archive)', url: 'https://archive.org/details/greensconnectic183135gree/page/n527/mode/1up' },
        { label: 'Green’s Connecticut Annual Register (1836, scan n26 — 3rd District State Senator Roll, Internet Archive)', url: 'https://archive.org/details/greensconnectic183640gree/page/n26/mode/1up' },
        { label: 'Green’s Connecticut Annual Register (1836, pp. 91–92 / scan n95 — Yale College Corporation Roster, Hon. Timothy Cowles, Internet Archive)', url: 'https://archive.org/details/greensconnectic183640gree/page/n95/mode/1up' },
        { label: 'American Tract Society 11th Annual Report (May 1836, p. 142 — Farmington Cowles Life Members, Google Books)', url: 'https://books.google.com/books?id=TZdVAAAAYAAJ&pg=RA10-PA142' },
        { label: 'American Tract Society 13th Annual Report (May 1838, p. 183 — Continuing Farmington Roll, Google Books)', url: 'https://books.google.com/books?id=gm0yAAAAYAAJ&pg=RA1-PA183' },
        { label: 'Green’s Connecticut Annual Register (1839 p. 24 & 1840 scan n832 — Farmington House Roll & Unresolved Hartford Bank Lead, Internet Archive)', url: 'https://archive.org/details/greensconnectic183640gree/page/n555/mode/1up' },
        { label: 'Green’s Connecticut Annual Register (1843 p. 24 & 1844 p. 18 — Farmington House Rolls w/ Hart & Welch, Internet Archive)', url: 'https://archive.org/details/greensconnectic184144gree/page/n403/mode/1up' },
        { label: 'The Connecticut Register for 1850 (p. 22 — 1835 3rd District Vote Table, Cowles of Farmington 1,331 vs. Mitchell 1,310, Internet Archive)', url: 'https://archive.org/details/connecticutregis00unse/page/n25/mode/1up' },
        { label: '1850 U.S. Federal Census — Farmington, CT Dwelling 380 (Timothy & Catharine Cowles, Internet Archive)', url: 'https://archive.org/download/7thcensus0034unit/7thcensus0034unit.pdf#page=240' },
        { label: 'The Connecticut Register for 1852 (p. 175 — Farmington Savings Bank President Timothy Cowles & Treasurer Simeon Hart, Internet Archive)', url: 'https://archive.org/details/connecticutregis00unse/page/n792/mode/1up' },
        { label: 'The Connecticut Register for 1853 (pp. 170–171 — Farmington Savings Bank Officers & 194 Depositors / $10,422, Internet Archive)', url: 'https://archive.org/details/connecticutregis00unse_0/page/n374/mode/1up' },
        { label: 'Mabel S. Hurlburt, Farmington Town Clerks and Their Times (1943, pp. 161–162 — Nov. 1833 Methodist Green Committee Lead, Internet Archive)', url: 'https://archive.org/details/farmingtontowncl00hulb/page/n208/mode/1up' },
        { label: 'Mabel S. Hurlburt, Farmington Town Clerks and Their Times (1943, pp. 175, 210 — House & 1851–53 Bank Presidency Lead, Internet Archive)', url: 'https://archive.org/details/farmingtontowncl00hulb/page/n265/mode/1up' },
        { label: 'Massachusetts Vital Records — Springfield Death Register #40 (Catharine L. Seeley, May 19, 1854 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_B139047-00237' },
        { label: 'Connecticut Registers (1811–1819 — Lt., Capt. & Maj. Timothy Cowles, Internet Archive)', url: 'https://archive.org/download/greensconnectic181620gree/greensconnectic181620gree.pdf#page=5' },
        { label: 'Chauncey Jerome, History of the American Clock Business (1860, p. 29 — Building Maj. Timothy Cowles’s House)', url: 'https://archive.org/download/historyofamerica00jero/historyofamerica00jero.pdf#page=33' },
        { label: 'Hartford Courant — Timothy Cowles Death Notice (Apr. 29, 1858, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/369034190/' },
        { label: 'Farmington Probate File 727 — Signed Will of Isaac Cowles Naming Son Timothy Twice (Jan. 3, 1832 / Apr. 1838, fr. 244–247 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007628044_00245' },
        { label: 'Farmington Probate File 727 — Sons’ Signed Executor Declination (Horace, Timothy & Richard Cowles, Apr. 9, 1838, fr. 248 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007628044_00248' },
        { label: 'Yale College Obituary Record No. 40 (June 28, 1881, p. 23 — Son Chauncey Deming Cowles Naming Timothy & Catharine Deming Cowles)', url: 'https://www.mindmapchannel.com/Obit/Yale%20Obit%201880-81.pdf#page=23' }
      ],
      chartNotes: '1854 Springfield death register proves timothy-cowles -> catharine-lucina-cowles (verified parent); Farmington Probate File 727 (Jan. 3, 1832 signed will naming son Timothy twice + Apr. 9, 1838 joint declination signed by Horace, Timothy & Richard as sons of Isaac Cowles, late of Farmington) establishes the father–son tie in primary text (archive/visually audit fr. 245–248 & compare Timothy’s signature to a bank/land record before flipping isaac-cowles -> timothy-cowles from candidate-parent; keep lucina-hooker -> timothy-cowles candidate-parent since neither paper names the mother). Next lookups: Yale RU 307 (box 7 reel 5); Farmington town minutes Nov. 18 & 29, 1833; Savings Bank 1851–53 minutes; Farmington films 1315116 & 4241–4242 & lifetime transfers from Isaac; keep Middletown Timothy Cowles & Hartford Bank director entries separate.',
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
      tagline: 'Widow of Timothy Cowles, Esq. (1850 Farmington census; d. Oct. 30, 1859, age 73) & 1841 Amistad refuge hostess',
      summary:
        'Born February 5, 1787 in Connecticut (named Catharine Deming in son-in-law Rev. Raymond H. Seeley’s 1865 Essex North sketch and the 1886 Congregational Year-Book). Enumerated at age 63 with Timothy Cowles (66) in Farmington, CT on August 20, 1850 (dwelling 380, family 415; earlier 1810/1820 schedules place Timothy right beside Chauncey Deming). Her November 1, 1859 Hartford Courant death notice confirms her exact death date as October 30, 1859 in Farmington at age 73 ("Catharine, widow of the late Timothy Cowles, Esq.").',
      tidbits: [
        {
          title: '1850 Farmington Census & Nov. 1, 1859 Hartford Courant Death Notice (Oct. 30, 1859, Æ 73)',
          text: 'The Aug. 20, 1850 Farmington census lists Catharine (63, CT) in Timothy Cowles’s household (dwelling 380), and the Nov. 1, 1859 Hartford Courant locks her Oct. 30, 1859 death in Farmington at age 73 as widow of Timothy Cowles, Esq. (funeral Nov. 2 at 1 p.m.).',
          confidence: 'verified'
        },
        {
          title: 'Maiden Surname Deming in 1865 Essex North Sketch & 1881 Yale Obituary of Son Chauncey',
          text: 'Rev. Raymond Hoyt Seeley’s 1865 Essex North Association sketch (pp. 215–216) and the 1886 Congregational Year-Book identify his first wife Catharine L. as daughter of Timothy and Catharine (Deming) Cowles; independently, the June 28, 1881 Yale Obituary Record (no. 40, Class of 1834, p. 23) names "Timothy and Catharine (Deming) Cowles" as parents of son Chauncey Deming Cowles (b. June 27, 1812 Farmington, d. Jan. 12, 1881 Farmington; Plainville pastorate, Buffalo manufacturing, return 1853). Both are retrospective notices and establish neither Catherine’s Deming ancestry nor her marriage date; check Farmington town film 1315116 and First Congregational films 4241–4242.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/cowles-family-1836-farmington-ats.pdf',
          title: 'Farmington Life Members (Mrs. Catharine, Catharine L. & Timothy Cowles, Esq.) — 1836 ATS 11th Report (p. 142)',
          year: 1836,
          type: 'vital',
          citation: 'Eleventh Annual Report of the American Tract Society (New York, May 1836), title & p. 142 (Google Books)',
          notes: 'Lists Mrs. Catharine Cowles, Catharine L. Cowles, Chauncey D. Cowles, and Timothy Cowles, Esq. (plus sponsor line "by Mrs. Timothy Cowles and daughters") under Farmington life members, separating Mrs. Rachel Cowles; repeated in 1838 p. 183 (lists alone do not prove parentage).'
        },
        {
          file: 'sources/timothy-cowles-1850-farmington-census.pdf',
          title: 'Timothy (66, $35,000) & Catharine (63) Cowles — Aug. 20, 1850 Census (Farmington, CT)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Farmington, Hartford County, CT, M432 roll 34, dwelling 380, family 415, lines 35–37 (Internet Archive)',
          notes: 'Enumerates Catharine Cowles (63, CT) alongside Timothy Cowles (66, Farmer) and Cynthia Goodyear (36) in Farmington.'
        },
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
        { label: 'American Tract Society 11th Annual Report (May 1836, p. 142 — Farmington Cowles Life Members, Google Books)', url: 'https://books.google.com/books?id=TZdVAAAAYAAJ&pg=RA10-PA142' },
        { label: 'American Tract Society 13th Annual Report (May 1838, p. 183 — Continuing Farmington Roll, Google Books)', url: 'https://books.google.com/books?id=gm0yAAAAYAAJ&pg=RA1-PA183' },
        { label: '1850 U.S. Federal Census — Farmington, CT Dwelling 380 (Timothy & Catharine Cowles, Internet Archive)', url: 'https://archive.org/download/7thcensus0034unit/7thcensus0034unit.pdf#page=240' },
        { label: 'Essex North Association Sketch (1865, pp. 215–216 — Timothy & Catharine Deming Cowles, Internet Archive)', url: 'https://archive.org/download/contributionstoe00esse/contributionstoe00esse.pdf#page=231' },
        { label: 'Yale College Obituary Record No. 40 (June 28, 1881, p. 23 — Son Chauncey Deming Cowles Naming Timothy & Catharine Deming Cowles)', url: 'https://www.mindmapchannel.com/Obit/Yale%20Obit%201880-81.pdf#page=23' },
        { label: 'Hartford Courant — Catharine Cowles Death Notice (Nov. 1, 1859, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/367416329/' }
      ],
      chartNotes: '1850 Farmington census and Nov. 1, 1859 Hartford Courant confirm Catharine (b. c. 1787, d. Oct. 30, 1859 Æ 73) as wife/widow of Timothy Cowles; June 28, 1881 Yale Obituary Record (p. 23) adds a second retrospective notice naming "Timothy and Catharine (Deming) Cowles" for son Chauncey (b. June 27, 1812) without proving ancestry or wedding date. Keep catherine-deming -> catharine-lucina-cowles as candidate-parent; check Farmington town film 1315116 & First Congregational films 4241–4242 (test proposed Nov. 5, 1809 marriage & births, keeping Rachel, Charlotte, Catharine L., and Catharine Williams distinct).',
    },

    // -----------------------------------------------------------------------
    // GENERATION 8 — STOW DEACON, REV WAR LT. DICKERMAN & COWLES–HOOKER BRIDGE (6 people)
    // -----------------------------------------------------------------------
    {
      id: 'deacon-john-whitman-1688',
      name: 'Deacon John Whitman',
      dates: '1688 – Aug. 3, 1772',
      birthYear: 1688,
      deathYear: 1772,
      birthPlace: 'Hull, MA',
      deathPlace: 'Stow, MA',
      branch: 'powell',
      generation: 8,
      status: 'verified',
      tagline: 'Stow justice & deacon (1688 Hull – Aug. 3, 1772 Stow); 1767/72 will proves son Zechariah & orders servant Boston’s freedom',
      summary:
        'Born in Hull, Massachusetts in 1688 ("John Esq., —, 1688, in Hull. G.R.1." in Stow VRs p. 99; died Aug. 3, 1772 in Stow, p. 267; proposed son of Rev. Zachariah Whitman & Sarah Alcock). Married "Mrs. Margeret Damon, of Lex." in Lexington on March 5, 1718/19 (Town Book I p. 15; Stow G.R.1 names wife Margaret, daughter of Rev. Thomas Clark, d. Oct. 16, 1758). Served as Stow magistrate ("Justice Whitman" in Rev. Ebenezer Parkman’s July 19, 1749 diary). His Oct. 15, 1767 will (Middlesex Probate File 24574, proved Sept. 8, 1772; £400 bond by son/executor Dr. Charles Whitman) explicitly names "my Son Zechariah Whitman" — proving paternity — AND contains an interlined clause directing Charles to support "my Negro servant named Boston" in sickness and health and ordering Boston "to be free and at liberty after my Death" (noting separate proof is required to verify that freedom was carried out).',
      tidbits: [
        {
          title: 'Oct. 15, 1767 Will (Middlesex #24574): Proves Son Zechariah, Front-Room Goods & Emancipation Directive',
          text: 'Close reading of Middlesex File 24574 (film 007553818, frames 896–897; will Oct. 15, 1767, proved Sept. 8, 1772 before S. Danforth; witnessed by Henry Gardner, Silas Jewel[l?], and Benjamin Munroe [not yet proved the 1776 captain]) names ten children of deceased son John (including a separate Daniel, distinct from Zechariah’s 1765 son!), son Jacob, daughter Lucy Harris, "my Son Zechariah Whitman" (half pine land easterly of Boons Pond, bed & furniture in the westerly front room, looking glass, desk, large table in that room, [line-back?] cow, half sheep, and pair of two-year-old steers — upgrading deacon-john-whitman-1688 -> zachariah-whitman-ii to verified parent), and youngest son/executor Dr. Charles Whitman. An interlined clause orders Charles to support his enslaved servant Boston in sickness and health and directs Boston to be free after John’s death (execution of freedom requires separate archival proof).',
          confidence: 'verified'
        },
        {
          title: 'Lexington Marriage (Mar. 5, 1718/19), 1720 Guardianship Bond & 1767 Execution Readings',
          text: 'Lexington VRs (pp. 109, 159) record "Mr. John Whitman, of Stow" marrying "Mrs. Margeret Damon, of Lex." on Mar. 5, 1718/19; Stow VRs p. 100 list son Zacheriah born Nov. 18, 1722 to John & Margret; Stow G.R.1 (p. 267) records Margaret’s death Oct. 16, 1758 and John Esq.’s death Aug. 3, 1772; Rev. Ebenezer Parkman visited "Justice Whitman’s" on July 19, 1749. Close reading of Middlesex guardianship bond #24573 (Apr. 29, 1720; film 007553818 imgs 893–894) shows John Whitman of Stow taking guardianship of son John, a minor in his second year (matching the Sept. 21, 1718 Stow birth to [John] & Dorcas — giving no basis to make Margaret that boy’s mother), executed "Jnᵒ Whitman" beside Benj[amin] Green; the 1767 will (#24574 img 897) bears unabbreviated "John Whitman" beside a seal and compresses the instruction to son Charles for the support and post-mortem freedom of enslaved man Boston between the residuary gift and executorship. Neither a common signing hand across 1720/1767, legal-text authorship, nor actual delivery of support or freedom for Boston is proved.',
          confidence: 'verified'
        },
        {
          title: 'Massachusetts House Representative (1721–22), 1729 Stow Annexation & 1736/1774 Township No. 6 (Henniker)',
          text: 'Massachusetts House Journals Vol. III (pp. 3, 85–86, 169) return "Mr. John Whitman" for Stow in May and August 1721 and record the March 8, 1721/22 (Old Style) House vote directing Mr. Clark, Major Fullum, and Mr. Whitman to inquire whether John Penhallow and others testifying against Monsieur Casteen had been ordered to Boston (House instruction only; no oath signature or answer). On Dec. 12, 1729, John Whitman Esq. and Ebenezer Graves petitioned as Stow’s committee to annex Stephen Day’s 1647 farm against Marlborough’s competing claim (House Journals IX pp. 165–166 / Resolves 1729–30 p. 455 Ch. 124–125, Council XIV 342 — referral only, no award or signature). Under Resolves Ch. 104 (Dec. 17, 1736, pp. 306–307, Council XVI 393), the General Court empowered "John Whitman of Stow" to convene proprietors of Township No. 6 (Henniker, NH); keep the earlier Jan. 15, 1735/36 Ch. 230 entry ("John Whitcomb" / fn. 2 "Whitman" in State Library Council XVI 276) unmerged, and note convening authority proves no meeting, military service, or settlement. A posthumous Feb. 24, 1774 replacement resolve (Resolves 1773–74 p. 770 Ch. 121; Mass. Archives CXVIII 757–758 & Maps Misc. XV 6) recalls "John Whitman Esq." as earlier grantee (no claim heirs qualified or received land).',
          confidence: 'verified'
        },
        {
          title: 'Caveated Secondary & Surname-Conflict Leads (Contoocook 1732, Henniker 1880 & Waterford 1879)',
          text: 'Do NOT merge Dec. 22, 1732 Contoocook House Journals XI pp. 153–154 (naming "John Whitney" renewing a May 1730 petition) into Whitman without the original. Cogswell’s History of Henniker (1880, pp. 21–22) traces a 1732–37 petition trail (Dec. 2, 1732; Dec. 13, 1735; Dec. 4, 1736; Sept. 1737 Concord meeting) but erroneously claims Whitman died shortly after the grant (refuted by 1772 probate). History of Waterford, ME (1879, pp. 13–16) prints a May 1774 survey naming Whitman and a Gardner/Maynard/Rice petition dated Feb. 26 after the Feb. 24 resolve (sequence conflict; no signature, inheritance, or 1690 military service for a man born 1688). Wyman (Charlestown I pp. 273–274) and Hudson (Lexington II p. 161) connect joiner John Damon’s widow to John Whitman while leaving her maiden surname blank.',
          confidence: 'lead'
        }
      ],
      documents: [
        {
          file: 'sources/whitman-damon-1719-lexington-marriage.pdf',
          title: 'Lexington Vital Records — Mr. John Whitman of Stow & Mrs. Margeret Damon (Mar. 5, 1718/19)',
          year: 1719,
          type: 'marriage',
          citation: 'Lexington, Mass. Record of Births, Marriages, and Deaths to January 1, 1898 (1898), pp. 20, 109, 159 (Town Book I p. 15; Internet Archive)',
          notes: 'Records March 5, 1718/19 marriage of Mr. John Whitman of Stow and Mrs. Margeret Damon of Lexington (no maiden name Clark or marriage order stated).'
        },
        {
          file: 'sources/deacon-john-whitman-1722-mass-house-p169.jpg',
          thumb: 'sources/thumbs/deacon-john-whitman-1722-mass-house-p169.jpg',
          title: 'Massachusetts House Vote Assigning Mr. Whitman to Casteen Inquiry (Mar. 8, 1721/22 O.S.) — House Journals III (p. 169)',
          year: 1722,
          type: 'vital',
          citation: 'Journals of the House of Representatives of Massachusetts, Vol. III (MHS, 1922), p. 169 (with May 31 & Aug. 23, 1721 Stow returns pp. 3, 85–86; Internet Archive)',
          notes: 'Directs Mr. Clark, Major Fullum, and Mr. Whitman to ask the Governor and Council whether John Penhallow & others testifying against Monsieur Casteen were ordered to Boston; House instruction only, no oath signature or answer.'
        },
        {
          file: 'sources/deacon-john-whitman-1736-township-no6-resolve.jpg',
          thumb: 'sources/thumbs/deacon-john-whitman-1736-township-no6-resolve.jpg',
          title: 'Province Laws Resolve Empowering John Whitman of Stow to Convene Township No. 6 (Dec. 17, 1736) — Ch. 104 (p. 306)',
          year: 1736,
          type: 'vital',
          citation: 'Acts and Resolves of the Province of the Massachusetts Bay, Resolves 1736, Ch. 104, pp. 306–307 (Council XVI, 393; Internet Archive)',
          notes: 'Empowers "John Whitman of Stow" to convene proprietors of Township No. 6 (Henniker, NH); keep Jan. 15, 1735/36 Ch. 230 ("John Whitcomb" / fn. 2 "Whitman") separate; authority does not prove meeting, military service, or settlement.'
        },
        {
          file: 'sources/stow-whitman-1765-births.pdf',
          title: 'Stow Vital Records — Daniel (Mar. 7, 1765), Zacheriah (1722) & Zechariah (1747) Whitman Births',
          year: 1765,
          type: 'vital',
          citation: 'Vital Records of Stow, Massachusetts, to the Year 1850 (NEHGS, 1911), pp. 98–100 (Internet Archive)',
          notes: 'Records "John Esq., —, 1688, in Hull. G.R.1." (p. 99) and "Zacheriah, s. John and Margret, Nov. 18, 1722" (p. 100).'
        },
        {
          file: 'sources/whitman-clark-1758-stow-cemetery.pdf',
          title: 'Stow Old Cemetery (G.R.1) — John Whitman Esq. (Aug. 3, 1772) & Wife Margaret (Oct. 16, 1758)',
          year: 1758,
          type: 'vital',
          citation: 'Vital Records of Stow, Massachusetts, to the Year 1850 (NEHGS, 1911), p. 267 (G.R.1 Old Cemetery; Internet Archive)',
          notes: 'Records Margaret (wife of John Esq., d. Rev. Thomas Clark, Oct. 16, 1758, in 66th y.) and nearby John Esq. (Aug. 3, 1772).'
        },
        {
          file: 'sources/deacon-john-whitman-1772-will.jpg',
          thumb: 'sources/thumbs/deacon-john-whitman-1772-will.jpg',
          title: 'Will of Deacon John Whitman of Stow (Names Son Zechariah & Orders Boston’s Freedom) — 1767/1772',
          year: 1772,
          type: 'probate',
          citation: 'Middlesex County, MA Probate File 24574, image 000896 / p. 3 (will dated Oct. 15, 1767; proved Sept. 8, 1772; Ancestry)',
          notes: 'Proves son Zechariah Whitman and orders executor Dr. Charles Whitman to support and free enslaved man Boston after John’s death (caveat: order alone does not verify execution of freedom, signing hand vs. 1720 bond, or legal-text authorship).'
        }
      ],
      sources: [
        { label: 'Middlesex County Probate File 24574 — Will of John Whitman of Stow (1767/1772, Frames 896–897 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9069/images/007553818_00895' },
        { label: 'Middlesex County Probate File 24573 — Apr. 29, 1720 Guardianship Bond for Minor Son John (Frames 893–894 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9069/images/007553818_00894' },
        { label: 'Middlesex County Probate File 24574 — Oct. 15, 1767 Will Execution & Boston Directive (Frame 897 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9069/images/007553818_00897' },
        { label: 'Lexington, MA Vital Records — Whitman–Damon Marriage (Mar. 5, 1718/19, pp. 109, 159, Internet Archive)', url: 'https://archive.org/download/recordofbirthsma01lexi/recordofbirthsma01lexi.pdf#page=173' },
        { label: 'Massachusetts House Journals Vol. III (1721–22, pp. 3, 85–86, 169 — Stow Returns & Casteen Inquiry, Internet Archive)', url: 'https://archive.org/download/journalsofhouseo03massuoft/journalsofhouseo03massuoft.pdf#page=21' },
        { label: 'Massachusetts House Journals Vol. IX (Dec. 12, 1729, pp. 165–166 — Stow Petition w/ Ebenezer Graves, Internet Archive)', url: 'https://archive.org/download/journalsofhouseo09massuoft/journalsofhouseo09massuoft.pdf#page=186' },
        { label: 'Massachusetts Province Laws, Resolves 1729–30 (p. 455, Ch. 124–125 — Stow Annexation Referral, Internet Archive)', url: 'https://archive.org/download/actsresolvespass2633mass/actsresolvespass2633mass.pdf#page=461' },
        { label: 'Massachusetts Province Laws, Resolves 1735–36 (pp. 225–227, 306–307, Ch. 230 & Ch. 104 — Township No. 6, Internet Archive)', url: 'https://archive.org/download/actsresolvespass3440mass/actsresolvespass3440mass.pdf#page=312' },
        { label: 'Massachusetts Province Laws, Resolves 1773–74 (p. 770, Ch. 121 — Feb. 24, 1774 Replacement Grant Recalling John Whitman Esq., Internet Archive)', url: 'https://archive.org/download/actsresolvespass6574mass/actsresolvespass6574mass.pdf#page=776' },
        { label: 'Lead — Massachusetts House Journals Vol. XI (Dec. 22, 1732, pp. 153–154 — Conflicting "John Whitney" Contoocook Entry, Internet Archive)', url: 'https://archive.org/download/journalsofhouseo11massuoft/journalsofhouseo11massuoft.pdf#page=176' },
        { label: 'Lead — Cogswell, History of Henniker (1880, pp. 21–22 — Petition Trail & Erroneous Early-Death Claim, Internet Archive)', url: 'https://archive.org/download/historyoftownofh00cogs/historyoftownofh00cogs.pdf#page=29' },
        { label: 'Lead — History of Waterford, ME (1879, pp. 13–16 — 1774 Replacement Petition & Map Inscription, Internet Archive)', url: 'https://archive.org/download/historyofwaterfo00wate/historyofwaterfo00wate.pdf#page=20' },
        { label: 'Vital Records of Stow, MA — Whitman Births (pp. 98–100, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=100' },
        { label: 'Vital Records of Stow, MA — Old Cemetery G.R.1 (p. 267, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=269' },
        { label: 'Ebenezer Parkman’s Diary (July 19, 1749 — Justice Whitman in Stow, AAS Proceedings p. 80)', url: 'https://www.americanantiquarian.org/proceedings/44517709.pdf#page=44' },
        { label: 'Lead — Ezekiel Whitman (1832, pp. 25, 35) & Farnam (1889, pp. 45–46 — Misdates 1767 Will to 1757, Internet Archive)', url: 'https://archive.org/download/historyofdescend01farn/historyofdescend01farn.pdf#page=113' }
      ],
      chartNotes: 'Middlesex file 24574 proves deacon-john-whitman-1688 -> zachariah-whitman-ii (verified parent; note Farnam p. 46 erroneously moves the Oct. 15, 1767 will back to 1757, Cogswell 1880 falsely claims he died shortly after the 1736 grant, and 1732 Contoocook House Journals XI pp. 153–154 names "John Whitney"). Next lookups: (1) signed 1729 Stow memorial (Council XIV 342 / House Journal 158) & 1721 legislative oath books to compare against 1720/1767 execution; (2) Mass. Archives CXV 711, Council XVI 276/393, CXVIII 757–758 & Maps Misc. XV 6 (search Whitman/Whitcomb/Whitney); (3) executor accounts & Stow poor-relief/settlement records to test whether Boston’s support/freedom was carried out; (4) Hull probate/will of Rev. Zachariah Whitman (1725) to test zachariah-whitman-1644/sarah-alcock -> deacon-john-whitman-1688 (keep candidate-parent).',
    },

    {
      id: 'margaret-clark',
      name: 'Margaret (Clark) Whitman',
      maidenName: 'Clark',
      dates: '1687/c. 1692 – Oct. 16, 1758',
      birthYear: 1687,
      deathYear: 1758,
      birthPlace: 'Chelmsford / Massachusetts',
      deathPlace: 'Stow, MA',
      branch: 'powell',
      generation: 8,
      status: 'conflict',
      tagline: 'Wife of John Whitman Esq. (d. Oct. 16, 1758, 66th yr — Stow G.R.1 names Rev. Thomas Clark); 1687 vs. 1692–93 age conflict & Damon marriage',
      summary:
        'Stow Old Cemetery (G.R.1, Stow VRs p. 267) identifies "Margaret, w. John Esq., d. Rev. Thomas Clark, Oct. 16, 1758, in 66th y." (implying birth c. 1692–93) — conflicting by ~5 years with Chelmsford VRs p. 46 ("Margaret, d. Thomas and Mary [Clarke], Oct. 28, 1687. CT. R.", which would make her 70 in Oct. 1758). Lexington VRs (pp. 109, 159) record "Mr. John Whitman, of Stow" marrying "Mrs. Margeret Damon, of Lex." on March 5, 1718/19 (no maiden name Clark stated), and Stow VRs p. 100 list Zacheriah, son of John & Margret, Nov. 18, 1722. Visually audited Middlesex estate file #4569 of Rev. Thomas Clark of Chelmsford (d. Dec. 7, 1704; inventory Dec. 10, 1704, sworn Mar. 31, 1705) proves his estate was INSOLVENT — payments went pro rata to creditors (so the payment to "Mr Samuel Clarke" proves a creditor, NOT kinship!) and Margaret is NOT named anywhere in the nine estate images.',
      tidbits: [
        {
          title: 'Stow Epitaph (Oct. 16, 1758, 66th Yr) vs. Chelmsford 1687 Birth & Lexington Damon Marriage',
          text: 'Stow G.R.1 (p. 267) explicitly calls Margaret "w. John Esq., d. Rev. Thomas Clark, Oct. 16, 1758, in 66th y." (~1692–93), at odds with the Oct. 28, 1687 Chelmsford birth of Margaret, daughter of Thomas & Mary Clarke (age 70 in 1758). Lexington’s Mar. 5, 1718/19 marriage names bride "Mrs. Margeret Damon" (compare Charlestown/Lexington 1714 birth of Margret to John & Margret Damon), without stating her maiden surname or previous marriage.',
          confidence: 'conflict'
        },
        {
          title: 'Audit Correction on Rev. Thomas Clark’s 1704–08 Chelmsford Estate (Middlesex File #4569)',
          text: 'High-resolution inspection of all nine pages of Middlesex #4569 (Dec. 10, 1704 inventory £218 10s + library £32 7s; sworn Mar. 31, 1705 by Edward Emerson) corrects prior misreadings: the estate was INSOLVENT (debts £255 0s 9d vs. £195 10s 0d available after unnamed widow’s £53 6s 8d thirds and lying-in expenses). Payment to "Mr Samuel Clarke" (£3 16s 7 4/5d on a £5 debt) proves a creditor, NOT a son/brother; Margaret is NEVER named in the packet; and Chelmsford VRs (pp. 378–379) show wife Mary died Dec. 2, 1700 (four years before Rev. Thomas died Dec. 7, 1704), so the unnamed 1706–08 widow was NOT Mary.',
          confidence: 'verified'
        },
        {
          title: 'Charlestown & Lexington Damon Leads (Wyman & Hudson — Blank Maiden Surname)',
          text: 'T. B. Wyman (Genealogies and Estates of Charlestown I pp. 273–274, Damon 2) links joiner John Damon’s widow (June 19, 1714 oral will / Aug. 26 admin. matching Middlesex #5796) to John Whitman, leaves her maiden surname blank, and reports a 1714 conveyance of 100 acres in Framingham to Edward & Mary Clapp (sold 1715 to E. Bromfield) — flag caution on a listed 1718 baptism after John Damon’s 1714 death and verify Elizabeth Hopkins’s reported 1739 legacy to the younger Margaret separately. Hudson (History of Lexington II p. 161) likewise links Margaret of Charlestown (daughter Margaret b. Nov. 17, 1714 at Lexington) to the Mar. 5, 1718/19 Whitman marriage while leaving her maiden name blank (no independent proof of Margaret Clark; note also John Whitman’s Apr. 29, 1720 guardianship bond #24573 for son John in his second year fits the Sept. 21, 1718 birth to [John] & Dorcas, giving no basis to make Margaret that boy’s mother).',
          confidence: 'lead'
        }
      ],
      documents: [
        {
          file: 'sources/whitman-damon-1719-lexington-marriage.pdf',
          title: 'Lexington Vital Records — Mr. John Whitman of Stow & Mrs. Margeret Damon (Mar. 5, 1718/19)',
          year: 1719,
          type: 'marriage',
          citation: 'Lexington, Mass. Record of Births, Marriages, and Deaths to January 1, 1898 (1898), pp. 20, 109, 159 (Town Book I p. 15; Internet Archive)',
          notes: 'Records March 5, 1718/19 marriage of Mr. John Whitman of Stow & Mrs. Margeret Damon of Lexington (no maiden surname Clark stated).'
        },
        {
          file: 'sources/stow-whitman-1765-births.pdf',
          title: 'Stow Vital Records — Daniel (Mar. 7, 1765), Zacheriah (1722) & Zechariah (1747) Whitman Births',
          year: 1765,
          type: 'vital',
          citation: 'Vital Records of Stow, Massachusetts, to the Year 1850 (NEHGS, 1911), pp. 98–100 (Internet Archive)',
          notes: 'Lists "Zacheriah, s. John and Margret, Nov. 18, 1722" (p. 100) without maternal maiden name.'
        },
        {
          file: 'sources/whitman-clark-1758-stow-cemetery.pdf',
          title: 'Stow Old Cemetery (G.R.1) — John Whitman Esq. (Aug. 3, 1772) & Wife Margaret (Oct. 16, 1758)',
          year: 1758,
          type: 'vital',
          citation: 'Vital Records of Stow, Massachusetts, to the Year 1850 (NEHGS, 1911), p. 267 (G.R.1 Old Cemetery; Internet Archive)',
          notes: 'Calls Margaret "w. John Esq., d. Rev. Thomas Clark, Oct. 16, 1758, in 66th y." — conflicting with Oct. 28, 1687 Chelmsford birth.'
        }
      ],
      sources: [
        { label: 'Lexington, MA Vital Records — Whitman–Damon Marriage (Mar. 5, 1718/19, pp. 20, 109, 159, Internet Archive)', url: 'https://archive.org/download/recordofbirthsma01lexi/recordofbirthsma01lexi.pdf#page=173' },
        { label: 'Vital Records of Stow, MA — Whitman Births (pp. 98–100, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=100' },
        { label: 'Vital Records of Stow, MA — Old Cemetery G.R.1 (p. 267, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=269' },
        { label: 'Middlesex Probate File 4569 — Rev. Thomas Clarke Insolvent Estate (1704–08, Ancestry — Margaret NOT named)', url: 'https://www.ancestry.com/imageviewer/collections/9069/images/007553415_00179' },
        { label: 'Vital Records of Chelmsford, MA — Birth of Margaret Clarke (Oct. 28, 1687, p. 46) & Deaths (1700/1704, pp. 378–379)', url: 'https://archive.org/download/vitalrecordsofch00chel/vitalrecordsofch00chel.pdf#page=54' },
        { label: 'Lead — Wyman, Genealogies and Estates of Charlestown I pp. 273–274 (1714 Framingham 100a Deed Lead, Blank Maiden Name, Internet Archive)', url: 'https://archive.org/download/genealogiesestat01wyma/genealogiesestat01wyma.pdf#page=297' },
        { label: 'Lead — Hudson, History of Lexington II p. 161 (Damon–Whitman Synthesis, Blank Maiden Name, Internet Archive)', url: 'https://archive.org/download/historyoftownofl02huds/historyoftownofl02huds.pdf#page=179' },
        { label: 'Lead — Farnam (1889, pp. 45–46 — Stow Household Compilation, Internet Archive)', url: 'https://archive.org/download/historyofdescend01farn/historyofdescend01farn.pdf#page=113' }
      ],
      chartNotes: 'Do NOT claim Rev. Thomas Clark’s insolvent 1704–08 estate proves Margaret or Samuel’s kinship (Samuel was a creditor; Margaret is absent); Wyman I pp. 273–274 and Hudson II p. 161 both leave Margaret Damon’s maiden surname blank (and Farnam pp. 45–46 is secondary). Next lookups: Middlesex South deed indexes (Damon/Dammon/Clapp 1714 Framingham 100a sale & Clapp/Bromfield 1715) for how Margaret acquired the tract, any mark, residence, or Clark kinship; verify Elizabeth Hopkins’s 1739 will for younger Margaret separately; keep margaret-clark -> zachariah-whitman-ii as candidate-parent.',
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
      status: 'verified',
      tagline: 'Married Cibel Sperry at North Haven (Aug. 21, 1765); father of Simeon (1766); Hamden selectman (1786–99) & Rev. War 2nd Lt. lead',
      summary:
        'North Haven Congregational Church records (Bailey Book 6 pp. 15–16) record "Isaac Dickerman & Cibel Sperry, M. C. [Mt. Carmel], Aug. 21, 1765," and New Haven Vital Records (p. 377) enter "Simeon ye Son of Isaac Dickerman" born July 20, 1766 (without naming his mother; later 1771 & 1783 births name Isaac & Sibel alongside a distinct Isaac & Hannah). Public Records of Connecticut and Hamden town votes document Isaac Dickerman dividing town property with New Haven upon Hamden’s incorporation (June 1786), serving on poor-relief committees (1795), and petitioning the General Assembly as Hamden selectman (May 1799); enumerated in Hamden in 1790 and 1800. Secondary military rolls credit him as 2nd Lieutenant in Wadsworth’s Brigade during the 1776 New York Campaign.',
      tidbits: [
        {
          title: '1740 Birth (Son of Samuel), 1765 Marriage & Expanded New Haven Register Children (1766–83)',
          text: 'New Haven VRs Part I p. 271 [613] record "Isaac the son of Samuel Dickerman Was Born the 16th day of september anno Domini 1740" (mother omitted; p. 280 [630] enters Samuel Dickerman & Mary Alling married Dec. 6, 1739 by older namesake Isaac Dickerman Esq., JP — neither entry alone proves the 1765 groom/officer). Bailey’s Book 6 (pp. 15–16) verifies Isaac Dickerman and Cibel Sperry of Mount Carmel marrying Aug. 21, 1765. New Haven VRs add: Simeon (July 20, 1766, p. 377 — father Isaac only), Isaac (Sept. 20, 1769, p. 385 [107] — father Isaac only; fits reported Dec. 1774 death if Hale’s age 6 means 6th year, but alone cannot resolve a reported second son Isaac), Amasia (1771, p. 390 — Isaac & Sibel), Lyman (May 12, 1774, p. 420 [189] — Isaac & Sibel), Alling (Jan. 14, 1781, p. 430 [209] — Isaac & Sibel; retain printed "Alling" vs. later "Allen"), and Sibel (1783, p. 433 — Isaac & Sibel).',
          confidence: 'verified'
        },
        {
          title: 'Founding Hamden Town Officer & Selectman (1786–99) + 1776 Wadsworth’s Brigade Lead',
          text: 'Named at Hamden’s inaugural June 1786 town meeting to divide property with New Haven, in Sept. 1795 poor-relief votes, in the May 1799 CT General Assembly selectmen’s petition (Public Records IX p. 361; seek original Atwater memorial in CT Archives Finance & Currency 2nd ser. VIII, 209–210), and in the 1790 & 1800 Hamden censuses. Secondary Connecticut Revolutionary rolls identify Lt. Isaac Dickerman as 2nd Lt. in Capt. Samuel Peck’s Co., Col. William Douglas’s Regt., Gen. Wadsworth’s Brigade (1776).',
          confidence: 'verified'
        },
        {
          title: 'Namesake Exclusions (Stephen’s Son Isaac / Hannah Ball / 1779 Huggins) & Mount Carmel Land Leads',
          text: 'Keep contemporary namesake Isaac, son of Stephen & Eunice Dickerman (b. Apr. 15, 1760, New Haven VRs p. 366 [66]) and the Isaac Dickerman who married Hannah Ball (Feb. 8, 1781, p. 418 [183]; separate Isaac & Hannah on p. 433) strictly apart from the 1765 groom. E. D. & G. S. Dickerman (1897, pp. 347, 469, 474) place Mary Huggins and Hannah Ball’s Isaac in Stephen’s family, report two sons Isaac for Isaac & Sibyl (1769–74 and Apr. 22, 1776 m. Sarah Button), and print death Apr. 3, 1801 vs. Hale’s Apr. 5. Chauncey Goodrich’s 1779 New Haven invasion narrative (1877, pp. 57–59: Huggins brother at Edgewood Farm) points to Stephen’s family — do NOT use as the lieutenant’s reminiscence or assign the 1792 Firelands loss schedule without proof. John H. Dickerman (Mount Carmel, 1904, p. 84) places Isaac 2nd’s farm near Mill River/Ridge Hill (6-ac Blue Hills 9th Div. allotment, succeeded by younger Sybil & Obed Blakeslee, house torn down ~1850; adjacent Allen Dickerman house photo cannot safely be called Isaac’s).',
          confidence: 'lead'
        }
      ],
      documents: [
        {
          file: 'sources/isaac-dickerman-1740-newhaven-vr-p271.jpg',
          thumb: 'sources/thumbs/isaac-dickerman-1740-newhaven-vr-p271.jpg',
          title: 'New Haven Vital Records — Isaac, Son of Samuel Dickerman (Sept. 16, 1740, p. 271 [613])',
          year: 1740,
          type: 'vital',
          citation: 'Vital Records of New Haven, 1649–1850, Part I (CT Historical Society, 1917), p. 271 [613] (scan n288; with p. 280 [630] Dec. 6, 1739 marriage of Samuel Dickerman & Mary Alling; Internet Archive)',
          notes: 'Records "Isaac the son of Samuel Dickerman Was Born the 16th day of september anno Domini 1740" (mother omitted; p. 280 marriage officiated by older namesake Isaac Dickerman Esq., JP; neither entry alone proves the 1765 groom/officer).'
        },
        {
          file: 'sources/dickerman-sperry-1765-north-haven-marriage.pdf',
          title: 'North Haven Congregational Church — Isaac Dickerman & Cibel Sperry Marriage (Aug. 21, 1765)',
          year: 1765,
          type: 'marriage',
          citation: 'Frederic W. Bailey, Early Connecticut Marriages, Sixth Book (1904), pp. 15–16, North Haven Congregational Church (Internet Archive)',
          notes: 'Records "Isaac Dickerman & Cibel Sperry, M. C. [Mount Carmel], Aug. 21, 1765" — supplying Sybil’s maiden surname Sperry.'
        },
        {
          file: 'sources/dickerman-1766-new-haven-births.pdf',
          title: 'New Haven Vital Records — Simeon, Son of Isaac Dickerman (July 20, 1766) & Siblings',
          year: 1766,
          type: 'vital',
          citation: 'Vital Records of New Haven, 1649–1850, Part I (CT Historical Society, 1917), pp. 377, 390, 433 (Internet Archive)',
          notes: 'Records Simeon born July 20, 1766 to Isaac Dickerman (no mother listed), Amasia (1771) & Sibel (1783) to Isaac & Sibel, and a separate Isaac & Hannah on p. 433.'
        },
        {
          file: 'sources/isaac-dickerman-1781-newhaven-vr-p430.jpg',
          thumb: 'sources/thumbs/isaac-dickerman-1781-newhaven-vr-p430.jpg',
          title: 'New Haven Vital Records — Alling, Son of Isaac & Sibel Dickerman (Jan. 14, 1781, p. 430 [209])',
          year: 1781,
          type: 'vital',
          citation: 'Vital Records of New Haven, 1649–1850, Part I (CT Historical Society, 1917), p. 430 [209] (scan n447; with p. 420 [189] Lyman b. May 12, 1774; Internet Archive)',
          notes: 'Records "Alling ye Son of Isaac Dickerman and Sibel Dickerman was born January 14th 1781" (retain "Alling" vs. later "Allen"; supplements 1774 Lyman & 1771/1783 births without giving maiden name or Simeon’s 1766 mother).'
        }
      ],
      sources: [
        { label: 'Vital Records of New Haven Part I — Isaac, Son of Samuel Dickerman (Sept. 16, 1740, p. 271 [613] / p. 280 [630], Internet Archive)', url: 'https://archive.org/details/vitalrecordsofne01orde/page/n288/mode/1up' },
        { label: 'Bailey, Early Connecticut Marriages Book 6 — North Haven (Aug. 21, 1765, pp. 15–16, Internet Archive)', url: 'https://archive.org/download/cu31924092205867/cu31924092205867.pdf#page=22' },
        { label: 'Vital Records of New Haven Part I — Dickerman Births (pp. 377, 390, 433, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofne01orde/vitalrecordsofne01orde.pdf#page=395' },
        { label: 'Vital Records of New Haven Part I — Isaac, Son of Isaac Dickerman (Sept. 20, 1769, p. 385 [107], Internet Archive)', url: 'https://archive.org/details/vitalrecordsofne01orde/page/n402/mode/1up' },
        { label: 'Vital Records of New Haven Part I — Lyman, Son of Isaac & Sibel Dickerman (May 12, 1774, p. 420 [189], Internet Archive)', url: 'https://archive.org/details/vitalrecordsofne01orde/page/n437/mode/1up' },
        { label: 'Vital Records of New Haven Part I — Alling, Son of Isaac & Sibel Dickerman (Jan. 14, 1781, p. 430 [209], Internet Archive)', url: 'https://archive.org/details/vitalrecordsofne01orde/page/n447/mode/1up' },
        { label: 'Lead — Vital Records of New Haven Part I (pp. 366, 418 — Separate Isaac Son of Stephen & Hannah Ball Marriage, Internet Archive)', url: 'https://archive.org/details/vitalrecordsofne01orde/page/n383/mode/1up' },
        { label: 'Public Records of the State of Connecticut Vol. IX, p. 361 (May 1799 Hamden Selectman, Internet Archive)', url: 'https://archive.org/download/publicrecordsofs09hoad/publicrecordsofs09hoad.pdf#page=387' },
        { label: 'History of Hamden (1786/1795 Town Votes) & 1790/1800 Hamden Censuses (Internet Archive)', url: 'https://archive.org/download/populationsc17900001unix/populationsc17900001unix.pdf#page=179' },
        { label: 'Lead — E. D. & G. S. Dickerman, Families of Dickerman Ancestry (1897, pp. 347, 469, 474 — Two Isaacs & Apr. 3 vs. 5 Conflict, Internet Archive)', url: 'https://archive.org/details/familiesofdicker00dick/page/n360/mode/1up' },
        { label: 'Lead — John H. Dickerman, Colonial History of Mount Carmel (1904, p. 84 — Mill River/Blue Hills Farm & Blakeslee Succession, Internet Archive)', url: 'https://archive.org/details/colonialhistoryo00dick/page/n87/mode/1up' },
        { label: 'Lead — Chauncey Goodrich, 1779 Invasion of New Haven (1877, pp. 57–59 — Huggins Brother Points to Stephen’s Family, Internet Archive)', url: 'https://archive.org/details/papersofnewhaven02newh/page/n88/mode/1up' },
        { label: 'Lookup — Whitney Library MSS 115 Box 1 Folders G–H (Mount Carmel Church Membership 1764–1829 & Certificates 1788–1819)', url: 'https://www.newhavenmuseum.org/wp-content/uploads/2013/06/MSS-115-1.pdf#page=7' },
        { label: 'Lookup — Whitney Library MSS B35 (Sperry Family Collection: Box III D/D2, Box I C–E Microfilm 36, Box V A–B, Box XXIII B)', url: 'https://www.newhavenmuseum.org/wp-content/uploads/2013/06/MSS-B35.pdf#page=4' }
      ],
      chartNotes: '1740 birth (son of Samuel, mother omitted), 1765 North Haven marriage to Cibel Sperry, and 1766–83 New Haven births (Simeon 1766 & Isaac 1769 father-only; Amasia 1771, Lyman 1774, Alling 1781, Sibel 1783 naming Isaac & Sibel) outline his household while keeping Stephen’s son Isaac (b. 1760 / m. Hannah Ball 1781 / 1779 Huggins evacuation) and the unassigned 1792 Firelands claim separate. Next lookups: (1) CT Archives Finance & Currency 2nd ser. VIII, 209–210 (1799 Atwater memorial execution); (2) Whitney Library MSS 115 Box 1 G–H & MSS B35 Box III D/D2, Box I C–E (microfilm 36), Box V A–B, Box XXIII B; (3) New Haven/Hamden 1801 probate distribution & 9th Div. Blue Hills deed chain (verify Apr. 3 vs. Apr. 5, 1801 & upgrade isaac-dickerman -> simeon-dickerman from candidate-parent).',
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
      status: 'verified',
      tagline: 'Married Isaac Dickerman at North Haven Congregational Church (Aug. 21, 1765, "Cibel Sperry, M. C.")',
      summary:
        'North Haven Congregational Church marriage records (Bailey Book 6 pp. 15–16) directly establish her maiden surname and marriage: "Isaac Dickerman & Cibel Sperry, M. C. [Mt. Carmel], Aug. 21, 1765." New Haven Vital Records list children Amasia (1771, p. 390) and Sibel (1783, p. 433) born to Isaac and Sibel Dickerman — though Simeon’s July 20, 1766 birth entry (p. 377) names only father Isaac Dickerman.',
      tidbits: [
        {
          title: 'Aug. 21, 1765 North Haven Marriage ("Cibel Sperry, M. C.") & Four Joint New Haven Birth Entries',
          text: 'Bailey’s Early Connecticut Marriages Book 6 (pp. 15–16) verifies her Aug. 21, 1765 marriage as Cibel Sperry of Mount Carmel to Isaac Dickerman. Four New Haven VRs Part I entries explicitly name both "Isaac & Sibel Dickerman": Amasia (1771, p. 390), Lyman (May 12, 1774, p. 420 [189]), Alling (Jan. 14, 1781, p. 430 [209] — retain printed "Alling" vs. later "Allen"), and Sibel (1783, p. 433) — though neither these nor Simeon’s July 20, 1766 entry (p. 377, father Isaac only) state her maiden name or directly prove Simeon’s mother.',
          confidence: 'verified'
        },
        {
          title: 'Genealogy Leads & Whitney Library Archive Lookups (MSS 115 & MSS B35)',
          text: 'E. D. & G. S. Dickerman (1897, pp. 347, 469, 474) credit Isaac & Sibyl Sperry with two sons named Isaac (1769–74 and Apr. 22, 1776) and separate Hannah Ball’s husband into Stephen’s family; a published Sperry compilation suggests Daniel Sperry Jr. & Abigail Ives as parents (search clue only — unverified and misdates Simeon to 1768 vs. 1766). Check Whitney Library MSS 115 Box 1 Folders G–H (Mount Carmel membership 1764–1829 & certificates 1788–1819) and MSS B35 (Sperry Family Collection: Box III D/D2 Dickerman-marriage files, Box I C–E microfilm 36, Box V A–B, Box XXIII B).',
          confidence: 'lead'
        }
      ],
      documents: [
        {
          file: 'sources/dickerman-sperry-1765-north-haven-marriage.pdf',
          title: 'North Haven Congregational Church — Isaac Dickerman & Cibel Sperry Marriage (Aug. 21, 1765)',
          year: 1765,
          type: 'marriage',
          citation: 'Frederic W. Bailey, Early Connecticut Marriages, Sixth Book (1904), pp. 15–16, North Haven Congregational Church (Internet Archive)',
          notes: 'Establishes maiden name Cibel [Sybil] Sperry of Mount Carmel marrying Isaac Dickerman on Aug. 21, 1765.'
        },
        {
          file: 'sources/dickerman-1766-new-haven-births.pdf',
          title: 'New Haven Vital Records — Simeon, Son of Isaac Dickerman (July 20, 1766) & Siblings',
          year: 1766,
          type: 'vital',
          citation: 'Vital Records of New Haven, 1649–1850, Part I (CT Historical Society, 1917), pp. 377, 390, 433 (Internet Archive)',
          notes: 'Names Isaac & Sibel on 1771/1783 children; Simeon’s July 20, 1766 entry omits the mother’s name.'
        }
      ],
      sources: [
        { label: 'Bailey, Early Connecticut Marriages Book 6 — North Haven (Aug. 21, 1765, pp. 15–16, Internet Archive)', url: 'https://archive.org/download/cu31924092205867/cu31924092205867.pdf#page=22' },
        { label: 'Vital Records of New Haven Part I — Dickerman Births (pp. 377, 390, 433, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofne01orde/vitalrecordsofne01orde.pdf#page=395' },
        { label: 'Vital Records of New Haven Part I — Lyman (1774, p. 420) & Alling (1781, p. 430) of Isaac & Sibel Dickerman (Internet Archive)', url: 'https://archive.org/details/vitalrecordsofne01orde/page/n437/mode/1up' },
        { label: 'Lead — E. D. & G. S. Dickerman, Families of Dickerman Ancestry (1897, pp. 347, 469, 474, Internet Archive)', url: 'https://archive.org/details/familiesofdicker00dick/page/n360/mode/1up' },
        { label: 'Lookup — Whitney Library MSS 115 Box 1 Folders G–H (Mount Carmel Membership 1764–1829 & Certificates 1788–1819)', url: 'https://www.newhavenmuseum.org/wp-content/uploads/2013/06/MSS-115-1.pdf#page=7' },
        { label: 'Lookup — Whitney Library MSS B35 (Sperry Family Collection: Box III D/D2, Box I C–E Microfilm 36, Box V A–B, Box XXIII B)', url: 'https://www.newhavenmuseum.org/wp-content/uploads/2013/06/MSS-B35.pdf#page=4' }
      ],
      chartNotes: 'Simeon’s July 20, 1766 New Haven birth entry names only father Isaac Dickerman (though dated 11 months after the Aug. 21, 1765 marriage to Cibel Sperry, and 1771/1774/1781/1783 births all name Isaac & Sibel — see Alling 1781 scan on isaac-dickerman). Keep sybil-sperry -> simeon-dickerman as candidate-parent; check Whitney Library MSS 115 Box 1 G–H, MSS B35 Box III D/D2 & Box XXIII B, 1766 baptism, and 1801 probate distribution.',
    },

    {
      id: 'isaac-cowles',
      name: 'Lt. Col. Isaac Cowles',
      dates: 'July 31, 1756 – June 5, 1837',
      birthYear: 1756,
      deathYear: 1837,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 8,
      status: 'verified',
      tagline: 'Revolutionary War Saratoga veteran (S.16089), postwar CT 15th Regt. Lt. Col. Comdt. & 1835 War Dept. protestor',
      summary:
        'Revolutionary War pension file S.16089 (28 sheets, Farmington, CT) captures Isaac Cowles in his own words: citing a family Bible birth of July 31, 1756 (conflicting with secondary July 29), recounting his October 7, 1777 Saratoga action and witness of Gen. Burgoyne’s Oct. 17, 1777 surrender, and delivering a fiery August 6, 1835 letter written "free of glasses" at age 79 to Secretary of War Lewis Cass protesting his low $20.88 private’s pension and detailing every commission — 4th Sgt. (1776), Lt. (May 19, 1785), Capt. (Jan. 13, 1789), Maj. (May 17, 1793), Lt. Col. Comdt. of CT’s 15th Regt. (May 27, 1796 — corroborated in CT Public Records VI & VIII), and War of 1812 Capt./Lt. Col. (Jan./June 1813). Treasury p. 28 confirms death June 5, 1837 (corroborating his June 15, 1837 Litchfield Enquirer notice).',
      tidbits: [
        {
          title: 'Revolutionary Pension File S.16089: Saratoga, Burgoyne’s Surrender & Bible Birth July 31, 1756',
          text: 'Sworn 1832 pension declaration (S.16089 p. 4) records birth July 31, 1756 per family Bible (correcting secondary July 29) and his march to Saratoga, fighting in the Oct. 7, 1777 battle, and witnessing Burgoyne’s surrender Oct. 17, 1777. Treasury p. 28 confirms death June 5, 1837 and arrears paid to unnamed children.',
          confidence: 'verified'
        },
        {
          title: 'Fiery Aug. 6, 1835 Protest to Secretary of War Lewis Cass Written "Free of Glasses" at 79',
          text: 'Rated only a private at $20.88/year, Isaac Cowles penned a spirited two-page protest directly to War Secretary Lewis Cass on Aug. 6, 1835 ("written by myself free of glasses" at age 79), itemizing every commission from 1776 4th Sergeant through Lt. Col. Commandant (May 27, 1796, postwar militia) and 1813 War of 1812 service — independently corroborated by Connecticut General Assembly Public Records (1785, 1789, 1793, 1796) and Green’s Connecticut Registers (1786–1800).',
          confidence: 'verified'
        },
        {
          title: 'Signed Jan. 3, 1832 Will, Apr. 9, 1838 Declination & Executor Bond (Farmington Probate File 727)',
          text: 'Farmington Probate District File 727 (film 007628044, fr. 244–251) preserves Isaac Cowles’s signed Jan. 3, 1832 will (read fr. 246 before 245; Apr. 1838 probate endorsement fr. 247): "It is at present my wish to live in my own house," leaving sons Horace & Timothy and daughter Lucy Andrews what he had heretofore given them "and no more," giving son Solomon the residuary estate, reserving north home-lot use east of the cider mill, Indian Neck land, firewood, and chestnut fencing over the second mountain to son Richard for life, and directing "my said four Sons Horace Timothy Richard & Solomon" to share any support equally and act as executors (neither body hand nor mother is named, and the support clause proves no payments). On Apr. 9, 1838, Horace, Timothy, and Richard signed a declination of executorship (fr. 248 — office only, no property disclaimer, no mother) in favor of Solomon Cowles [2d?], who executed a $4,000 executor bond with Chauncy Morse [spelling uncertain] (fr. 249, duplicate 250, reverse 251; $4,000 is bond penalty, NOT estate valuation).',
          confidence: 'verified'
        },
        {
          title: 'Farmington Barbour Index Entry (July 29 vs. July 31, 1756 Conflict)',
          text: 'The Farmington Barbour index (p. 196, citing LR9 p. 6) abstracts "Isaac, s. Solomon, b. July 29, 1756" — two days earlier than Isaac’s family-Bible statement of July 31 in pension file S.16089 (pp. 4, 18) and naming father Solomon without a mother or adult identity proof. Keep separate an earlier Isaac, son of Solomon, who died Aug. 20, 1755 in his 3rd year (LR9 p. 495), Capt. Isaac who died Feb. 7, 1756 (LR8 p. 12), and Dr. Isaac Cowles who married Margaret Catlin at Harwinton Apr. 23, 1782.',
          confidence: 'conflict'
        }
      ],
      documents: [
        {
          file: 'sources/isaac-cowles-1832-rev-pension-saratoga.jpg',
          thumb: 'sources/thumbs/isaac-cowles-1832-rev-pension-saratoga.jpg',
          title: 'Isaac Cowles Revolutionary Pension S.16089 (Saratoga, Burgoyne’s Surrender & Bible Birth July 31, 1756) — 1832',
          year: 1832,
          type: 'military',
          citation: 'U.S. Revolutionary War Pension & Bounty-Land Warrant Application File S.16089 (Isaac Cowles, Farmington, CT), p. 4 (Fold3)',
          notes: 'Sworn declaration giving family Bible birth July 31, 1756 (vs. July 29), Oct. 7, 1777 Saratoga service, and Burgoyne’s Oct. 17, 1777 surrender.'
        },
        {
          file: 'sources/isaac-cowles-1835-cass-protest.jpg',
          thumb: 'sources/thumbs/isaac-cowles-1835-cass-protest.jpg',
          title: 'Isaac Cowles Signed Protest to Sec. of War Lewis Cass ("Free of Glasses" at 79) — Aug. 6, 1835',
          year: 1835,
          type: 'military',
          citation: 'U.S. Revolutionary War Pension File S.16089 (Isaac Cowles, Farmington, CT), p. 25 (Aug. 6, 1835; Fold3)',
          notes: 'Autograph letter protesting $20.88 private’s rating and detailing commissions: 4th Sgt. 1776, Lt. May 19, 1785, Capt. Jan. 13, 1789, Maj. May 17, 1793, Lt. Col. Comdt. May 27, 1796 (postwar!), and War of 1812 Capt./Lt. Col. 1813.'
        },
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
        { label: 'Revolutionary War Pension File S.16089 — Isaac Cowles (Farmington, CT, 28 sheets via Fold3)', url: 'https://www.fold3.com/file/12680964' },
        { label: 'Public Records of the State of Connecticut Vol. VI (1785/89) & Vol. VIII (1793/96 — Lt. Col. Comdt. 15th Regt.)', url: 'https://archive.org/download/publicrecordsofs08hoad/publicrecordsofs08hoad.pdf#page=58' },
        { label: 'U.S. Senate Pension Roll (1835, Serial Set 249, CT p. 97) & 1790–1820 Farmington Censuses', url: 'https://www.govinfo.gov/content/pkg/SERIALSET-00249_00_00/pdf/SERIALSET-00249_00_00.pdf#page=807' },
        { label: 'Litchfield Enquirer — Col. Isaac Cowles Death Notice (June 15, 1837, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/884030329/' },
        { label: 'Farmington Probate File 727 — Signed Will of Isaac Cowles (Jan. 3, 1832 / Apr. 1838, fr. 244–247 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007628044_00245' },
        { label: 'Farmington Probate File 727 — Sons’ Signed Declination (Horace, Timothy & Richard Cowles, Apr. 9, 1838, fr. 248 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007628044_00248' },
        { label: 'Farmington Probate File 727 — Solomon Cowles $4,000 Executor Bond (Apr. 9, 1838, fr. 249–251 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007628044_00249' },
        { label: 'Barbour Collection, Farmington p. 196 (LR9 p. 6 — Isaac, s. Solomon, b. July 29, 1756 Index via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1062/images/VBMDUSACT1634_0012-0206' }
      ],
      chartNotes: 'Pension file S.16089 establishes Saratoga service, July 31, 1756 family Bible birth (vs. July 29 in Barbour p. 196 / LR9 p. 6 — check original LR9 pp. 6 & 495), postwar 1796 Lt. Col. commission (do not claim Rev. War Colonel rank!), and June 5, 1837 death. Farmington Probate File 727 (Jan. 3, 1832 signed will naming sons Horace, Timothy [twice], Richard, Solomon & dau. Lucy Andrews + Apr. 9, 1838 signed declination by Horace, Timothy & Richard + $4,000 Solomon Cowles bond [penalty only, not valuation]) documents the father–son link to Timothy without naming the children’s mother (archive/visually inspect fr. 245–249 & check Apr. 9, 1838 probate court minute/inventory/lifetime deeds before upgrading isaac-cowles -> timothy-cowles from candidate-parent).',
    },

    {
      id: 'lucina-hooker',
      name: 'Lucina (Hooker) Cowles',
      maidenName: 'Hooker',
      dates: 'Mar. 11/14, 1758 – Apr. 5, 1817',
      birthYear: 1758,
      deathYear: 1817,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 8,
      status: 'verified',
      tagline: 'Proved daughter of Roger Hooker in his Oct. 25, 1773 Farmington will (proved Dec. 15, 1774)',
      summary:
        'Directly proved as daughter of Roger Hooker in his Oct. 25, 1773 Farmington will (Farmington Probate Book pp. 165–167; proved & inventoried Dec. 15, 1774), leaving daughters Mercy, Lucina Hooker (written phonetically "[Sinah?]" in the loose original will and clearly "Lucina Hooker" in the clerk’s register p. 165), and Cynthia £25 each within one year after reaching age eighteen. Secondary genealogies conflict by three days on her birth (March 11 vs. March 14, 1758 in Hopkins’s Kellogg genealogy) and place her marriage to Lt. Col. Isaac Cowles on Dec. 27, 1781 in Farmington.',
      tidbits: [
        {
          title: 'Proved Daughter of Roger Hooker in Oct. 25, 1773 Farmington Will (Proved Dec. 15, 1774)',
          text: 'Farmington Probate Register pp. 165–167 (File 1513) explicitly bequeaths £25 to unmarried daughter "Lucina Hooker" within one year of turning eighteen — upgrading roger-hooker -> lucina-hooker to verified parent (while keeping mother Anna Kellogg as candidate-parent because Roger’s will names wife Anne without stating which wife bore Lucina).',
          confidence: 'verified'
        },
        {
          title: 'Keystone Bridge Between Hooker and Cowles (Mar. 11 vs. Mar. 14, 1758 Conflict)',
          text: 'Timothy Hopkins’s Kellogg genealogy (Vol. I, entry 847) prints her birth as March 14, 1758 vs. March 11 in Cowles/Hooker sketches; check Farmington town birth/baptism registers and her 1781 marriage to Isaac Cowles.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/roger-hooker-1773-farmington-will.jpg',
          thumb: 'sources/thumbs/roger-hooker-1773-farmington-will.jpg',
          title: 'Will of Roger Hooker (Names Wife Anne & Daughter Lucina Hooker) — Oct. 25, 1773 (Farmington, CT)',
          year: 1773,
          type: 'probate',
          citation: 'Farmington, Connecticut Probate Book, p. 165 (Ancestry Film 007627285, image 98; will dated Oct. 25, 1773)',
          notes: 'Clearly names "Lucina Hooker" (bottom line of p. 165) alongside wife Anne, sons Thomas H., Elnathan & Roger Jr., and daughters Sarah Levett & Mercy — proving paternity of Roger Hooker.'
        },
        {
          file: 'sources/roger-hooker-1774-farmington-probate.jpg',
          thumb: 'sources/thumbs/roger-hooker-1774-farmington-probate.jpg',
          title: 'Roger Hooker Will Continuation (£25 Legacy) & Court Probate Order — Dec. 15, 1774 (Farmington, CT)',
          year: 1774,
          type: 'probate',
          citation: 'Farmington, Connecticut Probate Book, pp. 166–167 (Ancestry Film 007627285, image 99; proved Dec. 15, 1774)',
          notes: 'Completes the £25 legacy (within one year of turning 18) to Mercy, Lucina, and Cynthia, and settles probate/inventory date unequivocally as Dec. 15, 1774.'
        }
      ],
      sources: [
        { label: 'Farmington, CT Probate Book pp. 165–167 — Will & Probate of Roger Hooker (1773–74 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627285_00098' },
        { label: 'Farmington Probate Book p. 166–167 — Probate Order (Dec. 15, 1774 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627285_00099' },
        { label: 'Timothy Hopkins, The Kelloggs Vol. I, Entry 847 (Mar. 14 vs. Mar. 11, 1758 Conflict)', url: 'https://archive.org/' }
      ],
      chartNotes: 'Roger Hooker’s 1773/74 will proves roger-hooker -> lucina-hooker (upgraded to verified parent); keep anna-kellogg -> lucina-hooker and lucina-hooker -> timothy-cowles as candidate-parent pending Farmington birth/marriage/probate proofs.',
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
      status: 'verified',
      tagline: 'Harvard College Class of 1668, 1670 marriage contract w/ Sarah Alcock & 56-year Hull, MA minister (d. Nov. 5, 1726)',
      summary:
        'Harvard College Book I records "Zecharias Whitman" in the Class of 1668, and Massachusetts Bay Records (IV pt. II p. 587) admit "Mr. Zecha: Whitman" of Hull as freeman on May 7, 1673. Suffolk Deeds VI (fols. 243–246, Oct. 25, 1670) preserve his prenuptial marriage contract with Sarah Alcock, daughter of late Roxbury physician Dr. John Alcock (reciting his late uncle Zachariah Whitman’s Milford, CT bequest; confirmed as married wife in Suffolk Deeds VIII fols. 244–245, Sept. 4, 1673). Hull Vital Records (pp. 38, 75) record daughter Eunice (b. Apr. 10, 1696, d. Oct. 5, 1703) and the death of "Rev. Zacariah Whitman" on November 5, 1726.',
      tidbits: [
        {
          title: 'Oct. 25, 1670 Marriage Contract (Suffolk Deeds VI) & 1673 Freeman Admission at Hull',
          text: 'Suffolk Deeds VI fols. 243–246 (Oct. 25, 1670; followed by Sarah’s Sept. 4, 1673 release in Vol. VIII) establish Zachariah Whitman of Hull contracting marriage with Sarah Alcock, daughter of the late Roxbury physician Dr. John Alcock, and explicitly cite his late uncle Zachariah Whitman’s Milford, CT bequest. Admitted freeman of Hull May 7, 1673 and noted in Samuel Sewall’s diary praying as pallbearer at Weymouth on Apr. 23, 1707.',
          confidence: 'verified'
        },
        {
          title: 'Harvard Class of 1668 & Hull Vital Records Death (Nov. 5, 1726)',
          text: 'Listed in Harvard College Book I (1668) between Johannes Cullick and Abrahamus Peirson, and recorded in Hull Vital Records (p. 75) as dying "Rev. Zacariah Whitman, Nov. 5, 1726" (note: Sibley’s Harvard Graduates II pp. 251–252 points to an uninspected 1725 will naming sons John and Samuel).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/whitman-alcock-1670-marriage-contract.pdf',
          title: 'Marriage Contract of Zachariah Whitman of Hull & Sarah Alcock (Suffolk Deeds VI) — Oct. 25, 1670',
          year: 1670,
          type: 'deed',
          citation: 'Suffolk Deeds, Liber VI (Boston, 1892), fols. 243–246 (dated Oct. 25, 1670; acknowledged Oct. 26, 1670; Internet Archive)',
          notes: 'Prenuptial articles linking Zachariah Whitman of Hull (citing late uncle Zachariah Whitman of Milford, CT) and Sarah Alcock, daughter of late Roxbury physician Dr. John Alcock.'
        },
        {
          file: 'sources/zachariah-whitman-1726-hull-vitals.pdf',
          title: 'Hull Vital Records — Rev. Zacariah Whitman Death (Nov. 5, 1726) & Daughter Eunice (1696/1703)',
          year: 1726,
          type: 'vital',
          citation: 'Vital Records of Hull, Massachusetts, to the Year 1850 (NEHGS, 1911), pp. 38, 75 (Internet Archive)',
          notes: 'Records Eunice (d. Zacariah & Sarah, Apr. 10, 1696; d. Oct. 5, 1703) and death of Rev. Zacariah Whitman on Nov. 5, 1726.'
        }
      ],
      sources: [
        { label: 'Suffolk Deeds Liber VI, fols. 243–246 — Whitman–Alcock Marriage Contract (Oct. 25, 1670, Internet Archive)', url: 'https://archive.org/download/suffolkdeeds06suff/suffolkdeeds06suff.pdf#page=289' },
        { label: 'Vital Records of Hull, MA — Whitman Birth & Deaths (pp. 38, 75, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofhu00hull/vitalrecordsofhu00hull.pdf#page=42' },
        { label: 'Harvard College Book I (1668 Register — Zecharias Whitman, Colonial Society of Mass.)', url: 'https://www.colonialsociety.org/node/595' },
        { label: 'Massachusetts Bay Records IV pt. II p. 587 (May 7, 1673 Freeman) & Suffolk Deeds VIII/XIV (Internet Archive)', url: 'https://archive.org/download/recordsofgoverno42mass/recordsofgoverno42mass.pdf#page=602' },
        { label: 'Diary of Samuel Sewall Vol. II, pp. 185–186 (Apr. 23, 1707 Weymouth Funeral, Internet Archive)', url: 'https://archive.org/download/samuel06sewa/samuel06sewa.pdf#page=333' }
      ],
      chartNotes: '1670 marriage contract, 1673 freeman admission, 1668 Harvard register, and 1726 Hull VRs verify his career and marriage to Sarah Alcock; keep deacon-john-whitman-1602 -> zachariah-whitman-1644 and zachariah-whitman-1644 -> deacon-john-whitman-1688 as candidate-parent until original Milford/Suffolk probate files are examined.',
    },

    {
      id: 'sarah-alcock',
      name: 'Sarah (Alcock) Whitman',
      maidenName: 'Alcock',
      dates: 'bapt. May 26, 1650 – 1715',
      birthYear: 1650,
      deathYear: 1715,
      birthPlace: 'Roxbury, Massachusetts Bay',
      deathPlace: 'Hull, MA',
      branch: 'powell',
      generation: 9,
      status: 'verified',
      tagline: 'Daughter of Roxbury physician Dr. John Alcock (bapt. May 26, 1650 O.S.); 1670 marriage contract w/ Rev. Zachariah Whitman',
      summary:
        'Roxbury Church Records (pp. 118–119) record "Anna and Sarah, daughters of Mr. John Alcocke" baptized together on Month 3, Day 26 [May 26, 1650 O.S.] (no exact birth date or twin status stated). Suffolk Deeds VI (fols. 243–246, Oct. 25, 1670) and VIII (fols. 244–245, Sept. 4, 1673) directly prove her parentage and marriage — naming Sarah Alcock, daughter of late Roxbury physician Dr. John Alcock (with sisters Anna and Mary and uncle Samuel Alcock), as contracting with and married to Zachariah Whitman of Hull. Appeared alongside Zechariah as witness on a Dec. 14, 1682 Hull deed and named mother of Eunice (b. Apr. 10, 1696) in Hull Vital Records.',
      tidbits: [
        {
          title: 'Roxbury Baptism (May 26, 1650 O.S.) & 1670/1673 Suffolk Deeds Proving Dr. John Alcock’s Daughter',
          text: 'Roxbury Church Records (p. 119) record the May 26, 1650 O.S. baptism of Anna and Sarah, daughters of Mr. John Alcocke; Suffolk Deeds VI (Oct. 25, 1670) and VIII (Sept. 4, 1673) directly confirm Sarah Alcock, daughter of late Roxbury physician Dr. John Alcock, as married wife of Zachariah Whitman of Hull (and Sibley II p. 251 notes a gravestone fragment giving April 3, 1715, age 65, pending original inspection).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/sarah-alcock-1650-roxbury-baptism.pdf',
          title: 'Roxbury Church Records — Baptism of Anna & Sarah, Daughters of Mr. John Alcocke (May 26, 1650 O.S.)',
          year: 1650,
          type: 'birth',
          citation: 'Boston Record Commissioners Report Vol. 6, Roxbury Land and Church Records (1881), pp. 118–119 (Internet Archive)',
          notes: 'Records Month 3, Day 26 [May 26, 1650 O.S.] baptism of Anna and Sarah, daughters of Mr. John Alcocke (no birth date or twin claim stated).'
        },
        {
          file: 'sources/whitman-alcock-1670-marriage-contract.pdf',
          title: 'Marriage Contract of Zachariah Whitman of Hull & Sarah Alcock (Suffolk Deeds VI) — Oct. 25, 1670',
          year: 1670,
          type: 'deed',
          citation: 'Suffolk Deeds, Liber VI (Boston, 1892), fols. 243–246 (dated Oct. 25, 1670; acknowledged Oct. 26, 1670; Internet Archive)',
          notes: 'Directly identifies Sarah Alcock as daughter of the late Roxbury physician Dr. John Alcock (with sisters Anna & Mary) contracting marriage with Zachariah Whitman of Hull.'
        },
        {
          file: 'sources/zachariah-whitman-1726-hull-vitals.pdf',
          title: 'Hull Vital Records — Rev. Zacariah Whitman Death (Nov. 5, 1726) & Daughter Eunice (1696/1703)',
          year: 1726,
          type: 'vital',
          citation: 'Vital Records of Hull, Massachusetts, to the Year 1850 (NEHGS, 1911), pp. 38, 75 (Internet Archive)',
          notes: 'Names Sarah alongside Zacariah Whitman as mother of Eunice (Apr. 10, 1696).'
        }
      ],
      sources: [
        { label: 'Boston Record Commissioners — Roxbury Church Records (pp. 118–119, May 26, 1650 O.S., Internet Archive)', url: 'https://archive.org/download/reportofrecordco06bost_0/reportofrecordco06bost_0.pdf#page=130' },
        { label: 'Suffolk Deeds Liber VI (1670 Marriage Contract) & Liber VIII (1673 Release, Internet Archive)', url: 'https://archive.org/download/suffolkdeeds06suff/suffolkdeeds06suff.pdf#page=289' },
        { label: 'Vital Records of Hull, MA — Whitman Birth & Deaths (pp. 38, 75, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofhu00hull/vitalrecordsofhu00hull.pdf#page=42' }
      ],
      chartNotes: '1650 Roxbury baptism and 1670/73 Suffolk Deeds verify Sarah Alcock’s parentage (Dr. John Alcock of Roxbury) and marriage to Rev. Zachariah Whitman; keep sarah-alcock -> deacon-john-whitman-1688 as candidate-parent pending Hull/Suffolk probate proof.',
    },

    {
      id: 'roger-hooker',
      name: 'Roger Hooker',
      dates: '1710 – by Dec. 15, 1774',
      birthYear: 1710,
      deathYear: 1774,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 9,
      status: 'verified',
      tagline: 'Farmington gristmill owner & grand juror; Oct. 25, 1773 will (proved Dec. 15, 1774) proves daughter Lucina Hooker',
      summary:
        'Farmington landowner, grand juror (Dec. 14, 1741 town meeting), and owner of the principal gristmill on the Farmington River near the first society meetinghouse (defending its dam before the Connecticut General Assembly in May 1760, Public Records XI pp. 428–429). His Oct. 25, 1773 will (Farmington Probate Book pp. 165–167; File 1513; unequivocally proved & inventoried Dec. 15, 1774 for £158 10s 4d, resolving the ambiguous 1775 loose endorsement) names wife Anne Hooker, sons Thomas H., Elnathan & Roger Jr. (executors), and daughters Sarah Levett, Mercy, Lucina Hooker, and Cynthia — directly proving his paternity of Lucina Hooker.',
      tidbits: [
        {
          title: 'Oct. 25, 1773 Farmington Will & Dec. 15, 1774 Probate Prove Daughter Lucina Hooker',
          text: 'Farmington Probate Book pp. 165–167 (File 1513) record Roger Hooker’s will naming wife Anne, sons Thomas H., Elnathan, and Roger Jr., and daughters Sarah [Levett], Mercy, Lucina Hooker, and Cynthia (£25 each within one year after age 18), with court approval and £158 10s 4d inventory unambiguously dated Dec. 15, 1774 — upgrading roger-hooker -> lucina-hooker to verified parent.',
          confidence: 'verified'
        },
        {
          title: 'Farmington Grand Juror (1741), Gristmill Petition (1760) & Barbour Namesake Separation (p. 250)',
          text: 'Chosen grand juror Dec. 14, 1741 and protected in operating Farmington’s principal gristmill in May 1760 (CT Colony Records XI pp. 428–429); published Hartford probate abstracts (Manwaring III p. 573 & II pp. 402–404) identify Roger as sole executor of John Hooker Sr.’s Sept. 6, 1745 will. Farmington Barbour p. 250 distinguishes "Roger, s. John" born Sept. 7, 1710 (LR1 p. 5) from later namesakes: Roger, son of William (b. May 20, 1723 LR2 p. 87; d. Oct. 15, 1750 LR7 p. 540, predating the elder Roger’s 1773 will) and Roger, son of Roger (b. June 9, 1751 LR8 p. 5 — candidate for Roger Jr. in the 1773 will without proving link or mother); it also abstracts Roger & Mercy Hart’s Jan. 29, 1739/40 marriage (LR6 p. 27, father unnamed) and Mercy’s Aug. 27, 1745 death (age 26 wanting 2 days, LR7 p. 36). Neither p. 250 nor the 1773 will identifies Lucina’s mother.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/roger-hooker-1773-farmington-will.jpg',
          thumb: 'sources/thumbs/roger-hooker-1773-farmington-will.jpg',
          title: 'Will of Roger Hooker (Names Wife Anne & Daughter Lucina Hooker) — Oct. 25, 1773 (Farmington, CT)',
          year: 1773,
          type: 'probate',
          citation: 'Farmington, Connecticut Probate Book, p. 165 (Ancestry Film 007627285, image 98; will dated Oct. 25, 1773)',
          notes: 'Names wife Anne, sons Thomas H., Elnathan & Roger Jr., and daughters Sarah Levett, Mercy, and Lucina Hooker.'
        },
        {
          file: 'sources/roger-hooker-1774-farmington-probate.jpg',
          thumb: 'sources/thumbs/roger-hooker-1774-farmington-probate.jpg',
          title: 'Roger Hooker Will Continuation (£25 Legacy) & Court Probate Order — Dec. 15, 1774 (Farmington, CT)',
          year: 1774,
          type: 'probate',
          citation: 'Farmington, Connecticut Probate Book, pp. 166–167 (Ancestry Film 007627285, image 99; proved Dec. 15, 1774)',
          notes: 'Names executors Elnathan & Roger, daughter Cynthia, witnesses Solomon Whitman, Samuel Smith & Seth Norton, and settles probate/inventory date as Dec. 15, 1774.'
        }
      ],
      sources: [
        { label: 'Farmington, CT Probate Book p. 165 — Will of Roger Hooker (Oct. 25, 1773 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627285_00098' },
        { label: 'Farmington, CT Probate Book pp. 166–167 — Probate Order (Dec. 15, 1774 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627285_00099' },
        { label: 'Barbour Collection, Farmington p. 250 (LR1 p. 5 Sept. 7, 1710 Birth & Namesake Rogers Index via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1062/images/VBMDUSACT1634_0012-0260' },
        { label: 'Public Records of the Colony of Connecticut Vol. XI, pp. 428–429 (May 1760 Gristmill Petition, Internet Archive)', url: 'https://archive.org/download/publicrecordsofc011conn/publicrecordsofc011conn.pdf#page=438' },
        { label: 'Farmington Town Clerks (1741 Grand Juror, p. 57) & Manwaring Probate Digest Vol. III p. 573', url: 'https://archive.org/download/farmingtontowncl00hulb/farmingtontowncl00hulb.pdf#page=95' }
      ],
      chartNotes: 'Farmington Probate Book pp. 165–167 prove roger-hooker -> lucina-hooker (verified parent); Barbour p. 250 separates Roger s. John (Sept. 7, 1710, LR1 p. 5) from William’s son (1723–50) and Roger’s son (1751) without identifying Lucina’s mother. Inspect original LR1 p. 5, LR6 p. 27, LR7 p. 36, LR8 p. 5 & the Sept. 6, 1745 Hartford will manuscript before upgrading hon-john-hooker -> roger-hooker from candidate-parent.',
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
      tagline: 'Named wife "Anne Hooker" in Roger Hooker’s Oct. 25, 1773 Farmington will (1747 Wethersfield church transcription: Anne Kellogg)',
      summary:
        'Roger Hooker’s Oct. 25, 1773 Farmington will (Book p. 165; File 1513) names "my loving wife Anne Hooker," leaving her the household goods she brought with her, a cow, and life provisions. Frederic W. Bailey’s Wethersfield church transcription records Roger Hooker of Farmington marrying Anne Kellogg of Newington on July 30, 1747 (original Wethersfield register and Farmington birth records still needed to prove maternity of Lucina Hooker).',
      tidbits: [
        {
          title: 'Named Wife "Anne Hooker" in Roger Hooker’s 1773 Will & 1747 Wethersfield Marriage Transcription',
          text: 'Farmington Probate Book p. 165 confirms Roger’s wife Anne Hooker received the household furniture she brought to the marriage plus a cow; Bailey’s Wethersfield church transcription dates the marriage of Roger Hooker of Farmington & Anne Kellogg of Newington to July 30, 1747 without naming children.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/roger-hooker-1773-farmington-will.jpg',
          thumb: 'sources/thumbs/roger-hooker-1773-farmington-will.jpg',
          title: 'Will of Roger Hooker (Names Wife Anne & Daughter Lucina Hooker) — Oct. 25, 1773 (Farmington, CT)',
          year: 1773,
          type: 'probate',
          citation: 'Farmington, Connecticut Probate Book, p. 165 (Ancestry Film 007627285, image 98; will dated Oct. 25, 1773)',
          notes: 'Names wife Anne Hooker (receiving household goods she brought & one cow) alongside daughter Lucina Hooker without stating Anne’s maiden surname or which wife bore Lucina.'
        }
      ],
      sources: [
        { label: 'Farmington, CT Probate Book p. 165 — Will of Roger Hooker (Oct. 25, 1773 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627285_00098' },
        { label: 'Edward Hooker, The Descendants of Rev. Thomas Hooker (1909)', url: 'https://archive.org/' },
        { label: 'Timothy Hopkins, The Kelloggs in the Old World and the New (1903)', url: 'https://archive.org/' }
      ],
      chartNotes: 'Roger Hooker’s will names wife Anne without stating her maiden name or explicitly assigning Lucina to her; keep anna-kellogg -> lucina-hooker as candidate-parent pending Farmington birth/baptism register.',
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
      status: 'verified',
      tagline: 'Weymouth ensign (1645–1680/81), small-causes commissioner & Suffolk landowner (1648–85)',
      summary:
        'Massachusetts Bay Colony Records document John Whitman across thirty-six years of public service in Weymouth: confirmed ensign of Weymouth’s militia and small-causes commissioner on May 14, 1645 (re-appointed 1646), allowed four shillings daily for a May 1654 journey to the Narragansetts, and honorably discharged from his long ensigncy on March 16, 1680/81 on grounds of age and illness (succeeded by Ephraim Hunt Jr.). Also documented in Suffolk Deeds (1648 Braintree sale, 1649 joint Weymouth grant with Elder Edward Bates, and March 31, 1685 sale to Samuel Torrey as "John Whitman Senior of Waymouth"). Proposed father of Harvard graduate Rev. Zachariah Whitman.',
      tidbits: [
        {
          title: '36-Year Weymouth Military Ensigncy (Confirmed May 14, 1645; Discharged Mar. 16, 1680/81)',
          text: 'Massachusetts Bay Records Vol. II (pp. 96–98) confirm John Whiteman/Whitman as Weymouth ensign and small-causes commissioner on May 14, 1645 (reconfirmed 1646, p. 167), and Vol. V (p. 306, Mar. 16, 1680/81) grants his request for discharge after long service on account of age and infirmity, appointing Ephraim Hunt Jr. in his place. (Note: colonial court orders do not state "first ensign" or church deacon title.)',
          confidence: 'verified'
        },
        {
          title: 'Massachusetts Bay Freeman (Mar. 13, 1638/39) & Weymouth/Braintree Suffolk Deeds (1648–85)',
          text: 'A matching John Whiteman took the freeman’s oath Mar. 13, 1638/39 (Records I p. 375), Weymouth VRs II pp. 218–219 list children Mary, Thomas, and Elizabeth of "Ensign Whitman" marrying 1656–57, and Suffolk Deeds III/I/XIII trace John Whitman of Weymouth from 1648 to 1685 (marking "W").',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/deacon-john-whitman-1645-weymouth-ensign.pdf',
          title: 'Massachusetts Bay Colony Records — John Whitman Confirmed Weymouth Ensign & Commissioner (May 14, 1645)',
          year: 1645,
          type: 'vital',
          citation: 'Records of the Governor and Company of the Massachusetts Bay, Vol. II (1853), pp. 96–98, 167 (Internet Archive)',
          notes: 'Confirms John Whiteman/Whitman as Weymouth ensign and small-causes commissioner (May 14, 1645 & 1646); does not assert "first ensign" or deacon office.'
        },
        {
          file: 'sources/deacon-john-whitman-1681-ensign-discharge.pdf',
          title: 'Massachusetts Bay Colony Records — Discharge of Weymouth Ensign John Whitman (Mar. 16, 1680/81)',
          year: 1681,
          type: 'vital',
          citation: 'Records of the Governor and Company of the Massachusetts Bay, Vol. V (1854), p. 306 (Mar. 16, 1680/81; Internet Archive)',
          notes: 'Discharges John Whitman, "long an ensign of Weymouth’s foot company," on grounds of age and illness, naming Ephraim Hunt Jr. successor.'
        }
      ],
      sources: [
        { label: 'Massachusetts Bay Colony Records Vol. II, pp. 96–98, 167 (1645–46 Weymouth Ensign, Internet Archive)', url: 'https://archive.org/download/cu31924091024582/cu31924091024582.pdf#page=117' },
        { label: 'Massachusetts Bay Colony Records Vol. V, p. 306 (Mar. 16, 1680/81 Discharge, Internet Archive)', url: 'https://archive.org/download/recordsofgoverno05mass/recordsofgoverno05mass.pdf#page=324' },
        { label: 'Suffolk Deeds I/III/XIII (1648, 1649 & 1685 Weymouth/Braintree Deeds, Internet Archive)', url: 'https://archive.org/download/suffolkdeeds10suff/suffolkdeeds10suff.pdf#page=491' },
        { label: 'Weymouth Vital Records Vol. II, pp. 218–219 (Ensign Whitman’s Children, Internet Archive)', url: 'https://archive.org/download/vitalrecordsofwe02weym/vitalrecordsofwe02weym.pdf#page=224' }
      ],
      chartNotes: '1645–1680/81 Massachusetts Bay records verify his Weymouth ensigncy and civil office; keep deacon-john-whitman-1602 -> zachariah-whitman-1644 as candidate-parent pending original 1685/1692 Suffolk probate will of Deacon John Whitman.',
    },

    {
      id: 'hon-john-hooker',
      name: 'Hon. John Hooker, Esq.',
      dates: 'Feb. 10/20, 1664/65 – 1745/46',
      birthYear: 1664,
      deathYear: 1745,
      birthPlace: 'Farmington, CT',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 10,
      status: 'verified',
      tagline: 'CT Superior Court Assistant Judge (1723–31), 6-session House Speaker, Assistant & son-in-law of Capt. John Stanly (1705/06 will)',
      summary:
        'Public Records of the Colony of Connecticut (Vols. IV–VII) directly verify Hon. John Hooker of Farmington across three decades: deputy and Hartford County Justice of the Peace (1701–02), House Clerk (1707, Oct. 1709, Oct. 1716), Speaker of the House for six sessions (Oct. 1713, May 1714, Oct. 1715, May & Oct. 1718, Oct. 1720), Colonial Assistant (from May 1723 through at least May 1732), and Assistant Judge of the Connecticut Superior Court annually from May 1723 through 1731 (correcting earlier "1724–32" dates — May 1732 named four other judges while John remained an Assistant!). Capt. John Stanly’s April 24, 1705 will (Hartford Probate p. 162) calls him "my Sonn in Law John Hooker" alongside daughter Abigail, and original 1724 Hartford file #3940 preserves both his and Abigail’s witness signatures ("John Hooker Senr", "Abigail Hooker Senr").',
      tidbits: [
        {
          title: 'Judicial Career Corrected: Superior Court Assistant Judge 1723–1731 & Six Speaker Sessions',
          text: 'CT Colony Records Vols. V–VII prove he presided as House Speaker for six distinct sessions (1713–20), was elected Colonial Assistant and appointed Superior Court Assistant Judge beginning May 1723 (predating the old 1724 claim!) and reappointed annually through 1731, while May 1732 lists him as Assistant only with four new Superior Court judges.',
          confidence: 'verified'
        },
        {
          title: 'Capt. John Stanly’s 1705/06 Will, 1724 Signatures & Farmington Barbour Index References (pp. 249–250)',
          text: 'Hartford Probate Register p. 162 (Apr. 24, 1705 will of Capt. John Stanly, d. Dec. 19, 1706) explicitly names "my Sonn in Law John Hooker" and daughter "Abiegail Hooker," and Hartford File #3940 (Apr. 24, 1724 will of Joseph North Sr.) preserves the original signatures "John Hooker Senr" and "Abigail Hooker Senr" (sworn Feb. 1730/31 before John Hooker, Assistant). Farmington Barbour p. 249 cites two Feb. 20, 1664/5 birth references favoring Feb. 20 over Hopkins’s Feb. 10 ("John, s. Samuell," LR1 p. 2; "John, [s. Rev. Samuel & Mary (d. Capt. Thomas WILLETT)]," LR3 p. 553 — compare original books before treating the two refs as independent or bracketed parentage as original), marriage to "Abigall STANLEY" Nov. 24, 1687 (LR1 p. 5, also citing son Roger b. Sept. 7, 1710 on p. 250 alongside two distinct younger Johns, sons of John), and death Feb. 21, 1745/6 aged 82 (LR7 p. 36; matching his Sept. 6, 1745 will proved Apr. 1, 1746).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/john-stanly-1706-will-hooker.jpg',
          thumb: 'sources/thumbs/john-stanly-1706-will-hooker.jpg',
          title: 'Will of Capt. John Stanly of Farmington (Names Son-in-Law John & Daughter Abigail Hooker) — 1705/1706',
          year: 1706,
          type: 'probate',
          citation: 'Hartford Probate Register Vol. VII, p. 162 (Ancestry Film 007627224, frame 113/114; will Apr. 24, 1705; d. Dec. 19, 1706)',
          notes: 'Capt. John Stanly explicitly names "my Sonn in Law John Hooker" and bequeaths 5 shillings apiece to daughters "Abiegail Hooker" and Elizabeth Wadsworth.'
        },
        {
          file: 'sources/john-abigail-hooker-1724-north-will.jpg',
          thumb: 'sources/thumbs/john-abigail-hooker-1724-north-will.jpg',
          title: 'Original Witness Signatures of John Hooker Senr & Abigail Hooker Senr (Joseph North Will) — Apr. 24, 1724',
          year: 1724,
          type: 'probate',
          citation: 'Hartford Probate File 3940 (Joseph North Sr., Farmington), Film 007627852, frame 188 (Apr. 24, 1724; Ancestry)',
          notes: 'Original autograph witness block at lower left: "John Hooker Senr", "Abigail Hooker Senr", and "Sarah Hooker" (sworn Feb. 1730/31 before John Hooker, Assistant).'
        }
      ],
      sources: [
        { label: 'Hartford Probate Register p. 162 — Will of Capt. John Stanly (1705–07 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627224_00114' },
        { label: 'Hartford Probate File 3940 — Autograph Signatures of John & Abigail Hooker Senr (1724 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627852_00187' },
        { label: 'Barbour Collection, Farmington p. 249 (LR1 pp. 2 & 5, LR3 p. 553, LR7 p. 36 — Birth, 1687 Marriage & 1745/6 Death Index via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1062/images/VBMDUSACT1634_0012-0259' },
        { label: 'Barbour Collection, Farmington p. 250 (LR1 p. 5 — Son Roger Hooker Sept. 7, 1710 Index via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1062/images/VBMDUSACT1634_0012-0260' },
        { label: 'Public Records of the Colony of Connecticut Vol. VI, pp. 367–375 (1723–25 Superior Court) & Vol. VII (1726–32)', url: 'https://archive.org/download/publicrecordsofc006conn/publicrecordsofc006conn.pdf#page=375' },
        { label: 'Public Records of the Colony of Connecticut Vols. V–VI (Six House Speaker Sessions, 1713–20)', url: 'https://archive.org/download/publicrecordsofc005conn/publicrecordsofc005conn.pdf#page=405' }
      ],
      chartNotes: 'Corrected Superior Court tenure to 1723–31 (May 1732 lists him as Assistant only) and preserved Old Style dual dates (Feb. 20, 1664/5 birth vs. Kellogg Feb. 10; Feb. 21, 1745/6 death age 82 on Barbour p. 249 / LR7 p. 36 matching Sept. 6, 1745 will proved Apr. 1, 1746). Inspect original LR1 pp. 2 & 5, LR3 p. 553, LR7 p. 36, and the 1698 & 1745 probate manuscripts before upgrading parent/child edges from candidate-parent (check bracketed parentage in Barbour LR3 p. 553).',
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
      status: 'verified',
      tagline: 'Proved daughter of Capt. John Stanly (1705/06 will) & wife of Hon. John Hooker (1724 autograph witness signature)',
      summary:
        'Capt. John Stanly of Farmington’s April 24, 1705 will (Hartford Probate Register p. 162; died Dec. 19, 1706) directly proves her parentage and marriage — naming "my Sonn in Law John Hooker" and leaving five shillings apiece to daughters "Abiegail Hooker" and Elizabeth Wadsworth. Nearly two decades later, original Hartford Probate File #3940 (April 24, 1724 will of Joseph North Sr. of Farmington) preserves her own autograph witness signature "Abigail Hooker Senr" right beside "John Hooker Senr" (sworn Feb. 17, 1730/31 before John Hooker, Assistant).',
      tidbits: [
        {
          title: 'Proved Daughter of Capt. John Stanly (1705/06 Will) & 1724 Autograph Signature',
          text: 'Hartford Probate Register p. 162 (Capt. John Stanly’s will, Apr. 24, 1705, inventory d. Dec. 19, 1706) proves "Abiegail Hooker" was his daughter and wife of John Hooker; Hartford File #3940 preserves her original 1724 signature "Abigail Hooker Senr" alongside "John Hooker Senr."',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/john-stanly-1706-will-hooker.jpg',
          thumb: 'sources/thumbs/john-stanly-1706-will-hooker.jpg',
          title: 'Will of Capt. John Stanly of Farmington (Names Son-in-Law John & Daughter Abigail Hooker) — 1705/1706',
          year: 1706,
          type: 'probate',
          citation: 'Hartford Probate Register Vol. VII, p. 162 (Ancestry Film 007627224, frame 113/114; will Apr. 24, 1705; d. Dec. 19, 1706)',
          notes: 'Proves "Abiegail Hooker" as daughter of Capt. John Stanly and wife of "my Sonn in Law John Hooker" (no maternal relationship to Stanly’s wife Sarah stated).'
        },
        {
          file: 'sources/john-abigail-hooker-1724-north-will.jpg',
          thumb: 'sources/thumbs/john-abigail-hooker-1724-north-will.jpg',
          title: 'Original Witness Signatures of John Hooker Senr & Abigail Hooker Senr (Joseph North Will) — Apr. 24, 1724',
          year: 1724,
          type: 'probate',
          citation: 'Hartford Probate File 3940 (Joseph North Sr., Farmington), Film 007627852, frame 188 (Apr. 24, 1724; Ancestry)',
          notes: 'Original witness signature "Abigail Hooker Senr" beside "John Hooker Senr" and "Sarah Hooker," sworn Feb. 17, 1730/31.'
        }
      ],
      sources: [
        { label: 'Hartford Probate Register p. 162 — Will of Capt. John Stanly (1705–07 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627224_00114' },
        { label: 'Hartford Probate File 3940 — Autograph Signatures of John & Abigail Hooker Senr (1724 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627852_00187' },
        { label: 'Barbour Collection, Farmington p. 249 (LR1 p. 5 — John Hooker m. Abigall Stanley, Nov. 24, 1687 Index via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1062/images/VBMDUSACT1634_0012-0259' }
      ],
      chartNotes: '1705/06 will of Capt. John Stanly and 1724 Joseph North will prove Abigail’s parentage and marriage to John Hooker Senr; Farmington Barbour p. 249 cites "John, m. Abigall STANLEY, Nov. 24, 1687" on LR1 p. 5 (same original book page cited for Roger, s. John, Sept. 7, 1710). Inspect original LR1 p. 5 before upgrading abigail-stanley -> roger-hooker from candidate-parent.',
    },

    // -----------------------------------------------------------------------
    // GENERATION 11 — HARVARD 1653 MINISTER & DAUGHTER OF NYC'S FIRST MAYOR (2 people)
    // -----------------------------------------------------------------------
    {
      id: 'rev-samuel-hooker',
      name: 'Rev. Samuel Hooker',
      dates: '1633/35 – Nov. 5/6, 1697',
      birthYear: 1633,
      deathYear: 1697,
      birthPlace: 'England / Massachusetts Bay',
      deathPlace: 'Farmington, CT',
      branch: 'rustin',
      generation: 11,
      status: 'verified',
      tagline: 'Proved son of Rev. Thomas Hooker (1647 will); Harvard ’53 Fellow, Sept. 22, 1658 Plymouth groom & Farmington minister',
      summary:
        'Directly proved as son of Hartford founder Rev. Thomas Hooker in Thomas’s July 7, 1647 will (CT Colony Records I pp. 498–502, devising conditional library bequests to "my son Samuell"). Harvard College Book I (Aug. 9, 1653) lists "Samuel Hooker" with the Latin designation Socius (Fellow), and Plymouth Colony BMD records (p. 21) directly record: "Mr Samuell Hooker married to Mis Mary Willett the 22cond of September, 1658." Served 36 years as Farmington’s minister and preached the 1693 Connecticut election sermon. Note two date conflicts preserved from primary records: birth 1633 vs. "1635" on his 1908 Farmington church marble tablet, and death Nov. 5, 1697 in Hartford Probate Vol. VI p. 58 (Manwaring I pp. 564–566, Apr. 13, 1698 heirs’ agreement naming widow Mary & sons Samuel, John, Nathaniel) vs. Nov. 6, 1697 in secondary sketches.',
      tidbits: [
        {
          title: 'Proved Son of Rev. Thomas Hooker (1647 Will) & Sept. 22, 1658 Plymouth Marriage to Mary Willett',
          text: 'Rev. Thomas Hooker’s July 7, 1647 will (CT Colony Records I pp. 498–502) explicitly names son "Samuell" (upgrading rev-thomas-hooker -> rev-samuel-hooker to verified parent), Harvard College Book I (Aug. 9, 1653) lists him as Socius (Fellow), and Plymouth Colony BMD p. 21 directly confirms his Sept. 22, 1658 wedding to Mis Mary Willett.',
          confidence: 'verified'
        },
        {
          title: 'Hartford Estate Abstract (Nov. 5 vs. Nov. 6, 1697) & 1908 Farmington Church Tablet',
          text: 'Manwaring’s Hartford Probate Digest (Vol. I pp. 564–566, abstracting Vol. VI p. 58) dates Rev. Samuel Hooker’s death to November 5, 1697 (conflicting with November 6 in secondary sketches) and records the April 13, 1698 heirs’ agreement naming widow Mary and sons Samuel, John, and Nathaniel (adjacent son Roger’s 1698 will names mother Mary and uncle Andrew Willett). The Mar. 4, 1908 Hartford Courant preserves the descendants’ marble church tablet ("Born in 1635" vs. 1633).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/rev-thomas-hooker-1647-will-inventory.pdf',
          title: 'Will (July 7, 1647) & Inventory (Apr. 21, 1649) of Rev. Thomas Hooker of Hartford',
          year: 1647,
          type: 'probate',
          citation: 'Public Records of the Colony of Connecticut, Vol. I (1850), pp. 498–502, entries 263–265 (CT General Assembly)',
          notes: 'Proves "my son Samuell" (conditional library bequest) alongside wife Susanna, eldest son John (NOT grandson Hon. John of Farmington!), and daughter Sarah.'
        },
        {
          file: 'sources/hooker-willett-1658-plymouth-marriage.pdf',
          title: 'Plymouth Colony BMD — Marriage of Mr. Samuell Hooker & Mis Mary Willett (Sept. 22, 1658)',
          year: 1658,
          type: 'marriage',
          citation: 'Records of the Colony of New Plymouth, Births, Marriages, and Deaths (1857), p. 21 (Mass. State Library)',
          notes: 'Directly records: "Mr Samuell Hooker married to Mis Mary Willett the 22cond of September, 1658" (neither father named).'
        },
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
        { label: 'Public Records of the Colony of Connecticut Vol. I, pp. 498–502 — Thomas Hooker 1647 Will & 1649 Inventory', url: 'https://cga.ct.gov/hco/books/The_Public_Records_of_the_Colony_of_Connecticut_1665.pdf#page=514' },
        { label: 'Plymouth Colony Records BMD p. 21 — Hooker–Willett Marriage (Sept. 22, 1658, Mass. State Library)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/f7573f85-93e1-4640-9778-c22014044fd7/content#page=35' },
        { label: 'Manwaring, Hartford Probate Digest Vol. I, pp. 564–566 (Nov. 5, 1697 Death & 1698 Heirs’ Agreement)', url: 'https://archive.org/download/digestofearlycon01manw/digestofearlycon01manw.pdf#page=602' },
        { label: 'Harvard College Book I (Aug. 9, 1653 — Samuel Hooker, Socius, Colonial Society of Mass.)', url: 'https://www.colonialsociety.org/node/595' },
        { label: 'CT Colony Records Vol. IV, pp. 63, 95, 350 (1693 Election Sermon) & 1908 Hartford Courant Tablet', url: 'https://archive.org/download/publicrecordsofc004conn/publicrecordsofc004conn.pdf#page=73' },
        { label: 'Hartford Courant — Marble Memorial to Rev. Samuel Hooker (Mar. 4, 1908, p. 6 via Newspapers.com)', url: 'https://www.newspapers.com/image/369447423/' },
        { label: 'Barbour Collection, Farmington p. 249 (LR1 p. 2 & LR3 p. 553 — Son John Hooker b. Feb. 20, 1664/5 Index via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1062/images/VBMDUSACT1634_0012-0259' }
      ],
      chartNotes: 'Thomas Hooker’s 1647 will proves rev-thomas-hooker -> rev-samuel-hooker (verified parent). Farmington Barbour p. 249 indexes son John’s Feb. 20, 1664/5 birth under LR1 p. 2 ("s. Samuell") and LR3 p. 553 ("[s. Rev. Samuel & Mary (d. Capt. Thomas WILLETT)]" — expanded parentage in brackets; inspect original LR1 p. 2 & LR3 p. 553 before treating as independent). Preserve Nov. 5 vs. Nov. 6, 1697 death conflict and keep rev-samuel-hooker -> hon-john-hooker as candidate-parent until original 1698 probate & LR1/LR3 manuscripts are inspected.',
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
      status: 'conflict',
      tagline: 'Plymouth bride of Rev. Samuel Hooker (Sept. 22, 1658); original 1712 Norwalk slate read "Mrs. Mary Buckingham, aged 77" (77 vs. 74 conflict)',
      summary:
        'Plymouth Colony BMD records (p. 21) verify "Mr Samuell Hooker married to Mis Mary Willett the 22cond of September, 1658." Secondary probate abstracts (Pope, Pioneers of Massachusetts p. 499) summarize Capt. Thomas Willett’s April 26, 1671 will (proved Aug. 12, 1674) as naming daughter Mary Hooker and son-in-law Samuel Hooker (original Plymouth manuscript still required for direct proof). Audit correction on Norwalk gravestone: Cmdr. Edward Hooker’s April 1887 eyewitness reading (NYGBR pp. 73–75) proves the original 1712 small blue slate read ONLY "Here lyes the body of Mrs. Mary Buckingham, aged 77 years. Died June ye 24, 1712" — creating an age conflict (77 vs. 74 for a Nov. 10, 1637 birth), while the monument naming Capt. Thomas Willett was erected by descendants in 1890, 178 years after her death!',
      tidbits: [
        {
          title: 'Gravestone Audit Correction: Original 1712 Slate Read "Aged 77" (1890 Monument Added Mayor Willett)',
          text: 'Correcting prior secondary summaries: Cmdr. Edward Hooker’s firsthand April 1887 NYGBR report (pp. 73–75) proves the original East Norwalk blue slate read solely "Mrs. Mary Buckingham, aged 77 years. Died June ye 24, 1712" (conflicting with age 74 implied by a Nov. 10, 1637 birth!). The Quincy granite monument inscribing "daughter of Capt. Thomas Willett, first Mayor of New York" was erected by descendants in 1890 (178 years later) and cannot serve as 1712 primary proof of parentage.',
          confidence: 'conflict'
        },
        {
          title: 'Sept. 22, 1658 Plymouth Marriage & 1671 Willett Probate Abstract (Original Pending)',
          text: 'Plymouth BMD p. 21 directly proves her Sept. 22, 1658 marriage to Rev. Samuel Hooker; Pope’s Pioneers of Massachusetts (p. 499) abstracts Thomas Willett’s Apr. 26, 1671 will (proved Aug. 12, 1674) as naming daughter Mary Hooker & son-in-law Samuel Hooker, and Manwaring I pp. 564–566 show widow Mary in Rev. Samuel Hooker’s 1698 estate (with son Roger’s 1698 will naming mother Mary and uncle Andrew Willett).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/hooker-willett-1658-plymouth-marriage.pdf',
          title: 'Plymouth Colony BMD — Marriage of Mr. Samuell Hooker & Mis Mary Willett (Sept. 22, 1658)',
          year: 1658,
          type: 'marriage',
          citation: 'Records of the Colony of New Plymouth, Births, Marriages, and Deaths (1857), p. 21 (Mass. State Library)',
          notes: 'Proves Sept. 22, 1658 marriage of Mr. Samuell Hooker and Mis Mary Willett in Plymouth Colony (no parents stated).'
        },
        {
          file: 'sources/mary-willett-1887-norwalk-slate-reading.pdf',
          title: 'Cmdr. Edward Hooker’s Eyewitness Reading of Original East Norwalk Slate — Apr. 1887 NYGBR',
          year: 1887,
          type: 'vital',
          citation: 'Edward Hooker, New York Genealogical and Biographical Record, Vol. XVIII No. 2 (April 1887), pp. 73–75 (Internet Archive)',
          notes: 'Firsthand reading before the 1890 replacement monument: "Here lyes the body of Mrs. Mary Buckingham, aged 77 years. Died June ye 24, 1712" (77 vs. 74 conflict with 1637 birth; names neither Hooker nor Willett).'
        }
      ],
      sources: [
        { label: 'Plymouth Colony Records BMD p. 21 — Hooker–Willett Marriage (Sept. 22, 1658, Mass. State Library)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/f7573f85-93e1-4640-9778-c22014044fd7/content#page=35' },
        { label: 'NYGBR Apr. 1887, pp. 73–75 — Eyewitness Reading of Original Norwalk Slate (Internet Archive)', url: 'https://archive.org/download/newyorkgenealogi1887gree/newyorkgenealogi1887gree.pdf#page=161' },
        { label: 'Charles H. Pope, Pioneers of Massachusetts p. 499 — 1671 Thomas Willett Will Abstract (Internet Archive)', url: 'https://archive.org/download/pioneersofmassac00pope/pioneersofmassac00pope.pdf#page=517' },
        { label: 'Magazine of New England History Vol. II (1892, pp. 111–113 — 1890 Descendant Replacement Monument)', url: 'https://archive.org/download/magazineofneweng03newp/magazineofneweng03newp.pdf#page=129' },
        { label: 'Manwaring, Hartford Probate Digest Vol. I, pp. 564–566 (Rev. Samuel Hooker 1698 Estate)', url: 'https://archive.org/download/digestofearlycon01manw/digestofearlycon01manw.pdf#page=602' },
        { label: 'Barbour Collection, Farmington p. 249 (LR3 p. 553 — Bracketed Editorial Parentage on Son John Hooker 1664/5 Birth Index via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1062/images/VBMDUSACT1634_0012-0259' }
      ],
      chartNotes: 'Original 1712 slate gave age 77 (conflicting with age 74 for Nov. 10, 1637 birth) and did NOT name Capt. Thomas Willett (added on the 1890 descendant monument); Farmington Barbour p. 249 cites "John, [s. Rev. Samuel & Mary (d. Capt. Thomas WILLETT)], b. Feb. 20, 1664/5" (LR3 p. 553), but expanded parentage sits in editorial brackets and requires inspecting original LR1 p. 2 & LR3 p. 553. Keep capt-thomas-willett/mary-browne -> mary-willett and mary-willett -> hon-john-hooker as candidate-parent until original 1671 & 1698 probate manuscripts are visually inspected.',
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
      status: 'verified',
      tagline: 'Co-founder of Hartford & "Father of Connecticut"; July 7, 1647 will proves son Rev. Samuel Hooker',
      summary:
        'Puritan theologian who co-founded Hartford and the Colony of Connecticut (1636); Henry Wolcott Jr.’s shorthand notes preserve his May 31, 1638 sermon on Deuteronomy 1:13 declaring that "the foundation of authority is laid, firstly, in the free consent of the people," and his c. autumn 1638 letter to Gov. John Winthrop defends rule by law. His will declared July 7, 1647 and April 21, 1649 estate inventory (£1,136 15s, including a £300 library — CT Colony Records I pp. 498–502) explicitly name wife Susanna, eldest son John (distinct from grandson Hon. John Hooker of Farmington!), son "Samuell" (conditional library bequest), and daughter Sarah — directly proving his paternity of Rev. Samuel Hooker.',
      tidbits: [
        {
          title: 'July 7, 1647 Will & Apr. 21, 1649 Estate Inventory (£1,136 15s; £300 Library) Prove Son Samuel',
          text: 'Public Records of the Colony of Connecticut Vol. I (pp. 498–502, entries 263–265) record Thomas Hooker’s July 7, 1647 will naming wife Susanna, eldest son John (do NOT conflate with Farmington grandson Hon. John Hooker!), son Samuell (conditional bequest of his library if Samuel enters the ministry), and daughter Sarah — upgrading rev-thomas-hooker -> rev-samuel-hooker to verified parent.',
          confidence: 'verified'
        },
        {
          title: 'May 31, 1638 Sermon Shorthand Notes (Wolcott), 1638 Winthrop Letter & 1949 Bronze Statue',
          text: 'Henry Wolcott Jr.’s shorthand abstracts (pp. 19–21) preserve his May 31, 1638 sermon ("free consent of the people") and Apr. 11, 1639 sermon (the link to the 1639 Fundamental Orders is editorial/historical consensus rather than an explicit self-attribution); the Aug. 8, 1949 Hartford Courant documents completion of the 8-foot bronze statue for Hartford’s Old State House.',
          confidence: 'verified'
        },
        {
          title: 'Surviving Winthrop Correspondence (1636–43) & London Printed Works (1638–48)',
          text: 'Massachusetts Historical Society’s Winthrop Papers Vols. III–IV preserve six printed letters between Hooker and the Winthrops: c. July 1636 to John Winthrop Jr. urging mutual plantation action on trade (autograph held at Yale Beinecke GEN MSS 274, Box 1 Folder 32); c. May 1637 urging retaliation in the Pequot War (explicitly noting casualty hearsay); July 1637 joint Hartford church letter to Gov. Winthrop (body identified by MHS editors as Hooker’s hand, W. 1. 156; co-signed Th: Hooker, Sam: Stone, Will. Goodwin); c. Oct. 1637 on Cambridge Synod scribe Mr. Higginson and weighing evidence; the c. Dec. 1638 constitutional exchange with Gov. Winthrop (missing its close; note archival citation variance between Mass. Archives Colonial II, 196–203 in 1944 vs. Colonial I in 1860); and his July 15, 1643 [printed 1642, endorsed rec’d 1643] Sea-Brooke letter praising the New England Confederation ("to leave both [peace and truth], as a Legacy to those that come after"). Four London volumes also survive via Internet Archive: The Soules Exaltation (1638), The Christians Two Chiefe Lessons (1640, dedication signed Z. S. / Zachariah Symmes), and The Soules Implantation (1640) — all printed "By T. H." and attributed to Hooker by the Short-Title Catalogue (handwritten title-page expansions are NOT autographs) — plus his posthumous A Survey of the Summe of Church-Discipline (1648, printed with John Cotton; Hooker’s preface declares "Truth is the Daughter of Time", while editor T. Goodwin’s separate epistle notes an earlier manuscript copy was lost at sea).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/rev-thomas-hooker-1636-winthrop-jr-letter.jpg',
          thumb: 'sources/thumbs/rev-thomas-hooker-1636-winthrop-jr-letter.jpg',
          title: 'Thomas Hooker to John Winthrop Jr. (p. 281, Trade & Mutual Action) — c. July 1636',
          year: 1636,
          type: 'vital',
          citation: 'Winthrop Papers Vol. III (MHS, 1943), pp. 280–281 (printed transcription from Yale Beinecke GEN MSS 274, box 1 folder 32)',
          notes: 'Printed close "T: Hooker" and John Winthrop Jr. endorsement "mr. Hooker 1636" (month editorial; printed transcription, not manuscript image).'
        },
        {
          file: 'sources/rev-thomas-hooker-1637-may-winthrop-letter.jpg',
          thumb: 'sources/thumbs/rev-thomas-hooker-1637-may-winthrop-letter.jpg',
          title: 'Thomas Hooker to Gov. John Winthrop (p. 407, Pequot War & Native Guides) — c. May 1637',
          year: 1637,
          type: 'vital',
          citation: 'Winthrop Papers Vol. III (MHS, 1943), pp. 407–408 (from Connecticut Historical Society original)',
          notes: 'Editorial dating; reports sending a company with Native guides after the Wethersfield attack (casualties on p. 408 are explicitly hearsay; printed transcription, not manuscript image).'
        },
        {
          file: 'sources/rev-thomas-hooker-1637-july-hartford-letter.jpg',
          thumb: 'sources/thumbs/rev-thomas-hooker-1637-july-hartford-letter.jpg',
          title: 'Hartford Church to Gov. John Winthrop (p. 520, Joint Cambridge Synod Letter) — July 1637',
          year: 1637,
          type: 'vital',
          citation: 'Winthrop Papers Vol. III (MHS, 1943), Addendum pp. 520–521 (ms. W. 1. 156)',
          notes: 'Joint church letter (p. 521 signed Th: Hooker, Sam: Stone, Will. Goodwin; day blank, year editorial); MHS editors identify the body handwriting as Thomas Hooker’s.'
        },
        {
          file: 'sources/rev-thomas-hooker-1637-oct-winthrop-letter.jpg',
          thumb: 'sources/thumbs/rev-thomas-hooker-1637-oct-winthrop-letter.jpg',
          title: 'Thomas Hooker to Gov. John Winthrop (p. 499, Synod Records & Counsel) — c. Oct. 1637',
          year: 1637,
          type: 'vital',
          citation: 'Winthrop Papers Vol. III (MHS, 1943), pp. 498–499 (ms. W. Au. 68)',
          notes: 'Discusses scribe Mr. Higginson’s delayed copying of Cambridge Synod records and advises Winthrop on weighing evidence; editorial dating, printed transcription.'
        },
        {
          file: 'sources/rev-thomas-hooker-1638-winthrop-exchange-p1.jpg',
          thumb: 'sources/thumbs/rev-thomas-hooker-1638-winthrop-exchange-p1.jpg',
          title: 'Hooker–Winthrop Constitutional Exchange (Opening p. 75 & Archival Note) — c. Dec. 1638',
          year: 1638,
          type: 'vital',
          citation: 'Winthrop Papers Vol. IV (MHS, 1944), pp. 53–54, 75–84, 99–100 (p. 75 = PDF p. 124)',
          notes: 'Opening of Hooker’s c. Dec. 1638 reply to Gov. Winthrop; fn. 2 cites Massachusetts Archives, Colonial II, 196–203 (contrast 1860 edition citing Colonial I).'
        },
        {
          file: 'sources/rev-thomas-hooker-1638-winthrop-exchange-end.jpg',
          thumb: 'sources/thumbs/rev-thomas-hooker-1638-winthrop-exchange-end.jpg',
          title: 'Hooker–Winthrop Constitutional Exchange (Closing p. 84, Missing Remainder) — c. Dec. 1638',
          year: 1638,
          type: 'vital',
          citation: 'Winthrop Papers Vol. IV (MHS, 1944), p. 84 (PDF p. 133)',
          notes: 'Preserves the end of Hooker’s surviving text and MHS editorial note that the closing lines, original date, and signature are missing ([Ca. December, 1638]).'
        },
        {
          file: 'sources/rev-thomas-hooker-1643-seabrooke-letter.jpg',
          thumb: 'sources/thumbs/rev-thomas-hooker-1643-seabrooke-letter.jpg',
          title: 'Thomas Hooker to Gov. John Winthrop from Sea-Brooke (p. 402, Confederation) — July 15, 1643',
          year: 1643,
          type: 'vital',
          citation: 'Winthrop Papers Vol. IV (MHS, 1944), pp. 401–402 (p. 402 = PDF p. 451)',
          notes: 'Praises Winthrop’s New England Confederation leadership; printed date reads "15th of the 5th mon: 1642 [1643]" while Winthrop’s endorsement records receipt "(5) 24, 1643."'
        },
        {
          file: 'sources/rev-thomas-hooker-1647-will-inventory.pdf',
          title: 'Will (July 7, 1647) & Inventory (Apr. 21, 1649) of Rev. Thomas Hooker of Hartford',
          year: 1647,
          type: 'probate',
          citation: 'Public Records of the Colony of Connecticut, Vol. I (1850), pp. 498–502, entries 263–265 (CT General Assembly)',
          notes: 'Declared July 7, 1647; names wife Susanna, eldest son John (not Hon. John of Farmington), son Samuell (conditional library bequest), and daughter Sarah; Apr. 21, 1649 inventory totals £1,136 15s (library £300).'
        },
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
        { label: 'Winthrop Papers Vol. III, pp. 280–281 — Hooker to John Winthrop Jr. (c. July 1636, Internet Archive)', url: 'https://archive.org/download/winthroppapersv3wint/page/n650.jpg' },
        { label: 'Yale Beinecke Library — Winthrop Family Papers GEN MSS 274, Box 1 Folder 32 (1636 Autograph Locator, p. 6)', url: 'https://ead-pdfs.library.yale.edu/651.pdf#page=6' },
        { label: 'Winthrop Papers Vol. III, pp. 407–408 — Hooker to Gov. John Winthrop (c. May 1637, Internet Archive)', url: 'https://archive.org/download/winthroppapersv3wint/page/n902.jpg' },
        { label: 'Winthrop Papers Vol. III, pp. 520–521 — Hartford Church Joint Letter to Winthrop (July 1637, Internet Archive)', url: 'https://archive.org/download/winthroppapersv3wint/page/n1128.jpg' },
        { label: 'Winthrop Papers Vol. III, pp. 498–499 — Hooker to Gov. John Winthrop (c. Oct. 1637, Internet Archive)', url: 'https://archive.org/download/winthroppapersv3wint/page/n1086.jpg' },
        { label: 'Winthrop Papers Vol. IV, p. 75 — Hooker–Winthrop Constitutional Exchange Opening (c. Dec. 1638, Internet Archive)', url: 'https://archive.org/download/winthroppapersvo0004comm/winthroppapersvo0004comm.pdf#page=124' },
        { label: 'Winthrop Papers Vol. IV, p. 84 — Hooker–Winthrop Exchange Closing / Missing Remainder (c. Dec. 1638, Internet Archive)', url: 'https://archive.org/download/winthroppapersvo0004comm/winthroppapersvo0004comm.pdf#page=133' },
        { label: 'Winthrop Papers Vol. IV, pp. 401–402 — Hooker to Winthrop from Sea-Brooke (July 15, 1643, Internet Archive)', url: 'https://archive.org/download/winthroppapersvo0004comm/winthroppapersvo0004comm.pdf#page=451' },
        { label: 'T. H. [Thomas Hooker], The Soules Exaltation (London, 1638; STC attribution, Internet Archive)', url: 'https://archive.org/download/soulesexaltation00hook/soulesexaltation00hook.pdf#page=5' },
        { label: 'T. H. [Thomas Hooker], The Christians Two Chiefe Lessons (London, 1640; Z. S. dedication, Internet Archive)', url: 'https://archive.org/download/christianstwochi00hook/christianstwochi00hook.pdf#page=7' },
        { label: 'T. H. [Thomas Hooker], The Soules Implantation into the Naturall Olive (London, 1640; STC attribution, Internet Archive)', url: 'https://archive.org/download/soulesimplantati00hook/soulesimplantati00hook.pdf#page=7' },
        { label: 'Thomas Hooker & John Cotton, A Survey of the Summe of Church-Discipline (London, 1648, Internet Archive)', url: 'https://archive.org/download/surveyofsummeofc00hook/surveyofsummeofc00hook.pdf#page=5' },
        { label: 'Public Records of the Colony of Connecticut Vol. I, pp. 498–502 — 1647 Will & 1649 Inventory', url: 'https://cga.ct.gov/hco/books/The_Public_Records_of_the_Colony_of_Connecticut_1665.pdf#page=514' },
        { label: 'Henry Wolcott Jr. Shorthand Notes — May 31, 1638 & Apr. 11, 1639 Sermons (Internet Archive)', url: 'https://archive.org/download/abstractsoftwose00hookrich/abstractsoftwose00hookrich.pdf#page=5' },
        { label: 'Thomas Hooker Reply to Gov. John Winthrop (c. 1638, CT Historical Society 1860, Internet Archive)', url: 'https://archive.org/download/revthomashookers00hookrich/revthomashookers00hookrich.pdf' },
        { label: 'Hartford Courant — Cast Statue of Thomas Hooker Finished (Aug. 8, 1949, p. 4 via Newspapers.com)', url: 'https://www.newspapers.com/image/370038224/' }
      ],
      chartNotes: 'Thomas Hooker’s July 7, 1647 will proves rev-thomas-hooker -> rev-samuel-hooker (upgraded to verified parent); do NOT merge his eldest son John (named in the 1647 will) with his later-born grandson Hon. John Hooker of Farmington. Preserve printed-transcription and editorial-dating caveats on the 1636–43 Winthrop Papers letters and STC initial ("T. H.") attribution on the 1638–40 London editions.',
      nextLookups: [
        'Yale Beinecke Library, GEN MSS 274 (Winthrop Family Papers), Series I, Box 1, Folder 32: inspect original autograph letter signed by Rev. Thomas Hooker to John Winthrop Jr. [1636]',
        'Massachusetts Archives, Colonial II, 196–203 (FamilySearch catalog 1055547): inspect original manuscript of Hooker’s c. Dec. 1638 letter to Gov. Winthrop (1860 introduction cited Colonial I)'
      ]
    },

    {
      id: 'capt-thomas-willett',
      name: 'Capt. Thomas Willett',
      dates: 'c. 1605/10 – Aug. 3/4, 1674',
      birthYear: 1605,
      deathYear: 1674,
      birthPlace: 'Barley, Hertfordshire, England',
      deathPlace: 'Swansea, Plymouth Colony',
      branch: 'rustin',
      generation: 12,
      status: 'verified',
      tagline: 'First English Mayor of New York City (1665 & 1667), Plymouth Captain (1647/48), married Mary Browne (July 6, 1636) & Swansey founder',
      summary:
        'Primary colonial records trace Capt. Thomas Willett across forty years: admitted freeman of Plymouth Jan. 1, 1633/34, married Mary Browne on July 6, 1636 (Plymouth Court Orders I p. 43; confirmed son-in-law in John Browne Sr.’s Apr. 7, 1662 will), approved Captain of New Plymouth’s military company Mar. 7, 1647/48, commissioned by Peter Stuyvesant for the Sept. 1650 Hartford boundary talks, appointed First English Mayor of New York City by Gov. Richard Nicolls on June 12, 1665 (installed June 14; served second term in 1667), and empowered to admit Swansey inhabitants Oct. 29, 1670. Note two date conflicts: his 1674 headstone copy (64th year / 1913 boulder "1610–1674") conflicts with c. 1605 birth, and Swansey clerk Nicholas Tanner’s burial return enters "Capt Thomas Willett, the 3 day of August, 1674" vs. "August ye 4" on the gravestone copy.',
      tidbits: [
        {
          title: 'July 6, 1636 Marriage to Mary Browne, 1665/1667 NYC Mayor Commissions & 1650 Stuyvesant Talks',
          text: 'Plymouth Court Orders verify his Jan. 1, 1633/34 freemanship, July 6, 1636 marriage to Mary Browne (p. 43), Mar. 7, 1647/48 military captaincy (II p. 121), Sept. 1650 Hartford Treaty service for Gov. Peter Stuyvesant (IX pp. 186–190), and Oct. 29, 1670 Swansey commission (V pp. 49–50). Fernow’s Records of New Amsterdam (Vol. V pp. 249–252; Vol. VI pp. 10–98) directly prove both NYC mayoral terms (June 12, 1665 – June 1666 & 1667). Note also Nov. 1, 1676 Plymouth Court Orders V p. 216 directing two years’ further service then release for Jethro, belonging to the estate of Capt. Willett’s successors.',
          confidence: 'verified'
        },
        {
          title: 'Aug. 3 vs. Aug. 4, 1674 Death/Burial Conflict & 1913 NYT Monument / City Hall Tablet',
          text: 'Swansey clerk Nicholas Tanner’s official return (Plymouth BMD p. 51) enters "Capt Thomas Willett, the 3 day of August, 1674" under burials, conflicting by one day with "August ye 4 in ye 64th year of his age, 1674" on the Little Neck slate headstone (illustrated alongside the 1913 Westerly granite boulder in the Oct. 19, 1913 New York Times; Nov. 17, 1913 NYT covers Henry Bacon’s City Hall tablet).',
          confidence: 'conflict'
        }
      ],
      documents: [
        {
          file: 'sources/willett-browne-1636-plymouth-marriage.pdf',
          title: 'Plymouth Colony Court Orders — Marriage of Thomas Willet & Mary Browne (July 6, 1636)',
          year: 1636,
          type: 'marriage',
          citation: 'Records of the Colony of New Plymouth, Court Orders Vol. I (1855), p. 43 (Mass. State Library)',
          notes: 'Directly records: "July 6 [1636]. Thomas Willet & Mary Browne were married" (no parents or children named).'
        },
        {
          file: 'sources/john-browne-1662-will-willett.pdf',
          title: 'Will of John Browne Sr. of Rehoboth (Names Daughter Mary, Wife of Thomas Willett) — Apr. 7, 1662',
          year: 1662,
          type: 'probate',
          citation: 'The Mayflower Descendant Vol. XVIII (1916), pp. 14, 18–19 (transcribing Plymouth Colony Wills Book 2 pt. 2 fol. 79b)',
          notes: 'Names "Mary my Daughter the wife of Thomas Willett" (codicil witnessed by Roger Williams; Plymouth Court endorsement calls him Captain Willett).'
        },
        {
          file: 'sources/capt-thomas-willett-1674-swansey-burial.pdf',
          title: 'Plymouth Colony BMD — Swansey Burial Return for Capt. Thomas Willett (Aug. 3, 1674)',
          year: 1674,
          type: 'vital',
          citation: 'Records of the Colony of New Plymouth, Births, Marriages, and Deaths (1857), p. 51 (Swansey return by Nicholas Tanner; Mass. State Library)',
          notes: 'Enters "Capt Thomas Willett, the 3 day of August, 1674" under Swansey burials — conflicting by one day with "August ye 4" on the gravestone copy.'
        },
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
        { label: 'Plymouth Colony Court Orders Vol. I, p. 43 — Willet–Browne Marriage (July 6, 1636, Mass. State Library)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/d73c9634-168a-40c8-ade2-7809c6f3041e/content#page=65' },
        { label: 'The Mayflower Descendant Vol. XVIII, pp. 14, 18–19 — John Browne Sr. 1662 Will (Sail 1620)', url: 'https://sail1620.org/images/downloads/The_Mayflower_Descendant_Quarterly_Magazine_of_Pilgrim_History_and_Genealogy___Massachusetts_Society_of_Mayflower_Descendants/the_mayflower_descendant___quarterly_magazine_vol_18_massachusetts_society__1915_.pdf#page=25' },
        { label: 'Plymouth Colony BMD p. 51 — Swansey Burial Return (Aug. 3, 1674, Mass. State Library)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/f7573f85-93e1-4640-9778-c22014044fd7/content#page=65' },
        { label: 'Records of New Amsterdam Vols. V & VI — First & Second NYC Mayoral Commissions (1665 & 1667, Internet Archive)', url: 'https://archive.org/download/recordsnewamste09ygoog/recordsnewamste09ygoog.pdf#page=258' },
        { label: 'Charles H. Pope, Pioneers of Massachusetts p. 499 — 1671 Will Abstract (Internet Archive)', url: 'https://archive.org/download/pioneersofmassac00pope/pioneersofmassac00pope.pdf#page=517' },
        { label: 'The New York Times — City Club Monument Unveiling (Oct. 19, 1913) & City Hall Tablet (Nov. 17, 1913)', url: 'https://www.newspapers.com/image/20327198/' }
      ],
      chartNotes: 'Preserve Aug. 3 vs. Aug. 4, 1674 Swansey/gravestone discrepancy and c. 1605 vs. 1610 (64th yr) birth discrepancy. Keep capt-thomas-willett -> mary-willett as candidate-parent until the original Apr. 26, 1671 Plymouth will manuscript (abstracted in Pope p. 499) is visually inspected.',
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
      status: 'verified',
      tagline: 'Married Capt. Thomas Willett at Plymouth (July 6, 1636); proved daughter of Plymouth Assistant John Browne Sr. (1662 will)',
      summary:
        'Plymouth Colony Court Orders Vol. I (p. 43) directly record her marriage: "July 6 [1636]. Thomas Willet & Mary Browne were married." Her father, Plymouth Colony Assistant John Browne Senior of Rehoboth, explicitly proves her parentage and marriage in his April 7, 1662 will (codicil witnessed by Roger Williams; exhibited Oct. 3, 1662; Plymouth Wills Book 2 pt. 2 fol. 79b, transcribed in Mayflower Descendant XVIII pp. 18–19), leaving "Mary my Daughter the wife of Thomas Willett" twelve pence yearly in old silver coin as a loving memorial — with an extraordinary Plymouth Court endorsement affirming she had shown him full dutiful respect. Later gravestone copies (Daggett 1894, pp. 54–55) record her death Jan. 8, 1669 [retain literal year pending O.S./N.S. review].',
      tidbits: [
        {
          title: 'July 6, 1636 Plymouth Marriage & John Browne Sr.’s 1662 Will (Codicil Witnessed by Roger Williams)',
          text: 'Plymouth Court Orders I p. 43 verify her July 6, 1636 marriage to Thomas Willett, and John Browne Sr.’s Apr. 7, 1662 will (codicil witnessed by Rhode Island founder Roger Williams!) explicitly names "Mary my Daughter the wife of Thomas Willett" alongside a Plymouth Court endorsement affirming her lifelong filial devotion.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/willett-browne-1636-plymouth-marriage.pdf',
          title: 'Plymouth Colony Court Orders — Marriage of Thomas Willet & Mary Browne (July 6, 1636)',
          year: 1636,
          type: 'marriage',
          citation: 'Records of the Colony of New Plymouth, Court Orders Vol. I (1855), p. 43 (Mass. State Library)',
          notes: 'Proves July 6, 1636 marriage of Thomas Willet and Mary Browne in Plymouth Colony.'
        },
        {
          file: 'sources/john-browne-1662-will-willett.pdf',
          title: 'Will of John Browne Sr. of Rehoboth (Names Daughter Mary, Wife of Thomas Willett) — Apr. 7, 1662',
          year: 1662,
          type: 'probate',
          citation: 'The Mayflower Descendant Vol. XVIII (1916), pp. 14, 18–19 (transcribing Plymouth Colony Wills Book 2 pt. 2 fol. 79b)',
          notes: 'Directly proves Mary is daughter of John Browne Sr. of Rehoboth and wife of Capt. Thomas Willett (codicil witnessed by Roger Williams; does not establish who mothered Mary Hooker).'
        }
      ],
      sources: [
        { label: 'Plymouth Colony Court Orders Vol. I, p. 43 — Willet–Browne Marriage (July 6, 1636, Mass. State Library)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/d73c9634-168a-40c8-ade2-7809c6f3041e/content#page=65' },
        { label: 'The Mayflower Descendant Vol. XVIII, pp. 14, 18–19 — John Browne Sr. 1662 Will (Sail 1620)', url: 'https://sail1620.org/images/downloads/The_Mayflower_Descendant_Quarterly_Magazine_of_Pilgrim_History_and_Genealogy___Massachusetts_Society_of_Mayflower_Descendants/the_mayflower_descendant___quarterly_magazine_vol_18_massachusetts_society__1915_.pdf#page=25' }
      ],
      chartNotes: '1636 Plymouth marriage and John Browne Sr.’s 1662 will verify her marriage and Browne parentage; keep mary-browne -> mary-willett as candidate-parent pending original Plymouth birth/probate proof naming Mary (Willett) Hooker.',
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
    { from: 'martha-ursula-cowling', to: 'seymour-h-powell', type: 'parent' },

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
    { from: 'catharine-lucina-cowles', to: 'frances-hooker-seeley', type: 'parent' },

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
    { from: 'timothy-cowles', to: 'catharine-lucina-cowles', type: 'parent' },
    { from: 'catherine-deming', to: 'catharine-lucina-cowles', type: 'candidate-parent' },

    // --- Gen 8 -> Gen 7 ---
    { from: 'deacon-john-whitman-1688', to: 'margaret-clark', type: 'spouse' },
    { from: 'deacon-john-whitman-1688', to: 'zachariah-whitman-ii', type: 'parent' },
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
    { from: 'roger-hooker', to: 'lucina-hooker', type: 'parent' },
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
    { from: 'rev-thomas-hooker', to: 'rev-samuel-hooker', type: 'parent' },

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
      year: '1723–31',
      sortYear: 1723,
      title: 'Hon. John Hooker Serves on the Connecticut Superior Court (1723–31)',
      text: 'Connecticut Colony Records Vols. V–VII verify Hon. John Hooker of Farmington serving six sessions as House Speaker (1713–20), Colonial Assistant (1723–32), and Assistant Judge of the Connecticut Superior Court annually from May 1723 through 1731.',
      branch: 'rustin',
      personIds: ['hon-john-hooker', 'abigail-stanley']
    },
    {
      id: 'tl-powell-kast-1774',
      year: '1772–81',
      sortYear: 1774,
      title: 'Dr. Philip Godfrid Kast’s “Sign of the Lion and Mortar” in Salem & Londonderry Estate (1781)',
      text: 'Salem colonial apothecary Dr. Philip Godfrid Kast issues his 1772 Essex Gazette notice (citing an unnamed brother in London) and 1774 Lion & Mortar trade card before relocating to Londonderry, NH, where widow Sally Kast and Dr. Thomas Kast administer his insolvent estate (#4740, Sept. 26, 1781 bond co-signed by Haverhill merchant James McHard).',
      branch: 'powell',
      personIds: ['philip-godfrid-kast', 'sarah-mchard', 'sarah-kast']
    },
    {
      id: 'tl-powell-revwar-1776',
      year: '1776–77',
      sortYear: 1776,
      title: 'Isaac Cowles at Saratoga (1777), Zachariah Whitman Alarm List (1776) & Lt. Isaac Dickerman',
      text: 'Revolutionary pension S.16089 documents Farmington’s Isaac Cowles fighting at Saratoga (Oct. 7, 1777) and witnessing Burgoyne’s surrender (Oct. 17); Capt. Benjamin Munroe’s Middlesex alarm list (ages 50–60, c. 1776) records Zachariah Whitman, while secondary CT rolls place 2nd Lt. Isaac Dickerman in Wadsworth’s Brigade (1776).',
      branch: 'rustin',
      personIds: ['isaac-cowles', 'isaac-dickerman', 'zachariah-whitman-ii']
    },
    {
      id: 'tl-powell-lowndes-1830',
      year: '1830–31',
      sortYear: 1830,
      title: 'Seymour Powell Serves as Lowndes County Circuit Clerk (1830) & Hayneville Commissioner (1831)',
      text: 'After marrying Martha U. Cowling in Columbia County, GA on Oct. 4, 1814, Seymour Powell serves as clerk on Lowndes County’s Aug. 17, 1830 circuit court venire, surety on a Nov. 15, 1830 guardianship bond (15 Ala. 690), and commissioner in the Dec. 15, 1831 Hayneville incorporation act (note: the Aug. 1831 town square deed extract does not name him).',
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
      year: '1858–59',
      sortYear: 1858,
      title: 'Rev. Raymond Hoyt Seeley Leads the American Chapel in Paris (1858–59)',
      text: 'NYU (1839, D.D. 1864) and Union Theological Seminary (1842) alumnus Rev. Raymond Hoyt Seeley sails aboard the Fulton in Feb. 1858 to serve as chaplain of the American Chapel in Paris until returning to the U.S. in Nov. 1859, before his Aug. 8, 1860 installation at North Congregational Church in Haverhill, MA.',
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
      title: 'Henry B. Rustin Illuminates Three Consecutive World’s Fairs (Omaha, Buffalo & St. Louis)',
      text: 'Omaha electrical engineer Henry B. Rustin serves as Superintendent of Machinery & Electricity at the 1898 Omaha Exposition (1903 report), Chief of Buffalo’s Mechanical & Electrical Bureau in 1901 (author of "The Exposition Illuminated" & Sept. 7 Electrical World rebuttal), and Chief Electrical & Mechanical Engineer of the 1904 St. Louis World’s Fair (AIEE Vol. XX & Authentic Guide).',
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
      title: 'Omaha Shooting, All Saints Funeral, Inquest & Acquittal of Charles Davis',
      text: 'Dr. Frederick Rustin dies Sept. 2 after a ~3 a.m. Farnam Street gunshot; buried at Forest Lawn Sept. 5 after All Saints Episcopal services (Rev. T. J. Mackay). Grace How Rustin testifies at the Sept. 8–9 inquest ("A man shot me") and Dec. 1–3 trial; Charles E. Davis is acquitted Dec. 10 after 13 hours deliberation as Grace takes her daughters to Haverhill, MA (Dec. 11 Bee).',
      branch: 'rustin',
      personIds: ['frederick-rustin', 'grace-frances-how', 'mary-wilkins-rustin', 'jennette-how-rustin']
    },
    {
      id: 'tl-powell-louisville-1910',
      year: '1910–12',
      sortYear: 1910,
      title: 'Louisville Jury Awards Grace Rustin $31,200 (Affirmed by KY Court of Appeals, 1912)',
      text: 'Following a Nov. 15, 1910 Louisville jury verdict awarding widow Grace H. Rustin $31,200 across the consolidated accident-insurance suits, the Kentucky Court of Appeals affirmed her judgment on Dec. 10, 1912 (151 Ky. 103; rehearing denied 152 Ky. 42, 1913).',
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
      title: 'Bishop Noble Cilley Powell: Dean of Washington National Cathedral & 9th Bishop of Maryland',
      text: 'Enumerated at 4500 Cathedral Ave. NW as Dean of Washington National Cathedral (1940 census), consecrated Bishop Coadjutor Oct. 17, 1941, and documented by the General Convention Registrar’s certificate (Nov. 5, 1943) and 1950 Baltimore census as 9th Episcopal Bishop of Maryland (1943–63).',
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
      year: '1967–69',
      sortYear: 1967,
      title: 'Dr. Thomas Hooker Powell Serves Two Volunteer Orthopedic Surgery Tours in South Vietnam',
      text: 'Princeton ’54 and Johns Hopkins M.D. (June 12, 1962) orthopedic surgeon Dr. Thomas Hooker Powell serves two two-month volunteer tours in South Vietnam under the AMA Volunteer Physicians for Viet Nam program (documented in the Nov. 7, 1967 Baltimore Sun and 1967–72 Maryland State Medical Journal notices, including an Apr. 9, 1969 MedChi plaque in Baltimore; MSMJ lists no specific hospital assignment).',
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
  // 4. STRUCTURED TYPED PRINT TRANSCRIPTS (170/170 POWELL, RUSTIN & MORRIS SCANS)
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
    },

    // --- OVERNIGHT PRIMARY AUDIT INGEST (78 SCANS: 55 JPEGs + 23 ARCHIVAL PDFs) ---
    'sources/seymour-powell-martha-cowling-1814-ga-marriage.jpg': {
      sourceUrl: 'https://vault.georgiaarchives.org/digital/collection/countyfilm/id/41562/',
      transcript: [
        '### COLUMBIA COUNTY, GEORGIA — MARRIAGE BOOK A (1806–1829), PAGE 80',
        'Repository: Georgia Archives, Columbia County Ordinary Court, GRG 1-5666/5667',
        'License Date: October 1, 1814 (A. Crawford, Clk.)',
        'Marriage Date: October 4, 1814',
        'Groom: Seymour Powell [no Jr. suffix stated]',
        'Bride: Martha U. [possibly W.] Cowling [middle name not expanded]',
        'Officiant: Drury Powell',
        'Registration Date: October 11, 1814 (A. Crawford, Clk.)',
        'Audit Note: Corrects the erroneous Oglethorpe County Oct. 1, 1814 assertion; recording county is Columbia County, GA, with no ceremony venue, parents, or children stated.'
      ].join('\n')
    },
    'sources/slaughter-cowling-1837-will-p1.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8799/images/005175961_00059',
      transcript: [
        '### LOWNDES COUNTY, ALABAMA — WILL BOOK, PAGES 63–64 (IMAGE 59)',
        'Testator: Slaughter Cowling (signed by mark)',
        'Will Date: July 23, 1837 [refutes Ancestry July 22 index]',
        'Daughter & Executrix: "my beloved daughter Martha U Powell" [initial U. not expanded]',
        'Seven Children Named: Seymour H. Powell, William F. Powell, James [H.?] Powell, Clementine M. Powell, Josiah W. Powell, Caroline M. Powell, and Rebecca E. Howard',
        'Co-Executors: Daughter Martha U. Powell, "my grandson Seymour H Powell," and Joseph H. Howard',
        'Estate Provisions: Estate kept together four years (or until Martha remarries), then divided into eight equal shares; third clause enumerates 35 named enslaved people',
        'Evidentiary Scope: Register copy proving Seymour H. Powell’s mother (Martha U. Powell) and maternal grandfather without naming Seymour H.’s father or expanding U.'
      ].join('\n')
    },
    'sources/slaughter-cowling-1838-will-proof.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8799/images/005175961_00059',
      transcript: [
        '### LOWNDES COUNTY, ALABAMA — WILL BOOK, PAGES 64–65 (IMAGE 60)',
        'Testator: Slaughter Cowling (codicil, proof, and recording)',
        'Codicil Assets: References Camden County, Georgia grants on the Satilla River',
        'Witness Proof: Subscribing witness C. T. Oliver proved execution February 5, 1838',
        'Clerk Recording: Recorded March 14, 1838 by Clerk John Varner',
        'Executors Named: Martha U. Powell, Seymour H. Powell, and Joseph H. Howard',
        'Audit Note: Confirms July 23, 1837 will date, Feb. 5, 1838 proof, and Mar. 14, 1838 recording; does not establish Slaughter Cowling’s exact death day.'
      ].join('\n')
    },
    'sources/martha-u-powell-1835-horse-receipt.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8799/images/007736899_02547',
      transcript: [
        '### LOWNDESBORO, ALABAMA — RECEIPT IN SEYMOUR POWELL ESTATE JACKET (FRAME 2547)',
        'Collection: Lowndes County, AL Estate Files, Film 007736899, frame 2547 (Seymour Powell jacket)',
        'Date & Place: November 26, 1835 — Lowndesboro, Alabama',
        'Payer: Martha U. Powell',
        'Amount & Item: $160 received for two sorrel horses (three and four years old last spring)',
        'Audit Note: Slip names NO deceased person, death date, or probate proceeding — refuting Ancestry’s "petition papers" / 1835 death inference while independently confirming initial U.'
      ].join('\n')
    },
    'sources/caroline-powell-1847-whitman-voucher.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8799/images/007736899_02879',
      transcript: [
        '### LOWNDES COUNTY, ALABAMA — SEYMOUR POWELL ESTATE JACKET VOUCHER (FRAME 2879)',
        'Account Holder: Miss Caroline M. Powell (1846 merchandise account)',
        'Merchant Firm: Whitman & Tatum (books, paper, shoes, calico — $15.39)',
        'Payment & Guardian: Paid January 1847 via J. H. Howard, Guardian [compare executor Joseph H. Howard & Caroline M. Powell, child of Martha U. Powell, in Slaughter Cowling’s 1837 will]',
        'Receipt Signature: Signed J. K. Whitman',
        'Audit Note: Voucher names neither parent directly and does not expand J. K. Whitman’s initials; keep strictly separate from misfiled 1843 James Powell estate accounts (frames 3118–3121).'
      ].join('\n')
    },
    'sources/seymour-powell-jr-1849-al-supreme-court.jpg': {
      sourceUrl: 'https://digital.archives.alabama.gov/iiif/2/supreme_court:6659/full/full/0/default.jpg',
      transcript: [
        '### ALABAMA SUPREME COURT — TURNER & WIFE v. ESSELMAN (CASE 2674, PAGE 4)',
        'Repository: Alabama Dept. of Archives & History, File SC00082, January Term 1849, manuscript p. 4',
        'Printed Report: 15 Ala. 690 (January Term 1849)',
        'Second Plea: Identifies "one Seymour Powell, since deceased" as surety on the November 15, 1830 Lowndes County guardianship bond ($800; Hugh P. Caffey guardian of Theodosia Ann Reddick)',
        'Evidentiary Scope: Proves an adult Seymour Powell executed a 1830 Lowndes bond and died before Jan. 1849 — separating him from Seymour H. Powell (b. 1817) — without stating suffix, death date, or kinship.'
      ].join('\n')
    },
    'sources/seymour-powell-sr-1816-oglethorpe-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8635/images/007702317_01056',
      transcript: [
        '### OGLETHORPE COUNTY, GEORGIA — WILL OF SEYMOUR POWELL SR. (PAGE 4, CLAUSE 8)',
        'Estate Packet: Georgia Film 007702317, image 1056 (pp. 2–9 inspected: will, codicil, probate, inventory)',
        'Testator & Wife: Seymour Powell senior; wife Elizabeth (life/widowhood estate in 300-acre home tract)',
        'Will & Probate Dates: Will dated May 24, 1816 (per p. 5 codicil altering bequest of two enslaved boys between Thomas & Drury); proved June 15, 1818 by scrivener Thos. W. Cobb (who swore he wrote the will & codicil at testator’s request); appraised June 30, 1818',
        'Clause 8 Bequest: Devises to "my beloved son Seymour Powell" (or heirs) the 300-acre home tract after wife’s death or remarriage, named enslaved people (incl. Jane & children), and a 69-gallon still; Clause 10 divides remainder into four parts',
        'Other Sons & Alabama Return: Names Thomas, Edward W. (do not expand W.), Drury, and Hudson Powell; separate frame 1063 return values $2,105.17 of Alabama Territory property (incl. Nov. 16, 1817 Drury Powell note) under bracketed names "Thos Powell" & "Sey. Powell"',
        'Audit Note: Body is in scrivener Thos. W. Cobb’s hand (not a verified autograph of Seymour Sr.); frame 1063 establishes neither executors’ residence nor autographs and does not trace son Seymour to Columbia Co. or Lowndes Co.'
      ].join('\n')
    },
    'sources/sarah-kast-whitman-1863-gravestone.jpg': {
      sourceUrl: 'https://jparkes.github.io/smtc-website/AlabamaCemeteriesWeb/MadisonCounty/WhitmanCem/WhitmanCemListing.html',
      transcript: [
        '### WHITMAN CEMETERY — NEW MARKET, MADISON COUNTY, ALABAMA (IMAGE 9643)',
        'Marker Subject: Sarah K. Whitman',
        '### VERBATIM INSCRIPTION',
        '> "Sarah K. Whitman / Born in Salem Mass April 3, 1772 and died at New market Ala. May 6, 1863."',
        'Audit Note: Exact Salem birthplace and Apr. 3, 1772 birth date match Salem Vital Records p. 480 for Sarah, daughter of Philip Godfrid & Sally Kast; stone carves middle initial K. only and names no husband, parents, or children.'
      ].join('\n')
    },
    'sources/deacon-john-whitman-1772-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9069/images/007553818_00895',
      transcript: [
        '### MIDDLESEX COUNTY, MASSACHUSETTS — WILL OF JOHN WHITMAN OF STOW (FILE 24574)',
        'Document: Original signed will (image 000896 / p. 3 of 5-page probate packet)',
        'Dates & Bond: Will dated October 15, 1767; proved September 8, 1772 before S. Danforth (£400 bond by son/executor Dr. Charles Whitman & Henry Gardner)',
        'Son Zechariah Named: Leaves "my Son Zechariah Whitman" half of his pine land easterly of Boons Pond, the bed & proper furniture in the westerly front room, the looking glass, desk, and large table in that room, one [line-back?] cow, half the sheep, and a pair of two-year-old steers',
        'Other Heirs: Ten children of deceased son John (incl. a separate Daniel, distinct from Zechariah’s 1765 son!), son Jacob, daughter Lucy Harris, and youngest son/sole executor Charles Whitman',
        '### INTERLINED EMANCIPATION CLAUSE (VERBATIM)',
        '> "I likewise herby direct & order that my Negro servant named Boston be supported by my sd Son Charles Whitman both in Sickness & Health Suitable, the sd Negro to be free and at liberty after my Death."',
        'Signature & Witnesses: Signed John Whitman (beside dark seal); witnessed by Henry Gardner, Silas Jewel[l?], and Benjamin Munroe (not yet proved identical to the 1776 captain)',
        'Audit Caveat: Proves paternity of Zechariah Whitman (no signature of Zechariah or mention of Elizabeth); testamentary order directing Boston’s freedom does NOT by itself prove whether freedom was carried out after John’s death.'
      ].join('\n')
    },
    'sources/philip-godfrid-kast-1781-probate-bond.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8996/images/007129595_00430',
      transcript: [
        '### ROCKINGHAM COUNTY, NEW HAMPSHIRE — PROBATE FILE 4740 (ADMINISTRATION BOND)',
        'Date & Penalty: September 26, 1781 — £2,000 administration bond (Film 007129595, frame 431)',
        'Decedent: Philip Godfrid Kast, physician, late of Londonderry, deceased intestate',
        'Administrators: Sally Kast (widow of Londonderry) and Thomas Kast (physician of Boston)',
        'Co-Sureties: John Calfe of Hampstead and fourth signer James McHard of Haverhill, Merchant (bond assigns administration solely to Sally & Thomas)',
        'Companion Packet: Frame 429 Haverhill furnishings list (signed Tho: Kast then Sally Kast); Nov. 17, 1784 sworn account (£215 8s 7d incl. £30 widow allowance, two unnamed children under 7, N.B. noting two lots sold for taxes & mill charges); Jan. 1784 / frame 446 claims listing James McHard (£65 10s, share £8 0s 11¾d) separately from creditor Dr. Philip Godfrid Kast (£477 10s 6d, share £58 12s 8¾d)',
        'Audit Note: Three signatures by Sally Kast plus Haverhill merchant James McHard’s bond & creditor entries strongly link her to Haverhill, while proving neither her maiden surname, exact kinship to McHard, nor authorship of the body/note text.'
      ].join('\n')
    },
    'sources/philip-godfrid-kast-1774-trade-card.jpg': {
      sourceUrl: 'https://www.readex.com/sites/default/files/Readex/newsletters/The%20Readex%20Report/April2011/images/kast.jpg',
      transcript: [
        '### SALEM, MASSACHUSETTS — PHILIP GODFRID KAST APOTHECARY TRADE CARD (c. 1774)',
        'Shop Sign: At the Sign of the Lion and Mortar, Salem, Massachusetts',
        'Proprietor: Philip Godfrid Kast, Apothecary',
        'Goods Advertised: Drugs, medicines, and apothecary wares imported from London',
        'Audit Note: Dated c. 1774 by Readex reproduction; documents Salem shop and imports without stating age, family, or prior Boston apprenticeship.'
      ].join('\n')
    },
    'sources/philip-godfrid-kast-1772-essex-gazette.jpg': {
      sourceUrl: 'https://adverts250project.org/wp-content/uploads/2022/06/Jun-9-1772-Essex-Gazette.jpg',
      transcript: [
        '### THE ESSEX GAZETTE (SALEM, MA) — JUNE 9, 1772 ADVERTISEMENT',
        'Advertiser: P. G. Kast (Philip Godfrid Kast), Sign of the Lion & Mortar, Salem',
        'Ipswich Agent: Medicines also sold by Joseph Gowen in Ipswich',
        'Brother in London: N.B. signed P. G. Kast notes his unnamed brother resides in London and purchases the drugs for cash',
        'Audit Note: Reproduced by The Adverts 250 Project; brother’s given name is unstated and no formal partnership is proved.'
      ].join('\n')
    },
    'sources/roger-hooker-1773-farmington-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627285_00098',
      transcript: [
        '### FARMINGTON, CONNECTICUT — PROBATE BOOK PAGE 165 (WILL OF ROGER HOOKER)',
        'Document: Recorded register copy (Ancestry Film 007627285, image 98; File 1513)',
        'Testator & Will Date: Roger Hooker of Farmington — October 25, 1773',
        'Wife Named: "my loving wife Anne Hooker" (household goods she brought and one cow)',
        'Sons Named: Thomas H., Elnathan, and Roger Hooker Jr.',
        'Daughters Named: Sarah Levett, Mercy, and Lucina Hooker [bottom line of p. 165; Cynthia continues on p. 166]',
        'Audit Note: Clerk’s register clarifies "Lucina Hooker" (phonetic "[Sinah?]" in loose original), proving Roger Hooker’s paternity without stating Anne’s maiden name or Lucina’s mother.'
      ].join('\n')
    },
    'sources/roger-hooker-1774-farmington-probate.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627285_00099',
      transcript: [
        '### FARMINGTON, CONNECTICUT — PROBATE BOOK PAGES 166–167 (WILL ORDER & INVENTORY)',
        'Document: Continuation of Roger Hooker’s Oct. 25, 1773 will (Ancestry Film 007627285, image 99)',
        'Daughters’ Bequests: Mercy, Lucina, and Cynthia each to receive £25 within one year after reaching age eighteen',
        'Executors & Witnesses: Sons Elnathan and Roger appointed executors; witnessed by Solomon Whitman, Samuel Smith, and Seth Norton',
        'Court Approval & Inventory: Unequivocally proved and inventoried December 15, 1774 (£158 10s 4d), resolving the ambiguous 1775 endorsement on the loose packet.'
      ].join('\n')
    },
    'sources/john-stanly-1706-will-hooker.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627224_00114',
      transcript: [
        '### HARTFORD PROBATE REGISTER — WILL OF CAPT. JOHN STANLY (PAGE 162)',
        'Document: Hartford Probate Register Vol. VII, pp. 161–163 (Film 007627224, frame 113/114)',
        'Testator & Dates: Capt. John Stanly of Farmington; will dated April 24, 1705; inventory dates death December 19, 1706 (taken Jan. 13, 1706/07)',
        'Wife Named: Sarah Stanly [no explicit statement that Sarah mothered Abigail]',
        'Hooker Bequest: Names "my Sonn in Law John Hooker" and gives daughters "Abiegail Hooker" and Elizabeth Wadsworth five shillings apiece',
        'Evidentiary Scope: Proves Abigail Hooker’s paternity (Capt. John Stanly) and marriage to John Hooker.'
      ].join('\n')
    },
    'sources/john-abigail-hooker-1724-north-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9049/images/007627852_00187',
      transcript: [
        '### HARTFORD PROBATE FILE 3940 — JOSEPH NORTH SR. WILL (FARMINGTON, 1724)',
        'Document: Original signed will of Joseph North Sr. (Film 007627852, frame 188)',
        'Will Date: April 24, 1724',
        'Autograph Witness Block: Signed at lower left "John Hooker Senr", "Abigail Hooker Senr", and "Sarah Hooker"',
        'Witness Oaths (Frame 189): Mrs. Abigail Hooker sworn February 17, 1730/31 before John Hooker, Assistant; John Hooker Esq. sworn February 23, 1730/31 before Wm. Wadsworth',
        'Audit Note: Preserves original signatures of both John and Abigail Hooker styled Senior; does not state kinship among the three witnesses.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1968-md-death-cert.jpg': {
      sourceUrl: 'https://archive.org/download/reclaim-the-records-baltimore-city-death-certificates-msa-ce-502-000388-523/Reclaim_The_Records_-_Baltimore_City_Death_Certificates_-_msa_ce502_000493/page/n126.jpg',
      transcript: [
        '### MARYLAND STATE DEPARTMENT OF HEALTH — BALTIMORE CITY DEATH CERTIFICATE EXTRACT',
        'Source: Maryland State Archives, MSA CE502-493, image n126 (privacy-masked extract; zero SSN visible)',
        'Decedent: Rev. Noble C. Powell (Male, White, Married; Spouse: Mary Rustin)',
        'Date of Death: November 28, 1968 (Age 77)',
        'Place of Death: Church Home and Hospital, Baltimore City, Maryland',
        'Usual Residence: 5903 Charlesmead Road, Baltimore, Maryland',
        'Date of Birth: October 27, 1891 — Birthplace: Alabama',
        'Occupation: Retired Bishop, Episcopal Diocese of Maryland',
        'Parents Named: Father Benjamin Powell; Mother Mary Whitman',
        'Informant: Philip N. Powell (son)',
        'Burial: Druid Ridge Cemetery, Pikesville, Maryland'
      ].join('\n')
    },
    'sources/noble-powell-1940-dc-census.jpg': {
      sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/dc/district-of-columbia-county/ed/1-254/m-t0627-00561-00635.jpg',
      transcript: [
        '### SIXTEENTH CENSUS OF THE UNITED STATES — WASHINGTON, D.C. (APRIL 5, 1940)',
        'Location: 4500 Cathedral Avenue NW, ED 1-254, sheet 5A, lines 26–30',
        'Head: Noble C. Powell, 48, Alabama, Dean at National Cathedral (resided Baltimore 1935)',
        'Wife (Informant): Mary Powell, 39, Nebraska',
        'Sons: Philip Powell [indexed Towell], 10, Virginia; Thomas Powell, 7, Maryland',
        'Audit Note: First primary federal schedule documenting his Washington National Cathedral deanship and confirming Baltimore residence in 1935.'
      ].join('\n')
    },
    'sources/philip-noble-powell-1948-andover-yearbook.jpg': {
      sourceUrl: 'https://archive.org/download/potpourri00unse_55/potpourri00unse_55.pdf#page=84',
      transcript: [
        '### PHILLIPS ACADEMY, ANDOVER — THE 1948 POT POURRI (SENIOR BIOGRAPHIES, PAGE 80)',
        'Subject: Philip Noble Powell ("Phil") — Baltimore, Maryland (with senior portrait)',
        'Reported Birth: January 12, 1930 — Charlottesville, Va.',
        'Activities: Glee Club, J.V. Football, J.V. Lacrosse',
        'College Line: Prints "Princeton" (planned destination only — does not prove attendance or graduation; later earned Johns Hopkins B.S.E. June 14, 1960)'
      ].join('\n')
    },
    'sources/owen-morris-1950-richmond-census.jpg': {
      sourceUrl: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Virginia/43290879-Virginia-028019/43290879-Virginia-028019-0009.jpg',
      transcript: [
        '### SEVENTEENTH CENSUS OF THE UNITED STATES — RICHMOND, VIRGINIA (1950)',
        'Location: 2118 Stuart Avenue, ED 119-253, sheet 8, household 101, lines 15–19',
        'Head: Owen Morris Sr., 45, Tennessee — District Manager, Fiber glass Corp.',
        'Wife: Priscilla S. Morris [index erroneously says Davis], 43, Virginia',
        'Children: Margaret G. Morris (18, Virginia), Owen Morris Jr. (14, Virginia), and Katharine S. Morris (Georgia)',
        'Audit Note: Original sheet clearly reads Morris and matches the 2118 Stuart Ave. address on Owen Sr.’s 1960 and Priscilla’s 1978 death certificates.'
      ].join('\n')
    },
    'sources/basil-spalding-1930-richmond-census.jpg': {
      sourceUrl: 'https://archive.org/download/15thcensus2477unit/page/n209.jpg',
      transcript: [
        '### FIFTEENTH CENSUS OF THE UNITED STATES — RICHMOND, VIRGINIA (APRIL 4, 1930)',
        'Location: 1108 Grove Avenue, ED 116-33, sheet 5B, household 57, lines 84–88 ($22,500 home)',
        'Head: Basil D. Spalding, 64, Maryland — Physician, Specialist',
        'Wife: Margaret Spalding, 51, Virginia',
        'Children: Priscilla M. Spalding (23, single, VA, attending school), Mary H. (19, VA), and Basil D. Jr. (13, VA)',
        'Audit Note: Captured two months before Priscilla’s June 7, 1930 wedding reception at 1108 Grove Avenue.'
      ].join('\n')
    },
    'sources/margaret-cannon-spalding-1940-richmond-census.jpg': {
      sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/va/richmond-city-county/ed/118-151/m-t0627-04324-00541.jpg',
      transcript: [
        '### SIXTEENTH CENSUS OF THE UNITED STATES — RICHMOND, VIRGINIA (APRIL 22, 1940)',
        'Location: 329 North Harrison Street, ED 118-151, sheet 9B, lines 74–79 ($75 rent)',
        'Head: Margaret C. [indexed G.] Spaulding, 59, widowed, Virginia',
        'Relatives Present: Daughter Margaret S. & son-in-law J. Harold Osterman, grandson, brother Thomas B. Cannon, and sister Elizabeth Christian',
        'Audit Note: Age 59 differs by 2–3 years from c. 1878 birth implied by 1910–30 censuses and 1943 obituary (age 65).'
      ].join('\n')
    },
    'sources/basil-d-spalding-1934-va-death-cert.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9278/images/43004_172028008151_0103-00169',
      transcript: [
        '### COMMONWEALTH OF VIRGINIA — CERTIFICATE OF DEATH (#3103 / LOCAL 412)',
        'Decedent: Basil Dennis Spalding (Physician; Husband of Margaret Cannon)',
        'Date of Death: February 17, 1934 at 11:30 p.m. — 1108 Grove Avenue, Richmond, Va.',
        'Date of Birth: August 23, 1863 — Charles County, Maryland (Age: 70 yrs 5 mos 24 days)',
        'Parents Named: Basil D. Spalding and Sarah Ann P. Moore (both Charles County, Md.)',
        'Cause of Death: Myocardial degeneration with bundle branch block',
        'Informant: Dr. H. C. Spalding (son, Memorial Hospital)',
        'Burial: February 19, 1934 — Hollywood Cemetery, Richmond, Va.',
        'Audit Note: Birth year 1863 conflicts with 1864 printed in 1906–23 American Medical Directories.'
      ].join('\n')
    },
    'sources/thomas-owen-morris-jr-1930-tn-death-cert.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2376/images/33113_257937-02486',
      transcript: [
        '### TENNESSEE STATE DEPARTMENT OF HEALTH — CERTIFICATE OF DEATH (#22464 / LOCAL 2284)',
        'Decedent: Thomas Owen Morris Jr. (Widower of Mrs. Addie G. Morris; Merchandise Broker)',
        'Date of Death: October 10, 1930 at 11:20 p.m. — 605 Demonbreun St., Nashville, Davidson Co., TN',
        'Date of Birth: August 2, 1871 — Tennessee (Age: 59 yrs 2 mos 8 days)',
        'Parents Named: Thomas O. Morris and Mary Snow (both born Tennessee)',
        'Cause of Death: Angina pectoris',
        'Informant: Glenn Morris (son, 605 Demonbreun St.)',
        'Burial: October 13, 1930 — Mount Olivet Cemetery, Nashville, TN'
      ].join('\n')
    },
    'sources/morris-glenn-1901-banner-wedding.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/603723896/',
      transcript: [
        '### NASHVILLE BANNER — THURSDAY, MAY 30, 1901, PAGE 5 (SOCIETY)',
        'Heading: Morris–Glenn',
        'Wedding Date: Wednesday evening, May 29, 1901 at 7:00 p.m.',
        'Couple: Miss Addie Glenn and Thomas O. Morris Jr.',
        'Venue & Officiant: Residence of Dr. Frank Glenn on West Broad Street, Nashville; officiated by Dr. W. M. Anderson',
        'Plans: Departed for Cincinnati; planned to reside with the groom’s parents on Demonbreun Street'
      ].join('\n')
    },
    'sources/mary-ann-morris-1930-nashville-census.jpg': {
      sourceUrl: 'https://archive.org/download/15thcensus2239unit/page/n1040.jpg',
      transcript: [
        '### FIFTEENTH CENSUS OF THE UNITED STATES — NASHVILLE, TENNESSEE (APRIL 3, 1930)',
        'Location: 605 Demonbreun Street, Ward 7, ED 19-22, sheet 2A, household 54, lines 47–50',
        'Head: Mary Morris, 83, widowed, Tennessee',
        'Son: Thomas Morris [Jr.], 58, widowed, Tennessee — Fruit Broker (own account)',
        'Additional Household: Son [K. J. / E. L.], niece, and boarder on continuation',
        'Audit Note: Captured six months before Thomas O. Morris Jr.’s October 10, 1930 death.'
      ].join('\n')
    },
    'sources/thomas-owen-morris-sr-1924-tn-death-cert.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2376/images/33113_257858-00890',
      transcript: [
        '### TENNESSEE STATE DEPARTMENT OF HEALTH — CERTIFICATE OF DEATH (#2398)',
        'Jurisdiction: Davidson County, Reg. Dist. 21901, File #2398',
        'Decedent: Thomas Owen Morris (Married; Justice of the Peace; Age 79)',
        'Date of Death: November 8, 1924 — 605 Demonbreun St., Nashville, TN',
        'Date of Birth: August 2, 1845 [year overtyped/duplicated on form — cross-check against earlier record]',
        'Parents Named: Henry Morris and Cornelie Wills (both born Tennessee)',
        'Cause of Death: Angina pectoris (physician noted called over the telephone)',
        'Informant: Miss Kittie Morris (daughter, 605 Demonbreun St.)',
        'Burial: November 9, 1924 — Mount Olivet Cemetery, Nashville, TN'
      ].join('\n')
    },
    'sources/mary-ann-morris-1934-tn-death-cert.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2376/images/33113_257983-02511',
      transcript: [
        '### TENNESSEE STATE DEPARTMENT OF HEALTH — CERTIFICATE OF DEATH (#5000 / LOCAL 757)',
        'Decedent: Mary Snow Morris (Widow of T. O. Morris)',
        'Date of Death: March 28, 1934 — 605 Demonbreun St., Nashville, Davidson Co., TN',
        'Date of Birth: February 5, 1847 — Tennessee (Age: 87 yrs 1 mo 23 days)',
        'Parents Named: Father Anthony Snow (birthplace blank); Mother Katherine Stratton (Tennessee)',
        'Cause of Death: Cerebral hemorrhage (arteriosclerosis and hypertension)',
        'Informant: E. L. Morris (son, Madison, TN)',
        'Burial: March 30, 1934 — Mount Olivet Cemetery, Nashville, TN',
        'Audit Note: Certificate records "Mary Snow Morris" without middle name "Ann."'
      ].join('\n')
    },
    'sources/thomas-owen-morris-sr-1907-mayor-portrait.jpg': {
      sourceUrl: 'https://archive.org/download/officialsouvenir00tenn/page/n96.jpg',
      transcript: [
        '### TENNESSEE STATE FAIR OFFICIAL SOUVENIR (1907) — PAGE 95',
        'Section: "Nashville — Queen City of the South"',
        'Portrait Caption: "Mayor T. O. Morris"',
        'Audit Note: Contemporary photographic portrait of Thomas Owen Morris Sr. during his 1905–1907 term as Mayor of Nashville.'
      ].join('\n')
    },
    'sources/seymour-h-powell-1880-lowndesboro-census-p6.jpg': {
      sourceUrl: 'https://archive.org/download/10thcensus0020unit/page/n820.jpg',
      transcript: [
        '### TENTH CENSUS OF THE UNITED STATES — LOWNDESBORO, ALABAMA (JUNE 2, 1880, PAGE 6)',
        'Location: Village of Lowndesboro, Lowndes County, AL, ED 111, p. 6, lines 46–50 (continues to p. 7)',
        'Head: Seymour Powell, 63, farmer, born Georgia',
        'Wife: Josephine Powell, 48, keeping house, born Alabama',
        'Children on Page 6: William (26), Kate (24), and Sallie (22), all born Alabama',
        'Continuation Note: Household spans reel boundary directly onto p. 7 line 1 ("Shelley", 20, son, farming).'
      ].join('\n')
    },
    'sources/seymour-h-powell-1867-al-voter-reg.jpg': {
      sourceUrl: 'https://digital.archives.alabama.gov/iiif/2/voter1867:3717/full/full/0/default.jpg',
      transcript: [
        '### ALABAMA 1867 VOTER REGISTRATION — LOWNDES COUNTY, VOLUME 1, PAGE 44',
        'Repository: Alabama Dept. of Archives & History, Index 115515, image 3717',
        'Entry: S. H. Powell — Precinct 2, White, registered June 27, 1867 (Oath Book B, p. 88)',
        'Nearby Kin on Page: Wm. F. Powell and J. W. Powell appear on the same Lowndes County page',
        'Audit Note: Register confirms Lowndes residence and initials S. H. Powell without supplying full given name, age, or kinship.'
      ].join('\n')
    },
    'sources/benjamin-shelley-powell-1920-al-census.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/6061/images/4294325-00995',
      transcript: [
        '### FOURTEENTH CENSUS OF THE UNITED STATES — LOWNDESBORO, ALABAMA (1920)',
        'Location: Lowndesboro, Lowndes County, AL, ED 117, sheet 7B, lines 82–86',
        'Head: Shelly B. [Benjamin Shelley] Powell, 62, Alabama — General Farm Manager',
        'Wife: Mamie Powell, 62, Alabama (reports father born Georgia vs. Virginia in 1880 & 1910)',
        'Children: Daughters Louise (23) and Josephine (21), both born Alabama',
        'Boarder: Cavis [Davis] Cilly, 66'
      ].join('\n')
    },
    'sources/powell-whitman-1891-alabama-baptist-wedding.jpg': {
      sourceUrl: 'https://library.samford.edu/digitallibrary/tab/1891/1891010801rc.pdf#page=2',
      transcript: [
        '### THE ALABAMA BAPTIST (MONTGOMERY, AL) — JANUARY 8, 1891, PAGE 2, COL. 6',
        'Collection: Samford University Digital Library (Vol. 18, No. 2)',
        '### VERBATIM NOTICE',
        '> "POWELL—WHITMAN.—In the Baptist church, Lowndesboro, Ala., Dec. 18, 1890, by Rev. G. S. Anderson, Mr. B. S. Powell and Miss Mamie I. Whitman."',
        'Audit Note: Supplies Mamie’s middle initial "I." and prints officiant as Rev. G. S. Anderson (vs. "G. L. Anderson" in Lowndes Marriage Book p. 393).'
      ].join('\n')
    },
    'sources/mary-whitman-1880-lowndesboro-census.jpg': {
      sourceUrl: 'https://archive.org/download/10thcensus0021unit/page/n4.jpg',
      transcript: [
        '### TENTH CENSUS OF THE UNITED STATES — LOWNDESBORO, ALABAMA (1880, PAGE 8)',
        'Location: Village of Lowndesboro, Lowndes County, AL, ED 111, p. 8, lines 33–38',
        'Head & Wife: Philip Cilley (physician) and wife Sarah [formerly Sarah K. Whitman]',
        'Sister-in-Law: Mary Whitman, 22, single, born Alabama (father born Virginia, mother born South Carolina)',
        'Audit Note: Directly bridges 1860 Whitman child M. B. (3) and 1910 Mamie W. Powell (matching Virginia/South Carolina parental birthplaces).'
      ].join('\n')
    },
    'sources/mary-whitman-powell-1930-al-census.jpg': {
      sourceUrl: 'https://archive.org/download/15thcensus36usce/page/n552.jpg',
      transcript: [
        '### FIFTEENTH CENSUS OF THE UNITED STATES — LOWNDESBORO, ALABAMA (1930)',
        'Location: Lowndesboro, Lowndes County, AL, ED 43-19, sheet 13B, lines 87–89',
        'Head: Mamie Powell, 72, widowed (first married age 32; owned home $3,000), born Alabama',
        'Daughter: Josephine Powell, 31, single, born Alabama',
        'Household Member: Davis Cilly, 75, entered as stepsister'
      ].join('\n')
    },
    'sources/mary-whitman-powell-1940-al-census.jpg': {
      sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/al/lowndes-county/ed/43-20/m-t0627-00054-00545.jpg',
      transcript: [
        '### SIXTEENTH CENSUS OF THE UNITED STATES — LOWNDESBORO, ALABAMA (1940)',
        'Location: Lowndesboro, Lowndes County, AL, ED 43-20, sheet 2A, lines 8–9',
        'Head (Informant): Mamie W. Powell, 82, widowed, born Alabama (owned home $2,500)',
        'Niece: Louise C. Cilly, 70, widowed, born Alabama'
      ].join('\n')
    },
    'sources/george-calvin-how-1880-haverhill-census.jpg': {
      sourceUrl: 'https://archive.org/download/10thcensus0529unit/page/n479.jpg',
      transcript: [
        '### TENTH CENSUS OF THE UNITED STATES — HAVERHILL, MASSACHUSETTS (JUNE 15, 1880)',
        'Location: Ward 1, Haverhill, Essex County, MA, ED 182, p. 53, family 315, 82 Main St., lines 2–5',
        'Head: George Howe [How], 34, Massachusetts — Shoe Manufacturer',
        'Wife: Frances Howe [How], 33, born Connecticut',
        'Daughters: Grace F. (8, MA) and Jennett[e] (2, MA — distinct generation from granddaughter Jennette How Rustin)'
      ].join('\n')
    },
    'sources/george-calvin-how-1880-haverhill-directory.jpg': {
      sourceUrl: 'https://archive.org/download/greenoughsdirect1880unse/page/n564.jpg',
      transcript: [
        '### GREENOUGH’S HAVERHILL CITY DIRECTORY (1880) — PAGE 260',
        'Business Heading: Shoe Manufacturers',
        'Listing: How, George C. — Kimball Block, Washington Street, Haverhill, Mass.',
        'Audit Note: Complements alphabetical p. 104 entry giving George C. How’s residence at 82 Main Street.'
      ].join('\n')
    },
    'sources/how-seeley-1868-ma-marriage.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139170-00189',
      transcript: [
        '### MASSACHUSETTS MARRIAGE REGISTER — HAVERHILL (1868, PAGE 189, ENTRY 122)',
        'Marriage Date: October 14, 1868 — Haverhill, Essex County, Massachusetts',
        'Groom: George C. How, 22, shoe manufacturer, born Haverhill (parents: Moses & Harriet N. How)',
        'Bride: Frances H. Seeley, 22, birthplace written "Farmington NH" [clerical error for CT] (parents: Raymond H. & Catharine L. Seeley)',
        'Officiant: Rev. R. H. Seeley [bride’s father]',
        'Evidentiary Scope: Proves George’s parents (Moses & Harriet N. How) and Frances’s mother (Catharine L. Seeley); age 22 favors 1846 birth over 1847.'
      ].join('\n')
    },
    'sources/george-calvin-how-1912-ma-death-cert.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b132141-00357',
      transcript: [
        '### MASSACHUSETTS VITAL RECORDS — HAVERHILL DEATH CERTIFICATE #702 (1912, P. 357)',
        'Decedent: George C. How (Married; Shoe Manufacturer; 82 Main St., Haverhill)',
        'Date of Death: December 14, 1912',
        'Date of Birth: July 13, 1846 [last digit partially obscured by rule; stated age 65y 11m 7d conflicts by ~1 yr with July 13, 1846 birth]',
        'Parents Named: Moses How (Methuen, MA) and Harriet Gale (Haverhill, MA)',
        'Cause of Death: Heart disease, chronic myocarditis, cardiac asthenia',
        'Informant: Mrs. George C. How (wife)',
        'Burial: December 17, 1912 — Linwood Cemetery, Haverhill, MA'
      ].join('\n')
    },
    'sources/frances-hooker-seeley-1913-ma-death-cert.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b132251-00362',
      transcript: [
        '### MASSACHUSETTS VITAL RECORDS — HAVERHILL DEATH CERTIFICATE #3 (1913, P. 362)',
        'Decedent: Frances Seeley How (Widow of George Calvin How; 82 Main St., Haverhill)',
        'Date of Death: January 1, 1913 at 9:30 a.m.',
        'Reported Birth (cert.): August 31, 1847, "Farrington, Conn." (age 65y 4m) [conflicts with Aug. 31, 1846 in 1850/1900 censuses & 1865 sketch]',
        'Parents Entered: Raymond H. Seeley (Norwalk, CT) and "Catherine C. Coles" of "Farrington" [clerical for Catharine L. Cowles of Farmington]',
        'Cause of Death: Arteriosclerosis with chronic myocarditis',
        'Informant: Miss Caroline T. How',
        'Burial: January 4, 1913 — Linwood Cemetery, Haverhill, MA'
      ].join('\n')
    },
    'sources/raymond-hoyt-seeley-1850-springfield-census.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8054/images/4199348_00098',
      transcript: [
        '### SEVENTH CENSUS OF THE UNITED STATES — SPRINGFIELD, MASSACHUSETTS (AUGUST 8, 1850)',
        'Location: Springfield, Hampden County, MA, dwelling 666, family 762, lines 5–8',
        'Head: Raymond H. Seeley, 38, Congregational Clergyman ($10,000 real estate), born Connecticut',
        'Household: Catharine Seeley (33, CT), Jenett D. [female child, 6, CT], and Frances H. Seeley (4, CT)',
        'Audit Note: Frances H. age 4 in Aug. 1850 supports August 1846 birth over 1847 on her 1913 death certificate.'
      ].join('\n')
    },
    'sources/catharine-lucina-cowles-1854-ma-death-cert.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_B139047-00237',
      transcript: [
        '### MASSACHUSETTS VITAL RECORDS — SPRINGFIELD DEATH REGISTER #40 (1854, P. 237)',
        'Decedent: Catharin L. Seeley [misindexed "Catharin L Suley, Southwick"]',
        'Date & Place of Death: May 19, 1854 — Springfield, Hampden County, Massachusetts',
        'Age & Birthplace: Age 37 — born Farmington, Ct.',
        'Parent Named: Timothy Cowles [proves paternity of Maj. Timothy Cowles]',
        'Cause of Death: Child Birth',
        'Audit Note: Directly upgrades Timothy Cowles -> Catharine Lucina Cowles to verified parent and reveals childbirth cause of death.'
      ].join('\n')
    },
    'sources/raymond-hoyt-seeley-1885-ma-death-cert.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b139326-00219',
      transcript: [
        '### MASSACHUSETTS VITAL RECORDS — HAVERHILL DEATH REGISTER #268 (1885, P. 219)',
        'Decedent: Raymond Hoyt Seeley (Married; Minister; Recorded Sept. 9, 1885)',
        'Date & Place of Death: September 7, 1885 — Haverhill, Essex County, Massachusetts',
        'Age & Birthplace: 73 years, 6 months, 19 days — born Norwalk, Conn.',
        'Cause of Death: Cerebral Anaemia',
        'Parents Named: Rufus Seeley (born New York) and Nancy R. Seeley (born Norwalk)',
        'Audit Note: Corrects "Mary" printed in the Sept. 8, 1885 Boston Evening Transcript; agrees with Seeley’s 1865 Essex North sketch naming Nancy (Raymond).'
      ].join('\n')
    },
    'sources/charles-bradley-rustin-1900-omaha-census-1a.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7602/images/4119887_00341',
      transcript: [
        '### TWELFTH CENSUS OF THE UNITED STATES — OMAHA WARD 9, NEBRASKA (JUNE 1, 1900, SHEET 1A)',
        'Location: 205 South 37th Street, Omaha Ward 9, Douglas County, NE, ED 96, sheet 1A, line 50 (dwelling/family 9)',
        'Head: Chas. B. Rustin — born March 1836, age 64, married 41 years, born Vermont',
        'Occupation: Broker / Cap’t’list [Capitalist]',
        'Continuation Note: Wife Mary W., sons Frederick & Henry, daughter-in-law Grace, and granddaughter Jennette follow on Sheet 1B (enumeration does not prove physical presence in Omaha on June 1 while en route to Nome).'
      ].join('\n')
    },
    'sources/charles-bradley-rustin-1860-sioux-city-census.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7667/images/4230555_00451',
      transcript: [
        '### EIGHTH CENSUS OF THE UNITED STATES — SIOUX CITY, IOWA (JUNE 6, 1860, PAGE 9)',
        'Location: Sioux City, Woodbury County, Iowa, p. 9, dwelling 99, family 80, lines 27–28',
        'Entries: C. B. Rustin (24, farmer, born Vermont) and Mary Rustin (24, born Ohio, $75 personal estate)',
        'Marriage Column: Both marked married within the census year (1859–60)',
        'Audit Note: Directly follows Gilbert and Sarah Rustin on p. 8; corroborates 41-year marriage count in 1900 and Feb. 1836 birth year for Mary.'
      ].join('\n')
    },
    'sources/sarah-louise-dickerman-1860-sioux-city-census.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7667/images/4230555_00450',
      transcript: [
        '### EIGHTH CENSUS OF THE UNITED STATES — SIOUX CITY, IOWA (JUNE 6, 1860, PAGE 8)',
        'Location: Sioux City, Woodbury County, Iowa, p. 8, dwelling 89, family 71, lines 33–37',
        'Head: Gilbert Rustin, 26, farmer, born Vermont (with Harriet, Charles, and Dwight)',
        'Mother Entry: Sarah Rustin, entered age 52, born Vermont ($2,000 personal estate)',
        'Audit Note: Entered age 52 conflicts by 6 years with age 58 expected from Dec. 3, 1801 birth; C. B. & Mary Rustin appear on the following page.'
      ].join('\n')
    },
    'sources/charles-bradley-rustin-1850-mt-holly-census.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8054/images/4206190_00731',
      transcript: [
        '### SEVENTH CENSUS OF THE UNITED STATES — MOUNT HOLLY, VERMONT (SEPTEMBER 7, 1850)',
        'Location: Mount Holly, Rutland County, Vermont, dwelling 1087, family 1110, lines 40–42',
        'Household Head: Orlando B. Dickerman (54, farmer, $2,500 real estate) and female age 54',
        'Youth Enumerated: Charles Rustin, age 15, born Vermont, attended school',
        'Audit Note: Strong surname/locality evidence bridging Charles Rustin to the Rutland County Dickerman family (age 15 is ~1 yr older than Mar. 1836; no relationship column in 1850).'
      ].join('\n')
    },
    'sources/grace-rustin-1920-albemarle-census.jpg': {
      sourceUrl: 'https://archive.org/download/14thcensusofpopu1878unit/page/n35.jpg',
      transcript: [
        '### FOURTEENTH CENSUS OF THE UNITED STATES — ALBEMARLE COUNTY, VIRGINIA (1920)',
        'Location: Charlottesville Magisterial District, Albemarle County, VA, ED 2, sheet 3A, lines 7–9',
        'Host Household: Cousin Russell Bradford (all three Rustin women enumerated as lodgers)',
        'Lodgers: Grace H. Rustin (43, widowed, MA), Jeanette Rustin (22, single, entered born NE), and Mary Rustin [indexed Rastin] (20, single, NE)',
        'Audit Note: Documents arrival in Charlottesville by 1920; Jeanette’s NE birthplace conflicts with CT in 1900/1930/1940/1985 and Mary’s age 20 is ~2 yrs high for Mar. 1901.'
      ].join('\n')
    },
    'sources/grace-rustin-1930-albemarle-census.jpg': {
      sourceUrl: 'https://archive.org/download/15thcensus2434unit/page/n24.jpg',
      transcript: [
        '### FIFTEENTH CENSUS OF THE UNITED STATES — ALBEMARLE COUNTY, VIRGINIA (APRIL 19, 1930)',
        'Location: Charlottesville District (Meadowbrook Hills), Albemarle County, VA, ED 2-1, sheet 11B, family 240, lines 89–92',
        'Head: Grace H. Rustin, 58, widow, Massachusetts (owns $25,000 home)',
        'Daughter: Jennette Rustin, 30, single, born Connecticut',
        'Additional Household: Widowed aunt Janet Hale (83) and cook'
      ].join('\n')
    },
    'sources/grace-rustin-1940-charlottesville-census.jpg': {
      sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/va/charlottesville-city-county/ed/104-8/m-t0627-04305-00667.jpg',
      transcript: [
        '### SIXTEENTH CENSUS OF THE UNITED STATES — CHARLOTTESVILLE, VIRGINIA (APRIL 30, 1940)',
        'Location: Charlottesville, Virginia, ED 104-8, sheet 61A, lines 26–28',
        'Head: Grace H. Rustin, 68, widowed, Massachusetts (owned home $10,000; same house in 1935)',
        'Daughter (Informant): Jennette Rustin, 40, single, born Connecticut — office secretary (36 hrs/wk; same house in 1935)'
      ].join('\n')
    },
    'sources/timothy-cowles-1830-farmington-census.jpg': {
      sourceUrl: 'https://archive.org/download/populationsc18300007unit/page/n563.jpg',
      transcript: [
        '### FIFTH CENSUS OF THE UNITED STATES — FARMINGTON, CONNECTICUT (1830, SHEET 299)',
        'Location: Farmington, Hartford County, CT, M19 roll 7, sheet 299, household 17 (between Gad Cowles and Selah Porter)',
        'Head: Timothy Cowles',
        'Household Tally: 7 total persons, including 1 male aged 40–49 and 1 female aged 40–49',
        'Audit Note: Left sheet only; other six household members are unnamed.'
      ].join('\n')
    },
    'sources/isaac-cowles-1832-rev-pension-saratoga.jpg': {
      sourceUrl: 'https://www.fold3.com/file/12680964',
      transcript: [
        '### U.S. REVOLUTIONARY WAR PENSION FILE S.16089 — ISAAC COWLES (1832 DECLARATION, PAGE 4)',
        'Applicant & Residence: Isaac Cowles of Farmington, Hartford County, Connecticut',
        'Bible Birth Record: Interrogatories 1–2 cite family Bible giving birth July 31, 1756 [conflicts with secondary July 29, 1756]',
        'Saratoga Service: Recounts march to Saratoga, fighting in the October 7, 1777 battle, and witnessing Gen. Burgoyne’s surrender on October 17, 1777',
        'Pension Rating & Death: Rated private at $20.88/year (p. 2); Treasury notice (p. 28) confirms death June 5, 1837 and arrears paid to unnamed children.'
      ].join('\n')
    },
    'sources/isaac-cowles-1835-cass-protest.jpg': {
      sourceUrl: 'https://www.fold3.com/file/12680964',
      transcript: [
        '### U.S. REVOLUTIONARY WAR PENSION FILE S.16089 — PROTEST TO SEC. LEWIS CASS (PAGE 25)',
        'Date & Addressee: August 6, 1835 — Autograph letter from Isaac Cowles (age 79) to Secretary of War Lewis Cass',
        'Physical Detail: Notes letter was written by himself "free of glasses" at age 79',
        'Commissions Itemized: 4th Sergeant (1776), Lieutenant (May 19, 1785), Captain (Jan. 13, 1789), Major (May 17, 1793), Lt. Col. Commandant 15th CT Regt. (May 27, 1796), and War of 1812 Capt./Lt. Col. (Jan./June 1813)',
        'Audit Note: Proves his Lt. Col. rank was a postwar Connecticut militia commission (1796), NOT a Revolutionary War colonelcy.'
      ].join('\n')
    },
    'sources/bob-loomis-1964-navy-register.jpg': {
      sourceUrl: 'https://archive.org/details/registerofcommis1964wash/page/n271',
      transcript: [
        '### U.S. NAVY REGISTER OF COMMISSIONED & WARRANT OFFICERS (JANUARY 1, 1964, LEAF N271)',
        'Officer: Robert Charles Loomis Jr.',
        'Rank & Date of Rank: Lieutenant (Unrestricted Line), date of rank December 1, 1963',
        'Designator: 1105 (Naval Reserve unrestricted line officer; augmented to Regular Navy 1100 between Jan. 1964 and Jan. 1, 1965 per the 1965 register)',
        'Privacy Note: Pre-cropped extract showing heading and officer name/rank line only (zero service number or SSN).'
      ].join('\n')
    },
    'sources/salem-kast-1772-births.pdf': {
      sourceUrl: 'https://archive.org/download/vitalrecordsofsa01sale/vitalrecordsofsa01sale.pdf#page=483',
      transcript: [
        '### VITAL RECORDS OF SALEM, MASSACHUSETTS — VOL. I, PAGES 479–480 (KAST BIRTHS)',
        'Entry for Sarah: "Sarah, d. Philip Godfrid and Sally, Apr. 3, 1772."',
        'Related 1770 Entries: Margaret McHard Kast (birth) and Elisabeth McHard Kast (baptism)',
        'Audit Note: Matches Sarah K. Whitman’s New Market, AL gravestone birth date verbatim; mother’s maiden name is not stated directly in this register.'
      ].join('\n')
    },
    'sources/kast-mchard-1770-haverhill-marriages.pdf': {
      sourceUrl: 'https://archive.org/download/vitalrecordsofha02have/vitalrecordsofha02have.pdf#page=101',
      transcript: [
        '### VITAL RECORDS OF HAVERHILL, MASSACHUSETTS — VOL. II, PAGES 95–96, 186, 210',
        '1764 Marriage: Sarah McHard married George Duncan of Boston, January 21, 1764',
        '1770 Marriage License: January 22, 1770 license (P.R.71) for Philip Godfrid Kast (Salem physician, age 31) and Sarah Duncan (age 29)',
        'Audit Note: License alone does not explicitly equate Sarah Duncan with the 1764 bride Sarah McHard (compare James McHard’s 1781 bond co-surety signature and 1770 Salem McHard middle names).'
      ].join('\n')
    },
    'sources/stow-whitman-1765-births.pdf': {
      sourceUrl: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=100',
      transcript: [
        '### VITAL RECORDS OF STOW, MASSACHUSETTS — PAGES 98–100 (WHITMAN BIRTHS)',
        'Daniel Whitman: "Daniel, s. Zachariah and Elizabeth, Mar. 7, 1765." (p. 98)',
        'John Whitman Esq.: "John Esq., —, 1688, in Hull. G.R.1." (p. 99)',
        'Zacheriah (1722): "Zacheriah, s. John and Margret, Nov. 18, 1722." (p. 100)',
        'Zechariah (1747): "Zechariah, s. Zechariah and Elizabeth, Aug. 22, 1747." (p. 100)',
        'Audit Note: Separates father Zachariah (1722) from son Zechariah (1747); no maternal maiden surnames appear in these entries.'
      ].join('\n')
    },
    'sources/whitman-gates-1747-stow-intention.pdf': {
      sourceUrl: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=39',
      transcript: [
        '### VITAL RECORDS OF STOW, MASSACHUSETTS — PAGES 37 & 222 (GATES & WHITMAN)',
        'Marriage Intention (p. 222): "Zechariah and Elizabeth Gates, int. Feb. 14, 1746–7."',
        'Candidate Birth (p. 37): "Elizabeth, d. Daniel and Anna [Gates], May 30, 1724" (listed alongside other Stow Elizabeth Gates entries)',
        'Audit Note: Entry p. 222 is a marriage intention ONLY (Feb. 14, 1746/47), NOT a wedding date.'
      ].join('\n')
    },
    'sources/whitman-clark-1758-stow-cemetery.pdf': {
      sourceUrl: 'https://archive.org/download/vitalrecordsofst00stowm/vitalrecordsofst00stowm.pdf#page=269',
      transcript: [
        '### VITAL RECORDS OF STOW, MASSACHUSETTS — PAGE 267 (OLD CEMETERY, G.R.1)',
        'Margaret Entry: "Margaret, w. John Esq., d. Rev. Thomas Clark, Oct. 16, 1758, in 66th y. G.R.1."',
        'John Entry: "John Esq., Aug. 3, 1772. G.R.1."',
        'Audit Conflict: Age "in 66th y." on Oct. 16, 1758 implies birth c. 1692–93, conflicting by ~5 years with the Oct. 28, 1687 Chelmsford birth of Margaret Clarke (who would have been 70).'
      ].join('\n')
    },
    'sources/whitman-damon-1719-lexington-marriage.pdf': {
      sourceUrl: 'https://archive.org/download/recordofbirthsma01lexi/recordofbirthsma01lexi.pdf#page=173',
      transcript: [
        '### LEXINGTON, MASSACHUSETTS — RECORD OF BIRTHS, MARRIAGES & DEATHS (PP. 20, 109, 159)',
        'Source Book: Original Lexington Town Book I, p. 15',
        'Marriage Date: March 5, 1719 [1718/19 O.S.]',
        'Groom: Mr. John Whitman, of Stow',
        'Bride: Mrs. Margeret Damon, of Lexington',
        'Companion Birth (p. 20): Margret, daughter of John & Margret Damon of Charlestown, born Nov. 7, 1714 (bapt. Nov. 28)',
        'Audit Note: Marriage entry does not state bride’s maiden name Clark, prior husband, or John’s marriage order.'
      ].join('\n')
    },
    'sources/dickerman-sperry-1765-north-haven-marriage.pdf': {
      sourceUrl: 'https://archive.org/download/cu31924092205867/cu31924092205867.pdf#page=22',
      transcript: [
        '### EARLY CONNECTICUT MARRIAGES (BAILEY, BOOK 6, PP. 15–16) — NORTH HAVEN CHURCH',
        'Church: North Haven Congregational Church, Connecticut',
        'Marriage Date: August 21, 1765',
        'Couple: Isaac Dickerman & Cibel [Sybil] Sperry, M. C. [Mount Carmel]',
        'Audit Note: Supplies Sybil’s maiden surname Sperry; names neither parents nor children.'
      ].join('\n')
    },
    'sources/dickerman-1766-new-haven-births.pdf': {
      sourceUrl: 'https://archive.org/download/vitalrecordsofne01orde/vitalrecordsofne01orde.pdf#page=395',
      transcript: [
        '### VITAL RECORDS OF NEW HAVEN, 1649–1850 — PART I, PAGES 377, 390, 433',
        'Simeon Entry (p. 377): "Simeon ye Son of Isaac Dickerman was born July 20th A.D. 1766." [mother omitted]',
        'Later Children (pp. 390, 433): Amasia (1771) and Sibel (1783) recorded to "Isaac & Sibel Dickerman"',
        'Namesake Caution: Page 433 also lists a separate couple "Isaac & Hannah Dickerman"; Simeon’s entry alone does not name his mother.'
      ].join('\n')
    },
    'sources/whitman-alcock-1670-marriage-contract.pdf': {
      sourceUrl: 'https://archive.org/download/suffolkdeeds06suff/suffolkdeeds06suff.pdf#page=289',
      transcript: [
        '### SUFFOLK DEEDS, LIBER VI — FOLIOS 243–246 (MARRIAGE ARTICLES, OCT. 25, 1670)',
        'Date: Executed October 25, 1670; acknowledged and entered October 26, 1670',
        'Groom: Zachariah Whitman of Hull (cites bequest from late uncle Zachariah Whitman in Milford, CT)',
        'Bride: Sarah Alcock, daughter of the late Dr. John Alcock of Roxbury, physician',
        'Other Kin & Estate: Names Sarah’s uncle Samuel Alcock, sisters Anna and Mary, and a farm at Assibath',
        'Audit Note: Prenuptial contract anticipating marriage (confirmed as married wife in Suffolk Deeds VIII fols. 244–245, Sept. 4, 1673); contingent provisions name no actual children.'
      ].join('\n')
    },
    'sources/zachariah-whitman-1726-hull-vitals.pdf': {
      sourceUrl: 'https://archive.org/download/vitalrecordsofhu00hull/vitalrecordsofhu00hull.pdf#page=42',
      transcript: [
        '### VITAL RECORDS OF HULL, MASSACHUSETTS — PAGES 38 & 75 (WHITMAN ENTRIES)',
        'Birth (p. 38): "Eunice, d. Zacariah and Sarah, Apr. 10, 1696."',
        'Deaths (p. 75): "Eunes, Oct. 5, 1703" and "Rev. Zacariah Whitman, Nov. 5, 1726."',
        'Audit Note: Confirms Rev. Zachariah Whitman’s exact death date at Hull; does not name Sarah’s maiden family or prove Deacon John Whitman’s parentage.'
      ].join('\n')
    },
    'sources/sarah-alcock-1650-roxbury-baptism.pdf': {
      sourceUrl: 'https://archive.org/download/reportofrecordco06bost_0/reportofrecordco06bost_0.pdf#page=130',
      transcript: [
        '### ROXBURY CHURCH RECORDS (BOSTON RECORD COMMISSIONERS VOL. 6, PP. 118–119)',
        'Year & Date: 1650 — Month 3, Day 26 [May 26, 1650 Old Style]',
        'Baptism Entry: "Anna and Sarah, daughters of Mr. John Alcocke"',
        'Audit Note: Records joint baptism date only (neither exact birth dates nor twin status is stated); matches sisters Anna & Sarah named in Suffolk Deeds VI fols. 243–246.'
      ].join('\n')
    },
    'sources/deacon-john-whitman-1645-weymouth-ensign.pdf': {
      sourceUrl: 'https://archive.org/download/cu31924091024582/cu31924091024582.pdf#page=117',
      transcript: [
        '### RECORDS OF THE GOVERNOR & COMPANY OF MASSACHUSETTS BAY — VOL. II, PP. 96–98, 167',
        'May 14, 1645 Court: Chose "John Whiteman" and two others to end small causes in Waymoth and confirmed him Ensign of Weymouth’s militia',
        '1646 Reappointment (p. 167): Lists John Whitman again for Weymouth',
        'Audit Note: Confirms civil and military leadership at Weymouth without claiming he was "first ensign" or stating church deacon office.'
      ].join('\n')
    },
    'sources/deacon-john-whitman-1681-ensign-discharge.pdf': {
      sourceUrl: 'https://archive.org/download/recordsofgoverno05mass/recordsofgoverno05mass.pdf#page=324',
      transcript: [
        '### RECORDS OF THE GOVERNOR & COMPANY OF MASSACHUSETTS BAY — VOL. V, PAGE 306',
        'Date: March 16, 1680/81',
        'Order: Grants request of John Whitman, long an ensign of Weymouth’s foot company, for discharge on grounds of age and illness',
        'Successor Appointed: Ephraim Hunt Junior',
        'Audit Note: Brackets 36 years of Weymouth ensign service (1645–1681) without stating exact age or church office.'
      ].join('\n')
    },
    'sources/hooker-willett-1658-plymouth-marriage.pdf': {
      sourceUrl: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/f7573f85-93e1-4640-9778-c22014044fd7/content#page=35',
      transcript: [
        '### PLYMOUTH COLONY RECORDS — BIRTHS, MARRIAGES & DEATHS (PAGE 21)',
        'Marriage Date: September 22, 1658 — Plymouth Colony',
        '### VERBATIM ENTRY',
        '> "Mr Samuell Hooker married to Mis Mary Willett the 22cond of September, 1658."',
        'Audit Note: Directly proves the 1658 union of Samuel Hooker and Mary Willett; neither father is named in this register entry.'
      ].join('\n')
    },
    'sources/mary-willett-1887-norwalk-slate-reading.pdf': {
      sourceUrl: 'https://archive.org/download/newyorkgenealogi1887gree/newyorkgenealogi1887gree.pdf#page=161',
      transcript: [
        '### NEW YORK GENEALOGICAL & BIOGRAPHICAL RECORD — APRIL 1887, PAGES 73–75',
        'Author: Commander Edward Hooker (eyewitness inspection at East Norwalk, CT prior to 1890 monument)',
        '### VERBATIM READING OF ORIGINAL SMALL BLUE SLATE (P. 74)',
        '> "Here lyes the body of Mrs. Mary Buckingham, aged 77 years. Died June ye 24, 1712."',
        'Audit Correction: Proves the original 1712 stone gave age 77 (conflicting with age 74 for Nov. 10, 1637 birth) and did NOT name Samuel Hooker or Capt. Thomas Willett (added on the 1890 descendant monument, 178 years later).'
      ].join('\n')
    },
    'sources/rev-thomas-hooker-1647-will-inventory.pdf': {
      sourceUrl: 'https://cga.ct.gov/hco/books/The_Public_Records_of_the_Colony_of_Connecticut_1665.pdf#page=514',
      transcript: [
        '### PUBLIC RECORDS OF THE COLONY OF CONNECTICUT — VOL. I, PAGES 498–502',
        'Testator & Declaration Date: Rev. Thomas Hooker of Hartford — declared July 7, 1647',
        'Wife & Children Named: Wife Susanna; eldest son John [distinct from later grandson Hon. John Hooker of Farmington!]; son Samuell (conditional bequest of his library); daughter Sarah',
        'Estate Inventory: Taken April 21, 1649 — total £1,136 15s (including £300 library)',
        'Evidentiary Scope: Directly proves Rev. Thomas Hooker -> Rev. Samuel Hooker.'
      ].join('\n')
    },
    'sources/willett-browne-1636-plymouth-marriage.pdf': {
      sourceUrl: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/d73c9634-168a-40c8-ade2-7809c6f3041e/content#page=65',
      transcript: [
        '### PLYMOUTH COLONY RECORDS — COURT ORDERS VOL. I, PAGE 43',
        'Marriage Date: July 6, 1636 — Plymouth Colony',
        '### VERBATIM ENTRY',
        '> "July 6 [1636]. Thomas Willet & Mary Browne were married."',
        'Audit Note: Proves exact 1636 marriage date; names neither parents nor children.'
      ].join('\n')
    },
    'sources/john-browne-1662-will-willett.pdf': {
      sourceUrl: 'https://sail1620.org/images/downloads/The_Mayflower_Descendant_Quarterly_Magazine_of_Pilgrim_History_and_Genealogy___Massachusetts_Society_of_Mayflower_Descendants/the_mayflower_descendant___quarterly_magazine_vol_18_massachusetts_society__1915_.pdf#page=25',
      transcript: [
        '### THE MAYFLOWER DESCENDANT VOL. XVIII (1916) — PAGES 14, 18–19',
        'Source: Plymouth Colony Wills & Inventories, Book 2, Part 2, fol. 79b',
        'Testator & Dates: Mr. John Browne Sr. of Rehoboth; will dated April 7, 1662 (codicil witnessed by Roger Williams); exhibited October 3, 1662',
        'Daughter Mary Clause: Leaves "Mary my Daughter the wife of Thomas Willett" twelve pence yearly in old silver coin as a loving memorial',
        'Court Endorsement: Plymouth Court styles him Captain Thomas Willett and affirms Mary’s dutiful respect to her father (cautioning against adverse inference from the token bequest)',
        'Audit Note: Proves Mary Browne’s father and marriage to Capt. Thomas Willett without identifying children of Thomas & Mary.'
      ].join('\n')
    },
    'sources/capt-thomas-willett-1674-swansey-burial.pdf': {
      sourceUrl: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/f7573f85-93e1-4640-9778-c22014044fd7/content#page=65',
      transcript: [
        '### PLYMOUTH COLONY RECORDS — BIRTHS, MARRIAGES & DEATHS (PAGE 51, SWANSEY)',
        'Town Return: Swansey clerk Nicholas Tanner’s return of burials (1674)',
        '### VERBATIM ENTRY',
        '> "Capt Thomas Willett, the 3 day of August, 1674."',
        'Audit Conflict: Enters August 3, 1674 under burials (omitting a death verb), conflicting by one day with "August ye 4 ... 1674" on the gravestone copy.'
      ].join('\n')
    },
    'sources/william-rice-1850-lowndes-census.pdf': {
      sourceUrl: 'https://archive.org/download/7thcensus0007unit/7thcensus0007unit.pdf#page=453',
      transcript: [
        '### SEVENTH CENSUS OF THE UNITED STATES — LOWNDES DISTRICT, ALABAMA (SEPT. 17, 1850)',
        'Location: Lowndes District, Lowndes County, AL, sheet 104, family 16 (PDF p. 453)',
        'Head: William Rice, 63, "M P Clergyman" [Methodist Protestant — NOT Baptist!], born Virginia',
        'Household: Charlotte Rice (57, born Georgia), Wesley P. (22, AL), Rebecca C. (19, AL), and Josephine J. (17, AL)',
        'Audit Note: Directly corrects denomination to Methodist Protestant (matching 1841–43 Lowndes Chronicle) and confirms Josephine J. in William & Charlotte’s household.'
      ].join('\n')
    },
    'sources/james-kast-whitman-1850-lowndes-census.pdf': {
      sourceUrl: 'https://archive.org/download/7thcensus0007unit/7thcensus0007unit.pdf#page=492',
      transcript: [
        '### SEVENTH CENSUS OF THE UNITED STATES — LOWNDES DISTRICT, ALABAMA (OCT. 21, 1850)',
        'Location: Lowndes District, Lowndes County, AL, sheet 123B, lines 34–40 (PDF p. 492)',
        'Head & Spouse: James K. Whitmon [Whitman] (37, Merchant, Virginia) and Mary B. (31, South Carolina)',
        'Children Listed: Sarah K. (9), Hugh B. (7), Cecil (5), Margaret (3), and James (1), all born Alabama',
        'Audit Note: Predates 1857 birth of Mamie; matches Virginia/South Carolina parental birthplaces reported by Mary Whitman (1880) and Mamie W. Powell (1910).'
      ].join('\n')
    },
    'sources/frederick-rustin-1912-ky-appeal.pdf': {
      sourceUrl: 'https://static.case.law/ky/151/case-pdfs/0103-01.pdf',
      transcript: [
        '### COURT OF APPEALS OF KENTUCKY — AETNA LIFE INSURANCE CO. v. RUSTIN (151 KY. 103)',
        'Decision Date: December 10, 1912 — Opinion by Chief Justice Hobson (pp. 103–109)',
        'Parties: Four accident-insurance appellants vs. Appellee Grace H. Rustin, widow of Omaha physician Dr. Frederick Rustin (d. Sept. 2, 1908)',
        'Holding (p. 109): Judgment affirmed for widow Grace H. Rustin on the consolidated Louisville accident-policy verdict (rehearing denied Feb. 4, 1913, 152 Ky. 42)',
        'Audit Note: Appellate affirmance resolves the civil accident-insurance dispute without identifying the shooter.'
      ].join('\n')
    },
    'sources/timothy-cowles-1850-farmington-census.pdf': {
      sourceUrl: 'https://archive.org/download/7thcensus0034unit/7thcensus0034unit.pdf#page=240',
      transcript: [
        '### SEVENTH CENSUS OF THE UNITED STATES — FARMINGTON, CONNECTICUT (AUGUST 20, 1850)',
        'Location: Farmington, Hartford County, CT, M432 roll 34, dwelling 380, family 415, lines 35–37 (PDF p. 240)',
        'Head: Timothy Cowles, 66, Farmer ($35,000 real estate), born Connecticut',
        'Household: Catharine Cowles (63, CT) and Cynthia Goodyear (36, CT)',
        'Audit Note: Confirms ages and Farmington residence of Timothy & Catharine Cowles (no relationship column or maiden name in 1850).'
      ].join('\n')
    },
    'sources/rev-thomas-hooker-1636-winthrop-jr-letter.jpg': {
      sourceUrl: 'https://archive.org/download/winthroppapersv3wint/page/n650.jpg',
      transcript: [
        '### WINTHROP PAPERS VOL. III (MHS) — THOMAS HOOKER TO JOHN WINTHROP JR. (PP. 280–281)',
        'Publication: Massachusetts Historical Society, Winthrop Papers Vol. III (1943), printed p. 281 (continuing from p. 280)',
        'Addressee (p. 280): Mr. John Wynthropp, Governor at the mouth of the river of Conitticut',
        'Editorial Date: [Ca. July, 1636] — endorsed by John Winthrop Jr.: "mr. Hooker 1636" (month supplied by editors)',
        '### KEY PASSAGE (PRINTED TRANSCRIPTION)',
        '> "I heard but this day how likely the trade is to miscary, for want of care in setling of it. If you be pleased suddaynly to advise that a course may be taken by the mutuall agreement of all the plantations, and that execution may be speedy and through for the accomplishment of it, it may yet be recovered, but delay will breed a vtter and irrecoverable decay."',
        'Printed Close: "Yours in all due respect / T: HOOKER"',
        'Manuscript Locator: Yale University Library, Beinecke GEN MSS 274, Series I, Box 1, Folder 32',
        'Audit Note: Printed editorial transcription (no manuscript image); stop above the separate servants’ grievances item below on p. 281.'
      ].join('\n')
    },
    'sources/rev-thomas-hooker-1637-may-winthrop-letter.jpg': {
      sourceUrl: 'https://archive.org/download/winthroppapersv3wint/page/n902.jpg',
      transcript: [
        '### WINTHROP PAPERS VOL. III (MHS) — THOMAS HOOKER TO GOV. JOHN WINTHROP (PP. 407–408)',
        'Publication: Massachusetts Historical Society, Winthrop Papers Vol. III (1943), printed p. 407 (concluding on p. 408)',
        'Addressee: "To his much honored and worthy freind John Wyntrop Esquier his house at Boston deliver"',
        'Editorial Date: [Ca. May, 1637] — printed close on p. 408 reads "T: HOOKER"',
        '### KEY PASSAGE (PRINTED TRANSCRIPTION)',
        '> "Our brethren of Watertowne [Wethersfield] had diuers of ther familyes slayne, ther cattle kyld and they dryven from ther habitations and ymployments... we haue sent out a company of men with such Indians as are freinds and our guydes to them."',
        'Casualty Caveat (p. 408): Hooker explicitly frames the Pequot casualty report as hearsay ("Only we heare, ther is six of the Pequoyts slayne by our Indians not far from the fort")',
        'Manuscript Source: Footnote cites Connecticut Historical Society (printed transcription, not manuscript image); begins below Higginson’s letter on p. 407.'
      ].join('\n')
    },
    'sources/rev-thomas-hooker-1637-july-hartford-letter.jpg': {
      sourceUrl: 'https://archive.org/download/winthroppapersv3wint/page/n1128.jpg',
      transcript: [
        '### WINTHROP PAPERS VOL. III (MHS) — HARTFORD CHURCH TO GOV. JOHN WINTHROP (PP. 520–521)',
        'Publication: Massachusetts Historical Society, Winthrop Papers Vol. III (1943), Addendum p. 520 (closing names on p. 521)',
        'Document Role: Joint church letter agreeing to send both elders to the Cambridge Synod (convened Aug. 30, 1637)',
        'Editorial Attribution (fn. 1): Manuscript W. 1. 156; MHS editors identify the body of the document as written in Thomas Hooker’s handwriting',
        '### KEY PASSAGE (PRINTED TRANSCRIPTION)',
        '> "Our church hath had consideration of the weighty businesse you sent to vs about... we shall willingly spare both our elders for the present to be helpfull to your selues and the rest of our brethren in this weighty worke."',
        'Printed Close (p. 521): "TH: HOOKER / SAM: STONE / WILL. GOODWIN / In the name and with the consent of the wholl church" — dated "HARTFORD the [blank] of 5th month [1637]"',
        'Audit Note: Joint church letter with day left blank and year editorially supplied; printed transcription, no manuscript image.'
      ].join('\n')
    },
    'sources/rev-thomas-hooker-1637-oct-winthrop-letter.jpg': {
      sourceUrl: 'https://archive.org/download/winthroppapersv3wint/page/n1086.jpg',
      transcript: [
        '### WINTHROP PAPERS VOL. III (MHS) — THOMAS HOOKER TO GOV. JOHN WINTHROP (PP. 498–499)',
        'Publication: Massachusetts Historical Society, Winthrop Papers Vol. III (1943), printed p. 499 (opening 2 lines on p. 498)',
        'Editorial Date: [Ca. October, 1637] — manuscript reference W. Au. 68 (follows Cambridge Synod, Aug. 30–Sept. 22, 1637)',
        '### KEY PASSAGE (PRINTED TRANSCRIPTION)',
        '> "Mr. Higginson hath not yet transcribed the thinges agreed vpon in our late meeting... If matters be well wayed, and soundly bottomed vpon cleare grounds, execution will be easy and comfortable."',
        'Printed Close: "Yours in all due respect / T. HOOKER"',
        'Audit Note: Editorial dating; printed transcription only, no manuscript image.'
      ].join('\n')
    },
    'sources/rev-thomas-hooker-1638-winthrop-exchange-p1.jpg': {
      sourceUrl: 'https://archive.org/download/winthroppapersvo0004comm/winthroppapersvo0004comm.pdf#page=124',
      transcript: [
        '### WINTHROP PAPERS VOL. IV (MHS, 1944) — HOOKER TO GOV. WINTHROP, OPENING (P. 75)',
        'Publication: Massachusetts Historical Society, Winthrop Papers Vol. IV (1944), printed p. 75 (PDF p. 124; full exchange spans pp. 53–54, 75–84, 99–100)',
        'Page Boundary: Begins below the close of William Spencer’s letter; Hooker’s reply opens at "THOMAS HOOKER TO JOHN WINTHROP"',
        'Editorial Date: [Ca. December, 1638] (same underlying letter as the 1860 Connecticut Historical Society edition)',
        'Archival Citation Variance: Footnote 2 cites Massachusetts Archives, Colonial, II, 196–203 (whereas the 1860 introduction p. 3 printed Colonial I; modern state list labels Vol. 2 Colonial)',
        'Context: Responds to Winthrop’s summary (pp. 53–54) on Massachusetts–Connecticut disputes and magistracy, later answered by Winthrop (pp. 99–100, c. March 1638/39).'
      ].join('\n')
    },
    'sources/rev-thomas-hooker-1638-winthrop-exchange-end.jpg': {
      sourceUrl: 'https://archive.org/download/winthroppapersvo0004comm/winthroppapersvo0004comm.pdf#page=133',
      transcript: [
        '### WINTHROP PAPERS VOL. IV (MHS, 1944) — HOOKER TO GOV. WINTHROP, CLOSING (P. 84)',
        'Publication: Massachusetts Historical Society, Winthrop Papers Vol. IV (1944), printed p. 84 (PDF p. 133)',
        'Textual State: Surviving manuscript breaks off after Hooker’s constitutional argument; editors bracket "[The remainder of the letter is missing.]"',
        'Editorial Attribution: Printed in brackets as "[THO: HOOKER]" and "[Ca. December, 1638]" because the original signature and date leaf are lost',
        'Audit Note: Printed editorial transcription; check Massachusetts Archives Colonial II, 196–203 for manuscript inspection.'
      ].join('\n')
    },
    'sources/rev-thomas-hooker-1643-seabrooke-letter.jpg': {
      sourceUrl: 'https://archive.org/download/winthroppapersvo0004comm/winthroppapersvo0004comm.pdf#page=451',
      transcript: [
        '### WINTHROP PAPERS VOL. IV (MHS, 1944) — HOOKER TO WINTHROP FROM SEA-BROOKE (PP. 401–402)',
        'Publication: Massachusetts Historical Society, Winthrop Papers Vol. IV (1944), printed p. 402 (continuing from p. 401; PDF p. 451)',
        'Subject: Thanks Gov. John Winthrop for his leadership in forming the New England Confederation (May 19, 1643)',
        '### KEY PASSAGE (PRINTED TRANSCRIPTION)',
        '> "To be the repayrer of the breach, was of ould counted matter of highest prayse and acceptance with God and man: much more to be a meanes not only to mayntayne peace and truth in your dayes, but to leave both, as a Legacy to those that come after, vntill the coming of the Sonne of God in the clouds."',
        'Printed Close & Date: "THO: HOOKER / The 15th of the 5th mon: 1642 [1643] SEA-BROOKE"',
        'Winthrop Endorsement: "[Endorsed by Governor Winthrop:] mr. Hooker Grat[torn] Rec: (5) 24, 1643."',
        'Audit Note: Preserve the year distinction (printed 1642 vs. editorial [1643] corroborated by Winthrop’s 1643 receipt endorsement); stop above John Winthrop’s separate letter to Richard Saltonstall below.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1921-va-council-notice.pdf': {
      sourceUrl: 'https://episcopalvirginia.org/wp-content/uploads/2024/04/1921-Diocese-Journal.pdf#page=43',
      transcript: [
        '### DIOCESE OF VIRGINIA — 126TH ANNUAL COUNCIL (MAY 20, 1921, P. 82)',
        'Session: Friday, May 20, 1921, printed p. 82, lower half (PDF p. 43)',
        'Presenter: "The Rev. Noble C. Powell presented the following:"',
        '### VERBATIM RESOLUTION',
        '> "Resolved, That a committee, composed of the Bishop, the Secretary and Treasurer of the Council and two others appointed by the Bishop, constitute a committee whose duty shall be to place before the clergy and wardens of vacant parishes the following information: First, a brief report of all unfinished business from last Council. Second, reports which have been referred back to committees. Third, all known new and proposed business, and Fourth, a brief resumé of the work of the Diocese... at least two weeks before the Council convenes."',
        'Outcome: "This resolution was lost." (Adoption on p. 83 pertains to Mr. Mayo’s separate Rural Life resolution.)',
        'Audit Note: Presentation on the Council floor does not establish sole authorship.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1925-va-council-stpauls.pdf': {
      sourceUrl: 'https://episcopalvirginia.org/wp-content/uploads/2024/04/1925-Diocese-Journal.pdf#page=42',
      transcript: [
        '### DIOCESE OF VIRGINIA — 130TH ANNUAL COUNCIL (MAY 28, 1925, P. 83)',
        'Session: Thursday, May 28, 1925, printed p. 83, center and bottom (PDF p. 42)',
        'Document Role: Joint written request from delegates of St. Paul’s Memorial Church, University of Virginia, to the Special Committee on the Budget Council of 1925',
        '### VERBATIM REQUEST',
        '> "We, the delegates of St. Paul’s Memorial Church, University of Virginia, do hereby make request that the committee recommend to the Council that there be set aside the sum of $1,922 in the item of Church Extension and Development in the budget of 1926 for the purpose of maintenance of the parish house at the University of Virginia. This being the amount most equitably arrived at as the portion which the Diocese might bear in this work among the students at the University."',
        'Printed Signatories: Noble C. Powell, W. Allen Perkins, Ivey F. Lewis, Arthur B. Kinsolving II',
        'Outcome: "The third item in the committee’s report, the recommendation in regard to appropriations to St. Paul’s Memorial Parish House, was then adopted."',
        'Audit Note: Joint delegation text; no individual drafter is named.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1926-va-council-ministry.pdf': {
      sourceUrl: 'https://episcopalvirginia.org/wp-content/uploads/2024/04/1926-Diocese-Journal.pdf#page=34',
      transcript: [
        '### DIOCESE OF VIRGINIA — 131ST ANNUAL COUNCIL (MAY 20, 1926, PP. 66–67)',
        'Session: Thursday, May 20, 1926, printed pp. 66–67 (PDF p. 34)',
        'Heading: "Mr. Powell presented the REPORT OF COMMITTEE ON INCREASE OF THE MINISTRY."',
        'Five Points: (1) Expressing Christian thought in contemporary terms; (2) Requiring trained B.A.-level candidates; (3) Adequate clerical stipends freeing clergy from financial distress; (4) Worthwhileness of the work; (5) Hands-on parish experience and visits to Virginia Theological Seminary ("the old Seminary on the Hill")',
        '### KEY EXCERPT (P. 67)',
        '> "The ministry must not be degenerated into a machinery oiling union. It must supply the power that will regenerate society. One life, really transformed is of greater power as an object lesson than any number of organizations for the making of kites or cakes."',
        'Printed Signatories: Noble C. Powell, J. Y. Downman',
        'Audit Note: Joint committee report; individual contributions of Powell and Downman are unspecified.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1929-va-council-blueridge.pdf': {
      sourceUrl: 'https://episcopalvirginia.org/wp-content/uploads/2024/04/1929-Diocese-Journal.pdf#page=23',
      transcript: [
        '### DIOCESE OF VIRGINIA — 134TH ANNUAL COUNCIL (MAY 15, 1929, PP. 44–45)',
        'Session: Wednesday, May 15, 1929, St. Paul’s Church, Richmond, printed pp. 44–45 (PDF p. 23; starts below motion to continue on p. 44; preceding Canon XI is separate)',
        'Presenter & Signatory: Rev. Noble C. Powell — sole printed signatory, acting "For the Advisory Board of the Archdeaconry of the Blue Ridge"',
        'Six Findings: Lack of canonical standing, undefined geographical bounds overlapping settled parishes, unclear authority over field clergy, fundraising burden on the Archdeacon, and lack of direct Diocesan Missionary Society responsibility',
        'Petition: Requests abolishing the Advisory Board and creating a three-member D.M.S. Executive Committee for Mountain Work meeting at least twice yearly with mission clergy',
        'Action & Caveat: Referred to the Committee on Canons; submitted on behalf of the Advisory Board (printed name only, no autograph).'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1939-senate-prayer-p1.jpg': {
      sourceUrl: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1939-pt1-v85/pdf/GPO-CRECB-1939-pt1-v85-12-1.pdf#page=1',
      transcript: [
        '### CONGRESSIONAL RECORD — U.S. SENATE (OCTOBER 12, 1939, P. 308)',
        'Publication: Congressional Record — Senate, Vol. 85, Thursday, October 12, 1939 (Legislative day of Wednesday, October 4, 1939), p. 308, lower right',
        'Officiant: "The Very Reverend Noble Cilley Powell, dean of the Cathedral of Saints Peter and Paul, Washington, D. C., offered the following prayer:"',
        '### VERBATIM OPENING (P. 308 — CONTINUES ON P. 309)',
        '> "O Father Almighty, of whose righteous will all things are and were created: Thou hast gathered the peoples of this land into a great nation and set before them a noble heritage. Do Thou deepen and strengthen the roots of our life in everlasting righteousness. Make us equal to the solemn trusts committed to our hands, reverent and grateful in the enjoyment and exercise of our freedom, just in the use of our power, wise and generous in our every relation one with another."',
        'Audit Note: U.S. Government record (public domain); sitting date Oct. 12 differs from legislative day Oct. 4; record supplies printed text only without certifying separate composition or handwriting.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1939-senate-prayer-p2.jpg': {
      sourceUrl: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1939-pt1-v85/pdf/GPO-CRECB-1939-pt1-v85-12-1.pdf#page=2',
      transcript: [
        '### CONGRESSIONAL RECORD — U.S. SENATE (OCTOBER 12, 1939, P. 309)',
        'Publication: Congressional Record — Senate, Vol. 85, October 12, 1939, p. 309, upper left (continuation of Dean Noble Cilley Powell’s prayer from p. 308)',
        '### VERBATIM CONCLUSION (P. 309)',
        '> "May Thy especial blessing rest upon these, Thy servants, laboring for the welfare of Thy people in days of restlessness and self-will. May no cloud of passion dim the light of Thy truth before their eyes. May no prejudice close their minds to Thy wisdom, and may knowledge of Thee be the stability of their consultations. Grant that, their trust being fixed in Thee, they may be guided by Thy strong hand to lead this Nation into the way of that peace which passeth all understanding. Through Jesus Christ, our Lord. Amen."',
        'Audit Note: Prayer concludes at "Amen." above The Journal entry; delivered during the Senate’s Neutrality Act debate (Oct. 1939).'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1940-senate-prayer.jpg': {
      sourceUrl: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1940-pt11-v86/pdf/GPO-CRECB-1940-pt11-v86-8-2.pdf#page=4',
      transcript: [
        '### CONGRESSIONAL RECORD — U.S. SENATE (SEPTEMBER 18, 1940, P. 12234)',
        'Publication: Congressional Record — Senate, Vol. 86, Wednesday, September 18, 1940, p. 12234, lower right under SENATE (William B. Bankhead memorial above is separate)',
        'Officiant: "Very Reverend Noble C. Powell, D. D., dean of the Cathedral of SS. Peter and Paul, Washington, D. C., offered the following prayer:"',
        '### VERBATIM PRAYER',
        '> "O God, who through the ages hast inspired the hearts and minds of faithful men with the breath of Thy Holy Spirit, giving to them insight into Thy truth: Do Thou so inspire these Thy servants, granting to them grace and strength to conceive and to do that which is in accord with Thy righteous will for this people. In this hour of many voices and counsels, be Thou their guide in all things committed to their charge, that, under their leadership, this Nation may patiently and peacefully seek Thy kingdom and its righteousness, where alone may be found sure foundations and fullness of life. Grant that we, serving and obeying Thee, and Thee alone, as our Lord and God, may be worthy of the place which Thou hast given us, and do Thy will, that we may serve Thee amongst the nations of the earth. And to Thee shall be the honor and praise from generation to generation. Through Jesus Christ our Lord. Amen."',
        'Audit Note: Complete printed U.S. Government text as delivered; does not establish exclusive composition or supply handwriting.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1946-clergy-placement.pdf': {
      sourceUrl: 'https://www.episcopalarchives.org/files/publications/1946_GC_Journal.pdf#page=430',
      transcript: [
        '### EPISCOPAL GENERAL CONVENTION JOURNAL (1946) — APPENDIX 9, PP. 385–387',
        'Document: Middle pages (pp. 385–387) of the Joint Commission on Clergy Placement report (pp. 384 and 388 in the 1946 Journal identify Bishop Noble C. Powell as Chair and first printed signatory)',
        'Critique (pp. 385–386): Enumerates nine defects of prevailing placement practices — including rural vacancies, vestries relying on "trial sermons," and returning WWII military chaplains facing "hit or miss" reentry',
        'Principles (pp. 386–387): Advocates Constitutional Episcopacy balancing bishops, clergy, and laity ("When a man is ordained it is not to a living, but to an opportunity to serve")',
        'Proposed Canon (p. 387): Recommends a National Council bureau for clergy placement maintaining factual service records under the Presiding Bishop plus diocesan advisory placement committees',
        'Audit Note: Collective joint-commission report; no individual drafter of particular paragraphs is specified.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1951-oconor-crosses.jpg': {
      sourceUrl: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1951-pt10/pdf/GPO-CRECB-1951-pt10-2-1.pdf#page=4',
      transcript: [
        '### CONGRESSIONAL RECORD — U.S. SENATE (OCTOBER 4, 1951, P. 12575)',
        'Publication: Congressional Record — Senate, Vol. 97, October 4, 1951, p. 12575, center column ("Removal of Crosses From Graves in Government Cemeteries in Hawaii")',
        'Introducer: Sen. Herbert R. O’Conor (Maryland), reading into the record a protest message from Bishop Noble C. Powell (senator’s remarks resume below signature)',
        '### VERBATIM MESSAGE (CONGRESSIONAL RECORD)',
        '> "HON. HERBERT R. O’CONOR: On behalf of the department of business administration comprising representative citizens and Episcopalians in the diocese of Maryland and on behalf of host of our membership and personally and officially as bishop I emphatically protest the removal of the Christian cross from the graves of fallen Americans who gave their lives for their country and who lie in foreign soil. To remove the symbol of that faith for which expressed in American life they gave their lives is most deplorable to countless citizens and the reason assigned, economy, is wholly unconvincing in the light of the vast expenditures made for far less important evidences of our American life. We most strongly urge the restoration of the crosses marking the graves. — NOBLE C. POWELL, Bishop of Maryland."',
        'Audit Note: U.S. Government record (Oct. 4 is Senate sitting date checked on p. 12572); no separate dispatch date or handwritten original appears.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1954-livingchurch-deseg-p1.jpg': {
      sourceUrl: 'https://living-church-back-issues.s3.us-east-2.amazonaws.com/tlc/1954/10.31.1954.pdf#page=9',
      transcript: [
        '### THE LIVING CHURCH (OCTOBER 31, 1954, P. 9) — CONCISE EXTRACT',
        'Headline: "RACE RELATIONS — Peace, Justice, Right" (lower right column, p. 9; continues on p. 10)',
        'Context: Covers Church disapproval of demonstrations protesting public-school desegregation following Brown v. Board of Education, including a march by 2,000 white students on Baltimore City Hall',
        'Bishop Powell Appeal (Summary): Quotes Bishop Noble C. Powell of Maryland writing to Baltimore newspapers linking the commandment to love one’s neighbor with justice and legal rights guaranteed to all citizens',
        'Visual Caveat: The large portrait in the center of p. 9 depicts Dean Leffler (accompanying a separate National Council budget story), NOT Bishop Powell; distinct partial excerpt from The Witness (Oct. 21, 1954).'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1954-livingchurch-deseg-p2.jpg': {
      sourceUrl: 'https://living-church-back-issues.s3.us-east-2.amazonaws.com/tlc/1954/10.31.1954.pdf#page=10',
      transcript: [
        '### THE LIVING CHURCH (OCTOBER 31, 1954, P. 10) — CONCISE EXTRACT',
        'Placement: Upper left column, p. 10 (concluding Bishop Powell’s quoted statement from p. 9; ends above Bishop Dun’s separate Washington, D.C. schools report)',
        'Bishop Powell Appeal (Summary): Emphasizes that law-abiding citizens preserve their own freedom by respecting the rights of others, and urges parents during a time of social change to discipline themselves as a sober example so children inherit peace, justice, and right',
        'Audit Caveat: Closing ellipsis signals omitted text from the underlying newspaper statement; contemporary press quotation only.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1963-mills-consecration.pdf': {
      sourceUrl: 'https://www.episcopalarchives.org/files/publications/1964_GC_Journal.pdf#page=901',
      transcript: [
        '### EPISCOPAL GENERAL CONVENTION JOURNAL (1964) — APPENDIX 30, ENTRY DXCIII',
        'Publication: 1964 General Convention Journal, Registrar Appendix 30, printed pp. 863–864 (PDF pp. 901–902)',
        'Event: Consecration of The Rt. Rev. Cedric Earl Mills, D.D., as Bishop of the Virgin Islands, on Friday, April 19, 1963 at St. James’ Church, Baltimore, Maryland',
        'Chief Consecrator: "Noble Cilley Powell, D.D., Bishop of Maryland" heads the instrument text and signs first ("Noble C. Powell, Bishop of Maryland (SEAL)")',
        'Co-Consecrators Listed: John B. Bentley (National Council VP), A. Ervine Swift (Puerto Rico), Horace W. B. Donegan (NY), William F. Creighton (Washington), B. W. Harris & Dillard H. Brown (Liberia), William H. Brady, John M. Burgess, Harry Lee Doll (Maryland Coadjutor), J. Brooke Mosley, Donald Antigua; attested by Registrar Alexander M. Rodger',
        'Audit Note: Formal collective ecclesiastical instrument with printed "(SEAL)" markers (no handwritten signature); preceding and following entries belong to other bishops.'
      ].join('\n')
    },
    'sources/raymond-hoyt-seeley-1856-palmer-election-sermon.pdf': {
      sourceUrl: 'https://archive.org/download/janfeb1856images/JanFeb1856.pdf#page=2',
      transcript: [
        '### THE JOURNAL (PALMER, MASSACHUSETTS) — SATURDAY, JANUARY 5, 1856',
        'Placement: Masthead at upper left; "Massachusetts Legislature" report in sixth column, top right (PDF p. 2)',
        '### VERBATIM NOTICE',
        '> "The General Court of Massachusetts assembled at Boston on Wednesday... At about 2 o’clock, the two Houses adjourned and accompanied the Governor, with his Council and Staff under escort of the Cadets, to the old South Church, where the Annual Election Sermon was preached by Rev. Raymond H. Seeley of Springfield."',
        'Date Resolution: The Wednesday prior to Saturday, January 5, 1856 was January 2, 1856 — decisively establishing 1856 over the erroneous 1857 year printed in Essex North (1865, p. 216)',
        'Audit Note: Contemporary newspaper delivery notice; preserves no text of the sermon itself.'
      ].join('\n')
    },
    'sources/raymond-hoyt-seeley-1868-essex-fruit-report.pdf': {
      sourceUrl: 'https://archive.org/download/transactionsofes6670esse/transactionsofes6670esse.pdf#page=346',
      transcript: [
        '### TRANSACTIONS OF THE ESSEX AGRICULTURAL SOCIETY FOR 1868 (PEABODY, MA)',
        'Pages Included: Title page, p. 25 (Dr. George B. Loring’s 1868 address), and pp. 76–79 ("Peaches, Assorted Fruits and Grapes", stopping above "Flowers" on p. 79)',
        'Loring Citation (p. 25): Explicitly dates Seeley’s earlier address ("Rev. R. H. Seeley, D.D., addressed the Society at Haverhill, September 25, 1867") and quotes his defense of holding and skillfully working New England farms',
        '### VERBATIM EXCERPT — "WINES." (PP. 78–79)',
        '> "There is a collection of bottles, labelled ‘Wine’ on exhibition; but the Committee did not feel warranted in sanctioning (on the part of this Society), the application of this name to mixtures composed of the juices of fruits, and sugar and water—whether the fruits be Grapes, Currants, Elderberries, Blackberries, or Stalks of Rhubarb! The specimens of ‘pure juice of the grape,’ in the collection, did not seem to have been sufficiently well cared for in the ‘curing’ process, to demand either premium or gratuity."',
        'Printed Credit (p. 79): "For the Committee—R. H. Seeley."',
        'Audit Note: Shared society, initials, and Loring’s p. 25 reference support identification; printed committee credit does not establish sole authorship.'
      ].join('\n')
    },
    'sources/grace-rustin-1908-astorian-dec2-testifies.jpg': {
      sourceUrl: 'https://oregonnews.uoregon.edu/lccn/sn85042400/1908-12-02/ed-1/seq-1.pdf',
      transcript: [
        '### THE MORNING ASTORIAN (ASTORIA, OREGON) — WEDNESDAY, DECEMBER 2, 1908, P. 1',
        'Placement: Front page, column 1 (above "Arkansas River Causing Damage")',
        'Headline & Dateline: "MRS. RUSTIN TESTIFIES." — "OMAHA, Dec. 1."',
        '### VERBATIM DISPATCH',
        '> "The jury in the case of Charles E. Davis charged with the murder of Dr. Rustin was completed today and the arguments of counsel were finished by 3 o’clock when the introduction of testimony began. Mrs. Rustin was one of the witnesses. She showed an alertness in answering questions in such a manner as would tend to disprove the suicide theory. During her cross-examination she easily avoided falling into traps and pitfalls set for her by counsel for the defense."',
        'Audit Note: Contemporary wire dispatch dating her initial courtroom appearance to Dec. 1, 1908; contains no given name, verbatim quote, or signed statement.'
      ].join('\n')
    },
    'sources/grace-rustin-1908-astorian-dec3-completes.jpg': {
      sourceUrl: 'https://oregonnews.uoregon.edu/lccn/sn85042400/1908-12-03/ed-1/seq-1.pdf',
      transcript: [
        '### THE MORNING ASTORIAN (ASTORIA, OREGON) — THURSDAY, DECEMBER 3, 1908, P. 1',
        'Placement: Front page, upper right (columns 6–7)',
        'Headline & Subheads: "MRS. RUSTIN COMPLETES HER TESTIMONY AT OMAHA / Unruffled by Cross-Examination of Attorney / Servant in Rustin House Also Testifies and Collapses on Witness Stand / Mrs. Rustin Testified That She Had Seen a Man Resembling Davis Near Rustin Home Just Before Midnight Corroborated by Servant"',
        'Dateline: "OMAHA, Dec. 2."',
        '### VERBATIM DISPATCH',
        '> "Mrs. Rustin finished her testimony today in the case of Charles E. Davis, charged with the murder of Dr. Rustin without becoming unruffled by cross-examination. Miss Hannah Dineen, servant in the Rustin household, however, collapsed during the direct examination and the court suspended ten minutes awaiting her recovery. Her testimony corroborates Mrs. Rustin that she had seen a man resembling Davis near the Rustin home just before midnight. Over the objection of the defense, Dr. W. R. Lavender, who performed the autopsy on Dr. Rustin’s body was permitted to give expert testimony to the effect that the shot which killed Rustin could not have been self-inflicted."',
        'Audit Conflict: Attributes the midnight sighting of a man resembling Davis to Mrs. Rustin (corroborated by Dineen) — directly conflicting with the same day’s Morning Oregonian, which assigns that sighting solely to Hannah Dineen; leave unresolved pending Douglas County court transcript.'
      ].join('\n')
    },
    'sources/grace-rustin-1908-oregonian-dec3-testimony.jpg': {
      sourceUrl: 'https://oregonnews.uoregon.edu/lccn/sn83025138/1908-12-03/ed-1/seq-2.pdf',
      transcript: [
        '### THE MORNING OREGONIAN (PORTLAND, OREGON) — THURSDAY, DECEMBER 3, 1908, P. 2',
        'Placement: Page 2, bottom of columns 2 and 3',
        'Headline & Dateline: "WIDOW RUSTIN IS COOL / TELLS CROS-EXAMINER [sic] ABOUT LIFE INSURANCE." — "OMAHA, Neb., Dec. 2."',
        'Insurance Cross-Examination: Reports Mrs. Rustin "had little difficulty in parrying the severe cross-questions" requiring her to identify Dr. Frederick Rustin’s life insurance policies that were incontestable for suicide',
        'Witness Attribution Conflict: States servant Miss Hannah Dineen collapsed during direct examination by State’s Attorney English and "in addition she testified to having seen a man who resembled the defendant standing near the Rustin home just before midnight, when she returned from a visit to her sister" (conflicting with the Astorian’s attribution of that sighting to Mrs. Rustin)',
        '### PHYSICIAN’S RECOLLECTION ("WIFE’S STATEMENT TO DOCTOR")',
        '> "Dr. Millard Langfeldt, who was a neighbor of Dr. Rustin, and was called by Mrs. Rustin soon after the shooting of her husband... said: ‘I asked Mrs. Rustin, "How did this happen?" and she answered that she heard a shot and found her husband outside.’ Nothing further was said on the subject."',
        'Audit Note: The quoted exchange is Dr. Langfeldt’s courtroom recollection, NOT Grace’s verbatim trial testimony; also reports Dr. W. R. Lavender’s autopsy opinion that the wound could not have been self-inflicted.'
      ].join('\n')
    },
    'sources/margie-powell-1967-sweetbriar-ballet.jpg': {
      sourceUrl: 'https://archive.org/details/alumnaemagazine3740swee/page/n163/mode/1up',
      transcript: [
        '### SWEET BRIAR ALUMNAE MAGAZINE (SUMMER 1967, P. 24) — CONCISE EXTRACT',
        'Section & Subject: Class of 1954 notes, printed p. 24 (scan 164), naming Margie Morris Powell',
        'Reported Activities: Classmate Dodo reports encountering Margie several times and notes she is busy judging flower shows and giving ballet lessons',
        'Audit Caveat: Secondhand classmate note; contains no direct statement or signature from Margie.'
      ].join('\n')
    },
    'sources/margie-powell-1979-sweetbriar-tennis.jpg': {
      sourceUrl: 'https://archive.org/details/alumnaemagazine4952swee/page/n297/mode/1up',
      transcript: [
        '### SWEET BRIAR ALUMNAE MAGAZINE (WINTER 1979, P. 44) — CONCISE EXTRACT',
        'Section & Subject: Class of 1954 25th Reunion notes, printed p. 44, col. 3 (scan 298), naming Margie Morris Powell',
        'Reported Activities: Notes Margie gives tennis lessons and teaches movement therapy to geriatric patients; following sentence mentions daughter Missy ’78',
        'Audit Caveat: Class-notes summary without employer, credential, individual byline, or proof of reunion attendance.'
      ].join('\n')
    },
    'sources/margie-powell-1983-sweetbriar-mhgp.jpg': {
      sourceUrl: 'https://archive.org/details/alumnaemagazine5356swee/page/n297/mode/1up',
      transcript: [
        '### SWEET BRIAR ALUMNAE MAGAZINE (WINTER 1983, P. 34) — CONCISE EXTRACT',
        'Section & Subject: Vol. 54 No. 2, Class of 1954 notes, printed p. 34, col. 4 (scan 298), naming Margie Morris Powell of Baltimore',
        'Reported Roles: Identifies Margie as executive secretary of the Maryland House and Garden Pilgrimage and notes she teaches an exercise class',
        'Audit Caveat: The trailing first-person sentence about teaching dog obedience belongs to the class correspondent, NOT Margie; no appointment date is stated.'
      ].join('\n')
    },
    'sources/margie-powell-1994-sweetbriar-maryland.jpg': {
      sourceUrl: 'https://archive.org/details/alumnaemagazine6466swee/page/n84/mode/1up',
      transcript: [
        '### SWEET BRIAR ALUMNAE MAGAZINE (WINTER 1994, P. 31) — CONCISE EXTRACT',
        'Section & Subject: Class of 1954 notes, printed p. 31 (scan 85, two clips across cols. 2–3 break), naming Margie Morris Powell',
        'Reported Role & Invitation: Notes 30 years of volunteering followed by taking a job as executive secretary for the Maryland House and Garden Pilgrimage, and attributes an invitation citing the "America in Miniature" Maryland tourism slogan',
        'Audit Caveat: Compare with the 1983 executive secretary title (check MHGP minutes for role/payroll shift); trailing "I forgot to say" belongs to the class writer; no claim Margie originated the slogan.'
      ].join('\n')
    },
    'sources/margie-powell-1996-sweetbriar-director.jpg': {
      sourceUrl: 'https://archive.org/details/alumnaemagazine6466swee/page/n483/mode/1up',
      transcript: [
        '### SWEET BRIAR ALUMNAE MAGAZINE (WINTER 1996, P. 30) — CONCISE EXTRACT',
        'Section & Subject: Vol. 66 No. 2, Class of 1954 notes, printed p. 30, col. 1 (scan 484), naming Margie Morris Powell',
        'Reported Title & Note: Reports Margie is now Executive Director of the Maryland House and Garden Pilgrimage — described as a new position with secretarial support — and vows not to miss another reunion',
        'Audit Caveat: Predates her 2014 60th reunion; supplies no exact appointment date or direct letter text.'
      ].join('\n')
    },
    'sources/margie-philip-powell-2006-sweetbriar-update.jpg': {
      sourceUrl: 'https://archive.org/details/alumnaemagazine7576swee/page/n562/mode/1up',
      transcript: [
        '### SWEET BRIAR ALUMNAE MAGAZINE (SPRING/SUMMER 2006, P. 45) — CONCISE EXTRACT',
        'Section & Subjects: Class of 1954 notes, printed p. 45, col. 3 (scan 563), summarizing a written update from Margie Morris Powell about herself and husband Philip',
        'Work & Retirement: Reports Margie works part-time as Executive Director of the MD House and Garden Pilgrimage, and Philip works part-time for a pathology lab following his retirement as an engineer',
        'Home & Travel: Notes annual winter stays at the Island Inn on Sanibel Island, staying in their home for gardening, and caring for two rescued dogs',
        'Audit Caveat: Indirect speech summarized by the class correspondent ("Margie Morris Powell writes that..."); no original letter image, writing date, or pathology lab name appears.'
      ].join('\n')
    },
    'sources/missy-powell-adams-2007-sweetbriar-work.jpg': {
      sourceUrl: 'https://archive.org/details/alumnaemagazine791swee/page/n57/mode/1up',
      transcript: [
        '### SWEET BRIAR ALUMNAE MAGAZINE (WINTER 2007–08, P. 54) — CONCISE EXTRACT',
        'Section & Subject: Vol. 79 No. 1, Class of 1978 notes, printed p. 54, col. 1 (scan 58), naming Missy Powell Adams',
        'Reported Remark: Brief two-line note attributing a candid remark describing working full time as tiring ("total drag"); no employer is named and personal family context is omitted',
        'Audit Caveat: Class-correspondent summary; original correspondence unseen.'
      ].join('\n')
    },
    'sources/missy-powell-adams-2008-sweetbriar-campus.jpg': {
      sourceUrl: 'https://archive.org/details/alumnaemagazine801swee/page/n50/mode/1up',
      transcript: [
        '### SWEET BRIAR ALUMNAE MAGAZINE (WINTER 2008–09, P. 49) — CONCISE EXTRACT',
        'Section & Subject: Vol. 80 No. 1, Class of 1978 notes, printed p. 49, col. 2 (scan 51), naming Missy Powell Adams in a Reunion ’08 paragraph',
        'Reported Remark: Notes Missy heard Reunion ’08 news from Mary Page Stewart and expressed interest in seeing classmates and the extensive campus renovations and additions she kept hearing and reading about',
        'Audit Caveat: Class-correspondent mix of summary and brief first-person quotation (original correspondence unseen); mention of Reunion ’08 does not establish her attendance.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1937-loc-handshake.jpg': {
      sourceUrl: 'https://www.loc.gov/item/2016871642/',
      transcript: [
        '### LIBRARY OF CONGRESS — HARRIS & EWING COLLECTION (HEC.22666, MAY 6, 1937)',
        'Repository: Library of Congress, Prints & Photographs Division, Harris & Ewing Collection (no known restrictions on publication)',
        'Date & Location: May 6, 1937, Washington National Cathedral (Mount Saint Alban, Washington, D.C.)',
        'Subjects: Newly installed Dean Noble Cilley Powell (left, smiling in choir vestments) shaking hands with Bishop James E. Freeman of Washington (right)',
        'Audit Note: Matches the May 6, 1937 installation ceremony documented in The Cathedral Age (Spring 1937, pp. 4–11).'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1937-loc-portrait.jpg': {
      sourceUrl: 'https://www.loc.gov/item/2016871905/',
      transcript: [
        '### LIBRARY OF CONGRESS — HARRIS & EWING COLLECTION (HEC.22929, 1937)',
        'Repository: Library of Congress, Prints & Photographs Division, Harris & Ewing Collection (no known restrictions on publication)',
        'Subjects & Setting: Closer conversational portrait of Dean Noble Cilley Powell (left, holding rolled papers) and Bishop James E. Freeman (right) in Washington National Cathedral',
        'Date Caveat: Library of Congress catalog attributes the year 1937 without assigning an exact day (background hymn board matches the May 6 installation series).'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1937-loc-choir.jpg': {
      sourceUrl: 'https://www.loc.gov/item/2016872026/',
      transcript: [
        '### LIBRARY OF CONGRESS — HARRIS & EWING COLLECTION (HEC.23051, JUNE 1937)',
        'Repository: Library of Congress, Prints & Photographs Division, Harris & Ewing Collection (no known restrictions on publication)',
        'Scene: Dean Noble Cilley Powell (left) standing with three Washington National Cathedral boy choristers holding books and medals',
        'Caption Conflict: Library of Congress description dates the event June 26, 1937 and names Burr Piggott among the boys, whereas The Cathedral Age (Midsummer–Autumn 1937, p. 99) dates it June 27, 1937, identifies Louis Hood Jr., and states Burr Piggott was absent',
        'Audit Note: Keep both date and awardee readings unresolved pending the Washington National Cathedral choir register or photographer’s ledger.'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1937-loc-transept.jpg': {
      sourceUrl: 'https://www.loc.gov/item/2016872333/',
      transcript: [
        '### LIBRARY OF CONGRESS — HARRIS & EWING COLLECTION (HEC.23359, SEPT. 14, 1937)',
        'Repository: Library of Congress, Prints & Photographs Division, Harris & Ewing Collection (no known restrictions on publication)',
        'Date & Scene: September 14, 1937 — Dean Noble Cilley Powell (left) and Bishop James E. Freeman (right) standing beneath the stained-glass rose window inspecting the newly completed crossing and north transept of Washington National Cathedral prior to its opening for public worship',
        'Audit Note: Visually corroborated against hec.22666/22929 (note LOC catalog order of names is not itself a left-to-right position key).'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1937-wardens-study.pdf': {
      sourceUrl: 'https://archive.org/download/sim_cathedral-age_spring-1937_12_1/sim_cathedral-age_spring-1937_12_1.pdf#page=52',
      transcript: [
        '### THE CATHEDRAL AGE VOL. XII NO. 1 (SPRING 1937, PP. 50–51) — CONCISE EXTRACT',
        'Heading: "COLLEGE OF PREACHERS — FROM THE WARDEN’S STUDY: Two Messages to the ‘Alumni’" (Powell’s message starts at bottom right of p. 50 below Bishop Philip M. Rhinelander’s farewell and concludes on p. 51 above a separate article)',
        'Signature & Transition: Printed close "Noble C. Powell, Warden Elect", stating his succession to retiring Warden Philip M. Rhinelander takes effect July 1',
        'Summary of Message: Recalls attending the College’s very first conference and serving on the Warden’s Council of Advice, pays tribute to Rhinelander’s foundational leadership, and asks alumni for advice, suggestions, and cooperation',
        'Audit Note: Printed editorial text (no manuscript signature).'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1940-college-preachers.pdf': {
      sourceUrl: 'https://archive.org/download/sim_cathedral-age_autumn-1940_15_3/sim_cathedral-age_autumn-1940_15_3.pdf#page=33',
      transcript: [
        '### THE CATHEDRAL AGE VOL. XV NO. 3 (AUTUMN 1940, PP. 31–32) — CONCISE EXTRACT',
        'Title & Byline: "The College of Preachers — By The Very Reverend Noble C. Powell, D.D., Warden" (pp. 31–32; stops above Mabel B. Turner’s Cathedral School for Girls article on p. 32)',
        'Institutional History: Credits benefactor Alexander Smith Cochran, Bishop Henry Yates Satterlee’s original vision, Bishop James E. Freeman, and first Warden Philip M. Rhinelander',
        'Program & Reach: Describes weekly clergy conferences, three-term intensive study fellowships guided by Director of Studies Rev. Theodore O. Wedel, Ph.D., a circulating library serving over 1,700 clergy nationwide each month, and the Associates of the College of Preachers (observing half-hour daily prayer/meditation and six hours weekly non-utilitarian reading)',
        'Audit Note: Original bylined article (closing material overlaps his Jan. 1939 Hale Memorial Sermon).'
      ].join('\n')
    },
    'sources/noble-cilley-powell-1941-cathedral-consecration.pdf': {
      sourceUrl: 'https://archive.org/download/sim_cathedral-age_winter-1942_16_4/sim_cathedral-age_winter-1942_16_4.pdf#page=30',
      transcript: [
        '### THE CATHEDRAL AGE VOL. XVI NO. 4 (P. 28) — CONCISE EXTRACT',
        'Issue Note: Printed masthead reads Winter 1941 (cataloged by Internet Archive as Winter 1942; Vol. XVI No. 4, p. 28)',
        'Photo Caption: "Dean Phillips, Bishop Powell, Bishop Freeman, Bishop Helfenstein" (identifying Bishop Noble Cilley Powell second from left)',
        'Report Summary: Records his Oct. 17, 1941 consecration at Emmanuel Church, Baltimore as Bishop Coadjutor of Maryland — Presiding Bishop Henry St. George Tucker, consecrators Bishops Helfenstein and Freeman, presenters Bishops Darst and Gravatt, and gifts of pectoral cross (Emmanuel Church), episcopal ring (Maryland clergy), and vestments (St. Albans, National Cathedral School, and Beauvoir)',
        'Audit Caveat: Explicitly adapts The Baltimore Sun’s coverage and therefore does not constitute an independent second witness to Sun details.'
      ].join('\n')
    },
    'sources/mary-rustin-powell-1941-flower-mart.pdf': {
      sourceUrl: 'https://archive.org/download/sim_cathedral-age_spring-1941_16_2/sim_cathedral-age_spring-1941_16_2.pdf#page=20',
      transcript: [
        '### THE CATHEDRAL AGE VOL. XVI NO. 2 (SPRING 1941, PDF P. 20) — CONCISE EXTRACT',
        'Plate Heading: "ALL HALLOWS GUILD ANNUAL FLOWER MART — Prize Winning Booths on the Pilgrim Steps of Washington Cathedral — May 7, 1941"',
        'Center Photo Caption: "Second Prize — Fruits and Vegetables. Left to right: Mrs. ZeBarney T. Phillips, Mrs. Noble C. Powell, Mrs. Charles Warren, Chairman, Mrs. Albert Niblack, Mrs. Leslie Glenn."',
        'Subject Identification: Explicitly locates Mary Wilkins (Rustin) Powell second from left in the center photograph; second prize belongs to the booth committee as a group',
        'Audit Note: Contemporary captioned photograph (top and bottom photographs on the same plate show separate booths).'
      ].join('\n')
    },
    'sources/james-kast-whitman-sr-1864-lowndes-clerk-bond.jpg': {
      sourceUrl: 'https://digital.archives.alabama.gov/digital/collection/cwrg/id/44489',
      transcript: [
        '### LOWNDES COUNTY CIRCUIT CLERK BOND — AUGUST 8, 1864 (ADAH 44489)',
        'Jurisdiction: The State of Alabama, Lowndes County',
        'Principal & Sureties: John J. McCane [principal], Thomas Polley, James K. Whitman, Solomon P. McCall, Henry P. Reid, and Benj. Harrison',
        'Penal Sum & Date: Ten Thousand Dollars ($10,000), jointly and severally bound; dated 8th day of August A.D. 1864',
        'Condition: Faithful discharge of the duties of John J. McCane, elected Clerk of the Circuit Court in and for Lowndes County',
        'Signatures: John J. McCane [L.S.], Thomas Polly [L.S.], J K Whitman [L.S., third in column], S P McCall [L.S.], H P Reid [L.S.], Ben Harrison [L.S.]',
        'Approval & Recording: Approved August 12th, 1864 by James W. Graham, Judge of Probate L.C.; verso notes recorded in Bond Book p. 604 August 15th, 1864 and filed in Office of Secretary of State August 20, 1864 (P. H. Brittan)',
        'Audit Caveat: Conditional official bond showing no payment and naming no family members; full name and locality favor elder James K. Whitman (son James K. Jr. would have been ~16).'
      ].join('\n')
    },
    'sources/james-kast-whitman-sr-1865-lowndes-jp-oath.jpg': {
      sourceUrl: 'https://digital.archives.alabama.gov/digital/collection/cwrg/id/50583',
      transcript: [
        '### OATH OF OFFICE — JAMES K. WHITMAN, JUSTICE OF THE PEACE — AUGUST 4, 1865 (ADAH 50583)',
        'Heading: OATH OF OFFICE — State of Alabama, Lowndes County',
        'Affiant: "I, James K Whitman"',
        'Prescribed Clauses: Solemnly swears to faithfully support, protect, and defend the Constitution and Union of the United States, and to abide by and support all laws and proclamations made during the existing rebellion with reference to the emancipation of slaves',
        'Office Entered: "Justice of the Peace for Beat" / left margin "No 2" / "for Lowndes[boro struck through] County aforesaid"',
        'Attestation & Signature: Sworn to and subscribed 4th day of August 1865 before James W. Graham, Judge of Probate; signed at lower right "J K Whitman"',
        'Verso Docket: Lowndes Co., Oath of Office, J. K. Whitman, Justice Peace (ADAH Parsons files, RSG00670 f. 11)',
        'Audit Caveat: Printed clauses are prescribed Reconstruction language; supplies an apparent autograph matching the 1864 bond without stating age or family.'
      ].join('\n')
    },
    'sources/frederick-rustin-1890-phillipian-editor.jpg': {
      sourceUrl: 'https://pdf.phillipian.net/1890/06021890.pdf#page=2',
      transcript: [
        '### THE PHILLIPIAN VOL. XII NO. 61 — JUNE 2, 1890 (PHILLIPS ACADEMY, ANDOVER, MASS.)',
        'Publication: The Phillipian, Vol. XII No. 61, Phillips Academy, Andover, Mass., June 2, 1890 (p. 1 masthead & p. 2 col. 1 notice)',
        'Board Election: "The PHILLIPIAN takes pleasure in announcing the following men who were elected as editors at a meeting of its board held at noon to-day: L. W. Smith, F. Rustin, J. O. Moré, and S. W. Tylor."',
        'Audit Note: F. Rustin appears on the masthead by June 7, 1890 through at least Feb. 11, 1891; no individual unsigned editorial is assigned to him.'
      ].join('\n')
    },
    'sources/frederick-rustin-1891-phillipian-yale-banquet.jpg': {
      sourceUrl: 'https://pdf.phillipian.net/1891/02281891.pdf#page=1',
      transcript: [
        '### THE PHILLIPIAN VOL. XIII NO. 42 — FEBRUARY 28, 1891, P. 1 (ANDOVER–EXETER BANQUET)',
        'Event: First united banquet of the Andover–Exeter Club at Yale, held Wednesday night (Feb. 25, 1891) in New Haven; over 100 students present (65 old Andover men)',
        'Menu & Music: Catered by Redcliffe (violets for Andover men, red rose for Exeter); dinner 8 p.m., speaking 9:30 p.m.; Yale Glee Club delegation & Mr. Kenyon solos',
        'Toastmasters: Thompson (Yale ’91, P. A. ’87) for Andover club; Lee (Yale ’91, P. E. A. ’87) for Exeter club',
        'Toast List: Yale (Childs ’91); One Greek (Tweedy ’91); The other Greek (Huntington ’91); St. Pauls (Parker ’91); The Pig skin (Rhodes ’91); Kings (Isham); P. E. A. (Jones P. E. A. ’91); P. A. (Rustin ’91); Andover and Exeter as such (Skerrill ’91); Hell Entry (Bayne ’92); at school (St. John ’91); school reminiscences (Carter ’91)',
        'Audit Note: Follows Feb. 11 school meeting electing Rustin delegate to Yale; exact wording of his toast is unreported.'
      ].join('\n')
    },
    'sources/frederick-rustin-1891-phillipian-captain-vote.jpg': {
      sourceUrl: 'https://pdf.phillipian.net/1891/06231891.pdf#page=1',
      transcript: [
        '### THE PHILLIPIAN VOL. XIII NO. 70 — JUNE 23, 1891, P. 1 (BATTING LINE & SCHOOL MEETING)',
        'Batting Average Line: Rustin — 22 Games, 36 R, 3 SH, 31 SB, 84 AB, 37 BH, 43 TB, .429 BA, .512 TBA',
        'Arithmetic Note: Printed BA is .429, preserved verbatim even though 37 base hits in 84 at-bats equals .440',
        'School Meeting: About $70 collected Friday morning for Base-Ball management; Atha moved a vote of thanks to Capt. Rustin, the players who trained under him, the base-ball management, and the cheering staff — unanimously carried.'
      ].join('\n')
    },
    'sources/frederick-rustin-1894-yale-baseball-team.jpg': {
      sourceUrl: 'https://archive.org/download/spaldingquotsba1895/spaldingquotsba1895.pdf#page=149',
      transcript: [
        '### SPALDING’S BASE BALL GUIDE FOR 1895 — PLATE "YALE TEAM, ’94." & KEY P. 165',
        'Source: Henry Chadwick, ed., Base Ball Guide and Official League Book for 1895 (American Sports Publishing Co., NY), plate PDF p. 149 & printed key p. 165 (PDF p. 193)',
        'Printed Key (p. 165): 1, J. B. Speer; 2, C. H. George; 3, F. Murphy; 4, F. Rustin; 5, H. M. Keator; 6, A. A. Bigelow; 7, G. B. Case; 8, M. J. Warner; 9, W. F. Carter; 10, J. R. Quinby; 11, T. S. Arbuthnot; 12, F. B. Stephenson; 13, G. O. Redington; 14, E. R. Trudeau; 15, J. C. Greenway',
        'Audit Note: #4 is a printed plate-identification number (not a uniform number) for the 1894 playing season (Sheffield degree year was 1895 S.).'
      ].join('\n')
    },
    'sources/frederick-rustin-1895-yale-baseball-team.jpg': {
      sourceUrl: 'https://archive.org/download/spaldingquotsba1895/spaldingquotsba1895.pdf#page=338',
      transcript: [
        '### SPALDING’S BASE BALL GUIDE FOR 1896 — PLATE "YALE BASE BALL TEAM—1895."',
        'Source: Henry Chadwick, ed., Spalding’s Base Ball Guide and Official League Book for 1896 (NY), plate PDF p. 338 & campaign scores pp. 110–113, 122–123',
        'Printed Caption: Row 1 — Stephenson, J. R. Quinby, Wilcox, Fincke, Carter, Rustin, Speer, Trudeau, Harris, Redington; Row 2 — Keator, Greenway, S. L. Quinby',
        'Championship Record: Shortstop on Yale’s undefeated 4–0 (1.000) Big Three champions (def. Princeton 1–0 & 9–8, Harvard 7–4 & 5–0); batted .353 in 4 championship games (.245 across 27 total games, cf./ss .878 FA); Welch & Camp (1899, p. 575) identify F. Rustin (’95 S.) as 1895 captain',
        'Audit Caveat: Caption places Rustin between Carter and Speer in the list — do not assign a specific face solely by horizontal alignment.'
      ].join('\n')
    },
    'sources/frederick-rustin-1904-western-medical-practice.jpg': {
      sourceUrl: 'https://archive.org/download/westernmedicalre9141unse/westernmedicalre9141unse.pdf#page=12',
      transcript: [
        '### WESTERN MEDICAL REVIEW VOL. IX NO. 1 — JANUARY 15, 1904 (ADV. P. X)',
        'Publication: Western Medical Review, Vol. IX No. 1, Lincoln, Nebraska, January 15, 1904 (H. Winnett Orr, M.D., Editor; official organ of the Nebraska State Medical Association)',
        'Partners Named: DR. JOHN PRENTISS LORD / DR. FREDERICK RUSTIN',
        'Practice Card: "DRS. LORD AND RUSTIN — Practice limited to General Surgery. Paxton Block, Sixteenth and Farnam Streets, Omaha, Neb. Office hours, afternoons and by appointment."',
        'Audit Note: Advertising copy (no claim of personal authorship); repeated near the March 1904 issue (PDF p. 94).'
      ].join('\n')
    },
    'sources/basil-d-spalding-1892-physicians-directory.pdf': {
      sourceUrl: 'https://archive.org/download/physiciansdentis00unse/physiciansdentis00unse.pdf#page=128',
      transcript: [
        '### PHYSICIANS’, DENTISTS’ AND DRUGGISTS’ DIRECTORY (1892) — RICHMOND, VA, P. 212',
        'Volume & Key: G. Gonsier & Co., 1892 (title PDF p. 11: (R) Regular, (H) Homoeopathic, (E) Eclectic; Richmond heading p. 209 / PDF p. 125)',
        'Entry (p. 212): "Spalding, B. D. (R) Franklin cor. 5th. 9 to 1, 4 to 5. Tel. 967. Uni. Md. 1891. Mem. Va. and Rich. Acad. Socs."',
        'Adjacent Context: Three entries above, Dr. Chas. M. Shields (Med. Col. Va. 1879, Lecturer in Diseases of Eye, Ear and Throat) lists the exact same Franklin cor. 5th address, hours (9–1, 4–5), and Tel. 967',
        'Audit Note: Confirms early Richmond practice under initials, Regular school, and University of Maryland 1891 graduation without stating admission dates or specialty.'
      ].join('\n')
    },
    'sources/basil-d-spalding-1934-va-medical-monthly-obit.jpg': {
      sourceUrl: 'https://archive.org/download/virginiamedicalm60unse/virginiamedicalm60unse.pdf#page=836',
      transcript: [
        '### VIRGINIA MEDICAL MONTHLY VOL. 60 — MARCH 1934, P. 762 — CONCISE EXTRACT',
        'Subject: Dr. Basil Dennis Spalding (Obituary Record, p. 762 / PDF p. 836)',
        'Death & Age: Reports death at his Richmond, Va. home on February 18th at age 70 (date variance: Virginia death certificate #3103 records 11:30 p.m. February 17, 1934 — retain both and favor certificate for exact timing)',
        'Medical Career: Graduated University of Maryland class of 1891; specialized in diseases of the eye, ear, nose, and throat; retired approximately fifteen years earlier due to health',
        'Residence & Survivors: Lived part of the time in Maryland and in Richmond after retirement; survived by his wife and four children.'
      ].join('\n')
    },
    'sources/margaret-cannon-spalding-1933-blairs-ack.jpg': {
      sourceUrl: 'https://archive.org/download/blairsofrichmond00blai/blairsofrichmond00blai.pdf#page=15',
      transcript: [
        '### BLAIRS OF RICHMOND, VIRGINIA (1933) — ACKNOWLEDGMENTS & ENTRY 362 — CONCISE EXTRACT',
        'Publication: Blairs of Richmond, Virginia, published by The William Byrd Press, Inc., Richmond, Virginia, 1933 (ed. Louisa Coleman Gordon Blair; title PDF p. 9)',
        'Acknowledgments (p. ix / PDF p. 15): Editorial thanks to contributors who furnished data for the volume, explicitly naming "Mrs. Basil Dennis Spalding"',
        'Compiled Entry (p. 51 / PDF p. 79): Entry 362 names "Margaret Antoinette Cannon" as married to "Basil Dennis Spalding, M. D., of Maryland and Richmond, Virginia"',
        'Audit Caveat: Evidence of an editorial acknowledgment credit only — content, medium, and date of her contribution are unspecified; no claim that she authored entry 362 or that this compiled book independently proves kinship.'
      ].join('\n')
    },
    'sources/frederick-rustin-1908-09-03-bee-police-talk.jpg': {
      sourceUrl: 'https://www.loc.gov/resource/sn99021999/1908-09-03/ed-1/?sp=1',
      transcript: [
        '### THE OMAHA DAILY BEE — THURSDAY MORNING, SEPTEMBER 3, 1908, P. 1, COL. 3',
        'Headline: BULLET KILLS DR. RUSTIN / Tragedy Occurs Before Day at His Farnam Street Home / POLICE SAY IT WAS A SUICIDE',
        'Death & Police Theory: Reports Dr. Frederick Rustin died at 7 a.m. Wednesday at Clarkson Memorial Hospital after operation by Drs. J. P. Lord & Langfeld; Chief Donahue & Chief of Detectives Savage searched 4106 Farnam St. without finding a pistol and shifted to a suicide theory (printing ".38-caliber", later corrected by Sept. 9 autopsy to .32-caliber)',
        'Doctor and Wife Talk: Statement mediated through Chief of Detectives Savage — Grace woke ~3 a.m. to a shot up the street, then a nearer second shot; ran downstairs onto the porch, found Fred sitting in a chair, asked "What’s the matter?" and he replied "I’ve been shot"',
        'Dr. J. P. Lord Statement: Called ~3:30 a.m., judged arrival ~3:45 without looking at his watch; said Dr. Rustin spoke incoherently, never regained full consciousness, and gave his own opinion as suicide',
        'Insurance & Finances: Luther Kountze estimated insurance in the neighborhood of $75,000 ($22,500 incontestable Penn Mutual, some New York Life, lapsed Equitable); First National Bank officer denied crowding his paper',
        'Audit Caveat: Morning edition (distinct from Sept. 2 evening paper) mediated through police; compare the fuller Sept. 9 inquest Q&A ("A man shot me") and p. 3 walk to 40th & Farnam.'
      ].join('\n')
    },
    'sources/frederick-rustin-1908-09-06-bee-funeral.jpg': {
      sourceUrl: 'https://www.loc.gov/resource/sn99021999/1908-09-06/ed-1/?sp=11',
      transcript: [
        '### THE OMAHA SUNDAY BEE — SEPTEMBER 6, 1908, P. 11, COLS. 1–2',
        'Headline: DR. FRED RUSTIN IS AT REST / Buried at Forest Lawn, with Services at All Saints Church / "LET SOMETHING GOOD BE SAID"',
        'Service & Burial: Saturday afternoon (Sept. 5) funeral at All Saints Episcopal Church (26th & Dewey Ave., where Mrs. Rustin was a member), conducted by Rev. T. J. Mackay; interment at Forest Lawn Cemetery (prints erroneous middle initial "Dr. Frederick T. Rustin")',
        'Favorite Hymns & Piano Habit: Reports his two favorite hymns — "There’s a Green Hill Far Away" and "Tarry With Me O, My Savior, for the Night Draws Nigh" — noting ("it is said") he gathered his family around the piano each Sunday evening to sing them with his wife',
        'Sermon & Poems Read: Rev. Mackay called death "the ’clearing house of this transitory existence’", recalled his college brilliance carried into medicine, and read Mary Mapes Dodge’s "Two Mysteries" and James Whitcomb Riley’s "Let Something Good Be Said" (neither written by the couple)',
        'Pallbearers: Victor B. Caldwell, Henry T. Clarke Jr., Randall K. Brown, Dr. John P. Lord, Dr. B. A. McDermott, L. L. Kountze, W. W. Hoagland, Carl E. Balbach, Dr. C. W. Pollard, and F. E. Cox of Council Bluffs',
        'Family Attendees: Sister Mrs. J. H. McIntosh (formerly Omaha, now New York) and Grace’s mother Mrs. How (near Boston — correcting Sept. 4–5 "Howe"); Grace bore bereavement with noticeable fortitude beside Dr. Rustin’s aged mother.'
      ].join('\n')
    },
    'sources/grace-rustin-1908-09-09-bee-inquest.jpg': {
      sourceUrl: 'https://www.loc.gov/resource/sn99021999/1908-09-09/ed-1/?sp=2',
      transcript: [
        '### THE OMAHA DAILY BEE — WEDNESDAY, SEPTEMBER 9, 1908, P. 2 (CONT. P. 3)',
        'Heading: Mrs. Rustin Testifies / Ransom Attorney for Widow / House Rent Past Due',
        'Setting & Identity: Questioned 1 hr 15 min Tuesday morning (Sept. 8) at Davis undertaking rooms (709 S. 16th St.) by County Attorney James P. English; accompanied by mother Mrs. How, mother-in-law Mrs. Rustin, Forrest Richardson, and attorney Frank T. Ransom; identified herself as Grace How Rustin, married 10 years, lived East two years, Omaha since 1900',
        'Evening of Sept. 1 (p. 2): Dined together ~6:30 p.m.; testified house rent was past due and she felt "$75,000" insurance was too heavy a burden; walked with little daughter to 40th & Farnam ("Fred, kiss me goodbye and come in early"), where Fred kissed his daughter goodbye and mentioned an appointment with "Charlie Davis"; telephoned ~10:30 p.m. saying "All he told me was that he was just leaving the office"',
        'Continuation on Page 3: Uncertain when she fell asleep; thought shot came from 41st & Farnam (distinct from 40th & Farnam parting); saw no one from windows; pressed black-gloved hand to heart ("This."); found Fred on porch chair and testified he replied "A man shot me"; helped him inside with servant, phoned Drs. Lord & Langfeld; answered "Never, when he was in his own mind" to suicide',
        'Medical Testimony (p. 3): Coroner’s physician Dr. W. R. Lavender recovered an 86-grain .32-caliber bullet with slight vest scorching (gun within 12 inches); Dr. Millard Langfeld separately testified to hearing Fred murmur "Polly, oh, Polly"',
        'Audit Caveat: Reporter-mediated newspaper Q&A (no certified transcript); "$75,000" figure (vs. Dec. 2 "$78,000") does not establish actual proceeds; Rice’s allegation on p. 1 is separate.'
      ].join('\n')
    },
    'sources/grace-rustin-1908-12-11-bee-haverhill.jpg': {
      sourceUrl: 'https://www.loc.gov/resource/sn99021999/1908-12-11/ed-1/?sp=2',
      transcript: [
        '### THE OMAHA DAILY BEE — FRIDAY MORNING, DECEMBER 11, 1908, P. 2, COLS. 4–5',
        'Verdict Continuation: "CHARLES E. DAVIS NOT GUILTY (Continued from First Page)" — following p. 1 acquittal after 13 hours deliberation (signed by Foreman G. W. Barber at 6:14 a.m. Dec. 10); County Attorney English declined to comment on the verdict while defending the prosecution; "MRS. RICE CRIES WHEN FREED" reports Abbie Rice released from custody while choosing to remain briefly with Matron Gibson',
        'Grace’s Departure: "MRS. RUSTIN LEAVES OMAHA / Takes Two Children to Haverhill, Mass., to Make Home." — reports Mrs. Rustin, widow of Dr. Fred Rustin, left Omaha Tuesday (Dec. 8) with her two little girls for her old home in Haverhill, Mass., residence of her parents Mr. and Mrs. How (noting her father is an invalid and mother in poor health, and Mrs. How had stayed in Omaha after the tragedy)',
        'Audit Caveat: Morning edition distinct from Dec. 10 evening coverage; reported intention to reside permanently in Haverhill does not establish later residence (the 1910 census finds Grace back in Omaha with Mary W. Rustin before relocating to Charlottesville, VA by 1920).'
      ].join('\n')
    },
    'sources/george-calvin-how-1889-board-of-trade.pdf': {
      sourceUrl: 'https://archive.org/download/haverhillmassach00have/haverhillmassach00have.pdf#page=22',
      transcript: [
        '### HAVERHILL, MASSACHUSETTS — AN INDUSTRIAL AND COMMERCIAL CENTER (BOARD OF TRADE, 1889)',
        'Publication: Published by the Board of Trade, Haverhill, Massachusetts, 1889 (Chase Brothers); selected title & pp. 7–10',
        'Organization (p. 7): Formed at a March 30, 1888 meeting at George A. Hall’s office and confirmed April 11, 1888 (no claim George C. How attended the initial meeting)',
        'Vice Presidents (p. 8): President Thomas Sanders; Vice Presidents list (right column, 8th line) explicitly names "George C. How"',
        'Standing Committee (p. 10): Manufacturing and Mercantile Affairs — W. A. Brooks (Chairman), C. W. Morse (Secretary), Thomas S. Ruddock, F. C. Came, "George C. How", Ira O. Sawyer, and F. G. Richards (note separate W. E. How on Statistics and Information below).'
      ].join('\n')
    },
    'sources/george-calvin-how-1907-whittier-exhibition.pdf': {
      sourceUrl: 'https://books.google.com/books?id=OyJFAQAAMAAJ&pg=RA2-PA38',
      transcript: [
        '### HAVERHILL PUBLIC LIBRARY 33RD ANNUAL REPORT (FOR 1907, PUB. 1908) — PP. 34–38',
        'Publication: Thirty-Third Annual Report of the Trustees of the Haverhill Public Library for the Year Ending Dec. 31, 1907 (The Nichols Print, Haverhill, 1908)',
        'Section (pp. 34–38): "THE WHITTIER CENTENARY EXHIBITION" — explicitly reprints the librarian’s account from the Haverhill Gazette of April 25, 1908 describing over 400 Whittier first editions, manuscripts, portraits, and relics',
        'Contributors List (p. 38): Lists those who "by gifts or loans, have helped to make the exhibition a success", naming "George C. How" and "James How" separately',
        'Audit Caveat: Credits George C. How as a donor or lender without assigning any particular manuscript or relic in the exhibition to him.'
      ].join('\n')
    },
    'sources/george-calvin-how-1911-shoe-leather-enc.pdf': {
      sourceUrl: 'https://archive.org/download/shoeleatherencyc00sain/shoeleatherencyc00sain.pdf#page=59',
      transcript: [
        '### SHOE AND LEATHER ENCYCLOPEDIA (ST. LOUIS, 1911) — PP. 47 & 59',
        'Publication: Issued by the Shoe and Leather Gazette, Saint Louis (Copyright 1911, Tradesmen’s Publishing Co.)',
        'Section Heading (p. 47): "List of Shoe Manufacturers — Twelve Hundred American Manufacturers with Address of Headquarters"',
        'Listing (p. 59): Line 4 "How, C. M., Haverhill, Mass."; Line 5 "How, Geo. C., Haverhill, Mass."',
        'Audit Note: Trade headquarters directory listing only (distinct from C. M. How; supplies no authorship or specific operating date).'
      ].join('\n')
    },
    'sources/seymour-h-powell-1855-lowndes-census.jpg': {
      sourceUrl: 'https://www.trackingyourroots.com/images/1855Lowndes/DSC01152.JPG',
      transcript: [
        '### 1855 ALABAMA STATE CENSUS — LOWNDES COUNTY, P. 48 (LEFT LEAF, DSC01152)',
        'Enumeration Block: First in a consecutive block of four Powell entries on p. 48 left leaf — S. H. Powell, M. U. Powell, J. W. Powell, and W. F. Powell',
        'S. H. Powell Row: 1 white male under 21, 1 white male over 21, 1 white female under 21, 1 white female over 21 (4 Total Whites); 26 Slaves; 30 Total Inhabitants',
        'Adjacent Powell Rows: M. U. Powell (2 whites, 7 enslaved, total 9); J. W. Powell (1 white male >21, 11 enslaved, total 12); W. F. Powell (1 white male >21, 12 enslaved, total 13)',
        'Audit Caveat: Only household heads are named — tallies alone neither establish family relationships nor identify any of the 26 unnamed enslaved individuals.'
      ].join('\n')
    },
    'sources/jennette-how-rustin-1924-penn-freshmen.jpg': {
      sourceUrl: 'https://archives.upenn.edu/wp-content/uploads/2018/02/womens-yearbook-1924.pdf#page=138',
      transcript: [
        '### UNIVERSITY OF PENNSYLVANIA WOMEN’S YEARBOOK (1924) — PP. 133, 143, 145',
        'Section & Class: THE SCHOOL OF EDUCATION (p. 133) — FRESHMEN (p. 143)',
        'Directory Entry (p. 145): Name: Rustin, Jennette How | Residence: University, Va. | City Address: 2105 Chestnut St.',
        'Audit Caveat: Four separated strips assembled from PDF pp. 126, 136, 138; confirms 1924 School of Education Freshman enrollment only and cannot establish graduation, degree, or the later reported UVA thesis.'
      ].join('\n')
    },
    'sources/james-kast-whitman-sr-1854-appeal-note.jpg': {
      sourceUrl: 'https://digital.archives.alabama.gov/digital/collection/supreme_court/id/42324',
      transcript: [
        '### ALABAMA SUPREME COURT CASE 4111 — LOWNDES CIRCUIT COURT TRANSCRIPT P. 3 (FALL 1854)',
        'Caption: Henry G Duramus vs James Harrison & James K Whitman — In Lowndes County Circuit Court, Fall Term 1854 (Bill of Exceptions; ADAH SC00119)',
        'Pleadings Top of Page: Plaintiff takes issue on defendant James Harrison’s first plea and joins issue on "plea Marked 3 Pleaded by James K Whitman" (Northington & Harris for Plff.)',
        'Copied Promissory Note: "Dolls. 1500. On the first day of February Eighteen hundred and fifty four (1854) we promise to pay Henry G Doramus Fifteen hundred dollars for Value received; February 1st 1852. — James Harrison / Jas K Whitman"',
        'Offset Claim & Outcome: Harrison attempted to offset ~$1,400 for wood cut & hauled for Eli Cook & James D. Ballard (Cook & Co., warehouse business, 1852–53) without firm consent; certified Dec. 6, 1854 (p. 8); reversed & remanded Jan. Term 1855 (26 Ala. 326–331)',
        'Audit Caveat: Clerk’s certified transcript in copyist’s hand (NOT Whitman’s autograph); same instrument printed in 26 Ala. 326 ("Duramus"); final payment unknown.'
      ].join('\n')
    },
    'sources/james-kast-whitman-sr-1855-lowndes-census.jpg': {
      sourceUrl: 'https://www.trackingyourroots.com/images/1855Lowndes/DSC01150.JPG',
      transcript: [
        '### 1855 ALABAMA STATE CENSUS — LOWNDES COUNTY, P. 45 (RIGHT LEAF, DSC01150)',
        'Location & Row: Right leaf marked p. 45, 18th entry, between Thos. Kennedy and E. A. Hearne (6 rows below P. N. Cilley; 2 rows above separate Priscilla Whitman)',
        'J. K. Whitman Row: 5 children between 8 & [16/21], 5 white males under 21, 1 white male over 21, 2 white females under 21, 1 white female over 21 (9 Total Whites); 21 Slaves; 1 Free person of Color; 31 Total Inhabitants',
        'Audit Caveat: Only the head is named; counts alone cannot link individuals to named family members or enslaved people in other census years.'
      ].join('\n')
    },
    'sources/james-kast-whitman-sr-1870-lowndes-census.jpg': {
      sourceUrl: 'https://archive.org/download/populationschedu0025unit/populationschedu0025unit.pdf#page=125',
      transcript: [
        '### 1870 U.S. FEDERAL CENSUS — BEAT NO. 2, LOWNDESBORO, LOWNDES CO., AL (SHEET 34)',
        'Source: NARA M593 Roll 25, Beat No. 2, P.O. Lowndesboro, June 10, 1870, p. 34, Dwelling 267, Family 288, lines 33–40 (cont. p. 35 lines 1–4)',
        'Line 33: Whitman, James K. — 56, M, W, Farmer, $500 personal estate, born Virginia (male citizen 21+)',
        'Line 34: Whitman, Mary B. — 51, F, W, Keeping House, $1,200 real estate, born South Carolina',
        'Lines 35–38: Whitman, William (18, M, W, At Home, AL); Harrison (16, M, W, Farm Labor, AL); Mary (11, F, W, Attending School, AL); Halifax (9, M, W, Attending School, AL)',
        'Lines 39–40 & p. 35 Cont.: Whitman, Diana (60, F, B, Domestic Servant, GA) and Lucy (40, F, B, Domestic Servant, SC); p. 35 lines 1–4 list Matilda Whitman (32 B), Albert Whitman (11 B), Mary Robinson (24 B), and Sallie Robinson (5 B)',
        'Audit Caveat: Four youths match Farnam #14122–14125 order (Mary 11 vs. 12 from Dec. 1857); 1870 has no relationship column or maiden names (parentage of Mary stays provisional, $1,200 valuation does not settle title, and Black workers’ ties are unestablished).'
      ].join('\n')
    },
    'sources/thomas-owen-morris-sr-1887-masonic-address.pdf': {
      sourceUrl: 'https://archive.org/download/proceedingsgran05freegoog/proceedingsgran05freegoog.pdf#page=455',
      transcript: [
        '### MARYLAND GRAND LODGE PROCEEDINGS (MAY 1887, PP. 132–134 — TENNESSEE REPORT)',
        'Publication: Proceedings of the Grand Lodge of A.F. & A.M. of Maryland, Semi-Annual Communication (May 10–12, 1887), Report on Foreign Correspondence, TENNESSEE, pp. 132–134 (PDF pp. 10, 324, 455–457)',
        'Communication: 73rd Annual Communication in Nashville; Grand Master Thomas O. Morris delivered his annual address (dated Jan. 25, 1887 in NC Grand Lodge 1888 appendix p. 59 — same single address)',
        'Obituaries & Lodges: Paid tribute to deceased brothers D. J. Pierce ("To know him was to love him") and Robert Thompson ("Alas! we shall miss him"); granted dispensations for two new lodges',
        'Quoted Rulings: Issued 15 decisions; Maryland prints Ruling 1 (Germantown Lodge 95: W. Master ex-officio may act with any committee at will), Ruling 2 (W. Master holds authority outside lodge sessions), and Ruling 12 (Cub Creek Lodge 502: Masonic relations are separate from Church relations; lodge takes no cognizance of purely church actions)',
        'Hasty Meetings Critique: "In my opinion we have too many Lodges. Masonry is too easy to get... as soon as the Lodge closes make a break for the door seemingly afraid that we will have to stop long enough to shake hands with each other. Let us get rid of this habit at once and try the old way awhile."',
        'Unaffiliated Tax Proposal: Urged taxing unaffiliated Masons at least $2 annually to curb non-affiliation',
        'Committee Action & Successor: Jurisprudence Committee did not approve his "heroic remedy," laid the $2 resolution over, and Caswell A. Goodloe was elected Grand Master (p. 134)',
        'Audit Caveat: Printed correspondence summary quoting Morris alongside separate reporter/committee voices (not an autograph).'
      ].join('\n')
    },
    'sources/thomas-owen-morris-sr-1907-municipalities.pdf': {
      sourceUrl: 'https://archive.org/download/bookofamericanmu00leagrich/bookofamericanmu00leagrich.pdf#page=109',
      transcript: [
        '### THE BOOK OF AMERICAN MUNICIPALITIES (1907, TITLE & P. 105 — NASHVILLE)',
        'Publication: League of American Municipalities, The Book of American Municipalities: What Is What in Our Cities (1907), title & p. 105 (PDF pp. 5, 109)',
        'City Overview: Nashville, Tennessee — 1906 estimated population ~125,000; area 9.88 sq. mi.',
        'Charter & Mayor: 1883 charter revised 1901; mayor elected for a two-year term appointing park, civil service, health, and education boards with council concurrence',
        'Public Utilities: Cumberland River sand-filtered waterworks with 100 miles of mains and a 1902 municipal electric lighting plant',
        'Mayor Naming: Closing sentence states verbatim: "T. O. Morris is the present mayor of the city."',
        'Audit Caveat: National reference handbook with no byline or inauguration date; exact 1905–1907 term boundaries rest on contemporary Nashville press coverage.'
      ].join('\n')
    },
    'sources/bob-loomis-1960-navy-register.jpg': {
      sourceUrl: 'https://archive.org/details/registerofcommis1960wash/page/n484',
      transcript: [
        '### U.S. NAVY REGISTER OF COMMISSIONED & WARRANT OFFICERS (JAN. 1, 1960, P. 467)',
        'Section: LINE ENSIGNS (NAVPERS 15,018, Jan. 1, 1960, p. 467 / leaf n484)',
        'Officer: LOOMIS ROBERT CHARLES JR',
        'Source Code & Service Date: Source Code 06 (OCS); Service Date blank',
        'Designator: 1105 (Naval Reserve unrestricted line officer)',
        'Date of Present Rank: 11 20 59 (November 20, 1959)',
        'Privacy & Audit Note: Pre-cropped extract showing heading and officer line only (zero service number or SSN); names no relatives or duty station.'
      ].join('\n')
    },
    'sources/bob-loomis-1970-navy-register.jpg': {
      sourceUrl: 'https://archive.org/details/registerofcommis1970wash/page/n162',
      transcript: [
        '### U.S. NAVY REGISTER OF COMMISSIONED & WARRANT OFFICERS (JAN. 1, 1970, P. 133)',
        'Section: UNRESTRICTED LINE LIEUTENANT COMMANDERS (NAVPERS 15,018, Jan. 1, 1970, p. 133 / leaf n162)',
        'Officer: LOOMIS ROBERT CHARLES JR',
        'Service Date & Designator: Service Date 60; Designator 1100 (Regular Navy unrestricted line officer)',
        'Date of Present Rank: 10 01 68 (October 1, 1968)',
        'Privacy & Audit Note: Pre-cropped extract showing heading and officer line only (zero service number or SSN); confirms LCDR grade (distinct from full Commander) with no command assignment shown.'
      ].join('\n')
    },
    'sources/seymour-powell-jr-1831-mp-alabama-minutes.jpg': {
      sourceUrl: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1831-12-16_1_50/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protesta_1831-12-16_1_50.pdf#page=5',
      transcript: [
        '### MUTUAL RIGHTS AND METHODIST PROTESTANT (BALTIMORE, DEC. 16, 1831, P. 397)',
        'Publication: Mutual Rights and Methodist Protestant (Baltimore), Vol. 1, No. 50, Friday, December 16, 1831, p. 397 (continued pp. 398, 400)',
        'Heading & Opening: ALABAMA ANNUAL CONFERENCE — held at Lebanon, Big Swamp Circuit, Thursday, Sept. 15, 1831; Britton Capel appointed President and Seymour Powell, Secretary',
        'Big Swamp Circuit Roster: Elder George A. Campbell; Deacons James Holley, Wm. Rice, John Crumpton, John B. Purden [Purdew]; Lay Delegates Robert Mayes, Seymour Powell, John Oliver, Joseph Robertson, Wm. Kirkpatrick',
        'William Rice Actions (p. 397): Elected to elders’ orders (with Peyton Bibb, James Holley, James Meek, John B. Purdew, John Meek, Wiley J. Stanton); appointed with Abner McGehee to manage election of President (Benjamin Dulaney elected)',
        'Continuation (pp. 398 & 400): P. 398 assigns John Crumpton and Wm. Rice in charge of Big Swamp Circuit and prints "Benjamin Dulaney, Chairman / Seymour Powell, Secretary"; p. 400 acknowledges a letter from Seymour Powell without contents',
        'Audit Caveat: Collective conference minutes in print with no autograph, "Jr." suffix, or proof that the p. 400 letter enclosed these minutes.'
      ].join('\n')
    },
    'sources/seymour-powell-jr-1833-mp-lowndes-letter.jpg': {
      sourceUrl: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1833-02-22_3_8/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1833-02-22_3_8.pdf#page=1',
      transcript: [
        '### MUTUAL RIGHTS AND METHODIST PROTESTANT (BALTIMORE, FEB. 22, 1833, P. 57)',
        'Publication: Mutual Rights and Methodist Protestant (Baltimore), Vol. 3, No. 8 (Whole No. 112), February 22, 1833, front page [p. 57], cols. 1–3',
        'Dateline: RELIGIOUS INTELLIGENCE / ALABAMA / "Lowndes County, Jan. 15, 1833." (scan confirms Jan. 15, correcting OCR Jan. 1)',
        'Conference Opening: Annual Conference of the Methodist Protestant Church for the Alabama District met at Catoma camp ground, Montgomery County, Wednesday, Oct. 17, 1832; Benjamin Dulaney, President',
        'Elders & Lay Delegates: Lists Elder William Rice; Big Swamp Circuit Lay Delegates Edmund Jennings, Joseph Robertson, Seymour Powell, Owen W. Shackleford; Big Swamp (158) and Cedar Creek (255) united as Cedar Creek Circuit (district total 923)',
        'Elections & Appointments: S. Powell elected to Standing Committee (with R. Mayes & B. S. Bibb); Seymour Powell elected Secretary and alternate messenger to Georgia; William Rice stationed on Cedar Creek Circuit (under Elias Carrol, assignments by first Quarterly Meeting)',
        'Printed Signoff: "Seymour Powell, Secretary. / The above is forwarded for publication in the Methodist Protestant. Yours, &c. S. P."',
        'Audit Caveat: Printed dispatch with secretary’s name and initials "S. P." (no autograph, "Jr." suffix, familial link, or sermon).'
      ].join('\n')
    },
    'sources/seymour-powell-jr-1834-mp-certified-extracts.jpg': {
      sourceUrl: 'https://archive.org/download/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1834-01-17_4_3/sim_mutual-rights-and-methodist-protestant_mutual-rights-and-methodist-protestan_1834-01-17_4_3.pdf#page=1',
      transcript: [
        '### MUTUAL RIGHTS AND METHODIST PROTESTANT (BALTIMORE, JAN. 17, 1834, P. 17)',
        'Publication: Mutual Rights and Methodist Protestant (Baltimore), Vol. 4, No. 3 (Whole No. 159), January 17, 1834, front page [p. 17] (p. 24 misprints 1833 twice)',
        'Opening: Extracts of minutes of the Alabama District Annual Conference held at Lebanon meeting-house, Dallas County, Oct. 16–19, 1833; Britton Capel chair pro tem, Seymour Powell appointed Secretary',
        'Cedar Creek Circuit Roll: Elders *Samuel Oliver, James Holley, *William Rice, John B. Purdue (footnote: "Those marked thus (*) were absent"); Lay Delegates include Seymour Powell (482 members; district total 1,162)',
        'Elections & Stationing: Seymour Powell elected alternate lay representative to the next General Conference (behind Abner McGehee); William Rice assigned assistant to Supt. Robert C. Dunham on Cedar Creek Circuit',
        'Certification: "The above are correct extracts from the minutes. S. Powell, Secretary." (p. 24 business column also lists a letter from Powell)',
        'Audit Caveat: Printed certification only (no autograph); clearly marks William Rice absent at roll call while preserving the p. 24 1833 misprint.'
      ].join('\n')
    },
    'sources/henry-b-rustin-1901-exposition-illuminated.pdf': {
      sourceUrl: 'https://archive.org/download/arthandbooksculp00gray/arthandbooksculp00gray.pdf#page=29',
      transcript: [
        '### PAN-AMERICAN EXPOSITION ART HAND-BOOK (BUFFALO, 1901, PP. 23–24)',
        'Publication: David Gray, Art Hand-Book: Official Handbook of Architecture and Sculpture and Art Catalogue to the Pan-American Exposition (Buffalo, 1901), title, Mar. 30, 1901 concession & pp. 23–24',
        'Title & Byline: "THE EXPOSITION ILLUMINATED / BY HENRY RUSTIN / Chief of Mechanical and Electrical Bureau"',
        'Editorial Preface: Opening bracketed paragraph signed "—EDITOR." praises the dawn-like flush brightening into luminous yellow and credits Rustin’s direction (distinct from Rustin’s text)',
        'Lighting Design: Rustin explains placing clusters on low ornamental staff supports along walks so "one seeks in vain for a shadow," building intensity toward the Electric Tower visible "twenty miles or even more"',
        'Technical Innovations: First exposition reduction to eight-candle-power incandescent lamps to eliminate arc/Welsbach glare, full-current rheostat dimming from zero to full candle-power and back, and blended water-and-light fountain display in the Electric Tower niche',
        'Audit Caveat: Complete printed authorship in official concession handbook (no manuscript or autograph).'
      ].join('\n')
    },
    'sources/henry-b-rustin-1901-ewe-hazard-letter.jpg': {
      sourceUrl: 'https://archive.org/download/sim_electrical-world_1901-09-07_38_10/sim_electrical-world_1901-09-07_38_10.pdf#page=23',
      transcript: [
        '### ELECTRICAL WORLD AND ENGINEER (SEPT. 7, 1901, VOL. XXXVIII, NO. 10, PP. 385–386)',
        'Publication: Electrical World and Engineer, Vol. 38, No. 10, Sept. 7, 1901, pp. 385–386 ("Letter to the Editors: The Pan-American Electrical Hazard"; scan shows p. 386 closing & signature)',
        'Opening Context (p. 385): Cites the Aug. 24 article (p. 298) summarizing National Board of Fire Underwriters inspectors G. D. Bruin, E. A. Fitzgerald, and J. C. Forsythe’s report',
        'Rustin Rebuttal (p. 386): Calls the report’s impression "manifestly unfair," stating none of its five principal claims was true when written and alleging they served as a weapon in a quarrel between the National Board and Buffalo Board of Underwriters',
        'Inspector Critique: Notes the "evident safe position" for an insurance inspector is to condemn ("I told you so" if fire occurs), asserts nearly every U.S. electrical manufacturer’s exhibit was similarly condemned, and protests publishing findings "without the true facts of the case being brought out"',
        'Printed Signature: "BUFFALO, N. Y. / HENRY RUSTIN."',
        'Audit Caveat: Printed letter only (no handwriting); preserves Rustin’s rebuttal without adjudicating the dispute with the underwriters.'
      ].join('\n')
    },
    'sources/henry-b-rustin-1904-st-louis-guide.pdf': {
      sourceUrl: 'https://archive.org/download/worldsfairauthen00offi/worldsfairauthen00offi.pdf#page=50',
      transcript: [
        '### WORLD’S FAIR AUTHENTIC GUIDE (ST. LOUIS, 1904, FRONTISPIECE & PP. 44, 46)',
        'Publication: The Official Guide Company, World’s Fair Authentic Guide to St. Louis and the Louisiana Purchase Exposition (St. Louis, 1904), copyright, frontispiece, title & pp. 44, 46',
        'Electrical Illumination Credit (p. 44): "The electrical illumination of the Exposition was installed by Henry Rustin, late chief engineer of the Mechanical and Electrical Department of the Division of Works, and is the result of experience in lighting the grounds and buildings of the Pan-American Exposition at Buffalo."',
        'Publisher Lamp Claims: Reports over 200,000 lamps (120,000 on Main Picture; 80,000 by concessionaires and exhibitors) plus 20,000 concealed cascade globes shifting white to red to blue via switches and rheostat',
        'Ground Illumination & Plate (p. 46): Rheostats fade twilight lights up to full splendor and down to red glow at closing; references frontispiece halftone "VARIED INDUSTRIES BUILDING AT NIGHT"',
        'Audit Caveat: Publisher’s credit and lamp counts (no byline for Rustin).'
      ].join('\n')
    },
    'sources/henry-b-rustin-1904-aiee-st-louis.pdf': {
      sourceUrl: 'https://archive.org/download/transactions-american-institute-of-electrical-engineers_july-1-december-31-1902_20/transactions-american-institute-of-electrical-engineers_july-1-december-31-1902_20.pdf#page=404',
      transcript: [
        '### TRANSACTIONS OF THE AIEE, VOL. XX (PUBLISHED 1904, TITLE & P. 390)',
        'Publication: Transactions of the American Institute of Electrical Engineers, Vol. XX (covering July 1 – Dec. 31, 1902; published New York, 1904; Associates roster includes 1903 elections)',
        'Associates Entry (p. 390): "RUSTIN, HENRY, Chief Electrical and Mechanical Engineer of World’s Fair, St. Louis, Mo. — Oct. 24, 1900"',
        'Audit Caveat: Date Oct. 24, 1900 is his AIEE Associate election date (confirmed by Vol. XVII p. 787), NOT his St. Louis appointment date; no dated job offer or autograph.'
      ].join('\n')
    },
    'sources/daniel-whitman-1820-halifax-census.jpg': {
      sourceUrl: 'https://archive.org/download/populationsc18200131unit/page/n87.jpg',
      transcript: [
        '### 1820 U.S. FEDERAL CENSUS — HALIFAX COUNTY, VIRGINIA (STAMPED P. 73 / SCAN N87)',
        'Source: NARA M33 Roll 131, Halifax County, VA, stamped p. 73 (penned 308/309), scan n87, upper half, 7th head (below Sarah Lawless)',
        'Margin & Head Entry: Left margin ending in "[Me]adsville"; Row 7 "Daniel Whitman" immediately above Row 8 "William P. Carr"',
        'Cluster Significance: Juxtaposes Daniel Whitman with William P. Carr (matching Farnam entry 13906 p. 928 naming William P. Carr as husband of Elizabeth Whitman) in Meadsville, Halifax Co.',
        'Audit Caveat: Page lacks printed column headers and names only heads of household (neither Sarah nor Elizabeth is named); proximity alone proves neither marriage nor parentage.'
      ].join('\n')
    },
    'sources/daniel-whitman-1830-madison-census.jpg': {
      sourceUrl: 'https://archive.org/download/populationsc18300004unit/page/n163.jpg',
      transcript: [
        '### 1830 U.S. FEDERAL CENSUS — MADISON COUNTY, ALABAMA (STAMPED P. 81, LEFT HALF)',
        'Source: NARA M19 Roll 4, Madison County, Northern District of Alabama, stamped p. 81 (left scan n163; right continuation n164), 4th household up from bottom (between William Pelley and George Kelley)',
        'Named Head: Daniel Whitman',
        'Free White Males (8): 1 under 5; 2 aged 10–15; 2 aged 20–30; 2 aged 30–40; 1 aged 60–70',
        'Free White Females (9): 2 under 5; 2 aged 5–10; 1 aged 15–20; 2 aged 20–30; 1 aged 30–40; 1 aged 50–60',
        'Right Continuation (n164, Total 22): 4 enslaved persons (1 male 24–36; 3 females <10, 10–24, 24–36) and 1 free colored male 24–36 plus 17 free white = 22 total',
        'Audit Caveat: Male 60–69 & female 50–59 align with 1765/1772 Stow/Salem ages (vs. 79 for 1750 Boston candidate), though younger Daniel (b. 1796) exists and tallies name no individuals; preserve tension between n164 enslaved counts and Carr p. 927 pending deeds/probate.'
      ].join('\n')
    },
    'sources/daniel-whitman-1886-carr-letter-p924.jpg': {
      sourceUrl: 'https://archive.org/details/historyofdescenda00farn/page/n941/mode/1up',
      transcript: [
        '### HARRISON THOMAS CARR LETTER TO CHARLES H. FARNAM (APRIL 26, 1886 — FARNAM P. 924)',
        'Publication: Charles H. Farnam, History of the Descendants of John Whitman of Weymouth, Mass. (1889), pp. 923–929 (scan shows p. 924 opening of Apr. 26, 1886 letter from Winchester, Franklin Co., Tenn.)',
        'Editorial Context (p. 923): Entry 13904 links Capt. Daniel Whitman (b. Stow Mar. 7, 1765; d. Sept. 13, 1834) & Sarah Kast (b. Salem Apr. 3, 1772; d. May 6, 1863) and lists ten children ending with X. James Kast',
        'Opening Caveat by Carr (p. 924): Distinguishes boyhood memories ("at least sixty years old... sixty-two years ago") from fireside stories heard from grandmother and mother; describes Daniel as "bold in outline, open and confiding, robust in form, square built"',
        'Key Recollections (pp. 925–928): Lumber/store trade in New England, marriage to "Sallie Kast," Virginia land fraud, Halifax Co. village tavern c. 1808, Nov. 1829 emigration via Ross’s Landing (Dec. 24) and Christmas dinner at Gunter’s Landing (Dec. 25, 1829, "close under my grandmother’s arm"), Huntsville arrival Jan. 1, 1830, mild temper, and death at his Bedford Co., TN farm (signed "H. T. Carr")',
        'Audit Caveat: Primary for Carr’s retrospective voice only (printed initials, no autograph; contains period racial wording on p. 926); p. 923 Stow linkage conflicts with Cogswell’s 1880 Henniker history, and p. 927 enslavement claim stands in tension with 1830 Madison census n164.'
      ].join('\n')
    },
    'sources/raymond-hoyt-seeley-1856-election-sermon.jpg': {
      sourceUrl: 'https://books.google.com/books?id=IyI_Jx_1Xu4C&pg=PA1',
      transcript: [
        '### MASSACHUSETTS ANNUAL ELECTION SERMON — TITLE LEAF (BOSTON, JAN. 2, 1856)',
        'Title Leaf: "A SERMON DELIVERED BEFORE HIS EXCELLENCY HENRY J. GARDNER, GOVERNOR, HIS HONOR SIMON BROWN, LIEUTENANT-GOVERNOR, The Honorable Council, AND THE LEGISLATURE OF MASSACHUSETTS, AT THE ANNUAL ELECTION, WEDNESDAY, JAN. 2, 1856."',
        'Author & Imprint: "By RAYMOND H. SEELEY, Pastor North Congregational Church, Springfield. / BOSTON: WILLIAM WHITE, PRINTER TO THE STATE. 1856." (British Library copy BL:A0021938911, shelfmark 4485.a.5.)',
        'House Orders (pp. 3 & 5): Jan. 3, 1856 committee (Pollard, Conant, Temple; W. E. P. Haskell, Clerk) requested copy for publication; Jan. 15, 1856 Andrew Pollard reported compliance and the House ordered 4,000 copies printed',
        'Scripture & Argument (pp. 7–31): Opens on 2 Samuel 23:3–4 (both verses, correcting the Jan. 3 newspaper sketch citing only v. 3); p. 9 states theme (character & influence of good rulers); p. 11 caucus remark; pp. 20–21 compares Washington & Napoleon; pp. 30–31 addresses officeholders and prays for their families',
        'Audit Caveat: Official printed pamphlet superseding the erroneous 1857 date in Essex North (1865); House printing order does not prove distribution count; no autograph.'
      ].join('\n')
    },
    'sources/raymond-hoyt-seeley-1858-evangelist-paris.jpg': {
      sourceUrl: 'https://archive.org/download/sim_evangelist-and-religious-review_1858-08-12_29_32/sim_evangelist-and-religious-review_1858-08-12_29_32.pdf#page=1',
      transcript: [
        '### THE EVANGELIST (NEW YORK, AUG. 12, 1858, VOL. XXIX NO. 32, P. 1)',
        'Publication: The Evangelist (New York, Henry M. Field & J. G. Craighead, Editors), Vol. XXIX, No. 32 / Whole No. 1481, Thursday, August 12, 1858, p. 1, cols. 1–2',
        'Dateline & Author: EDITORIAL CORRESPONDENCE / PARIS, July 10, 1858 — "The American Chapel in Paris," signed "H. M. F." (Henry M. Field)',
        'Seeley Arrival & Dedication: Notes the American & Foreign Christian Union gave $10,000 toward the Rue de Berri chapel (near Champs Elysées), Dr. Kirk launched the work before returning to Boston, and in Feb. 1858 "Rev. Mr. Seeley, late of Springfield, Mass." arrived as successor; in May it opened before the American Minister with Seeley’s "appropriate discourse on the subject of Christian Unity"',
        'Personal Tribute: H. M. F. writes "For four years we were settled side by side on the banks of the Connecticut, and there I learned to love him," praising Seeley’s tact, judgment, and unwearied pastoral visits across Paris to young American medical students and sick or dying travelers',
        'Worship Description: Attended two Sabbaths; describes service partly Episcopal and partly Presbyterian/Congregational as a union of American Christians',
        'Audit Caveat: Observer’s printed tribute by H. M. F. (does not claim H. M. F. witnessed the May dedication or that Seeley authored the letter).'
      ].join('\n')
    },
    'sources/raymond-hoyt-seeley-1860-regeneration-london.jpg': {
      sourceUrl: 'https://archive.org/download/MN41640ucmf_4/MN41640ucmf_4.pdf#page=138',
      transcript: [
        '### REGENERATION; BEING FIVE DISCOURSES — LONDON TITLE LEAF (CA. 1860)',
        'Title & Authors: "REGENERATION; BEING FIVE DISCOURSES BY DANIEL WILSON, D.D., BISHOP OF CALCUTTA, DANIEL DE SUPERVILLE, GEORGE PAYNE, LL.D., JOHN CAIRD, D.D., R. H. SEELEY."',
        'Imprint: "LONDON: THE RELIGIOUS TRACT SOCIETY; 56, PATERNOSTER ROW; 65, ST. PAUL’S CHURCHYARD; AND 164, PICCADILLY" (undated; catalogued ca. 1860; copy bears former owner signature "E. B. Hulbert")',
        'Seeley Chapter (pp. 135–158): Half-title "THE REGENERATE AND UNREGENERATE COMPARED. BY THE REV. R. H. SEELEY." opens on Hosea 6:4 ("O Ephraim, what shall I do unto thee?...")',
        'Editorial Note & Relationship to 1851: Introductory Note states passages on secondary/immaterial points are omitted; text stops on p. 158 exactly where the Nov. 1851 American National Preacher printing begins Concluding Remarks on p. 264',
        'Audit Caveat: London abridgment of his Nov. 1851 Hosea sermon — counted ONCE as a composition, with no evidence that Seeley made the cuts.'
      ].join('\n')
    },
    'sources/mary-elizabeth-wilkins-1895-wbmi-omaha.pdf': {
      sourceUrl: 'https://books.google.com/books?id=OthMAAAAMAAJ&pg=PA116',
      transcript: [
        '### WOMAN’S BOARD OF MISSIONS OF THE INTERIOR — 27TH ANNUAL REPORT (1895, P. 116)',
        'Publication: Twenty-Seventh Annual Report of the Woman’s Board of Missions of the Interior (presented at Euclid Ave. Congregational Church, Cleveland, Oct. 29–31, 1895; Chicago: James Guilbert, 1895), title & p. 116',
        'Section: NEBRASKA BRANCH — Continued (table of Name of Society, Amount of Contributions Oct. 25, 1894 to Oct. 21, 1895, and Address of Secretary)',
        'Omaha First Church Row: "Omaha, 1st Church | 51 10 | Mrs. C. B. Rustin, 205 So. 37th St." (immediately above Omaha St. Mary’s Ave. Church)',
        'Address Cross-Check: 205 So. 37th St. matches Frederick Rustin’s 1897 Phillips Academy catalogue and Capt. Rustin’s Aug. 1900 funeral notice (preserve discrepancy with 1894 WBMI p. 125 "305 So. 37th St." & 1891 p. 111 "1623 Har[u/n]ey St.")',
        'Audit Caveat: Lists society contact address and society-wide contribution ($51.10) — proves neither a personal donation nor an autograph.'
      ].join('\n')
    },
    'sources/cowles-family-1836-farmington-ats.pdf': {
      sourceUrl: 'https://books.google.com/books?id=TZdVAAAAYAAJ&pg=RA10-PA142',
      transcript: [
        '### AMERICAN TRACT SOCIETY — ELEVENTH ANNUAL REPORT (NEW YORK, MAY 1836, P. 142)',
        'Publication: Eleventh Annual Report of the American Tract Society, Presented at New-York, May, 1836 (New York: D. Fanshaw, 1836), title & p. 142 ("MEMBERS FOR LIFE. [11th Rep.]")',
        'Farmington Sponsor Line: Right column under "Farmington" lists "Miss Lucy Benham, by Mrs. Timothy Cowles and daughters" followed by "by do." entries for Mrs. Rachel Cowles, Miss Charlotte L. Cowles, and Miss Jane E. Cowles',
        'Target Cowles Entries: "Mrs. Catharine Cowles.", "Catharine L. Cowles.", "Chauncey D. Cowles.", and "Timothy Cowles, Esq." (repeated in 13th Report, May 9, 1838, p. 183)',
        'Audit Caveat: Continuing membership roll places these Farmington individuals together without stating parentage, admission date, or individual payment; keep separate Mrs. Rachel Cowles and Charlotte L. Cowles distinct.'
      ].join('\n')
    },
    'sources/philip-godfrid-kast-1761-salem-shop-essex.jpg': {
      sourceUrl: 'https://archive.org/details/essexinstitutehi48esseuoft/page/n111/mode/1up',
      transcript: [
        '### ESSEX INSTITUTE HISTORICAL COLLECTIONS VOL. 48 (1912, P. 92 — JUNE 8, 1761 NOTICE)',
        'Publication: Essex Institute Historical Collections, Vol. 48 (1912), p. 92, bottom item (scan n111), transcribing Boston Evening Gazette, June 8, 1761',
        'Notice Summary: Announces that an apothecary’s shop is lately opened by Philip Godfrid Kast a little below the Friend’s Meeting House, opposite to the Snow Tavern in Salem, offering medicines, spices, alum, logwood, redwood, copperas, and indigo at Boston prices',
        'Chronological Value: Predates his previously archived March 24, 1766 Boston Post-Boy advertisement by nearly five years',
        'Audit Caveat: Later 1912 printed transcription (not the original 1761 newspaper page); supplies no age, family, autograph, or Lyon & Mortar sign (which appears in the 1764 notice).'
      ].join('\n')
    },
    'sources/philip-godfrid-kast-1764-lyon-mortar-essex.jpg': {
      sourceUrl: 'https://archive.org/details/historicalcollec49esse/page/n158/mode/1up',
      transcript: [
        '### ESSEX INSTITUTE HISTORICAL COLLECTIONS VOL. 49 (1913, P. 143 — JAN. 23, 1764 NOTICE)',
        'Publication: Essex Institute Historical Collections, Vol. 49 (1913), p. 143 (scan n158), transcribing Boston Gazette, Jan. 23, 1764 (note Jan. 2 Boston Post line above belongs to the preceding item)',
        'Shop Heading: Philip Godfrid Kast announces London-imported apothecary wares sold wholesale or retail at his shop "at the Sign of the Lyon and Mortar, in Salem"',
        'Selected Goods: Medicinal elixirs, smelling bottles, marble mortars, glass-stoppered double-flint bottles, best and common lancets, teeth-drawers, complete sets of pocket instruments in silver-tipped pouches, spices, and dyestuffs',
        'Mail-Order Invitation: "Gentlemen Practitioners and others will be used as well by Letters, as if present themselves."',
        'Audit Caveat: Later 1913 printed transcription with no surviving letter attached or proof of authorship; connection between the Salem apothecary and the 1781 Londonderry estate remains provisional.'
      ].join('\n')
    },
    'sources/seymour-powell-sr-1799-oglethorpe-tax.jpg': {
      sourceUrl: 'https://vault.georgiaarchives.org/digital/collection/tax/id/12991',
      transcript: [
        '### OGLETHORPE COUNTY, GEORGIA TAX DIGEST — 1799 (CAPT. ISAAC COLLIER’S DISTRICT, P. 31)',
        'Source: Georgia Archives, Oglethorpe County Tax Digests (1795–1799), Capt. Isaac Collier’s District, p. 31, entry no. 36, image 12991',
        'Adjacent Entries: No. 34 Edward Powell (300 & 175 ac L.C., 12 enslaved); No. 35 Thomas Powell (1 white poll, $0.31¼); No. 36 Seym[o/u]r Powell',
        'Seymour Powell Row (No. 36): Oglethorpe County, 522 acres 2nd-quality oak & hickory on Long Creek (L.C.), 16 enslaved people, land value $354.96, granted to Thomas Rutledge, adjoining George Young, tax $6.55¼',
        'Audit Caveat: Official tax register with no "Sr." suffix or personal signature; compare continuity across 1800 (422 ac, Geo. Lumpkin), 1801 (522 ac), and 1802 (522 ac).'
      ].join('\n')
    },
    'sources/seymour-powell-sr-1802-oglethorpe-tax.jpg': {
      sourceUrl: 'https://vault.georgiaarchives.org/digital/collection/tax/id/13304',
      transcript: [
        '### OGLETHORPE COUNTY, GEORGIA TAX DIGEST — 1802 (CAPT. COLLIER’S DISTRICT, P. 39)',
        'Source: Georgia Archives, Oglethorpe County Tax Digests (1800–1805), Capt. Collier’s District Continued, p. 39, entries nos. 57–59, image 13304',
        'Seymour Powell Row (No. 57): Oglethorpe County, 522 acres 2nd-quality land on Long Creek (L.C.), 14 enslaved people, granted to Thos. Rutledge, adjoining Geo. Young, tax $5.99¼ (also named adjoining Alexander Brown on line 49)',
        'Companion Returns (Nos. 58–59): Immediately followed by No. 58 "for Thomas Powell" (1 enslaved, tax $0.62½) and No. 59 "for Edward W. Powell" (1 single poll, tax $0.31¼)',
        'Audit Caveat: Official county digest with no personal signature or "Sr." suffix; compare separate deceased Edward Powell entry on p. 38 and separate John Powell 300-ac entry on 1801 p. 38.'
      ].join('\n')
    },
    'sources/timothy-cowles-1815-major-15th-regt.jpg': {
      sourceUrl: 'https://archive.org/details/publicre1817unse/page/n352/mode/1up',
      transcript: [
        '### PUBLIC RECORDS OF THE STATE OF CONNECTICUT VOL. XVII (MAY 1815, P. 309)',
        'Publication: The Public Records of the State of Connecticut, Vol. XVII, Douglas M. Arnold, ed. (2000), May 1815 session, pp. 308–309 (scan n352)',
        'Appointing Formula (p. 308): "This Assembly do appoint..." (opening the general militia officer slate; Jesse Smith appointed Lt. Col. Commandant of the 15th Regt. and distinct George Cowles Lt. Col. Commandant of the 17th Regt.)',
        'Target Entry (p. 309, line 6): "Timothy Cowles Esquire Major of the 15th Regiment of Militia in this State." (between Amos Hunt, 14th Regt., and Ezra Adams, 18th Regt.)',
        'Chronological Value: Identifies the exact legislative session bridging Timothy Cowles’s Captain (1811–15) and Major (1816–19) Connecticut Register listings',
        'Audit Caveat: Separate Governors Foot Guards and Horse Guards rank dates (May 15 and April 15, 1815) printed below do not date Cowles’s appointment; supplies no signed commission, exact day, place, or field service.'
      ].join('\n')
    },
    'sources/timothy-cowles-1836-yale-corporation-register.jpg': {
      sourceUrl: 'https://archive.org/details/greensconnectic183640gree/page/n95/mode/1up',
      transcript: [
        '### GREEN’S CONNECTICUT ANNUAL REGISTER (1836, P. 92 — YALE CORPORATION ROSTER)',
        'Publication: Green’s Connecticut Annual Register for 1836, "Colleges and Academies — Yale College, New Haven (Founded in 1700), Corporation," pp. 91–92 (scans n94–n95; Senate roll on scan n26)',
        'Continuing Corporation List (p. 92): Hon. Charles Hawley, Hon. John Stewart, Hon. Nathan Daboll, Rev. Loren P. Hickok, Hon. Theron Rockwell, "Hon. Timothy Cowles.", Hon. Joel Hinman (followed by Treasurer Wyllys Warner, Esq., Steward Caleb Mix, Esq., and President Rev. Jeremiah Day’s faculty)',
        'Companion Senate Roll (scan n26): Lists "Dist. No. 3, TIMOTHY COWLES." third among 21 State Senators (matched to Farmington via the 1850 Register p. 22 vote table for the 1835 contest: Cowles 1,331 vs. Mitchell 1,310)',
        'Audit Caveat: Printed annual roster establishes ex officio listing only, not meeting attendance or authorship; inspect Yale RU 307 (Series I, FILM HM 49, box 7, reel 5, July 1829–July 1857) for original Corporation minutes.'
      ].join('\n')
    },
    'sources/timothy-cowles-1852-farmington-savings-bank.jpg': {
      sourceUrl: 'https://archive.org/details/connecticutregis00unse/page/n792/mode/1up',
      transcript: [
        '### THE CONNECTICUT REGISTER FOR 1852 (P. 175 — SAVINGS BANKS AND SOCIETIES)',
        'Publication: The Connecticut Register: Being a State Calendar of Public Officers and Institutions in Connecticut, for 1852 (Hartford: Brown and Parsons, 1852), "Savings Banks and Societies — Annual Meetings in June," p. 175 (scan n792)',
        'Officers Table (Row 6): Farmington | Inc. 1851 | President: Timothy Cowles | Treasurer: Simeon Hart',
        'Deposits Table (Row 6): 63 Depositors | $1,698 Deposits | $1,698 Deposited During the Year (Withdrawn, Expenses, and Dividends blank in inaugural year)',
        'Companion 1853 Return: The 1853 Register (pp. 170–171) again lists President Timothy Cowles and Treasurer Simeon Hart with 194 depositors and $10,422 in deposits',
        'Audit Caveat: Printed institutional return without personal signature or authorship of figures; check original bank charter and 1851–53 board minutes against Hurlburt’s retrospective 1851–53 term (p. 210).'
      ].join('\n')
    },
    'sources/simeon-dickerman-1804-mount-holly-baptist-clerk.jpg': {
      sourceUrl: 'https://archive.org/download/vermonthistorica03heme/vermonthistorica03heme.pdf#page=863',
      transcript: [
        '### VERMONT HISTORICAL GAZETTEER VOL. III (1877 IMPRINT, P. 847 — MOUNT HOLLY BAPTIST CHURCH)',
        'Publication: Abby Maria Hemenway, ed., The Vermont Historical Gazetteer, Vol. III (Claremont, NH, 1877 imprint superseding IA 1867 metadata), Dr. John Crowley, "Mt. Holly," p. 847 (PDF p. 863; with pp. 845–849, 851)',
        'Church Organization (Sept. 6, 1804): Dismissed by council (Elder William Harrington moderator, Elder Sylvester Haynes clerk) from Wallingford; "The Mt. Holly church on the same day organized by choosing Bro. Edmund Bryant, moderator, and Bro. Simeon Dickerman, church clerk. It numbered at the start about 30 members, 12 of whom were males."',
        'Quoted Minutes Opening (pp. 847–848): "Agreed to have their church meetings the second Saturday of every month." Followed by Oct. 10, 1804 vote at Capt. Kinney’s house to pay $30 to Levi Clark for Bro. Cyrus Andrus, and Nov. 1805–June 1812 votes (incl. two distinct printed Nov. 12, 1805 "2d" votes needing comparison with the original minute book)',
        'Companion Tenure Entries (pp. 849, 851): Page 849 states Simeon Dickerman was first clerk officiating till 1828 (succeeded by Daniel Packer); p. 851 lists him as Mount Holly town clerk in 1794, 1795, and 1796 (keep Merritt H., Isaac, Lyman, and Hiram Dickerman separate)',
        'Audit Caveat: Only the quoted corporate minutes are primary in transmission; clerkship dates are Crowley’s historical account and supply no autograph or proof that Simeon penned every entry.'
      ].join('\n')
    },
    'sources/isaac-dickerman-1740-newhaven-vr-p271.jpg': {
      sourceUrl: 'https://archive.org/details/vitalrecordsofne01orde/page/n288/mode/1up',
      transcript: [
        '### VITAL RECORDS OF NEW HAVEN, PART I (1917, P. 271 [613] — SEPT. 16, 1740 BIRTH)',
        'Publication: Vital Records of New Haven, 1649–1850, Part I (Connecticut Historical Society, 1917), p. 271 [613], scan n288 (companion p. 280 [630] scan n297)',
        'Birth Entry (p. 271): "Isaac the son of Samuel Dickerman Was Born the 16th day of september anno Domini 1740" (following John, son of Lawrence Clinton; distinct Timothy, son of Joseph Dickerman, born July 15, 1740 appears below)',
        'Companion Marriage (p. 280 [630]): "Samuel Dickerman And Mary Alling both of New Haven Were Joyned in Marriage to Each other the 6th day of Decemr Annoqe Domini 1739 pr Isaac Dickerman Esqr Justice of peace" (older namesake JP)',
        'Audit Caveat: The 1740 birth omits the mother’s name, and neither 1739/1740 entry by itself proves that this infant was the 1765 North Haven groom or Revolutionary officer.'
      ].join('\n')
    },
    'sources/isaac-dickerman-1781-newhaven-vr-p430.jpg': {
      sourceUrl: 'https://archive.org/details/vitalrecordsofne01orde/page/n447/mode/1up',
      transcript: [
        '### VITAL RECORDS OF NEW HAVEN, PART I (1917, P. 430 [209] — JAN. 14, 1781 BIRTH)',
        'Publication: Vital Records of New Haven, 1649–1850, Part I (Connecticut Historical Society, 1917), p. 430 [209], scan n447 (companion Lyman birth on p. 420 [189], scan n437)',
        'Birth Entry (p. 430): "Alling ye Son of Isaac Dickerman and Sibel Dickerman was born January 14th 1781" (between William Ventres and Merel Gaylord; retain printed spelling "Alling" vs. later parish history "Allen")',
        'Companion Birth (p. 420): "Lyman ye Son of Isaac & Sibel Dickerman was born may 12 1774" (supplementing Amasia 1771 p. 390 and Sibel 1783 p. 433)',
        'Audit Caveat: Both entries name Isaac and Sibel together without stating Sibel’s maiden surname or directly proving the mother of Simeon (born July 20, 1766, p. 377).'
      ].join('\n')
    },
    'sources/deacon-john-whitman-1722-mass-house-p169.jpg': {
      sourceUrl: 'https://archive.org/download/journalsofhouseo03massuoft/journalsofhouseo03massuoft.pdf#page=21',
      transcript: [
        '### JOURNALS OF THE HOUSE OF REPRESENTATIVES OF MASSACHUSETTS VOL. III (P. 169)',
        'Publication: Journals of the House of Representatives of Massachusetts, Vol. III (Massachusetts Historical Society, 1922), p. 169 ("VOTES Of the House of Representatives. Jovis 8 Die Martii, 1721" = Thursday, March 8, 1721/22 Old Style)',
        'House Instruction: "Voted, That Mr. Clark, Major Fullum and Mr. Whitman, Go up to his Excellency and the Board, to Inquire, Whether John Penhallow Esqr. &c. that can give Evidence against Mnosieur [sic] Casteen, on behalf of our Sovereign Lord the King, have been Ordered to come to Boston, according to the Vote of this House on the 17th of November past."',
        'Companion Stow Returns (pp. 3, 85–86): Both the May 31, 1721 and August 23, 1721 town rolls return "Stow, Mr. John Whitman"',
        'Audit Caveat: Records the House’s committee instruction in the clerk’s words; provides neither a personal oath signature nor a recorded answer by Whitman.'
      ].join('\n')
    },
    'sources/deacon-john-whitman-1736-township-no6-resolve.jpg': {
      sourceUrl: 'https://archive.org/download/actsresolvespass3440mass/actsresolvespass3440mass.pdf#page=312',
      transcript: [
        '### MASSACHUSETTS PROVINCE LAWS, RESOLVES 1736 — CHAPTER 104 (PP. 306–307)',
        'Publication: Acts and Resolves of the Province of the Massachusetts Bay, Resolves, 1736, Ch. 104 ("Vote for Proprietrs Meeting in Several New Townships"), pp. 306–307 (Passed December 17, 1736; Council XVI, 393)',
        'Target Provision (p. 306): Empowers "...John Whitman of Stow in like manner to Assemble & Convene the Grantees or proprietors of the Township Number Six; lying in the line of Towns between the Rivers of Connecticutt & Merrimack" (editorial fn. 1 on p. 307 identifies No. 6 as Henniker, New Hampshire)',
        'Surname Variant Caveat (Ch. 230, p. 226): Earlier Jan. 15, 1735/36 resolve prints "John Whitcomb Esqr &c" with fn. 2 noting "Whitman" in State Library copy of Council XVI, 276 (do not silently merge without original)',
        'Audit Caveat: Legislative convening authority proves neither that Whitman held a meeting, nor personal military service, nor settlement in Township No. 6 (compare posthumous Feb. 24, 1774 Ch. 121 replacement resolve p. 770).'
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
