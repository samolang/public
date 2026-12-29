/**
 * From Hartford to White Hall — Back Matter
 * Master Chronology (1586–2026), Cast of Characters (all 127 people),
 * and Family Keepsake — Photos & Memories to Add.
 * Zero-dependency, file://-safe IIFE conforming to DATA_CONTRACT.md.
 */
(function (global) {
  'use strict';

  var B = global.BOOK_DATA = global.BOOK_DATA || {
    frontMatter: null,
    chapters: {},
    backMatter: null
  };

  B.backMatter = {
    chronology: {
      heading: 'Master Chronology',
      subtitle: 'Four Centuries from Hartford to White Hall (1586–2026)',
      intro: 'Sixty-four documented milestones spanning all seven chapters, from Puritan New England and colonial North Carolina to Baltimore County and White Hall. Select any entry to jump straight to its chapter.',
      entries: [
        {
          year: '1586',
          sortYear: 1586,
          branch: 'Rustin / Hooker / Willett',
          title: 'Birth of Rev. Thomas Hooker',
          summary: 'Puritan theologian Thomas Hooker is born July 5, 1586 in England; his 1647 Hartford will later proves son Rev. Samuel Hooker (colonial descent below Samuel rests on candidate-parent bridges).',
          chapterNumber: 1,
          personIds: ['rev-thomas-hooker']
        },
        {
          year: '1636',
          sortYear: 1636,
          branch: 'Rustin / Hooker / Willett',
          title: 'Founding of Hartford & Plymouth Wedding of Thomas Willett and Mary Browne',
          summary: 'Rev. Thomas Hooker leads settlers to the Connecticut River to co-found Hartford, while Plymouth Colony records the July 6, 1636 marriage of Capt. Thomas Willett and Mary Browne.',
          chapterNumber: 1,
          personIds: ['rev-thomas-hooker', 'capt-thomas-willett', 'mary-browne']
        },
        {
          year: '1638',
          sortYear: 1638,
          branch: 'Rustin / Hooker / Willett',
          title: 'Hooker’s Hartford Sermon & Deacon John Whitman in Weymouth',
          summary: 'Henry Wolcott Jr.’s shorthand preserves Hooker’s May 31 sermon declaring that authority rests in “the free consent of the people,” while Deacon John Whitman settles in Weymouth, Massachusetts.',
          chapterNumber: 1,
          personIds: ['rev-thomas-hooker', 'deacon-john-whitman-1602']
        },
        {
          year: '1647',
          sortYear: 1647,
          branch: 'Rustin / Hooker / Willett',
          title: 'Will of Rev. Thomas Hooker Proves Son Samuel',
          summary: 'Thomas Hooker’s July 7, 1647 will (estate inventory £1,136 15s, including a £300 library) names son “Samuell” Hooker directly.',
          chapterNumber: 1,
          personIds: ['rev-thomas-hooker', 'rev-samuel-hooker']
        },
        {
          year: '1658',
          sortYear: 1658,
          branch: 'Rustin / Hooker / Willett',
          title: 'Plymouth Marriage of Rev. Samuel Hooker & Mary Willett',
          summary: 'Harvard Fellow Rev. Samuel Hooker (Class of 1653) marries Mary Willett at Plymouth on September 22, 1658 before beginning his thirty-six-year Farmington ministry.',
          chapterNumber: 1,
          personIds: ['rev-samuel-hooker', 'mary-willett']
        },
        {
          year: '1665 & 1667',
          sortYear: 1665,
          branch: 'Rustin / Hooker / Willett',
          title: 'Capt. Thomas Willett Serves as First English Mayor of New York City',
          summary: 'Following England’s takeover of New Amsterdam, Dutch-speaking Plymouth magistrate Capt. Thomas Willett is appointed First English Mayor of New York City on June 12, 1665 and serves a second term in 1667.',
          chapterNumber: 1,
          personIds: ['capt-thomas-willett']
        },
        {
          year: '1668–70',
          sortYear: 1668,
          branch: 'Powell',
          title: 'Rev. Zachariah Whitman Graduates Harvard & Contracts with Sarah Alcock',
          summary: 'Zachariah Whitman graduates Harvard College (Class of 1668), signs an October 25, 1670 Suffolk marriage contract with Sarah Alcock, and serves fifty-six years as minister of Hull, Massachusetts.',
          chapterNumber: 1,
          personIds: ['zachariah-whitman-1644', 'sarah-alcock']
        },
        {
          year: '1723–31',
          sortYear: 1723,
          branch: 'Rustin / Hooker / Willett',
          title: 'Hon. John Hooker Serves on the Connecticut Superior Court',
          summary: 'After six sessions as Speaker of the Connecticut House (1713–20), Farmington’s Hon. John Hooker serves annually as Assistant Judge of the Connecticut Superior Court from May 1723 through 1731.',
          chapterNumber: 1,
          personIds: ['hon-john-hooker', 'abigail-stanley']
        },
        {
          year: '1743',
          sortYear: 1743,
          branch: 'Herring / Underwood / Warren',
          title: 'Craven County Deed Names Rebeckah (Loftin) Herring',
          summary: 'A December 19, 1743 Craven County, North Carolina deed of gift from Cornelius Lofton names “my dearly beloved daughter Rebeckah Herring wife of John Herring.”',
          chapterNumber: 5,
          personIds: ['john-herring-jr', 'rebecca-loftin']
        },
        {
          year: '1767–72',
          sortYear: 1767,
          branch: 'Powell',
          title: 'Deacon John Whitman’s Stow Will Directs Freedom for Boston',
          summary: 'Stow magistrate Deacon John Whitman signs his October 15, 1767 will (proved Sept. 8, 1772), naming son Zechariah and directing his enslaved servant Boston “to be free and at liberty after my Death” (execution requires separate proof).',
          chapterNumber: 1,
          personIds: ['deacon-john-whitman-1688', 'zachariah-whitman-ii']
        },
        {
          year: '1772–74',
          sortYear: 1772,
          branch: 'Powell',
          title: 'Dr. Philip Godfrid Kast’s “Sign of the Lion & Mortar” in Salem',
          summary: 'Salem apothecary Dr. Philip Godfrid Kast and wife Sally record daughter Sarah’s birth on April 3, 1772 and issue his c. 1774 Lion & Mortar trade card before relocating to Londonderry, New Hampshire.',
          chapterNumber: 1,
          personIds: ['philip-godfrid-kast', 'sarah-mchard', 'sarah-kast']
        },
        {
          year: '1773–74',
          sortYear: 1773,
          branch: 'Herring / Underwood / Warren',
          title: 'New Hanover Will of John Herring Names Son Richard',
          summary: 'Planter John Herring of New Hanover County signs his October 23, 1773 will (proved April 1774), naming wife Rebecca and son Richard Herring (bridging to the 1743 Craven couple remains provisional).',
          chapterNumber: 5,
          personIds: ['john-herring-jr', 'rebecca-loftin', 'richard-herring']
        },
        {
          year: '1776–77',
          sortYear: 1777,
          branch: 'Rustin / Hooker / Willett',
          title: 'Revolutionary Service at Saratoga & on the Middlesex Alarm List',
          summary: 'Pension file S.16089 documents Farmington’s Isaac Cowles fighting at Saratoga (Oct. 7, 1777) and witnessing Burgoyne’s surrender; Zachariah Whitman II appears on a Middlesex alarm list, and Lt. Isaac Dickerman’s 1776 service is documented on NARA M881 cards alongside secondary Connecticut rolls.',
          chapterNumber: 1,
          personIds: ['isaac-cowles', 'zachariah-whitman-ii', 'isaac-dickerman']
        },
        {
          year: '1788',
          sortYear: 1788,
          branch: 'Herring / Underwood / Warren',
          title: 'Richard Herring Co-Petitions the North Carolina General Assembly',
          summary: 'Printed 1788 North Carolina Assembly journals record Richard Herring and John Devane co-petitioning regarding the Revolutionary Black River gun works (link to the 1773 legatee remains under study).',
          chapterNumber: 5,
          personIds: ['richard-herring']
        },
        {
          year: '1797',
          sortYear: 1797,
          branch: 'Bryant / McMillan',
          title: 'John Smith’s 1797 Catfish Creek Will Names Daughter Mourning Bryant',
          summary: 'Catfish Creek planter John Smith’s June 10, 1797 will (written in Liberty County, renamed Marion District in 1798 before probate in 1802) leaves a 100-acre plantation and mill seat to “my daughter Mourning Bryant.”',
          chapterNumber: 5,
          personIds: ['mourning-nancy-smith', 'jesse-bryant']
        },
        {
          year: '1801–07',
          sortYear: 1801,
          branch: 'Herring / Underwood / Warren',
          title: 'Thomas Thornton II (“Sr.”)’s Sampson Will & Estate Division',
          summary: 'Thomas Thornton II (“Sr.”)’s signed 1801 Sampson County will (proved Aug. 1806; divided May 1807) proves daughter Sally / Sarah Underwood alongside brothers Nathaniel and Thomas Thornton.',
          chapterNumber: 5,
          personIds: ['thomas-thornton-ii', 'sarah-sally-thornton', 'thomas-underwood']
        },
        {
          year: '1814',
          sortYear: 1814,
          branch: 'Powell',
          title: 'Columbia County Marriage of Seymour Powell & Martha U. Cowling',
          summary: 'Columbia County, Georgia Marriage Book A records the October 4, 1814 marriage of Seymour Powell and Martha U. Cowling, correcting earlier Oglethorpe October 1 transcriptions.',
          chapterNumber: 2,
          personIds: ['seymour-powell-jr', 'martha-ursula-cowling']
        },
        {
          year: '1815',
          sortYear: 1815,
          branch: 'Rustin / Hooker / Willett',
          title: 'Maj. Timothy Cowles Builds the Cowles House in Farmington',
          summary: 'Connecticut militia Major Timothy Cowles constructs his 1815 Main Street residence in Farmington, Connecticut, recalled in clockmaker Chauncey Jerome’s 1860 autobiography.',
          chapterNumber: 2,
          personIds: ['timothy-cowles', 'catherine-deming']
        },
        {
          year: '1816–19',
          sortYear: 1818,
          branch: 'Powell',
          title: 'Oglethorpe County Will of Seymour Powell Sr. & Move to Lowndesboro',
          summary: 'Georgia planter Seymour Powell Sr.’s May 1816 will (proved June 15, 1818) names son Seymour Powell alongside enslaved laborers and a 300-acre home tract; in 1819 infant Seymour H. Powell arrives in Lowndesboro, Alabama.',
          chapterNumber: 2,
          personIds: ['seymour-powell-sr', 'seymour-powell-jr', 'seymour-h-powell']
        },
        {
          year: '1818–22',
          sortYear: 1819,
          branch: 'Bryant / McMillan',
          title: 'Jesse Bryant’s Catfish Creek Will Proved Before Oct. 28, 1822',
          summary: 'Catfish Creek planter Jesse Bryant executes his February 24, 1818 Marion District will naming wife Mourning and son William; witness oaths on October 28, 1822 prove his death before that date.',
          chapterNumber: 5,
          personIds: ['jesse-bryant', 'mourning-nancy-smith', 'william-h-bryant']
        },
        {
          year: '1821',
          sortYear: 1821,
          branch: 'Herring / Underwood / Warren',
          title: 'Sampson County Estate Settlements of Thomas Underwood & John Herring',
          summary: 'Sampson County court records settle Thomas Underwood’s estate (naming heir Josiah Underwood) and assign widow Bathsheba Herring a 713-acre Little Coharie dower from deceased John Herring’s estate.',
          chapterNumber: 5,
          personIds: ['thomas-underwood', 'josiah-underwood', 'jonathan-bruce-herring-i', 'bathsheba-sessions', 'joseph-herring']
        },
        {
          year: '1830–31',
          sortYear: 1830,
          branch: 'Powell',
          title: 'Seymour Powell Serves as Lowndes Circuit Clerk & Hayneville Commissioner',
          summary: 'Lowndes County, Alabama records place Seymour Powell as Circuit Court Clerk (Aug. 1830), guardianship-bond surety (Nov. 1830), and Hayneville incorporation commissioner (Dec. 1831).',
          chapterNumber: 2,
          personIds: ['seymour-powell-jr']
        },
        {
          year: '1837–38',
          sortYear: 1837,
          branch: 'Powell',
          title: 'Slaughter Cowling’s Will Proves Martha U. Powell & Grandson Seymour H.',
          summary: 'Slaughter Cowling’s July 23, 1837 Lowndes County will (proved Feb. 1838) names daughter Martha U. Powell and seven grandchildren headed by co-executor Seymour H. Powell.',
          chapterNumber: 2,
          personIds: ['martha-ursula-cowling', 'seymour-h-powell']
        },
        {
          year: '1838–41',
          sortYear: 1838,
          branch: 'Herring / Underwood / Warren',
          title: 'Duncan McPhail’s Sampson County Will Proved February 1841',
          summary: 'Signed “D. McPhail” on October 12, 1838 and proved February Term 1841, the will names wife Phereby, daughters Elizabeth and Mary Herring, and co-executor Joseph Hering.',
          chapterNumber: 5,
          personIds: ['duncan-campbell-mcphail', 'pheroba-warren', 'elizabeth-ann-mcphail', 'joseph-herring']
        },
        {
          year: '1841',
          sortYear: 1841,
          branch: 'Rustin / Hooker / Willett',
          title: 'Farmington Amistad Refuge Tradition at the Cowles House',
          summary: 'Connecticut Freedom Trail tradition records Maj. Timothy and Catherine Cowles sheltering freed Mende child Kagne at their Farmington home after the 1841 Supreme Court *Amistad* ruling (awaiting direct contemporary diary proof).',
          chapterNumber: 2,
          personIds: ['timothy-cowles', 'catherine-deming']
        },
        {
          year: '1846–48',
          sortYear: 1847,
          branch: 'Herring / Underwood / Warren',
          title: 'Isaiah Warren Sr. Probate (Aug. 1847) & Dueling 1847 vs. 1848 Notices',
          summary: 'Sampson County Court proves Isaiah Warren Sr.’s September 4, 1846 will (naming Pheroba McPhail among nine residual shares) at August Term 1847, matching three June 1847 notices (d. June 11, 1847) that duel with three September 1848 Revolutionary soldier notices (d. Aug. 11, 1848).',
          chapterNumber: 5,
          personIds: ['isaiah-warren-i', 'pheroba-warren']
        },
        {
          year: '1852',
          sortYear: 1852,
          branch: 'Powell',
          title: 'Marriage of Seymour H. Powell & Josephine Judson Rice',
          summary: 'Seymour H. Powell marries Josephine Judson Rice — daughter of Virginia-born Methodist Protestant clergyman Rev. William Rice — in Lowndes County, Alabama on August 24, 1852.',
          chapterNumber: 2,
          personIds: ['seymour-h-powell', 'josephine-judson-rice', 'rev-william-rice']
        },
        {
          year: '1857',
          sortYear: 1857,
          branch: 'Rustin / Hooker / Willett',
          title: 'Mary Elizabeth Wilkins’s Sioux City Pioneer School Tradition',
          summary: 'Mary Elizabeth Wilkins’s own recollections preserved in Prof. J. S. Shoup’s 1890–91 Woodbury County history (and the 1916 *Blue Book of Nebraska Women*) recount her Missouri River steamboat arrival (Apr. 26 vs. Apr. 27, 1857) to open Sioux City’s first school before marrying Charles B. Rustin.',
          chapterNumber: 3,
          personIds: ['mary-elizabeth-wilkins', 'charles-bradley-rustin']
        },
        {
          year: '1858–60',
          sortYear: 1858,
          branch: 'Rustin / Hooker / Willett',
          title: 'Rev. Raymond Hoyt Seeley Serves in Paris & Haverhill',
          summary: 'NYU and Union Theological Seminary alumnus Rev. Raymond Hoyt Seeley serves as chaplain of the American Chapel in Paris (Feb. 1858 – Nov. 1859) before his August 8, 1860 installation at North Church, Haverhill.',
          chapterNumber: 2,
          personIds: ['raymond-hoyt-seeley', 'frances-hooker-seeley']
        },
        {
          year: '1859',
          sortYear: 1859,
          branch: 'Bryant / McMillan',
          title: 'Wilmington Wedding of Maj. Sidney E. McMillan & Adelaide Sherwood',
          summary: 'Future 10th South Carolina Major Sidney E. McMillan marries Adelaide Sherwood in Wilmington, North Carolina on December 6, 1859, beginning her nearly seventy-four-year life in Marion.',
          chapterNumber: 5,
          personIds: ['sidney-e-mcmillan', 'adelaide-sherwood-mcmillan']
        },
        {
          year: '1863',
          sortYear: 1863,
          branch: 'Powell',
          title: 'Salem-Born Sarah (Kast) Whitman Dies in New Market, Alabama',
          summary: 'Born in Salem, Massachusetts on April 3, 1772, Sarah (Kast) Whitman dies May 6, 1863 in Madison County, Alabama at age 91, bridging New England apothecary roots to the Deep South.',
          chapterNumber: 2,
          personIds: ['sarah-kast', 'daniel-whitman', 'james-kast-whitman-sr']
        },
        {
          year: '1863–65',
          sortYear: 1864,
          branch: 'Herring / Underwood / Warren',
          title: 'Pvt. Joseph “Boon” Herring at Gettysburg, Spotsylvania & Elmira',
          summary: 'Serving in Co. F, 20th North Carolina Infantry, Joseph B. Herring survives wounds at Cold Harbor, Chancellorsville, and Gettysburg, capture near Spotsylvania (May 12, 1864), and imprisonment at Elmira until June 1865.',
          chapterNumber: 5,
          personIds: ['joseph-boon-herring']
        },
        {
          year: '1865–66',
          sortYear: 1866,
          branch: 'Bryant / McMillan',
          title: 'Maj. Sidney E. McMillan’s Amnesty Petition & Freedmen’s Board Letters',
          summary: 'After war service and wartime postmaster duties, Marion’s Sidney E. McMillan signs an August 1865 amnesty petition and May 1866 Freedmen’s Board letters alongside Reconstruction-era apprenticeship indentures.',
          chapterNumber: 5,
          personIds: ['sidney-e-mcmillan']
        },
        {
          year: '1868',
          sortYear: 1868,
          branch: 'Rustin / Hooker / Willett',
          title: 'Haverhill Marriage of George Calvin How & Frances Hooker Seeley',
          summary: 'Rev. Raymond H. Seeley officiates the October 14, 1868 Haverhill, Massachusetts wedding of his daughter Frances Hooker Seeley and forty-year shoe manufacturer George Calvin How.',
          chapterNumber: 2,
          personIds: ['george-calvin-how', 'frances-hooker-seeley', 'raymond-hoyt-seeley']
        },
        {
          year: '1875',
          sortYear: 1875,
          branch: 'Rustin / Hooker / Willett',
          title: 'Charles Bradley Rustin Serves as Nebraska State Senator',
          summary: 'Vermont-born pioneer and Omaha smelter capitalist Charles Bradley Rustin represents District 5 in the Nebraska State Senate before signing the 1880 Omaha branch-mint memorial.',
          chapterNumber: 3,
          personIds: ['charles-bradley-rustin']
        },
        {
          year: '1890',
          sortYear: 1890,
          branch: 'Powell',
          title: 'Lowndesboro Wedding of Shell Powell & Mamie Whitman',
          summary: 'Benjamin Shelley “Shell” Powell marries Mary “Mamie” Irving Whitman in Lowndes County, Alabama on December 18, 1890 (parents of future Bishop Noble Cilley Powell).',
          chapterNumber: 2,
          personIds: ['benjamin-shelley-powell', 'mary-whitman-powell']
        },
        {
          year: '1891',
          sortYear: 1891,
          branch: 'Powell',
          title: 'Birth of Noble Cilley Powell & Dr. Basil D. Spalding’s Medical Degree',
          summary: 'Noble Cilley Powell is born October 27, 1891 in Lowndesboro, Alabama, the same year Charles County native Basil Dennis Spalding earns his M.D. from the University of Maryland.',
          chapterNumber: 4,
          personIds: ['noble-cilley-powell', 'basil-d-spalding']
        },
        {
          year: '1895',
          sortYear: 1895,
          branch: 'Rustin / Hooker / Willett',
          title: 'Frederick Rustin Captains Yale’s Undefeated Big Three Baseball Nine',
          summary: 'Omaha native Frederick Rustin captains Yale University’s undefeated 4–0 Big Three championship baseball team (16–7 in recorded college games) before earning his medical degree and returning home to practice surgery.',
          chapterNumber: 3,
          personIds: ['frederick-rustin']
        },
        {
          year: '1898',
          sortYear: 1898,
          branch: 'Rustin / Hooker / Willett',
          title: 'Haverhill Wedding of Dr. Frederick Rustin & Grace Frances How',
          summary: 'The Haverhill marriage register records the June 14, 1898 wedding of Omaha physician Dr. Frederick Rustin and Grace Frances How, joining the Omaha Rustins with the New England How–Seeley–Cowles line.',
          chapterNumber: 3,
          personIds: ['frederick-rustin', 'grace-frances-how']
        },
        {
          year: '1898–1904',
          sortYear: 1899,
          branch: 'Rustin / Hooker / Willett',
          title: 'Henry B. Rustin Illuminates Three Consecutive World’s Fairs',
          summary: 'Yale-trained electrical engineer Henry B. Rustin directs electrical illumination at the 1898 Omaha Exposition, 1901 Buffalo Pan-American Exposition, and 1904 St. Louis World’s Fair.',
          chapterNumber: 3,
          personIds: ['henry-b-rustin']
        },
        {
          year: '1900',
          sortYear: 1900,
          branch: 'Rustin / Hooker / Willett',
          title: 'Charles Bradley Rustin Dies in the Nome Gold Rush',
          summary: 'After sailing north to Cape Nome, Alaska, Capt. Charles B. Rustin dies of pneumonia on July 18, 1900; three men escort his body back to Omaha for burial at Forest Lawn.',
          chapterNumber: 3,
          personIds: ['charles-bradley-rustin', 'mary-elizabeth-wilkins']
        },
        {
          year: '1905–07',
          sortYear: 1905,
          branch: 'Morris / Spalding',
          title: 'Thomas Owen Morris Sr. Serves as Mayor of Nashville',
          summary: 'Former Tennessee legislator, Board of Education president, and wholesale grocer Thomas Owen Morris Sr. takes the oath of office in October 1905 and serves as Mayor of Nashville through October 1907.',
          chapterNumber: 4,
          personIds: ['thomas-owen-morris-sr', 'mary-ann-morris']
        },
        {
          year: '1908',
          sortYear: 1908,
          branch: 'Rustin / Hooker / Willett',
          title: 'Omaha Shooting of Dr. Frederick Rustin & Acquittal of Charles Davis',
          summary: 'Dr. Frederick Rustin dies September 2, 1908 after an early-morning shooting near his Farnam Street home; following an inquest and December trial, an Omaha jury acquits Charles E. Davis on December 10.',
          chapterNumber: 3,
          personIds: ['frederick-rustin', 'grace-frances-how', 'jennette-how-rustin']
        },
        {
          year: '1910–12',
          sortYear: 1912,
          branch: 'Rustin / Hooker / Willett',
          title: 'Kentucky Court of Appeals Affirms Grace Rustin’s Accident-Insurance Verdict',
          summary: 'On December 10, 1912, the Kentucky Court of Appeals affirms widow Grace How Rustin’s November 1910 Louisville jury victory (reported at $31,200 to $38,000 across November 1910 press dispatches — itemized at $33,020 plus roughly $4,000 in interest) against four appealing accident insurers (*151 Ky. 103*).',
          chapterNumber: 3,
          personIds: ['grace-frances-how', 'frederick-rustin']
        },
        {
          year: '1911–13',
          sortYear: 1913,
          branch: 'Herring / Underwood / Warren',
          title: 'Passing of Marion Attorney F. D. Bryant & Centenarian Elizabeth Herring',
          summary: 'Forty-year Marion attorney Ferdinand Davis Bryant dies in July 1911 (age 63), and Sampson County matriarch Elizabeth Ann (McPhail) Herring dies October 15, 1913 (reported age 102; age 98 in 1910).',
          chapterNumber: 5,
          personIds: ['ferdinand-davis-bryant', 'elizabeth-ann-mcphail']
        },
        {
          year: '1920–31',
          sortYear: 1924,
          branch: 'Powell',
          title: '“Parson Powell” at UVA & Marriage to Mary Wilkins Rustin',
          summary: 'As rector of St. Paul’s Memorial Church at the University of Virginia (1920–31), Rev. Noble C. Powell wins the 1929 Sullivan Award and marries Omaha-born Mary Wilkins Rustin on Easter Monday, April 21, 1924.',
          chapterNumber: 4,
          personIds: ['noble-cilley-powell', 'mary-wilkins-rustin']
        },
        {
          year: '1929',
          sortYear: 1929,
          branch: 'Bryant / McMillan',
          title: 'Carolina Marriages of Frederic Bryant Jr. & Odie Boone Herring',
          summary: 'Frederic Morse Bryant Jr. marries Martha Inez Wooten in Kershaw County, South Carolina on November 9, 1929; the same year, Sampson County’s Odie Boone Herring marries Mary Pride Harris.',
          chapterNumber: 6,
          personIds: ['fred-bryant-jr', 'martha-wooten-bryant', 'odie-boone-herring', 'mary-pride-harris-herring']
        },
        {
          year: '1930',
          sortYear: 1930,
          branch: 'Morris / Spalding',
          title: 'Birth of Philip Noble Powell & Richmond Wedding of Owen Morris and Priscilla Spalding',
          summary: 'Philip Noble Powell is born in Charlottesville in January 1930; five months later, on June 7, wholesale roofing district manager Owen Morris marries Priscilla Moore Spalding in Richmond, Virginia.',
          chapterNumber: 4,
          personIds: ['philip-noble-powell', 'owen-morris-sr', 'priscilla-spalding-morris']
        },
        {
          year: '1933–35',
          sortYear: 1933,
          branch: 'Bryant / McMillan',
          title: 'Passing of Adelaide McMillan (93) & Roseboro’s Troy Isaiah Herring',
          summary: 'Adelaide Sherwood McMillan dies August 18, 1933 as Marion’s oldest citizen, two years before Roseboro lumberman and banker Troy Isaiah Herring dies in October 1935.',
          chapterNumber: 5,
          personIds: ['adelaide-sherwood-mcmillan', 'troy-isaiah-herring']
        },
        {
          year: '1937–43',
          sortYear: 1941,
          branch: 'Powell',
          title: 'Dean of Washington National Cathedral & 9th Bishop of Maryland',
          summary: 'Noble Cilley Powell serves as Dean of Washington National Cathedral (1937–41), is consecrated Bishop Coadjutor at Emmanuel Church on October 17, 1941, and becomes 9th Bishop of Maryland in 1943 (serving to 1963).',
          chapterNumber: 4,
          personIds: ['noble-cilley-powell', 'mary-wilkins-rustin']
        },
        {
          year: '1943–45',
          sortYear: 1943,
          branch: 'Bryant / McMillan',
          title: 'Frederic M. Bryant Jr. Serves as Chief Test Pilot in Omaha',
          summary: 'Assigned to the Glenn L. Martin bomber plant in Omaha, Frederic Morse Bryant Jr. serves as flight operations manager and chief test pilot — flight-testing bombers including the *Enola Gay*.',
          chapterNumber: 6,
          personIds: ['fred-bryant-jr']
        },
        {
          year: '1944',
          sortYear: 1944,
          branch: 'Bryant / McMillan',
          title: 'Capt. Ralph Sherwood Bryant Lost Leading the 96th Combat Bomb Wing Over Berlin',
          summary: 'Wofford alumnus and poet Capt. Ralph Sherwood Bryant (786th Bomb Squadron) is killed in action April 29, 1944 after flying as command pilot of Pathfinder B-24H 41-28784 leading the 96th Combat Bomb Wing over Berlin and ditching in the North Sea about thirty miles off the English coast, earning a posthumous Silver Star.',
          chapterNumber: 6,
          personIds: ['ralph-sherwood-bryant']
        },
        {
          year: '1945',
          sortYear: 1945,
          branch: 'Herring / Underwood / Warren',
          title: 'Lt.(jg) Rufus Geddie Herring Earns the Medal of Honor Off Iwo Jima',
          summary: 'Commanding rocket gunboat USS *LCI(G)-449* off Iwo Jima on February 17, 1945 despite severe wounds, Roseboro’s Rufus Geddie Herring (Odie Boone Herring’s second cousin) becomes North Carolina’s only surviving WWII Naval Medal of Honor recipient (one of two WWII U.S. Navy recipients from the state, and Sampson County’s only recipient).',
          chapterNumber: 6,
          personIds: ['rufus-geddie-herring']
        },
        {
          year: '1954',
          sortYear: 1954,
          branch: 'Morris / Spalding',
          title: 'Richmond Wedding of Philip Powell & Margie Morris; Bishop Powell’s Desegregation Appeal',
          summary: 'Bishop Noble C. Powell officiates son Philip’s August 28 wedding to Margaret Glenn “Margie” Morris at St. James’s in Richmond; weeks later, his October *Baltimore Sun* appeal urges peaceful school desegregation.',
          chapterNumber: 4,
          personIds: ['philip-noble-powell', 'margie-morris-powell', 'noble-cilley-powell']
        },
        {
          year: '1955',
          sortYear: 1955,
          branch: 'Bryant / McMillan',
          title: 'Towson Classmates Fred Bryant III & Mary Herring Engaged',
          summary: 'On July 17, 1955, *The Baltimore Sun* announces the engagement of Towson High School ’51 classmates Mary Herring (Phi Beta Kappa, Woman’s College of UNC) and Frederic Morse Bryant III (Washington and Lee; University of Maryland).',
          chapterNumber: 6,
          personIds: ['fred-bryant-iii', 'mary-herring-bryant']
        },
        {
          year: '1963',
          sortYear: 1963,
          branch: 'Powell',
          title: 'Young Margaret Powell Photographed Hugging “Lambchop”',
          summary: 'Photographer Richard Stacks captures young Margaret Powell of Towson hugging a woolly sheep named Lambchop for *The Baltimore Sun*’s Easter Sunday feature on April 14, 1963.',
          chapterNumber: 7,
          personIds: ['margaret-powell-bryant']
        },
        {
          year: '1967–69',
          sortYear: 1967,
          branch: 'Powell',
          title: 'Dr. Thomas Hooker Powell Serves Volunteer Orthopedic Tours in Vietnam',
          summary: 'Johns Hopkins–trained orthopedic surgeon Dr. Thomas Hooker Powell completes two volunteer tours in South Vietnam under the AMA Volunteer Physicians for Viet Nam program, honored by MedChi in April 1969.',
          chapterNumber: 4,
          personIds: ['thomas-hooker-powell']
        },
        {
          year: '1970s–2010s',
          sortYear: 1975,
          branch: 'Morris / Spalding',
          title: 'Margie Morris Powell’s Fifty Years with the Maryland House & Garden Pilgrimage',
          summary: 'From chairing the Ruxton & Lake Roland tour (1975) and serving on the central committee (1979) through decades as executive secretary and Executive Director, Margie Powell guides Maryland’s historic house and garden preservation tours for half a century.',
          chapterNumber: 4,
          personIds: ['margie-morris-powell']
        },
        {
          year: '1985',
          sortYear: 1985,
          branch: 'Powell–Bryant',
          title: 'Bryant–Powell Wedding at Church of the Good Shepherd in Ruxton',
          summary: '*The Baltimore Sun* (July 14 & Oct. 20, 1985) records the engagement and Good Shepherd marriage of Margaret Cannon Rustin Powell and Frederic Morse “Ric” Bryant IV, uniting both multi-century family trees.',
          chapterNumber: 7,
          personIds: ['margaret-powell-bryant', 'ric-bryant', 'molly-powell-finney', 'missy-powell-adams']
        },
        {
          year: '1989',
          sortYear: 1989,
          branch: 'Herring / Underwood / Warren',
          title: 'Deacon Dr. Alan M. Rose’s Prison Ministry to Kirk Bloodsworth',
          summary: 'Following Naval Academy and Frostburg State professorships, Deacon Al Rose ministers at the Maryland State Penitentiary to former death-row inmate Kirk Bloodsworth and arranges for Bishop John Ricard to receive him into the Catholic Church four years before his 1993 DNA exoneration.',
          chapterNumber: 6,
          personIds: ['alan-m-rose', 'abbie-herring-rose']
        },
        {
          year: 'c. 2000',
          sortYear: 2000,
          branch: 'Powell–Bryant',
          title: '3 Blessings Christmas Tree Farm in White Hall, Maryland',
          summary: 'Ric and Margaret Bryant establish and co-host the 100-acre Canaan and Concolor fir farm in White Hall (approximate founding date), named “3 Blessings” for children Carter, Rustin, and Freddy.',
          chapterNumber: 7,
          personIds: ['ric-bryant', 'margaret-powell-bryant', 'caroline-bryant', 'rustin-bryant', 'jack-bryant']
        },
        {
          year: 'c. 2008',
          sortYear: 2008,
          branch: 'Powell',
          title: 'Priscilla “Missy” (Powell) Adams Co-Founds Themis Bar Review',
          summary: 'Building on years in education and legal test preparation, Sweet Briar alumna Missy Powell Adams co-founds Themis Bar Review, transforming online bar-exam preparation nationwide (approximate date; founding records await archival copies).',
          chapterNumber: 7,
          personIds: ['missy-powell-adams']
        },
        {
          year: '2010–15',
          sortYear: 2010,
          branch: 'Powell–Bryant',
          title: 'Rustin Bryant’s Lacrosse Honors & Carter Bryant’s 2015 Wedding',
          summary: 'Hereford senior Rustin Bryant wins 2010 *Baltimore Sun* All-Metro Boys Lacrosse Player of the Year before playing thirty-seven games for Maryland (’14); on September 12, 2015, sister Caroline “Carter” Bryant marries Samuel Lang.',
          chapterNumber: 7,
          personIds: ['rustin-bryant', 'caroline-bryant']
        },
        {
          year: '2026',
          sortYear: 2026,
          branch: 'Powell–Bryant',
          title: 'Remembering Missy & Margie; Three Blessings Featured in American Farmhouse Style',
          summary: 'The family mourns Priscilla “Missy” (Powell) Adams (Apr. 17) and Margaret Glenn “Margie” (Morris) Powell (Oct. 16); on October 20, *American Farmhouse Style* features Carter Bryant’s kitchen and room redesign at 3 Blessings (following the magazine’s June/July 2025 cover issue).',
          chapterNumber: 7,
          personIds: ['missy-powell-adams', 'margie-morris-powell', 'caroline-bryant', 'margaret-powell-bryant', 'ric-bryant']
        }
      ]
    },

    cast: {
      heading: 'Cast of Characters',
      subtitle: 'All 127 Relatives in the Bryant & Powell Story',
      intro: 'Every documented person from both canonical family trees — 70 from the Powell–Rustin–Morris lines and 57 from the Bryant–McMillan–Herring lines — indexed by branch, exact relationship to Margaret or Ric, archival status, and chapter.',
      people: [
        // ==================== CHAPTER 1 (22) ====================
        {
          id: 'rev-thomas-hooker',
          name: 'Rev. Thomas Hooker',
          dates: 'July 5, 1586 – July 7, 1647',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '9× Great-Grandfather of Margaret (via candidate colonial links)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Puritan theologian who co-founded Hartford (1636), preached the May 1638 “free consent of the people” sermon, and proved son Rev. Samuel Hooker in his 1647 will.'
        },
        {
          id: 'capt-thomas-willett',
          name: 'Capt. Thomas Willett',
          dates: 'c. 1605/10 – Aug. 3/4, 1674',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '9× Great-Grandfather of Margaret (via candidate colonial links)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Dutch-speaking Plymouth magistrate, Swansea founder, and First English Mayor of New York City (1665 & 1667); married Mary Browne at Plymouth in 1636.'
        },
        {
          id: 'mary-browne',
          name: 'Mary (Browne) Willett',
          dates: 'c. 1612 – Jan. 8, 1669',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '9× Great-Grandmother of Margaret (via candidate colonial links)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Proved daughter of Plymouth Assistant John Browne Sr. (1662 will codicil witnessed by Roger Williams) and wife of Capt. Thomas Willett from July 6, 1636.'
        },
        {
          id: 'rev-samuel-hooker',
          name: 'Rev. Samuel Hooker',
          dates: '1633/35 – Nov. 5/6, 1697',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '8× Great-Grandfather of Margaret (via candidate colonial links)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Proved son of Rev. Thomas Hooker, Harvard Class of 1653 Fellow, Plymouth bridegroom of Mary Willett (1658), and Farmington’s minister for thirty-six years.'
        },
        {
          id: 'mary-willett',
          name: 'Mary (Willett) Hooker',
          dates: '1637 – June 24, 1712',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '8× Great-Grandmother of Margaret (via candidate colonial links)',
          chapterNumber: 1,
          status: 'conflict',
          blurb: 'Married Rev. Samuel Hooker at Plymouth in 1658; her original 1712 East Norwalk slate gave age 77 (conflicting with age 74 for a 1637 birth) as Mrs. Mary Buckingham.'
        },
        {
          id: 'hon-john-hooker',
          name: 'Hon. John Hooker, Esq.',
          dates: 'Feb. 10/20, 1664/65 – 1745/46',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '7× Great-Grandfather of Margaret (via candidate colonial links)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Six-session Speaker of the Connecticut House (1713–20), Colonial Assistant, and Assistant Judge of the Connecticut Superior Court from May 1723 through 1731.'
        },
        {
          id: 'abigail-stanley',
          name: 'Abigail (Stanley) Hooker',
          dates: '1669 – 1743',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '7× Great-Grandmother of Margaret (via candidate colonial links)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Proved daughter of Farmington’s Capt. John Stanly (1705 will, proved Feb. 3, 1706/07) and wife of Hon. John Hooker, preserving her autograph witness signature in a 1724 Hartford probate file.'
        },
        {
          id: 'roger-hooker',
          name: 'Roger Hooker',
          dates: '1710 – by Dec. 15, 1774',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '6× Great-Grandfather of Margaret (via candidate link to Timothy Cowles)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Farmington grand juror and gristmill owner whose October 25, 1773 will (proved Dec. 15, 1774) directly establishes paternity of daughter Lucina Hooker.'
        },
        {
          id: 'anna-kellogg',
          name: 'Anna (Kellogg) Hooker',
          dates: '1720 – 1797',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '6× Great-Grandmother of Margaret (proposed)',
          chapterNumber: 1,
          status: 'strong-lead',
          blurb: 'Named “my well beloved Wife Anne Hooker” in Roger Hooker’s 1773 Farmington will; Wethersfield church transcripts record Roger marrying Anne Kellogg in July 1747.'
        },
        {
          id: 'deacon-john-whitman-1602',
          name: 'Deacon John Whitman',
          dates: 'c. 1602 – Nov. 13, 1692',
          branch: 'Powell',
          side: 'margaret',
          relationship: '7× Great-Grandfather of Margaret (proposed)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Weymouth, Massachusetts militia ensign (1645–1680/81), small-causes commissioner, and Suffolk landowner; proposed patriarch of the Whitman line.'
        },
        {
          id: 'zachariah-whitman-1644',
          name: 'Rev. Zachariah Whitman',
          dates: '1644 – Nov. 5, 1726',
          branch: 'Powell',
          side: 'margaret',
          relationship: '6× Great-Grandfather of Margaret (proposed)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Harvard College Class of 1668 graduate who signed a 1670 marriage contract with Sarah Alcock and served fifty-six years as minister of Hull, Massachusetts.'
        },
        {
          id: 'sarah-alcock',
          name: 'Sarah (Alcock) Whitman',
          dates: 'bapt. May 26, 1650 – 1715',
          branch: 'Powell',
          side: 'margaret',
          relationship: '6× Great-Grandmother of Margaret (proposed)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Daughter of Roxbury physician Dr. John Alcock baptized May 26, 1650 O.S. and proved wife of Hull minister Rev. Zachariah Whitman in 1670–73 Suffolk Deeds.'
        },
        {
          id: 'deacon-john-whitman-1688',
          name: 'Deacon John Whitman',
          dates: '1688 – Aug. 3, 1772',
          branch: 'Powell',
          side: 'margaret',
          relationship: '5× Great-Grandfather of Margaret (via candidate Whitman links)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Hull-born Stow magistrate and deacon whose 1767/72 Middlesex will proves son Zechariah and directs that his enslaved servant Boston be freed after his death.'
        },
        {
          id: 'margaret-clark',
          name: 'Margaret (Clark) Whitman',
          dates: '1687/c. 1692 – Oct. 16, 1758',
          branch: 'Powell',
          side: 'margaret',
          relationship: '5× Great-Grandmother of Margaret (proposed)',
          chapterNumber: 1,
          status: 'conflict',
          blurb: 'Married John Whitman of Stow in 1718/19 as “Mrs. Margeret Damon”; Stow epitaph calls her daughter of Rev. Thomas Clark (66th year), conflicting by five years with a 1687 Chelmsford birth.'
        },
        {
          id: 'zachariah-whitman-ii',
          name: 'Pvt. Zachariah Whitman II',
          dates: 'Nov. 18, 1722 – 1793',
          branch: 'Powell',
          side: 'margaret',
          relationship: '4× Great-Grandfather of Margaret (via candidate link to Daniel)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Stow-born proved son of Deacon John Whitman (1767 will) listed on Capt. Benjamin Munroe’s c. 1776 Middlesex Revolutionary alarm list (ages 50–60).'
        },
        {
          id: 'elizabeth-gates',
          name: 'Elizabeth (Gates) Whitman',
          dates: '1724 – 1791',
          branch: 'Powell',
          side: 'margaret',
          relationship: '4× Great-Grandmother of Margaret (proposed)',
          chapterNumber: 1,
          status: 'strong-lead',
          blurb: 'Published Stow marriage intention with Zechariah Whitman on February 14, 1746/47 and named mother of Stow-born Daniel Whitman (March 7, 1765).'
        },
        {
          id: 'philip-godfrid-kast',
          name: 'Dr. Philip Godfrid Kast',
          dates: 'c. 1739 – 1781',
          branch: 'Powell',
          side: 'margaret',
          relationship: '4× Great-Grandfather of Margaret (via candidate link to Sarah)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Salem colonial apothecary “At the Sign of the Lion & Mortar” (1761–75, famed 1774 trade card) who relocated to Londonderry, New Hampshire (1781 insolvent estate).'
        },
        {
          id: 'sarah-mchard',
          name: 'Sarah (McHard) Kast',
          dates: 'c. 1738 – May 17, 1835',
          branch: 'Powell',
          side: 'margaret',
          relationship: '4× Great-Grandmother of Margaret (via candidate link to Sarah)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Widow of Dr. Philip Godfrid Kast who administered his 1781 Londonderry estate with Haverhill merchant James McHard as co-surety and died in Hopkinton, NH in her 98th year.'
        },
        {
          id: 'isaac-cowles',
          name: 'Lt. Col. Isaac Cowles',
          dates: 'July 31, 1756 – June 5, 1837',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '5× Great-Grandfather of Margaret (via candidate link to Timothy)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Revolutionary War Saratoga veteran (pension S.16089), postwar Lt. Col. Comdt. of Connecticut’s 15th Regiment (1796), and fiery 1835 letter-writer to Secretary of War Lewis Cass.'
        },
        {
          id: 'lucina-hooker',
          name: 'Lucina (Hooker) Cowles',
          dates: 'bapt. Mar. 19, 1758 – Apr. 5, 1817',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '5× Great-Grandmother of Margaret (via candidate link to Timothy)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Proved daughter of Roger Hooker in both her March 19, 1758 Farmington baptism and his 1773 will, and Farmington wife of Lt. Col. Isaac Cowles.'
        },
        {
          id: 'isaac-dickerman',
          name: 'Lt. Isaac Dickerman',
          dates: '1740 – 1801',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '5× Great-Grandfather of Margaret (via candidate link to Simeon)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Married Cibel Sperry at North Haven (Aug. 21, 1765), served as Hamden selectman (1786–99), and is documented in 1776 Wadsworth’s Brigade Revolutionary service across NARA M881 cards and secondary Connecticut rolls.'
        },
        {
          id: 'sybil-sperry',
          name: 'Sybil (Sperry) Dickerman',
          dates: '1744 – 1822',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '5× Great-Grandmother of Margaret (via candidate link to Simeon)',
          chapterNumber: 1,
          status: 'verified',
          blurb: 'Recorded marrying Isaac Dickerman as “Cibel Sperry, M. C.” at North Haven Congregational Church in 1765 and named mother of their later New Haven children.'
        },

        // ==================== CHAPTER 2 (22) ====================
        {
          id: 'timothy-cowles',
          name: 'Maj. Timothy Cowles',
          dates: 'Apr. 24, 1784 – Apr. 26, 1858',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '4× Great-Grandfather of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Connecticut militia officer (1811–18; Major, 1815–18), builder of Farmington’s 1815 Cowles House (associated with the 1841 *Amistad* shelter tradition), and proved father of Catharine Seeley.'
        },
        {
          id: 'catherine-deming',
          name: 'Catherine (Deming) Cowles',
          dates: 'Feb. 5, 1787 – Oct. 30, 1859',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '4× Great-Grandmother of Margaret (candidate link to Catharine)',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Wife and widow of Maj. Timothy Cowles in Farmington (1850 census and 1859 *Hartford Courant* notice) linked by tradition to the 1841 *Amistad* refuge.'
        },
        {
          id: 'raymond-hoyt-seeley',
          name: 'Rev. Raymond Hoyt Seeley, D.D.',
          dates: 'Feb. 19, 1812 – Sept. 7, 1885',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '3× Great-Grandfather of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'NYU (1839, D.D. 1864) and Union Theological Seminary minister who led the American Chapel in Paris (1858–59) and pastored North Congregational Church in Haverhill (1860–85).'
        },
        {
          id: 'catharine-lucina-cowles',
          name: 'Catharine Lucina (Cowles) Seeley',
          dates: 'Mar. 21, 1817 – May 19, 1854',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '3× Great-Grandmother of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Proved daughter of Maj. Timothy Cowles and mother of Frances Hooker Seeley; died in childbirth in Springfield, Massachusetts at age 37.'
        },
        {
          id: 'george-calvin-how',
          name: 'George Calvin How',
          dates: 'July 13, 1846 – Dec. 14, 1912',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '2× Great-Grandfather of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Forty-year Haverhill, Massachusetts shoe manufacturer, North Congregational Church clerk, and Haverhill Public Library life trustee.'
        },
        {
          id: 'frances-hooker-seeley',
          name: 'Frances Hooker (Seeley) How',
          dates: 'Aug. 31, 1846 – Jan. 1, 1913',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '2× Great-Grandmother of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Daughter of Rev. Raymond H. Seeley and Catharine L. Cowles who married George Calvin How in Haverhill in 1868 and died eighteen days after him in 1913.'
        },
        {
          id: 'simeon-dickerman',
          name: 'Simeon Dickerman',
          dates: 'July 20, 1766 – Sept. 27, 1841',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '4× Great-Grandfather of Margaret (proposed)',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Born in New Haven to Isaac Dickerman, enumerated in Mount Holly, Vermont across four censuses (1810–40), and died of typhus fever in Norton, Ohio in 1841.'
        },
        {
          id: 'james-rustin',
          name: 'James Rustin',
          dates: '1783 – June 17, 1848',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '3× Great-Grandfather of Margaret (candidate link to Charles)',
          chapterNumber: 2,
          status: 'strong-lead',
          blurb: 'Wallingford, Vermont hatter and 1820 Aqueduct Society incorporator whose 1848–49 Rutland probate orders list Charles B. and Gilbert Rustin as fifth-share heirs.'
        },
        {
          id: 'sarah-louise-dickerman',
          name: 'Sarah Louise (Dickerman) Rustin',
          dates: 'Dec. 3, 1801 – Mar. 9, 1890',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '3× Great-Grandmother of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Vermont-born guardian of Charles B. Rustin (1849) who moved west to Sioux City and Omaha, dying at age 88 at her son’s Harney Street home.'
        },
        {
          id: 'seymour-powell-sr',
          name: 'Seymour Powell Sr.',
          dates: 'c. 1748 – by June 15, 1818',
          branch: 'Powell',
          side: 'margaret',
          relationship: '4× Great-Grandfather of Margaret (proposed)',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Oglethorpe County, Georgia planter whose May 1816 will (proved June 1818) names son Seymour Powell alongside enslaved laborers and a 300-acre home tract.'
        },
        {
          id: 'seymour-powell-jr',
          name: 'Seymour Powell Jr.',
          dates: 'fl. 1814 – d. before 1845',
          branch: 'Powell',
          side: 'margaret',
          relationship: '3× Great-Grandfather of Margaret (proposed)',
          chapterNumber: 2,
          status: 'conflict',
          blurb: 'Columbia County, Georgia groom of Martha U. Cowling (Oct. 4, 1814) who served as Lowndes County Circuit Clerk (1830) and Hayneville commissioner (1831).'
        },
        {
          id: 'martha-ursula-cowling',
          name: 'Martha Ursula (Cowling) Powell',
          dates: 'fl. 1814–1838',
          branch: 'Powell',
          side: 'margaret',
          relationship: '3× Great-Grandmother of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Married Seymour Powell in Georgia in 1814; her father Slaughter Cowling’s 1837/38 Lowndes will proves her maternity of seven children headed by Seymour H. Powell.'
        },
        {
          id: 'seymour-h-powell',
          name: 'Seymour H. Powell',
          dates: 'Jan. 20, 1817 – Mar. 16, 1902',
          branch: 'Powell',
          side: 'margaret',
          relationship: '2× Great-Grandfather of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Georgia-born Lowndesboro, Alabama planter for eighty-three years (from 1819), co-executor of Slaughter Cowling’s 1837 will, and husband of Josephine Rice.'
        },
        {
          id: 'rev-william-rice',
          name: 'Rev. William Rice',
          dates: 'c. 1787 – after 1860',
          branch: 'Powell',
          side: 'margaret',
          relationship: '3× Great-Grandfather of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Virginia-born Methodist Protestant minister (correcting older Baptist mislabels) documented in Lowndes County, Alabama (1831–50) and Escambia County, Florida (1860).'
        },
        {
          id: 'charlotte-huddleston-rice',
          name: 'Charlotte (Huddleston) Rice',
          dates: 'c. 1793 – 1850s',
          branch: 'Powell',
          side: 'margaret',
          relationship: '3× Great-Grandmother of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Georgia-born first wife of Methodist Protestant clergyman Rev. William Rice, enumerated in 1850 Lowndes County with daughter Josephine J. Rice.'
        },
        {
          id: 'josephine-judson-rice',
          name: 'Josephine Judson (Rice) Powell',
          dates: 'June 1833 – Jan. 3, 1909',
          branch: 'Powell',
          side: 'margaret',
          relationship: '2× Great-Grandmother of Margaret',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Daughter of Rev. William and Charlotte Rice who married Seymour H. Powell in Lowndes County in August 1852 and raised seven surviving children.'
        },
        {
          id: 'daniel-whitman',
          name: 'Daniel Whitman',
          dates: 'Mar. 7, 1765 – Sept. 13, 1834',
          branch: 'Powell',
          side: 'margaret',
          relationship: '3× Great-Grandfather of Margaret (proposed)',
          chapterNumber: 2,
          status: 'conflict',
          blurb: 'Stow-born Daniel Whitman (1765) and “Capt. Daniel Whitman” (d. 1834, Bedford Co., TN) carry an unresolved identity conflict with a 1750 Boston-born Daniel in an 1880 Henniker history.'
        },
        {
          id: 'sarah-kast',
          name: 'Sarah (Kast) Whitman',
          dates: 'Apr. 3, 1772 – May 6, 1863',
          branch: 'Powell',
          side: 'margaret',
          relationship: '3× Great-Grandmother of Margaret (proposed)',
          chapterNumber: 2,
          status: 'verified',
          blurb: 'Born in Salem, Massachusetts (Apr. 3, 1772) and buried in New Market, Alabama (May 6, 1863, age 91), carrying the Kast line from New England to northern Alabama.'
        },
        {
          id: 'james-kast-whitman-sr',
          name: 'James Kast Whitman Sr.',
          dates: 'Dec. 13, 1813 – Mar. 23, 1880',
          branch: 'Powell',
          side: 'margaret',
          relationship: '2× Great-Grandfather of Margaret (proposed)',
          chapterNumber: 2,
          status: 'strong-lead',
          blurb: 'Virginia-born Lowndesboro merchant and justice of the peace (1840–70 censuses and 1864–65 Alabama autographs); proposed father of Mamie Whitman Powell.'
        },
        {
          id: 'mary-brown-mccall',
          name: 'Mary Brown (McCall) Whitman',
          dates: 'Jan. 15, 1818 – Mar. 15, 1874',
          branch: 'Powell',
          side: 'margaret',
          relationship: '2× Great-Grandmother of Margaret (proposed)',
          chapterNumber: 2,
          status: 'strong-lead',
          blurb: 'South Carolina–born wife of Lowndesboro merchant James Kast Whitman Sr. across the 1850–70 censuses; secondary sources identify her as Camden-born Mary Brown McCall.'
        },
        {
          id: 'benjamin-shelley-powell',
          name: 'Benjamin Shelley “Shell” Powell',
          dates: 'Nov. 1, 1859 – Oct. 3, 1928',
          branch: 'Powell',
          side: 'margaret',
          relationship: 'Paternal Great-Grandfather of Margaret',
          chapterNumber: 2,
          status: 'strong-lead',
          blurb: 'Triangulated son of Seymour H. and Josephine Powell in Lowndesboro who married Mamie Whitman in December 1890 and fathered Bishop Noble Cilley Powell.'
        },
        {
          id: 'mary-whitman-powell',
          name: 'Mary “Mamie” Irving (Whitman) Powell',
          dates: 'Dec. 23, 1857 – Apr. 19, 1942',
          branch: 'Powell',
          side: 'margaret',
          relationship: 'Paternal Great-Grandmother of Margaret',
          chapterNumber: 2,
          status: 'strong-lead',
          blurb: 'Lowndesboro bride of Shell Powell (1890; middle name printed “Irvin” in 1889) who traveled north at age 83 (printed as 85 in *The Baltimore Sun*) to sit in the front pew at son Noble’s 1941 Baltimore consecration.'
        },

        // ==================== CHAPTER 3 (6) ====================
        {
          id: 'charles-bradley-rustin',
          name: 'Charles Bradley Rustin',
          dates: 'Mar. 29, 1836 – July 18, 1900',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '2× Great-Grandfather of Margaret',
          chapterNumber: 3,
          status: 'verified',
          blurb: 'Vermont-born Sioux City pioneer, 1875 Nebraska State Senator, and Omaha smelter capitalist who died of pneumonia in the Cape Nome, Alaska Gold Rush.'
        },
        {
          id: 'mary-elizabeth-wilkins',
          name: 'Mary Elizabeth (Wilkins) Rustin',
          dates: 'Feb. 4, 1835/36 – Aug. 3, 1922',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: '2× Great-Grandmother of Margaret',
          chapterNumber: 3,
          status: 'conflict',
          blurb: 'Ohio-born Omaha matriarch whose own recollections in Shoup’s 1890–91 Woodbury County history (and the 1916 *Blue Book*) recount opening Sioux City’s first school in 1857 (arriving Apr. 26 vs. Apr. 27); censuses favor an 1836 birth year over 1835.'
        },
        {
          id: 'henry-b-rustin',
          name: 'Henry B. Rustin',
          dates: 'Sept. 4, 1865 – Feb. 27, 1906',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: 'Great-Great-Uncle of Margaret',
          chapterNumber: 3,
          status: 'verified',
          blurb: 'Andover and Yale electrical engineer who electrified Portland streetcars and directed the illumination of the 1898 Omaha, 1901 Buffalo, and 1904 St. Louis World’s Fairs.'
        },
        {
          id: 'frederick-rustin',
          name: 'Dr. Frederick Rustin, M.D.',
          dates: 'Jan. 22, 1870 – Sept. 2, 1908',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: 'Paternal Great-Grandfather of Margaret',
          chapterNumber: 3,
          status: 'verified',
          blurb: 'Captain of Yale’s undefeated 4–0 Big Three championship 1895 baseball nine and Omaha surgeon who married Grace How in 1898 and died after a September 2, 1908 Farnam Street shooting.'
        },
        {
          id: 'grace-frances-how',
          name: 'Grace Frances (How) Rustin',
          dates: 'July 18, 1871 – Jan. 12, 1943',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: 'Paternal Great-Grandmother of Margaret',
          chapterNumber: 3,
          status: 'verified',
          blurb: 'Haverhill-born widow of Dr. Frederick Rustin who won a 1910 Louisville accident-insurance verdict (reported at $31,200–$38,000; affirmed against four appealing insurers in 1912, *151 Ky. 103*) and later made her home at Pentucket in Charlottesville.'
        },
        {
          id: 'jennette-how-rustin',
          name: 'Jennette How Rustin',
          dates: 'Aug. 9, 1899 – Feb. 7, 1985',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: 'Great-Aunt of Margaret',
          chapterNumber: 3,
          status: 'verified',
          blurb: 'Older sister of Mary Wilkins (Rustin) Powell who served as St. Paul’s Charlottesville parish secretary, Albemarle Garden Club president, and Garden Club of Virginia daffodil leader.'
        },

        // ==================== CHAPTER 4 (16) ====================
        {
          id: 'noble-cilley-powell',
          name: 'The Rt. Rev. Noble Cilley Powell',
          dates: 'Oct. 27, 1891 – Nov. 28, 1968',
          branch: 'Powell',
          side: 'margaret',
          relationship: 'Paternal Grandfather of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Beloved UVA “Parson Powell,” Rector of Emmanuel Church Baltimore, Dean of Washington National Cathedral (1937–41), and 9th Episcopal Bishop of Maryland (1943–63).'
        },
        {
          id: 'mary-wilkins-rustin',
          name: 'Mary Wilkins (Rustin) Powell',
          dates: 'Mar. 6, 1901 – May 28, 1974',
          branch: 'Rustin / Hooker / Willett',
          side: 'margaret',
          relationship: 'Paternal Grandmother of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Omaha-born daughter of Dr. Frederick and Grace Rustin who married Noble Cilley Powell in Charlottesville in 1924 and stood beside him across Washington and Baltimore.'
        },
        {
          id: 'thomas-owen-morris-sr',
          name: 'Thomas Owen Morris Sr.',
          dates: 'Aug. 2, 1845 – Nov. 8, 1924',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: '2× Great-Grandfather of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Mayor of Nashville (1905–1907), Tennessee legislator (1889–90), Board of Education president, wholesale grocer, and fifty-seven-year Mason.'
        },
        {
          id: 'mary-ann-morris',
          name: 'Mary Ann “Mary” (Snow) Morris',
          dates: 'Feb. 5, 1847 – Mar. 28, 1934',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: '2× Great-Grandmother of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Lifelong Nashville resident and Hillsboro Presbyterian member who married Mayor Thomas Owen Morris Sr. and lived to age 87 at 605 Demonbreun Street.'
        },
        {
          id: 'thomas-owen-morris-jr',
          name: 'Thomas Owen Morris Jr.',
          dates: 'Aug. 2, 1871 – Oct. 10, 1930',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: 'Maternal Great-Grandfather of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Nashville merchandise and fruit broker who married Addie Martin Glenn in 1901 and raised sons Glenn and Owen in Nashville after her early death.'
        },
        {
          id: 'addie-glenn-morris',
          name: 'Addie Martin (Glenn) Morris',
          dates: 'd. Jan. 9, 1910',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: 'Maternal Great-Grandmother of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Daughter of John L. Glenn of Nashville who married Thomas Owen Morris Jr. in May 1901 and died of pneumonia in January 1910 leaving two young sons.'
        },
        {
          id: 'basil-d-spalding',
          name: 'Dr. Basil Dennis Spalding, M.D.',
          dates: 'Aug. 23, 1863 – Feb. 17, 1934',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: 'Maternal Great-Grandfather of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Charles County, Maryland native and University of Maryland M.D. (1891) who practiced eye, ear, nose, and throat medicine in Richmond and Harford County.'
        },
        {
          id: 'margaret-cannon-spalding',
          name: 'Margaret (Cannon) Spalding',
          dates: 'c. 1878 – Oct. 9, 1943',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: 'Maternal Great-Grandmother of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Richmond Woman’s Club member, St. James’s Episcopal communicant, and wife of Dr. Basil D. Spalding whose name Margaret (Powell) Bryant carries.'
        },
        {
          id: 'owen-morris-sr',
          name: 'Owen Morris (Sr.)',
          dates: 'May 19, 1904 – Jan. 27, 1960',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: 'Maternal Grandfather of Margaret',
          chapterNumber: 4,
          status: 'strong-lead',
          blurb: 'Nashville-born civil engineer and Owens-Corning Fiberglas district manager in Atlanta and Richmond who married Priscilla Moore Spalding in June 1930.'
        },
        {
          id: 'priscilla-spalding-morris',
          name: 'Priscilla Moore (Spalding) Morris',
          dates: 'Oct. 16, 1906 – Dec. 14, 1978',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: 'Maternal Grandmother of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Richmond-born daughter of Dr. Basil and Margaret Cannon Spalding who raised Margie, Owen Jr., and Kathy with husband Owen Morris Sr. in Richmond.'
        },
        {
          id: 'philip-noble-powell',
          name: 'Philip Noble Powell (Sr.)',
          dates: 'Jan. 12, 1930 – Sept. 29, 2018',
          branch: 'Powell',
          side: 'margaret',
          relationship: 'Father of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Andover ’48, UVA ’52, and Johns Hopkins ’60 mechanical engineer (Walter Rankin & Co.) who shared a sixty-four-year marriage with Margie Morris raising four children in Ruxton.'
        },
        {
          id: 'thomas-hooker-powell',
          name: 'Dr. Thomas Hooker Powell, M.D.',
          dates: 'Living',
          branch: 'Powell',
          side: 'margaret',
          relationship: 'Paternal Uncle of Margaret',
          chapterNumber: 4,
          status: 'strong-lead',
          blurb: 'Princeton ’54 and Johns Hopkins M.D. ’62 orthopedic surgeon who served two volunteer tours in South Vietnam under the AMA Volunteer Physicians for Viet Nam program (1967–69).'
        },
        {
          id: 'margie-morris-powell',
          name: 'Margaret Glenn “Margie” (Morris) Powell',
          dates: 'Oct. 3, 1931 – Oct. 16, 2026',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: 'Mother of Margaret',
          chapterNumber: 4,
          status: 'strong-lead',
          blurb: 'Richmond-born Sweet Briar Class of ’54 alumna, Hardy Garden Club gardener, and fifty-year leader (including Executive Director) of the Maryland House and Garden Pilgrimage.'
        },
        {
          id: 'owen-morris-jr',
          name: 'Owen Morris Jr.',
          dates: 'c. 1935–36 – Nov. 20, 2011',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: 'Maternal Uncle of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'U.S. Army veteran, St. James’s vestryman, and purchasing executive for American Tobacco, Eskimo Pie, C. F. Sauer, Whitman’s Chocolates, and Tasty Baking.'
        },
        {
          id: 'kathy-morris-loomis',
          name: 'Katharine Spalding “Kathy” (Morris) Loomis',
          dates: 'Living',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: 'Maternal Aunt of Margaret',
          chapterNumber: 4,
          status: 'verified',
          blurb: 'Younger sister of Margie Morris Powell who married U.S. Navy officer Bob Loomis at Richmond’s St. James’s Episcopal Church in November 1964 and settled in Virginia Beach.'
        },
        {
          id: 'bob-loomis',
          name: 'CDR Robert Charles “Bob” Loomis, USN (Ret.)',
          dates: 'c. 1937 – Jan. 22, 2023',
          branch: 'Morris / Spalding',
          side: 'margaret',
          relationship: 'Maternal Uncle (by marriage) of Margaret',
          chapterNumber: 4,
          status: 'strong-lead',
          blurb: 'Twenty-five-year U.S. Navy officer serving in Vietnam and Operation Deep Freeze communications in Christchurch, New Zealand, later an active Virginia Beach birder.'
        },

        // ==================== CHAPTER 5 (40) ====================
        {
          id: 'jesse-bryant',
          name: 'Jesse Bryant',
          dates: 'c. 1750 – bef. Oct. 28, 1822',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: '5× Great-Grandfather of Ric (via candidate Bryant links)',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Catfish Creek, South Carolina planter whose February 1818 will (witness oath Oct. 28, 1822) proves wife Mourning and son William Bryant.'
        },
        {
          id: 'mourning-nancy-smith',
          name: 'Mourning “Nancy” (Smith) Bryant',
          dates: '1758 – 1843',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: '5× Great-Grandmother of Ric (via candidate Bryant links)',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Proved daughter of John Smith (1797 will) and lifetime beneficiary of husband Jesse Bryant’s 1818 Catfish Creek plantation will.'
        },
        {
          id: 'william-h-bryant',
          name: 'William H. Bryant',
          dates: 'c. 1779 – aft. July 1860',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: '4× Great-Grandfather of Ric (proposed)',
          chapterNumber: 5,
          status: 'strong-lead',
          blurb: 'Proved son “Wm Briant” in Jesse Bryant’s 1818 will, enumerated farming in Marion District with Rebecca in 1850 and 1860; candidate father of Stephen D. Bryant.'
        },
        {
          id: 'rebecca-miller',
          name: 'Rebecca (Miller) Bryant',
          dates: 'c. 1786 – aft. July 1860',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: '4× Great-Grandmother of Ric (proposed)',
          chapterNumber: 5,
          status: 'strong-lead',
          blurb: 'Enumerated with William Bryant in the 1850 and 1860 Marion District censuses; maiden name Miller derives from Sellers’s 1902 county history.'
        },
        {
          id: 'stephen-d-bryant',
          name: 'Stephen D. Bryant',
          dates: 'c. 1818 – Nov. 25, 1892',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: '3× Great-Grandfather of Ric (candidate link to Ferdinand)',
          chapterNumber: 5,
          status: 'strong-lead',
          blurb: 'Marion District farmer whose 1850 and 1860 households include young “Firdinand” / “F.”; named Stephen Dennis Bryant on son James’s 1916 death certificate.'
        },
        {
          id: 'martha-price',
          name: 'Martha (Price) Bryant',
          dates: 'c. 1820 – 1892',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: '3× Great-Grandmother of Ric (candidate link to Ferdinand)',
          chapterNumber: 5,
          status: 'strong-lead',
          blurb: 'Wife of Stephen D. Bryant in 1850–60 Marion District censuses and identified as Martha Price on son James Calvin Bryant’s 1916 death certificate.'
        },
        {
          id: 'ferdinand-davis-bryant',
          name: 'Ferdinand Davis Bryant, Esq.',
          dates: 'c. 1848–49 – July 17, 1911',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: '2× Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Forty-year Marion County, South Carolina attorney cited across fifteen South Carolina Supreme Court cases and father of Fred M. Bryant and Eva Stackhouse.'
        },
        {
          id: 'mary-glenn-morse',
          name: 'Mary Glenn (Morse) Bryant Foxworth',
          dates: 'Apr. 17, 1861 – Feb. 5, 1948',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: '2× Great-Grandmother of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Wife of Marion attorney F. D. Bryant (and later widow of W. S. Foxworth) whose maiden surname Morse passed down through four generations of Bryants.'
        },
        {
          id: 'sidney-e-mcmillan',
          name: 'Major Sidney E. McMillan',
          dates: 'c. 1833 – Oct. 15, 1902',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: '2× Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Major in the 10th South Carolina Regiment (“Bloody Tenth”), Marion postmaster, editor of the *Marion Crescent*, and author of 1866 Reconstruction Freedmen’s Board letters.'
        },
        {
          id: 'adelaide-sherwood-mcmillan',
          name: 'Adelaide “Addie” (Sherwood) McMillan',
          dates: 'Oct. 31, 1839 – Aug. 18, 1933',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: '2× Great-Grandmother of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Wilmington-born wife of Maj. Sidney E. McMillan for over four decades who died at age 93 in 1933 as Marion, South Carolina’s oldest citizen.'
        },
        {
          id: 'frederick-morse-bryant-i',
          name: 'Frederick Morse Bryant (I)',
          dates: 'Nov. 17, 1879 – Mar. 28, 1965',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: 'Paternal Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'conflict',
          blurb: 'Marion-born farmer, teacher, and first bearer of the Frederick Morse Bryant name; June 1880 census proves his 1879 birth against his 1965 obituary’s 1880 year.'
        },
        {
          id: 'lillie-stokes-mcmillan',
          name: 'Lillie Stokes (McMillan) Bryant',
          dates: 'Dec. 31, 1876 – June 27, 1967',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: 'Paternal Great-Grandmother of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Daughter of Maj. Sidney and Adelaide McMillan and wife of Frederick Morse Bryant (I) who lived to age 90 in South Carolina.'
        },
        {
          id: 'john-herring-jr',
          name: 'John Herring Jr.',
          dates: 'c. 1701 – by Apr. 1774',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '6× Great-Grandfather of Ric (proposed)',
          chapterNumber: 5,
          status: 'strong-lead',
          blurb: 'Husband of Rebeckah Lofton in a 1743 Craven County deed and testator of a 1773/74 New Hanover will naming son Richard (bridging both records remains open).'
        },
        {
          id: 'rebecca-loftin',
          name: 'Rebecca (Loftin) Herring',
          dates: 'c. 1706 – c. 1778',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '6× Great-Grandmother of Ric (proposed)',
          chapterNumber: 5,
          status: 'strong-lead',
          blurb: 'Proved daughter of Cornelius Lofton in a 1743 Craven County deed of gift and named wife Rebecca in John Herring’s 1773 New Hanover County will.'
        },
        {
          id: 'richard-herring',
          name: 'Richard Herring',
          dates: '1726 – 1803',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '5× Great-Grandfather of Ric (proposed)',
          chapterNumber: 5,
          status: 'strong-lead',
          blurb: 'Named son in John Herring’s 1773 will and co-petitioner with John Devane in 1788 North Carolina Assembly journals regarding the Black River gun works.'
        },
        {
          id: 'sarah-meredith-andrews',
          name: 'Sarah Meredith (Andrews) Herring',
          dates: '1733 – 1813',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '5× Great-Grandmother of Ric (proposed)',
          chapterNumber: 5,
          status: 'strong-lead',
          blurb: 'Named wife “Sarah” in a handwritten copy of Richard Herring’s 1802 Sampson County will; maiden surname Andrews awaits primary Bible or deed proof.'
        },
        {
          id: 'thomas-thornton-ii',
          name: 'Thomas Thornton II',
          dates: 'c. 1735 – bef. Aug. 1806',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '6× Great-Grandfather of Ric (via candidate link to Josiah)',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Sampson County testator whose signed 1801 will (proved Aug. 1806; divided May 1807) directly names “my beloved Daughter Sally Underwood.”'
        },
        {
          id: 'thomas-underwood',
          name: 'Thomas Underwood',
          dates: 'c. 1743 – Apr. 4, 1803',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '5× Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Sampson County patriarch (d. 1803, age 60) whose 1821 estate settlement — administered by brothers-in-law Nathaniel and Thomas Thornton — proves heir Josiah Underwood.'
        },
        {
          id: 'sarah-sally-thornton',
          name: 'Sarah “Sally” (Thornton) Underwood',
          dates: 'c. 1767 – May 1849',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '5× Great-Grandmother of Ric (candidate link to Josiah)',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Proved daughter of Thomas Thornton II (“Sr.”) (1801 will & 1807 division) paired with Thomas Underwood in a 1783 Johnston County marriage bond abstract.'
        },
        {
          id: 'isaiah-warren-i',
          name: 'Isaiah Warren I',
          dates: 'c. 1749–50 – bef. July 15, 1847',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '5× Great-Grandfather of Ric (via candidate link to Elizabeth)',
          chapterNumber: 5,
          status: 'conflict',
          blurb: 'Sampson testator whose 1846 will (proved Aug. 1847; deceased by July 15) lists Pheroba McPhail among nine residual heirs — matching June 11, 1847 NC press notices that duel directly with Aug. 11, 1848 Revolutionary obituaries.'
        },
        {
          id: 'duncan-campbell-mcphail',
          name: 'Duncan Campbell McPhail',
          dates: 'c. 1770 – bef. Feb. 1841',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '4× Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'conflict',
          blurb: 'Sampson County testator signing “D. McPhail” (1838 will proved Feb. 1841, naming daughter Elizabeth Herring); proposed middle name Campbell and birthplace remain open.'
        },
        {
          id: 'pheroba-warren',
          name: 'Pheroba (Warren) McPhail',
          dates: 'c. 1787? – aft. 1870',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '4× Great-Grandmother of Ric (candidate link to Elizabeth)',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Named wife in Duncan McPhail’s 1838 will and residuary heir in Isaiah Warren Sr.’s 1846 will; enumerated at age 82 in Honeycutts Township in 1870.'
        },
        {
          id: 'jonathan-bruce-herring-i',
          name: 'Jonathan Bruce Herring I',
          dates: 'c. 1766 – Mar. 3, 1814',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '4× Great-Grandfather of Ric (proposed)',
          chapterNumber: 5,
          status: 'strong-lead',
          blurb: 'Documented solely as deceased “John Herring” in 1821–28 Sampson County probate papers (widow Bathsheba, heir Joseph); expanded name “Jonathan Bruce” and 1814 date await reconciliation.'
        },
        {
          id: 'bathsheba-sessions',
          name: 'Bathsheba (Sessions) Herring',
          dates: 'c. 1775 – Nov. 1, 1854',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '4× Great-Grandmother of Ric (candidate link to Joseph)',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Proved daughter of Richard Sessions (1812 will) and widow of John Herring who received a 713-acre Little Coharie dower in 1821.'
        },
        {
          id: 'josiah-underwood',
          name: 'Josiah Underwood',
          dates: '1786 – 1854',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '4× Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Proved heir of Thomas Underwood (1821 settlement) and Sampson County farmer whose March 1854 will names son Jacob Underwood.'
        },
        {
          id: 'sabra-royal',
          name: 'Sabra (Royal) Underwood',
          dates: '1784 – 1853',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '4× Great-Grandmother of Ric (proposed)',
          chapterNumber: 5,
          status: 'strong-lead',
          blurb: 'Enumerated at age 60 in Josiah Underwood’s 1850 Sampson County household (implying c. 1790 vs. traditional 1784); maiden surname Royal awaits probate proof (omitted from William Royal’s 1834 heir oath).'
        },
        {
          id: 'joseph-herring',
          name: 'Joseph Herring',
          dates: 'Oct. 19, 1802 – Mar. 9, 1880',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '3× Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Prominent Honeycutts Township farmer whose April 1880 estate application proves both direct ancestor Joseph Boon Herring and brother Rufus King Herring I.'
        },
        {
          id: 'elizabeth-ann-mcphail',
          name: 'Elizabeth Ann (McPhail) Herring',
          dates: 'Sept. 3, 1811? – Oct. 15, 1913',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '3× Great-Grandmother of Ric',
          chapterNumber: 5,
          status: 'conflict',
          blurb: 'Proved daughter of Duncan McPhail and wife of Joseph Herring who launched the family’s four-generation Herring longevity streak (age 98 in 1910; reported 102 in 1913).'
        },
        {
          id: 'jacob-underwood',
          name: 'Jacob Underwood',
          dates: 'c. 1817 – Nov. 27, 1896',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '3× Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Proved son of Josiah Underwood, 1850s Clinton Methodist church trustee, and Honeycutts farmer whose 1896 will names daughter Emily J. Herring.'
        },
        {
          id: 'mary-jane-parker',
          name: 'Mary Jane (Parker) Underwood',
          dates: 'c. 1826 – Apr. 9, 1886',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '3× Great-Grandmother of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Wife of Jacob Underwood in Honeycutts Township proved as mother of Emily Jane (Underwood) Herring by her 1869 marriage register and 1925 death certificate.'
        },
        {
          id: 'owen-lafayette-herring',
          name: 'Owen Lafayette Herring',
          dates: 'Mar. 1839 – aft. 1900',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '2× Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'South Clinton Township farmer and 1870 heir of Owen Herring who married Sarah Caroline Boykin in October 1865 and fathered Adrian Herring.'
        },
        {
          id: 'sarah-caroline-boykin',
          name: 'Sarah Caroline (Boykin) Herring',
          dates: 'm. Oct. 5, 1865 – bef. June 1900',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '2× Great-Grandmother of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Married Owen L. Herring in Sampson County on October 5, 1865 and enumerated with young son Adrian in 1880 Clinton Township.'
        },
        {
          id: 'joseph-boon-herring',
          name: 'Pvt. Joseph “Boon” Herring',
          dates: 'Mar. 30, 1844? – July 17, 1922',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '2× Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'conflict',
          blurb: 'Holmes Riflemen soldier (Co. F, 20th N.C.) wounded at Cold Harbor, Chancellorsville, and Gettysburg, captured at Spotsylvania, and released from Elmira POW camp in June 1865.'
        },
        {
          id: 'emily-jane-underwood',
          name: 'Emily Jane (Underwood) Herring',
          dates: 'Mar. 18, 1850 – Nov. 8, 1925',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '2× Great-Grandmother of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Daughter of Jacob and Mary Jane (Parker) Underwood who married Pvt. Joseph “Boon” Herring in February 1869 and mothered Rosa Myrtle Herring.'
        },
        {
          id: 'rufus-king-herring-i',
          name: 'Rufus King Herring I',
          dates: '1848 – May 17, 1898',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: '2× Great-Granduncle of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Brother of Joseph Boon Herring proved in Joseph Herring’s 1880 Sampson probate and father of Troy Isaiah Herring, bridging to Medal of Honor hero Rufus Geddie Herring.'
        },
        {
          id: 'adrian-herring',
          name: 'Adrian Herring',
          dates: 'June 28, 1876 – Jan. 14, 1907',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Maternal Great-Grandfather of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Son of Owen L. and Sarah Caroline Herring who married Rosa Myrtle Herring in September 1900 and died young at age 30 leaving Janie, Odie Boone, and Isoline.'
        },
        {
          id: 'rosa-myrtle-herring',
          name: 'Rosa Myrtle Herring',
          dates: 'Oct. 26, 1876 – Dec. 11, 1966',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Maternal Great-Grandmother of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Widowed at age 30 in 1907, worked as a Roseboro dry-goods saleslady to raise three children, and lived to age 90.'
        },
        {
          id: 'troy-isaiah-herring',
          name: 'Troy Isaiah Herring',
          dates: 'Feb. 2, 1883 – Oct. 22, 1935',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'First Cousin Three Times Removed of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'State College (now NC State)–educated Roseboro lumberman, banker, and miller (son of Rufus King Herring I) who fathered Medal of Honor recipient Rufus Geddie Herring.'
        },
        {
          id: 'janie-herring-fisher',
          name: 'Janie Carolyn (Herring) Fisher',
          dates: 'July 3, 1902 – Apr. 13, 1999',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Great-Aunt of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Roseboro bookkeeper, real-estate and farm businesswoman, and older sister of Odie Boone Herring who lived to age 96.'
        },
        {
          id: 'isoline-herring-griffin',
          name: 'Adrian Isoline (Herring) Griffin',
          dates: '1906 – Mar. 6, 2011',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Great-Aunt of Ric',
          chapterNumber: 5,
          status: 'verified',
          blurb: 'Younger sister of Odie Boone Herring who lived in Roseboro and Clinton, North Carolina to age 104, capping the family’s four-generation Herring longevity streak.'
        },

        // ==================== CHAPTER 6 (13) ====================
        {
          id: 'fred-bryant-jr',
          name: 'Frederic Morse Bryant Jr.',
          dates: 'Apr. 7, 1904 – Oct. 20, 1990',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: 'Paternal Grandfather of Ric',
          chapterNumber: 6,
          status: 'verified',
          blurb: 'Wilmington-born aviation pioneer who served as flight operations manager and chief test pilot for Glenn L. Martin in Omaha, flight-testing bombers including the *Enola Gay*.'
        },
        {
          id: 'martha-wooten-bryant',
          name: 'Martha Inez “Inez” (Wooten) Bryant',
          dates: '1906 – Jan. 30, 1998',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: 'Paternal Grandmother of Ric',
          chapterNumber: 6,
          status: 'verified',
          blurb: 'Florence, South Carolina bride of Frederic Morse Bryant Jr. (Nov. 9, 1929) who raised their family from Camden to Kingston Road in Towson’s Stoneleigh neighborhood.'
        },
        {
          id: 'ralph-sherwood-bryant',
          name: 'Capt. Ralph Sherwood Bryant, USAAF',
          dates: 'Aug. 14, 1915 – Apr. 29, 1944',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: 'Great-Uncle of Ric',
          chapterNumber: 6,
          status: 'verified',
          blurb: 'Wofford ’37 poet and Georgia Military College teacher killed in action leading the 96th Combat Bomb Wing in the April 29, 1944 Berlin B-24 raid and awarded a posthumous Silver Star.'
        },
        {
          id: 'malcolm-m-bryant',
          name: 'Maj. Malcolm McMillan “Mac” Bryant Sr., U.S. Army',
          dates: 'July 14, 1905 – Dec. 9, 2000',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: 'Great-Uncle of Ric',
          chapterNumber: 6,
          status: 'verified',
          blurb: 'Brother of Frederic Jr. who retired as a U.S. Army Major in 1959 after WWII and Korea service across North Africa, Italy, and Germany, living to age 95.'
        },
        {
          id: 'odie-boone-herring',
          name: 'Odie Boone Herring',
          dates: 'Apr. 6, 1904 – July 28, 1982',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Maternal Grandfather of Ric',
          chapterNumber: 6,
          status: 'verified',
          blurb: 'Sampson County native who studied at Maryland and UNC before moving to Towson and running Herring’s Willys-Jeep dealership for thirty-four years.'
        },
        {
          id: 'mary-pride-harris-herring',
          name: 'Mary Pride (Harris) Herring',
          dates: 'Oct. 6, 1907 – Mar. 28, 1971',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Maternal Grandmother of Ric',
          chapterNumber: 6,
          status: 'verified',
          blurb: 'Daughter of Roseboro hardware merchant Avner Rose Harris who married Odie Boone Herring in 1929 and raised Abbie, Mary, Bud, and Barbara in Towson.'
        },
        {
          id: 'rufus-geddie-herring',
          name: 'Lt. Cmdr. Rufus Geddie Herring, USNR (MOH)',
          dates: 'June 11, 1921 – Jan. 31, 1996',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Second Cousin Twice Removed of Ric',
          chapterNumber: 6,
          status: 'verified',
          blurb: 'Davidson ’42 alumnus and Roseboro’s WWII Naval Medal of Honor hero for commanding rocket gunboat USS *LCI(G)-449* under fire off Iwo Jima (Odie Herring’s proved second cousin).'
        },
        {
          id: 'fred-bryant-iii',
          name: 'Frederic Morse “Fred” Bryant III',
          dates: 'b. c. 1933',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: 'Father of Ric',
          chapterNumber: 6,
          status: 'strong-lead',
          blurb: 'Camden-born Towson High ’51 graduate who attended Washington and Lee (1952–54) and was a University of Maryland 1956 B.A. candidate, with a thirty-four-year Alex. Brown & Sons registration (1960–94) and deep Baltimore philanthropy.'
        },
        {
          id: 'mary-herring-bryant',
          name: 'Mary (Herring) Bryant',
          dates: 'b. c. 1933',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Mother of Ric',
          chapterNumber: 6,
          status: 'strong-lead',
          blurb: 'Towson High ’51 and Woman’s College of UNC ’55 Phi Beta Kappa graduate (sophomore class vice-president), alumni leader, and partner with Fred III in Baltimore philanthropy.'
        },
        {
          id: 'abbie-herring-rose',
          name: 'Abbie H. (Herring) Rose',
          dates: 'b. c. 1931–32',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Maternal Aunt of Ric',
          chapterNumber: 6,
          status: 'strong-lead',
          blurb: 'Eldest Herring sibling, sixty-six-year partner of Deacon Al Rose, longtime steward of Towson’s 1903 Sleepy Acres farmhouse, and Frostburg State scholarship namesake.'
        },
        {
          id: 'alan-m-rose',
          name: 'Deacon / Dr. Alan M. “Al” Rose',
          dates: '1930 – Apr. 14, 2019',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Maternal Uncle (by marriage) of Ric',
          chapterNumber: 6,
          status: 'verified',
          blurb: 'Johns Hopkins and Columbia Ph.D., Naval Academy and Frostburg State English professor, and Catholic deacon who ministered at the Maryland State Penitentiary to former death-row inmate and DNA exoneree Kirk Bloodsworth.'
        },
        {
          id: 'bud-herring',
          name: 'Adrian “Bud” Deams Herring',
          dates: 'Jan. 4, 1937 – Dec. 16, 2015',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Maternal Uncle of Ric',
          chapterNumber: 6,
          status: 'verified',
          blurb: 'Towson High ’55 and East Carolina alumnus who shared fifty-six years with wife Ann Belz raising five children in White Hall, Maryland.'
        },
        {
          id: 'barbara-herring-thompson',
          name: 'Barbara Jane (Herring) Thompson',
          dates: 'b. c. 1941',
          branch: 'Herring / Underwood / Warren',
          side: 'ric',
          relationship: 'Maternal Aunt of Ric',
          chapterNumber: 6,
          status: 'verified',
          blurb: 'Youngest of Odie and Mary Pride Herring’s children (Towson High ’59) who married Owen Richard “Dick” Thompson in Towson in September 1961.'
        },

        // ==================== CHAPTER 7 (8) ====================
        {
          id: 'margaret-powell-bryant',
          name: 'Margaret (Powell) Bryant',
          dates: 'Living',
          branch: 'Powell',
          side: 'margaret',
          relationship: 'Subject of This Book (Wife of Ric)',
          chapterNumber: 7,
          status: 'verified',
          blurb: 'Towson and Ruxton daughter of Philip and Margie Powell, St. Paul’s ’78 alumna, 1985 Johns Hopkins master’s candidate, and co-host of White Hall’s 3 Blessings Christmas Tree Farm.'
        },
        {
          id: 'ric-bryant',
          name: 'Frederic Morse “Ric” Bryant IV',
          dates: 'Living',
          branch: 'Bryant / McMillan',
          side: 'ric',
          relationship: 'Husband of Margaret',
          chapterNumber: 7,
          status: 'verified',
          blurb: 'Washington College and Wharton Securities Industry Institute graduate, former Alex. Brown Director, Managing Director of RCR Wealth Advisors / Janney, conservation leader, and proprietor of 3 Blessings.'
        },
        {
          id: 'missy-powell-adams',
          name: 'Priscilla Spalding “Missy” (Powell) Adams',
          dates: 'Sept. 28, 1956 – Apr. 17, 2026',
          branch: 'Powell',
          side: 'margaret',
          relationship: 'Sister of Margaret',
          chapterNumber: 7,
          status: 'strong-lead',
          blurb: 'Sweet Briar ’78 alumna, Gibson Island sailor, Walters Art Museum and Good Shepherd supporter, and educator who co-founded Themis Bar Review before moving later with husband Bubba to Denver.'
        },
        {
          id: 'noby-powell',
          name: 'Philip Noble “Noby” Powell Jr.',
          dates: 'Living',
          branch: 'Powell',
          side: 'margaret',
          relationship: 'Brother of Margaret',
          chapterNumber: 7,
          status: 'strong-lead',
          blurb: 'Episcopal High graduate who attended Washington College, *Pride of Baltimore* supporter, and Managing Director of Asset Management Insurance at Maury, Donnelly & Parr.'
        },
        {
          id: 'molly-powell-finney',
          name: 'Mary Blair “Molly” (Powell) Finney',
          dates: 'Living',
          branch: 'Powell',
          side: 'margaret',
          relationship: 'Sister of Margaret',
          chapterNumber: 7,
          status: 'verified',
          blurb: 'St. Paul’s School for Girls graduate who attended Stratford College and Towson State University, featured in *The Baltimore Sun*’s February 1979 engagement announcement to James McDonnell “Mac” Finney.'
        },
        {
          id: 'caroline-bryant',
          name: 'Caroline “Carter” Bryant',
          dates: 'Living',
          branch: 'Powell–Bryant',
          side: 'both',
          relationship: 'Daughter of Margaret & Ric',
          chapterNumber: 7,
          status: 'verified',
          blurb: 'Baltimore-area interior designer whose kitchen and interior redesign at her parents’ White Hall farmhouse was featured in *American Farmhouse Style* (2025–26); married Samuel Lang on September 12, 2015.'
        },
        {
          id: 'rustin-bryant',
          name: 'James “Rustin” Bryant',
          dates: 'Living',
          branch: 'Powell–Bryant',
          side: 'both',
          relationship: 'Son of Margaret & Ric',
          chapterNumber: 7,
          status: 'verified',
          blurb: '2010 *Baltimore Sun* All-Metro Boys Lacrosse Player of the Year at Hereford, University of Maryland Terrapin (’14), RCR Wealth Advisors AVP, and father of Poppy, Mimi, and Eloise.'
        },
        {
          id: 'jack-bryant',
          name: 'Frederic Jackson “Freddy” Bryant',
          dates: 'Living',
          branch: 'Powell–Bryant',
          side: 'both',
          relationship: 'Son of Margaret & Ric',
          chapterNumber: 7,
          status: 'verified',
          blurb: 'Fifth-generation Frederic (Penn State ’16, professionally Fred Bryant), founder of Fred Bryant, LLC, and former UX & UI Director at agency Moxie Sozo.'
        }
      ]
    },

    keepsake: {
      heading: 'Family Keepsake — Photos & Memories to Add',
      subtitle: 'Gathering the Story from 1954 to 2026',
      intro: 'Courthouses and newspaper morgues preserve dates, portraits, and public milestones — but the heart of the last seven decades lives in family photo albums and kitchen-table stories. Jot notes directly into any prompt below (saved privately in this browser) or print these pages to write by hand and tuck alongside family photographs.',
      categories: [
        {
          id: 'keepsake-richmond-ruxton',
          title: 'Richmond, Towson & Ruxton Childhood (1954–1985)',
          eraSpan: '1954–1985',
          description: 'Stories and snapshots from Philip and Margie Powell’s home and the early years of all four Powell siblings.',
          prompts: [
            {
              id: 'prompt-1954-wedding',
              title: 'Philip & Margie’s August 1954 Wedding at St. James’s',
              prompt: 'What stories did Margie and Philip tell about Bishop Powell officiating their wedding in Richmond, their bridal party, and setting up their first Baltimore home?',
              placeholder: 'Write a memory, who was there, or where the 1954 wedding photos are kept...'
            },
            {
              id: 'prompt-1963-lambchop',
              title: 'Behind the 1963 “Lambchop” Easter Photo',
              prompt: 'What do you remember — or what did your parents tell you — about Easter 1963 and the day *The Baltimore Sun* photographer took that picture with Lambchop?',
              placeholder: 'Add the story behind the Easter photo and any favorite Towson/Ruxton childhood snapshots...'
            },
            {
              id: 'prompt-ruxton-home',
              title: 'Growing Up in Ruxton with Molly, Missy & Noby',
              prompt: 'What everyday details capture Philip’s engineering workshop projects, family hikes in the Blue Ridge, visits to Bishop Powell’s Virginia cabin, and life among the four siblings?',
              placeholder: 'Record favorite traditions, funny moments, or photos from Ruxton and Virginia...'
            }
          ]
        },
        {
          id: 'keepsake-margie-missy',
          title: 'Remembering Margie & Missy',
          eraSpan: '1931–2026',
          description: 'Dedicated space to preserve favorite stories, expressions, and photographs of Margaret Glenn “Margie” (Morris) Powell and Priscilla Spalding “Missy” (Powell) Adams.',
          prompts: [
            {
              id: 'prompt-margie-pilgrimage',
              title: 'Margie’s Maryland House & Garden Pilgrimage Years',
              prompt: 'Which historic homes, Hardy Garden Club mornings, flower shows, or Sanibel Island winters best capture Margie’s wit, curiosity, and eye for gardens?',
              placeholder: 'Share favorite Pilgrimage tours, sayings, garden memories, or photos of Margie...'
            },
            {
              id: 'prompt-missy-gibson-island',
              title: 'Missy on the Chesapeake Bay & Beyond',
              prompt: 'What stories capture Missy’s Sweet Briar days, sailing at Gibson Island with Bubba, her years building Themis Bar Review, and family visits between Maryland and Denver?',
              placeholder: 'Record favorite Missy stories, quotes, and photographs to pass down to Philip, Whitman, and the cousins...'
            },
            {
              id: 'prompt-bishop-grandparents',
              title: 'Grandparents Remembered: Bishop Powell, Mary Rustin & the Morrises',
              prompt: 'What family memories survive of Bishop Noble Cilley Powell, Grandmother Mary (Rustin) Powell, Aunt Jennette in Charlottesville, or Richmond visits with Priscilla Morris?',
              placeholder: 'Add memories, letters, or heirloom notes from the grandparent generation...'
            }
          ]
        },
        {
          id: 'keepsake-bryant-herring',
          title: 'The Bryant & Herring Circle in Towson',
          eraSpan: '1950s–2010s',
          description: 'Stories connecting Towson, Stoneleigh, White Hall, and the Carolina roots on Ric’s side.',
          prompts: [
            {
              id: 'prompt-fred-mary-towson',
              title: 'Fred III, Mary Herring & Towson High School Days',
              prompt: 'What stories did Fred III and Mary tell about Towson High School, Odie Herring’s Willys-Jeep dealership, and Grandfather Fred Jr.’s test-pilot years in Omaha?',
              placeholder: 'Jot down favorite stories from Fred III, Mary, or family trips south to Marion and Roseboro...'
            },
            {
              id: 'prompt-sleepy-acres-white-hall',
              title: 'Sleepy Acres, Uncle Bud & the Herring Sisters',
              prompt: 'What memories stand out from visits to Aunt Abbie and Deacon Al Rose at Sleepy Acres, Uncle Bud’s family in White Hall, or Aunt Barbara?',
              placeholder: 'Add gatherings, stories, or photographs from the Herring and Rose households...'
            }
          ]
        },
        {
          id: 'keepsake-good-shepherd-farm',
          title: 'Good Shepherd & 3 Blessings Christmas Tree Farm',
          eraSpan: '1985–2026',
          description: 'From the 1985 wedding uniting both trees to the hills of White Hall.',
          prompts: [
            {
              id: 'prompt-1985-wedding',
              title: 'The 1985 Wedding at Church of the Good Shepherd',
              prompt: 'How did you and Ric meet, and what moments from the 1985 ceremony at Good Shepherd — with Molly and Missy standing beside you — still make you smile?',
              placeholder: 'Write the story of how you met and your favorite memories from the wedding day...'
            },
            {
              id: 'prompt-building-three-blessings',
              title: 'Planting & Building 3 Blessings in White Hall',
              prompt: 'How did Ric and you find the 100 acres in White Hall, plant the first Canaan and Concolor firs, and shape 3 Blessings into a family landmark?',
              placeholder: 'Record the exact year the farm began, early planting stories, and favorite opening-weekend traditions...'
            },
            {
              id: 'prompt-farmhouse-redesign',
              title: 'Holiday Tables & Redesigning the Farmhouse Kitchen & Rooms with Carter',
              prompt: 'What favorite family dinners, baking-wall recipes, and Christmas seasons come to mind from the White Hall farmhouse?',
              placeholder: 'Note favorite holiday menus, visitors, and memories from the kitchen and barn...'
            }
          ]
        },
        {
          id: 'keepsake-next-generation',
          title: 'Carter, Rustin, Freddy & Photos Still on the Shelf',
          eraSpan: '1985–2026',
          description: 'Capturing the chapters still being written and the albums ready to be digitized next.',
          prompts: [
            {
              id: 'prompt-three-blessings-kids',
              title: 'Growing Up: Carter, Rustin & Freddy',
              prompt: 'From Hereford lacrosse championships and College Park games to Penn State, design studios, and weddings — which everyday childhood moments do you want preserved alongside the newspaper clips?',
              placeholder: 'Add favorite family milestones, nicknames, and stories of Carter, Rustin, and Freddy...'
            },
            {
              id: 'prompt-granddaughters',
              title: 'Welcoming the Next Generation',
              prompt: 'What stories, family traits, or favorite days at Three Blessings with Poppy, Mimi, and Eloise belong in the next edition of this book?',
              placeholder: 'Write notes and favorite moments to save for the grandchildren when they read this book years from now...'
            },
            {
              id: 'prompt-photo-checklist',
              title: 'Albums, Letters & Heirlooms to Scan Next',
              prompt: 'List any framed portraits, scrapbooks, wedding albums, or letters tucked in closets or drawers that the family should photograph and add to the Bryant & Powell archive.',
              placeholder: 'Example: 1954 Richmond wedding album, 1985 Good Shepherd photos, Fred Jr. test-pilot clippings...'
            }
          ]
        }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
