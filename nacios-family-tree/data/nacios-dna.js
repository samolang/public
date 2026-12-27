(function (global) {
  'use strict';

  const D = global.FAMILY_DATA;
  if (!D) {
    throw new Error('FAMILY_DATA must be initialized by data/schema.js before data/nacios-dna.js');
  }

  // =========================================================================
  // 0. TYPED-PRINT EXTRACTS (139 Nacios & Wormelle Audited Primary Records)
  // =========================================================================
  const TR = {
    'william-nacios-sr-1960-scranton-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Scrantonian Tribune (Scranton, Pennsylvania)
Date & Page: Sunday, February 21, 1960, p. 19
Headline: Wm. Nacios Sr., Former Throop Resident, Dies

### VERBATIM ARTICLE TEXT
> William Nacios Sr., 1258 Watson St., a former resident of Throop, died Saturday night at home after a brief illness.
> Born in Poland, he resided in Throop more than 54 years before moving to Scranton a year ago. He lived with his son, William Nacios Jr., a superintendent of the United States Fidelity & Guaranty Co., at the Watson St. address.
> Mr. Nacios was one of the oldest members of St. Anthony's Church, Throop.
> Survivors besides his son include two grandchildren; one sister, Mrs. Julie Ann Sienkiewicz, Poland, and several nieces and nephews.
> The funeral will be held from the John F. Glinsky & Son Funeral Home, 445 Sanderson St., Throop, at a time to be announced. Interment, parish cemetery, Dickson City.`,

    'william-nacios-sr-1960-pa-death-cert.jpg': `### CERTIFICATE HEADER
Issuer: Commonwealth of Pennsylvania — Department of Health, Vital Statistics
File No.: 16244 (Local Reg. No. 340; Primary Dist. No. 350-327)
Place of Death: 1258 Watson St., Scranton, Lackawanna County, PA (Length of stay: 1½ yrs.)

### PERSONAL PARTICULARS
Name of Deceased: William Nacios Sr.
Date of Death: February 20, 1960, at 5:45 P.M. E.S.T.
Sex / Race / Status: Male · White · Widowed
Date of Birth / Age: 1883 (recorded) · Age 77 years
Birthplace / Citizenship: Poland · U.S.A.
Usual Occupation: Retired mineworker
Full Name of Spouse: Mary Nietupski [or Metupski] Nacios [compare 1911 Lackawanna license 2330 "Mary Anna Nertupska" and 1910/1915 PA death certs naming Mary Domyslowska]
Father's Name: William Nacios
Mother's Maiden Name: Don't Know
Social Security No.: [Blank on original certificate]
Informant: William Nacios Jr., 1258 Watson St., Scranton, Pa.

### MEDICAL CERTIFICATION & BURIAL
Immediate Cause (a): Influenza (10 days)
Due To (b): Cardiac failure and Edema (2 days)
Autopsy: No
Physician: [signature unclear], Dickson City, Pa. (signed February 22, 1960)
Burial: February 24, 1960 — St. Anthony's Cemetery, Dickson City, Lackawanna Co., Pa.
Funeral Director: John F. Glinsky, Throop, Pa. (Filed Feb. 23, 1960; Registrar Mary I. Nooney)`,

    'mary-domislawska-nacios-1930-pa-death-cert.jpg': `### CERTIFICATE HEADER
Issuer: Commonwealth of Pennsylvania — Department of Health, Bureau of Vital Statistics
File No.: 104064 (Registered No. 65; Primary Registration Dist. No. 35-21-21)
Place of Death: 110 Bellman St., 3rd Ward, Borough of Throop, Lackawanna County, PA

### PERSONAL PARTICULARS
Full Name: Mary Nacios
Sex / Race / Status: Female · White · Married
Wife of: Vincenty Nacios [compare William at the same address on the 1930 census]
Date of Birth / Age: August 1882 · Age 48 years
Occupation: Housewife
Birthplace: Poland
Name of Father: Joseph Domislawski (Birthplace: Poland)
Maiden Name of Mother: Unknown (?)
Informant: Vincenty Nacios, 110 Bellman St., Throop, Pa.

### MEDICAL CERTIFICATION & BURIAL
Date & Time of Death: November 11, 1930, at 10:30 A.M. (died unattended)
Cause of Death: Carcinoma of uterus (duration: 6 mos.)
Operation / Autopsy: No / No (diagnosis confirmed by history)
Place & Date of Burial: St. Anthony's Cemetery, Dickson [City], Nov. 15, 1930
Undertaker: John Mirkowski, Dickson, Pa. (Filed Nov. 13, 1930; Registrar Arthur E. Jones)`,

    'anna-nacios-1914-pa-birth-cert.jpg': `### CERTIFICATE HEADER
Issuer: Commonwealth of Pennsylvania — Bureau of Vital Statistics (Certificate of Birth)
File No.: 225487 (Reg. Dist. No. 5-95-6; Registered No. 5)
Place of Birth: No. 110 Bellman St., Borough of Throop, Lackawanna County, PA

### CHILD & PARENTS
Full Name of Child: Anna Nacios
Sex / Date of Birth: Female · December 26, 1914. The figure 2 appears under birth order on the form, beside the prompt about plural births.
Father: William Nacios · Throop, Pa. · 34 · Birthplace Russia · Miner
Mother: Mary Nacios · Residence: Throop, Pa. · Age: 30 · Birthplace: Russia · Occupation: House Wife

### CERTIFICATION
Physician or midwife: Mary [surname uncertain]
Filed: January 12, 1915 · Registrar: M. J. McGowan`,

    'william-nacios-jr-1940-wwii-draft.jpg': `### WWII DRAFT REGISTRATION CARD (D.S.S. FORM 1)
Serial / Order No.: Serial 2494 · Order 1759
Registrant Name: William Anthony Nacios
Permanent Address: 110 Bellman St., Throop, Lackawanna County, PA
Age / Date of Birth: Age 28 · July 11, 1912
Place of Birth / Citizenship: Throop, Pa. · U.S.A.

### CONTACT & EDUCATION / EMPLOYER
Person Always Knowing Address: Mrs. Juel L. Nacios (Wife), 110 Bellman St., Throop, Lackawanna, PA
Employer's Name: Dickinson School of Law, Student
Place of Employment / School: College & South Sts., Carlisle, Cumberland County, PA
Signature: William Anthony Nacios`,

    'william-nacios-1930-census.jpg': `### CENSUS SCHEDULE HEADER
Census: 1930 U.S. Federal Census (15th Census — Population Schedule; NARA T626 roll 2055, frame n783)
Location: Borough of Throop, 3rd Ward, Lackawanna County, Pennsylvania
Enumeration: ED 35-202 · Sheet 11A · Enumerated April 9, 1930 by Ben Machnofsky
Address: 110 Bellman Street (Dwelling 161 · Family 185 · Home Owned, Value $2,500)

### HOUSEHOLD MEMBERS (LINES 33–35)
Head (William Nacios): Male · White · Age 50 · Married (1st marriage age 31) · Born Poland (parents Poland) · Mother tongue Polish · Immigrated 1916 [sic; heavy third digit conflicts with 1912/1915 PA births] · Naturalized (Na) · Reads/writes & speaks English · Miner, Coal Mine
Wife (Mary Nacios): Female · White · Age 53 · Married (1st marriage age 34) · Born Poland (parents Poland) · Mother tongue Polish · Immigrated 1903 · Naturalized (Na; derivative citizenship permitted pre-Sept. 22, 1922 per 1930 Instructions p. 31 §§178–181) · Cannot read/write or speak English (No/No) · None
Son (William Jr., AB): Male · White · Age 17 · Single · Marked "AB" at far right of col. 5 (absent household member per 1930 Instructions p. 10 §58; compare §§56 & 68 for students away) · Attended school/college since Sept. 1, 1929 (Yes; institution unnamed) · Born Pennsylvania (parents Poland)`,

    'william-nacios-1940-census.jpg': `### CENSUS SCHEDULE HEADER
Census: 1940 U.S. Federal Census (16th Census — Population Schedule)
Location: Borough of Throop, Ward 3, Lackawanna County, Pennsylvania
Enumeration: ED 35-14[last digit unclear] · Sheet 11A · April 10, 1940 · Stephen Washenko
Address: 110 Bellman Street (Household 180 · Home Owned, Value $1,000 · Same house in 1935)

### HOUSEHOLD MEMBERS (LINES 16–18)
- Nacios, William (Head): Male · White · Age 59 · Widowed · Born Poland (Naturalized) · Laborer, Coal Mine
- Nacios, William Jr. (Son): Male · White · Age 29 · Married · Education C-3 (3 yrs. college/law; not attending school in Mar. 1940) · Born Pennsylvania · Waiter, Public Restaurant (19 wks. worked, $380 in 1939)
- Nacios, Julia (Daughter-in-law): Female · White · Age 29 · Married · Education H-4 · Born Pennsylvania · File Clerk, Dept. of Public Assistance (52 wks. worked, $1,140 in 1939)`,

    'wormelle-dalton-1904-ma-marriage.jpg': `### MASSACHUSETTS MARRIAGE REGISTER
Registry: Marriages registered in the City of Brockton, 1904, entry 347
Date & Place of Marriage: August 30, 1904, Brockton, Plymouth County, Massachusetts
Date of Record: September 2, 1904

### GROOM
Full Name: Frederick W. Wormelle
Age / Marriage No.: Age 23 · Second (Widowed)
Residence: 5 Warren Ave., Brockton
Occupation: Optician
Birthplace: Boston, Massachusetts
Parents: William C. Wormelle & Elizabeth R. Lawley

### BRIDE & OFFICIANT
Full Name: Edith Emily Dalton
Age / Marriage No.: Age 21 · First
Residence: 401 No. Warren Ave., Brockton
Birthplace: Leicester, England
Parents: Walter Dalton & Emma Bradbury
Officiant: Julian S. Wadsworth, Clergyman, 102 High St., Brockton`,

    'frederick-wormelle-1918-wwi-draft.jpg': `### WWI DRAFT REGISTRATION CARD (P.M.G.O. FORM NO. 1)
Serial / Order No.: Serial 4078 · Order A2621
Local Board: Local Board for Division 2, City Hall, Brockton, Massachusetts
Date of Registration: September 12, 1918

### REGISTRANT PARTICULARS
Full Name: Frederick William Wormelle
Permanent Address: 15 Oakdale St., Brockton, Plymouth County, Massachusetts
Age / Date of Birth: Age 37 · January 7, 1881 (Native Born, White)
Occupation & Employer: Optometrist · Self-employed
Place of Business: 126 Main St., Brockton, Plymouth County, Massachusetts
Nearest Relative: Edith D. Wormelle (Wife), 15 Oakdale St., Brockton, Mass.

### REGISTRAR'S PHYSICAL DESCRIPTION
Height / Build: Tall · Medium build
Eyes / Hair: Gray eyes · Brown hair
Disqualifications: No`,

    'edith-dalton-1900-census.jpg': `### CENSUS SCHEDULE HEADER
Census: 1900 U.S. Federal Census (12th Census — Population Schedule)
Location: City of Brockton, Part of Ward 7, Plymouth County, Massachusetts
Enumeration: ED 1118 · Sheet 10B · Enumerated June 11–12, 1900 by Chas. E. Russell
Address: 150 North Warren Avenue (Dwelling 168 · Family 246 · Owned Mortgaged)

### HOUSEHOLD MEMBERS (LINES 74–79)
- Dalton, Walter (Head): October 1855, age appears to be 45, married 19 years, born England, immigrated 1882, naturalized, mill weaver [first word unclear]
- Dalton, Emma (Wife): March 1859, age 41, married 19 years, three children born and three living, born England, immigrated 1884
- Dalton, Edith M. [Emily] (Daughter): Female · White · Born May 1883 (Age 17) · Single · Born England · Immigrated 1884 (16 yrs. in U.S.) · Saleslady, Dry Goods
- Dalton, William W. (Son): Male · White · Born Jan. 1887 (Age 13) · Born Massachusetts · At School
- Dalton, Verna G. (Daughter): Female · White · Born Oct. 1898 (Age 1) · Born Massachusetts
- Bradbury, Wm. (Boarder): Male · White · Born Dec. 1876 (Age 23) · Born England · Immigrated 1899 · Salesman, Hats`,

    'william-wormell-1900-census.jpg': `### CENSUS SCHEDULE HEADER
Census: 1900 U.S. Federal Census (12th Census — Population Schedule)
Location: City of Boston, Ward 1 (East Boston), Suffolk County, Massachusetts
Enumeration: ED 1158 · Sheet 5B · Enumerated June 4, 1900 by Thomas H. Dalton
Address: 252 East Eagle Street (Dwelling 57 · Family 92 · Rented)

### HOUSEHOLD MEMBERS (LINES 60–65)
- Wormell, William C. (Head): Male · White · Born Feb. 1839 (Age 61) · Married 33 yrs. · Born Germany (parents Germany) · Immigrated 1860 (Naturalized) · Mariner
- Wormell, Elizabeth (Wife): Female · White · Born June 1841 (Age 58) · Married 33 yrs. · 6 children born, 6 living · Born Canada Eng. (Father England, Mother Canada Eng.) · Immigrated 1865
- Wormell, Isabelle H. (Daughter): Female · White · Born May 1872 (Age 28) · Born Massachusetts
- Wormell, Maud E. (Daughter): Female · White · Born Apr. 1875 (Age 25) · Born Massachusetts
- Wormell, Avard L. (Son): Male · White · Born May 1879 (Age 21) · Born Massachusetts · Brass Polisher
- Wormell, Frederick W. (Son): Male · White · Born Jan. 1882 (Age 18) · Born Massachusetts · Messenger`,

    'george-pratt-1903-globe-family.jpg': `### HEADLINE & PUBLICATION
Publication: The Boston Globe (Boston, Massachusetts)
Date & Page: Thursday, March 19, 1903, p. 4 (Newspapers.com)
Headline: STOUGHTON'S INTERESTING FAMILY. — Mr and Mrs George W. Pratt of That Town Have 12 Living Children.

### ILLUSTRATED GROUP PORTRAIT
Full 14-person family photograph labeled: Ida B., Florence A., Stella M., Grace M., Albert W., Father [George W. Pratt], Mabel G., Walter G., Harold L., Ethel A., Mother [Clara Isabelle Pierce Pratt], Cora L., Oscar E., Eugene F.

### VERBATIM ARTICLE TEXT
> George William Pratt of Stoughton is the father of 12 children, and glad to have such a large family. He is a lineal descendant of Phineas Pratt, who came to Plymouth from England at a time when large families were in vogue. That was in 1623. He was born in Chelsea 60 years ago, went to the front in the civil war with H company, 43d Mass infantry, and removed to Stoughton in 1878.
> Mr Pratt is adjutant of Theodore Winthrop post 35, G. A. R., of Chelsea. He is chairman of the board of selectmen of Stoughton and for the past 13 years he has had charge of the property his father left in Chelsea, where his mother, aged 89, still lives.
> In May, 1868, Mr Pratt married Clara Isabelle Pierce of West Townsend. Their children are:
> Ida Belle, born May 4, 1869.
> Eugene Forrest, born Oct 19, 1871; married Etta A. Parker July 5, 1898.
> Walter George, born Sept 7, 1873; married Emma A. Lowe April 29, 1896.
> Albert William, born May 5, 1876.
> Florence Amelia, born May 6, 1877; married to Frederic M. Oxton Jan 5, 1898.
> Oscar Everett, born March 3, 1881.
> Ethel Alice, born July 19, 1883.
> Mabel Gertrude, born Dec 10, 1885.
> Cora Lillian, born June 6, 1887.
> Stella May, born Aug 23, 1888.
> Harold Lester, born June 29, 1890.
> Grace Marion, born Aug 27, 1894.`,

    'george-pratt-1927-globe-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Boston Globe (Boston, Massachusetts)
Date & Page: Friday, August 19, 1927, p. 24 (Newspapers.com)
Headline: G. W. PRATT, EX-HEAD OF STATE G. A. R., DIES — End Comes at Stoughton Home in 85th Year — 19 Years on Selectmen's Board — Survived by 12 Children (includes portrait photo by Conlin)

### ARCHIVAL SUMMARY & KEY DETAILS
- Died Aug. 18, 1927, shortly after 8 p.m. at home, 630 Washington St., Stoughton, MA, age 84, after an illness of slightly more than a month.
- Born in Chelsea, July 10, 1843; descendant of 1622 Plymouth settler Phineas Pratt; educated in Chelsea public schools and Commercial Academy of New York City. [Archival conflict: obituary prints parents as "William and Phebe (Clark) Pratt", conflicting with the 1897 Phinehas Pratt genealogy naming Allen Pratt and Oriann Lawrence.]
- Civil War: enlisted at age 19 in Co. H, 43rd Mass. Infantry; fought at Kingston, Whitehall, and Goldsboro, NC; after term expired, volunteered with 27 companions to help intercept Gen. Lee's retreat (Sandy Hook & Harper's Ferry); mustered out July 30, 1863.
- Civic & G.A.R. career: joined Post 35 G.A.R. (Chelsea), transferred May 1883 to Post 72 G.A.R. (Stoughton; commander 1885 & 1889, adjutant 35 yrs); Massachusetts Department Commander of G.A.R., 1923–24; served 19 consecutive years on Stoughton Board of Selectmen (1903–1922, town record), plus board of assessors and overseers of the poor; Rising Star Lodge A.F.&A.M., Congregational Men's Club, Col. of Gen. Nelson A. Miles Command No. 25 U.V.U. and State Dept. Commander of U.V.U.
- Marriage & survivors: married Clara Isabelle Pierce of Boston on May 26, 1868 ("died about five years ago" after 54 years of marriage, c. 1922); survived by all 12 children — sons Eugene F., Walter G., Albert W., Oscar E., and Harold L. Pratt (all of Stoughton) and daughters Miss Ida Pratt, Mrs. Fred C. Phillips, Mrs. Maurice L. Burt, Miss Cora L. Pratt (all of Stoughton), Mrs. Frederick Oxton (Chelsea), Mrs. Henry Leuthold (Milton), and Mrs. Cornelius Sprague (East Weymouth).`,

    'george-pratt-1927-globe-funeral.jpg': `### HEADLINE & PUBLICATION
Publication: Boston Evening Globe (Boston, Massachusetts)
Date & Page: Monday, August 22, 1927, p. 7 (Newspapers.com)
Headline: LAST TRIBUTE PAID PAST G. A. R. HEAD — Funeral at Stoughton of George W. Pratt

### ARCHIVAL SUMMARY & KEY DETAILS
- Funeral held Sunday afternoon, Aug. 21, 1927, at his home, 630 Washington St., Stoughton, attended by hundreds across town and state patriotic orders.
- Dignitaries present included Congressman Louis A. Frothingham (representing the Federal Government), Mass. G.A.R. Dept. Senior Vice Commander Edwin J. Foster (Worcester), past commanders, Post 72 G.A.R., Post 89 American Legion, Sons of Union Veterans, Woman's Relief Corps, Stoughton Historical Society, selectmen, police, and fire apparatus escort.
- Services conducted by Rev. David C. Reid of Quincy and Post 72 G.A.R. ritual; eulogy by Ex-Selectman George E. Malcolm; military burial at Evergreen Cemetery, Stoughton, with the final salute by Post 89 firing squad and taps by bugler Donald J. Patnude.`,

    'elizabeth-lawley-1921-globe-obit.jpg': `### HEADLINE & PUBLICATION
Publication: Boston Evening Globe (Boston, Massachusetts)
Date & Page: Thursday, November 10, 1921, p. 17 (under DEATHS; Newspapers.com)

### VERBATIM NOTICE TEXT
> WORMELLE—In Winthrop, Nov. 8, Elizabeth R. Lauley [sic: Lawley], widow of William C. Wormelle, formerly of East Boston. Funeral from 61 Birch road on Thursday at 2 p. m.`,

    'frederick-wormelle-sr-1952-ftlauderdale-obit.jpg': `### HEADLINE & PUBLICATION
Publication: Fort Lauderdale News (Fort Lauderdale, Florida)
Date & Page: Wednesday, December 31, 1952, p. 22 (10-B, under Obituaries; Newspapers.com)
Headline: FREDERICK W. WORMELLE

### ARCHIVAL SUMMARY & KEY DETAILS
- Dr. Frederick William Wormelle, 71, died today [Dec. 31, 1952] at his home, 1635 Hayes St., Hollywood, FL.
- Born in Boston, MA; retired optometrist who moved to Hollywood 13 months prior.
- Fraternal offices (all Brockton, MA): Past Worshipful Master of Paul Revere Lodge, F&AM; Past Eminent Commander of Bay State Commandery No. 38; member of Shedad Grotto.
- Survivors: wife Edith; son F. W. Jr. (Falmouth, MA); three daughters — Mrs. Robert B. Nelson (West Barnstable, MA), Mrs. D. M. Ebberts (Downey, CA), and Mrs. Donald Holt (Toledo, OH); 14 grandchildren.
- Services scheduled Friday at 2 p.m. at Hollywood Mortuary, Rev. C. C. Frazier officiating.`,

    'frederick-phillips-1963-globe-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Boston Globe (Boston, Massachusetts)
Date & Page: Thursday, May 9, 1963, p. 20 (under Obituaries; Newspapers.com)
Headline: Fred C. Phillips, 79, Stoughton Manufacturer

### ARCHIVAL SUMMARY & KEY DETAILS
- Fred C. Phillips, 42 Warren Ave., Stoughton (printed age 79; born July 16, 1884, age 78), president of F. C. Phillips Screw Machine Co., died Tuesday [May 7, 1963] at Fort Lauderdale, FL.
- Born in Wilbraham, MA; founded the machine company in 1911 — described as "the largest manufacturer of golf spikes in America."
- Civic & club roles: president of Stoughton Cooperative Bank, past president of Stoughton Rotary Club, director of Stoughton Industrial Committee, Rising Star Lodge A.F.&A.M., Stoughton Lodge of Odd Fellows, Aleppo Temple (Boston), and charter member of the Falmouth Yacht Club and a member of the Fort Lauderdale Yacht Club.
- Survivors: wife Ethel (Pratt) Phillips; daughters Mrs. Fred Wormelle (Falmouth), Mrs. Robert Snow (Stoughton), and Mrs. Robert Howard (East Bridgewater); nine grandchildren and two great-grandchildren.
- Funeral Saturday at 2 p.m., First Congregational Church; burial at Evergreen Cemetery, Stoughton.`,

    'frederick-phillips-1963-globe-notice.jpg': `### HEADLINE & PUBLICATION
Publication: The Boston Globe (Boston, Massachusetts)
Date & Page: Thursday, May 9, 1963, p. 20 (Col. 6, under DEATHS; Newspapers.com)

### ARCHIVAL SUMMARY & KEY DETAILS
- Paid death notice: "PHILLIPS—Of Stoughton and Falmouth, May 7, 1963, in Fort Lauderdale, Fla., Fred C., husband of Ethel (Pratt). Residence 42 Warren av., Stoughton."
- Funeral Saturday, May 11 at 2 p.m., First Congregational Church, Pierce St., Stoughton; calling hours Friday at Lowe & Powers Funeral Home, 115 Monk St., Stoughton.`,

    'frederick-phillips-1963-ftlauderdale-obit.jpg': `### HEADLINE & PUBLICATION
Publication: Fort Lauderdale News (Fort Lauderdale, Florida)
Date & Page: Thursday, May 9, 1963, p. 14 (14A, under To These Farewell; Newspapers.com)
Headline: Fred C. Phillips

### ARCHIVAL SUMMARY & KEY DETAILS
- Records exact age 78 and Florida residence at 811 N. Rio Vista Blvd.; died Tuesday [May 7, 1963] at Broward General Hospital.
- Survived by widow Ethel, three daughters, and nine grandchildren; arrangements by Fairchild N. Federal Funeral Home.`,

    'ethel-pratt-1966-patriotledger-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Patriot Ledger (Quincy, Massachusetts)
Date & Page: Thursday, December 15, 1966, p. 4 (under OBITUARIES; Newspapers.com)
Headline: Mrs. Fred C. Phillips

### ARCHIVAL SUMMARY & KEY DETAILS
- Mrs. Ethel A. (Pratt) Phillips, 83, of Fort Lauderdale, FL and Falmouth, MA, died yesterday [Dec. 14, 1966] at Broward Hospital, Fort Lauderdale.
- Born in Stoughton and lived there until a year prior; member of Stoughton Chapter, Order of Eastern Star; widow of Fred C. Phillips.
- Survivors: daughters Mrs. Robert Snow (Stoughton), Mrs. Robert Howard (East Bridgewater), and Mrs. Frederick Wormelle (Falmouth); brother Harold Pratt (Canton); four sisters — Mrs. Henry Leuthold (Milton), Mrs. Cornelius Sprague & Miss Cora L. Pratt (Stoughton), and Mrs. Maurice Burt (Hollywood, FL); nine grandchildren and two great-grandchildren.
- Funeral Saturday 1:30 p.m. at Lowe & Powers Funeral Home, 115 Monk St., Rev. Richard K. Bailey officiating; burial Evergreen Cemetery, Stoughton.`,

    'ethel-pratt-1966-ftlauderdale-obit.jpg': `### HEADLINE & PUBLICATION
Publication: Fort Lauderdale News (Fort Lauderdale, Florida)
Date & Page: Thursday, December 15, 1966, p. 47 (13C, under To These Farewell...; Newspapers.com)
Headline: Mrs. Ethel A. Phillips

### ARCHIVAL SUMMARY & KEY DETAILS
- Mrs. Ethel A. Phillips, 83, of 811 N. Rio Vista Blvd., Fort Lauderdale, died yesterday [Dec. 14, 1966].
- Notes she was a Fort Lauderdale winter resident for 25 years from Stoughton, MA; survived by three daughters and nine grandchildren; arrangements by Fairchild N. Federal Funeral Home.`,

    'frederick-wormelle-jr-1963-globe-boating.jpg': `### HEADLINE & PUBLICATION
Publication: The Boston Globe (Boston, Massachusetts)
Date & Page: Sunday, April 14, 1963, p. 69 (Boating section p. 70; Newspapers.com)
Headline: Fiberglass Boom No Problem to Boat Yards — By Barry Cadigan

### ARCHIVAL SUMMARY & KEY DETAILS
- Profiles Fred Wormelle, president of the American Boat Builders and Repairers Association, who had run Falmouth Marine Railways on Cape Cod for 25 years.
- Covers how the yard adapted to fiberglass hulls, travel-lifts, marine electronics, and a quadrupled sail loft alongside traditional wooden yacht restoration.
- Details the major 1963 expansion of the yard's harborfront Flying Bridge Restaurant: a 45-foot Honduras mahogany bar painted directly with a dozen sailing ships by Prescott Hathaway, "the Ship Mate" new restaurant, and the ground-floor "Down the Hatch Bar."
- Spotlights wife Bea Wormelle as the decorator of the restaurant and lounges — assembling old ship models, swordfish and harpoons, an 1870 hand-carved figurehead, Adm. Farragut's old gangway board, and a tarnished gargoyle that once adorned Scollay Square’s Old Howard (picked up in a rummage sale).`,

    'frederick-wormelle-jr-1999-patriotledger-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Patriot Ledger (Quincy, Massachusetts)
Date & Page: Wednesday, December 22, 1999, p. 37 (under OBITUARIES; Newspapers.com)
Headline: Frederick W. Wormelle

### ARCHIVAL SUMMARY & KEY DETAILS
- Frederick W. Wormelle, 83, of Falmouth, owner and operator of Falmouth Marine Railway and the Flying Bridge Restaurant, died Monday [Dec. 20, 1999] at Royal Megansett Nursing Home.
- Born in Brockton (Brockton High School graduate); taught sailing at Point Independence Yacht Club in Marion in his early teens.
- Married in 1939, moved to Falmouth and purchased Hoyt's Boatyard (renamed Falmouth Marine Railway, Inc.); built the Flying Bridge Restaurant on Falmouth Harbor in 1958; sold the two businesses in 1981 and 1982.
- Civic & club roles: past master of Marine Lodge AF&AM (Falmouth), founding member of Falmouth Yacht Club and Falmouth Waterways Committee, Finance Committee member, and former director of Falmouth National Bank and Damariscotta Bank (Maine).
- Family note: "Husband of the late Beatrice H. (Philips) Wormelle and great-grandnephew of George Lawley of the Lawley Shipyard in Boston." Survived by sons Fred Phillips Wormelle (Falmouth) & James Lawley Wormelle (Fort Lauderdale), daughters Jeanne Wormelle (Sarasota, FL) & Gail Wormelle Nacios (Wayne, PA), 7 grandchildren, and 4 great-grandchildren.`,

    'beatrice-phillips-1998-patriotledger-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Patriot Ledger (Quincy, Massachusetts)
Date & Page: Tuesday, June 16, 1998, p. 16 (under OBITUARIES; Newspapers.com)
Headline: Beatrice H. Wormelle

### ARCHIVAL SUMMARY & KEY DETAILS
- Beatrice H. Wormelle, 82, longtime Falmouth resident, died Sunday [June 14, 1998] at Falmouth Hospital.
- Born and raised in Stoughton; daughter of late Fred C. Phillips, founder of F.C. Phillips Inc. (golf and athletic spikes); graduated Stoughton High School (1934) and House In The Pines in Norton (1936).
- Moved to Falmouth with her husband in 1939, purchasing Hoyt's Boatyard (renamed Falmouth Marine Railways Inc.) and building the Flying Bridge Restaurant in 1958; owned both until 1982.
- Past matron of Falmouth Chapter, Order of Eastern Star; survived by husband of 58 years Frederick W. Wormelle Jr., sons Fred P. Wormelle (Falmouth) & James L. Wormelle (Fort Lauderdale), daughters Jeanne Wormelle (Sarasota, FL) & Gail Wormelle Nacios (Wayne, PA), sister Marjorie P. Snow (Falmouth), 7 grandchildren, 4 great-grandchildren, 4 nephews, and 1 niece.`,

    'gail-wormelle-1978-globe-wedding.jpg': `### HEADLINE & PUBLICATION
Publication: The Boston Globe (Boston, Massachusetts)
Date & Page: Sunday, July 23, 1978, p. 49 (Newspapers.com)
Headline: MRS. E. P. NACIOS / Nacios-Wormelle (with bridal portrait)

### ARCHIVAL SUMMARY & KEY DETAILS
- Announces the marriage of Gail Wormelle (daughter of Mr. and Mrs. Frederick W. Wormelle Jr., Falmouth) and Edward Paul Nacios (son of Mr. and Mrs. William A. Nacios, Scranton, PA) at Rooke Chapel, Bucknell University, Lewisburg, PA.
- Education & careers: bride earned a BA in mathematics from Bucknell University and worked on the technical team at Computer Sciences Corp., Silver Spring, MD; groom earned a BS in electrical engineering from Lehigh University and worked as a senior sales representative for Digital Equipment Corp., Washington, DC; planned European honeymoon and Silver Spring residence.`,

    'edward-nacios-1978-scranton-wedding.jpg': `### HEADLINE & PUBLICATION
Publication: The Sunday Times / The Times-Tribune (Scranton, Pennsylvania)
Date & Page: Sunday, July 23, 1978, p. 26 (C-2; Newspapers.com)
Headline: MR. AND MRS. EDWARD PAUL NACIOS (with DePlante couple wedding portrait)

### ARCHIVAL SUMMARY & KEY DETAILS
- Confirms wedding date June 24 [1978] at Rooke Chapel, Bucknell University, Lewisburg, PA, officiated by Rev. Joseph A. Celia.
- Parents: Mr. and Mrs. Frederick W. Wormelle Jr. (Falmouth, MA) and Mr. and Mrs. William A. Nacios (printed 1256 Watson St., Scranton).
- Wedding party: matron of honor Mrs. Clayton N. Howard (Damariscotta, ME, sister of the bride); bridesmaids Norma Ellison Downie (Philadelphia) and Susan Legrys (Washington, DC; Bucknell Psi Mu sisters); best man brother William P. Nacios (Philadelphia); ushers Neil Price and Stuart Dogger (Washington, DC).
- Background: bride graduated Walnut [Hill] School, Natick, MA (1971) and Bucknell (1975, mathematics), employed at Computer Sciences Corp.; groom graduated Lehigh (1971, electrical engineering), senior sales rep at Digital Equipment Corp.; extended European trip before residing in Silver Spring, MD.`,

    'william-nacios-jr-1993-scranton-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Scranton Times / The Times-Tribune (Scranton, Pennsylvania)
Date & Page: Monday, December 27, 1993, p. 8 (Newspapers.com)
Headline: William A. Nacios / December 26, 1993 (with studio portrait)

### ARCHIVAL SUMMARY & KEY DETAILS
- William A. Nacios, 1258 Watson St., Scranton, died Sunday Dec. 26, 1993 in Mercy Hospital; married to Jule L. Sakosky (would have celebrated their 60th anniversary in June).
- Born in Throop, son of late William and Mary Nacios; graduated Throop High School, Penn State (BS business & master's degree), Dickinson Law School, and University of Pennsylvania Law School.
- Career: longtime claims and office manager for USF&G (Dickson City), later PA State Welfare Office.
- Athletics: avid amateur golfer who served as captain of the Penn State golf team and was "the first person to earn a letter in golf from the University of Pennsylvania."
- Survivors: sons William P. (Bensalem) and Edward P. (Wayne) and nine grandchildren; Mass at St. Ann's Monastery Church; interment at St. John the Baptist Cemetery, Throop.`,

    'julia-sakosky-2008-scranton-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Times-Tribune (Scranton, Pennsylvania)
Date & Page: Monday, March 17, 2008, p. B8 (under OBITUARIES; Newspapers.com)
Headline: Jule L. Nacios / March 16, 2008

### ARCHIVAL SUMMARY & KEY DETAILS
- Jule L. Nacios, of Philadelphia and formerly Watson St., Scranton, died Sunday Mar. 16, 2008 at Sacred Heart Manor, Philadelphia; widow of William A. Nacios (d. Dec. 26, 1993).
- Born in Scranton; educated at St. Anthony's School, Throop; member of St. Ann's Basilica Parish; retired bookkeeper for the Commonwealth of Pennsylvania.
- Survivors: sons William P. Nacios (Bushkill) and Edward P. Nacios (Chapel Hill, NC); nine grandchildren and ten great-grandchildren.
- Funeral from Thomas J. Hughes Funeral Home, Mass at St. Ann's Basilica, interment at St. John the Baptist Cemetery, Throop.`,

    'mary-visotski-2007-inquirer-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Philadelphia Inquirer (Philadelphia, Pennsylvania)
Date & Page: Sunday, April 8, 2007, p. B13 (under Funeral Announcements; Newspapers.com)
Headline: VISOTSKI

### ARCHIVAL SUMMARY & KEY DETAILS
- Mary Visotski died Apr. 3, 2007, age 92, formerly of Dickson City and Throop, PA; widow of Edward.
- Survivors: daughters Marie (Tim) Sullivan and Theresa (Joe) Zack; stepchildren Ed and Bill Visotski and Linda Cortozar; 11 named grandchildren (Debbie O'Donnell, Nancy Micciolo, Frank Matyok, Gary Matyok, Joseph Zack, Randy Zack, Kim McBride, Tim Sullivan, Mike Sullivan, Mary Ellen Sullivan, Patti Ratcliffe); 13 great-grandchildren; and sister Jule Nacios.
- Mass at St. Timothy Church, Philadelphia; interment at St. Anthony Cemetery, Dickson City.`,

    'theresa-pendel-1955-scranton-obit.jpg': `### HEADLINE & PUBLICATION
Publication: The Scrantonian / Scrantonian Tribune (Scranton, Pennsylvania)
Date & Page: Sunday, July 24, 1955, p. 14 (Newspapers.com)
Headline: Theresa Baran, Throop, Is Dead

### ARCHIVAL SUMMARY & KEY DETAILS
- Mrs. Theresa Sukosky Baran, 158 Brick St., Throop (text prints "wife of Stephen Sukosky", likely conflating first husband’s surname with second husband Baran), died Saturday morning [July 23, 1955] in State Hospital after a brief illness.
- Native of Austria-Hungary; resident of Olyphant and Throop for 55 years; member of St. Anthony's Church, Throop.
- Survivors: six daughters — Mrs. Michael Sirotnak, Mrs. Stephen Wrabel, Mrs. William Nacios, and Mrs. Mary O'Bel [later Visotski] (all of Throop), Mrs. Vera Lathan (Reading), and Mrs. William Mosher (Center Islip, NY); two sons — Michael Sukosky (Willow Springs, IL) and Joseph Sukosky (Philadelphia); 17 grandchildren and 1 great-grandchild; two sisters Wasilko and Mary Scepanik (Czechoslovakia); and brother Andrew Pendel (Reading).
- Funeral Tuesday from Glinsky Funeral Home, 445 Sanderson St., Throop; Mass St. John the Baptist Church; interment parish cemetery.`,

    'james-lawley-1897-halifax-obit.jpg': `### THE HALIFAX HERALD (HALIFAX, NS) • SATURDAY, JUNE 26, 1897, P. 1 (THE DEATH ROLL)
### VERBATIM NOTICE (REPRINTING NORTH SYDNEY HERALD)
> "An old and highly respected resident of North Sydney passed away in the person of James Lawley, whose death occurred on Friday last [June 18, 1897] at the advanced age of 86 years. The deceased had been a resident of North Sydney for nearly half a century. He was born in London, England, in 1811 and emigrated to this country in 1832. Mr. Lawley was a shipbuilder by trade and was a brother of George Lawley, of East Boston, head of the firm of George Lawley & Son, the builders of the famous yacht Puritan, which won the America’s cup a few years ago. The deceased with several of his sons carried on a very successful business in boat building at North Sydney for a number of years. Mr. Lawley was an elder of the Presbyterian church and was known to all classes in the community as an honest, upright man and a very worthy citizen. He leaves a family of four sons and three daughters.—North Sydney Herald."`,

    'allen-pratt-1892-globe-obit.jpg': `### THE BOSTON GLOBE • WEDNESDAY, JANUARY 6, 1892, P. 6 (DEATHS — REPRINT OF JAN. 5, P. 2)
### VERBATIM NOTICE
> "PRATT.—In Chelsea, Jan. 4, C. Allen Pratt, 77 yrs. 3 mos. 27 ds."`,

    'oriann-lawrence-1910-globe-obit.jpg': `### THE BOSTON GLOBE • MONDAY, DECEMBER 5, 1910, P. 13 (WITH HALFTONE PORTRAIT)
Headline: OLD RESIDENT OF CHELSEA IS DEAD / Mrs Oriann L. Pratt Lived to Age of 87 Years. / Was One of the Earliest Settlers of City—Ill a Few Days.
Portrait Caption: MRS ORIANN L. PRATT.

### VERBATIM TEXT
> "Mrs Oriann L. Pratt, aged 87, one of the oldest women residents of Chelsea, died early yesterday morning [Dec. 4, 1910] at her home, 20 John st, that city. Mrs Pratt had been in fairly good health until the first of last week, when she was stricken with a cold. Pleuropneumonia set in Wednesday and she gradually failed."
> "Mrs Pratt was born in Epping, N H, in 1823, and was the last surviving member of a family of 10 children of the late Mr and Mrs Josiah Lawrence of Epping. She was the widow of Allen Pratt, the latter being the first undertaker in Chelsea."
> "Mr [sic: Mrs] Pratt had resided in Chelsea for 67 years, she being one of the early settlers in the city. At the time she came to Chelsea there were but very few houses in the city. She is survived by one daughter, Mrs Frederick F. Marshall of Revere, and a granddaughter, Mrs William E. Hixon of Chelsea. The funeral services will be held at her home at 2 p m tomorrow."`,

    'oriann-lawrence-1910-transcript-obit.jpg': `### BOSTON EVENING TRANSCRIPT • MONDAY, DECEMBER 5, 1910, P. 3
Headline: OLD-TIME RESIDENT OF CHELSEA / Mrs. O. L. Pratt the Widow of That City’s First Undertaker

### VERBATIM TEXT
> "Mrs. Oriann L. Pratt, aged eighty-seven years, one of the oldest women residents of Chelsea, died yesterday [Dec. 4, 1910] at her home at 20 John street, that city. Mrs. Pratt had been in fairly good health until the first of last week, when she was stricken with a cold. Pleuro-pneumonia set in on Wednesday and she gradually failed. Mrs. Pratt was born in Epping, N. H., in 1823, and was the last surviving member of a family of ten children of the late Mr. and Mrs. Josiah Lawrence of Epping. She was the widow of Allen Pratt, who was the first undertaker in Chelsea. Mrs. Pratt had resided in Chelsea for sixty-seven years. At the time she went to Chelsea there were only a few houses there. She is survived by one daughter, Mrs. Frederick F. Marshall of Revere, and a granddaughter, Mrs. William E. Hixon of Chelsea."`,

    'george-pratt-1843-chelsea-birth.jpg': `### MASSACHUSETTS BIRTH REGISTER
Registry: Births Registered in the Town of Chelsea for the Year Next Preceding May 1, 1844
Page & Position: Page 179, third entry (certified by Ralph Beatley, Town Clerk)

### CHILD & PARENTS
Date of Birth: July 10, 1843
Full Name of Child: Geo. W. C. Pratt [preserves middle initial C.]
Sex: Male (ditto from preceding entry)
Place of Birth: Chelsea (ditto)
First Name of Father: Will. [William Pratt]
Mother's Name: Phebe A. [maiden surname not recorded on this return]
Archival Note: Directly contradicts the secondary 1897 genealogy assigning George W. Pratt to Allen Pratt and Oriann Lawrence; do not supply Phebe’s maiden name from this return alone.`,

    'pratt-pierce-1868-ma-marriage.jpg': `### MASSACHUSETTS MARRIAGE REGISTER
Registry: Marriages Registered in the City of Chelsea, 1868
Entry No.: No. 72 (margin no. 90; bottom entry on page)
Date of Marriage: May 26, 1868

### GROOM
Full Name: George W. Pratt
Residence / Age: Chelsea · Age 24
Occupation: Carpenter
Place of Birth: Chelsea
Parents: William & Phebe A. Pratt [confirms 1843 birth return against Allen & Oriann]
Marriage No.: First

### BRIDE & OFFICIANT
Full Name: Clara I. Pierce
Residence / Age: W. Townsend · Age 18
Place of Birth: E. Boston
Parents: Amos & Delaney Pierce
Marriage No.: First
Officiant: Wm. P. Everett, Pastor, Cary Ave. Church, Chelsea`,

    'ethel-pratt-1883-ma-birth.jpg': `### MASSACHUSETTS BIRTH REGISTER
Registry: Births Registered in the Town of Stoughton for the Year 1883
Entry No.: No. 55

### CHILD & PARENTS
Date of Birth: July 19, 1883
Full Name of Child: Ethel Alice Pratt
Sex / Place of Birth: Female · Stoughton
Names of Parents: George W. & Clara I. (Pierce) Pratt
Residence of Parents: Stoughton
Occupation of Father: Farmer
Birthplace of Father: Chelsea
Birthplace of Mother: Boston`,

    'pratt-lawrence-1843-ma-marriage.jpg': `### MASSACHUSETTS MARRIAGE REGISTER
Registry: Record of Marriages, Town of Chelsea (Page 149, seventh entry)
Date of Marriage: February 23, 1843 [corrects secondary Feb. 25, 1843 date]

### PARTIES & OFFICIANT
Groom: Allen Pratt, of Chelsea
Bride: Oriann Lawrence, of Chelsea (ditto)
Solemnization: Married in Boston by Rev. Mr. Streeter`,

    'oriann-lawrence-1910-ma-death.jpg': `### MASSACHUSETTS STANDARD CERTIFICATE OF DEATH
Registry: City of Chelsea, Suffolk County, MA (Registered No. 673; stamped 48)
Place of Death: 20 John St., 5th Ward, Chelsea, MA

### PERSONAL PARTICULARS
Full Name: Oriann Pratt
Status / Husband: Female · White · Widowed (husband: Allen Pratt)
Date of Death: December 3, 1910, at 8:55 P.M. [primary cert; Dec. 5 newspapers printed Dec. 4]
Age: 87 years, 8 months, 26 days [implies birth c. March 7, 1823]
Birthplace: Epping, N.H.
Father: Josiah Lawrence (Birthplace: New Hampshire)
Mother's Maiden Name: Sarah La Bree (Birthplace: New Hampshire)

### MEDICAL & BURIAL
Cause of Death: Pneumonia (duration: 4 days); contributory: Old age
Physician: Charles Leeds, M.D., Chelsea (signed Dec. 4, 1910; attended Nov. 30–Dec. 3)
Burial: Woodlawn Cemetery, December 6, 1910 (Undertaker: C. H. Faunce, Chelsea; filed Dec. 6, 1910)`,

    'william-dalton-1822-newark-baptism.jpg': `### ENGLISH PARISH BAPTISM REGISTER
Parish: St. Mary Magdalene, Newark, County of Nottingham, England
Page & Entry: Page 295, Entry No. 2354 (margin no. 82)

### BAPTISM ENTRY
When Baptized: April 12, 1822
Child's Christian Name: William, son of Stephen & Ann Dalton
Abode: Newark
Quality, Trade, or Profession: Millwright
Officiant: W. T. Wild, Curate
Archival Note: Matches William Dalton’s June 16, 1845 Newark marriage (father Stephen Dalton, millwright) and 1841 Newark census, disproving the 1819 Nottingham baptism under Edward & Amy Dalton.`,

    'dalton-noble-1845-newark-marriage.jpg': `### ENGLISH PARISH MARRIAGE REGISTER
Parish: Parish Church of Newark, County of Nottingham, England (by Banns)
Page & Entry: Page 11, Entry No. 22
Date of Marriage: June 16, 1845

### GROOM
Full Name: William Dalton
Age / Condition: Of full age · Bachelor
Rank or Profession: Mill-wright
Residence: Newark
Father: Stephen Dalton · Mill-wright [proves Newark millwright parentage, excluding Edward Dalton]

### BRIDE & WITNESSES
Full Name: Mary Ann Noble
Age / Condition: Of full age · Spinster
Residence: Newark
Father: James Noble · Farmer
Officiant: J. G. Bussell, Vicar
Signatures: William Dalton; Mary Ann Noble (her X mark)
Witnesses: William Bousard [reading uncertain] (his X mark); Jane Dalton`,

    'edward-dalton-1819-nottingham-baptism.jpg': `### ENGLISH PARISH BAPTISM REGISTER (DISPROVED NAMESAKE)
Parish: St. Mary, Nottingham, County of Nottingham, England
Page & Entry: Page 314, Entry No. 989 (second from bottom; duplicate copy reads "Amey")

### BAPTISM ENTRY
When Baptized: December 19, 1819
Child's Christian Name: William, son of Edward & Amy Dalton
Abode: Pomfret Street, Nottingham
Quality, Trade, or Profession: Whip Maker
Officiant: Geo. Wilkins, Vicar
Archival Note: Primary record for Edward and Amy Dalton (no maiden surname Taupin appears). Excluded from Newark millwright William Dalton, whose 1845 marriage names father Stephen Dalton, millwright.`,

    'walter-dalton-1871-uk-census.jpg': `### 1871 CENSUS OF ENGLAND & WALES
Reference: PRO RG 10/3270, Folio 17, Page 27, Schedule 162
Location: 163 Upper Conduit St., Parish of St. Margaret, East Margaret Ward, Leicester

### HOUSEHOLD MEMBERS
- Dalton, Mary Ann (Head): Widow · Age 40 · Born Nottinghamshire, Newark
- Dalton, Maryann (Daughter): Unmarried · Age 23 · Machinist · Born Lincolnshire, Grantham [Benjamin crossed out]
- Dalton, Aaron (Son): Unmarried · Age 18 · Elastic Weaver · Born Nottinghamshire, Newark
- Dalton, Walter (Son): Unmarried · Age 16 · Elastic Weaver · Born Nottinghamshire, Newark [corrected over Warwickshire, Bedworth]
- Spencer, Thos. (Lodger): Unmarried · Age 34 · Elastic Weaver · Born Warwickshire, Bedworth [later married Mary Ann]
- Whetstone, David [written Wilstone] (Lodger): Unmarried · Age 25 · Elastic Weaver · Born Warwickshire, Bedworth`,

    'walter-dalton-1881-uk-census.jpg': `### 1881 CENSUS OF ENGLAND & WALES
Reference: PRO RG 11/3158, Page 27, Schedule 161
Location: 42 Upper Conduit St., Parish of St. Margaret, East St. Margaret Ward, Leicester

### HOUSEHOLD MEMBERS
- Spencer, Thomas (Head): Married · Age 44 · Beerhouse Keeper · Born Warwickshire, Bedworth
- Spencer, Mary Ann (Wife): Married · Age 49 · Born Nottinghamshire, Newark [widow of William Dalton; remarried 1871]
- Dalton, Walter (Son/Stepson): Unmarried · Age 25 · Greengrocer · Born Nottinghamshire, Newark
- Bramaley, Eliza (Servant): Unmarried · Age 21 · General Servant · Born Staffordshire, Burton-on-Trent`,

    'walter-dalton-1889-naturalization.jpg': `### NATURALIZATION PETITION & ADMISSION
Court: Police Court of the City of Brockton, Plymouth County, Massachusetts
Record: Vol. 1, Year 1889, Petition No. 182 (sworn & admitted November 6, 1889)

### PETITIONER PARTICULARS
Petitioner: Walter Dalton, Elastic Weaver, 393 Warren Ave., Brockton, MA
Date & Place of Birth: October 24, 1854 · Newark, County of Nottingham, England (now about 35 yrs.)
Arrival in U.S.: New York, on or about October 17, 1883 [corrects 1900 census "1882"]
Declaration of Intention: Police Court of Brockton, October 12, 1887
Former Sovereign: Victoria, Queen of Great Britain and Ireland
Witnesses: Henry Turner (123 Battle St., Brockton) & William Ward (88 Richmond St., Brockton)
Signature & Oath: Signed "Walter Dalton"; witnesses & oath sworn Nov. 6, 1889 before Charles W. Robinson, Clerk`,

    'bradbury-beasley-1836-bedworth-marriage.jpg': `### ENGLISH PARISH MARRIAGE REGISTER
Parish: Parish of Bedworth, County of Warwick, England
Page & Entry: Page 204, Entry No. 610
Date of Marriage: August 21, 1836 (by Banns)

### PARTIES & WITNESSES
Groom: William Bradbury, of this Parish, a Bachelor (signed by mark +)
Bride: Emma Beasley, of this Parish, a Spinster (signed by mark +)
Officiant: Edward C. Swainson
Witnesses: James Jaques (by mark +); Thomas Weston`,

    'emma-bradbury-1859-bedworth-baptism.jpg': `### ENGLISH PARISH BAPTISM REGISTER
Parish: Parish of Bedworth, County of Warwick, England
Entry No.: No. 3250 (bottom entry on page)

### BAPTISM ENTRY
Date of Birth: March 16, 1859
When Baptized: September 4, 1859
Child's Christian Name: Emma Bradbury
Parents: William & Emma Bradbury
Abode: Bedworth
Quality, Trade, or Profession: Miner
Officiant: W. J. [or W. S.] Crouch`,

    'william-nacios-jr-1912-pa-birth-cert.jpg': `### PENNSYLVANIA CERTIFICATE OF BIRTH
Issuer: Commonwealth of Pennsylvania — Bureau of Vital Statistics
File No.: 110847 (Reg. Dist. No. 593 [blue pencil 6]; Registered No. 103)
Place of Birth: Belmont [Bellman] St., Borough of Throop, Lackawanna County, PA

### CHILD & PARENTS
Full Name of Child: William Nacios [handwritten correction over crossed-out "Nachic"]
Sex / Legitimate: Male · Yes
Date of Birth: July 11, 1912, at 3:00 P.M. (3rd child of mother, 3 living)
Father: Wicenty Nacios [corrected over "Wm Nachic"] · Belmont St., Throop · White · Age 33 · Born Poland · Miner
Mother's Maiden Name: Mary Domalofski [Domislawska] · Throop · White · Age 35 · Born Poland · Housework

### CERTIFICATION
Attending Physician: Willard H. Peck, Physician, Scranton, Pa.
Filed: July 12, 1912 · Registrar: M. J. McGowan`,

    'william-nacios-jr-1933-pennstate-portrait.jpg': `### UNIVERSITY YEARBOOK PORTRAIT
Publication: La Vie 1933 (The Pennsylvania State College), Page 126
Subject: William A. Nacios (Senior Studio Portrait)

### PRINTED BIOGRAPHICAL CAPTION
Hometown: Throop
Curriculum: Arts and Letters
Activities & Athletics: Skull and Bones; International Relations Club; Golf (1, 2, 3), Captain (4)`,

    'william-nacios-sr-1942-wwii-draft.jpg': `### WWII FOURTH REGISTRATION DRAFT CARD (D.S.S. FORM 1)
Serial No.: U 1389 (Local Board No. 5, 729 Main St., Dickson City, Lackawanna County, PA)
Date of Registration: April 27, 1942 (Registrar: Esther Needle)

### REGISTRANT PARTICULARS
Full Name: William Nacios (signed "William Nacios")
Place of Residence: 110 Bellman St., Throop, Lackawanna County, PA
Mailing Address: 110 Bellman St., Dickson City, PA
Age / Date of Birth: Age 61 · December 15, 1880 [agrees with 1930–40 census ages; conflicts with 1960 death cert "1883"]
Place of Birth: Poland
Contact Person: William Nacios, 110 Bellman St., Throop, PA
Employer: Unemployed
Physical Description (reverse): White · 5 ft. 8 in. · 175 lb. · Gray eyes · Gray hair · Ruddy complexion · Scar on right side of neck`,

    'mary-domislawska-1910-pa-nietupski-death.jpg': `### PENNSYLVANIA CERTIFICATE OF DEATH (CANDIDATE PRIOR-MARRIAGE CHILD)
Issuer: Commonwealth of Pennsylvania — Bureau of Vital Statistics
File No.: 60613 (Reg. Dist. No. 593; Registered No. 41)
Place of Death: Bellman St., Borough of Throop, Lackawanna County, PA

### PERSONAL PARTICULARS
Full Name: Wicktor Nietupski
Sex / Color / Status: Male · White · Single
Date of Birth / Age: November 10, 1907 (Penn.) · 2 years, 6 months, 22 days
Father: Wicktor Nietupski (Birthplace: Russia)
Mother's Maiden Name: Mary Domyslawska (Birthplace: Russia) [exact surname & street match to Mary (Domislawska) Nacios]
Informant: Wicktor Nietupski, Throop, PA

### MEDICAL & BURIAL
Date of Death: June 3, 1910, at 8:00 A.M.
Cause of Death: Cerebro Spinal Meningitis (duration: 14 days)
Physician: Hy Halpert, M.D., 317 Linden St. (signed June 3, 1910)
Burial: Priceburg Polish, June 5, 1910 (Undertaker: Frank Kapalski, Scranton; filed 6/3/1910, Registrar M. J. McGowan)`,

    'anna-nacios-1915-pa-death-cert.jpg': `### PENNSYLVANIA CERTIFICATE OF DEATH
Issuer: Commonwealth of Pennsylvania — Department of Health, Bureau of Vital Statistics
File No.: 28336 (Reg. Dist. No. 593 [blue pencil 6]; Registered No. 27)
Place of Death: 110 Bellman St., Borough of Throop, Lackawanna County, PA

### PERSONAL PARTICULARS
Full Name: Anna Nacies [Anna Nacios, born Dec. 26, 1914]
Sex / Color / Status: Female · White · Single
Date of Birth / Age: December 26, 1914 (Penn.) · 2 months, 23 days
Father: Wicenty Nacies [Wincenty / William Nacios] (Birthplace: Russia)
Mother's Maiden Name: Mary Domyslowska (Birthplace: Russia) [matches 1910 Nietupski cert verbatim]
Informant: Wicenty Nacies, 110 Bellman St.

### MEDICAL & BURIAL
Date of Death: March 22, 1915, at 12:30 A.M.
Cause of Death: Broncho-pneumonia (17 days); contributory: Marasmus (2 1/2 months)
Physician: W. H. Peck, M.D., Scranton (signed March 22, 1915)
Burial: Dickson Cemetery, March 23, 1915 (Undertaker: Frank Kapalski, Scranton; filed 3/22/1915, Registrar M. J. McGowan)`,

    'julia-sakosky-1912-pa-birth-cert.jpg': `### PENNSYLVANIA CERTIFICATE OF BIRTH
Issuer: Commonwealth of Pennsylvania — Bureau of Vital Statistics
File No.: 110859 (Reg. Dist. No. 593 [blue pencil 6]; Registered No. 106)
Place of Birth: Borough of Throop, Lackawanna County, PA

### CHILD & PARENTS
Full Name of Child: Julley Sukosky [Julia "Jule L." Sakosky]
Sex / Legitimate: Female · Yes
Date of Birth: June 30, 1912, at 11:45 [A.M./P.M. unclear] (4th child of mother, 4 living)
Father: Mike Sukosky · Brick Street · White · Age 41 · Birthplace Russia · Miner
Mother's Maiden Name: Treassey Pendel [Theresa Pendel] · Brick Street · White · Age 30 · Birthplace Russia · H.W.
Archival Note: Records Russia for both parents, conflicting with Austria/Austria-Hungary on 1914–1955 records; corrects chart copy-paste date June 23, 1912.

### CERTIFICATION
Midwife: Mrs. Margearet Hamilton, Bellman Street, Throop
Filed: July 12, 1912 · Registrar: M. J. McGowan`,

    'mary-visotski-1914-pa-birth-cert.jpg': `### PENNSYLVANIA CERTIFICATE OF BIRTH
Issuer: Commonwealth of Pennsylvania — Bureau of Vital Statistics
File No.: 227931 (Reg. Dist. No. 593; Registered No. 3)
Place of Birth: 158 Brick St., Borough of Throop, Lackawanna County, PA

### CHILD & PARENTS
Full Name of Child: Mary Sukoski [Mary Gloria Sakosky O'Bel Visotski; penciled "Sukoski"]
Sex / Legitimate: Female · Yes
Date of Birth: September 17, 1914, at 3:00 P.M. [handwritten "Sept 17"; Ancestry misindexes July 17]
Father: Michael Sukoski · 158 Brick St. · White · Age 44 · Birthplace Austria-Hungary · Miner
Mother's Maiden Name: Teresa Pendal [Theresa Pendel] · 158 Brick St. · White · Age 31 · Birthplace Austria-Hungary · Housewife
Children of Mother: 8 total born, 5 now living [as entered]

### CERTIFICATION
Physician: J. J. O'Connor, Dickson City, Pa.
Filed: November 8, 1914 (11-8-14) · Registrar: M. J. McGowan`,

    'theresa-sukosky-1916-pa-birth-cert.jpg': `### PENNSYLVANIA CERTIFICATE OF BIRTH
Issuer: Commonwealth of Pennsylvania — Bureau of Vital Statistics
File No.: 140030 (Reg. Dist. No. 593; Registered No. 216)
Place of Birth: 158 Brick St., Borough of Throop [corrected over Dickson City], Lackawanna County, PA

### CHILD & PARENTS
Full Name of Child: Theresa Sukosky
Sex / Legitimate: Female · Yes
Date of Birth: August 14, 1916, at 3:30 P.M.
Father: Michael Sukosky · Throop · White · Age 45 · Birthplace Austria-Hungary · Miner
Mother's Maiden Name: Theresa Pindel [Theresa Pendel] · Throop · White · Age 33 · Birthplace Austria-Hungary · H.W.
Children of Mother: Total overwritten; 6 now living

### CERTIFICATION
Physician: J. J. O'Connor, Dickson City
Filed: August 18, 1916 (8/18/1916) · Registrar: M. J. McGowan`,

    'michael-sakosky-1920-census.jpg': `### 1920 U.S. FEDERAL CENSUS
Location: Borough of Throop, Lackawanna County, Pennsylvania
Enumeration: SD 9 · ED 204 · Sheet 9A · Enumerated January 30, 1920 by J. R. Rosenfeld
Address: 158 Brick Street (Dwelling 118 · Family 136 · Home Owned Free)

### HOUSEHOLD MEMBERS (LINES 30–39)
- Sukoskey, Mike (Head): Male · White · Age 48 · Married · Immig. 1895 (Naturalized 1902) · Born Austria (Slovak) · Labor, Coal Mines
- Sukoskey, Theresa (Wife): Female · White · Age 37 · Married · Immig. 1900 (Alien) · Born Austria (Slovak)
- Sukoskey, Anna (Daughter): Female · Age 17 · Single · Born Pennsylvania · Washing, Homes
- Sukoskey, Veronica (Daughter): Female · Age 14 · Single · Born Pennsylvania · Winder, Silk Mill
- Sukoskey, Margaret (Daughter): Female · Age 12 · Single · Born Pennsylvania · Silk Mill
- Sukoskey, Julia (Daughter): Female · Age 7 · Single · Attended school · Born Pennsylvania
- Sukoskey, Mary (Daughter): Female · Age 5 · Single · Attended school · Born Pennsylvania
- Sukoskey, Theresa (Daughter): Female · Age 3 · Single · Born Pennsylvania
- Sukoskey, Mike (Son): Male · Age 1 · Single · Born Pennsylvania
- Krzyak [reading uncertain], Mike (Boarder): Male · Age 34 · Married · Immig. 1910 (Alien) · Born Austria (Slovak) · Labor, Coal Mines`,

    'michael-sakosky-1926-pa-death-cert.jpg': `### PENNSYLVANIA CERTIFICATE OF DEATH
Issuer: Commonwealth of Pennsylvania — Department of Health, Bureau of Vital Statistics
File No.: 37082 (Primary Reg. Dist. No. 593; Registered No. 15)
Place of Death: 158 Brick St., 3rd Ward, Borough of Throop, Lackawanna County, PA

### PERSONAL PARTICULARS
Full Name: Michael Sukovsky [Michael Sakosky]
Sex / Color / Status: Male · White · Married [spouse line left blank]
Age: About 50 years
Occupation: Labor, Coal Mines
Birthplace: Austria
Father: Michael Sukovsky (Birthplace: Austria)
Mother's Maiden Name: Mary Lukach (Birthplace: Austria)
Informant: Terisa Sukowsky [Theresa Pendel], 158 Brick St.

### MEDICAL & BURIAL
Date of Death: March 11, 1926, at 10:30 A.M.
Cause of Death: Pulmonary Tuberculosis (duration: 1 yr.); contributory: Myocarditis
Physician: J. J. O'Connor, M.D., Olyphant, Pa. (attended Jan. 1–Mar. 11, 1926)
Burial: Throop, Pa., March 14, 1926 (Undertaker: Daniel H. Tripak [reading uncertain], Scranton; filed Mar. 12, 1926, Registrar Arthur E. Jones)`,

    'theresa-pendel-1955-pa-death-cert.jpg': `### PENNSYLVANIA CERTIFICATE OF DEATH
Issuer: Commonwealth of Pennsylvania — Department of Health, Bureau of Vital Statistics
File No.: 60847 (Primary Dist. No. 3511-327; Registered No. 963)
Place of Death: State Hospital, Scranton, Lackawanna County, PA (stay: 19 days)
Usual Residence: Clarks Summit State Hospital, Clarks Summit, Lackawanna County, PA

### PERSONAL PARTICULARS
Full Name: Theresa Baran [Theresa (Pendel) Sakosky Baran]
Date of Death: July 23, 1955, at 7:02 A.M. D.S.T.
Sex / Color / Status: Female · White · Married
Date of Birth / Age: June 23, 1883 · Age 72 years
Occupation: Housewife, Own Home
Birthplace / Citizenship: Austria · U.S.
Father's Name: John Pendel [no middle name or suffix given]
Mother's Maiden Name: Don't Know
Social Security No.: [Blank on original certificate]
Informant: Mrs. Mary Obell [daughter Mary Sakosky Visotski], 158 Brick St., Throop, PA

### MEDICAL & BURIAL
Cause of Death: Chronic pyelonephritis with uremia; arteriosclerotic cardiovascular disease (Autopsy: No)
Physician: M. Peter Farini [reading uncertain], M.D., Scranton State Hospital (signed 7-25-55)
Burial: St. John's Cemetery, Throop, Lackawanna Co., PA, July 26, 1955 (Funeral Director: John F. Glinsky, Throop; rec'd 7-26-55, Registrar Helen J. Williams)`,

    'andrew-pendel-1964-pa-death-cert.jpg': `### PENNSYLVANIA CERTIFICATE OF DEATH (COLLATERAL BROTHER)
Issuer: Commonwealth of Pennsylvania — Department of Health, Vital Statistics
File No.: 104080-64 (Primary Dist. No. 06001-085; Local Reg. No. 2252)
Place of Death: St. Joseph's Hospital, Reading, Berks County, PA
Residence: 521 Franklin St., Reading, PA

### PERSONAL PARTICULARS
Full Name: Andrew Pendel [named as Reading brother in Theresa Baran's 1955 obituary]
Date of Death: November 13, 1964, at 7:30 P.M. E.S.T.
Sex / Color / Status: Male · White · Widowed
Date of Birth / Age: January 11, 1891 · Age 73 years
Occupation: Polisher
Birthplace / Citizenship: Czechoslovakia · U.S.A.
Social Security No.: [Blank on original certificate]
Full Name of Spouse: Mary Gombar
Father's Name: John Pendel
Mother's Maiden Name: Mary Fletcher [strong collateral primary evidence for Theresa's parents]
Informant: Dr. Elmer Pendel

### MEDICAL & BURIAL
Cause of Death: Cerebral Hemorrhage (2 days) due to Arteriosclerosis
Burial: Gethsemane Cemetery, Laureldale, Berks County, PA, November 17, 1964 (Funeral Director: Edward A. Kopicki, Reading; rec'd Nov. 16, 1964)`,

    'wormell-lawley-1867-ma-marriage.jpg': `### MASSACHUSETTS MARRIAGE REGISTER
Registry: Marriages Registered in the City of Boston for the Year 1867
Entry No.: No. 2193 (entered as 93 beneath 2179)
Date of Marriage: August 22, 1867

### GROOM
Full Name: William Womell [William Charles Wormell]
Residence / Age: Boston · Age 28
Occupation: Mariner
Place of Birth: Prussia
Parents: Charles & Anna [Wormell]
Marriage No.: First

### BRIDE & OFFICIANT
Full Name: Elizabeth Lawley
Residence / Age: Boston · Age 24 [implies birth c. 1842–43, vs. 1841 census & 1848 secondary date]
Place of Birth: Sydney, C.B. [Cape Breton, Nova Scotia]
Parents: James & Isabella [Lawley]
Marriage No.: First
Officiant: Rev. S. Lapham, Boston (ditto from entry 92)`,

    'william-wormell-1878-naturalization.jpg': `### U.S. FEDERAL NATURALIZATION PETITION & ADMISSION
Court: District Court of the United States, District of Massachusetts, Boston
Page & Date: Pages 188 (petition) & 187 (witnesses, oath & admission) · April 22, 1878

### PETITIONER STATEMENT (SIGNED)
Petitioner: William C. Wormell, of Boston, Mariner
Date & Place of Birth: February 12, 1839 · Prussia, Germany (age about 39)
Arrival in U.S.: Boston, on or about February 29, 1856 ("being then a minor under the age of eighteen years") [conflicts with 1900 census arrival "1860"]
Former Sovereign: William, Emperor of Germany
Signature: Wm. C. Wormell (sworn April 22, 1878 before E. Bassett, Dep. Clerk)

### WITNESSES & ADMISSION (PAGE 187)
Witnesses: S. P. [or S. A.] Holm & Martin Adams (swore 5 years' Boston residency)
Admission: Admitted a U.S. citizen at Special District Court, Boston, April 22, 1878`,

    'william-wormell-1908-ma-death.jpg': `### MASSACHUSETTS RETURN OF A DEATH
Registry: City of Brockton, Plymouth County, MA (Registered No. 707; stamped 75)
Place of Death: 24 Douglas Ave., Brockton, MA

### PERSONAL PARTICULARS
Full Name: William C. Wormelle
Date of Death: December 23, 1908
Age: 68 years, 10 months, 11 days [implies Feb. 12, 1840 vs. Feb. 12, 1839 on 1878 petition]
Sex / Color / Status: Male · White · Married
Birthplace: Germany
Father / Mother: Unknown / Unknown
Occupation: Shoe operative
Informant: Son

### MEDICAL & BURIAL
Cause of Death: Acute Lobar Pneumonia (attended Dec. 18–23, 1908)
Physician: Daniel E. Brown, M.D., Brockton (signed Dec. 24, 1908)
Burial: Woodlawn Cemetery, Everett, December 26, 1908 (Undertaker: F. S. Howard, Brockton; filed Jan. 1, 1909, Clerk DeWitt C. Packard)`,

    'frederick-wormelle-sr-1942-wwii-draft.jpg': `### WWII FOURTH REGISTRATION DRAFT CARD (D.S.S. FORM 1)
Serial No.: U 1944 (Local Board #42, Court House, Brockton, Plymouth County, MA)
Date of Registration: April 27, 1942 (Registrar: Helen F. Mountfort)

### REGISTRANT PARTICULARS
Full Name: Frederick William Wormelle (signed "Frederick W. Wormelle")
Place of Residence: 15 Oakdale St., Brockton, Plymouth County, MA
Mailing / Business Address: 106 Main St., Brockton, MA (Employer: Self)
Age / Date of Birth: Age 61 · January 7, 1881
Place of Birth: Boston, Mass.
Contact Person: Mrs. Edith Wormelle, 15 Oakdale St., Brockton, Mass.
Physical Description (reverse): White · 5 ft. 10 in. · 182 lb. · Blue eyes · Gray hair · Light complexion · Scar right cheek, glasses`,

    'frederick-wormelle-jr-1940-wwii-draft.jpg': `### WWII DRAFT REGISTRATION CARD (D.S.S. FORM 1)
Serial / Order No.: Serial 20 · Order 803 (Local Board #66, Falmouth, Barnstable County, MA)
Date of Registration: October 16, 1940 (Registrar: Madeline P. Broadbent; Board stamp Nov. 4, 1940)

### REGISTRANT PARTICULARS
Full Name: Frederick William Wormelle Jr. (signed "F. W. Wormelle, Jr.") [note middle name "William" vs. secondary "Walter"]
Address: Scranton Ave., Falmouth, Barnstable County, MA
Age / Date of Birth: Age 24 · April 16, 1916
Place of Birth / Citizenship: Brockton, Mass. · U.S.A.
Contact Person: Mrs. Beatrice Hall Wormelle (Wife), Scranton Ave., Falmouth, MA
Employer & Business: Falmouth Marine Railways, Scranton Ave., Falmouth, MA
Physical Description (reverse): White · 5 ft. 7 1/2 in. · 170 lb. · Blue eyes · Brown hair · Light complexion`,

    'frederick-phillips-1964-patent-us3133363.pdf': `### U.S. PATENT & CERTIFICATE OF CORRECTION
Patent No.: U.S. Patent 3,133,363 (Patented May 19, 1964; Filed Dec. 10, 1962, Ser. No. 243,393)
Title: Receptacle for Athletic Shoe Cleat or Spike (Class 36-59, 4 Claims)

### INVENTOR & EXECUTORS (PAGE 2)
Inventor: Fred C. Phillips, Stoughton, Mass. (deceased; Attorneys: Morse & Altman)
Executors of Will: Frederick W. Wormelle, Jr. (Falmouth), Robert B. Snow (Stoughton), and Robert C. Howard (East Bridgewater)

### CERTIFICATE OF CORRECTION (PAGE 3)
Date Signed: August 4, 1964 (Edward J. Brenner, Commissioner of Patents; Ernest W. Swider, Attesting Officer)
Correction Text: In the grant and specification heading, for "Frederick W. Warmelle, Jr." read "Frederick W. Wormelle, Jr."`,

    'george-lawley-1928-ns-death.jpg': `### NOVA SCOTIA DEATH REGISTRATION (COLLATERAL SON)
Registry: Province of Nova Scotia — Cape Breton County, North Sydney (File 118, stamped 229, Reg. No. 2)
Place of Death: Musgrave Street, North Sydney, Cape Breton, NS

### PERSONAL PARTICULARS
Full Name: George Lawley (Male · English · Widowed · Farmer)
Date of Death: June 22, 1928
Date of Birth / Age: June 1, 1845 · Age 82 yrs., 10 [or 11] mos., 30 days (as entered; life resident)
Birthplace: Nova Scotia
Father: James Lawley (Birthplace: England)
Mother's Maiden Name: Isabella Kelly (Birthplace: Nova Scotia) [primary confirmation of Isabella's maiden surname]
Informant: Tom Lawley, North Sydney (Relationship: Brother)

### MEDICAL & BURIAL
Cause of Death: Pneumonia (duration: 4 days; Autopsy: No; Physician: J. S. Munro, M.D.)
Burial: North Sydney, June 24, 1928 (Undertaker: W. J. Dooley; filed July 7, 1928, Registrar A. R. Forbes)`,

    'george-lawley-1880-ns-marriage.jpg': `### NOVA SCOTIA MARRIAGE REGISTER (COLLATERAL SON)
Registry: Marriages Solemnized in the County of Inverness, 1880 (Book 1825, Page 100, Entry 35)
Date & Place of Marriage: August 5, 1880 · River View (by License, Presbyterian)

### GROOM & BRIDE
Groom: George Lawley · Age 33 [implies b. c. 1846–47, vs. June 1, 1845 on 1928 death] · Bachelor · Farmer · Res. & born North Sydney
Groom's Parents: James & Isabella Lawley (Father's trade: Carpenter)
Bride: Mary A. McDonald · Age 32 · Spinster · Res. Cow Bay, born Mira · Parents: John & Annie (Tailor)
Witnesses & Minister: Stanley O'Brien & B. S. McDougall · Rev. D. McDougall`,

    'james-lawley-1871-ns-census.jpg': `### 1871 CENSUS OF CANADA
Location: District No. 205 Cape Breton, Sub-District b (Sydney Mines), Division 2, Nova Scotia
Pages & Household: Schedule 1, Pages 56–57 · Dwelling 207 · Family 210 (amended over 206/209)

### LAWLEY HOUSEHOLD (P. 56 LINES 18–20 & P. 57 LINES 1–4)
- Lawley, James: Male · Age 59 · Born England · Presbyterian (C.L.P.) · English origin · Boat-Builder · Married
- Lawley, Isabella: Female · Age 56 · Born Nova Scotia · Presbyterian (C.L.P.) · English origin · Married
- Lawley, George H.: Male · Age 25 · Born Nova Scotia · Boat-Builder
- Lawley, John: Male · Age 22 · Born Nova Scotia · Boat-Builder
- Lawley, Lydia E.: Female · Age 20 · Born Nova Scotia · Servant
- Lawley, Isabella E.: Female · Age 18 · Born Nova Scotia · Servant
- Lawley, Thomas A.: Male · Age 14 · Born Nova Scotia · Attending school
Adjacent Note: Preceding household (p. 56, lines 9–17) is Henry Kelly, 48, Irish, Ship-Carpenter (adjacency does not establish kinship).`,

    'frederick-phillips-1884-ma-birth.jpg': `### MASSACHUSETTS BIRTH REGISTER
Registry: Births Registered in the Town of Wilbraham for the Year 1884 (Entry No. 12; recorded Feb. 6, 1885)

### CHILD & PARENTS
Date of Birth: July 16, 1884
Full Name of Child: Frederick C. Phillips [middle initial partially in fold]
Sex / Place of Birth: Male · Wilbraham
Parents: Moses & Viola Phillips (Residence: Wilbraham)
Occupation of Father: Paper Maker [conflicts with secondary account of lifelong barber]
Birthplace of Father: Canada [conflicts with secondary Massachusetts birthplace claim]
Birthplace of Mother: Monterey [Massachusetts]`,

    'phillips-pratt-1914-ma-marriage.jpg': `### MASSACHUSETTS MARRIAGE REGISTER
Registry: Marriages Registered in the Town of Stoughton for the Year 1914 (Page 133, Entry No. 40; recorded Jan. 1915)
Date & Place of Marriage: August 15, 1914 · Stoughton [corrects secondary July 18, 1914 date]

### GROOM
Full Name: Fred C. Phillips
Age / Marriage No.: Age 30 · 1st
Residence / Occupation: Stoughton · Manufacturer
Place of Birth: No. Wilbraham
Parents: Moses Phillips & Viola L. Hall

### BRIDE & OFFICIANT
Full Name: Ethel A. Pratt
Age / Marriage No.: Age 31 · 1st
Residence / Occupation: Stoughton · Printer
Place of Birth: Stoughton
Parents: George W. Pratt & Clara Isabel Pierce
Officiant: J. M. Olmsted, M.G., Brockton (certified by Geo. O. Wentworth, Town Clerk)`,

    'viola-hall-1891-ma-marriage.jpg': `### MASSACHUSETTS MARRIAGE REGISTER (SECOND MARRIAGE)
Registry: Marriages Registered in the City of Chicopee for the Year 1891 (Page 566, Entry No. 29)
Date & Place of Marriage: February 10, 1891 · Palmer, MA

### GROOM & BRIDE
Groom: John Connors · Res. Chicopee · Age 38 · Bricklayer · Born Ireland · Parents: Timothy & Mary (Smith) · Second marriage
Bride: Viola Phillips · Res. N. Wilbraham · Age 35 · At home · Born Lee · Parents: Jacob Hall & Ann D. · Second marriage
Officiant: Thos. P. McDonnell, Catholic Priest, Palmer
Archival Note: Explicitly links "Viola Phillips" to father Jacob Hall; compare mother "Ann D." (Ann Dee on Palmer/Wilbraham copies) against "Fidelia" on 1880 marriage and 1899 death.`,

    'viola-hall-1899-ma-death.jpg': `### MASSACHUSETTS DEATH REGISTER
Registry: Deaths Registered in the City of Chicopee for the Year 1899 (Page 84, Entry No. 124 / stamped 3197)

### DECEASED & PARENTS
Date of Death: April 13, 1899 (recorded May 12, 1899; Clerk John D. White)
Full Name: Viola L. Connors (wife of John Connors)
Sex / Condition / Age: Female · Married · Age 43
Cause of Death: Pneumonia
Residence / Occupation: Chicopee · Housewife
Place of Birth: Tyringham, MA
Father: Jacob Hall (Birthplace: [Mass. or Maine, unclear])
Mother: Fidelia (Birthplace: Monterey, MA)`,

    'viola-hall-1880-hoyle-marriage.jpg': `### MASSACHUSETTS MARRIAGE REGISTER (UNRESOLVED HOYLE / PHILLIPS PUZZLE)
Registry: Marriages Registered in the Town of Wilbraham for the Year 1880 (Entry No. 9)
Date of Marriage: August 1, 1880

### GROOM & BRIDE
Groom: Moses H. Hoyle [clearly "Hoyle", NOT Phillips] · Age 22 · First · Res. Wilbraham · Barber · Born Canada · Parents: Moses & Lizzie Hoyle
Bride: Viola Hall · Age 24 · First · Res. Wilbraham · Operative · Born Tyringham · Parents: Jacob & Fidelia Hall
Officiant: Rev. Thos. J. Sullivan, Palmer, Mass.
Archival Note: Six weeks earlier (June 16, 1880 census, Wilbraham p. 23), 22-year-old Canada-born barber Moses Jr. (parents Moses & Elizabeth) appears as "Philips"; alias/clerical shift remains open pending Palmer Catholic register.`,

    'moses-phillips-1880-census.jpg': `### 1880 U.S. FEDERAL CENSUS
Location: Town of Wilbraham, Hampden County, Massachusetts
Enumeration: SD 60 · ED 285 · Page 23 (stamped 191 C) · June 16, 1880 · Henry M. Bliss
Household: Dwelling 203 · Family 232 (lines 31–37)

### HOUSEHOLD MEMBERS
- Philips, Moses (Head): White · Male · Age 53 · Married · Carpenter · Born Canada (parents Canada)
- Philips, Elizabeth (Wife): White · Female · Age 51 · Married · Keeping house · Born New York (parents Canada)
- Philips, Hattie [reading uncertain] (Daughter): Age 20 · Single · Works in paper mill · Born Canada
- Philips, Elizabeth (Daughter): Age 18 · Single · Works in paper mill · Born Canada
- Philips, Daniel (Son): Age 15 · Single · Works in paper mill · Born Canada
- Philips, Joseph (Son): Age 13 · Single · At school · Born Canada
- Philips, Moses Jr. (Son): Age 22 (overwritten) · Single · Barber · Born Canada (father Canada, mother N.Y.)
Archival Note: Viola Hall (24, paper mill) appears one page earlier (p. 22, line 5); compare Aug. 1, 1880 marriage of Moses H. Hoyle (22, barber, Canada, parents Moses & Lizzie) to Viola Hall.`,

    'bartholomew-musgrave-1782-loyalist-associates.jpg': `### PORT ROSEWAY ASSOCIATES LOYALIST ROLL (NEW YORK, 1782–83)
Archive: Library and Archives Canada, MG 9, B 9-14, Vol. 1 (Shelburne, N.S. / Reel H-984, Image 20)
Page & Section: Page (14), Section M (third entry from bottom)

### ROLL ENTRY
Name: Barthow. Musgrave [Bartholomew Musgrave]
Trade or Profession: [Blank]
Household Count: 1 Man · 1 Woman · 3 Children · 0 Servants · Total 5
By Whom Recommended: Mr. Sparling [corroborates close New York Loyalist tie to the Sparling family]`,

    'bartholomew-musgrave-1785-shelburne-baptism.jpg': `### CHRIST CHURCH, SHELBURNE ANGLICAN REGISTER (TYPED TRANSCRIPT)
Archive: Library and Archives Canada, MG9-B8-27-2, Reel C-3026, Image 363
Heading: Baptisms (Anglican), Shelburne, N.S., from the Rev. Dr. Walter's Records, p. (3) / 372

### BAPTISM ENTRY
Date of Baptism: September 18, 1785
Entry Text: Anna, Daugr. of Barto. & Ann Musgrove [Bartholomew Musgrave & Anne (Sparling)]
Archival Note: Confirms Bartholomew and Ann Musgrove in Shelburne in 1785 (followed by son Bartholomew baptized April 13, 1788, image 369); no birth date or maternal maiden surname stated.`,

    'elizabeth-musgrave-1795-sydney-sponsors.jpg': `### ST. GEORGE'S, SYDNEY ANGLICAN REGISTER (CAPE BRETON, c. 1795)
Archive: Library and Archives Canada, MG9-B8-28, Reel C-3026, Image 562 (pp. 10 & 9; adjacent right-page marriage dated March 17, 1795 by Rev. Ranna Cossit)

### LEFT-PAGE SPONSOR GROUPS (TOP THREE ENTRIES)
Group 1 Parents & Sponsors: [Adam] & Margaret Moore · Sponsors: Philip Sparling, George Green, Elisabeth Musgrove
Group 2 Parents & Sponsors: Bartholomew & Ann Musgrove [Anne Sparling] · Sponsors: Philip Sparling, George Green, Elisabeth Musgrove
Group 3 Parents & Sponsors: Peter & Eleanor Sparling · Sponsors: Philip Sparling, George Green, Elisabeth Musgrove
Archival Note: Left edge obscures child names and exact dates, but proves Elisabeth Musgrove, George Green, and Philip Sparling stood together across the Moore, Musgrove, and Sparling households in Sydney.`,

    'kelly-green-1800-sydney-marriage.jpg': `### ST. GEORGE'S, SYDNEY ANGLICAN MARRIAGE REGISTER
Archive: Library and Archives Canada, MG9-B8-28, Reel C-3026, Image 628 (bottom right, 1800 sequence)
Date of Marriage: May 4 [or 5], 1800

### MARRIAGE ENTRY
Entry Text: Married Michael Kelly [to] the Widow Elisabeth Green [provisional match to Elizabeth Musgrave]
Archival Note: Explicitly identifies the bride as widow Elizabeth Green without birth surname or parents. Compare 1795 sponsors (image 562), Feb. 1796 marriage of George Green to Elizabeth M[...], Aug. 18, 1798 burial of George Green, and 1801 Musgrove baptism (image 618).`,

    'bartholomew-musgrave-1801-sydney-baptism.jpg': `### ST. GEORGE'S, SYDNEY ANGLICAN BAPTISM REGISTER (1801)
Archive: Library and Archives Canada, MG9-B8-28, Reel C-3026, Image 618 (left page, second entry; right page opens Dec. 8, 1801)

### BAPTISM ENTRY
Date of Baptism: [November?] 10, 1801 [month margin darkened]
Child: Isabel, Daughter of Bartholomew Musgrove and his wife Ann [Anne Sparling]
Sponsors: Michael Kelly · Elisabeth Kelly [Elizabeth Musgrave] · Ann Musgrove
Archival Note: Links newlywed Michael and Elizabeth Kelly directly as sponsors inside Bartholomew and Ann Musgrove’s household. Distinct from Michael & Elizabeth Kelly’s later proposed daughter Isabella (c. 1816).`,

    'george-pratt-1922-gar-report-remarks.pdf': `### PUBLICATION & BIBLIOGRAPHIC DETAILS
Publication: Journal of the Fifty-Sixth Annual Encampment, Department of Massachusetts, Grand Army of the Republic (1922)
Pages & PDF Images: Printed pp. 72 & 139 (Archive.org PDF images 78 & 145)
Author & Office: George W. Pratt, Department Junior Vice-Commander (elected Senior Vice-Commander)
Dateline & Addressee: Stoughton, Mass., Feb. 25, 1922 · To Philip A. Nordell, Assistant Adjutant-General
Transmission Caveat: Printed proceedings text and printed signature (no manuscript autograph); p. 139 remarks reflect speech as recorded by convention proceedings

### REPORT OF DEPARTMENT JUNIOR VICE-COMMANDER (P. 72)
> DEAR COMRADE: — As required by our Order I respectfully submit my report as a Department officer for the term now closing.
> The various calls to duty have been cheerfully answered to the best of my ability, and while endeavoring to carry out the work which my office called for, the pleasure of meeting and greeting my Comrades on the various occasions during the year is beyond any expression of mine.
> It has been my purpose to attend as many of our county association meetings as possible, for in them is found a realization of the deep fraternity that means so much to those whose comradeship rests on common service in a great cause.
> While I have found the Comrades of our Department firmly united, there has also been shown a strong co-operation on the part of all the patriotic societies affiliated with the Grand Army of the Republic, thus enabling us, with their good help, “to strengthen our hands and to encourage us in our labors.”
> To the Department Commander, and all other officers and Comrades of the Department, I am more than grateful for all the kindness shown me during the year, and hope that the good-will now abounding will ever continue.
Closing & Signature: Respectfully submitted in F., C. and L., GEORGE W. PRATT, Department Junior Vice-Commander.

### ELECTION AS SENIOR VICE-COMMANDER & RECORDED REMARKS (P. 139)
Convention Action: Comrade Norcross (Post 143) moved that the Assistant Adjutant-General cast one ballot for George W. Pratt for Senior Vice-Commander (unanimous vote; ballot cast by Comrade Nordell; cries of "Pratt!" "Pratt!").
Commander's Tribute: Praised Pratt as "not only loyal to me, but you have been loyal to every Comrade in the Department."
> Comrade Pratt: “Commander and Comrades: As an officer chosen by you for the second time, I am hoping to be found worthy of the confidence you have placed in me; and while I will try to do my duty towards you all, will you not be as faithful to the officers of your Department by working in unison with us.”`,

    'george-pratt-1923-gar-report-pike.pdf': `### PUBLICATION & BIBLIOGRAPHIC DETAILS
Publication: Journal of the Fifty-Seventh Annual Encampment, Department of Massachusetts, Grand Army of the Republic (1923)
Page & PDF Image: Printed p. 55 (Archive.org PDF image 61)
Author & Office: George W. Pratt, Department Senior Vice-Commander
Dateline & Addressee: Stoughton, Mass., Jan. 20, 1923 · To Eben W. Pike, Acting Assistant Adjutant General
Transmission Caveat: Printed annual encampment report and printed signature (no manuscript autograph)

### REPORT OF DEPARTMENT SENIOR VICE-COMMANDER (P. 55)
> COMRADE: — In accordance with the requirements of our Order I tender you my report for the year now closing.
> Many pleasant occasions have been mine where I found Comrades gathered together in the name of the Grand Army of the Republic, — in camp-fires, county associations, receptions, installations and in other meetings, while ever has prevailed the spirit of that Fraternity which has been so richly cherished by the Comrades in the past.
> The National Encampment, held last September in Des Moines, Iowa, I attended, and was pleased with the fine showing our Department made.
> Deep feelings of gratitude are mine, and too, with heart full of thankfulness, for the unfailing courtesies shown me by our Department Commander and by all his official family. Long shall I be reminded of the perfect harmony and fraternal friendship that I have so plainly witnessed while associated with the Comrades of our Department.
Closing & Signature: Respectfully submitted in F., C. and L., GEORGE W. PRATT, Department Senior Vice-Commander.`,

    'george-pratt-1923-gar-coolidge-letter.pdf': `### PUBLICATION & PRINTED CHRONOLOGY CONFLICT
Publication: Journal of the Fifty-Eighth Annual Encampment, Department of Massachusetts, Grand Army of the Republic (1924)
Pages & PDF Images: Printed pp. 132 & 136 (Archive.org PDF images 142 & 146)
Printed Date Conflict: Pratt’s condolence letter to President Coolidge prints "Aug. 23, 1923," whereas E. T. Clark’s White House acknowledgment printed directly below is dated "Aug. 13, 1923" — ten days earlier! Pairing and actual dispatch date remain unresolved pending inspection of the incoming letter in the Coolidge papers.
Transmission Caveat: Printed correspondence and official orders issued under Pratt’s authority (no manuscript autograph; Special Order p. 136 does not establish personal drafting).

### "OUR LATE PRESIDENT" — LETTER TO PRESIDENT COOLIDGE (P. 132)
Header & Dateline: Headquarters Grand Army of the Republic, State House, Boston, Mass., Aug. 23, 1923 [printed date conflicts with Aug. 13 reply below]
Addressee: Hon. Calvin Coolidge, President of the United States
> DEAR MR. PRESIDENT: — The great loss which has occurred to our Nation, in the passing away of our beloved and honored President WARREN G. HARDING, is keenly felt by the Grand Army of the Republic of Massachusetts, and while the Department has delayed in expressing its grief, you may rest in the assurance that the Comrades mourn for him who so lately filled the office of President.
> While expressing our grief, we join in extending to you our hearty congratulations upon your accession to the Presidency of the United States. It is with feelings of great pride that the boys of ’61 to ’65, who answered the call of Father Abraham, can point with pleasure to the head of our Nation as a citizen of Massachusetts.
Signature & Attestation: Sincerely yours, GEORGE W. PRATT, Department Commander · OFFICIAL: EBEN W. PIKE, Assistant Adjutant General.

### WHITE HOUSE ACKNOWLEDGMENT (P. 132)
Header & Dateline: White House, Aug. 13, 1923 [printed 10 days earlier than Pratt’s printed Aug. 23 date above]
Addressee: Mr. George W. Pratt, Department Commander of Massachusetts, Grand Army of the Republic, State House, Boston, Mass.
> MY DEAR MR. PRATT: — The President has received your kind letter and has asked me to express to you and through you to the members of the Grand Army of the Republic his sincere appreciation.
> Such a message is a source of both encouragement and help at this time and only the press of other matters prevents a personal acknowledgment.
Signature: Very truly yours, E. T. CLARK, Secretary.

### SPECIAL ORDERS NO. 1 & 1923 DEPARTMENT ROSTER (P. 136)
Special Orders No. 1: Headquarters Department of Massachusetts, State House, Boston, Aug. 23, 1923 — reminds Post Commanders that Rules & Regulations Sec. 2 forbid charter surrender while 5 members demand continuance (requiring 4 weeks' notice after stated-meeting proposition) and Sec. 3 allow a surrendering Post to deposit its record books and papers with the nearest historical society, public library, or G.A.R. memorial building managers (receipt forwarded to Department Commander; newspaper publication alone does not dissolve a Post).
Order Signature: By order of GEORGE W. PRATT, Department Commander · OFFICIAL: EBEN W. PIKE, Assistant Adjt. Genl. (also closes Rules & Regulations amendment on p. 132 admitting Sons of Veterans without vote).
1923 Department Roster: George W. Pratt, Commander — Post 72, Stoughton (with Benjamin A. Ham, Senior Vice-Commander, Post 2, South Boston; William L. Gage, Junior Vice-Commander, Post 87, So. Braintree; Henry O. Marcy, Medical Director, Post 30, Cambridge; Rev. George W. Mead, Chaplain, Post 169, Norwood).`,

    'frederick-wormelle-jr-1941-falmouth-marine-petition.pdf': `### FALMOUTH TOWN REPORT (1941) — ARTICLE 31
Publication: Annual Report of the Town of Falmouth, Massachusetts (1941), p. 58 (Archive.org PDF p. 59)
Section Heading: ARTICLES NOT ACTED UPON WERE
Petitioners: F. W. Wormelle, Jr., and others
Subject Property: Parcel owned by Falmouth Marine Railways, Inc. bounded westerly by Scranton Avenue (~400 ft.), northerly by land of Mae E. Bennett (~260 ft.), easterly by Falmouth Inner Harbor, and southerly by other land of Falmouth Marine Railway, Inc. (~210 ft.)
Proposed Action: Change zoning from general residence district to light industrial district (no action taken in 1941; a revised petition, Art. 44, passed unanimously in 1942 naming F. C. Phillips as northerly abutter).`,

    'frederick-wormelle-jr-1941-falmouth-harbor-search.pdf': `### FALMOUTH TOWN REPORT (1941) — FIRE DEPARTMENT NARRATIVE
Publication: Annual Report of the Town of Falmouth, Massachusetts (1941), pp. 302–303 (Archive.org PDF pp. 303–304)
Date of Incident: Sunday, June 8, 1941 (same afternoon as Falmouth firemen's memorial services)
Reported Emergency: Noon call alleging a child had fallen from the jetties at Falmouth Harbor; Fire and Police Departments responded alongside civilian volunteers
Commendation: Fire Department expressed special gratitude to Mr. F. W. Wormelle Jr. for searching all day and into the night with his boat and equipment
Outcome & Caveat: Inquiries among parents and summer residents found no one missing; the Department concluded a hoax had been perpetrated (no casualty or rescue documented).`,

    'wormelle-1942-falmouth-precinct-iii.pdf': `### FALMOUTH TOWN REPORT (1942) — PRECINCT III TOWN MEETING
Publication: Annual Report of the Town of Falmouth, Massachusetts (1942), pp. 7 & 36 (Archive.org PDF pp. 8 & 37)
Office & Term: Elected Town Meeting Members, Precinct III — Three-Year Terms expiring 1945
Roster Listing (p. 7): Lists Beatrice H. Wormelle and Frederick W. Wormelle consecutively under Precinct III (Term Expires 1945)
Election Returns (p. 36): Marks both *Beatrice H. Wormelle (222 votes) and *Fred'ick W. Wormelle Jr. (asterisked elected; vote tally digits faintly printed)
Archival Caveat: Official roster and election returns establish membership only; no roll-call votes or individual speeches appear.`,

    'frederick-wormelle-jr-1947-falmouth-finance-committee.pdf': `### FALMOUTH TOWN REPORT (1947) — FINANCE COMMITTEE
Publication: Annual Report of the Town of Falmouth, Massachusetts (1947), pp. 340–342 (Archive.org PDF pp. 341–343)
Report Date: January 20, 1948 (covering calendar year 1947; 23 meetings held)
Fiscal Summary: Reports $7,500.00 Reserve Fund transfers (including $2,000.00 Elections & Registrations and $2,500.00 Public Welfare), $586.45 committee expenses, and warns that Falmouth's tax rate rose from $30.40 in 1946 to $34.50 in 1947
Officer Election (p. 342): Following resignations of George R. Thayer and Chairman Harry L. Crooks, the December 11, 1947 joint session elected James M. Pafford Chairman and Fred W. Wormelle, Jr. Vice-Chairman
Submitting Officers: James M. Pafford (Chm.), Fred W. Wormelle, Jr. (Vice-Chm.), Robert C. Neal (Secretary), and twelve committee members (collective report; no individual drafter named).`,

    'frederick-wormelle-jr-1956-falmouth-fluoridation-statement.jpg': `### FALMOUTH TOWN REPORT (1956) — FLUORIDATION STUDY COMMITTEE (P. 142)
Publication: Annual Report of the Town of Falmouth, Massachusetts (1956), pp. 133–142 (scan shows printed p. 142, Archive.org leaf n143)
Committee Role: F. W. Wormelle, Jr., elected Chairman March 16, 1956 (also submitted Falmouth tap-water sample to Werby Laboratories, p. 136: 0.07 ppm fluoride)
Committee Split: Three members favored fluoridation at 1 ppm (Bostwick H. Ketchum, Andrew G. Szent-Gyorgyi, E. P. Tripp, Jr., M.D.) and three opposed adoption (Francis Tobin, F. W. Wormelle, Jr., Malcolm E. Macdonald)
Individual Statement Summary: In a signed first-person paragraph between Tobin and Macdonald, Wormelle argued fluoridation did not offer complete protection against decay, noted not all residents rely on medicine, and declined to recommend adoption unless the "right of choice of all residents" could be protected
Closing & Caveat: Unanimously recommended placing the issue before Falmouth voters by ballot referendum; signed jointly by Chairman F. W. Wormelle, Jr., Secretary Francis Tobin, E. P. Tripp, Jr., Malcolm Macdonald, Bostwick Ketchum, and Andrew Szent-Gyorgyi (historical opinion only; preceding report is collective).`,

    'frederick-wormelle-jr-1965-falmouth-mary-sears-letter.jpg': `### FALMOUTH TOWN REPORT (1965) — WATERWAYS COMMITTEE LETTER (P. 124)
Publication: Annual Report of the Town of Falmouth, Massachusetts (1965; bound 1963–65 volume), p. 124 (Archive.org leaf n911)
Issuing Body & Signatory: Falmouth Waterways Committee — signed in type by F. W. Wormelle, Jr., Secretary (sole named officer)
Addressee: Dr. Mary Sears, Falmouth School Committee, Falmouth, Massachusetts
Letter Summary: Citing a recent news report that the School Committee might release the existing Woods Hole school property once a new Woods Hole School is built, the Waterways Committee stated that Woods Hole long needed boating facilities and asked the School Committee to consider releasing the site for recreational boating development when ready
Archival Caveat: Printed without month, day, or manuscript signature; establishes the committee's formal request only, without proving personal drafting or final property transfer.`,

    'ethel-pratt-1910-stoughton-census.jpg': `### 1910 U.S. FEDERAL CENSUS
Location: Town of Stoughton (part of), Norfolk County, Massachusetts
Enumeration: SD 119 · ED 1157 · Sheet 21A (stamped 137) · May 5, 1910 · Enumerator Ray F. Herring
Street & Household: Washington Street · Dwelling 450 [digits tight] · Family 468 (Home Owned, Mortgaged)

### PRATT HOUSEHOLD (LINES 39–48)
- Pratt, George W. (Head): Male · White · Age 66 · Married 1st (42 yrs.) · Born Mass. (Father Mass., Mother New Hampshire) · Town Officer, Stoughton
- Pratt, Clara I. (Wife): Female · White · Age 60 · Married 1st (42 yrs.) · 13 children born, 12 living · Born Mass. (Father Mass., Mother New Hampshire)
- Pratt, Ida B. (Daughter): Female · White · Age 40 · Single · Teacher, Music (Own Account)
- Pratt, Albert (Son): Male · White · Age 33 · Married 1st (6 yrs.) · Machine Operator, Shoe Shop
- Pratt, Oscar E. (Son): Male · White · Age 29 · Single · Machine Operator, Shoe Shop
- Pratt, Ethel A. (Daughter): Female · White · Age 26 · Single · Born Mass. · Compositor, Job Print (4 wks. out of work in 1909)
- Pratt, Mabel G. (Daughter): Female · White · Age 24 · Single · Telephone Operator, Telephone
- Pratt, Cora L. (Daughter): Female · White · Age 22 · Single · Stenographer, Office
- Pratt, Stella M. (Daughter): Female · White · Age 21 · Single · Telephone Operator, Telephone
- Pratt, Harold L. (Son): Male · White · Age 19 · Single · Pressman, Printing Office
Archival Note: Directly corroborates Ethel's "Printer" occupation on her Aug. 15, 1914 Stoughton marriage return (#40) and records 13 births / 12 living children for Clara I. (no employer or publication named).`,

    'frederick-phillips-1929-patent-us1730684.jpg': `### UNITED STATES PATENT GRANT (DRAWING SHEET, P. 1)
Patent No.: U.S. Patent 1,730,684 (Patented Oct. 8, 1929; Filed Aug. 24, 1927, Serial No. 215,095)
Title: Fluid-Projecting Apparatus (13 Claims)
Inventor: Fred C. Phillips, of Stoughton, Massachusetts
Attorneys on Drawing: Heard Smith & Tennant, Attys.
Technical Summary: Spring-actuated piston oil-can dispenser (Figs. 1–2) projecting a fine stream of oil onto automobile springs without pressurizing the can walls
Archival Caveat: Cursive credit on drawing sheet is the patent attorneys' firm signature (not Fred C. Phillips's autograph); printed specification attestation appears on p. 6 without identifying the drafter.`,

    'frederick-phillips-1931-patent-us1795314.pdf': `### UNITED STATES PATENT GRANT (4 PAGES)
Patent No.: U.S. Patent 1,795,314 (Patented Mar. 10, 1931; Filed Dec. 7, 1928, Serial No. 324,556)
Title: Nozzle for Projecting a Fine Stream of Fluid (4 Claims)
Inventor: Fred C. Phillips, of Stoughton, Massachusetts
Attorneys on Drawing: Heard Smith & Tennant, Attys.
Technical Summary: Thin sheet-metal disc orifice nozzle preventing spray atomization and clogging for automobile lubrication and hydrocarbon-engine carburetors; p. 3 expressly cites his prior Patent 1,730,684
Archival Caveat: Cursive credit on drawing p. 1 belongs to patent attorneys (not inventor's autograph); typeset attestation appears on p. 4 without establishing personal drafting.`,

    'frederick-phillips-1938-patent-us2120711.pdf': `### UNITED STATES PATENT GRANT (4 PAGES)
Patent No.: U.S. Patent 2,120,711 (Patented June 14, 1938; Filed Sept. 22, 1936, Serial No. 101,962)
Title: Apparatus for Securing Calks to Athletic Shoe Soles (3 Claims, Cl. 1–1)
Inventor: Fred C. Phillips, Stoughton, Mass.
Attorneys on Drawing: Heard Smith & Tennant, Attys.
Technical Summary: Spring-actuated plunger press (Figs. 1–5) cutting and seating internally threaded calk-anchoring sleeves directly into athletic shoe soles, improving upon Daniel J. Golden's Patent 1,827,514 (1931) and predating Phillips's 1940 US2194720A series
Archival Caveat: Cursive name on drawing p. 1 is the patent attorneys' firm credit (no autograph or proof of personal specification drafting).`,

    'frederick-phillips-1941-patent-us2266580.jpg': `### UNITED STATES PATENT GRANT (SPECIFICATION HEADING, P. 2)
Patent No.: U.S. Patent 2,266,580 (Patented Dec. 16, 1941; Filed May 10, 1940, Serial No. 334,353)
Title: Display Case (13 Claims, Cl. 312–128)
Inventor: Henry A. Alheit, Milton, Mass. (sole inventor; drawing p. 1 & claims close p. 6 bear Alheit's name)
Assignee: Fred C. Phillips, Stoughton, Mass. ("assignor to Fred C. Phillips, Stoughton, Mass.")
Technical Summary: Insect-proof, vibration-damped glass counter display case for restaurants, soda fountains, and pastries (improving upon Alheit's Patent 1,980,973)
Archival Caveat: Documents a commercial assignee business interest ONLY — Henry A. Alheit is the sole inventor, and no authorship or signature is attributed to Fred C. Phillips.`,

    'frederick-phillips-1920-stoughton-bank.pdf': `### MASSACHUSETTS COMMISSIONER OF BANKS ANNUAL REPORT (1920)
Publication: Commonwealth of Massachusetts, Public Document No. 8 — Annual Report of the Commissioner of Banks, Part II (Year Ending Oct. 30, 1920), p. 291 (Archive.org PDF pp. 7 & 335)
Institution: Stoughton Co-operative Bank, 3 Pearl Street, Stoughton (Incorporated Mar. 23, 1886; Began business Apr. 10, 1886)
Officers: George Monk (President), Henry W. Britton (Treasurer), Ralph S. Blake (Assistant Treasurer)
Board of Directors: G. E. Belcher, R. S. Blake, H. E. Britton, H. W. Britton, E. E. Curtis, A. L. Holmes, J. J. Kennedy, George Monk, Cornelius Murphy, F. C. Phillips, M. F. Powers, W. L. Russell, E. B. Southworth, Richard Vanston, R. B. Ward
Condition (Oct. 1920): Total assets $582,748.59 · 941 members · 403 borrowers · 378 real estate loans ($520,845)
Archival Caveat: Extends printed board-director evidence for F. C. Phillips back to 1920 (compare 1921 p. 320, 1936 p. 178, and 1944–63 rosters); initials only, with no election date, autograph, or authorship of return shown.`,

    'michael-sakosky-1910-census.pdf': `### 1910 U.S. FEDERAL CENSUS
Location: Borough of Throop, Lackawanna County, Pennsylvania
Enumeration: SD 5 · ED 142 · Sheet 42B [side letter overmarked; stamped 205 / 4301] · May 13, 1910 · Enumerator Arthur E. Jones
Street & Household: Brick Street [no house number entered] · Dwelling 700 · Family 737 (Home Owned Free)

### SUKOFSKY [SAKOSKY] HOUSEHOLD (LINES 77–81)
- Sukofsky, Mike (Head): Male · White · Age 34 · Married 1st (10 yrs.) · Born Aust. Slovak (parents Aust. Slovak) · Immigrated 1895 (Naturalized) · English · Miner, Coal Mines
- Sukofsky, Terease [Theresa] (Wife): Female · White · Age 28 · Married 1st (10 yrs.) · 3 children born, 3 living · Born Aust. Slovak (parents Aust. Slovak) · Immigrated 1900 · English · None
- Sukofsky, Annie (Daughter): Female · White · Age 8 · Single · Born Pennsylvania
- Sukofsky, Vera (Daughter): Female · White · Age 5 · Single · Born Pennsylvania
- Sukofsky, Margaret (Daughter): Female · White · Age 2 · Single · Born Pennsylvania
Archival Note: Enumerates the Brick Street household two years before daughter Julia's June 30, 1912 birth; compare 1901 license #22493 (marriage duration 10 yrs. vs. ~9) and 1920 census (Mike age 48 vs. 34 here; daughters Anna 17, Veronica 14, Margaret 12).`,

    'mary-domislawska-1910-census.pdf': `### 1910 U.S. FEDERAL CENSUS
Location: Borough of Throop, Lackawanna County, Pennsylvania
Enumeration: SD 5 · ED 142 · Sheet 43B [side letter overmarked; stamped 206] · May 13, 1910 · Enumerator Arthur E. Jones
Household: Dwelling 714 · Family 750 [street & house number not printed on this sheet; adjacent sheets name Brick & Bellman] · Home Owned Free

### NETOPSKY [NIETUPSKI] HOUSEHOLD & BOARDERS (LINES 60–64)
- Netopsky [tentative], Victor (Head): Male · White · Age 38 · Married 1st (5 yrs.) · Born Russ. Polish (parents Russ. Polish) · Immigrated 1901 (Alien) · English · Miner, Coal Mines
- Netopsky, Mary (Wife): Female · White · Age 38 · Married 1st (5 yrs.) · 1 child born, 1 living · Born Russ. Polish (parents Russ. Polish) · Immigrated 1902 · English · None
- Netopsky, Victor (Son): Male · White · Age 2 · Single · Born Pennsylvania (parents Russ. Polish) [enumerated 3 weeks before infant Wicktor Nietupski's June 3, 1910 death, PA cert 60613]
- Novchak [uncertain], Joseph (Boarder): Male · White · Age 25 · Single · Born Russ. Polish · Immigrated 1907 (Alien) · Laborer, Coal Mines
- Nutchias [or Natchias], William (Boarder): Male · White · Age overwritten (24 or 26) · Single · Born Russ. Polish · Immigrated 1904 (Alien) · English · Laborer, Coal Mines
Archival Caveats: Strong primary match to Mary Domyslawska's prior Nietupski household in PA cert 60613, while "5 yrs. married" (c. 1905) conflicts with the unverified Wigry 1898 marriage index lead. Boarder William Nutchias/Natchias is an unusually promising candidate for William Nacios Sr. (1911 license #2330), but remains an unconfirmed lead pending corroboration (age/1904 arrival diverge from his 1880 draft DOB & 1906 census arrival).`,

    'frederick-wormelle-sr-1907-jewelers-circular.jpg': `### TRADE JOURNAL REPORT (PRE-1928 PUBLIC DOMAIN)
Publication: The Jewelers' Circular—Weekly (New York)
Date & Page: Wednesday, April 3, 1907, p. 70 (Archive.org leaf n1163)
Headline: Southeastern Massachusetts Association of Optometrists Formed at Brockton.
Dateline: Brockton, Mass., March 26 [1907]

### VERBATIM REPORT TEXT
> The Southeastern Massachusetts Association of Optometrists was organized to-day in this city. The membership is expected to grow until it includes all the optometrists in the five counties in this part of the State.
> The following officers were elected: President, A. A. Day, Brockton; first vice-president, G. H. Dears, Stoughton; second vice-president, W. J. Jenkins, Brockton; treasurer, W. L. Bemis, Brockton; secretary, F. W. Wormelle, Brockton.
Archival Note: Predates the Nov.–Dec. 1907 Keystone officer listing (compare Apr. 1908 Keystone p. 715 showing R. M. Sawyer succeeding as secretary-treasurer on Mar. 24, 1908); no signature or article by Wormelle appears on this page.`,

    'edith-dalton-1921-brockton-pageant.jpg': `### CENTENNIAL PAGEANT BOOKLET (PRE-1928 PUBLIC DOMAIN)
Publication: The Book of the Pageant of Brockton — Written by Suzanne Cary Gruver (1921)
Production Event: Centennial Celebration of the Incorporation of the Town of North Bridgewater, Now Brockton, at the Fair Grounds, June 15–16, 1921
Pages Excerpted: Title & production note, p. 39, and appended cast list p. 9 left (Archive.org PDF pp. 9, 45 & 65)
Scene & Sponsor: Episode IV, Scene III — "Arrival of the City, 1881" (In charge of Woman's Club; Mrs. Ralph G. Swain, Leader)
Cast Credit: Truth: Mrs. F. W. Wormelle (listed alongside Perseverance [Mrs. Henry Perkins], Charity [Mrs. C. F. Bachelder], Prosperity [Mrs. Emory C. Wixon], Temperance [Mrs. Harris Fleming], Faith, Tolerance, and Peace — civic virtues attending the City)
Archival Caveats: Identifies the performer solely under married initials "Mrs. F. W. Wormelle" (contextual match to Edith Emily Dalton Wormelle in Brockton, 1921); Suzanne Cary Gruver holds sole writing credit, and a printed cast roster does not prove attendance, club membership, or a speaking part.`,

    'william-wormell-1883-boston-directory.jpg': `### BOSTON CITY DIRECTORY (1883)
Publication: The Boston Directory (Sampson, Davenport, & Co., Publishers, 155 Franklin St., 1883)
Page & Column: Printed p. 1152, right column under [W] (Archive.org leaf n1173)
Entry Text: Wormell William C. seaman, h. 180 Bennington
Adjacent Entries: Preceded by Wormell Nancy Mrs. (matron, Children's Home, 14 Tyler) and followed by distinct Wormelle Benjamin (master, Brighton High School, house Sparhawk, Br.)
Archival Note: Confirms East Boston address "180 Bennington" omitted by directory OCR and corrects an earlier 1882 catalog misreading ("120" vs. enlarged 1882 reading "180 Bennington"); no household members named.`,

    'william-wormell-1893-boston-directory.jpg': `### BOSTON CITY DIRECTORY (1893)
Publication: The Boston Directory (Sampson, Murdock, & Co., Publishers, 155 Franklin St., 1893)
Page & Column: Printed p. 1487, right column under WOR (Archive.org leaf n1500)
Entry Text: Wormell William C. mariner, h. 288 Princeton, E.B. [continuation ditto under Wormell Nancy Mrs., 14 Tyler]
Distinct Namesakes: Immediately followed by separate Brighton Wormelle entries — Benjamin (master Brighton high school, h. 6 Menlo), Charles B. (student, bds. 6 Menlo), and Wilson W. (clerk, bds. 6 Menlo)
Archival Note: Verifies East Boston mariner residence at 288 Princeton (matching 1892, 1894, and 1895 directories) while cleanly distinguishing the unrelated Brighton Wormelle household; no other family members named.`,

    'frederick-phillips-1900-chicopee-census.jpg': `### 1900 U.S. FEDERAL CENSUS (12TH CENSUS)
Location: City of Chicopee (Chicopee Center), Ward 3, Hampden County, Massachusetts
Enumeration: SD 115 · ED 510 · Sheet 15B · June 1900 [day blank] · Enumerator Daniel F. Barry
Address: 62 Chicopee · Dwelling 174 · Family 215 · Rented House

### CONNORS & PHILLIPS HOUSEHOLD (LINES 68–71)
- Connors, John (Head): White · Male · Born Nov. 1852 (Age 47) · Widowed · Born Massachusetts (parents Ireland) · Assistant Foreman (City), 0 mos. unemp. · Reads/Writes/Speaks English
- Connors, John (Son): White · Male · Born March 1885 (Age 15) · Single · Born Massachusetts (father Massachusetts, mother Ireland) · At School (9 mos.) · Reads/Writes/Speaks English
- Connors, William (Son): White · Male · Born Sept. 1891 (Age 8) · Single · Born Massachusetts (father Massachusetts, mother Ireland) · At School (9 mos.) · Reads/Writes/Speaks English [compare Sept. 6, 1891 Chicopee birth #323]
- Phillips, Fred (Step Son): White · Male · Born July 1884 (Age 15) · Single · Born Massachusetts (father Canada [Fr], mother Ireland) · At School (9 mos.) · Reads/Writes/Speaks English
Archival Note: Documents 15-year-old Fred Phillips living as stepson in widowed John Connors's household fourteen months after Viola L. (Hall) Phillips Connors's Apr. 13, 1899 death. Neither biological parent [Moses Phillips nor Viola Hall] is named on the schedule. Preserved discrepancies: Fred's mother's birthplace reads Ireland (conflicting with Viola's Tyringham/Lee MA records), father's birthplace reads Canada (Fr), and John Connors's birthplace reads Massachusetts (conflicting with Ireland on his Feb. 1891 marriage & Sept. 1891 birth #323).`,

    'george-pratt-1918-gar-audit-portrait.pdf': `### MASS. G.A.R. ENCAMPMENT JOURNAL (PRE-1928 PUBLIC DOMAIN)
Publication: Journal of the Fifty-Second Annual Encampment, Department of Massachusetts, G.A.R. (Wright & Potter, 1918)
Event & Pages: Faneuil Hall, Boston, Apr. 9–10, 1918 · Commander Daniel E. Denny · Printed pp. 82–83 + Portrait Plate (Archive.org PDF pp. 7, 108, 114–115)
Council Report (p. 82): Boston, Mar. 4, 1918 (Philip A. Nordell, A.A.G.) — June 28, 1917 meeting appointed Comrades Edwin F. Morrill, Walter E. Swan, and George W. Pratt as auditors; voted to withdraw $5,000 from savings banks for Liberty Bonds
Portrait Plate (facing p. 83): Dual oval portrait leaf (displayed sideways in original scan) captioned "GEORGE W. PRATT / Council of Administration" alongside Henry A. Pond, Chief of Staff (distinct from his 1924 Commander portrait)

### AUDITING COMMITTEE REPORT (PRINTED P. 83)
Dateline & Addressee: Boston, March 4, 1918 · To Daniel E. Denny, Department Commander
Audits & Verified Balance: Books of Assistant Adjutant-General examined Oct. 1, 1917 and Mar. 4, 1918; cash on hand Mar. 1, 1918 verified at $13,266.58 ($6,247.62 savings banks, $5,000.00 Liberty Bonds, $1,668.42 New England Trust Co., $350.54 cash)
Printed Signatures: Edwin F. Morrill · Walter E. Swan · George W. Pratt (joint printed report; no manuscript autograph)`,

    'george-pratt-1921-gar-veterans-form.pdf': `### MASS. G.A.R. ENCAMPMENT JOURNAL (PRE-1928 PUBLIC DOMAIN)
Publication: Journal of the Fifty-Fifth Annual Encampment, Department of Massachusetts, G.A.R. (1921)
Event & Pages: Gardner Hall, State House, Boston, Apr. 5–6, 1921 · Commander Horace Goodwin · Printed pp. 148–149 (Archive.org PDF pp. 7, 154–155)
Nominator & Office: Comrade Ham of Post 2 (seconded by Comrade Monk of Post 87) nominating Geo. W. Pratt for Junior Vice-Commander

### BIOGRAPHICAL RECORD & STOUGHTON SERVICE FORM
Civic & Post Record: Moved to Stoughton in 1878; transferred from Chelsea Post to Stoughton Post 72 in 1883; Selectman 19 years and Chairman of the Board of Selectmen; enlisted 113 leading citizens of Stoughton as associate members; 10 years Commander of Veterans' Union; Post Commander and 39 years Adjutant
Service Record Form: Ham holds up a printed Stoughton town service-record form conceived by Pratt recording birthplace, parentage, military service, and life incidents for all 363 Stoughton men who served in the Civil War, Spanish War, and World War
Archival Note: Nominating testimony by Comrade Ham; the printed form itself is not reproduced in the journal (seek Stoughton Selectmen & Post 72 records).`,

    'george-pratt-1923-gar-acceptance.pdf': `### MASS. G.A.R. ENCAMPMENT JOURNAL (PRE-1928 PUBLIC DOMAIN)
Publication: Journal of the Fifty-Seventh Annual Encampment, Department of Massachusetts, G.A.R. (1923)
Event & Pages: Faneuil Hall, Boston, April 1923 · Commander Henry Clark · Printed pp. 114 & 137 (Archive.org PDF pp. 7, 122, 147)
County Notice (p. 114): Second Day, April 11, 1923 — Senior Vice-Commander Pratt announces Suffolk County Convention on Thursday, April 26 at Green & Myrtle Streets, Jamaica Plain

### ACCEPTANCE SPEECH AS COMMANDER-ELECT (PRINTED P. 137)
Presentation: Commander-elect Geo. W. Pratt greeted "[All up with a rousing welcome.]"
> Comrades, I thank you from the bottom of my heart for the great honor you have bestowed upon me. I pledge to the Commander-in-Chief my hearty support for the coming year.
> I shall bring to the office the best that is in me to give. In the installation service it says: "With your help my term of office may be highly successful; without it the results of my labors must be barren."
> I will work for you and stand by you with all my heart. I thank you.
Archival Note: Quotations inside Pratt's remarks cite the G.A.R. installation ritual; the subsequent remarks on p. 137 belong to Percy C. Bolster. Compare the election/daughter proceedings in the same encampment.`,

    'george-pratt-1924-gar-opening.pdf': `### MASS. G.A.R. ENCAMPMENT JOURNAL (PRE-1928 PUBLIC DOMAIN)
Publication: Journal of the Fifty-Eighth Annual Encampment, Department of Massachusetts, G.A.R. (1924)
Event & Page: Gardner Hall, State House, Boston, Tuesday, April 8, 1924 · Printed p. 3 (Archive.org PDF leaf 9)
Context: Continues printed p. 2 opening call to order (10:30 a.m.) and closes Chaplain George W. Nead's opening invocation praying for the Soldiers' Home, the John A. Andrew Home ("that husband and wife need not be separated"), Post associates, and the upcoming Boston National Encampment

### COMMANDER OPENING DECLARATION & ROLL OF ENCAMPMENT (P. 3)
Commander Pratt Declaration: "Comrades, attention. I declare this encampment now open in due form."
Venue Note (Wetherbee): Asst. Q'rmaster-Gen. Wilfred A. Wetherbee explains that credential cards differed from General Orders because Boston began Faneuil Hall repairs after cards were printed
Roll of Encampment (1924): Asterisk (*) marks present officers — Department Officers: *George W. Pratt (Commander), *Benjamin A. Ham (Senior Vice-Commander), *William L. Gage (Junior Vice-Commander), Henry O. Marcy (Medical Director), *George W. Nead (Chaplain); Official Staff: *Eben W. Pike (Asst. Adj.-Gen.), *Wilfred A. Wetherbee (Asst. Q'rmaster-Gen.), *James McElroy (Inspector), Herbert C. Joyner (Judge Advocate), *Charles B. Yeaton (Chief Mustering Officer), *Charles H. Almeder (Patriotic Instructor); Council of Administration: *D. W. Hammond, *Henry Whittemore, *Charles E. Morey, *Albert Fitzemeyer, *Rupert J. Chute
Archival Note: Official printed proceedings attributing opening words by office ("Commander") and confirming Pratt's presence on the 1924 roll; no autograph.`,

    'george-pratt-1924-gar-wrc-reply.pdf': `### MASS. G.A.R. ENCAMPMENT JOURNAL (PRE-1928 PUBLIC DOMAIN)
Publication: Journal of the Fifty-Eighth Annual Encampment, Department of Massachusetts, G.A.R. (1924)
Event & Pages: Gardner Hall, State House, Boston, Wednesday, April 9, 1924 · Printed pp. 111–112 (Archive.org PDF leaves 121–122)

### WOMAN'S RELIEF CORPS REPORT TO COMMANDER PRATT (P. 111)
Addressee: George W. Pratt, Commander Department Massachusetts G. A. R.
Presenter: Susan D. Phinney, Department President, Dept. Mass. Woman's Relief Corps (Boston, April 9, 1924)
Reported Figures: 161 Corps and 14,144 members (Jan. 1, 1924) · $4,648.37 Corps relief expended · $3,486.91 turned over to Post G.A.R. · $1,846.34 non-cash relief · $6,677.41 total cash on hand in all Department funds (April 1, 1924)

### COMMANDER PRATT'S SPOKEN REPLY & INTRODUCTION (P. 112)
Presentation: Susan D. Phinney leaves a traveling bag with Commander Pratt alongside flowers ("perhaps you will find some use for it. [Laughter.]")
Commander Pratt Reply: "For this traveling bag and for these flowers I thank you most cordially. I assume that they are from your Dept. and I do not know what I have done to make myself worthy of the honor shown by these gifts. I appreciate highly what you and yours have done for us as a Dept. and for me personally, and I know that every comrade will remember it as long as they live —"
Introduction of National President: Following the Officer of the Day's announcement, Commander Pratt introduces Mrs. Belle W. Bliss ("Comrades, I have before me, and you have before you, the National President of the Woman's Relief Corps, and I present Mrs. Bliss to you.")
Archival Note: Printed convention proceedings filling the sequence between auxiliary visits and p. 113–114 retirement remarks; printed text only, no autograph.`,

    'george-pratt-1924-gar-retirement.pdf': `### MASS. G.A.R. ENCAMPMENT JOURNAL (PRE-1928 PUBLIC DOMAIN)
Publication: Journal of the Fifty-Eighth Annual Encampment, Department of Massachusetts, G.A.R. (1924)
Event & Pages: Gardner Hall, State House, Boston, April 1924 · Address of Dept. Commander George W. Pratt & Reports · Printed pp. 113–114 (Archive.org PDF pp. 7, 123–124)
Stoughton Presentation (p. 113): Commander Pratt introduces Mrs. Carrie Rockwood (President, Relief Corps No. 99 of Stoughton — distinct from wife Clara "Carrie" Pierce Pratt, d. c. 1922) and then Miss Ella Pratt ("She is one of my own family, — nearer than the Corps — Miss Ella Pratt"; exact kinship unspecified; Ella replies briefly)

### RETIRING COMMANDER RESPONSE (PRINTED P. 114)
Presenter: Comrade Henry A. Monk of Post 87 presents the retiring Department Commander's memorial envelope
> I receive it in all kindness, and hope to be the same comrade I have been in the past, not commander but one of the past commanders, but more than that — a comrade, which to me is far dearer than the word "Commander." I thank you again.
Archival Note: Recorded spoken remarks at the close of Pratt's 1923–24 term (distinct from his formal Department Commander annual address); no autograph.`,

    'james-lawley-1884-church-map.jpg': `### TOPOGRAPHICAL TOWNSHIP MAP (PRE-1928 PUBLIC DOMAIN)
Map & Publisher: A. F. Church, Topographical Township Map of Cape Breton County, Nova Scotia (Regional Map, not Town Inset)
Collection & Dates: David Rumsey Historical Map Collection 16658.000 · Inscription Entry Date Mar. 24, 1864 / Catalogue Publication 1884
Visible Area & Labels: Immediately beneath NORTH SYDNEY, "J. Lawley" [engraved final letters cramped against "A. Andrews" below] sits directly across the road from "H. Kelly" and "Thos. Andrew[s]" on the eastern shore of [Po]ttles Lake (nearby: T. Moffat, Woollen Mills, Furniture Factory, Post Office, Presbt Ch., Upper North Sydney)
Archival Caveats: The spatial sequence (Thos. Andrews, H. Kelly, J. Lawley) mirrors the 1871 Sydney Mines (pp. 55–57) and 1881 North Sydney (pp. 7–8) census household order for Thomas & Mary Andrews, Henry & Rachel Kelly, and [James Lawley] & [Isabella Kelly]. However, no exact year can be assigned to individual labels (1864 entry vs. 1884 publication), the initial "J." cannot exclude son John Lawley, and map proximity proves neither land title nor kinship between Isabella Kelly and neighbor Henry Kelly.`,

    'james-lawley-1885-evening-mercury.jpg': `### CONTEMPORARY NEWSPAPER REPORT (PRE-1928 PUBLIC DOMAIN)
Publication: The Evening Mercury (St. John's, Newfoundland)
Date & Page: Tuesday, September 22, 1885 · Image 3 · "Local and General Items," Column 1 (lower half)

### VERBATIM REPORT TEXT
> The Boston yacht Puritan, which has now become famous the world over, was built by George Lawley, of Boston, a brother of James Lawley, of North Sydney, C.B. The builder of the Puritan, after coming from England, resided in North Sydney for three or four years. He was on a visit to his brother about four years ago.
Archival Caveats: Contemporary report predating the June 26, 1897 Halifax Herald obituary by twelve years. The three-to-four-year North Sydney stay after coming from England and the visit ~4 years earlier (~1881) describe Boston builder George Lawley, not James Lawley's migration date. Neither a statement by James nor proof that James and George shared both parents (compare collateral Sept. 12, 1838 Mystic Seaport Coll. 279 indenture naming George's father Richard Lawley of Limehouse — not assigned to James without parish proof).`,

    'allen-pratt-1848-chelsea-directory.pdf': `### CHELSEA BUSINESS DIRECTORY & TOWN OFFICERS (1848)
Publication: George Adams, Environs of Boston: An Almanac and Business Directory... for the Year 1848 (Boston: David Clapp, Printer, 1848)
Pages Excerpted: Title leaf, Chelsea Business Directory pp. [71]–74, Chelsea Town Officers p. 97 (Archive.org PDF leaves 11, 81–84, 107)
Carpenters Listing (p. [71]): Pratt, Allen, Walnut [right column under Carpenters; distinct J. T. Pratt under Boots and Shoes on left]
Street Key (p. 74): Walnut, Williams to Carter's farm (Williams, foot of Pearl to the Marsh)
Town Officers (p. 97): Undertakers — Abel Bowen, Stephen Smith [distinct Samuel Pratt under Surveyors of Lumber]
Archival Caveats: Earliest verified Chelsea directory entry for Allen Pratt (no house number, founding date, or appointment date). Because Abel Bowen and Stephen Smith appear as Chelsea's town undertakers in 1848 while Allen is listed solely as a carpenter, the 1910 newspaper claim calling him "Chelsea's first undertaker" remains unverified pending pre-1852 town appointment minutes.`,

    'allen-pratt-1878-chelsea-justice.pdf': `### NEW ENGLAND OFFICIAL DIRECTORY (1878–79)
Publication: Charles R. Tuttle, The Annual New England Official Directory and General Hand-Book for 1878–79, No. 1 (Boston: Jewett & Tuttle, 1878)
Pages Excerpted: Title leaf & Suffolk County Justices of the Peace, printed pp. 216–217 (Google Books)
Chelsea Roster Entry (pp. 216–217): Suffolk County · Justices of the Peace · Chelsea (begins lower right p. 216; continues upper left p. 217): "... Benjamin Phipps, Jr., Allen Pratt [split across lines], Benjamin C. Putnam ..." (no * or † designation; separate from Winthrop Trial Justice and Revere/Winthrop lists)
Archival Caveats: Corroborates the cited 1869 (p. 66) and 1872 (p. 70) Massachusetts Register rosters listing Allen Pratt as a Chelsea Justice of the Peace, but printed rosters supply no commission/oath dates, signed acts, or proof of continuous service.`,

    'oriann-lawrence-1899-chelsea-rent.pdf': `### CHELSEA CITY AUDITOR REPORT (1899)
Publication: City Document: Inaugural Address of Hon. James Gould, Mayor, with the Annual Reports of the Officers of the City of Chelsea for the Year 1899 (Chelsea: Chas. H. Pike & Co., 1900)
Pages Excerpted: Title leaf & Report of City Auditor, printed pp. 40–42 (Account: POOR · Debit; Google Books)
Auditor Entry (p. 42): Pratt, Mrs. Oriann, rent — $96.00 (immediately below distinct line "Pratt, Hermon W. — $10.00")
Archival Caveats: Municipal rent payment disbursed to Mrs. Oriann Pratt as a landlord housing city-assisted tenants (NOT relief paid to her as recipient; corroborates her 1900 Chelsea census occupation "Landlord" and compares with Allen Pratt's cited 1886 auditor rent line of $32.00). No tenant name, street address, or signature appears.`,

    'oriann-lawrence-1908-chelsea-directory.pdf': `### CHELSEA, REVERE AND WINTHROP DIRECTORY (1908)
Publication: The Chelsea, Revere and Winthrop Directory 1908, Regular Edition No. 33 (Methuen, MA: Union Publishing Company, 1908)
Pages Excerpted: Title leaf, printed p. 210 (Hixon), printed p. 319 (Pratt) (Archive.org PDF leaves 5, 178, 285)
Pratt Entry (p. 319): Pratt, Oriann, wid Allen, h 20 John (immediately below distinct "Mary D., wid Andrew M., h 15 John"; separate from Herman W., Charles H., and George W., real estate bds 166 Broadway)
Hixon Entry (p. 210): Hixon, William E., real estate, bds 20 John
Archival Caveats: Independently links widow Oriann Pratt at 20 John Street with boarder William E. Hixon (matching her 1910 census & Dec. 3, 1910 death certificate address) while separating Andrew M.'s widow Mary D. at 15 John. Neither William E. Hixon's exact relationship nor the directory canvass date relative to the April 1908 Chelsea fire is stated.`,

    'william-nacios-jr-1932-collegian-golf-title.jpg': `### CAMPUS NEWSPAPER REPORT (POST-1928 EXTRACT)
Publication: The Penn State Collegian (State College, Pennsylvania)
Date & Page: Tuesday, November 1, 1932, p. 3 (Edition 1, upper right column)
Headline: Nacios '33 Wins Final in All-College Golf Tourney
Final Result: William A. Nacios '33 defeated J. Richmond Ritenour '34, 6 and 4, on the College course Saturday morning
Semifinal Results: Nacios defeated H. Lloyd Beyer Jr. '35, 3 and 2; Ritenour defeated Roger H. Hetzel '35, 3 and 2
Archival Note: Documents his second All-College golf title (following his Oct. 30, 1931 3-and-1 victory over Chick Musser); unsigned student sports report.`,

    'william-nacios-jr-1934-collegian-graduation.jpg': `### CAMPUS NEWSPAPER REPORT (POST-1928 EXTRACT)
Publication: The Penn State Collegian (State College, Pennsylvania)
Date & Page: Thursday, January 25, 1934, Vol. 30, No. 35, p. 1 (Column 1)
Headline: 129 Students To Get Degrees at Mid-Year Graduation Exercises
Ceremony Details: 20th mid-year commencement at Schwab Auditorium, Friday, February 2, 1934; speaker William Trufant Foster (90 Bachelor's, 29 Master's, 2 doctoral degrees)
Candidate Entry: School of Liberal Arts — Arts and Letters curriculum: William A. Nacios (explicitly separate from the following Commerce and Finance list)
Archival Caveats: Compiled from tentative Registrar's lists (prospective notice; corroborated by Feb. 3, 1934 Scranton Tribune B.A. conferral report).`,

    'frederick-wormelle-jr-1947-falmouth-harbor-resolution.jpg': `### FALMOUTH ANNUAL TOWN MEETING MINUTES (POST-1928 EXTRACT)
Publication: Annual Report of the Town of Falmouth, Massachusetts (1947)
Session & Page: Annual Town Meeting (Feb. 11–14, 1947) · Thursday Evening Session, February 13, 1947 · Printed p. 26 (following Article 70)
Presenter Named: Frederick Wormelle, Jr. (recorded as presenting and reading the unnumbered harbor resolution aloud)
Resolution Summary: Directed to the Board of Selectmen and Town Harbor Master, urging termination of LCT Susanna Marie operations in Falmouth Inner Harbor and careful scrutiny of future oversized commercial operations to protect harbor safety, growth, and the vacation/yachting/fishing economy
Action Recorded: Unanimously adopted by the Annual Town Meeting
Archival Caveats: Official minutes document presentation and unanimous adoption of the printed text, without identifying the drafter, supplying a manuscript signature, or recording subsequent enforcement.`,

    'frederick-wormelle-jr-1966-falmouth-precinct3.jpg': `### FALMOUTH ANNUAL TOWN ELECTION RETURNS (POST-1928 EXTRACT)
Publication: Annual Report of the Town of Falmouth, Massachusetts (1966)
Election & Page: Annual Town Election, March 15, 1966 (pp. 19 & 93; index p. 13 prints March 7, opening date of Town Meeting) · Printed p. 95 (roster p. 11)
Office & Precinct: Town Meeting Members, Precinct 3 (For 3 Years — Elect 27; asterisk * marks elected candidates per p. 93)
Wormelle Returns: *Beatrice H. Wormelle — 711 votes (elected, term expires 1969) · *Frederick W. Wormelle, Jr. — 726 votes (elected, term expires 1969) · *Fred Phillips Wormelle — 656 votes (separate elected entry, term expires 1969)
Archival Note: Extends Frederick W. Wormelle Jr. and Beatrice H. Wormelle's Precinct III Town Meeting elections through 1969 alongside son Fred Phillips Wormelle; official returns record ballot totals only (no individual roll-call votes or statements).`,

    'frederick-wormelle-sr-1906-normal-offering-ad.jpg': `### SCHOOL ANNUAL ADVERTISEMENT (1906)
Publication: The Normal Offering (State Normal School, Bridgewater, Massachusetts, 1906, Eighth Annual)
Page & Placement: Unnumbered advertising leaf n148 (PDF p. 149), bottom panel
Advertiser & Profession: F. W. WORMELLE — Optometrist (print clearly reads F. W., correcting P. W. in OCR)
Office & Hours: Times Building, Brockton · Office Hours 9 to 12 and 1 to 6; Wed. and Sat. evenings · Telephone
Advertisement Text: "NORMAL" EYES may need glasses. If you have headaches or if your eyes tire, ache, smart, itch, water or burn, they should have immediate attention and thorough examination. If you need the services of a physician, I will frankly tell you so. If you need glasses, I'll be pleased to furnish the right kind at a reasonable price. Consultation free.
Portrait Note: Ornate oval halftone portrait of a bespectacled, mustachioed man inside the bottom panel is likely F. W. Wormelle (no separate caption; distinct from Thos. H. Sutcliffe, Fancy Baker at top, and Gurney Bros. Co., 122–124 Main St., in middle). No autograph or proof of personal copywriting.`,

    'frederick-wormelle-sr-1940-brockton-census.jpg': `### 1940 U.S. FEDERAL CENSUS SCHEDULE (POST-1928 EXTRACT)
Jurisdiction & Sheet: Brockton City, Ward 7, Block 383, Plymouth County, Massachusetts · S.D. 15, E.D. 12-76, Sheet 1A (NARA T627 roll 1637, frame 501)
Enumeration Date & Enumerator: April 2, 1940 · Arthur T. Weeks
Residence & Tenure: 15 Oakdale Street, Household 11 · Owned, value $6,000 (non-farm)
Head (Line 33): Wormelle, Frederick W. · M, W, 59, Married · School C-4 · Born Massachusetts · Same house 1935 · Optometrist, own office (OA), 45 hrs./wk., 50 wks. in 1939, $0 wages, Yes other income
Wife & Informant (Line 34): Wormelle, Edith D. · Circled X informant mark · F, W, 56, Married · Born England, Naturalized (Na) · Same house 1935 · Home housework (H)
Daughter (Line 35): Wormelle, Betty P. · F, W, 16, Single · Attending school (H-2) · Born Massachusetts · Same house 1935
Father-in-Law (Line 36): Dalton, Walter [W.?] · Father in law · M, W, 86, Widowed · Born England, Naturalized (Na) · Same house 1935 · Unable to work (U), Yes other income
Archival Caveats: Circled X identifies Edith D. Wormelle as respondent (no family autograph); Walter's entered age 86 differs by one year from 85 expected from Oct. 24, 1854 petition DOB.`,

    'emma-bradbury-1930-gleaner-obit.jpg': `### DENOMINATIONAL OBITUARY NOTICE (POST-1928 EXTRACT)
Publication: Atlantic Union Gleaner (South Lancaster, Massachusetts), Vol. XXIX, No. 14, April 2, 1930, p. 6 (center column, Obituary Notices)
Subject & Death: Sister Emma Dalton, wife of Walter Dalton of Brockton, Mass., died at home March 19, 1930, aged 71 years, after a lingering illness
Church Affiliation: Baptized nine years earlier at the South Lancaster campmeeting by Elder Stephens
Survivors Listed: Husband, two daughters, and one son (individual children unnamed)
Funeral & Favorite Scripture: Officiant Wm. C. Young (assisted by Elder Knipschild) preached from Isaiah 35:10, identified as Emma's favorite text of scripture
Burial: Pine Hill Cemetery (Brockton)
Archival Caveats: Written by officiant Wm. C. Young; supplies exact death date (March 19, 1930) and burial place, but omits maiden surname Bradbury and contains no direct quotation by Emma.`,

    'walter-dalton-1945-gleaner-obit.jpg': `### DENOMINATIONAL OBITUARY NOTICE (POST-1928 EXTRACT)
Publication: Atlantic Union Gleaner (South Lancaster, Massachusetts), Vol. XLIV, No. 29, July 27, 1945, p. 6 (right column, Obituary Notices)
Subject & Dates: Walter Dalton · Born October 24, 1854 at Newark on Trent, England · Died April 22, 1945 at the Brockton home of daughter Mrs. Wormelle
Church Service: Embraced Seventh-day Adventist faith 24 years earlier with his wife (unnamed); long-serving deacon of the Brockton church, held honorarily until within four months of death
Survivors Listed: Two daughters — Mrs. Fischer (New York City) and Mrs. Wormelle (Brockton); one son — Mr. William Dalton (Brockton); eight grandchildren and fourteen great-grandchildren
Funeral & Burial: Services at Bion Hall Funeral Home, Brockton, officiated by A. E. Brendel; interment at Pine Hill Cemetery
Archival Caveats: Retrospective officiant notice resolving Walter's April 22, 1945 death date and surviving children; wife Emma unnamed; verify daughter Verna's later surname independently before equating Mrs. Fischer.`,

    'moses-phillips-1881-palmer-journal-barber.jpg': `### LOCAL NEWSPAPER NOTICE (1881)
Publication: The Palmer Journal (Palmer, Massachusetts), Vol. XXXII, No. 27, Saturday, September 24, 1881, p. 3, col. 1, para. 6 (Archive.org frame n156)
Column Context: Continuation of North Wilbraham local items begun at foot of p. 2, col. 6
Verbatim Item: "Moses Phillips has opened a barber's shop in the basement of the brick block, where he will be found each evening of the week."
Archival Note: Unsigned local report; barber trade aligns with 22-year-old Moses Philips Jr. on the June 1880 Wilbraham census (father Moses Sr. was a carpenter) and the Oct. 22, 1886 Holyoke Daily Transcript notice recalling evening barbering alongside mill work after coming from Collins Depot. Supplies no street number, middle initial, spouse, or day job.`,

    'theresa-pendel-1928-baron-marriage-app.jpg': `### MARRIAGE LICENSE APPLICATION & RETURN (1928)
Court & Docket: Clerk of the Orphans' Court, Lackawanna County, Pennsylvania · Docket p. 140, No. 2640 (Year 1928; Film 002313045, frame 489)
Male Applicant: Stephen Baron (signed Stephen Baron) · White, 46, Laborer, born Austria, res. 820 Waverly St., Throop, Pa. · Prev. marriage Yes, former wife died Feb. 23, 1926 · Parents Peter (deceased, Austria) & Mary (Austria)
Female Applicant: Tresea Sukorsky [Theresa Pendel] (signed Tresa/Trisa Sukorski) · White, 44, House Keeper, born Austria, res. 158 Brigg [Brick] St., Throop, Pa. · Prev. marriage Yes, former husband died March 11, 1926 (matches Michael Sukovsky cert 37082; prior husband unnamed)
Female's Parents Recorded: Father John Pender (deceased, Austria) · Mother Mary, maiden name Flesher (deceased, Austria)
Oath & Clerk: Sworn and subscribed Dec. 20, 1928 before Harry T. Madden, Clerk O. C. / Albert Pilling, Asst. Clerk O. C. (distinct apparent signatures of Stephen Baron & Trisa Sukorski)
Marriage Return: Duplicate certificate filed Dec. 22, 1928 — Rev. Martin A. Yatako [Yatko] certified uniting Stephen Baron and Teresa Sukorsky at Throop, Pa. on December 20, 1928
Archival Caveats: First direct primary statement from Theresa supplying a maternal surname (Mary Flesher alongside father John Pender — preserve spellings separate from John Pendel & Mary Fletcher on brother Andrew's 1964 death cert); age 44 differs by one year from June 23, 1883 death cert.`,

    'mary-visotski-1934-obell-marriage-app.jpg': `### MARRIAGE LICENSE APPLICATION & RETURN (POST-1928 EXTRACT)
Court & Docket: Clerk of the Orphans' Court, Lackawanna County, Pennsylvania · Docket p. 12, No. 2012 (Year 1934; Film 002313060, frame 860)
Male Applicant: Louis M. O'Bell (apparent signature Louis M. O'Bell) · White, 23, Labor, born Mayfield, Pa., res. 312 Whitmore Ave., Mayfield, Pa., no prior marriage · Parents Frank (Mayfield, Italy) & Carmela Gambetti (Italy)
Female Applicant: Mary G. Sakosky (apparent signature Mary G. Sakosky) · White, 21, Waitress, born Throop, Pa., res. 158 Brick St., Throop, Pa., no prior marriage · Parents Michael (deceased, Austria) & Theresa Pendel (res. Throop, Pa., Austria)
Oath & Filing: Sworn Sept. 13, 1934 before Thos. A. Quinlan, Clerk O. C. / P. A. Ryan, Asst. Clerk O. C. (distinct apparent signatures of Louis M. O'Bell & Mary G. Sakosky)
Marriage Return: Duplicate certificate filed Oct. 9, 1934 — Rev. A. C. Klobusicky (Throop, Pa.; compare regional clergy locator Andrew E. Klobusicky, St. John the Baptist, Throop) certified marriage at Throop, Pa. on October 6, 1934
Archival Caveats: Confirms exact Oct. 6, 1934 marriage date and parents Michael & Theresa Pendel (resolving Sept. 14, 1934 press spelling "Sabosky"); both stated ages conflict with birth records (Mary 21 vs. Sept. 17, 1914 birth = 19/20; Louis 23 vs. Nov. 8, 1912 draft DOB = 21).`,

    'frederick-phillips-1942-wwii-draft.jpg': `### WWII FOURTH REGISTRATION DRAFT CARD (POST-1928 EXTRACT)
Collection & Serial: U.S. Selective Service Fourth Registration (D.S.S. Form 1, NARA, frame 7289 / miusa1939b_082574-00854; reverse -00855) · Serial No. U 2166
Registrant Name & Birth: FRED CAMILE PHILLIPS (hand-printed with single L) · Age 57 · Born July 16, 1884 at North Wilbarham [Wilbraham], Mass.
Addresses & Phones: Residence 42 Warren Avenue, Stoughton, Norfolk, Mass. · Mailing & Business 471 Washington St., Stoughton, Mass. · Telephone Bus. STO. 231, Home STO. 650
Employment & Contact: Manufacturer — owns F. C. Phillips · Contact Ethel A. Phillips, 42 Warren Ave., Stoughton, Mass.
Signature: Signed Fred C. Phillips on front (and above registrar Margaret E. Flynn on reverse)
Reverse Physical & Board Summary: White, 5' 7", 197 lbs., brown eyes, gray hair, ruddy complexion, scar on end of right index finger · Local Board #39, Police Headquarters, Braintree, Norfolk County, Mass. · Registered April 26, 1942
Archival Caveats: Preserves hand-printed "CAMILE" and "North Wilbarham"; Fourth Registration does not imply military service; zero SSN fields.`,

    'carrie-pierce-1895-wrc-corps99-president.pdf': `### WOMAN'S RELIEF CORPS DEPARTMENT HISTORY (1895)
Publication: History of the Department of Massachusetts, Woman's Relief Corps, Auxiliary to the Grand Army of the Republic, from Date of Organization, February 12, 1879, to January 1, 1895 (Boston: E. B. Stillings & Co., 1895)
Pages Included: Title page, Preface (Committee: Mary E. Elliot, Sarah E. Fuller, E. Florence Barker, Mary G. Deane, Emily L. Clark), Chapter VIII p. 155, and Corps Sketch pp. 238–239 (Archive.org leaf 269)
Corps & Institution: A. ST. JOHN CHAMBRE CORPS No. 99, STOUGHTON — instituted January 20, 1888, with thirty-four charter members; membership reported as forty-six in 1895
Recorded Corps Work: Expended $105.00 in relief, contributed $350.00 to A. St. John Chambre Post 72 G.A.R., and planned a monument to "Stoughton's Patriot Dead in Unknown Graves"
Presidents Roster (p. 239): Emma F. P. Monk (1888, 1889, 1890); Eliza M. Randall (1891, 1892, 1893); Carrie I. Pratt (1894)
Archival Caveats: Strong match to Clara Isabelle "Carrie" (Pierce) Pratt of Stoughton, though the entry prints no spouse, maiden name, or street address and attributes neither the anonymous corps sketch nor individual relief/monument fundraising to her.`,

    'george-pratt-1914-forty-third-regiment.jpg': `### REGIMENTAL PAMPHLET & ROSTER CLOSING PAGE (1914)
Publication: The Forty-Third Regiment, Mass. Volunteer Militia (Stoughton, MA: The Sentinel Print, February 19, 1914), PDF image 14 (unnumbered closing page)
Stoughton Member Entry: *George W. Pratt · 630 Washington St., Stoughton, Mass. (asterisk footnote on preceding roster key: "* Went to Sandy Hook, Md.")
Readville Deserters List: Six Sept.–Oct. 1862 Readville desertions noted as fictitious names (B. F. Adams, Thos. W. Adams, George E. Allen, Wm. H. Allen, John B. Burns, William Campbell)
Company H Reunions Recorded: First three reunions held at Chelsea — Feb. 9, 1871 (48 present), Dec. 14, 1871 (37 present), and Dec. 16, 1872 (24 present)
Printed Closing Appeal & Signature: Appeals for surviving comrades' names, post-office addresses, and biographical dates — signed in type "GEORGE W. PRATT (Company H). / Stoughton, Mass., February 19, 1914."
Archival Caveats: Supports George W. Pratt's role as compiler/publisher of the Feb. 19, 1914 pamphlet and confirms his 630 Washington St., Stoughton address; printed type signature only (no manuscript autograph), and individual narrative passages earlier in the booklet carry no separate bylines.`,

    'james-lawley-1842-public-ledger-vessels.jpg': `### COMMERCIAL SHIPBUILDING NOTICE (1842)
Publication: The Public Ledger and Newfoundland General Advertiser (St. John's, Newfoundland), Vol. XX, No. 2,015, Friday, May 13, 1842, image 3, col. 4 (MUN DAI)
Advertisers & Dateline: LAWLEY & MOFFAT, Ship-Builders · North Sydney, C.B., April 20, 1842 (separate June 1, 1842 Times typesetting prints "LAWLEY & MOFFATT")
Offer Summary: "FOR SALE, TWO NEW VESSELS, NOW BUILDING AT THE BAR AND NORTH SYDNEY, CAPE BRETON. Calculated for the Ice."
Specifications Quoted: Length of Keel 70 Feet · Depth of Hold 11 Feet · Breadth of Beam 21 Feet · Length on Deck 80 Feet (Carpenter's Measurement) · "Juniper Tops, and will be built in the best manner, and of the best materials."
Delivery & Contacts: Expected ready for launching in August and September; hull and spars finished to buyer's chosen rig; terms liberal; apply to Messrs. ARCHIBALD & Co., or to the Subscribers (LAWLEY & MOFFAT, Ship-Builders)
Archival Caveats: Contemporary commercial notice of James Lawley's North Sydney partnership with Moffat(t) (corroborating LAC C-1530 1842–43 Sydney ship registrations for Jane Isabella, Cremona, and Niger); identifies no individual writer and names neither vessel.`,

    'allen-pratt-1886-chelsea-bromley-plate-a.jpg': `### CHELSEA PROPERTY ATLAS — WILLIAMS & PINE STREETS (1886)
Publication: G. W. & W. S. Bromley, Atlas of Chelsea, Revere and Winthrop, Massachusetts (1886), Plate A (State Library of Massachusetts, PDF p. 6; Williams–Pine–Chestnut–Cherry quadrant crop)
Parcel 1 (76 Williams St.): Lot labeled "Allen Pratt" with house number 76 on Williams Street and area figure "3000" [sq. ft.]
Parcel 2 (104 Williams St. to Pine St.): Through-lot labeled "Allen Pratt" at 104 Williams Street ("3500") extending back to Pine Street ("1100"), matching his 1874–1880s Chelsea neighborhood
Archival Caveats: Documents Allen Pratt's labeled Chelsea parcels six years before his Jan. 4, 1892 death (Suffolk Probate Will #89243) and directly precedes the 1896 Bromley plate replacing his name with Oriann Pratt on the same lots; keep 1886 Plate G "A. Pratt" on John St. unattributed given neighbor Andrew M. Pratt at 15 John St.`,

    'oriann-lawrence-1896-chelsea-bromley-plate-1.jpg': `### CHELSEA PROPERTY ATLAS — WILLIAMS & PINE STREETS (1896)
Publication: G. W. & W. S. Bromley, Atlas of Chelsea, Revere and Winthrop, Massachusetts (1896), Plate 1 (State Library of Massachusetts, PDF p. 7; Williams–Pine–Chestnut–Cherry quadrant crop)
Parcel 1 (76 Williams St.): Lot labeled "Oriann Pratt" with house number 76 on Williams Street and area figure "3000" [sq. ft.], directly replacing deceased husband Allen Pratt from the 1886 Plate A
Parcel 2 (104 Williams St. to Pine St.): Through-lot labeled "Oriann Pratt" at 104 Williams Street ("3500") extending through to Pine Street ("1100"), directly replacing Allen Pratt from 1886
Archival Caveats: Confirms widow Oriann (Lawrence) Pratt's property holdings four years after Allen Pratt's 1892 death (corroborating her 1899 Chelsea landlord rent voucher and 1900 "Landlord" census entry); compare cited 1896 Plate 10 ("O. Pratt 3681" on John St., separate from "A. Pratt Hrs." at 15 John) and 1914 Plate 1 ("O. Pratt Hrs. 1100" on Pine) & Plate 10 ("20 John St. G. L. B. Hixon 3681").`,

    'bartholomew-musgrave-1802-seal-brook-ruling.jpg': `### CAPE BRETON EXECUTIVE COUNCIL ENDORSEMENT (1802)
Repository & Call No.: Nova Scotia Archives, Cape Breton Island Land Petitions, RG 20 B 25 (Portal ID 43, p. 3, image 202514134; rotated 90 degrees CCW upright for legibility)
Docket Address: "To Major General Despard President of his Majesty's Council &c &c &c"
Docket Title: "Petition of the Settlers on the North West Arm of Sydney River, for assistance to erect a Grist Mill"
Council Ruling: "Complied with if not in the Reservation"
Repository Stamp: PUBLIC ARCHIVES OF NOVA SCOTIA / HALIFAX
Petition Context & Caveats: Reverse endorsement panel of the July 22, 1802 Seal Brook gristmill petition listing Northwest Arm settlers Bartholomew Musgrave and Michael Kelly ("Michal Kelley") on p. 2 (seeking land for millwright Stewart); carries no autograph by either Bartholomew Musgrave or Michael Kelly, states no kinship, and proves neither reservation clearance nor mill completion.`,

    'elizabeth-lawley-1921-winthrop-death.pdf': `### WINTHROP CERTIFICATE OF DEATH (1921)
Record Source: Town of Winthrop, Suffolk County, Massachusetts — Death Returns (Form M R-301, Winthrop overprinted over red Boston), Registered No. 170 [faint], filed Nov. 14, 1921 (Archive.org PDF p. 1125)
Decedent & Residence: Elizabeth Rachel Wormelle, Female, White, 61 Birch Road, Winthrop (residence 12 years 4 [or 1] months); marital status entered "married" [CONFLICT: husband William Charles Wormelle died Dec. 23, 1908 in Brockton]
Birth & Age: Entered June 14, 1844; age 77 years 4 [or 1] months 24 days; birthplace entered "Boston, Mass" [CONFLICT vs. 1867 Boston marriage Sydney, C.B. & 1900 census Canada Eng.; 4-way birth-year conflict 1841–1848]
Father Entered: James Lawley (birthplace London, England)
Maternal Maiden Name (Field 12): Entered "Elizabeth Musgrave" (Field 13 birthplace: "do not know") [CONFLICT — informant Maude Hutchinson conflated Elizabeth’s grandmother with Isabella Kelly, documented on 1867 Boston marriage #2193; do NOT connect Elizabeth Musgrave as parent of Elizabeth Rachel Lawley]
Informant: Maude Hutchinson, 61 Birch Rd. (no relationship stated on form)
Death & Medical Certification: Died Nov. 8th, 1921 at 10 P.M.; attended July 1 to Nov. 7, 1921 by Augustus L. Tallman, M.D. (9 Princeton St., East Boston, signed Nov. 9, 1921); cause Valvular Disease of Heart (2 yrs.), contributory Interstitial Nephritis (1 yr.)
Burial & Permit: Woodlawn Cemetery, Everett, Nov. 10, 1921; undertaker C. L. Bennison, Winthrop; burial permit #353 issued 11/10/21 by S. A. Maury [Mowry]
Archival Caveats: Resolves exact Nov. 8, 1921 death date, clinical cause, physician, Woodlawn Cemetery burial, and the informant behind the persistent "Elizabeth Musgrave" pedigree conflation, while flagging severe informant errors on marital status, Boston birthplace, and 1844 birth date.`,

    'frederick-wormelle-sr-1910-brockton-census.jpg': `### 1910 U.S. CENSUS — BROCKTON WARD 2, ASH STREET (ADJACENT HOUSEHOLDS)
Record Source: Thirteenth Census of the United States (1910), Brockton City, Ward 2, Plymouth County, Massachusetts, ED 1185, Sheet 10B [handwritten 11B], enumerated April 25, 1910 by John E. Conroy (NARA T624 roll 611, Archive.org leaf n270)
439 Ash Street (Dwelling 179, Family 258, Lines 96–98): Walter Dalton (Head, 55, M1 30 yrs., England, immig. 1882 Na, Cutter, Boot & Shoe, Employer, owns mortgaged house); Emma Dalton (Wife, 50, M1 30 yrs., 9 children born / 8 living, England, immig. 1883); Verna G. Dalton (Daughter, 10, single, MA)
441 Ash Street (Dwelling 180, Family 259, Lines 99–100): Frederick W. Wormelle (Head, age overwritten 28, M1 5 yrs. [mark unclear], MA, father Germany, mother Canada English, Refractionist, Eye Refraction, Own Account, rents house); Edith D. Wormelle (Wife, 25, M1 5 yrs., 1 child born / 1 living, England, faint immig. ~1886)
Continuation Page Note (Sheet 11A, Line 1, Leaf n271, Cited Only): Lists daughter Edith D. Wormelle [faint middle initial], age 1, born MA (compare 1920 "Doris E." age 11 & 1930 "E. Doris" age 21 — correcting earlier catalog note "E. Louise")
Archival Caveats: Directly pairs Walter & Emma Dalton at 439 Ash St. next door to daughter Edith & son-in-law Frederick W. Wormelle at 441 Ash St.; Walter’s 1882 arrival and Emma’s 1883 arrival each run one year earlier than Walter’s signed 1889 petition (Oct. 17, 1883) and 1900 census (1884 for Emma/Edith).`,

    'frederick-phillips-1952-golfdom-display.jpg': `### GOLFDOM TRADE FEATURE — PHILLIPS CAM LOCK COUNTER DISPLAY (JUNE 1952)
Publication: Golfdom: The Business Journal of Golf, Vol. 26, No. 6, June 1952, p. 91, lower-left column (MSU Turfgrass Information Center PDF p. 1)
Item Heading: PHILLIPS SPIKES IN NEW DISPLAY
Product & Firm: F. C. Phillips, Inc., Stoughton, Mass. — counter display carton holding Perma-printed polyethylene packets of 10 "50¢ PHILLIPS CAM LOCK GOLF SPIKES" with spike wrench
Visual Summary: Product photograph depicts the printed display easel and transparent retail bags labeled "50¢ PHILLIPS CAM LOCK GOLF SPIKES"
Archival Caveats: Published seven months before U.S. Patent 2,624,128 issued (Jan. 6, 1953) and carries no patent number, individual writing credit, or personal photograph of Fred C. Phillips.`,

    'frederick-phillips-1955-golfdom-camlock.jpg': `### GOLFDOM TRADE ADVERTISEMENT — U.S. PAT. 2,624,128 MARKING (OCT. 1955)
Publication: Golfdom: The Business Journal of Golf, Vol. 29, No. 10, October 1955, p. 30, lower-right display box (MSU Turfgrass Information Center PDF p. 10)
Headline & Firm: PHILLIPS CAM LOCK GOLF SPIKES — F. C. Phillips, Inc., Stoughton, Mass.
Patent Stamp in Artwork: Illustrated cam-lock spike disc explicitly stamped "PHILLIPS" and "U.S. PAT. 2,624,128" (four years earlier than previously verified 1959 advertising)
Key Claims & Slogan: "The world’s finest and best known. Will not turn or break apart. PRO’S CHOICE"
Archival Caveats: Corporate trade advertisement without individual copywriting attribution or personal autograph; links F. C. Phillips, Inc. directly to Fred C. Phillips’s Jan. 6, 1953 patent US2624128A.`,

    'george-pratt-1913-state-election-return.pdf': `### MASSACHUSETTS OFFICIAL 1913 ELECTION RETURNS — NINTH NORFOLK DISTRICT
Record Source: Commonwealth of Massachusetts, Public Document No. 43 (Number of Assessed Polls, Registered Voters and Persons Who Voted in Each Voting Precinct, Jan. 1914), pp. 253 & 587 (State Library of Massachusetts, Handle 2452/43505)
Republican State Primary (Sept. 23, 1913, p. 253): Representative in the General Court, Ninth Norfolk District — George W. Pratt of Stoughton: Randolph 62, Sharon 61, Stoughton 115, Total 238 (nominated over blank/scattering)
State Election (Nov. 4, 1913, p. 587): Ninth Norfolk Representative District — George W. Pratt of Stoughton (Republican): Randolph 153, Sharon 178, Stoughton 495, Total 826; defeated by Charles W. Proctor of Randolph (Democratic) 1,028; Russ H. Gilbert of Stoughton (Progressive) 349; Charles F. Curtis of Stoughton (Socialist) 64
Archival Caveats: Official statewide returns settle a 10-vote Randolph discrepancy (153 here & on the district certificate vs. 163 in Randolph’s local town report line) and confirm Pratt was an unsuccessful 1913 legislative candidate — do NOT assign him a term in the Massachusetts House of Representatives.`,

    'george-pratt-1924-house-bill-217.jpg': `### MASSACHUSETTS HOUSE BILL NO. 217 — WASHINGTON–LINCOLN HOLIDAY PETITION (1924)
Record Source: Commonwealth of Massachusetts, House No. 217 (filed Dec. 13, 1923; referred to Committee on Legal Affairs, Jan. 2, 1924), p. 1 (State Library of Massachusetts, Handle 2452/404750)
Sponsor & Petitioner Line: "By Mr. Richards of Malden, petition of George W. Pratt and others for the establishment of a single holiday to commemorate the birthdays of George Washington and Abraham Lincoln."
Proposed Measure: An Act establishing Washington and Lincoln Day on the third Monday of February (combining Feb. 12 and Feb. 22)
Legislative Disposition (1924 Journals, Cited): House Legal Affairs reported "leave to withdraw" Jan. 18, accepted by House Jan. 21 (House Journal, Handle 2452/796167), concurred by Senate Jan. 24, 1924 (Senate Journal, Handle 2452/796168)
Archival Caveats: Explains why the Jan. 16, 1924 Springfield Union erroneously styled Pratt "of Malden" — "of Malden" belonged to presenting Representative George Louis Richards, not petitioner George W. Pratt of Stoughton; printed bill carries no manuscript signature.`,

    'george-pratt-1864-chelsea-directory.pdf': `### CHELSEA DIRECTORY FOR 1864 — PRATT HOUSEHOLDS AT 84 WILLIAMS VS. 129 BROADWAY
Record Source: John Bent, The Chelsea Directory for the Year 1864, No. 7 (bound after the 1863 Chelsea Municipal Register), Title, Preface (Jan. 1864), p. 50, & pp. 65–66 (Archive.org PDF pp. 195, 197, 244, 259–260)
Allen Pratt Entry (p. 65): "Pratt Allen, carpenter, 135 Broadway, house 84 Williams" (separate trade and home address from William & Geo. W.)
George W. & William Pratt Entries (p. 66): "Pratt Geo. W. carpenter, boards 129 Broadway" and "Pratt Wm. carpenter, Second, near Spruce, house 129 Broadway" (distinct from another "Pratt William, boards 202 Broadway")
Collateral Lead (p. 50): "Lawrence Parker, carpenter, Division, h Bellingham, next to Church" (research lead only; compare 1848 Chelsea marriage of Parker, son of Josiah of Epping, NH, & Sally)
Archival Caveats: Shared 129 Broadway boarding address independently corroborates primary 1843 Chelsea birth p. 179, 1850/1860 censuses, and 1868 marriage #72 aligning carpenter George W. Pratt with William Pratt’s household rather than Allen Pratt at 84 Williams — directory listing alone does not establish kinship or unique boarder identity.`,

    'allen-pratt-1864-chelsea-inspector.pdf': `### CHELSEA MUNICIPAL REGISTER (1863/1864) — WARD TWO ELECTION INSPECTOR ALLEN PRATT
Record Source: The Municipal Register of the City of Chelsea for 1863 (published by order of the City Council, Jan. 1, 1864), Charter Sec. 4–5 (pp. 5–6), Elective Officers for 1864 (pp. [151]–152), Modes of Election (p. 160), & Instructions to Ward Officers (pp. 171–172) (Archive.org PDF pp. 7–9, 13–14, 159–160, 168, 179–180)
1864 Ward Two Roster (p. 152): Warden Edwin C. Barnes; Clerk Mark Graves; Inspectors Levi Slade, W. S. L. Coes, and Allen Pratt
Statutory Signing Requirement (p. 172): "The Warden, Inspectors, and Clerk must sign the returns to the City Clerk" (distinct from ward record book signed by the Clerk alone)
Archival Caveats: Official municipal roster establishing Allen Pratt’s elective ward office and pointing to 1864 Chelsea City Clerk Ward Two original returns (and Mass. Archives SC1/198X state Senate returns) as a new autograph search route; roster alone proves neither attendance on election day nor a surviving signature.`,

    'james-lawley-1855-courier-charter.jpg': `### THE COURIER (ST. JOHN’S, NEWFOUNDLAND) — ISABELLA LAWLY CHARTER OFFER (JAN. 10, 1855)
Publication: The Courier (St. John’s, Newfoundland), Vol. 10, No. 3, January 10, 1855, image 3, col. 3 top ("Notices") (MUN DAI)
Headline & Woodcut: "For FREIGHT or CHARTER." accompanied by a small brigantine sailing-ship woodcut
Notice Text: "The new and fast-sailing brigantine Isabella Lawly, LAWLY, Master; Burthen about 125 Tons, N.M. Would take FREIGHT or CHARTER to a port in the West Indies or elsewhere. Apply to G. F. BOWN. Jan 10."
Vessel & Master Correlation: Rig (brigantine), tonnage (~125 tons N.M.), surname Lawly, date, and agent G. F. Bown match James Lawley’s Dec. 11, 1854 Sydney registry (LAC C-1530 f. 93, ON 35866) and Dec. 28, 1854 St. John’s arrival (repeated beside Feb. 1 Lisbon loading in Feb. 3 Courier)
Archival Caveats: Commercial notice naming master by surname only without given name or personal authorship; a freight offer does not establish an actual West Indies voyage.`,

    'james-lawley-1855-public-ledger-porto.jpg': `### THE PUBLIC LEDGER (ST. JOHN’S, NEWFOUNDLAND) — PORTO CLEARANCE OF ISABELLA LAWLEY (FEB. 16, 1855)
Publication: The Public Ledger and Newfoundland General Advertiser (St. John’s), Friday, February 16, 1855, image 2, col. 2 foot ("Shipping Intelligence.—Port of St. John’s") (MUN DAI)
Cleared Feb. 15, 1855: "Fairy, Ferris, Porto—W. & H. Thomas & Co." immediately followed by "Isabella Lawley, Lawley, Porto—L. O’Brien & Co."
Companion Arrival Lead (Cited): April 17, 1855 St. John’s Morning Post p. 2 (citing Willmer, Mar. 24–31) lists both "Fairy" and "Isabelle Lawly" in the March 13 Oporto arrival group from Newfoundland (no master named)
Archival Caveats: Contemporary shipping clearance (same event reported in Feb. 17 Express) naming vessel, surname Lawley, destination Porto, and shipper L. O’Brien & Co.; supplies no given name, cargo manifest, sailing date, or personal signature.`,

    'james-lawley-1855-times-wreck.jpg': `### THE TIMES AND GENERAL COMMERCIAL GAZETTE (ST. JOHN’S, NEWFOUNDLAND) — WRECK OF ISABELLA LAWLEY (DEC. 19, 1855)
Publication: The Times and General Commercial Gazette (St. John’s, Newfoundland), Vol. XXIII, No. 100, Wednesday, December 19, 1855, image 2, col. 1 (MUN DAI, public domain)
Headline and Dateline: "RECENT GALE OF WIND." — "Sydney, C. B., Nov. 24."
Gale Onset (Nov. 16-17, 1855): Severe gale commenced suddenly about 4 P.M. Friday the 16th from the westward until noon of the 17th; vessels beating in between Flint Island and Low Point — "Brigt. Iris, Lorway, Master, from Boston; Swift, Cody, from St. John’s N. F. L., and Isabella Lawley, Lawley, from Halifax" — anchored at the harbor entrance before the wind shifted N.N.W. to hurricane force on the morning of the 17th
Loss of Isabella Lawley: After Swift parted chains and got safely into harbor, "The Isabella Lawley likewise parted her chains, but in endeavouring to get into the harbour, missed stays, and drove ashore, on the eastern side of the entrance of the river, between the South Bar and Low Point, and immediately bilged and filled with water. The vessel became a total wreck, and the cargo, consisting of flour, dry goods, &c., was saved in a damaged condition."
Other Vessels and Attribution: Reports Iris held her anchors safely, American schooner Lane went ashore near Low Point Light, and timber ships Sydenham (1170 tons, Shippigan NB) and Malakoff (Quebec) put in leaking; closes "For much of the information obtained in the foregoing article, we are indebted to the politeness of T. S. Brown, Esq., Controller of Customs.—News."
Archival Caveats: Contemporary reprint sharing its text with the Dec. 15 St. John’s Courier reprint of the Nov. 23 Cape Breton News (count as a single reported loss account, corroborated by LAC C-1530 f. 93 ON 35866 cancelled "Vessel lost at Sydney in 1855"); gives no master’s first name, official number, or captain’s personal statement.`,

    'beatrice-phillips-1934-stoughton-semaphore.pdf': `### STOUGHTON HIGH SCHOOL — THE SEMAPHORE (JUNE 1934) CLASS HUMOR & MOCK WILL
Publication: Stoughton High School, The Semaphore (June 1934), printed pp. 15–16, 31, & 39 (Archive.org PDF pp. 17, 18, 33, 41)
Mock Class Will (pp. 15–16, By Lillian Gemme ’34): Dated June 6, 1934 — "‘Bea’ Phillips leaves her incessant giggle to ‘Pat’ O’Brien—not wishing ‘Pat’ any too many sessions for it." (echoing class vote on p. 32 in earlier extract)
Senior Prophecy Table (p. 31): Senior "Beatrice Phillips" · What Noted For: "That yellow ‘Chevvy’" · Future: "The unconcerned wife"
Wordplay List (p. 39, "Supposin’ It Were"): First line — "B. Phil (eyes) instead of B. Phillips" (likely Beatrice Phillips)
Archival Caveats: Contemporary senior yearbook entries written by classmates as humorous satire — no authorship by Beatrice Phillips, no actual will or vehicle ownership record, and no biographical value in the mock forecast.`,

    'william-nacios-jr-1932-collegian-pitt-par70.pdf': `### THE PENN STATE COLLEGIAN — PAR 70 MEDALIST IN 6–0 SWEEP OF PITT (MAY 3, 1932)
Publication: The Penn State Collegian (State College, PA), Tuesday, May 3, 1932, Edition 1, p. 3, col. 3 (PA Newspaper Archive)
Headline: "GOLFERS CAPTURE MATCH SATURDAY — Flash Fine Form To Overcome Pitt Linksmen, 6-0, in Spite of Adverse Weather"
Individual & Doubles Play: "Bill Nacios played a brilliant game, shooting a par 70, the lowest score of the afternoon, to win over Bernacky"; Captain Freddy Brand paired with Nacios to defeat Regis Wolf and Bernacky in the first doubles match
Team Context: Penn State swept Pitt 6–0 in wet conditions (Chick Musser and Bill McKay won the remaining singles and doubles matches for Coach Bob Rutherford)
Archival Caveats: Contemporary match report establishing his first reported par 70 of spring 1932 (paired with his May 17, 1932 Storm King par 70 against Army); 6–0 was the team score and no original scorecard accompanies the report.`,

    'william-nacios-jr-1932-collegian-colgate-69.pdf': `### THE PENN STATE COLLEGIAN — ONE-UNDER 69 AT COLGATE & CORNELL WIN (MAY 24, 1932)
Publication: The Penn State Collegian (State College, PA), Tuesday, May 24, 1932, Edition 1, p. 3, col. 5 (PA Newspaper Archive)
Headline: "LINKSMEN DEFEATED BY COLGATE—BEAT CORNELL — Golf Team Suffers First Loss of Year in Last Match Saturday"
Cornell Match (Ithaca, Friday): Penn State defeated Cornell 5–1; Nacios, Chick Musser, and Sickels won their singles matches and both Penn State pairings won best-ball play
Colgate Finale (Hamilton, Saturday): "Nacios closed a brilliant season, shooting a 69 one below par for the Colgate course" as Colgate handed Penn State its sole 1932 defeat, 4–2
Archival Caveats: Archive OCR missed both surname occurrences; report gives no individual match outcome against Colgate’s projected opponent Fletcher (named in the May 20 preview) and includes no scorecard.`,

    'william-nacios-jr-1933-collegian-walsh-semifinal.pdf': `### THE PENN STATE COLLEGIAN — ALL-COLLEGE GOLF SEMIFINAL (OCT. 20, 1933)
Publication: The Penn State Collegian (State College, PA), Edition 1, p. 3, upper right ("Thursday Evening, October 20, 1933" printed masthead; Oct. 20, 1933 was a Friday) (PA Newspaper Archive)
Headline: "WALSH WINS GOLF MATCH"
Reported Result: "Mason Walsh ’37 defeated William A. Nacios ’34 in the first semi-final round of the all-College golf tournament which concludes this week. Walsh, who defeated Nacios one up, will play the winner of the match between Thomas E. Marshall ’35 and James Hunter ’37, scheduled for today."
Archival Caveats: Explicitly records full name, middle initial, and class year ("William A. Nacios ’34"); match date is unstated, and because Walsh was absent from the Oct. 9 quarterfinalist notice (which paired Nacios against Robert Siegler ’37), do NOT reconstruct the intermediate bracket from these two items alone.`,

    'frederick-wormelle-sr-1934-baystate-generalissimo.jpg': `### GRAND COMMANDERY OF MASS. & R.I. — BAY STATE COMMANDERY NO. 38 ROSTER (OCT. 31, 1934)
Record Source: Proceedings of the 131st Annual Conclave, Grand Commandery of Knights Templars of Massachusetts and Rhode Island (Boston, Oct. 31, 1934), p. 34 / PDF p. 20 (Archive.org)
Credentials Entry (Bay State Commandery, No. 38, Brockton): "*Gen.∴ Frederick W. Wormelle — 15 Oakdale St., Brockton, Mass." (asterisk denotes registered presence at the Boston conclave per p. 15 key)
Companion Officers Listed: *E.∴C.∴ Karl C. Mason (36 Main St.), *C.∴G.∴ Leo F. Nourse (26 Clarence Ave.), and italicized Rec.∴ J. Frank Beal (12 Main St.)
Progression Context (Cited): Advances from Captain General (*C.∴G.∴, registered present Oct. 24, 1933, pp. 18 & 36) to Generalissimo (*Gen.∴, Oct. 31, 1934); address 15 Oakdale St. matches his signed 1942 WWII draft card
Archival Caveats: Printed credentials roster confirming officer rank, home address, and registered presence in Boston; contains no individual remarks, exact command term dates, or manuscript signature.`,

    'frederick-wormelle-sr-1944-baystate-recorder.jpg': `### GRAND COMMANDERY OF MASS. & R.I. — RECORDER OF BAY STATE COMMANDERY NO. 38 (1944)
Record Source: Proceedings of the Grand Commandery of Knights Templars of Massachusetts and Rhode Island (1944), p. 138 / PDF p. 72, "Addresses of Recorders of Constituent Commanderies" (Archive.org)
Bay State No. 38 Listing: Commandery "Bay State" · No. "38" · Recorder "Frederick W. Wormelle" · Address "106 Main St., Brockton 22, Mass."
Multi-Year Tenure Context (Cited): Reappears as Bay State No. 38 Recorder at 106 Main St., Brockton 22 across 1945 (p. 163), 1946 (p. 170, where pp. 94–95 cite a Feb. 28 report & June 30 annual return due Sept. 1), and 1947 (p. 133), before Robert L. Coombs appears as Recorder in 1948 (pp. 114–115)
Address Correlation: 106 Main St., Brockton independently matches the self-employed optometry office on his signed April 27, 1942 WWII draft card
Archival Caveats: Official directory naming him local Recorder and identifying 1944–47 Bay State No. 38 minutes/returns as autograph targets; printed roster supplies no signed filing or proof of authorship.`,

    'frederick-wormelle-sr-1952-baystate-hollywood.jpg': `### GRAND COMMANDERY OF MASS. & R.I. — BAY STATE NO. 38 ROSTER, HOLLYWOOD ADDRESS (1952)
Record Source: Proceedings of the Grand Commandery of Knights Templars of Massachusetts and Rhode Island (1952), p. 149 / PDF p. 77, Bay State Commandery, No. 38 (Archive.org)
Member Entry: "E.∴Sir Frederick W. Wormelle — 1735 McKinley St., Hollywood, Calif." (listed between *†R.∴E.∴Sir Harold S. Crocker and E.∴Sir Leo F. Nourse)
Geographic Discrepancy Context: Preserves printed "Calif." verbatim — directly contrasting with Hollywood, Florida in his Dec. 31, 1952 Fort Lauderdale News obituary (1635 Hayes St.) and 1953–63 Southern Bell Hollywood, FL telephone directories
Archival Caveats: Late-life institutional roster tracking his relocation from Brockton (where 1946/1948/1951 rosters misprinted 75 Oakdale St. vs. 15 Oakdale on 1942/1950 records); do NOT infer California residence from the printed state abbreviation alone.`,

    'frederick-wormelle-sr-1953-baystate-memorial.jpg': `### GRAND COMMANDERY OF MASS. & R.I. — MEMORIAL ROLL FOR PAST COMMANDER FREDERICK W. WORMELLE (1953)
Record Source: Proceedings of the Grand Commandery of Knights Templars of Massachusetts and Rhode Island (1953), p. 34 / PDF p. 20, "Deceased Members of the Grand Commandery of Knights Templars and the Appendant Orders of Massachusetts and Rhode Island" (Archive.org)
Bay State No. 38 Entries: "Arthur Loring Beals — Oct. 20, 1952" followed by "Frederick W. Wormelle — Dec. 31, 1952" under column "Past Commander"
Corroboration: Independently confirms both his Past Commander rank in Bay State Commandery No. 38 and exact death date December 31, 1952 (matching his Dec. 31, 1952 Fort Lauderdale News obituary)
Archival Caveats: Official institutional memorial table; supplies no place of death, age, or exact commandery term dates.`,

    'george-pratt-1885-gar-post72-commander.pdf': `### MASS. G.A.R. JOURNALS (1881–1887, 1902 REPRINT) — POST 72 COMMANDER GEORGE W. PRATT (1885)
Record Source: Journals of the Encampment Proceedings of the Department of Massachusetts, G.A.R., 1881–1887 (Boston: E. B. Stillings & Co., 1902 reprint), pp. 241–242, 245 & 432 (Archive.org PDF p. 259)
19th Encampment Credentials (Jan. 29, 1885, p. 245): "POST 72. Commander George W. Pratt, Thomas Blanchard." (Faneuil Hall, Boston; p. 242 records 554 entitled, 439 present including 130 Post Commanders)
20th Encampment Posts Directory (p. 432): "A. St. John Chambré | No. 72 | Stoughton | 65 members | Commander: Geo. W. Pratt | Night of Meeting: 1st and 3d Tues."
Namesake Separation (p. 432): Cleanly separates Stoughton Post 72 from Major J. A. Pratt Post 59 (Sterling) and Commander Samuel S. Pratt (Ward Post 90, Danvers)
Archival Caveats: Official 1902 retrospective reprint confirming earliest verified Post 72 Commander service; supplies no exact command term boundaries or manuscript signature.`,

    'george-pratt-1910-roe-stoughton-monument.pdf': `### ALFRED S. ROE, MASS. CIVIL WAR MONUMENTS (1910) — STOUGHTON INFORMANT GEORGE W. PRATT & PLATE XXVI
Record Source: Alfred S. Roe, Monuments, Tablets and Other Memorials Erected in Massachusetts (Boston: Wright & Potter, 1910), Title, Preface pp. 5–6, Plate XXVI & p. 110 (Archive.org PDF p. 194)
Compilation Context (Preface, pp. 5–6): Roe records circulars sent in October 1908 to every Massachusetts G.A.R. Post (followed by a second series and follow-up letters)
Stoughton Entry (p. 110): Cemetery authorities presented a lot; Post paid $200 for perpetual care and on Memorial Day, 1898 dedicated a $650 monument funded by citizens' subscriptions; notes A. St. John Chambré Post 72 and the Relief Corps occupy quarters at nominal rent in the first story of the Town Hall
Informant Credit (p. 110): "(George W. Pratt, Adjutant.) Vide Plate XXVI."
Plate XXVI Photograph (Sideways, Top Center): Captioned "Stoughton." showing granite Soldiers' Monument surmounted by a cannon inscribed "ERECTED BY / THE PATRIOTIC CITIZENS OF STOUGHTON / DEDICATED MAY 30, 1898" (no photographic credit to Pratt)
Archival Caveats: Compiled state report naming Pratt as local informant (no proof of exact submitted wording or photography); creates a concrete Oct. 1908–1910 correspondence lead in Roe / Mass. G.A.R. files.`,

    'george-pratt-1915-ma-civilwar-survivors.pdf': `### MASS. BUREAU OF STATISTICS — CIVIL WAR SURVIVORS RESIDENT ON APRIL 1, 1915 (STOUGHTON, P. 292)
Record Source: Massachusetts Bureau of Statistics, A List of the Soldiers, Sailors, and Marines of the Civil War Surviving and Resident in Massachusetts on April 1, 1915 (Boston, 1916; Resolves 1915 ch. 25), Prefatory Note pp. 3–4 & pp. 291–292 (Archive.org PDF p. 298)
Compilation Method (Prefatory Note, Mar. 28, 1916): Director Charles F. Gettemy explains 13,525 veterans were returned on special 1915 state census cards plus 1,687 added via municipal assessors' tax-exempt cross-checks = 15,212 total survivors (asterisk marks deaths known before publication)
Stoughton Entry (p. 292): "Pratt, George W. — Co. H, 43d Mass. Inf." (unmarked as surviving; listed between Benjamin F. Pierce and Henry Presbuy)
Archival Caveats: Official Commonwealth register compiled from 1915 census cards and local assessors' lists; neither a personal statement nor the surviving original enumerator card.`,

    'james-lawley-1871-shipping-fisheries.jpg': `### 1871 CANADA CENSUS — SCHEDULE 8 RETURN OF SHIPPING & FISHERIES (SYDNEY MINES, ROW 12: 56/18)
Record Source: Library and Archives Canada, Census of 1871, Nova Scotia, District No. 205 Cape Breton, Sub-District b Sydney Mines Division 2, Schedule No. 8 (Return of Shipping and Fisheries), lower Page 11, Row 12 (LAC image 4396282_00687)
Schedule 1 Cross-Reference (Cols. 1–2): Page 56, Number 18 — linking directly to boat-builder James Lawley on Schedule 1 (image 4396282_00634)
Shipping & Fisheries Columns (Cols. 3–33): Dashes across every column — zero reported steam/sailing vessel shares, tonnage owned, barges, fishing vessels/boats, nets, or catch in 1871
Neighbor Separation (Row 17, 58/1): Five lines below, Schedule 1 reference 58/1 lists 64 sailing shares and 40 tons owned (plus 1 fishing vessel, 10 men, 2 boats, 74 fathoms nets, 54 quintals cod, 10 barrels herring) — belongs to 58/1, NOT James Lawley
Archival Caveats: Enumerator return unsigned by the householder; reporting zero owned vessel shares in 1871 does not preclude earlier vessel ownership (such as the 1854 brigantine Isabella Lawley), master service, or building boats for others (compare 1871 Schedule 6 industrial return).`,

    'edward-dalton-1825-nottingham-directory.jpg': `### GLOVER'S NOTTINGHAM DIRECTORY (1825, P. 91) — WHIP MAKERS: EDWARD DALTON, SNENTON-STREET
Record Source: Stephen Glover, The Nottingham Directory (Nottingham: Carlton-street, 1825; Univ. of Leicester Special Collections LUL19005, IIIF seq. 92 / image 255347), p. 91
Whip Makers Section: First line reads "Dalton Edward, Snenton-street"; second line reads "Lowe and Smith, Snenton-street" (no house number, spouse, or kinship stated)
Alphabetical & Errata Checks (Cited): Omitted from the selective alphabetical D list (p. 104, Dale through Dams) and supplement (p. 147), with no printed amendment in Alterations/Errata (pp. 149–150)
Street & Parish Alignment: Matches Edward Dalton's whip-maker trade in St. Mary Nottingham baptism #989 (Dec. 19, 1819, Pomfret St.) and the exact street spelling ("Snenton-street") in candidate Amy Dalton's burial #463 (June 15, 1828, age 31); p. 26 indexes Pipe-str. to Sneinton-street (compare son William's 1848 Pipe St. marriage #237)
Archival Caveats: Contemporary printed trade directory (no autograph); keeps this Nottingham whip-maker family strictly excluded from Newark millwright William Dalton (son of Stephen & Ann Dalton).`,

    'frederick-wormelle-jr-1953-gazette-2639502.jpg': `### OFFICIAL GAZETTE OF THE U.S. PATENT OFFICE (MAY 26, 1953, P. 979) — PATENT 2,639,502: COMBINED CAN OPENER AND HANDLE
Record Source: Official Gazette of the United States Patent Office, Vol. 670, No. 4 (May 26, 1953), p. 979 (top-right column), plus List of Patentees p. xxxv and List of Inventions p. xli (Archive.org leaf n599)
Patent & Inventor: No. 2,639,502 — Combined Can Opener and Handle; Frederick W. Wormelle, Jr., Falmouth, Mass. (Application April 14, 1950, Serial No. 155,853; 1 Claim; Class 30–123)
Published Figure & Claim Summary: Side-elevation drawing and sole claim describing a strip of stiffly resilient material with a pointed can-piercing end, a fulcrum tongue engaging under the bead, and two opposing arcuate transverse grooves with upstanding edges gripping both end rims of a can
Corroboration (Cited): Annual Index of Patents Issued from the U.S. Patent Office (1953, pp. 789 & 1078) confirms Frederick W. Wormelle, Jr., Falmouth, Mass., 2,639,502, May 26 (distinct from Robert L. Wormell immediately above on p. 789)
Archival Caveats: Contemporary U.S. government printing of US2639502A (gives middle initial W. only; no manuscript signature or oath — check NARA Kansas City RG 241 Patent Case Files NAID 302050 for Serial No. 155,853).`,

    'frederick-phillips-1953-gazette-2624128.jpg': `### OFFICIAL GAZETTE OF THE U.S. PATENT OFFICE (JAN. 6, 1953, P. 79) — PATENT 2,624,128: CALK FOR GOLF SHOES
Record Source: Official Gazette of the United States Patent Office, Vol. 666, No. 1 (January 6, 1953), p. 79 (right column), plus List of Patentees p. xxxi and List of Inventions p. xxxix (Archive.org leaf n45)
Patent & Inventor: No. 2,624,128 — Calk for Golf Shoes; Fred C. Phillips, Stoughton, Mass. (Application June 3, 1949, Serial No. 97,040; 2 Claims; Class 36–59)
Published Figure & Claim 1 Summary: Cross-section diagram and first claim describing a golf-shoe calk with a concaved base plate, uninterrupted rim, central screw-threaded spindle, and locking bosses below rim height with asymmetrical slopes (steeper opposite the tightening direction)
Product Alignment: Matches the cam-lock golf spike marketed by F. C. Phillips, Inc. as "U.S. PAT. 2,624,128" in Oct. 1955 Golfdom (p. 30) and indexed in the 1953 USPTO Annual Index (p. 555)
Archival Caveats: Contemporary U.S. government printing of US2624128A (no manuscript signature or oath — check NARA Kansas City RG 241 Patent Case Files NAID 302050 for Serial No. 97,040).`
  };

  // =========================================================================
  // 1. NACIOS & WORMELLE / PHILLIPS / DALTON / PRATT PEOPLE (45 people)
  // =========================================================================
  D.addPeople([
    // --- Gen -1 (Living minors: minimal & respectful) ---
    {
      id: 'ceres-nacios',
      name: 'Ceres Nacios',
      dates: 'b. 2013',
      birthYear: 2013,
      birthPlace: 'Baltimore, MD',
      branch: 'core',
      generation: -1,
      status: 'verified',
      tagline: 'Next generation uniting Lang–Moag and Nacios–Wormelle lines',
      summary: 'Child of Meaghy Lang and James Nacios, connecting Samuel Lang’s Baltimore/Chicago lineages with New England Wormelle–Phillips–Pratt and Scranton Nacios–Sakosky roots.',
      tidbits: []
    },
    {
      id: 'odin-nacios',
      name: 'Odin Nacios',
      dates: 'b. 2014',
      birthYear: 2014,
      birthPlace: 'Baltimore, MD',
      branch: 'core',
      generation: -1,
      status: 'verified',
      tagline: 'Next generation uniting Lang–Moag and Nacios–Wormelle lines',
      summary: 'Child of Meaghy Lang and James Nacios, connecting Samuel Lang’s Baltimore/Chicago lineages with New England Wormelle–Phillips–Pratt and Scranton Nacios–Sakosky roots.',
      tidbits: []
    },
    {
      id: 'nova-nacios',
      name: 'Nova Nacios',
      dates: 'b. 2017',
      birthYear: 2017,
      birthPlace: 'Baltimore, MD',
      branch: 'core',
      generation: -1,
      status: 'verified',
      tagline: 'Next generation uniting Lang–Moag and Nacios–Wormelle lines',
      summary: 'Child of Meaghy Lang and James Nacios, connecting Samuel Lang’s Baltimore/Chicago lineages with New England Wormelle–Phillips–Pratt and Scranton Nacios–Sakosky roots.',
      tidbits: []
    },

    // --- Gen 0 ---
    {
      id: 'james-nacios',
      name: 'James Nacios',
      nicknames: ['Jim'],
      dates: 'b. Sept. 11, 1984',
      birthYear: 1984,
      birthPlace: 'Bryn Mawr, PA',
      branch: 'nacios',
      generation: 0,
      status: 'verified',
      tagline: 'Husband of Meaghy Lang; bridges Scranton Polish/Slovak & New England roots',
      summary: 'Born September 11, 1984 in Bryn Mawr, Pennsylvania, son of Edward P. Nacios and Gail Wormelle. Married Meaghy Lang; listed alongside Meaghy in Michael Allen Lang’s 2021 obituary. Father of Ceres, Odin, and Nova Nacios.',
      tidbits: [
        {
          title: 'Two Distinct American Tapestries',
          text: 'James’s maternal tree is deeply anchored in industrial New England (Brockton/Stoughton/Cape Cod manufacturers, Civil War veterans, and 1623 Plymouth Colony roots), while his paternal tree descends from Scranton/Throop anthracite-region Polish and Austro-Hungarian/Slovak immigrants.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Michael Allen Lang Obituary (Evans Funeral Chapel, 2021)', url: 'https://www.evansfuneralchapel.com/' }
      ]
    },

    // --- Gen 1 ---
    {
      id: 'gail-wormelle',
      name: 'Gail Wormelle',
      maidenName: 'Wormelle',
      dates: 'b. Nov. 25, 1952',
      birthYear: 1952,
      birthPlace: 'Massachusetts',
      branch: 'wormelle',
      generation: 1,
      status: 'verified',
      tagline: 'Cape Cod Wormelle–Phillips daughter; resides in Chapel Hill, NC',
      summary: 'Daughter of Frederick Walter Wormelle Jr. and Beatrice Hall "Bea" Phillips; sister of Fred Phillips "Phil" Wormelle (1943–2010), James Lawley Wormelle, and Jeanne Sewall. Graduated Walnut Hill School (Natick, MA, 1971) and Bucknell University (BA mathematics, 1975) before joining Computer Sciences Corp. in Silver Spring, MD. Married Edward Paul Nacios on June 24, 1978 at Rooke Chapel, Bucknell University; later resided in Wayne, PA and Chapel Hill, NC.',
      tidbits: [
        {
          title: 'Bucknell University (Class of 1975): Phi Mu, Pi Mu Epsilon & Varsity Basketball (#24)',
          text: 'Bucknell’s L’Agenda ’75 (Vol. 1, pp. 130 & 167) lists Gail Wormelle of Falmouth, Mass., majoring in Mathematics, as a member of Phi Mu (years 1–4), national mathematics honor society Pi Mu Epsilon (years 3–4), Women’s Rec. Assoc., Lacrosse Club, Softball Club, Intramurals, and Varsity Basketball (years 2–4). Contemporary campus reporting in The Bucknellian corroborates both: Feb. 11, 1972 (p. 3) lists her among freshman Panhellenic rush pledges for Phi Mu (no initiation date stated), and Feb. 14, 1975 (p. 14, unsigned) notes senior co-captain Gail Wormelle in the women’s basketball team’s usual starting lineup (photo caption identifies two other players; does not confirm starts in specific games or prior-season play). Bucknell’s official Women’s Basketball 2005–06 Media Guide (p. 21), 2008–09 Media Guide (pp. 99 & 107, a distinct earlier retrospective edition whose repeated game scores are not independent evidence), and 2026–27 Record Book (pp. 20 & 36) list #24 Gail Wormelle on the 1974–75 roster (2–6 under Coach Barbara Testa; 7 games, 1.1 PPG) and all-time Letterwinners (1975) — while the 2008–09 guide’s 1974–75 header specifically notes "Captains: Game-by-game" (unlike fixed season captains in 1973–74 and 1975–76), cautioning against treating the Feb. 14, 1975 co-captain mention as a fixed season-long role without contemporary 1972–75 game scorebooks.',
          confidence: 'verified'
        },
        {
          title: 'Family Lineage Bridge',
          text: 'Her brother Phil’s March 2010 Falmouth obituary names "Gail (and husband Ed) Nacios of Chapel Hill, North Carolina" and brother James Lawley Wormelle — preserving great-grandmother Elizabeth Lawley’s Nova Scotia maiden surname.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/gail-wormelle-1978-globe-wedding.jpg',
          thumb: 'sources/thumbs/gail-wormelle-1978-globe-wedding.jpg',
          title: 'Gail Wormelle & Edward Paul Nacios Wedding — July 23, 1978 Boston Globe',
          year: 1978,
          type: 'newspaper',
          citation: 'The Boston Globe, Sunday, July 23, 1978, p. 49 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/437033898/',
          notes: 'Bridal portrait and announcement of her Bucknell Rooke Chapel wedding to Edward Paul Nacios, noting her Bucknell BA in mathematics and role at Computer Sciences Corp.',
          transcript: TR['gail-wormelle-1978-globe-wedding.jpg']
        },
        {
          file: 'sources/edward-nacios-1978-scranton-wedding.jpg',
          thumb: 'sources/thumbs/edward-nacios-1978-scranton-wedding.jpg',
          title: 'Mr. & Mrs. Edward Paul Nacios Wedding — July 23, 1978 Sunday Times (Scranton)',
          year: 1978,
          type: 'newspaper',
          citation: 'The Sunday Times / The Times-Tribune (Scranton, PA), July 23, 1978, p. 26 / C-2 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/531175607/',
          notes: 'Couple portrait by DePlante and full wedding report confirming June 24, 1978 ceremony at Rooke Chapel, Bucknell University, and both sets of parents.',
          transcript: TR['edward-nacios-1978-scranton-wedding.jpg']
        }
      ],
      sources: [
        { label: 'The Bucknellian (Feb. 11, 1972, p. 3) — "Girls Go Greek" Freshman Phi Mu Pledge List (Archive.org)', url: 'https://archive.org/details/bucknellian_1971-1972/page/n73/mode/1up' },
        { label: 'The Bucknellian (Feb. 14, 1975, p. 14) — "Women shoot for .500" Senior Co-Captain Gail Wormelle (Archive.org)', url: 'https://archive.org/details/bucknellian_1974-1975/page/n221/mode/1up' },
        { label: 'Bucknell University, L’Agenda ’75, Vol. 1, pp. 130 & 167 — Gail Wormelle', url: 'https://img1.wsimg.com/blobby/go/335a42cb-b8ef-4420-9f1d-d8d7a3619f3e/downloads/1c3u10uk6_76206.pdf' },
        { label: 'Bucknell Women’s Basketball Record Book (2026–27, pp. 20 & 36 — #24 Gail Wormelle, 1974–75)', url: 'https://bucknellbison.com/documents/download/2026/4/1/2026-27_WBB_Record_Book.pdf' },
        { label: 'Bucknell Women’s Basketball 2005–06 Media Guide (p. 21 — All-Time Roster: Gail Wormelle, 1975)', url: 'https://bucknellbison.com/documents/download/2013/8/26/historyWBBMG0506.pdf#page=21' },
        { label: 'Bucknell Women’s Basketball 2008–09 Media Guide (pp. 99 & 107 — 1974–75 #24 Wormelle 7 G / 1.1 PPG, Captains Game-by-Game & 1975 Letterwinner)', url: 'https://bucknellbison.com/documents/download/2013/8/27/08-09MGWBBInside7.pdf#page=16' },
        { label: 'The Boston Globe — Nacios–Wormelle Wedding (July 23, 1978, p. 49)', url: 'https://www.newspapers.com/image/437033898/' },
        { label: 'The Sunday Times (Scranton) — Mr. & Mrs. Edward Paul Nacios (July 23, 1978, p. C-2)', url: 'https://www.newspapers.com/image/531175607/' },
        { label: 'Fred Phillips Wormelle Obituary (Chapman Funeral, Mar. 2010)', url: 'https://www.chapmanfuneral.com/' },
        { label: 'Hall Families of New England (johnlisle.com)', url: 'https://www.johnlisle.com/' }
      ]
    },
    {
      id: 'edward-nacios',
      chartNotes: 'Verified by July 23, 1978 wedding reports (Scranton Sunday Times & Boston Globe naming Lehigh ’71 EE degree & Digital Equipment Corp.) and family obituaries (1993, 2008, 2010). Unresolved public non-vital identity leads (cited only; no living scans copied): (1) Lehigh University Epitome yearbooks list "E. Nacios" in Thornburg (1968 p. 239), "Ed Nacios" in Thornburg (#12 on 1969 p. 246; #21 on 1970 p. 250), "E. Nacios" in IEEE (1970 n330, no office), and senior "Edward P. Nacios" (1970 p. 149 — no hometown, major, or family link on page), matched by the 102nd Lehigh University Commencement Exercises program (Sunday, June 7, 1970, printed p. 15 / PDF p. 17 of 52, 31st entry under Bachelor of Science in Electrical Engineering candidates: "EDWARD PAUL NACIOS" — aligns full middle name, EE major, and class with the 1971 Lehigh Alumni Directory academic entry "Nacios Edward P, BS 70" [n239], but lists degree candidates only without confirming attendance, conferral, family link, authorship, or Apple employment, and still differs by one year from 1978 press "’71"); curriculum context in the 1969–70 Lehigh University Catalog (Vol. 43, No. 1, Mar. 1969, pp. 68–69 & 131; names no student, enrollment/submission/survival unknown) documents EE 100 summer industry written reports (due Nov. 1 for non-co-op students), EE 111 fall proseminar oral/written reports, and EE 151–152 senior laboratory projects; (2) Apple Computer’s So Far: The First Ten Years of a Vision (Feb. 1987, text by Rob Price, p. 143 / n153) includes an exact-name entry "Edward P. Nacios" on its acknowledgment roll of former and current employees as of Jan. 1, 1987 — gives no position, dates of service, location, or college, and supplies no confirmed link to the Lehigh alumnus or this family.',
      nextLookups: [
        'Check the 1971 Lehigh commencement program and May–June 1970/1971 Brown and White issues (to resolve BS ’70 vs. 1978 press ’71), Lehigh archival records for EE 111 (fall 1969 proseminar), EE 100 (Nov. 1 summer industry report), or EE 151–152 senior laboratory projects (catalog names no student), and public trade/conference rosters before linking the 1987 Apple So Far exact-name roll entry.'
      ],
      name: 'Edward P. Nacios',
      nicknames: ['Ed'],
      dates: 'b. Sept. 12, 1948',
      birthYear: 1948,
      birthPlace: 'Scranton, PA',
      branch: 'nacios',
      generation: 1,
      status: 'verified',
      tagline: 'Scranton-born Lehigh EE graduate; married Gail Wormelle June 24, 1978',
      summary: 'Edward Paul Nacios, born September 12, 1948 in Scranton, Pennsylvania, son of William A. Nacios and Julia "Jule L." (Sakosky) Nacios; brother of William P. Nacios. Earned a BS in electrical engineering from Lehigh University (1971) and worked for Digital Equipment Corp. in Washington, DC. Married Gail Wormelle on June 24, 1978 at Bucknell University; resided in Silver Spring, MD, Wayne, PA, and Chapel Hill, NC.',
      tidbits: [
        {
          title: 'Scranton and Chapel Hill references',
          text: 'Independently confirmed in his July 23, 1978 wedding reports, his parents’ 1993 and 2008 Scranton Times-Tribune obituaries, and his brother-in-law Phil Wormelle’s March 2010 Falmouth obituary.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/edward-nacios-1978-scranton-wedding.jpg',
          thumb: 'sources/thumbs/edward-nacios-1978-scranton-wedding.jpg',
          title: 'Mr. & Mrs. Edward Paul Nacios Wedding — July 23, 1978 Sunday Times (Scranton)',
          year: 1978,
          type: 'newspaper',
          citation: 'The Sunday Times / The Times-Tribune (Scranton, PA), July 23, 1978, p. 26 / C-2 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/531175607/',
          notes: 'Couple wedding portrait and report confirming June 24, 1978 ceremony at Bucknell University, Lehigh ’71 EE degree, Digital Equipment Corp., and best man William P. Nacios.',
          transcript: TR['edward-nacios-1978-scranton-wedding.jpg']
        },
        {
          file: 'sources/gail-wormelle-1978-globe-wedding.jpg',
          thumb: 'sources/thumbs/gail-wormelle-1978-globe-wedding.jpg',
          title: 'Gail Wormelle & Edward Paul Nacios Wedding — July 23, 1978 Boston Globe',
          year: 1978,
          type: 'newspaper',
          citation: 'The Boston Globe, Sunday, July 23, 1978, p. 49 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/437033898/',
          notes: 'Boston Globe wedding announcement naming parents William A. Nacios (Scranton) and Frederick W. Wormelle Jr. (Falmouth).',
          transcript: TR['gail-wormelle-1978-globe-wedding.jpg']
        }
      ],
      sources: [
        { label: 'Lehigh Epitome 1968 (p. 239) — Thornburg Group Listing "E. Nacios" Lead (Archive.org)', url: 'https://archive.org/details/epitomeyearbook192lehi/page/n242/mode/1up' },
        { label: 'Lehigh University Catalog 1969–70 (Vol. 43, No. 1, Mar. 1969, pp. 68–69, 131) — Electrical Engineering Report Courses Context (No Student Named; Archive.org)', url: 'https://archive.org/details/lehighcoursecata1969/page/n132/mode/1up' },
        { label: 'Lehigh Epitome 1969 (p. 246) — Thornburg Group Key #12 "Ed Nacios" Lead (Archive.org)', url: 'https://archive.org/details/epitomeyearbook193lehi/page/n249/mode/1up' },
        { label: 'Lehigh Epitome 1970 (p. 149) — Senior Entry "Edward P. Nacios" Lead (Archive.org)', url: 'https://archive.org/details/epitomeyearbook194lehi/page/n152/mode/1up' },
        { label: 'Lehigh Epitome 1970 (p. 250) — Thornburg Group Key #21 "Ed Nacios" Lead (Archive.org)', url: 'https://archive.org/details/epitomeyearbook194lehi/page/n253/mode/1up' },
        { label: 'Lehigh Epitome 1970 (n330) — IEEE Student Roster "E. Nacios" Lead (Archive.org)', url: 'https://archive.org/details/epitomeyearbook194lehi/page/n330/mode/1up' },
        { label: 'Lehigh University 102nd Commencement Program (June 7, 1970, p. 15 / PDF p. 17) — B.S. Electrical Engineering Candidate "Edward Paul Nacios" Lead (Lehigh Preserve)', url: 'https://preserve.lehigh.edu/_flysystem/fedora/2023-12/digitalcollectionsuniversity-history_9055.pdf#page=17' },
        { label: 'Lehigh Alumni Directory 1971 (n239) — Academic Entry "Nacios Edward P, BS 70" Lead (Archive.org)', url: 'https://archive.org/details/lehigh-alumni-directory-1971/page/n239/mode/1up' },
        { label: 'The Sunday Times (Scranton) — Mr. & Mrs. Edward Paul Nacios (July 23, 1978, p. C-2)', url: 'https://www.newspapers.com/image/531175607/' },
        { label: 'The Boston Globe — Nacios–Wormelle Wedding (July 23, 1978, p. 49)', url: 'https://www.newspapers.com/image/437033898/' },
        { label: 'Apple Computer, So Far (Feb. 1987, p. 143 / n153) — Unresolved Name Lead "Edward P. Nacios" on Employee Roll (Archive.org)', url: 'https://archive.org/details/apple-so-far-the-first-ten-years-of-a-vision-ph/page/n153/mode/1up' },
        { label: 'Jule L. Nacios Obituary (The Times-Tribune, Mar. 17, 2008, p. B8)', url: 'https://www.newspapers.com/image/521020905/' },
        { label: 'Fred Phillips Wormelle Obituary (Chapman Funeral, Mar. 2010)', url: 'https://www.chapmanfuneral.com/' }
      ]
    },

    // --- Gen 2 (Pink: Wormelle & Phillips) ---
    {
      id: 'frederick-wormelle-jr',
      nextLookups: [
        "Obtain the 1916 Brockton birth return, 1939 Massachusetts marriage entry, 1950 Falmouth street list / town assessors (1950 census ED 1-37/1-43 Scranton Ave. scan yielded no persuasive household), and Fred C. Phillips’s Norfolk County probate file to confirm middle-name usage (William vs. Walter) and estate distribution.",
        "Check Falmouth Marine Railway, Inc. 1940 articles / corporate annual returns (MA state ID 041299555), the signed June 1, 1942 Corps of Engineers lease / vouchers / Maj. R. R. Arnold May 18, 1942 memo (CMH Pub 10-4 p. 364 n. 21), Falmouth Historical Society’s original dated Marine Railway photo print, Falmouth Water Dept. Scranton Ave. main/sprinkler records (1989 Spritsail p. 21), Nov. 19, 1943 Falmouth Enterprise clipping (Woods Hole item 12-14), Feb. 1947 stenographer notes, JFK Library Senate files (1957–59), and Falmouth School Committee 1965 files.",
        "Check Knox County (ME) Registry of Deeds (searchiqs.com/mekno Land Data: grantees Wormelle 1969–71 / grantor Kenneth J. McLeod for a Cushing conveyance), Knox County Superior Court docket (Sept. 1, 1971 complaint, July 10, 1972 hearing, Dec. 13, 1972 notice) before linking Maine’s Wormelle v. George (325 A.2d 4, Sept. 9, 1974) or 1971–75 Cushing nonresident tax rolls to this Falmouth couple, and NARA Kansas City RG 241 Patent Case Files (NAID 302050) for Serial No. 155,853 (inventor oath on Patent 2,639,502) and Serial Nos. 243,393–243,394 (executor papers)."
      ],
      chartNotes: 'Verified by signed Oct. 16, 1940 Falmouth WWII draft card ("Frederick William Wormelle Jr.", Apr. 16, 1916 Brockton, Falmouth Marine Railways, wife Beatrice Hall Wormelle), 40+ Falmouth Town Report entries (1941–1968, incl. Feb. 13, 1947 Inner Harbor LCT Susanna Marie resolution & Mar. 15, 1966 Precinct III re-election alongside Beatrice & son Fred Phillips Wormelle), U.S. Patent 2,639,502 (Official Gazette Vol. 670 No. 4, May 26, 1953, p. 979, Combined Can Opener and Handle, filed Apr. 14, 1950, Serial 155,853; confirmed in 1953 Annual Index pp. 789 & 1078 — distinct from Robert L. Wormell above on p. 789), U.S. Patent 3,133,363 (Aug. 4, 1964 Certificate of Correction Warmelle → Wormelle; May 19, 1964 Official Gazette Vol. 802 No. 3 p. 653 prints Warmelle on 3,133,363 vs. Wormelle on 3,133,364 directly below while List of Patentees p. xx & 1964 Annual Index p. 714 index Wormelle for both — executor credit does not prove drafting or signing), 1963 Boston Globe feature, and Dec. 22, 1999 Patriot Ledger obituary. Cited-only leads: U.S. Army CMH history (1988, p. 364 & n. 21, dating the Corps of Engineers maintenance lease of Falmouth Marine Railway to June 1, 1942; no original lease or named lessor), 1943 Water Dept. p. 166 & Nov. 19, 1943 Woods Hole clipping index (spouses unnamed), 1946 alarm box p. 122, Turkington’s 1989 (3[2], pp. 21–23, hearsay power-plant shelter story & Scranton Ave. sprinkler main) & 1995 (9[1], p. 10) Spritsail recollections, Miner’s 2011 Spritsail p. 4 undated Falmouth Historical Society yard view (no family identified), 2020 Donald Fish oral history (generation uncertain), undated Digital Commonwealth Shipmate/Flying Bridge postcards, and unlinked Maine leads — Maine Supreme Judicial Court Wormelle v. George (325 A.2d 4–6, Sept. 9, 1974: "Frederick W. and Beatrice H. Wormelle" vs. Warren F. & Barbara R. George over Knox County restrictive covenants from common grantor Kenneth J. McLeod, dismissed under Rule 54[b] and remanded) alongside Cushing, ME Municipal Officers’ Annual Reports (absent 1970 p. 32 between Woodcock & Wyeth; Non-Resident Taxpayers Real: 1971 p. 36 "Frederick W. and Beatrice H." 151.77 [plus p. 6 Incidentals credit/receipt "F. W. Wormelle 12.00" without purpose or Jr.], 1972 p. 36 "Frederick W. & Beatrice H." 151.77, 1973 p. 35 & 1974 p. 36 "Frederick & Beatrice" 155.88 [1974 p. 34 lists Kenneth J. McLeod 257.11 without linking parcels], 1975 p. 45 "Fredrick [sic] & Beatrice H." 165.19 — note Cushing prints Warren M. [Jr.] & Barbara J. George on pp. 32/32/31/40, conflicting with court caption Warren F. & Barbara R. George; zero Falmouth address, Jr., parcel ID, or payment proof — Knox deeds & trial file required before linkage).',
      name: 'Frederick Walter Wormelle Jr.',
      nicknames: ['Frederick William Wormelle Jr.'],
      dates: 'Apr. 16, 1916 – Dec. 20, 1999',
      birthYear: 1916,
      deathYear: 1999,
      birthPlace: 'Brockton, MA',
      deathPlace: 'Falmouth, MA',
      branch: 'wormelle',
      generation: 2,
      status: 'verified',
      tagline: 'Cape Cod marine & restaurant entrepreneur; owner of Falmouth Marine Railway & Flying Bridge',
      summary: 'Born April 16, 1916 in Brockton, Massachusetts (Brockton HS Class of 1934; signed his Oct. 16, 1940 Falmouth draft card as "Frederick William Wormelle Jr."); died December 20, 1999 at Royal Megansett Nursing Home in Falmouth, age 83. Married Beatrice Hall Phillips in 1939, moved to Falmouth, and purchased Hoyt’s Boatyard (renamed Falmouth Marine Railway, Inc.), later building The Flying Bridge Restaurant on Falmouth Harbor in 1958 and serving as president of the American Boat Builders and Repairers Association.',
      tidbits: [
        {
          title: 'Falmouth Marine Railway & Flying Bridge Restaurant (1939–1982)',
          text: 'Profiled in the April 14, 1963 Boston Globe and his Dec. 22, 1999 Patriot Ledger obituary: bought Hoyt’s Boatyard in 1939, built The Flying Bridge Restaurant in 1958, and sold the two businesses in 1981 and 1982. Founding member of the Falmouth Yacht Club and past master of Marine Lodge AF&AM.',
          confidence: 'verified'
        },
        {
          title: '27 Years of Falmouth Civic Service (1941–1969 Town Reports)',
          text: 'Over forty Falmouth Town Report entries (1941–1968) trace his civic career: rezoning petitions for Falmouth Marine Railways & Scranton Ave. waterfront parcels (1941 Art. 31 no action; 1942 Art. 44 & 1951 Arts. 97–98 unanimous; 1963 Art. 62 indefinitely postponed), Fire Dept. thanks for his all-day/night June 8, 1941 harbor boat search (later suspected a hoax), 1946 Art. 66 fire alarm extension (followed by ~1,000-ft Scranton Ave. loop & box installation near Marine Railways on pp. 121–122, unnamed), presenting and reading aloud the unanimous Feb. 13, 1947 Inner Harbor resolution seeking termination of LCT Susanna Marie operations (p. 26; no drafter, autograph, or enforcement proved), seven Precinct III Town Meeting terms with wife Beatrice (1942–1966, extending through 1969 via the Mar. 15, 1966 election [index p. 13 prints Mar. 7] where Frederick W. Jr. won 726 votes, Beatrice H. 711, and son Fred Phillips Wormelle 656 as a separate entry), Finance Committee Vice-Chairman (elected Dec. 11, 1947; 1947–49 reports), 1950 School Committee run (634 votes, unelected), Wharves & Harbor/Beach Committees (1951–54), and Waterways Committee (1955–67, reorganized under 1958 Art. 28; 1957–59 reports note Eel River/dredging requests via Sen. John F. Kennedy). In March 1968 Town Meeting extended a formal vote of thanks upon his retirement (committee reports are collective; exact secretary years vary across 1966–67 rosters).',
          confidence: 'verified'
        },
        {
          title: 'WWII Army Lease (June 1, 1942), Spritsail Recollections & 1974 Maine Lead (Cited Only)',
          text: 'U.S. Army Center of Military History’s The Corps of Engineers: Troops and Equipment (Coll, Keith & Rosenthal, 1988, p. 364 & n. 21; no original lease or lessor named) dates the Corps of Engineers maintenance lease of Falmouth Marine Railway to June 1, 1942, aligning with Falmouth’s 1943 Water Department report (p. 166; spouses unnamed) noting late-1943 termination of Army operations and an unchecked Woods Hole Historical Collection register entry for a Nov. 19, 1943 Falmouth Enterprise clipping ("Army Gives Back Wormelle Boatyard," Item 12-14). Secondary local recollections and undated views add context without primary ledgers: Frederick T. Turkington’s Summer 1989 Spritsail article (3[2], pp. 21–23) notes Wormelle’s Scranton Ave. home north of the former electric plant (recording his hearsay recollection about shacks warmed by its exhaust line and a later garage-sprinkler water-main upgrade; p. 22 states Falmouth Marine Railways acquired the plant site); Turkington’s 1995 Spritsail (9[1], p. 10) names Fred and Beatrice (attributing wartime yard bookkeeping to Beatrice and ketch Kingfisher to Fred C. Phillips); T. Richardson Miner Jr.’s 2011 Spritsail (25[1], p. 4) reproduces an undated Falmouth Historical Society elevated view of the yard (no family named); Donald Fish’s Jan. 17, 2020 oral history (Falmouth Library item 375, generation uncertain) recalls the 1944 boatyard/Flying Bridge site; and two undated Digital Commonwealth CC BY-NC-ND postcards (Anita Gunning 0377 & 0382) depict the Shipmate/Flying Bridge. Unlinked legal lead: Maine Supreme Judicial Court Wormelle v. George (325 A.2d 4–6, Sept. 9, 1974; Harvard scan corrects Justia OCR to "Frederick W. and Beatrice H. Wormelle" vs. Warren F. & Barbara R. George over Knox County restrictive covenants from common grantor Kenneth J. McLeod, appeal dismissed procedurally under Rule 54[b] and remanded) prints no "Jr.", residence, or kinship — Knox County deeds & Superior Court filings are required before linkage or attribution.',
          confidence: 'strong-lead'
        },
        {
          title: '1956 Fluoridation Statement & 1965 Letter to Oceanographer Dr. Mary Sears',
          text: 'Appointed Chairman of Falmouth’s 1956 Fluoridation Study Committee alongside Woods Hole scientists Bostwick H. Ketchum and Andrew G. Szent-Gyorgyi (plus Dr. E. P. Tripp Jr., Francis Tobin, and Malcolm E. Macdonald), Wormelle submitted the town tap-water sample to Werby Laboratories (0.07 ppm fluoride). On a 3–3 split committee, his individually signed statement (1956 Town Report p. 142) opposed adoption until residents’ "right of choice" was protected while joining a unanimous call for a 1957 voter referendum (historical opinion only). In the 1965 report (p. 124), a printed Waterways Committee letter under his sole officer credit (Secretary) asked Woods Hole oceanographer Dr. Mary Sears (School Committee) to consider releasing the old Woods Hole school property for recreational boating (undated; no manuscript signature or recorded conveyance).',
          confidence: 'verified'
        },
        {
          title: 'Great-Grandnephew of Boston Yacht Builder George Lawley',
          text: 'His 1999 Patriot Ledger obituary explicitly identifies him as "great-grandnephew of George Lawley of the Lawley Shipyard in Boston" — matching the Nova Scotia–Boston shipbuilding kinship of his grandmother Elizabeth R. Lawley.',
          confidence: 'verified'
        },
        {
          title: 'U.S. Patents & 1964 Executor of Fred C. Phillips’s Will',
          text: 'Named inventor ("Frederick W. Wormelle, Jr., Falmouth, Mass.") on U.S. Patent 2,639,502 (Combined Can Opener and Handle, filed Apr. 14, 1950, Serial No. 155,853, granted May 26, 1953; published in the Official Gazette Vol. 670 No. 4 p. 979 with side-elevation drawing & sole claim and indexed in the 1953 Annual Index pp. 789 & 1078, distinct from Robert L. Wormell above him on p. 789). Also named co-executor of father-in-law Fred C. Phillips’s will alongside Robert B. Snow and Robert C. Howard on posthumous U.S. Patents 3,133,363 and 3,133,364 (May 19, 1964, Official Gazette Vol. 802 No. 3 p. 653 & p. xx), where an official August 4, 1964 USPTO Certificate of Correction amended the printed surname "Warmelle" on 3,133,363 to "Wormelle" (matching 3,133,364 directly below on p. 653; executor status does not imply inventorship or personal drafting).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/frederick-wormelle-jr-1940-wwii-draft.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-jr-1940-wwii-draft.jpg',
          title: 'Frederick William Wormelle Jr. — Oct. 16, 1940 WWII Draft Card (Falmouth, MA)',
          year: 1940,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 — Falmouth Local Board #66, Barnstable County, MA (NARA / Fold3)',
          sourceUrl: 'https://www.fold3.com/file/688821345',
          notes: 'Signed registration recording Apr. 16, 1916 Brockton birth, Scranton Ave. Falmouth residence, Falmouth Marine Railways employment, and wife Mrs. Beatrice Hall Wormelle.',
          transcript: TR['frederick-wormelle-jr-1940-wwii-draft.jpg']
        },
        {
          file: 'sources/frederick-wormelle-jr-1941-falmouth-marine-petition.pdf',
          title: 'Falmouth Marine Railways Zoning Petition (Art. 31) — 1941 Falmouth Town Report (p. 58)',
          year: 1941,
          type: 'vital',
          citation: 'Annual Report of the Town of Falmouth, MA (1941), p. 58, Article 31 (Archive.org)',
          sourceUrl: 'https://archive.org/download/falmouth-town-report-1941/Falmouth%20Town%20Report%201941_text.pdf#page=59',
          notes: 'Named joint petitioner ("F. W. Wormelle, Jr., and others") seeking light industrial zoning on Scranton Ave. & Falmouth Inner Harbor (no action in 1941; revised Art. 44 passed unanimously in 1942).',
          transcript: TR['frederick-wormelle-jr-1941-falmouth-marine-petition.pdf']
        },
        {
          file: 'sources/frederick-wormelle-jr-1941-falmouth-harbor-search.pdf',
          title: 'Fire Dept. Thanks for June 8 Harbor Boat Search — 1941 Falmouth Town Report (pp. 302–303)',
          year: 1941,
          type: 'vital',
          citation: 'Annual Report of the Town of Falmouth, MA (1941), pp. 302–303 (Archive.org)',
          sourceUrl: 'https://archive.org/download/falmouth-town-report-1941/Falmouth%20Town%20Report%201941_text.pdf#page=303',
          notes: 'Falmouth Fire Dept. expresses special gratitude to F. W. Wormelle Jr. for searching Falmouth Harbor with his boat and equipment all day and into the night (incident later suspected a hoax).',
          transcript: TR['frederick-wormelle-jr-1941-falmouth-harbor-search.pdf']
        },
        {
          file: 'sources/wormelle-1942-falmouth-precinct-iii.pdf',
          title: 'Precinct III Town Meeting Roster & Returns (with Beatrice) — 1942 Falmouth Town Report (pp. 7, 36)',
          year: 1942,
          type: 'vital',
          citation: 'Annual Report of the Town of Falmouth, MA (1942), pp. 7 & 36 (Archive.org)',
          sourceUrl: 'https://archive.org/download/falmouth-town-report-1942/Falmouth%20Town%20Report%201942_text.pdf#page=8',
          notes: 'Records election of both Beatrice H. Wormelle (222 votes) and Fred’ick W. Wormelle Jr. (marked elected; tally faint) to three-year Precinct III Town Meeting terms expiring 1945.',
          transcript: TR['wormelle-1942-falmouth-precinct-iii.pdf']
        },
        {
          file: 'sources/frederick-wormelle-jr-1947-falmouth-harbor-resolution.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-jr-1947-falmouth-harbor-resolution.jpg',
          title: 'Falmouth Inner Harbor Resolution (LCT Susanna Marie) — Feb. 13, 1947 Town Report (p. 26)',
          year: 1947,
          type: 'vital',
          citation: 'Annual Report of the Town of Falmouth, MA (1947), Thursday Evening Session, Feb. 13, 1947, p. 26 (Archive.org)',
          sourceUrl: 'https://archive.org/details/falmouth-town-report-1947/page/n26/mode/1up',
          notes: 'Records Frederick Wormelle Jr. presenting and reading aloud a unanimously adopted resolution seeking termination of LCT Susanna Marie operations in Falmouth Inner Harbor (no drafter, autograph, or enforcement proved).',
          transcript: TR['frederick-wormelle-jr-1947-falmouth-harbor-resolution.jpg']
        },
        {
          file: 'sources/frederick-wormelle-jr-1947-falmouth-finance-committee.pdf',
          title: 'Report of the Finance Committee (Elected Vice-Chairman) — 1947 Falmouth Town Report (pp. 340–342)',
          year: 1947,
          type: 'vital',
          citation: 'Annual Report of the Town of Falmouth, MA (1947), pp. 340–342, dated Jan. 20, 1948 (Archive.org)',
          sourceUrl: 'https://archive.org/download/falmouth-town-report-1947/Falmouth%20Town%20Report%201947_text.pdf#page=341',
          notes: 'Records Dec. 11, 1947 election of Fred W. Wormelle Jr. as Finance Committee Vice-Chairman alongside Chairman James M. Pafford (collective report).',
          transcript: TR['frederick-wormelle-jr-1947-falmouth-finance-committee.pdf']
        },
        {
          file: 'sources/frederick-wormelle-jr-1953-gazette-2639502.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-jr-1953-gazette-2639502.jpg',
          title: 'U.S. Patent 2,639,502 — Combined Can Opener and Handle (May 26, 1953 Official Gazette, p. 979)',
          year: 1953,
          type: 'vital',
          citation: 'Official Gazette of the United States Patent Office, Vol. 670, No. 4 (May 26, 1953), p. 979 (Archive.org leaf n599)',
          sourceUrl: 'https://archive.org/download/officialgazette670unit/page/n599.jpg',
          notes: 'Single-entry U.S. government Gazette publication for Patent 2,639,502 naming Frederick W. Wormelle, Jr., Falmouth, Mass., with elevation drawing and sole claim (filed Apr. 14, 1950, Serial No. 155,853; no manuscript autograph).',
          transcript: TR['frederick-wormelle-jr-1953-gazette-2639502.jpg']
        },
        {
          file: 'sources/frederick-wormelle-jr-1956-falmouth-fluoridation-statement.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-jr-1956-falmouth-fluoridation-statement.jpg',
          title: 'Individual Written Statement, Fluoridation Study Committee — 1956 Falmouth Town Report (p. 142)',
          year: 1956,
          type: 'vital',
          citation: 'Annual Report of the Town of Falmouth, MA (1956), p. 142 / Archive.org leaf n143',
          sourceUrl: 'https://archive.org/details/ars-1956-12-31/page/n143/mode/1up',
          notes: 'Individually attributed first-person paragraph by Chairman F. W. Wormelle Jr. on a 3–3 split committee (with Bostwick Ketchum & Andrew Szent-Gyorgyi), urging a voter referendum.',
          transcript: TR['frederick-wormelle-jr-1956-falmouth-fluoridation-statement.jpg']
        },
        {
          file: 'sources/frederick-wormelle-jr-1965-falmouth-mary-sears-letter.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-jr-1965-falmouth-mary-sears-letter.jpg',
          title: 'Waterways Committee Letter to Dr. Mary Sears (Woods Hole School Site) — 1965 Falmouth Town Report (p. 124)',
          year: 1965,
          type: 'vital',
          citation: 'Annual Report of the Town of Falmouth, MA (1965; bound 1963–65), p. 124 / Archive.org leaf n911',
          sourceUrl: 'https://archive.org/details/falmouthtownrepo1963town/page/n911/mode/1up',
          notes: 'Printed Waterways Committee letter over the sole name of F. W. Wormelle Jr., Secretary, asking Woods Hole oceanographer Dr. Mary Sears (School Committee) to consider releasing the Woods Hole school site for boating facilities.',
          transcript: TR['frederick-wormelle-jr-1965-falmouth-mary-sears-letter.jpg']
        },
        {
          file: 'sources/frederick-wormelle-jr-1966-falmouth-precinct3.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-jr-1966-falmouth-precinct3.jpg',
          title: 'Precinct III Town Meeting Election (Frederick W. Jr., Beatrice H. & Fred Phillips) — Mar. 15, 1966 Falmouth Report (p. 95)',
          year: 1966,
          type: 'vital',
          citation: 'Annual Report of the Town of Falmouth, MA (1966), Annual Town Election Mar. 15, 1966, p. 95 / Archive.org leaf n102',
          sourceUrl: 'https://archive.org/details/falmouthtownrepo1966town/page/n102/mode/1up',
          notes: 'Records Precinct III election of Frederick W. Wormelle Jr. (726 votes), Beatrice H. Wormelle (711), and separate Fred Phillips Wormelle (656), terms through 1969 (note p. 13 Mar. 7 index vs. Mar. 15 election date).',
          transcript: TR['frederick-wormelle-jr-1966-falmouth-precinct3.jpg']
        },
        {
          file: 'sources/frederick-phillips-1964-patent-us3133363.pdf',
          title: 'U.S. Patent 3,133,363 & Aug. 4, 1964 Certificate of Correction (Warmelle → Wormelle)',
          year: 1964,
          type: 'vital',
          citation: 'United States Patent Office, Patent No. 3,133,363 (May 19, 1964) & Certificate of Correction (Aug. 4, 1964)',
          sourceUrl: 'https://patentimages.storage.googleapis.com/4f/0b/b9/bcdd209a9b9843/US3133363.pdf',
          notes: 'Names Frederick W. Wormelle Jr. (Falmouth), Robert B. Snow, and Robert C. Howard as executors of Fred C. Phillips’s will; page 3 corrects printed "Warmelle" to "Wormelle."',
          transcript: TR['frederick-phillips-1964-patent-us3133363.pdf']
        },
        {
          file: 'sources/frederick-wormelle-jr-1963-globe-boating.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-jr-1963-globe-boating.jpg',
          title: 'Falmouth Marine Railways & Flying Bridge Feature — Apr. 14, 1963 Boston Globe',
          year: 1963,
          type: 'newspaper',
          citation: 'The Boston Globe, Sunday, April 14, 1963, p. 69 / Boating p. 70 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/428555205/',
          notes: 'Profiles Fred Wormelle as president of the American Boat Builders & Repairers Assn. (25 yrs running Falmouth Marine Railways) and wife Bea’s nautical decorating of The Flying Bridge Restaurant.',
          transcript: TR['frederick-wormelle-jr-1963-globe-boating.jpg']
        },
        {
          file: 'sources/frederick-wormelle-jr-1999-patriotledger-obit.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-jr-1999-patriotledger-obit.jpg',
          title: 'Frederick W. Wormelle Obituary — Dec. 22, 1999 Patriot Ledger',
          year: 1999,
          type: 'newspaper',
          citation: 'The Patriot Ledger (Quincy, MA), Wednesday, December 22, 1999, p. 37 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/1346653543/',
          notes: 'Records his Dec. 20, 1999 death in Falmouth at age 83, 1939 marriage to Beatrice H. Phillips, Falmouth Marine Railway & Flying Bridge history, George Lawley kinship, and four surviving children.',
          transcript: TR['frederick-wormelle-jr-1999-patriotledger-obit.jpg']
        }
      ],
      sources: [
        { label: '1940 WWII Draft Card — Frederick William Wormelle Jr. (Falmouth, Fold3)', url: 'https://www.fold3.com/file/688821345' },
        { label: 'Falmouth Town Report 1941, p. 58 — Marine Railways Art. 31 Petition (Archive.org)', url: 'https://archive.org/download/falmouth-town-report-1941/Falmouth%20Town%20Report%201941_text.pdf#page=59' },
        { label: 'Falmouth Town Report 1941, pp. 302–303 — Fire Dept. Harbor Search Thanks (Archive.org)', url: 'https://archive.org/download/falmouth-town-report-1941/Falmouth%20Town%20Report%201941_text.pdf#page=303' },
        { label: 'Falmouth Town Report 1942, pp. 7 & 36 — Precinct III Town Meeting Roster (Archive.org)', url: 'https://archive.org/download/falmouth-town-report-1942/Falmouth%20Town%20Report%201942_text.pdf#page=8' },
        { label: 'Falmouth Town Report 1942, pp. 22–23 — Marine Railways Art. 44 Rezoning (Archive.org)', url: 'https://archive.org/download/falmouth-town-report-1942/Falmouth%20Town%20Report%201942_text.pdf#page=23' },
        { label: 'U.S. Army Center of Military History, Corps of Engineers: Troops & Equipment (1988, p. 364, Lead) — June 1, 1942 Falmouth Marine Railway Lease (Archive.org)', url: 'https://archive.org/download/CMHPub10-4/CMHPub10-4.pdf#page=383' },
        { label: 'Falmouth Town Report 1943, p. 166 (Lead) — Water Dept. Note on Army Closing at Marine Railway (Archive.org)', url: 'https://archive.org/details/falmouth-town-report-1943/page/n166/mode/1up' },
        { label: 'Woods Hole Historical Collection WWII Register (p. 10, Item 12-14) — Index to Nov. 19, 1943 Clipping', url: 'https://woodsholemuseum.org/oldpages/archive/WorldWarII.pdf#page=10' },
        { label: 'Falmouth Town Report 1946, pp. 121–122 (Lead) — Scranton Ave. Fire Alarm Box Near Marine Railways (Archive.org)', url: 'https://archive.org/details/falmouth-town-report-1946/page/n122/mode/1up' },
        { label: 'Falmouth Town Report 1947, p. 26 — Feb. 13 Inner Harbor LCT Susanna Marie Resolution (Archive.org)', url: 'https://archive.org/details/falmouth-town-report-1947/page/n26/mode/1up' },
        { label: 'Falmouth Town Report 1947, pp. 340–342 — Finance Committee Vice-Chairman (Archive.org)', url: 'https://archive.org/download/falmouth-town-report-1947/Falmouth%20Town%20Report%201947_text.pdf#page=341' },
        { label: 'Falmouth Town Report 1951, pp. 38–39 — Scranton Ave. Arts. 97–98 Petitions (Archive.org)', url: 'https://archive.org/details/ars-1951-12-31-1/page/n38/mode/1up' },
        { label: 'Falmouth Town Report 1956, p. 142 — Fluoridation Study Individual Statement (Archive.org)', url: 'https://archive.org/details/ars-1956-12-31/page/n143/mode/1up' },
        { label: 'Falmouth Town Report 1958, pp. 25–26 — Waterways Committee Art. 28 Reorganization (Archive.org)', url: 'https://archive.org/details/ars-1958-12-31-1/page/n26/mode/1up' },
        { label: 'Falmouth Town Report 1965, p. 124 — Waterways Letter to Dr. Mary Sears (Archive.org)', url: 'https://archive.org/details/falmouthtownrepo1963town/page/n911/mode/1up' },
        { label: 'Falmouth Town Report 1966, p. 95 — Mar. 15 Precinct III Election Returns (Archive.org)', url: 'https://archive.org/details/falmouthtownrepo1966town/page/n102/mode/1up' },
        { label: 'Falmouth Town Report 1968, pp. 21 & 109–110 — Waterways Retirement Vote of Thanks (Archive.org)', url: 'https://archive.org/details/falmouthtownrepo1966town/page/n796/mode/1up' },
        { label: 'Cushing, Maine Municipal Officers’ Annual Report (1971, pp. 6, 32, 36, Unlinked Lead) — Non-Resident Taxpayers Frederick W. & Beatrice H. Wormelle (Archive.org)', url: 'https://archive.org/download/annualcushing1970/annualcushing1970.pdf#page=86' },
        { label: 'Cushing, Maine Municipal Officers’ Annual Report (1972, pp. 32, 36, Unlinked Lead) — Non-Resident Taxpayers Frederick W. & Beatrice H. Wormelle (Archive.org)', url: 'https://archive.org/download/annualcushing1970/annualcushing1970.pdf#page=142' },
        { label: 'Cushing, Maine Municipal Officers’ Annual Report (1973, pp. 31, 35, Unlinked Lead) — Non-Resident Taxpayers Frederick & Beatrice Wormelle (Archive.org)', url: 'https://archive.org/download/annualcushing1970/annualcushing1970.pdf#page=197' },
        { label: 'Cushing, Maine Municipal Officers’ Annual Report (1974, pp. 34, 36, Unlinked Lead) — Non-Resident Taxpayers Frederick & Beatrice Wormelle & Kenneth J. McLeod (Archive.org)', url: 'https://archive.org/download/annualcushing1970/annualcushing1970.pdf#page=246' },
        { label: 'Maine Supreme Judicial Court, Wormelle v. George (325 A.2d 4–6, Sept. 9, 1974, Unlinked Lead — Harvard Case Law)', url: 'https://static.case.law/a2d/325/case-pdfs/0004-01.pdf' },
        { label: 'Cushing, Maine Municipal Officers’ Annual Report (1975, pp. 40, 45, Unlinked Lead) — Non-Resident Taxpayers Fredrick [sic] & Beatrice H. Wormelle (Archive.org)', url: 'https://archive.org/download/annualcushing1970/annualcushing1970.pdf#page=311' },
        { label: 'Frederick T. Turkington, "The More Things Change…," Spritsail 3(2) (Summer 1989), pp. 21–23 (Lead, Woods Hole Museum)', url: 'https://www.woodsholemuseum.org/oldpages/sprtsl/v3n2-Change.pdf#page=4' },
        { label: 'Frederick T. Turkington, "The War Years in Falmouth," Spritsail 9(1) (1995), p. 10 (Lead, Woods Hole Museum)', url: 'https://www.woodsholemuseum.org/oldpages/sprtsl/v9n1-WarFal.pdf#page=9' },
        { label: 'T. Richardson Miner Jr., Spritsail 25(1) (2011), p. 4 (Lead) — Undated Falmouth Historical Society Marine Railway View (Woods Hole Museum)', url: 'https://woodsholemuseum.org/oldpages/sprtsl/v25n1-ImpactWWII.pdf#page=2' },
        { label: 'Donald Fish Oral History (Jan. 17, 2020, Lead) — Wormelle Boatyard & Flying Bridge Site (Falmouth Library)', url: 'https://falmouthpubliclibrary.omeka.net/items/show/375' },
        { label: 'Anita Gunning Postcard 0377 (Undated Lead, CC BY-NC-ND) — Flying Bridge / Shipmate Interior (Digital Commonwealth)', url: 'https://ark.digitalcommonwealth.org/ark:/50959/1257cm849' },
        { label: 'Anita Gunning Postcard 0382 (Undated Lead, CC BY-NC-ND) — Flying Bridge Restaurant Exterior (Digital Commonwealth)', url: 'https://ark.digitalcommonwealth.org/ark:/50959/1257cm99x' },
        { label: 'Official Gazette of the U.S. Patent Office (May 26, 1953, Vol. 670 No. 4, pp. xxxv, xli, 979) — Patent 2,639,502 Combined Can Opener and Handle (Archive.org)', url: 'https://archive.org/download/officialgazette670unit/page/n599.jpg' },
        { label: 'U.S. Patent Office Annual Index of Patents (1953, pp. 789 & 1078, Index) — Frederick W. Wormelle Jr., Falmouth, 2,639,502 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1953unit/page/n792.jpg' },
        { label: 'U.S. Patent 2,639,502 — Combined Can Opener and Handle (USPTO)', url: 'https://patentimages.storage.googleapis.com/42/f8/24/993fa95d76704f/US2639502.pdf' },
        { label: 'Official Gazette of the U.S. Patent Office (May 19, 1964, Vol. 802 No. 3, pp. xx & 653) — Phillips Patents 3,133,363 (Warmelle) & 3,133,364 (Wormelle) Executors (Archive.org)', url: 'https://archive.org/download/officialgazette802unit/page/n837.jpg' },
        { label: 'U.S. Patent 3,133,363 & Certificate of Correction (USPTO, May/Aug. 1964)', url: 'https://patentimages.storage.googleapis.com/4f/0b/b9/bcdd209a9b9843/US3133363.pdf' },
        { label: 'U.S. Patent Office Annual Index of Patents (1964, p. 714) — Joint Posthumous Credit F. W. Wormelle Jr. on 3,133,363 & 3,133,364 (Finding Aid, Archive.org)', url: 'https://archive.org/download/indexofpatentsis1964unit/indexofpatentsis1964unit.pdf#page=718' },
        { label: 'The Boston Globe — "Fiberglass Boom No Problem to Boat Yards" (Apr. 14, 1963, p. 69)', url: 'https://www.newspapers.com/image/428555205/' },
        { label: 'The Patriot Ledger — Frederick W. Wormelle Obituary (Dec. 22, 1999, p. 37)', url: 'https://www.newspapers.com/image/1346653543/' },
        { label: '1920 U.S. Census (Brockton, MA, ED 94, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu725unit/14thcensusofpopu725unit.pdf#page=441' },
        { label: 'Falmouth Town Reports 1957 & 1960 — Waterways Committee (Archive.org)', url: 'https://archive.org/download/ars-1957-12-31/ARS_1957_12_31.pdf#page=11' }
      ]
    },
    {
      id: 'beatrice-phillips',
      nextLookups: [
        "Obtain the 1916 Stoughton birth return, 1939 Massachusetts marriage entry, Stoughton High 1934 Class Gifts script (adviser Mr. Burke), Falmouth Marine Railway, Inc. corporate annual returns / wartime cashbooks (MA state ID 041299555), June 1, 1942 Corps of Engineers lease files, and Falmouth Historical Society’s original dated yard photo.",
        "Check Knox County (ME) Registry of Deeds (searchiqs.com/mekno Land Data: grantees Wormelle 1969–71 / grantor Kenneth J. McLeod for a Cushing conveyance) and Knox County Superior Court docket (Sept. 1, 1971 complaint, July 10, 1972 hearing, Dec. 13, 1972 notice) before linking Maine’s Wormelle v. George (325 A.2d 4, Sept. 9, 1974) or 1971–75 Cushing nonresident tax rolls to Beatrice and Frederick Jr."
      ],
      chartNotes: 'Verified by husband’s Oct. 16, 1940 Falmouth draft card (naming Mrs. Beatrice Hall Wormelle), 1920 Stoughton census, April 21, 1930 Stoughton census (ED 11-124 sheet 22B, 40 Warren Ave.: Beatrice 14 alongside sisters Marjorie 12 & Caroline 9 in parents Fred C. & Ethel P. Phillips’s household), 1934 Stoughton HS Semaphore (incl. pp. 15–16 mock will, p. 31 yellow "Chevvy" table, & p. 39 wordplay — classmates’ humor only, no authorship/car title/real will), 1942–1966 Falmouth Precinct III Town Meeting elections (terms through 1969, incl. Mar. 15, 1966 return p. 95 with 711 votes alongside Frederick W. Jr. 726 & son Fred Phillips Wormelle 656), 1963 Boston Globe feature, and June 16, 1998 Patriot Ledger obituary. Cited-only leads: U.S. Army CMH history (1988, p. 364 & n. 21, June 1, 1942 Falmouth Marine Railway lease — no named lessor), 1943 Water Dept. p. 166 & Nov. 19, 1943 Woods Hole clipping index (spouses unnamed), 1995 Spritsail 9(1) p. 10 Turkington recollection (attributing wartime yard bookkeeping to Beatrice & ketch Kingfisher to father Fred C. Phillips — no primary ledger), 2011 Spritsail 25(1) p. 4 undated Falmouth Historical Society yard view (no family named), 2020 Donald Fish oral history (generation uncertain), undated Digital Commonwealth Shipmate/Flying Bridge postcards, and unlinked Maine leads — Maine Supreme Judicial Court Wormelle v. George (325 A.2d 4–6, Sept. 9, 1974: "Frederick W. and Beatrice H. Wormelle" vs. Warren F. & Barbara R. George over Knox County restrictive covenants from common grantor Kenneth J. McLeod, dismissed under Rule 54[b] and remanded) alongside Cushing, ME Municipal Officers’ Annual Reports (absent 1970 p. 32; Non-Resident Taxpayers Real: 1971 p. 36 "Frederick W. and Beatrice H." 151.77, 1972 p. 36 "Frederick W. & Beatrice H." 151.77, 1973 p. 35 & 1974 p. 36 "Frederick & Beatrice" 155.88 [1974 p. 34 lists Kenneth J. McLeod 257.11 without parcel link], 1975 p. 45 "Fredrick [sic] & Beatrice H." 165.19 — Cushing prints Warren M. [Jr.] & Barbara J. George on pp. 32/32/31/40, conflicting with court caption Warren F. & Barbara R. George; zero Falmouth address, Jr., parcel ID, or payment proof — Knox deeds & trial record required before linkage).',
      name: 'Beatrice Hall Phillips',
      maidenName: 'Phillips',
      nicknames: ['Bea'],
      dates: 'Jan. 8, 1916 – June 14, 1998',
      birthYear: 1916,
      deathYear: 1998,
      birthPlace: 'Stoughton, MA',
      deathPlace: 'Falmouth, MA',
      branch: 'wormelle',
      generation: 2,
      status: 'verified',
      tagline: 'Daughter of golf-spike industrialist Fred C. Phillips; Falmouth matriarch & Flying Bridge decorator',
      summary: 'Born January 8, 1916 in Stoughton, Massachusetts, daughter of Frederick Camille "Fred" Phillips and Ethel Alice Pratt; graduated Stoughton High School (1934, The Semaphore) and House In The Pines in Norton (1936). Married Frederick Walter Wormelle Jr. in 1939, moved to Falmouth to run Falmouth Marine Railways and decorate The Flying Bridge Restaurant, served as past matron of Falmouth Chapter Order of Eastern Star, and died June 14, 1998 at Falmouth Hospital.',
      tidbits: [
        {
          title: 'Stoughton High School Class of 1934 (The Semaphore)',
          text: 'Stoughton High’s June 1934 yearbook The Semaphore records classmates’ affectionate humor about Beatrice: Lillian Gemme’s mock class will (p. 16, dated June 6, 1934) jokes that "‘Bea’ Phillips leaves her incessant giggle to ‘Pat’ O’Brien," the senior table (p. 31) pairs Beatrice Phillips with "That yellow ‘Chevvy’" and mock forecast "The unconcerned wife," and the wordplay column (p. 39) opens with "B. Phil (eyes) instead of B. Phillips" (humor written by classmates — not Bea’s own writing, a real will, or vehicle title).',
          confidence: 'verified'
        },
        {
          title: 'Decorator of Falmouth’s Flying Bridge Restaurant (1963 Globe)',
          text: 'The April 14, 1963 Boston Globe credits "Wormelle’s wife, Bea" with designing the nautical interiors of The Flying Bridge Restaurant and its lounges — incorporating old ship models, swordfish and harpoons, an 1870 hand-carved figurehead, Adm. Farragut’s old gangway board, and a tarnished gargoyle that once adorned Scollay Square’s Old Howard (picked up in a rummage sale).',
          confidence: 'verified'
        },
        {
          title: 'Elected Falmouth Precinct III Town Meeting Member (1942–1969)',
          text: 'Falmouth Annual Town Reports record Beatrice H. Wormelle elected alongside husband Frederick across seven three-year Precinct III Town Meeting terms: 1942 (222 votes), 1945 (150), 1948 (328), 1951 (326), 1954 (316), 1963 (646 votes, outpolling Frederick’s 639), and March 15, 1966 (p. 95: 711 votes alongside Frederick W. Jr.’s 726 and separate entry Fred Phillips Wormelle’s 656, terms expiring 1969; index p. 13 prints March 7). Official returns document election and roster service only (no roll-call votes or personal writings preserved). Note: Frederick T. Turkington’s 1995 Spritsail wartime recollection (p. 10, lead) also attributes several months of wartime Falmouth Marine Railway bookkeeping to Beatrice (no primary cashbook located; Army history p. 364 dates the yard’s Corps of Engineers lease to June 1, 1942 without naming a lessor).',
          confidence: 'verified'
        },
        {
          title: 'Middle Name Preserves Hall Lineage',
          text: 'Beatrice’s middle name "Hall" (confirmed on husband Fred Jr.’s signed Oct. 16, 1940 Falmouth draft card) honors her paternal grandmother Viola L. (Hall) Phillips.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/beatrice-phillips-1934-stoughton-semaphore.pdf',
          title: 'Stoughton High School — The Semaphore (June 1934, pp. 15–16, 31, 39: Bea Phillips)',
          year: 1934,
          type: 'vital',
          citation: 'Stoughton High School, The Semaphore (June 1934), printed pp. 15–16, 31, & 39 / Archive.org PDF pp. 17, 18, 33, 41',
          sourceUrl: 'https://archive.org/download/stoughtonhighsch1934stou/stoughtonhighsch1934stou.pdf#page=18',
          notes: 'Contemporary senior yearbook pages preserving Lillian Gemme’s mock class will ("Bea" Phillips’s giggle), senior table (Beatrice Phillips — yellow "Chevvy"), and p. 39 wordplay (classmates’ humor only; no authorship or car title).',
          transcript: TR['beatrice-phillips-1934-stoughton-semaphore.pdf']
        },
        {
          file: 'sources/frederick-wormelle-jr-1940-wwii-draft.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-jr-1940-wwii-draft.jpg',
          title: 'Frederick William Wormelle Jr. WWII Draft Card (Names Wife Beatrice Hall Wormelle) — 1940',
          year: 1940,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 — Falmouth Local Board #66, Barnstable County, MA (NARA / Fold3)',
          sourceUrl: 'https://www.fold3.com/file/688821345',
          notes: 'Names "Mrs. Beatrice Hall Wormelle (Wife)" residing at Scranton Ave., Falmouth, MA on Oct. 16, 1940.',
          transcript: TR['frederick-wormelle-jr-1940-wwii-draft.jpg']
        },
        {
          file: 'sources/wormelle-1942-falmouth-precinct-iii.pdf',
          title: 'Precinct III Town Meeting Roster & Returns (Beatrice H. Wormelle) — 1942 Falmouth Town Report',
          year: 1942,
          type: 'vital',
          citation: 'Annual Report of the Town of Falmouth, MA (1942), pp. 7 & 36 (Archive.org)',
          sourceUrl: 'https://archive.org/download/falmouth-town-report-1942/Falmouth%20Town%20Report%201942_text.pdf#page=8',
          notes: 'Records election of Beatrice H. Wormelle (222 votes) alongside Frederick W. Wormelle Jr. to Falmouth Precinct III Town Meeting (term expiring 1945).',
          transcript: TR['wormelle-1942-falmouth-precinct-iii.pdf']
        },
        {
          file: 'sources/frederick-wormelle-jr-1963-globe-boating.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-jr-1963-globe-boating.jpg',
          title: 'Falmouth Marine Railways & Flying Bridge Feature (Beatrice "Bea" Wormelle) — Apr. 14, 1963 Boston Globe',
          year: 1963,
          type: 'newspaper',
          citation: 'The Boston Globe, Sunday, April 14, 1963, p. 69 / Boating p. 70 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/428555205/',
          notes: 'Spotlights Beatrice "Bea" Wormelle’s nautical interior design of The Flying Bridge Restaurant and its lounges on Falmouth Harbor.',
          transcript: TR['frederick-wormelle-jr-1963-globe-boating.jpg']
        },
        {
          file: 'sources/beatrice-phillips-1998-patriotledger-obit.jpg',
          thumb: 'sources/thumbs/beatrice-phillips-1998-patriotledger-obit.jpg',
          title: 'Beatrice H. Wormelle Obituary — June 16, 1998 Patriot Ledger',
          year: 1998,
          type: 'newspaper',
          citation: 'The Patriot Ledger (Quincy, MA), Tuesday, June 16, 1998, p. 16 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/1344956600/',
          notes: 'Confirms June 14, 1998 death at Falmouth Hospital (age 82), Stoughton birth, father Fred C. Phillips (F.C. Phillips Inc.), 1939 move to Falmouth, husband of 58 yrs, sister Marjorie P. Snow, and four children.',
          transcript: TR['beatrice-phillips-1998-patriotledger-obit.jpg']
        }
      ],
      sources: [
        { label: '1940 WWII Draft Card — Frederick William Wormelle Jr. (Falmouth, Fold3)', url: 'https://www.fold3.com/file/688821345' },
        { label: 'Falmouth Town Report 1942, pp. 7 & 36 — Precinct III Town Meeting (Beatrice H. Wormelle, Archive.org)', url: 'https://archive.org/download/falmouth-town-report-1942/Falmouth%20Town%20Report%201942_text.pdf#page=8' },
        { label: 'U.S. Army Center of Military History, Corps of Engineers: Troops & Equipment (1988, p. 364, Lead) — June 1, 1942 Falmouth Marine Railway Lease (Archive.org)', url: 'https://archive.org/download/CMHPub10-4/CMHPub10-4.pdf#page=383' },
        { label: 'Falmouth Town Report 1943, p. 166 (Lead) — Water Dept. Note on Army Closing at Marine Railway (Archive.org)', url: 'https://archive.org/details/falmouth-town-report-1943/page/n166/mode/1up' },
        { label: 'Woods Hole Historical Collection WWII Register (p. 10, Item 12-14) — Index to Nov. 19, 1943 Clipping', url: 'https://woodsholemuseum.org/oldpages/archive/WorldWarII.pdf#page=10' },
        { label: 'Falmouth Town Report 1963, pp. 11 & 98 — Precinct III Town Meeting (646 Votes, Archive.org)', url: 'https://archive.org/details/falmouthtownrepo1963town/page/n18/mode/1up' },
        { label: 'Falmouth Town Report 1966, p. 95 — Mar. 15 Precinct III Election (Beatrice H. 711 Votes, Archive.org)', url: 'https://archive.org/details/falmouthtownrepo1966town/page/n102/mode/1up' },
        { label: 'Cushing, Maine Municipal Officers’ Annual Report (1971, pp. 32, 36, Unlinked Lead) — Non-Resident Taxpayers Frederick W. & Beatrice H. Wormelle (Archive.org)', url: 'https://archive.org/download/annualcushing1970/annualcushing1970.pdf#page=86' },
        { label: 'Cushing, Maine Municipal Officers’ Annual Report (1972, pp. 32, 36, Unlinked Lead) — Non-Resident Taxpayers Frederick W. & Beatrice H. Wormelle (Archive.org)', url: 'https://archive.org/download/annualcushing1970/annualcushing1970.pdf#page=142' },
        { label: 'Cushing, Maine Municipal Officers’ Annual Report (1973, pp. 31, 35, Unlinked Lead) — Non-Resident Taxpayers Frederick & Beatrice Wormelle (Archive.org)', url: 'https://archive.org/download/annualcushing1970/annualcushing1970.pdf#page=197' },
        { label: 'Cushing, Maine Municipal Officers’ Annual Report (1974, pp. 34, 36, Unlinked Lead) — Non-Resident Taxpayers Frederick & Beatrice Wormelle & Kenneth J. McLeod (Archive.org)', url: 'https://archive.org/download/annualcushing1970/annualcushing1970.pdf#page=246' },
        { label: 'Maine Supreme Judicial Court, Wormelle v. George (325 A.2d 4–6, Sept. 9, 1974, Unlinked Lead — Harvard Case Law)', url: 'https://static.case.law/a2d/325/case-pdfs/0004-01.pdf' },
        { label: 'Cushing, Maine Municipal Officers’ Annual Report (1975, pp. 40, 45, Unlinked Lead) — Non-Resident Taxpayers Fredrick [sic] & Beatrice H. Wormelle (Archive.org)', url: 'https://archive.org/download/annualcushing1970/annualcushing1970.pdf#page=311' },
        { label: 'Frederick T. Turkington, "The War Years in Falmouth," Spritsail 9(1) (1995), p. 10 (Lead, Woods Hole Museum)', url: 'https://www.woodsholemuseum.org/oldpages/sprtsl/v9n1-WarFal.pdf#page=9' },
        { label: 'T. Richardson Miner Jr., Spritsail 25(1) (2011), p. 4 (Lead) — Undated Falmouth Historical Society Marine Railway View (Woods Hole Museum)', url: 'https://woodsholemuseum.org/oldpages/sprtsl/v25n1-ImpactWWII.pdf#page=2' },
        { label: 'Donald Fish Oral History (Jan. 17, 2020, Lead) — Wormelle Boatyard & Flying Bridge Site (Falmouth Library)', url: 'https://falmouthpubliclibrary.omeka.net/items/show/375' },
        { label: 'Anita Gunning Postcard 0377 (Undated Lead, CC BY-NC-ND) — Flying Bridge / Shipmate Interior (Digital Commonwealth)', url: 'https://ark.digitalcommonwealth.org/ark:/50959/1257cm849' },
        { label: 'Anita Gunning Postcard 0382 (Undated Lead, CC BY-NC-ND) — Flying Bridge Restaurant Exterior (Digital Commonwealth)', url: 'https://ark.digitalcommonwealth.org/ark:/50959/1257cm99x' },
        { label: 'The Patriot Ledger — Beatrice H. Wormelle Obituary (June 16, 1998, p. 16)', url: 'https://www.newspapers.com/image/1344956600/' },
        { label: 'The Boston Globe — "Fiberglass Boom No Problem to Boat Yards" (Apr. 14, 1963, p. 69)', url: 'https://www.newspapers.com/image/428555205/' },
        { label: '1920 U.S. Census (Stoughton, MA, ED 269, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu724unit/14thcensusofpopu724unit.pdf#page=722' },
        { label: '1930 U.S. Census — Fred C. & Ethel P. Phillips with Beatrice (14), Marjorie (12) & Caroline (9), Stoughton, MA (ED 11-124 Sheet 22B, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel935/page/n1097.jpg' },
        { label: 'Stoughton High School, The Semaphore (June 1934, p. 8, Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1934stou/stoughtonhighsch1934stou.pdf#page=8' },
        { label: 'Stoughton High School, The Semaphore (June 1934, pp. 15–16, 31, 39) — Bea Phillips Mock Will & Class Humor (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1934stou/stoughtonhighsch1934stou.pdf#page=18' }
      ]
    },

    // --- Gen 2 (Green: Nacios & Sakosky) ---
    {
      id: 'william-nacios-jr',
      name: 'William Anthony Nacios Jr.',
      dates: 'July 11, 1912 – Dec. 26, 1993',
      birthYear: 1912,
      deathYear: 1993,
      birthPlace: 'Throop, PA',
      deathPlace: 'Scranton, PA',
      branch: 'nacios',
      generation: 2,
      status: 'verified',
      tagline: 'Penn State golf captain (La Vie 1933), first UPenn golf letterman, Dickinson/UPenn Law alum & USF&G manager',
      summary: 'Born July 11, 1912 in Throop, Pennsylvania (PA birth certificate 110847, amended from "Nachic" to "Nacios", parents Wicenty Nacios and Mary Domalofski). Graduated from Penn State (1933 La Vie senior portrait: Arts and Letters, Skull and Bones, International Relations Club, varsity Golf 1–3 and Captain 4), attended Dickinson School of Law (1940 draft card) and UPenn Law (earning UPenn’s first varsity golf letter), and served as USF&G claims/office manager in Dickson City before dying December 26, 1993 in Scranton.',
      tidbits: [
        {
          title: '1912 PA Birth Certificate 110847: July 11, 1912 & Mother Mary Domalofski',
          text: 'Pennsylvania birth certificate 110847 (Throop reg. 103, filed July 12, 1912 by Dr. Willard H. Peck) proves his exact July 11, 1912 birth, shows contemporaneous handwritten corrections from "William Nachic" / "Wm Nachic" to "William Nacios" / "Wicenty Nacios," and records mother’s maiden name as "Mary Domalofski" (3rd child, 3 living).',
          confidence: 'verified'
        },
        {
          title: 'Penn State 1933 La Vie Portrait, Golf Captaincy Trail (1932–34) & Feb. 1934 B.A. Degree',
          text: 'Penn State’s 1933 La Vie (p. 126) preserves his studio portrait (Arts and Letters, Skull and Bones, International Relations Club, Golf 1–3, Captain 4). Contemporary Pennsylvania press clarifies the timeline: elected spring 1933 golf captain on June 10, 1932 (Scranton Times-Tribune, p. 29), he withdrew during his second semester due to illness and returned in September 1933 without having served that spring (Harrisburg Telegraph, Sept. 18, 1933, p. 15; compare the May 7, 1934 Lancaster Intelligencer Journal, p. 8, retrospectively naming H. Lloyd Beyer Jr. to fill the post of "1933 leader" Bill Nacios). Scranton’s Tribune (Feb. 3, 1934, p. 5) records his midyear Penn State Bachelor of Arts degree (110 Bellman St., Throop; an M.S. entry below pertains to a different graduate). His Dec. 27, 1993 obituary also notes he was the first UPenn varsity golf letterman.',
          confidence: 'verified'
        },
        {
          title: 'Penn State Collegian Trail (1931–1935): Par 70s, One-Under 69 at Colgate, Two Titles & 1935/36 Leads',
          text: 'Twenty-five Penn State Collegian issues trace his varsity golf and academic path: spring 1931 eastern trip selection (May 1, p. 3; Swarthmore 5–1 sole singles loss & Army 3–3 foursome win with Freddy Brand on May 5, p. 3 — distinct from May 17, 1932 Army; Colgate preview May 19, p. 3; May 26, p. 3 Colgate extra-hole putt with 25-yard vs. 25-foot print conflict; prospective Olympia Chicago entry June 2, p. 3); first All-College title beating Chick Musser 3 & 1 (Oct. 30, 1931, p. 6; trophy presentation unverified); spring 1932 junior breakout as defending College champion (Apr. 15, p. 4), lost Johnny Farrell #6 mashie ad ("Bill Nacios, 210 Frear Hall", Apr. 19, p. 4), #2 Pitt selection (Apr. 29, p. 3), par 70 medalist & doubles win with Brand in 6–0 Pitt sweep (May 3, p. 3), Swarthmore 6–0 singles & 3 & 2 best-ball win (May 10, p. 3; Musser shot the 70), Storm King amateur-record-tying par 70 vs. Army (May 17, p. 4), Bernard H. Rosenzweig ’34 preview citing his two par 70s (May 20, p. 4; photo depicts Brand), and closing Cornell singles win plus one-under 69 at Colgate in a 4–2 team loss (May 24, p. 3, missed by OCR; individual result vs. Fletcher unstated); National Intercollegiate Golf Championship at Hot Springs, Va. (Cascades course), where contemporary AP dispatches correct the Collegian’s later Sept. 15, 1932 (p. 4) "quarter-final" / "Sydney" misstatement — pairing Penn State’s lone 32-man qualifier Bill Nacios against Yale’s Sidney Noyes (150 qualifying card, not Nacios’s; Dixon Evening Telegraph, June 29, p. 6, "COLLEGGE MATCH ON"), reporting Noyes’s first-round 1-up victory over "Bill Nacosi" of Penn State via a 15-foot putt on the 18th green before beating Michigan’s Eddie Dayton on the 19th (Dillon Graham AP, Escanaba Daily Press, June 30, p. 10), and confirming Ohio State’s Robert Kepler was Noyes’s actual June 30 quarterfinal opponent (Escanaba Daily Press, July 1, p. 15); second All-College title 6 & 4 over J. Richmond Ritenour (Nov. 1, 1932, p. 3); Skull and Bones listing ("William A. Nacios ’34", Dec. 16, 1932, p. 3); Bellefonte General Hospital convalescence & vacant spring 1933 captaincy after surgery (Jan. 13, Apr. 21, May 9, 1933); fall 1933 return as All-College qualifying medalist with 72 (Oct. 2, p. 3), Oct. 9 quarterfinal pairing ("William A. Nacios ’34" vs. Robert Siegler ’37, p. 3 — omits Walsh), and Oct. 20 semifinal 1-up loss to Mason Walsh ’37 (p. 3, printed "Thursday Evening, October 20" though Friday; bracket kept uninterpolated); Jan. 25, 1934 tentative Mid-Year Registrar’s list in Arts & Letters (p. 1); and Oct. 11, 1935 graduate-student column (p. 3; "eleven course records" hearsay). Unverified secondary leads: Williamsport Country Club’s retrospective Past Champions roll lists "1935: WM. A. Nacios" (individual Invitational; no hometown, college, opponent, or scorecard — needs contemporary 1935 Williamsport press), and Albert R. Jarrett’s History of the State College Water System (2021, pp. 19 & 80) cites a 1936 Penn State M.S. thesis on acquiring privately owned water systems by "W. A. Nacios" (original thesis and degree confirmation still needed).',
          confidence: 'verified'
        },
        {
          title: 'Throop HS Class Photo (1929), Dickinson Law (1942), USF&G & 1958 Watson St. Quiet Title',
          text: 'The June 12, 1929 Scranton Republican (p. 24, photo by Prestwood) lists both future spouses ("William Nacios" and "Jule Sakosky") in the prospective Throop High School graduating class. After reporting Dickinson School of Law on his 1940 draft card (while the 1940 census overstated his age as 29), Scranton’s Tribune (June 1, 1942, p. 9) listed him in Dickinson Law’s graduating class (prospective notice). On July 11, 1958 (Scranton Times-Tribune, p. 17), "William Nacios and Jule Nacios, his wife" published notice of Lackawanna Common Pleas Action to Quiet Title (No. 610, Sept. Term 1958, attorney William T. Malone) for north-side Watson Street Lot 28, Block 27 (Keystone Land Co. Lot 28, Block 14) in Scranton Ward 22 — matching the 1258 Watson St. residence in 1960/1993 obituaries. Both obituaries also document his career with USF&G in Dickson City and the PA State Welfare Office.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/william-nacios-jr-1912-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/william-nacios-jr-1912-pa-birth-cert.jpg',
          title: 'William Nacios Jr. — July 11, 1912 Pennsylvania Certificate of Birth (File 110847)',
          year: 1912,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County, File No. 110847 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04309',
          notes: 'Primary birth return verifying July 11, 1912 in Throop, handwritten surname corrections Nachic → Nacios / Wicenty Nacios, and mother’s maiden name Mary Domalofski.',
          transcript: TR['william-nacios-jr-1912-pa-birth-cert.jpg']
        },
        {
          file: 'sources/william-nacios-jr-1932-collegian-pitt-par70.pdf',
          title: 'Bill Nacios Shoots Par 70 Medalist Round vs. Pitt (6–0) — May 3, 1932 Penn State Collegian',
          year: 1932,
          type: 'newspaper',
          citation: 'The Penn State Collegian (State College, PA), Tuesday, May 3, 1932, Edition 1, p. 3 (PA Newspaper Archive)',
          sourceUrl: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-05-03/ed-1/seq-3/',
          notes: 'Contemporary report of Bill Nacios shooting a low par 70 over Bernacky and pairing with Capt. Freddy Brand to win first doubles in Penn State’s 6–0 sweep of Pitt.',
          transcript: TR['william-nacios-jr-1932-collegian-pitt-par70.pdf']
        },
        {
          file: 'sources/william-nacios-jr-1932-collegian-colgate-69.pdf',
          title: 'Nacios Closes Season With One-Under 69 at Colgate & Cornell Win — May 24, 1932 Penn State Collegian',
          year: 1932,
          type: 'newspaper',
          citation: 'The Penn State Collegian (State College, PA), Tuesday, May 24, 1932, Edition 1, p. 3 (PA Newspaper Archive)',
          sourceUrl: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-05-24/ed-1/seq-3/',
          notes: 'Contemporary report (missed by surname OCR) crediting Nacios with a Cornell singles win and a one-under-par 69 at Colgate in Penn State’s 4–2 finale loss (individual match result vs. Fletcher unstated).',
          transcript: TR['william-nacios-jr-1932-collegian-colgate-69.pdf']
        },
        {
          file: 'sources/william-nacios-jr-1932-collegian-golf-title.jpg',
          thumb: 'sources/thumbs/william-nacios-jr-1932-collegian-golf-title.jpg',
          title: 'Nacios ’33 Wins Second All-College Golf Title (6 & 4 Over Ritenour) — Nov. 1, 1932 Penn State Collegian',
          year: 1932,
          type: 'newspaper',
          citation: 'The Penn State Collegian (State College, PA), Tuesday, November 1, 1932, p. 3 (PA Newspaper Archive)',
          sourceUrl: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-11-01/ed-1/seq-3/',
          notes: 'Contemporary student newspaper report of William A. Nacios ’33 winning his second All-College golf title 6 & 4 over J. Richmond Ritenour after defeating H. Lloyd Beyer Jr.',
          transcript: TR['william-nacios-jr-1932-collegian-golf-title.jpg']
        },
        {
          file: 'sources/william-nacios-jr-1933-pennstate-portrait.jpg',
          thumb: 'sources/thumbs/william-nacios-jr-1933-pennstate-portrait.jpg',
          title: 'William A. Nacios Senior Portrait (Golf Captain) — 1933 Penn State La Vie',
          year: 1933,
          type: 'photo',
          citation: 'La Vie 1933 (The Pennsylvania State College), p. 126 (Penn State University Libraries Digital Collections)',
          sourceUrl: 'https://digital.libraries.psu.edu/iiif/2/lavie:51651/full/full/0/default.jpg',
          notes: 'Senior studio portrait from Penn State’s 1933 La Vie confirming Throop hometown, Arts and Letters, Skull and Bones, International Relations Club, and varsity Golf Captain (4).',
          transcript: TR['william-nacios-jr-1933-pennstate-portrait.jpg']
        },
        {
          file: 'sources/william-nacios-jr-1933-collegian-walsh-semifinal.pdf',
          title: 'William A. Nacios ’34 All-College Semifinal vs. Mason Walsh — Oct. 20, 1933 Penn State Collegian',
          year: 1933,
          type: 'newspaper',
          citation: 'The Penn State Collegian (State College, PA), Edition 1, Oct. 20, 1933, p. 3 (PA Newspaper Archive)',
          sourceUrl: 'https://panewsarchive.psu.edu/lccn/sn85054903/1933-10-20/ed-1/seq-3/',
          notes: 'Contemporary match report explicitly naming "William A. Nacios ’34" in his 1-up semifinal loss to Mason Walsh ’37 (masthead prints "Thursday Evening, October 20" though Friday; match date unstated).',
          transcript: TR['william-nacios-jr-1933-collegian-walsh-semifinal.pdf']
        },
        {
          file: 'sources/william-nacios-jr-1934-collegian-graduation.jpg',
          thumb: 'sources/thumbs/william-nacios-jr-1934-collegian-graduation.jpg',
          title: 'Mid-Year Graduation Registrar’s List (Arts & Letters) — Jan. 25, 1934 Penn State Collegian',
          year: 1934,
          type: 'newspaper',
          citation: 'The Penn State Collegian (State College, PA), Thursday, January 25, 1934, Vol. 30, No. 35, p. 1 (PA Newspaper Archive)',
          sourceUrl: 'https://panewsarchive.psu.edu/lccn/sn85054903/1934-01-25/ed-1/seq-1/',
          notes: 'Tentative mid-year Registrar’s graduation list naming William A. Nacios in the Arts and Letters curriculum (separate from Commerce and Finance).',
          transcript: TR['william-nacios-jr-1934-collegian-graduation.jpg']
        },
        {
          file: 'sources/william-nacios-jr-1993-scranton-obit.jpg',
          thumb: 'sources/thumbs/william-nacios-jr-1993-scranton-obit.jpg',
          title: 'William A. Nacios Obituary (with Portrait) — Dec. 27, 1993 Scranton Times',
          year: 1993,
          type: 'newspaper',
          citation: 'The Scranton Times / The Times-Tribune (Scranton, PA), Dec. 27, 1993, p. 8 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/531094903/',
          notes: 'Portrait obituary recording Dec. 26, 1993 death at Mercy Hospital, near-60-year marriage to Jule L. Sakosky, Penn State/Dickinson/UPenn Law degrees, Penn State & UPenn golf milestones, and sons William P. & Edward P.',
          transcript: TR['william-nacios-jr-1993-scranton-obit.jpg']
        },
        {
          file: 'sources/william-nacios-sr-1960-pa-death-cert.jpg',
          thumb: 'sources/thumbs/william-nacios-sr-1960-pa-death-cert.jpg',
          title: 'William Nacios Sr. — Feb. 20, 1960 Pennsylvania Certificate of Death',
          year: 1960,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Scranton, Lackawanna County (Feb. 20, 1960)',
          notes: 'Records death on Feb. 20, 1960 in Scranton, PA (1258 Watson St.), occupation retired mineworker, and burial at St. Anthony’s Cemetery, Dickson City.',
          transcript: TR['william-nacios-sr-1960-pa-death-cert.jpg']
        },
        {
          file: 'sources/william-nacios-jr-1940-wwii-draft.jpg',
          thumb: 'sources/thumbs/william-nacios-jr-1940-wwii-draft.jpg',
          title: 'William Anthony Nacios Jr. — 1940 WWII Draft Card (Dickinson School of Law)',
          year: 1940,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 — Pennsylvania (NARA / Ancestry)',
          notes: 'The signed card gives the middle name Anthony, July 11, 1912 in Throop and Dickinson School of Law in Carlisle.',
          transcript: TR['william-nacios-jr-1940-wwii-draft.jpg']
        },
        {
          file: 'sources/william-nacios-sr-1960-scranton-obit.jpg',
          thumb: 'sources/thumbs/william-nacios-sr-1960-scranton-obit.jpg',
          title: 'William Nacios Sr. — Feb. 21, 1960 Scrantonian Tribune Obituary',
          year: 1960,
          type: 'newspaper',
          citation: 'The Scrantonian Tribune (Scranton, PA), Feb. 21, 1960, p. 19 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/529356087/?article=411f247e-26fb-4a97-b8d7-a021d5c3cbf5',
          notes: 'Identifies son William Nacios Jr. at 1258 Watson St., Scranton as a Superintendent of the United States Fidelity & Guaranty Co. (USF&G).',
          transcript: TR['william-nacios-sr-1960-scranton-obit.jpg']
        },
        {
          file: 'sources/william-nacios-1930-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1930-census.jpg',
          title: 'William & Mary Nacios with Son William Jr. Marked "AB" (110 Bellman St., Throop) — Apr. 9, 1930 U.S. Census',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 35-202, Sheet 11A, lines 33–35, 110 Bellman St. (NARA T626 roll 2055, frame n783)',
          sourceUrl: 'https://archive.org/download/fifteenthcensus00reel2055/page/n783.jpg',
          notes: 'Enumerates 17-year-old William Nacios Jr. at 110 Bellman St., Throop marked "AB" at far right of col. 5 (absent household member per 1930 Instructions §58) with school/college attendance marked Yes (institution unnamed).',
          transcript: TR['william-nacios-1930-census.jpg']
        },
        {
          file: 'sources/william-nacios-1940-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1940-census.jpg',
          title: 'William Nacios Sr., William Jr. & Julia — 1940 U.S. Census (Throop, PA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA T627)',
          notes: 'Documents William Nacios Jr. and wife Julia residing alongside widowed father William Nacios Sr. in Throop, PA.',
          transcript: TR['william-nacios-1940-census.jpg']
        }
      ],
      chartNotes: 'Exact July 11, 1912 Throop birth, parents Wicenty Nacios & Mary Domalofski, and Penn State golf captaincy verified by PA Birth Cert 110847 (street entered "Belmont" without house number), April 9, 1930 Throop census (ED 35-202 sh. 11A, T626 r2055 n783, 110 Bellman St.: age 17, single, marked "AB" at far right of col. 5 for absent household member under 1930 Enumerator Instructions pp. 10–13 §§56, 58, 68, attended school/college since Sept. 1, 1929 — institution unnamed, bridging 1929 Throop HS & 1931 Penn State), 1933 La Vie yearbook, 1940 draft card, and 1993 obituary (1940 census overstated age as 29). Unresolved 1920 Bellman St. lead: Jan. 16, 1920 Throop census (ED 204 sheet 4A, lines 16–18; indexed on 1920 PA Soundex N220, M1584 r462 pp. 1676–1677, surname resembling "Nachuz", house number marked N.R./X between 110 & 108) reads head & son as "W…centi…" (Wicentin/Wiecentin vs. clear "William" on line 9 — do NOT silently transcribe line 16 as William!), head 42 Na, wife "Hannah" 44 (Al on Soundex vs. overwritten cell on schedule conflicting with 1920 enumerator instructions p. 29 §130), and son age 8 PA (vs. age 7 from July 11, 1912). Sanborn & Census-rule test (cited-only leads; name no residents): May 1912 Throop Sanborn Sheet 3 (Block 11; Sheet 1 explicitly warns 1912 numbers are arbitrary) aligns arbitrary 104 with 104 / 110 Bellman on 1925 Throop Sanborn Sheet 73 (Block 12; showing one frame dwelling D with NO separate rear dwelling, plus St. Anthony’s Polish R.C. Church in Block 5 & 143/158 Brick near Wilson School in Block 9), and 1920 Census Instructions pp. 24–25 (§§93, 97–99) prescribe "front number + rear" for unnumbered rear houses vs. "X" for unnumbered nonfarm houses — so X offers NO affirmative evidence for "110 rear" and the 1920 entry remains unresolved.',
      nextLookups: [
        "Obtain Lackawanna County marriage license & return for William A. Nacios Jr. and Julia Sakosky using PHMC film guide pp. 6–8 (1937–57: Nacios roll 13127 / Sakosky roll 13126; 1915–36: 13123 / 13125; check 1937–40 first against 1940 census).",
        "Check Penn State Libraries print/microfilm theses for the cited 1936 M.S. thesis on acquiring privately owned water systems by 'W. A. Nacios' (Jarrett 2021 pp. 19, 80), 1935 Williamsport Sun sports coverage & player entry card to verify the retrospective '1935: WM. A. Nacios' Williamsport Invitational listing, Intercollegiate Golf Association pairing sheet & signed Cascades qualifying cards (Hot Springs, June 27–29, 1932, including 'Nacosi'), and 1939–40 Lackawanna County Board of Assistance public annual reports/staff rosters (matching 1940 census 'Visitor' / Public Assistance; keep client files out of scope).",
        "Inspect Lackawanna County Common Pleas Docket No. 610, Sept. Term 1958 (William & Jule Nacios Action to Quiet Title, Watson St.; pre-1996 archivist search) for original signed complaint and disposition, plus Penn State / Dickinson Law Review student notes & commencement programs."
      ],
      sources: [
        { label: 'Pennsylvania Certificate of Birth 110847 — William Nacios (July 11, 1912, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04309' },
        { label: 'Throop Sanborn Fire Insurance Map (May 1912, Sheet 3, Lead) — Arbitrary Bellman St. Block 11 & Polish Church (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/17017/' },
        { label: '1920 U.S. Census Lead — Bellman St., Throop ED 204 Sheet 4A ("W…centi…" & Hannah, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu1581unit/14thcensusofpopu1581unit.pdf#page=804' },
        { label: '1920 U.S. Census Instructions to Enumerators (pp. 24–25, §§93, 97–99, Lead) — Unnumbered "X" vs. Rear-House Numbering Rule (Census Bureau)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1920instructions.pdf#page=13' },
        { label: '1920 PA Soundex N220 Lead (M1584 Roll 462, pp. 1676–1677) — "Nachuz", Bellman St., Throop (Archive.org)', url: 'https://archive.org/download/soundex1920pa462/soundex1920pa462.pdf#page=1676' },
        { label: 'Throop Sanborn Fire Insurance Map (1925, Sheet 73, Lead) — 104/110 Bellman (Single Dwelling), 143/158 Brick, St. Anthony’s & Wilson School (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/29338/' },
        { label: 'The Scranton Republican — Throop High School Graduating Class Photo (June 12, 1929, p. 24)', url: 'https://www.newspapers.com/image/529192585/' },
        { label: '1930 U.S. Census — William & Mary Nacios with Son William Jr. Marked "AB", 110 Bellman St., Throop (ED 35-202 Sh. 11A, NARA T626 r2055 n783)', url: 'https://archive.org/download/fifteenthcensus00reel2055/page/n783.jpg' },
        { label: '1930 U.S. Census Instructions to Enumerators (pp. 10–13 & 30–31, §§56, 58, 68, 178–181, Lead) — "AB" Absentee, Student & Citizenship Rules (Census Bureau)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1930instructions.pdf#page=11' },
        { label: 'Penn State Collegian — Eastern Trip Lineup vs. Swarthmore & Army (May 1, 1931, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1931-05-01/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Swarthmore 5–1 & Army 3–3 Tie Results (May 5, 1931, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1931-05-05/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Colgate Match Expected Lineup (May 19, 1931, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1931-05-19/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Colgate Match (25-yd vs. 25-ft Putt, May 26, 1931, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1931-05-26/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Prospective Chicago Olympia Golf Entry (June 2, 1931, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1931-06-02/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Nacios Downs Musser 3 & 1 for Links Title (Oct. 30, 1931, p. 6)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1931-10-30/ed-1/seq-6/' },
        { label: 'Penn State Collegian — Junior & Defending College Champion Preview (Apr. 15, 1932, p. 4)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-04-15/ed-1/seq-4/' },
        { label: 'Penn State Collegian — Lost Johnny Farrell #6 Mashie, 210 Frear Hall (Apr. 19, 1932, p. 4)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-04-19/ed-1/seq-4/' },
        { label: 'Penn State Collegian — No. 2 Selection for Pitt Opener (Apr. 29, 1932, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-04-29/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Par 70 Medalist & Doubles Win vs. Pitt 6–0 (May 3, 1932, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-05-03/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Swarthmore 6–0 Singles & Best-Ball Win (May 10, 1932, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-05-10/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Storm King Par-70 Record Tie vs. Army (May 17, 1932, p. 4)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-05-17/ed-1/seq-4/' },
        { label: 'Penn State Collegian — Rosenzweig Preview Citing Two Par 70s (May 20, 1932, p. 4)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-05-20/ed-1/seq-4/' },
        { label: 'Penn State Collegian — One-Under 69 at Colgate & Cornell Win (May 24, 1932, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-05-24/ed-1/seq-3/' },
        { label: 'Scranton Times-Tribune — "Nacios Named Golf Captain of Penn State College Team" (June 10, 1932, p. 29)', url: 'https://www.newspapers.com/image/532238784/' },
        { label: 'Dixon Evening Telegraph (June 29, 1932, p. 6, AP) — "COLLEGGE MATCH ON": Hot Springs Match-Play Pairing Bill Nacios vs. Sidney Noyes (Archive.org)', url: 'https://archive.org/details/dixon-evening-telegraph-1932-06-29/page/n5/mode/1up' },
        { label: 'The Escanaba Daily Press (June 30, 1932, p. 10, Dillon Graham AP) — Noyes Defeats "Bill Nacosi" of Penn State 1-Up on 18th in First Round (Archive.org)', url: 'https://archive.org/details/escanaba-daily-press-1932-06-30/page/n9/mode/1up' },
        { label: 'The Escanaba Daily Press (July 1, 1932, p. 15, AP Lead) — Noyes Beats Ohio State’s Robert Kepler in Quarterfinals (Corrects Collegian Round, Archive.org)', url: 'https://archive.org/details/escanaba-daily-press-1932-07-01/page/n14/mode/1up' },
        { label: 'Penn State Collegian — Hot Springs National Quarterfinals vs. Sydney Noyes (Sept. 15, 1932, p. 4)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-09-15/ed-1/seq-4/' },
        { label: 'Penn State Collegian — Second All-College Golf Title 6 & 4 Over Ritenour (Nov. 1, 1932, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-11-01/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Skull and Bones Upperclass Society List (Dec. 16, 1932, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1932-12-16/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Bellefonte Hospital Convalescence (Jan. 13, 1933, p. 1)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1933-01-13/ed-1/seq-1/' },
        { label: 'Penn State Collegian — Vacant Spring Golf Captaincy After Surgery (Apr. 21, 1933, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1933-04-21/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Dick Ritenour Acting Captain vs. Lafayette (May 9, 1933, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1933-05-09/ed-1/seq-3/' },
        { label: 'Penn State La Vie 1933, p. 126 — William A. Nacios Portrait (PSU Digital Collections)', url: 'https://digital.libraries.psu.edu/iiif/2/lavie:51651/full/full/0/default.jpg' },
        { label: 'Harrisburg Telegraph — "Penn State Golf Captain Returns" (Sept. 18, 1933, p. 15)', url: 'https://www.newspapers.com/image/41550986/' },
        { label: 'Penn State Collegian — All-College Qualifying Medalist 72 (Oct. 2, 1933, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1933-10-02/ed-1/seq-3/' },
        { label: 'Penn State Collegian — All-College Quarterfinal Pairing vs. Siegler (Oct. 9, 1933, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1933-10-09/ed-1/seq-3/' },
        { label: 'Penn State Collegian — All-College Semifinal Loss 1-Up to Mason Walsh (Oct. 20, 1933, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1933-10-20/ed-1/seq-3/' },
        { label: 'Penn State Collegian — Mid-Year Graduation Registrar’s List, Arts & Letters (Jan. 25, 1934, p. 1)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1934-01-25/ed-1/seq-1/' },
        { label: 'The Tribune (Scranton) — Midyear Penn State B.A. Degree (Feb. 3, 1934, p. 5)', url: 'https://www.newspapers.com/image/49481004/' },
        { label: 'Lancaster Intelligencer Journal — "Beyer Named Captain" (May 7, 1934, p. 8)', url: 'https://www.newspapers.com/image/557500498/' },
        { label: 'Williamsport Country Club — 1935 Invitational Past Champions Lead ("WM. A. Nacios", Retrospective Roll)', url: 'https://wcc1909.com/Default.aspx?p=dynamicmodule&pageid=100&ssid=100129&vnf=1' },
        { label: 'Penn State Collegian — Graduate Student Column (Oct. 11, 1935, p. 3)', url: 'https://panewsarchive.psu.edu/lccn/sn85054903/1935-10-11/ed-1/seq-3/' },
        { label: 'Albert R. Jarrett, History of the State College Water System (2021, pp. 19 & 80) — 1936 M.S. Thesis Lead', url: 'https://www.scbwa.org/sites/default/files/pages/history_of_state_college_water_system.pdf#page=19' },
        { label: 'PHMC Lackawanna County Marriage License Film Guide (pp. 6–8) — Rolls 13123/13125/13126/13127', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/Lackawanna.pdf#page=6' },
        { label: 'The Tribune (Scranton) — Dickinson Law School Graduating Class (June 1, 1942, p. 9)', url: 'https://www.newspapers.com/image/530098515/' },
        { label: 'Scranton Times-Tribune — Action to Quiet Title, Watson St. (July 11, 1958, p. 17)', url: 'https://www.newspapers.com/image/534191861/' },
        { label: 'The Scranton Times — William A. Nacios Obituary (Dec. 27, 1993, p. 8)', url: 'https://www.newspapers.com/image/531094903/' },
        { label: 'The Scrantonian Tribune — William Nacios Sr. Obituary (Feb. 21, 1960, p. 19)', url: 'https://www.newspapers.com/image/529356087/?article=411f247e-26fb-4a97-b8d7-a021d5c3cbf5' },
        { label: 'The Scranton Times — William Nacios Sr. Obituary (Feb. 22, 1960, p. 18)', url: 'https://www.newspapers.com/image/534216314/' },
        { label: 'The Times-Tribune — Jule L. Nacios Obituary (Mar. 17, 2008, p. B8)', url: 'https://www.newspapers.com/image/521020905/' }
      ]
    },
    {
      id: 'julia-sakosky',
      name: 'Julia "Jule L." Sakosky',
      maidenName: 'Sakosky',
      nicknames: ['Jule', 'Juel', 'Julianne'],
      dates: 'June 30, 1912 – Mar. 16, 2008',
      birthYear: 1912,
      deathYear: 2008,
      birthPlace: 'Throop, PA',
      deathPlace: 'Philadelphia, PA',
      branch: 'nacios',
      generation: 2,
      status: 'verified',
      tagline: 'PA Commonwealth bookkeeper; 1912 PA birth cert 110859 verifies June 30, 1912 Throop birth',
      summary: 'Born June 30, 1912 on Brick Street in Throop, Lackawanna County, Pennsylvania (PA birth certificate 110859 as "Julley Sukosky", daughter of Mike Sukosky and Treassey Pendel). Enumerated in 1920 at 158 Brick St. (age 7) and 1930 in the Barron household before marrying William A. Nacios Jr. Retired bookkeeper for the Commonwealth of Pennsylvania; died March 16, 2008 at Sacred Heart Manor, Philadelphia.',
      tidbits: [
        {
          title: '1912 PA Birth Certificate 110859 Resolves June 30 vs. June 23 Date',
          text: 'Pennsylvania birth certificate 110859 (Throop reg. 106, midwife Mrs. Margaret Hamilton) proves her exact birth on June 30, 1912 to Mike Sukosky (41, miner) and Treassey Pendel (30) on Brick Street — correcting the chart’s June 23 copy-paste from her mother Theresa’s birthday. Note: the 1912 return lists both parents’ birthplace as Russia, conflicting with Austria/Austria-Hungary on 1914–1955 family records, and the 1940 census overstated her age as 29.',
          confidence: 'verified'
        },
        {
          title: 'Sister Link & 1920 Throop Household Independently Confirmed',
          text: 'The 1920 Throop census (158 Brick St., ED 204 sheet 9A) lists Julia (age 7) directly above sister Mary (age 5) in Mike and Theresa Sukoskey’s household — corroborated by Mary (Sakosky) Visotski’s April 8, 2007 Philadelphia Inquirer notice naming surviving sister "Jule Nacios."',
          confidence: 'verified'
        },
        {
          title: 'Throop HS Class (1929), St. Anthony’s Mothers Club (1956) & Watson St. Quiet Title (1958)',
          text: 'The June 12, 1929 Scranton Republican (p. 24, photo by Prestwood) lists "Jule Sakosky" alongside future husband "William Nacios" in the prospective Throop High School graduating class. Later Scranton press records "Mrs. Jule Nacios" chairing the St. Anthony’s Church Mothers Club bake sale in Throop (Oct. 20, 1956, p. 3) and joining husband William as co-plaintiff ("William Nacios and Jule Nacios, his wife") in Lackawanna Common Pleas Action to Quiet Title No. 610, Sept. Term 1958 (July 11, 1958, p. 17) covering north-side Watson Street Lot 28, Block 27 in Scranton Ward 22.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/julia-sakosky-1912-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/julia-sakosky-1912-pa-birth-cert.jpg',
          title: 'Julley Sukosky [Julia Sakosky] — June 30, 1912 Pennsylvania Birth Cert (File 110859)',
          year: 1912,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County, File No. 110859 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04329',
          notes: 'Primary birth return proving June 30, 1912 birth on Brick Street, Throop, parents Mike Sukosky and Treassey Pendel (4th child, 4 living).',
          transcript: TR['julia-sakosky-1912-pa-birth-cert.jpg']
        },
        {
          file: 'sources/michael-sakosky-1920-census.jpg',
          thumb: 'sources/thumbs/michael-sakosky-1920-census.jpg',
          title: 'Mike & Theresa Sukoskey with Julia (7) & Mary (5) — 1920 U.S. Census (Throop, PA)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 204, Sheet 9A, 158 Brick St. (NARA T625 roll 1581)',
          sourceUrl: 'https://archive.org/download/14thcensusofpopu1581unit/page/n813.jpg',
          notes: 'Enumerates 7-year-old Julia alongside parents Mike & Theresa and six siblings at 158 Brick St., Throop.',
          transcript: TR['michael-sakosky-1920-census.jpg']
        },
        {
          file: 'sources/julia-sakosky-2008-scranton-obit.jpg',
          thumb: 'sources/thumbs/julia-sakosky-2008-scranton-obit.jpg',
          title: 'Jule L. Nacios Obituary — Mar. 17, 2008 Times-Tribune (Scranton)',
          year: 2008,
          type: 'newspaper',
          citation: 'The Times-Tribune (Scranton, PA), Monday, March 17, 2008, p. B8 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/521020905/',
          notes: 'Records Mar. 16, 2008 death at Sacred Heart Manor (Philadelphia), widow of William A. Nacios (d. Dec. 26, 1993), PA Commonwealth bookkeeper career, sons William P. & Edward P., and St. John the Baptist Cemetery burial.',
          transcript: TR['julia-sakosky-2008-scranton-obit.jpg']
        },
        {
          file: 'sources/william-nacios-jr-1940-wwii-draft.jpg',
          thumb: 'sources/thumbs/william-nacios-jr-1940-wwii-draft.jpg',
          title: 'William Anthony Nacios Jr. — 1940 WWII Draft Card (Dickinson School of Law)',
          year: 1940,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards for Young Men, 1940–1947 — Pennsylvania (NARA / Ancestry)',
          notes: 'The signed card gives the middle name Anthony, July 11, 1912 in Throop and Dickinson School of Law in Carlisle.',
          transcript: TR['william-nacios-jr-1940-wwii-draft.jpg']
        },
        {
          file: 'sources/william-nacios-1940-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1940-census.jpg',
          title: 'William Nacios Sr., William Jr. & Julia — 1940 U.S. Census (Throop, PA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA T627)',
          notes: 'Enumerates Julia (File Clerk, PA Dept. of Public Assistance) alongside husband William Anthony Nacios Jr. and father-in-law William Nacios Sr. in Throop, PA.',
          transcript: TR['william-nacios-1940-census.jpg']
        }
      ],
      chartNotes: 'Exact June 30, 1912 birth and Sakosky/Pendel parentage verified by PA Birth Cert 110859 and 1920 Throop census (resolving chart June 23 typo and 1940 census age 29 discrepancy; 1912 birth gives parents’ birthplace as Russia vs. Austria-Hungary later). Contextual leads (cited only; name no employer or individual): (1) 1930 Census occupation/industry coding for Throop ED 35-202 Sheet 4B line 70 (158 Brick St.: Stenographer, apparent "Washer Co office", coded 71 28) aligns with U.S. Census Bureau 1930 Classified Index of Occupations (pp. 7–8, 26, 33: 71 Stenographers and typists; 28 Other iron and steel and machinery factories, covering both Washing machines and Bolts, nuts, washers, and rivets) and Alphabetical Index of Occupations (Part 05, p. 279: Washer company, factory, or works & Washing machine factory = industry 28 vs. Washboard company = 68; laborer code 78 does not apply to Julia’s 71) — corroborating the "Washer Co office" reading without identifying a specific firm or product; (2) 1925 Throop Sanborn Map Sheet 73 (Block 9, Penn State Maps) maps 143 / 158 Brick St. directly across from Block 8 near Wilson School (names no residents and proves no title/occupancy/membership); (3) NEPGS digital inventory lists St. John the Baptist (THRO Baptisms 1906–25, Marriages 1906–82, Deaths 1906–76) and St. Anthony (THRO 1910–73) — check both for Julia’s 1912 baptism and late-1930s marriage.',
      nextLookups: [
        "Obtain Lackawanna County marriage license & return for William A. Nacios Jr. and Julia Sakosky using PHMC film guide pp. 6–8 (1937–57: Nacios roll 13127 / Sakosky roll 13126; 1915–36: 13123 / 13125; verify reciprocal entry & inspect application/duplicate return), and check NEPGS St. John the Baptist (THRO Bapt. 1906–25, Marr. 1906–82) & St. Anthony (THRO 1910–73) registers.",
        "Check 1929–31 Scranton/Throop business directories & payrolls (washer/washing-machine/hardware/machinery firms under Julia/Jule Sakosky/Sokosky/Sukosky) to identify her 1930 code-28 'Washer Co office' employer, 1939–40 Lackawanna County Board of Assistance public reports/rosters (matching 1940 File Clerk / Public Assistance; no client files), and Lackawanna County Common Pleas Docket No. 610, Sept. Term 1958 (Action to Quiet Title, Watson St.) for original complaint signatures and disposition."
      ],
      sources: [
        { label: 'Pennsylvania Certificate of Birth 110859 — Julley Sukosky (June 30, 1912, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04329' },
        { label: '1920 U.S. Census — Mike & Theresa Sukoskey Household, Throop, PA (Archive.org)', url: 'https://archive.org/download/14thcensusofpopu1581unit/page/n813.jpg' },
        { label: 'Throop Sanborn Fire Insurance Map (1925, Sheet 73, Lead) — 143/158 Brick St., Wilson School & St. Anthony’s Context (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/29338/' },
        { label: 'The Scranton Republican — Throop High School Graduating Class Photo (June 12, 1929, p. 24)', url: 'https://www.newspapers.com/image/529192585/' },
        { label: 'U.S. Census Bureau Classified Index of Occupations (1930, pp. 7–8, 26, 33, Lead) — Code 71 28 Stenographer, Iron/Steel/Machinery & Washers/Washing Machines', url: 'https://www2.census.gov/library/publications/decennial/1930/occupation-indexes/occupation-index-class.pdf#page=7' },
        { label: 'U.S. Census Bureau Alphabetical Index of Occupations (1930, Part 05 p. 279, Lead) — Washer Company (28) vs. Washboard Company (68) Industry Code Check', url: 'https://www2.census.gov/library/publications/decennial/1930/occupation-indexes/occupation-index-alpha-05.pdf#page=76' },
        { label: 'PHMC Lackawanna County Marriage License Film Guide (pp. 6–8) — Rolls 13123/13125/13126/13127', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/Lackawanna.pdf#page=6' },
        { label: 'NEPGS Digital Collection Inventory — St. John the Baptist & St. Anthony (Throop) Parish Registers (Lead)', url: 'https://nepgs.com/digital-collection-file/index.html' },
        { label: 'Scranton Times-Tribune — St. Anthony’s Church Mothers Club Bake Sale (Oct. 20, 1956, p. 3)', url: 'https://www.newspapers.com/image/535586129/' },
        { label: 'Scranton Times-Tribune — Action to Quiet Title, Watson St. (July 11, 1958, p. 17)', url: 'https://www.newspapers.com/image/534191861/' },
        { label: 'The Times-Tribune — Jule L. Nacios Obituary (Mar. 17, 2008, p. B8)', url: 'https://www.newspapers.com/image/521020905/' },
        { label: 'The Scranton Times — William A. Nacios Obituary (Dec. 27, 1993, p. 8)', url: 'https://www.newspapers.com/image/531094903/' },
        { label: 'The Philadelphia Inquirer — Mary Visotski Notice (Apr. 8, 2007, p. B13)', url: 'https://www.newspapers.com/image/201032670/' }
      ]
    },
    {
      id: 'mary-visotski',
      nextLookups: [
        "Inspect St. John the Baptist (Throop) parish registers via NEPGS (Baptisms 1906–25 [check for any marginal marriage annotation], Marriages 1906–82 — verifying Oct. 6, 1934 officiant Rev. Andrew E. Klobusicky vs. handwritten C-like middle initial on #2012), and locate any post-1950 divorce docket and Mary’s subsequent Philadelphia/PA marriage index & license to Edward Visotski under O’Bell (secondary 2022 daughter memorial & 2025 parish Easter list are non-probative leads)."
      ],
      chartNotes: 'Verified by Sept. 17, 1914 PA birth certificate 227931 (Mary Sukoski, 158 Brick St., Throop — Ancestry misreads July 17), 1920 Throop census, signed Lackawanna County Marriage Application & Return #2012 (sworn Sept. 13, married Oct. 6, 1934 in Throop to Louis M. O’Bell; resolves Sept. 14, 1934 Scranton Republican "Sabosky" lead; preserves age conflict: Mary 21 vs. 1914 birth = 19/20, Louis 23 vs. Nov. 8, 1912 draft DOB = 21; 1934 Official Catholic Directory p. 731 confirms Rev. Andrew E. Klobusicky as pastor of St. John the Baptist Slovak, Throop — preserve C-like middle initial on #2012; NEPGS holds THRO Bapt. 1906–25 & Marr. 1906–82), Louis Michael O’Bell’s signed Oct. 16, 1940 WWII draft card (naming wife Mrs. Mary O’Bell at 727 Washington Ave., Jermyn, corroborating 1940 census 14B informant mark), mother Theresa Baran’s 1955 PA death certificate (signed by Mrs. Mary Obell, 158 Brick St.) & obit, and Apr. 8, 2007 Philadelphia Inquirer funeral notice. Secondary locator leads (cited only): (1) 2022 Echovita memorial for deceased daughter Theresa A. Zack names parents "Louis O’Bell and Mary Sakosky O’Bell Visotski" (does not prove a second marriage date/place); (2) St. Timothy & St. Bartholomew (Philadelphia) April 27, 2025 Easter bulletin (p. 7, under St. Timothy Church) prints deceased "Mary Visotski" and "Theresa Zack" on successive lines of a living-and-deceased Easter honor list (no donor, kinship, parish membership, marriage, or dates stated; all unrelated/living names withheld).',
      name: 'Mary Gloria Sakosky',
      maidenName: 'Sakosky',
      nicknames: ['Mary Visotski', 'Mary O’Bel', 'Mary Obell'],
      dates: 'Sept. 17, 1914 – Apr. 3, 2007',
      birthYear: 1914,
      deathYear: 2007,
      birthPlace: 'Throop, PA',
      deathPlace: 'Philadelphia, PA',
      branch: 'nacios',
      generation: 2,
      status: 'verified',
      tagline: 'Sister of Jule Nacios; 1914 birth cert, signed 1934 O’Bell marriage app, 1955 informant & 2007 obit lock Sakosky line',
      summary: 'Born September 17, 1914 at 158 Brick St., Throop, Lackawanna County, Pennsylvania (PA birth certificate 227931 as "Mary Sukoski", daughter of Michael Sukoski and Teresa Pendal). Enumerated in 1920 at 158 Brick St. (age 5); signed Lackawanna County Marriage Application #2012 on September 13, 1934 (waitress, 158 Brick St.) and married Louis M. O’Bell in Throop on October 6, 1934 (enumerated in Jermyn in 1940 — corroborated by Louis’s Oct. 16, 1940 WWII draft card — and in Throop in 1950). Signed mother Theresa Baran’s July 1955 PA death certificate as informant "Mrs. Mary Obell, 158 Brick St., Throop," later married Edward Visotski, and died April 3, 2007 at age 92 (Mass at St. Timothy Church, Philadelphia; burial at St. Anthony Cemetery, Dickson City).',
      tidbits: [
        {
          title: 'Signed Oct. 6, 1934 Marriage Application (#2012) & Louis O’Bell’s 1940 Draft Card',
          text: 'Lackawanna County Marriage Docket p. 12, No. 2012 (film 002313060 frame 860) carries apparent signatures of Mary G. Sakosky (waitress, 158 Brick St., Throop) and Louis M. O’Bell (laborer, 312 Whitmore Ave., Mayfield) on both application and Sept. 13, 1934 oath, naming Mary’s parents Michael (deceased, Austria) and Theresa Pendel (Throop, Austria), with duplicate return filed Oct. 9 certifying their Oct. 6, 1934 Throop wedding by Rev. A. C. Klobusicky (compare regional clergy locator Andrew E. Klobusicky, St. John the Baptist, Throop). Both entered ages (21 & 23) conflict with primary birth evidence (Mary born Sept. 17, 1914; Louis’s signed Oct. 16, 1940 WWII draft card serial 2363 — WPA Project, Archbald Local Board 2, naming wife Mrs. Mary O’Bell at 727 Washington Ave., Jermyn, no service implied — reports Nov. 8, 1912 Mayfield birth).',
          confidence: 'verified'
        },
        {
          title: 'Key Genealogical Rosetta Stone (1914 Birth, 1955 Death Informant & 2007 Obit)',
          text: 'PA birth cert 227931 (Sept. 17, 1914; Ancestry misindexes July 17), her signature as informant "Mrs. Mary Obell, 158 Brick St., Throop" on mother Theresa Baran’s 1955 PA death certificate 60847, and her April 8, 2007 Philadelphia Inquirer notice naming sister "Jule Nacios" form a complete primary bridge across three generations.',
          confidence: 'verified'
        },
        {
          title: 'Conflation Guard',
          text: 'Distinct from both the unrelated Mary (Krulewicz) Visotski (1921–2022, wife of Gustav Visotski) and a separate May 2007 Mary J. Visotski notice; a secondary 2022 obituary locator for daughter Theresa A. Zack names parents "Louis O’Bell and Mary Sakosky O’Bell Visotski" without proving a second wedding.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/mary-visotski-1914-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/mary-visotski-1914-pa-birth-cert.jpg',
          title: 'Mary Sukoski [Mary Gloria Sakosky] — Sept. 17, 1914 Pennsylvania Birth Cert (File 227931)',
          year: 1914,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County, File No. 227931 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_0766-00180',
          notes: 'Primary birth return recording Sept. 17, 1914 at 158 Brick St., Throop to Michael Sukoski (44) & Teresa Pendal (31), both Austria-Hungary.',
          transcript: TR['mary-visotski-1914-pa-birth-cert.jpg']
        },
        {
          file: 'sources/michael-sakosky-1920-census.jpg',
          thumb: 'sources/thumbs/michael-sakosky-1920-census.jpg',
          title: 'Mike & Theresa Sukoskey with Julia (7) & Mary (5) — 1920 U.S. Census (Throop, PA)',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 204, Sheet 9A, 158 Brick St. (NARA T625 roll 1581)',
          sourceUrl: 'https://archive.org/download/14thcensusofpopu1581unit/page/n813.jpg',
          notes: 'Enumerates 5-year-old Mary alongside parents Mike & Theresa and sister Julia at 158 Brick St., Throop.',
          transcript: TR['michael-sakosky-1920-census.jpg']
        },
        {
          file: 'sources/mary-visotski-1934-obell-marriage-app.jpg',
          thumb: 'sources/thumbs/mary-visotski-1934-obell-marriage-app.jpg',
          title: 'Mary G. Sakosky & Louis M. O’Bell — Signed Application & Oct. 6, 1934 Marriage Return (#2012)',
          year: 1934,
          type: 'vital',
          citation: 'Pennsylvania, Marriages, 1852–1968 — Lackawanna County Orphans’ Court Docket p. 12, No. 2012, Film 002313060 frame 860 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-266-12055-11306-78',
          notes: 'Carries distinct apparent signatures of Mary G. Sakosky (158 Brick St., Throop) & Louis M. O’Bell, naming parents Michael (deceased) & Theresa Pendel, with Oct. 6, 1934 marriage return by Rev. A. C. Klobusicky (ages in conflict with birth dates).',
          transcript: TR['mary-visotski-1934-obell-marriage-app.jpg']
        },
        {
          file: 'sources/theresa-pendel-1955-pa-death-cert.jpg',
          thumb: 'sources/thumbs/theresa-pendel-1955-pa-death-cert.jpg',
          title: 'Theresa Baran PA Death Certificate (Informant Mrs. Mary Obell) — July 23, 1955',
          year: 1955,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Scranton, Lackawanna County, File No. 60847 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/42410_3421606189_0988-03533',
          notes: 'Field 17 carries Mary’s signature as informant ("Mrs. Mary Obell, 158 Brick St., Throop Pa") for her mother Theresa (Pendel) Baran.',
          transcript: TR['theresa-pendel-1955-pa-death-cert.jpg']
        },
        {
          file: 'sources/mary-visotski-2007-inquirer-obit.jpg',
          thumb: 'sources/thumbs/mary-visotski-2007-inquirer-obit.jpg',
          title: 'Mary Visotski Funeral Notice — Apr. 8, 2007 Philadelphia Inquirer',
          year: 2007,
          type: 'newspaper',
          citation: 'The Philadelphia Inquirer, Sunday, April 8, 2007, p. B13 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/201032670/',
          notes: 'Confirms Apr. 3, 2007 death at age 92 (formerly of Dickson City & Throop), daughters Marie Sullivan & Theresa Zack, sister Jule Nacios, and St. Anthony Cemetery burial.',
          transcript: TR['mary-visotski-2007-inquirer-obit.jpg']
        }
      ],
      sources: [
        { label: 'Pennsylvania Certificate of Birth 227931 — Mary Sukoski (Sept. 17, 1914, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_0766-00180' },
        { label: '1920 U.S. Census — Mike & Theresa Sukoskey Household, Throop, PA (Archive.org)', url: 'https://archive.org/download/14thcensusofpopu1581unit/page/n813.jpg' },
        { label: 'Lackawanna County Marriage Application & Return #2012 — Mary G. Sakosky & Louis M. O’Bell (Sept. 13 / Oct. 6, 1934, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-266-12055-11306-78' },
        { label: 'The Scranton Republican — Marriage License Notice: Louis O’Bell & Mary Sabosky (Sept. 14, 1934, p. 6)', url: 'https://www.newspapers.com/image/527289386/' },
        { label: 'Official Catholic Directory (1934, p. 731) — Rev. Andrew E. Klobusicky, St. John the Baptist Slovak, Throop (Lead, Archive.org)', url: 'https://archive.org/download/officialcatholic1934unse/officialcatholic1934unse.pdf#page=731' },
        { label: 'NEPGS Digital Collection Inventory — St. John the Baptist (Throop) Parish Registers (Lead)', url: 'https://nepgs.com/digital-collection-file/index.html' },
        { label: '1940 WWII Draft Card — Louis Michael O’Bell (Names Wife Mrs. Mary O’Bell, 727 Washington Ave., Jermyn, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2238/images/44033_09_00284-00357' },
        { label: 'Pennsylvania Certificate of Death 60847 — Theresa Baran (July 23, 1955, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/42410_3421606189_0988-03533' },
        { label: 'The Philadelphia Inquirer — Mary Visotski Notice (Apr. 8, 2007, p. B13)', url: 'https://www.newspapers.com/image/201032670/' },
        { label: 'The Scrantonian — Theresa Baran Obituary (July 24, 1955, p. 14)', url: 'https://www.newspapers.com/image/527659169/' },
        { label: 'Echovita Secondary Memorial Locator — Daughter Theresa A. Zack (2022, Naming Parents Louis O’Bell & Mary Sakosky O’Bell Visotski)', url: 'https://www.echovita.com/us/obituaries/pa/camp-hill/theresa-zack-15220342' },
        { label: 'St. Timothy & St. Bartholomew (Philadelphia) Parish Bulletin Lead (Apr. 27, 2025, p. 7) — Easter Honor List Pairing Deceased Mary Visotski & Theresa Zack', url: 'https://www.church-bulletin.org/bulletin/the-roman-catholic-church-of-saint-timothy-and-saint-bartholomew-philadelphia-pa-19149/2025-04-27.pdf#page=7' }
      ]
    },

    // --- Gen 3 (Pink: Wormelle, Dalton, Phillips, Pratt) ---
    {
      id: 'frederick-wormelle-sr',
      name: 'Frederick W. Wormelle Sr.',
      nicknames: ['Charles Frederick William Wormell', 'Frederick William Wormelle'],
      dates: 'Jan. 7, 1881 – Dec. 31, 1952',
      birthYear: 1881,
      deathYear: 1952,
      birthPlace: 'East Boston, MA',
      deathPlace: 'Hollywood, FL',
      branch: 'wormelle',
      generation: 3,
      status: 'conflict',
      tagline: 'Brockton optometrist (106 & 126 Main St.) & Masonic leader; retired to Hollywood, FL (d. 1952)',
      summary: 'His 1904 Brockton marriage return gives Boston as birthplace and age 23; both his 1918 WWI and signed April 27, 1942 WWII draft cards report January 7, 1881 in Boston, wife Edith at 15 Oakdale St., and his Brockton optometry practice (126 Main St. in 1918, 106 Main St. in 1942; the 1900 census gives January 1882). Moved to Hollywood, Florida in late 1951 and died there December 31, 1952 at age 71.',
      tidbits: [
        {
          title: '1906 "NORMAL" EYES Optometry Ad (Probable Portrait) & 1940–50 Brockton Oakdale St. Censuses',
          text: 'Bridgewater State Normal School’s 1906 Normal Offering (leaf n148, bottom panel) prints a first-person optometry advertisement under "F. W. WORMELLE, Optometrist, Times Building, Brockton" ("If you need the services of a physician, I will frankly tell you so") alongside an uncaptioned oval halftone portrait likely depicting him (distinct from baker Thos. H. Sutcliffe above and Gurney Bros. Co. in middle; no proof he wrote the copy, and L. H. Nelson’s 1905 Views of Brockton n14 shows the Times Building without a legible Wormelle sign). On April 2, 1940 (Brockton Ward 7, Block 383, ED 12-76 sheet 1A, 15 Oakdale St., owned $6,000), wife Edith D. (56, circled-X informant) reported Frederick W. (59, optometrist in own office, 45 hrs./wk., 50 wks.), daughter Betty P. (16), and widowed father-in-law Walter Dalton (entered 86, Na; compare 1940 ED description T1224 p. 51 placing Oakdale Block 383 in Ward 7 Part vs. 1930 catalog "Ward 4"). The April 1950 census (ED 16-111 sheet 9, dwelling 82) still enumerates Fred W. (68, fitting Jan. 1882 vs. 59 in 1940 fitting Jan. 1881; proprietor) and Edith (66, naturalized) at 15 Oakdale St.',
          confidence: 'verified'
        },
        {
          title: 'Founding Secretary of Southeastern MA Optometrists (1907), Bay State Commandery No. 38 (1933–53) & 1952 Obituary',
          text: 'The Jewelers’ Circular—Weekly (Apr. 3, 1907, p. 70) reports that F. W. Wormelle of Brockton was elected founding secretary of the Southeastern Massachusetts Association of Optometrists at its March 26, 1907 organization in Brockton (predating the Nov.–Dec. 1907 Keystone roster; R. M. Sawyer succeeded Mar. 24, 1908). Grand Commandery of Massachusetts & Rhode Island proceedings independently trace two decades of his Knights Templar leadership in Bay State Commandery No. 38 (Brockton): registered present (*) in Boston as Captain General (Oct. 24, 1933, pp. 18, 36) and Generalissimo (Oct. 31, 1934, pp. 15, 34; 15 Oakdale St.), Past Commander ("E. Sir", 1937 p. 47, 1940 p. 39, 1941 pp. 37–38, & 1942 pp. 35–36 at office 106 Main St.; exact 1935–36 command term awaits local minutes), and local Recorder across four consecutive editions (1944 p. 138, 1945 p. 163, 1946 p. 170, 1947 p. 133 — all at 106 Main St., Brockton 22; succeeded by Robert L. Coombs by 1948 pp. 114–115; no signed return viewed). Later rosters carry forward a disputed "75 Oakdale St." entry (1946, 1948, 1949 p. 138, 1950 p. 165, & 1951 — conflicting with 15 Oakdale on his 1942 draft card & 1950 census) and print "1735 McKinley St., Hollywood, Calif." in 1952 (p. 149; preserve "Calif." verbatim without inferring California residence), before the 1953 memorial roll (p. 34) confirms Past Commander Frederick W. Wormelle’s death on December 31, 1952 — matching his Dec. 31, 1952 Fort Lauderdale News obituary (1635 Hayes St., Hollywood, FL; Past Worshipful Master of Paul Revere Lodge F&AM, Shedad Grotto, wife Edith, son F. W. Jr. of Falmouth, three daughters, and 14 grandchildren).',
          confidence: 'verified'
        },
        {
          title: 'Surname Evolution (Boston Directories 1898–1901)',
          text: 'His parents’ 1867–1901 Boston records and 1898–1901 Boston directories (288 Princeton St.) use "Wormell" (and variants Womell/Wornell), while the Brockton and Falmouth branch standardized on "Wormelle."',
          confidence: 'verified'
        },
        {
          title: 'Lawley Link Carried Two Generations Down',
          text: 'His grandson James Lawley Wormelle (brother of Gail Wormelle Nacios) carries the maiden surname of Frederick Sr.’s mother, Elizabeth Rachel Lawley.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/frederick-wormelle-sr-1953-baystate-memorial.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1953-baystate-memorial.jpg',
          title: 'Bay State Commandery No. 38 Memorial Roll (Past Commander, Dec. 31, 1952) — 1953 Grand Commandery Proceedings',
          year: 1953,
          type: 'vital',
          citation: 'Proceedings of the Grand Commandery of Knights Templars of Massachusetts and Rhode Island (1953), p. 34 / PDF p. 20 (Archive.org)',
          sourceUrl: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201953.pdf#page=20',
          notes: 'Official memorial roll under Bay State No. 38 Past Commander recording death date Dec. 31, 1952 (corroborating Fort Lauderdale News obituary; gives no place, age, or command term).',
          transcript: TR['frederick-wormelle-sr-1953-baystate-memorial.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1952-ftlauderdale-obit.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1952-ftlauderdale-obit.jpg',
          title: 'Dr. Frederick William Wormelle Obituary — Dec. 31, 1952 Fort Lauderdale News',
          year: 1952,
          type: 'newspaper',
          citation: 'Fort Lauderdale News (FL), Wednesday, December 31, 1952, p. 22 / 10-B (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/232433979/',
          notes: 'Verifies Dec. 31, 1952 death at 1635 Hayes St., Hollywood, FL (age 71), Boston birth, retired optometrist career, Brockton Masonic offices, wife Edith, son F. W. Jr. (Falmouth), and three daughters.',
          transcript: TR['frederick-wormelle-sr-1952-ftlauderdale-obit.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1952-baystate-hollywood.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1952-baystate-hollywood.jpg',
          title: 'Bay State Commandery No. 38 Roster (1735 McKinley St., Hollywood, "Calif.") — 1952 Grand Commandery Proceedings',
          year: 1952,
          type: 'vital',
          citation: 'Proceedings of the Grand Commandery of Knights Templars of Massachusetts and Rhode Island (1952), p. 149 / PDF p. 77 (Archive.org)',
          sourceUrl: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201952.pdf#page=77',
          notes: 'Lists E. Sir Frederick W. Wormelle at "1735 McKinley St., Hollywood, Calif." (preserving printed Calif. discrepancy against Hollywood, Florida obituary & directories; no California move inferred).',
          transcript: TR['frederick-wormelle-sr-1952-baystate-hollywood.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1944-baystate-recorder.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1944-baystate-recorder.jpg',
          title: 'Recorder of Bay State Commandery No. 38 (106 Main St., Brockton) — 1944 Grand Commandery Proceedings',
          year: 1944,
          type: 'vital',
          citation: 'Proceedings of the Grand Commandery of Knights Templars of Massachusetts and Rhode Island (1944), p. 138 / PDF p. 72 (Archive.org)',
          sourceUrl: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201944.pdf#page=72',
          notes: 'First of four consecutive editions (1944–47) listing Frederick W. Wormelle as Recorder of Bay State Commandery No. 38 at 106 Main St., Brockton 22 (matching 1942 draft card office; no signed return viewed).',
          transcript: TR['frederick-wormelle-sr-1944-baystate-recorder.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1942-wwii-draft.jpg',
          title: 'Frederick William Wormelle — Apr. 27, 1942 WWII Draft Card (Brockton, MA)',
          year: 1942,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards (Fourth Registration), 1942 — Brockton Local Board #42, Plymouth County, MA (NARA / Fold3)',
          sourceUrl: 'https://www.fold3.com/file/276445510',
          notes: 'Signed registration confirming Jan. 7, 1881 Boston birth, 15 Oakdale St. residence, self-employed at 106 Main St. Brockton, and contact Mrs. Edith Wormelle.',
          transcript: TR['frederick-wormelle-sr-1942-wwii-draft.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1934-baystate-generalissimo.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1934-baystate-generalissimo.jpg',
          title: 'Bay State Commandery No. 38 Generalissimo (*Present in Boston) — Oct. 31, 1934 Grand Commandery Proceedings',
          year: 1934,
          type: 'vital',
          citation: 'Proceedings of the 131st Annual Conclave, Grand Commandery of Knights Templars of Massachusetts and Rhode Island (Oct. 31, 1934), p. 34 / PDF p. 20 (Archive.org)',
          sourceUrl: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201934.pdf#page=20',
          notes: 'Starred credentials entry (*Gen. Frederick W. Wormelle, 15 Oakdale St., Brockton) recording registered presence in Boston (advancing from *C.G. in Oct. 1933; no remarks or signature).',
          transcript: TR['frederick-wormelle-sr-1934-baystate-generalissimo.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1940-brockton-census.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1940-brockton-census.jpg',
          title: 'Frederick W. & Edith D. Wormelle with Walter Dalton (86) at 15 Oakdale St. — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Brockton City, Ward 7, Plymouth County, MA, ED 12-76, Sheet 1A, 15 Oakdale St., lines 33–36 (NARA T627 roll 1637, frame 501)',
          sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/plymouth-county/ed/12-76/m-t0627-01637-00501.jpg',
          notes: 'Wife Edith D. Wormelle is marked circled-X informant; enumerates Frederick W. (59, optometrist in own office), daughter Betty P. (16), and widowed father-in-law Walter Dalton (86, Na) at 15 Oakdale St.',
          transcript: TR['frederick-wormelle-sr-1940-brockton-census.jpg']
        },
        {
          file: 'sources/william-wormell-1900-census.jpg',
          thumb: 'sources/thumbs/william-wormell-1900-census.jpg',
          title: 'William C. & Elizabeth Wormell (Boston Ward 1) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Boston Ward 1 (East Boston), Suffolk County, MA (NARA)',
          notes: 'William and Elizabeth appear with four children. The census reports Germany and English Canada as their respective birthplaces.',
          transcript: TR['william-wormell-1900-census.jpg']
        },
        {
          file: 'sources/wormelle-dalton-1904-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormelle-dalton-1904-ma-marriage.jpg',
          title: 'Frederick W. Wormelle & Edith Emily Dalton — 1904 Brockton, MA Marriage',
          year: 1904,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Brockton, Plymouth County (Aug. 30, 1904)',
          notes: 'Primary Massachusetts marriage return uniting Frederick W. Wormelle and Edith Emily Dalton on Aug. 30, 1904 in Brockton, confirming parents on both sides.',
          transcript: TR['wormelle-dalton-1904-ma-marriage.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1906-normal-offering-ad.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1906-normal-offering-ad.jpg',
          title: '"NORMAL" EYES — F. W. Wormelle, Optometrist, Times Building, Brockton (1906 Normal Offering)',
          year: 1906,
          type: 'newspaper',
          citation: 'State Normal School (Bridgewater, MA), The Normal Offering (1906), advertising leaf n148 (Archive.org)',
          sourceUrl: 'https://archive.org/download/normaloffering1906stat/page/n148.jpg',
          notes: 'First-person optometry ad under F. W. Wormelle (Times Building, Brockton) with probable oval halftone portrait (uncaptioned; distinct from baker above and Gurney Bros. watch).',
          transcript: TR['frederick-wormelle-sr-1906-normal-offering-ad.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1907-jewelers-circular.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1907-jewelers-circular.jpg',
          title: 'Southeastern MA Association of Optometrists (Secretary F. W. Wormelle) — Apr. 3, 1907 Jewelers’ Circular',
          year: 1907,
          type: 'newspaper',
          citation: 'The Jewelers’ Circular—Weekly, April 3, 1907, p. 70 (Archive.org leaf n1163)',
          sourceUrl: 'https://archive.org/download/jewelerscircular00unse_62/page/n1163.jpg',
          notes: 'Reports the March 26, 1907 Brockton founding of the Southeastern Massachusetts Association of Optometrists electing F. W. Wormelle as secretary.',
          transcript: TR['frederick-wormelle-sr-1907-jewelers-circular.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1910-brockton-census.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1910-brockton-census.jpg',
          title: 'Frederick W. & Edith D. Wormelle (441 Ash St.) Adjacent to Walter & Emma Dalton (439 Ash St.) — 1910 U.S. Census',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Brockton City, Ward 2, Plymouth County, MA, ED 1185, Sheet 10B [handwritten 11B], 439 & 441 Ash St., lines 96–100 (NARA T624 roll 611, Archive.org leaf n270)',
          sourceUrl: 'https://archive.org/download/13thcensus1910po611unit/page/n270.jpg',
          notes: 'Enumerates Frederick W. (overwritten 28, Refractionist) & Edith D. (25) at 441 Ash St. directly next door to in-laws Walter & Emma Dalton at 439 Ash St.; continuation n271 line 1 lists 1-yr-old daughter Edith D. (compare 1920 Doris E. & 1930 E. Doris, correcting "E. Louise").',
          transcript: TR['frederick-wormelle-sr-1910-brockton-census.jpg']
        },
        {
          file: 'sources/frederick-wormelle-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-1918-wwi-draft.jpg',
          title: 'Frederick William Wormelle — 1918 WWI Draft Card (Optometrist, Brockton, MA)',
          year: 1918,
          type: 'military',
          citation: 'U.S., World War I Draft Registration Cards, 1917–1918 — Brockton, MA (NARA)',
          notes: 'Documents Jan. 7, 1881 birth and career as an Optometrist practicing at 126 Main St., Brockton, MA.',
          transcript: TR['frederick-wormelle-1918-wwi-draft.jpg']
        }
      ],
      chartNotes: 'Both signed WWI (1918) and WWII (1942) draft cards plus 1904 marriage age and 1940 Brockton census (age 59) support Jan. 7, 1881 (vs. Jan. 1882 on 1900 census, NARA T1051 W654 Soundex roll 312 p. 1196, and April 1950 Brockton census age 68 — check 1881 Boston birth lead "Charles Frederick William Wormell", no. 1598, 206 Saratoga, parents Charles F. W. & Elizabeth). Primary April 25, 1910 Brockton Ward 2 census (ED 1185 sh. 10B, leaf n270) places Frederick W. (overwritten 28, Refractionist) & Edith D. (25) at 441 Ash St. next door to Walter & Emma Dalton at 439 Ash St.; continuation sh. 11A l. 1 (n271, cited only) records 1-year-old daughter Edith D. (matching 1920 Doris E. 11 & 1930 E. Doris 21, correcting "E. Louise"). Sixteen Grand Commandery of Mass. & R.I. proceedings (1933–53) document Bay State Commandery No. 38 service (1933 *C.G., 1934 *Gen., 1937/1940–42 Past Commander [1940 p. 39 & 1941 pp. 37–38 list 106 Main St. between Karl C. Mason & Leo F. Nourse], 1944–47 Recorder at 106 Main St., succeeded by Robert L. Coombs by 1948; 1946, 1948, 1949 p. 138, 1950 p. 165, & 1951 carry forward disputed "75 Oakdale" vs. 15 Oakdale on 1942/1950 records; 1952 prints "1735 McKinley St., Hollywood, Calif."; 1953 memorial p. 34 confirms Dec. 31, 1952 death — no attendance, signature, or residence change inferred from roster lines alone). Posthumous telephone-directory index caveat (cited only): Southern Bell Hollywood, FL directories still print "Wormelle Frederick W Dr" in Sept. 1953 (p. 33, 1635 Hayes) and Oct. 1954 (p. 39, 2325 Hayes) under the same phone number transferred to "Wormelle Edith D Mrs" at 5825 Taft in Apr. 1955 — continuing subscriber accounts after his Dec. 31, 1952 death cannot prove he was alive or residing there when published. Collateral lead (cited only): Sept. 20, 1922 Atlantic Union Gleaner p. 5 reports sister-in-law Verna G. Dalton’s Aug. 31, 1922 Brockton marriage to Valmore E. Shaw (keep unrelated Mar. 26, 1924 Louisa E. Wormell Rowe notice excluded). Plymouth County Recorded Land index (TitleView, no images viewed yet) links Frederick W. & Edith with Walter & Emma Dalton across 1908–1933 Brockton/Wareham deeds (1012/114, 1201/526, 1477/206–207, 1503/342–343, and 6-grantor June 9, 1933 Exeter St. deed 1644/522). Cemetery index lead: Lauderdale Memorial Park (Fort Lauderdale, FL, Block 3 Row 6) lists Frederick W. Wormelle (1881–1952, IMG0528) adjacent in transcription to Edith D. Wormelle (1883–1969, IMG0529); marker images & burial register not yet inspected.',
      nextLookups: [
        "Verify the 1881 Boston birth entry indexed as Charles Frederick William Wormell against marriage no. 347 in Brockton.",
        "Seek Bay State Commandery No. 38 local minutes (Sept. 1935 & Sept. 1936 installation minutes / Brockton notices to fix exact command term; original outgoing 1944–47 recorder returns), Grand Commandery Feb. 28, 1946 report & Sept. 1 annual return (1946 proceedings pp. 94–95), any surviving 1935 abandoned photographic-roster submissions (1935 p. 24), Brockton Times Building 1904–08 ads, Plymouth County deeds (1477/206–207, 1644/522), and Lauderdale Memorial Park (Block 3 Row 6) burial register/markers."
      ],
      sources: [
        { label: '1900 U.S. Census Soundex Card (MA W654, NARA T1051 roll 312, p. 1196, Archive.org)', url: 'https://archive.org/download/soundex1900ma312/soundex1900ma312.pdf#page=1196' },
        { label: 'L. H. Nelson, Views of Brockton (1905), n14 — Contextual Times Building Street View (Lead, Archive.org)', url: 'https://archive.org/download/viewsofbrocktonm00port/page/n14.jpg' },
        { label: 'State Normal School (Bridgewater), The Normal Offering (1906), leaf n148 — "NORMAL" EYES Ad (Archive.org)', url: 'https://archive.org/download/normaloffering1906stat/page/n148.jpg' },
        { label: 'The Jewelers’ Circular—Weekly — Southeastern MA Optometrists Founded (Apr. 3, 1907, p. 70, Archive.org)', url: 'https://archive.org/download/jewelerscircular00unse_62/page/n1163.jpg' },
        { label: '1910 U.S. Census — Frederick W. & Edith D. Wormelle (441 Ash) Next to Walter & Emma Dalton (439 Ash, Archive.org)', url: 'https://archive.org/download/13thcensus1910po611unit/page/n270.jpg' },
        { label: '1910 U.S. Census Continuation (ED 1185 Sheet 11A, Line 1) — Daughter Edith D. Wormelle, Age 1 (Archive.org)', url: 'https://archive.org/download/13thcensus1910po611unit/page/n271.jpg' },
        { label: 'Atlantic Union Gleaner — Collateral Shaw–Dalton Wedding Notice (Sept. 20, 1922, p. 5, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220920-V21-38.pdf#page=5' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (Oct. 24, 1933, pp. 18, 36) — Bay State No. 38 *C.G. Present in Boston (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201933.pdf#page=21' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (Oct. 31, 1934, pp. 15, 34) — Bay State No. 38 *Gen. Present in Boston (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201934.pdf#page=20' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1937, p. 47) — Bay State No. 38 E. Sir Frederick W. Wormelle, 15 Oakdale (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201937.pdf#page=27' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1940, p. 39) — Bay State No. 38 Roster, 106 Main St. (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201940.pdf#page=22' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1941, pp. 37–38) — Bay State No. 38 Roster, 106 Main St. (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201941.pdf#page=22' },
        { label: '1940 U.S. Census — Frederick W. & Edith D. Wormelle with Walter Dalton (86), 15 Oakdale St., Brockton (NARA T627)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/plymouth-county/ed/12-76/m-t0627-01637-00501.jpg' },
        { label: '1940 Census ED Description (Brockton Ward 7 Block 383 / 1930 ED 12-52, NARA T1224 p. 51)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/ed-descriptions/ma/plymouth-county/m-t1224-00101-00569.jpg' },
        { label: '1942 WWII Draft Card — Frederick William Wormelle (Brockton, Fold3)', url: 'https://www.fold3.com/file/276445510' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1942, pp. 35–36) — Bay State No. 38 Office Address 106 Main St. (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201942.pdf#page=21' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1944, p. 138) — Bay State No. 38 Recorder, 106 Main St. (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201944.pdf#page=72' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1945, p. 163) — Bay State No. 38 Recorder, 106 Main St. (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201945.pdf#page=84' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1946, pp. 41–42, 94–95, 170) — Bay State No. 38 Recorder & Disputed "75 Oakdale" (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201946.pdf#page=88' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1947, p. 133) — Bay State No. 38 Recorder, 106 Main St. (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201947.pdf#page=69' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1948, pp. 114–115, 157) — New Recorder Coombs & Roster "75 Oakdale" (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201948.pdf#page=81' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1949, p. 138) — Bay State No. 38 Disputed "75 Oakdale" (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201949.pdf#page=72' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1950, p. 165) — Bay State No. 38 Disputed "75 Oakdale" (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201950.pdf#page=85' },
        { label: '1950 U.S. Census — Fred W. (68) & Edith (66) Wormelle, 15 Oakdale St., Brockton (ED 16-111 Sheet 9, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Massachusetts/43290879-Massachusetts-167617/43290879-Massachusetts-167617-0010.jpg' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1951, p. 135) — Bay State No. 38 Disputed "75 Oakdale" (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201951.pdf#page=70' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1952, p. 149) — Bay State No. 38 "1735 McKinley St., Hollywood, Calif." (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201952.pdf#page=77' },
        { label: 'Grand Commandery of Mass. & R.I. Proceedings (1953, p. 34) — Bay State No. 38 Memorial Roll, Past Commander Dec. 31, 1952 (Archive.org)', url: 'https://archive.org/download/gcmari-proceedings/GCMARI%20proceedings%201953.pdf#page=20' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Sept. 1953, p. 33, Index) — Continuing Account "Wormelle Frederick W Dr, 1635 Hayes" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06907/?sp=407' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Oct. 1954, p. 39, Index) — Continuing Account "Wormelle Fredrk W Dr, 2325 Hayes" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06907/?sp=638' },
        { label: 'Plymouth County Registry of Deeds Recorded Land Index (1908–1933 Wormelle–Dalton Transactions, TitleView)', url: 'https://titleview.org/plymouthdeeds/' },
        { label: 'Fort Lauderdale News — Dr. Frederick W. Wormelle Obituary (Dec. 31, 1952, p. 22)', url: 'https://www.newspapers.com/image/232433979/' },
        { label: 'Lauderdale Memorial Park W-Section Transcription Lead (Block 3 Row 6, Broward County)', url: 'https://learnwebskills.com/browardcem/lauderdalew.htm' },
        { label: '1920 U.S. Census (Brockton, MA, ED 94, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu725unit/14thcensusofpopu725unit.pdf#page=441' },
        { label: 'The Keystone (Nov–Dec 1907, p. 147) — Southeastern MA Assn. of Optometrists', url: 'https://pubs.nawcc.org/images/stories/Keystone/Full_PDFs/Vol28_Nov-Dec1907.pdf#page=147' }
      ]
    },
    {
      id: 'edith-dalton',
      name: 'Edith Emily Dalton',
      maidenName: 'Dalton',
      dates: 'b. May 1883 – living Dec. 1952',
      birthYear: 1883,
      birthPlace: 'Leicester, Leicestershire, England',
      branch: 'wormelle',
      generation: 3,
      status: 'verified',
      tagline: 'Leicester-born daughter of Walter Dalton and Emma Bradbury',
      summary: 'The 1900 census places Edith in Brockton, aged 17, working in dry goods (matching GRO Q2 1883 Leicester birth index for Emily Edith Dalton and an April 1884 Boston arrival lead with mother Emma). The 1904 marriage return names her parents and gives Leicester as her birthplace; she appears on Frederick Sr.’s 1918 and 1942 draft cards and survived him in Hollywood, FL on December 31, 1952.',
      tidbits: [
        {
          title: 'Birth year and immigration year',
          text: 'The 1900 schedule distinguishes the May 1883 birth from the 1884 immigration entry (compare April 1884 Boston passenger lead for Emma Dalton with infant Emily E. aboard S.S. Marathon). Edith gave age 21 on her marriage return.',
          confidence: 'verified'
        },
        {
          title: 'Cast as "Truth" in the 1921 Brockton Centennial Pageant (Mrs. F. W. Wormelle)',
          text: 'Suzanne Cary Gruver’s The Book of the Pageant of Brockton (Fair Grounds, June 15–16, 1921; p. 39 & cast appendix p. 9) lists "Mrs. F. W. Wormelle" in the role of Truth in Episode IV, Scene III ("Arrival of the City, 1881," directed by the Woman’s Club under Mrs. Ralph G. Swain). Caveats: Gruver holds sole writing credit, the roster gives married initials without Edith’s given name, and a printed cast list does not prove stage attendance or a speaking part.',
          confidence: 'verified'
        },
        {
          title: '1940 Census Informant at 15 Oakdale St., Care for Father Walter (d. 1945) & Plymouth Deeds',
          text: 'On April 2, 1940 (Brockton Ward 7, ED 12-76 sheet 1A, 15 Oakdale St.), Edith D. Wormelle (56, England, Na) is marked with the circled X as household informant, reporting Frederick W. (59), daughter Betty P. (16), and her widowed father Walter Dalton (entered 86, Na; same house in 1935). Walter’s July 27, 1945 Atlantic Union Gleaner obituary confirms he died April 22, 1945 "at the home of his daughter, Mrs. Wormelle, in Brockton." Still at 15 Oakdale St. in April 1950 (age 66, naturalized). Plymouth County land index entries (1908–1946, uninspected books) record Edith D. Wormelle with parents Emma & Walter Dalton on Ash/Avon/Oakdale/Wareham parcels, in the June 9, 1933 6-grantor Exeter St. deed (1644/522, preserving "Edith E. Wormelle" alongside sister-in-law "Edith E. Dalton"), and as "Edith Wormelle, Admx." for Emma Dalton on Aug. 2, 1946 (1924/361).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/edith-dalton-1921-brockton-pageant.jpg',
          thumb: 'sources/thumbs/edith-dalton-1921-brockton-pageant.jpg',
          title: 'The Book of the Pageant of Brockton ("Truth: Mrs. F. W. Wormelle") — June 15–16, 1921',
          year: 1921,
          type: 'vital',
          citation: 'Suzanne Cary Gruver, The Book of the Pageant of Brockton (1921), p. 39 & cast list p. 9 (Archive.org PDF pp. 9, 45, 65)',
          sourceUrl: 'https://archive.org/download/bookofpageantofb00gruv/bookofpageantofb00gruv.pdf#page=45',
          notes: 'Lists "Mrs. F. W. Wormelle" as Truth in the Woman’s Club scene "Arrival of the City, 1881" (married initials only; Gruver authored the pageant).',
          transcript: TR['edith-dalton-1921-brockton-pageant.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1940-brockton-census.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1940-brockton-census.jpg',
          title: 'Edith D. Wormelle (Informant) with Husband Frederick & Father Walter Dalton — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Brockton City, Ward 7, Plymouth County, MA, ED 12-76, Sheet 1A, 15 Oakdale St., lines 33–36 (NARA T627 roll 1637, frame 501)',
          sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/plymouth-county/ed/12-76/m-t0627-01637-00501.jpg',
          notes: 'Circled X identifies Edith D. Wormelle (56, England, Na) as household respondent at 15 Oakdale St., Brockton with husband Frederick W., daughter Betty P., and widowed father Walter Dalton (86).',
          transcript: TR['frederick-wormelle-sr-1940-brockton-census.jpg']
        },
        {
          file: 'sources/walter-dalton-1945-gleaner-obit.jpg',
          thumb: 'sources/thumbs/walter-dalton-1945-gleaner-obit.jpg',
          title: 'Walter Dalton Obituary (Died at Brockton Home of Daughter Mrs. Wormelle) — July 27, 1945 Atlantic Union Gleaner',
          year: 1945,
          type: 'newspaper',
          citation: 'Atlantic Union Gleaner (South Lancaster, MA), Vol. XLIV, No. 29, July 27, 1945, p. 6 (Adventist Archives)',
          sourceUrl: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19450727-V44-29.pdf#page=6',
          notes: 'Officiant A. E. Brendel reports Walter Dalton died April 22, 1945 at the Brockton home of daughter Mrs. Wormelle, survived by Mrs. Wormelle, Mrs. Fischer (NYC), and William Dalton.',
          transcript: TR['walter-dalton-1945-gleaner-obit.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1952-ftlauderdale-obit.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1952-ftlauderdale-obit.jpg',
          title: 'Dr. Frederick William Wormelle Obituary (Names Wife Edith) — Dec. 31, 1952 Fort Lauderdale News',
          year: 1952,
          type: 'newspaper',
          citation: 'Fort Lauderdale News (FL), Wednesday, December 31, 1952, p. 22 / 10-B (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/232433979/',
          notes: 'Records Edith surviving her husband Dr. Frederick W. Wormelle at 1635 Hayes St., Hollywood, FL on Dec. 31, 1952.',
          transcript: TR['frederick-wormelle-sr-1952-ftlauderdale-obit.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1942-wwii-draft.jpg',
          title: 'Frederick William Wormelle WWII Draft Card (Names Wife Mrs. Edith Wormelle) — 1942',
          year: 1942,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards (Fourth Registration), 1942 — Brockton Local Board #42, Plymouth County, MA (NARA / Fold3)',
          sourceUrl: 'https://www.fold3.com/file/276445510',
          notes: 'Names "Mrs. Edith Wormelle, 15 Oakdale St., Brockton, Mass." as person always knowing Frederick’s address.',
          transcript: TR['frederick-wormelle-sr-1942-wwii-draft.jpg']
        },
        {
          file: 'sources/frederick-wormelle-1918-wwi-draft.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-1918-wwi-draft.jpg',
          title: 'Frederick William Wormelle — 1918 WWI Draft Card (Optometrist, Brockton, MA)',
          year: 1918,
          type: 'military',
          citation: 'U.S., World War I Draft Registration Cards, 1917–1918 — Brockton, MA (NARA)',
          notes: 'Documents Jan. 7, 1881 birth and career as an Optometrist practicing at 126 Main St., Brockton, MA.',
          transcript: TR['frederick-wormelle-1918-wwi-draft.jpg']
        },
        {
          file: 'sources/wormelle-dalton-1904-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormelle-dalton-1904-ma-marriage.jpg',
          title: 'Frederick W. Wormelle & Edith Emily Dalton — 1904 Brockton, MA Marriage',
          year: 1904,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Brockton, Plymouth County (Aug. 30, 1904)',
          notes: 'Primary Massachusetts marriage return uniting Edith Emily Dalton (parents Walter Dalton & Emma Bradbury) and Frederick W. Wormelle on Aug. 30, 1904.',
          transcript: TR['wormelle-dalton-1904-ma-marriage.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1910-brockton-census.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1910-brockton-census.jpg',
          title: 'Frederick W. & Edith D. Wormelle (441 Ash St.) Adjacent to Walter & Emma Dalton (439 Ash St.) — 1910 U.S. Census',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Brockton City, Ward 2, Plymouth County, MA, ED 1185, Sheet 10B [handwritten 11B], 439 & 441 Ash St., lines 96–100 (NARA T624 roll 611, Archive.org leaf n270)',
          sourceUrl: 'https://archive.org/download/13thcensus1910po611unit/page/n270.jpg',
          notes: 'Enumerates Edith D. Wormelle (25, 1 child born/living, faint immig. ~1886) with Frederick W. at 441 Ash St. directly adjacent to parents Walter & Emma Dalton at 439 Ash St.; continuation n271 line 1 lists 1-yr-old daughter Edith D. (compare 1920 Doris E. & 1930 E. Doris, correcting "E. Louise").',
          transcript: TR['frederick-wormelle-sr-1910-brockton-census.jpg']
        },
        {
          file: 'sources/edith-dalton-1900-census.jpg',
          thumb: 'sources/thumbs/edith-dalton-1900-census.jpg',
          title: 'Walter & Emma Dalton with Edith (May 1883, England) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Brockton, Plymouth County, Massachusetts (NARA)',
          notes: 'Records Edith Dalton born May 1883 in England, immigrated 1884, living with parents Walter & Emma Dalton in Brockton — matching GRO Q2 1883 Leicester Vol. 7a p. 234.',
          transcript: TR['edith-dalton-1900-census.jpg']
        }
      ],
      chartNotes: 'The Brockton census and marriage entry agree on an 1883 Leicester birth; 1900 MA Soundex D435 (T1051 roll 78, p. 1388) supports "150 Ford Street" over the earlier "150 North Warren Ave." transcription for her parents’ 1900 household (compare 1898 Hayward & Howard Brockton Atlas Plate 10 Ward 7 Warren/Ford/Cherry/Richmond street context, lead). Candidate April 1884 crossing lead (cited only): the April 28, 1884 New-York Daily Tribune (p. 8, col. 3, Domestic Ports: Boston) reports steamer Marathon (Br., Wylie, Liverpool) arrived at Boston on April 27 (differing by one day from the April 28 index date for M277 r92 f453 continuation lines 253–254 candidate passengers Emma Dalton 24 & infant Emily E., After Steerage — retain both April 27/28 dates; newspaper names no passengers, and Emma’s age 24 vs. March 1859 = 25 plus child name order keep the manifest provisional). Primary April 25, 1910 Brockton Ward 2 census (ED 1185 sh. 10B, leaf n270) enumerates Edith D. (25, 1 born/1 living, faint immig. ~1886) & Frederick W. at 441 Ash St. directly next door to parents Walter & Emma Dalton at 439 Ash St., with continuation sh. 11A l. 1 (n271, cited only) listing daughter Edith D. age 1 (compare 1920 Doris E. 11 & 1930 E. Doris 21, correcting "E. Louise"). The 1920 census gives naturalization year 1904 (matching marriage year; 1940 & 1950 censuses confirm Na/Yes without petition date). Edith is circled-X informant on the 1940 Brockton census (15 Oakdale St., housing father Walter Dalton, who died at her home Apr. 22, 1945). Hollywood, FL subscriber index series (cited only; subscriber listings prove neither property title nor household composition): ten Southern Bell Hollywood, FL telephone directories (Apr. 1955 p. 44, Feb. 1956 p. 48, Sept. 1956 p. 54, Feb. 1957 p. 59, Mar. 1958 p. 72, Feb. 1959 p. 82, Feb. 1960 p. 97, Feb. 1961 p. 110 [YU 3-3547, filling 1960–62 gap], Mar. 1962 p. 120, & Mar. 1963 p. 129) list "Wormelle Edith D Mrs" at 5825 Taft (carrying 2-8521 in 1955–57 before shifting to YU 3-3547 in 1958–63; distinct from Fort Lauderdale). Co-listed address lead (cited only): four 1955–57 Hollywood directories (Apr. 1955 p. 40, Feb. 1956 p. 43, Sept. 1956 p. 49, & Feb. 1957 p. 54; absent Mar. 1958 p. 65) separately list "Swanson Betty Mrs" at the exact same address & number (5825 Taft, 2-8521) — a lead for checking whether daughter Betty P. Wormelle (1930/1940 Brockton) married a Swanson, NOT proof of kinship or any tie to the Illinois Swanson branch. Collateral lead (cited only): Sept. 20, 1922 Atlantic Union Gleaner p. 5 reports sister Verna G. Dalton’s Aug. 31, 1922 Brockton marriage to Valmore E. Shaw (no parents/address; exclude unrelated Mar. 26, 1924 Louisa E. Wormell Rowe). Do NOT conflate Edith Emily (Dalton) Wormelle (indexed "Edith E. Wormelle" on 1933 Plymouth deed 1644/522) with sister-in-law "Edith E. Dalton" (33, England), wife of brother William Walter Dalton at 779 Belmont St. (original 1920 sheet 3B corrects Soundex "729"). Cemetery index lead: Lauderdale Memorial Park (Fort Lauderdale, FL, Block 3 Row 6) lists "Edith D. Wormelle, 1883–1969" (IMG0529) alongside Frederick W. (1881–1952, IMG0528) — unverified until the official Florida death index, burial register, and gravestone photos are inspected.',
      nextLookups: [
        'Inspect Florida 1969 death index, Hollywood local notices, and Lauderdale Memorial Park (Block 3 Row 6) burial register/markers to verify the "Edith D. Wormelle, 1883–1969" transcription lead, her Q2 1883 Leicester civil birth certificate, opening/sworn return of M277 roll 92 frame 453 (Marathon, Wylie, Liverpool to Boston, checking both April 27 & 28, 1884), Plymouth County (MA) & Broward County (FL) 1940–55 marriage indexes to test the co-listed 5825 Taft "Mrs. Betty Swanson" lead against daughter Betty P. Wormelle, and Plymouth County deeds/probate (1064/99, 1644/522, 1924/361 administratrix).'
      ],
      sources: [
        { label: 'New-York Daily Tribune Shipping Lead (Apr. 28, 1884, p. 8, col. 3) — Steamer Marathon (Wylie, Liverpool) Arrived Boston Apr. 27 (LOC Chronicling America)', url: 'https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_chrysler_ver02/data/sn83030214/00175038012/1884042801/0258.jp2' },
        { label: 'The Book of the Pageant of Brockton (1921), pp. 39 & 9 — "Truth: Mrs. F. W. Wormelle" (Archive.org)', url: 'https://archive.org/download/bookofpageantofb00gruv/bookofpageantofb00gruv.pdf#page=45' },
        { label: 'Hayward & Howard, Atlas of Brockton (1898), Plate 10 — Ward 7 Warren/Ford/Richmond Street Context (Lead, Flickr)', url: 'https://www.flickr.com/photos/mastatelibrary/7937139834/' },
        { label: '1900 MA Soundex D435 (T1051 Roll 78, p. 1388) — Walter Dalton Household, 150 Ford St., Brockton (Archive.org)', url: 'https://archive.org/download/soundex1900ma078/soundex1900ma078.pdf#page=1388' },
        { label: '1910 U.S. Census — Frederick W. & Edith D. Wormelle (441 Ash) Next to Walter & Emma Dalton (439 Ash, Archive.org)', url: 'https://archive.org/download/13thcensus1910po611unit/page/n270.jpg' },
        { label: '1910 U.S. Census Continuation (ED 1185 Sheet 11A, Line 1) — Daughter Edith D. Wormelle, Age 1 (Archive.org)', url: 'https://archive.org/download/13thcensus1910po611unit/page/n271.jpg' },
        { label: '1920 MA Soundex D435 (n2674) — Distinct Wife Edith E. Dalton with William W. Dalton, Belmont St. (Archive.org)', url: 'https://archive.org/download/soundex1920ma080/page/n2674.jpg' },
        { label: 'Atlantic Union Gleaner — Collateral Sister Verna G. Dalton & Valmore E. Shaw Wedding (Sept. 20, 1922, p. 5, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220920-V21-38.pdf#page=5' },
        { label: '1940 U.S. Census — Edith D. Wormelle (Informant), 15 Oakdale St., Brockton (NARA T627)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/plymouth-county/ed/12-76/m-t0627-01637-00501.jpg' },
        { label: '1940 Census ED Description (Brockton Ward 7 Block 383 / 1930 ED 12-52, NARA T1224 p. 51)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/ed-descriptions/ma/plymouth-county/m-t1224-00101-00569.jpg' },
        { label: 'Atlantic Union Gleaner — Walter Dalton Obituary, Died at Mrs. Wormelle’s Home (July 27, 1945, p. 6)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19450727-V44-29.pdf#page=6' },
        { label: '1950 U.S. Census — Fred W. (68) & Edith (66) Wormelle, 15 Oakdale St., Brockton (ED 16-111 Sheet 9, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Massachusetts/43290879-Massachusetts-167617/43290879-Massachusetts-167617-0010.jpg' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Apr. 1955, p. 40, Lead) — Co-Listed "Swanson Betty Mrs, 5825 Taft, 2-8521" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06908/?sp=249' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Apr. 1955, p. 44, Index) — "Wormelle Edith D Mrs, 5825 Taft" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06908/?sp=251' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Feb. 1956, p. 43, Lead) — Co-Listed "Swanson Betty Mrs, 5825 Taft, 2-8521" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06908/?sp=531' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Feb. 1956, p. 48, Index) — "Wormelle Edith D Mrs, 5825 Taft" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06908/?sp=534' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Sept. 1956, p. 49, Lead) — Co-Listed "Swanson Betty Mrs, 5825 Taft, 2-8521" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06909/?sp=303' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Sept. 1956, p. 54, Index) — "Wormelle Edith D Mrs, 5825 Taft, 2-8521" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06909/?sp=306' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Feb. 1957, p. 54, Lead) — Co-Listed "Swanson Betty Mrs, 5825 Taft, 2-8521" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06909/?sp=633' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Feb. 1957, p. 59, Index) — "Wormelle Edith D Mrs, 5825 Taft" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06909/?sp=635' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Mar. 1958, p. 72, Index) — "Wormelle Edith D Mrs, 5825 Taft" (YU Exchange, LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06910/?sp=350' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Feb. 1959, p. 82, Index) — "Wormelle Edith D Mrs, 5825 Taft" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06910/?sp=723' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Feb. 1960, p. 97, Index) — "Wormelle Edith D Mrs, 5825 Taft" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06911/?sp=354' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Feb. 1961, p. 110, Index) — "Wormelle Edith D Mrs, 5825 Taft, YU 3-3547" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06911/?sp=756' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Mar. 1962, p. 120, Index) — "Wormelle Edith D Mrs, 5825 Taft" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06912/?sp=408' },
        { label: 'Southern Bell Hollywood, FL Telephone Directory (Mar. 1963, p. 129, Index) — "Wormelle Edith D Mrs, 5825 Taft" (LOC)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06913/?sp=405' },
        { label: 'Plymouth County Registry of Deeds Recorded Land Index (1908–1946 Wormelle–Dalton & Admx. 1924/361, TitleView)', url: 'https://titleview.org/plymouthdeeds/' },
        { label: 'Lauderdale Memorial Park W-Section Transcription Lead — Edith D. Wormelle 1883–1969 (Broward County)', url: 'https://learnwebskills.com/browardcem/lauderdalew.htm' },
        { label: '1942 WWII Draft Card — Frederick William Wormelle (Brockton, Fold3)', url: 'https://www.fold3.com/file/276445510' },
        { label: 'Fort Lauderdale News — Dr. Frederick W. Wormelle Obituary (Dec. 31, 1952, p. 22)', url: 'https://www.newspapers.com/image/232433979/' },
        { label: '1920 U.S. Census (Brockton, MA, ED 94, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu725unit/14thcensusofpopu725unit.pdf#page=441' }
      ]
    },
    {
      id: 'frederick-phillips',
      nextLookups: [
        "Check Chicopee school and guardianship records (1899–1901) following Viola L. Connors’s April 1899 death, and check BOTH St. Patrick’s (Monson) and St. Thomas’s (Palmer) Catholic registers for a post-July 16, 1884 baptism (1884 Sadliers p. 458 assigns N. Wilbraham to Monson vs. Temple 1889 Palmer).",
        "Inspect 1929–31 Stoughton Annual Town Reports, warrants, and Selectmen minutes (comparing signatures against Fred’s signed 1918 & 1942 draft cards) and Norfolk County probate to confirm will provisions for executors Frederick W. Wormelle Jr., Robert B. Snow, and Robert C. Howard.",
        "Inspect original USPTO declarations / NARA Kansas City RG 241 Patent Case Files (NAID 302050) for Serial Nos. 215,095 (1927), 324,556 (1928), 97,040 (1949, Patent 2,624,128), and 243,393–243,394 (1962, Patents 3,133,363–3,133,364) for manuscript signatures and executor papers; check the July 29, 1930 Canadian Patent Office Record cover/locality for CA302470A (corresponding 1929 title, reversed inventor name; unverified locality), NYPL ReCAP 12-29922 Fort Lauderdale directories (Box 48: 1962/63/65; Box 49: 1966/67/69; no 1964) for post-1963 retained listings, 1936 Stoughton High enrollment registers for daughter Marjorie Phillips, and Stoughton Trust Co. (1919–34) / Stoughton Co-operative Bank (post-1919) board minutes."
      ],
      chartNotes: 'Birth (July 16, 1884 Wilbraham #12; check both Monson St. Patrick’s & Palmer St. Thomas’s per 1884 Sadliers p. 458 lead), 1900 Chicopee census (ED 510 Sheet 15B, 62 Chicopee, age 15 stepson of widowed John Connors; mother’s birthplace entered Ireland in conflict with Viola’s MA records, father Canada [Fr]), marriage (Aug. 15, 1914 Stoughton #40), signed 1918 WWI (serial 2201, Canton Div. 35) & April 26, 1942 WWII (U2166, Braintree Board 39, hand-printed "CAMILE" & "North Wilbarham", 42 Warren Ave. / 471 Washington St., right index finger scar; no service implied) draft cards, Stoughton Trust Co. board (Wash. & Park Sts.: 1919 PD 8 Pt. I p. 586, 1924 Pt. II p. 111 [figures above heading belong to preceding bank], 1934 Rand McNally p. 2254 [initials only, continuous tenure unproved]) distinct from Stoughton Co-operative Bank (3 Pearl St.: absent in 1919 negative control Pt. II p. 267 before Oct. 1920 p. 291–1963), 1930–31 Board of Selectmen (Polk p. 85), 1930–50 Stoughton censuses (40/42 Warren Ave.; note 1950 lines 7–8 are not sample lines), patents (1929–1964, incl. US2120711A shoe-calk tooling, Jan. 6, 1953 Official Gazette Vol. 666 No. 1 p. 79 Patent 2,624,128 Calk for Golf Shoes [filed June 3, 1949, Serial 97,040], and May 19, 1964 Official Gazette Vol. 802 No. 3 pp. xx & 653 posthumous Patents 3,133,363 [Warmelle → Wormelle correction] & 3,133,364; US2266580A assignee interest only; all 15 grants independently verified across 12 USPTO Annual Index of Patents finding aids 1929–1964 [no personal signatures; excludes distinct Frederick W. of Lynn 1929, R. W. Thompson 2,253,151 1941, and Festus Phillips 2,535,451 1950; 1954/1962 images correct OCR errors; 1964 p. 714 posthumous joint credit with F. W. Wormelle Jr., R. B. Snow & R. C. Howard proves neither drafting nor signing]), Golfdom trade documentation (Oct. 1951 p. 32 wrench/refill patent-pending ad [no inventor/number — keep separate from US2624128A], June 1952 p. 91 counter display pre-patent, & Oct. 1955 p. 30 cam-lock ad stamping "U.S. PAT. 2,624,128" 4 yrs. earlier than 1959 ads), and May 7, 1963 Fort Lauderdale death verified by primary scans. Leads & corporate ads cited only: unsigned 1918 History of Norfolk County Vol. II pp. 256–258 (prints conflicting July 18, 1914 marriage vs. primary Aug. 15!), 1936 Stoughton HS Semaphore (pp. 10, 12, 14: possible daughter "Marjorie Phillips", Glee Club 1–4, School Gift Committee, comic Future Flashes "Marjorie Purce [sic] Phillips—Machinist"; no parent or street stated), 1940 Stoughton ED map (A3378 r28 img 140), eleven Stoughton High School yearbook sponsor ads (1952–55 Semaphore/Olympian/Class of 1955 & 1960–66 Stotonian: 1953 prints both "F. C. Phillips, Inc." p. 52 & bare "F. C. Phillips" p. 61; 1960–65 corporate athletic-spike ads use unverified market-leadership slogans; 1966 p. 191 prints bare "Compliments of F. C. Phillips" three years after Fred’s death — cautioning against attributing personal authorship or donations in any year; Engineered Advertising at 710 Turnpike is a separate box), Feb. 1959 Fort Lauderdale phone directory p. 127 (705 SE 5 Ct. lead) & NYPL ReCAP 12-29922 Fort Lauderdale holdings guide (p. 9: Box 48 = 1962/63/65, Box 49 = 1966/67/69, no 1964; no subscriber named), and Frederick T. Turkington’s 1995 Spritsail 9(1) p. 10 wartime recollection naming Fred C. Phillips as Beatrice Wormelle’s father and owner of ketch Kingfisher.',
      name: 'Frederick Camille "Fred" Phillips',
      nicknames: ['Fred'],
      dates: 'July 16, 1884 – May 7, 1963',
      birthYear: 1884,
      deathYear: 1963,
      birthPlace: 'North Wilbraham, MA',
      deathPlace: 'Fort Lauderdale, FL',
      branch: 'wormelle',
      generation: 3,
      status: 'verified',
      tagline: 'Founder of F.C. Phillips, Inc. (1911–2020) — "largest manufacturer of golf spikes in America"',
      summary: 'Born July 16, 1884 in Wilbraham, Massachusetts (Wilbraham birth register #12, parents Moses Phillips, Canada-born paper maker, and Viola L. Hall). Founded F.C. Phillips Screw Machine Co. in Stoughton in 1911 ("the largest manufacturer of golf spikes in America"), held numerous U.S. athletic-cleat patents (1940–1964), served as president of Stoughton Cooperative Bank and Stoughton Rotary Club, and was a charter member of Falmouth Yacht Club. Married Ethel Alice Pratt on August 15, 1914 in Stoughton (correcting secondary July 18); died May 7, 1963 at Broward General Hospital, Fort Lauderdale, buried Evergreen Cemetery, Stoughton.',
      tidbits: [
        {
          title: '1900 Chicopee Census: 15-Year-Old Stepson of Widowed John Connors',
          text: 'The June 1900 federal census (Chicopee Ward 3, ED 510 Sheet 15B, 62 Chicopee, lines 68–71; cross-indexed on Soundex P412 & C562) places 15-year-old Fred Phillips (born July 1884 in Massachusetts, attending school 9 months) as stepson in the household of widowed city assistant foreman John Connors (47) and sons John (15) and William (8, matching Sept. 6, 1891 Chicopee birth #323) — fourteen months after mother Viola L. (Hall) Phillips Connors’s April 1899 death. Neither biological parent is named; the enumerator recorded Fred’s father’s birthplace as Canada (Fr) and mother’s as Ireland (conflicting with Viola’s Berkshire County, MA records), and John Connors’s own birthplace as Massachusetts (conflicting with Ireland on his 1891 records).',
          confidence: 'verified'
        },
        {
          title: 'Aug. 15, 1914 Stoughton Marriage Return Corrects Secondary Date',
          text: 'Stoughton marriage register p. 133, no. 40 (recorded Jan. 1915) proves Fred C. Phillips (30, manufacturer, born No. Wilbraham, parents Moses & Viola L. Hall) married Ethel A. Pratt (31, printer, parents George W. & Clara Isabel Pierce) on August 15, 1914 — correcting July 18 in secondary biographies.',
          confidence: 'verified'
        },
        {
          title: '"The Largest Manufacturer of Golf Spikes in America", Earlier Patents (1929–1964) & Two Bank Boards (1919–63)',
          text: 'Primary USPTO grants trace his inventive trajectory from automotive lubrication devices — U.S. Patent 1,730,684 (Fluid-Projecting Apparatus, filed Aug. 1927, granted Oct. 8, 1929) and U.S. Patent 1,795,314 (Fine-Stream Nozzle, filed Dec. 1928, granted Mar. 10, 1931) — to athletic-shoe calk tooling in U.S. Patent 2,120,711 (filed Sept. 22, 1936, granted June 14, 1938, improving on Daniel J. Golden’s 1931 design and predating his 1940–64 US2194720A–US3133364A golf-spike series). U.S. Patent 2,266,580 (Dec. 16, 1941, Display Case by inventor Henry A. Alheit of Milton) documents a separate commercial assignee interest only (attorney firm Heard Smith & Tennant signed the patent drawings; no autograph). Contemporary Golfdom trade pages document F. C. Phillips, Inc.’s retail rollout: an Oct. 1951 (p. 32) wrench/refill ad (patent-pending wording gives no inventor/number — keep separate from US2624128A), a June 1952 (p. 91) counter-display feature for 50¢ Phillips Cam Lock Golf Spikes (seven months before Jan. 6, 1953 US2624128A), and an Oct. 1955 (p. 30) ad explicitly stamping "U.S. PAT. 2,624,128" on the illustrated cam-lock spike four years earlier than 1959 advertising. Banking reports document two distinct Stoughton institutions: F. C. Phillips served on the Stoughton Trust Co. board (Washington & Park Sts.) in 1919 (PD 8 Pt. I p. 586), 1924 (Pt. II p. 111), and 1934 (Rand McNally p. 2254 — initials only, no proof of continuous tenure), while at Stoughton Co-operative Bank (3 Pearl St.) he was absent in the 1919 negative control (Pt. II p. 267) before joining the board by Oct. 1920 (p. 291), 1921 (p. 320), 1936 (p. 178), and 1944–63 (board colleague W. G. Pratt unlinked on initials alone), alongside posthumous Patent 3,133,363 naming sons-in-law Frederick W. Wormelle Jr. (corrected from "Warmelle"), Robert B. Snow, and Robert C. Howard as executors.',
          confidence: 'verified'
        },
        {
          title: 'Signed 1918 & 1942 Draft Registrations, Stoughton Selectman (1930–31) & 1930–50 Warren Ave. Censuses',
          text: 'Both NARA draft cards bear Fred C. Phillips’s signature (neither implies military service): Sept. 12, 1918 (Canton Div. 35, serial 2201, order 1639: manufacturer self-employed F. C. Phillips, 42 Warren Ave., wife Ethel Pratt Phillips) and April 26, 1942 (Braintree Board 39, serial U2166: hand-printed "FRED CAMILE PHILLIPS" [one L], July 16, 1884, "North Wilbarham, Mass.", 42 Warren Ave., business/mail 471 Washington St., telephones STO. 231 & STO. 650, contact Ethel A. Phillips, 5\' 7", 197 lbs., scar on end of right index finger). Polk’s 1930–31 Stoughton Directory (p. 85) lists Fred C. Phillips among the five Stoughton Selectmen (alongside Frank I. Capen, Stephen S. Greene, Chas. F. Curtis & Henry L. Doherty). Federal censuses track the family continuously on Warren Avenue: April 21, 1930 (ED 11-124 sheet 22B, entered 40 Warren Ave. with same neighbors at 35 & 32 as 42 Warren in Polk: Fred 45, Ethel P. 46, daughters Beatrice 14, Marjorie 12, Caroline 9; father Canada French, mother MA), 1940 (ED 11-259 sheet 14A, 42 Warren Ave., machine shop proprietor, owner $5,000, both H4), and April 1950 (ED 11-312 sheet 31, 42 Warren Ave., owner of screw machine factory, 40 hrs.).',
          confidence: 'verified'
        },
        {
          title: 'Falmouth Scranton Avenue Parcels (1942, 1951 & 1963 Town Reports)',
          text: 'Falmouth Annual Town Reports independently name Fred C. Phillips as owner of land along Scranton Avenue adjoining Falmouth Marine Railways: 1942 Art. 44 (northerly abutter), 1951 Art. 97 (unanimous rezoning on the east side of Scranton Ave. on petition of F. W. Wormelle Jr. and others), and 1963 Art. 62 (west-side business zoning proposal indefinitely postponed with no representative present; municipal warrants record property ownership without stating kinship).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/frederick-phillips-1884-ma-birth.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1884-ma-birth.jpg',
          title: 'Frederick C. Phillips — July 16, 1884 Wilbraham, MA Birth Register',
          year: 1884,
          type: 'birth',
          citation: 'Massachusetts, Birth Records, 1840–1915 — Town of Wilbraham, 1884, Entry No. 12 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139311-00495',
          notes: 'Primary birth register recording July 16, 1884 in Wilbraham, parents Moses (Canada, Paper Maker) and Viola (Monterey).',
          transcript: TR['frederick-phillips-1884-ma-birth.jpg']
        },
        {
          file: 'sources/frederick-phillips-1900-chicopee-census.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1900-chicopee-census.jpg',
          title: 'Fred Phillips (15, Stepson of Widowed John Connors) — 1900 U.S. Census (Chicopee, MA)',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, City of Chicopee, Ward 3, Hampden County, MA, ED 510, Sheet 15B, 62 Chicopee, lines 68–71 (NARA T623 roll 649, image n709)',
          sourceUrl: 'https://archive.org/download/12thcensusofpopu649unit/page/n709.jpg',
          notes: 'Enumerates Fred Phillips (b. July 1884, 15, at school) as stepson of widowed John Connors alongside half-brother William (b. Sept. 1891); preserves father Canada (Fr) and conflicting mother Ireland entries.',
          transcript: TR['frederick-phillips-1900-chicopee-census.jpg']
        },
        {
          file: 'sources/phillips-pratt-1914-ma-marriage.jpg',
          thumb: 'sources/thumbs/phillips-pratt-1914-ma-marriage.jpg',
          title: 'Fred C. Phillips & Ethel A. Pratt — Aug. 15, 1914 Stoughton, MA Marriage',
          year: 1914,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Town of Stoughton, 1914, p. 133, Entry No. 40 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132',
          notes: 'Proves Aug. 15, 1914 marriage (correcting July 18), names parents Moses & Viola L. Hall and George W. & Clara Isabel Pierce.',
          transcript: TR['phillips-pratt-1914-ma-marriage.jpg']
        },
        {
          file: 'sources/frederick-phillips-1920-stoughton-bank.pdf',
          title: 'Stoughton Co-operative Bank Board of Directors (F. C. Phillips) — 1920 MA Bank Report',
          year: 1920,
          type: 'vital',
          citation: 'Commonwealth of Massachusetts, Annual Report of the Commissioner of Banks (Oct. 30, 1920), Part II, p. 291 (Archive.org)',
          sourceUrl: 'https://archive.org/download/annualreportofco1920mass2/annualreportofco1920mass2.pdf#page=335',
          notes: 'Official Massachusetts bank report extending F. C. Phillips’s Stoughton Co-operative Bank directorship back to 1920 (compare 1921 p. 320 & 1936 p. 178).',
          transcript: TR['frederick-phillips-1920-stoughton-bank.pdf']
        },
        {
          file: 'sources/frederick-phillips-1929-patent-us1730684.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1929-patent-us1730684.jpg',
          title: 'U.S. Patent 1,730,684 — Fluid-Projecting Apparatus (Drawing Sheet) — Oct. 8, 1929',
          year: 1929,
          type: 'vital',
          citation: 'United States Patent Office, Patent No. 1,730,684 (Filed Aug. 24, 1927; Granted Oct. 8, 1929, p. 1)',
          sourceUrl: 'https://patentimages.storage.googleapis.com/5d/c5/d4/59f0abacfbdd05/US1730684.pdf',
          notes: 'Spring-actuated oil-dispensing apparatus invented by Fred C. Phillips of Stoughton (cursive signature on drawing belongs to attorneys Heard Smith & Tennant).',
          transcript: TR['frederick-phillips-1929-patent-us1730684.jpg']
        },
        {
          file: 'sources/frederick-phillips-1931-patent-us1795314.pdf',
          title: 'U.S. Patent 1,795,314 — Nozzle for Projecting a Fine Stream of Fluid — Mar. 10, 1931',
          year: 1931,
          type: 'vital',
          citation: 'United States Patent Office, Patent No. 1,795,314 (Filed Dec. 7, 1928; Granted Mar. 10, 1931, 4 pp.)',
          sourceUrl: 'https://patentimages.storage.googleapis.com/b6/a1/f8/481faf03b3d29f/US1795314.pdf',
          notes: 'Fine-stream non-spraying nozzle invented by Fred C. Phillips of Stoughton, expressly referencing his prior Patent 1,730,684 (no autograph).',
          transcript: TR['frederick-phillips-1931-patent-us1795314.pdf']
        },
        {
          file: 'sources/frederick-phillips-1938-patent-us2120711.pdf',
          title: 'U.S. Patent 2,120,711 — Apparatus for Securing Calks to Athletic Shoe Soles — June 14, 1938',
          year: 1938,
          type: 'vital',
          citation: 'United States Patent Office, Patent No. 2,120,711 (Filed Sept. 22, 1936; Granted June 14, 1938, 4 pp.)',
          sourceUrl: 'https://patentimages.storage.googleapis.com/b3/bc/3f/026a637b4655b3/US2120711.pdf',
          notes: 'Athletic shoe calk-anchoring press invented by Fred C. Phillips of Stoughton — predates his 1940 US2194720A spike series (attorneys Heard Smith & Tennant; no autograph).',
          transcript: TR['frederick-phillips-1938-patent-us2120711.pdf']
        },
        {
          file: 'sources/frederick-phillips-1941-patent-us2266580.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1941-patent-us2266580.jpg',
          title: 'U.S. Patent 2,266,580 — Display Case (Henry A. Alheit, Assignor to Fred C. Phillips) — Dec. 16, 1941',
          year: 1941,
          type: 'vital',
          citation: 'United States Patent Office, Patent No. 2,266,580 (Filed May 10, 1940; Granted Dec. 16, 1941, p. 2)',
          sourceUrl: 'https://patentimages.storage.googleapis.com/28/76/d9/5d181e409cd4e1/US2266580.pdf',
          notes: 'Documents Fred C. Phillips strictly as commercial assignee of Milton inventor Henry A. Alheit’s glass counter display case (no inventorship or autograph attributed to Phillips).',
          transcript: TR['frederick-phillips-1941-patent-us2266580.jpg']
        },
        {
          file: 'sources/frederick-phillips-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1942-wwii-draft.jpg',
          title: 'Fred Camile Phillips — Signed Apr. 26, 1942 WWII Draft Card (Serial U2166, Stoughton)',
          year: 1942,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards (Fourth Registration), 1942 — Braintree Local Board #39, Norfolk County, MA, Serial U2166 (NARA / Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/1002/images/miusa1939b_082574-00854',
          notes: 'Signed Fred C. Phillips (hand-printed CAMILE & North Wilbarham), giving July 16, 1884 DOB, 42 Warren Ave. home, 471 Washington St. plant, contact Ethel A. Phillips, and reverse right-index-finger scar.',
          transcript: TR['frederick-phillips-1942-wwii-draft.jpg']
        },
        {
          file: 'sources/frederick-phillips-1964-patent-us3133363.pdf',
          title: 'U.S. Patent 3,133,363 & Aug. 4, 1964 Certificate of Correction (Warmelle → Wormelle)',
          year: 1964,
          type: 'vital',
          citation: 'United States Patent Office, Patent No. 3,133,363 (May 19, 1964) & Certificate of Correction (Aug. 4, 1964)',
          sourceUrl: 'https://patentimages.storage.googleapis.com/4f/0b/b9/bcdd209a9b9843/US3133363.pdf',
          notes: 'Posthumous athletic shoe spike receptacle patent naming Fred C. Phillips (deceased) and executors Frederick W. Wormelle Jr., Robert B. Snow & Robert C. Howard.',
          transcript: TR['frederick-phillips-1964-patent-us3133363.pdf']
        },
        {
          file: 'sources/frederick-phillips-1963-globe-obit.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1963-globe-obit.jpg',
          title: 'Fred C. Phillips, Stoughton Manufacturer Obituary — May 9, 1963 Boston Globe',
          year: 1963,
          type: 'newspaper',
          citation: 'The Boston Globe, Thursday, May 9, 1963, p. 20 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/433901511/',
          notes: 'Verifies May 7, 1963 death in Fort Lauderdale, Wilbraham birth, 1911 founding of F.C. Phillips Screw Machine Co., wife Ethel (Pratt), daughters Mrs. Fred Wormelle, Mrs. Robert Snow & Mrs. Robert Howard, and Evergreen Cemetery burial.',
          transcript: TR['frederick-phillips-1963-globe-obit.jpg']
        },
        {
          file: 'sources/frederick-phillips-1963-globe-notice.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1963-globe-notice.jpg',
          title: 'Fred C. Phillips Paid Death Notice — May 9, 1963 Boston Globe',
          year: 1963,
          type: 'newspaper',
          citation: 'The Boston Globe, Thursday, May 9, 1963, p. 20, Col. 6 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/433901511/',
          notes: 'Records Stoughton & Falmouth residences (42 Warren Ave.), May 7, 1963 death in Fort Lauderdale, and First Congregational Church funeral.',
          transcript: TR['frederick-phillips-1963-globe-notice.jpg']
        },
        {
          file: 'sources/frederick-phillips-1952-golfdom-display.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1952-golfdom-display.jpg',
          title: 'F. C. Phillips, Inc. — "Phillips Spikes in New Display" (June 1952 Golfdom, p. 91)',
          year: 1952,
          type: 'newspaper',
          citation: 'Golfdom: The Business Journal of Golf, Vol. 26, No. 6, June 1952, p. 91 (MSU Turfgrass Information Center PDF p. 1)',
          sourceUrl: 'https://archive.lib.msu.edu/tic/golfd/page/1952jun91-99.pdf#page=1',
          notes: 'Trade product notice with photo of 50¢ Phillips Cam Lock Golf Spikes counter display and polyethylene packets (published 7 mos. before Jan. 1953 patent US2624128A; no personal credit).',
          transcript: TR['frederick-phillips-1952-golfdom-display.jpg']
        },
        {
          file: 'sources/frederick-phillips-1953-gazette-2624128.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1953-gazette-2624128.jpg',
          title: 'U.S. Patent 2,624,128 — Calk for Golf Shoes (Jan. 6, 1953 Official Gazette, p. 79)',
          year: 1953,
          type: 'vital',
          citation: 'Official Gazette of the United States Patent Office, Vol. 666, No. 1 (January 6, 1953), p. 79 (Archive.org leaf n45)',
          sourceUrl: 'https://archive.org/download/officialgazette666unit/page/n45.jpg',
          notes: 'Single-entry U.S. government Gazette publication for Patent 2,624,128 naming Fred C. Phillips, Stoughton, Mass., with cross-section diagram and Claim 1 for his cam-lock golf shoe calk (filed June 3, 1949, Serial No. 97,040; no manuscript autograph).',
          transcript: TR['frederick-phillips-1953-gazette-2624128.jpg']
        },
        {
          file: 'sources/frederick-phillips-1955-golfdom-camlock.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1955-golfdom-camlock.jpg',
          title: 'F. C. Phillips, Inc. — Phillips Cam Lock Golf Spikes Ad ("U.S. PAT. 2,624,128", Oct. 1955 Golfdom, p. 30)',
          year: 1955,
          type: 'newspaper',
          citation: 'Golfdom: The Business Journal of Golf, Vol. 29, No. 10, October 1955, p. 30 (MSU Turfgrass Information Center PDF p. 10)',
          sourceUrl: 'https://archive.lib.msu.edu/tic/golfd/page/1955oct21-30.pdf#page=10',
          notes: 'Illustrated ad stamping "PHILLIPS" and "U.S. PAT. 2,624,128" directly on the cam-lock spike disc — four years earlier than 1959 ads (corporate trade copy only).',
          transcript: TR['frederick-phillips-1955-golfdom-camlock.jpg']
        },
        {
          file: 'sources/frederick-phillips-1963-ftlauderdale-obit.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1963-ftlauderdale-obit.jpg',
          title: 'Fred C. Phillips Obituary — May 9, 1963 Fort Lauderdale News',
          year: 1963,
          type: 'newspaper',
          citation: 'Fort Lauderdale News (FL), Thursday, May 9, 1963, p. 14 / 14A (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/272287023/',
          notes: 'Confirms age 78, winter address at 811 N. Rio Vista Blvd., Fort Lauderdale, and death at Broward General Hospital.',
          transcript: TR['frederick-phillips-1963-ftlauderdale-obit.jpg']
        }
      ],
      sources: [
        { label: 'Massachusetts Birth Register — Frederick C. Phillips (Wilbraham, July 16, 1884, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139311-00495' },
        { label: 'Sadliers’ Catholic Directory (1884), n458 — Monson vs. Palmer Parish Locator for N. Wilbraham Baptism (Lead, Archive.org)', url: 'https://archive.org/download/SadliersCatholicDirectory1884/page/n458.jpg' },
        { label: '1900 U.S. Census — John Connors Household with Stepson Fred Phillips (15), Chicopee, MA, ED 510 Sheet 15B (Archive.org)', url: 'https://archive.org/download/12thcensusofpopu649unit/page/n709.jpg' },
        { label: '1900 MA Soundex P412 (T1051 Roll 231, Frame 65) — Fred Phillips Individual Card (Archive.org)', url: 'https://archive.org/download/soundex1900ma231/soundex1900ma231.pdf#page=65' },
        { label: '1900 MA Soundex C562 (T1051 Roll 60, Frame 1612) — John Connors Household Card (Archive.org)', url: 'https://archive.org/download/soundex1900ma060/soundex1900ma060.pdf#page=1612' },
        { label: 'Massachusetts Marriage Register — Fred C. Phillips & Ethel A. Pratt (Stoughton, Aug. 15, 1914, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132' },
        { label: 'History of Norfolk County, MA (1918), Vol. II, pp. 256–258 — Unsigned Biographical Lead (Archive.org)', url: 'https://archive.org/download/historyofnorfolk02cook/historyofnorfolk02cook.pdf#page=262' },
        { label: '1918 WWI Draft Card — Fred Camile Phillips (Sept. 12, 1918, Serial 2201, Canton Div. 35, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/6482/images/005216182_05335' },
        { label: 'MA Bank Commissioner Report (1919, PD 8 Pt. I, p. 586) — Stoughton Trust Co. Board (Archive.org)', url: 'https://archive.org/download/annualreportofba1919mass/annualreportofba1919mass.pdf#page=650' },
        { label: 'MA Bank Commissioner Report (1919, PD 8 Pt. II, p. 267) — Stoughton Co-operative Bank Negative Control (Archive.org)', url: 'https://archive.org/download/annualreportofba1919mass2/annualreportofba1919mass2.pdf#page=319' },
        { label: 'MA Commissioner of Banks Report (1920), Part II, p. 291 — Stoughton Co-operative Bank Board (Archive.org)', url: 'https://archive.org/download/annualreportofco1920mass2/annualreportofco1920mass2.pdf#page=335' },
        { label: 'MA Commissioner of Banks Report (1921), Part II, p. 320 — Stoughton Co-operative Bank Board (Archive.org)', url: 'https://archive.org/download/annualreportofcomm1921mass2/annualreportofcomm1921mass2.pdf#page=376' },
        { label: 'MA Commissioner of Banks Report (1924), Part II, p. 111 — Stoughton Trust Co. Board (Archive.org)', url: 'https://archive.org/download/annualreportofco1924mass/annualreportofco1924mass.pdf#page=135' },
        { label: '1930 U.S. Census — Fred C. & Ethel P. Phillips with Three Daughters, Warren Ave., Stoughton (ED 11-124 Sheet 22B, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel935/page/n1097.jpg' },
        { label: 'Polk’s Stoughton Directory (1930–31), p. 85 — Fred C. Phillips on Stoughton Board of Selectmen (Archive.org)', url: 'https://archive.org/download/polksstoughtonma00unse/polksstoughtonma00unse.pdf#page=137' },
        { label: 'Rand McNally Bankers Directory (1934), p. 2254 — Stoughton Trust Co. Board (F. C. Phillips, Lead, FRASER)', url: 'https://fraser.stlouisfed.org/files/docs/publications/rmbd/rmbd_1934final_16_directoriesofnationalandstatebanks.pdf#page=124' },
        { label: 'MA Commissioner of Banks Report (1936), Part III, p. 178 — Stoughton Co-operative Bank Board (Archive.org)', url: 'https://archive.org/download/annualreportofcomm1936mass/annualreportofcomm1936mass.pdf#page=208' },
        { label: 'Stoughton High School, The Semaphore (1936, pp. 10, 12, 14, Lead) — Possible Daughter Marjorie Phillips / "Marjorie Purce [sic] Phillips" (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1936stou/stoughtonhighsch1936stou.pdf#page=12' },
        { label: '1940 U.S. Census — Fred C. & Ethel Phillips, 42 Warren Ave., Stoughton (ED 11-259 Sheet 14A, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/norfolk-county/ed/11-259/m-t0627-01633-00029.jpg' },
        { label: '1940 Stoughton Enumeration District Map — Warren Ave. in ED 11-259 (Lead, NARA A3378 Roll 28 Img 140)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/ed-maps/ma/norfolk-county/m-a3378-00028-00140.jpg' },
        { label: '1942 WWII Draft Card — Fred Camile Phillips (Apr. 26, 1942, Serial U2166, Braintree Board 39, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1002/images/miusa1939b_082574-00854' },
        { label: '1950 U.S. Census — Fred C. & Ethel Phillips, 42 Warren Ave., Stoughton (ED 11-312 Sheet 31, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Massachusetts/43290879-Massachusetts-109964/43290879-Massachusetts-109964-0033.jpg' },
        { label: 'Golfdom (Oct. 1951, p. 32) — F. C. Phillips Wrench & Refill Ad, Patent-Pending (Lead, MSU TIC)', url: 'https://archive.lib.msu.edu/tic/golfd/page/1951oct31-40.pdf#page=2' },
        { label: 'Golfdom (June 1952, p. 91) — Phillips Spikes in New Display (MSU TIC)', url: 'https://archive.lib.msu.edu/tic/golfd/page/1952jun91-99.pdf#page=1' },
        { label: 'Golfdom (Oct. 1955, p. 30) — Phillips Cam Lock Golf Spikes Ad Stamping U.S. Pat. 2,624,128 (MSU TIC)', url: 'https://archive.lib.msu.edu/tic/golfd/page/1955oct21-30.pdf#page=10' },
        { label: 'U.S. Patent 1,730,684 — Fluid-Projecting Apparatus (USPTO, Oct. 8, 1929)', url: 'https://patentimages.storage.googleapis.com/5d/c5/d4/59f0abacfbdd05/US1730684.pdf' },
        { label: 'USPTO Annual Index of Patents (1929, p. 539, Index) — Fred C. Phillips, Stoughton, 1,730,684 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1929unit/indexofpatentsis1929unit.pdf#page=547' },
        { label: 'U.S. Patent 1,795,314 — Nozzle for Projecting a Fine Stream of Fluid (USPTO, Mar. 10, 1931)', url: 'https://patentimages.storage.googleapis.com/b6/a1/f8/481faf03b3d29f/US1795314.pdf' },
        { label: 'USPTO Annual Index of Patents (1931, p. 636, Index) — Fred C. Phillips, Stoughton, 1,795,314 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1931unit/indexofpatentsis1931unit.pdf#page=644' },
        { label: 'U.S. Patent 2,120,711 — Apparatus for Securing Calks to Athletic Shoe Soles (USPTO, June 14, 1938)', url: 'https://patentimages.storage.googleapis.com/b3/bc/3f/026a637b4655b3/US2120711.pdf' },
        { label: 'USPTO Annual Index of Patents (1938, p. 486, Index) — Fred C. Phillips, Stoughton, 2,120,711 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1938unit/indexofpatentsis1938unit.pdf#page=494' },
        { label: 'USPTO Annual Index of Patents (1940, p. 553, Index) — Fred C. Phillips, Stoughton, 2,194,720 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1940unit/indexofpatentsis1940unit.pdf#page=561' },
        { label: 'U.S. Patent 2,266,580 — Display Case (Henry A. Alheit, Assignor to Fred C. Phillips, USPTO, Dec. 16, 1941)', url: 'https://patentimages.storage.googleapis.com/28/76/d9/5d181e409cd4e1/US2266580.pdf' },
        { label: 'USPTO Annual Index of Patents (1941, pp. 14, 546, 914, Index) — Assignee 2,266,580 & Inventor 2,258,805 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1941unit/indexofpatentsis1941unit.pdf#page=22' },
        { label: 'USPTO Annual Index of Patents (1951, p. 589, Index) — Fred C. Phillips, Stoughton, 2,578,591 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1951unit/indexofpatentsis1951unit.pdf#page=593' },
        { label: 'Official Gazette of the U.S. Patent Office (Jan. 6, 1953, Vol. 666 No. 1, pp. xxxi, xxxix, 79) — Patent 2,624,128 Calk for Golf Shoes (Archive.org)', url: 'https://archive.org/download/officialgazette666unit/page/n45.jpg' },
        { label: 'USPTO Annual Index of Patents (1953, p. 555, Index) — Fred C. Phillips, Stoughton, 2,624,128 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1953unit/indexofpatentsis1953unit.pdf#page=559' },
        { label: 'USPTO Annual Index of Patents (1954, p. 393, Index) — Fred C. Phillips, 2,682,714 Cl. 36–59 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1954unit/indexofpatentsis1954unit.pdf#page=397' },
        { label: 'USPTO Annual Index of Patents (1955, p. 311, Index) — Fred C. Phillips, 2,722,757 Cl. 36–59 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1955unit/indexofpatentsis1955unit.pdf#page=315' },
        { label: 'USPTO Annual Index of Patents (1957, p. 579, Index) — Fred C. Phillips, 2,787,843 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1957unit/indexofpatentsis1957unit.pdf#page=583' },
        { label: 'USPTO Annual Index of Patents (1962, p. 813, Index) — Fred C. Phillips, 3,040,449 & 3,040,450 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1962unit/indexofpatentsis1962unit.pdf#page=817' },
        { label: 'Falmouth Town Report 1951, pp. 38–39 — Scranton Ave. Art. 97 (Fred C. Phillips Land, Archive.org)', url: 'https://archive.org/details/ars-1951-12-31-1/page/n38/mode/1up' },
        { label: 'Fort Lauderdale Telephone Directory (Feb. 1959, p. 127) — 705 SE 5 Ct. Lead (Library of Congress)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec06910/?sp=423' },
        { label: 'Stoughton High School, The Semaphore (1952, PDF p. 61, Lead) — Unsigned "Compliments of F. C. Phillips" (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1952stou/stoughtonhighsch1952stou.pdf#page=61' },
        { label: 'Stoughton High School, The Semaphore (1953, pp. 52 & 61) — Both "F. C. Phillips, Inc." & Bare "F. C. Phillips" Ads (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1953stou/stoughtonhighsch1953stou.pdf#page=56' },
        { label: 'Stoughton High School, The Olympian (1954, p. 72) — F. C. Phillips, Inc. Ad (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1954stou/stoughtonhighsch1954stou.pdf#page=76' },
        { label: 'Stoughton High School Class of 1955 (p. 85, Lead) — Bare "F. C. Phillips, Stoughton, Mass." Ad (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1955stou/stoughtonhighsch1955stou.pdf#page=89' },
        { label: 'Stoughton High School, Stotonian (1960, PDF p. 139) — F. C. Phillips, Inc. Athletic Spikes Ad (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1960stou/stoughtonhighsch1960stou.pdf#page=139' },
        { label: 'Stoughton High School, Stotonian (1961, PDF p. 137) — F. C. Phillips, Inc. Athletic Spikes Ad (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1961stou/stoughtonhighsch1961stou.pdf#page=137' },
        { label: 'Stoughton High School Class of 1962 (p. 139) — F. C. Phillips, Inc. Athletic Spikes Ad (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1962stou/stoughtonhighsch1962stou.pdf#page=143' },
        { label: 'Stoughton High School, Stotonian (1963, p. 137, Lead) — F. C. Phillips, Inc. Athletic Spikes Ad, Press Date Unproved (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1963stou/stoughtonhighsch1963stou.pdf#page=141' },
        { label: 'Stoughton High School, Stotonian (1964, p. 159, Lead) — Posthumous F. C. Phillips, Inc. Ad (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1964stou/stoughtonhighsch1964stou.pdf#page=163' },
        { label: 'Stoughton High School, Stotonian (1965, p. 153, Lead) — Posthumous F. C. Phillips, Inc. Ad (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1965stou/stoughtonhighsch1965stou.pdf#page=157' },
        { label: 'Stoughton High School, Stotonian (1966, p. 191, Lead) — Posthumous Bare "Compliments of F. C. Phillips" Ad (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1966stou/stoughtonhighsch1966stou.pdf#page=195' },
        { label: 'NYPL U.S. Telephone Directories Finding Aid (ReCAP 12-29922, p. 9, Index) — Fort Lauderdale Boxes 48–49 (1962–63, 1965–67, 1969)', url: 'https://nyplorg-data-archives.s3.amazonaws.com/uploads/collection/pdf_finding_aid/grdusteldir.pdf#page=11' },
        { label: 'Falmouth Town Report 1963, p. 56 — Scranton Ave. Art. 62 (Fred C. Phillips Property, Archive.org)', url: 'https://archive.org/details/falmouthtownrepo1963town/page/n63/mode/1up' },
        { label: 'Frederick T. Turkington, "The War Years in Falmouth," Spritsail 9(1) (1995), p. 10 — Ketch Kingfisher Lead (Woods Hole Museum)', url: 'https://www.woodsholemuseum.org/oldpages/sprtsl/v9n1-WarFal.pdf#page=9' },
        { label: 'Official Gazette of the U.S. Patent Office (May 19, 1964, Vol. 802 No. 3, pp. xx & 653) — Posthumous Patents 3,133,363 & 3,133,364 with Executors (Archive.org)', url: 'https://archive.org/download/officialgazette802unit/page/n837.jpg' },
        { label: 'U.S. Patent 3,133,363 & Certificate of Correction (USPTO, May/Aug. 1964)', url: 'https://patentimages.storage.googleapis.com/4f/0b/b9/bcdd209a9b9843/US3133363.pdf' },
        { label: 'USPTO Annual Index of Patents (1964, p. 714, Index) — Joint Posthumous Credit 3,133,363 & 3,133,364 (Archive.org)', url: 'https://archive.org/download/indexofpatentsis1964unit/indexofpatentsis1964unit.pdf#page=718' },
        { label: '1920 U.S. Census (Stoughton, MA, ED 269, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu724unit/14thcensusofpopu724unit.pdf#page=722' },
        { label: 'The Boston Globe — Fred C. Phillips Obituary (May 9, 1963, p. 20)', url: 'https://www.newspapers.com/image/433901511/' },
        { label: 'Fort Lauderdale News — Fred C. Phillips Notice (May 9, 1963, p. 14A)', url: 'https://www.newspapers.com/image/272287023/' }
      ]
    },
    {
      id: 'ethel-pratt',
      nextLookups: [
        "Obtain Ethel’s Florida death certificate (Dec. 14, 1966, Broward County), check NYPL ReCAP 12-29922 Fort Lauderdale telephone directories (Box 48: 1962/63/65; Box 49: 1966/67/69; no 1964) for Ethel/Mrs. Fred C./retained 811 N. Rio Vista Blvd. listings, check 1936 Stoughton High enrollment registers for daughter Marjorie Phillips, check July–August 1914 Stoughton Sentinel / News-Sentinel for composing-room notices (distinguishing Pequa Press from six competing Stoughton print offices), and inspect Norfolk deeds/probate for 630 Washington St. after George W. Pratt’s 1927 death."
      ],
      chartNotes: 'Verified by July 19, 1883 Stoughton birth register #55, March 19, 1903 Boston Globe portrait feature, May 5, 1910 Stoughton census (age 26, compositor in Job Print on Washington St.), Aug. 15, 1914 Stoughton marriage return #40 (correcting unsigned 1918 History of Norfolk County Vol. II p. 256 July 18 date; occupation printer), husband Fred C. Phillips’s signed Sept. 12, 1918 WWI & April 26, 1942 WWII draft cards (42 Warren Ave.), 1930–50 Stoughton censuses (40/42 Warren Ave.; 1930 gives "Ethel P.", unclear 1940/50 initials do not override birth "Ethel A."; 1950 lines 7–8 not sample lines), and Dec. 15, 1966 Patriot Ledger & Fort Lauderdale News obituaries. Additional context (cited only): 1901 Representative Citizens of MA (pp. 195–196, 199) lists Ethel Alice (July 19, 1883) among thirteen Pratt children (verify sibling dates against primary returns); a Stoughton Historical Society transcription of the Feb. 1, 1907 Stoughton Record lists "Ethel Pratt, Mable [Mabel] Pratt, Cora Pratt, Stella Pratt" (in 1910 birth order) on Mrs. F. M. Oxton’s Sunday school class & friends Brockton/Avon sleighing party (no original image viewed; does not prove church membership); the April 1, 1911 Stoughton poll tax list (p. 42) places parents and brothers Albert W. & pressman Harold L. at 630 Washington St., but its Pequa Press imprint does NOT prove Ethel or Harold worked at Pequa Press; 1936 Stoughton HS Semaphore (pp. 10, 12, 14: possible daughter "Marjorie Phillips", Glee Club 1–4, School Gift Committee, comic Future Flashes "Marjorie Purce [sic] Phillips—Machinist"; no parent/street stated); and NYPL ReCAP 12-29922 Fort Lauderdale directory inventory (p. 9: Box 48 holds 1962/63/65 & Box 49 holds 1966/67/69, skipping 1964 — holdings locator only, no subscriber named). Namesake exclusion: Polk’s 1930–31 Stoughton Directory p. 75 lists a distinct manufacturer Ralph W. Pratt with wife Ethel at 59 Chestnut St. (no kinship inferred; same page lists brother Albert Pratt at 630 Washington St., matching 1930 census ED 11-124 sheet 5A).',
      name: 'Ethel Alice Pratt',
      maidenName: 'Pratt',
      dates: 'July 19, 1883 – Dec. 14, 1966',
      birthYear: 1883,
      deathYear: 1966,
      birthPlace: 'Stoughton, MA',
      deathPlace: 'Fort Lauderdale, FL',
      branch: 'wormelle',
      generation: 3,
      status: 'verified',
      tagline: 'One of 12 surviving Pratt children in the 1903 Boston Globe; printer & wife of Fred C. Phillips',
      summary: 'Born July 19, 1883 in Stoughton, Massachusetts (Stoughton birth register #55), seventh of twelve surviving children of Civil War veteran and Stoughton Selectmen Chair George William Pratt and Clara Isabelle "Carrie" Pierce. Worked as a printer in Stoughton before marrying Stoughton manufacturer Fred C. Phillips on August 15, 1914 (Stoughton marriage #40, correcting secondary July 18); wintered in Fort Lauderdale for 25 years and died December 14, 1966 at Broward Hospital, Fort Lauderdale (age 83), buried Evergreen Cemetery, Stoughton.',
      tidbits: [
        {
          title: '1883 Stoughton Birth, 1910 Census (Compositor, Job Print) & 1914 Marriage Return',
          text: 'Stoughton birth entry #55 confirms her July 19, 1883 birth to farmer George W. Pratt (born Chelsea) and Clara I. Pierce (born Boston). The May 5, 1910 Stoughton census (Washington St., ED 1157 sheet 21A, line 44) enumerates 26-year-old single Ethel A. Pratt as a "Compositor, Job Print" (with younger brother Harold L. as a printing-office pressman; no employer named) — directly corroborating "Printer" on her August 15, 1914 Stoughton marriage entry #40 (which corrects July 18 in the unsigned 1918 History of Norfolk County biography).',
          confidence: 'verified'
        },
        {
          title: 'Featured in the March 19, 1903 Boston Globe Family Portrait',
          text: 'Pictured and labeled "ETHEL A." alongside her parents and 11 siblings in the March 19, 1903 Boston Globe profile ("Stoughton’s Interesting Family"), which records her exact birth date, July 19, 1883.',
          confidence: 'verified'
        },
        {
          title: 'Warren Avenue Household (1918–1950) & Stoughton Namesake Guard',
          text: 'Fred C. Phillips’s signed 1918 WWI ("Ethel Pratt Phillips, wife") and April 26, 1942 WWII ("Ethel A. Phillips") draft cards anchor the couple at 42 Warren Avenue, Stoughton, corroborated across three federal censuses: 1930 (ED 11-124 sheet 22B, entered 40 Warren Ave., with daughters Beatrice 14, Marjorie 12, Caroline 9), 1940 (ED 11-259 sheet 14A, 42 Warren Ave., H4 schooling, no clear circled-X informant mark), and 1950 (ED 11-312 sheet 31, 42 Warren Ave.). Keep Ethel (Pratt) Phillips strictly separate from the unrelated "Ralph W. & Ethel Pratt" (manufacturer, 59 Chestnut St.) printed on p. 75 of Polk’s 1930–31 Stoughton Directory.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/ethel-pratt-1883-ma-birth.jpg',
          thumb: 'sources/thumbs/ethel-pratt-1883-ma-birth.jpg',
          title: 'Ethel Alice Pratt — July 19, 1883 Stoughton, MA Birth Register',
          year: 1883,
          type: 'birth',
          citation: 'Massachusetts, Birth Records, 1840–1915 — Town of Stoughton, 1883, Entry No. 55 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139303-00319',
          notes: 'Primary birth register verifying July 19, 1883 in Stoughton, parents George W. (Chelsea) & Clara I. Pierce (Boston).',
          transcript: TR['ethel-pratt-1883-ma-birth.jpg']
        },
        {
          file: 'sources/phillips-pratt-1914-ma-marriage.jpg',
          thumb: 'sources/thumbs/phillips-pratt-1914-ma-marriage.jpg',
          title: 'Fred C. Phillips & Ethel A. Pratt — Aug. 15, 1914 Stoughton, MA Marriage',
          year: 1914,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Town of Stoughton, 1914, p. 133, Entry No. 40 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132',
          notes: 'Primary marriage return proving Aug. 15, 1914 wedding in Stoughton (occupation printer) and parents George W. Pratt & Clara Isabel Pierce.',
          transcript: TR['phillips-pratt-1914-ma-marriage.jpg']
        },
        {
          file: 'sources/george-pratt-1903-globe-family.jpg',
          thumb: 'sources/thumbs/george-pratt-1903-globe-family.jpg',
          title: 'George W. Pratt Family Portrait (with Ethel A. Pratt) — Mar. 19, 1903 Boston Globe',
          year: 1903,
          type: 'newspaper',
          citation: 'The Boston Globe, Thursday, March 19, 1903, p. 4 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/430674818/',
          notes: 'Full 14-person family portrait labeling Ethel A. Pratt alongside parents George W. and Clara Isabelle (Pierce) Pratt and recording her July 19, 1883 birth.',
          transcript: TR['george-pratt-1903-globe-family.jpg']
        },
        {
          file: 'sources/ethel-pratt-1910-stoughton-census.jpg',
          thumb: 'sources/thumbs/ethel-pratt-1910-stoughton-census.jpg',
          title: 'George W. & Clara I. Pratt Household (Ethel A., 26, Compositor) — 1910 U.S. Census (Stoughton, MA)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Stoughton, Norfolk County, MA, ED 1157, Sheet 21A, Family 468, Washington St. (NARA T624 roll 610)',
          sourceUrl: 'https://archive.org/details/13thcensus1910po610unit/page/n276/mode/1up',
          notes: 'Enumerates Ethel A. Pratt (26, single, Compositor in Job Print) on Washington St., Stoughton with parents George W. & Clara I. and seven siblings.',
          transcript: TR['ethel-pratt-1910-stoughton-census.jpg']
        },
        {
          file: 'sources/frederick-phillips-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1942-wwii-draft.jpg',
          title: 'Fred Camile Phillips WWII Draft Card (Names Ethel A. Phillips, 42 Warren Ave.) — Apr. 26, 1942',
          year: 1942,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards (Fourth Registration), 1942 — Braintree Local Board #39, Norfolk County, MA, Serial U2166 (NARA / Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/1002/images/miusa1939b_082574-00854',
          notes: 'Names "Ethel A. Phillips, 42 Warren Ave., Stoughton, Mass." as person always knowing Fred C. Phillips’s address (corroborating 1918 WWI draft card & 1930–50 Warren Ave. censuses).',
          transcript: TR['frederick-phillips-1942-wwii-draft.jpg']
        },
        {
          file: 'sources/ethel-pratt-1966-patriotledger-obit.jpg',
          thumb: 'sources/thumbs/ethel-pratt-1966-patriotledger-obit.jpg',
          title: 'Mrs. Ethel A. (Pratt) Phillips Obituary — Dec. 15, 1966 Patriot Ledger',
          year: 1966,
          type: 'newspaper',
          citation: 'The Patriot Ledger (Quincy, MA), Thursday, December 15, 1966, p. 4 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/1345232420/',
          notes: 'Confirms Dec. 14, 1966 death at Broward Hospital (age 83), Stoughton roots, three daughters including Mrs. Frederick Wormelle (Falmouth), five surviving Pratt siblings, and Evergreen Cemetery burial.',
          transcript: TR['ethel-pratt-1966-patriotledger-obit.jpg']
        },
        {
          file: 'sources/ethel-pratt-1966-ftlauderdale-obit.jpg',
          thumb: 'sources/thumbs/ethel-pratt-1966-ftlauderdale-obit.jpg',
          title: 'Mrs. Ethel A. Phillips Obituary — Dec. 15, 1966 Fort Lauderdale News',
          year: 1966,
          type: 'newspaper',
          citation: 'Fort Lauderdale News (FL), Thursday, December 15, 1966, p. 47 / 13C (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/272514486/',
          notes: 'Records 811 N. Rio Vista Blvd. residence and 25 years as a Fort Lauderdale winter resident from Stoughton, MA.',
          transcript: TR['ethel-pratt-1966-ftlauderdale-obit.jpg']
        }
      ],
      sources: [
        { label: 'Massachusetts Birth Register — Ethel Alice Pratt (Stoughton, July 19, 1883, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139303-00319' },
        { label: 'Representative Citizens of the Commonwealth of Massachusetts (1901), pp. 195–196, 199 — Pratt Family Sketch (Lead, Archive.org)', url: 'https://archive.org/download/biographicalsket01inbost/biographicalsket01inbost.pdf#page=357' },
        { label: 'Stoughton Record Transcription (Feb. 1, 1907) — Oxton Sleighing Party Listing Ethel, Mable, Cora & Stella Pratt (Lead, Stoughton Hist. Soc.)', url: 'https://www.stoughtonhistory.com/news1907.htm' },
        { label: '1910 U.S. Census — George W., Clara I. & Ethel A. Pratt, Stoughton, MA (Archive.org)', url: 'https://archive.org/details/13thcensus1910po610unit/page/n276/mode/1up' },
        { label: 'Stoughton Poll Tax List (Apr. 1, 1911), pp. 42 & 48 — 630 Washington St. & Pequa Press Context (Stoughton Hist. Soc.)', url: 'https://stoughtonhistory.com/1911-Stoughtonpolltax.pdf#page=26' },
        { label: 'Massachusetts Marriage Register — Fred C. Phillips & Ethel A. Pratt (Stoughton, Aug. 15, 1914, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132' },
        { label: 'History of Norfolk County, MA (1918), Vol. II, pp. 256–258 — Biographical Lead (Archive.org)', url: 'https://archive.org/download/historyofnorfolk02cook/historyofnorfolk02cook.pdf#page=262' },
        { label: '1918 WWI Draft Card — Fred Camile Phillips Naming Wife Ethel Pratt Phillips (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/6482/images/005216182_05335' },
        { label: '1930 U.S. Census — Fred C. & Ethel P. Phillips Household, Warren Ave., Stoughton (ED 11-124 Sheet 22B, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel935/page/n1097.jpg' },
        { label: 'Polk’s Stoughton Directory (1930–31), p. 75 — Pratt Listings & Namesake Guard (Lead, Archive.org)', url: 'https://archive.org/download/polksstoughtonma00unse/polksstoughtonma00unse.pdf#page=117' },
        { label: '1930 U.S. Census Lead — Brother Albert W. Pratt at 630 Washington St., Stoughton (ED 11-124 Sheet 5A, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel935/page/n1062.jpg' },
        { label: 'Stoughton High School, The Semaphore (1936, pp. 10, 12, 14, Lead) — Possible Daughter Marjorie Phillips / "Marjorie Purce [sic] Phillips" (Archive.org)', url: 'https://archive.org/download/stoughtonhighsch1936stou/stoughtonhighsch1936stou.pdf#page=12' },
        { label: '1940 U.S. Census — Fred C. & Ethel Phillips, 42 Warren Ave., Stoughton (ED 11-259 Sheet 14A, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/norfolk-county/ed/11-259/m-t0627-01633-00029.jpg' },
        { label: '1940 Stoughton Enumeration District Map — Warren Ave. in ED 11-259 (Lead, NARA A3378 Roll 28 Img 140)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/ed-maps/ma/norfolk-county/m-a3378-00028-00140.jpg' },
        { label: '1942 WWII Draft Card — Fred Camile Phillips Naming Ethel A. Phillips (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1002/images/miusa1939b_082574-00854' },
        { label: '1950 U.S. Census — Fred C. & Ethel Phillips, 42 Warren Ave., Stoughton (ED 11-312 Sheet 31, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Massachusetts/43290879-Massachusetts-109964/43290879-Massachusetts-109964-0033.jpg' },
        { label: 'The Boston Globe — "Stoughton’s Interesting Family" (Mar. 19, 1903, p. 4)', url: 'https://www.newspapers.com/image/430674818/' },
        { label: 'The Patriot Ledger — Mrs. Fred C. Phillips Obituary (Dec. 15, 1966, p. 4)', url: 'https://www.newspapers.com/image/1345232420/' },
        { label: 'Fort Lauderdale News — Mrs. Ethel A. Phillips Notice (Dec. 15, 1966, p. 13C)', url: 'https://www.newspapers.com/image/272514486/' },
        { label: 'NYPL U.S. Telephone Directories Finding Aid (ReCAP 12-29922, p. 9, Index) — Fort Lauderdale Boxes 48–49 (1962–63, 1965–67, 1969)', url: 'https://nyplorg-data-archives.s3.amazonaws.com/uploads/collection/pdf_finding_aid/grdusteldir.pdf#page=11' },
        { label: '1920 U.S. Census (Stoughton, MA, ED 269, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu724unit/14thcensusofpopu724unit.pdf#page=722' }
      ]
    },

    // --- Gen 3 (Green: Nacios, Domislawska, Sakosky, Pendel) ---
    {
      id: 'william-nacios-sr',
      name: 'William "Vincenty" Nacios Sr.',
      nicknames: ['Vincenty Nacios', 'Wincenty Nacios', 'Wicenty Nacios'],
      dates: 'Dec. 15, 1880 – Feb. 20, 1960',
      birthYear: 1880,
      deathYear: 1960,
      birthPlace: 'Poland (partitioned)',
      deathPlace: 'Scranton, PA',
      branch: 'nacios',
      generation: 3,
      status: 'conflict',
      tagline: 'Polish-born Throop mineworker (b. Dec. 15, 1880 per 1942 draft card), later of Scranton',
      summary: 'His signed April 27, 1942 WWII fourth-registration draft card gives exact birth date December 15, 1880 in Poland and residence at 110 Bellman St., Throop (consistent with 1930 census age 50 and 1940 age 59; William Jr.’s 1912 birth cert gives age 33 and his 1960 death cert gives 1883 / age 77). Lackawanna County marriage license index 2330 (1911, vol. 103, p. 311) records Wincenty Nacios marrying widow Mary Anna Nertupska. Died February 20, 1960 at 1258 Watson Street, Scranton.',
      tidbits: [
        {
          title: '1942 Signed Draft Card (Dec. 15, 1880) & 1911 Lackawanna Marriage License 2330',
          text: 'His April 27, 1942 draft card (Local Board 5, Dickson City) gives his own signed testimony of birth on December 15, 1880 in Poland. Lackawanna County Marriage License Index Vol. 103, p. 311 (License 2330, 1911) lists Wincenty Nacios and Mary Anna Nertupska (prior marriage ended by death 07/11/1911) — explaining both the 1912 correction "Wm Nachic → Wicenty Nacios" and the "Mary Nietupski Nacios" spouse entry on his 1960 death certificate.',
          confidence: 'verified'
        },
        {
          title: '1960 Scrantonian Tribune & Scranton Times Obits: >54 Years in Throop & Sister Julie Ann Sienkiewicz in Poland',
          text: 'Both the Feb. 21, 1960 Scrantonian Tribune (p. 19) and a separate Feb. 22, 1960 Scranton Times obituary (p. 18) confirm he lived over 54 years in Throop (pointing to c. 1905–06 arrival — whereas the April 9, 1930 census schedule actually reads "1916" [sic], conflicting with his 1912–1915 PA child records), was one of the oldest members of St. Anthony’s Church, lived his final year at 1258 Watson St., Scranton with son William Jr. (USF&G supervisor/superintendent — note the 1958 Watson St. quiet title belongs to Jr. & Jule, not Sr.), and was survived by a sister in Poland, Mrs. Julie Ann Sienkiewicz.',
          confidence: 'verified'
        },
        {
          title: '1910 Throop Census Boarder Lead (Victor & Mary Nietupski Household)',
          text: 'On May 13, 1910 (Throop ED 142 sheet 43B, Family 750, line 64), a single Russian-Polish coal mine laborer recorded as "William Nutchias" [or Natchias, age overwritten 24/26, immig. 1904, Al] boarded directly inside the household of Victor & Mary Netopsky [Nietupski] — fourteen months before Wincenty Nacios licensed to marry widowed Mary Anna Nertupska (1911 #2330). Treat strictly as a strong lead pending corroboration, as his age and 1904 arrival diverge from William Sr.’s Dec. 15, 1880 draft DOB and the 1930 census arrival entry ("1916" [sic]).',
          confidence: 'strong-lead'
        },
        {
          title: 'Infant Children Anna (1914–1915) & Antoni (d. Jan. 3, 1916) at 110 Bellman St.',
          text: 'PA death cert 28336 (Anna Nacies, Mar. 22, 1915, age 2m 23d, informant Wicenty Nacies, mother Mary Domyslowska) and PA death cert 8856 (Antoni Nacies, Jan. 3, 1916) document two infant children alongside surviving son William Jr. at 110 Bellman St., Throop.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/mary-domislawska-1910-census.pdf',
          title: 'Victor & Mary Netopsky [Nietupski] Household with Boarder William Nutchias/Natchias — 1910 U.S. Census (Lead)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 142, Sheet 43B, Family 750, lines 60–64 (NARA T624 roll 1358)',
          sourceUrl: 'https://archive.org/download/13thcensus1910po1358unit/13thcensus1910po1358unit.pdf#page=415',
          notes: 'Candidate boarder "William Nutchias/Natchias" (single Polish coal laborer, age overwritten 24/26, immig. 1904) inside Victor & Mary Nietupski’s Throop household — unconfirmed lead.',
          transcript: TR['mary-domislawska-1910-census.pdf']
        },
        {
          file: 'sources/william-nacios-jr-1912-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/william-nacios-jr-1912-pa-birth-cert.jpg',
          title: 'William Nacios Jr. Birth Cert (Father Corrected to Wicenty Nacios) — July 11, 1912',
          year: 1912,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County, File No. 110847 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04309',
          notes: 'Records father corrected from "Wm Nachic" to "Wicenty Nacios" (age 33, Poland, miner) with wife Mary Domalofski on Belmont [Bellman] St., Throop.',
          transcript: TR['william-nacios-jr-1912-pa-birth-cert.jpg']
        },
        {
          file: 'sources/anna-nacios-1915-pa-death-cert.jpg',
          thumb: 'sources/thumbs/anna-nacios-1915-pa-death-cert.jpg',
          title: 'Anna Nacies PA Death Cert (Informant Wicenty Nacies & Mary Domyslowska) — Mar. 22, 1915',
          year: 1915,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Throop, Lackawanna County, File No. 28336 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/41381_620305176_0829-01563',
          notes: 'Names father and informant Wicenty Nacies at 110 Bellman St., Throop, and mother Mary Domyslowska (undertaker Frank Kapalski, Dickson Cemetery).',
          transcript: TR['anna-nacios-1915-pa-death-cert.jpg']
        },
        {
          file: 'sources/william-nacios-sr-1942-wwii-draft.jpg',
          thumb: 'sources/thumbs/william-nacios-sr-1942-wwii-draft.jpg',
          title: 'William Nacios Sr. — Apr. 27, 1942 WWII Draft Card (DOB Dec. 15, 1880)',
          year: 1942,
          type: 'military',
          citation: 'U.S., WWII Draft Registration Cards (Fourth Registration), 1942 — Lackawanna County Local Board No. 5, Dickson City, PA (NARA / Fold3)',
          sourceUrl: 'https://www.fold3.com/file/289945811',
          notes: 'Signed registration supplying exact birth date Dec. 15, 1880 in Poland, 110 Bellman St. Throop address, and physical description.',
          transcript: TR['william-nacios-sr-1942-wwii-draft.jpg']
        },
        {
          file: 'sources/william-nacios-sr-1960-scranton-obit.jpg',
          thumb: 'sources/thumbs/william-nacios-sr-1960-scranton-obit.jpg',
          title: 'William Nacios Sr. — Feb. 21, 1960 Scrantonian Tribune Obituary',
          year: 1960,
          type: 'newspaper',
          citation: 'The Scrantonian Tribune (Scranton, PA), Feb. 21, 1960, p. 19 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/529356087/?article=411f247e-26fb-4a97-b8d7-a021d5c3cbf5',
          notes: 'The notice calls William one of the oldest members of St. Anthony’s and names his son and sister Julie Ann Sienkiewicz in Poland.',
          transcript: TR['william-nacios-sr-1960-scranton-obit.jpg']
        },
        {
          file: 'sources/william-nacios-sr-1960-pa-death-cert.jpg',
          thumb: 'sources/thumbs/william-nacios-sr-1960-pa-death-cert.jpg',
          title: 'William Nacios Sr. — Feb. 20, 1960 Pennsylvania Certificate of Death',
          year: 1960,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Scranton, Lackawanna County (Feb. 20, 1960)',
          notes: 'Records death on Feb. 20, 1960 in Scranton, PA (1258 Watson St.), occupation retired mineworker, and burial at St. Anthony’s Cemetery, Dickson City.',
          transcript: TR['william-nacios-sr-1960-pa-death-cert.jpg']
        },
        {
          file: 'sources/mary-domislawska-nacios-1930-pa-death-cert.jpg',
          thumb: 'sources/thumbs/mary-domislawska-nacios-1930-pa-death-cert.jpg',
          title: 'Mary (Domislawska) Nacios — Nov. 11, 1930 PA Death Cert (Vincenty Nacios & Joseph Domislawski)',
          year: 1930,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Throop, Lackawanna County (Nov. 11, 1930)',
          notes: 'Names Vincenty Nacios as husband and informant at 110 Bellman Street.',
          transcript: TR['mary-domislawska-nacios-1930-pa-death-cert.jpg']
        },
        {
          file: 'sources/william-nacios-1930-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1930-census.jpg',
          title: 'William & Mary Nacios (110 Bellman St., Throop) — 1930 U.S. Census',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 35-202, Sheet 11A, lines 33–35, 110 Bellman St. (NARA T626 roll 2055, frame n783)',
          sourceUrl: 'https://archive.org/download/fifteenthcensus00reel2055/page/n783.jpg',
          notes: 'Enumerated April 9, 1930 as head of household (age 50, Na, arrival entered as "1916" [sic]) at 110 Bellman St., Throop with wife Mary (53, arrival 1903, Na) and absent son William Jr. (17, marked "AB", attending school).',
          transcript: TR['william-nacios-1930-census.jpg']
        },
        {
          file: 'sources/william-nacios-1940-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1940-census.jpg',
          title: 'William Nacios Sr., William Jr. & Julia — 1940 U.S. Census (Throop, PA)',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA T627)',
          notes: 'Widowed William Nacios Sr. residing in Throop with son William Jr. and daughter-in-law Julia (Sakosky) Nacios.',
          transcript: TR['william-nacios-1940-census.jpg']
        },
        {
          file: 'sources/anna-nacios-1914-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/anna-nacios-1914-pa-birth-cert.jpg',
          title: 'Anna Nacios — Dec. 26, 1914 Pennsylvania Certificate of Birth (Throop, PA)',
          year: 1914,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County (Dec. 26, 1914)',
          notes: 'Anna’s parents William and Mary are both listed as born in Russia. The later census gives Poland.',
          transcript: TR['anna-nacios-1914-pa-birth-cert.jpg']
        }
      ],
      chartNotes: 'Signed 1942 draft card supplies Dec. 15, 1880 (agreeing with 1930/1940 census ages; full-frame April 9, 1930 NARA T626 r2055 ED 35-202 sheet 11A frame n783 at 110 Bellman St. actually reads arrival "1916" [sic — conflicting with 1912–15 PA births & >54 yrs in Throop], citizenship "Na" [per 1930 Instructions pp. 30–31, §§178–181], and son William Jr. marked "AB" / absent attending school [§§56, 58, 68]; on public 1940 NARA sheet 11A, 110 Bellman St., William Sr. is marked circled-X respondent, and neighbor John Cimoch 66 & Anthony 26 at 112 Bellman match 1920 neighbor John 46 & son 6 on ED 204 sheet 4A — supporting the block identification for the uncertain 1920 Bellman St. household indexed on 1920 PA Soundex N220, M1584 r462 pp. 1676–1677 as surname resembling "Nachuz", head & son "W…centi…" [Wicentin/Wiecentin vs. clear "William" on l. 9 — do NOT silently transcribe l. 16 as William!], head 42 Na, wife "Hannah" 44 [Al on card vs. overwritten schedule cell conflicting w/ 1920 enumerator instructions p. 29 §130], son 8 PA vs. 7, house N.R./X — leaving identity open). Sanborn & Census-rule test (cited-only leads; maps name no residents & prove no title/occupancy/membership): May 1912 Throop Sanborn Sheet 1 explicitly warns its house numbers are arbitrary (do NOT place the family at 1912 label 110!); comparing May 1912 Sheet 3 (Block 11) with 1925 Throop Sanborn Sheet 73 (Block 12) aligns 1912 arbitrary 104 with 104 / 110 Bellman (between 103/108 & 105/112, showing one frame dwelling D with NO separate rear dwelling, plus Polish Catholic church/rectory -> St. Anthony’s Polish R.C. Church on Rebecca), and 1920 Census Instructions pp. 24–25 (§§93, 97–99) prescribe "front number + rear" for unnumbered rear houses vs. "X" for unnumbered nonfarm dwellings — so X offers NO affirmative evidence for "110 rear." Original 1960 PA death cert 16244 (frame 4393) gives 1883 overwritten, spouse "Mary Metupski Nacios" (box 10), father "William Nacios" (box 13), mother "Dont Know" (box 14), and informant William Jr. (correcting misleading indexed parents). Unconfirmed leads cited only: (1) 1910 Throop ED 142 sheet 43B boarder "William Nutchias/Natchias" in Victor & Mary Nietupski’s household; (2) Aug. 3, 1916 Scranton Times p. 7 & Aug. 4 Republican bail-surety list ("Vincent Nacios, Boulevard Ave."); (3) Podlaskie/Korycin/Janów Geneteka & parish inventory leads for possible sister Julianna Nacios: 1907 act 5 to Wiktor Pośpiech (parents Andrzej & Zuzanna Burzyńska), Mar. 2, 1919 act 19 at Kumiała to Wincenty Sienkiewicz (other surname Nacios, parents Andrzej & Zuzanna Kropiwnicka), 1908–18 Kumiała Pośpiech deaths, collateral Janów/Korycin rows (1865 Janów m. 51 Andrzej Nacios & Zuzanna Burzyńska, 1867 Antoni b. 130, 1896 Korycin/Kumiała Michał m. 30; distinct 1869 Zuzanna parents Jan & Magdalena Kropiwnicka — does NOT resolve 1919 maternal surname Kropiwnicka; no William/Wincenty), Kumiała/Korycin deaths Andrzej (Mar. 3, 1903, act 33, age 60) & Zuzanna Nacios / Burzyńska (June 5, 1908, act 60, age 73 — no spouses named; ages diverge slightly from 1865), and Rody Grodzieńskie inventory locating the 1926 Korycin household register at LVIA 694/5/1778 (paid order; 1909 lacks call number; uninspected — note conflicting maternal surnames, father Andrzej vs. William in box 13, and two distinct men named Wincenty; provisional only!).',
      nextLookups: [
        'Inspect Lackawanna County marriage docket roll 12922 (PHMC p. 4 crosswalk for 1911 Vol. 103, p. 311, #2330: Wincenty Nacios & Mary Anna Nertupska), 1915–25 Throop assessment books / deeds for Bellman St. between Pancoast & Rebecca (checking neighbor John Cimoch at 112 under Nacies/Nacios/Nachic/Nachuz), and Middle District of PA (Scranton) naturalization declarations/petitions (NARA 573390 / 580015, c. 1919 — browse both Soundex N220 & N200!) plus ship lists to test Kumiała, Korycin, or Janów independently of Julianna.',
        'Check Białystok Archdiocesan Archive (AMAB, Sokółka deanery files 1.1.418 & 1.1.421 near Dec. 1880 and 1.1.427 for 1883 — covering the 1864–90 Geneteka Korycin birth gap), obtain Korycin death acts 1903 #33 (Andrzej) & 1908 #60 (Zuzanna) for informants/survivors, consider ordering the 1926 Korycin parish household register (LVIA 694/5/1778) for Kumiała Julianna Sienkiewicz / Pośpiech / Nacios entries, and check the Aug. 3, 1916 Lackawanna recognizance docket.'
      ],
      sources: [
        { label: '1910 U.S. Census — Victor & Mary Netopsky with Boarder William Nutchias/Natchias, Throop (Archive.org)', url: 'https://archive.org/download/13thcensus1910po1358unit/13thcensus1910po1358unit.pdf#page=415' },
        { label: 'Throop Sanborn Fire Insurance Map (May 1912, Sheet 1, Lead) — Arbitrary House-Number Warning & Street Index (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/17015/' },
        { label: 'Throop Sanborn Fire Insurance Map (May 1912, Sheet 3, Lead) — Arbitrary Bellman St. Block 11 & Polish Church (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/17017/' },
        { label: '1920 U.S. Census Lead — Bellman St., Throop ED 204 Sheet 4A ("W…centi…" & Hannah, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu1581unit/14thcensusofpopu1581unit.pdf#page=804' },
        { label: '1920 U.S. Census Instructions to Enumerators (pp. 24–25, §§93, 97–99, Lead) — Unnumbered "X" vs. Rear-House Rule (Census Bureau)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1920instructions.pdf#page=13' },
        { label: '1920 PA Soundex N220 Lead (M1584 Roll 462, pp. 1676–1677) — "Nachuz", Bellman St., Throop (Archive.org)', url: 'https://archive.org/download/soundex1920pa462/soundex1920pa462.pdf#page=1676' },
        { label: 'Throop Sanborn Fire Insurance Map (1925, Sheet 73, Lead) — 104/110 Bellman (Single Dwelling), St. Anthony’s & Wilson School (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/29338/' },
        { label: '1930 U.S. Census — William & Mary Nacios (110 Bellman St., Throop, ED 35-202 Sh. 11A, NARA T626 r2055 n783)', url: 'https://archive.org/download/fifteenthcensus00reel2055/page/n783.jpg' },
        { label: '1930 U.S. Census Instructions to Enumerators (pp. 10–13 & 30–31, §§56, 58, 68, 178–181, Lead) — Absentee "AB", First Arrival & Citizenship Rules (Census Bureau)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1930instructions.pdf#page=11' },
        { label: '1940 U.S. Census (Public NARA Sheet 11A) — William Nacios Sr. Marked Respondent at 110 Bellman St., Throop', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/lackawanna-county/ed/35-140/m-t0627-03527-00449.jpg' },
        { label: 'The Scranton Times — Bail Surety Lead: "Vincent Nacios, Boulevard Ave., Throop" (Aug. 3, 1916, p. 7)', url: 'https://www.newspapers.com/image/533928885/' },
        { label: '1942 WWII Draft Card — William Nacios (Lackawanna Co., Fold3)', url: 'https://www.fold3.com/file/289945811' },
        { label: 'Pennsylvania Birth Cert 110847 (July 11, 1912) — William Nacios (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04309' },
        { label: 'Pennsylvania Death Cert 28336 (Mar. 22, 1915) — Anna Nacies (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/41381_620305176_0829-01563' },
        { label: 'Pennsylvania Death Cert 16244 (Feb. 20, 1960, Original Box 10/13/14 Review) — William Nacios Sr. (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/42410_2421401759_0487-04393' },
        { label: 'Lackawanna County Marriage License Index Vol. 103, p. 311 (1911 #2330, PAGenWeb)', url: 'https://lackawanna.pagenweb.org/marriages/marriage412.html' },
        { label: 'PHMC Lackawanna County Digitized Marriage Docket Roll Guide p. 4 — Roll 12922 for 1911 Vol. 103 #2330 (PA State Archives)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/Lackawanna.pdf#page=4' },
        { label: 'Geneteka Index Lead — Janów 1865–69 & Korycin 1896 Nacios Entries (Andrzej & Zuzanna Burzyńska vs. Kropiwnicka, rid=6355)', url: 'https://geneteka.genealodzy.pl/index.php?op=gt&lang=pol&bdm=S&w=10pl&rid=6355&search_lastname=Nacios&search_name=&search_lastname2=&search_name2=&from_date=1860&to_date=1869' },
        { label: 'Geneteka Index Lead — Kumiała / Korycin Deaths 1903 (#33 Andrzej) & 1908 (#60 Zuzanna Nacios / Burzyńska, rid=5165)', url: 'https://geneteka.genealodzy.pl/index.php?op=gt&lang=pol&bdm=D&w=10pl&rid=5165&search_lastname=Nacios&search_name=&search_lastname2=&search_name2=&from_date=1860&to_date=1924' },
        { label: 'Geneteka Index Lead — Korycin Marriages 1907 (#5) & 1919 (#19): Julianna Nacios / Pośpiech / Sienkiewicz', url: 'https://geneteka.genealodzy.pl/index.php?op=gt&lang=pol&bdm=S&w=10pl&rid=S&search_lastname=Nacios&search_name=Julianna&search_lastname2=&search_name2=&from_date=1880&to_date=1928' },
        { label: 'Geneteka Index Lead — Kumiała / Korycin Pośpiech Deaths (1908, 1909, 1918)', url: 'https://geneteka.genealodzy.pl/index.php?op=gt&lang=pol&bdm=D&w=10pl&rid=D&search_lastname=Pospiech&search_name=Wiktor&search_lastname2=&search_name2=&from_date=1907&to_date=1919' },
        { label: 'Rody Grodzieńskie Inventory Lead — Korycin Parish Household Registers (1926 LVIA 694/5/1778 & Unnumbered 1909 Reference)', url: 'https://www.rodygrodzienskie.pl/udostepnianie/udostepnianie-spisy-wiernych-parafii-rzymsko-katolickich-z-xx-wieku/' },
        { label: 'Białystok Archdiocesan Archive Inventory (AMAB Part 3, pp. 1–5) — Janów & Korycin 1879–1884 Files (Lead)', url: 'https://arch.apogelion.pl/wp-content/uploads/2026/01/Zespo%CC%81%C5%82%201.%20KMB-Archiwum%20Metryczne%20%28cz.%203%29.pdf#page=2' },
        { label: 'The Scrantonian Tribune Obituary — William Nacios Sr. (Feb. 21, 1960, p. 19)', url: 'https://www.newspapers.com/image/529356087/?article=411f247e-26fb-4a97-b8d7-a021d5c3cbf5' },
        { label: 'The Scranton Times Obituary — William Nacios Sr. (Feb. 22, 1960, p. 18)', url: 'https://www.newspapers.com/image/534216314/' }
      ]
    },
    {
      id: 'mary-domislawska',
      name: 'Mary Domislawska',
      maidenName: 'Domisławska',
      nicknames: ['Mary Domyslowska', 'Mary Anna Nertupska'],
      dates: 'Aug. 1882 – Nov. 11, 1930',
      birthYear: 1882,
      deathYear: 1930,
      birthPlace: 'Poland (partitioned)',
      deathPlace: 'Throop, PA',
      branch: 'nacios',
      generation: 3,
      status: 'conflict',
      tagline: 'Mary (Domyslowska) Nacios of 110 Bellman St., Throop; strong evidence of prior Nietupski marriage',
      summary: 'Mary’s 1930 death certificate names father Joseph Domislawski and records August 1882 / age 48 (vs. age 35 on William Jr.’s 1912 birth cert and 53 on the 1930 census). Daughter Anna’s 1915 death cert (file 28336) explicitly records her maiden name as "Mary Domyslowska" at 110 Bellman St., matching the exact surname and street on the 1910 death cert (file 60613) of infant Wicktor Nietupski — corroborated by 1911 Lackawanna marriage license 2330 ("Wincenty Nacios & Mary Anna Nertupska", prior marriage ended by death).',
      tidbits: [
        {
          title: 'Prior Nietupski Marriage Evidence (1910–1915 PA Certificates & 1911 License 2330)',
          text: 'Four independent Lackawanna records converge: (1) PA death cert 60613 (June 3, 1910, Bellman St., Throop) names "Mary Domyslawska" and "Wicktor Nietupski" as parents of 2-year-old Wicktor Nietupski; (2) PA death cert 70054 (July 13, 1911, Pancoast Mines premature blast) names informant "Mary Nietopski" of Throop (same undertaker Frank Kapalski as Anna Nacies 1915); (3) 1911 Lackawanna License 2330 (Vol. 103, p. 311) records Wincenty Nacios & widow Mary Anna Nertupska (prior marriage ended by death 07/11/1911); and (4) Anna Nacies’s 1915 death cert (110 Bellman St.) again gives "Mary Domyslowska," explaining "Mary Nietupski Nacios" on William Sr.’s 1960 death certificate.',
          confidence: 'strong-lead'
        },
        {
          title: 'Wigry Parish 1898 Index Lead vs. 1910 Throop Census ("5 Years Married")',
          text: 'The May 13, 1910 Throop census (ED 142 sheet 43B, Family 750) enumerates Victor & Mary Netopsky [Nietupski] (both 38, immig. 1901/1902, 2-year-old son Victor — three weeks before PA death cert 60613) as married 5 years (c. 1905) in their first marriage, directly conflicting with the public Geneteka Wigry 1898 marriage act 32 index ("Wiktor Nietupski & Marianna Domysłowski"). Treat Wigry strictly as an unverified lead until original act 32, AP Suwałki supplements (63/167/0/2/56), and Lackawanna application #2330 are inspected.',
          confidence: 'conflict'
        }
      ],
      documents: [
        {
          file: 'sources/mary-domislawska-1910-census.pdf',
          title: 'Victor & Mary Netopsky [Nietupski] Household (Son Victor 2 & Boarder William) — 1910 U.S. Census',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 142, Sheet 43B, Family 750, lines 60–64 (NARA T624 roll 1358)',
          sourceUrl: 'https://archive.org/download/13thcensus1910po1358unit/13thcensus1910po1358unit.pdf#page=415',
          notes: 'Primary census of Victor (38), Mary (38, married 5 yrs., 1 child born/living), and 2-year-old son Victor three weeks before June 3, 1910 death cert 60613; boarder William Nutchias/Natchias remains a lead.',
          transcript: TR['mary-domislawska-1910-census.pdf']
        },
        {
          file: 'sources/mary-domislawska-1910-pa-nietupski-death.jpg',
          thumb: 'sources/thumbs/mary-domislawska-1910-pa-nietupski-death.jpg',
          title: 'Wicktor Nietupski PA Death Cert (Mother Mary Domyslawska, Bellman St.) — June 3, 1910',
          year: 1910,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Throop, Lackawanna County, File No. 60613 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/41381_645856_0500-00885',
          notes: 'Candidate prior-marriage child on Bellman St., Throop naming mother "Mary Domyslawska" and father "Wicktor Nietupski" (Russia), undertaker Frank Kapalski.',
          transcript: TR['mary-domislawska-1910-pa-nietupski-death.jpg']
        },
        {
          file: 'sources/william-nacios-jr-1912-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/william-nacios-jr-1912-pa-birth-cert.jpg',
          title: 'William Nacios Jr. Birth Cert (Mother Mary Domalofski) — July 11, 1912',
          year: 1912,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County, File No. 110847 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04309',
          notes: 'Records mother’s maiden name as "Mary Domalofski" (age 35, Poland; 3rd child, 3 living) alongside father Wicenty Nacios on Belmont [Bellman] St.',
          transcript: TR['william-nacios-jr-1912-pa-birth-cert.jpg']
        },
        {
          file: 'sources/anna-nacios-1915-pa-death-cert.jpg',
          thumb: 'sources/thumbs/anna-nacios-1915-pa-death-cert.jpg',
          title: 'Anna Nacies PA Death Cert (Mother Mary Domyslowska) — Mar. 22, 1915',
          year: 1915,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Throop, Lackawanna County, File No. 28336 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/41381_620305176_0829-01563',
          notes: 'Records mother’s maiden name verbatim as "Mary Domyslowska" (Russia) with father/informant Wicenty Nacies at 110 Bellman St., Throop.',
          transcript: TR['anna-nacios-1915-pa-death-cert.jpg']
        },
        {
          file: 'sources/william-nacios-sr-1960-pa-death-cert.jpg',
          thumb: 'sources/thumbs/william-nacios-sr-1960-pa-death-cert.jpg',
          title: 'William Nacios Sr. — Feb. 20, 1960 Pennsylvania Certificate of Death',
          year: 1960,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Scranton, Lackawanna County (Feb. 20, 1960)',
          notes: 'Records death on Feb. 20, 1960 in Scranton, PA (1258 Watson St.), naming spouse "Mary Nietupski [or Metupski] Nacios."',
          transcript: TR['william-nacios-sr-1960-pa-death-cert.jpg']
        },
        {
          file: 'sources/mary-domislawska-nacios-1930-pa-death-cert.jpg',
          thumb: 'sources/thumbs/mary-domislawska-nacios-1930-pa-death-cert.jpg',
          title: 'Mary (Domislawska) Nacios — Nov. 11, 1930 PA Death Cert (Vincenty Nacios & Joseph Domislawski)',
          year: 1930,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Throop, Lackawanna County (Nov. 11, 1930)',
          notes: 'Mary died November 11, 1930, age 48 according to the return. The informant gives Poland for Mary and her father Joseph Domislawski.',
          transcript: TR['mary-domislawska-nacios-1930-pa-death-cert.jpg']
        },
        {
          file: 'sources/william-nacios-1930-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1930-census.jpg',
          title: 'William & Mary Nacios (110 Bellman St., Throop) — 1930 U.S. Census',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 35-202, Sheet 11A, lines 33–35, 110 Bellman St. (NARA T626 roll 2055, frame n783)',
          sourceUrl: 'https://archive.org/download/fifteenthcensus00reel2055/page/n783.jpg',
          notes: 'Enumerated April 9, 1930 at 110 Bellman St., Throop (age 53, Poland, arrival 1903, Na, cannot read/write or speak English) with husband William Sr. and absent son William Jr. ("AB") seven months before her Nov. 11, 1930 passing.',
          transcript: TR['william-nacios-1930-census.jpg']
        },
        {
          file: 'sources/anna-nacios-1914-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/anna-nacios-1914-pa-birth-cert.jpg',
          title: 'Anna Nacios — Dec. 26, 1914 Pennsylvania Certificate of Birth (Throop, PA)',
          year: 1914,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County (Dec. 26, 1914)',
          notes: 'Documents Mary as mother on daughter Anna Nacios’s Dec. 26, 1914 Throop birth certificate.',
          transcript: TR['anna-nacios-1914-pa-birth-cert.jpg']
        }
      ],
      chartNotes: 'Maiden name Domyslowska/Domalofski verified on 1912 & 1915 PA vital returns (and spouse entry "Mary Metupski Nacios" verified in box 10 of William Sr.’s original 1960 death cert 16244); 1910 Throop census (ED 142 sheet 43B: Victor & Mary Netopsky, married 5 yrs., son Victor 2) strengthens the prior Nietupski marriage while conflicting with the Wigry 1898 lead. Full-frame April 9, 1930 Throop census (ED 35-202 sheet 11A, T626 r2055 n783, 110 Bellman St.) records Mary age 53, arrival "1903" (vs. 1902 in 1910), citizenship "Na" (derivative citizenship possible under pre-Sept. 22, 1922 rules per 1930 Instructions pp. 30–31, §§178–181), "No" for both reading/writing & speaking English, and son William Jr. marked "AB" / absent attending school (§§56, 58, 68). Additional unconfirmed leads cited only: (1) Geneteka Wigry 1871 birth act 151 ("Marianna Domysławski", B 13519374 — parents/locality blank; compatible with May 1910 age 38 vs. Aug. 1882 on 1930 death cert; JZI notes Wigry Duplikaty gap in 1871 & 1894–98) & Wigry 1868 marriage act 13 (S 2125064, rid=467: Józef Domysławski & Anna Pacewicz — parents blank; AP Suwałki 63/167/0/1/79 & supplements 63/167/0/2/32; strictly unlinked candidate until actual registers/supplements & 1882 register 63/167/0/1/90 film 1457247 are inspected); (2) 1920 Throop Bellman St. lead (ED 204 sheet 4A & 1920 PA Soundex N220, M1584 r462 pp. 1676–1677: surname resembling "Nachuz", head & son "W…centi…", wife "Hannah" 44 [Al on card vs. overwritten schedule cell conflicting w/ 1920 enumerator instructions p. 29 §130], house N.R./X between 110 & 108 — unverified!); (3) Sanborn & Census-rule test (maps name no residents & prove no occupancy/title/sacrament): May 1912 Throop Sanborn Sheet 1 explicitly warns 1912 house numbers are arbitrary (do NOT identify 1912 label 110 as their house), May 1912 Sheet 3 (Block 11) arbitrary 104 aligns with 104 / 110 Bellman on 1925 Sheet 73 (Block 12, showing one frame dwelling D with NO separate rear dwelling, plus St. Anthony’s Polish R.C. Church on Rebecca), and 1920 Census Instructions pp. 24–25 (§§93, 97–99) prescribe "front number + rear" vs. "X" — so X gives NO affirmative evidence for "110 rear" (also note 1907–08 & 1915–16 PA birth index OCR/image screenings yielded no Victor Nietupski or Antoni Nacios return, without excluding omitted/differently indexed entries).',
      nextLookups: [
        'Inspect Lackawanna County marriage docket roll 12922 (PHMC p. 4 crosswalk for 1911 Vol. 103, p. 311, #2330 — testing Metupski/Nertupska/Nietupska spellings, former spouse death date, officiant, and signatures/marks), 1915–25 Throop assessment books / Bellman St. deeds, and AP Suwałki Wigry 1898 marriage supplements (63/167/0/2/56, for an attached birth extract testing father Joseph), 1882 birth register (63/167/0/1/90, film 1457247), 1871 birth act 151, and 1868 marriage register 63/167/0/1/79 & supplements 63/167/0/2/32 (Józef Domysławski & Anna Pacewicz) before asserting Wigry origin or parents.'
      ],
      sources: [
        { label: '1910 U.S. Census — Victor & Mary Netopsky Household, Throop, PA (Archive.org)', url: 'https://archive.org/download/13thcensus1910po1358unit/13thcensus1910po1358unit.pdf#page=415' },
        { label: 'Throop Sanborn Fire Insurance Map (May 1912, Sheet 1, Lead) — Arbitrary House-Number Warning & Street Index (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/17015/' },
        { label: 'Throop Sanborn Fire Insurance Map (May 1912, Sheet 3, Lead) — Arbitrary Bellman St. Block 11 & Polish Church (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/17017/' },
        { label: '1920 U.S. Census Lead — Bellman St., Throop ED 204 Sheet 4A ("W…centi…" & Hannah, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu1581unit/14thcensusofpopu1581unit.pdf#page=804' },
        { label: '1920 U.S. Census Instructions to Enumerators (pp. 24–25, §§93, 97–99, Lead) — Unnumbered "X" vs. Rear-House Rule (Census Bureau)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1920instructions.pdf#page=13' },
        { label: '1920 PA Soundex N220 Lead (M1584 Roll 462, pp. 1676–1677) — "Nachuz" & Hannah, Bellman St., Throop (Archive.org)', url: 'https://archive.org/download/soundex1920pa462/soundex1920pa462.pdf#page=1676' },
        { label: 'Throop Sanborn Fire Insurance Map (1925, Sheet 73, Lead) — 104/110 Bellman (Single Dwelling) & St. Anthony’s Church (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/29338/' },
        { label: '1930 U.S. Census — William & Mary Nacios (110 Bellman St., Throop, ED 35-202 Sh. 11A, NARA T626 r2055 n783)', url: 'https://archive.org/download/fifteenthcensus00reel2055/page/n783.jpg' },
        { label: '1930 U.S. Census Instructions to Enumerators (pp. 10–13 & 30–31, §§56, 58, 68, 178–181, Lead) — Absentee "AB", First Arrival & Citizenship Rules (Census Bureau)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1930instructions.pdf#page=11' },
        { label: 'Pennsylvania Death Cert 60613 — Wicktor Nietupski (June 3, 1910, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/41381_645856_0500-00885' },
        { label: 'Pennsylvania Death Cert 70054 — Wiktor Nietopski (July 13, 1911, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/41381_645856_0504-03048' },
        { label: 'Pennsylvania Birth Cert 110847 — William Nacios (July 11, 1912, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04309' },
        { label: 'Pennsylvania Death Cert 28336 — Anna Nacies (Mar. 22, 1915, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/41381_620305176_0829-01563' },
        { label: 'Lackawanna County Marriage License Index Vol. 103, p. 311 (1911 #2330, PAGenWeb)', url: 'https://lackawanna.pagenweb.org/marriages/marriage412.html' },
        { label: 'PHMC Lackawanna County Digitized Marriage Docket Roll Guide p. 4 — Roll 12922 for 1911 Vol. 103 #2330 (PA State Archives)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/Lackawanna.pdf#page=4' },
        { label: 'Geneteka Index Lead — Wigry 1868 Marriage Act 13 (Józef Domysławski & Anna Pacewicz, S 2125064, Unlinked Candidate, rid=467)', url: 'https://geneteka.genealodzy.pl/index.php?op=gt&lang=pol&bdm=S&w=10pl&rid=467&search_lastname=Domyslawska&search_name=&search_lastname2=&search_name2=&from_date=1847&to_date=1898' },
        { label: 'Geneteka Index Lead — Wigry 1871 Birth Act 151 (Marianna Domysławski, B 13519374)', url: 'https://geneteka.genealodzy.pl/index.php?op=gt&lang=pol&bdm=B&w=10pl&rid=B&search_lastname=Domyslawska&search_name=Marianna&search_lastname2=&search_name2=&from_date=1870&to_date=1885' },
        { label: 'Geneteka Index Lead — Wigry 1898 Marriage Act 32 (Nietupski–Domysłowski)', url: 'https://geneteka.genealodzy.pl/index.php?op=gt&lang=pol&bdm=S&w=10pl&rid=S&search_lastname=Nietupski&search_name=Wiktor&search_lastname2=Domyslawska&search_name2=&pair=1&from_date=1888&to_date=1910' }
      ]
    },
    {
      id: 'michael-sakosky',
      nextLookups: [
        "Retrieve Lackawanna County marriage docket roll 10585 (PHMC p. 4 crosswalk for July 1901 Vol. 57, p. 193, #22493: Michael Sukorski of Dunmore & Theresa Pendall of Pittston; Ancestry 61381 Lackawanna browse starts 1926) for original signatures and Austro-Hungarian village, plus NEPGS parish inventories spanning 1901 (distinct St. John the Baptist PITT Marr. 1894–1917 & Holy Ghost OLYPH Marr. 1889–1907) and Throop St. John the Baptist (THRO Death 1906–76, Bapt. 1906–25 [check after Nov. 15, 1907 for Margaret], Marr. 1906–82) / St. Anthony (1910–73).",
        "Obtain PA 1907 birth cert #156613 (Margaret Socofski, mother Pendel T, Throop, Nov. 15, 1907) to verify father/residence/birth order, inspect PA death certs #17851 (John Sukovsky, Feb. 9, 1914) & #75376 (Nellie Sukowski, July 31, 1916) for ages/parents before inferring child deaths, check 1900 PA census Pittston roll 1433 (note T623 r1418 Dunmore begins frame 707 ED 19, not 665–705 Dickson City ED 18), and inspect Lackawanna Quarter Sessions naturalization leads (#6507/#8739) plus 1924–26 Throop Wilson School janitor accounts."
      ],
      name: 'Michael Sakosky',
      nicknames: ['Mike Sukosky', 'Michael Sukovsky', 'Michael Sukoski'],
      dates: 'c. 1872 – Mar. 11, 1926',
      birthYear: 1872,
      deathYear: 1926,
      birthPlace: 'Austria-Hungary (Slovak)',
      deathPlace: 'Throop, PA',
      branch: 'nacios',
      generation: 3,
      status: 'verified',
      tagline: 'Throop, PA coal miner (158 Brick St.); 1912–1926 PA vital returns & 1920 census verify family',
      summary: 'Born circa 1871–1875 in Austria-Hungary (1920 census reports Slovak mother tongue, 1895 immigration, 1902 naturalization; 1912 birth cert gives Russia). Appears with wife Theresa Pendel on Brick Street / 158 Brick St., Throop across 1912–1916 PA birth returns (Julia, Mary, Theresa) and the 1920 U.S. census (coal mine laborer with seven children). Died March 11, 1926 at 158 Brick St. of pulmonary tuberculosis (PA death certificate 37082, naming parents Michael Sukovsky and Mary Lukach, informant Terisa Sukowsky).',
      tidbits: [
        {
          title: '1926 PA Death Certificate 37082 Names Parents Michael Sukovsky & Mary Lukach',
          text: 'Pennsylvania death cert 37082 (Mar. 11, 1926, 158 Brick St., Throop, pulmonary tuberculosis) confirms his death date, links him to informant "Terisa Sukowsky" at the family’s 158 Brick St. address, and identifies his Austrian-born parents as Michael Sukovsky and Mary Lukach. Note: estimated age "about 50" (b. ~1876) differs slightly from 1912–1920 ages (b. ~1870–72).',
          confidence: 'verified'
        },
        {
          title: '1901 License Notice (Dunmore/Pittston), 1910 Brick St. Census & 1926 Wilson School / Funeral Press',
          text: 'The July 4, 1901 Scranton Republican (p. 4) publishes the marriage license of "Michael Sukorski of Dunmore, and Theresa Pendall of Pittston" (corroborating Lackawanna index #22493, Vol. 57, p. 193). The May 13, 1910 Brick Street census (ED 142 sheet 42B, Family 737) enumerates Mike Sukofsky (34, coal miner, Na, immig. 1895) and Terease (28, immig. 1900) with daughters Annie (8), Vera (5), and Margaret (2) — two years before Julia’s birth. Following his March 11, 1926 death, The Scranton Republican reported he had worked "as janitor in the Wilson school for the past two years" (Mar. 12, p. 14 — contrasting with coal miner on death cert 37082), announced a high mass of requiem at the Throop Slovak Church (Mar. 13, p. 22), and reported the Monday, March 15 funeral and Throop Cemetery interment (Mar. 17, p. 20, vs. March 14 on the death cert filed March 12).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/michael-sakosky-1910-census.pdf',
          title: 'Mike & Terease Sukofsky Household (Brick St., Throop) — 1910 U.S. Census',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 142, Sheet 42B, Family 737, Brick St. (NARA T624 roll 1358)',
          sourceUrl: 'https://archive.org/download/13thcensus1910po1358unit/13thcensus1910po1358unit.pdf#page=413',
          notes: 'Enumerates Mike (34, Aust. Slovak, immig. 1895, Na, coal miner) & Terease (28, immig. 1900) with daughters Annie (8), Vera (5), and Margaret (2) on Brick Street before Julia’s birth.',
          transcript: TR['michael-sakosky-1910-census.pdf']
        },
        {
          file: 'sources/julia-sakosky-1912-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/julia-sakosky-1912-pa-birth-cert.jpg',
          title: 'Julley Sukosky — June 30, 1912 Pennsylvania Birth Cert (File 110859)',
          year: 1912,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County, File No. 110859 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04329',
          notes: 'Names father Mike Sukosky (41, miner, Brick St., birthplace entered as Russia) and mother Treassey Pendel (30).',
          transcript: TR['julia-sakosky-1912-pa-birth-cert.jpg']
        },
        {
          file: 'sources/mary-visotski-1914-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/mary-visotski-1914-pa-birth-cert.jpg',
          title: 'Mary Sukoski — Sept. 17, 1914 Pennsylvania Birth Cert (File 227931)',
          year: 1914,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County, File No. 227931 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_0766-00180',
          notes: 'Names father Michael Sukoski (44, miner, 158 Brick St., Austria-Hungary) and mother Teresa Pendal (31).',
          transcript: TR['mary-visotski-1914-pa-birth-cert.jpg']
        },
        {
          file: 'sources/theresa-sukosky-1916-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/theresa-sukosky-1916-pa-birth-cert.jpg',
          title: 'Theresa Sukosky — Aug. 14, 1916 Pennsylvania Birth Cert (File 140030)',
          year: 1916,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1917 — Throop, Lackawanna County, File No. 140030 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_2133-00171',
          notes: 'Names father Michael Sukosky (45, miner, Austria-Hungary) and mother Theresa Pindel (33) at 158 Brick St., Throop.',
          transcript: TR['theresa-sukosky-1916-pa-birth-cert.jpg']
        },
        {
          file: 'sources/michael-sakosky-1920-census.jpg',
          thumb: 'sources/thumbs/michael-sakosky-1920-census.jpg',
          title: 'Mike & Theresa Sukoskey Household (158 Brick St., Throop) — 1920 U.S. Census',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 204, Sheet 9A, 158 Brick St. (NARA T625 roll 1581)',
          sourceUrl: 'https://archive.org/download/14thcensusofpopu1581unit/page/n813.jpg',
          notes: 'Enumerates Mike Sukoskey (48, Austria/Slovak, immig. 1895, Na 1902, coal mine laborer) with wife Theresa and seven children at 158 Brick St.',
          transcript: TR['michael-sakosky-1920-census.jpg']
        },
        {
          file: 'sources/michael-sakosky-1926-pa-death-cert.jpg',
          thumb: 'sources/thumbs/michael-sakosky-1926-pa-death-cert.jpg',
          title: 'Michael Sukovsky — Mar. 11, 1926 Pennsylvania Certificate of Death (File 37082)',
          year: 1926,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Throop, Lackawanna County, File No. 37082 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/42342_2421406260_0635-00089',
          notes: 'Records March 11, 1926 death at 158 Brick St., Throop (pulmonary tuberculosis), parents Michael Sukovsky & Mary Lukach, informant Terisa Sukowsky.',
          transcript: TR['michael-sakosky-1926-pa-death-cert.jpg']
        }
      ],
      chartNotes: 'Verified by six primary PA scans (1910 & 1920 censuses, 1912/1914/1916 births, Mar. 11, 1926 death cert 37082 — note fields 12 & 14: "Mary Lukach" is a possible maternal reading and the informant line lacks an explicit signature label, so do NOT credit it as Theresa’s handwriting) plus 1901 & 1926 Scranton Republican reports (note coal miner vs. Wilson School janitor, Mar. 14 cert vs. Mar. 15 press funeral, and age spread b. c. 1870–1876) and two children’s signed PA marriage applications naming deceased father Michael: daughter Mary G. Sakosky (Lackawanna #2012, Sept. 13 / Oct. 6, 1934, parents Michael & Theresa Pendel, Austria; 1934 Official Catholic Directory p. 731 confirms Rev. Andrew E. Klobusicky at St. John the Baptist Slovak, Throop — preserve C-like middle initial on #2012) and son Joseph M. Sakosky of 158 Brick St. (Luzerne #3186 H, Aug. 15/22, 1949 at Plains to Helen T. Kosierowski, parents Michael deceased & Theresa Baron/Pendel, both "Czech Slovakia"). Unverified index & contextual leads cited only: (1) PA 1907 Birth Index S p. 268 / printed p. 2967 ("SOCOFSKI MARGARET, PENDEL T, THROOP 35, 11 15 07, 156613" — fits third daughter aged 2/12 in 1910/1920, distinct from p. 91 Margaret Secerisky; names no father — obtain cert #156613 before assigning either parent); (2) PA Death Index leads for testing conflicting 1912 [4/4], 1914 [8/5], & 1916 [overwritten/6] child counts: 1914 S p. 276 John Sukovsky (Feb. 9, Throop, #17851) & 1916 S p. 322 Nellie Sukowski (July 31, Throop, #75376) — give no age, parents, or address (do NOT assign as children before inspecting originals!); (3) 1925 Throop Sanborn Sheet 73 (Block 9) maps 143 / 158 Brick St. across from Block 8 near Wilson School (names no residents; proximity alone cannot prove janitor job or title); (4) NEPGS parish inventory (THRO 1906–82, PITT 1894–1917, OLYPH 1889–1907); (5) PAGenWeb naturalization leads Q–Z rows 4469–70 (Michael/Mike Sukorski 1904 #6507 / 1905 #8739, PHMC rolls 10257/10249 — check addresses before assigning).',
      sources: [
        { label: 'The Scranton Republican — Marriage License: Michael Sukorski (Dunmore) & Theresa Pendall (Pittston) (July 4, 1901, p. 4)', url: 'https://www.newspapers.com/image/48205357/' },
        { label: 'PA 1907 Birth Index S (p. 2967 / PDF p. 268, Index) — Margaret Socofski, Mother "Pendel T", Throop, Nov. 15, 1907 (#156613, PHMC)', url: 'https://www.phmc.state.pa.us/bah/dam/rg/di/r11_089_BirthIndexes/Birth_1907/S.PDF#page=268' },
        { label: '1910 U.S. Census — Mike & Terease Sukofsky Household, Brick St., Throop (Archive.org)', url: 'https://archive.org/download/13thcensus1910po1358unit/13thcensus1910po1358unit.pdf#page=413' },
        { label: 'PA Death Index Leads (1914 p. 276 & 1916 p. 322) — Unverified Throop Candidates John Sukovsky (#17851) & Nellie Sukowski (#75376, PHMC)', url: 'https://www.phmc.state.pa.us/bah/dam/rg/di/r11_090_DeathIndexes/Death_1914/D-14%20S.pdf#page=276' },
        { label: 'Throop Sanborn Fire Insurance Map (1925, Sheet 73, Lead) — 143/158 Brick St. Near Wilson School (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/29338/' },
        { label: 'Pennsylvania Death Cert 37082 — Michael Sukovsky (Mar. 11, 1926, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/42342_2421406260_0635-00089' },
        { label: 'Lackawanna County Marriage Application #2012 — Daughter Mary G. Sakosky Naming Deceased Father Michael (1934, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-266-12055-11306-78' },
        { label: 'Official Catholic Directory (1934, p. 731) — Rev. Andrew E. Klobusicky, St. John the Baptist Slovak, Throop (Lead, Archive.org)', url: 'https://archive.org/download/officialcatholic1934unse/officialcatholic1934unse.pdf#page=731' },
        { label: 'NEPGS Digital Collection Inventory — Throop, Pittston & Olyphant Parish Registers (Lead)', url: 'https://nepgs.com/digital-collection-file/index.html' },
        { label: 'Luzerne County Marriage Application #3186 H — Son Joseph M. Sakosky Naming Deceased Father Michael (Aug. 1949, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-1-9882-10748-97' },
        { label: 'The Scranton Republican — Michael Sokosky, Wilson School Janitor (Mar. 12, 1926, p. 14)', url: 'https://www.newspapers.com/image/48834939/' },
        { label: 'The Scranton Republican — Michal Sokosky Funeral Notice, Throop Slovak Church (Mar. 13, 1926, p. 22)', url: 'https://www.newspapers.com/image/48835032/' },
        { label: 'The Scranton Republican — Michael Sokosky Funeral Report, Mar. 15 Service (Mar. 17, 1926, p. 20)', url: 'https://www.newspapers.com/image/48835198/' },
        { label: '1920 U.S. Census — Mike & Theresa Sukoskey Household, Throop, PA (Archive.org)', url: 'https://archive.org/download/14thcensusofpopu1581unit/page/n813.jpg' },
        { label: 'Pennsylvania Birth Cert 110859 — Julley Sukosky (June 30, 1912, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04329' },
        { label: 'Pennsylvania Birth Cert 227931 — Mary Sukoski (Sept. 17, 1914, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_0766-00180' },
        { label: 'Pennsylvania Birth Cert 140030 — Theresa Sukosky (Aug. 14, 1916, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_2133-00171' },
        { label: 'Lackawanna County Marriage License Index Vol. 57, p. 193 (1901 #22493, PAGenWeb)', url: 'https://lackawanna.pagenweb.org/marriages/marriage228.html' },
        { label: 'PHMC Lackawanna County Digitized Marriage Docket Roll Guide p. 4 — Roll 10585 for 1901 Vol. 57 #22493 (PA State Archives)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/Lackawanna.pdf#page=4' },
        { label: 'Lackawanna Naturalization Index Lead — Michael/Mike Sukorski 1904–05 (PAGenWeb Q–Z)', url: 'https://lackawanna.pagenweb.org/naturalizations/LackawannaCountyNaturalizationsQ-Z.xlsx' },
        { label: 'PHMC Lackawanna County Digitized Naturalization Roll Guide pp. 1–2 (PA State Archives)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/Lackawanna.pdf#page=1' }
      ]
    },
    {
      id: 'theresa-pendel',
      nextLookups: [
        "Retrieve Lackawanna County marriage docket roll 10585 (PHMC p. 4 crosswalk for 1901 Vol. 57, p. 193, #22493: Michael Sukorski of Dunmore & Theresa Pendall of Pittston; 1900 Pittston T623 r1433 pp. 893–1041 screen yielded no convincing Theresa Pendel — retrieve #22493 before widening to r1434 EDs 111–112), obtain PA 1907 birth cert #156613 (Margaret Socofski, mother Pendel T, Throop) plus PA death certs #17851 (John Sukovsky, 1914) & #75376 (Nellie Sukowski, 1916) to test conflicting 1912–16 child counts, and inspect NEPGS parish series: St. John the Baptist THRO (Bapt. 1906–25 [after Nov. 15, 1907 for Margaret], Marr. 1906–82 incl. Dec. 20, 1928 Rev. Martin A. Yatsko / Oct. 6, 1934 Rev. Andrew E. Klobusicky, Death 1906–76 incl. July 26, 1955), St. Anthony THRO (1910–73), and distinct St. John PITT (Marr. 1894–1917) / Holy Ghost OLYPH (Marr. 1889–1907) for 1901.",
        "Test Lackawanna naturalization index lead John Pendell (Austria, 1898, reel 32 file 6959), Throop Pendel/Flisher/Flessar 1907–14 PA birth/death originals (#54408, #151367, #99103, #120500), and Reading Berks County naturalizations comparing 1906–10 declarant John Pendel (513 Pearl) against brother Andrew John Pendel (~May 1916 declaration at 1837 River plus later petition/oath resolving 1920 al vs. 1917 declarant & 1930 Na), Andrew & Mary Gombar’s pre-1913 marriage, and PA 1918 birth original #44026 [3rd digit damaged] for Edmund Pendel / Mary Gombar (do NOT equate Edmund with Elmer) against the Stropkov ('Stopko') locality hypothesis before selecting a Slovak parish."
      ],
      name: 'Theresa Pendel',
      maidenName: 'Pendel',
      nicknames: ['Theresa Sukosky Baran', 'Terisa Sukowsky', 'Treassey Pendel'],
      dates: 'June 23, 1883 – July 23, 1955',
      birthYear: 1883,
      deathYear: 1955,
      birthPlace: 'Austria-Hungary (Slovak)',
      deathPlace: 'Scranton, PA',
      branch: 'nacios',
      generation: 3,
      status: 'verified',
      tagline: 'Immigrated 1900 to Olyphant/Throop; signed 1928 marriage app names John Pender & Mary Flesher',
      summary: 'Born June 23, 1883 in Austria-Hungary (1920 census reports Slovak mother tongue and 1900 immigration). Her own signed December 20, 1928 Lackawanna County marriage application (#2640, marrying Stephen Baron in Throop) names her deceased Austrian-born parents as "John Pender" and "Mary Flesher" — directly corroborating "John Pendel" on her 1955 PA death certificate (#60847) and "John Pendel & Mary Fletcher" on brother Andrew Pendel’s 1964 Reading death cert. Raised eight Sakosky/Sukosky children at 158 Brick St., Throop including Julia (Mrs. William Nacios) and Mary (Obell / Visotski), served as circled-X informant for the 1940 Throop census at 158 Brick St., and died July 23, 1955 at Scranton State Hospital (informant daughter Mrs. Mary Obell).',
      tidbits: [
        {
          title: 'Signed Dec. 20, 1928 Marriage Application (#2640) Names Parents "John Pender & Mary Flesher"',
          text: 'Lackawanna County Marriage Docket p. 140, No. 2640 (film 002313045 frame 489) preserves apparent signatures of "Stephen Baron" (46, laborer, 820 Waverly St.) and "Tresa/Trisa Sukorski" (entered "Tresea Sukorsky", 44, housekeeper, 158 Brigg [Brick] St., Throop — confirming prior husband died March 11, 1926, matching Michael Sukovsky cert 37082) on both the application and Dec. 20, 1928 oath, with marriage return filed Dec. 22 by Rev. Martin A. Yatako [Yatko]. Bride lines 11–15 supply Theresa’s own direct account of her parents — "John Pender" and "Mary Flesher," both deceased, Austria — furnishing the maternal surname missing from her 1955 death cert (keep Pender/Flesher distinct from Pendel/Fletcher on brother Andrew’s 1964 cert pending European parish comparison; age 44 differs by 1 yr. from June 1883).',
          confidence: 'verified'
        },
        {
          title: '1940 Census Informant (158 Brick St.) & Children’s 1934 / 1949 Marriage Applications',
          text: 'On April 6, 1940 (Throop Ward 3, ED 35-140 sheet 6A, 158 Brick St.), a circled X identifies Theresa Barron (55, grade 6, Austria, Na) as informant for husband Stephen Barron (57, WPA laborer, Austria, Na) and stepsons Michael (21) and Joseph (18), all in the same house in 1935. Two children’s signed PA marriage applications independently corroborate her maiden name Pendel: daughter Mary G. Sakosky (Lackawanna #2012, Oct. 6, 1934, naming mother Theresa Pendel of Throop) and son Joseph M. Sakosky of 158 Brick St. (Luzerne #3186 H, Aug. 22, 1949 at Plains to Helen T. Kosierowski, naming mother Theresa BARON / Pendel, born "Czech Slovakia").',
          confidence: 'verified'
        },
        {
          title: '1955 PA Death Certificate 60847 & Brother Andrew’s 1964 Death Certificate',
          text: 'Theresa Baran’s PA death cert 60847 (July 23, 1955, signed by daughter Mrs. Mary Obell of 158 Brick St., Throop) confirms exact birth June 23, 1883 in Austria, father "John Pendel," and mother "Don’t Know." Her July 24, 1955 Scrantonian obituary explicitly names brother Andrew Pendel of Reading, whose Nov. 13, 1964 Reading PA death cert 104080-64 names both parents John Pendel and Mary Fletcher.',
          confidence: 'verified'
        },
        {
          title: 'Two Clear Chart Fixes ("Peudel" → "Pendel"; June 30 vs. June 23 Birthday)',
          text: 'Primary PA vital certificates from 1912–1955 confirm the maiden name Pendel (variants Pendal/Pindel, not chart "Peudel") and confirm Theresa’s own June 23, 1883 birthday — whereas daughter Julia’s 1912 PA birth certificate 110859 proves Julia was born June 30, 1912.',
          confidence: 'verified'
        },
        {
          title: '1901 Pittston License, 1910 Brick St. Census & July 1955 Scranton Press (St. Anthony’s vs. St. John the Baptist)',
          text: 'The July 4, 1901 Scranton Republican (p. 4) pairs "Michael Sukorski of Dunmore, and Theresa Pendall of Pittston" (corroborating license #22493), and the May 13, 1910 Brick Street census (ED 142 sheet 42B) enumerates Terease (28, immig. 1900) with Mike and daughters Annie, Vera, and Margaret. Both The Scranton Times (July 23, 1955, p. 16: "Theresa Sukosky Baran", husband Stephen Baran, 158 Brick St., ~55 yrs Olyphant/Throop, sisters Hannah Wasilko & Mary Scepanik in Czechoslovakia, brother Andrew Pendel of Reading) and its July 27 funeral report (p. 4, under "Baron", matching the July 27 Tribune) document her family ties; while the July 23 story cites St. Anthony’s Church membership, the July 27 reports record a Tuesday, July 26 requiem by Rev. Joseph Tomicek at St. John the Baptist Church with burial in the parish cemetery. Note also PA 1919 birth index #9667 (Michael Sukasky, mother "Theresa Bender").',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/michael-sakosky-1910-census.pdf',
          title: 'Mike & Terease Sukofsky Household (Brick St., Throop) — 1910 U.S. Census',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 142, Sheet 42B, Family 737, Brick St. (NARA T624 roll 1358)',
          sourceUrl: 'https://archive.org/download/13thcensus1910po1358unit/13thcensus1910po1358unit.pdf#page=413',
          notes: 'Enumerates Terease Sukofsky (28, Aust. Slovak, immig. 1900, 3 children born/living) on Brick St., Throop with husband Mike and daughters Annie, Vera & Margaret.',
          transcript: TR['michael-sakosky-1910-census.pdf']
        },
        {
          file: 'sources/theresa-pendel-1955-pa-death-cert.jpg',
          thumb: 'sources/thumbs/theresa-pendel-1955-pa-death-cert.jpg',
          title: 'Theresa Baran — July 23, 1955 Pennsylvania Certificate of Death (File 60847)',
          year: 1955,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Scranton, Lackawanna County, File No. 60847 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/42410_3421606189_0988-03533',
          notes: 'Verifies July 23, 1955 death at Scranton State Hospital, June 23, 1883 Austria birth, father John Pendel, informant daughter Mrs. Mary Obell (158 Brick St., Throop), and St. John’s Cemetery burial.',
          transcript: TR['theresa-pendel-1955-pa-death-cert.jpg']
        },
        {
          file: 'sources/theresa-pendel-1955-scranton-obit.jpg',
          thumb: 'sources/thumbs/theresa-pendel-1955-scranton-obit.jpg',
          title: 'Theresa Sukosky Baran Obituary — July 24, 1955 Scrantonian',
          year: 1955,
          type: 'newspaper',
          citation: 'The Scrantonian / Scrantonian Tribune (Scranton, PA), July 24, 1955, p. 14 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/527659169/',
          notes: 'Verifies July 23, 1955 death, 55-year Olyphant/Throop residency, Austria-Hungary birth, remarried surname Baran, brother Andrew Pendel, sisters Wasilko & Mary Scepanik, and all 8 children including Mrs. William Nacios & Mrs. Mary O’Bel.',
          transcript: TR['theresa-pendel-1955-scranton-obit.jpg']
        },
        {
          file: 'sources/andrew-pendel-1964-pa-death-cert.jpg',
          thumb: 'sources/thumbs/andrew-pendel-1964-pa-death-cert.jpg',
          title: 'Andrew Pendel (Brother) PA Death Cert — Nov. 13, 1964 (Parents John Pendel & Mary Fletcher)',
          year: 1964,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Reading, Berks County, File No. 104080-64 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/46628_520306900_0047-02580',
          notes: 'Collateral brother named in Theresa’s 1955 obituary; Field 17–18 identify parents John Pendel & Mary Fletcher (distinguished from Andrew’s wife Mary Gombar).',
          transcript: TR['andrew-pendel-1964-pa-death-cert.jpg']
        },
        {
          file: 'sources/julia-sakosky-1912-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/julia-sakosky-1912-pa-birth-cert.jpg',
          title: 'Julley Sukosky — June 30, 1912 Pennsylvania Birth Cert (File 110859)',
          year: 1912,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County, File No. 110859 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04329',
          notes: 'Records mother as Treassey Pendel (age 30, Brick St., Throop; 4th child, 4 living).',
          transcript: TR['julia-sakosky-1912-pa-birth-cert.jpg']
        },
        {
          file: 'sources/mary-visotski-1914-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/mary-visotski-1914-pa-birth-cert.jpg',
          title: 'Mary Sukoski — Sept. 17, 1914 Pennsylvania Birth Cert (File 227931)',
          year: 1914,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1914 — Throop, Lackawanna County, File No. 227931 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_0766-00180',
          notes: 'Records mother as Teresa Pendal (31, Austria-Hungary) at 158 Brick St., Throop.',
          transcript: TR['mary-visotski-1914-pa-birth-cert.jpg']
        },
        {
          file: 'sources/theresa-sukosky-1916-pa-birth-cert.jpg',
          thumb: 'sources/thumbs/theresa-sukosky-1916-pa-birth-cert.jpg',
          title: 'Theresa Sukosky — Aug. 14, 1916 Pennsylvania Birth Cert (File 140030)',
          year: 1916,
          type: 'birth',
          citation: 'Pennsylvania, Birth Certificates, 1906–1917 — Throop, Lackawanna County, File No. 140030 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_2133-00171',
          notes: 'Records mother as Theresa Pindel (33, Austria-Hungary) at 158 Brick St., Throop.',
          transcript: TR['theresa-sukosky-1916-pa-birth-cert.jpg']
        },
        {
          file: 'sources/michael-sakosky-1920-census.jpg',
          thumb: 'sources/thumbs/michael-sakosky-1920-census.jpg',
          title: 'Mike & Theresa Sukoskey Household (158 Brick St., Throop) — 1920 U.S. Census',
          year: 1920,
          type: 'census',
          citation: '1920 U.S. Federal Census, Throop Borough, Lackawanna County, PA, ED 204, Sheet 9A, 158 Brick St. (NARA T625 roll 1581)',
          sourceUrl: 'https://archive.org/download/14thcensusofpopu1581unit/page/n813.jpg',
          notes: 'Enumerates Theresa (37, Austria/Slovak, immig. 1900) with husband Mike and seven children at 158 Brick St.',
          transcript: TR['michael-sakosky-1920-census.jpg']
        },
        {
          file: 'sources/michael-sakosky-1926-pa-death-cert.jpg',
          thumb: 'sources/thumbs/michael-sakosky-1926-pa-death-cert.jpg',
          title: 'Michael Sukovsky PA Death Cert (Informant Terisa Sukowsky) — Mar. 11, 1926',
          year: 1926,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Throop, Lackawanna County, File No. 37082 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/42342_2421406260_0635-00089',
          notes: 'Lists informant Terisa Sukowsky at 158 Brick St., Throop for first husband Michael Sukovsky.',
          transcript: TR['michael-sakosky-1926-pa-death-cert.jpg']
        },
        {
          file: 'sources/theresa-pendel-1928-baron-marriage-app.jpg',
          thumb: 'sources/thumbs/theresa-pendel-1928-baron-marriage-app.jpg',
          title: 'Tresea Sukorsky [Theresa Pendel] & Stephen Baron — Signed Dec. 20, 1928 Marriage App (#2640)',
          year: 1928,
          type: 'vital',
          citation: 'Pennsylvania, Marriages, 1852–1968 — Lackawanna County Orphans’ Court Docket p. 140, No. 2640, Film 002313045 frame 489 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-1-159363-33258-81',
          notes: 'Theresa’s signed 2nd marriage application naming parents "John Pender" & "Mary Flesher" (deceased, Austria), confirming prior husband died Mar. 11, 1926, and recording Dec. 20, 1928 Throop wedding by Rev. Martin A. Yatako.',
          transcript: TR['theresa-pendel-1928-baron-marriage-app.jpg']
        },
        {
          file: 'sources/mary-visotski-1934-obell-marriage-app.jpg',
          thumb: 'sources/thumbs/mary-visotski-1934-obell-marriage-app.jpg',
          title: 'Mary G. Sakosky & Louis M. O’Bell Marriage App (Names Mother Theresa Pendel) — Oct. 6, 1934',
          year: 1934,
          type: 'vital',
          citation: 'Pennsylvania, Marriages, 1852–1968 — Lackawanna County Orphans’ Court Docket p. 12, No. 2012, Film 002313060 frame 860 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-266-12055-11306-78',
          notes: 'Daughter Mary G. Sakosky’s signed marriage application naming father Michael (deceased) and mother Theresa Pendel (resident Throop, Pa., born Austria).',
          transcript: TR['mary-visotski-1934-obell-marriage-app.jpg']
        }
      ],
      chartNotes: 'Verified across eleven primary PA/U.S. records (1910–1964) plus 1901 & July 1955 Scranton press, confirming Pendel maiden name, June 23, 1883 birth (vs. age 44 in Dec. 1928), 1900 immigration, 158 Brick St. household (circled-X informant on April 6, 1940 census ED 35-140 sheet 6A; note 1926 death cert 37082 informant line lacks an explicit signature label — do NOT credit it as Theresa’s handwriting), Dec. 20, 1928 remarriage to Stephen Baron (directly naming deceased parents John Pender & Mary Flesher; 1928–29 Official Catholic Directory p. 744 confirms Rev. Martin A. Yatsko at St. John the Baptist Slovak, 520 Sanderson Ave., Throop — preserve handwritten "Yatako" on #2640), children’s 1934 (1934 Official Catholic Directory p. 731 confirms Rev. Andrew E. Klobusicky — preserve C-like middle initial on #2012) & 1949 marriage apps, and July 23, 1955 death (St. Anthony’s membership vs. St. John the Baptist funeral; NEPGS inventory holds THRO Bapt. 1906–25, Marr. 1906–82 & Death 1906–76, St. Anthony 1910–73, plus PITT/OLYPH series spanning 1901). Collateral, map & index leads cited only: (1) PA 1907 Birth Index S p. 268 / printed p. 2967 ("SOCOFSKI MARGARET, PENDEL T, THROOP 35, 11 15 07, 156613" — fits third daughter Margaret aged 2/12 in 1910/1920, distinct from p. 91 Margaret Secerisky; names no father — obtain cert #156613 before assigning either parent); (2) PA Death Index leads testing conflicting 1912 [4/4], 1914 [8/5], & 1916 [overwritten/6] child counts: 1914 S p. 276 John Sukovsky (Feb. 9, Throop, #17851) & 1916 S p. 322 Nellie Sukowski (July 31, Throop, #75376) — no age/parents/address, do NOT assign as children before inspecting originals; (3) 1925 Throop Sanborn Sheet 73 (Block 9) maps 143 / 158 Brick St. near Wilson School (names no residents; proves no title/occupancy/employment); (4) 1898 Lackawanna naturalization index entry for John Pendell (Austria, reel 32 file 6959); (5) Reading brother Andrew John Pendel & 1910 name-comparison leads — 1910 Reading Ward 1 Pct. 1 ED 47 (T624 r1313: sh. 10B n999 Apr. 25 at 513 Pearl, dw. 212 fam. 220 Mike & Mary Nimit + sh. 11A n1000 Apr. 26 boarders John Pendel 23 single 1906 Pa steel-works polisher & George 50 married [M1] 1900 Al hat-factory sizer, both Aust Slovak — do NOT combine 1906-arrival John with 1910-arrival Andrew John on occupation alone, nor equate either with older proposed father John); May 30, 1916 Reading Times lead; signed 1917 WWI (Jan. 8, 1889, Strop..., Carpenter Steel) & 1942 WWII (Jan. 11, 1889, "Stopko, Czecho-Slovakia" — Stropkov search hypothesis, does NOT place Theresa there) draft cards; 1920 PA Soundex P534 (M1584 r500 n687 bottom + n688 top, excluding older age-66 Andrew of Carbon Co. [misread as Cambria] & lower cards) corroborated by actual Jan. 12, 1920 Reading Ward 1 ED 52 sh. 12B l. 85–89 (T625 r1536 n628, 530 South Sixth: renter Andrew Pendel 31, Polisher at Steel Works [code 170 — correcting packet "laborer" misreading!], Mary 29, arrivals 1910/1912, both "al" [conflicting with 1917 declarant & 1930 Na], Austria/Slovak for self & parents, PA children Irene, Mary, Elmer [keep fractional ages open; names no parents or village]); 1930 Reading Ward 6 ED 6-19 Block 181 corrected sheet 6A stamp 236 l. 11–17 fam. 117 (T626 r2000 n1038: 225 Rose, owned $3,500 [packet misread as $2,500], Andrew 40 steel-works laborer & Mary 39, 1st marr. 20/19, Czechoslovakia Na, mother tongue "Un", arrivals 1910/1912, PA children Irene 15, Mary 14, Elmer 12, Vilma 9, Margaret 3+ — neither census names Theresa or parents); 1940 Reading negative checks at 1837 River Rd. (ED 70-77) & 919 Weiser St. (ED 70-83) now explained by Reading Ward 6 ED 70-22 sheet 14A (Apr. 17, 1940, 225 Rose St., hh 291: Andrew Pendel[l?] ~51 informant & Mary 50 Czec. Slovakia Na same house 1935, Elmer 22 [overwritten "Son" w/ F-like sex entry], & two daughters — matched by T1224 p. 10 ED 70-22 -> 1930 ED 6-19 pointer & Oct. 24, 1941 Reading Eagle pp. 1 & 20 listing Elmer A. Pendel, 225 Rose St., Fort Monmouth Signal Corps departure without proving completed service); April 1950 Reading ED 78-139 (sh. 13 l. 23 referral to sh. 74 l. 14–16 at 919 Weiser: Andrew J. 60 & Mary M. 59 Slovakia, Yes citizen, steel polishing machine operator + 22-yr PA dau. — keep distinct from 919 McKnight ED 78-140); Reading 1913–18 birth/index entries (Martha M. Pendel Gomba M #8023, Irene A. Gumbo M #156021, candidate death Morpha Pendler Oct. 2, 1913 #102483, & 1918 P index p. 188 "Pendel, Edmund [initial unclear] / Mary Gombar / Read. / Mar. 12 / 44026 [3rd digit damaged]" — do NOT equate Edmund with Elmer without the original certificate!), & 1966/1976 correction affidavits; (6) unverified Throop PA birth/death index leads (1907 stillborn Pendel Flisher T #54408 & 1908 Joe Pendel Flessar T #151367 [mother initial T differs from Mary, kinship unproved!]; 1908 Joseph Pendel #99103 & 1914 Jozef Pendel #120500 [no ages/parents]).',
      sources: [
        { label: 'The Scranton Republican — Marriage License: Michael Sukorski (Dunmore) & Theresa Pendall (Pittston) (July 4, 1901, p. 4)', url: 'https://www.newspapers.com/image/48205357/' },
        { label: 'PA 1907 Birth Index S (p. 2967 / PDF p. 268, Index) — Margaret Socofski, Mother "Pendel T", Throop, Nov. 15, 1907 (#156613, PHMC)', url: 'https://www.phmc.state.pa.us/bah/dam/rg/di/r11_089_BirthIndexes/Birth_1907/S.PDF#page=268' },
        { label: 'PA Birth Index Lead (1907–08) — Throop Pendel / Flisher T (#54408) & Flessar T (#151367, Unverified, PHMC)', url: 'https://www.phmc.state.pa.us/bah/dam/rg/di/r11_089_BirthIndexes/Birth_1907/P.PDF#page=55' },
        { label: 'PA Death Index Lead (1908 & 1914) — Throop Joseph (#99103) & Jozef (#120500) Pendel (Unverified, PHMC)', url: 'https://www.phmc.state.pa.us/bah/dam/rg/di/r11_090_DeathIndexes/Death_1908/D08%20P-Q-R.pdf#page=39' },
        { label: '1910 U.S. Census — Mike & Terease Sukofsky Household, Brick St., Throop (Archive.org)', url: 'https://archive.org/download/13thcensus1910po1358unit/13thcensus1910po1358unit.pdf#page=413' },
        { label: '1910 U.S. Census Name-Comparison Lead — Reading Ward 1 ED 47 Sh. 10B (513 Pearl, Mike Nimit Household Context, T624 r1313 n999)', url: 'https://archive.org/download/13thcensus1910po1313unit/page/n999.jpg' },
        { label: '1910 U.S. Census Name-Comparison Lead — Reading Ward 1 ED 47 Sh. 11A (Boarders John Pendel 23 [1906 Pa] & George 50, Unlinked, T624 r1313 n1000)', url: 'https://archive.org/download/13thcensus1910po1313unit/page/n1000.jpg' },
        { label: 'PA Birth & Death Index Lead (1913–14) — Reading Pendel & Morpha Pendler Candidate (#8023/#102483/#156021, PHMC)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/1913-P.PDF#page=111' },
        { label: 'PA Death Index Leads (1914 p. 276 & 1916 p. 322) — Unverified Throop Candidates John Sukovsky (#17851) & Nellie Sukowski (#75376, PHMC)', url: 'https://www.phmc.state.pa.us/bah/dam/rg/di/r11_090_DeathIndexes/Death_1914/D-14%20S.pdf#page=276' },
        { label: 'PA 1918 Birth Index P (PDF p. 188, Index) — Reading Collateral "Edmund Pendel / Mary Gombar" (#44026?, Identity Unresolved, PHMC)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/1918-P.PDF#page=188' },
        { label: '1920 U.S. Census Collateral Lead — Andrew & Mary Pendel (Polisher, Steel Works, 530 S. Sixth, Reading ED 52 Sh. 12B, T625 r1536 n628)', url: 'https://archive.org/download/14thcensusofpopu1536unit/page/n628.jpg' },
        { label: '1920 PA Soundex P534 Collateral Lead (M1584 r500 n687, Bottom Card) — Andrew Pendel 31, 530 S. Sixth, Reading (Excl. Carbon Co. Top/Mid, Archive.org)', url: 'https://archive.org/download/soundex1920pa500/page/n687.jpg' },
        { label: '1920 PA Soundex P534 Collateral Lead (M1584 r500 n688, Top Cont.) — Mary 29 & Children Irene, Mary, Elmer, Reading (Archive.org)', url: 'https://archive.org/download/soundex1920pa500/page/n688.jpg' },
        { label: 'Throop Sanborn Fire Insurance Map (1925, Sheet 73, Lead) — 143/158 Brick St. Near Wilson School (Penn State Maps)', url: 'https://digital.libraries.psu.edu/digital/collection/maps1/id/29338/' },
        { label: 'Lackawanna County Marriage Application & Return #2640 — Tresea Sukorsky & Stephen Baron (Dec. 20, 1928, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-1-159363-33258-81' },
        { label: 'Official Catholic Directory (1928, p. 744) — Rev. Martin A. Yatsko, St. John the Baptist Slovak, Throop (Lead, Archive.org)', url: 'https://archive.org/download/officialcatholic1928unse/officialcatholic1928unse.pdf#page=744' },
        { label: '1930 U.S. Census Collateral Lead — Andrew & Mary Pendel Household, 225 Rose St., Reading (ED 6-19 Sh. 6A, $3,500 Owned, T626 r2000 n1038)', url: 'https://archive.org/download/fifteenthcensus00reel2000/page/n1038.jpg' },
        { label: 'Lackawanna County Marriage Application & Return #2012 — Daughter Mary G. Sakosky & Louis M. O’Bell (1934, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-266-12055-11306-78' },
        { label: 'Official Catholic Directory (1934, p. 731) — Rev. Andrew E. Klobusicky, St. John the Baptist Slovak, Throop (Lead, Archive.org)', url: 'https://archive.org/download/officialcatholic1934unse/officialcatholic1934unse.pdf#page=731' },
        { label: 'NEPGS Digital Collection Inventory — Throop, Pittston & Olyphant Parish Registers (Lead)', url: 'https://nepgs.com/digital-collection-file/index.html' },
        { label: '1940 U.S. Census — Theresa Barron (Circled-X Informant) & Stephen Barron, 158 Brick St., Throop (ED 35-140 Sheet 6A, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/lackawanna-county/ed/35-140/m-t0627-03527-00439.jpg' },
        { label: '1940 U.S. Census Collateral Lead — Andrew & Mary Pendel Household, 225 Rose St., Reading (ED 70-22 Sheet 14A, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/berks-county/ed/70-22/m-t0627-03678-00641.jpg' },
        { label: '1940 Census ED Descriptions (Berks Co. p. 10, Lead) — Reading Ward 6 ED 70-22 (1930 ED 6-19 Pointer, NARA T1224)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/ed-descriptions/pa/berks-county/m-t1224-00112-00104.jpg' },
        { label: 'Reading Eagle (Oct. 24, 1941, p. 1, Collateral Lead) — "83 Berks Soldiers Depart" Naming Elmer A. Pendel, 225 Rose St. (Google News)', url: 'https://news.google.com/newspapers?id=QqchAAAAIBAJ&sjid=6JkFAAAAIBAJ&pg=448,4458924' },
        { label: 'Reading Eagle (Oct. 24, 1941, p. 20, Collateral Context) — "Berks Soldiers" Continuation (Google News)', url: 'https://news.google.com/newspapers?id=QqchAAAAIBAJ&sjid=6JkFAAAAIBAJ&pg=448,4619573' },
        { label: '1940 Reading Negative Address Check — 1837 River Rd. (ED 70-77 Sheet 7B, Other Family, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/berks-county/ed/70-77/m-t0627-03680-00430.jpg' },
        { label: '1940 Reading Negative Address Check — 919 Weiser St. (ED 70-83 Sheet 3A, Other Family, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/berks-county/ed/70-83/m-t0627-03680-00530.jpg' },
        { label: '1950 U.S. Census Collateral Lead — Reading ED 78-139 Sheet 13 Referral for 919 Weiser St. (NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-030677/43290879-Pennsylvania-030677-0014.jpg' },
        { label: '1950 U.S. Census Collateral Lead — Andrew J. & Mary M. Pendel, 919 Weiser St., Reading (ED 78-139 Sheet 74, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-030677/43290879-Pennsylvania-030677-0031.jpg' },
        { label: 'Luzerne County Marriage Application #3186 H — Son Joseph M. Sakosky Naming Mother Theresa Baron/Pendel (Aug. 1949, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-1-9882-10748-97' },
        { label: 'Reading Times — Collateral Naturalization Lead: Andrew John Pendel, Reading (May 30, 1916, p. 3)', url: 'https://www.newspapers.com/image/45291947/' },
        { label: 'Collateral Lead: Andrew John Pendel Signed WWI Draft Card (Reading, June 5, 1917, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/6482/images/005271263_05144' },
        { label: 'Collateral Lead: Andrew John Pendel Signed WWII Draft Card (Apr. 27, 1942, Stopko, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1002/images/PA-2139469-0596' },
        { label: 'Collateral Lead: Reading Ward 15 Birth Returns for Andrew & Mary Pendel (1913–15, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_302022005604_0345-02992' },
        { label: 'Collateral Lead: 1966 Correction Affidavit — Mary Elizabeth (Pendel) Simchak (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_1360_00353' },
        { label: 'Collateral Lead: 1976 Correction Affidavit — Irene Anna (Pendel) Dvorchak (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_0397_00050' },
        { label: 'Pennsylvania Death Cert 60847 — Theresa Baran (July 23, 1955, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/42410_3421606189_0988-03533' },
        { label: 'Pennsylvania Death Cert 104080-64 — Andrew Pendel (Nov. 13, 1964, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/46628_520306900_0047-02580' },
        { label: 'The Scranton Times — "Theresa S. Baran, Throop, Is Dead" (July 23, 1955, p. 16)', url: 'https://www.newspapers.com/image/531408850/' },
        { label: 'The Scrantonian — Theresa Baran Obituary (July 24, 1955, p. 14)', url: 'https://www.newspapers.com/image/527659169/' },
        { label: 'The Scranton Times — "Baron Funeral Held" (July 27, 1955, p. 4)', url: 'https://www.newspapers.com/image/531409522/' },
        { label: '1920 U.S. Census — Mike & Theresa Sukoskey Household, Throop, PA (Archive.org)', url: 'https://archive.org/download/14thcensusofpopu1581unit/page/n813.jpg' },
        { label: 'Pennsylvania Birth Cert 110859 — Julley Sukosky (June 30, 1912, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/48840_302022005604_0252-04329' },
        { label: 'Pennsylvania Birth Cert 227931 — Mary Sukoski (Sept. 17, 1914, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_0766-00180' },
        { label: 'Pennsylvania Birth Cert 140030 — Theresa Sukosky (Aug. 14, 1916, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_2133-00171' },
        { label: 'Pennsylvania Death Cert 37082 — Michael Sukovsky (Mar. 11, 1926, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/42342_2421406260_0635-00089' },
        { label: 'Lackawanna County Marriage License Index Vol. 57, p. 193 (1901 #22493, PAGenWeb)', url: 'https://lackawanna.pagenweb.org/marriages/marriage228.html' },
        { label: 'PHMC Lackawanna County Digitized Marriage Docket Roll Guide p. 4 — Roll 10585 for 1901 Vol. 57 #22493 (PA State Archives)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/Lackawanna.pdf#page=4' },
        { label: 'Lackawanna Naturalization Index Lead — John Pendell 1898 (PAGenWeb L–P)', url: 'https://lackawanna.pagenweb.org/naturalizations/LackawannaCountyNaturalizationsL-P.xlsx' },
        { label: 'PA 1919 Birth Index Lead #9667 — Michael Sukasky (PA State Archives)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/1919-S.pdf#page=1109' }
      ]
    },

    // --- Gen 4 (Pink: Wormell, Lawley, Dalton, Bradbury, Phillips, Hall, Pratt, Pierce) ---
    {
      id: 'william-wormell',
      name: 'William Charles Wormell',
      nicknames: ['William Wormelle', 'William Womell'],
      dates: 'Feb. 12, 1839 – Dec. 23, 1908',
      birthYear: 1839,
      deathYear: 1908,
      birthPlace: 'Prussia, Germany',
      deathPlace: 'Brockton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Prussian-born Boston mariner (1878 naturalization: arrived ~Feb. 29, 1856 vs. 1860 census)',
      summary: 'Born February 12, 1839 in Prussia, Germany (per his signed April 22, 1878 Boston federal naturalization petition; his Dec. 23, 1908 Brockton death return age 68y 10m 11d implies Feb. 12, 1840). Married Elizabeth Lawley in Boston on August 22, 1867 (Boston entry #2193, naming parents Charles and Anna), worked as a Boston mariner across 1876–1901 directories and 1880/1900 censuses, and died December 23, 1908 at 24 Douglas Ave., Brockton (shoe operative; buried Woodlawn Cemetery, Everett).',
      tidbits: [
        {
          title: '1878 Signed Naturalization Petition: Arrival ~Feb. 29, 1856 vs. 1900 Census "1860"',
          text: 'His signed April 22, 1878 U.S. District Court petition in Boston (pp. 187–188; witnesses provisionally read S. C. [formerly S. P.] Holm & Martin Adams) states birth in Prussia on Feb. 12, 1839 and arrival at Boston on or about February 29, 1856 as a minor under age 18 — directly conflicting with the 1900 census arrival year "1860." Boston directories & Bromley atlases (cited only) identify master mariner Soren C. Holm at 38 Saratoga St. (1874/76/78; 1876 prints "Solon"; 1884 Plate O & 1892 Plate 15 — same East Boston street as William’s 160 Saratoga) and real-estate dealer Martin Adams at 67 Lexington St. (1878 p. 52 — distinct from the "Wm Adams" lot label on 1884 Plate P / 1892 Plate 15). Search Boston passenger manifests around Feb. 29–Mar. 1, 1856 before resolving the arrival discrepancy.',
          confidence: 'conflict'
        },
        {
          title: '1867 Boston Marriage & 1908 Brockton Death Return',
          text: 'Boston marriage #2193 (Aug. 22, 1867, entered "William Womell", age 28, mariner, Prussia) names parents Charles & Anna and bride Elizabeth Lawley (24, Sydney C.B.). Brockton death #707 (Dec. 23, 1908) confirms acute lobar pneumonia and burial in Woodlawn Cemetery, Everett, while recording both parents as "Unknown" and age 68y 10m 11d.',
          confidence: 'verified'
        },
        {
          title: 'East Boston Mariner Directory Sequence (1883–1900) & Brighton "Wormelle" Separation',
          text: 'Primary Boston City Directories trace William C. Wormell across East Boston: seaman at 180 Bennington in 1883 (p. 1152, correcting an earlier 1882 OCR/catalog misreading of "120" to "180"), seaman on Homer near Moore in 1884 (p. 1162 — directly preceding the 1885–88 "Mrs. William C. Wormell, 2 Homer" married-name leads), and mariner at 288 Princeton, E.B. in 1893 (p. 1487) and 1895 (p. 1531; compare 1900 MA Soundex W654 card at 252 East Eagle, roll 312 p. 1196). Both 1883 and 1893 pages cleanly separate him from unrelated Brighton educator Benjamin Wormelle (Sparhawk / 6 Menlo).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/wormell-lawley-1867-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormell-lawley-1867-ma-marriage.jpg',
          title: 'William Womell [Wormell] & Elizabeth Lawley — Aug. 22, 1867 Boston Marriage (#2193)',
          year: 1867,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — City of Boston, 1867, Entry No. 2193 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122',
          notes: 'Primary marriage return recording Aug. 22, 1867 Boston wedding of William Womell (28, mariner, Prussia, parents Charles & Anna) and Elizabeth Lawley (24, Sydney C.B., parents James & Isabella).',
          transcript: TR['wormell-lawley-1867-ma-marriage.jpg']
        },
        {
          file: 'sources/william-wormell-1878-naturalization.jpg',
          thumb: 'sources/thumbs/william-wormell-1878-naturalization.jpg',
          title: 'William C. Wormell — Signed Apr. 22, 1878 Boston Federal Naturalization Petition',
          year: 1878,
          type: 'vital',
          citation: 'U.S. District Court, District of Massachusetts (Boston) Naturalization Petitions, Apr. 22, 1878, pp. 187–188 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2361/images/007775919_00394',
          notes: 'Signed petition establishing Feb. 12, 1839 Prussia birth and Boston arrival ~Feb. 29, 1856 (minor under 18), contradicting 1900 census arrival "1860."',
          transcript: TR['william-wormell-1878-naturalization.jpg']
        },
        {
          file: 'sources/william-wormell-1883-boston-directory.jpg',
          thumb: 'sources/thumbs/william-wormell-1883-boston-directory.jpg',
          title: 'William C. Wormell (Seaman, 180 Bennington) — 1883 Boston City Directory (p. 1152)',
          year: 1883,
          type: 'vital',
          citation: 'The Boston Directory (Sampson, Davenport, & Co., 1883), p. 1152 (Archive.org leaf n1173)',
          sourceUrl: 'https://archive.org/download/bd-1883/page/n1173.jpg',
          notes: 'Lists "Wormell William C. seaman, h. 180 Bennington" (correcting earlier 1882 catalog misreading 120 → 180) and separates unrelated Brighton master Benjamin Wormelle.',
          transcript: TR['william-wormell-1883-boston-directory.jpg']
        },
        {
          file: 'sources/william-wormell-1893-boston-directory.jpg',
          thumb: 'sources/thumbs/william-wormell-1893-boston-directory.jpg',
          title: 'William C. Wormell (Mariner, 288 Princeton, E.B.) — 1893 Boston City Directory (p. 1487)',
          year: 1893,
          type: 'vital',
          citation: 'The Boston Directory (Sampson, Murdock, & Co., 1893), p. 1487 (Archive.org leaf n1500)',
          sourceUrl: 'https://archive.org/download/bd-1893/page/n1500.jpg',
          notes: 'Lists "William C. mariner, h. 288 Princeton, E.B." cleanly separated from adjacent Brighton Wormelle entries (Benjamin, Charles B., Wilson W. at 6 Menlo).',
          transcript: TR['william-wormell-1893-boston-directory.jpg']
        },
        {
          file: 'sources/william-wormell-1908-ma-death.jpg',
          thumb: 'sources/thumbs/william-wormell-1908-ma-death.jpg',
          title: 'William C. Wormelle — Dec. 23, 1908 Brockton, MA Return of a Death (#707)',
          year: 1908,
          type: 'death',
          citation: 'Massachusetts, Death Records, 1841–1915 — City of Brockton, 1908, Registered No. 707 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b140057-00075',
          notes: 'Verifies Dec. 23, 1908 death at 24 Douglas Ave., Brockton (acute lobar pneumonia, shoe operative, Woodlawn Cem. Everett); age 68y 10m 11d implies Feb. 1840.',
          transcript: TR['william-wormell-1908-ma-death.jpg']
        },
        {
          file: 'sources/elizabeth-lawley-1921-globe-obit.jpg',
          thumb: 'sources/thumbs/elizabeth-lawley-1921-globe-obit.jpg',
          title: 'Elizabeth R. Lawley (Widow of William C. Wormelle) — Nov. 10, 1921 Boston Evening Globe',
          year: 1921,
          type: 'newspaper',
          citation: 'Boston Evening Globe, Thursday, November 10, 1921, p. 17 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/430303805/',
          notes: 'Death notice for widow Elizabeth R. Lawley ("Lauley") confirming late husband William C. Wormelle, formerly of East Boston.',
          transcript: TR['elizabeth-lawley-1921-globe-obit.jpg']
        },
        {
          file: 'sources/wormelle-dalton-1904-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormelle-dalton-1904-ma-marriage.jpg',
          title: 'Frederick W. Wormelle & Edith Emily Dalton — 1904 Brockton, MA Marriage',
          year: 1904,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Brockton, Plymouth County (Aug. 30, 1904)',
          notes: 'Primary Massachusetts marriage return uniting Frederick W. Wormelle and Edith Emily Dalton on Aug. 30, 1904 in Brockton, confirming parents on both sides.',
          transcript: TR['wormelle-dalton-1904-ma-marriage.jpg']
        },
        {
          file: 'sources/william-wormell-1900-census.jpg',
          thumb: 'sources/thumbs/william-wormell-1900-census.jpg',
          title: 'William C. & Elizabeth Wormell (Boston Ward 1) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Boston Ward 1 (East Boston), Suffolk County, MA (NARA)',
          notes: 'William and Elizabeth appear with four children. The census reports Germany and English Canada as their respective birthplaces.',
          transcript: TR['william-wormell-1900-census.jpg']
        }
      ],
      chartNotes: 'Primary Boston marriage (1867), signed federal naturalization (1878), 1883–95 Boston directories, 1900 census & W654 Soundex abstract (June 4 ED 1158 sh. 5B; June 7 supplementary sh. 11B lines 87–89 records a separate, unrelated household at 252 East Eagle — keep distinct!), and Brockton death (1908) verify William’s life; arrival conflict (Feb. 29, 1856 petition vs. 1860 census) and 1839 vs. 1840 birth-year discrepancy remain flagged. Post-death Winthrop & collateral son leads (cited only): Elizabeth Rachel Wormelle’s Nov. 8, 1921 Winthrop death certificate (Reg. 170, PDF p. 1125) erroneously enters her marital status as "married" despite William’s Dec. 23, 1908 Brockton death; 1908 Winthrop Directory p. 859 & April 1910 Winthrop census (ED 1690 sh. 16B, 234 Bowdoin St.: William S. & Maud Hutchinson with single sister-in-law Isabell H. Wormelle [~37, MA, father Germany, mother MA]) separate a younger Wormelle sister-in-law from elder widow Elizabeth R. Lawley; later collateral Winthrop census leads trace William & Maude W. Hutchinson on Birch Rd. in April 1930 (ED 13-579 sh. 8B–9A, both ~54; Maude b. MA, father Germany, mother New York — enumerator entry conflicts with MA on earlier schedules & Elizabeth’s 1867 Sydney, C.B. marriage and establishes no new parental birthplace; adjacent Frederick & Eloise on 8B–9A do not prove relationship by adjacency) and widowed Maude W. Hutchinson (66, head) at 61 Birch Rd. in April 1940 (ED 13-98 sh. 8B, hh 143, with son Frederick W., 38, wife & younger entries; T1224 r101 f639 p. 24 maps 1940 ED 13-98 to part of 1930 ED 13-579; no parent of Maude named — do not merge 1910 Gardner / 1920 Fredk W. / 1940 Frederick W. by age alone); collateral possible-son Avard L. Wormelle leads (compare 1880 age 2 vs. 1900 May 1879 age 21 brass polisher; keep provisional pending WWI draft card & NH/MA marriage to Luetta Lewis) include two Feb. 5, 1919 U.S. District Court MA naturalization witness affidavits signed "Avard L. Wormelle" (machinist, Charlestown, with Paul B. Hill of Burlington — M1368 r80 0151 Petition #79787 Jared M. Thomas & 0154 Petition #79788 Charles O. Egan, both dismissed; single occasion, no parents/wife named, no family tie to petitioners; distinct from Allston physician Charles B. Wormelle), Portsmouth, NH published birth table (Athenaeum p. 9, Dec. 20, 1902 inferred between Nov. & Jan.) for Edthea M., daughter of machinist Avard Wormell (b. East Boston) & Luetta Lewis (b. Nova Scotia; no father middle initial or grandparents), 1920 MA Soundex W654 (M1567 r323 p. 4726) & Jan. 8, 1920 Charlestown Ward 4 ED 86 sh. 8 lines 29–31 (T625 r729 n1057, 143 Rutherford Ave.: Avard Wormell 41 machinist in shop, b. MA, father "Connecticut" & mother "Nova Scotia" — introducing a paternal birthplace conflict against 1880 Prussia & 1900 Germany — wife Luetta 38 b. Maine [conflicting with 1902 Portsmouth Nova Scotia], dau. Edytha 17 b. NH; no parents named), 1920–30 Boston Resident Lists at 143 Rutherford Ave. (Apr. 1920 p. 16 letter E: machinist 41, prior Apr. 1919 "here" — keep separate from 1912–18 electrician Albert Bermell/Wornell/Wormelle/Burnell at 143) & 22 Union St. (1922–30 Ward 4 -> Ward 2: Avard L. / Abbott L. / Abard / Warmelle shifting across cutlery, machinist, cutler [1924], cutter [1925 prints "cutter", not "cutler"!], butcher [1926–29, age dropping to 43 in 1929], and machinist 50 [1930]; wife Luetta F. / Luretta / Loretta / Leretta F.; daughter Editha / Edytha M., student/school teacher through 1927; 1930 co-residents Edytha W. & Melvin H. Coffin, both 27, formerly Somerville — no relationship stated; verify ~1927–29 marriage before equating Edytha W. Coffin with Edytha M. Wormell), a negative Apr. 4, 1930 Boston Ward 2 census check at 22 & 22½ Union St. (T626 r943 ED 13-62 block 27 sh. 4A–4B, PDF pp. 382–383: Julia Carroll & William/Catherine Doherty at 22, Williams et al. at 22½ — NEITHER Warmelle nor Coffin visible despite Apr. 1, 1930 street list p. 19!), 1932–40 Boston Ward 2 street lists (1932 p. 17 absent at 22 Union [Carroll/Doherty/Boudreau only] despite 1933 p. 17 at 50 Tremont listing Avard L. Wormelle machinist 55 & Luetta F. housewife 53 with prior Apr. 1, 1932 "22 Union"; 1935 p. 17 50 Tremont printing "Avon L. Wormelle, fisherman 56" & Luetta F. housekeeper 53 [retain both spelling & trade differences!]; 1936 p. 5 57 Bartlett Avard L. machinist 56 & Luetta F. 53, prior Jan. 1, 1935 "50 Tremont"; 1940 p. 5 57 Bartlett Avard machinist 61 & Luetta 58 beside DeAngelis & Robinson), and Apr. 12, 1940 Boston Ward 2 ED 15-68 sh. 15A lines 24–25 (T627 r1659 f177, 57 Bartlett St., hh 289, rent $10: circled-X informant Avard Wormell 62, b. MA, Grade 8, same house 1935, seeking work / unemployed 260 wks, occupation Cutler in Knife factory [PW, 0 wks / $0 in 1939 — linking back to 1922–24 cutlery/cutler!], & wife Loretta 58, b. ME, Grade H1, working on public emergency work / WPA, Seamstress on Sewing project [GW, 36 hrs/wk, 20 wks / $224 in 1939]; no parents or parental birthplaces!). Caveated directory, office, map & locator leads (cited only): (1) 1867 Boston Directory p. 682 & 1869 Wesleyan Alumni Records #546 identify Rev. Samuel Foster Upham at First M.E. Church, Hanover St. (1866 / 1867–69) — possible officiant suggested by faint ditto marks on marriage #2193 below partially crossed #2192 (neither names the family or proves wedding site/membership; Zion’s Herald Aug. 29–Sept. 26 & Oct. 3–Nov. 28, 1867 had no notice), while three Boston City Registrar office leads (Winsor, Memorial History of Boston Vol. I pp. xxi–xxii [27 marriage vols. 1651–1879 & separate 35 intention vols. 1707–1879]; 1867 Documents of the City of Boston, Health p. 81 [City Registrar Nicholas A. Apollonio recording marriages & issuing intention certificates]; and 1892 City Registrar William H. Whitmore Explanatory Note leaf n8 [distinct marriage & intention number sequences — later practice, warning NOT to assume marriage #2193 matches the intention number; none names the family]) guide the separate pre-Aug. 22, 1867 intention-book lookup; (2) 1869–72 East Boston address-block keys (no family name on cited neighbor lines, no kinship/shared tenancy implied) — 1870 Boston Directory pp. 21 & 208 plus 1880 Ward Lists pp. 14 & 52 locate Chelsea Court (156 Chelsea, Ward 1 — separate from Chelsea Place at 88 Chelsea, Ward 2, & 52 Chelsea) with 2 Chelsea Court neighbors Sarah Danforth (1869 p. 180), R. F. Dickens (1870 p. 208), carpenter Alpheus Emmons (1871 p. 251, same volume as William C. Womell p. 742), and stevedore Alvion A. Hart (1872 p. 344, as Womell moves to 91 Chelsea p. 769), while 1871 p. 578 lists carpenters James S. & John Rankin at 52 Chelsea (matching tentative 52 Chelsea on 1869 Womell scan; 1870 M593 r640 visually screened pp. 4–645 without a confident Wormell household — search neighbors in full 1870 surname index!) and 206 Saratoga in Ward 1; (3) 1874 p. 977 ("Womel W. C., mariner, 128 Decatur"), 1874/76/78 directories & 1884 Plate O / 1892 Plate 15 identifying witness candidate Soren C. Holm (master mariner, 38 Saratoga; 1876 prints "Solon") alongside 1878 p. 52 Martin Adams (67 Lexington — separate from "Wm Adams" property label on 1884 Plate P / 1892 Plate 15); (4) 1886–87 pp. 1231 & 1303 ("Mrs. William C. Wormell, 2 Homer" — married-style listings following William’s 1884 Homer near Moore entry; 1884 Plate Q & 1892 Plate 25 show 2 Homer under Heirs of Ed. McLaughlin; listing shift alone does not imply absence or widowhood); (5) 1892 Plate 21 cleanly separates 288 vs. 285 Princeton (relevant to 1905 Tufts TEI entry), while 1896 Election Street List & Boston City Archives Voter Registration Guide (Coll. 4700.001) pinpoint Ward 1 Precinct 7 (III-7, 1896–97 for 288 Princeton) plus naturalized indexes I-1/I-2 (1878) to check for a Prussian birthplace more specific than Prussia.',
      nextLookups: [
        'Compare Boston marriage #2193 against Boston’s separate pre-Aug. 22, 1867 marriage intention volume (by date/name rather than assuming #2193 matches the intention number, per Winsor & Whitmore) and local original return to test the faint ditto reading for Rev. Samuel F. Upham (First M.E. Church, Hanover St.; check BU CAH CH-MA B6 H3 1866–67 Bible class list without assuming membership).',
        'Search 1870 East Boston (M593 r640) by full surname index for 2 Chelsea Court / 52 Chelsea / 156 Chelsea block neighbors (R. F. Dickens, Alpheus Emmons, Sarah Danforth, James S. & John Rankin, Thomas Aylmore, David Flint) and 1870 Boston tax assessments, plus Boston passenger arrival lists around Feb. 29–Mar. 1, 1856.',
        'Inspect Boston City Archives Voter Registration Coll. 4700.001 — naturalized indexes I-1 & I-2 (1878, 160 & 206 Saratoga) and Ward 1 Precinct 7 general register III-7 (1896–97, 288 Princeton) — for signature comparison and any Prussian locality more specific than Prussia, check William S. & Maude W. Hutchinson’s ~1900 marriage and 1900–02 child birth records to resolve the 1930 Winthrop census maternal birthplace conflict, and verify Avard L. Wormelle via Boston Board 3 Charlestown WWI draft registration (Sept. 12, 1918, FHL 1684763 McM–Z), his pre-1902 marriage to Luetta Lewis (establishing parents before linking 1919 signatures; 1930 ED 13-62 22 Union checked negative), ~1927–29 Edytha/Coffin marriage, and original Dec. 20, 1902 Portsmouth birth certificate for Edthea M.'
      ],
      sources: [
        { label: 'Massachusetts Marriage Register — William Womell & Elizabeth Lawley (Boston, Aug. 22, 1867, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122' },
        { label: 'Boston City Registrar Office Lead (1867, City Docs Health p. 81) — Nicholas A. Apollonio Marriage & Intention Duties (Archive.org)', url: 'https://archive.org/download/bub_gb_urLQbYIDC40C/page/n144.jpg' },
        { label: 'Winsor, Memorial History of Boston Vol. I (1880, pp. xxi–xxii, Office Lead) — Separate Marriage (27 Vols.) & Intention (35 Vols.) Series Through 1879 (Archive.org)', url: 'https://archive.org/download/memorialhistoryo01wins_0/memorialhistoryo01wins_0.pdf#page=49' },
        { label: 'Boston City Registrar Explanatory Note Lead (1892, Whitmore leaf n8) — Distinct Marriage vs. Intention Numbering (Archive.org)', url: 'https://archive.org/download/indextomarriagei1892bost/page/n8.jpg' },
        { label: 'Boston Directory Lead (1867, p. 682) — Possible Officiant Rev. Saml. F. Upham, First M.E. Church, Hanover St. (Archive.org)', url: 'https://archive.org/download/bd-1867/page/n673.jpg' },
        { label: 'Wesleyan University Alumni Records (1869, p. 165, #546) — Rev. Samuel Foster Upham, Hanover St. 1867–69 (Archive.org)', url: 'https://archive.org/download/alumnirecords18300wesl/alumnirecords18300wesl.pdf#page=167' },
        { label: 'Boston Directory Address Key (1869, p. 180) — Widow Sarah Danforth at 2 Chelsea Court (Lead, Archive.org)', url: 'https://archive.org/download/bd-1869/page/n190.jpg' },
        { label: 'Boston Directory Locator (1870, p. 21) — Chelsea Court, Ward 1 vs. Chelsea Place (Archive.org)', url: 'https://archive.org/download/bd-1870/page/n24.jpg' },
        { label: 'Boston Directory Locator (1870, p. 208) — R. F. Dickens at 2 Chelsea Court (Archive.org)', url: 'https://archive.org/download/bd-1870/page/n211.jpg' },
        { label: 'Boston Directory Address Key (1871, p. 251) — Alpheus Emmons at 2 Chelsea Court (Same Vol. as Womell, Lead, Archive.org)', url: 'https://archive.org/download/bd-1871/page/n265.jpg' },
        { label: 'Boston Directory Address Key (1871, p. 578) — Rankin Carpenters at 52 Chelsea (Lead, Archive.org)', url: 'https://archive.org/download/bd-1871/page/n594.jpg' },
        { label: 'Boston Directory Address Key (1872, p. 344) — Stevedore Alvion A. Hart at 2 Chelsea Court (Lead, Archive.org)', url: 'https://archive.org/download/bd-1872/page/n357.jpg' },
        { label: 'Boston Directory Lead (1874, p. 468) — Witness Candidate S. C. Holm, 38 Saratoga (Archive.org)', url: 'https://archive.org/download/bd-1874/page/n484.jpg' },
        { label: 'Boston Directory Lead (1874, p. 977) — Womel W. C., Mariner, 128 Decatur (Archive.org)', url: 'https://archive.org/download/bd-1874/page/n991.jpg' },
        { label: 'Boston Directory Lead (1876, p. 454) — Solon C. Holm, 38 Saratoga (Archive.org)', url: 'https://archive.org/download/bd-1876/page/n467.jpg' },
        { label: 'Boston Directory Lead (1878, p. 52) — Witness Candidate Martin Adams, 67 Lexington (Archive.org)', url: 'https://archive.org/download/bd-1878/page/n69.jpg' },
        { label: 'Boston Directory Lead (1878, p. 451) — Witness Candidate Soren C. Holm, Master Mariner, 38 Saratoga (Archive.org)', url: 'https://archive.org/download/bd-1878/page/n468.jpg' },
        { label: 'U.S. District Court Naturalization Petition — William C. Wormell (Boston, Apr. 22, 1878, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2361/images/007775919_00394' },
        { label: 'Boston Registrars of Voters Street List (1880, p. 14) — Chelsea Court Ward 1 Locator (Archive.org)', url: 'https://archive.org/download/bostonsstreetssq1880bost/page/n15.jpg' },
        { label: 'Boston Registrars of Voters Street List (1880, p. 52) — 206 Saratoga Ward 1 Locator (Archive.org)', url: 'https://archive.org/download/bostonsstreetssq1880bost/page/n53.jpg' },
        { label: 'Boston Directory (1883, p. 1152) — William C. Wormell, Seaman, 180 Bennington (Archive.org)', url: 'https://archive.org/download/bd-1883/page/n1173.jpg' },
        { label: 'Boston Directory (1884, p. 1162) — William C. Wormell, Seaman, Homer near Moore (Archive.org)', url: 'https://archive.org/download/bd-1884/page/n1173.jpg' },
        { label: 'Bromley East Boston Atlas (1884, Vol. 4, Plate O) — Saratoga St. & Soren C. Holm (Digital Commonwealth)', url: 'https://iiif.digitalcommonwealth.org/iiif/2/commonwealth:m900rd54t/full/3900,/0/default.jpg' },
        { label: 'Bromley East Boston Atlas (1884, Vol. 4, Plate P) — 67 Lexington vs. Wm Adams Label (Digital Commonwealth)', url: 'https://iiif.digitalcommonwealth.org/iiif/2/commonwealth:m900r592s/full/3900,/0/default.jpg' },
        { label: 'Bromley East Boston Atlas (1884, Vol. 4, Plate Q) — 2 Homer, Heirs of Ed. McLaughlin (Digital Commonwealth)', url: 'https://iiif.digitalcommonwealth.org/iiif/2/commonwealth:m900rd553/full/3100,/0/default.jpg' },
        { label: 'Boston Directory Lead (1886, p. 1231) — Mrs. William C. Wormell, 2 Homer (Archive.org)', url: 'https://archive.org/download/bd-1886/page/n1263.jpg' },
        { label: 'Boston Directory Lead (1887, p. 1303) — Mrs. William C. Wormell, 2 Homer (Archive.org)', url: 'https://archive.org/download/bd-1887/page/n1311.jpg' },
        { label: 'Bromley East Boston Atlas (1892, Vol. 9, Plate 15) — Soren C. Holm 38 Saratoga & 67 Lexington (Digital Commonwealth)', url: 'https://iiif.digitalcommonwealth.org/iiif/2/commonwealth:m900rf940/full/3300,/0/default.jpg' },
        { label: 'Bromley East Boston Atlas (1892, Vol. 9, Plate 21) — Separating 288 vs. 285 Princeton (Digital Commonwealth)', url: 'https://iiif.digitalcommonwealth.org/iiif/2/commonwealth:m900r821f/full/3300,/0/default.jpg' },
        { label: 'Bromley East Boston Atlas (1892, Vol. 9, Plate 25) — 2 Homer Street Lot (Digital Commonwealth)', url: 'https://iiif.digitalcommonwealth.org/iiif/2/commonwealth:m900rg03r/full/3900,/0/default.jpg' },
        { label: 'Boston Directory (1893, p. 1487) — William C. Wormell, Mariner, 288 Princeton, E.B. (Archive.org)', url: 'https://archive.org/download/bd-1893/page/n1500.jpg' },
        { label: 'Boston Directory (1895, p. 1531) — William C. Wormell, Mariner, 288 Princeton, E.B. (Archive.org)', url: 'https://archive.org/download/bd-1895/page/n1562.jpg' },
        { label: 'Boston Election Commissioners Street List (1896, pp. 35, 82, 88) — Ward 1 Precinct 7 for 288 Princeton (Archive.org)', url: 'https://archive.org/download/bostonsstreetssq1896bost/bostonsstreetssq1896bost.pdf#page=112' },
        { label: 'Boston City Archives Voter Registration Guide (pp. 2–4) — Coll. 4700.001 Indexes I-1/I-2 & III-7 (boston.gov)', url: 'https://www.boston.gov/sites/default/files/imce-uploads/2017-07/guide_to_the_voter_registration_records.pdf#page=2' },
        { label: 'Boston City Directories 1876–1901 — William C. Wormell, Mariner (Archive.org)', url: 'https://archive.org/download/bd-1899/page/n1699.jpg' },
        { label: '1900 U.S. Census Soundex Card — William C. & Elizabeth Wormell, 252 East Eagle (Archive.org)', url: 'https://archive.org/download/soundex1900ma312/soundex1900ma312.pdf#page=1196' },
        { label: '1900 U.S. Census Control Lead — Boston Ward 1 ED 1158 Sheet 11B: Separate Household at 252 East Eagle (Archive.org)', url: 'https://archive.org/download/12thcensusofpopu675unit/12thcensusofpopu675unit.pdf#page=778' },
        { label: 'Portsmouth, NH Published Birth Table Lead (Dec. 20, 1902 inferred, p. 9) — Edthea M., Parents Avard Wormell & Luetta Lewis (Portsmouth Athenaeum)', url: 'https://ppolinks.com/athenaeum/births_1902_1905.pdf#page=9' },
        { label: 'Massachusetts Death Return #707 — William C. Wormelle (Brockton, Dec. 23, 1908, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b140057-00075' },
        { label: 'Winthrop Directory Lead (1908, p. 859) — Hutchinson / Wormelle Context (Archive.org)', url: 'https://archive.org/download/chelseareverewin1908unse/chelseareverewin1908unse.pdf#page=713' },
        { label: '1910 U.S. Census Lead — William S. & Maud Hutchinson with Sister-in-Law Isabell H. Wormelle, 234 Bowdoin, Winthrop (Archive.org)', url: 'https://archive.org/download/13thcensus1910po626unit/13thcensus1910po626unit.pdf#page=959' },
        { label: 'U.S. District Court MA Naturalization Witness Lead (Feb. 5, 1919, #79787 Thomas) — Apparent Signature Avard L. Wormelle, Charlestown (NARA M1368 r80 0151)', url: 'https://catalog.archives.gov/medialz/partners/boston/rg-021/595176/M1368/M1368_80/0151.jpg' },
        { label: 'U.S. District Court MA Naturalization Witness Lead (Feb. 5, 1919, #79788 Egan) — Apparent Signature Avard L. Wormelle, Charlestown (NARA M1368 r80 0154)', url: 'https://catalog.archives.gov/medialz/partners/boston/rg-021/595176/M1368/M1368_80/0154.jpg' },
        { label: '1920 MA Soundex W654 Collateral Lead (M1567 r323 p. 4726) — Avard Wormell 41, Luetta 38 & Edytha 17, 143 Rutherford, Boston (Archive.org)', url: 'https://archive.org/download/soundex1920ma323/soundex1920ma323.pdf#page=4726' },
        { label: '1920 U.S. Census Collateral Lead — Avard & Luetta Wormell, 143 Rutherford Ave., Charlestown (ED 86 Sh. 8, Father "Connecticut", T625 r729 n1057)', url: 'https://archive.org/download/14thcensusofpopu729unit/page/n1057.jpg' },
        { label: 'Boston List of Male Residents Lead (Apr. 1, 1920, p. 16 E) — Avard Wormelle, Machinist 41, 143 Rutherford Ave. (Archive.org)', url: 'https://archive.org/download/listsofmaleresi1919bost_1/page/n611.jpg' },
        { label: 'Winthrop Death Return #170 — Elizabeth Rachel Wormelle (Nov. 8, 1921, Marital Conflict, Archive.org)', url: 'https://archive.org/download/townofwinthropre1919wint/townofwinthropre1919wint.pdf#page=1125' },
        { label: 'Boston Evening Globe — Elizabeth R. Lawley Wormelle Notice (Nov. 10, 1921, p. 17)', url: 'https://www.newspapers.com/image/430303805/' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1922, Ward 4 p. 29) — Avard L. & Luetta F. Wormelle, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192204bost/page/n34.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1923, Ward 4 p. 28) — Abbott L., Editha & Luetta Wormelle, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192304bost/page/n31.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1924, Ward 4 p. 27) — Avard L. (Cutler), Edytha M. & Luetta Wormell, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192404bost/page/n34.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1925, Ward 2 p. 509) — Avard L. (Cutter), Edytha M. & Luetta Wormell, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192502bost/page/n514.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1926, Ward 2 p. 21) — Abard (Butcher), Edytha & Luretta Wormele, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192602bost/page/n254.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1927, Ward 2 p. 21) — Abard, Edytha & Loretta Wormele, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192702bost/page/n268.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1928, Ward 2 p. 19) — Abard & Luetta Wormell, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192802bost/page/n262.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1929, Ward 2 p. 19) — Abard (Age 43) & Luetta Wormell, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192902bost/page/n254.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1930, Ward 2 p. 19) — Avard L. & Leretta F. Warmelle with Co-Listed Coffins, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst193002bost/page/n248.jpg' },
        { label: '1930 U.S. Census Negative Address Check (Apr. 4, 1930, Boston Ward 2 ED 13-62 sh. 4A–4B) — 22 & 22½ Union St. (Carroll/Doherty Only, T626 r943, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel943/massachusettscensus00reel943.pdf#page=382' },
        { label: '1930 U.S. Census Lead — William & Maude W. Hutchinson, Birch Rd., Winthrop (ED 13-579 sh. 8B–9A, Disputed Mother Birthplace, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel961/massachusettscensus00reel961.pdf#page=557' },
        { label: 'Boston List of Residents Lead (1932, Ward 2 p. 17) — 22 Union St. Negative Check (Carroll/Doherty/Boudreau Only, Archive.org)', url: 'https://archive.org/download/listofresidentst193202bost/page/n232.jpg' },
        { label: 'Boston List of Residents Lead (1933, Ward 2 p. 17) — Avard L. (Machinist 55) & Luetta F. Wormelle, 50 Tremont St. (Prior 22 Union, Archive.org)', url: 'https://archive.org/download/listofresidentst193302bost/page/n86.jpg' },
        { label: 'Boston List of Residents Lead (1935, Ward 2 p. 17) — Avon L. (Fisherman 56) & Luetta F. Wormelle, 50 Tremont St. (Archive.org)', url: 'https://archive.org/download/listofresidentst193502bost/page/n86.jpg' },
        { label: 'Boston List of Residents Lead (1936, Ward 2 p. 5) — Avard L. (Machinist 56) & Luetta F. Wormell, 57 Bartlett St. (Prior 50 Tremont, Archive.org)', url: 'https://archive.org/download/listofresidentst193602bost/page/n336.jpg' },
        { label: 'Boston List of Residents Lead (1940, Ward 2 p. 5) — Avard (Machinist 61) & Luetta Wormell, 57 Bartlett St. (Archive.org)', url: 'https://archive.org/download/listofresidentst194002bost/page/n296.jpg' },
        { label: '1940 U.S. Census Collateral Lead (Apr. 12, 1940, Boston Ward 2 ED 15-68 sh. 15A) — Avard (62, Unemployed Cutler) & Loretta (58, WPA Seamstress), 57 Bartlett St. (NARA T627)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/suffolk-county/ed/15-68/m-t0627-01659-00177.jpg' },
        { label: '1940 U.S. Census Lead — Maude W. Hutchinson Household, 61 Birch Rd., Winthrop (ED 13-98 sh. 8B, NARA T627)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/suffolk-county/ed/13-98/m-t0627-01644-00581.jpg' },
        { label: '1940 U.S. Census ED Description Lead — Winthrop ED 13-98 Boundary Key (NARA T1224 Roll 101 Frame 639)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/ed-descriptions/ma/suffolk-county/m-t1224-00101-00639.jpg' }
      ]
    },
    {
      id: 'elizabeth-lawley',
      nextLookups: [
        "Search Sydney Mines Anglican parish registers (1841–1848 — North Sydney Anglican baptisms begin only in 1883!) to resolve the 4-way birth-year conflict (1841 census vs. 1842–43 marriage vs. 1844 Winthrop death vs. 1848 secondary), compare Boston marriage #2193 against Boston’s separate pre-Aug. 22, 1867 intention volume by date/name (rather than assuming #2193 matches the intention number, per Winsor & Whitmore), verify the ~1900 marriage of William S. Hutchinson & Maude W. (234 Bowdoin St. 1910; 61 Birch Rd. 1920–40) plus 1900–02 child birth records to separate Massachusetts-born sisters-in-law Isabell H. (~37 in 1910) and Elizabeth (48 in 1920) from Cape Breton–born widow Elizabeth R. Lawley, and verify Avard L. Wormelle via Boston Board 3 Charlestown WWI draft registration (Sept. 12, 1918, FHL 1684763 McM–Z), his pre-1902 marriage to Luetta Lewis (NH/MA; 1930 ED 13-62 22 Union checked negative), ~1927–29 Edytha/Coffin marriage, and original Dec. 20, 1902 Portsmouth birth certificate for Edthea M."
      ],
      name: 'Elizabeth Rachel Lawley',
      maidenName: 'Lawley',
      dates: 'July 1, 1848 – Nov. 8, 1921',
      birthYear: 1848,
      deathYear: 1921,
      birthPlace: 'Sydney, Cape Breton, Nova Scotia',
      deathPlace: 'Winthrop, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'conflict',
      tagline: 'Cape Breton, Nova Scotia native; 1867 marriage proves parents James & Isabella (1921 Winthrop death has severe informant errors)',
      summary: 'Her August 22, 1867 Boston marriage return (#2193) records Elizabeth Lawley, age 24 (implying birth c. 1842–43), born in Sydney, Cape Breton, child of James and Isabella. The 1900 East Boston census reports June 1841 (age 58), while her newly audited Nov. 8, 1921 Winthrop civil death certificate (Reg. 170, filed Nov. 14; informant Maude Hutchinson, 61 Birch Rd.) confirms exact death at 10 P.M. (Valvular Disease of Heart / Interstitial Nephritis; Dr. Augustus L. Tallman; Woodlawn Cemetery, Everett, Nov. 10) alongside severe informant errors: entered "married" (husband William C. Wormelle died Dec. 23, 1908), DOB June 14, 1844 in "Boston, Mass," and Field 12 (Maternal Maiden Name) entered "Elizabeth Musgrave" (conflating her maternal grandmother with Isabella Kelly).',
      tidbits: [
        {
          title: '1867 Boston Marriage Names James & Isabella (Four-Way Birth-Year Conflict 1841–48)',
          text: 'Boston marriage entry #2193 (Aug. 22, 1867) establishes parents James & Isabella and Sydney, C.B. birthplace without supplying the maternal maiden surname. Reported ages create a 4-way birth-year conflict: June 1841 (1900 census), c. 1842–43 (1867 marriage age 24 & 1880 census age 37), June 14, 1844 (1921 Winthrop death cert, informant error-prone), and unsupported July 1, 1848.',
          confidence: 'conflict'
        },
        {
          title: '1921 Winthrop Civil Death Certificate (#170) Exposes Informant Source of the "Elizabeth Musgrave" Conflation',
          text: 'Winthrop Death Return #170 (Form M R-301, Archive.org PDF p. 1125; corroborating the Nov. 10, 1921 Boston Evening Globe notice printing "Lauley") confirms Nov. 8, 1921 death at 61 Birch Rd., Winthrop (res. 12 yrs. 4 [or 1] mos.), attended July 1–Nov. 7 by East Boston physician Augustus L. Tallman, M.D., with burial Nov. 10 at Woodlawn Cemetery, Everett (undertaker C. L. Bennison, permit #353). Crucially, informant Maude Hutchinson (61 Birch Rd., no relationship stated) made multiple verifiable errors — checking "married" 13 years after William’s 1908 death, entering "Boston, Mass" for birthplace, and writing "Elizabeth Musgrave" in Field 12 (Maternal Maiden Name) instead of Isabella Kelly, tracing the classic generational conflation directly to its 1921 source.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/wormell-lawley-1867-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormell-lawley-1867-ma-marriage.jpg',
          title: 'William Womell [Wormell] & Elizabeth Lawley — Aug. 22, 1867 Boston Marriage (#2193)',
          year: 1867,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — City of Boston, 1867, Entry No. 2193 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122',
          notes: 'Primary marriage return recording Elizabeth Lawley, age 24, born Sydney C.B., parents James & Isabella (no maternal maiden surname given).',
          transcript: TR['wormell-lawley-1867-ma-marriage.jpg']
        },
        {
          file: 'sources/elizabeth-lawley-1921-winthrop-death.pdf',
          title: 'Elizabeth Rachel Wormelle — Nov. 8, 1921 Winthrop Civil Death Certificate (#170, Informant Errors Flagged)',
          year: 1921,
          type: 'vital',
          citation: 'Town of Winthrop, Suffolk County, MA — Death Returns (Form M R-301), Reg. No. 170, filed Nov. 14, 1921 (Archive.org PDF p. 1125)',
          sourceUrl: 'https://archive.org/download/townofwinthropre1919wint/townofwinthropre1919wint.pdf#page=1125',
          notes: 'Primary civil return verifying Nov. 8, 1921 death at 61 Birch Rd., clinical cause (Valvular Disease of Heart / Interstitial Nephritis), Dr. Augustus L. Tallman, and Woodlawn Cemetery burial — while exposing informant Maude Hutchinson’s errors ("married", "Boston, Mass", June 14, 1844, and Field 12 maternal maiden name entered "Elizabeth Musgrave" conflating her grandmother with Isabella Kelly).',
          transcript: TR['elizabeth-lawley-1921-winthrop-death.pdf']
        },
        {
          file: 'sources/elizabeth-lawley-1921-globe-obit.jpg',
          thumb: 'sources/thumbs/elizabeth-lawley-1921-globe-obit.jpg',
          title: 'Elizabeth R. Lawley Wormelle Death Notice — Nov. 10, 1921 Boston Evening Globe',
          year: 1921,
          type: 'newspaper',
          citation: 'Boston Evening Globe, Thursday, November 10, 1921, p. 17 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/430303805/',
          notes: 'Verifies Nov. 8, 1921 death in Winthrop, widow of William C. Wormelle, formerly of East Boston, funeral from 61 Birch Rd.',
          transcript: TR['elizabeth-lawley-1921-globe-obit.jpg']
        },
        {
          file: 'sources/wormelle-dalton-1904-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormelle-dalton-1904-ma-marriage.jpg',
          title: 'Frederick W. Wormelle & Edith Emily Dalton — 1904 Brockton, MA Marriage',
          year: 1904,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Brockton, Plymouth County (Aug. 30, 1904)',
          notes: 'Primary Massachusetts marriage return uniting Frederick W. Wormelle and Edith Emily Dalton on Aug. 30, 1904 in Brockton, confirming parents on both sides.',
          transcript: TR['wormelle-dalton-1904-ma-marriage.jpg']
        },
        {
          file: 'sources/william-wormell-1900-census.jpg',
          thumb: 'sources/thumbs/william-wormell-1900-census.jpg',
          title: 'William C. & Elizabeth Wormell (Boston Ward 1) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Boston Ward 1 (East Boston), Suffolk County, MA (NARA)',
          notes: 'Enumerates Elizabeth (Lawley) Wormell with husband William C. Wormell in East Boston.',
          transcript: TR['william-wormell-1900-census.jpg']
        }
      ],
      chartNotes: '1867 Boston marriage confirms parents James & Isabella and Sydney, C.B. origin, while highlighting a 4-way birth-year conflict (1900 census & W654 Soundex June 1841 vs. 1867 marriage age 24 / 1880 age 37 vs. 1921 Winthrop death cert June 14, 1844 vs. unsupported July 1848; redirect 1841–48 Anglican baptism searches to Sydney Mines since North Sydney Anglican baptisms begin only in 1883). Primary Nov. 8, 1921 Winthrop civil death certificate (#170, Archive.org PDF p. 1125; Woodlawn Cemetery, Everett) documents severe informant errors by Maude Hutchinson (61 Birch Rd.): entered "married" (13 yrs. after William’s 1908 death), "Boston, Mass" birthplace, and Field 12 maternal maiden name "Elizabeth Musgrave" (conflating grandmother with Isabella Kelly — keep Elizabeth Musgrave strictly two generations up!). Caveated leads (cited only): (1) 1867 Boston Directory p. 682 & 1869 Wesleyan Alumni Records #546 identify Rev. Samuel Foster Upham at First M.E. Church, Hanover St. (1866 / 1867–69) as a possible officiant for marriage #2193 based on faint ditto marks below crossed entry #2192 (neither names the family or proves wedding site/membership; Zion’s Herald Oct. 3–Nov. 28, 1867 had no notice), while three Boston City Registrar office leads (Winsor, Memorial History of Boston Vol. I pp. xxi–xxii [27 marriage vols. 1651–1879 & separate 35 intention vols. 1707–1879]; 1867 Boston City Docs Health p. 81 [City Registrar Nicholas A. Apollonio recording marriages & issuing intention certificates]; and 1892 Whitmore Explanatory Note leaf n8 [distinct marriage & intention number sequences — warning NOT to assume #2193 equals the intention number; none names the family]) guide the separate pre-Aug. 22, 1867 intention lookup; (2) East Boston street/atlas locators — 1870 Chelsea Court (156 Chelsea, Ward 1, separate from Chelsea Place; 1870 M593 r640 scanned without a confident household), 1880 Ward 1 (206 Saratoga), 1886–87 directories ("Mrs. William C. Wormell, 2 Homer", pp. 1231 & 1303 — married style only; 1884 Plate Q & 1892 Plate 25 show 2 Homer under Heirs of Ed. McLaughlin), 1892 Plate 21 (separating 288 vs. 285 Princeton), and 1900 Boston ED 1158 sh. 11B (June 7, lines 87–89: unrelated second household at 252 East Eagle — keep distinct from June 4 sh. 5B!); (3) 1908 Winthrop Directory p. 859, 1910 Winthrop census (ED 1690 sh. 16B, 234 Bowdoin St.: William S. & Maud Hutchinson with single sister-in-law Isabell H. Wormelle, ~37, MA, father Germany, mother MA), 1920 MA Soundex W654 card (NARA M1567 roll 323, p. 4733: younger Massachusetts-born sister-in-law Elizabeth Wormell, 48, at 61 Birch Rd., Winthrop), and later collateral Winthrop census leads — April 1930 (ED 13-579 sh. 8B–9A, Birch Rd.: William & Maude W. Hutchinson, ~54; Maude b. MA, father Germany, mother New York — enumerator conflict with earlier schedules & 1867 Sydney, C.B. marriage, establishing no new birthplace; do not infer kinship from adjacent Frederick & Eloise on 8B–9A) and April 1940 (ED 13-98 sh. 8B, 61 Birch Rd., hh 143: widowed Maude W. Hutchinson, 66, with son Frederick W., 38; T1224 r101 f639 p. 24 maps ED 13-98 to part of 1930 ED 13-579; no parent of Maude named) — all separate younger Massachusetts-born Wormelle relatives in the Hutchinson household from Cape Breton–born widow Elizabeth R. Lawley; (4) collateral possible-son Avard L. Wormelle leads (keep provisional pending WWI draft card & NH/MA marriage to Luetta Lewis) — Portsmouth, NH published birth table (Athenaeum p. 9, Dec. 20, 1902 inferred) for Edthea M., parents Avard Wormell (machinist, b. East Boston) & Luetta Lewis (b. Nova Scotia), two Feb. 5, 1919 Boston U.S. District Court naturalization witness affidavits signed "Avard L. Wormelle" (machinist, Charlestown, with Paul B. Hill — M1368 r80 0151 #79787 Thomas & 0154 #79788 Egan, both dismissed; no parents or kinship stated), 1920 MA Soundex W654 (M1567 r323 p. 4726) & Jan. 8, 1920 Charlestown Ward 4 ED 86 sh. 8 lines 29–31 (T625 r729 n1057, 143 Rutherford Ave.: Avard Wormell 41 machinist in shop, b. MA, father "Connecticut" & mother "Nova Scotia" [matching Cape Breton/Canada Eng. on mother’s side while conflicting on father’s], wife Luetta 38 b. Maine [conflicting with 1902 Portsmouth Nova Scotia], dau. Edytha 17 b. NH; no parents named), 1920–30 Boston Resident Lists at 143 Rutherford Ave. (Apr. 1920 p. 16 E — separate from 1912–18 electrician Albert Bermell/Wornell/Wormelle/Burnell at 143) & 22 Union St. (1922–30 Ward 4 -> Ward 2: Avard L. / Abbott L. / Abard / Warmelle across cutlery, machinist, cutler [1924], cutter [1925 prints "cutter", not "cutler"!], butcher [1926–29], and machinist 50 [1930]; wife Luetta F. / Luretta / Loretta / Leretta F.; daughter Editha / Edytha M. through 1927; 1930 co-residents Edytha W. & Melvin H. Coffin, both 27, formerly Somerville — no relationship stated), a negative Apr. 4, 1930 Boston Ward 2 census check at 22 & 22½ Union St. (T626 r943 ED 13-62 sh. 4A–4B: Carroll/Doherty at 22, neither Warmelle nor Coffin visible despite 1930 street list p. 19), 1932–40 Boston Ward 2 street lists (1932 p. 17 absent at 22 Union; 1933 p. 17 50 Tremont machinist 55 & Luetta F. 53 giving prior Apr. 1932 "22 Union"; 1935 p. 17 50 Tremont "Avon L. Wormelle, fisherman 56" & Luetta F. housekeeper 53; 1936 p. 5 & 1940 p. 5 57 Bartlett machinist 56/61), and Apr. 12, 1940 Boston Ward 2 ED 15-68 sh. 15A lines 24–25 (T627 r1659 f177, 57 Bartlett, hh 289, rent $10: circled-X informant Avard Wormell 62, b. MA, Grade 8, unemployed 260 wks, Cutler in Knife factory [PW, $0 in 1939], & wife Loretta 58, b. ME, Grade H1, WPA Seamstress on Sewing project [GW, 36 hrs/wk, 20 wks / $224 in 1939]; no parents or parental birthplaces!).',
      sources: [
        { label: 'Massachusetts Marriage Register — William Womell & Elizabeth Lawley (Boston, Aug. 22, 1867, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122' },
        { label: 'Boston City Registrar Office Lead (1867, City Docs Health p. 81) — Nicholas A. Apollonio Marriage & Intention Duties (Archive.org)', url: 'https://archive.org/download/bub_gb_urLQbYIDC40C/page/n144.jpg' },
        { label: 'Winsor, Memorial History of Boston Vol. I (1880, pp. xxi–xxii, Office Lead) — Separate Marriage (27 Vols.) & Intention (35 Vols.) Series Through 1879 (Archive.org)', url: 'https://archive.org/download/memorialhistoryo01wins_0/memorialhistoryo01wins_0.pdf#page=49' },
        { label: 'Boston City Registrar Explanatory Note Lead (1892, Whitmore leaf n8) — Distinct Marriage vs. Intention Numbering (Archive.org)', url: 'https://archive.org/download/indextomarriagei1892bost/page/n8.jpg' },
        { label: 'Boston Directory Lead (1867, p. 682) — Possible Officiant Rev. Saml. F. Upham, First M.E. Church, Hanover St. (Archive.org)', url: 'https://archive.org/download/bd-1867/page/n673.jpg' },
        { label: 'Wesleyan University Alumni Records (1869, p. 165, #546) — Rev. Samuel Foster Upham, Hanover St. 1867–69 (Archive.org)', url: 'https://archive.org/download/alumnirecords18300wesl/alumnirecords18300wesl.pdf#page=167' },
        { label: 'Boston Directory Locator (1870, p. 21) — Chelsea Court, Ward 1 vs. Chelsea Place (Archive.org)', url: 'https://archive.org/download/bd-1870/page/n24.jpg' },
        { label: 'Boston Registrars of Voters Street List (1880, p. 52) — 206 Saratoga Ward 1 Locator (Archive.org)', url: 'https://archive.org/download/bostonsstreetssq1880bost/page/n53.jpg' },
        { label: 'Bromley East Boston Atlas (1884, Vol. 4, Plate Q) — 2 Homer, Heirs of Ed. McLaughlin (Digital Commonwealth)', url: 'https://iiif.digitalcommonwealth.org/iiif/2/commonwealth:m900rd553/full/3100,/0/default.jpg' },
        { label: 'Boston Directory Lead (1886, p. 1231) — Mrs. William C. Wormell, 2 Homer (Archive.org)', url: 'https://archive.org/download/bd-1886/page/n1263.jpg' },
        { label: 'Boston Directory Lead (1887, p. 1303) — Mrs. William C. Wormell, 2 Homer (Archive.org)', url: 'https://archive.org/download/bd-1887/page/n1311.jpg' },
        { label: 'Bromley East Boston Atlas (1892, Vol. 9, Plate 21) — Separating 288 vs. 285 Princeton (Digital Commonwealth)', url: 'https://iiif.digitalcommonwealth.org/iiif/2/commonwealth:m900r821f/full/3300,/0/default.jpg' },
        { label: 'Bromley East Boston Atlas (1892, Vol. 9, Plate 25) — 2 Homer Street Lot (Digital Commonwealth)', url: 'https://iiif.digitalcommonwealth.org/iiif/2/commonwealth:m900rg03r/full/3900,/0/default.jpg' },
        { label: '1900 U.S. Census Soundex Card — William C. & Elizabeth Wormell, 252 East Eagle (Archive.org)', url: 'https://archive.org/download/soundex1900ma312/soundex1900ma312.pdf#page=1196' },
        { label: '1900 U.S. Census Control Lead — Boston Ward 1 ED 1158 Sheet 11B: Separate Household at 252 East Eagle (Archive.org)', url: 'https://archive.org/download/12thcensusofpopu675unit/12thcensusofpopu675unit.pdf#page=778' },
        { label: 'Portsmouth, NH Published Birth Table Lead (Dec. 20, 1902 inferred, p. 9) — Edthea M., Parents Avard Wormell & Luetta Lewis (Portsmouth Athenaeum)', url: 'https://ppolinks.com/athenaeum/births_1902_1905.pdf#page=9' },
        { label: 'Winthrop Directory Lead (1908, p. 859) — Hutchinson / Wormelle Context (Archive.org)', url: 'https://archive.org/download/chelseareverewin1908unse/chelseareverewin1908unse.pdf#page=713' },
        { label: '1910 U.S. Census Lead — William S. & Maud Hutchinson with Sister-in-Law Isabell H. Wormelle, 234 Bowdoin, Winthrop (Archive.org)', url: 'https://archive.org/download/13thcensus1910po626unit/13thcensus1910po626unit.pdf#page=959' },
        { label: 'U.S. District Court MA Naturalization Witness Lead (Feb. 5, 1919, #79787 Thomas) — Apparent Signature Avard L. Wormelle, Charlestown (NARA M1368 r80 0151)', url: 'https://catalog.archives.gov/medialz/partners/boston/rg-021/595176/M1368/M1368_80/0151.jpg' },
        { label: 'U.S. District Court MA Naturalization Witness Lead (Feb. 5, 1919, #79788 Egan) — Apparent Signature Avard L. Wormelle, Charlestown (NARA M1368 r80 0154)', url: 'https://catalog.archives.gov/medialz/partners/boston/rg-021/595176/M1368/M1368_80/0154.jpg' },
        { label: '1920 U.S. Census Soundex Lead — Younger Elizabeth Wormell (48, MA), 61 Birch Rd., Winthrop (Archive.org)', url: 'https://archive.org/download/soundex1920ma323/soundex1920ma323.pdf#page=4733' },
        { label: '1920 MA Soundex W654 Collateral Lead (M1567 r323 p. 4726) — Avard Wormell 41, Luetta 38 & Edytha 17, 143 Rutherford, Boston (Archive.org)', url: 'https://archive.org/download/soundex1920ma323/soundex1920ma323.pdf#page=4726' },
        { label: '1920 U.S. Census Collateral Lead — Avard & Luetta Wormell, 143 Rutherford Ave., Charlestown (ED 86 Sh. 8, Mother "Nova Scotia", T625 r729 n1057)', url: 'https://archive.org/download/14thcensusofpopu729unit/page/n1057.jpg' },
        { label: 'Boston List of Male Residents Lead (Apr. 1, 1920, p. 16 E) — Avard Wormelle, Machinist 41, 143 Rutherford Ave. (Archive.org)', url: 'https://archive.org/download/listsofmaleresi1919bost_1/page/n611.jpg' },
        { label: 'Winthrop Civil Death Certificate #170 — Elizabeth Rachel Wormelle (Nov. 8, 1921, Archive.org PDF p. 1125)', url: 'https://archive.org/download/townofwinthropre1919wint/townofwinthropre1919wint.pdf#page=1125' },
        { label: 'Boston Evening Globe — Elizabeth R. Lawley Wormelle Notice (Nov. 10, 1921, p. 17)', url: 'https://www.newspapers.com/image/430303805/' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1922, Ward 4 p. 29) — Avard L. & Luetta F. Wormelle, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192204bost/page/n34.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1923, Ward 4 p. 28) — Abbott L., Editha & Luetta Wormelle, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192304bost/page/n31.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1924, Ward 4 p. 27) — Avard L. (Cutler), Edytha M. & Luetta Wormell, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192404bost/page/n34.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1925, Ward 2 p. 509) — Avard L. (Cutter), Edytha M. & Luetta Wormell, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192502bost/page/n514.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1926, Ward 2 p. 21) — Abard (Butcher), Edytha & Luretta Wormele, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192602bost/page/n254.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1927, Ward 2 p. 21) — Abard, Edytha & Loretta Wormele, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192702bost/page/n268.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1928, Ward 2 p. 19) — Abard & Luetta Wormell, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192802bost/page/n262.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1929, Ward 2 p. 19) — Abard (Age 43) & Luetta Wormell, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst192902bost/page/n254.jpg' },
        { label: 'Boston List of Residents Lead (Apr. 1, 1930, Ward 2 p. 19) — Avard L. & Leretta F. Warmelle with Co-Listed Coffins, 22 Union St. (Archive.org)', url: 'https://archive.org/download/listofresidentst193002bost/page/n248.jpg' },
        { label: '1930 U.S. Census Negative Address Check (Apr. 4, 1930, Boston Ward 2 ED 13-62 sh. 4A–4B) — 22 & 22½ Union St. (Carroll/Doherty Only, T626 r943, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel943/massachusettscensus00reel943.pdf#page=382' },
        { label: '1930 U.S. Census Lead — William & Maude W. Hutchinson, Birch Rd., Winthrop (ED 13-579 sh. 8B–9A, Disputed Mother Birthplace, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel961/massachusettscensus00reel961.pdf#page=557' },
        { label: 'Boston List of Residents Lead (1932, Ward 2 p. 17) — 22 Union St. Negative Check (Carroll/Doherty/Boudreau Only, Archive.org)', url: 'https://archive.org/download/listofresidentst193202bost/page/n232.jpg' },
        { label: 'Boston List of Residents Lead (1933, Ward 2 p. 17) — Avard L. (Machinist 55) & Luetta F. Wormelle, 50 Tremont St. (Prior 22 Union, Archive.org)', url: 'https://archive.org/download/listofresidentst193302bost/page/n86.jpg' },
        { label: 'Boston List of Residents Lead (1935, Ward 2 p. 17) — Avon L. (Fisherman 56) & Luetta F. Wormelle, 50 Tremont St. (Archive.org)', url: 'https://archive.org/download/listofresidentst193502bost/page/n86.jpg' },
        { label: 'Boston List of Residents Lead (1936, Ward 2 p. 5) — Avard L. (Machinist 56) & Luetta F. Wormell, 57 Bartlett St. (Prior 50 Tremont, Archive.org)', url: 'https://archive.org/download/listofresidentst193602bost/page/n336.jpg' },
        { label: 'Boston List of Residents Lead (1940, Ward 2 p. 5) — Avard (Machinist 61) & Luetta Wormell, 57 Bartlett St. (Archive.org)', url: 'https://archive.org/download/listofresidentst194002bost/page/n296.jpg' },
        { label: '1940 U.S. Census Collateral Lead (Apr. 12, 1940, Boston Ward 2 ED 15-68 sh. 15A) — Avard (62, Unemployed Cutler) & Loretta (58, WPA Seamstress), 57 Bartlett St. (NARA T627)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/suffolk-county/ed/15-68/m-t0627-01659-00177.jpg' },
        { label: '1940 U.S. Census Lead — Maude W. Hutchinson Household, 61 Birch Rd., Winthrop (ED 13-98 sh. 8B, NARA T627)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/suffolk-county/ed/13-98/m-t0627-01644-00581.jpg' },
        { label: '1940 U.S. Census ED Description Lead — Winthrop ED 13-98 Boundary Key (NARA T1224 Roll 101 Frame 639)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/ed-descriptions/ma/suffolk-county/m-t1224-00101-00639.jpg' },
        { label: 'North Sydney Shipbuilding & Loyalist Families (Nova Scotia Historical Review / novascotia.ca)', url: 'https://novascotia.ca/' }
      ]
    },
    {
      id: 'walter-dalton',
      name: 'Walter Dalton',
      dates: 'Oct. 24, 1854 – Apr. 22, 1945',
      birthYear: 1854,
      deathYear: 1945,
      birthPlace: 'Newark, Nottinghamshire, England',
      deathPlace: 'Brockton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Newark-born elastic weaver & Brockton Adventist deacon (1854–1945); buried Pine Hill Cemetery',
      summary: 'Born October 24, 1854 in Newark, Nottinghamshire, England (per his signed 1889 Brockton Police Court naturalization petition #182; GRO Q4 1854 Newark 7b 256), son of millwright William Dalton and Mary Ann Noble. Enumerated in Leicester with his parents (1861), widowed mother and Bedworth lodger Thomas Spencer (1871, elastic weaver), and stepfather Spencer (1881, greengrocer). Married Emma Bradbury (Q2 1881, Leicester), arrived in New York October 17, 1883, naturalized in Brockton November 6, 1889, embraced the Seventh-day Adventist faith with Emma in 1921 (serving many years as deacon of the Brockton church), lived with daughter Edith & son-in-law Frederick W. Wormelle at 15 Oakdale St., Brockton by 1935–40, and died at Edith’s Brockton home on April 22, 1945 (aged 90; buried Pine Hill Cemetery).',
      tidbits: [
        {
          title: '1940 Brockton Census & July 27, 1945 Atlantic Union Gleaner Obituary Resolve Death Date (Apr. 22, 1945)',
          text: 'The April 2, 1940 Brockton census (15 Oakdale St., ED 12-76 sheet 1A, informant daughter Edith D. Wormelle) enumerates widowed father-in-law Walter [W.?] Dalton (entered age 86 vs. 85 expected from Oct. 24, 1854; Na; same house in 1935). A. E. Brendel’s July 27, 1945 Atlantic Union Gleaner funeral notice (p. 6) confirms birth Oct. 24, 1854 at Newark on Trent and death April 22, 1945 at daughter Mrs. Wormelle’s Brockton home, his 1921 conversion (compare June 23–July 3, 1921 South Lancaster camp meeting notice & Emma’s Apr. 2, 1930 Gleaner obit) and long service as Brockton Adventist deacon (honorary until within 4 months of death), services at Bion Hall Funeral Home, Pine Hill Cemetery interment, and survivors Mrs. Wormelle (Brockton), Mrs. Fischer (NYC — verify Verna’s later surname independently), son William Dalton (Brockton — compare 1920 sheet 3B 779 Belmont St. correcting Soundex 729 & 1933 deed 1644/522 "William Walter Dalton"), 8 grandchildren, and 14 great-grandchildren.',
          confidence: 'verified'
        },
        {
          title: '1889 Brockton Naturalization Resolves Birth Date, Arrival & "Elastic Weaver" Trade',
          text: 'Brockton Police Court Petition #182 (Vol. 1, 1889; oath Nov. 6, 1889) gives his signed testimony: born Oct. 24, 1854 in Newark, Nottinghamshire, arrived at New York Oct. 17, 1883 (matching the Oct. 1883 Persian Monarch lead and correcting the 1900 census’s "Oct. 1855 / 1882"), and practiced the trade of "Elastic Weaver" — matching both the 1871 Leicester census and the unclear first word of his 1900 Brockton occupation.',
          confidence: 'verified'
        },
        {
          title: '1871–1881 Leicester Household Connects Newark Daltons to Bedworth, Warwickshire',
          text: 'In 1871 (163 Upper Conduit St., Leicester), widowed Mary Ann Dalton and sons Aaron (18) & Walter (16, both elastic weavers) boarded Bedworth-born elastic weaver Thomas Spencer, whom Mary Ann subsequently married — explaining how Walter met Bedworth-born wife Emma Bradbury in St. Margaret, Leicester.',
          confidence: 'verified'
        },
        {
          title: 'Sons of St. George Leadership (1906–1909) & Brockton Street / Namesake Audit (1893–1920)',
          text: 'Massachusetts press traces Walter’s fraternal leadership in the Sons of St. George: the Worcester Telegram (July 26, 1906, p. 12) lists Walter Dalton of Brockton heading Grand Lodge nominees for Assistant Messenger (1907 Fall River election; result unstated), and the Quincy Daily Ledger (June 11, 1909, p. 2) credits "D. D. G. P. Walter Dalton" of Earl Shaftesbury Lodge, Brockton, delivering remarks at Granite Lodge 193’s officer installation in Quincy (no quoted text). A probable visitor notice in the New Bedford Standard-Times (July 13, 1906, p. 8) lists "Mr. and Mrs. Walter Dalton" on a Brockton special-trolley visit to an artillery camp (omits Emma’s given name and address). Address & namesake audit: 1900 MA Soundex D435 (T1051 roll 78, p. 1388) supports "150 Ford Street" over the earlier "150 North Warren Ave." schedule transcription (compare 1893 Brockton Sanborn Sheet 37 showing 144 Ford on Block 255 and nearby Hub Gore Makers, Herbert & Rapp Co. on North Warren — contextual elastic-weaving trade match only, employment unproved; boarder Wm. Bradbury’s kinship also unproved). 1920 Soundex D435 (n2633) places Walter (65), Emma (60), and Verna (20) at 370 North Warren Ave., while adjacent card n2634 separates a distinct English-born Brockton namesake Walter E. Dalton (29, wife Marjorie L., 309 Belmont); card n2674 gives a candidate son lead William W. Dalton (32, MA, 729 Belmont, wife Edith E., 33, England — distinct from daughter Edith Emily Dalton Wormelle).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/walter-dalton-1871-uk-census.jpg',
          thumb: 'sources/thumbs/walter-dalton-1871-uk-census.jpg',
          title: 'Mary Ann & Walter Dalton (16, Elastic Weaver) — 1871 England Census (Leicester)',
          year: 1871,
          type: 'census',
          citation: '1871 Census of England & Wales — St. Margaret, Leicester, RG 10/3270, f. 17, p. 27, 163 Upper Conduit St. (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7619/images/LEIRG10_3268_3271-0290',
          notes: 'Enumerates Walter (16, Elastic Weaver, born Newark, Notts.) with widowed mother Mary Ann Dalton, brother Aaron, and Bedworth lodger Thomas Spencer.',
          transcript: TR['walter-dalton-1871-uk-census.jpg']
        },
        {
          file: 'sources/walter-dalton-1881-uk-census.jpg',
          thumb: 'sources/thumbs/walter-dalton-1881-uk-census.jpg',
          title: 'Thomas & Mary Ann Spencer with Walter Dalton (25) — 1881 England Census (Leicester)',
          year: 1881,
          type: 'census',
          citation: '1881 Census of England & Wales — St. Margaret, Leicester, RG 11/3158, p. 27, 42 Upper Conduit St. (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7572/images/LEIRG11_3156_3159-0512',
          notes: 'Shows Walter Dalton (25, unmarried, Greengrocer, born Newark) living with mother Mary Ann and stepfather Thomas Spencer just before his Q2 1881 marriage.',
          transcript: TR['walter-dalton-1881-uk-census.jpg']
        },
        {
          file: 'sources/walter-dalton-1889-naturalization.jpg',
          thumb: 'sources/thumbs/walter-dalton-1889-naturalization.jpg',
          title: 'Walter Dalton — 1889 Brockton Police Court Naturalization Petition (#182)',
          year: 1889,
          type: 'vital',
          citation: 'Massachusetts, State & Federal Naturalization Records — Police Court of Brockton, Plymouth County, Vol. 1, 1889, No. 182 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2361/images/007187264_00389',
          notes: 'Signed petition proving Oct. 24, 1854 Newark birth, Oct. 17, 1883 New York arrival, Elastic Weaver trade, and Nov. 6, 1889 citizenship oath.',
          transcript: TR['walter-dalton-1889-naturalization.jpg']
        },
        {
          file: 'sources/wormelle-dalton-1904-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormelle-dalton-1904-ma-marriage.jpg',
          title: 'Frederick W. Wormelle & Edith Emily Dalton — 1904 Brockton, MA Marriage',
          year: 1904,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Brockton, Plymouth County (Aug. 30, 1904)',
          notes: 'Primary Massachusetts marriage return uniting Frederick W. Wormelle and Edith Emily Dalton on Aug. 30, 1904 in Brockton, confirming parents on both sides.',
          transcript: TR['wormelle-dalton-1904-ma-marriage.jpg']
        },
        {
          file: 'sources/edith-dalton-1900-census.jpg',
          thumb: 'sources/thumbs/edith-dalton-1900-census.jpg',
          title: 'Walter & Emma Dalton with Edith (May 1883, England) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Brockton, Plymouth County, Massachusetts (NARA)',
          notes: 'Documents Walter and Emma Dalton in Brockton with daughter Edith (b. May 1883, England; immig. 1884).',
          transcript: TR['edith-dalton-1900-census.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1910-brockton-census.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1910-brockton-census.jpg',
          title: 'Walter & Emma Dalton (439 Ash St.) Adjacent to Frederick W. & Edith D. Wormelle (441 Ash St.) — 1910 U.S. Census',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Brockton City, Ward 2, Plymouth County, MA, ED 1185, Sheet 10B [handwritten 11B], 439 & 441 Ash St., lines 96–100 (NARA T624 roll 611, Archive.org leaf n270)',
          sourceUrl: 'https://archive.org/download/13thcensus1910po611unit/page/n270.jpg',
          notes: 'Enumerates Walter (55, Boot & Shoe Cutter, Employer, owns mortgaged house, immig. 1882 Na), Emma (50, 9 born/8 living, immig. 1883), and daughter Verna G. (10) at 439 Ash St. directly next door to daughter Edith & son-in-law Frederick W. Wormelle at 441 Ash St.',
          transcript: TR['frederick-wormelle-sr-1910-brockton-census.jpg']
        },
        {
          file: 'sources/emma-bradbury-1930-gleaner-obit.jpg',
          thumb: 'sources/thumbs/emma-bradbury-1930-gleaner-obit.jpg',
          title: 'Sister Emma Dalton Obituary (Wife of Walter Dalton) — Apr. 2, 1930 Atlantic Union Gleaner',
          year: 1930,
          type: 'newspaper',
          citation: 'Atlantic Union Gleaner (South Lancaster, MA), Vol. XXIX, No. 14, April 2, 1930, p. 6 (Adventist Archives)',
          sourceUrl: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19300402-V29-14.pdf#page=6',
          notes: 'Officiant Wm. C. Young reports Emma, wife of Walter Dalton of Brockton, died March 19, 1930 aged 71 (baptized 1921 South Lancaster camp meeting, favorite text Isaiah 35:10, Pine Hill burial).',
          transcript: TR['emma-bradbury-1930-gleaner-obit.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1940-brockton-census.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1940-brockton-census.jpg',
          title: 'Walter Dalton (86, Father-in-Law) in Wormelle Household, 15 Oakdale St. — 1940 U.S. Census',
          year: 1940,
          type: 'census',
          citation: '1940 U.S. Federal Census, Brockton City, Ward 7, Plymouth County, MA, ED 12-76, Sheet 1A, 15 Oakdale St., lines 33–36 (NARA T627 roll 1637, frame 501)',
          sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/plymouth-county/ed/12-76/m-t0627-01637-00501.jpg',
          notes: 'Enumerated widowed (age entered 86 vs. 85 expected from Oct. 1854, Na) in daughter Edith D. Wormelle’s household at 15 Oakdale St., Brockton (same house in 1935).',
          transcript: TR['frederick-wormelle-sr-1940-brockton-census.jpg']
        },
        {
          file: 'sources/walter-dalton-1945-gleaner-obit.jpg',
          thumb: 'sources/thumbs/walter-dalton-1945-gleaner-obit.jpg',
          title: 'Walter Dalton, Brockton Adventist Deacon Obituary — July 27, 1945 Atlantic Union Gleaner',
          year: 1945,
          type: 'newspaper',
          citation: 'Atlantic Union Gleaner (South Lancaster, MA), Vol. XLIV, No. 29, July 27, 1945, p. 6 (Adventist Archives)',
          sourceUrl: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19450727-V44-29.pdf#page=6',
          notes: 'Confirms Oct. 24, 1854 Newark on Trent birth, April 22, 1945 death at daughter Mrs. Wormelle’s Brockton home, long service as Brockton Adventist deacon, Bion Hall service, Pine Hill burial, and surviving children.',
          transcript: TR['walter-dalton-1945-gleaner-obit.jpg']
        }
      ],
      chartNotes: 'Newark birth (Oct. 24, 1854), 1861/1871/1881 Leicester trajectory (Leicester street/trade directories 1870–1884, Univ. of Leicester, cited only — Walter appears on the censuses only: Dec. 1870 LUL3020 p. 59 places Miss Sarah Basford at 163 Upper Conduit St. & Wm. Walling at Tower Mill Inn [plus Alfred Noble, clerk, 157 — no kinship proved] right before widowed Mary Ann Dalton & children appear at 163 in Apr. 1871; 1875 LUL6007 p. 69 shows Mrs. Jno Tarry at 42 Tower Mill; 1878 Wright LRO9017 pp. 92–93 lists Thomas Spencer, weaver, at 163 after Gordon St. beside George Purdy 165 while John Morton holds 42 Tower Mill; Apr. 1880 Wright LRO9018 title/preface/pp. 75–76 [same edition as previously cited pp. 168 & 227 — count as one directory!] prints BOTH 163 Ths. Spencer & 42 Thos. Spencer, bhs, Tower Mill [stale listing or separate man — does not prove simultaneous occupancy]; 1881 Kelly LUL2016 pp. 603 & 652 list Thomas Spencer, beer retailer, at 42 near 44 Midland Hotel [separating Wm. Merry at 163 BEFORE Gordon St. & Tom Spencer, tailor]; Dec. 1883 Wright LRO9019 p. 88 shows Thos. Bachelor at 42 Tower Mill & John Holt at 163 without transfer date), Oct. 17, 1883 NY arrival (shipping leads cited only: Oct. 17, 1883 New-York Daily Tribune p. 8 col. 4 lists steamer Persian Monarch from London as due that day [matching the approx. Oct. 17 date in 1889 petition #182; Oct. 18 reported unrelated Celtic Monarch from Havana], while Oct. 19 p. 8 col. 5 reports Persian Monarch, Dunscombe, London Oct. 5, arrived New York Oct. 18 to Patton, Vickers & Co. — corroborating the Oct. 18 sworn manifest M237 r471 f617 & candidate line 37 Walter Dalton 28 labourer, Fore steerage, without naming passengers in press), Nov. 6, 1889 Brockton naturalization (companion witness/oath frame 007187264_00390, cited only, gives Oct. 12, 1887 declaration, "393 Warren Ave." without "North" prefix [do NOT conflate with 1920 370 North Warren Ave.], oath printing "adjure" with blotted Nov. 6, 1889 signature, and witnesses Henry Turner [123 Battle, distinct from Luke Turner in 1888 deed index] & William Ward [88 Richmond]), April 25, 1910 Brockton Ward 2 census (439 Ash St., Boot & Shoe Cutter, next door to Edith & Frederick Wormelle at 441 Ash), 1906–09 Sons of St. George office (History of Brockton 1894 p. 452 identifies Earl Shaftsbury Lodge No. 188, Ryder’s Hall 246 Main St.; Walter absent from 1892 officers), 1921 Adventist conversion, 1940 Brockton residence with daughter Edith (15 Oakdale St.), and April 22, 1945 death (Pine Hill burial) verified by primary UK & MA records. Additional Brockton leads (cited only): Hayward & Howard 1898 Brockton Atlas Plate 10 (Ward 7 Warren/Ford/Cherry/Richmond/B. F. Battles Plat street context); Jan. 25, 1922 Atlantic Union Gleaner p. 6 (J. K. Jones, "A New Church Organized": Brockton Adventist church organized Jan. 7, 1922 with 16 members and Harold Williams ordained elder — no Dalton named; seek founding roll & compare Williams/Emma Dalton trustee index leads without inferring charter membership); six Massachusetts Book Work tables in the Atlantic Union Gleaner listing collateral candidates Verna Dalton (WC: Feb. 22 p. 7 [27 hrs.], Mar. 8 p. 7 [33 hrs.], May 24, 1922 p. 7 [22 hrs.]) and Valmore Shaw (BR: Jan. 23 p. 15 [23 hrs.], Jan. 30 p. 16 [upside-down header, 31 hrs.], Feb. 6, 1924 p. 15 [23 hrs.] — institutional work statistics only, no town/parent/author credit); Sept. 20, 1922 Atlantic Union Gleaner p. 5 reporting daughter Verna G. Dalton’s Aug. 31, 1922 Brockton wedding to Valmore E. Shaw (by Wm. W. Rice; no parents/street; compare 1933 deed 1644/522 & 1945 Mrs. Fischer; exclude unrelated Mar. 26, 1924 Louisa E. Wormell Rowe); and May 14, 1924 Atlantic Union Gleaner p. 3 reporting May 4, 1924 Brockton church dedication under pastor H. N. Williams (no Dalton/trustees named; compare May 12/29 deed index 1459/508 & 1462/144). Street & deed index audit: 1900 Soundex supports 150 Ford St.; 1920 Soundex 370 North Warren Ave. (distinguishing namesake Walter E. Dalton at 309 Belmont); 1930 ED 12-22 sheet 15B confirms Leavitt St. running onto sheet 16A where Walter lives at 30 Leavitt St.; original 1920 sheet 3B corrects son William W. Dalton’s address to 779 Belmont St. (vs. Soundex 729; corroborated by 1945 obit & June 9, 1933 Plymouth deed 1644/522 "William Walter Dalton"). Plymouth County TitleView index (1888–1946, uninspected books) tracks Warren Ave., 1903 declaration of trust 871/283, Oakdale/Avon/Leavitt, Feb. 1, 1930 deeds from Emma (1588/154–155), and 1933 6-grantor Exeter St. deed 1644/522 (William Walter & Edith E. Dalton, Frederick W. & Edith E. Wormelle, Valmore E. & Verna G. Shaw — verify Mrs. Fischer of NYC separately!).',
      nextLookups: [
        'Obtain Walter Dalton’s April 22, 1945 Brockton civil death certificate and Plymouth County probate file, inspect Plymouth deeds (871/283, 1588/154–155, 1644/522, 1924/361), locate the Brockton Police Court Oct. 12, 1887 declaration of intention, obtain Q2 1881 Leicester civil marriage to Emma Bradbury (7a 400; parish bracketed only, check Leicester Borough Marriages index), check Leicester city licensing register CD 5 (1878–83 Tower Mill transfers Morton->Spencer->Bachelor/Batchelor), and inspect Brockton Adventist Jan. 7, 1922 founding roll, deacon minutes, 1921 South Lancaster camp meeting register, and 1922/1924 Massachusetts Conference field-secretary weekly colporteur returns (J. E. Whelpley / T. M. Butler) for Verna Dalton & Valmore Shaw addresses/signatures.'
      ],
      sources: [
        { label: 'Brockton Police Court Naturalization Petition #182 — Walter Dalton (1889, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2361/images/007187264_00389' },
        { label: 'Brockton Police Court Naturalization Witness & Oath Page #182 — 393 Warren Ave., Nov. 6, 1889 (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2361/images/007187264_00390' },
        { label: '1861 England Census — William & Mary Ann Dalton with Walter (6), Leicester (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8767/images/LEIRG9_2282_2287-0475' },
        { label: '1871 England Census — Mary Ann & Walter Dalton, Leicester (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7619/images/LEIRG10_3268_3271-0290' },
        { label: '1881 England Census — Thomas & Mary Ann Spencer with Walter Dalton, Leicester (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7572/images/LEIRG11_3156_3159-0512' },
        { label: 'Leicester Directory Lead (Dec. 1870, LUL3020 Title, img 14086) — Spencer / Upper Conduit St. Context (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:14086/full/full/0/default.jpg' },
        { label: 'Leicester Directory Lead (Dec. 1870, LUL3020 p. 58, img 14145) — Upper Conduit St. Heading (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:14145/full/full/0/default.jpg' },
        { label: 'Leicester Directory Lead (Dec. 1870, LUL3020 p. 59, img 14146) — 163 Miss Sarah Basford & Tower Mill Wm. Walling (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:14146/full/1200,/0/default.jpg' },
        { label: 'Leicester Directory Lead (1875, LUL6007 Preface, img 14491) — Tower Mill Context (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:14491/full/1200,/0/default.jpg' },
        { label: 'Leicester Directory Lead (1875, LUL6007 p. 69, img 14557) — 42 Mrs. Jno Tarry, Tower Mill (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:14557/full/full/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1878, LRO9017 Title, img 6797) — Spencer Context (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:6797/full/full/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1878, LRO9017 p. 92, img 6886) — 163 Thomas Spencer, Weaver (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:6886/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1878, LRO9017 p. 93, img 6887) — 42 John Morton, Tower Mill (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:6887/full/full/0/default.jpg' },
        { label: 'Wright’s Leicestershire Directory Lead (1880, LRO9018 Title, img 10804) — Dates pp. 168 & 227 (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10804/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicestershire Directory Lead (Apr. 1880, LRO9018 Preface, img 10806) — Publication Date (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10806/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicestershire Directory Lead (1880, LRO9018 p. 75, img 10914) — Upper Conduit St. Heading (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:10914/full/full/0/default.jpg' },
        { label: 'Wright’s Leicestershire Directory Lead (1880, LRO9018 p. 76, img 10915) — Both 163 Ths. Spencer & 42 Tower Mill (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10915/full/1200,/0/default.jpg' },
        { label: 'Leicester Directory (LRO9018, p. 168) — Thomas Spencer, Tower Mill, 42 Upper Conduit St. (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/11007' },
        { label: 'Leicester Directory (LRO9018, p. 227) — Trade List: Thomas Spencer, Tower Mill (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/11066' },
        { label: 'Kelly’s Leicestershire Directory Lead (1881, LUL2016 Title, img 17373) — Edition Date (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17373/full/1200,/0/default.jpg' },
        { label: 'Kelly’s Leicestershire Directory Lead (1881, LUL2016 p. 603, img 17521) — 42 Thomas Spencer, Beer Retailer vs. 163 Merry (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17521/full/1200,/0/default.jpg' },
        { label: 'Kelly’s Leicestershire Directory Lead (1881, LUL2016 p. 652, img 17570) — Alpha List: Thomas Spencer, 42 Upper Conduit St. (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17570/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1883–84, LRO9019 Title, img 11524) — Post-Spencer Transition (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11524/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (Dec. 1883, LRO9019 Preface, img 11526) — Publication Date (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11526/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1883–84, LRO9019 p. 87, img 11632) — Upper Conduit St. Heading (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:11632/full/full/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1883–84, LRO9019 p. 88, img 11633) — 42 Thos. Bachelor, Tower Mill & 163 John Holt (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:11633/full/full/0/default.jpg' },
        { label: 'New-York Daily Tribune Shipping Lead (Oct. 17, 1883, p. 8, col. 4) — Steamer Persian Monarch Due Today from London (LOC Chronicling America)', url: 'https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_chrysler_ver02/data/sn83030214/00175039983/1883101701/0150.jp2' },
        { label: 'New-York Daily Tribune Shipping Lead (Oct. 19, 1883, p. 8, col. 5) — Steamer Persian Monarch (Dunscombe, London Oct. 5) Arrived NY Oct. 18 (LOC Chronicling America)', url: 'https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_chrysler_ver02/data/sn83030214/00175039983/1883101901/0166.jp2' },
        { label: 'History of Brockton, Plymouth County, MA (1894), p. 452 — Earl Shaftsbury Lodge No. 188 Lead (Archive.org)', url: 'https://archive.org/download/historyofbrockto00king/page/452.jpg' },
        { label: '1893 Sanborn Fire Insurance Map, Brockton Sheet 37 — Ford St. & Hub Gore Makers Context (Library of Congress)', url: 'https://www.loc.gov/resource/g3764bm.g036981893/?sp=39' },
        { label: 'Hayward & Howard, Atlas of Brockton (1898), Plate 10 — Ward 7 Warren/Ford/Richmond Street Context (Lead, Flickr)', url: 'https://www.flickr.com/photos/mastatelibrary/7937139834/' },
        { label: '1900 MA Soundex D435 (T1051 Roll 78, p. 1388) — Walter Dalton Household, 150 Ford St. (Archive.org)', url: 'https://archive.org/download/soundex1900ma078/soundex1900ma078.pdf#page=1388' },
        { label: 'The Standard-Times (New Bedford) — Probable "Mr. & Mrs. Walter Dalton" Artillery Camp Visit (July 13, 1906, p. 8)', url: 'https://www.newspapers.com/image/1260434184/' },
        { label: 'Worcester Telegram — Sons of St. George Assistant Messenger Nominee Walter Dalton (July 26, 1906, p. 12)', url: 'https://www.newspapers.com/image/1375666127/' },
        { label: 'Quincy Daily Ledger — D.D.G.P. Walter Dalton (Earl Shaftesbury Lodge, Brockton) Remarks (June 11, 1909, p. 2)', url: 'https://www.newspapers.com/image/1326210984/' },
        { label: '1910 U.S. Census — Walter & Emma Dalton (439 Ash) Next to Frederick W. & Edith D. Wormelle (441 Ash, Archive.org)', url: 'https://archive.org/download/13thcensus1910po611unit/page/n270.jpg' },
        { label: '1920 U.S. Census (Original Sheet 3B) — William W. & Edith E. Dalton at 779 Belmont St., Brockton (Lead, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu725unit/page/n169.jpg' },
        { label: '1920 MA Soundex D435 (n2633) — Walter, Emma & Verna Dalton, 370 North Warren Ave. (Archive.org)', url: 'https://archive.org/download/soundex1920ma080/page/n2633.jpg' },
        { label: '1920 MA Soundex D435 (n2634) — Distinct Namesake Walter E. Dalton (29), 309 Belmont (Archive.org)', url: 'https://archive.org/download/soundex1920ma080/page/n2634.jpg' },
        { label: '1920 MA Soundex D435 (n2674) — Candidate Son William W. & Edith E. Dalton, 729 Belmont (Archive.org)', url: 'https://archive.org/download/soundex1920ma080/page/n2674.jpg' },
        { label: 'Atlantic Union Gleaner — June 23–July 3, 1921 South Lancaster Camp Meeting & Verna Dalton Lead (June 8, 1921, pp. 7–8)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19210608-V20-23.pdf#page=8' },
        { label: 'Atlantic Union Gleaner — J. K. Jones, "A New Church Organized" (Jan. 7 Brockton Church, Harold Williams Elder; Jan. 25, 1922, p. 6, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220125-V21-04.pdf#page=6' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Verna Dalton, WC, 27 hrs. (Feb. 22, 1922, p. 7, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220222-V21-08.pdf#page=7' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Verna Dalton, WC, 33 hrs. (Mar. 8, 1922, p. 7, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220308-V21-10.pdf#page=7' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Verna Dalton, WC, 22 hrs. (May 24, 1922, p. 7, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220524-V21-21.pdf#page=7' },
        { label: 'Atlantic Union Gleaner — Daughter Verna G. Dalton & Valmore E. Shaw Wedding Notice (Sept. 20, 1922, p. 5, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220920-V21-38.pdf#page=5' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Valmore Shaw, BR, 23 hrs. (Jan. 23, 1924, p. 15, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19240123-V23-04.pdf#page=15' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Valmore Shaw, BR, 31 hrs. (Jan. 30, 1924, p. 16, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19240130-V23-05.pdf#page=16' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Valmore Shaw, BR, 23 hrs. (Feb. 6, 1924, p. 15, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19240206-V23-06.pdf#page=15' },
        { label: 'Atlantic Union Gleaner — Brockton Adventist Church Dedication under Pastor H. N. Williams (May 14, 1924, p. 3, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19240514-V23-20.pdf#page=3' },
        { label: 'Year Book of the Seventh-day Adventist Denomination (1924 p. 22 & 1930 p. 26) — Brockton Church, 330 Crescent St. (Lead)', url: 'https://documents.adventistarchives.org/Yearbooks/YB1930.pdf#page=28' },
        { label: 'Atlantic Union Gleaner — Sister Emma Dalton Obituary (Apr. 2, 1930, p. 6)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19300402-V29-14.pdf#page=6' },
        { label: '1930 U.S. Census (ED 12-22 Sheet 15B) — Preceding Leavitt St. Page Confirming Walter’s 30 Leavitt St. Address (Lead, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel938/page/n1071.jpg' },
        { label: '1940 U.S. Census — Walter Dalton (86) in Wormelle Household, 15 Oakdale St., Brockton (NARA T627)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/plymouth-county/ed/12-76/m-t0627-01637-00501.jpg' },
        { label: 'Atlantic Union Gleaner — Walter Dalton Obituary (July 27, 1945, p. 6)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19450727-V44-29.pdf#page=6' },
        { label: 'Plymouth County Registry of Deeds Recorded Land Index (1888–1946 Dalton–Wormelle Transactions, TitleView)', url: 'https://titleview.org/plymouthdeeds/' }
      ]
    },
    {
      id: 'emma-bradbury',
      name: 'Emma Bradbury',
      maidenName: 'Bradbury',
      dates: 'Mar. 16, 1859 – Mar. 19, 1930',
      birthYear: 1859,
      deathYear: 1930,
      birthPlace: 'Bedworth, Warwickshire, England',
      deathPlace: 'Brockton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Bedworth-born daughter of miner William Bradbury & Emma Beasley; married Walter Dalton in Leicester',
      summary: 'Born March 16, 1859 and baptized September 4, 1859 in Bedworth, Warwickshire, England (Bedworth parish register #3250, daughter of miner William Bradbury and Emma Beasley; GRO Q1 1859 Foleshill). Enumerated in Bedworth (1861) and St. Margaret, Leicester (1871, 1881) before marrying Walter Dalton (Q2 1881 Leicester), immigrating to Brockton, Massachusetts in 1884 with infant Edith, joining the Seventh-day Adventist Church at the 1921 South Lancaster camp meeting, and dying at her Brockton home on March 19, 1930 at age 71 (buried Pine Hill Cemetery).',
      tidbits: [
        {
          title: 'Apr. 2, 1930 Atlantic Union Gleaner Obituary: Died March 19, 1930, Favorite Verse Isaiah 35:10 & Pine Hill Burial',
          text: 'Wm. C. Young’s April 2, 1930 Atlantic Union Gleaner obituary (p. 6) reports that Sister Emma Dalton, wife of Walter Dalton of Brockton, died at home March 19, 1930 aged 71 after a lingering illness, leaving her husband, two daughters, and one son (omits maiden name Bradbury and contains no direct quotation). Young records her baptism nine years earlier at the South Lancaster camp meeting by Elder Stephens (compare June 23–July 3, 1921 meeting notice), notes he preached from her favorite scripture Isaiah 35:10 assisted by Elder Knipschild, and confirms interment at Pine Hill Cemetery. Plymouth County land index leads (uninspected books) record "Emma Dalton TR" with Harold N. Williams TR on 1923–24 deeds/mortgages at 330–334 Crescent St. (1459/508, 1462/144 — matching the Brockton Adventist church’s 330 Crescent St. address in 1924/1930 Yearbooks; inspect the trust instrument before crediting church office), two deeds from Emma to Walter recorded Feb. 1, 1930 (1588/154–155) weeks before her death (1932 index entries cannot prove posthumous action), and an Aug. 2, 1946 deed by "Emma Dalton by Admx. / Edith Wormelle, Admx." (1924/361).',
          confidence: 'verified'
        },
        {
          title: '1859 Bedworth Baptism Confirms Exact Birth Date (March 16, 1859) & Parents',
          text: 'Bedworth Parish Baptism #3250 (Sept. 4, 1859) explicitly enters "Born March 16th [1859]" for Emma, daughter of William and Emma Bradbury, miner of Bedworth — matching the 1900 Brockton census ("March 1859"), 1861 Bedworth census (age 2 at The Grove), and 1871/1881 St. Margaret, Leicester households.',
          confidence: 'verified'
        },
        {
          title: 'Brockton Residences (1900–1920) & 1906 Artillery-Camp Lead',
          text: '1900 MA Soundex D435 (T1051 roll 78, p. 1388) supports "150 Ford Street" over the earlier "150 North Warren Ave." transcription for the 1900 Dalton household (boarder Wm. Bradbury’s kinship to Emma remains unproved). 1920 Soundex D435 (n2633) enumerates Emma (60) with Walter (65) and daughter Verna (20) at 370 North Warren Ave. A probable press notice in the New Bedford Standard-Times (July 13, 1906, p. 8) lists "Mr. and Mrs. Walter Dalton" in a Brockton trolley party visiting an artillery camp (omits Emma’s given name and address).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/emma-bradbury-1859-bedworth-baptism.jpg',
          thumb: 'sources/thumbs/emma-bradbury-1859-bedworth-baptism.jpg',
          title: 'Emma Bradbury — Mar. 16 / Sept. 4, 1859 Bedworth, Warwickshire Parish Baptism (#3250)',
          year: 1859,
          type: 'birth',
          citation: 'Warwickshire, England, Church of England Baptisms — Parish of Bedworth, 1859, Entry No. 3250 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2446/images/4290980_00122',
          notes: 'Primary baptism register recording exact birth March 16, 1859, baptism Sept. 4, 1859, and parents William & Emma Bradbury (Miner, Bedworth).',
          transcript: TR['emma-bradbury-1859-bedworth-baptism.jpg']
        },
        {
          file: 'sources/wormelle-dalton-1904-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormelle-dalton-1904-ma-marriage.jpg',
          title: 'Frederick W. Wormelle & Edith Emily Dalton — 1904 Brockton, MA Marriage',
          year: 1904,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Brockton, Plymouth County (Aug. 30, 1904)',
          notes: 'Primary Massachusetts marriage return uniting Frederick W. Wormelle and Edith Emily Dalton on Aug. 30, 1904 in Brockton, confirming parents on both sides.',
          transcript: TR['wormelle-dalton-1904-ma-marriage.jpg']
        },
        {
          file: 'sources/edith-dalton-1900-census.jpg',
          thumb: 'sources/thumbs/edith-dalton-1900-census.jpg',
          title: 'Walter & Emma Dalton with Edith (May 1883, England) — 1900 U.S. Census',
          year: 1900,
          type: 'census',
          citation: '1900 U.S. Federal Census, Brockton, Plymouth County, Massachusetts (NARA)',
          notes: 'Enumerates Emma (Bradbury) Dalton in Brockton alongside husband Walter and English-born daughter Edith (b. May 1883, immig. 1884).',
          transcript: TR['edith-dalton-1900-census.jpg']
        },
        {
          file: 'sources/frederick-wormelle-sr-1910-brockton-census.jpg',
          thumb: 'sources/thumbs/frederick-wormelle-sr-1910-brockton-census.jpg',
          title: 'Walter & Emma Dalton (439 Ash St.) Adjacent to Frederick W. & Edith D. Wormelle (441 Ash St.) — 1910 U.S. Census',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Brockton City, Ward 2, Plymouth County, MA, ED 1185, Sheet 10B [handwritten 11B], 439 & 441 Ash St., lines 96–100 (NARA T624 roll 611, Archive.org leaf n270)',
          sourceUrl: 'https://archive.org/download/13thcensus1910po611unit/page/n270.jpg',
          notes: 'Enumerates Emma Dalton (50, M1 30 yrs., 9 children born / 8 living, England, immig. 1883) with husband Walter and daughter Verna G. (10) at 439 Ash St., directly next door to daughter Edith & Frederick W. Wormelle at 441 Ash St.',
          transcript: TR['frederick-wormelle-sr-1910-brockton-census.jpg']
        },
        {
          file: 'sources/emma-bradbury-1930-gleaner-obit.jpg',
          thumb: 'sources/thumbs/emma-bradbury-1930-gleaner-obit.jpg',
          title: 'Sister Emma Dalton Obituary (Died Mar. 19, 1930; Isaiah 35:10) — Apr. 2, 1930 Atlantic Union Gleaner',
          year: 1930,
          type: 'newspaper',
          citation: 'Atlantic Union Gleaner (South Lancaster, MA), Vol. XXIX, No. 14, April 2, 1930, p. 6 (Adventist Archives)',
          sourceUrl: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19300402-V29-14.pdf#page=6',
          notes: 'Funeral account by Wm. C. Young recording Emma’s March 19, 1930 death at age 71, 1921 South Lancaster baptism by Elder Stephens, favorite text Isaiah 35:10, and Pine Hill Cemetery burial (no maiden name).',
          transcript: TR['emma-bradbury-1930-gleaner-obit.jpg']
        }
      ],
      chartNotes: 'Bedworth origin, exact March 16, 1859 birth, parentage, 1861–1920 UK/US censuses (1900 Soundex D435 supports 150 Ford St., boarder Wm. Bradbury kinship unproved; compare 1898 Hayward & Howard Brockton Atlas Plate 10 street context; April 25, 1910 Brockton ED 1185 sh. 10B places Emma [50, 9 born/8 living, immig. 1883] & Walter at 439 Ash St. next door to Edith & Frederick Wormelle at 441 Ash St.; 1920 Soundex 370 North Warren Ave.), and exact March 19, 1930 death & Pine Hill burial (Apr. 2, 1930 Atlantic Union Gleaner p. 6) verified by primary scans. Candidate April 1884 crossing lead (cited only): the April 28, 1884 New-York Daily Tribune (p. 8, col. 3, Domestic Ports: Boston) reports steamer Marathon (Br., Wylie, Liverpool) arrived at Boston on April 27 (differing by one day from the April 28 index date for M277 r92 f453 continuation lines 253–254 candidate passengers Emma Dalton 24 & infant Emily E., After Steerage — retain both April 27/28 dates; newspaper names no passengers, and age 24 vs. March 1859 = 25 plus unnamed husband keep the manifest provisional). Additional Adventist & deed leads (cited only): Jan. 25, 1922 Atlantic Union Gleaner p. 6 (J. K. Jones, "A New Church Organized": Brockton church organized Jan. 7, 1922 with 16 members and Harold Williams ordained elder — no Dalton named; seek founding roll & compare Williams/Emma Dalton trustee index leads without inferring charter membership); six Massachusetts Book Work tables in the Gleaner listing collateral candidates Verna Dalton (WC: Feb. 22, Mar. 8, May 24, 1922, p. 7) and Valmore Shaw (BR: Jan. 23 p. 15, Jan. 30 p. 16 [upside-down header], Feb. 6, 1924 p. 15 — work statistics only, no town/parent/author credit); Sept. 20, 1922 Atlantic Union Gleaner p. 5 reports daughter Verna G. Dalton’s Aug. 31, 1922 Brockton wedding to Valmore E. Shaw (no parents/street); May 14, 1924 Gleaner p. 3 reports May 4, 1924 Brockton church dedication under pastor H. N. Williams (no Dalton/trustees named — compare Plymouth County land index leads for 1923–24 "Emma Dalton TR" & Harold N. Williams TR on 330–334 Crescent St., 1459/508 & 1462/144, plus 1924/1930 Adventist Yearbooks; inspect trust before crediting church office), Feb. 1, 1930 deeds to Walter (1588/154–155), and Aug. 2, 1946 administratrix deed by Edith Wormelle (1924/361).',
      nextLookups: [
        'Inspect Plymouth County deeds (1459/508, 1462/144 Crescent St. trust; 1588/154–155; 1924/361 administratrix), Brockton 1930 civil death certificate, Q2 1881 Leicester civil marriage (7a 400; check Leicester Borough Marriages index), opening/sworn return of M277 roll 92 frame 453 (Marathon, Wylie, Liverpool to Boston, April 27–28, 1884), 1921 South Lancaster camp meeting register, Brockton Adventist Jan. 7, 1922 founding roll, and 1922/1924 Massachusetts Conference field-secretary weekly colporteur returns (J. E. Whelpley / T. M. Butler).'
      ],
      sources: [
        { label: 'Bedworth Parish Baptism #3250 — Emma Bradbury (Mar. 16 / Sept. 4, 1859, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2446/images/4290980_00122' },
        { label: '1861 England Census — William & Emma Bradbury with Emma (2), Bedworth (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8767/images/WARRG9_2197_2199-0537' },
        { label: 'New-York Daily Tribune Shipping Lead (Apr. 28, 1884, p. 8, col. 3) — Steamer Marathon (Wylie, Liverpool) Arrived Boston Apr. 27 (LOC Chronicling America)', url: 'https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_chrysler_ver02/data/sn83030214/00175038012/1884042801/0258.jp2' },
        { label: 'Hayward & Howard, Atlas of Brockton (1898), Plate 10 — Ward 7 Warren/Ford/Richmond Street Context (Lead, Flickr)', url: 'https://www.flickr.com/photos/mastatelibrary/7937139834/' },
        { label: '1900 MA Soundex D435 (T1051 Roll 78, p. 1388) — Walter & Emma Dalton, 150 Ford St. (Archive.org)', url: 'https://archive.org/download/soundex1900ma078/soundex1900ma078.pdf#page=1388' },
        { label: 'The Standard-Times (New Bedford) — Probable "Mr. & Mrs. Walter Dalton" Artillery Camp Visit (July 13, 1906, p. 8)', url: 'https://www.newspapers.com/image/1260434184/' },
        { label: '1910 U.S. Census — Walter & Emma Dalton (439 Ash) Next to Frederick W. & Edith D. Wormelle (441 Ash, Archive.org)', url: 'https://archive.org/download/13thcensus1910po611unit/page/n270.jpg' },
        { label: '1920 U.S. Census (Original Sheet 3B) — William W. & Edith E. Dalton, 779 Belmont St. (Lead, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu725unit/page/n169.jpg' },
        { label: '1920 MA Soundex D435 (n2633) — Walter, Emma & Verna Dalton, 370 North Warren Ave. (Archive.org)', url: 'https://archive.org/download/soundex1920ma080/page/n2633.jpg' },
        { label: 'Atlantic Union Gleaner — June 23–July 3, 1921 South Lancaster Camp Meeting & Verna Dalton Lead (June 8, 1921, pp. 7–8)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19210608-V20-23.pdf#page=8' },
        { label: 'Atlantic Union Gleaner — J. K. Jones, "A New Church Organized" (Jan. 7 Brockton Church, Harold Williams Elder; Jan. 25, 1922, p. 6, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220125-V21-04.pdf#page=6' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Verna Dalton, WC, 27 hrs. (Feb. 22, 1922, p. 7, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220222-V21-08.pdf#page=7' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Verna Dalton, WC, 33 hrs. (Mar. 8, 1922, p. 7, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220308-V21-10.pdf#page=7' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Verna Dalton, WC, 22 hrs. (May 24, 1922, p. 7, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220524-V21-21.pdf#page=7' },
        { label: 'Atlantic Union Gleaner — Daughter Verna G. Dalton & Valmore E. Shaw Wedding Notice (Sept. 20, 1922, p. 5, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19220920-V21-38.pdf#page=5' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Valmore Shaw, BR, 23 hrs. (Jan. 23, 1924, p. 15, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19240123-V23-04.pdf#page=15' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Valmore Shaw, BR, 31 hrs. (Jan. 30, 1924, p. 16, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19240130-V23-05.pdf#page=16' },
        { label: 'Atlantic Union Gleaner — Mass. Book Work Table: Valmore Shaw, BR, 23 hrs. (Feb. 6, 1924, p. 15, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19240206-V23-06.pdf#page=15' },
        { label: 'Atlantic Union Gleaner — Brockton Adventist Church Dedication under Pastor H. N. Williams (May 14, 1924, p. 3, Lead)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19240514-V23-20.pdf#page=3' },
        { label: 'Year Book of the Seventh-day Adventist Denomination (1924 & 1930) — 330 Crescent St. Church Address (Lead)', url: 'https://documents.adventistarchives.org/Yearbooks/YB1930.pdf#page=28' },
        { label: 'Atlantic Union Gleaner — Sister Emma Dalton Obituary (Apr. 2, 1930, p. 6)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19300402-V29-14.pdf#page=6' },
        { label: 'Atlantic Union Gleaner — Walter Dalton Obituary (July 27, 1945, p. 6)', url: 'https://documents.adventistarchives.org/Periodicals/ALUG/ALUG19450727-V44-29.pdf#page=6' },
        { label: 'Plymouth County Registry of Deeds Recorded Land Index (1888–1946 Emma Dalton & TR Leads, TitleView)', url: 'https://titleview.org/plymouthdeeds/' },
        { label: 'Daltons in History (Dalton Genealogical Society)', url: 'https://www.daltongenealogicalsociety.org/' }
      ]
    },
    {
      id: 'moses-phillips',
      name: 'Moses Phillips',
      nicknames: ['Moses Philips Jr.'],
      dates: 'c. 1856 – 1887',
      birthYear: 1856,
      deathYear: 1887,
      birthPlace: 'Canada (per 1880–84 MA records)',
      deathPlace: 'Massachusetts',
      branch: 'wormelle',
      generation: 4,
      status: 'conflict',
      tagline: 'Canada-born Wilbraham barber & paper maker; unresolved 1880 "Moses H. Hoyle" surname puzzle',
      summary: 'Recorded as a Canada-born paper maker on son Frederick C. Phillips’s July 16, 1884 Wilbraham birth register (and on a Feb. 8, 1883 Wilbraham stillbirth), conflicting with secondary accounts of a Massachusetts-born lifelong barber. Six weeks before the August 1, 1880 Wilbraham marriage of "Moses H. Hoyle" (22, barber, born Canada, parents Moses & Lizzie) to Viola Hall, the June 16, 1880 Wilbraham census (p. 23) enumerates single 22-year-old Canada-born barber "Moses Philips Jr." with parents Moses (53, carpenter, Canada) and Elizabeth (51, NY) — one page away from Viola Hall.',
      tidbits: [
        {
          title: 'The 1880 Wilbraham "Phillips" vs. "Hoyle" Puzzle',
          text: 'On June 16, 1880 (Wilbraham ED 285 p. 23), 22-year-old Canada-born barber Moses Jr. appears under "Philips" with parents Moses & Elizabeth; on August 1, 1880 (Wilbraham marriage #9, Rev. Thos. J. Sullivan of Palmer), 22-year-old Canada-born barber "Moses H. Hoyle" (parents Moses & Lizzie Hoyle) marries Viola Hall (24, Tyringham, Jacob & Fidelia Hall); yet their 1883 stillbirth, 1884 birth of Frederick, and Viola’s 1891 remarriage all use "Phillips." Inspect the Palmer Catholic church register to test whether Hoyle was an alias, dit-name, or clerical shift.',
          confidence: 'conflict'
        },
        {
          title: 'Oct. 22, 1886 Holyoke Daily Transcript Reconciles Barber & Mill Trades (vs. Secondary 1887 Death)',
          text: 'The Holyoke Daily Transcript (Fri., Oct. 22, 1886, p. 1, no. 1248) reports that Moses H. Phillips died that morning of typhoid fever, leaving a family (unnamed). It places his shop in Maegdefrau’s building, traces him from Collins Depot, notes he belonged to Court Pride of the Valley of Foresters, and resolves the apparent trade conflict between the June 1880 Wilbraham census / Oct. 22, 1886 South Hadley death #47 ("Moses Philips", married barber, 30, Canada, typhoid) and his July 16, 1884 Wilbraham birth entry ("paper maker"): he first "worked in a mill, running his barber shop evenings," then left mill work. Sharing middle initial H. and the barber trade with groom Moses H. Hoyle (Aug. 1, 1880 marriage #9) strengthens the case for inspecting the Palmer parish register without proving an alias; check the Foresters death-benefit ledger for a named spouse to settle 1886 vs. secondary 1887.',
          confidence: 'strong-lead'
        },
        {
          title: 'Sept. 24, 1881 North Wilbraham Evening Barber Shop Notice & Regional Parish/Lodge Controls',
          text: 'The Palmer Journal (Sept. 24, 1881, p. 3, col. 1, continuing North Wilbraham local items) reports: "Moses Phillips has opened a barber’s shop in the basement of the brick block, where he will be found each evening of the week" — favoring 22-year-old barber Moses Jr. (father was a carpenter) and directly matching his Oct. 22, 1886 Holyoke obituary recalling evening barbering alongside mill work after coming from Collins Depot (Chauncey Peck’s 1914 History of Wilbraham pp. 282–283 equates Collins Depot = North Wilbraham, distinct from Collins station in Ludlow). Contextual leads cited only: (1) Palmer Journal Sept. 9, 1882 p. 2 reports a state agent removing one bottle of lager from premises called "Moses Phillips’ saloon" — gives no age, address, occupation, arrest, or charge; do NOT assign to Moses Sr. or Jr., infer an offense, or equate with the 1881 barber shop; (2) 1884 Palmer Directory (pp. 6, 35) & J. H. Temple’s 1889 History of Palmer (pp. 249–250) confirm North Wilbraham belonged to St. Thomas’s Catholic parish under Rev. Thomas J. Sullivan (1878–June 20, 1889, distinct from agent T. J. Sullivan); (3) 1885 Holyoke City Directory (South Hadley Falls section, pp. 294, 311) identifies Ancient Order of Foresters Court Pride of the Valley No. 6528 (Forester’s Hall, Main St., Sec. C. H. Bellamy, 2nd & 4th Tuesdays) and carpet weaver Frederick Maegdefrau on Main St. (Hampshire County).',
          confidence: 'verified'
        },
        {
          title: '1880 North Wilbraham Newspaper Leads & 1900 Census Nativity (Cited Only)',
          text: 'Two Palmer Journal notices from North Wilbraham (cited only) introduce an unresolved date discrepancy: Saturday, July 31, 1880 (p. 2, n122) reports a marriage and outdoor reception for Moses Phillips "last Sunday" (implying July 25, predating the Aug. 1, 1880 civil return #9 for Moses H. Hoyle & Viola Hall and naming no bride or occupation — check both Sundays in Fr. Sullivan’s Palmer register rather than equating them); and Sept. 18, 1880 (p. 2, n150) notes a Moses Phillips to furnish supper for a Monday Liberty Hall dance (does not distinguish Moses Sr. vs. Jr.). On the 1900 Chicopee census (ED 510 Sheet 15B), son Fred Phillips’s unnamed father’s birthplace is entered specifically as "Canada (Fr)."',
          confidence: 'conflict'
        }
      ],
      documents: [
        {
          file: 'sources/moses-phillips-1880-census.jpg',
          thumb: 'sources/thumbs/moses-phillips-1880-census.jpg',
          title: 'Moses Philips Jr. (22, Barber, Canada) with Moses & Elizabeth — 1880 U.S. Census (Wilbraham)',
          year: 1880,
          type: 'census',
          citation: '1880 U.S. Federal Census, Wilbraham, Hampden County, MA, ED 285, p. 23 (stamped 191 C), lines 31–37 (NARA T9 roll 534)',
          sourceUrl: 'https://archive.org/download/10thcensus0534unit/page/n383.jpg',
          notes: 'Enumerates 22-year-old single Canada-born barber Moses Philips Jr. with parents Moses (53, Canada) & Elizabeth (51, NY), one page after Viola Hall.',
          transcript: TR['moses-phillips-1880-census.jpg']
        },
        {
          file: 'sources/viola-hall-1880-hoyle-marriage.jpg',
          thumb: 'sources/thumbs/viola-hall-1880-hoyle-marriage.jpg',
          title: 'Moses H. Hoyle & Viola Hall — Aug. 1, 1880 Wilbraham Marriage (#9, Surname Puzzle)',
          year: 1880,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Town of Wilbraham, 1880, Entry No. 9 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_b139278-00438',
          notes: 'Groom surname clearly reads "Hoyle" (22, barber, Canada, parents Moses & Lizzie) marrying Viola Hall (24, Tyringham, Jacob & Fidelia); Hoyle → Phillips shift unresolved.',
          transcript: TR['viola-hall-1880-hoyle-marriage.jpg']
        },
        {
          file: 'sources/moses-phillips-1881-palmer-journal-barber.jpg',
          thumb: 'sources/thumbs/moses-phillips-1881-palmer-journal-barber.jpg',
          title: 'Moses Phillips Opens Evening Barber Shop in North Wilbraham — Sept. 24, 1881 Palmer Journal',
          year: 1881,
          type: 'newspaper',
          citation: 'The Palmer Journal (Palmer, MA), Vol. XXXII, No. 27, Saturday, September 24, 1881, p. 3, col. 1 (Archive.org frame n156)',
          sourceUrl: 'https://archive.org/download/palmerjournal1881/page/n156.jpg',
          notes: 'Unsigned North Wilbraham item reporting Moses Phillips opened a basement barber shop in the brick block with evening hours — matching 1880 barber trade & 1886 Holyoke obituary.',
          transcript: TR['moses-phillips-1881-palmer-journal-barber.jpg']
        },
        {
          file: 'sources/frederick-phillips-1884-ma-birth.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1884-ma-birth.jpg',
          title: 'Frederick C. Phillips — July 16, 1884 Wilbraham, MA Birth Register',
          year: 1884,
          type: 'birth',
          citation: 'Massachusetts, Birth Records, 1840–1915 — Town of Wilbraham, 1884, Entry No. 12 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139311-00495',
          notes: 'Records parents Moses (Paper Maker, born Canada) and Viola (born Monterey) Phillips.',
          transcript: TR['frederick-phillips-1884-ma-birth.jpg']
        },
        {
          file: 'sources/phillips-pratt-1914-ma-marriage.jpg',
          thumb: 'sources/thumbs/phillips-pratt-1914-ma-marriage.jpg',
          title: 'Fred C. Phillips & Ethel A. Pratt — Aug. 15, 1914 Stoughton, MA Marriage',
          year: 1914,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Town of Stoughton, 1914, p. 133, Entry No. 40 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132',
          notes: 'Names groom’s parents as Moses Phillips and Viola L. Hall.',
          transcript: TR['phillips-pratt-1914-ma-marriage.jpg']
        }
      ],
      chartNotes: 'Primary 1880–1886 Massachusetts records confirm Canada birthplace (1900 Chicopee census adds "Canada [Fr]") and reconcile his barber & paper-maker trades via the Sept. 24, 1881 Palmer Journal evening barber shop notice (North Wilbraham = Collins Depot per Peck 1914 p. 283) and the Oct. 22, 1886 Holyoke Daily Transcript notice (Court Pride of the Valley No. 6528 of Foresters, Main St., South Hadley Falls per 1885 directory p. 311; typhoid death matching South Hadley #47). Note also on the June 16, 1880 Wilbraham schedule (p. 23, l. 37) that the enumerator marked cols. 22–23 (Cannot read / Cannot write) for Moses Philips Jr. — search witnessed marks or dictated statements alongside signatures. Comparative & trade-directory leads (cited only): (1) June 18, 1880 Wilbraham ED 285 p. 29 (stamped 194 A, lines 1–2, dw. 241 fam. 285) enumerates painter Howard Ensworth (26, Mass.) & wife Lizzie (20 [visually verified "20", not "21"], paper mill, Mass., parents’ birthplaces blank) — testing May 12, 1880 Wilbraham marriage #7 (Howard K. Ensworth 24 & Canada-born Lizzie Hole/Hale 18, parents Moses & Lizzie) against Aug. 1 #9 (Moses H. Hoyle) and single Elizabeth 18 in the Philips household on p. 23 (do NOT merge these women; neither Moses is named on p. 29); (2) W. B. Gay & Co. Business Directory of Hampshire County, 1886–’87 (Part 2, pp. 225, 227, 229–230, 279–280) lists no Phillips or Hoyle, yet omits South Hadley Falls barber Emil Schmidt (p. 230) from the p. 280 classified Barbers list (naming only Arthur McGuire, p. 227) — proving incomplete coverage and barring any negative inference against Moses’s 1886 Maegdefrau shop. Parish directory leads (cited only): 1880 & 1884 Sadliers assign N. Wilbraham to Monson St. Patrick’s vs. S. Wilbraham to Palmer St. Thomas’s (differing from Temple 1889 p. 250 -> check BOTH Monson & Palmer for July 25 / Aug. 1, 1880 banns and post-July 16, 1884 baptism!), while 1886 Sadliers (n324) places St. Patrick’s South Hadley under Rev. Eugene Toher (distinct from St. Patrick’s Monson — Oct. 1886 funeral register lead). Open conflicts & strict caveats: June 1880 "Moses Philips Jr." vs. Aug. 1, 1880 "Moses H. Hoyle" civil marriage #9 vs. July 31, 1880 Palmer Journal ("last Sunday" = July 25, unnamed bride); Oct. 22, 1886 death vs. secondary 1887; and Sept. 9, 1882 Palmer Journal "Moses Phillips’ saloon" lead (cannot be assigned to father or son, no charge/outcome, do not link to 1881 barber shop).',
      nextLookups: [
        'Inspect BOTH St. Thomas’s Catholic parish registers in Palmer Village (Rev. Thos. J. Sullivan, 1878–June 20, 1889) AND St. Patrick’s in Monson (per 1880 & 1884 Sadliers placing N. Wilbraham under Monson) for July 25 & Aug. 1, 1880 marriages/banns under Hoyle/Houle/Phillips and post-July 16, 1884 baptisms, St. Patrick’s South Hadley (Rev. Eugene Toher, 1886 Sadliers) for Oct. 1886 burial, Wilbraham marriage intentions (May & July 1880, incl. #7 Ensworth/Hole & Indian Orchard officiant register), AOF Court Pride of the Valley No. 6528 minutes/death rolls (Oct. 26 & Nov. 9, 1886), NARA M1299 New England naturalization index rolls 75 (H400) & 100 (P412), and Hampshire County (South Hadley 1886–89) & Hampden County probate (checking for witnessed marks as well as signatures).'
      ],
      sources: [
        { label: '1880 U.S. Census — Moses Philips Jr. (Barber), Wilbraham, MA, ED 285 p. 23 (Archive.org)', url: 'https://archive.org/download/10thcensus0534unit/page/n383.jpg' },
        { label: '1880 U.S. Census Comparison Lead — Howard (26) & Lizzie (20) Ensworth, Wilbraham ED 285 p. 29 (Testing Marr. #7 vs. #9, Archive.org)', url: 'https://archive.org/download/10thcensus0534unit/page/n389.jpg' },
        { label: 'Sadliers’ Catholic Directory (1880), n435 — N. Wilbraham (Monson) vs. S. Wilbraham (Palmer) Parish Lead (Archive.org)', url: 'https://archive.org/download/catholic-almanac-1880/page/n435.jpg' },
        { label: 'The Palmer Journal — North Wilbraham Notice of Moses Phillips Marriage Lead (July 31, 1880, n122, Archive.org)', url: 'https://archive.org/download/palmerjournal1880/page/n122.jpg' },
        { label: 'Massachusetts Marriage Register — Moses H. Hoyle & Viola Hall (Wilbraham, Aug. 1, 1880, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_b139278-00438' },
        { label: 'The Palmer Journal — North Wilbraham Liberty Hall Dance Supper Lead (Sept. 18, 1880, n150, Archive.org)', url: 'https://archive.org/download/palmerjournal1880/page/n150.jpg' },
        { label: 'The Palmer Journal — Moses Phillips Opens North Wilbraham Evening Barber Shop (Sept. 24, 1881, p. 3, Archive.org)', url: 'https://archive.org/download/palmerjournal1881/page/n156.jpg' },
        { label: 'The Palmer Journal — Unattributed Namesake Lead: "Moses Phillips’ Saloon" (Sept. 9, 1882, p. 2, Archive.org)', url: 'https://archive.org/download/palmerjournal1882/page/n143.jpg' },
        { label: 'Palmer & Monson Directory (1884), pp. 6 & 35 — Rev. Thomas J. Sullivan at St. Thomas’s (Lead, Archive.org)', url: 'https://archive.org/download/palmmondirectory1884/palmmondirectory1884.pdf#page=10' },
        { label: 'Sadliers’ Catholic Directory (1884), n458 — Monson vs. Palmer Parish Locator for 1884 Baptism (Lead, Archive.org)', url: 'https://archive.org/download/SadliersCatholicDirectory1884/page/n458.jpg' },
        { label: 'Massachusetts Birth Register — Frederick C. Phillips (Wilbraham, July 16, 1884, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139311-00495' },
        { label: 'Holyoke City Directory (1885), South Hadley Falls pp. 294 & 311 — AOF Court 6528 & Maegdefrau (Lead, Archive.org)', url: 'https://archive.org/download/holyokemassachus00pric/holyokemassachus00pric.pdf#page=325' },
        { label: 'Sadliers’ Catholic Directory (1886), n324 — St. Patrick’s South Hadley (Rev. Eugene Toher, Funeral Lead, Archive.org)', url: 'https://archive.org/download/catholic-directory-1886/page/n324.jpg' },
        { label: 'W. B. Gay & Co. Business Directory of Hampshire County (1886–’87, Part 2 pp. 225–230, 279–280, Lead) — Incomplete South Hadley Falls Barbers Control (Archive.org)', url: 'https://archive.org/download/gazetteerofhamps00gayw/gazetteerofhamps00gayw.pdf#page=727' },
        { label: 'The Daily Transcript (Holyoke, MA) — Moses H. Phillips Death Notice & Barber/Mill Reconciliation (Oct. 22, 1886, p. 1)', url: 'https://www.newspapers.com/image/836555874/' },
        { label: 'Candidate Death Lead — Moses Philips (South Hadley, Oct. 22, 1886, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b139336-00035' },
        { label: 'J. H. Temple, History of the Town of Palmer (1889), pp. 249–250 — St. Thomas Parish & North Wilbraham (Lead, Archive.org)', url: 'https://archive.org/download/historyoftownofp00temp/page/n271.jpg' },
        { label: '1900 U.S. Census — Stepson Fred Phillips (Father Born Canada [Fr]), Chicopee, MA, ED 510 Sheet 15B (Archive.org)', url: 'https://archive.org/download/12thcensusofpopu649unit/page/n709.jpg' },
        { label: 'Chauncey E. Peck, History of Wilbraham (1914), pp. 216, 282–283, 430 — Collins Depot = North Wilbraham (Lead, Archive.org)', url: 'https://archive.org/download/historyofwilbrah00peck/historyofwilbrah00peck.pdf#page=301' },
        { label: 'Massachusetts Marriage Register — Fred C. Phillips & Ethel A. Pratt (Stoughton, Aug. 15, 1914, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132' }
      ]
    },
    {
      id: 'viola-hall',
      chartNotes: 'Verified across primary MA vital returns (1880–1914): Tyringham/Lee birth c. 1856, father Jacob Hall, 1880 marriage to Moses H. Hoyle (surname puzzle; compare July 31, 1880 Palmer Journal lead citing "last Sunday" = July 25 without naming bride; 1880 & 1884 Sadliers place N. Wilbraham under Monson St. Patrick’s vs. S. Wilbraham under Palmer St. Thomas’s, differing from Temple 1889 pp. 249–250 -> check BOTH parishes!), 1884 birth of Frederick C. Phillips, Feb. 10, 1891 remarriage as "Viola Phillips" to John Connors (officiant Rev. Thos. P. McDonnell, Catholic priest at Palmer — distinct from Sullivan; all three 1891 town copies support second marriage; 1891 Sadliers n405 separates Chicopee vs. Chicopee Falls and lists Wm. F. Hart at Palmer without overriding McDonnell on civil copies; 1892 Sadliers n423 switches N. Wilbraham to Palmer [printed revision only] and lists Worcester "Thomas McDonnell" lacking middle initial), Sept. 6, 1891 Chicopee birth #323 of son William Connors ("Viola M Hall", Tyringham — middle initial M vs. L.), and Apr. 13, 1899 Chicopee death (pneumonia, age 43; 1898 Hoffmanns n540 lists Chicopee parishes for Apr. 1899 funeral, names N. Wilbraham mission St. Cecilia’s [do not back-project to 1880], and lists Turner’s Falls "Thos. P. McDonnell" [matching initials alone cannot prove 1891 officiant]). Fourteen months post-death, the 1900 Chicopee census (ED 510 Sheet 15B) places Fred Phillips (15, stepson) and William (8) with widowed John Connors (mother unnamed; erroneous "Ireland" birthplace entry). North Wilbraham paper-mill boarding leads (cited only; neither identifies Viola, manager, or employer): (1) Jan. 10, 1880 Palmer Journal (p. 2, North Wilbraham) reports the paper-mill boarding house (~40 boarders) passing from Mrs. T. G. Houghton to Mr. Cunningham of Hampden; (2) June 15, 1880 Wilbraham ED 285 p. 21 (stamped 190 A, lines 48–50) opens dwelling 197 / family 222 with laborer Henry C. Butler (40 [visually verified "40", not "41"], Mass.), wife Adaline (39, Canada) & daughter (10) directly preceding June 16 p. 22 boarders (incl. Viola Hall at l. 5) before a separate Cunningham household (198/223) begins at l. 47. Maternal name differs between Fidelia (1870/1880/1899) and Ann D./Ann Dee (1891); indirect maternal household leads (cited only): 1850 New Marlborough, Berkshire Co., MA census (M432 r306, n537 / PDF img 538, Family 109, lines 1–8) enumerates Luth[er] M. Hall (farmer), Margaret (41), and Fidelia Hall (16, school mark) — consistent with 1853 Tyringham marriage #3 (Fidelia, 19, b. New Marlborough, parents Luther & Margaret), though 1850 lacks a relationship column, omits Viola, and does not explain "Ann Dee" on 1891 returns; preceding sheet n536 (side 541, lines 30–42) records distinct New Marlborough Hall households (George & Cynthia Hall; Betsey Hall in Wheeler household — same surname and enumeration proximity prove no kinship; use to separate households in Berkshire probate/land indexes).',
      name: 'Viola L. Hall',
      maidenName: 'Hall',
      nicknames: ['Viola Phillips', 'Viola L. Connors'],
      dates: 'c. 1856 – Apr. 13, 1899',
      birthYear: 1856,
      deathYear: 1899,
      birthPlace: 'Tyringham / Lee, MA',
      deathPlace: 'Chicopee, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Berkshire-born paper mill operative; 1891 marriage & 1899 Chicopee death prove Hall–Phillips–Connors chain',
      summary: 'Born circa 1856 in Tyringham (or Lee), Berkshire County, Massachusetts, daughter of Jacob Hall and Fidelia Hall (1870 Lee census shows Viola L. Hall, 14, working in a paper mill; 1880 Wilbraham census p. 22 shows boarder Viola Hall, 24, paper mill). Married "Moses H. Hoyle" in Wilbraham on August 1, 1880, bore son Frederick C. Phillips with Moses Phillips on July 16, 1884, remarried bricklayer John Connors in Palmer on February 10, 1891 under the surname "Viola Phillips," and died of pneumonia in Chicopee on April 13, 1899 at age 43.',
      tidbits: [
        {
          title: '1891 Remarriage & 1899 Chicopee Death Lock Together Hall, Phillips & Connors',
          text: 'Chicopee marriage #29 (Feb. 10, 1891, Palmer ceremony) records "Viola Phillips" (35, N. Wilbraham, 2nd marriage, father Jacob Hall) marrying John Connors — directly linking her Phillips and Hall surnames. Chicopee death #124/3197 (Apr. 13, 1899) confirms "Viola L. Connors" (43, wife of John Connors, pneumonia, born Tyringham, parents Jacob Hall & Fidelia of Monterey).',
          confidence: 'verified'
        },
        {
          title: 'Two Open Conflicts: 1880 Groom "Hoyle" & Mother "Fidelia" vs. "Ann D."',
          text: 'While 1870 Lee, 1880 Wilbraham marriage #9, and 1899 Chicopee death all identify her mother as Fidelia (married Jacob Hall in Tyringham July 3, 1853), all three 1891 town copies of her Connors marriage print her mother as "Ann D." or "Ann Dee." Her 1880 marriage also names the groom "Moses H. Hoyle" on Aug. 1, 1880 — conflicting with the July 31, 1880 Palmer Journal report of a Moses Phillips marriage "last Sunday" (July 25, bride unnamed).',
          confidence: 'conflict'
        },
        {
          title: 'Sept. 6, 1891 Chicopee Birth (#323) & 1900 Post-Death Household Trace',
          text: 'Chicopee birth return #323 (Sept. 6, 1891, Ancestry frame 732) records son William Connors born in Chicopee to Irish-born brickmason John Connors and Tyringham-born "Viola M Hall" (preserving middle-initial conflict M vs. L. on her 1870/1899/1914 records, and Tyringham vs. Lee on her Feb. 1891 marriage). Fourteen months after Viola’s April 1899 death, the June 1900 Chicopee census (ED 510 Sheet 15B, 62 Chicopee; Soundex P412/C562) enumerates William (8, b. Sept. 1891) alongside 15-year-old stepson Fred Phillips in widowed John Connors’s household — without naming Viola and erroneously entering Fred’s mother’s birthplace as Ireland.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/viola-hall-1880-hoyle-marriage.jpg',
          thumb: 'sources/thumbs/viola-hall-1880-hoyle-marriage.jpg',
          title: 'Viola Hall & Moses H. Hoyle — Aug. 1, 1880 Wilbraham Marriage (#9)',
          year: 1880,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Town of Wilbraham, 1880, Entry No. 9 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_b139278-00438',
          notes: 'Records Viola Hall (24, operative, born Tyringham, parents Jacob & Fidelia Hall) marrying Moses H. Hoyle (22, barber, Canada).',
          transcript: TR['viola-hall-1880-hoyle-marriage.jpg']
        },
        {
          file: 'sources/frederick-phillips-1884-ma-birth.jpg',
          thumb: 'sources/thumbs/frederick-phillips-1884-ma-birth.jpg',
          title: 'Frederick C. Phillips — July 16, 1884 Wilbraham, MA Birth Register',
          year: 1884,
          type: 'birth',
          citation: 'Massachusetts, Birth Records, 1840–1915 — Town of Wilbraham, 1884, Entry No. 12 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139311-00495',
          notes: 'Records parents Moses and Viola Phillips (mother’s birthplace entered as Monterey).',
          transcript: TR['frederick-phillips-1884-ma-birth.jpg']
        },
        {
          file: 'sources/viola-hall-1891-ma-marriage.jpg',
          thumb: 'sources/thumbs/viola-hall-1891-ma-marriage.jpg',
          title: 'Viola Phillips & John Connors — Feb. 10, 1891 Chicopee Marriage Register (#29)',
          year: 1891,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — City of Chicopee, 1891, p. 566, Entry No. 29 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_b139377-00566',
          notes: 'Second marriage explicitly pairing surname "Viola Phillips" (35, N. Wilbraham) with father Jacob Hall (mother entered Ann D.).',
          transcript: TR['viola-hall-1891-ma-marriage.jpg']
        },
        {
          file: 'sources/viola-hall-1899-ma-death.jpg',
          thumb: 'sources/thumbs/viola-hall-1899-ma-death.jpg',
          title: 'Viola L. Connors — Apr. 13, 1899 Chicopee, MA Death Register (#124 / 3197)',
          year: 1899,
          type: 'death',
          citation: 'Massachusetts, Death Records, 1841–1915 — City of Chicopee, 1899, p. 84, No. 124 / 3197 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b139455-00084',
          notes: 'Proves Apr. 13, 1899 death (pneumonia, age 43, wife of John Connors), Tyringham birth, and parents Jacob Hall & Fidelia (Monterey).',
          transcript: TR['viola-hall-1899-ma-death.jpg']
        },
        {
          file: 'sources/phillips-pratt-1914-ma-marriage.jpg',
          thumb: 'sources/thumbs/phillips-pratt-1914-ma-marriage.jpg',
          title: 'Fred C. Phillips & Ethel A. Pratt — Aug. 15, 1914 Stoughton, MA Marriage',
          year: 1914,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Town of Stoughton, 1914, p. 133, Entry No. 40 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132',
          notes: 'Names groom Fred C. Phillips’s parents as Moses Phillips and Viola L. Hall.',
          transcript: TR['phillips-pratt-1914-ma-marriage.jpg']
        }
      ],
      nextLookups: [
        'Inspect Tyringham/Lee birth records (1855–56), Berkshire County probate/deed indexes for New Marlborough Luther M. Hall vs. adjacent Hall families (do not assign Tyringham Thomas Hall deaths to Jacob Hall without probate/deeds), North Wilbraham paper-mill rent/boarding account books & pay receipts (Houghton / Cunningham, 1880) and Hampshire County probate (South Hadley 1886–89 for Viola’s petition or Frederick’s guardianship), Wilbraham marriage intentions (July 1880; 1870 Wilbraham M593 r619 visually screened without a Moses/Elizabeth match — prioritize 1871 Canadian census for Moses), BOTH St. Thomas’s (Palmer Village) and St. Patrick’s (Monson, per 1880/1884 Sadliers) Catholic registers for July 25 & Aug. 1, 1880, post-July 16, 1884 baptisms, and Feb. 10, 1891 (under Rev. Thos. P. McDonnell), plus Chicopee parishes (1898 Hoffmanns n540) for April 1899 burial and scanned 1897–98 Chicopee directory pages & city payrolls for John Connors (62 Chicopee).'
      ],
      sources: [
        { label: '1850 U.S. Census Lead — New Marlborough, MA (M432 r306 n537, Fam. 109): Luth[er] M., Margaret & Fidelia Hall (16) (Archive.org)', url: 'https://archive.org/download/populationschedu0306unix/page/n537.jpg' },
        { label: '1850 U.S. Census Control Lead — New Marlborough, MA (M432 r306 n536, Side 541): Distinct Neighboring Hall Households (Archive.org)', url: 'https://archive.org/download/populationschedu0306unix/page/n536.jpg' },
        { label: 'The Palmer Journal (Jan. 10, 1880, p. 2, Lead) — North Wilbraham Paper Mill Boarding House Transfer (Houghton to Cunningham, ~40 Boarders, Archive.org)', url: 'https://archive.org/download/palmerjournal1880/page/n5.jpg' },
        { label: '1880 U.S. Census Context Lead — Wilbraham ED 285 p. 21 (Henry C. Butler 40, Opening Dwelling 197 / Family 222 Before Viola’s p. 22 Boarders, Archive.org)', url: 'https://archive.org/download/10thcensus0534unit/page/n381.jpg' },
        { label: 'Sadliers’ Catholic Directory (1880), n435 — N. Wilbraham (Monson) vs. S. Wilbraham (Palmer) Parish Lead (Archive.org)', url: 'https://archive.org/download/catholic-almanac-1880/page/n435.jpg' },
        { label: 'The Palmer Journal — North Wilbraham Notice of Moses Phillips Marriage Lead (July 31, 1880, n122, Archive.org)', url: 'https://archive.org/download/palmerjournal1880/page/n122.jpg' },
        { label: 'Massachusetts Marriage Register — Moses H. Hoyle & Viola Hall (Wilbraham, Aug. 1, 1880, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_b139278-00438' },
        { label: 'Palmer & Monson Directory (1884), pp. 6 & 35 — Rev. Thomas J. Sullivan at St. Thomas’s (Lead, Archive.org)', url: 'https://archive.org/download/palmmondirectory1884/palmmondirectory1884.pdf#page=10' },
        { label: 'Sadliers’ Catholic Directory (1884), n458 — Monson vs. Palmer Parish Locator for 1884 Baptism (Lead, Archive.org)', url: 'https://archive.org/download/SadliersCatholicDirectory1884/page/n458.jpg' },
        { label: 'Massachusetts Birth Register — Frederick C. Phillips (Wilbraham, July 16, 1884, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139311-00495' },
        { label: 'J. H. Temple, History of the Town of Palmer (1889), pp. 249–250 — St. Thomas Parish & North Wilbraham (Lead, Archive.org)', url: 'https://archive.org/download/historyoftownofp00temp/page/n271.jpg' },
        { label: 'Sadliers’ Catholic Directory (1891), n405 — Chicopee vs. Chicopee Falls & Palmer Pastor Control (Lead, Archive.org)', url: 'https://archive.org/download/catholic-directory-1891/page/n405.jpg' },
        { label: 'Massachusetts Marriage Register — Viola Phillips & John Connors (Chicopee, Feb. 10, 1891, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_b139377-00566' },
        { label: 'Massachusetts Birth Register — William Connors (Parents John & Viola M. Hall, Chicopee, Sept. 6, 1891, #323, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139374-00584' },
        { label: 'Sadliers’ Catholic Directory (1892), n423 — N. Wilbraham Reassignment & Worcester Thomas McDonnell Note (Lead, Archive.org)', url: 'https://archive.org/download/catholic-directory-1892/page/n423.jpg' },
        { label: 'Hoffmanns’ Catholic Directory (1898), n540 — Chicopee Parishes, St. Cecilia’s & Turner’s Falls T. P. McDonnell (Lead, Archive.org)', url: 'https://archive.org/download/officialcatholic1898unse/page/n540.jpg' },
        { label: 'Massachusetts Death Register — Viola L. Connors (Chicopee, Apr. 13, 1899, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b139455-00084' },
        { label: '1900 U.S. Census — Widowed John Connors with William (8) & Stepson Fred Phillips (15), Chicopee, MA (Archive.org)', url: 'https://archive.org/download/12thcensusofpopu649unit/page/n709.jpg' },
        { label: '1900 MA Soundex P412 (T1051 Roll 231, Frame 65) — Fred Phillips Individual Card (Archive.org)', url: 'https://archive.org/download/soundex1900ma231/soundex1900ma231.pdf#page=65' },
        { label: '1900 MA Soundex C562 (T1051 Roll 60, Frame 1612) — John Connors Household Card (Archive.org)', url: 'https://archive.org/download/soundex1900ma060/soundex1900ma060.pdf#page=1612' },
        { label: 'Massachusetts Marriage Register — Fred C. Phillips & Ethel A. Pratt (Stoughton, Aug. 15, 1914, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132' }
      ]
    },
    {
      id: 'george-pratt',
      nextLookups: [
        "Inspect George W. Pratt’s Aug. 18, 1927 Stoughton death certificate and William & Phebe A. Pratt’s Chelsea marriage/death records to verify Phebe A.’s maiden name (reported as Phebe Amelia Clark in 1901 Representative Citizens of MA & 1927 obituary, absent from 1843 birth and 1868 marriage).",
        "Locate Stoughton Selectmen / Post 72 records for the 363-veteran biographical form credited to Pratt in the 1921 G.A.R. proceedings, search Alfred S. Roe / Mass. G.A.R. correspondence (Oct. 1908–1910) for Pratt’s original Stoughton monument circular reply, seek signed 1912/1914/1915 inspection reports & January returns (Posts 94 Canton, 110 Randolph, 121 Hyde Park, 193 Avon), Mass. G.A.R. signed travel vouchers (Oct. 1923 $19.50; Mar. & Apr. 1924 $56.50 each) & Nov. 21, 1923 Alphonso B. Pierce memorial resolutions, plus Aug. 1924 Boston National Encampment entertainment-committee vouchers/accounts, check the Stoughton Historical Society Glover donation (12 letters & 3 postcards between Pratt and John Edmunds, chiefly 1910s; Nov. 7, 1905 Stoughton Record talk lead), and inspect original Massachusetts Archives legislative packets (SC1/229 & SC1/230 per FA_SC.pdf p. 29) for 1907 S.353, 1913 H.96, 1915 H.1828, 1921 H.690 (identity open!), and 1924 H.217 & H.631 for manuscript signatures.",
        "Search the Edward T. Clark papers and Massachusetts G.A.R. outgoing letterbooks to resolve the 10-day printed chronology conflict in the 1924 G.A.R. journal (Pratt’s letter printed Aug. 23, 1923 vs. White House reply Aug. 13, 1923; August 1923 LOC Coolidge Papers Series 1 Case 70 film sampled without locating the incoming letter)."
      ],
      chartNotes: 'PARENTAGE CONFLICT CONFIRMED BY THREE INDEPENDENT CHELSEA SOURCES: Both Chelsea birth p. 179 (July 10, 1843: "Geo. W. C. Pratt", parents "Will. & Phebe A.") AND Chelsea marriage #72 (May 26, 1868: parents "William, Phebe A.") directly contradict the Allen Pratt & Oriann Lawrence link — independently corroborated by John Bent’s 1864 Chelsea Directory (pp. 65–66, scanned) listing "Geo. W. Pratt, carpenter, boards 129 Broadway" at the exact residence of "Wm. Pratt, carpenter, Second near Spruce, house 129 Broadway" (distinct from another William at 202 Broadway), whereas Allen Pratt lived separately at 84 Williams St. (135 Broadway shop; shared boarding address supports the household match alongside the 1860 census without proving kinship by itself). Preserve extra initial C. and do NOT supply Phebe’s maiden name from the 1843 return alone (compare 1901 Representative Citizens of MA pp. 195–196, 199 lead naming William & Phebe Amelia Clark and 13 children incl. infant Mabel Florence — verify dates against primary returns). Massachusetts General Court & 1913 Election Record (audited primary scans & cited journals/acts): (1) Official 1913 state returns (PD 43 pp. 253 & 587) document George W. Pratt of Stoughton winning the Sept. 23, 1913 Republican primary for Ninth Norfolk Representative (238 votes) and finishing second on Nov. 4, 1913 (Randolph 153 [resolving Randolph 78th Town Report conflicting local line 163 vs. 153 district cert], Sharon 178, Stoughton 495 = 826 vs. winner Charles W. Proctor [D] 1,028 — unsuccessful candidacy, do NOT assign House term!); (2) Joint Stoughton legislative petitions (printed bills only, no autographs): 1907 S.353 / S.371 / Acts ch. 505 ($50k Stoughton refunding bonds, approved June 13, 1907; local 2/3 vote unverified), 1913 H.96 / Senate Journal pp. 41–42 & 1882 (Neponset assessment relief; House rejected), 1915 H.1828 / Special Acts ch. 260 (Stoughton–Sharon water supply, approved Apr. 6, 1915), 1924 H.217 (Washington–Lincoln third-Monday holiday — filed Dec. 13, 1923 "By Mr. Richards of Malden, petition of George W. Pratt and others", solving why the Jan. 16, 1924 Springfield Union erroneously printed "of Malden"; House Legal Affairs leave to withdraw Jan. 18/21 [printed dates control over OCR Jan. 16], Senate concurred Jan. 24), and 1924 H.631 / H.1514 (Gov. John A. Andrew Home at 92 Washington Park, Newtonville — distinct from Chelsea Soldiers’ Home — $2,000/yr x 5 yrs., House rejected study Apr. 3); KEEP 1921 H.690 (Norfolk Co. Agricultural School at Walpole) strictly IDENTITY OPEN (no town or office printed!). Stoughton, State & National G.A.R. Career (1885–1927): Primary scans verify Pratt as Stoughton Post 72 Commander by Jan. 29, 1885 (1902 reprint pp. 245 & 432, 65 members, cleanly separated from Major J. A. Pratt Post 59 Sterling & Samuel S. Pratt Post 90 Danvers; no exact term limits inferred), named local informant ("George W. Pratt, Adjutant") for Stoughton’s 1898 Soldiers’ Monument in Alfred S. Roe’s 1910 state survey (p. 110 & sideways Plate XXVI — no exact wording/photo credit), Feb. 19, 1914 regimental booklet (The Forty-Third Regiment, M.V.M., scanned image 14 confirming 630 Washington St., Sandy Hook, Md. mark, and printed closing appeal; no individual bylines), Commonwealth Civil War survivor roll as of April 1, 1915 (p. 292: Co. H, 43d Mass. Inf., compiled from census + assessors, not a personal card), and 1924 58th Mass. G.A.R. Encampment primary proceedings (newly scanned: Apr. 8 opening p. 3 declaring encampment open & marking *George W. Pratt present on roll; Apr. 9 pp. 111–112 W.R.C. President Susan D. Phinney’s report directly to Pratt & Pratt’s explicit spoken reply thanking her for the traveling bag & flowers before introducing National W.R.C. President Belle W. Bliss; plus previously scanned pp. 113–114 retirement remarks & Coolidge correspondence). Additional state, WRC & National G.A.R. primary records (cited only): (1) April 1, 1911 Stoughton poll tax list (p. 42 630 Washington St. w/ Albert W. & pressman Harold L.; p. 48 assessors Gurdon Southworth, Cornelius Healy Jr., George W. Pratt; Pequa Press imprint does not prove family employment) & Stoughton Sentinel Apr. 15/22, 1911 "War Doings" transcription (historical Co. A 4th MA account quoting Canton Journal, no eyewitness claim); (2) Mass. G.A.R. district delegate/alternate, committee, and council records (1909–1925, no national travel assumed from election alone): 1909 Dist. 3 representative (43rd pp. 141–142 & confirmed in 44th GO 1 Feb. 20, 1909 pp. 197, 200–201 — same election), 1912/1914/1915 assistant inspector & installation orders (Posts 94 Canton, 193 Avon [not 103], 110 Randolph, 121 Hyde Park), 1914 Dist. 3 representative (48th pp. 136–138), 1915 Credentials Committee (49th pp. 3, 6), 1916 Credentials & Dist. 3 alternate (50th pp. 4, 143–144 & confirmed in 51st GO 1 Apr. 15, 1916 pp. 169, 172–173), 1917 Council of Administration installation (Stoughton) & Dist. 3 representative (51st pp. 134–135, 155), 1921 Jr. Vice-Commander ballot (55th p. 154: 342 of 469 votes vs. M. L. Stover 125, 2 scattering), 1923 hometown flowers presentation (57th p. 108 & 1922 roster p. 147; Arlington pinks & thanks belong to Cmdr. Clark), 1924 Council & floor business (58th pp. 51 & 54: Oct. 1923 travel $19.50, Eben W. Pike’s Mar. 8, 1924 Council minutes recording Apr. 23, May 9 & Nov. 21, 1923 meetings + duplicate printed vote on Alphonso B. Pierce resolutions [no kinship to Carrie inferred], Auditing Committee $12,032.30; Apr. 9 pp. 101–105 asking Appomattox eyewitnesses to stand [26 rise — does NOT place Pratt at Appomattox!], welcoming Sons of Veterans, Fred E. Bolton, 84-yr-old Civil War Army Nurses & Ladies of the G.A.R.; pp. 115–116 asking Wetherbee why Boston hosts in August & calling officer installation), and 1925 59th Journal (pp. 34, 36, 44 & Boston retrospective: Cmdr. Ham credits Pratt as Boston adviser & county speaker; Mar. & Apr. 1924 travel $56.50 each; Boston retrospective names Pratt 2nd Vice-Chairman [heading misprints "1918" contradicted by "1924" subheading on the same page!]); (3) Mass. WRC 43rd Convention (Apr. 1922 — catalog wrongly says 1893 — pp. 32, 48, 55, 225, 227–228): Ella F. Long’s firsthand account of attending a reception for Jr. Vice-Commander George W. Pratt + Apr. 8, 1921 order (Apr. 5–6 election) and p. 32 confirming Corps 99 Sr. VP Carrie M. Rockwood is NOT Carrie I. Pratt; (4) National G.A.R. Encampment Journals (H. Docs.): 1921 (Indianapolis, p. 235 GO 8 aid-de-camp; p. 26 Jr. Vice Cmdr. unmarked — no attendance inferred), 1923 (Milwaukee, p. 22 Dept. Cmdr. marked present; p. 254 GO 2 accepted aid-de-camp, Post 72, 630 Washington St.), 1924 (Boston, p. 23 Past Cmdr. present; pp. 261–263 GO 4 aid-de-camp; pp. 273–274 GO 7 July 14 naming Pratt second vice chairman of City of Boston entertainment committee alongside Mayor Curley, distinct from Fred E. Bolton & Wilfred A. Wetherbee), and 1925 (Grand Rapids, pp. 234–237 GO 3 aid-de-camp; p. 23 unmarked — no attendance or continuous service inferred; exclude Judge H. M. Pratt, Oregon M. L. Pratt, Sterling J. A. Pratt Post & unplaced credit-union officer); (5) 58th Mass. G.A.R. General Orders 1–7 (pp. 127–131, 133–135; Wilfred A. Wetherbee vs. Globe Weatherbee; Eben W. Pike address) & auxiliary replies (pp. 106–108), plus Stoughton Historical Society Glover donation lead (12 Pratt–John Edmunds letters & 3 postcards; president 1922–27). Address corroboration (leads cited only): son Albert W. Pratt (52, single owner) appears at 630 Washington St., Stoughton in both Polk’s 1930–31 Directory (p. 75 — also distinguishing unrelated Ralph W. & Ethel Pratt at 59 Chestnut) and the April 3, 1930 census (ED 11-124 sheet 5A), supporting the 630 Washington St. reading on George & Clara’s 1920 census (not evidence of title transfer; other households occupy 630 by 1940).',
      name: 'George William Pratt',
      nicknames: ['Geo. W. C. Pratt'],
      dates: 'July 10, 1843 – Aug. 18, 1927',
      birthYear: 1843,
      deathYear: 1927,
      birthPlace: 'Chelsea, MA',
      deathPlace: 'Stoughton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'conflict',
      tagline: 'Civil War vet, Mass. G.A.R. Commander (1923–24), father of 12; 1843 birth & 1868 marriage prove parents William & Phebe A.',
      summary: 'Born July 10, 1843 in Chelsea, Massachusetts — entered on Chelsea Births p. 179 as "Geo. W. C. Pratt," son of "Will. and Phebe A." (and naming parents "William & Phebe A." on his own May 26, 1868 Chelsea marriage return, contradicting the secondary Allen Pratt & Oriann Lawrence assignment). Enlisted at 19 in Co. H, 43rd Mass. Infantry during the Civil War; married Clara Isabelle "Carrie" Pierce on May 26, 1868, moved to Stoughton in 1878, served 19 years on the Board of Selectmen (1903–1922) and as Mass. Department Commander of the G.A.R. (1923–24), and died August 18, 1927 at 630 Washington St., Stoughton.',
      tidbits: [
        {
          title: 'Primary 1843 Birth & 1868 Marriage Confirm Parents William & Phebe A. (Against Allen & Oriann)',
          text: 'Chelsea Births p. 179 (July 10, 1843) enters "Geo. W. C. Pratt" (preserving the middle initial C.) with parents "Will. & Phebe A." (no maternal maiden name given). Chelsea Marriages 1868 #72 (May 26, 1868) independently repeats parents "William, Phebe A." Furthermore, the 1850 Chelsea census enumerates William & Phebe A. Pratt (with George W.) sharing a single Chelsea dwelling with brother Allen & Oriann Pratt (both sons of Thomas & Lucy Turner of Scituate) — explaining how secondary trees conflated the two Chelsea brothers’ families.',
          confidence: 'conflict'
        },
        {
          title: 'Civil War Veteran & Four-Decade G.A.R. Career (1885 Post 72 Commander to 1923–25 National Staff)',
          text: 'Primary Massachusetts and National G.A.R. journals plus his Aug. 19, 1927 Boston Globe obituary document four decades of veteran leadership: Co. H, 43rd Mass. Inf. at Kingston, Whitehall, Goldsboro, and Harper’s Ferry (verified in the official April 1, 1915 Commonwealth Civil War survivors roll, p. 292); Commander of Stoughton’s A. St. John Chambré Post 72 by Jan. 29, 1885 (65 members; 1902 reprint pp. 245 & 432) and longtime Post 72 Adjutant (credited as local informant for Stoughton’s May 30, 1898 Soldiers’ Monument in Alfred S. Roe’s 1910 state survey, p. 110 & Plate XXVI); assistant department inspector and installing officer assigned across Canton, Avon, Randolph, and Hyde Park in 1912, 1914, and 1915; Junior Vice-Commander (1921–22; reception noted by Ella F. Long in the April 1922 Mass. WRC Journal, which also confirms Corps 99 Sr. VP Carrie M. Rockwood was distinct from Carrie I. Pratt), Senior Vice-Commander (1922–23), and Mass. Department Commander (1923–24); and National G.A.R. aide-de-camp in 1921, 1923 (present at Milwaukee), 1924 (present at Boston and second vice chairman of the City of Boston entertainment committee under GO 7), and 1925 (630 Washington St., Stoughton).',
          confidence: 'verified'
        },
        {
          title: 'In His Own Words: 1911–1914 Stoughton Publications, Mass. G.A.R. Leadership & Speeches (1911–1927)',
          text: 'Primary town, regimental, and G.A.R. imprints (printed text/signatures, no manuscript autographs) preserve Pratt’s own civic and veteran voice across sixteen years: co-issuing the April 1, 1911 Stoughton poll tax list as Assessor (with Gurdon Southworth & Cornelius Healy Jr., p. 48; listing George W., Albert W., and pressman Harold L. at 630 Washington St., p. 42); compiling the April 15/22, 1911 Stoughton Sentinel "War Doings of 50 Years Ago" historical sketch of Co. A, 4th MA (quoting the Canton Journal; no eyewitness claim); and issuing The Forty-Third Regiment, M.V.M. (Feb. 19, 1914, closing page listing "*George W. Pratt, 630 Washington St., Stoughton" with the Sandy Hook, Md. marker, Readville deserters, 1871–72 Chelsea Co. H reunions, and his signed appeal for comrades’ addresses — individual passages carry no bylines). State G.A.R. journals add Auditing Committee reports in 1918 ($13,266.58 on hand, with a distinct sideways oval Council portrait facing p. 83), 1919 (p. 75, $11,683.15 — preserving a Feb. 28 dateline conflicting with a Mar. 12 audit), and 1920 (p. 92, $10,276.03); Comrade Ham’s April 1921 nominating speech (pp. 148–149) crediting Pratt with designing a Stoughton service-record form covering 363 veterans; 1922–23 Vice-Commander reports, April 11, 1923 Faneuil Hall acceptance speech ("I will work for you and stand by you with all my heart"), 1923–24 General Orders Nos. 1–7 (pp. 127–131, 133–135; printing Wilfred A. Wetherbee vs. Globe Weatherbee and Eben W. Pike’s office address), Coolidge correspondence (preserving Aug. 23 vs. Aug. 13 printed conflict), April 1924 auxiliary replies (pp. 106–108) and retirement remarks (pp. 113–114) introducing Corps 99 President Mrs. Carrie Rockwood (distinct from wife Clara "Carrie" Pierce) and "Miss Ella Pratt" (kinship unspecified) before calling "comrade ... far dearer than the word \'Commander\'"; 1926 Resolutions Committee chair reports (pp. 62, 70–72, 76–78); and his April 12, 1927 Faneuil Hall escort (p. 66). A 2024 Stoughton Historical Society newsletter (lead) also catalogs 12 letters & 3 postcards (chiefly 1910s, Glover donation) between Pratt (society president 1922–27) and John Edmunds.',
          confidence: 'verified'
        },
        {
          title: '1907–1924 Beacon Hill Petitions, 1913 State House Run & the Washington–Lincoln Holiday Bill (H.217)',
          text: 'Official Massachusetts legislative and election records document nearly two decades of civic advocacy (printed bills only, no autographs): joint Stoughton petitions for 1907 refunding bonds (S.353 / S.371 / Acts ch. 505, $50,000, approved June 13, 1907), 1913 Neponset River assessment relief (H.96, rejected in House), and 1915 Stoughton–Sharon water supply (H.1828 / Special Acts ch. 260, approved Apr. 6, 1915; keep 1921 H.690 Norfolk Co. Agricultural School strictly identity-open). In 1913 (Mass. PD 43 pp. 253 & 587), George W. Pratt of Stoughton won the Sept. 23 Republican primary for Ninth Norfolk Representative (238 votes) before losing the Nov. 4 general election to Democrat Charles W. Proctor (826 to 1,028, with 153 in Randolph settling Randolph’s conflicting local 163 line; never served in the House). As G.A.R. Department Commander, he addressed New Bedford Post 1 (Standard-Times, Oct. 4, 1923, p. 23), petitioned in Jan. 1924 for maintenance of the Gov. John A. Andrew Home in Newtonville (H.631 / H.1514, distinct from Chelsea Soldiers’ Home; study rejected Apr. 3), and filed House No. 217 (Dec. 13, 1923: "By Mr. Richards of Malden, petition of George W. Pratt and others") proposing a third-Monday Washington–Lincoln Holiday — explaining why the Jan. 16, 1924 Springfield Union erroneously styled Pratt "of Malden" (which qualified presenter Rep. George Louis Richards; the Dec. 18, 1923 Globe directly quoted Pratt: "It would have the advantage of always being a Monday holiday ... That ought to make it popular"; House Legal Affairs reported leave to withdraw Jan. 18/21 and Senate concurred Jan. 24, 1924). Earlier, the May 8, 1911 Boston Daily Globe (p. 12) named "Mr and Mrs George W. Pratt of Stoughton" in daughter Mabel Gertrude Pratt’s engagement to Burt.',
          confidence: 'verified'
        },
        {
          title: 'Father of 12 Surviving Children (March 19, 1903 Boston Globe Portrait)',
          text: 'The March 19, 1903 Boston Globe ran an illustrated 3-column feature ("Stoughton’s Interesting Family") photographing George, Carrie, and all 12 living children with exact birth dates — and all 12 still survived him at his death in August 1927.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/george-pratt-1843-chelsea-birth.jpg',
          thumb: 'sources/thumbs/george-pratt-1843-chelsea-birth.jpg',
          title: 'Geo. W. C. Pratt — July 10, 1843 Chelsea, MA Birth Register (Parents Will. & Phebe A.)',
          year: 1843,
          type: 'birth',
          citation: 'Massachusetts, Birth Records, 1840–1915 — Town of Chelsea, Year Next Preceding May 1, 1844, p. 179 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_B138968-00179',
          notes: 'Primary Chelsea birth return recording "Geo. W. C. Pratt" (July 10, 1843), parents "Will." & "Phebe A." — confirming conflict against Allen Pratt & Oriann Lawrence (no maiden name shown for Phebe A.).',
          transcript: TR['george-pratt-1843-chelsea-birth.jpg']
        },
        {
          file: 'sources/george-pratt-1864-chelsea-directory.pdf',
          title: 'Geo. W. Pratt Boarding at Wm. Pratt’s 129 Broadway (Separate from Allen at 84 Williams) — 1864 Chelsea Directory',
          year: 1864,
          type: 'vital',
          citation: 'John Bent, The Chelsea Directory for the Year 1864, No. 7 (bound after 1863 Chelsea Municipal Register), pp. 50 & 65–66 (Archive.org PDF p. 260)',
          sourceUrl: 'https://archive.org/download/municipalregiste1863bent/municipalregiste1863bent.pdf#page=260',
          notes: 'Lists carpenter Geo. W. Pratt boarding at 129 Broadway — the exact house of carpenter Wm. Pratt (distinct from William at 202 Broadway and from Allen Pratt at 84 Williams St., p. 65).',
          transcript: TR['george-pratt-1864-chelsea-directory.pdf']
        },
        {
          file: 'sources/pratt-pierce-1868-ma-marriage.jpg',
          thumb: 'sources/thumbs/pratt-pierce-1868-ma-marriage.jpg',
          title: 'George W. Pratt & Clara I. Pierce — May 26, 1868 Chelsea, MA Marriage (#72)',
          year: 1868,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — City of Chelsea, 1868, Entry No. 72 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139172-00179',
          notes: 'Primary marriage return proving George W. Pratt (24, carpenter, Chelsea) named his parents "William, Phebe A." when marrying Clara I. Pierce (18, born E. Boston, parents Amos & Delaney).',
          transcript: TR['pratt-pierce-1868-ma-marriage.jpg']
        },
        {
          file: 'sources/ethel-pratt-1883-ma-birth.jpg',
          thumb: 'sources/thumbs/ethel-pratt-1883-ma-birth.jpg',
          title: 'Ethel Alice Pratt — July 19, 1883 Stoughton, MA Birth Register (#55)',
          year: 1883,
          type: 'birth',
          citation: 'Massachusetts, Birth Records, 1840–1915 — Town of Stoughton, 1883, Entry No. 55 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139303-00319',
          notes: 'Records George W. Pratt (farmer, born Chelsea) and Clara I. Pierce (born Boston) as parents of Ethel Alice Pratt.',
          transcript: TR['ethel-pratt-1883-ma-birth.jpg']
        },
        {
          file: 'sources/george-pratt-1885-gar-post72-commander.pdf',
          title: 'Post 72 Commander George W. Pratt (Stoughton, 65 Members) — 1885 Mass. G.A.R. Encampment (1902 Reprint)',
          year: 1885,
          type: 'military',
          citation: 'Massachusetts G.A.R., Journals of the Encampment Proceedings, 1881–1887 (Boston, 1902 reprint), pp. 241–242, 245 & 432 (Archive.org PDF p. 259)',
          sourceUrl: 'https://archive.org/download/journalsofencamp00gran_0/journalsofencamp00gran_0.pdf#page=259',
          notes: 'Official 1902 retrospective reprint recording Commander George W. Pratt representing Stoughton’s A. St. John Chambré Post 72 at the Jan. 29, 1885 Boston encampment and on the Posts directory table (p. 432; 65 members; no exact term limits inferred).',
          transcript: TR['george-pratt-1885-gar-post72-commander.pdf']
        },
        {
          file: 'sources/phillips-pratt-1914-ma-marriage.jpg',
          thumb: 'sources/thumbs/phillips-pratt-1914-ma-marriage.jpg',
          title: 'Fred C. Phillips & Ethel A. Pratt — Aug. 15, 1914 Stoughton, MA Marriage (#40)',
          year: 1914,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Town of Stoughton, 1914, p. 133, Entry No. 40 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132',
          notes: 'Names bride’s parents George W. Pratt and Clara Isabel Pierce.',
          transcript: TR['phillips-pratt-1914-ma-marriage.jpg']
        },
        {
          file: 'sources/george-pratt-1903-globe-family.jpg',
          thumb: 'sources/thumbs/george-pratt-1903-globe-family.jpg',
          title: 'Stoughton’s Interesting Family (14-Person Portrait) — Mar. 19, 1903 Boston Globe',
          year: 1903,
          type: 'newspaper',
          citation: 'The Boston Globe, Thursday, March 19, 1903, p. 4 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/430674818/',
          notes: 'Illustrated 3-column profile and group portrait of George W. Pratt, wife Clara Isabelle (Pierce) Pratt, and all 12 living children with exact birth dates.',
          transcript: TR['george-pratt-1903-globe-family.jpg']
        },
        {
          file: 'sources/ethel-pratt-1910-stoughton-census.jpg',
          thumb: 'sources/thumbs/ethel-pratt-1910-stoughton-census.jpg',
          title: 'George W. & Clara I. Pratt Household (Town Officer, Washington St.) — 1910 U.S. Census',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Stoughton, Norfolk County, MA, ED 1157, Sheet 21A, Family 468, Washington St. (NARA T624 roll 610)',
          sourceUrl: 'https://archive.org/details/13thcensus1910po610unit/page/n276/mode/1up',
          notes: 'Enumerates George W. Pratt (66, Town Officer, Stoughton; married 42 yrs.) and Clara I. (60, 13 children born / 12 living) with eight adult children on Washington St.',
          transcript: TR['ethel-pratt-1910-stoughton-census.jpg']
        },
        {
          file: 'sources/george-pratt-1910-roe-stoughton-monument.pdf',
          title: 'Stoughton Soldiers’ Monument & Local Informant George W. Pratt, Adjutant — Alfred S. Roe (1910)',
          year: 1910,
          type: 'military',
          citation: 'Alfred S. Roe, Monuments, Tablets and Other Memorials Erected in Massachusetts (Boston, 1910), Preface pp. 5–6, Plate XXVI & p. 110 (Archive.org PDF p. 194)',
          sourceUrl: 'https://archive.org/download/monumentstablets01roea/monumentstablets01roea.pdf#page=194',
          notes: 'Credits "(George W. Pratt, Adjutant.)" as local informant for Stoughton’s Memorial Day 1898 Soldiers’ Monument ($650 monument, $200 perpetual care, Post 72 & Relief Corps Town Hall quarters) with Plate XXVI photograph (printed sideways; no exact wording or photo credit to Pratt).',
          transcript: TR['george-pratt-1910-roe-stoughton-monument.pdf']
        },
        {
          file: 'sources/george-pratt-1914-forty-third-regiment.jpg',
          thumb: 'sources/thumbs/george-pratt-1914-forty-third-regiment.jpg',
          title: 'The Forty-Third Regiment, M.V.M. — Closing Roster & Signed Appeal (Feb. 19, 1914)',
          year: 1914,
          type: 'military',
          citation: 'George W. Pratt (Co. H), The Forty-Third Regiment, Mass. Volunteer Militia (Stoughton, MA: The Sentinel Print, Feb. 19, 1914), image 14 (Stoughton Hist. Soc.)',
          sourceUrl: 'https://stoughtonhistory.com/Pratt-43rd.pdf#page=14',
          notes: 'Closing page listing *George W. Pratt (630 Washington St., Stoughton; Sandy Hook, Md. marker), Readville deserters, 1871–72 Chelsea Co. H reunions, and Pratt’s printed Feb. 19, 1914 appeal for surviving comrades’ records.',
          transcript: TR['george-pratt-1914-forty-third-regiment.jpg']
        },
        {
          file: 'sources/george-pratt-1915-ma-civilwar-survivors.pdf',
          title: 'Pratt, George W. (Co. H, 43d Mass. Inf., Stoughton) — Official Apr. 1, 1915 Mass. Civil War Survivors List',
          year: 1915,
          type: 'military',
          citation: 'Massachusetts Bureau of Statistics, A List of the Soldiers, Sailors, and Marines of the Civil War Surviving and Resident in Massachusetts on April 1, 1915 (Boston, 1916), Prefatory Note pp. 3–4 & pp. 291–292 (Archive.org PDF p. 298)',
          sourceUrl: 'https://archive.org/download/listofsoldierssa00mass/listofsoldierssa00mass.pdf#page=298',
          notes: 'Official state register compiled from 1915 census schedules and assessors’ lists entering "Pratt, George W. — Co. H, 43d Mass. Inf." under Stoughton (p. 292; not a personal statement or surviving original card).',
          transcript: TR['george-pratt-1915-ma-civilwar-survivors.pdf']
        },
        {
          file: 'sources/george-pratt-1918-gar-audit-portrait.pdf',
          title: 'G.A.R. Auditing Committee Report & Council Portrait — Mar. 4, 1918 Mass. G.A.R. Journal (pp. 82–83)',
          year: 1918,
          type: 'military',
          citation: 'Journal of the 52nd Annual Encampment, Dept. of Massachusetts, G.A.R. (1918), pp. 82–83 & Portrait Plate (Archive.org)',
          sourceUrl: 'https://archive.org/download/journaloffiftyse00gran/journaloffiftyse00gran.pdf#page=115',
          notes: 'Joint auditing report verifying $13,266.58 cash/Liberty Bonds balance plus a distinct captioned oval portrait of George W. Pratt (Council of Administration; printed sideways in scan; no autograph).',
          transcript: TR['george-pratt-1918-gar-audit-portrait.pdf']
        },
        {
          file: 'sources/george-pratt-1921-gar-veterans-form.pdf',
          title: 'Nomination for Junior Vice-Commander & Stoughton 363-Veteran Form — Apr. 1921 Mass. G.A.R. Journal (pp. 148–149)',
          year: 1921,
          type: 'military',
          citation: 'Journal of the 55th Annual Encampment, Dept. of Massachusetts, G.A.R. (1921), pp. 148–149 (Archive.org)',
          sourceUrl: 'https://archive.org/download/fiftyfifthannual00gran/fiftyfifthannual00gran.pdf#page=155',
          notes: 'Comrade Ham’s nominating speech detailing Pratt’s 1878 move to Stoughton, 1883 transfer to Post 72, 19 yrs. as Selectman, and creation of a service-record form covering 363 Stoughton veterans.',
          transcript: TR['george-pratt-1921-gar-veterans-form.pdf']
        },
        {
          file: 'sources/george-pratt-1922-gar-report-remarks.pdf',
          title: 'Junior Vice-Commander Report & Election Remarks — 1922 Mass. G.A.R. Journal (pp. 72, 139)',
          year: 1922,
          type: 'military',
          citation: 'Journal of the 56th Annual Encampment, Dept. of Massachusetts, G.A.R. (1922), pp. 72 & 139 (Archive.org)',
          sourceUrl: 'https://archive.org/download/fiftysixthannual00gran/fiftysixthannual00gran.pdf?download=1#page=78',
          notes: 'Printed Feb. 25, 1922 Stoughton report to Asst. Adj.-Gen. Philip A. Nordell plus convention-recorded remarks upon unanimous election as Senior Vice-Commander (printed text/signature, no autograph).',
          transcript: TR['george-pratt-1922-gar-report-remarks.pdf']
        },
        {
          file: 'sources/george-pratt-1923-gar-report-pike.pdf',
          title: 'Senior Vice-Commander Report to Eben W. Pike — Jan. 20, 1923 Mass. G.A.R. Journal (p. 55)',
          year: 1923,
          type: 'military',
          citation: 'Journal of the 57th Annual Encampment, Dept. of Massachusetts, G.A.R. (1923), p. 55 (Archive.org)',
          sourceUrl: 'https://archive.org/download/fiftyseventhannu00gran/fiftyseventhannu00gran.pdf#page=61',
          notes: 'Printed Jan. 20, 1923 Stoughton annual report to Acting Asst. Adj. Gen. Eben W. Pike recording attendance at the Sept. 1922 Des Moines National Encampment and statewide camp-fires.',
          transcript: TR['george-pratt-1923-gar-report-pike.pdf']
        },
        {
          file: 'sources/george-pratt-1923-gar-acceptance.pdf',
          title: 'Department Commander Acceptance Speech & Suffolk County Notice — Apr. 11, 1923 Mass. G.A.R. Journal (pp. 114, 137)',
          year: 1923,
          type: 'military',
          citation: 'Journal of the 57th Annual Encampment, Dept. of Massachusetts, G.A.R. (1923), pp. 114 & 137 (Archive.org)',
          sourceUrl: 'https://archive.org/download/fiftyseventhannu00gran/fiftyseventhannu00gran.pdf#page=147',
          notes: 'Verbatim Faneuil Hall acceptance speech as Commander-elect ("I will work for you and stand by you with all my heart") plus Suffolk County Convention announcement.',
          transcript: TR['george-pratt-1923-gar-acceptance.pdf']
        },
        {
          file: 'sources/george-pratt-1923-gar-coolidge-letter.pdf',
          title: 'Letter to President Coolidge, White House Reply & Special Orders No. 1 — 1923/24 Mass. G.A.R. Journal',
          year: 1923,
          type: 'military',
          citation: 'Journal of the 58th Annual Encampment, Dept. of Massachusetts, G.A.R. (1924), pp. 132 & 136 (Archive.org)',
          sourceUrl: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=142',
          notes: 'Printed Department Commander correspondence on Harding’s passing & Coolidge’s accession — preserves unresolved printed chronology conflict (Aug. 23 letter vs. Aug. 13 White House reply) — plus Special Orders No. 1 & Post 72 Stoughton roster.',
          transcript: TR['george-pratt-1923-gar-coolidge-letter.pdf']
        },
        {
          file: 'sources/george-pratt-1924-gar-opening.pdf',
          title: 'Department Commander Opening Declaration & 1924 Roll — Apr. 8, 1924 Mass. G.A.R. Journal (p. 3)',
          year: 1924,
          type: 'military',
          citation: 'Journal of the 58th Annual Encampment, Dept. of Massachusetts, G.A.R. (Gardner Hall, Boston, April 8, 1924), p. 3 (Archive.org PDF leaf 9)',
          sourceUrl: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=9',
          notes: 'Records Chaplain George W. Nead’s closing prayer (naming the Soldiers’ Home & John A. Andrew Home), Commander Pratt’s opening declaration ("Comrades, attention. I declare this encampment now open in due form."), and the official 1924 Roll marking *George W. Pratt present.',
          transcript: TR['george-pratt-1924-gar-opening.pdf']
        },
        {
          file: 'sources/george-pratt-1924-gar-wrc-reply.pdf',
          title: 'W.R.C. President Phinney’s Report to Pratt & Spoken Reply — Apr. 9, 1924 Mass. G.A.R. Journal (pp. 111–112)',
          year: 1924,
          type: 'military',
          citation: 'Journal of the 58th Annual Encampment, Dept. of Massachusetts, G.A.R. (Gardner Hall, Boston, April 9, 1924), pp. 111–112 (Archive.org PDF leaves 121–122)',
          sourceUrl: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=121',
          notes: 'Official Mass. Woman’s Relief Corps financial/membership report (161 Corps, 14,144 members, $6,677.41 cash) addressed to Commander George W. Pratt, followed by Pratt’s explicit spoken thanks for a traveling bag and flowers and his introduction of National W.R.C. President Belle W. Bliss.',
          transcript: TR['george-pratt-1924-gar-wrc-reply.pdf']
        },
        {
          file: 'sources/george-pratt-1924-gar-retirement.pdf',
          title: 'Introduction of Miss Ella Pratt & Retiring Commander Remarks ("Comrade") — Apr. 1924 Mass. G.A.R. Journal (pp. 113–114)',
          year: 1924,
          type: 'military',
          citation: 'Journal of the 58th Annual Encampment, Dept. of Massachusetts, G.A.R. (1924), pp. 113–114 (Archive.org)',
          sourceUrl: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=124',
          notes: 'State House retirement presentation introducing Mrs. Carrie Rockwood (Corps 99) and family member Miss Ella Pratt (kinship unspecified), closing with Pratt’s tribute to the title "comrade" over "Commander."',
          transcript: TR['george-pratt-1924-gar-retirement.pdf']
        },
        {
          file: 'sources/george-pratt-1927-globe-obit.jpg',
          thumb: 'sources/thumbs/george-pratt-1927-globe-obit.jpg',
          title: 'G. W. Pratt, Ex-Head of State G.A.R., Dies (with Portrait) — Aug. 19, 1927 Boston Globe',
          year: 1927,
          type: 'newspaper',
          citation: 'The Boston Globe, Friday, August 19, 1927, p. 24 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/431068167/',
          notes: 'Full biography and portrait verifying Aug. 18, 1927 death at 630 Washington St., Stoughton, Civil War & G.A.R. career, May 26, 1868 marriage, and all 12 surviving children including Mrs. Fred C. Phillips.',
          transcript: TR['george-pratt-1927-globe-obit.jpg']
        },
        {
          file: 'sources/george-pratt-1913-state-election-return.pdf',
          title: 'George W. Pratt of Stoughton (Republican) — Official 1913 Ninth Norfolk Primary & State Election Returns (PD 43)',
          year: 1913,
          type: 'vital',
          citation: 'Commonwealth of Massachusetts, Public Document No. 43 (Jan. 1914), pp. 253 & 587 — Ninth Norfolk Representative District (State Library of MA, Handle 2452/43505)',
          sourceUrl: 'https://archives.lib.state.ma.us/handle/2452/43505',
          notes: 'Official state tables recording Pratt’s Sept. 23, 1913 Republican primary nomination (238 votes) and Nov. 4, 1913 general election tally (Randolph 153, Sharon 178, Stoughton 495 = 826 vs. winner Charles W. Proctor 1,028; resolves Randolph local 163 conflict; unsuccessful candidacy).',
          transcript: TR['george-pratt-1913-state-election-return.pdf']
        },
        {
          file: 'sources/george-pratt-1924-house-bill-217.jpg',
          thumb: 'sources/thumbs/george-pratt-1924-house-bill-217.jpg',
          title: 'Massachusetts House Bill No. 217 — Petition of George W. Pratt & Others for Washington–Lincoln Holiday (1924)',
          year: 1924,
          type: 'vital',
          citation: 'Commonwealth of Massachusetts, House No. 217 (Dec. 13, 1923; Legal Affairs Jan. 2, 1924), p. 1 (State Library of MA, Handle 2452/404750)',
          sourceUrl: 'https://archives.lib.state.ma.us/handle/2452/404750',
          notes: 'Printed bill presented "By Mr. Richards of Malden, petition of George W. Pratt and others" for a third-Monday Washington–Lincoln holiday — solving why the Jan. 16, 1924 Springfield Union misstyled Pratt "of Malden" (leave to withdraw Jan. 21/24, 1924).',
          transcript: TR['george-pratt-1924-house-bill-217.jpg']
        },
        {
          file: 'sources/george-pratt-1927-globe-funeral.jpg',
          thumb: 'sources/thumbs/george-pratt-1927-globe-funeral.jpg',
          title: 'Last Tribute Paid Past G.A.R. Head (Funeral Report) — Aug. 22, 1927 Boston Evening Globe',
          year: 1927,
          type: 'newspaper',
          citation: 'Boston Evening Globe, Monday, August 22, 1927, p. 7 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/431073768/',
          notes: 'Detailed report of Stoughton civic and military funeral attended by Congressman Louis A. Frothingham and state G.A.R. leadership, with military burial at Evergreen Cemetery.',
          transcript: TR['george-pratt-1927-globe-funeral.jpg']
        }
      ],
      sources: [
        { label: 'Massachusetts Birth Register — Geo. W. C. Pratt (Chelsea, July 10, 1843, p. 179, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_B138968-00179' },
        { label: 'Massachusetts Marriage Register — George W. Pratt & Clara I. Pierce (Chelsea, May 26, 1868, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139172-00179' },
        { label: 'Massachusetts Birth Register — Ethel Alice Pratt (Stoughton, July 19, 1883, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139303-00319' },
        { label: 'Massachusetts Marriage Register — Fred C. Phillips & Ethel A. Pratt (Stoughton, Aug. 15, 1914, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132' },
        { label: '1850 U.S. Census — Chelsea Pratt Households (William & Phebe A. / Allen & Oriann, Archive.org)', url: 'https://archive.org/download/populationschedu0339unix/populationschedu0339unix.pdf#page=336' },
        { label: '1860 U.S. Census — William, Phebe A. & Geo. W. Pratt, Chelsea (Archive.org)', url: 'https://archive.org/download/populationschedu526unit/populationschedu526unit.pdf#page=87' },
        { label: 'John Bent, The Chelsea Directory for 1864 (pp. 65–66) — Geo. W. Boarding at Wm. Pratt’s 129 Broadway vs. Allen at 84 Williams (Archive.org)', url: 'https://archive.org/download/municipalregiste1863bent/municipalregiste1863bent.pdf#page=260' },
        { label: 'Mass. G.A.R. Journals, 1881–1887 (1902 Reprint, pp. 241–242, 245 & 432) — Post 72 Commander George W. Pratt (Archive.org)', url: 'https://archive.org/download/journalsofencamp00gran_0/journalsofencamp00gran_0.pdf#page=259' },
        { label: '1910 U.S. Census — George W. & Clara I. Pratt Household, Washington St., Stoughton (Archive.org)', url: 'https://archive.org/details/13thcensus1910po610unit/page/n276/mode/1up' },
        { label: 'Alfred S. Roe, Monuments, Tablets and Other Memorials Erected in Massachusetts (1910, Plate XXVI & p. 110) — Stoughton Informant George W. Pratt, Adjutant (Archive.org)', url: 'https://archive.org/download/monumentstablets01roea/monumentstablets01roea.pdf#page=194' },
        { label: 'Representative Citizens of the Commonwealth of Massachusetts (1901), pp. 195–196, 199 — William & George W. Pratt Family (Lead, Archive.org)', url: 'https://archive.org/download/biographicalsket01inbost/biographicalsket01inbost.pdf#page=357' },
        { label: 'The Boston Globe — "Stoughton’s Interesting Family" (Mar. 19, 1903, p. 4)', url: 'https://www.newspapers.com/image/430674818/' },
        { label: 'Mass. Senate Bill No. 353 (May 1907) — George W. Pratt & Others Petition for Stoughton $50k Refunding Bonds (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/455130' },
        { label: 'Mass. Senate Bill No. 371 (June 5, 1907) — Towns Committee Report by Alfred S. Hall on S.353 (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/455148' },
        { label: 'Mass. Acts of 1907, Ch. 505 (June 13, 1907) — Enacted Stoughton Refunding Act (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/74905' },
        { label: '43rd Annual Encampment, Dept. of Mass. G.A.R. (Feb. 16–17, 1909, pp. 141–142) — Dist. 3 Representative Nomination (Archive.org)', url: 'https://archive.org/download/journaloffortyth00gran/journaloffortyth00gran.pdf#page=148' },
        { label: '44th Annual Encampment, Dept. of Mass. G.A.R. (1910, GO 1 Feb. 20, 1909 pp. 197, 200–201) — Dist. 3 Delegate Certification, Stoughton (Archive.org)', url: 'https://archive.org/download/journaloffortyfo00gran/journaloffortyfo00gran.pdf#page=207' },
        { label: 'Stoughton Poll Tax List (Apr. 1, 1911), pp. 42 & 48 — Assessors Including George W. Pratt & 630 Washington St. (Stoughton Hist. Soc.)', url: 'https://stoughtonhistory.com/1911-Stoughtonpolltax.pdf#page=26' },
        { label: 'Stoughton Sentinel Transcription — "Stoughton’s War Doings of 50 Years Ago" (Apr. 15 & 22, 1911, Stoughton Hist. Soc.)', url: 'https://www.stoughtonhistory.com/georgepratt1911.htm' },
        { label: 'The Boston Daily Globe — Mabel Gertrude Pratt / Burt Engagement Notice (May 8, 1911, p. 12)', url: 'https://www.newspapers.com/image/430226050/' },
        { label: '47th Annual Encampment, Dept. of Mass. G.A.R. (1913, pp. 22, 26, 43, 189–191, 197–198) — 1912 Canton Inspection & Avon Installation Orders (Archive.org)', url: 'https://archive.org/download/journaloffortyse00gran_0/journaloffortyse00gran_0.pdf#page=197' },
        { label: 'Mass. House Bill No. 96 (Jan. 1, 1913) — George W. Pratt & Others Petition for Stoughton Neponset Relief (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/463283' },
        { label: 'Mass. Senate Journal (1913, pp. 41–42 & Index p. 1882) — H.96 Neponset Referral & House Rejection (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/796124' },
        { label: 'Randolph 78th Annual Town Report (1913, pp. 212–228) — Ninth Norfolk Returns & 163 vs. 153 Discrepancy (Archive.org)', url: 'https://archive.org/download/randolphtownrepo1913unse/randolphtownrepo1913unse.pdf#page=234' },
        { label: 'Mass. Public Document No. 43 (Jan. 1914, pp. 253 & 587) — Official 1913 Ninth Norfolk Primary & State Election Returns (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/43505' },
        { label: 'George W. Pratt (Co. H), The Forty-Third Regiment, M.V.M. (Feb. 19, 1914), image 14 (Stoughton Hist. Soc.)', url: 'https://stoughtonhistory.com/Pratt-43rd.pdf#page=14' },
        { label: '48th Annual Encampment, Dept. of Mass. G.A.R. (Apr. 7–8, 1914, pp. 136–138) — Dist. 3 National Representative Election (Archive.org)', url: 'https://archive.org/download/journaloffortyei00gran/journaloffortyei00gran.pdf#page=141' },
        { label: '49th Annual Encampment, Dept. of Mass. G.A.R. (Apr. 6, 1915, pp. 3 & 6) — Credentials Committee Appointment (Archive.org)', url: 'https://archive.org/download/journaloffortyni00gran/journaloffortyni00gran.pdf#page=10' },
        { label: '49th Annual Encampment, Dept. of Mass. G.A.R. (1915, pp. 24, 30, 33, 202–204, 210–211) — 1914 Randolph & Hyde Park Orders (Archive.org)', url: 'https://archive.org/download/journaloffortyni00gran/journaloffortyni00gran.pdf#page=212' },
        { label: 'Mass. Bureau of Statistics — Civil War Survivors Resident in Massachusetts on Apr. 1, 1915 (Boston, 1916, pp. 291–292: Stoughton, Co. H 43d Mass. Inf., Archive.org)', url: 'https://archive.org/download/listofsoldierssa00mass/listofsoldierssa00mass.pdf#page=298' },
        { label: 'Mass. House Bill No. 1828 (Mar. 10, 1915) — George W. Pratt & Others Petition for Stoughton–Sharon Water Service (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/396149' },
        { label: 'Mass. Special Acts of 1915, Ch. 260 (Apr. 6, 1915) — Enacted Stoughton–Sharon Water Supply Act (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/80544' },
        { label: '50th Annual Encampment, Dept. of Mass. G.A.R. (Apr. 4–5, 1916, pp. 4, 143–144) — Credentials Committee & Dist. 3 Alternate Election (Archive.org)', url: 'https://archive.org/download/journaloffiftiet00gran/journaloffiftiet00gran.pdf#page=147' },
        { label: '50th Annual Encampment, Dept. of Mass. G.A.R. (1916, pp. 22, 26, 43, 188–190, 195–196) — 1915 Canton Inspection & Avon Installation Orders (Archive.org)', url: 'https://archive.org/download/journaloffiftiet00gran/journaloffiftiet00gran.pdf#page=194' },
        { label: '51st Annual Encampment, Dept. of Mass. G.A.R. (1917, GO 1 Apr. 15, 1916 pp. 169, 172–173) — Confirmation of 1916 Dist. 3 Alternate (Archive.org)', url: 'https://archive.org/download/journaloffiftyfi00gran/journaloffiftyfi00gran.pdf#page=181' },
        { label: '51st Annual Encampment, Dept. of Mass. G.A.R. (Apr. 10–11, 1917, pp. 134–135 & 155) — Council of Administration Installation & Dist. 3 Representative (Archive.org)', url: 'https://archive.org/download/journaloffiftyfi00gran/journaloffiftyfi00gran.pdf#page=142' },
        { label: 'Mass. House Bill No. 690 (Jan. 18, 1921) — Norfolk County Agricultural School, Walpole (Identity Open Lead, State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/400163' },
        { label: 'Stoughton Historical Society Newsletter (Jan.–Mar. 2024) — Glover Donation: 12 Letters & 3 Postcards, Pratt–Edmunds (Lead)', url: 'https://stoughtonhistory.com/newsletter/2024-jan-feb-mar/' },
        { label: '52nd Annual Encampment, Dept. of Mass. G.A.R. (1918), pp. 82–83 — Audit Report & Council Portrait (Archive.org)', url: 'https://archive.org/download/journaloffiftyse00gran/journaloffiftyse00gran.pdf#page=115' },
        { label: '53rd Annual Encampment, Dept. of Mass. G.A.R. (1919), pp. 75, 173 — Audit Committee Report (Archive.org)', url: 'https://archive.org/download/journaloffiftyth00gran/journaloffiftyth00gran.pdf#page=81' },
        { label: '54th Annual Encampment, Dept. of Mass. G.A.R. (1920), pp. 92, 210 — Audit Committee Report (Archive.org)', url: 'https://archive.org/download/journaloffiftyfo00gran/journaloffiftyfo00gran.pdf#page=98' },
        { label: '55th Annual Encampment, Dept. of Mass. G.A.R. (1921), pp. 148–149 — Nomination & Stoughton 363-Veteran Form (Archive.org)', url: 'https://archive.org/download/fiftyfifthannual00gran/fiftyfifthannual00gran.pdf#page=155' },
        { label: '55th Annual Encampment, Dept. of Mass. G.A.R. (Apr. 5–6, 1921, p. 154) — Junior Vice-Commander Vote: Pratt 342 / 469 (Archive.org)', url: 'https://archive.org/download/fiftyfifthannual00gran/fiftyfifthannual00gran.pdf#page=160' },
        { label: '55th National Encampment, G.A.R. (Indianapolis, 1921, H. Doc. 66-1016, pp. 26 & 235) — GO 8 Aid-de-Camp Appointment (govinfo)', url: 'https://www.govinfo.gov/content/pkg/SERIALSET-07910_00_00-002-1016-0000/pdf/SERIALSET-07910_00_00-002-1016-0000.pdf#page=250' },
        { label: 'Mass. Woman’s Relief Corps 43rd Annual Convention (Boston, Apr. 1922, pp. 32, 48, 55, 225, 227–228) — Ella F. Long Reception Report & Corps 99 Carrie M. Rockwood (Archive.org)', url: 'https://archive.org/download/journalannualco02massgoog/journalannualco02massgoog.pdf#page=64' },
        { label: '56th Annual Encampment, Dept. of Mass. G.A.R. (1922), pp. 72 & 139 — Pratt Report & Remarks (Archive.org)', url: 'https://archive.org/download/fiftysixthannual00gran/fiftysixthannual00gran.pdf?download=1#page=78' },
        { label: '57th Annual Encampment, Dept. of Mass. G.A.R. (1923), p. 55 — Pratt Report to Eben W. Pike (Archive.org)', url: 'https://archive.org/download/fiftyseventhannu00gran/fiftyseventhannu00gran.pdf#page=61' },
        { label: '57th Annual Encampment, Dept. of Mass. G.A.R. (Apr. 10, 1923, pp. 108 & 147) — Hometown Flowers Presentation & 1922 Roster (Archive.org)', url: 'https://archive.org/download/fiftyseventhannu00gran/fiftyseventhannu00gran.pdf#page=116' },
        { label: '57th Annual Encampment, Dept. of Mass. G.A.R. (1923), pp. 114 & 137 — Commander-Elect Acceptance Speech (Archive.org)', url: 'https://archive.org/download/fiftyseventhannu00gran/fiftyseventhannu00gran.pdf#page=147' },
        { label: '57th National Encampment, G.A.R. (Milwaukee, 1923, H. Doc. 67-604, pp. 22, 245, 252–254) — Present Dept. Cmdr. & GO 2 Aid-de-Camp (govinfo)', url: 'https://www.govinfo.gov/content/pkg/SERIALSET-08214_00_00-002-0604-0000/pdf/SERIALSET-08214_00_00-002-0604-0000.pdf#page=273' },
        { label: 'The Standard-Times (New Bedford) — Dept. Commander Pratt at Post 1 Anniversary (Oct. 4, 1923, p. 23)', url: 'https://www.newspapers.com/image/1258075606/' },
        { label: 'Mass. House Bill No. 217 (Dec. 13, 1923) — Petition of George W. Pratt & Others (Presented by Richards of Malden) for Washington–Lincoln Day (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/404750' },
        { label: 'The Boston Globe — "Favors Washington-Lincoln Holiday" (Pratt Quote, Dec. 18, 1923, p. 24)', url: 'https://www.newspapers.com/image/430503172/' },
        { label: 'Mass. House Bill No. 631 (Jan. 11, 1924) — George W. Pratt & Others Petition for Gov. John A. Andrew Home, Newtonville (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/405164' },
        { label: 'The Springfield Union — Legal Affairs Hearing on Washington–Lincoln Holiday Petition (Jan. 16, 1924, p. 4)', url: 'https://www.newspapers.com/image/1067711499/' },
        { label: 'Mass. House Bill No. 1514 (Mar. 24, 1924) — Military Affairs Study Report by Geo. Louis Richards on H.631 (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/406047' },
        { label: 'Mass. House Journal (1924) — Dispositions of H.217 (Leave to Withdraw Jan. 18/21) & H.631/H.1514 (Rejected Apr. 3) (State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/796167' },
        { label: 'Mass. Senate Journal (1924, pp. 25, 118, 135) — Concurrence in Leave to Withdraw H.217 (Jan. 24, State Library of MA)', url: 'https://archives.lib.state.ma.us/handle/2452/796168' },
        { label: '58th Annual Encampment, Dept. of Mass. G.A.R. (Apr. 8, 1924, p. 3) — Opening Declaration & 1924 Roll (*George W. Pratt Present, Archive.org)', url: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=9' },
        { label: '58th Annual Encampment, Dept. of Mass. G.A.R. (1924, pp. 51 & 54) — Oct. 1923 Travel ($19.50) & Eben W. Pike Council Report (Archive.org)', url: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=62' },
        { label: '58th Annual Encampment, Dept. of Mass. G.A.R. (Apr. 9, 1924, pp. 101–105) — Appomattox Roll, Sons of Veterans, Army Nurses & Ladies of G.A.R. (Archive.org)', url: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=109' },
        { label: '58th Annual Encampment, Dept. of Mass. G.A.R. (1924), pp. 106–108 — Pratt Auxiliary Replies (Archive.org)', url: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=114' },
        { label: '58th Annual Encampment, Dept. of Mass. G.A.R. (Apr. 9, 1924, pp. 111–112) — W.R.C. President Phinney Report & Pratt Spoken Reply (Archive.org)', url: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=121' },
        { label: '58th Annual Encampment, Dept. of Mass. G.A.R. (1924), pp. 113–114 — Miss Ella Pratt & Retiring Remarks (Archive.org)', url: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=124' },
        { label: '58th Annual Encampment, Dept. of Mass. G.A.R. (Apr. 9, 1924, pp. 115–116) — Boston August Question & Installation Call (Archive.org)', url: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=125' },
        { label: '58th Annual Encampment, Dept. of Mass. G.A.R. (1924), pp. 127–131, 133–135 — General Orders Nos. 1–7 (Archive.org)', url: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=137' },
        { label: '58th Annual Encampment, Dept. of Mass. G.A.R. (1924), pp. 132 & 136 — Pratt–Coolidge Letters & Roster (Archive.org)', url: 'https://archive.org/download/fiftyeighthannua00gran/fiftyeighthannua00gran.pdf#page=142' },
        { label: '58th National Encampment, G.A.R. (Boston, 1924, H. Doc. 68-556, pp. 23, 258, 261–263, 273–274) — GO 4 Aid-de-Camp & GO 7 Boston 2nd Vice Chairman (govinfo)', url: 'https://www.govinfo.gov/content/pkg/SERIALSET-08426_00_00-002-0556-0000/pdf/SERIALSET-08426_00_00-002-0556-0000.pdf#page=297' },
        { label: '59th Annual Encampment, Dept. of Mass. G.A.R. (Apr. 7, 1925, pp. 34, 36, 44 & Boston Retrospective) — Ham Remarks, Travel ($56.50 x2) & 2nd Vice-Chairman (Archive.org)', url: 'https://archive.org/download/fiftyninthannual00gran/fiftyninthannual00gran.pdf#page=151' },
        { label: '59th National Encampment, G.A.R. (Grand Rapids, 1925, H. Doc. 69-100, pp. 23, 234–237) — GO 3 Aid-de-Camp Appointment (govinfo)', url: 'https://www.govinfo.gov/content/pkg/SERIALSET-08563_00_00-002-0100-0000/pdf/SERIALSET-08563_00_00-002-0100-0000.pdf#page=258' },
        { label: '60th Annual Encampment, Dept. of Mass. G.A.R. (1926), pp. 62, 70–72, 76–78 — Resolutions Chair Reports (Archive.org)', url: 'https://archive.org/download/journalofsixtiet00gran/journalofsixtiet00gran.pdf#page=80' },
        { label: '61st Annual Encampment, Dept. of Mass. G.A.R. (1927), p. 66 — Escort & Introduction at Faneuil Hall (Archive.org)', url: 'https://archive.org/download/sixtyfirstannual00gran/sixtyfirstannual00gran.pdf#page=76' },
        { label: 'The Boston Globe — George W. Pratt Obituary (Aug. 19, 1927, p. 24)', url: 'https://www.newspapers.com/image/431068167/' },
        { label: 'Boston Evening Globe — George W. Pratt Funeral (Aug. 22, 1927, p. 7)', url: 'https://www.newspapers.com/image/431073768/' },
        { label: 'Polk’s Stoughton Directory (1930–31), p. 75 — Son Albert Pratt at 630 Washington St. & Namesake Guard (Lead, Archive.org)', url: 'https://archive.org/download/polksstoughtonma00unse/polksstoughtonma00unse.pdf#page=117' },
        { label: '1930 U.S. Census Lead — Son Albert W. Pratt at 630 Washington St., Stoughton (ED 11-124 Sheet 5A, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel935/page/n1062.jpg' }
      ]
    },
    {
      id: 'carrie-pierce',
      nextLookups: [
        "Inspect Stoughton town death records and the Evergreen Cemetery interment ledger around March 11, 1922 (unverified grave-listing date lead; no original obtained yet) and verify parents Amos & Delaney Pierce’s marriage, Amos’s exact death date (do NOT date from the 1889→1898 Townsend State Aid payee shift!), Adabell Bisbee’s parentage, and earlier East Boston vs. West Townsend birthplace records (1901 Representative Citizens of MA gives March 2, 1850 East Boston & maiden name Robinson; 1918 Norfolk County biography gives West Townsend vs. 1868 Chelsea marriage East Boston), plus test Amos Pierce’s Civil War service records (1st MA Cav. Co. L & VRC) against his 1860/1870 ages."
      ],
      chartNotes: 'Verified by May 26, 1868 Chelsea marriage return #72 (age 18, resident W. Townsend, born East Boston, parents Amos & Delaney Pierce), 1860 Townsend census, 1883 Ethel birth, 1895 Dept. of Mass. Woman’s Relief Corps History (pp. 238–239 naming "Carrie I. Pratt" as 1894 President of A. St. John Chambre Corps No. 99, Stoughton — strong match, though no spouse/address printed and no individual authorship or fundraising credit), 1903 Boston Globe portrait, May 5, 1910 Stoughton census (60, married 42 yrs., 13 children born / 12 living), and 1914 Phillips–Pratt marriage ("Clara Isabel Pierce"). Secondary & Townsend parental leads (cited only): (1) 1901 Representative Citizens of MA (pp. 195–196, 199) gives Clara Isabelle Pierce, b. Mar. 2, 1850 East Boston, daughter of Amos & Delaney (Robinson) Pierce (verify against primary birth/marriage returns; unsigned 1918 History of Norfolk County Vol. II p. 256 gives West Townsend); (2) three Civil War service leads for father Amos Pierce (painter, West Townsend, 1st MA Cav. Co. L 1861–62 disability discharge — Sawtelle 1878 p. 277 4th Cav. transfer conflicts with 1933 Vol. VI p. 421 Feb. 12, 1864 formation; plus Vol. VII p. 243 July 1864 VRC enlistment credited to Waltham; age 43 conflicts with 1860/1870; neither names wife or daughter); (3) Townsend Annual Reports record State Aid of $72 to Amos Pierce (1889, p. 38; no unit/federal pension inferred) and $48 to Delaney Pierce (1898, p. 115; do not date Amos’s death from payee shift), while the June 23, 1900 Townsend census (ED 967 sh. 18B, leaf n893; indexed on 1900 Soundex P620 n1902 as ED 967, not 962 Stoneham) enumerates widowed Delany Pierce (71, Jan. 1829 NH, 10 born/3 living) with granddaughter Adabell Bisbee (20, May 1880 MA — compare widowed sister-in-law Lillian D. Bisbee in Stoughton’s Pratt household June 27, 1900 without assuming Adabell’s parents). Collateral 1930 Stoughton directory (Polk p. 75) & census (ED 11-124 sheet 5A) leads placing son Albert W. Pratt at 630 Washington St. corroborate the 1920 family address without proving inheritance (keep Ralph W. & Ethel Pratt at 59 Chestnut distinct).',
      name: 'Clara Isabelle "Carrie" Pierce',
      maidenName: 'Pierce',
      nicknames: ['Carrie', 'Clara Isabel Pierce'],
      dates: 'c. 1849 – c. 1922',
      birthYear: 1849,
      deathYear: 1922,
      birthPlace: 'East Boston / West Townsend, MA',
      deathPlace: 'Stoughton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'East Boston–born daughter of Amos & Delaney Pierce of Townsend; mother of 12 surviving Pratt children',
      summary: 'Born circa 1849 in East Boston, Massachusetts (per her May 26, 1868 Chelsea marriage return #72, age 18, and daughter Ethel’s 1883 birth return), daughter of painter Amos Pierce and New Hampshire–born Delaney Pierce (enumerated in Townsend, MA in 1860 as Clara I., age 11). Married Civil War veteran George William Pratt on May 26, 1868, moved to Stoughton in 1878, raised twelve children who all reached adulthood and were photographed in The Boston Globe (March 19, 1903), and died circa 1922 after 54 years of marriage.',
      tidbits: [
        {
          title: '1868 Chelsea Marriage & 1860 Townsend Census Identify Parents Amos & Delaney Pierce',
          text: 'Chelsea marriage #72 (May 26, 1868) records bride "Clara I. Pierce" (18, residence W. Townsend, birthplace E. Boston) as daughter of Amos & Delaney Pierce — matching the July 24, 1860 Townsend, MA census (p. 169, Amos Pierce 44 painter born MA, Delaney 30 born NH, children Frank B. 13, Clara I. 11, Lilyian 6, Ida A. 3, Cora 1).',
          confidence: 'verified'
        },
        {
          title: '1894 President of Stoughton Woman’s Relief Corps No. 99, 1903 Portrait & c. 1922 Passing',
          text: 'The 1895 History of the Department of Massachusetts, Woman’s Relief Corps (pp. 238–239) lists "Carrie I. Pratt" as 1894 President of Stoughton’s A. St. John Chambre Corps No. 99 (auxiliary to husband George’s G.A.R. Post 72, instituted Jan. 20, 1888, 46 members, $105 relief, $350 to Post 72, and monument plans for "Stoughton’s Patriot Dead in Unknown Graves" — strong match, though no spouse/address is printed and no personal authorship or fundraising credit is attributed). Photographed as "MOTHER" in the March 19, 1903 Boston Globe ("Clara Isabelle Pierce of West Townsend"), and named by married title ("Mr and Mrs George W. Pratt of Stoughton") in the May 8, 1911 Boston Daily Globe (p. 12) engagement notice for daughter Mabel Gertrude Pratt and Burt. Enumerated with George in Chelsea (1870) and Stoughton (1880, 1900, 1910, 1920); George’s 1927 obituary notes she died "about five years ago" (c. 1922). Note: Mrs. Carrie Rockwood, President of Stoughton Relief Corps No. 99 in the April 1924 G.A.R. proceedings, was a distinct person.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/pratt-pierce-1868-ma-marriage.jpg',
          thumb: 'sources/thumbs/pratt-pierce-1868-ma-marriage.jpg',
          title: 'George W. Pratt & Clara I. Pierce — May 26, 1868 Chelsea, MA Marriage (#72)',
          year: 1868,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — City of Chelsea, 1868, Entry No. 72 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139172-00179',
          notes: 'Primary marriage return proving May 26, 1868 wedding, East Boston birthplace, W. Townsend residence, and parents Amos & Delaney Pierce.',
          transcript: TR['pratt-pierce-1868-ma-marriage.jpg']
        },
        {
          file: 'sources/ethel-pratt-1883-ma-birth.jpg',
          thumb: 'sources/thumbs/ethel-pratt-1883-ma-birth.jpg',
          title: 'Ethel Alice Pratt — July 19, 1883 Stoughton, MA Birth Register (#55)',
          year: 1883,
          type: 'birth',
          citation: 'Massachusetts, Birth Records, 1840–1915 — Town of Stoughton, 1883, Entry No. 55 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139303-00319',
          notes: 'Names mother Clara I. (Pierce) Pratt, born Boston.',
          transcript: TR['ethel-pratt-1883-ma-birth.jpg']
        },
        {
          file: 'sources/carrie-pierce-1895-wrc-corps99-president.pdf',
          title: 'Carrie I. Pratt — 1894 President, A. St. John Chambre Woman’s Relief Corps No. 99 (1895 History)',
          year: 1895,
          type: 'vital',
          citation: 'History of the Department of Massachusetts, Woman’s Relief Corps (Boston: E. B. Stillings & Co., 1895), pp. 155, 238–239 (Archive.org leaf 269)',
          sourceUrl: 'https://archive.org/download/historyofdepartm01woma/historyofdepartm01woma.pdf#page=269',
          notes: 'Names "Carrie I. Pratt" as 1894 President of Stoughton’s A. St. John Chambre WRC No. 99 (auxiliary to Post 72 G.A.R.; strong match, no spouse/address printed).',
          transcript: TR['carrie-pierce-1895-wrc-corps99-president.pdf']
        },
        {
          file: 'sources/phillips-pratt-1914-ma-marriage.jpg',
          thumb: 'sources/thumbs/phillips-pratt-1914-ma-marriage.jpg',
          title: 'Fred C. Phillips & Ethel A. Pratt — Aug. 15, 1914 Stoughton, MA Marriage (#40)',
          year: 1914,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Town of Stoughton, 1914, p. 133, Entry No. 40 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132',
          notes: 'Names bride Ethel A. Pratt’s mother as "Clara Isabel Pierce."',
          transcript: TR['phillips-pratt-1914-ma-marriage.jpg']
        },
        {
          file: 'sources/george-pratt-1903-globe-family.jpg',
          thumb: 'sources/thumbs/george-pratt-1903-globe-family.jpg',
          title: 'Stoughton’s Interesting Family (with Clara Isabelle Pierce Pratt) — Mar. 19, 1903 Boston Globe',
          year: 1903,
          type: 'newspaper',
          citation: 'The Boston Globe, Thursday, March 19, 1903, p. 4 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/430674818/',
          notes: 'Group portrait labeling her as MOTHER and identifying her as Clara Isabelle Pierce of West Townsend, married May 1868, with all 12 children listed.',
          transcript: TR['george-pratt-1903-globe-family.jpg']
        },
        {
          file: 'sources/ethel-pratt-1910-stoughton-census.jpg',
          thumb: 'sources/thumbs/ethel-pratt-1910-stoughton-census.jpg',
          title: 'George W. & Clara I. Pratt Household (13 Born, 12 Living) — 1910 U.S. Census (Stoughton, MA)',
          year: 1910,
          type: 'census',
          citation: '1910 U.S. Federal Census, Stoughton, Norfolk County, MA, ED 1157, Sheet 21A, Family 468, Washington St. (NARA T624 roll 610)',
          sourceUrl: 'https://archive.org/details/13thcensus1910po610unit/page/n276/mode/1up',
          notes: 'Enumerates Clara I. Pratt (60, married 42 yrs., 13 children born / 12 living) on Washington St., Stoughton with George W. and eight adult children.',
          transcript: TR['ethel-pratt-1910-stoughton-census.jpg']
        }
      ],
      sources: [
        { label: 'Massachusetts Marriage Register — George W. Pratt & Clara I. Pierce (Chelsea, May 26, 1868, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139172-00179' },
        { label: '1860 U.S. Census — Amos & Delaney Pierce with Clara I. (11), Townsend, MA (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7667/images/4232240_00176' },
        { label: 'Sawtelle, History of Townsend, MA (1878), p. 277 — Father Amos Pierce Civil War Lead (Archive.org)', url: 'https://archive.org/download/historyoftownoft00sawte/historyoftownoft00sawte.pdf#page=297' },
        { label: 'Mass. Soldiers, Sailors & Marines in the Civil War (1933), Vol. VI, p. 421 — Amos Pierce, 1st MA Cav. Co. L (Lead, Archive.org)', url: 'https://archive.org/download/massachusettssol61931mass/massachusettssol61931mass.pdf#page=222' },
        { label: 'Mass. Soldiers, Sailors & Marines in the Civil War (1933), Vol. VII, p. 243 — Amos Pierce, VRC Credited to Waltham (Lead, Archive.org)', url: 'https://archive.org/download/massachusettssol71931mass/massachusettssol71931mass.pdf#page=255' },
        { label: 'Townsend Annual Report (1889, p. 38) — $72 State Aid to Father Amos Pierce (Lead, Archive.org)', url: 'https://archive.org/download/annualreportsofo00town_0/annualreportsofo00town_0.pdf#page=38' },
        { label: 'History of the Dept. of Mass., Woman’s Relief Corps (1895), pp. 238–239 — Carrie I. Pratt, 1894 Corps 99 President (Archive.org)', url: 'https://archive.org/download/historyofdepartm01woma/historyofdepartm01woma.pdf#page=269' },
        { label: 'Townsend Annual Report (1898, p. 115) — $48 State Aid to Mother Delaney Pierce (Lead, Archive.org)', url: 'https://archive.org/download/annualreportsofo00town/annualreportsofo00town.pdf#page=115' },
        { label: '1900 MA Soundex P620 (n1902) — Widowed Delany Pierce, Townsend ED 967 (Index Lead, Archive.org)', url: 'https://archive.org/download/soundex1900ma235/page/n1902/mode/1up.jpg' },
        { label: '1900 U.S. Census Lead — Widowed Delany Pierce (71, NH) & Granddaughter Adabell Bisbee, Townsend ED 967 Sh. 18B (Archive.org)', url: 'https://archive.org/download/12thcensusofpopu666unit/page/n893/mode/1up.jpg' },
        { label: 'Representative Citizens of the Commonwealth of Massachusetts (1901), pp. 195–196, 199 — Clara Isabelle Pierce (Lead, Archive.org)', url: 'https://archive.org/download/biographicalsket01inbost/biographicalsket01inbost.pdf#page=357' },
        { label: '1910 U.S. Census — George W. & Clara I. Pratt Household, Washington St., Stoughton (Archive.org)', url: 'https://archive.org/details/13thcensus1910po610unit/page/n276/mode/1up' },
        { label: 'Massachusetts Birth Register — Ethel Alice Pratt (Stoughton, July 19, 1883, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5062/images/41262_b139303-00319' },
        { label: 'Massachusetts Marriage Register — Fred C. Phillips & Ethel A. Pratt (Stoughton, Aug. 15, 1914, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/42648_b159555-00132' },
        { label: 'History of Norfolk County, MA (1918), Vol. II, pp. 256–258 — Biographical Lead (Archive.org)', url: 'https://archive.org/download/historyofnorfolk02cook/historyofnorfolk02cook.pdf#page=262' },
        { label: 'The Boston Globe — "Stoughton’s Interesting Family" (Mar. 19, 1903, p. 4)', url: 'https://www.newspapers.com/image/430674818/' },
        { label: 'The Boston Daily Globe — Mabel Gertrude Pratt / Burt Engagement Notice (May 8, 1911, p. 12)', url: 'https://www.newspapers.com/image/430226050/' },
        { label: 'Polk’s Stoughton Directory (1930–31), p. 75 — Son Albert Pratt at 630 Washington St. (Lead, Archive.org)', url: 'https://archive.org/download/polksstoughtonma00unse/polksstoughtonma00unse.pdf#page=117' },
        { label: '1930 U.S. Census Lead — Son Albert W. Pratt at 630 Washington St., Stoughton (ED 11-124 Sheet 5A, Archive.org)', url: 'https://archive.org/download/massachusettscensus00reel935/page/n1062.jpg' }
      ]
    },

    // --- Gen 4 (Green: Pendel parents) ---
    {
      id: 'john-joseph-pendel-sr',
      name: 'John Joseph Pendel Sr.',
      nicknames: ['John Pendel', 'John Pender'],
      dates: 'b. c. 1850',
      birthYear: 1850,
      birthPlace: 'Austria-Hungary',
      branch: 'nacios',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Confirmed by Theresa’s signed 1928 marriage app ("John Pender"), 1955 death cert & brother Andrew’s 1964 cert',
      summary: 'Recorded directly as father "John Pender" (deceased, born Austria, alongside mother "Mary Flesher") on daughter Theresa’s own signed December 20, 1928 Lackawanna County marriage application (#2640), as "John Pendel" on Theresa’s July 23, 1955 PA death certificate (#60847), and alongside "Mary Fletcher" on son Andrew Pendel’s November 13, 1964 Reading, PA death certificate (#104080-64). None of these primary records supplies the middle name "Joseph," the suffix "Sr.," or a specific Austro-Hungarian village.',
      tidbits: [
        {
          title: 'Theresa’s Signed 1928 Marriage App ("John Pender") & 1955/1964 PA Death Certs ("John Pendel")',
          text: 'Theresa’s signed Dec. 20, 1928 Lackawanna County marriage application (#2640, bride lines 11–15) supplies her own direct testimony of deceased Austrian-born parents "John Pender" and "Mary Flesher" — complementing father "John Pendel" on her 1955 PA death cert (Field 13) and parents "John Pendel & Mary Fletcher" on Reading brother Andrew Pendel’s 1964 PA death cert (Field 18; distinct from Andrew’s wife Mary Gombar). Keep Pender/Flesher distinct from Pendel/Fletcher until European parish registers are checked.',
          confidence: 'verified'
        },
        {
          title: 'Collateral Reading Leads: Brother Andrew John Pendel’s 1917/1942 Draft Cards & Birth Returns',
          text: 'Collateral records for probable son Andrew John Pendel in Reading (Carpenter Steel polisher, wife Mary Gomba/Gumba/Gombila/Gombar; no parents named on these filings) record conflicting birth dates — Jan. 8, 1889 (signed June 5, 1917 WWI draft card 24, 1837 River Rd., birthplace beginning "Strop...") vs. Jan. 11, 1889 (signed Apr. 27, 1942 WWII draft card U2600, 919 Weiser St., birthplace "Stopko, Czecho-Slovakia" — suggesting Stropkov / Sztropkó as a search hypothesis only; neither card places John or Theresa there, and 919 Weiser must not be conflated with 919 McKnight in 1950 ED 78-140) vs. 1891 on his 1964 death cert — alongside three 1913–15 Reading birth returns (8023, 156021, 194543) and 1966/1976 correction affidavits by daughters Mary Elizabeth Simchak & Irene Anna Dvorchak.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/theresa-pendel-1928-baron-marriage-app.jpg',
          thumb: 'sources/thumbs/theresa-pendel-1928-baron-marriage-app.jpg',
          title: 'Theresa (Pendel) Sukorsky & Stephen Baron Marriage App (Names Father John Pender) — Dec. 20, 1928',
          year: 1928,
          type: 'vital',
          citation: 'Pennsylvania, Marriages, 1852–1968 — Lackawanna County Orphans’ Court Docket p. 140, No. 2640, Film 002313045 frame 489 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-1-159363-33258-81',
          notes: 'Bride line 11–14 names father "John Pender" (deceased, Austria) alongside mother "Mary Flesher" in Theresa’s own signed 1928 marriage application (no Joseph or Sr.).',
          transcript: TR['theresa-pendel-1928-baron-marriage-app.jpg']
        },
        {
          file: 'sources/theresa-pendel-1955-pa-death-cert.jpg',
          thumb: 'sources/thumbs/theresa-pendel-1955-pa-death-cert.jpg',
          title: 'Theresa Baran PA Death Certificate (Names Father John Pendel) — July 23, 1955',
          year: 1955,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Scranton, Lackawanna County, File No. 60847 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/42410_3421606189_0988-03533',
          notes: 'Field 13 names father "John Pendel" (mother’s maiden name recorded as "Dont Know"); does not supply middle name Joseph or suffix Sr.',
          transcript: TR['theresa-pendel-1955-pa-death-cert.jpg']
        },
        {
          file: 'sources/andrew-pendel-1964-pa-death-cert.jpg',
          thumb: 'sources/thumbs/andrew-pendel-1964-pa-death-cert.jpg',
          title: 'Andrew Pendel PA Death Certificate (Names Parents John Pendel & Mary Fletcher) — Nov. 13, 1964',
          year: 1964,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Reading, Berks County, File No. 104080-64 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/46628_520306900_0047-02580',
          notes: 'Collateral confirmation for Theresa’s Reading brother Andrew Pendel naming parents John Pendel & Mary Fletcher (informant Dr. Elmer Pendel).',
          transcript: TR['andrew-pendel-1964-pa-death-cert.jpg']
        }
      ],
      chartNotes: 'Primary 1928 marriage app ("John Pender", deceased, Austria) plus 1955 & 1964 PA death returns ("John Pendel") confirm father John, but middle name "Joseph," suffix "Sr.," and exact Austro-Hungarian village remain unverified. Collateral Reading & Throop index leads cited only (no parental handwriting or named parents of Andrew): 1910 Reading Ward 1 Pct. 1 ED 47 name-comparison leads (T624 r1313: sh. 10B n999 Apr. 25 at 513 Pearl, dw. 212 fam. 220 Mike & Mary Nimit + sh. 11A n1000 Apr. 26 boarders John Pendel 23 single 1906 Pa steel-works polisher & George 50 married [M1] 1900 Al hat-factory sizer, both Aust Slovak — do NOT combine 1906-arrival John with 1910-arrival Andrew John on occupation alone, nor equate either with much older proposed father John); Andrew John Pendel’s May 30, 1916 Reading Times lead, signed 1917 WWI (Jan. 8, 1889, "Strop...") & 1942 WWII (Jan. 11, 1889, "Stopko, Czecho-Slovakia" — Stropkov search hypothesis only) draft cards, 1920 PA Soundex P534 (M1584 r500 n687 bottom + n688 top, excluding older age-66 Andrew of Carbon Co. [packet misread as Cambria] & unrelated lower cards) corroborated by actual Jan. 12, 1920 Reading Ward 1 ED 52 sh. 12B l. 85–89 (T625 r1536 n628, 530 South Sixth: renter Andrew Pendel 31, Polisher at Steel Works [code 170 — correcting packet "laborer" misreading!], Mary 29, arrivals 1910/1912, both "al" [conflicting with 1917 declarant & 1930 Na], Austria/Slovak for self & parents, PA children Irene, Mary, Elmer [keep fractional ages open; names no parents or village]), 1930 Reading Ward 6 ED 6-19 Block 181 corrected sheet 6A stamp 236 l. 11–17 fam. 117 (T626 r2000 n1038: 225 Rose, owned $3,500 [packet misread as $2,500], Andrew 40 steel-works laborer & Mary 39, 1st marr. 20/19, Czechoslovakia Na, mother tongue "Un", arrivals 1910/1912, PA children Irene 15, Mary 14, Elmer 12, Vilma 9, Margaret 3+ — neither census names parents or Theresa), 1940 Reading negative checks at 1837 River Rd. (ED 70-77) & 919 Weiser St. (ED 70-83) now explained by Reading Ward 6 ED 70-22 sheet 14A (Apr. 17, 1940, 225 Rose St., hh 291: Andrew Pendel[l?] ~51 informant & Mary 50 Czec. Slovakia Na same house 1935, Elmer 22 [overwritten "Son" w/ F-like sex entry], & two daughters — matched by T1224 p. 10 ED 70-22 -> 1930 ED 6-19 pointer & Oct. 24, 1941 Reading Eagle pp. 1 & 20 listing Elmer A. Pendel, 225 Rose St., Fort Monmouth Signal Corps departure without proving completed service), April 1950 Reading ED 78-139 (sh. 13 referral to sh. 74 at 919 Weiser: Andrew J. 60 & Mary M. 59 Slovakia, Yes citizen, steel polishing machine operator + 22-yr PA dau., separate from 919 McKnight ED 78-140), 1913–18 Reading birth/index returns (Martha M. Gomba M #8023, Irene A. Gumbo M #156021, candidate death Morpha Pendler Oct. 2, 1913 #102483, & 1918 P index p. 188 "Pendel, Edmund [initial unclear] / Mary Gombar / Read. / Mar. 12 / 44026 [3rd digit damaged]" — do NOT equate Edmund with Elmer without the original certificate!), 1966/1976 daughter correction affidavits, and unverified Throop PA birth/death indexes (1907 stillborn Pendel Flisher T #54408 & 1908 Joe Pendel Flessar T #151367 [mother initial T differs from Mary, kinship unproved!]; 1908 Joseph #99103 & 1914 Jozef #120500 [no ages/parents]).',
      nextLookups: [
        'Compare Berks County naturalization declarations/petitions for 1906–10 declarant John Pendel (513 Pearl) against Reading polisher Andrew John Pendel (~May 1916 declaration at 1837 River plus later petition/oath resolving 1920 al vs. 1917 declarant & 1930 Na), PA 1918 birth original #44026 (3rd digit damaged; Edmund Pendel / Mary Gombar), Andrew’s pre-1913 marriage to Mary Gombar, Throop 1907–14 Pendel/Flisher/Flessar PA originals (#54408, #151367, #99103, #120500), and Theresa’s 1901 Lackawanna marriage docket roll 10585 (#22493) to verify village and parents before selecting Stropkov/Slovak parish registers.'
      ],
      sources: [
        { label: 'PA Birth Index Lead (1907–08) — Throop Pendel / Flisher T (#54408) & Flessar T (#151367, Unverified, PHMC)', url: 'https://www.phmc.state.pa.us/bah/dam/rg/di/r11_089_BirthIndexes/Birth_1907/P.PDF#page=55' },
        { label: 'PA Death Index Lead (1908 & 1914) — Throop Joseph (#99103) & Jozef (#120500) Pendel (Unverified, PHMC)', url: 'https://www.phmc.state.pa.us/bah/dam/rg/di/r11_090_DeathIndexes/Death_1908/D08%20P-Q-R.pdf#page=39' },
        { label: '1910 U.S. Census Name-Comparison Lead — Reading Ward 1 ED 47 Sh. 10B (513 Pearl, Mike Nimit Household Context, T624 r1313 n999)', url: 'https://archive.org/download/13thcensus1910po1313unit/page/n999.jpg' },
        { label: '1910 U.S. Census Name-Comparison Lead — Reading Ward 1 ED 47 Sh. 11A (Boarders John Pendel 23 [1906 Pa] & George 50, Unlinked, T624 r1313 n1000)', url: 'https://archive.org/download/13thcensus1910po1313unit/page/n1000.jpg' },
        { label: 'PA Birth & Death Index Lead (1913–14) — Reading Pendel & Morpha Pendler Candidate (#8023/#102483/#156021, PHMC)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/1913-P.PDF#page=111' },
        { label: 'PA 1918 Birth Index P (PDF p. 188, Index) — Reading Collateral "Edmund Pendel / Mary Gombar" (#44026?, Identity Unresolved, PHMC)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/1918-P.PDF#page=188' },
        { label: '1920 U.S. Census Collateral Lead — Andrew & Mary Pendel (Polisher, Steel Works, 530 S. Sixth, Reading ED 52 Sh. 12B, T625 r1536 n628)', url: 'https://archive.org/download/14thcensusofpopu1536unit/page/n628.jpg' },
        { label: '1920 PA Soundex P534 Collateral Lead (M1584 r500 n687, Bottom Card) — Andrew Pendel 31, 530 S. Sixth, Reading (Excl. Carbon Co. Top/Mid, Archive.org)', url: 'https://archive.org/download/soundex1920pa500/page/n687.jpg' },
        { label: '1920 PA Soundex P534 Collateral Lead (M1584 r500 n688, Top Cont.) — Mary 29 & Children Irene, Mary, Elmer, Reading (Archive.org)', url: 'https://archive.org/download/soundex1920pa500/page/n688.jpg' },
        { label: 'Lackawanna County Marriage Application #2640 — Daughter Theresa Naming Father John Pender (Dec. 20, 1928, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-1-159363-33258-81' },
        { label: '1930 U.S. Census Collateral Lead — Andrew & Mary Pendel Household, 225 Rose St., Reading (ED 6-19 Sh. 6A, $3,500 Owned, T626 r2000 n1038)', url: 'https://archive.org/download/fifteenthcensus00reel2000/page/n1038.jpg' },
        { label: '1940 U.S. Census Collateral Lead — Andrew & Mary Pendel Household, 225 Rose St., Reading (ED 70-22 Sheet 14A, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/berks-county/ed/70-22/m-t0627-03678-00641.jpg' },
        { label: '1940 Census ED Descriptions (Berks Co. p. 10, Lead) — Reading Ward 6 ED 70-22 (1930 ED 6-19 Pointer, NARA T1224)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/ed-descriptions/pa/berks-county/m-t1224-00112-00104.jpg' },
        { label: 'Reading Eagle (Oct. 24, 1941, p. 1, Collateral Lead) — "83 Berks Soldiers Depart" Naming Elmer A. Pendel, 225 Rose St. (Google News)', url: 'https://news.google.com/newspapers?id=QqchAAAAIBAJ&sjid=6JkFAAAAIBAJ&pg=448,4458924' },
        { label: 'Reading Eagle (Oct. 24, 1941, p. 20, Collateral Context) — "Berks Soldiers" Continuation (Google News)', url: 'https://news.google.com/newspapers?id=QqchAAAAIBAJ&sjid=6JkFAAAAIBAJ&pg=448,4619573' },
        { label: '1940 Reading Negative Address Check — 1837 River Rd. (ED 70-77 Sheet 7B, Other Family, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/berks-county/ed/70-77/m-t0627-03680-00430.jpg' },
        { label: '1940 Reading Negative Address Check — 919 Weiser St. (ED 70-83 Sheet 3A, Other Family, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/berks-county/ed/70-83/m-t0627-03680-00530.jpg' },
        { label: '1950 U.S. Census Collateral Lead — Reading ED 78-139 Sheet 13 Referral for 919 Weiser St. (NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-030677/43290879-Pennsylvania-030677-0014.jpg' },
        { label: '1950 U.S. Census Collateral Lead — Andrew J. & Mary M. Pendel, 919 Weiser St., Reading (ED 78-139 Sheet 74, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-030677/43290879-Pennsylvania-030677-0031.jpg' },
        { label: 'Pennsylvania Death Cert 60847 — Theresa Baran (July 23, 1955, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/42410_3421606189_0988-03533' },
        { label: 'Reading Times — Collateral Naturalization Lead: Andrew John Pendel, Reading (May 30, 1916, p. 3)', url: 'https://www.newspapers.com/image/45291947/' },
        { label: 'Collateral Lead: Andrew John Pendel Signed WWI Draft Card (Reading, June 5, 1917, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/6482/images/005271263_05144' },
        { label: 'Collateral Lead: Andrew John Pendel Signed WWII Draft Card (Apr. 27, 1942, Stopko, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1002/images/PA-2139469-0596' },
        { label: 'Collateral Lead: Reading Ward 15 Birth Returns for Andrew & Mary Pendel (1913–15, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_302022005604_0345-02992' },
        { label: 'Collateral Lead: 1966 Correction Affidavit — Mary Elizabeth (Pendel) Simchak (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_1360_00353' },
        { label: 'Collateral Lead: 1976 Correction Affidavit — Irene Anna (Pendel) Dvorchak (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_0397_00050' },
        { label: 'Pennsylvania Death Cert 104080-64 — Andrew Pendel (Nov. 13, 1964, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/46628_520306900_0047-02580' },
        { label: 'Reading Eagle — A. J. Pendel Obituary (Nov. 14, 1964, p. 13)', url: 'https://news.google.com/newspapers?id=tFlWAAAAIBAJ&sjid=XkMNAAAAIBAJ&pg=1088,7120088' }
      ]
    },
    {
      id: 'mary-fletcher',
      name: 'Mary Fletcher',
      maidenName: 'Fletcher',
      nicknames: ['Mary Flesher'],
      dates: 'b. c. 1855',
      birthYear: 1855,
      birthPlace: 'Austria-Hungary',
      branch: 'nacios',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Direct "Mary Flesher" on Theresa’s signed 1928 marriage app + "Mary Fletcher" on Andrew’s 1964 death cert',
      summary: 'Directly named by daughter Theresa herself as "Mary Flesher" (deceased, born Austria, alongside father "John Pender") on Theresa’s signed December 20, 1928 Lackawanna County marriage application (#2640) — independently corroborating "Mary Fletcher" alongside husband "John Pendel" on collateral son Andrew Pendel’s November 13, 1964 Reading, PA death certificate (#104080-64; informant Dr. Elmer Pendel). Preserve both "Flesher" and "Fletcher" spellings separately until European parish registers establish her original surname.',
      tidbits: [
        {
          title: 'Direct Testimony from Theresa (1928: "Mary Flesher") & Collateral Reading Cert (1964: "Mary Fletcher")',
          text: 'Theresa’s own signed Dec. 20, 1928 Lackawanna marriage application (#2640, bride lines 12–15) supplies the maternal surname missing from Theresa’s 1955 death cert: "Mary Flesher" (deceased, Austria). Together with Reading brother Andrew Pendel’s 1964 PA death cert (#104080-64, Field 17 "Mary Fletcher", explicitly distinct from Andrew’s wife Mary Gombar, Reading Eagle July 26, 1954), both primary records point to an Austro-Hungarian surname likely anglicized from Fleischer/Fleszar — keep Flesher and Fletcher distinct pending parish verification. Collateral Reading leads (Andrew’s 1917/1942 draft cards, 1913–15 Reading birth returns & 1966/1976 affidavits) suggest Stropkov ("Stopko") only as an unproved search hypothesis for Andrew.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/theresa-pendel-1928-baron-marriage-app.jpg',
          thumb: 'sources/thumbs/theresa-pendel-1928-baron-marriage-app.jpg',
          title: 'Theresa (Pendel) Sukorsky & Stephen Baron Marriage App (Names Mother Mary Flesher) — Dec. 20, 1928',
          year: 1928,
          type: 'vital',
          citation: 'Pennsylvania, Marriages, 1852–1968 — Lackawanna County Orphans’ Court Docket p. 140, No. 2640, Film 002313045 frame 489 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-1-159363-33258-81',
          notes: 'Bride lines 12–15 record mother "Mary Flesher" (deceased, Austria) alongside father "John Pender" in Theresa’s own signed Dec. 20, 1928 marriage application.',
          transcript: TR['theresa-pendel-1928-baron-marriage-app.jpg']
        },
        {
          file: 'sources/andrew-pendel-1964-pa-death-cert.jpg',
          thumb: 'sources/thumbs/andrew-pendel-1964-pa-death-cert.jpg',
          title: 'Andrew Pendel PA Death Certificate (Names Mother Mary Fletcher) — Nov. 13, 1964',
          year: 1964,
          type: 'death',
          citation: 'Pennsylvania, Death Certificates, 1906–1970 — Reading, Berks County, File No. 104080-64 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/5164/images/46628_520306900_0047-02580',
          notes: 'Field 17 explicitly records mother’s maiden name "Mary Fletcher" alongside father John Pendel (Field 18) for Theresa’s Reading brother Andrew Pendel.',
          transcript: TR['andrew-pendel-1964-pa-death-cert.jpg']
        }
      ],
      chartNotes: 'Now corroborated directly by daughter Theresa’s signed Dec. 20, 1928 marriage application ("Mary Flesher", deceased, Austria) AND collaterally by Reading brother Andrew Pendel’s 1964 PA death cert ("Mary Fletcher"); preserve both spellings separately and keep distinct from Andrew’s wife Mary (Gombar) Pendel. Collateral Reading & Throop index leads cited only (no maternal handwriting or named parents of Andrew): 1910 Reading Ward 1 Pct. 1 ED 47 name-comparison leads (T624 r1313: sh. 10B n999 Apr. 25 at 513 Pearl, dw. 212 fam. 220 Mike & Mary Nimit + sh. 11A n1000 Apr. 26 boarders John Pendel 23 single 1906 Pa steel-works polisher & George 50 married [M1] 1900 Al hat-factory sizer, both Aust Slovak — do NOT combine 1906-arrival John with 1910-arrival Andrew John on occupation alone, nor equate either with older proposed father John); Andrew John Pendel’s May 30, 1916 Reading Times lead, signed 1917 WWI & 1942 WWII draft cards ("Stopko" -> Stropkov search hypothesis only), 1920 PA Soundex P534 (M1584 r500 n687 bottom + n688 top, excluding older age-66 Andrew of Carbon Co. [packet misread as Cambria] & unrelated lower cards) corroborated by actual Jan. 12, 1920 Reading Ward 1 ED 52 sh. 12B l. 85–89 (T625 r1536 n628, 530 South Sixth: renter Andrew Pendel 31, Polisher at Steel Works [code 170 — correcting packet "laborer" misreading!], Mary 29, arrivals 1910/1912, both "al" [conflicting with 1917 declarant & 1930 Na], Austria/Slovak for self & parents, PA children Irene, Mary, Elmer [keep fractional ages open; names no parents or village]), 1930 Reading Ward 6 ED 6-19 Block 181 corrected sheet 6A stamp 236 l. 11–17 fam. 117 (T626 r2000 n1038: 225 Rose, owned $3,500 [packet misread as $2,500], Andrew 40 steel-works laborer & Mary 39, 1st marr. 20/19, Czechoslovakia Na, mother tongue "Un", arrivals 1910/1912, PA children Irene 15, Mary 14, Elmer 12, Vilma 9, Margaret 3+ — neither census names parents or Theresa), 1940 Reading negative checks at 1837 River Rd. (ED 70-77) & 919 Weiser St. (ED 70-83) now explained by Reading Ward 6 ED 70-22 sheet 14A (Apr. 17, 1940, 225 Rose St., hh 291: Andrew Pendel[l?] ~51 informant & Mary 50 Czec. Slovakia Na same house 1935, Elmer 22 [overwritten "Son" w/ F-like sex entry], & two daughters — matched by T1224 p. 10 ED 70-22 -> 1930 ED 6-19 pointer & Oct. 24, 1941 Reading Eagle pp. 1 & 20 listing Elmer A. Pendel, 225 Rose St., Fort Monmouth Signal Corps departure without proving completed service), April 1950 Reading ED 78-139 (sh. 13 referral to sh. 74 at 919 Weiser: Andrew J. 60 & Mary M. 59 Slovakia, separate from 919 McKnight ED 78-140), 1913–18 Reading birth/index returns (Martha M. Gomba M #8023, Irene A. Gumbo M #156021, candidate death Morpha Pendler Oct. 2, 1913 #102483, & 1918 P index p. 188 "Pendel, Edmund [initial unclear] / Mary Gombar / Read. / Mar. 12 / 44026 [3rd digit damaged]" — do NOT equate Edmund with Elmer without the original certificate!), 1966/1976 correction affidavits, and unverified Throop PA birth/death indexes (1907 stillborn Pendel Flisher T #54408 & 1908 Joe Pendel Flessar T #151367 [mother initial T differs from Mary, kinship unproved!]; 1908 Joseph #99103 & 1914 Jozef #120500 [no ages/parents]).',
      nextLookups: [
        'Compare Berks County naturalization declarations/petitions for 1906–10 declarant John Pendel (513 Pearl) against Andrew John Pendel (~May 1916 declaration at 1837 River plus later petition/oath resolving 1920 al vs. 1917 declarant & 1930 Na), PA 1918 birth original #44026 (3rd digit damaged; Edmund Pendel / Mary Gombar), Throop 1907–14 Pendel/Flisher/Flessar PA originals (#54408, #151367, #99103, #120500), Theresa’s 1901 Lackawanna marriage docket roll 10585 (#22493), and Slovak/Austro-Hungarian parish registers for Theresa (1883) and Andrew (1888–91) to verify Mary Flesher/Fletcher’s original European surname.'
      ],
      sources: [
        { label: 'PA Birth Index Lead (1907–08) — Throop Pendel / Flisher T (#54408) & Flessar T (#151367, Unverified, PHMC)', url: 'https://www.phmc.state.pa.us/bah/dam/rg/di/r11_089_BirthIndexes/Birth_1907/P.PDF#page=55' },
        { label: 'PA Death Index Lead (1908 & 1914) — Throop Joseph (#99103) & Jozef (#120500) Pendel (Unverified, PHMC)', url: 'https://www.phmc.state.pa.us/bah/dam/rg/di/r11_090_DeathIndexes/Death_1908/D08%20P-Q-R.pdf#page=39' },
        { label: '1910 U.S. Census Name-Comparison Lead — Reading Ward 1 ED 47 Sh. 10B (513 Pearl, Mike Nimit Household Context, T624 r1313 n999)', url: 'https://archive.org/download/13thcensus1910po1313unit/page/n999.jpg' },
        { label: '1910 U.S. Census Name-Comparison Lead — Reading Ward 1 ED 47 Sh. 11A (Boarders John Pendel 23 [1906 Pa] & George 50, Unlinked, T624 r1313 n1000)', url: 'https://archive.org/download/13thcensus1910po1313unit/page/n1000.jpg' },
        { label: 'PA Birth & Death Index Lead (1913–14) — Reading Pendel & Morpha Pendler Candidate (#8023/#102483/#156021, PHMC)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/1913-P.PDF#page=111' },
        { label: 'PA 1918 Birth Index P (PDF p. 188, Index) — Reading Collateral "Edmund Pendel / Mary Gombar" (#44026?, Identity Unresolved, PHMC)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/phmc/documents/archives/research-online/documents/1918-P.PDF#page=188' },
        { label: '1920 U.S. Census Collateral Lead — Andrew & Mary Pendel (Polisher, Steel Works, 530 S. Sixth, Reading ED 52 Sh. 12B, T625 r1536 n628)', url: 'https://archive.org/download/14thcensusofpopu1536unit/page/n628.jpg' },
        { label: '1920 PA Soundex P534 Collateral Lead (M1584 r500 n687, Bottom Card) — Andrew Pendel 31, 530 S. Sixth, Reading (Excl. Carbon Co. Top/Mid, Archive.org)', url: 'https://archive.org/download/soundex1920pa500/page/n687.jpg' },
        { label: '1920 PA Soundex P534 Collateral Lead (M1584 r500 n688, Top Cont.) — Mary 29 & Children Irene, Mary, Elmer, Reading (Archive.org)', url: 'https://archive.org/download/soundex1920pa500/page/n688.jpg' },
        { label: 'Lackawanna County Marriage Application #2640 — Daughter Theresa Naming Mother Mary Flesher (Dec. 20, 1928, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61381/images/TH-1-159363-33258-81' },
        { label: '1930 U.S. Census Collateral Lead — Andrew & Mary Pendel Household, 225 Rose St., Reading (ED 6-19 Sh. 6A, $3,500 Owned, T626 r2000 n1038)', url: 'https://archive.org/download/fifteenthcensus00reel2000/page/n1038.jpg' },
        { label: '1940 U.S. Census Collateral Lead — Andrew & Mary Pendel Household, 225 Rose St., Reading (ED 70-22 Sheet 14A, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/berks-county/ed/70-22/m-t0627-03678-00641.jpg' },
        { label: '1940 Census ED Descriptions (Berks Co. p. 10, Lead) — Reading Ward 6 ED 70-22 (1930 ED 6-19 Pointer, NARA T1224)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/ed-descriptions/pa/berks-county/m-t1224-00112-00104.jpg' },
        { label: 'Reading Eagle (Oct. 24, 1941, p. 1, Collateral Lead) — "83 Berks Soldiers Depart" Naming Elmer A. Pendel, 225 Rose St. (Google News)', url: 'https://news.google.com/newspapers?id=QqchAAAAIBAJ&sjid=6JkFAAAAIBAJ&pg=448,4458924' },
        { label: 'Reading Eagle (Oct. 24, 1941, p. 20, Collateral Context) — "Berks Soldiers" Continuation (Google News)', url: 'https://news.google.com/newspapers?id=QqchAAAAIBAJ&sjid=6JkFAAAAIBAJ&pg=448,4619573' },
        { label: '1940 Reading Negative Address Check — 1837 River Rd. (ED 70-77 Sheet 7B, Other Family, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/berks-county/ed/70-77/m-t0627-03680-00430.jpg' },
        { label: '1940 Reading Negative Address Check — 919 Weiser St. (ED 70-83 Sheet 3A, Other Family, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/berks-county/ed/70-83/m-t0627-03680-00530.jpg' },
        { label: '1950 U.S. Census Collateral Lead — Reading ED 78-139 Sheet 13 Referral for 919 Weiser St. (NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-030677/43290879-Pennsylvania-030677-0014.jpg' },
        { label: '1950 U.S. Census Collateral Lead — Andrew J. & Mary M. Pendel, 919 Weiser St., Reading (ED 78-139 Sheet 74, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-030677/43290879-Pennsylvania-030677-0031.jpg' },
        { label: 'Reading Times — Collateral Naturalization Lead: Andrew John Pendel, Reading (May 30, 1916, p. 3)', url: 'https://www.newspapers.com/image/45291947/' },
        { label: 'Collateral Lead: Andrew John Pendel Signed WWI Draft Card (Reading, June 5, 1917, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/6482/images/005271263_05144' },
        { label: 'Collateral Lead: Andrew John Pendel Signed WWII Draft Card (Apr. 27, 1942, Stopko, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/1002/images/PA-2139469-0596' },
        { label: 'Collateral Lead: Reading Ward 15 Birth Returns for Andrew & Mary Pendel (1913–15, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_302022005604_0345-02992' },
        { label: 'Collateral Lead: 1966 Correction Affidavit — Mary Elizabeth (Pendel) Simchak (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_1360_00353' },
        { label: 'Collateral Lead: 1976 Correction Affidavit — Irene Anna (Pendel) Dvorchak (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/60484/images/60484_78164b65_0397_00050' },
        { label: 'Pennsylvania Death Cert 104080-64 — Andrew Pendel (Nov. 13, 1964, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/5164/images/46628_520306900_0047-02580' },
        { label: 'Reading Eagle — Mrs. Andrew (Mary Gombar) Pendel Notice (July 26, 1954, p. 22)', url: 'https://news.google.com/newspapers?id=PbleAAAAIBAJ&sjid=t2QNAAAAIBAJ&pg=448,2896972' },
        { label: 'Reading Eagle — A. J. Pendel Obituary (Nov. 14, 1964, p. 13)', url: 'https://news.google.com/newspapers?id=tFlWAAAAIBAJ&sjid=XkMNAAAAIBAJ&pg=1088,7120088' }
      ]
    },

    // --- Gen 5 (Pink: Wormell, Lawley/Kelly, Dalton/Noble, Bradbury/Beasley, Pratt/Lawrence) ---
    {
      id: 'charles-wormell',
      chartNotes: 'Named as "Charles" alongside wife "Anna" on son William Womell [Wormell]’s Aug. 22, 1867 Boston marriage return (#2193; son born Prussia); William’s 1908 Brockton death lists both parents Unknown. Lookup leads (cited only): faint ditto marks on #2193 below crossed #2192 suggest Rev. Samuel Foster Upham (First M.E. Church, Hanover St., Boston — 1867 Directory p. 682 settled 1866; 1869 Wesleyan Alumni Records #546 station 1867–69; neither names Charles/Anna or implies a Prussian denomination); three Boston City Registrar office leads — Winsor, Memorial History of Boston Vol. I pp. xxi–xxii (27 marriage vols. 1651–1879 & separate 35 intention vols. 1707–1879), 1867 Boston City Docs Health p. 81 (City Registrar Nicholas A. Apollonio recording marriages & issuing intention certificates), and 1892 Whitmore Explanatory Note leaf n8 (distinct marriage vs. intention numbering — later practice, warning NOT to assume #2193 equals the intention number; none names Charles/Anna) — guide checking the separate pre-Aug. 22, 1867 intention volume; Boston City Archives Voter Registration Guide (Coll. 4700.001, naturalized indexes I-1/I-2 1878 & Ward 1 Prec. 7 register III-7 1896–97 for 288 Princeton per 1896 street list) offers the best next check for a Prussian birthplace more specific than Prussia.',
      name: 'Charles Wormell',
      nicknames: ['Charles Womell'],
      dates: 'fl. 1839',
      birthPlace: 'Prussia, Germany',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Prussian-born father of Boston mariner William Charles Wormell (named on 1867 Boston marriage)',
      summary: 'Named alongside his wife Anna as the parents of Prussian-born Boston mariner William Charles Wormell (b. Feb. 12, 1839) on William’s August 22, 1867 Boston, Massachusetts marriage register (#2193, surname entered "Womell"). Both parents are listed as "Unknown" on William’s 1908 Brockton death certificate.',
      tidbits: [
        {
          title: 'Verified on Aug. 22, 1867 Boston Marriage Return (#2193)',
          text: 'Boston marriage register entry #2193 establishes Charles and Anna as parents of Prussia-born mariner William Wormell ("Womell"), linked by given names only without a Prussian locality.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/wormell-lawley-1867-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormell-lawley-1867-ma-marriage.jpg',
          title: 'William Womell [Wormell] & Elizabeth Lawley — Aug. 22, 1867 Boston Marriage (#2193)',
          year: 1867,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — City of Boston, 1867, Entry No. 2193 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122',
          notes: 'Primary Boston marriage return naming groom William Womell’s parents as "Charles & Anna" (Prussia).',
          transcript: TR['wormell-lawley-1867-ma-marriage.jpg']
        }
      ],
      nextLookups: [
        'Compare Boston marriage #2193 against Boston’s separate pre-Aug. 22, 1867 marriage intention volume by date/name (rather than assuming #2193 matches the intention number, per Winsor & Whitmore) and local original return (testing faint ditto marks for Rev. Samuel F. Upham, First M.E. Church, Hanover St.), and inspect Boston City Archives Coll. 4700.001 voter registers (I-1/I-2 1878 & III-7 Ward 1 Prec. 7 1896–97) plus Feb. 1856 passenger arrivals for parents’ surnames or a specific Prussian locality.'
      ],
      sources: [
        { label: 'Massachusetts Marriage Register — William Womell & Elizabeth Lawley (Boston, Aug. 22, 1867, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122' },
        { label: 'Boston City Registrar Office Lead (1867, City Docs Health p. 81) — Nicholas A. Apollonio Marriage & Intention Duties (Archive.org)', url: 'https://archive.org/download/bub_gb_urLQbYIDC40C/page/n144.jpg' },
        { label: 'Winsor, Memorial History of Boston Vol. I (1880, pp. xxi–xxii, Office Lead) — Separate Marriage (27 Vols.) & Intention (35 Vols.) Series Through 1879 (Archive.org)', url: 'https://archive.org/download/memorialhistoryo01wins_0/memorialhistoryo01wins_0.pdf#page=49' },
        { label: 'Boston City Registrar Explanatory Note Lead (1892, Whitmore leaf n8) — Distinct Marriage vs. Intention Numbering (Archive.org)', url: 'https://archive.org/download/indextomarriagei1892bost/page/n8.jpg' },
        { label: 'Boston Directory Lead (1867, p. 682) — Possible Officiant Rev. Saml. F. Upham, First M.E. Church, Hanover St. (Archive.org)', url: 'https://archive.org/download/bd-1867/page/n673.jpg' },
        { label: 'Wesleyan University Alumni Records (1869, p. 165, #546) — Rev. Samuel Foster Upham, Hanover St. 1867–69 (Archive.org)', url: 'https://archive.org/download/alumnirecords18300wesl/alumnirecords18300wesl.pdf#page=167' },
        { label: 'Boston Election Commissioners Street List (1896, pp. 35, 82, 88) — Ward 1 Prec. 7 for Son William’s 288 Princeton (Archive.org)', url: 'https://archive.org/download/bostonsstreetssq1896bost/bostonsstreetssq1896bost.pdf#page=112' },
        { label: 'Boston City Archives Voter Registration Guide (pp. 2–4) — Coll. 4700.001 Indexes I-1/I-2 & III-7 (boston.gov)', url: 'https://www.boston.gov/sites/default/files/imce-uploads/2017-07/guide_to_the_voter_registration_records.pdf#page=2' }
      ]
    },
    {
      id: 'anna-wormell',
      chartNotes: 'Named as "Anna" alongside husband "Charles" on son William Womell [Wormell]’s Aug. 22, 1867 Boston marriage return (#2193); maiden surname and Prussian town remain open. Lookup leads (cited only): faint ditto marks on #2193 below crossed #2192 suggest Rev. Samuel Foster Upham (First M.E. Church, Hanover St., Boston — 1867 Directory p. 682; 1869 Wesleyan Alumni Records #546; neither names Charles/Anna or establishes a Prussian denomination); three Boston City Registrar office leads — Winsor, Memorial History of Boston Vol. I pp. xxi–xxii (27 marriage vols. 1651–1879 & separate 35 intention vols. 1707–1879), 1867 Boston City Docs Health p. 81 (City Registrar Nicholas A. Apollonio recording marriages & issuing intention certificates), and 1892 Whitmore Explanatory Note leaf n8 (distinct marriage vs. intention numbering — warning NOT to assume #2193 equals the intention number; none names Charles/Anna) — guide checking the separate pre-Aug. 22, 1867 intention volume; Boston City Archives Voter Registration Guide (Coll. 4700.001, I-1/I-2 1878 & III-7 Ward 1 Prec. 7 1896–97 for 288 Princeton per 1896 street list) provides the targeted archival lookup for a specific Prussian locality.',
      name: 'Anna (Wormell)',
      dates: 'fl. 1839',
      birthPlace: 'Prussia, Germany',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Prussian-born mother of Boston mariner William Charles Wormell (named on 1867 Boston marriage)',
      summary: 'Named as "Anna" alongside husband Charles on son William Charles Wormell’s August 22, 1867 Boston marriage register (#2193). Her maiden surname and Prussian hometown remain open (William’s 1908 Brockton death certificate lists both parents as "Unknown").',
      tidbits: [],
      documents: [
        {
          file: 'sources/wormell-lawley-1867-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormell-lawley-1867-ma-marriage.jpg',
          title: 'William Womell [Wormell] & Elizabeth Lawley — Aug. 22, 1867 Boston Marriage (#2193)',
          year: 1867,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — City of Boston, 1867, Entry No. 2193 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122',
          notes: 'Primary Boston marriage return naming groom William Womell’s parents as "Charles & Anna" (Prussia).',
          transcript: TR['wormell-lawley-1867-ma-marriage.jpg']
        }
      ],
      nextLookups: [
        'Compare Boston marriage #2193 against Boston’s separate pre-Aug. 22, 1867 marriage intention volume by date/name (rather than assuming #2193 matches the intention number, per Winsor & Whitmore) and local original return (testing faint ditto marks for Rev. Samuel F. Upham, First M.E. Church, Hanover St.), and inspect Boston City Archives Coll. 4700.001 voter registers (I-1/I-2 1878 & III-7 1896–97) for Anna’s maiden surname or a specific Prussian locality before searching Prussian parish registers.'
      ],
      sources: [
        { label: 'Massachusetts Marriage Register — William Womell & Elizabeth Lawley (Boston, Aug. 22, 1867, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122' },
        { label: 'Boston City Registrar Office Lead (1867, City Docs Health p. 81) — Nicholas A. Apollonio Marriage & Intention Duties (Archive.org)', url: 'https://archive.org/download/bub_gb_urLQbYIDC40C/page/n144.jpg' },
        { label: 'Winsor, Memorial History of Boston Vol. I (1880, pp. xxi–xxii, Office Lead) — Separate Marriage (27 Vols.) & Intention (35 Vols.) Series Through 1879 (Archive.org)', url: 'https://archive.org/download/memorialhistoryo01wins_0/memorialhistoryo01wins_0.pdf#page=49' },
        { label: 'Boston City Registrar Explanatory Note Lead (1892, Whitmore leaf n8) — Distinct Marriage vs. Intention Numbering (Archive.org)', url: 'https://archive.org/download/indextomarriagei1892bost/page/n8.jpg' },
        { label: 'Boston Directory Lead (1867, p. 682) — Possible Officiant Rev. Saml. F. Upham, First M.E. Church, Hanover St. (Archive.org)', url: 'https://archive.org/download/bd-1867/page/n673.jpg' },
        { label: 'Wesleyan University Alumni Records (1869, p. 165, #546) — Rev. Samuel Foster Upham, Hanover St. 1867–69 (Archive.org)', url: 'https://archive.org/download/alumnirecords18300wesl/alumnirecords18300wesl.pdf#page=167' },
        { label: 'Boston Election Commissioners Street List (1896, pp. 35, 82, 88) — Ward 1 Prec. 7 for Son William’s 288 Princeton (Archive.org)', url: 'https://archive.org/download/bostonsstreetssq1896bost/bostonsstreetssq1896bost.pdf#page=112' },
        { label: 'Boston City Archives Voter Registration Guide (pp. 2–4) — Coll. 4700.001 Indexes I-1/I-2 & III-7 (boston.gov)', url: 'https://www.boston.gov/sites/default/files/imce-uploads/2017-07/guide_to_the_voter_registration_records.pdf#page=2' }
      ]
    },
    {
      id: 'james-lawley',
      nextLookups: [
        "Obtain Cape Breton parish baptisms for Elizabeth Lawley (1841–48), Thomas (b. Nov. 9, 1856 — testing 1935 death informant error naming father George vs. 1871 household), and the original Lawley–Kelly marriage entry (start with Sydney St. George’s MB 16 & MB 19 and Trinity Anglican Sydney Mines from 1840), plus check Dec. 1866 North Sydney marriage & 1864–67 baptisms for son Richard’s Boutilier children, Dominion Coal Co. personnel / 1941 electoral rolls & original Knox United Church register (testing the 1941 South St. James R. Lawley signature vs. 1903 marriage ID=110967), Sydney Customs Controller T. S. Brown’s Nov. 16–24, 1855 casualty correspondence & original Nov. 23 Cape Breton News, Porto March 12–15, 1855 customs arrivals, Cape Breton Registry of Deeds index films 20657/20658 for the 92-acre dower release, and Beaton Institute MG 14.45 Archibald ledgers.",
        "Check St. Anne Limehouse, Middlesex baptisms (~1811 & ~1823) and Mystic Seaport Coll. 279 Box 2 Folder 1 (1880 business correspondence) to test whether George Lawley’s father Richard Lawley of Limehouse was also James’s father."
      ],
      chartNotes: 'Verified across twelve primary scans: May 13, 1842 St. John’s Public Ledger notice by LAWLEY & MOFFAT, Ship-Builders of North Sydney (separate June 1 Times printing reads LAWLEY & MOFFATT; corroborated by five cited LAC C-1530 Sydney ship registries — Lawley & Moffatt builds Jane Isabella [Nov. 2, 1842 f.45], Cremona [Dec. 19, 1842 f.48], & Niger [Aug. 17, 1843 f.65], first solo James Lawley build Alert [Dec. 16, 1843 f.70], and brigantine Isabella Lawley [Dec. 11, 1854 f.93, ON 35866, 125 tons, James Lawley builder/master/64-64 owner, cancelled "Vessel lost at Sydney in 1855" — correcting 1983 NSHR 3(2) pp. 15–16 "1853 build / 1854 loss"]), THREE 1855 St. John’s newspapers tracking Isabella Lawley — Jan. 10, 1855 Courier p. 3 ("brigantine Isabella Lawly, Lawly master, about 125 tons N.M., freight or charter to West Indies or elsewhere, apply G. F. Bown"; repeated beside Feb. 1 Lisbon loading in Feb. 3 Courier, cited only), Feb. 16, 1855 Public Ledger p. 2 ("Cleared Feb. 15: Fairy, Ferris, Porto; Isabella Lawley, Lawley, Porto, L. O’Brien & Co." — corroborated by cited Apr. 17 Morning Post p. 2 Willmer Mar. 13 Oporto arrival report listing Fairy & Isabelle Lawly [no master named; do not infer Lisbon call]), and Dec. 19, 1855 Times and General Commercial Gazette p. 2 col. 1 (Sydney Nov. 24 dateline crediting Customs Controller T. S. Brown via News: Isabella Lawley, Lawley master, from Halifax, parted chains in Nov. 16–17 gale, "missed stays, and drove ashore" between South Bar & Low Point, bilged and became a total wreck with flour/dry goods salvaged damaged; shares text with Dec. 15 Courier reprint of Nov. 23 Cape Breton News — count as single reported account; no given name, official no., or captain’s statement), 1861 Cape Breton District 4 Abstract 9 agricultural/boat returns (LAC M-875 images 256–257 & district summaries 238–239, cited only — row 36 matched to James Lawley’s personal abstract: 10 cultivated upland acres, 5 tons hay, 60 bu. oats, 150 bu. potatoes, and 4 boats built in 1860 out of 10 in the entire district; no names on agricultural leaf), 1867 Boston marriage of Elizabeth Lawley (parents James & Isabella), 1871 Sydney Mines census Schedule 1 (boat-builder, 59, England; preceded on p. 55 by Thomas Andrews & p. 56 by Henry Kelly, matching 1881 pp. 7–8) AND companion Schedule 8 Return of Shipping & Fisheries (LAC 4396282_00687, p. 11 row 12 ref. 56/18 — cols. 3–33 all dashed, reporting zero owned vessel shares/tonnage in 1871 and separating James from row 17 ref. 58/1’s 64 sailing shares / 40 tons; does not preclude earlier vessel ownership or boatbuilding for others), A. F. Church’s Cape Breton County map (1864/1884: J. Lawley beside H. Kelly & Thos. Andrews near Pottle Lake), 1880 marriage & 1928 death of son George Lawley (parents James Lawley & Isabella Kelly), Sept. 22, 1885 St. John’s Evening Mercury (brother of Puritan builder George Lawley), and June 26, 1897 Halifax Herald obituary. Collateral Lawley descendant/cousin leads (cited only — keep generations distinct; none supplies a new maiden name, letter, or signature for James & Isabella!): (1) Son Richard Lawley at Glace Bay (1867–72): Aug. 28, 1867 birth of John N. Lawley (ID=10142, carpenter Richard & Mary J. Boutilier, m. 26 Dec 1866 North Sydney — later than 1864 DOB on James Richard’s 1949 death; verify against parish register without inferring parentage), Sept. 19 & 22, 1867 Glace Bay deaths #230–231 of Mary Jane (24, father Nicholas Boutilier) & infant John N. (ID=4921/4922, informant Nicholas Boutilier; 15/365 & North Sydney conflict with Aug. 28 Glace Bay), plus births by second wife Flora McPherson — Isabella (June 9, 1870 ID=11558; name alone does not identify grandmother) & Emeline (Jan. 8, 1872 ID=12348; Richard C. Lawley, butcher); (2) Glace Bay South Street James R. / James Richard Lawley & Agnes McMullin cluster (testing Aug. 30, 1941 cousin affidavit ID=183996 & 1949 death ID=358194 — still does NOT settle the 1941 signature; keep 1903 marriage ID=110967 [father David, mother "Jany"?] open!): 1907–08 McAlpine Nova Scotia Directory Glace Bay p. 1369 ("J. R. Lawley, livery stable, Brookside, h South" — no house number or full given name; do not merge with North Sydney James b. 1900), 1913 Willard George Huestis birth (ID=285710, father J. R. b. Glace Bay), June 24, 1915 Isabel June birth (ID=286168 — catalog wrongly says 1913; father Jas b. North Sydney), June 12, 1928 mother’s affidavit signed twice "Mrs. J. R. Lawley" for LeRoi b. 1904 (ID=165554), Oct. 1, 1930 marriage of Jeanette Florence to Sheldon S. Carson (ID=204107), Nov. 4, 1939 death of Agnes Lawley at 142/147 South St. (ID=300891, informant daughter Mrs. Sheldon Carson, father John K. McMullin conflicting with David in 1903), Jan. 28, 1943 Sydney marriage #11830 of Willard to Lenora F. MacLeod (ID=260638, age 28 vs. 30 from 1913, 142 South St.), Feb. 27, 1962 Knox United Church letter by Rev. Arthur F. Whiston & companion Feb. 16, 1962 Montreal sworn application (Image a) by John Frederick Douglas Lawley naming "James Richard Lawley" (livery stable owner) & Agnes McMullin (ID=197253), & July 9, 1966 Willard death (ID=463104); (3) John W. Lawley & Sarah McLean / Catherine [Hughena] Ross collateral cluster (keep North Sydney James Ross Lawley [b. June 4, 1900, 1 Manning St., d. 1970 ID=492260; wife Mary Bradbury d. 1960 ID=423213] STRICTLY SEPARATE from Glace Bay & too young for the 1941 affiant!): 1907–08 McAlpine Nova Scotia Directory North Sydney p. 1314 ("Lawley George, farmer, h Musgrave road"; "Lawley John, carpenter, h 17 Margaret"; plus visually noted "Lawley Miss Bell, clerk J W Ingraham" immediately above — no kinship stated; compare street names in 1928 #229 & 1932 #1581 deaths), Dec. 20, 1906 Black Brook marriage of Annie Elsie Lawley to Angus McLean (ID=120466; witness Annie Lawley not assumed bride’s hand; compare 1918 ID=223653 & 1944 cousin Thomas A. Lawley affidavit ID=190162), Hugh John death (1935 ID=276478, informant brother Wilfred R.), & Wilfred Ross death (1973 ID=507220; Catherine vs. Hughena Ross unresolved); (4) George Lawley’s family: Feb. 18, 1924 death of unnamed Mrs. George Lawley (ID=178377, b. Oct. 25, 1847, father surname McDonald, informant daughter Margaret), Thomas Avard’s 1920 marriage (ID=168679) & 1962 death (ID=437814), Margaret Moore Lawley’s 1969 death (ID=480097), plus July 26, 1935 North Sydney death of single carriage builder Thomas Lawley (ID=276644, b. Nov. 9, 1856 — nephew Thomas A. gave father "George", likely generational informant error); (5) Sept. 12, 1838 Mystic Seaport Coll. 279 indenture (George Lawley, son of Richard of Limehouse — NOT assigned as James’s father); Church map subscriber John B. Jackson & 1944 Annie Jackson affidavit (ID=188852).',
      name: 'James Lawley',
      dates: '1811 – June 18, 1897',
      birthYear: 1811,
      deathYear: 1897,
      birthPlace: 'London, England',
      deathPlace: 'North Sydney, Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'London-born North Sydney shipbuilder & brother of East Boston’s George Lawley (builders of America’s Cup winner Puritan)',
      summary: 'Born in London, England in 1811 and emigrated to Canada in 1832, settling in North Sydney, Cape Breton for nearly half a century. Enumerated as an English-born Presbyterian boat-builder with wife Isabella and children across the 1861, 1871 (with industrial boatbuilding schedule), 1881, and 1891 Cape Breton censuses, and named with Isabella Kelly on son George Lawley’s 1928 death registration. His June 26, 1897 Halifax Herald obituary verifies his death on Friday, June 18, 1897 at age 86 and confirms brotherhood to East Boston yacht-builder George Lawley (George Lawley & Son, builders of America’s Cup winner Puritan).',
      tidbits: [
        {
          title: '1842–1860 North Sydney Shipbuilding: Lawley & Moffat Notice, Sydney Registries, 1855 Porto Voyage, Nov. 17 Wreck & 1860 Boat Count',
          text: 'Contemporary St. John’s advertisements (Public Ledger May 13, 1842: "LAWLEY & MOFFAT, Ship-Builders, North Sydney, C.B., April 20, 1842"; June 1, 1842 Times second typesetting "LAWLEY & MOFFATT") offer two ice-grade 70-ft-keel vessels building at the Bar and North Sydney through Messrs. Archibald & Co. (no individual author or vessels named). Five original Library and Archives Canada Sydney shipping register entries (RG 12, Reel C-1530, cited only) trace the yard directly: Lawley & Moffatt builder certificates for Jane Isabella (Nov. 2, 1842 f. 45 img 138, master Charles Musgrave, owner T. D. Archibald), Cremona (Dec. 19, 1842 f. 48 img 141), and Niger (Aug. 17, 1843 f. 65 img 158); James Lawley’s first solo builder certificate for Alert (Dec. 16, 1843 f. 70 img 163, master Charles Musgrave); and brigantine Isabella Lawley (Dec. 11, 1854 f. 93 img 382, ON 35866, 125 tons — James Lawley as builder, master, and 64/64 owner, cancelled "Vessel lost at Sydney in 1855," directly correcting 1983 NSHR 3(2) pp. 15–16). St. John’s press tracks Isabella Lawley’s 1855 transatlantic run and November loss: on Jan. 10, 1855 The Courier (p. 3, scanned) offered "The new and fast-sailing brigantine Isabella Lawly, LAWLY, Master; Burthen about 125 Tons, N.M." for freight or charter via G. F. Bown (repeated beside a Feb. 1 Lisbon loading notice on Feb. 3), on Feb. 16 The Public Ledger (p. 2, scanned) reported her Feb. 15 clearance for Porto via L. O’Brien & Co. paired with Fairy, on Apr. 17 The Morning Post (p. 2, cited) reported Fairy and "Isabelle Lawly" arriving at Oporto Mar. 13 (no master named), and on Dec. 19 The Times and General Commercial Gazette (p. 2 col. 1, scanned; Sydney Nov. 24 dateline crediting Customs Controller T. S. Brown via Cape Breton News — single shared account with the Dec. 15 Courier) reported that Isabella Lawley ("Lawley, from Halifax") parted her chains in the Nov. 16–17 gale, "missed stays, and drove ashore" between South Bar and Low Point, bilging as a total wreck with flour and dry goods saved damaged (matching LAC C-1530 f. 93’s cancellation; no given name or captain’s statement). Later, the 1861 Cape Breton District 4 Abstract 9 agricultural/boat returns (LAC M-875 images 256–257 & summaries 238–239, matched by row 36 to James Lawley’s personal abstract; cited only) record 10 cultivated upland acres, 5 tons hay, 60 bu. oats, 150 bu. potatoes, and 4 boats built in 1860 (out of 10 in the entire district; pre-dating his 8-boat 1871 industrial return).',
          confidence: 'verified'
        },
        {
          title: '1871 Sydney Mines Census (Schedules 1, 6 & 8) & Son George’s 1880 Marriage / 1928 Death',
          text: 'The 1871 Sydney Mines census enumerates James (59, England, Boat-Builder), Isabella (56, NS), and five children (George H. 25, John 22, Lydia E. 20, Isabella E. 18, Thomas A. 14) on Schedule 1 (pp. 56–57), records his boatbuilding establishment on Schedule 6, and enters Schedule 1 reference 56/18 on Schedule 8 (Return of Shipping and Fisheries, p. 11 row 12, LAC 4396282_00687) with dashes across all 31 shipping/fisheries columns — showing zero reported vessel shares or fishing output in 1871 and cleanly separating James from row 17 (58/1, 64 sailing shares / 40 tons) without precluding earlier vessel ownership or boatbuilding for others. Son George Lawley’s 1880 marriage (age 33 vs. 1845 DOB on his 1928 death) and 1928 North Sydney death registration (informant brother Tom Lawley) directly document parents James Lawley (England) and Isabella Kelly (Nova Scotia); collateral marriages/deaths also document sons Richard (1868) and John (1894/1932) and daughter Isabella Eunice (1873).',
          confidence: 'verified'
        },
        {
          title: 'June 26, 1897 Halifax Herald Obituary: Brother of America’s Cup Yacht Builder George Lawley',
          text: 'Reprinting the North Sydney Herald, the June 26, 1897 Halifax Herald confirms James Lawley died Friday, June 18, 1897 at age 86 (correcting Nov. 9, 1897), born London 1811, emigrated 1832, North Sydney boatbuilder & Presbyterian elder, and brother of George Lawley of East Boston (George Lawley & Son, builders of Puritan) — corroborating great-grandson Fred Wormelle Jr.’s 1999 obituary.',
          confidence: 'verified'
        },
        {
          title: '1885 Evening Mercury, Pottle Lake Map & Collateral Leads (Limehouse & Jackson)',
          text: 'Twelve years before his obituary, the Sept. 22, 1885 St. John’s Evening Mercury (p. 3) identified Boston yacht builder George Lawley (builder of Puritan) as "a brother of James Lawley, of North Sydney, C.B." — noting George lived in North Sydney three or four years after coming from England and visited his brother about four years earlier (~1881; both claims describe George, not James’s migration date, and do not prove shared parentage). A collateral Sept. 12, 1838 apprenticeship indenture at Mystic Seaport (Coll. 279, Box 1 Folder 1, cited only) names George Lawley (1823–1915, distinct from son George F. and James’s son George H.) as son of boat builder Richard Lawley of Limehouse, Middlesex (signed George Lawley & R Lawley) — a London parish lead to test, NOT assigned to James. Locally, A. F. Church’s Cape Breton County map (1864 entry / 1884 pub., Rumsey 16658.000) shows "J. Lawley" beside "H. Kelly" and "Thos. Andrews" near Pottle Lake — matching the exact neighbor order on the preceding 1871 Sydney Mines (pp. 55–57) and 1881 North Sydney (pp. 7–8) census frames (initial J. cannot exclude son John, and proximity proves neither land title nor Kelly kinship). Collateral Upper North Sydney leads (cited only) list "John B. Jackson, carriage builder" at Jacksonville on the Church map (matching daughter Isabella Eunice Lawley’s 1873 marriage; explicitly separate from North Sydney tailor Daniel Lawler) and aunt Annie Jackson’s May 19, 1944 sworn family-Bible affidavit for Mary Emeline Jackson (b. Oct. 2, 1879, NS Archives ID=188852; original Bible unknown, neither James nor Isabella Kelly named).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/james-lawley-1842-public-ledger-vessels.jpg',
          thumb: 'sources/thumbs/james-lawley-1842-public-ledger-vessels.jpg',
          title: 'Lawley & Moffat (North Sydney Ship-Builders) — May 13, 1842 Public Ledger Notice',
          year: 1842,
          type: 'newspaper',
          citation: 'The Public Ledger and Newfoundland General Advertiser (St. John’s), May 13, 1842, image 3, col. 4 (MUN DAI)',
          sourceUrl: 'https://dai.mun.ca/pdfs/publicledger/PublicLedger18420513.pdf#page=3',
          notes: 'April 20, 1842 commercial offer by LAWLEY & MOFFAT of North Sydney (through Archibald & Co.) for two ice vessels building at the Bar & North Sydney (corroborated by LAC C-1530 1842–43 registries).',
          transcript: TR['james-lawley-1842-public-ledger-vessels.jpg']
        },
        {
          file: 'sources/james-lawley-1855-courier-charter.jpg',
          thumb: 'sources/thumbs/james-lawley-1855-courier-charter.jpg',
          title: 'Brigantine "Isabella Lawly, LAWLY, Master" Charter Offer — Jan. 10, 1855 St. John’s Courier',
          year: 1855,
          type: 'newspaper',
          citation: 'The Courier (St. John’s, Newfoundland), Vol. 10, No. 3, January 10, 1855, image 3, col. 3 (MUN DAI)',
          sourceUrl: 'https://dai.mun.ca/pdfs/morncourier/Courier18550110.pdf#page=3',
          notes: 'Woodcut vessel advertisement offering the new 125-ton brigantine Isabella Lawly ("LAWLY, Master") for freight or charter via G. F. Bown (matches Dec. 11, 1854 Sydney registry f. 93; no given name or proved West Indies voyage).',
          transcript: TR['james-lawley-1855-courier-charter.jpg']
        },
        {
          file: 'sources/james-lawley-1855-public-ledger-porto.jpg',
          thumb: 'sources/thumbs/james-lawley-1855-public-ledger-porto.jpg',
          title: 'St. John’s Clearance for Porto: "Isabella Lawley, Lawley" — Feb. 16, 1855 Public Ledger',
          year: 1855,
          type: 'newspaper',
          citation: 'The Public Ledger (St. John’s, Newfoundland), Friday, February 16, 1855, image 2, col. 2 (MUN DAI)',
          sourceUrl: 'https://dai.mun.ca/pdfs/publicledger/PublicLedger18550216.pdf#page=2',
          notes: 'Shipping intelligence recording Feb. 15 clearance of Fairy and Isabella Lawley ("Lawley, Porto—L. O’Brien & Co."), corroborated by Apr. 17 Morning Post Oporto arrival listing both ships.',
          transcript: TR['james-lawley-1855-public-ledger-porto.jpg']
        },
        {
          file: 'sources/james-lawley-1855-times-wreck.jpg',
          thumb: 'sources/thumbs/james-lawley-1855-times-wreck.jpg',
          title: 'Total Wreck of "Isabella Lawley, Lawley" in Sydney Gale — Dec. 19, 1855 St. John’s Times',
          year: 1855,
          type: 'newspaper',
          citation: 'The Times and General Commercial Gazette (St. John’s, Newfoundland), Vol. XXIII, No. 100, Wednesday, December 19, 1855, image 2, col. 1 (MUN DAI)',
          sourceUrl: 'https://dai.mun.ca/PDFs/timesgeneral/TimesAndGeneralCommercialGazette18551219.pdf#page=2',
          notes: 'Sydney Nov. 24 gale report (credited to Customs Controller T. S. Brown via Cape Breton News; shared text with Dec. 15 Courier — single account) describing Isabella Lawley parting chains Nov. 17, missing stays, driving ashore between South Bar & Low Point, and bilging as a total wreck (matches LAC C-1530 f. 93 cancellation; no first name or captain’s statement).',
          transcript: TR['james-lawley-1855-times-wreck.jpg']
        },
        {
          file: 'sources/wormell-lawley-1867-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormell-lawley-1867-ma-marriage.jpg',
          title: 'William Womell [Wormell] & Elizabeth Lawley — Aug. 22, 1867 Boston Marriage (#2193)',
          year: 1867,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — City of Boston, 1867, Entry No. 2193 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122',
          notes: 'Names James & Isabella as parents of Sydney, C.B.–born bride Elizabeth Lawley.',
          transcript: TR['wormell-lawley-1867-ma-marriage.jpg']
        },
        {
          file: 'sources/james-lawley-1871-ns-census.jpg',
          thumb: 'sources/thumbs/james-lawley-1871-ns-census.jpg',
          title: 'James & Isabella Lawley Household (Boat-Builder) — 1871 Canada Census (Sydney Mines, NS)',
          year: 1871,
          type: 'census',
          citation: '1871 Census of Canada, Nova Scotia, Cape Breton (205), Sydney Mines Div. 2, pp. 56–57 (LAC)',
          sourceUrl: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00634.jpg',
          notes: 'Enumerates James Lawley (59, England, Boat-Builder), Isabella (56, NS), and five children next door to ship-carpenter Henry Kelly.',
          transcript: TR['james-lawley-1871-ns-census.jpg']
        },
        {
          file: 'sources/james-lawley-1871-shipping-fisheries.jpg',
          thumb: 'sources/thumbs/james-lawley-1871-shipping-fisheries.jpg',
          title: 'James Lawley Household Ref. 56/18 (Zero Shares Reported) — 1871 Schedule 8 Shipping & Fisheries Return',
          year: 1871,
          type: 'census',
          citation: '1871 Census of Canada, Nova Scotia, Cape Breton (205), Sydney Mines Div. 2, Schedule No. 8, lower p. 11, Row 12 (LAC 4396282_00687)',
          sourceUrl: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00687.jpg',
          notes: 'Direct enumerator cross-reference (56/18 -> Schedule 1 James Lawley) carrying dashes across columns 3–33 (zero reported vessel shares/tonnage in 1871; separates James from row 17 ref. 58/1’s 64 shares / 40 tons; unsigned by householder).',
          transcript: TR['james-lawley-1871-shipping-fisheries.jpg']
        },
        {
          file: 'sources/george-lawley-1880-ns-marriage.jpg',
          thumb: 'sources/thumbs/george-lawley-1880-ns-marriage.jpg',
          title: 'George Lawley & Mary A. MacDonald (Parents James & Isabella) — Aug. 5, 1880 Inverness Co., NS Marriage',
          year: 1880,
          type: 'marriage',
          citation: 'Nova Scotia Historical Vital Statistics — Inverness County Marriages, Book 1825, p. 100, Entry 35 (Nova Scotia Archives)',
          sourceUrl: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=56224',
          notes: 'Names groom George Lawley’s parents as James (Carpenter) & Isabella Lawley of North Sydney (note age 33 vs. June 1, 1845 birth on 1928 death).',
          transcript: TR['george-lawley-1880-ns-marriage.jpg']
        },
        {
          file: 'sources/james-lawley-1884-church-map.jpg',
          thumb: 'sources/thumbs/james-lawley-1884-church-map.jpg',
          title: 'A. F. Church Cape Breton Map (J. Lawley, H. Kelly & Thos. Andrews near Pottle Lake) — 1864/1884',
          year: 1884,
          type: 'vital',
          citation: 'A. F. Church, Topographical Township Map of Cape Breton County, NS (Entry Mar. 24, 1864 / Pub. 1884, David Rumsey 16658.000)',
          sourceUrl: 'https://www.davidrumsey.com/luna/servlet/iiif/RUMSEY~8~1~374821~90141223/15950,10050,2200,1600/full/0/default.jpg',
          notes: 'Regional map showing "J. Lawley" beneath NORTH SYDNEY beside "H. Kelly" & "Thos. Andrews" near Pottle Lake (matches 1871/1881 census order; initial J. cannot exclude John; no title or kinship proved).',
          transcript: TR['james-lawley-1884-church-map.jpg']
        },
        {
          file: 'sources/james-lawley-1885-evening-mercury.jpg',
          thumb: 'sources/thumbs/james-lawley-1885-evening-mercury.jpg',
          title: 'Puritan Yacht Builder George Lawley Named Brother of James Lawley — Sept. 22, 1885 Evening Mercury',
          year: 1885,
          type: 'newspaper',
          citation: 'The Evening Mercury (St. John’s, Newfoundland), Tuesday, September 22, 1885, image 3, Col. 1 (MUN DAI)',
          sourceUrl: 'https://dai.mun.ca/pdfs/eveherald/EveningMercury18850922.pdf#page=3',
          notes: 'Contemporary report identifying Puritan builder George Lawley of Boston as brother of James Lawley of North Sydney (3–4 yr stay & ~1881 visit refer to George; no proof of shared parentage).',
          transcript: TR['james-lawley-1885-evening-mercury.jpg']
        },
        {
          file: 'sources/james-lawley-1897-halifax-obit.jpg',
          thumb: 'sources/thumbs/james-lawley-1897-halifax-obit.jpg',
          title: 'James Lawley Obituary (Brother of George Lawley, Builder of Puritan) — June 26, 1897 Halifax Herald',
          year: 1897,
          type: 'newspaper',
          citation: 'The Halifax Herald (Halifax, NS), Saturday, June 26, 1897, p. 1 (reprinting North Sydney Herald, Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/774527390/',
          notes: 'Corrects death date to Friday, June 18, 1897 (age 86), confirms 1811 London birth, 1832 emigration, North Sydney boatbuilding business, Presbyterian eldership, 4 sons & 3 daughters, and brotherhood to East Boston yacht-builder George Lawley.',
          transcript: TR['james-lawley-1897-halifax-obit.jpg']
        },
        {
          file: 'sources/george-lawley-1928-ns-death.jpg',
          thumb: 'sources/thumbs/george-lawley-1928-ns-death.jpg',
          title: 'George Lawley North Sydney Death (Parents James Lawley & Isabella Kelly) — June 22, 1928',
          year: 1928,
          type: 'death',
          citation: 'Nova Scotia Historical Vital Statistics — Cape Breton Deaths, File 118, No. 229 (Nova Scotia Archives)',
          sourceUrl: 'https://archives.novascotia.ca/vital-statistics/death/?ID=220960',
          notes: 'Son Tom Lawley reported brother George’s parents as James Lawley (born England) and Isabella Kelly (born Nova Scotia).',
          transcript: TR['george-lawley-1928-ns-death.jpg']
        }
      ],
      sources: [
        { label: 'The Public Ledger (St. John’s, NL) — Lawley & Moffat Ice Vessels Offer (May 13, 1842, p. 3, MUN DAI)', url: 'https://dai.mun.ca/pdfs/publicledger/PublicLedger18420513.pdf#page=3' },
        { label: 'The Times and General Commercial Gazette (St. John’s, NL) — Lawley & Moffatt Second Typesetting (June 1, 1842, p. 3, MUN DAI)', url: 'https://dai.mun.ca/PDFs/timesgeneral/TimesAndGeneralCommercialGazette18420601.pdf#page=3' },
        { label: 'Sydney Ship Register — Jane Isabella, Lawley & Moffatt (Nov. 2, 1842, f. 45, LAC C-1530/138)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c1530/138' },
        { label: 'Sydney Ship Register — Brigantine Cremona, Lawley & Moffatt (Dec. 19, 1842, f. 48, LAC C-1530/141)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c1530/141' },
        { label: 'Sydney Ship Register — Schooner Niger, Lawley & Moffatt (Aug. 17, 1843, f. 65, LAC C-1530/158)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c1530/158' },
        { label: 'Sydney Ship Register — Brig Alert, First Solo James Lawley Cert (Dec. 16, 1843, f. 70, LAC C-1530/163)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c1530/163' },
        { label: 'Sydney Ship Register — Isabella Lawley (ON 35866, Dec. 11, 1854, f. 93, Lost 1855, LAC C-1530/382)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c1530/382' },
        { label: 'The Courier (St. John’s, NL) — Brigantine Isabella Lawly Charter Offer via G. F. Bown (Jan. 10, 1855, p. 3, MUN DAI)', url: 'https://dai.mun.ca/pdfs/morncourier/Courier18550110.pdf#page=3' },
        { label: 'The Courier (St. John’s, NL) — Isabella Lawley Lisbon Loading & Repeated Offer (Feb. 3, 1855, p. 3, Lead, MUN DAI)', url: 'https://dai.mun.ca/PDFs/morncourier/Courier18550203.pdf#page=3' },
        { label: 'The Public Ledger (St. John’s, NL) — Feb. 15 Clearance of Isabella Lawley & Fairy for Porto (Feb. 16, 1855, p. 2, MUN DAI)', url: 'https://dai.mun.ca/pdfs/publicledger/PublicLedger18550216.pdf#page=2' },
        { label: 'The Morning Post (St. John’s, NL) — Mar. 13 Oporto Arrival of Fairy & Isabelle Lawly (Apr. 17, 1855, p. 2, Lead, MUN DAI)', url: 'https://dai.mun.ca/pdfs/morningpost/MorningPost18550417.pdf#page=2' },
        { label: 'The Times and General Commercial Gazette (St. John’s, NL) — Nov. 16–17 Sydney Gale & Total Wreck of Isabella Lawley (Dec. 19, 1855, p. 2, MUN DAI)', url: 'https://dai.mun.ca/PDFs/timesgeneral/TimesAndGeneralCommercialGazette18551219.pdf#page=2' },
        { label: '1861 Canada Census (District 4 Agricultural Summary) — Control Totals for Abstract 9 (LAC M-875/238, Lead)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00238.jpg' },
        { label: '1861 Canada Census (District 4 Boats Summary) — Abstract 9 Built 4 of 10 Boats (LAC M-875/239, Lead)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00239.jpg' },
        { label: '1861 Canada Census (Abstract 9 Crops) — Row 36 James Lawley & Row 35 Henry Kelly (LAC M-875/256)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00256.jpg' },
        { label: '1861 Canada Census (Abstract 9 Boats Built) — Row 36 James Lawley, 4 Boats Built in 1860 (LAC M-875/257)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00257.jpg' },
        { label: 'The Evening Mercury (St. John’s, NL) — George & James Lawley / Puritan Report (Sept. 22, 1885, p. 3, MUN DAI)', url: 'https://dai.mun.ca/pdfs/eveherald/EveningMercury18850922.pdf#page=3' },
        { label: 'A. F. Church Cape Breton County Map (1864/1884) — J. Lawley & H. Kelly near Pottle Lake (David Rumsey 16658.000)', url: 'https://www.davidrumsey.com/luna/servlet/iiif/RUMSEY~8~1~374821~90141223/15950,10050,2200,1600/full/0/default.jpg' },
        { label: 'Mystic Seaport Coll. 279 (Collateral Lead) — Sept. 12, 1838 Apprenticeship of George Lawley, Son of Richard of Limehouse', url: 'https://educators.mysticseaport.org/documents/george_lawley_indenture/' },
        { label: 'Mystic Seaport Manuscripts Collection 279 — Lawley Family Collection Finding Aid', url: 'https://research.mysticseaport.org/coll/coll279/' },
        { label: 'The Halifax Herald — James Lawley Obituary (June 26, 1897, p. 1 via Newspapers.com)', url: 'https://www.newspapers.com/image/774527390/' },
        { label: '1871 Canada Census — Preceding Neighbor Thomas Andrews, Sydney Mines p. 55 (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00633.jpg' },
        { label: '1871 Canada Census — James & Isabella Lawley, Sydney Mines, NS (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00634.jpg' },
        { label: '1871 Canada Census (Schedule 8 Shipping & Fisheries, p. 11 row 12) — James Lawley Ref. 56/18, Zero Shares Reported (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00687.jpg' },
        { label: '1881 Canada Census — Preceding Neighbors Thomas Andrews & Henry Kelly, North Sydney p. 7 (LAC)', url: 'https://data2.collectionscanada.gc.ca/e/e325/e008115720.jpg' },
        { label: '1881 Canada Census — James & Isabella Lawley, North Sydney, NS (LAC)', url: 'https://data2.collectionscanada.gc.ca/e/e325/e008115721.jpg' },
        { label: 'A. F. Church Cape Breton Map (Lead) — Upper North Sydney Subscriber John B. Jackson, Carriage Builder (Rumsey)', url: 'https://www.davidrumsey.com/luna/servlet/iiif/RUMSEY~8~1~374821~90141223/6430,28800,2350,3990/1320,/0/default.jpg' },
        { label: 'Nova Scotia Birth #10142 (Collateral Lead) — John N. Lawley, Parents Richard & Mary J. Boutilier (Glace Bay, Aug. 28, 1867)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=10142' },
        { label: 'Nova Scotia Deaths #4921/#4922 (Collateral Lead) — Mary Jane & Infant John N. Lawley, Informant Nicholas Boutilier (Glace Bay, Sept. 1867)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=4921' },
        { label: 'Nova Scotia Birth #11558 (Collateral Lead) — Isabella Lawley, Parents Richard & Flora McPherson (Glace Bay, June 9, 1870)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=11558' },
        { label: 'Nova Scotia Birth #12348 (Collateral Lead) — Emeline Lawley, Parents Richard C. & Flora McPherson (Little Glace Bay, Jan. 8, 1872)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=12348' },
        { label: 'Nova Scotia Marriage #110967 (Collateral Lead) — James J. Lawley (36, Parents Richard & Mary) & Agnes McMillan (June 25, 1903)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=110967' },
        { label: 'Nova Scotia Marriage #120466 (Collateral Lead) — Annie Elsie Lawley (Parents John & Sarah) & Angus McLean (Black Brook, Dec. 20, 1906)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=120466' },
        { label: 'Nova Scotia Birth #285710 (Collateral Lead) — Willard George Huestis Lawley, Parents J. R. Lawley & Agnes McMullin (Glace Bay, Jan. 10, 1913)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=285710' },
        { label: 'Nova Scotia Birth #286168 (Collateral Lead) — Isabel June Lawley, Parents Jas Lawley (b. N. Sydney) & Agnes McMullin (June 24, 1915; Catalog 1913)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=286168' },
        { label: 'Nova Scotia Birth #223653 (Collateral Lead) — Emeline Augusta Lawley (1886, Parents John W. & Sarah McLean; 1918 Sister Return)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=223653' },
        { label: 'Nova Scotia Marriage #168679 (Collateral Lead) — Thomas Avard Lawley (37, Parents George Avard & Mary Ann) & Agnes Dodds (1920)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=168679' },
        { label: 'Nova Scotia Death #178377 (Collateral Lead) — Unnamed Mrs. George Lawley (b. Oct. 25, 1847, McDonald; Informant Daughter Margaret, Feb. 18, 1924)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=178377' },
        { label: 'Nova Scotia Delayed Birth #165554 (Collateral Lead) — June 12, 1928 Mother Affidavit ("Mrs. J. R. Lawley") for LeRoi Lawley (b. Jan. 4, 1904)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=165554' },
        { label: 'Nova Scotia Marriage #204107 (Collateral Lead) — Jeanette Florence Lawley (Parents James R. & Agnes McMullin) & Sheldon S. Carson (Oct. 1, 1930)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=204107' },
        { label: 'Nova Scotia Death #276478 (Collateral Lead) — Hugh John Lawley (b. 1909, Parents John W. & Catherine Ross; Informant Brother Wilfred R., May 20, 1935)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=276478' },
        { label: 'Nova Scotia Death #276644 (Collateral Conflict Lead) — Thomas Lawley, Carriage Builder (b. Nov. 9, 1856, d. 1935; Father Entered George)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=276644' },
        { label: 'Nova Scotia Death #300891 (Collateral Lead) — Agnes Lawley, 142/147 South St., Glace Bay (Father John K. McMullin; Informant Mrs. Sheldon Carson, Nov. 4, 1939)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=300891' },
        { label: 'Nova Scotia Delayed Birth #183996 (Collateral Lead) — 1941 Cousin James R. [?] Lawley Affidavit for Isabel Emmeline Lawley (b. 1881)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=183996' },
        { label: 'Nova Scotia Marriage #260638 (Collateral Lead) — Willard George Huestis Lawley (142 South St., R.C.A.F.) & Lenora F. MacLeod (Jan. 28, 1943)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=260638' },
        { label: 'Nova Scotia Delayed Birth #188852 (Collateral Lead) — Annie Jackson 1944 Family-Bible Affidavit for Mary Emeline Jackson', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=188852' },
        { label: 'Nova Scotia Delayed Birth #190162 (Collateral Lead) — 1944 Cousin Thomas A. Lawley Affidavit for Annie Elsie Lawley (b. 1884)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=190162' },
        { label: 'Nova Scotia Death #358194 (Collateral Lead) — James Richard Lawley, 142 South St., Glace Bay (May 10, 1949; Candidate 1941 Affiant)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=358194' },
        { label: 'Nova Scotia Death #423213 (Namesake Exclusion Lead) — Mary Bradbury Lawley, 1 Manning St., North Sydney (Husband James Lawley, Mar. 21, 1960)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=423213' },
        { label: 'Nova Scotia Delayed Birth #197253 (Collateral Lead) — Feb. 16, 1962 John F. D. Lawley Montreal Affidavit & Feb. 27 Knox Church Letter Naming James Richard Lawley', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=197253' },
        { label: 'Nova Scotia Death #437814 (Collateral Lead) — Thomas Lawley, Farmer (b. Sept. 22, 1883, d. 1962; Parents George & Mary MacDonald)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=437814' },
        { label: 'Nova Scotia Death #463104 (Collateral Lead) — Willard George Lawley, 142 South St., Glace Bay (b. Jan. 10, 1913, d. July 9, 1966)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=463104' },
        { label: 'Nova Scotia Death #480097 (Collateral Lead) — Margaret Moore Lawley (b. May 9, 1885, d. 1969; Parents George & Mary Ann MacDonald)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=480097' },
        { label: 'Nova Scotia Death #492260 (Namesake Exclusion Lead) — James Ross Lawley, 1 Manning St., North Sydney (b. 1900, Parents John W. & Hughena Ross, d. 1970)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=492260' },
        { label: 'Nova Scotia Death #507220 (Collateral Lead) — Wilfred Ross Lawley, North Sydney (b. Oct. 7, 1897, Parents John & Catherine Ross, d. Jan. 23, 1973)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=507220' },
        { label: 'McAlpine’s Nova Scotia Directory 1907–08 (North Sydney, p. 1314, Collateral Lead) — George (Musgrave Rd.), John (17 Margaret) & Miss Bell Lawley (NS Archives)', url: 'https://archives.novascotia.ca/images/directory/pages/1314.jpg' },
        { label: 'McAlpine’s Nova Scotia Directory 1907–08 (Glace Bay, p. 1369, Collateral Lead) — J. R. Lawley, Livery Stable, Brookside, h South (NS Archives)', url: 'https://archives.novascotia.ca/images/directory/pages/1369.jpg' },
        { label: 'Nova Scotia Death #220960 — George Lawley (June 22, 1928, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=220960' },
        { label: 'Nova Scotia Marriage #56224 — George Lawley & Mary A. MacDonald (Aug. 5, 1880, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=56224' },
        { label: 'Massachusetts Marriage Register — William Womell & Elizabeth Lawley (Boston, Aug. 22, 1867, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122' }
      ]
    },
    {
      id: 'isabella-kelly',
      nextLookups: [
        "Check North Sydney Herald microfilm 1250 (NS Archives, Nov. 16, 1881 – Sept. 3, 1884, miscellaneous coverage) immediately after Dec. 20, 1881 for Isabella Kelly Lawley’s obituary/estate notice, and obtain a Cape Breton baptism, marriage, or probate record explicitly connecting Isabella (Kelly) Lawley to Michael Kelly & Elizabeth Musgrave and confirming Elizabeth Lawley’s baptism (check Sydney St. George’s MB 16 & MB 19, Trinity Anglican Sydney Mines from 1840, Rev. Matthew Wilson’s North Sydney church records, Dec. 1866 North Sydney marriage & 1864–67 baptisms for Richard Lawley’s children, Cape Breton Registry of Deeds index films 20657/20658 for the 92-acre dower release, and Wagg 1990 locators RG 48 John Green will D p. 196 / W11 reel 132 & RG 47 deeds I p. 11 & CC p. 625)."
      ],
      chartNotes: 'Maiden surname "Isabella Kelly" (born Nova Scotia) and marriage to James Lawley are directly confirmed by son George Lawley’s June 22, 1928 North Sydney death registration (informant son Tom Lawley), 1871 & 1881 Cape Breton censuses (preceded on both 1871 p. 55–56 & 1881 p. 7 by Thomas Andrews & Henry Kelly, mirroring A. F. Church’s 1864/1884 Cape Breton map labels Thos. Andrews, H. Kelly & J. Lawley near Pottle Lake — plus 1861 Abstract 9 crop return LAC M-875/256 aligning row 35 Henry Kelly & row 36 James Lawley [no names on leaf; proximity proves neither title nor Kelly kinship]), and collateral children’s marriages; Elizabeth Lawley’s 1867 Boston marriage names James & Isabella without maternal surname, and Isabella’s own parentage link to Michael Kelly & Elizabeth Musgrave remains a lead. Additional records (cited only): (1) Dec. 11, 1854 Sydney ship registry for James Lawley’s 125-ton vessel Isabella Lawley (LAC C-1530/382 f. 93, ON 35866, lost 1855 — vessel name alone does not prove dedication to Isabella Kelly); (2) neighbor Henry Kelly leads — July 1, 1867 Glace Bay marriage to Rachel Oliver (ID=15770; ship carpenter naming parents Mich & Elizth Kelly, age 29 vs. 1871 age 48 conflict) & May 1929 George Green friend affidavit for Joseph Kelly b. May 14, 1859 to Henry Kelly, ship carpenter & Elizabeth Walsh (ID=163506 — compare Joseph 11 in 1871 p. 56; keep strictly separate from Henry W. Kelly m. Jane S. Musgrave 1876 ID=45196, whose delayed birth affidavits ID=155659 [1926 Jane Susan Kelly] & ID=158523 [1927 Jane Musgrave Kelly] are separate!); (3) collateral Lawley descendant/cousin records & 1907–08 McAlpine Nova Scotia Directory pages (none names Isabella’s parents or proves kinship!) — North Sydney p. 1314 ("Lawley George, farmer, h Musgrave road"; "Lawley John, carpenter, h 17 Margaret"; plus visually noted "Lawley Miss Bell, clerk J W Ingraham" immediately above), Glace Bay p. 1369 ("J. R. Lawley, livery stable, Brookside, h South" — no house number or full given name; keep separate from James b. 1900), North Sydney p. 1313 Queen St. Kelly cluster (Clifford telegraph operator bds Queen, W. H. 84 Queen, Jas. ship’s stores 168 Commercial / h Queen vs. separate James farmer 142 Queen, plus visually noted F. L. 158 Queen & Nicholas J. emp N S S & C Co 58 Queen — no kinship to Isabella proved), son Richard’s Glace Bay children & deaths (1867 John N. & Mary Jane Boutilier ID=10142 & ID=4921/4922; 1870 Isabella ID=11558 [name alone does not identify grandmother] & 1872 Emeline ID=12348 by Flora McPherson), Glace Bay South St. James R. / James Richard Lawley & Agnes McMullin cluster (ID=285710, 286168 [June 24, 1915, catalog 1913], 165554 [1928 Mrs. J. R. Lawley affidavit], 204107, 300891 [Agnes father John K. McMullin vs. David in 1903 ID=110967], 260638, 197253 [Feb. 16, 1962 John F. D. Lawley Montreal application & Feb. 27 Knox letter], 463104, alongside 1941 affidavit ID=183996 & 1949 death ID=358194), John W. Lawley / Ross cluster (1906 Annie Elsie marriage ID=120466, 1918 ID=223653, 1944 ID=190162, 1935 Hugh John ID=276478, 1973 Wilfred Ross ID=507220, plus excluded North Sydney James Ross Lawley b. 1900 ID=492260 & wife Mary Bradbury ID=423213), and George Lawley’s family (1924 Mrs. George Lawley ID=178377, 168679, 276644 [1935 carriage builder Thomas b. Nov. 9, 1856 with likely informant error naming father George], 437814, 480097); (4) 1871 Sydney Mines pp. 50–53 & Wagg 1990 p. 87 locators, Church map subscriber John B. Jackson & 1944 Annie Jackson affidavit (ID=188852), and North Sydney Herald microfilm 1250 locator.',
      name: 'Isabella Kelly',
      maidenName: 'Kelly',
      dates: 'c. 1815 – Dec. 20, 1881',
      birthYear: 1815,
      deathYear: 1881,
      birthPlace: 'Nova Scotia',
      deathPlace: 'North Sydney, Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Nova Scotia–born wife of shipbuilder James Lawley; 1928 death cert of son George proves maiden name Kelly',
      summary: 'Born circa 1815–1816 in Nova Scotia (age 56 in 1871 Sydney Mines census; age 65 in 1881 North Sydney census). Married English-born shipbuilder James Lawley; her maiden surname "Isabella Kelly" is directly established on son George Lawley’s June 22, 1928 North Sydney death registration (reported by brother Tom Lawley), while Boston marriage #2193 (1867) names James and Isabella as parents of Sydney-born Elizabeth Lawley. Still awaiting a Cape Breton baptism or estate record proving Isabella’s parentage under Michael Kelly & Elizabeth Musgrave.',
      tidbits: [
        {
          title: '1928 North Sydney Death Registration Proves Maiden Name "Isabella Kelly"',
          text: 'Nova Scotia death registration #220960 (June 22, 1928, George Lawley of Musgrave Street, North Sydney) records father James Lawley (England) and mother "Isabella Kelly" (Nova Scotia) on the testimony of George’s brother Tom Lawley — corroborated by the 1871 & 1881 Cape Breton censuses and marriages of children Richard (1868), Isabella Eunice (1873), George (1880), and John (1894). Note: Henry Kelly (48, ship carpenter) lived immediately adjacent in 1871, but adjacency alone cannot prove kinship.',
          confidence: 'verified'
        },
        {
          title: 'Pottle Lake Map Adjacency (1871/1881 Census Sequence) & Collateral Jackson Leads',
          text: 'A. F. Church’s Cape Breton County map (1864 entry / 1884 pub., Rumsey 16658.000) labels "J. Lawley" directly beside "H. Kelly" and "Thos. Andrews" near Pottle Lake — replicating the exact household sequence across the preceding 1871 Sydney Mines (pp. 55–57) and 1881 North Sydney (pp. 7–8) census frames (Thomas & Mary Andrews -> Henry & Rachel Kelly -> James & Isabella Lawley). Caveats: initial "J." cannot exclude son John Lawley, no precise year applies to the labels, and map proximity proves neither land ownership nor kinship to Henry Kelly. Collateral leads (cited only): Upper North Sydney map subscriber "John B. Jackson, carriage builder" (matching daughter Isabella Eunice Lawley’s 1873 Pottle’s Lake marriage; distinct from North Sydney tailor Daniel Lawler) and aunt Annie Jackson’s May 19, 1944 sworn family-Bible affidavit for Mary Emeline Jackson (b. Oct. 2, 1879, NS Archives ID=188852; original Bible unknown, neither James nor Isabella Kelly named).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/wormell-lawley-1867-ma-marriage.jpg',
          thumb: 'sources/thumbs/wormell-lawley-1867-ma-marriage.jpg',
          title: 'William Womell [Wormell] & Elizabeth Lawley — Aug. 22, 1867 Boston Marriage (#2193)',
          year: 1867,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — City of Boston, 1867, Entry No. 2193 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122',
          notes: 'Names James & Isabella as parents of Sydney, C.B.–born Elizabeth Lawley (no maternal maiden surname entered).',
          transcript: TR['wormell-lawley-1867-ma-marriage.jpg']
        },
        {
          file: 'sources/james-lawley-1871-ns-census.jpg',
          thumb: 'sources/thumbs/james-lawley-1871-ns-census.jpg',
          title: 'James & Isabella Lawley Household — 1871 Canada Census (Sydney Mines, NS)',
          year: 1871,
          type: 'census',
          citation: '1871 Census of Canada, Nova Scotia, Cape Breton (205), Sydney Mines Div. 2, pp. 56–57 (LAC)',
          sourceUrl: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00634.jpg',
          notes: 'Enumerates Isabella Lawley (56, born NS, Presbyterian) with husband James (59) and five children.',
          transcript: TR['james-lawley-1871-ns-census.jpg']
        },
        {
          file: 'sources/george-lawley-1880-ns-marriage.jpg',
          thumb: 'sources/thumbs/george-lawley-1880-ns-marriage.jpg',
          title: 'George Lawley & Mary A. MacDonald (Parents James & Isabella) — Aug. 5, 1880 Inverness Co., NS Marriage',
          year: 1880,
          type: 'marriage',
          citation: 'Nova Scotia Historical Vital Statistics — Inverness County Marriages, Book 1825, p. 100, Entry 35 (Nova Scotia Archives)',
          sourceUrl: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=56224',
          notes: 'Names groom George Lawley’s parents as James & Isabella Lawley of North Sydney.',
          transcript: TR['george-lawley-1880-ns-marriage.jpg']
        },
        {
          file: 'sources/james-lawley-1884-church-map.jpg',
          thumb: 'sources/thumbs/james-lawley-1884-church-map.jpg',
          title: 'A. F. Church Cape Breton Map (J. Lawley, H. Kelly & Thos. Andrews near Pottle Lake) — 1864/1884',
          year: 1884,
          type: 'vital',
          citation: 'A. F. Church, Topographical Township Map of Cape Breton County, NS (Entry Mar. 24, 1864 / Pub. 1884, David Rumsey 16658.000)',
          sourceUrl: 'https://www.davidrumsey.com/luna/servlet/iiif/RUMSEY~8~1~374821~90141223/15950,10050,2200,1600/full/0/default.jpg',
          notes: 'Regional map showing "J. Lawley" beneath NORTH SYDNEY beside "H. Kelly" & "Thos. Andrews" near Pottle Lake (matches 1871/1881 census order; initial J. cannot exclude John; proximity proves neither title nor Kelly kinship).',
          transcript: TR['james-lawley-1884-church-map.jpg']
        },
        {
          file: 'sources/george-lawley-1928-ns-death.jpg',
          thumb: 'sources/thumbs/george-lawley-1928-ns-death.jpg',
          title: 'George Lawley North Sydney Death (Proves Mother Isabella Kelly) — June 22, 1928',
          year: 1928,
          type: 'death',
          citation: 'Nova Scotia Historical Vital Statistics — Cape Breton Deaths, File 118, No. 229 (Nova Scotia Archives)',
          sourceUrl: 'https://archives.novascotia.ca/vital-statistics/death/?ID=220960',
          notes: 'Primary confirmation of maiden surname "Isabella Kelly" (born Nova Scotia) on informant testimony of son Tom Lawley.',
          transcript: TR['george-lawley-1928-ns-death.jpg']
        }
      ],
      sources: [
        { label: 'Sydney Ship Register — Isabella Lawley (ON 35866, Dec. 11, 1854, f. 93, Lost 1855, LAC C-1530/382)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c1530/382' },
        { label: '1861 Canada Census (Abstract 9 Crops) — Row 35 Henry Kelly & Row 36 James Lawley (LAC M-875/256)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00256.jpg' },
        { label: 'Nova Scotia Marriage #15770 (Lead) — Ship Carpenter Henry Kelly (Parents Mich & Elizth) & Rachel Oliver (July 1, 1867, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=15770' },
        { label: 'Nova Scotia Marriage #45196 (Namesake Guard) — Butcher Henry W. Kelly (Parents James & Rachel) & Jane S. Musgrave (Sept. 5, 1876, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=45196' },
        { label: 'NS Archives Newspaper Microfilm Locator — North Sydney Herald Film 1250 (Nov. 1881 – Sept. 1884, Index)', url: 'https://archives.novascotia.ca/newspapers/microfilm/microfilm/?Search=North%20Sydney&Year1=1881' },
        { label: 'Nova Scotia Delayed Birth #155659 (Namesake Guard) — 1926 Jane Susan (Musgrave) Kelly Affidavit for Harrie Hazel Kelly', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=155659' },
        { label: 'Nova Scotia Delayed Birth #158523 (Namesake Guard) — 1927 Jane Musgrave Kelly Affidavit for Olive Grace Kelly', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=158523' },
        { label: 'Nova Scotia Delayed Birth #163506 (Lead) — 1929 George Green Affidavit for Joseph Kelly (Parents Henry Kelly & Elizabeth Walsh)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=163506' },
        { label: 'Nova Scotia Birth #10142 (Collateral Lead) — John N. Lawley, Parents Richard & Mary J. Boutilier (Glace Bay, Aug. 28, 1867)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=10142' },
        { label: 'Nova Scotia Deaths #4921/#4922 (Collateral Lead) — Mary Jane & Infant John N. Lawley, Informant Nicholas Boutilier (Glace Bay, Sept. 1867)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=4921' },
        { label: 'Nova Scotia Birth #11558 (Collateral Lead) — Isabella Lawley, Parents Richard & Flora McPherson (Glace Bay, June 9, 1870)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=11558' },
        { label: 'Nova Scotia Birth #12348 (Collateral Lead) — Emeline Lawley, Parents Richard C. & Flora McPherson (Little Glace Bay, Jan. 8, 1872)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=12348' },
        { label: 'Nova Scotia Marriage #110967 (Collateral Lead) — James J. Lawley (36, Parents Richard & Mary) & Agnes McMillan (June 25, 1903)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=110967' },
        { label: 'Nova Scotia Marriage #120466 (Collateral Lead) — Annie Elsie Lawley (Parents John & Sarah) & Angus McLean (Black Brook, Dec. 20, 1906)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=120466' },
        { label: 'Nova Scotia Birth #285710 (Collateral Lead) — Willard George Huestis Lawley, Parents J. R. Lawley & Agnes McMullin (Glace Bay, Jan. 10, 1913)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=285710' },
        { label: 'Nova Scotia Birth #286168 (Collateral Lead) — Isabel June Lawley, Parents Jas Lawley (b. N. Sydney) & Agnes McMullin (June 24, 1915; Catalog 1913)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=286168' },
        { label: 'Nova Scotia Birth #223653 (Collateral Lead) — Emeline Augusta Lawley (1886, Parents John W. & Sarah McLean; 1918 Sister Return)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=223653' },
        { label: 'Nova Scotia Marriage #168679 (Collateral Lead) — Thomas Avard Lawley (37, Parents George Avard & Mary Ann) & Agnes Dodds (1920)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=168679' },
        { label: 'Nova Scotia Death #178377 (Collateral Lead) — Unnamed Mrs. George Lawley (b. Oct. 25, 1847, McDonald; Informant Daughter Margaret, Feb. 18, 1924)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=178377' },
        { label: 'Nova Scotia Delayed Birth #165554 (Collateral Lead) — June 12, 1928 Mother Affidavit ("Mrs. J. R. Lawley") for LeRoi Lawley (b. Jan. 4, 1904)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=165554' },
        { label: 'Nova Scotia Marriage #204107 (Collateral Lead) — Jeanette Florence Lawley (Parents James R. & Agnes McMullin) & Sheldon S. Carson (Oct. 1, 1930)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=204107' },
        { label: 'Nova Scotia Death #276478 (Collateral Lead) — Hugh John Lawley (b. 1909, Parents John W. & Catherine Ross; Informant Brother Wilfred R., May 20, 1935)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=276478' },
        { label: 'Nova Scotia Death #276644 (Collateral Conflict Lead) — Thomas Lawley, Carriage Builder (b. Nov. 9, 1856, d. 1935; Father Entered George)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=276644' },
        { label: 'Nova Scotia Death #300891 (Collateral Lead) — Agnes Lawley, 142/147 South St., Glace Bay (Father John K. McMullin; Informant Mrs. Sheldon Carson, Nov. 4, 1939)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=300891' },
        { label: 'Nova Scotia Delayed Birth #183996 (Collateral Lead) — 1941 Cousin James R. [?] Lawley Affidavit for Isabel Emmeline Lawley (b. 1881)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=183996' },
        { label: 'Nova Scotia Marriage #260638 (Collateral Lead) — Willard George Huestis Lawley (142 South St., R.C.A.F.) & Lenora F. MacLeod (Jan. 28, 1943)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=260638' },
        { label: 'Nova Scotia Delayed Birth #190162 (Collateral Lead) — 1944 Cousin Thomas A. Lawley Affidavit for Annie Elsie Lawley (b. 1884)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=190162' },
        { label: 'Nova Scotia Death #358194 (Collateral Lead) — James Richard Lawley, 142 South St., Glace Bay (May 10, 1949; Candidate 1941 Affiant)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=358194' },
        { label: 'Nova Scotia Death #423213 (Namesake Exclusion Lead) — Mary Bradbury Lawley, 1 Manning St., North Sydney (Husband James Lawley, Mar. 21, 1960)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=423213' },
        { label: 'Nova Scotia Delayed Birth #197253 (Collateral Lead) — Feb. 16, 1962 John F. D. Lawley Montreal Affidavit & Feb. 27 Knox Church Letter Naming James Richard Lawley', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=197253' },
        { label: 'Nova Scotia Death #437814 (Collateral Lead) — Thomas Lawley, Farmer (b. Sept. 22, 1883, d. 1962; Parents George & Mary MacDonald)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=437814' },
        { label: 'Nova Scotia Death #463104 (Collateral Lead) — Willard George Lawley, 142 South St., Glace Bay (b. Jan. 10, 1913, d. July 9, 1966)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=463104' },
        { label: 'Nova Scotia Death #480097 (Collateral Lead) — Margaret Moore Lawley (b. May 9, 1885, d. 1969; Parents George & Mary Ann MacDonald)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=480097' },
        { label: 'Nova Scotia Death #492260 (Namesake Exclusion Lead) — James Ross Lawley, 1 Manning St., North Sydney (b. 1900, Parents John W. & Hughena Ross, d. 1970)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=492260' },
        { label: 'Nova Scotia Death #507220 (Collateral Lead) — Wilfred Ross Lawley, North Sydney (b. Oct. 7, 1897, Parents John & Catherine Ross, d. Jan. 23, 1973)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=507220' },
        { label: 'McAlpine’s Nova Scotia Directory 1907–08 (North Sydney, p. 1313, Collateral Lead) — Clifford, W. H., Two James, F. L. & Nicholas J. Kelly on Queen St. (NS Archives)', url: 'https://archives.novascotia.ca/images/directory/pages/1313.jpg' },
        { label: 'McAlpine’s Nova Scotia Directory 1907–08 (North Sydney, p. 1314, Collateral Lead) — George (Musgrave Rd.), John (17 Margaret) & Miss Bell Lawley (NS Archives)', url: 'https://archives.novascotia.ca/images/directory/pages/1314.jpg' },
        { label: 'McAlpine’s Nova Scotia Directory 1907–08 (Glace Bay, p. 1369, Collateral Lead) — J. R. Lawley, Livery Stable, Brookside, h South (NS Archives)', url: 'https://archives.novascotia.ca/images/directory/pages/1369.jpg' },
        { label: 'A. F. Church Cape Breton County Map (1864/1884) — J. Lawley & H. Kelly near Pottle Lake (David Rumsey 16658.000)', url: 'https://www.davidrumsey.com/luna/servlet/iiif/RUMSEY~8~1~374821~90141223/15950,10050,2200,1600/full/0/default.jpg' },
        { label: 'Nova Scotia Death #220960 — George Lawley (June 22, 1928, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=220960' },
        { label: 'Nova Scotia Marriage #56224 — George Lawley & Mary A. MacDonald (Aug. 5, 1880, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=56224' },
        { label: '1871 Canada Census (Lead) — Sydney Mines pp. 50–51: John Green (74), Kelly, Lynch & Liscomb (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00631.jpg' },
        { label: '1871 Canada Census (Lead) — Sydney Mines pp. 52–53: James & Rachel Kelly Continuation (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00632.jpg' },
        { label: '1871 Canada Census — Preceding Neighbor Thomas Andrews, Sydney Mines p. 55 (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00633.jpg' },
        { label: '1871 Canada Census — James & Isabella Lawley, Sydney Mines, NS (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00634.jpg' },
        { label: '1881 Canada Census — Preceding Neighbors Thomas Andrews & Henry Kelly, North Sydney p. 7 (LAC)', url: 'https://data2.collectionscanada.gc.ca/e/e325/e008115720.jpg' },
        { label: '1881 Canada Census — James & Isabella Lawley, North Sydney, NS (LAC)', url: 'https://data2.collectionscanada.gc.ca/e/e325/e008115721.jpg' },
        { label: 'A. F. Church Cape Breton Map (Lead) — Upper North Sydney Subscriber John B. Jackson, Carriage Builder (Rumsey)', url: 'https://www.davidrumsey.com/luna/servlet/iiif/RUMSEY~8~1~374821~90141223/6430,28800,2350,3990/1320,/0/default.jpg' },
        { label: 'Nova Scotia Delayed Birth #188852 (Collateral Lead) — Annie Jackson 1944 Family-Bible Affidavit for Mary Emeline Jackson', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=188852' },
        { label: 'Nova Scotia Historical Review 10(1) (1990), p. 87 — Wagg Locators for John Green Will & 1868 Kelly Deed (NS Archives)', url: 'https://archives.novascotia.ca/pdf/library/NovaScotiaHistoricalReview-10-1-1990.pdf#page=90' },
        { label: 'Massachusetts Marriage Register — William Womell & Elizabeth Lawley (Boston, Aug. 22, 1867, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B139163-00122' }
      ]
    },
    {
      id: 'william-dalton',
      nextLookups: [
        "Check ages and trades in the historic GRO death index across all four 1861–65 Leicester William Dalton deaths (Q2 1861 7a 125, Q1 1863 7a 146, Q4 1863 7a 156, Q4 1865 7a 155) — testing the ageless Dec. 1865 entry against competing Q3 1864 infant birth William Dalton (Leicester 7a 197) — check Leicester rate books / electoral registers (keeping 1861 5 South Fields place gent. & 1863 White 5 West St. namesakes separate from East Goscote St. millwright), and inspect Newark St. Mary Magdalene PR 27277 (Q3 1841 William Vreward/Breward & Ann Noble), PR 27278 (Q1 1848 Breward & Elizabeth Crowe — check witnesses for William Dalton), PR 27264/27268 (exact May 23, 1847 & Jan. 3, 1849 Breward baptisms + 1854 Dalton), PR 27285/27286 (1847/1857 burials), plus Q2 1846 Grantham birth cert for probable firstborn William Breward Dalton (XIV 429).",
        "Compare Jane Dalton’s signature on her Apr. 29, 1850 Nottingham marriage (#434 to Thomas Daws; father Stephen Dalton, millwright) with witness Jane Dalton on William’s 1845 Newark marriage, and inspect the Dec. 1872 Leicester marriage (7a 400, kept separate from Coventry Q1 1872 6d 542) plus 1874/75/80 GRO Whetstone births to verify daughter Mary Ann Dalton’s marriage to David Whetstone."
      ],
      chartNotes: 'MAJOR CORRECTION: Three original Nottinghamshire bachelor marriages AND three simultaneous 1851 census households cleanly separate three contemporary William Daltons by father and trade — (a) June 16, 1845 Newark #22 (p. 11, PR 27278; close reading confirms distinct apparent signatures of William Dalton & witness Jane Dalton while Mary Ann Noble & first witness William Breward each made a mark `+`, Vicar J. G. Bussell [probable], banns [licence belongs to row #21], William & father Stephen both "Mill-wright"): matches Apr. 12, 1822 Newark St. Mary Magdalene baptism #2354 (PR 27261/27262 boundary), 1841 Newark census, 1851 Newark Pelham St. millwright age 28, and likely siblings Elizabeth [Jan. 29, 1818 #1251] & Stephen [Mar. 24, 1820 #1812]; (b) Nov. 28, 1846 Nottingham St. Paul #67: excluded namesake twist-hand William Dalton (father William Dalton, F.W.K.) m. Sarah Tompson; (c) Mar. 20, 1848 Nottingham St. Mary #237: excluded namesake whip-maker William Dalton (father Edward Dalton, whip maker) m. Mary Ann Taylor (matching Dec. 19, 1819 St. Mary baptism #989 & 1851 Ratcliffe Row whip maker William 32). Caveated collateral/index & Leicester namesake leads (cited only): (1) Grantham St. Wulfram Little Gonerby FreeREG & FreeBMD leads — probable firstborn son William Breward Dalton (bapt. Apr. 12, 1846 #64, Q2 1846 XIV 429; burial Dec. 31, 1847 #217 age 1, Q1 1848 14 337) & daughter Mary Ann (bapt. Mar. 20, 1848 #477); (2) witness William Breward index & FreeREG parish audit (keep unlinked pending PR 27264/27268/27277/27278/27285–86 checks): Q3 1841 Newark marriage 15 713 prints "VREWARD William" (matching Ann Noble on same page; negative checks of Q3 1841 birth pp. 319–320 show NO William Breward child despite identical search ref 15 713!), FreeREG Newark St. Mary Magdalene baptisms 9386 (May 23, 1847: Elizabeth Noble Breward, parents William, gardener & Ann — materially corroborating the faint middle name "Noble" on FreeBMD Q2 1847 XV 348 alongside Q3 1847 Elizabeth Noble Breward & Ann Breward deaths!) & 9793 (Jan. 3, 1849: Elizabeth Breward, parents William, gardener & Elizabeth, Guildhall Row — matching Q1 1849 XV 593 & 1851 Guildhall Row Chelsea pensioner address; neither entry identifies father William as the 1845 witness or gives either mother’s maiden name; do not assume Ann = sister), Q1 1848 Newark XV 737 shares page between William Breward & Elizabeth Crowe, and Q3 1857 Newark 7b 184 William Breward death (no age/trade); (3) Feb. 24–25, 1846 South Nottinghamshire county poll book at Newark (Univ. of Nottingham Turning the Pages pp. 53–61: Southwell booth 2 p. 60 lists Richard Noble of Southwell voting H [surname comparison only]; no William Dalton, Stephen Dalton, or James Noble — county poll only, NOT Newark borough poll, establishing neither absence nor ineligibility); (4) probable sister marriages naming father Stephen Dalton, millwright — Ann Dalton & George Miller (1849 #305) and Jane Dalton & Thomas Daws (1850 #434); (5) Leicester directory namesake checks (Univ. of Leicester): 1861 Drake LRO9009 (title 3087, p. 30 3130 "Dalton Wm., gent., 5 South Fields place", street intro 3209 expressly omitting poorer streets so absence cannot eliminate East Goscote St. millwright) and White’s LRO9010 (title 3725 catalogued 1863 though final printed digit resembles 8; p. 235 3962 "Mr William Dalton, 5 West street", no trade match — keep both separate from 7 East Goscote St. millwright pending rate books); (6) Q3 1864 Leicester infant birth William Dalton (7a 197) competes as an identity for the ageless Dec. 1865 death lead (7a 155); (7) daughter Mary Ann Dalton / David Whetstone leads (Leicester Q4 1872 7a 400 vs. Coventry Q1 1872 6d 542; 1874/75/80 births & 1920/28 deaths).',
      name: 'William Dalton',
      dates: 'chr. Apr. 12, 1822 – bef. 1871',
      birthYear: 1822,
      birthPlace: 'Newark, Nottinghamshire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Newark millwright (son of Stephen & Ann Dalton, chr. Apr. 12, 1822) — disproves 1819 Edward/Amy link',
      summary: 'Baptized April 12, 1822 at St. Mary Magdalene, Newark, Nottinghamshire (p. 295, #2354), son of Newark millwright Stephen Dalton and his wife Ann — correcting the secondary 2004 DGS conflation with an unrelated Dec. 19, 1819 St. Mary Nottingham baptism under whip maker Edward Dalton & Amy. Enumerated as a 19-year-old millwright with Stephen & Ann in Newark (1841), married Mary Ann Noble in Newark on June 16, 1845 (naming father Stephen Dalton, millwright), enumerated in Newark (1851) and Leicester (1861, age 38, millwright born Newark, with wife Mary Ann and son Walter age 6), and died before the 1871 census.',
      tidbits: [
        {
          title: '1822 Newark Baptism & Three Distinct Nottinghamshire Marriages (1845, 1846, 1848)',
          text: 'Three original bachelor marriage registers definitively separate three contemporary Nottinghamshire William Daltons by father and trade: (1) our Newark millwright William Dalton married Mary Ann Noble at Newark on June 16, 1845 (#22, father "Stephen Dalton, Mill-wright"), matching Newark St. Mary Magdalene baptisms for likely siblings Elizabeth (Jan. 29, 1818 #1251), Stephen (Mar. 24, 1820 #1812 — two generations named Stephen complicate attributing the 1849 witness signature), and William (Apr. 12, 1822 #2354, all parents Stephen & Ann Dalton, Newark, Millwright; no maiden name for Ann) plus the 1841 Newark census; (2) twist hand William Dalton married Sarah Tompson at Nottingham St. Paul on Nov. 28, 1846 (#67, father "William Dalton, F.W.K." [framework knitter]), matching the separate Mansfield Woodhouse household of William & Hannah (July 19, 1818 Crampton marriage #69, Dec. 1818 William #298, Apr. 10, 1821 Joseph #423; Mansfield St. Edmund pp. 43–44 contain no Dalton in Dec. 1819); and (3) whip maker William Dalton married Mary Ann Taylor at Nottingham St. Mary on Mar. 20, 1848 (#237, father "Edward Dalton, whip maker"), matching the excluded Dec. 19, 1819 Pomfret St. baptism #989.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/william-dalton-1822-newark-baptism.jpg',
          thumb: 'sources/thumbs/william-dalton-1822-newark-baptism.jpg',
          title: 'William Dalton (Son of Stephen & Ann, Millwright) — Apr. 12, 1822 Newark Baptism (#2354)',
          year: 1822,
          type: 'birth',
          citation: 'Nottinghamshire, England, Church of England Baptisms — St. Mary Magdalene, Newark, 1822, p. 295, Entry 2354 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61839/images/i1653474-00308',
          notes: 'Primary baptism proving parents Stephen & Ann Dalton, millwright of Newark, matching the 1845 marriage and 1841 census.',
          transcript: TR['william-dalton-1822-newark-baptism.jpg']
        },
        {
          file: 'sources/dalton-noble-1845-newark-marriage.jpg',
          thumb: 'sources/thumbs/dalton-noble-1845-newark-marriage.jpg',
          title: 'William Dalton & Mary Ann Noble — June 16, 1845 Newark Marriage (#22)',
          year: 1845,
          type: 'marriage',
          citation: 'Nottinghamshire, England, Church of England Marriages — Parish of Newark, 1845, p. 11, Entry 22 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61840/images/i1653483-00018',
          notes: 'Smokes out the 1819 error: William Dalton (Mill-wright) names father Stephen Dalton (Mill-wright) and marries Mary Ann Noble (father James Noble, Farmer).',
          transcript: TR['dalton-noble-1845-newark-marriage.jpg']
        },
        {
          file: 'sources/edward-dalton-1819-nottingham-baptism.jpg',
          thumb: 'sources/thumbs/edward-dalton-1819-nottingham-baptism.jpg',
          title: 'Excluded Namesake: William, Son of Edward & Amy Dalton (Whip Maker) — Dec. 19, 1819 Nottingham',
          year: 1819,
          type: 'birth',
          citation: 'Nottinghamshire, England, Church of England Baptisms — St. Mary, Nottingham, 1819, p. 314, Entry 989 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61839/images/i2265669-00319',
          notes: 'Retained as primary disproof of the 2004 DGS conflation: Pomfret St. whip maker Edward & Amy Dalton are NOT the parents of Newark millwright William Dalton.',
          transcript: TR['edward-dalton-1819-nottingham-baptism.jpg']
        }
      ],
      sources: [
        { label: 'Likely Sibling Lead — Newark Baptism #1251: Elizabeth Dalton, Parents Stephen & Ann, Millwright (Jan. 29, 1818, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/i1653474-00170' },
        { label: 'Likely Sibling Lead — Newark Baptism #1812: Stephen Dalton, Parents Stephen & Ann, Millwright (Mar. 24, 1820, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/i1653474-00240' },
        { label: 'Newark St. Mary Magdalene Baptism #2354 — William Dalton (Apr. 12, 1822, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/i1653474-00308' },
        { label: 'Newark Parish Marriage #22 — William Dalton & Mary Ann Noble (June 16, 1845, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61840/images/i1653483-00018' },
        { label: '1841 England Census — Stephen & William Dalton, Millwrights, Newark (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8978/images/NTTHO107_867_869-0281' },
        { label: '1861 England Census — William & Mary Ann Dalton with Walter (6), Leicester (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8767/images/LEIRG9_2282_2287-0475' },
        { label: 'Leicester Directory Namesake Lead (1861, Drake LRO9009 Title, img 3087) — Edition Reference (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:3087/full/full/0/default.jpg' },
        { label: 'Leicester Directory Namesake Lead (1861, Drake LRO9009 p. 30, img 3130) — Separate Wm. Dalton, Gent., 5 South Fields Place (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:3130/full/1200,/0/default.jpg' },
        { label: 'Leicester Directory Coverage Lead (1861, Drake LRO9009 Street Intro, img 3209) — Poorer Streets Omitted (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:3209/full/full/0/default.jpg' },
        { label: 'Leicester Directory Namesake Lead (1863?, White LRO9010 Title, img 3725) — Edition Date Digit Caveat (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:3725/full/full/0/default.jpg' },
        { label: 'Leicester Directory Namesake Lead (1863?, White LRO9010 p. 235, img 3962) — Separate Mr William Dalton, 5 West St. (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:3962/full/full/0/default.jpg' },
        { label: 'Collateral Lead — Newark Marriage #305: Ann Dalton (Father Stephen, Millwright) & George Miller (Dec. 27, 1849, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61840/images/i1653483-00160' },
        { label: 'Collateral Lead — Nottingham St. Mary Marriage #434: Jane Dalton (Father Stephen, Millwright) & Thomas Daws (Apr. 29, 1850, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61840/images/i2264887-00224' },
        { label: 'FreeREG Lead — St. Wulfram, Grantham (Little Gonerby): William B. Dalton (1846/47) & Mary Ann (1848)', url: 'https://www.freereg.org.uk/search_records/5ed2d2eff493fd3ff0a8134e/william-b-dalton-baptism-lincolnshire-grantham-1846-04-12' },
        { label: 'FreeREG Lead — Newark St. Mary Magdalene Baptisms 9386 & 9793: Elizabeth Noble Breward (May 23, 1847) & Elizabeth Breward (Jan. 3, 1849), Father William, Gardener', url: 'https://www.freereg.org.uk/search_records/684e9a5b865574398bbb7197/elizabeth-noble-breward-baptism-nottinghamshire-newark-1847-05-23' },
        { label: 'South Nottinghamshire County Poll Book Lead (Feb. 24–25, 1846, pp. 53–61 / p. 60) — Richard Noble Southwell Check & Negative Dalton Check (Univ. of Nottingham)', url: 'https://turningthepages.nottingham.ac.uk/ttpapplication/bookdata/books/7c8854e5-ef94-4b7f-b96c-49a8e432aafc/sl_med/Poll_Book_1846_med_p61.png' },
        { label: 'FreeBMD England & Wales Civil Registration Index — 1841–57 Vreward/Breward (1841B3 Negative Check, 1847/48/49/57), Grantham, 1864 Dalton & Whetstone Leads', url: 'https://images.freebmd.org.uk/cgi/choose.pl' },
        { label: 'Nottinghamshire Archives Parish Register List (Aug. 2022, pp. 85–87, 149–150) — Newark PR 27261–27286 & Southwell PR 29746 (Lead)', url: 'https://www.inspireculture.org.uk/documents/2780/Ancestry_PRs_all_25_Aug_2022.pdf#page=87' },
        { label: 'Excluded Namesake Census — 1851 Nottingham (Ratcliffe Row): Whip Maker William Dalton (32) & Wife Mary (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8860/images/NTTHO107_2132_2133-0154' },
        { label: 'Excluded Namesake Census — 1841 Mansfield: William Dalton Elder (45) & Junior (20) (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8978/images/NTTHO107_858_860-0159' },
        { label: 'Excluded Namesake Census — 1851 Mansfield: Stocking Makers William (57) & William Jr. (31) (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8860/images/NTTHO107_2123_2124-0762' },
        { label: 'Excluded Namesake Marriage — Nottingham St. Paul #67: William Dalton (Father William, F.W.K.) & Sarah Tompson (Nov. 28, 1846, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61840/images/i2264902-00041' },
        { label: 'Mansfield Woodhouse Exclusion Lead — St. Edmund Marriage #69: William Dalton & Hannah Crampton (July 19, 1818, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61840/images/61838_b1010284-00028' },
        { label: 'Mansfield Woodhouse Negative Check — St. Edmund pp. 43–44: No Dalton in Dec. 1819 Baptisms (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/61838_b1010276-00052' },
        { label: 'Mansfield Woodhouse Exclusion Lead — St. Edmund Baptism #423: Joseph Dalton, Parents William & Hannah, F.W.K. (Apr. 10, 1821, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/61838_b1010276-00062' },
        { label: 'Excluded Namesake Baptism — St. Mary Nottingham #989 (Dec. 19, 1819, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/i2265669-00319' }
      ]
    },
    {
      id: 'mary-ann-noble',
      nextLookups: [
        "Check Leicestershire Record Office licensing index CD 5 (1878–83) for the Tower Mill (42 Upper Conduit St.) transfers (Morton -> Thomas Spencer c. 1878–80; Spencer -> Bachelor/Batchelor c. 1881–83) for signatures, sureties, or any intervening widow’s licence around candidate death Thomas Spencer (45, Q2 1882 Leicester 7a 121), inspect Newark PR 27277 (Q3 1841 William Vreward/Breward & Ann Noble), PR 27278 (Q1 1848 Breward & Elizabeth Crowe), PR 27264/27268 (May 23, 1847 & Jan. 3, 1849 Breward baptisms), Southwell PR 29746/29768 & Edingley parish registers (separating 1810–17 Edingley James & Ann from Southwell Thomas & Mary), Q2 1846 Grantham birth cert for probable firstborn William Breward Dalton (XIV 429), and original Q4 1871 Spencer–Dalton (7a 520) & Q4 1872 Whetstone–Dalton (7a 400) marriages.",
        "Test all three competing Leicester death certificates (Mary Ann Spencer 48 Q2 1883 7a 114; Mary Spencer 62 Q2 1886 7a 125; Mary Spencer 74 Q4 1904 7a 154) and post-1882 marriages before fixing Mary Ann’s death date."
      ],
      chartNotes: 'Verified by Oct. 7, 1823 Southwell Minster baptism #936 (PR 29746; parents James & Ann Noble, farmer — note same-day Southwell baptism #934 for William & Mary Buttery on the same page), June 16, 1845 Newark marriage #22 to millwright William Dalton (PR 27278; close reading confirms Mary Ann Noble & first witness William Breward each made a mark `+`, while William Dalton & witness Jane Dalton signed; father James Noble, farmer; Vicar J. G. Bussell [probable]), 1851/1861 censuses, 1871 Leicester widowhood, and 1881 Leicester census as wife of Bedworth-born beerhouse keeper Thomas Spencer at 42 Upper Conduit St. Caveated leads (cited only): (1) Grantham St. Wulfram Little Gonerby FreeREG & FreeBMD leads — probable firstborn son William Breward Dalton (bapt. Apr. 12, 1846 #64, Q2 1846 XIV 429; burial Dec. 31, 1847 #217 age 1, Q1 1848 14 337) & daughter Mary Ann (bapt. Mar. 20, 1848 #477); (2) witness William Breward index & FreeREG parish audit (keep unlinked pending PR 27264/27268/27277/27278/27285–86 checks): Q3 1841 Newark 15 713 prints "VREWARD William" matching Ann Noble (negative checks of Q3 1841 birth pp. 319–320 show NO William Breward child!), FreeREG Newark St. Mary Magdalene baptisms 9386 (May 23, 1847: Elizabeth Noble Breward, parents William, gardener & Ann — materially corroborating the faint middle name "Noble" on FreeBMD Q2 1847 XV 348 alongside Q3 1847 Elizabeth Noble Breward & Ann Breward deaths!) & 9793 (Jan. 3, 1849: Elizabeth Breward, parents William, gardener & Elizabeth, Guildhall Row — matching Q1 1849 XV 593 & 1851 Guildhall Row Chelsea pensioner address; neither entry identifies father William as the 1845 witness or gives either mother’s maiden name; do not assume Ann = sister), Q1 1848 Newark XV 737 shares page between William Breward & Elizabeth Crowe, and Q3 1857 Newark 7b 184 William Breward death (no age/trade); (3) Nottinghamshire Noble parish & poll comparisons (keep households distinct pending register checks): FreeREG distinguishes TWO separate June 29, 1812 John Noble baptisms — Edingley #736 (parents James & Ann; alongside James 1810 & Ann Sept. 7, 1817, labourer) vs. Southwell Minster #2928 (parents Thomas & Mary; alongside Ann 1814, farming man) — while excluding July 24, 1850 Wellow burial #396 (James Noble, age 17 — far too young to be Mary Ann’s father!); Feb. 24–25, 1846 South Nottinghamshire county poll book (Univ. of Nottingham pp. 53–61, p. 60 Southwell booth 2: Richard Noble, Southwell, voting H — surname comparison only; negative for James Noble & William/Stephen Dalton, county poll only and non-excluding); (4) 1841 Newark census (HO 107/868/6 f. 39 p. 28, Stodman St.: Mary Noble, 17, F.S., lacks Ann & parents — test candidate only); (5) Leicester directory sequence (1870–1884, Univ. of Leicester — Mary Ann unnamed; no licence transfer proved): Dec. 1870 LUL3020 p. 59 shows Miss Sarah Basford at 163 Upper Conduit St. & Wm. Walling at Tower Mill Inn (plus Alfred Noble, clerk, 157 — no kinship proved) immediately preceding Apr. 1871 census arrival of widowed Mary Ann at 163; 1875 LUL6007 p. 69 lists Mrs. Jno Tarry at 42 Tower Mill; 1878 Wright LRO9017 pp. 92–93 lists Thomas Spencer, weaver, at 163 after Gordon St. beside George Purdy 165 while John Morton holds 42 Tower Mill; Apr. 1880 Wright LRO9018 title/preface/pp. 75–76 (same edition as pp. 168 & 227 — count as one directory!) prints BOTH 163 Ths. Spencer & 42 Thos. Spencer, bhs, Tower Mill (stale entry or separate man — does not prove simultaneous occupancy); 1881 Kelly LUL2016 pp. 603 & 652 list Thomas Spencer, beer retailer, at 42 near 44 Midland Hotel (separating Wm. Merry at 163 BEFORE Gordon St. & Tom Spencer, tailor); Dec. 1883 Wright LRO9019 p. 88 shows Thos. Bachelor at 42 Tower Mill & John Holt at 163 without transfer date (candidate death Thomas Spencer 45, Q2 1882 Leicester 7a 121); (6) three competing Leicester death candidates (Mary Ann Spencer 48 Q2 1883, Mary Spencer 62 Q2 1886, Mary Spencer 74 Q4 1904); (7) daughter Mary Ann Dalton / David Whetstone leads (Leicester Q4 1872 7a 400 vs. Coventry Q1 1872 6d 542; 1874/75/80 births & 1920/28 deaths).',
      name: 'Mary Ann Noble',
      maidenName: 'Noble',
      nicknames: ['Mary Ann Dalton', 'Mary Ann Spencer'],
      dates: 'chr. Oct. 7, 1823 – post-1881',
      birthYear: 1823,
      birthPlace: 'Southwell, Nottinghamshire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Southwell-born daughter of farmer James Noble; married William Dalton (1845) & Thomas Spencer (1871)',
      summary: 'Baptized October 7, 1823 at Southwell Minster, Nottinghamshire (p. 117, #936), daughter of farmer James Noble and Ann. Married Newark millwright William Dalton on June 16, 1845 in Newark (signing by mark; naming father James Noble, farmer); enumerated with William in Newark (1851) and Leicester (1861, age 36, born Southwell, with 6-year-old son Walter). Widowed by 1871 at 163 Upper Conduit St., Leicester, where she later married Bedworth-born lodger Thomas Spencer (Q4 1871) and resided with him and Walter at 42 Upper Conduit St. in 1881.',
      tidbits: [
        {
          title: '1823 Southwell Baptism, 1845 Newark Marriage & 1871 Remarriage to Thomas Spencer',
          text: 'Southwell Minster baptism #936 (Oct. 7, 1823: Mary Ann, dr. of James & Ann Noble, Farmer) matches her June 16, 1845 Newark marriage (father James Noble, Farmer) and 1861 Leicester census birthplace ("Southwell"). After William Dalton’s death, she remarried Bedworth-born elastic weaver/beerhouse keeper Thomas Spencer in Leicester (Q4 1871).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/dalton-noble-1845-newark-marriage.jpg',
          thumb: 'sources/thumbs/dalton-noble-1845-newark-marriage.jpg',
          title: 'William Dalton & Mary Ann Noble — June 16, 1845 Newark Marriage (#22)',
          year: 1845,
          type: 'marriage',
          citation: 'Nottinghamshire, England, Church of England Marriages — Parish of Newark, 1845, p. 11, Entry 22 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61840/images/i1653483-00018',
          notes: 'Primary marriage return identifying Mary Ann Noble (full age, spinster, Newark) as daughter of farmer James Noble.',
          transcript: TR['dalton-noble-1845-newark-marriage.jpg']
        },
        {
          file: 'sources/walter-dalton-1871-uk-census.jpg',
          thumb: 'sources/thumbs/walter-dalton-1871-uk-census.jpg',
          title: 'Widowed Mary Ann Dalton with Walter (16) & Lodger Thomas Spencer — 1871 Census (Leicester)',
          year: 1871,
          type: 'census',
          citation: '1871 Census of England & Wales — St. Margaret, Leicester, RG 10/3270, f. 17, p. 27, 163 Upper Conduit St. (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7619/images/LEIRG10_3268_3271-0290',
          notes: 'Enumerates widowed Mary Ann Dalton (40, Newark) with children Maryann (23), Aaron (18), Walter (16) and Bedworth lodger Thomas Spencer (34).',
          transcript: TR['walter-dalton-1871-uk-census.jpg']
        },
        {
          file: 'sources/walter-dalton-1881-uk-census.jpg',
          thumb: 'sources/thumbs/walter-dalton-1881-uk-census.jpg',
          title: 'Thomas & Mary Ann Spencer with Stepson Walter Dalton (25) — 1881 Census (Leicester)',
          year: 1881,
          type: 'census',
          citation: '1881 Census of England & Wales — St. Margaret, Leicester, RG 11/3158, p. 27, 42 Upper Conduit St. (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7572/images/LEIRG11_3156_3159-0512',
          notes: 'Shows Mary Ann (49) remarried to Bedworth-born beerhouse keeper Thomas Spencer (44) with unmarried son Walter Dalton (25).',
          transcript: TR['walter-dalton-1881-uk-census.jpg']
        }
      ],
      sources: [
        { label: 'Southwell Minster Baptism #936 — Mary Ann Noble (Oct. 7, 1823, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/i1653553-00128' },
        { label: '1841 England Census Lead — Mary Noble (17, F.S., Stodman St., Newark, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8978/images/NTTHO107_867_869-0325' },
        { label: 'Newark Parish Marriage #22 — William Dalton & Mary Ann Noble (June 16, 1845, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61840/images/i1653483-00018' },
        { label: '1871 England Census — Mary Ann Dalton Household, Leicester (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7619/images/LEIRG10_3268_3271-0290' },
        { label: '1881 England Census — Thomas & Mary Ann Spencer Household, Leicester (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/7572/images/LEIRG11_3156_3159-0512' },
        { label: 'Leicester Directory Lead (Dec. 1870, LUL3020 Title, img 14086) — Spencer / Upper Conduit St. Context (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:14086/full/full/0/default.jpg' },
        { label: 'Leicester Directory Lead (Dec. 1870, LUL3020 p. 58, img 14145) — Upper Conduit St. Heading (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:14145/full/full/0/default.jpg' },
        { label: 'Leicester Directory Lead (Dec. 1870, LUL3020 p. 59, img 14146) — 163 Miss Sarah Basford & Tower Mill Wm. Walling (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:14146/full/1200,/0/default.jpg' },
        { label: 'Leicester Directory Lead (1875, LUL6007 Preface, img 14491) — Tower Mill Context (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:14491/full/1200,/0/default.jpg' },
        { label: 'Leicester Directory Lead (1875, LUL6007 p. 69, img 14557) — 42 Mrs. Jno Tarry, Tower Mill (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:14557/full/full/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1878, LRO9017 Title, img 6797) — Spencer Context (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:6797/full/full/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1878, LRO9017 p. 92, img 6886) — 163 Thomas Spencer, Weaver (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:6886/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1878, LRO9017 p. 93, img 6887) — 42 John Morton, Tower Mill (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:6887/full/full/0/default.jpg' },
        { label: 'Wright’s Leicestershire Directory Lead (1880, LRO9018 Title, img 10804) — Dates pp. 168 & 227 (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10804/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicestershire Directory Lead (Apr. 1880, LRO9018 Preface, img 10806) — Publication Date (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10806/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicestershire Directory Lead (1880, LRO9018 p. 75, img 10914) — Upper Conduit St. Heading (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:10914/full/full/0/default.jpg' },
        { label: 'Wright’s Leicestershire Directory Lead (1880, LRO9018 p. 76, img 10915) — Both 163 Ths. Spencer & 42 Tower Mill (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10915/full/1200,/0/default.jpg' },
        { label: 'Leicester Directory (LRO9018, p. 168) — Thomas Spencer, Tower Mill, 42 Upper Conduit St. (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/11007' },
        { label: 'Leicester Directory (LRO9018, p. 227) — Trade List: Thomas Spencer, Tower Mill (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/11066' },
        { label: 'Kelly’s Leicestershire Directory Lead (1881, LUL2016 Title, img 17373) — Edition Date (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17373/full/1200,/0/default.jpg' },
        { label: 'Kelly’s Leicestershire Directory Lead (1881, LUL2016 p. 603, img 17521) — 42 Thomas Spencer, Beer Retailer vs. 163 Merry (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17521/full/1200,/0/default.jpg' },
        { label: 'Kelly’s Leicestershire Directory Lead (1881, LUL2016 p. 652, img 17570) — Alpha List: Thomas Spencer, 42 Upper Conduit St. (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17570/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1883–84, LRO9019 Title, img 11524) — Post-Spencer Transition (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11524/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (Dec. 1883, LRO9019 Preface, img 11526) — Publication Date (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11526/full/1200,/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1883–84, LRO9019 p. 87, img 11632) — Upper Conduit St. Heading (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:11632/full/full/0/default.jpg' },
        { label: 'Wright’s Leicester Directory Lead (1883–84, LRO9019 p. 88, img 11633) — 42 Thos. Bachelor, Tower Mill & 163 John Holt (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p15407coll9:11633/full/full/0/default.jpg' },
        { label: 'Leicestershire Record Office Searchable Databases — City Licensing Indexes CD 5 (1873–1936)', url: 'https://www.recordoffice.org.uk/resources/searchable-databases/' },
        { label: 'FreeREG Lead — St. Wulfram, Grantham (Little Gonerby): William B. Dalton (1846/47) & Mary Ann (1848)', url: 'https://www.freereg.org.uk/search_records/5ed2d2eff493fd3ff0a8134e/william-b-dalton-baptism-lincolnshire-grantham-1846-04-12' },
        { label: 'FreeREG Lead — Edingley #736 vs. Southwell #2928: Two Distinct June 29, 1812 John Noble Baptisms & Excluded 1850 Wellow Burial', url: 'https://www.freereg.org.uk/search_records/684e4e26865574398b9d8eb4/john-noble-baptism-nottinghamshire-edingley-1812-06-29' },
        { label: 'FreeREG Lead — Newark St. Mary Magdalene Baptisms 9386 & 9793: Elizabeth Noble Breward (May 23, 1847) & Elizabeth Breward (Jan. 3, 1849), Father William, Gardener', url: 'https://www.freereg.org.uk/search_records/684e9a5b865574398bbb7197/elizabeth-noble-breward-baptism-nottinghamshire-newark-1847-05-23' },
        { label: 'South Nottinghamshire County Poll Book Lead (Feb. 24–25, 1846, pp. 53–61 / p. 60) — Richard Noble Southwell Check & Negative James Noble/Dalton Check (Univ. of Nottingham)', url: 'https://turningthepages.nottingham.ac.uk/ttpapplication/bookdata/books/7c8854e5-ef94-4b7f-b96c-49a8e432aafc/sl_med/Poll_Book_1846_med_p61.png' },
        { label: 'FreeBMD England & Wales Civil Registration Index — 1841–57 Vreward/Breward (1841B3 Negative Check, 1847/48/49/57), Grantham, Spencer & Whetstone Leads', url: 'https://images.freebmd.org.uk/cgi/choose.pl' },
        { label: 'Nottinghamshire Archives Parish Register List (Aug. 2022, pp. 85–87, 149–150) — Newark PR 27261–27286 & Southwell PR 29746 (Lead)', url: 'https://www.inspireculture.org.uk/documents/2780/Ancestry_PRs_all_25_Aug_2022.pdf#page=87' }
      ]
    },
    {
      id: 'william-bradbury',
      nextLookups: [
        "Inspect Warwickshire County Record Office DR0225/17 burials (to test All Saints Bedworth 1816, 1817 & 1823 ageless William Bradbury burials before fixing the 1814 vs. 1818 baptism), Q1 1890 Leicester death certificate (7a 149/158, age 76), St. Margaret Leicester parish/borough rate books & numbered valuation/Goad insurance plans (DE 3114 / DE 4702: 91 Church Gate 1880–81 William Bradbury vs. William Boothby; 72 Metcalf St. 1884–87 Charles Hutchinson -> Bradbury; 70–72 Metcalf & Lead St. corner 1891–92), Leicester Mercury negative register, Leicester Co-op staffing minutes for Branches 4 & 15 (1883–89), Samuel’s Jan. 21, 1849 civil birth registration, and daughter Emma’s 1859 Foleshill (6d 368) birth & 1881 Leicester marriage certificates."
      ],
      chartNotes: 'Verified by Aug. 21, 1836 Bedworth parish marriage (#610 to Emma Beasley; NANWFHS index prints "Beesley" vs. original register "Beasley"), primary Bedworth baptisms for Libra (Feb. 26, 1837 #513, Collier), Eliza Anne / William / Samuel (June 10–11, 1855 #4331/#4336/#4337, Miner, retrospective DOBs), and Emma (Sept. 4, 1859 #3250, Miner), plus 1841–1881 Bedworth/Leicester censuses. Baptism-selection caution (index lead cited only): All Saints Bedworth records three ageless William Bradbury burials in 1816, 1817, and 1823 — inspect DR0225/17 before fixing 1814 vs. 1818 baptism. Leicester directory & namesake audit (1870–1895, Univ. of Leicester Special Collections, cited only — same-edition street/commercial/trade lists share one source): (1) 91 Church Gate shopkeeper — Dec. 1870 p. 23 beside tailor John Grainger at 89 (matching 1871 census; p. 77 separates boot mfr Wm. Bradbury at 10 Church Gate / 44 Jewry Wall & editor Stephen Henry Bradbury), 1875 p. 28, 1876 Post Office p. 404 & 1877 Gazetteer p. 425 (both directly beneath separate bootmaker William Bradbury at 49 Burley’s Lane; also separate provision/beer retailer Samuel Bradbury), 1878 p. 118, & 1880 Wright p. 101 / trade p. 233 (no beer-retailer star beside William vs. star on Samuel at 44 East Bond St. — directory notation only, no licence proof); Kelly’s Aug. 1881 (preface + pp. 571 & 622) already lists William Boothby at 91 Church Gate while 49 Burley’s Lane bootmaker stays separate (so 1883–84 Wright p. 125 listing Robert Claricoate at 91 does NOT establish a direct Bradbury->Claricoate transfer); (2) 56 Syston St. — 1880 Wright pp. 72–73 place Henry Kenney at 56 & John Carr at 58 before the 1881 census places William & Emma at 56 beside Carr at 58, and 1883–84 pp. 84–85 show David Cubitt at 56 beside Carr 58, Brown 60 & possible son Edward Bradbury 55; (3) 72 Metcalf St. & Lead St. corner context — 1881 Kelly p. 590 & 1883–84 Wright p. 60 place Charles Hutchinson at 72 beside cowkeeper Thomas Smith at 66 before 1887–88 Wright pp. 67/125/280 & 1889–90 Wright pp. 68/125/287 (no extra beer/milk/greengrocery marks; IMPORTANT: Wright’s 1889–90 preface is dated Oct. 19, 1889, predating Q1 1890 death — do NOT infer 1890 survival from the edition range!); Kelly’s 1891 street p. 646 (north-east side jumping 38 -> 72 "William Bradbury, grocer"), business p. 689 & trade p. 940 are three views of ONE lagged edition conflicting with widowed Emma at 70 on 1891 census day and cannot prove William was still alive, before Wright 1892 switches 72 Metcalf to Mrs Emma Bradbury and Kelly 1895 p. 162 lists Godfrey Thos. Grewcock; adjoining Lead St. shops (1889–90 p. 61, 1891 p. 641, 1892 p. 60) and a pre-1950s Leicester Mercury photo of the Metcalf/Lead junction reproduced in Leicester City Council’s Feb. 2020 Belgrave Gateway report (p. 13 top left) provide street setting ONLY (no proof of Bradbury ownership, house number, or exact year; no publication rights assumed); (4) THREE DISTINCT WILLIAM BRADBURYS SEPARATED: keep Metcalf shopkeeper separate from (a) Oxford St. boot factor living privately at 11 Filbert St. (1891 Kelly p. 668 matching 1889–90 p. 125; 1883–84 p. 118 boot mfr struck through), and (b) Co-op store keeper / manager William Bradbury — Upper Brown St. in 1883–84 p. 118 (not repeated on street p. 86; Branch 4 at 20 Upper Brown St. under Henry Buckley in 1880 p. 74 [unrelated Flint, Bradbury & Fletcher elastic web], unnamed 1887–88 p. 93, Arthur Branson 1889–90 p. 16) and Co-op Branch 15 at 83 Belgrave Gate in 1887–88 p. 14 (succeeded by Edward / Wm. Edw. Bott in 1889–90 p. 9 — no proof of transfer, kinship, or identity with Metcalf grocer; also exclude 1869 London Gazette Samuel/Thomas/Joseph mining bankruptcy).',
      name: 'William Bradbury',
      dates: 'c. 1814 – 1890',
      birthYear: 1814,
      deathYear: 1890,
      birthPlace: 'Bedworth, Warwickshire, England',
      deathPlace: 'Leicester, Leicestershire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Bedworth coal miner (m. Emma Beasley Aug. 21, 1836); later moved to St. Margaret, Leicester',
      summary: 'Born circa 1814 in Bedworth, Warwickshire, England. Married Emma Beasley by banns at Bedworth Parish Church on August 21, 1836 (#610, both signing by mark). Worked as a coal miner in Bedworth (1841, 1851, and 1861 censuses at The Grove; recorded as "Miner" on daughter Emma’s March 16 / Sept. 4, 1859 Bedworth baptism #3250) before moving with his family to St. Margaret, Leicester by 1871–1881; indexed dying in Leicester in Q1 1890 (age 76).',
      tidbits: [
        {
          title: '1836 Bedworth Marriage, 1859 Baptism & Bedworth → Leicester Migration',
          text: 'Bedworth marriage #610 (Aug. 21, 1836), Bedworth baptism #3250 (1859), and the 1841–1881 English censuses (Bedworth The Grove in 1861, coal miner age 46; St. Margaret Leicester 1871–1881) directly prove the Bedworth Bradbury–Beasley household and explain how daughter Emma met Walter Dalton in Leicester.',
          confidence: 'verified'
        },
        {
          title: 'Additional Bedworth Baptisms (1837 & 1855) & Leicester Shopkeeper Directories (1875–1891)',
          text: 'Primary Warwickshire parish entries add four earlier children of William & Emma Bradbury of Bedworth (no maternal maiden surname): Feb. 26, 1837 (#513, Collier) baptizes "Libra" (distinct initial L, preserved without altering to Eliza/Elizabeth; matches 4-year-old in 1841), and June 10–11, 1855 (#4331, #4336, #4337, Miner) record retrospective birth dates for Eliza Anne (b. Feb. 19, 1854), William (b. Aug. 2, 1846), and Samuel (b. Jan. 21, 1849; adjacent Beesley baptism #4332 is not proof of kinship). Leicester directory leads (1875–1891, Univ. of Leicester, cited only) track shopkeeper William Bradbury at 91 Church Gate (1875, 1878, 1880 — distinct from boot maker William at 49 Burley Lane), corroborate 56 Syston St. in 1881 via 1883–84 neighbors John Carr (58) & Charles Brown (60) near Edward Bradbury (55), and place shopkeeper William at 72 Metcalf St. in 1887–88 and 1889–90 (still printed in Kelly’s 1891 due to directory lag, before 1892 lists Mrs Emma Bradbury at 72 Metcalf beside cowkeeper Thomas Smith at 66).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/bradbury-beasley-1836-bedworth-marriage.jpg',
          thumb: 'sources/thumbs/bradbury-beasley-1836-bedworth-marriage.jpg',
          title: 'William Bradbury & Emma Beasley — Aug. 21, 1836 Bedworth, Warwickshire Marriage (#610)',
          year: 1836,
          type: 'marriage',
          citation: 'Warwickshire, England, Church of England Marriages — Parish of Bedworth, 1836, p. 204, Entry 610 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2445/images/4290980_00662',
          notes: 'Primary parish register recording the Aug. 21, 1836 marriage by banns of William Bradbury (bachelor) and Emma Beasley (spinster), both of Bedworth.',
          transcript: TR['bradbury-beasley-1836-bedworth-marriage.jpg']
        },
        {
          file: 'sources/emma-bradbury-1859-bedworth-baptism.jpg',
          thumb: 'sources/thumbs/emma-bradbury-1859-bedworth-baptism.jpg',
          title: 'Emma Bradbury — Mar. 16 / Sept. 4, 1859 Bedworth Baptism (#3250)',
          year: 1859,
          type: 'birth',
          citation: 'Warwickshire, England, Church of England Baptisms — Parish of Bedworth, 1859, Entry No. 3250 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2446/images/4290980_00122',
          notes: 'Records William Bradbury (Miner, Bedworth) and wife Emma as parents of daughter Emma, born March 16, 1859.',
          transcript: TR['emma-bradbury-1859-bedworth-baptism.jpg']
        }
      ],
      sources: [
        { label: 'Bedworth Parish Marriage #610 — William Bradbury & Emma Beasley (Aug. 21, 1836, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2445/images/4290980_00662' },
        { label: 'Bedworth Parish Baptism #513 — Libra, Child of William & Emma Bradbury, Collier (Feb. 26, 1837, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2446/images/4290979_00334' },
        { label: 'Bedworth Parish Baptisms #4331/#4336/#4337 — Eliza Anne, William & Samuel Bradbury (June 10–11, 1855, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2446/images/4290980_00024' },
        { label: 'Bedworth Parish Baptism #3250 — Emma Bradbury (Mar. 16 / Sept. 4, 1859, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2446/images/4290980_00122' },
        { label: '1861 England Census — William & Emma Bradbury, Bedworth (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8767/images/WARRG9_2197_2199-0537' },
        { label: 'NANWFHS All Saints Bedworth Index — 1816/1817/1823 William Bradbury Burials Caution & 1836 "Beesley" Variant', url: 'https://nanwfhs.org.uk/bedworth-all-saints/' },
        { label: 'Dec. 1870 Leicester Directory (p. 23) — Wm. Bradbury, Shopkeeper, 91 Church Gate Beside John Grainger (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:14110/full/1200,/0/default.jpg' },
        { label: 'Dec. 1870 Leicester Directory (p. 77) — Separating 10 Church Gate / 44 Jewry Wall Boot Mfr Namesake (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:14164/full/1200,/0/default.jpg' },
        { label: '1875 Leicester Directory (p. 28) — William Bradbury, Shopkeeper, 91 Church Gate (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/14516' },
        { label: '1876 Post Office Directory (p. 404) — 91 Church Gate vs. 49 Burley’s Lane Bootmaker (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:7964/full/1350,/0/default.jpg' },
        { label: '1877 Gazetteer & Directory (p. 425) — Two William Bradburys & Distinct Stephen Henry / Samuel (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:13614/full/1350,/0/default.jpg' },
        { label: '1878 Leicester Directory (p. 118) — 91 Church Gate vs. 49 Burley Lane Namesake (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/6912' },
        { label: '1880 Leicester Directory (p. 101) — William Bradbury, 91 Church Gate (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/10940' },
        { label: '1880 Wright’s Directory (p. 233) — Shopkeepers Trade Symbols Key, 91 Church Gate (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11072/full/1350,/0/default.jpg' },
        { label: '1880 Wright’s Directory (p. 72) — Syston Street Heading Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10911/full/1350,/0/default.jpg' },
        { label: '1880 Wright’s Directory (p. 73) — Henry Kenney (56) & John Carr (58) Syston St. Before 1881 Census (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10912/full/1280,/0/default.jpg' },
        { label: '1880 Wright’s Directory (p. 74) — Co-op Branch 4 (Henry Buckley, Upper Brown St.) & Flint, Bradbury & Fletcher (Namesake Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10913/full/1370,/0/default.jpg' },
        { label: '1881 Kelly’s Directory (Aug. 1881 Preface) — Dating Volume Relative to Census (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17374/full/1050,/0/default.jpg' },
        { label: '1881 Kelly’s Directory (p. 571) — William Boothby Succeeding at 91 Church Gate (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17489/full/1210,/0/default.jpg' },
        { label: '1881 Kelly’s Directory (p. 622) — Boothby at 91 Church Gate & Separate Bradbury at 49 Burley’s Lane (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17540/full/1200,/0/default.jpg' },
        { label: '1881 Kelly’s Directory (p. 590) — Prior Shopkeeper Charles Hutchinson at 72 Metcalf St. (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17508/full/1200,/0/default.jpg' },
        { label: '1883–84 Leicester Directory (p. 60) — Charles Hutchinson (72) & Cowkeeper Thomas Smith (66) Metcalf St. (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11605/full/1160,/0/default.jpg' },
        { label: '1883–84 Leicester Directory (pp. 84–85) — 55–60 Syston St. Comparison (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/11629' },
        { label: '1883–84 Wright’s Directory (p. 86) — Upper Brown St. Street List Context (Namesake Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11631/full/1370,/0/default.jpg' },
        { label: '1883–84 Wright’s Directory (p. 118) — Separate Co-op Store Keeper Wm. Bradbury (Upper Brown St.) & Boot Mfr Struck (Namesake Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11663/full/1370,/0/default.jpg' },
        { label: '1883–84 Leicester Directory (p. 125) — Robert Claricoate at 91 Church Gate After Boothby (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11670/full/1160,/0/default.jpg' },
        { label: '1887–88 Wright’s Directory (p. 14) — Separate Co-op Branch 15 Manager William Bradbury, 83 Belgrave Gate (Namesake Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:23975/full/1190,/0/default.jpg' },
        { label: '1887–88 Leicester Directory (p. 67) — William Bradbury, 72 Metcalf St. (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/24028' },
        { label: '1887–88 Wright’s Directory (p. 93) — Co-op Branch 4 at 20 Upper Brown St., Unnamed Manager (Namesake Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:24054/full/1110,/0/default.jpg' },
        { label: '1887–88 Wright’s Directory (p. 280) — Wm. Bradbury Under Shopkeepers, 72 Metcalf St. (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:24244/full/1280,/0/default.jpg' },
        { label: '1889–90 Wright’s Directory (Oct. 19, 1889 Preface) — Predates 1890 Death Candidate (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10198/full/1140,/0/default.jpg' },
        { label: '1889–90 Wright’s Directory (p. 9) — Edward Bott Succeeding at Co-op Branch 15, 83 Belgrave Gate (Namesake Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10224/full/1210,/0/default.jpg' },
        { label: '1889–90 Wright’s Directory (p. 16) — Arthur Branson Managing Co-op Branch 4, 20 Upper Brown St. (Namesake Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10231/full/1300,/0/default.jpg' },
        { label: '1889–90 Wright’s Directory (p. 61) — Lead Street Neighboring Shops Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10276/full/1230,/0/default.jpg' },
        { label: '1889–90 Leicester Directory (p. 68) — William Bradbury, 72 Metcalf St. (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/10283' },
        { label: '1889–90 Wright’s Directory (p. 287) — William Bradbury Trade Listing, 72 Metcalf St. (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10502/full/1350,/0/default.jpg' },
        { label: '1891 Kelly’s Directory (p. 641) — Nearby Lead Street Shopkeepers Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:20640/full/1370,/0/default.jpg' },
        { label: '1891 Kelly’s Directory (p. 646) — Metcalf St. Street List: William Bradbury, Grocer, 72 [Same-Edition Lag] (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:20645/full/1220,/0/default.jpg' },
        { label: '1891 Kelly’s Directory (p. 668) — Separate Private Listing: William Bradbury, 11 Filbert St. [Boot Factor Home] (Namesake Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:20667/full/1300,/0/default.jpg' },
        { label: '1891 Kelly’s Directory (p. 689) — William Bradbury, 72 Metcalf St. [Directory Lag] (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/20688' },
        { label: '1892 Wright’s Directory (p. 60) — Adjoining Lead Street Shops Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:9554/full/1290,/0/default.jpg' },
        { label: '1895 Kelly’s Leicester Directory (p. 162) — Godfrey Thos. Grewcock Succeeding at 72 Metcalf St. (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:9031/full/1200,/0/default.jpg' },
        { label: 'Leicester City Council Belgrave Gateway Draft Report (Feb. 2020, p. 13) — Pre-1950s Leicester Mercury Photo of Metcalf & Lead Junction [Setting Only, Lead]', url: 'https://consultations.leicester.gov.uk/communications/urban-planning/user_uploads/ca---belgrave-road-gateway.pdf#page=13' }
      ]
    },
    {
      id: 'emma-beasley',
      nextLookups: [
        "Inspect Nuneaton St. Nicolas parish baptisms (c. 1818–1820) for Emma Beasley’s parents (keep May 30, 1819 Brinklow baptism of Emma Basley, dau. of cabinet maker Thomas & Mary Basley, strictly separate as an unproved candidate), test Leicester rate books & numbered valuation/Goad plans (DE 3114 / DE 4702: 91 Church Gate 1880–81, 72 Metcalf 1884–87, 70–72 Metcalf & Lead St. junction 1891–92), check the Leicester Mercury negative register for the Metcalf/Lead corner frame, and verify her Q1 1892 Leicester death certificate (age 72) plus daughter Emma’s 1859 Foleshill (6d 368) birth certificate."
      ],
      chartNotes: 'Verified by Aug. 21, 1836 Bedworth parish marriage (#610; NANWFHS index prints "Beesley" vs. original register "Beasley"), primary Bedworth baptisms naming William & Emma Bradbury (1837 Libra #513; 1855 Eliza Anne/William/Samuel #4331/#4336/#4337; 1859 Emma #3250), and 1841–1891 Bedworth/Leicester censuses (1861 Bedworth census gives Nuneaton, Warwickshire birthplace & silk-winder trade; widowed grocer/employer at 70 Metcalf St., Leicester in 1891 [4 rooms, servant Mary Elliott born Bedworth] beside Thomas Smith at 66 and 3 shoe-hand boarders at 72). Leicester directory & corner-setting audit (Univ. of Leicester & Leicester City Council, cited only — same-edition street/commercial/trade lists share one source): Dec. 1870 p. 23 places William at 91 Church Gate beside tailor John Grainger at 89 (matching 1871 census), while Aug. 1881 Kelly (preface + pp. 571/622) shows William Boothby at 91 Church Gate (preceding Robert Claricoate in 1883–84 p. 125) and 1880 Wright pp. 72–73 place Henry Kenney (56) & John Carr (58) on Syston St. before William & Emma’s 1881 census return at 56 Syston; 1881 Kelly p. 590 & 1883–84 Wright p. 60 show Charles Hutchinson at 72 Metcalf beside Thomas Smith at 66 prior to Bradbury occupancy; Kelly’s 1891 street p. 646 (north-east side jumping 38 -> 72 "William Bradbury, grocer"), business p. 689 & trade p. 940 are one lagged edition conflicting with widowed Emma at 70 on census day; Wright’s 1892 directory (pp. 68, 126, trade key p. 311 & p. 312 "Bradbury Mrs. Em., 72 Metcalf st." without extra trade symbols — preserve 70 vs. 72 difference; 1892 preface cannot prove survival into 1892!) precedes Kelly’s 1895 p. 162 listing successor Godfrey Thos. Grewcock at 72 Metcalf (d. candidate Q1 1892). Adjoining Lead St. shop lists (1889–90 p. 61, 1891 p. 641, 1892 p. 60) and a pre-1950s Leicester Mercury photograph of the Metcalf St. & Lead St. junction reproduced in Leicester City Council’s Feb. 2020 Belgrave Gateway report (p. 13 top left) supply neighborhood setting ONLY (no proof of Bradbury ownership, house number, or exact date; no publication rights assumed). Caveated baptism lead (cited only): May 30, 1819 Brinklow baptism of Emma, dau. of Thomas & Mary Basley (Cabinet Maker, p. 32 no. 14) diverges in surname/abode and shows no Bedworth link.',
      name: 'Emma Beasley',
      maidenName: 'Beasley',
      dates: 'c. 1819 – 1892',
      birthYear: 1819,
      deathYear: 1892,
      birthPlace: 'Nuneaton / Bedworth, Warwickshire, England',
      deathPlace: 'Leicester, Leicestershire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'verified',
      tagline: 'Warwickshire silk winder (b. Nuneaton); married William Bradbury in Bedworth Aug. 21, 1836',
      summary: 'Born circa 1819 in Nuneaton, Warwickshire, England (per the 1861 Bedworth census, age 42, silk winder). Married Bedworth coal miner William Bradbury by banns on August 21, 1836 (#610), raised their children in Bedworth (including daughter Emma, born March 16, 1859) and St. Margaret, Leicester (1871–1891, widowed by April 1891), and died in Leicester in Q1 1892 (age 72).',
      tidbits: [
        {
          title: '1861 Bedworth Census Records Nuneaton Birthplace & Silk-Winding Household',
          text: 'At The Grove, Bedworth in 1861 (RG 9/2199, p. 14), Emma (42, born Nuneaton) worked as a silk winder alongside daughters Sarah H. (17) and sons William (14) & Samuel (12) as silk throwsters, while 2-year-old daughter Emma was the youngest of six children at home.',
          confidence: 'verified'
        },
        {
          title: '1837/1855 Bedworth Baptisms, 1892 "Mrs Emma Bradbury" Shop & 1819 Brinklow Test Lead',
          text: 'Primary Bedworth parish baptisms name William & Emma Bradbury for Libra (Feb. 26, 1837 #513) and retrospectively for Eliza Anne (b. Feb. 19, 1854), William (b. Aug. 2, 1846), and Samuel (b. Jan. 21, 1849; bap. June 10–11, 1855 #4331/#4336/#4337; no maternal maiden surname; adjacent Beesley entry #4332 does not prove kinship). In Leicester, Wright’s 1892 directory (pp. 68 & 126, cited only) changes the 72 Metcalf St. shopkeeper entry from William to "Mrs Emma Bradbury" beside cowkeeper Thomas Smith at 66 — matching the 1891 census where widowed grocer Emma appears at 70 Metcalf with boarders at 72 (preserve the 70 vs. 72 difference; 1883–84 pp. 84–85 also confirm her 1881 Syston St. neighbors). A May 30, 1819 Brinklow baptism for Emma, daughter of cabinet maker Thomas & Mary Basley (p. 32 no. 14), is retained strictly as an unproved test lead because neither surname nor abode matches Nuneaton/Beasley.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/bradbury-beasley-1836-bedworth-marriage.jpg',
          thumb: 'sources/thumbs/bradbury-beasley-1836-bedworth-marriage.jpg',
          title: 'William Bradbury & Emma Beasley — Aug. 21, 1836 Bedworth, Warwickshire Marriage (#610)',
          year: 1836,
          type: 'marriage',
          citation: 'Warwickshire, England, Church of England Marriages — Parish of Bedworth, 1836, p. 204, Entry 610 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2445/images/4290980_00662',
          notes: 'Primary parish register verifying Emma Beasley’s marriage by banns to William Bradbury on Aug. 21, 1836 in Bedworth.',
          transcript: TR['bradbury-beasley-1836-bedworth-marriage.jpg']
        },
        {
          file: 'sources/emma-bradbury-1859-bedworth-baptism.jpg',
          thumb: 'sources/thumbs/emma-bradbury-1859-bedworth-baptism.jpg',
          title: 'Emma Bradbury — Mar. 16 / Sept. 4, 1859 Bedworth Baptism (#3250)',
          year: 1859,
          type: 'birth',
          citation: 'Warwickshire, England, Church of England Baptisms — Parish of Bedworth, 1859, Entry No. 3250 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2446/images/4290980_00122',
          notes: 'Names parents William & Emma Bradbury for daughter Emma (born March 16, 1859, Bedworth).',
          transcript: TR['emma-bradbury-1859-bedworth-baptism.jpg']
        }
      ],
      sources: [
        { label: 'Bedworth Parish Marriage #610 — William Bradbury & Emma Beasley (Aug. 21, 1836, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2445/images/4290980_00662' },
        { label: 'Caveated Lead — Brinklow Baptism #14: Emma Basley, Dau. of Thomas & Mary Basley (May 30, 1819, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2446/images/4291028_00127' },
        { label: 'Bedworth Parish Baptism #513 — Libra, Child of William & Emma Bradbury (Feb. 26, 1837, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2446/images/4290979_00334' },
        { label: 'Bedworth Parish Baptisms #4331/#4336/#4337 — Eliza Anne, William & Samuel Bradbury (June 10–11, 1855, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2446/images/4290980_00024' },
        { label: 'Bedworth Parish Baptism #3250 — Emma Bradbury (Mar. 16 / Sept. 4, 1859, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2446/images/4290980_00122' },
        { label: '1861 England Census — William & Emma Bradbury, Bedworth (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8767/images/WARRG9_2197_2199-0537' },
        { label: '1880 Wright’s Directory (p. 72) — Syston Street Heading Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10911/full/1350,/0/default.jpg' },
        { label: '1880 Wright’s Directory (p. 73) — Henry Kenney (56) & John Carr (58) Syston St. Before 1881 Census (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10912/full/1280,/0/default.jpg' },
        { label: '1881 Kelly’s Directory (Aug. 1881 Preface) — Dating Volume Relative to Census (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17374/full/1050,/0/default.jpg' },
        { label: '1881 Kelly’s Directory (p. 571) — William Boothby Succeeding at 91 Church Gate (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17489/full/1210,/0/default.jpg' },
        { label: '1881 Kelly’s Directory (p. 622) — Boothby at 91 Church Gate & Separate Bradbury at 49 Burley’s Lane (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17540/full/1200,/0/default.jpg' },
        { label: '1881 Kelly’s Directory (p. 590) — Prior Shopkeeper Charles Hutchinson at 72 Metcalf St. (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:17508/full/1200,/0/default.jpg' },
        { label: '1883–84 Leicester Directory (p. 60) — Charles Hutchinson (72) & Cowkeeper Thomas Smith (66) Metcalf St. (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11605/full/1160,/0/default.jpg' },
        { label: '1883–84 Leicester Directory (pp. 84–85) — 55–60 Syston St. Comparison (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/11630' },
        { label: '1883–84 Leicester Directory (p. 125) — Robert Claricoate at 91 Church Gate After Boothby (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:11670/full/1160,/0/default.jpg' },
        { label: '1889–90 Wright’s Directory (p. 61) — Lead Street Neighboring Shops Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:10276/full/1230,/0/default.jpg' },
        { label: '1891 Kelly’s Directory (p. 641) — Nearby Lead Street Shopkeepers Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:20640/full/1370,/0/default.jpg' },
        { label: '1891 Kelly’s Directory (p. 646) — Metcalf St. Street List: William Bradbury, Grocer, 72 [Same-Edition Lag] (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:20645/full/1220,/0/default.jpg' },
        { label: '1892 Wright’s Directory (p. 60) — Adjoining Lead Street Shops Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:9554/full/1290,/0/default.jpg' },
        { label: '1892 Leicester Directory (p. 68) — Mrs Emma Bradbury, 72 Metcalf St. (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/9562' },
        { label: '1892 Leicester Directory (p. 126) — Mrs Emma Bradbury, Shopkeeper, 72 Metcalf St. (Univ. of Leicester)', url: 'https://leicester.contentdm.oclc.org/digital/collection/p15407coll9/id/9620' },
        { label: '1892 Wright’s Directory (p. 311) — Shopkeepers Trade Key Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:9803/full/1210,/0/default.jpg' },
        { label: '1892 Wright’s Directory (p. 312) — Mrs Em. Bradbury Trade Entry, 72 Metcalf St. (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:9804/full/1350,/0/default.jpg' },
        { label: '1895 Kelly’s Leicester Directory (p. 162) — Godfrey Thos. Grewcock Succeeding at 72 Metcalf St. (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:9031/full/1200,/0/default.jpg' },
        { label: 'Leicester City Council Belgrave Gateway Draft Report (Feb. 2020, p. 13) — Pre-1950s Leicester Mercury Photo of Metcalf & Lead Junction [Setting Only, Lead]', url: 'https://consultations.leicester.gov.uk/communications/urban-planning/user_uploads/ca---belgrave-road-gateway.pdf#page=13' },
        { label: 'Dec. 1870 Leicester Directory (p. 23) — Wm. Bradbury, 91 Church Gate Beside John Grainger (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p15407coll9:14110/full/1200,/0/default.jpg' },
        { label: 'NANWFHS All Saints Bedworth Index — 1836 "Beesley" Variant vs. Original "Beasley"', url: 'https://nanwfhs.org.uk/bedworth-all-saints/' }
      ]
    },
    {
      id: 'allen-pratt',
      nextLookups: [
        "Because primary 1843 Chelsea Birth p. 179, 1864 Chelsea Directory pp. 65–66 (Geo. W. boarding at Wm. Pratt’s 129 Broadway vs. Allen at 84 Williams), and 1868 Chelsea Marriage #72 prove George W. C. Pratt’s parents were William & Phebe A. Pratt, trace brother William Pratt (b. Scituate 1812, son of Thomas & Lucy Turner) to preserve the Scituate/Phinehas Pratt connection accurately.",
        "Obtain Suffolk County Probate packet #89243 (Allen Pratt, will, 1892 — Suffolk Probate Index Vol. III p. 52) to verify heirs and the transfer of 76 & 104 Williams St. to widow Oriann Pratt; locate Chelsea City Clerk Ward Two original 1864 election returns (charter p. 172 requires inspectors to sign returns; check Mass. Archives SC1/198X state Senate returns & SC1/191X JP expiration notices — SC1/197X lacks 1864) for Allen’s autograph; and check pre-1852 Chelsea town appointment minutes."
      ],
      chartNotes: 'Chelsea marriage p. 149 verifies Feb. 23, 1843 marriage to Oriann Lawrence (correcting Baldwin 1916 p. 395 Feb. 25 transcription; Baldwin also prints separate Apr. 9, 1848 Chelsea marriage of Parker Lawrence, 31, son of Josiah of Epping, NH, & Sally — do NOT equate Sally with Sarah La Bree or assign sibling without Epping/civil verification!). Chelsea directories, municipal accounts & Bromley/Hopkins property atlases document his full career: Feb. 1846 Chelsea accounts lead (A. Pratt $15.50 Williams St. steps; funeral charges under A. Bowen; O. Pratt highway work NOT Oriann); 1848 Walnut St. & 1852–53 Chelsea carpenter/town undertaker (1853 MA Register pp. 204–205 lists Allen & Samuel Pratt plus Parker Lawrence — shared trade/town proves no kinship); 1864 Chelsea Municipal Register (scanned — Elective Officers p. 152 naming Allen Pratt Ward Two Election Inspector under Warden Edwin C. Barnes & Clerk Mark Graves, with p. 172 requiring inspectors to sign returns to the City Clerk — new autograph target!); 1864 Chelsea Directory pp. 65–66 (scanned — Allen Pratt, carpenter, 135 Broadway, house 84 Williams, cleanly separated from carpenter Geo. W. Pratt boarding at Wm. Pratt’s 129 Broadway!); 1869 Real Estate Agent at 133 Broadway (MA Register Vol. I p. 344 — distinct from 135 Broadway in 1864) & 1869/1872/1874/1878–79 Chelsea Justice of the Peace & Real Estate Agent (1874 MA Register pp. 66 & 548); 1874 Hopkins Plate C & 1886 Bromley Plate A (scanned — 76 & 104 Williams / Pine St.; keep Plate G "A. Pratt" on John St. unattributed); 1886 auditor Poor-account landlord rent $32; caveated 1888 Luce & Bridge $462 tax assessment; Chelsea death #14 (Jan. 4, 1892, age 77y 3m 28d, Scituate, parents Thomas & Lucy Turner) & Suffolk Probate Index Vol. III p. 52 (Will #89243). Note: 1846–48 Town accounts/officers list Abel Bowen & Stephen Smith as undertakers while Allen is a carpenter — keeping the 1910 press "first undertaker" claim unverified. HOWEVER, primary 1843 birth, 1850–60 censuses, 1864 Chelsea Directory & 1868 marriage prove George W. Pratt belonged to William & Phebe A. Pratt’s household, NOT Allen & Oriann!',
      name: 'Allen Pratt',
      nicknames: ['C. Allen Pratt'],
      dates: 'Sept. 8, 1814 – Jan. 4, 1892',
      birthYear: 1814,
      deathYear: 1892,
      birthPlace: 'Scituate, MA',
      deathPlace: 'Chelsea, MA',
      branch: 'wormelle',
      generation: 5,
      status: 'conflict',
      tagline: 'Scituate-born Chelsea undertaker, real estate agent & JP (d. Jan. 4, 1892); DISPROVED as father of George W. Pratt',
      summary: 'Born in Scituate, Massachusetts (parents Thomas Pratt and Lucy Turner per Chelsea death register #14, Jan. 4, 1892, age 77y 3m 28d; Boston Globe notice prints "C. Allen Pratt, 77y 3m 27d"). Married Oriann Lawrence in Boston on February 23, 1843 (Chelsea Marriages p. 149, correcting secondary Feb. 25), worked in Chelsea as a carpenter (1848), town undertaker (1852), Justice of the Peace (1869–79), and real estate agent (1870–92), and raised daughter Alice. Although secondary trees placed him as father of George W. Pratt, primary 1843/1868 Chelsea vital records and the 1850 census prove George was actually the son of Chelsea neighbor/brother William & Phebe A. Pratt.',
      tidbits: [
        {
          title: '1843 Marriage Return, 1892 Chelsea Death & 1850 Shared-Dwelling Solution',
          text: 'Chelsea Marriages p. 149 proves Allen Pratt married Oriann Lawrence in Boston on Feb. 23, 1843 (Rev. Mr. Streeter). Chelsea Deaths 1892 #14 confirms his Scituate birth and parents Thomas Pratt & Lucy Turner (whose older son William Pratt was also born in Scituate). In the 1850 Chelsea census (families 119–120), Allen & Oriann Pratt lived in the exact same dwelling as William & Phebe A. Pratt (with son George W.) — showing why George W. Pratt is Allen’s nephew rather than son.',
          confidence: 'verified'
        },
        {
          title: 'Chelsea Civic & Business Career (1846–1892): Carpenter, Undertaker, Real Estate, JP & Williams St. Parcels',
          text: 'Primary Chelsea municipal records, directories, and property atlases trace Allen’s career (printed entries/maps only; no autographs): Chelsea town accounts to Feb. 27, 1846 (lead) pay "A. Pratt" $15.50 for Williams Street steps while listing funeral expenses under A. Bowen (note an "O. Pratt" highway entry is NOT Oriann); George Adams’s 1848 Environs of Boston lists "Pratt, Allen, Walnut" under Carpenters while Town Officers (p. 97) name Abel Bowen and Stephen Smith as Chelsea’s undertakers — cautioning that the 1910 newspaper claim calling Allen "Chelsea’s first undertaker" remains unverified pending pre-1852 minutes. By 1852 (Massachusetts Register pp. 178, 213–214, cited only), Allen appears among four Chelsea town undertakers as well as Carpenters and Undertakers (list order proves no priority), and later rosters list him as a Chelsea Justice of the Peace in 1869 (p. 66), 1872 (p. 70, plus Real Estate Agents p. 517), and Tuttle’s 1878–79 Official Directory (pp. 216–217). Property atlases map his Williams/Pine Street lots from 1874 Hopkins Plate C (102–104 Williams/Pine & 76 Williams) to 1886 Bromley Plate A (scanned — labeling "Allen Pratt" at 76 Williams [3000] and 104 Williams through to Pine [3500 & 1100]; keep 1886 Plate G "A. Pratt" on John St. unattributed given neighbor Andrew M. Pratt at 15 John). The 1886 Chelsea City Auditor report (p. 202) records a $32.00 landlord rent disbursement to Allen Pratt (separate from Caleb Pratt; NOT personal relief), Luce & Bridge’s 1888 taxpayers list (p. 19) assesses Allen $462 separately from William ($486), and the Suffolk County Probate Index (Vol. III p. 52) indexes "Allen Pratt, will, 1892, #89243" — preceding 1896 Bromley Plate 1 replacing Allen with Oriann Pratt on both Williams Street lots.',
          confidence: 'verified'
        },
        {
          title: 'Reported Mayflower & 1623 Plymouth First Comer Chain (1897 Genealogy)',
          text: 'Eleazer Franklin Pratt’s 1897 genealogy documents the Scituate line of Thomas⁵ & Lucy Turner (parents of both William and Allen⁶): Thomas⁵ ← Thomas⁴ ← Aaron³ ← Aaron² ← Phinehas Pratt¹ (c. 1593–1680, arrived 1622 on the Sparrow; Plymouth First Comer 1623), who married Mary Priest, daughter of Mayflower passenger Degory Priest.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/pratt-lawrence-1843-ma-marriage.jpg',
          thumb: 'sources/thumbs/pratt-lawrence-1843-ma-marriage.jpg',
          title: 'Allen Pratt & Oriann Lawrence — Feb. 23, 1843 Chelsea/Boston Marriage Record (p. 149)',
          year: 1843,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Town of Chelsea Record of Marriages, p. 149 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B138966-00149',
          notes: 'Primary town register proving Feb. 23, 1843 marriage in Boston by Rev. Mr. Streeter (correcting secondary Feb. 25, 1843 date).',
          transcript: TR['pratt-lawrence-1843-ma-marriage.jpg']
        },
        {
          file: 'sources/allen-pratt-1848-chelsea-directory.pdf',
          title: 'Allen Pratt (Carpenter, Walnut St.) & Chelsea Town Officers — 1848 Adams Directory',
          year: 1848,
          type: 'vital',
          citation: 'George Adams, Environs of Boston: Almanac and Business Directory for 1848, Chelsea pp. [71]–74 & Town Officers p. 97 (Archive.org)',
          sourceUrl: 'https://archive.org/download/environsofboston1848adam/environsofboston1848adam.pdf#page=81',
          notes: 'Earliest verified Chelsea business entry ("Pratt, Allen, Walnut" under Carpenters); p. 97 lists Abel Bowen & Stephen Smith as 1848 town undertakers.',
          transcript: TR['allen-pratt-1848-chelsea-directory.pdf']
        },
        {
          file: 'sources/allen-pratt-1864-chelsea-inspector.pdf',
          title: 'Allen Pratt, Chelsea Ward Two Election Inspector — 1863/1864 Municipal Register (pp. 152, 172)',
          year: 1864,
          type: 'vital',
          citation: 'The Municipal Register of the City of Chelsea for 1863 (published Jan. 1, 1864), Charter Sec. 4–5, Elective Officers for 1864 pp. [151]–152, & Instructions pp. 171–172 (Archive.org PDF p. 160)',
          sourceUrl: 'https://archive.org/download/municipalregiste1863bent/municipalregiste1863bent.pdf#page=160',
          notes: 'Official roster naming Allen Pratt Ward Two Election Inspector alongside Levi Slade & W. S. L. Coes; p. 172 requires inspectors to sign election returns to the City Clerk (new autograph target; no proof of attendance).',
          transcript: TR['allen-pratt-1864-chelsea-inspector.pdf']
        },
        {
          file: 'sources/george-pratt-1864-chelsea-directory.pdf',
          title: 'Allen Pratt (135 Broadway / 84 Williams) Separate from Wm. & Geo. W. Pratt (129 Broadway) — 1864 Chelsea Directory',
          year: 1864,
          type: 'vital',
          citation: 'John Bent, The Chelsea Directory for the Year 1864, No. 7 (bound after 1863 Chelsea Municipal Register), pp. 50 & 65–66 (Archive.org PDF p. 260)',
          sourceUrl: 'https://archive.org/download/municipalregiste1863bent/municipalregiste1863bent.pdf#page=260',
          notes: 'Separates Allen Pratt (carpenter, 135 Broadway, house 84 Williams, p. 65) from carpenter Geo. W. Pratt boarding at Wm. Pratt’s house at 129 Broadway (p. 66).',
          transcript: TR['george-pratt-1864-chelsea-directory.pdf']
        },
        {
          file: 'sources/allen-pratt-1878-chelsea-justice.pdf',
          title: 'Allen Pratt, Chelsea Justice of the Peace — 1878–79 New England Official Directory (pp. 216–217)',
          year: 1878,
          type: 'vital',
          citation: 'Charles R. Tuttle, Annual New England Official Directory and General Hand-Book for 1878–79 (1878), pp. 216–217 (Google Books)',
          sourceUrl: 'https://books.google.com/books?id=Qko9AQAAMAAJ&pg=PA217',
          notes: 'Suffolk County roster naming Allen Pratt among Chelsea Justices of the Peace (corroborating cited 1869 & 1872 Massachusetts Register listings; no commission date).',
          transcript: TR['allen-pratt-1878-chelsea-justice.pdf']
        },
        {
          file: 'sources/allen-pratt-1886-chelsea-bromley-plate-a.jpg',
          thumb: 'sources/thumbs/allen-pratt-1886-chelsea-bromley-plate-a.jpg',
          title: 'Allen Pratt Parcels at 76 & 104 Williams St. / Pine St. — 1886 Chelsea Bromley Atlas (Plate A)',
          year: 1886,
          type: 'deed',
          citation: 'G. W. & W. S. Bromley, Atlas of Chelsea, Revere and Winthrop, MA (1886), Plate A (State Library of MA, PDF p. 6)',
          sourceUrl: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/a2721702-e574-42cb-be83-9474d411d5da/content#page=6',
          notes: 'Maps Allen Pratt at 76 Williams St. (3000) and 104 Williams St. through to Pine St. (3500 & 1100), directly preceding widow Oriann Pratt on the same parcels in 1896 (keep Plate G "A. Pratt" on John St. unattributed).',
          transcript: TR['allen-pratt-1886-chelsea-bromley-plate-a.jpg']
        },
        {
          file: 'sources/allen-pratt-1892-globe-obit.jpg',
          thumb: 'sources/thumbs/allen-pratt-1892-globe-obit.jpg',
          title: 'C. Allen Pratt Death Notice (Chelsea, 77y 3m 27d) — Jan. 6, 1892 Boston Globe',
          year: 1892,
          type: 'newspaper',
          citation: 'The Boston Globe, Wednesday, January 6, 1892, p. 6 (reprint of Jan. 5, p. 2, Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/430733146/',
          notes: 'Verifies Jan. 4, 1892 death in Chelsea as "C. Allen Pratt, 77 yrs. 3 mos. 27 ds." (exact DOB Sept. 7–8, 1814).',
          transcript: TR['allen-pratt-1892-globe-obit.jpg']
        },
        {
          file: 'sources/oriann-lawrence-1910-ma-death.jpg',
          thumb: 'sources/thumbs/oriann-lawrence-1910-ma-death.jpg',
          title: 'Oriann Pratt Chelsea Death Cert (Widow of Allen Pratt) — Dec. 3, 1910',
          year: 1910,
          type: 'death',
          citation: 'Massachusetts, Death Records, 1841–1915 — City of Chelsea, 1910, Registered No. 673 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b140280-00048',
          notes: 'Identifies Oriann Pratt (d. Dec. 3, 1910, 20 John St., Chelsea) as widow of Allen Pratt.',
          transcript: TR['oriann-lawrence-1910-ma-death.jpg']
        },
        {
          file: 'sources/oriann-lawrence-1910-transcript-obit.jpg',
          thumb: 'sources/thumbs/oriann-lawrence-1910-transcript-obit.jpg',
          title: 'Mrs. O. L. Pratt ("Widow of That City’s First Undertaker") — Dec. 5, 1910 Boston Evening Transcript',
          year: 1910,
          type: 'newspaper',
          citation: 'Boston Evening Transcript, Monday, December 5, 1910, p. 3 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/735630815/',
          notes: 'Identifies Allen Pratt as the first undertaker in Chelsea and husband of Oriann L. (Lawrence) Pratt.',
          transcript: TR['oriann-lawrence-1910-transcript-obit.jpg']
        }
      ],
      sources: [
        { label: 'Massachusetts Marriage Register — Allen Pratt & Oriann Lawrence (Feb. 23, 1843, p. 149, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B138966-00149' },
        { label: 'Chelsea Town Accounts (to Feb. 27, 1846) — A. Pratt $15.50 Williams St. Steps & A. Bowen Funeral Charges (Lead, State Library of MA)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/a599eeb3-c147-4110-8284-9f6fe246b268/content#page=1' },
        { label: 'George Adams, Environs of Boston (1848), pp. [71]–74 & 97 — Allen Pratt, Walnut St. Carpenter (Archive.org)', url: 'https://archive.org/download/environsofboston1848adam/environsofboston1848adam.pdf#page=81' },
        { label: '1850 U.S. Census — Chelsea Pratt Households (Archive.org)', url: 'https://archive.org/download/populationschedu0339unix/populationschedu0339unix.pdf#page=336' },
        { label: 'The Massachusetts Register (1852), pp. 178, 213–214 — Chelsea Undertaker & Carpenter (Archive.org)', url: 'https://archive.org/download/massachusettsreg1852bost/page/n187.jpg' },
        { label: 'George Adams, The Massachusetts Register (1853), pp. 204–205 — Chelsea Carpenters Allen Pratt, Samuel Pratt & Parker Lawrence (Archive.org)', url: 'https://archive.org/download/massachusettsreg1853bost/page/n210.jpg' },
        { label: 'Municipal Register of the City of Chelsea (1863/1864), pp. 152 & 172 — Ward Two Election Inspector Allen Pratt (Archive.org)', url: 'https://archive.org/download/municipalregiste1863bent/municipalregiste1863bent.pdf#page=160' },
        { label: 'John Bent, The Chelsea Directory for 1864 (pp. 65–66) — Allen at 84 Williams vs. Geo. W. & Wm. at 129 Broadway (Archive.org)', url: 'https://archive.org/download/municipalregiste1863bent/municipalregiste1863bent.pdf#page=260' },
        { label: 'The Massachusetts Register (1869), pp. 66–67 — Chelsea Justice of the Peace (Archive.org)', url: 'https://archive.org/download/massachusettsreg18691bost/page/n138.jpg' },
        { label: 'Sampson, Davenport & Co., Massachusetts Register (1869, Vol. I, p. 344) — Real Estate Agent Allen Pratt, 133 Broadway, Chelsea (Archive.org)', url: 'https://archive.org/download/massachusettsregv1bost/massachusettsregv1bost.pdf#page=695' },
        { label: 'The Massachusetts Register (1872), pp. 70 & 517 — Chelsea JP & Real Estate Agent (Archive.org)', url: 'https://archive.org/download/massachusettsreg1872bost/page/n73.jpg' },
        { label: 'Sampson, Davenport & Co., Massachusetts Register (1874), pp. 66 & 548 — Chelsea JP & Real Estate Agent Allen Pratt (Archive.org)', url: 'https://archive.org/download/massachusettsreg1874bost/page/n77.jpg' },
        { label: 'Thomas W. Baldwin, Vital Records of Chelsea to 1850 (1916), pp. 395 & 409 — Oriann Marriage Transcription & Parker Lawrence Lead (Archive.org)', url: 'https://archive.org/download/vitalrecordsofch02chel/vitalrecordsofch02chel.pdf#page=399' },
        { label: 'Hopkins Atlas of Suffolk County (1874), Chelsea Plate C — 76 & 102–104 Williams / Pine St. (State Library of MA)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/e5166a74-e46d-4d6b-bb38-5f9d058702cb/content#page=8' },
        { label: 'Tuttle, Annual New England Official Directory (1878–79), pp. 216–217 — Chelsea JP (Google Books)', url: 'https://books.google.com/books?id=Qko9AQAAMAAJ&pg=PA217' },
        { label: 'Bromley Atlas of Chelsea, Revere & Winthrop (1886), Plate A — Allen Pratt at 76 & 104 Williams St. (State Library of MA)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/a2721702-e574-42cb-be83-9474d411d5da/content#page=6' },
        { label: 'Chelsea City Auditor Report (1886), p. 202 — Allen Pratt Landlord Rent $32.00 (Google Books)', url: 'https://books.google.com/books?id=q8FEAQAAMAAJ&pg=PA202' },
        { label: 'Luce & Bridge, Twenty Thousand Rich New Englanders (1888), p. 19 — Chelsea Tax Lead $462 (Google Books)', url: 'https://books.google.com/books?id=aAkPAAAAYAAJ&pg=PA19' },
        { label: 'Suffolk County Probate Index, Vol. III (p. 52) — Allen Pratt, Will, 1892, #89243 (Archive.org)', url: 'https://archive.org/download/indextoprobatere03geor/page/n110.jpg' },
        { label: 'Massachusetts Death Register #14 — Allen Pratt (Chelsea, Jan. 4, 1892, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b139391-00493' },
        { label: 'Bromley Atlas of Chelsea, Revere & Winthrop (1896), Plate 1 — Oriann Pratt Succeeding on 76 & 104 Williams St. (State Library of MA)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/67b2ccce-6754-45e5-bbf1-4d2d1afe15bd/content#page=7' },
        { label: 'Bromley Atlas of Chelsea, Revere & Winthrop (1914), Plates 1 & 10 — O. Pratt Hrs. (Pine) & 20 John St. G. L. B. Hixon (State Library of MA)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/a8fec784-446a-4e39-ab1b-f249e76ec7d4/content#page=7' },
        { label: 'Massachusetts Death Cert #673 — Oriann Pratt (Chelsea, Dec. 3, 1910, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b140280-00048' },
        { label: 'The Boston Globe — C. Allen Pratt Death Notice (Jan. 6, 1892, p. 6)', url: 'https://www.newspapers.com/image/430733146/' },
        { label: 'Boston Evening Transcript — Widow Oriann L. Pratt Obituary (Dec. 5, 1910, p. 3)', url: 'https://www.newspapers.com/image/735630815/' }
      ]
    },
    {
      id: 'oriann-lawrence',
      nextLookups: [
        "Retained in the chart as a conflict/disproved candidate mother of George W. Pratt (1843 Chelsea birth & 1868 marriage prove George’s mother was Phebe A. Pratt, wife of William Pratt).",
        "Obtain Suffolk County Probate packet #89243 (Allen Pratt, will, 1892), check Rockingham County, NH probate/guardianship (1820–1830 for Josiah Lawrence) and Epping town registers/land distributions (March 1823, Lawrence / Labree, testing candidate links to Parker and younger Josiah), trace Parker & Josiah Lawrence in 1860/1870 Chelsea (M653 r526 / M593 r650) and Woodlawn Cemetery G.R.3 interment cards, plus inspect the Grace Bailey -> Grace Hixon marriage record and 1918 Chelsea water vouchers for 20 John Street & Pine Street."
      ],
      chartNotes: 'Chelsea marriage p. 149 (Feb. 23, 1843; Baldwin 1916 Chelsea VRs pp. 395 & 409, cited only, prints Feb. 25 / "Oriana" in intention alongside a separate Apr. 9, 1848 marriage of Parker Lawrence, 31, son of Josiah of Epping, NH, & Sally, to Mary Ann Peterson — do NOT equate Sally with Sarah La Bree or assign Parker as sibling without Epping/civil probate proof!), 1896 Chelsea Bromley Atlas Plate 1 (scanned — showing "Oriann Pratt" replacing deceased Allen Pratt on BOTH 76 Williams [3000] and 104 Williams through to Pine [3500 & 1100] following Suffolk Probate Will #89243 [1892], plus cited Plate 10 "O. Pratt 3681" on former Montague John St. lot distinct from "A. Pratt Hrs." at 15 John, and 1914 Plate 1 "O. Pratt Hrs. 1100" on Pine & Plate 10 "20 John St. G. L. B. Hixon 3681"; note Feb. 1846 Chelsea highway entry "O. Pratt" is NOT Oriann!), 1899 Chelsea Auditor Poor-account rent disbursement ("Mrs. Oriann Pratt, rent $96.00", corroborating 1900 "Landlord", separate from Hermon W. Pratt), 1908 Chelsea Directory (widow of Allen at 20 John St. with boarder William E. Hixon, separate from Mary D. wid. Andrew M. at 15 John), Chelsea Standard Death Cert #673 (Dec. 3, 1910, 8:55 p.m., age 87y 8m 26d -> b. c. Mar. 7, 1823, Epping NH, parents Josiah Lawrence & Sarah La Bree; Dec. 5 newspapers printed Dec. 4), and posthumous 1918 Chelsea water receipt ("Oriann Pratt Estate, $12.00", p. 86, cited only) verify Oriann’s life. Epping & Chelsea Lawrence candidate/comparison leads (cited only — no sibling or new parent edge added!): (1) 1820 Epping, NH census (M33 r60 p. 174: candidate father Josiah Lawrence head, 2 males <10, predates Oriann’s likely 1823 birth); (2) 1830 Epping (M19 r77 pp. 551/561/565: John, David, Samuel, & Mary Lawrence [female 5–10 under Mary proves no link to Oriann]; no unambiguous Josiah) & 1840 Epping (M704 r242 pp. 104/112: David, Gordon & Samuel Lawrence [reversed surname-first; separate Brown Lawrence excluded]); (3) 1850 Epping exclusion check (M432 r437 pp. 292/295: Fam. 242 Gordon Lawrence 45 miller & Sarah 43 cannot be parents of 32-year-old Parker; no Josiah & Sally/Sarah household found); (4) 1850 Chelsea, MA (M432 r339 p. 354, dw. 211 fam. 247: NH-born housewrights Parker Lawrence 32 [Mary A. 24, Helen A. 1] & younger Josiah 27 — younger Josiah cannot be Parker’s father; no relationship column) alongside Baldwin 1916 Chelsea Births pp. 180–181 (Helen Augusta b. Feb. 4, 1849 to Parker & Mary Ann, plus Woodlawn G.R.3 grave references for Parker Jan. 12, 1817, Mary A. July 7, 1826, & Josiah 1820 — grave entries differ slightly from 1850 ages and do not prove Chelsea births). Primary 1843/1868 Chelsea returns & 1850–1910 censuses prove she was NOT George W. Pratt’s mother (her child was daughter Alice; George’s parents were William & Phebe A. Pratt).',
      name: 'Oriann Lawrence',
      maidenName: 'Lawrence',
      nicknames: ['Oriana', 'Oriann L. Pratt'],
      dates: '1823 – Dec. 3, 1910',
      birthYear: 1823,
      deathYear: 1910,
      birthPlace: 'Epping, NH',
      deathPlace: 'Chelsea, MA',
      branch: 'wormelle',
      generation: 5,
      status: 'conflict',
      tagline: 'Epping, NH native (dau. of Josiah Lawrence & Sarah La Bree); widow of Allen Pratt (NOT George W. Pratt’s mother)',
      summary: 'Born circa March 7, 1823 in Epping, New Hampshire, daughter of Josiah Lawrence and Sarah La Bree (per Chelsea Death Cert #673, age 87y 8m 26d). Married Chelsea undertaker and real estate agent Allen Pratt in Boston on February 23, 1843 (Chelsea Marriages p. 149) and resided 67 years in Chelsea (enumerated with Allen and daughter Alice in 1850–1880, as a landlord receiving city rental disbursements in 1899–1900, and at 20 John St. with the Hixon household in 1908–1910). Died of pneumonia on December 3, 1910 at 8:55 p.m. at 20 John St., Chelsea (Dec. 5 newspapers printed Dec. 4). Primary 1843/1868 vital returns confirm George W. Pratt was her nephew by marriage (son of William & Phebe A. Pratt), not her son.',
      tidbits: [
        {
          title: 'Chelsea Landlord, Williams/John St. Atlases (1896–1914) & 20 John Street Household (1899–1918)',
          text: 'Primary Chelsea atlases and municipal accounts document Oriann’s post-widowhood property sequence (no autographs; note Feb. 1846 Chelsea highway entry "O. Pratt" is NOT Oriann): four years after Allen Pratt’s 1892 death (Suffolk Probate Will #89243), G. W. & W. S. Bromley’s 1896 Chelsea Atlas Plate 1 (scanned) shows "Oriann Pratt" replacing Allen on BOTH 76 Williams St. (3000) and 104 Williams St. through to Pine St. (3500 & 1100; compare 1874 Hopkins Plate C & 1886 Bromley Plate A), while 1896 Plate 10 labels "O. Pratt 3681" on John St. (former Montague lot, distinct from "A. Pratt Hrs." at 15 John). The 1899 Chelsea City Auditor report (p. 42, Poor account Debit) records a $96.00 rent payment to "Mrs. Oriann Pratt" (immediately below distinct Hermon W. Pratt, $10.00) — landlord rent corroborating her 1900 census occupation "Landlord" (not personal aid). The 1908 Chelsea Directory (pp. 210, 319) independently lists "Oriann, wid Allen, h 20 John" alongside real-estate boarder William E. Hixon at 20 John (distinguishing neighbor Mary D., wid. Andrew M., at 15 John). Posthumously, 1914 Bromley Plate 1 carries "O. Pratt Hrs. 1100" on Pine St. while Plate 10 shows granddaughter "G. L. B. Hixon 3681" at 20 John St., and 1918 Chelsea Water—Maintenance receipts (p. 86, cited only) still carry "Oriann Pratt Estate, $12.00" (account label alone does not prove payer or open probate).',
          confidence: 'verified'
        },
        {
          title: 'Primary 1910 Death Certificate Corrects Date to Dec. 3 & Names Mother Sarah La Bree',
          text: 'Chelsea Standard Death Cert #673 (Dr. Charles Leeds, signed Dec. 4) records Oriann’s death at 8:55 p.m. on December 3, 1910 (while Monday’s Dec. 5 Globe and Transcript printed "yesterday [Dec. 4]"), supplies her mother’s maiden name Sarah La Bree (New Hampshire), and confirms burial at Woodlawn Cemetery.',
          confidence: 'verified'
        },
        {
          title: 'Parentage Conflict Resolved Against George W. Pratt',
          text: 'Chelsea Births p. 179 (July 10, 1843: Geo. W. C. Pratt, parents Will. & Phebe A.) and Chelsea Marriages 1868 #72 (parents William & Phebe A.) confirm why Oriann’s 1860–1910 censuses and 1910 obituaries name only daughter Alice (Mrs. Frederick F. Marshall) and granddaughter Grace (Mrs. William E. Hixon).',
          confidence: 'conflict'
        }
      ],
      documents: [
        {
          file: 'sources/pratt-lawrence-1843-ma-marriage.jpg',
          thumb: 'sources/thumbs/pratt-lawrence-1843-ma-marriage.jpg',
          title: 'Allen Pratt & Oriann Lawrence — Feb. 23, 1843 Chelsea/Boston Marriage Record (p. 149)',
          year: 1843,
          type: 'marriage',
          citation: 'Massachusetts, Marriage Records, 1840–1915 — Town of Chelsea Record of Marriages, p. 149 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B138966-00149',
          notes: 'Primary town register proving Feb. 23, 1843 marriage in Boston by Rev. Mr. Streeter.',
          transcript: TR['pratt-lawrence-1843-ma-marriage.jpg']
        },
        {
          file: 'sources/oriann-lawrence-1896-chelsea-bromley-plate-1.jpg',
          thumb: 'sources/thumbs/oriann-lawrence-1896-chelsea-bromley-plate-1.jpg',
          title: 'Oriann Pratt Parcels at 76 & 104 Williams St. / Pine St. — 1896 Chelsea Bromley Atlas (Plate 1)',
          year: 1896,
          type: 'deed',
          citation: 'G. W. & W. S. Bromley, Atlas of Chelsea, Revere and Winthrop, MA (1896), Plate 1 (State Library of MA, PDF p. 7)',
          sourceUrl: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/67b2ccce-6754-45e5-bbf1-4d2d1afe15bd/content#page=7',
          notes: 'Shows Oriann Pratt replacing deceased husband Allen Pratt on both 76 Williams St. (3000) and 104 Williams St. through to Pine St. (3500 & 1100); compare Plate 10 "O. Pratt 3681" on John St. & 1914 "O. Pratt Hrs." / "G. L. B. Hixon".',
          transcript: TR['oriann-lawrence-1896-chelsea-bromley-plate-1.jpg']
        },
        {
          file: 'sources/oriann-lawrence-1899-chelsea-rent.pdf',
          title: 'Mrs. Oriann Pratt, Rent ($96.00) — 1899 Chelsea City Auditor Report (pp. 40–42)',
          year: 1899,
          type: 'vital',
          citation: 'Chelsea City Documents, Annual Reports for 1899 (printed 1900), City Auditor’s Report pp. 40–42 (Google Books)',
          sourceUrl: 'https://books.google.com/books?id=aMBEAQAAMAAJ&pg=PA42',
          notes: 'Poor-account Debit rent disbursement ($96.00) to Mrs. Oriann Pratt as landlord (immediately below distinct Hermon W. Pratt; corroborates 1900 census occupation "Landlord").',
          transcript: TR['oriann-lawrence-1899-chelsea-rent.pdf']
        },
        {
          file: 'sources/oriann-lawrence-1908-chelsea-directory.pdf',
          title: 'Oriann Pratt (Widow of Allen, 20 John St.) & William E. Hixon — 1908 Chelsea Directory',
          year: 1908,
          type: 'vital',
          citation: 'The Chelsea, Revere and Winthrop Directory 1908, Regular Ed. 33, pp. 210 & 319 (Archive.org)',
          sourceUrl: 'https://archive.org/download/chelseareverewin1908unse/chelseareverewin1908unse.pdf#page=178',
          notes: 'Independently links widow Oriann Pratt at 20 John St. with boarder William E. Hixon (real estate) while separating Mary D., wid. Andrew M., at 15 John.',
          transcript: TR['oriann-lawrence-1908-chelsea-directory.pdf']
        },
        {
          file: 'sources/oriann-lawrence-1910-ma-death.jpg',
          thumb: 'sources/thumbs/oriann-lawrence-1910-ma-death.jpg',
          title: 'Oriann Pratt — Dec. 3, 1910 Chelsea Standard Certificate of Death (#673)',
          year: 1910,
          type: 'death',
          citation: 'Massachusetts, Death Records, 1841–1915 — City of Chelsea, 1910, Registered No. 673 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b140280-00048',
          notes: 'Official death cert recording Dec. 3, 1910 (8:55 p.m.), age 87y 8m 26d, Epping NH birth, and parents Josiah Lawrence & Sarah La Bree.',
          transcript: TR['oriann-lawrence-1910-ma-death.jpg']
        },
        {
          file: 'sources/oriann-lawrence-1910-globe-obit.jpg',
          thumb: 'sources/thumbs/oriann-lawrence-1910-globe-obit.jpg',
          title: '"Old Resident of Chelsea Is Dead" (Portrait Obituary) — Dec. 5, 1910 Boston Globe',
          year: 1910,
          type: 'newspaper',
          citation: 'The Boston Globe, Monday, December 5, 1910, p. 13 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/430873208/',
          notes: 'Illustrated halftone portrait obituary (printing Dec. 4 death at 20 John St., Chelsea, age 87), 1823 Epping NH birth, parents Josiah Lawrence, widow of Allen Pratt, and 67-year Chelsea residency.',
          transcript: TR['oriann-lawrence-1910-globe-obit.jpg']
        },
        {
          file: 'sources/oriann-lawrence-1910-transcript-obit.jpg',
          thumb: 'sources/thumbs/oriann-lawrence-1910-transcript-obit.jpg',
          title: '"Old-Time Resident of Chelsea" — Dec. 5, 1910 Boston Evening Transcript',
          year: 1910,
          type: 'newspaper',
          citation: 'Boston Evening Transcript, Monday, December 5, 1910, p. 3 (Newspapers.com)',
          sourceUrl: 'https://www.newspapers.com/image/735630815/',
          notes: 'Corroborating obituary detailing Epping, NH birth (1823), Josiah Lawrence parentage, widowhood of Chelsea’s first undertaker Allen Pratt, and survivors Mrs. Frederick F. Marshall & Mrs. William E. Hixon.',
          transcript: TR['oriann-lawrence-1910-transcript-obit.jpg']
        }
      ],
      sources: [
        { label: '1820 U.S. Census Candidate Father Lead — Josiah Lawrence, Epping, Rockingham Co., NH (M33 r60 p. 174, Archive.org)', url: 'https://archive.org/download/populationsc18200060unit/populationsc18200060unit.pdf#page=174' },
        { label: '1830 U.S. Census Comparison Lead — Epping, NH Lawrence Households: John, David, Samuel & Mary (M19 r77 p. 551, Archive.org)', url: 'https://archive.org/download/populationsc18300077unit/populationsc18300077unit.pdf#page=551' },
        { label: '1840 U.S. Census Comparison Lead — Epping, NH Lawrence Households: David, Gordon & Samuel (M704 r242 p. 104, Archive.org)', url: 'https://archive.org/download/populationsc18400242unit/populationsc18400242unit.pdf#page=104' },
        { label: 'Massachusetts Marriage Register — Allen Pratt & Oriann Lawrence (Feb. 23, 1843, p. 149, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2511/images/41262_B138966-00149' },
        { label: 'Thomas W. Baldwin, Vital Records of Chelsea to 1850 (1916), pp. 180–181 — Helen Augusta Lawrence Birth & Parker/Josiah G.R.3 Grave Leads (Archive.org)', url: 'https://archive.org/download/vitalrecordsofch02chel/vitalrecordsofch02chel.pdf#page=184' },
        { label: 'Thomas W. Baldwin, Vital Records of Chelsea to 1850 (1916), pp. 395 & 409 — Oriann Marriage Transcription & Parker Lawrence Lead (Archive.org)', url: 'https://archive.org/download/vitalrecordsofch02chel/vitalrecordsofch02chel.pdf#page=399' },
        { label: 'Chelsea Town Accounts (to Feb. 27, 1846) — Namesake Guard: "O. Pratt" Highway Work NOT Oriann (State Library of MA)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/a599eeb3-c147-4110-8284-9f6fe246b268/content#page=1' },
        { label: '1850 U.S. Census — Chelsea Pratt Households (Archive.org)', url: 'https://archive.org/download/populationschedu0339unix/populationschedu0339unix.pdf#page=336' },
        { label: '1850 U.S. Census Collateral Lead — Chelsea, MA (M432 r339 p. 354, Fam. 247): Parker Lawrence (32) & Younger Josiah (27), NH Housewrights (Archive.org)', url: 'https://archive.org/download/populationschedu0339unix/populationschedu0339unix.pdf#page=354' },
        { label: '1850 U.S. Census Exclusion Lead — Epping, NH (M432 r437 pp. 292/295): Distinct Gordon (45) & Sarah (43) Lawrence (Archive.org)', url: 'https://archive.org/download/populationschedu0437unix/populationschedu0437unix.pdf#page=295' },
        { label: 'Hopkins Atlas of Suffolk County (1874), Chelsea Plate C — 76 & 102–104 Williams / Pine St. (State Library of MA)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/e5166a74-e46d-4d6b-bb38-5f9d058702cb/content#page=8' },
        { label: 'Bromley Atlas of Chelsea, Revere & Winthrop (1886), Plate A — Husband Allen Pratt at 76 & 104 Williams St. (State Library of MA)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/a2721702-e574-42cb-be83-9474d411d5da/content#page=6' },
        { label: 'Suffolk County Probate Index, Vol. III (p. 52) — Husband Allen Pratt, Will, 1892, #89243 (Archive.org)', url: 'https://archive.org/download/indextoprobatere03geor/page/n110.jpg' },
        { label: 'Bromley Atlas of Chelsea, Revere & Winthrop (1896), Plate 1 — Oriann Pratt at 76 & 104 Williams St. & Plate 10 John St. (State Library of MA)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/67b2ccce-6754-45e5-bbf1-4d2d1afe15bd/content#page=7' },
        { label: 'Chelsea City Documents (1899), pp. 40–42 — Mrs. Oriann Pratt Rent $96.00 (Google Books)', url: 'https://books.google.com/books?id=aMBEAQAAMAAJ&pg=PA42' },
        { label: 'Chelsea, Revere and Winthrop Directory (1908), pp. 210 & 319 — Oriann Pratt & Wm. E. Hixon, 20 John St. (Archive.org)', url: 'https://archive.org/download/chelseareverewin1908unse/chelseareverewin1908unse.pdf#page=178' },
        { label: 'Massachusetts Death Cert #673 — Oriann Pratt (Chelsea, Dec. 3, 1910, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/2101/images/41262_b140280-00048' },
        { label: 'The Boston Globe — Oriann L. Pratt Portrait Obituary (Dec. 5, 1910, p. 13)', url: 'https://www.newspapers.com/image/430873208/' },
        { label: 'Boston Evening Transcript — Mrs. O. L. Pratt Obituary (Dec. 5, 1910, p. 3)', url: 'https://www.newspapers.com/image/735630815/' },
        { label: 'Bromley Atlas of Chelsea, Revere & Winthrop (1914), Plates 1 & 10 — O. Pratt Hrs. (Pine) & 20 John St. G. L. B. Hixon (State Library of MA)', url: 'https://archives.lib.state.ma.us/server/api/core/bitstreams/a8fec784-446a-4e39-ab1b-f249e76ec7d4/content#page=7' },
        { label: 'Chelsea City Documents (1918), pp. 85–86 — Oriann Pratt Estate Water Receipt $12.00 (Google Books)', url: 'https://books.google.com/books?id=HehMAAAAMAAJ&pg=PA86' }
      ]
    },

    // --- Gen 6 (Pink bonus: Kelly/Musgrave & Nottinghamshire Dalton/Taupin) ---
    {
      id: 'michael-kelly',
      nextLookups: [
        "Search St. George’s Sydney Reel 1 (1785–1827 return) & Reel 2 (separate books; UNB Loyalist Coll. description / NS Archives films 11909–11910 — observe NS Archives Anglican reproduction restriction), Cape Breton probate/deeds cited by Wagg 1990 p. 87 (RG 48 John Green will D p. 196 / W11 reel 132 & Bragg/Liscomb receipts; RG 47 deeds I p. 11 & CC p. 625) for daughter Isabella (c. 1815–16), check Middle River minister’s register (Mar. 24, 1883), 1891/1901/1911 Nicholas & Queen St. North Sydney Kelly censuses, Lakeside 1914 burial register, duplicate of Cape Breton 1930 death 140/653 (Frank Kelly, James Kelly Ltd.), and locate the Pottles Lake family record cited in Charles Allen’s 1931 affidavit (ID=164658) before identifying the North Sydney farmer Michael Kelly who signed the Oct. 17, 1862 Allen–Kelly bond (ID=10428).",
        "Check NS Archives Land Grant Registration Books H–Z Index (reel 12927) and Letter Book P pp. 1–118 (reel 13023) to test the George River map notation 'B P, p 22 B' for Michael Kelly alongside Wm Leslie (A), John Musgrave (C), and John Moffatt (D) on p. 22 before accepting book P or grantee identity (plus Cape Breton deeds & RG 20 U)."
      ],
      chartNotes: 'St. George’s, Sydney Anglican register (LAC reel C-3026) proves Michael Kelly married "the Widow Elisabeth Green" on May 4 [or 5], 1800 (image 628), stood as sponsor with Elisabeth Kelly for Bartholomew & Ann Musgrove’s daughter Isabel in 1801 (image 618), and baptized children Mary (1802, Musgrove sponsors), Michael (1806), Jane (1810), and Hannah (1811); also appears as "Michal Kelley" on the July 22, 1802 Northwest Arm gristmill petition whose reverse Executive Council endorsement (RG 20 B 25 p. 3, scanned) rules "Complied with if not in the Reservation" (no autograph, kinship, or proof of completed mill). Collateral & same-name control leads (cited only — keep strictly separate; none supplies an autograph or proves Isabella’s parentage!): (1) 1867 Glace Bay marriage of ship carpenter Henry Kelly (parents Mich & Elizth Kelly, age 29 conflict vs. 1871 age 48 / 1881 age 56; ID=15770), May 1929 George Green friend affidavit for Joseph Kelly b. May 14, 1859 to Henry Kelly, ship carpenter & Elizabeth Walsh (ID=163506 — fits Joseph 11 in 1871 p. 56, no proof same Henry or Green kinship), & 1936 Augusta Davis hearsay affidavit (ID=176453, Rachel Gladys Bennett vs. Oliver); (2) stepson/Green & neighbor Hagerty leads: June 6, 1871 death of John Green 74 (ID=5718), 1863 Charles Green bond (ID=10689), 1871 Sydney Mines pp. 50–53 (p. 50–51 widow Catharine 66 & Nicholas J. 21 adjacent to John Haggerty / Dorah M. 12 & John Green), Wagg 1990 p. 87 locators, and Dora Matilda Hagerty’s neighbor witness files (June 23, 1944 aunt affidavit for Sybil Elizabeth Green b. 1874, next farm lot, ID=188765 [1904 series year; no asserted link to John Green]; Aug. 17, 1945 neighbor affidavit present at birth of Sadie Frances Kelly b. Jan. 6, 1875 Upper N. Sydney to younger Michael Kelly [entered Stevedore on scan] & Sarah Jackson, ID=111983, relationship none; Dora’s 1956 death age 99, b. Mar. 21, 1857, ID=401418); (3) North Sydney namesake Michael Kelly, Nicholas J. & Hood controls — Oct. 17, 1862 marriage bond #11004 (ID=10428, John Allen & Hannah Kelly) signed by farmer Michael Kelly (DO NOT assign this signature to the 1800 groom, 1867 decedent, or 1865 groom on name alone!), Hannah Allen’s 1927 death (ID=219534, age 83 -> b. ~1843–44, parents Michael Kelly & Catherine Lynch — cleanly separating her from 1811 Hannah Kelly!), Howard J. Allen’s 1943 death (ID=324995), Charles Allen’s Aug. 25, 1931 Pottles Lake family-record affidavit (ID=164658), Hannah Allen’s 1925 delayed returns (ID=219675), 1868 Bridget Kelly (parents Mich. & Cath.) & William Allen marriage (ID=18728), 1865 Michael Kelly 25 (parents Mich. & Chris. Lynch) marriage (ID=13377) & 1870 birth (ID=11841), 1870 Catherine Kelley & Joseph Hood marriage (ID=26910) + daughter Catherine Ellen birth (1870 ID=11617) & son Albert Hood marriage (1903 ID=110911) / death (1929 ID=221678, conflicting 1875[?] birth vs. age 56), Dec. 3, 1872 RC Reardon–Walsh marriage witnesses Michael Kelly & Catherine Hood (ID=33106 — a Michael alive in 1872 cannot be the 1867 decedent!), and Nicholas J. Kelly controls (Mar. 24, 1883 Middle River Presbyterian marriage to Susan McKenzie naming parents Michl & Cath., ID=64358, & Sept. 13, 1914 N. Sydney death ID=118516 — reconcile Presbyterian vs. 1871 Catholic hh before equating with 1867 informant!); (4) separate James & Rachel Kelly collateral cluster (1871 pp. 51–53; not proven children of Michael & Elizabeth!) — 1907–08 McAlpine Nova Scotia Directory North Sydney p. 1313 Queen St. listings (Clifford telegraph operator bds Queen, W. H. 84 Queen, Jas. ship’s stores 168 Commercial / h Queen vs. separate James farmer 142 Queen, plus visually noted F. L. 158 Queen & Nicholas J. emp N S S & C Co 58 Queen — no kinship or link to Isabella proved), butcher Henry W. Kelly & Jane S. Musgrave (1876 ID=45196, 1926/27 affidavits ID=155659 & ID=158523, and Jane’s June 7, 1935 death ID=276578 naming informant F. L. Kelly "Brother-in-law"), Fenwick L. Kelly (1893 marriage ID=85745 naming James & Rachel vs. 1944 death ID=330399 naming mother "Catherine Hood" & conflicting 1862 DOB), William H. [Hickey] Kelly & Annie Crewe (1883 marriage ID=62225, 1916 son Clifford marriage ID=152669, 1951 Clifford brother affidavit & DBS Lemieux census letter for James Crewe Kelly b. 1890 ID=125448), and Frank D./T. Kelly of James Kelly Ltd. (1893 Antigonish marriage to Blanche Gardner ID=85729; 1930 death ID=252651 with margin correcting undertaker error to Rachel Waye [or Maye] over Margaret Lynch — binding holes obstruct letters; 1924 George F. Leonard licence affidavit for Annie Mildred Kelly ID=183424; 1970 Annie Mildred Leonard affidavit, Supt. Kenney school letter & County Court finding #1713 ID=137462); (5) 1861 Cape Breton census controls (LAC M-875) — Abstract 8 line 36 (images 206–209: disputed surname Michael Kelly/Tully, married pair aged 30–40) and Abstract 12 (images 262–263: crops/livestock belong to James Kelly row 6 while Elizabeth Kelly row 7 is blank). Land-grant lookup lead: NS Archives guide locates H–Z Index (reel 12927) & Letter Book P (reel 13023) to test "B P, p 22 B". Link to Isabella (Kelly) Lawley (c. 1815) still needs baptism or probate proof.',
      name: 'Michael Kelly',
      nicknames: ['Michal Kelley'],
      dates: 'b. c. 1780',
      birthYear: 1780,
      branch: 'wormelle',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Cape Breton settler (1802 NW Arm petition); married widow Elizabeth Green at St. George’s Sydney May 4, 1800',
      summary: 'Married "the Widow Elisabeth Green" at St. George’s Anglican Church, Sydney, Cape Breton on May 4 [or 5], 1800 (LAC C-3026, image 628). Signed the July 22, 1802 Northwest Arm of Sydney River petition for a Seal Brook gristmill (alongside Bartholomew Musgrave on p. 2), stood with wife Elisabeth Kelly as sponsors for Bartholomew & Ann Musgrove’s daughter Isabel in 1801 (image 618), and baptized children Mary (July 4, 1802, sponsored by Margaret Musgrove), Michael (June 1806), Jane (1810), and Hannah (Nov. 1811) at St. George’s. Proposed father of Isabella (Kelly) Lawley pending a direct baptism or estate record.',
      tidbits: [
        {
          title: 'St. George’s, Sydney Anglican Registers (1800–1811) & 1802 Seal Brook Petition',
          text: 'LAC reel C-3026 preserves Michael & Elizabeth Kelly’s May 1800 marriage (image 628), their 1801 sponsorship inside Bartholomew & Ann Musgrove’s household (image 618), and baptisms of Mary (1802, image 614, with Musgrove sponsors), candidate Margaret Kielly (1804, image 599), Michael (1806, image 641), Jane (1810, image 644), and Hannah (1811, image 645). Note: the 1801 child Isabel is Bartholomew & Ann Musgrove’s daughter, NOT Michael Kelly’s later proposed daughter Isabella.',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/kelly-green-1800-sydney-marriage.jpg',
          thumb: 'sources/thumbs/kelly-green-1800-sydney-marriage.jpg',
          title: 'Michael Kelly & Widow Elizabeth Green — May 4, 1800 St. George’s, Sydney Marriage',
          year: 1800,
          type: 'marriage',
          citation: 'Library and Archives Canada, MG9-B8-28, St. George’s Anglican Register, Sydney, Cape Breton, Reel C-3026, Image 628',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/628',
          notes: 'Primary Anglican register entry recording the May 4 [or 5], 1800 marriage of Michael Kelly and the widow Elizabeth ("Elisabeth") Green.',
          transcript: TR['kelly-green-1800-sydney-marriage.jpg']
        },
        {
          file: 'sources/bartholomew-musgrave-1801-sydney-baptism.jpg',
          thumb: 'sources/thumbs/bartholomew-musgrave-1801-sydney-baptism.jpg',
          title: 'Isabel Musgrove Baptism (Sponsors Michael & Elizabeth Kelly) — 1801 St. George’s, Sydney',
          year: 1801,
          type: 'birth',
          citation: 'Library and Archives Canada, MG9-B8-28, St. George’s Anglican Register, Sydney, Cape Breton, Reel C-3026, Image 618',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/618',
          notes: 'Shows Michael Kelly and Elisabeth Kelly standing with Ann Musgrove as sponsors for Bartholomew & Ann Musgrove’s daughter Isabel (distinct from Isabella Kelly).',
          transcript: TR['bartholomew-musgrave-1801-sydney-baptism.jpg']
        },
        {
          file: 'sources/bartholomew-musgrave-1802-seal-brook-ruling.jpg',
          thumb: 'sources/thumbs/bartholomew-musgrave-1802-seal-brook-ruling.jpg',
          title: 'Cape Breton Executive Council Ruling on 1802 Northwest Arm Gristmill Petition (RG 20 B 25)',
          year: 1802,
          type: 'vital',
          citation: 'Nova Scotia Archives, Cape Breton Land Petitions, RG 20 B 25 (Portal ID 43, p. 3, image 202514134)',
          sourceUrl: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=43&Doc=document&Page=202514134',
          notes: 'Reverse Council endorsement ("Complied with if not in the Reservation") on the July 22, 1802 Seal Brook gristmill petition listing Bartholomew Musgrave & Michael Kelly ("Michal Kelley") on p. 2 (no autographs, kinship, or proof of completed mill).',
          transcript: TR['bartholomew-musgrave-1802-seal-brook-ruling.jpg']
        }
      ],
      sources: [
        { label: 'St. George’s, Sydney Anglican Register — Kelly–Green Marriage (May 4, 1800, LAC C-3026/628)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/628' },
        { label: 'St. George’s, Sydney Anglican Register — Isabel Musgrove Baptism & Kelly Sponsors (1801, LAC C-3026/618)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/618' },
        { label: 'St. George’s, Sydney Anglican Register — Mary Kelly Baptism (July 4, 1802, LAC C-3026/614)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/614' },
        { label: 'Cape Breton Land Petition #25 — Northwest Arm Gristmill (July 22, 1802, NS Archives)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=43&Doc=document&Page=202514133' },
        { label: 'Cape Breton Land Petition #25 (p. 3) — Executive Council Gristmill Endorsement (1802, NS Archives)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=43&Doc=document&Page=202514134' },
        { label: 'Nova Scotia Marriage Bond #1749 (Lead) — Jacob Sparling & Margaret Kelly (Apr. 29, 1803, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=1749' },
        { label: '1861 Canada Census (Namesake Control) — Dist. 4 Abstract 8 Line 36: Disputed Michael Kelly/Tully, Household of 8 (LAC M-875/206)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00206.jpg' },
        { label: '1861 Canada Census (Namesake Control) — Abstract 8 Line 36 Under-30 Ages (LAC M-875/207)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00207.jpg' },
        { label: '1861 Canada Census (Namesake Control) — Abstract 8 Line 36 Married Pair 30–40 Age Check (LAC M-875/208)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00208.jpg' },
        { label: '1861 Canada Census (Namesake Control) — Abstract 8 Line 36 Totals (LAC M-875/209)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00209.jpg' },
        { label: '1861 Canada Census (Abstract 12 Crops) — James Kelly Row 6 vs. Blank Elizabeth Kelly Row 7 (LAC M-875/262, Lead)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00262.jpg' },
        { label: '1861 Canada Census (Abstract 12 Livestock) — James Kelly Row 6 vs. Blank Elizabeth Kelly Row 7 (LAC M-875/263, Lead)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00263.jpg' },
        { label: 'Nova Scotia Marriage Bond #10428 (Namesake Control) — John Allen & Hannah Kelly Signed by Farmer Michael Kelly (Oct. 17, 1862)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=10428' },
        { label: 'Nova Scotia Marriage Bond #10689 (Lead) — Charles Green & Elizabeth Ann Liscomb (Jan. 19, 1863, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=10689' },
        { label: 'Nova Scotia Marriage #13377 (Namesake Control) — Michael Kelly (25, Parents Mich. & Chris. Lynch) & Sarah Jane Jackson (Oct. 17, 1865, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=13377' },
        { label: 'Nova Scotia Marriage #15770 (Lead) — Henry Kelly (Parents Mich & Elizth, Age 29 Conflict) & Rachel Oliver (July 1, 1867, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=15770' },
        { label: 'Nova Scotia Marriage #18728 (Namesake Control) — Bridget Kelly (Parents Mich. & Cath.) & William Allen (Mar. 24, 1868, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=18728' },
        { label: 'Nova Scotia Marriage #26910 (Namesake Control) — Catherine Kelley (Parents Michael & Catherine) & Joseph Hood (Mar. 1, 1870, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=26910' },
        { label: 'Nova Scotia Birth #11841 (Namesake Control) — Margaret Alice Kelly (Parents Michael Kelly & Sarah Jane Jackson, July 28, 1870, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=11841' },
        { label: 'Nova Scotia Birth #11617 (Collateral Lead) — Catherine Ellen Hood, Parents Joseph Hood & Catherine Kelly (Sydney Mines, Oct. 2, 1870)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=11617' },
        { label: 'Nova Scotia Death #5718 (Lead) — John Green (74, Parents George & Elizabeth Green, June 6, 1871, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=5718' },
        { label: '1871 Canada Census (Lead) — Sydney Mines pp. 50–51: John Green (74), Kelly, Lynch & Liscomb (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00631.jpg' },
        { label: '1871 Canada Census (Lead) — Sydney Mines pp. 52–53: James & Rachel Kelly Continuation (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00632.jpg' },
        { label: 'Nova Scotia Marriage #33106 (Namesake Control) — Dec. 3, 1872 Reardon–Walsh RC Ceremony: Witnesses Michael Kelly & Catherine Hood', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=33106' },
        { label: 'Nova Scotia Marriage #45196 (Namesake Control) — Butcher Henry W. Kelly (Parents James & Rachel) & Jane S. Musgrave (Sept. 5, 1876, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=45196' },
        { label: 'Nova Scotia Marriage #62225 (Collateral Lead) — William H. Kelly (Parents James & Rachel) & Annie J. Crew (North Sydney, Jan. 1, 1883)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=62225' },
        { label: 'Nova Scotia Marriage #64358 (Collateral Lead) — Nicholas J. Kelly (32, Parents Michl & Cath., Presbyterian) & Susan McKenzie (Middle River, Mar. 24, 1883)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=64358' },
        { label: 'Nova Scotia Marriage #85745 (Collateral Lead) — Fenwick L. Kelly (25, Parents James & Rachel) & Sadie E. (North Sydney, Jan. 24, 1893)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=85745' },
        { label: 'Nova Scotia Marriage #85729 (Collateral Lead) — Frank D. Kelley (31, Parents James & Rachel) & Blanche Gardner (Antigonish, July 8, 1893)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=85729' },
        { label: 'Nova Scotia Marriage #110911 (Collateral Lead) — Albert Hood (26, Parents Joseph & Catherine) & Lena Gunn (North Sydney, May 17, 1903)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=110911' },
        { label: 'McAlpine’s Nova Scotia Directory 1907–08 (North Sydney, p. 1313, Collateral Lead) — Clifford, W. H., Two James, F. L. & Nicholas J. Kelly on Queen St. (NS Archives)', url: 'https://archives.novascotia.ca/images/directory/pages/1313.jpg' },
        { label: 'Nova Scotia Death #118516 (Collateral Lead) — Nicholas John Kelly, Widower, Farmer, Presbyterian, Lakeside Burial (North Sydney, Sept. 13, 1914)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=118516' },
        { label: 'Nova Scotia Marriage #152669 (Collateral Lead) — Clifford Kelly (Parents W. H. Kelly & Annie Crewe) & Grace May Croft (June 1, 1916)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=152669' },
        { label: 'Nova Scotia Marriage Licence Affidavit #183424 (Collateral Lead) — 1924 George Frederick Leonard Application to Marry Annie Mildred Kelly', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=183424' },
        { label: 'Nova Scotia Delayed Birth #219675 (Namesake Control) — 1925 Hannah (Kelly) Allen Returns for Branch Evans & Thomas Laurence Allen', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=219675' },
        { label: 'Nova Scotia Delayed Birth #155659 (Namesake Guard) — 1926 Jane Susan (Musgrave) Kelly Affidavit for Harrie Hazel Kelly', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=155659' },
        { label: 'Nova Scotia Delayed Birth #158523 (Namesake Guard) — 1927 Jane Musgrave Kelly Affidavit for Olive Grace Kelly', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=158523' },
        { label: 'Nova Scotia Death #219534 (Namesake Control) — Hannah (Kelly) Allen (83, Parents Michael Kelly & Catherine Lynch, May 29, 1927)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=219534' },
        { label: 'Nova Scotia Death #221678 (Collateral Lead) — Albert Hood (Mother Catherine Kelly; 1875[?] vs. Age 56 Conflict, Feb. 27, 1929)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=221678' },
        { label: 'Nova Scotia Delayed Birth #163506 (Lead) — 1929 George Green Affidavit for Joseph Kelly (Parents Henry Kelly & Elizabeth Walsh)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=163506' },
        { label: 'Nova Scotia Death #252651 (Collateral Lead) — Frank Kelly, James Kelly Ltd. (Margin Correction Rachel Waye [?] for Margaret Lynch, Aug. 14, 1930)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=252651' },
        { label: 'Nova Scotia Delayed Birth #164658 (Lead) — 1931 Charles Allen Affidavit Citing Pottles Lake Family Record', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=164658' },
        { label: 'Nova Scotia Death #276578 (Collateral Control) — Jane Musgrave Kelly, Informant Brother-in-Law F. L. Kelly (North Sydney, June 7, 1935)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=276578' },
        { label: 'Nova Scotia Delayed Birth #176453 (Hearsay Lead) — 1936 Augusta Davis Affidavit for Hattie Mary Agnes Kelly (Rachel Gladys Bennett vs. Oliver)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=176453' },
        { label: 'Nova Scotia Death #324995 (Namesake Control) — Howard J. Allen, Son of John Allen & Hannah Kelly (July 2, 1943)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=324995' },
        { label: 'Nova Scotia Death #330399 (Collateral Conflict Lead) — Fenwick L. Kelly (b. 1862, Mother Entered Catherine Hood vs. 1893 Rachel, Feb. 7, 1944)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=330399' },
        { label: 'Nova Scotia Delayed Birth #188765 (Neighbor Context Lead) — June 23, 1944 Dora M. Hagerty Aunt Affidavit for Sybil Elizabeth Green (b. 1874)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=188765' },
        { label: 'Nova Scotia Delayed Birth #111983 (Neighbor Witness Lead) — Aug. 17, 1945 Dora M. Hagerty Affidavit for Sadie Frances Kelly (Parents Michael & Sarah Jackson)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=111983' },
        { label: 'Nova Scotia Delayed Birth #125448 (Collateral Lead) — 1951 Clifford M. Kelly Brother Affidavit & DBS Lemieux Letter for James Crewe Kelly (b. 1890)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=125448' },
        { label: 'Nova Scotia Death #401418 (Witness Control Lead) — Dora Matilda Hagerty, Unmarried, b. Mar. 21, 1857, Age 99 (North Sydney, Aug. 23, 1956)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=401418' },
        { label: 'Nova Scotia Delayed Birth #137462 (Collateral Lead) — 1970 Annie Mildred Kelly Leonard Affidavit, Supt. Kenney Letter & Court Finding #1713 (Frank T. Kelly)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=137462' },
        { label: 'Nova Scotia Historical Review 10(1) (1990), p. 87 — Wagg Locators for John Green Will & 1868 Kelly Deed (NS Archives)', url: 'https://archives.novascotia.ca/pdf/library/NovaScotiaHistoricalReview-10-1-1990.pdf#page=90' },
        { label: 'NS Archives Land Grant Registration Books Guide (Dec. 4, 2015, p. 6) — H–Z Index Reel 12927 & Letter Book P Reel 13023', url: 'https://archives.novascotia.ca/lists/land-grant-registration-books.pdf#page=6' }
      ]
    },
    {
      id: 'elizabeth-musgrave',
      nextLookups: [
        "Locate Cape Breton probate or deed records (start with Wagg 1990 p. 87 locators RG 48 John Green will D p. 196 / W11 reel 132 [check Bragg & Liscomb receipts!] & RG 47 deeds I p. 11 & CC p. 625) explicitly confirming that Widow Elizabeth Green (m. Michael Kelly May 4, 1800) was Elizabeth Musgrave and identifying Isabella (Kelly) Lawley among her heirs.",
        "Check St. George’s Sydney Reel 1 (1785–1827 return) & Reel 2 (separate books; UNB shelf guide / NS Archives films 11909–11910 — observe NS Archives Anglican reproduction restriction) for the 1796 Green marriage, 1814–19 baptisms, and possible 1865 burial while keeping collateral Musgrove women (Ann spinster m. 1800, Eliz. wife of Peter, Jane Isabel b. c. 1809, Jane Susan Musgrave Kelly) strictly separate."
      ],
      chartNotes: 'Primary St. George’s, Sydney Anglican registers (LAC reel C-3026) document Elisabeth Musgrove sponsoring with George Green & Philip Sparling in c. 1795 (image 562), candidate Feb. 1796 marriage of George Green to Elizabeth M[...], Aug. 18, 1798 George Green burial, May 4, 1800 marriage of Widow Elisabeth Green to Michael Kelly (image 628), and 1801 sponsorship of Bartholomew & Ann Musgrove’s child Isabel (image 618). Link from Widow Elizabeth Green to Elizabeth Musgrave is strongly corroborated yet formally provisional; Trinity Church NY index (Mar. 11, 1781) also notes candidate "Elizabeth Mulgrove." Additional Green/Kelly & collateral Musgrave leads (cited only): (1) Green family bridge — June 6, 1871 death of John Green 74 (parents George & Elizabeth Green, informant Charles Green, no maiden name, ID=5718), 1863 Charles Green & Elizabeth Ann Liscomb bond (ID=10689), Oct. 16, 1873 marriage of widow Harriet B. Liscomb (38, parents John & Mary Green, witness Bart. Musgrave) to William Bragg (ID=36118 — matches daughter in Wagg 1990 note 32!), 1893 marriage of George Green (parents Charles & Elizabeth) to Maud Cann (ID=85811 — possible 1929 affiant), 1871 Sydney Mines pp. 50–53, and Wagg 1990 p. 87 locators (RG 48 John Green will D p. 196 / W11 reel 132; RG 47 deeds I p. 11 & CC p. 625); (2) Kelly/Allen controls — 1867 marriage of ship carpenter Henry Kelly (ID=15770), May 1929 George Green affidavit for Joseph Kelly b. 1859 to Henry Kelly & Elizabeth Walsh (ID=163506), 1936 Augusta Davis hearsay affidavit (ID=176453), Oct. 17, 1862 John Allen–Hannah Kelly bond signed by namesake farmer Michael Kelly (ID=10428) + 1927 death of Hannah (Kelly) Allen (ID=219534, parents Michael Kelly & Catherine Lynch, separating b. ~1843–44 from 1811 Hannah) + 1931 Charles Allen Pottles Lake family-record affidavit (ID=164658), 1861 District 4 Abstract 12 agricultural/stock controls (LAC M-875/238–239 & 262–263: crops/stock sit on James Kelly row 6 while Elizabeth Kelly row 7 is blank), and separate Henry W. Kelly / Jane Susan Musgrave Kelly 1926–27 affidavits (ID=155659 & ID=158523) & Jane’s June 7, 1935 death (ID=276578, informant brother-in-law F. L. Kelly — keep Jane strictly separate from proposed Elizabeth and do NOT back-project the later Musgrave marriage or take Jane’s signature for Elizabeth’s hand!), plus Nicholas J. Kelly controls (1883 Middle River Presbyterian marriage naming parents Michl & Cath. ID=64358 & 1914 N. Sydney death ID=118516 — reconcile Presbyterian vs. 1871 Catholic hh before equating with 1867 informant!); (3) Little Bras d’Or Musgrave comparison (1801 John Musgrove & Elizabeth Roberts bond ID=1558 vs. 1868 Henry Musgrave death ID=5163 naming mother "Honora"); (4) C-3026 comparison entries kept distinct (images 624, 611, 640, 647).',
      name: 'Elizabeth Musgrave',
      maidenName: 'Musgrave',
      nicknames: ['Elisabeth Musgrove', 'Widow Elizabeth Green', 'Elizabeth Kelly'],
      dates: '1781 – 1865',
      birthYear: 1781,
      deathYear: 1865,
      deathPlace: 'Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Musgrove–Sparling–Green–Kelly sponsor bridge in 1795–1802 St. George’s, Sydney Anglican registers',
      summary: 'Proposed daughter of United Empire Loyalists Bartholomew Musgrave and Anne Sparling (compare Trinity Church, NY baptism database #909: Elizabeth Mulgrove, born Feb. 22 / bapt. Mar. 11, 1781 to Bartholomew & Ann Mulgrove, sponsored by George, Catharine & Margaret Sparling). Appears as "Elisabeth Musgrove" standing repeatedly beside George Green and Philip Sparling in c. 1795 St. George’s, Sydney baptisms (image 562); after George Green’s 1796 marriage to "Elizabeth M[...]" and Aug. 18, 1798 burial, "the Widow Elisabeth Green" married Michael Kelly on May 4 [or 5], 1800 (image 628) and stood with him as sponsor for Bartholomew & Ann Musgrove’s daughter Isabel in 1801 (image 618).',
      tidbits: [
        {
          title: '1795–1802 St. George’s, Sydney Sponsor & Widowhood Chain (Green → Kelly)',
          text: 'Image 562 (c. 1795) shows Elisabeth Musgrove, George Green, and Philip Sparling standing together as sponsors for three consecutive households (Moore, Bartholomew & Ann Musgrove, Peter & Eleanor Sparling). Subsequent Sydney entries record George Green marrying Elizabeth M[...] (Feb. 1796, image 561, margin cut), George Green’s burial (Aug. 18, 1798, image 635), Widow Elisabeth Green marrying Michael Kelly (May 4, 1800, image 628), Michael & Elisabeth Kelly sponsoring Bartholomew & Ann Musgrove’s child Isabel (1801, image 618), and Margaret Musgrove sponsoring Michael & Elizabeth Kelly’s daughter Mary (July 4, 1802, image 614). Because the 1800 marriage omits her birth surname, the Green → Musgrave identity remains carefully flagged as provisional.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/elizabeth-musgrave-1795-sydney-sponsors.jpg',
          thumb: 'sources/thumbs/elizabeth-musgrave-1795-sydney-sponsors.jpg',
          title: 'Elisabeth Musgrove, George Green & Philip Sparling as Sponsors — c. 1795 St. George’s, Sydney',
          year: 1795,
          type: 'vital',
          citation: 'Library and Archives Canada, MG9-B8-28, St. George’s Anglican Register, Sydney, Cape Breton, Reel C-3026, Image 562',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/562',
          notes: 'Three consecutive baptism groups (Moore, Bartholomew & Ann Musgrove, Peter & Eleanor Sparling) all sponsored by Philip Sparling, George Green, and Elisabeth Musgrove.',
          transcript: TR['elizabeth-musgrave-1795-sydney-sponsors.jpg']
        },
        {
          file: 'sources/kelly-green-1800-sydney-marriage.jpg',
          thumb: 'sources/thumbs/kelly-green-1800-sydney-marriage.jpg',
          title: 'Michael Kelly & Widow Elizabeth Green — May 4, 1800 St. George’s, Sydney Marriage',
          year: 1800,
          type: 'marriage',
          citation: 'Library and Archives Canada, MG9-B8-28, St. George’s Anglican Register, Sydney, Cape Breton, Reel C-3026, Image 628',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/628',
          notes: 'Provisional marriage entry naming "the Widow Elisabeth Green" without birth surname; compare 1795 sponsor group (image 562) and 1801 Musgrove baptism (image 618).',
          transcript: TR['kelly-green-1800-sydney-marriage.jpg']
        },
        {
          file: 'sources/bartholomew-musgrave-1801-sydney-baptism.jpg',
          thumb: 'sources/thumbs/bartholomew-musgrave-1801-sydney-baptism.jpg',
          title: 'Isabel Musgrove Baptism (Sponsors Michael & Elizabeth Kelly) — 1801 St. George’s, Sydney',
          year: 1801,
          type: 'birth',
          citation: 'Library and Archives Canada, MG9-B8-28, St. George’s Anglican Register, Sydney, Cape Breton, Reel C-3026, Image 618',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/618',
          notes: 'Newlyweds Michael Kelly and Elisabeth Kelly stand alongside Ann Musgrove as sponsors for Bartholomew & Ann Musgrove’s daughter Isabel.',
          transcript: TR['bartholomew-musgrave-1801-sydney-baptism.jpg']
        }
      ],
      sources: [
        { label: 'St. George’s, Sydney Anglican Register — Musgrove/Green/Sparling Sponsors (c. 1795, LAC C-3026/562)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/562' },
        { label: 'St. George’s, Sydney Anglican Register — Kelly–Green Marriage (May 4, 1800, LAC C-3026/628)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/628' },
        { label: 'St. George’s, Sydney Anglican Register (Collateral Lead) — Thomas Logman [?] & Ann Musgrove, Spinster (Dec. 22, 1800, LAC C-3026/624)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/624' },
        { label: 'St. George’s, Sydney Anglican Register — Isabel Musgrove Baptism & Kelly Sponsors (1801, LAC C-3026/618)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/618' },
        { label: 'St. George’s, Sydney Anglican Register — Mary Kelly Baptism (July 4, 1802, LAC C-3026/614)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/614' },
        { label: 'St. George’s, Sydney Anglican Register (Collateral Lead) — Richard Logman Baptism; Sponsors George Sparling & Peter Musgrove (Sept. 12, 1802, LAC C-3026/611)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/611' },
        { label: 'St. George’s, Sydney Anglican Register (Comparison Lead) — Charles of Peter & Eliz. Musgrove (May 3, year unclear, LAC C-3026/640)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/640' },
        { label: 'St. George’s, Sydney Anglican Register (Comparison Lead) — Jane Isabel of Peter & Ann Musgrove (Jan. 13, 1813, LAC C-3026/647)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/647' },
        { label: 'Nova Scotia Marriage Bond #1558 (Comparison Lead) — John Musgrove & Elizabeth Roberts (Apr. 1, 1801, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=1558' },
        { label: '1861 Canada Census (District 4 Summary) — Control Totals for Abstract 12 (LAC M-875/238, Lead)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00238.jpg' },
        { label: '1861 Canada Census (District 4 Stock Summary) — Abstract 12 Totals (LAC M-875/239, Lead)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00239.jpg' },
        { label: '1861 Canada Census (Abstract 12 Crops) — James Kelly Row 6 vs. Blank Elizabeth Kelly Row 7 (LAC M-875/262, Lead)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00262.jpg' },
        { label: '1861 Canada Census (Abstract 12 Livestock) — James Kelly Row 6 vs. Blank Elizabeth Kelly Row 7 (LAC M-875/263, Lead)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4108869_00263.jpg' },
        { label: 'Nova Scotia Marriage Bond #10428 (Namesake Control) — John Allen & Hannah Kelly Signed by Farmer Michael Kelly (Oct. 17, 1862)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=10428' },
        { label: 'Nova Scotia Marriage Bond #10689 (Lead) — Charles Green & Elizabeth Ann Liscomb (Jan. 19, 1863, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=10689' },
        { label: 'Nova Scotia Marriage #15770 (Lead) — Henry Kelly (Parents Mich & Elizth, Age 29 Conflict) & Rachel Oliver (July 1, 1867, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=15770' },
        { label: 'Nova Scotia Death #5163 (Conflict Lead) — Henry Musgrave, Mother Honora vs. Jackson 1983 (July 2, 1868, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=5163' },
        { label: 'Nova Scotia Death #5718 (Lead) — John Green (74, Parents George & Elizabeth Green, June 6, 1871, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=5718' },
        { label: 'Nova Scotia Marriage #36118 (Lead) — Widow Harriet B. Liscomb (Parents John & Mary Green, Witness Bart. Musgrave) & Wm. Bragg (Oct. 16, 1873)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=36118' },
        { label: 'Nova Scotia Marriage #85811 (Lead) — George Green (Parents Charles & Elizabeth) & Maud Cann (Nov. 18, 1893, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=85811' },
        { label: 'Nova Scotia Marriage #64358 (Collateral Lead) — Nicholas J. Kelly (32, Parents Michl & Cath., Presbyterian) & Susan McKenzie (Middle River, Mar. 24, 1883)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=64358' },
        { label: 'Nova Scotia Death #118516 (Collateral Lead) — Nicholas John Kelly, Widower, Farmer, Presbyterian, Lakeside Burial (North Sydney, Sept. 13, 1914)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=118516' },
        { label: '1871 Canada Census (Lead) — Sydney Mines pp. 50–51: John Green (74), Kelly, Lynch & Liscomb (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00631.jpg' },
        { label: '1871 Canada Census (Lead) — Sydney Mines pp. 52–53: James & Rachel Kelly Continuation (LAC)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396282_00632.jpg' },
        { label: 'Nova Scotia Delayed Birth #155659 (Namesake Guard) — 1926 Jane Susan (Musgrave) Kelly Affidavit for Harrie Hazel Kelly', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=155659' },
        { label: 'Nova Scotia Delayed Birth #158523 (Namesake Guard) — 1927 Jane Musgrave Kelly Affidavit for Olive Grace Kelly', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=158523' },
        { label: 'Nova Scotia Death #276578 (Collateral Control) — Jane Musgrave Kelly, Informant Brother-in-Law F. L. Kelly (North Sydney, June 7, 1935)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=276578' },
        { label: 'Nova Scotia Death #219534 (Namesake Control) — Hannah (Kelly) Allen (83, Parents Michael Kelly & Catherine Lynch, May 29, 1927)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=219534' },
        { label: 'Nova Scotia Delayed Birth #163506 (Lead) — 1929 George Green Affidavit for Joseph Kelly (Parents Henry Kelly & Elizabeth Walsh)', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=163506' },
        { label: 'Nova Scotia Delayed Birth #164658 (Lead) — 1931 Charles Allen Affidavit Citing Pottles Lake Family Record', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=164658' },
        { label: 'Nova Scotia Delayed Birth #176453 (Hearsay Lead) — 1936 Augusta Davis Affidavit for Hattie Mary Agnes Kelly', url: 'https://archives.novascotia.ca/vital-statistics/birth/?ID=176453' },
        { label: 'Nova Scotia Historical Review 3(2) (1983), pp. 17–18 — Jackson Musgrave Family Comparison (NS Archives)', url: 'https://archives.novascotia.ca/pdf/library/NovaScotiaHistoricalReview-3-2-1983.pdf#page=22' },
        { label: 'Nova Scotia Historical Review 10(1) (1990), p. 87 — Wagg Locators for John Green Will & 1868 Kelly Deed (NS Archives)', url: 'https://archives.novascotia.ca/pdf/library/NovaScotiaHistoricalReview-10-1-1990.pdf#page=90' },
        { label: 'Trinity Church, New York Baptism Index #909 — Elizabeth Mulgrove (Mar. 11, 1781)', url: 'https://registers.trinitywallstreet.org/registers/display_detail.php?id=909&sacr=baptism' }
      ]
    },
    {
      id: 'edward-dalton',
      nextLookups: [
        "DISPROVED ANCESTOR OF WILLIAM DALTON: Newark millwright William Dalton’s proven parents are Stephen & Ann Dalton of Newark (1822 baptism #2354 & 1845 marriage #22). Do not reconnect Edward & Amy to this branch.",
        "If tracing Edward’s separate Nottingham whip-maker line for completeness, inspect Nottingham St. Mary poor rates (1819–28, checking both Snenton/Sneinton St. & Pomfret entries plus trade neighbors Lowe & Smith), recover Sutton’s 1815 directory p. 38, and browse Nottingham St. Mary PR 2044–2045 (1814–20 marriages), PR 2031–2032/2066–2068 (1819–28 baptisms), PR 2055 (1828 burial), PR 2048–2049 (post-1828 remarriage), and PR 3772/3830 (per 2022 Nottinghamshire Archives PR guide pp. 98–100, 106–107)."
      ],
      chartNotes: 'CONFLICT / DISPROVED LINK: St. Mary Nottingham baptism #989 (Dec. 19, 1819, both copies checked — retain "Pomfret Street" vs. 1825/1832 Pomfret Court), Stephen Glover’s 1825 Nottingham Directory (p. 91, scanned: "Whip Makers: Dalton Edward, Snenton-street" above "Lowe and Smith, Snenton-street" — matching BOTH Edward’s 1819 whip-maker trade and the exact street spelling in candidate Amy Dalton’s June 15, 1828 burial #463, though omitted from Glover’s selective alphabetical D list p. 104 & supplement p. 147, with p. 16 naming St. Mary’s Vicar Rev. G. Wilkins D.D. & p. 26 indexing Pipe-str. to Sneinton-st., Pomfret-court to Carter-ga. & Ratcliff-row to Coalp.-lane), Nottingham St. Mary marriage #237 (Mar. 20, 1848, p. 119: whip maker William Dalton of Pipe St., father "Edward Dalton, whip maker," marrying Mary Ann Taylor; groom’s signature distinct from Newark 1845; mother unnamed, Edward not a signer), AND three simultaneous 1851 census households (Nottingham Ratcliffe Row whip maker William Dalton 32, wife Mary 30, children Elizabeth 10 & Edward — predating the 1848 marriage, and son Edward is a child, NOT the 1819 father!; Mansfield stocking makers William 57 & William Jr. 31; vs. Newark Pelham St. millwright William Dalton 28) seal the exclusion of Edward & Amy (Amey) Dalton from our Newark millwright line (1845 marriage #22 naming father Stephen Dalton, millwright). Additional Nottingham trade/directory & map controls (cited only): 1815 Sutton Nottingham Directory (title, p. 22 Sneinton-street spelling, p. 99 Whipcord-makers only with no Whip Makers heading — not an absence test); 1825 Glover supporting leaves (title, contents, p. iv, pp. 16/22/23/26, negative alpha/supplement pp. 104/147/148, alterations/errata); Historic Towns Trust c. 1800 Nottingham East sheet (orientation only, Lovell Johns copyright); 1832 White pp. 213 & 259 (whip maker Jph. Edwards on Sneinton St. — do NOT misread Edwards as Edward Dalton! — & Roderick Clarke on Gedling St.); 1843/44 Glover pp. 33, 123, 183–184 (joiner Thomas Dalton, James & John Turpin distinct from Pipe St. butcher John Turton, Ratcliffe Row by Coalpit Lane); 1864 Francis White (Archive metadata wrongly says 1853!) pp. 189–334 (John Burt baker & James Brittain Jr. whip mfr on Hawkridge/Hawkbridge St. matching 1861 sch. 211/213, distinct pork butcher William Dalton at 3 Parliament Row); and 2022 Nottinghamshire Archives PR guide pp. 98–100, 106–107. Mansfield Woodhouse St. Edmund pp. 43–44 contain NO Dalton in Dec. 1819.',
      name: 'Edward Dalton',
      dates: 'fl. 1819–1825',
      birthPlace: 'Nottingham, Nottinghamshire, England',
      branch: 'wormelle',
      generation: 6,
      status: 'conflict',
      tagline: 'Nottingham whip maker (1819 Pomfret St., 1825 Snenton-street, 1848 marriage) — EXCLUDED from Newark Dalton line',
      summary: 'Recorded with wife Amy (duplicate copy "Amey") at St. Mary’s, Nottingham (p. 314, entry #989, Dec. 19, 1819) as a whip maker of Pomfret Street baptizing a son William, listed under Whip Makers in Glover’s 1825 Nottingham Directory (p. 91: "Dalton Edward, Snenton-street" — matching the exact street of candidate Amy Dalton’s June 15, 1828 burial), and named as "Edward Dalton, whip maker" on son William’s March 20, 1848 St. Mary, Nottingham marriage (#237, Pipe Street) to Mary Ann Taylor. Secondary 2004 Dalton Genealogical Society notes conflated that Nottingham child with our Newark millwright William Dalton — but primary June 16, 1845 Newark marriage #22 and April 12, 1822 Newark baptism #2354 prove our William Dalton’s parents were Stephen and Ann Dalton, millwrights of Newark. Retained here strictly as a flagged conflict/excluded candidate.',
      tidbits: [
        {
          title: '1819 Baptism, 1825 Snenton-street Whip Maker Listing & 1848 St. Mary Marriage Exclude Edward Dalton',
          text: 'Both copies of St. Mary Nottingham baptism #989 (Dec. 19, 1819) identify Edward Dalton as a Nottingham whip maker on Pomfret Street, Stephen Glover’s 1825 Nottingham Directory (p. 91) prints "Dalton Edward, Snenton-street" first under Whip Makers (immediately above Lowe and Smith; exact street spelling of candidate Amy Dalton’s June 15, 1828 burial #463, though omitted from Glover’s selective alphabetical D list p. 104), and Nottingham St. Mary marriage #237 (Mar. 20, 1848, p. 119; header retains 1847) independently confirms his son William Dalton ("Whip Maker", Pipe Street — indexed to Sneinton-street in 1825 p. 26 — father "Edward Dalton, whip maker") married Mary Ann Taylor (groom signing William Dalton; witnesses James Taylor & Maryann Dalton by mark; groom’s mother unnamed; no signature by Edward). Meanwhile Mansfield Woodhouse St. Edmund pp. 43–44 have no Dalton among the five Dec. 1819 baptisms. Our Newark millwright William Dalton married Mary Ann Noble in Newark in 1845 naming father Stephen Dalton, millwright.',
          confidence: 'conflict'
        }
      ],
      documents: [
        {
          file: 'sources/edward-dalton-1819-nottingham-baptism.jpg',
          thumb: 'sources/thumbs/edward-dalton-1819-nottingham-baptism.jpg',
          title: 'William, Son of Edward & Amy Dalton (Whip Maker) — Dec. 19, 1819 St. Mary, Nottingham (#989)',
          year: 1819,
          type: 'birth',
          citation: 'Nottinghamshire, England, Church of England Baptisms — St. Mary, Nottingham, 1819, p. 314, Entry 989 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61839/images/i2265669-00319',
          notes: 'Primary register for whip maker Edward & Amy Dalton of Pomfret St., Nottingham — proves this 1819 child is NOT Newark millwright William Dalton (son of Stephen & Ann).',
          transcript: TR['edward-dalton-1819-nottingham-baptism.jpg']
        },
        {
          file: 'sources/edward-dalton-1825-nottingham-directory.jpg',
          thumb: 'sources/thumbs/edward-dalton-1825-nottingham-directory.jpg',
          title: 'Edward Dalton, Whip Maker, Snenton-street — Glover’s 1825 Nottingham Directory (p. 91)',
          year: 1825,
          type: 'vital',
          citation: 'Stephen Glover, The Nottingham Directory for 1825 (Univ. of Leicester Special Collections LUL19005, IIIF seq. 92 / image 255347), p. 91',
          sourceUrl: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255347/full/900,/0/default.jpg',
          notes: 'Contemporary trade directory listing "Dalton Edward, Snenton-street" first under Whip Makers (matching 1819 baptism trade and 1828 candidate burial street; no spouse, house number, or autograph; strictly excluded from Newark millwright line).',
          transcript: TR['edward-dalton-1825-nottingham-directory.jpg']
        }
      ],
      sources: [
        { label: 'Historic Towns Trust — Nottingham circa 1800, East Sheet (Sneinton St. / Coalpit Lane Orientation Lead)', url: 'https://2408442e-11d5-4e12-b5c9-2f7adde2bbd9.usrfiles.com/ugd/240844_e9fcf12b4d244d3b88466015a2ee4d41.pdf' },
        { label: 'Nottingham Directory (Sutton, 1815, Title, img 162795) — Selective Edition Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:162795/full/946,/0/default.jpg' },
        { label: 'Nottingham Directory (Sutton, 1815, p. 22, img 162822) — Sneinton-street Spelling (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:162822/full/946,/0/default.jpg' },
        { label: 'Nottingham Directory (Sutton, 1815, p. 99, img 162899) — Whipcord-makers Only, No Whip Makers Heading (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:162899/full/852,/0/default.jpg' },
        { label: 'St. Mary, Nottingham Baptism #989 — William, Son of Edward & Amy Dalton (Dec. 19, 1819, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/i2265669-00319' },
        { label: 'Glover’s Nottingham Directory (1825, Title, img 255256) — Selective Coverage Context (Lead, Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p16445coll4:255256/full/1050,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, Contents, img 255257) — Section Index (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p16445coll4:255257/full/775,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. iv, img 255258) — Whip Makers p. 91 & Supplement Index (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p16445coll4:255258/full/1050,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 16, img 255270) — St. Mary’s Vicar Rev. G. Wilkins D.D. & Poor-Rate Officers (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255270/full/1020,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 22, img 255276) — Principal Streets: Carter-gate, Coalpit-lane & Gedling-street (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255276/full/1020,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 23, img 255277) — Sneinton-street Spelling (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255277/full/900,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 26, img 255280) — Pipe-str. to Sneinton-st., Pomfret-court & Ratcliff-row Index (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255280/full/930,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 91, img 255347) — Whip Makers: Edward Dalton, Snenton-street (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255347/full/900,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 104, img 255370) — Alpha D Check: No Dalton Listed Despite p. 91 Trade Entry (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255370/full/930,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 147, img 255434) — Supplement D Check: No Dalton (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255434/full/852,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 148, img 255435) — Supplement T Check: No Taupin (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255435/full/1020,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, Alterations, img 255436) — Through p. 89, No Amendment to p. 91 (Lead, Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p16445coll4:255436/full/1210,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, Errata, img 255437) — Skips p. 91 (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255437/full/852,/0/default.jpg' },
        { label: 'St. Mary, Nottingham Marriage #237 — William Dalton (Father Edward, Whip Maker) & Mary Ann Taylor (Mar. 20, 1848, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61840/images/i2264886-00126' },
        { label: '1851 England Census — Whip Maker William Dalton (32, Ratcliffe Row, Nottingham) & Children Elizabeth (10) & Edward (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8860/images/NTTHO107_2132_2133-0154' },
        { label: '1841 England Census (Control) — Mansfield William Dalton Elder (45) & Junior (20) (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8978/images/NTTHO107_858_860-0159' },
        { label: '1851 England Census (Control) — Mansfield Stocking Makers William (57) & William Jr. (31) (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8860/images/NTTHO107_2123_2124-0762' },
        { label: 'Mansfield Woodhouse Negative Check — St. Edmund pp. 43–44: No Dalton in Dec. 1819 Baptisms (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/61838_b1010276-00052' },
        { label: 'William White, Nottinghamshire Directory (1832), pp. 213 & 259 — Nottingham Whip Makers & Sneinton/Pomfret Context (Lead, Archive.org)', url: 'https://archive.org/details/historygazettee03whitgoog/page/n262/mode/1up' },
        { label: 'Stephen Glover, Nottingham Directory (taken 1843, pub. 1844), pp. 33, 123, 183–184 — Dalton, Turpin vs. Turton & Ratcliffe Row (Lead, Archive.org)', url: 'https://archive.org/details/historydirectory00glov/page/n178/mode/1up' },
        { label: 'Francis White & Co., Nottinghamshire Directory (May 1864; metadata 1853), pp. 189–334 — Hawkridge St. & Distinct Pork Butcher Wm. Dalton (Lead, Archive.org)', url: 'https://archive.org/details/nottinghamshire00cogoog/page/n215/mode/1up' },
        { label: 'Nottinghamshire Archives Parish Register List (Aug. 2022, pp. 98–100, 106–107) — Nottingham St. Mary & St. Paul PR 2031–3830 (Lead)', url: 'https://www.inspireculture.org.uk/documents/2780/Ancestry_PRs_all_25_Aug_2022.pdf#page=99' },
        { label: 'Newark Parish Marriage #22 — Proving Stephen Dalton, Millwright (June 16, 1845, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61840/images/i1653483-00018' }
      ]
    },
    {
      id: 'amy-taupin',
      nextLookups: [
        "DISPROVED ANCESTOR OF WILLIAM DALTON: Newark millwright William Dalton’s proven mother is Ann (wife of Stephen Dalton, millwright of Newark). Also note the maiden surname 'Taupin' does not appear on the 1819 St. Mary Nottingham baptism, the 1828 Snenton Street candidate burial, Glover’s 1825 Nottingham directory (p. 137/148 negative check), or son William’s 1848 St. Mary marriage — check St. Mary poor rates (1819–28, Snenton St. & Pomfret) and browse St. Mary PR 2044–2045 (1814–20 marriages), PR 2032 (sibling baptisms) & PR 2055 (1828 burial) per 2022 Nottinghamshire Archives PR guide pp. 98–100 before assigning Taupin."
      ],
      chartNotes: 'CONFLICT / DISPROVED LINK: St. Mary Nottingham baptism #989 (Dec. 19, 1819) names "Edward & Amy" (2nd copy "Amey") Dalton of Pomfret Street, whip maker — with NO maiden surname "Taupin" — while son William’s March 20, 1848 St. Mary marriage #237 (naming father Edward Dalton, whip maker; mother omitted) and simultaneous 1851 Nottingham Ratcliffe Row census (whip maker William 32, wife Mary 30, children Elizabeth 10 & Edward — separate from Newark Pelham St. millwright William Dalton 28!) seal the exclusion of this Nottingham whip-maker family from Newark millwright William Dalton (son of Stephen & Ann Dalton). Nottingham directory/register leads (cited only; no tie to maiden name Taupin established): 1815 Sutton Nottingham Directory (title, p. 22 Sneinton-street spelling, p. 99 Whipcord-makers only — not an absence test); 1825 Glover Nottingham Directory (p. 91 lists Edward Dalton, Whip Maker, Snenton-street — matching exact street of candidate Amy Dalton’s June 15, 1828 burial #463, though supplying no spouse/maiden name; p. 16 St. Mary’s Vicar Rev. G. Wilkins D.D.; pp. 22–23/26 Pipe-str. -> Sneinton-st., Pomfret-court & Ratcliff-row; negative checks on selective alpha pp. 104 [no Dalton] & 137 [no Taupin; James Taylor academy unlinked to 1848 witness], supplement pp. 147–148, & alterations/errata); Historic Towns Trust c. 1800 Nottingham East sheet (orientation only, Lovell Johns copyright); 1832 White pp. 213 & 259 (Sneinton St. whip maker Jph. Edwards — do NOT misread Edwards as Edward Dalton! — & Pomfret Court vs. 1819 Pomfret St.), 1843/44 Glover pp. 123 & 183–184 (James & John Turpin distinct from Pipe St. butcher John Turton), 1864 Francis White (metadata wrongly 1853) pp. 189–334 (Hawkridge St. Burt/Brittain & distinct pork butcher Wm. Dalton), and 2022 Nottinghamshire Archives PR guide pp. 98–100, 106–107 (PR 2044–2045, 2031, 2055, 2066–2068). Mansfield Woodhouse St. Edmund pp. 43–44 contain NO Dalton in Dec. 1819.',
      name: 'Amy Taupin',
      maidenName: 'Taupin',
      nicknames: ['Amy Dalton', 'Amey Dalton'],
      dates: 'fl. 1819',
      birthPlace: 'Nottingham, Nottinghamshire, England',
      branch: 'wormelle',
      generation: 6,
      status: 'conflict',
      tagline: 'Wife of Nottingham whip maker Edward Dalton (1819) — EXCLUDED from our Newark Dalton line; "Taupin" unproven',
      summary: 'Named "Amy" (and "Amey" in the duplicate copy) alongside husband Edward Dalton, whip maker of Pomfret Street, Nottingham on St. Mary’s baptism #989 (December 19, 1819) for a son William. The maiden surname "Taupin" does not appear in the baptismal register and remains unproven. More importantly, primary 1822/1845 Newark records prove our millwright William Dalton’s parents were Stephen and Ann Dalton of Newark, excluding Edward and Amy from this lineage.',
      tidbits: [
        {
          title: 'Excluded From Newark Dalton Line & Maiden Name "Taupin" Unproven',
          text: 'Both copies of St. Mary Nottingham #989 (Dec. 19, 1819) give only "Edward & Amy/Amey Dalton, Pomfret Street, Whip Maker" (no surname Taupin; a June 15, 1828 St. Mary burial of Amy Dalton, age 31, Snenton Street gives no husband or maiden name). Our Newark millwright William Dalton was baptized Apr. 12, 1822 to Stephen & Ann Dalton.',
          confidence: 'conflict'
        }
      ],
      documents: [
        {
          file: 'sources/edward-dalton-1819-nottingham-baptism.jpg',
          thumb: 'sources/thumbs/edward-dalton-1819-nottingham-baptism.jpg',
          title: 'William, Son of Edward & Amy Dalton (Whip Maker) — Dec. 19, 1819 St. Mary, Nottingham (#989)',
          year: 1819,
          type: 'birth',
          citation: 'Nottinghamshire, England, Church of England Baptisms — St. Mary, Nottingham, 1819, p. 314, Entry 989 (Ancestry)',
          sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61839/images/i2265669-00319',
          notes: 'Records mother as "Amy" (2nd copy "Amey") with no maiden surname Taupin; excluded from Newark millwright William Dalton.',
          transcript: TR['edward-dalton-1819-nottingham-baptism.jpg']
        }
      ],
      sources: [
        { label: 'Historic Towns Trust — Nottingham circa 1800, East Sheet (Sneinton St. / Coalpit Lane Orientation Lead)', url: 'https://2408442e-11d5-4e12-b5c9-2f7adde2bbd9.usrfiles.com/ugd/240844_e9fcf12b4d244d3b88466015a2ee4d41.pdf' },
        { label: 'Nottingham Directory (Sutton, 1815, Title, img 162795) — Selective Edition Context (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:162795/full/946,/0/default.jpg' },
        { label: 'Nottingham Directory (Sutton, 1815, p. 22, img 162822) — Sneinton-street Spelling (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:162822/full/946,/0/default.jpg' },
        { label: 'Nottingham Directory (Sutton, 1815, p. 99, img 162899) — Whipcord-makers Only, No Whip Makers Heading (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:162899/full/852,/0/default.jpg' },
        { label: 'St. Mary, Nottingham Baptism #989 — William, Son of Edward & Amy Dalton (Dec. 19, 1819, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/i2265669-00319' },
        { label: 'Mansfield Woodhouse Negative Check — St. Edmund pp. 43–44: No Dalton in Dec. 1819 Baptisms (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61839/images/61838_b1010276-00052' },
        { label: 'Glover’s Nottingham Directory (1825, Title, img 255256) — Selective Coverage Context (Lead, Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p16445coll4:255256/full/1050,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, Contents, img 255257) — Section Index (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p16445coll4:255257/full/775,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. iv, img 255258) — Whip Makers p. 91 & Supplement Index (Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p16445coll4:255258/full/1050,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 16, img 255270) — St. Mary’s Vicar Rev. G. Wilkins D.D. & Poor-Rate Officers (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255270/full/1020,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 22, img 255276) — Principal Streets: Carter-gate, Coalpit-lane & Gedling-street (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255276/full/1020,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 23, img 255277) — Sneinton-street Spelling (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255277/full/900,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 26, img 255280) — Pipe-str. to Sneinton-st., Pomfret-court & Ratcliff-row Index (Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255280/full/930,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 104, img 255370) — Alpha D Check: No Dalton Listed Despite p. 91 Trade Entry (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255370/full/930,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 137, img 255419) — Alpha T Check: No Taupin Listed (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255419/full/1020,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 147, img 255434) — Supplement D Check: No Dalton (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255434/full/852,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, p. 148, img 255435) — Supplement T Check: No Taupin (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255435/full/1020,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, Alterations, img 255436) — Through p. 89, No Amendment to p. 91 (Lead, Univ. of Leicester)', url: 'https://cdm16445.contentdm.oclc.org/iiif/2/p16445coll4:255436/full/1210,/0/default.jpg' },
        { label: 'Glover’s Nottingham Directory (1825, Errata, img 255437) — Skips p. 91 (Lead, Univ. of Leicester)', url: 'https://specialcollections.le.ac.uk/iiif/2/p16445coll4:255437/full/852,/0/default.jpg' },
        { label: 'Candidate Burial Lead — Amy Dalton, Age 31, St. Mary Nottingham (June 15, 1828, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61841/images/i2265725-00241' },
        { label: 'William White, Nottinghamshire Directory (1832), pp. 213 & 259 — Nottingham Whip Makers & Sneinton/Pomfret Context (Lead, Archive.org)', url: 'https://archive.org/details/historygazettee03whitgoog/page/n262/mode/1up' },
        { label: 'Stephen Glover, Nottingham Directory (taken 1843, pub. 1844), pp. 33, 123, 183–184 — Dalton, Turpin vs. Turton & Ratcliffe Row (Lead, Archive.org)', url: 'https://archive.org/details/historydirectory00glov/page/n178/mode/1up' },
        { label: 'St. Mary, Nottingham Marriage #237 — William Dalton (Father Edward, Whip Maker; Mother Unnamed) (Mar. 20, 1848, Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/61840/images/i2264886-00126' },
        { label: '1851 England Census — Whip Maker William Dalton (32, Ratcliffe Row, Nottingham) Sealing Newark Exclusion (Ancestry)', url: 'https://www.ancestry.com/imageviewer/collections/8860/images/NTTHO107_2132_2133-0154' },
        { label: 'Francis White & Co., Nottinghamshire Directory (May 1864; metadata 1853), pp. 189–334 — Hawkridge St. & Distinct Pork Butcher Wm. Dalton (Lead, Archive.org)', url: 'https://archive.org/details/nottinghamshire00cogoog/page/n215/mode/1up' },
        { label: 'Nottinghamshire Archives Parish Register List (Aug. 2022, pp. 98–100, 106–107) — Nottingham St. Mary & St. Paul PR 2031–3830 (Lead)', url: 'https://www.inspireculture.org.uk/documents/2780/Ancestry_PRs_all_25_Aug_2022.pdf#page=99' }
      ]
    },

    // --- Gen 7 (Pink bonus: United Empire Loyalists Musgrave & Sparling) ---
    {
      id: 'bartholomew-musgrave',
      nextLookups: [
        "Inspect Shelburne County Deeds Index 1784–1820 (NS Archives reel 18703) & Vol. 1 (reel 18707, 2014-011 Vol. 1, pp. 451–452 cited by Jackson 1983 p. 11 n.15 — deed unseen; UNB Loyalist Coll. reels 1–2) using Crown Index Sheet 19 lot locators (McNutt’s Island lot 33 & Lower Jordan Bay lot 98) for subsequent conveyances/spousal releases; locate the missing 1790 Sable River 100-acre instrument under Shelburne/Queens (Gilroy 1980 p. 96 'Not reg’d' means only not marked registered, giving no reason for departure); check Cape Breton Deeds Index 1 (1786–1865, reel 20657) & Register L (1837–38, reel 17282) under Musgrove/Musgrave/Kelly/Green (distinguishing younger 1807 Bartholomew).",
        "Check Cape Breton probate estates (FamilySearch J1–J8 1833–35 & J8–L 1835–44), St. George’s Sydney Reel 2 (UNB MIC-Loyalist FC LCR .N6G4S9R4 db 265 / NS Archives MG 4 no. 147 / NAC C-3026 — Reel 1 stops at 1827; Reel 2 covers burials 1813–1883 to test unverified 1837/1833 death dates; written church permission required), Rev. Ranna Cossit’s papers/letter book, UNB Naval Office Shipping Lists Reel 2 (CO 221/34, Sydney 1794–97 all quarters — skips 1791; test for shallop Success with Philip Sparling & Bartholomew Musgrave alongside RG 12 1791 registration), and the original Sept. 27, 1778 New York marriage bond (indexed as Bartholomew Mercereau & Ann Sparling) to verify Ann’s maiden name and confirm Elizabeth (Musgrave) Kelly as an heir."
      ],
      chartNotes: 'Verified by five primary archival scans: 1782–83 Port Roseway Associates NY roll ("Barthow: Musgrave", household of 5, recommended by "Mr. Sparling"), 1785 Shelburne & 1795/1801 Sydney Anglican registers with wife Ann, and the 1802 Cape Breton Executive Council endorsement on RG 20 B 25 p. 3 ("Complied with if not in the Reservation" for the July 22, 1802 Seal Brook gristmill petition listing Bartholomew Musgrave & Michal Kelley on p. 2 — no autographs or proof of completed mill; compare June 2, 1819 George Chalmers petition RG 20 B 2100 ID=2093 noting uncle John Stewart [abstract Stuart] "has a Mill in the Northwest Arm" without naming Seal Brook or Musgrave!), plus 1784 Shelburne town & warehouse lots (W.H.L.), 1785 McNutt’s Island 50 ac lot 33, 1790 Sable River 100 ac ("Not reg’d" in Gilroy 1980 p. 96 — only means not marked registered, not a proven departure cause!), 1788 Shelburne baptism of son Bartholomew Jr., and son Peter’s 1866 North Sydney death (born NY c. 1783, father Bartholomew Musgrave, Seaman). Additional St. George’s Sydney C-3026 entries (cited only): primary image 632 (1799: Bartholomew Musgrove sponsor — older man favored); primary image 597 (1804: baptism of daughter Jane — mother & DOB omitted); lead image 593 (~July 14, 1805: ambiguous between father and 17-year-old son); UNB St. George’s Sydney microfilm shelf list (FC LCR .N6G4S9R4, db 265) confirms Reel 1 stops at 1827 and Reel 2 covers burials 1813–1883 (unverified 1837/1833 dates unseen). McNutt’s Island (Pitcher ID=658, file 1785-148) & Crown map context (cited only): June 17, 1785 Gov. Parr warrant to Charles Morris (img 201106017: Moses Pitcher & 35 others, 2,000 ac; Bartholomew named on separate annex list 201106026 for 50-ac lot 33), June 25 Surveyor General of Woods Cert. No. 321 signed by Dep. Surv. Genl. Samuel Paine (imgs 201106020–201106022: non-reservation certificate, docket "No fee / Charles Morris", distinct from lot 33), and Draft of Grant No. 66 verso docket (img 201106024, no registration proof); NS Dept. of Lands & Forests Crown Grant Index Sheet 19 (compiled 1945, updated Mar. 2009) plots "33 Bart. Musgrave" near Northeast Bluff on McNutt’s Island & "98 P. Sparling" north of Lower Jordan Bay (correcting Elva Jackson 1983 p. 10 n. 12’s citation of Sheet 18; later index map with no occupancy or kinship proof). Cape Breton, Shelburne & Schenectady collateral/control leads (cited only): (1) 1767 Schenectady ED 46 schooling account — MISTAKEN-IDENTITY WARNING: pupils "Bartholomew & Anne" lack surnames and match Ryer Schermerhorn’s own children (do NOT assume Musgrave/Sparling!), alongside 1774 GenL 99 Peter Sparling letter index; (2) Shelburne/Cape Negro Sparling & Musgrave leads (no kinship to Bartholomew/Ann proved) — May 18, 1784 Andrew Hogarth draft 48 (ID=331, 5 sheets: Peter Sparling allotted 50-acre Mason’s Division lot 98) and Samuel Perry Cape Negro file (ID=655, file 1785-145): Sept. 30, 1785 warrant & annex (201105992/201105994: William Musgrave [NOT Bartholomew!] & Peter Sparling braced for farm lot 28, 37 ac, shared with John Omand — directly contradicting Jackson 1983 p. 10’s "97 acres" claim!), Oct. 1, 1785 Morris report (201105993: interlined "five"/"forty four" over crossed "four"/"Sixty" with uncrossed "Eight", reflecting the annex 5,468 subtotal vs. 5,544 draft total), and Oct. 4 Woods Cert. No. 366 signed by Samuel Paine for 5,468 ac (201105996–201105998; neither tract total applies to William Musgrave or Peter Sparling); (3) 1981 UNB Naval Office Shipping Lists guide (CO 221/34 covers Sydney 1794–97, skipping 1791); (4) Cape Breton land files behind the Aug. 15, 1818 Adam Moore caveat naming the Musgraves (NO Musgrave signature or land title on any of these leaves!) — RG 20 B2150 (Portal ID=2145, William Jackson, NW Arm of Sydney River): p. 1 (202542766, sworn Aug. 25, 1818 before Charles R. Ward, J.P., signed by mark "Wm X Jackson", 20 yrs. on lot, cultivation on recent escheat of "one Lemyn", willing to remunerate Sparling for escheat expense, endorsed lower right "Granted / Geo. R. Ainslie / Lt. Governor & M. General"), p. 2 reverse docket (202542767, faint warrant notation), Aug. 25, 1818 escheat certificate (202542768, distinguishing June 4, 1818 escheat of original grantee Jacob Lemyn Lot 10 from the later 65-acre survey), Mar. 1, 1819 survey return (202542772, 65 acres "Echo Hall" adjoining Lot 9 William & Samuel Jackson), reverse Crown reservation certificate (202542773, does not adjudicate caveat), & Mar. 1, 1819 plan (202542774, labeling "Echo Hall", William Jackson 65 ac, Stewarts Mills, Sawmill Lake, Reservation & Lot 9 William & Samuel Jackson — caveators NOT shown as owners); companion RG 20 B2149 (Portal ID=2144, 1819 David Jackson, age 23, 2 children): p. 1 (202542764, mark seeking rear land of Jacob Lemyn grant toward Saw Mill Lake & citing unnamed grandfather’s land — comparison with David in B2150 caveat; no kinship inferred) & p. 2 reverse endorsement/pencil firewood note (202542765, distinct from authorization); earlier RG 20 B277 (Portal ID=336, 1807 Thomas Andrews): p. 1 (202515052, seeking 1789 Jacob Lyman grant adjoining Samuel Jackson, unable to pay escheat — place/name comparison only) & p. 2 (202515053, Dec. 7, 1807 refusal due to prior grant, >10 yrs. before 1818 escheat); (5) 1810 Crawley survey plans at Leeches Creek (Lots 1–3 Peter Musgrove, George Sparling, Thomas Andress), 1838 Cape Breton censuses, Little Bras d’Or deaths (1865 George & 1868 Henry mother "Honora" vs. Jackson 1983), & Sparling bonds/land files (1803 Jacob, 1820 Margaret Ann collision, 1818–23 Jacob B2150 p. 4 / B2278 / B2961).',
      name: 'Bartholomew Musgrave',
      nicknames: ['Bartholomew Musgrove', 'Barthow. Musgrave'],
      dates: '1757 – 1837',
      birthYear: 1757,
      deathYear: 1837,
      birthPlace: 'Penrith, England',
      deathPlace: 'Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 7,
      status: 'verified',
      tagline: 'United Empire Loyalist seaman (1782 NY Port Roseway roll recommended by Mr. Sparling → Shelburne → Sydney)',
      summary: 'United Empire Loyalist seaman who appears on the 1782–83 New York Port Roseway Associates roll ("Barthow: Musgrave," household of 5 — 1 man, 1 woman, 3 children — recommended by "Mr. Sparling") prior to evacuating to Shelburne, Nova Scotia (McNutt’s Island lot 33 in 1785; Christ Church baptisms of Anna Sept. 18, 1785 and Bartholomew Jr. Apr. 13, 1788). Relocated to Sydney / Northwest Arm, Cape Breton by 1792–1802 (St. George’s Anglican baptisms of Sarah 1792, c. 1795 child, and Isabel 1801 with Michael & Elizabeth Kelly as sponsors; 1802 Seal Brook petition; distinguished from son Bartholomew Jr. in an 1818 caveat).',
      tidbits: [
        {
          title: '1782–83 Port Roseway Roll ("Recommended by Mr. Sparling") & Shelburne/Sydney Registers',
          text: 'LAC MG 9, B 9-14 Vol. 1 p. (14) lists "Barthow: Musgrave" with 1 man, 1 woman, and 3 children (total 5) recommended directly by "Mr. Sparling" — corroborated by son Peter Musgrave’s Aug. 1, 1866 North Sydney death (age 83, born New York, parents Bartholomew Musgrave, Seaman & Ann). Subsequent Christ Church Shelburne (1785, 1788) and St. George’s Sydney (1792, c. 1795, 1799 sponsor C-3026/632, 1801 Isabel, 1804 daughter Jane C-3026/597 [no mother/DOB given]) Anglican registers track Bartholomew & Ann Musgrove from Shelburne to Cape Breton, while distinguishing Bartholomew Sr. from son Bartholomew Jr. (bapt. Apr. 13, 1788; m. Hannah 1807; making a ~July 14, 1805 sponsor entry C-3026/593 with Peter & Ann Grant ambiguous between father and 17-year-old son).',
          confidence: 'verified'
        }
      ],
      documents: [
        {
          file: 'sources/bartholomew-musgrave-1782-loyalist-associates.jpg',
          thumb: 'sources/thumbs/bartholomew-musgrave-1782-loyalist-associates.jpg',
          title: 'Bartholomew Musgrave (Household of 5, Recommended by Mr. Sparling) — 1782–83 Port Roseway Associates',
          year: 1782,
          type: 'vital',
          citation: 'Library and Archives Canada, MG 9, B 9-14, Vol. 1, Port Roseway Associates (New York / Shelburne), Reel H-984, Image 20, p. (14)',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_h984/20',
          notes: 'Primary Loyalist evacuation list showing "Barthow: Musgrave" (1 man, 1 woman, 3 children, total 5) recommended by "Mr. Sparling."',
          transcript: TR['bartholomew-musgrave-1782-loyalist-associates.jpg']
        },
        {
          file: 'sources/bartholomew-musgrave-1785-shelburne-baptism.jpg',
          thumb: 'sources/thumbs/bartholomew-musgrave-1785-shelburne-baptism.jpg',
          title: 'Anna, Daughter of Bartholomew & Ann Musgrove — Sept. 18, 1785 Shelburne Baptism',
          year: 1785,
          type: 'birth',
          citation: 'Library and Archives Canada, MG9-B8-27-2, Christ Church Anglican Register, Shelburne, NS, Reel C-3026, Image 363, p. (3)',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/363',
          notes: 'Records Sept. 18, 1785 baptism of Anna, daughter of Barto. & Ann Musgrove in Shelburne (followed by son Bartholomew Apr. 13, 1788, image 369).',
          transcript: TR['bartholomew-musgrave-1785-shelburne-baptism.jpg']
        },
        {
          file: 'sources/elizabeth-musgrave-1795-sydney-sponsors.jpg',
          thumb: 'sources/thumbs/elizabeth-musgrave-1795-sydney-sponsors.jpg',
          title: 'Bartholomew & Ann Musgrove with Sparling/Green/Musgrove Sponsors — c. 1795 St. George’s, Sydney',
          year: 1795,
          type: 'vital',
          citation: 'Library and Archives Canada, MG9-B8-28, St. George’s Anglican Register, Sydney, Cape Breton, Reel C-3026, Image 562',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/562',
          notes: 'Bartholomew & Ann Musgrove appear alongside Peter & Eleanor Sparling and Moore parents, all sponsored by Philip Sparling, George Green & Elisabeth Musgrove.',
          transcript: TR['elizabeth-musgrave-1795-sydney-sponsors.jpg']
        },
        {
          file: 'sources/bartholomew-musgrave-1801-sydney-baptism.jpg',
          thumb: 'sources/thumbs/bartholomew-musgrave-1801-sydney-baptism.jpg',
          title: 'Isabel, Daughter of Bartholomew & Ann Musgrove (Sponsors Michael & Elizabeth Kelly) — 1801 Sydney',
          year: 1801,
          type: 'birth',
          citation: 'Library and Archives Canada, MG9-B8-28, St. George’s Anglican Register, Sydney, Cape Breton, Reel C-3026, Image 618',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/618',
          notes: 'Records baptism of daughter Isabel to Bartholomew Musgrove & wife Ann, sponsored by Michael Kelly, Elisabeth Kelly & Ann Musgrove.',
          transcript: TR['bartholomew-musgrave-1801-sydney-baptism.jpg']
        },
        {
          file: 'sources/bartholomew-musgrave-1802-seal-brook-ruling.jpg',
          thumb: 'sources/thumbs/bartholomew-musgrave-1802-seal-brook-ruling.jpg',
          title: 'Cape Breton Executive Council Ruling on 1802 Northwest Arm Gristmill Petition (RG 20 B 25)',
          year: 1802,
          type: 'vital',
          citation: 'Nova Scotia Archives, Cape Breton Land Petitions, RG 20 B 25 (Portal ID 43, p. 3, image 202514134)',
          sourceUrl: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=43&Doc=document&Page=202514134',
          notes: 'Reverse Council endorsement ("Complied with if not in the Reservation") on the July 22, 1802 Seal Brook gristmill petition listing Bartholomew Musgrave & Michael Kelly ("Michal Kelley") on p. 2 (no autographs, kinship, or proof of completed mill).',
          transcript: TR['bartholomew-musgrave-1802-seal-brook-ruling.jpg']
        }
      ],
      sources: [
        { label: 'Schenectady Historical Society ED 46 Index (Mistaken-Identity Warning) — 1767 Peter Sparling Schooling Account (Bartholomew & Anne Match Schermerhorn Children)', url: 'https://schenectadyhistorical.org/wp-content/uploads/2022/07/Historic-Manuscripts-Collection-Education-Documents.pdf#page=4' },
        { label: 'Schenectady Historical Society GenL 99 Index (Lead) — Mar. 10, 1774 Peter Sparling Letter to Reyer Schermerhorn', url: 'https://schenectadyhistorical.org/wp-content/uploads/2022/07/Historic-Manuscripts-Collection-General-Letters-2021.pdf#page=7' },
        { label: 'Port Roseway Associates Roll (1782–83) — Bartholomew Musgrave (LAC H-984/20)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_h984/20' },
        { label: 'NS Land Papers (May 18, 1784, Lead) — Andrew Hogarth Draft 48 Sheet 1: Grantee Peter Sparling (NS Archives ID=331/201101573)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=331&Doc=draft&Page=201101573' },
        { label: 'NS Land Papers (May 18, 1784, Lead) — Andrew Hogarth Draft 48 Sheet 2: Mason’s Division 50-Ac Lots (NS Archives ID=331/201101574)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=331&Doc=draft&Page=201101574' },
        { label: 'NS Land Papers (May 18, 1784, Lead) — Andrew Hogarth Draft 48 Sheet 3: Peter Sparling Lot 98 (NS Archives ID=331/201101575)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=331&Doc=draft&Page=201101575' },
        { label: 'NS Land Papers (May 18, 1784, Lead) — Andrew Hogarth Draft 48 Sheet 7: Attorney General Order (NS Archives ID=331/201101579)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=331&Doc=draft&Page=201101579' },
        { label: 'NS Land Papers (May 18, 1784, Lead) — Andrew Hogarth Draft 48 Sheet 8: Endorsement Docket (NS Archives ID=331/201101580)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=331&Doc=draft&Page=201101580' },
        { label: 'NS Land Papers (June 17, 1785, Lead) — Moses Pitcher & 35 Others Warrant, 2,000 Ac Shelburne (NS Archives ID=658/201106017)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=658&Doc=warrant&Page=201106017' },
        { label: 'NS Land Papers (June 1785, Lead) — McNutt’s Island Woods Cert. No. 321 Leaf 1 (NS Archives ID=658/201106020)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=658&Doc=certificate&Page=201106020' },
        { label: 'NS Land Papers (June 25, 1785, Lead) — McNutt’s Island Woods Cert. No. 321 Conclusion, Samuel Paine (NS Archives ID=658/201106021)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=658&Doc=certificate&Page=201106021' },
        { label: 'NS Land Papers (June 1785, Lead) — McNutt’s Island Woods Cert. No. 321 Docket, No Fee / C. Morris (NS Archives ID=658/201106022)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=658&Doc=certificate&Page=201106022' },
        { label: 'NS Land Papers (1785, Lead) — McNutt’s Island Draft of Grant No. 66 Verso Docket (NS Archives ID=658/201106024)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=658&Doc=draft&Page=201106024' },
        { label: 'NS Land Papers (Sept. 30, 1785, Lead) — Samuel Perry Cape Negro Warrant p. 1 (NS Archives ID=655/201105992)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=warrant&Page=201105992' },
        { label: 'NS Land Papers (Sept. 30, 1785, Lead) — Samuel Perry Cape Negro Annex p. 2: William Musgrave & Peter Sparling Lot 28, 37 Ac (NS Archives ID=655/201105994)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=warrant&Page=201105994' },
        { label: 'NS Land Papers (Oct. 1, 1785, Collateral Lead) — Samuel Perry Cape Negro Survey Report, Revised Acreage (NS Archives ID=655/201105993)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=report&Page=201105993' },
        { label: 'NS Land Papers (Oct. 1785, Collateral Lead) — Samuel Perry Cape Negro Woods Cert. No. 366, 5,468 Ac Leaf 1 (NS Archives ID=655/201105996)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=certificate&Page=201105996' },
        { label: 'NS Land Papers (Oct. 4, 1785, Collateral Lead) — Samuel Perry Cape Negro Woods Cert. No. 366, Samuel Paine (NS Archives ID=655/201105997)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=certificate&Page=201105997' },
        { label: 'NS Land Papers (Oct. 1785, Collateral Lead) — Samuel Perry Cape Negro Woods Cert. No. 366 Docket, 5,468 Ac (NS Archives ID=655/201105998)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=certificate&Page=201105998' },
        { label: 'NS Dept. of Lands & Forests Crown Grant Index Sheet 19 (Index, Compiled 1945 / Updated 2009) — Lot 33 Bart. Musgrave (McNutt’s Island) & Lot 98 P. Sparling (Lower Jordan Bay)', url: 'https://novascotia.ca/natr/land/indexmaps/019.pdf' },
        { label: 'Christ Church, Shelburne Anglican Register — Anna (1785, C-3026/363) & Bartholomew Jr. (1788, C-3026/369)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/363' },
        { label: 'Marion Gilroy, Loyalists and Land Settlement in Nova Scotia (1980, pp. 96 & 101) — Shelburne, McNutt’s Island & Sable River Index (NS Archives)', url: 'https://archives.novascotia.ca/pdf/library/LoyalistsLandSettlementNovaScotia-Index-F90N85AR2Pno4-1980.pdf#page=102' },
        { label: 'UNB Loyalist Collection Finding Aid (1981, p. 14) — Naval Office Shipping Lists CO 221/34 Sydney 1794–97 Coverage (Index)', url: 'https://loyalist.lib.unb.ca/sites/default/files/Finding-Aid_Naval-Office-Shipping-Lists-Nova-Scotia_GB-CO.pdf#page=14' },
        { label: 'UNB Loyalist Collection Microfilm Shelf List (Index, db 265) — St. George’s Sydney Anglican Registers 1785–1928, Reel 2 Burials 1813–1883', url: 'https://loyalist.lib.unb.ca/sites/default/files/Parish%20of%20St.%20George%27s%20Sydney%2C%20Nova%20Scotia%2C%20Anglican%20Shelf%20List.pdf' },
        { label: 'Nova Scotia Historical Review 3(2) (1983), p. 10 (Comparison Lead) — Elva Jackson 97-Ac Claim (vs. 37 Ac Primary) & Sheet 18 Citation (vs. Sheet 19)', url: 'https://archives.novascotia.ca/pdf/library/NovaScotiaHistoricalReview-3-2-1983.pdf#page=15' },
        { label: 'Nova Scotia Historical Review 3(2) (1983), pp. 12–13 — 1791 Shallop Success & RG 12 Sydney Shipping Register Locator', url: 'https://archives.novascotia.ca/pdf/library/NovaScotiaHistoricalReview-3-2-1983.pdf#page=17' },
        { label: 'Nova Scotia Historical Review 3(2) (1983), pp. 17–18 — Jackson Musgrave Family Grouping vs. Little Bras d’Or Returns', url: 'https://archives.novascotia.ca/pdf/library/NovaScotiaHistoricalReview-3-2-1983.pdf#page=22' },
        { label: 'St. George’s, Sydney Anglican Register — Musgrove/Sparling Sponsors (c. 1795, C-3026/562)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/562' },
        { label: 'St. George’s, Sydney Anglican Register — Bartholomew Musgrove Sponsor (1799, C-3026/632)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/632' },
        { label: 'Nova Scotia Marriage Bond #1558 (Lead) — John Musgrove & Elizabeth Roberts (Apr. 1, 1801, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=1558' },
        { label: 'St. George’s, Sydney Anglican Register — Isabel Musgrove Baptism (1801, C-3026/618)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/618' },
        { label: 'St. George’s, Sydney Anglican Register — Jane, Daughter of Bartholomew Musgrove (1804, C-3026/597)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/597' },
        { label: 'St. George’s, Sydney Anglican Register (Ambiguous Seniority Lead) — Bartholomew Musgrove w/ Peter & Ann Grant (c. July 1805, C-3026/593)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/593' },
        { label: 'Cape Breton Land Petition #25 — Northwest Arm Gristmill (July 22, 1802, NS Archives)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=43&Doc=document&Page=202514133' },
        { label: 'Cape Breton Land Petition #25 (p. 3) — Executive Council Gristmill Endorsement (1802, NS Archives)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=43&Doc=document&Page=202514134' },
        { label: 'Nova Scotia Marriage Bond #1749 (Lead) — Jacob Sparling & Margaret Kelly (Apr. 29, 1803, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=1749' },
        { label: 'Cape Breton Survey Plan (1810, Lead) — Peter Musgrove, Lot 1 at Leeches Creek (NS Archives ID=696)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=696&Doc=map&Page=202516096' },
        { label: 'Cape Breton Survey Plan (1810, Lead) — George Sparling, Lot 2 at Leech’s Creek (NS Archives ID=707)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=707&Doc=map&Page=202516130' },
        { label: 'Cape Breton Survey Plan (1810, Lead) — Thomas Andress/Andrick, Lot 3 at Leech’s Creek (NS Archives ID=613)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=613&Doc=map&Page=202515840' },
        { label: 'Cape Breton Land Petition RG 20 B277 p. 1 (Caveat Context Lead) — Thomas Andrews Seeking 1789 Jacob Lyman Tract (1807, NS Archives ID=336/202515052)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=336&Doc=document&Page=202515052' },
        { label: 'Cape Breton Land Petition RG 20 B277 p. 2 (Caveat Context Lead) — Dec. 7, 1807 Refusal on Prior Grant (NS Archives ID=336/202515053)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=336&Doc=document&Page=202515053' },
        { label: 'Cape Breton Land File RG 20 B2150 p. 1 (Caveat Context Lead) — William Jackson NW Arm Petition, Reimburse Sparling & Ainslie Grant Endorsement (Aug. 25, 1818, NS Archives ID=2145/202542766)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2145&Doc=document&Page=202542766' },
        { label: 'Cape Breton Land File RG 20 B2150 p. 2 (Caveat Context Lead) — William Jackson Reverse Docket (1818, NS Archives ID=2145/202542767)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2145&Doc=document&Page=202542767' },
        { label: 'Cape Breton Land File RG 20 B2150 Cert. (Caveat Context Lead) — Lot 10 Jacob Lemyn Escheat Certificate (June 4 / Aug. 25, 1818, NS Archives ID=2145/202542768)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2145&Doc=certificate&Page=202542768' },
        { label: 'Cape Breton Land File RG 20 B2150 p. 4 (Collateral Lead) — Jacob Sparling to Charles R. Ward (Aug. 29, 1818, NS Archives)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2145&Doc=document&Page=202542770' },
        { label: 'Cape Breton Land File RG 20 B2150 Report 1 (Caveat Context Lead) — Echo Hall 65-Ac Survey Return for William Jackson (Mar. 1, 1819, NS Archives ID=2145/202542772)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2145&Doc=report&Page=202542772' },
        { label: 'Cape Breton Land File RG 20 B2150 Report 2 (Caveat Context Lead) — Crown Reservation Certificate on Echo Hall Return (Mar. 1, 1819, NS Archives ID=2145/202542773)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2145&Doc=report&Page=202542773' },
        { label: 'Cape Breton Land File RG 20 B2150 Map (Caveat Context Lead) — Echo Hall 65-Ac Plan, Stewarts Mills & Sawmill Lake (Mar. 1, 1819, NS Archives ID=2145/202542774)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2145&Doc=map&Page=202542774' },
        { label: 'Cape Breton Land File RG 20 B2149 p. 1 (Caveat Comparison Lead) — David Jackson Rear Land Petition Toward Saw Mill Lake (1819, NS Archives ID=2144/202542764)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2144&Doc=document&Page=202542764' },
        { label: 'Cape Breton Land File RG 20 B2149 p. 2 (Caveat Comparison Lead) — David Jackson Reverse Docket & Pencil Firewood Note (1819, NS Archives ID=2144/202542765)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2144&Doc=document&Page=202542765' },
        { label: 'Cape Breton Land Petition RG 20 B2278 (Collateral Lead) — Jacob Sparling, Sugar Loaf / Gliding Streams (June 1, 1819, NS Archives)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2275&Doc=document&Page=202543284' },
        { label: 'Cape Breton Land Petition RG 20 B2100 p. 1 (Lead) — George Chalmers Naming Uncle John Stewart’s NW Arm Mill (June 2, 1819, NS Archives ID=2093)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2093&Doc=document&Page=202542580' },
        { label: 'Cape Breton Land Petition RG 20 B2100 p. 2 (Lead) — George Chalmers Reverse Docket, "Birds Hill" (June 2–3, 1819, NS Archives ID=2093)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2093&Doc=document&Page=202542581' },
        { label: 'Nova Scotia Marriage Bond #4264 (Namesake Collision Lead) — Margaret Ann Sparling & William Averns (Sept. 9, 1820, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=4264' },
        { label: 'Cape Breton Land Petition RG 20 B2961 (Collateral Lead) — Jacob Sparling, Aspey Bay (June 12, 1823, NS Archives)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2960&Doc=document&Page=202545478' },
        { label: '1838 Nova Scotia Census (Lead) — Edward, George & Henry Musgrave, French Village to Long Island (NS Archives ID=7858)', url: 'https://archives.novascotia.ca/census/1838/returns/?ID=7858' },
        { label: '1838 Nova Scotia Census (Lead) — Samuel Musgrave, Stewart’s Mill to Ball’s Creek (NS Archives ID=8235)', url: 'https://archives.novascotia.ca/census/1838/returns/?ID=8235' },
        { label: '1838 Nova Scotia Census (Control Lead) — John Musgrove, South Side of North West Arm (NS Archives ID=8248)', url: 'https://archives.novascotia.ca/census/1838/returns/?ID=8248' },
        { label: 'Nova Scotia Death #4523 (Lead) — George Musgrave, Little Bras d’Or (Sept. 4, 1865, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=4523' },
        { label: 'Nova Scotia Death #5163 (Conflict Lead) — Henry Musgrave, Mother Honora vs. Jackson 1983 (July 2, 1868, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=5163' },
        { label: 'NS Archives Shelburne County Registry of Deeds Guide — Index Reel 18703 & Vol. 1 Reel 18707', url: 'https://archives.novascotia.ca/lists/shelburne-county-registry-of-deeds-records.pdf' },
        { label: 'NS Archives Cape Breton County Registry of Deeds Guide — Index 1 Reel 20657 & Register L Reel 17282', url: 'https://archives.novascotia.ca/lists/cape-breton-county-registry-of-deeds-records.pdf' },
        { label: 'Nova Scotia Death #4620 — Peter Musgrave (Aug. 1, 1866, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=4620' }
      ]
    },
    {
      id: 'anne-sparling',
      nextLookups: [
        "Inspect the original Sept. 27, 1778 New York marriage license/bond (printed index reads 'Bartholomew Mercereau and Ann Sparling') and Shelburne County Deeds (reel 18703 index; reel 18707 Vol. 1 pp. 451–452 cited by Jackson 1983 p. 11 n.15 — deed unseen) using Crown Sheet 19 lot locators (McNutt’s Island lot 33 & Lower Jordan Bay lot 98) for spousal releases; check UNB Winslow Papers (MIC-Loyalist FC LFR .W5E3P3 db 506, Reel 10 Vol. 22, Apr. 1782–Aug. 1787 — Marston diary Sept. 19–21 & Oct. 2, 1783) and the Surveyor General’s letter book (1783–84, HIL-MICL FC LPR .N6S9L4) for any commission naming the Shelburne 'Sperling/Sparling' surveyor.",
        "Check Cape Breton Deeds Index 1 (1786–1865, reel 20657), Register L (1837–38, reel 17282), Cape Breton probate (J1–J8 1833–35 & J8–L 1835–44; Jackson 1983 p. 17 gives death only as 'before 1837'), and St. George’s Sydney burials on Reel 2 (UNB FC LCR .N6G4S9R4 db 265 / NS Archives MG 4 no. 147 / NAC C-3026 — Reel 1 stops at 1827; Reel 2 covers burials 1813–1883 to test unverified 1833 death; written church permission required)."
      ],
      chartNotes: 'Confirmed as "Ann" (wife of Bartholomew Musgrave/Musgrove) across Shelburne (1785 Anna, 1788 Bartholomew Jr.) and Sydney (1792 Sarah, c. 1795 child, 1801 Isabel) Anglican registers, closely embedded with Philip, Peter & Eleanor Sparling (plus "Mr. Sparling" recommending Bartholomew in 1782 NY). None of the Nova Scotia parish registers explicitly writes her maiden surname; the 1778 NY marriage index spells the groom "Mercereau." UNB St. George’s Sydney microfilm shelf list (FC LCR .N6G4S9R4, db 265) confirms Reel 1 ends at 1827 and Reel 2 covers burials 1813–1883 (unverified 1833 death unseen). Schenectady, Shelburne & Cape Breton collateral/control leads (cited only; kinship to Ann unproved): (1) 1767 Schenectady ED 46 Peter Sparling schooling account — MISTAKEN-IDENTITY WARNING: pupils "Bartholomew & Anne" lack surnames and match Ryer Schermerhorn’s own children (do NOT assume Musgrave/Sparling!), alongside 1774 GenL 99 Peter Sparling letter index; (2) Shelburne/Cape Negro land papers, Crown map & Gilroy 1980 index (pp. 96 & 101: Peter Sparling 50-acre entry & town lot, Peter Jr. separate town lot; Bartholomew 1784 town/W.H.L., 1785 McNutt’s Island, 1790 Sable River "Not reg’d") — May 18, 1784 Andrew Hogarth draft 48 (ID=331, 5 sheets: Peter Sparling allotted 50-acre Mason’s Division lot 98), NS Crown Grant Index Sheet 19 (compiled 1945, updated Mar. 2009: plots "98 P. Sparling" north of Lower Jordan Bay beside "99 J. Seville" [tentative] & "33 Bart. Musgrave" on McNutt’s Island, correcting Jackson 1983 p. 10 n. 12’s citation of Sheet 18; later map giving no indication which Peter and no kinship to Anne), and Samuel Perry Cape Negro file (ID=655, file 1785-145): Sept. 30, 1785 warrant/annex (201105992/201105994: William Musgrave [NOT Bartholomew!] & Peter Sparling braced for farm lot 28, 37 ac, shared with John Omand — contradicting Jackson 1983 p. 10’s "97 acres" claim!), Oct. 1, 1785 Morris report (201105993: interlined "five"/"forty four" over crossed "four"/"Sixty" with uncrossed "Eight", bridging 5,468 vs. 5,544 totals), and Oct. 4 Woods Cert. No. 366 signed by Samuel Paine for 5,468 ac (201105996–201105998); (3) Disputed 1783 Shelburne west-side survey leads — Elva Jackson 1983 p. 10’s conjecture that "Peter Sparling may have been a deputy surveyor" is NOT supported by Benjamin Marston’s Shelburne Journal (Sept. 19–21 & Oct. 2, 1783; UNB Winslow Papers FC LFR .W5E3P3 db 506, Reel 10 Vol. 22), which names only "Mr. Sperling" / "Sparling" hired by settlers with a pocket compass and codline ($2/settler, intruding on Birchtown land; no forename, no deputy commission, recalled letter to W. Morris), nor by Thomas Turnbull’s June 22, 1786 Truro memorial (ID=935, imgs 201107493–201107494: Lot 73 "Marsdons Division" laid out by an unnamed "Surveyor appointed by the people in Shelburne" and altered by "Marsdon", endorsed by Isaac Wilkins & Alex Leckie, granted 300 ac July 6, 1786 — names no Sparling; do NOT attribute to Peter or link to Anne); (4) St. George’s Sydney C-3026/576 (Oct. 30, 1791): marriage of Peter Sparling & Eleanor [Lever/Leaver]; (5) 1810 Leeches Creek plans (Lots 1–3 Peter Musgrove, George Sparling, Thomas Andress); (6) marriage bonds (1801 John Musgrove & Elizabeth Roberts ID=1558 vs. 1868 Henry Musgrave mother "Honora"; 1803 Jacob Sparling & Margaret Kelly; 1820 Margaret Ann Sparling collision) & Cape Breton land files — RG 20 B2150 p. 1 (ID=2145/202542766, William Jackson petition sworn Aug. 25, 1818 before Charles R. Ward, endorsed "Granted / Geo. R. Ainslie", expressing willingness to reimburse "Sparling" for escheat expense on the former Lemyn tract — supporting file behind the Aug. 15 Musgrave caveat; no Anne signature or kinship proved) alongside Jacob Sparling B2150 p. 4 / B2278 / B2961 (1818–23 — chronological conflict vs. 1779 NYC baptism).',
      name: 'Anne Sparling',
      maidenName: 'Sparling',
      nicknames: ['Ann Musgrove', 'Ann Musgrave'],
      dates: '1760 – 1833',
      birthYear: 1760,
      deathYear: 1833,
      deathPlace: 'Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Wife "Ann" of Loyalist Bartholomew Musgrave (1785–1801 Shelburne & Sydney Anglican registers; Sparling sponsor network)',
      summary: 'Documented as "Ann" alongside husband Bartholomew Musgrave/Musgrove across Christ Church Shelburne (1785, 1788) and St. George’s Sydney (1792, c. 1795, 1801) Anglican registers and on son Peter Musgrave’s 1866 North Sydney death registration (born NY c. 1783). Her close Sparling kinship is strongly corroborated by New York Trinity Church sponsor entries (1779–1781), "Mr. Sparling" recommending Bartholomew on the 1782–83 Port Roseway roll, and Philip/Peter/Eleanor Sparling sharing baptismal sponsorships in 1792–1795 Sydney — though no Nova Scotia register explicitly prints her birth surname.',
      tidbits: [
        {
          title: 'Sparling Kinship Network Across New York (1779–83) & Sydney (1792–95)',
          text: 'Bartholomew & Ann Musgrove sponsored Jacob Sparling at Trinity Church, NY (Oct. 31, 1779), Sparling godparents sponsored Elizabeth Mulgrove in 1781, "Mr. Sparling" recommended Bartholomew on the 1782–83 Port Roseway Associates roll, Philip Sparling sponsored Sarah Musgrove (Oct. 1792, C-3026/573) and Bartholomew & Ann’s c. 1795 child (image 562) alongside Peter & Eleanor Sparling. The printed NY marriage index for Sept. 27, 1778 lists "Ann Sparling" with "Bartholomew Mercereau" (requiring inspection of the original bond to test for clerical misreading).',
          confidence: 'strong-lead'
        }
      ],
      documents: [
        {
          file: 'sources/bartholomew-musgrave-1785-shelburne-baptism.jpg',
          thumb: 'sources/thumbs/bartholomew-musgrave-1785-shelburne-baptism.jpg',
          title: 'Anna, Daughter of Bartholomew & Ann Musgrove — Sept. 18, 1785 Shelburne Baptism',
          year: 1785,
          type: 'birth',
          citation: 'Library and Archives Canada, MG9-B8-27-2, Christ Church Anglican Register, Shelburne, NS, Reel C-3026, Image 363, p. (3)',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/363',
          notes: 'Primary Shelburne register naming parents Barto. & Ann Musgrove (no maiden surname stated).',
          transcript: TR['bartholomew-musgrave-1785-shelburne-baptism.jpg']
        },
        {
          file: 'sources/elizabeth-musgrave-1795-sydney-sponsors.jpg',
          thumb: 'sources/thumbs/elizabeth-musgrave-1795-sydney-sponsors.jpg',
          title: 'Bartholomew & Ann Musgrove with Sparling Sponsors — c. 1795 St. George’s, Sydney',
          year: 1795,
          type: 'vital',
          citation: 'Library and Archives Canada, MG9-B8-28, St. George’s Anglican Register, Sydney, Cape Breton, Reel C-3026, Image 562',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/562',
          notes: 'Bartholomew & Ann Musgrove grouped directly between Moore (Margaret Sparling) and Peter & Eleanor Sparling, all sponsored by Philip Sparling, George Green & Elisabeth Musgrove.',
          transcript: TR['elizabeth-musgrave-1795-sydney-sponsors.jpg']
        },
        {
          file: 'sources/bartholomew-musgrave-1801-sydney-baptism.jpg',
          thumb: 'sources/thumbs/bartholomew-musgrave-1801-sydney-baptism.jpg',
          title: 'Isabel, Daughter of Bartholomew & Ann Musgrove — 1801 St. George’s, Sydney',
          year: 1801,
          type: 'birth',
          citation: 'Library and Archives Canada, MG9-B8-28, St. George’s Anglican Register, Sydney, Cape Breton, Reel C-3026, Image 618',
          sourceUrl: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/618',
          notes: 'Records Ann Musgrove as mother and co-sponsor alongside Michael & Elisabeth Kelly for daughter Isabel.',
          transcript: TR['bartholomew-musgrave-1801-sydney-baptism.jpg']
        }
      ],
      sources: [
        { label: 'Schenectady Historical Society ED 46 Index (Mistaken-Identity Warning) — 1767 Peter Sparling Schooling Account (Bartholomew & Anne Match Schermerhorn Children)', url: 'https://schenectadyhistorical.org/wp-content/uploads/2022/07/Historic-Manuscripts-Collection-Education-Documents.pdf#page=4' },
        { label: 'Schenectady Historical Society GenL 99 Index (Lead) — Mar. 10, 1774 Peter Sparling Letter to Reyer Schermerhorn', url: 'https://schenectadyhistorical.org/wp-content/uploads/2022/07/Historic-Manuscripts-Collection-General-Letters-2021.pdf#page=7' },
        { label: 'Benjamin Marston Shelburne Journal (Sept. 19–21 & Oct. 2, 1783, Third-Party Transcription Lead) — Disputed "Mr. Sperling"/"Sparling" West-Side Survey, No Forename or Commission', url: 'https://blackloyalist.com/cdc/documents/diaries/marston_journal.htm' },
        { label: 'UNB Edward Winslow Papers Microfilm Shelf List B (Index, db 506, p. 1) — Reel 10 Vol. 22 (Apr. 1782–Aug. 1787) Marston Diary Locator', url: 'https://loyalist.lib.unb.ca/sites/default/files/Winslow%20Shelf%20List%20B.pdf' },
        { label: 'NS Land Papers (May 18, 1784, Lead) — Andrew Hogarth Draft 48 Sheet 1: Grantee Peter Sparling (NS Archives ID=331/201101573)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=331&Doc=draft&Page=201101573' },
        { label: 'NS Land Papers (May 18, 1784, Lead) — Andrew Hogarth Draft 48 Sheet 2: Mason’s Division 50-Ac Lots (NS Archives ID=331/201101574)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=331&Doc=draft&Page=201101574' },
        { label: 'NS Land Papers (May 18, 1784, Lead) — Andrew Hogarth Draft 48 Sheet 3: Peter Sparling Lot 98 (NS Archives ID=331/201101575)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=331&Doc=draft&Page=201101575' },
        { label: 'NS Land Papers (May 18, 1784, Lead) — Andrew Hogarth Draft 48 Sheet 7: Attorney General Order (NS Archives ID=331/201101579)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=331&Doc=draft&Page=201101579' },
        { label: 'NS Land Papers (May 18, 1784, Lead) — Andrew Hogarth Draft 48 Sheet 8: Endorsement Docket (NS Archives ID=331/201101580)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=331&Doc=draft&Page=201101580' },
        { label: 'NS Land Papers (Sept. 30, 1785, Lead) — Samuel Perry Cape Negro Warrant p. 1 (NS Archives ID=655/201105992)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=warrant&Page=201105992' },
        { label: 'NS Land Papers (Sept. 30, 1785, Lead) — Samuel Perry Cape Negro Annex p. 2: William Musgrave & Peter Sparling Lot 28, 37 Ac (NS Archives ID=655/201105994)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=warrant&Page=201105994' },
        { label: 'NS Land Papers (Oct. 1, 1785, Collateral Lead) — Samuel Perry Cape Negro Survey Report, Revised Acreage (NS Archives ID=655/201105993)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=report&Page=201105993' },
        { label: 'NS Land Papers (Oct. 1785, Collateral Lead) — Samuel Perry Cape Negro Woods Cert. No. 366, 5,468 Ac Leaf 1 (NS Archives ID=655/201105996)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=certificate&Page=201105996' },
        { label: 'NS Land Papers (Oct. 4, 1785, Collateral Lead) — Samuel Perry Cape Negro Woods Cert. No. 366, Samuel Paine (NS Archives ID=655/201105997)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=certificate&Page=201105997' },
        { label: 'NS Land Papers (Oct. 1785, Collateral Lead) — Samuel Perry Cape Negro Woods Cert. No. 366 Docket, 5,468 Ac (NS Archives ID=655/201105998)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=655&Doc=certificate&Page=201105998' },
        { label: 'NS Land Papers (June 22, 1786, Contextual Lead) — Thomas Turnbull Truro Memorial on Unnamed Shelburne People’s Surveyor (NS Archives ID=935/201107493)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=935&Doc=memorial&Page=201107493' },
        { label: 'NS Land Papers (June–July 1786, Contextual Lead) — Thomas Turnbull Endorsements (Wilkins/Leckie) & 300-Ac Council Grant (NS Archives ID=935/201107494)', url: 'https://archives.novascotia.ca/land-papers/archives/?ID=935&Doc=memorial&Page=201107494' },
        { label: 'NS Dept. of Lands & Forests Crown Grant Index Sheet 19 (Index, Compiled 1945 / Updated 2009) — Lot 98 P. Sparling (Lower Jordan Bay) & Lot 33 Bart. Musgrave (McNutt’s Island)', url: 'https://novascotia.ca/natr/land/indexmaps/019.pdf' },
        { label: 'Christ Church, Shelburne Anglican Register — Anna (1785, LAC C-3026/363)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/363' },
        { label: 'Marion Gilroy, Loyalists and Land Settlement in Nova Scotia (1980, pp. 96 & 101) — Shelburne & Sparling Land Entries (NS Archives)', url: 'https://archives.novascotia.ca/pdf/library/LoyalistsLandSettlementNovaScotia-Index-F90N85AR2Pno4-1980.pdf#page=102' },
        { label: 'UNB Loyalist Collection Microfilm Shelf List (Index, db 265) — St. George’s Sydney Anglican Registers 1785–1928, Reel 2 Burials 1813–1883', url: 'https://loyalist.lib.unb.ca/sites/default/files/Parish%20of%20St.%20George%27s%20Sydney%2C%20Nova%20Scotia%2C%20Anglican%20Shelf%20List.pdf' },
        { label: 'St. George’s, Sydney Anglican Register (Collateral Lead) — Peter Sparling & Eleanor [Lever/Leaver] Marriage (Oct. 30, 1791, LAC C-3026/576)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/576' },
        { label: 'St. George’s, Sydney Anglican Register — Musgrove/Sparling Sponsors (c. 1795, LAC C-3026/562)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/562' },
        { label: 'Nova Scotia Marriage Bond #1558 (Lead) — John Musgrove & Elizabeth Roberts (Apr. 1, 1801, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=1558' },
        { label: 'St. George’s, Sydney Anglican Register — Isabel Musgrove Baptism (1801, LAC C-3026/618)', url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c3026/618' },
        { label: 'Nova Scotia Marriage Bond #1749 (Lead) — Jacob Sparling & Margaret Kelly (Apr. 29, 1803, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=1749' },
        { label: 'Cape Breton Survey Plan (1810, Lead) — Peter Musgrove, Lot 1 at Leeches Creek (NS Archives ID=696)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=696&Doc=map&Page=202516096' },
        { label: 'Cape Breton Survey Plan (1810, Lead) — George Sparling, Lot 2 at Leech’s Creek (NS Archives ID=707)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=707&Doc=map&Page=202516130' },
        { label: 'Cape Breton Survey Plan (1810, Lead) — Thomas Andress/Andrick, Lot 3 at Leech’s Creek (NS Archives ID=613)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=613&Doc=map&Page=202515840' },
        { label: 'Cape Breton Land File RG 20 B2150 p. 1 (Caveat Context Lead) — William Jackson NW Arm Petition, Reimburse Sparling & Ainslie Grant Endorsement (Aug. 25, 1818, NS Archives ID=2145/202542766)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2145&Doc=document&Page=202542766' },
        { label: 'Cape Breton Land File RG 20 B2150 p. 4 (Collateral Lead) — Jacob Sparling to Charles R. Ward (Aug. 29, 1818, NS Archives)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2145&Doc=document&Page=202542770' },
        { label: 'Cape Breton Land Petition RG 20 B2278 (Collateral Lead) — Jacob Sparling, Sugar Loaf / Gliding Streams (June 1, 1819, NS Archives)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2275&Doc=document&Page=202543284' },
        { label: 'Nova Scotia Marriage Bond #4264 (Namesake Collision Lead) — Margaret Ann Sparling & William Averns (Sept. 9, 1820, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/marriage/?ID=4264' },
        { label: 'Cape Breton Land Petition RG 20 B2961 (Collateral Lead) — Jacob Sparling, Aspey Bay (June 12, 1823, NS Archives)', url: 'https://archives.novascotia.ca/cape-breton-land/archives/?ID=2960&Doc=document&Page=202545478' },
        { label: 'Nova Scotia Death #4523 (Lead) — George Musgrave, Little Bras d’Or (Sept. 4, 1865, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=4523' },
        { label: 'Nova Scotia Death #5163 (Conflict Lead) — Henry Musgrave, Mother Honora vs. Jackson 1983 (July 2, 1868, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=5163' },
        { label: 'Nova Scotia Historical Review 3(2) (1983), p. 10 (Comparison Lead) — Elva Jackson 97-Ac Claim (vs. 37 Ac Primary) & Proposed Deputy Surveyor vs. Marston Journal', url: 'https://archives.novascotia.ca/pdf/library/NovaScotiaHistoricalReview-3-2-1983.pdf#page=15' },
        { label: 'Nova Scotia Historical Review 3(2) (1983), pp. 12–13 & 17–18 — Jackson Musgrave Comparison & Success Locator', url: 'https://archives.novascotia.ca/pdf/library/NovaScotiaHistoricalReview-3-2-1983.pdf#page=22' },
        { label: 'NS Archives Shelburne County Registry of Deeds Guide — Index Reel 18703 & Vol. 1 Reel 18707', url: 'https://archives.novascotia.ca/lists/shelburne-county-registry-of-deeds-records.pdf' },
        { label: 'NS Archives Cape Breton County Registry of Deeds Guide — Index 1 Reel 20657 & Register L Reel 17282', url: 'https://archives.novascotia.ca/lists/cape-breton-county-registry-of-deeds-records.pdf' },
        { label: 'Nova Scotia Death #4620 — Peter Musgrave (Aug. 1, 1866, NS Archives)', url: 'https://archives.novascotia.ca/vital-statistics/death/?ID=4620' }
      ]
    }
  ]);

  // Standalone bridge stub so nacios-dna.js works without data/paternal.js
  if (!D.people['meaghy-lang']) {
    D.addPeople([{
      id: 'meaghy-lang',
      name: 'Meaghy Lang',
      dates: 'b. Feb. 7, 1984',
      birthYear: 1984,
      branch: 'core',
      generation: 0,
      status: 'verified',
      tagline: 'Wife of James Nacios; mother of Ceres, Odin, and Nova',
      summary: 'Married James Nacios; mother of Ceres, Odin, and Nova Nacios.',
      tidbits: [],
      sources: []
    }]);
  }

  // =========================================================================
  // 2. EDGES (69 edges — stitches cleanly to meaghy-lang in data/paternal.js)
  // =========================================================================
  D.addEdges([
    // Marriage linking paternal Lang/Moag line to James Nacios
    { from: 'meaghy-lang', to: 'james-nacios', type: 'spouse' },

    // Gen -1 children of Meaghy Lang & James Nacios
    { from: 'meaghy-lang', to: 'ceres-nacios', type: 'parent' },
    { from: 'james-nacios', to: 'ceres-nacios', type: 'parent' },
    { from: 'meaghy-lang', to: 'odin-nacios', type: 'parent' },
    { from: 'james-nacios', to: 'odin-nacios', type: 'parent' },
    { from: 'meaghy-lang', to: 'nova-nacios', type: 'parent' },
    { from: 'james-nacios', to: 'nova-nacios', type: 'parent' },

    // Gen 1 -> Gen 0 (Edward Nacios & Gail Wormelle -> James Nacios)
    { from: 'edward-nacios', to: 'gail-wormelle', type: 'spouse', label: 'm. June 24, 1978' },
    { from: 'edward-nacios', to: 'james-nacios', type: 'parent' },
    { from: 'gail-wormelle', to: 'james-nacios', type: 'parent' },

    // Gen 2 Pink -> Gen 1 (Frederick Wormelle Jr. & Beatrice Phillips -> Gail Wormelle)
    { from: 'frederick-wormelle-jr', to: 'beatrice-phillips', type: 'spouse', label: 'm. c. 1939' },
    { from: 'frederick-wormelle-jr', to: 'gail-wormelle', type: 'parent' },
    { from: 'beatrice-phillips', to: 'gail-wormelle', type: 'parent' },

    // Gen 3 Pink -> Gen 2 (Frederick Wormelle Sr. & Edith Dalton -> Frederick Wormelle Jr.)
    { from: 'frederick-wormelle-sr', to: 'edith-dalton', type: 'spouse', label: 'm. Aug. 30, 1904' },
    { from: 'frederick-wormelle-sr', to: 'frederick-wormelle-jr', type: 'parent' },
    { from: 'edith-dalton', to: 'frederick-wormelle-jr', type: 'parent' },

    // Gen 4 Pink -> Gen 3 (William Wormell & Elizabeth Lawley -> Frederick Wormelle Sr.)
    { from: 'william-wormell', to: 'elizabeth-lawley', type: 'spouse', label: 'm. Aug. 22, 1867' },
    { from: 'william-wormell', to: 'frederick-wormelle-sr', type: 'parent' },
    { from: 'elizabeth-lawley', to: 'frederick-wormelle-sr', type: 'parent' },

    // Gen 4 Pink -> Gen 3 (Walter Dalton & Emma Bradbury -> Edith Dalton)
    { from: 'walter-dalton', to: 'emma-bradbury', type: 'spouse', label: 'm. Q2 1881' },
    { from: 'walter-dalton', to: 'edith-dalton', type: 'parent' },
    { from: 'emma-bradbury', to: 'edith-dalton', type: 'parent' },

    // Gen 3 Pink -> Gen 2 (Frederick Phillips & Ethel Pratt -> Beatrice Phillips)
    { from: 'frederick-phillips', to: 'ethel-pratt', type: 'spouse', label: 'm. Aug. 15, 1914' },
    { from: 'frederick-phillips', to: 'beatrice-phillips', type: 'parent' },
    { from: 'ethel-pratt', to: 'beatrice-phillips', type: 'parent' },

    // Gen 4 Pink -> Gen 3 (Moses Phillips & Viola Hall -> Frederick Phillips)
    { from: 'moses-phillips', to: 'viola-hall', type: 'spouse' },
    { from: 'moses-phillips', to: 'frederick-phillips', type: 'parent' },
    { from: 'viola-hall', to: 'frederick-phillips', type: 'parent' },

    // Gen 4 Pink -> Gen 3 (George Pratt & Carrie Pierce -> Ethel Pratt)
    { from: 'george-pratt', to: 'carrie-pierce', type: 'spouse', label: 'm. May 26, 1868' },
    { from: 'george-pratt', to: 'ethel-pratt', type: 'parent' },
    { from: 'carrie-pierce', to: 'ethel-pratt', type: 'parent' },

    // Gen 2 Green -> Gen 1 (William Nacios Jr. & Julia Sakosky -> Edward Nacios)
    { from: 'william-nacios-jr', to: 'julia-sakosky', type: 'spouse' },
    { from: 'william-nacios-jr', to: 'edward-nacios', type: 'parent' },
    { from: 'julia-sakosky', to: 'edward-nacios', type: 'parent' },

    // Gen 3 Green -> Gen 2 (William Nacios Sr. & Mary Domislawska -> William Nacios Jr.)
    { from: 'william-nacios-sr', to: 'mary-domislawska', type: 'spouse', label: 'lic. 1911 (#2330)' },
    { from: 'william-nacios-sr', to: 'william-nacios-jr', type: 'parent' },
    { from: 'mary-domislawska', to: 'william-nacios-jr', type: 'parent' },

    // Gen 3 Green -> Gen 2 (Michael Sakosky & Theresa Pendel -> Julia Sakosky & Mary Visotski)
    { from: 'michael-sakosky', to: 'theresa-pendel', type: 'spouse', label: 'lic. 1901 (#22493)' },
    { from: 'michael-sakosky', to: 'julia-sakosky', type: 'parent' },
    { from: 'theresa-pendel', to: 'julia-sakosky', type: 'parent' },
    { from: 'michael-sakosky', to: 'mary-visotski', type: 'parent' },
    { from: 'theresa-pendel', to: 'mary-visotski', type: 'parent' },

    // Gen 4 Green -> Gen 3 (John Joseph Pendel Sr. & Mary Fletcher -> Theresa Pendel)
    { from: 'john-joseph-pendel-sr', to: 'mary-fletcher', type: 'spouse' },
    { from: 'john-joseph-pendel-sr', to: 'theresa-pendel', type: 'parent' },
    { from: 'mary-fletcher', to: 'theresa-pendel', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (Charles & Anna Wormell -> William Charles Wormell)
    { from: 'charles-wormell', to: 'anna-wormell', type: 'spouse' },
    { from: 'charles-wormell', to: 'william-wormell', type: 'parent' },
    { from: 'anna-wormell', to: 'william-wormell', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (James Lawley & Isabella Kelly -> Elizabeth Rachel Lawley)
    { from: 'james-lawley', to: 'isabella-kelly', type: 'spouse' },
    { from: 'james-lawley', to: 'elizabeth-lawley', type: 'parent' },
    { from: 'isabella-kelly', to: 'elizabeth-lawley', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (William Dalton & Mary Ann Noble -> Walter Dalton)
    { from: 'william-dalton', to: 'mary-ann-noble', type: 'spouse', label: 'm. June 16, 1845' },
    { from: 'william-dalton', to: 'walter-dalton', type: 'parent' },
    { from: 'mary-ann-noble', to: 'walter-dalton', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (William Bradbury & Emma Beasley -> Emma Bradbury)
    { from: 'william-bradbury', to: 'emma-beasley', type: 'spouse', label: 'm. Aug. 21, 1836' },
    { from: 'william-bradbury', to: 'emma-bradbury', type: 'parent' },
    { from: 'emma-beasley', to: 'emma-bradbury', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (Allen Pratt & Oriann Lawrence -> George William Pratt; disproved by 1843 birth & 1868 marriage)
    { from: 'allen-pratt', to: 'oriann-lawrence', type: 'spouse', label: 'm. Feb. 23, 1843' },
    {
      from: 'allen-pratt',
      to: 'george-pratt',
      type: 'candidate-parent',
      label: 'Disproved parent (1843 Chelsea birth & 1868 marriage prove Will. & Phebe A. Pratt)',
      note: 'Both Chelsea Births p. 179 (July 10, 1843: Geo. W. C. Pratt, parents Will. & Phebe A.) and Chelsea Marriages 1868 #72 (parents William & Phebe A.) prove George W. Pratt was son of William & Phebe A. Pratt (who shared a Chelsea dwelling with Allen & Oriann in 1850), NOT Allen Pratt & Oriann Lawrence.'
    },
    {
      from: 'oriann-lawrence',
      to: 'george-pratt',
      type: 'candidate-parent',
      label: 'Disproved parent (1843 Chelsea birth & 1868 marriage prove Will. & Phebe A. Pratt)',
      note: 'Both Chelsea Births p. 179 (July 10, 1843: Geo. W. C. Pratt, parents Will. & Phebe A.) and Chelsea Marriages 1868 #72 (parents William & Phebe A.) prove George W. Pratt was son of William & Phebe A. Pratt (who shared a Chelsea dwelling with Allen & Oriann in 1850), NOT Allen Pratt & Oriann Lawrence.'
    },

    // Gen 6 Pink -> Gen 5 (Michael Kelly & Elizabeth Musgrave -> Isabella Kelly)
    { from: 'michael-kelly', to: 'elizabeth-musgrave', type: 'spouse', label: 'm. May 4, 1800 (provisional)' },
    { from: 'michael-kelly', to: 'isabella-kelly', type: 'parent' },
    { from: 'elizabeth-musgrave', to: 'isabella-kelly', type: 'parent' },

    // Gen 6 Pink -> Gen 5 (Edward Dalton & Amy Taupin -> William Dalton; DISPROVED by 1822 Newark baptism & 1845 marriage!)
    { from: 'edward-dalton', to: 'amy-taupin', type: 'spouse' },
    {
      from: 'edward-dalton',
      to: 'william-dalton',
      type: 'candidate-parent',
      label: 'Disproved parent (1845 Newark marriage & 1822 baptism prove Stephen & Ann Dalton)',
      note: 'Secondary 2004 DGS note attached the Dec. 19, 1819 St. Mary Nottingham baptism (William, son of whip maker Edward & Amy Dalton of Pomfret St.). However, William Dalton’s June 16, 1845 Newark marriage (#22) explicitly names father Stephen Dalton, millwright, matching the Apr. 12, 1822 Newark St. Mary Magdalene baptism (#2354: Stephen & Ann Dalton, millwright) and 1841 Newark census.'
    },
    {
      from: 'amy-taupin',
      to: 'william-dalton',
      type: 'candidate-parent',
      label: 'Disproved parent (1845 Newark marriage & 1822 baptism prove Stephen & Ann Dalton)',
      note: 'Secondary 2004 DGS note attached the Dec. 19, 1819 St. Mary Nottingham baptism (William, son of whip maker Edward & Amy/Amey Dalton; no surname Taupin appears). However, William Dalton’s June 16, 1845 Newark marriage (#22) explicitly names father Stephen Dalton, millwright, matching the Apr. 12, 1822 Newark baptism (#2354: Stephen & Ann Dalton, millwright).'
    },

    // Gen 7 Pink -> Gen 6 (Bartholomew Musgrave & Anne Sparling -> Elizabeth Musgrave)
    { from: 'bartholomew-musgrave', to: 'anne-sparling', type: 'spouse', label: 'm. Sept. 27, 1778' },
    { from: 'bartholomew-musgrave', to: 'elizabeth-musgrave', type: 'parent' },
    { from: 'anne-sparling', to: 'elizabeth-musgrave', type: 'parent' }
  ]);

  // =========================================================================
  // 3. TIMELINE MILESTONES (Nacios / Wormelle / Phillips / Pratt)
  // =========================================================================
  D.addTimeline([
    {
      id: 'tl-musgrave-loyalists-1778',
      year: '1782–85',
      sortYear: 1782,
      title: 'Bartholomew & Ann Musgrave Evacuate NY for Shelburne & Sydney',
      text: 'The 1782–83 Port Roseway Associates roll in New York lists "Barthow: Musgrave" (household of 5) recommended by "Mr. Sparling," followed by Christ Church Shelburne baptisms (1785, 1788) and St. George’s Sydney Anglican registers (1792–1801) alongside the Sparling and Kelly families.',
      branch: 'wormelle',
      personIds: ['bartholomew-musgrave', 'anne-sparling', 'elizabeth-musgrave']
    },
    {
      id: 'tl-allen-pratt-1814',
      year: '1843',
      sortYear: 1843,
      title: 'Chelsea Pratt Birth & Marriage Records Uncover Parentage Conflict',
      text: 'Chelsea Marriages p. 149 verifies Allen Pratt & Oriann Lawrence wed Feb. 23, 1843, while Chelsea Births p. 179 (July 10, 1843) enters "Geo. W. C. Pratt" under parents "Will. & Phebe A." — confirmed again on George’s May 26, 1868 marriage return.',
      branch: 'wormelle',
      personIds: ['george-pratt', 'allen-pratt', 'oriann-lawrence']
    },
    {
      id: 'tl-lawley-shipbuilding-1842',
      year: '1871',
      sortYear: 1871,
      title: 'James & Isabella (Kelly) Lawley Boat-Building Family in Cape Breton',
      text: 'The 1871 Sydney Mines census (pp. 56–57 & industrial schedule) documents English-born boat-builder James Lawley (brother of East Boston yacht-builder George Lawley) and Nova Scotia–born wife Isabella Kelly (maiden name verified on son George’s 1928 death cert).',
      branch: 'wormelle',
      personIds: ['james-lawley', 'isabella-kelly', 'elizabeth-lawley']
    },
    {
      id: 'tl-wormell-marriage-1867',
      year: '1867',
      sortYear: 1867,
      title: 'William Wormell & Elizabeth Lawley Marry in Boston (#2193)',
      text: 'Boston marriage register #2193 (August 22, 1867) unites Prussian-born mariner William Womell [Wormell] (parents Charles & Anna; signed 1878 naturalization gives ~Feb. 29, 1856 arrival) and Sydney, C.B.–born Elizabeth Lawley (parents James & Isabella).',
      branch: 'wormelle',
      personIds: ['william-wormell', 'elizabeth-lawley']
    },
    {
      id: 'tl-dalton-emigration-1885',
      year: '1883–89',
      sortYear: 1883,
      title: 'Walter Dalton Arrives in New York & Naturalizes in Brockton',
      text: 'Walter Dalton’s signed 1889 Brockton Police Court naturalization petition (#182, oath Nov. 6, 1889) proves his Oct. 24, 1854 Newark birth, Elastic Weaver trade, and Oct. 17, 1883 arrival at New York (followed by wife Emma Bradbury & infant Edith in 1884).',
      branch: 'wormelle',
      personIds: ['walter-dalton', 'emma-bradbury', 'edith-dalton']
    },
    {
      id: 'tl-pendel-immigration-1900',
      year: '1900–12',
      sortYear: 1900,
      title: 'Sakosky, Pendel & Nacios Households Establish in Throop, PA',
      text: 'Michael Sakosky & Theresa Pendel (1901 license #22493; 158 Brick St.) and William "Wincenty" Nacios & Mary Domyslowska (1911 license #2330; 110 Bellman St.) anchor the next generation in Throop, documented by 1912 PA birth certificates for William Jr. (July 11) and Julia (June 30).',
      branch: 'nacios',
      personIds: ['theresa-pendel', 'michael-sakosky', 'william-nacios-sr', 'mary-domislawska']
    },
    {
      id: 'tl-pratt-globe-1903',
      year: '1903',
      sortYear: 1903,
      title: 'Boston Globe profiles George & Carrie Pratt’s 12 living children',
      text: 'The March 19, 1903 Boston Globe ("Stoughton’s Interesting Family", p. 4) photographed George W. Pratt, Clara Isabelle Pierce, and all 12 living children with exact birth dates including Ethel Alice Pratt (b. July 19, 1883).',
      branch: 'wormelle',
      personIds: ['george-pratt', 'carrie-pierce', 'ethel-pratt']
    },
    {
      id: 'tl-fc-phillips-1911',
      year: '1911–14',
      sortYear: 1911,
      title: 'Fred C. Phillips Founds Stoughton Spike Plant & Weds Ethel Pratt',
      text: 'Fred C. Phillips founded F.C. Phillips Screw Machine Co. in Stoughton in 1911 ("largest manufacturer of golf spikes in America"), married printer Ethel A. Pratt on Aug. 15, 1914 (Stoughton #40), and secured athletic-cleat patents through 1964 (US3133363).',
      branch: 'wormelle',
      personIds: ['frederick-phillips', 'ethel-pratt']
    },
    {
      id: 'tl-flying-bridge-1958',
      year: '1958',
      sortYear: 1958,
      title: 'Frederick & Beatrice Wormelle Build The Flying Bridge in Falmouth',
      text: 'Per their 1998 and 1999 Patriot Ledger obituaries and the April 14, 1963 Boston Globe feature, Frederick W. Wormelle Jr. and Beatrice (Phillips) Wormelle built The Flying Bridge Restaurant on Falmouth Harbor in 1958 alongside Falmouth Marine Railways, operating both until 1981–82.',
      branch: 'wormelle',
      personIds: ['frederick-wormelle-jr', 'beatrice-phillips']
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
