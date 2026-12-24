(function (global) {
  'use strict';

  const D = global.FAMILY_DATA;
  if (!D) {
    throw new Error('FAMILY_DATA must be initialized by data/schema.js before data/nacios-dna.js');
  }

  // =========================================================================
  // 0. TYPED-PRINT EXTRACTS (30 / 30 Nacios & Wormelle Scans)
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
Full Name of Spouse: Mary Metupski Nacios [reading uncertain. Compare the father named on Mary’s 1930 record.]
Father's Name: William Nacios
Mother's Maiden Name: Don't Know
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
Census: 1930 U.S. Federal Census (15th Census — Population Schedule)
Location: Borough of Throop, 3rd Ward, Lackawanna County, Pennsylvania
Enumeration: ED 35-207 · Sheet 11A · Enumerated April 8, 1930 by Ben Machnofsky
Address: 110 Bellman Street (Dwelling 161 · Family 185 · Home Owned, Value $2,500)

### HOUSEHOLD MEMBERS (LINES 33–35)
- Nacios, William (Head): Male · White · Age 50 · Married (age at 1st marriage: 31) · Born Poland (parents Poland) · Mother tongue Polish · Immigrated 1906 (Naturalized) · Miner, Coal Mine
- Nacios, Mary (Wife): Female · White · Age 53 · Married (age at 1st marriage: 34) · Born Poland (parents Poland) · Mother tongue Polish · Immigrated 1908 (Naturalized) · None
- Nacios, William Jr. (Son): Male · White · Age 17 · Single · Attended school · Born Pennsylvania (parents Poland)`,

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
- Funeral Tuesday from Glinsky Funeral Home, 445 Sanderson St., Throop; Mass St. John the Baptist Church; interment parish cemetery.`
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
        { label: 'The Boston Globe — Nacios–Wormelle Wedding (July 23, 1978, p. 49)', url: 'https://www.newspapers.com/image/437033898/' },
        { label: 'The Sunday Times (Scranton) — Mr. & Mrs. Edward Paul Nacios (July 23, 1978, p. C-2)', url: 'https://www.newspapers.com/image/531175607/' },
        { label: 'Fred Phillips Wormelle Obituary (Chapman Funeral, Mar. 2010)', url: 'https://www.chapmanfuneral.com/' },
        { label: 'Hall Families of New England (johnlisle.com)', url: 'https://www.johnlisle.com/' }
      ]
    },
    {
      id: 'edward-nacios',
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
        { label: 'The Sunday Times (Scranton) — Mr. & Mrs. Edward Paul Nacios (July 23, 1978, p. C-2)', url: 'https://www.newspapers.com/image/531175607/' },
        { label: 'The Boston Globe — Nacios–Wormelle Wedding (July 23, 1978, p. 49)', url: 'https://www.newspapers.com/image/437033898/' },
        { label: 'Jule L. Nacios Obituary (The Times-Tribune, Mar. 17, 2008, p. B8)', url: 'https://www.newspapers.com/image/521020905/' },
        { label: 'Fred Phillips Wormelle Obituary (Chapman Funeral, Mar. 2010)', url: 'https://www.chapmanfuneral.com/' }
      ]
    },

    // --- Gen 2 (Pink: Wormelle & Phillips) ---
    {
      id: 'frederick-wormelle-jr',
      nextLookups: [
        "Obtain the 1916 Brockton and Stoughton birth returns and the couple’s 1939 Massachusetts marriage entry to confirm exact vital details alongside the 1963 Globe and 1999 Patriot Ledger records."
      ],
      chartNotes: 'Verified by local 1963 Boston Globe boating feature and Dec. 22, 1999 Patriot Ledger obituary (identifying him as great-grandnephew of Boston shipbuilder George Lawley); civil 1916 birth and 1939 marriage returns remain useful supplements.',
      name: 'Frederick Walter Wormelle Jr.',
      dates: 'Apr. 16, 1916 – Dec. 20, 1999',
      birthYear: 1916,
      deathYear: 1999,
      birthPlace: 'Brockton, MA',
      deathPlace: 'Falmouth, MA',
      branch: 'wormelle',
      generation: 2,
      status: 'verified',
      tagline: 'Cape Cod marine & restaurant entrepreneur; owner of Falmouth Marine Railway & Flying Bridge',
      summary: 'Born April 16, 1916 in Brockton, Massachusetts (Brockton HS Class of 1934); died December 20, 1999 at Royal Megansett Nursing Home in Falmouth, age 83. Married Beatrice Hall Phillips in 1939, moved to Falmouth, and purchased Hoyt’s Boatyard (renamed Falmouth Marine Railway, Inc.), later building The Flying Bridge Restaurant on Falmouth Harbor in 1958 and serving as president of the American Boat Builders and Repairers Association.',
      tidbits: [
        {
          title: 'Falmouth Marine Railway & Flying Bridge Restaurant (1939–1982)',
          text: 'Profiled in the April 14, 1963 Boston Globe and his Dec. 22, 1999 Patriot Ledger obituary: bought Hoyt’s Boatyard in 1939, built The Flying Bridge Restaurant in 1958, and sold the two businesses in 1981 and 1982. Founding member of the Falmouth Yacht Club and past master of Marine Lodge AF&AM.',
          confidence: 'verified'
        },
        {
          title: 'Great-Grandnephew of Boston Yacht Builder George Lawley',
          text: 'His 1999 Patriot Ledger obituary explicitly identifies him as "great-grandnephew of George Lawley of the Lawley Shipyard in Boston" — matching the Nova Scotia–Boston shipbuilding kinship of his grandmother Elizabeth R. Lawley.',
          confidence: 'verified'
        },
        {
          title: 'Patent Holder',
          text: 'Named inventor on U.S. patent filings for mechanical container/can-opener tooling in mid-20th-century Massachusetts.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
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
        { label: 'The Boston Globe — "Fiberglass Boom No Problem to Boat Yards" (Apr. 14, 1963, p. 69)', url: 'https://www.newspapers.com/image/428555205/' },
        { label: 'The Patriot Ledger — Frederick W. Wormelle Obituary (Dec. 22, 1999, p. 37)', url: 'https://www.newspapers.com/image/1346653543/' },
        { label: 'Hall Families of New England (johnlisle.com)', url: 'https://www.johnlisle.com/' },
        { label: 'Brockton High School Class of 1934', url: 'https://www.brocktonhighschool.net/' },
        { label: 'Google Patents (Frederick W. Wormelle Jr.)', url: 'https://patents.google.com/' }
      ]
    },
    {
      id: 'beatrice-phillips',
      nextLookups: [
        "Obtain the 1916 Stoughton birth return and 1939 Massachusetts marriage entry to supplement the 1963 Globe feature and 1998 Patriot Ledger obituary."
      ],
      chartNotes: 'Verified by local 1963 Boston Globe feature and June 16, 1998 Patriot Ledger obituary naming father Fred C. Phillips, husband Frederick W. Wormelle Jr., and all four children.',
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
      summary: 'Born January 8, 1916 in Stoughton, Massachusetts, daughter of Frederick Camille "Fred" Phillips and Ethel Alice Pratt; graduated Stoughton High School (1934) and House In The Pines in Norton (1936). Married Frederick Walter Wormelle Jr. in 1939, moved to Falmouth to run Falmouth Marine Railways and decorate The Flying Bridge Restaurant, served as past matron of Falmouth Chapter Order of Eastern Star, and died June 14, 1998 at Falmouth Hospital.',
      tidbits: [
        {
          title: 'Decorator of Falmouth’s Flying Bridge Restaurant (1963 Globe)',
          text: 'The April 14, 1963 Boston Globe credits "Wormelle’s wife, Bea" with designing the nautical interiors of The Flying Bridge Restaurant and its lounges — incorporating old ship models, swordfish and harpoons, an 1870 hand-carved figurehead, Adm. Farragut’s old gangway board, and a tarnished gargoyle that once adorned Scollay Square’s Old Howard (picked up in a rummage sale).',
          confidence: 'verified'
        },
        {
          title: 'Middle Name Preserves Hall Lineage',
          text: 'Beatrice’s middle name "Hall" honors her paternal grandmother Viola Hall, linking the family into John Lisle’s Hall Families of New England database.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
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
        { label: 'The Patriot Ledger — Beatrice H. Wormelle Obituary (June 16, 1998, p. 16)', url: 'https://www.newspapers.com/image/1344956600/' },
        { label: 'The Boston Globe — "Fiberglass Boom No Problem to Boat Yards" (Apr. 14, 1963, p. 69)', url: 'https://www.newspapers.com/image/428555205/' },
        { label: 'Hall Families of New England (johnlisle.com)', url: 'https://www.johnlisle.com/' }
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
      status: 'conflict',
      tagline: 'Penn State golf captain, first UPenn golf letterman, Dickinson/UPenn Law alum & USF&G manager',
      summary: 'William’s signed 1940 draft card reports July 11, 1912 in Throop, wife Juel L., and Dickinson School of Law. His Dec. 27, 1993 Scranton Times obituary records a Penn State BS (business) & master’s, Dickinson Law & UPenn Law, captaincy of the Penn State golf team, first UPenn varsity golf letter, and a longtime career as USF&G claims/office manager in Dickson City before his Dec. 26, 1993 death in Scranton.',
      tidbits: [
        {
          title: 'Penn State Golf Captain & First UPenn Golf Letterman',
          text: 'His Dec. 27, 1993 Scranton Times obituary highlights an unexpected collegiate sports milestone: he captained the Penn State golf team and was "the first person to earn a letter in golf from the University of Pennsylvania."',
          confidence: 'verified'
        },
        {
          title: 'Dickinson School of Law (1940 Draft Card) & USF&G Manager (1960 & 1993 Obits)',
          text: 'William reported July 11, 1912 and Dickinson School of Law on his 1940 draft card. Both his father’s 1960 obituary and his own 1993 obituary document his career with United States Fidelity & Guaranty (USF&G) in Dickson City and the PA State Welfare Office.',
          confidence: 'verified'
        },
        {
          title: 'Two generations at 110 Bellman Street',
          text: 'William appears at 17 with William and Mary in 1930. In 1940 the younger William and Julia are both listed as 29. His draft card gives age 28 and a July 1912 birth.',
          confidence: 'verified'
        }
      ],
      documents: [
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
          title: 'William & Mary Nacios (110 Bellman St., Throop) — 1930 U.S. Census',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA)',
          notes: 'Enumerates teenaged William Nacios Jr. at 110 Bellman St., Throop with parents William Sr. and Mary (Domislawska) Nacios.',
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
      chartNotes: 'The 1940 age differs from the birth date on the signed card. Check a Pennsylvania birth entry and school enrollment records.',
      nextLookups: [
        "Look for a Throop birth return and baptism in 1910–12. Compare both parents, address and date with William’s signed 1940 registration."
      ],
      sources: [
        { label: 'The Scranton Times — William A. Nacios Obituary (Dec. 27, 1993, p. 8)', url: 'https://www.newspapers.com/image/531094903/' },
        { label: 'The Scrantonian Tribune — William Nacios Sr. Obituary (Feb. 21, 1960, p. 19)', url: 'https://www.newspapers.com/image/529356087/?article=411f247e-26fb-4a97-b8d7-a021d5c3cbf5' },
        { label: '1940 WWII Draft Card & 1930–1940 U.S. Censuses (Throop, Lackawanna Co., PA)', url: 'https://www.ancestry.com/' },
        { label: 'The Times-Tribune — Jule L. Nacios Obituary (Mar. 17, 2008, p. B8)', url: 'https://www.newspapers.com/image/521020905/' }
      ]
    },
    {
      id: 'julia-sakosky',
      name: 'Julia "Jule L." Sakosky',
      maidenName: 'Sakosky',
      nicknames: ['Jule', 'Juel', 'Julianne'],
      dates: '1912 – Mar. 16, 2008',
      birthYear: 1912,
      deathYear: 2008,
      birthPlace: 'Scranton / Throop, PA',
      deathPlace: 'Philadelphia, PA',
      branch: 'nacios',
      generation: 2,
      status: 'conflict',
      tagline: 'PA Commonwealth bookkeeper; chart misspelled maiden name as "Sukovsky"',
      summary: 'Julia appears as William’s wife in the 1940 household at 110 Bellman Street. His card spells her first name Juel. The schedule gives age 29, inconsistent with a 1912 birth.',
      tidbits: [
        {
          title: 'Julia’s name and date require a birth entry',
          text: 'The census and draft card do not give her maiden name. A birth registration and a marriage record are needed to verify the spelling and exact date.',
          confidence: 'strong-lead'
        },
        {
          title: 'Sister Link Independently Confirmed',
          text: 'Sister Mary Gloria Sakosky (1914–2007) is independently confirmed by her April 8, 2007 Philadelphia Inquirer notice (died April 3, 2007, age 92; buried St. Anthony Cemetery, Dickson City), which names surviving sister "Jule Nacios."',
          confidence: 'verified'
        }
      ],
      documents: [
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
      chartNotes: 'Compare the spouse’s entry on William’s card with Julia on the census. The chart year is provisional.',
      nextLookups: [
        "Compare the Throop birth and baptismal registers for Julia or Jule Sakosky in 1910–12 with the bride’s details on her marriage return."
      ],
      sources: [
        { label: 'The Times-Tribune — Jule L. Nacios Obituary (Mar. 17, 2008, p. B8)', url: 'https://www.newspapers.com/image/521020905/' },
        { label: 'The Scranton Times — William A. Nacios Obituary (Dec. 27, 1993, p. 8)', url: 'https://www.newspapers.com/image/531094903/' },
        { label: '1940 U.S. Federal Census (Throop, Lackawanna Co., PA)', url: 'https://www.ancestry.com/' },
        { label: 'The Philadelphia Inquirer — Mary Visotski Notice (Apr. 8, 2007, p. B13)', url: 'https://www.newspapers.com/image/201032670/' }
      ]
    },
    {
      id: 'mary-visotski',
      nextLookups: [
        "Compare the Sakosky baptisms in Throop with Mary’s earlier O’Bel marriage and later Visotski marriage."
      ],
      chartNotes: 'Verified by local Apr. 8, 2007 Philadelphia Inquirer funeral notice (naming sister Jule Nacios) and mother Theresa Baran’s July 24, 1955 Scrantonian obituary (naming her "Mrs. Mary O’Bel" of Throop).',
      name: 'Mary Gloria Sakosky',
      maidenName: 'Sakosky',
      nicknames: ['Mary Visotski', 'Mary O’Bel'],
      dates: '1914 – Apr. 3, 2007',
      birthYear: 1914,
      deathYear: 2007,
      birthPlace: 'Throop, PA',
      deathPlace: 'Philadelphia, PA',
      branch: 'nacios',
      generation: 2,
      status: 'verified',
      tagline: 'Sister of Jule Nacios; obituary bridge confirming the Sakosky family',
      summary: 'Daughter of Michael Sakosky and Theresa Pendel, born c. 1914 in Throop, Lackawanna County, Pennsylvania. Named "Mrs. Mary O’Bel" of Throop in her mother’s 1955 obituary and later married Edward Visotski; died April 3, 2007 at age 92, with Mass at St. Timothy Church, Philadelphia, and burial at St. Anthony Cemetery, Dickson City.',
      tidbits: [
        {
          title: 'Key Genealogical Rosetta Stone',
          text: 'Her April 8, 2007 Philadelphia Inquirer funeral notice names daughters Marie (Tim) Sullivan and Theresa (Joe) Zack, stepchildren Ed & Bill Visotski and Linda Cortozar, and surviving sister "Jule Nacios" — locking together Jule L. Nacios and Theresa (Pendel) Sakosky Baran’s 1955 household.',
          confidence: 'verified'
        },
        {
          title: 'Conflation Guard',
          text: 'Distinct from an unrelated Mary (Krulewicz) Visotski (1921–2022, wife of Gustav Visotski) who also had Lackawanna County Polish roots.',
          confidence: 'verified'
        }
      ],
      documents: [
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
        { label: 'The Philadelphia Inquirer — Mary Visotski Notice (Apr. 8, 2007, p. B13)', url: 'https://www.newspapers.com/image/201032670/' },
        { label: 'The Scrantonian — Theresa Baran Obituary (July 24, 1955, p. 14)', url: 'https://www.newspapers.com/image/527659169/' },
        { label: 'Sakosky–Pendel Family Group (FamilySearch)', url: 'https://www.familysearch.org/' }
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
      tagline: 'Brockton optometrist (126 Main St.) & Masonic leader; retired to Hollywood, FL (d. 1952)',
      summary: 'His 1904 Brockton marriage return gives Boston as birthplace and age 23; his 1918 draft card reports January 7, 1881, wife Edith, and his optometry practice at 126 Main St., Brockton (the 1900 census gives January 1882). Moved to Hollywood, Florida in late 1951 and died there December 31, 1952 at age 71.',
      tidbits: [
        {
          title: 'Brockton Optometrist, Masonic Leader & 1952 Hollywood, FL Obituary',
          text: 'His Dec. 31, 1952 Fort Lauderdale News obituary documents his retirement to 1635 Hayes St., Hollywood, FL, Masonic leadership in Brockton (Past Worshipful Master of Paul Revere Lodge F&AM, Past Eminent Commander of Bay State Commandery No. 38, Shedad Grotto), surviving wife Edith, son F. W. Jr. (Falmouth), three daughters (Mrs. Robert B. Nelson, Mrs. D. M. Ebberts, Mrs. Donald Holt), and 14 grandchildren.',
          confidence: 'verified'
        },
        {
          title: 'Surname Evolution',
          text: 'His parents’ 1867–1900 Boston records use "Wormell" (and variants Womell/Wornell), while the Brockton and Falmouth branch standardized on "Wormelle."',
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
      chartNotes: 'The signed draft card and marriage age favor 1881. Check the Boston birth register for exact date and recorded given names.',
      nextLookups: [
        "Check Boston birth registers for January 1881 and January 1882 under Wormell and Wormelle. Compare both parents with marriage no. 347 in Brockton."
      ],
      sources: [
        { label: 'Fort Lauderdale News — Dr. Frederick W. Wormelle Obituary (Dec. 31, 1952, p. 22)', url: 'https://www.newspapers.com/image/232433979/' },
        { label: 'Massachusetts Marriage Return (Brockton, Aug. 30, 1904) & 1918 WWI Draft Card', url: 'https://www.ancestry.com/' },
        { label: 'Elizabeth Rachel Lawley & Family Profile (WikiTree)', url: 'https://www.wikitree.com/' }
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
      summary: 'The 1900 census places Edith in Brockton, aged 17, working in dry goods. The 1904 marriage return names her parents and gives Leicester as her birthplace; she is recorded surviving husband Dr. Frederick W. Wormelle in Hollywood, FL on December 31, 1952.',
      tidbits: [
        {
          title: 'Birth year and immigration year',
          text: 'The 1900 schedule distinguishes the May 1883 birth from the 1884 immigration entry. Edith gave age 21 on her marriage return.',
          confidence: 'verified'
        }
      ],
      documents: [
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
      chartNotes: 'The Brockton census and marriage entry agree on an 1883 birth. Seek the Leicester civil entry for the day.',
      nextLookups: [
        'Locate Edith Emily (Dalton) Wormelle’s post-1952 Florida or Massachusetts death date and burial record.'
      ],
      sources: [
        { label: 'Fort Lauderdale News — Dr. Frederick W. Wormelle Obituary (Dec. 31, 1952, p. 22)', url: 'https://www.newspapers.com/image/232433979/' },
        { label: 'England & Wales GRO Birth Index (Q2 1883, Leicester, Vol. 7a, p. 234) & 1900 Census', url: 'https://www.ancestry.com/' },
        { label: 'Massachusetts Marriage Return (Brockton, Aug. 30, 1904)', url: 'https://www.ancestry.com/' },
        { label: 'Daltons in History (Dalton Genealogical Society)', url: 'https://www.daltongenealogicalsociety.org/' }
      ]
    },
    {
      id: 'frederick-phillips',
      nextLookups: [
        "Check the 1884 Wilbraham birth register and 1914 Massachusetts Phillips–Pratt marriage return to document Moses Phillips and Viola Hall alongside the 1963 obituaries."
      ],
      chartNotes: 'Death, Wilbraham birth, Stoughton golf-spike company, wife Ethel Pratt, and three daughters verified by May 9, 1963 Boston Globe and Fort Lauderdale News obituaries (Globe prints age 79; Fort Lauderdale prints exact age 78).',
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
      summary: 'Born July 16, 1884 in Wilbraham, Massachusetts, son of barber Moses Phillips and Viola Hall. Founded F.C. Phillips Screw Machine Co. in Stoughton in 1911 ("the largest manufacturer of golf spikes in America"), served as president of Stoughton Cooperative Bank and Stoughton Rotary Club, and was a charter member of the Falmouth Yacht Club and a member of the Fort Lauderdale Yacht Club. Married Ethel Alice Pratt on July 18, 1914; died May 7, 1963 at Broward General Hospital, Fort Lauderdale, with burial in Evergreen Cemetery, Stoughton.',
      tidbits: [
        {
          title: '"The Largest Manufacturer of Golf Spikes in America" (1911–2020)',
          text: 'His May 9, 1963 Boston Globe obituary confirms F.C. Phillips Screw Machine Co. (founded 1911 in Stoughton) became the largest manufacturer of golf spikes in America — operating for over a century before closing in early 2020.',
          confidence: 'verified'
        }
      ],
      documents: [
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
        { label: 'The Boston Globe — Fred C. Phillips Obituary (May 9, 1963, p. 20)', url: 'https://www.newspapers.com/image/433901511/' },
        { label: 'Fort Lauderdale News — Fred C. Phillips Notice (May 9, 1963, p. 14A)', url: 'https://www.newspapers.com/image/272287023/' },
        { label: 'Fred C. Phillips Biography (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' },
        { label: 'F.C. Phillips Closing History (Today’s Machining World, 2020)', url: 'https://www.todaysmachiningworld.com/' }
      ]
    },
    {
      id: 'ethel-pratt',
      nextLookups: [
        "Check the 1883 Stoughton birth register and 1914 Massachusetts Phillips–Pratt marriage return to supplement the 1903 Globe feature and 1966 obituaries."
      ],
      chartNotes: 'Verified by local March 19, 1903 Boston Globe family feature (portrait & exact July 19, 1883 birth date) and Dec. 15, 1966 Patriot Ledger & Fort Lauderdale News obituaries.',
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
      tagline: 'One of 12 surviving Pratt children in the 1903 Boston Globe; wife of Fred C. Phillips',
      summary: 'Born July 19, 1883 in Stoughton, Massachusetts, seventh of twelve surviving children of Civil War veteran and Stoughton Selectmen Chair George William Pratt and Clara Isabelle "Carrie" Pierce. Married Stoughton manufacturer Fred C. Phillips on July 18, 1914, wintered in Fort Lauderdale for 25 years, and died December 14, 1966 at Broward Hospital, Fort Lauderdale (age 83), with burial in Evergreen Cemetery, Stoughton.',
      tidbits: [
        {
          title: 'Featured in the March 19, 1903 Boston Globe Family Portrait',
          text: 'Pictured and labeled "ETHEL A." alongside her parents and 11 siblings in the March 19, 1903 Boston Globe profile ("Stoughton’s Interesting Family"), which records her exact birth date, July 19, 1883.',
          confidence: 'verified'
        }
      ],
      documents: [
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
        { label: 'The Boston Globe — "Stoughton’s Interesting Family" (Mar. 19, 1903, p. 4)', url: 'https://www.newspapers.com/image/430674818/' },
        { label: 'The Patriot Ledger — Mrs. Fred C. Phillips Obituary (Dec. 15, 1966, p. 4)', url: 'https://www.newspapers.com/image/1345232420/' },
        { label: 'Fort Lauderdale News — Mrs. Ethel A. Phillips Notice (Dec. 15, 1966, p. 13C)', url: 'https://www.newspapers.com/image/272514486/' },
        { label: 'Hall Families of New England (johnlisle.com)', url: 'https://www.johnlisle.com/' }
      ]
    },

    // --- Gen 3 (Green: Nacios, Domislawska, Sakosky, Pendel) ---
    {
      id: 'william-nacios-sr',
      name: 'William "Vincenty" Nacios Sr.',
      nicknames: ['Vincenty Nacios', 'Wincenty Nacios'],
      dates: 'c. 1880 – Feb. 20, 1960',
      birthYear: 1880,
      deathYear: 1960,
      birthPlace: 'Poland (partitioned)',
      deathPlace: 'Scranton, PA',
      branch: 'nacios',
      generation: 3,
      status: 'conflict',
      tagline: 'Polish-born Throop mineworker, later of Scranton',
      summary: 'The 1914 return gives William’s age as 34, the 1930 census 50 and the 1940 census 59. The 1960 certificate instead gives 1883 and age 77. He died at 1258 Watson Street in Scranton, where his son was the informant.',
      tidbits: [
        {
          title: '1960 Scrantonian Tribune Obit: >54 Years in Throop & Sister Julie Ann Sienkiewicz in Poland!',
          text: 'His February 21, 1960 Scrantonian Tribune obituary (p. 19) adds extraordinary new family clues: he lived over 54 years in Throop (matching his 1906 immigration year in the 1930 Census!), was one of the oldest members of St. Anthony’s Church in Throop, lived his final year with son William Jr. (a superintendent of the United States Fidelity & Guaranty Co.), and was survived by a sister still living in Poland — Mrs. Julie Ann Sienkiewicz!',
          confidence: 'verified'
        },
        {
          title: 'Vincenty and William at 110 Bellman Street',
          text: 'Mary’s certificate names Vincenty Nacios as husband and informant. William appears at the same address with Mary in the census. The address supports the identification but gives no original Polish spelling.',
          confidence: 'strong-lead'
        },
        {
          title: 'Throop & Scranton Anthracite Household Proven Across 1914–1960',
          text: 'The birth certificate, 1930 schedule and 1940 schedule all give 110 Bellman Street. Anna’s form gives Russia for both parents. The 1930 schedule gives Poland.',
          confidence: 'verified'
        }
      ],
      documents: [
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
          citation: '1930 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA)',
          notes: 'Head of household at 110 Bellman St., Throop with wife Mary and son William Jr.',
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
      chartNotes: 'Birth year is estimated from census ages. The death record gives 1883. Compare a naturalization petition and passenger list before assigning a village.',
      nextLookups: [
        'Search Lackawanna County naturalization petitions under William, Vincenty and Wincenty. Match the port and ship to the manifest near 1906 and check last residence and family contact.'
      ],
      sources: [
        { label: 'The Scrantonian Tribune Obituary — William Nacios Sr. (Feb. 21, 1960, p. 19)', url: 'https://www.newspapers.com/image/529356087/?article=411f247e-26fb-4a97-b8d7-a021d5c3cbf5' },
        { label: 'Pennsylvania Certificates of Death (Feb. 20, 1960 & Nov. 11, 1930) & 1914 Birth Cert', url: 'https://www.ancestry.com/' },
        { label: '1930 & 1940 U.S. Federal Censuses (Throop, Lackawanna Co., PA)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'mary-domislawska',
      name: 'Mary Domislawska',
      maidenName: 'Domisławska',
      dates: 'Aug. 1882 – Nov. 11, 1930',
      birthYear: 1882,
      deathYear: 1930,
      birthPlace: 'Poland (partitioned)',
      deathPlace: 'Throop, PA',
      branch: 'nacios',
      generation: 3,
      status: 'conflict',
      tagline: 'Mary Nacios of Throop, daughter of Joseph according to the 1930 death record',
      summary: 'Mary’s death record gives August 1882 and age 48. The 1930 census gives 53 and Anna’s 1914 birth record gives 30. Her father’s surname appears to read Domislawski. Domislawska is an inferred form, and the 1960 certificate gives another surname for William’s spouse.',
      tidbits: [
        {
          title: 'Comparing surname evidence',
          text: 'The 1914 return fills the maiden-name space with Mary Nacios. The 1930 return gives her father’s name. Check the church marriage register for Mary’s own maiden name and birthplace.',
          confidence: 'conflict'
        }
      ],
      documents: [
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
          notes: 'Mary died November 11, 1930, age 48 according to the return. The informant gives Poland for Mary and her father.',
          transcript: TR['mary-domislawska-nacios-1930-pa-death-cert.jpg']
        },
        {
          file: 'sources/william-nacios-1930-census.jpg',
          thumb: 'sources/thumbs/william-nacios-1930-census.jpg',
          title: 'William & Mary Nacios (110 Bellman St., Throop) — 1930 U.S. Census',
          year: 1930,
          type: 'census',
          citation: '1930 U.S. Federal Census, Throop, Lackawanna County, Pennsylvania (NARA)',
          notes: 'Enumerated at 110 Bellman St., Throop with husband William Sr. and son William Jr. months before her Nov. 11, 1930 passing.',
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
      chartNotes: 'Birth year and maiden name remain disputed. The death certificate supplies the displayed month and year.',
      nextLookups: [
        'Search St. Anthony’s marriage register and baptismal entries for William and Anna at 110 Bellman Street, then match a passenger entry near 1908.'
      ],
      sources: [
        { label: 'Pennsylvania Certificate of Death — Mary (Domislawska) Nacios (Nov. 11, 1930)', url: 'https://www.ancestry.com/' },
        { label: '1930 U.S. Census (Throop, PA) & 1914 PA Birth Certificate of Anna Nacios', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'michael-sakosky',
      nextLookups: [
        "Compare the Sakosky baptisms in Throop with the civil marriage and the parents’ Pennsylvania death certificates. Search surname variants before assigning a European parish."
      ],
      name: 'Michael Sakosky',
      dates: 'c. 1872 – 1926',
      birthYear: 1872,
      deathYear: 1926,
      birthPlace: 'Austria-Hungary',
      deathPlace: 'Throop, PA',
      branch: 'nacios',
      generation: 3,
      status: 'strong-lead',
      tagline: 'Throop, PA coal-region patriarch; chart typo spelled surname "Sukovsky"',
      summary: 'Born circa 1872 in Austria-Hungary; married Theresa Pendel around 1901 and settled in Throop, Lackawanna County, Pennsylvania, where they raised eight children (Anna, Veronica "Vera", Margaret, Julia, Mary Gloria, Theresa, Michael, and Joseph). Died circa 1926.',
      tidbits: [
        {
          title: 'Chart Spelling Correction ("Sukovsky" → "Sakosky")',
          text: 'reported across FamilySearch family records of all eight Throop-born children that the family used the spelling Sakosky (occasionally Sakovsky), not "Sukovsky."',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Chart misspelled surname as "Michael Sukovsky" (reported as Michael Sakosky, c. 1872–1926).',
      sources: [
        { label: 'Michael Sakosky & Theresa Pendel Family (FamilySearch)', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'theresa-pendel',
      nextLookups: [
        "Obtain Theresa Sukosky Baran’s July 23, 1955 PA death certificate to verify her exact birthplace in Austria-Hungary and parents’ names."
      ],
      name: 'Theresa Pendel',
      maidenName: 'Pendel',
      nicknames: ['Theresa Sukosky Baran'],
      dates: 'June 23, 1883 – July 23, 1955',
      birthYear: 1883,
      deathYear: 1955,
      birthPlace: 'Austria-Hungary',
      deathPlace: 'Throop, PA',
      branch: 'nacios',
      generation: 3,
      status: 'verified',
      tagline: 'Immigrated c. 1900 to Olyphant/Throop, PA; remarried surname Baran; mother of 8 Sakosky children',
      summary: 'Born June 23, 1883 in Austria-Hungary, daughter of John Joseph Pendel Sr. and Mary Fletcher. Lived 55 years in Olyphant and Throop, PA (immigrating c. 1900), raised eight Sakosky/Sukosky children including Julia (Mrs. William Nacios) and Mary (O’Bel / Visotski), later remarried under the surname Baran, and died July 23, 1955 at State Hospital while residing at 158 Brick St., Throop.',
      tidbits: [
        {
          title: '1955 Scrantonian Obit Breakthrough: Remarried "Baran" & Confirmed Pendel Siblings',
          text: 'Her July 24, 1955 Scrantonian obituary ("Theresa Baran, Throop, Is Dead", printing first married surname "Sukosky") independently verifies her brother Andrew Pendel (Reading, PA), sisters Wasilko and Mary Scepanik (Czechoslovakia), and all eight children — including Mrs. William Nacios and Mrs. Mary O’Bel (later Visotski).',
          confidence: 'verified'
        },
        {
          title: 'Two Clear Chart Fixes ("Peudel" → "Pendel"; No Czechoslovakia in 1883)',
          text: 'The chart’s "Peudel" is a misreading of handwritten "n" as "u" for Pendel (confirmed by brother Andrew Pendel in her 1955 obituary). Likewise, her 1955 obituary explicitly calls her a "native of Austria Hungary" (Czechoslovakia was formed in 1918).',
          confidence: 'verified'
        },
        {
          title: 'Source of the June 23 Birthday Flag',
          text: 'Theresa’s reported birthday is June 23, 1883 — identical in month and day to the chart’s 06/23/1912 entry for daughter Julia, suggesting a possible copy-paste slip on the chart.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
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
        }
      ],
      chartNotes: 'July 24, 1955 Scrantonian obituary verifies "Pendel" (not chart "Peudel"), Austria-Hungary nativity, remarried surname Baran, and links to Mrs. William Nacios and Mary O’Bel/Visotski.',
      sources: [
        { label: 'The Scrantonian — Theresa Baran Obituary (July 24, 1955, p. 14)', url: 'https://www.newspapers.com/image/527659169/' },
        { label: 'Theresa Pendel Profile (FamilySearch)', url: 'https://www.familysearch.org/' }
      ]
    },

    // --- Gen 4 (Pink: Wormell, Lawley, Dalton, Bradbury, Phillips, Hall, Pratt, Pierce) ---
    {
      id: 'william-wormell',
      name: 'William Charles Wormell',
      nicknames: ['William Wormelle'],
      dates: 'Feb. 12, 1839 – Dec. 23, 1908',
      birthYear: 1839,
      deathYear: 1908,
      birthPlace: 'Germany',
      deathPlace: 'Brockton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'German-born mariner enumerated in Boston in 1900',
      summary: 'The 1900 return gives February 1839, Germany, arrival in 1860 and occupation mariner. His son’s marriage entry gives William C. as father and Elizabeth R. Lawley as mother, and Elizabeth’s Nov. 10, 1921 Boston Evening Globe death notice identifies her as "widow of William C. Wormelle, formerly of East Boston."',
      tidbits: [
        {
          title: 'Prussian Mariner in East Boston',
          text: 'Despite the English-sounding surname, both his 1867 marriage record and 1880/1900 Boston Ward 1 census entries verify Prussian/German birth and his livelihood as a Boston mariner.',
          confidence: 'verified'
        }
      ],
      documents: [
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
      sources: [
        { label: 'Boston Evening Globe — Elizabeth R. Lawley Wormelle Notice (Nov. 10, 1921, p. 17)', url: 'https://www.newspapers.com/image/430303805/' },
        { label: '1900 U.S. Federal Census (Boston Ward 1, Suffolk Co., MA)', url: 'https://www.ancestry.com/' },
        { label: 'William Charles (Wormell) Wormelle Profile (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'elizabeth-lawley',
      nextLookups: [
        "Compare North Sydney baptisms around June 1841 and July 1848 with Elizabeth’s marriage return and the November 1921 Winthrop death register."
      ],
      name: 'Elizabeth Rachel Lawley',
      maidenName: 'Lawley',
      dates: 'July 1, 1848 – Nov. 8, 1921',
      birthYear: 1848,
      deathYear: 1921,
      birthPlace: 'North Sydney, Cape Breton, Nova Scotia',
      deathPlace: 'Winthrop, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'conflict',
      tagline: 'Cape Breton, Nova Scotia native; matriarch of the Boston/Brockton Wormelles',
      summary: 'The 1904 marriage return names Elizabeth R. Lawley as Frederick’s mother, and her Nov. 10, 1921 Boston Evening Globe death notice verifies her Nov. 8, 1921 death in Winthrop (61 Birch Rd., widow of William C. Wormelle, formerly of East Boston). The 1900 Boston census reports June 1841 and age 58.',
      tidbits: [
        {
          title: 'Lawley in the Brockton marriage register & 1921 Winthrop Death Notice',
          text: 'The 1904 return identifies Frederick’s mother as Elizabeth R. Lawley; her Nov. 10, 1921 Boston Evening Globe notice confirms her Nov. 8, 1921 death in Winthrop (printing maiden name "Lauley"). Grandson Fred Jr.’s 1999 obituary also links the family to Boston shipbuilder George Lawley.',
          confidence: 'verified'
        },
        {
          title: 'Proposed parents James and Isabella',
          text: 'Check the Boston marriage return for the names of Elizabeth’s parents and a Cape Breton baptism for her mother’s maiden name.',
          confidence: 'strong-lead'
        }
      ],
      documents: [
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
      sources: [
        { label: 'Boston Evening Globe — Elizabeth R. Lawley Wormelle Notice (Nov. 10, 1921, p. 17)', url: 'https://www.newspapers.com/image/430303805/' },
        { label: '1900 U.S. Federal Census (Boston Ward 1, Suffolk Co., MA)', url: 'https://www.ancestry.com/' },
        { label: 'Elizabeth Rachel Lawley Profile (WikiTree)', url: 'https://www.wikitree.com/' },
        { label: 'North Sydney Shipbuilding & Loyalist Families (Nova Scotia Historical Review / novascotia.ca)', url: 'https://novascotia.ca/' }
      ]
    },
    {
      id: 'walter-dalton',
      name: 'Walter Dalton',
      dates: 'b. c. 1855',
      birthYear: 1855,
      birthPlace: 'England',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'English-born mill worker living in Brockton',
      summary: 'The 1900 schedule gives October 1855 and an immigration year of 1882. Emma and Edith are both listed with 1884. Edith’s marriage return names Walter Dalton and Emma Bradbury as parents.',
      tidbits: [
        {
          title: 'Reading the Brockton household',
          text: 'Walter’s occupation appears to end in “Mill Weaver.” The boarder Wm. Bradbury is listed as a salesman of hats. No kinship to the boarder is specified.',
          confidence: 'verified'
        }
      ],
      documents: [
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
        }
      ],
      sources: [
        { label: '1900 U.S. Federal Census (Brockton, Plymouth Co., MA)', url: 'https://www.ancestry.com/' },
        { label: 'Daltons in History (Dalton Genealogical Society)', url: 'https://www.daltongenealogicalsociety.org/' },
        { label: 'Dalton Data Bank', url: 'https://www.daltondatabank.org/' }
      ]
    },
    {
      id: 'emma-bradbury',
      name: 'Emma Bradbury',
      maidenName: 'Bradbury',
      dates: '1859 – 1930',
      birthYear: 1859,
      deathYear: 1930,
      birthPlace: 'England',
      deathPlace: 'Brockton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'Emma Bradbury, mother of Edith Emily Dalton',
      summary: 'The 1900 household lists Emma’s birth in March 1859 and arrival in 1884. Edith’s 1904 marriage return supplies Emma’s maiden name.',
      tidbits: [
        {
          title: 'English birthplace',
          text: 'The census gives England. Seek a civil birth record or baptism before assigning Bedworth.',
          confidence: 'verified'
        }
      ],
      documents: [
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
        }
      ],
      chartNotes: 'Bedworth is a research lead. Compare the marriage record of Walter and Emma with a birth register.',
      sources: [
        { label: '1900 U.S. Federal Census (Brockton, Plymouth Co., MA)', url: 'https://www.ancestry.com/' },
        { label: 'Daltons in History (Dalton Genealogical Society)', url: 'https://www.daltongenealogicalsociety.org/' },
        { label: 'Emma Bradbury Profile (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'moses-phillips',
      name: 'Moses Phillips',
      dates: 'c. 1856 – 1887',
      birthYear: 1856,
      deathYear: 1887,
      birthPlace: 'Massachusetts',
      deathPlace: 'Massachusetts',
      branch: 'wormelle',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Massachusetts barber; died young in 1887 when son Fred C. Phillips was 3',
      summary: 'Native of Massachusetts who worked as a barber throughout his life until his early death in 1887. Married fellow Massachusetts native Viola Hall; father of Stoughton industrialist Frederick Camille "Fred" Phillips (1884–1963).',
      tidbits: [
        {
          title: 'Early Loss Shaped His Son’s Grit',
          text: 'Moses died in 1887 when Fred was just three years old, and Viola died in 1899 — leaving young Fred to forge his own path as a machinist and launch F.C. Phillips, Inc. at age 27.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Name, Massachusetts nativity, barber trade, and 1887 death reported via Stoughton Historical Society; exact 1856 birth year not yet reported in open snippets.',
      nextLookups: [
        'Verify Moses Phillips’s exact 1856 birth record and Hampden County marriage to Viola Hall in Massachusetts Vital Records (1841–1910).'
      ],
      sources: [
        { label: 'Fred C. Phillips Biography (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' }
      ]
    },
    {
      id: 'viola-hall',
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Viola Hall',
      maidenName: 'Hall',
      dates: 'd. 1899',
      deathYear: 1899,
      birthPlace: 'Massachusetts',
      deathPlace: 'Massachusetts',
      branch: 'wormelle',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Massachusetts native; mother of golf-spike founder Fred C. Phillips',
      summary: 'Native of Massachusetts who married barber Moses Phillips and outlived him by twelve years before passing away in 1899. Her maiden surname "Hall" was passed down as the middle name of her granddaughter Beatrice Hall Phillips.',
      tidbits: [],
      nextLookups: [
        'Locate Viola Hall’s exact birth year and parents in Massachusetts Vital Records (Hampden/Berkshire counties).'
      ],
      sources: [
        { label: 'Fred C. Phillips Biography (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' }
      ]
    },
    {
      id: 'george-pratt',
      nextLookups: [
        "Inspect George W. Pratt’s 1843 Chelsea birth record and 1927 Stoughton death return to resolve the parent-name discrepancy between the 1897 genealogy (Allen Pratt & Oriann Lawrence) and his Aug. 19, 1927 Boston Globe obituary ('William and Phebe (Clark) Pratt')."
      ],
      chartNotes: 'Life, portrait, Civil War service, 12 children, and Aug. 18, 1927 death are verified by three Boston Globe scans (1903 & 1927). Parent-name conflict flagged: the 1927 Globe obituary prints "William and Phebe (Clark) Pratt", conflicting with the 1897 Phinehas Pratt genealogy (Allen Pratt & Oriann Lawrence).',
      name: 'George William Pratt',
      dates: 'July 10, 1843 – Aug. 18, 1927',
      birthYear: 1843,
      deathYear: 1927,
      birthPlace: 'Chelsea, MA',
      deathPlace: 'Stoughton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'conflict',
      tagline: 'Civil War veteran, Mass. G.A.R. Dept. Commander (1923–24), 19-yr Stoughton Selectman & father of 12',
      summary: 'Born July 10, 1843 in Chelsea, Massachusetts; lineal descendant of 1622/1623 Plymouth settler Phineas Pratt. Enlisted at 19 in Company H, 43rd Massachusetts Infantry during the Civil War (fighting in NC and volunteering to intercept Lee’s retreat at Harper’s Ferry). Married Clara Isabelle "Carrie" Pierce on May 26, 1868, moved to Stoughton in 1878, served a record 19 years on the Board of Selectmen (1903–1922) and as Massachusetts Department Commander of the G.A.R. (1923–24), and died August 18, 1927 at 630 Washington St., Stoughton (buried Evergreen Cemetery).',
      tidbits: [
        {
          title: 'Civil War Veteran & Mass. State G.A.R. Department Commander (1923–24)',
          text: 'His Aug. 19, 1927 Boston Globe obituary details his Co. H, 43rd Mass. Inf. battles at Kingston, Whitehall, and Goldsboro, NC, his 1863 volunteer service at Sandy Hook & Harper’s Ferry, 35 years as Stoughton Post 72 G.A.R. adjutant, and election as Massachusetts Department Commander of the G.A.R. in 1923.',
          confidence: 'verified'
        },
        {
          title: 'Father of 12 Surviving Children (March 19, 1903 Boston Globe Portrait)',
          text: 'The March 19, 1903 Boston Globe ran an illustrated 3-column feature ("Stoughton’s Interesting Family") photographing George, Carrie, and all 12 living children with exact birth dates — and all 12 still survived him at his death in August 1927.',
          confidence: 'verified'
        },
        {
          title: 'Parent-Name Discrepancy in 1927 Obituary',
          text: 'While the 1897 Phinehas Pratt genealogy names his parents as Allen Pratt and Oriann Lawrence of Chelsea, his Aug. 19, 1927 Boston Globe obituary prints "son of William and Phebe (Clark) Pratt" — requiring a primary Chelsea birth or Stoughton death return check.',
          confidence: 'conflict'
        }
      ],
      documents: [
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
        { label: 'The Boston Globe — "Stoughton’s Interesting Family" (Mar. 19, 1903, p. 4)', url: 'https://www.newspapers.com/image/430674818/' },
        { label: 'The Boston Globe — George W. Pratt Obituary (Aug. 19, 1927, p. 24)', url: 'https://www.newspapers.com/image/431068167/' },
        { label: 'Boston Evening Globe — George W. Pratt Funeral (Aug. 22, 1927, p. 7)', url: 'https://www.newspapers.com/image/431073768/' },
        { label: 'George W. Pratt Biography (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' }
      ]
    },
    {
      id: 'carrie-pierce',
      nextLookups: [
        "Locate Clara Isabelle Pierce’s May 26, 1868 Massachusetts marriage entry and c. 1922 Stoughton death return."
      ],
      chartNotes: 'Verified by local March 19, 1903 Boston Globe portrait/profile ("Clara Isabelle Pierce of West Townsend") and husband George’s Aug. 19, 1927 Globe obituary (recording May 26, 1868 marriage and death "about five years ago" after 54 years of marriage, c. 1922).',
      name: 'Clara Isabelle "Carrie" Pierce',
      maidenName: 'Pierce',
      nicknames: ['Carrie'],
      dates: 'c. 1850 – c. 1922',
      birthYear: 1850,
      deathYear: 1922,
      birthPlace: 'West Townsend, MA',
      deathPlace: 'Stoughton, MA',
      branch: 'wormelle',
      generation: 4,
      status: 'verified',
      tagline: 'West Townsend native; mother of 12 surviving Pratt children in Stoughton',
      summary: 'Born circa 1850 in West Townsend, Massachusetts as Clara Isabelle Pierce (known as "Carrie"). Married Civil War veteran George William Pratt on May 26, 1868 and moved to Stoughton in 1878, raising twelve children who all reached adulthood and were photographed together in The Boston Globe (March 19, 1903). Died circa 1922 after 54 years of marriage.',
      tidbits: [
        {
          title: '1903 Boston Globe Portrait & c. 1922 Passing',
          text: 'Photographed as "MOTHER" in the March 19, 1903 Boston Globe, which names her "Clara Isabelle Pierce of West Townsend." George’s 1927 obituary notes they were married 54 years (from May 26, 1868) before she died "about five years ago" (c. 1922).',
          confidence: 'verified'
        }
      ],
      documents: [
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
        }
      ],
      sources: [
        { label: 'The Boston Globe — "Stoughton’s Interesting Family" (Mar. 19, 1903, p. 4)', url: 'https://www.newspapers.com/image/430674818/' },
        { label: 'The Boston Globe — George W. Pratt Obituary (Aug. 19, 1927, p. 24)', url: 'https://www.newspapers.com/image/431068167/' },
        { label: 'George W. Pratt Family Feature (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' }
      ]
    },

    // --- Gen 4 (Green: Pendel parents) ---
    {
      id: 'john-joseph-pendel-sr',
      name: 'John Joseph Pendel Sr.',
      dates: 'b. c. 1850',
      birthYear: 1850,
      birthPlace: 'Austria-Hungary',
      branch: 'nacios',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Austro-Hungarian patriarch of the Pendel family (father of Theresa & 4 siblings)',
      summary: 'Born circa 1850 in the Austro-Hungarian Empire. Married Mary Fletcher; FamilySearch family records link them as parents of Theresa (Pendel) Sakosky (1883–1955, who immigrated c. 1900 to Throop, PA) alongside siblings John Joseph Pendel Jr., Andrew John Pendel, Elizabeth V. Pendel, and Mary (Pendel) Scepanik.',
      tidbits: [
        {
          title: 'Five-Child Pendel Sibling Cluster',
          text: 'FamilySearch links Theresa with four siblings — John Joseph Pendel Jr., Andrew John Pendel, Elizabeth V. Pendel, and Mary (Pendel) Scepanik — anchoring the family in the Lackawanna County anthracite region.',
          confidence: 'strong-lead'
        }
      ],
      nextLookups: [
        'Inspect Theresa Pendel’s 1955 PA death certificate and her siblings’ Lackawanna County marriage/naturalization records to verify exact village of origin in Austria-Hungary.'
      ],
      sources: [
        { label: 'John Joseph Pendel Sr. & Family (FamilySearch)', url: 'https://www.familysearch.org/' }
      ]
    },
    {
      id: 'mary-fletcher',
      name: 'Mary Fletcher',
      maidenName: 'Fletcher',
      dates: 'b. c. 1855',
      birthYear: 1855,
      birthPlace: 'Austria-Hungary',
      branch: 'nacios',
      generation: 4,
      status: 'strong-lead',
      tagline: 'Mother of Theresa Pendel; "Fletcher" may anglicize Fleischer or Fleszar',
      summary: 'Born circa 1855 in Austria-Hungary; married John Joseph Pendel Sr. and mothered Theresa (Pendel) Sakosky plus siblings John Joseph Jr., Andrew John, Elizabeth V., and Mary Scepanik.',
      tidbits: [
        {
          title: 'Possible Anglicization of Fleischer or Fleszar',
          text: 'For an Austro-Hungarian mother recorded in U.S. records as "Mary Fletcher," the surname frequently represents an anglicization of Central European Fleischer (German) or Fleszar (Polish/Slovak).',
          confidence: 'strong-lead'
        }
      ],
      nextLookups: [
        'Verify original European maiden spelling on Theresa (Pendel) Sakosky’s 1955 PA death certificate or her siblings’ parish records.'
      ],
      sources: [
        { label: 'Mary Fletcher & Pendel Family (FamilySearch)', url: 'https://www.familysearch.org/' }
      ]
    },

    // --- Gen 5 (Pink: Wormell, Lawley/Kelly, Dalton/Noble, Bradbury/Beasley, Pratt/Lawrence) ---
    {
      id: 'charles-wormell',
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Charles Wormell',
      nicknames: ['Charles Womell'],
      dates: 'fl. 1839',
      birthPlace: 'Prussia, Germany',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Prussian-born father of Boston mariner William Charles Wormell',
      summary: 'Named alongside his wife Anna as the parents of Prussian-born Boston mariner William Charles Wormell (b. Feb. 12, 1839) on William’s August 22, 1867 Boston, Massachusetts marriage record (surname indexed as both Wormell and Womell).',
      tidbits: [
        {
          title: 'reported on 1867 Boston Marriage Record',
          text: 'Massachusetts vital records from William’s August 22, 1867 wedding to Elizabeth Rachel Lawley establish Charles and Anna Wormell as Prussian/German parents.',
          confidence: 'strong-lead'
        }
      ],
      nextLookups: [
        'Check William Charles Wormell’s 1908 Brockton death certificate and Prussian emigration/church lists for Charles’s original German given name (Karl) and home province.'
      ],
      sources: [
        { label: 'William Charles Wormell 1867 Marriage & Parents (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'anna-wormell',
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Anna (Wormell)',
      dates: 'fl. 1839',
      birthPlace: 'Prussia, Germany',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Prussian-born mother of Boston mariner William Charles Wormell',
      summary: 'Named as "Anna" alongside husband Charles Wormell on son William Charles Wormell’s August 22, 1867 Boston marriage record. Her maiden surname and Prussian hometown remain open for primary German archive lookup.',
      tidbits: [],
      nextLookups: [
        'Inspect William Charles Wormell’s Dec. 23, 1908 Brockton, MA death record for Anna’s maiden surname.'
      ],
      sources: [
        { label: 'William Charles Wormell 1867 Marriage & Parents (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'james-lawley',
      nextLookups: [
        "Obtain the original Cape Breton Lawley–Kelly marriage and baptisms of their children, checking sponsors and the maiden surname."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'James Lawley',
      dates: 'c. Nov. 4, 1811 – Nov. 9, 1897',
      birthYear: 1811,
      deathYear: 1897,
      birthPlace: 'Stepney, Middlesex (London), England',
      deathPlace: 'North Sydney, Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'London-born North Sydney shipbuilder of the Isabella (1842) & brig Alert (1843)',
      summary: 'Born circa November 4, 1811 in Stepney, Middlesex (London), England and baptized at St. Dunstan and All Saints (son of Richard Lawley). Emigrated to Cape Breton, Nova Scotia, where he became a prominent mariner and shipbuilder in North Sydney, married Isabella Kelly, fathered Elizabeth Rachel (Lawley) Wormell, and died November 9, 1897 in North Sydney.',
      tidbits: [
        {
          title: 'North Sydney Shipbuilder (Isabella & Alert)',
          text: 'Documented in Nova Scotia maritime histories as the builder of Cape Breton vessels including the Isabella (also recorded as Isabella Lawley, launched 1842 and named for his wife) and the brig Alert (1843).',
          confidence: 'strong-lead'
        },
        {
          title: 'From East London’s "Church of the High Seas" to Cape Breton',
          text: 'Baptized at St. Dunstan and All Saints, Stepney — London’s historic parish of sailors and shipwrights — before carrying his maritime craft across the Atlantic to Sydney Harbour.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'North Sydney Shipbuilding & Lawley Family (Nova Scotia Historical Review / novascotia.ca)', url: 'https://novascotia.ca/' },
        { label: 'James Lawley Profile (WikiTree)', url: 'https://www.wikitree.com/' },
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' }
      ]
    },
    {
      id: 'isabella-kelly',
      nextLookups: [
        "Obtain the original Cape Breton Lawley–Kelly marriage and baptisms of their children, checking sponsors and the maiden surname."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Isabella Kelly',
      maidenName: 'Kelly',
      dates: 'c. 1816 – Dec. 20, 1881',
      birthYear: 1816,
      deathYear: 1881,
      birthPlace: 'Cape Breton, Nova Scotia',
      deathPlace: 'North Sydney, Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Cape Breton wife of shipbuilder James Lawley; namesake of his 1842 vessel Isabella',
      summary: 'Proposed wife of James Lawley and mother of Elizabeth. Verify each generation using parish or civil entries.',
      tidbits: [
        {
          title: 'Namesake Vessel & Maternity Verification',
          text: 'Check the 1867 marriage return and Elizabeth’s baptism for the names of both parents. A ship name cannot establish maternity.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'North Sydney Shipbuilding & Kelly/Lawley Lineage (Nova Scotia Historical Review / novascotia.ca)', url: 'https://novascotia.ca/' },
        { label: 'Isabella Kelly Profile (WikiTree)', url: 'https://www.wikitree.com/' },
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' }
      ]
    },
    {
      id: 'william-dalton',
      nextLookups: [
        "Obtain Walter Dalton’s English civil birth entry around October 1855 and compare the mother’s maiden name with the Nottinghamshire marriage register."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'William Dalton',
      dates: 'chr. Dec. 19, 1819',
      birthYear: 1819,
      birthPlace: 'Mansfield Woodhouse, Nottinghamshire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Nottinghamshire millwright; father of Brockton hatter Walter Dalton',
      summary: 'Born in Mansfield Woodhouse, Nottinghamshire, England and christened December 19, 1819 at St. Mary’s, Nottingham, son of Edward Dalton and Amy Taupin. Worked as a millwright in Nottinghamshire, married Mary Ann Noble, and fathered Walter Dalton (b. c. 1854, Newark-on-Trent), who emigrated to Brockton, Massachusetts.',
      tidbits: [
        {
          title: 'Traced by the Dalton Genealogical Society',
          text: 'Documented in the Dalton Genealogical Society’s Daltons in History (Vol. 7, No. 12, Dec. 2004), connecting his St. Mary’s Nottingham baptism to Walter Dalton’s Newark-on-Trent and Brockton family.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Daltons in History Vol. 7 No. 12 (Dalton Genealogical Society, Dec. 2004)', url: 'https://www.daltongenealogicalsociety.org/' }
      ]
    },
    {
      id: 'mary-ann-noble',
      nextLookups: [
        "Obtain Walter Dalton’s English civil birth entry around October 1855 and compare the mother’s maiden name with the Nottinghamshire marriage register."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Mary Ann Noble',
      maidenName: 'Noble',
      dates: 'fl. 1854',
      birthPlace: 'Nottinghamshire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Nottinghamshire wife of millwright William Dalton; mother of Walter Dalton',
      summary: 'Married Nottinghamshire millwright William Dalton and mothered Walter Dalton (born circa 1854 in Newark-on-Trent, Nottinghamshire), maternal great-grandfather of Gail (Wormelle) Nacios.',
      tidbits: [],
      sources: [
        { label: 'Daltons in History Vol. 7 No. 12 (Dalton Genealogical Society, Dec. 2004)', url: 'https://www.daltongenealogicalsociety.org/' }
      ]
    },
    {
      id: 'william-bradbury',
      nextLookups: [
        "Check the civil birth entry and Bedworth baptism for Emma Bradbury around March 1859. Check the mother’s maiden name against the marriage register."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'William Bradbury',
      dates: 'c. 1814 – c. 1890',
      birthYear: 1814,
      deathYear: 1890,
      birthPlace: 'Bedworth, Warwickshire, England',
      deathPlace: 'Bedworth, Warwickshire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Bedworth, Warwickshire patriarch; father of Emma (Bradbury) Dalton',
      summary: 'Born circa 1814 in Bedworth, Warwickshire, England and died there circa 1890. Married Emma Beasley; father of Emma Bradbury (1859–1930), who married Walter Dalton and emigrated to Brockton, Massachusetts around 1885.',
      tidbits: [
        {
          title: 'reported Against Conflated Bedworth Families',
          text: 'WikiTree links William Bradbury and Emma Beasley directly to daughter Emma’s 1930 Brockton, Massachusetts death — distinguishing them from an unrelated same-town Bedworth Bradbury family.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'William Bradbury & Emma Beasley Family (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'emma-beasley',
      nextLookups: [
        "Check the civil birth entry and Bedworth baptism for Emma Bradbury around March 1859. Check the mother’s maiden name against the marriage register."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Emma Beasley',
      maidenName: 'Beasley',
      dates: 'c. 1820 – 1892',
      birthYear: 1820,
      deathYear: 1892,
      birthPlace: 'Bedworth, Warwickshire, England',
      deathPlace: 'Bedworth, Warwickshire, England',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Bedworth, Warwickshire matriarch; mother & namesake of Emma (Bradbury) Dalton',
      summary: 'Born circa 1820 in Bedworth, Warwickshire, England and died there in 1892. Married William Bradbury; mother and namesake of Emma Bradbury (1859–1930), who emigrated to Brockton, Massachusetts with husband Walter Dalton.',
      tidbits: [],
      sources: [
        { label: 'Emma Beasley Profile (WikiTree)', url: 'https://www.wikitree.com/' }
      ]
    },
    {
      id: 'allen-pratt',
      nextLookups: [
        "Inspect the Chelsea birth register for George Pratt in 1843 and the parents’ Massachusetts marriage return."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Allen Pratt',
      dates: 'Sept. 7, 1814 – Jan. 4, 1892',
      birthYear: 1814,
      deathYear: 1892,
      birthPlace: 'Massachusetts',
      deathPlace: 'Chelsea, MA',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Chelsea real-estate owner & 6th-gen descendant of 1622 Plymouth settler Phinehas Pratt & Mayflower lineage',
      summary: 'Born September 7, 1814 in Massachusetts and died January 4, 1892 in Chelsea, Massachusetts. Chelsea real-estate businessman who married Oriann Lawrence on February 25, 1843 and fathered Civil War veteran George William Pratt (b. July 10, 1843). Documented in the 1897 Phinehas Pratt genealogy as a 6th-generation descendant of 1622 Sparrow / 1623 Plymouth First Comer Phinehas Pratt and Mary Priest — a direct lineage to 1620 Mayflower passenger Degory Priest.',
      tidbits: [
        {
          title: 'reported Mayflower & 1623 Plymouth First Comer Chain',
          text: 'Eleazer Franklin Pratt’s 1897 genealogy documents the exact six-generation line: Allen⁶ ← Thomas⁵ ← Thomas⁴ ← Aaron³ ← Aaron² ← Phinehas Pratt¹ (c. 1593–1680, arrived 1622 on the Sparrow; Plymouth First Comer 1623), who married Mary Priest, daughter of Mayflower passenger Degory Priest.',
          confidence: 'strong-lead'
        },
        {
          title: 'Chelsea Real Estate & 1903 Globe Continuity',
          text: 'Allen’s Chelsea real-estate business anchored the Pratt family in Suffolk County; his widow Oriann was still living in Chelsea at age 89 when The Boston Globe profiled their son George’s twelve surviving children in March 1903.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Eleazer Franklin Pratt, Phinehas Pratt and Some of His Descendants (Boston, 1897 / archive.org)', url: 'https://archive.org/' },
        { label: 'Suffolk County / Boston Marriage Records (Genealogy Trails)', url: 'https://www.genealogytrails.com/' },
        { label: 'George W. Pratt Family & 1903 Boston Globe (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' }
      ]
    },
    {
      id: 'oriann-lawrence',
      nextLookups: [
        "Inspect the Chelsea birth register for George Pratt in 1843 and the parents’ Massachusetts marriage return."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Oriann Lawrence',
      maidenName: 'Lawrence',
      nicknames: ['Oriana'],
      dates: 'b. c. 1814 – living Mar. 1903',
      birthYear: 1814,
      birthPlace: 'Massachusetts',
      branch: 'wormelle',
      generation: 5,
      status: 'strong-lead',
      tagline: 'Married Allen Pratt in 1843; living in Chelsea at age 89 in the 1903 Boston Globe',
      summary: 'Born circa 1814 (also recorded as Oriana Lawrence). Married Chelsea real-estate owner Allen Pratt on February 25, 1843 in Boston/Chelsea; mother of Civil War veteran and Stoughton Selectmen Chair George William Pratt. reported still living in Chelsea at age 89 in the March 1903 Boston Globe feature on her son’s twelve surviving children.',
      tidbits: [
        {
          title: 'Reported residence in Chelsea',
          text: 'Check the March 1903 Boston Globe family profile and compare the Chelsea household with the 1900 census before using an age or death date.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Suffolk County / Boston Marriage Records (Genealogy Trails)', url: 'https://www.genealogytrails.com/' },
        { label: 'George W. Pratt Family & 1903 Boston Globe (Stoughton Historical Society)', url: 'https://stoughtonhistory.com/' },
        { label: 'Phinehas Pratt and Some of His Descendants (1897 / archive.org)', url: 'https://archive.org/' }
      ]
    },

    // --- Gen 6 (Pink bonus: Kelly/Musgrave & Nottinghamshire Dalton/Taupin) ---
    {
      id: 'michael-kelly',
      nextLookups: [
        "Find an original baptism or marriage naming Isabella Kelly’s parents in Cape Breton and compare the family with probate distributions."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Michael Kelly',
      dates: 'b. c. 1780',
      birthYear: 1780,
      branch: 'wormelle',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Cape Breton patriarch; married Loyalist daughter Elizabeth Musgrave in 1800',
      summary: 'Born circa 1780; married Elizabeth Musgrave (daughter of United Empire Loyalists Bartholomew Musgrave and Anne Sparling) in 1800 in Cape Breton, Nova Scotia. Father of Isabella (Kelly) Lawley (c. 1816–1881).',
      tidbits: [],
      sources: [
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' },
        { label: 'Musgrave & Kelly Cape Breton Lineage (simonhoyt.com)', url: 'https://www.simonhoyt.com/' }
      ]
    },
    {
      id: 'elizabeth-musgrave',
      nextLookups: [
        "Find an original baptism or marriage naming Isabella Kelly’s parents in Cape Breton and compare the family with probate distributions."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Elizabeth Musgrave',
      maidenName: 'Musgrave',
      dates: '1781 – 1865',
      birthYear: 1781,
      deathYear: 1865,
      deathPlace: 'Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Daughter of United Empire Loyalists Bartholomew Musgrave & Anne Sparling',
      summary: 'Born in 1781 to United Empire Loyalists Bartholomew Musgrave (1757–1837) and Anne Sparling (1760–1833), who fled Revolutionary New York for Cape Breton, Nova Scotia in the 1780s. Married Michael Kelly in 1800, mothered Isabella (Kelly) Lawley, and died in 1865.',
      tidbits: [
        {
          title: 'Proposed Kelly connection',
          text: 'Obtain the marriage of Michael Kelly and Elizabeth Musgrave, then look for Isabella’s baptism naming both parents.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Nova Scotia Historical Review & Archives (novascotia.ca)', url: 'https://novascotia.ca/' },
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' },
        { label: 'Musgrave & Kelly Lineage (simonhoyt.com)', url: 'https://www.simonhoyt.com/' }
      ]
    },
    {
      id: 'edward-dalton',
      nextLookups: [
        "Inspect the December 1819 Mansfield Woodhouse baptism of William Dalton for the parents, occupation and abode. Match those details to the couple’s marriage."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Edward Dalton',
      dates: 'fl. 1819',
      birthPlace: 'Nottinghamshire, England',
      branch: 'wormelle',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Nottinghamshire ancestor; father of millwright William Dalton (chr. 1819)',
      summary: 'Recorded alongside wife Amy Taupin in Nottinghamshire parish registers (via the Dalton Genealogical Society) as the parents of millwright William Dalton, born in Mansfield Woodhouse and christened December 19, 1819 at St. Mary’s, Nottingham.',
      tidbits: [],
      sources: [
        { label: 'Daltons in History Vol. 7 No. 12 (Dalton Genealogical Society, Dec. 2004)', url: 'https://www.daltongenealogicalsociety.org/' }
      ]
    },
    {
      id: 'amy-taupin',
      nextLookups: [
        "Inspect the December 1819 Mansfield Woodhouse baptism of William Dalton for the parents, occupation and abode. Match those details to the couple’s marriage."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Amy Taupin',
      maidenName: 'Taupin',
      dates: 'fl. 1819',
      birthPlace: 'Nottinghamshire, England',
      branch: 'wormelle',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Nottinghamshire mother of millwright William Dalton (chr. 1819)',
      summary: 'Married Edward Dalton in Nottinghamshire, England; documented in St. Mary’s, Nottingham parish records (Dalton Genealogical Society) as the mother of millwright William Dalton (christened December 19, 1819).',
      tidbits: [],
      sources: [
        { label: 'Daltons in History Vol. 7 No. 12 (Dalton Genealogical Society, Dec. 2004)', url: 'https://www.daltongenealogicalsociety.org/' }
      ]
    },

    // --- Gen 7 (Pink bonus: United Empire Loyalists Musgrave & Sparling) ---
    {
      id: 'bartholomew-musgrave',
      nextLookups: [
        "Inspect Cape Breton probate papers for the proposed Musgrave couple for a daughter Elizabeth or a named Kelly heir."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Bartholomew Musgrave',
      dates: '1757 – 1837',
      birthYear: 1757,
      deathYear: 1837,
      birthPlace: 'Penrith, England',
      deathPlace: 'Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 7,
      status: 'strong-lead',
      tagline: 'United Empire Loyalist from Penrith, England → Revolutionary NY → Cape Breton settler',
      summary: 'Born in 1757 in Penrith, Cumberland, England. Married Anne Sparling on September 27, 1778 in New York during the American Revolution; relocated as a United Empire Loyalist to Upper North Sydney, Cape Breton, Nova Scotia in the 1780s, where he died in 1837.',
      tidbits: [
        {
          title: 'United Empire Loyalist Founder on Sydney Harbour',
          text: 'Following the Revolutionary War evacuation from New York in the 1780s, Bartholomew and Anne settled at Upper North Sydney on Cape Breton Island — planting the Loyalist family root later linked to shipbuilder James Lawley and the Boston Wormelles.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Nova Scotia Historical Review & Archives (novascotia.ca)', url: 'https://novascotia.ca/' },
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' },
        { label: 'Musgrave Loyalist Genealogy (simonhoyt.com)', url: 'https://www.simonhoyt.com/' }
      ]
    },
    {
      id: 'anne-sparling',
      nextLookups: [
        "Inspect Cape Breton probate papers for the proposed Musgrave couple for a daughter Elizabeth or a named Kelly heir."
      ],
      chartNotes: 'No local image verifies this generation. Treat the dates and family links as research leads pending a civil, parish or probate record.',
      name: 'Anne Sparling',
      maidenName: 'Sparling',
      dates: '1760 – 1833',
      birthYear: 1760,
      deathYear: 1833,
      deathPlace: 'Cape Breton, Nova Scotia',
      branch: 'wormelle',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Married Loyalist Bartholomew Musgrave in 1778 NY; settled Cape Breton in the 1780s',
      summary: 'Born in 1760; married Bartholomew Musgrave in New York on September 27, 1778 during the American Revolution. Accompanied him as a United Empire Loyalist to Upper North Sydney, Cape Breton, Nova Scotia in the 1780s, mothered Elizabeth (Musgrave) Kelly (1781–1865), and died in 1833.',
      tidbits: [],
      sources: [
        { label: 'Nova Scotia Historical Review & Archives (novascotia.ca)', url: 'https://novascotia.ca/' },
        { label: 'Cape Breton Genealogy & Historical Association', url: 'https://www.capebretongenealogy.com/' },
        { label: 'Musgrave & Sparling Lineage (simonhoyt.com)', url: 'https://www.simonhoyt.com/' }
      ]
    }
  ]);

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
    { from: 'walter-dalton', to: 'emma-bradbury', type: 'spouse' },
    { from: 'walter-dalton', to: 'edith-dalton', type: 'parent' },
    { from: 'emma-bradbury', to: 'edith-dalton', type: 'parent' },

    // Gen 3 Pink -> Gen 2 (Frederick Phillips & Ethel Pratt -> Beatrice Phillips)
    { from: 'frederick-phillips', to: 'ethel-pratt', type: 'spouse', label: 'm. July 18, 1914' },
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
    { from: 'william-nacios-sr', to: 'mary-domislawska', type: 'spouse' },
    { from: 'william-nacios-sr', to: 'william-nacios-jr', type: 'parent' },
    { from: 'mary-domislawska', to: 'william-nacios-jr', type: 'parent' },

    // Gen 3 Green -> Gen 2 (Michael Sakosky & Theresa Pendel -> Julia Sakosky & Mary Visotski)
    { from: 'michael-sakosky', to: 'theresa-pendel', type: 'spouse', label: 'm. c. 1901' },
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
    { from: 'william-dalton', to: 'mary-ann-noble', type: 'spouse' },
    { from: 'william-dalton', to: 'walter-dalton', type: 'parent' },
    { from: 'mary-ann-noble', to: 'walter-dalton', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (William Bradbury & Emma Beasley -> Emma Bradbury)
    { from: 'william-bradbury', to: 'emma-beasley', type: 'spouse' },
    { from: 'william-bradbury', to: 'emma-bradbury', type: 'parent' },
    { from: 'emma-beasley', to: 'emma-bradbury', type: 'parent' },

    // Gen 5 Pink -> Gen 4 (Allen Pratt & Oriann Lawrence -> George William Pratt)
    { from: 'allen-pratt', to: 'oriann-lawrence', type: 'spouse', label: 'm. Feb. 25, 1843' },
    { from: 'allen-pratt', to: 'george-pratt', type: 'parent' },
    { from: 'oriann-lawrence', to: 'george-pratt', type: 'parent' },

    // Gen 6 Pink -> Gen 5 (Michael Kelly & Elizabeth Musgrave -> Isabella Kelly)
    { from: 'michael-kelly', to: 'elizabeth-musgrave', type: 'spouse', label: 'm. 1800' },
    { from: 'michael-kelly', to: 'isabella-kelly', type: 'parent' },
    { from: 'elizabeth-musgrave', to: 'isabella-kelly', type: 'parent' },

    // Gen 6 Pink -> Gen 5 (Edward Dalton & Amy Taupin -> William Dalton)
    { from: 'edward-dalton', to: 'amy-taupin', type: 'spouse' },
    { from: 'edward-dalton', to: 'william-dalton', type: 'parent' },
    { from: 'amy-taupin', to: 'william-dalton', type: 'parent' },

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
      year: '1778',
      sortYear: 1778,
      title: 'Proposed Musgrave–Sparling marriage',
      text: 'Verify the reported September 27, 1778 marriage in a New York register and compare the couple with Cape Breton land petitions.',
      branch: 'wormelle',
      personIds: ['bartholomew-musgrave', 'anne-sparling', 'elizabeth-musgrave']
    },
    {
      id: 'tl-allen-pratt-1814',
      year: '1814',
      sortYear: 1814,
      title: 'Reported birth of Allen Pratt',
      text: 'The proposed September 1814 birth and earlier generations need separate Massachusetts vital and probate evidence.',
      branch: 'wormelle',
      personIds: ['allen-pratt', 'oriann-lawrence', 'george-pratt']
    },
    {
      id: 'tl-lawley-shipbuilding-1842',
      year: '1842–43',
      sortYear: 1842,
      title: 'Lawley shipbuilding leads in North Sydney',
      text: 'Check Sydney shipping registers for the Isabella and Alert in 1842 and 1843. The proposed connection to James Lawley needs the original builder entries.',
      branch: 'wormelle',
      personIds: ['james-lawley', 'isabella-kelly', 'elizabeth-lawley']
    },
    {
      id: 'tl-wormell-marriage-1867',
      year: '1867',
      sortYear: 1867,
      title: 'Reported Boston marriage of Wormell and Lawley',
      text: 'Check the return for August 22, 1867. Frederick’s 1904 marriage record names his parents, but Elizabeth’s birth year remains disputed.',
      branch: 'wormelle',
      personIds: ['william-wormell', 'elizabeth-lawley']
    },
    {
      id: 'tl-dalton-emigration-1885',
      year: '1882–84',
      sortYear: 1882,
      title: 'Immigration years reported by the Daltons',
      text: 'In 1900 Walter reported 1882, while Emma and Edith appear with 1884. Neither a shared sailing nor a particular ship is established.',
      branch: 'wormelle',
      personIds: ['walter-dalton', 'emma-bradbury', 'edith-dalton']
    },
    {
      id: 'tl-pendel-immigration-1900',
      year: 'c. 1900',
      sortYear: 1900,
      title: 'Pendel and Sakosky in Pennsylvania',
      text: 'Search Lackawanna County marriage returns around 1901 for Theresa Pendel and Michael Sakosky. Their immigration dates and places of origin remain open.',
      branch: 'nacios',
      personIds: ['theresa-pendel', 'michael-sakosky']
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
      year: '1911',
      sortYear: 1911,
      title: 'Reported founding of F.C. Phillips',
      text: 'Check the 1911 Massachusetts corporate and Stoughton business registers for Fred Phillips and the reported founding date.',
      branch: 'wormelle',
      personIds: ['frederick-phillips']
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

  // =========================================================================
  // 4. SAMUEL LANG'S ANCESTRYDNA DATA (Exact percentages summing to 100%)
  // =========================================================================
  D.dna = {
    subjectId: 'samuel-lang',
    totalCheck: 100,
    groups: [
      {
        name: 'Western Europe',
        pct: 45,
        regions: [
          {
            id: 'dna-bavaria-austria',
            name: 'Bavaria & Western Austria',
            pct: 15,
            note: 'Josephine’s death return names Austria. Her precise origin and the proposed 1889 passenger match are unresolved.',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'muriel-fischer',
              'mathias-fischer', 'mathias-fischer-sr', 'ella-haas',
              'genevieve-koenig', 'frederick-koenig',
              'beth-moag', 'joan-swanson-moag',
              'josephine-plattner', 'henry-plattner', 'josephine-dorigalie',
              'phillip-plattner-ii', 'amalia-schlussel-plattner'
            ]
          },
          {
            id: 'dna-nw-germany',
            name: 'Northwestern Germany',
            pct: 15,
            note: 'The 1826 register names Bierfeld for Anna Maria Simon. The Plattner and other German places require individual parish evidence.',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
              'charles-conrad-lang', 'j-carl-lang', 'caroline-muhly-lang', 'eberhard-muhly',
              'johanna-carolina-klotz', 'johann-christoph-muhly', 'anna-catharina-stroh',
              'johann-anton-muhly', 'anna-sabine-pickhardt',
              'elizabeth-kratz', 'genevieve-koenig', 'frederick-koenig', 'genevieve-koenig-sr',
              'mara-donovan', 'muriel-fischer', 'mathias-fischer', 'mathias-fischer-sr', 'ella-haas',
              'beth-moag', 'john-a-moag-sr', 'marie-weber', 'joseph-weber', 'ida-bies',
              'matthew-weber', 'anna-maria-simon', 'jacob-simon-bierfeld', 'gertrudis-reisdorf',
              'henry-plattner', 'phillip-plattner-ii', 'amalia-schlussel-plattner'
            ]
          },
          {
            id: 'dna-belgium',
            name: 'Belgium',
            pct: 5,
            note: 'Bierfeld is documented. Geographic proximity cannot identify a Belgian ancestor.',
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'marie-weber', 'ida-bies', 'joseph-weber',
              'matthew-weber', 'anna-maria-simon'
            ]
          },
          {
            id: 'dna-ne-germany',
            name: 'Northeastern Germany',
            pct: 4,
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
              'charles-conrad-lang', 'elizabeth-kratz', 'beth-moag', 'john-a-moag-sr',
              'marie-weber', 'joseph-weber'
            ]
          },
          {
            id: 'dna-france',
            name: 'France',
            pct: 2,
            note: 'The 1920 census gives Germany for Ida’s parents. A regional estimate does not identify their home parish.',
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'marie-weber', 'ida-bies', 'joseph-weber',
              'matthew-weber', 'anna-maria-simon'
            ]
          },
          {
            id: 'dna-switzerland',
            name: 'Switzerland',
            pct: 2,
            note: 'The available Plattner records do not identify a Swiss birthplace.',
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'josephine-plattner',
              'henry-plattner', 'josephine-dorigalie'
            ]
          },
          {
            id: 'dna-netherlands',
            name: 'The Netherlands',
            pct: 2,
            note: 'The regional estimate does not identify a specific ancestor.',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
              'charles-conrad-lang', 'caroline-muhly-lang', 'johanna-carolina-klotz',
              'beth-moag', 'john-a-moag-sr', 'marie-weber', 'joseph-weber', 'ida-bies',
              'matthew-weber', 'anna-maria-simon'
            ]
          }
        ]
      },
      {
        name: 'Celtic & Gaelic',
        pct: 23,
        regions: [
          {
            id: 'dna-munster',
            name: 'Munster, Ireland',
            pct: 6,
            note: 'The Donovan and Clancy branches include Irish ancestry. Look for parish records before assigning a particular county.',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
              'frank-donovan-1884', 'lotti-odonnell', 'robert-odonnell',
              'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'mary-clancy',
              'john-clancy', 'ann-mcfarlane-clancy', 'thomas-clancy', 'ann-dolan-clancy',
              'john-mcfarlane', 'mary-mchugh-mcfarlane'
            ]
          },
          {
            id: 'dna-wales',
            name: 'Southern Wales',
            pct: 5,
            note: 'Isobelle’s death certificate reports Wales for both parents. The 1871 Benjamin Jones household reports England. No specific Welsh parish is established.',
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'stewart-moag-1871',
              'isobelle-jones-moag', 'benjamin-jones-wales', 'phoebe-phillips-wales'
            ]
          },
          {
            id: 'dna-ulster',
            name: 'Ulster, Ireland',
            pct: 5,
            note: 'Stewart’s death certificate gives County Armagh for Andrew. The link between the Newry register and the Ontario household remains a hypothesis.',
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'john-andrew-moag',
              'stewart-moag-1871', 'andrew-moag', 'stuart-moag-ireland', 'margaret-smith-moag',
            ]
          },
          {
            id: 'dna-leinster',
            name: 'Leinster, Ireland',
            pct: 3,
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
              'frank-donovan-1884', 'lotti-odonnell', 'robert-odonnell',
              'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'mary-clancy',
              'john-clancy', 'ann-mcfarlane-clancy'
            ]
          },
          {
            id: 'dna-scotland',
            name: 'Scotland (Lowlands 3% · NE Scotland 1%)',
            pct: 4,
            personIds: [
              'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'john-andrew-moag',
              'stewart-moag-1871', 'andrew-moag', 'stuart-moag-ireland', 'margaret-smith-moag',
            ]
          }
        ]
      },
      {
        name: 'Nordic',
        pct: 17,
        regions: [
          {
            id: 'dna-norway',
            name: 'Norway',
            pct: 15,
            note: 'Multiple schedules report Norway. Herbert’s registration places his birth in Bode, Iowa. Neither source supplies a Norwegian farm.',
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'vernon-swanson',
              'herbert-leo-swanson', 'clara-m-swanson',
              'carrie-norway'
            ]
          },
          {
            id: 'dna-denmark',
            name: 'Denmark',
            pct: 2,
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'vernon-swanson',
              'herbert-leo-swanson', 'clara-m-swanson',
              'carrie-norway'
            ]
          }
        ]
      },
      {
        name: 'Italy',
        pct: 6,
        regions: [
          {
            id: 'dna-n-italy',
            name: 'Northern Italy (NE Italy 3% · NW Italy 3%)',
            pct: 6,
            personIds: [
              'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'josephine-plattner',
              'josephine-dorigalie', 'henry-plattner'
            ]
          }
        ]
      },
      {
        name: 'England',
        pct: 5,
        regions: [
          {
            id: 'dna-england',
            name: 'England (SE England 4% · N. England 1%)',
            pct: 5,
            note: 'The Jones records conflict about England and Wales. An ethnicity estimate alone cannot resolve the question.',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
              'lotti-odonnell', 'sarah-mayfield', 'mathias-fischer', 'louise-draeger',
              'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'stewart-moag-1871',
              'isobelle-jones-moag', 'benjamin-jones-wales', 'phoebe-phillips-wales'
            ]
          }
        ]
      },
      {
        name: 'Central & Eastern Europe',
        pct: 4,
        regions: [
          {
            id: 'dna-central-east',
            name: 'W. Carpathian Basin 2% · W. Czechia 2%',
            pct: 4,
            note: 'The death certificates report Austria for Josephine and New York City for Mathias J. Fischer. Regional estimates cannot identify a particular ancestor or parish.',
            personIds: [
              'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'muriel-fischer',
              'mathias-fischer', 'mathias-fischer-sr', 'ella-haas', 'beth-moag', 'joan-swanson-moag',
              'josephine-plattner', 'josephine-dorigalie'
            ]
          }
        ]
      }
    ],
    journeys: [
      {
        id: 'journey-hesse',
        title: 'Baden-Württemberg & Hesse',
        subregions: [
          'Southern Rhineland-Palatinate, Hesse & Western Thuringia'
        ],
        branchOwner: 'Paternal · Muhly, Lang & Koenig (Baltimore Lutheran)',
        summary: 'German records and American census returns give leads for the Muhly, Lang and Koenig branches. Verify towns against baptisms and marriages before using them to identify an ancestor.',
        personIds: [
          'samuel-lang', 'michael-allen-lang', 'robert-a-lang', 'charles-g-lang',
          'charles-conrad-lang', 'j-carl-lang', 'caroline-muhly-lang', 'eberhard-muhly',
          'johann-christoph-muhly', 'anna-catharina-stroh', 'johann-anton-muhly',
          'anna-sabine-pickhardt', 'elizabeth-kratz', 'genevieve-koenig', 'frederick-koenig',
          'henry-plattner', 'phillip-plattner-ii', 'amalia-schlussel-plattner'
        ]
      },
      {
        id: 'journey-munster',
        title: 'Munster, Ireland',
        subregions: [
          'North Kerry & North Cork'
        ],
        branchOwner: 'Paternal Donovan & Maternal Mary Ann Clancy',
        summary: 'The 1867 Clancy and McFarlane return gives Ireland for both spouses. It does not name a county. A regional estimate cannot establish a Munster parish.',
        personIds: [
          'samuel-lang', 'michael-allen-lang', 'mara-donovan', 'frank-robert-donovan',
          'frank-donovan-1884', 'lotti-odonnell', 'robert-odonnell', 'sarah-mayfield',
          'beth-moag', 'john-a-moag-sr', 'john-andrew-moag', 'mary-clancy',
          'john-clancy', 'ann-mcfarlane-clancy', 'thomas-clancy', 'ann-dolan-clancy',
          'john-mcfarlane', 'mary-mchugh-mcfarlane'
        ]
      },
      {
        id: 'journey-norway',
        title: 'Southern & Southwestern Norway',
        subregions: [
          'Telemark & Aust-Agder',
          'Bygland & Valle (Setesdal)',
          'Vest-Agder & Aust-Agder'
        ],
        branchOwner: 'Maternal · Swanson / Svenson',
        summary: 'Bygland and Valle are search areas. The Chicago schedules and the Iowa birthplace on Herbert’s draft registration do not establish a particular parish or farm.',
        personIds: [
          'samuel-lang', 'beth-moag', 'joan-swanson-moag', 'vernon-swanson',
          'herbert-leo-swanson', 'clara-m-swanson',
          'carrie-norway'
        ]
      },
      {
        id: 'journey-saarland',
        title: 'The Rhineland → Saarland',
        subregions: [
          'Saarland State, Germany',
          'Trier to Saarlouis, Germany',
          'Gusenburg to Hemmersdorf, Germany'
        ],
        branchOwner: 'Maternal · Anna Maria Simon, Matthew Weber and Ida Bies',
        summary: 'Bierfeld is documented in Anna Maria Simon’s 1826 civil birth entry. Trier for Matthew Weber and Alsace-Lorraine for Mary Bies still require records.',
        personIds: [
          'samuel-lang', 'beth-moag', 'john-a-moag-sr', 'marie-weber', 'ida-bies', 'joseph-weber',
          'matthew-weber', 'anna-maria-simon', 'jacob-simon-bierfeld', 'gertrudis-reisdorf',
        ]
      }
    ]
  };

  // =========================================================================
  // 5. VIEW PRESETS (5 clean presets using exact canonical IDs)
  // =========================================================================
  D.presets = [
    {
      id: 'core',
      label: 'Core Tree (Samuel Lang)',
      description: 'Clean 4-generation starting view (Samuel, Caroline, siblings, parents, 4 grandparents & 8 great-grandparents) — click +N on any card to expand deeper.',
      focusId: 'samuel-lang',
      visibleIds: [
        'brooke-lang', 'cara-lang', 'meaghy-lang', 'michael-lang-jr', 'samuel-lang', 'caroline-bryant',
        'michael-allen-lang', 'beth-moag',
        'robert-a-lang', 'mara-donovan', 'john-a-moag-sr', 'joan-swanson-moag',
        'charles-g-lang', 'genevieve-koenig', 'frank-robert-donovan', 'muriel-fischer',
        'john-andrew-moag', 'marie-weber', 'vernon-swanson', 'josephine-plattner'
      ]
    },
    {
      id: 'paternal',
      label: 'Paternal Deep (Lang · Muhly · Donovan · Fischer)',
      description: 'Lang, Koenig, Donovan, Fischer and Muhly families, including provisional connections in Germany.',
      focusId: 'michael-allen-lang',
      visibleIds: [
        'brooke-lang', 'cara-lang', 'meaghy-lang', 'michael-lang-jr', 'samuel-lang',
        'michael-allen-lang', 'kathryn-asam', 'beth-moag',
        'robert-a-lang', 'mara-donovan', 'lou-dudrow',
        'charles-e-lang', 'charlotte-lang-downey', 'elizabeth-mary-lang',
        'robert-donovan-1928', 'muriel-donovan-1929',
        'charles-g-lang', 'genevieve-koenig', 'frank-robert-donovan',
        'gwendolyn-joan-orner', 'muriel-fischer', 'don-richard-dayhoff',
        'charles-conrad-lang', 'elizabeth-kratz', 'frederick-koenig', 'genevieve-koenig-sr',
        'george-koenig-wurttemberg', 'margaret-koenig-bavaria',
        'frank-donovan-1884', 'lotti-odonnell',
        'mathias-fischer', 'ella-haas',
        'robert-odonnell', 'sarah-mayfield', 'mathias-fischer-sr', 'louise-draeger',
        'j-carl-lang', 'caroline-muhly-lang', 'christian-muhly', 'sonny-muhly',
        'eberhard-muhly', 'johanna-carolina-klotz', 'louisa-eitel',
        'johann-christoph-muhly', 'anna-catharina-stroh',
        'johann-anton-muhly', 'anna-sabine-pickhardt'
      ]
    },
    {
      id: 'maternal',
      label: 'Maternal Deep (Moag · Weber · Swanson · Plattner)',
      description: 'Moag, Weber, Swanson and Plattner households, the Bierfeld register and candidate European connections.',
      focusId: 'beth-moag',
      visibleIds: [
        'brooke-lang', 'cara-lang', 'meaghy-lang', 'michael-lang-jr', 'samuel-lang',
        'beth-moag', 'michael-allen-lang',
        'john-a-moag-jr', 'jennifer-moag-black', 'tony-moag', 'gavin-moag', 'brendan-moag',
        'john-a-moag-sr', 'joan-swanson-moag', 'prof-joseph-stewart-moag', 'james-moag',
        'john-andrew-moag', 'beatrice-flemming', 'edwin-stewart-moag', 'marie-weber',
        'vernon-swanson', 'herbert-leo-swanson', 'clara-m-swanson', 'josephine-plattner', 'martin-robert-plattner', 'henry-john-plattner',
        'stewart-moag-1871', 'mary-clancy', 'joseph-weber', 'ida-bies',
        'svenson-norway', 'carrie-norway', 'henry-plattner', 'josephine-dorigalie', 'elder-martin-plattner',
        'andrew-moag', 'isobelle-jones-moag', 'john-clancy', 'ann-mcfarlane-clancy',
        'matthew-weber', 'anna-maria-simon', 'peter-bies', 'mary-sturzel-bies',
        'phillip-plattner-ii', 'amalia-schlussel-plattner',
        'stuart-moag-ireland', 'margaret-smith-moag', 'benjamin-jones-wales', 'phoebe-phillips-wales',
        'thomas-clancy', 'ann-dolan-clancy', 'john-mcfarlane', 'mary-mchugh-mcfarlane',
        'jacob-simon-bierfeld', 'gertrudis-reisdorf',
        'stewart-moag-1823',
        'stewart-moag-1783', 'john-moag-ballycrune',
        'john-moag-1747', 'mary-petticrew',
        'john-moak-carr'
      ]
    },
    {
      id: 'nacios',
      label: 'Meaghy & James Nacios Tree',
      description: 'Nacios, Wormelle, Dalton, Lawley, Pratt and Pendel families with proposed earlier connections in Europe and Cape Breton.',
      focusId: 'meaghy-lang',
      visibleIds: [
        'ceres-nacios', 'odin-nacios', 'nova-nacios',
        'brooke-lang', 'cara-lang', 'michael-lang-jr', 'samuel-lang', 'meaghy-lang', 'james-nacios',
        'michael-allen-lang', 'beth-moag', 'edward-nacios', 'gail-wormelle',
        'frederick-wormelle-jr', 'beatrice-phillips', 'william-nacios-jr', 'julia-sakosky', 'mary-visotski',
        'frederick-wormelle-sr', 'edith-dalton', 'frederick-phillips', 'ethel-pratt',
        'william-nacios-sr', 'mary-domislawska', 'michael-sakosky', 'theresa-pendel',
        'william-wormell', 'elizabeth-lawley', 'walter-dalton', 'emma-bradbury',
        'moses-phillips', 'viola-hall', 'george-pratt', 'carrie-pierce',
        'john-joseph-pendel-sr', 'mary-fletcher',
        'charles-wormell', 'anna-wormell', 'james-lawley', 'isabella-kelly',
        'william-dalton', 'mary-ann-noble', 'william-bradbury', 'emma-beasley',
        'allen-pratt', 'oriann-lawrence', 'michael-kelly', 'elizabeth-musgrave',
        'edward-dalton', 'amy-taupin', 'bartholomew-musgrave', 'anne-sparling'
      ]
    },
    {
      id: 'bryant-core',
      label: 'Caroline Core (Bryant · Herring · Powell · Morris)',
      description: 'Clean 4-generation starting tree for Caroline "Carter" Bryant (with Samuel Lang, brothers Rustin & Freddy, parents Ric & Margaret, 4 grandparents & great-grandparents) — click +N on any card to unfold colonial & historic branches.',
      focusId: 'caroline-bryant',
      visibleIds: [
        'samuel-lang', 'caroline-bryant', 'rustin-bryant', 'jack-bryant',
        'ric-bryant', 'margaret-powell-bryant',
        'fred-bryant-iii', 'mary-herring-bryant', 'philip-noble-powell', 'margie-morris-powell',
        'fred-bryant-jr', 'martha-wooten-bryant', 'odie-boone-herring', 'mary-pride-harris-herring',
        'noble-cilley-powell', 'mary-wilkins-rustin', 'owen-morris-sr', 'priscilla-spalding-morris'
      ]
    },
    {
      id: 'bryant-deep',
      label: 'Bryant & Powell Deep (to 1630s CT & NYC Founders)',
      description: 'Bryant, Herring, Powell and Morris families, with military records, original civil returns and proposed colonial connections.',
      focusId: 'caroline-bryant',
      visibleIds: [
        'samuel-lang', 'caroline-bryant', 'rustin-bryant', 'jack-bryant',
        'ric-bryant', 'margaret-powell-bryant', 'missy-powell-adams', 'noby-powell', 'molly-powell-finney',
        'fred-bryant-iii', 'mary-herring-bryant', 'abbie-herring-rose', 'alan-m-rose', 'bud-herring', 'barbara-herring-thompson',
        'philip-noble-powell', 'thomas-hooker-powell', 'margie-morris-powell', 'owen-morris-jr', 'kathy-morris-loomis', 'bob-loomis',
        'fred-bryant-jr', 'martha-wooten-bryant', 'ralph-sherwood-bryant', 'malcolm-m-bryant',
        'odie-boone-herring', 'mary-pride-harris-herring', 'janie-herring-fisher', 'isoline-herring-griffin',
        'noble-cilley-powell', 'mary-wilkins-rustin', 'jennette-how-rustin', 'owen-morris-sr', 'priscilla-spalding-morris',
        'frederick-morse-bryant-i', 'lillie-stokes-mcmillan',
        'adrian-herring', 'rosa-myrtle-herring',
        'benjamin-shelley-powell', 'mary-whitman-powell',
        'frederick-rustin', 'grace-frances-how', 'henry-b-rustin',
        'thomas-owen-morris-jr', 'addie-glenn-morris', 'basil-d-spalding', 'margaret-cannon-spalding',
        'ferdinand-davis-bryant', 'mary-glenn-morse', 'sidney-e-mcmillan', 'adelaide-sherwood-mcmillan',
        'owen-lafayette-herring', 'sarah-caroline-boykin',
        'joseph-boon-herring', 'emily-jane-underwood', 'rufus-king-herring-i', 'troy-isaiah-herring', 'rufus-geddie-herring',
        'seymour-h-powell', 'josephine-judson-rice', 'james-kast-whitman-sr', 'mary-brown-mccall',
        'charles-bradley-rustin', 'mary-elizabeth-wilkins', 'george-calvin-how', 'frances-hooker-seeley',
        'thomas-owen-morris-sr', 'mary-ann-morris',
        'stephen-d-bryant', 'martha-price',
        'joseph-herring', 'elizabeth-ann-mcphail', 'jacob-underwood', 'mary-jane-parker',
        'seymour-powell-jr', 'martha-ursula-cowling', 'rev-william-rice', 'charlotte-huddleston-rice', 'daniel-whitman', 'sarah-kast',
        'james-rustin', 'sarah-louise-dickerman', 'raymond-hoyt-seeley', 'catharine-lucina-cowles',
        'william-h-bryant', 'rebecca-miller',
        'jonathan-bruce-herring-i', 'bathsheba-sessions', 'duncan-campbell-mcphail', 'pheroba-warren', 'josiah-underwood', 'sabra-royal',
        'seymour-powell-sr', 'zachariah-whitman-ii', 'elizabeth-gates', 'philip-godfrid-kast', 'sarah-mchard',
        'simeon-dickerman', 'timothy-cowles', 'catherine-deming',
        'jesse-bryant', 'mourning-nancy-smith',
        'richard-herring', 'sarah-meredith-andrews', 'isaiah-warren-i', 'thomas-underwood', 'sarah-sally-thornton',
        'deacon-john-whitman-1688', 'margaret-clark', 'isaac-dickerman', 'sybil-sperry', 'isaac-cowles', 'lucina-hooker',
        'john-herring-jr', 'rebecca-loftin', 'thomas-thornton-ii',
        'zachariah-whitman-1644', 'sarah-alcock', 'roger-hooker', 'anna-kellogg',
        'deacon-john-whitman-1602', 'hon-john-hooker', 'abigail-stanley',
        'rev-samuel-hooker', 'mary-willett',
        'rev-thomas-hooker', 'capt-thomas-willett', 'mary-browne'
      ]
    },
    {
      id: 'all',
      label: 'Full Family Atlas',
      description: 'Every verified ancestor, sibling, candidate bridge, and extended family branch across all generations.',
      focusId: 'samuel-lang',
      visibleIds: 'ALL'
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
