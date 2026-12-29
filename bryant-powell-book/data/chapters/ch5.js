(function (global) {
  'use strict';
  var B = global.BOOK_DATA = global.BOOK_DATA || {
    frontMatter: null,
    chapters: {},
    backMatter: null
  };

  B.chapters[5] = {
    id: 'ch5',
    number: 5,
    part: 2,
    title: 'Catfish Creek & Sampson County',
    subtitle: 'Carolina Planters, Reconstruction Letters, Elmira Prison, and Four Generations of Longevity',
    eraSpan: '1701–1935',
    personIds: [
      'jesse-bryant',
      'mourning-nancy-smith',
      'william-h-bryant',
      'rebecca-miller',
      'stephen-d-bryant',
      'martha-price',
      'ferdinand-davis-bryant',
      'mary-glenn-morse',
      'sidney-e-mcmillan',
      'adelaide-sherwood-mcmillan',
      'frederick-morse-bryant-i',
      'lillie-stokes-mcmillan',
      'john-herring-jr',
      'rebecca-loftin',
      'richard-herring',
      'sarah-meredith-andrews',
      'thomas-thornton-ii',
      'thomas-underwood',
      'sarah-sally-thornton',
      'isaiah-warren-i',
      'duncan-campbell-mcphail',
      'pheroba-warren',
      'jonathan-bruce-herring-i',
      'bathsheba-sessions',
      'josiah-underwood',
      'sabra-royal',
      'joseph-herring',
      'elizabeth-ann-mcphail',
      'jacob-underwood',
      'mary-jane-parker',
      'owen-lafayette-herring',
      'sarah-caroline-boykin',
      'joseph-boon-herring',
      'emily-jane-underwood',
      'rufus-king-herring-i',
      'adrian-herring',
      'rosa-myrtle-herring',
      'troy-isaiah-herring',
      'janie-herring-fisher',
      'isoline-herring-griffin'
    ],
    epigraph: {
      text: 'The certificate and papers I hold in my hand, to wit: the plats I have named, all came attached together and the pin hole, where they were attached together, is apparent through them all, where they were pinned together, but the pin has got out in handling them.',
      attribution: 'Ferdinand Davis Bryant, Esq.',
      source: 'Sworn trial testimony, Battle v. Cape Fear Lumber Co., 80 S.C. 273, 275 (1908)'
    },
    lineageRibbon: {
      title: 'How This Chapter Connects to Ric',
      anchor: 'Ric Bryant',
      caption: 'Two Carolina roots — South Carolina Bryants and McMillans, and North Carolina Herrings and Underwoods — travel north to Baltimore in Chapter 6.',
      paths: [
        {
          branch: 'Bryant & McMillan (SC)',
          nodes: [
            { label: 'Jesse Bryant', dates: 'c. 1750–1822', personId: 'jesse-bryant', inChapter: true, note: 'm. Mourning Smith' },
            { label: 'William H. → Stephen D.', dates: '1779–1892', personId: 'stephen-d-bryant', inChapter: true, uncertain: true, note: 'candidate link' },
            { label: 'F. D. Bryant, Esq.', dates: 'c. 1848/49–1911', personId: 'ferdinand-davis-bryant', inChapter: true, note: 'm. Mary Glenn Morse' },
            { label: 'Frederick M. Bryant I', dates: '1879–1965', personId: 'frederick-morse-bryant-i', inChapter: true, note: 'm. Lillie McMillan' },
            { label: 'Fred Jr. → Fred III', dates: 'Ch. 6', inChapter: false },
            { label: 'Ric', dates: 'Ch. 7', personId: 'ric-bryant', inChapter: false, isAnchor: true }
          ]
        },
        {
          branch: 'Herring & McPhail (NC)',
          nodes: [
            { label: 'John & Richard Herring', dates: '1701–1803', personId: 'richard-herring', inChapter: true },
            { label: 'John (“Jonathan”) Herring', dates: 'd. by 1821', personId: 'jonathan-bruce-herring-i', inChapter: true, uncertain: true, note: 'm. Bathsheba Sessions' },
            { label: 'Joseph Herring', dates: '1802–1880', personId: 'joseph-herring', inChapter: true, note: 'm. Elizabeth McPhail' },
            { label: 'Pvt. Joseph “Boon” Herring', dates: '1842/44–1922', personId: 'joseph-boon-herring', inChapter: true, note: 'm. Emily Underwood' },
            { label: 'Rosa Myrtle Herring', dates: '1876–1966', personId: 'rosa-myrtle-herring', inChapter: true, note: 'm. Adrian Herring' },
            { label: 'Odie → Mary Herring', dates: 'Ch. 6', inChapter: false },
            { label: 'Ric', dates: 'Ch. 7', personId: 'ric-bryant', inChapter: false, isAnchor: true }
          ]
        },
        {
          branch: 'Underwood & Thornton (NC)',
          nodes: [
            { label: 'Thomas Thornton II', dates: 'c. 1735–1806', personId: 'thomas-thornton-ii', inChapter: true },
            { label: 'Thomas & Sally Underwood', dates: '1743–1849', personId: 'thomas-underwood', inChapter: true, note: '1783 bond' },
            { label: 'Josiah Underwood', dates: '1786–1854', personId: 'josiah-underwood', inChapter: true, uncertain: true, note: 'm. Sabra' },
            { label: 'Jacob Underwood', dates: 'c. 1817–1896', personId: 'jacob-underwood', inChapter: true, note: 'm. Mary Jane Parker' },
            { label: 'Emily Jane → Myrtle', dates: '1850–1966', personId: 'emily-jane-underwood', inChapter: true },
            { label: 'Odie → Mary Herring', dates: 'Ch. 6', inChapter: false },
            { label: 'Ric', dates: 'Ch. 7', personId: 'ric-bryant', inChapter: false, isAnchor: true }
          ]
        }
      ]
    },
    sections: [
      {
        id: 'ch5-opening',
        heading: null,
        blocks: [
          {
            type: 'paragraph',
            dropCap: true,
            text: 'Ric Bryant’s heritage begins on two low-lying stretches of the Carolina coastal plain sixty miles apart. South of the state line, in Marion District, South Carolina, the Bryants and McMillans farmed along Catfish Creek and the Little Pee Dee; north of the border, in Sampson County, North Carolina, the Herrings, Underwoods, Thorntons, McPhails, and Warrens settled between the Black River and Little Coharie Creek. Unlike the New England town books of Part I, Carolina family history survives mainly in wills, dower plats, estate auctions, muster cards, and newspaper obituaries. As Marion lawyer Ferdinand Davis Bryant once told a courtroom about detached land plats, the pin holding older records together often slipped out in the handling — leaving an archivist to mark every verified join, and every open gap, plainly.'
          },
          {
            type: 'paragraph',
            text: 'Two wills recorded in Marion District anchor the Bryants on Catfish Creek. On June 10, 1797 (in Liberty County, renamed Marion District in 1798 before probate in 1802), John Smith left his hundred-acre dwelling plantation and mill seat — bought from Evan Evans — plus livestock and an enslaved girl to “my daughter Mourning Bryant.” On February 24, 1818, planter Jesse Bryant left his Catfish Creek home plantation and an enslaved girl whose name reads Sue or Jin to daughter Smithy, a life estate to his wife Mourning (Smith) Bryant (neither will uses the later nickname “Nancy”), and equal shares to ten children including “Wm Briant.” Witness oaths on October 28, 1822 prove Jesse died before that date, refuting secondary November 7 claims.'
          },
          {
            type: 'plate',
            id: 'ch5-plate-jesse-will',
            filename: 'jesse-bryant-1818-sc-will.jpg',
            title: 'Will of Jesse Bryant (Marion District, S.C., 1818 / Sworn 1822)',
            year: '1818',
            caption: 'Marion District Will Book 1, page 204 records Jesse Bryant’s February 24, 1818 will naming his Catfish Creek plantation, wife Mourning Briant, son “Wm Briant,” nine other children, and an enslaved girl (read Sue or Jin); the October 28, 1822 witness oath fixes his death before that date.',
            credit: 'Marion District, S.C. Will Book 1, p. 204',
            citation: 'Marion District, SC Will Book 1, p. 204 — Jesse Bryant Will, Feb. 24, 1818; witness oath Oct. 28, 1822; recorded June 15, 1829 (Ancestry)',
            transcript: '### MARION DISTRICT, S.C. WILL BOOK 1, PAGE 204 • JESSE BRYANT’S WILL\nTestator: Jesse Bryant of Marion District, State of South Carolina\nDate of will: February 24, 1818 (42nd year of American Independence)\nBequest to daughter Smithy: One enslaved girl named Sue [or Jin?] and the home plantation on Catfish Creek\nLife estate: Well beloved wife Mourning Briant, all remainder real and personal during her lifetime\nSurviving children named: Elizabeth Martin, Wm [William] Briant, Jas Briant, Jesse Briant, Mary Finklea, Sally Perritt, Mourning Harrell, Betsy Perritt, Milly Gasque, and Smithy Briant (equal division after Mourning’s death)\nExecutors: Son “Jim” [uncertain — Jas or Jesse?] Briant and son-in-law Aaron Martin\nWitnesses: James Crawford, Levi Hays, and Willis Finklea\nProbate oath: Sworn before Thomas Harllee, Ordinary of Marion District, October 28, 1822 by Willis Finklea and James Crawford\nRecording date: Recorded June 15, 1829 [Oct. 28, 1822 oath proves Jesse died before that date, refuting Nov. 7, 1822]',
            personId: 'jesse-bryant',
            layout: 'wide'
          },
          {
            type: 'paragraph',
            text: 'Jesse’s son William H. Bryant farmed in Marion at age seventy-six in 1850 ($500 real estate) and eighty-one in July 1860 alongside Rebecca (Miller) Bryant (63 and 73). In 1902, county historian W. W. Sellers preserved local folklore of Constable William chasing a bull yearling by its tail to slap a magistrate’s writ across its back (“I levy upon this yearling in the name of the State of South Carolina.”), while warning honestly that he was “not reasonably certain” of the Bryant pedigree — first calling Stephen D. Bryant “the father or grand-father of F. D. Bryant, Esq.,” before calling him father. The 1850 Marion census lists farmer Stephen D. Bryant (32) and Martha (Price) Bryant (29) with James (4) and “Firdinand” (3), and James Calvin Bryant’s 1916 Horry death certificate explicitly names his parents Stephen Dennis Bryant and Martha Price. Even so, direct probate proof linking William to Stephen and Stephen to Ferdinand remains open.'
          },
          {
            type: 'archivistNote',
            title: 'Candidate Marion District Bryant Links',
            status: 'strong-lead',
            summary: 'Wills prove Jesse → William, and census plus a brother’s 1916 certificate strongly align Stephen D. and Martha Price with Ferdinand, but intervening parent edges remain provisional.',
            body: [
              'Mourning Smith → William, William & Rebecca Miller → Stephen D. Bryant, and Stephen D. & Martha Price → Ferdinand Davis Bryant all remain candidate-parent links pending Marion probate proof. William’s middle initial “H.,” Rebecca’s maiden surname Miller, and Constable William’s bull-yearling tale derive from Sellers’s qualified 1902 history. Exclude two unrelated Marion records: two Carmichael children carried over atop page 150 of the 1860 census after S. D. Bryant’s family, and unverified 1868/1869 Antioch Baptist membership lists naming a William and Rebecca Bryant without ages or kinship.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch5-black-river-sampson',
        heading: 'Black River, Little Coharie & Antebellum Sampson County',
        blocks: [
          {
            type: 'paragraph',
            text: 'North of the border, the Herring paper trail opens in colonial deeds and wills that also document antebellum enslavement candidly. On December 19, 1743, Craven County planter Cornelius Lofton conveyed an enslaved girl named Dido to “my dearly beloved daughter Rebeckah Herring wife of John Herring.” Thirty years later, on October 23, 1773, New Hanover planter John Herring signed his loose original will (proved April 1774), naming wife Rebecca, sons Richard and sole executor John, daughters Sarah Treadwell and Martha Hawes, and six enslaved people (matching both 1774 executor inventories of six): Sally, a man whose name reads approximately Jack Paddy (second word uncertain), a woman whose name is crossed by a fold (supplied as Rose in New Hanover Will Book C, pp. 143–144, a qualified register reading), Isaac, Ben (uncertain), and Jack. Reconstructions identify them as John Herring Jr. (c. 1701–1774) and Rebecca (Loftin) Herring, though neither document uses “Jr.” or bridges Craven 1743 conclusively to New Hanover 1773.'
          },
          {
            type: 'paragraph',
            text: 'Son Richard Herring (1726–1803) is traditionally identified with the Richard Herring who appears in the 1788 North Carolina House of Commons journals co-petitioning with John Devane over the destroyed Revolutionary Black River public gun works (£1,000 drawn, lost vouchers, their report paired with Patriot Timothy Bloodworth), though proving the 1773 will legatee and 1788 petitioner are the same man still awaits original deeds and probate files. A March 3, 1802 Sampson will-book copy for Richard names wife “Sarah” and six children without supplying the traditional maiden name Sarah Meredith (Andrews) Herring. In the next generation, Richard Sessions’s probable April 11, 1812 Sampson will proves daughter Bathsheba (Sessions) Herring alongside brother “Boon Sessoms” — supplying the “Boon” middle name carried down to her descendants. Yet the 1821–1828 Sampson estate files naming Bathsheba as widow call her late husband strictly “John Herring Deceased,” never the traditional Jonathan Bruce Herring I (c. 1766–1814).'
          },
          {
            type: 'paragraph',
            text: 'Those 1821–1828 Sampson estate papers preserve a stark picture of antebellum farm wealth. On September 25, 1821, a county jury surveyed Bathsheba’s 713-acre Little Coharie and Rattlesnake Branch dower while a separate court-appointed committee partitioned enslaved people valued at $5,000 into ten shares (leaving six for minor heirs), and an 1821 county committee set aside her year’s provisions (crops, twenty-four hogs, cattle, and leather sides). Four days earlier, administrator Stephen Herring’s auction inventory had counted sixteen enslaved people — four left nameless with the clerk’s note, “I cannot recollect there names” — while Bathsheba bought a side saddle (25¢), quilt (60¢), and five turkeys ($2.17), and Joseph Herring (1802–1880) bought a loom, plow gear, oxen, chairs, and a “Fammily Bible” (60¢, right below a second Bible bought by Enoch Herring for 50¢). At November Term 1823, heir Joseph Herring drew Lot 2 (enslaved Isaac and Rose, $650), and after Bathsheba’s death in late 1854, administrator Joseph Herring returned her inventory and credit sale of enslaved men Jacob (47) and Owen (38) to John H. Spearman ($800 and $805).'
          },
          {
            type: 'paragraph',
            text: 'Three neighboring Sampson lines married directly into Joseph Herring’s family. In 1801, Thomas Thornton II (styling himself “Thomas Thornton Senr” in the will, signed “Thos Thornton”) left an enslaved woman whose name appears to read Dinah and “one still and worm” to son Benjamin (shared with brothers Nathaniel and Thomas) and a fifth of his stock cattle to “my beloved Daughter Sally Underwood”; the May 4, 1807 distribution awarded equal £38 5s. shares to Nathaniel, Thomas, Sarah “Sally” (Thornton) Underwood, and William and Zilpah Lee. A March 10, 1783 Johnston County bond abstract pairs Sarah with Thomas Underwood (c. 1743–April 4, 1803; buried at Salemburg’s Underwood Cemetery with Sarah, d. May 1849), whose February 1821 settlement by executors Nathaniel and Thomas Thornton paid equal $7.12½ shares including heir Josiah Underwood (1786–1854). Farming with Sabra (Royal) Underwood in 1850 next door to his will witnesses Owen and Haywood Butler, Josiah left $1 in his March 24, 1854 will to son Jacob Underwood (c. 1817–November 27, 1896) in addition to prior gifts. Jacob helped build Clinton’s Methodist church (co-signing its October 7, 1859 trustees’ report valuing the nearly completed church at $2,500), farmed in Honeycutts with Mary Jane (Parker) Underwood (c. 1826–April 9, 1886), and in his signed June 17, 1896 will left grandson James O. Crumpler the bed and quilts from his unnamed first wife “to make him comfortable in cold weather” while splitting his residual personal estate among four daughters led by Emily Jane Herring.'
          },
          {
            type: 'paragraph',
            text: 'Joseph Herring married Elizabeth Ann (McPhail) Herring, named daughter “Elizabeth Herring” (bequeathed bed, furniture, and enslaved girl Hannah) alongside sister Mary Herring (Sam) and co-executors “Joseph Hering” and son Duncan C. McPhail in Duncan Campbell McPhail’s October 12, 1838 will — proved at February Term 1841 (refuting later 1847 death claims) and signed simply “D. McPhail” with no “Campbell” on the father. Duncan lent enslaved workers Ben and Nett to wife Pheroba (Warren) McPhail, who appears among nine residuary heirs in Isaiah Warren I’s September 4, 1846 will (lending wife Nancy one-third of his Little Coharie plantation and enslaved boy Tom “not to be removed out of Sampson County,” devising land to “My Beloved Son” Isaiah Jr., and inserting a clause to sell Tom after Nancy’s death). Enumerated at age eighty-two as “Pheebe McPhail” in 1870 in Joseph and Elizabeth Herring’s Honeycutts household, Pheroba links three generations — yet her father’s file carries a dramatic conflict. Sampson Court proved Isaiah Warren Sr.’s will at August Term 1847 (estate sale terms already call him dead July 15, 1847), fitting three June 1847 North Carolina notices (*Fayetteville Observer*, *North-Carolinian*, and *Wilmington Journal*) reporting Isaiah Warren of Sampson died June 11, 1847 in his ninety-ninth year — yet clashing directly with three September 1848 notices in the same papers (including the September 5, 1848 *Fayetteville Weekly Observer*) praising Revolutionary soldier Isaiah Warren dying August 11, 1848 in his ninety-ninth year after refusing a pension.'
          },
          {
            type: 'plate',
            id: 'ch5-plate-isaiah-warren-obit',
            filename: 'isaiah-warren-i-1848-fayetteville-obit.jpg',
            title: 'Obituary of Mr. Isaiah Warren — Fayetteville Weekly Observer (Sept. 5, 1848)',
            year: '1848',
            caption: 'This September 5, 1848 notice (one of three Sept. 1848 soldier notices) reports Isaiah Warren dying August 11, 1848 in his ninety-ninth year — directly dueling with three June 1847 notices in the same NC papers reporting his death June 11, 1847 and Sampson Court’s August Term 1847 probate.',
            credit: 'Fayetteville Weekly Observer, Sept. 5, 1848, p. 3',
            citation: 'Fayetteville Weekly Observer (Fayetteville, NC), Tuesday, September 5, 1848, p. 3 (Newspapers.com)',
            transcript: '### FAYETTEVILLE WEEKLY OBSERVER (FAYETTEVILLE, NC) • TUESDAY, SEPTEMBER 5, 1848, P. 3\n### VERBATIM OBITUARY\n> "In Sampson county, on Friday the 11th ult. [Aug. 11, 1848], Mr. ISAIAH WARREN, a soldier of the American Revolution, in the 99th year of his age. In his death our country has lost a man endowed with such pure and patriotic principles, that he never would draw a pension for his services in that eventful struggle. He has left an aged widow, which was his fourth wife, and a large circle of relatives and friends, to mourn their irreparable loss. He died as he lived, a worthy member of society, and advocating all the great and patriotic measures advocated by the Whig party of the present day.—[Com."',
            personId: 'isaiah-warren-i',
            layout: 'inset'
          },
          {
            type: 'archivistNote',
            title: 'Sampson County Conflicts & Provisional Links (1743–1854)',
            status: 'conflict',
            summary: 'Several colonial and antebellum Sampson links involve direct date conflicts or candidate-parent boundaries.',
            body: [
              'Herrings: Neither the 1743 Craven deed nor the 1773 New Hanover will adds “Jr.” or proves Rebecca Loftin’s maternity of Richard (candidate-parent), while executor John’s October 6, 1774 inventory locally styles the deceased “John Herring Senr Decd” without resolving earlier “Jr.” records; linking the 1773 legatee conclusively to the 1788 Black River gun-works co-petitioner awaits original deeds and probate proof. Richard’s 1802 will omits “Andrews,” and the 1821–1828 Sampson estate files prove widow Bathsheba and heir Joseph (no kinship degree stated) for “John Herring” without ever expanding “John” to “Jonathan Bruce” or reconciling an 1821 sale/year’s support with the proposed March 3, 1814 death date (all parent links Richard/Sarah → John/Jonathan → Joseph and Bathsheba → Joseph stay candidate-parent).',
              'Warren & McPhail: Sampson Court proved Isaiah Warren Sr.’s 1846 will at August Term 1847 (dead by July 15, 1847), matching three June 1847 NC newspaper notices (Fayetteville Observer June 15, North-Carolinian June 19, Wilmington Journal June 25, 1847) reporting Isaiah Warren died June 11, 1847 in his 99th year — yet directly dueling with three Sept. 1848 Revolutionary soldier notices (Aug. 11, 1848) in the same papers (neither cluster names heirs; a 1965 DAR grave list also misprints his will date, Sept. 4, 1846, as his death date), so neither 1848 death nor Revolutionary service can safely be assigned without reconciliation. Duncan McPhail’s 1838 will (proved Feb. 1841, not 1847) omits “Campbell” — and son Isaiah McPhail’s May Term 1866 dower answer (film 007384320 fr. 839) expressly refutes “Duncan C.” on the father — while wife Phereby’s maternity of Elizabeth remains candidate-parent and Duncan’s birthplace conflicts between Scotland (1913 obit) and North Carolina (1910 census).',
              'Underwood & Thornton: Sarah Thornton’s maternity of Josiah stays candidate-parent (a separate 1847/49 Sarah Underwood will omitting Josiah, an 1845 “about ninety” pension affidavit, and May 15/25, 1849 NC press notices reporting Mrs. Sarah Underwood died May 6, 1849 at age 99 — in sharp conflict with a proposed c. 1767 birth — stay provisional). Sabra’s maiden surname Royal and maternity of Jacob (candidate-parent) remain unproved; her omission from the Nov. 5, 1834 seven-heir oath in Revolutionary pensioner William Royal’s file (W.6108) weighs against assigning her to that family.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch5-mcmillan-reconstruction',
        heading: 'Major Sidney McMillan: The Bloody Tenth, Amnesty & Reconstruction',
        blocks: [
          {
            type: 'paragraph',
            text: 'No figure in Chapter 5 left a sharper paper trail through secession and Reconstruction than Major Sidney E. McMillan (c. 1831–33–October 15, 1902), born at Tabernacle nine miles below Marion, South Carolina, to a Scottish-born father. Appointed Marion postmaster in May 1857, elected Major of the Lower Battalion, 33rd South Carolina Militia that August (280 to 240 over R. F. Graham), and serving as magistrate and acting coroner in April 1860, McMillan lost his first wife in July 1858. Seventeen months later, on December 6, 1859, he married twenty-year-old Adelaide “Addie” Sherwood of Wilmington (daughter of D. Sherwood, Esq.) before Rev. M. B. Grier, bringing her to Marion for nearly seventy-four years.'
          },
          {
            type: 'paragraph',
            text: 'In 1861 McMillan helped raise a company in the Tenth South Carolina Regiment — the “Bloody Tenth” — serving as captain of Company L and, per his 1902 obituary, battalion major until ill health returned him to Marion as Confederate postmaster. Because holding Confederate postal office barred him from automatic amnesty under President Andrew Johnson’s May 29, 1865 proclamation, McMillan signed an individual pardon petition on August 3, 1865; his accompanying oath described him at age thirty-three as six feet tall, light-complexioned, dark-haired, and blue-eyed.'
          },
          {
            type: 'plate',
            id: 'ch5-plate-mcmillan-amnesty',
            filename: 'sidney-mcmillan-1865-amnesty-petition.jpg',
            title: 'Signed Presidential Pardon Petition of Sidney E. McMillan (Aug. 3, 1865)',
            year: '1865',
            caption: 'Excluded from President Andrew Johnson’s general amnesty because he continued as Marion postmaster under the Confederacy, Sidney E. McMillan signed this pardon petition on August 3, 1865.',
            credit: 'National Archives (NARA M1003 Amnesty Papers)',
            citation: 'NARA M1003 Case Files of Applications from Former Confederates for Presidential Pardons ("Amnesty Papers"), South Carolina, PDF p. 3 (Fold3 22601960)',
            transcript: '### PRESIDENTIAL PARDON PETITION (AMNESTY PAPERS) • MARION, S.C., AUG. 3, 1865\nAddressee: His Excellency Andrew Johnson, President of the U.S.A.\nPetitioner signature: Sidney E. McMillan (signed in full; body hand unassigned; no pardon approval on this sheet)\n### VERBATIM PETITION\n> "The Petition of the undersigned respectfully Sheweth your Excellency that he is among the excepted Class Named in your Proclamation dated May 29th 1865, by having been a Post Master at Marion S.C. Since May 1857, and having Continued in that office under the appointment of the Government of the So Called Confederate States. This being the only obstacle to your Petitioner becoming a Citizen of the U.S.A. He therefore prays pardon and asks to be allowed all the privileges of the Said Proclamation. And will ever pray &c — Sidney E. McMillan"',
            personId: 'sidney-e-mcmillan',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'By late December 1865 federal officer Capt. B. M. Redlon recruited magistrate McMillan onto Marion District’s three-man Freedmen’s Board with Redlon and W. W. Durant at three dollars a day. Six January 1866 indentures preserved by the Smithsonian’s National Museum of African American History and Culture name them as Marion commissioners binding freed children into house service until age eighteen or twenty-one: Andrew (8) to J. H. Watson; Alice (12), Jackson (12), and Cato (14) to Horatio McClenaghan; and Harry (10) and Josephine (8) to R. F. Graham. The contracts promised food, clothing, humane treatment, reading and writing lessons, and fifty dollars at completion — though none bears McMillan’s signature, nor any proof of the children’s consent or that schooling or fifty-dollar payments followed.'
          },
          {
            type: 'plate',
            id: 'ch5-plate-mcmillan-indenture',
            filename: 'sidney-mcmillan-1866-freedmens-indenture.jpg',
            title: 'Marion District Freedmen’s Bureau Indenture for Harry, Age 10 (Jan. 20, 1866)',
            year: '1866',
            caption: 'One of six January 1866 Marion indentures naming Capt. B. M. Redlon, W. W. Durant, and S. E. McMillan as Freedmen’s Bureau commissioners binding orphaned ten-year-old Harry to R. F. Graham until age twenty-one; only Graham and witness J. A. Boyd signed.',
            credit: 'Smithsonian NMAAHC / NARA M1910 Roll 87, Frame 178',
            citation: 'Smithsonian NMAAHC / NARA M1910 Roll 87, Target 3, Frame 178 (NMAAHC-007492083_00178)',
            transcript: '### MARION DISTRICT FREEDMEN’S BUREAU INDENTURE • JAN. 20, 1866 (NMAAHC / NARA M1910 ROLL 87, FRAME 178)\nCommissioners named: Capt. B. M. Redlon, W. W. Durant, and S. E. McMillan, Commissioners of the Freedmen’s Bureau for Marion District, S.C.\nInstrument terms: Binds Harry, a freed minor aged 10 ("neither father nor mother living"), to R. F. Graham as house servant/apprentice until age 21; specifies food, clothing, humane treatment, reading/writing instruction, and $50 at end of apprenticeship\nExecution (Jan. 20, 1866): Signed "R. F. Graham [Seal]" and witnessed by "J. A. Boyd" — NO signature of S. E. McMillan, Redlon, or Durant appears\nCompanion 1866 indentures: Five additional NMAAHC M1910 roll 87 target 3 indentures name S. E. McMillan with Redlon & Durant (Andrew 8 to J. H. Watson [fr. 172]; Alice 12, Jackson 12 & Cato 14 to Horatio McClenaghan [frs. 175, 184, 188]; Josephine 8 to R. F. Graham [fr. 181])\nArchival caveat: Establishes McMillan’s named service on the Marion commission without providing his autograph, proof of the children’s consent, or evidence that obligations or $50 payments were fulfilled',
            personId: 'sidney-e-mcmillan',
            layout: 'wide'
          },
          {
            type: 'paragraph',
            text: 'When Redlon left Marion without paying McMillan for nineteen days’ board duty ($57, later reported by officer G. E. Pingree on July 4, 1866 after McMillan caught Redlon on the outgoing train cars), McMillan pressed his claim directly to Darlington commander Capt. H. S. Hawkins in two signed May 1866 letters.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Freedmen’s Board Pay Letters to Capt. H. S. Hawkins',
            text: [
              'May 14th /66 — Capt H. S. Hawkins, Dr Sir: ... will you please have the [kindest?] to let me know where I can get my pay for sitting as a member of Freedmens Board at Marion C H SC – the a/c was handed to Capt. B M Redlon the Chairman of the board who has left Marion and gone home – I cannot learn how to collect it and beg the favor of you to order it paid...',
              'Marion S. C. May 17/66 — Dr Sir: I regret having to leave Darlington on Monday before I saw you – the Early hour which the trains arrive at Darlington is the Cause. ... I did the work faithfully and trust you will see the bill is paid – Yours Respectfully, S. E. McMillan.'
            ],
            author: 'Sidney E. McMillan',
            date: 'May 14 & May 17, 1866',
            source: 'NARA M345 Union Provost Marshals’ File of Individual Civilians (Fold3 288325650)',
            copyrightNote: 'Public domain (1866 federal archival correspondence)'
          },
          {
            type: 'paragraph',
            text: 'That autumn McMillan became editor and proprietor of *The Marion Crescent*, later reviving *The Horry Sentinel* (October 1868) and winning election as Marion municipal warden (November 1868). A visitor signing “S. H. B.” sketched his Marion welcome in the February 27, 1867 *Newberry Herald*, before McMillan returned to farming and the Tabernacle post office until his sudden death from heart disease on October 15, 1902.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'A Winter Morning at Marion Court House',
            text: 'Cold, freezing, and yet dark as was the morning, our friend Major S. E. McMillan, Editor of “the Crescent,” with carriage, was ready and waiting to hurry us to a warm fire and breakfast at the parsonage, presided over by his amiable wife and sister. After warming we were led in thanksgiving and prayer by brother McMillan. Yielding to my urgent request, these worthy representatives of my charge broke bread and sipped some excellent coffee with us.',
            author: 'Correspondent “S. H. B.”',
            date: 'February 27, 1867',
            source: 'The Newberry Herald (Newberry, S.C.), February 27, 1867, p. 2',
            copyrightNote: 'Public domain (1867 newspaper dispatch)'
          },
          {
            type: 'archivistNote',
            title: 'Documentary Notes on Major Sidney E. McMillan',
            status: 'conflict',
            summary: 'Primary records establish Sidney’s career while preserving conflicts over his birth year and first wife’s name.',
            body: [
              'Birth year & rank: The 1900 census enters February 1831 (father born Scotland), versus age 33 in his August 1865 amnesty oath (~1832) and “nearing the allotted three score and ten” in his 1902 obituary (~1833). His August 1857 militia election explains “Major” alongside his 1861–62 CMSR rank as Captain, Co. L, 10th S.C. Infantry.',
              'First wife & leads: The July 31, 1858 Charleston Mercury records the death of first wife “Mrs. Mary A. McMillan” (aged 21), and son Dr. John C. McMillan’s Dec. 18, 1902 obituary names her Mary Palmer — conflicting with Sidney’s Oct. 17, 1902 obituary naming “Cary Richardson.” Officer Pingree’s July 4, 1866 report of McMillan’s $57 claim is reported speech, and NMAAHC Charleston endorsement vol. 4, p. 207 (M869 r3 [00373]) proves the Freedmen’s Board bill was officially returned unpaid on July 13, 1866 (“This Dept. has no funds to pay such Bills. This Court Must be Self sustaining.”); 1895/1899 SC Supreme Court executor cases (44 S.C. 402; 54 S.C. 378) naming initials “S. E. McMillan” remain unresolved leads.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch5-boon-herring-war',
        heading: 'Gettysburg, Spotsylvania & Elmira: Pvt. Joseph “Boon” Herring',
        blocks: [
          {
            type: 'paragraph',
            text: 'In Sampson County, Joseph Herring ($5,000 real / $10,000 personal estate in 1860) and Elizabeth Ann (McPhail) Herring watched eighteen-year-old Pvt. Joseph “Boon” Herring enlist at Clinton on May 9, 1861 in Capt. Owen L. Chesnutt’s Holmes Riflemen (Company F, 20th North Carolina Infantry). His NARA service roll to October 1, 1863 compresses three brutal campaigns into one cursive line: “Wounded at Cold Harbor, Chancellorsville, wounded and captured at Gettysburg July, 1863” (with a Gettysburg hospital card noting a heel gunshot wound). Returned to the army, Boon was captured again near Spotsylvania on May 12, 1864, shipped through Point Lookout to Elmira Prison in New York, and released in June 1865 after swearing the Oath of Allegiance — described at six feet one and a half inches, florid complexion, dark hair, and hazel eyes.'
          },
          {
            type: 'platePair',
            plates: [
              {
                id: 'ch5-plate-boon-roll',
                filename: 'joseph-boon-herring-1863-cmsr-roll.jpg',
                title: 'Pvt. J. B. Herring — Co. F, 20th N.C. Roll (to Oct. 1, 1863)',
                year: '1863',
                caption: 'NARA service card for Sampson County volunteer J. B. Herring recording wounds at Cold Harbor, Chancellorsville, and Gettysburg.',
                credit: 'National Archives (NARA CMSR)',
                citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Form 653 / PDF p. 7 (Fold3)',
                transcript: '### NARA CMSR • CO. F, 20TH REGIMENT N.C. INFANTRY (FORM 653)\nSoldier: J. B. Herring, Pvt., Co. F, 20 Reg’t North Carolina Infantry (State Troops)\nRoll period: Entrance into service to October 1st, 1863 [Roll dated: Not dated]\nAge and enlistment: Age 18, Volunteer (V.), entered May 9, 1861, County: Sampson\nRemarks: Wounded at Cold Harbor, Chancellorsville, wounded and captured at Gettysburg July, 1863\nCopyist: J. P. Stirewalt',
                personId: 'joseph-boon-herring'
              },
              {
                id: 'ch5-plate-boon-elmira',
                filename: 'joseph-boon-herring-cmsr-p19-elmira-oath.jpg',
                title: 'Pvt. J. B. Herring — Elmira POW Oath (June 23, 1865)',
                year: '1865',
                caption: 'Elmira Oath of Allegiance abstract recording Boon Herring’s release under General Orders No. 109 and 6 ft. 1½ in. stature.',
                credit: 'National Archives (NARA CMSR)',
                citation: 'NARA Compiled Military Service Records (CMSR), Co. F, 20th NC Infantry, Page 19 (Fold3)',
                transcript: '### ELMIRA • OATH OF ALLEGIANCE ABSTRACT\nName: J. B. Herring\nRank and unit: Private, 20 N.C.\nOath: To the United States at Elmira, N.Y., June 23, 1865\nResidence: Warsaw, N.C.\nComplexion: Florid\nHair: Dark\nEyes: Hazel\nHeight: 6 ft. 1½ in.\nRelease: June 23, 1865, under General Orders No. 109 of June 6, 1865\nReference: Roll 66, sheet 4',
                personId: 'joseph-boon-herring'
              }
            ],
            caption: 'Pvt. Joseph “Boon” Herring’s Civil War record: the 1863 Company F card tracing Cold Harbor to Gettysburg (left) and his June 1865 Elmira POW release oath (right).'
          },
          {
            type: 'paragraph',
            text: 'Home in Sampson County, Boon married Emily Jane (Underwood) Herring (March 18, 1850–November 8, 1925) at Jacob Underwood’s house on February 25, 1869, with the register naming all four parents. Boon shared in his father’s 1880 estate, presented Jacob Underwood’s will for probate in December 1896 (as executor “J. B. Herring”), owned his Honeycutts home free in 1920, and died suddenly in Roseboro on July 17, 1922, buried beside Emily at McGee Cemetery. Nearby in South Clinton, Owen Lafayette Herring (born March 1839; Lot 7 heir to 232 New Hanover acres in Owen Herring’s July 1870 land sale) married Sarah Caroline (Boykin) Herring on October 5, 1865 before Rev. H. McAlpin; widowed by June 1900, Owen farmed with daughter Julia and twenty-three-year-old son Adrian Herring (born June 28, 1876) three months before Adrian married Boon’s daughter Myrtle.'
          },
          {
            type: 'archivistNote',
            title: 'Date Conflicts & Leads in Postwar Sampson Records',
            status: 'conflict',
            summary: 'Boon Herring’s birth year and Elmira release date vary across primary records; Owen L. and Sarah Caroline carry minor open leads.',
            body: [
              'Boon Herring: Age 18 on the 1860 census and 1861 muster implies birth c. 1842, conflicting with March 30, 1844 (age 78) on his 1922 death certificate (1920 census gives 76). Release from Elmira reads June 23, 1865 on his Oath card versus June 30, 1865 on Elmira Register No. 2 (p. 206). Separate Company I Gettysburg hospital cards in the NARA packet must be evaluated independently.',
              'Owen L. & Sarah C. (Boykin) Herring: Expanding “L.” to “Lafayette” remains traditional; 1897–1908 Boykin’s Chapel delegate rolls (“O. L. Herring”) and an unexamined 1913 estate index entry stay leads. Two 1860 Clinton Boykin households (Sarah 23 vs. Caroline 21) and a separate 1860 Schedule 2 entry for “Caroline Boykin” remain unconfirmed identity leads.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch5-marion-bar-and-home',
        heading: 'Forty Years at the Marion Bar & Marion’s Oldest Citizen',
        blocks: [
          {
            type: 'paragraph',
            text: 'In Marion, South Carolina, Ferdinand Davis Bryant, Esq. (c. 1848–49–July 17, 1911) practiced law for forty years, appearing in fifteen South Carolina Supreme Court reports between 1893 and 1908 (including *Sellers v. Home Fertilizer Chemical Works*, 1907, and *Battle v. Cape Fear Lumber Co.*, 1908), running for Congress in 1897 (when the *Marion Star* hailed his courtroom speaking and cited an unverified Confederate wound), and serving as Marion County Pension Commissioner in 1904. His Fall Term 1906 Horry County testimony in *Battle* (80 S.C. 273, 275 — quoted in this chapter’s epigraph) preserves his only surviving verbatim courtroom words.'
          },
          {
            type: 'paragraph',
            text: 'F. D. Bryant died at daughter Eva Stackhouse’s Mullins home on July 17, 1911 at age sixty-three. His wife Mary Glenn (Morse) Bryant Foxworth (April 17, 1861–February 5, 1948) — recorded at nineteen on the 1880 Marion census with infant Frederick Morse Bryant (I) — later married William S. Foxworth and lived to eighty-six, her 1948 *State* obituary naming son Fred Bryant and daughter Eva Stackhouse. On May 7, 1903, Frederick I (born November 17, 1879) married Lillie Stokes (McMillan) Bryant (December 31, 1876–June 27, 1967), joining the Bryant and McMillan lines. In March 1904 Adelaide McMillan visited Lillie on Red Cross Street in Wilmington just before Frederic Jr.’s birth, and in 1906–1907 F. M. Bryant probably ran “Bryant’s” ice-cream parlor in Wilmington’s YMCA building (refusing to sell cigars and offering evening music before selling the plant in 1907). Farming later in Marion and Conway with six young sons by 1920 — seven sons with Lillie in all — Frederick later settled in Luthersville, Georgia (managing its telephone exchange, marrying Virginia Haynes, fathering son Glenn, and retiring as a schoolteacher before dying March 28, 1965), while Lillie remained in Marion (renting on West Bond Street in 1930 and later living on Evans Street / Road) — hosting a 1929 bride’s advice-book reception for new daughter-in-law Mrs. Malcolm Bryant, enduring son Ralph’s 1944 death in action, and living to ninety.'
          },
          {
            type: 'paragraph',
            text: 'Lillie’s mother, Adelaide Sherwood McMillan, set Marion’s benchmark for longevity. Celebrated on her ninety-second birthday in October 1931 at youngest daughter Mrs. S. Cecil Miles’s house, she died August 18, 1933 in her ninety-fourth year as “the oldest citizen of Marion,” carried to her grave beside Major McMillan by six grandsons.'
          },
          {
            type: 'plate',
            id: 'ch5-plate-adelaide-obit',
            filename: 'adelaide-sherwood-mcmillan-1933-state-obit.jpg',
            title: 'Mrs. Adelaide Sherwood McMillan — “Oldest Citizen of Marion” (Aug. 19, 1933)',
            year: '1933',
            caption: 'Published the day after her August 18, 1933 passing in her ninety-fourth year, this Columbia State notice locks Adelaide Sherwood McMillan’s October 31, 1839 Wilmington birth, December 6, 1859 marriage, and surviving daughter Mrs. Fred Bryant.',
            credit: 'The State (Columbia, S.C.), Aug. 19, 1933, p. 7',
            citation: 'The State (Columbia, SC), Saturday, August 19, 1933, p. 7 (Newspapers.com)',
            transcript: '### THE STATE (COLUMBIA, SC) • SATURDAY, AUGUST 19, 1933, P. 7\nHeading: MRS. S. A. [sic] McMILLAN (Special to The State, Marion, Aug. 18)\nSubject: Mrs. Adelaide Sherwood McMillan, widow of Maj. Sidney A. [sic: E.] McMillan, died Friday morning [Aug. 18, 1933] at the home of her daughter, Mrs. Cecil Miles\nVital Details: Oldest citizen of Marion; born Wilmington, N.C., Oct. 31, 1839 (in her 94th year); married Dec. 6, 1859 and lived in Marion thereafter\nService: Saturday afternoon at 5 p.m. at the Miles residence by Rev. Peter Stokes, D.D. (First Methodist Church); interment in the Methodist church cemetery beside her husband; six grandsons as pallbearers\nSurvivors: Five daughters and one son — Mrs. W. M. Monroe, Mrs. Fred Bryant, and Mrs. Cecil Miles (Marion), Mrs. W. H. Waller (Ninety-Six), Mrs. J. D. Humphreys (Bishopville), and F. M. McMillan (Myrtle Beach); 28 grandchildren and 19 great-grandchildren',
            personId: 'adelaide-sherwood-mcmillan',
            layout: 'portrait'
          },
          {
            type: 'archivistNote',
            title: 'Birth-Year Conflicts & Leads in Bryant–McMillan Records',
            status: 'conflict',
            summary: 'Frederick I’s 1879 birth conflicts with his 1965 obituary, and early Wilmington and Horry leads remain provisional.',
            body: [
              'Frederick Morse Bryant (I): The June 1880 census (age 6/12), 1900 census (Nov. 1879), and 1918 draft card (Nov. 17, 1879) refute his 1965 Newnan obituary’s “Nov. 17, 1880” (physically impossible after June 1880 enumeration). The 1906–07 Wilmington ice-cream parlor notices are probable via the 1907 directory; Dec. 1903 / Jan. 1904 YMCA tumbling notices remain unconfirmed leads.',
              'Mary Glenn Morse & Adelaide Sherwood: An 1870 Horry census entry for “Glendora Moss, 8” remains a strong lead (do not conflate plaintiff Mary E. Privett in 54 S.C. 98 with Mary Glenn). Adelaide’s 1931/1933 records establish October 31, 1839 against the 1900 census’s erroneous “Oct. 1849” (age 50) entry.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch5-roseboro-longevity',
        heading: 'Roseboro Lumber & Four Generations of Herring Longevity',
        blocks: [
          {
            type: 'paragraph',
            text: 'Two Sampson County probate files lock the prized collateral kinship in the Herring line. Joseph Herring’s April 5, 1880 estate application named sons Joseph B. Herring and Rufus King Herring I (1848–May 17, 1898) side by side. Rufus K. married Paulina A. Westbrook near Bemans Cross Roads; when Paulina died in January 1912, her *News Dispatch* memorial, February 7 estate administration, and son Troy Isaiah Herring’s September 18, 1912 Cumberland marriage license to Susan M. Geddie proved Rufus K. was Troy’s father — resolving the clerical “R-T. Herring” slip on Troy’s death certificate and confirming Troy’s younger son, Medal of Honor hero Rufus Geddie Herring, as Odie Boone Herring’s second cousin. Educated at Newton Grove Academy and State College (now NC State), Troy (February 2, 1883–October 22, 1935) built a Roseboro lumber, banking, cotton-ginning, and mill business — signing his full name “Troy Isaiah Herring” on his 1918 WWI draft card (refuting a 1985 survey’s “Isaac” error) and executing a June 17, 1919 will before dying in a Reidsville hospital at age fifty-two on October 22, 1935, nine days after suffering a heart attack while visiting relatives there.'
          },
          {
            type: 'paragraph',
            text: 'Meanwhile, the women of the direct Sampson County Herring line produced a remarkable four-generation streak of longevity. Matriarch Elizabeth Ann (McPhail) Herring appeared at age ninety-eight in April 1910 (eleven children born) and died October 15, 1913 at son-in-law W. J. Butler’s home at a reported age 102, praised by the *Wilmington Morning Star* as “almost as old as our republic” and “in full possession of all of her faculties until her last illness.”'
          },
          {
            type: 'plate',
            id: 'ch5-plate-elizabeth-obit',
            filename: 'elizabeth-mcphail-herring-1913-obit.jpg',
            title: 'Mrs. Elizabeth Herring Reported Dead at Age 102 — Wilmington Morning Star (Oct. 16, 1913)',
            year: '1913',
            caption: 'Reporting her September 3, 1811 birth and passing at age 102 (consistent with age 98 in April 1910), this October 16, 1913 notice opens the four-generation Herring longevity streak.',
            credit: 'The Morning Star (Wilmington, N.C.), Oct. 16, 1913, p. 4',
            citation: 'The Morning Star (Wilmington, NC), Oct. 16, 1913, p. 4 (Newspapers.com)',
            transcript: '### MORNING STAR • CLINTON DISPATCH, OCT. 15, 1913\nHeadline: Mrs. Elizabeth Herring Dead at Home Near Clarkton, N. C.\nReported birth: September 3, 1811 in Cumberland County\nFather: Duncan McPhail, described as a native of Scotland\nHusband: Joseph Herring\nChildren: 11, seven surviving\nReported death: Age 102 at the home of son-in-law W. J. Butler\nBurial planned: Next day, 11 a.m., family burial ground\n[The headline says Clarkton. The Clinton dispatch says “near here.”]',
            personId: 'elizabeth-ann-mcphail',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Elizabeth’s granddaughter Rosa Myrtle Herring (October 26, 1876–December 11, 1966) married Adrian Herring on September 19, 1900 at J. B. Herring’s before Rev. A. B. Crumpler, uniting both Sampson Herring branches. Widowed at thirty when Adrian died on January 14, 1907, Myrtle kept her Roseboro home on East Railroad Street debt-free, supported children Janie, Odie Boone, and infant Isoline as a dry-goods saleslady, and lived to age 90. Both daughters stayed in Sampson County and surpassed her: Janie Carolyn (Herring) Fisher (July 3, 1902–April 13, 1999) married Byron Lenon Fisher, kept books in retail auto sales in 1950, worked in real estate and farming, and lived to age 96; youngest sister Adrian Isoline (Herring) Griffin (1906–March 6, 2011) married poultry farmer James B. Griffin and reached age 104 in Clinton — while their only brother, Odie Boone Herring, headed north to Baltimore.'
          },
          {
            type: 'archivistNote',
            title: 'Collateral Herring Proof & Elizabeth Herring’s Age Spread',
            status: 'verified',
            summary: '1880 and 1912 records prove Rufus K. → Troy I. Herring; minor age and census details stay caveated.',
            body: [
              'Rufus King Herring I appears as twelve-year-old “Rufus R[?]” (attended school) in 1860; Elizabeth Ann’s maternity of Rufus K. stays candidate-parent. The Wilmington Morning Star (May 27, 1898, p. 2, col. 5) establishes his exact death date of May 17, 1898 (refuting c. 1897 estimates), corroborated by NARA RG 28 postal register M841 r95 fr. 201 recording him as first postmaster of Herring from Oct. 15, 1891 until succeeded by Paulina on July 6, 1898, followed on Oct. 1, 1898 (four and a half months after his death) by the Sampson widow’s year’s-support report ($149 deficiency for “R. K. Herring”).',
              'Elizabeth Ann (McPhail) Herring’s age reads 48 in June 1860 (~1812) versus 98 in April 1910 and 102 in her Oct. 16, 1913 obituary; birth county (Cumberland vs. Sampson) and death locality (Clarkton headline vs. Clinton dateline) await primary vital records.'
            ],
            defaultOpen: false
          },
          {
            type: 'crossRef',
            targetChapter: 6,
            text: 'In Chapter 6, “Wings Over Omaha, Berlin & Iwo Jima,” Lillie McMillan Bryant’s sons serve across World War II, Troy Herring’s son earns the Medal of Honor off Iwo Jima, and Odie Boone Herring brings the Sampson County line to Towson.'
          }
        ]
      }
    ],
    sources: {
      summary: 'Drawn from Marion District and Sampson County wills and estate packets, NARA Compiled Military Service Records, Elmira POW registers, NARA M1003 Amnesty Papers, Smithsonian NMAAHC Freedmen’s Bureau indentures, South Carolina Supreme Court Reports, and contemporary Carolina newspapers.',
      items: [
        { label: 'Marion District Will Book 1', detail: 'John Smith (1797, pp. 18–20) & Jesse Bryant (1818/1822, p. 204)', url: '' },
        { label: 'W. W. Sellers, A History of Marion County, S.C.', detail: 'pp. 198–199 (1902, FamilySearch)', url: '' },
        { label: 'NARA M1003 & M345 / Smithsonian NMAAHC M1910', detail: 'Sidney E. McMillan 1865 Amnesty Petition, May 1866 Hawkins Letters & Jan. 1866 Marion Freedmen’s Indentures', url: '' },
        { label: 'South Carolina Reports (1893–1908)', detail: '15 appellate appearances of F. D. Bryant, Esq., incl. Battle v. Cape Fear Lumber Co., 80 S.C. 273 (1908)', url: '' },
        { label: 'Craven, New Hanover & Sampson County Estates (1743–1914)', detail: 'Lofton (1743), John Herring (1773/74 & 1821–28), Thornton (1801/07), Sessions (1812), Underwood (1821, 1854, 1896), McPhail (1838/41), Warren (1846/47), Bathsheba Herring (1854–55), Joseph Herring (1880), Paulina Herring (1912)', url: '' },
        { label: 'NARA CMSR & Elmira Prison Register No. 2', detail: 'Pvt. Joseph “Boon” Herring, Co. F, 20th N.C. Infantry (1861–1865)', url: '' },
        { label: 'State Records of North Carolina, Vol. XXI', detail: '1788 General Assembly petitions of John Devane & Richard Herring (pp. 108, 168–169, 177, 436)', url: '' },
        { label: 'Contemporary Carolina Newspapers (1847–2011)', detail: 'Fayetteville Weekly Observer, North-Carolinian, Wilmington Journal, Newberry Herald, The State (Columbia), Wilmington Morning Star, News Dispatch (Clinton), Fayetteville Observer', url: '' }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
