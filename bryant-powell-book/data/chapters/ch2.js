/**
 * Chapter 2: Pulpits, Reformers & the Road South (1780s–1913)
 * Part I — Margaret's Heritage
 * Zero-dependency, file://-safe global registration per DATA_CONTRACT.md.
 */
(function (global) {
  'use strict';
  var B = global.BOOK_DATA = global.BOOK_DATA || {
    frontMatter: null,
    chapters: {},
    backMatter: null
  };

  B.chapters[2] = {
    id: 'ch2',
    number: 2,
    part: 1,
    title: 'Pulpits, Reformers & the Road South',
    subtitle: 'Farmington, Paris, Haverhill, Vermont, and Lowndesboro',
    eraSpan: '1780s–1913',
    personIds: [
      'timothy-cowles',
      'catherine-deming',
      'raymond-hoyt-seeley',
      'catharine-lucina-cowles',
      'george-calvin-how',
      'frances-hooker-seeley',
      'simeon-dickerman',
      'james-rustin',
      'sarah-louise-dickerman',
      'seymour-powell-sr',
      'seymour-powell-jr',
      'martha-ursula-cowling',
      'seymour-h-powell',
      'rev-william-rice',
      'charlotte-huddleston-rice',
      'josephine-judson-rice',
      'daniel-whitman',
      'sarah-kast',
      'james-kast-whitman-sr',
      'mary-brown-mccall',
      'benjamin-shelley-powell',
      'mary-whitman-powell'
    ],
    epigraph: {
      text: 'In this respect, as in all others, the rule of action will be — ‘in essentials unity, in non-essentials charity.’',
      attribution: 'Rev. Raymond Hoyt Seeley, D.D.',
      source: 'Letter to The Springfield Daily Republican on the American Chapel in Paris, January 18, 1858'
    },
    lineageRibbon: {
      title: 'How This Chapter Connects to Margaret',
      anchor: 'Margaret (Powell) Bryant',
      caption: 'Dashed connectors mark candidate-parent bridges awaiting a final primary link; solid lines represent directly proved parent–child steps (note that Mamie Powell’s Whitman–Kast maternal ancestry is also a candidate-parent bridge).',
      paths: [
        {
          branch: 'Cowles → Seeley → How',
          nodes: [
            { label: 'Maj. Timothy Cowles', dates: '1784–1858', personId: 'timothy-cowles', inChapter: true, note: 'm. Catherine Deming' },
            { label: 'Catharine L. Cowles', dates: '1817–1854', personId: 'catharine-lucina-cowles', inChapter: true, note: 'm. Rev. R. H. Seeley' },
            { label: 'Frances Seeley How', dates: '1846–1913', personId: 'frances-hooker-seeley', inChapter: true, note: 'm. George C. How' },
            { label: 'Grace How Rustin', dates: 'Ch. 3', inChapter: false },
            { label: 'Mary Rustin Powell', dates: 'Ch. 4', inChapter: false },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        },
        {
          branch: 'Dickerman → Rustin',
          nodes: [
            { label: 'Simeon Dickerman', dates: '1766–1841', personId: 'simeon-dickerman', inChapter: true, uncertain: true },
            { label: 'Sarah Dickerman Rustin', dates: '1801–1890', personId: 'sarah-louise-dickerman', inChapter: true, note: 'm. James Rustin' },
            { label: 'Sen. C. B. Rustin', dates: 'Ch. 3', inChapter: false },
            { label: 'Dr. Frederick Rustin', dates: 'Ch. 3', inChapter: false },
            { label: 'Mary Rustin Powell', dates: 'Ch. 4', inChapter: false },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        },
        {
          branch: 'Powell, Rice & Whitman',
          nodes: [
            { label: 'Seymour Powell Sr. & Jr.', dates: 'c. 1748–by 1845', personId: 'seymour-powell-sr', inChapter: true, uncertain: true, note: 'm. Martha U. Cowling' },
            { label: 'Seymour H. Powell', dates: '1817–1902', personId: 'seymour-h-powell', inChapter: true, note: 'm. Josephine Rice' },
            { label: 'Shell & Mamie Powell', dates: '1859–1928 / 1857–1942', personId: 'benjamin-shelley-powell', inChapter: true, note: 'Whitman–Kast bridge' },
            { label: 'Bishop Noble C. Powell', dates: 'Ch. 4', inChapter: false },
            { label: 'Philip Noble Powell', dates: 'Ch. 4', inChapter: false },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        }
      ]
    },
    sections: [
      {
        id: 'ch2-opening',
        heading: null,
        blocks: [
          {
            type: 'paragraph',
            dropCap: true,
            text: 'In the century after the Revolution, the New England lines traced in Chapter 1 fanned out across the continent and across the Atlantic. In Connecticut and Massachusetts, the Cowles, Seeley, and How families built town savings banks, Congregational pulpits, and shoe factories — sending one minister to open the American Chapel in Paris. From Mount Carmel, the Dickermans climbed into Vermont’s Green Mountains, married into the Rustins of Wallingford, and headed west toward Iowa and Omaha. Meanwhile, the Whitmans and Kasts moved south through Virginia and Tennessee into Alabama, where they met Georgia-born planters and Methodist Protestant preachers settling the Black Belt around Lowndesboro.'
          },
          {
            type: 'paragraph',
            text: 'By December 1890, two of those streams had joined inside Lowndesboro’s Baptist church, uniting the Powells and Rices of Alabama with the Whitmans of Salem and Stow. In Haverhill, Massachusetts, the third stream was preparing to cross the plains to Nebraska.'
          }
        ]
      },
      {
        id: 'ch2-farmington-paris-haverhill',
        heading: 'Farmington, Paris, and the Shoe Factories of Haverhill',
        blocks: [
          {
            type: 'paragraph',
            text: 'In Farmington, Maj. Timothy Cowles (Apr. 24, 1784 – Apr. 26, 1858) — proposed son of Lt. Col. Isaac Cowles and Lucina Hooker — rose through the 15th Regiment’s Grenadier Company until the Connecticut General Assembly appointed him Major in May 1815. Around the close of the War of 1812, young carpenter Chauncey Jerome (later a noted American clockmaker) helped Capt. Selah Porter build Major Cowles’s Federal house at 87 Main Street, an episode Jerome recalled in his 1860 autobiography. Today part of Miss Porter’s School, that house is marked on the Connecticut Freedom Trail for a local tradition that Timothy and his wife Catherine (Deming) Cowles (Feb. 5, 1787 – Oct. 30, 1859) sheltered Kagne, one of the freed African children from the *Amistad*, during the captives’ 1841 stay in Farmington.'
          },
          {
            type: 'paragraph',
            text: 'Connecticut registers track Timothy’s long civic career: Farmington representative in the House (1834, 1838, 1839, 1843, 1844), 3rd District State Senator elected in 1835 by twenty-one votes (1,331 to 1,310) and serving ex officio on the Yale College Corporation in 1836, and president of the Farmington Savings Bank from its 1851 incorporation as deposits grew from $1,698 across sixty-three depositors to $10,422 across 194 by 1853. Enumerated in 1850 with $35,000 in real estate alongside Catharine (63), he died in Farmington on April 26, 1858 at seventy-four; Catherine died there October 30, 1859 at seventy-two (printed as age 73 in the *Hartford Courant*).'
          },
          {
            type: 'plate',
            id: 'ch2-plate-timothy-cowles-bank',
            filename: 'timothy-cowles-1852-farmington-savings-bank.jpg',
            title: 'Farmington Savings Bank Return — President Timothy Cowles (1852)',
            year: '1852',
            caption: 'Row 6 of the 1852 Connecticut Register records the inaugural year of the Farmington Savings Bank (incorporated 1851), naming Timothy Cowles as President and Simeon Hart as Treasurer, with 63 depositors and $1,698 in deposits.',
            credit: 'The Connecticut Register for 1852, p. 175',
            citation: 'The Connecticut Register for 1852 (Hartford: Brown & Parsons, 1852), "Savings Banks and Societies," p. 175, row 6 (Internet Archive)',
            transcript: '### THE CONNECTICUT REGISTER FOR 1852 (P. 175 — SAVINGS BANKS AND SOCIETIES)\nPublication: The Connecticut Register: Being a State Calendar of Public Officers and Institutions in Connecticut, for 1852 (Hartford: Brown and Parsons, 1852), "Savings Banks and Societies — Annual Meetings in June," p. 175 (scan n792)\nOfficers Table (Row 6): Farmington | Inc. 1851 | President: Timothy Cowles | Treasurer: Simeon Hart\nDeposits Table (Row 6): 63 Depositors | $1,698 Deposits | $1,698 Deposited During the Year (Withdrawn, Expenses, and Dividends blank in inaugural year)\nCompanion 1853 Return: The 1853 Register (pp. 170–171) again lists President Timothy Cowles and Treasurer Simeon Hart with 194 depositors and $10,422 in deposits\nAudit Caveat: Printed institutional return without personal signature or authorship of figures; check original bank charter and 1851–53 board minutes against Hurlburt’s retrospective 1851–53 term (p. 210).',
            personId: 'timothy-cowles',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Their daughter Catharine Lucina (Cowles) Seeley (Mar. 21, 1817 – May 19, 1854) — listed with her parents on the American Tract Society’s Farmington life-member rolls in 1836 and 1838 — married Rev. Raymond Hoyt Seeley, D.D. (Feb. 19, 1812 – Sept. 7, 1885) in October 1843. Born in Norwalk, Connecticut, to Rufus Seeley and Nancy Raymond, Raymond graduated from the University of the City of New York (NYU) in 1839 (A.M. 1842, D.D. 1864) and Union Theological Seminary in 1842 — not Yale. After a pastorate in Bristol, Connecticut, the Seeleys moved to Springfield, Massachusetts, where the 1850 census listed Raymond (38), Catharine (33), Jenett D. (6), and Frances Hooker Seeley (4). On May 19, 1854, Catharine died in Springfield in childbirth at thirty-seven — a death entry (#40, long misindexed online as "Catharin L Suley") explicitly naming Timothy Cowles as her father.'
          },
          {
            type: 'paragraph',
            text: 'On Wednesday, January 2, 1856, Seeley preached the Massachusetts Annual Election Sermon before Governor Henry J. Gardner and the Legislature at Boston’s Old South Church. Speaking on 2 Samuel 23:3–4 ("The Character and Influence of Good Rulers"), he reminded officials — in the *Springfield Daily Republican*’s summary — that they "should fear something besides the caucus," contrasting Washington with Napoleon; the House ordered 4,000 copies printed. Remarried to Frances B. Stiles in November 1857, Seeley sailed aboard the steamer *Fulton* on February 6, 1858 to serve as chaplain of the American Chapel on the Rue de Berri in Paris. Before embarking, he sent a signed letter to the *Republican* setting out the chapel’s ecumenical rule, and on May 2, 1858 he dedicated it with his sermon *Christian Unity*. Writing from Paris that July in New York’s *The Evangelist*, Henry M. Field ("H. M. F.") praised Seeley’s tact, bipartisan liturgy, and visits to American medical students and sick travelers. Years later, Seeley laughed in a footnote that Paris tradesmen insisted on billing him as "M. Zilet."'
          },
          {
            type: 'plate',
            id: 'ch2-plate-seeley-sermon',
            filename: 'raymond-hoyt-seeley-1856-election-sermon.jpg',
            title: 'Title Leaf of Rev. Raymond H. Seeley’s Massachusetts Election Sermon (1856)',
            year: '1856',
            caption: 'Printed in Boston under House orders for 4,000 copies, Seeley’s January 2, 1856 Election Sermon settles the delivery year against an erroneous 1857 date printed in an 1865 ministerial sketch.',
            credit: 'British Library copy (BL:A0021938911)',
            citation: 'Raymond H. Seeley, A Sermon Delivered Before His Excellency Henry J. Gardner... at the Annual Election, Wednesday, Jan. 2, 1856 (Boston: William White, 1856), title, House orders & pp. 7–31 (British Library BL:A0021938911 / Google Books)',
            transcript: '### MASSACHUSETTS ANNUAL ELECTION SERMON — TITLE LEAF (BOSTON, JAN. 2, 1856)\nTitle Leaf: "A SERMON DELIVERED BEFORE HIS EXCELLENCY HENRY J. GARDNER, GOVERNOR, HIS HONOR SIMON BROWN, LIEUTENANT-GOVERNOR, The Honorable Council, AND THE LEGISLATURE OF MASSACHUSETTS, AT THE ANNUAL ELECTION, WEDNESDAY, JAN. 2, 1856."\nAuthor & Imprint: "By RAYMOND H. SEELEY, Pastor North Congregational Church, Springfield. / BOSTON: WILLIAM WHITE, PRINTER TO THE STATE. 1856." (British Library copy BL:A0021938911, shelfmark 4485.a.5.)\nHouse Orders (pp. 3 & 5): Jan. 3, 1856 committee (Pollard, Conant, Temple; W. E. P. Haskell, Clerk) requested copy for publication; Jan. 15, 1856 Andrew Pollard reported compliance and the House ordered 4,000 copies printed\nScripture & Argument (pp. 7–31): Opens on 2 Samuel 23:3–4 (both verses, correcting the Jan. 3 newspaper sketch citing only v. 3); p. 9 states theme (character & influence of good rulers); p. 11 caucus remark; pp. 20–21 compares Washington & Napoleon; pp. 30–31 addresses officeholders and prays for their families\nAudit Caveat: Official printed pamphlet superseding the erroneous 1857 date in Essex North (1865); House printing order does not prove distribution count; no autograph.',
            personId: 'raymond-hoyt-seeley',
            layout: 'portrait'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Rev. Raymond H. Seeley on the American Chapel in Paris',
            text: 'Those who attend and support the chapel are from the different Protestant sects of this country, and represent an American Christianity. The union of all is necessary to the success of the enterprise, and would be desirable if not necessary. Consequently, the preferences of none are to be wholly disregarded, in determining the forms of worship. In this respect, as in all others, the rule of action will be — "in essentials unity, in non-essentials charity."',
            author: 'Rev. Raymond Hoyt Seeley',
            date: 'January 18, 1858',
            source: 'The Springfield Daily Republican, January 19, 1858, p. 2 (signed "R. H. SEELEY.")',
            copyrightNote: 'Public domain (1858 newspaper letter)'
          },
          {
            type: 'plate',
            id: 'ch2-plate-seeley-paris',
            filename: 'raymond-hoyt-seeley-1858-evangelist-paris.jpg',
            title: '"The American Chapel in Paris" — Letter by H. M. F. on Rev. Seeley (1858)',
            year: '1858',
            caption: 'Datelined Paris, July 10, 1858, Henry M. Field’s front-page letter in The Evangelist praised "Rev. Mr. Seeley, late of Springfield, Mass.," for uniting American Protestants on the Rue de Berri and caring for students and sick travelers.',
            credit: 'The Evangelist (New York), August 12, 1858, p. 1',
            citation: 'The Evangelist (New York), Vol. XXIX, No. 32 / Whole No. 1481, Aug. 12, 1858, p. 1, cols. 1–2 (Internet Archive)',
            transcript: '### THE EVANGELIST (NEW YORK, AUG. 12, 1858, VOL. XXIX NO. 32, P. 1)\nPublication: The Evangelist (New York, Henry M. Field & J. G. Craighead, Editors), Vol. XXIX, No. 32 / Whole No. 1481, Thursday, August 12, 1858, p. 1, cols. 1–2\nDateline & Author: EDITORIAL CORRESPONDENCE / PARIS, July 10, 1858 — "The American Chapel in Paris," signed "H. M. F." (Henry M. Field)\nSeeley Arrival & Dedication: Notes the American & Foreign Christian Union gave $10,000 toward the Rue de Berri chapel (near Champs Elysées), Dr. Kirk launched the work before returning to Boston, and in Feb. 1858 "Rev. Mr. Seeley, late of Springfield, Mass." arrived as successor; in May it opened before the American Minister with Seeley’s "appropriate discourse on the subject of Christian Unity"\nPersonal Tribute: H. M. F. writes "For four years we were settled side by side on the banks of the Connecticut, and there I learned to love him," praising Seeley’s tact, judgment, and unwearied pastoral visits across Paris to young American medical students and sick or dying travelers\nWorship Description: Attended two Sabbaths; describes service partly Episcopal and partly Presbyterian/Congregational as a union of American Christians\nAudit Caveat: Observer’s printed tribute by H. M. F. (does not claim H. M. F. witnessed the May dedication or that Seeley authored the letter).',
            personId: 'raymond-hoyt-seeley',
            layout: 'wide'
          },
          {
            type: 'paragraph',
            text: 'Returning in November 1859, Seeley was installed on August 8, 1860 as first pastor of North Congregational Church in Haverhill, Massachusetts, serving twenty-five years until his death on September 7, 1885 (honored by a 1904 Tiffany Ascension window). His agricultural essays preserve his dry wit: addressing the Essex Agricultural Society on September 25, 1867 ("What shall I do with my Farm?"), he urged farmers not to abandon Essex County for prairies or cotton fields, recalling watching New York’s Brevoort House pay $19 plus express for five pecks of Boston pears — and in 1868 he signed the fruit committee report refusing to bless sugared cordials as wine.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Essex Agricultural Society Fruit Committee Report on "Wines"',
            text: 'There is a collection of bottles, labelled "Wine" on exhibition; but the Committee did not feel warranted in sanctioning (on the part of this Society), the application of this name to mixtures composed of the juices of fruits, and sugar and water — whether the fruits be Grapes, Currants, Elderberries, Blackberries, or Stalks of Rhubarb!',
            author: 'Rev. R. H. Seeley (for the Committee)',
            date: '1868',
            source: 'Transactions of the Essex Agricultural Society in Massachusetts for 1868 (Peabody, 1868), pp. 78–79',
            copyrightNote: 'Public domain (1868 printed society report)'
          },
          {
            type: 'paragraph',
            text: 'On October 14, 1868, Rev. Seeley officiated in Haverhill at the marriage of his daughter Frances Hooker (Seeley) How (Aug. 31, 1846 – Jan. 1, 1913) to Haverhill-born George Calvin How (July 13, 1846 – Dec. 14, 1912), son of Moses How and Harriet N. Gale. George manufactured shoes in Haverhill for forty years — at Kimball Block on Washington Street in 1880, 23 Essex Street by 1889–1902, and still listed in St. Louis’s 1911 *Shoe and Leather Encyclopedia* — while serving as Board of Trade vice president (1889), North Church clerk, Haverhill Public Library life trustee (elected 1890), and contributor to its 1907 Whittier Centenary Exhibition. At 82 Main Street, George and Frances raised daughters Grace (whose Omaha story unfolds in Chapter 3) and Jennette. After George returned from a New York business trip and died of heart disease on December 14, 1912, Frances died eighteen days later on January 1, 1913; both rest at Linwood Cemetery.'
          },
          {
            type: 'plate',
            id: 'ch2-plate-how-seeley-marriage',
            filename: 'how-seeley-1868-ma-marriage.jpg',
            title: 'Haverhill Marriage Register — George C. How & Frances H. Seeley (1868)',
            year: '1868',
            caption: 'Entry #122 on October 14, 1868 records shoe manufacturer George C. How marrying Frances H. Seeley, officiated by her father, Rev. R. H. Seeley — proving both George’s parents and Frances’s mother, Catharine L. Seeley.',
            credit: 'Massachusetts Marriage Register, Haverhill, 1868',
            citation: 'Massachusetts Marriage Register, Haverhill, Essex County, p. 7 / archival p. 189, #122 (Oct. 14, 1868)',
            transcript: '### MASSACHUSETTS MARRIAGE REGISTER — HAVERHILL (1868, PAGE 189, ENTRY 122)\nMarriage Date: October 14, 1868 — Haverhill, Essex County, Massachusetts\nGroom: George C. How, 22, shoe manufacturer, born Haverhill (parents: Moses & Harriet N. How)\nBride: Frances H. Seeley, 22, birthplace written "Farmington NH" [clerical error for CT] (parents: Raymond H. & Catharine L. Seeley)\nOfficiant: Rev. R. H. Seeley [bride’s father]\nEvidentiary Scope: Proves George’s parents (Moses & Harriet N. How) and Frances’s mother (Catharine L. Seeley); age 22 favors 1846 birth over 1847.',
            personId: 'george-calvin-how',
            layout: 'wide'
          },
          {
            type: 'archivistNote',
            title: 'The Amistad Tradition, Seeley Corrections, and New England Discrepancies',
            status: 'strong-lead',
            summary: 'Primary scans prove Timothy Cowles → Catharine L. Seeley → Frances H. How and correct four Seeley errors, while Catherine Deming’s maternity and the 1841 Amistad shelter remain caveated.',
            body: [
              'Catharine L. Seeley’s May 19, 1854 Springfield death register (#40) proves Timothy Cowles → Catharine Lucina Cowles, and Frances H. Seeley’s October 14, 1868 Haverhill marriage proves Catharine Lucina Cowles → Frances Hooker Seeley. Because Catherine (Deming) Cowles’s maiden name appears only in retrospective notices (1865 Essex North sketch; son Chauncey’s 1881 Yale obituary), Catherine Deming → Catharine Lucina Cowles remains candidate-parent pending Farmington vital/church registers. Likewise, the 1841 sheltering of freed *Amistad* child Kagne at Major Cowles’s house (87 Main St.) is celebrated on the Connecticut Freedom Trail as civic tradition rather than established here by a contemporary Cowles letter or diary.',
              'Primary scans correct four errors in older Rev. Raymond Hoyt Seeley accounts: (1) his 1885 Haverhill death register (#268) confirms mother Nancy R. (Raymond), correcting "Mary" in the *Boston Evening Transcript*; (2) catalogues prove NYU (A.B. 1839, D.D. 1864) and Union Theological Seminary (1842), not Yale; (3) the printed British Library pamphlet and January 3–5, 1856 press lock his Election Sermon to January 2, 1856, not 1857; and (4) the June 1860 AFCU report confirms his Paris return in November 1859, not 1860. Preserve also three vital discrepancies: Catharine’s wedding date (Oct. 9, 1843 in Bristol church history vs. Oct. 7 in Essex North); Frances’s 1913 death certificate (Aug. 31, 1847, "Farrington, Conn." vs. 1846 in 1850/1900 censuses and her 1868 marriage, which clerically writes "Farmington NH"); and George C. How’s 1912 death return entering age 65y 11m 7d against his July 13, 1846 birth.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch2-vermont-west',
        heading: 'Green Mountain Clerks, a Hatter’s Shop, and the Road to Omaha',
        blocks: [
          {
            type: 'paragraph',
            text: 'From New Haven, the Dickermans moved north into Rutland County, Vermont. Born July 20, 1766 as "Simeon ye Son of Isaac Dickerman," Simeon Dickerman (July 20, 1766 – Sept. 27, 1841) lived in Mount Holly across four consecutive federal censuses (1810–40). Dr. John Crowley’s Mount Holly history in Hemenway’s *Vermont Historical Gazetteer* lists him as town clerk (1794–96) and first clerk of the Mount Holly Baptist Church from its September 6, 1804 organization until 1828, recording monthly meeting votes and thirty-dollar stipends for preaching. Still a resident of Mount Holly, Simeon died of typhus fever in Norton, Summit County, Ohio, on September 27, 1841; his wife Lydia died there of chill fever seventeen days later.'
          },
          {
            type: 'paragraph',
            text: 'In neighboring Wallingford, Vermont, James Rustin (1783 – June 17, 1848) ran a hatter’s shop and helped incorporate the Wallingford Aqueduct Society by legislative act on October 27, 1820. After James died intestate before July 8, 1848, a July 12 *Rutland Weekly Herald* notice mapped his sixteen-acre Hulett Lot and village house lot — measured to a butternut stump — "with the hatter’s shop, barns and other buildings thereon." On March 28, 1849, two Rutland Probate Court orders published petitions by Sarah Louise (Dickerman) Rustin (Dec. 3, 1801 – Mar. 9, 1890) — styled "Sally L. Rustin, guardian of Charles B. Rustin" — and Lincoln Andrus as guardian of Gilbert Rustin to sell each ward’s undivided fifth share in James’s village lot.'
          },
          {
            type: 'paragraph',
            text: 'Sarah Louise Rustin followed her sons west. Her March 11, 1890 *Omaha Daily Bee* profile — printing maiden name "Dickermann," birth December 3, 1801 near Wallingford, and 1830 marriage to James — traces her moves to Ohio in 1851 (months after fourteen-year-old Charles — entered at age fifteen in the September 1850 census — lived in Mount Holly with farmer Orlando B. Dickerman), Sioux City, Iowa, by 1859, and Omaha in 1864. The June 6, 1860 Sioux City census lists Vermont-born Sarah ($2,000 personal estate) in Gilbert’s home one page ahead of newlywed Charles B. Rustin. Enumerated in Omaha in 1880, she attended First Baptist Church until a week before dying at eighty-eight on March 9, 1890 at Capt. C. B. Rustin’s home, 1622 Harney Street.'
          },
          {
            type: 'archivistNote',
            title: 'Vermont Guardianship Orders and Candidate Links to the Rustin Line',
            status: 'strong-lead',
            summary: '1849 Rutland Probate Vol. 22 decrees name Charles B. and Gilbert among James Rustin’s five living children, while parent–child links from Simeon Dickerman and James Rustin remain candidate-parent.',
            body: [
              'Although the March 28, 1849 *Rutland Weekly Herald* notices printed "heir" without "son," inspected District of Rutland Probate Vol. 22 records now document the full Wallingford estate: a February 6, 1849 guardianship decree (p. 597) appoints Sally L. guardian of "Charles B. Rustin a minor child of said Sally L. & of James Rustin," and the February 9, 1849 advancement and assignment decree (pp. 609–610) divides the residue in equal fifths among all five living children (Pamelia Harris, James, William, Gilbert, and Charles B. Rustin). Because Vol. 22 still omits Sally’s maiden surname Dickerman and the formal tree edge awaits promotion, James Rustin → Charles Bradley Rustin — alongside Simeon Dickerman → Sarah Louise Dickerman — remains listed as candidate-parent.',
              'Preserve also local discrepancies: Clarke Seth Lyon’s secondary Mount Holly history dates the church founding to December 6, 1804 against Crowley’s September 6, 1804, and the 1791 Wallingford entry "Simeon Dickerson" remains an unresolved surname candidate; Wallingford histories disagree both on whether the Ives–Rustin schoolhouse operated by 1815 (Smith & Rann, 1886) or was built in 1818 (Thorpe, 1911) and on James’s hat-shop site (Main & Depot junction in Smith & Rann vs. near the Gilbert Hart Library site in Thorpe); and the 1860 Sioux City census enters Sarah’s age as 52 versus 58 for December 1801 (while the 1890 *Bee* prints "over fifty years" of widowhood despite James’s 1848 death).'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch2-salem-to-alabama',
        heading: 'From Salem to New Market and Lowndesboro',
        blocks: [
          {
            type: 'paragraph',
            text: 'In a wooded cemetery outside New Market in Madison County, Alabama, a pale marble headstone sums up ninety-one years of American migration in a few carved lines: *"IN MEMORY OF / SARAH. K. WHITMAN / Born in Salem Mass April 3 1772 and died at New market Ala. May 6 1863."* Those words match verbatim Salem Vital Records for "Sarah, d. Philip Godfrid and Sally [Kast], Apr. 3, 1772." Across nine decades, Sarah (Kast) Whitman traveled from the Sign of the Lion and Mortar in colonial Massachusetts, through New Hampshire and Virginia, to northern Alabama during the Civil War.'
          },
          {
            type: 'plate',
            id: 'ch2-plate-sarah-kast-stone',
            filename: 'sarah-kast-whitman-1863-gravestone.jpg',
            title: 'Gravestone of Sarah K. Whitman, New Market, Alabama (1863)',
            year: '1863',
            caption: 'Whitman Cemetery, Madison County, Alabama: "IN MEMORY OF SARAH K. WHITMAN / Born in Salem Mass April 3 1772 and died at New market Ala. May 6 1863" — matching Salem’s birth register verbatim.',
            credit: 'Whitman Cemetery, New Market, Madison County, Alabama (SMTC)',
            citation: 'Whitman Cemetery, New Market, Madison County, Alabama — Image 9643 (Southern Madison / SMTC Cemetery Listing)',
            transcript: '### WHITMAN CEMETERY — NEW MARKET, MADISON COUNTY, ALABAMA (IMAGE 9643)\nMarker Subject: Sarah K. Whitman\n### VERBATIM INSCRIPTION\n> "IN MEMORY OF / SARAH. K. WHITMAN / Born in Salem Mass April 3 1772 and died at New market Ala. May 6 1863"\nAudit Note: Exact Salem birthplace and Apr. 3, 1772 birth date match Salem Vital Records p. 480 for Sarah, daughter of Philip Godfrid & Sally Kast; stone carves middle initial K. only and names no husband, parents, or children.',
            personId: 'sarah-kast',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Her husband in family records — Daniel Whitman (Mar. 7, 1765 – Sept. 13, 1834) — presents one of the archive’s sharpest documentary puzzles. Stow Vital Records record Daniel born March 7, 1765 to Zachariah and Elizabeth. The 1820 Halifax County, Virginia census lists Daniel Whitman along the Meadsville margin directly above William P. Carr (named by genealogist Charles H. Farnam as husband of Daniel’s daughter Elizabeth); the 1830 Madison County, Alabama census enumerates Daniel Whitman with a free white man aged sixty to sixty-nine and a free white woman aged fifty to fifty-nine — closely fitting 1765 and 1772 — before the October 1, 1834 Nashville *National Banner* announced the death "In Bedford county, Captain Daniel Whitman."'
          },
          {
            type: 'paragraph',
            text: 'In April 1886, grandson Harrison Thomas Carr of Winchester, Tennessee, wrote Farnam distinguishing his sixty-two-year-old boyhood memories from fireside stories told by his grandmother and mother. Carr remembered Daniel as a square-built, mild-mannered New England timber trader who married "the brave little beauty and wit, Sallie Kast," lost money to Virginia land speculators, and started over around 1808 keeping a village tavern in Halifax County. In November 1829 they moved again — reaching Ross’s Landing (future Chattanooga) on December 24, taking Christmas dinner at Gunter’s Landing where young Harrison "kept close under my grandmother’s arm," and arriving in Huntsville on January 1, 1830. Carr wrote in 1886 that Daniel "could never be induced to own slaves," yet the right-hand continuation of the 1830 Madison census records four enslaved people and one free person of color inside Daniel Whitman’s twenty-two-person household.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Grandson Harrison Thomas Carr on Daniel and Sallie Whitman’s 1829 Journey',
            text: 'Daniel Whitman was a man of mark, features bold in outline, open and confiding, robust in form, square built, strong physically and mentally... met, loved and married the brave little beauty and wit, Sallie Kast, and their fortunes, be they what they may, were united... The 24th day of Dec., 1829, we were at "Ross’s Landing," then an Indian village, not a white settler there... The 25th, Christmas day, we were at "Gunter’s Landing," now Guntersville... I kept close under my grandmother’s arm. The 1st day of Jan., 1830, found us at Huntsville, Ala., among many old acquaintances, former residents of the "Old Dominion," and greetings and welcomes met us all around.',
            author: 'Hon. Harrison Thomas Carr (Winchester, Tennessee)',
            date: 'April 26, 1886',
            source: 'Charles H. Farnam, History of the Descendants of John Whitman of Weymouth, Mass. (1889), pp. 924–926',
            copyrightNote: 'Public domain (1886 letter, published 1889)'
          },
          {
            type: 'paragraph',
            text: 'Farther south in Lowndesboro, Virginia-born merchant James Kast Whitman Sr. (Dec. 13, 1813 – Mar. 23, 1880) — proposed youngest son of Daniel and Sarah — and his South Carolina–born wife Mary Brown (McCall) Whitman (Jan. 15, 1818 – Mar. 15, 1874; born Camden, SC per Farnam and a 1976 Oakview Cemetery transcription) appear in Lowndes County records from 1840 through his March 1880 death notice in the *Greenville Advocate*. Partner in Whitman & Tatum (1846–47), secretary of the Lowndesboro Male and Female Academies alongside H. B. McCall (1850–51), and co-maker of an 1852 $1,500 note appealed to the Alabama Supreme Court (*Duramus v. Harrison & Whitman*, 26 Ala. 326), James lived squarely within the plantation economy: the 1855 Alabama state census lists J. K. Whitman with nine white residents, twenty-one enslaved people, and one free person of color. Two Alabama state-archive manuscripts preserve his cursive autograph (*J K Whitman*) across the war’s divide: an August 8, 1864 $10,000 Circuit Clerk surety bond, and an August 4, 1865 Reconstruction Oath of Office as Beat No. 2 Justice of the Peace pledging allegiance to the United States and federal emancipation proclamations. A federal bankruptcy filing (Case 693) followed on April 25, 1868, and by June 1870 he was farming with $500 personal estate while Mary B. carried $1,200 in real estate before a December 1870 mortgage notice on their joint deed.'
          },
          {
            type: 'plate',
            id: 'ch2-plate-james-whitman-oath',
            filename: 'james-kast-whitman-sr-1865-lowndes-jp-oath.jpg',
            title: 'Reconstruction Oath of Office Signed by James K. Whitman (August 4, 1865)',
            year: '1865',
            caption: 'Four months after Appomattox, James K. Whitman subscribed this printed Reconstruction Oath before Probate Judge James W. Graham as Justice of the Peace for Beat No. 2, Lowndes County ("boro" struck by hand), swearing to support the Union and emancipation proclamations.',
            credit: 'Alabama Department of Archives and History (Gov. Parsons Files)',
            citation: 'Alabama Dept. of Archives & History, Gov. Parsons Administrative Files, RSG00670 f. 11, Q155867–68 (Aug. 4, 1865)',
            transcript: '### OATH OF OFFICE — JAMES K. WHITMAN, JUSTICE OF THE PEACE — AUGUST 4, 1865 (ADAH 50583)\nHeading: OATH OF OFFICE — State of Alabama, Lowndes County\nAffiant: "I, James K Whitman"\nPrescribed Clauses: Solemnly swears to faithfully support, protect, and defend the Constitution and Union of the United States, and to abide by and support all laws and proclamations made during the existing rebellion with reference to the emancipation of slaves\nOffice Entered: "Justice of the Peace for Beat" / left margin "No 2" / "for Lowndes[boro struck through] County aforesaid"\nAttestation & Signature: Sworn to and subscribed 4th day of August 1865 before James W. Graham, Judge of Probate; signed at lower right "J K Whitman"\nVerso Docket: Lowndes Co., Oath of Office, J. K. Whitman, Justice Peace (ADAH Parsons files, RSG00670 f. 11)\nAudit Caveat: Printed clauses are prescribed Reconstruction language; supplies an apparent autograph matching the 1864 bond without stating age or family.',
            personId: 'james-kast-whitman-sr',
            layout: 'wide'
          },
          {
            type: 'archivistNote',
            title: 'The Daniel Whitman Identity Conflict and the Provisional Whitman-to-Powell Bridge',
            status: 'conflict',
            summary: 'Cogswell’s 1880 Henniker history conflicts with Stow’s 1765 birth, 1830 Madison census counts stand in tension with Carr’s 1886 letter, and links down to Mamie Whitman Powell remain candidate-parent.',
            body: [
              'Daniel Whitman carries a formal identity conflict: Stow Vital Records prove Daniel born March 7, 1765 to Zachariah and Elizabeth, and 1820 Halifax, VA / 1830 Madison, AL ages (male 60–69, female 50–59) fit 1765/1772 closely. Yet Leander W. Cogswell’s *History of Henniker, NH* (1880, pp. 778–779) assigns Sally Kast’s May 6, 1792 marriage to a Boston-born June 8, 1750 Daniel Whitman first married June 15, 1773 (impossible for the 1765 Stow boy). Farnam (1889) also prints conflicting dates (an impossible February 29, 1829 death in entry 528 vs. September 13, 1834 in entry 13904, alongside a separate Stow 1750 Daniel in Annapolis County). Original New Hampshire marriage/deed records and Bedford County probate are required to settle both identities.',
              'Preserve also two further documentary boundaries: first, the right-hand continuation of the 1830 Madison census (n164) tallies four enslaved people and one free person of color in Daniel Whitman’s household — standing in unresolved tension with grandson Carr’s 1886 statement (p. 927), since household tallies do not establish legal ownership; second, Daniel & Sarah (Kast) Whitman → James Kast Whitman Sr. → Mary "Mamie" Irving (Whitman) Powell and Mary Brown (McCall) Whitman → Mamie all remain candidate-parent links because Sarah’s New Market gravestone names no children, the 1860 ("M. B., 3") and June 10, 1870 ("Mary, 11") censuses lack relationship columns, and Farnam (entry 14124) prints "Mary Irvin" alongside "Irving" and the 1891 wedding notice’s "Mamie I."'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch2-lowndesboro-powells',
        heading: 'Pulpits and Plantations in Lowndesboro',
        blocks: [
          {
            type: 'paragraph',
            text: 'The Powell line reached Lowndesboro from piedmont Georgia as Alabama entered the Union. In Oglethorpe County, Georgia, Seymour Powell Sr. (c. 1748 – by June 15, 1818) appears across 1799–1802 Long Creek tax digests on 522 acres (422 in 1800) with fourteen to sixteen enslaved people beside sons Thomas and Edward W. Powell. His May 24, 1816 will (written by scrivener Thomas W. Cobb; proved June 15, 1818) left wife Elizabeth a life estate in his 300-acre home tract and devised to "my beloved son Seymour Powell" that home tract in remainder, named enslaved people (including Jim, Sterling, Nan and children, Jinny, and Pharo), and a sixty-nine-gallon still, while a separate 1818 packet return valued $2,105.17 of estate property in the Alabama Territory under "Thos Powell" and "Sey. Powell."'
          },
          {
            type: 'paragraph',
            text: 'In Columbia County, Georgia — correcting older claims placing the wedding in Oglethorpe — Seymour Powell Jr. (fl. 1814 – d. before 1845) married Martha Ursula (Cowling) Powell (fl. 1814–1838) on October 4, 1814 (license Oct. 1, officiated by Drury Powell, entered "Martha U. [possibly W.] Cowling"). In Lowndes County, Alabama, adult Seymour Powell served as Circuit Court clerk (Aug. 17, 1830 venire), surety on an $800 November 1830 guardianship bond ("since deceased" in an 1849 Alabama Supreme Court file), and Hayneville incorporation commissioner (Dec. 15, 1831).'
          },
          {
            type: 'paragraph',
            text: 'At the same time, Seymour Powell served as Secretary of the Alabama Annual Conference of the Methodist Protestant Church alongside Rev. William Rice (c. 1787 – after 1860), a Virginia-born minister long mislabeled Baptist until the 1850 Lowndes census ("M P Clergyman") and 1831–34 issues of Baltimore’s *Mutual Rights and Methodist Protestant* restored his true denomination. At Lebanon in September 1831, with Seymour Powell acting as conference secretary and lay delegate, Deacon William Rice was elected elder and placed on Big Swamp Circuit. In January 1833, Seymour sent a Lowndes dispatch signed "S. P." naming Elder William Rice on the united Cedar Creek Circuit, and that August paid a joint remittance "for himself, and Wm. Rice." Through the 1840s and 1850s, Rev. Rice officiated Lowndes weddings, joined an 1841 Hayneville courthouse committee, headed an 1851 Hayneville Academies petition, and held eight enslaved people in Lowndes in 1850 (five in Escambia County, Florida, in 1860, where he appeared at seventy-three with a second wife, Elizabeth, after the death of Georgia-born first wife Charlotte (Huddleston) Rice, c. 1793 – 1850s).'
          },
          {
            type: 'plate',
            id: 'ch2-plate-powell-rice-conference',
            filename: 'seymour-powell-jr-1833-mp-lowndes-letter.jpg',
            title: 'Seymour Powell’s Lowndes Dispatch Naming Elder William Rice (1833)',
            year: '1833',
            caption: 'Front page of Baltimore’s Mutual Rights and Methodist Protestant (February 22, 1833), printing Seymour Powell’s January 15, 1833 Lowndes County conference report — naming Elder William Rice and closing "Seymour Powell, Secretary. / Yours, &c. S. P."',
            credit: 'Mutual Rights and Methodist Protestant (Baltimore), Feb. 22, 1833',
            citation: 'Mutual Rights and Methodist Protestant (Baltimore), Vol. 3, No. 8 / Whole No. 112, Feb. 22, 1833, front page [p. 57] (Internet Archive)',
            transcript: '### MUTUAL RIGHTS AND METHODIST PROTESTANT (BALTIMORE, FEB. 22, 1833, P. 57)\nPublication: Mutual Rights and Methodist Protestant (Baltimore), Vol. 3, No. 8 (Whole No. 112), February 22, 1833, front page [p. 57], cols. 1–3\nDateline: RELIGIOUS INTELLIGENCE / ALABAMA / "Lowndes County, Jan. 15, 1833." (scan confirms Jan. 15, correcting OCR Jan. 1)\nConference Opening: Annual Conference of the Methodist Protestant Church for the Alabama District met at Catoma camp ground, Montgomery County, Wednesday, Oct. 17, 1832; Benjamin Dulaney, President\nElders & Lay Delegates: Lists Elder William Rice; Big Swamp Circuit Lay Delegates Edmund Jennings, Joseph Robertson, Seymour Powell, Owen W. Shackleford; Big Swamp (158) and Cedar Creek (255) united as Cedar Creek Circuit (district total 923)\nElections & Appointments: S. Powell elected to Standing Committee (with R. Mayes & B. S. Bibb); Seymour Powell elected Secretary and alternate messenger to Georgia; William Rice stationed on Cedar Creek Circuit (under Elias Carrol, assignments by first Quarterly Meeting)\nPrinted Signoff: "Seymour Powell, Secretary. / The above is forwarded for publication in the Methodist Protestant. Yours, &c. S. P."\nAudit Caveat: Printed dispatch with secretary’s name and initials "S. P." (no autograph, "Jr." suffix, familial link, or sermon).',
            personId: 'seymour-powell-jr',
            layout: 'wide'
          },
          {
            type: 'paragraph',
            text: 'In Lowndes County, Martha U. Powell’s father, Slaughter Cowling, proved the maternal descent to the next generation. His July 23, 1837 will (proved February 5, 1838; Lowndes Will Book pp. 63–65) appointed "my beloved daughter Martha U Powell" executrix alongside "my grandson Seymour H Powell" and Joseph H. Howard, keeping his plantation and thirty-five named enslaved people together for four years before dividing the estate among Martha and her seven children — headed by Seymour H. Powell (Jan. 20, 1817 – Mar. 16, 1902). Brought from Oglethorpe County in 1819 to Lowndesboro ground his 1902 obituary called "then a dense wood," Seymour H. lived eighty-three years in that neighborhood. On August 24, 1852 he married Rev. William and Charlotte Rice’s daughter Josephine Judson (Rice) Powell (June 1833 – Jan. 3, 1909), born near what became Prattville. The 1855 state census tallied four white residents and twenty-six enslaved people on S. H. Powell’s place; after emancipation, he registered to vote in Precinct 2 on June 27, 1867, farmed past a November 1883 gin-house fire that burned four or five bales of cotton, and shared nearly fifty years with Josephine (eight or nine children born — the 1900 census digit is overwritten 8/9 — seven living) before his March 16, 1902 death and hers on January 3, 1909.'
          },
          {
            type: 'paragraph',
            text: 'Their son Benjamin Shelley "Shell" Powell (Nov. 1, 1859 – Oct. 3, 1928) — tracked from seven-month-old "B. S." in 1860 to twenty-year-old "Shelley" in 1880 — joined the Alabama and New England lines on December 18, 1890 inside Lowndesboro’s Baptist church by marrying Mary "Mamie" Irving (Whitman) Powell (Dec. 23, 1857 – Apr. 19, 1942), who had appeared at twenty-two in 1880 as sister-in-law in Dr. Philip Cilley and wife Sarah’s Lowndesboro home (reporting parents born in Virginia and South Carolina). Shell managed farms in Lowndesboro until his death at a Montgomery infirmary on October 3, 1928. Enumerated as Lowndesboro head of household in 1910 by her eighteen-year-old son Noble Cilley Powell, Mamie lived to travel north to Baltimore in October 1941 — at eighty-three (printed as eighty-five in *The Baltimore Sun*) — to sit in the front pew at Emmanuel Church for her son’s consecration as Bishop Coadjutor of Maryland, six months before her death on April 19, 1942.'
          },
          {
            type: 'plate',
            id: 'ch2-plate-powell-whitman-marriage',
            filename: 'powell-whitman-1890-al-marriage.jpg',
            title: 'Lowndes County Marriage Register — B. S. Powell & Mamie Whitman (1890)',
            year: '1890',
            caption: 'Lower right of page 393 records the December 17, 1890 license and December 18, 1890 Lowndesboro marriage of B. S. Powell and Mamie Whitman, uniting the Alabama Powell–Rice line with the Salem-to-Alabama Whitman–Kast line.',
            credit: 'Lowndes County, Alabama Marriage Book, p. 393',
            citation: 'Alabama County Marriage Records, Lowndes County (Dec. 18, 1890)',
            transcript: '### LOWNDES COUNTY, ALABAMA — MARRIAGE LICENSE & RETURN (PAGE 393)\nState & County: The State of Alabama, Lowndes County\nLicense Issued: 17th day of December, A.D. 1890\nProbate Judge: [signature blank in the lower-right entry]\n### VERBATIM MARRIAGE ENTRY\n> "You are hereby Authorized To celebrate the Rites of Matrimony between B. S. Powell and Mamie Whitman and this shall be your sufficient authority for so doing."\n### CERTIFICATE OF MARRIAGE\nPlace & Date: Married at Lowndesboro on the 18th day of December, A.D. 1890\nOfficiant: G. L. Anderson',
            personId: 'benjamin-shelley-powell',
            layout: 'wide'
          },
          {
            type: 'archivistNote',
            title: 'Lowndesboro Probate Conflicts, Initials, and Antebellum Records',
            status: 'conflict',
            summary: 'Slaughter Cowling’s 1837 will proves Martha U. Powell → Seymour H. Powell, while paternal Seymour Powell links, Martha’s middle name, and several dates carry unresolved conflicts.',
            body: [
              'Both paternal links — Seymour Powell Sr. → Seymour Powell Jr. and Seymour Powell Jr. → Seymour H. Powell — remain candidate-parent bridges: Seymour Sr.’s 1816 Oglethorpe will does not follow son Seymour to Columbia County or Lowndesboro, and Slaughter Cowling’s July 23, 1837 will proves Martha U. Powell as Seymour H.’s mother without naming Seymour H.’s father or expanding initial "U." to "Ursula."',
              'Seymour Powell Jr.’s profile is flagged conflict: Alabama Supreme Court appeals (*Powell v. Powell Administratrix*, 7 Ala. 582 [1845] and 10 Ala. 900 [1846]) style deceased Seymour Powell’s administratrix "Martha A. / M. A. Powell" (matching 1850 census "Martha A." against 1835/1837/1860 "Martha U.") and state conflicting death years of 1834 in the bill (p. 902) versus 1844 in the answer (p. 903). Exclude three archival traps: a November 26, 1835 Lowndesboro $160 horse receipt to Martha U. Powell names no decedent (refuting "1835 probate" inferences); 1843 estate accounts misfiled under Seymour Powell’s tab (frames 3118–3121) belong to an unrelated James Powell; and the 1838 Cahawba entry "Seymore B. Powell" and younger Mrs. Martha U. Powell (d. Dec. 10, 1865, age 21) are distinct individuals.',
              'Josephine Judson (Rice) Powell’s exact birth day (June 12, 1833) comes only from the July 1976 Oakview Cemetery transcription (her February 18, 1909 *Alabama Christian Advocate* abstract leaves the day blank, and the January 7, 1909 *Montgomery Advertiser* accidentally omits son Shell though 1900 census and *Advocate* records confirm seven living children). Benjamin Shelley "Shell" Powell remains strong-lead pending inspection of his original October 3, 1928 Alabama death certificate (#25130).'
            ],
            defaultOpen: false
          },
          {
            type: 'crossRef',
            targetChapter: 3,
            text: 'While Shell and Mamie Powell were raising their family in Lowndesboro, Sarah Louise Rustin’s son and grandsons were building smelters, illuminating World’s Fairs, and captaining Yale baseball from Omaha in Chapter 3, "The Rustins of Omaha."'
          },
          {
            type: 'crossRef',
            targetChapter: 4,
            text: 'Shell and Mamie’s son Noble Cilley Powell would marry into that Omaha Rustin family and become Dean of Washington National Cathedral and ninth Bishop of Maryland in Chapter 4, "Nashville, Richmond & the Cathedral."'
          }
        ]
      }
    ],
    sources: {
      summary: 'Drawn from Connecticut General Assembly records and registers, Massachusetts civil vital registers, British Library and Essex Agricultural Society prints, Vermont probate and Gazetteer records, Farnam’s 1889 Whitman letters, Georgia tax/probate files, Mutual Rights and Methodist Protestant (1831–34), Alabama Department of Archives and History manuscripts, and Lowndes County probate, marriage, and census records.',
      items: [
        { label: 'Connecticut Public Records & Annual Registers (1811–53)', detail: 'May 1815 Major appointment (Vol. XVII pp. 308–309); 1834–44 House/Senate/Yale Corporation rolls; 1852–53 Farmington Savings Bank; Chauncey Jerome (1860, p. 29); Hartford Courant (1858–59)' },
        { label: 'Rev. Raymond H. Seeley Writings & Haverhill Records', detail: 'Jan. 2, 1856 MA Election Sermon (BL:A0021938911); Jan. 19, 1858 Springfield Daily Republican; Aug. 12, 1858 Evangelist; 1867–68 Essex Agricultural Society Transactions; Haverhill Marriages (1868) & Deaths (1885, 1912, 1913)' },
        { label: 'Rutland County, VT & Omaha Rustin–Dickerman Records', detail: 'Hemenway Vermont Historical Gazetteer Vol. III (1877, pp. 845–851); 1820 VT Ch. 118; District of Rutland Probate Vol. 22 (1848–49); Rutland Weekly Herald (July 12, 1848 & Mar. 28, 1849); 1860 Sioux City census; Mar. 10–11, 1890 Omaha press' },
        { label: 'Whitman–Kast Migration & Lowndesboro ADAH Manuscripts', detail: 'Salem VRs (1772) & New Market gravestone (1863); 1820 Halifax VA & 1830 Madison AL censuses; Harrison T. Carr letters (Farnam 1889, pp. 923–929); ADAH 44489 (1864 bond) & ADAH 50583 (1865 JP oath)' },
        { label: 'Georgia & Alabama Powell, Cowling & Rice Records', detail: 'Oglethorpe tax digests (1799–1802) & 1816/18 will; Columbia Co. Marriage Book A p. 80 (1814); Mutual Rights & Methodist Protestant (1831–34); Slaughter Cowling 1837/38 will; Lowndes marriages (1852, 1890), censuses (1850–1940) & Montgomery Advertiser obituaries (1902, 1909, 1928)' }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
