/**
 * From Hartford to White Hall — Chapter 7
 * Part III: Where the Lines Meet
 * Chapter 7: Towson, Ruxton & Three Blessings (1960–2026)
 * Exclusive cast (8): margaret-powell-bryant, ric-bryant, missy-powell-adams,
 *   noby-powell, molly-powell-finney, caroline-bryant, rustin-bryant, jack-bryant.
 * Zero-dependency, file://-safe IIFE conforming to DATA_CONTRACT.md.
 */
(function (global) {
  'use strict';

  var B = global.BOOK_DATA = global.BOOK_DATA || {
    frontMatter: null,
    chapters: {},
    backMatter: null
  };

  B.chapters[7] = {
    id: 'ch7',
    number: 7,
    part: 3,
    title: 'Towson, Ruxton & Three Blessings',
    subtitle: 'Four Powell Siblings, Good Shepherd & White Hall',
    eraSpan: '1960–2026',
    personIds: [
      'margaret-powell-bryant',
      'ric-bryant',
      'missy-powell-adams',
      'noby-powell',
      'molly-powell-finney',
      'caroline-bryant',
      'rustin-bryant',
      'jack-bryant'
    ],
    epigraph: {
      text: 'Margaret Powell, daughter of Mr. and Mrs. Philip Noble Powell, of Towson, gives playful hug to Lambchop.',
      attribution: 'The Baltimore Sun',
      source: '“Children’s Fun At Easter,” photo by Richard Stacks, April 14, 1963'
    },
    lineageRibbon: {
      title: 'Where Both Lines Meet',
      anchor: 'Carter, Rustin & Freddy',
      caption: 'Four centuries of Powell–Rustin–Morris and Bryant–McMillan–Herring lines converge in Margaret and Ric’s 1985 marriage and continue into the next generation.',
      paths: [
        {
          branch: 'Powell · Rustin · Morris',
          nodes: [
            { label: 'Hooker & Whitman', dates: 'Ch. 1–2', inChapter: false },
            { label: 'Rustins of Omaha', dates: 'Ch. 3', inChapter: false },
            { label: 'Bishop Powell & Morris', dates: 'Ch. 4', inChapter: false },
            { label: 'Philip & Margie Powell', dates: 'Ch. 4', personId: 'philip-noble-powell', inChapter: false },
            { label: 'Margaret (Powell) Bryant', dates: 'm. 1985', personId: 'margaret-powell-bryant', inChapter: true, note: 'Molly, Missy & Noby' },
            { label: 'Carter, Rustin & Freddy', dates: 'Next Gen', personId: 'caroline-bryant', inChapter: true, isAnchor: true }
          ]
        },
        {
          branch: 'Bryant · McMillan · Herring',
          nodes: [
            { label: 'Catfish Creek & Sampson', dates: 'Ch. 5', inChapter: false },
            { label: 'Fred Jr. & Odie Herring', dates: 'Ch. 6', inChapter: false },
            { label: 'Fred III & Mary Bryant', dates: 'Ch. 6', personId: 'fred-bryant-iii', inChapter: false },
            { label: 'Ric Bryant IV', dates: 'm. 1985', personId: 'ric-bryant', inChapter: true, note: '3 Blessings Farm' },
            { label: 'Carter, Rustin & Freddy', dates: 'Next Gen', personId: 'caroline-bryant', inChapter: true, isAnchor: true }
          ]
        }
      ]
    },
    sections: [
      {
        id: 'ch7-opening',
        heading: null,
        blocks: [
          {
            type: 'paragraph',
            dropCap: true,
            text: 'On Easter Sunday, April 14, 1963, *The Baltimore Sun* ran a holiday photo feature titled “Children’s Fun At Easter.” Photographer Richard Stacks caught a young girl from Towson in an Easter dress, wrapping both arms around a woolly sheep while smiling broadly at the camera. The caption beneath the photograph was brief and exact: “Margaret Powell, daughter of Mr. and Mrs. Philip Noble Powell, of Towson, gives playful hug to Lambchop.” More than six decades later, the picture remains the most immediate archival doorway into the world where Margaret Cannon Rustin Powell grew up.'
          },
          {
            type: 'plate',
            id: 'ch7-plate-lambchop',
            filename: 'margaret-powell-1963-sun-lambchop.jpg',
            thumb: 'margaret-powell-1963-sun-lambchop.jpg',
            title: 'Margaret Powell and “Lambchop” (Easter Sunday, 1963)',
            year: '1963',
            caption: 'Young Margaret Powell of Towson photographed by Richard Stacks for *The Baltimore Sun*’s Easter Sunday feature, April 14, 1963.',
            credit: 'Sunpapers photo by Richard Stacks',
            citation: 'The Baltimore Sun, April 14, 1963, Sec. B, p. 12 (p. 64), Sunpapers photo by Richard Stacks.',
            transcript: '### THE BALTIMORE SUN • APRIL 14, 1963 (EASTER SUNDAY), SEC. B, P. 12 (P. 64)\nFeature: [Children’s Fun At Easter — Sunpapers photos by Richard Stacks]\nCaption: "Margaret Powell, daughter of Mr. and Mrs. Philip Noble Powell, of Towson, gives playful hug to Lambchop."\nScene: Young Margaret Powell in an Easter dress smiling broadly while wrapping her arms around a woolly sheep.',
            personId: 'margaret-powell-bryant',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Every word of Margaret’s maiden name — Margaret Cannon Rustin Powell, recorded on her July 1985 *Baltimore Sun* engagement notice — carried an ancestor into the Towson and Ruxton home of Philip Noble Powell and Margaret Glenn “Margie” (Morris) Powell. “Margaret Cannon” honored Richmond great-grandmother Margaret (Cannon) Spalding; “Rustin” honored Omaha-born grandmother Mary Wilkins (Rustin) Powell; and “Powell” bridged Lowndesboro, Alabama, to Baltimore’s Guilford and North Charles Street corridor, where grandfather Bishop Noble Cilley Powell served for twenty years (1943–1963) as ninth Bishop of Maryland before retiring.'
          },
          {
            type: 'crossRef',
            targetChapter: 4,
            text: 'For Philip Noble Powell (1930–2018) and Margie (Morris) Powell (1931–2026), from their 1954 Richmond wedding to Margie’s fifty years with the Maryland House and Garden Pilgrimage, see Chapter 4.'
          },
          {
            type: 'paragraph',
            text: 'All three Powell daughters attended St. Paul’s School for Girls in Brooklandville, where public alumnae rosters (*Connections through Innovation*, 2020–21, and *Spiritus*, Winter 2020–21) list Margaret Powell Bryant in the Class of 1978. Presented at Baltimore’s Bachelors Cotillon, she was listed by July 1985 as a master’s candidate at Johns Hopkins University — the Baltimore university where her father earned his engineering degree in 1960 and her uncle Dr. Thomas Hooker Powell earned his M.D. in 1962. She shared that Towson and Ruxton upbringing with siblings Mary Blair “Molly,” Priscilla Spalding “Missy,” and Philip Noble “Noby” Jr.'
          }
        ]
      },
      {
        id: 'ch7-powell-siblings',
        heading: 'Four Siblings: Molly, Noby & the Ruxton Circle',
        blocks: [
          {
            type: 'paragraph',
            text: 'The first of Philip and Margie’s children to appear in the Sunday society pages of *The Baltimore Sun* was Mary Blair “Molly” Powell. On Sunday, February 25, 1979, the newspaper placed a large portrait of Molly by photographer Leonard L. Greif Jr. at the head of page 66 under the headline “Miss Powell is engaged,” announcing her engagement to James McDonnell “Mac” Finney — a Gilman School graduate who attended Bowdoin College in Brunswick, Maine, and grandson of Johns Hopkins surgeon Dr. John M. T. Finney of Roland Park.'
          },
          {
            type: 'plate',
            id: 'ch7-plate-molly',
            filename: 'molly-powell-finney-1979-sun-engagement.jpg',
            thumb: 'molly-powell-finney-1979-sun-engagement.jpg',
            title: '“Miss Powell Is Engaged” — Mary Blair “Molly” Powell (1979)',
            year: '1979',
            caption: 'Lead engagement portrait by Leonard L. Greif Jr. and announcement in *The Baltimore Sun*, February 25, 1979, tracing Molly’s Richmond Morris and Guilford Powell grandparents alongside the Finney family.',
            credit: 'Portrait by Leonard L. Greif Jr. / The Baltimore Sun',
            citation: 'The Baltimore Sun, Sunday, February 25, 1979, p. 66 (Newspapers.com).',
            transcript: '### THE BALTIMORE SUN • SUNDAY, FEBRUARY 25, 1979, P. 66\nHeadline: Miss Powell is engaged (with large portrait by Leonard L. Greif Jr.)\nAnnouncement: Mr. and Mrs. Philip Noble Powell of Ruxton announce engagement of daughter Mary Blair Powell to James McDonnell Finney of Charlesmeade Rd., son of Dr. & Mrs. William H. M. Finney\nDetails: Bride-elect presented at Bachelors Cotillon, graduated St. Paul’s School for Girls, attended Stratford College (Danville, VA) & Towson State Univ.; granddaughter of late Mr. & Mrs. Owen Morris of Richmond and late Rt. Rev. Noble C. Powell (Bishop of Maryland) & late Mrs. Powell of Guilford. Groom graduated Gilman School and attended Bowdoin College (Brunswick, ME); grandson of late Mr. & Mrs. Auville Eager and late Dr. & Mrs. John M. T. Finney of Roland Park; June wedding planned',
            personId: 'molly-powell-finney',
            layout: 'wide'
          },
          {
            type: 'paragraph',
            text: 'The clipping maps Molly’s schooling — St. Paul’s School for Girls, Stratford College in Danville, Virginia, and Towson State University — alongside her Bachelors Cotillon presentation and both sets of late grandparents: Owen and Priscilla Morris of Richmond and Bishop and Mrs. Noble C. Powell of Guilford. Six years later, as Mrs. J. McDonnell Finney, Molly stood beside sister Missy as honor attendant at Margaret’s wedding at Good Shepherd.'
          },
          {
            type: 'paragraph',
            text: 'Philip and Margie’s only son, Philip Noble “Noby” Powell Jr., carried both his father’s and his grandfather’s names into a Baltimore career of his own. A graduate of Episcopal High School who attended Washington College, Noby married Anne Elizabeth “Betsy” Berndt of Monkton on June 14, 1986, at Old St. Paul’s Episcopal Church, with Philip Noble Powell Sr. standing as his son’s honor attendant.'
          },
          {
            type: 'plate',
            id: 'ch7-plate-noby',
            filename: 'noby-powell-1986-sun-wedding.jpg',
            thumb: 'noby-powell-1986-sun-wedding.jpg',
            title: 'Powell–Berndt Wedding at Old St. Paul’s (June 1986)',
            year: '1986',
            caption: '*The Baltimore Sun* announcement of the June 14, 1986 wedding of Philip Noble “Noby” Powell Jr. and Anne Elizabeth “Betsy” Berndt, with Philip N. Powell Sr. serving as his son’s honor attendant.',
            citation: 'The Baltimore Sun, Sunday, June 29, 1986, p. 123 (Weddings, Newspapers.com).',
            transcript: '### THE BALTIMORE SUN • SUNDAY, JUNE 29, 1986, P. 123 (WEDDINGS)\nHeadline: Powell–Berndt (with bridal portrait captioned "Mrs. P. N. Powell Jr.")\nWedding: June 14 [1986] at Old St. Paul’s Episcopal Church\nCouple: Anne Elizabeth Berndt (dau. of Mr. & Mrs. William E. Berndt of Monkton; St. Paul’s School for Girls, attending Notre Dame College) and Philip Noble Powell Jr. (son of Mr. & Mrs. Philip N. Powell of Ruxton; graduate of Episcopal High School, attended Washington College)\nHonor Attendants: Kathleen Berndt and the bridegroom’s father (Philip Noble Powell)',
            personId: 'noby-powell',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Over three decades in asset-management insurance — while also supporting Baltimore’s *Pride of Baltimore* maritime program — Noby rose from Senior Vice President at Willis (paraphrased in *Financial Advisor*, April 9, 2013, on transaction-monitoring software for advisers) to Managing Director and Practice Leader for Asset Management Insurance at Baltimore’s historic brokerage Maury, Donnelly & Parr, Inc. (est. 1875). Cited in *The Investment Lawyer* (June 2021) describing fund directors’ cyber-liability exposure as “vicarious at best,” profiled in the firm’s 2024 brochure, and quoted in April 2025 welcoming colleague Damian Clar, Noby works at the very same Baltimore firm as Samuel Lang’s maternal uncle Brendan Moag.'
          },
          {
            type: 'archivistNote',
            title: 'Documenting Noby Powell’s Public Record',
            status: 'strong-lead',
            summary: 'Wedding and career publications are verified; birth record omitted for living-person privacy.',
            body: [
              'Noby Powell’s June 14, 1986 wedding, Episcopal High and Washington College attendance, and specialty across Willis (2013) and Maury, Donnelly & Parr (2021–2025) are independently verified in print. No birth record is included under living-person privacy standards, so the Family Atlas marks his approximate birth span strong-lead. The 2013 *Financial Advisor* and 2021 *Investment Lawyer* articles cite him as an industry source rather than author.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch7-missy-tribute',
        heading: 'Priscilla Spalding “Missy” (Powell) Adams',
        blocks: [
          {
            type: 'paragraph',
            text: 'Among the four Powell siblings stood Priscilla Spalding “Missy” Powell — named for her Richmond grandmother Priscilla Moore (Spalding) Morris, and known to family, classmates, and colleagues for her directness, warmth, and entrepreneurial drive. Her death in Denver on April 17, 2026 — six months before her mother Margie’s passing that October — was felt from Colorado back to the Chesapeake Bay.'
          },
          {
            type: 'tribute',
            label: 'In Loving Memory',
            name: 'Priscilla Spalding “Missy” (Powell) Adams',
            dates: 'September 28, 1956 – April 17, 2026',
            subtitle: 'Sister, Sweet Briar Alumna, Gibson Island Sailor & Co-Founder of Themis Bar Review',
            portrait: {
              filename: 'missy-powell-adams-1982-sun-engagement.jpg',
              thumb: 'missy-powell-adams-1982-sun-engagement.jpg',
              title: 'Priscilla Spalding “Missy” Powell (May 30, 1982)',
              caption: 'Portrait and engagement announcement of Priscilla Spalding Powell and William Ross Adams in *The Baltimore Sun*, May 30, 1982.',
              citation: 'The Baltimore Sun, Sunday, May 30, 1982, p. E10 (p. 90), Newspapers.com.',
              transcript: '### THE BALTIMORE SUN • SUNDAY, MAY 30, 1982, P. E10 (P. 90, ENGAGEMENTS)\nHeadline: Adams–Powell (with portrait captioned "PRISCILLA POWELL")\nAnnouncement: Mr. and Mrs. Philip Noble Powell of Ruxton announce engagement of daughter Priscilla Spalding Powell to William Ross Adams of Roland Park, son of Mr. & Mrs. O. Ross Adams of Rochester, NY\nDetails: Bride-elect presented at Bachelors Cotillon, graduated St. Paul’s School for Girls & Sweet Briar College, catering sales manager at Baltimore Convention Center; prospective bridegroom graduated Brighton High School & Univ. of Rochester, department manager of evaluation services at Baker, Watts & Co.; September wedding planned'
            },
            paragraphs: [
              'Born in Baltimore on September 28, 1956, Missy graduated from St. Paul’s School for Girls in Brooklandville and followed her mother Margie south to Sweet Briar College. Pictured in the 1978 *Briar Patch* as a graduating senior, she earned her B.A. in May 1978 and stayed on in Sweet Briar’s Admission Office in 1978–79 as an admission counselor.',
              'Back in Baltimore, she was presented at the Bachelors Cotillon and worked as catering sales manager at the Baltimore Convention Center. Sailing at Gibson Island on the Chesapeake Bay introduced her to William Ross “Bubba” Adams — a Rochester, New York, native and University of Rochester graduate then with Baker, Watts & Co. *The Baltimore Sun* announced their engagement on May 30, 1982, ahead of a September wedding.',
              'In Baltimore, Missy and Bubba supported the Walters Art Museum (listed as Patrons in the 2007 Annual Report, where Missy also served as an Associate Member and later appeared under Active Affiliates of the Women’s Committee in 2013). Professionally, she moved from teaching into legal test preparation, working with BarBri before co-founding Themis Bar Review and helping transform online bar-exam preparation for law graduates nationwide.',
              'Making their home in Baltimore and Ruxton — where Missy served on the Church of the Good Shepherd vestry through January 2022 — she and Bubba raised two sons whose names honored both sides of her family: Philip, for her father Philip Noble Powell, and Whitman, for great-grandmother Mary “Mamie” Irving (Whitman) Powell, before moving later to Denver, Colorado, to be closer to their children and grandchildren. When Philip died in 2018, *The Baltimore Sun* captured Missy’s affectionate summary with a laugh: “He liked projects that he could only improve himself.”',
              'Her Sweet Briar Class of 1978 notes kept that same candor — calling full-time work a “total drag” in Winter 2007–08, and writing a year later after hearing Reunion ’08 news from Mary Page Stewart of wanting to see classmates and the extensive campus renovations. From Gibson Island to Denver, she is remembered for the directness, loyalty, and practical enterprise she brought to her family and her work.'
            ],
            closingLine: 'Baltimore, Gibson Island, Sweet Briar & Denver · 1956–2026'
          },
          {
            type: 'plate',
            id: 'ch7-plate-missy-sweetbriar',
            filename: 'missy-powell-adams-2008-sweetbriar-campus.jpg',
            thumb: 'missy-powell-adams-2008-sweetbriar-campus.jpg',
            title: 'Missy Powell Adams in the Sweet Briar Alumnae Magazine (Winter 2008–09)',
            year: '2008',
            caption: 'Class of 1978 note in *Sweet Briar Alumnae Magazine* (Vol. 80, No. 1, p. 49), capturing Missy’s interest in seeing classmates and campus renovations after hearing Reunion ’08 news from Mary Page Stewart.',
            citation: 'Sweet Briar Alumnae Magazine, Vol. 80 No. 1 (Winter 2008–09), p. 49, col. 2 (Internet Archive).',
            transcript: '### SWEET BRIAR ALUMNAE MAGAZINE (WINTER 2008–09, P. 49) — CONCISE EXTRACT\nSection & Subject: Vol. 80 No. 1, Class of 1978 notes, printed p. 49, col. 2 (scan 51), naming Missy Powell Adams in a Reunion ’08 paragraph\nReported Remark: Notes Missy heard Reunion ’08 news from Mary Page Stewart and expressed interest in seeing classmates and the extensive campus renovations and additions she kept hearing and reading about\nAudit Caveat: Class-correspondent mix of summary and brief first-person quotation (original correspondence unseen); mention of Reunion ’08 does not establish her attendance.',
            personId: 'missy-powell-adams',
            layout: 'inset'
          },
          {
            type: 'archivistNote',
            title: 'Archival Status of Missy Powell Adams’s Record',
            status: 'strong-lead',
            summary: '1982 engagement, Sweet Briar records, Good Shepherd vestry minutes, Walters rosters, and her 2026 obituary are archived; civil vital records and Themis corporate filings await copies.',
            body: [
              'Contemporary records verify Missy’s maiden name, St. Paul’s and Sweet Briar College graduation (May 1978 B.A. and 1978–79 Admission Counselor listing in the September 1978 catalog), 1982 engagement, 2003–14 Walters Art Museum annual reports (including 2007/2013 rosters), and a 2017 Church of the Good Shepherd (Ruxton) newsletter and 2020–22 vestry minutes; her April 2026 Horan & McConaty funeral-home obituary and a June 27, 2001 *Maryland Daily Record* lead naming her Baltimore BarBri director are also preserved in the research archive. Civil vital certificates, the exact year of her Walters Women’s Committee chairmanship, and corporate founding filings for Themis Bar Review remain uncaptured, so her profile stays marked strong-lead. The 2007–09 Sweet Briar class notes are correspondent summaries (original letters unseen; Reunion ’08 mention does not prove attendance).'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch7-good-shepherd-1985',
        heading: 'Two Trees Meet at Good Shepherd (1985)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Across Ruxton, another couple with Carolina roots was raising a family of their own: Frederic Morse “Fred” Bryant III (born in Camden, South Carolina, and raised on Towson’s Kingston Road) and Mary (Herring) Bryant (daughter of Towson car dealer Odie Boone Herring), classmates in Towson High School’s Class of 1951. Their son Frederic Morse “Ric” Bryant IV became the fourth consecutive bearer of the Frederic Morse Bryant name tracing back to Marion, South Carolina, and Mary Glenn Morse.'
          },
          {
            type: 'crossRef',
            targetChapter: 6,
            text: 'For Fred Bryant III and Mary (Herring) Bryant, test-pilot grandfather Frederic Morse Bryant Jr., and Carolina war heroes Ralph Sherwood Bryant and Rufus Geddie Herring, see Chapter 6.'
          },
          {
            type: 'paragraph',
            text: 'A Washington College alumnus and graduate of the Wharton Securities Industry Institute program, Ric followed his father into Baltimore finance — serving as a Director at Alex. Brown & Sons (where Fred III held securities registration from 1960 to 1994) before leading RCR Wealth Advisors of Janney Montgomery Scott LLC in Towson (FINRA CRD #1697941: Janney broker registration June 28, 2002; investment adviser December 16, 2004), honored on *Forbes* Best-in-State Wealth Management Teams. Outside finance, Ric has served as Past Vice Chair of Special Olympics Maryland, Past President of the Baltimore County Land Trust Alliance and the Pro Sports Chapter of Ducks Unlimited, board member of the Presbyterian Home of Maryland, and Director of the Loch Raven Skeet & Trap Club.'
          },
          {
            type: 'paragraph',
            text: 'On Sunday, July 14, 1985, *The Baltimore Sun* ran Margaret Powell’s portrait announcing her engagement to Frederic Morse Bryant 4th and noting plans for a September wedding. On Sunday, October 20, 1985, the *Sun* printed their formal wedding notice on page 14G: the marriage had been performed at the Episcopal Church of the Good Shepherd in Ruxton, with sisters Mrs. J. McDonnell Finney and Mrs. W. Ross Adams and Stephen Carney as honor attendants.'
          },
          {
            type: 'platePair',
            plates: [
              {
                id: 'ch7-plate-1985-engagement',
                filename: 'ric-bryant-1985-sun-engagement.jpg',
                thumb: 'ric-bryant-1985-sun-engagement.jpg',
                title: 'Bryant–Powell Engagement (July 14, 1985)',
                year: '1985',
                caption: 'Engagement portrait of Margaret Cannon Rustin Powell in *The Baltimore Sun*, July 14, 1985, announcing her betrothal to Frederic Morse Bryant 4th.',
                citation: 'The Baltimore Sun, Sunday, July 14, 1985, p. 10G (p. 118), Newspapers.com.',
                transcript: '### THE BALTIMORE SUN • SUNDAY, JULY 14, 1985, P. 10G (P. 118)\nHeadline: Bryant–Powell (with portrait of Margaret Powell)\nAnnouncement: Mr. and Mrs. Philip N. Powell of Ruxton announce the engagement of daughter Margaret Cannon Rustin Powell to Frederic Morse Bryant 4th of Falls Road, son of Mr. and Mrs. Frederic M. Bryant 3rd of Ruxton\nDetails: Bride-elect presented to society at Bachelors Cotillon and master’s candidate at Johns Hopkins University; prospective bridegroom is a graduate of Washington College; September wedding planned',
                personId: 'margaret-powell-bryant'
              },
              {
                id: 'ch7-plate-1985-wedding',
                filename: 'ric-bryant-1985-sun-wedding.jpg',
                thumb: 'ric-bryant-1985-sun-wedding.jpg',
                title: 'Bryant–Powell Wedding Notice (Oct. 20, 1985)',
                year: '1985',
                caption: 'Marriage announcement in *The Baltimore Sun*, October 20, 1985, recording the ceremony at the Episcopal Church of the Good Shepherd in Ruxton.',
                citation: 'The Baltimore Sun, Sunday, October 20, 1985, p. 14G (p. 138), Newspapers.com.',
                transcript: '### THE BALTIMORE SUN • SUNDAY, OCTOBER 20, 1985, P. 14G (P. 138)\nHeadline: Bryant–Powell\nAnnouncement: Marriage of Margaret Cannon Rustin Powell (dau. of Mr. & Mrs. Philip N. Powell of Ruxton) and Frederic Morse Bryant 4th (son of Mr. & Mrs. Frederic M. Bryant 3rd of Ruxton) performed at the Episcopal Church of the Good Shepherd\nHonor attendants: Mrs. J. McDonnell Finney, Mrs. W. Ross Adams (sisters of the bride), and Stephen Carney',
                personId: 'ric-bryant'
              }
            ],
            caption: 'July 14 and October 20, 1985 *Baltimore Sun* notices marking the engagement and Ruxton wedding of Margaret Cannon Rustin Powell and Frederic Morse Bryant IV. (The July notice anticipated a September wedding; the marriage announcement appeared in print on October 20 without stating the exact ceremony day.)'
          },
          {
            type: 'paragraph',
            text: 'Two trees that had crossed completely separate states for three to four centuries met at that Ruxton altar — Hartford, Plymouth, Salem, Lowndesboro, Omaha, Nashville, and Richmond on Margaret’s side; Catfish Creek, Marion, Sampson County, Omaha, and Towson on Ric’s. Once before, those two journeys had brushed the same city decades apart: Margaret’s Rustin forebears built, illuminated, and doctored Omaha from the 1860s through 1908, and thirty-five years later Ric’s grandfather Frederic Morse Bryant Jr. served in that same city as chief test pilot at the Glenn L. Martin bomber plant. It took another forty years in Baltimore County for their grandchildren to meet.'
          }
        ]
      },
      {
        id: 'ch7-three-blessings',
        heading: 'White Hall & 3 Blessings Christmas Tree Farm',
        blocks: [
          {
            type: 'paragraph',
            text: 'From Towson and Ruxton, Ric and Margaret’s family story moved north into the rolling countryside of White Hall in northern Baltimore County — an area where Ric’s uncle Adrian “Bud” Herring had already raised five children. There Ric became sole proprietor of a 100-acre Canaan and Concolor fir farm that he and Margaret co-host each holiday season: 3 Blessings Christmas Tree Farm.'
          },
          {
            type: 'paragraph',
            text: 'The farm’s name is a family portrait in two words. “3 Blessings” honors Ric and Margaret’s three children — Caroline “Carter,” James “Rustin,” and Frederic Jackson “Freddy” Bryant. For Margaret, co-hosting visitors on a hundred acres of Maryland evergreens carried forward her mother’s fifty years of Maryland horticulture and hospitality in a seasonal gathering place of her own.'
          },
          {
            type: 'paragraph',
            text: 'In time, the White Hall farmhouse itself became a collaborative family project. Eldest daughter Carter, building her career as a Baltimore-area interior designer, redesigned the farmhouse kitchen (in collaboration with ADR Builders and Hensel Road Woodworks) — creating a dedicated baking wall alongside open bar shelving — and helped redesign several additional rooms. Featured on the June/July 2025 cover of *American Farmhouse Style* and profiled online on October 20, 2026, in Emma Dorsey’s feature “A Maryland Tree Farm Rooted in Tradition and Design” (photographed by East & Lane / Keyanna Bowen), Carter summed up the practical warmth behind the bar shelving in a single line.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Redesigning the Kitchen & Farmhouse Interiors at Three Blessings',
            text: '…to make it easy for guests to fix their own drinks, pour themselves wine while the hosts were entertaining.',
            author: 'Caroline “Carter” Bryant',
            date: 'October 20, 2026',
            source: 'Emma Dorsey, “A Maryland Tree Farm Rooted in Tradition and Design,” American Farmhouse Style (photographed by East & Lane / Keyanna Bowen).',
            copyrightNote: 'Brief fair-use quotation from a post-1928 published interview (American Farmhouse Style, Oct. 20, 2026).'
          },
          {
            type: 'archivistNote',
            title: 'Chronology Note on 3 Blessings Christmas Tree Farm',
            status: 'strong-lead',
            summary: 'Public farm directories and the 2025–26 design coverage confirm the 100-acre White Hall farm; exact founding year remains approximate.',
            body: [
              'Public listings in the Maryland Christmas Tree Association directory and 3 Blessings Christmas Tree Farm’s own publications confirm the 100-acre White Hall, Maryland Canaan and Concolor fir farm, Ric Bryant’s proprietorship, and the naming of “3 Blessings” for Carter, Rustin, and Freddy. The June/July 2025 cover issue of *American Farmhouse Style* (released May 6, 2025) and Emma Dorsey’s October 20, 2026 online article independently document Carter Bryant’s kitchen and room redesign (without serving as a property deed or family vital record).',
              'The *c. 2000* founding estimate recorded in the Family Atlas timeline awaits exact land-deed or business-formation dates, and is therefore noted transparently as an approximate lead.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch7-next-generation',
        heading: 'Carrying the Names Forward: Carter, Rustin & Freddy',
        blocks: [
          {
            type: 'paragraph',
            text: 'Each of Ric and Margaret’s three children carried a piece of this four-hundred-year family history into the twenty-first century — not only in their given names, but in design, athletics, finance, and family life.'
          },
          {
            type: 'subheading',
            text: 'Caroline “Carter” Bryant'
          },
          {
            type: 'paragraph',
            text: 'Known to family and clients alike as Carter, Ric and Margaret’s eldest child built her career as a Baltimore-area interior designer — whose kitchen and interior redesign at her parents’ White Hall farmhouse was featured on the June/July 2025 cover and in the October 2026 online edition of *American Farmhouse Style*. On September 12, 2015, Carter married Samuel Lang, joining the Bryant, Herring, Powell, Rustin, and Morris branches to the Lang, Moag, Swanson, and Plattner archive — a union that sparked the systematic archival research behind the Bryant & Powell Family Atlas and, in turn, the book now in your hands.'
          },
          {
            type: 'subheading',
            text: 'James “Rustin” Bryant'
          },
          {
            type: 'paragraph',
            text: 'Middle child James “Rustin” Bryant carried the Rustin name of his maternal great-grandmother Mary Wilkins (Rustin) Powell forward another generation. On June 10, 2010, *The Baltimore Sun* named the Hereford High School senior attackman its All-Metro Boys Lacrosse Player of the Year after a state-record seven goals in Hereford’s 13–9 victory over River Hill for its third straight Class 3A-2A state title — capping 72 goals and 44 assists that spring, 129 goals and 72 assists career, and a 54–4 varsity record.'
          },
          {
            type: 'plate',
            id: 'ch7-plate-rustin',
            filename: 'rustin-bryant-2010-sun-lacrosse.jpg',
            thumb: 'rustin-bryant-2010-sun-lacrosse.jpg',
            title: 'Rustin Bryant — Baltimore Sun All-Metro Player of the Year (2010)',
            year: '2010',
            caption: 'Portrait by Gene Sweeney Jr. in *The Baltimore Sun* (June 10, 2010), honoring Hereford senior attackman Rustin Bryant after three consecutive state titles and a state-record seven goals in the 2010 final.',
            credit: 'Gene Sweeney Jr. / The Baltimore Sun',
            citation: 'The Baltimore Sun, Thursday, June 10, 2010, p. D6 (Varsity Spring All-Metro, Newspapers.com).',
            transcript: '### THE BALTIMORE SUN • THURSDAY, JUNE 10, 2010, P. D6 (VARSITY SPRING ALL-METRO)\nHeadline: Boys lacrosse — PLAYER OF THE YEAR: Rustin Bryant (Hereford, senior, attack)\nPhoto: Portrait by Gene Sweeney Jr. / Baltimore Sun\nHighlights: State-record 7 goals in Hereford’s 13–9 win over River Hill for its 3rd straight Class 3A-2A state title; 72 goals & 44 assists senior year (129 goals, 72 assists career); 54–4 varsity record with 3 state championships (13 goals in state title wins); committed to play lacrosse at the University of Maryland',
            personId: 'rustin-bryant',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'From Hereford, Rustin went on to play thirty-seven games as an attackman for the University of Maryland Terrapins (Class of 2014). Official Maryland 2012 men’s lacrosse game recaps preserve a delightful geographic coincidence: sophomore Rustin Bryant scored his first collegiate goal with 7:41 remaining in the fourth quarter off a feed from John Haus during the Terrapins’ February 18, 2012 opener — against Hartford, the very Connecticut city whose founding opened Chapter 1 of this story nearly four centuries earlier. Later that spring, the same team recaps credit him with the opening man-up assist in Maryland’s February 24 win at Georgetown and an assist on the tenth goal against Marist on March 10.'
          },
          {
            type: 'paragraph',
            text: 'After College Park, Rustin joined his father’s practice in Towson, serving as Assistant Vice President and financial advisor at RCR Wealth Advisors of Janney Montgomery Scott — making Baltimore wealth management a three-generation Bryant calling stretching from Fred III’s 1960 Alex. Brown registration through Ric to Rustin. He and his wife Anne are raising three daughters — Poppy, Mimi, and Eloise — opening the next generation of the story.'
          },
          {
            type: 'subheading',
            text: 'Frederic Jackson “Freddy” Bryant'
          },
          {
            type: 'paragraph',
            text: 'Youngest child Frederic Jackson “Freddy” Bryant — also affectionately listed as “Jack” in brother Rustin’s University of Maryland athletic biography — became the fifth consecutive generation to carry the family’s Frederic name, continuing the line from Marion’s Frederick Morse Bryant (I) and preserving the distinctive no-“k” Frederic spelling passed down through test pilot Frederic Jr., Fred III, and father Ric IV.'
          },
          {
            type: 'paragraph',
            text: 'Graduating from Penn State in 2016 (B.A. in Integrative Arts), Freddy built a UX/UI design and direction career professionally credited as Fred Bryant — founding Fred Bryant, LLC (2013–present) and serving at agency Moxie Sozo as UX & UI Designer (2019–21) and Director of UX & UI (2021–25). Moxie Sozo credits him for UI/UX Direction on five collaborative projects (Bubbies, Mauna Loa, LOVO Chocolate, Great Lakes Wellness, and Cave Pets) alongside a fifteen-project portfolio spanning brands such as Kodiak Cakes, Sierra Nevada, Visit Bend, and the City of Bend. In his October 2, 2024 Moxie Sozo essay “All Roads Lead to Brand Success,” he captured his outlook in a line that fits this book just as well.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'From “All Roads Lead to Brand Success”',
            text: 'Our consumers, audiences, and users are all people, even in our digital conversations.',
            author: 'Frederic Jackson “Freddy” Bryant (as Fred Bryant)',
            date: 'October 2, 2024',
            source: 'Moxie Sozo, “All Roads Lead to Brand Success” (published Oct. 2, 2024; updated Oct. 7, 2024).',
            copyrightNote: 'Brief fair-use quotation from a post-1928 published essay (Moxie Sozo, Oct. 2024).'
          },
          {
            type: 'subheading',
            text: 'Where the Archive Ends and Memory Takes Over'
          },
          {
            type: 'paragraph',
            text: 'Between Thomas Hooker’s 1636 journey to the Connecticut River and the Canaan and Concolor firs growing on a White Hall hillside in 2026 stand 127 documented relatives and four hundred years of American history. Archives excel at preserving the structural bones of those centuries: a 1647 Hartford will leaving a library to a son, a 1767 Stow will directing freedom for an enslaved servant named Boston, a 1774 Salem trade card, a Civil War prison register at Elmira, a 1908 Omaha inquest, a 1941 cathedral consecration photograph, a 1954 Richmond wedding certificate, and an Easter Sunday sheep named Lambchop.'
          },
          {
            type: 'paragraph',
            text: 'What no courthouse ledger or newspaper clipping can hold on its own are the living memories of the last seven decades — life inside Philip and Margie’s home in Ruxton, Pilgrimage tours and Sanibel Island winters, Missy’s days on the Chesapeake Bay, the 1985 wedding at Good Shepherd, the firs planted in White Hall, and the holiday tables still set today. Just past the Master Chronology and Cast of Characters at the back of this book waits one final section: **Family Keepsake — Photos & Memories to Add**. Those pages belong to you, Margaret, and to everyone who gathers at Three Blessings — ready for the photographs, captions, and family stories only you can tell.'
          }
        ]
      }
    ],
    sources: {
      summary: 'Primary Baltimore Sun society, feature, and sports archives (1963–2010), school and college publications, FINRA BrokerCheck filings, legal and trade press, and verified family notices.',
      items: [
        { label: 'The Baltimore Sun — “Children’s Fun At Easter” (Apr. 14, 1963)', detail: 'Sec. B, p. 12 (p. 64), photo by Richard Stacks', url: 'https://www.newspapers.com/image/376366108/' },
        { label: 'The Baltimore Sun — “Miss Powell Is Engaged” (Feb. 25, 1979)', detail: 'p. 66, portrait by Leonard L. Greif Jr.', url: 'https://www.newspapers.com/image/373393798/' },
        { label: 'The Baltimore Sun — Adams–Powell Engagement (May 30, 1982)', detail: 'p. E10 (p. 90)', url: 'https://www.newspapers.com/image/377730571/' },
        { label: 'The Baltimore Sun — Bryant–Powell Engagement & Wedding (1985)', detail: 'July 14, 1985, p. 10G & Oct. 20, 1985, p. 14G', url: 'https://www.newspapers.com/image/377758480/' },
        { label: 'The Baltimore Sun — Powell–Berndt Wedding (June 29, 1986)', detail: 'p. 123 (June 14, 1986 ceremony at Old St. Paul’s)', url: 'https://www.newspapers.com/image/378233366/' },
        { label: 'The St. Paul’s Schools & Spiritus (2020–21)', detail: 'Class of 1978 alumna listings for Margaret Powell Bryant', url: '' },
        { label: 'Sweet Briar College Publications & Walters Art Museum Reports (1978–2014)', detail: 'Sept. 1978 catalog, Briar Patch (1978–79), Alumnae Magazine Winter 2007–08 & 2008–09, Walters Annual Reports (2003–14, incl. 2007 & 2013)', url: '' },
        { label: 'FINRA BrokerCheck — Frederic Morse Bryant IV (CRD #1697941)', detail: 'Janney Montgomery Scott LLC Towson registrations (2002 & 2004)', url: 'https://files.brokercheck.finra.org/individual/individual_1697941.pdf' },
        { label: 'Financial Advisor (2013), The Investment Lawyer (2021) & Maury, Donnelly & Parr (2024–25)', detail: 'Public trade and firm citations for Philip Noble “Noby” Powell Jr.', url: '' },
        { label: 'The Baltimore Sun — All-Metro Boys Lacrosse Player of the Year (June 10, 2010)', detail: 'p. D6, portrait by Gene Sweeney Jr., and UMD 2011–14 men’s lacrosse records', url: 'https://www.newspapers.com/image/252375884/' },
        { label: 'American Farmhouse Style (2025–26) & 3 Blessings Tree Farm', detail: 'Emma Dorsey feature on Carter Bryant’s kitchen and room redesign (alongside the June/July 2025 cover issue); Maryland Christmas Tree Association directory', url: 'https://americanfarmhousestyle.com/a-maryland-tree-farm-rooted-in-tradition-and-design/' },
        { label: 'Moxie Sozo & Frederic Jackson Bryant Public Portfolio (2024–26)', detail: '“All Roads Lead to Brand Success” (Oct. 2, 2024), 2024–26 résumés & agency UI/UX credits', url: 'https://moxiesozo.com/ideas/all-roads-lead-to-brand-success' }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
