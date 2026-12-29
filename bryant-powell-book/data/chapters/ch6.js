(function (global) {
  'use strict';
  var B = global.BOOK_DATA = global.BOOK_DATA || {
    frontMatter: null,
    chapters: {},
    backMatter: null
  };

  B.chapters[6] = {
    id: 'ch6',
    number: 6,
    part: 2,
    title: 'Wings Over Omaha, Berlin & Iwo Jima',
    subtitle: 'Test Pilots, a Fallen Wofford Poet, a Medal of Honor Gunboat, and the Road to Towson',
    eraSpan: '1904–2019',
    personIds: [
      'fred-bryant-jr',
      'martha-wooten-bryant',
      'ralph-sherwood-bryant',
      'malcolm-m-bryant',
      'odie-boone-herring',
      'mary-pride-harris-herring',
      'rufus-geddie-herring',
      'fred-bryant-iii',
      'mary-herring-bryant',
      'abbie-herring-rose',
      'alan-m-rose',
      'bud-herring',
      'barbara-herring-thompson'
    ],
    epigraph: {
      text: 'The average layman thinks the test flight is a joy ride, whereas it is anything but that.',
      attribution: 'Frederic Morse Bryant Jr.',
      source: 'The Martin Marauder (Omaha), August 27, 1943, p. 3'
    },
    lineageRibbon: {
      title: 'How This Chapter Connects to Ric',
      anchor: 'Ric Bryant',
      caption: 'South Carolina flyers and North Carolina dealers converge in Towson, Maryland, where Fred Bryant III marries Mary Herring.',
      paths: [
        {
          branch: 'Bryant (SC → Omaha → Towson)',
          nodes: [
            { label: 'Frederick I & Lillie', dates: 'Ch. 5', inChapter: false },
            { label: 'Frederic M. Bryant Jr.', dates: '1904–1990', personId: 'fred-bryant-jr', inChapter: true, note: 'm. Martha Inez Wooten' },
            { label: 'Fred Bryant III', dates: 'b. c. 1933', personId: 'fred-bryant-iii', inChapter: true, note: 'm. Mary Herring' },
            { label: 'Ric', dates: 'Ch. 7', personId: 'ric-bryant', inChapter: false, isAnchor: true }
          ]
        },
        {
          branch: 'Herring (Roseboro → Towson)',
          nodes: [
            { label: 'Adrian & Rosa Myrtle', dates: 'Ch. 5', inChapter: false },
            { label: 'Odie Boone Herring', dates: '1904–1982', personId: 'odie-boone-herring', inChapter: true, note: 'm. Mary Pride Harris' },
            { label: 'Mary (Herring) Bryant', dates: 'b. c. 1933', personId: 'mary-herring-bryant', inChapter: true, note: '2nd cousin 1× rem.: R. G. Herring' },
            { label: 'Ric', dates: 'Ch. 7', personId: 'ric-bryant', inChapter: false, isAnchor: true }
          ]
        }
      ]
    },
    sections: [
      {
        id: 'ch6-opening',
        heading: null,
        blocks: [
          {
            type: 'paragraph',
            dropCap: true,
            text: 'In April 1904, two boys were born a single day and sixty miles apart in the Carolinas: Odie Boone Herring in Clinton on April 6, and Frederic Morse Bryant Jr. in Wilmington on April 7. Between those Carolina springs and the 1955 Towson engagement that united their children stood half a century of movement and war — a self-taught test pilot flying the *Enola Gay* out of Omaha, a Wofford College poet lost returning from Berlin, an Army brother serving across four theaters, and a Roseboro second cousin holding a burning rocket gunboat off Iwo Jima.'
          },
          {
            type: 'paragraph',
            text: 'Frederic Jr. — who dropped the “k” from his father Frederick’s name, launching the four-generation spelling carried through Frederic III, Ric, and Freddy — attended Clemson Agricultural College (now Clemson University) for one year (confirmed by both his 1940 and 1950 censuses), worked at the Marion post office, and managed a coal yard in Camden before chasing aviation at Brooks Field, Texas, in spring 1929, where he left before completing flight training (recalled in conflicting 1985 and 1988 interviews as either having soloed or nearly soloed) for lacking two full college years. Returning to Camden, he added an ice house to the fuel business, bought a World War I biplane, and taught himself to fly. In November 1929, at the Kershaw home of the bride’s aunt and uncle, Dr. and Mrs. W. C. McDowell, Rev. G. P. Watson married Frederic Jr. to Martha Inez “Inez” (Wooten) Bryant (1906–January 30, 1998) of Clarkton, North Carolina and Florence, who had studied two years at the University of South Carolina (active in the Collegiate Club, where a March 1927 Columbia newspaper listed her as vice-president) and taught school before marriage. After a motor trip to Asheville, the couple returned to Camden — enumerated in 1940 at 1518 Fair Street with young Fred (7), Karen (1), and Inez’s younger brother John H. Wooten lodging alongside them — before Frederic spent two wartime years in Canada (Toronto and Chatham, New Brunswick, where Inez hosted younger wartime couples) as civilian contract chief test pilot and operations manager for Royal Canadian Air Force training.'
          },
          {
            type: 'paragraph',
            text: 'A June 9, 1943 margin note on Frederic Jr.’s signed 1942 draft card records his pivotal wartime command: “Flight Operations Mgr. & Chief Test Pilot. c/o Glenn L. Martin Nebr. Co., Omaha, Nebraska.” Remembered in later profiles for a B-26 spin recovery dubbed “Bryant’s Spinner” during Martin flight-testing in Maryland before his transfer to Nebraska, he oversaw functional flight-testing at Martin-Nebraska of B-26 Marauders and then B-29 Superfortresses. Quoted in the plant paper *The Martin Marauder* on August 27, 1943, he noted that flying untried bombers was “anything but” a “joy ride.” In July 1944 he survived an Omaha traffic collision en route from 5113½ Cuming Street, and in January 1945 he told the Omaha Chamber of Commerce Aerial Transportation Committee that unless Omaha planned another major airport early, “she may be completely by-passed by major transportation companies.”'
          },
          {
            type: 'paragraph',
            text: 'Among the Martin-Nebraska B-29s tested by Bryant’s crew in 1945 was the *Enola Gay*. Forty years later, on June 20, 1985, the Myrtle Beach *Sun-News* printed the 1945 crew photograph taken in front of the bomber — Bryant centered in the second row in civilian clothes — as the surviving crew held a reunion at St. John’s Inn and Bryant prepared his book, *Memoirs of a Test Pilot* (family papers reside in Winthrop University’s Accession 546). Postwar ties brought Frederic and Inez to Kingston Road in Towson’s Stoneleigh neighborhood before a 1970s retirement to Murrells Inlet, South Carolina. Frederic Jr. died on October 20, 1990 (buried in Marion’s Rose Hill Cemetery); Inez, an accomplished landscape painter and member of the DAR and Colonial Dames XVII Century, returned to Towson and died at ninety-one on January 30, 1998.'
          },
          {
            type: 'plate',
            id: 'ch6-plate-enola-gay',
            filename: 'fred-bryant-jr-1985-enola-gay-reunion.jpg',
            title: 'Enola Gay Flight-Test Crew & Reunion — Myrtle Beach Sun-News (June 20, 1985)',
            year: '1985',
            caption: 'Reproducing the 1945 photograph of the Martin-Nebraska flight-test crew before the B-29 Enola Gay (with Chief Test Pilot Frederic Morse Bryant Jr. centered in the second row in civilian clothes), this June 20, 1985 Myrtle Beach Sun-News feature reports their reunion.',
            credit: 'The Sun News (Myrtle Beach, S.C.), June 20, 1985, p. 4-A',
            citation: 'The Sun News (Myrtle Beach, SC), June 20, 1985, p. 4-A (Newspapers.com)',
            transcript: '### THE SUN NEWS • MYRTLE BEACH, JUNE 20, 1985, P. 4-A\nHeadline: Test crew for B-29 airplane used in Hiroshima bombing to meet here\nSubject: Fred Bryant, 81, of Murrells Inlet (shown center, second row in civilian clothes in the 1945 Martin-Nebraska flight test crew photo before the Enola Gay)\nEducation reported: One year at Clemson (left Brooks Field, Texas after soloing because two years of college were required — corroborated by 1940 C-1 and 1950 C 1 census entries)\nPre-Omaha work: Marion post office, Camden ice and fuel business, personal WWI biplane, and two years as RCAF civilian contract chief test pilot and operations manager in Canada\nReunion: Martin-Nebraska crew gathering at St. John’s Inn, Myrtle Beach; Bryant planning a flying memoir',
            personId: 'fred-bryant-jr',
            layout: 'wide'
          },
          {
            type: 'archivistNote',
            title: 'Documentary Notes on Frederic Jr. & Inez Wooten Bryant',
            status: 'verified',
            summary: 'Primary registrations and censuses settle minor date and education discrepancies in later press.',
            body: [
              'Frederic Jr.’s signed 1942 draft card confirms April 7, 1904 in Wilmington, N.C. (correcting April 4 summaries and a 1988 profile printing age 82). Both 1940 (C-1) and 1950 (C 1) censuses confirm one year at Clemson, refuting the Oct. 21, 1990 Columbia State claim of a “1923 graduate”; the 1923–24 Clemson Catalogue (pp. 202–203) enters “Bryant, F. M. (E)” without a scholarship marker (uncorroborating his 1990 obituary’s scholarship claim), and his Brooks Field memory conflicts between 1985 (“learned to solo”) and 1988 (“almost ready to solo… had never soloed”) interviews. Alongside his 1985 *Sun News* summary, the contemporary Oct. 1943 *The Martin Star* (Vol. II, No. 9, p. 2) outlines his wartime progression: 1940–42 Toronto/Chatham Air Observers’ School instructor and Flight Commander, summer 1942 Martin Baltimore test pilot, and May 1943 transfer to Martin-Nebraska.',
              'Kershaw Marriage File 6685 dates the wedding to Nov. 9, 1929 versus Nov. 16 (“high noon Saturday”) in the Nov. 18 State dispatch. For Inez, USC’s Mar. 11, 1927 *Gamecock* names Margaret Rasor rather than Inez as Collegiate Club vice-president for the same bridge party; a 1922 Hemingway School recitation notice is a probable match, and Jan. 30, 1929 Florence items placing a “Miss Inez Wooten” teaching at Whiteville remain unconfirmed leads.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch6-ralph-and-mac',
        heading: 'The Wofford Poet Over Berlin & the Soldier in Four Theaters',
        blocks: [
          {
            type: 'paragraph',
            text: 'Eleven years younger than Frederic Jr., brother Capt. Ralph Sherwood Bryant (August 14, 1915, Huntington, Georgia–April 29, 1944) carried grandmother Adelaide Sherwood’s surname and emerged as the writer of the family. At Wofford College (A.B., Class of 1937, pictured in *The Bohemian* separately from Marion classmate Evander Cullen Bryant), Ralph served as Assistant and Contributing Editor of *The Wofford College Journal* (1934–1937). His undergraduate work paired wit with quiet gravity: “Egoist” (May 1936) told of a proud student who withholds flowers after an accident until his love dies asking for them; “Summer Evening” (December 1936) listened to a mockingbird at dusk; and “Paradise Garden” (February 1937) wove Spanish dialogue into a California fable. Most haunting was “Refrain” *(With Apologies to “In Flanders’ Field”)*, winner of the *Journal*’s February 1936 poetry prize.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'From “Refrain” (With Apologies to “In Flanders’ Field”)',
            text: [
              'We are the live. Short years ago',
              'We rose to view the wreck below,',
              'Pledged and re-pledged to war no more,',
              'And live like men.'
            ],
            author: 'Ralph S. Bryant (Wofford Class of 1937)',
            date: 'February 1936',
            source: 'The Wofford College Journal, Vol. 46, No. 3 (February 1936), p. 7',
            copyrightNote: 'Brief fair-use quotation (4 of 15 lines); The Wofford College Journal, Vol. 46, No. 3 (Feb. 1936), p. 7'
          },
          {
            type: 'paragraph',
            text: 'In the poem’s closing lines, the twenty-year-old junior contrasted parade brass horns with a quiet sigh almost lost beneath the crowd — an aged mother whose misty eyes saw Flanders’ Fields. After winning a May 1937 graduate trustee scholarship to Southern Methodist University, Ralph completed his M.A. in summer 1938 and chaired the Spanish Department at Georgia Military College in Milledgeville (where his October 1940 draft card recorded him at six feet one and 155 pounds). He stood as groomsman at brother James Edward’s May 1939 Marion wedding (while brothers Frederic Jr. and Richard sang “O Sole Mio”), enlisted in June 1941, earned his wings and commission in February 1942, instructed at Shaw Field, married Gleaves Fields (reported as August 17, 1943), and deployed overseas on February 4, 1944 with the 786th Bomb Squadron, 466th Bomb Group.'
          },
          {
            type: 'plate',
            id: 'ch6-plate-ralph-portrait',
            filename: 'ralph-sherwood-bryant-portrait.jpg',
            title: 'Capt. Ralph Sherwood Bryant, USAAF',
            year: 'c. 1942–44',
            caption: 'Archival USAAF officer portrait of Capt. Ralph Sherwood Bryant (O-437192), Wofford Class of 1937 poet, Georgia Military College Spanish chairman, and Eighth Air Force command pilot lost on April 29, 1944.',
            credit: 'Fold3 / Family Archive',
            citation: 'Archival USAAF Officer Portrait — Capt. Ralph Sherwood Bryant (Fold3 / Family Archive)',
            transcript: '### PORTRAIT\nDescription: Man in uniform with collar insignia.\n[Attributed to Ralph Sherwood Bryant. No visible caption or date.]',
            personId: 'ralph-sherwood-bryant',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'On April 29, 1944, Capt. Ralph S. Bryant flew in the Command slot aboard a 564th Bomb Squadron (389th Bomb Group) Pathfinder aircraft, B-24H #41-28784, alongside pilot 1st Lt. Alfred H. Locke and navigator 1st Lt. Kenneth O. Reed to lead the 96th Combat Bomb Wing to Berlin. Missing Air Crew Report 5473 preserves 1st Lt. John W. Hortenstine’s eyewitness account of the flight home.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Eyewitness Report of the Loss of B-24H #41-28784',
            text: 'Generator trouble developed soon after take off. The entire electrical system was impaired. The heating system in the flying suits were useless. Over the target an engine was knocked out by flak, and there was other battle damage. The ship led the formation over the target, but dropped out on the return trip. A fuel reading revealed that fuel was low, so orders for ditching were carried out. The plane was ditched about 30 miles from the English coast.',
            author: '1st Lt. John W. Hortenstine (as told to 1st Lt. John P. Cuff)',
            date: 'May 26, 1944 (recounting April 29, 1944)',
            source: 'NARA Missing Air Crew Report (MACR) 5473, B-24H #41-28784, Page 4',
            copyrightNote: 'Public domain — U.S. federal military record (NARA MACR 5473, 1944)'
          },
          {
            type: 'paragraph',
            text: 'British Rescue Motor Launch RML 498 (entered as “Royal Marine Launch #498” in MACR 5473) picked up seven survivors within an hour, but five of the twelve crewmen — including Capt. Ralph Bryant and 1st Lt. Kenneth Reed — were lost. When word reached mother Lillie McMillan Bryant on Evans Street in May 1944, her six surviving sons were scattered from Omaha to North Africa, Camp Peary, and the Pacific. Marion held a May 28 Methodist memorial service with the State Guard, flag presentation to widow Gleaves Fields Bryant, and an original tribute poem by C. A. Willcox Jr. Under General Orders #453 (June 12, 1944), Ralph received the posthumous Silver Star (presented alongside his Air Medal to his widow at a Florence AAF retreat ceremony reported in late December 1944), as well as the Purple Heart, and lies at Cambridge American Cemetery (Plot A, Row 5, Grave 32).'
          },
          {
            type: 'plate',
            id: 'ch6-plate-ralph-silver-star',
            filename: 'ralph-bryant-1944-silver-star-card.jpg',
            title: 'Official USAAF Posthumous Silver Star Award Card (June 12, 1944)',
            year: '1944',
            caption: 'Official Eighth Air Force decoration card recording the posthumous Silver Star awarded to Capt. Ralph S. Bryant (O-437192) of Marion, S.C., under General Orders #453.',
            credit: 'National Archives / Army Air Corps Museum',
            citation: 'USAAF Award Cards — Silver Star Decoration, G.O. #453, Hq. 8th Air Force, June 12, 1944 (NARA / Army Air Corps Museum)',
            transcript: '### SILVER STAR DECORATION • OFFICIAL USAAF AWARD CARD\nRecipient: BRYANT, RALPH S. (O-437192), Captain, Air Corps\nAuthority: G.O. #453, Hq. 8th Air Force, June 12, 1944\nNotation: Posthumously\nHome of record: Marion, S.C.',
            personId: 'ralph-sherwood-bryant',
            layout: 'wide'
          },
          {
            type: 'paragraph',
            text: 'The brother serving in North Africa when Ralph fell was second son Maj. Malcolm McMillan “Mac” Bryant Sr. (July 14, 1905–December 9, 2000). Born in Wilmington, Mac served in the U.S. Army across North Africa, Italy, Germany, and Korea before retiring as Major in 1959. Stationed at Fort Bragg as Captain, he stood as best man for his son’s December 16, 1950 Camden wedding, where *The State* noted “antique candelabras brought from Germany by Captain Bryant” lining the choir rails. Married fifty-six years to Catherine DeLoache (and later fifteen years to Margaret McKenzie Harris), Mac corresponded with Frederic Jr. in Winthrop’s Accession 546 and lived to ninety-five in Murrells Inlet.'
          },
          {
            type: 'archivistNote',
            title: 'Wofford Attribution, Degree Dates & Wartime Leads',
            status: 'verified',
            summary: 'Primary college and military records verify Ralph and Mac’s careers while keeping three minor items caveated.',
            body: [
              'Ralph Bryant: Contemporary Wofford College Journal mastheads separate Contributing Editor R. S. Bryant from Circulation Manager Cullen Bryant, while a Dec. 1935 editorial “This and That” signed only “R. S. B.” remains probable authorship. The 1937 Bohemian and Sept. 4, 1938 Macon Telegraph confirm his 1937 Wofford A.B. and 1938 SMU M.A. against the Dec. 28, 1944 Sumter Item’s two-year shift; his Aug. 17, 1943 marriage awaits a civil return.',
              'Mac Bryant: A Dec. 16, 1940 Wilmington Star-News notice quoting “Lieutenant Malcolm M. Bryant, officer in charge of Camp Pender” on CCC transfers remains an unconfirmed lead pending 1940 CCC rosters.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch6-iwo-jima-moh',
        heading: 'Fire Support Off Iwo Jima: Lt. Cmdr. Rufus Geddie Herring',
        blocks: [
          {
            type: 'paragraph',
            text: 'Ten months after Berlin, Roseboro second cousin Lt. Cmdr. Rufus Geddie Herring, USNR (June 11, 1921–January 31, 1996) — younger son of lumberman Troy Isaiah Herring (Chapter 5) and Susan Geddie Herring — fought an extraordinary close-in action off Iwo Jima. At Davidson College (Class of 1942), “Geddie” chimed in on *The Davidsonian*’s 1939 Thanksgiving football poll (favoring V.M.I. in Winston on neutral ground), finished runner-up for head cheerleader, and served as president of Pi Kappa Phi before signing his February 16, 1942 draft card. Commissioned in the Naval Reserve, Ens. R. G. Herring trained aboard landing craft USS *LCI(L)-449* on Chesapeake Bay, where the October 1943 War Diary records his underway watch.'
          },
          {
            type: 'quote',
            label: 'In Their Own Words',
            title: 'Chesapeake Bay Underway Watch, USS LCI(L)-449',
            text: '8-12 Underway as before. 0846 York Spit Light abeam to port. 0925 New Point Comfort Light abeam to port. 1012 Wolf Trap Light abeam to port. 1148 Smith Point Light abeam to port, course 000° true, speed 2/3, (9.7 knots). — Ens. R. G. Herring, U.S.N.R.',
            author: 'Ens. Rufus Geddie Herring, USNR (approved by CO Lt.(jg) W. V. Nash)',
            date: 'Tuesday, October 5, 1943',
            source: 'National Archives (NARA RG 38), USS LCI(L)-449 War Diary, Oct. 1943, Frame 7',
            copyrightNote: 'Public domain — U.S. Navy operational record (NARA RG 38, 1943); scan does not independently authenticate handwriting'
          },
          {
            type: 'paragraph',
            text: 'Converted into rocket gunboat USS *LCI(G)-449* with Lt.(jg) Herring in command, the ship closed Iwo Jima’s beaches on February 17, 1945 — two days before the landings — to cover Underwater Demolition Teams. Japanese coastal guns hammered *449* at point-blank range; the declassified Battle Casualty Report listed twenty-one men killed (three officers, fifteen sailors, and three observers) and entered Herring first among the seriously injured officers. Critically wounded, Herring propped himself against empty shell cases at the helm, rallied his crew, and held the burning gunboat in firing position.'
          },
          {
            type: 'plate',
            id: 'ch6-plate-lci449-casualty',
            filename: 'rufus-herring-1945-lci449-casualty.jpg',
            title: 'Declassified Battle Casualty Report of USS LCI(G)-449 (Feb. 1945)',
            year: '1945',
            caption: 'Page one of the declassified NARA Battle Casualty Report off Iwo Jima lists twenty-one killed aboard USS LCI(G)-449 and names Lt.(jg) Rufus Geddie Herring first among seriously injured officers.',
            credit: 'National Archives (NARA Action Report / Fold3)',
            citation: 'NARA Declassified Action Report — Battle Casualty Report of U.S.S. LCI(G) 449, p. 1 (Fold3)',
            transcript: '### DECLASSIFIED NARA ACTION REPORT • BATTLE CASUALTY REPORT OF U.S.S. LCI(G) 449 (P. 1)\nSection 1 (Killed in Action): 3 Officers (Lt.(jg) Byron Chow Yarbrough, Ensigns Frederick Cooper Jr. and William Grandin Corkins), 15 Enlisted Men, and 3 Observers/Not Ship’s Company\nSection 2 (Seriously Injured — Officers): HERRING, Rufus Geddie, Lt.(jg), 186240, USNR; Lt.(jg) Robert Jillison Duvall; Ensign Donald Jesse Cromer (followed by 9 seriously injured enlisted men on p. 1)',
            personId: 'rufus-geddie-herring',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Herring became one of fifty-seven U.S. Navy Medal of Honor recipients of World War II — and one of two accredited to North Carolina (alongside fellow Davidson College student PhM2c William D. Halyburton Jr., honored posthumously for Okinawa), making Herring the state’s only surviving WWII Naval recipient and Sampson County’s only Medal of Honor recipient, alongside a Presidential Unit Citation for LCI(G) Group 8. Official Navy photograph NH 104043 shows him wearing the Medal of Honor while shaking hands with Secretary of the Navy James Forrestal as family guests smile behind them. While convalescing he married Navy nurse Lt. Virginia Lee Higgs. Retired from the Navy for disability in 1947, he returned to Roseboro for nearly fifty years of civic leadership — chairing the Sampson County Board of Education, seeing the National Guard Armory named for him in October 1995, and receiving the Order of the Long Leaf Pine shortly before his death on January 31, 1996 at seventy-four.'
          },
          {
            type: 'plate',
            id: 'ch6-plate-moh-presentation',
            filename: 'rufus-herring-1945-moh-presentation.jpg',
            title: 'Medal of Honor Presentation — Official U.S. Navy Photograph NH 104043 (1945)',
            year: '1945',
            caption: 'Official U.S. Navy photograph NH 104043 showing Lt. Rufus Geddie Herring wearing the Medal of Honor as he shakes hands with Secretary of the Navy James Forrestal alongside smiling family guests.',
            credit: 'Naval History and Heritage Command (NH 104043)',
            citation: 'Naval History and Heritage Command, Official U.S. Navy Photograph NH 104043 ("All Hands" Collection, Nov. 1945)',
            transcript: '### OFFICIAL U.S. NAVY PHOTOGRAPH NH 104043 • NAVAL HISTORY AND HERITAGE COMMAND\nBottom archive caption: PRINT REMOVED FROM "ALL HANDS" COLL’N, NOV. 1945\nScene: Lt. Rufus Geddie Herring, USNR (right, wearing Medal of Honor around neck) shaking hands with Secretary of the Navy James Forrestal (left) as three smiling family guests look on',
            personId: 'rufus-geddie-herring',
            layout: 'wide'
          },
          {
            type: 'archivistNote',
            title: 'Operational Logs, Retrospective Profiles & Photographic Boundaries',
            status: 'verified',
            summary: 'Primary Navy and NARA records confirm Herring’s service while excluding graphic or unverified later items.',
            body: [
              'October 1943 watch logs record official operational entries credited to Ens. R. G. Herring without proving individual handwriting. Graphic Navy photo NH 65317 leaves its damaged gunboat unnamed in NHHC’s catalog and is excluded.',
              'Official Apr. 1949–July 1955 USNR Retired Lists enter file 186240 as LT with a blank rank date, clashing with 1947 Lt. Cmdr. accounts, while President Eisenhower’s May 30, 1958 White House reception roster styles him “Lt. Cdr Rufus G. Herring.” His 1996 *News & Observer* obituary erroneously printed “only” North Carolina WWII Naval Medal of Honor recipient and “35” Navy recipients (official CMOHS/NHHC records count 57 WWII U.S. Navy recipients, including two accredited to North Carolina). A May 27, 2016 Davidson College profile cites an undated alumni questionnaire and posthumous Iwo Jima quotes without original interview dates, and an unsigned Dec. 4, 2017 Sampson County highway-naming draft lists wider 1947–50 mayoral dates than the 2016 profile (verify against Roseboro minutes). A Feb. 8, 1939 Davidsonian initiation notice printing “Geddie Herrin” stays provisional.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch6-odie-towson',
        heading: 'A Watermelon Truck to Baltimore: Odie & Mary Pride Herring',
        blocks: [
          {
            type: 'paragraph',
            text: 'Years before the war, Rufus Geddie’s second cousin Odie Boone Herring (April 6, 1904–July 28, 1982) had already blazed the trail from Roseboro to Maryland. Reaching Baltimore in 1924 as a twenty-year-old helper on a watermelon truck, he entered the University of Maryland School of Dentistry freshman class that September (1925 *Terra Mariae*) before returning to North Carolina to attend UNC Chapel Hill (1926–1929 catalogue and *Yackety Yack* rolls). In 1929 he married Roseboro childhood sweetheart Mary Pride (Harris) Herring (October 6, 1907–March 28, 1971), daughter of hardware merchant Avner Rose Harris and Ida M. Harris — whose delayed birth entry shared the same Sampson County Delayed Birth Index sheet with Odie’s (Book 13, pages 178 and 182).'
          },
          {
            type: 'paragraph',
            text: 'After 1930 in Roseboro, Odie and Mary Pride settled on Providence Road in Towson — enumerated in 1940 immediately beside general-store proprietor William Guy, matching Odie’s signed 1942 draft card (“next to Guy’s Store,” spelling his middle name “Boon”) — and raised four Maryland-born children at their 1903 Towson farmhouse, Sleepy Acres. Moving from used-truck sales manager at Jarman Motors on West 29th Street to his own showroom, Odie ran Herring’s Willys-Jeep Co. (“Herring Jeep”) at 2718 Remington Avenue and 310 West 27th Street for thirty-four years until 1980. Mary Pride died on March 28, 1971, with services at Providence United Methodist Church and interment at Dulaney Valley Memorial Gardens; when Odie followed on July 28, 1982 at age seventy-eight (noted in North Carolina’s *Barium Messenger*), *The Baltimore Sun* remembered the charter Towson Lion, Mason, Elk, and Shriner for “doing business on a handshake.”'
          },
          {
            type: 'plate',
            id: 'ch6-plate-odie-willys',
            filename: 'odie-herring-1959-baltimore-willys.jpg',
            title: 'Herring’s Willys-Jeep Co. — Baltimore Yellow Pages (June 1959)',
            year: '1959',
            caption: 'June 1959 Baltimore Yellow Pages listing Odie Boone Herring’s authorized Willys-Jeep sales, service, and parts dealership at 310 W. 27th St. and 2718 Remington Ave.',
            credit: 'Library of Congress (Baltimore Classified Directory, June 1959)',
            citation: 'Chesapeake & Potomac Telephone Co., Baltimore Classified Telephone Directory (June 1959), p. 40 (Library of Congress)',
            transcript: '### BALTIMORE CLASSIFIED TELEPHONE DIRECTORY (YELLOW PAGES) • JUNE 1959, PAGE 40\nCategory: Automobile Agencies & Dealers — New Cars (Cont’d)\nListing 1: Herring Willys-Jeeps Co, 310 W 27th — BElmnt 5-4219\nListing 2: HERRING’S WILLYS-JEEP CO — 310 W 27th (BElmont 5-6271); AUTHORIZED WILLYS-JEEP SALES · SERVICE · PARTS; 2718 Remington Av (BElmont 5-0758)',
            personId: 'odie-boone-herring',
            layout: 'wide'
          },
          {
            type: 'archivistNote',
            title: 'Campus & Commercial Leads for Odie Boone Herring',
            status: 'strong-lead',
            summary: 'Signed records confirm Odie’s Clinton, N.C. birth and 1949–59 Remington Ave. business listings while flagging minor leads.',
            body: [
              'Odie’s 1982 Sun obituary misprinted South Carolina as his birthplace, conflicting with his 1942 draft card (Clinton, N.C.) and Sampson delayed birth index; the 1950 Towson sheet is a crew leader’s practice sheet.',
              'Oct. 15 and Nov. 11, 1949 Baltimore Sun ads (“Odie B. Herring, Used Truck & Auto Exchange”) and the Sept. 1956 Yellow Pages (“O. B. Herring Pres.”) directly confirm Used Truck & Auto Exchange at 2718 Remington Ave.; initials-only entries in the 1927 Yackety Yack, three 1929 Daily Tar Heel dry-cleaners coupon notices, and 1943–44/1947 “Herring & Sardello” leads remain unconfirmed.'
            ],
            defaultOpen: false
          }
        ]
      },
      {
        id: 'ch6-rose-bud-barbara',
        heading: 'Sleepy Acres, Prison Ministry & White Hall',
        blocks: [
          {
            type: 'paragraph',
            text: 'Odie and Mary Pride’s four children built lives deeply anchored in Maryland. Eldest daughter Abbie H. (Herring) Rose (b. c. 1931–32) married Deacon / Dr. Alan M. “Al” Rose (1930–April 14, 2019) in 1953 for nearly sixty-six years, living for decades at Sleepy Acres, her parents’ 1903 Towson farmhouse on Autumn Leaf Road, before moving to Parkville’s Oak Crest Retirement Community in 2015. Born in Chicago, Al served in the Navy (1950–1954), graduated Phi Beta Kappa from Johns Hopkins (1956), earned his Columbia Ph.D. in English (1965 thesis *Joseph Conrad and the eighteen-nineties*), taught at the U.S. Naval Academy (1958–1968) while coaching fencing at St. John’s College in Annapolis, and taught English at Frostburg State College (now Frostburg State University, 1968–1989), where the Al and Abbie Rose Memorial Scholarship honors them.'
          },
          {
            type: 'paragraph',
            text: 'Retiring from Frostburg State and ordained a permanent Roman Catholic deacon in 1989, Dr. Rose ministered at the Maryland State Penitentiary and later Patuxent. At the penitentiary he met Kirk N. Bloodsworth, a former Marine and Eastern Shore waterman convicted of murder and sentenced to death in 1985 (resentenced to two consecutive life terms at a 1987 retrial) who insisted on his innocence. Believing him from the start, Deacon Rose visited weekly for theological discussions, instructed him in the faith, arranged for Bishop John Ricard to administer the sacraments through the cell bars, and accompanied Bloodsworth — escorted by guards — to his mother’s viewing in Cambridge months before DNA testing made Bloodsworth the first U.S. death-row exoneree in 1993. In later years Dr. Rose continued ministering to hospice patients, adults with developmental disabilities at St. Isaac Jogues, and GED students with mental illness at Mosaic Community Services in Towson; son Scott Rose followed him into the diaconate. When Deacon Rose died of cancer at eighty-eight on April 14, 2019, *The Catholic Review* noted that “The eulogists at Deacon Rose’s funeral Mass included Kirk Bloodsworth.”'
          },
          {
            type: 'plate',
            id: 'ch6-plate-alan-rose',
            filename: 'alan-m-rose-2019-sun-obit.jpg',
            title: 'Deacon / Dr. Alan M. Rose Obituary — The Baltimore Sun (Apr. 20, 2019)',
            year: '2019',
            caption: 'Frederick N. Rasmussen’s April 20, 2019 Baltimore Sun obituary traces Deacon Alan M. Rose’s Naval Academy and Frostburg State career, sixty-six years with Abbie Herring Rose at Sleepy Acres, and his Maryland State Penitentiary ministry to former death-row inmate Kirk Bloodsworth.',
            credit: 'The Baltimore Sun, Apr. 20, 2019, p. A8',
            citation: 'The Baltimore Sun, Saturday, April 20, 2019, p. A8 (by Frederick N. Rasmussen, Newspapers.com)',
            transcript: '### THE BALTIMORE SUN • SATURDAY, APRIL 20, 2019, P. A8\nHeadline: Alan M. Rose — Roman Catholic deacon and prison chaplain brought hope to the incarcerated, also was a college English professor (By Frederick N. Rasmussen; includes portrait photo)\nDeath: Sunday [Apr. 14, 2019] of cancer at Gilchrist Center Towson, age 88 (resident of Oak Crest Retirement Community, Parkville, since 2015); born Chicago (parents Alvin & Anita Rose)\nCareer: U.S. Navy (1950–54), Johns Hopkins B.A. 1956 (Phi Beta Kappa), Columbia M.A./Ph.D.; U.S. Naval Academy faculty (1958–68) and fencing coach at St. John’s College in Annapolis; Frostburg State prof (1968–89)\nMinistry: Ordained permanent deacon 1989; prison chaplain at Md. State Penitentiary & Patuxent; mentored death-row inmate and future DNA exoneree Kirk N. Bloodsworth and brought him into the Catholic Church\nFamily: Married 66 years to Abbie Herring Rose ("lived at Sleepy Acres, once the home of Odie Boone Herring, on Autumn Leaf Road in Towson, that dates to 1903"); survived by wife Abbie, son Scott Rose (Frederick, also a deacon), son Dean Rose (Pocatello, Idaho), brother Peter Rose (Durham, N.H.), and four grandchildren',
            personId: 'alan-m-rose',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Abbie’s only brother, Adrian “Bud” Deams Herring (January 4, 1937–December 16, 2015), graduated from Towson High School in 1955 (lacrosse, Auto Club, nicknamed “Eggy”) and attended East Carolina College (1956–1959 *Buccaneer*: Social Studies and Welfare, Student Legislature / Sigma Rho Phi, Kappa Alpha Order). Married fifty-six years to Ann Belz, Bud raised five children in White Hall, Maryland — the very same northern Baltimore County countryside where nephew Ric Bryant later planted 3 Blessings Christmas Tree Farm. Youngest sister Barbara Jane (Herring) Thompson (b. c. 1941), Towson High School ’59, married Owen Richard “Dick” Thompson of Canton, Massachusetts at Providence Methodist Church on September 23, 1961 (with Mary Bryant as matron of honor and Adrian as usher) and lived in Tucson, Arizona by 1971.'
          }
        ]
      },
      {
        id: 'ch6-towson-convergence',
        heading: 'Where Marion Met Roseboro: Fred III & Mary Herring Bryant',
        blocks: [
          {
            type: 'paragraph',
            text: 'Second daughter Mary Myrtle (Herring) Bryant (b. c. 1933) brought the Carolina lines together. With Frederic Bryant Jr.’s family settled on Kingston Road in Towson’s Stoneleigh neighborhood and Odie Herring’s on Providence Road, Frederic Morse “Fred” Bryant III (b. c. 1933, Camden, South Carolina) and Mary Herring graduated side by side from Towson High School in 1951. Mary attended Woman’s College of the University of North Carolina (UNCG Class of 1955), where *Pine Needles* yearbooks record her as sophomore Class of ’55 Vice-President and “Mary Myrtle Herring, Towson, Md.”; she earned Phi Beta Kappa honors and later chaired the UNCG Baltimore Area Alumni Chapter. Fred attended Washington and Lee University in Lexington, Virginia (Class of 1955, Phi Gamma Delta, appearing in *Calyx* yearbooks from 1952 to 1954) and transferred to the University of Maryland, where the June 9, 1956 commencement program lists him as a Bachelor of Arts candidate. On Sunday, July 17, 1955, *The Baltimore Sun* announced their engagement — joining Marion, South Carolina and Sampson County, North Carolina in Baltimore County.'
          },
          {
            type: 'plate',
            id: 'ch6-plate-fred-mary-engagement',
            filename: 'fred-bryant-iii-1955-sun-engagement.jpg',
            title: '“Betrothed To Mr. Bryant” — The Baltimore Sun (July 17, 1955)',
            year: '1955',
            caption: 'The July 17, 1955 Baltimore Sun notice announcing the engagement of Mary Herring (Phi Beta Kappa, Woman’s College of UNC) and Frederic Morse Bryant 3d (Washington and Lee, Phi Gamma Delta).',
            credit: 'The Baltimore Sun, July 17, 1955, Sec. B, p. 16',
            citation: 'The Baltimore Sun, Sunday, July 17, 1955, Sec. B, p. 16 / p. 106 (Newspapers.com)',
            transcript: '### THE BALTIMORE SUN • SUNDAY, JULY 17, 1955, SEC. B, P. 16 (P. 106)\nHeadline: Betrothed To Mr. Bryant\nAnnouncement: Mr. and Mrs. Odie B. Herring of Towson announce the engagement of daughter Miss Mary Herring to Frederic Morse Bryant 3d, son of Mr. and Mrs. Frederic M. Bryant, Jr. of Stoneleigh\nEducation: Miss Herring graduated from Woman’s College of the University of North Carolina (Phi Beta Kappa); Mr. Bryant attended Washington and Lee University (Phi Gamma Delta) and is studying at the University of Maryland',
            personId: 'fred-bryant-iii',
            layout: 'portrait'
          },
          {
            type: 'paragraph',
            text: 'Settling in Ruxton, Fred III began a thirty-four-year securities tenure at historic Baltimore investment bank Alex. Brown & Sons Incorporated (FINRA CRD #33974, registered July 21, 1960–August 8, 1994), starting a two-generation Alex. Brown connection later continued by son Ric. Together, Fred III and Mary partnered in philanthropy supporting Johns Hopkins Medicine’s Fisher Center for Environmental Infectious Diseases, Washington and Lee’s 1749 Circle and Doremus Society, the Baltimore Community Foundation, and Washington College — raising their family minutes from Philip and Margie Powell in Ruxton.'
          },
          {
            type: 'archivistNote',
            title: 'Documentary & Privacy Boundaries for the Towson Generation',
            status: 'strong-lead',
            summary: 'Several donor, campus, and namesake links remain graded as strong leads, and no current private addresses are published for living relatives.',
            body: [
              'Fred III, Mary & Abbie: The 1955 Sun engagement notice, FINRA CRD #33974, 1953–55 Pine Needles yearbooks, and Al Rose’s 2019 Sun obituary anchor verified facts; the June 9, 1956 University of Maryland commencement program (pp. 11–12) lists Frederic Morse Bryant III as a Bachelor of Arts candidate without independently confirming degree conferral, while 1940–50 move dates and donor honor-roll entries remain strong leads. Uncorroborated open-directory preservation snippets for Frederic M. Bryant are excluded, and no current private residential street addresses are printed for living people.',
              'Bud Herring: The namesake link of “Deams” to great-uncle Deems Nicholson Herring and two 1957 Buccaneer nickname entries under “Bud Herring” (Playhouse stage manager and Cheerleaders caption) remain strong circumstantial leads.'
            ],
            defaultOpen: false
          },
          {
            type: 'crossRef',
            targetChapter: 7,
            text: 'In Part III — Chapter 7, “Towson, Ruxton & Three Blessings” — Fred III and Mary’s son Ric Bryant marries Margaret Powell at the Church of the Good Shepherd, uniting Margaret’s four-century story and Ric’s three-century Carolina story.'
          }
        ]
      }
    ],
    sources: {
      summary: 'Drawn from NARA Missing Air Crew Report 5473, USAAF award cards, NARA RG 38 Navy War Diaries and Battle Casualty Reports, NHHC photography, The Wofford College Journal (1934–1937), FINRA BrokerCheck, college yearbooks, and Baltimore, Omaha, and Carolina newspapers.',
      items: [
        { label: 'Wartime & Postwar Omaha / Carolina Press (Frederic M. Bryant Jr.)', detail: 'The Martin Marauder (Aug. 27, 1943), Omaha World-Herald (July 25, 1944 & Jan. 17, 1945), Myrtle Beach Sun-News (June 20, 1985 & Oct. 21, 1990), The State (Oct. 21, 1990), Baltimore Sun (Feb. 18, 1998)', url: '' },
        { label: 'The Wofford College Journal & The Bohemian (1934–1937)', detail: 'Vols. 45–47 (incl. “Refrain,” “Egoist,” “Summer Evening,” “Paradise Garden”) & 1937 Senior Class p. 36', url: '' },
        { label: 'NARA MACR 5473, USAAF Silver Star Card & ABMC Record', detail: 'Capt. Ralph Sherwood Bryant, B-24H #41-28784 (Apr. 29, 1944), G.O. #453 (June 12, 1944)', url: '' },
        { label: 'NARA RG 38 & NHHC Photography (Lt. Cmdr. Rufus Geddie Herring)', detail: 'USS LCI(L)-449 Oct. 1943 War Diary, USS LCI(G)-449 Battle Casualty Report, Official U.S. Navy Photo NH 104043, Davidsonian (1939–42)', url: '' },
        { label: 'Baltimore Telephone Directories & The Baltimore Sun (1952–2019)', detail: 'Herring’s Willys-Jeep Co. (1952–59), Herring–Bryant Engagement (July 17, 1955), Barbara Herring Wedding (Oct. 15, 1961), Mary Pride (1971), Odie (1982), Bud (2015) & Deacon Alan M. Rose (Apr. 20, 2019) obituaries', url: '' },
        { label: 'FINRA BrokerCheck, Columbia CLIO & College Yearbooks', detail: 'CRD #33974 (Frederic Morse Bryant III, 1960–94), Columbia CLIO 1939022 (Alan Manuel Rose), 1925 Terra Mariae, 1928–29 Yackety Yack, 1953–55 Pine Needles, 1956–59 Buccaneer', url: '' }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
