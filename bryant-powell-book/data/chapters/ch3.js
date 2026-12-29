/**
 * Chapter 3: The Rustins of Omaha (1857–1912)
 * Part I — Margaret's Heritage
 * Exclusive cast: charles-bradley-rustin, mary-elizabeth-wilkins, henry-b-rustin,
 *                 frederick-rustin, grace-frances-how, jennette-how-rustin
 */
(function (global) {
  'use strict';
  var B = global.BOOK_DATA = global.BOOK_DATA || {
    frontMatter: null,
    chapters: {},
    backMatter: null
  };

  B.chapters[3] = {
    id: 'ch3',
    number: 3,
    part: 1,
    title: 'The Rustins of Omaha',
    subtitle: 'Sioux City, Three World’s Fairs, Farnam Street, and Pentucket',
    eraSpan: '1857–1912',
    personIds: [
      'charles-bradley-rustin',
      'mary-elizabeth-wilkins',
      'henry-b-rustin',
      'frederick-rustin',
      'grace-frances-how',
      'jennette-how-rustin'
    ],
    epigraph: {
      text: 'The cheer which the first night crowd gave as the lights gradually came to full brilliancy, meant more to me than any other occasion in my life. It seemed as though all efforts, hopes, fears and realization were all crowded into one exultant moment.',
      attribution: 'Henry B. Rustin',
      source: '“Machinery and Electricity,” in John A. Wakefield, A History of the Trans-Mississippi & International Exposition (1903)'
    },
    lineageRibbon: {
      title: 'How This Chapter Connects to Margaret',
      anchor: 'Margaret (Powell) Bryant',
      caption: 'The Omaha Rustins and Haverhill Hows joined in 1898 and lead directly to Margaret through her paternal grandmother, Mary Wilkins (Rustin) Powell.',
      paths: [
        {
          branch: 'Rustin & Wilkins',
          nodes: [
            { label: 'Charles B. Rustin', dates: '1836–1900', personId: 'charles-bradley-rustin', inChapter: true, note: 'm. Mary E. Wilkins' },
            { label: 'Dr. Frederick Rustin', dates: '1870–1908', personId: 'frederick-rustin', inChapter: true, note: 'bro. Henry B. Rustin' },
            { label: 'Mary Wilkins Rustin', dates: 'Ch. 4', personId: 'mary-wilkins-rustin', inChapter: false, note: 'sis. Jennette Rustin' },
            { label: 'Philip Noble Powell', dates: 'Ch. 4', personId: 'philip-noble-powell', inChapter: false },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        },
        {
          branch: 'How & Seeley',
          nodes: [
            { label: 'How & Seeley', dates: 'Ch. 2', personId: 'george-calvin-how', inChapter: false, note: 'Haverhill, MA' },
            { label: 'Grace Frances How', dates: '1871–1943', personId: 'grace-frances-how', inChapter: true, note: 'm. Dr. F. Rustin' },
            { label: 'Mary Wilkins Rustin', dates: 'Ch. 4', personId: 'mary-wilkins-rustin', inChapter: false },
            { label: 'Philip Noble Powell', dates: 'Ch. 4', personId: 'philip-noble-powell', inChapter: false },
            { label: 'Margaret', dates: 'Ch. 7', personId: 'margaret-powell-bryant', inChapter: false, isAnchor: true }
          ]
        }
      ]
    },
    sections: [
      {
        id: 'ch3-frontier-and-nome',
        heading: null,
        blocks: [
          {
            type: 'paragraph',
            dropCap: true,
            text: 'On June 6, 1860, a federal census taker in Sioux City, Iowa, stopped at Dwelling 99 and recorded a newlywed household: C. B. Rustin, twenty-four, a Vermont-born farmer, and his wife Mary, twenty-four, born in Ohio, with $75 in personal estate and a mark showing they had married within the year. One page earlier stood Charles’s brother Gilbert and their Vermont-born mother, Sarah. The schedule catches the family mid-migration — west from Wallingford, Vermont, and not yet settled in Omaha, Nebraska, where the Rustin name would rise to industrial prominence and suffer four untimely deaths in sixteen years — three of them in the eight years from 1900 to 1908.'
          },
          {
            type: 'paragraph',
            text: 'Charles Bradley Rustin was born in Wallingford, Vermont, on March 29, 1836, and was twelve when intestate landowner James Rustin died there in June 1848. On February 6, 1849, District of Rutland Probate Court (Vol. 22, p. 597) appointed “Sally L. Rustin” guardian of “Charles B. Rustin a minor child of said Sally L. & of James Rustin,” and three days later divided James’s estate in equal fifths among his five living children — Pamelia Harris, James, William, Gilbert, and Charles B. Rustin. Consecutive notices in the *Rutland Weekly Herald* on March 28, 1849, show Sally L. Rustin and Lincoln Andrus applying as guardians to sell Charles’s and Gilbert’s undivided fifths of the Wallingford house and lot. By September 7, 1850, fourteen-year-old Charles (entered at age fifteen on the census) was attending school in Mount Holly in the household of farmer Orlando B. Dickerman before joining his mother and brother on the Iowa frontier.'
          },
          {
            type: 'paragraph',
            text: 'Mary Elizabeth Wilkins came to Sioux City from West Union, Ohio, where she was born in February 1835 or February 1836 — a one-year discrepancy census records never resolved. By October 1850 fourteen-year-old Mary was attending school in Keosauqua, Van Buren County, Iowa, in the household of Massachusetts-born Susan Wilkins. Twenty-six years before Winona Evans Reeves’s 1916 *Blue Book of Nebraska Women* described a twenty-seven-day steamboat journey landing on April 27, 1857, Professor J. S. Shoup’s *History of the Counties of Woodbury and Plymouth, Iowa* (1890–91, pp. 100–103) preserved Mary’s own private letter and written recollections: she arrived aboard the steamer *Omaha* on April 26, 1857, and opened northwestern Iowa’s first school on May 8 with fifteen frontier children (eventually exceeding sixty after she passed Woodbury County’s first teacher examination in spring 1858). Asked later why no formal report was demanded, Mary wryly noted of the town’s backers — among whom C. B. Rustin appears as an 1857 school subscriber — that “they were mainly young bachelors, and, perhaps, too gallant to think of such a step.” Later accounts date her marriage to Charles at Keosauqua to June 29, 1859, and recount his frontier pony ride to Council Bluffs; officially, Lt. Col. James A. Sawyers’s April 7, 1863 report in the *Annals of Iowa* credits First Lieutenant Charles B. Rustin of Company E, Iowa Northern Border Brigade, with completing the Cherokee blockhouse and stockade.'
          },
          {
            type: 'archivistNote',
            title: 'The 1857 Sioux City School Tradition, Birth-Year Conflict & Vermont Probate',
            status: 'conflict',
            summary: 'Mary Wilkins’s 1857 recollections appear first in an 1890–91 county history (vs. the 1916 Blue Book), her birth year conflicts (1835 vs. 1836), and 1849 Rutland Probate Vol. 22 proves Charles’s parentage while omitting Sally’s maiden surname.',
            body: [
              'Mary Elizabeth Wilkins’s birth year conflicts by one year: the 1850 Keosauqua (age 14), 1860 (age 24), 1880 (age 44), and 1900 (“Feb. 1836, age 64”) censuses plus the 1916 *Blue Book* favor February 1836 against her reported February 4, 1835 date and 1910 age 75. Her Sioux City teaching does not rest solely on Winona Evans Reeves’s retrospective *Blue Book of Nebraska Women* (1916, pp. 138–139, which prints an April 27 arrival and 27-day route): Prof. J. S. Shoup’s earlier *History of the Counties of Woodbury and Plymouth, Iowa* (1890–91, pp. 100–103) preserves direct printed excerpts from her own private letter and recollections (arriving on the steamer *Omaha* April 26, 1857, opening May 8 with 15 pupils, and listing C. B. Rustin among 1857 subscribers on p. 100; only explicitly quoted lines are her words, with no original manuscript or date reproduced). The June 29, 1859 Keosauqua marriage and Charles’s Council Bluffs telegraph ride remain retrospective 1916–17 leads, and two 1857 Sioux City plats (May 10 & June 8) rest on a 1904 county history awaiting original recorder signatures.',
              'In Vermont, although the March 28, 1849 *Rutland Weekly Herald* sale orders printed Charles B. and Gilbert Rustin simply as “heirs,” the underlying District of Rutland Probate Records Vol. 22 (Feb. 6, 1849, p. 597; Feb. 9, 1849, pp. 609–610) directly prove parentage — appointing Sally L. Rustin guardian of “Charles B. Rustin a minor child of said Sally L. & of James Rustin late of Wallingford deceased intestate” and assigning equal fifths to all five living children (Pamelia Harris, James, William, Gilbert, and Charles B.). Because Vol. 22 still omits Sally’s maiden surname Dickerman and records no completed sale, the tree edge remains marked *candidate-parent* pending formal promotion.'
            ],
            defaultOpen: false
          },
          {
            type: 'paragraph',
            text: 'By 1875 Charles had settled in Omaha as a smelter and District 5 Nebraska State Senator serving on the Finance, Incorporations, and Railroads committees. On May 3, 1880, he signed the Omaha Board of Trade’s U.S. Senate memorial for a federal branch mint, and regional histories tie him to the Omaha Smelting and Refining Company (a forerunner of ASARCO) and the Cable Tramway Company. Mary anchored the family’s civic life from 205 South 37th Street: Woman’s Board of Missions of the Interior reports (1891, 1894, and 1895) record “Mrs. C. B. Rustin” as secretary of Omaha’s First Congregational Church auxiliary (with printed address variants at 1623 Harney Street in 1891 and 305 South 37th Street in 1894), and the 1916 *Blue Book* names her president of the Omaha Garden Club. In the 1880 census, Charles and Mary raised sons Henry (14), Fred (10), and Wilkins (8) alongside Charles’s mother Sarah (listed at age seventy-nine), while daughter Claire later married New York attorney J. H. McIntosh. Young Wilkins died first, from abdominal injuries after running blindfolded into a wagon tongue during a Yale hazing.'
          },
          {
            type: 'paragraph',
            text: 'At sixty-four, Captain Charles Bradley Rustin joined the Alaska gold rush. The June 1, 1900 Omaha census still entered “Chas B. Rustin — Broker / Cap’t’list” at 205 South 37th Street (married forty-one years), yet that June he was bound for Cape Nome aboard a steamer held ten days under smallpox quarantine at Egg Island, 150 miles out of Nome. Arriving in Nome City on June 25 — a few days after young Omaha prospectors Mark Coad, Ned French, and A. K. Lipe had landed and prospected along Anvil Creek — Rustin began searching for mining claims. As French recounted in the *Omaha Daily Bee*, Rustin felt unwell on Friday, July 13, was confined to bed in his tent the next day, and was moved to a hospital against his protests before dying of pneumonia on July 18, 1900. Coad, French, and Lipe escorted his embalmed body home to Omaha. On August 6, 1900, page one of the *Bee* announced “BACK FROM FROZEN NORTH,” and the Rev. Hubert C. Herring led his funeral at 205 South 37th Street before burial at Forest Lawn Cemetery.'
          },
          {
            type: 'plate',
            id: 'ch3-plate-nome-alaska',
            filename: 'charles-rustin-1900-nome-alaska.jpg',
            title: '“Back From Frozen North” — Capt. Charles B. Rustin’s Death in Nome (1900)',
            year: '1900',
            caption: 'Front page of the *Omaha Daily Bee*, August 6, 1900, reporting the return of Captain Charles B. Rustin’s remains from Cape Nome, Alaska, after his July 18 death from pneumonia.',
            credit: 'The Omaha Daily Bee',
            citation: 'The Omaha Daily Bee, Aug. 6, 1900, Front Page (p. 1, col. 5)',
            transcript: '### OMAHA DAILY BEE • MONDAY MORNING, AUGUST 6, 1900 (PAGE 1, COL. 5)\nHeadline: BACK FROM FROZEN NORTH / Omaha Man Returns With Body of Captain Charles B. Rustin.\n### ACCOUNT\n- Escort: Mark Coad, Ned French, and A. K. Lipe returned Sunday afternoon escorting the embalmed body of Captain Charles B. Rustin, who died in Nome City on July 18, 1900.\n- Quarantine & Arrival: Mr. French reported that after he, Coad, and Lipe sailed from Seattle May 21, anchored off Nome City June 18, and prospected along Anvil Creek, Captain Rustin arrived in Nome City on June 25 on a separate boat quarantined ten days at Egg Island (150 miles out of Nome) for a smallpox scare.\n- Final Illness: After looking for mining claims, Rustin fell ill on Friday, July 13, was confined to bed in his tent the next day, was moved to a hospital against his will, and died of pneumonia on July 18.\n- Funeral: Remains brought to 205 South Thirty-seventh Street; funeral scheduled at 3 p.m. ("this afternoon at 3 o’clock"), conducted by the Rev. Hubert C. Herring, pastor of the First Congregational Church.',
            personId: 'charles-bradley-rustin',
            layout: 'portrait'
          }
        ]
      },
      {
        id: 'ch3-henry-worlds-fairs',
        heading: 'The Man Who Turned Night Into Day',
        blocks: [
          {
            type: 'paragraph',
            text: 'On Sheet 1B of that same June 1900 Omaha census, the enumerator scrambled the professions of Charles and Mary’s surviving sons — entering Frederick as “Electrician” and Henry as “Physician.” In fact, Henry B. Rustin — Margaret’s collateral great-great-uncle, born in Omaha on September 4, 1865 — was one of the Gilded Age’s premier electrical engineers. Educated at Phillips Academy, Andover (1883) and Yale’s Sheffield Scientific School (1886), he spent two years as an Iowa bank cashier before electrifying Portland, Oregon’s streetcar system from three to fifty miles of track. After working in Hazleton, Pennsylvania, and marrying Lola Goodwin (daughter of Captain W. P. Goodwin, 14th Infantry) at Vancouver, Washington, in 1894, Henry returned to serve as Superintendent of Light and Power for Omaha’s 1898 Trans-Mississippi and 1899 Greater America expositions (while Prof. R. B. Owens headed the Machinery and Electricity exhibits department).'
          },
          {
            type: 'paragraph',
            text: 'In his 1903 departmental report for John A. Wakefield’s Omaha exposition history, Henry recounted scavenging secondhand steam pipe and assorted copper wire from Nashville’s closed fair and “doctoring” the wire past insurance inspectors. He abolished wasteful belt countershafts inside the exhibit halls in favor of individual electric motors, and replaced harsh arc lamps around the Grand Court with roughly 15,000 eight-candle-power incandescent bulbs — testing the layout secretly until opening night drew the loudest cheer of his life. For six months his small operating crew kept two Government Building motor stations running 4,500 consecutive hours against “Nebraska zephyrs,” bringing net costs to $90,722.85.'
          },
          {
            type: 'paragraph',
            text: 'Elected an Associate of the American Institute of Electrical Engineers on October 24, 1900, Henry became Chief of the Mechanical and Electrical Bureau for Buffalo’s 1901 Pan-American Exposition. There he mounted low lamp clusters along the walks, built illumination smoothly up to the Electric Tower visible twenty miles away, and ran the entire lighting load through a master rheostat that faded the grounds from zero to full brilliance. Honored with a fireworks likeness on Electrical Day in August 1901, he also wrote a crisp signed rebuttal in *Electrical World and Engineer* (September 7, 1901) calling a fire-underwriters’ hazard report “manifestly unfair.”'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'The Exposition Illuminated — Pan-American Exposition, Buffalo',
            text: [
              'They were intended to be arranged so as to distribute the light equally, and so carefully has this been worked out that one seeks in vain for a shadow.',
              'For the first time in the history of exposition lighting, the unit of light has been reduced to eight-candle-power lamps. This gives almost perfect diffusion... The eight-candle-power lamp does not blind or dazzle.'
            ],
            author: 'Henry B. Rustin, Chief of Mechanical and Electrical Bureau',
            date: '1901',
            source: 'David Gray, Art Hand-Book: Official Handbook of Architecture and Sculpture and Art Catalogue to the Pan-American Exposition (Buffalo, 1901), pp. 23–24',
            copyrightNote: 'Public domain (published 1901)'
          },
          {
            type: 'paragraph',
            text: 'Before he returned to Buffalo to dismantle its plant, St. Louis engaged Henry as Chief Electrical and Mechanical Engineer for the 1904 Louisiana Purchase Exposition — a $30 million fair whose lighting plans prompted Omaha’s *Evening World-Herald* to headline that “Old Sol” would play second fiddle. The 1904 *World’s Fair Authentic Guide* credited his department’s plan with more than 200,000 lamps and 20,000 color-shifting cascade globes (his 1906 obituary tallied 300,000 white bulbs, 80,000 colored lights, and 80,000 arc lamps — an inflated press figure for arc lamps). Although that 1906 obituary later claimed he refused doctors’ orders to quit before opening day, contemporary *Western Electrician* dispatches (November–December 1903 and April 1904) and Exposition Secretary Walter B. Stevens’s March 23, 1905 letter in Senate Document 202 establish that failing lungs forced Henry to leave for convalescence in the Adirondacks in November 1903 — five months before the April 30, 1904 opening — while Edward B. Ellicott stepped in to finish the installation (formal resignation notice followed in April 1904). Still, Henry lived to walk through his masterpiece: in November 1904, *Western Electrician* reported him returning from Omaha with his brother Dr. Fred Rustin to see his designs illuminated. After a year as Omaha Water Company superintendent, he died of consumption at Florence near Omaha on February 27, 1906, aged forty.'
          },
          {
            type: 'plate',
            id: 'ch3-plate-henry-obit',
            filename: 'henry-b-rustin-1906-omaha-obit.jpg',
            title: 'Henry B. Rustin Portrait Obituary (1906)',
            year: '1906',
            caption: 'Three-column portrait obituary in Omaha’s *Morning World-Herald*, February 28, 1906, chronicling Henry Rustin’s illumination of the Omaha, Buffalo, and St. Louis expositions.',
            credit: 'Morning World-Herald (Omaha)',
            citation: 'Morning World-Herald (Omaha), Wednesday, February 28, 1906, p. 5',
            transcript: '### MORNING WORLD-HERALD (OMAHA, NE) • WEDNESDAY, FEBRUARY 28, 1906, P. 5\nHeadline: HENRY RUSTIN DIES AT HIS HOME AT FLORENCE / Omahan Who Gained Fame by Illuminating Three Great Expositions Succumbs to Consumption (with portrait)\nBirth & Death: Born in Omaha September 4, 1865, son of pioneer Capt. Charles B. Rustin; died Tuesday morning [Feb. 27, 1906] at his home at Florence of consumption after a relapse following a year as superintendent of the Omaha Water Company\nEducation & Early Career: Omaha public schools; Phillips Academy, Andover (grad. chemical & electrical dept. 1883); Yale Sheffield Scientific School (grad. 1886); bank cashier in Iowa (2 yrs); 5 years wiring Portland, OR (expanding electric streetcar mileage from 3 to 50 miles); 1893 Hazelton [Hazleton], PA (Hazelton Mfg. Co. power dept.)\nWorld’s Fairs: Superintendent of electrical dept. at Omaha’s 1898 Trans-Mississippi & 1899 Greater America Expositions; electrical chief at Buffalo’s 1901 Pan-American Exposition; Chief Mechanical & Electrical Engineer of 1904 St. Louis World’s Fair (300,000 white bulbs, 80,000 colored lights, 80,000 arc lamps, 150,000 Pike lights, 30,000 Philippine reservation lights), where wintry dedication cold ruined his lungs\nFamily: Married Miss Lola Goodwin (dau. of Capt. W. P. Goodwin [printed Goodman], 14th Infantry) at Vancouver in 1894; leaves wife, two children, mother Mrs. C. B. Rustin, brother Dr. Frederick Rustin, and sister Mrs. J. H. McIntosh of New York',
            personId: 'henry-b-rustin',
            layout: 'portrait'
          }
        ]
      },
      {
        id: 'ch3-frederick-yale-and-surgery',
        heading: 'Captain of the Nine, Surgeon of Omaha',
        blocks: [
          {
            type: 'paragraph',
            text: 'Born in Omaha on January 22, 1870, Frederick Rustin followed Henry to Phillips Academy, Andover, where *The Phillipian* traces a standout school career: elected to its editorial board on June 2, 1890, chosen delegate for the “P. A.” toast at Yale’s first joint Andover–Exeter banquet in February 1891, elected spring president of P. S. ’91, and honored as baseball captain by a unanimous school vote of thanks on June 23, 1891 (with a season batting line of 22 games, 36 runs, 31 stolen bases, and 37 hits in 84 at-bats, printed as .429 alongside 37/84 = .440). At Yale’s Sheffield Scientific School (’95 S.), Frederick played varsity baseball from 1893 through 1895 and captained the 1895 squad at shortstop to an undefeated 4–0 Big Three championship — beating Princeton 1–0 and 9–8 and Harvard 7–4 and 5–0 while batting .353 in championship play (.245 across twenty-seven games).'
          },
          {
            type: 'plate',
            id: 'ch3-plate-yale-1894',
            filename: 'frederick-rustin-1894-yale-baseball-team.jpg',
            title: 'Yale Baseball Team of 1894 — Key #4: F. Rustin',
            year: '1894',
            caption: 'Numbered team photograph from *Spalding’s Base Ball Guide for 1895*; the printed key on page 165 identifies plate #4 (not a uniform number) as Frederick Rustin during his 1894 varsity season.',
            credit: 'Spalding’s Official Base Ball Guide (1895)',
            citation: 'Henry Chadwick, ed., Base Ball Guide and Official League Book for 1895 (New York, 1895), plate "Yale Team, ’94." (PDF p. 149) & key p. 165',
            transcript: '### SPALDING’S BASE BALL GUIDE FOR 1895 — PLATE "YALE TEAM, ’94." & KEY P. 165\nSource: Henry Chadwick, ed., Base Ball Guide and Official League Book for 1895 (American Sports Publishing Co., NY), plate PDF p. 149 & printed key p. 165 (PDF p. 193)\nPrinted Key (p. 165): 1, J. B. Speer; 2, C. H. George; 3, F. Murphy; 4, F. Rustin; 5, H. M. Keator; 6, A. A. Bigelow; 7, G. B. Case; 8, M. J. Warner; 9, W. F. Carter; 10, J. R. Quinby; 11, T. S. Arbuthnot; 12, F. B. Stephenson; 13, G. O. Redington; 14, E. R. Trudeau; 15, J. C. Greenway\nAudit Note: #4 is a printed plate-identification number (not a uniform number) for the 1894 playing season (Sheffield degree year was 1895 S.).',
            personId: 'frederick-rustin',
            layout: 'wide'
          },
          {
            type: 'plate',
            id: 'ch3-plate-yale-1895',
            filename: 'frederick-rustin-1895-yale-baseball-team.jpg',
            title: 'Yale’s Undefeated 1895 Big Three Champions — Captain F. Rustin',
            year: '1895',
            caption: 'Yale’s undefeated 4–0 Big Three championship nine in Yale jerseys from *Spalding’s Base Ball Guide for 1896*. Captain and shortstop Frederick Rustin is listed in the caption between Carter and Speer without assigning faces strictly by horizontal alignment.',
            credit: 'Spalding’s Official Base Ball Guide (1896)',
            citation: 'Henry Chadwick, ed., Spalding’s Base Ball Guide and Official League Book for 1896 (New York, 1896), plate "Yale Base Ball Team—1895" (PDF p. 338) & pp. 110–113, 122–123',
            transcript: '### SPALDING’S BASE BALL GUIDE FOR 1896 — PLATE "YALE BASE BALL TEAM—1895."\nSource: Henry Chadwick, ed., Spalding’s Base Ball Guide and Official League Book for 1896 (NY), plate PDF p. 338 & campaign scores pp. 110–113, 122–123\nPrinted Caption: Row 1 — Stephenson, J. R. Quinby, Wilcox, Fincke, Carter, Rustin, Speer, Trudeau, Harris, Redington; Row 2 — Keator, Greenway, S. L. Quinby\nChampionship Record: Shortstop on Yale’s undefeated 4–0 (1.000) Big Three champions (def. Princeton 1–0 & 9–8, Harvard 7–4 & 5–0); batted .353 in 4 championship games (.245 across 27 total games, cf./ss .878 FA); Welch & Camp (1899, p. 575) identify F. Rustin (’95 S.) as 1895 captain\nAudit Caveat: Caption places Rustin between Carter and Speer in the list — do not assign a specific face solely by horizontal alignment.',
            personId: 'frederick-rustin',
            layout: 'wide'
          },
          {
            type: 'paragraph',
            text: 'Frederick earned his M.D. from New York University’s University Medical College in 1897 and completed a two-year surgical house-staff appointment at New York’s Presbyterian Hospital (1898–January 1, 1900), rising from Junior Assistant to House Surgeon. Around 1896 he had met Grace Frances How of Haverhill, Massachusetts — born July 18, 1871, to shoe manufacturer George Calvin How and Frances Hooker (Seeley) How — while she visited Omaha relatives. On June 14, 1898, the Rev. George Hale Reed married twenty-eight-year-old Dr. Frederick Rustin and twenty-six-year-old Grace F. How in Haverhill. Entry 195 of the Massachusetts Marriage Register brings together both halves of Margaret’s paternal grandmother’s heritage on one line: Charles B. Rustin and Mary W. Wilkins of Omaha; George C. How and Frances Seeley of Haverhill.'
          },
          {
            type: 'crossRef',
            targetChapter: 2,
            text: 'Grace’s Haverhill childhood at 82 Main Street and her parents George Calvin How and Frances Hooker (Seeley) How appear in Chapter 2, “Pulpits, Reformers & the Road South.”'
          },
          {
            type: 'plate',
            id: 'ch3-plate-1898-marriage',
            filename: 'rustin-how-1898-ma-marriage.jpg',
            title: 'Haverhill Marriage Register — Frederick Rustin & Grace F. How (1898)',
            year: '1898',
            caption: 'Entry 195 of the City of Haverhill marriage register (June 14, 1898), recording the marriage of Dr. Frederick Rustin and Grace F. How and naming all four parents.',
            credit: 'Massachusetts Marriage Register, Haverhill',
            citation: 'Massachusetts Marriage Register, Haverhill, Essex County (June 14, 1898), p. 12 / 350, Entry 195',
            transcript: '### MASSACHUSETTS MARRIAGE REGISTER — CITY OF HAVERHILL (1898, PAGE 12 / 350)\nEntry Number: 195\nDate & Place of Marriage: June 14, 1898 — Haverhill, Mass. (Recorded June 17, 1898)\n### GROOM\nName: Frederick Rustin (First Marriage)\nResidence & Age: Omaha, Neb. — Age 28\nOccupation & Birthplace: Doctor — Omaha, Neb.\nParents: Charles B. Rustin & Mary W. (Wilkins)\n### BRIDE\nName: Grace F. How (First Marriage)\nResidence & Age: Haverhill — Age 26\nOccupation & Birthplace: Home — Haverhill\nParents: George C. How & Frances (Seeley)\n### OFFICIANT\nClergyman: G. H. Reed [Rev. George Hale Reed], Haverhill',
            personId: 'grace-frances-how',
            layout: 'wide'
          },
          {
            type: 'paragraph',
            text: 'After two years in the East — where elder daughter Jennette How Rustin was born in New Canaan, Connecticut, in August 1899 — the couple settled in Omaha, where younger daughter Mary Wilkins Rustin was born on March 6, 1901. Frederick joined John A. Creighton Medical College as Assistant in Surgery (1900–01) before serving as Professor of Surgical and Regional Anatomy and Clinical Surgery (1901–04), installed St. Joseph’s Hospital’s new X-ray machine in 1900 with Dr. John Prentiss Lord, and practiced general surgery with Lord in the Paxton Block at Sixteenth and Farnam Streets (advertised in the January 1904 *Western Medical Review*, which in March credited Rustin and Dr. Le Roy Crummer with administering an intravenous infusion during Lord’s abdominal operation). As the *Omaha Sunday Bee* later noted with the caution “it is said,” Frederick gathered his family around the piano on Sunday evenings to sing “There’s a Green Hill Far Away” and “Tarry With Me, O, My Savior.”'
          },
          {
            type: 'plate',
            id: 'ch3-plate-lord-rustin',
            filename: 'frederick-rustin-1904-western-medical-practice.jpg',
            title: 'Drs. Lord and Rustin — General Surgery, Paxton Block (1904)',
            year: '1904',
            caption: 'Professional notice in the *Western Medical Review* (January 15, 1904) for the Omaha surgical partnership of Dr. John Prentiss Lord and Dr. Frederick Rustin.',
            credit: 'Western Medical Review',
            citation: 'Western Medical Review (Lincoln, NE), Vol. IX No. 1, January 15, 1904, adv. p. x',
            transcript: '### WESTERN MEDICAL REVIEW VOL. IX NO. 1 — JANUARY 15, 1904 (ADV. P. X)\nPublication: Western Medical Review, Vol. IX No. 1, Lincoln, Nebraska, January 15, 1904 (H. Winnett Orr, M.D., Editor; official organ of the Nebraska State Medical Association)\nPartners Named: DR. JOHN PRENTISS LORD / DR. FREDERICK RUSTIN\nPractice Card: "DRS. LORD AND RUSTIN — Practice limited to General Surgery. Paxton Block, Sixteenth and Farnam Streets, Omaha, Neb. Office hours, afternoons and by appointment."\nAudit Note: Advertising copy (no claim of personal authorship); repeated near the March 1904 issue (PDF p. 94).',
            personId: 'frederick-rustin',
            layout: 'wide'
          }
        ]
      },
      {
        id: 'ch3-1908-tragedy',
        heading: 'Farnam Street, September 2, 1908',
        blocks: [
          {
            type: 'paragraph',
            text: 'Around 6:30 p.m. on Tuesday, September 1, 1908, Frederick and Grace dined at their Farnam Street home (printed as 4106 or 4108 Farnam), then walked with one of their daughters to Fortieth and Farnam Streets. “Fred, kiss me goodbye and come in early,” Grace recalled saying at the coroner’s inquest as he kissed the child and mentioned an appointment with Charles E. Davis. He telephoned about 10:30 p.m. to say he was leaving his office. Around three o’clock the next morning, gunfire woke Grace. Seeing no one in the street, she ran downstairs to find Frederick seated on the front porch with a gunshot wound to the abdomen. At the September 8 inquest she testified that he told her, “A man shot me” (an earlier September 3 police-mediated report printed “I’ve been shot”). Helped inside by Grace and a servant, he was rushed to Clarkson Memorial Hospital, where Drs. Lord and Langfeld operated. Dr. Frederick Rustin died at 7:00 a.m. on September 2, 1908, at thirty-eight. That evening the *Omaha Daily News* ran a page-one box: “LAST OF THREE BROTHERS TO MEET UNTIMELY DEATH.”'
          },
          {
            type: 'plate',
            id: 'ch3-plate-three-brothers',
            filename: 'frederick-rustin-1908-three-brothers.jpg',
            title: '“Last of Three Brothers to Meet Untimely Death” (1908)',
            year: '1908',
            caption: 'Page-one feature in the *Omaha Daily News*, September 2, 1908, recalling the premature deaths of Capt. Charles B. Rustin and all three of his sons — Henry, Wilkins, and Frederick.',
            credit: 'The Omaha Daily News',
            citation: 'The Omaha Daily News, Sept. 2, 1908, p. 1',
            transcript: '### THE OMAHA DAILY NEWS — SEPTEMBER 2, 1908 (PAGE 1 BOXED FEATURE)\nHeadline: LAST OF THREE BROTHERS TO MEET UNTIMELY DEATH\n### VERBATIM TEXT\n> "Dr. Rustin was the last of three sons of the late Captain C. B. Rustin, and his tragic death this morning recalls the fact that all of them met untimely deaths."\n> "Henry Rustin, an elder brother, an electrical engineer, contracted quick consumption and died a few years ago."\n> "Wilkins Rustin, another brother, died of injuries sustained while being hazed at Yale college. He had been blindfolded and ran into a wagon tongue, which penetrated his abdomen."\n> "Dr. Rustin’s mother, Mrs. C. B. Rustin, and one sister, Mrs. J. M. McIntosh, wife of a prominent New York attorney, are the only surviving relatives besides his wife and two daughters."\n> "Mrs. Frederick Rustin was Miss Grace Howe [How] of Haverhill, Mass., and it was while visiting relatives in this city about twelve years ago that she met Dr. Rustin. The wedding was held in the Massachusetts city."\n> "Colonel C. B. Rustin, father of the dead physician, met his death in Alaska. While on the way there he contracted pneumonia and died soon after landing. His body was brought to Omaha for burial."',
            personId: 'frederick-rustin',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'No pistol was found, yet police initially favored suicide and misprinted the caliber as .38. On Saturday, September 5, the Rev. T. J. Mackay officiated at All Saints Episcopal Church before burial at Forest Lawn, where Grace stood composed beside Frederick’s aged mother. Three days later, County Attorney James P. English questioned Grace for seventy-five minutes at the coroner’s inquest. She testified candidly that rent was past due and that Frederick’s life-insurance load — estimated in press accounts at $75,000, later $78,000 — felt heavy, yet replied “Never, when he was in his own mind” when asked about suicide. Autopsy surgeon Dr. W. R. Lavender recovered an 86-grain .32-caliber bullet with slight vest scorching (gun within twelve inches) and later testified the wound could not have been self-inflicted.'
          },
          {
            type: 'paragraph',
            text: 'That afternoon witness Abbie C. Rice (alias Leona Bunnell) alleged a bizarre “suicide by proxy” pact, claiming Frederick had tried to get her to shoot him to preserve his insurance and, when her nerve failed three times, had turned to Charles Edward Davis, brother of First National Bank vice president F. H. Davis. On Wednesday afternoon, September 9 (reported September 10), the coroner’s jury found the fatal shot had been fired by some man with intent to kill, judged the shooter unproved, and urged investigating Charles Davis. Arrested and freed on $5,000 bond, Davis went on trial before Judge Sears in December. Judge Sears admitted Grace’s testimony of “A man shot me.” Under fierce cross-examination — “Widow Rustin Is Cool,” the *Morning Oregonian* reported — Grace fielded policy questions and refused to interpret indistinct murmurs (“Polly, oh, Polly,” a name Rice later admitted writing on her own office letter). Servant Hannah Dineen testified to seeing a man resembling Davis near Fortieth and Farnam at 10:15 p.m. before collapsing on the stand; watchman Benjamin A. Pease described a 4:30 a.m. sighting. After thirteen hours of deliberation, foreman G. W. Barber delivered a unanimous acquittal at 6:14 a.m. on December 10, 1908. The criminal case ended without naming the killer.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Two Verdicts — Coroner’s Jury & District Court (1908)',
            text: [
              '“We are clearly of the opinion that the shot was fired by some man with the intention of producing death. Also as to the manner of how or by whom the shot was fired, it is our opinion that the evidence is too indefinite to ascertain...” — Coroner’s Jury Verdict (Sept. 9), *Morning World-Herald*, Sept. 10, 1908',
              '“We, the jury duly empanelled and sworn to well and truly try and true deliverance make, between the state of Nebraska and Charles E. Davis, the prisoner at the bar, do find the defendant not guilty. — G. W. BARBER, Foreman.” — *Omaha Evening Bee*, Dec. 10, 1908'
            ],
            author: 'Douglas County Coroner’s Jury & State v. Charles E. Davis Trial Jury',
            date: 'September 9 (published Sept. 10) & December 10, 1908',
            source: 'Morning World-Herald (Omaha), Sept. 10, 1908, p. 1; The Omaha Daily Bee (Evening), Dec. 10, 1908, p. 1',
            copyrightNote: 'Public domain (published 1908)'
          },
          {
            type: 'archivistNote',
            title: 'Reading the 1908 Press Record With Precision',
            status: 'context',
            summary: 'All 1908 courtroom accounts are reporter-mediated press coverage without a certified stenographic transcript; local Omaha issues resolve wire-service discrepancies.',
            body: [
              'Fourteen *Omaha Daily Bee* issues (September 3 – December 11, 1908) and accompanying Omaha and Oregon dispatches supply the contemporary record without a certified court transcript, reproduced check, or signed note. Key distinctions remain preserved: (1) September 3 police coverage printed “.38-caliber” and “I’ve been shot,” whereas Dr. Lavender’s autopsy established an 86-grain .32-caliber bullet and Grace’s September 8 inquest (published September 9) and December 2 trial testimony gave “A man shot me”; (2) the local December 3 *Bee* corrects the same day’s *Morning Astorian* wire by assigning the 10:15 p.m. sighting to servant Hannah Dineen and a 4:30 a.m. sighting to watchman Benjamin A. Pease (neither to Grace); (3) press figures of $75,000 or $78,000 reflect witness estimates, not actual payouts; and (4) several papers misprinted “Frederick T. Rustin.” Neither the 1908 acquittal nor the later civil verdicts identified the shooter.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch3-louisville-and-pentucket',
        heading: 'Louisville to Pentucket',
        blocks: [
          {
            type: 'paragraph',
            text: 'On December 8, 1908, Grace took nine-year-old Jennette and seven-year-old Mary east to her parents in Haverhill, though the 1910 census found all three back in Omaha with seventy-five-year-old Mary W. Rustin while Grace pressed her case in civil court. Five accident insurers — Aetna Life, Employers’ Liability, Travelers, Casualty Company of America, and Fidelity and Casualty — refused payment, alleging suicide. With Omaha attorney T. J. Mahoney and Louisville counsel W. Marshall Bullitt, Grace filed consolidated suits for $33,170 in Louisville, Kentucky, in March 1909. On November 15, 1910, after an eight-day trial where the *Omaha Daily News* noted she sat composed through every argument, press dispatches tallied her victory in shifting totals: the November 15 *News* headlined $31,200 (while printing “$10,000 each” for Aetna and misprinting Fidelity and Casualty as “Philadelphia Casualty”), the November 16 *Omaha Daily Bee* reported $38,000, and the November 19 *Bee* — citing the *Louisville Courier-Journal* — itemized the $31,200 original demands ($11,200 Aetna plus four $5,000 policies) alongside a $33,020 itemized verdict (summarized as $33,000 plus roughly $4,000 in interest, including $5,870 against Travelers matching the appellate record). On December 10, 1912, Chief Justice Hobson of the Kentucky Court of Appeals affirmed her judgment against four appealing insurers — Aetna Life, Casualty Company of America, Fidelity and Casualty, and Travelers — in *Aetna Life Insurance Co. v. Rustin* (151 Ky. 103; rehearing denied February 4, 1913, 152 Ky. 42), while on June 5, 1915, the Nebraska Supreme Court reversed a separate district-court award on a lapsed Aetna life policy (98 Neb. 426).'
          },
          {
            type: 'plate',
            id: 'ch3-plate-verdict-31200',
            filename: 'grace-rustin-1910-verdict-31200.jpg',
            title: '“Mrs. Rustin Gets $31,200 Insurance” — Louisville Verdict (1910)',
            year: '1910',
            caption: 'Front-page dispatch in the *Omaha Daily News*, November 15, 1910, headlining Grace How Rustin’s Louisville jury award at $31,200 (the November 16 *Omaha Daily Bee* reported $38,000, and the November 19 *Bee* itemized a $33,020 verdict plus roughly $4,000 in interest); four insurers’ appeals were affirmed in December 1912 (*151 Ky. 103*).',
            credit: 'The Omaha Daily News',
            citation: 'The Omaha Daily News, Nov. 15, 1910, Front Page (p. 1, col. 7)',
            transcript: '### THE OMAHA DAILY NEWS — TUESDAY, NOVEMBER 15, 1910 (FRONT PAGE, P. 1, COL. 7)\nHeadline: MRS. RUSTIN GETS $31,200 INSURANCE\nSubhead: Widow of Dr. Frederick Rustin Awarded Accident Indemnity — GIVEN FULL AMOUNT — Trial at Louisville, Lasting Eight Days, Ended This Morning\nDateline: Louisville, Ky., Nov. 15\n### VERBATIM SUMMARY\n> "Mrs. Grace Rustin, widow of Dr. Frederick T. Rustin, who was found dying from a bullet wound on the porch of his home in Omaha two years ago, will receive the full amount of accident insurance, $31,200, carried by her husband, according to the verdict of a jury this morning."\n> "Mrs. Rustin was in the courtroom during the whole of the arguments and appeared composed."\n### CONSOLIDATED POLICIES AS PRINTED (COL. 7)\nAetna Life Insurance company: $10,000 [printed "$10,000 each"; Nov. 19 Bee gives $11,200]\nEmployers’ Liability society: $5,000\nPhiladelphia Casualty company [sic — Nov. 16/19 Bee & 151 Ky. 103 name Fidelity & Casualty Company of New York]: $5,000\nTravelers’ Insurance company: $5,000\nCasualty Company of America: $5,000\nAudit Note: Corrected directly from col. 7 pixels against an upstream transcript conflation; the Nov. 15 News’s itemized lines sum to $30,000 against its own $31,200 headline, whereas the Nov. 19 Bee (citing the Louisville Courier-Journal) reconciles the $31,200 original demands ($11,200 Aetna + four $5,000 policies) alongside a $33,020 itemized verdict plus roughly $4,000 in interest.',
            personId: 'grace-frances-how',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Mary Elizabeth Wilkins Rustin lived out her widowhood in Omaha until her death on August 3, 1922. By then, Grace and her daughters had relocated to Charlottesville, Virginia — lodging with Russell Bradford and his wife Laura in the 1920 census before Grace purchased a $25,000 home on Meadowbrook Hills that she named “Pentucket,” sharing it in 1930 with Jennette and eighty-three-year-old widowed aunt Janette D. Hale. There, in the shadow of the University of Virginia, younger daughter Mary met St. Paul’s Memorial Church rector Noble Cilley Powell. Grace died at Pentucket on January 12, 1943, at seventy-one; Bishop Noble C. Powell and the Rev. Stephen Davenport conducted her service at St. Paul’s before removal to Haverhill, Massachusetts.'
          },
          {
            type: 'paragraph',
            text: 'Elder daughter Jennette How Rustin remained in Charlottesville for four more decades. Her 1985 *Daily Progress* obituary records studies in Paris, Miss Wheeler’s School in Providence, Vassar College, the University of Pennsylvania — where the 1924 *Women’s Yearbook* lists her as a School of Education freshman at 2105 Chestnut Street with home address “University, Va.” — and a master’s degree from UVA. Serving as parish secretary of St. Paul’s Memorial Church, president of the Albemarle Garden Club, and chair of the Garden Club of Virginia’s Daffodil Test Committee (still commemorated by the annual Jennette H. Rustin Trophy), she spent her final two years in Lutherville, Maryland, near nephews Philip and Dr. Thomas H. Powell, and died on February 7, 1985, at eighty-five.'
          },
          {
            type: 'archivistNote',
            title: 'Jennette How Rustin’s University Records & 1942 Smithsonian Lead',
            status: 'open-lead',
            summary: 'Her 1985 obituary confirms February 7, 1985 death and New Canaan birthplace; UPenn graduation and UVA thesis records await university rolls.',
            body: [
              'Jennette How Rustin’s February 10, 1985 *Daily Progress* obituary corrects earlier “November 1985” notes to February 7, 1985 in Lutherville, Maryland, and confirms New Canaan, Connecticut, as her 1899 birthplace (reconciling 1900, 1910, 1930, and 1940 censuses against the 1920 Albemarle enumerator’s erroneous “Nebraska” entry).',
              'The 1924 University of Pennsylvania *Women’s Yearbook* (pp. 133, 143, 145) verifies School of Education freshman enrollment only — it does not prove graduation, degree, or the UVA thesis reported in 1985. Separately, Smithsonian Institution Archives RU 7335 (S. Stillman Berry Papers, Box 8, folder “Rud-Rus, general”) indexes a 1942 horticultural item under “Jeannette H. Rustin,” remaining an unconfirmed lead pending physical inspection.'
            ],
            defaultOpen: false
          },
          {
            type: 'crossRef',
            targetChapter: 4,
            text: 'Younger daughter Mary Wilkins Rustin’s Charlottesville wedding to “Parson” Noble Cilley Powell in 1924 opens Chapter 4, “Nashville, Richmond & the Cathedral.”'
          }
        ]
      }
    ],
    sources: {
      summary: 'Grounded in 1849 Rutland probate records, 1850–1940 federal censuses, 1890–91 Woodbury County history, Massachusetts and Virginia vital registers, Henry B. Rustin’s 1901–04 exposition writings and electrical press, Phillips Academy and Spalding baseball records, 1908–12 Omaha and Kentucky legal coverage, and Charlottesville press.',
      items: [
        { label: 'District of Rutland Probate Records Vol. 22 & Rutland Weekly Herald (1849)', detail: 'Feb. 6 & 9, 1849 guardianship & Assignment to Heirs (pp. 597, 609–610); Mar. 28, 1849 Rutland Weekly Herald, p. 3', url: '' },
        { label: 'U.S. Federal Censuses (1850–1940)', detail: 'Mt. Holly, VT & Keosauqua, IA (1850); Sioux City, IA (1860); Omaha, NE (1880, 1900, 1910); Albemarle Co. / Charlottesville, VA (1920, 1930, 1940)', url: '' },
        { label: 'Nebraska Legislative Manual (1875) & Congressional Record (May 3, 1880)', detail: 'Senator C. B. Rustin (District 5, smelter) & Omaha Board of Trade branch-mint memorial', url: '' },
        { label: 'Woman’s Board of Missions of the Interior Annual Reports (1891, 1894, 1895)', detail: 'Mrs. C. B. Rustin, secretary of Omaha First Congregational Church auxiliary', url: '' },
        { label: 'Iowa Frontier Histories & 1916 Blue Book of Nebraska Women', detail: 'Prof. J. S. Shoup, History of the Counties of Woodbury and Plymouth, Iowa (1890–91, pp. 100–103); Annals of Iowa (Oct. 1902, p. 504); Winona Evans Reeves, The Blue Book of Nebraska Women (1916, pp. 138–139)', url: '' },
        { label: 'Henry B. Rustin Exposition Writings, Trade Press & AIEE Records (1898–1906)', detail: 'Omaha Daily Bee (June 1, 1898); 1901 Buffalo Art Hand-Book (pp. 23–24); Electrical World & Engineer (Sept. 7, 1901); Evening World-Herald (Nov. 9, 1901); Wakefield 1903 Omaha report (UNL); Western Electrician (1898–1904, incl. Nov.–Dec. 1903, Apr. & Nov. 1904); Senate Doc. 202 (Walter B. Stevens letter, Mar. 23, 1905, pp. 114–116); St. Louis Authentic Guide (1904); AIEE Vols. XVII–XXV; Morning World-Herald (Feb. 28, 1906)', url: '' },
        { label: 'Andover, Yale & Omaha Medical Records of Dr. Frederick Rustin (1890–1904)', detail: 'The Phillipian (1890–91); Spalding’s Base Ball Guides (1895, 1896); Welch & Camp (1899); Haverhill Marriage Register (June 14, 1898); Presbyterian Hospital Reports (1898, 1900); Creighton Medical College Bulletins (1900–04); Western Medical Review (Jan. & Mar. 1904)', url: '' },
        { label: '1908 Omaha Shooting, Trial & 1910–15 Insurance Litigation', detail: 'Omaha Daily Bee (14 issues, Sept. 3–Dec. 11, 1908; Nov. 16 & 19, 1910); Omaha Daily News (Sept. 2 & 9, 1908; Nov. 15, 1910); Morning World-Herald (Sept. 10, 1908); Aetna Life Ins. Co. v. Rustin, 151 Ky. 103 (1912) & 152 Ky. 42 (1913); 98 Neb. 426 (1915)', url: '' },
        { label: 'Charlottesville Records of Grace & Jennette Rustin (1924–85)', detail: 'UPenn Women’s Yearbook (1924); VA Death Cert & Daily Progress (Jan. 12, 1943); Daily Progress (Feb. 10, 1985); Garden Club of Virginia Jennette H. Rustin Trophy', url: '' }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
