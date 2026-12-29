/**
 * Chapter 4: Nashville, Richmond & the Cathedral (1845–2026)
 * Part I — Margaret's Heritage
 * Exclusive cast (16): noble-cilley-powell, mary-wilkins-rustin, thomas-owen-morris-sr,
 *   mary-ann-morris, thomas-owen-morris-jr, addie-glenn-morris, basil-d-spalding,
 *   margaret-cannon-spalding, owen-morris-sr, priscilla-spalding-morris, philip-noble-powell,
 *   thomas-hooker-powell, margie-morris-powell, owen-morris-jr, kathy-morris-loomis, bob-loomis
 */
(function (global) {
  'use strict';
  var B = global.BOOK_DATA = global.BOOK_DATA || {
    frontMatter: null,
    chapters: {},
    backMatter: null
  };

  B.chapters[4] = {
    id: 'ch4',
    number: 4,
    part: 1,
    title: 'Nashville, Richmond & the Cathedral',
    subtitle: 'Bishop Noble Cilley Powell, the Morris & Spalding Lines, and Margie’s Maryland',
    eraSpan: '1845–2026',
    personIds: [
      'noble-cilley-powell',
      'mary-wilkins-rustin',
      'thomas-owen-morris-sr',
      'mary-ann-morris',
      'thomas-owen-morris-jr',
      'addie-glenn-morris',
      'basil-d-spalding',
      'margaret-cannon-spalding',
      'owen-morris-sr',
      'priscilla-spalding-morris',
      'philip-noble-powell',
      'thomas-hooker-powell',
      'margie-morris-powell',
      'owen-morris-jr',
      'kathy-morris-loomis',
      'bob-loomis'
    ],
    epigraph: {
      text: 'The ministry must not be degenerated into a machinery oiling union. It must supply the power that will regenerate society. One life, really transformed is of greater power as an object lesson than any number of organizations for the making of kites or cakes.',
      attribution: 'Rev. Noble C. Powell & Rev. J. Y. Downman',
      source: 'Report of Committee on Increase of the Ministry, 131st Annual Council of the Diocese of Virginia, May 20, 1926'
    },
    lineageRibbon: {
      title: 'How This Chapter Connects to Margaret',
      anchor: 'Margaret (Powell) Bryant',
      caption: 'Margaret’s parents, Philip Noble Powell and Margie Morris, united the Alabama–Omaha Powell–Rustin line with the Nashville–Richmond Morris–Spalding line at St. James’s in 1954.',
      paths: [
        {
          branch: 'Powell & Rustin',
          nodes: [
            { label: 'Shell & Mamie Powell', dates: 'Ch. 2', personId: 'benjamin-shelley-powell', inChapter: false },
            { label: 'Bishop Noble C. Powell', dates: '1891–1968', personId: 'noble-cilley-powell', inChapter: true, note: 'm. Mary W. Rustin' },
            { label: 'Philip Noble Powell', dates: '1930–2018', personId: 'philip-noble-powell', inChapter: true, note: 'bro. Dr. Thomas H. Powell' },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        },
        {
          branch: 'Morris of Nashville',
          nodes: [
            { label: 'Mayor T. O. Morris Sr.', dates: '1845–1924', personId: 'thomas-owen-morris-sr', inChapter: true, note: 'm. Mary Snow' },
            { label: 'T. O. Morris Jr.', dates: '1871–1930', personId: 'thomas-owen-morris-jr', inChapter: true, note: 'm. Addie Glenn' },
            { label: 'Owen Morris Sr.', dates: '1904–1960', personId: 'owen-morris-sr', inChapter: true, note: 'm. Priscilla Spalding' },
            { label: 'Margie Morris Powell', dates: '1931–2026', personId: 'margie-morris-powell', inChapter: true, note: 'm. Philip N. Powell' },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        },
        {
          branch: 'Spalding of Richmond',
          nodes: [
            { label: 'Dr. Basil D. Spalding', dates: '1863–1934', personId: 'basil-d-spalding', inChapter: true, note: 'm. Margaret Cannon' },
            { label: 'Priscilla Spalding', dates: '1906–1978', personId: 'priscilla-spalding-morris', inChapter: true, note: 'm. Owen Morris Sr.' },
            { label: 'Margie Morris Powell', dates: '1931–2026', personId: 'margie-morris-powell', inChapter: true, note: 'sibs. Owen Jr. & Kathy' },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        }
      ]
    },
    sections: [
      {
        id: 'ch4-parson-and-cathedral',
        heading: null,
        blocks: [
          {
            type: 'paragraph',
            dropCap: true,
            text: 'On June 5, 1917, a twenty-five-year-old Alabamian filled out a World War I draft card in Auburn. Tall and slender, with gray eyes and dark brown hair, he listed his birthplace as Lowndesboro, Alabama (born October 27, 1891), his occupation as “Theological Student,” and signed Noble Cilley Powell. Raised Baptist by Benjamin Shelley “Shell” Powell and Mary “Mamie” Irving (Whitman) Powell — and likely named after his uncle by marriage, Lowndesboro physician Dr. Philip Noble Cilley — he studied at Auburn, the University of Virginia (1915–17), and Virginia Theological Seminary. Ordained an Episcopal deacon on June 4, 1920, and priest on January 9, 1921, he returned to Charlottesville as chaplain and rector of St. Paul’s Memorial Church across from the UVA Grounds.'
          },
          {
            type: 'crossRef',
            targetChapter: 2,
            text: 'Noble’s parents, Benjamin Shelley “Shell” Powell and Mary “Mamie” Irving (Whitman) Powell, and the Lowndesboro roots of the Powell and Whitman lines appear in Chapter 2.'
          },
          {
            type: 'paragraph',
            text: 'Over eleven years at St. Paul’s (1920–31), “Parson Powell” won UVA’s 1929 Algernon Sydney Sullivan Award and an honorary D.D. from Virginia Theological Seminary on June 4, 1930, while advancing student-ministry funding (1925), clerical recruitment (1926, co-signed with J. Y. Downman), and Blue Ridge mission reform (1929) at Virginia Diocesan Councils. At St. Paul’s he also met Mary Wilkins Rustin (born in Omaha on March 6, 1901), a Miss Porter’s School graduate who had moved to Charlottesville with her mother and sister in 1920 — where the *Daily Progress* credited her that December with extinguishing a Rugby Road oil-stove fire with wet blankets and rugs. While teaching Sunday School at St. Paul’s, she met its young rector; on Easter Monday, April 21, 1924, they married in St. Paul’s Memorial Chapel, Mary wearing white chiffon velvet with sister Jennette as her only attendant.'
          },
          {
            type: 'paragraph',
            text: 'After infant Philip Noble Powell appeared on the 1930 Charlottesville census, Noble served as Rector of Emmanuel Church in Baltimore (1931–37), where younger son Thomas Hooker Powell was born. On May 6, 1937, Noble was installed as Dean of Washington National Cathedral and Warden of the College of Preachers. Library of Congress photographer Harris & Ewing recorded that spring and autumn in crisp glass-negative portraits — smiling beside Bishop James E. Freeman on installation day, presenting choir awards in June, and inspecting the newly finished north transept beneath the rose window on September 14, 1937.'
          },
          {
            type: 'platePair',
            plates: [
              {
                id: 'ch4-plate-loc-handshake',
                filename: 'noble-cilley-powell-1937-loc-handshake.jpg',
                title: 'Dean Noble C. Powell & Bishop James E. Freeman (May 6, 1937)',
                year: '1937',
                caption: 'Newly installed Dean Noble Cilley Powell (left) shaking hands with Bishop James E. Freeman at Washington National Cathedral, May 6, 1937.',
                credit: 'Library of Congress, Harris & Ewing Collection',
                citation: 'Library of Congress, Prints & Photographs Division, Harris & Ewing Collection, hec.22666 (May 6, 1937)',
                transcript: '### LIBRARY OF CONGRESS — HARRIS & EWING COLLECTION (HEC.22666, MAY 6, 1937)\nRepository: Library of Congress, Prints & Photographs Division, Harris & Ewing Collection (no known restrictions on publication)\nDate & Location: May 6, 1937, Washington National Cathedral (Mount Saint Alban, Washington, D.C.)\nSubjects: Newly installed Dean Noble Cilley Powell (left, smiling in choir vestments) shaking hands with Bishop James E. Freeman of Washington (right)\nAudit Note: Matches the May 6, 1937 installation ceremony documented in The Cathedral Age (Spring 1937, pp. 4–11).',
                personId: 'noble-cilley-powell',
                layout: 'portrait'
              },
              {
                id: 'ch4-plate-loc-transept',
                filename: 'noble-cilley-powell-1937-loc-transept.jpg',
                title: 'Inspecting the North Transept Beneath the Rose Window (Sept. 14, 1937)',
                year: '1937',
                caption: 'Dean Powell (left) and Bishop Freeman beneath the stained-glass rose window on September 14, 1937, inspecting the crossing and north transept before opening for public worship.',
                credit: 'Library of Congress, Harris & Ewing Collection',
                citation: 'Library of Congress, Prints & Photographs Division, Harris & Ewing Collection, hec.23359 (Sept. 14, 1937)',
                transcript: '### LIBRARY OF CONGRESS — HARRIS & EWING COLLECTION (HEC.23359, SEPT. 14, 1937)\nRepository: Library of Congress, Prints & Photographs Division, Harris & Ewing Collection (no known restrictions on publication)\nDate & Scene: September 14, 1937 — Dean Noble Cilley Powell (left) and Bishop James E. Freeman (right) standing beneath the stained-glass rose window inspecting the newly completed crossing and north transept of Washington National Cathedral prior to its opening for public worship\nAudit Note: Visually corroborated against hec.22666/22929 (note LOC catalog order of names is not itself a left-to-right position key).',
                personId: 'noble-cilley-powell',
                layout: 'portrait'
              }
            ],
            caption: 'Two Harris & Ewing glass-negative photographs from Dean Noble Cilley Powell’s first year at Washington National Cathedral (May 6 and September 14, 1937).'
          },
          {
            type: 'paragraph',
            text: 'From 4500 Cathedral Avenue NW, Mary joined the All Hallows Guild Garden Committee, hosted Central Committee meetings, and helped win second prize at the May 7, 1941 Flower Mart on the Pilgrim Steps. Noble’s articles in *The Cathedral Age* (1937–41) set out a demanding vision of ministry: in his January 26, 1939 Hale Memorial Sermon at Seabury-Western Theological Seminary, he argued that a clergyman’s “days of preparation must be as many as the days of his life,” warning against “the lure of the crowd” because a preacher “must be more moving than attractive, more convincing than pleasing.” As Warden, he described in Autumn 1940 a circulating library serving more than 1,700 clergy each month. Twice declining election as Bishop of Louisiana in 1939, he told *The Cathedral Age* in Summer 1941 that growing weekday congregations were finding quiet comfort at the Cathedral “in these distressing times.” Twice — during the Senate’s October 1939 Neutrality Act debate and again in September 1940 — the U.S. Senate called on Dean Powell for its opening prayer.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Opening Prayer Before the United States Senate',
            text: [
              'Make us equal to the solemn trusts committed to our hands, reverent and grateful in the enjoyment and exercise of our freedom, just in the use of our power, wise and generous in our every relation one with another.',
              'May no cloud of passion dim the light of Thy truth before their eyes. May no prejudice close their minds to Thy wisdom, and may knowledge of Thee be the stability of their consultations.'
            ],
            author: 'Very Rev. Noble Cilley Powell, Dean of Washington National Cathedral',
            date: 'October 12, 1939',
            source: 'Congressional Record — Senate, Vol. 85, Oct. 12, 1939, pp. 308–309',
            copyrightNote: 'U.S. Government publication (public domain)'
          }
        ]
      },
      {
        id: 'ch4-bishop-of-maryland',
        heading: 'Ninth Bishop of Maryland',
        blocks: [
          {
            type: 'paragraph',
            text: 'Elected Bishop Coadjutor of Maryland in May 1941, Noble returned to Emmanuel Church in Baltimore for consecration on October 17, 1941. That morning *The Baltimore Sun* ran a family portrait of Mary, Noble, Philip, and Thomas, reporting that Noble’s mother (printed by the paper as eighty-five, though she was eighty-three) had arrived from Lowndesboro, Alabama, with his sister to sit in the front pew. Presiding Bishop Henry St. George Tucker, Bishop Edward T. Helfenstein, and Bishop Freeman consecrated him, while longtime “intimate friends” Bishops Thomas Campbell Darst and John James Gravatt presented him and Bishop Hunter Wyatt-Brown of Harrisburg took part as what Noble called a “fellow Alabamian.” In 1943 he became Ninth Episcopal Bishop of Maryland, leading the diocese for twenty years from the Diocesan House at 105 West Monument Street while residing at 3601 North Charles Street.'
          },
          {
            type: 'plate',
            id: 'ch4-plate-1941-consecration',
            filename: 'noble-powell-1941-consecration-family.jpg',
            title: 'Consecration Day Family Portrait — The Baltimore Sun (Oct. 17, 1941)',
            year: '1941',
            caption: 'Mary, Noble, Philip, and Thomas Powell pictured in *The Baltimore Sun*, October 17, 1941, the morning Dean Powell was consecrated Bishop Coadjutor of Maryland at Emmanuel Church.',
            credit: 'The Baltimore Sun',
            citation: 'The Baltimore Sun, Oct. 17, 1941, p. 32, col. 8',
            transcript: '### THE SUN (BALTIMORE) — FRIDAY MORNING, OCTOBER 17, 1941 (PAGE 32, COL. 8)\nPhoto Caption: Incoming Coadjutor Bishop And Family — MRS. POWELL, DEAN NOBLE C. POWELL, PHILIP N. POWELL, THOMAS H. POWELL\nHeadline: DEAN POWELL WILL BECOME BISHOP TODAY\nSubhead: To Be Consecrated At Emmanuel Church, Where He Served As Rector — His 85-Year-Old Mother And Many Friends Will Witness Ceremonies\n### VERBATIM EXCERPTS\n> "The Very Reverend Noble C. Powell, dean of the Washington Cathedral, in the presence of his 85-year-old mother and hosts of friends in Washington and Baltimore, will be consecrated bishop coadjutor of the Protestant Episcopal diocese of Maryland today."\n> "Dean Powell’s mother, Mrs. Benjamin S. Powell, of Lowndesboro, Ala., accompanied by Mrs. J. M. Richardson, the dean’s sister, arrived in Baltimore yesterday for the consecration, and, with the dean’s wife and children, will occupy the front pew in Emmanuel Church for the ceremony."\nConsecrator & Co-Consecrators: Presiding Bishop Henry St. George Tucker, Bishop Edward T. Helfenstein, and Bishop James E. Freeman.\nPreacher: Bishop Beverly Dandridge Tucker (Ohio), Dean Powell’s predecessor at St. Paul’s Memorial Church, Charlottesville.\nPresenting Bishops & Colleagues: Bishop Thomas Campbell Darst (East Carolina) and Bishop John James Gravatt (Upper South Carolina), who "have been intimate friends of Dean Powell for many years"; the Rt. Rev. Hunter Wyatt-Brown, Bishop of Harrisburg, is a "fellow Alabamian," Dean Powell explained yesterday.',
            personId: 'noble-cilley-powell',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Across the next two decades, Bishop Powell spoke plainly on conscience and civic duty. In February 1945, an Annapolis dispatch in *The Witness* quoted his appeal to repeal Maryland’s mandatory Jim Crow law on intrastate transportation, declaring there was “no place for such segregation in our community life.” In 1946 he chaired the General Convention’s Clergy Placement Commission, advocating fairer placement for returning WWII chaplains, and in October 1951 Senator Herbert R. O’Conor entered into the *Congressional Record* Powell’s protest against removing crosses from military graves in Hawaii, calling “economy” a “wholly unconvincing” rationale. When anti-desegregation demonstrations broke out at Baltimore schools in late September and early October 1954 — escalating into a march by 2,000 white students on City Hall on October 4 — Bishop Powell appealed through the press. Quoted across *The Baltimore Sun* (October 3), *The Witness* (October 21), and *The Living Church* (October 31), he urged citizens to have no part in “depriving our children of their rightful heritage of true democracy” and asked parents to model “a way of peace, and justice, and right.” Shortly before retiring in 1963, he headed the April 19 consecration of Bishop Cedric Earl Mills of the Virgin Islands at St. James’ Church, Baltimore.'
          },
          {
            type: 'paragraph',
            text: 'At the 1948 Lambeth Conference in England, both Powells enlivened the Baltimore papers. Asked in London by a *Sun* correspondent if he was going to the palace, the bishop replied, “Which palace?” Returning home, he praised the Anglican conclave for meeting “on the basis of complete equality,” including conversations with Japan’s presiding bishop. Mary told *The Evening Sun* (August 18, 1948) that six days aboard the *America* had been “the first time in 24 years I’ve known exactly where to find my husband,” praised Britons enduring rationing and Blitz damage, and — in excerpts of a thank-you letter to Emmanuel Church later quoted from *The Maryland Churchman* — recalled snapdragons growing out of bombed stone ruins at Canterbury. That autumn Mary chaired the Women’s Division of Baltimore’s Community Chest over 3,000 volunteers alongside lifelong service with the Mount Vernon Club, Guilford Garden Club, Colonial Dames, and Church Home and Hospital.'
          },
          {
            type: 'paragraph',
            text: 'Bishop Noble Cilley Powell died at Church Home and Hospital on November 28, 1968, at seventy-seven; successor Bishop Harry Lee Doll recalled him in the *Sun* as “a jovial, outgoing, loving person” who unified the diocese. Mary Wilkins (Rustin) Powell died at her Cross Keys home on May 28, 1974, at seventy-three, with funeral services held at Church of the Good Shepherd, Ruxton. Both are commemorated together at St. Thomas’ Episcopal Church in Owings Mills, and Mary’s maiden surname was later carried forward in the given name of her great-grandson, Rustin Bryant.'
          },
          {
            type: 'plate',
            id: 'ch4-plate-mary-powell',
            filename: 'mary-rustin-powell-1974-sun-obit.jpg',
            title: 'Mary Wilkins (Rustin) Powell — Portrait & Tribute (1974)',
            year: '1974',
            caption: '*The Baltimore Sun*, May 29, 1974, featuring a 1963 portrait of Mary Wilkins (Rustin) Powell and recounting her years from Omaha and Charlottesville to Washington and Baltimore.',
            credit: 'The Baltimore Sun',
            citation: 'The Baltimore Sun, Wednesday, May 29, 1974, p. A15',
            transcript: '### THE BALTIMORE SUN • WEDNESDAY, MAY 29, 1974, P. A15 (P. 15)\nHeadline: Mrs. Powell dies at 73; was widow of bishop (with 1963 portrait captioned "MRS. NOBLE C. POWELL")\nDeath & Service: Died yesterday [May 28, 1974] after a short illness at her home, 48 Hamill Court in Cross Keys, age 73; funeral tomorrow 11 a.m. at Church of the Good Shepherd, Ruxton\nBiography: Born in Omaha, Mary Wilkins Rustin graduated from Miss Porter’s School in Farmington, CT; met Rev. Noble C. Powell while teaching Sunday School at St. Paul’s Church in Charlottesville; lived in Washington, Charlottesville, and Baltimore. Member of Mount Vernon Club, Guilford Garden Club, National Society of Colonial Dames in the State of Maryland; former president women’s board of Church Home and Hospital, former member of the Junior League; active in United Fund and 1953 women’s division chair for National Foundation for Arthritis and Rheumatism\nSurvivors: Two sons Philip Noble Powell (Ruxton) and Dr. Thomas Hooker Powell (Baltimore); sister Jennette Howe [sic] Rustin (Charlottesville); four grandchildren',
            personId: 'mary-wilkins-rustin',
            layout: 'portrait'
          },
          {
            type: 'archivistNote',
            title: 'Bishop Powell & Mary Rustin Powell: Archival Caveats',
            status: 'strong-lead',
            summary: 'Preserves boundaries on the Dr. Cilley namesake link, 1937 Cathedral discrepancies, 1948 sailing dates, and colonial descent.',
            body: [
              'Dr. Philip Noble Cilley was Noble’s uncle by marriage (married to Mamie Whitman’s sister Sarah per the 1880 census), a strong namesake lead not explicit in primary birth records. *The Living Church* confirms Noble’s June 4, 1930 VTS honorary D.D. while showing three earlier 1920 VTS D.D.s, refuting claims his was the seminary’s first. Minor 1937 *Cathedral Age* discrepancies stay open: a Spring 1937 sketch prints Lowndesboro versus “Bessemer” in an editorial, and choir-awards photo hec.23051 is dated June 26 by LOC (naming Burr Piggott) versus June 27 by *The Cathedral Age* (naming Louis Hood Jr.). Bishop Powell’s 1968 Baltimore death certificate records cremation at Greenmount Crematory (December 2, 1968), while family interment records place both Powells at St. Thomas’, Owings Mills.',
              'For Mary Wilkins (Rustin) Powell: 1948 *Sun* dispatches report she returned ahead of Bishop Powell (who arrived August 19), while archivist Mary Klein’s 2018 *Episcopal Maryland* summary of Mary’s *Maryland Churchman* letter notes an August 13 departure — leaving her exact return sailing and the original 1948 *Maryland Churchman* text to be verified; 1948 *Sun* stories also print two Community Chest division targets ($147,880 vs. $151,800). Both her proposed New England chain (How → Seeley → Cowles → Hooker/Willett, Chapters 1–2) and great-grandson Rustin Bryant’s namesake link remain marked *strong-lead*.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch4-nashville-and-richmond',
        heading: 'Demonbreun Street and Grove Avenue',
        blocks: [
          {
            type: 'paragraph',
            text: 'Margaret’s maternal line took shape in two Southern capitals: Nashville, Tennessee, and Richmond, Virginia. In Nashville, the Morris household centered for four decades on 605 Demonbreun Street. Thomas Owen Morris Sr. — born near Saundersville in Sumner County to Nashville merchant Henry Morris and Cornelie Wills (his 1924 death certificate enters August 2, 1845, with an overtyped year matching his son’s August 2 birthday) — entered the wholesale grocery trade with Morris & Stratton and became a fixture of public life. He served in the 46th Tennessee General Assembly (1889–90), presided over the Board of Education, sat on the Davidson County Court as a magistrate, and spent fifty-seven years in Cumberland Lodge No. 8 (initiated December 17, 1866; raised March 4, 1867), serving as Grand Master of Tennessee in 1886–87. Sworn in on October 17, 1905, as Mayor of Nashville (1905–1907, correcting later “1906–08” errors), he welcomed railroad executives three days later with a crowd-pleasing pun on Illinois Central President Fish and closed his term on October 15, 1907, with a unanimously sustained veto blocking city water extensions to untaxed properties outside city limits.'
          },
          {
            type: 'plate',
            id: 'ch4-plate-mayor-morris',
            filename: 'thomas-owen-morris-sr-1907-mayor-portrait.jpg',
            title: 'Mayor Thomas Owen Morris Sr. of Nashville (1907)',
            year: '1907',
            caption: 'Contemporary portrait of Mayor T. O. Morris published on page 95 of the *1907 Tennessee State Fair Official Souvenir* during his 1905–1907 term as Mayor of Nashville.',
            credit: 'Tennessee State Fair Official Souvenir (1907)',
            citation: 'Tennessee State Fair Official Souvenir (1907), p. 95 ("Nashville — Queen City of the South")',
            transcript: '### TENNESSEE STATE FAIR OFFICIAL SOUVENIR (1907) — PAGE 95\nSection: "Nashville — Queen City of the South"\nPortrait Caption: "Mayor T. O. Morris"\nAudit Note: Contemporary photographic portrait of Thomas Owen Morris Sr. during his 1905–1907 term as Mayor of Nashville.',
            personId: 'thomas-owen-morris-sr',
            layout: 'portrait'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Thomas Owen Morris Sr. — Grand Master & Mayor of Nashville',
            text: [
              '“In my opinion we have too many Lodges. Masonry is too easy to get... as soon as the Lodge closes make a break for the door seemingly afraid that we will have to stop long enough to shake hands with each other. Let us get rid of this habit at once and try the old way awhile.” — Grand Master’s Annual Address, Nashville, Jan. 25, 1887',
              '“I recognize that a public office is a public trust. I shall ask not only the good wishes of the public but also its co-operation.” — Inaugural Oath, *The Nashville American*, Oct. 18, 1905',
              '“To-day I was introduced to President Fish, but before I got through with him I thought he was a whale, thirty-seven yards wide and all wool.” — Railway Welcome Banquet, *Nashville Banner*, Oct. 21, 1905'
            ],
            author: 'Thomas Owen Morris Sr.',
            date: '1887 & 1905',
            source: 'Maryland Grand Lodge Proceedings (May 1887, pp. 132–134); The Nashville American (Oct. 18, 1905, p. 9); Nashville Banner (Oct. 21, 1905, p. 5)',
            copyrightNote: 'Public domain (published 1887 & 1905)'
          },
          {
            type: 'paragraph',
            text: 'His wife, Mary Ann “Mary” (Snow) Morris (February 5, 1847 – March 28, 1934), daughter of Anthony Snow and Katherine Stratton, attended Elliott’s Female Academy (the Nashville Female Academy, printed “Elliot Female Academy” in her 1934 obituary) and belonged to Hillsboro Presbyterian Church. After the former mayor died suddenly of angina at 605 Demonbreun Street on November 8, 1924 (with Maxwell House founder Joel O. Cheek among his honorary pallbearers), Mary remained head of the house until dying there at eighty-seven. Beside them lived their son, merchandise and fruit broker Thomas Owen Morris Jr. (August 2, 1871 – October 10, 1930). On May 29, 1901, Thomas Jr. had married Addie Martin Glenn — daughter of John L. Glenn and a First Presbyterian Church member — at her brother Dr. Frank Glenn’s West Broad Street home. Addie died of pneumonia on January 9, 1910, leaving young sons Glenn (8) and Owen (5). Widowed Thomas Jr. returned with his boys to 605 Demonbreun Street, working until angina ended his life at fifty-nine.'
          },
          {
            type: 'paragraph',
            text: 'In Richmond, Virginia, lived Margaret’s maternal great-grandparents, Dr. Basil Dennis Spalding and Margaret (Cannon) Spalding. Born in Charles County, Maryland, on August 23, 1863 (AMA directories print 1864), to Basil D. Spalding and Sarah Ann P. Moore, Basil earned his M.D. at the University of Maryland in 1891 and practiced in Richmond by 1892 at Franklin and Fifth Streets — sharing hours and telephone with eye-ear-throat lecturer Dr. Charles M. Shields. Specializing in diseases of the eye, ear, nose, and throat, Dr. Spalding married Richmond native Margaret Cannon (c. 1878 – October 9, 1943), a communicant of St. James’s Episcopal Church, Woman’s Club member, and acknowledged data contributor to *Blairs of Richmond, Virginia* (1933). After health prompted a move to Harford County, Maryland — living near Churchville and Aberdeen into 1926 — the family returned to 1108 Grove Avenue in Richmond by September 1927, where Basil died on February 17, 1934; Margaret remained in Richmond until dying at the Berkeley Apartments on October 9, 1943, and both rest in Hollywood Cemetery.'
          },
          {
            type: 'paragraph',
            text: 'Their daughter Priscilla Moore Spalding — born in Richmond on October 16, 1906, and raised in Richmond and Harford County — met Nashville-born Owen Morris Sr. (May 19, 1904 – January 27, 1960) after he moved to Richmond as a wholesale roofing district manager living at the University Club. On June 7, 1930, the Rev. Churchill Gibson married them at St. James’s Episcopal Church, with a reception at 1108 Grove Avenue and Thomas O. Morris Jr. attending four months before his death. Owen’s career ran from Richmond contracting (1940) to wartime Atlanta with Owens-Corning Fiberglas Corporation (1941–47) and back to 2118 Stuart Avenue in Richmond (1950 Fiberglas district manager; civil engineer in concrete structures). He and Priscilla raised Margaret Glenn (“Margie”), Owen Jr., and Katharine Spalding (“Kathy”) before Owen died at fifty-five in 1960 and Priscilla at seventy-two in 1978, both buried at Hollywood Cemetery.'
          },
          {
            type: 'archivistNote',
            title: 'Morris & Spalding Documentary Notes',
            status: 'strong-lead',
            summary: 'Primary certificates resolve “Addie” vs. “Annie” and Mayor Morris’s 1905–07 term while preserving minor date variances and unverified leads.',
            body: [
              'Contemporary council proceedings (October 17, 1905 oath and October 15, 1907 veto) lock Thomas Owen Morris Sr.’s mayoral term to 1905–1907 against Ralph L. Scott Jr.’s secondary “1906–08” error (Scott p. 86’s lower portrait depicts Thomas O. Martin Sr., not Morris). January 10, 1910 *Tennessean* and *Banner* obituaries resolve the clerical “Annie Glenn” on Owen’s 1930 marriage return as Addie Martin (Glenn) Morris. Thomas Sr.’s 1924 death certificate carries an overtyped 1845 birth year; Mary Snow Morris’s 1934 death certificate omits “Ann,” and both an 1866 marriage citation and a WWI Red Cross knitting lead (“Mrs. T. O. Morris”) remain provisional.',
              'Dr. Basil Dennis Spalding’s Virginia death certificate records August 23, 1863 and 11:30 p.m. February 17, 1934 (matching the February 18 *Times-Dispatch*), versus birth year 1864 in AMA directories and February 18 in the March 1934 *Virginia Medical Monthly*; 1891–92 “Dennis Spaulding” entries remain probable leads. *Blairs of Richmond* (1933, p. ix) credits Margaret Cannon Spalding as an acknowledged contributor without establishing authorship of entry 362. For Owen Morris Sr. (*strong-lead*), official Vanderbilt University School of Engineering *Registers* confirm freshman enrollment from Montgomery Bell Academy in 1924–25 (p. 133) and repeated freshman standing in 1925–26 (p. 127), with no Owen Morris in 1926–27 or 1929–30 engineering rosters or 1929 B.E. degrees (1927–28 degree lists remain unlocated); his 1942 draft card names Owens-Corning without a job title, and 1946–48 Atlanta directories are indirect address leads only.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch4-st-james-to-ruxton',
        heading: 'St. James’s to Ruxton: The 1954 Generation',
        blocks: [
          {
            type: 'paragraph',
            text: 'On Saturday, August 28, 1954, at 5:00 p.m., the Powell–Rustin and Morris–Spalding lines met at St. James’s Episcopal Church in Richmond — the very sanctuary where the bride’s parents had married twenty-four years earlier. The Rev. Dr. Churchill J. Gibson stood alongside the groom’s father, Bishop Noble Cilley Powell of Maryland, who solemnized the vows and signed the Virginia Certificate of Marriage by hand. Given in marriage by Owen Morris Sr. in white organdie appliquéd with Swiss embroidery, twenty-two-year-old Margaret Glenn “Margie” Morris (Sweet Briar College Class of ’54) married twenty-four-year-old engineer Philip Noble Powell of Baltimore, with Katharine Spalding Morris as maid of honor, Owen Morris Jr. ushering, and Philip’s brother, Lieutenant Thomas Hooker Powell, as best man.'
          },
          {
            type: 'plate',
            id: 'ch4-plate-philip-andover',
            filename: 'philip-noble-powell-1948-andover-yearbook.jpg',
            title: 'Philip Noble “Phil” Powell — Phillips Academy, Andover (1948)',
            year: '1948',
            caption: 'Senior portrait of Philip Noble Powell in Phillips Academy’s *1948 Pot Pourri* (p. 80), listing Glee Club, J.V. Football, and J.V. Lacrosse. Though it printed prospective “Princeton,” Philip graduated from UVA (B.A. 1952) and Johns Hopkins (B.S.E. 1960).',
            credit: 'Phillips Academy, Andover (The 1948 Pot Pourri)',
            citation: 'Phillips Academy, Andover, The 1948 Pot Pourri, p. 80',
            transcript: '### PHILLIPS ACADEMY, ANDOVER — THE 1948 POT POURRI (SENIOR BIOGRAPHIES, PAGE 80)\nSubject: Philip Noble Powell ("Phil") — Baltimore, Maryland (with senior portrait)\nReported Birth: January 12, 1930 — Charlottesville, Va.\nActivities: Glee Club, J.V. Football, J.V. Lacrosse\nCollege Line: Prints "Princeton" (planned destination only — does not prove attendance or graduation; later earned Johns Hopkins B.S.E. June 14, 1960)',
            personId: 'philip-noble-powell',
            layout: 'wide'
          },
          {
            type: 'plate',
            id: 'ch4-plate-1954-marriage',
            filename: 'powell-morris-1954-va-marriage.jpg',
            title: 'Virginia Marriage Certificate — Philip Noble Powell & Margaret Glenn Morris (1954)',
            year: '1954',
            caption: 'Virginia Certificate of Marriage for August 28, 1954, signed by Bishop Noble C. Powell uniting son Philip Noble Powell and Margaret Glenn Morris in Richmond.',
            credit: 'Commonwealth of Virginia, Bureau of Vital Statistics',
            citation: 'Virginia Certificate of Marriage, City of Richmond, Clerk’s No. 21682 (Aug. 28, 1954)',
            transcript: '### COMMONWEALTH OF VIRGINIA — CERTIFICATE OF MARRIAGE\nJurisdiction: City of Richmond — Clerk’s No.: 21682 (A-COPY)\nLicense Issued: August 17, 1954 (Thos. R. Miller, Clerk of Hustings Court)\n### GROOM\nFull Name: Philip Noble Powell — Age 24, White, Single\nOccupation: Engineer\nBirthplace: Charlottesville, Va.\nResidence: Baltimore, Maryland\nParents: Noble C. Powell & Mary Rustin\n### BRIDE\nFull Name: Margaret Glenn Morris — Age 22, White, Single\nBirthplace: Richmond, Va.\nResidence: 2118 A Stuart Ave., Richmond, Va.\nParents: Owen Morris & Priscilla Spalding\n### CELEBRANT’S CERTIFICATE (OFFICIATED BY GROOM’S FATHER)\n> "I, Noble C. Powell, a Bishop of the Protestant Episcopal Church, do certify that on the 28th day of August, 1954, City of Richmond, Virginia, under authority of this license, I joined together in the Holy State of Matrimony the persons named and described therein... Given under my hand this 28th day of August, 1954. — Address of celebrant: Baltimore, Md. — Signed: Noble C. Powell."',
            personId: 'philip-noble-powell',
            layout: 'wide'
          },
          {
            type: 'paragraph',
            text: 'Born in Charlottesville on January 12, 1930, Philip attended Gilman School and Phillips Academy, Andover (1948), earned his B.A. at UVA (1952) and his Mechanical Engineering B.S.E. at Johns Hopkins (June 14, 1960), and retired from hydraulic and pneumatic engineering at Walter Rankin & Co., serving also as Churchman’s Club president and Bachelors Cotillon member. Across Towson and Ruxton — raising Missy, Noby, Molly, and Margaret at earlier family homes on Woodbine Avenue and Wagner Road before moving in 1984 to L’Hirondelle Club Road — Philip and Margie shared sixty-four years of marriage — volunteering each spring for the Maryland House and Garden Pilgrimage, hiking the Blue Ridge, retreating to Bishop Powell’s Virginia cabin, wintering at Sanibel Island’s Island Inn, gardening, tending two rescued dogs, and keeping Philip busy in retirement with part-time work at a pathology lab. When Philip died peacefully in his sleep at eighty-eight on September 29, 2018 (resting at Church of the Good Shepherd), daughter Missy Adams laughed to *The Baltimore Sun*: “He liked projects that he could only improve himself.”'
          },
          {
            type: 'paragraph',
            text: 'Their siblings ranged across medicine, industry, and the Navy. Philip’s brother, Dr. Thomas Hooker Powell, graduated in History from Princeton (1954; senior thesis *John Quincy Adams and the Growth of Democracy*) and earned his Johns Hopkins M.D. on June 12, 1962. A Johns Hopkins Hospital orthopedic surgeon, Dr. Powell served two two-month volunteer tours in South Vietnam (1967–69) under the AMA Volunteer Physicians for Viet Nam program — documented in *The Baltimore Sun* (November 7, 1967) and seven *Maryland State Medical Journal* notices (1967–72), earning a MedChi plaque in Baltimore on April 9, 1969.'
          },
          {
            type: 'paragraph',
            text: 'Margie’s brother Owen Morris Jr. (c. 1935–36 – November 20, 2011) attended Thomas Jefferson High School, Episcopal High School, UVA, and the University of Richmond, served in the U.S. Army, and worked across five American food and tobacco icons — American Tobacco, Eskimo Pie, and C. F. Sauer in Richmond, before relocating to Philadelphia in 1977 as Director of Purchasing for Whitman’s Chocolates and Tasty Baking Company (quoted in a November 1990 *Philadelphia Inquirer* feature on fuel and packaging costs). Married fifty-one years to Elsie Tucker Ellerson, Owen served as Sunday School Superintendent and vestryman at St. James’s and treasured the family’s fifty-plus-year annual “East Coast Championship” croquet tournament.'
          },
          {
            type: 'paragraph',
            text: 'Margie’s sister, Katharine Spalding “Kathy” Morris, married U.S. Navy Lieutenant Robert Charles “Bob” Loomis Jr. (c. 1937 – January 22, 2023) at St. James’s on November 14, 1964 — with Margie as matron of honor, Philip ushering, and their daughters as junior bridesmaids and flower girl (resolving an old family-note mix-up that mistakenly linked Loomis to Margie). Nine U.S. Navy Officer Registers (1960–80) and U.S. Senate confirmation rolls (*Congressional Record*, Vol. 122, May 1976) confirm Bob’s rise from OCS Ensign (November 20, 1959) and Regular Navy Lieutenant Commander (October 1, 1968) to full Surface Warfare Commander (date of rank July 1, 1975, active through at least October 1980), while press and family accounts span twenty-five years of service: Hawaii, a second Vietnam tour noted in February 1969 (cited in family and obituary accounts with the Mekong Delta Mobile Riverine Force), and command (1974–76) of the U.S. Navy Communications Unit in Christchurch, New Zealand, supporting Operation Deep Freeze — where Bob calmly told UPI on August 30, 1976, after demonstrators toppled an antenna, “Our communications are not impaired. We have flexibility.” Married fifty-eight years, Kathy and Bob settled in Virginia Beach, where Bob was an active birder with the Virginia Beach Audubon Society.'
          },
          {
            type: 'archivistNote',
            title: 'Documentary Boundaries for the 1954 Generation',
            status: 'strong-lead',
            summary: 'Distinguishes verified public milestones from post-1980 records awaiting archives, military orders, or primary certificates.',
            body: [
              'Philip Noble Powell’s 1948 Andover yearbook, 1954 marriage certificate, and June 14, 1960 Hopkins B.S.E. roll are verified; his September 29, 2018 death date is inferred from the October 3 *Sun* obituary, and the 2006 pathology-lab retirement update is an indirect Sweet Briar class-notes summary. For Dr. Thomas Hooker Powell (*strong-lead*), his 1954 Princeton thesis catalogue record, 1962 Hopkins M.D., and 1967–72 *Sun* and *MSMJ* Vietnam notices are verified (no hospital assignment stated); his middle name “Hooker” does not prove colonial descent alone, and four 1984–88 initials-only “Powell TH” medical-journal letters/articles remain unattributed.',
              'For CDR Bob Loomis (*strong-lead*), nine NAVPERS 15018 Navy Registers (1960–80, including Oct. 1976 p. 27, Oct. 1978 p. 21, and Oct. 1980 p. 15) together with May 1976 U.S. Senate confirmation (*Congressional Record*, Vol. 122, pp. 13358, 15806, 15908–09) confirm OCS Ensign (Nov. 20, 1959) through full Commander (Surface Warfare 1110, date of rank July 1, 1975, active through at least Oct. 1, 1980), and press notices verify his 1969 Vietnam tour and 1974–76 Christchurch command (which does not prove a personal Antarctic landing); exact retirement date after Oct. 1980, Mobile Riverine Force orders, and exact birth/death dates await post-1980 Navy records and the full 2023 obituary. For Margie Morris Powell (*strong-lead*), her 1950 census, 1954 marriage certificate, Sweet Briar notes (1951–2006), and 1975–2008 MHGP press coverage (beginning with her April 1975 Ruxton and Lake Roland tour chairmanship and March 1976 *Evening Sun* planning photo) are verified. Official *Bulletin of Sweet Briar College* catalogs list Margaret Glenn Morris in the 1950–51 Freshman (Nov. 1950, p. 159) and 1951–52 Sophomore (Nov. 1951, pp. 159–160) Class of 1954 rosters while omitting her from the November 1952 junior, November 1953 senior, and June 1954 B.A. degree lists — matching the December 14, 1953 *Richmond Times-Dispatch* report distinguishing her St. Catherine’s graduation from Sweet Briar attendance (alumnae class rolls include non-graduates). Primary 2026 vital records, NSCDA-MD papers, and the 60th-reunion gardening story await primary confirmation.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch4-margie-tribute',
        heading: 'Margie’s Maryland',
        blocks: [
          {
            type: 'plate',
            id: 'ch4-plate-margie-mhgp',
            filename: 'margie-powell-2008-baytimes-mhgp.jpg',
            title: 'The 71st Annual Maryland House & Garden Pilgrimage (2008)',
            year: '2008',
            caption: 'Feature in Centreville’s *Bay Times and Record Observer*, February 1, 2008, previewing over sixty historic sites across Maryland and quoting Executive Director Margaret Powell.',
            credit: 'Bay Times and Record Observer (Centreville, MD)',
            citation: 'Bay Times and Record Observer (Centreville, MD), Friday, February 1, 2008, p. A6 (by Jennifer Gunshannon)',
            transcript: '### BAY TIMES AND RECORD OBSERVER (CENTREVILLE, MD) • FRIDAY, FEBRUARY 1, 2008, P. A6\nHeadline: Celebrate spring with annual House and Garden Pilgrimage / Tour scheduled to visit Kent County on May 3\nByline: Jennifer Gunshannon, Staff Writer\nSummary: Previews the 71st annual Maryland House and Garden Pilgrimage (over 60 historic sites across Maryland, including 11 Kent County stops on May 3, 2008).\nKey Quote: "To ensure that the tours will have something for everyone our planning begins a year in advance as [our] committee members seek out the most interesting sites, some of which have never before been open to the public," said Margaret Powell, executive director, in a press release.',
            personId: 'margie-morris-powell',
            layout: 'portrait'
          },
          {
            type: 'tribute',
            label: 'In Loving Memory',
            name: 'Margaret Glenn “Margie” (Morris) Powell',
            dates: 'October 3, 1931 – October 16, 2026',
            subtitle: 'Mother, Gardener & Fifty-Year Steward of the Maryland House and Garden Pilgrimage',
            portrait: null,
            paragraphs: [
              'Reading forty years of *Sweet Briar Alumnae Magazine* Class of 1954 notes is watching Margie Morris Powell in constant motion. In 1967, while raising four children in Ruxton, a classmate reported finding her busy judging flower shows and giving ballet lessons. By 1979 she was teaching tennis and geriatric movement therapy; in 1983 she led an exercise class; and during a November 1995 Classics Club visit to Baltimore’s Walters Art Gallery (reported in the Spring 1996 magazine), she lodged two visiting Sweet Briar students.',
              'Above all, Margie gave five decades to preserving Maryland’s historic houses and gardens. Chairing the Ruxton and Lake Roland tour for the Maryland House and Garden Pilgrimage by April 1975 and serving on its central committee by 1979, she worked for years as executive secretary before stepping into the Executive Director post by 1996 — coordinating committees a year ahead of every spring tour to open more than sixty sites, from Annapolis’s Hammond-Harwood House to Kent County homes and gardens, in support of historic preservation. Speaking to *The Washington Post* in April 2004, she summed up the work in eight plain words: “This day recalls a gracious way of living.”',
              'An active member of the Hardy Garden Club alongside service with the National Society of the Colonial Dames of America in Maryland, Art for Hospitals, and the Sheppard Pratt Women’s Board, Margie was a hands-in-the-soil gardener — famously missing her 60th Sweet Briar reunion after throwing out her back gardening just three days before the trip. From Richmond’s 2118 Stuart Avenue to sixty-four years beside Philip in Towson and Ruxton (and more than three decades on L’Hirondelle Club Road), winters on Sanibel Island, and ninety-five full years culminating in Towson in October 2026, Margie passed down an abiding love for old houses, living gardens, and the steady, cheerful work of tending both.'
            ],
            closingLine: 'Remembered with love and gratitude by her family across Maryland and Virginia.'
          },
          {
            type: 'crossRef',
            targetChapter: 7,
            text: 'The story of Philip and Margie’s four children — Missy, Noby, Molly, and Margaret — and the 1985 wedding uniting Margaret with Ric Bryant continues in Chapter 7, “Towson, Ruxton & Three Blessings.” First, Part II turns south to Ric’s heritage in the Carolinas.'
          }
        ]
      }
    ],
    sources: {
      summary: 'Grounded in Virginia, Tennessee, and Maryland vital registers, 1910–1950 federal censuses, Bishop Noble C. Powell’s writings and Library of Congress Harris & Ewing photographs, Nashville and Richmond municipal/medical press, U.S. Navy Officer Registers, and Sweet Briar and Maryland House & Garden Pilgrimage archives.',
      items: [
        { label: 'Rt. Rev. Noble Cilley Powell Primary Papers & Press (1917–68)', detail: '1917 WWI Draft Card; Diocese of Virginia Council Journals (1921–30); The Cathedral Age (1937–42, incl. 1939 Hale Sermon); LOC Harris & Ewing hec.22666/22929/23051/23359; Congressional Record (1939, 1940, 1951); The Witness (1945, 1954); The Living Church (1954); Baltimore Sun (1941, 1948, 1954, 1968); David Hein (2001)', url: '' },
        { label: 'Mary Wilkins (Rustin) Powell Records (1920–74)', detail: 'Charlottesville Daily Progress (1920, 1924); Omaha World-Herald (Apr. 20, 1924); The Cathedral Age All Hallows Guild (1938–41); Evening Sun & Baltimore Sun (Aug.–Oct. 1948, May 29, 1974); Episcopal Maryland (2018)', url: '' },
        { label: 'Morris Family of Nashville Records (1886–1934)', detail: 'MD & NC Grand Lodge Proceedings (1887–88); Nashville American & Banner (1901, 1905, 1907, 1910, 1924, 1930); 1907 Tennessee State Fair Souvenir & Book of American Municipalities; Tennessean (1910, 1924, 1934); TN Death Certs #2398, #22464, #5000', url: '' },
        { label: 'Spalding & Morris of Richmond Records (1892–1978)', detail: '1892 Physicians’ Directory; VA Birth Reg #764 (1906); Richmond & Harford Co. Censuses (1910–50); Bel Air Aegis (1926); Richmond News Leader (1927); Vanderbilt University Registers (1924–26, 1926–27, 1929–30); Blairs of Richmond (1933); VA Death Certs (1934, 1960, 1978); VA Medical Monthly (Mar. 1934); Richmond Times-Dispatch (1930, 1934, 1943, 1954, 1960, 1964, 1978, 2011)', url: '' },
        { label: 'Philip Noble Powell, Dr. Thomas Hooker Powell & CDR Bob Loomis (1948–2023)', detail: 'Andover 1948 Pot Pourri; 1954 VA Marriage Cert; Princeton Thesis Central (1954); JHU Degrees (1960, 1962); Baltimore Sun (1967, 1969, 2018); Maryland State Medical Journal (1967–72); U.S. Navy Registers (NAVPERS 15018, 1960–80); Congressional Record (Vols. 112, 118, 122); Philadelphia Inquirer (1981, 1990); Sarasota Journal (1974) & UPI (1976); Baltimore Co. Circuit Court Land Indexes (1957–87)', url: '' },
        { label: 'Margaret Glenn “Margie” (Morris) Powell Archive (1950–2026)', detail: 'Bulletin of Sweet Briar College (Nov. 1950–Nov. 1954); Richmond Times-Dispatch (Dec. 14, 1953; Aug. 30, 1954); Sweet Briar Alumnae Magazine (1967, 1979, 1983, 1994, 1996, 2006); Baltimore Sun (Apr. 20, 1975; Apr. 22, 1979); Evening Sun (Mar. 4, 1976); Boxwood Bulletin (1994, 1999); Washington Post (Apr. 28/29, 2004); Bay Times and Record Observer (Feb. 1, 2008)', url: '' }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
