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
        'Baltimore-area interior designer known professionally and to family as "Carter." Eldest child of Ric and Margaret (Powell) Bryant, she redesigned the kitchen and helped redesign some other rooms of the farmhouse at her parents’ 100-acre 3 Blessings Christmas Tree Farm in White Hall, Maryland — work highlighted in American Farmhouse Style — and married Samuel Lang on September 12, 2015, uniting the Lang–Moag and Bryant–Herring–Powell lineages.',
      tidbits: [
        {
          title: 'Featured in American Farmhouse Style (June/July 2025 Cover & Oct. 20, 2026 Feature)',
          text: 'Redesigned the kitchen — including a separate baking wall and bar shelving tailored for easy guest entertaining — and helped redesign some other rooms of her parents’ White Hall farmhouse on the 100-acre 3 Blessings Christmas Tree Farm (NOT whole-house architecture). Her firm, Carter Bryant Interiors & Gardens, is credited for the kitchen redesign collaboration (with ADR Builders and Hensel Road Woodworks) in its White Hall portfolio and in stylist Limonata Creative’s online gallery caption for the June/July 2025 American Farmhouse Style (Vol. 10, No. 3) cover (photography by East & Lane / Keyanna Bowen, styling by Limonata Creative, decor by Prop Up Shop; no writing or photography credit for Bryant), alongside Emma Dorsey’s October 20, 2026 web feature "A Maryland Tree Farm Rooted in Tradition and Design."',
          confidence: 'verified'
        },
        {
          title: 'Carter Bryant Interiors & Gardens (Public Studio Profile)',
          text: 'The firm’s public Houzz profile for Carter Bryant Interiors & Gardens describes its studio work in a collective voice bridging interiors and outdoor living and lists a Rhode Island School of Design BFA in its Awards field without a graduation year, discipline, or individual degree verification.',
          confidence: 'verified'
        },
        {
          title: 'September 12, 2015 Wedding',
          text: 'Married Samuel Lang on September 12, 2015, bridging Maryland’s Baltimore County / Carolina / Virginia Bryant–Herring–Powell lines with the Lang–Moag–Swanson–Plattner archive.',
          confidence: 'verified'
        },
        {
          title: 'Namesake Third of "3 Blessings"',
          text: 'Along with younger brothers Rustin and Freddy (Frederic Jackson Bryant), Carter is one of the three Bryant children honored in the name of their father’s White Hall farm, 3 Blessings Christmas Tree Farm.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Core anchor node on the Bryant–Herring–Powell side; linked to spouse Samuel Lang (defined in paternal.js) and father Ric Bryant here, while maternal edges to Margaret Powell Bryant are defined in powell-morris.js. At Three Blessings Tree Farm she redesigned the kitchen and helped redesign some other rooms (she did NOT design the house); June/July 2025 American Farmhouse Style (Vol. 10 No. 3) cover credits appear in the stylist’s online caption and firm portfolio (no writing/photography credit for Bryant; print vs. Oct. 20, 2026 web feature wording not yet compared). Identity-open lead: RISD Digital Commons (Collection 2011, Event 3, May 21, 2011) lists a "Carter Bryant" among Apparel Design Senior Thesis Collections presenters — kept strictly unattributed (no garments or degree assigned without an independent link, as the firm’s Houzz profile states neither graduation year nor discipline).',
      nextLookups: [
        'Compare full print/PDF pages of the June/July 2025 American Farmhouse Style (Vol. 10, No. 3) issue against the October 20, 2026 web feature for the White Hall kitchen and room redesign.',
        'Check the RISD 2011 apparel design graduate catalog before attributing the May 21, 2011 Senior Thesis Collections presenter listing to Caroline "Carter" Bryant.'
      ],
      sources: [
        { label: 'University of Maryland Athletics — Rustin Bryant 2014 Lacrosse Roster Bio (names parents & siblings)', url: 'https://umterps.com/sports/mens-lacrosse/roster/rustin-bryant/3104' },
        { label: 'American Farmhouse Style — "A Maryland Tree Farm Rooted in Tradition and Design" by Emma Dorsey, photos by East & Lane / Keyanna Bowen (Oct. 20, 2026)', url: 'https://americanfarmhousestyle.com/a-maryland-tree-farm-rooted-in-tradition-and-design/' },
        { label: 'Limonata Creative Published Gallery — American Farmhouse Style June/July 2025 (Vol. 10, No. 3) Cover & Design Credits (Carter Bryant Interiors & Gardens; No Writing/Photo Credit)', url: 'https://www.limonatacreative.com/work/published-gallery?itemId=3eaogt1obyupgmhljbf6anbtsad145-2t9mx-syshz' },
        { label: 'Carter Bryant Interiors & Gardens — Three Blessings Tree Farm Kitchen Redesign Collaboration (White Hall, MD)', url: 'https://carterbryantinteriorsandgardens.com/three-blessings-tree-farm-1' },
        { label: 'Houzz — Carter Bryant Interiors & Gardens Public Portfolio Profile (Collective Studio Statement)', url: 'https://www.houzz.com/professionals/interior-designers-and-decorators/carter-bryant-interiors-and-gardens-pfvwus-pf~25965771' },
        { label: 'RISD Digital Commons — Collection 2011 Senior Thesis Runway Event 3 (May 21, 2011 — Identity-Open Lead Only)', url: 'https://digitalcommons.risd.edu/collectionrunway/2011/Show/3/' },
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
          title: '2012–2014 Maryland Terrapins Game Recaps & Final 2014 Season Statistics',
          text: 'Official University of Maryland 2012 men’s lacrosse game recaps (pp. 15–17) record sophomore attackman Rustin Bryant scoring his first career goal in the fourth quarter (7:41 remaining, off a feed from John Haus) during the Feb. 18, 2012 12–6 opener over Hartford, assisting the opening man-up goal in the Feb. 24 16–11 win at Georgetown, and assisting the 10–0 goal in the Mar. 10 17–4 win over Marist. Official 2014 overall individual statistics (all games through May 24, 2014; team 13–4) record #6 Rustin Bryant playing 17 games (0 starts) with 6 goals (4 extra-man/UP), 6 assists (12 points), 14 shots (.429), 11 SOG (.786), 4 ground balls, and 1 caused turnover (statistical line only; no player statement, and URL date differs from the May 24, 2014 cutoff).',
          confidence: 'verified'
        },
        {
          title: 'Two-Generation Advisory Team at RCR Wealth Advisors & Civic Board Service',
          text: 'Serves alongside father Ric Bryant as Assistant Vice President / Financial Advisor with RCR Wealth Advisors of Janney Montgomery Scott in Towson, Maryland, and is independently listed on the public Board of Directors roster of the My Neighbors Foundation (undated listing without officer title or personal writing, corroborating the affiliation cited in his Janney team biography).',
          confidence: 'verified'
        },
        {
          title: 'Middle Name Honors Great-Grandmother Mary Wilkins Rustin',
          text: 'Carries "Rustin" in honor of his maternal great-grandmother Mary Wilkins Rustin, linking the modern Bryant brothers directly to the maternal Powell–Rustin heritage.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Official umterps.com Terrapins athletic bio explicitly names parents Ric and Margaret Bryant and siblings Carter and Jack (Frederic Jackson "Freddy" Bryant); June 10, 2010 Baltimore Sun feature documents his All-Metro Boys Lacrosse Player of the Year honor and three straight Hereford HS state titles; 2012 Maryland final release (pp. 15–17) and 2014 final season statistics (through May 24, 2014: #6, 17 GP, 6G, 6A, 4 UP) document collegiate scoring (team recaps/stats, not personal writing). My Neighbors Foundation’s public Board of Directors page independently corroborates his Janney/RCR civic affiliation (no dates of service, officer title, or personal writing established).',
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
        'Archive remaining 2013–2014 University of Maryland Terrapins lacrosse game recaps, signed My Neighbors Foundation board letters, or RCR event programs as desired.'
      ],
      sources: [
        { label: 'The Baltimore Sun — 2010 All-Metro Boys Lacrosse Player of the Year (June 10, 2010, p. D6)', url: 'https://www.newspapers.com/image/252375884/' },
        { label: 'University of Maryland Athletics — Rustin Bryant 2014 Lacrosse Roster Bio', url: 'https://umterps.com/sports/mens-lacrosse/roster/rustin-bryant/3104' },
        { label: 'University of Maryland Athletics — 2012 Men’s Lacrosse Final Release Game Recaps (pp. 15–17: Hartford, Georgetown & Marist)', url: 'https://static.umterps.com/custompages/old_site/pdf/m-lacros/2011-12/release/release_final.pdf#page=15' },
        { label: 'University of Maryland Athletics — 2014 Men’s Lacrosse Overall Individual Statistics (through May 24, 2014: #6, 17 GP, 6G/6A, 4 UP)', url: 'https://umterps.com/sports/2018/7/6/874057.html' },
        { label: 'University of Maryland Athletics — 2010 Incoming Men’s Lacrosse Class Announcement', url: 'https://umterps.com/news/2010/6/30/207267988' },
        { label: 'RCR Wealth Advisors / Janney Montgomery Scott — Team Profile', url: 'https://advisor.janney.com/rcrwealthadvisors/who-we-are/our-team/' },
        { label: 'My Neighbors Foundation — Who / Board of Directors Roster (Public Non-Vital Corroboration; Undated, No Officer Title)', url: 'https://myneighborsfoundation.org/who/' }
      ]
    },

    {
      id: 'jack-bryant',
      name: 'Frederic Jackson "Freddy" Bryant',
      nicknames: ['Freddy', 'Jack', 'Fred Bryant'],
      dates: 'Living',
      birthPlace: 'Baltimore area, Maryland',
      branch: 'bryant',
      generation: 0,
      status: 'verified',
      tagline: 'UX/UI designer & director (Penn State ’16, Moxie Sozo); youngest of Ric & Margaret Powell Bryant’s three children',
      summary:
        'Youngest child of Frederic Morse "Ric" Bryant IV and Margaret (Powell) Bryant, and younger brother of Caroline "Carter" Bryant and James "Rustin" Bryant. Known to family as "Freddy" (and listed as "Jack" in brother Rustin’s University of Maryland athletic bio), his full name Frederic Jackson Bryant carries forward the Bryant family’s five-generation Frederic naming tradition and makes him one of the three children honored in the name of 3 Blessings Christmas Tree Farm. Professionally credited as Fred Bryant (Penn State B.A. in Integrative Arts, 2016), he has built a UX/UI design and direction career through Fred Bryant, LLC and agency Moxie Sozo.',
      tidbits: [
        {
          title: 'UX/UI Design Career & Moxie Sozo Direction Credits (Penn State ’16)',
          text: 'Working professionally as Fred Bryant (with full name Frederic Jackson Bryant on his public portfolio and résumés), he earned a B.A. in Integrative Arts from Penn State (2016), founded Fred Bryant, LLC (UX consulting, 2013–present per his 2026 résumé), and served at Moxie Sozo as UX & UI Designer (2019–2021) and Director of UX & UI (2021–2025). Moxie Sozo independently credits him for UI/UX Direction on five collaborative brand projects — Bubbies, Mauna Loa, LOVO Chocolate, Great Lakes Wellness, and Cave Pets — alongside a 15-project public portfolio register including detailed Moxie Sozo case studies credited to him as UI + UX Director for Kodiak Cakes (listed 2024: eCommerce shopping, subscriptions & collage identity), Mighty Swell (listed 2024: custom beverage finder & sub-brand worlds), and Visit Bend (listed 2019–2024: tourism partnerships, local-business engagement, visual identity & fly-fishing Experiences screen). Caveat: portfolio project narratives are unsigned and written in team language — individual copywriting, photography, coding, and sole authorship are unverified, and project years do not establish publication or employment dates.',
          confidence: 'verified'
        },
        {
          title: '2025 Ad Club Colorado & One Club Denver Team Credits & 2021 Clutch Interview',
          text: 'Independent industry listings credit Fred Bryant as UI/UX Director on collaborative Moxie Sozo teams (no personal award or individual authorship of unsigned narratives, logos, packaging, or code inferred; award years alone do not date the work): Ad Club Colorado’s The Fifty 2025 (pp. 19 & 83) lists him among six team members on Mama Bird (dated 2024 on his portfolio) and four on City of Seaside (distinct from Visit Bend and absent from his 15-project archive), while The One Club’s 2025 Denver Awards separately record team wins with Interactive Director Sean Bradley for Mama Bird (DEN25_DE005S, Silver) and City of Seaside (DEN25_IN006B, Bronze; credits may derive from the same agency submissions). Earlier, an October 13, 2021 edited Clutch telephone interview on Brival’s profile identifies him as UI/UX Designer at Moxie Sozo describing project kickoff and design handoff (note location discrepancy: the reviewer card prints Boulder, Wyoming while the Background answer states the Boulder, Colorado area; exact unedited wording and interview date unverified).',
          confidence: 'verified'
        },
        {
          title: 'Published Essay: "All Roads Lead to Brand Success" (Oct. 2, 2024)',
          text: 'Authored the bylined Moxie Sozo essay "All Roads Lead to Brand Success" (published Oct. 2, 2024; updated Oct. 7, 2024), examining how UX strategy aligns business and consumer objectives into intentional omnichannel digital journeys and flexible, humanistic brand personas.',
          confidence: 'verified'
        },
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
        'Full name Frederic Jackson Bryant ("Freddy") confirmed directly by family; canonical node ID kept as jack-bryant for cross-link continuity (also appears as "Jack" in Rustin’s umterps.com roster bio). Public portfolio (fredbryant.co — including Kodiak Cakes, Mighty Swell, and Visit Bend UI + UX Director case studies/visuals), 2024/2026 résumés, independent Moxie Sozo credits, Oct. 13, 2021 Clutch Brival edited interview (preserving the reviewer card’s Boulder, WY vs. Background text’s Boulder, CO discrepancy), Ad Club Colorado The Fifty 2025 (pp. 19 & 83), and The One Club 2025 Denver Awards (DEN25_DE005S Silver for Mama Bird; DEN25_IN006B Bronze for City of Seaside) match the professional identity contextually without asserting family kinship; unsigned team-voice narratives, packaging, logos, coding, and personal award ownership are not assigned individually.',
      nextLookups: [
        'Seek recorded Moxie Sozo presentations, a signed City of Seaside visitor-bureau case study, or independent credit announcements for Kodiak Cakes, Mighty Swell, and Visit Bend, and add family-supplied milestones as desired.'
      ],
      sources: [
        { label: 'Family Confirmation (Frederic Jackson "Freddy" Bryant)', url: '' },
        { label: 'University of Maryland Athletics — Rustin Bryant 2014 Lacrosse Roster Bio (names siblings Carter & Jack)', url: 'https://umterps.com/sports/mens-lacrosse/roster/rustin-bryant/3104' },
        { label: 'Moxie Sozo — "All Roads Lead to Brand Success" by Fred Bryant (Oct. 2, 2024)', url: 'https://moxiesozo.com/ideas/all-roads-lead-to-brand-success' },
        { label: 'Clutch — Brival Review: Edited Telephone Interview With Fred Bryant, UI/UX Designer at Moxie Sozo (Oct. 13, 2021; Card WY vs. Text CO Discrepancy Preserved)', url: 'https://clutch.co/profile/brival' },
        { label: 'Ad Club Colorado — The Fifty 2025 Annual (pp. 19 & 83: Moxie Sozo UI/UX Director Team Credits on Mama Bird & City of Seaside — Cite-Only)', url: 'https://static1.squarespace.com/static/5a988196f2e6b1a42b0fe8ab/t/697a8deb9c03b33d9dec59cf/1769639403952/theFifty2025_010426_M_Digital.pdf#page=10' },
        { label: 'The One Club for Creativity — 2025 Denver Awards: City of Seaside Website Bronze (DEN25_IN006B, Moxie Sozo Team Credit: Fred Bryant UI/UX Director)', url: 'https://www.oneclub.org/awards/denver/-award/60030/city-of-seaside-website/' },
        { label: 'The One Club for Creativity — 2025 Denver Awards: Mama Bird Brand Identity & Packaging Silver (DEN25_DE005S, Moxie Sozo Team Credit: Fred Bryant UI/UX Director)', url: 'https://www.oneclub.org/awards/denver/-award/59963/brand-identity-and-packaging-design/' },
        { label: 'Frederic Jackson Bryant — Public Résumé (2026 PDF: Penn State ’16, Fred Bryant LLC & Moxie Sozo)', url: 'https://www.fredbryant.co/wp-content/themes/fjbryant/assets/PDF/FredericJacksonBryant-Resume-2026.pdf' },
        { label: 'Frederic Jackson Bryant — Selected Works Portfolio Archive (15 Projects)', url: 'https://www.fredbryant.co/archive' },
        { label: 'Fred Bryant Portfolio — Kodiak Cakes Case Study (Moxie Sozo, UI + UX Director; Unsigned Team Narrative)', url: 'https://www.fredbryant.co/projects/kodiak-cakes/' },
        { label: 'Fred Bryant Portfolio — Mighty Swell Case Study (Moxie Sozo, UI + UX Director; Unsigned Team Narrative)', url: 'https://www.fredbryant.co/projects/mighty-swell/' },
        { label: 'Fred Bryant Portfolio — Visit Bend Case Study (Moxie Sozo, UI + UX Director; Unsigned Team Narrative)', url: 'https://www.fredbryant.co/projects/visit-bend/' },
        { label: 'Fred Bryant Portfolio — Visit Bend Fly-Fishing Experiences Screen Image (Cite-Only; UI + UX Direction Credit, No Photo/Code Credit)', url: 'https://www.fredbryant.co/wp-content/uploads/2024/07/opt-009-FredBryant-Portfolio-VisitBend.jpg' },
        { label: 'Moxie Sozo — Independent UI/UX Direction Credit: Bubbies (also credited on Mauna Loa, LOVO, Great Lakes Wellness & Cave Pets)', url: 'https://moxiesozo.com/work/bubbies' }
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
          title: 'Alex. Brown & Sons to Forbes-Ranked RCR Wealth Advisors (FINRA Verified)',
          text: 'Built a long Baltimore wealth-management career starting at storied Alex. Brown & Sons (Director) and continuing as Managing Director of RCR Wealth Advisors / Janney Montgomery Scott LLC in Towson, honored among Forbes Best-in-State Wealth Management Teams. Public FINRA BrokerCheck records (CRD #1697941, "FREDERIC MORSE BRYANT IV") document his Towson broker registration with Janney beginning June 28, 2002 and investment adviser registration beginning December 16, 2004 (distinct Janney registration category dates rather than career-start dates).',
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
        'July 14 and October 20, 1985 Baltimore Sun engagement and wedding reports independently verify parents Frederic M. Bryant 3rd & Mary Bryant of Ruxton, Washington College degree, and marriage to Margaret Cannon Rustin Powell at Episcopal Church of the Good Shepherd; FINRA BrokerCheck CRD #1697941 (distinct from father Fred III’s CRD #33974) confirms Towson Janney Montgomery Scott LLC broker (June 28, 2002) and IA (Dec. 16, 2004) registrations.',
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
        { label: 'FINRA BrokerCheck — Frederic Morse Bryant IV (CRD #1697941, Janney Montgomery Scott LLC Towson Registration)', url: 'https://files.brokercheck.finra.org/individual/individual_1697941.pdf' },
        { label: 'RCR Wealth Advisors / Janney Montgomery Scott — Leadership Team Profile', url: 'https://advisor.janney.com/rcrwealthadvisors/who-we-are/our-team/' },
        { label: 'Maryland Christmas Tree Association — 3 Blessings Christmas Tree Farm Directory', url: 'https://www.marylandchristmastrees.org/mcta-member-directory/3-blessings-christmas-tree-farm' },
        { label: 'University of Maryland Athletics — Rustin Bryant 2014 Lacrosse Roster Bio', url: 'https://umterps.com/sports/mens-lacrosse/roster/rustin-bryant/3104' },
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
      tagline: 'Towson HS ’51, W&L ’55 alumnus, 34-year Alex. Brown & Sons registered representative & Baltimore philanthropist',
      summary:
        'The Camden schedule shows a seven-year-old son, Fred Jr., born in South Carolina, in the household of Fred and Inez Bryant. The 1950 Kingston Road return lists Frederic, age 17, with Frederic and Inez W. Bryant.',
      tidbits: [
        {
          title: '34-Year Registration at Alex. Brown & Sons (1960–1994, FINRA BrokerCheck)',
          text: 'Public FINRA BrokerCheck records (CRD #33974, cover and PDF p. 5, explicitly naming "FREDERIC MORSE BRYANT III") record securities registration with historic Baltimore investment bank Alex. Brown & Sons Incorporated from July 21, 1960 to August 8, 1994 — distinct from son Frederic Morse Bryant IV’s FINRA record (CRD #1697941) and establishing a two-generation Alex. Brown & Sons tenure (regulatory registration history alone does not establish kinship or university degree).',
          confidence: 'verified'
        },
        {
          title: 'Camden, SC Origins to Kingston Rd., Towson (1940 & 1950 Censuses)',
          text: 'The two schedules give the family’s residences in 1940 and 1950. Neither establishes the date of the move.',
          confidence: 'strong-lead'
        },
        {
          title: 'Towson HS ’51, Washington & Lee (1952–54) & Univ. of Maryland 1956 B.A. Candidate',
          text: 'Attended Towson High School (Class of 1951) and Washington and Lee University (1952–54 Calyx yearbooks; Phi Gamma Delta; he and wife Mary Herring Bryant are recognized together in W&L’s 1749 Circle and Doremus Society donor rolls). Following his July 17, 1955 Baltimore Sun engagement notice (referencing both W&L and the University of Maryland), the June 9, 1956 University of Maryland Commencement Exercises program (College Park, pp. 11–12) lists "Frederic Morse Bryant, III, Maryland" among College of Arts and Sciences Bachelor of Arts candidates (caveat: the program lists candidates and does not independently document actual degree conferral).',
          confidence: 'verified'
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
        'July 17, 1955 Baltimore Sun engagement notice verifies parents Frederic M. Bryant Jr. of Stoneleigh, Washington & Lee (Phi Gamma Delta), University of Maryland study, and betrothal to Mary Herring; the June 9, 1956 University of Maryland Commencement Exercises program (pp. 11–12) lists "Frederic Morse Bryant, III, Maryland" as a College of Arts and Sciences B.A. candidate (candidate list only — actual degree conferral not independently documented); Towson High School Alumni Association Newsnote donor rolls (2007–2020 — Spring 2007 p. 1 "Frederic M. Bryant", Spring 2008 p. 2, Spring 2011 p. 2 explicitly bridging "Frederic (Fred) Bryant", Spring 2012, Fall 2013, Summer/Fall 2014 [first scholarship roll through Oct. 1, 2014], Spring/Fall 2015, Spring/Summer 2017, Spring 2019 [no Meginnis asterisk], and Spring/Fall 2020) document recurring Class of 1951 alumni recognition without suffix (public donor listings only — issue dates do not establish gift dates, graduation certification, amounts, shared transactions, relationship with separately listed Mary Herring Bryant, or individual authorship); 1985 son’s wedding notices place them in Ruxton; FINRA BrokerCheck CRD #33974 verifies Frederic Morse Bryant III’s 1960–1994 registration with Alex. Brown & Sons Incorporated (distinct from son IV’s CRD #1697941).',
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
        'Locate a published June 1956 University of Maryland list of degrees actually conferred to confirm B.A. conferral beyond the June 9, 1956 commencement candidate program.',
        'Archive a copy of Frederic Morse Bryant Jr.’s test-pilot memoir to pair with his 1942/1943 Glenn L. Martin Omaha draft card.',
        'Verify Preservation Maryland donor/board listings and Baltimore County land records for Yeoho Rd., Sparks, MD before upgrading that lead.'
      ],
      sources: [
        { label: 'The Baltimore Sun — Herring–Bryant Engagement (July 17, 1955, p. 106)', url: 'https://www.newspapers.com/image/374904576/' },
        { label: 'University of Maryland Commencement Exercises Program — June 9, 1956, pp. 11–12 ("Frederic Morse Bryant, III, Maryland", B.A. Candidate — Conferral Unverified, Internet Archive)', url: 'https://archive.org/download/commencementexer1956univ/commencementexer1956univ.pdf#page=14' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2007, p. 1 (Class of 1951: Frederic M. Bryant — Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2007-Spring.pdf#page=1' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2008, p. 2 (Class of 1951: Mr. Frederic Bryant — Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2008-Spring.pdf#page=3' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2011, p. 2 (Class of 1951: Frederic (Fred) Bryant — Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2011-Spring.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2012, p. 2 (Class of 1951: Frederic Bryant — Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2012-Spring.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Fall 2013, p. 2 (Class of 1951: Frederic (Fred) Bryant — Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2013-Fall.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Summer 2014, p. 2 (Class of 1951: Frederic (Fred) Bryant — Separate Line, Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2014-Summer.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Fall 2014, p. 2 (Scholarship Fund Donors to Oct. 1, 2014: 1951 Frederic (Fred) Bryant — Separate Line)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2014-Fall.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2015, p. 2 (Class of 1951: Frederic (Fred) Bryant — Distinct From Fall 2015, Separate Line)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2015-Spring.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Fall 2015, p. 2 (Spring 2015 Donors: 1951 Frederic (Fred) Bryant — Class Listing Only)', url: 'https://www.towsonhighalumni.org/files/Newsnotes/2015-Fall.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Spring/Summer 2017, p. 2 (Oct. 2016–Mar. 2017: 1951 Fred Bryant — Separate Line)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2017-Spring.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2019, p. 2 (Oct. 2018–Mar. 2019: 1951 Fred Bryant — Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2019-Spring.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2020, p. 2 (Class of 1951: Fred Bryant — Alumni Donor Roll Only)', url: 'https://www.towsonhighalumni.org/files/Newsnotes/2020-Spring.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Fall 2020, p. 2 (Class of 1951: Fred Bryant — Alumni Donor Roll Only)', url: 'https://www.towsonhighalumni.org/files/Newsnotes/2020-Fall.pdf#page=2' },
        { label: 'FINRA BrokerCheck — Frederic Morse Bryant III (CRD #33974, Alex. Brown & Sons 1960–1994 Registration)', url: 'https://files.brokercheck.finra.org/individual/individual_33974.pdf' },
        { label: 'Washington and Lee University — Calyx Yearbooks (1952 p. 78, 1953 p. 73, 1954 p. 56 via Internet Archive)', url: 'https://archive.org/download/calyx1954wash/calyx1954wash.pdf#page=56' },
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
          title: 'Woman’s College of UNC (UNCG ’55): Class Vice-President, Mina Weil Scholarship, Campus Committees & Phi Beta Kappa',
          text: 'After Towson High School (1951), attended Woman’s College of the University of North Carolina (Class of 1955), where Pine Needles yearbooks document "Mary Herring" as sophomore Class of ’55 Vice-President (1953, leaf n118 — sophomore office, not campus-wide presidency; p. 124 group) and "Mary Myrtle Herring, Towson, Md." (1954 Juniors pp. 118–119; 1955 senior p. 79/83). Contemporary campus print corroborates her academic and leadership record: The Carolinian lists Mary Herring on the executive committee of Sigma Delta Pi (Nov. 6, 1953, p. 5, Spanish honorary; plans for Nov. 12, no minutes/authorship) and as Sociology representative on the Student Advisory Curriculum Committee (Oct. 22, 1954, p. 1; no individual authorship assigned for the prior spring’s 8-page curriculum proposals); the April 1955 Woman’s College Bulletin (Vol. XLIV, No. 3, pp. 33, 60, 259, 261, 264) names "Mary Myrtle Herring, Class ’55" recipient of the 1954–55 Mina Weil Memorial Scholarship (social sciences fund; individual dollar award unstated) and lists "Herring, Mary, A.B., Towson, Md." in the senior roster (curriculum listing only — degree conferral not inferred from catalogue alone), alongside her July 17, 1955 Baltimore Sun Phi Beta Kappa engagement notice and later service chairing the UNCG Baltimore Area Alumni Chapter.',
          confidence: 'verified'
        },
        {
          title: 'Shared Philanthropy at Johns Hopkins & Washington and Lee',
          text: 'Recognized alongside husband Fred Bryant III as a benefactor of Johns Hopkins Medicine’s Fisher Center for Environmental Infectious Diseases and as a member of W&L’s 1749 Circle and Doremus Society.',
          confidence: 'strong-lead'
        },
        {
          title: 'Verified Collateral Herring Kinship to MOH Hero Rufus Geddie Herring',
          text: 'Primary 1880 Sampson County probate and 1912 Roseboro/Dunn records now confirm that her great-grandfather Joseph Boon Herring and Troy Isaiah Herring’s father Rufus King Herring I were brothers, making her father Odie Boone Herring a second cousin of Naval Medal of Honor recipient Lt. Cmdr. Rufus Geddie Herring.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'July 17, 1955 Baltimore Sun engagement notice verifies Woman’s College of UNC (Phi Beta Kappa), parents Mr. & Mrs. Odie B. Herring of Towson, and betrothal to Frederic Morse Bryant 3d; Towson High School Alumni Association Newsnote donor rolls (Summer 2014, Fall 2014 first scholarship campaign through Oct. 1, 2014, Spring & Fall 2015, Spring/Summer 2017, and Spring 2018 [Sept. 2017–Feb. 2018, no Meginnis asterisk], p. 2) list Class of 1951 donor "Mary Herring Bryant" on separate lines (public alumni recognition only — no gift date, shared transaction, relationship, or graduation certificate inferred); 1953–55 Pine Needles yearbooks, The Carolinian (Nov. 6, 1953 p. 5 Sigma Delta Pi executive committee; Oct. 22, 1954 p. 1 Sociology representative on Student Advisory Curriculum Committee — no individual authorship of 8-page proposals), and the April 1955 Woman’s College Bulletin (pp. 33, 60, 259, 261, 264: 1954–55 Mina Weil Memorial Scholarship & senior A.B. listing for Towson, Md. — no dollar amount or degree conferral inferred) corroborate her Woman’s College cohort and full middle name "Mary Myrtle Herring".',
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
        'Seek spring 1954 Woman’s College Student Advisory Curriculum Committee recommendations, Mr. Keister’s scholarship committee reports, and maternal Harris ancestors in Sampson County, NC beyond grandfather Avner Rose Harris.'
      ],
      sources: [
        { label: 'The Baltimore Sun — Herring–Bryant Engagement (July 17, 1955, p. 106)', url: 'https://www.newspapers.com/image/374904576/' },
        { label: 'Towson High School Alumni Association Newsnote — Summer 2014, p. 2 (Class of 1951: Mary Herring Bryant — Separate Line, Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2014-Summer.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Fall 2014, p. 2 (Scholarship Fund Donors to Oct. 1, 2014: 1951 Mary Herring Bryant — Separate Line)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2014-Fall.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2015, p. 2 (Class of 1951: Mary Herring Bryant — Distinct From Fall 2015, Separate Line)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2015-Spring.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Fall 2015, p. 2 (Spring 2015 Donors: 1951 Mary Herring Bryant — Class Listing Only)', url: 'https://www.towsonhighalumni.org/files/Newsnotes/2015-Fall.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Spring/Summer 2017, p. 2 (Oct. 2016–Mar. 2017: 1951 Mary Herring Bryant — Separate Line)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2017-Spring.pdf#page=2' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2018, p. 2 (Sept. 2017–Feb. 2018: 1951 Mary Herring Bryant — Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2018-Spring.pdf#page=2' },
        { label: 'Woman’s College of UNC — The Carolinian (Nov. 6, 1953, p. 5: Sigma Delta Pi Executive Committee, Digital Greensboro)', url: 'https://www.digitalgreensboro.org/nanna/record/61851/files/ua_1004_OBJ.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=5' },
        { label: 'Woman’s College of UNC — The Carolinian (Oct. 22, 1954, p. 1: Sociology Rep., Student Advisory Curriculum Committee, Digital Greensboro)', url: 'https://www.digitalgreensboro.org/nanna/record/79856/files/ua_990_OBJ.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=1' },
        { label: 'Woman’s College of UNC Bulletin — April 1955, Vol. XLIV, No. 3, pp. 33, 60, 259, 261, 264 (1954–55 Mina Weil Memorial Scholarship & Senior A.B. List — No Conferral/Award Amount Inferred, Internet Archive)', url: 'https://archive.org/download/bulletinofwomans19551956/bulletinofwomans19551956.pdf#page=268' },
        { label: 'Woman’s College of UNC — 1953 Pine Needles Yearbook (Class of ’55 Officers, Vice-President, leaf n118)', url: 'https://archive.org/details/pineneedlesseria1953nort/page/n118/mode/1up' },
        { label: 'Woman’s College of UNC — 1953 Pine Needles Yearbook (Sophomore Class p. 124, leaf n127)', url: 'https://archive.org/details/pineneedlesseria1953nort/page/n127/mode/1up' },
        { label: 'Woman’s College of UNC — 1954 Pine Needles Yearbook (Juniors pp. 118–119: Mary Myrtle Herring, Towson, Md.)', url: 'https://archive.org/details/pineneedlesseria1954nort/page/n121/mode/2up' },
        { label: 'Woman’s College of the University of North Carolina — 1955 Pine Needles Yearbook (p. 83 via Internet Archive)', url: 'https://archive.org/download/pineneedlesseria1955nort/pineneedlesseria1955nort.pdf#page=83' },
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
        },
        {
          title: 'Maryland Champion Fencer, Tri-Weapon Club & AFLA Divisional Secretary / Sports Writer (1952–56 American Fencing)',
          text: 'Contemporary issues of American Fencing trace Abbie Herring / Abbie H. Rose’s competitive fencing and AFLA leadership in Maryland (public sports press; no family relationship or marriage date established by the magazine alone): as Abbie Herring of Baltimore’s Tri-Weapon Club, she won 1952 Washington, Philadelphia, and Maryland Open women’s titles (June 1952, p. 17), fenced on the Tri-Weapon national team and women’s preliminaries (Aug. 1952, pp. 4–5), placed second in Maryland/Washington women’s foil (Oct. 1952, p. 13; May 1953, p. 10), and hosted a summer mixed-foil event for over sixty fencers and friends (Dec. 1952, p. 8). Appearing as Mrs. Abbie Rose / Abbie Rose from July 1953 onward (July 1953 p. 8; Oct. 1953 p. 12 winning Women’s Open & Closed; Apr. 1954 p. 10 All-Eastern Intermediate 8th tie; Feb. & Aug. 1954; Feb. & Apr. 1955 winning Women’s Handicap, Mixed Doubles with Eaton Boyar, and Pavese Memorial; Aug. 1955 sharing Maryland Outstanding Fencer of the Year honors with Boyar; Aug. 1956 p. 11 finishing 4th at the May 19–20 North Atlantic Championships at Towson), she served as Maryland Division Secretary (Oct. 1955 directory, p. 11; appointed to the six-person Washington–Maryland territorial jurisdiction committee, Oct. 1955, p. 4) and authored three bylined Maryland columns ("By Abbie H. Rose": Feb. 1956 p. 4, Apr. 1956 p. 8, and June 1956 p. 7 — where her byline clearly reads "Rose" despite OCR "Rase," reporting that Abbie Rose and Al Rose won first in Mixed Doubles while explicitly excluding state championships).',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Husband Alan M. Rose’s Apr. 20, 2019 Baltimore Sun obituary verifies their 66-year marriage, their Autumn Leaf Rd. Towson home ("lived at Sleepy Acres, once the home of Odie Boone Herring, on Autumn Leaf Road in Towson, that dates to 1903"), and surviving sons Scott Rose (Frederick, also a deacon) and Dean Rose (Pocatello, Idaho). Towson High School Alumni Association Newsnote (Spring 2004, Vol. 100, Issue II, PDF p. 3) lists "Abbie H. Herring Rose" under Class of 1947 Annual Fund donors (designation "General" — public alumni recognition only, not graduation certification or individual authorship). Twenty-one primary 1952–56 American Fencing issues (cite-only, 0 new scans on living profile) document Abbie Herring / Mrs. Abbie Rose (Tri-Weapon, Baltimore) as Maryland Open/Closed & Pavese Memorial champion, 1955 Outstanding Fencer co-honoree, 1955–56 AFLA Maryland Division Secretary (Oct. 1955 p. 11 directory; p. 4 Washington–Maryland jurisdiction committee — membership does not establish minutes/outcome), and bylined columnist ("By Abbie H. Rose," Feb., Apr. & June 1956 — June 1956 p. 7 byline reads "Rose" despite OCR "Rase" and reports Abbie & Al Rose winning Mixed Doubles; note May 1953 p. 10 prints "Al Rose Sr." vs. Apr. 1955 p. 11 "Al Rose Jr." — do not assign suffixes or prove marriage dates from magazine results alone, and no Olympic participation is inferred from Apr. 1956 p. 8). Frostburg State’s 2023–2024 scholarship book (pp. 59 & 109) lists the Al and Abbie Rose Memorial English transfer-student scholarship (proposed namesakes only — gives no donor, founding date, or maiden name, and the word "Memorial" alone establishes no life event).',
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
        'Seek 1952–56 AFLA Maryland Division meeting books/ledgers, 1955–56 Washington–Maryland jurisdiction committee files, full Frostburg State scholarship announcement, and Sleepy Acres farmhouse history notes.'
      ],
      sources: [
        { label: 'The Baltimore Sun — Deacon Alan M. Rose Obituary (Apr. 20, 2019, p. A8)', url: 'https://www.newspapers.com/image/555842658/' },
        { label: 'American Fencing — June 1952, p. 17 (Abbie Herring of Tri-Weapon Wins Maryland/Wash./Phila. Open Titles)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2003%20Num%205%20-%201952-06.pdf#page=17' },
        { label: 'American Fencing — Aug. 1952, pp. 4–6 (1952 Nationals: Tri-Weapon Team & Preliminaries, Abbie Herring)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2003%20Num%206%20-%201952-08.pdf#page=6' },
        { label: 'American Fencing — Oct. 1952, p. 13 (Maryland Women’s Foil & Women 2nd: Abbie Herring)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2004%20Num%201%20-%201952-10.pdf#page=13' },
        { label: 'American Fencing — Dec. 1952, p. 8 (Summer Mixed Foil Hosted at Home of Open Champion Abbie Herring)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2004%20Num%202%20-%201952-12.pdf#page=8' },
        { label: 'American Fencing — May 1953, p. 10 (Washington Women’s Open 2nd: Abbie Herring, Tri-Weapon; Suffix Control)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2004%20Num%204%20-%201953-05.pdf#page=10' },
        { label: 'American Fencing — July 1953, p. 8 (Maryland Women’s Championship Led by Mrs. Abbie Rose, Tri-Weapon)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2004%20Num%205%20-%201953-07.pdf#page=8' },
        { label: 'American Fencing — Oct. 1953, p. 12 (Maryland Women’s Open & Closed 1st: Abbie Rose, Tri-Weapon)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%201%20-%201953-10.pdf#page=12' },
        { label: 'American Fencing — Feb. 1954, p. 7 ("Maryland" by Alan Rose: Tri-Weapon Women’s Handicap 3rd, Mrs. Abbie Rose)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%203%20-%201954-02.pdf#page=7' },
        { label: 'American Fencing — Apr. 1954, p. 8 (Women’s Open 3rd: Abbie Rose, Tri-Weapon, Baltimore)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%204%20-%201954-04.pdf#page=8' },
        { label: 'American Fencing — Apr. 1954, p. 10 (Women’s All-Eastern Intermediate 8th Tie: Abbie Rose of Baltimore)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%204%20-%201954-04.pdf#page=10' },
        { label: 'American Fencing — Aug. 1954, p. 12 ("Maryland" by Alan M. Rose: Abbie Rose 1st Women’s Open & 2nd Divisional Women)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%206%20-%201954-08.pdf#page=12' },
        { label: 'American Fencing — Feb. 1955, p. 8 (Dec. 1954 Women’s Handicap & Mixed Doubles Wins: Abbie Rose)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2006%20Num%203%20-%201955-02.pdf#page=8' },
        { label: 'American Fencing — Apr. 1955, p. 11 (Washington Women’s Open 1st: Abbie Rose, Tri-Weapon)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2006%20Num%204%20-%201955-04.pdf#page=11' },
        { label: 'American Fencing — Apr. 1955, p. 12 (Maryland Women’s Pavese Memorial 1st: Abbie Rose)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2006%20Num%204%20-%201955-04.pdf#page=12' },
        { label: 'American Fencing — Aug. 1955, p. 14 (Maryland Outstanding Fencers of the Year Co-Honoree, Pavese Memorial & Women’s Closed: Abbie Rose)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2006%20Num%206%20-%201955-08.pdf#page=14' },
        { label: 'American Fencing — Oct. 1955, p. 4 (AFLA Notes: Abbie Rose Appointed to Washington–Maryland Territorial Jurisdiction Committee)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2007%20Num%201%20-%201955-10.pdf#page=4' },
        { label: 'American Fencing — Oct. 1955, p. 11 (AFLA Officer Directory: Abbie Rose, Maryland Divisional Secretary)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2007%20Num%201%20-%201955-10.pdf#page=11' },
        { label: 'American Fencing — Feb. 1956, p. 4 (Bylined Column: "Maryland" by Abbie H. Rose)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2007%20Num%203%20-%201956-02.pdf#page=4' },
        { label: 'American Fencing — Apr. 1956, p. 8 (Bylined Column: "Maryland" by Abbie H. Rose; 2nd Women’s Handicap)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2007%20Num%204%20-%201956-04.pdf#page=8' },
        { label: 'American Fencing — June 1956, p. 7 (Bylined Column: "Maryland" by Abbie H. Rose — Reporting Abbie & Al Rose 1st in Mixed Doubles & Pavese Memorial Win)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2007%20Num%205%20-%201956-06.pdf#page=7' },
        { label: 'American Fencing — Aug. 1956, p. 11 (North Atlantic Championships, Towson, May 19–20, 1956: Abbie Rose 4th, 4/3)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2007%20Num%206%20-%201956-08.pdf#page=11' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2004, Vol. 100 No. II, PDF p. 3 (Class of 1947: Abbie H. Herring Rose, General — Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2004-Spring.pdf#page=3' },
        { label: '1940 & 1950 U.S. Censuses (Towson, MD — Odie B. & Mary P. Herring Household)', url: 'https://www.ancestry.com/' },
        { label: 'Frostburg State University — Scholarships 2023–2024, pp. 59 & 109 (Al and Abbie Rose Memorial English Scholarship — Namesake Lead Only)', url: 'https://www.frostburg.edu/foundation/_files/pdfs/scholarship_book.pdf#page=62' },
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
          text: 'His April 20, 2019 Baltimore Sun obituary by Frederick N. Rasmussen details how Deacon Rose ministered on death row to Kirk N. Bloodsworth (exonerated by DNA in 1993), received him into the Catholic Church, accompanied him to his mother’s viewing in Cambridge, and remained a lifelong mentor. Paul McMullen’s April 23, 2019 Catholic Review tribute reports that Kirk Bloodsworth served among the eulogists at Deacon Rose’s funeral Mass (no eulogy text or recording published; 2007 interview remarks quoted in the article belong to the earlier interview rather than the eulogy).',
          confidence: 'verified'
        },
        {
          title: 'Navy Veteran, Johns Hopkins ’56 (Fencing, Tudor & Stuart Club, Phi Beta Kappa), Columbia Ph.D. & USNA/Frostburg Professor',
          text: 'Served in the Navy (1950–54) and excelled as an undergraduate English major at Johns Hopkins University (Class of ’56): elected to undergraduate life membership in the Tudor and Stuart Club (The News-Letter, Apr. 27, 1956, p. 6), listed as a Phi Beta Kappa member-elect ahead of the May 15 initiation (May 4, 1956, p. 1, and 1956 Hullabaloo p. 153 group caption "Rose, A." third from left), and competed in varsity épée — qualifying for the North Atlantic Sectionals at Towson High School (May 18, 1956, p. 8) and profiled in the 1956 Hullabaloo (pp. 106–107, noting Maryland titlist Al Rose as the previous season’s freshman coach, team caption "Rose, A." second in front row, and action shot "Rose lunges in epee match"; senior listing p. 227 prints "Allan M. Rose, English, Baltimore" without portrait; exclude freshman lacrosse p. 172). Completed his 1965 Columbia University Ph.D. thesis "Joseph Conrad and the eighteen-nineties" (187 leaves; CLIO 1939022 / OCLC 82869818; LC authority no99085751 "Rose, Alan Manuel, 1930-"). Contemporary USNA records trace his Annapolis faculty tenure in the Dept. of English, History, and Government (1958–59 Annual Register p. 8; 1959 Lucky Bag p. 492; 1964 Lucky Bag pp. 40–41) before Frostburg State (1968–89; 2023–24 scholarship book pp. 59 & 109 lists the Al & Abbie Rose Memorial English transfer award as proposed namesakes).',
          confidence: 'verified'
        },
        {
          title: 'AFLA Maryland Secretary, Bylined American Fencing Writer (1953–56) & Johns Hopkins Fencing Coach / Épée Star (1954–56)',
          text: 'Twenty-eight primary issues of American Fencing and Johns Hopkins student publications reconstruct his pre-USNA fencing leadership and original sports writing: named AFLA Maryland Division Acting Secretary (May 1953, p. 3) and Secretary (Oct. 1953 officer directory, p. 10), Alan M. Rose authored three bylined Maryland division columns in American Fencing (Feb. 1954 p. 7 "By Alan Rose", Apr. 1954 p. 8 "By Al Rose, Secretary", and Aug. 1954 p. 12 "By Alan M. Rose" — recording his 3rd-place Divisional Épée finish for Balto. YMCA alongside Abbie Rose’s Women’s Open title) and competed in the June 1954 Nationals at the New York A.C. (Aug. 1954 pp. 7–8, Pool III 3–1, QFs 2–3, distinct from A. E. Rose of University Club). At Johns Hopkins, 13 News-Letter issues (Dec. 1954–Dec. 1956) and the 1955 Hullabaloo (pp. 156–157, freshman team photo captioning "Rose, A., coach" first in back row) chronicle his 1954–55 season coaching the freshman fencers (against Navy plebes & Valley Forge) before starring on the 1955–56 varsity épée squad — tying with Tom Feher (both 8–3) for the Middle Atlantic Intercollegiate team épée trophy (Mar. 16, 1956 p. 7 & June 1956 American Fencing p. 5; team award rather than individual medal after a 5-way fence-off) and appearing as "A. Rose" (13 in foil) in the Mar. 23–24, 1956 NCAA summary at Annapolis (Apr. 1956 American Fencing p. 12). Note identity controls: bare "Al Rose" entries in 1952–56 (including May 1953 p. 10 "Al Rose Sr., Balto. F.C." vs. Apr. 1955 p. 11 "Al Rose Jr., J. Hopkins") require Maryland roster confirmation before merging every bout, and neither suffix is imported onto his profile.',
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
          file: 'sources/alan-m-rose-1954-american-fencing-byline.pdf',
          title: '"Maryland" Column by Alan M. Rose (AFLA Secretary) — Aug. 1954 American Fencing, p. 12',
          year: 1954,
          type: 'newspaper',
          citation: 'American Fencing (Amateur Fencers League of America), Vol. 5, No. 6, August 1954, p. 12 (Fencing Archive)',
          notes: 'Bylined "Maryland / By Alan M. Rose" reporting Maryland Division Prize Competitions & Divisional Championships — listing Abbie Rose (Tri-Weapon) 1st in Women’s Open & 2nd in Divisional Women and Alan M. Rose (Balto. YMCA) 3rd in Divisional Épée.'
        },
        {
          file: 'sources/alan-m-rose-1955-hullabaloo-coach.jpg',
          thumb: 'sources/thumbs/alan-m-rose-1955-hullabaloo-coach.jpg',
          title: 'Coach A. Rose & Freshman Fencing Team — Johns Hopkins 1955 Hullabaloo (p. 157)',
          year: 1955,
          type: 'photo',
          citation: 'The 1955 Hullabaloo (Johns Hopkins University), Freshman Fencing, p. 157 / PDF p. 158 (JScholarship)',
          notes: 'Lower team photograph (upper photo is wrestling) captioning "Back row: Rose, A.; coach;" first from left alongside freshman fencers F. Rosenbloom, T. Feher, J. Rivkin et al. (paired with p. 156 season summary).'
        },
        {
          file: 'sources/alan-m-rose-1956-hullabaloo-fencing.jpg',
          thumb: 'sources/thumbs/alan-m-rose-1956-hullabaloo-fencing.jpg',
          title: 'Al Rose, Varsity Épée & Former Freshman Fencing Coach — Johns Hopkins 1956 Hullabaloo (p. 106)',
          year: 1956,
          type: 'photo',
          citation: 'The 1956 Hullabaloo (Johns Hopkins University), Fencing, p. 106 / PDF p. 107 (JScholarship)',
          notes: 'Names Maryland titlist Al Rose as the prior season’s freshman fencing coach alongside the varsity team photograph captioned "First Row: Pierce, H.; Rose, A.;..." (companion p. 107 action photo shows Rose lunging in épée; p. 153 Phi Beta Kappa caption; p. 227 spells "Allan M. Rose"; championship year requires Maryland division verification).'
        },
        {
          file: 'sources/alan-m-rose-2019-sun-obit.jpg',
          thumb: 'sources/thumbs/alan-m-rose-2019-sun-obit.jpg',
          title: 'Alan M. Rose (1930–2019) Portrait Obituary — Apr. 20, 2019 Baltimore Sun',
          year: 2019,
          type: 'newspaper',
          citation: 'The Baltimore Sun, Saturday, April 20, 2019, p. A8 (by Frederick N. Rasmussen, Newspapers.com)',
          notes: 'Full staff portrait obituary documenting Chicago birth, Navy/Hopkins/Columbia credentials, USNA faculty & St. John’s College fencing coach, Frostburg State professorship, 1989 diaconal ordination, death-row ministry to Kirk N. Bloodsworth, and 66-year marriage to Abbie Herring Rose.'
        },
        {
          file: 'sources/alan-rose-1958-usna-register.jpg',
          thumb: 'sources/thumbs/alan-rose-1958-usna-register.jpg',
          title: 'Instructor Alan M. Rose, A.B., M.A. — U.S. Naval Academy Annual Register, 1958–59',
          year: 1958,
          type: 'vital',
          citation: 'Annual Register of the United States Naval Academy, 1958–1959, p. 8 (Internet Archive)',
          notes: 'Contemporaneous official U.S. Naval Academy faculty listing entering Instructor Alan M. Rose, A.B., M.A., among Officers and Civilian Instructors.'
        },
        {
          file: 'sources/alan-m-rose-1959-usna-lucky-bag-p492.jpg',
          thumb: 'sources/thumbs/alan-m-rose-1959-usna-lucky-bag-p492.jpg',
          title: 'Alan M. Rose, Dept. of English, History & Government — USNA Lucky Bag, 1959, p. 492',
          year: 1959,
          type: 'vital',
          citation: 'United States Naval Academy, The Lucky Bag (1959), p. 492 / scan n495 (Internet Archive)',
          notes: 'Right column under Department of English, History, and Government lists Alan M. Rose without a printed title ("Associate Professor" on the next line belongs to William H. Bussell).'
        }
      ],
      chartNotes: 'Verified by 1952–56 American Fencing & Johns Hopkins primary publications: AFLA Maryland Acting Secretary (May 1953 p. 3), Secretary directory (Oct. 1953 p. 10), three bylined columns (Feb. 1954 p. 7 "Alan Rose", Apr. 1954 p. 8 "Al Rose, Secretary", Aug. 1954 p. 12 "Alan M. Rose"), 1954 Nationals NYAC épée (Aug. 1954 pp. 7–8, Balto. Y, distinct from A. E. Rose), 13 Johns Hopkins News-Letter issues (Dec. 17, 1954–Dec. 7, 1956 — noting Vol. LX No. 9 masthead vs. JScholarship no. 8 on Dec. 2, 1955; Mar. 16, 1956 Middle Atlantic team épée trophy with Tom Feher [team award, no individual medal in 5-way fence-off; Lehigh site vs. Temple host on June 1956 p. 5; exclude distinct Ed Rose], Apr. 1956 NCAA summary p. 12 printing A. Rose 13 in foil & J. Forte / T. Leher, Apr. 27 p. 6 Tudor & Stuart Club, May 4 p. 1 Phi Beta Kappa member-elect [catalog no. 24, printed 34 corrected; election only], May 18 p. 8 North Atlantic épée qualifier [absent from Aug. 1956 p. 11 finals — qualifier does not prove participation]), 1955 Hullabaloo pp. 156–157 (freshman coach photo, lower picture), and 1956 Hullabaloo pp. 106–107 fencing, p. 153 Phi Beta Kappa, p. 227 senior "Allan M. Rose" (retain Alan vs. Allan; exclude freshman lacrosse p. 172). IDENTITY CONTROLS: keep Alvin Rose (Illinois), A. E. Rose (Univ. Club), Crawford Rose (St. Lawrence), Ed Rose & Walter E. Rose separate; do NOT import suffixes from isolated May 1953 p. 10 ("Al Rose Sr., Balto. F.C.") or Apr. 1955 p. 11 ("Al Rose Jr., J. Hopkins") and verify bare "Al Rose" club entries (1952 YMCA/Tri-Weapon, Aug. 1955 BFC, June 1956 Mixed Doubles with Abbie) against Maryland rosters. Also verified by 1958–59 USNA Annual Register (p. 8), 1959 & 1964 USNA Lucky Bag faculty rosters (p. 492 & pp. 40–41; 1964 photo unkeyed), Columbia CLIO 1939022 (OCLC 82869818), LC authority no99085751 ("Rose, Alan Manuel, 1930-"), Apr. 20, 2019 Baltimore Sun obituary (p. A8), and Apr. 23, 2019 Catholic Review report (naming Kirk Bloodsworth as a funeral eulogist). Note Oct. 1989 diaconal ordination-day conflict across Archdiocese of Baltimore Deacon’s Call lists (Oct. 15 vs. Oct. 28 — do NOT settle by frequency!). Frostburg’s 2023–24 scholarship book (pp. 59, 109) lists the Al & Abbie Rose Memorial English transfer award without donor/founding date.',
      nextLookups: [
        'Seek 1952–56 Maryland Division meeting books/rosters (separating Sr./Jr. & confirming club labels), Mar. 23–24, 1956 NCAA bout sheets at USNA, May 19–20, 1956 North Atlantic section draw at Towson, Tudor & Stuart Club minutes, Columbia CLIO 1939022 (1965 Conrad dissertation), Oct. 1989 Archdiocese ordination register (Oct. 15 vs. 28), and USNA Archives RG405-10 box 3 folder 27.'
      ],
      sources: [
        { label: 'American Fencing — June 1952, p. 17 (Maryland Open Épée 1st: Al Rose, YMCA — Identity Check Pending Roster)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2003%20Num%205%20-%201952-06.pdf#page=17' },
        { label: 'American Fencing — Aug. 1952, pp. 4–6 (1952 Nationals: Maryland 3-Weapon & Épée Teams, Alan/Allan Rose)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2003%20Num%206%20-%201952-08.pdf#page=6' },
        { label: 'American Fencing — Oct. 1952, p. 13 (Maryland YMCA 3rd & Washington Tri-Weapon 1st Épée: Al Rose — Verify Club/Identity)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2004%20Num%201%20-%201952-10.pdf#page=13' },
        { label: 'American Fencing — May 1953, p. 3 (Maryland Division Greeting: Alan M. Rose, Acting Secretary)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2004%20Num%204%20-%201953-05.pdf#page=3' },
        { label: 'American Fencing — Oct. 1953, p. 10 (AFLA Officer Directory: Alan M. Rose, Maryland Divisional Secretary)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%201%20-%201953-10.pdf#page=10' },
        { label: 'American Fencing — Feb. 1954, p. 7 (Bylined Column: "Maryland" by Alan Rose; Bailey 3-Weapon 3rd, YMCA)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%203%20-%201954-02.pdf#page=7' },
        { label: 'American Fencing — Apr. 1954, p. 8 (Bylined Column: "Maryland" by Al Rose, Secretary)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%204%20-%201954-04.pdf#page=8' },
        { label: 'American Fencing — Aug. 1954, pp. 7–8 (1954 Nationals Individual Épée, NYAC: A. M. Rose, Balto. Y)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%206%20-%201954-08.pdf#page=8' },
        { label: 'American Fencing — Aug. 1954, p. 12 (Bylined Column: "Maryland" by Alan M. Rose; Divisional Épée 3rd, Balto. YMCA)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%206%20-%201954-08.pdf#page=12' },
        { label: 'Johns Hopkins News-Letter — Dec. 17, 1954, p. 8 (Vol. 59 No. 11: Al Rose Coaching Freshman Fencers, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/1bb4270f-e9d1-4793-9c15-5277c3082224/content#page=8' },
        { label: 'Johns Hopkins News-Letter — Jan. 14, 1955, p. 10 (Vol. 59 No. 12: Frosh Meet Plebes, Coach Al Rose, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/9877d0f4-4550-42c5-afdf-d5d119a60302/content#page=10' },
        { label: 'Johns Hopkins News-Letter — Jan. 21, 1955, p. 7 (Vol. 59 No. 13: Freshmen at Annapolis vs. Navy Plebes, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/d5ec1a60-dfd7-4aaf-bf98-db5ff65c0a7d/content#page=7' },
        { label: 'Johns Hopkins News-Letter — Mar. 4, 1955, p. 6 (Vol. 59 No. 16: Freshman Coach Called Former Maryland Open Champion, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/598514b6-c60d-41b1-b3b5-98e6c8f21328/content#page=6' },
        { label: 'American Fencing — Apr. 1955, p. 11 (Washington Open Foil 2nd: Al Rose Jr., Johns Hopkins — Suffix Not Imported)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2006%20Num%204%20-%201955-04.pdf#page=11' },
        { label: 'Johns Hopkins University — The 1955 Hullabaloo (pp. 156–157: Freshman Fencing Coach Al Rose & Team Photo, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/5afe20a0-e003-43ec-b84a-45b0f365738c/content#page=158' },
        { label: 'American Fencing — Aug. 1955, p. 14 (Maryland Foil Closed 2nd: Al Rose, BFC — Provisional Match Without Suffix)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2006%20Num%206%20-%201955-08.pdf#page=14' },
        { label: 'Johns Hopkins News-Letter — Dec. 2, 1955, p. 8 (Vol. 60 No. 9: Former Baltimore & Washington Épée Champion, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/1d347390-c9b7-40da-a531-c3731838a86a/content#page=8' },
        { label: 'Johns Hopkins News-Letter — Dec. 9, 1955, p. 5 (Vol. 60 No. 10: Al Rose & Varsity Squad, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/afff8dc7-5825-4536-a72e-f651a67fb1b3/content#page=5' },
        { label: 'Johns Hopkins News-Letter — Jan. 20, 1956, p. 7 (Vol. 60 No. 13: Varsity Épée Preview, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/6c4bc3be-4ffb-49ac-b91c-da9bc030bc09/content#page=7' },
        { label: 'Johns Hopkins News-Letter — Feb. 17, 1956, p. 7 (Vol. 60 No. 14: Feher Leads / Rose 3–5 Épée Bout, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/17fbdb18-2796-4a01-a5ff-4ec1db522d94/content#page=7' },
        { label: 'Johns Hopkins News-Letter — Feb. 24, 1956, p. 8 (Vol. 60 No. 15: Haverford Match Preview, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/c266a2ff-937e-44e2-925d-e163803f3d01/content#page=8' },
        { label: 'Johns Hopkins News-Letter — Mar. 2, 1956, p. 7 (Vol. 60 No. 16: Rose 2–1 Épée Record, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/bd8c0a8c-cd2b-4a25-91a5-7bd1dd2d9953/content#page=7' },
        { label: 'Johns Hopkins News-Letter — Mar. 9, 1956, p. 7 (Vol. 60 No. 17: Middle Atlantic Tournament Preview, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/48ab5dd1-9904-4100-a5d4-a57acfca8f1c/content#page=7' },
        { label: 'Johns Hopkins News-Letter — Mar. 16, 1956, p. 7 (Vol. 60 No. 18: Middle Atlantic Team Épée Trophy, Rose & Feher 8–3, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/790b7a65-b213-4d1d-8147-1afdd4939d78/content#page=7' },
        { label: 'American Fencing — Apr. 1956, p. 12 (1956 NCAA Intercollegiates at USNA: Johns Hopkins A. Rose 13 in Foil)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2007%20Num%204%20-%201956-04.pdf#page=12' },
        { label: 'Johns Hopkins News-Letter — Alan Rose Elected to Tudor and Stuart Club (Apr. 27, 1956, p. 6 via JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/1330a4b9-395f-41cf-a9eb-5de0fa8f19e3/content#page=6' },
        { label: 'Johns Hopkins News-Letter — Alan M. Rose Elected to Phi Beta Kappa (May 4, 1956, p. 1 via JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/ad0331a3-7761-45bb-95c6-d81d9fbb0344/content#page=1' },
        { label: 'Johns Hopkins News-Letter — Al Rose North Atlantic Épée Qualifier (May 18, 1956, p. 8 via JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/1683afb9-8276-4687-9a4d-a20233f63ad1/content#page=8' },
        { label: 'American Fencing — June 1956, p. 5 (Roger F. Jones Report on Middle Atlantic Intercollegiates: Rose & Feher Team Épée)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2007%20Num%205%20-%201956-06.pdf#page=5' },
        { label: 'American Fencing — June 1956, p. 7 ("Maryland" by Abbie H. Rose: Abbie & Al Rose 1st in Mixed Doubles)', url: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2007%20Num%205%20-%201956-06.pdf#page=7' },
        { label: 'Johns Hopkins News-Letter — Dec. 7, 1956, p. 7 (Vol. 61 No. 10: Retrospective Recalling Feher & Rose Middle Atlantic Team Title, JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/97ea6ab7-fa7b-431d-81c0-552d96f5eaf1/content#page=7' },
        { label: 'Johns Hopkins University — The 1956 Hullabaloo (pp. 106–107 Fencing, p. 153 Phi Beta Kappa, p. 227 "Allan M. Rose", JScholarship)', url: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/7923495d-83d7-4f55-b082-00162f792bd9/content#page=107' },
        { label: 'The Baltimore Sun — Alan M. Rose Obituary (Apr. 20, 2019, p. A8)', url: 'https://www.newspapers.com/image/555842658/' },
        { label: 'Catholic Review — "Deacon Alan M. Rose, who ministered in hospice and prisons, dies at 88" by Paul McMullen (Apr. 23, 2019)', url: 'https://catholicreview.org/deacon-alan-m-rose-who-ministered-in-hospice-and-prisons-dies-at-88/' },
        { label: 'Columbia University Libraries CLIO 1939022 — "Joseph Conrad and the eighteen-nineties" (1965 Ph.D. thesis, OCLC 82869818)', url: 'https://clio.columbia.edu/catalog/1939022' },
        { label: 'Library of Congress Name Authority no99085751 — Rose, Alan Manuel, 1930- (OCLC 17634234)', url: 'https://id.loc.gov/authorities/names/no99085751' },
        { label: 'U.S. Naval Academy Annual Register, 1958–59 (p. 8 via Internet Archive)', url: 'https://archive.org/download/annualregiste19581959unse/page/n21.jpg' },
        { label: 'U.S. Naval Academy — The Lucky Bag (1959, p. 492: Alan M. Rose, English, History & Government, Internet Archive)', url: 'https://archive.org/download/luckybag1959unse/page/n495.jpg' },
        { label: 'U.S. Naval Academy — The Lucky Bag (1964, pp. 40–41: Asst Prof A. M. Rose, English, History & Government, Internet Archive)', url: 'https://archive.org/download/luckybag1964unse/page/n48.jpg' },
        { label: 'Archdiocese of Baltimore — The Deacon’s Call (2010–2014 Ordination Anniversary Lists: Oct. 15 vs. Oct. 28, 1989 Conflict Lead)', url: 'https://www.archbalt.org/wp-content/uploads/2017/05/Sep-Oct_v3.pdf' },
        { label: 'Frostburg State University — Scholarships 2023–2024, pp. 59 & 109 (Al and Abbie Rose Memorial English Scholarship — Namesake Lead Only)', url: 'https://www.frostburg.edu/foundation/_files/pdfs/scholarship_book.pdf#page=62' },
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
        },
        {
          title: 'East Carolina College (1956–59 Buccaneer): Social Studies, Student Legislature & Kappa Alpha',
          text: 'East Carolina College’s Buccaneer yearbooks trace Adrian Deams Herring of Towson, Md. across all four years: 1956 class roster (p. 219 / PDF 223), 1957 class portrait (p. 113 / PDF 117), 1958 Junior portrait (p. 141 / PDF 145) and Student Legislature delegate representing Sigma Rho Phi (PDF 228), and 1959 Senior portrait (p. 78 / PDF 82: B.S., Social Studies and Welfare; EC Playhouse 1, 2; Cheerleader 2; Sigma Rho Phi 2, 3; Kappa Alpha 4; SGA 3; does not by itself verify degree conferral) plus Gamma Rho Chapter of Kappa Alpha Order (p. 296 / PDF 300, chartered Sept. 25, 1958). Two 1957 Buccaneer nickname entries under "Bud Herring" — stage manager for EC Playhouse’s State of the Union starring guest actor Jeffrey Lynn (p. 181 / PDF 185) and the Cheerleaders caption (p. 301 / PDF 305) — align closely with his Year 2 Playhouse and Cheerleader activities but remain circumstantial leads pending a program or roster expanding "Bud."',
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
        },
        {
          file: 'sources/bud-herring-1955-towson-yearbook.jpg',
          thumb: 'sources/thumbs/bud-herring-1955-towson-yearbook.jpg',
          title: 'Adrian Deams Herring ("Eggy") — Towson High School 1955 Yearbook Caption',
          year: 1955,
          type: 'vital',
          citation: 'Towson High School Yearbook, Class of 1955 (Towson HS ’55 Alumni Archive)',
          notes: 'Senior caption recording nickname "Eggy," J.V. Lacrosse (2, 3), Varsity Lacrosse (4), Auto Club (2), Spanish Club (3), and "happy go lucky... car tinkerer."'
        },
        {
          file: 'sources/bud-herring-1958-ecu-legislature.jpg',
          thumb: 'sources/thumbs/bud-herring-1958-ecu-legislature.jpg',
          title: 'Adrian Herring (Sigma Rho Phi), Student Legislature — East Carolina Buccaneer, 1958, PDF p. 228',
          year: 1958,
          type: 'vital',
          citation: 'East Carolina College, The Buccaneer (1958), Student Legislature roster, PDF p. 228 (Internet Archive)',
          notes: 'Student Legislature portrait and caption pairing "ADRIAN HERRING, Sigma Rho Phi," matching his 1959 senior activity listing (Sigma Rho Phi 2, 3; SGA 3); does not establish minutes authorship.'
        },
        {
          file: 'sources/bud-herring-1959-ecu-senior.jpg',
          thumb: 'sources/thumbs/bud-herring-1959-ecu-senior.jpg',
          title: 'Adrian Deams Herring, B.S. (Towson, Md.) — East Carolina Buccaneer Senior Portrait, 1959, p. 78',
          year: 1959,
          type: 'vital',
          citation: 'East Carolina College, The Buccaneer (1959), Seniors, printed p. 78 / PDF p. 82 (Internet Archive)',
          notes: 'Senior portrait and entry: B.S., Social Studies and Welfare; EC Playhouse 1, 2; Cheerleader 2; Sigma Rho Phi 2, 3; Kappa Alpha 4; SGA 3 (does not independently confirm degree conferral).'
        },
        {
          file: 'sources/bud-herring-1959-ecu-kappa-alpha.jpg',
          thumb: 'sources/thumbs/bud-herring-1959-ecu-kappa-alpha.jpg',
          title: 'Adrian D. Herring, Kappa Alpha Order (Gamma Rho) — East Carolina Buccaneer, 1959, p. 296',
          year: 1959,
          type: 'vital',
          citation: 'East Carolina College, The Buccaneer (1959), Kappa Alpha Order, printed p. 296 / PDF p. 300 (Internet Archive)',
          notes: 'Gamma Rho Chapter portrait ("ADRIAN D. HERRING") paired with chapter note dating East Carolina College’s charter to Sept. 25, 1958 (does not date individual initiation).'
        }
      ],
      chartNotes: 'Death date, White Hall residence, wife Ann Belz, five children, and all three sisters verified by his Dec. 18, 2015 Baltimore Sun notice (p. A16), corroborated by Towson High School Alumni Newsnote Spring 2016 In Memoriam (p. 6: "Adrian Herring", Class of 1955, Dec. 16, 2015 — primary for school listing, derivative for death date). Towson HS 1955 yearbook confirms full name "Adrian Deams Herring," JV lacrosse (2, 3), varsity lacrosse (4), and auto club; earlier Sidelights yearbooks show "A. Her- / ring" in the 1954 Class of 1955 junior caption (p. 20 / PDF 24 — no first name or portrait ID asserted; cite-only) alongside unexpanded "B. Herring" leads in 1952 Freshmen (p. 12 / PDF 16), 1953 Group 10E (p. 61 / PDF 65), 1953 lacrosse (p. 86 / PDF 90), and 1954 JV lacrosse (p. 88 / PDF 92 — cohort and Years 2–3 JV lacrosse match the 1955 senior entry and "B." fits Bud, but keep the B./A. shift unresolved until a full-name school roster/program confirms it; note "O. D. Hett" on 1954 p. 94 is NOT a Herring parent). 1956–59 East Carolina Buccaneer yearbooks confirm four years at East Carolina College (Social Studies and Welfare, Student Legislature / Sigma Rho Phi [also pictured in the 1958 Sigma Rho Phi chapter roster, pp. 306–307, no officer title], Kappa Alpha Gamma Rho). Keep 1957 Buccaneer "Bud Herring" credits (p. 181 Playhouse stage manager; p. 301 Cheerleaders) caveated as circumstantial nickname leads and keep the 1957 p. 238 Phi Kappa Alpha "Buddy Herring" entry strictly unresolved (1957 Sigma Rho Phi pp. 246–247 shows no Herring; do NOT equate Phi Kappa Alpha with Kappa Alpha Order).',
      nextLookups: [
        'Check 1953–54 Towson High School student papers and lacrosse team programs to bridge the "B. Herring" / "A. Herring" yearbook entries, plus 1957–58 East Carolina Student Legislature minutes and Oct.–Nov. 1956 East Carolinian issues for attributed motions or the State of the Union program confirming "Bud Herring."'
      ],
      sources: [
        { label: 'The Baltimore Sun — Adrian "Bud" Deams Herring Notice (Dec. 18, 2015, p. A16)', url: 'https://www.newspapers.com/image/263024783/' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2016, p. 6 (In Memoriam: Adrian Herring, 1955, Dec. 16, 2015 — Derivative Index)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2016-Spring.pdf#page=6' },
        { label: 'Towson High School Class of 1955 Yearbook Archive (Adrian Deams Herring)', url: 'https://www.towsonhigh55.com/pics/338.jpg' },
        { label: 'Towson High School, The 1954 Sidelights — Class of 1955, p. 20 / PDF p. 24 ("A. Her- / ring" Caption Only; No Portrait ID Asserted, Internet Archive)', url: 'https://archive.org/download/classmates-yearbook-39096-1954-towson-high-school/39096.pdf#page=24' },
        { label: 'Towson High School, The 1954 Sidelights — JV Lacrosse, p. 88 / PDF p. 92 ("B. Herring" Row 2 — Unexpanded Initial Lead Only, Internet Archive)', url: 'https://archive.org/download/classmates-yearbook-39096-1954-towson-high-school/39096.pdf#page=92' },
        { label: 'Towson High School, Sidelights 1953 — Group 10E, p. 61 / PDF p. 65 ("B. Herring" — Unexpanded Initial Lead Only, Internet Archive)', url: 'https://archive.org/download/classmates-yearbook-38965-1953-towson-high-school/38965.pdf#page=65' },
        { label: 'Towson High School, Sidelights 1953 — Lacrosse ("Stickmen Strong"), p. 86 / PDF p. 90 ("B. Herring" Row 4 — Unexpanded Initial Lead Only, Internet Archive)', url: 'https://archive.org/download/classmates-yearbook-38965-1953-towson-high-school/38965.pdf#page=90' },
        { label: 'Towson High School, Sidelights 1952 — Freshman List, p. 12 / PDF p. 16 ("B. Herring" — Unexpanded Initial Lead Only, Internet Archive)', url: 'https://archive.org/download/classmates-yearbook-38761-1952-towson-high-school/38761.pdf#page=16' },
        { label: 'East Carolina College, The Buccaneer (1959, p. 78 / PDF p. 82 — Senior Portrait & Activities)', url: 'https://archive.org/download/buccaneer1959east/buccaneer1959east.pdf#page=82' },
        { label: 'East Carolina College, The Buccaneer (1959, p. 296 / PDF p. 300 — Kappa Alpha Order, Gamma Rho)', url: 'https://archive.org/download/buccaneer1959east/buccaneer1959east.pdf#page=300' },
        { label: 'East Carolina College, The Buccaneer (1958, PDF p. 228 — Student Legislature, Sigma Rho Phi)', url: 'https://archive.org/download/buccaneer1958east/buccaneer1958east.pdf#page=228' },
        { label: 'East Carolina College, The Buccaneer (1958, pp. 306–307 / PDF p. 310 — Sigma Rho Phi Chapter Photo Roster, Adrian Herring)', url: 'https://archive.org/download/buccaneer1958east/buccaneer1958east.pdf#page=310' },
        { label: 'East Carolina College, The Buccaneer (1956 p. 219, 1957 p. 113 & 1958 p. 141 — Class Listings)', url: 'https://archive.org/download/buccaneer1958east/buccaneer1958east.pdf#page=145' },
        { label: 'East Carolina College, The Buccaneer (1957, p. 238 & pp. 246–247 — Unresolved "Buddy Herring" Phi Kappa Alpha Lead vs. Sigma Rho Phi)', url: 'https://archive.org/download/buccaneer1957east/buccaneer1957east.pdf#page=242' },
        { label: 'East Carolina College, The Buccaneer (1957, p. 181 & p. 301 — "Bud Herring" Playhouse & Cheerleader Leads)', url: 'https://archive.org/download/buccaneer1957east/buccaneer1957east.pdf#page=185' },
        { label: '1940 & 1950 U.S. Censuses (Towson, MD — Odie B. & Mary P. Herring Household)', url: 'https://www.ancestry.com/' }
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
        'Sept. 23, 1961 marriage to Owen Richard Thompson verified by Oct. 15, 1961 Baltimore Sun wedding report (p. 90) and corroborated by mother Mary Pride Herring’s Mar. 30, 1971 Baltimore Sun notice; Towson High School Alumni Association Newsnotes (Spring 2008 Vol. 105 No. 1 p. 3 / PDF 4 "Mrs. Barbara Herring Thompson" & Fall 2015 p. 3 "Barbara Herring Thompson") list Class of 1959 alumni donor recognition (public class designation only, not graduation certification or kinship).',
      nextLookups: [
        'Archive Towson High School Class of 1959 yearbook entries.'
      ],
      sources: [
        { label: 'The Baltimore Sun — "Miss Herring Is Wed" (Oct. 15, 1961, p. 90)', url: 'https://www.newspapers.com/image/377631289/' },
        { label: 'Towson High School Alumni Association Newsnote — Spring 2008, Vol. 105 No. 1, p. 3 / PDF p. 4 (Class of 1959: Mrs. Barbara Herring Thompson — Alumni Donor Roll Only)', url: 'https://thsaa.membershipsoftware.org/files/Newsnotes/2008-Spring.pdf#page=4' },
        { label: 'Towson High School Alumni Association Newsnote — Fall 2015, p. 3 (Spring 2015 Donors: 1959 Barbara Herring Thompson — Class Listing Only)', url: 'https://www.towsonhighalumni.org/files/Newsnotes/2015-Fall.pdf#page=2' },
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
          title: 'Wartime Omaha Press: B-26 Flight Operations (1943) & Postwar Airport Advocacy (1945)',
          text: 'In the Aug. 27, 1943 Martin Marauder plant paper (p. 3, "Martin Pilots Get ’em Flying"), operations manager F. M. Bryant Jr. appears in the Martin-Nebraska B-26 test-crew photograph and is quoted contrasting lay assumptions of a "joy ride" with the intense functional checks and mental demands of flying untried aircraft. On Jan. 17, 1945, the Omaha World-Herald (p. 1, "Test Pilot Criticizes View Superairports Not Needed") reported his luncheon remarks to the Omaha Chamber of Commerce Aerial Transportation Committee warning that Omaha risked being bypassed by major carriers unless it planned early for another major airport (press-reported remarks; no verbatim transcript).',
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
          title: '1929 Brooks Field Cadet Designation, San Antonio Return & 1928–43 Camden Press (Wateree Messenger & Camden Chronicle)',
          text: 'Contemporary Camden press now documents his aviation origin and decade in Kershaw County: The Wateree Messenger introduces F. M. Bryant, Jr. as manager of the Katherine DeLoache Coal Company alongside a Methodist church solo (Sept. 25, 1928, p. 1, col. 2; Katherine DeLoache named proprietress, no song title); reports in a Jan. 20 Washington dispatch (Jan. 22, 1929, p. 1, col. 4, signed P. H. McG.) his War Department designation as a flying cadet to begin training at Brooks Field, San Antonio on March 1 (alongside col. 1 notes that brother John Bryant ran the coal yard while Fred hunted and brother Edward visited from Marion); and contemporaneously confirms his actual attendance and return from the government air school in San Antonio (May 21, 1929, p. 1, col. 6 — without stating field, graduation, rating, duration, or reason for leaving). Back in Camden, a half-page July 16, 1929 Wateree Messenger display ad (p. 4, paired with p. 1 report — treat as one issue, not two independent witnesses) announces an ice house on the Seaboard tracks on West DeKalb St. under Katherine DeLoache Coal Company printing F. M. Bryant, Jr. and J. Edward Bryant (tel. 320 J; Sept. 24, 1929, p. 1 explicitly calls Edward his brother upon returning to Marion without stating a permanent departure). Additional coverage traces musical appearances with brother Edward at Camden Rotary (May 31, 1929, p. 1) and cabaret solo "I Will Always Be in Love With You" (Dec. 6, 1929, p. 5); his first-person printed candidacy notice for DeKalb Township Magistrate (Wateree Messenger, Mar. 18, 1930, p. 4 & p. 1 list with C. B. Blyther and incumbent B. M. Smith — a distinct 1930 race from which he withdrew per Aug. 22 Camden Chronicle); co-hosting St. Mary’s Valentine Dance with Inez and the Curetons (Feb. 16, 1934, p. 5) and attending John Wooten’s Porter Military Academy graduation (June 4, 1937, p. 5); S.C. House bids in 1934 (July 6, 1934 p. 5 notice & p. 1 profile; Aug. 17 rally p. 8; Aug. 22 printed ticket p. 1; Aug. 29 incomplete 31/33-precinct count of 809 superseded by Aug. 31 tally of 879; Sept. 7 Card of Thanks), Jan. 1935 special election (36 votes), 1936 (July 17 Raley’s Mill speaking-order lead among eight House candidates, p. 1 — no speech text or personal remark on Gov. Johnston), and July 22, 1938 Chamber inquiry; Apr. 22, 1938 DeKalb St. showroom plans (p. 1, plans only); community stage roles (Mar. 22, 1935; June 24 & July 8, 1938); and a Mar. 5, 1943 Camden Chronicle notice (p. 3) reporting Fred M. Bryant, Jr. of Baltimore visiting Camden en route to Kansas (no employer or flight-test details stated).',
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
          file: 'sources/fred-bryant-jr-1923-burroughs-diploma.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1923-burroughs-diploma.jpg',
          title: 'Burroughs High School Closing Exercises & Diplomas (Frederick Bryant) — June 14, 1923 Horry Herald',
          year: 1923,
          type: 'newspaper',
          citation: 'The Horry Herald (Conway, SC), Thursday, June 14, 1923, p. 3 (Historic Newspapers of South Carolina)',
          notes: 'Reports Burroughs High School closing exercises June 7–8, 1923, listing Frederick Bryant fifth among Friday evening diploma recipients (no middle name/suffix on page; strong match to Jr. tying 1922 Burroughs debate & 1934 Conway graduation report).'
        },
        {
          file: 'sources/fred-bryant-jr-1929-brooks-cadet.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1929-brooks-cadet.jpg',
          title: 'Young Camden Man Made Flying Cadet (Brooks Field Designation) — Jan. 22, 1929 Wateree Messenger',
          year: 1929,
          type: 'newspaper',
          citation: 'The Wateree Messenger (Camden, SC), Tuesday, January 22, 1929, p. 1 (Historic Newspapers of South Carolina)',
          notes: 'Col. 4 Washington dispatch (Jan. 20, signed P. H. McG.) reporting War Dept. designation of Frederick M. Bryant, Jr. of Camden for Brooks Field aviation training starting Mar. 1 (report of proposed assignment, not official order); col. 1 notes coal-yard operator Fred M. Bryant, Jr. hunting while brother John filled in.'
        },
        {
          file: 'sources/fred-bryant-jr-1929-air-school-return.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1929-air-school-return.jpg',
          title: 'F. M. Bryant Jr. Returns From San Antonio Government Air School — May 21, 1929 Wateree Messenger',
          year: 1929,
          type: 'newspaper',
          citation: 'The Wateree Messenger (Camden, SC), Tuesday, May 21, 1929, p. 1 (Historic Newspapers of South Carolina)',
          notes: 'Col. 6 Social and Personal item confirming F. M. Bryant, Jr. attended the government air school in San Antonio, TX and returned home (proves actual attendance without stating field, graduation, rating, duration, or reason for leaving).'
        },
        {
          file: 'sources/fred-bryant-jr-1929-ice-house-ad.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1929-ice-house-ad.jpg',
          title: 'Joint Ice House Announcement (F. M. Bryant, Jr. & J. Edward Bryant) — July 16, 1929 Wateree Messenger',
          year: 1929,
          type: 'newspaper',
          citation: 'The Wateree Messenger (Camden, SC), Tuesday, July 16, 1929, p. 4 (Historic Newspapers of South Carolina)',
          notes: 'Half-page illustrated display ad ("To Our Friends and Patrons") for Katherine DeLoache Coal Company opening an ice house at the Seaboard tracks on West DeKalb St. (Tel. 320 J), printing F. M. Bryant, Jr. and J. Edward Bryant (firm speaker; neither handwriting nor sole authorship established).'
        },
        {
          file: 'sources/fred-bryant-jr-1930-magistrate-notice.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1930-magistrate-notice.jpg',
          title: 'For Magistrate, DeKalb Township at Camden (F. M. Bryant, Jr.) — Mar. 18, 1930 Wateree Messenger',
          year: 1930,
          type: 'newspaper',
          citation: 'The Wateree Messenger (Camden, SC), Tuesday, March 18, 1930, p. 4 (Historic Newspapers of South Carolina)',
          notes: 'Col. 6 first-person Democratic primary candidacy announcement signed in type "F. M. BRYANT, JR." between C. B. Blyther and incumbent B. M. Smith (printed type only, no autograph; withdrew per Aug. 22, 1930 Camden Chronicle).'
        },
        {
          file: 'sources/fred-bryant-jr-1934-camden-house-candidacy.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1934-camden-house-candidacy.jpg',
          title: 'For House of Representatives (Frederic M. Bryant, Jr.) — July 6, 1934 Camden Chronicle',
          year: 1934,
          type: 'newspaper',
          citation: 'The Camden Chronicle (Camden, SC), Friday, July 6, 1934, p. 5 (Historic Newspapers of South Carolina)',
          notes: 'First-person Democratic primary candidacy announcement to Kershaw County voters signed in type "Frederic M. Bryant, Jr." (paired with p. 1 fuel-dealer profile; distinct from 1936 notice; printed type only, no autograph).'
        },
        {
          file: 'sources/fred-bryant-jr-1938-camden-showroom.jpg',
          thumb: 'sources/thumbs/fred-bryant-jr-1938-camden-showroom.jpg',
          title: 'To Build New Office (Bryant Fuel Co., DeKalb St.) — Apr. 22, 1938 Camden Chronicle',
          year: 1938,
          type: 'newspaper',
          citation: 'The Camden Chronicle (Camden, SC), Friday, April 22, 1938, p. 1 (Historic Newspapers of South Carolina)',
          notes: 'Announcement attributed to Fred M. Bryant of Bryant Fuel Co. outlining plans for a 30×20 ft DeKalb Street office and showroom for refrigerators, heating, and air-conditioning equipment (report of plans only; no design or writing credit).'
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
        'Signed 1942 WWII draft card gives April 7, 1904 (earlier family summaries cited April 4); 1988 feature prints age 82. Horry Herald coverage corroborates his Conway high school graduation — June 14, 1923 p. 3 lists "Frederick Bryant" fifth among June 8 Burroughs High School diploma recipients (no middle initial/suffix; strong match to Jr., alongside Apr. 5, 1923 p. 3 quartettes lead "The Old Flag" & "The Brownies"). Both 1940 (C-1) and 1950 (C 1) censuses and the Aug. 17, 1934 Camden Chronicle rally report (p. 8, distinguishing Conway High graduation from Clemson attendance) corroborate Clemson attendance without a degree against The State’s "1923 graduate" obituary claim. Wateree Messenger & Camden Chronicle coverage (1928–43) documents Katherine DeLoache Coal Co. management & Methodist solo (Sept. 25, 1928), Brooks Field cadet designation (Jan. 22, 1929) & actual San Antonio air school return (May 21, 1929 — strengthens tie to Brooks Field "Bryan" candidate record without settling spelling, graduation, or reason for leaving), July 16, 1929 ice-house ad & p. 1 note with brother J. Edward Bryant (treat same-issue notice & ad as one witness; Sept. 24, 1929 confirms brotherhood without claiming permanent exit), Mar. 18, 1930 DeKalb Magistrate candidacy (withdrew Aug. 22, 1930), 1934/1935/1936/1938 House bids (preserve Aug. 31, 1934 tally of 879 over Aug. 29 incomplete 31/33-precinct 809; Aug. 22 ticket omits Wade H. Jones; July 17, 1936 Raley’s Mill gives speaking order only, no speech text or personal remark on Gov. Johnston), 1938 DeKalb St. showroom plans, fictional 1935/1938 stage roles, Augusta visitor Mrs. T. B. McDowe (June 5, 1936 p. 5; maiden name unstated), and Mar. 5, 1943 Baltimore-to-Kansas Camden stopover (no employer or flight-test details). Keep these strictly as leads: July 3, 1935 Wateree Messenger p. 5 County Treasurer District 14 payment of $112.50 to "Bryant Fuel & Ice Co." (business-only, no individual payee), Dec. 31, 1937 Camden Chronicle p. 3 softball column ("The Skipper", no initial/suffix/trade/family), and Mar. 15, 1940 Camden Chronicle p. 1 Grace Episcopal Good Friday "Crucifixion" tenor listing for unsuffixed "Fred Bryant" (no suffix or proof of performance). Contemporary press also places him singing "O Sole Mio" with brother Richard at brother James Edward Bryant’s May 17, 1939 Marion wedding (Florence Morning News, May 22, 1939, p. 8) and stationed in Omaha in brother Capt. Ralph Sherwood Bryant’s May 18, 1944 KIA notice (p. 4).',
      nextLookups: [
        'Seek March–May 1929 Brooks Field flying cadet rolls and school orders (testing the "Bryan" entry, graduation, and reason for return), underlying Kershaw District 14 voucher for the 1934–35 Bryant Fuel & Ice Co. $112.50 payment, and a scanned copy of "Memoirs of a Test Pilot" alongside Glenn L. Martin Maryland Aviation Museum flight-test records (Middle River, MD).',
        'Check Jan. 16, 1945 Omaha Chamber of Commerce Aerial Transportation Committee minutes, summer 1943 Martin Marauder issues, Camden/Kershaw Chamber correspondence (July 22–Aug. 5, 1938), and 1938 Playmakers’ Guild programs.'
      ],
      sources: [
        { label: 'The Horry Herald (Conway, SC) — Burroughs High School Music & Expression Quartettes (Apr. 5, 1923, p. 3 — Probable Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1923-04-05/ed-1/seq-3.pdf' },
        { label: 'The Horry Herald (Conway, SC) — Burroughs High School Diplomas Awarded June 8 (Frederick Bryant, June 14, 1923, p. 3)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1923-06-14/ed-1/seq-3.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — "A New Enterprise" (Katherine DeLoache Coal Co. Manager) & Methodist Church Solo (Sept. 25, 1928, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1928-09-25/ed-1/seq-1.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — "Young Camden Man Made Flying Cadet" (Brooks Field Designation) & Coal Yard / Brothers Note (Jan. 22, 1929, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1929-01-22/ed-1/seq-1.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — F. M. Bryant, Jr. Returns From San Antonio Government Air School (May 21, 1929, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1929-05-21/ed-1/seq-1.pdf' },
        { label: 'The Camden Chronicle — Camden Rotary Musical Program (Fred & Edward Bryant, May 31, 1929, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1929-05-31/ed-1/seq-1.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — "Now Selling Ice" (F. M. Bryant, Jr. & J. Edward Bryant, West DeKalb St., July 16, 1929, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1929-07-16/ed-1/seq-1.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — "To Our Friends and Patrons" Joint Ice House Display Ad (Katherine DeLoache Coal Co., July 16, 1929, p. 4)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1929-07-16/ed-1/seq-4.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — Edward Bryant Returns to Marion (Calls Fred Brother & Coal/Ice Partner, Sept. 24, 1929, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1929-09-24/ed-1/seq-1.pdf' },
        { label: 'The State (Columbia, SC) — Wooten–Bryant Wedding Report (Nov. 18, 1929, p. 3)', url: 'https://www.newspapers.com/image/748540172/' },
        { label: 'The Camden Chronicle — Cabaret Soloist ("I Will Always Be in Love With You", Dec. 6, 1929, p. 5)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1929-12-06/ed-1/seq-5.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — Announcements for DeKalb Township Magistrate (C. B. Blyther, F. M. Bryant, Jr. & B. M. Smith, Mar. 18, 1930, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1930-03-18/ed-1/seq-1.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — "For Magistrate, DeKalb Township at Camden" First-Person Candidacy Notice (F. M. Bryant, Jr., Mar. 18, 1930, p. 4)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1930-03-18/ed-1/seq-4.pdf' },
        { label: 'The Camden Chronicle — Valentine Dance at St. Mary’s Co-Hosts (Feb. 16, 1934, p. 5)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1934-02-16/ed-1/seq-5.pdf' },
        { label: 'The Camden Chronicle — "Fred M. Bryant Has Announced" (Fuel Dealer Profile, July 6, 1934, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1934-07-06/ed-1/seq-1.pdf' },
        { label: 'The Camden Chronicle — "For House of Representatives" Candidacy Notice (Frederic M. Bryant, Jr., July 6, 1934, p. 5)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1934-07-06/ed-1/seq-5.pdf' },
        { label: 'The Camden Chronicle — Kershaw Campaign Meeting (Conway High Grad vs. Clemson Attendance, Aug. 17, 1934, p. 8)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1934-08-17/ed-1/seq-8.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — Democratic Primary Ticket for Aug. 28 (For Representative: Fred Bryant, Aug. 22, 1934, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1934-08-22/ed-1/seq-1.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — Early Incomplete Kershaw Primary Returns (31/33 Precincts: Fred Bryant 809, Aug. 29, 1934, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1934-08-29/ed-1/seq-1.pdf' },
        { label: 'The Camden Chronicle — Kershaw County Primary Totals (879 Votes for S.C. House, Aug. 31, 1934, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1934-08-31/ed-1/seq-1.pdf' },
        { label: 'The Camden Chronicle — Card of Thanks (Fred M. Bryant, Jr., Sept. 7, 1934, p. 8)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1934-09-07/ed-1/seq-8.pdf' },
        { label: 'The Camden Chronicle — Announces for House Special Election (J. R. Belk Vacancy, Jan. 18, 1935, p. 4)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1935-01-18/ed-1/seq-4.pdf' },
        { label: 'The Camden Chronicle — M. M. Johnson Elected to House (36 Votes for Fred M. Bryant, Jan. 25, 1935, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1935-01-25/ed-1/seq-1.pdf' },
        { label: 'The Camden Chronicle — Kershaw Guards Play "The World’s All Right" (Stage Role Only, Mar. 22, 1935, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1935-03-22/ed-1/seq-1.pdf' },
        { label: 'The Wateree Messenger (Camden, SC) — Kershaw County Treasurer 1934–35 School Claims (District 14: Bryant Fuel & Ice Co. $112.50, July 3, 1935, p. 5 — Business Lead Only)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1935-07-03/ed-1/seq-5.pdf' },
        { label: 'The Camden Chronicle — Mrs. T. B. McDowe Visits Mr. & Mrs. Fred M. Bryant, Jr. (June 5, 1936, p. 5)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1936-06-05/ed-1/seq-5.pdf' },
        { label: 'The Camden Chronicle — "Raley’s Mill Folks Hear Speakers First" (Fred M. Bryant, Jr. Heads 8 House Speakers, July 17, 1936, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1936-07-17/ed-1/seq-1.pdf' },
        { label: 'The Camden Chronicle — Porter Military Academy Commencement (John Wooten Graduation, June 4, 1937, p. 5)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1937-06-04/ed-1/seq-5.pdf' },
        { label: 'The Camden Chronicle — "Outlook For Soft Ball Next Summer" (Dec. 31, 1937, p. 3 — Unconfirmed Namesake Lead Only)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1937-12-31/ed-1/seq-3.pdf' },
        { label: 'The Camden Chronicle — "To Build New Office" (Bryant Fuel Co. DeKalb St. Showroom Plans, Apr. 22, 1938, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1938-04-22/ed-1/seq-1.pdf' },
        { label: 'The Camden Chronicle — Playmakers’ Guild "The Night of January 16th" Review (June 24, 1938, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1938-06-24/ed-1/seq-1.pdf' },
        { label: 'The Camden Chronicle — Guilty Verdict in Second Mock Trial (Frank H. Heath Review, July 8, 1938, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1938-07-08/ed-1/seq-1.pdf' },
        { label: 'The Camden Chronicle — Chamber Requests Views of Candidates (July 22, 1938, p. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1938-07-22/ed-1/seq-1.pdf' },
        { label: 'Florence Morning News — James Edward Bryant Marion Wedding ("O Sole Mio" duet, May 22, 1939, p. 8)', url: 'https://www.newspapers.com/image/983397477/' },
        { label: 'The Camden Chronicle — "Crucifixion Will Be Good Friday Offering" (Grace Episcopal Tenors: Unsuffixed Fred Bryant, Mar. 15, 1940, p. 1 — Lead Only)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1940-03-15/ed-1/seq-1.pdf' },
        { label: 'The Camden Chronicle — Visit by Fred M. Bryant, Jr. of Baltimore En Route to Kansas (Mar. 5, 1943, p. 3)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1943-03-05/ed-1/seq-3.pdf' },
        { label: 'The Martin Marauder (Omaha) — "Martin Pilots Get ’em Flying" (Aug. 27, 1943, p. 3)', url: 'https://www.newspapers.com/image/673299578/' },
        { label: 'Florence Morning News — Capt. Ralph S. Bryant KIA Notice (May 18, 1944, p. 4, places Frederick in Omaha)', url: 'https://www.newspapers.com/image/983266861/' },
        { label: 'Omaha World-Herald — "Test Pilot Criticizes View Superairports Not Needed" (Jan. 17, 1945, p. 1)', url: 'https://www.newspapers.com/image/882432945/' },
        { label: 'Florence Morning News Feature — B-29 Test Pilot Profile (June 19, 1988, p. 1 & p. 3)', url: 'https://www.newspapers.com/image/985337243/' },
        { label: 'Myrtle Beach Sun-News — Enola Gay Flight Test Profile (May 16, 1988)', url: 'https://www.newspapers.com/image/807779242/' },
        { label: 'The State Obituary — "Frederick M. Bryant Jr., pilot, tested Enola Gay" (Oct. 21, 1990, p. 4-B)', url: 'https://www.newspapers.com/image/751987847/?article=de1910aa-1f04-4557-9745-db717759e38b' },
        { label: '1930 SC Soundex M2057 Roll 15, B653, Img 4193 — Frederic M. (25) & Martha I. (23) Bryant, Kershaw Co. (Derivative Index, Internet Archive)', url: 'https://archive.org/download/soundex1930sc015/soundex1930sc015.pdf#page=4193' },
        { label: 'WWII Draft Card (1942), Kershaw County Marriage (Nov. 9, 1929) & 1930–1950 U.S. Censuses', url: 'https://www.ancestry.com/' },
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
        },
        {
          title: 'Hemingway School (1922), USC Gamecock / Collegiate Club (1925–27), Teaching (1928–29) & Camden Social Circle (1931–38)',
          text: 'Contemporary Carolina press documents Inez Wooten’s student, teaching, and early Camden years: second place in the girls’ expression contest ("Dady-Long-Legs") at Hemingway School commencement (The County Record, May 25, 1922, p. 1 — probable match); University of South Carolina student activities in The Gamecock (Nov. 13, 1925, p. 2, appearing in the modern group "glorifying Ziegfeld" at the annual Y.W.C.A. chapel benefit fashion show; Nov. 20, 1925, p. 2, serving at the Legion Auxiliary American Education Week program) and as USC Collegiate Club vice-president ("Miss Inez Wooten of Florence," Columbia Sunday Record "Carolina Co-Ed," Mar. 6, 1927, p. 13); visiting Myrtle Beach with aunt Miss Annie Burney from Clarkton, N.C. (Florence Morning News, Apr. 29, 1928, p. 7) and moving to Myrtle Beach after teaching in North Carolina (Apr. 28, 1929, p. 7; Jan. 30, 1929 Whiteville teaching item remains an unconfirmed lead pending Columbus County faculty lists). In Camden, The Camden Chronicle notes sister Sarah Wooten’s visit (July 17, 1931, p. 5), hosting Miss Sterne & Augusta house guest Mrs. Thomas McDow / Mrs. T. B. McDowe (Nov. 18, 1932 & June 5, 1936, p. 5 — maiden name unstated), co-hosting St. Mary’s Valentine Dance with Fred and the Curetons (Feb. 16, 1934, p. 5), attending Porter Military Academy commencement in Charleston listing graduate John Wooten (June 4, 1937, p. 5), and a June 10, 1938 Personal Mention (p. 5, col. 3 — clearly reading "Wooten" despite OCR "Woolen") noting Citadel student John Wooten visiting his sister Mrs. Fred Bryant in Camden.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/martha-wooten-bryant-1925-gamecock-ywca.jpg',
          thumb: 'sources/thumbs/martha-wooten-bryant-1925-gamecock-ywca.jpg',
          title: 'Annual Y.W.C.A. Benefit Fashion Show (Inez Wooten) — Nov. 13, 1925 The Gamecock (USC)',
          year: 1925,
          type: 'newspaper',
          citation: 'The Gamecock (University of South Carolina, Columbia, SC), Nov. 13, 1925, p. 2 (Historic Newspapers of South Carolina)',
          notes: 'Col. 1 report of the Y.W.C.A. chapel benefit fashion show placing Inez Wooten in the modern group ("glorifying Ziegfeld"); campus performance credit only, no script or authorship.'
        },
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
          file: 'sources/wooten-1920-florence-census.jpg',
          thumb: 'sources/thumbs/wooten-1920-florence-census.jpg',
          title: 'John H. & Amelia B. Wooten With Inez (13) — 1920 U.S. Census (Florence, SC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Florence City Ward 2, Florence County, South Carolina (NARA T625 roll 1695)',
          notes: '109 South R. R. Ave., lines 52–57: John H. Wooten (36, commercial traveler, wholesale, NC), Amelia B. (39, NC), Inez (13, NC), Sarah (6, SC), David (3, SC), and infant John (SC).'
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
      chartNotes: 'Complete Feb. 18, 1998 Baltimore Sun obituary, Nov. 18, 1929 State wedding report, Nov. 1925 USC Gamecock notices (Y.W.C.A. chapel fashion show & Legion Auxiliary), and 1920 Florence census (with parents John H. & Amelia B. Wooten) now archived, alongside 1922–38 Hemingway, Columbia (USC Collegiate Club), Florence/Myrtle Beach, and Camden Chronicle notices (sister Sarah Wooten 1931; Augusta visits by Mrs. Thomas McDow / Mrs. T. B. McDowe 1932/1936 [maiden name unstated]; 1934 St. Mary’s Valentine Dance; 1937 Porter Military Academy commencement & June 10, 1938 Citadel student visit for brother John Wooten [image reads "Wooten" despite OCR "Woolen"; no parent named]). Note minor date discrepancy between Nov. 9 marriage return and Nov. 18 State dispatch ("high noon Saturday" = Nov. 16); treat the Jan. 30, 1929 Florence Morning News Whiteville teaching notice strictly as a probable lead until corroborated by Columbus County / G. O. Rogers 1928–29 faculty rolls.',
      nextLookups: [
        'Trace parents John H. Wooten and Amelia B. (Burney) Wooten in 1900–1910 Bladen County, North Carolina censuses, and check the 1938 Citadel cadet register for brother John Wooten’s identifying details.',
        'Check G. O. Rogers’s 1928–29 Whiteville High School / Columbus County principal’s annual report to verify the Jan. 30, 1929 teaching lead, plus USC 1925 YWCA program and Collegiate Club papers.'
      ],
      sources: [
        { label: 'The Baltimore Sun Obituary — Inez W. Bryant (Feb. 18, 1998, p. 24)', url: 'https://www.newspapers.com/image/172691248/' },
        { label: 'The Gamecock (USC) — Annual Y.W.C.A. Benefit Fashion Show (Inez Wooten, Nov. 13, 1925, p. 2)', url: 'https://historicnewspapers.sc.edu/lccn/2012218660/1925-11-13/ed-1/seq-2.pdf' },
        { label: 'The Gamecock (USC) — Miss Wofford Speaks to Legion Auxiliary (Inez Wooten Volunteer, Nov. 20, 1925, p. 2)', url: 'https://historicnewspapers.sc.edu/lccn/2012218660/1925-11-20/ed-1/seq-2.pdf' },
        { label: 'The State — Wooten–Bryant Wedding Report (Nov. 18, 1929, p. 3)', url: 'https://www.newspapers.com/image/748540172/' },
        { label: 'The Camden Chronicle — Sarah Wooten Visits Sister Mrs. Fred Bryant (July 17, 1931, p. 5)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1931-07-17/ed-1/seq-5.pdf' },
        { label: 'The Camden Chronicle — Mrs. Fred Bryant Entertains Miss Sterne & Mrs. Thomas McDow (Nov. 18, 1932, p. 5)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1932-11-18/ed-1/seq-5.pdf' },
        { label: 'The Camden Chronicle — Valentine Dance at St. Mary’s Co-Hosts (Feb. 16, 1934, p. 5)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1934-02-16/ed-1/seq-5.pdf' },
        { label: 'The Camden Chronicle — Mrs. T. B. McDowe Visits Mr. & Mrs. Fred M. Bryant, Jr. (June 5, 1936, p. 5)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1936-06-05/ed-1/seq-5.pdf' },
        { label: 'The Camden Chronicle — Porter Military Academy Commencement (John Wooten Graduation, June 4, 1937, p. 5)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1937-06-04/ed-1/seq-5.pdf' },
        { label: 'The Camden Chronicle — Citadel Student John Wooten Visits Sister Mrs. Fred Bryant (June 10, 1938, p. 5 — Image Reads "Wooten" Despite OCR "Woolen")', url: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1938-06-10/ed-1/seq-5.pdf' },
        { label: 'The County Record (Kingstree, SC) — Hemingway School Commencement Expression Contest (May 25, 1922, p. 1)', url: 'https://www.newspapers.com/image/839036656/' },
        { label: 'The Sunday Record (Columbia, SC) — "Carolina Co-Ed" USC Collegiate Club Vice-President (Mar. 6, 1927, p. 13)', url: 'https://www.newspapers.com/image/744585373/' },
        { label: 'Florence Morning News — Myrtle Beach Visit With Aunt Annie Burney (Apr. 29, 1928, p. 7)', url: 'https://www.newspapers.com/image/983277285/' },
        { label: 'Florence Morning News — Whiteville Teaching Lead (Jan. 30, 1929, p. 5, unconfirmed lead)', url: 'https://www.newspapers.com/image/983284179/' },
        { label: 'Florence Morning News — North Carolina Teacher Moves to Myrtle Beach for Summer (Apr. 28, 1929, p. 7)', url: 'https://www.newspapers.com/image/983278089/' },
        { label: '1920 U.S. Federal Census — Florence City, SC (John H. & Amelia B. Wooten, Internet Archive)', url: 'https://archive.org/download/14thcensusofpopu1695unit/page/n912.jpg' },
        { label: '1930 SC Soundex M2057 Roll 15, B653, Img 4193 — Frederic M. (25) & Martha I. (23) Bryant, Kershaw Co. (Derivative Index, Internet Archive)', url: 'https://archive.org/download/soundex1930sc015/soundex1930sc015.pdf#page=4193' },
        { label: 'The State — Frederic M. Bryant Jr. Obituary (Oct. 21, 1990, p. 4-B)', url: 'https://www.newspapers.com/image/751987847/?article=de1910aa-1f04-4557-9745-db717759e38b' },
        { label: 'Kershaw County, SC Marriage Record (Nov. 9, 1929) & 1930–1950 U.S. Censuses (Camden & Towson)', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'ralph-sherwood-bryant',
      name: 'Capt. Ralph Sherwood Bryant, USAAF',
      portrait: 'sources/ralph-sherwood-bryant-portrait.jpg',
      dates: 'Aug. 14, 1915 – Apr. 29, 1944',
      birthYear: 1915,
      deathYear: 1944,
      birthPlace: 'Huntington, Georgia',
      deathPlace: 'English Channel, about 30 miles off England (MACR 5473, image 14)',
      branch: 'bryant',
      generation: 3,
      status: 'verified',
      tagline: 'Wofford Class of 1937, GMC teacher & posthumous Silver Star honoree lost leading the Apr. 29, 1944 Berlin raid',
      summary:
        'Born August 14, 1915 in Huntington, Georgia (per his signed October 16, 1940 WWII draft registration). Graduated with an A.B. in Wofford College’s Class of 1937 (The Bohemian, p. 36, pictured separately from Marion classmate Evander Cullen Bryant) and taught at Georgia Military College in Milledgeville before commissioning in the USAAF (786th Bomb Squadron, 466th Bomb Group). On April 29, 1944 he flew aboard B-24H 41-28784 leading the 96th Combat Bomb Wing over Berlin; after generator trouble, flak damage, and low fuel forced a Channel ditching ~30 miles off England, he was killed in action and posthumously awarded the Silver Star (G.O. #453, Hq. 8th Air Force, June 12, 1944).',
      tidbits: [
        {
          title: 'MACR 5473 Full Mission Record: Command Aboard Lead B-24H #41-28784 Over Berlin (Apr. 29, 1944)',
          text: 'MACR 5473 (images 2–4 and 14) records Capt. Ralph S. Bryant (O-437192) in the Command slot — with 1st Lt. Alfred H. Locke as Pilot — aboard B-24H #41-28784 leading the 96th Combat Bomb Wing over Berlin. A handwritten "466 Bm Gp" annotation beside his serial on page 3 bridges his 786th BS / 466th BG assignment to the 389th BG / 564th BS (PFF) Pathfinder mission led with 1st Lt. Kenneth O. Reed. After electrical/suit-heating failures, flak damage to an engine, and a fuel leak, the bomber ditched ~30 miles off England, where Royal Marine Launch #498 rescued survivors while Bryant was lost.',
          confidence: 'verified'
        },
        {
          title: 'Posthumous Silver Star (G.O. #453, June 12, 1944), Air Medal, Purple Heart & Cambridge Burial',
          text: 'His official USAAF Silver Star Decoration card records posthumous award to Capt. Ralph S. Bryant (O-437192, Air Corps, Marion, S.C.) under General Orders #453, Hq. 8th Air Force, June 12, 1944. His ABMC interment card (786th BS, 466th BG) confirms the Silver Star, Air Medal, and Purple Heart, burial at Cambridge American Cemetery (Plot A, Row 5, Grave 32), and next of kin Mrs. Gleaves F. Bryant (Arlington, Va.); the 1946 War Department South Carolina Honor List (p. 11) lists both Capt. Ralph S. Bryant (O-437192) and 1st Lt. Evander C. Bryant (O-350342) KIA from Marion County.',
          confidence: 'verified'
        },
        {
          title: 'Wofford Class of 1937 (The Bohemian, p. 36), Wofford College Journal (1934–37) & SMU M.A. (1938)',
          text: 'Wofford College’s 1937 Bohemian (p. 36) documents Ralph S. Bryant, A.B., of Marion, S.C. (Sigma Upsilon, Beta Pi Theta, Delta Chi Alpha, International Relations Club) separately from Marion classmate Evander Cullen Bryant, confirming Class of 1937 alongside the Feb. 23, 1946 Florence Morning News. In The Wofford College Journal (Vols. 45–47), he served as Assistant Editor with R. M. Phillips (Vol. 45 issues 1, 3, 5; Vol. 46(5) May 1936) and Contributing Editor (Vol. 47(3–5) Feb.–May 1937, distinct from Circulation Manager Cullen Bryant), publishing poetry and fiction under verified issue dates: "Refrain" & "Autumn" (Feb. 1936, 46(3); "Refrain" won the February poetry prize announced in May 1936, 46(5)), "Christianity," "Opportunity" & "Creation’s Unity" (Apr. 1936, 46(4)), "Retribution?," "Upsets" (class novel chapter), "Egoist" & "Friend" (May 1936, 46(5)), "Summer Evening" (Dec. 1936, 47(2)), and "Paradise Garden" (Feb. 1937, 47(3)). Awarded a Southern Methodist University graduate trustee scholarship (Dallas Journal, May 19, 1937, p. 11), he earned his SMU M.A. in summer 1938 and became Head of the Spanish Department at Georgia Military College (Macon Telegraph, Sept. 4, 1938, p. 11) before signing his Oct. 16, 1940 GMC draft card (Aug. 14, 1915, Huntington, Ga.; mother Mrs. Lillie McMillan Bryant, Evans St., Marion; 6 ft. 1 in., 155 lbs.).',
          confidence: 'verified'
        },
        {
          title: '1944 Marion Memorial Service & Florence AAF Posthumous Medal Presentation',
          text: 'Contemporary South Carolina press details the tributes following his April 29, 1944 loss: The State (May 20, 1944, p. 1 — paralleling the May 18 Florence Morning News and not an independent source) notes his Feb. 4, 1944 overseas departure, deputy squadron commanding officer and operations officer duties, prior Air Medal, and reported Aug. 17, 1943 marriage to Gleaves Fields; the Florence Morning News (June 1, 1944, p. 2) covers his May 28 Marion Methodist memorial service featuring the Marion County State Guard, flag presentation by E. B. Hamer, a tribute and original poem by C. A. Willcox Jr., and remarks by Shaw Field’s Maj. H. E. Keller; and the Sumter Item (Dec. 28, 1944, p. 6) reports Col. Arthur I. Ennis presenting the posthumous Silver Star and Air Medal to widow Gleaves Fields Bryant at a Florence Army Air Field retreat ceremony (note: the Dec. 1944 dispatch shifted both his undergraduate and SMU graduate degree years two years later than the contemporary 1937 Bohemian and Sept. 1938 Macon Telegraph records).',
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
          file: 'sources/ralph-bryant-1936-wofford-journal-may.pdf',
          title: 'Wofford College Journal, Vol. 46 No. 5 (May 1936) — Cover & Closing Masthead (Assistant R. S. Bryant)',
          year: 1936,
          type: 'vital',
          citation: 'Wofford College, The Journal, Vol. 46, No. 5 (May 1936), cover & closing masthead, PDF pp. 127 & 157 (Internet Archive)',
          notes: 'Establishes the correct May 1936 issue framing (enclosing Retribution?, Upsets, Egoist, Friend, and the prize list awarding the February poetry prize for Refrain) and lists R. S. Bryant as Assistant Editor.'
        },
        {
          file: 'sources/ralph-bryant-1937-wofford-journal-feb.pdf',
          title: 'Wofford College Journal, Vol. 47 No. 3 (Feb. 1937) — "Paradise Garden" Contents & Masthead (R. S. vs. Cullen Bryant)',
          year: 1937,
          type: 'vital',
          citation: 'Wofford College, The Journal, Vol. 47, No. 3 (Feb. 1937), cover, contents & closing masthead, PDF pp. 65, 67 & 95 (Internet Archive)',
          notes: 'Establishes Feb. 1937 issue for short story "Paradise Garden" (Ralph S. Bryant, p. 11) and distinguishes Contributing Editor R. S. Bryant from Business Staff Circulation Manager Cullen Bryant on the same masthead.'
        },
        {
          file: 'sources/ralph-bryant-1937-wofford-bohemian.jpg',
          thumb: 'sources/thumbs/ralph-bryant-1937-wofford-bohemian.jpg',
          title: 'Ralph S. Bryant, A.B. (Marion, SC) — Wofford College The Bohemian, 1937, p. 36',
          year: 1937,
          type: 'vital',
          citation: 'Wofford College, The Bohemian (1937), Seniors, p. 36 (Internet Archive)',
          notes: 'Senior portrait and societies for Ralph S. Bryant, A.B., Marion, S.C., printed separately on the same page from Marion classmate Evander Cullen Bryant — confirming Wofford Class of 1937.'
        },
        {
          file: 'sources/ralph-sherwood-bryant-1937-bohemian-editor.jpg',
          thumb: 'sources/thumbs/ralph-sherwood-bryant-1937-bohemian-editor.jpg',
          title: 'Ralph S. Bryant, Editor (With Sponsor Miss Sherwood Miles) — Wofford College The Bohemian, 1937',
          year: 1937,
          type: 'vital',
          citation: 'Wofford College, The Bohemian (1937), source PDF p. 182 / leaf n181 (Internet Archive)',
          notes: 'Names "RALPH S. BRYANT, Editor" with inset portrait below sponsor Miss Sherwood Miles (no personal kinship inferred; companion foreword/dedications use institutional voice without individual bylines).'
        },
        {
          file: 'sources/ralph-bryant-1940-wwii-draft.jpg',
          thumb: 'sources/thumbs/ralph-bryant-1940-wwii-draft.jpg',
          title: 'Ralph Sherwood Bryant — Signed WWII Draft Registration Card (Oct. 16, 1940)',
          year: 1940,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 — Baldwin County, GA (Fold3)',
          notes: 'Locks exact birth date (Aug. 14, 1915) and birthplace (Huntington, Georgia), residence Vinson Hall, employer Georgia Military College (Milledgeville), and mother Mrs. Lillie McMillan Bryant (Evans St., Marion, S.C.).'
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
          file: 'sources/ralph-bryant-1944-silver-star-card.jpg',
          thumb: 'sources/thumbs/ralph-bryant-1944-silver-star-card.jpg',
          title: 'Capt. Ralph S. Bryant (O-437192) — Posthumous Silver Star Award Card (June 12, 1944)',
          year: 1944,
          type: 'military',
          citation: 'USAAF Award Cards — Silver Star Decoration, G.O. #453, Hq. 8th Air Force, June 12, 1944 (NARA / Army Air Corps Museum)',
          notes: 'Official posthumous Silver Star card citing G.O. #453, Hq. 8th Air Force, June 12, 1944 for Capt. Ralph S. Bryant (O-437192), Marion, S.C.'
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
        '1937 Wofford Bohemian (p. 36 & Editor/Sponsor page PDF p. 182 naming "RALPH S. BRYANT, Editor" below Miss Sherwood Miles — institutional foreword/dedications carry no individual byline) and Feb. 1937 Wofford College Journal masthead separate Ralph S. Bryant (A.B., Contributing Editor) from classmate Evander Cullen Bryant (Circulation Manager). Vols. 45–47 covers/contents establish exact 1934–37 Journal issue dates; keep Nov. 1934 (45(1) unsigned "Quick and Brief") and Dec. 1935 (46(2) "This and That" signed "R. S. B.") caveated. Signed Oct. 16, 1940 draft card locks birth as Aug. 14, 1915, Huntington, Ga. (derivative 1930 SC Soundex M2057 r15 img. 4967 prints age 15 vs. 14 on Apr. 1, 1930 — retain both without altering birth date); May 1937 Dallas Journal & Sept. 1938 Macon Telegraph verify SMU trustee scholarship, summer 1938 M.A., and GMC Spanish chair (prefer over Dec. 28, 1944 Sumter Item’s two-year offset). Silver Star card cites G.O. #453, Hq. 8th Air Force, June 12, 1944; EXCLUSION: 1961 Army Register retired Maj. Ralph S. Bryant (O-926619) is a DIFFERENT officer! Retrospective Second Air Division Association veteran publications (cited only, no Bryant byline): (1) June 1974 News Letter 12(2) p. 4 (ed. John H. Woolnough) editorial note placing 786th ops officer Bryant aboard 389th BG PFF 41-28784 with Locke’s crew (separate from Cotner/Hitchcock & Pipes); (2) Summer 1988 Journal 27(2) p. 10 ("Target: Berlin") by crewman Dale R. Van Blair — calls Bryant "Col." (contrary to Captain on award card) and differs on 20th Combat Wing/command details from Van Blair’s later Weebly text (same witness, not independent confirmation); (3) Fall 1990 Journal 29(3) p. 25 ("LUCKY #607") crediting flight engineer Jim Auman recalling six weeks of Alamogordo high-altitude formation training under Capt. Bryant (opening "September 1944" conflicts internally with his Feb. 1944 departure and Bryant’s April 1944 death — do NOT silently supply a replacement year; photo is a different crew).',
      nextLookups: [
        'Retrieve the full text of General Orders #453 (Hq. 8th Air Force, June 12, 1944) and 466th/389th BG operations files for Apr. 29, 1944, compare original 1930 Marion T626 r2206 for the age-15 entry, and locate his official Aug. 1943 marriage return with Gleaves Fields and SMU Aug. 1938 commencement program.'
      ],
      sources: [
        { label: '1930 SC Soundex M2057 Roll 15, B653, Img 4967 — Lily McM. Bryant & Son Ralph (Age 15 Discrepancy, Derivative Index, Internet Archive)', url: 'https://archive.org/download/soundex1930sc015/soundex1930sc015.pdf#page=4967' },
        { label: 'Wofford College — The Journal, Vol. 45 No. 1 (Nov. 1934, unsigned "Quick and Brief" pp. 23–24 — Uncredited Lead Only)', url: 'https://archive.org/download/woffordcollegejo4519woff/woffordcollegejo4519woff.pdf#page=5' },
        { label: 'Wofford College — The Journal, Vol. 46 No. 5 (May 1936, PDF pp. 127 & 157, Internet Archive)', url: 'https://archive.org/download/woffordcollegejo4619woff/woffordcollegejo4619woff.pdf#page=127' },
        { label: 'Wofford College — The Journal, Vol. 47 No. 3 (Feb. 1937, "Paradise Garden" & masthead, PDF p. 65, Internet Archive)', url: 'https://archive.org/download/woffordcollegejo4719woff/woffordcollegejo4719woff.pdf#page=65' },
        { label: 'Wofford College — The Journal, Vol. 45 (1934–35 Assistant), Vol. 46(3–4) (Feb. & Apr. 1936 Poems) & Vol. 47(2,4–5) (Dec. 1936–May 1937)', url: 'https://archive.org/download/woffordcollegejo4619woff/woffordcollegejo4619woff.pdf#page=61' },
        { label: 'Wofford College — The Journal, Vol. 46 No. 2 (Dec. 1935, "This and That" signed R. S. B. — probable-authorship lead)', url: 'https://archive.org/download/woffordcollegejo4619woff/woffordcollegejo4619woff.pdf#page=29' },
        { label: 'Wofford College — The Bohemian, 1937 Seniors, p. 36 (Internet Archive)', url: 'https://archive.org/details/bohemianyearbook2019woff/page/n39' },
        { label: 'Wofford College — The Bohemian, 1937 Editor & Sponsor Page (PDF p. 182 & Institutional Front/Closing Matter, Internet Archive)', url: 'https://archive.org/download/bohemianyearbook2019woff/bohemianyearbook2019woff.pdf#page=7' },
        { label: 'U.S. Army Register (1961, Retired Lists) — Namesake Exclusion: Maj. Ralph S. Bryant O-926619 Ret. 1946 (Distinct Officer, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2345/images/40014_1821100517_0693-00038' },
        { label: 'The Dallas Journal — SMU Graduate Trustee Scholarship Award (May 19, 1937, p. 11)', url: 'https://www.newspapers.com/image/1222547888/' },
        { label: 'The Macon Telegraph — GMC Head of Spanish Department & Summer 1938 SMU M.A. (Sept. 4, 1938, p. 11)', url: 'https://www.newspapers.com/image/826250097/' },
        { label: 'Florence Morning News — James Edward Bryant Marion Wedding (May 22, 1939, p. 8, Ralph groomsman)', url: 'https://www.newspapers.com/image/983397477/' },
        { label: 'Fold3 — WWII Draft Registration Card, Ralph Sherwood Bryant (Oct. 16, 1940)', url: 'https://www.fold3.com/file/647160063' },
        { label: 'Florence Morning News — "Ralph S. Bryant Dies in Action" (May 18, 1944, p. 4)', url: 'https://www.newspapers.com/image/983266861/' },
        { label: 'The State (Columbia, SC) — "Captain Bryant, Marion, Killed" (May 20, 1944, p. 1)', url: 'https://www.newspapers.com/image/748901722/' },
        { label: 'Florence Morning News — "Memorial Services for Capt. Bryant" & Willcox Poem (June 1, 1944, p. 2)', url: 'https://www.newspapers.com/image/983270990/' },
        { label: 'The Item (Sumter, SC) — Posthumous Silver Star & Air Medal Presentation to Widow (Dec. 28, 1944, p. 6)', url: 'https://www.newspapers.com/image/668954270/' },
        { label: 'USAAF Silver Star Decoration Card — Capt. Ralph S. Bryant, G.O. #453 (June 12, 1944)', url: 'https://www.armyaircorpsmuseum.org/nara-award-cards/pictures/4530002_169_0947.jpg' },
        { label: 'Fold3 / NARA Missing Air Crew Report (MACR 5473 — B-24H 41-28784, Apr. 29, 1944)', url: 'https://www.fold3.com/' },
        { label: 'American Battle Monuments Commission (Cambridge American Cemetery — Plot A, Row 5, Grave 32)', url: 'https://www.abmc.gov/' },
        { label: 'Second Air Division Association News Letter 12(2) — Attlebridge Notes on 41-28784 & Ralph S. Bryant (June 1974, p. 4 — Editorial Note Lead, B24.net)', url: 'https://www.b24.net/2ndADA-Newsletters/1974-Jun.pdf#page=4' },
        { label: 'Second Air Division Association Journal 27(2) — Dale R. Van Blair, "Target: Berlin" (Summer 1988, p. 10 — Rank/Wing Discrepancy Caveat, B24.net)', url: 'https://www.b24.net/2ndADA-Newsletters/1988-Summer.pdf#page=10' },
        { label: 'Second Air Division Association Journal 29(3) — Jim Auman, "LUCKY #607" Alamogordo Training Under Capt. Bryant (Fall 1990, p. 25 — Year-Conflict Caveat, B24.net)', url: 'https://www.b24.net/2ndADA-Newsletters/1990-Fall.pdf#page=25' },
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
          title: 'Brother & Correspondent in Winthrop Accession 546 & Contemporary Family Press (1929–51)',
          text: 'Family letters exchanged with elder brother Frederic Morse Bryant Jr. survive in Winthrop University’s Louise Pettus Archives (Accession 546). Contemporary South Carolina press records mother Mrs. F. M. Bryant’s Marion reception for the new Mrs. Malcolm Bryant with a guest-written bride’s advice book (Morning News Review, Jan. 26, 1929, p. 8), Malcolm serving as groomsman at brother James Edward Bryant’s May 17, 1939 Marion wedding (Florence Morning News, May 22, 1939, p. 8), his U.S. Army service in North Africa in brother Capt. Ralph Sherwood Bryant’s May 18, 1944 KIA notice (p. 4; echoed in The State, May 20, 1944, p. 1), and Capt. Malcolm McMillan Bryant of Fort Bragg serving as best man at his son’s Dec. 16, 1950 Camden wedding at Lyttleton Street Methodist Church, where antique candelabras he had brought from Germany adorned the choir rails (The State, Jan. 20, 1951, p. 2-B).',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Birthplace (Wilmington, NC), dates, military theaters, marriages, and Belin Cemetery inurnment verified by his Dec. 11, 2000 Myrtle Beach Sun News obituary (p. 9C); 1929, 1939, 1944, and Jan. 20, 1951 State notices corroborate family ties, wartime North Africa service, and Fort Bragg posting. Unconfirmed/collateral leads: (1) Dec. 16, 1940 Wilmington Star-News Camp Pender CCC lead — the May 10, 1940 Pender County ED 71-17 census (Camp P-74, separate from Holly Twp. ED 71-9) lists a different commanding officer (Preston M. Motes, 30, SC) with no Bryant on sheet, leaving a later Dec. 1940 transfer open to check in NARA Atlanta RG 95 CCC Correspondence (095-52A4 boxes 24 [NC P-74, NC F-15] & 59; 095-54A117 box 1); (2) Apr. 13, 1950 NY arrival of USNS General Maurice Rose from Bremerhaven (NARA T715 r7817 img. 1198, sheet 104 lines 19–20) lists wife Katherine D. Bryant (43) & son Malcolm M. Jr. (20) bound for 6 Elizabeth St., Marion (father’s own sailing unconfirmed); (3) 1961 U.S. Army Register retired lists (img. 37) enter candidate Maj. Malcolm M. Bryant (O-243191, ret. July 1, 1959, RES) pending service-number confirmation.',
      nextLookups: [
        'Check NARA Atlanta RG 95 CCC Correspondence (095-52A4 boxes 24 & 59; 095-54A117 box 1) for Dec. 1940 Camp Pender/Patterson officer rolls, verify Army service number O-243191 against personnel orders, check the separate military roster for the Apr. 1950 USNS General Maurice Rose sailing, and review Winthrop Accession 546.'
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
        { label: 'The Morning News Review (Florence, SC) — Marion Reception for New Mrs. Malcolm Bryant (Jan. 26, 1929, p. 8)', url: 'https://www.newspapers.com/image/983283991/' },
        { label: 'Florence Morning News — James Edward Bryant Marion Wedding (May 22, 1939, p. 8, Malcolm groomsman)', url: 'https://www.newspapers.com/image/983397477/' },
        { label: 'Star-News (Wilmington, NC) — Camp Pender CCC Transfer Remarks by Lt. Malcolm M. Bryant (Dec. 16, 1940, p. 4, unconfirmed lead)', url: 'https://www.newspapers.com/image/876374705/' },
        { label: '1940 U.S. Census — Pender County, NC ED 71-17 Description (CCC Camp P-74 District Key, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/ed-descriptions/nc/pender-county/m-t1224-00109-00761.jpg' },
        { label: '1940 U.S. Census — Pender County, NC ED 71-17 Sheet 1A (May 10, 1940: Camp P-74 CO Preston M. Motes; No Bryant — Lead)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/nc/pender-county/ed/71-17/m-t0627-02956-00245.jpg' },
        { label: 'NARA at Atlanta — RG 95 Forest Service CCC Correspondence Finding Aid (Boxes 24 & 59: NC P-74, NC F-15 & FY 1941 Personnel)', url: 'https://www.archives.gov/atlanta/finding-aids/rg95_ccc_corr.html' },
        { label: 'NARA T715 Roll 7817 — USNS General Maurice Rose Passenger List (Apr. 13, 1950: Wife Katherine D. & Son Malcolm M. Jr. — Collateral Lead, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7488/images/NYT715_7817-1198' },
        { label: 'U.S. Army Register (1961, Retired Lists) — Candidate Maj. Malcolm M. Bryant O-243191 Ret. July 1, 1959 (Verify Service Number, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2345/images/40014_1821100517_0693-00038' },
        { label: 'Florence Morning News — Capt. Ralph S. Bryant KIA Notice (May 18, 1944, p. 4, Malcolm in Army North Africa)', url: 'https://www.newspapers.com/image/983266861/' },
        { label: 'The State (Columbia, SC) — Capt. Bryant KIA Report (May 20, 1944, p. 1, parallels May 18 Florence)', url: 'https://www.newspapers.com/image/748901722/' },
        { label: 'The State (Columbia, SC) — Bowers–Bryant Wedding (Jan. 20, 1951, p. 2-B: Capt. M. M. Bryant best man & German candelabras)', url: 'https://www.newspapers.com/image/749112127/' },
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
        },
        {
          title: 'Associated Used-Car Dealers VP (1948) & Used Truck & Auto Exchange Ads (1949)',
          text: 'The Evening Sun (Jan. 17, 1948, p. 12, "Used-Car Firms Here Organize") reports twenty-nine Baltimore-area dealers organizing the Associated Used-Car Dealers of Maryland (temporary headquarters 350 Fallsway, affiliating with the National Used-Car Dealers Association) and electing Odie Herring vice president alongside president Joseph Phillips and secretary-treasurer Jerry Caplan (no speech attributed to Herring). Display ads in The Baltimore Sun (Oct. 15, 1949, p. 20: "Odie B. Herring, Used Truck & Auto Exchange" at 2718 Remington Ave., BE. 0758-6271, with a second vehicle group at 5623 York Rd., HO. 1583 — does not prove ownership of either property) and The Evening Sun (Nov. 11, 1949, p. 52, open evenings) tie his name and middle initial directly to 2718 Remington Ave. earlier than the 1951–59 directories.',
          confidence: 'verified'
        },
        {
          title: 'UMD Dental School (1924–25), UNC Chapel Hill (1928–29), Remington Ave. Directories (1952–59) & Barium Memorial',
          text: 'Before returning to UNC Chapel Hill, Odie enrolled in Baltimore as a freshman in the University of Maryland School of Dentistry ("Herring, O. B.," 1925 Terra Mariae, p. 181). UNC’s Yackety Yack subsequently lists Odie B. Herring in the 1928 Sophomore Class (p. 143) and 1929 Junior section (p. 112, "Odie B. Herring, Roseboro, N. C." — no portrait key or degree established; 1927 p. 221 carries candidate initials "Herring, O. B."). Library of Congress Baltimore white pages place O. B. Herring at 2718 Remington Ave. (BElmont 0758 / 5-0758) in June 1952 (p. 238) and Aug. 1954 (p. 240) before Nov. 1957 (p. 255) pairs O. B. Herring with Herring’s Willys-Jeep Co. there alongside 310 W. 27th St. (preceding the June 1959 Yellow Pages ad; earlier same-address/number entries for Herring & Sardello [Jan. 1947] and Used Truck & Auto Exchange [1951, 1955] remain unconfirmed leads). Following his July 1982 passing, the Oct. 1982 Barium Messenger (p. 4, "August Memorials") published a memorial acknowledgment for "Odie Boone Herring, Towson, Md." (donor Mrs. J. H. Harris).',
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
          file: 'sources/rosa-myrtle-herring-1920-census.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1920-census.jpg',
          title: 'Myrtle R. Herring With Jannie, Odie Boon & Adrian Isolena — 1920 U.S. Census (Roseboro, NC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Little Coharie Twp., Roseboro Town, Sampson County, NC, ED 90, Sheet 3A (NARA T625 roll 1322)',
          notes: 'East R. R. Street, dwelling 49, lines 10–13: widowed dry-goods saleslady Myrtle R. Herring (42) with school-age children Jannie C. (17), Odie Boon (15), and Adrian Isolena (13).'
        },
        {
          file: 'sources/odie-herring-1925-umd-dental.pdf',
          title: 'O. B. Herring, Freshman Dental Class Roll — Univ. of Maryland Terra Mariae, 1925, pp. 180–182',
          year: 1925,
          type: 'vital',
          citation: 'University of Maryland, Terra Mariae (1925), Freshman Dental Class Roll, p. 181 (Internet Archive)',
          notes: 'Three-page extract with class portrait, roll entry "Herring, O. B." (p. 181), and Class of ’28 freshman dental history noting Sept. 29, 1924 entry.'
        },
        {
          file: 'sources/odie-boone-herring-1929-unc-yackety-yack.jpg',
          thumb: 'sources/thumbs/odie-boone-herring-1929-unc-yackety-yack.jpg',
          title: 'Odie B. Herring (Roseboro, N.C.), Junior Class Roll — UNC Yackety Yack, 1929, p. 112',
          year: 1929,
          type: 'vital',
          citation: 'University of North Carolina, The Yackety Yack (1929), Junior Class section, p. 112 (Internet Archive, scan n115)',
          notes: 'Seventh central-column entry explicitly lists "ODIE B. HERRING / ROSEBORO, N. C." between Joseph Broadus Henderson and William Logan Higdon, Jr. No portrait key links him to a specific likeness and the roll does not confirm a degree.'
        },
        {
          file: 'sources/odie-boone-herring-1948-eveningsun-dealers-vp.jpg',
          thumb: 'sources/thumbs/odie-boone-herring-1948-eveningsun-dealers-vp.jpg',
          title: 'Used-Car Firms Here Organize (Odie Herring, Vice President) — Jan. 17, 1948 Evening Sun',
          year: 1948,
          type: 'newspaper',
          citation: 'The Evening Sun (Baltimore, MD), Jan. 17, 1948, p. 12 (Newspapers.com)',
          notes: 'Reports 29 Baltimore-area dealers forming the Associated Used-Car Dealers of Maryland (350 Fallsway) and electing Odie Herring vice president (no speech attributed to Herring).'
        },
        {
          file: 'sources/odie-boone-herring-1957-baltimore-willys.jpg',
          thumb: 'sources/thumbs/odie-boone-herring-1957-baltimore-willys.jpg',
          title: 'O. B. Herring & Herring’s Willys-Jeep Co. (2718 Remington Ave.) — Nov. 1957 Baltimore Directory',
          year: 1957,
          type: 'vital',
          citation: 'Chesapeake & Potomac Telephone Co., Baltimore Telephone Directory (Nov. 1957), p. 255 (Library of Congress)',
          notes: 'Column 1 pairs O. B. Herring and Herring’s Willys-Jeep Co. at 2718 Remington Ave. (BElmont 5-0758), alongside Herring Willys-Jeeps Co. at 310 W. 27th St. (BElmont 5-4219), predating the June 1959 Yellow Pages without dating the franchise opening.'
        },
        {
          file: 'sources/odie-herring-1959-baltimore-willys.jpg',
          thumb: 'sources/thumbs/odie-herring-1959-baltimore-willys.jpg',
          title: 'Herring’s Willys-Jeep Co. (310 W. 27th St. & 2718 Remington Ave.) — June 1959 Baltimore Yellow Pages',
          year: 1959,
          type: 'vital',
          citation: 'Chesapeake & Potomac Telephone Co., Baltimore Classified Telephone Directory (June 1959), p. 40 (Library of Congress)',
          notes: 'Contemporaneous directory listing for Herring’s Willys-Jeep Co. (Authorized Willys-Jeep Sales, Service, Parts) at 310 W. 27th St. and 2718 Remington Ave.'
        },
        {
          file: 'sources/odie-boone-herring-1982-barium-messenger.jpg',
          thumb: 'sources/thumbs/odie-boone-herring-1982-barium-messenger.jpg',
          title: 'Odie Boone Herring, Towson, Md. — Oct. 1982 Barium Messenger ("August Memorials")',
          year: 1982,
          type: 'newspaper',
          citation: 'The Barium Messenger (Presbyterian Home for Children, Barium Springs, NC), Oct. 1982, p. 4 (Internet Archive, scan n129)',
          notes: 'Institutional memorial acknowledgment under August Memorials listing Odie Boone Herring, Towson, Md. (donor Mrs. J. H. Harris); August reflects the memorial list rather than his July 28, 1982 death date, and no kinship to the donor is inferred.'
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
      chartNotes: 'The 1982 obituary prints South Carolina in conflict with the registration. Only the 1950 practice sheet gives Box 26. Dec. 22, 1929 News & Observer (p. 13, Roseboro Dec. 20 dateline) names "Mrs. O. B. Herring" as former Miss Mary Pride Harris (initials only; no ceremony date/location or groom’s full name). 1925 Terra Mariae confirms UMD Dental School; 1928 (p. 143) and 1929 (p. 112, Roseboro, N.C.) UNC Yackety Yack confirm Chapel Hill attendance (1927 p. 221 initials-only freshman listing kept unresolved against Sept. 1926 sophomore-entry report). Three Feb.–Mar. 1929 Daily Tar Heel Carolina Dry Cleaners coupon contest items (initials only, no hometown) remain unconfirmed leads. Jan. 17, 1948 Evening Sun (p. 12) documents Odie Herring as vice president of the new Associated Used-Car Dealers of Maryland (no speech attributed); Oct. 15 & Nov. 11, 1949 Sun/Evening Sun display ads link Odie B. Herring directly to Used Truck & Auto Exchange at 2718 Remington Ave. (and 5623 York Rd. lot — property ownership & legal structure unproven), preceding 1952/1954/1957/1959 Baltimore directories for 2718 Remington Ave. and Herring’s Willys-Jeep Co. (1947 Herring & Sardello remains a lead).',
      nextLookups: [
        'Check UNC registrar enrollment and withdrawal dates to reconcile 1927 freshman vs. 1926 sophomore-entry reports, and seek a Roseboro marriage license/return before assigning an exact 1929 wedding date.',
        'Check 1948 Associated Used-Car Dealers of Maryland organizational records (Jan. 29 follow-up / trade journals) and 1947–1956 Baltimore trade filings (Herring & Sardello, Used Truck & Auto Exchange, Willys franchise notices) to date the dealership opening precisely.'
      ],
      sources: [
        { label: 'The Baltimore Sun Obituary — Odie Boone Herring (Aug. 1, 1982, p. 16)', url: 'https://www.newspapers.com/image/225729252/?article=cc9eedcb-c170-41ad-a739-fe6e35107ef4' },
        { label: 'The Evening Sun (Baltimore) — "Used-Car Firms Here Organize" (Odie Herring, Vice President, Jan. 17, 1948, p. 12)', url: 'https://www.newspapers.com/image/369930910/' },
        { label: 'The Baltimore Sun — "Odie B. Herring, Used Truck & Auto Exchange" Ad (2718 Remington Ave. & 5623 York Rd., Oct. 15, 1949, p. 20)', url: 'https://www.newspapers.com/image/374104977/' },
        { label: 'The Evening Sun (Baltimore) — "Odie Herring, Used Truck & Auto Exchange" Ad (2718 Remington Ave., Nov. 11, 1949, p. 52)', url: 'https://www.newspapers.com/image/373439688/' },
        { label: 'The News and Observer (Raleigh) — Roseboro Bridal Shower Honoring Mrs. O. B. Herring (Dec. 22, 1929, p. 13; Initials Only)', url: 'https://www.newspapers.com/image/651039194/' },
        { label: 'The Barium Messenger — Oct. 1982, p. 4 ("August Memorials": Odie Boone Herring, Towson, Md.)', url: 'https://archive.org/details/bariummessengers1980pres/page/n129/mode/1up' },
        { label: '1920 U.S. Census — Little Coharie / Roseboro, NC (Myrtle R. Herring, Internet Archive)', url: 'https://archive.org/download/14thcensusofpopu1322unit/page/n313.jpg' },
        { label: 'University of Maryland Terra Mariae (1925, p. 181 — Freshman Dental Roll via Internet Archive)', url: 'https://archive.org/download/terramariae1925univ/terramariae1925univ.pdf#page=189' },
        { label: 'UNC Yackety Yack (1929, p. 112 — Junior Class Roll: Odie B. Herring, Roseboro, N.C.)', url: 'https://archive.org/download/yacketyyackseria1929univ/page/n115.jpg' },
        { label: 'UNC Yackety Yack (1928, p. 143 — Sophomore Class Roll: Odie B. Herring)', url: 'https://archive.org/details/yacketyyackseria1928univ/page/n150/mode/1up' },
        { label: 'UNC Yackety Yack (1927, p. 221 — Freshman Class Candidate Lead: Herring, O. B.)', url: 'https://archive.org/details/yacketyyackseria1927univ/page/n226/mode/1up' },
        { label: 'The Tar Heel (Feb. 23, Mar. 9 & Mar. 30, 1929 — Carolina Dry Cleaners Contest Leads, initials only)', url: 'https://archive.org/details/dailytarheel_sep22_1928_jun9_1929/page/n275/mode/1up' },
        { label: 'Baltimore Telephone Directory (Nov. 1957, p. 255 — O. B. Herring & Herring’s Willys-Jeep Co., Library of Congress)', url: 'https://tile.loc.gov/image-services/iiif/public:gdcmassbookdig:usteledirec05107:usteledirec05107_0138/full/4200,/0/default.jpg' },
        { label: 'Baltimore Telephone Directories (June 1952 p. 238 & Aug. 1954 p. 240 — O. B. Herring, 2718 Remington Ave., Library of Congress)', url: 'https://www.loc.gov/item/usteledirec05120/' },
        { label: 'Baltimore Yellow Pages (June 1959, p. 40 — Herring’s Willys-Jeep Co., Library of Congress)', url: 'https://tile.loc.gov/image-services/iiif/public:gdcmassbookdig:usteledirec05112:usteledirec05112_0031/full/4600,/0/default.jpg' },
        { label: '1942 WWII Draft Card & 1930–1950 U.S. Censuses (Roseboro, NC & Towson, MD)', url: 'https://www.ancestry.com/' },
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
      tagline: 'Southern Conservatory of Music pianist & violinist (Durham, 1926–27) from Roseboro, NC',
      summary: 'The Sampson County delayed index lists Mary Pride Harris, October 6, 1907, with Avner Rose Harris. Durham, Raleigh, and Asheville newspapers (1926–27) document her piano and violin recitals and piano testimonial at the Southern Conservatory of Music in Durham; a Dec. 22, 1929 News & Observer Roseboro shower notice identifies "Mrs. O. B. Herring" as the former Miss Mary Pride Harris before the 1930 Roseboro census and decades in Towson.',
      tidbits: [
        {
          title: 'Southern Conservatory of Music Recitals & Piano Testimonial (Durham, 1926–1927)',
          text: 'Contemporary North Carolina newspapers record Mary Pride Harris of Roseboro performing on both piano and violin at Durham’s Southern Conservatory of Music: the April 17, 1926 Herald-Sun (p. 3) lists her opening the annual sophomore recital in a two-piano "Comedy Overture" (Bohm) and playing solo piano "Second Valse Caprice" (Jackson); May 13, 1926 (p. 7) schedules her in the five-piano secondo group ("Rosy Fingers," advance program); May 16 Asheville Citizen-Times (p. 18) and May 17 News & Observer (p. 10) list Mary Pride Harris of Roseboro among "Testimonials in piano" presented by Dr. W. I. Cranford (separate from teacher’s certificates or diplomas — no diploma or teaching certificate inferred); Sept. 24, 1927 Herald-Sun (p. 5) lists her among upper-class piano performers; and Dec. 20, 1927 Herald-Sun (p. 6) places her twice in the Christmas recital as a violin soloist and third violin in ensemble.',
          confidence: 'verified'
        },
        {
          title: 'Sampson County Delayed Birth Index & Roseboro-to-Towson Censuses',
          text: 'Book 13, page 178 of the Sampson County Delayed Birth Index confirms her October 6, 1907 birth and parent Avner Rose Harris (on the same sheet as husband Odie Boone Herring, p. 182). The 1930 Roseboro census and 1940–1950 Towson Providence Road schedules trace her household with Odie and children Abbie, Mary, Adrian, and Barbara.',
          confidence: 'verified'
        },
        {
          title: 'Dec. 1929 Roseboro Bridal Shower ("Mrs. O. B. Herring") & 1971 Passing',
          text: 'The News & Observer (Dec. 22, 1929, p. 13, Roseboro Dec. 20 dateline) reports Mrs. O. R. Harris, Jr. hosting a Tuesday-evening shower honoring "Mrs. O. B. Herring, who before her marriage was Miss Mary Pride Harris" — tying her maiden and married names by Dec. 20, 1929 without supplying the exact wedding date, location, or groom’s full name (corroborating Odie’s 1982 obituary remembering their 1929 marriage and her 1971 passing).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/mary-pride-harris-herring-1926-durham-piano-recital.jpg',
          thumb: 'sources/thumbs/mary-pride-harris-herring-1926-durham-piano-recital.jpg',
          title: 'Sophomore Class Heard in Recital (Southern Conservatory of Music) — Apr. 17, 1926 Durham Herald-Sun',
          year: 1926,
          type: 'newspaper',
          citation: 'The Herald-Sun (Durham, NC), Apr. 17, 1926, p. 3 (Newspapers.com)',
          notes: 'Annual sophomore recital program listing Mary Pride Harris first in the two-piano "Comedy Overture" (No. 1) and individually on piano for "Second Valse Caprice" by Jackson (No. 9); no composition credit or entry year implied.'
        },
        {
          file: 'sources/mary-pride-harris-herring-1927-durham-violin-recital.jpg',
          thumb: 'sources/thumbs/mary-pride-harris-herring-1927-durham-violin-recital.jpg',
          title: 'Conservatory Pupils Present Last Recital (Violin Solo & Ensemble) — Dec. 20, 1927 Durham Herald-Sun',
          year: 1927,
          type: 'newspaper',
          citation: 'The Herald-Sun (Durham, NC), Dec. 20, 1927, p. 6 (Newspapers.com)',
          notes: 'Pre-Christmas Southern Conservatory recital naming Mary Pride Harris both among violin soloists and as third violin in ensemble presentations (separate from the piano list).'
        },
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
          file: 'sources/harris-herring-1910-roseboro-census.jpg',
          thumb: 'sources/thumbs/harris-herring-1910-roseboro-census.jpg',
          title: 'Avner R. & Ida M. Harris With Mary P. (2) — 1910 U.S. Census (Roseboro, NC)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Little Coharie Twp., Roseboro Town, Sampson County, NC, ED 87, Sheet 2A (NARA T624 roll 1132)',
          notes: 'Dwelling 1, lines 1–9: hardware merchant Avner R. Harris (42), wife Ida M. (42, 8 children born / 7 living), and seven children including Mary P. (2); boarder Troy Herring (27, lumber manufacturer) appears on line 50 of the same page.'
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
      chartNotes: 'The 1910 Roseboro census locks parents Avner R. Harris (hardware merchant) and Ida M. (married 17 years, 8 children born / 7 living) with two-year-old Mary P.; the delayed birth index township field is blank. 1926–27 Durham, Asheville, and Raleigh newspapers confirm piano and violin study at Southern Conservatory of Music (May 16–17, 1926 "Testimonials in piano" does NOT confer a diploma or teaching certificate; keep April 1926 sophomore recital and Sept. 1926 second-year report distinct). The Dec. 22, 1929 News & Observer Roseboro shower notice connects Mrs. O. B. Herring to former Miss Mary Pride Harris by Dec. 20, 1929 without supplying an exact wedding date or location.',
      nextLookups: [
        'Locate the Sampson County 1929 marriage license/return (searching Boon/Boone/Oddie) before assigning an exact wedding date, plus 1926–28 Southern Conservatory commencement programs and 1928 Durham/Roseboro recital notices.',
        'Trace parents Avner Rose Harris and Ida M. Harris in 1900 Sampson County records for Ida’s maiden name.'
      ],
      sources: [
        { label: 'The Herald-Sun (Durham, NC) — Sophomore Class Heard in Recital (Southern Conservatory of Music, Apr. 17, 1926, p. 3)', url: 'https://www.newspapers.com/image/789638322/' },
        { label: 'The Herald-Sun (Durham, NC) — Commencement Advance Program & No. 12 Five-Piano Secondo Group (May 13, 1926, p. 7)', url: 'https://www.newspapers.com/image/790455406/' },
        { label: 'Asheville Citizen-Times — Southern Conservatory Awards, Piano Testimonials (Mary Pride Harris of Roseboro, May 16, 1926, p. 18)', url: 'https://www.newspapers.com/image/200618879/' },
        { label: 'The News and Observer (Raleigh) — Final Exercises at Music School, Piano Testimonials (May 17, 1926, p. 10; No Diploma/Teaching Cert)', url: 'https://www.newspapers.com/image/651029166/' },
        { label: 'The Herald-Sun (Durham, NC) — Student Piano Concert (Sept. 24, 1927, p. 5)', url: 'https://www.newspapers.com/image/788432041/' },
        { label: 'The Herald-Sun (Durham, NC) — Conservatory Pupils Present Last Recital (Violin Solo & 3rd Violin Ensemble, Dec. 20, 1927, p. 6)', url: 'https://www.newspapers.com/image/788426404/' },
        { label: 'The News and Observer (Raleigh) — "Honored at Shower" (Mrs. O. B. Herring, former Miss Mary Pride Harris, Dec. 22, 1929, p. 13)', url: 'https://www.newspapers.com/image/651039194/' },
        { label: 'The Baltimore Sun — Mary P. Herring Death Notice (Mar. 30, 1971, p. C10)', url: 'https://www.newspapers.com/image/377249561/' },
        { label: '1910 U.S. Census — Roseboro, Sampson Co., NC (Avner R. & Ida M. Harris, Internet Archive)', url: 'https://archive.org/download/13thcensus1910po1132unit/page/n892.jpg' },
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
          title: 'Married Bryon Lenon Fisher & 1940–1950 Roseboro Auto-Trade Career',
          text: 'Remained rooted in Roseboro, North Carolina at 313 E. Roseboro St. while brother Odie relocated north to Towson, Maryland. On the April 11, 1940 Roseboro census (ED 82-15, sheet 3B, lines 59–61, household 52), "Mrs. Janie Fisher" (age overwritten faint 37, married, head, with apparent circled-X informant mark indicating she supplied the household answers) lives in the same house as 1935 with her son (17) and daughter Iris (15), working ~56 hours/week as Assistant Manager in Chevrolet motor sales (no husband or specific dealership name on the sheet). Ten years later on the April 5, 1950 Roseboro census (ED 82-22, sheet 72, line 30), she is enumerated as household head (47, married) working 30 hours/week as a bookkeeper in retail auto sales. Earlier, on April 8, 1930 (Roseboro ED 82-12, sheet 4B, line 97), an automobile mechanic "Byron Fisher" (apparent age 37, first married at 27, married, sole member of family 95) appears as a spousal lead without Janie enumerated in that one-person listing (infer no marital separation from the census alone).',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Death date, age 96, residence (313 E. Roseboro St.), surviving children, sister Isoline H. Griffin, and Roseboro Cemetery burial verified by her Apr. 14, 1999 Fayetteville Observer-Times obituary; April 11, 1940 Roseboro census (ED 82-15 sheet 3B lines 59–61, probable circled-X informant mark, Asst. Manager Chevrolet motor[s], son 17 & daughter Iris 15) and April 5, 1950 Roseboro census (ED 82-22 sheet 72 line 30, cross-referenced from sheet 7 line 7, bookkeeper in retail auto sales) document her two distinct auto-trade roles. Leads (cited only): 1930 Roseboro ED 82-12 sheet 4B line 97 (Byron Fisher, auto mechanic, married, alone — Janie absent, infer no separation) and NC HPO Roseboro Historic District SP0473 (sec. 7 p. 14 & sec. 8 p. 54, noting Royal Motor Chevrolet dealer & Dec. 13, 1928 Sampson Independent ad — Janie is NOT named in SP0473 and employment at Royal Motor is unproved).',
      nextLookups: [
        'Search Roseboro/Sampson signed invoices, business filings, and Sampson Independent ads (incl. Dec. 13, 1928 & 1922 Sanborn map) under Janie / Mrs. B. L. Fisher, obtain July 3, 1902 birth return, and check Sampson 1910/1912 guardian records (FamilySearch catalogs 1446499 & 175183).'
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
          file: 'sources/janie-herring-fisher-1940-census.jpg',
          thumb: 'sources/thumbs/janie-herring-fisher-1940-census.jpg',
          title: 'Mrs. Janie Fisher (Informant Mark, Asst. Manager Auto Trade) — 1940 U.S. Census (Roseboro, NC)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Roseboro, Little Coharie Twp., Sampson County, NC, ED 82-15, Sheet 3B, Lines 59–61, Apr. 11, 1940 (NARA T627 roll 2972)',
          notes: 'Household 52: Mrs. Janie Fisher (apparent circled-X informant mark, overwritten age faint 37, married head, same house 1935, Asst. Manager Chevrolet motor[s], ~56 hrs) with son (17) and daughter Iris (15); enumerator hand, no husband or dealership firm name stated.'
        },
        {
          file: 'sources/janie-herring-fisher-1950-census.jpg',
          thumb: 'sources/thumbs/janie-herring-fisher-1950-census.jpg',
          title: 'Mrs. Janie Fisher (Bookkeeper, Retail Auto Sales) — 1950 U.S. Census (Roseboro, NC)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Roseboro Town, Sampson County, NC, ED 82-22, Sheet 72, Line 30 (NARA)',
          notes: 'Enumerated Apr. 5, 1950: Mrs. Janie Fisher, Head, 47, married, NC, 30 hrs/wk, bookkeeper in retail auto sales (P); neither husband nor employer named.'
        },
        {
          file: 'sources/rosa-myrtle-herring-1920-census.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1920-census.jpg',
          title: 'Myrtle R. Herring With Jannie, Odie Boon & Adrian Isolena — 1920 U.S. Census (Roseboro, NC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Little Coharie Twp., Roseboro Town, Sampson County, NC, ED 90, Sheet 3A (NARA T625 roll 1322)',
          notes: 'East R. R. Street, dwelling 49, lines 10–13: widowed dry-goods saleslady Myrtle R. Herring (42) with school-age children Jannie C. (17), Odie Boon (15), and Adrian Isolena (13).'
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
        { label: '1930 U.S. Census — Roseboro Town, Sampson Co., NC (ED 82-12, Sheet 4B, Line 97: Byron Fisher — Spousal Lead Only, Internet Archive)', url: 'https://archive.org/download/15thcensus1720unit/page/n445/scale/4.jpg' },
        { label: '1940 U.S. Census — Roseboro, Sampson Co., NC (ED 82-15, Sheet 3B, Lines 59–61: Mrs. Janie Fisher, NARA T627 r2972)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/nc/sampson-county/ed/82-15/m-t0627-02972-00403.jpg' },
        { label: 'NC Historic Preservation Office SP0473 — Downtown Roseboro Historic District (Auto Dealership Research Lead Only — Janie Unnamed)', url: 'https://www.hpo.nc.gov/nr-nominations//SP0473/open#page=15' },
        { label: '1950 U.S. Census — Roseboro Town, Sampson Co., NC (ED 82-22, Sheet 72, Line 30, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-North_Carolina/43290879-North_Carolina-035205/43290879-North_Carolina-035205-0039.jpg' },
        { label: '1950 U.S. Census — Roseboro Town ED 82-22 Sheet 7 Line 7 First-Visit Cross-Reference (Apr. 4, Serial 61 -> p. 72 l. 30, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-North_Carolina/43290879-North_Carolina-035205/43290879-North_Carolina-035205-0008.jpg' },
        { label: '1950 U.S. Census — Roseboro Town Portfolio 82-22 Control Label (Frame 1, District Context Lead, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-North_Carolina/43290879-North_Carolina-035205/43290879-North_Carolina-035205-0001.jpg' },
        { label: '1920 U.S. Census — Little Coharie / Roseboro, NC (Myrtle R. Herring, Internet Archive)', url: 'https://archive.org/download/14thcensusofpopu1322unit/page/n313.jpg' },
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
          title: 'Centenarian Verified Across Four Family Obituaries (1966–2011) & 1950 Roseboro Sample Line',
          text: 'Named as surviving daughter/sister across Myrtle H. Herring’s 1966 obituary, Odie Boone Herring’s 1982 Baltimore Sun obituary, and Janie H. Fisher’s 1999 obituary; her own March 7, 2011 Fayetteville Observer obituary confirms her death at age 104 on March 6, 2011 (2550 Roseboro Highway, Clinton), surviving son Jack, four grandchildren, and four great-grandchildren. On the April 13, 1950 Roseboro census (ED 82-22, sheet 79, lines 7–8, Pleasant St. #5), she appears as Isolene H. Griffin (age 43, born N.C., keeping house) with husband James B. Griffin (44, poultry processor / poultry farm, own business); her sample-line responses record the same house a year earlier, both parents U.S.-born, and grade S11 completed (no diploma named).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/rosa-myrtle-herring-1920-census.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1920-census.jpg',
          title: 'Myrtle R. Herring With Jannie, Odie Boon & Adrian Isolena — 1920 U.S. Census (Roseboro, NC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Little Coharie Twp., Roseboro Town, Sampson County, NC, ED 90, Sheet 3A (NARA T625 roll 1322)',
          notes: 'East R. R. Street, dwelling 49, lines 10–13: widowed dry-goods saleslady Myrtle R. Herring (42) with school-age children Jannie C. (17), Odie Boon (15), and Adrian Isolena (13).'
        },
        {
          file: 'sources/isoline-herring-griffin-1950-census.jpg',
          thumb: 'sources/thumbs/isoline-herring-griffin-1950-census.jpg',
          title: 'James B. & Isolene H. Griffin (Sample Line: Grade S11) — 1950 U.S. Census (Roseboro, NC)',
          year: 1950,
          type: 'census',
          citation: '1950 U.S. Federal Census, Roseboro Town, Sampson County, NC, ED 82-22, Sheet 79, Lines 7–8 & Sample Line 8 (NARA)',
          notes: 'Enumerated Apr. 13, 1950 on Pleasant St.: James B. Griffin (44, poultry processor / poultry farm, O) and wife Isolene H. (43, NC, keeping house); sample line records same house a year earlier, U.S.-born parents, and grade S11 finished (no diploma or maiden surname written out).'
        },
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
      chartNotes: 'Verified by 1920 Roseboro census (Adrian Isolena, 13), 1950 Roseboro census ED 82-22 (confirmed via portfolio control label frame 1 and Apr. 13 first-visit cross-reference sheet 29 line 8, Pleasant St. #5, serial 286 -> sheet 79 lines 7–8 & sample line 8: Isolene H. Griffin, 43, wife of James B. Griffin, grade S11; note sheet 79 line 12 starts a different household head with altered serial — do NOT group lines 12–13 as Griffin kin), Hill’s 1967 Clinton City Directory (p. 66, Buyers’ Guide pp. 24 & 34: J. B. & Isoline H. Griffin, Fayetteville Hwy., Rte. 1 Box 300; business listing names J. B., James R. & Jack W. Griffin — do not infer her employment/ownership/ad authorship or exact kinship to the other Griffins), and Mar. 7, 2011 Fayetteville Observer obituary (age 104). Keep Hill’s 1971 ("Isaline H.", p. 10) and 1973 ("Isoline H.", p. 10) Clinton Rural Routes entries strictly provisional (Box 300 sits on James R.’s line). Two NCDOT Sampson NC 24 (R-2303D / C203464) highway-record leads (cited only): (1) June 13, 2011 HazMat report (pp. 3–4 entry 8, App. B p. 2 staff property photo) lists "Isoline Griffin" as owner of a thrift-store parcel at 2550 Roseboro Hwy. (labeled parcel 98 there) — postdates her March 2011 death, reflects 2002/2009 fieldwork, and proves neither June ownership nor operation; (2) 2013 Roadway Title Plans sheets 21–22 list Jack W. Griffin et al. / et ux. on north-side parcels 93 & 93B citing "WILL 11E-146, DB 645 p. 166, DB 1266 p. 47" (while south-side parcel 98 names Sutton — do NOT transfer site numbers across surveys or identify the testator without inspecting Sampson probate 11E-146).',
      nextLookups: [
        'Inspect Sampson County estate file WILL 11E-146 and Deed Books 645 p. 166 & 1266 p. 47 to verify testator, signatures, and parcel chains, check 1940 Autryville ED 82-14 / Clinton / 1930 rural Sampson schedules (1940 EDs 82-15 to 82-18 yielded no clear couple match), obtain 1906 birth return, and check Sampson 1910/1912 guardian files.'
      ],
      sources: [
        { label: '1920 U.S. Census — Little Coharie / Roseboro, NC (Myrtle R. Herring, Internet Archive)', url: 'https://archive.org/download/14thcensusofpopu1322unit/page/n313.jpg' },
        { label: '1950 U.S. Census — Roseboro Town, Sampson Co., NC (ED 82-22, Sheet 79, Lines 7–8, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-North_Carolina/43290879-North_Carolina-035205/43290879-North_Carolina-035205-0046.jpg' },
        { label: '1950 U.S. Census — Roseboro Town ED 82-22 Sheet 29 Line 8 First-Visit Cross-Reference (Apr. 13, Serial 286 -> p. 79, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-North_Carolina/43290879-North_Carolina-035205/43290879-North_Carolina-035205-0030.jpg' },
        { label: '1950 U.S. Census — Roseboro Town Portfolio 82-22 Control Label (Frame 1, District Context Lead, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-North_Carolina/43290879-North_Carolina-035205/43290879-North_Carolina-035205-0001.jpg' },
        { label: 'Hill’s Clinton (Sampson County) City Directory — 1967, p. 66 & Buyers’ Guide pp. 24, 34 (J. B. & Isoline H. Griffin, Internet Archive)', url: 'https://archive.org/download/hillsclintonsamp1967unse/page/n193.jpg' },
        { label: 'Hill’s Clinton Rural Routes Directory — 1971, p. 10 ("Isaline H." Route 1 — Provisional Lead, Internet Archive)', url: 'https://archive.org/download/hillsclintonsamp1971unse/page/n367.jpg' },
        { label: 'Hill’s Clinton Rural Routes Directory — 1973, p. 10 ("Isoline H." Route 1 — Provisional Lead, Internet Archive)', url: 'https://archive.org/download/hillsclintonsamp1973unse/page/n377.jpg' },
        { label: 'NCDOT Sampson R-2303D HazMat Report — Site 8, 2550 Roseboro Hwy. Listed Owner Isoline Griffin (June 13, 2011, pp. 3–4 & App. B — Property Lead Only)', url: 'https://xfer.services.ncdot.gov/dsplan/2013%20Highway%20Letting/11-19-13/Plans%20and%20Proposals/Sampson%20R-2303D%20C203464/Geoenvironmental%20Information/R-2303D%20HazMat%202011.pdf#page=4' },
        { label: 'NCDOT Sampson R-2303D Roadway Title Plans — Sheets 21–22 Jack W. Griffin Parcels 93/93B Citing WILL 11E-146 & DB 645/1266 (2013 — Estate Lead Only)', url: 'https://xfer.services.ncdot.gov/dsplan/2013%20Highway%20Letting/11-19-13/Plans%20and%20Proposals/Sampson%20R-2303D%20C203464/Roadway%20Part%20I/Title_Plans.pdf#page=95' },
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
        'Born June 11, 1921 in Roseboro, North Carolina, son of Troy Isaiah Herring and Susan Geddie Herring (Davidson College B.S. ’42, signed WWII draft registration Feb. 16, 1942). Awarded the Medal of Honor in 1945 (presented in official Navy photo NH 104043) for commanding rocket gunboat USS LCI(G)-449 off Iwo Jima on Feb. 17, 1945 despite serious wounds documented on the ship’s NARA Battle Casualty Report; died January 31, 1996 at age 74 in Roseboro. Primary 1880 Sampson County probate and 1912 Paulina Herring records now prove his grandfather Rufus King Herring I was Joseph Boon Herring’s brother — confirming him as Odie Boone Herring’s second cousin.',
      tidbits: [
        {
          title: 'Medal of Honor Action Off Iwo Jima Aboard USS LCI(G)-449 — Multi-Ship NARA Action Reports (Feb. 17, 1945)',
          text: 'Six newly audited NARA RG 38 unit reports corroborate his Feb. 17, 1945 battle aboard LCI(G)-449 alongside the declassified Battle Casualty Report (21 KIA; Lt.(jg) Rufus Geddie Herring, USNR, 186240 seriously injured) and Official Navy Photo NH 104043: UDT 14’s March 1, 1945 report & Enclosure D fire-support diagram (NAID 139927847, placing LCI(G)-449 off Yellow 2 with USS Bryant DD-665 in support and noting two attached losses aboard 449 in para. 15); neighboring LCI(G)-438’s report (NAID 139917518, 449 five hundred yards to starboard, endorsed by W. V. Nash); Group 8 supplement (NAID 139972846, Fire Support Unit Baker chronology & May 9 endorsement); USS Williamson’s Feb. 17 War Diary (NAID 139908141 p. 4, dispatching a medical/salvage party at 1225 after 449’s request and returning 1405 after relief by USS Terror); USS Terror’s March 2 report (NAID 139953001, mooring ~1228, removing 17 dead & 20 wounded [1 later died], replacement crew underway 1524); and Rear Adm. Sharp’s Task Group 52.3 report (NAID 139910224, placing 449 alongside Terror at 1230 vs. Group 8’s 1250 and naming temporary salvage/replacement party Lt. J. W. Reed & CQM Leroy C. Goettsch aboard 1400–1800 before J. J. Mittleman assumed command at 1700). Keep reported ship clocks distinct and do not replace the March 30 unit casualty tabulation or attribute who radioed for help.',
          confidence: 'verified'
        },
        {
          title: 'Signed Oct. 31, 1946 Family Estate Agreement, 1930–40 Roseboro Censuses & 1938 School Expenses',
          text: 'Sampson County estate records for father Troy I. Herring (film 007397957) answer how Rufus Geddie (born 1921, after Troy’s 1919 will) shared in the estate: on Oct. 31, 1946 (fr. 154–155), executrix Susan G. Herring’s final account identifies "Troy M. Herring and Geddie Herring, the only children of the said Troy I. Herring and Susan G. Herring" agreeing to settle Susan’s $6,000 loan through real-estate division within 30 days, and both sons signed the typed ratification ("Troy M. Herring" and "Geddie Herring," approved by Clerk F. C. Butler — without "Rufus," naval rank, or completed partition shares). Earlier, Susan’s Jan. 3, 1939 sworn interim account (fr. 158 & 185 p. 28) logs Oct. 1938 outlays for Geddie’s board, spending money, and bus fare to school (unnamed, aligning with Davidson freshman year). Roseboro federal censuses enumerate him at age 8 in 1930 (ED 82-12 sheet 5A lines 35–39, entered as Son with erroneous "F" in sex column) and as a male C2 college student in widowed Susan’s household on Apr. 18, 1940 (ED 82-15 sheet 12B lines 52–56; lumber-mill entry on line 54 belongs to Troy M.).',
          confidence: 'verified'
        },
        {
          title: 'Solved Collateral Kinship: Second Cousin to Odie Boone Herring',
          text: 'Joseph Herring’s April 5, 1880 Sampson County probate application names sons Joseph B. and Rufus K. Herring together, and the February 1, 1912 News Dispatch memorial for Paulina (Westbrook) Herring identifies her as widow of Rufus K. Herring and mother of Troy I. Herring — proving that "R-T. Herring" on Troy’s 1935 death certificate was a clerical error for R. K. Herring and locking Lt. Cmdr. Rufus Geddie Herring as Odie Boone Herring’s second cousin.',
          confidence: 'verified'
        },
        {
          title: 'Signed 1942 Davidson College Draft Registration Card',
          text: 'His signed WWII registration card (D.S.S. Form 1, Feb. 16, 1942 reverse) records Broad Street, Roseboro, birth June 11, 1921 in Roseboro, student at Davidson College (Mecklenburg County), and contact Mrs. Troy Isaiah Herring.',
          confidence: 'verified'
        },
        {
          title: 'Davidson College Years (1938–42): The Davidsonian, Quips & Cranks & Pi Kappa Phi Presidency',
          text: 'Contemporary Davidson College press and yearbooks trace Rufus Geddie Herring of Roseboro across all four undergraduate years (Class of ’42): freshman/sophomore/junior listings in Quips and Cranks (1939 pp. 120, 226–227, 273 [repeated portrait — do not count as two sittings]; 1940 pp. 81, 250; 1941 p. 37 / PDF p. 41 portrait & roster p. 247, distinct from fraternity spreads), student directory entry "Herring, R. G., 101 West" (Sept. 21, 1939 p. 3 — distinct from Hevener, R. W., Jr. below and younger 1942 freshman Robert Burke Herring of Rosehill), and The Davidsonian reports tracking his Oct. 12, 1939 Roseboro visit, Nov. 30, 1939 p. 3 "Question of the Week" sophomore opinion favoring a Thanksgiving football game against V.M.I. in Winston on neutral ground (no byline/manuscript; separate from preceding Winston-Salem answer), May 9, 1940 pp. 3 & 5 election as Epsilon chapter Pi Kappa Phi warden, Apr. 24, 1941 p. 1 finish as head cheerleader runner-up to George Mitchell (2nd vs. 3rd ballot conflict), May 15, 1941 p. 1 election as Pi Kappa Phi president (printed "Geddy Herring" — note next sentence names John Crichton as Davidsonian business manager; do not transfer to Herring), and May 14, 1942 p. 1 handover to Jack Wayman (image reads Pi Kappa Phi despite OCR printing "Phi Delta Theta"). Provisional early notice: Feb. 8, 1939 p. 5 lists "Geddie Herrin" (missing final g) among 13 Pi Kappa Phi initiates.',
          confidence: 'verified'
        },
        {
          title: '1943 Chesapeake Bay Watch Logs Aboard USS LCI(L)-449 (NARA RG 38)',
          text: 'Before LCI(L)-449’s conversion to rocket gunboat LCI(G)-449, its October 1943 War Diary (NARA RG 38, frames 6, 7, and 9) preserves official handwritten watch entries bearing Ens. R. G. Herring, U.S.N.R.’s name and rank (approved by CO Lt.(jg) W. V. Nash, USNR) — including the Oct. 5, 1943 0800–1200 underway watch steaming north up Chesapeake Bay past York Spit, New Point Comfort, Wolf Trap, and Smith Point lights to port on course 000° true at 9.7 knots (2/3 speed), plus anchored watches on Oct. 4 (0000–0400, 2000–2400) and Oct. 6 (0000–0800) before mooring at A.T.B. Solomons, Maryland. Because the scan cannot independently authenticate handwriting, it establishes official watch entries credited to Herring without proving every word is in his own hand.',
          confidence: 'verified'
        },
        {
          title: '1944–45 Signed Command Approvals (USS LCI(G)-449), USNR Register & Post-Iwo Lost-Records Reply (NARA RG 24)',
          text: 'Seven newly audited primary naval records (NARA RG 24 muster rolls NAID 120323171 & July 1, 1944 USNR Register p. 569) fix his command timeline and refute later secondary claims of continuous command from August 1943: (1) W. V. Nash still commanded LCI(L)-449 on the signed May 24, 1944 March-quarter approval (fr. 41) and June 30, 1944 cover (fr. 63, unsigned, with Ens. B. C. Yarbrough); (2) the July 1, 1944 USNR Register (p. 569 / leaf 584) enters Rufus G. Herring (file 186240, LTJG, D-VG, school codes 53 & 31, rank precedence Mar. 1, 1944, pay entry base July 7, 1942, b. 1921 — no ship listed, refuting NHHC H-Gram 086-2’s Dec. 1943 commissioning date); (3) NAVPERS 605 covers signed in his own hand ("R. G. Herring, Lt. (jg), USNR, Commanding Officer," with XO B. C. Yarbrough) prove he commanded rocket gunboat USS LCI(G)-449 by September 30, 1944 (fr. 95, forwarded Oct. 2) and again on January 1, 1945 for the Dec. 31, 1944 quarter (fr. 115, forwarded Jan. 2 — exact command-change date remains open; use document dates over catalog frame labels); and (4) following BuPers’s Feb. 14, 1945 muster inquiry (fr. 93, Herring unnamed), successor CO J. J. Mittleman’s CONFIDENTIAL March 20, 1945 reply (Serial 0002, fr. 94, blank signature line, Herring unnamed) reports severe damage, great loss of personnel at Iwo Jima, loss/destruction of all shipboard records, and replacement of the ship’s company.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/rufus-geddie-herring-1939-davidsonian-qotw.jpg',
          thumb: 'sources/thumbs/rufus-geddie-herring-1939-davidsonian-qotw.jpg',
          title: 'Sophomore Geddie Herring in "Question of the Week" — Nov. 30, 1939 The Davidsonian (p. 3)',
          year: 1939,
          type: 'newspaper',
          citation: 'The Davidsonian (Davidson College, NC), Thursday, November 30, 1939, p. 3, col. 1 (Open Davidson)',
          notes: 'Reported sophomore response between Gene Shannon and Bob Garvey proposing V.M.I. in Winston on neutral ground for Thanksgiving football; keep adjacent Winston-Salem reply separate; no byline or manuscript.'
        },
        {
          file: 'sources/rufus-geddie-herring-1941-quips-cranks-junior.jpg',
          thumb: 'sources/thumbs/rufus-geddie-herring-1941-quips-cranks-junior.jpg',
          title: 'Rufus Geddie Herring (Roseboro, Pi Kappa Phi) — 1941 Quips and Cranks Junior Portrait Page (p. 37)',
          year: 1941,
          type: 'vital',
          citation: 'Quips and Cranks (Davidson College, NC), 1941, printed p. 37 / PDF p. 41 (Internet Archive)',
          notes: 'Junior class portrait (bottom row, third from left) and caption listing full name Rufus Geddie Herring, Roseboro, N.C., and Pi Kappa Phi (distinct from fraternity spread pp. 192–193); editorial caption only.'
        },
        {
          file: 'sources/rufus-geddie-herring-1941-davidsonian-president.jpg',
          thumb: 'sources/thumbs/rufus-geddie-herring-1941-davidsonian-president.jpg',
          title: 'Geddy Herring of Roseboro Elected Pi Kappa Phi President — May 15, 1941 The Davidsonian (p. 1)',
          year: 1941,
          type: 'newspaper',
          citation: 'The Davidsonian (Davidson College, NC), Vol. XXVIII No. 27, May 15, 1941, p. 1, col. 6 (Open Davidson)',
          notes: 'Front-page election report naming Geddy Herring of Roseboro, N.C. as Pi Kappa Phi president (succeeding Paul Bumbarger & Louis Hite); next sentence names John Crichton as Davidsonian business manager — do not transfer that role to Herring.'
        },
        {
          file: 'sources/rufus-herring-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/rufus-herring-1942-wwii-draft.jpg',
          title: 'Rufus Geddie Herring — Signed WWII Draft Registration Card (1942, Davidson College)',
          year: 1942,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 — Sampson/Mecklenburg Co., NC (Fold3)',
          notes: 'Signed registration card confirming June 11, 1921 Roseboro birth, Broad St. residence, Davidson College enrollment, and contact Mrs. Troy Isaiah Herring.'
        },
        {
          file: 'sources/rufus-geddie-herring-1943-lci449-watch-log.jpg',
          thumb: 'sources/thumbs/rufus-geddie-herring-1943-lci449-watch-log.jpg',
          title: 'USS LCI(L)-449 War Diary Watch Log — Ens. R. G. Herring, USNR (Oct. 5, 1943)',
          year: 1943,
          type: 'military',
          citation: 'National Archives (NARA), RG 38, USS LCI(L)-449 War Diary, October 1943, Frame 7 (NAID 135967097, objectPage=7)',
          notes: 'Official handwritten operational remarks (BNP136, Part III) for Tues. Oct. 5, 1943 bearing Ens. R. G. Herring, U.S.N.R. under the 0800–1200 Chesapeake Bay underway watch (approved by CO Lt.(jg) W. V. Nash, USNR); scan cannot prove every word is in his own hand.'
        },
        {
          file: 'sources/rufus-geddie-herring-1944-lci449-command.jpg',
          thumb: 'sources/thumbs/rufus-geddie-herring-1944-lci449-command.jpg',
          title: 'USS LCI(G)-449 Quarterly Muster Roll Approval Signed by CO R. G. Herring, Lt.(jg), USNR — Sept. 30, 1944',
          year: 1944,
          type: 'military',
          citation: 'NARA RG 24, Bureau of Naval Personnel, LCI(L) 449 Muster Rolls, NAID 120323171, Frame 95 (NAVPERS 605, Sept. 30 / Oct. 2, 1944)',
          notes: 'Handwritten command approval "R. G. Herring, Lt (jg) USNR" over typed Commanding Officer block (with XO B. C. Yarbrough) proving command of LCI(G)-449 by Sept. 30, 1944 (exact changeover after June 30 Nash cover remains open; document date supersedes catalog label July 31, 1944).'
        },
        {
          file: 'sources/rufus-herring-1945-lci449-casualty.jpg',
          thumb: 'sources/thumbs/rufus-herring-1945-lci449-casualty.jpg',
          title: 'USS LCI(G)-449 Battle Casualty Report — Lt.(jg) Rufus Geddie Herring Seriously Injured (1945)',
          year: 1945,
          type: 'military',
          citation: 'NARA Declassified Action Report — Battle Casualty Report of U.S.S. LCI(G) 449, p. 1 (Fold3)',
          notes: 'Declassified casualty report from Iwo Jima recording 3 officers & 18 others killed in action and listing Lt.(jg) Rufus Geddie Herring (186240, USNR) first among seriously injured officers.'
        },
        {
          file: 'sources/rufus-geddie-herring-1945-iwo-jima-plan.jpg',
          thumb: 'sources/thumbs/rufus-geddie-herring-1945-iwo-jima-plan.jpg',
          title: 'UDT 14 Iwo Jima Yellow 1 & Yellow 2 Fire Support Plan Showing LCI(G)-449 & USS Bryant — Mar. 1, 1945',
          year: 1945,
          type: 'military',
          citation: 'NARA RG 38, Underwater Demolition Team 14 Report of Operations at Iwo Jima, Enclosure D / PDF p. 8 (NAID 139927847)',
          notes: 'Tactical diagram assigning LCI(G)-449 (1,000 yds, 40mm/20mm/rockets) off Yellow 2 with destroyer USS Bryant (DD-665) in support; shows intended plan rather than battle track or individual casualties.'
        },
        {
          file: 'sources/troy-isaiah-herring-1946-signed-settlement.jpg',
          thumb: 'sources/thumbs/troy-isaiah-herring-1946-signed-settlement.jpg',
          title: 'Signed Ratification by Troy M. & Geddie Herring of Susan G. Herring’s Final Account — Oct. 31, 1946',
          year: 1946,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Troy I. Herring Final Account & Family Agreement, film 007397957 fr. 154, Oct. 31, 1946 (Ancestry)',
          notes: 'Sworn final account identifying Troy M. Herring and Geddie Herring as the only children of Troy I. & Susan G. Herring, bearing handwritten signatures "Troy M. Herring" and "Geddie Herring" over typed names (without "Rufus," naval rank, or final land partition shares).'
        },
        {
          file: 'sources/rufus-herring-1945-moh-presentation.jpg',
          thumb: 'sources/thumbs/rufus-herring-1945-moh-presentation.jpg',
          title: 'Lt.(jg) Rufus G. Herring Medal of Honor Presentation — Official U.S. Navy Photo NH 104043 (1945)',
          year: 1945,
          type: 'photo',
          citation: 'Naval History and Heritage Command, Official U.S. Navy Photograph NH 104043 ("All Hands" Collection, Nov. 1945)',
          notes: 'Official Navy presentation photograph showing Lt.(jg) Rufus G. Herring wearing the Medal of Honor while shaking hands with Secretary of the Navy James Forrestal alongside smiling family guests.'
        },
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
        'Identity, parents Troy Isaiah & Susan Geddie Herring (locked by 1930/1940 Roseboro censuses, Jan. 3, 1939 school-expense account fr. 158/185, signed Feb. 16, 1942 draft card, and signed Oct. 31, 1946 family estate ratification fr. 154–155), Davidson College ’42 career, WWII service aboard USS LCI(L)/LCI(G)-449 (Oct. 1943 watch logs; July 1, 1944 USNR Register p. 569 [file 186240, LTJG, D-VG, school codes 53 & 31, precedence Mar. 1, 1944, pay entry base July 7, 1942]; NARA RG 24 NAID 120323171 muster covers proving W. V. Nash commanded through May 24/June 30, 1944 [fr. 41, 63 — refuting NHC continuous Aug. 1943 command claims] and signed approvals by CO R. G. Herring on Sept. 30, 1944 & Jan. 1, 1945 [fr. 95, 115], followed by BuPers’s Feb. 14, 1945 inquiry [fr. 93] & J. J. Mittleman’s Mar. 20, 1945 Serial 0002 reply [fr. 94] explaining shipboard records were lost/destroyed at Iwo Jima; plus six Feb.–Mar. 1945 multi-ship NARA RG 38 action/rescue reports: UDT 14, LCI-438, Group 8 supplement, USS Williamson, USS Terror, Rear Adm. Sharp TG 52.3 — keep varying vessel clocks distinct and separate 1944–Jan. 1945 Group 8 vessel history [NAID 139816075, 139890596] & Flotilla 3 endorsements [NAID 139937305] from personal command/award dates), Medal of Honor presentation (NH 104043), and second-cousin kinship to Odie Boone Herring are verified across primary records. Additional cited-only caveats (0 graphic/post-war files copied): (1) NH 65317 (graphic casualties, NOT ingested) & Elsie Item #89 (unverified hull attribution); (2) Sept. 1998 Huckleberry Historian article by Oscar M. Bizzell ("Geddie Herring, A Man to Remember") shares identical bridge/three-shells phrasing with the May 27, 2016 Davidson College feature — do NOT count them as two independent interviews, note Bizzell erroneously attributes the presentation to Truman (contradicted by Forrestal in NH 104043), and no original interview tape/transcript is located; (3) Dec. 4, 2017 Sampson County Commissioners draft NC 24 highway proposal (and May 3, 2018 NC DOT highway resolution locator — distinct from 2017 draft); (4) 2004 Old Hollywood Cemetery Roseboro H index entry 93 (keep entry 94 Rufus K. 1893–1931 separate from 1848–1898 Rufus K.; no marker photo); (5) distinguish Feb. 8, 1939 provisional "Geddie Herrin" initiation, 1930 census erroneous "F" sex mark, Sept. 21, 1939 neighbor Hevener, and 1942 freshman Robert Burke Herring.',
      nextLookups: [
        'Check the 1944 USNR Register opening tables for school codes 53 & 31 and midshipman class rolls, seek July–Sept. 1944 relief/command orders under file 186240 and Group 8 shore copies, trace the proposed Nov. 1946 real-estate partition (compare Sampson Deed 949 p. 646, July 17, 1979) and inspect unexamined Troy I. Herring estate frames 81–152 & 159–184; seek Williamson/Terror Feb. 17 deck logs (1225–1405), TG 52.3 serial 0036, Sept. 1998 Huckleberry Historian print continuation, Roseboro municipal minutes (1947–50), and Davidson alumni-office questionnaire file.'
      ],
      sources: [
        { label: '1930 U.S. Census — Roseboro Town, Sampson Co., NC (ED 82-12, Sheet 5A, Lines 35–39: Troy I., Susan, Troy M. & Geddie Herring, Internet Archive)', url: 'https://archive.org/download/15thcensus1720unit/page/n446/scale/4.jpg' },
        { label: 'Sampson County Estate Papers — Troy I. Herring Interim Account (Oct. 1938 Geddie School/Board Outlays, Jan. 3, 1939, film 007397957 fr. 158 & 185, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007397957_00158' },
        { label: '1940 U.S. Census — Roseboro, Sampson Co., NC (ED 82-15, Sheet 12B, Lines 52–56: Susan & Student Geddie Herring, NARA T627 r2972)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/nc/sampson-county/ed/82-15/m-t0627-02972-00421.jpg' },
        { label: 'Sampson County Estate Papers — Troy I. Herring Final Account & Signed Family Ratification by Troy M. & Geddie Herring (Oct. 31, 1946, film 007397957 fr. 154–155, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007397957_00154' },
        { label: 'The Davidsonian — Feb. 8, 1939, p. 5 (Provisional "Geddie Herrin" Pi Kappa Phi Initiation Lead, Open Davidson)', url: 'https://open.davidson.edu/app_data/slurm-output-files/1939/19390208/PDFs/19390208_005.pdf' },
        { label: 'Quips and Cranks (1939) — Freshman & Pi Kappa Phi Roster (PDF p. 120, Repeated Portrait Caveat, Internet Archive)', url: 'https://archive.org/download/quipscranks1939davi/quipscranks1939davi.pdf#page=120' },
        { label: 'The Davidsonian — Sept. 21, 1939, p. 3 / img 4 (Student Directory "Herring, R. G., 101 West", Open Davidson)', url: 'https://open.davidson.edu/app_data/slurm-output-files/1939/19390921/PDFs/19390921_004.pdf' },
        { label: 'The Davidsonian — Oct. 12, 1939, p. 5 ("Geddy Herring" Roseboro Home Visit, Open Davidson)', url: 'https://open.davidson.edu/app_data/slurm-output-files/1939/19391012/PDFs/19391012_005.pdf' },
        { label: 'The Davidsonian — Nov. 30, 1939, p. 3 ("Question of the Week": Sophomore Geddie Herring, Open Davidson)', url: 'https://open.davidson.edu/app_data/slurm-output-files/1939/19391130/PDFs/19391130_003.pdf' },
        { label: 'The Davidsonian — May 9, 1940, p. 3 (Pi Kappa Phi Chapter Warden Report, Open Davidson)', url: 'https://open.davidson.edu/app_data/slurm-output-files/1940/19400509/PDFs/19400509_003.pdf' },
        { label: 'The Davidsonian — May 9, 1940, p. 5 (Epsilon Chapter Warden "Geddie Herring of Roseboro", Open Davidson)', url: 'https://open.davidson.edu/app_data/slurm-output-files/1940/19400509/PDFs/19400509_005.pdf' },
        { label: 'Quips and Cranks (1940) — Sophomore Listing & Roster (PDF p. 81, Internet Archive)', url: 'https://archive.org/download/quipscranks1940davi/quipscranks1940davi.pdf#page=81' },
        { label: 'Quips and Cranks (1941) — Junior Portrait Page p. 37 / PDF p. 41 ("Rufus Geddie Herring", Internet Archive)', url: 'https://archive.org/download/quipscranks1941davi/quipscranks1941davi.pdf#page=41' },
        { label: 'The Davidsonian — Apr. 24, 1941, p. 1 (Head Cheerleader Runner-Up Election Report, Open Davidson)', url: 'https://open.davidson.edu/app_data/slurm-output-files/1941/19410424/PDFs/19410424_001.pdf' },
        { label: 'The Davidsonian — May 15, 1941, p. 1 ("Geddy Herring" Elected Pi Kappa Phi President, Open Davidson)', url: 'https://open.davidson.edu/app_data/slurm-output-files/1941/19410515/PDFs/19410515_001.pdf' },
        { label: 'The Davidsonian — May 14, 1942, p. 1 (Jack Wayman Succeeds Pi Kappa Phi President Geddie Herring, Open Davidson)', url: 'https://open.davidson.edu/app_data/slurm-output-files/1942/19420514/PDFs/19420514_001.pdf' },
        { label: 'Fold3 — WWII Draft Registration Card, Rufus Geddie Herring (Feb. 16, 1942)', url: 'https://www.fold3.com/file/299406584' },
        { label: 'National Archives (NARA RG 38) — USS LCI(L)-449 October 1943 War Diary, Frame 7 (Ens. R. G. Herring Watch Log)', url: 'https://catalog.archives.gov/id/135967097?objectPage=7' },
        { label: 'NARA RG 24 — USS LCI(L)-449 Muster Roll Cover (CO W. V. Nash Approves Mar. 31 Roll, May 24, 1944, NAID 120323171 fr. 41)', url: 'https://catalog.archives.gov/id/120323171?objectPage=41' },
        { label: 'NARA RG 24 — USS LCI(L)-449 Muster Roll Cover Naming CO Lt. W. V. Nash (June 30, 1944, NAID 120323171 fr. 63)', url: 'https://catalog.archives.gov/id/120323171?objectPage=63' },
        { label: 'Register of Commissioned and Warrant Officers of the USNR (July 1, 1944, p. 569 / leaf 584: Rufus G. Herring, File 186240, LTJG, Internet Archive)', url: 'https://archive.org/details/registerofcommis144unit/page/n584/mode/1up' },
        { label: 'NARA RG 24 — USS LCI(G)-449 Quarterly Muster Roll Approval Signed by CO R. G. Herring, Lt.(jg), USNR (Sept. 30, 1944, NAID 120323171 fr. 95)', url: 'https://catalog.archives.gov/id/120323171?objectPage=95' },
        { label: 'NARA RG 24 — USS LCI(G)-449 Quarterly Muster Roll Approval Signed by CO R. G. Herring, Lt.(jg) (Jan. 1, 1945, NAID 120323171 fr. 115)', url: 'https://catalog.archives.gov/id/120323171?objectPage=115' },
        { label: 'NARA RG 24 — Bureau of Naval Personnel Muster Inquiry to CO USS LCI(G)-449 (Feb. 14, 1945, NAID 120323171 fr. 93)', url: 'https://catalog.archives.gov/id/120323171?objectPage=93' },
        { label: 'NARA RG 24 — USS LCI(G)-449 Serial 0002 Reply by J. J. Mittleman Reporting Records Lost at Iwo Jima (Mar. 20, 1945, NAID 120323171 fr. 94)', url: 'https://catalog.archives.gov/id/120323171?objectPage=94' },
        { label: 'NARA RG 38 — Com LCI(G) Group 8 War Diary (Aug.–Dec. 1944, Tinian/Saipan/Cargo — Vessel Context Lead Only, NAID 139816075)', url: 'https://catalog.archives.gov/id/139816075?objectPage=1' },
        { label: 'NARA RG 38 — Com LCI(G) Group 8 War Diary (Jan. 1945, Saipan–Guam–Ulithi Repairs — Vessel Context Lead Only, NAID 139890596)', url: 'https://catalog.archives.gov/id/139890596?objectPage=1' },
        { label: 'NARA RG 38 — UDT 14 Iwo Jima Operations Report & Yellow 2 Fire Support Plan Showing LCI(G)-449 (Mar. 1, 1945, NAID 139927847)', url: 'https://catalog.archives.gov/id/139927847?objectPage=1' },
        { label: 'NARA RG 38 — USS LCI(G)-438 Iwo Jima Operations Report Placing 449 on Starboard Beam (Mar. 1, 1945, NAID 139917518)', url: 'https://catalog.archives.gov/id/139917518?objectPage=1' },
        { label: 'NARA RG 38 — USS Williamson Feb. 17, 1945 War Diary, p. 4 (1225 Salvage/Medical Rescue Party to LCI 449, NAID 139908141)', url: 'https://catalog.archives.gov/id/139908141?objectPage=4' },
        { label: 'NARA RG 38 — USS Terror Iwo Jima Report (Casualties Removed From LCI 449 & Replacement Crew, Mar. 2, 1945, NAID 139953001)', url: 'https://catalog.archives.gov/id/139953001?objectPage=1' },
        { label: 'NARA RG 38 — Task Group 52.3 (Rear Adm. Sharp) Report (1400–1800 Temporary Party Reed & Goettsch Aboard 449, Mar. 6, 1945, NAID 139910224)', url: 'https://catalog.archives.gov/id/139910224?objectPage=1' },
        { label: 'NARA RG 38 — Com LCI(G) Group 8 Supplement & May 9 Endorsement (Fire Support Unit Baker, Mar. 30, 1945, NAID 139972846)', url: 'https://catalog.archives.gov/id/139972846?objectPage=3' },
        { label: 'NARA RG 38 — Com LCI(G) Flotilla 3 Awards Endorsements (Command Correspondence Lead Only, Apr. 1945, NAID 139937305)', url: 'https://catalog.archives.gov/id/139937305?objectPage=8' },
        { label: 'Fold3 / NARA — USS LCI(G)-449 Battle Casualty Report (Feb. 1945)', url: 'https://www.fold3.com/image/295352974' },
        { label: 'Official U.S. Navy Photo NH 65317 — Disabled Gunboat at Iwo Jima (Unconfirmed Hull Attribution Caveat Only, HyperWar / NHHC)', url: 'https://www.ibiblio.org/hyperwar/OnlineLibrary/photos/images/h65000/h65317.jpg' },
        { label: 'The Elsie Item #89 (Feb. 2015, p. 17 — Retrospective LCI-449 Bow Photo & Unverified NH 65317 Attribution Lead)', url: 'https://zachsmorris.com/wp-content/uploads/2021/11/ELSIEITEM-89-Feb-2015.pdf#page=17' },
        { label: 'Naval History and Heritage Command — Official Navy Photo NH 104043 (Medal of Honor Presentation)', url: 'https://www.history.navy.mil/our-collections/photography/numerical-list-of-images/nhhc-series/nh-series/NH-104000/NH-104043.html' },
        { label: 'The Fayetteville Observer — Front-Page Medal of Honor Coverage (Sept. 6, 1945, p. 1)', url: 'https://www.newspapers.com/image/1385726460/' },
        { label: 'The News & Observer — R. Geddie Herring Portrait Obituary (Feb. 1, 1996, p. 6B)', url: 'https://www.newspapers.com/image/656863173/' },
        { label: 'The News & Observer — Lt. Rufus G. Herring Medal of Honor Portrait (Sept. 6, 1945, p. 12)', url: 'https://www.newspapers.com/' },
        { label: 'The Huckleberry Historian (Sept. 1998, Oscar M. Bizzell — Posthumous Recollections Lead Sharing Wording With 2016 Feature, NCGenWeb)', url: 'https://www.ncgenweb.us/sampson/schs/huckhistorian/1998-09hh.htm' },
        { label: 'Davidson College News (May 27, 2016) — Alumni Questionnaire Summary & Retrospective War Recollections Lead', url: 'https://www.davidson.edu/news/2016/05/27/alumnus-earns-medal-honor-serves-peacefully-home' },
        { label: 'Sampson County Board of Commissioners Agenda (Dec. 4, 2017, pp. 40 & 42 — Unsigned NC 24 Highway Proposal Draft)', url: 'https://www.sampsoncountync.gov/files/sharedassets/public/v/1/documents/boc/meetings/2017/december-4-2017-agenda.pdf#page=42' },
        { label: 'Cemetery Census — Old Hollywood Cemetery, Roseboro (2004 Survey H Index Entry 93 — Distinct From Entry 94 Rufus K. 1893–1931)', url: 'https://cemeterycensus.com/nc/samp/cem723h.htm' },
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
          title: 'Wilmington, NC Ice-Cream Parlor "Bryant’s" (1906–07, Probable Shop Identification)',
          text: 'Four Wilmington, N.C. newspaper reports trace F. M. Bryant’s confectionery and ice-cream business in the YMCA building at 305 North Front Street: partnering with J. E. Hall as Bryant & Hall to open "Bryant’s" ice-cream parlor (Wilmington Morning Star, Apr. 11, 1906, p. 1), drawing crowds on opening day without selling cigars (Wilmington Messenger, Apr. 12, 1906, p. 8), being discharged in municipal court over a trash-timing ordinance (Morning Star, May 24, 1906, p. 4), and selling his ice-cream plant to A. O. McEachern of Shadeland Dairy by Aug. 11, 1907 (Messenger, p. 6; parlor ownership left unresolved). Because none of the notices names family ties, attribution to Frederick Morse Bryant (I) remains a probable shop identification supported circumstantially by the 1905/1907 Wilmington directories, wife Lillie’s Mar. 24, 1904 Wilmington visit notice, and son Malcolm’s 1905 Wilmington birthplace.',
          confidence: 'strong-lead'
        },
        {
          title: 'Huntington, Georgia Teaching & Sumter County Teachers’ Minutes (Jan. 18, 1916 — Probable Match)',
          text: 'The Americus Daily Times-Recorder (Jan. 18, 1916, p. 6, cols. 2–3) prints minutes of the January 15, 1916 Sumter County teachers’ meeting signed in type "F. M. BRYANT, Secty.", recording the unanimous election of F. M. Bryant of Huntington as spring-term secretary and his appointment with E. T. Moore and Miss Emma Wiggins to the program committee — calling for February 19 written reports on English grammar, reading, abolishing the public drinking cup, toothbrushes, playground games, discipline ("keeping in"), and patron visits (closing with "There is no standing still..." and the quoted maxim "Our character is our will, for what we will, we are."). Initials, teaching occupation, and Huntington location align closely with son Ralph Sherwood Bryant’s August 14, 1915 Huntington, Georgia birth on his 1940 WWII draft card and Frederick’s 1920 candidacy profile — though the page carries initials only, with no full name, autograph, or proof of sole unedited composition.',
          confidence: 'strong-lead'
        },
        {
          title: 'Luthersville Telephone / Home Telephone Co. General Manager (1930–1936 Georgia PSC Reports)',
          text: 'Georgia Public Service Commission annual reports trace F. M. Bryant’s telephone-company management in Luthersville, Georgia: following earlier manager J. D. Pitman (1928–29 reports, pp. 280 & 8 — changeover date unfixed), the 1930–32 rosters and the 61st Report for calendar 1933 (p. 18, transmitted Dec. 1934 / printed 1935; pp. 6 & 10 cover statewide rate/tariff orders without his signature) name "F. M. Bryant, Gen. Mgr., Luthersville, Georgia" under Luthersville Telephone Company, and the 64th Report for calendar 1936 (p. 24, transmitted Jan. 7, 1937) lists the same initials, title, and town under "Home Telephone Company" (between Ludowici and Madison — distinct from C. S. Bryant at Gray; no corporate name-change filing, ownership proof, uninterrupted tenure proof, or autograph).',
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
          file: 'sources/frederick-morse-bryant-i-1916-sumter-teachers.jpg',
          thumb: 'sources/thumbs/frederick-morse-bryant-i-1916-sumter-teachers.jpg',
          title: 'Sumter County Teachers’ Meeting Minutes ("F. M. BRYANT, Secty.", Huntington) — Jan. 18, 1916 Americus Daily Times-Recorder',
          year: 1916,
          type: 'newspaper',
          citation: 'The Americus Daily Times-Recorder (Americus, GA), Tuesday, January 18, 1916, p. 6, cols. 2–3 (Georgia Historic Newspapers / UGA)',
          notes: 'Minutes of Jan. 15, 1916 Sumter County teachers’ meeting electing F. M. Bryant of Huntington spring secretary & program committee member; signed in print "F. M. BRYANT, Secty." Strong match from initials, occupation & Huntington location bracketing Ralph’s Aug. 14, 1915 birth (no full name, autograph, or claim of sole composition).'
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
        },
        {
          file: 'sources/frederick-morse-bryant-i-1936-ga-psc-home.jpg',
          thumb: 'sources/thumbs/frederick-morse-bryant-i-1936-ga-psc-home.jpg',
          title: 'Home Telephone Co. (F. M. Bryant, Gen. Mgr., Luthersville) — 64th Georgia PSC Report, 1936, p. 24',
          year: 1936,
          type: 'vital',
          citation: '64th Report of the Georgia Public Service Commission (calendar 1936, transmitted Jan. 7, 1937), p. 24 / PDF p. 66 (Digital Library of Georgia)',
          notes: 'Right column below Ludowici lists "Home Telephone Company, F. M. Bryant, Gen. Mgr., Luthersville, Georgia" (compare 1930–33 Luthersville Telephone Co.; distinct from C. S. Bryant at Gray; no ownership/name-change instrument or autograph).'
        }
      ],
      chartNotes: 'The obituary gives November 17, 1880 and age 84. A child already enumerated in June 1880 could not have been born that November. Check a South Carolina church register. Georgia PSC reports document F. M. Bryant, Gen. Mgr., at Luthersville (1933 Luthersville Telephone Co. p. 18; 1936 Home Telephone Co. p. 24; preceding 1928–29 manager J. D. Pitman). Four 1906–07 Wilmington reports on Bryant & Hall / Bryant’s ice-cream parlor (305 N. Front St. YMCA building) are a probable shop identification matching the 1907 Wilmington directory; similarly, the Jan. 18, 1916 Americus Daily Times-Recorder p. 6 Sumter County teachers’ minutes signed in print "F. M. BRYANT, Secty." of Huntington is a strong indirect match bracketing Ralph’s Aug. 14, 1915 Huntington birth (count only the daily issue, not the Jan. 20 weekly reprint; no full name or autograph on page). UNCONFIRMED LEADS (keep provisional until original records/signatures confirm identity): (1) 1903–04 Wilmington Star YMCA tumbling notices; (2) June 16, 1910 Barnwell People School Dist. No. 12 treasurer warrants to Fred M / F M Bryant (no job title/family); (3) 1914–16 Sumter/Schley GA leads — June 4, 1914 Americus Weekly scan 7 prints conflicting first initial "Prof. T. M. Bryant" leaving Ellaville for Americus summer school (preserve "T" without silent correction!), Nov. 19, 1914 p. 12 Howell column names only surname "Professor Bryant" moving his family nearer the Huntington school (no initials/prior town; year from issue record), and Sept. 6, 1916 p. 5 Leslie item names "District Deputy F. M. Bryant, Huntington" at an M. W. of A. initiation (do NOT merge M. W. of A. with W. O. W. in 1919–20 Horry notices or infer a common appointment; EXCLUDE Nov. 1917 Americus court reports expressly corrected Nov. 23, and inspect Oct. 26, 1914 secretary report by image before citing); (4) 1919–20 Horry Herald Woodmen of the World notices signed in type "F. M. Bryant, Deputy" (Dec. 25, 1919 Murrell’s Inlet outing; May 20, 1920 Woodman Hall speech; Sept. 23, 1920 Pauley Camp No. 979 speaker — no family identifier); (5) Oct. 19, 1922 Horry Herald chattel mortgage notice (Feb. 27, 1922 by F. M. Bryant & Kelley Jones to Truluck & Spann), Mar. 22, 1923 lost-mail notice ("F. M. Bryant, Marion, S. C."), and June 21, 1923 civil calendar item 45 Truluck & Spann vs. F. M. Bryant et al. (do NOT infer kinship from counsel Sherwood & McMillan).',
      nextLookups: [
        'Check 1913–14 Schley County / Crisp Institute teacher contracts, 1914–16 Sumter County school board registers, Feb. 19, 1916 Americus Times-Recorder teachers’ meeting follow-up (plus image verification of Oct. 26, 1914 secretary report), and Georgia Archives RG 017-03-031 (telephone annual reports) & 017-03-004 (utility company files) for 1933 tariffs and 1936 Home/Luthersville Telephone Co. officer/stockholder signatures.',
        'Check Horry County Register of Deeds (1922 Truluck & Spann mortgage), Barnwell School Dist. No. 12 minutes, W.O.W. deputy rolls, and Wilmington business dissolution notices (Bryant & Hall).'
      ],
      sources: [
        { label: 'The Americus Daily Times-Recorder — Sumter County Teachers’ Meeting Minutes ("F. M. BRYANT, Secty.", Huntington, Jan. 18, 1916, p. 6 — Probable Match, UGA IIIF)', url: 'https://iiif-ha.galib.uga.edu/iiif/2/newspapers/batch_gu_corvus_ver01%2Fdata%2Fsn89053204%2F00393344398%2F1916011801%2F0106.jp2/full/2693,/0/default.jpg' },
        { label: 'The Americus Weekly Times-Recorder — Ellaville Letter Printing "Prof. T. M. Bryant" Leaving for Americus Summer School (June 4, 1914, scan 7 — Conflicting-Initial Lead Only, UGA IIIF)', url: 'https://iiif-ha.galib.uga.edu/iiif/2/newspapers/batch_gua_awr1914_ver01%2Fdata%2Fawr1914_1914-06-04_1%2F0007.jp2/full/full/0/default.jpg' },
        { label: 'The Americus Weekly Times-Recorder — Howell Column: Huntington Principal "Professor Bryant" Moves Family Nearer School (Nov. 19, 1914, p. 12 — Surname-Only Lead, UGA IIIF)', url: 'https://iiif-ha.galib.uga.edu/iiif/2/newspapers/batch_gua_awr1914_ver01%2Fdata%2Fawr1914_1914-11-19_1%2F0012.jp2/full/full/0/default.jpg' },
        { label: 'The Americus Times-Recorder — Leslie Item: District Deputy F. M. Bryant (Huntington) at M. W. of A. Initiation (Sept. 6, 1916, p. 5 — Distinct From W. O. W., Lead Only, LOC IIIF)', url: 'https://tile.loc.gov/image-services/iiif/service:ndnp:gu:batch_gu_corvus_ver01:data:sn89053204:00393344404:1916090601:0359/full/2700,/0/default.jpg' },
        { label: 'Georgia Public Service Commission — 64th Report (Calendar 1936, p. 24: Home Telephone Co., F. M. Bryant, Gen. Mgr., Luthersville, DLG)', url: 'https://dlg.galileo.usg.edu/data/dlg/ggpd/pdfs/dlg_ggpd_y-ga-bp800-b-pa1-b1935-h36.pdf#page=66' },
        { label: 'Georgia Public Service Commission — 61st Report (Calendar 1933, p. 18: Luthersville Telephone Co., F. M. Bryant, Gen. Mgr., DLG)', url: 'https://dlg.galileo.usg.edu/data/dlg/ggpd/pdfs/dlg_ggpd_y-ga-bp800-b-pa1-b1933-h34.pdf#page=26' },
        { label: 'Georgia Public Service Commission — 1928–29 Tables (pp. 280 & 8: Earlier Luthersville Manager J. D. Pitman — Context Lead, DLG)', url: 'https://dlg.galileo.usg.edu/data/dlg/ggpd/pdfs/dlg_ggpd_y-ga-bp800-b-pa1-b1928-h29.pdf#page=368' },
        { label: 'The Barnwell People — School District No. 12 Treasurer Payments (June 16, 1910, Ed. 2 img. 2 — Unconfirmed Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063789/1910-06-16/ed-2/seq-2.pdf' },
        { label: 'The Horry Herald — W.O.W. Murrell’s Inlet Outing Notice (F. M. Bryant, Deputy, Dec. 25, 1919, p. 4 — Provisional Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1919-12-25/ed-1/seq-4.pdf' },
        { label: 'The Horry Herald — W.O.W. Reception Speech (May 20, 1920, p. 4 — Provisional Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1920-05-20/ed-1/seq-4.pdf' },
        { label: 'The Horry Herald — W.O.W. Pauley Camp No. 979 Picnic Speaker Notice (Sept. 23, 1920, p. 1 — Provisional Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1920-09-23/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Truluck & Spann Chattel Mortgage Sale Notice (Oct. 19, 1922, p. 8 — Unconfirmed Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1922-10-19/ed-1/seq-8.pdf' },
        { label: 'The Horry Herald — "May Be Case of Lost Mail" (F. M. Bryant, Marion, Mar. 22, 1923, p. 3 — Unconfirmed Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1923-03-22/ed-1/seq-3.pdf' },
        { label: 'The Horry Herald — Civil Calendar Item 45, Truluck & Spann vs. F. M. Bryant et al. (June 21, 1923, p. 7 — Unconfirmed Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1923-06-21/ed-1/seq-7.pdf' },
        { label: 'Wilmington Star — YMCA New Year Tumbling Program & Report (Dec. 10, 1903 p. 1 & Jan. 2, 1904 p. 1, unconfirmed leads)', url: 'https://www.newspapers.com/image/55233093/' },
        { label: 'Wilmington Star — YMCA New Year Gymnastics Report (Jan. 2, 1904, p. 1, unconfirmed lead)', url: 'https://www.newspapers.com/image/54040110/' },
        { label: 'Wilmington Morning Star — "New and Pretty Place" Bryant & Hall YMCA Parlor (Apr. 11, 1906, p. 1, probable ID)', url: 'https://www.newspapers.com/image/55230485/' },
        { label: 'The Wilmington Messenger — "Is Already Popular" Bryant’s Ice Cream Parlor (Apr. 12, 1906, p. 8, probable ID)', url: 'https://www.newspapers.com/image/53803193/' },
        { label: 'Wilmington Morning Star — Municipal Court Discharge of F. M. Bryant (May 24, 1906, p. 4, probable ID)', url: 'https://www.newspapers.com/image/55230804/' },
        { label: 'The Wilmington Messenger — Shadeland Dairy Purchase of F. M. Bryant Ice Cream Plant (Aug. 11, 1907, p. 6, probable ID)', url: 'https://www.newspapers.com/image/54270059/' },
        { label: 'The State — Frederic M. Bryant Jr. Obituary (Oct. 21, 1990, p. 4-B)', url: 'https://www.newspapers.com/image/751987847/?article=de1910aa-1f04-4557-9745-db717759e38b' },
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
        },
        {
          title: 'Wilmington Residence (1904), Marion Bride’s-Advice-Book Reception (1929) & Family Press (1939, 1944)',
          text: 'Four contemporary Carolina reports frame Lillie’s role across four decades: The Wilmington Messenger (Mar. 24, 1904, p. 4) notes mother Mrs. S. E. McMillan of Marion (formerly Miss Adelaide Sherwood of Wilmington) visiting daughter Mrs. F. M. Bryant on Red Cross Street two weeks before son Frederic Jr.’s April birth; the Florence Morning News Review (Jan. 26, 1929, p. 8) describes Mrs. F. M. Bryant hosting a Marion reception for new daughter-in-law Mrs. Malcolm Bryant with a guest-written bride’s advice book read aloud by Mrs. S. C. Miles (survival and hostess entry unverified); the Florence Morning News (May 22, 1939, p. 8) details son James Edward Bryant’s May 17 Marion wedding where sons Frederick and Richard sang "O Sole Mio" and Ralph, John S., Malcolm, and Franklin D. served in the wedding party; and the May 18, 1944 Florence Morning News (p. 4) KIA report for Capt. Ralph Sherwood Bryant names Mrs. Lillie McMillan Bryant and all six surviving sons in their wartime posts.',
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
          file: 'sources/sidney-mcmillan-1900-census.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1900-census.jpg',
          title: 'Sidney E., Adelaide & Lilly McMillan — 1900 U.S. Census (Rowell Twp., Marion Co., SC)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Rowell Township, Marion County, SC, ED 83, Sheet 8B (Ancestry / NARA)',
          notes: 'Dwelling 137, family 155, lines 85–91: Sidney E. McMillan (b. Feb. 1831, father born Scotland), wife Adelaide (b. Oct. 1840, NC, parents born NY; 10 children born, 8 living), and five unmarried children including Lilly (b. Dec. 1876, age 23).'
        },
        {
          file: 'sources/ralph-bryant-1940-wwii-draft.jpg',
          thumb: 'sources/thumbs/ralph-bryant-1940-wwii-draft.jpg',
          title: 'Ralph Sherwood Bryant — Signed WWII Draft Registration Card (Oct. 16, 1940)',
          year: 1940,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 — Baldwin County, GA (Fold3)',
          notes: 'Names Mrs. Lillie McMillan Bryant, Evans Street, Marion, S.C., as mother and contact on son Ralph Sherwood Bryant’s signed registration.'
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
      chartNotes: 'The 1900 Rowell Township census directly enumerates Lilly (b. Dec. 1876, age 23) with parents Sidney E. and Adelaide McMillan, corroborating her 1967 death certificate and son Ralph’s 1940 draft card. The 1880 continuation has L Stokes with no surname. UNCONFIRMED GEORGIA LEAD (cite-only): The Americus Weekly Times-Recorder (Mar. 26, 1914, p. 2, bottom of col. 3) carries a first-person classified ad from "Mrs. F. M. Bryant", Ellaville, GA offering pansy plants at 25¢/doz. or in exchange for ferns — attribution to Lillie remains open (Ralph’s 1940 draft card places the family at Huntington in Aug. 1915, not Ellaville; no maiden name, manuscript, or proof of verbatim wording; compare the June 4, 1914 Ellaville notice printing conflicting initial "Prof. T. M. Bryant").',
      nextLookups: [
        'Archive the preceding sheet of the 1880 Rowell Township census to link L. Stokes directly to Sidney E. McMillan, and check 1913–14 Schley County / Ellaville school contracts before attributing the March 26, 1914 pansy classified.',
        'Check digitized McMillan, Stackhouse, or Malcolm Bryant family papers for the January 1929 Marion reception bride’s advice book.'
      ],
      sources: [
        { label: '1900 U.S. Census — Rowell Twp., Marion Co., SC (Sidney E., Adelaide & Lilly McMillan, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7602/images/4120568_00704' },
        { label: 'The Wilmington Messenger — Mrs. S. E. McMillan Visits Daughter Mrs. F. M. Bryant on Red Cross St. (Mar. 24, 1904, p. 4)', url: 'https://www.newspapers.com/image/54005767/' },
        { label: 'The Americus Weekly Times-Recorder — Classified Notice: "Mrs. F. M. Bryant", Ellaville, GA Offers Pansy Plants (Mar. 26, 1914, p. 2 — Unconfirmed Lead Only, UGA IIIF)', url: 'https://iiif-ha.galib.uga.edu/iiif/2/newspapers/batch_gua_awr1914_ver01%2Fdata%2Fawr1914_1914-03-26_1%2F0002.jp2/full/full/0/default.jpg' },
        { label: 'The Morning News Review (Florence, SC) — Mrs. F. M. Bryant Bride’s-Book Reception (Jan. 26, 1929, p. 8)', url: 'https://www.newspapers.com/image/983283991/' },
        { label: 'Florence Morning News — James Edward Bryant Marion Wedding (May 22, 1939, p. 8)', url: 'https://www.newspapers.com/image/983397477/' },
        { label: 'Fold3 — WWII Draft Registration Card, Ralph Sherwood Bryant (names mother Lillie McMillan Bryant)', url: 'https://www.fold3.com/file/647160063' },
        { label: 'Florence Morning News — Capt. Ralph S. Bryant KIA Notice (May 18, 1944, p. 4)', url: 'https://www.newspapers.com/image/983266861/' },
        { label: 'The State — Frederic M. Bryant Jr. Obituary (Oct. 21, 1990, p. 4-B)', url: 'https://www.newspapers.com/image/751987847/?article=de1910aa-1f04-4557-9745-db717759e38b' },
        { label: '1930 SC Soundex M2057 Roll 15, B653, Img 4967 — Lily McM. Bryant & Four Sons, Marion Co. (Derivative Index, Internet Archive)', url: 'https://archive.org/download/soundex1930sc015/soundex1930sc015.pdf#page=4967' },
        { label: 'Florence Morning News Obituary — Lillie Stokes (McMillan) Bryant (June 28, 1967, p. 2)', url: 'https://www.newspapers.com/' },
        { label: 'South Carolina Certificate of Death (June 27, 1967) & 1880–1930 U.S. Censuses (Marion & Horry Cos., SC)', url: 'https://www.ancestry.com/' },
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
          file: 'sources/owen-adrian-herring-1900-census.jpg',
          thumb: 'sources/thumbs/owen-adrian-herring-1900-census.jpg',
          title: 'Owen L. Herring With Julia & Adrian (b. June 1876) — 1900 U.S. Census (South Clinton, NC)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, South Clinton Township, Sampson County, NC, ED 103, Sheet 11A (NARA T623 roll 1217)',
          notes: 'Dwelling 190/183, lines 9–13: widowed farmer Owen L. Herring (b. Mar. 1839, age 61) with daughter Julia (26) and son Adrian (b. June 1876, age 23, single, farm laborer), enumerated three months before Adrian’s Sept. 1900 marriage; Lewis Boykin lives next door.'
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
      chartNotes: '1880 Clinton Twp. (ED 189 p. 20, June 14, T9 r981 n495 & left margin of n496 [counts once with atlas copy]: O. L. 41, Caroline 41, Mollie 14, Edwin 12, Hubbard [?] 10, Julia 8, Bertha 6, Adrian 4, Mabel 1; cols. 25–26 NC parental birthplaces, col. 24 clipped — do not infer) and 1900 South Clinton (ED 103 s11A: Owen O/F/F/138 farm free of mortgage; Adrian b. June 1876, age 23, single, farm laborer, 0 mos. unemployed, literate/English) censuses paired with Owen L. Herring’s Oct. 5, 1865 Sampson County marriage record to Sarah C. Boykin verify both parents’ full names. Preserve 1-year age discrepancy between 1880 (age 4 on June 1) and 1900 (June 1876, age 23; cf. Julia 8 vs. Mar. 1874/26; 1880 instructions allowed nearest approximation). 2004 Old Hollywood Cemetery Roseboro H index entry 69 lists June 28, 1876–Jan. 14, 1907 (index only, no marker photo or stated link to entry 92).',
      nextLookups: [
        'Check Sampson County 1902 permanent voter registration books and Oct. 1900–Jan. 1907 deeds/mortgages with Myrtle for Adrian’s signature, inspect Old Hollywood lot cards/markers, and trace grandfather Owen Herring (d. by 1870, Sampson estate 40) to determine his exact kinship to Joseph Boon Herring’s line.'
      ],
      sources: [
        { label: '1880 U.S. Census — Clinton Twp., Sampson Co., NC (ED 189 p. 20, lines 33–41: O. L., Caroline & Adrian Herring, NARA T9 r981 n495, Internet Archive)', url: 'https://archive.org/download/10thcensus0981unit/page/n495.jpg' },
        { label: '1880 U.S. Census — Clinton Twp., Sampson Co., NC (ED 189 p. 20 Left Strip of p. 21: Parental Birthplaces NC, NARA T9 r981 n496, Internet Archive)', url: 'https://archive.org/download/10thcensus0981unit/page/n496.jpg' },
        { label: '1900 U.S. Census — South Clinton Twp., Sampson Co., NC (Owen L. & Adrian Herring, Internet Archive)', url: 'https://archive.org/download/12thcensusofpopu1217unit/page/n459.jpg' },
        { label: 'Sampson County, NC Marriage Register (Sept. 19, 1900) & Delayed Birth Index', url: 'https://www.ancestry.com/' },
        { label: 'Cemetery Census — Old Hollywood Cemetery, Roseboro (2004 Survey H Index Entry 69 — Index Only)', url: 'https://cemeterycensus.com/nc/samp/cem723h.htm' },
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
          file: 'sources/rosa-myrtle-herring-1920-census.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1920-census.jpg',
          title: 'Myrtle R. Herring With Jannie, Odie Boon & Adrian Isolena — 1920 U.S. Census (Roseboro, NC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Little Coharie Twp., Roseboro Town, Sampson County, NC, ED 90, Sheet 3A (NARA T625 roll 1322)',
          notes: 'East R. R. Street, dwelling 49, lines 10–13: widowed dry-goods saleslady Myrtle R. Herring (42) with school-age children Jannie C. (17), Odie Boon (15), and Adrian Isolena (13).'
        },
        {
          file: 'sources/rosa-myrtle-herring-1930-census.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1930-census.jpg',
          title: 'Myrtle Herring (Boarding House Keeper, Roseboro) — 1930 U.S. Census (Sampson Co., NC)',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Roseboro Town, Sampson County, NC, ED 82-12, Sheet 1B, Line 78, Apr. 3, 1930 (NARA T626 roll 1720)',
          notes: 'Dwelling 19, family 19: widowed head Myrtle Herring (53, initial unclear, home owned ~$3,000, "Boarding house keeper / Public", own account O); two boarders on lines 82–83 belong to separate family 20 in the same dwelling — do not assign them to Myrtle personally.'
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
      chartNotes: 'The 1910 Honeycutts census lists her as Rosa Myrtle Herring, 1920 Roseboro lists Myrtle R. Herring (dry-goods saleslady), April 3, 1930 Roseboro (ED 82-12 sheet 1B line 78, dw. 19 fam. 19; see 1930 Enumerator Instructions paras. 120–123, 126, 132, 223) lists widowed head Myrtle Herring (53, owned home ~$3,000, "Boarding house keeper / Public", own account O — two boarders in separate family 20 on lines 82–83 are NOT assigned to her, and 1920/1940/1950 do not show continuous boarding-house operation), and 1950 Roseboro ED 82-22 (portfolio frame 1, serial 108, grade S11) places her on E. & Clin.; the 1900 marriage and 1966 death certificate use Myrtle. 2004 Old Hollywood Cemetery Roseboro H index entry 92 records Oct. 26, 1876–Dec. 11, 1966 (index only, no marker photo or stated link to entry 69). NCGS Sampson estate index lists unexamined "Herring, Myrtle H (1966)" — locator lead only.',
      nextLookups: [
        'Archive any surviving 1966 Sampson Independent obituary listing Towson, MD son Odie Boone Herring, inspect Sampson 1910/1912 guardian records for her children (FamilySearch catalogs 1446499 & 175183), and inspect estate file "Herring, Myrtle H (1966)" for will/receipts.'
      ],
      sources: [
        { label: '1920 U.S. Census — Little Coharie / Roseboro, NC (Myrtle R. Herring, Internet Archive)', url: 'https://archive.org/download/14thcensusofpopu1322unit/page/n313.jpg' },
        { label: '1930 U.S. Census — Roseboro Town, Sampson Co., NC (ED 82-12, Sheet 1B, Line 78: Myrtle Herring, Boarding House Keeper, Internet Archive)', url: 'https://archive.org/download/15thcensus1720unit/page/n439/scale/4.jpg' },
        { label: '1930 U.S. Census Enumerator Instructions — Families, Boarding Houses & Class of Worker (pp. 22–23, 32–39 — Code Guide Lead, Census.gov)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1930instructions.pdf#page=17' },
        { label: '1950 U.S. Census — Roseboro Town Portfolio 82-22 Control Label (Frame 1, District Context Lead, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-North_Carolina/43290879-North_Carolina-035205/43290879-North_Carolina-035205-0001.jpg' },
        { label: 'The Fayetteville Observer — Mrs. Myrtle H. Herring Obituary (Dec. 12, 1966, p. 10B)', url: 'https://www.newspapers.com/image/1390829570/' },
        { label: 'NC Genealogical Society — Sampson County Estate Files Index ("Herring, Myrtle H (1966)", locator lead)', url: 'https://www.ncgenealogy.org/north-carolina-estate-files-sampson-county-index/' },
        { label: 'Sampson County Marriage Register (Sept. 19, 1900) & NC Death Certificate (Dec. 11, 1966)', url: 'https://www.ancestry.com/' },
        { label: 'Cemetery Census — Old Hollywood Cemetery, Roseboro (2004 Survey H Index Entry 92 — Index Only)', url: 'https://cemeterycensus.com/nc/samp/cem723h.htm' },
        { label: 'Find a Grave — Sampson County, NC (Rosa Myrtle Herring, 1876–1966)', url: 'https://www.findagrave.com/' }
      ]
    },

    {
      id: 'troy-isaiah-herring',
      name: 'Troy Isaiah Herring',
      dates: 'Feb. 2, 1883 – Oct. 22, 1935',
      birthYear: 1883,
      deathYear: 1935,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Reidsville, North Carolina',
      branch: 'herring',
      generation: 4,
      status: 'verified',
      tagline: 'Roseboro lumberman & banker (signed 1918 WWI card, 1912 Geddie marriage & 1919 will); father Rufus K. Herring',
      summary:
        'Son of Rufus King Herring I and Paulina A. (Westbrook) Herring (proved by his mother’s Feb. 1, 1912 News Dispatch memorial, Feb. 7, 1912 Sampson Superior Court administration, and his Sept. 18, 1912 Cumberland County marriage license naming deceased parents "R. K. Herring and Paulina Herring"). Signed his Sept. 12, 1918 WWI draft registration card with his full name "Troy Isaiah Herring" (b. Feb. 2, 1883; "Lumberman / Banking / Farming," Roseboro; wife Susan G. Herring — refuting the 1985 NRHP survey’s "Isaac"/"Isaacs" error). Educated at Newton Grove Academy and State College (NC State), he built a Roseboro lumber, banking, cotton-ginning, and mill business, executed a signed Sampson County will on June 17, 1919 (signature proved Oct. 30, 1935), and died October 22, 1935 in Reidsville, age 52.',
      tidbits: [
        {
          title: '1912 Marriage License, Paulina Herring Memorial & Estate Solve the "R-T. Herring" Mystery',
          text: 'The Feb. 1, 1912 News Dispatch memorial for Mrs. Pauline Herring of Dunn identifies her as widow of Mr. Rufus K. Herring and lists her nine children led by Troy I. Herring; six days later Troy qualified as administrator of Paulina A. Herring’s $5,500 estate (Feb. 7, 1912, Admin. Book p. 118). His Cumberland County marriage license (issued Sept. 17, married Sept. 18, 1912 in Cedar Creek Twp. by Methodist minister J. D. Pegram to Susan M. Geddie of Stedman, dau. of James D. & Catharine Geddie; file #9187, misindexed as "Gray F Herring") independently names him age 29, "the son of R. K. Herring and Paulina Herring" (both dead; initials only — does not expand K. to King), confirming "R-T. Herring" on his 1935 death cert was a clerical error. On March 12, 1917 he also signed as witness ("Troy I Herring" of Roseboro) at B. P. Sandlin & Neta Geddie’s Cedar Creek wedding (file #17570; register p. 47).',
          confidence: 'verified'
        },
        {
          title: 'Signed 1918 WWI Registration ("Troy Isaiah Herring"), Signed 1919 Will & 1935 Signature Proof',
          text: 'On Sept. 12, 1918 (Sampson Co. Local Board, Clinton, Form 1 Red, film 005152208 fr. 2591), he signed in full as "Troy Isaiah Herring" (age 35, b. Feb. 2, 1883, "Lumberman / Banking / Farming," Roseboro, nearest relative wife Susan G. Herring — proving "Isaiah" over the 1985 NRHP survey’s "Isaac"; registration alone does not establish military service). On June 17, 1919 he signed a Sampson County Form 11 will ("Troy I Herring," film 007640055 fr. 1058–1060, Will Book 9 p. 218) naming wife Susan G. Herring executrix, devising her the residence tract "deeded to me by A. M. Butler & wife" plus half his personalty, and devising the remainder to interlined son Troy Marvin Herring (predating Rufus Geddie Herring’s 1921 birth). On Oct. 30, 1935 (fr. 1061–1062, Clerk C. L. Fisher), subscribing witness Jesse E. Wilson (noting co-witness L. H. Lee deceased) and W. H. Herring (relationship unspecified) swore to execution and the genuineness of Troy’s signature (proof addresses signature only, not body hand). Cumberland County’s 1935 probate copy (film 007639857 fr. 452–456) carries typed signatures, Susan G. Herring’s application naming Susan & Troy Marvin Herring, and misrenders witness Jesse E. Wilson as "Jesse E. Warren" on fr. 456.',
          confidence: 'verified'
        },
        {
          title: '1936–1946 Estate Administration & Oct. 31, 1946 Signed Family Settlement With Both Sons',
          text: 'Selected primary leaves from Sampson County estate packet 1007 (film 007397957) document the eleven-year settlement of Troy I. Herring’s estate by executrix Susan G. Herring: (1) Jan. 16, 1936 signed inventory (fr. 76–77, Book 14 p. 539) valuing the home site ("15 lots West and Broad St", $6,000), planing and cotton mill property, gin/fertilizer business, cutover timberland, shares, 1933 Chevrolet, and one old mule (manuscript addition below cotton mill adds $1,000); (2) Apr. 17, 1937 first annual account (fr. 78–79, Book 15 p. 113: $20,120.42 receipts, $17,254.70 disbursements, $1,868.76 commissions [payment not presumed], $996.96 balance); (3) Dec. 29, 1938 order renewing Troy’s First Citizens Bank notes at Roseboro & Clinton (fr. 157; separate unsigned time-extension form fr. 186 proves no granted extension); (4) Jan. 3, 1939 sworn interim account (fr. 158 & 185 p. 28) logging Oct. 1938 school board/bus fare outlays for Geddie; (5) Sept. 22, 1943 letter from attorney J. Abner Barker to Clerk F. C. Butler reporting Susan’s serious illness and noting only family members remained to be paid (fr. 156); and (6) Oct. 31, 1946 final account (fr. 154–155, 80, 153, numbered p. 74; book 9 p. 163 distinct from Will Book 9 p. 218) identifying "Troy M. Herring and Geddie Herring, the only children of the said Troy I. Herring and Susan G. Herring" and bearing handwritten ratifications signed "Troy M. Herring" and "Geddie Herring" to settle Susan’s $6,000 loan via real-estate division within 30 days (actual partition deeds remain to be located).',
          confidence: 'verified'
        },
        {
          title: '1935 Obituaries & Death Certificate Confirm Oct. 22, 1935 Death & Roseboro Career',
          text: 'Both the Oct. 23, 1935 Fayetteville Observer (p. 1) and Oct. 24, 1935 Raleigh News & Observer (p. 2) corroborate NC Death Certificate #110: Troy I. Herring, 52, died Oct. 22, 1935 at Memorial Hospital in Reidsville following a heart attack while visiting relatives, leaving widow, sons Troy Marvin & Rufus Geddie Herring, and five sisters (Mrs. J. Henry Highsmith, Vara, Eugenia, Mary Belle Herring of Raleigh, and Mrs. James B. Sloo of Memphis).',
          confidence: 'verified'
        },
        {
          title: 'White Lake Lumber Co. Litigation: Bell v. Danzer, 187 N.C. 224 (Feb. 20, 1924)',
          text: 'The North Carolina Supreme Court’s published decision in Charles W. Bell v. W. A. Danzer, Troy I. Herring, C. A. Trantum, Robert M. Rupp, White Lake Lumber Co., et al. (187 N.C. 224–233, 121 S.E. 448, filed Feb. 20, 1924 on appeal from March Term 1923 of Sampson Superior Court) documents Troy I. Herring as one of four promoters of White Lake Lumber Company in Sampson County. Page 225 reports a March 8, 1921 joint petition by Danzer and Herring to make White Lake a party defendant (judicial summary only — supplies no personal wording or signature); p. 228 records findings adverse to their fraud claim and a $17,500 recovery against the four promoters jointly (noting Exhibit A as March 18, 1918 vs. March 16 on pp. 225, 229, 232 — preserve both dates); and pp. 232–233 run interest from the contract date while vacating White Lake’s separate $5,000 judgment against Bell. Later Maryland litigation (Schindel v. Danzer, 161 Md. 384 at 386, Dec. 4, 1931 — company context only, Troy unnamed) recounts White Lake’s Sampson/Bladen holdings, two corporate mortgages, and 1927 trustee sale to Garland Hardwood Corp. (do not infer personal guaranty or Garland stock).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/paulina-herring-1912-memoriam.jpg',
          thumb: 'sources/thumbs/paulina-herring-1912-memoriam.jpg',
          title: 'Mrs. Pauline Herring Memorial & Roseboro Notes — Feb. 1, 1912 News Dispatch (Clinton, NC)',
          year: 1912,
          type: 'newspaper',
          citation: 'The News Dispatch (Clinton, NC), Thursday, February 1, 1912, p. 2 (DigitalNC)',
          notes: 'Proves Pauline Herring (d. Jan. 25, 1912, age 55, dau. of Joseph T. Westbrook) was widow of Rufus K. Herring and mother of Troy I. Herring, Rufus Herring (lumber business at Roseboro), Joseph, Katie, Pauline, Lucy, Eugenia, Vara, and Mary Bell.'
        },
        {
          file: 'sources/paulina-herring-1912-nc-admin.jpg',
          thumb: 'sources/thumbs/paulina-herring-1912-nc-admin.jpg',
          title: 'Troy I. Herring Administration of Estate of Paulina A. Herring — Feb. 7, 1912 Sampson Superior Court',
          year: 1912,
          type: 'probate',
          citation: 'Sampson County, NC Superior Court Administration Book, p. 118, Feb. 7, 1912 (Ancestry)',
          notes: 'Sworn application and $11,000 bond signed by Troy I. Herring as administrator of Paulina A. Herring ($5,500 estate), naming all nine heirs including Troy I. Herring and Rufus K. Herring Jr.'
        },
        {
          file: 'sources/troy-isaiah-herring-1924-bell-v-danzer.pdf',
          title: 'Bell v. Danzer, 187 N.C. 224 (Feb. 20, 1924) — White Lake Lumber Co. Promoter Troy I. Herring',
          year: 1924,
          type: 'vital',
          citation: 'North Carolina Reports, Vol. 187, pp. 224–233 (121 S.E. 448), filed Feb. 20, 1924 (Harvard Caselaw Access Project)',
          notes: 'Complete 10-page Supreme Court opinion naming Troy I. Herring as White Lake Lumber Co. promoter (Sampson appeal), reporting his Mar. 8, 1921 joint petition with W. A. Danzer (p. 225) and $17,500 recovery against four promoters (pp. 228, 232–233); judicial report only — no signature, family link, or resolved Exhibit A date (Mar. 16 vs. 18, 1918).'
        },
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
          notes: 'Corroborates brother Rufus K. Herring (d. Mar. 19, 1931 in San Francisco) alongside Troy I. Herring and the exact same five sisters.'
        },
        {
          file: 'sources/troy-isaiah-herring-1935-nc-death-cert.jpg',
          thumb: 'sources/thumbs/troy-isaiah-herring-1935-nc-death-cert.jpg',
          title: 'Troy Isaiah Herring — 1935 NC Certificate of Death',
          year: 1935,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Reidsville, Rockingham County (Oct. 22, 1935)',
          notes: 'The age supports an 1883 birth estimate; typed paternal initials "R-T. Herring" are resolved as a clerical error for Rufus K. Herring by the 1912 Paulina Herring memorial and Sampson estate papers.'
        },
        {
          file: 'sources/troy-isaiah-herring-1946-signed-settlement.jpg',
          thumb: 'sources/thumbs/troy-isaiah-herring-1946-signed-settlement.jpg',
          title: 'Signed Ratification by Troy M. & Geddie Herring of Susan G. Herring’s Final Account — Oct. 31, 1946',
          year: 1946,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Troy I. Herring Final Account & Family Agreement, film 007397957 fr. 154, Oct. 31, 1946 (Ancestry)',
          notes: 'Sworn final account identifying Troy M. Herring and Geddie Herring as the only children of Troy I. & Susan G. Herring, bearing handwritten signatures "Troy M. Herring" and "Geddie Herring" over typed names (without "Rufus," naval rank, or completed partition shares).'
        }
      ],
      chartNotes:
        'Parentage to Rufus King Herring I and Paulina A. Westbrook is proved by 1912–14 Sampson & Cumberland records (resolving "R-T. Herring" on Troy’s 1935 death cert). Full signature "Troy Isaiah Herring" on his Sept. 12, 1918 WWI draft card refutes NRHP SP0446’s "Isaac"/"Isaacs" & Oct. 23 errors. Bell v. Danzer, 187 N.C. 224–233 (Feb. 20, 1924, Sampson appeal) documents Troy I. Herring as one of four White Lake Lumber Co. promoters, citing his Mar. 8, 1921 joint petition with W. A. Danzer (judicial summary, no signature; preserve Exhibit A date conflict Mar. 16 vs. 18, 1918; cf. company-only lead Schindel v. Danzer, 161 Md. 384, 386 [1931], where Troy is unnamed). On Apr. 8, 1930 Roseboro census (ED 82-12 sheet 5A lines 35–39; see 1930 Enumerator Instructions paras. 191–195, 220–223), Troy I. (47, lumber manufacturer) appears with Susan (39), Troy M. (16), and Geddie (8, entered Son w/ erroneous F sex mark). Image review of his June 17, 1919 will (007640055 fr. 1059–1062, Book 9 p. 218; Wilson confirmed over Cumberland copy’s "Warren"; interlineation "Troy Marvin Herring" hand/date open) and selected Sampson estate packet 1007 leaves (007397957 fr. 76–80, 153–158, 185–186: 1936 inventory, 1937 first annual account, 1938 First Citizens bank-note renewal vs. unsigned extension form, 1939 Geddie school outlays, 1943 J. Abner Barker letter, and Oct. 31, 1946 final account/signed family ratification by Troy M. & Geddie Herring) document the full settlement; note 2004 Old Hollywood Cemetery Roseboro H index entries 97–98 (Troy Isaiah & Susan Geddie — index only) and NC HPO Roseboro Historic District SP0473 citing Dec. 31, 1925 Sampson Independent & 1922 Sanborn map (leads only).',
      nextLookups: [
        'Pull NC State Archives Supreme Court Original Cases File (series 672742, Spring Term 1924 Bell v. Danzer 187 NC 224) and Sampson Superior Court filings for Troy’s Mar. 8, 1921 petition, Exhibit A & verifications, plus Sampson/Bladen indexes for Aug. 6, 1918 White Lake deeds/mortgages; inspect unexamined Sampson estate frames 81–152 & 159–184 (film 007397957), trace Sampson Deed 949 p. 646 (July 17, 1979, 3.56a) back to the proposed Nov. 1946 real-estate partition and pre-June 1919 A. M. Butler deed, locate original First Citizens Bank notes for Troy’s signatures, and check the Dec. 31, 1925 Sampson Independent & 1922 Sanborn map.'
      ],
      sources: [
        { label: 'The News Dispatch (Clinton, NC) — Mrs. Pauline Herring Memorial (Feb. 1, 1912, p. 2 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068085/1912-02-01/ed-1/seq-2.pdf' },
        { label: 'Sampson County Superior Court — Administration of Paulina A. Herring Estate (Feb. 7, 1912, p. 118 via Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/004779648_00173' },
        { label: 'Cumberland County Marriage License & Return — Troy I. Herring & Susan M. Geddie (Sept. 17–18, 1912, file #9187, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_329784-00516' },
        { label: 'Cumberland County Brides’ Marriage Register p. 47 — Geddie Files #9187 (1912) & #17570 (1917) (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_329801-00176' },
        { label: 'Cumberland County Marriage Return — B. P. Sandlin & Neta Geddie (Witness Troy I. Herring, Mar. 12, 1917, file #17570, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_329785-01043' },
        { label: 'WWI Draft Registration Card — Troy Isaiah Herring (Signed Sept. 12, 1918, Sampson Co., NC, film 005152208 fr. 2591, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/6482/images/005152208_02591' },
        { label: 'Sampson County Original Wills — Troy I. Herring Signed Will (June 17, 1919, Book 9 p. 218, film 007640055 fr. 1059, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640055_01059' },
        { label: 'NC Supreme Court — Bell v. Danzer, 187 N.C. 224–233 (Feb. 20, 1924, White Lake Lumber Co. Promoter Troy I. Herring, CAP)', url: 'https://static.case.law/nc/187/case-pdfs/0224-01.pdf' },
        { label: 'Maryland Court of Appeals — Schindel v. Danzer, 161 Md. 384, 386 (Dec. 4, 1931 — White Lake Lumber Co. Context Lead Only, CAP)', url: 'https://static.case.law/md/161/case-pdfs/0384-01.pdf#page=3' },
        { label: '1930 U.S. Census — Roseboro Town, Sampson Co., NC (ED 82-12, Sheet 5A, Lines 35–39: Troy I., Susan, Troy M. & Geddie Herring, Internet Archive)', url: 'https://archive.org/download/15thcensus1720unit/page/n446/scale/4.jpg' },
        { label: '1930 U.S. Census Enumerator Instructions — Occupations & Class of Worker (pp. 22–23, 32–39 — Code Guide Lead, Census.gov)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1930instructions.pdf#page=17' },
        { label: 'NC Historic Preservation Office SP0473 — Downtown Roseboro Historic District (1925 Lumber Mill Citation Lead Only)', url: 'https://www.hpo.nc.gov/nr-nominations//SP0473/open#page=15' },
        { label: 'Sampson County Superior Court — Witness Testimony & Signature Proof for Troy I. Herring (Oct. 30, 1935, fr. 1062, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640055_01062' },
        { label: 'Cumberland County Probate — Susan G. Herring Application & Typed Copy of Sampson Probate (Oct. 30, 1935, fr. 455, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007639857_00455' },
        { label: 'Sampson County Estate Papers — Troy I. Herring Signed Inventory (Jan. 16, 1936, Book 14 p. 539, film 007397957 fr. 76–77, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007397957_00076' },
        { label: 'Sampson County Estate Papers — Troy I. Herring First Annual Account (Apr. 17, 1937, Book 15 p. 113, film 007397957 fr. 78–79, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007397957_00078' },
        { label: 'Sampson County Estate Papers — First Citizens Bank Renewal Order & Unsigned Extension Form (Dec. 29, 1938, film 007397957 fr. 157 & 186, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007397957_00157' },
        { label: 'Sampson County Estate Papers — Interim Account With Oct. 1938 Geddie School/Board Outlays (Jan. 3, 1939, film 007397957 fr. 158 & 185, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007397957_00158' },
        { label: 'Sampson County Estate Papers — Attorney J. Abner Barker Letter to Clerk F. C. Butler (Sept. 22, 1943, film 007397957 fr. 156, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007397957_00156' },
        { label: 'Sampson County Estate Papers — Final Account & Signed Family Ratification by Troy M. & Geddie Herring (Oct. 31, 1946, film 007397957 fr. 154–155, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007397957_00154' },
        { label: 'The Fayetteville Observer — Troy I. Herring Obituary (Oct. 23, 1935, p. 1)', url: 'https://www.newspapers.com/image/1387887424/' },
        { label: 'The News & Observer — Troy I. Herring Obituary (Oct. 24, 1935, p. 2)', url: 'https://www.newspapers.com/image/651300710/' },
        { label: 'The Fayetteville Observer — Brother R. K. Herring Obituary (Mar. 28, 1931, p. 2)', url: 'https://www.newspapers.com/image/1389252312/' },
        { label: 'Cemetery Census — Old Hollywood Cemetery, Roseboro (2004 Survey H Index Entries 97–98: Troy Isaiah & Susan Geddie — Index Only)', url: 'https://cemeterycensus.com/nc/samp/cem723h.htm' },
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
          title: 'Signed July 6, 1911 Will (Marion Estate Roll 2750, Proved Aug. 7, 1911)',
          text: 'Marion County Probate Court Estate Roll 2750 (film 004753372, images 487–493; Ancestry index 265674 misreads "Fred" and misdates probate to July 6) preserves his signed original will dated July 6, 1911 ("Ferd D. Bryant [L.S.]", witnessed by A. M. Lewis, W. R. James & A. H. Buchan; admitted to probate in common form August 7, 1911 before Judge P. B. Hamer on Buchan’s oath, issuing letters testamentary to daughter Mrs. Eva B. Stackhouse). Item 1 leaves all real, personal, and mixed property and choses in action to "my beloved daughter, Mrs. Eva B. Stackhouse," and Item 2 appoints her sole executrix without bond, directing interment "in the simplest Christian-like manner without display or ceremony of any kind beyond the simple church service." Caveats: body handwriting is unauthenticated; the will names neither parents, wife, nor son Fred M. Bryant — do NOT treat sole-beneficiary wording as proof Eva was an only child or of estrangement, and do NOT use this will to prove Stephen D. Bryant’s paternity.',
          confidence: 'verified'
        },
        {
          title: 'July 18, 1911 Columbia State Obituary Locks Attorney Career & Children',
          text: 'The July 18, 1911 State ("Deaths in South Carolina — Fred D. Bryant", p. 3) confirms he died July 17, 1911 at 6:45 p.m. at his daughter’s home in Mullins after falling ill at the seashore four weeks earlier, age 63, after 40 years practicing law in South Carolina; names children Mrs. G. B. Stackhouse of Mullins and Fred M. Bryant [printed "of Lenoir, Ga."] with burial in Marion cemetery.',
          confidence: 'verified'
        },
        {
          title: '1880 Marion Household & Sellers’ 1902 History Citation',
          text: 'The June 7, 1880 Marion census (p. 13, lines 28–30) enumerates lawyer Ferd. D. Bryant (31), M. Glennie (19, born N.C., mother born Washington, D.C.), and infant Fred Morse (6/12). W. W. Sellers’ 1902 History of Marion County (p. 198) cites "F. D. Bryant, Esq., of the Marion bar" while qualifying his account of earlier generations.',
          confidence: 'verified'
        },
        {
          title: 'South Carolina Supreme Court Practice (1893–1908), 1897 Congressional Bid & 1904 Pension Commissioner',
          text: 'Fifteen primary South Carolina Reports (1893–1908) document Ferd. / Fred. D. Bryant’s Marion and Horry appellate practice — including sworn courtroom testimony quoted verbatim in Battle v. Cape Fear Lumber Co. (80 S.C. 273, 275, May 9, 1908, from the fall 1906 Horry trial; linked to 72 S.C. 322) on the pinhole uniting detached survey plats, and W. F. Stackhouse’s affidavit in Sellers v. Home Fertilizer Chemical Works (76 S.C. 343–344, 1907) recounting Marion attorney Ferd D. Bryant’s March 9, 1906 telephone call and office service. Additional primary Supreme Court appearances span 38 S.C. 263 (1893), 39 S.C. 14 (1893), 41 S.C. 74 (1894), 49 S.C. 41 & 54 S.C. 208 (Ex parte Worley, 1897/1899), 54 S.C. 98 (Privett v. R.R., 1899 — client Mary E. Privett is distinct from Mary Glenn), 54 S.C. 378 (Gregg v. McMillan, 1899, opposite executors S. E. & M. I. McMillan), 55 S.C. 303 (1899), 57 S.C. 193 & 64 S.C. 571 (Lewis v. Hinson, 1900/1902), 76 S.C. 207 (1907), and 76 S.C. 561 (Exchange Bank v. McMillan, 1907). In 1897 he ran for Congress in SC’s Sixth District (July 7, 1897 Manning Times printing his formal card and quoting the Marion Star; Aug. 20, 1897 Florence Daily Times placing him campaigning with D. W. McLaurin at Capt. Peter Laughlin’s), and on Dec. 29, 1904 The People listed his appointment as a Marion County Pension Commissioner (an administrative office, not a pension award).',
          confidence: 'verified'
        },
        {
          title: '1876 Horry Convention Letter & Minutes, 1897 Congressional Dialogue & Provisional 20th NC / Elmira POW Lead',
          text: 'Contemporary Horry and Williamsburg press expands his early law and political voice: Feb. 5, 1876 Horry News business cards (p. 4) advertise Marion attorney & surveyor Ferd D. Bryant; on Aug. 12, 1876 (p. 3, col. 2) he published a signed letter ("Ferd. D. Bryant") explaining his delayed report while preparing State Convention credentials and letters, followed by County Democratic Convention minutes naming him & John R. Cooper secretaries (paired with Sept. 9, 1876 p. 2 joint minutes — distinct from L. D. Bryan; collective resolutions do not prove individual composition), and Dec. 23, 1876 p. 3 identifies him as carrier of Horry election returns to Columbia (compare Jan. 20, 1877 p. 2 partisan lead printing "Ferd D. Bryan"). In his 1897 Sixth District congressional race, The County Record prints an earlier card and profile attributing to Col. Thomas F. Toon the "beardless boy, the dauntless hero" accolade and reporting 1873 bar admission & 20th NC service (July 8, 1897, p. 4) plus a lively July 22, 1897 (p. 1, cols. 3–4) reported speech & back-and-forth with D. W. McLaurin (rebutting an 1890 ticket charge) and J. E. Ellerbe (reporter’s account, not a verbatim transcript); May 8, 1902 Horry Herald p. 2 notes him speaking at a Galivants picnic. PROVISIONAL 20TH NC / ELMIRA LEAD (do NOT merge with civil biography without Fair Bluff household/guardianship proof): Gen. Thomas F. Toon’s 1901 regimental sketch (Clark II p. 125) thanks "Fred D. Bryan" of Marion, SC; Moore’s 1882 Roster II p. 153 lists Pvt. F. D. Bryant, Co. D, 20th NC, Columbus Co.; and NARA M270 roll 270 (NAID 93482978, 16 images + Fred D. Bryant cross-ref. 0863) & M598 POW registers (Point Lookout r113 p. 50 / r120 img. 62; Elmira r67 A.R. 6 p. 34 #7696; r66 OCGP p. 27 B 595; r68 morning reports) trace Pvt. Ferdinand D. / Fred D. Bryant (age 15, Columbus Guards No. 4, Camp Wyatt Mar. 6 / Apr. 6, 1862, captured Spotsylvania May 12, 1864, Elmira prisoner #7696 on the same Register 2 p. 206 opening as J. B. Herring #7705 — no acquaintance inferred! — released June 19, 1865, Fair Bluff, NC, 5 ft. 7 in., Roll 64 sheet 9).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/stephen-bryant-1850-census.jpg',
          thumb: 'sources/thumbs/stephen-bryant-1850-census.jpg',
          title: 'Stephen D. & Martha Bryant With James & "Firdinand" (3) — 1850 U.S. Census (Marion, SC)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Marion District, South Carolina, p. 139 / stamped 70 (NARA M432 roll 856)',
          notes: 'Dwelling 1038, family 1043, lines 1–6: Stephen D. Bryant (32, farmer, Marion), Martha (29), Sarah (6), James (4), Firdinand (3), and Mary (2). Strong household match, though 1850 schedules lack relationship columns and middle names.'
        },
        {
          file: 'sources/ferdinand-davis-bryant-1874-observer-debut.jpg',
          thumb: 'sources/thumbs/ferdinand-davis-bryant-1874-observer-debut.jpg',
          title: 'The Marion Observer Vol. 1 No. 1 (Publisher Ferd D. Bryant) — Jan. 29, 1874 Camden Journal',
          year: 1874,
          type: 'newspaper',
          citation: 'The Camden Journal (Camden, SC), Thursday, January 29, 1874, p. 3, col. 2 (South Carolina Historic Newspapers)',
          notes: 'Contemporary review acknowledging Vol. 1, No. 1 of The Marion Observer, published by Mr. Ferd D. Bryant at Marion C.H. as successor to Sidney E. McMillan’s Marion Crescent (platform summarized by Camden editor; no issue date or signed editorial by Bryant).'
        },
        {
          file: 'sources/ferdinand-davis-bryant-1876-letter.jpg',
          thumb: 'sources/thumbs/ferdinand-davis-bryant-1876-letter.jpg',
          title: 'Signed Letter to the Editor ("Ferd. D. Bryant") & Horry Convention Minutes — Aug. 12, 1876 Horry Weekly News',
          year: 1876,
          type: 'newspaper',
          citation: 'The Horry Weekly News / Horry News (Conwayboro, SC), Saturday, August 12, 1876, p. 3 / seq. 3, col. 2 (South Carolina Historic Newspapers)',
          notes: 'Col. 2 top prints a signed letter ("Ferd. D. Bryant") explaining his delayed report while preparing State Convention credentials & letters, followed by County Democratic Convention minutes naming him & J. R. Cooper secretaries (collective resolutions not attributed individually; typeset signature, no autograph).'
        },
        {
          file: 'sources/ferdinand-bryant-1897-manning-congress.jpg',
          thumb: 'sources/thumbs/ferdinand-bryant-1897-manning-congress.jpg',
          title: 'Ferd D. Bryant Congressional Card & Marion Star Tribute — July 7, 1897 Manning Times',
          year: 1897,
          type: 'newspaper',
          citation: 'The Manning Times (Manning, SC), Wednesday, July 7, 1897, p. 1 / seq. 2 (South Carolina Historic Newspapers)',
          notes: 'Prints Ferd D. Bryant’s Sixth District Democratic congressional candidate card (col. 5) and reprints a Marion Star assessment describing his speaking reputation and Confederate service (military claim requires independent service-record verification).'
        },
        {
          file: 'sources/ferdinand-davis-bryant-1897-campaign-dialogue.jpg',
          thumb: 'sources/thumbs/ferdinand-davis-bryant-1897-campaign-dialogue.jpg',
          title: 'Sixth District Congressional Campaign Speech & Dialogue (Ferd D. Bryant) — July 22, 1897 County Record',
          year: 1897,
          type: 'newspaper',
          citation: 'The County Record (Kingstree, SC), Thursday, July 22, 1897, p. 1 / seq. 1, cols. 3–4 (South Carolina Historic Newspapers)',
          notes: 'Reports Marion attorney Ferd D. Bryant’s Kingstree courthouse speech on silver/tariffs plus sharp reported exchanges rebutting D. W. McLaurin’s 1890 ticket charge and clarifying remarks to J. E. Ellerbe (reporter’s account, not a verbatim transcript; distinguish allegations from proven conduct).'
        },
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
          file: 'sources/ferdinand-bryant-1907-sellers-76sc343.pdf',
          title: 'Sellers v. Home Fertilizer Chemical Works, 76 S.C. 343 (1907) — Marion Attorney Ferd D. Bryant',
          year: 1907,
          type: 'vital',
          citation: 'South Carolina Reports, Vol. 76, pp. 343–345, opinion Mar. 19, 1907 (Caselaw Access Project)',
          notes: 'Lists Ferd D. Bryant contra (p. 343) and prints W. F. Stackhouse’s affidavit (p. 344) describing Marion attorney Ferd D. Bryant’s Mar. 9, 1906 telephone inquiry and office service (Stackhouse’s account, not Bryant’s own wording).'
        },
        {
          file: 'sources/ferdinand-bryant-1908-battle-80sc273.pdf',
          title: 'Battle v. Cape Fear Lumber Co., 80 S.C. 273 (1908) — Sworn Testimony of F. D. Bryant (p. 275)',
          year: 1908,
          type: 'vital',
          citation: 'South Carolina Reports, Vol. 80, pp. 273–277, opinion May 9, 1908 (Caselaw Access Project)',
          notes: 'Quotes plaintiff’s attorney Mr. F. D. Bryant’s sworn Horry Fall 1906 trial testimony verbatim (p. 275) explaining how the pinhole through the Secretary of State’s certificate and survey plats proved they had arrived pinned together (linked to Ferd. D. Bryant in 72 S.C. 322).'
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
          file: 'sources/ferdinand-davis-bryant-1911-signed-will.jpg',
          thumb: 'sources/thumbs/ferdinand-davis-bryant-1911-signed-will.jpg',
          title: 'Ferd D. Bryant Last Will & Testament (Marion Estate Roll 2750) — July 6 / Aug. 7, 1911',
          year: 1911,
          type: 'probate',
          citation: 'Marion County, SC Probate Court, Estate Roll 2750, film 004753372 fr. 490 (executed July 6, proved Aug. 7, 1911, Ancestry 9080)',
          notes: 'First leaf of signed original will leaving all property to beloved daughter Mrs. Eva B. Stackhouse, naming her sole executrix without bond, and requesting burial in the simplest Christian-like manner (leaf 2 fr. 491 signed "Ferd D. Bryant [L.S.]"; Ancestry index misreads "Fred" & July 6 probate).'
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
        'Signed July 6, 1911 Marion will (Estate Roll 2750, film 004753372 fr. 487–493; proved Aug. 7, 1911; naming sole beneficiary/executrix Mrs. Eva B. Stackhouse without naming parents, wife, or son — do NOT infer estrangement or Stephen’s paternity) and July 18, 1911 State obituary lock the 40-year Marion attorney directly to son Fred M. Bryant and daughter Mrs. G. B. Stackhouse. Additional primary SC press & 15 SC Supreme Court reports (1893–1908) document his career as Marion Observer publisher/editor, surveyor, Masonic District Deputy, and Horry/Marion trial counsel: Jan. 29, 1874 Camden Journal p. 3 (Vol. 1 No. 1 of Marion Observer, publisher Ferd D. Bryant, successor to Marion Crescent — distinct from 1904–09 title sn93067789); May 19, 1874 Horry Weekly News p. 3 (May 15 Conwayboro Sunday school closing address by "Mr. Ferd Bryan, Editor of the Marion Observer" — no speech text); Feb. 5, 1876 Horry News p. 4 (attorney & surveyor cards); Aug. 12, 1876 p. 3 (signed letter "Ferd. D. Bryant" & Horry Convention minutes with J. R. Cooper — collective resolutions/Hamburg remarks not individually attributed) & Sept. 9, 1876 p. 2 (joint secretary minutes; L. D. Bryan distinct); Dec. 23, 1876 p. 3 (carrier of Horry election returns to Columbia; compare Jan. 20, 1877 p. 2 partisan "Ferd D. Bryan" lead); 1893 & 1900 Horry Herald Privett visit notices naming Mrs. F. D. / Ferd D. Bryant of Marion; Dec. 16, 1896 Abbeville Press and Banner p. 11 (17th Masonic District Deputy; Jan. 5, 1898 Lexington Dispatch p. 1 "Fred D. Bryant" repeats Dec. 29, 1897 Fairfield dispatch, not independent); July 8 & 22, 1897 County Record (earlier card, 1873 bar / 20th NC / Toon "beardless boy" profile & Kingstree campaign dialogue with McLaurin/Ellerbe); May 8, 1902 Horry Herald p. 2 (Galivants bridge picnic speaker; no text); July 21, 1904 Horry Herald p. 3 (Finklea schoolhouse hearing counsel F. D. Bryant & H. H. Woodward; client allocation unstated); June 2, 1910 Horry Herald p. 1 (May Term Common Pleas William Page v. Holliday executors, $156 verdict; col. 5 notes Ferd D. Bryant visited below separate L. D. Bryan); plus 1888 Manning Times, 1897 Sixth District congressional notices, 1904 Pension Commissioner, and Oct. 6, 1910 Dillon Herald. PROVISIONAL 20TH NC / ELMIRA MILITARY LEAD (cite-only — civil identification with Marion attorney remains open pending Fair Bluff household/guardianship records & Roll 64 sheet 9 original oath): Moore’s 1882 Roster II p. 153 (Co. D, 20th NC — image reads "D" despite OCR "B"; F. D. Bryant, Mar. 6, 1862, Columbus Co., pr. May 12, 1864), Toon in Clark II p. 125 (Apr. 9, 1901 thanking "Fred D. Bryan" of Marion SC — two name variants, no reply found), complete 16-image NARA M270 roll 270 file (NAID 93482978, images 0847–0862 + Fred D. Bryant cross-ref. 0863: Columbus Guards No. 4, age 15, Camp Wyatt Mar. 6 vs. Apr. 6, 1862 conflict, Spotsylvania capture May 12, 1864, Roll of Honor [not an award], Elmira Register 2 p. 206, June 19, 1865 Fair Bluff NC release oath abstract, 5 ft. 7 in.), and NARA M598 POW registers (Point Lookout r113 p. 50 & r120 img. 62; Elmira A.R. 6 r67 p. 34 #7696; OCGP r66 p. 27 B 595; r68 morning reports — shares Register 2 p. 206 opening with J. B. Herring #7705; NO acquaintance inferred!). Caveated 1874 editorial leads (cited only — no original Observer issue, quotation, or personal authorship proved): Aug. 5, 1874 Columbia Daily Phoenix p. 2 (racially hostile Wilmington Journal reprint naming editor "Fred. D. Bryant" in an alleged encounter over Commissioner Bill Hayne) and Oct. 22, 1874 Anderson Intelligencer p. 1 ("The Tax Union" credited to the Marion Observer with explicit racial rhetoric — unsigned, do NOT attribute to Bryant without further evidence). Note collateral Horry leads (all cited only — probable brother J. C. Bryant of Loris, initials unexpanded, not proof of Ferdinand’s parents): M841 r115 fr. 570; 1900 Soundex B653 & 1900 Green Sea ED 63 s17A (James C. b. Mar. 1842 [conflicts w/ Mar. 8, 1843 on 1916 death cert], Nancy June 1842, son Simpk[i]ns D. May 1870 [younger than 1870 Stephen household]); and 1909–19 Horry Herald notices (June 3–July 1, 1909 dispensary exchange signed in type "J C Bryant" — CRITICAL July 1 "A Correction" restores that the divorce-court jibe targeted Junius, so NO personal divorce may be inferred!; Bank of Loris VP/director 1909–11 w/ P. C. Prince & Dan W. Hardwick; Feb. 1, 1917 store stock sale; June 12, 1919 summons J. C. Bryant Co. v. Hickman naming executors Hardwick, S. D. Bryant & D. F. McGougan); plus initials-only 1886/1887 SC Supreme Court leads and two 1867–68 Reconstruction voter-registration leads (1868 Campbell’s Bridge p. 433 "Stephen Bryant" / "F. D. Bryant" — note Sept. 1849 birth conflicts with Form 2 age-21 statement; Aug. 1, 1867 General Orders No. 65 Form 2 p. 53). The 1850 Marion census ("Firdinand," 3) strongly supports Stephen D. Bryant & Martha Price as parents, while direct probate/vital proof independently of James’s 1916 death cert remains open.',
      nextLookups: [
        'Seek Elmira signed oath Roll 64 sheet 9, Fair Bluff / Columbus Co. 1860–65 household & guardianship records, and Thomas F. Toon / Walter Clark correspondence to test bridging the Co. D 20th NC soldier to the Marion attorney; check Stephen D. Bryant’s 1892 estate distributions / heir conveyances and J. C. Bryant’s 1916 will/depositions (J. C. Bryant Co. v. Hickman) to lock paternity/kinship independently, Dec. 1876 congressional committee proceedings for Walsh / Horry returns receipt, surviving 1867–68 Second Military District Form 2 voter-oath books, 1874–75 Marion Observer (LCCN sn92065579) issues & 1897 SC Grand Lodge District 17 report, Horry May 1910 Common Pleas / 1904 Finklea minutes, and film 004753370 fr. 4 & 232.'
      ],
      sources: [
        { label: 'Marion County, SC Probate Court — Estate Roll 2750, Signed Will of Ferd D. Bryant (July 6 / Aug. 7, 1911, film 004753372 fr. 490, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9080/images/004753372_00490' },
        { label: '1850 U.S. Census — Marion District, SC (Stephen D., Martha, James & Firdinand Bryant, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n142.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Service Jacket: Ferdinand D. Bryant (NAID 93482978 img. 0847 — Provisional Military Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0847.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Muster-In & Descriptive Roll (Columbus Guards No. 4, Age 15, img. 0848 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0848.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Apr.–Oct. 1862 Muster (Camp Wyatt, Apr. 6, 1862, img. 0849 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0849.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Jan.–Feb. 1863 Muster (Present, img. 0850 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0850.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Mar.–Apr. 1863 Muster (Present, img. 0851 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0851.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC May–June 1863 Muster (Mar. 6, Present, img. 0852 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0852.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Jan. 1864 Roll to Oct. 1, 1863 ("Fred D. Bryant", Age 15, S. Car., img. 0853 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0853.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC June–Oct. 1863 Muster (Mar. 6, 1862, Present, img. 0854 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0854.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Apr. 1, 1864 Muster (Absent With Leave, img. 0855 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0855.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Apr.–Aug. 1864 Muster (Prisoner May 12, 1864, img. 0856 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0856.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Sept.–Oct. 1864 Muster (Prisoner May 12, 1864, img. 0857 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0857.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Roll of Honor Card (Age 15, img. 0858 — Provisional Lead; Title Is Not an Award)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0858.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Aug.–Dec. 1864 Muster (Prisoner May 12, 1864, img. 0859 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0859.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Point Lookout POW Roll Abstract (img. 0860 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0860.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Elmira POW Roll Abstract (Register 2 p. 206, Released June 19, 1865, img. 0861 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0861.jpg' },
        { label: 'NARA M270 Roll 270 — Co. D, 20th NC Elmira Oath Abstract (June 19, 1865, Fair Bluff NC, 5 ft. 7 in., Roll 64 Sheet 9, img. 0862 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0862.jpg' },
        { label: 'NARA M270 Roll 270 — Cross-Reference Slip Filing Fred D. Bryant With Ferdinand D. Bryant (NAID 93482995 img. 0863 — Provisional Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0270/M270_0270/images/0863.jpg' },
        { label: 'NARA M598 Roll 113 — Point Lookout Register p. 50 (20th NC Co. D Bryant, Transferred Aug. 10, 1864 — Provisional Lead, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0113unit/selectedrecordso0113unit.pdf#page=89' },
        { label: 'NARA M598 Roll 120 — Point Lookout Roll Transferred to Elmira (Aug. 10, 1864, 20th NC Co. D — Provisional Lead, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0120unit/selectedrecordso0120unit.pdf#page=62' },
        { label: 'NARA M598 Roll 67 (Vol. 222) — Elmira Register A.R. 6 p. 34 (F. D. Bryant #7696, Co. D 20th NC, Released June 19, 1865 — Provisional Lead, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0067unit/selectedrecordso0067unit.pdf#page=56' },
        { label: 'NARA M598 Roll 66 (Vol. 221) — Elmira O.C.G.P. Register p. 27, B 595 (Co. D 20th NC, Released June 19, 1865 — Provisional Lead, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0066unit/selectedrecordso0066unit.pdf#page=63' },
        { label: 'NARA M598 Roll 68 (Vol. 226) — Elmira Camp Morning Reports, June 19–July 1, 1865 (Aggregate Release Context Lead, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0068unit/selectedrecordso0068unit.pdf#page=441' },
        { label: 'John W. Moore, Roster of NC Troops in the War Between the States, Vol. II (1882), p. 153 — Co. D 20th NC Private F. D. Bryant (Index Only, Internet Archive)', url: 'https://archive.org/download/rosterofnorthcar02nort/rosterofnorthcar02nort.pdf#page=163' },
        { label: 'Thos. F. Toon, "Twentieth Regiment" in Walter Clark, Histories of NC Regiments, Vol. II (1901), pp. 124–125 ("Fred D. Bryan", Marion SC — Lead, Internet Archive)', url: 'https://archive.org/download/cu31924092908544/cu31924092908544.pdf#page=157' },
        { label: 'SC Abstract of Voter Registrations, 1868 — Campbell’s Bridge, Marion Co., p. 433 (Stephen & F. D. Bryant Clerk Abstract Lead Only, USC Digital)', url: 'https://digital.tcl.sc.edu/iiif/2/voterreg:1644/full/full/0/default.jpg' },
        { label: 'Second Military District General Orders No. 65 & Form 2 Voter Oath (Aug. 1, 1867, Serial Set 1346 pp. 50–53 — Context Lead, GovInfo)', url: 'https://www.govinfo.gov/content/pkg/SERIALSET-01346_00_00-032-0342-0000/pdf/SERIALSET-01346_00_00-032-0342-0000.pdf#page=50' },
        { label: 'The Camden Journal — The Marion Observer Vol. 1 No. 1, Publisher Ferd D. Bryant (Jan. 29, 1874, p. 3, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn86053067/1874-01-29/ed-1/seq-3.pdf' },
        { label: 'Horry Weekly News — Conwayboro Sunday School Celebration Address by Marion Observer Editor Ferd Bryan (May 19, 1874, p. 3, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026893/1874-05-19/ed-1/seq-3.pdf' },
        { label: 'The Daily Phoenix (Columbia, SC) — "Outrage at Marion" Reprinting Wilmington Journal Naming Editor Fred. D. Bryant (Aug. 5, 1874, p. 2 — Unverified Allegation Lead, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn84027008/1874-08-05/ed-1/seq-2.pdf' },
        { label: 'The Anderson Intelligencer — "The Tax Union" Credited to Marion Observer (Oct. 22, 1874, p. 1 — Unsigned Editorial Lead Only, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026965/1874-10-22/ed-1/seq-1.pdf' },
        { label: 'Horry News — Professional & Business Cards: Ferd D. Bryant, Marion Attorney & Surveyor (Feb. 5, 1876, p. 4, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026893/1876-02-05/ed-1/seq-4.pdf' },
        { label: 'Horry Weekly News — Signed Letter "Ferd. D. Bryant" & County Democratic Convention Minutes (Aug. 12, 1876, p. 3, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026893/1876-08-12/ed-1/seq-3.pdf' },
        { label: 'Horry News — Horry Democratic Nominating Convention Joint Minutes by Cooper & Ferd D. Bryant (Sept. 9, 1876, p. 2, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026893/1876-09-09/ed-1/seq-2.pdf' },
        { label: 'Horry News — Horry Election Returns Carried to Columbia by Ferd D. Bryant (Dec. 23, 1876, p. 3, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026893/1876-12-23/ed-1/seq-3.pdf' },
        { label: 'Horry News — Partisan Election Messenger Account Naming "Ferd D. Bryan" (Jan. 20, 1877, p. 2 — Surname-Variant Lead, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026893/1877-01-20/ed-1/seq-2.pdf' },
        { label: 'NARA M841 Roll 115 — Horry County p. 163 (Powellville Jas. C. Bryant May 9, 1881 — Collateral Lead Only)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M841-AppointmentsofPostmasters/30439_065500/30439_065500-00570.jpg' },
        { label: 'The Manning Times — "Dirty Election Work in Marion" (F. D. Bryant & Gen. Harllee Argument, Feb. 1, 1888, p. 2)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063760/1888-02-01/ed-1/seq-2.pdf' },
        { label: 'The Horry Herald — Mrs. F. D. Bryant of Marion Visiting Parents Mr. & Mrs. W. H. Privett (Jan. 5, 1893, p. 3, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1893-01-05/ed-1/seq-3.pdf' },
        { label: 'The Abbeville Press and Banner — SC Masons 17th District Deputy Grand Master F. D. Bryant (Dec. 16, 1896, p. 11, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026853/1896-12-16/ed-1/seq-11.pdf' },
        { label: 'The Manning Times — Ferd D. Bryant for Congress & Marion Star Quote (July 7, 1897, seq. 2)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063760/1897-07-07/ed-1/seq-2/' },
        { label: 'The County Record — Congressional Card & Profile Attributing 20th NC / Toon Tribute to Ferd D. Bryant (July 8, 1897, p. 4, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067841/1897-07-08/ed-1/seq-4.pdf' },
        { label: 'The County Record — Sixth District Candidate Pledges Filed (F. D. Bryant, July 15, 1897, p. 3)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067841/1897-07-15/ed-1/seq-3.pdf' },
        { label: 'The County Record — Sixth District Congressional Campaign Meeting Speech & Exchanges With McLaurin & Ellerbe (July 22, 1897, p. 1, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067841/1897-07-22/ed-1/seq-1.pdf' },
        { label: 'The Florence Daily Times — Congressional Candidates Ferd D. Bryant & D. W. McLaurin (Aug. 20, 1897, seq. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063771/1897-08-20/ed-1/seq-1/' },
        { label: 'The Lexington Dispatch — 17th Masonic District Deputy List Printing "Fred D. Bryant" (Jan. 5, 1898, p. 1 — Variant Dispatch Lead, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026907/1898-01-05/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Mrs. Ferd D. Bryant of Marion Visits Her Mother Mrs. Privett (Aug. 2, 1900, p. 3, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1900-08-02/ed-1/seq-3.pdf' },
        { label: 'The Horry Herald — "Plenty at Galivants" Road & Bridge Picnic Speaker Ferd D. Bryant (May 8, 1902, p. 2, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1902-05-08/ed-1/seq-2.pdf' },
        { label: 'The Horry Herald — Trial at Finklea Schoolhouse Naming Counsel F. D. Bryant (July 21, 1904, p. 3, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1904-07-21/ed-1/seq-3.pdf' },
        { label: 'The People — Marion County Pension Commissioner Appointment, Ferd. D. Bryant (Dec. 29, 1904, seq. 1)', url: 'https://historicnewspapers.sc.edu/lccn/sn92065554/1904-12-29/ed-1/seq-1/' },
        { label: 'The Horry Herald — William Page v. Holliday Executors Counsel F. D. Bryant (June 2, 1910, p. 1, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1910-06-02/ed-1/seq-1.pdf' },
        { label: 'The Dillon Herald — Civil Calendar Bethea v. Allen (F. D. Bryant & K. C. Sidbury, Oct. 6, 1910, p. 2)', url: 'https://historicnewspapers.sc.edu/lccn/sn86063774/1910-10-06/ed-1/seq-2.pdf' },
        { label: '1900 U.S. Census Soundex B653 — James C. Bryant, Green Sea (NARA T1070 r17 n1668 — Collateral Index Lead)', url: 'https://archive.org/download/soundex1900sc017/page/n1668.jpg' },
        { label: '1900 U.S. Census — Green Sea, Horry Co., SC, ED 63 Sheet 17A (James C. & Nancy Bryant, b. Mar. 1842 — Collateral Lead)', url: 'https://archive.org/download/12thcensusofpopu1531unit/page/n899.jpg' },
        { label: 'The Horry Herald — Bank of Loris Elects VP & Director J. C. Bryant (Jan. 14, 1909, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-01-14/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "Prohibition vs Dispensary" Signed Junius (June 3, 1909, p. 1 — Dispensary Debate Context Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-03/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Letter Signed J C Bryant of Loris Asking Junius’s Name (June 10, 1909, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-10/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "Mandamus Refused" by Junius to J. C. Bryant (June 17, 1909, p. 1 — Debate Context Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-17/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "Mr Bryant Replies" on Prohibition (June 24, 1909, p. 1 — Misprint Corrected July 1; Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-24/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "A Correction" (No Personal Divorce) & Bank of Loris Return (July 1, 1909, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-07-01/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Bank of Loris Statement Attested by Director J. C. Bryant (July 14, 1910, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1910-07-14/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Bank of Loris Statement Listing Director J C Bryant (Dec. 14, 1911, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1911-12-14/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — J. C. Bryant Company Stock-in-Trade Sale (Feb. 1, 1917, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1917-02-01/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — J. C. Bryant Company v. Hickman Summons Naming Executors (June 12, 1919, p. 7 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1919-06-12/ed-1/seq-7.pdf' },
        { label: 'SC Supreme Court — Battle v. Cape Fear Lumber Co., 80 S.C. 273 (1908, p. 275 sworn testimony, CAP)', url: 'https://static.case.law/sc/80/case-pdfs/0273-01.pdf#page=3' },
        { label: 'SC Supreme Court — Sellers v. Home Fertilizer Chemical Works, 76 S.C. 343 (1907, p. 344, CAP)', url: 'https://static.case.law/sc/76/case-pdfs/0343-01.pdf#page=2' },
        { label: 'SC Supreme Court Primary Appearances (1893–1907: 38/39/41/49/54/55/57/64/72/76 S.C. via CAP, e.g. 72 S.C. 322)', url: 'https://static.case.law/sc/72/case-pdfs/0322-01.pdf#page=2' },
        { label: 'SC Supreme Court Initials-Only Leads — Pope v. Montgomery 24 S.C. 594 (1886) & Godbold 26 S.C. 607 (1887)', url: 'https://static.case.law/sc/24/case-pdfs/0594-03.pdf#page=2' },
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
          title: '1940 Marion Census Informant Mark (206 S. Main St.) & Narrowed Foxworth Remarriage Window',
          text: 'On the April 9–10, 1940 Marion Ward 3 census (ED 34-7, sheet 4A, lines 27–30, 206 S. Main St.), widowed head "Mary G. Foxworth" (78, grade 8, North Carolina, same house in 1935) carries the enumerator’s circled-X informant mark indicating she personally supplied the household information for herself, stepdaughter Virginia F. Winders (33), and stepgrandchildren Catherine (19) and Howard (14) — directly bridging her 1930 Main Street household with W. S. Foxworth to her 1948 obituary. SC Board of Health death index entries (Catherin Foxworth d. Dec. 12, 1928 #22996; W. S. Foxworth d. Apr. 1, 1932 #5759) and Alexander v. Martin (182 S.C. 399, 401–402, Jan. 14, 1937 — W. S. admr. of wife Catherine A. Foxworth, succeeded by W. M. Martin; Mary unnamed) narrow a candidate window for her Foxworth remarriage to Dec. 12, 1928 – Apr. 4, 1930 pending direct marriage-register and estate verification.',
          confidence: 'verified'
        },
        {
          title: '1893–1900 Horry Herald Notices Linking Mary Glenn Directly to the W. H. Privett Household',
          text: 'Three contemporary Horry Herald social notices bridge Marion’s Mrs. F. D. Bryant directly back to the Privett household of Horry County (corroborating the 1870 Bayboro census grouping of Glendora Moss with William & Mary E. Privett while still requiring marriage/probate records to settle maiden names and step- vs. biological parentage): Jan. 5, 1893 (p. 3, col. 1) reports Mrs. F. D. Bryant of Marion, Mrs. Morse of Blakely, Ga. (first initial indistinct — do not assert), and Mrs. P. H. Sasser of Chadbourn, N.C. visiting "their parents, Mr. and Mrs. W. H. Privett"; Aug. 30, 1894 (p. 3, Adrian) notes "Mrs. Glen Bryant" of Marion returning home with her mother "Mrs. Privatte"; and Aug. 2, 1900 (p. 3, col. 1) notes "Mrs. Ferd D. Bryant" of Marion visiting her mother "Mrs. Privett" at Privetts (no given name for mother).',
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
          file: 'sources/mary-glenn-morse-1893-privett-visit.jpg',
          thumb: 'sources/thumbs/mary-glenn-morse-1893-privett-visit.jpg',
          title: 'Mrs. F. D. Bryant, Mrs. Morse & Mrs. Sasser Visiting Parents Mr. & Mrs. W. H. Privett — Jan. 5, 1893 Horry Herald',
          year: 1893,
          type: 'newspaper',
          citation: 'The Horry Herald (Conway, SC), Thursday, January 5, 1893, p. 3 / seq. 3, col. 1 (South Carolina Historic Newspapers)',
          notes: 'Col. 1 links Mrs. F. D. Bryant of Marion, Mrs. Morse of Blakely, Ga. (do not supply indistinct first initial), and Mrs. P. H. Sasser of Chadbourn, N.C. visiting "their parents, Mr. and Mrs. W. H. Privett" (paired with 1894 & 1900 notices; does not settle biological vs. step-parentage or maiden surnames).'
        },
        {
          file: 'sources/mary-glenn-morse-1940-census.jpg',
          thumb: 'sources/thumbs/mary-glenn-morse-1940-census.jpg',
          title: 'Mary G. Foxworth (Circled-X Informant Mark, 206 S. Main St.) — 1940 U.S. Census (Marion, SC)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Marion Town Ward 3, Marion County, SC, ED 34-7, Sheet 4A, Lines 27–30, Apr. 9–10, 1940 (NARA T627 roll 3825)',
          notes: 'Line 27 carries the circled-X informant mark beside widowed head Mary G. Foxworth (78, grade 8, NC, same house 1935) with stepdaughter Virginia F. Winders and two stepgrandchildren; enumerator hand, supplies no maiden name or parentage.'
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
        'April 9–10, 1940 Marion census (ED 34-7 sheet 4A lines 27–30, 206 S. Main St., circled-X informant mark on Mary G. Foxworth 78), 1945–49 SC Death Index p. 34 (cert. #2032, Marlboro, age 86 — index to saved death cert), and Feb. 6, 1948 State obituary verify her later years and motherhood of Fred M. Bryant and Eva B. Stackhouse. Three primary Horry Herald notices (Jan. 5, 1893 p. 3 naming Mrs. F. D. Bryant, Mrs. Morse of Blakely [first initial indistinct], & Mrs. P. H. Sasser visiting "their parents, Mr. and Mrs. W. H. Privett"; Aug. 30, 1894 p. 3 "Mrs. Glen Bryant" with mother "Mrs. Privatte"; Aug. 2, 1900 p. 3 "Mrs. Ferd D. Bryant" visiting mother "Mrs. Privett" at Privetts) directly link her to the Privett household of the 1870 Horry census — though Privett marriage, guardianship, and probate records remain necessary before settling maiden surnames or biological vs. step-parentage (Morse–Zimmerman remains provisional). Candidate Foxworth remarriage window (Dec. 12, 1928 – Apr. 4, 1930, tentative pending certificates & probate): 1925–34 SC Death Index p. 85 lists Catherin Foxworth (Dec. 12, 1928, #22996) & W. S. Foxworth (Apr. 1, 1932, #5759), while Alexander v. Martin (182 S.C. 399, 401–402, 1937) documents W. S. administering Catherine A. Foxworth’s estate and W. M. Martin succeeding both (Mary unnamed). Collateral Horry Privett postal/court leads (M1126 r534 fr. 686, M841 r115 fr. 570/561, 1905 Official Register p. 286, Privett v. R.R. 54 S.C. 98) do not name Mary Glenn.',
      nextLookups: [
        'Inspect Privett marriage, guardianship, and probate records in Horry/Columbus counties (explaining how Mrs. F. D. Bryant, Mrs. Morse & Mrs. Sasser called Mr. & Mrs. W. H. Privett their parents), inspect Marion County marriage registers (SCDAH L 34019/34020 & FamilySearch catalog 1005736, Dec. 1928–Apr. 1930) for W. S. Foxworth remarriage signatures, pull SC death certs #22996 (1928) & #5759 (1932) plus W. S. Foxworth’s post-Apr. 1932 Marion estate, and trace Thomas Morse & Mary Zimmerman in 1850–60 Franklin Co., NC.'
      ],
      sources: [
        { label: 'The Horry Herald — Mrs. F. D. Bryant, Mrs. Morse & Mrs. P. H. Sasser Visiting Parents Mr. & Mrs. W. H. Privett (Jan. 5, 1893, p. 3, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1893-01-05/ed-1/seq-3.pdf' },
        { label: 'The Horry Herald — Mrs. Glen Bryant of Marion With Mother Mrs. Privatte (Aug. 30, 1894, p. 3, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1894-08-30/ed-1/seq-3.pdf' },
        { label: 'The Horry Herald — Mrs. Ferd D. Bryant of Marion Visits Her Mother Mrs. Privett at Privetts (Aug. 2, 1900, p. 3, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1900-08-02/ed-1/seq-3.pdf' },
        { label: '1940 U.S. Census — Marion Town Ward 3, Marion Co., SC (ED 34-7, Sheet 4A, Lines 27–30: Mary G. Foxworth, NARA T627 r3825)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/sc/marion-county/ed/34-7/m-t0627-03825-00245.jpg' },
        { label: 'SC Board of Health Death Index 1925–1934 (p. 85 — Catherin Foxworth 1928 #22996 & W. S. Foxworth 1932 #5759, Index Lead, SC DPH)', url: 'https://dph.sc.gov/sites/scdph/files/docs/VitalRecords/Docs/SCDeathIndexes/SCDeathIndexes-F-1925-1934.pdf#page=85' },
        { label: 'SC Supreme Court — Alexander v. Martin, 182 S.C. 399, 401–402 (1937, Foxworth Estates Lead — Mary Unnamed, CAP)', url: 'https://static.case.law/sc/182/case-pdfs/0399-01.pdf#page=3' },
        { label: 'SC Board of Health Death Index 1945–1949 (p. 34 — Mary G. Foxworth, Marlboro Co., Feb. 5, 1948, #2032, SC DPH)', url: 'https://dph.sc.gov/sites/scdph/files/docs/VitalRecords/Docs/SCDeathIndexes/SCDeathIndexes-F-1945-1949.pdf#page=34' },
        { label: 'The State (Columbia, SC) — Mrs. W. S. Foxworth Obituary (Feb. 6, 1948, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/748888802/' },
        { label: 'NARA M1126 Roll 534 — Privetts, Horry Co. Location Statement (Jan. 30, 1888, W. H. Privett — Collateral Lead Only)', url: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-534/M1126-534-0686.jpg' },
        { label: 'NARA M841 Roll 115 — Horry County p. 163 (Wm. H. Privett & Jas. C. Bryant, 1881/1888 — Collateral Lead Only)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M841-AppointmentsofPostmasters/30439_065500/30439_065500-00570.jpg' },
        { label: 'NARA M841 Roll 115 — Horry County p. 115 (William H. Privett 1888–1914 Discontinuance — Collateral Lead Only)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M841-AppointmentsofPostmasters/30439_065500/30439_065500-00561.jpg' },
        { label: 'Official Register of the United States (1905, vol. 2, p. 286 — Privetts, Horry Co., collateral lead)', url: 'https://archive.org/download/sim_united-states-official-register-of-the-united-states_1905-07-01_2/page/n293_w2600.jpg' },
        { label: 'SC Supreme Court — Privett v. R.R., 54 S.C. 98 (1899, F. D. Bryant for Mary E. Privett — collateral lead)', url: 'https://static.case.law/sc/54/case-pdfs/0098-01.pdf#page=2' },
        { label: '1870–1880 U.S. Censuses & 1948 SC Death Certificate of Mary Glenn Foxworth', url: 'https://www.ancestry.com/' }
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
        },
        {
          title: 'Signed Aug. 3, 1865 Amnesty Petition to President Andrew Johnson & 1900 Scottish-Parentage Census',
          text: 'Dated Marion, S.C., August 3, 1865 and signed in full "Sidney E. McMillan" (body hand unassigned; request for pardon without approval shown on the sheet), his petition to President Andrew Johnson states he had been Postmaster at Marion since May 1857 and continued under the Confederacy (the accompanying certified oath describes him at age 33 as six feet tall, light complexion, dark hair, and blue eyes). On the 1900 Rowell Township census (lines 85–91), he is enumerated with wife Adelaide and daughter Lilly, reporting his father’s birthplace as Scotland.',
          confidence: 'verified'
        },
        {
          title: '1866 Marion Freedmen’s Board Service, Signed Letters to Capt. Hawkins & Six NMAAHC Indentures',
          text: 'NARA M345 records (Fold3 288325650) preserve two signed May 1866 letters from S. E. McMillan (May 14 with "S. E. Mc" postscript; May 17 follow-up from Marion) to Capt. H. S. Hawkins at Darlington (recipient confirmed by June 1866 Smithsonian NMAAHC Darlington records) seeking unpaid Freedmen’s Board compensation after chairman Capt. B. M. Redlon left town, plus officer G. E. Pingree’s July 4, 1866 report quoting McMillan’s account of serving 19 days as magistrate on the Board at $3/day ($57 claim — Pingree’s reported speech, not an autograph, and referrals do not prove payment). Companion Smithsonian NMAAHC records (NARA M1910 roll 87, target 3) preserve six Jan. 1866 Marion District indentures naming Capt. B. M. Redlon, W. W. Durant, and S. E. McMillan as commissioners binding freed children into house service until age 18 or 21: Andrew (8) to J. H. Watson (frame 172), Alice (12), Jackson (12), and Cato (14) to Horatio McClenaghan (frames 175, 184, 188), and Harry (10) and Josephine (8) to R. F. Graham on Jan. 20, 1866 (frames 178, 181). None bears a McMillan signature, nor do the instruments establish the children’s consent or fulfillment of promised literacy instruction or $50 payments.',
          confidence: 'verified'
        },
        {
          title: 'Signed Postal Location Papers (1877–83) & NARA Postmaster Appointment Registers (1857–1896)',
          text: 'NARA Post Office Department site location reports (M1126 roll 535) preserve two apparent autographs of Sidney E. McMillan: (1) Frame 1124 (Form 12, certified Feb. 9, 1877, stamped Feb. 23, 1878; reverse fr. 1125 blank grid), signed in full "Sidney E. McMillan" proposing Tabernacle Post Office in Rowell Township on weekly route 14226 (9½ mi SE of Marion C.H., 15 mi NW of Brittons Neck, 1 mi E of Catfish Creek, est. "about 400" residents served; answers certified by him, field penmanship unproven); and (2) Frame 990 (May 7 / stamped May 9, 1883; unsigned accompanying map fr. 991), signed "S. E. McMillan, P.M." at Tabernacle certifying Edwin J. Wall’s Wall Town / Eulonia location statement (Wall’s responses not assigned to McMillan). Companion NARA Postmaster Appointment Registers (M841 roll 115, catalogued under reversed county labels Pickens/Richland) verify clerk entries appointing Sidney E. McMillan at Marion Court House on May 5, 1857 (fr. 385, matching the month in his 1865 amnesty petition; Julius Brown Sept. 26, 1865), at Tabernacle on Feb. 26, 1878 (fr. 381; mail to Eulonia Dec. 19, 1889; John P. Tanner Apr. 15, 1890), and again at Tabernacle on Jan. 29, 1891 (fr. 375, succeeded by Robt. W. McMillan Sept. 30, 1896, fr. 370 — kinship unproven; do not assume uninterrupted service). Meanwhile, the Aug. 10, 1869 Charleston Daily News (p. 3) commended The Marion Crescent alongside his proprietor ad, and the Aug. 20, 1869 Keowee Courier (p. 2) quoted the Crescent’s unnamed proprietor proposing to buy a power press and enlarge the paper again (strong contextual attribution; Mar. 18, 1869 Horry Sentinel sale & June 30, 1870 post-fire Crescent revival notices name no owner).',
          confidence: 'verified'
        },
        {
          title: 'Antebellum Militia Major (1857), Magistrate/Coroner (1860), First Wife Conflict (1858/1902) & Postwar Press/Civic Roles (1866–69)',
          text: 'Contemporary Carolina press documents his antebellum and Reconstruction public life: elected Major of the Lower Battalion, 33rd Regiment SC Militia on Aug. 29, 1857 by a 280–240 majority over R. F. Graham (Charleston Mercury, Sept. 14, 1857, p. 2 — supplying a prewar origin for "Major" prior to his wartime Capt., Co. L, 10th SC Infantry service); death of first wife "Mrs. Mary A. McMillan" in her 22nd year on July 3, 1858 (Mercury, July 31, 1858, p. 2) and eldest son Dr. John C. McMillan’s Dec. 18, 1902 State obituary naming first wife "Mary Palmer" (conflicting with Sidney’s Oct. 17, 1902 obit naming "Cary Richardson"); Dec. 6, 1859 Wilmington wedding to "Miss Adelaide [Adelaid], daughter of D. Sherwood, Esq." before Rev. M. B. Grier (Wilmington Journal & Herald, Dec. 9, 1859, p. 2); acting coroner and magistrate on the Apr. 1860 Walter Worley inquest (Charleston Courier, Apr. 14; Mercury, Apr. 19); observer "S. H. B." praising Crescent editor Maj. S. E. McMillan’s carriage hospitality, parsonage breakfast with wife and sister, and thanksgiving prayer (Newberry Herald, Feb. 27, 1867, p. 2); reviving The Horry Sentinel at Conwayboro (Charleston Daily News, Oct. 8, 1868, p. 3; Mercury, Oct. 9; Newberry Herald, Oct. 21, p. 2); election as Marion municipal warden (Columbia Daily Phoenix, Nov. 12, 1868, p. 2, reprinting Crescent); Columbia press visit (Daily Phoenix, Apr. 30, 1869, p. 2); and proprietor advertisements for The Marion Crescent (Newberry Herald, Oct. 31, 1866; Charleston Daily News, Aug. 12, 1869, p. 2; Courier, Aug. 25, 1869, p. 2).',
          confidence: 'verified'
        },
        {
          title: '1860 Marion Census Assistant Marshal & Household + 1866 Smithsonian Freedmen’s Bureau Endorsement Trail',
          text: 'Two major 1860s archival chains deepen his record: (1) On August 14, 1860, Marion District Schedule 1 p. 281 (M653 r1223, header "S. E. McMillan Ass’t Marshal" — probable self-enumeration alongside June 1 opening p. 1 and Aug. 14 closing p. 282, though varying script cautions against attributing all body text to one hand) enumerates newlyweds Sidney E. McMillan (28, postmaster, $5,000/$3,000, SC) and Adelaide (20, NC, both marked married within the year), John C. [?] (1, $3,500), schoolteacher Elvira Sherwood (24, $1,000, NC), and farm laborer John H. [?] (26; no kinship stated); companion Schedule 2 p. 125 (r1236, same date & header) lists S. E. McMillan on line 12 with one unnamed enslaved Black woman aged 19 and one dwelling (do NOT assign the separate unclear McMillan entry on lines 13–15 [3 males] to Sidney or John). (2) Smithsonian NMAAHC Freedmen’s Bureau registers trace his $57/19-day Marion Freedmen’s Board bill from Darlington vol. 180 (M1910 r71: June 7 fee background [00822], July 2 referral [00830], p. 28/31 copy of Capt. George E. Pingree’s report quoting McMillan’s spoken account — "I saw him on the Cars," accounts in Capt. Redlon’s trunk — with clerk date variant "July 4/65" & July 7 endorsement [00831; same recollection as Fold3 packet], and shortened July return [00839]) to Charleston M869 receipt register G 33 (r5 p. 129 [00358]) and Charleston endorsement vol. 4 p. 207 (r3 [00373]), where James P. Low (July 9) reported no Marion fee accounting (allegation only) and H. W. Smith by command of R. K. Scott (July 13) returned the bill unpaid: "This Dept. has no funds to pay such Bills. This Court Must be Self sustaining." (Compare Jan. 8, 1866 Richardson district-staff report & Redlon roster [00146–00148].)',
          confidence: 'verified'
        },
        {
          title: '1880 Reaves Township Census Enumerator & Signed June 30 Closing Certificate (T9 r1235 ED 100)',
          text: 'Twenty years after serving as Assistant Marshal in 1860, "S. E. McMillan" served as federal census enumerator for Reaves Township, Marion County, S.C. (Supervisor’s Dist. 3, ED 100, T9 roll 1235, June 1–30, 1880; sampled across pp. 1, 2, 14, 34, 54 & 59 / IA n127, n128, n140, n160, n180 & n185). On the closing populated sheet (p. 59 / stamped 322, Received Aug. 2, 1880), he wrote and signed a first-person completion attestation across lines 11–16 — "I certify that I have this day completed the enumeration of the district assigned me, and that the returns have been duly and truthfully made in accordance with law and my oath of office. / June 30th 1880 / S. E. McMillan / Enumerator" (alongside a second signature at top right; the bottom surname overlaps a dark mark). Initials, county, and letter forms match his signed May 1883 Tabernacle postmaster certification (M1126 r535 fr. 990) — a strong identification pending a full-name 1880 appointment/payroll record, establishing official responsibility without proving he penned every field, lived in Reaves Township, or was kin to anyone enumerated.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/sidney-mcmillan-1860-marion-census.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1860-marion-census.jpg',
          title: 'Sidney E. & Adelaide McMillan (Newlyweds) + Elvira Sherwood — 1860 U.S. Census (Marion, SC, p. 281)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Marion District, SC, Schedule 1, p. 281 / stamped 141, lines 33–37, Aug. 14, 1860 (NARA M653 r1223 n284)',
          notes: 'Header names S. E. McMillan Asst. Marshal (probable self-enumeration; potentially a fair copy); fam. 2167 / dw. ~2200 lists postmaster Sidney E. McMillan (28, $5,000/$3,000), Adelaide (20, NC, both marked married within year), John [C.?] (1, $3,500), schoolteacher Elvira Sherwood (24, $1,000, NC), and John H. [?] (26; no kinship stated).'
        },
        {
          file: 'sources/sidney-mcmillan-1865-amnesty-petition.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1865-amnesty-petition.jpg',
          title: 'Sidney E. McMillan — Signed Presidential Pardon Petition to Andrew Johnson (Aug. 3, 1865)',
          year: 1865,
          type: 'military',
          citation: 'NARA M1003 Case Files of Applications from Former Confederates for Presidential Pardons ("Amnesty Papers"), South Carolina, PDF p. 3 (Fold3 22601960)',
          notes: 'Petition dated Marion, S.C., Aug. 3, 1865, signed in full by Sidney E. McMillan (body hand unassigned; no pardon approval on this sheet), stating he served as Marion Postmaster since May 1857 and under the Confederacy.'
        },
        {
          file: 'sources/sidney-mcmillan-1866-freedmens-indenture.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1866-freedmens-indenture.jpg',
          title: 'Marion District Freedmen’s Board Indenture (Harry, Age 10, Naming Commissioner S. E. McMillan) — Jan. 20, 1866',
          year: 1866,
          type: 'vital',
          citation: 'Smithsonian NMAAHC / NARA M1910 Roll 87, Target 3, Frame 178 (NMAAHC-007492083_00178)',
          notes: 'Jan. 20, 1866 indenture naming Capt. B. M. Redlon, W. W. Durant, and S. E. McMillan as Marion District Freedmen’s Bureau commissioners binding Harry (age 10) to R. F. Graham until 21; signed only by Graham & witness J. A. Boyd (NO McMillan signature and no evidence of fulfillment).'
        },
        {
          file: 'sources/sidney-mcmillan-1866-freedmens-statement.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1866-freedmens-statement.jpg',
          title: 'Darlington Freedmen’s Bureau Register Copying S. E. McMillan’s Statement ("I Saw Him on the Cars") — July 1866',
          year: 1866,
          type: 'vital',
          citation: 'Smithsonian NMAAHC / NARA RG 105, M1910 Roll 71, Darlington Endorsement Book Vol. 180, pp. 28 & 31 (Endorsement 28, NMAAHC-007492067_00831)',
          notes: 'Clerk’s copy of Capt. George E. Pingree’s report quoting McMillan’s first-person account of Redlon’s $3/day promise, 19 days on the Marion Board, and meeting Redlon "on the Cars" (left heading reads July 4/65 [error for 1866]; right endorsement July 7/66 vs. claim July 8; same recollection as Fold3 packet, no receipt/payment proved).'
        },
        {
          file: 'sources/sidney-mcmillan-1867-newberry-herald.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1867-newberry-herald.jpg',
          title: 'Observer "S. H. B." on Maj. S. E. McMillan’s Marion Hospitality & Prayer — Feb. 27, 1867 Newberry Herald',
          year: 1867,
          type: 'newspaper',
          citation: 'The Newberry Herald (Newberry, SC), Wednesday, February 27, 1867, p. 2, col. 2 (South Carolina Historic Newspapers)',
          notes: 'Firsthand letter signed "S. H. B." identifying Maj. S. E. McMillan as editor of The Crescent and describing his carriage welcome, parsonage breakfast hosted by his wife and sister, and thanksgiving prayer (observer’s account; no prayer text or given names for wife/sister).'
        },
        {
          file: 'sources/sidney-mcmillan-1869-marion-crescent.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1869-marion-crescent.jpg',
          title: 'The Marion Crescent ("S. E. McMillan, Proprietor") Advertisement — Aug. 12, 1869 Charleston Daily News',
          year: 1869,
          type: 'newspaper',
          citation: 'The Charleston Daily News (Charleston, SC), Thursday, August 12, 1869, p. 2, col. 5 (South Carolina Historic Newspapers)',
          notes: 'Weekly newspaper advertisement naming S. E. McMillan as proprietor of The Marion Crescent ("Established, 1848" refers to the newspaper’s lineage, not McMillan’s acquisition; copy unsigned).'
        },
        {
          file: 'sources/sidney-e-mcmillan-1877-tabernacle-po-app.jpg',
          thumb: 'sources/thumbs/sidney-e-mcmillan-1877-tabernacle-po-app.jpg',
          title: 'Sidney E. McMillan — Signed Tabernacle Post Office Application (Feb. 1877 / Stamped Feb. 23, 1878)',
          year: 1877,
          type: 'vital',
          citation: 'NARA RG 28, M1126 Roll 535, Frame 1124 (Post Office Dept. Site Location Reports, Marion Co., SC)',
          notes: 'Form 12 addressed to and bearing apparent autograph "Sidney E. McMillan" (certified Feb. 9, 1877; office stamp Feb. 23, 1878; est. about 400 served on route 14226; field penmanship unproven).'
        },
        {
          file: 'sources/sidney-mcmillan-1880-enumerator-cert.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1880-enumerator-cert.jpg',
          title: 'S. E. McMillan, Enumerator — Handwritten Closing Certificate (1880 U.S. Census, Reaves Twp., Marion Co., SC, p. 59)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Reaves Township, Marion County, SC, SD 3, ED 100, p. 59 / stamped 322, June 30, 1880 (NARA T9 roll 1235, IA n185)',
          notes: 'Handwritten first-person completion attestation across lines 11–16 and two apparent signatures "S. E. McMillan" (top right & lines 15–16, where surname overlaps a dark mark; Received Aug. 2, 1880). Initials, county & hand match his May 1883 Tabernacle PM signature (pending full-name 1880 appointment/payroll); Reaves is his assigned district, not proof of residence or kinship to enumerated residents.'
        },
        {
          file: 'sources/sidney-e-mcmillan-1883-eulonia-pm-cert.jpg',
          thumb: 'sources/thumbs/sidney-e-mcmillan-1883-eulonia-pm-cert.jpg',
          title: 'S. E. McMillan, Postmaster at Tabernacle — Signed Eulonia / Wall Town Certification (May 1883)',
          year: 1883,
          type: 'vital',
          citation: 'NARA RG 28, M1126 Roll 535, Frame 990 (Post Office Dept. Site Location Reports, Marion Co., SC)',
          notes: 'Bottom postmaster certification bearing apparent autograph "S. E. McMillan, P.M., Postmaster at Tabernacle, S.C." on Edwin J. Wall’s May 7/9, 1883 Wall Town/Eulonia location statement (Wall’s responses not assigned to McMillan).'
        },
        {
          file: 'sources/sidney-mcmillan-1900-census.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1900-census.jpg',
          title: 'Sidney E., Adelaide & Lilly McMillan — 1900 U.S. Census (Rowell Twp., Marion Co., SC)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Rowell Township, Marion County, SC, ED 83, Sheet 8B (Ancestry / NARA)',
          notes: 'Dwelling 137, family 155, lines 85–91: Sidney E. McMillan (b. Feb. 1831, father born Scotland), wife Adelaide (b. Oct. 1840, NC, parents born NY; 10 children born, 8 living), and five unmarried children including Lilly (b. Dec. 1876, age 23).'
        },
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
      chartNotes: '1860 Marion schedules (M653 r1223 S1 pp. 1, 281, 282 & r1236 S2 p. 125 — S. E. McMillan Asst. Marshal; newlywed household w/ Adelaide 20, John 1, Elvira Sherwood 24; S2 line 12 lists 1 unnamed enslaved Black woman aged 19 & 1 dwelling — DO NOT assign separate unclear McMillan lines 13–15 to Sidney or John; 1860 Census Instructions pp. 12–14, 16–20; 1893 Wilmington First Presbyterian history pp. 14, 16 confirms Rev. M. B. Grier’s Dec. 1859 pastorate & City Hall worship after Apr. 1859 fire without establishing wedding venue), signed Aug. 3, 1865 amnesty petition (body hand unassigned, no approval on sheet; companion oath age 33, 6 ft.), signed May 14 & 17, 1866 Freedmen’s Board letters to Capt. H. S. Hawkins PLUS full Smithsonian NMAAHC Darlington/Charleston register trail (M1910 r71 vol. 180 title [00813], June 7 fee background [00822], July 2 referral [00830], p. 28/31 Pingree quote [00831; counts once with Fold3 packet], shortened July return [00839]; M869 r5 G 33 [00358] & r3 endorsements vol. 4 p. 207 [00373] returning the $57 bill unpaid because "This Court Must be Self sustaining"; Jan. 8, 1866 Richardson report/Redlon roster [00146–00148] & M869 guide), signed NARA M1126 r535 postal location forms (fr. 1124 Feb. 1877/Feb. 1878 Tabernacle application & fr. 990 May 1883 Wall Town/Eulonia PM certification; unsigned reverses fr. 1125 & 991), NARA M841 r115 appointment registers (Marion C.H. May 5, 1857 fr. 385; Tabernacle Feb. 26, 1878 fr. 381 & Jan. 29, 1891 fr. 375; successor Robt. W. McMillan Sept. 30, 1896 fr. 370), 1880 Reaves Township federal census enumeration (T9 r1235 SD 3 ED 100 pp. 1, 2, 14, 34, 54 & 59 / IA n127–n185, June 1–30, 1880 — closing p. 59 carries his handwritten formulaic attestation & two apparent "S. E. McMillan" signatures matching his May 1883 Tabernacle hand; strong identification pending full-name 1880 appointment/payroll; Reaves is his enumeration district only — do NOT infer Reaves residence or kinship to enumerated households; initial screen of Rowell n187–209 has not yet located his home household), six Jan. 1866 NMAAHC Freedmen’s Board indentures (naming commissioner S. E. McMillan without his signature or proof of fulfillment), 1857–70 SC press notices (incl. Aug. 20, 1869 Keowee Courier power-press quote & Aug. 10 Charleston Daily News commendation; Mar. 18, 1869 Horry Sentinel sale & June 30, 1870 post-fire Crescent revival name no proprietor), 1900 Rowell census (b. Feb. 1831, father born Scotland), and Oct. 17, 1902 State obituary lock his career and family; note birth-year spread (Feb. 1831 vs. age 28 in 1860 / 33 in Aug. 1865) and first-wife name conflict (Mary A. [d. July 3, 1858] / Mary Palmer in Dr. John C. McMillan’s Dec. 18, 1902 State obit vs. "Cary Richardson" in Sidney’s Oct. 17, 1902 obit). CONTEXT MAP LEAD (cite-only): Three overlapping NARA scans of P. Y. Bethea’s May 1882 Map of Marion County, S.C. (enlarged from Harllee’s c. 1815 survey; M1126 r535 frs. 908–910, NAID 68704813, also LOC 2013593126; later Apr. 1910 Dillon County marginal note is separate) label "Tabernacle", "Rowell", "McMillan", and "Wall" clustered below Marion east of Cat Fish Creek on the road south to Brittons Neck (distinct from the separate "Tabernacle Ch." west of the Great Pee Dee in Cain Twp., matching the geography of frs. 1124 & 991) — frames 909 & 910 overlap as one map (not independent corroboration), and "McMillan" is surname-only (possible household location only, without proof of identity, ownership, post-office premises, or authorship by Sidney). Keep Wall v. McMillan (44 S.C. 402, 1895) and Gregg v. McMillan (54 S.C. 378, 1899) — naming initials-only Marion executors S. E. and M. I. McMillan of W. C. McMillan’s estate — strictly caveated as unresolved leads pending original probate signatures.',
      nextLookups: [
        'Trace Sidney E. McMillan’s Scottish-born father in 1850 Marion District, SC census and estate records, locate his own 1880 household across obscured Rowell/Reaves entries (T9 r1235 n187–209) plus an 1880 Tenth Census enumerator appointment/payroll listing his full name, search 1858–60 Marion estate/guardianship files (Mary A. & minor John) and freedpeople’s contracts to identify the woman on 1860 S2 line 12, check NARA RG 29.2.1 Eighth Census payments/employee lists, check post-July 1866 Post of Darlington correspondence & M1910 r72 vol. 174 (James P. Low register) for any Redlon accounting/receipt, verify his 1857 SC militia commission & 1860 Worley coroner return, check Marion County deeds/plats near Tabernacle & Cat Fish Creek (adjoining Rowell & Wall) to test the 1882 Bethea map "McMillan" label, and inspect W. C. McMillan’s 1876 Marion probate packet.'
      ],
      sources: [
        { label: 'The Charleston Mercury — Militia Election for Major, Lower Battalion 33rd Regt. SCM (Sept. 14, 1857, p. 2)', url: 'https://www.newspapers.com/image/605542556/' },
        { label: 'The Charleston Mercury — Death of First Wife Mrs. Mary A. McMillan (July 31, 1858, p. 2)', url: 'https://www.newspapers.com/image/605426676/' },
        { label: 'The Daily Journal (Wilmington, NC) — McMillan–Sherwood Marriage Notice (Dec. 9, 1859, p. 2)', url: 'https://www.newspapers.com/image/95095660/' },
        { label: 'The Wilmington Daily Herald — McMillan–Sherwood Marriage Notice (Dec. 9, 1859, p. 2)', url: 'https://www.newspapers.com/image/56152434/' },
        { label: 'Peyton Harrison Hoge — History of First Presbyterian Church, Wilmington, NC (1893, pp. 14 & 16: Rev. M. B. Grier & 1859 Fire Context Lead)', url: 'https://static1.squarespace.com/static/590be125ff7c502a07752a5b/t/62000cd58812d625df365d76/1644170454251/Hoge%2C%2BPeyton%2BHarrison%2C%2BHistory%2Bof%2Bthe%2BFirst%2BPresbyterian%2BChurch%2C%2BWilmington%2C%2BN.C..pdf#page=11' },
        { label: 'The Charleston Daily Courier (Apr. 14, 1860, p. 1) & Mercury (Apr. 19, 1860, p. 3) — Acting Coroner & Magistrate on Worley Inquest', url: 'https://www.newspapers.com/image/604528022/' },
        { label: '1860 U.S. Census — Marion District, SC, Schedule 1 p. 1 (June 1, Brittons Neck: S. E. McMillan Asst. Marshal, M653 r1223 n3, Internet Archive)', url: 'https://archive.org/download/populationschedu1223unix/page/n3.jpg' },
        { label: '1860 U.S. Census — Marion District, SC, Schedule 1 p. 281 (Aug. 14: Sidney E., Adelaide, John & Elvira Sherwood, M653 r1223 n284, Internet Archive)', url: 'https://archive.org/download/populationschedu1223unix/page/n284.jpg' },
        { label: '1860 U.S. Census — Marion District, SC, Schedule 1 p. 282 (Aug. 14 Last Marion Sheet: S. E. McMillan Asst. Marshal, M653 r1223 n285, Internet Archive)', url: 'https://archive.org/download/populationschedu1223unix/page/n285.jpg' },
        { label: '1860 U.S. Census — Marion District, SC, Schedule 2 p. 125 (Aug. 14: S. E. McMillan Asst. Marshal & Owner Col. Line 12, M653 r1236 n127, Internet Archive)', url: 'https://archive.org/download/populationschedu1236unix/page/n127.jpg' },
        { label: 'Eighth Census (1860) Instructions to U.S. Marshals (pp. 12–14, 16–20: Attestation, Copies & Schedule 2 Context Lead, NARA)', url: 'https://www.archives.gov/files/research/census/1860/1860-census-instructions.pdf#page=14' },
        { label: 'Fold3 / NARA M1003 — Presidential Pardon Petition of Sidney E. McMillan (Aug. 3, 1865)', url: 'https://www.fold3.com/file/22601960' },
        { label: 'Smithsonian NMAAHC / NARA M869 Roll 11 — Richardson Report Opening (Jan. 8, 1866 — Chain-of-Command Lead)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007676798_00146' },
        { label: 'Smithsonian NMAAHC / NARA M869 Roll 11 — Richardson Point 5 on Eastern District Staffing (Jan. 8, 1866 — Lead)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007676798_00147' },
        { label: 'Smithsonian NMAAHC / NARA M869 Roll 11 — Richardson Roster Naming Capt. B. M. Redlon at Marion (Jan. 8, 1866 — Lead)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007676798_00148' },
        { label: 'Smithsonian NMAAHC / NARA M1910 Roll 87 — Marion Freedmen’s Board Indenture (Harry, age 10, Jan. 20, 1866, frame 178)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007492083_00178' },
        { label: 'Fold3 / NARA M345 — Signed May 14 & 17, 1866 Letters to Capt. H. S. Hawkins & July 4, 1866 Pingree Report', url: 'https://www.fold3.com/file/288325650' },
        { label: 'Smithsonian NMAAHC / NARA M1910 Roll 71 — Darlington Endorsement Book Vol. 180 Title (May–Dec. 1866 — Register ID Lead)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007492067_00813' },
        { label: 'Smithsonian NMAAHC / NARA M1910 Roll 71 — Capt. H. S. Hawkins on Citizen Board Fees (June 7, 1866, pp. 10–11 — Funding Lead)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007492067_00822' },
        { label: 'Smithsonian NMAAHC / NARA M1910 Roll 71 — Hawkins Refers McMillan’s Bill to Gile (July 2, 1866, pp. 26–27)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007492067_00830' },
        { label: 'Smithsonian NMAAHC / NARA M1910 Roll 71 — Darlington Vol. 180 pp. 28/31 Copying Pingree’s Quotation of S. E. McMillan (July 1866)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007492067_00831' },
        { label: 'Smithsonian NMAAHC / NARA M869 Roll 5 — Charleston Receipt Register 3 p. 129, Entry G 33 (S. E. McMillan $57 Bill, July 13, 1866)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007676792_00358' },
        { label: 'Smithsonian NMAAHC / NARA M869 Roll 3 — Charleston Endorsements Vol. 4 p. 207 (Low & Smith/Scott Unpaid Return, July 9 & 13, 1866)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007676790_00373' },
        { label: 'Smithsonian NMAAHC / NARA M1910 Roll 71 — Darlington Vol. 180 pp. 46–47 Returning Marion Bill to Hawkins (July 1866)', url: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007492067_00839' },
        { label: 'NARA Microfilm Publication M869 Guide (pp. 5 & 15: South Carolina Freedmen’s Bureau Filing Key — Lead)', url: 'https://www.archives.gov/files/research/microfilm/m869.pdf#page=7' },
        { label: 'Newberry Weekly Herald (Oct. 31, 1866, p. 2) & Charleston Daily Courier (Aug. 25, 1869, p. 2) — Publisher/Proprietor of The Marion Crescent', url: 'https://www.newspapers.com/image/171844832/' },
        { label: 'The Newberry Herald — "S. H. B." Account of Maj. S. E. McMillan’s Marion Hospitality & Prayer (Feb. 27, 1867, seq. 2)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026909/1867-02-27/ed-1/seq-2.pdf' },
        { label: 'Charleston Daily News (Oct. 8, 1868, seq. 3), Mercury (Oct. 9) & Newberry Herald (Oct. 21, seq. 2) — Revived Horry Sentinel', url: 'https://historicnewspapers.sc.edu/lccn/sn84026994/1868-10-08/ed-1/seq-3.pdf' },
        { label: 'The Newberry Herald — Receipt of Revived Horry Sentinel by Sidney E. McMillan (Oct. 21, 1868, seq. 2)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026909/1868-10-21/ed-1/seq-2.pdf' },
        { label: 'The Daily Phoenix (Columbia, SC) — Marion Municipal Election Naming Warden S. E. McMillan (Nov. 12, 1868, seq. 2)', url: 'https://historicnewspapers.sc.edu/lccn/sn84027008/1868-11-12/ed-1/seq-2.pdf' },
        { label: 'The Daily Phoenix (Columbia, SC) — Press Visitors Naming S. E. McMillan of Marion Crescent (Apr. 30, 1869, seq. 2)', url: 'https://historicnewspapers.sc.edu/lccn/sn84027008/1869-04-30/ed-1/seq-2.pdf' },
        { label: 'The Charleston Daily News — Marion Crescent Proprietor Advertisement (Aug. 12, 1869, seq. 2)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026994/1869-08-12/ed-1/seq-2.pdf' },
        { label: 'The Charleston Daily News — Horry Sentinel Sale Report (Mar. 18, 1869, p. 3 — Seller Unnamed Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026994/1869-03-18/ed-1/seq-3.pdf' },
        { label: 'The Charleston Daily News — Marion Crescent Commendation & Proprietor Ad (Aug. 10, 1869, Ed. 2 p. 3)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026994/1869-08-10/ed-2/seq-3.pdf' },
        { label: 'The Keowee Courier — Marion Crescent Proprietor Power-Press Quote (Aug. 20, 1869, p. 2 — Contextual Attribution)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026912/1869-08-20/ed-1/seq-2.pdf' },
        { label: 'The Charleston Daily News — Marion Crescent Resumed After Fire (June 30, 1870, p. 2 — Owner Unnamed Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn84026994/1870-06-30/ed-1/seq-2.pdf' },
        { label: 'NARA M841 Roll 115 — Marion Court House Postmaster Appointment (Sidney E. McMillan, May 5, 1857, fr. 385)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M841-AppointmentsofPostmasters/30439_065500/30439_065500-00385.jpg' },
        { label: 'NARA M1126 Roll 535 — Signed Tabernacle Post Office Location Statement (Feb. 1877 / Feb. 23, 1878, fr. 1124)', url: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-535/M1126-535-1124.jpg' },
        { label: 'NARA M1126 Roll 535 — Reverse of Tabernacle Location Statement (fr. 1125 — Unsigned Endorsement Lead)', url: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-535/M1126-535-1125.jpg' },
        { label: 'NARA M841 Roll 115 — Tabernacle Postmaster Appointment (Sidney E. McMillan, Feb. 26, 1878, fr. 381)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M841-AppointmentsofPostmasters/30439_065500/30439_065500-00381.jpg' },
        { label: '1880 U.S. Census — Reaves Twp., Marion Co., SC, ED 100 p. 1 / stamped 293 (June 1, 1880: S. E. McMillan Enumerator, T9 r1235 n127, Internet Archive)', url: 'https://archive.org/details/populationsc18801235unit/page/n127/mode/1up' },
        { label: '1880 U.S. Census — Reaves Twp., Marion Co., SC, ED 100 p. 2 (June 1, 1880: S. E. McMillan Enumerator, T9 r1235 n128, Internet Archive)', url: 'https://archive.org/details/populationsc18801235unit/page/n128/mode/1up' },
        { label: '1880 U.S. Census — Reaves Twp., Marion Co., SC, ED 100 p. 14 (June 7, 1880: S. E. McMillan Enumerator, T9 r1235 n140, Internet Archive)', url: 'https://archive.org/details/populationsc18801235unit/page/n140/mode/1up' },
        { label: '1880 U.S. Census — Reaves Twp., Marion Co., SC, ED 100 p. 34 (June 16, 1880: S. E. McMillan Enumerator, T9 r1235 n160, Internet Archive)', url: 'https://archive.org/details/populationsc18801235unit/page/n160/mode/1up' },
        { label: '1880 U.S. Census — Reaves Twp., Marion Co., SC, ED 100 p. 54 (June 29, 1880: S. E. McMillan Enumerator, T9 r1235 n180, Internet Archive)', url: 'https://archive.org/details/populationsc18801235unit/page/n180/mode/1up' },
        { label: '1880 U.S. Census — Reaves Twp., Marion Co., SC, ED 100 p. 59 / stamped 322 (June 30, 1880: S. E. McMillan Handwritten Completion Certificate & Two Signatures, T9 r1235 n185, Internet Archive)', url: 'https://archive.org/details/populationsc18801235unit/page/n185/mode/1up' },
        { label: 'NARA M1126 Roll 535 — P. Y. Bethea Map of Marion County, S.C., May 1882: Title & North (fr. 908, NAID 68704813 — Provenance Lead)', url: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-535/M1126-535-0908.jpg' },
        { label: 'NARA M1126 Roll 535 — P. Y. Bethea Map of Marion County, S.C., May 1882: Middle Section Showing Tabernacle, Rowell, McMillan & Wall (fr. 909 — Surname-Only Lead)', url: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-535/M1126-535-0909.jpg' },
        { label: 'NARA M1126 Roll 535 — P. Y. Bethea Map of Marion County, S.C., May 1882: South Section Tabernacle to Brittons Neck (fr. 910 — Same Map Overlap Lead)', url: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-535/M1126-535-0910.jpg' },
        { label: 'NARA M1126 Roll 535 — Signed Postmaster Certification for Wall Town / Eulonia (S. E. McMillan, P.M., May 1883, fr. 990)', url: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-535/M1126-535-0990.jpg' },
        { label: 'NARA M1126 Roll 535 — Unsigned Reverse Diagram of Walltown / Tabernacle / Marion C.H. (May 1883, fr. 991 — Lead)', url: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-535/M1126-535-0991.jpg' },
        { label: 'NARA M841 Roll 115 — Tabernacle Postmaster Reappointment (Sidney E. McMillan, Jan. 29, 1891, fr. 375)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M841-AppointmentsofPostmasters/30439_065500/30439_065500-00375.jpg' },
        { label: 'NARA M841 Roll 115 — Tabernacle Successor Robert W. McMillan (Sept. 30, 1896, fr. 370 — Collateral Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M841-AppointmentsofPostmasters/30439_065500/30439_065500-00370.jpg' },
        { label: 'SC Supreme Court — Wall v. McMillan, 44 S.C. 402 (1895, S. E. McMillan executor lead, CAP)', url: 'https://static.case.law/sc/44/case-pdfs/0402-01.pdf#page=1' },
        { label: '1900 U.S. Census — Rowell Twp., Marion Co., SC (Sidney E., Adelaide & Lilly McMillan, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7602/images/4120568_00704' },
        { label: 'The State (Columbia, SC) — Major Sidney E. McMillan Obituary (Oct. 17, 1902, p. 2 via Newspapers.com)', url: 'https://www.newspapers.com/image/746565297/' },
        { label: 'The State (Columbia, SC) — Dr. John C. McMillan Obituary Naming First Wife Mary Palmer (Dec. 18, 1902, p. 2)', url: 'https://www.newspapers.com/image/746566758/' },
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
          title: 'Named on Lillie’s 1967 Certificate, 1904 Wilmington Visit Notice & 1930 Marion Census',
          text: 'The Wilmington Messenger (Mar. 24, 1904, p. 4) notes "Mrs. S. E. McMillan, of Marion, S. C., formerly a Miss Adelaide Sherwood, of this city" visiting daughter Mrs. F. M. Bryant on Red Cross Street — independently corroborating her Wilmington maiden origins. Daughter Lillie’s 1967 death certificate gives Adelaide Sherwood as her mother (matching the middle name of grandson Capt. Ralph Sherwood Bryant), and line 23 of Lillie’s 1930 Marion census page lists widowed mother-in-law Adelaide McMillan, age 90, in the Miles household (born N.C.; father born N.Y., mother born N.J.).',
          confidence: 'verified'
        },
        {
          title: '1859 Wilmington Wedding Notices (Father D. Sherwood, Esq.) & 1931 92nd Birthday Reports',
          text: 'Two Dec. 9, 1859 Wilmington, N.C. marriage notices (The Daily Journal & The Wilmington Daily Herald, p. 2) verify her Wilmington wedding by Rev. M. B. Grier to Sidney E. McMillan of Marion, S.C., and identify her as daughter of "D. Sherwood, Esq." of Wilmington (The Journal aligns Tuesday with Dec. 6, 1859 while spelling her name "Adelaid"; The Herald prints "Adelaide" with an erroneous "Wednesday the 6th"; candidate Daniel Sherwood of Princess St. in the 1860 Wilmington census remains unconfirmed). Seven decades later, overlapping Nov. 1, 1931 notices in the Columbia Sunday Record (p. 5-B) and Florence Morning News (p. 4 — likely sharing one Marion correspondent) report Mrs. Adelaide McMillan’s 92nd birthday celebration on Saturday, Oct. 31, 1931 at the home of her youngest daughter, Mrs. S. Cecil Miles — corroborating her Oct. 31, 1839 birth date.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/sidney-mcmillan-1860-marion-census.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1860-marion-census.jpg',
          title: 'Sidney E. & Adelaide McMillan (Newlyweds) + Elvira Sherwood — 1860 U.S. Census (Marion, SC, p. 281)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Marion District, SC, Schedule 1, p. 281 / stamped 141, lines 33–37, Aug. 14, 1860 (NARA M653 r1223 n284)',
          notes: 'Enumerates newlywed Adelaide McMillan (20, NC, marked married within year — fits Oct. 1839 against 1900’s Oct. 1840) beside husband Sidney E. McMillan (28, postmaster, Asst. Marshal header), John [C.?] (1), and schoolteacher Elvira Sherwood (24, NC — plausible match to younger 1850 Wilmington Elvira with age gap; no sisterhood stated).'
        },
        {
          file: 'sources/sidney-mcmillan-1900-census.jpg',
          thumb: 'sources/thumbs/sidney-mcmillan-1900-census.jpg',
          title: 'Sidney E., Adelaide & Lilly McMillan — 1900 U.S. Census (Rowell Twp., Marion Co., SC)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Rowell Township, Marion County, SC, ED 83, Sheet 8B (Ancestry / NARA)',
          notes: 'Dwelling 137, family 155, lines 85–91: Sidney E. McMillan (b. Feb. 1831, father born Scotland), wife Adelaide (b. Oct. 1840, NC, parents born NY; 10 children born, 8 living), and five unmarried children including Lilly (b. Dec. 1876, age 23).'
        },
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
      chartNotes: 'Dec. 9, 1859 Wilmington wedding notices (naming father D. Sherwood, Esq. & Rev. M. B. Grier; 1893 First Presbyterian memorial pp. 14, 16 confirms Grier’s Dec. 1859 Wilmington pastorate and City Hall worship after the Apr. 13, 1859 fire without establishing the wedding venue), Aug. 14, 1860 Marion census (p. 281, age 20, NC, marked married within year as of June 1 per 1860 Census Instructions — fitting Oct. 31, 1839 over 1900’s Oct. 1840; schoolteacher Elvira Sherwood, 24, NC lives in the household — plausible match to younger 1850 Wilmington Elvira with age gap, though neither schedule states sisterhood), 1900 Rowell census (10 children born / 8 living, parents both reported New York vs. NY/NJ in 1930; prints Oct. 1840 vs. Oct. 31, 1839), Nov. 1, 1931 92nd birthday reports (likely single correspondent; at youngest daughter Mrs. S. Cecil Miles’s home), and Aug. 19, 1933 State obituary lock her marriage, birth date, and children.',
      nextLookups: [
        'Search Rev. M. B. Grier’s returns, New Hanover marriage bonds for Dec. 6, 1859, 1860 NC Roll 907 (Wilmington pages), and trace father "D. Sherwood, Esq." (candidate Daniel Sherwood) and her NY/NJ-born parents in 1850–1860 Wilmington records (check Oakdale entries 605–606 death notices ~Sept. 30, 1883 & Dec. 26, 1867 without inferring parentage).'
      ],
      sources: [
        { label: 'The Daily Journal (Wilmington, NC) — McMillan–Sherwood Marriage Notice (Dec. 9, 1859, p. 2)', url: 'https://www.newspapers.com/image/95095660/' },
        { label: 'The Wilmington Daily Herald — McMillan–Sherwood Marriage Notice (Dec. 9, 1859, p. 2)', url: 'https://www.newspapers.com/image/56152434/' },
        { label: 'Peyton Harrison Hoge — History of First Presbyterian Church, Wilmington, NC (1893, pp. 14 & 16: Rev. M. B. Grier & 1859 Fire Context Lead)', url: 'https://static1.squarespace.com/static/590be125ff7c502a07752a5b/t/62000cd58812d625df365d76/1644170454251/Hoge%2C%2BPeyton%2BHarrison%2C%2BHistory%2Bof%2Bthe%2BFirst%2BPresbyterian%2BChurch%2C%2BWilmington%2C%2BN.C..pdf#page=11' },
        { label: '1860 U.S. Census — Marion District, SC, Schedule 1 p. 281 (Aug. 14: Sidney E., Adelaide, John & Elvira Sherwood, M653 r1223 n284, Internet Archive)', url: 'https://archive.org/download/populationschedu1223unix/page/n284.jpg' },
        { label: 'Eighth Census (1860) Instructions to U.S. Marshals (pp. 12–14, 16–20: June 1 Reference & Attestation Context Lead, NARA)', url: 'https://www.archives.gov/files/research/census/1860/1860-census-instructions.pdf#page=14' },
        { label: '1900 U.S. Census — Rowell Twp., Marion Co., SC (Sidney E., Adelaide & Lilly McMillan, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7602/images/4120568_00704' },
        { label: 'The Wilmington Messenger — Mrs. S. E. McMillan ("formerly a Miss Adelaide Sherwood, of this city") Visits Daughter (Mar. 24, 1904, p. 4)', url: 'https://www.newspapers.com/image/54005767/' },
        { label: 'The Sunday Record (Columbia, SC, p. 5-B) & Florence Morning News (p. 4) — 92nd Birthday at Marion (Nov. 1, 1931)', url: 'https://www.newspapers.com/image/744753914/' },
        { label: 'Florence Morning News — 92nd Birthday at Home of Youngest Daughter Mrs. S. Cecil Miles (Nov. 1, 1931, p. 4)', url: 'https://www.newspapers.com/image/983354190/' },
        { label: 'The State (Columbia, SC) — Mrs. Adelaide Sherwood McMillan Obituary (Aug. 19, 1933, p. 7 via Newspapers.com)', url: 'https://www.newspapers.com/image/748646798/' },
        { label: '1880 & 1930 U.S. Censuses (Marion County, SC) & 1967 SC Death Certificate of Lillie Bryant', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'owen-lafayette-herring',
      name: 'Owen Lafayette Herring',
      dates: 'Mar. 1839 – aft. 1900',
      birthYear: 1839,
      birthPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 5,
      status: 'verified',
      tagline: 'South Clinton farmer, heir of Owen Herring (1870) & husband of Sarah C. Boykin (m. Oct. 5, 1865)',
      summary: 'Born March 1839 in North Carolina (per the 1900 South Clinton Township census). Married Sarah C. Boykin in Sampson County on October 5, 1865 (officiated by Rev. H. McAlpin). Named as Lot 7 heir (232 acres in New Hanover County) in the July 5, 1870 estate land sale of Owen Herring deceased; enumerated farming in Clinton Township with wife Caroline and son Adrian in 1880, and widowed with daughter Julia and son Adrian in 1900.',
      tidbits: [
        {
          title: 'Oct. 5, 1865 Marriage Return & July 5, 1870 Estate Land Sale of Owen Herring Dec’d',
          text: 'Sampson County’s 1866 Record of Marriages (p. 3) directly certifies the October 5, 1865 marriage of Owen L. Herring and Sarah C. Boykin by Rev. H. McAlpin. Five years later, the July 5, 1870 Sampson Superior Court account of sales of the lands of Owen Herring dec’d (Estate Case 40) assigns Lot No. 7 (232 acres, New Hanover County) to heir Owen L. alongside siblings Thos. J., Ellen, Sarah, Geo. D., Julia F., Molcey, Margt. J., and John S.',
          confidence: 'verified'
        },
        {
          title: '1880 & 1900 Sampson County Censuses Lock March 1839 Birth & Son Adrian',
          text: 'Both the 1880 Clinton Township return (O. L. Herring, 41, wife Caroline, 41, son Adrian, 4) and the June 14, 1900 South Clinton schedule (widowed farmer Owen L. Herring, b. Mar. 1839, age 61, with daughter Julia, 26, and son Adrian, b. June 1876, 23, next door to Lewis Boykin) anchor Adrian’s paternal branch.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/herring-boykin-1865-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-boykin-1865-nc-marriage.jpg',
          title: 'Owen L. Herring & Sarah C. Boykin Marriage Certificate — Oct. 5, 1865 Sampson County, NC',
          year: 1865,
          type: 'marriage',
          citation: 'Record of Marriages in Sampson County, North Carolina, 1866, p. 3 (Ancestry)',
          notes: 'Certificate by Rev. H. McAlpin confirming marriage of Owen L. Herring and Sarah C. Boykin on October 5, 1865.'
        },
        {
          file: 'sources/owen-herring-1870-nc-land-sale.jpg',
          thumb: 'sources/thumbs/owen-herring-1870-nc-land-sale.jpg',
          title: 'Account of Sales of Lands of Owen Herring Dec’d (Lot 7: Owen L.) — July 5, 1870 Sampson County',
          year: 1870,
          type: 'probate',
          citation: 'Sampson County, NC Estate Case 40 — Owen Herring, Superior Court Spring Term 1870 land sale, July 5, 1870 (Ancestry)',
          notes: 'Lists nine lots/heirs of Owen Herring dec’d, assigning Lot No. 7 (232 acres in New Hanover County, sold to Thos. J. Herring for $180) to Owen L.'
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
          file: 'sources/owen-adrian-herring-1900-census.jpg',
          thumb: 'sources/thumbs/owen-adrian-herring-1900-census.jpg',
          title: 'Owen L. Herring With Julia & Adrian (b. June 1876) — 1900 U.S. Census (South Clinton, NC)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, South Clinton Township, Sampson County, NC, ED 103, Sheet 11A (NARA T623 roll 1217)',
          notes: 'Dwelling 190/183, lines 9–13: widowed farmer Owen L. Herring (b. Mar. 1839, age 61) with daughter Julia (26) and son Adrian (b. June 1876, age 23, single, farm laborer), enumerated three months before Adrian’s Sept. 1900 marriage; Lewis Boykin lives next door.'
        }
      ],
      chartNotes: 'Oct. 5, 1865 Sampson marriage return proves Owen L. Herring & Sarah C. Boykin; July 5, 1870 Sampson Superior Court land sale proves Owen L. as an heir of Owen Herring dec’d; paired 1880 Clinton Twp. public frames (T9 r981 n495 & left margin of n496 [counts once with atlas copy]: O. L. 41, Caroline 41, 7 children incl. Hubbard [?] 10, Julia 8, Adrian 4, Mabel 1; cols. 25–26 NC parental birthplaces, col. 24 clipped) and 1900 South Clinton census (cols. 25–28 O, F, F, 138 = owned farm free of mortgage, farm schedule 138) lock birth month Mar. 1839 and widowhood. Middle name "Lafayette" remains an expansion of initial "L." pending full-name record. Caveated collateral leads: nine Eastern Baptist Association minutes (1890, 1891, 1896, 1897, 1899, 1903, 1904, 1906 & 1908; 1889 lists Boykin delegates without Herring; 1894 had no roll) enroll initials-only Boykin’s Chapel delegate "O. L. Herring" without full name or authorship; 1909–1912 Eastern Association minutes explain the subsequent delegate gap — Boykin’s Chapel was explicitly unrepresented in 1909 & 1910 (distinct "C. L. Herring" at Beulah Chapel cannot be substituted) and left blank in 1911 (p. 16 appoints J. B. Newton to visit), and in Oct. 1912 (p. 14) after consulting leading members Newton moved to drop Boykin’s Chapel from the Association roll (p. 17 obituary report does not name O. L.; proves neither congregation closure nor death by 1909). SEPARATE 1910 PETERSON TEST LEAD: testing the July 25, 1912 News Dispatch mention of daughter "Mrs. Amma Peterson" (Parkersburg), the 1910 Lisbon Twp. census (T624 r1132 ED 86 s4A n876, household 38) shows head Amma Peterson was MALE (44, M2) with wife Olivia V. (26, M1, m. 3 yrs, sons Henry 2 & Howard J. 5/12) — no maiden name or Herring link appears, Lisbon differs from Parkersburg, and Olivia does not appear in Owen’s 1900 household (do NOT attach Olivia as a daughter without a ~1907 marriage license or Henry/Howard NC death certs). NCGS Sampson estate index lists unexamined "Herring, O L (1913)" (locator lead only).',
      nextLookups: [
        'Inspect the Sampson County estate file indexed as "Herring, O L (1913)" (FamilySearch collection 1911121 / NC Archives — check for grandchildren), seek the ~1906–08 Sampson marriage license for Amma & Olivia V. Peterson (plus Henry S. 1968 & Howard J. 1960 NC death certs) before attaching any Peterson daughter, and trace father Owen Herring (d. by 1870) back to colonial Herring branches.',
        'Check J. B. Newton’s 1911–12 papers and surviving Boykin’s Chapel annual letters behind the 1890–1912 Eastern Baptist Association rolls to confirm whether delegate "O. L. Herring" was Owen L. Herring.'
      ],
      sources: [
        { label: 'Sampson County, NC Record of Marriages (Oct. 5, 1865 — Owen L. Herring & Sarah C. Boykin, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_342856-00004' },
        { label: 'Sampson County Estate Case 40 — Owen Herring Land Sale (July 5, 1870, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_01309' },
        { label: '1880 U.S. Census — Clinton Twp., Sampson Co., NC (ED 189 p. 20, lines 33–41: O. L., Caroline & Adrian Herring, NARA T9 r981 n495, Internet Archive)', url: 'https://archive.org/download/10thcensus0981unit/page/n495.jpg' },
        { label: '1880 U.S. Census — Clinton Twp., Sampson Co., NC (ED 189 p. 20 Left Strip of p. 21: Parental Birthplaces NC, NARA T9 r981 n496, Internet Archive)', url: 'https://archive.org/download/10thcensus0981unit/page/n496.jpg' },
        { label: '1900 U.S. Census — South Clinton Twp., Sampson Co., NC (Owen L. & Adrian Herring, Internet Archive)', url: 'https://archive.org/download/12thcensusofpopu1217unit/page/n459.jpg' },
        { label: '1910 U.S. Census — Lisbon Twp., Sampson Co., NC (ED 86 Sheet 4A: Amma [Male] & Olivia V. Peterson — Unconfirmed Daughter-Test Lead Only, Internet Archive)', url: 'https://archive.org/download/13thcensus1910po1132unit/page/n876.jpg' },
        { label: 'NC Genealogical Society — Sampson County Estate Files Index ("Herring, O L (1913)", locator lead)', url: 'https://www.ncgenealogy.org/north-carolina-estate-files-sampson-county-index/' },
        { label: 'Eastern Baptist Association Minutes (Oct. 8, 1889, Concord, PDF p. 2 — Boykin’s Chapel Boykin Delegates Comparison Lead, Internet Archive)', url: 'https://archive.org/download/eastern-baptist-association-1889/Eastern_Baptist_Association_1889.pdf#page=2' },
        { label: 'Eastern Baptist Association Minutes (Oct. 7, 1890, Riley’s Creek, PDF p. 3 — Boykin’s Chapel Delegate "O. L. Herring", Lead, Internet Archive)', url: 'https://archive.org/download/eastern-baptist-association-1890/Eastern_Baptist_Association_1890.pdf#page=3' },
        { label: 'Eastern Baptist Association Minutes (Oct. 6, 1891, Dobson’s Chapel, PDF p. 3 — Boykin’s Chapel Delegate "O. L. Herring", Lead, Internet Archive)', url: 'https://archive.org/download/eastern-baptist-association-1891/Eastern_Baptist_Association_1891.pdf#page=3' },
        { label: 'Eastern Baptist Association Minutes (Oct. 6, 1896, Island Creek, PDF p. 3 — Boykin’s Chapel Delegate "O. L. Herring", Lead, Internet Archive)', url: 'https://archive.org/download/eastern-baptist-association-1896/Eastern_Baptist_Association_1896.pdf#page=3' },
        { label: 'Eastern Baptist Association Minutes (Oct. 5, 1897, Kenansville, PDF p. 5 — Boykin’s Chapel delegate "O. L. Herring", lead)', url: 'https://archive.org/download/eastern-baptist-association-1897/Eastern_Baptist_Association_1897.pdf#page=5' },
        { label: 'Eastern Baptist Association Minutes (Oct. 3, 1899, Mount Holly, PDF p. 5 — Boykin’s Chapel delegate "O. L. Herring", lead)', url: 'https://archive.org/download/eastern-baptist-association-1899/Eastern_Baptist_Association_1899.pdf#page=5' },
        { label: 'Eastern Baptist Association Minutes (Oct. 6, 1903, Rose Hill, PDF p. 5 — Boykin’s Chapel delegate "O. L. Herring", lead)', url: 'https://archive.org/download/eastern-baptist-association-1903/Eastern_Baptist_Association_1903.pdf#page=5' },
        { label: 'Eastern Baptist Association Minutes (Oct. 4, 1904, New Hope, PDF p. 3 — Boykin’s Chapel delegate "O. L. Herring", lead)', url: 'https://archive.org/download/eastern-baptist-association-1904/Eastern_Baptist_Association_1904.pdf#page=3' },
        { label: 'Eastern Baptist Association Minutes (Oct. 9, 1906, Lisbon, PDF p. 4 — Boykin’s Chapel delegate "O. L. Herring", lead)', url: 'https://archive.org/download/eastern-baptist-association-1906/Eastern_Baptist_Association_1906.pdf#page=4' },
        { label: 'Eastern Baptist Association Minutes (Oct. 6, 1908, Warsaw, PDF p. 4 — Boykin’s Chapel delegate "O. L. Herring", lead)', url: 'https://archive.org/download/eastern-baptist-association-1908/Eastern_Baptist_Association_1908.pdf#page=4' },
        { label: 'Eastern Baptist Association Minutes (Oct. 5–7, 1909, Corinth, PDF p. 4 — Boykin’s Chapel Not Represented; C. L. Herring Separate — Context Lead, Internet Archive)', url: 'https://archive.org/download/eastern-baptist-association-1909/Eastern_Baptist_Association_1909.pdf#page=4' },
        { label: 'Eastern Baptist Association Minutes (Oct. 4–6, 1910, Bethel, PDF p. 4 — Boykin’s Chapel Not Represented — Context Lead, Internet Archive)', url: 'https://archive.org/download/eastern-baptist-association-1910/Eastern_Baptist_Association_1910.pdf#page=4' },
        { label: 'Eastern Baptist Association Minutes (Oct. 3–5, 1911, Rowan, PDF p. 10 / p. 16 — J. B. Newton Appointed to Visit Boykin’s Chapel — Context Lead, Internet Archive)', url: 'https://archive.org/download/eastern-baptist-association-1911/Eastern_Baptist_Association_1911.pdf#page=10' },
        { label: 'Eastern Baptist Association Minutes (Oct. 7–9, 1912, Bear Marsh, PDF p. 9 / pp. 14 & 17 — Boykin’s Chapel Dropped From Roll; O. L. Unnamed in Obituaries — Context Lead, Internet Archive)', url: 'https://archive.org/download/eastern-baptist-association-1912/Eastern_Baptist_Association_1912.pdf#page=9' },
        { label: '1880 U.S. Federal Census (Clinton, Sampson County, NC)', url: 'https://www.ancestry.com/' }
      ]
    },

    {
      id: 'sarah-caroline-boykin',
      name: 'Sarah Caroline (Boykin) Herring',
      maidenName: 'Boykin',
      nicknames: ['Caroline'],
      dates: 'm. Oct. 5, 1865 – bef. June 1900',
      birthPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 5,
      status: 'verified',
      tagline: 'Married Owen L. Herring on Oct. 5, 1865 in Sampson County; mother of Adrian Herring',
      summary: 'Sampson County’s 1866 Record of Marriages (p. 3) directly certifies the marriage of Sarah C. Boykin and Owen L. Herring on October 5, 1865 by Rev. H. McAlpin. Enumerated as Caroline (41, born N.C.) alongside husband O. L. Herring and four-year-old son Adrian in the 1880 Clinton Township census; deceased before June 14, 1900, when Owen L. Herring appears as a widower.',
      tidbits: [
        {
          title: 'Oct. 5, 1865 Sampson County Marriage Record Verifies Boykin Maiden Name',
          text: 'The Sampson County marriage certificate (1866 book, p. 3, Rev. H. McAlpin) proves maiden name Boykin and middle initial "C." ("Sarah C. Boykin"), matching "Caroline" on the 1880 Clinton Township census; next-door neighbor Lewis Boykin (b. May 1832) in Owen L.’s 1900 South Clinton census points directly to her Boykin kin.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/herring-boykin-1865-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-boykin-1865-nc-marriage.jpg',
          title: 'Owen L. Herring & Sarah C. Boykin Marriage Certificate — Oct. 5, 1865 Sampson County, NC',
          year: 1865,
          type: 'marriage',
          citation: 'Record of Marriages in Sampson County, North Carolina, 1866, p. 3 (Ancestry)',
          notes: 'Certificate by Rev. H. McAlpin confirming marriage of Owen L. Herring and Sarah C. Boykin on October 5, 1865.'
        },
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
      chartNotes: 'Oct. 5, 1865 Sampson County marriage certificate directly proves Sarah C. Boykin’s marriage to Owen L. Herring (by Rev. H. McAlpin); paired 1880 Clinton Twp. public frames (T9 r981 n495 & left margin of n496 [counts once with atlas copy]) record wife Caroline (41, keeping house, parents born NC in cols. 25–26; col. 24 clipped; neighboring Boykins cannot prove Caroline’s parentage), and Owen L. appears widowed in June 1900, bounding her death between 1880 and June 1900. COMPETING FAMILY EXCLUSION (Sampson probate packets, films 007673179, 007640048 & 004772414): Inspection of six Sampson Boykin estate/will packets seals the exclusion of the 1860 Family 288 "Sarah, 23" (and tests John C.’s household): (1) March 15, 1865 signed loose will of Sarah Boykin (007640048 fr. 99–102) & Will Book pp. 84–85 copy (004772414 fr. 349–350, naming nephew Tobias Underwood & guardian David Underwood); (2) loose estate packet (007673179 fr. 817–825, wrapper "Sarah C Boykin") dating the $932 estate sale to **September 1865** — BEFORE Owen Herring’s Oct. 5, 1865 wedding (NEVER assign that will, bond, or wrapper to Sarah Caroline!); (3) frames 826–836 ("Solomon Boykin, 1859") resolving the "S. Boykin" docket via the Mar. 28, 1867 Solomon Boykin writ; (4) John Boykin Sr.’s estate (fr. 786–799) & John C. Boykin’s estate (fr. 800–813: heirs omit Caroline/Herring). Collateral Clinton Boykin census & chapel comparison leads (1870–1889, cited only): 1870 Clinton (M593 r1159 pp. 200–201, img. 402/404: Wm. H. & John C. Boykin w/ Sophia Faircloth 75 [matching 1860 p. 46!], and Lewis M. Boykin w/ Horace near Herring fam. 177), 1880 Clinton ED 189 p. 17 fam. 140 (Wm. H. Boykin 50, Sophia Faircloth 85, and **nephew Horace Boykin 23** — possible bridge between the two Boykin groups, though Horace’s ages 4/12/23/45 across 1860–1900 are uneven and exact kinship path is open), 1880 Clinton ED 189 p. 18 fam. 145 (Lewis M. Boykin 47, Lizzie 42; Horace absent; Owen & Caroline on p. 20), and Oct. 8, 1889 Eastern Baptist Association Boykin’s Chapel delegates L. M., J. L. & Horace Boykin. Caveated 1860 census leads remain open pending signed land deeds linking Sarah Caroline/Carrie Herring to her actual Boykin parents.',
      nextLookups: [
        'Inspect untested Sampson probate frames 007673179 fr. 814–816 (between John C. and Sarah; verify docket before assuming Mary Boykin 1894), prioritize Mary Boykin’s 1894 distribution and 1865–1900 grantor deeds signed by Owen L. and Sarah C. / Carrie Herring (testing against Spell lands), plus David D. (1898) and Bias Underwood (1910) packets.'
      ],
      sources: [
        { label: 'Sampson County, NC Record of Marriages (Oct. 5, 1865 — Owen L. Herring & Sarah C. Boykin, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_342856-00004' },
        { label: '1880 U.S. Census — Clinton Twp., Sampson Co., NC (ED 189 p. 20, lines 33–41: O. L., Caroline & Adrian Herring, NARA T9 r981 n495, Internet Archive)', url: 'https://archive.org/download/10thcensus0981unit/page/n495.jpg' },
        { label: '1880 U.S. Census — Clinton Twp., Sampson Co., NC (ED 189 p. 20 Left Strip of p. 21: Parental Birthplaces NC, NARA T9 r981 n496, Internet Archive)', url: 'https://archive.org/download/10thcensus0981unit/page/n496.jpg' },
        { label: 'Sampson County Wills — Sarah Boykin Will (Mar. 15 / Nov. Term 1865, film 007640048 fr. 99–102 — EXCLUSION: Different Sarah Who Died 1865, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640048_00099' },
        { label: 'Sampson County Estate Papers — Sarah Boykin Loose Estate (Sept. 1865 $932 Sale Precedes Oct. 5 Wedding, film 007673179 fr. 817–825 — EXCLUSION, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007673179_00817' },
        { label: 'Sampson County Will Book pp. 84–85 — Sarah Boykin Recorded Will & Nov. 1865 Proof (David Underwood Gdn of Tobias, film 004772414 fr. 349–350 — EXCLUSION, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/004772414_00349' },
        { label: 'Sampson County Estate Papers — Solomon Boykin 1859 Writs (Mar. 28, 1867 Writ Resolves "S. Boykin" Docket, film 007673179 fr. 826–836 — Exclusion Aid, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007673179_00826' },
        { label: 'Sampson County Estate Papers — John Boykin Sr. (1864 Division & May 1867 Settlement, film 007673179 fr. 786–799 — Competing Family Lead/Exclusion, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007673179_00786' },
        { label: 'Sampson County Estate Papers — John C. Boykin (1871–73, film 007673179 fr. 800–813: Heirs Omit Caroline/Herring — Competing Family Lead, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007673179_00800' },
        { label: '1860 U.S. Census Schedule 1 — Clinton District, Sampson Co., NC (M653 roll 913, pp. 42, 45–46: Caroline 21 vs. Sarah 23 & Rev. Hugh McAlpin, lead)', url: 'https://archive.org/download/populationschedu913unit/populationschedu913unit.pdf#page=277' },
        { label: '1860 U.S. Census Schedule 2 — Clinton District, Sampson Co., NC (M653 roll 926, pp. 27–28: Caroline Boykin entry, unconfirmed identity lead)', url: 'https://archive.org/download/populationschedu926unit/populationschedu926unit.pdf#page=320' },
        { label: '1870 U.S. Census — Clinton, Sampson Co., NC (M593 r1159 pp. 200–201: Wm. H./John C. Boykin w/ Sophia Faircloth & Lewis M. Boykin — Collateral Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu1159unit/populationschedu1159unit.pdf#page=404' },
        { label: '1880 U.S. Census — Clinton, Sampson Co., NC (ED 189 p. 17: Wm. H. Boykin, Sophia Faircloth & Nephew Horace Boykin — Collateral Bridge Lead, Internet Archive)', url: 'https://archive.org/download/10thcensus0981unit/10thcensus0981unit.pdf#page=493' },
        { label: '1880 U.S. Census — Clinton, Sampson Co., NC (ED 189 p. 18: Lewis M. & Lizzie Boykin — Collateral Lead, Internet Archive)', url: 'https://archive.org/download/10thcensus0981unit/10thcensus0981unit.pdf#page=494' },
        { label: 'Eastern Baptist Association Minutes (Oct. 8, 1889, Concord, PDF p. 2 — Boykin’s Chapel L. M., J. L. & Horace Boykin Comparison Lead, Internet Archive)', url: 'https://archive.org/download/eastern-baptist-association-1889/Eastern_Baptist_Association_1889.pdf#page=2' },
        { label: 'NC Genealogical Society — Sampson County Estate Files Index (Boykin locators: John 1867, John C 1871, Sarah 1865)', url: 'https://www.ncgenealogy.org/north-carolina-estate-files-sampson-county-index/' },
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
      tagline: 'Holmes Riflemen farmer captured May 12, 1864 near Spotsylvania, released at Elmira June 1865 & Sampson executor',
      summary:
        'Enumerated at age 18 with parents Joseph and Elizabeth Herring in June 1860 (Honeycutts, Sampson County), Joseph B. Herring enlisted May 9, 1861 in Capt. Owen L. Chesnutt’s Holmes Riflemen (Co. F, 20th N.C. Infantry). His compiled service record and Elmira Register No. 2 (p. 206) trace wounds at Cold Harbor, Chancellorsville, and Gettysburg, capture near Spotsylvania on May 12, 1864, transfer from Point Lookout to Elmira, and release in June 1865 (June 30 on Elmira Register No. 2 vs. June 23 on his Oath of Allegiance card). Married Emily Underwood on Feb. 25, 1869 (Sampson Register naming all four parents), shared in father Joseph’s 1880 estate, served as executor of father-in-law Jacob Underwood’s 1896 will, and died July 17, 1922.',
      tidbits: [
        {
          title: 'Full Civil War Trail: Co. F Roll, May 12, 1864 Spotsylvania Capture & Two Elmira POW Registers (June 23 vs. 30, 1865)',
          text: 'Expanded NARA CMSR cards, Elmira Register No. 2 (p. 206, prisoner #7705), and a second prison register — Elmira Prisoner Register A.R. 6 (NARA M598 roll 67, vol. 222, p. 150, line 14: faint "Herring[s], J. B.", Co. F, 20th NC, #7705, ref. p. 206, Aug. 14, 1864 arrival, left margin "Released June 23-65") — trace Pvt. J. B. Herring from his May 9, 1861 Clinton enlistment through wounds at Cold Harbor, Chancellorsville, and Gettysburg (July 1863), capture near Spotsylvania on May 12, 1864, Point Lookout transfer, and Elmira imprisonment. Register A.R. 6 corroborates his June 23, 1865 Oath of Allegiance release day (6 ft. 1½ in., G.O. No. 109) while preserving the conflict with the June 30, 1865 CMSR abstract copied from Register No. 2 (clerk records, no verified autograph). A provisional financial lead in Elmira Ledger B (M598 vol. 231, p. 50; cross-referenced to Blotter No. 2 p. 3, vol. 233) records an account for "J. B. Herring" totaling $5.55 (credits Aug. 17, 1864 $3.55 [20 NC] & Sept. 10 $2.00; four sutler-order debits — no company or prisoner number on the ledger). Note: separate Company I Gettysburg hospital cards in the NARA packet must be evaluated independently.',
          confidence: 'verified'
        },
        {
          title: 'Feb. 25, 1869 Marriage Register (All 4 Parents Named) & 1880/1896 Probate Anchors',
          text: 'Sampson County’s Marriage Register locks the February 25, 1869 marriage of Joseph B. Herring and Emily Underwood at J. Underwood’s (by J. M. Mosely, JP), naming both sets of parents: Joseph & Elizabeth Herring and Jacob & Mary J. Underwood. He appears as child Joseph B. Herring in his father’s April 5, 1880 probate application and was appointed sole executor in Jacob Underwood’s June 17, 1896 will (proved Dec. 12, 1896).',
          confidence: 'verified'
        },
        {
          title: '1922 NC Death Certificate & Birth-Year Conflict (1842 vs. 1844)',
          text: 'Sampson County Death Register No. 8 confirms death on July 17, 1922 in Roseboro (burial at McGee Church Cemetery), wife Emily Jane Herring, informant Mrs. Myrtle Herring, and parents Joseph Herring and Elizabeth McPhail — giving a March 30, 1844 birth (age 78) that conflicts by roughly two years with age 18 on both the June 9, 1860 census and June 1861 muster roll (~1842).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/joseph-herring-1860-census.jpg',
          thumb: 'sources/thumbs/joseph-herring-1860-census.jpg',
          title: 'Joseph & Elizabeth Herring With Joseph B. (18) & Rufus K. (12) — 1860 U.S. Census (Honeycutts, NC)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Honeycutts District, Northern Division, Sampson County, NC, p. 13 (Ancestry / NARA)',
          notes: 'Dwelling 106, family 94, lines 17–27: farmer Joseph Herring (58, $5,000 real / $10,000 personal), Elizabeth (48), Alexander (20), Joseph B. (18), Erastas (15), Rufus K. (12), Edward (10), Barsheba A. E. (9), Mary C. (7), Allmana H. (2), and seamstress Mary E. Jackson (18).'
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
          file: 'sources/joseph-boon-herring-1863-cmsr-roll.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1863-cmsr-roll.jpg',
          title: 'Pvt. J. B. Herring CMSR — Co. F Roll to Oct. 1, 1863 (Cold Harbor, Chancellorsville, Gettysburg)',
          year: 1863,
          type: 'military',
          citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Card 653 / PDF p. 7 (Fold3)',
          notes: 'Records Sampson County volunteer, age 18, entered May 9, 1861, wounded at Cold Harbor and Chancellorsville, and wounded and captured at Gettysburg, July 1863.'
        },
        {
          file: 'sources/joseph-boon-herring-cmsr-p20-gettysburg.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-cmsr-p20-gettysburg.jpg',
          title: 'Pvt. Joseph \'Boon\' Herring CMSR — July 1863 Gettysburg Wound Register (G.S. Heel)',
          year: 1863,
          type: 'military',
          citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Page 20 (Fold3)',
          notes: 'Filed as Boone Herring. The register card records a heel wound and transfer to a general hospital. Compare separate Co. I Gettysburg hospital cards independently.'
        },
        {
          file: 'sources/joseph-boon-herring-1865-elmira-register.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1865-elmira-register.jpg',
          title: 'J. B. Herrings (Co. F, 20th NC) — Elmira Prison Register No. 2, p. 206 (Released June 30, 1865)',
          year: 1865,
          type: 'military',
          citation: 'NARA M598 Roll 65, Selected Records of the War Dept. Relating to Confederate Prisoners of War — Elmira, NY, Register No. 2, p. 206 (Ancestry)',
          notes: 'Fifth entry from bottom: Herrings, J. B., Pvt., Co. F, 20th N.C., captured Near Spottsylvania May 12, 1864, Released June 30, 1865 (preserving discrepancy with June 23 oath card & Register A.R. 6).'
        },
        {
          file: 'sources/joseph-boon-herring-1865-elmira-ar6-p150.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1865-elmira-ar6-p150.jpg',
          title: 'J. B. Herring[s] (#7705, Co. F, 20th NC) — Elmira Prisoner Register A.R. 6, p. 150 (Released June 23, 1865)',
          year: 1865,
          type: 'military',
          citation: 'NARA RG 109, M598 Roll 67, Vol. 222 — Elmira Prisoner Register A.R. 6, manuscript p. 150, line 14 (Internet Archive)',
          notes: 'Records prisoner no. 7705 (faint Herring[s], J. B., Co. F, 20th NC, ref. p. 206, Aug. 14, 1864) with left-margin notation "Released June 23-65" — corroborating the June 23 oath card against June 30 on the general register abstract; clerk entry, no prisoner signature.'
        },
        {
          file: 'sources/joseph-boon-herring-cmsr-p19-elmira-oath.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-cmsr-p19-elmira-oath.jpg',
          title: 'Pvt. Joseph \'Boon\' Herring CMSR — June 23, 1865 Elmira POW Oath of Allegiance',
          year: 1865,
          type: 'military',
          citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Page 19 (Fold3)',
          notes: 'Records oath sworn and release June 23, 1865 under G.O. No. 109 (compare June 30 release on Elmira Register No. 2, p. 206).'
        },
        {
          file: 'sources/herring-underwood-1869-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-underwood-1869-nc-marriage.jpg',
          title: 'Joseph B. Herring & Emily Underwood Marriage Register (All 4 Parents Named) — Feb. 25, 1869 Sampson County',
          year: 1869,
          type: 'marriage',
          citation: 'Sampson County, NC Marriage Register, Feb. 25, 1869 (Ancestry)',
          notes: 'Row 16: Joseph B. Herring (parents Joseph & Elizabeth Herring) and Emily Underwood (parents Jacob & Mary J. Underwood), married Feb. 25, 1869 at J. Underwood’s by J. M. Mosely, JP.'
        },
        {
          file: 'sources/joseph-herring-1880-nc-estate.jpg',
          thumb: 'sources/thumbs/joseph-herring-1880-nc-estate.jpg',
          title: 'Joseph Herring Estate Administration Application (Names Widow Elizabeth, Joseph B. & Rufus K.) — Apr. 5, 1880',
          year: 1880,
          type: 'probate',
          citation: 'Sampson County, NC Probate Court — Application for Letters of Administration, Estate of Joseph Herring, Apr. 5, 1880 (Ancestry)',
          notes: 'Sworn by Isaiah Herring before Judge D. A. Culbreth (~$850 estate), naming widow Elizabeth Herring and children Isaiah, Alexander, Joseph B., Rufus K., Edward, Bashaba Ann Elizabeth Beaman, Mary C., and Almana H. Herring.'
        },
        {
          file: 'sources/jacob-underwood-1896-nc-will.jpg',
          thumb: 'sources/thumbs/jacob-underwood-1896-nc-will.jpg',
          title: 'Jacob Underwood Will (Names J. B. Herring Executor & Daughter Emily J. Herring) — 1896 Sampson County',
          year: 1896,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Jacob Underwood, text page 2, 1896 (Ancestry)',
          notes: 'Names executor strictly by initials (J. B. Herring) and residuary daughters Emily J. Herring, Mary L. Caison, Frances E. Cooper, and Leah J. Crumpler; expresses testamentary intent without establishing qualification or final distributions.'
        },
        {
          file: 'sources/jacob-underwood-1896-nc-probate.jpg',
          thumb: 'sources/thumbs/jacob-underwood-1896-nc-probate.jpg',
          title: 'Probate of Will of Jacob Underwood (Exhibited by Executor J. B. Herring) — Dec. 12, 1896 Sampson County',
          year: 1896,
          type: 'probate',
          citation: 'Sampson County, NC Superior Court — Probate of Will of Jacob Underwood, Dec. 12, 1896 (Ancestry)',
          notes: 'Will dated June 17, 1896 presented by J. B. Herring (initials only) and proved Dec. 12, 1896 by witnesses R. M. Crumpler and R. C. Turlington before Clerk W. K. Pigford; supports Jacob’s signature on p. 3 without proving body penmanship or whether J. B. qualified.'
        },
        {
          file: 'sources/joseph-boon-herring-1920-census.pdf',
          title: 'Joseph B. & Emily J. Herring (Honeycutts Twp.) — 1920 U.S. Census (Sampson County, NC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Honeycutts Township, Sampson County, NC, ED 85, Sheet 5B, lines 56–57 / 57–58 (NARA T625 roll 1322, PDF p. 159)',
          notes: 'Dwelling 80, family 83 (owned free), enumerated Jan. 1920: Joseph B. Herring (76, married, literate, None) and wife Emily J. (final digit uncertain, 66/68, married, literate, None) living alone; age 76 fits a March 1843 birth without resolving 1842 vs. 1844.'
        },
        {
          file: 'sources/joseph-boon-herring-1922-nc-death-cert.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1922-nc-death-cert.jpg',
          title: 'Pvt. Joseph "Boon" Herring — 1922 NC Certificate of Death',
          year: 1922,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (July 17, 1922)',
          notes: 'Birth year 1844 and age 78 differ from age 18 in the 1860 census and 1861 muster roll.'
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
          file: 'sources/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          thumb: 'sources/thumbs/rosa-myrtle-herring-1966-nc-death-cert.jpg',
          title: 'Rosa Myrtle Herring — 1966 NC Certificate of Death',
          year: 1966,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (Dec. 11, 1966)',
          notes: 'Filed under Myrtle H. Herring. The informant was Mrs. Janie Fisher. Her relationship is not specified here.'
        }
      ],
      chartNotes:
        'Birth year conflicts across primary records: age 18 in June 1860 census and June 1861 muster roll (~1842) vs. Mar. 30, 1844 on 1922 death cert. High-resolution NARA M270 roll 272 images (NAID 93491737, objects 93491761–93491762, images 2647–2648 — same underlying Form 18 Voucher No. 43 as Fold3 pp. 24–25, no separate transaction) show June 30, 1863 Camp receipt for $29 with a faint handwritten "J B Herring" on the lower-right payee line distinct from the certifying officer above (possible personal signature — compare against original oath Roll 66 sheet 4 before authenticating). Column-by-column re-reading of the Feb. 25, 1869 marriage register (row 16, clerk hand, no signatures) reads officiant "J M Moseley [?] JP" (justice of the peace, not a minister; compare 1869 Branson’s NC Directory p. 144 listing Sampson treasurer James M. Moseley — keep JP forename unexpanded pending commission/loose return) and place "J Underwood" (compare Mar. 7 Reynolds entry spelling out "Jacob Underwood" in place column — no church/address stated). Elmira release date also conflicts across prison records: June 23, 1865 appears on THREE aligned sources — Elmira Register A.R. 6 (M598 r67 vol. 222 p. 150, prisoner #7705, ref. p. 206), Elmira O.C.G.P. Register (M598 r66 vol. 221 p. 122, H 494 line 14, faint surname matched via Hoyle/Howard/Harp sequence, "Released June 23d 1865", G.O. 109), and his Oath of Allegiance card (Roll 66 sheet 4 — note M598 guide pp. xix–xx confirms "Roll 66" is NOT M598 reel 66!) — whereas the CMSR abstract from Elmira Register No. 2 (p. 206, same opening as Co. D prisoner #7696 F. D. Bryant — no acquaintance inferred) gives June 30, 1865, and Elmira camp morning reports (M598 r68 vol. 226, June 19–July 1, 1865) record aggregate releases on both June 24 and July 1 without naming individuals. Elmira Ledger B p. 50 (M598 vol. 231, linked to Blotter No. 2 vol. 233 p. 3: $3.55 Aug. 17 & $2.00 Sept. 10, 1864 credits / $5.55 sutler debits) is a provisional account lead lacking company or prisoner number. Compare separate Co. I Gettysburg hospital cards independently before assigning them to the Co. F soldier. Additional primary Sampson County estate-sale papers for father Joseph Herring (film 007384325, cited only): the May 5, 1880 working sale list (fr. 920–923), June 30, 1880 sworn joint sale return of Isaiah and Elizabeth A. Herring (fr. 924–927), and Jan. 22, 1883 uncollected-debt sale / Jan. 31 settlement filing (fr. 917–919, 937; Book of Settlements pp. 363–364) all list buyer "J. B. Herring" (initials only, recorder entries without purchaser signature). In Jacob Underwood’s June 17, 1896 will and Dec. 12, 1896 probate proof, he likewise appears strictly by initials ("J. B. Herring") as named executor and presenter; those scans alone do not establish whether he qualified or record final distributions.',
      nextLookups: [
        'Seek the original Feb. 25, 1869 loose marriage license/return (comparing Mar. 7 Reynolds return for place and officiant J M Moseley JP), locate the original signed June 23, 1865 Elmira oath sheet (Roll 66 sheet 4, NARA RG 109 — to compare against the faint "J B Herring" payee line on June 30, 1863 Voucher No. 43 img. 2648) and Elmira Cash Book 3 p. 8 (for the Sept. 10, 1864 $2.00 Ledger B entry), and check Sampson County family Bible or church entries to resolve the 1842 vs. 1844 birth year.'
      ],
      sources: [
        { label: '1860 U.S. Census — Honeycutts, Sampson Co., NC (Joseph Herring Household, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7667/images/4237519_00341' },
        { label: 'Fold3 / NARA Compiled Military Service Records (CMSR — Co. F, 20th NC Infantry, File 35765526)', url: 'https://www.fold3.com/file/35765526' },
        { label: 'NARA M270 Roll 272 — Co. F, 20th NC Voucher No. 43 Docket Naming J. B. Herring (NAID 93491737 img. 2647 — High-Res Duplicate of CMSR p. 24)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0272/M270_0272/images/2647.jpg' },
        { label: 'NARA M270 Roll 272 — Co. F, 20th NC Form 18 Pay Receipt, June 30, 1863 ($29, Faint Lower-Right "J B Herring" Payee Line, NAID 93491737 img. 2648)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M270-ServRecConfedSold_NCarolina/0001/M270_0272/M270_0272/images/2648.jpg' },
        { label: 'NARA M598 Roll 65 — Elmira Prison Register No. 2, p. 206 (J. B. Herrings, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1124/images/M598_65-0254' },
        { label: 'NARA M598 Roll 66 (Vol. 221) — Elmira O.C.G.P. Register p. 122, H 494 (Probable J. B. Herring, Released June 23, 1865 — Sequence Lead, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0066unit/selectedrecordso0066unit.pdf#page=153' },
        { label: 'NARA M598 Roll 67 (Vol. 222) — Elmira Prisoner Register A.R. 6, p. 150 (J. B. Herring[s] #7705, Released June 23, 1865, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0067unit/selectedrecordso0067unit.pdf#page=107' },
        { label: 'NARA M598 Roll 68 (Vol. 226) — Elmira Camp Morning Reports, June 19–July 1, 1865 (Aggregate Release Context Lead, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0068unit/selectedrecordso0068unit.pdf#page=441' },
        { label: 'NARA M598 Roll 70 (Vol. 231) — Elmira Prisoner Ledger B, p. 50 (J. B. Herring $5.55 Account — Provisional Lead, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0070unit/selectedrecordso0070unit.pdf#page=287' },
        { label: 'NARA M598 Roll 71 (Vol. 233) — Elmira Blotter No. 2 Title Linking Ledgers 137 & 138 (Context Lead, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0071unit/selectedrecordso0071unit.pdf#page=307' },
        { label: 'NARA M598 Microfilm Guide — Elmira Roll List pp. xix–xx (Vols. 218–235 Finding Aid, Internet Archive)', url: 'https://archive.org/download/selectedrecordso0071unit/selectedrecordso0071unit.pdf#page=23' },
        { label: 'Sampson County, NC Marriage Register — Joseph B. Herring & Emily Underwood (Feb. 25, 1869, J M Moseley JP, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_342856-00239' },
        { label: 'Branson’s NC Business Directory (1869, p. 144 — Sampson Treasurer James M. Moseley & Local Pastors Context Lead, DigitalNC)', url: 'https://lib.digitalnc.org/record/25524/files/dirnc_001887_000001.pdf#page=208' },
        { label: 'Sampson County Probate — Estate of Joseph Herring (Apr. 5, 1880, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00935' },
        { label: 'Sampson County Estate Papers — Joseph Herring May 5, 1880 Sale Working List (Buyer J. B. Herring, film 007384325 fr. 920–923, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00920' },
        { label: 'Sampson County Estate Papers — Joseph Herring June 30, 1880 Sworn Joint Sale Return (Buyer J. B. Herring, film 007384325 fr. 924–927, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00924' },
        { label: 'Sampson County Estate Papers — Joseph Herring Jan. 22, 1883 Debt Sale & Jan. 31 Settlement Filing (Bidder J. B. Herring, film 007384325 fr. 917–919, 937, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00917' },
        { label: 'Sampson County Original Wills — Jacob Underwood (June 17 / Dec. 12, 1896, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00781' },
        { label: '1920 U.S. Census — Honeycutts Twp., Sampson Co., NC (ED 85, Sheet 5B: Joseph B. & Emily J. Herring, Internet Archive)', url: 'https://archive.org/download/14thcensusofpopu1322unit/14thcensusofpopu1322unit.pdf#page=159' },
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
      tagline: 'Daughter of Jacob & Mary J. Underwood (1869 marriage, 1896 will & 1925 death cert)',
      summary:
        'Married Joseph B. Herring on February 25, 1869 at her father’s home in Sampson County (Marriage Register naming parents Jacob & Mary J. Underwood and Joseph & Elizabeth Herring). Named residuary daughter Emily J. Herring in Jacob Underwood’s June 17, 1896 will (proved Dec. 12, 1896, with husband J. B. Herring as executor), and documented on her Nov. 8, 1925 Sampson County death certificate (b. Mar. 18, 1850, parents Jacob Underwood and Mary Jane Parker).',
      tidbits: [
        {
          title: 'Triple Primary Proof of Parentage: 1869 Marriage, 1896 Will & 1925 Death Cert',
          text: 'Sampson County’s Feb. 25, 1869 Marriage Register (at J. Underwood’s, by J. M. Mosely, JP) names Emily Underwood’s parents Jacob & Mary J. Underwood; Jacob Underwood’s June 17, 1896 will names daughter Emily J. Herring as co-residuary heir and appoints J. B. Herring executor; and Register No. 30 (Nov. 8, 1925; informant D. M. Herring) confirms parents Jacob Underwood & Mary Jane Parker and burial at McGee’s Cemetery.',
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
          file: 'sources/herring-underwood-1869-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-underwood-1869-nc-marriage.jpg',
          title: 'Joseph B. Herring & Emily Underwood Marriage Register (All 4 Parents Named) — Feb. 25, 1869 Sampson County',
          year: 1869,
          type: 'marriage',
          citation: 'Sampson County, NC Marriage Register, Feb. 25, 1869 (Ancestry)',
          notes: 'Row 16: Joseph B. Herring (parents Joseph & Elizabeth Herring) and Emily Underwood (parents Jacob & Mary J. Underwood), married Feb. 25, 1869 at J. Underwood’s by J. M. Mosely, JP.'
        },
        {
          file: 'sources/jacob-underwood-1896-nc-will.jpg',
          thumb: 'sources/thumbs/jacob-underwood-1896-nc-will.jpg',
          title: 'Jacob Underwood Will (Names J. B. Herring Executor & Daughter Emily J. Herring) — 1896 Sampson County',
          year: 1896,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Jacob Underwood, text page 2, 1896 (Ancestry)',
          notes: 'Names residuary daughter Emily J. Herring and executor J. B. Herring (by initials only), alongside sisters Mary L. Caison, Frances E. Cooper, and Leah J. Crumpler; references an unnamed first wife without naming Emily’s mother.'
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
          file: 'sources/joseph-boon-herring-1920-census.pdf',
          title: 'Joseph B. & Emily J. Herring (Honeycutts Twp.) — 1920 U.S. Census (Sampson County, NC)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Honeycutts Township, Sampson County, NC, ED 85, Sheet 5B, lines 56–57 / 57–58 (NARA T625 roll 1322, PDF p. 159)',
          notes: 'Dwelling 80, family 83 (owned free), enumerated Jan. 1920: Joseph B. Herring (76, married, literate, None) and wife Emily J. (final digit uncertain, 66/68, married, literate, None) living alone; age 76 fits a March 1843 birth without resolving 1842 vs. 1844.'
        },
        {
          file: 'sources/joseph-boon-herring-1922-nc-death-cert.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1922-nc-death-cert.jpg',
          title: 'Pvt. Joseph "Boon" Herring — 1922 NC Certificate of Death',
          year: 1922,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (July 17, 1922)',
          notes: 'Birth year 1844 and age 78 differ from age 18 in the 1860 census and 1861 muster roll.'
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
        'Feb. 25, 1869 marriage register (column-by-column reading: row 16, clerk hand, no signatures — officiant reads "J M Moseley [?] JP", not minister [compare 1869 Branson’s Directory p. 144 Sampson treasurer James M. Moseley, forename kept unexpanded], place "J Underwood" [cf. Mar. 7 Reynolds entry spelling out "Jacob Underwood", no church/address], mothers under married surnames), Jacob Underwood’s 1896 will (naming residuary daughter Emily J. Herring and executor J. B. Herring by initials only, while leaving Jacob’s first wife and Emily’s mother unnamed — Mary Jane Parker comes from the 1869 register and 1925 death cert), 1920 Honeycutts census (living alone with Joseph B., age 76, home owned free; final digit of Emily’s age uncertain, 66/68), and 1925/1966 death certificates establish her parents, marriage, and daughter Myrtle; earlier Underwood and Thornton links are also backed by 1854, 1821, and 1807 Sampson estates. Additional Wave 35 readings & leads (cited only): (1) May 28, 1896 Sampson Democrat p. 3 ("Mrs. J. B. Herring of Honeycutts" visiting sister Mrs. A. B. Crumpler) & May 27, 1915 News Dispatch p. 2 ("A FRIEND." anonymous memorial for brother Junius Underwood listing sisters Mesdames Boone Herring of Honeycutts, Dan Cooper & A. B. Crumpler) link the same Honeycutts/Crumpler sister pair 19 years apart without printing Emily’s given name or proving her church membership (brother Junius’s conversion at ~14 Methodist -> Missionary Baptist is his own, not Emily’s); (2) 1984 NC Conference Methodist directory deed pointers (Clinton First Book 32 p. 156 Oct. 27, 1853 vs. church history July 5, 1854; McGee Book 28 p. 143 May 31, 1844 — parties unnamed, McGee burial does not prove church membership); (3) 1850 Sampson Northern Division p. 363 (M432 r644 n270, Spell family 57 handwriting comparison: Emely [?]/Elizabeth/Andrew vs. family 42 line 18 infant 2/12, which still looks closer to Anna than Emily despite Mar. 18 fitting 2/12 as of June 1).',
      nextLookups: [
        'Seek the original Feb. 25, 1869 loose marriage license/return (comparing Mar. 7 Reynolds return for place and officiant J M Moseley JP), inspect Sampson Circuit quarterly minutes (1862–69) & McGee burial/class rolls (Nov. 1925), check Clinton papers Nov. 9–26, 1925 & 1922–25 Confederate widow pension applications, and check the 1860 Sampson County census (Jacob Underwood household, family 89).'
      ],
      sources: [
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC, p. 363 (M432 r644 n270: Spell Family 57 Handwriting Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/page/n270.jpg' },
        { label: 'Sampson County, NC Marriage Register — Joseph B. Herring & Emily Underwood (Feb. 25, 1869, J M Moseley JP, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_342856-00239' },
        { label: 'Branson’s NC Business Directory (1869, p. 144 — Sampson Treasurer James M. Moseley & Local Pastors Context Lead, DigitalNC)', url: 'https://lib.digitalnc.org/record/25524/files/dirnc_001887_000001.pdf#page=208' },
        { label: 'Sampson County Original Wills — Jacob Underwood (June 17 / Dec. 12, 1896, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00781' },
        { label: 'The News Dispatch (Clinton, NC) — Junius Underwood Memorial Naming Sister Mrs. Boone Herring of Honeycutts (May 27, 1915, p. 2 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068085/1915-05-27/ed-1/seq-2.pdf' },
        { label: '1920 U.S. Census — Honeycutts Twp., Sampson Co., NC (ED 85, Sheet 5B: Joseph B. & Emily J. Herring, Internet Archive)', url: 'https://archive.org/download/14thcensusofpopu1322unit/14thcensusofpopu1322unit.pdf#page=159' },
        { label: 'NC Conference UMC Historical Directory — Sampson County Methodist Deed Pointers (Clinton First DB 32:156 & McGee DB 28:143 Lead)', url: 'https://nccumc.org/history/wp-content/uploads/sites/14/sampson20county.pdf' },
        { label: 'Find a Grave — McGee UMC Cemetery, Sampson County, NC (Emily Jane Underwood Herring)', url: 'https://www.findagrave.com/' },
        { label: 'FamilySearch — North Carolina Deaths (1925) & Sampson County Censuses', url: 'https://www.familysearch.org/' }
      ]
    },

    {
      id: 'rufus-king-herring-i',
      name: 'Rufus King Herring I',
      dates: '1848 – May 17, 1898',
      birthYear: 1848,
      deathYear: 1898,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Herring’s Township, Sampson County, NC',
      branch: 'herring',
      generation: 5,
      status: 'verified',
      tagline: 'Hall’s Twp. farmer & magistrate (d. May 17, 1898), son of Joseph Herring & father of Troy Isaiah Herring',
      summary:
        'Enumerated at age 12 alongside older brother Joseph B. Herring (18) in Joseph and Elizabeth Herring’s 1860 Honeycutts household, and named child and heir Rufus K. Herring in Joseph Herring’s April 5, 1880 Sampson County probate application (appearing as buyer Rufus / R. K. Herring at the May 5, 1880 estate sale). Married Paulina A. Westbrook in May 1878 (per Rev. G. T. Simmons’s March 7, 1912 Raleigh Christian Advocate memorial), farmed in Hall’s Township by June 14, 1880 (ED 195 p. 24D: Rufus K. 32, Polina A. 24, Vara 1, near Joel Jones), and was elected Justice of the Peace for Hall’s Township in 1885 and 1891 and election registrar in 1892. Died at his home in Herring’s Township on Tuesday evening, May 17, 1898 (Wilmington Morning Star, May 27, 1898, crediting the Clinton Democrat); widow Pauline’s Feb. 1, 1912 News Dispatch memorial and March 7, 1912 Advocate tribute confirm three surviving sons (incl. Troy I. & Rufus) and six daughters — locking the bridge to Medal of Honor hero Lt. Cmdr. Rufus Geddie Herring.',
      tidbits: [
        {
          title: 'May 17, 1898 Death Report, May 1878 Marriage & 1880 Hall’s Township Household',
          text: 'Three newly archived primary records anchor his adult life and exact death date: (1) June 14, 1880 Hall’s Township census (ED 195 p. 24D, dw. 217 fam. 279) enumerates farmer Rufus [K.?] Herring (32), wife Polina A. (24), and daughter Vara (1) six households from Joel Jones (p. 23 fam. 273); (2) The Morning Star (Wilmington, May 27, 1898, p. 2 col. 5, crediting the Clinton Democrat) reports Mr. Rufus K. Herring died at his home in Herring’s Township on Tuesday evening, May 17, 1898 after declining health (fitting his Oct. 1, 1898 widow’s year’s-support report and replacing the approximate "c. 1897" estimate from 1912); and (3) G. T. Simmons’s signed March 7, 1912 Raleigh Christian Advocate memorial for Sister Pauline A. Herring (d. Dunn Jan. 25, 1912 in 57th yr, Hopewell Church, Newton Grove Circuit) records her May 1878 marriage to Rufus K. Herring ("thirteen years ago," approximate interval) and three surviving sons plus six daughters (naming Miss Kate, editor of the Orphans’ Friend, and Miss Vara L., Littleton Female College). Together with Joseph Herring’s April 5, 1880 probate and Pauline’s Feb. 1, 1912 News Dispatch memorial, these lock both generations and resolve the typed "R-T. Herring" error on Troy’s 1935 death cert.',
          confidence: 'verified'
        },
        {
          title: 'Hall’s Township Justice of the Peace (1885 & 1891) & 1892 Election Registrar',
          text: 'Primary legislative and county lists document his local civic roles by initials "R. K. Herring" in Hall’s Township (matching his 1880 census residence and neighbor Joel Jones): elected Justice of the Peace by the NC General Assembly on March 7, 1885 (1885 House Journal pp. 707, 755 — distinct from Isaiah Herring in Honeycutt’s) and re-elected March 4, 1891 (1891 House Journal pp. 770, 905, slate vote; published in The Caucasian June 11, 1891 p. 3 for a six-year term from August, distinct from A. T. Herring of Honeycutt’s — no qualification oath shown), and appointed Hall’s Township registrar for the Nov. 1892 election alongside judge Joel Jones (The Caucasian Oct. 20, 1892 p. 3; no signed poll book).',
          confidence: 'verified'
        },
        {
          title: '1860 School Attendance, 1880 Estate Purchases & Oct. 1, 1898 Widow’s Year’s-Support Report',
          text: 'Line 22 of the June 1860 Honeycutts schedule marks school attendance (col. 12) for 12-year-old "Rufus R[?]" (apparent R — do not silently harmonize to K; no relationship column or occupation carried down). In father Joseph Herring’s May 5, 1880 working sale list (film 007384325 fr. 920–923) and June 30 sworn joint return (fr. 924–927), Rufus / R. K. Herring appears among estate buyers (initials only on formal return, autograph unverified). Five months after his May 17, 1898 death, an Oct. 1, 1898 commissioners’ report ("Herring, R. K. 1898," film 007384325 fr. 1320–1322, signed by Allen Daughtry JP, neighbor Joel Jones & R. H. Vann [?]) finds six family members exclusive of the unnamed widow and assesses a $149 deficiency (endorsed "Paid," no payee signature; count of six does not exclude any heir in Paulina’s nine-share estate).',
          confidence: 'strong-lead'
        },
        {
          title: 'Signed 1891 Herring Post Office Location Paper, Hand-Drawn Route Map & Postmaster Appointment Register (1891–1904)',
          text: 'NARA RG 28 postal records directly confirm Rufus K. Herring as the first postmaster of Herring, Sampson County, N.C. and preserve his apparent signature: (1) M1126 roll 431 frame 151 (Location Paper No. 1011, dept. date July 23, 1891, stamps Aug. 12 & Sept. 30, addressed to R. K. Herring c/o Clinton) proposes office "Herring" in Halls Township 4½ miles off twice-weekly route 13500 (Clinton–Clinton; 3 mi S of Tippecanoe, 4½ mi N of Beamans X Roads, 6 mi W of Hobton, 1½ mi W of Great Coharie; population served 150) and bears his apparent autograph "Rufus K. Herring" as Proposed P.M. alongside Clinton postmaster Clifton Ward’s certification (confirmed by M841 r95 pp. 527–528, fr. 198 — separate 1850s Herringsville proposal fr. 153 belongs to John S. Herring); (2) reverse frame 152 preserves an uncredited hand-drawn map of Herring, Great Coharie, surrounding offices, and Clinton noting "The red marks represent the proposed new route" (monochrome microfilm; shows proposed site, not a surveyed home); and (3) Sampson County Postmaster Appointment Register pp. 533–534 (M841 r95 fr. 201) records Rufus K. Herring appointed Oct. 15, 1891 (confirmed in Dec. 1891 Official Postal Guide XIII p. 40), succeeded after his May 17, 1898 death by Paulina Herring on July 6, 1898 (no kinship stated in register), until mail moved to Newton Grove R.F.D. on Sept. 15, 1904 (Oct. 1904 Postal Guide XXVI p. 60).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/joseph-herring-1860-census.jpg',
          thumb: 'sources/thumbs/joseph-herring-1860-census.jpg',
          title: 'Joseph & Elizabeth Herring With Joseph B. (18) & Rufus K. (12) — 1860 U.S. Census (Honeycutts, NC)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Honeycutts District, Northern Division, Sampson County, NC, p. 13 (Ancestry / NARA)',
          notes: 'Dwelling 106, family 94, lines 17–27: farmer Joseph Herring (58, $5,000 real / $10,000 personal), Elizabeth (48), Alexander (20), Joseph B. (18, farm laborer), Erastas (15), Rufus R[?] (12, line 22, school attendance marked in col. 12, apparent R after Rufus, no occupation carried down, no relationship column), Edward (10), Barsheba A. E. (9), Mary C. (7), Allmana H. (2), and seamstress Mary E. Jackson (18).'
        },
        {
          file: 'sources/joseph-herring-1880-nc-estate.jpg',
          thumb: 'sources/thumbs/joseph-herring-1880-nc-estate.jpg',
          title: 'Joseph Herring Estate Administration Application (Names Widow Elizabeth, Joseph B. & Rufus K.) — Apr. 5, 1880',
          year: 1880,
          type: 'probate',
          citation: 'Sampson County, NC Probate Court — Application for Letters of Administration, Estate of Joseph Herring, Apr. 5, 1880 (Ancestry)',
          notes: 'Sworn by Isaiah Herring before Judge D. A. Culbreth (~$850 estate), naming widow Elizabeth Herring and children Isaiah, Alexander, Joseph B., Rufus K., Edward, Bashaba Ann Elizabeth Beaman, Mary C., and Almana H. Herring.'
        },
        {
          file: 'sources/rufus-king-herring-1880-halls-census.jpg',
          thumb: 'sources/thumbs/rufus-king-herring-1880-halls-census.jpg',
          title: 'Rufus K. & Polina A. Herring With Daughter Vara (1) — 1880 U.S. Census (Halls Twp., Sampson Co., NC)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Halls Township, Sampson County, NC, ED 195, p. 24D, lines 17–19, June 14, 1880 (NARA T9 roll 981)',
          notes: 'Dwelling 217, family 279: farmer Rufus [K.?] Herring (32, NC), wife Polina A. (24, keeping house), and daughter Vara (1), six households from Joel Jones (p. 23 fam. 273); no father named on schedule.'
        },
        {
          file: 'sources/rufus-king-herring-1891-po-location.jpg',
          thumb: 'sources/thumbs/rufus-king-herring-1891-po-location.jpg',
          title: 'Signed Herring Post Office Location Paper ("Rufus K. Herring", Proposed P.M.) — July–Sept. 1891 Sampson County',
          year: 1891,
          type: 'vital',
          citation: 'NARA RG 28, M1126 Roll 431, Frame 151 (Object 68592440, Location Paper No. 1011, July 23 / Aug. 12 / Sept. 30, 1891)',
          notes: 'Apparent autograph "Rufus K. Herring" in Proposed P.M. field for proposed Herring office (Halls Twp., Sampson Co., 150 pop. served, 1½ mi W of Great Coharie, 4½ mi off route 13500), separately certified by Clinton PM Clifton Ward; certification day blank and field penmanship elsewhere unattributed.'
        },
        {
          file: 'sources/rufus-king-herring-1891-po-map.jpg',
          thumb: 'sources/thumbs/rufus-king-herring-1891-po-map.jpg',
          title: 'Hand-Drawn Herring Post Office Site & Route Diagram (Reverse of Location Paper) — 1891 Sampson County',
          year: 1891,
          type: 'deed',
          citation: 'NARA RG 28, M1126 Roll 431, Frame 152 (Object 68592441, Reverse of Location Paper No. 1011, 1891)',
          notes: 'Uncredited diagram accompanying the signed Herring location statement, mapping Herring, Tippecanoe, Beamans X Roads, Hobton, Newton Grove, Great Coharie, Clinton & proposed new route ("The red marks represent the proposed new route" on monochrome film); Topographer’s stamp Nov. 23 is not a signing date, and site is not a surveyed home.'
        },
        {
          file: 'sources/rufus-king-herring-1891-po-register.jpg',
          thumb: 'sources/thumbs/rufus-king-herring-1891-po-register.jpg',
          title: 'Sampson County Postmaster Appointment Register (Herring: Rufus K. 1891 & Paulina 1898) — NARA M841 pp. 533–534',
          year: 1891,
          type: 'vital',
          citation: 'NARA RG 28, M841 Roll 95, Frame 201 (Object 78763342, Register of Appointments of Postmasters, Sampson Co., NC, pp. 533–534)',
          notes: 'Official clerk register recording Herring office appointments: Rufus K. Herring Oct. 15, 1891 and Paulina Herring July 6, 1898 (following his May 17, 1898 death; both commissioned "c"; N.B. dates ~Feb. 17, 1896 & Nov. 15, 1898), discontinued mail to Newton Grove Sept. 15, 1904; register states no kinship.'
        },
        {
          file: 'sources/rufus-king-herring-1898-star-death.jpg',
          thumb: 'sources/thumbs/rufus-king-herring-1898-star-death.jpg',
          title: 'Death of Mr. Rufus K. Herring (May 17, Herring’s Twp.) — May 27, 1898 Morning Star',
          year: 1898,
          type: 'newspaper',
          citation: 'The Morning Star (Wilmington, NC), Friday, May 27, 1898, p. 2, col. 5, crediting Clinton Democrat (DigitalNC)',
          notes: 'Contemporary report that Mr. Rufus K. Herring died at his home in Herring’s Township on Tuesday evening, May 17, 1898 after declining health; no survivor list, age, or expanded middle name (original Clinton issue not located).'
        },
        {
          file: 'sources/paulina-herring-1912-memoriam.jpg',
          thumb: 'sources/thumbs/paulina-herring-1912-memoriam.jpg',
          title: 'Mrs. Pauline Herring Memorial & Roseboro Notes — Feb. 1, 1912 News Dispatch (Clinton, NC)',
          year: 1912,
          type: 'newspaper',
          citation: 'The News Dispatch (Clinton, NC), Thursday, February 1, 1912, p. 2 (DigitalNC)',
          notes: 'Proves Pauline Herring (d. Jan. 25, 1912, age 55, dau. of Joseph T. Westbrook) was widow of Rufus K. Herring and mother of Troy I. Herring, Rufus Herring (lumber business at Roseboro), Joseph, Katie, Pauline, Lucy, Eugenia, Vara, and Mary Bell.'
        },
        {
          file: 'sources/rufus-king-herring-1912-pauline-memorial.jpg',
          thumb: 'sources/thumbs/rufus-king-herring-1912-pauline-memorial.jpg',
          title: 'Pauline A. Herring Memorial by G. T. Simmons (May 1878 Marriage to Rufus K.) — Mar. 7, 1912 Raleigh Christian Advocate',
          year: 1912,
          type: 'newspaper',
          citation: 'Raleigh Christian Advocate (Raleigh, NC), Thursday, March 7, 1912, p. 15, col. 1 (DigitalNC)',
          notes: 'Signed memorial by G. T. Simmons confirming Pauline A. Herring’s Jan. 25, 1912 death in Dunn (57th yr), Hopewell Church (Newton Grove Circuit) burial, May 1878 marriage to Rufus K. Herring ("thirteen years ago," approximate interval), and 3 sons + 6 daughters surviving (naming Miss Kate & Miss Vara L.).'
        }
      ],
      chartNotes:
        'Primary records now lock his entire chronology: 1860 Honeycutts census (line 22: Rufus R[?], 12, attended school; apparent R, no relationship column), April 5, 1880 Joseph Herring estate application (plus May 5 & June 30, 1880 estate sale papers naming Rufus / R. K. Herring, film 007384325 fr. 920–927), June 14, 1880 Halls Twp. census (ED 195 p. 24D: Rufus K. 32, Polina A. 24, Vara 1, near Joel Jones), 1885 & 1891 NC House AND Senate Journals (1885 Senate p. 694 [109 slate votes] & 1891 Senate pp. 719, 838 [35 Senate + 88 House = 123/128] — second official printings of the SAME two elections, NOT four terms or oaths!) + 1891/1892 Caucasian (Hall’s Twp. JP & registrar, initials only, no oath/poll book; cf. legal context leads 1895 Public Laws ch. 339 p. 397 creating Herring Twp. [precinct "Beansman’s Cross Roads" — explains 1880 Halls vs. 1900 Herring Twp. without moving; Rufus unnamed], 1895 ch. 157 pp. 209–210 & 1897 ch. 5 p. 43 on Nov. 3, 1896 JP clerk notices/oaths — no 1896 re-election proved), NARA RG 28 Herring Post Office records (signed 1891 Location Paper M1126 r431 f151 & reverse map f152, M841 r95 pp. 533–534 fr. 201 proving Rufus K. Oct. 15, 1891 & Paulina July 6, 1898, mail to Newton Grove Sept. 15, 1904; M841 pp. 527–528 fr. 198 confirming Clifton Ward & Beaman history; Official Postal Guides Dec. 1891, Dec. 1896 & Oct. 1904; exclude 1850s Herringsville John S. Herring fr. 153), May 27, 1898 Morning Star (d. Tuesday evening, May 17, 1898 in Herring’s Twp., replacing ~1897 estimates from 1912 memorials), Oct. 1, 1898 R. K. Herring year’s-support report (film 007384325 fr. 1320–1322: unnamed widow + 6 family members, $149 deficiency, commissioner Joel Jones), Feb. 1, 1912 News Dispatch & March 7, 1912 Raleigh Christian Advocate memorials (May 1878 marriage, 3 sons & 6 daughters), and Troy I. Herring’s Sept. 18, 1912 Cumberland marriage license ("R. K. Herring and Paulina Herring," initials only — middle name King still awaits primary expansion). NAMESAKE EXCLUSION & CAVEATED LEADS (cited only): The Aug. 12, 1898 Morning Star (p. 1) names a DIFFERENT "Rufus Herring of Clinton" managing an excursion with Theo. Clute THREE MONTHS AFTER Rufus K.’s May 17, 1898 death — keep strictly separate and vet all uninitialed/initials-only items: (a) 1869, 1870, 1872 & 1874 Hiram Lodge No. 98, Clinton member rolls printing "R. K. Herring" alongside Isaiah Herring (provisional initials-only comparison — no age/kinship, check admission petition); (b) 1890 Branson’s NC Directory p. 597 listing farmer "Rufus Herring" at Beaman’s Cross Roads beside O. F. Herring & Isaiah McPhail (uninitialed namesake — check 1889–90 Hall’s tax district); (c) R. K. Herring county/officiant leads in The Caucasian — Jan. 8, 1891 advance notice expecting R. K. Herring to officiate C. H. McLamb–Lucinda West marriage (future tense, check signed return), June 27, 1889 registering ($6.83), July 11, 1889 list-taker ($15), and Aug. 28, 1890 bridge repair ($1.50; no township/signature); (d) uninitialed "Rufus Herring" leads — May 28, 1891 Caucasian (president of Hopewell Alliance lodge reading burial ritual for Ballard McLamb — locality aligns with Hopewell Church, initial absent, ritual author unknown), June 4, 1891 Caucasian (turnip shipments $4/bbl vs. 39¢), Sept. 10, 1891 Caucasian (first new cotton bale to G. A. Clute), and Oct. 26, 1883 Wilmington Daily Review (cotton gin fire, ~1 bale lost — cannot assign on this evidence alone).',
      nextLookups: [
        'Inspect Daily Postal Bulletins for Feb. 17, 1896 & Nov. 15, 1898 N.B. notations on the Herring post office, Hiram Lodge No. 98 admission petitions for R. K. Herring, Sampson County’s October 1898 recorded Year’s Support book, JP qualification oaths (1885/1891/1896–97), signed Jan. 1891 McLamb–West marriage return, original May 1898 Clinton Democrat issue, and a primary record expanding middle initial "K." to King.'
      ],
      sources: [
        { label: '1860 U.S. Census — Honeycutts, Sampson Co., NC (Joseph Herring Household, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7667/images/4237519_00341' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1869 Member Roll: R. K. Herring Comparison Lead, p. 82, Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1869free/proceedingsofgra1869free.pdf#page=84' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1870 Member Roll: R. K. Herring Comparison Lead, p. 74, Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1870free/proceedingsofgra1870free.pdf#page=76' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1872 Member Roll: R. K. Herring Comparison Lead, pp. 279–280, Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1872free/proceedingsofgra1872free.pdf#page=92' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1874 Member Roll: R. K. Herring Comparison Lead, pp. 99–100, Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1874free/proceedingsofgra1874free.pdf#page=108' },
        { label: '1880 U.S. Census — Halls Twp., Sampson Co., NC (ED 195, p. 24D: Rufus K., Polina A. & Vara Herring, NARA T9 r981, Internet Archive)', url: 'https://archive.org/download/10thcensus0981unit/10thcensus0981unit.pdf#page=760' },
        { label: 'Sampson County Probate — Estate of Joseph Herring (Apr. 5, 1880, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00935' },
        { label: 'Sampson County Estate Papers — Joseph Herring May 5, 1880 Sale Working List (Buyer Rufus Herring, film 007384325 fr. 920–923, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00920' },
        { label: 'Sampson County Estate Papers — Joseph Herring June 30, 1880 Sworn Joint Sale Return (Buyer R. K. Herring, film 007384325 fr. 924–927, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00924' },
        { label: 'NC House of Representatives Journal (1885, pp. 707, 755 — R. K. Herring Elected Hall’s Twp. JP Mar. 7, 1885, Carolana)', url: 'https://www.carolana.com/NC/Legislators/Documents/Journal_of_the_House_of_Representatives_of_the_General_Assembly_of_North_Carolina_1885.pdf#page=754' },
        { label: 'NC Senate Journal (1885, p. 694 — Companion Senate Printing of Mar. 7, 1885 Hall’s Twp. JP Election, Carolana)', url: 'https://www.carolana.com/NC/Legislators/Documents/Journal_of_the_Senate_of_the_General_Assembly_of_North_Carolina_1885.pdf#page=699' },
        { label: 'Branson’s NC Business Directory Vol. VII (1890, p. 597 — Farmer "Rufus Herring" at Beaman’s Cross Roads — Unresolved Namesake Lead, DigitalNC)', url: 'https://lib.digitalnc.org/record/25521/files/dirnc_000710_000001.pdf#page=579' },
        { label: 'NC House of Representatives Journal (1891, pp. 770, 905 — R. K. Herring Re-elected Hall’s Twp. JP Mar. 4, 1891, Carolana)', url: 'https://www.carolana.com/NC/Legislators/Documents/Journal_of_the_House_of_Representatives_of_the_General_Assembly_of_North_Carolina_1891.pdf#page=911' },
        { label: 'NC Senate Journal (1891, pp. 719, 838 — Companion Senate Printing of Mar. 4, 1891 Hall’s Twp. JP Election, Carolana)', url: 'https://www.carolana.com/NC/Legislators/Documents/Journal_of_the_Senate_of_the_General_Assembly_of_North_Carolina_1891.pdf#page=837' },
        { label: 'NARA RG 28, M1126 Roll 431, Frame 151 — Signed Herring Post Office Location Paper ("Rufus K. Herring", July–Sept. 1891)', url: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-431/M1126-431-0151.jpg' },
        { label: 'NARA RG 28, M1126 Roll 431, Frame 152 — Hand-Drawn Reverse Site & Route Map for Herring Post Office (1891)', url: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-431/M1126-431-0152.jpg' },
        { label: 'NARA RG 28, M841 Roll 95, Frame 201 — Sampson Postmaster Register pp. 533–534 (Herring: Rufus K. Oct. 15, 1891 & Paulina July 6, 1898)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M841-AppointmentsofPostmasters/30439_065480/30439_065480-00201.jpg' },
        { label: 'NARA RG 28, M841 Roll 95, Frame 198 — Sampson Postmaster Register pp. 527–528 (Clinton PM Clifton Ward & Beaman Comparison Lead)', url: 'https://catalog.archives.gov/medialz/microfilm-publications/M841-AppointmentsofPostmasters/30439_065480/30439_065480-00198.jpg' },
        { label: 'U.S. Official Postal Guide XIII (Nov. p. 41 & Dec. p. 40, 1891 — Herring, Sampson Co. Established, Stamp Smarter)', url: 'https://drive.google.com/file/d/1cQPxbczrou6C9Oxa4-MIeKx9vH3PUnaa/view#page=439' },
        { label: 'NC Public Laws 1895, ch. 157, pp. 209–210 (Justice of the Peace Election Procedures — Legal Context Lead, NCGA)', url: 'https://ncleg.gov/Files/Library/sessionlaws/1891-1900/pubs_publiclawsresolu1895.pdf#page=246' },
        { label: 'NC Public Laws 1895, ch. 339, p. 397 (Act Creating Herring Township in Sampson Co. — Boundary Context Lead, NCGA)', url: 'https://ncleg.gov/Files/Library/sessionlaws/1891-1900/pubs_publiclawsresolu1895.pdf#page=433' },
        { label: 'U.S. Official Postal Guide XVIII (Dec. 1896, p. 30 — Beamans Cross Roads Discontinued to Bass — Place Context Lead, Stamp Smarter)', url: 'https://drive.google.com/file/d/1_3pvoTGX6BA9iKPEZlAfjwa2pgEldtBf/view#page=418' },
        { label: 'NC Public Laws 1897, ch. 5, p. 43 (Qualification of Justices Elected Nov. 3, 1896 — Legal Context Lead, NCGA)', url: 'https://ncleg.gov/Files/Library/sessionlaws/1891-1900/pubs_publiclawsresolu1897.pdf#page=77' },
        { label: 'U.S. Official Postal Guide XXVI (Oct. 1904, p. 60 — Herring Office Discontinued to Newton Grove R.F.D. — Context Lead, Stamp Smarter)', url: 'https://drive.google.com/file/d/1GQHSLiJICpoNZdQ9EShjfgL3rtw6QHT1/view#page=540' },
        { label: 'The Caucasian (Clinton, NC) — County Magistrates List: R. K. Herring, Hall’s (June 11, 1891, p. 3 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068245/1891-06-11/ed-1/seq-3.pdf' },
        { label: 'The Caucasian (Clinton, NC) — Hall’s Registrar R. K. Herring & Judge Joel Jones (Oct. 20, 1892, p. 3 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068245/1892-10-20/ed-1/seq-3.pdf' },
        { label: 'The Morning Star (Wilmington, NC) — Death of Mr. Rufus K. Herring May 17 in Herring’s Twp. (May 27, 1898, p. 2 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84026537/1898-05-27/ed-1/seq-2.pdf' },
        { label: 'The Morning Star (Wilmington, NC) — Different "Rufus Herring of Clinton" Excursion (Aug. 12, 1898, p. 1 — EXCLUSION Lead, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84026537/1898-08-12/ed-1/seq-1.pdf' },
        { label: 'The Caucasian (Clinton, NC) — County Account R. K. Herring Registering $6.83 (June 27, 1889, p. 1 — Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068245/1889-06-27/ed-1/seq-1.pdf' },
        { label: 'The Caucasian (Clinton, NC) — County Account R. K. Herring List-Taker $15 (July 11, 1889, p. 3 — Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068245/1889-07-11/ed-1/seq-3.pdf' },
        { label: 'The Caucasian (Clinton, NC) — County Account R. K. Herring Bridge Repair $1.50 (Aug. 28, 1890, p. 3 — Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068245/1890-08-28/ed-1/seq-3.pdf' },
        { label: 'The Caucasian (Clinton, NC) — Advance Notice R. K. Herring Expected at McLamb–West Wedding (Jan. 8, 1891, p. 3 — Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068245/1891-01-08/ed-1/seq-3.pdf' },
        { label: 'The Caucasian (Clinton, NC) — Uninitialed Rufus Herring, Hopewell Alliance Burial Ritual (May 28, 1891, p. 3 — Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068245/1891-05-28/ed-1/seq-3.pdf' },
        { label: 'The Caucasian (Clinton, NC) — Uninitialed Rufus Herring Turnip Shipments (June 4, 1891, p. 3 — Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068245/1891-06-04/ed-1/seq-3.pdf' },
        { label: 'The Caucasian (Clinton, NC) — Uninitialed Rufus Herring First New Cotton Bale (Sept. 10, 1891, p. 3 — Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068245/1891-09-10/ed-1/seq-3.pdf' },
        { label: 'The Daily Review (Wilmington, NC) — Uninitialed Rufus Herring Cotton Gin Fire (Oct. 26, 1883, p. 4 — Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84026535/1883-10-26/ed-1/seq-4.pdf' },
        { label: 'Sampson County Estate Papers — R. K. Herring Widow’s Year’s-Support Report (Oct. 1, 1898, film 007384325 fr. 1321, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_01321' },
        { label: 'NCGS — North Carolina Estate Files, Sampson County Index (R K Herring 1898 & Flanking Entries)', url: 'https://www.ncgenealogy.org/north-carolina-estate-files-sampson-county-index/' },
        { label: 'Cumberland County Marriage License & Return — Troy I. Herring & Susan M. Geddie (Names Parents R. K. & Paulina Herring, Sept. 18, 1912, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_329784-00516' },
        { label: 'The News Dispatch (Clinton, NC) — Mrs. Pauline Herring Memorial (Feb. 1, 1912, p. 2 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068085/1912-02-01/ed-1/seq-2.pdf' },
        { label: 'Raleigh Christian Advocate — Pauline A. Herring Memorial by G. T. Simmons (Mar. 7, 1912, p. 15 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn78000736/1912-03-07/ed-1/seq-15.pdf' },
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
      tagline: 'Marion District farmer ("Stephen Dennis Bryant" on son James’s 1916 cert) & candidate father of F. D. Bryant',
      summary:
        'Enumerated in October 1850 (Marion District, dwelling 1038) as Stephen D. Bryant, 32, farmer, with Martha (29), Sarah (6), James (4), Firdinand (3), and Mary (2) — and at Allens Bridge in 1860 with wife M. and children S. A., James, and F. Son James Calvin Bryant’s May 12, 1916 South Carolina death certificate (#32700) names his parents explicitly as Stephen Dennis Bryant and Martha Price of Marion County. Sellers’ 1902 History of Marion County (p. 198) cites Stephen as father of Marion attorney F. D. Bryant while qualifying his account; direct proof of Ferdinand’s parentage independent of James’s certificate remains open.',
      tidbits: [
        {
          title: '1850 Marion Census & James Calvin Bryant’s 1916 SC Death Certificate',
          text: 'The October 4, 1850 Marion District census (dwelling 1038, family 1043) places James (4) and "Firdinand" (3) together in Stephen D. (32) and Martha (29) Bryant’s household. Fields 10–13 of James Calvin Bryant’s May 12, 1916 Horry County death certificate (#32700, Loris, S.C., informant J. A. Bryant) explicitly expand his parents’ names as Stephen Dennis Bryant and Martha Price — directly documenting James’s reported parents while corroborating the shared 1850/1860 household with Ferdinand.',
          confidence: 'verified'
        },
        {
          title: 'Qualified Citation in W. W. Sellers’ 1902 History of Marion County',
          text: 'On page 198, Sellers first writes that Stephen Bryant "was the father or grand-father of F. D. Bryant, Esq., of the Marion bar," later calls him father, and expressly cautions that he is "not reasonably certain" of every particular — keeping the Stephen-to-Ferdinand and William-to-Stephen links as candidate-parent edges pending Marion probate proof.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/stephen-bryant-1850-census.jpg',
          thumb: 'sources/thumbs/stephen-bryant-1850-census.jpg',
          title: 'Stephen D. & Martha Bryant With James & "Firdinand" (3) — 1850 U.S. Census (Marion, SC)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Marion District, South Carolina, p. 139 / stamped 70 (NARA M432 roll 856)',
          notes: 'Dwelling 1038, family 1043, lines 1–6: Stephen D. Bryant (32, farmer, Marion), Martha (29), Sarah (6), James (4), Firdinand (3), and Mary (2). Strong household match, though 1850 schedules lack relationship columns and middle names.'
        },
        {
          file: 'sources/james-bryant-1916-sc-death-cert.jpg',
          thumb: 'sources/thumbs/james-bryant-1916-sc-death-cert.jpg',
          title: 'James Calvin Bryant SC Death Certificate 32700 (Names Stephen Dennis Bryant & Martha Price) — May 12, 1916',
          year: 1916,
          type: 'death',
          citation: 'South Carolina Certificate of Death, File No. 32700 — Horry County, Loris, May 12, 1916 (Ancestry)',
          notes: 'Fields 10–13 report Stephen Dennis Bryant and Martha Price (both born Marion Co., S.C.) as parents of James Calvin Bryant (1843–1916). Directly documents James’s reported parents; evaluate each proposed sibling independently.'
        },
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
        'James Calvin Bryant’s 1916 SC death certificate (#32700) documents Stephen Dennis Bryant & Martha Price as James’s reported parents, and 1850/1860 Marion censuses place James & Firdinand/F. in Stephen D. & Martha’s household; Stephen-to-Ferdinand and William-to-Stephen remain candidate-parent edges pending Marion probate records. Neighboring/boundary-page census, Horry collateral & 1868 voter-abstract leads (not archived as scans): (1) 1850 Marion p. 138 (n141) lists Sydney [Sidney?] Price (50) nearby (neighboring lead only; do not equate 1860 Edmund Price with 1850 Edwards [?]); (2) 1860 Marion p. 150 (n152) opens with two apparent Carmichael carryover children before Alex Carmichael — DO NOT add to the Bryant household; (3) 1880 Floyds Twp., Horry Co. p. 274B (T9 r1231 n816, fam. 10 William Lewis 14 immediately after Stephen D. Bryant fam. 9 on 274A) plus T9 r1232 ED 64 pp. 3, 13–14 (Wm Lewis 64 fam. 27 & William T. Lewis 22 fam. 130) provide boundary-name controls for the 1894 Martha Bryant 12-acre Floyds tax-sale notices (May 24 & May 31 repeat — neither proves death date or identity as Martha Price); (4) collateral J. C. Bryant leads (initials unexpanded; no proof of Ferdinand’s parents) — 1880 Green Sea Twp., Horry Co. ED 66 pp. 1–20 (T9 r1232 p. 52, June 22 certification signed in script "J C Bryant, Enumerator" — family 1 J. C. 37 & Nancy 35), 1900 Soundex B653 & 1900 Green Sea ED 63 s17A (James C. b. Mar. 1842 [conflicts w/ Mar. 8, 1843 on 1916 death cert], Nancy June 1842, married 32 yrs, 8 ch/7 living, first son Simpk[i]ns D. May 1870 [younger than 11yo in Stephen’s 1870 household]), Nov. 2, 1893 Horry Herald Pitman mortgage notice, and 1909–19 Horry Herald notices (June 3–July 1, 1909 prohibition/dispensary exchange signed in type "J C Bryant" — CRITICAL July 1 "A Correction" restores that the divorce-court jibe targeted Junius, so NO personal divorce may be inferred!; Bank of Loris VP/director 1909–11 w/ P. C. Prince & Dan W. Hardwick; Feb. 1, 1917 store stock sale; June 12, 1919 summons J. C. Bryant Co. v. Hickman naming executors Hardwick, S. D. Bryant & D. F. McGougan); (5) 1868 SC Military Government Voter Abstracts — Campbell’s Bridge, Marion Co. p. 433 lists "Stephen Bryant" followed by "F. D. Bryant" (clerk abstract; no middle initial, ages, signatures, or relationships), while Blanton’s Cross Roads, Horry Co. p. 633 independently lists "S. D. Bryant" (keep separate — neither conflation nor separation warranted and NO allegation of multiple votes!), paired with Aug. 1, 1867 General Orders No. 65 Form 2 instructions (Serial Set 1346 pp. 50–53) for tracing surviving signed oaths.',
      nextLookups: [
        'Review Stephen D. Bryant’s 1892 Horry/Marion County estate administration, J. C. Bryant’s original 1916 will/depositions (J. C. Bryant Co. v. Hickman), W. J. Sessions’s June 4, 1894 sheriff return & Horry Book 8 Pitman mortgage/Mincy–Lewis title chains, 1880 ED 66 enumerator appointment/payroll for J. C. Bryant, surviving 1867–68 Second Military District Form 2 voter oaths, Marion conveyances/estates for Price heirs, and actual Marion 1869 SC state census returns.'
      ],
      sources: [
        { label: '1850 U.S. Census — Marion District, SC (Stephen D., Martha, James & Firdinand Bryant, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n142.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 138 (Neighboring Sydney/Sidney Price Household Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n141.jpg' },
        { label: '1860 U.S. Census — Marion District, SC, p. 150 (Page Boundary After S. D. Bryant — Carmichael Carryover Caution Only, Internet Archive)', url: 'https://archive.org/download/populationschedu1223unix/page/n152.jpg' },
        { label: 'SC Abstract of Voter Registrations, 1868 — Campbell’s Bridge, Marion Co., p. 433 (Stephen & F. D. Bryant Clerk Abstract Lead Only, USC Digital)', url: 'https://digital.tcl.sc.edu/iiif/2/voterreg:1644/full/full/0/default.jpg' },
        { label: 'SC Abstract of Voter Registrations, 1868 — Blanton’s Cross Roads, Horry Co., p. 633 (S. D. Bryant Separate Abstract Lead Only, USC Digital)', url: 'https://digital.tcl.sc.edu/iiif/2/voterreg:1303/full/full/0/default.jpg' },
        { label: 'Second Military District General Orders No. 65 & Form 2 Voter Oath (Aug. 1, 1867, Serial Set 1346 pp. 50–53 — Context Lead, GovInfo)', url: 'https://www.govinfo.gov/content/pkg/SERIALSET-01346_00_00-032-0342-0000/pdf/SERIALSET-01346_00_00-032-0342-0000.pdf#page=50' },
        { label: '1880 U.S. Census — Floyds Twp., Horry Co., SC, p. 274B (Family 10 William Lewis Neighbor Control Lead Only, Internet Archive)', url: 'https://archive.org/download/populationsc18801231unit/page/n816.jpg' },
        { label: '1880 U.S. Census — Floyds Twp., Horry Co., SC, ED 64 pp. 3, 13–14 (Additional Lewis Boundary Controls Only, Internet Archive)', url: 'https://archive.org/download/populationsc18801232unit/populationsc18801232unit.pdf#page=4' },
        { label: '1880 U.S. Census — Green Sea Twp., Horry Co., SC, ED 66 pp. 1–20 (Enumerator J. C. Bryant — Collateral Lead Only, Internet Archive)', url: 'https://archive.org/download/populationsc18801232unit/populationsc18801232unit.pdf#page=52' },
        { label: 'The Horry Herald — Mitchel Pitman Mortgage Sale Notice by J. C. Bryant (Nov. 2, 1893, p. 3 — Collateral Lead Only, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1893-11-02/ed-1/seq-3.pdf' },
        { label: '1900 U.S. Census Soundex B653 — James C. Bryant, Green Sea (NARA T1070 r17 n1668 — Collateral Index Lead)', url: 'https://archive.org/download/soundex1900sc017/page/n1668.jpg' },
        { label: '1900 U.S. Census — Green Sea, Horry Co., SC, ED 63 Sheet 17A (James C. & Nancy Bryant, b. Mar. 1842 — Collateral Lead)', url: 'https://archive.org/download/12thcensusofpopu1531unit/page/n899.jpg' },
        { label: 'The Horry Herald — Bank of Loris Elects VP & Director J. C. Bryant (Jan. 14, 1909, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-01-14/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "Prohibition vs Dispensary" Signed Junius (June 3, 1909, p. 1 — Debate Context Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-03/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Letter Signed J C Bryant of Loris Asking Junius’s Name (June 10, 1909, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-10/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "Mandamus Refused" by Junius to J. C. Bryant (June 17, 1909, p. 1 — Debate Context Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-17/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "Mr Bryant Replies" on Prohibition (June 24, 1909, p. 1 — Misprint Corrected July 1; Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-24/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "A Correction" (No Personal Divorce) & Bank of Loris Return (July 1, 1909, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-07-01/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Bank of Loris Statement Attested by Director J. C. Bryant (July 14, 1910, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1910-07-14/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Bank of Loris Statement Listing Director J C Bryant (Dec. 14, 1911, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1911-12-14/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — J. C. Bryant Company Stock-in-Trade Sale (Feb. 1, 1917, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1917-02-01/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — J. C. Bryant Company v. Hickman Summons Naming Executors (June 12, 1919, p. 7 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1919-06-12/ed-1/seq-7.pdf' },
        { label: 'South Carolina Death Certificate 32700 — James Calvin Bryant (May 12, 1916, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8741/images/VRDUSASC1821_088571-01335' },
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
      tagline: 'Wife of Stephen D. Bryant in 1850 Marion census & named Martha Price on James Calvin Bryant’s 1916 cert',
      summary:
        'Enumerated at age 29 (born Marion) with Stephen D. Bryant (32) and children Sarah (6), James (4), Firdinand (3), and Mary (2) in the October 1850 Marion District census. Fields 12–13 of James Calvin Bryant’s May 12, 1916 South Carolina death certificate (#32700) explicitly name his mother as Martha Price, born Marion County, S.C.',
      tidbits: [
        {
          title: 'Maiden Name Martha Price Recorded on James Calvin Bryant’s 1916 Death Certificate',
          text: 'Fields 10–13 of Horry County Death Certificate #32700 (May 12, 1916, for James Calvin Bryant of Loris) report father Stephen Dennis Bryant and mother Martha Price, both born Marion County, S.C. Because this certificate specifically records James’s reported parents, her maternal link to Ferdinand Davis Bryant remains corroborated via the 1850/1860 Marion households rather than directly proved by probate.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/stephen-bryant-1850-census.jpg',
          thumb: 'sources/thumbs/stephen-bryant-1850-census.jpg',
          title: 'Stephen D. & Martha Bryant With James & "Firdinand" (3) — 1850 U.S. Census (Marion, SC)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Marion District, South Carolina, p. 139 / stamped 70 (NARA M432 roll 856)',
          notes: 'Dwelling 1038, family 1043, lines 1–6: Stephen D. Bryant (32, farmer, Marion), Martha (29), Sarah (6), James (4), Firdinand (3), and Mary (2). Strong household match, though 1850 schedules lack relationship columns and middle names.'
        },
        {
          file: 'sources/james-bryant-1916-sc-death-cert.jpg',
          thumb: 'sources/thumbs/james-bryant-1916-sc-death-cert.jpg',
          title: 'James Calvin Bryant SC Death Certificate 32700 (Names Stephen Dennis Bryant & Martha Price) — May 12, 1916',
          year: 1916,
          type: 'death',
          citation: 'South Carolina Certificate of Death, File No. 32700 — Horry County, Loris, May 12, 1916 (Ancestry)',
          notes: 'Fields 10–13 report Stephen Dennis Bryant and Martha Price (both born Marion Co., S.C.) as parents of James Calvin Bryant (1843–1916). Directly documents James’s reported parents; evaluate each proposed sibling independently.'
        }
      ],
      chartNotes: 'James Calvin Bryant’s 1916 SC death certificate (#32700) identifies Stephen Dennis Bryant & Martha Price as James’s reported parents, and 1850/1860 Marion households place Martha with James and Firdinand/F.; Ferdinand’s maternal edge stays candidate-parent pending probate proof. Neighboring/boundary-page census & Horry collateral leads (not archived as scans): (1) 1850 Marion p. 138 (n141) lists Sydney [Sidney?] Price (50) nearby (neighboring lead only; do not equate 1860 Edmund Price with 1850 Edwards [?]); (2) 1860 Marion p. 150 (n152) opens with two apparent Carmichael carryover children before Alex Carmichael — DO NOT add to Stephen D. & Martha Bryant; (3) 1880 Floyds Twp., Horry Co. p. 274B (T9 r1231 n816, fam. 10 William Lewis 14 directly after Stephen D. Bryant fam. 9 on 274A) plus T9 r1232 ED 64 pp. 3, 13–14 (Wm Lewis 64 fam. 27 & William T. Lewis 22 fam. 130) supply boundary-name controls for the 1894 Martha Bryant 12-acre Floyds tax-sale notices (May 24 & May 31 repeat — neither establishes death date or proves identity as Martha Price; no secure 1880 Horry census match found for Martha); (4) collateral J. C. Bryant leads (initials unexpanded; no proof of Ferdinand’s parents) — 1880 Green Sea Twp., Horry Co. ED 66 pp. 1–20 (T9 r1232 p. 52, June 22 certification "J C Bryant, Enumerator"), 1900 Soundex B653 & 1900 Green Sea ED 63 s17A (James C. b. Mar. 1842 [conflicts w/ Mar. 8, 1843 on 1916 death cert], Nancy June 1842, son Simpk[i]ns D. May 1870), Nov. 2, 1893 Horry Herald Mitchel Pitman ~80a Floyds mortgage-sale notice (separate from the 12a tax tract), and 1909–19 Horry Herald notices (June 3–July 1, 1909 prohibition/dispensary exchange signed in type "J C Bryant" — CRITICAL July 1 "A Correction" restores that the divorce-court jibe targeted Junius, so NO personal divorce may be inferred!; Bank of Loris VP/director 1909–11; Feb. 1, 1917 store stock sale; June 12, 1919 summons J. C. Bryant Co. v. Hickman naming executors Dan W. Hardwick, S. D. Bryant & D. F. McGougan).',
      nextLookups: [
        'Trace W. J. Sessions’s June 4, 1894 Horry sheriff return and adjoining Mincy/Lewis title chains for the 12-acre Martha Bryant Floyds tract, review J. C. Bryant’s 1916 will/depositions, plus search Marion District conveyances and estates for Price heirs and actual Marion returns of the 1869 SC state census.'
      ],
      sources: [
        { label: '1850 U.S. Census — Marion District, SC (Stephen D., Martha, James & Firdinand Bryant, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n142.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 138 (Neighboring Sydney/Sidney Price Household Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n141.jpg' },
        { label: '1860 U.S. Census — Marion District, SC, p. 150 (Page Boundary After S. D. Bryant — Carmichael Carryover Caution Only, Internet Archive)', url: 'https://archive.org/download/populationschedu1223unix/page/n152.jpg' },
        { label: '1880 U.S. Census — Floyds Twp., Horry Co., SC, p. 274B (Family 10 William Lewis Neighbor Control Lead Only, Internet Archive)', url: 'https://archive.org/download/populationsc18801231unit/page/n816.jpg' },
        { label: '1880 U.S. Census — Floyds Twp., Horry Co., SC, ED 64 pp. 3, 13–14 (Additional Lewis Boundary Controls Only, Internet Archive)', url: 'https://archive.org/download/populationsc18801232unit/populationsc18801232unit.pdf#page=4' },
        { label: '1880 U.S. Census — Green Sea Twp., Horry Co., SC, ED 66 pp. 1–20 (Enumerator J. C. Bryant — Collateral Lead Only, Internet Archive)', url: 'https://archive.org/download/populationsc18801232unit/populationsc18801232unit.pdf#page=52' },
        { label: 'The Horry Herald — Mitchel Pitman Mortgage Sale Notice by J. C. Bryant (Nov. 2, 1893, p. 3 — Collateral Lead Only, SC Historic Newspapers)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1893-11-02/ed-1/seq-3.pdf' },
        { label: '1900 U.S. Census Soundex B653 — James C. Bryant, Green Sea (NARA T1070 r17 n1668 — Collateral Index Lead)', url: 'https://archive.org/download/soundex1900sc017/page/n1668.jpg' },
        { label: '1900 U.S. Census — Green Sea, Horry Co., SC, ED 63 Sheet 17A (James C. & Nancy Bryant, b. Mar. 1842 — Collateral Lead)', url: 'https://archive.org/download/12thcensusofpopu1531unit/page/n899.jpg' },
        { label: 'The Horry Herald — Bank of Loris Elects VP & Director J. C. Bryant (Jan. 14, 1909, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-01-14/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "Prohibition vs Dispensary" Signed Junius (June 3, 1909, p. 1 — Debate Context Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-03/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Letter Signed J C Bryant of Loris Asking Junius’s Name (June 10, 1909, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-10/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "Mandamus Refused" by Junius to J. C. Bryant (June 17, 1909, p. 1 — Debate Context Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-17/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "Mr Bryant Replies" on Prohibition (June 24, 1909, p. 1 — Misprint Corrected July 1; Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-06-24/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — "A Correction" (No Personal Divorce) & Bank of Loris Return (July 1, 1909, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1909-07-01/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Bank of Loris Statement Attested by Director J. C. Bryant (July 14, 1910, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1910-07-14/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — Bank of Loris Statement Listing Director J C Bryant (Dec. 14, 1911, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1911-12-14/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — J. C. Bryant Company Stock-in-Trade Sale (Feb. 1, 1917, p. 1 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1917-02-01/ed-1/seq-1.pdf' },
        { label: 'The Horry Herald — J. C. Bryant Company v. Hickman Summons Naming Executors (June 12, 1919, p. 7 — Collateral Lead)', url: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1919-06-12/ed-1/seq-7.pdf' },
        { label: 'South Carolina Death Certificate 32700 — James Calvin Bryant (May 12, 1916, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8741/images/VRDUSASC1821_088571-01335' },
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
      tagline: 'Honeycutts farmer, Nov. 1823 heir of John Herring, McPhail executor (1838), Bathsheba Herring admr. (1854) & father of Joseph B. & Rufus K.',
      summary: 'Prominent Honeycutts District, Sampson County farmer ($5,000 real / $10,000 personal estate in 1860). A Sampson County committee report under a November Term 1823 court order names "Joseph Herring" as an heir drawing Lot 2 of six shares in "the Estate of John Herring Deceased" (settled by note with the administrator, film 007384325 fr. 863 — no stated degree of kinship, no signature by Joseph, and no expanded name for John), following Sept. 21, 1821 estate-sale purchases by a Joseph Herring including a family Bible ($0.60), loom, chairs, and oxen (fr. 868–870). Named co-executor ("Joseph Hering") in Duncan McPhail’s Oct. 12, 1838 will (proved Feb. 1841, which names daughters Mary and Elizabeth Herring without stating either husband), named administrator ("Joseph Herring Adm[r]") on Bathsheba Herring’s Dec. 23, 1854 inventory and 1854–55 sales, and recorded with wife Elizabeth as parents of Joseph B. Herring on his Feb. 25, 1869 marriage register. Son Isaiah Herring’s April 5, 1880 probate application names widow Elizabeth and all eight surviving children — including both Joseph B. Herring and Rufus K. Herring.',
      tidbits: [
        {
          title: 'Nov. Term 1823 Estate Division Names "Joseph Herring" as Heir of John Herring Dec’d (& 1821 Sale Bible)',
          text: 'Under a November Term 1823 Sampson County Court order on "the Estate of John Herring Deceased" (film 007384325, fr. 863; recorded Book A p. 14 per damaged endorsement fr. 867), committee members Angus Johnson, John Wright Sen[r], and Jas Matthis divided enslaved people into six shares totaling $3,225 ($537.50 per sixth) and reported "Joseph Herring being the only heir that [drew] his share and drawed lot second Isaac and Rose which put him One Hundred and Thirteen Dollars and fifty Cents in Debt which he has settled by Note with the administrator" (note $1 discrepancy between $650 − $537.50 = $112.50 and prose $113.50; "only heir" means he alone drew in that six-share division). Earlier, at administrator Stephen Herring’s Sept. 21, 1821 estate sale of John Herring dec’d (fr. 868–871), a Joseph Herring bought a "Fammily Bible" ($0.60, alongside a second family Bible bought by Enoch Herring for $0.50), loom ($1.75), plow gear, seven chairs ($1), and two yoke of oxen. Strict caveats: the 1823 return calls Joseph an "heir" with NO stated degree of kinship, NO signature by Joseph, NO note attached, NO maternity statement, and NO expanded name "Jonathan Bruce" for John; a 1821 sale entry alone cannot prove the buyer was identical to the 1823 heir, and no interior Bible pages or current ownership are shown.',
          confidence: 'verified'
        },
        {
          title: 'Apr. 5, 1880 Sampson Estate Application, Widow’s Allowance (Bound Butler Wards) & 1880–83 Settlement',
          text: 'Sworn before Probate Judge Daniel A. Culbreth on April 5, 1880 (~$850 estate), Isaiah Herring’s administration application names widow Elizabeth Herring and all eight surviving children (Isaiah, Alexander, Joseph B., Rufus K., Edward, Bashaba Ann Elizabeth Beaman, Mary C., and Almana H. Herring) — directly linking the Joseph Boon Herring and Medal of Honor branches. Newly audited estate-packet papers (film 007384325) fill in the entire settlement: (1) April 9, 1880 widow’s year’s-support report (fr. 938–940 & detached conclusion fr. 916, signed by Jas. H. Turlington JP and commissioners Thos. L. Owen & John Butler) finds two orphan children — Ella Butler (14) and Ida Butler (12) — bound unto Joseph and Elizabeth Herring by indentures (legal placement only, no parentage inferred) and assesses a $20 deficiency; (2) May 5, 1880 residence sale working list (fr. 920–923) & June 30 sworn joint return of Isaiah and Elizabeth A. Herring (fr. 924–927, listing buyers J. B. & R. K. Herring, autograph unverified); (3) Dec. 8, 1882 petition/order authorizing Elizabeth A. & Isaiah Herring to sell uncollected claims incl. Alex McPhail’s $11.45 note (fr. 928–929, no kinship stated); and (4) Jan. 22, 1883 debt sale & Jan. 31 final settlement filing (fr. 917–919, 937, Book of Settlements pp. 363–364). EXCLUSION: frames 914–915 (separate receiver discharge for unnamed Herring children, possibly Joseph D. Herring, Book 3 p. 381) do NOT belong to this 1880 estate.',
          confidence: 'verified'
        },
        {
          title: '1838–43 McPhail Co-Executor Returns, 1854–55 Bathsheba Herring Returns & 1869 Marriage Register',
          text: 'Named co-executor ("Joseph Hering") alongside Duncan C. McPhail in Duncan McPhail’s 1838 will (which names both Mary Herring and Elizabeth Herring without stating either woman’s husband), he acted jointly with D. C. McPhail in the March 10, 1841 sale/return (film 007384320 fr. 847–850, paired subscriptions twice on fr. 849, enslaved names fr. 850, Book C pp. 382–386, hands unauthenticated), warned of disputed title in Murphy’s April 30, 1842 report on the Feb. 21 $150 land sale to Wm. Faison ("Joseph Herring and wife and others," wife unnamed, fr. 853–854, no conveyance presumed), and was audited in the Aug. 11, 1843 committee settlement (fr. 851–852, Book D p. 53, $93.24 due executors). Later appears as administrator ("Joseph Herring Adm[r]") on Bathsheba Herring’s Dec. 23, 1854 inventory/6-month credit sale and Jan. 20, 1855 personalty sale (proving neither which Joseph Herring served, nor kinship to Bathsheba, nor individual penmanship), headed Honeycutts household 106/94 in 1860, and appears with wife Elizabeth on Joseph B. Herring’s Feb. 25, 1869 marriage register.',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Primary probate, census, and marriage records (incl. Feb. 25, 1869 register column reading: row 16 clerk hand, officiant "J M Moseley [?] JP", place "J Underwood", mothers under married surnames, no signatures) verify his marriage to Elizabeth A. McPhail and fatherhood of both Joseph B. and Rufus K. Herring. Nov. Term 1823 Sampson County committee report (film 007384325 fr. 863, Book A p. 14) names "Joseph Herring" as an heir drawing Lot 2 of six shares in "the Estate of John Herring Deceased" (settled by note with admr.; timing closely follows his proposed Oct. 19, 1802 birth / 21st birthday, and follows Sept. 21, 1821 estate-sale purchases by a Joseph Herring incl. a $0.60 family Bible on fr. 870) — strict caveats: 1823 states NO degree of kinship (compare 1828 Silas called son), carries NO signature by Joseph, gives NO expanded name for John, does NOT prove maternity by Bathsheba or identity with the 1821 buyer / 1854 administrator, preserves a $113.50 vs. $112.50 arithmetic discrepancy, and do not equate Lot 2 Rose with Silas’s 1828 Rose. Full 1841–43 Duncan McPhail executor papers (film 007384320 fr. 847–854: 1841 sale/return, 1842 Murphy land-sale report with wife unnamed, 1843 settlement) and 1880–83 Joseph Herring estate papers (film 007384325 fr. 916–940: Apr. 5, 1880 Elizabeth Herring printed Form 40 administrator’s oath [fr. 933 — her individual subscription is a better autograph candidate than the later paired June 1880/Jan. 1883 joint closings], Apr. 9, 1880 widow’s allowance naming bound orphan wards Ella Butler 14 & Ida Butler 12 [legal placement only], May 5 / June 30 sale returns, Dec. 1882 petition, Jan. 1883 debt sale/settlement) are documented; EXCLUDE frames 914–915 (separate receiver discharge, possibly Joseph D. Herring, Book 3 p. 381). Additional press items (cited only): (1) April 25, 1861 Wilmington Journal p. 1 cols. 5–6 lists "Joseph Herring" and "Jacob Underwood" among Sampson County Southern Rights delegates to the proposed May 20 Charlotte meeting (no acceptance, attendance, speech, or vote proved — vet Joseph against local namesakes); (2) Oct. 25, 1913 Shelby Highlander p. 5 col. 4 names husband Joseph Herring in Elizabeth Herring’s age-102 death report (potentially derivative of Oct. 16 Morning Star). Earlier caveats also stand on Bathsheba Herring’s 1854–55 returns and the 1823 Richard Sessions buyer lead (fr. 271). Parent edges under John / proposed Jonathan Bruce Herring & Bathsheba Sessions stay candidate-parent pending explicit parent–child proof.',
      nextLookups: [
        'Inspect Nov. Term 1823 Sampson County Court minutes, Book A p. 14 recorded division copy, guardian accounts, and Joseph Herring’s settlement note (for explicit son wording and reconciliation of $113.50 vs. $112.50), trace the two family Bibles sold in Sept. 1821 (Enoch & Joseph branches), verify Book 3 p. 381 to close out the separate Joseph D. Herring receiver file, and check Richard Sessions 1823 vouchers plus Bathsheba’s 1855 sale bonds and John H. Spearman estate records.'
      ],
      documents: [
        {
          file: 'sources/duncan-mcphail-1838-nc-will.jpg',
          thumb: 'sources/thumbs/duncan-mcphail-1838-nc-will.jpg',
          title: 'Duncan McPhail Original Will (Names Wife Phereby, Elizabeth Herring & Executor Joseph Hering) — Oct. 12, 1838',
          year: 1838,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Duncan McPhail, Oct. 12, 1838 (proved Feb. Term 1841, Will Book 1 p. 237, Ancestry)',
          notes: 'Names wife [Phereby?] McPhail (no maiden name Warren), two Herring daughters — Mary Herring and Elizabeth Herring (no middle name Ann, no marriage stated to co-executor Joseph Hering, no mother named) — plus Ann Eliza, [Catherin?], son/co-executor Duncan C. McPhail, and son Isaiah McPhail; body penmanship open.'
        },
        {
          file: 'sources/bathsheba-herring-1854-nc-inventory.jpg',
          thumb: 'sources/thumbs/bathsheba-herring-1854-nc-inventory.jpg',
          title: 'Inventory of Personal Property of Bathsheba Herring Dec’d (Joseph Herring, Admr.) — Dec. 23, 1854',
          year: 1854,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Bathsheba Herring, Dec. 23, 1854 / Feb. Term 1855, Book G p. 412 (Ancestry)',
          notes: 'Inventory and 1854–55 sale returns submitted in the name Joseph Herring, Adm[r] (recording Jacob aged 47 and Owen 38 sold on 6-month credit to John H. Spearman, Jan. 20, 1855 sale at Spearman’s, and companion Aug. 7, 1855 $176.70 receipt by Isaiah McPhail Gdn for Willie Herring’s minor heirs); proves neither which Joseph Herring served, nor kinship to Bathsheba, nor her maiden name, nor individual penmanship.'
        },
        {
          file: 'sources/joseph-herring-1860-census.jpg',
          thumb: 'sources/thumbs/joseph-herring-1860-census.jpg',
          title: 'Joseph & Elizabeth Herring With Joseph B. (18) & Rufus K. (12) — 1860 U.S. Census (Honeycutts, NC)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Honeycutts District, Northern Division, Sampson County, NC, p. 13 (Ancestry / NARA)',
          notes: 'Dwelling 106, family 94, lines 17–27: farmer Joseph Herring (58, $5,000 real / $10,000 personal), Elizabeth (48), Alexander (20), Joseph B. (18), Erastas (15), Rufus K. (12), Edward (10), Barsheba A. E. (9), Mary C. (7), Allmana H. (2), and seamstress Mary E. Jackson (18).'
        },
        {
          file: 'sources/herring-underwood-1869-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-underwood-1869-nc-marriage.jpg',
          title: 'Joseph B. Herring & Emily Underwood Marriage Register (All 4 Parents Named) — Feb. 25, 1869 Sampson County',
          year: 1869,
          type: 'marriage',
          citation: 'Sampson County, NC Marriage Register, Feb. 25, 1869 (Ancestry)',
          notes: 'Row 16: Joseph B. Herring (parents Joseph & Elizabeth Herring) and Emily Underwood (parents Jacob & Mary J. Underwood), married Feb. 25, 1869 at J. Underwood’s by J. M. Mosely, JP.'
        },
        {
          file: 'sources/joseph-herring-1880-nc-estate.jpg',
          thumb: 'sources/thumbs/joseph-herring-1880-nc-estate.jpg',
          title: 'Joseph Herring Estate Administration Application (Names Widow Elizabeth, Joseph B. & Rufus K.) — Apr. 5, 1880',
          year: 1880,
          type: 'probate',
          citation: 'Sampson County, NC Probate Court — Application for Letters of Administration, Estate of Joseph Herring, Apr. 5, 1880 (Ancestry)',
          notes: 'Sworn by Isaiah Herring before Judge D. A. Culbreth (~$850 estate), naming widow Elizabeth Herring and children Isaiah, Alexander, Joseph B., Rufus K., Edward, Bashaba Ann Elizabeth Beaman, Mary C., and Almana H. Herring.'
        },
        {
          file: 'sources/joseph-herring-1880-widow-allowance.jpg',
          thumb: 'sources/thumbs/joseph-herring-1880-widow-allowance.jpg',
          title: 'Widow Elizabeth Herring Year’s-Support Finding (Bound Butler Orphans & $20 Deficiency) — Apr. 9, 1880',
          year: 1880,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Joseph Herring Widow’s Allowance, film 007384325 fr. 938–940 & 916, Apr. 9, 1880 (Ancestry)',
          notes: 'Detached conclusion leaf (fr. 916) signed by Jas. H. Turlington JP & commissioners Thos. L. Owen and John Butler finding orphan children Ella Butler (14) and Ida Butler (12) bound unto Joseph and Elizabeth Herring by indentures (legal placement only, no parentage inferred) and assessing a $20 deficiency.'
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
          file: 'sources/joseph-boon-herring-1922-nc-death-cert.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1922-nc-death-cert.jpg',
          title: 'Pvt. Joseph "Boon" Herring — 1922 NC Certificate of Death',
          year: 1922,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (July 17, 1922)',
          notes: 'Birth year 1844 and age 78 differ from age 18 in the 1860 census and 1861 muster roll.'
        }
      ],
      sources: [
        { label: 'Sampson County Estate Papers — John Herring Sale (Sept. 21, 1821: Two Family Bibles & Joseph Herring Purchases, fr. 870, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00870' },
        { label: 'Sampson County Estate Papers — John Herring Nov. Term 1823 Division (Joseph Herring Draws Lot 2 as Heir, fr. 863, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00863' },
        { label: 'Sampson County Original Wills — Duncan McPhail (Oct. 12, 1838 / Feb. Term 1841, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640078_01354' },
        { label: 'Sampson County Estate Papers — Duncan McPhail Mar. 10, 1841 Sale & Joint Return (Executors Joseph Herring & D. C. McPhail, film 007384320 fr. 847–850, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00847' },
        { label: 'Sampson County Estate Papers — Duncan McPhail Apr. 30, 1842 Murphy Land-Sale Report (Joseph Herring & Unnamed Wife, film 007384320 fr. 853–854, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00853' },
        { label: 'Sampson County Estate Papers — Duncan McPhail Aug. 11, 1843 Committee Settlement ($93.24 Due Executors, film 007384320 fr. 851–852, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00851' },
        { label: 'Sampson County Estate Papers — Richard Sessions 1823 Sale (B. Herring & Joseph Herring Buyer Lead Only, fr. 271, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392903_00271' },
        { label: 'Sampson County Estate Papers — Bathsheba Herring Inventory (Dec. 23, 1854, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00638' },
        { label: '1860 U.S. Census — Honeycutts, Sampson Co., NC (Joseph Herring Household, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7667/images/4237519_00341' },
        { label: 'Wilmington Journal — Sampson Southern Rights Delegates to May 20 Charlotte Meeting (Joseph Herring & Jacob Underwood — Namesake Check Needed, Apr. 25, 1861, p. 1 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84026536/1861-04-25/ed-1/seq-1.pdf' },
        { label: 'Sampson County, NC Marriage Register — Joseph B. Herring & Emily Underwood (Feb. 25, 1869, J M Moseley JP, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_342856-00239' },
        { label: 'Sampson County Estate Papers — Elizabeth Herring Printed Form 40 Administrator’s Oath (Apr. 5, 1880, film 007384325 fr. 933, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00933' },
        { label: 'Sampson County Probate — Estate of Joseph Herring (Apr. 5, 1880, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00935' },
        { label: 'Sampson County Estate Papers — Joseph Herring Widow’s Allowance (Bound Butler Orphans & $20 Deficiency, Apr. 9, 1880, film 007384325 fr. 938–940 & 916, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00938' },
        { label: 'Sampson County Estate Papers — Joseph Herring May 5, 1880 Sale Working List (film 007384325 fr. 920–923, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00920' },
        { label: 'Sampson County Estate Papers — Joseph Herring June 30, 1880 Sworn Joint Sale Return (Isaiah & Elizabeth A. Herring, film 007384325 fr. 924–927, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00924' },
        { label: 'Sampson County Estate Papers — Joseph Herring Uncollected Claims Petition & Order (Dec. 8, 1882, film 007384325 fr. 928–929, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00928' },
        { label: 'Sampson County Estate Papers — Joseph Herring Jan. 22, 1883 Debt Sale & Jan. 31 Settlement Filing (film 007384325 fr. 917–919, 937, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00917' },
        { label: 'Sampson County Estate Papers — Separate Herring Children Receiver Discharge (Possibly Joseph D. Herring, film 007384325 fr. 914–915 — EXCLUSION Lead, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00914' },
        { label: 'Turner’s Durham Directory (1889–90, App. p. 13 — Sixth District Sampson Superior Court Apr. 29, 1889 Calendar Dating Separate Receiver File, DigitalNC)', url: 'https://lib.digitalnc.org/record/25129/files/dirdurham_008746_000001.pdf#page=15' },
        { label: 'The Highlander (Shelby, NC) — Elizabeth Herring Death Notice Naming Husband Joseph Herring (Oct. 25, 1913, p. 5 — Potentially Derivative, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn92073967/1913-10-25/ed-1/seq-5.pdf' },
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
      tagline: 'Daughter Elizabeth Herring in Duncan McPhail’s 1838 will; age 98 in 1910 & reported 102 in 1913',
      summary:
        'Directly named as daughter Elizabeth Herring (alongside sister Mary Herring) in Duncan McPhail’s October 12, 1838 Sampson County will (proved February Term 1841; no middle name "Ann," no mother named, and no marriage to co-executor Joseph Hering stated in the will itself). Enumerated with Joseph Herring in 1860 (age 48), named mother on Joseph B. Herring’s Feb. 25, 1869 marriage register, and co-administrator of Joseph’s 1880–83 estate (signing Elizabeth A. Herring). Enumerated at age 98 in April 1910, and reported dead at age 102 in the October 16, 1913 Wilmington Morning Star.',
      tidbits: [
        {
          title: 'Confirmed Daughter in Duncan McPhail’s 1838 Will, 1880 Widow’s Allowance (Butler Wards) & 1880–83 Co-Administrator',
          text: 'Duncan McPhail’s 1838 will (proved Feb. 1841; Will Book 1 p. 237 locator) leaves a bed, furniture, and an enslaved girl named Hannah to daughter "Elizabeth Herring" (alongside sister "Mary Herring," who receives Sam, and co-executor "Joseph Hering" — without stating Elizabeth’s middle name "Ann," her mother, or which daughter married Joseph). She appears at age 48 with Joseph in 1860, as mother on Joseph B. Herring’s 1869 marriage register, and throughout Joseph’s 1880–83 Sampson estate file (film 007384325): April 5, 1880 administration application, April 9, 1880 widow’s year’s-support report (fr. 938–940 & 916, documenting orphan children Ella Butler, 14, and Ida Butler, 12, bound unto Joseph and Elizabeth Herring by indentures — legal placement only, no parentage inferred — with $20 deficiency), May 5 working sale list (fr. 920–923), June 30 sworn joint sale return of Isaiah and Elizabeth A. Herring (fr. 924–927, autograph unverified), Dec. 8, 1882 petition/order authorizing Elizabeth A. & Isaiah Herring to sell uncollected claims (incl. Alex McPhail $11.45 note, no kinship stated, fr. 928–929), and Jan. 22/31, 1883 debt sale & final filing (fr. 917–919, 937; Book of Settlements pp. 363–364).',
          confidence: 'verified'
        },
        {
          title: 'Age 98 in 1910 vs. Reported Age 102 in Oct. 16 Morning Star & Oct. 25, 1913 Shelby Highlander',
          text: 'Line 5 of the 1910 Honeycutts Township census records widowed Elizabeth Herring at age 98 (11 children born, 6 living; father’s birthplace North Carolina), whereas her Oct. 16, 1913 Wilmington Morning Star dispatch (and a potentially derivative Oct. 25, 1913 Shelby Highlander p. 5 col. 4 notice, "Aged 102 Years," with broken-type Sept. 3, 1811 and mother unnamed) reports death at age 102 at son-in-law W. J. Butler’s home, birth in Cumberland County, father Duncan McPhail ("a native of Scotland"), husband Joseph Herring, and 7 of 11 children surviving.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/duncan-mcphail-1838-nc-will.jpg',
          thumb: 'sources/thumbs/duncan-mcphail-1838-nc-will.jpg',
          title: 'Duncan McPhail Original Will (Names Wife Phereby, Elizabeth Herring & Executor Joseph Hering) — Oct. 12, 1838',
          year: 1838,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Duncan McPhail, Oct. 12, 1838 (proved Feb. Term 1841, Will Book 1 p. 237, Ancestry)',
          notes: 'Names wife [Phereby?] McPhail (no maiden name Warren), daughters Mary Herring (Sam) and Elizabeth Herring (Hannah; no middle name Ann, no mother named, no marriage stated to co-executor Joseph Hering), Ann Eliza, [Catherin?], son/co-executor Duncan C. McPhail, and son Isaiah McPhail; body handwriting open.'
        },
        {
          file: 'sources/joseph-herring-1860-census.jpg',
          thumb: 'sources/thumbs/joseph-herring-1860-census.jpg',
          title: 'Joseph & Elizabeth Herring With Joseph B. (18) & Rufus K. (12) — 1860 U.S. Census (Honeycutts, NC)',
          year: 1860,
          type: 'census',
          citation: '1860 U.S. Federal Census, Honeycutts District, Northern Division, Sampson County, NC, p. 13 (Ancestry / NARA)',
          notes: 'Dwelling 106, family 94, lines 17–27: farmer Joseph Herring (58, $5,000 real / $10,000 personal), Elizabeth (48), Alexander (20), Joseph B. (18), Erastas (15), Rufus K. (12), Edward (10), Barsheba A. E. (9), Mary C. (7), Allmana H. (2), and seamstress Mary E. Jackson (18).'
        },
        {
          file: 'sources/herring-underwood-1869-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-underwood-1869-nc-marriage.jpg',
          title: 'Joseph B. Herring & Emily Underwood Marriage Register (All 4 Parents Named) — Feb. 25, 1869 Sampson County',
          year: 1869,
          type: 'marriage',
          citation: 'Sampson County, NC Marriage Register, Feb. 25, 1869 (Ancestry)',
          notes: 'Row 16: Joseph B. Herring (parents Joseph & Elizabeth Herring) and Emily Underwood (parents Jacob & Mary J. Underwood), married Feb. 25, 1869 at J. Underwood’s by J. M. Mosely, JP.'
        },
        {
          file: 'sources/joseph-herring-1880-nc-estate.jpg',
          thumb: 'sources/thumbs/joseph-herring-1880-nc-estate.jpg',
          title: 'Joseph Herring Estate Administration Application (Names Widow Elizabeth, Joseph B. & Rufus K.) — Apr. 5, 1880',
          year: 1880,
          type: 'probate',
          citation: 'Sampson County, NC Probate Court — Application for Letters of Administration, Estate of Joseph Herring, Apr. 5, 1880 (Ancestry)',
          notes: 'Sworn by Isaiah Herring before Judge D. A. Culbreth (~$850 estate), naming widow Elizabeth Herring and children Isaiah, Alexander, Joseph B., Rufus K., Edward, Bashaba Ann Elizabeth Beaman, Mary C., and Almana H. Herring.'
        },
        {
          file: 'sources/joseph-herring-1880-widow-allowance.jpg',
          thumb: 'sources/thumbs/joseph-herring-1880-widow-allowance.jpg',
          title: 'Widow Elizabeth Herring Year’s-Support Finding (Bound Butler Orphans & $20 Deficiency) — Apr. 9, 1880',
          year: 1880,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Joseph Herring Widow’s Allowance, film 007384325 fr. 938–940 & 916, Apr. 9, 1880 (Ancestry)',
          notes: 'Detached conclusion leaf (fr. 916) signed by Jas. H. Turlington JP & commissioners Thos. L. Owen and John Butler finding orphan children Ella Butler (14) and Ida Butler (12) bound unto Joseph and Elizabeth Herring by indentures (legal placement only, no parentage inferred) and assessing a $20 deficiency.'
        },
        {
          file: 'sources/joseph-boon-herring-1922-nc-death-cert.jpg',
          thumb: 'sources/thumbs/joseph-boon-herring-1922-nc-death-cert.jpg',
          title: 'Pvt. Joseph "Boon" Herring — 1922 NC Certificate of Death',
          year: 1922,
          type: 'death',
          citation: 'North Carolina, Death Certificates, 1909–1976 — Sampson County (July 17, 1922)',
          notes: 'Birth year 1844 and age 78 differ from age 18 in the 1860 census and 1861 muster roll.'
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
        'Duncan McPhail’s 1838 will proves she was his daughter ("Elizabeth Herring," bequeathed bed/furniture and Hannah), while naming a second Herring daughter (Mary Herring) and single co-executor Joseph Hering without stating Elizabeth’s middle name "Ann," her marriage to Joseph, or Phereby’s maternity of every child (her marriage to Joseph and initial "A." come from 1860/1869 [column reading: J M Moseley JP, mothers under married surnames, no signatures]/1880–83 estate papers, film 007384325 fr. 916–940: Apr. 5, 1880 Form 40 Administrator’s Oath [fr. 933, sworn before Probate Judge D. A. Culbreth — Elizabeth’s individual subscription differs visibly from the insertion above and is a better candidate sample of her own hand than the later June 30, 1880 & Jan. 31, 1883 paired joint closings with Isaiah, which share matching looped H/descending g and may have been written together; no maiden surname on oath], Apr. 9, 1880 widow’s allowance naming bound orphan wards Ella Butler 14 & Ida Butler 12 [legal placement only], May 5 / June 30 sale returns, Dec. 8, 1882 claims petition/order, and Jan. 22/31, 1883 debt sale & final filing). Treat the Oct. 25, 1913 Shelby Highlander notice (p. 5 col. 4, mother unnamed) as potentially derivative of the Oct. 16 Morning Star dispatch; keep separate from the unrelated Elizabeth McPhail (consort of younger Duncan) who died May 22, 1855. Conflicts remain on father’s birthplace (Scotland vs. N.C.), birth county (Cumberland vs. Sampson), and age spread (48 in 1860 vs. 98 in 1910 / 102 in 1913).',
      nextLookups: ['Seek an original deed or receipt bearing Elizabeth Herring’s independent signature for comparison with her Apr. 5, 1880 oath, and obtain a contemporary birth/Bible entry and original 1913 death return.'],
      sources: [
        { label: 'Sampson County Original Wills — Duncan McPhail (Oct. 12, 1838 / Feb. Term 1841, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640078_01354' },
        { label: '1860 U.S. Census — Honeycutts, Sampson Co., NC (Joseph Herring Household, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7667/images/4237519_00341' },
        { label: 'Sampson County, NC Marriage Register — Joseph B. Herring & Emily Underwood (Feb. 25, 1869, J M Moseley JP, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_342856-00239' },
        { label: 'Sampson County Estate Papers — Elizabeth Herring Printed Form 40 Administrator’s Oath (Apr. 5, 1880, film 007384325 fr. 933, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00933' },
        { label: 'Sampson County Probate — Estate of Joseph Herring (Apr. 5, 1880, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00935' },
        { label: 'Sampson County Estate Papers — Joseph Herring Widow’s Allowance (Bound Butler Orphans & $20 Deficiency, Apr. 9, 1880, film 007384325 fr. 938–940 & 916, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00938' },
        { label: 'Sampson County Estate Papers — Joseph Herring May 5, 1880 Sale Working List (film 007384325 fr. 920–923, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00920' },
        { label: 'Sampson County Estate Papers — Joseph Herring June 30, 1880 Sworn Joint Sale Return (Isaiah & Elizabeth A. Herring, film 007384325 fr. 924–927, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00924' },
        { label: 'Sampson County Estate Papers — Joseph Herring Uncollected Claims Petition & Order (Dec. 8, 1882, film 007384325 fr. 928–929, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00928' },
        { label: 'Sampson County Estate Papers — Joseph Herring Jan. 22, 1883 Debt Sale & Jan. 31 Settlement Filing (film 007384325 fr. 917–919, 937, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00917' },
        { label: 'The Highlander (Shelby, NC) — Elizabeth Herring Age-102 Death Notice (Oct. 25, 1913, p. 5 — Potentially Derivative, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn92073967/1913-10-25/ed-1/seq-5.pdf' },
        { label: 'Wilmington Morning Star — Elizabeth Herring death notice (Oct. 16, 1913, p. 4)', url: 'https://www.newspapers.com/' },
        { label: 'Find a Grave — Sampson County, NC (Elizabeth Ann McPhail Herring, died 1913)', url: 'https://www.findagrave.com/' }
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
      status: 'verified',
      tagline: 'Son of Josiah Underwood (1854 will), 1859 Clinton Methodist trustee & Honeycutts farmer (1896 will)',
      summary:
        'Named son Jacob Underwood in Item 3 of Josiah Underwood’s March 24, 1854 Sampson County will (proved Aug. Term 1854), and documented in Clinton First United Methodist Church’s 2015 history as a 1853 building-committee member, 1854 Sampson Street lot trustee, and joint signatory with L. C. Hubbard on the October 7, 1859 trustees’ report ($2,500 building and lot; $100–200 shortfall). Farmed in Honeycutts Township with wife Mary Jane Parker (named together on daughter Emily Underwood’s Feb. 25, 1869 marriage register and 1925 death certificate), and later married Jemima. Executed his own will on June 17, 1896 (proved Dec. 12, 1896), naming executor J. B. Herring (by initials) and residuary daughter Emily J. Herring — filling the omission in his Dec. 3, 1896 Sampson Democrat obituary.',
      tidbits: [
        {
          title: 'Oct. 7, 1859 Clinton Methodist Trustees’ Report & 1862 Son Junius Link (2015 Printed History)',
          text: 'First United Methodist Church of Clinton’s 2015 church history (pp. 5–7) records Jacob Underwood on the May 21, 1853 building committee (with L. C. Hubbard and Francis Pugh), as a trustee on the July 5, 1854 Sampson Street lot deed ($10, 100×150 ft.), and as co-signer with L. C. Hubbard of the Oct. 7, 1859 trustees’ report valuing the nearly completed church and lot at $2,500 with a $100–200 shortfall (do NOT confuse with the preceding Oct. 6, 1858 report citing ~$950 debt, which was signed by L. C. Hubbard and Allmand A. McKoy). Page 7 adds that "Junius Underwood, son of Trustee Jacob Underwood, joined the church" in 1862 — matching the May 27, 1915 News Dispatch memorial stating Junius (b. Feb. 14, 1848) joined the Methodists at ~14 (~1862) before later joining the Baptists. Caveats: later printed transcription (no autograph or drafter attribution), and the quarterly conference ordinal differs across editions (Third vs. Second).',
          confidence: 'verified'
        },
        {
          title: 'Two Sampson County Wills (1854 & 1896) Lock Both Generations — With Working-Reading Caveats',
          text: 'Item 3 of Josiah Underwood’s 1854 will leaves $1 to "my Son Jacob Underwood" in addition to prior gifts. Jacob’s June 17, 1896 will (proved Dec. 12, 1896 before Clerk W. K. Pigford by witnesses R. M. Crumpler and R. C. Turlington) grants widow Jemima Underwood a life/widowhood estate, names executor "J. B. Herring" by initials only, notes sons Junius A., L. D., John, and Walter J. Underwood already received shares, gives $1 each to five children of daughter Elizabeth Crumpler (Novella D. [Person?], [Odius?] B., Jacob C., Allie L., David [J.?]) plus $1 to son-in-law J. J. Matthis, notes grandson James O. Crumpler was provided for by land deed and receives Jemima’s horse/mule plus the bed/quilts from "James O. Crumpler’s grandmother Underwood (my first wife)" (unnamed — Mary Jane Parker comes from Emily’s 1869/1925 records, not this will), and splits the residue equally among daughters Emily J. Herring, Mary L. Caison, Frances E. Cooper, and Leah J. Crumpler. Attesting witnesses support Jacob’s p. 3 signature without identifying the body hand or establishing final distributions or whether J. B. qualified.',
          confidence: 'verified'
        },
        {
          title: '1844–59 Hiram Lodge No. 98 Returns, 1851 Clinton Postmaster Certificate & 1861–62 Public Notices',
          text: 'Printed North Carolina press and Grand Lodge returns trace Jacob Underwood’s Clinton civic circle across two decades: (1) May 20, 1851 Clinton citizens’ certificate (The North-Carolinian, Fayetteville, May 24, 1851, p. 3 col. 1; reprinted Wilmington Journal May 30, 1851 p. 2 — not independent testimony) co-signed in print by Jacob Underwood alongside L. C. Hubbard praising Postmaster Josiah Johnson (no autograph, sole authorship, or party affiliation established); (2) Grand Lodge of NC printed rosters of Hiram Lodge No. 98, Clinton list Jacob Underwood in 1844, 1845, 1851, 1852, 1854, 1855, 1856, 1857, and 1858 (absent in 1853, where only T. Underwood appears — check lodge minutes before inferring a break; printed "Jacob Underwond" in 1859; note no ages/kinship/signatures, and distinguish 1851–55 D. C. McPhail from the 1838 testator and Thomas Underwood from the 1803 decedent); (3) April 25, 1861 Wilmington Journal (p. 1 cols. 5–6) names Jacob Underwood and Joseph Herring among Sampson County Southern Rights delegates to the proposed May 20 Charlotte meeting (no acceptance, attendance, speech, or vote proved); and (4) following Hiram Lodge’s Feb. 14, 1861 death tribute to brother Eli Underwood (Wilmington Journal Feb. 21, 1861 p. 1 col. 4, context only), a Dec. 15, 1862 Fayetteville Observer notice (p. 2 col. 5, dated Nov. 8, 1862) under Jacob Underwood as administrator/commissioner of Eli Underwood advertises a Jan. 6, 1863 Clinton courthouse sale of six enslaved people (Bob, Lewis, Wells, Lizzie & two unnamed children) — a proposed sale only (proves neither auction outcome, family tie to Eli, ownership by Jacob, nor autograph).',
          confidence: 'verified'
        },
        {
          title: 'Dec. 3, 1896 Sampson Democrat Obituary (Honeycutts & Mrs. A. B. Crumpler Link)',
          text: 'Reports the death of "Mr. Jacob Underwood, a venerable and esteemed citizen of Honeycutts" on Friday morning, Nov. 27, 1896, naming children Junius, Livius, Walter Underwood, Mrs. A. B. Crumpler (whose husband Rev. A. B. Crumpler officiated Emily Jane’s daughter Myrtle Herring’s Sept. 1900 wedding!), and Mrs. Dan Cooper. Note: the weekly omitted married daughter Emily Jane (restored by his 1896 will!) and estimated age "about eighty four" (~1812 vs. age 54 in 1870 / ~1816).',
          confidence: 'verified'
        }
      ],
      chartNotes: '1854 Josiah Underwood original will & recorded Will Book pp. 464–466 (film 004772414 fr. 238, 240 — Item 3 naming son Jacob; corrects Ancestry’s 22 March 1852 index date), expanded 1843–73 Grand Lodge of NC Hiram Lodge No. 98, Clinton returns (distinct from Raleigh Hiram No. 40; NO continuous membership claim, NO ages/kinship/signatures: 1843 J. Underwood lead, 1844–45/1849/1851–52/1854–58 Jacob Underwood member, 1846 Thomas only & 3 unnamed withdrawals / 1853 T. only / 1859 "Underwond" / 1861 27 unnamed exclusions for unpaid dues / 1867 F. Pugh resident nonmember & Isaac Herring J.D., then postwar under "Resident Masons not Members": 1868 J. Underwood, 1869/1870/1872 Jacob Underwood after H. E. Smith, 1873 J. Underwood between P. W. Ballard & B. R. Monk; D. C. McPhail ≠ 1838 testator), May 20, 1851 Clinton postmaster certificate (May 24 North-Carolinian & May 30 Wilmington Journal reprint), Oct. 7, 1859 Clinton Methodist trustees’ report (2015 printed history pp. 5–7; no autograph; $950 debt belongs to the separate 1858 Hubbard & McKoy report; conference ordinal varies between Third and Second across editions; compare 1984 Methodist directory deed pointer Clinton First Book 32 p. 156 Oct. 27, 1853 vs. church history July 5, 1854; 1862 Junius church-entry aligns with May 27, 1915 News Dispatch memorial), 1850 Sampson p. 363 handwriting comparison lead (n270, Spell family 57 vs. Jacob family 42 line 18 infant 2/12 Anna vs. Emily), Apr. 25, 1861 Southern Rights delegate list (no attendance/consent proved), Feb. 21, 1861 Hiram Lodge Eli Underwood tribute & Dec. 15, 1862 Eli Underwood estate-sale notice (proposed Jan. 6, 1863 sale only — no outcome, kinship to Eli, ownership by Jacob, or autograph proved), Feb. 25, 1869 marriage register (column reading: J M Moseley JP, place "J Underwood", cf. Mar. 7 Reynolds "Jacob Underwood"), May 12, 1886 Raleigh Christian Advocate memorial for wife Mary J. Underwood (d. Apr. 9), Dec. 10, 1895 Progressive Farmer Sampson correspondence list (p. 7, naming Jacob with R. M. Crumpler & J. R. Butler — omitted quotations, no direct text or affiliation), June 17 / Dec. 12, 1896 Jacob Underwood will and probate (Jemima widow, J. B. Herring named/presenting strictly by initials, first wife unnamed; attesting witnesses support Jacob’s p. 3 signature without proving body penmanship, executor qualification, or final distributions), and Dec. 3, 1896 Sampson Democrat obituary document his life and parentage. Note age/death discrepancies: age 54 in 1870 (~1816) vs. "about eighty four" in 1896 obit (~1812), and Nov. 27 (obit) vs. Nov. 28 (cemetery transcription — inspect stone photo before fixing).',
      nextLookups: [
        'Search Sampson County grantee/deed books for the July 5, 1854 Clinton Methodist lot deed (Hubbard/Underwood), Josiah-to-Jacob land deeds (1840–1870), Eli Underwood’s 1861–63 estate packet (for kinship & sale outcome), Hiram Lodge No. 98 minutes (1853 gap), the land deed referenced for grandson James O. Crumpler, original Sampson Circuit Quarterly Conference minutes (1852–1881, film 553994 item 2), and McGee Cemetery headstone photos.'
      ],
      documents: [
        {
          file: 'sources/jacob-underwood-1851-clinton-postmaster-cert.jpg',
          thumb: 'sources/thumbs/jacob-underwood-1851-clinton-postmaster-cert.jpg',
          title: 'Clinton Citizens’ Certificate for Postmaster Josiah Johnson (Jacob Underwood) — May 24, 1851 North-Carolinian',
          year: 1851,
          type: 'newspaper',
          citation: 'The North-Carolinian (Fayetteville, NC), May 24, 1851, p. 3, col. 1 (DigitalNC)',
          notes: 'Postmaster Josiah Johnson’s May 21 letter enclosing the May 20, 1851 Clinton citizens’ certificate; Jacob Underwood appears in the second name column below Warren Johnson alongside L. C. Hubbard (printed co-signatory only — no autograph, sole authorship, or party affiliation proved).'
        },
        {
          file: 'sources/josiah-underwood-1854-nc-will.jpg',
          thumb: 'sources/thumbs/josiah-underwood-1854-nc-will.jpg',
          title: 'Josiah Underwood Original Will, Page 1 (Item 3 Names Son Jacob Underwood) — 1854 Sampson County',
          year: 1854,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Josiah Underwood, p. 1 (dated Mar. 24, 1854, proved Aug. Term 1854, Ancestry)',
          notes: 'Item 3rd bequeaths $1 to "my Son Jacob Underwood in addition to what I hav heretofore given him" (without valuing prior gifts or identifying a parcel); all 11 items appoint sons Thomas & Uriah executors and name no wife or child’s mother; signature beside seal on p. 2 is partly blotted.'
        },
        {
          file: 'sources/jacob-underwood-1859-clinton-trustees.pdf',
          title: 'Clinton Methodist Trustees’ Report (L. C. Hubbard & Jacob Underwood) — Oct. 7, 1859 (2015 History, pp. 5–7)',
          year: 1859,
          type: 'vital',
          citation: 'First United Methodist Church, Clinton, NC — Church History (2015), pp. 5–7 (lower half p. 6 / PDF p. 2 prints Oct. 7, 1859 trustees’ report)',
          notes: 'Later printed transcription (no autograph, collective report with L. C. Hubbard): values nearly finished Clinton church and lot at $2,500 with $100–200 shortfall (the $950 figure on p. 6 belongs to an Oct. 6, 1858 Hubbard & Allmand A. McKoy report); p. 5 cites 1853 building committee and 1854 lot deed; p. 7 notes son Junius Underwood joined in 1862; conference ordinal differs across editions.'
        },
        {
          file: 'sources/herring-underwood-1869-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-underwood-1869-nc-marriage.jpg',
          title: 'Joseph B. Herring & Emily Underwood Marriage Register (All 4 Parents Named) — Feb. 25, 1869 Sampson County',
          year: 1869,
          type: 'marriage',
          citation: 'Sampson County, NC Marriage Register, Feb. 25, 1869 (Ancestry)',
          notes: 'Row 16: Joseph B. Herring (parents Joseph & Elizabeth Herring) and Emily Underwood (parents Jacob & Mary J. Underwood), married Feb. 25, 1869 at J. Underwood’s by J. M. Mosely, JP.'
        },
        {
          file: 'sources/jacob-underwood-1896-nc-will.jpg',
          thumb: 'sources/thumbs/jacob-underwood-1896-nc-will.jpg',
          title: 'Jacob Underwood Will (Names J. B. Herring Executor & Daughter Emily J. Herring) — 1896 Sampson County',
          year: 1896,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Jacob Underwood, text page 2, 1896 (Ancestry)',
          notes: 'Leaves widowhood life estate to Jemima Underwood, names executor J. B. Herring (initials only) and residuary daughters Emily J. Herring, Mary L. Caison, Frances E. Cooper, and Leah J. Crumpler, and references an unnamed first wife ("James O. Crumpler’s grandmother Underwood"); body penmanship and final distributions remain open.'
        },
        {
          file: 'sources/jacob-underwood-1896-nc-probate.jpg',
          thumb: 'sources/thumbs/jacob-underwood-1896-nc-probate.jpg',
          title: 'Probate of Will of Jacob Underwood (Exhibited by Executor J. B. Herring) — Dec. 12, 1896 Sampson County',
          year: 1896,
          type: 'probate',
          citation: 'Sampson County, NC Superior Court — Probate of Will of Jacob Underwood, Dec. 12, 1896 (Ancestry)',
          notes: 'Will dated June 17, 1896 presented by J. B. Herring (initials only) and proved Dec. 12, 1896 by witnesses R. M. Crumpler and R. C. Turlington before Clerk W. K. Pigford; supports Jacob’s p. 3 signature without proving body penmanship or executor qualification.'
        },
        {
          file: 'sources/jacob-underwood-1896-sampson-obit.jpg',
          thumb: 'sources/thumbs/jacob-underwood-1896-sampson-obit.jpg',
          title: 'Death of Mr. Jacob Underwood (Honeycutts, Nov. 27) — Dec. 3, 1896 Sampson Democrat',
          year: 1896,
          type: 'newspaper',
          citation: 'The Sampson Democrat (Clinton, NC), Thursday, December 3, 1896, p. 3 (Newspapers.com)',
          notes: 'Confirms Nov. 27, 1896 death in Honeycutts and surviving daughter Mrs. A. B. Crumpler; note that the weekly omits daughter Emily Jane Herring (proved in his 1896 will) and prints age "about eighty four."'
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
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1843 Return: J. Underwood Member Lead, pp. 77–78, Internet Archive)', url: 'https://archive.org/download/glnc-1843/GLNC1843_text.pdf#page=77' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1844 Return: Jacob Underwood, p. 56 via DigitalNC)', url: 'https://lib.digitalnc.org/record/25966/files/booklets_015659_000001.pdf#page=58' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1845 Return: Jacob Underwood, p. 78 via DigitalNC)', url: 'https://lib.digitalnc.org/record/25892/files/booklets_004284_000001.pdf#page=78' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1846 Return: Thomas Underwood Comparison Lead, pp. 81–82, DigitalNC)', url: 'https://lib.digitalnc.org/record/23920/files/ncmemory_290079_000001.pdf#page=85' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1849 Return: Jacob Underwood Member, pp. 75–76, DigitalNC)', url: 'https://lib.digitalnc.org/record/23922/files/ncmemory_290523_000001.pdf#page=78' },
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC, p. 363 (M432 r644 n270: Spell Family 57 Handwriting Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/page/n270.jpg' },
        { label: 'The North-Carolinian (Fayetteville, NC) — Clinton Citizens’ Certificate for Postmaster Josiah Johnson (May 24, 1851, p. 3 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84020750/1851-05-24/ed-1/seq-3.pdf' },
        { label: 'Wilmington Journal — Reprint of Clinton Postmaster Certificate (May 30, 1851, p. 2 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84026536/1851-05-30/ed-1/seq-2.pdf' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1851 Return: Jacob Underwood, pp. 138–139 via DigitalNC)', url: 'https://lib.digitalnc.org/record/25925/files/booklets_010224_000001.pdf#page=140' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1852 Return: Jacob Underwood, pp. 90–91 via Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1852free/proceedingsofgra1852free.pdf#page=92' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1853 Return: T. Underwood Only — Comparison Lead, p. 88 via Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1853free/proceedingsofgra1853free.pdf#page=90' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1854 Return: Jacob Underwood, pp. 88–89 via Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1854free/proceedingsofgra1854free.pdf#page=90' },
        { label: 'Sampson County Original Wills — Josiah Underwood (Mar. 24 / Aug. Term 1854, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00787' },
        { label: 'Sampson County Will Book pp. 464–466 — Josiah Underwood Recorded Will (Item 3 Son Jacob, film 004772414 fr. 238 & 240, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/004772414_00238' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1855 Return: Jacob Underwood, pp. 90–91 via DigitalNC)', url: 'https://lib.digitalnc.org/record/25972/files/booklets_016440_000001.pdf#page=90' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1856 Return: Jacob Underwood, p. 101 via DigitalNC)', url: 'https://lib.digitalnc.org/record/25968/files/booklets_015834_000001.pdf#page=103' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1857 Return: Jacob Underwood, pp. 78–79 via Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1857free/proceedingsofgra1857free.pdf#page=80' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1858 Return: Jacob Underwood, p. 95 via Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1858free/proceedingsofgra1858free.pdf#page=97' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1859 Return: Printed "Jacob Underwond" — Comparison Lead, p. 75 via Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1859free/proceedingsofgra1859free.pdf#page=77' },
        { label: 'First United Methodist Church, Clinton, NC — Church History (2015, p. 6: Oct. 7, 1859 Trustees’ Report)', url: 'https://irp.cdn-website.com/917908de/files/uploaded/FUMC%20Church%20History%202015.pdf#page=6' },
        { label: 'NC Conference UMC — First UMC Clinton History (p. 10: Variant Quarterly Conference Ordinal)', url: 'https://nccumc.org/history/wp-content/uploads/sites/14/First-UMC-Clinton-History.pdf#page=10' },
        { label: 'NC Conference UMC Historical Directory — Sampson County Methodist Deed Pointers (Clinton First DB 32:156 & McGee DB 28:143 Lead)', url: 'https://nccumc.org/history/wp-content/uploads/sites/14/sampson20county.pdf' },
        { label: 'Wilmington Journal — Hiram Lodge No. 98 Tribute to Eli Underwood (Feb. 21, 1861, p. 1 — Context Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84026536/1861-02-21/ed-1/seq-1.pdf' },
        { label: 'Wilmington Journal — Sampson Southern Rights Delegates to May 20 Charlotte Meeting (Jacob Underwood & Joseph Herring, Apr. 25, 1861, p. 1 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84026536/1861-04-25/ed-1/seq-1.pdf' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1861 Return: 27 Unnamed Exclusions Comparison Lead, p. 36, DigitalNC)', url: 'https://lib.digitalnc.org/record/104937/files/booklets_003250_000035.jpg' },
        { label: 'Fayetteville Observer — Jacob Underwood, Admr./Commr. of Eli Underwood, Proposed Jan. 6, 1863 Sale Notice (Dec. 15, 1862, p. 2 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn83045228/1862-12-15/ed-1/seq-2.pdf' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1867 Return: Prior Resident List & Officer Comparison Lead, pp. 92–93, Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1867free/proceedingsofgra1867free.pdf#page=95' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1868 Return: J. Underwood Resident Nonmember Lead, pp. 108–109, Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1868free/proceedingsofgra1868free.pdf#page=117' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1869 Return: Jacob Underwood Resident Nonmember, p. 82, Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1869free/proceedingsofgra1869free.pdf#page=84' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1870 Return: Jacob Underwood Resident Nonmember, p. 74, Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1870free/proceedingsofgra1870free.pdf#page=76' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1872 Return: Jacob Underwood Resident Nonmember, pp. 279–280, Internet Archive)', url: 'https://archive.org/download/proceedingsofgra1872free/proceedingsofgra1872free.pdf#page=92' },
        { label: 'Grand Lodge of NC Proceedings — Hiram Lodge No. 98, Clinton (1873 Return: J. Underwood Resident Nonmember Lead, pp. 99–100, DigitalNC)', url: 'https://lib.digitalnc.org/record/107139/files/proceedingsofgra1873free_0110.jpg' },
        { label: 'Sampson County, NC Marriage Register — Joseph B. Herring & Emily Underwood (Feb. 25, 1869, J M Moseley JP, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_342856-00239' },
        { label: 'Raleigh Christian Advocate — Mary J. Underwood Memorial by J. T. Kendall (May 12, 1886, p. 5 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn92072992/1886-05-12/ed-1/seq-5.pdf' },
        { label: 'The Progressive Farmer — Sampson Correspondence List (Jacob Underwood, Text Omitted — Lead Only, Dec. 10, 1895, p. 7 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn92073049/1895-12-10/ed-1/seq-7.pdf' },
        { label: 'Sampson County Original Wills — Jacob Underwood (June 17 / Dec. 12, 1896, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00781' },
        { label: 'The Sampson Democrat — Death of Mr. Jacob Underwood (Dec. 3, 1896, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/62635504/' },
        { label: 'The News Dispatch (Clinton, NC) — Son Junius Underwood Memorial (May 27, 1915, p. 2 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn91068085/1915-05-27/ed-1/seq-2.pdf' },
        { label: 'Find a Grave — McGee UMC Cemetery, Sampson County, NC (Jacob Underwood, d. 1896)', url: 'https://www.findagrave.com/' }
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
      tagline: 'Wife of Jacob Underwood (1869 marriage register & 1925 Emily Jane Herring death certificate)',
      summary:
        'Born circa 1826 in Sampson County, North Carolina (enumerated at age 24 in 1850, 44 in 1870, and 53 in 1880 in Jacob Underwood’s household). Named "Mary J. Underwood" alongside Jacob Underwood as parents of Emily Underwood on the Feb. 25, 1869 Sampson County Marriage Register, and explicitly identified as "Mary Jane Parker" on daughter Emily Jane (Underwood) Herring’s 1925 NC death certificate. A contemporary May 12, 1886 Raleigh Christian Advocate memorial by Clinton circuit pastor Rev. J. T. Kendall confirms her sudden death on the morning of April 9, 1886 (giving "aged about 63 years," slightly older than 1850/1880 census ages).',
      tidbits: [
        {
          title: 'May 12, 1886 Raleigh Christian Advocate Memorial Confirms April 9 Death Date',
          text: 'Writing in the Raleigh Christian Advocate (May 12, 1886, p. 5, col. 2), Rev. J. T. Kendall (confirmed as preacher in charge of the Clinton circuit in the June 30, 1886 Advocate, p. 4) remembers "Mary J. Underwood, the beloved wife of Jacob Underwood," who went to bed in usual health and died very suddenly on the morning of April 9, 1886, "aged about 63 years," after her husband and an unnamed daughter found her in distress. Contemporaneously locks the April 9, 1886 death date (compare 1850 age 24 and 1880 age 53, closer to 1826–27 than 1823; no maiden name, specific cause, or burial stated in the memorial).',
          confidence: 'verified'
        },
        {
          title: 'Confirmed Mother on Both 1869 Marriage Register & 1925 Death Certificate',
          text: 'Named Mary J. Underwood (parents of bride Emily Underwood) in the Feb. 25, 1869 Sampson County Marriage Register and Mary Jane Parker on Emily’s Nov. 8, 1925 death certificate; buried at McGee UMC Cemetery beside husband Jacob Underwood and daughter Emily Jane Herring.',
          confidence: 'verified'
        }
      ],
      chartNotes: 'Feb. 25, 1869 marriage register (column reading: J M Moseley JP, place "J Underwood", Mary J. Underwood under married surname, no signatures) and Nov. 8, 1925 death certificate verify her marriage to Jacob Underwood, maiden name Parker, and maternity of Emily Jane Underwood; 1850 Sampson p. 363 (M432 r644 n270, Spell family 57 handwriting comparison) shows why family 42 line 18 infant 2/12 still looks closer to Anna than Emily; Rev. J. T. Kendall’s May 12, 1886 Raleigh Christian Advocate memorial (corroborated for circuit locality by the June 30, 1886 Advocate p. 4) contemporaneously confirms her sudden April 9, 1886 death (estimating age ~63 vs. 1850/1880 census ~1826–27; no maiden name, cause, or burial stated). Jacob’s June 17, 1896 will mentions a bed/quilts given to grandson James O. Crumpler by "James O. Crumpler’s grandmother Underwood (my first wife)" without naming her or Emily’s mother (cross-reference only). Her own Parker parents remain open.',
      nextLookups: [
        'Obtain a direct headstone photograph at McGee Cemetery (to check inscribed birth date against ~1823 vs. ~1826–27) and identify Mary Jane Parker’s parents in pre-1850 Sampson County Parker estates and deeds.'
      ],
      documents: [
        {
          file: 'sources/herring-underwood-1869-nc-marriage.jpg',
          thumb: 'sources/thumbs/herring-underwood-1869-nc-marriage.jpg',
          title: 'Joseph B. Herring & Emily Underwood Marriage Register (All 4 Parents Named) — Feb. 25, 1869 Sampson County',
          year: 1869,
          type: 'marriage',
          citation: 'Sampson County, NC Marriage Register, Feb. 25, 1869 (Ancestry)',
          notes: 'Row 16: Joseph B. Herring (parents Joseph & Elizabeth Herring) and Emily Underwood (parents Jacob & Mary J. Underwood), married Feb. 25, 1869 at J. Underwood’s by J. M. Mosely, JP.'
        },
        {
          file: 'sources/mary-jane-parker-1886-advocate-memorial.jpg',
          thumb: 'sources/thumbs/mary-jane-parker-1886-advocate-memorial.jpg',
          title: 'Mary J. Underwood Memorial by J. T. Kendall (Died Apr. 9) — May 12, 1886 Raleigh Christian Advocate',
          year: 1886,
          type: 'newspaper',
          citation: 'Raleigh Christian Advocate (Raleigh, NC), Wednesday, May 12, 1886, p. 5, col. 2 (DigitalNC)',
          notes: 'Signed memorial by Clinton circuit pastor J. T. Kendall recording the sudden death of Mary J. Underwood, beloved wife of Jacob Underwood, on the morning of April 9, 1886, aged about 63 (vs. 1850/1880 census ~1826–27); no maiden name, cause, or burial stated.'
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
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC, p. 363 (M432 r644 n270: Spell Family 57 Handwriting Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/page/n270.jpg' },
        { label: 'Sampson County, NC Marriage Register — Joseph B. Herring & Emily Underwood (Feb. 25, 1869, J M Moseley JP, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_342856-00239' },
        { label: 'Raleigh Christian Advocate — Mary J. Underwood Memorial by J. T. Kendall (May 12, 1886, p. 5 via DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn92072992/1886-05-12/ed-1/seq-5.pdf' },
        { label: 'Raleigh Christian Advocate — Rev. J. T. Kendall on Clinton Circuit (June 30, 1886, p. 4 — Author Locality Lead, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn92072992/1886-06-30/ed-1/seq-4.pdf' },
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
      dates: 'c. 1779 – aft. July 1860',
      birthYear: 1779,
      deathYear: 1860,
      birthPlace: 'Marion District, SC',
      deathPlace: 'Marion District, South Carolina',
      branch: 'bryant',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Son "Wm Briant" in Jesse Bryant’s 1818/1822 will & Marion farmer (age 76 in 1850, 81 in 1860)',
      summary:
        'Directly named as son "Wm Briant" among the ten surviving children in Jesse Bryant’s Feb. 24, 1818 Marion District will (witnessed oath Oct. 28, 1822; Will Book 1, p. 204). Enumerated as farmer William Bryant, age 76 (born Marion, $500 real estate), with Rebecca (63) and James (12) in the October 18, 1850 Marion District census — and alive July 7, 1860 at age 81 with Rebecca (73). Sellers’ 1902 History of Marion County (p. 198) preserves folklore of constable William Bryant while keeping his link to Stephen D. Bryant unproved by probate.',
      tidbits: [
        {
          title: 'Named Son in Jesse Bryant’s 1818 Will & 1850/1860 Marion Household With Rebecca',
          text: 'Jesse Bryant’s Feb. 24, 1818 will (proved by witness oath Oct. 28, 1822) explicitly names son "Wm Briant" alongside wife Mourning Briant. The Oct. 18, 1850 Marion District census (dwelling 1272, family 1277) enumerates farmer William Bryant (76, Marion) with Rebecca (63) and James (12), and the July 7, 1860 schedule still finds Wm (81) and Rebecca (73) together.',
          confidence: 'verified'
        },
        {
          title: 'Sellers’ 1902 Folklore: Constable William Bryant & the Bull Yearling Levy',
          text: 'W. W. Sellers’ 1902 History of Marion County (p. 198) tells how "old man William Bryant," long a Marion constable, chased a bull yearling around a cowpen by its tail to lay a magistrate’s writ upon its back, declaring, "I levy upon this yearling in the name of the State of South Carolina!" — while cautioning that his Bryant family sketch was not certain in every particular.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/jesse-bryant-1806-marion-deed.jpg',
          thumb: 'sources/thumbs/jesse-bryant-1806-marion-deed.jpg',
          title: 'Jesse Bryan to William Bryan — 100 Acres on Sand Hill Bay (Dec. 6, 1806 / Recorded Apr. 20, 1816, Marion, SC)',
          year: 1806,
          type: 'deed',
          citation: 'Marion District, SC Deed Register p. 297 — Jesse Bryan to William Bryan, Dec. 6, 1806; witness oath Jan. 31, 1807; recorded Apr. 20, 1816 (Scan courtesy Brent R. Brian & Martha M. Brian, BMGen)',
          notes: 'Registered clerk’s copy reciting $70 paid by William Bryan for ~100 acres on NW side of Sand Hill Bay (title from Barnabas Watson / John Smith Senr. -> John Smith to Jesse Bryan), proved Jan. 31, 1807 by Samuel Gasque (co-witness Bennet Flowers) before Robt. Moody Q.U.; recorded Apr. 20, 1816 (separate transcription misreads 1846). Provisional attribution — no autograph, kinship, middle initial, or wife’s dower stated.'
        },
        {
          file: 'sources/jesse-bryant-1818-sc-will.jpg',
          thumb: 'sources/thumbs/jesse-bryant-1818-sc-will.jpg',
          title: 'Jesse Bryant Will (Names Wife Mourning & Son William) — Feb. 24, 1818 / Sworn Oct. 28, 1822 Marion, SC',
          year: 1818,
          type: 'probate',
          citation: 'Marion District, SC Will Book 1, p. 204 — Jesse Bryant Will, Feb. 24, 1818; witness oath Oct. 28, 1822; recorded June 15, 1829 (Ancestry)',
          notes: 'Leaves Catfish Creek plantation to daughter Smithy, remainder for life to wife Mourning Briant, then equal division among ten children including Wm [William] Briant.'
        },
        {
          file: 'sources/william-bryant-1850-census.jpg',
          thumb: 'sources/thumbs/william-bryant-1850-census.jpg',
          title: 'William (76), Rebecca (63) & James (12) Bryant — 1850 U.S. Census (Marion District, SC)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Marion District, South Carolina, p. 168 (NARA M432 roll 856)',
          notes: 'Dwelling 1272, family 1277, lines 11–13: William Bryant (76, farmer, $500 real estate, Marion), Rebecca (63, Marion), and James (12, Marion, attended school).'
        },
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
        'Jesse Bryant’s 1818 will (oath Oct. 28, 1822) proves son William Bryant, and a Marion District registered deed (p. 297, scan courtesy Brent R. Brian & Martha M. Brian, BMGen) records Jesse Bryan conveying ~100 acres on the NW side of Sand Hill Bay (title from Barnabas Watson / John Smith Senr. -> John Smith to Jesse Bryan) to William Bryan for $70 on Dec. 6, 1806 (proved Jan. 31, 1807 by Samuel Gasque w/ co-witness Bennet Flowers before Robt. Moody Q.U.; recorded Apr. 20, 1816 [transcription prints 1846] — provisional attribution; clerk’s copy gives no autograph, kinship, middle initial, or dower release; distinct from Evan Evans mill tract in 1797 will). 1850/1860 Marion censuses document William (76/81) & Rebecca (63/73); note enumerator literacy marks on the originals — 1850 p. 168 col. 12 is blank for both William & Rebecca, whereas 1860 p. 100 dw. 793 line 36 has a stroke in col. 13 (inability to read and write) for William (line 37 Rebecca blank; post office space unfilled on p. 100 — look for witnessed marks and dictated declarations as well as signatures). William’s middle initial "H.", exact death date, and link to Stephen D. Bryant remain unproved by primary probate. Additional investigative leads (cited only, not archived as scans): (1) W. W. Sellers’ 1902 History of Marion County (Emory copy: pp. 197, 394, 475–476, 488–489 — same single-author retrospective compilation as pp. 198–199, NOT independent proof) places William above Ebenezer Church, estimates death 25–30 years earlier at age 89, names Rebecca Miller and "oldest" son John M. Bryant, notes two Lane marriages (p. 394), repeats the Widow Miller / Norton account alongside William Bryant of Horry + Sarah Ann Norton / Evans Bryant + Mary Norton (pp. 475–476), and leaves uncertain whether Nat or Elias Miller married an Atkinson daughter (pp. 488–489); (2) 1850 Marion p. 132 (n135: separate William & Sarah / Evan & Mary Bryant — keep distinct from p. 168), 1850 p. 141 (n144: John 45 & Jane 42 + separate Solomon 21 entry, bracketed by p. 140 Martha Dorman & p. 142 Mary Johnson / Elijah Rogers), and 1860 Catfish p. 176 (n178: John M. 55 & Jane 50 — no proved descent); (3) 1850 Marion Lane comparison leads immediately following p. 168 — p. 169 (n172, dw. 1282: Stephen & Flora Lane w/ Ann & William; lines 1–3 hold a different Rebecca) and p. 170 (n173, dw. 1294: James 35 & Susan 37 Lane w/ Mary 12, Rebecca 10, David 8, Susan 2, followed by James Lane Sr. — testing Sellers p. 394, where 4 younger entries complicate one son/one daughter; Susan candidate only, no maiden name or kinship stated); (4) 1868 SC Military Government Voter Abstracts (clerk’s hand, no William or Rebecca present) — Berry’s Cross Roads p. 421 (David & Solomon Bryant), Berry’s Cross Roads p. 427 (separate James & J. C. Lane plus Bryant Lane), and Marion C.H. p. 483 (John M. Bryant, separate precinct; no proof of parentage or descent); (5) 1920 Dillon Co. SC death index #20242 (Mary S. Bryant age 34 vs. Bryant-Lane cemetery Mary Bryant age 85 — do NOT merge); (6) undated Marion Antioch Baptist roll transcription (1868/1869 separate lists, no ages/spousal link — check original 1851–1878 Furman microfilm and Catfish Creek Baptist 1829 dismissal minutes).',
      nextLookups: [
        'Inspect Marion L 34001 starting at Book F p. 297 (verifying book letter, adjacent entries, and prior Watson/Smith deeds & plats), plus SCDAH L 34015 (Magistrates Court civil dockets 1841–47 for constable executions/returns), L 34005 (judgment index 1800–70), L 34012 (marriage license transcript 1800–59), L 34008 (estate papers incl. Jesse Bryant roll 33/116 for a signed receipt/mark by Wm and William’s post-July 1860 estate), L 34017/L 34007 (equity), and two James Lane estates / Susan Lane dower releases.',
        'Inspect original Marion Antioch Baptist Church records (1851–1878, Furman microfilm) and Catfish Creek Baptist (Dillon, 1802–1997, Furman) 1829 dismissal minutes for William, Rebecca & Susan, plus Dillon Co. SC death cert #20242 (Sept. 30, 1920, Mary S. Bryant) and Bryant-Lane cemetery marker photographs.'
      ],
      sources: [
        { label: 'Marion District, SC Deed Register p. 297 — Jesse Bryan to William Bryan, 100 Acres Sand Hill Bay (Dec. 6, 1806 / Rec. Apr. 20, 1816 — Courtesy Brent R. & Martha M. Brian, BMGen)', url: 'https://bmgen.com/document/scans/Deed_SC_Marion_Jesse_Bryan_William_Bryan_1806_Scans.pdf' },
        { label: 'Marion District, SC Will Book 1, p. 204 — Jesse Bryant Will (1818/1822, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9080/images/007649025_00128' },
        { label: '1850 U.S. Census — Marion District, SC (William & Rebecca Bryant, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n171.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 169 (Neighboring Stephen & Flora Lane Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n172.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 170 (James & Susan Lane / James Lane Sr. Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n173.jpg' },
        { label: 'W. W. Sellers, A History of Marion County, SC (1902, pp. 198–199 — FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-99DX-4ZY' },
        { label: 'W. W. Sellers, A History of Marion County, SC (1902, Emory Copy: pp. 197, 394, 475–476, 488–489 — Lead Only, Internet Archive)', url: 'https://archive.org/download/02031021.3440.emory.edu/02031021_3440.pdf#page=212' },
        { label: '1850 U.S. Census — Marion District, SC, p. 132 (Separate William & Sarah / Evan & Mary Bryant Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n135.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 140 (Martha Dorman Neighborhood Locator Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n143.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 141 (John & Jane Bryant / Separate Solomon Entry Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n144.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 142 (Mary Johnson & Elijah Rogers Neighborhood Locator Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n145.jpg' },
        { label: '1860 U.S. Census — Marion District (Catfish), SC, p. 176 (John M. & Jane Bryant Household Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu1223unix/page/n178.jpg' },
        { label: 'SC Abstract of Voter Registrations, 1868 — Berry’s Cross Roads, Marion Co., p. 421 (David & Solomon Bryant Clerk Abstract Lead Only, USC Digital)', url: 'https://digital.tcl.sc.edu/iiif/2/voterreg:1638/full/full/0/default.jpg' },
        { label: 'SC Abstract of Voter Registrations, 1868 — Berry’s Cross Roads, Marion Co., p. 427 (James, J. C. & Bryant Lane Clerk Abstract Lead Only, USC Digital)', url: 'https://digital.tcl.sc.edu/iiif/2/voterreg:1641/full/full/0/default.jpg' },
        { label: 'SC Abstract of Voter Registrations, 1868 — Marion Court House, Marion Co., p. 483 (John M. Bryant Clerk Abstract Lead Only, USC Digital)', url: 'https://digital.tcl.sc.edu/iiif/2/voterreg:1669/full/full/0/default.jpg' },
        { label: 'SC Board of Health Death Index 1915–1924 (Part 3, p. 86 — Dillon #20242 Mary S. Bryant Age-34 vs. Age-85 Conflict Lead, SC DPH)', url: 'https://dph.sc.gov/sites/scdph/files/docs/VitalRecords/Docs/SCDeathIndexes/SCDeathIndexes-B-1915-1924_2.pdf#page=86' },
        { label: 'SCIWAY3 / Marion Antioch Baptist Roll Transcription (Unverified 1868/1869 Separate-List Lead Only)', url: 'https://www.sciway3.net/proctor/marion/church/Antioch_Baptist.html' },
        { label: 'Furman University — SC Baptist Collection Microfilm Guide (Marion Antioch 1851–1878 Locator)', url: 'https://libguides.furman.edu/special-collections/sc-baptist-collection/microfilm' }
      ]
    },

    {
      id: 'rebecca-miller',
      name: 'Rebecca (Miller) Bryant',
      maidenName: 'Miller',
      dates: 'c. 1786 – aft. July 1860',
      birthYear: 1786,
      deathYear: 1860,
      birthPlace: 'South Carolina',
      deathPlace: 'Marion District, South Carolina',
      branch: 'bryant',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Enumerated with William Bryant in 1850 (age 63) & July 1860 (age 73) Marion District censuses',
      summary:
        'Enumerated in October 1850 (Marion District, dwelling 1272, family 1277) at age 63 (born Marion, S.C.) with William Bryant (76) and James Bryant (12), and still living in Marion on July 7, 1860 at age 73 alongside William (81). Her maiden name Miller, 1802 marriage date, and maternal link to Stephen D. Bryant await Marion probate or church records.',
      tidbits: [
        {
          title: '1850 & 1860 Marion District Censuses Lock Household With William Bryant',
          text: 'The October 18, 1850 Marion schedule records Rebecca (63, born Marion) with farmer William Bryant (76) and James (12); ten years later on July 7, 1860 (dwelling 793), Rebecca Bryant (73) still appears beside Wm Bryant (81).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/william-bryant-1850-census.jpg',
          thumb: 'sources/thumbs/william-bryant-1850-census.jpg',
          title: 'William (76), Rebecca (63) & James (12) Bryant — 1850 U.S. Census (Marion District, SC)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Marion District, South Carolina, p. 168 (NARA M432 roll 856)',
          notes: 'Dwelling 1272, family 1277, lines 11–13: William Bryant (76, farmer, $500 real estate, Marion), Rebecca (63, Marion), and James (12, Marion, attended school).'
        }
      ],
      chartNotes:
        '1850 and 1860 Marion censuses confirm Rebecca with William Bryant (born c. 1786–87, Marion, S.C.); literacy columns appear blank for Rebecca in both 1850 (p. 168 col. 12) and 1860 (p. 100 line 37 col. 13, whereas William carries a stroke in col. 13 — a blank supplies no writing specimen; post office space on 1860 p. 100 unfilled). Maiden surname Miller, 1802 marriage, and link to Stephen D. Bryant remain provisional. Additional investigative leads (cited only, not archived as scans): (1) W. W. Sellers’ 1902 History of Marion County (Emory copy: pp. 197, 394, 475–476, 488–489 — single-author retrospective compilation, NOT independent proof) names Rebecca Miller as wife of William Bryant, notes two Bryant–Lane marriages (p. 394), states William Norton married a "Widow Miller, maiden name not known" alongside a separate William Bryant of Horry + Sarah Ann Norton alliance (pp. 475–476), and leaves uncertain whether Nat or Elias Miller married an Atkinson daughter (pp. 488–489 — no Atkinson mother proved for Rebecca); (2) 1850 Marion p. 132 (n135: separate William & Sarah / Evan & Mary Bryant), 1850 p. 141 (n144: John 45 & Jane 42 + separate Solomon 21, bracketed by p. 140 Martha Dorman & p. 142 Mary Johnson / Elijah Rogers), and 1860 Catfish p. 176 (n178: John M. 55 & Jane 50 — neighboring Miller household offers no link to Rebecca); (3) 1850 Marion Lane comparison leads immediately after p. 168 — p. 169 (n172, dw. 1282: Stephen & Flora Lane w/ Ann & William; lines 1–3 hold a different Rebecca) and p. 170 (n173, dw. 1294: James 35 & Susan 37 Lane w/ Mary 12, Rebecca 10, David 8, Susan 2, followed by James Lane Sr. — testing Sellers p. 394; Susan candidate only, no maiden name or kinship stated); (4) 1868 SC Military Government Voter Abstracts (clerk’s hand, neither William nor Rebecca present) — Berry’s Cross Roads p. 421 (David & Solomon Bryant), Berry’s Cross Roads p. 427 (separate James & J. C. Lane plus Bryant Lane), and Marion C.H. p. 483 (John M. Bryant); (5) 1920 Dillon Co. SC death index #20242 (Mary S. Bryant age 34 vs. Bryant-Lane cemetery Mary Bryant age 85 — do NOT merge); (6) undated Marion Antioch Baptist roll transcription (Rebecca Bryant d. 1869 & William Bryant d. 1868 on separate lists — no ages/spousal link/maiden name; check original 1851–1878 Furman microfilm, Catfish Creek Baptist 1829 dismissal minutes, and 1870 SC mortality schedule for late-1869 deaths).',
      nextLookups: [
        'Investigate SCDAH Horry County L 26062/L 26065/L 26068 estate papers, bonds, and inventories from 1803 (for the reported 1805 William Norton will, box 6 bundle 3), Marion L 34008/L 34012/L 34001 records (incl. James Lane estates & Susan Lane dower releases), 1870 Marion mortality schedule (if Antioch 1869 is right), and old Millers / Macedonia (Mullins) church & Simeon Campbell papers.',
        'Inspect original Marion Antioch Baptist Church records (1851–1878, Furman microfilm) and Catfish Creek Baptist (Dillon, 1802–1997, Furman) 1829 dismissal minutes, plus Dillon Co. SC death cert #20242 (Sept. 30, 1920, Mary S. Bryant) and Bryant-Lane cemetery marker photographs.'
      ],
      sources: [
        { label: '1850 U.S. Census — Marion District, SC (William & Rebecca Bryant, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n171.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 169 (Neighboring Stephen & Flora Lane Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n172.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 170 (James & Susan Lane / James Lane Sr. Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n173.jpg' },
        { label: 'W. W. Sellers, A History of Marion County, SC (1902, Emory Copy: pp. 197, 394, 475–476, 488–489 — Lead Only, Internet Archive)', url: 'https://archive.org/download/02031021.3440.emory.edu/02031021_3440.pdf#page=212' },
        { label: '1850 U.S. Census — Marion District, SC, p. 132 (Separate William & Sarah / Evan & Mary Bryant Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n135.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 140 (Martha Dorman Neighborhood Locator Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n143.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 141 (John & Jane Bryant / Separate Solomon Entry Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n144.jpg' },
        { label: '1850 U.S. Census — Marion District, SC, p. 142 (Mary Johnson & Elijah Rogers Neighborhood Locator Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0856unix/page/n145.jpg' },
        { label: '1860 U.S. Census — Marion District (Catfish), SC, p. 176 (John M. & Jane Bryant Household Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu1223unix/page/n178.jpg' },
        { label: 'SC Abstract of Voter Registrations, 1868 — Berry’s Cross Roads, Marion Co., p. 421 (David & Solomon Bryant Clerk Abstract Lead Only, USC Digital)', url: 'https://digital.tcl.sc.edu/iiif/2/voterreg:1638/full/full/0/default.jpg' },
        { label: 'SC Abstract of Voter Registrations, 1868 — Berry’s Cross Roads, Marion Co., p. 427 (James, J. C. & Bryant Lane Clerk Abstract Lead Only, USC Digital)', url: 'https://digital.tcl.sc.edu/iiif/2/voterreg:1641/full/full/0/default.jpg' },
        { label: 'SC Abstract of Voter Registrations, 1868 — Marion Court House, Marion Co., p. 483 (John M. Bryant Clerk Abstract Lead Only, USC Digital)', url: 'https://digital.tcl.sc.edu/iiif/2/voterreg:1669/full/full/0/default.jpg' },
        { label: 'SC Board of Health Death Index 1915–1924 (Part 3, p. 86 — Dillon #20242 Mary S. Bryant Age-34 vs. Age-85 Conflict Lead, SC DPH)', url: 'https://dph.sc.gov/sites/scdph/files/docs/VitalRecords/Docs/SCDeathIndexes/SCDeathIndexes-B-1915-1924_2.pdf#page=86' },
        { label: 'SCIWAY3 / Marion Antioch Baptist Roll Transcription (Unverified 1868/1869 Separate-List Lead Only)', url: 'https://www.sciway3.net/proctor/marion/church/Antioch_Baptist.html' },
        { label: 'Furman University — SC Baptist Collection Microfilm Guide (Marion Antioch 1851–1878 Locator)', url: 'https://libguides.furman.edu/special-collections/sc-baptist-collection/microfilm' },
        { label: 'FamilySearch — Marion District, SC Records & 1860 Census', url: 'https://www.familysearch.org/' }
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
      tagline: 'Deceased "John Herring" in 1821–28 Sampson estate (widow Bathsheba, heir Joseph, son Silas; "Jonathan Bruce" unproved)',
      summary:
        'Traditional Sampson County reconstructions identify Jonathan Bruce Herring I (c. 1766 – Mar. 3, 1814) as husband of Bathsheba Sessions, father of Joseph Herring, and son of Richard Herring. Direct Sampson County estate filings (film 007384325, frames 857–875, jacket "Herring, John 1821," administrator Stephen Herring) document a deceased "John Herring" whose widow Bathsheba Herring received a 713-acre Little Coharie / Rattlesnake Branch dower and one year’s provisions in 1821 alongside a ten-share division (four drawn by Mary, Bathsheba, Richard Herring, and Ann Brown; six left for minor heirs), whose Sept. 21, 1821 sale sold two family Bibles to Enoch and Joseph Herring, whose Nov. Term 1823 six-share division names heir Joseph Herring drawing Lot 2, and whose Nov. 13, 1828 division explicitly names son Silas Herring — while no primary record expands "John" to "Jonathan Bruce," reconciles the 1821 sale/provisions with a proposed 1814 death, or states Joseph’s exact degree of kinship.',
      tidbits: [
        {
          title: '1821–1828 Sampson Estate Packet: Dower, Provisions, Ten Shares, Two Bibles, Heir Joseph & Son Silas',
          text: 'Film 007384325 (fr. 857–875, jacket "Herring, John 1821," admr. Stephen Herring) preserves six interlocking filings for "John Herring Deceased": (1) Sept. 21, 1821 perishable-property sale & inventory (fr. 868–871: 16 enslaved people incl. 4 unnamed; two "Fammily Bible[s]" sold to Enoch Herring [$0.50] and Joseph Herring [$0.60] — no interior pages/provenance shown; purchases by Joseph, Bathsheba, Mary, and Richard Herring); (2) 1821 widow’s allowance (fr. 860–861, four committee signatures: crop, 24 hogs, cow/calf, heifer, and "[five?]" leather sides vs. "four" on sale summary fr. 870); (3) Sept. 25, 1821 713-acre Little Cohera / "Rattle Snake branch" dower plat for "Bathsheba Herring Widow of John Herring Dec’d" (fr. 875, surveyor E. Herring; jury incl. George Robinson & Lott Rich [tentative]); (4) Sept. 25, 1821 ten-share division of enslaved people valued at $5,000 (fr. 857–859: four lots drawn — Mary Herring $575, Bathsheba Herring $400 [incl. Sally], Richard Herring $500, Ann Brown $500 — leaving six shares undivided for minor heirs, unnamed); (5) Nov. Term 1823 six-share division (fr. 863, Book A p. 14: "Joseph Herring being the only heir that [drew] his share" took Lot 2 [Isaac & Rose, $650] and settled by note — NO stated degree of kinship, NO signature by Joseph, and $113.50 vs. $112.50 discrepancy); and (6) Nov. 13, 1828 allotment explicitly calling Silas Herring son of John Herring dec’d (fr. 864; companion Feb. 16, 1824 admr. Stephen Herring settlement [fr. 872–873] & Dec. 20, 1829 allotment to Hanson [?] W. Herring [fr. 866]). None expands John to Jonathan Bruce.',
          confidence: 'verified'
        },
        {
          title: 'Archival Deed, Tax & Black River Patent Leads (Unexpanded "John Herring")',
          text: 'Sampson deed abstracts note 265 acres from Richard to John (DB 12 p. 21) and Apr. 17, 1810 instruments involving John, Stephen, and lands near Richard Sessions (DB 15 pp. 74 & 87 — note components 265+100+225 = 590, not 690, with 225a referencing John Treadwell; compare 1,815 vs. 1,715 taxed acres in original deeds), alongside a Nov. Term 1802 road jury order under Constable Richard Sessions and a separate 1815 namesake John Herring (SR.204.1.8 scan 34 vs. Bathsheba on scan 54). Four New Hanover Black River land patent files (0359 [1802, 100a], 2668 [1802–05, 150a], 2825 [1809–10, 200a jointly w/ Anthony D. Burdeaux], 2839 [1809–10, 63a]) are independent search leads only — test chain carriers against Sampson File 1086 (225a, 1804) and DB 15 p. 74 before equating with John/Jonathan or Bathsheba.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Direct primary Sampson County estate filings (film 007384325 fr. 857–875, admr. Stephen Herring) prove deceased "John Herring" as husband of widow Bathsheba Herring (1821 713-acre dower fr. 875, widow’s year’s provisions fr. 860–861, Sept. 25, 1821 ten-share division fr. 857–859 leaving 6 shares for minor heirs), father of son Silas Herring (Nov. 13, 1828 fr. 864; companion 1824 fr. 872–873 & 1829 fr. 866), and estate source for heir Joseph Herring drawing Lot 2 of six shares (Nov. Term 1823 fr. 863, Book A p. 14 — NO stated degree of kinship, NO signature by Joseph, $113.50 vs. $112.50 discrepancy) plus two family Bibles sold Sept. 21, 1821 to Enoch ($0.50) and Joseph ($0.60) Herring (fr. 868–871 — no interior pages or provenance shown). CRITICAL OPEN QUESTIONS: NO primary record expands "John" to "Jonathan Bruce," and the 1821 perishable-property sale and one year’s widow’s support need reconciliation with the proposed Mar. 3, 1814 death date and earlier 1815 tax / 1820 census returns before fixing a death year or merging namesakes; all parent/child edges remain provisional. Neighborhood & collateral leads (cited only): 1820 Sampson p. 280 (#page=213: Lot Rich & Wright Senr above apparent Bathsheba Herring, comparing to 1821/1823/1828 committee names) & pp. 282–283 (#page=214: Stephen, Enoch, Gabriel Herring + Treadwell); four New Hanover Black River patent files (0359, 2668, 2825, 2839); NC DAR Gabriel Herring Bible citations (V268 p. 28 & V178 p. 37) and Pender Library’s W. Dallas Herring Collection.',
      nextLookups: [
        'Inspect Sampson County Court minutes for Stephen Herring’s initial administrator appointment (reconciling the 1821 sale/year’s support against the proposed 1814 death and 1815/1820 returns), Nov. Term 1823 court minutes, Book A p. 14 recorded copy, guardian accounts, and Joseph Herring’s 1823 settlement note.',
        'Trace the two family Bibles purchased Sept. 21, 1821 by Enoch Herring ($0.50) and Joseph Herring ($0.60), and check jury/appointment orders naming Lott Rich and John Wright Senr.',
        'Pull original Sampson deeds DB 12 p. 21 and DB 15 pp. 74 & 87 (reconciling 590 vs. 690 and 1,815 vs. 1,715 acres), Sampson File 1086 (1804), New Hanover Black River patents 0359, 2668, 2825 (Burdeaux), and 2839, Nov. Term 1802 Court minutes (film 008139513 fr. 182–87), NC DAR Gabriel Herring Bible copies (V268 p. 28; V178 p. 37), and Pender Library’s W. Dallas Herring Collection.'
      ],
      sources: [
        { label: 'Sampson County Estate Papers — John Herring Sept. 25, 1821 Ten-Share Division (Four Drawn Incl. Bathsheba; Six Undivided, fr. 859, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00859' },
        { label: 'Sampson County Estate Papers — Bathsheba Herring 1821 One Year’s Provisions Allowance (Widow of John Herring Dec’d, fr. 860, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00860' },
        { label: 'Sampson County Estate Papers — John Herring Sale (Sept. 21, 1821: Stephen Herring Admr. & Two Family Bibles, fr. 870, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00870' },
        { label: 'Sampson County Estate Papers — Bathsheba Herring 713-Acre Dower Plat (Widow of John Herring Dec’d, Sept. 25, 1821, fr. 875, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00875' },
        { label: 'Sampson County Estate Papers — John Herring Nov. Term 1823 Division (Joseph Herring Draws Lot 2 as Heir, fr. 863, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00863' },
        { label: 'Sampson County Estate Papers — Silas Herring Share of Father John Herring’s Estate (Nov. 13, 1828, fr. 864, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00864' },
        { label: '1820 U.S. Census — Sampson County, NC, p. 280 (Lot Rich, Wright Senr & Bathsheba Herring Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationsc18200085unit/populationsc18200085unit.pdf#page=213' },
        { label: '1820 U.S. Census — Sampson County, NC, pp. 282–283 (Stephen, Enoch & Gabriel Herring / Treadwell Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationsc18200085unit/populationsc18200085unit.pdf#page=214' },
        { label: 'GenealogyFacts — Sampson / New Hanover Black River Herring Land Patents (Files 0359, 2668, 2825, 2839 Lead Only)', url: 'https://www.genealogyfacts.org/GFData/NC/NCSampson/NCSampson_County_Land_Patents_Herring.htm' },
        { label: 'Yancey Family Genealogy — NC DAR Herring Bible Finding List (Gabriel Herring & Jannet Andres Collateral Locator)', url: 'https://yanceyfamilygenealogy.org/Family_Bibles_starting_with_letter/H/HERRING.htm' },
        { label: 'Pender County Public Library — W. Dallas Herring Collection Inventory (John / John Senior / Gabriel Files)', url: 'https://penderpubliclibrary.org/CarolinaHeritageResearch/w-dallas-herring-collection' },
        { label: 'FamilySearch — Sampson County, NC Deeds (DB 12 p. 21; DB 15 pp. 74, 87) & Court Minutes', url: 'https://www.familysearch.org/' }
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
      tagline: 'Daughter "Bathshaba Herring" in Richard Sessions’ 1812 will; widow of John Herring in 1821 713-acre dower & 1854 estate',
      summary: 'Directly named "Bathshaba Herring" among the children of Richard Sessions and wife Esther in Richard’s Sampson County will (probable execution date April 11, 1812; archived under 1816 folder), alongside brother Boon Sessoms — documenting the Sessions/Boon naming trail without naming her husband. In 1821 Sampson County probate papers for "John Herring Dec’d" (film 007384325, fr. 857–875, admr. Stephen Herring), she received a 713-acre Little Coharie / Rattlesnake Branch dower plat (Sept. 25, 1821), one year’s widow’s provisions, one of four drawn shares in a ten-share division ($400, leaving six shares for minor heirs), and household items at the Sept. 21, 1821 sale. Following her death by late 1854, her estate inventory (Dec. 23, 1854, Book G p. 412) and 1854–55 sales were returned in the name "Joseph Herring Adm[r]" (with a companion Aug. 7, 1855 $176.70 receipt signed by Isaiah McPhail Gdn for minor heirs of Willie Herring dec’d).',
      tidbits: [
        {
          title: 'Probable Apr. 11, 1812 Will of Richard Sessions Proves Maiden Family & Brother "Boon Sessoms"',
          text: 'Fresh enlarged reading of Richard Sessions’ original Sampson County will (docket "The will of Richd Sessions"; execution line reads probable "Eleventh day of April... one Thousand Eight hundred and Twelve," preserving 1816 separately as the archive filing year) gives wife Esther a life estate and divides the remainder among twelve children including Bathshaba Herring and Boon Sessoms — establishing her Sessions parentage and "Boon" naming trail (signed by mark; names no husband for Bathshaba and no maiden name for Esther).',
          confidence: 'verified'
        },
        {
          title: '1821 John Herring Estate Filings: 713-Acre Dower, Widow’s Provisions, Ten-Share Division & Sept. 21 Sale',
          text: 'Four 1821 filings in John Herring’s Sampson County estate packet (film 007384325, admr. Stephen Herring) confirm Bathsheba as widow of "John Herring Dec’d": (1) Sept. 25, 1821 713-acre dower plat along Little Cohera & "Rattle Snake branch" (fr. 875; surveyor E. Herring, jury incl. George Robinson & Lott Rich [tentative]); (2) 1821 widow’s allowance of one year’s provisions (fr. 860–861, signed W[m] Robinson, Jas Matthis, John Wright, Angus Johnson: crop, 24 hogs, cow/calf, heifer, and "[five?]" small sides of leather vs. "four" on sale summary fr. 870 — faded text, no writing by Bathsheba); (3) Sept. 25, 1821 ten-share division of enslaved people valued at $5,000 (fr. 857–859: four shares drawn — Mary Herring $575, Bathsheba Herring $400 [two people incl. Sally], Richard Herring $500, Ann Brown $500 — leaving six shares undivided for unnamed minor heirs, matching Nov. 1823’s six-share return); and (4) Sept. 21, 1821 sale (fr. 868–871) where Bathsheba bought a side saddle (25¢, right below Mary Herring’s), bed quilt (60¢), and five turkeys ($2.17), while Enoch and Joseph Herring bought two separate family Bibles ($0.50 & $0.60 — no interior pages/provenance shown). None supplies her maiden name Sessions, expands John to Jonathan Bruce, or explicitly calls Joseph her son.',
          confidence: 'verified'
        },
        {
          title: '1854–55 Sampson Estate Inventory, Credit Sale & Companion Guardian Receipt',
          text: 'Personal-property inventory (Dec. 23, 1854; recorded Feb. Term 1855, Book G p. 412) lists enslaved men Jacob (aged 47) and Owen (38) plus household furnishings (desk, bofet, andirons, pots, 2 feather beds, 2 chests). A Dec. 23, 1854 six-month credit sale records Owen ($805.00) and Jacob ($800.00) both purchased by John H. Spearman, followed by a Jan. 20, 1855 personalty sale at Spearman’s house (where Joseph Herring bought the desk and a feather bed) — both returns signed in the name "Joseph Herring Adm[r]." A separate Aug. 7, 1855 receipt ($176.70, Book E p. 11) is signed by Isaiah McPhail, Gdn, for the minor heirs of Willie Herring dec’d. Caveat: this packet alone proves neither which Joseph Herring served, nor his kinship to Bathsheba, nor her maiden name Sessions, nor individual penmanship.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/richard-sessoms-1812-nc-will.jpg',
          thumb: 'sources/thumbs/richard-sessoms-1812-nc-will.jpg',
          title: 'Richard Sessions Original Will (Names Daughter Bathshaba Herring & Son Boon Sessoms) — Probable Apr. 11, 1812',
          year: 1812,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Richard Sessions, probable Apr. 11, 1812 (1816 archive folder, Ancestry)',
          notes: 'Docket reads "The will of Richd Sessions"; enlarged date reads probable "Eleventh day of April... Twelve" (preserve 1816 separately as archive filing year). Names wife Esther and children including Bathshaba Herring and Boon Sessoms; signed by mark, no husband named.'
        },
        {
          file: 'sources/bathsheba-herring-1854-nc-inventory.jpg',
          thumb: 'sources/thumbs/bathsheba-herring-1854-nc-inventory.jpg',
          title: 'Inventory of Personal Property of Bathsheba Herring Dec’d (Joseph Herring, Admr.) — Dec. 23, 1854',
          year: 1854,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Bathsheba Herring, Dec. 23, 1854 / Feb. Term 1855, Book G p. 412 (Ancestry)',
          notes: 'Inventory and 1854–55 sale returns submitted in the name Joseph Herring, Adm[r] (recording Jacob aged 47 and Owen 38 sold on 6-month credit to John H. Spearman, Jan. 20, 1855 sale at Spearman’s, and companion Aug. 7, 1855 $176.70 receipt by Isaiah McPhail Gdn for Willie Herring’s minor heirs); establishes death by Dec. 23, 1854 without proving which Joseph Herring served, kinship, maiden name, or individual penmanship.'
        }
      ],
      chartNotes: 'Richard Sessions’ will (probable Apr. 11, 1812 execution; 1816 archive folder) proves Bathshaba Herring’s parentage (Richard & Esther Sessions; no husband named); the 1821 Sampson estate filings for "John Herring Dec’d" (film 007384325: 713-acre dower fr. 875, widow’s year’s provisions fr. 860–861 [leather sides "[five?]" vs. "four" on sale summary fr. 870], Sept. 25, 1821 ten-share division fr. 857–859 naming Mary, Bathsheba, Richard Herring & Ann Brown and leaving six shares for minor heirs, and Sept. 21, 1821 sale fr. 868–871 incl. two family Bibles) prove she was widow of John Herring without expanding John to Jonathan Bruce, stating her maiden name, or explicitly naming Joseph as her son (note: the 1821 sale and one year’s widow’s support need reconciliation with John’s proposed Mar. 1814 death date!); and the 1854–55 returns in the name Joseph Herring Adm[r] prove death by Dec. 23, 1854 while leaving kinship, which Joseph, maiden name, and penmanship open. Additional leads & exclusions (cited only): (1) Dec. 6, 1823 Sessions life-estate sale (film 007392903 fr. 271) records buyers "B. Herring" and "Joseph Herring" alongside Lot 9 distribution to Barsheba Herring (Owen + $104.25) — initials unresolved; (2) 1820 Sampson p. 280 (#page=213) lists Lot Rich and Wright Senr two lines above apparent Bathsheba Herring (compare 1821/1823/1828 committee names), and pp. 282–283 (#page=214) list Stephen, Enoch, Gabriel Herring + Treadwell (do NOT conflate row-10 B[e]tsy with Bathsheba!); (3) EXCLUSION — 1840 Sampson p. 27 row 7 (#page=57, faint "B S Herring") has NO older free white female — do NOT attach to Bathsheba!',
      nextLookups: [
        'Inspect Bathsheba Herring’s 1855 Sampson estate final distribution (Book G pp. 427–28), sale bonds, John H. Spearman estate records (to trace Jacob and Owen separately), Sampson Court minutes for Stephen Herring’s initial 1821 appointment (reconciling 1821 widow’s support vs. proposed 1814 death), the recorded copy/probate minutes of Richard Sessions’ 1812 will, the 1823 Sessions sale notes/receipts, and any surviving leads on the two 1821 family Bibles.'
      ],
      sources: [
        { label: 'Sampson County Original Wills — Richard Sessions (Probable Apr. 11, 1812 / 1816 folder, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640077_01483' },
        { label: 'Sampson County Estate Papers — John Herring Sept. 25, 1821 Ten-Share Division (Four Drawn Incl. Bathsheba; Six Undivided, fr. 859, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00859' },
        { label: 'Sampson County Estate Papers — Bathsheba Herring 1821 One Year’s Provisions Allowance (Widow of John Herring Dec’d, fr. 860, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00860' },
        { label: 'Sampson County Estate Papers — John Herring Sale (Sept. 21, 1821: Bathsheba Purchases & Two Family Bibles, fr. 870, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00870' },
        { label: 'Sampson County Estate Papers — Bathsheba Herring 713-Acre Dower Plat (Widow of John Herring Dec’d, Sept. 25, 1821, fr. 875, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00875' },
        { label: 'Sampson County Estate Papers — Richard Sessions 1823 Sale (B. Herring & Joseph Herring Buyer Lead Only, fr. 271, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392903_00271' },
        { label: '1820 U.S. Census — Sampson County, NC, p. 280 (Lot Rich, Wright Senr & Bathsheba Herring Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationsc18200085unit/populationsc18200085unit.pdf#page=213' },
        { label: '1820 U.S. Census — Sampson County, NC, pp. 282–283 (Stephen, Enoch & Gabriel Herring / Treadwell Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationsc18200085unit/populationsc18200085unit.pdf#page=214' },
        { label: '1840 U.S. Census — Sampson County, NC, p. 27 (EXCLUSION: Young B S Herring Household — Not Bathsheba, Internet Archive)', url: 'https://archive.org/download/populationsc18400371unit/populationsc18400371unit.pdf#page=57' },
        { label: 'Sampson County Estate Papers — Bathsheba Herring Inventory (Dec. 23, 1854, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00638' },
        { label: 'NCGenWeb — Sampson County Pioneers (Herring & Sessions Families)', url: 'https://www.ncgenweb.us/sampson/' }
      ]
    },

    {
      id: 'duncan-campbell-mcphail',
      name: 'Duncan Campbell McPhail',
      dates: 'c. 1770 – bef. Feb. 1841',
      birthYear: 1770,
      deathYear: 1841,
      birthPlace: 'Scotland or North Carolina (conflicting records)',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 7,
      status: 'conflict',
      tagline: 'Sampson testator (will Oct. 12, 1838, proved Feb. Term 1841) naming Elizabeth Herring & son Duncan C.',
      summary:
        'Signed his original Sampson County will as "D. McPhail" on October 12, 1838; proved in open court at February Term 1841 by subscribing witness Daniel Maxwell (docket locator Will Book 1, p. 237) — correcting secondary death claims of c. 1847. Names beloved wife [Phereby?] McPhail (lent Ben and [Nett?]; no maiden name Warren here), two daughters surnamed Herring — Mary Herring (Sam) and Elizabeth Herring (Hannah; no middle name Ann and no marriage stated to co-executor Joseph Hering) — plus Ann Eliza, [Catherin?], son/co-executor Duncan C. McPhail (distinct from his father), and son Isaiah McPhail (342-acre home tract plus Tony and Strong). The father’s proposed middle name "Campbell," his birthplace (Scotland vs. N.C.), body handwriting/authorship, and Phereby’s maternity of every child remain open.',
      tidbits: [
        {
          title: '1838 Will & May 1866 Dower Answer Expressly Refute "Duncan C." on the Father',
          text: 'Sampson County’s original probate file (Will Book 1, p. 237 locator) proves testator "D. McPhail" died before February Term 1841 — NOT circa 1847 — and restricts middle initial "C." to his son and co-executor ("Duncan C. McPhail"). Even more decisively, the loose 1841 estate packet (film 007384320, fr. 835–856) preserves a May Term 1866 dower pleading by son Isaiah McPhail ("I. McPhail," fr. 839; clerk jurat blank, hand/oath unverified) expressly contradicting widow Ferebe McPhail’s petition caption ("Duncan C McPhail") and averring that "the petitioner was the widow of Duncan McPhail who was the father of Duncan C McPhail... That it is true Duncan McPhail the father of this defendant did die seized & possessed of said lands but that his name was Duncan McPhail." The same packet contains Ferebe’s May 1866 dower petition (fr. 835–838, alleging the Union army destroyed her goods, forcing her to move in with a daughter, and naming son Isaiah), 1866 summons/costs ($11.15, fr. 840–845), Phereby’s Feb. 1841 dissent & year’s-allowance petition via counsel J. C. Dobbin (fr. 842–843), executors Joseph Herring & D. C. McPhail’s Mar. 10, 1841 sale/return (fr. 847–850, Book C pp. 382–386, paired subscriptions twice on fr. 849, enslaved names fr. 850, hands unauthenticated), Murphy’s Apr. 30, 1842 land-sale report (fr. 853–854, Feb. 21 $150 bid by Wm. Faison, Joseph warning of disputed title, wife unnamed), the Aug. 11, 1843 committee settlement (fr. 851–852, Book D p. 53, $93.24 due executors), and Bennett Warren’s 1841–42 guardian return for Isaiah ("son of Duncan," land rents & hiring Toney and Strong, Book C p. 507, fr. 855–856).',
          confidence: 'verified'
        },
        {
          title: 'Conflicting Birthplace & Retrospective Press Accounts (1903 Memorial vs. 1910 Census & 1919 Reunions)',
          text: 'Daughter Elizabeth’s Oct. 16, 1913 Wilmington Morning Star dispatch (and potentially derivative Oct. 25, 1913 Shelby Highlander p. 5 col. 4 notice) and son Isaiah McPhail’s Oct. 14, 1903 Raleigh Christian Advocate memorial (p. 14 cols. 2–3: father Duncan from Scotland, married Phereba Warren, four girls and two boys — matching the 1838 will count; breaks off in col. 3) describe him as a native of Scotland, whereas Elizabeth’s own 1910 census gives North Carolina. Later 1919 Sampson McPhail reunion dispatches (Wilmington Morning Star Aug. 20 p. 7 & Western Sentinel Aug. 22 p. 4, spelling out Isaiah’s 13 living children) conflict with the 1838 will and 1903 memorial by claiming only "three daughters" reared and attribute the Sampson move to Duncan’s father (retrospective correspondence, unconfirmed).',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Original Sampson will (Oct. 12, 1838, proved Feb. Term 1841; Will Book 1 p. 237) AND loose estate packet (film 007384320 fr. 835–856, esp. Isaiah McPhail’s May Term 1866 dower answer fr. 839 testifying his father’s name was plain "Duncan McPhail," father of Duncan C. McPhail — clerk jurat blank, hand/oath unverified) establish death by Feb. 1841 and refute "Campbell" / "C." on the father (kept in display name only for legacy reference). Packet fr. 835–856 also preserves Feb. 1841 dissent/support petition (J. C. Dobbin), Mar. 10, 1841 joint sale/return (Book C pp. 382–386), Apr. 30, 1842 Murphy land-sale report (wife unnamed, disputed title), Aug. 11, 1843 settlement ($93.24, Book D p. 53), Bennett Warren’s 1841–42 guardian return for Isaiah ("son of Duncan," Book C p. 507), and full reading of Ferebe’s May 1866 dower petition (fr. 836–838, counsel "[initials uncertain] Devane, Sol.", naming adjoining owners "[Howell?] Hobbs, John Gilbert, Mrs Weeks and others" — matching 1850/1860 John Gilbert & Hester Weeks neighbor sequences — retaining petition’s "Duncan C" -> "Daniel C" slip and noting Union army "Grand March" destruction, 1/3 tax payments until 1865, and Isaiah refusing tenants; $11.15 costs, no land disposition inferred). Early census & Carraway/McPhail comparison leads (1800–1820, ALL cited only — testing the reported 1806 Carraway tract without assigning identity): 1800 Sampson p. 523 (two Alexander McFail households & William Carraway — no Duncan), 1810 Sampson pp. 496/489 (Dugald & Archibald McFail beside William Carraway; note separately held Duncan p. 494 shows 1 loom on far right), 1810 Sampson p. 473 (Bedreadon Carraway) vs. 1810 Cumberland Culbreath’s Dist. PDF 495–497 (Bedredin Caraway near Rice Bass & Bakers + Dugald & John McPhail — no Duncan), 1820 Cumberland pp. 154–155 (Alexander Mac Phail near Maxwells & Bedred[d?]in Caraway between Rice Bass Senr & Dugald Baker — leaves which Carraway sold the 1806 tract unresolved), and 1820 Sampson pp. 306/308 (comparative letterforms vs. Duncan Blue & Daniel Underwood favor Daniel McPhail over Duncan — keep 1822 Daniel & 1823 Duncan estates separate from 1841 testator!). Disambiguation & press leads (cited only): NCGS estate index lists Alexander (1812), Daniel (1822), Duncan (1823), Archibald (1834), Duncan C (1841 — the packet above), and Duncan C (1854); three press notices track younger son/namesake D. C. McPhail — Mar. 29, 1854 Weekly NC Standard p. 4 (Mar. 11 Clinton convention delegate after Handy Warren — no attendance/kinship proved), Dec. 4, 1854 Fayetteville Observer p. 3 col. 4 (D. C. McPhail d. Nov. 7, 1854 aged ~36 — NOT the 1838 testator), and June 11, 1855 Fayetteville Observer p. 3 col. 5 (Elizabeth McPhail, consort of late Duncan McPhail, d. May 22, 1855 leaving surviving infant — collateral exclusion, NOT testator’s wife Phereby or daughter Elizabeth Herring!). Retrospective press leads: Oct. 14, 1903 Advocate Isaiah McPhail memorial (names Duncan & Phereba Warren, 4 girls & 2 boys — no contemporary proof), Oct. 25, 1913 Shelby Highlander (potentially derivative of Oct. 16 Morning Star), and Aug. 20/22, 1919 reunion dispatches (conflict on 3 vs. 4 daughters & unconfirmed 1746 migration). Cemetery Census 533 (2004, no photos) prints conflicting "1770–1847" and omits Mary Herring — adopt neither.',
      nextLookups: [
        'Check Sampson grantor/grantee indexes under Gilbert, Weeks, Hobbs & both spellings of Caraway/Carraway for bounds around 342 acres, seek docket 39 order & Exhibit A, compare Sampson recorded Book C pp. 382–386, 507 and Book D p. 53 against loose packet 007384320 (resuming at fr. 857 when available), trace post-Nov. 1866 dower court minutes for Ferebe’s petition outcome, verify doubtful will spellings against Will Book 1 p. 237, and check Cumberland/Sampson grants for birthplace (Scotland vs. N.C.).'
      ],
      documents: [
        {
          file: 'sources/duncan-mcphail-1838-nc-will.jpg',
          thumb: 'sources/thumbs/duncan-mcphail-1838-nc-will.jpg',
          title: 'Duncan McPhail Original Will (Names Wife Phereby, Elizabeth Herring & Executor Joseph Hering) — Oct. 12, 1838',
          year: 1838,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Duncan McPhail, Oct. 12, 1838 (proved Feb. Term 1841, Will Book 1 p. 237, Ancestry)',
          notes: 'Names father Duncan McPhail (no "Campbell" or "C."), wife [Phereby?] McPhail ("lend" of Ben & [Nett?]; no maiden name Warren), daughters Mary Herring (Sam), Elizabeth Herring (Hannah; no "Ann," no marriage to co-executor Joseph Hering stated), Ann Eliza, [Catherin?], son/co-executor Duncan C. McPhail, and son Isaiah McPhail (342-acre home tract, Tony & Strong); body handwriting open.'
        },
        {
          file: 'sources/duncan-mcphail-1841-nc-probate.jpg',
          thumb: 'sources/thumbs/duncan-mcphail-1841-nc-probate.jpg',
          title: 'Duncan McPhail Will Probate Proof (Feb. Term 1841) — Sampson County Court of Pleas & Quarter Sessions',
          year: 1841,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Duncan McPhail Probate Proof, Feb. Term 1841, Clerk Thomas I. Faison (Ancestry)',
          notes: 'Proved in open court at February Term 1841 by oath of subscribing witness Daniel Maxwell, proving Duncan McPhail died by Feb. 1841 (refuting c. 1847 estimates).'
        },
        {
          file: 'sources/duncan-mcphail-1866-dower-answer.jpg',
          thumb: 'sources/thumbs/duncan-mcphail-1866-dower-answer.jpg',
          title: 'Isaiah McPhail Answer to Widow’s Dower Petition (Refutes "Duncan C." on Father) — May Term 1866 Sampson County',
          year: 1866,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Duncan McPhail 1841 File, film 007384320 fr. 839, May Term 1866 (Ancestry)',
          notes: 'Answer subscribed "I. McPhail" (blank clerk jurat; hand and oath unverified) expressly contradicting widow Ferebe’s caption and averring she was widow of plain "Duncan McPhail who was the father of Duncan C McPhail."'
        },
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
        { label: '1800 U.S. Census — Sampson County, NC, p. 523 (Two Alexander McFail Households & William Carraway — Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationsc18000032unit/page/n534.jpg' },
        { label: '1810 U.S. Census — Sampson County, NC, pp. 496 & 489 (Dugald McPhail, Archibald McFail & William Carraway — Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0042unix/populationschedu0042unix.pdf#page=290' },
        { label: '1810 U.S. Census — Sampson County, NC, p. 473 (Bedreadon Carraway — Grantor Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0042unix/populationschedu0042unix.pdf#page=313' },
        { label: '1810 U.S. Census — Cumberland County, NC, Culbreath’s Dist. (Bedredin Caraway, Dugald & John McPhail — Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationschedu0039unix/populationschedu0039unix.pdf#page=495' },
        { label: '1820 U.S. Census — Cumberland County, NC, pp. 154–155 (Alexander Mac Phail & Bedred[d?]in Caraway — Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationsc18200083unit/populationsc18200083unit.pdf#page=110' },
        { label: '1820 U.S. Census — Sampson County, NC, pp. 306 & 308 (Daniel vs. Duncan McPhail Letterform Comparison Lead Only, Internet Archive)', url: 'https://archive.org/download/populationsc18200085unit/populationsc18200085unit.pdf#page=227' },
        { label: 'Sampson County Original Wills — Duncan McPhail (Oct. 12, 1838 / Feb. Term 1841, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640078_01354' },
        { label: 'Sampson County Estate Papers — Phereby McPhail Feb. 1841 Dissent & Year’s-Allowance Petition (Counsel J. C. Dobbin, film 007384320 fr. 842–843, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00842' },
        { label: 'Sampson County Estate Papers — Duncan McPhail Mar. 10, 1841 Sale & Joint Return (Executors Joseph Herring & D. C. McPhail, film 007384320 fr. 847–850, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00847' },
        { label: 'Sampson County Estate Papers — Bennett Warren Guardian Return for Isaiah McPhail, "Son of Duncan" (1841–42, Book C p. 507, film 007384320 fr. 855–856, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00855' },
        { label: 'Sampson County Estate Papers — Duncan McPhail Apr. 30, 1842 Murphy Land-Sale Report (film 007384320 fr. 853–854, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00853' },
        { label: 'Sampson County Estate Papers — Duncan McPhail Aug. 11, 1843 Committee Settlement ($93.24, Book D p. 53, film 007384320 fr. 851–852, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00851' },
        { label: 'Sampson County Estate Papers — Ferebe McPhail May Term 1866 Dower Petition Against Son Isaiah (film 007384320 fr. 835–838, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00836' },
        { label: 'Sampson County Estate Papers — Isaiah McPhail May Term 1866 Answer Refuting "Duncan C." on Father (film 007384320 fr. 839, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00839' },
        { label: 'Sampson County Estate Papers — 1866 Dower Summons, Returns & $11.15 Costs (film 007384320 fr. 840–841, 844–845, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00840' },
        { label: 'Weekly North Carolina Standard — Sampson Convention Delegates D. C. McPhail & Handy Warren (Mar. 29, 1854, p. 4 — Younger Son Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84045030/1854-03-29/ed-1/seq-4.pdf' },
        { label: 'Fayetteville Observer — Death of Younger D. C. McPhail, Aged ~36, Nov. 7, 1854 (Dec. 4, 1854, p. 3 — Younger Son Disambiguation Lead, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn83045228/1854-12-04/ed-1/seq-3.pdf' },
        { label: 'Fayetteville Observer — Death of Elizabeth McPhail, Consort of Late Duncan McPhail, May 22, 1855 (June 11, 1855, p. 3 — Collateral Exclusion Lead, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn83045228/1855-06-11/ed-1/seq-3.pdf' },
        { label: 'Raleigh Christian Advocate — Isaiah McPhail Memorial Naming Duncan McPhail & Phereba Warren (Oct. 14, 1903, p. 14 — Retrospective Lead, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn78000736/1903-10-14/ed-1/seq-14.pdf' },
        { label: 'The Highlander (Shelby, NC) — Elizabeth Herring Death Notice Naming Father Duncan McPhail (Oct. 25, 1913, p. 5 — Potentially Derivative, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn92073967/1913-10-25/ed-1/seq-5.pdf' },
        { label: 'The Morning Star (Wilmington, NC) — Sampson McPhail Family Reunion Report (Aug. 20, 1919, p. 7 — Retrospective Lead, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn78002169/1919-08-20/ed-1/seq-7.pdf' },
        { label: 'The Western Sentinel (Winston-Salem, NC) — Sampson McPhail Reunion Second Report (Aug. 22, 1919, p. 4 — Retrospective Lead, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn92073232/1919-08-22/ed-1/seq-4.pdf' },
        { label: 'NCGS — North Carolina Estate Files, Sampson County Index (1823, 1841 [C.], 1854 McPhail Disambiguation)', url: 'https://www.ncgenealogy.org/north-carolina-estate-files-sampson-county-index/' },
        { label: 'Cemetery Census — Sampson County Survey 533 (Entries 5 & 25 Conflicting Secondary Dates Source Only)', url: 'https://cemeterycensus.com/nc/samp/cem533.htm' },
        { label: 'FamilySearch — Sampson County, NC Censuses (1800–1840) & McPhail Estates', url: 'https://www.familysearch.org/' },
        { label: 'NCpedia — Highland Scots Settlement of the Cape Fear Valley', url: 'https://www.ncpedia.org/' }
      ]
    },

    {
      id: 'pheroba-warren',
      name: 'Pheroba (Warren) McPhail',
      maidenName: 'Warren',
      dates: 'c. 1787? – aft. 1870',
      birthYear: 1787,
      birthPlace: 'Sampson County, NC',
      deathPlace: 'Sampson County, North Carolina',
      branch: 'herring',
      generation: 7,
      status: 'verified',
      tagline: 'Named wife Phereby in Duncan McPhail’s 1838 will, daughter Phereba McPhail in Isaiah Warren’s 1846 will & age 82 in 1870',
      summary:
        'Named beloved wife "[Phereby?] Mcphail" in Duncan McPhail’s Oct. 12, 1838 Sampson County will (proved Feb. 1841) and explicitly named among the nine residuary heirs as "Pheroba McPhail" in Isaiah Warren Sr.’s Sept. 4, 1846 Sampson County will (proved Aug. Term 1847; fourth clause omits a "daughter" label and names no husband). Detailed readings of Isaiah Warren’s 1847–1851 estate accounts (film 007392906) also list buyer "[Pharebo?] McPhail" at item #104, an Aug. 1849 nine-share calculation of $30.69 per share, and a $430.00 May 1851 aggregate balance (no signed receipt by Pheroba). Enumerated at age 82 ("McPhail, Pheebe, at Home") on August 30, 1870 in Honeycutts Township — supporting a birth near 1787–88 (rather than Cemetery Census 533’s secondary 1777–1876 range).',
      tidbits: [
        {
          title: '1838 & 1846 Wills + 1841 Dissent & 1866 Post-War Dower Petition Against Son Isaiah',
          text: 'Duncan McPhail’s 1838 will names wife [Phereby?] McPhail (using "lend" for enslaved Ben and [Nett? / Kete?], no maiden name Warren); at February Term 1841 she entered her dissent and petitioned through counsel J. C. Dobbin for a year’s family provisions (film 007384320 fr. 842–843, docket "Final May 1841," no award inferred). Twenty-five years later, at May Term 1866, widow "Ferebe McPhail" petitioned through counsel for dower against son Isaiah (fr. 835–838), describing the destruction of her goods by the Union army and moving in with a daughter (petition caption erroneously writes "Duncan C McPhail," expressly refuted by Isaiah’s May 1866 answer on fr. 839 calling his father plain Duncan McPhail; summons and $11.15 costs taxed against widow on fr. 840–845, no land disposition inferred). Isaiah Warren Sr.’s Sept. 4, 1846 will and 1847–1851 estate accounts (film 007392906 fr. 1562–1575) independently list residuary heir "Pheroba McPhail," buyer "[Pharebo?] McPhail" at #104, nine shares of $30.69 (Aug. 1849), and $430.00 aggregate balance (May 1851; no signed receipt by Pheroba). Son Isaiah McPhail’s Oct. 14, 1903 Raleigh Christian Advocate memorial (p. 14 cols. 2–3, retrospective) likewise names parents Duncan McPhail and Phereba Warren with four girls and two boys.',
          confidence: 'verified'
        },
        {
          title: 'Age 82 in the 1870 Honeycutts Census Continuation of the Herring Household',
          text: 'On page 4 of the August 30, 1870 Honeycutts Township census (line 2, directly following Almana H. Herring from Joseph & Elizabeth A. Herring’s dwelling 26 on page 3), she is recorded as "McPhail, Pheebe," age 82, born N.C., at home (matching her 1866 statement that she moved in with a daughter, and consistent with age 63 in 1850 and 70 in 1860 — contradicting Cemetery Census 533 entry 25’s secondary 1777–1876 dates).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/duncan-mcphail-1838-nc-will.jpg',
          thumb: 'sources/thumbs/duncan-mcphail-1838-nc-will.jpg',
          title: 'Duncan McPhail Original Will (Names Wife Phereby, Elizabeth Herring & Executor Joseph Hering) — Oct. 12, 1838',
          year: 1838,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Duncan McPhail, Oct. 12, 1838 (proved Feb. Term 1841, Will Book 1 p. 237, Ancestry)',
          notes: 'Names wife [Phereby?] McPhail ("lend" of Ben & [Nett?]; no maiden name Warren here, and no mother named for daughters Mary Herring, Elizabeth Herring, Ann Eliza, or [Catherin?]); body handwriting open.'
        },
        {
          file: 'sources/isaiah-warren-1846-nc-will.jpg',
          thumb: 'sources/thumbs/isaiah-warren-1846-nc-will.jpg',
          title: 'Isaiah Warren Sr. Original Will (Names Heir Pheroba McPhail) — Sept. 4, 1846 Sampson County',
          year: 1846,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Isaiah Warren Sr., Sept. 4, 1846 (proved Aug. Term 1847, Ancestry)',
          notes: 'Fourth clause divides residue among nine apparent units including Needham Warren’s heirs collectively (plus $10 each), Richard, Blake, Right, Pheroba McPhail, Nancy Jackson, Mary [Hillyard? / Williaford?], Handy, and executor Isaiah Jr. (interlined clause to sell Tom after Nancy’s decease); no "daughter" label or signature by Pheroba here.'
        },
        {
          file: 'sources/pheroba-mcphail-1870-census.jpg',
          thumb: 'sources/thumbs/pheroba-mcphail-1870-census.jpg',
          title: 'Pheebe McPhail (Age 82) & Jacob Underwood Household — 1870 U.S. Census (Honeycutts, Sampson Co., NC, p. 4)',
          year: 1870,
          type: 'census',
          citation: '1870 U.S. Federal Census, Honeycutts Township, Sampson County, NC, p. 4, Aug. 30, 1870 (NARA M593 roll 1159)',
          notes: 'Line 2 (continuing Joseph & Elizabeth A. Herring’s dwelling 26 from p. 3): McPhail, Pheebe, 82, F, W, at Home, N.C.; Jacob & Mary J. Underwood’s household appears five doors down on lines 23–32.'
        }
      ],
      chartNotes: '1838 Duncan McPhail will (naming wife [Phereby?] McPhail with "lend" wording and no maiden name Warren), Feb. 1841 dissent/year’s-support petition (counsel J. C. Dobbin, film 007384320 fr. 842–843), full reading of May Term 1866 dower petition by "Ferebe McPhail" against son Isaiah (fr. 835–838, counsel "[initials uncertain] Devane, Sol.": adjoining lands of "[Howell?] Hobbs, John Gilbert, Mrs Weeks and others" matching 1850/1860 Gilbert & Weeks neighbor sequences; retaining "Duncan C" -> "Daniel C" slip; lived at mansion house paying taxes on 1/3 with Isaiah’s understanding until "nearly all of her worldly goods were destroyed by the Yankee army on their Grand March," moving in with a daughter before Isaiah refused tenants; caption’s "Duncan C" refuted by Isaiah’s May 1866 answer fr. 839 calling his father plain Duncan McPhail; $11.15 costs fr. 840–845, no land disposition or widow autograph), 1846 Isaiah Warren Sr. will & 1847–51 Warren estate accounts (film 007392906 fr. 1562–75: buyer "[Pharebo?] McPhail" #104, $30.69/share Aug. 1849, $430 aggregate May 1851, no signed receipt), retrospective Oct. 14, 1903 Raleigh Christian Advocate Isaiah McPhail memorial (p. 14 cols. 2–3: Duncan McPhail & Phereba Warren, 4 girls & 2 boys — no contemporary proof of marriage or maternity of every child), and 1850/1860/1870 censuses (ages 63 / 70 / 82) anchor her identity while conflicting with Cemetery Census survey 533 entry 25 ("Pheroba Warren McPhail, 1777–1876," no marker photo; omits Mary Herring). Her maternity of Elizabeth Ann McPhail remains candidate-parent because Duncan’s will names no mother for any child.',
      nextLookups: [
        'Check Sampson grantor/grantee indexes under Gilbert, Weeks & Hobbs for the 342-acre bounds, seek docket 39 order & Exhibit A, inspect Sampson recorded estate books Book F pp. 125–130 and Book G pp. 22, 30, 208–209 (for Warren sale/receipt wording and item #104 digits), post-Nov. 1866 Sampson court minutes for Ferebe’s dower disposition, and post-1870 markers/estates for Pheroba’s exact death date.'
      ],
      sources: [
        { label: 'Sampson County Original Wills — Duncan McPhail (Oct. 12, 1838 / Feb. Term 1841, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640078_01354' },
        { label: 'Sampson County Estate Papers — Phereby McPhail Feb. 1841 Dissent & Year’s-Allowance Petition (Counsel J. C. Dobbin, film 007384320 fr. 842–843, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00842' },
        { label: 'Sampson County Original Wills — Isaiah Warren Sr. (Sept. 4, 1846 / Aug. Term 1847, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_01012' },
        { label: 'Sampson County Estate Papers — Isaiah Warren Sr. Sale & 1847–51 Accounts (Pharebo McPhail #104 & $30.69/Share, fr. 1564, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392906_01564' },
        { label: 'Sampson County Estate Papers — Ferebe McPhail May Term 1866 Dower Petition Against Son Isaiah (film 007384320 fr. 835–838, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00836' },
        { label: 'Sampson County Estate Papers — Isaiah McPhail May Term 1866 Answer Refuting "Duncan C." Caption (film 007384320 fr. 839, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00839' },
        { label: 'Sampson County Estate Papers — 1866 Dower Summons, Returns & $11.15 Costs (film 007384320 fr. 840–841, 844–845, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00840' },
        { label: 'Raleigh Christian Advocate — Isaiah McPhail Memorial Naming Duncan McPhail & Phereba Warren (Oct. 14, 1903, p. 14 — Retrospective Lead, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn78000736/1903-10-14/ed-1/seq-14.pdf' },
        { label: 'NCGS — North Carolina Estate Files, Sampson County Index (1823, 1841 [C.], 1854 McPhail Disambiguation)', url: 'https://www.ncgenealogy.org/north-carolina-estate-files-sampson-county-index/' },
        { label: 'Cemetery Census — Sampson County Survey 533 (Entry 25 Conflicting Secondary Dates Source Only)', url: 'https://cemeterycensus.com/nc/samp/cem533.htm' },
        { label: '1870 U.S. Census — Honeycutts Twp., Sampson Co., NC, p. 4 (Pheebe McPhail, Internet Archive)', url: 'https://archive.org/download/populationschedu1159unit/page/n478.jpg' }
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
      tagline: 'Heir of Thomas Underwood (1821 settlement), 1850 Northern Division farmer & testator naming son Jacob (1854)',
      summary:
        'Named heir Josiah Underwood (receipt dated March 9, 1811 for his $7.12½ distributive share) in the February Term 1821 Sampson County settlement of Thomas Underwood deceased (executors Nathaniel and Thomas Thornton). Enumerated August 19, 1850 in Sampson County’s Northern Division (age 63, farmer, $1,200 real estate) with Sabra (60), Rebecca (21), and student Eli (17). Executed his eleven-provision will March 24, 1854 (proved August Term 1854, Will Book pp. 464–466), appointing sons Thomas and Uriah executors and naming son Jacob Underwood in Item 3 (in addition to earlier gifts; no real-estate division, named wife, or child’s mother stated).',
      tidbits: [
        {
          title: '1821 Estate Settlement & Full 11-Clause 1854 Will Prove Both Thomas-to-Josiah and Josiah-to-Jacob Links',
          text: 'The Feb. Term 1821 Sampson County committee settlement of Thomas Underwood deceased lists Josiah Underwood among Thomas’s equal heirs alongside John, David, Sampson, Timothy, Ellender, Sarah Jackson, Ann Jackson, and Rebekah Butler. Full transcription of Josiah’s March 24, 1854 will (frames 787–789; proved Aug. Term 1854 before Clerk J. R. Beaman) covers all eleven clauses: Thomas (Item 1, incl. corn/bacon/lard/fodder/peas owed by Reddin Butler Jr.), heirs of dec’d son [Theophilus? / Theo. T.?] (2, $1), son Jacob Underwood (3, $1 in addition to prior gifts — value/parcel unstated), son [struck name] Uriah (4, household/farm gear), Eli (5, $1), Martha Cooper (6, large table), heirs of dec’d Alpha Branch (7, $1), Penelope J. Howard (8, $1), [Annamariah?] Butler (9, $1), Rebecca [L.?] Butler (10, $1), and Sarah J. Crumpler (11, $1), binding sons Thomas & Uriah to pay legacies as executors. Note: the signature beside the seal on frame 788 is partly blotted and in a different style from the body; the will records intentions only, without a settlement, real-estate distribution, named wife, or named mother.',
          confidence: 'verified'
        },
        {
          title: '1850 Sampson Northern Division Household With Sabra Next Door to Witnesses Owen & Haywood Butler',
          text: 'Enumerated August 19, 1850 (dwelling 170, family 170) at age 63 with Sabra (60), Rebecca (21), and Eli (17) — living immediately next door to James Butler’s household (dwelling 169) containing Owen and Haywood Butler, the exact two neighbors who witnessed Josiah’s 1854 will.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-underwood-1821-nc-settlement.jpg',
          thumb: 'sources/thumbs/thomas-underwood-1821-nc-settlement.jpg',
          title: 'Estate Settlement of Thomas Underwood Dec’d (Names Heir Josiah Underwood) — Feb. Term 1821 Sampson County',
          year: 1821,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Thomas Underwood, Committee Settlement, Feb. Term 1821 (Ancestry)',
          notes: 'Committee settling estate with executors Nathaniel Thornton & Thomas Thornton records equal $7.12½ shares including Josiah Underwood (receipt dated Mar. 9, 1811) and daughter Sarah Jackson.'
        },
        {
          file: 'sources/josiah-underwood-1850-census.pdf',
          title: 'Josiah (63) & Sabra (60) Underwood With Rebecca & Eli — 1850 U.S. Census (Sampson County, NC)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Northern Division, Sampson County, NC, stamped p. 739 / 370, Aug. 19, 1850 (NARA M432 roll 644)',
          notes: 'Dwelling 170, family 170, lines 35–38: farmer Josiah Underwood (63, $1,200 real estate, NC), Sabra (60), Rebecca (21), and student Eli (17); will witnesses Owen & Haywood Butler live next door at dwelling 169.'
        },
        {
          file: 'sources/josiah-underwood-1854-nc-will.jpg',
          thumb: 'sources/thumbs/josiah-underwood-1854-nc-will.jpg',
          title: 'Josiah Underwood Original Will, Page 1 (Item 3 Names Son Jacob Underwood) — 1854 Sampson County',
          year: 1854,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Josiah Underwood, p. 1 (dated Mar. 24, 1854, proved Aug. Term 1854, Ancestry)',
          notes: 'Item 3rd bequeaths $1 to "my Son Jacob Underwood in addition to what I hav heretofore given him" (without valuing prior gifts or identifying a parcel); all 11 items appoint sons Thomas & Uriah executors and name no wife or child’s mother; signature beside seal on p. 2 is partly blotted.'
        },
        {
          file: 'sources/josiah-underwood-1854-nc-probate.jpg',
          thumb: 'sources/thumbs/josiah-underwood-1854-nc-probate.jpg',
          title: 'Josiah Underwood Will Probate Proof (Aug. Term 1854, Will Book pp. 464–466) — Sampson County',
          year: 1854,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Josiah Underwood Probate Proof, Aug. Term 1854, Clerk J. R. Beaman (Ancestry)',
          notes: 'Offered for probate at August Term 1854 (court entry in a separate clerk’s hand) and ordered recorded in Will Book pp. 464–466, establishing Josiah’s death between March 24 and August 1854.'
        },
        {
          file: 'sources/josiah-underwood-1854-will-register.jpg',
          thumb: 'sources/thumbs/josiah-underwood-1854-will-register.jpg',
          title: 'Josiah Underwood Recorded Will, Will Book pp. 464–465 (Refutes Ancestry 1852 Index) — 1854 Sampson County',
          year: 1854,
          type: 'probate',
          citation: 'Sampson County, NC Recorded Will Book, pp. 464–466 (film 004772414 fr. 238 & 240, Ancestry 9061 rec. 2426107)',
          notes: 'Clerk’s recorded copy (no autograph) matching the loose original (007640081 fr. 787–789): shows all 11 clauses incl. Item 3 ("son Jacob Underwood") on pp. 464–465, while p. 466 (fr. 240) confirms March 1854 execution and August Term 1854 order — refuting Ancestry’s erroneous "22 March 1852" index date.'
        }
      ],
      chartNotes: 'May 19, 1821 Thomas Underwood estate committee settlement (enlarged reading of 007392906 fr. 598–601 — Ben Phillips, R. Royal & John Crumpler: $64.20 two-year balance + $61.63 16-year interest = $125.83; Wm Jackson 94 cents due [correcting 1986 Warrick search-text OCR "$94.94" & 5-yr interval]; Josiah Underwood Mar. 9, 1811 voucher [fold crosses dollar digits, ends .56]; only Sarah Jackson explicitly called daughter — kinship of Josiah & widow’s identity not stated on sheet) lists Josiah among Thomas’s equal heirs; 1850 census documents Josiah (63) & Sabra (60); full 11-clause reading of both the loose original Mar. 24, 1854 will (007640081 fr. 787–789) and clerk’s recorded copy in Will Book pp. 464–466 (film 004772414 fr. 238 & 240 — refuting Ancestry’s erroneous "22 March 1852" index date; no autograph) proves son Jacob Underwood (Item 3, prior gifts unvalued), appoints Thomas & Uriah executors, carries a partly blotted signature beside the seal on the original (different style from body), and supplies no real-estate division, settlement return, named wife, or named mother for any child. Eight 1850–1860 Sampson census comparison leads (cited only — testing heirs & witnesses in Josiah’s 11 clauses without proving kinship/marriage): 1860 Owensville p. 455 (Eli 28 & Caroline 38 Underwood + braced Daniel R. 16, Vestina [?] 13 & Theophilus 10 w/ separate $2,600/$6,000 estate — candidate heirs of Item 2 dec’d son Theophilus; do not infer marriage) & 1860 Honeycutts Sched. 2 p. 14 ("Gd[n] for 3 m[inor] heirs" under heavily overwritten guardian name between Nixon Cooper & Crumplers, 5 + 6 unnamed enslaved — favors Eli pending guardian accounts; equal counts cannot identify enslaved people with Jacob’s 1862 notice); 1850 Thomas (37) & Mary (22) Underwood + Howard families (f61–67) & 1850 Sched. 2 (8 enslaved); 1860 Penelope J. Howard (f146) & Martha Cooper (f157 w/ Uriah & Eli); 1860 Reddin Butler (f115, Anne M., blind Josiah); 1860 James & Haywood Butler + Jonas Branch (f127 & p. 453 — strengthens Haywood witness reading); and 1860 Sarah J. Crumpler (f171 w/ young Sabra 6).',
      nextLookups: [
        'Prioritize Theophilus S. Underwood’s 1852 Sampson estate packet, guardian bonds/returns for Daniel R., Vestina & Theophilus, Eli Underwood’s 1861/1867 files, original 1811/1813 Thomas Underwood settlement receipts, Sampson deeds (DB 13 p. 74, DB 18 p. 11, DB 23 p. 357 & grantor entries under Josiah, Jacob, Thomas & Uriah), and 1854–57 Court of Pleas & Quarter Sessions minutes / estate accounts (incl. Reddin Butler Jr. supplies debt) to confirm actual division and earlier gifts.'
      ],
      sources: [
        { label: 'Sampson County Estate Papers — Thomas Underwood Settlement Order (Feb. Term 1821, fr. 598, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392906_00598' },
        { label: 'Sampson County Estate Papers — Thomas Underwood May 19, 1821 Committee Report & Josiah Voucher Reading (fr. 600, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392906_00600' },
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC (Josiah & Sabra Underwood, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/populationschedu0644unix.pdf#page=285' },
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC (Families 61–67: Thomas & Mary Underwood / Howard Candidates Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/populationschedu0644unix.pdf#page=272' },
        { label: '1850 U.S. Census Schedule 2 — Northern Division, Sampson Co., NC (Thomas Underwood After Howards — Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0656unix/populationschedu0656unix.pdf#page=82' },
        { label: 'Sampson County Original Wills — Josiah Underwood (Mar. 24 / Aug. Term 1854, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00787' },
        { label: 'Sampson County Will Book pp. 464–466 — Josiah Underwood Recorded Will & Aug. 1854 Order (Refutes 1852 Index, film 004772414 fr. 238 & 240, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/004772414_00238' },
        { label: '1860 U.S. Census — Clinton, Sampson Co., NC, Family 115 (Reddin & Anne M. Butler / Blind Josiah — Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu913unit/populationschedu913unit.pdf#page=355' },
        { label: '1860 U.S. Census — Clinton, Sampson Co., NC, Family 127 & p. 453 (James & Haywood Butler / Jonas Branch — Witness & Heir Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu913unit/populationschedu913unit.pdf#page=357' },
        { label: '1860 U.S. Census — Northern Division, Sampson Co., NC (Penelope J. Howard f146 & Martha Cooper f157 — Daughters Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu913unit/populationschedu913unit.pdf#page=360' },
        { label: '1860 U.S. Census — Owensville, Sampson Co., NC, p. 455 (Eli & Caroline Underwood + Braced Daniel R., Vestina & Theophilus — Heirs Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu913unit/populationschedu913unit.pdf#page=362' },
        { label: '1860 U.S. Census — Clinton, Sampson Co., NC, Family 171 (Sarah J. Crumpler & Young Sabra — Daughter & Neighbor Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu913unit/populationschedu913unit.pdf#page=363' },
        { label: '1860 U.S. Census Schedule 2 — Honeycutts, Sampson Co., NC, p. 14 ("Gd[n] for 3 m[inor] heirs" Overwritten Entry — Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu926unit/populationschedu926unit.pdf#page=357' }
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
      tagline: 'Enumerated with Josiah Underwood in 1850 Sampson County census (age 60); maiden name Royal awaiting probate proof',
      summary:
        'Enumerated on August 19, 1850 in Sampson County’s Northern Division (dwelling 170, family 170) as Sabra Underwood, age 60 (born N.C.), alongside Josiah Underwood (63), Rebecca (21), and Eli (17). Not named in Josiah’s March 24, 1854 will — consistent with death before March 1854 — while her maiden surname Royal and explicit maternity of son Jacob Underwood await Sampson County estate or marriage proof.',
      tidbits: [
        {
          title: '1850 Northern Division Census Anchors Sabra With Josiah Underwood',
          text: 'Lines 35–38 of dwelling 170 (Northern Division, Sampson County, Aug. 19, 1850) list Josiah Underwood (63), Sabra (60, N.C.), Rebecca (21), and Eli (17). Her omission from Josiah’s March 24, 1854 will aligns with her passing prior to 1854; note age 60 in 1850 implies c. 1790 vs. traditional 1784.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/josiah-underwood-1850-census.pdf',
          title: 'Josiah (63) & Sabra (60) Underwood With Rebecca & Eli — 1850 U.S. Census (Sampson County, NC)',
          year: 1850,
          type: 'census',
          citation: '1850 U.S. Federal Census, Northern Division, Sampson County, NC, stamped p. 739 / 370, Aug. 19, 1850 (NARA M432 roll 644)',
          notes: 'Dwelling 170, family 170, lines 35–38: farmer Josiah Underwood (63, $1,200 real estate, NC), Sabra (60), Rebecca (21), and student Eli (17); will witnesses Owen & Haywood Butler live next door at dwelling 169.'
        }
      ],
      chartNotes: '1850 Sampson County census proves Sabra (age 60, N.C.) in Josiah Underwood’s household (omitted from his Mar. 24, 1854 will, which names no wife or child’s mother); her maiden surname Royal and maternity of Jacob remain provisional. Candidate Royal probate, pension & 1850–60 census tests (ALL cited only — NONE identifies Sabra!): (1) NARA M804 roll 2106 W.6108 (William Ryall / Royal, NAID 196558421 p. 8: Nov. 5, 1834 oath by Olin Royal, Thomas Brown & Andrew Odom naming seven heirs at law — William, Alfred, Betsy, Vincent, Jonathan, Thomas & Olin — NO Sabra, likewise absent from Dawson family register pp. 4–5, 14–16; Apr. 24, 1845 Sarah Underwood "about ninety" & Rezin Royal 64 affidavit p. 48 is cross-reference only); (2) Sampson County estate packet "William Royal, 1832" (film 007392902 fr. 1955–1956, May 1835 court claim: Revolutionary service & same seven named heirs — NO Sabra; dates death "about June 1, 1832," conflicting with July 1831 pension testimony); (3) Young Royal estate Gainey guardianship settlement (May 1823, film 007392902 fr. 1958–1960: commissioners name Reason Royal executor, Gainey wards only, no heir list, Sabra absent); (4) Rezin Royal’s Aug. 1849 will / Nov. 1854 docket (film 007640077 fr. 1312–1317, Will Book pp. 470–473: 3rd clause expressly names "deceased father Young Royal," wife Catharine, daughter Edith Carver, sons Young, Josiah & John — NO Sabra; apparent signature for comparison with pension witness); (5) Reason/Rezin Royal’s Nov. 27–28, 1856 sale & Feb. 1857 docket (film 007392902 fr. 1874–1882, p. 71: sale & hiring out of enslaved people — no secure Underwood link, bidders do not establish kinship); and (6) eight 1850–60 Sampson census comparison leads — 1850 Reason (69) & Kitty (48) Royal + Newman/Travis Butler (f318–326, fitting 1845 witness age 64) & 1850 Sched. 2 (11 enslaved, last ages 9/7/5/3 — unnamed), 1860 Catharine Royal (54, f71 w/ John 42 & nearby Mariah) & 1860 Sched. 2 guardian entry (8 enslaved for 2 minors + 3 personal — wards unnamed), 1850/1860 Whitney & Sarah Royal (f294 & f25 — Sarah jumps 45->61), 1850 Thomas & Mary Underwood (f67), and 1860 Sarah J. Crumpler (f171 w/ young Sabra 6 & nearby Gabriel Royal f173 — no naming inference). Omission from both William’s 1834/1835 seven-heir filings and Rezin’s 1849 will rules against casually placing Sabra under either man without excluding other Sampson Royal households or non-Royal surnames.',
      nextLookups: [
        'Inspect Sampson County Young Royal’s will, Edith Royal (1845) estate packet, Catharine Royal’s guardian accounts, early Young Royal division/deed books (pre-1823, incl. DB 13:74, 18:11 & 23:357), and Sampson marriage/deed releases by Josiah & Sabra Underwood to test other Royal households or alternative maiden surnames.'
      ],
      sources: [
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC (Josiah & Sabra Underwood, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/populationschedu0644unix.pdf#page=285' },
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC (Families 61–67: Thomas & Mary Underwood / Howard Candidates Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/populationschedu0644unix.pdf#page=272' },
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC (Family 294: Whitney & Sarah Royal Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/populationschedu0644unix.pdf#page=302' },
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC (Families 318–326: Reason & Kitty Royal / Newman / Travis Butler Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/populationschedu0644unix.pdf#page=306' },
        { label: '1850 U.S. Census Schedule 2 — Northern Division, Sampson Co., NC (Reason Royal, Jacob Newman & Travis Butler — Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0656unix/populationschedu0656unix.pdf#page=95' },
        { label: '1860 U.S. Census — Clinton, Sampson Co., NC (Family 25: Two Whitneys, Sarah, Martin & Elizabeth Royal — Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu913unit/populationschedu913unit.pdf#page=343' },
        { label: '1860 U.S. Census — Clinton, Sampson Co., NC (Family 71: Catharine, John & Nearby Mariah Royal — Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu913unit/populationschedu913unit.pdf#page=349' },
        { label: '1860 U.S. Census Schedule 2 — Honeycutts, Sampson Co., NC (Catharine Royal Guardian for Two Minors & Personal Entry Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu926unit/populationschedu926unit.pdf#page=353' },
        { label: '1860 U.S. Census — Clinton, Sampson Co., NC (Family 171: Sarah J. Crumpler, Young Sabra & Gabriel Royal f173 — Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu913unit/populationschedu913unit.pdf#page=363' },
        { label: 'NARA M804 Roll 2106, W.6108 — William Ryall/Royal Pension File (Nov. 5, 1834 Seven-Heirs Oath — Sabra Absent, NAID 196558421 p. 8)', url: 'https://catalog.archives.gov/id/196558421?objectPage=8' },
        { label: 'NARA M804 Roll 2106, W.6108 — Sarah Underwood & Rezin Royal 1845 Affidavit (Search Cross-Reference Only, NAID 196558421 p. 48)', url: 'https://catalog.archives.gov/id/196558421?objectPage=48' },
        { label: 'Sampson County Estate Papers — Young Royal Gainey Guardianship Settlement (May 1823 — Sabra Absent, film 007392902 fr. 1958–1960, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392902_01958' },
        { label: 'Sampson County Estate Papers — William Royal Revolutionary Claim & Seven Named Heirs (May 1835 — Sabra Absent, film 007392902 fr. 1955–1956, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392902_01955' },
        { label: 'Sampson County Original Wills — Rezin Royal Will (Aug. 1849 / Nov. 1854, Names Father Young Royal — Sabra Absent, film 007640077 fr. 1312–1317, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640077_01312' },
        { label: 'Sampson County Estate Papers — Reason/Rezin Royal Sale & Feb. 1857 Docket (No Secure Underwood Link, film 007392902 fr. 1874–1882, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392902_01874' },
        { label: 'NCGS — North Carolina Estate Files, Sampson County Index (Royal Estates 1823–1856 Lookup)', url: 'https://www.ncgenealogy.org/north-carolina-estate-files-sampson-county-index/' },
        { label: 'FamilySearch — Sampson County, NC Probate & Royal Estate Indexes', url: 'https://www.familysearch.org/' }
      ]
    },

    // =========================================================================
    // GEN 8 — 6× Great-Grandparents
    // =========================================================================
    {
      id: 'jesse-bryant',
      name: 'Jesse Bryant',
      dates: 'c. 1750 – bef. Oct. 28, 1822',
      birthYear: 1750,
      deathYear: 1822,
      birthPlace: 'Marion District, SC',
      deathPlace: 'Marion District, South Carolina',
      branch: 'bryant',
      generation: 8,
      status: 'verified',
      tagline: 'Catfish Creek planter whose Feb. 24, 1818 will (oath Oct. 28, 1822) names wife Mourning & son William',
      summary:
        'Catfish Creek planter of Marion District, South Carolina who executed his last will and testament on February 24, 1818 (recorded June 15, 1829 in Marion Will Book 1, p. 204). Subscribing witnesses Willis Finklea and James Crawford swore to the will before Ordinary Thomas Harllee on October 28, 1822 — proving Jesse died BEFORE October 28, 1822 (refuting secondary "Nov. 7, 1822" dates). Leaves his Catfish Creek plantation to daughter Smithy, remainder for life to wife Mourning Briant, and equal division among ten surviving children including son Wm [William] Briant.',
      tidbits: [
        {
          title: '1818 Will (Witness Oath Oct. 28, 1822) Corrects Death Date & Proves Ten Children',
          text: 'Marion District Will Book 1, p. 204 preserves Jesse Bryant’s Feb. 24, 1818 will naming beloved wife Mourning Briant, executors son Jas Briant and son-in-law Aaron Martin, and ten children: Elizabeth Martin, Wm Briant, Jas Briant, Jesse Briant, Mary Finklea, Sally Perritt, Mourning Harrell, Betsy Perritt, Milly Gasque, and Smithy Briant (receiving the Catfish Creek home plantation and enslaved girl Sue). Because witnesses swore to the will on Oct. 28, 1822, Jesse died by that date (not Nov. 7, 1822, which Pee Dee Queue’s Inventory Book 1827–36 p. 12 abstract attaches to an estate entry recorded July 6, 1829, naming appraisers James Crawford, Enos Tart, John Deer & John Jones — echoing John Smith’s 1797 will).',
          confidence: 'verified'
        },
        {
          title: 'Dec. 6, 1806 Marion District Deed: Jesse Bryan to William Bryan (100 Acres on Sand Hill Bay)',
          text: 'A registered Marion District deed scan (p. 297, courtesy Brent R. Brian & Martha M. Brian, BMGen) records Jesse Bryan ("Jesse Brian" in margin) conveying ~100 acres on the NW side of Sand Hill Bay (title from Barnabas Watson / John Smith Senr. -> John Smith to Jesse Bryan) to William Bryan for $70 on Dec. 6, 1806. On Jan. 31, 1807 Samuel Gasque swore before Robt. Moody Q.U. that he saw Jesse Bryan sign (co-witness Bennet Flowers; recorded Apr. 20, 1816 — separate transcription misprints 1846 and expands Benedict). Caveats: clerk’s copy gives no autograph, kinship, senior suffix, or wife’s dower release; distinct from John Smith’s 1797 Evan Evans mill tract and the 1846 James Bryan Sr. deed.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/jesse-bryant-1806-marion-deed.jpg',
          thumb: 'sources/thumbs/jesse-bryant-1806-marion-deed.jpg',
          title: 'Jesse Bryan to William Bryan — 100 Acres on Sand Hill Bay (Dec. 6, 1806 / Recorded Apr. 20, 1816, Marion, SC)',
          year: 1806,
          type: 'deed',
          citation: 'Marion District, SC Deed Register p. 297 — Jesse Bryan to William Bryan, Dec. 6, 1806; witness oath Jan. 31, 1807; recorded Apr. 20, 1816 (Scan courtesy Brent R. Brian & Martha M. Brian, BMGen)',
          notes: 'Registered clerk’s copy reciting $70 paid by William Bryan for ~100 acres on NW side of Sand Hill Bay (title from Barnabas Watson / John Smith Senr. -> John Smith to Jesse Bryan), proved Jan. 31, 1807 by Samuel Gasque (co-witness Bennet Flowers) before Robt. Moody Q.U.; recorded Apr. 20, 1816 (separate transcription misreads 1846). Provisional attribution — no autograph, kinship, senior suffix, or Mourning’s dower stated.'
        },
        {
          file: 'sources/jesse-bryant-1818-sc-will.jpg',
          thumb: 'sources/thumbs/jesse-bryant-1818-sc-will.jpg',
          title: 'Jesse Bryant Will (Names Wife Mourning & Son William) — Feb. 24, 1818 / Sworn Oct. 28, 1822 Marion, SC',
          year: 1818,
          type: 'probate',
          citation: 'Marion District, SC Will Book 1, p. 204 — Jesse Bryant Will, Feb. 24, 1818; witness oath Oct. 28, 1822; recorded June 15, 1829 (Ancestry)',
          notes: 'Leaves Catfish Creek plantation to daughter Smithy, remainder for life to wife Mourning Briant, then equal division among ten children including Wm [William] Briant.'
        }
      ],
      chartNotes: 'Marion Will Book 1, p. 204 proves wife Mourning Briant, son Wm Briant, Catfish Creek plantation, and death before Oct. 28, 1822 (correcting Nov. 7, 1822; recorded June 15, 1829). Enlarged re-reading of p. 204 (007649025_00128) refines two details: (a) the executor clause beside son-in-law Aaron Martin appears to read "Jim" (lacking the descending long s of "Jesse" elsewhere, while the children list includes both Jas and Jesse — check actual qualification in 1822 rough journal film 1028915 / L 34014 before fixing which son served); (b) witnesses Willis Finklea and James Crawford explicitly swore on Oct. 28, 1822 that they saw the testator sign (absent from online transcription; no original autograph). Wave 35 deed & inventory additions: (1) Dec. 6, 1806 Marion District registered deed p. 297 (Jesse Bryan to William Bryan, $70 for ~100a on NW side of Sand Hill Bay, title from John Smith; sworn Jan. 31, 1807 by Samuel Gasque w/ Bennet Flowers; recorded Apr. 20, 1816 [transcription prints 1846] — provisional attribution, clerk copy, no kinship/dower, distinct from 1797 Evan Evans mill tract & 1846 James Bryan Sr. deed); (2) Pee Dee Queue abstract of Marion Inventory Book 1827–36 p. 12 (PDF p. 48, cited only — original uninspected) explains "Nov. 7, 1822" as an estate-entry date (10 days after Oct. 28 oath, NOT a death date; recorded July 6, 1829), names appraisers James Crawford, Enos Tart, John Deer & John Jones (Tart & Deer recur from John Smith’s 1797 will!), and lists enslaved people Will, Leci & 2 children, and Jin & child (supporting tentative "Jin" reading in will; note p. 5 pairs Hugh Smith & Jesse Bryant in merchant John Henry’s roll 379 accounts). Additional investigative leads (cited only, not archived as scans): (1) 1786 Prince George tax return transcription (#4 "Jesse Brian" 50 land / 0 enslaved; #11 Willis Finlea; two John Smiths); (2) 1788 Little Pee Dee navigation petition 1788-41-01 ("Jesse Bryan? Broyer?" disputed); (3) 1790 SC p. 54 (Crawford, Finkley, Godbolt) plus 1810 Marion (M252 r61 pp. 145, 147: Jas Crawford & Willis Finkley — multiple adult males) and 1820 Marion (M33 r121 pp. 104, 107, 112, 121: James Bryant & Aaron Martin [each 26–44], James Crawford & Willis Finklea [only 16–25 male, warranting search for two Willises] — local witness/executor comparison leads only, no kinship or qualification proved).',
      nextLookups: [
        'Inspect Marion L 34001 starting at Book F p. 297 (confirming book letter, prior Watson/Smith deeds & any dower release), L 34011 Inventory Book 1827–36 p. 12 (original appraisal, signatures & Leci/Jin entries), merchant John Henry roll 379 (pp. 14–23), FamilySearch film 1028915 (1822 Marion rough journal, Oct. 28–Nov. 7, 1822, catalog 42243 / L 34014) to verify whether Jim/James or Jesse qualified, Marion deed F p. 453 / F p. 271 / I p. 429, SCDAH L 34008 rolls 33 & 116, petition S165015 (1788 no. 41), and SC Revolutionary Audited Accounts.'
      ],
      sources: [
        { label: 'Marion District, SC Deed Register p. 297 — Jesse Bryan to William Bryan, 100 Acres Sand Hill Bay (Dec. 6, 1806 / Rec. Apr. 20, 1816 — Courtesy Brent R. & Martha M. Brian, BMGen)', url: 'https://bmgen.com/document/scans/Deed_SC_Marion_Jesse_Bryan_William_Bryan_1806_Scans.pdf' },
        { label: 'Marion District, SC Will Book 1, p. 204 — Jesse Bryant Will & Complete Oct. 28, 1822 Witness Oath ("Jim" Executor Reading, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9080/images/007649025_00128' },
        { label: 'Pee Dee Queue — Marion Inventory Book 1827–36 p. 12 Abstract (Nov. 7, 1822 Estate Date, Appraisers Crawford/Tart/Deer & Roll 379 — Lead Only, OCCGS)', url: 'https://occgs.com/projects/rescue/locations/south%20carolina/MARION%20CO._SC_MISC.pdf#page=48' },
        { label: 'SCIWAY3 — 1786 Prince George Tax Return Transcription (Capt. Stephen Godbold’s Co.: Jesse Brian, Willis Finlea & Smiths — Lead Only)', url: 'https://www.sciway3.net/proctor/marion/census/Marion1786Tax.html' },
        { label: 'SCIWAY3 — 1788 Little Pee Dee Navigation Petition 1788-41-01 Transcription (Disputed "Jesse Bryan? Broyer?" Lead Only)', url: 'https://www.sciway3.net/proctor/marion/census/Marion1788Petition.html' },
        { label: 'Statutes at Large of South Carolina, Vol. IX — Act No. 1395 Sec. L (Feb. 26, 1788 Little Peedee Commissioners Context Only, Internet Archive)', url: 'https://archive.org/details/statutesatlargeo09edit/page/318/mode/2up' },
        { label: '1790 U.S. Census — Heads of Families, South Carolina, p. 54 (Willis Finkley, James Crawford & Stephen Godbolt Comparison Lead, Census.gov)', url: 'https://www2.census.gov/library/publications/decennial/1790/heads-of-families-south-carolina.pdf#page=54' },
        { label: '1810 U.S. Census — Marion District, SC, pp. 145 & 147 (Jas. Crawford & Willis Finkley Witness Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0061unix/populationschedu0061unix.pdf#page=145' },
        { label: '1820 U.S. Census — Marion District, SC, pp. 104 & 121 (James Bryant & Aaron Martin Executor Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationsc18200121unit/populationsc18200121unit.pdf#page=104' },
        { label: '1820 U.S. Census — Marion District, SC, pp. 107 & 112 (James Crawford & Willis Finklea Witness Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationsc18200121unit/populationsc18200121unit.pdf#page=107' },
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
      tagline: 'Named daughter "Mourning Bryant" in John Smith’s 1797 will & wife "Mourning Briant" in Jesse Bryant’s 1818 will',
      summary:
        'Directly proved across two Marion District Will Book 1 wills: John Smith’s June 10, 1797 will (p. 19, proved Jan. 20, 1802) bequeaths his 100-acre home plantation and mill seat (part of the Evan Evans tract) plus livestock and an enslaved girl to "my daughter Mourning Bryant," and Jesse Bryant’s Feb. 24, 1818 will (p. 204, witness oath Oct. 28, 1822) leaves a lifetime estate to "my well beloved wife Mourning Briant." Neither primary will uses the nickname "Nancy."',
      tidbits: [
        {
          title: 'John Smith’s June 10, 1797 Will Proves Maiden Name & Catfish Mill-Seat Inheritance',
          text: 'Marion District Will Book 1, pp. 18–20 (will dated June 10, 1797; proved Jan. 20, 1802 before Ordinary Hough Giles; sons Samuel & John Smith and Enos Tart executors) explicitly names "my daughter Mourning Bryant," devising her the 100-acre dwelling plantation and mill seat purchased of Evan Evans along with 14 cattle, 20 hogs, a horse/mare, and an enslaved girl.',
          confidence: 'verified'
        },
        {
          title: 'Named Wife in Jesse Bryant’s 1818 Will (Neither Will Uses "Nancy")',
          text: 'Received a lifetime estate in Jesse Bryant’s Feb. 24, 1818 Marion District will (sworn Oct. 28, 1822) and headed her own Marion District household in 1840; note that both wills call her solely Mourning Bryant / Briant without "Nancy," and Jesse’s will does not specify whether she bore all ten children.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/john-smith-1797-sc-will.jpg',
          thumb: 'sources/thumbs/john-smith-1797-sc-will.jpg',
          title: 'John Smith Will (Names Daughter Mourning Bryant, 100-Acre Mill Seat) — June 10, 1797 Marion, SC',
          year: 1797,
          type: 'probate',
          citation: 'Marion District, SC Will Book 1, pp. 18–19 — John Smith Will, June 10, 1797 (proved Jan. 20, 1802, p. 20, Ancestry)',
          notes: 'Page 19 bequeaths John Smith’s 100-acre dwelling plantation and mill seat (purchased of Evan Evans) to "my daughter Mourning Bryant," directly proving her maiden family.'
        },
        {
          file: 'sources/jesse-bryant-1818-sc-will.jpg',
          thumb: 'sources/thumbs/jesse-bryant-1818-sc-will.jpg',
          title: 'Jesse Bryant Will (Names Wife Mourning & Son William) — Feb. 24, 1818 / Sworn Oct. 28, 1822 Marion, SC',
          year: 1818,
          type: 'probate',
          citation: 'Marion District, SC Will Book 1, p. 204 — Jesse Bryant Will, Feb. 24, 1818; witness oath Oct. 28, 1822; recorded June 15, 1829 (Ancestry)',
          notes: 'Leaves Catfish Creek plantation to daughter Smithy, remainder for life to wife Mourning Briant, then equal division among ten children including Wm [William] Briant.'
        }
      ],
      chartNotes: 'John Smith’s 1797 will (Will Book 1 p. 19) and Jesse Bryant’s 1818 will (p. 204, complete Oct. 28, 1822 witness oath & "Jim" executor reading) directly prove her Smith parentage and marriage to Jesse Bryant. Neither will uses "Nancy," and her maternity of son William remains candidate-parent. Wave 35 probate & Revolutionary index leads (cited only): (1) Pee Dee Queue abstract of Marion Inventory Book 1827–36 p. 12 (PDF p. 48) attaches Nov. 7, 1822 to Jesse Bryant’s estate entry (recorded July 6, 1829 — NOT a death date) and lists appraisers James Crawford, Enos Tart, John Deer & John Jones — echoing nominated executor Enos Tart and witness John Deer in John Smith’s 1797 will 25 years earlier (strong test of Mourning’s identity; check original L 34011 p. 12 & Leci/Jin entries); (2) Will Graves’s Southern Campaigns SC7126 note 2 reveals SC Audited Account 7134 groups John Smith papers under **Joel Smith** (file p. 64 is Y-959 deceased private vs. supplier John Smith Senr. Y-960 — search S108092 file 7134 images 65–72 under Joel & John Smith; no Y-960 voucher or ancestry proved yet). AGE-BRACKET CONFLICT (1830 vs. 1840 Marion censuses, cited only): column-by-column inspection of 1830 Marion sheet 6 row 15 (total 9) and 1840 sheet 161 row 9 (total 6) shows the sole free white female jumping TWO brackets in ten years — aged 60–69 in 1830 vs. 80–89 in 1840 (the proposed 1758 birth fits ONLY 1840; do NOT cite 1830 and 1840 together as corroboration — consider age error or separate individuals!). Tax-comparison lead (cited only): 1786 Prince George tax company lists #4 "Jesse Brian" (50a) & two John Smiths (#43 175a; #44 Sr. 1,450a) — Mourning is not listed.',
      nextLookups: [
        'Search SCDAH S108092 Audited Account file 7134 under BOTH "Smith, Joel" and "Smith, John" (starting at images 65–72 for Indent Y-960), inspect L 34011 Inventory Book 1827–36 p. 12 & L 34008 rolls 33/116/379, Marion conveyances (incl. F p. 297 & F p. 453) & Ordinary’s real estate book p. 103 (May 1830) for Mourning’s signed acknowledgment or dower release, and verify which 1786 John Smith held the Evan Evans tract.'
      ],
      sources: [
        { label: 'Marion District, SC Will Book 1, pp. 18–20 — John Smith Will (June 10, 1797 / Jan. 20, 1802, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9080/images/007649025_00034' },
        { label: 'Marion District, SC Will Book 1, p. 204 — Jesse Bryant Will & Complete Oct. 28, 1822 Witness Oath (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9080/images/007649025_00128' },
        { label: 'Pee Dee Queue — Marion Inventory Book 1827–36 p. 12 Abstract (Appraisers Enos Tart & John Deer Echoing 1797 Smith Will — Lead Only, OCCGS)', url: 'https://occgs.com/projects/rescue/locations/south%20carolina/MARION%20CO._SC_MISC.pdf#page=48' },
        { label: 'Southern Campaigns RevWarApps SC7126 Note 2 — SC Audited Account 7134 Filed Under Joel Smith (Route to John Smith Indent Y-960 — Index Lead)', url: 'https://revwarapps.org/sc7126.pdf' },
        { label: '1830 U.S. Census — Marion District, SC, Sheet 6 Row 15 (Morning/Mourning Bryant Age 60–69 vs. 1840 80–89 Conflict Lead, Internet Archive)', url: 'https://archive.org/download/populationsc18300172unit/populationsc18300172unit.pdf#page=16' },
        { label: 'SCIWAY3 — 1786 Prince George Tax Return Transcription (Capt. Stephen Godbold’s Co.: Jesse Brian & Two John Smiths — Lead Only)', url: 'https://www.sciway3.net/proctor/marion/census/Marion1786Tax.html' },
        { label: 'Daughters of the American Revolution (DAR Ancestor Search — John Smith)', url: 'https://services.dar.org/' }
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
      tagline: 'Son Richard in John Herring’s 1773 will; co-petitioner with John Devane in 1788 NC Assembly journals',
      summary:
        'Named son Richard Herring in John Herring’s loose signed Oct. 23, 1773 New Hanover County original will (Ancestry film 007640033 fr. 884–885; proved Apr. 1774 fr. 886, bequeathing enslaved woman Sally and a feather bed; brother John sole executor; testator signed "John Herring" with no Junior suffix, without naming Richard’s mother). Printed 1788 North Carolina General Assembly records (State Records of NC XXI, pp. 108, 168–169, 177, 436) name John Devane and Richard Herring as co-petitioners regarding the Revolutionary Black River gun works (linking their report to Tim. Bloodworth) — though neither surviving printed journal supplies an autograph, and linking the 1773 will legatee conclusively to the 1776 gun-works petitioner and 1785/1802 Lisbon commissioner still requires original deed and probate proof.',
      tidbits: [
        {
          title: 'Named Son in John Herring’s Loose Signed Oct. 23, 1773 / Apr. 1774 New Hanover Will',
          text: 'Direct inspection of the loose signed original will behind the FamilySearch typescript (New Hanover loose wills, film 007640033 fr. 884–885, proved Apr. Court 1774 fr. 886) confirms testator "John Herring" (separate hand beside circular seal; no Junior suffix) bequeathed enslaved woman Sally and a feather bed to son Richard Herring alongside sole executor-son John and daughters Sarah Treadwell and Martha Hawes. The manuscript does not identify Richard’s mother (or Rebecca’s parents), and linking this legatee conclusively to the 1776 gun factory (NC Marker I-44) and 1784/1785 Sampson County commissions still requires corroborating land and estate records.',
          confidence: 'verified'
        },
        {
          title: 'Nov.–Dec. 1788 NC Assembly Journals & Legislative Memorandum (John Devane & Richard Herring Petition)',
          text: 'Printed State Records of North Carolina Vol. XXI record the House of Commons on Nov. 26, 1788 receiving from the Senate "the Petition of John Devane & Richard Herring" and referring it to Propositions and Grievances (p. 108), listing their report among those returned with Senate concurrence on Dec. 5, 1788 (p. 177; following the Dec. 5 committee report on pp. 168–169 reciting £1,000 drawn, deliveries, lost vouchers, and destruction of the gun factory under Chairman Thomas Person), and noting in an undated Memorandum of Legislative Papers (p. 436): "Rept. J. Devane & R. Herring, Tim. Bloodworth." Seven matching NC State Archives clerk’s journal pages are indexed via TranscribeNC (House GA.HRJ.66.27.005 fr. 348, 531–532, 555, 599; Senate GA.SJ.66.28.006 fr. 260, 426). Caveats: printed/clerk’s minutes supply no actual signed petition, autograph, or custody statement; meanwhile Oct. 31, 1832 New Hanover Superior Court testimony by James Devane & James Lee (SRNC XV pp. 784–789, cited by NC Marker I-44) recalls the June 1776 Black River public gun works without naming Richard Herring.',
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
          notes: 'Typed copy of the loose signed Oct. 23, 1773 original will (Ancestry film 007640033 fr. 884–885, proved Apr. 1774 fr. 886) naming son Richard (enslaved woman Sally & feather bed) with brother John as sole executor; neither names Richard’s mother.'
        },
        {
          file: 'sources/richard-herring-1788-nc-house-petition-p108.jpg',
          thumb: 'sources/thumbs/richard-herring-1788-nc-house-petition-p108.jpg',
          title: 'NC House of Commons Referral of John Devane & Richard Herring Petition — Nov. 26, 1788 (State Records XXI, p. 108)',
          year: 1788,
          type: 'vital',
          citation: 'The State Records of North Carolina, Vol. XXI (1788–90), p. 108 (Nov. 26, 1788; cf. Dec. 5 concurrence p. 177, Cornell / Internet Archive)',
          notes: 'Printed House minutes receiving from the Senate the Petition of John Devane & Richard Herring and referring it to Propositions and Grievances (returned with Senate concurrence Dec. 5 on p. 177); no original petition or autograph.'
        },
        {
          file: 'sources/richard-herring-nc-legislative-memo-p436.jpg',
          thumb: 'sources/thumbs/richard-herring-nc-legislative-memo-p436.jpg',
          title: 'Memorandum of Legislative Papers ("Rept. J. Devane & R. Herring, Tim. Bloodworth") — State Records XXI, p. 436',
          year: 1788,
          type: 'vital',
          citation: 'The State Records of North Carolina, Vol. XXI (1788–90), p. 436 (Memorandum of Legislative Papers, heading p. 434, Cornell / Internet Archive)',
          notes: 'Undated legislative memorandum pairing "Rept. J. Devane & R. Herring" with Tim. Bloodworth (manuscript GA.HRJ.66.27.005 fr. 599 reads "Ditto J. Devan & R Herring / Tim: Bloodworth"); specifies neither authorship nor custody.'
        }
      ],
      chartNotes:
        'Neither the FamilySearch typescript nor the loose signed Oct. 23, 1773 original New Hanover will (film 007640033 fr. 884–885; no Junior suffix on testator’s signature) identifies Richard’s mother, wife, or son. The 1788 NC Assembly minutes (SRNC XXI pp. 108, 168–169, 177, 436; manuscript clerk’s journals GA.HRJ.66.27.005 & GA.SJ.66.28.006) document co-petitioner Richard Herring with John Devane (no autograph yet), while Oct. 31, 1832 New Hanover testimony (SRNC XV pp. 784–789) recalls the June 1776 gun works WITHOUT naming Richard. Additional archival leads (cited only): (1) Colonial Records of NC X pp. 988–992, 1002–1003 show the justices/sheriffs ordinance engrossed Sunday, Dec. 22, 1776 (favoring 1776 over the printed Dec. 23, 1778 ratification line — preserve discrepancy until enrolled text is found; minutes do not name Herring or show an oath); (2) complete comparison of Richard Herring’s March 3, 1802 Sampson will register copy (004779668 pp. 173, 175) against the 1961 typescript (007640055 fr. 1031–1032) confirms BOTH read "Sal" (correcting earlier "Bal" note!), allows "Rollins" or "Robbins" for Arthur, and supplies no maiden name for Sarah, autograph, or proof Sarah qualified as executrix; (3) 1940–42 NC State Librarian Biennial Report (pp. 17, 20) confirms J. R. & Pauline Herring Sloo’s 1941 book cited in the 1961 letter (seek preliminary p. iv); (4) New Hanover & Duplin deed/will abstract locators point to a July 1, 1752 survey (NH O p. 5), NH E p. 78 / Duplin 7 p. 68, and May 20, 1765 Thomas Devane loose will / NH C p. 67 (signatures unverified; note Jan. 16, 1773 DB 3 p. 399 Sarah is Stephen’s wife, and Mary Treddwell’s 100a passed by reported sale, so the 1802 gift to Stephen cannot prove inheritance from Mary); (5) secondary archival retrieval pointers ONLY in Herring Highlights II pp. 49–50 & 84 (NO original verified): reported Jan. 1, 1753 promissory note (prior generation — does not mention Richard), Dallas Herring’s Oct. 14, 1983 memorandum (Pender Library), Dallas Herring’s annotated Raleigh copy of 1941 Sloo (separate annotations from print), and reported 1968 Duke Meredith Bible (unverified). Earlier Sampson 1802–03 Lisbon/Black River deed-abstract leads, 1820 Sampson pp. 282–283, NC DAR Gabriel Herring Bible locators, and Pender W. Dallas Herring Collection remain open.',
      nextLookups: [
        'Search NC State Archives loose 1788 General Assembly petitions/committee papers, Duplin’s first 1777 court minutes (oath/sheriff/journals), New Hanover O p. 5 (1752 survey), E p. 78 / Duplin 7 p. 68, and the May 20, 1765 Devane loose will (NH C p. 67).',
        'Pull original Sampson deeds DB 11 pp. 524, 546, DB 12 pp. 4, 5, 21, 307, DB 14 p. 283, Sampson court/mill accounts under Sarah Herring & Enoch (payment due Ann; Stephen’s post-Sarah title), Dallas Herring’s Oct. 14, 1983 memo & annotated Raleigh copy of 1941 Sloo (preliminary p. iv & Richard section), NC DAR Gabriel Herring Bibles, and Pender Library’s W. Dallas Herring Collection.'
      ],
      sources: [
        { label: 'New Hanover County Original Loose Will — John Herring (Oct. 23, 1773, film 007640033 fr. 884–885, Ancestry 9061 rec. 998163)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640033_00885' },
        { label: 'FamilySearch — John Herring Last Will & Testament (Oct. 23, 1773 / Apr. 1774, New Hanover Co., NC)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QHJ-1QMB-X99M' },
        { label: 'GenealogyFacts — New Hanover County Herring Deed Abstracts (1752 Survey & Witness Locators — Index Only)', url: 'https://www.genealogyfacts.org/GFData/NC/NCNewHanover/NCNewHanover_County_Deeds_Herring.htm' },
        { label: 'Colonial Records of North Carolina, Vol. X — Dec. 22, 1776 Proceedings on Justices/Sheriffs Ordinance (pp. 988–992, 1002–1003 — Context Lead, Internet Archive)', url: 'https://archive.org/download/colonialrecordso10nort/page/991.jpg' },
        { label: 'State Records of North Carolina, Vol. XXI — NC House Referral & Concurrence on Devane & Herring Petition (Nov. 26 & Dec. 5, 1788, pp. 106–108, 177, Internet Archive)', url: 'https://archive.org/details/cu31924032284113/page/n119/mode/1up' },
        { label: 'State Records of North Carolina, Vol. XXI — Memorandum of Legislative Papers ("Rept. J. Devane & R. Herring, Tim. Bloodworth", pp. 434–436, Internet Archive)', url: 'https://archive.org/details/cu31924032284113/page/n447/mode/1up' },
        { label: 'State Records of North Carolina, Vol. XV — Oct. 31, 1832 Testimony of James Devane & James Lee on Black River Gun Works (Context Lead Only — Herring Unnamed, pp. 784–789, Internet Archive)', url: 'https://archive.org/details/cu31924032284055/page/n808/mode/1up' },
        { label: 'NC State Archives / TranscribeNC — 1788 General Assembly Clerk’s Journals (Seven-Page Locator: GA.HRJ.66.27.005 & GA.SJ.66.28.006)', url: 'https://fromthepage.com/ncdcr-ncarchives/america-250/sr-66-27-gasr-journals-vol5/display/35449799' },
        { label: 'Sampson County Will Book Copy — Richard Herring Will Naming Executrix Sarah (Mar. 3, 1802, pp. 173 & 175, film 004779668 fr. 114, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/004779668_00114' },
        { label: 'NC State Library Biennial Report (1940–42, pp. 17 & 20 — Bibliographic Listing of J. R. & Pauline Herring Sloo’s 1941 Book, Internet Archive)', url: 'https://archive.org/download/biennialreport194042nort/biennialreport194042nort.pdf#page=23' },
        { label: 'GenealogyFacts — Sampson County Herring Deed Abstracts (1802–03 Lisbon Lots 48/32 & Black River Gifts Index Lead Only)', url: 'https://www.genealogyfacts.org/GFData/NC/NCSampson/NCSampson_County_Deeds_Herring.htm' },
        { label: '1820 U.S. Census — Sampson County, NC, pp. 282–283 (Stephen, Enoch & Gabriel Herring / Treadwell Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationsc18200085unit/populationsc18200085unit.pdf#page=214' },
        { label: 'Yancey Family Genealogy — NC DAR Herring Bible Finding List (Gabriel Herring & Jannet Andres Collateral Locator)', url: 'https://yanceyfamilygenealogy.org/Family_Bibles_starting_with_letter/H/HERRING.htm' },
        { label: 'Pender County Public Library — W. Dallas Herring Collection Inventory', url: 'https://penderpubliclibrary.org/CarolinaHeritageResearch/w-dallas-herring-collection' },
        { label: 'Herring Highlights II (pp. 49–50, 84 — Archival Search Target Index Only: 1753 Note, Oct. 1983 Memo, Annotated Sloo & Reported Meredith Bible)', url: 'https://smithharper.org/wp-content/uploads/2023/07/A-Herring-Highlights-II-All-p1-120.pdf#page=21' },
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
      tagline: 'Wife "Sarah" in Richard Herring’s 1802 will copy (maiden name Andrews & Bible microfiche unverified)',
      summary:
        'Traditional reconstructions identify Sarah Meredith Andrews (1733–1813) as wife of Revolutionary gunmaker Richard Herring. Overnight archival review located a handwritten Sampson County will-book copy of Richard Herring’s March 3, 1802 will (film 004779668, pp. 173 & 175, plus a Jan. 10, 1961 recording letter on film 007640055) naming wife "Sarah" and children Enoch, Gabriel, John, Stephen, Mary, and Ann — but supplying neither a maiden name nor death date, while Pender County’s W. Dallas Herring Collection indexes a Richard Herring family Bible microfiche not yet imaged.',
      tidbits: [
        {
          title: 'Overnight Leads: Richard Herring’s 1802 Will Copy & Pender County Bible Microfiche',
          text: 'Sampson will-book copy dated March 3, 1802 (pp. 173, 175) names wife Sarah without a maiden surname and was accompanied in the packet by a January 10, 1961 letter referencing family Bible records; the W. Dallas Herring Collection vertical-file index in Burgaw (Pender County) lists a Richard Herring Bible microfiche alongside separate Anders and Meredith files awaiting physical inspection.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'No primary scan proves maiden name Andrews or middle name Meredith yet. Full comparison of Richard Herring’s Mar. 3, 1802 Sampson will register copy (film 004779668 pp. 173, 175) against the 1961 typescript (film 007640055 fr. 1031–1032) shows wife Sarah named co-executrix with Enoch and confirms BOTH read "Sal" (correcting an earlier "Bal" note!), while allowing "Rollins" or "Robbins" for Arthur — supplying NO maiden name, autograph, or proof Sarah actually qualified. The 1940–42 NC State Librarian Biennial Report (pp. 17, 20) confirms J. R. & Pauline Herring Sloo’s 1941 book cited in the 1961 letter (seek preliminary p. iv & separate Raleigh annotations by Dallas Herring from printed text). Secondary archival pointers ONLY in Herring Highlights II pp. 49–50 & 84 (NO original verified): p. 50 attributes a Sarah Meredith reading to a reported 1968 Meredith Bible at Duke while pairing Margaret Anders with Enoch (a different couple) — assertion alone proves neither maiden surname nor conflation; check whether the Richard Bible microfiche in Pender Library reproduces the reported Meredith volume. Collateral Bible locators awaiting direct inspection: two NC DAR submissions for Gabriel Herring & Jannet Andres (V268 p. 28 & V178 p. 37) and Pender County’s W. Dallas Herring Collection (keep distinct from NC State Archives’ Alexander Thomas Herring Bible).',
      nextLookups: [
        'Inspect Sampson court/mill accounts under Sarah Herring & Enoch (payment due Ann; Stephen’s post-Sarah title), Dallas Herring’s annotated Raleigh copy of 1941 Sloo & Oct. 14, 1983 memo, the W. Dallas Herring Collection (Pender County Library: Richard fiche, Anders, Meredith & Devane files), NC DAR Gabriel Herring & Jannet Andres Bibles, and original Duplin/Sampson Andrews/Anders deeds.'
      ],
      sources: [
        { label: 'Sampson County Will Book Copy — Richard Herring Will Naming Executrix Sarah (Mar. 3, 1802, pp. 173 & 175, film 004779668 fr. 114, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/004779668_00114' },
        { label: 'NC State Library Biennial Report (1940–42, pp. 17 & 20 — Bibliographic Listing of J. R. & Pauline Herring Sloo’s 1941 Book, Internet Archive)', url: 'https://archive.org/download/biennialreport194042nort/biennialreport194042nort.pdf#page=23' },
        { label: 'Yancey Family Genealogy — NC DAR Herring Bible Finding List (Gabriel Herring & Jannet Andres Collateral Locator)', url: 'https://yanceyfamilygenealogy.org/Family_Bibles_starting_with_letter/H/HERRING.htm' },
        { label: 'Pender County Public Library — W. Dallas Herring Collection Inventory (Herring & Meredith Files)', url: 'https://penderpubliclibrary.org/CarolinaHeritageResearch/w-dallas-herring-collection' },
        { label: 'Herring Highlights II (pp. 49–50, 84 — Archival Search Target Index Only: Annotated Sloo & Reported 1968 Duke Meredith Bible)', url: 'https://smithharper.org/wp-content/uploads/2023/07/A-Herring-Highlights-II-All-p1-120.pdf#page=21' },
        { label: 'FamilySearch — Sampson County Will Book Copy (Richard Herring, Mar. 3, 1802, pp. 173 & 175)', url: 'https://www.familysearch.org/' },
        { label: 'DAR Ancestor Record — Richard Herring & Sarah Meredith Andrews', url: 'https://services.dar.org/' }
      ]
    },

    {
      id: 'isaiah-warren-i',
      name: 'Isaiah Warren I',
      dates: 'c. 1749–50 – bef. July 15, 1847 (press: June 11, 1847 vs. Aug. 11, 1848)',
      birthYear: 1749,
      deathYear: 1847,
      birthPlace: 'North Carolina',
      deathPlace: 'Sampson County, NC',
      branch: 'herring',
      generation: 8,
      status: 'conflict',
      tagline: 'Sampson testator naming wife Nancy, son Isaiah Jr. & heir Pheroba McPhail (1846 will / Aug. 1847 probate; June 1847 vs. Aug. 1848 press)',
      summary:
        'Executed his original Sampson County will on September 4, 1846 (signed "Isaiah Warren Senr" beside seal in an irregular hand distinct from the body), proved in open court at August Term 1847 before Clerk Thomas [I or J] Faison by witnesses Willie B. Jackson and Isaac Strickland (estate-sale conditions dated July 15, 1847 already describe him as deceased). Clauses 1–3 name loving wife Nancy (mare [Blase?], livestock, life/widowhood loan of one-third of home plantation and enslaved boy Tom — directed not to be removed from Sampson County) and "My Beloved Son" Isaiah Warren Junr (Little Cohary land and executor); Clause 4 lists nine residual heir units including "Pheroba McPhail" (interlined sale clause for Tom; no "daughter" label for Pheroba). Estate accounts (1847–1851, film 007392906) independently confirm nine residual shares ($30.69 each Aug. 1849; $430.00 aggregate May 1851). Three contemporary June 1847 newspapers report an Isaiah Warren of Sampson County died June 11, 1847 in his 99th year (long a Baptist, ~280 grandchildren & great-grandchildren — fitting July/Aug. 1847 probate chronologically, though naming no heirs), whereas three Sept. 1848 notices in the same papers report an Isaiah Warren in his 99th year dying Aug. 11, 1848 as a Revolutionary soldier; neither set names heirs, both cannot describe the 1847 testator, and Revolutionary War service / four marriages remain unproved for the 1846/1847 testator.',
      tidbits: [
        {
          title: 'Original Sept. 4, 1846 Will (Clauses 1–4) & 1847–1851 Estate Accounts',
          text: 'Sampson County’s original probate packet (film 007640081, frames 1012–1013) preserves Isaiah Warren Sr.’s Sept. 4, 1846 will: Clauses 1–3 direct debts paid, provide for loving wife Nancy (mare [Blase?], bed/[Sted?], cow/calf, sow/pigs, two ewes/lambs, one-third of home plantation, and life/widowhood loan of enslaved boy Tom, explicitly "not to be removed out of Sampson County" — age, surname, and later fate unstated), and devise all Little Cohary / home land to "My Beloved Son" Isaiah Warren Junr (explicit son kinship independent of Senr/Junr suffixes). Clause 4 leaves $10 each to deceased son Needham’s heirs, inserts "{Tom [to?] be Sold after the Widows Decease and}", and divides the residue among nine apparent units — Richard Warren, Blake Warren, Needham Warrens Heirs, Right Warren, Pheroba McPhail, Nancy Jackson, Mary [Hillyard? / Williaford?], Handy Warren, and executor Isaiah Warren Junr (no daughter label or signature by Pheroba; irregular signature beside seal differs from body hand). Proved Aug. Term 1847 (Willie B. Jackson & Isaac Strickland; Clerk Thomas [I or J] Faison), with estate-sale conditions already dating him deceased by July 15, 1847 (film 007392906, fr. 1562–75: Book F pp. 125–130, buyer "[Pharebo?] McPhail" at #104; Aug. 1849 nine-share settlement $30.69 each, Book G p. 22; Jan. 1, 1850 $397 sale of Tom to Richard Warren Jr., Book G p. 30; May 1851 $430.00 aggregate balance, Book G pp. 208–209).',
          confidence: 'verified'
        },
        {
          title: 'Duelling Press Notices: Three June 1847 Reports (June 11, 1847) vs. Three Sept. 1848 Soldier Reports (Aug. 11, 1848)',
          text: 'Newly located DigitalNC newspapers split the death press into two irreconcilable clusters — neither naming Pheroba or any heir: (1) June 1847 notices fitting the July 15, 1847 sale & Aug. 1847 probate — Fayetteville Observer (Tues. June 15, 1847 p. 3 col. 5: "Friday last" = June 11, 1847, 99th year, long a Baptist, ~280 grandchildren & great-grandchildren combined), The North-Carolinian (Sat. June 19, 1847 p. 3 col. 5: probable reprint repeating "Friday last" before Daniel McGill — do NOT infer June 18, and note the preceding Revolutionary soldier line belongs to George Courts), and Wilmington Journal (June 25, 1847 p. 3 col. 5: explicitly "the 11th instant" [June 11, 1847], 99th year; soldier phrase belongs to the next entry); (2) Sept. 1848 notices in the SAME papers — Sept. 5, 1848 Fayetteville Weekly Observer (p. 3), Sept. 9, 1848 North-Carolinian (p. 3 col. 5), and Sept. 15, 1848 Wilmington Journal (p. 3 col. 2) — all printing "the 11th ult." (Aug. 11, 1848) in his 99th year as a Revolutionary soldier. Both dates cannot describe the 1847 testator; do NOT infer Revolutionary service for the 1847 testator without contemporary NC pay vouchers. Likewise, the retrospective 67th DAR Report (1963–64, Senate Doc. 36 [1965], Part III p. 87) prints his exact will date — Sept. 4, 1846 — as his death date (and Cemetery Census #647 item 119 prints 1749–1848 without a verified stone photo).',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/isaiah-warren-1846-nc-will.jpg',
          thumb: 'sources/thumbs/isaiah-warren-1846-nc-will.jpg',
          title: 'Isaiah Warren Sr. Original Will (Names Wife Nancy, Son Isaiah Jr. & Heir Pheroba McPhail) — Sept. 4, 1846',
          year: 1846,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Isaiah Warren Sr., Sept. 4, 1846 (proved Aug. Term 1847, Ancestry)',
          notes: 'Clauses 1–3 name loving wife Nancy (life/widowhood loan of 1/3 plantation & enslaved boy Tom, restricted to Sampson Co.) and "My Beloved Son" Isaiah Warren Junr (Little Cohary land, executor); Clause 4 lists nine apparent residual units incl. Pheroba McPhail (no "daughter" label) with interlined sale clause for Tom; irregular signature beside seal differs from body hand.'
        },
        {
          file: 'sources/isaiah-warren-1847-nc-probate.jpg',
          thumb: 'sources/thumbs/isaiah-warren-1847-nc-probate.jpg',
          title: 'Isaiah Warren Sr. Will Probate Proof (Aug. Term 1847 — Conflicts With 1848 Obit) — Sampson County',
          year: 1847,
          type: 'probate',
          citation: 'Sampson County, NC Original Wills — Isaiah Warren Sr. Probate Proof, Aug. Term 1847, Clerk Thomas [I or J] Faison (Ancestry)',
          notes: 'Proved in Sampson County Court of Pleas & Quarter Sessions at August Term 1847 by witnesses Willie B. Jackson and Isaac Strickland (Isaiah Warren Jr. qualified executor; estate conditions already call Sr. deceased July 15, 1847), directly conflicting with the Aug. 11, 1848 obituary date.'
        },
        {
          file: 'sources/isaiah-warren-i-1848-fayetteville-obit.jpg',
          thumb: 'sources/thumbs/isaiah-warren-i-1848-fayetteville-obit.jpg',
          title: 'Mr. Isaiah Warren (Revolutionary Soldier, 99th Year) — Sept. 5, 1848 Fayetteville Weekly Observer',
          year: 1848,
          type: 'newspaper',
          citation: 'Fayetteville Weekly Observer (Fayetteville, NC), Tuesday, September 5, 1848, p. 3 (Newspapers.com)',
          notes: 'Prints death "on Friday the 11th ult." (Aug. 11, 1848) in his 99th year, Revolutionary service, pension refusal, fourth wife, and Whig principles — cannot safely be assigned to the 1846/1847 testator without reconciling against the June 1847 notices and July/Aug. 1847 probate.'
        }
      ],
      chartNotes: 'Direct primary conflict & service caveats preserved: Sampson County Court proved Isaiah Warren Sr.’s Sept. 4, 1846 will at August Term 1847 (Clauses 1–3 prove wife Nancy and "My Beloved Son" Isaiah Warren Junr; Clause 4 lists nine residual units incl. Pheroba McPhail without a "daughter" label; July 15, 1847 sale conditions already name Sr. deceased; film 007392906 confirms Book F pp. 125–130, Aug. 1849 $30.69/share in Book G p. 22, Jan. 1850 Tom sale in Book G p. 30, and May 1851 $430.00 aggregate in Book G pp. 208–209; NCGS estate index keeps 1847 Isaiah Sr. separate from an 1865 Isaiah). Five newly retrieved DigitalNC death notices sharpen the press conflict (all cited only; NONE names heirs): three June 1847 reports (Fayetteville Observer June 15, North-Carolinian June 19 [reprint retaining "Friday last" — do not infer June 18; soldier note belongs to George Courts], Wilmington Journal June 25 ["11th instant"; soldier phrase belongs to next entry]) place Isaiah Warren’s death in Sampson on June 11, 1847 in his 99th year (Baptist, ~280 grandchildren + great-grandchildren — fitting July/Aug. 1847 probate), whereas Sept. 5, 1848 Observer, Sept. 9, 1848 North-Carolinian, and Sept. 15, 1848 Wilmington Journal report Aug. 11, 1848 ("11th ult.") in his 99th year as a Revolutionary soldier. Both dates cannot describe the 1847 testator; do NOT infer Revolutionary service or four marriages for the 1847 testator without contemporary pay vouchers. JOHNSTON COUNTY CANDIDATE & HOUSEHOLD TURNOVER TEST (cited only — continuity with Sampson testator UNPROVED!): (1) 1790 Johnston Co. manuscript census M637 r7 pp. 474–475 (images 595–596, verifying printed p. 140) lists Richard Warren & Isaiah Warren separately (Isaiah: 1 male >=16, **4 males <16**, 4 females, 2 other free, 1 enslaved) — YET 1800 Sampson p. 509 counts **ZERO males aged 10–25** and 2 under 10, proving the two households cannot be an unchanged group (do NOT merge without a property link!); (2) Haun’s Johnston Court Minutes Vol. IV transcription locators (pp. 121–122, index p. 142 [11 hits], & misbound Book I img. 14 p. 86 [May 1791 heading]) point to a May 30, 1791 deed registration (William Stevens to Isaiah Warren, oath of Abraham Gamelian), Aug. 30, 1792 lawsuit Isaiah Warren v. Thomas Costelloe, and Aug. 31, 1792 jury service — same-name Johnston candidate only. Additional caveated leads: 67th DAR Report (1965, p. 87) prints the will date (Sept. 4, 1846) as death date; 1820 Sampson census (M33 r85 pp. 304 & 306) yields tentative pale-ink Wright & Richard Warren associate leads only (no testator household confirmed; 1810 pp. 301/308 fit Josiah Winey & Josiah Mainor better).',
      nextLookups: [
        'Check Johnston County Court of Pleas & Quarter Sessions minutes (entries 125–222) and loose Aug. 1792 case papers (Isaiah Warren v. Thomas Costelloe) + Stevens conveyance bounds (comparing 1803/1817 deeds to test Johnston-to-Sampson continuity), search contemporary NC Revolutionary War pay vouchers / army accounts (separate from retrospective 1848 press & 1965 DAR lists) to test military service for the 1847 testator, check Little Cohary deeds for Pheroba’s explicit parentage, and inspect Sampson Book F pp. 125–130 and Book G pp. 22, 30, 208–209.'
      ],
      sources: [
        { label: '1790 U.S. Census Manuscript — Johnston County, NC, pp. 474–475 (Separate Richard & Isaiah Warren — Household Turnover Test Lead, NARA M637 r7 img. 595–596)', url: 'https://archive.org/download/populationsc17900007unit/populationsc17900007unit.pdf#page=596' },
        { label: 'Johnston County Court Minutes Vol. IV Transcription Scans (pp. 121–122 & Index p. 142: 1791 Stevens Deed, 1792 Costelloe Suit & Jury Locators — Candidate Lead, BMGen)', url: 'https://www.bmgen.com/document/scans/Johnston_County_Court_Minutes_Vol_04_Scans.pdf#page=29' },
        { label: 'Sampson County Original Wills — Isaiah Warren Sr. (Sept. 4, 1846 / Aug. Term 1847, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_01012' },
        { label: 'Sampson County Estate Papers — Isaiah Warren Sr. 1847–51 Sale & Settlement Accounts (fr. 1564, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392906_01564' },
        { label: 'Fayetteville Observer — Isaiah Warren of Sampson Died "Friday Last" [June 11, 1847], 99th Yr, Baptist (June 15, 1847, p. 3 — No Heirs Named, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn83045228/1847-06-15/ed-1/seq-3.pdf' },
        { label: 'The North-Carolinian (Fayetteville, NC) — Isaiah Warren Death Reprint Retaining "Friday Last" (June 19, 1847, p. 3 — Lead Only, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84020750/1847-06-19/ed-1/seq-3.pdf' },
        { label: 'Wilmington Journal — Isaiah Warren of Sampson Died June 11, 1847 ("11th Instant"), 99th Yr (June 25, 1847, p. 3 — No Heirs Named, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84026536/1847-06-25/ed-1/seq-3.pdf' },
        { label: 'Fayetteville Weekly Observer — Isaiah Warren Obituary (Sept. 5, 1848, p. 3 via Newspapers.com)', url: 'https://www.newspapers.com/image/63248302/' },
        { label: 'The North-Carolinian (Fayetteville, NC) — Conflicting Aug. 1848 Soldier Death Notice for Isaiah Warren (Sept. 9, 1848, p. 3 — Unresolved Conflict, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84020750/1848-09-09/ed-1/seq-3.pdf' },
        { label: 'Wilmington Journal — Conflicting Aug. 11, 1848 Soldier Death Notice for Isaiah Warren (Sept. 15, 1848, p. 3 — Unresolved Conflict, DigitalNC)', url: 'https://newspapers.digitalnc.org/lccn/sn84026536/1848-09-15/ed-1/seq-3.pdf' },
        { label: '1790 U.S. Census — Heads of Families, North Carolina, p. 140 (Johnston Co. Candidate Richard & Isaiah Warren Households — Lead Only, Census.gov)', url: 'https://www2.census.gov/library/publications/decennial/1790/heads-of-families-north-carolina.pdf#page=140' },
        { label: 'Bryan/Bryant Johnston County Deed Abstracts (1759–1825, pp. 13–14 — Johnston F-2 p. 79 Gift & Sampson 17 p. 419 Witness Locators — Index Only)', url: 'https://www.bmgen.com/document/pdf/Deeds_Abs_NC_Johnston_Bryan_Bryant_1759-1825.pdf#page=13' },
        { label: '1820 U.S. Census — Sampson County, NC, pp. 304 & 306 (Tentative Wright & Richard Warren Associate Leads Only, Internet Archive)', url: 'https://archive.org/download/populationsc18200085unit/populationsc18200085unit.pdf#page=226' },
        { label: '67th DAR Report (1963–64, Senate Doc. 36 [1965], Part III p. 87 — Retrospective Grave List Lead Printing Will Date as Death Date)', url: 'https://www.dar.org/sites/default/files/smithsonian-report/67%20Sixty-Seventh%20DAR%20Report%201963-1964.pdf#page=103' },
        { label: 'DAR Patriot Index — Isaiah Warren (NC Revolutionary Soldier)', url: 'https://services.dar.org/' },
        { label: 'Find a Grave — Sampson County, NC (Isaiah Warren I)', url: 'https://www.findagrave.com/' }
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
      status: 'verified',
      tagline: 'Sampson County decedent (d. Apr. 4, 1803, age 60) whose 1821 estate settlement names heir Josiah Underwood',
      summary:
        'Recorded in the 1937 Salemburg Underwood Cemetery survey as dying April 4, 1803, age 60, with wife Sarah (d. May 1849) and daughter Eleanor. His February Term 1821 Sampson County estate committee settlement (with executors Nathaniel Thornton and Thomas Thornton — brothers of wife Sarah!) explicitly names Josiah Underwood among his equal heirs ($7.12½ receipt dated March 9, 1811), proving the Thomas-to-Josiah parent link.',
      tidbits: [
        {
          title: 'Feb. Term / May 19, 1821 Estate Settlement Proves Heir Josiah Underwood & Thornton Executors',
          text: 'Appointed by Sampson County Court at February Term 1821 to settle Thomas Underwood’s estate with executors Nathaniel Thornton and Thomas Thornton, the committee (Ben Phillips, Rezin / R. Royal, Esq., and John Crumpler) reported on May 19, 1821 (enlarged reading of film 007392906 fr. 598–601) a $64.20 balance two years after executorship plus $61.63 in 16 years’ interest totaling $125.83, and listed equal $7.12½ voucher shares for Wm Jackson in right of wife Ann (Feb. 21, 1807; 94 cents yet due — refuting 1986 Warrick search-text OCR "$94.94" & 5-yr interval), Josiah Underwood (Mar. 9, 1811; fold crosses dollar digits, ends .56), John & David Underwood (Mar. 20, 1813; $3.36 interest each), Sarah Jackson ("daughter of said Dec’d," Feb. Term 1814; $3.78), Sampson Underwood (May 19, 1818; $5.46), Timothy Underwood (Mar. 16, 1817; $5.04), and Ellender Underwood & Charles Butler in right of wife Re[be]kah ($13.96+). Only Sarah Jackson is explicitly styled daughter here; do not merge Ann & Sarah or relabel either as Sarah Thornton.',
          confidence: 'verified'
        },
        {
          title: '1937 Salemburg Cemetery Survey Records 1803 Death at Age 60',
          text: 'Page 232 of the 1937 North Carolina Historical Records Survey of Underwood Cemetery (Salemburg, Sampson Co.) records Thomas Underwood (d. April 4, 1803, age 60), wife Sarah Underwood (d. May 1849), and daughter Eleanor (age 40).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-underwood-1821-nc-settlement.jpg',
          thumb: 'sources/thumbs/thomas-underwood-1821-nc-settlement.jpg',
          title: 'Estate Settlement of Thomas Underwood Dec’d (Names Heir Josiah Underwood) — Feb. Term 1821 Sampson County',
          year: 1821,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Thomas Underwood, Committee Settlement, Feb. Term 1821 (Ancestry)',
          notes: 'Committee settling estate with executors Nathaniel Thornton & Thomas Thornton records equal $7.12½ shares including Josiah Underwood (receipt dated Mar. 9, 1811) and daughter Sarah Jackson.'
        },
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
        'May 19, 1821 Sampson estate committee settlement (enlarged reading of 007392906 fr. 598–601 — Ben Phillips, R. Royal & John Crumpler; $64.20 two-year balance + $61.63 16-year interest = $125.83; Wm Jackson 94 cents due refuting 1986 Warrick OCR "$94.94" & 5-yr interval; John & David Mar. 20, 1813; only Sarah Jackson explicitly styled daughter — do not merge Ann & Sarah or relabel either as Sarah Thornton; committee words, no recipient autographs) lists Josiah Underwood among Thomas’s equal heirs while linking executors directly to brothers Nathaniel & Thomas Thornton; Johnston County Marriage Bonds typescript p. 219 (Ancestry 60548/42091_334873-00228) abstracts a March 10, 1783 bond for "Underwood, Thomas | Sarah Thornton | 10 Mar. 1783 | J(ohn) Whitley" (supplies bond date and bondsman only — no original signatures, solemnization date, residence, or parents; seek original loose bond and bridge independently to the Sampson estate). VIRGINIA NAMESAKE COMPARISON LEADS (cited only — DO NOT credit to the Sampson County decedent!): (1) NARA M804 r570 S.9180 (Stephen Clarke, Grayson/Goochland, VA, 1832/1833 declarations, NAID 54237531 pp. 4–12): recalls three months in 1781 substituting for a Virginia Thomas Underwood — unresolved identity, NO proof Sampson Thomas served; (2) NARA M804 r1511 W.8077 (Mathew Lacy, Goochland, VA, June 27, 1838 John Bradshaw affidavit, NAID 196138262 pp. 28–29): recalls shooting a bull purchased from a Goochland Thomas Underwood for army beef — no date, signature, or NC link; (3) Jan. 4, 1790 Goochland letter from a Virginia Thomas Underwood to Col. Charles M. Thruston (John Norton & Sons Papers, MS1936.3.2059, Rockefeller Library) contemplating moving to Kentucky while our Sampson Thomas was already enumerated in the 1790 Sampson census — handwriting/namesake comparison ONLY (likewise exclude 1828 John Scott S.38354 Richmond witness postdating 1803 death). Virginia origin and Revolutionary service remain unproved.',
      nextLookups: [
        'Seek the 1805 account, original 1811/1813 settlement vouchers/receipts, Sampson County Court Minutes (1820–30) for the May 1821 return & Feb. 1829 Averett/Everett Thornton guardianship of Sampson Underwood’s children, Sampson Deed Books 13 p. 74 (plus reported July 10, 1846 Bearskin sale to John Underwood), 18 p. 11, 23 p. 357 & 27 p. 94, the original loose March 10, 1783 Johnston County marriage bond (bondsman John Whitley), and Goochland public service claims/tax lists before linking any Virginia record.'
      ],
      sources: [
        { label: 'Johnston County, NC Marriage Bonds Typescript p. 219 — Thomas Underwood & Sarah Thornton (Mar. 10, 1783, Bondsman J(ohn) Whitley, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_334873-00228' },
        { label: 'Sampson County Estate Papers — Thomas Underwood Settlement Order (Feb. Term 1821, fr. 598, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392906_00598' },
        { label: 'Sampson County Estate Papers — Thomas Underwood May 19, 1821 Committee Report & Voucher Figures Reading (fr. 600, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392906_00600' },
        { label: 'FamilySearch — Underwood Cemetery 1937 NC Historical Records Survey (ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QHV-13RK-Y35H' },
        { label: 'NARA M804 Roll 570, S.9180 — Stephen Clarke 1832/33 Declarations (Goochland VA Thomas Underwood Comparison Lead Only, NAID 54237531)', url: 'https://catalog.archives.gov/id/54237531?objectPage=11' },
        { label: 'NARA M804 Roll 1511, W.8077 — Mathew Lacy File, John Bradshaw 1838 Affidavit (Goochland VA Comparison Lead Only, NAID 196138262)', url: 'https://catalog.archives.gov/id/196138262?objectPage=28' },
        { label: 'John Norton & Sons Papers MS1936.3.2059 — Jan. 4, 1790 Goochland Letter of Virginia Namesake Thomas Underwood (Comparison Only, Rockefeller Library)', url: 'https://rocklibnorton.omeka.net/items/show/2059' },
        { label: 'Oscar M. Bizzell, Revolutionary War Records of Duplin–Sampson Counties, NC', url: 'https://www.ncgenweb.us/sampson/' }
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
      status: 'verified',
      tagline: 'Named "my beloved Daughter Sally Underwood" in Thomas Thornton Sr.’s 1801 will & "Sarah Underwood" in 1807 division',
      summary:
        'Directly named "my beloved Daughter Sally Underwood" (receiving a fifth of stock cattle alongside sister Zilphah Lee and brothers Benjamin, Nathaniel, and Thomas) in Thomas Thornton Senior’s signed 1801 Sampson County will (probable Nov. 19, 1801, film 007640081 fr. 596–598 — no husband named), and awarded an equal one-fourth share (£38.5.0) as "Sarah Underwood" in the May 4, 1807 Sampson County committee distribution of Thomas Thornton’s estate alongside brothers Nathaniel and Thomas Thornton (executors of Thomas Underwood’s estate). A March 10, 1783 Johnston County marriage bond abstract pairs Thomas Underwood and Sarah Thornton (bondsman J(ohn) Whitley; no original signatures or ceremony date). Recorded dying May 1849 in the 1937 Underwood Cemetery survey.',
      tidbits: [
        {
          title: 'Thomas Thornton Sr.’s 1801 Signed Will ("Daughter Sally Underwood") & May 4, 1807 Distribution',
          text: 'Thomas Thornton Senior’s original Sampson County will (dated 1801, probable Nov. 19; film 007640081 fr. 596–598, signed "Thos Thornton" beside seal) explicitly bequeaths a fifth of his stock cattle "to my beloved Daughter Sally Underwood," alongside sons Benjamin, Nathaniel, and Thomas, daughter Zilphah Lee, and apparent daughter Joanna Royal (no husband or children named for Sally). Certified May 4, 1807 by Joab Blackman, Alexr. Fleming, and Josiah Blackman, the Sampson County distribution divides £153.0.0 equally four ways (£38.5.0 each) among Nathl. Thornton, Thos. Thornton, Sarah Underwood, and Wm. Lee & wife Zilpah (after Benjamin relinquished his claim) — confirming Sally = Sarah and tying seamlessly to Nathaniel & Thomas Thornton as executors of Thomas Underwood’s estate.',
          confidence: 'verified'
        },
        {
          title: '1783 Johnston Marriage Bond Abstract & Provisional 1847/1849 Sarah Underwood Will Lead',
          text: 'Johnston County Marriage Bonds typescript p. 219 (Ancestry 60548/42091_334873-00228) lists "Underwood, Thomas | Sarah Thornton | 10 Mar. 1783 | J(ohn) Whitley" (abstract only — no original signatures, ceremony date, residence, or parents). Separately, a Sampson County will by mark of Sarah Underwood (dated July 30, 1847, proved May Term 1849 — died since last term; film 007640081 fr. 805–808, 810, witness Jacob Underwood) names "my trustworthy & beloved Son David Underwood" as executor and trustee (with wife [Patsy?]) for David’s five daughters (Sarah Ann, Margaret Ann, Eliza Ann, Mary Ann, Sabry Susan [?]), enslaving [Betsey?] & child Easter and giving residue beyond prior gifts — NO maiden name, husband, or age stated and Josiah omitted; keep connection to Sally Thornton strictly provisional!',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-thornton-1807-nc-distribution.jpg',
          thumb: 'sources/thumbs/thomas-thornton-1807-nc-distribution.jpg',
          title: 'Estate Distribution of Thomas Thornton Dec’d (Names Sarah Underwood) — May 4, 1807 Sampson County',
          year: 1807,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Thomas Thornton, Committee Distribution, May 4, 1807 (Ancestry)',
          notes: 'Awards equal £38.5.0 shares agreeable to Thomas Thornton’s will to Nathl. Thornton, Thos. Thornton, Sarah Underwood, and Wm. Lee & wife Zilpah (Benjamin Thornton relinquishing his claim).'
        },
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
        'Thomas Thornton Senior’s signed 1801 Sampson County will (film 007640081 fr. 596–598: "my beloved Daughter Sally Underwood," no husband named) and the May 4, 1807 distribution ("Sarah Underwood") directly prove her Thornton parentage, bridging to executors Nathaniel & Thomas Thornton in Thomas Underwood’s 1821 settlement; Johnston County Marriage Bonds typescript p. 219 (Mar. 10, 1783, bondsman J(ohn) Whitley) supplies a bond-abstract date without original signatures or ceremony date. Sarah’s maternity of Josiah remains candidate-parent. Unresolved local Sampson Sarah Underwood & 1840–50 household tests (cited only, not archived as scans): (1) Sarah Underwood’s will by mark dated July 30, 1847, proved May Term 1849 (film 007640081 fr. 805–808, 810, witness Jacob Underwood) names son & executor David Underwood and David’s five daughters (Sarah Ann, Margaret Ann, Eliza Ann, Mary Ann, Sabry Susan [?]; Josiah absent), with NO maiden name, husband, or age stated — compare 1840 Sampson p. 48 (M704 r371 p. 99, 7th row between Royal(l) & Jas Highsmith: David Underwood 40–49, **2 females <5 & 3 females 5–9** matching the exact 1850 ages 2/4/6/7/8 of those five girls, adult females 20–29 & 30–39 [Sabra 50 outside if exact], and **NO female aged 70–79 or 80–89**; meanwhile full-res 1840 p. 18 frame n38 immediately after Josiah lists an ambiguous Underwood head with male 20–29 & female 70–79 fitting c. 1767 rather than ~90 in 1845 — neither identified by proximity!) and 1850 Northern Division family 254 (M432 r644 p. 298: David Underwood 57, Sabra 50, Sarah 18, Margaret 17, Eliza 16, Mary 14, Sabra 12 — distinct from younger David ~20s in John & Jane Underwood’s family 174 on p. 286 — still proves neither that the 1847 testatrix was Sarah Thornton nor that this David was the 1845 JP!); (2) NARA M804 roll 2106, W.6108 William Ryall/Royal pension file (NAID 196558421 p. 48): ~Apr. 24, 1845 joint affidavit by mark before David Underwood JP of "Sarah Underwood, aged about ninety years" (~1755 birth — conflicts sharply with proposed c. 1767 birth / ~78 in 1845!) and Rezin Royal (64) — states neither husband nor kinship; retain age conflict and possibility of another Sarah Underwood.',
      nextLookups: [
        'Check 1840 p. 18 against the county copy/second film for the ambiguous Underwood given name next to Josiah, re-examine film 007640081 fr. 806–807 (comparing wife’s name against 1850 family 254 Sabra, 50), locate the original loose March 10, 1783 Johnston County marriage bond, check Sampson Deeds 13 p. 74, 18 p. 11, 23 p. 357 & 27 p. 94, and check earlier Sampson court records to reconcile the 1845 "about ninety" age estimate.'
      ],
      sources: [
        { label: 'Johnston County, NC Marriage Bonds Typescript p. 219 — Thomas Underwood & Sarah Thornton (Mar. 10, 1783, Bondsman J(ohn) Whitley, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_334873-00228' },
        { label: 'Sampson County Original Wills — Thomas Thornton Senior (1801 Will Naming "Daughter Sally Underwood", film 007640081 fr. 597, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00597' },
        { label: 'Sampson County Estate Papers — Thomas Thornton Distribution (May 4, 1807, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392905_01667' },
        { label: '1840 U.S. Census — Sampson County, NC, p. 48 (David Underwood Household: 5 Girls <10, No Female 70–89 — 1847 Will Test Lead, NARA M704 r371)', url: 'https://archive.org/download/populationsc18400371unit/populationsc18400371unit.pdf#page=99' },
        { label: 'Sampson County Original Wills — Sarah Underwood Will by Mark (July 30, 1847 / May 1849 — Provisional Identity Lead Only, fr. 808, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00808' },
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC, p. 298 (Family 254 David & Sabra Underwood + 5 Daughters — 1847 Will Comparison Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/populationschedu0644unix.pdf#page=298' },
        { label: '1850 U.S. Census — Northern Division, Sampson Co., NC, p. 286 (Family 174 John Underwood & Younger David — Disambiguation Lead, Internet Archive)', url: 'https://archive.org/download/populationschedu0644unix/populationschedu0644unix.pdf#page=286' },
        { label: 'NARA M804 Roll 2106, W.6108 — William Ryall/Royal Pension File (Apr. 1845 Sarah Underwood "About Ninety" & Rezin Royal Affidavit — Unresolved Identity Lead, NAID 196558421 p. 48)', url: 'https://catalog.archives.gov/id/196558421?objectPage=48' },
        { label: 'FamilySearch — Underwood Cemetery 1937 NC Historical Records Survey (ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QHV-13RK-Y35H' },
        { label: 'FamilySearch — Sampson County Court Minutes (Thomas Thornton Probate, Aug. 1806 ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSK7-TS1X-F' }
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
      tagline: 'New Hanover testator (loose signed 1773 will, Apr. 1774 proof, July & Oct. 1774 inventories) & 1743 Craven deed husband of Rebeckah Lofton',
      summary:
        'A December 19, 1743 Craven County deed of gift (Book 2, p. 392, proved Dec. 22, 1743) names planter "John Herring" of Craven County as husband of Cornelius Lofton’s dearly beloved daughter "Rebeckah Herring." Thirty years later, planter John Herring of New Hanover County executed his loose signed original will on October 23, 1773 (film 007640033 fr. 884–885; proved on witness Petti[c]rew Moore’s oath at April Court 1774 fr. 886), naming wife Rebecca (lifetime maintenance & estate-division deferral), sons Richard and sole executor John, and daughters Sarah Treadwell and Martha Hawes. Executor John returned inventories at July Court 1774 (film 007686769 fr. 1831–1832) and October Court 1774 (fr. 1833–1835, heading styling deceased "John Herring Senr Decd" — a local father/son distinction that cannot settle who appeared as "Junior" in earlier Bertie/Craven records or bridge the 1743 Craven and 1773 New Hanover couples).',
      tidbits: [
        {
          title: 'Loose Signed Oct. 23, 1773 Original Will & Book C pp. 143–144 Register Copy (Resolving Folded Name "Rose" & Witness Duff)',
          text: 'Direct inspection of BOTH the loose original manuscript (film 004755397 fr. 575–577 & 007640033 fr. 884–886) and its clerk’s recorded copy in New Hanover Will Book C pp. 143–144 (film 004755399 fr. 169–170; recorded per inverted Sept. Term 1845 court order on the verso) sharpens key readings: the loose original carries John Herring’s flourished signature beside a circular seal (NO Junior suffix; body penman unattributed) and three distinct witness subscriptions ("Petticrew Moore", "Thomas [D]uff", "Niclas Richards"), proved April Court 1774 (leave the abbreviated clerk signature on fr. 577 open; Book C p. 144 expands it as "John London" and standardizes witnesses to "Pettigrew Moore, Thomas Duff, Nicholas Richards"). Crucially, Book C p. 143 fills in the horizontal fold in son John’s bequest as "one wench named Rose and all her increase forever, also three negro boys named Isaac, Ben and Jack" (use "Rose" as the register reading with qualification; distinguish Jack paddy bequeathed to Martha Hawes from Jack, and do NOT equate Rose with any later-will namesake). Both forms defer estate division during Rebecca’s natural life only as a survivorship contingency — supplying no death date, signature, maternity, or maiden name for Rebecca.',
          confidence: 'verified'
        },
        {
          title: 'July & October 1774 New Hanover Executor Inventories (film 007686769 fr. 1831–1835)',
          text: 'Two 1774 New Hanover estate returns signed and sworn by executor John Herring (Ancestry rec. 2456520; NO signature attributed to the deceased) detail the estate: (1) July Court 1774 first inventory (fr. 1831–1832 — note Ancestry’s search index misdates this as "July 1776" and opens on fr. 1830, the end of an 1852 James Herring file) lists 6 unnamed enslaved people (matching the will’s count of six), 50 cattle, 30+ hogs, 2 mares & 1 horse, 6 feather beds, pewter, desk, 2 chests, 11 sheep, cart, canoe, flat, tools, guns, and hand mill; (2) October 6, 1774 schedule returned at October Court 1774 (fr. 1833–1835, overlapping fold comprising one table) styles deceased "John Herring Senr Decd" and lists 6 unnamed enslaved people, 6 beds/furniture, ~60 cattle, ~70 hogs, 5 bedsteads, 2 chests, desk, 2 tables, 9 chairs, boat, flat, cart, tools, 11 sheep, linen wheel, looking glass, and traps (do NOT add the July and October counts together; neither names Rebecca or proves distribution, and fr. 1836 begins an unrelated 1789 Elizabeth Herring bond). Calling him "Senr" locally beside executor-son John cannot establish which man appeared as Junior in earlier Bertie/Craven records or equate him with the 1763 St. James parish John Herring.',
          confidence: 'verified'
        },
        {
          title: 'Dec. 19, 1743 Craven County Deed of Gift (Cornelius Lofton to Daughter Rebeckah Herring)',
          text: 'Craven County Deed Book 2, p. 392 (Dec. 19, 1743, proved Dec. 22, 1743) records Cornelius Lofton’s gift of enslaved girl Dido to his dearly beloved daughter Rebeckah Herring, wife of planter John Herring. Neither the 1743 Craven deed nor the 1773 New Hanover will bridges the two couples directly, and the conflicting 1768 Loftin estate account payment still requires reconciliation.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/cornelius-loftin-1743-nc-deed.jpg',
          thumb: 'sources/thumbs/cornelius-loftin-1743-nc-deed.jpg',
          title: 'Cornelius Lofton Deed of Gift to Daughter Rebeckah Herring (Wife of John Herring) — Dec. 19, 1743 Craven County',
          year: 1743,
          type: 'deed',
          citation: 'Craven County, NC Deed Book 2, p. 392 — Dec. 19, 1743, proved Dec. 22, 1743 (UNCG People Not Property NC.CRA.2.392.1)',
          notes: 'Explicitly calls Rebeckah Herring the "dearly beloved daughter" of Cornelius Lofton and "wife of John Herring" of Craven County; carries no "Jr." suffix and no direct bridge to the 1773 New Hanover will.'
        },
        {
          file: 'sources/john-herring-1773-original-will.jpg',
          thumb: 'sources/thumbs/john-herring-1773-original-will.jpg',
          title: 'John Herring Loose Signed Original Will (Circular Seal & Three Witnesses) — Oct. 23, 1773 New Hanover County',
          year: 1773,
          type: 'probate',
          citation: 'New Hanover County, NC Loose Original Wills — John Herring, Oct. 23, 1773, film 004755397 fr. 575–577 (fr. 576 shown; Ancestry 9061)',
          notes: 'Original manuscript bearing flourished autograph "John Herring" beside circular seal (NO Junior suffix) and three distinct witness hands ("Petticrew Moore", "Thomas [D]uff", "Niclas Richards"); verso fr. 577 records April Court 1774 proof and inverted Sept. Term 1845 Book C p. 143 recording note.'
        },
        {
          file: 'sources/john-herring-1773-nc-will.jpg',
          thumb: 'sources/thumbs/john-herring-1773-nc-will.jpg',
          title: 'John Herring — Oct. 23, 1773 / April 1774 Last Will & Testament (New Hanover Co., NC)',
          year: 1774,
          type: 'probate',
          citation: 'North Carolina, Wills and Probate Records — New Hanover County (Oct. 23, 1773 / Apr. 1774, FamilySearch)',
          notes: 'Typed copy of the loose signed Oct. 23, 1773 original will (films 004755397 fr. 575–577 & 007640033 fr. 884–886, recorded Book C pp. 143–144 on 004755399 fr. 169–170); signature bears no Junior suffix, and son John qualified as sole executor.'
        }
      ],
      chartNotes:
        'Neither the 1743 Craven deed nor the loose signed Oct. 23, 1773 New Hanover original will (films 004755397 fr. 575–577 & 007640033 fr. 884–886) or its Sept. 1845 Will Book C pp. 143–144 register copy (film 004755399 fr. 169–170 — resolving folded enslaved woman’s name as "Rose" [qualified register reading], witnesses Pettigrew Moore, Thomas Duff & Nicholas Richards, and clerk John London [leave abbreviated original clerk hand on fr. 577 open]) carries a "Jr." suffix or proves the 1743 Craven and 1773 New Hanover couples are identical (reconcile the 1768 Loftin estate account payment first). Executor John’s Oct. 6, 1774 inventory locally styles deceased "John Herring Senr Decd", compatible with father/executor-son in New Hanover without settling earlier Bertie/Craven Junior appearances. Ancestry rec. 2456520 misdates July 1774 inventory as July 1776; EXCLUDE unrelated 1789 Elizabeth Herring bond (fr. 1836), 1794 administration, and the May 1796 / 1798 "John Herring Senior" estate inventory hosted on smithharper.org (different namesake — do not assign to the 1773 testator or his father!). UNRESOLVED COLONIAL CAROLINA LEADS & NAMESAKE CONTROLS (cite-only; DO NOT transfer to the 1773 New Hanover testator without direct generational linkage): (1) Grimes (1910) p. 362 abstracts John Stewart’s Oct. 13, 1741 / June 22, 1742 Craven will witnessed by "Jno. Herring" & Richard Byrd (next Stewart is a different Bertie decedent; State Digital item #6086 returned 403 — no signature viewed) while p. 349 Roger Snell’s 1758 Duplin will names a separate daughter Rebecca Herring & son-in-law Abraham Herring (do NOT merge with Cornelius Lofton’s daughter!); (2) Colonial Records IV–V & Cheney pp. 44–45 show Johnston Assemblyman "John Herring" (Mar. 5, 1746/7 levy motion; Mar. 30, 1749 New Hanover division-bill committee; Oct. 2, 1749 law revision; Sept. 30 & Oct. 2, 1751 House readings of Johnston road & Contentney bridge bills [State Records XXIII pp. 367–368 & 1773 Revisal pp. 140–141 preserve Ch. XI’s John vs. Samuel Peacock naming conflict without naming any Herring]; Mar. 29, 1753 absence messenger order confirming Johnston district; Oct. 23, 1756 unsuffixed Johnston justice list — contrast explicit Senior on 1746 Johnston vestry & 1750 Johnston commission, proving neither continuous service, custody, nor identity with the 1773 testator); (3) Rev. Hugh McAden’s March 1756 itinerary condensation (CR V pp. 1193, 1209–1211; original journal lost) moves from Joshua Herring ~12 miles to an unnamed "Mr. Herring’s Senior" (no given name, kinship, or direct quote — do NOT assign residence/sermon to the testator); (4) June 1750 Johnston quit rent S.S. .751 derivative lists ("John Herrin", 225 ac, Apr. 13, 1749 rent ref., blank patent date) cannot distinguish John Herring households. Secondary archival retrieval pointer ONLY in Herring Highlights II pp. 49 & 84 (NO original verified): reports a Jan. 1, 1753 promissory note naming John Jr., Simon, Benjamin & Joshua as sons of John (reportedly found Oct. 13, 1983 at NC State Archives by Horace Fussell Jr. & Leon Sikes; seek Dallas Herring’s Oct. 14, 1983 memo in Pender Library keeping John & John Senior folders distinct — no call number, payee, signature, or proof linking to the 1773 testator). Virginia origin remains provisional; probate bounds death between Oct. 23, 1773 and Apr. 1774.',
      nextLookups: [
        'Obtain Dallas Herring’s Oct. 14, 1983 memorandum in Pender County Public Library’s W. Dallas Herring Collection (checking John & John Senior folders separately for any call number/photocopy of the reported 1753 note), inspect September 1845 New Hanover minutes for the Book C recording order, compare April 1774 court minute clerk signatures (John vs. Wm London), and search deeds/dower releases witnessed by Moore, Duff & Richards plus post-widowhood partitions/releases and the 1768 Loftin account before equating the 1743 Craven and 1773 New Hanover couples.',
        'Inspect Secretary of State original will #6086 (John Stewart, Craven, Oct. 13, 1741) to examine Jno. Herring’s witness subscription beside Richard Byrd, check Johnston election returns / signed test rolls / 1751 enrolled road & bridge bill files (and reconcile Ch. XI John vs. Samuel Peacock), and verify original S.S. .751 June 1750 Johnston quit rent list in Raleigh before attributing any Johnston legislative, justice, or quit-rent entries.'
      ],
      sources: [
        { label: 'UNCG Digital Library on American Slavery — Craven Deed Book 2, p. 392 (Dec. 19, 1743)', url: 'https://dlas.uncg.edu/deeds/deed/NC.CRA.2.392.1/' },
        { label: 'New Hanover County Loose Original Will — John Herring (Oct. 23, 1773 / Apr. 1774 Proof, film 004755397 fr. 575–577, Ancestry 9061)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/004755397_00575' },
        { label: 'New Hanover County Will Book C pp. 143–144 — John Herring Recorded Will & Proof (Reads "Rose", Thomas Duff & John London, film 004755399 fr. 169–170, Ancestry 9061)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/004755399_00169' },
        { label: 'New Hanover County Original Loose Will — John Herring (Oct. 23, 1773, film 007640033 fr. 884–885, Ancestry 9061 rec. 998163)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640033_00885' },
        { label: 'New Hanover County Will Proof & Executor Qualification — Petti[c]rew Moore Oath & Book C p. 143 Note (Apr. Court 1774, film 007640033 fr. 886, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640033_00886' },
        { label: 'New Hanover County Estate Papers — John Herring First Inventory by Executor John Herring (July Court 1774 [indexed July 1776], film 007686769 fr. 1831–1832, Ancestry 9061 rec. 2456520)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007686769_01831' },
        { label: 'New Hanover County Estate Papers — "John Herring Senr Decd" Second Inventory by Executor John Herring (Oct. 6 / Oct. Court 1774, film 007686769 fr. 1833–1835, Ancestry 9061 rec. 2456520)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007686769_01833' },
        { label: 'J. Bryan Grimes, Abstract of North Carolina Wills (1910), pp. 349 & 362 — 1741 Craven John Stewart Will Witness "Jno. Herring" & 1758 Duplin Roger Snell Namesake Control (Index Only)', url: 'https://archive.org/download/abstractofnorthc01nort/abstractofnorthc01nort.pdf#page=374' },
        { label: 'Colonial Records of North Carolina IV (1886), pp. 855, 859–860, 984, 986, 1000, 1011 — Assembly Levy Motion, New Hanover Division Committee & Law Revision (Johnston Lead Only — Unresolved Identity)', url: 'https://archive.org/download/colonialrecordso04nort/colonialrecordso04nort.pdf#page=1016' },
        { label: 'Colonial Records of North Carolina IV (1886), pp. 1260, 1278–1279, 1281–1282 — Sept.–Oct. 1751 House Readings of Johnston Road & Contentney Creek Bridge Bills (Surname Only — Lead)', url: 'https://archive.org/download/colonialrecordso04nort/colonialrecordso04nort.pdf#page=1309' },
        { label: 'State Records of North Carolina XXIII, pp. 367–368 — 1751 Chs. X–XI Johnston Roads & Contentney Bridge Acts (Peacock Name Conflict; No Herring Named — Context Lead)', url: 'https://archive.org/download/cu31924032284139/cu31924032284139.pdf#page=371' },
        { label: 'A Complete Revisal of All the Acts of Assembly of NC (Newbern: James Davis, 1773), pp. 140–141 — 1751 Chs. X–XI Printing & John/Samuel Peacock Conflict (Context Lead)', url: 'https://www.carolana.com/NC/Education/A_Complete_Revisal_of_all_the_Acts_of_Assembly_of_the_Province_of_North_Carolina_1773.pdf#page=153' },
        { label: 'John L. Cheney Jr., North Carolina Government, 1585–1974, pp. 44–45 — Ninth Assembly Johnston Roster (John Herring & John Smith — District Index Only)', url: 'https://webservices.ncleg.gov/ViewDocSiteFile/56132#page=68' },
        { label: 'Colonial Records of North Carolina V, pp. 53–56 & 657 — Mar. 1753 Johnston Absence Messenger Order & Oct. 1756 Unsuffixed Johnston Justice List (Lead Only)', url: 'https://archive.org/download/colonialrecordso05nort/colonialrecordso05nort.pdf#page=124' },
        { label: 'Colonial Records of North Carolina V Appendix, pp. 1193 & 1209–1211 — Rev. Hugh McAden March 1756 Itinerary Condensation (Joshua Herring & Unnamed "Mr. Herring’s Senior" — Do Not Assign)', url: 'https://archive.org/download/colonialrecordso05nort/colonialrecordso05nort.pdf#page=1287' },
        { label: 'USGenWeb / Secretary of State Papers S.S. .751 — June 1750 Johnston County Quit Rent Derivative List ("John Herrin" — Index Only; Verify Original in Raleigh)', url: 'https://smithharper.org/wp-content/uploads/2011/04/johnstoncountync1750quitrent.pdf#page=1' },
        { label: 'Herring Highlights II (pp. 49–50, 84 — Archival Search Target Index Only: Reported 1753 Note & Oct. 1983 Dallas Herring Memo)', url: 'https://smithharper.org/wp-content/uploads/2023/07/A-Herring-Highlights-II-All-p1-120.pdf#page=21' },
        { label: 'FamilySearch — John Herring Last Will & Testament (Oct. 23, 1773 / Apr. 1774, ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QHJ-1QMB-X99M' },
        { label: 'North Carolina State Archives — New Hanover County Wills (1773/1774)', url: 'https://archives.ncdcr.gov/' }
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
      tagline: 'Daughter "Rebeckah Herring, wife of John Herring" in Cornelius Lofton’s 1743 Craven deed & wife in 1773 will',
      summary:
        'Explicitly identified in Craven County Deed Book 2, p. 392 (December 19, 1743, proved Dec. 22, 1743) as "my dearly beloved daughter Rebeckah Herring wife of John Herring," receiving an enslaved girl named Dido from planter Cornelius Lofton. Named "my Dearly Beloved Wife Rebecca Herring" in John Herring’s loose signed October 23, 1773 New Hanover County will (film 007640033 fr. 884–885), granting her lifetime maintenance and barring estate division during her natural life if she survives him — though the loose original carries no signature of Rebecca, names neither her parents nor her as mother of his children, supplies NO actual death date for her, and leaves both the 1743 Craven bridge and the conflicting 1768 Loftin estate payment unresolved.',
      tidbits: [
        {
          title: 'Dec. 19, 1743 Craven County Deed Directly Proves Lofton Parentage for Rebeckah Herring',
          text: 'Recorded in Craven County Deed Book 2, p. 392 (witnessed by John Vernam and Wm. Nunn; proved Dec. 22, 1743 before Clerk N. Routledge), Cornelius Lofton’s deed of gift names "my dearly beloved daughter Rebeckah Herring wife of John Herring" — proving maiden surname Lofton/Loftin for the Craven couple while leaving her explicit link to the 1773 New Hanover will and maternity of Richard provisional.',
          confidence: 'verified'
        },
        {
          title: 'Loose Signed Oct. 23, 1773 New Hanover Will — Lifetime Restriction & No Proven Death Date',
          text: 'The loose original manuscript of John Herring’s will (film 007640033 fr. 884–885, proved Apr. Court 1774 fr. 886) bequeaths to "my Dearly Beloved Wife Rebecca Herring her Living and Maintainance off my Estate During her Lifetime" and directs that "no part or Percel of my Estate Shall Be Broke in upon or devided" during her natural lifetime "if it Pleaseth God that She Should live Longer than I, and at her Death and not till then." This wording states a survivorship contingency only — it supplies NO actual death date for Rebecca (so "c. 1778" awaits proof of post-death division), carries no signature of Rebecca, does not name Rebecca’s parents or identify her as mother of Richard or the other children, and does not clearly establish Dido’s presence or absence (a fold crosses one enslaved woman’s name). Neither the July nor October 1774 New Hanover estate inventories mention Rebecca.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/cornelius-loftin-1743-nc-deed.jpg',
          thumb: 'sources/thumbs/cornelius-loftin-1743-nc-deed.jpg',
          title: 'Cornelius Lofton Deed of Gift to Daughter Rebeckah Herring (Wife of John Herring) — Dec. 19, 1743 Craven County',
          year: 1743,
          type: 'deed',
          citation: 'Craven County, NC Deed Book 2, p. 392 — Dec. 19, 1743, proved Dec. 22, 1743 (UNCG People Not Property NC.CRA.2.392.1)',
          notes: 'Explicitly calls Rebeckah Herring the "dearly beloved daughter" of Cornelius Lofton and "wife of John Herring" of Craven County; carries no "Jr." suffix and no direct bridge to the 1773 New Hanover will.'
        },
        {
          file: 'sources/john-herring-1773-nc-will.jpg',
          thumb: 'sources/thumbs/john-herring-1773-nc-will.jpg',
          title: 'John Herring — Oct. 23, 1773 / April 1774 Last Will & Testament (New Hanover Co., NC)',
          year: 1774,
          type: 'probate',
          citation: 'North Carolina, Wills and Probate Records — New Hanover County (Oct. 23, 1773 / Apr. 1774, FamilySearch)',
          notes: 'Typed copy of the loose signed Oct. 23, 1773 original will (Ancestry film 007640033 fr. 884–885); grants wife Rebecca lifetime maintenance and defers division if she survives, without naming her parents, proving maternity of the children, or giving a death date.'
        }
      ],
      chartNotes:
        'The Dec. 19, 1743 Craven deed directly proves Rebeckah Herring (wife of John Herring) was daughter of Cornelius Lofton. Both the loose signed Oct. 23, 1773 New Hanover original will (films 004755397 fr. 575–577 & 007640033 fr. 884–885) and its recorded Will Book C pp. 143–144 copy (film 004755399 fr. 169–170 — resolving the folded enslaved woman’s name as "Rose," still NOT Dido!) name wife Rebecca with a conditional estate-division restriction only (giving NO death date for her, no signature of Rebecca, no parental names, and no proof she bore Richard; neither 1774 inventory mentions her). NAMESAKE CONTROL: Grimes, Abstract of NC Wills (1910), p. 349 shows Roger Snell of Duplin (Oct. 27, 1758) also had a daughter "Rebecca Herring" alongside sons-in-law Abraham Herring & Michael King — making name-only merges unsafe (do NOT conflate Roger Snell’s daughter with Cornelius Lofton’s 1743 daughter or assume she proves the 1773 New Hanover wife’s maiden name). Reconciling the conflicting 1768 Loftin estate account payment against the 1743 Craven deed and locating post-death division records (before assigning 1778) remain open.',
      nextLookups: [
        'Reconcile the 1768 Loftin estate account payment with the Dec. 19, 1743 Craven deed, locate Roger Snell’s 1758 original Duplin will & spouse-naming deeds to keep the Snell Rebecca Herring cleanly separated, compare any Craven/Duplin/New Hanover dower releases (witnesses Moore, Duff, Richards; Duplin DB 2 p. 192; DB 3 pp. 3, 88, 94, 110, 193), and seek actual New Hanover estate-division records after Rebecca’s death before adopting the traditional c. 1778 date.'
      ],
      sources: [
        { label: 'UNCG Digital Library on American Slavery — Craven Deed Book 2, p. 392 (Dec. 19, 1743)', url: 'https://dlas.uncg.edu/deeds/deed/NC.CRA.2.392.1/' },
        { label: 'New Hanover County Loose Original Will — John Herring (Oct. 23, 1773 / Apr. 1774 Proof, film 004755397 fr. 575–577, Ancestry 9061)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/004755397_00575' },
        { label: 'New Hanover County Will Book C pp. 143–144 — John Herring Recorded Will & Proof (Reads "Rose", No Maiden Name/Death Date for Rebecca, film 004755399 fr. 169–170, Ancestry 9061)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/004755399_00169' },
        { label: 'New Hanover County Original Loose Will — John Herring (Oct. 23, 1773, film 007640033 fr. 884–885, Ancestry 9061 rec. 998163)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640033_00885' },
        { label: 'J. Bryan Grimes, Abstract of North Carolina Wills (1910), p. 349 — Oct. 27, 1758 Duplin Will of Roger Snell Naming Separate Daughter "Rebecca Herring" & Son-in-Law Abraham Herring (Namesake Control Index Only)', url: 'https://archive.org/download/abstractofnorthc01nort/abstractofnorthc01nort.pdf#page=374' },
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
      tagline: 'Sampson testator (signed 1801 will naming "Daughter Sally Underwood"; proved Aug. 1806 & divided May 1807)',
      summary:
        'Executed his signed Sampson County will as "Thomas Thornton Senr" in 1801 (probable Nov. 19, 1801, film 007640081 fr. 596–598, signed "Thos Thornton" beside seal), naming sons Benjamin (still & worm, shared use by brothers Nathaniel & Thomas), Nathaniel (co-executor with apparent Josiah Blackman), and Thomas, daughters "my beloved Daughter Sally Underwood" (fifth of stock cattle — no husband named) and Zilphah Lee, and apparent daughter Joanna Royal (10s). Probate minutes (August Term 1806) record Benjamin Thornton presenting his will; a February Term 1807 court order (film 007392905 fr. 1674) separately appointed Alexander Fleming Esqr, Joab Blackman, and Josiah Blackman as settlement committee (distinct from acting executor Nathaniel on the Aug. 22, 1806 sale & Nov. 12, 1806 inventory), and their May 4, 1807 settlement divides £153.0.0 equally among Nathaniel Thornton, Thomas Thornton, Sarah Underwood, and William Lee & wife Zilpah (Benjamin relinquishing his claim) — confirming Sally = Sarah. Later "Senior" appearances (including an Aug. 22, 1806 estate-sale buyer, 1809 grants, and the 1810 Sampson census p. 478) postdate his death and MUST NOT be conflated with him.',
      tidbits: [
        {
          title: 'Signed 1801 Original Will ("Daughter Sally Underwood") & May 4, 1807 Estate Distribution',
          text: 'Sampson County loose wills (film 007640081, fr. 596–598) preserve Thomas Thornton Senior’s signed 1801 will (probable Nov. 19; distinct signature "Thos Thornton" beside seal, witnesses apparent John Mackenzie, Nancy Lee & marked Thornton name; body draftsman unknown), leaving enslaved woman [Dinah?] and "one still and worm" to son Benjamin (with brothers Nathaniel & Thomas allowed to distil their own liquor), fifth shares of stock cattle to "my beloved Daughter Sally Underwood" and Zilphah Lee, and 10s to apparent daughter Joanna Royal (no husband named for Sally). Certified May 4, 1807 by Joab Blackman, Alexr. Fleming, and Josiah Blackman, the distribution awards £38.5.0 each to Nathl. Thornton, Thos. Thornton, Sarah Underwood, and Wm. Lee & wife Zilpah (Benjamin relinquishing his claim; John Rosser paid 10s) — tightly matching the 1801 family grouping and tying to Nathaniel & Thomas Thornton as executors of Thomas Underwood’s estate.',
          confidence: 'verified'
        },
        {
          title: 'Feb. 1807 Sampson Committee Order & Executor Papers (Suffix Shift Warning, film 007392905 fr. 1668–1676)',
          text: 'High-resolution review of the Sampson estate packet (film 007392905, fr. 1674, 1668, 1670, 1675–1676; no writing by the decedent) clarifies roles and suffixes: the February Term 1807 court order (fr. 1674, Clerk A. Holmes) separately appoints Alexander Fleming Esqr, Joab Blackman, and Josiah Blackman as committee to settle and divide the estate — clarifying the three bracketed signatures beneath the May 4, 1807 settlement (fr. 1668) and distinguishing both Blackmans from acting executor Nathaniel (who signs the Aug. 22, 1806 sale account as "Nathl Thornton senr Extr", fr. 1670, and endorses the Nov. 12, 1806 inventory of "Thomas Senr Deceased" / wrapper "Thos Thornton Senr", fr. 1675–1676, noting an unnamed enslaved woman willed to Benjamin). Crucially, the Aug. 22, 1806 sale’s first buyer line (two 3-year-old steers) appears to read "Thomas Thornton Senr" (distinct from the deceased testator!), whereas the Nov. 12 inventory’s notes receivable still show "Thomas Thornton Junr" / "Thos Thornton Junr" (possibly pre-sale notes, a younger Thomas shifting to Senior, or distinct men — suffixes alone prove neither continuity nor generation).',
          confidence: 'verified'
        },
        {
          title: '1803 NC Session Laws, Johnston Co. Mill Creek / Harrell Leads & 1810 / Grant-Index Exclusions',
          text: 'Additional public leads sharpen the separation of same-name Thorntons and Blackmans: (1) 1803 NC Session Laws Ch. LXXIII p. 43 appoints Nathaniel Thornton and Josiah Blackman on a 6-man Sampson–Johnston boundary commission (no Thomas named; survey completion unproved), while Ch. XCVIII pp. 51–52 (Sec. III) appoints "Thomas Thornton junior" to a 5-man Sampson battalion muster commission (no father/rank stated; distinct from Lisbon election in Secs. I–II & 1784 county building commission); (2) Johnston County abstracts note Mill Creek deeds (DB V-1 p. 137, May 22, 1779 / Nov. Ct. 1795, pairing witnesses Nathaniel & Thos. Thornton; DB T-1 p. 155, July 1, 1793, adjoining Thomas Thornton — neither gives a suffix) and Entry 61 of Elizabeth Ross’s Estate Vol. I p. 26 (combined Mar. 7 & 31, 1801 Edward Harrell sales listing Thomas Thornton Jr., Josiah Blackman, William Lee & Herod Thornton — no kinship/individual sale dates); (3) EXCLUSIONS: 1810 Sampson Census (M252 r42, stamped pp. 480 & 478) shows Joab & Josiah Blackman on p. 480 and probable "Thos Thornton Senr" & "Nathl Thornton Senr" near the foot of p. 478 — because the testator died by Aug. 1806, that 1810 Senior (like the 1815 tax list & 1833 Tart testimony) MUST NOT be assigned to him! Likewise, NC Land Grant index totals (Thornton, Thomas, Sr. 690a 1768–1809; Jr. 440a 1789–1794; plain 1762–1845; Blackman aggregates) run through 1809 and cannot all belong to the 1806 decedent without checking original warrants, surveys, and issue dates.',
          confidence: 'strong-lead'
        },
        {
          title: '1798 Blackman Deed ("Junior") & August 1806 Probate Minute',
          text: 'Sampson County records also preserve Joseph Blackman’s January 16, 1798 conveyance of 166 acres to "Thomas Thornton Junior" and the August Term 1806 court minute showing Benjamin Thornton presenting the will of "Thomas Thornton Dec’d" (because Thomas Thornton Senior names a son Thomas in his 1801 will, distinguishing father vs. son remains necessary on the 1784 county commission, 1798 deed, and later 1833 Tart testimony).',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/thomas-thornton-1807-nc-distribution.jpg',
          thumb: 'sources/thumbs/thomas-thornton-1807-nc-distribution.jpg',
          title: 'Estate Distribution of Thomas Thornton Dec’d (Names Sarah Underwood) — May 4, 1807 Sampson County',
          year: 1807,
          type: 'probate',
          citation: 'Sampson County, NC Estate Papers — Thomas Thornton, Committee Distribution, May 4, 1807 (Ancestry)',
          notes: 'Awards equal £38.5.0 shares agreeable to Thomas Thornton’s will to Nathl. Thornton, Thos. Thornton, Sarah Underwood, and Wm. Lee & wife Zilpah (Benjamin Thornton relinquishing his claim); Feb. Term 1807 order (fr. 1674) separately names Alexander Fleming Esqr, Joab Blackman & Josiah Blackman as committee vs. acting executor Nathaniel.'
        },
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
        'Thomas Thornton Senior’s signed 1801 Sampson County will (film 007640081 fr. 596–598: explicitly naming "my beloved Daughter Sally Underwood" without stating her husband, alongside Benjamin, Nathaniel, Thomas, Zilphah Lee, and apparent Joanna Royal) and the May 4, 1807 distribution ("Sarah Underwood"; ordered Feb. Term 1807 fr. 1674 appointing committee Alexr. Fleming, Joab Blackman & Josiah Blackman separately from acting executor Nathaniel, fr. 1668/1670/1675–1676) directly prove Sarah’s parentage without relying on ditto marks alone. SUFFIX & EXCLUSION WARNINGS: On the Aug. 22, 1806 estate sale (fr. 1670), a steer buyer already appears as "Thomas Thornton Senr" while the Nov. 12, 1806 inventory notes still read "Thomas Thornton Junr" (fr. 1675); in the 1810 Sampson census (M252 r42 p. 478), "Thos Thornton Senr" and "Nathl Thornton Senr" appear four years AFTER the testator’s death (MUST NOT be assigned to him, nor may 1815 tax / 1833 Tart records or post-1806 entries in the 1768–1809 NC Land Grant "Thomas, Sr." index without checking originals). ADDITIONAL NAMESAKE EXCLUSIONS & READING CONFLICTS (cite-only): (1) Orange County Regulators’ Advertisement No. 9 (Colonial Records VII pp. 733–735: "Thomas Thornton" p. 734 & "Tho. Thorntown" p. 735 on presumed-attached loose sheets, alongside David & Abra. Thornton) is a different county (Orange vs. Duplin/Sampson) with no autograph — EXCLUDE both from the Sampson biography; (2) June 25–27, 1750 Johnston quit rent S.S. .751 derivative transcriptions conflict between "Homes Thornton" (abbreviated name list p. 1, below Robert Taylor & above John Turner) and "Thomas Thornton" (extended transcriptions: 200 ac, Mark Philips, Oct. 9, 1747) — at ~1735 birth the atlas Thomas would have been only ~15, so DO NOT assign the 1750 tract without checking original S.S. .751 in Raleigh and testing the elder generation. EARLIER DUPLIN 1777 ESTATE LEADS (cited only — identity with 1801 Sampson testator PROVISIONAL; do NOT assign signatures yet!): Duplin County estate packet of "the late Thomas Thornton deceased" (film 005274771 fr. 47–54, Ancestry 9061 rec. 404576) preserves (a) July 16, 1777 inventory (fr. 47–50, apparent "Thos Thornton" signature) expressly naming "Thomas Thornton his Eldest Son and Administrator" and (b) faded estate accounts (fr. 51–54, headed "Thomas Thornton Junr in account with the estate of Thomas Thornton deceased," £190 entry, paper money, apparent "Thos Thornton" signature) — direct evidence of two Duplin men, requiring independent bridging to the 1801 Sampson testator. Context leads only: 1803 NC Acts ch. LXXIII p. 43 & ch. XCVIII pp. 51–52, Johnston Mill Creek deeds (1779 V-1 p. 137; 1793 T-1 p. 155), and 1801 Harrell estate sale.',
      nextLookups: [
        'Inspect Duplin County court minutes (July 1777), administrator bond/settlement, and Duplin deeds (007513438 fr. 401; 007513440 fr. 39) to test bridging the 1777 Duplin "eldest son / Junr" administrator to the 1801 Sampson testator, and check original June 1750 Johnston quit rent S.S. .751 in Raleigh (Taylor/Dees rows) to resolve "Homes" vs. "Thomas" Thornton and test elder-generation landholding separately from Mark Phillips’s later Duplin deed.',
        'Inspect the registered will-book copy of Thomas Thornton Senior’s 1801 testament, exact Aug. 1806 probate qualification/renunciation, full 1798 Joseph Blackman deed bounds, 1804 Sampson–Johnston boundary returns, original NC land grant warrants/surveys (1768–1809), and Johnston register images for T-1 p. 155 & V-1 p. 137.'
      ],
      sources: [
        { label: 'Duplin County Estate Papers — Thomas Thornton Inventory ("Eldest Son and Administrator", July 16, 1777, film 005274771 fr. 47–50 — Provisional Lead Only, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/005274771_00047' },
        { label: 'Duplin County Estate Papers — Thomas Thornton Junior Account With Estate of Thomas Thornton Dec’d (film 005274771 fr. 51–54 — Provisional Lead Only, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/005274771_00051' },
        { label: 'Sampson County Original Wills — Thomas Thornton Senior (1801 Will Naming "Daughter Sally Underwood", film 007640081 fr. 597, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00597' },
        { label: 'Sampson County Estate Papers — Thomas Thornton Distribution (May 4, 1807, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392905_01667' },
        { label: 'Sampson County Estate Papers — Feb. Term 1807 Committee Order (Joab & Josiah Blackman, Alexr. Fleming) & Executor Papers (film 007392905 fr. 1674, 1668, 1670, 1675–1676, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392905_01674' },
        { label: 'FamilySearch — Sampson County Court Minutes (Thomas Thornton Probate, Aug. 1806 ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSK7-TS1X-F' },
        { label: 'FamilySearch — Joseph Blackman to Thomas Thornton Jr. Deed (Jan. 16, 1798 ARK)', url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-L98P-FS4T' },
        { label: 'Laws of North Carolina (1803), Ch. LXXIII, p. 43 — Sampson–Johnston Boundary Commission (Nathaniel Thornton & Josiah Blackman; No Thomas Named — Lead)', url: 'https://ncleg.gov/Files/Library/sessionlaws/1801-1810/pubs_generalassembly_serial_sessionlaws1803.pdf#page=43' },
        { label: 'Laws of North Carolina (1803), Ch. XCVIII, pp. 51–52 — Sampson Battalion Muster Commission (Thomas Thornton junior — Lead)', url: 'https://ncleg.gov/Files/Library/sessionlaws/1801-1810/pubs_generalassembly_serial_sessionlaws1803.pdf#page=51' },
        { label: 'Bryan/Bryant Johnston County Deed Abstracts (1759–1825) — Mill Creek Deeds (1793 T-1 p. 155 & 1779 V-1 p. 137; No Suffix — Lead)', url: 'https://www.bmgen.com/document/pdf/Deeds_Abs_NC_Johnston_Bryan_Bryant_1759-1825.pdf#page=15' },
        { label: 'Elizabeth E. Ross, Record of Estates, Johnston County, Vol. I (1988), p. 26 — 1801 Edward Harrell Sale Buyers (Thomas Thornton Jr., Josiah Blackman, William Lee, Herod Thornton — Lead)', url: 'https://bmgen.com/document/pdf/Estates_NC_Johnston_1781_1807_Vol_I.pdf#page=26' },
        { label: 'Colonial Records of North Carolina VII, pp. 733–735 — Orange County Regulators’ Advertisement No. 9 ("Thomas Thornton" & Loose-Sheet "Tho. Thorntown" — Namesake Exclusion Only)', url: 'https://archive.org/download/colonialrecordso07nort/colonialrecordso07nort.pdf#page=782' },
        { label: 'USGenWeb / Secretary of State Papers S.S. .751 — June 1750 Johnston County Quit Rent Derivative List ("Homes" vs. "Thomas Thornton" Reading Conflict — Index Only; Do Not Assign)', url: 'https://smithharper.org/wp-content/uploads/2011/04/johnstoncountync1750quitrent.pdf#page=1' },
        { label: '1810 U.S. Census — Sampson County, NC (NARA M252 r42, stamped pp. 480 & 478: Joab/Josiah Blackman & Later "Thos Thornton Senr" — Exclusion Lead Only, Postdates 1806 Death)', url: 'https://archive.org/download/populationschedu0042unix/populationschedu0042unix.pdf' },
        { label: 'North Carolina Land Grant Images & Data — Master Name Index (Thornton & Blackman County/Suffix Aggregates, 1762–1845 — Index Caveat: Sr. Group Runs to 1809)', url: 'https://nclandgrants.com/ixall/?next1=1&topname=thornton%2C%20thom&botname=thornton%2C%20thom' },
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
      sourceUrl: 'https://www.fold3.com/file/35765526',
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
      sourceUrl: 'https://www.fold3.com/file/35765526',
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
      sourceUrl: 'https://www.fold3.com/file/35765526',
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
    },
    // =========================================================================
    // OVERNIGHT AUDITED PRIMARY SCANS (45 NEW SCANS)
    // =========================================================================
    'duncan-mcphail-1838-nc-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640078_01354',
      transcript: [
        '### ORIGINAL WILL OF DUNCAN McPHAIL • SAMPSON COUNTY, NC',
        'Date and docket: October 12, 1838; folder tab MacPHAIL, Duncan 1841 (Will Book 1, p. 237 locator)',
        'Testator signature: D. McPhail [seal] — father named Duncan McPhail only (no "Campbell" or initial "C.")',
        'Wife provision: Beloved wife [Phereby?] McPhail (bed and furniture; "lend" wording for enslaved Ben and [Nett? / Kete?]; no maiden name Warren here)',
        'Daughters named: Mary Herring (bed/furniture; Sam), Elizabeth Herring (bed/furniture; Hannah — no middle name "Ann"), Ann Eliza McPhail (Joe), and [Catherin?] McPhail ([Rebecca?])',
        'Sons named: Duncan C. McPhail (George, bay mare, desk, bed/furniture) and Isaiah McPhail (Tony and Strong, sorrel filly, and 342-acre home tract)',
        'Executors: Joseph Hering and son Duncan C. McPhail',
        'Witnesses: Daniel Maxwell and Thos. [A.?] Bullard',
        'Archival caveat: Distinguishes father Duncan McPhail from son Duncan C. McPhail; names two Herring daughters without stating a marriage to co-executor Joseph Hering or naming any child’s mother; body handwriting/authorship open (verify doubtful spellings against Will Book 1, p. 237)'
      ].join('\n')
    },
    'duncan-mcphail-1841-nc-probate.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640078_01354',
      transcript: [
        '### SAMPSON COUNTY COURT OF PLEAS & QUARTER SESSIONS • FEB. TERM 1841',
        'Instrument: Last Will and Testament of Duncan McPhail deceased (dated Oct. 12, 1838)',
        'Proof: Duly proved in open court by the oath of subscribing witness Daniel Maxwell and ordered recorded',
        'Clerk and locator: Thomas I. Faison, Clk (Will Book 1, p. 237 docket locator)',
        'Archival caveat: Proves Duncan McPhail died before February Term 1841 (refuting c. 1847 estimates); verify recorded copy in Will Book 1, p. 237 for doubtful spellings'
      ].join('\n')
    },
    'joseph-boon-herring-1863-cmsr-roll.jpg': {
      sourceUrl: 'https://www.fold3.com/file/35765526',
      transcript: [
        '### NARA CMSR • CO. F, 20TH REGIMENT N.C. INFANTRY (FORM 653)',
        'Soldier: J. B. Herring, Pvt., Co. F, 20 Reg’t North Carolina Infantry (State Troops)',
        'Roll period: Entrance into service to October 1st, 1863 [Roll dated: Not dated]',
        'Age and enlistment: Age 18, Volunteer (V.), entered May 9, 1861, County: Sampson',
        'Remarks: Wounded at Cold Harbor, Chancellorsville, wounded and captured at Gettysburg July, 1863',
        'Copyist: J. P. Stirewalt'
      ].join('\n')
    },
    'joseph-boon-herring-1865-elmira-register.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/1124/images/M598_65-0254',
      transcript: [
        '### ELMIRA, N.Y. PRISONER REGISTER NO. 2 • PAGE 206 (NARA M598 ROLL 65)',
        'Entry position: Fifth line from bottom (No. 7705 / 792, below J. H. Ezell)',
        'Name: Herrings, J. B.',
        'Rank and unit: Private, Co. F, 20th N.C.',
        'Capture: Near Spottsylvania, May 12th, 1864 [by ditto]',
        'Remarks: Released June 30, 1865 [compare separate June 23, 1865 Oath of Allegiance card]'
      ].join('\n')
    },
    'ralph-bryant-1937-wofford-bohemian.jpg': {
      sourceUrl: 'https://archive.org/details/bohemianyearbook2019woff/page/n39',
      transcript: [
        '### WOFFORD COLLEGE • THE BOHEMIAN (1937), SENIORS, PAGE THIRTY-SIX',
        'Subject entry: RALPH S. BRYANT, A.B., MARION, S. C. (bottom-right portrait labeled R. S. BRYANT)',
        'Societies: Sigma Upsilon, Beta Pi Theta, Delta Chi Alpha, International Relations Club',
        'Separate classmate on same page: EVANDER CULLEN BRYANT, A.B., MARION, S. C. (KΣK, Scabbard and Blade; bottom-left portrait labeled E. C. BRYANT)',
        '[Confirms Wofford Class of 1937 and cleanly separates Ralph S. Bryant from Marion classmate Evander Cullen Bryant.]'
      ].join('\n')
    },
    'ralph-bryant-1940-wwii-draft.jpg': {
      sourceUrl: 'https://www.fold3.com/file/647160063',
      transcript: [
        '### WWII DRAFT REGISTRATION CARD (D.S.S. FORM 1) • BALDWIN COUNTY, GA',
        'Serial and order: Serial 674, Order 360',
        'Name: Ralph Sherwood Bryant [handwritten W]',
        'Address: Vinson Hall, Milledgeville, Baldwin, Georgia [Tel: Milledgeville 346]',
        'Age and birth: Age 25; born Aug. 14, 1915, Huntington, Georgia; U.S.A. citizen',
        'Contact: Mrs. Lillie McMillan Bryant (Mother), Evans Street, Marion, Marion, So. Car.',
        'Employer: Georgia Military College, Greene Street, Milledgeville, Baldwin, Georgia',
        'Signature: Ralph S. Bryant [reverse dated Oct. 16, 1940, Local Board Baldwin County]'
      ].join('\n')
    },
    'ralph-bryant-1944-silver-star-card.jpg': {
      sourceUrl: 'https://www.armyaircorpsmuseum.org/nara-award-cards/pictures/4530002_169_0947.jpg',
      transcript: [
        '### SILVER STAR DECORATION • OFFICIAL USAAF AWARD CARD',
        'Recipient: BRYANT, RALPH S. (O-437192), Captain, Air Corps',
        'Authority: G.O. #453, Hq. 8th Air Force, June 12, 1944',
        'Notation: Posthumously',
        'Home of record: Marion, S.C.'
      ].join('\n')
    },
    'james-bryant-1916-sc-death-cert.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8741/images/VRDUSASC1821_088571-01335',
      transcript: [
        '### SOUTH CAROLINA CERTIFICATE OF DEATH • FILE NO. 32700',
        'Place of death: Town of Loris, Simpson Creek Twp., Horry County, S.C. (Reg. Dist. 2509, No. 17)',
        'Deceased: James Calvin Bryant, White male, widowed, Retired Merchant',
        'Birth and age: March 8, 1843, Marion Co., S.C.; age 73 yrs. 2 mos. 4 dys.',
        'Date of death: May 12, 1916 at 6 p.m.; cause: Pellagra (Dr. Huger Richardson, Loris)',
        'Father (Fields 10–11): Stephen Dennis Bryant, born Marion Co., S.C.',
        'Mother (Fields 12–13): Martha Price, born Marion Co., S.C.',
        'Informant and registrar: J. A. Bryant, Loris, S.C. (filed May 13, 1916)',
        'Burial: Green Sea Cemetery, May 13, 1916 (undertaker J. A. Bryant Co., Loris)',
        '[Directly reports parents of James Calvin Bryant; sibling parentage for Ferdinand must be evaluated independently.]'
      ].join('\n')
    },
    'stephen-bryant-1850-census.jpg': {
      sourceUrl: 'https://archive.org/download/populationschedu0856unix/page/n142.jpg',
      transcript: [
        '### 1850 U.S. CENSUS • MARION COUNTY, SOUTH CAROLINA',
        'Page and date: P. 139 / stamped 70, enumerated Oct. 4, 1850 by Cade Godbold',
        'Dwelling and family: 1038 / 1043, lines 1–6',
        'Head: Stephen D. Bryant, 32, M, Farmer, born Marion [S.C.]',
        'Household members: Martha 29 F, Sarah 6 F, James 4 M, Firdinand [Ferdinand] 3 M, Mary 2 F (all born Marion)',
        '[1850 schedule lacks relationship column, middle names for children, and maiden name for Martha.]'
      ].join('\n')
    },
    'william-bryant-1850-census.jpg': {
      sourceUrl: 'https://archive.org/download/populationschedu0856unix/page/n171.jpg',
      transcript: [
        '### 1850 U.S. CENSUS • MARION COUNTY, SOUTH CAROLINA',
        'Page and date: P. 168, enumerated Oct. 18, 1850 by Cade Godbold',
        'Dwelling and family: 1272 / 1277, lines 11–13',
        'Head: William Bryant, 76, M, Farmer, $500 real estate, born Marion [S.C.]',
        'Household members: Rebecca 63 F (Marion) and James 12 M (Marion, attended school)'
      ].join('\n')
    },
    'jesse-bryant-1818-sc-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9080/images/007649025_00128',
      transcript: [
        '### MARION DISTRICT, S.C. WILL BOOK 1, PAGE 204 • JESSE BRYANT’S WILL',
        'Testator: Jesse Bryant of Marion District, State of South Carolina',
        'Date of will: February 24, 1818 (42nd year of American Independence)',
        'Bequest to daughter Smithy: One enslaved girl named Sue and the home plantation on Catfish Creek',
        'Life estate: Well beloved wife Mourning Briant, all remainder real and personal during her lifetime',
        'Surviving children named: Elizabeth Martin, Wm [William] Briant, Jas Briant, Jesse Briant, Mary Finklea, Sally Perritt, Mourning Harrell, Betsy Perritt, Milly Gasque, and Smithy Briant (equal division after Mourning’s death)',
        'Executors: Son Jas Briant and son-in-law Aaron Martin',
        'Witnesses: James Crawford, Levi Hays, and Willis Finklea',
        'Probate oath: Sworn before Thomas Harllee, Ordinary of Marion District, October 28, 1822 by Willis Finklea and James Crawford',
        'Recording date: Recorded June 15, 1829 [Oct. 28, 1822 oath proves Jesse died before that date, refuting Nov. 7, 1822]'
      ].join('\n')
    },
    'john-smith-1797-sc-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9080/images/007649025_00034',
      transcript: [
        '### MARION DISTRICT, S.C. WILL BOOK 1, PAGES 18–19 • JOHN SMITH’S WILL',
        'Date of will: June 10, 1797 [signed John (his mark) Smith]',
        'Bequest to Mourning Bryant (p. 19): "Item I give and bequeath unto my daughter Mourning Bryant the Plantation and Mill Seat whereon I now live containing One hundred acres being that part of the tract which I had and purchased of Evan Evans... and One Negro Girl, One horse or Mare, fourteen head Stock cattle, Twenty head Stock Hoggs"',
        'Other daughters on pp. 18–19: Anne Berry, Elizabeth Watson, Mary Burkett [?], Sarah Tart, Martha Finklea, and Cealey Harrelson',
        'Executors: Sons Samuel Smith and John Smith, and Enos Tart',
        'Witnesses: John Finklea, John Deer, and Peter Keighley',
        'Probate start: Sworn before Hough Giles, Ordinary of Marion District [completed Jan. 20, 1802 on p. 20]'
      ].join('\n')
    },
    'richard-sessoms-1812-nc-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640077_01483',
      transcript: [
        '### ORIGINAL WILL OF RICHARD SESSIONS • SAMPSON COUNTY, NC (FRAMES 1483–1484)',
        'Docket and folder: Endorsed "The will of Richd Sessions"; archived in NC folder SESSOMS, Richard 1816 (preserve 1816 separately as archive filing year)',
        'Execution date: Probable April 11, 1812 — "this Eleventh day of April In the Year of our Lord one Thousand Eight hundred and Twelve" (second word somewhat faded; final word Twelve)',
        'Testator mark: Richard (his [X] mark) Sessions',
        'Wife provision: Beloved wife Esther (life estate in enslaved people, livestock, furniture, and working tools; no maiden name stated)',
        'Children named: Under "my Children" — Joseph Sessions, Bathshaba Herring [spelling approx.], Richard Sessions, Mary Dodd, Is[e] / Jesse Sessions, Winifred, heirs of Philip dec’d, David, Boon Sessoms, Sarah Cromartie, William Sessions, and Uriah Sessions',
        'Guardian and executors: Uriah guardian for David; executors William Sessions, Uriah Sessions, and Peter Cromartie',
        'Witnesses: Eoom [?] Blackman, James Williamson, Solon [?] Tatom, and Jno. Wright Jur.',
        'Archival caveat: Records Richard’s testamentary wishes by mark without proving he penned the body; neither execution date nor 1816 folder label dates death; supplies no signature from Bathshaba and names no husband'
      ].join('\n')
    },
    'bathsheba-herring-1854-nc-inventory.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00638',
      transcript: [
        '### SAMPSON COUNTY ESTATE PAPERS • BATHSHEBA HERRING DECEASED (1854–55)',
        'Inventory return (p. 3): December 23, 1854 (recorded Feb. Term 1855, Book G p. 412), returned in the name Joseph Herring [administrator]',
        'Property inventoried: Enslaved men Jacob (aged 47) and Owen (38), 1 desk, 1 bofet [buffet], 1 pair andirons, 2 pots, 2 feather beds/bedsteads and furniture, and 2 chests',
        'Credit sale (p. 5): December 23, 1854 (6 months’ credit), Owen sold for $805.00 and Jacob for $800.00 — both purchased by John H. Spearman; followed Jan. 20, 1855 by personalty sale at John H. Spearman’s house (Joseph Herring buys desk and 1 feather bed), signed in the name Joseph Herring Adm[r]',
        'Companion receipt (pp. 6–7): August 7, 1855 receipt for $176.70 signed Isaiah McPhail Gdn for minor heirs of Willie Herring dec’d (Book E, p. 11)',
        'Archival caveat: Proves Bathsheba’s death by Dec. 23, 1854; this packet alone establishes neither which Joseph Herring served, nor his kinship to Bathsheba, nor her maiden name Sessions, nor who penned either return (do not attach enslavers’ surnames to Jacob or Owen)'
      ].join('\n')
    },
    'joseph-herring-1860-census.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7667/images/4237519_00341',
      transcript: [
        '### 1860 U.S. CENSUS • HONEYCUTTS DISTRICT, SAMPSON COUNTY, NC',
        'Page and date: P. 13 (stamped 899 / 450), Post Office Clinton, June 7/9, 1860 (Isham Royal, Asst. Marshal)',
        'Dwelling and family: 106 / 94, lines 17–27',
        'Head (line 17): Joseph Herring, 58, M, Farmer, $5,000 real / $10,000 personal estate, N. Carolina',
        'Household (lines 18–21): Elizabeth 48 F, Alexander 20 M (farm laborer), Joseph B. 18 M (farm laborer), Erastas 15 M',
        'Line 22 (Rufus): Rufus R[?], 12, M; col. 7 & col. 10 blank (no occupation carried down); col. 12 marked (attended school within the year)',
        'Household (lines 23–27): Edward 10 M, Barsheba A. E. 9 F, Mary C. 7 F, Allmana H. 2 [written M], and seamstress Mary E. Jackson 18 F',
        'Archival caveat: Initial after Rufus on line 22 resembles his capital R (do not silently transcribe K); 1860 schedule specifies no family relationships'
      ].join('\n')
    },
    'joseph-herring-1880-nc-estate.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00935',
      transcript: [
        '### SAMPSON COUNTY PROBATE COURT • APPLICATION FOR LETTERS OF ADMINISTRATION',
        'Estate: Joseph Herring, late of Sampson County, died intestate',
        'Date and judge: Sworn April 5, 1880 before Daniel A. Culbreth, Probate Judge',
        'Applicants and value: Widow Elizabeth Herring and son Isaiah Herring (signed Isaiah Herring); estate valued at about $850.00',
        'Heirs and distributees named: Widow Elizabeth Herring; children Isaiah Herring, Alexander T. [or I.] Herring, Joseph B. Herring, Rufus K. Herring, Edward S. [or B.] Herring, Bashaba Ann Elizabeth Beaman (wife of John A. Beaman), Mary C. Herring, and Almana H. Herring'
      ].join('\n')
    },
    'paulina-herring-1912-memoriam.jpg': {
      sourceUrl: 'https://newspapers.digitalnc.org/lccn/sn91068085/1912-02-01/ed-1/seq-2.pdf',
      transcript: [
        '### THE NEWS DISPATCH (CLINTON, NC) • THURSDAY, FEBRUARY 1, 1912, P. 2',
        'Heading: In Memoriam. (signed W. F. S.) & Roseboro Notes.',
        '### VERBATIM MEMORIAL',
        '> "Mrs. Pauline Herring, of Dunn, departed this life on Thursday January 25th, 1912 at the age of fifty-five years. She was the widow of Mr. Rufus K. Herring who lived near Bemans Cross Roads until his death about fifteen years ago and a daughter of Mr. Joseph T. Westbrook, of Newton Grove and a sister of Messrs. J. F. and J. L. Westbrook of our county and of Mrs. J. E. Royal, of Clinton. She moved to the town of Dunn, Harnett county four or five years ago and resided there until her death. She leaves the following children to mourn their loss, to wit: Messrs. Troy I. Herring and Rufus Herring, of Roseboro, and Joseph Herring, of Clinton, and Misses Katie, Pauline, Lucy, Eugenia, Vara, Mary Bell Herring. Miss Katie Herring is Editor of the Orphans Friend published at Oxford, Miss Vara has for some time until recently been Secretary of Littleton Female College, at Littleton, Lucy and Eugenia have positions in Dunn, Mary Bell is at school there and Messrs. Troy and Rufus are in the lumber business at Roseboro and Joseph at Clinton... She was buried last Friday at her old home in Herrings Township... W. F. S."',
        'Roseboro Notes: "Mr. Rufus Herring left last Monday for Dunn. We are sorry to lose Mr. Herring." / "Mr. T. I. Herring attended his mothers funeral at Dunn last week"'
      ].join('\n')
    },
    'paulina-herring-1912-nc-admin.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/004779648_00173',
      transcript: [
        '### SAMPSON COUNTY SUPERIOR COURT • ADMINISTRATION BOOK, PAGE 118',
        'Estate: Paulina A. Herring, deceased, died intestate',
        'Date and clerk: February 7, 1912 before W. F. Sessoms, Clerk Superior Court',
        'Administrator and bond: Troy I. Herring (estate valued at about $5,500.00; $11,000.00 bond with sureties John E. Fowler and A. H. Herring)',
        'Nine heirs named: Vara L. Herring, Kate M. Herring, Troy I. Herring, Joe O. Herring, Pauline Herring, Eugenia Herring, Lucy C. Herring, Rufus K. Herring Jr., and Mary Bell Herring'
      ].join('\n')
    },
    'isaiah-warren-1846-nc-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_01012',
      transcript: [
        '### ORIGINAL WILL OF ISAIAH WARREN SR. • SAMPSON COUNTY, NC (FRAMES 1012–1013)',
        'Date and testator: September 4, 1846 (final numeral darkened); irregular signature "Isaiah Warren Senr" beside seal in a distinct hand from the body (no verified holograph)',
        'Clauses 1 & 2 (Nancy & Tom): Just debts/funeral paid; loving wife Nancy receives mare [Blase?], bed & [Sted?], cow & calf, sow & pigs, 2 ewes & lambs, life/widowhood loan of 1/3 of home plantation, and life/widowhood loan of enslaved boy Tom ("not to be removed out of Sampson County" — age, surname, and later fate unstated)',
        'Clause 3 (Isaiah Jr.): "My Beloved Son" Isaiah Warren Junr receives all Little Cohary / home land (subject to Nancy’s third) and full possession after her death/widowhood (explicit son kinship independent of Senr/Junr suffixes)',
        'Clause 4 (nine residual units): $10 each to heirs of deceased son Needham Warren; interlined direction "{Tom [to?] be Sold after the Widows Decease and}" rest sold and equally divided among nine apparent units — Richard Warren, Blake Warren, Needham Warrens Heirs, Right Warren, Pheroba McPhail, Nancy Jackson, Mary [Hillyard? / Williaford?], Handy Warren, and executor Isaiah Warren Junr',
        'Companion 1847–51 accounts: Film 007392906 (fr. 1562–75; July 15, 1847 conditions already name Sr. deceased) records Book F pp. 125–130 (buyer "[Pharebo?] McPhail" at #104 for Rachel & [Clue?], $[3?].10), Aug. 1849 nine-share settlement ($276.25 ÷ 9 = $30.69/share, Book G p. 22), Jan. 1, 1850 $397 sale of Tom (Book G p. 30), and May 1851 $430.00 aggregate balance (Book G pp. 208–209)',
        'Archival caveat: Clause 4 gives Pheroba McPhail no "daughter" label and no signed receipt appears; neither the Sept. 5, 1848 death report nor Revolutionary War service can safely be assigned to this 1846/1847 testator'
      ].join('\n')
    },
    'isaiah-warren-1847-nc-probate.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_01012',
      transcript: [
        '### SAMPSON COUNTY COURT OF PLEAS & QUARTER SESSIONS • AUGUST TERM 1847 (FRAME 1013)',
        'Subscribing witnesses: Willie B. Jackson and Isaac Strickland (court entry separate from testator’s words)',
        'Probate proof: Paper writing purporting to be Last Will & Testament of Isaiah Warren Senr dec’d offered by named executor Isaiah Warren Jun[r], duly proven according to law by both witnesses, and Isaiah Warren qualified as executor',
        'Clerk and folder: Thomas [I or J] Faison, Clerk (folder tab WARREN, Isaiah 1847)',
        'Archival caveat: Proves death before August Term 1847 (sale conditions already name Sr. deceased July 15, 1847) — neither the Aug. 11, 1848 newspaper death report nor Revolutionary War service can safely be assigned to this testator without reconciliation'
      ].join('\n')
    },
    'josiah-underwood-1850-census.pdf': {
      sourceUrl: 'https://archive.org/download/populationschedu0644unix/populationschedu0644unix.pdf#page=285',
      transcript: [
        '### 1850 U.S. CENSUS • NORTHERN DIVISION, SAMPSON COUNTY, NC',
        'Page and date: Stamped 739 / 370, enumerated Aug. 19, 1850 by C. Hall, Asst. Marshal',
        'Dwelling and family: 170 / 170, lines 35–38',
        'Head: Josiah Underwood, 63, M, Farmer, $1,200 real estate, N.C.',
        'Household members: Sabra 60 F (N.C., cannot read/write), Rebecca 21 F (N.C.), Eli 17 M (Student, N.C.)',
        'Adjacent neighbor (dwelling 169): James Butler (68) with Owen (28) and Haywood (18) Butler — witnesses to Josiah’s 1854 will'
      ].join('\n')
    },
    'josiah-underwood-1854-nc-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00787',
      transcript: [
        '### ORIGINAL WILL OF JOSIAH UNDERWOOD (ALL 11 ITEMS) • SAMPSON COUNTY, NC',
        'Date and signature: Dated March 24, 1854 (frames 787–788); "Josiah Underwood [seal]" partly blotted over given name and in a different style from the body; witnesses Owen Butler and [Haywood?] Butler',
        'Items 1 & 2: Son Thomas Underwood (15 sheep, 10 hogs, 2-yr yellow colt, cutting box, grain cradle, bed, ½ farming/kitchen utensils, fire dogs, 2 pot racks, chest, bookcase, provisions on hand + corn/bacon/lard/fodder/peas owed by Reddin Butler Jr.); $1 to heirs of dec’d son [Theophilus? / Theo. T.?] Underwood in addition to prior gifts',
        'Item 3rd (Jacob): "I give to my son Jacob Underwood one dollar in addition to what I have heretofore given him" (prior gifts unvalued; no parcel or receipt here)',
        'Item 4th (Uriah): Son [struck name] Uriah Underwood (bed, 2 cupboards, fire dogs, chest, grindstone, cart/wheels, oxen/yoke, shotgun, family wagon/harness, 8 chairs, ½ kitchen/farming utensils, saddlebags, table, saddle)',
        'Items 5–11 (frame 788): $1 each (in addition to prior gifts) to son Eli Underwood (5), heirs of dec’d daughter Alpha Branch (7), Penelope J. Howard (8), [Annamariah?] Butler (9), Rebecca [L.?] Butler (10), Sarah J. Crumpler (11), plus one large table to daughter Martha Cooper (6)',
        'Executors: Sons Thomas Underwood and Uriah Underwood bound to pay legacies and appointed executors',
        'Archival caveat: Records testamentary intentions only — no real-estate distribution, no settlement/division return, no named wife, no identification of any child’s mother, and no body penmanship attribution'
      ].join('\n')
    },
    'josiah-underwood-1854-nc-probate.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00787',
      transcript: [
        '### SAMPSON COUNTY COURT OF PLEAS & QUARTER SESSIONS • AUGUST TERM 1854 (FRAME 789)',
        'Probate order: Offered for probate as the last will & testament of Josiah Underwood dec’d and ordered recorded (court entry in a separate clerk’s hand)',
        'Recording docket: Recorded in Will Book pages 464–65 & 466, August Term 1854',
        'Clerk: J. R. Beaman, Clk',
        'Archival caveat: Establishes probate presentation by August Term 1854 without naming the draftsman or proving subsequent estate division'
      ].join('\n')
    },
    'jacob-underwood-1896-nc-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00781',
      transcript: [
        '### ORIGINAL WILL OF JACOB UNDERWOOD • SAMPSON COUNTY, NC (PP. 1–3)',
        'Date and execution: Executed June 17, 1896, signed Jacob Underwood [seal] on p. 3; witnesses R. M. Crumpler and R. C. Turlington',
        'Wife provision: Wife Jemima Underwood receives life estate in land and personal property during widowhood',
        'Executor appointed: J. B. Herring (named strictly by initials) directed to sell personal property at termination of Jemima’s widowhood or death',
        'Sons named: Junius A. Underwood, L. D. Underwood, John Underwood, and Walter J. Underwood (already received their shares)',
        'Crumpler & Matthis clauses: Daughter Elizabeth Crumpler’s children ($1 each to Novella D. [Person?], [Odius?] B., Jacob C., Allie L., and David [J.?] Crumpler; James O. Crumpler provided for in land deed, receives Jemima’s horse/mule at her death plus bed and quilts for cold weather already given by "James O. Crumpler’s grandmother Underwood (my first wife)"); son-in-law J. J. Matthis ($1)',
        'Residuary daughters: Remainder divided equally among daughters Emily J. Herring, Mary L. Caison, Frances E. Cooper, and Leah J. Crumpler',
        'Archival caveat: First wife is referenced without a given or maiden name (Mary Jane Parker is a cross-reference from Emily’s 1869/1925 records only); witnesses’ oath supports Jacob’s p. 3 signature without identifying the body hand or establishing final distributions or whether J. B. qualified'
      ].join('\n')
    },
    'jacob-underwood-1896-nc-probate.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007640081_00781',
      transcript: [
        '### SAMPSON COUNTY SUPERIOR COURT • PROBATE OF WILL (FORM NO. 79, P. 5)',
        'Testator: Jacob Underwood, deceased (folder tab UNDERWOOD, Jacob 1896)',
        'Date of will: June 17, 1896',
        'Exhibited by: J. B. Herring (initials only), executor therein mentioned',
        'Subscribing witnesses: R. M. Crumpler and R. C. Turlington',
        'Adjudged and filed: December 12, 1896 before W. K. Pigford, Clerk Superior Court',
        'Archival caveat: Records presentation by J. B. Herring and witness attestation supporting Jacob’s p. 3 signature; does not identify body handwriting or prove qualification or estate settlement'
      ].join('\n')
    },
    'herring-underwood-1869-nc-marriage.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_342856-00239',
      transcript: [
        '### SAMPSON COUNTY, NC • MARRIAGE REGISTER (ROW 16)',
        'Groom: Joseph B. Herring',
        'Bride: Emily Underwood',
        'Parents of groom: Joseph Herring and Elizabeth Herring',
        'Parents of bride: Jacob Underwood and Mary J. Underwood',
        'Place of marriage: J. Underwood’s',
        'Date of marriage: February 25, 1869',
        'Officiant: J. M. Mosely, JP'
      ].join('\n')
    },
    'herring-boykin-1865-nc-marriage.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60548/images/42091_342856-00004',
      transcript: [
        '### RECORD OF MARRIAGES IN SAMPSON COUNTY, NORTH CAROLINA (1866), PAGE 3',
        'Entry position: Right column, third certificate',
        'Groom: Owen L. Herring',
        'Bride: Sarah C. Boykin',
        'Date of marriage: October 5, 1865',
        'Officiant: Rev. H. McAlpin',
        '### VERBATIM CERTIFICATE',
        '> "This is to certify that I performed the Rites of Matrimony between Owen L Herring and Sarah C Boykin on the 5th day of October A.D. 1865 — Rev H McAlpin"'
      ].join('\n')
    },
    'owen-herring-1870-nc-land-sale.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_01309',
      transcript: [
        '### SAMPSON COUNTY SUPERIOR COURT • ACCOUNT OF LAND SALES, ESTATE OF OWEN HERRING DEC’D',
        'Order and sale date: Spring Term 1870 order; sale held July 5, 1870',
        'Lot No. 7 (target heir): N.H. [New Hanover County], 232 acres, Owen L. [Herring] — purchased by Thos. J. Herring for $180',
        'Other lots and heirs: Lot 1 Sampson 60 ac. Thos. J. ($1,000); Lot 2 75 ac. Ellen ($780); Lot 3 90 ac. Sarah ($275); Lot 4 208 ac. Geo. D. ($421); Lot 5 N.H. 232 ac. Julia F. ($121); Lot 6 N.H. 231 ac. Molcey ($176); Lot 8 N.H. 230 ac. Margt. J. ($144); Lot 9 Sampson John S. ($200); total $3,297'
      ].join('\n')
    },
    'thomas-underwood-1821-nc-settlement.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392906_00598',
      transcript: [
        '### SAMPSON COUNTY COURT • FEB. TERM 1821 ESTATE SETTLEMENT OF THOS. UNDERWOOD DEC’D',
        'Executors: Nathaniel Thornton and Thomas Thornton',
        'Balance with interest: $64.20 balance plus 16 years’ interest ($61.63) = $125.83',
        'Target heir receipt: Josiah Underwood, $7.12½, dated March 9, 1811 (interest $1.86 still due)',
        'Other named heirs: Wm. Jackson in right of wife Ann (Feb. 21, 1807), John Underwood, David Underwood (Mar. 10, 1813), Sarah Jackson ("daughter of said Dec’d," Feb. Term 1814), Sampson Underwood (May 19, 1818), Timothy Underwood (Mar. 16, 1817), Ellender Underwood, and Charles Butler in right of wife Rebekah'
      ].join('\n')
    },
    'thomas-thornton-1807-nc-distribution.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007392905_01667',
      transcript: [
        '### SAMPSON COUNTY ESTATE SETTLEMENT • THOMAS THORNTON DEC’D (MAY 4, 1807)',
        'Executors: Nathl. Thornton &c., Executors of the last will of Thomas Thornton late of Sampson County dec’d',
        'Net balance: £156.9.0 notes/sales less £2.19.0 commissions and 10s. to John Rosser = £153.0.0',
        'Equal distributive shares: £38.5.0 each to Nathl. Thornton, Thos. Thornton, Sarah Underwood, and Wm. Lee & wife Zilpah ("Agreeable to his Father’s will")',
        'Relinquishment: Benjn. Thornton, one of the heirs, relinquished his claim and gave a receipt in full',
        'Committee certification: Certified May 4, 1807 by Joab Blackman, Alexr. Fleming, and Josiah Blackman',
        'Committee order (Feb. 1807, fr. 1674): Ordered Alexander Fleming Esqr, Joab Blackman & Josiah Blackman to settle and divide estate (A. Holmes Clk), separating committee from acting executor Nathaniel',
        'Executor returns (fr. 1670, 1675–1676): Aug. 22, 1806 sale signed "Nathl Thornton senr Extr" lists steer buyer appearing as "Thomas Thornton Senr" (distinct from decedent), while Nov. 12, 1806 inventory of "Thos Thornton Senr" lists notes of "Thomas Thornton Junr"; no writing by decedent'
      ].join('\n')
    },
    'cornelius-loftin-1743-nc-deed.jpg': {
      sourceUrl: 'https://dlas.uncg.edu/deeds/deed/NC.CRA.2.392.1/',
      transcript: [
        '### CRAVEN COUNTY, N.C. DEED BOOK 2, PAGE 392 • DECEMBER 19, 1743',
        'Grantor: Cornelious Lofton [Cornelius Loftin], planter, Craven County, Province of North Carolina',
        'Grantee: Rebeckah [Rebecca] Herring, dearly beloved daughter of grantor and wife of planter John Herring',
        'Property conveyed: One enslaved girl called Dido and her increase to Rebeckah Herring and the heirs of her body',
        'Execution and proof: Signed Dec. 19, 1743 (17th year of George II); witnesses John Vernam and Wm. Nunn; proved by oath of Wm. Nunn Dec. 22, 1743 before N. Routledge, Clk. Cur.',
        '### VERBATIM OPENING CLAUSE',
        '> "Know ye that I Cornelius Lofton of Craven County in the province aforesd planter for and in consideration of the Love Good Will & affection which I have and do bear towards my dearly beloved daughter Rebeckah Herring wife of John Herring of the same County and province planter have given and Granted... unto the said Rebeckah Herring and the Heirs of her Body one negro Girl called Dido"'
      ].join('\n')
    },
    'pheroba-mcphail-1870-census.jpg': {
      sourceUrl: 'https://archive.org/download/populationschedu1159unit/page/n478.jpg',
      transcript: [
        '### 1870 U.S. CENSUS • HONEYCUTTS TOWNSHIP, SAMPSON COUNTY, NC (PAGE 4)',
        'Date and marshal: August 30, 1870, Post Office Clinton, Clifton Ward, Asst. Marshal',
        'Lines 1–2 (Joseph Herring household cont.): Herring, Almana H. 11 (attending school); McPhail, Pheebe [Pheroba] 82 F W, at Home, N.C.',
        'Neighboring dwelling 31/31 (lines 23–32): Jacob Underwood 54 (farmer, $900/$625), Mary J. 44, Junius A. 22, John W. 17, Mary L. 15, Frances E. 12, Anna E. 11, Lewis D. 8, Walter J. 6, Leah J. 3'
      ].join('\n')
    },
    'rosa-myrtle-herring-1920-census.jpg': {
      sourceUrl: 'https://archive.org/download/14thcensusofpopu1322unit/page/n313.jpg',
      transcript: [
        '### 1920 U.S. CENSUS • ROSEBORO TOWN, LITTLE COHARIE TWP., SAMPSON COUNTY, NC',
        'Sheet and date: ED 90, Sheet 3A, enumerated Jan. 6, 1920',
        'Location: East R. R. Street, dwelling 49, family 49, lines 10–13',
        'Head: Herring, Myrtle R., F W 42, widowed, Saleslady, Dry goods store (owns home free)',
        'Children (all NC, in school): Jannie [Janie] C. 17, Odie Boon 15, Adrian Isolena [Isoline] 13'
      ].join('\n')
    },
    'odie-herring-1925-umd-dental.pdf': {
      sourceUrl: 'https://archive.org/download/terramariae1925univ/terramariae1925univ.pdf#page=189',
      transcript: [
        '### UNIVERSITY OF MARYLAND • TERRA MARIAE (1925), PAGES 180–182',
        'Class photograph (p. 180): Freshman Dental Class group portrait',
        'Freshman Dental Class Roll (p. 181): Center column lists "Herring, O. B."',
        'Class History (p. 182): Entered Sept. 29, 1924 (Class of ’28) under Dean Dr. J. Ben Robinson; Freshman Dance Dec. 11 at Hotel Belvedere'
      ].join('\n')
    },
    'odie-boone-herring-1929-unc-yackety-yack.jpg': {
      sourceUrl: 'https://archive.org/download/yacketyyackseria1929univ/page/n115.jpg',
      transcript: [
        '### UNC CHAPEL HILL • THE YACKETY YACK (1929), PAGE 112',
        'Section and page: Junior Class section (begins p. 95, scan n98); p. 112 (scan n115)',
        'Center column entry (7th of 10): ODIE B. HERRING — ROSEBORO, N. C.',
        'Adjacent entries: Follows Joseph Broadus Henderson (Quebec, N. C.) and precedes William Logan Higdon, Jr. (Franklin, N. C.)',
        'Archival caveat: No portrait key or activity line links the name to a specific likeness on the page and the roll does not confirm graduation',
        'Companion UNC rolls: 1928 Yackety Yack p. 143 lists Odie B. Herring in Sophomore Class F–K (matching 1927–28 Premed. 2 catalogue); 1927 p. 221 lists candidate initials "Herring, O. B." in Freshman Class'
      ].join('\n')
    },
    'odie-boone-herring-1957-baltimore-willys.jpg': {
      sourceUrl: 'https://tile.loc.gov/image-services/iiif/public:gdcmassbookdig:usteledirec05107:usteledirec05107_0138/full/4200,/0/default.jpg',
      transcript: [
        '### BALTIMORE TELEPHONE DIRECTORY (WHITE PAGES) • NOVEMBER 1957, PAGE 255',
        'Individual listing (col. 1): Herring O B, 2718 Remingtn Av — BElmnt 5-0758',
        'Dealership listing 1 (col. 1): Herring Willys-Jeeps Co, 310 W 27th — BElmnt 5-4219',
        'Dealership listing 2 (col. 1): HERRING’S WILLYS-JEEP CO, 2718 Remingtn Av — BElmnt 5-0758',
        'Earlier Remington Ave. trail: White pages list O. B. Herring at 2718 Remington Ave. (BElmont 0758 / 5-0758) in June 1952 (p. 238) and Aug. 1954 (p. 240); unconfirmed leads at the same address/number include Herring & Sardello (Jan. 1947, p. 198) and Used Truck & Auto Exchange ads (June 1951 p. 41; Sept. 1955 p. 44)',
        'Archival caveat: Predates the June 1959 Yellow Pages listing by two years without dating when the Willys-Jeep franchise opened'
      ].join('\n')
    },
    'odie-herring-1959-baltimore-willys.jpg': {
      sourceUrl: 'https://tile.loc.gov/image-services/iiif/public:gdcmassbookdig:usteledirec05112:usteledirec05112_0031/full/4600,/0/default.jpg',
      transcript: [
        '### BALTIMORE CLASSIFIED TELEPHONE DIRECTORY (YELLOW PAGES) • JUNE 1959, PAGE 40',
        'Category: Automobile Agencies & Dealers — New Cars (Cont’d)',
        'Listing 1: Herring Willys-Jeeps Co, 310 W 27th — BElmnt 5-4219',
        'Listing 2: HERRING’S WILLYS-JEEP CO — 310 W 27th (BElmont 5-6271); AUTHORIZED WILLYS-JEEP SALES · SERVICE · PARTS; 2718 Remington Av (BElmont 5-0758)'
      ].join('\n')
    },
    'odie-boone-herring-1982-barium-messenger.jpg': {
      sourceUrl: 'https://archive.org/details/bariummessengers1980pres/page/n129/mode/1up',
      transcript: [
        '### THE BARIUM MESSENGER • OCTOBER 1982, PAGE FOUR (SCAN N129)',
        'Publication: The Barium Messenger (Presbyterian Home for Children, Barium Springs, N.C.), October 1982, p. 4',
        'Section heading: August Memorials',
        'Memorial entry: Odie Boone Herring, Towson, Md. — Donor listed: Mrs. J. H. Harris',
        'Archival caveat: August denotes the institutional memorial gift list rather than his July 28, 1982 death date; no relationship to the donor is inferred from this notice'
      ].join('\n')
    },
    'harris-herring-1910-roseboro-census.jpg': {
      sourceUrl: 'https://archive.org/download/13thcensus1910po1132unit/page/n892.jpg',
      transcript: [
        '### 1910 U.S. CENSUS • ROSEBORO TOWN, LITTLE COHARIE TWP., SAMPSON COUNTY, NC',
        'Sheet and date: ED 87, Sheet 2A, enumerated April 16, 1910',
        'Dwelling 1/1 (lines 1–9): Harris, Avner R. 42 (M1 17 yrs, Merchant, Hardware Store); wife Ida M. 42 (8 children born, 7 living); Janie 15, Jessie H. 14 (salesman), Abner R. 10, Myrtle H. 9, Amos S. 5, Elizabeth 3, Mary P. 2 (all born NC)',
        'Same page, line 50 (dw. 13/13): Boarder Herring, Troy, 27, single, Manufacturer, Lumber, boarding with druggist Whitfield Tart'
      ].join('\n')
    },
    'owen-adrian-herring-1900-census.jpg': {
      sourceUrl: 'https://archive.org/download/12thcensusofpopu1217unit/page/n459.jpg',
      transcript: [
        '### 1900 U.S. CENSUS • SOUTH CLINTON TOWNSHIP, SAMPSON COUNTY, NC',
        'Sheet and date: ED 103, Sheet 11A, enumerated June 14, 1900 by G. M. Cooper',
        'Dwelling and family: 190 (183) / 195 (187), lines 9–13',
        'Head: Herring, Owen L., W M, b. Mch. 1839, age 61, widowed, Farmer (owns farm free), NC',
        'Children: Daughter Julia (b. Mch. 1874, 26, single) and son Adrian (b. June 1876, 23, single, farm laborer)',
        'Other household members: Boarder Benjamin Lewis (70) and servant Lillie Reddick (20); Lewis Boykin (b. May 1832) lives next door at dwelling 191'
      ].join('\n')
    },
    'rufus-herring-1942-wwii-draft.jpg': {
      sourceUrl: 'https://www.fold3.com/file/299406584',
      transcript: [
        '### WWII DRAFT REGISTRATION CARD (D.S.S. FORM 1) • SAMPSON / MECKLENBURG, NC',
        'Serial and order: Serial T 56, Order T 10781',
        'Name: RUFUS GEDDIE HERRING',
        'Residence: Broad Street, Roseboro, Sampson, N.C. [Tel: 591 Clinton]',
        'Age and birth: Age 20; born June 11, 1921, Roseboro, Sampson, N.C.',
        'Contact: Mrs. Troy Isaiah Herring, Roseboro, Sampson Co., N.C.',
        'Employer and status: Student, Davidson College, Davidson, Mecklenburg, N.C.',
        'Signature: Rufus Geddie Herring [reverse dated Feb. 16, 1942, Local Board 4 Mecklenburg / Local Board 2 Sampson]'
      ].join('\n')
    },
    'rufus-geddie-herring-1943-lci449-watch-log.jpg': {
      sourceUrl: 'https://catalog.archives.gov/id/135967097?objectPage=7',
      transcript: [
        '### USS LCI(L)-449 WAR DIARY (PART III, BNP136) • OCT. 5, 1943 (NARA RG 38, FRAME 7)',
        'Vessel and date: UNITED STATES SHIP LCI(L) 449; Tues. 5 October, 1943 (Zone description +4)',
        'Positions: 0800 Lat. 37° 06\' 42" N, Long. 76° 10\' 50" W; 1200 λ 76° 05\' W, L. 37° 55\' N; 2000 Anchored',
        'Watch officer (8–12): Ens. R. G. Herring, U.S.N.R. (official handwritten entry; scan cannot prove every word is in his own hand)',
        'Approving officer: W. V. Nash, Lt (jg) USNR, Commanding Officer (also signs 0–4, 4–8, 12–16, and 16–18 watches)',
        '### 8–12 WATCH ENTRY (CHESAPEAKE BAY TRANSIT)',
        '> "8-12 Underway as before. 0846 York Spit Light abeam to port. 0925 New Point Comfort Light abeam to port. 1012 Wolf Trap Light abeam to port. 1148 Smith Point Light abeam to port, course 000° true, speed 2/3, (9.7 knots). — Ens. R. G. Herring, U.S.N.R."',
        '### CONTEXT & COMPANION FRAMES (OCT. 4–6, 1943)',
        'Same-day context: Departed 0652 past Thimble Shoal Buoy; at 1459 Cmdr. T. Blanchard (Commander, LCI(L) Shakedown Group) transferred his flag from LCI(L) 457 to LCI(L) 449 off Pt. Lookout; passed Pt. No Pt. (1704) and Cedar Pt. (1755)',
        'Adjacent watches (Frames 6 & 9): Ens. R. G. Herring, U.S.N.R. also appears below anchored watches on Oct. 4 (0–4 "No Remarks. Anchored as before." and 20–24 "Anchored as before.", Frame 6) and Oct. 6 (0–4 and 4–8 "Anchored as before.", Frame 9, prior to gunnery practice and mooring at A.T.B. Solomons, Md.)'
      ].join('\n')
    },
    'rufus-herring-1945-lci449-casualty.jpg': {
      sourceUrl: 'https://www.fold3.com/image/295352974',
      transcript: [
        '### DECLASSIFIED NARA ACTION REPORT • BATTLE CASUALTY REPORT OF U.S.S. LCI(G) 449 (P. 1)',
        'Section 1 (Killed in Action): 3 Officers (Lt.(jg) Byron Chow Yarbrough, Ensigns Frederick Cooper Jr. and William Grandin Corkins), 15 Enlisted Men, and 3 Observers/Not Ship’s Company',
        'Section 2 (Seriously Injured — Officers): HERRING, Rufus Geddie, Lt.(jg), 186240, USNR; Lt.(jg) Robert Jillison Duvall; Ensign Donald Jesse Cromer (followed by 10 seriously injured enlisted men on p. 1)'
      ].join('\n')
    },
    'rufus-herring-1945-moh-presentation.jpg': {
      sourceUrl: 'https://www.history.navy.mil/our-collections/photography/numerical-list-of-images/nhhc-series/nh-series/NH-104000/NH-104043.html',
      transcript: [
        '### OFFICIAL U.S. NAVY PHOTOGRAPH NH 104043 • NAVAL HISTORY AND HERITAGE COMMAND',
        'Bottom archive caption: PRINT REMOVED FROM "ALL HANDS" COLL’N, NOV. 1945',
        'Scene: Lt.(jg) Rufus Geddie Herring, USNR (right, wearing Medal of Honor around neck) shaking hands with Secretary of the Navy James Forrestal (left) as three smiling family guests look on'
      ].join('\n')
    },
    'bud-herring-1955-towson-yearbook.jpg': {
      sourceUrl: 'https://www.towsonhigh55.com/pics/338.jpg',
      transcript: [
        '### TOWSON HIGH SCHOOL YEARBOOK • CLASS OF 1955',
        'Name and nickname: ADRIAN DEAMS HERRING ("Eggy")',
        'Activities: J.V. Lacrosse 2, 3; Lacrosse 4; Auto Club 2; Spanish Club 3',
        'Caption: General....happy go lucky....car tinkerer.'
      ].join('\n')
    },
    'bud-herring-1958-ecu-legislature.jpg': {
      sourceUrl: 'https://archive.org/download/buccaneer1958east/buccaneer1958east.pdf#page=228',
      transcript: [
        '### EAST CAROLINA COLLEGE • THE BUCCANEER (1958), PDF PAGE 228',
        'Section heading: STUDENT LEGISLATURE',
        'Roster entry (row 7, col. 3): ADRIAN HERRING, Sigma Rho Phi',
        'Corroboration: Matches his 1959 senior activity listing (Sigma Rho Phi 2, 3; SGA 3); does not establish minutes authorship'
      ].join('\n')
    },
    'bud-herring-1959-ecu-senior.jpg': {
      sourceUrl: 'https://archive.org/download/buccaneer1959east/buccaneer1959east.pdf#page=82',
      transcript: [
        '### EAST CAROLINA COLLEGE • THE BUCCANEER (1959), PAGE 78 (PDF PAGE 82)',
        'Name and degree line: ADRIAN DEAMS HERRING, B.S. — Towson, Md.',
        'Curriculum: Social Studies and Welfare',
        'Activities listed: EC Playhouse 1, 2; Cheerleader 2; Sigma Rho Phi 2, 3; Kappa Alpha 4; SGA 3',
        'Archival caveat: Senior yearbook entry links earlier campus activities (1956–58) without independently verifying degree conferral'
      ].join('\n')
    },
    'bud-herring-1959-ecu-kappa-alpha.jpg': {
      sourceUrl: 'https://archive.org/download/buccaneer1959east/buccaneer1959east.pdf#page=300',
      transcript: [
        '### EAST CAROLINA COLLEGE • THE BUCCANEER (1959), PAGE 296 (PDF PAGE 300)',
        'Organization: Gamma Rho Chapter of Kappa Alpha Order, East Carolina College',
        'Member portrait caption: ADRIAN D. HERRING (row 3, position 4; no officer title listed)',
        'Chapter note: Charter received September 25, 1958 (dates chapter charter rather than individual initiation)'
      ].join('\n')
    },
    'alan-rose-1958-usna-register.jpg': {
      sourceUrl: 'https://archive.org/download/annualregiste19581959unse/page/n21.jpg',
      transcript: [
        '### U.S. NAVAL ACADEMY ANNUAL REGISTER • 1958–59, PAGE 8',
        'Section: OFFICERS AND CIVILIAN INSTRUCTORS',
        'Entry (bottom right column): Instructor Alan M. Rose, A. B., M. A.'
      ].join('\n')
    },
    'wooten-1920-florence-census.jpg': {
      sourceUrl: 'https://archive.org/download/14thcensusofpopu1695unit/page/n912.jpg',
      transcript: [
        '### 1920 U.S. CENSUS • FLORENCE CITY WARD 2, FLORENCE COUNTY, SC',
        'Date and location: Enumerated Jan. 2, 1920; 109 South R. R. Ave., dwelling 23, family 35, lines 52–57',
        'Head: Wooten, John H., 36, M, NC/NC/NC, Commercial traveler, wholesale',
        'Wife: Amelia B., 39, F, NC/NC/NC',
        'Children: Inez 13 (NC, in school), Sarah 6 (SC), David 3 11/12 (SC), and John 2/12 (SC)'
      ].join('\n')
    },
    'sidney-mcmillan-1865-amnesty-petition.jpg': {
      sourceUrl: 'https://www.fold3.com/file/22601960',
      transcript: [
        '### PRESIDENTIAL PARDON PETITION (AMNESTY PAPERS) • MARION, S.C., AUG. 3, 1865',
        'Addressee: His Excellency Andrew Johnson, President of the U.S.A.',
        'Petitioner signature: Sidney E. McMillan (signed in full; body hand unassigned; no pardon approval on this sheet)',
        '### VERBATIM PETITION',
        '> "The Petition of the undersigned respectfully Sheweth your Excellency that he is among the excepted Class Named in your Proclamation dated May 29th 1865, by having been a Post Master at Marion S.C. Since May 1857, and having Continued in that office under the appointment of the Government of the So Called Confederate States. This being the only obstacle to your Petitioner becoming a Citizen of the U.S.A. He therefore prays pardon and asks to be allowed all the privileges of the Said Proclamation. And will ever pray &c — Sidney E. McMillan"'
      ].join('\n')
    },
    'sidney-mcmillan-1866-freedmens-indenture.jpg': {
      sourceUrl: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007492083_00178',
      transcript: [
        '### MARION DISTRICT FREEDMEN’S BUREAU INDENTURE • JAN. 20, 1866 (NMAAHC / NARA M1910 ROLL 87, FRAME 178)',
        'Commissioners named: Capt. B. M. Redlon, W. W. Durant, and S. E. McMillan, Commissioners of the Freedmen’s Bureau for Marion District, S.C.',
        'Instrument terms: Binds Harry, a freed minor aged 10 ("neither father nor mother living"), to R. F. Graham as house servant/apprentice until age 21; specifies food, clothing, humane treatment, reading/writing instruction, and $50 at end of apprenticeship',
        'Execution (Jan. 20, 1866): Signed "R. F. Graham [Seal]" and witnessed by "J. A. Boyd" — NO signature of S. E. McMillan, Redlon, or Durant appears',
        'Companion 1866 indentures: Five additional NMAAHC M1910 roll 87 target 3 indentures name S. E. McMillan with Redlon & Durant (Andrew 8 to J. H. Watson [fr. 172]; Alice 12, Jackson 12 & Cato 14 to Horatio McClenaghan [frs. 175, 184, 188]; Josephine 8 to R. F. Graham [fr. 181])',
        'Archival caveat: Establishes McMillan’s named service on the Marion commission without providing his autograph, proof of the children’s consent, or evidence that obligations or $50 payments were fulfilled'
      ].join('\n')
    },
    'sidney-mcmillan-1867-newberry-herald.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn84026909/1867-02-27/ed-1/seq-2.pdf',
      transcript: [
        '### THE NEWBERRY HERALD (NEWBERRY, SC) • WEDNESDAY, FEB. 27, 1867, PAGE 2',
        'Correspondent & placement: Letter "For the Newberry Herald" signed "S. H. B.", col. 2 (lower section)',
        '### VERBATIM OBSERVER EXCERPT',
        '> "Cold, freezing, and wet dark as was the morning, our friend Maj. S. E. McMillan, editor of \'the Crescent,\' with carriage, was ready and waiting to hurry us to a warm fire and breakfast at the parsonage, presided over by his amiable wife and sister. After warming we were called to a rich breakfast, spread by Mrs. McMillan. Yielding to my urgent request, Major McMillan offered thanks for my charge broke bread and sipped some excellent coffee with us."',
        'Archival caveat: Firsthand observer report; preserves no words of McMillan’s prayer and gives no first names for his wife or sister'
      ].join('\n')
    },
    'sidney-mcmillan-1869-marion-crescent.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn84026994/1869-08-12/ed-1/seq-2.pdf',
      transcript: [
        '### THE CHARLESTON DAILY NEWS • THURSDAY, AUG. 12, 1869, PAGE 2, COL. 5',
        'Advertisement heading: ESTABLISHED, 1848 — THE MARION CRESCENT, MARION, S. C.',
        'Proprietor credit: PUBLISHED WEEKLY BY S. E. McMILLAN, Proprietor (insertion line "August 10 1mo")',
        'Published claims: Styled "purchaser and successor of the old District paper" and "official advertiser of Marion County" circulating in the Pee Dee Country',
        'Archival caveat: "Established, 1848" refers to the newspaper’s lineage rather than McMillan’s acquisition; commercial copy is unsigned'
      ].join('\n')
    },
    'sidney-mcmillan-1900-census.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7602/images/4120568_00704',
      transcript: [
        '### 1900 U.S. CENSUS • ROWELL TOWNSHIP, MARION COUNTY, SC',
        'Sheet and date: ED 83, Sheet 8B, enumerated June 19, 1900 by Furman Wall',
        'Dwelling and family: 137 / 155, lines 85–91',
        'Head: McMillan, Sidney E., W M, b. Feb. 1831, age 68, married 40 yrs, Farmer; born S.C., father born Scotland, mother S.C.',
        'Wife: Adelaide, W F, b. Oct. 1840, age 59 [or 60], 10 children born / 8 living; born N.C., father New York, mother New York',
        'Unmarried children: Ella T. 32 (teacher), Sarah W. 29 (teacher), Robert W. 28 (farmer), Lilly [Lillie] b. Dec. 1876 age 23, Blanche L. 18 (at school)'
      ].join('\n')
    },
    'ralph-bryant-1936-wofford-journal-may.pdf': {
      sourceUrl: 'https://archive.org/download/woffordcollegejo4619woff/woffordcollegejo4619woff.pdf#page=127',
      transcript: [
        '### WOFFORD COLLEGE • THE JOURNAL, VOL. 46 NO. 5 (MAY 1936)',
        'Issue and date: Vol. 46, No. 5, Spartanburg, S.C., May 1936 (cover PDF p. 127; closing masthead PDF p. 157)',
        'Masthead credit: Editor-in-Chief Thomas A. Willis; Assistants R. S. Bryant, R. M. Phillips',
        'Issue contents & prize: Encloses contents n130, Retribution?, Upsets (class novel contribution), Egoist, Friend, and prize list n149 awarding the February poetry prize for Refrain',
        'Archival note: Establishes correct May 1936 issue framing (closing mastheads printed at the back of issues from Dec. 1935 onward)'
      ].join('\n')
    },
    'ralph-bryant-1937-wofford-journal-feb.pdf': {
      sourceUrl: 'https://archive.org/download/woffordcollegejo4719woff/woffordcollegejo4719woff.pdf#page=65',
      transcript: [
        '### WOFFORD COLLEGE • THE JOURNAL, VOL. 47 NO. 3 (FEBRUARY 1937)',
        'Issue and date: Vol. 47, No. 3, Spartanburg, S.C., February 1937 (cover PDF p. 65; contents p. 67; closing masthead p. 95)',
        'Contents listing (p. 2): "PARADISE GARDEN (Short Story) ......... Ralph S. Bryant   11"',
        'Editorial staff (p. 3): Editor-in-Chief Albert Lancaster; Contributing Editors Herbert Taylor, Peter Moody, F. I. Brownley, R. S. Bryant',
        'Business staff (p. 3): Business Manager Aylette P. Evans; Circulation Manager Cullen Bryant',
        'Disambiguation note: Cleanly separates Contributing Editor R. S. Bryant from Marion classmate and Business Staff Circulation Manager Cullen Bryant on the same masthead'
      ].join('\n')
    },
    'ferdinand-bryant-1897-manning-congress.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn86063760/1897-07-07/ed-1/seq-2/',
      transcript: [
        '### THE MANNING TIMES (MANNING, SC) • WEDNESDAY, JULY 7, 1897, PAGE 1 (SEQ. 2)',
        'Publication and date: The Manning Times (Louis Appelt, Editor), July 7, 1897, cols. 2, 4 & 5',
        'Candidate card (col. 5): "FOR CONGRESS. I hereby announce myself a candidate for Congress from the Sixth Congressional District, subject to the rules of the Democratic party. — FERD D. BRYANT."',
        '### MARION STAR EXCERPT REPRINTED IN COL. 4',
        '> "The formal announcement of F. D. Bryant for Congress was published in the \'Star\' to-day... As a speaker, he enjoys a reputation second to none in this section of the State. He was a Confederate soldier, was severely wounded, and has made for himself a record that has gone unchallenged in every particular. He has never before sought office, and if elected, will serve his constituents honorably and well."',
        'Archival caveat: Character assessment and military claim belong to the Marion Star and require independent Confederate service confirmation'
      ].join('\n')
    },
    'ferdinand-bryant-1907-sellers-76sc343.pdf': {
      sourceUrl: 'https://static.case.law/sc/76/case-pdfs/0343-01.pdf#page=2',
      transcript: [
        '### SOUTH CAROLINA REPORTS • SELLERS v. HOME FERTILIZER CHEMICAL WORKS, 76 S.C. 343 (1907)',
        'Case and citation: 76 S.C. 343–345 (Nov. Term 1906; Marion May 1906 before Gage, J.; affirmed Mar. 19, 1907 by Justice Jones)',
        'Counsel appearance (p. 343): "Mr. Ferd D. Bryant, contra, cites: Code, 155; 61 S. C., 367."',
        'Stackhouse affidavit (p. 344): Describes "Ferd D. Bryant, an attorney of the town of Marion" telephoning W. F. Stackhouse on March 9, 1906 regarding service of summons and leaving the summons at Stackhouse’s office (service sustained on appeal)',
        'Archival caveat: The telephone call description is W. F. Stackhouse’s sworn account rather than Bryant’s own wording'
      ].join('\n')
    },
    'ferdinand-bryant-1908-battle-80sc273.pdf': {
      sourceUrl: 'https://static.case.law/sc/80/case-pdfs/0273-01.pdf#page=3',
      transcript: [
        '### SOUTH CAROLINA REPORTS • BATTLE v. CAPE FEAR LUMBER CO., 80 S.C. 273 (1908)',
        'Case and citation: 80 S.C. 273–277 (April Term 1908; Horry Fall Term 1906 before Klugh, J.; opinion May 9, 1908 by Justice Gary)',
        'Role in opinion (p. 275): "Mr. F. D. Bryant, one of the plaintiff’s attorneys, testified as follows:"',
        '### VERBATIM REPORTED TESTIMONY (P. 275)',
        '> "The certificate and papers I hold in my hand, to wit: the plats I have named, all came attached together and the pin hole, where they were attached together, is apparent through them all, where they were pinned together, but the pin has got out in handling them."',
        'Corroboration: Ruling sustained on appeal; companion contempt appeal 72 S.C. 322, 323 (1905) names "Ferd. D. Bryant" alongside Robert B. Scarborough for the same plaintiff James Battle'
      ].join('\n')
    },
    'joseph-boon-herring-1920-census.pdf': {
      sourceUrl: 'https://archive.org/download/14thcensusofpopu1322unit/14thcensusofpopu1322unit.pdf#page=159',
      transcript: [
        '### 1920 U.S. CENSUS • HONEYCUTTS TOWNSHIP, SAMPSON COUNTY, NC',
        'Location and date: ED 85, Sheet 5B (PDF p. 159), enumerated Jan. 4 [or 9], 1920 by Mrs. Mary F. Tew',
        'Dwelling and family: Dwelling 80, family 83 (home owned free), lines 56–57 [57–58 printed]',
        'Head (line 57): Herring, Joseph B., M W 76, married, reads/writes Yes/Yes, born N.C. (parents N.C./N.C.), occupation None',
        'Wife (line 58): Herring, Emily J., F W 68 [final digit uncertain, 66/68], married, reads/writes Yes/Yes, born N.C. (parents N.C./N.C.), occupation None',
        'Archival caveat: Age 76 in Jan. 1920 fits a March 1843 birth without settling 1842 vs. 1844; literacy marks supply no handwriting'
      ].join('\n')
    },
    'janie-herring-fisher-1950-census.jpg': {
      sourceUrl: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-North_Carolina/43290879-North_Carolina-035205/43290879-North_Carolina-035205-0039.jpg',
      transcript: [
        '### 1950 U.S. CENSUS • ROSEBORO TOWN, SAMPSON COUNTY, NC',
        'Location and date: ED 82-22, Sheet 72, line 30 (frame 39), started April 5, 1950 by Essie Ray Moody',
        'Household (line 30): House 5, serial 61 (not a farm); Fisher, Janie [C.?], Mrs., Head, W F, age 47, married, born North Carolina',
        'Occupation: Working (Wk), 30 hours last week; Book keeper, Retail Auto Sales, Private employer (P)',
        'Archival caveat: Name, age, marriage, and Roseboro match the known family; neither husband nor firm is named on the schedule'
      ].join('\n')
    },
    'isoline-herring-griffin-1950-census.jpg': {
      sourceUrl: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-North_Carolina/43290879-North_Carolina-035205/43290879-North_Carolina-035205-0046.jpg',
      transcript: [
        '### 1950 U.S. CENSUS • ROSEBORO TOWN, SAMPSON COUNTY, NC',
        'Location and date: ED 82-22, Sheet 79, lines 7–8 & Sample Line 8 (frame 46), started April 13, 1950 by Essie Ray Moody',
        'Household (lines 7–8): Pleasant [St.] #5, serial 286; Griffin, James B., Head, W M 44, married, N.C., Poultry Processor, Poultry Farm (Own business O); Isolene H., Wife, W F 43, married, N.C., keeping house (H)',
        'Sample line 8: Same house a year ago (Yes); father & mother born U.S.; highest grade attended S11, finished Yes; attended school since Feb. 1 (No, 30 or over); 1949 income None',
        'Archival caveat: Uncommon given name, middle initial H, age, married surname, and Roseboro agree; maiden surname Herring is not written out and no diploma is named'
      ].join('\n')
    },
    'jacob-underwood-1859-clinton-trustees.pdf': {
      sourceUrl: 'https://irp.cdn-website.com/917908de/files/uploaded/FUMC%20Church%20History%202015.pdf#page=6',
      transcript: [
        '### FIRST UMC CLINTON, NC • CHURCH HISTORY (2015), PP. 5–7 (PDF PP. 1–3)',
        'Building committee & deed (p. 5): May 21, 1853 building committee L. C. Hubbard, Jacob Underwood, and Francis Pugh; July 5, 1854 deed ($10, 100×150 ft. Sampson St. lot from Alex E. McKoy & James H. Robinson) to trustees Langdon C. Hubbard, Jacob Underwood, Allmand H. McKoy, William L. Berry, and Sion B. Killett',
        'Separate 1858 report (p. 6): Oct. 6, 1858 report ($2,000 value, debts about $950) signed by L. C. Hubbard and Allmand A. McKoy — NOT Jacob Underwood (do not transfer $950 to 1859)',
        '### VERBATIM OCT. 7, 1859 TRUSTEES’ REPORT (P. 6 / PDF P. 2)',
        '> "The undersigned Trustees of the M.E. Church of Clinton beg leave to report as follows: Our church is nearly complete and will probably be finished the present month. Value of building and lot $2500. We have nearly sufficient funds raised and pledged to pay all of our debt and complete the building. Shall probably fall short between one and two hundred dollars. All of which is respectfully submitted. Clinton, October 7th, 1859, L.C. Hubbard, Jacob Underwood."',
        'Son Junius link (p. 7): Under 1862 — "This year Junius Underwood, son of Trustee Jacob Underwood, joined the church" (corroborating the May 27, 1915 News Dispatch memorial placing Junius’s Methodist entry at age ~14 / ~1862)',
        'Archival caveat: Later 2015 printed transcription (no autograph, no drafter attribution for collective wording); quarterly conference ordinal varies between editions (Third here vs. Second in NCCUMC edition) pending check of original 1852–1881 Sampson Circuit minutes'
      ].join('\n')
    },
    'richard-herring-1788-nc-house-petition-p108.jpg': {
      sourceUrl: 'https://archive.org/details/cu31924032284113/page/n119/mode/1up',
      transcript: [
        '### THE STATE RECORDS OF NORTH CAROLINA • VOL. XXI, PAGE 108 (NOV. 26, 1788)',
        'Proceedings: North Carolina House of Commons, Wednesday, November 26, 1788 (day heading on p. 106; Cornell scan n119)',
        '### VERBATIM HOUSE MINUTE (P. 108)',
        '> "Received from the Senate the Petition of John Devane & Richard Herring. Endorsed, read and referred to the Committee of Propositions and Grievances. The Petition being read was referred as by the Senate and returned."',
        'Dec. 5, 1788 concurrence (p. 177): House lists "On the Petition of John Devane and Richard Herring;" among reports returned with Senate concurrence (following Dec. 5 committee report pp. 168–169)',
        'Manuscript journal locators: NC State Archives GA.HRJ.66.27.005 frames 348, 531–532, 555; Senate GA.SJ.66.28.006 frames 260, 426',
        'Archival caveat: Printed House minutes — preserves no original petition text, signature, or autograph of Richard Herring'
      ].join('\n')
    },
    'richard-herring-nc-legislative-memo-p436.jpg': {
      sourceUrl: 'https://archive.org/details/cu31924032284113/page/n447/mode/1up',
      transcript: [
        '### THE STATE RECORDS OF NORTH CAROLINA • VOL. XXI, PAGE 436',
        'Section heading (p. 434): MEMORANDUM OF LEGISLATIVE PAPERS (Cornell scans n445–447)',
        'Placement (p. 436): Listed between "Rept. J. Humphries, himself." and "Rept. Robert Alexander, Colo. Dixon."',
        '### VERBATIM ENTRY (P. 436)',
        '> "Rept. J. Devane & R. Herring, Tim. Bloodworth."',
        'Manuscript journal variant: NC State Archives GA.HRJ.66.27.005 frame 599 transcribed as "Ditto J. Devan & R Herring / Tim: Bloodworth"',
        'Archival caveat: Undated legislative memorandum linking abbreviated petitioner names to Tim. Bloodworth without specifying authorship, receipt, or present custody'
      ].join('\n')
    },
    'rufus-geddie-herring-1939-davidsonian-qotw.jpg': {
      sourceUrl: 'https://open.davidson.edu/app_data/slurm-output-files/1939/19391130/PDFs/19391130_003.pdf',
      transcript: [
        '### THE DAVIDSONIAN (DAVIDSON COLLEGE, NC) • NOV. 30, 1939, PAGE 3',
        'Column and placement: Question of the Week, col. 1 lower section (between Gene Shannon and Bob Garvey)',
        'Subject listed: Geddie Herring, Sophomore',
        'Reported opinion summary: Proposes Davidson play V.M.I. in Winston on neutral ground for a future Thanksgiving Day football game',
        'Archival caveat: Reported campus-poll response with no byline or manuscript; keep preceding Winston-Salem answer (Gene Shannon) separate'
      ].join('\n')
    },
    'rufus-geddie-herring-1941-quips-cranks-junior.jpg': {
      sourceUrl: 'https://archive.org/download/quipscranks1941davi/quipscranks1941davi.pdf#page=41',
      transcript: [
        '### QUIPS AND CRANKS (DAVIDSON COLLEGE, NC) • 1941, JUNIORS, PAGE 37',
        'Page and placement: Printed p. 37 (PDF p. 41), bottom portrait row third from left; last four-name caption block on right',
        'Subject entry: RUFUS GEDDIE HERRING — Roseboro, N. C. — Pi Kappa Phi',
        'Roster cross-reference: Printed junior roster (PDF p. 247, upper right after D. N. Henderson) lists Herring, R. G., Roseboro, N. C.',
        'Archival caveat: Editorial yearbook caption and studio portrait (distinct from fraternity spread pp. 192–193); no student byline'
      ].join('\n')
    },
    'rufus-geddie-herring-1941-davidsonian-president.jpg': {
      sourceUrl: 'https://open.davidson.edu/app_data/slurm-output-files/1941/19410515/PDFs/19410515_001.pdf',
      transcript: [
        '### THE DAVIDSONIAN (DAVIDSON COLLEGE, NC) • VOL. XXVIII NO. 27, MAY 15, 1941, P. 1',
        'Column and heading: Front page, col. 6 mid-column — "Frats Choose Officers From Rising Seniors"',
        'Election summary: Pi Kappa Phi elected Geddy Herring of Roseboro, N.C., as president (succeeding Paul Bumbarger and Louis Hite)',
        'Follow-up confirmation: May 14, 1942 p. 1 reports Jack Wayman succeeding outgoing Pi Kappa Phi president Geddie Herring (page reads Pi Kappa Phi despite OCR "Phi Delta Theta")',
        'Archival caveat: Next sentence names John Crichton (Minden, La., Sigma Alpha Epsilon) as Davidsonian business manager — do not transfer that office to Herring'
      ].join('\n')
    },
    'martha-wooten-bryant-1925-gamecock-ywca.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/2012218660/1925-11-13/ed-1/seq-2.pdf',
      transcript: [
        '### THE GAMECOCK (UNIVERSITY OF SOUTH CAROLINA) • NOV. 13, 1925, PAGE 2',
        'Column and heading: Page 2, col. 1 above "Wedding Goes Big" — "Acts Score Big at Annual Y.W. Benefit Affair / Styles Vie With Wedding"',
        'Event summary: Annual Y.W.C.A. chapel benefit fashion review contrasting "days gone by" with modern styles, followed by a mock wedding',
        'Subject entry: Modern-group lineup lists "Inez Wooten, glorifying Ziegfeld" (with Margaret Cook, Ethel Ann McClure, Leora Johnsen, and Eleanor McGregor)',
        'Archival caveat: Contemporary campus performance report only; no script or authorship attributed (USC Florence identity matches Dec. 4, 1925 Gamecock)'
      ].join('\n')
    },
    'fred-bryant-jr-1934-camden-house-candidacy.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1934-07-06/ed-1/seq-5.pdf',
      transcript: [
        '### THE CAMDEN CHRONICLE (CAMDEN, SC) • FRIDAY, JULY 6, 1934, PAGE 5',
        'Column and heading: Col. 3 lower section (above DeKalb Pharmacy ad) — "For House of Representatives"',
        'Candidate announcement: First-person Democratic primary announcement addressed to Kershaw County voters seeking support for the S.C. House of Representatives',
        'Typeset signature: Frederic M. Bryant, Jr. (printed type only; no handwritten autograph)',
        'Context and caveat: Companion p. 1 profile links him to the Camden wood, ice, and coal trade (~6 yrs from Marion County; "new to politics" requires qualification against Aug. 1930 withdrawal; distinct from May 1936 notice)'
      ].join('\n')
    },
    'fred-bryant-jr-1938-camden-showroom.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn86063785/1938-04-22/ed-1/seq-1.pdf',
      transcript: [
        '### THE CAMDEN CHRONICLE (CAMDEN, SC) • FRIDAY, APRIL 22, 1938, PAGE 1',
        'Column and heading: Front page, col. 5 lower section — "To Build New Office"',
        'Subject and business: Announcement attributed to Fred M. Bryant, head of the Bryant Fuel Company, DeKalb Street just west of the railroad',
        'Planned construction: Move existing office back and erect a 30 × 20 ft brick-front building (wood-paneled interior, enclosed painted scales) with small business office and large showroom for refrigerators, heating, and air-conditioning equipment',
        'Archival caveat: Newspaper report of announced plans only; no design, architectural, or writing credit'
      ].join('\n')
    },
    'mary-pride-harris-herring-1926-durham-piano-recital.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/789638322/',
      transcript: [
        '### THE HERALD-SUN (DURHAM, NC) • APRIL 17, 1926, PAGE 3',
        'Headline: "Sophomore Class Heard in Recital / Piano and Vocal Selections on Program at Conservatory of Music"',
        'Venue and date: Annual sophomore recital at the Southern Conservatory of Music ("last evening," April 16 inferred)',
        'Program No. 1: Two-piano duet "Comedy Overture" (Bohm) — Mary Pride Harris listed first with Nettie Hudnell, Bettie C. Smith, Lucy Mae Sheffield, and Lois Cox',
        'Program No. 9: Piano solo "Second Valse Caprice" (Jackson) — Mary Pride Harris',
        'Archival caveat: Printed recital program only; no composition credit or conservatory entry year implied'
      ].join('\n')
    },
    'mary-pride-harris-herring-1927-durham-violin-recital.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/788426404/',
      transcript: [
        '### THE HERALD-SUN (DURHAM, NC) • DECEMBER 20, 1927, PAGE 6',
        'Headline: "Conservatory Pupils Present Last Recital"',
        'Venue and date: Final pre-Christmas recital of all departments at the Southern Conservatory of Music auditorium ("last night," December 19 inferred)',
        'Violin soloists: Listed alongside Annie Lou Thomasson, Henry Miller, Barron Morris, Elaine Childs, and Grace Paschall',
        'Ensemble presentation: Third violin (Grace Paschall 1st, Elaine Childs 2nd, Mary Pride Harris 3rd, Annie Lou Thompson 4th); piano department listed separately',
        'Archival caveat: Reported performance only; no composition credit or diploma implied'
      ].join('\n')
    },
    'odie-boone-herring-1948-eveningsun-dealers-vp.jpg': {
      sourceUrl: 'https://www.newspapers.com/image/369930910/',
      transcript: [
        '### THE EVENING SUN (BALTIMORE, MD) • JANUARY 17, 1948, PAGE 12',
        'Headline: "Used-Car Firms Here Organize"',
        'Association formed: Twenty-nine Baltimore-area used-car dealers organized the Associated Used-Car Dealers of Maryland (temporary headquarters 350 Fallsway), affiliating with the National Used-Car Dealers Association',
        'Officers elected: Joseph Phillips (president), Odie Herring (vice president), and Jerry Caplan (secretary-treasurer); addressed by national executive director William L. Schuman (committeeman Tim Bright)',
        'Archival caveat: Contemporary news report of elected office only; no speech attributed to Herring (matched via name, Baltimore, trade, and 1949 ads)'
      ].join('\n')
    },
    'ferdinand-davis-bryant-1911-signed-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9080/images/004753372_00490',
      transcript: [
        '### LAST WILL & TESTAMENT OF FERD D. BRYANT • MARION CO., SC ROLL 2750',
        'Instrument and dates: Signed original will dated July 6, 1911 (leaf 2 fr. 491 signed "Ferd D. Bryant [L.S.]"); admitted to probate in common form Aug. 7, 1911 before Judge P. B. Hamer on witness A. H. Buchan’s oath (co-witnesses A. M. Lewis & W. R. James; Ancestry index 265674 misreads "Fred" & July 6 probate)',
        'Item 1 (Bequest): Devises and bequeaths all property of every kind — real, personal, or mixed, choses in action, rights, and credits — to "my beloved daughter, Mrs. Eva B. Stackhouse"',
        'Item 2 (Executrix & Burial): Appoints Mrs. Eva B. Stackhouse sole executrix without bond, directing payment of debts and funeral expenses and interment "in the simplest Christian-like manner without display or ceremony of any kind beyond the simple church service"',
        'Archival caveat: Body penmanship unauthenticated; names neither parents, wife, nor son Fred M. Bryant — do not infer Eva was an only child, estrangement, or Stephen D. Bryant’s paternity from this instrument'
      ].join('\n')
    },
    'sidney-e-mcmillan-1877-tabernacle-po-app.jpg': {
      sourceUrl: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-535/M1126-535-1124.jpg',
      transcript: [
        '### POST OFFICE DEPT. SITE LOCATION REPORT • TABERNACLE, MARION CO., SC',
        'Source and stamp: NARA RG 28, M1126 roll 535, frame 1124 (Form 12); Department stamp "Feb 23 1878"; letterhead crosses out James W. Marshall for "[J.] N. Tyner"',
        'Addressee and signature: Addressed to "Mr. Sidney E. McMillan" c/o Marion C.H. postmaster; certified "this 9th day of Feb 1877" over apparent autograph "Sidney E. McMillan"',
        'Proposed office details: Tabernacle, Rowell Township, Marion County, S.C., on weekly route 14226 (Marion C.H. to Brittons Neck), 9½ mi SE of Marion C.H., 15 mi NW of Brittons Neck, 1 mi E of Catfish Creek, 12 mi NE of Great Pee Dee River, serving "about 400" residents',
        'Archival caveat: Answers certified by McMillan (penmanship of individual blanks unproven); preserve apparent Feb. 9, 1877 certification date alongside Feb. 23, 1878 receipt stamp and Feb. 26, 1878 M841 appointment'
      ].join('\n')
    },
    'sidney-e-mcmillan-1883-eulonia-pm-cert.jpg': {
      sourceUrl: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-535/M1126-535-0990.jpg',
      transcript: [
        '### POST OFFICE DEPT. SITE LOCATION REPORT • WALL TOWN / EULONIA, MARION CO., SC',
        'Source and dates: NARA RG 28, M1126 roll 535, frame 990 (Form 1004, Frank Hatton, First Asst. PMG, dated Apr. 25, 1883); applicant statement dated May 7, 1883; Department stamp "May 9 1883"',
        'Applicant and office: Proposed postmaster Edwin J. Wall for "Wall Town" (crossed out for "Eulonia"), Rowell Township, Marion County, route 14226, 4 mi SE of Tabernacle, est. 200 population',
        'Postmaster certification: Bottom line bears apparent autograph "S. E. McMillan P.M. / Postmaster at Tabernacle, S.C." certifying Wall’s statement',
        'Archival caveat: No separate date on McMillan’s certification; Wall’s responses and unsigned reverse diagram (fr. 991) are not assigned to McMillan'
      ].join('\n')
    },
    'joseph-boon-herring-1865-elmira-ar6-p150.jpg': {
      sourceUrl: 'https://archive.org/download/selectedrecordso0067unit/selectedrecordso0067unit.pdf#page=107',
      transcript: [
        '### ELMIRA PRISONER REGISTER A.R. 6 • NARA M598 ROLL 67, VOL. 222, PAGE 150',
        'Location and entry: Left page, 14th line — faint "Herring[s], J. B.", Regt. 20 NC, Co. F, Prisoner No. 7705, General Register ref. p. 206, received August 14, 1864 (by ditto)',
        'Release notation: Left margin reads "Released June 23-65"',
        'Cross-check conflict: Corroborates the June 23, 1865 release date on his Oath of Allegiance card while preserving the discrepancy against June 30, 1865 on the CMSR abstract from Register No. 2 (p. 206)',
        'Archival caveat: Prison clerk’s register entry only; carries no prisoner signature'
      ].join('\n')
    },
    'ralph-sherwood-bryant-1937-bohemian-editor.jpg': {
      sourceUrl: 'https://archive.org/download/bohemianyearbook2019woff/bohemianyearbook2019woff.pdf#page=7',
      transcript: [
        '### WOFFORD COLLEGE THE BOHEMIAN • 1937, EDITOR & SPONSOR PAGE (PDF P. 182)',
        'Subject and title: Inset portrait at lower right captioned "RALPH S. BRYANT, Editor" beneath full-page portrait of "Miss Sherwood Miles, Sponsor for The Bohemian"',
        'Volume context: Companion title, South Carolina foreword, dedication to Professors Bourne & Coates, and Class of ’39 closing memorial (Charles Porter & Julian Fowler) appear in institutional voice',
        'Archival caveat: Editorial masthead/sponsor spread only; supplies no individual byline on unsigned institutional text and proves no personal kinship to Miss Sherwood Miles'
      ].join('\n')
    },
    'fred-bryant-jr-1923-burroughs-diploma.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1923-06-14/ed-1/seq-3.pdf',
      transcript: [
        '### THE HORRY HERALD (CONWAY, SC) • THURSDAY, JUNE 14, 1923, PAGE 3',
        'Column and heading: Col. 5 — "School Comes To Its Close" (Burroughs High School closing exercises, June 7–8, 1923)',
        'Diploma list: Friday evening June 8 diplomas awarded to the graduating class of 12, listing "Frederick Bryant" fifth (following Henrietta Burbage; class president Jack Burroughs)',
        'Archival caveat: No middle initial or suffix on page and no diploma image; strong contextual match to Frederic M. Bryant Jr. aligning with the 1922 Burroughs debate (Fred M.) and Aug. 17, 1934 Conway graduation report'
      ].join('\n')
    },
    'frederick-morse-bryant-i-1936-ga-psc-home.jpg': {
      sourceUrl: 'https://dlg.galileo.usg.edu/data/dlg/ggpd/pdfs/dlg_ggpd_y-ga-bp800-b-pa1-b1935-h36.pdf#page=66',
      transcript: [
        '### 64TH REPORT OF THE GEORGIA PUBLIC SERVICE COMMISSION • 1936, PAGE 24',
        'Report date: Calendar year 1936 (Letter of Transmittal dated Atlanta, Georgia, January 7, 1937, PDF p. 43)',
        'Roster entry (col. 2): Below Ludowici Telephone Co. — "Home Telephone Company, F. M. Bryant, Gen. Mgr., Luthersville, Georgia"',
        'Comparison and caveat: Continues 1930–33 listings under Luthersville Telephone Co. (same initials, title, and town); distinguish C. S. Bryant (Gray Telephone Co., left col.); supplies no ownership proof, name-change filing, uninterrupted tenure proof, or autograph'
      ].join('\n')
    },
    'alan-m-rose-1959-usna-lucky-bag-p492.jpg': {
      sourceUrl: 'https://archive.org/download/luckybag1959unse/page/n495.jpg',
      transcript: [
        '### U.S. NAVAL ACADEMY THE LUCKY BAG • 1959, PAGE 492',
        'Department heading: "department of english, history, and government" (lower section, right column)',
        'Subject entry: "Alan M. Rose" (listed between Assistant Professor Arthur A. Richmond III / Lt. Chester F. Riegle and Associate Professor William H. Bussell)',
        'Archival caveat: No academic title printed beside Alan M. Rose’s name ("Associate Professor" on the following line belongs to William H. Bussell); corroborates 1958–59 USNA Annual Register Instructor listing'
      ].join('\n')
    },
    'mary-jane-parker-1886-advocate-memorial.jpg': {
      sourceUrl: 'https://newspapers.digitalnc.org/lccn/sn92072992/1886-05-12/ed-1/seq-5.pdf',
      transcript: [
        '### RALEIGH CHRISTIAN ADVOCATE • WEDNESDAY, MAY 12, 1886, PAGE 5',
        'Column and heading: Obituaries, col. 2, "UNDERWOOD" (between Anders and England), signed "J. T. KENDALL"',
        'Death report: "Mary J. Underwood, the beloved wife of Jacob Underwood, died very suddenly on the morning of the 9th of April, aged about 63 years" after retiring in usual health; husband and an unnamed daughter found her in distress',
        'Pastor context: June 30, 1886 Advocate (p. 4 col. 2) independently identifies Rev. J. T. Kendall, P. C., on the Clinton circuit',
        'Archival caveat: Age "about 63" (~1823) runs older than 1850 age 24 and 1880 age 53 (~1826–27); memorial states no maiden surname, specific cause of death, or burial place'
      ].join('\n')
    },
    'jacob-underwood-1851-clinton-postmaster-cert.jpg': {
      sourceUrl: 'https://newspapers.digitalnc.org/lccn/sn84020750/1851-05-24/ed-1/seq-3.pdf',
      transcript: [
        '### THE NORTH-CAROLINIAN (FAYETTEVILLE, NC) • MAY 24, 1851, PAGE 3',
        'Column and date: Col. 1, lower half — Clinton postmaster Josiah Johnson’s May 21, 1851 letter enclosing the May 20, 1851 Clinton citizens’ certificate',
        'Collective statement: Undersigned citizens certify they knew of no petition to remove Johnson beforehand and commend his faithful, accommodating service as postmaster',
        'Printed signatory: "Jacob Underwood" appears in the second name column directly below Warren Johnson, alongside L. C. Hubbard and other Clinton residents',
        'Archival caveat: Printed co-signatory of a collective statement only; establishes no original autograph, sole authorship, or party affiliation (reprinted May 30, 1851 in Wilmington Journal)'
      ].join('\n')
    },
    'rufus-king-herring-1880-halls-census.jpg': {
      sourceUrl: 'https://archive.org/download/10thcensus0981unit/10thcensus0981unit.pdf#page=760',
      transcript: [
        '### 1880 U.S. FEDERAL CENSUS • HALLS TOWNSHIP, SAMPSON COUNTY, NC, ED 195, PAGE 24D',
        'Enumeration header: Schedule 1, Halls Township, Sampson County, N.C., enumerated June 14, 1880 by Julius C. Hobbs (NARA T9 roll 981)',
        'Household (lines 17–19, dw. 217, fam. 279): "Herring, Rufus [K.?]", W, M, 32, married, farmer (NC/NC/NC); "Polina A.", W, F, 24, wife, keeping house (NC/NC/NC); "Vara", W, F, 1, daughter (NC/NC/NC)',
        'Neighborhood cross-check: Six households after Joel Jones (p. 23, fam. 273), aligning with the 1892 Hall’s registrar notice and 1898 year’s-support report',
        'Archival caveat: Enumerator schedule only; names no parents for Rufus or Polina and does not expand middle initial K.'
      ].join('\n')
    },
    'rufus-king-herring-1898-star-death.jpg': {
      sourceUrl: 'https://newspapers.digitalnc.org/lccn/sn84026537/1898-05-27/ed-1/seq-2.pdf',
      transcript: [
        '### THE MORNING STAR (WILMINGTON, NC) • FRIDAY, MAY 27, 1898, PAGE 2',
        'Column and heading: Col. 5, "SPIRITS TURPENTINE" (below King Paul item), credited to "Clinton Democrat"',
        'Death notice: "Mr. Rufus K. Herring died at his home in Herring’s township on Tuesday evening the 17th inst. He had been in declining health for a number of years and for the past few weeks failed rapidly"',
        'Chronology anchor: Establishes contemporary May 17, 1898 death date ahead of the Oct. 1, 1898 R. K. Herring year’s-support report and replaces approximate c. 1897 estimates from 1912 memorials',
        'Archival caveat: Gives no age, survivor list, or expanded middle name (original Clinton Democrat issue not located); distinct from the "Rufus Herring of Clinton" excursion notice on Aug. 12, 1898'
      ].join('\n')
    },
    'rufus-king-herring-1912-pauline-memorial.jpg': {
      sourceUrl: 'https://newspapers.digitalnc.org/lccn/sn78000736/1912-03-07/ed-1/seq-15.pdf',
      transcript: [
        '### RALEIGH CHRISTIAN ADVOCATE • THURSDAY, MARCH 7, 1912, PAGE 15',
        'Column and byline: Col. 1, "Herring", signed "G. T. SIMMONS"',
        'Death and church: "Sister Pauline A. Herring fell on sleep at her residence in Dunn, N. C., January 25, 1912, in her fifty-seventh year"; member of Hopewell Church, Newton Grove Circuit, buried at the old Sampson County homestead (Rev. Frank Culbreth officiating)',
        'Marriage and survivors: "In May, 1878, she was married to Rufus K. Herring, who preceded her to the grave thirteen years ago"; leaves three sons and six daughters, naming "Miss Kate, editor of the Orphans’ Friend, Oxford, N. C., and Miss Vara L., who, for several years, held a responsible position at Littleton Female College"',
        'Archival caveat: "Thirteen years ago" is an approximate interval (compare May 17, 1898 death notice and Feb. 1, 1912 News Dispatch "about fifteen years ago"); does not expand K. to King'
      ].join('\n')
    },
    'duncan-mcphail-1866-dower-answer.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384320_00839',
      transcript: [
        '### SAMPSON COUNTY ESTATE PAPERS • ISAIAH MCPHAIL ANSWER TO DOWER PETITION (MAY TERM 1866)',
        'Source and file: Sampson County Clerk of Superior Court estate file jacketed 1841 (Ancestry 9061, film 007384320, fr. 839)',
        'Name refutation: Defendant Isaiah McPhail answers "that the petition sets forth that the petitioner is the widow of Duncan C McPhail while this is not the truth but your petitioner avers that the petitioner was the widow of Duncan McPhail who was the father of Duncan C McPhail"',
        'Land averment: Further states "Duncan C McPhail did not die seized & possessed of the lands set forth in the petition — That it is true Duncan McPhail the father of this defendant did die seized & possessed of said lands but that his name was Duncan McPhail"',
        'Subscription and caveat: Bears struck counsel line ("Allmand A McKoy for defendant") and subscription "I. McPhail" beside a blank clerk jurat ("Sworn to & Subscribed before me ____ Clerk"); handwriting and administration of oath remain unverified'
      ].join('\n')
    },
    'joseph-herring-1880-widow-allowance.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007384325_00938',
      transcript: [
        '### SAMPSON COUNTY ESTATE PAPERS • JOSEPH HERRING WIDOW’S ALLOWANCE FINDING (APR. 9, 1880)',
        'Source and frames: Sampson County Estate Papers, Joseph Herring (Ancestry 9061, film 007384325, fr. 938–940 & detached concluding leaf fr. 916 shown here)',
        'Bound orphan finding: Commissioners report "the number of the family of the said Widow exclusive of herself are two children Ella Butler aged fourteen years and Ida Butler aged twelve years who are orphan children bound unto Joseph and Elizabeth Herring by Indentures"',
        'Deficiency and signatures: Assess a twenty-dollar deficiency to be paid by the personal representatives; dated "This 9th day of April 1880", signed by "Jas H Turlington J P" and commissioners "Thos L Owen" and "John Butler"',
        'Archival caveat: Describes legal apprenticeship/indenture placement of Ella and Ida Butler only — infer NO biological parentage from this allowance finding'
      ].join('\n')
    },
    'josiah-underwood-1854-will-register.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/004772414_00238',
      transcript: [
        '### SAMPSON COUNTY RECORDED WILL BOOK • PAGES 464–465, JOSIAH UNDERWOOD WILL (1854)',
        'Source and frames: Sampson County Recorded Wills, pp. 464–466 (Ancestry 9061 rec. 2426107, film 004772414, fr. 238 [pp. 464–465 shown] & fr. 240 [p. 466])',
        'Key provisions: Copies all eleven clauses of the March 24, 1854 will, including Item 3 ("I give to my son Jacob Underwood one Dollar in addition to what I have heretofore given him") and appointment of sons Thomas Underwood and Uriah Underwood as executors',
        'Index correction: Concluding p. 466 (fr. 240) confirms March 1854 execution and August Term 1854 probate order, directly refuting Ancestry’s erroneous "22 March 1852" index entry',
        'Archival caveat: Clerk’s recorded register copy of the loose original will (007640081 fr. 787–789) with no original autograph, no real-estate division, and no named wife or child’s mother'
      ].join('\n')
    },
    'alan-m-rose-1956-hullabaloo-fencing.jpg': {
      sourceUrl: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/7923495d-83d7-4f55-b082-00162f792bd9/content#page=107',
      transcript: [
        '### JOHNS HOPKINS UNIVERSITY THE 1956 HULLABALOO • FENCING, PAGE 106',
        'Source and section: The 1956 Hullabaloo (JScholarship), Fencing varsity review, printed p. 106 (PDF p. 107)',
        'Biographical text: Identifies the épée squad led by Maryland titlist Al Rose, noted as the previous season’s freshman fencing coach, alongside Tom Feher',
        'Team caption: Front-row roster names "Pierce, H.; Rose, A.; Fetsch, J.; Forte, J., captain; Heckman, R.; Carter, D." beneath Coach Cal Schlick’s back row',
        'Companion pages: Page 107 prints an action shot of Rose lunging in épée; p. 153 lists Rose, A. third from left in Phi Beta Kappa; p. 227 spells English senior "Allan M. Rose"',
        'Archival caveat: Student yearbook summary only; championship year requires Maryland division verification, and do not assign freshman lacrosse p. 172'
      ].join('\n')
    },
    'janie-herring-fisher-1940-census.jpg': {
      sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/nc/sampson-county/ed/82-15/m-t0627-02972-00403.jpg',
      transcript: [
        '### 1940 U.S. FEDERAL CENSUS • ROSEBORO, SAMPSON COUNTY, NC, ED 82-15, SHEET 3B',
        'Source and date: NARA T627 roll 2972, Little Coharie Twp., Roseboro Town, ED 82-15, Sheet 3B, Apr. 11, 1940',
        'Household (lines 59–61, hh 52): Mrs. Janie Fisher, married head, overwritten age faint 37, same house in 1935, with son (17) and daughter Iris (15)',
        'Informant and occupation: Apparent circled-X informant mark beside Janie’s name; listed as Asst. Manager in Chevrolet motor sales (~56 hrs/wk)',
        'Archival caveat: Recorded in enumerator’s hand without signature, husband’s name, or specific dealership title; compare 1950 retail auto sales bookkeeper entry'
      ].join('\n')
    },
    'rufus-geddie-herring-1945-iwo-jima-plan.jpg': {
      sourceUrl: 'https://catalog.archives.gov/id/139927847?objectPage=1',
      transcript: [
        '### UDT 14 IWO JIMA OPERATIONS REPORT • ENCLOSURE D FIRE SUPPORT PLAN (MAR. 1, 1945)',
        'Source and unit: NARA RG 38, Underwater Demolition Team 14 report (Feb. 17–28, 1945), NAID 139927847, Enclosure D (PDF p. 8 / frame 10)',
        'Tactical diagram: "FIRE SUPPORT AND COMMUNICATION PLAN — YELLOW 1 & YELLOW 2 BEACHES — IWO JIMA"',
        'Gunboat station: Assigns LCI(G)-449 (1,000 yds offshore, 40mm/20mm fire & rockets) off Yellow 2 with destroyer USS Bryant (DD-665, 3,000 yds) astern and LCI(G)-438 off Yellow 1',
        'Archival caveat: Depicts intended pre-invasion fire-support plan rather than battle track or individual casualties (para. 15 reports two attached UDT/Marine losses aboard 449)'
      ].join('\n')
    },
    'rosa-myrtle-herring-1930-census.jpg': {
      sourceUrl: 'https://archive.org/download/15thcensus1720unit/page/n439/scale/4.jpg',
      transcript: [
        '### 1930 U.S. FEDERAL CENSUS • ROSEBORO TOWN, SAMPSON COUNTY, NC, ED 82-12, SHEET 1B',
        'Source and date: NARA T626 roll 1720, Roseboro Town, ED 82-12, Sheet 1B, line 78 (left margin Apr. 3, 1930)',
        'Household (dw. 19, fam. 19): Herring, [initial unclear] Myrtle, widowed head, age 53, born NC, owns home valued at ~$3,000',
        'Occupation and class: "Boarding house keeper" in "Public" industry, class of worker O (own account)',
        'Archival caveat: Separate family 20 begins on line 79 in the same dwelling and includes two boarders on lines 82–83 — do not assign them to Myrtle personally or infer continuous operation across 1920–50'
      ].join('\n')
    },
    'troy-isaiah-herring-1946-signed-settlement.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/007397957_00154',
      transcript: [
        '### SAMPSON COUNTY ESTATE PAPERS • TROY I. HERRING FINAL ACCOUNT & FAMILY RATIFICATION (OCT. 31, 1946)',
        'Source and file: Sampson County Estate File 1007 (Ancestry 9061, film 007397957, fr. 154; Clerk approval fr. 155)',
        'Executrix statement: Susan G. Herring reports all debts paid except a $6,000 loan due her, identifying Troy M. Herring and Geddie Herring as the only children of Troy I. & Susan G. Herring and noting an agreement to settle the debt via real-estate division within 30 days',
        'Signed ratification: Both sons subscribe handwritten signatures ("Troy M. Herring" and "Geddie Herring") over typed names ratifying the final account and requesting Clerk F. C. Butler to record it',
        'Archival caveat: Joint typed confirmation (drafter/typist unknown) signed without "Rufus" or naval rank; proves inclusion in the settlement plan without showing completed deeds or individual shares'
      ].join('\n')
    },
    'ferdinand-davis-bryant-1874-observer-debut.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn86053067/1874-01-29/ed-1/seq-3.pdf',
      transcript: [
        '### THE CAMDEN JOURNAL (CAMDEN, SC) • THURSDAY, JANUARY 29, 1874, PAGE 3',
        'Column and heading: Col. 2 (above Acknowledgment) — "THE MARION OBSERVER"',
        'Debut review: Acknowledges receipt of "Vol. 1, No. 1, of this paper, published by Mr. Ferd D. Bryant, at Marion C. H.", succeeding Sidney E. McMillan’s Marion Crescent',
        'Platform summary: Summarizes the new journal’s stated conservative platform favoring retrenchment, public-education improvement, and temperance',
        'Archival caveat: Contemporary peer-newspaper notice only; supplies no issue date for Vol. 1 No. 1 and proves no authorship of unsigned later editorials (distinct from 1904–09 Marion Observer)'
      ].join('\n')
    },
    'mary-glenn-morse-1940-census.jpg': {
      sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/sc/marion-county/ed/34-7/m-t0627-03825-00245.jpg',
      transcript: [
        '### 1940 U.S. FEDERAL CENSUS • MARION TOWN WARD 3, MARION COUNTY, SC, ED 34-7, SHEET 4A',
        'Source and date: NARA T627 roll 3825, frame 245, Marion Town Ward 3, ED 34-7, Sheet 4A, Apr. 9–10, 1940',
        'Household (lines 27–30, 206 S. Main St.): Mary G. Foxworth, widowed head, 78, grade 8, born NC, same house in 1935, with stepdaughter Virginia F. Winders (33) and stepgrandchildren Catherine (19) and Howard (14)',
        'Informant mark: Line 27 bears the enumerator’s circled-X informant symbol beside Mary G. Foxworth’s name (under 1940 Instruction 446)',
        'Archival caveat: Recorded in the enumerator’s hand without personal signature, maiden surname, or parentage; links 1930 Main St. household directly to her 1948 obituary'
      ].join('\n')
    },
    'john-herring-1773-original-will.jpg': {
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9061/images/004755397_00575',
      transcript: [
        '### NEW HANOVER COUNTY LOOSE ORIGINAL WILL • JOHN HERRING (OCT. 23, 1773)',
        'Source and frames: New Hanover County Loose Wills (Ancestry 9061, film 004755397, fr. 575–577; fr. 576 shown here)',
        'Signature and witnesses: Bears flourished signature "John Herring" beside circular seal (NO Junior suffix; body penman unattributed) and three distinct witness hands ("Petticrew Moore", "Thomas [D]uff", "Niclas Richards")',
        'Bequests and deferral: Names son Richard (Sally, feather bed), daughters Sarah Treadwell & Martha Hawes (Jack paddy, feather bed), wife Rebecca (lifetime maintenance & conditional division deferral), and sole executor-son John (four enslaved people — folded woman read "Rose" in Book C p. 143 — plus Isaac, Ben, Jack & lands)',
        'Proof and caveat: Verso fr. 577 records April Court 1774 proof (leave abbreviated clerk hand open vs. Book C "John London") and inverted Sept. 1845 recording note; supplies no autograph, maiden name, maternity, or death date for Rebecca'
      ].join('\n')
    },
    'sidney-mcmillan-1860-marion-census.jpg': {
      sourceUrl: 'https://archive.org/download/populationschedu1223unix/page/n284.jpg',
      transcript: [
        '### 1860 U.S. FEDERAL CENSUS • MARION DISTRICT, SC, SCHEDULE 1, PAGE 281',
        'Source and date: NARA M653 roll 1223, frame n284, Marion District, SC, Schedule 1, p. 281 (stamped 141), Aug. 14, 1860',
        'Assistant marshal header: Enumerated by "S. E. McMillan, Ass’t Marshal" (probable self-enumeration; potentially a fair copy)',
        'Household (lines 33–37): Fam. 2167 / dw. ~2200 — Sidney E. McMillan (28, postmaster, $5,000 real / $3,000 personal, SC) & Adelaide McMillan (20, NC), both marked married within the year',
        'Other residents: John [C.?] McMillan (1, $3,500, SC), schoolteacher Elvira Sherwood (24, $1,000, NC), and farm laborer John H. [?] (26, SC)',
        'Archival caveat: Age 20 fits Oct. 31, 1839 against 1900’s Oct. 1840; schedule states neither informant nor family relationships among residents'
      ].join('\n')
    },
    'sidney-mcmillan-1866-freedmens-statement.jpg': {
      sourceUrl: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-007492067_00831',
      transcript: [
        '### FREEDMEN’S BUREAU DARLINGTON ENDORSEMENT BOOK VOL. 180 • PAGES 28 & 31 (JULY 1866)',
        'Source and register: Smithsonian NMAAHC / NARA RG 105, M1910 roll 71, Darlington Vol. 180, pp. 28 & 31 (Endorsement 28, NMAAHC-007492067_00831)',
        'Quoted statement (p. 28): Capt. George E. Pingree relays S. E. McMillan’s account of serving 19 days as magistrate on the Marion Freedmen’s Board under Capt. B. M. Redlon’s $3/day promise and meeting Redlon "on the Cars" (accounts in Redlon’s trunk)',
        'Endorsement (p. 31): Brt. Brig. Gen. Geo. W. Gile forwards the bill from Darlington requesting payment for Freedmen’s Board contract services',
        'Date variants and caveat: Left heading reads "July 4/65" (clerk error for 1866) and right "July 7/66" (claim pp. 4–5 give July 4 & 8, 1866); clerk copy of same recollection as Fold3 packet, later returned unpaid by Charleston (M869 r3 p. 207)'
      ].join('\n')
    },
    'rufus-king-herring-1891-po-location.jpg': {
      sourceUrl: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-431/M1126-431-0151.jpg',
      transcript: [
        '### POST OFFICE DEPARTMENT LOCATION PAPER NO. 1011 • HERRING, SAMPSON COUNTY, NC (1891)',
        'Source and frame: NARA RG 28, M1126 roll 431, frame 151 (object 68592440); departmental date July 23, 1891, office stamps Aug. 12 & Sept. 30, 1891',
        'Proposed office: Herring, Halls Township, Sampson County, NC, 4½ mi off twice-weekly route 13500 (Clinton–Clinton), 1½ mi W of Great Coharie, serving est. 150 residents',
        'Neighboring offices: Tippecanoe about 3 mi north, Beamans X Roads 4½ mi south, Hobton 6 mi east; nearest railroad Clinton & Warsaw Branch of W. & W. R.R.',
        'Signatures and caveat: Bears apparent autograph "Rufus K. Herring" as Proposed P.M. (certification date blank) and separate certification by Clinton postmaster "Clifton Ward"; other form entries unattributed'
      ].join('\n')
    },
    'rufus-king-herring-1891-po-map.jpg': {
      sourceUrl: 'https://catalog.archives.gov/medialz/dc-metro/rg-028/M1126/M1126-431/M1126-431-0152.jpg',
      transcript: [
        '### HAND-DRAWN SITE & ROUTE DIAGRAM • HERRING POST OFFICE, SAMPSON COUNTY, NC (1891)',
        'Source and frame: NARA RG 28, M1126 roll 431, frame 152 (object 68592441), reverse of Location Paper No. 1011 docketed "Herring, N.C."',
        'Mapped landmarks: Plots proposed Herring office beside Great Coharie creek with Tippecanoe, Hobton, Newton Grove, Blackman’s Mills, Timothy, McKoy, Mingo, Giles Mills, Hawley’s Store, Bass, Beaman’s X Roads, Keener, and Clinton',
        'Route annotation: Lower-left handwritten note reads "The red marks represent the proposed new route" (monochrome microfilm scan)',
        'Archival caveat: Topographer’s stamp Nov. 23 is not a signing date; diagram is uncredited and marks a proposed post office site rather than a surveyed residence'
      ].join('\n')
    },
    'rufus-king-herring-1891-po-register.jpg': {
      sourceUrl: 'https://catalog.archives.gov/medialz/microfilm-publications/M841-AppointmentsofPostmasters/30439_065480/30439_065480-00201.jpg',
      transcript: [
        '### SAMPSON COUNTY POSTMASTER APPOINTMENT REGISTER • PAGES 533–534 (HERRING, 1891–1904)',
        'Source and frame: NARA RG 28, M841 roll 95, frame 201 (object 78763342), Sampson County, North Carolina, pp. 533–534',
        'Herring office line: Fourth entry below Lydia records Rufus K. Herring appointed Oct. 15, 1891 and Paulina Herring appointed July 6, 1898 (both marked "c" for commissioned)',
        'Bulletin and closing notes: N.B. dates appear Feb. 17, 1896 and Nov. 15, 1898 (verify against Daily Bulletins); p. 534 logs "Mail to Newton Grove, 15 Sept. 04"',
        'Archival caveat: Official clerk’s register entry without autographs or stated kinship between Rufus K. and Paulina Herring'
      ].join('\n')
    },
    'jesse-bryant-1806-marion-deed.jpg': {
      sourceUrl: 'https://bmgen.com/document/scans/Deed_SC_Marion_Jesse_Bryan_William_Bryan_1806_Scans.pdf',
      transcript: [
        '### MARION DISTRICT REGISTERED DEED • JESSE BRYAN TO WILLIAM BRYAN, PAGE 297 (DEC. 6, 1806)',
        'Source and credit: Marion District, SC Deed Register p. 297 (scan courtesy Brent R. Brian and Martha M. Brian, BMGen)',
        'Conveyance: Jesse Bryan ("Jesse Brian" in margin) of Marion District conveys to William Bryan for $70 about 100 acres on the NW side of Sand Hill Bay (chain from Barnabas Watson / John Smith Senr. -> John Smith to Jesse Bryan)',
        'Execution and proof: Dated Dec. 6, 1806 ("Witness my hand & seal", witnesses Saml. Gasque & Bennet Flowers); Samuel Gasque swore Jan. 31, 1807 before Robt. Moody Q.U. that he saw Jesse Bryan sign',
        'Recording and caveat: Bottom line reads "Recorded 20 April 1816" (separate typed transcript prints 1846); clerk’s copy gives no autograph, kinship, middle initial, or wife’s dower release (provisional attribution)'
      ].join('\n')
    },
    'troy-isaiah-herring-1924-bell-v-danzer.pdf': {
      sourceUrl: 'https://static.case.law/nc/187/case-pdfs/0224-01.pdf',
      transcript: [
        '### NORTH CAROLINA SUPREME COURT • BELL v. DANZER, 187 N.C. 224–233 (FEB. 20, 1924)',
        'Source and appeal: 187 N.C. 224–233, 121 S.E. 448 (Harvard Caselaw Access Project), filed Feb. 20, 1924 on appeal from March Term 1923 of Sampson Superior Court',
        'Parties and venture: Names Troy I. Herring among four promoters (with W. A. Danzer, C. A. Trantum & Robert M. Rupp) of White Lake Lumber Company in Sampson County',
        'Petition and judgment: Reports Mar. 8, 1921 joint petition by Danzer & Herring to join White Lake (p. 225) and $17,500 recovery against the four promoters (p. 228), modified on appeal (pp. 232–233) to run interest from contract date and vacate $5,000 award against Bell',
        'Archival caveat: Published judicial report only (no signature, personal wording, or family ties); preserve Exhibit A date conflict (Mar. 18, 1918 on p. 228 vs. Mar. 16 on pp. 225, 229, 232)'
      ].join('\n')
    },
    'rufus-geddie-herring-1944-lci449-command.jpg': {
      sourceUrl: 'https://catalog.archives.gov/id/120323171?objectPage=95',
      transcript: [
        '### U.S. NAVY QUARTERLY MUSTER ROLL COVER • USS LCI(G)-449 (SEPT. 30, 1944)',
        'Source and form: NARA RG 24, Bureau of Naval Personnel, LCI(L) 449 Muster Rolls, NAID 120323171, frame 95 (object 120323266), NAVPERS 605',
        'Commanding officer approval: Bears handwritten signature "R. G. Herring Lt (jg) USNR" over typed Commanding Officer block dated Sept. 30, 1944 (forwarded Oct. 2, 1944, c/o FPO San Francisco)',
        'Executive officer certification: Certified by B. C. Yarbrough, Lt. (jg), USNR, Executive Officer; lists 2 roll pages, 12 change sheets, and 1 recapitulation sheet',
        'Archival caveat: Proves command of LCI(G)-449 by Sept. 30, 1944 (after W. V. Nash’s June 30 cover, refuting continuous Aug. 1943 claims); exact relief date remains open, and document date supersedes catalog label July 31, 1944'
      ].join('\n')
    },
    'fred-bryant-jr-1929-brooks-cadet.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1929-01-22/ed-1/seq-1.pdf',
      transcript: [
        '### THE WATEREE MESSENGER • JAN. 22, 1929, P. 1 (CAMDEN, SC)',
        'Publication: The Wateree Messenger (Camden, Kershaw County, SC), Vol. 45, No. 17, Jan. 22, 1929, p. 1 (Historic Newspapers of South Carolina)',
        'Flying cadet dispatch: Col. 4 ("Young Camden Man Made Flying Cadet", Washington, Jan. 20, signed P. H. McG.) reports War Dept. designation of Frederick M. Bryant, Jr. of Camden to begin aviation training at Brooks Field, San Antonio, TX on Mar. 1',
        'Local business and kin: Col. 1 ("Social and Personal Items") notes coal-yard operator Fred M. Bryant, Jr. away hunting while brother John Bryant filled in, plus Monday visit by Edward Bryant and Arthur DeLoache returning to Marion',
        'Archival caveat: Newspaper notice of proposed training assignment only (not the War Dept. order itself); pair with May 21, 1929 return report for proof of actual attendance'
      ].join('\n')
    },
    'fred-bryant-jr-1929-air-school-return.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1929-05-21/ed-1/seq-1.pdf',
      transcript: [
        '### THE WATEREE MESSENGER • MAY 21, 1929, P. 1 (CAMDEN, SC)',
        'Publication: The Wateree Messenger (Camden, Kershaw County, SC), Vol. 45, No. 43, May 21, 1929, p. 1 (Historic Newspapers of South Carolina)',
        'Air school return item: Col. 6 ("Social and Personal", below Mandeville item) reports F. M. Bryant, Jr., who had attended the government air school at San Antonio, TX, returned home',
        'Biographical weight: Contemporaneous press confirmation of actual attendance and return (going beyond the Jan. 22 designation notice)',
        'Archival caveat: Does not name Brooks Field, graduation status, rating, length of attendance, or reason for returning home'
      ].join('\n')
    },
    'fred-bryant-jr-1929-ice-house-ad.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1929-07-16/ed-1/seq-4.pdf',
      transcript: [
        '### THE WATEREE MESSENGER • JULY 16, 1929, P. 4 (CAMDEN, SC)',
        'Publication: The Wateree Messenger (Camden, SC), July 16, 1929, p. 4, upper half display ad (Historic Newspapers of South Carolina)',
        'Firm and operators: The Katherine DeLoache Coal Company ("Service and Courtesy" motto; Telephone No. 320 J), printing F. M. Bryant, Jr. at left and J. Edward Bryant at right',
        'Business notice: Announces same-day opening of an ice house run with the existing coal business on the Seaboard tracks on West DeKalb Street',
        'Archival caveat: Commercial announcement in firm voice paired with same-issue p. 1 news item (do not count as two independent witnesses; proves neither handwriting nor sole authorship)'
      ].join('\n')
    },
    'fred-bryant-jr-1930-magistrate-notice.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn86063784/1930-03-18/ed-1/seq-4.pdf',
      transcript: [
        '### THE WATEREE MESSENGER • MAR. 18, 1930, P. 4 (CAMDEN, SC)',
        'Publication: The Wateree Messenger (Camden, SC), Mar. 18, 1930, p. 4, col. 6 (Historic Newspapers of South Carolina)',
        'Candidacy notice: First-person Democratic primary announcement for Magistrate in DeKalb Township at Camden, signed in print "F. M. BRYANT, JR."',
        'Field context: Appears between fellow candidates C. B. Blyther and incumbent B. M. Smith (paired with p. 1 publisher list)',
        'Archival caveat: Typeset announcement only (no autograph); distinct 1930 campaign from which Bryant later withdrew (reported Aug. 22, 1930 in The Camden Chronicle)'
      ].join('\n')
    },
    'frederick-morse-bryant-i-1916-sumter-teachers.jpg': {
      sourceUrl: 'https://iiif-ha.galib.uga.edu/iiif/2/newspapers/batch_gu_corvus_ver01%2Fdata%2Fsn89053204%2F00393344398%2F1916011801%2F0106.jp2/full/2693,/0/default.jpg',
      transcript: [
        '### THE AMERICUS DAILY TIMES-RECORDER • JAN. 18, 1916, P. 6 (AMERICUS, GA)',
        'Publication: The Americus Daily Times-Recorder (Americus, GA), Tuesday, Jan. 18, 1916, p. 6, cols. 2–3, below cartoon (Georgia Historic Newspapers / UGA)',
        'Officers and committee: Minutes of Jan. 15, 1916 Sumter County teachers’ meeting called by Supt. W. S. Moore electing E. T. Moore chairman and F. M. Bryant of Huntington spring secretary, and naming F. M. Bryant, E. T. Moore & Miss Emma Wiggins to the program committee',
        'Program and appeal: Sets Feb. 19 discussion on English grammar plus written reports on reading, abolishing the public drinking cup, toothbrushes, playground games, discipline ("keeping in"), and patron visits; closes "There is no standing still..." and quoted maxim "Our character is our will, for what we will, we are."',
        'Printed signature: Signed in type "F. M. BRYANT, Secty." (strong indirect match from initials, teaching role & Huntington place bracketing son Ralph’s Aug. 14, 1915 birth; no full name, autograph, or claim of sole composition)'
      ].join('\n')
    },
    'sidney-mcmillan-1880-enumerator-cert.jpg': {
      sourceUrl: 'https://archive.org/details/populationsc18801235unit/page/n185/mode/1up',
      transcript: [
        '### 1880 U.S. CENSUS CLOSING CERTIFICATE • REAVES TWP., MARION CO., SC (JUNE 30, 1880)',
        'Source and sheet: NARA T9 Roll 1235, Supervisor’s Dist. 3, ED 100, Reaves Township, Marion County, SC, Page 59 / stamped 322, Received Aug. 2, 1880 (IA n185)',
        'Header signature: Enumerated "on the 30th day of June, 1880" and signed at upper right "S. E. McMillan" (matching pp. 1, 2, 14, 34 & 54 across June 1–29)',
        'Handwritten attestation: Lines 11–16 — "I certify that I have this day completed the enumeration of the district assigned me, and that the returns have been duly and truthfully made in accordance with law and my oath of office. / June 30th 1880 / S. E. McMillan / Enumerator." (bottom surname overlaps a dark mark)',
        'Archival caveat: Formulaic federal attestation matching initials, county, and letter forms on his May 1883 Tabernacle PM signature (pending full-name 1880 appointment/payroll); proves official responsibility for ED 100, not Reaves residence, sole penmanship of every field, or kinship to enumerated residents'
      ].join('\n')
    },
    'ferdinand-davis-bryant-1876-letter.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn84026893/1876-08-12/ed-1/seq-3.pdf',
      transcript: [
        '### THE HORRY WEEKLY NEWS • AUG. 12, 1876, P. 3 (CONWAYBORO, SC)',
        'Publication: The Horry Weekly News / Horry News (Conwayboro, SC), Aug. 12, 1876, p. 3 / seq. 3, col. 2 (South Carolina Historic Newspapers)',
        'Signed letter: "Mr. Editor:—Having to prepare a report for the State Convention and credentials for the delegates, besides a number of letters to write since my return from the Boro’, it has been impossible for me to furnish you with a report of the Monday’s meeting earlier. — FERD. D. BRYANT."',
        'Convention minutes: Following proceedings name J. R. Cooper and Ferd D. Bryant temporary and permanent secretaries of the Aug. 7 Horry County Democratic Convention (Green Sea asterisk limits his delegate election to Aug. 7)',
        'Archival caveat: Printed signature ends the opening note (no autograph); do not attribute the entire meeting account or collective resolutions individually to Bryant'
      ].join('\n')
    },
    'ferdinand-davis-bryant-1897-campaign-dialogue.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn93067841/1897-07-22/ed-1/seq-1.pdf',
      transcript: [
        '### THE COUNTY RECORD • JULY 22, 1897, P. 1 (KINGSTREE, SC)',
        'Publication: The County Record (Kingstree, Williamsburg County, SC), Vol. XIII, No. 22, July 22, 1897, p. 1 / seq. 1, cols. 3–4 (South Carolina Historic Newspapers)',
        'Reported speech: Under "THE CAMPAIGN MEETING / FERD D. BRYANT", reports Marion candidate Ferd D. Bryant addressing ~200 voters at Kingstree courthouse on free silver, tariff policy, and Confederate service',
        'Reported exchanges: Quotes Bryant rebutting D. W. McLaurin’s charge over an 1890 ticket ("his name was placed there without his knowledge or consent") and clarifying to J. E. Ellerbe that his remark targeted "some Southern Senators"',
        'Archival caveat: Newspaper reporter’s summary and quoted dialogue only (not an authenticated verbatim transcript; distinguish campaign allegations from proven conduct)'
      ].join('\n')
    },
    'mary-glenn-morse-1893-privett-visit.jpg': {
      sourceUrl: 'https://historicnewspapers.sc.edu/lccn/sn93067628/1893-01-05/ed-1/seq-3.pdf',
      transcript: [
        '### THE HORRY HERALD • JAN. 5, 1893, P. 3 (CONWAY, SC)',
        'Publication: The Horry Herald (Conway, SC), Thursday, Jan. 5, 1893, p. 3 / seq. 3, col. 1, "Local News" (South Carolina Historic Newspapers)',
        'Family visit notice: Reports "Mrs. [?] E. Morse, of Blakely, Ga., Mrs. F. D. Bryant, of Marion, and Mrs. P. H. Sasser, of Chadbourn, N. C., who are visiting their parents, Mr. and Mrs. W. H. Privett" visiting Mrs. W. L. Parker Monday and returning to Privetts Tuesday',
        'Archival caveat: Bridges Marion’s Mrs. F. D. Bryant to the Privett household (paired with Aug. 30, 1894 & Aug. 2, 1900 notices); do not assert the indistinct first initial before "E. Morse" or treat "parents" as proof of biological parentage or maiden surnames without Privett probate/marriage records'
      ].join('\n')
    },
    'alan-m-rose-1954-american-fencing-byline.pdf': {
      sourceUrl: 'https://www.fencingarchive.com/wp-content/uploads/magazines/af/AF%20Vol%2005%20Num%206%20-%201954-08.pdf#page=12',
      transcript: [
        '### AMERICAN FENCING • AUG. 1954, P. 12 ("MARYLAND" BY ALAN M. ROSE)',
        'Publication: American Fencing (Amateur Fencers League of America), Vol. 5, No. 6, August 1954, p. 12, upper left column (Fencing Archive)',
        'Byline and office: Printed "Maryland / By Alan M. Rose" (matching Oct. 1953 AFLA officer directory naming Alan M. Rose Maryland Divisional Secretary)',
        'Reported results: Lists Abbie Rose (Tri-Weapon) 1st in Women’s Open Prize Competition & 2nd in Divisional Women, and Alan M. Rose (Balto. YMCA) 3rd in Divisional Épée',
        'Archival caveat: Public sports-magazine byline only (adjacent Harrisburg, Nebraska, New England, Oregon & Wisconsin columns are by other writers)'
      ].join('\n')
    },
    'alan-m-rose-1955-hullabaloo-coach.jpg': {
      sourceUrl: 'https://jscholarship.library.jhu.edu/server/api/core/bitstreams/5afe20a0-e003-43ec-b84a-45b0f365738c/content#page=158',
      transcript: [
        '### THE 1955 HULLABALOO (JOHNS HOPKINS UNIVERSITY) • P. 157 (FRESHMAN FENCING)',
        'Publication: The 1955 Hullabaloo (Johns Hopkins University), p. 157 / PDF p. 158, lower photograph (JScholarship)',
        'Caption and role: "FENCING — Back row: Rose, A.; coach; Rosenbloom, F.; Zung, J.; Dietz, J.; Rountzounis, J.; Schenck, J.; manager; front row: Pierce, H.; Fetsch, J.; Panahay, F.; Feher, T.; Rivkin, J.; Berman, M.; Churchill, N."',
        'Companion text: Preceding p. 156 notes freshman fencers under coach Al Rose faced Navy plebes (22–5) and Valley Forge Military Academy (15–12)',
        'Archival caveat: Use lower photograph only (upper picture is freshman wrestling); yearbook caption lists "Rose, A.; coach" without independent facial authentication'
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
    { from: 'samuel-lang', to: 'caroline-bryant', type: 'spouse', label: 'm. Sept. 12, 2015' },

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

    // Gen 5 -> Gen 4 (MOH collateral branch: Rufus King Herring I -> Troy Isaiah Herring — proved by 1912 Paulina Herring memorial & admin)
    { from: 'rufus-king-herring-i', to: 'troy-isaiah-herring', type: 'parent' },

    // Gen 6 -> Gen 5 (Bryant)
    { from: 'stephen-d-bryant', to: 'ferdinand-davis-bryant', type: 'candidate-parent' },
    { from: 'martha-price', to: 'ferdinand-davis-bryant', type: 'candidate-parent' },
    { from: 'stephen-d-bryant', to: 'martha-price', type: 'spouse' },

    // Gen 6 -> Gen 5 (Herring — Joseph & Elizabeth Ann McPhail -> Joseph Boon; Joseph -> Rufus King I proved by 1880 estate)
    { from: 'joseph-herring', to: 'joseph-boon-herring', type: 'parent' },
    { from: 'elizabeth-ann-mcphail', to: 'joseph-boon-herring', type: 'parent' },
    { from: 'joseph-herring', to: 'rufus-king-herring-i', type: 'parent' },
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

    { from: 'josiah-underwood', to: 'jacob-underwood', type: 'parent' },
    { from: 'sabra-royal', to: 'jacob-underwood', type: 'candidate-parent' },
    { from: 'josiah-underwood', to: 'sabra-royal', type: 'spouse' },

    // Gen 8 -> Gen 7 (Bryant — Jesse -> William proved by 1818/1822 will)
    { from: 'jesse-bryant', to: 'william-h-bryant', type: 'parent' },
    { from: 'mourning-nancy-smith', to: 'william-h-bryant', type: 'candidate-parent' },
    { from: 'jesse-bryant', to: 'mourning-nancy-smith', type: 'spouse', label: 'm. c. 1770' },

    // Gen 8 -> Gen 7 (Herring, Warren, Underwood/Thornton — 1846 will, 1821 settlement)
    { from: 'richard-herring', to: 'jonathan-bruce-herring-i', type: 'candidate-parent' },
    { from: 'sarah-meredith-andrews', to: 'jonathan-bruce-herring-i', type: 'candidate-parent' },
    { from: 'richard-herring', to: 'sarah-meredith-andrews', type: 'spouse' },

    { from: 'isaiah-warren-i', to: 'pheroba-warren', type: 'parent' },

    { from: 'thomas-underwood', to: 'josiah-underwood', type: 'parent' },
    { from: 'sarah-sally-thornton', to: 'josiah-underwood', type: 'candidate-parent' },
    { from: 'thomas-underwood', to: 'sarah-sally-thornton', type: 'spouse', label: 'm. Mar. 10, 1783' },

    // Gen 9 -> Gen 8 (Herring & Thornton — Thomas Thornton -> Sarah Underwood proved by 1807 distribution)
    { from: 'john-herring-jr', to: 'richard-herring', type: 'parent' },
    { from: 'rebecca-loftin', to: 'richard-herring', type: 'candidate-parent' },
    { from: 'john-herring-jr', to: 'rebecca-loftin', type: 'spouse' },

    { from: 'thomas-thornton-ii', to: 'sarah-sally-thornton', type: 'parent' }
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
      year: '1847–48',
      sortYear: 1847,
      title: 'Isaiah Warren Sr. probate (Aug. 1847) vs. 1848 Revolutionary obituary',
      text: 'Sampson County Court proved Isaiah Warren Sr.’s Sept. 4, 1846 will (naming daughter Phereba McPhail) at August Term 1847, conflicting by one year with the Sept. 5, 1848 Fayetteville Weekly Observer obituary reporting he died Aug. 11, 1848 in his 99th year after refusing a Revolutionary pension.',
      branch: 'herring',
      personIds: ['isaiah-warren-i', 'pheroba-warren']
    },
    {
      id: 'tl-bh-1863-boon-herring-pow',
      year: '1863–65',
      sortYear: 1863,
      title: 'Gettysburg wound, Spotsylvania capture & Elmira release (June 1865)',
      text: 'Pvt. Joseph B. Herring (Co. F, 20th N.C.) was wounded at Cold Harbor, Chancellorsville, and Gettysburg (July 1863), captured near Spotsylvania May 12, 1864, transferred from Point Lookout to Elmira, and released in June 1865 (June 30 on Elmira Register No. 2, p. 206 vs. June 23 on his Oath of Allegiance card).',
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
      title: 'Lt.(jg) Rufus Geddie Herring, USS LCI(G)-449 & Medal of Honor',
      text: 'Seriously wounded commanding rocket gunboat USS LCI(G)-449 off Iwo Jima on Feb. 17, 1945 (NARA Battle Casualty Report), Lt.(jg) Rufus G. Herring received the Medal of Honor (official Navy photo NH 104043); 1880 and 1912 Sampson records now prove he was Odie Boone Herring’s second cousin.',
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
      text: 'Ric Bryant establishes the 100-acre Canaan and Concolor fir farm at 2605 Hunter Mill Rd. in White Hall, Maryland — named "3 Blessings" for children Carter, Rustin, and Freddy, where Carter later redesigned the kitchen and helped redesign some other rooms of the farmhouse, work featured in American Farmhouse Style.',
      branch: 'bryant',
      personIds: ['ric-bryant', 'caroline-bryant', 'rustin-bryant', 'jack-bryant']
    },
    {
      id: 'tl-bh-2015-sam-carter-wedding',
      year: '2015',
      sortYear: 2015,
      title: 'Marriage of Samuel Lang & Caroline "Carter" Bryant',
      text: 'Samuel Lang and Caroline "Carter" Bryant marry on September 12, 2015, uniting the Lang–Moag–Swanson–Plattner and Bryant–Herring–Powell family histories.',
      branch: 'core',
      personIds: ['samuel-lang', 'caroline-bryant', 'ric-bryant']
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
