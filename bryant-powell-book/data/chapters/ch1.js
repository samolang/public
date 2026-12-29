/**
 * Chapter 1: Founders of New England & New York (1586–1793)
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

  B.chapters[1] = {
    id: 'ch1',
    number: 1,
    part: 1,
    title: 'Founders of New England & New York',
    subtitle: 'Hartford, Plymouth, Stow, and Salem',
    eraSpan: '1586–1793',
    personIds: [
      'rev-thomas-hooker',
      'capt-thomas-willett',
      'mary-browne',
      'rev-samuel-hooker',
      'mary-willett',
      'hon-john-hooker',
      'abigail-stanley',
      'roger-hooker',
      'anna-kellogg',
      'deacon-john-whitman-1602',
      'zachariah-whitman-1644',
      'sarah-alcock',
      'deacon-john-whitman-1688',
      'margaret-clark',
      'zachariah-whitman-ii',
      'elizabeth-gates',
      'philip-godfrid-kast',
      'sarah-mchard',
      'isaac-cowles',
      'lucina-hooker',
      'isaac-dickerman',
      'sybil-sperry'
    ],
    epigraph: {
      text: 'The foundation of authority is laid, firstly, in the free consent of the people.',
      attribution: 'Rev. Thomas Hooker',
      source: 'Hartford Sermon on Deuteronomy 1:13, May 31, 1638 (Henry Wolcott Jr. shorthand notes)'
    },
    lineageRibbon: {
      title: 'How This Chapter Connects to Margaret',
      anchor: 'Margaret (Powell) Bryant',
      caption: 'Dashed connectors mark colonial parent–child bridges supported by strong indirect or secondary evidence while original manuscripts await inspection.',
      paths: [
        {
          branch: 'Hooker & Willett',
          nodes: [
            { label: 'Rev. Thomas Hooker', dates: '1586–1647', personId: 'rev-thomas-hooker', inChapter: true },
            { label: 'Rev. Samuel Hooker', dates: '1633/35–1697', personId: 'rev-samuel-hooker', inChapter: true, note: 'm. Mary Willett' },
            { label: 'John → Roger Hooker', dates: '1664/65–1774', personId: 'hon-john-hooker', inChapter: true, uncertain: true, note: 'dau. Lucina' },
            { label: 'Lt. Col. Isaac Cowles', dates: '1756–1837', personId: 'isaac-cowles', inChapter: true, uncertain: true, note: 'm. Lucina Hooker' },
            { label: 'Cowles → Seeley → How', dates: 'Ch. 2', inChapter: false },
            { label: 'Rustin → Powell', dates: 'Ch. 3–4', inChapter: false },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        },
        {
          branch: 'Whitman & Kast',
          nodes: [
            { label: 'Deacon John Whitman', dates: 'c. 1602–1692', personId: 'deacon-john-whitman-1602', inChapter: true },
            { label: 'Rev. Zachariah Whitman', dates: '1644–1726', personId: 'zachariah-whitman-1644', inChapter: true, uncertain: true, note: 'm. Sarah Alcock' },
            { label: 'Deacon John Whitman', dates: '1688–1772', personId: 'deacon-john-whitman-1688', inChapter: true },
            { label: 'Zachariah Whitman II', dates: '1722–1793', personId: 'zachariah-whitman-ii', inChapter: true },
            { label: 'Whitman & Kast (AL)', dates: 'Ch. 2', inChapter: false, uncertain: true },
            { label: 'Powell Line', dates: 'Ch. 2 & 4', inChapter: false },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        },
        {
          branch: 'Dickerman',
          nodes: [
            { label: 'Lt. Isaac Dickerman', dates: '1740–1801', personId: 'isaac-dickerman', inChapter: true, note: 'm. Sybil Sperry' },
            { label: 'Simeon → Sarah Rustin', dates: 'Ch. 2', inChapter: false, uncertain: true },
            { label: 'Omaha Rustins', dates: 'Ch. 3', inChapter: false },
            { label: 'Mary Rustin Powell', dates: 'Ch. 4', inChapter: false },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        }
      ]
    },
    sections: [
      {
        id: 'ch1-opening',
        heading: null,
        blocks: [
          {
            type: 'paragraph',
            dropCap: true,
            text: 'Three separate New England lines converge, more than three centuries later, in the heritage of Margaret (Powell) Bryant. The first began in Hartford and Plymouth Colony, among Puritan ministers, Connecticut magistrates, and the merchant-diplomat who became New York City’s first English mayor. The second took root along Boston Harbor at Weymouth and Hull, moved inland to the pine woods of Stow, and later joined an apothecary family in Salem. The third grew up around New Haven and Mount Carmel, among farmers and town selectmen who answered the Revolutionary militia call in 1776.'
          },
          {
            type: 'paragraph',
            text: 'Their town books, probate packets, letters, and trade notices preserve concrete human details — a £300 library, twelve pence in old silver coin, a pair of two-year-old steers, marble mortars from London, and a fiery pension protest penned in his own hand at seventy-nine. Those documents also show honestly where seventeenth-century ink runs thin, and where several proposed bridges between generations still wait for original manuscripts.'
          }
        ]
      },
      {
        id: 'ch1-hartford-plymouth',
        heading: 'Hartford, Plymouth, and the First Mayor of New York',
        blocks: [
          {
            type: 'paragraph',
            text: 'In the summer of 1636, shortly after co-founding Hartford on the Connecticut River, Rev. Thomas Hooker (July 5, 1586 – July 7, 1647) wrote urgently to John Winthrop Jr. at the river’s mouth. Plantation trade was threatening to miscarry, Hooker warned, and only swift common action could recover it: “delay will breed a vtter and irrecoverable decay.” Born at Marfield in Leicestershire, England, Hooker corresponded steadily with Massachusetts Governor John Winthrop through the early crises of New England. In May 1637, during the Pequot War after an attack on Wethersfield, he wrote that Hartford had sent out a company with allied Native guides, carefully marking reported casualties as hearsay; that July he drafted a joint Hartford church letter co-signed with Samuel Stone and William Goodwin sending both elders to the August 1637 synod at Newtown (soon renamed Cambridge), and in October he counseled Winthrop that “in cases of difficulty which must come to scanning,” it was “most safe, to attend nothing for ground of determination, but that which will cary an undeniable evidence to an impartiall iudge.”'
          },
          {
            type: 'paragraph',
            text: 'Hooker’s best-known political line survived in the shorthand notebook of a listener, Henry Wolcott Jr. Preaching at Hartford on May 31, 1638 from Deuteronomy 1:13, Hooker declared that “the foundation of authority is laid, firstly, in the free consent of the people.” Historians have long linked that sermon — alongside Hooker’s surviving December 1638 letter to Governor Winthrop defending rule by settled law — to Connecticut’s 1639 Fundamental Orders, though Hooker never left a signed claim of authorship. In London, his treatises *The Soules Exaltation* (1638), *The Christians Two Chiefe Lessons* (1640), and *The Soules Implantation* (1640) appeared under the initials “T. H.,” followed posthumously by *A Survey of the Summe of Church-Discipline* (1648), in whose preface Hooker wrote that “Truth is the Daughter of Time” — after an earlier manuscript copy, his editor noted, had been lost at sea.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Thomas Hooker to Governor John Winthrop, from Saybrook',
            text: 'To be the repayrer of the breach, was of ould counted matter of highest prayse and acceptance with God and man: much more to be a meanes not only to mayntayne peace and truth in your dayes, but to leave both, as a Legacy to those that come after, vntill the coming of the Sonne of God in the clouds.',
            author: 'Rev. Thomas Hooker',
            date: 'July 15, 1643 [printed 1642; endorsed received 1643]',
            source: 'Massachusetts Historical Society, Winthrop Papers, Vol. IV (1944), pp. 401–402',
            copyrightNote: 'Public domain (1643 letter; printed transcription)'
          },
          {
            type: 'plate',
            id: 'ch1-plate-hooker-seabrooke',
            filename: 'rev-thomas-hooker-1643-seabrooke-letter.jpg',
            title: 'Thomas Hooker to Gov. John Winthrop from Sea-Brooke (1643)',
            year: '1643',
            caption: 'Writing from Saybrook (“Sea-Brooke”) after the formation of the New England Confederation, Hooker praised Governor Winthrop’s peacemaking. The printed close reads 1642, while Winthrop’s endorsement confirms receipt in 1643.',
            credit: 'Massachusetts Historical Society, Winthrop Papers Vol. IV',
            citation: 'Winthrop Papers Vol. IV (MHS, 1944), pp. 401–402 (p. 402 = PDF p. 451)',
            transcript: '### WINTHROP PAPERS VOL. IV (MHS, 1944) — HOOKER TO WINTHROP FROM SEA-BROOKE (PP. 401–402)\nPublication: Massachusetts Historical Society, Winthrop Papers Vol. IV (1944), printed p. 402 (continuing from p. 401; PDF p. 451)\nSubject: Thanks Gov. John Winthrop for his leadership in forming the New England Confederation (May 19, 1643)\n### KEY PASSAGE (PRINTED TRANSCRIPTION)\n> "To be the repayrer of the breach, was of ould counted matter of highest prayse and acceptance with God and man: much more to be a meanes not only to mayntayne peace and truth in your dayes, but to leave both, as a Legacy to those that come after, vntill the coming of the Sonne of God in the clouds."\nPrinted Close & Date: "THO: HOOKER / The 15th of the 5th mon: 1642 [1643] SEA-BROOKE"\nWinthrop Endorsement: "[Endorsed by Governor Winthrop:] mr. Hooker Grat[torn] Rec: (5) 24, 1643."\nAudit Note: Preserve the year distinction (printed 1642 vs. editorial [1643] corroborated by Winthrop’s 1643 receipt endorsement); stop above John Winthrop’s separate letter to Richard Saltonstall below.',
            personId: 'rev-thomas-hooker',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'When Thomas Hooker declared his will on July 7, 1647 (inventoried April 21, 1649 at £1,136 15s, including a £300 library), he named wife Susanna, eldest son John (distinct from his later Farmington grandson), daughter Sarah, and son “Samuell,” leaving his library first to John — with £50 in books or cash (and £70 sterling) for Samuel — and directing that the whole library pass to Samuel if John did not enter the ministry. That clause directly proves Rev. Samuel Hooker (1633/35 – Nov. 5/6, 1697) as his son. Graduating from Harvard on August 9, 1653 — where College Book I retrospectively styles him *mr Socius* after the Overseers elected him Fellow on November 27, 1654 — Samuel married in Plymouth Colony before settling at Farmington; Plymouth’s vital register enters a single crisp line: “Mr Samuell Hooker married to Mis Mary Willett the 22cond of September, 1658.” From 1661 to 1697 he pastored Farmington’s church, preaching Connecticut’s 1693 election sermon and earning Cotton Mather’s summary, “An able, faithful, useful minister.”'
          },
          {
            type: 'paragraph',
            text: 'Mary (Willett) Hooker (1637 – June 24, 1712) is traditionally placed as the daughter of Capt. Thomas Willett (c. 1605/10 – Aug. 3/4, 1674) and Mary Browne (c. 1612 – Jan. 8, 1669), though inspection of Thomas Willett’s original 1671 Plymouth will manuscript is still needed to elevate that link beyond a strong candidate bridge. Born at Barley in Hertfordshire, Willett became a Plymouth freeman on January 1, 1633/34 and married Mary Browne at Plymouth on July 6, 1636. Mary’s father, Plymouth Assistant John Browne Sr. of Rehoboth, confirmed her marriage in his April 7, 1662 will (its codicil witnessed by Roger Williams), leaving her twelve pence yearly in old silver coin as a loving memorial — accompanied by a Plymouth Court endorsement affirming her dutiful respect lest anyone misread the small sum.'
          },
          {
            type: 'paragraph',
            text: 'Approved Captain of New Plymouth’s military company on March 7, 1647/48, Willett also earned Dutch trust across Long Island Sound. In September 1650, Director-General Peter Stuyvesant commissioned him to represent New Amsterdam in boundary talks at Hartford. When English forces under Colonel Richard Nicolls took New Amsterdam peacefully in 1664, Willett served as translator and peacemaker, and on June 12, 1665 Governor Nicolls appointed him the first English Mayor of New York City (installed June 14; reappointed in 1667). Returning to Plymouth Colony, Willett helped found Swansea (incorporated October 30, 1667, with Willett as a founding trustee, and commissioned again in October 1670 to manage its prudential affairs). Primary Plymouth Court orders from November 1, 1676 also record bound labor tied to his estate, directing two further years of service and then release for a man named Jethro belonging to the estate of Captain Willett’s successors. Surviving New Netherland council minutes likewise document his trade in bound human labor: a September 30, 1660 order permitting Capt. Tomas Willet three or four enslaved people in payment for provisions supplied the preceding year, and a May 31, 1664 beef-and-pork contract payable in enslaved people (neither entry gives personal names or establishes completed transfers).'
          },
          {
            type: 'plate',
            id: 'ch1-plate-willett-monument',
            filename: 'capt-thomas-willett-1913-nyt-monument.jpg',
            title: 'City Club of New York Monument & 1674 Headstone of Capt. Thomas Willett (1913)',
            year: '1913',
            caption: 'Two hundred and thirty-nine years after Willett’s death, the City Club of New York unveiled a Westerly granite boulder at his grave in Riverside (East Providence), Rhode Island. The inset shows his original 1674 slate headstone; weeks later, New York commissioned architect Henry Bacon to design a City Hall tablet.',
            credit: 'The New York Times, October 19, 1913',
            citation: 'The New York Times, Sunday, October 19, 1913, p. 34 (Newspapers.com)',
            transcript: '### THE NEW YORK TIMES • SUNDAY, OCTOBER 19, 1913, P. 34 (ILLUSTRATED FEATURE)\nHeadline: CITY CLUB HONORS THOMAS WILLETT, FIRST MAYOR OF NEW YORK CITY / After 239 Years a Monument Marks His Rhode Island Tomb. / LIES WHERE HE ONCE LIVED / Twice New York’s Executive, He Was Also Farmer, Shipbuilder, Soldier, and Diplomat.\nPhotographs: "Monument Over Thomas Willett’s Grave" (Westerly granite boulder enclosed in granite posts and chains) with inset photograph of original 1674 slate headstone ("1674 / Here lyeth ye body / of ye wor Thomas / Willett esq who died / [August ye 4 ...; cropped in scan]").\nKey Details: Datelined Riverside, R.I., Oct. 18 — dedication by the City Club of New York (President Charles H. Strong; Willett Memorial Committee Chairman John Harsen Rhoades; closing address by Manhattan Borough President George McAneny; unveiled by Mrs. Lewis E. White; remarks by Prof. Wilfred H. Munro [printed Munroe] of RI Historical Society). Boulder inscription: "THOMAS WILLETT, 1610–1674. First Mayor of New York. Served 1665 and 1667. Erected by the City Club of New York." Footstone quoted: "Ye First Mayor of New York and Twice Did Sustain ye Place."',
            personId: 'capt-thomas-willett',
            layout: 'wide'
          },
          {
            type: 'paragraph',
            text: 'In Farmington, Hon. John Hooker, Esq. (Feb. 10/20, 1664/65 – Feb. 21, 1745/46) — proposed son of Samuel and Mary — spent three decades in Connecticut government: justice of the peace (1701–02), House Clerk (1707, 1709, 1716), Speaker of the House for six sessions (1713–20), Colonial Assistant (1723–32+), and Assistant Judge of the Connecticut Superior Court from May 1723 through 1731. He married Abigail (Stanley) Hooker (1669–1743), proved as daughter of Capt. John Stanly of Farmington in Stanly’s April 24, 1705 will (“my Sonn in Law John Hooker” and daughter “Abiegail Hooker”). On April 24, 1724, husband and wife both signed as witnesses to neighbor Joseph North Sr.’s will, leaving their original signatures — *John Hooker Senr* and *Abigail Hooker Senr* — stacked at lower left.'
          },
          {
            type: 'plate',
            id: 'ch1-plate-john-abigail-hooker',
            filename: 'john-abigail-hooker-1724-north-will.jpg',
            title: 'Original Witness Signatures of John Hooker Senr & Abigail Hooker Senr (1724)',
            year: '1724',
            caption: 'At the lower left of Farmington neighbor Joseph North Sr.’s April 24, 1724 will stand the original autograph witness signatures of Hon. John Hooker and Abigail (Stanley) Hooker, both styled Senior, above Sarah Hooker.',
            credit: 'Hartford Probate File 3940, Connecticut State Library',
            citation: 'Hartford Probate File 3940 (Joseph North Sr., Farmington), Film 007627852, frame 188 (Apr. 24, 1724; Ancestry)',
            transcript: '### HARTFORD PROBATE FILE 3940 — JOSEPH NORTH SR. WILL (FARMINGTON, 1724)\nDocument: Original signed will of Joseph North Sr. (Film 007627852, frame 188)\nWill Date: April 24, 1724\nAutograph Witness Block: Signed at lower left "John Hooker Senr", "Abigail Hooker Senr", and "Sarah Hooker"\nWitness Oaths (Frame 189): Mrs. Abigail Hooker sworn February 17, 1730/31 before John Hooker, Assistant; John Hooker Esq. sworn February 23, 1730/31 before Wm. Wadsworth\nAudit Note: Preserves original signatures of both John and Abigail Hooker styled Senior; does not state kinship among the three witnesses.',
            personId: 'hon-john-hooker',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Hon. John Hooker’s signed September 6, 1745 will (Hartford Probate Packet 2827) devised Farmington lands and husbandry tools “unto my Son Roger Hooker with whom I Now Dwell. who hath for some time been ye Staff of my age” and named him sole executor; when Roger exhibited the April 1, 1746 inventory, his father’s library included a twelve-shilling volume listed simply as “mr Thomas hooker book.” Roger Hooker (Sept. 7, 1710 – by Dec. 15, 1774) served Farmington as grand juror in 1741 and owned the principal gristmill on the Farmington River, defending its dam before the General Assembly in May 1760. After his first wife Mercy Hart died in 1745, Wethersfield church transcriptions record Roger marrying Anna (Kellogg) Hooker (1720–1797) of Newington on July 30, 1747. Roger’s October 25, 1773 will — proved December 15, 1774 with a £158 10s 4d inventory listing three Bibles and an account book — left “my well beloved wife Anne Hooker” the household goods she had brought to the marriage plus a cow, divided his Flushing land right in Col. John Henry Lydius’s Otter Creek patent between son Thomas H. and daughter Sarah Levett, gave his husbandry tools to son Elnathan, and bequeathed £25 apiece to daughters Mercy, Lucina Hooker, and Cynthia within a year of turning eighteen.'
          },
          {
            type: 'plate',
            id: 'ch1-plate-roger-hooker-will',
            filename: 'roger-hooker-1773-farmington-will.jpg',
            title: 'Will of Roger Hooker Naming Wife Anne & Daughter Lucina Hooker (1773)',
            year: '1773',
            caption: 'Page 165 of the Farmington Probate Book clarifies the loose will’s phonetic “[Sinah]” as “Lucina Hooker” on the bottom line — proving Roger’s paternity of Lucina, who bridges the Hooker line to the Cowles family.',
            credit: 'Farmington Probate Book, Connecticut State Library',
            citation: 'Farmington, Connecticut Probate Book, p. 165 (Ancestry Film 007627285, image 98; will dated Oct. 25, 1773)',
            transcript: '### FARMINGTON, CONNECTICUT — PROBATE BOOK PAGE 165 (WILL OF ROGER HOOKER)\nDocument: Recorded register copy (Ancestry Film 007627285, image 98; File 1513)\nTestator & Will Date: Roger Hooker of Farmington — October 25, 1773\nWife Named: "my well beloved Wife Anne Hooker" (household goods she brought and one cow)\nSons Named: Thomas H., Elnathan, and Roger Hooker Jr.\nDaughters Named: Sarah Levett, Mercy, and Lucina Hooker [bottom line of p. 165; Cynthia continues on p. 166]\nAudit Note: Clerk’s register clarifies "Lucina Hooker" (phonetic "[Sinah?]" in loose original), proving Roger Hooker’s paternity without stating Anne’s maiden name or Lucina’s mother.',
            personId: 'roger-hooker',
            layout: 'wide'
          },
          {
            type: 'archivistNote',
            title: 'The Colonial Bridges from Hartford and Plymouth',
            status: 'conflict',
            summary: 'Thomas Hooker’s 1647 will proves son Samuel and Roger Hooker’s 1773 will proves daughter Lucina, while intermediate links and several colonial dates remain under audit.',
            body: [
              'Rev. Thomas Hooker’s July 7, 1647 will directly proves Rev. Thomas Hooker → Rev. Samuel Hooker, and Roger Hooker’s October 25, 1773 will directly proves Roger Hooker → Lucina Hooker. Hon. John Hooker’s inspected September 6, 1745 signed will (Hartford Probate Packet 2827) explicitly names “my Son Roger Hooker” as resident caregiver and sole executor (and Roger exhibited the April 1, 1746 inventory listing “mr Thomas hooker book,” without stating title or authorship), though Packet 2827 omits Roger’s mother’s name, keeping Abigail (Stanley) Hooker → Roger Hooker — and, pending local archiving of Packet 2827 scans, Hon. John → Roger — as candidate-parent links alongside Capt. Thomas Willett and Mary Browne → Mary (Willett) Hooker, Samuel and Mary Hooker → Hon. John Hooker, and Anna (Kellogg) Hooker → Lucina Hooker.',
              'Mary (Willett) Hooker carries a conflict flag: while Charles H. Pope’s *Pioneers of Massachusetts* (p. 499) abstracts Thomas Willett’s April 26, 1671 will as naming daughter Mary Hooker and son-in-law Samuel Hooker, Commander Edward Hooker’s April 1887 eyewitness reading (*NYGBR* XVIII, pp. 73–75) showed that her original 1712 East Norwalk slate read only “Here lyes the body of Mrs. Mary Buckingham, aged 77 years. Died June ye 24, 1712” — omitting Mayor Willett (added on a descendant monument in 1890) and conflicting with age 74 implied by a November 10, 1637 birth.',
              'Primary date discrepancies are likewise preserved: Rev. Thomas Hooker’s birth is traditionally cited as July 5 or July 7, 1586 (with no surviving Leicestershire baptismal record); Capt. Thomas Willett’s Swansey burial return enters August 3, 1674 versus August 4 on the gravestone copy (and c. 1605 vs. 1610 birth), while wife Mary Browne’s gravestone inscribes January 8, “ANNO 1669” without a pre-1752 double year (1668/69 vs. 1669/70); Rev. Samuel Hooker’s death is November 5, 1697 in Hartford Probate Vol. VI p. 58 versus November 6 in secondary sketches (and 1633 vs. 1635 on his 1908 church tablet); Hon. John Hooker’s Superior Court term is corrected to 1723–1731 (May 1732 named four other judges), with Barbour birth February 20, 1664/65 (bracketed Mary Willett parentage on LR3 p. 553) versus February 10 in Kellogg; and Roger Hooker’s will names wife Anne without proving maiden name Kellogg or which wife bore Lucina.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch1-weymouth-stow',
        heading: 'Weymouth, Hull, and the Interlined Clause at Stow',
        blocks: [
          {
            type: 'paragraph',
            text: 'In Massachusetts Bay, the Whitman line began with thirty-six years of town and militia service. Deacon John Whitman (c. 1602 – Nov. 13, 1692) — titled Ensign in provincial court orders and “Deacon John Whitman of Weymouth” on his December 26, 1692 Suffolk probate inventory (#2012, appraised at £495 8s 6d) — took the freeman’s oath on March 13, 1638/39 and was confirmed ensign of Weymouth’s foot company and small-causes commissioner on May 14, 1645. Allowed four shillings a day in May 1654 for a journey to the Narragansetts, he bought and conveyed Weymouth and Braintree parcels across Suffolk Deeds from 1648 through March 1685, signing with a mark “W,” and was honorably discharged from his ensigncy on March 16, 1680/81 on account of age and infirmity.'
          },
          {
            type: 'paragraph',
            text: 'His proposed son Rev. Zachariah Whitman (1644 – Nov. 5, 1726) graduated from Harvard College in the Class of 1668. In September 1670, Dorchester delegates helped ordain him at Hull over a covenanted church of eleven, launching a fifty-six-year ministry that ended with his death at eighty-two on November 5, 1726. A month after ordination, on October 25, 1670, Zachariah signed prenuptial articles in Suffolk Deeds (Liber VI, fols. 243–246) with Sarah (Alcock) Whitman (bapt. May 26, 1650 O.S. – 1715), daughter of late Roxbury physician Dr. John Alcock. The deed paired Zachariah’s bequest from his late Milford, Connecticut uncle with Sarah’s share of her father’s 1,000-acre Assabath River farm. Baptized with sister Anna at Roxbury on May 26, 1650 (Old Style), Sarah appears beside Zachariah in Hull’s register for daughter Eunice (1696–1703), and Judge Samuel Sewall noted Rev. Whitman praying at a Weymouth funeral in April 1707.'
          },
          {
            type: 'paragraph',
            text: 'The next generation moved inland to Middlesex County. Deacon John Whitman (1688 – Aug. 3, 1772), whose Stow cemetery marker records his 1688 birth in Hull and who is a proposed son of Zachariah and Sarah, represented Stow in the Massachusetts House in 1721–22 (assigned in March 1721/22 to inquire about witnesses against Monsieur Casteen), petitioned in December 1729 to annex Stephen Day’s 1647 farm, and was empowered by the General Court in December 1736 to convene proprietors of Township No. 6 (Henniker, New Hampshire). Westborough minister Ebenezer Parkman called him “Justice Whitman” in July 1749. On March 5, 1718/19 in Lexington, John married “Mrs. Margeret Damon” — Margaret (Clark) Whitman (1687/c. 1692 – Oct. 16, 1758), whose Stow epitaph names Rev. Thomas Clark while leaving an unresolved age conflict.'
          },
          {
            type: 'paragraph',
            text: 'Stow Vital Records enter their son Pvt. Zachariah Whitman II (Nov. 18, 1722 – 1793) born November 18, 1722. When Deacon John wrote his will on October 15, 1767 (proved September 8, 1772, Middlesex File 24574), he proved paternity unmistakably, leaving “my Son Zechariah Whitman” half of his pine land east of Boons Pond, a cow, half his sheep, a pair of two-year-old steers, and the furnishings of his westerly front room: the bed on which he usually slept, the looking glass on the wall, the desk, and the large table.'
          },
          {
            type: 'paragraph',
            text: 'Squeezed into smaller script at the foot of the second leaf, between the residuary gift to youngest son Dr. Charles Whitman and Charles’s executorship, stands plain documentary evidence of slavery in colonial New England. Deacon John Whitman held an enslaved man named Boston. Above his signature and dark wax seal, the aging justice ordered Charles to support Boston in sickness and health and directed that Boston be free after John’s death. Because separate Stow accounts or poor-relief records have not been inspected to verify what followed after September 1772, the will documents John’s testamentary order without proving whether freedom was actually carried out.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Interlined Clause in the Will of Deacon John Whitman of Stow',
            text: 'I likewise herby direct & order that my Negro Servant named Boston be Supported by my sd Son Charles Whitman both in Sickness & Health Suitably the sd Negro to be free and at liberty after my Death.',
            author: 'Deacon John Whitman',
            date: 'October 15, 1767 (proved September 8, 1772)',
            source: 'Middlesex County, Massachusetts Probate File 24574, film 007553818, frames 896–897',
            copyrightNote: 'Public domain (1767 probate manuscript)'
          },
          {
            type: 'plate',
            id: 'ch1-plate-john-whitman-will',
            filename: 'deacon-john-whitman-1772-will.jpg',
            title: 'Signed Will of Deacon John Whitman of Stow (1767, Proved 1772)',
            year: '1772',
            caption: 'Leaf two of Middlesex File 24574 lists the Boons Pond pine land, westerly front-room furniture, and livestock devised to son Zechariah Whitman. Just above the executorship clause sits the cramped interlined directive ordering Dr. Charles Whitman to support and free Boston.',
            credit: 'Middlesex County Probate File 24574, Massachusetts',
            citation: 'Middlesex County, MA Probate File 24574, image 000896 / p. 3 (will dated Oct. 15, 1767; proved Sept. 8, 1772; Ancestry)',
            transcript: '### MIDDLESEX COUNTY, MASSACHUSETTS — WILL OF JOHN WHITMAN OF STOW (FILE 24574)\nDocument: Original signed will (image 000896 / p. 3 of 5-page probate packet)\nDates & Bond: Will dated October 15, 1767; proved September 8, 1772 before S. Danforth (£400 bond by son/executor Dr. Charles Whitman & Henry Gardner)\nSon Zechariah Named: Leaves "my Son Zechariah Whitman" half of his pine land easterly of Boons Pond, the bed & proper furniture in the westerly front room, the looking glass, desk, and large table in that room, one line back Cow, half the sheep, and a pair of two-year-old steers\nOther Heirs: Eleven children of deceased son John (incl. a separate Daniel, distinct from Zechariah’s 1765 son!), son Jacob, daughter Lucy Harris, and youngest son/sole executor Charles Whitman\n### INTERLINED EMANCIPATION CLAUSE (VERBATIM)\n> "I likewise herby direct & order that my Negro Servant named Boston be Supported by my sd Son Charles Whitman both in Sickness & Health Suitably the sd Negro to be free and at liberty after my Death."\nSignature & Witnesses: Signed John Whitman (beside dark seal); witnessed by Henry Gardner, Silas Jewel, and Benjamin Munroe (not yet proved identical to the 1776 captain)\nAudit Caveat: Proves paternity of Zechariah Whitman (no signature of Zechariah or mention of Elizabeth); testamentary order directing Boston’s freedom does NOT by itself prove whether freedom was carried out after John’s death.',
            personId: 'deacon-john-whitman-1688',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Twenty years earlier, Zachariah Whitman II had published a Stow marriage intention (not a wedding date) on February 14, 1746/47 with Elizabeth (Gates) Whitman (1724–1791). Stow births record their sons Zechariah (August 22, 1747, who later settled at Westminster) and Daniel (March 7, 1765). Listed beside his son Zechariah Jr. on Stow’s 1771 tax index, the elder Zachariah answered Capt. Benjamin Munroe’s Middlesex alarm list around 1776 for men aged fifty to sixty — matching his 1722 birth without printing the rank “Private.”'
          },
          {
            type: 'archivistNote',
            title: 'Stow Bridges, Margaret Clark’s Age Conflict, and Boston’s Freedom',
            status: 'conflict',
            summary: 'Middlesex File 24574 proves Deacon John → Zechariah Whitman II, while earlier Whitman links, Margaret Clark’s birth year, Elizabeth Gates’s parentage, and Boston’s emancipation remain caveated.',
            body: [
              'Deacon John Whitman’s October 15, 1767 will proves Deacon John Whitman (1688) → Zachariah Whitman II (correcting Farnam’s 1889 error misdating the will to 1757). For the two earlier generations, inspected Suffolk County probate register copies directly bridge both steps in primary text: Weymouth Case #2012 (March 9, 1685 register copy — omitting a pre-1752 double year, 1684/85 vs. 1685/86 — naming “my Son Zechariah Whitman” and December 26, 1692 inventory styling “Deacon John Whitman of Weymouth” with apparel and cash in “Mr Zechariah Whitman”’s custody) and Hull Case #5355 (June 12, 1725 will proved December 16, 1726 naming “my Son John Whitman” and recalling a deed of gift of part of his Stow/Assabath farm). Both edges (Deacon John 1602 → Rev. Zachariah 1644 → Deacon John 1688) remain candidate-parent pending inspection of loose originals, confirmation of Zechariah’s town in #2012, and proof of John’s mother (unnamed in #5355); the downward link (Zachariah II and Elizabeth → Daniel Whitman) likewise remains candidate-parent awaiting New Hampshire records.',
              'Margaret (Clark) Whitman carries a conflict flag: Stow Old Cemetery (G.R.1, p. 267) records her dying October 16, 1758 “in 66th y.” (implying birth c. 1692–93) as daughter of Rev. Thomas Clark, conflicting by five years with Chelmsford’s October 28, 1687 birth for Margaret, daughter of Thomas and Mary Clarke. Both her 1718/19 Lexington marriage (“Mrs. Margeret Damon”) and Wyman’s and Hudson’s Damon sketches omit her maiden surname, and visual inspection of Rev. Thomas Clark’s insolvent 1704–08 Chelmsford estate (Middlesex #4569) shows Margaret is never named there (“Mr Samuel Clarke” was paid pro rata as a creditor, not an heir).',
              'Elizabeth Gates is flagged strong-lead: February 14, 1746/47 is a marriage intention only, Stow lists a candidate Elizabeth born May 30, 1724 to Daniel and Anna Gates versus Farnam’s 1727 date, and the 1778 will #8942 belongs to a younger soldier Daniel Gates. Note also that Deacon John’s 1767 will names a different grandson Daniel (son of deceased son John), that his 1736 Township No. 6 convening order proves neither a meeting nor settlement, and that his directive freeing Boston requires separate Stow records to confirm execution.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch1-lion-and-mortar',
        heading: 'At the Sign of the Lion and Mortar',
        blocks: [
          {
            type: 'paragraph',
            text: 'Forty miles east of Stow in Salem, Massachusetts, Dr. Philip Godfrid Kast (c. 1739 – 1781), an apothecary and physician of German-American heritage, announced his new shop in the *Boston Gazette* (cited as the *Boston Evening Gazette* in the *Essex Institute Historical Collections*) on June 8, 1761 — “a little below the Friend’s Meeting House, opposite to the Snow Tavern,” selling medicines, spices, alum, logwood, and indigo at Boston prices. By January 23, 1764 his *Boston Gazette* notice adopted his lasting trade sign, “at the Sign of the Lyon and Mortar, in Salem,” advertising London-imported elixirs, smelling bottles, marble mortars, double-flint glass-stoppered bottles, lancets, teeth-drawers, and surgeons’ pocket instruments in silver-tipped pouches, promising rural doctors equal service by mail: “Gentlemen Practitioners and others will be used as well by Letters, as if present themselves.”'
          },
          {
            type: 'paragraph',
            text: 'On June 9, 1772, Kast noted in the *Essex Gazette* that an unnamed brother in London purchased his drugs for cash while Joseph Gowen served as his Ipswich agent. Around 1774 he issued an engraved Salem trade card displaying an ornate street bracket and hanging sign of a lion grinding a pestle in a mortar. Six days after Lexington and Concord, on April 25, 1775, Jonathan Waldo advertised the shop “lately improved by Dr. Kast.”'
          },
          {
            type: 'plate',
            id: 'ch1-plate-kast-trade-card',
            filename: 'philip-godfrid-kast-1774-trade-card.jpg',
            title: 'Engraved Salem Apothecary Trade Card of Dr. Philip Godfrid Kast (c. 1774)',
            year: '1774',
            caption: 'Beneath an iron street bracket holding the sign of a lion working a mortar and pestle, Dr. Philip Godfrid Kast advertised London-imported chemical and galenical drugs, marble mortars, and surgeons’ pocket instruments on the eve of the Revolution.',
            credit: 'Readex Report reproduction of Salem trade card',
            citation: 'Philip Godfrid Kast Trade Card, Salem, MA (c. 1774, Readex Report Apr. 2011)',
            transcript: '### SALEM, MASSACHUSETTS — PHILIP GODFRID KAST APOTHECARY TRADE CARD (c. 1774)\nShop Sign: At the Sign of the Lion and Mortar, Salem, Massachusetts\nProprietor: Philip Godfrid Kast, Apothecary\nGoods Advertised: Drugs, medicines, and apothecary wares imported from London\nAudit Note: Dated c. 1774 by Readex reproduction; documents Salem shop and imports without stating age, family, or prior Boston apprenticeship.',
            personId: 'philip-godfrid-kast',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Haverhill Vital Records record Sarah (McHard) Kast (c. 1738 – May 17, 1835) marrying George Duncan of Boston on January 21, 1764, followed by a January 22, 1770 license for Salem physician Philip Godfrid Kast (age 31) and Sarah Duncan (age 29). Salem’s register then enters Margaret and Elisabeth McHard Kast in 1770 and, on April 3, 1772, “Sarah, d. Philip Godfrid and Sally” — whose ninety-one-year journey to Alabama is told in Chapter 2. On September 26, 1781, in Rockingham County, New Hampshire (File 4740), widow “Sally Kast” of Londonderry and Boston physician Dr. Thomas Kast posted a £2,000 bond to administer the insolvent estate of physician Philip Godfrid Kast late of Londonderry, with Haverhill merchant James McHard as co-surety. Across the packet Sally signed her name three times — on the bond, on a Haverhill furnishings schedule listing crimson curtains, a mahogany dining table, a marble slab, and a pewter still, and on her 1784 sworn account noting two unnamed children under seven and two lots sold for taxes. She lived on to die in Hopkinton, New Hampshire, on May 17, 1835, in her ninety-eighth year.'
          },
          {
            type: 'archivistNote',
            title: 'Dr. Kast’s Namesake and the Salem-to-Londonderry Bridge',
            status: 'strong-lead',
            summary: 'Keep the Salem apothecary separate from a Boston Dr. Philip Godfrid Kast, and preserve provisional links to Londonderry and daughter Sarah.',
            body: [
              'Rockingham File 4740 itself lists a separate creditor named “Dr. Philip Godfrid Kast” holding a £477 10s 6d claim against the Londonderry estate. Likewise, the March 17, 1761 Boston court receipts in *Clark v. Kast*, Boston King’s Chapel entries (1757/1767), and 1791 Essex probate file 15263 belong to a distinct Boston physician and must not be attributed to the Salem apothecary.',
              'Haverhill marriages, 1770 Salem McHard middle names, and Haverhill merchant James McHard’s 1781 bond signature strongly triangulate Sarah McHard → Sarah Duncan → Sally Kast, though File 4740 proves neither her maiden surname nor her exact kinship to McHard, and her age 29 in January 1770 (~1740) varies from her January 24, 1738/39 Haverhill birth and 98th year in May 1835 (Old Hopkinton Cemetery Section D, row 5 pos. 20 — distinct from adjacent Sarah, wife of Thomas Kast, d. April 10, 1836). Both the Salem-to-Londonderry identification and the bridge Philip Godfrid & Sarah (McHard) Kast → Sarah (Kast) Whitman remain candidate-parent links even though Salem’s April 3, 1772 birth entry matches Sarah K. Whitman’s Alabama headstone verbatim.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch1-revolution-farmington-hamden',
        heading: 'Saratoga, Mount Carmel, and a Veteran’s Protest to the Secretary of War',
        blocks: [
          {
            type: 'paragraph',
            text: 'As war broke across New England, two Connecticut soldiers anchored lines that would meet more than a century later on the Great Plains. In Farmington, Lt. Col. Isaac Cowles (July 29/31, 1756 – June 5, 1837) marched north in the autumn of 1777. His sworn 1832 pension declaration (File S.16089) — citing a family Bible birth of July 31, 1756 — recounts fighting at Saratoga on October 7, 1777 and witnessing General John Burgoyne’s surrender ten days later. Secondary genealogies date his Farmington marriage to Roger Hooker’s proved daughter Lucina (Hooker) Cowles (bapt. Mar. 19, 1758 – Apr. 5, 1817) to December 27, 1781. After the war, Connecticut’s General Assembly commissioned Isaac successively as Lieutenant (1785), Captain (1789), Major (1793), and Lieutenant Colonel Commandant of the 15th Regiment (May 27, 1796), followed by War of 1812 commissions in 1813.'
          },
          {
            type: 'paragraph',
            text: 'When the War Department issued Isaac a pension dated November 8, 1833 — rated at $20.88 a year for a “private Soldier” — the seventy-nine-year-old veteran penned a fiery two-page protest on August 5 or 6, 1835 (the handwritten day is ambiguous) directly to Secretary of War Lewis Cass, adding a sideways left-margin note on the second page about his penmanship (broken by a paper fold: “I wrote this [fold] Glasses / & a poor pen [fold] you may see”) and offering to come write as a clerk in Cass’s War Department office. Three years earlier, in his signed January 3, 1832 will (Farmington File 727), Isaac had shown the same plainspoken grit: “It is at present my wish to live in my own house.” Confirming lifetime gifts to daughter Lucy Andrews and sons Horace and Timothy, leaving the residue to son Solomon, and reserving cider-mill lot rights, firewood, and chestnut fencing timber for son Richard, he directed all four sons to share any needed support equally. Treasury records confirm his death on June 5, 1837.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Isaac Cowles to Secretary of War Lewis Cass',
            text: 'Sir Your pension says I was a private Soldier during the Revolutionary War, — which is not true I never did any service in the United States Army in my life as a private. The first service I did was at New York in the year 1776 I was then the 4th Serjant in the 1st Company in the 15th Regt of Conn. Militia... I was never broke for Unsoldierlike conduct. I want You Sir to take back the pension if You please & give me my title in which I did the service for the United States if You do not add a cent to it.',
            author: 'Lt. Col. Isaac Cowles (age 79)',
            date: 'August [5/6], 1835',
            source: 'U.S. Revolutionary War Pension File S.16089 (Farmington, CT), p. 25',
            copyrightNote: 'Public domain (1835 federal pension manuscript)'
          },
          {
            type: 'plate',
            id: 'ch1-plate-isaac-cowles-cass',
            filename: 'isaac-cowles-1835-cass-protest.jpg',
            title: 'Isaac Cowles’s Autograph Protest to Secretary of War Lewis Cass (1835)',
            year: '1835',
            caption: 'Penned at age seventy-nine (with his signature, clerkship offer, and a fold-broken marginal note referencing glasses and “a poor pen” on the continuation leaf, p. 26), Cowles’s August [5/6], 1835 letter itemized every commission from 1776 4th Sergeant to 1796 Lt. Col. Commandant and offered to send back his $20.88 pension unless his rank was corrected.',
            credit: 'National Archives Revolutionary War Pension File S.16089',
            citation: 'U.S. Revolutionary War Pension File S.16089 (Isaac Cowles, Farmington, CT), p. 25 (Aug. [5/6], 1835; Fold3)',
            transcript: '### U.S. REVOLUTIONARY WAR PENSION FILE S.16089 — PROTEST TO SEC. LEWIS CASS (PAGE 25)\nDate & Addressee: August [5/6], 1835 (handwritten day paleographically ambiguous 5th/6th) — Autograph letter from Isaac Cowles to Secretary of War Lewis Cass\nShown Leaf Scope (p. 25): Shown page ends at "if You do not add a cent to it, —"; Cowles’s signature, War Department clerkship offer, and a fold-broken left-margin note ("I wrote this [fold] Glasses / & a poor pen [fold] you may see") appear on the unshown continuation leaf (p. 26; age 79 is calculated from his 1756 birth, not written on pp. 25–26)\nCommissions Itemized: 4th Sergeant (1776), Lieutenant (May 19, 1785), Captain (Jan. 13, 1789), Major (May 17, 1793), Lt. Col. Commandant 15th CT Regt. (May 27, 1796), and War of 1812 Capt./Lt. Col. (Jan./June 1813)\nAudit Note: Proves his Lt. Col. rank was a postwar Connecticut militia commission (1796), NOT a Revolutionary War colonelcy.',
            personId: 'isaac-cowles',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Thirty miles south in Mount Carmel (incorporated as Hamden in 1786), Lt. Isaac Dickerman (1740–1801) married Sybil (Sperry) Dickerman (1744–1822) at North Haven Congregational Church on August 21, 1765 (“Cibel Sperry, M. C.”). New Haven Vital Records register Simeon (July 20, 1766) and Isaac (1769) under father Isaac alone, followed by Amasia (1771), Lyman (1774), Alling (1781), and Sibel (1783) explicitly to “Isaac & Sibel Dickerman.” NARA Revolutionary War service cards (RG 93 M881, roll 365) alongside secondary Connecticut rolls document Lt. Isaac Dickerman as 2nd Lieutenant in Capt. Samuel Peck’s company, Col. William Douglas’s regiment, Gen. Wadsworth’s Brigade during the 1776 New York campaign. When Hamden separated from New Haven in May 1786 (holding its first town meeting in June), townspeople appointed him to divide town property with New Haven; he served on poor-relief committees in 1795 and petitioned the General Assembly as selectman in May 1799 before his death in April 1801.'
          },
          {
            type: 'archivistNote',
            title: 'Revolutionary Ranks, Birth Conflicts, and Candidate Parentage in Connecticut',
            status: 'strong-lead',
            summary: 'Isaac Cowles’s Lt. Col. rank was postwar (1796), minor birth and death dates diverge, and links from both couples to their sons remain candidate-parent.',
            body: [
              'Pension file S.16089 proves Isaac Cowles served as 4th Sergeant in 1776 and at Saratoga in 1777, while his Lieutenant Colonel Commandant rank was a postwar Connecticut militia commission dated May 27, 1796 (not a Revolutionary colonelcy). His 1832 Bible date (July 31, 1756) conflicts by two days with the Farmington Barbour index (July 29, 1756, LR9 p. 6), while Rev. Timothy Pitkin’s Farmington church sheets (*NEHGR* 39:49–50) supply a second primary proof of Roger Hooker’s paternity — recording Lucina baptized March 19, 1758 (naming no mother) — leaving her civil birth day unresolved between March 11 and March 14, 1758, and missing church leaves (July 1778–February 1782 marriages; May 1780–January 1785 baptisms) span both her reported December 1781 marriage and the births of Horace and Timothy. Although Isaac’s 1832 will and his sons’ April 9, 1838 declination both name Timothy Cowles as Isaac’s son, neither names the children’s mother; pending full probate and deed audit, both Isaac Cowles → Timothy Cowles and Lucina Hooker → Timothy Cowles remain candidate-parent links.',
              'For Lt. Isaac Dickerman, New Haven Vital Records (p. 271) enter Isaac, son of Samuel Dickerman, born September 16, 1740 (mother omitted), NARA RG 93 M881 roll 365 service cards (alongside secondary rolls) document his 1776 Wadsworth’s Brigade lieutenancy, and death dates split between April 3 (Dickerman 1897) and April 5, 1801 (Hale). Keep him strictly apart from younger namesake Isaac, son of Stephen and Eunice Dickerman (b. April 15, 1760; m. Hannah Ball 1781), to whom Chauncey Goodrich’s 1779 New Haven invasion story points. Inspected New Haven Probate File #3454 (July 6, 1801) names “Simeon Dickerman the eldest Son” in Lt. Isaac’s intestate distribution alongside five younger sons and daughter Sibel, though both Isaac Dickerman → Simeon Dickerman and Sybil Sperry → Simeon Dickerman remain candidate-parent links because the 1801 distribution leaves the widow unnamed and omits Simeon’s Mount Holly residence (and Simeon’s July 20, 1766 birth omits his mother amid a separate Isaac & Hannah Dickerman).'
            ],
            defaultOpen: false
          },
          {
            type: 'crossRef',
            targetChapter: 2,
            text: 'In Chapter 2, “Pulpits, Reformers & the Road South,” the children of these households scatter from Farmington and Paris to Vermont’s Green Mountains and the cotton towns of antebellum Alabama.'
          }
        ]
      }
    ],
    sources: {
      summary: 'Drawn from colonial Connecticut, Plymouth, and Massachusetts Bay public records, MHS Winthrop Papers, Middlesex/Hartford/Farmington/Rockingham probate packets, Essex Institute Salem press transcriptions, and Revolutionary War Pension File S.16089.',
      items: [
        { label: 'Winthrop Papers Vols. III–IV (MHS, 1943–44)', detail: 'Thomas Hooker letters to the Winthrops (1636–43); Public Records of the Colony of Connecticut Vol. I pp. 498–502 (1647 will & 1649 inventory)' },
        { label: 'Plymouth Colony Records, NYSA Dutch Minutes & Records of New Amsterdam', detail: 'Court Orders I/II/IV/V/IX, BMD pp. 21, 51; NYSA Dutch Council Minutes V09_0427 (1660) & V10_pt3_0232b (1664); John Browne Sr. 1662 will (Mayflower Descendant XVIII); Oct. 19 & Nov. 17, 1913 New York Times' },
        { label: 'Hartford & Farmington Probate & Church Records', detail: 'Capt. John Stanly 1705 will (proved Feb. 3, 1706/07, Vol. VII p. 162); File 3940 (1724 signatures); Hon. John Hooker Packet 2827 (1745/46 will & inventory); NEHGR 39:49–50 (1758 Pitkin baptisms); Roger Hooker File 1513 (1773/74); Isaac Cowles File 727 (1832/38)' },
        { label: 'Massachusetts Bay, Suffolk & Middlesex Whitman Records', detail: 'Mass. Bay Records II & V; Suffolk Deeds VI (1670 contract); Suffolk Probate Cases #2012 (1685/92) & #5355 (1725/26); Roxbury, Hull, Lexington & Stow Vital Records; Middlesex Probate File 24574 (1767/72 will)' },
        { label: 'Salem, Haverhill & Rockingham Kast Records', detail: 'Essex Institute Historical Collections Vols. 48–49 (1761 & 1764 ads); June 9, 1772 Essex Gazette; c. 1774 trade card; Rockingham Probate File 4740 (1781–84)' },
        { label: 'Revolutionary War Pension File S.16089 & New Haven / Hamden Records', detail: 'Isaac Cowles 1832 declaration & Aug. [5/6], 1835 Cass letter; NARA RG 93 M881 r. 365; Bailey Early CT Marriages Book 6; New Haven Vital Records Part I & Probate File #3454 (1801); CT Public Records VI, VIII, IX' }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
