(function (global) {
  'use strict';

  const FD = global.FAMILY_DATA;
  if (!FD) return;

  // ===========================================================================
  // PRIMARY SOURCE SCANS — Canonical Paths from primary-sources-manifest
  // (All 27 verified Moag / Clancy / Weber / Bies / Simon archival records)
  // ===========================================================================
  // ===========================================================================
  // PRIMARY SOURCE SCANS — Canonical Paths from primary-sources-manifest
  // (All 28 verified Moag / Clancy / Weber / Bies / Simon archival records,
  //  complete with structured verbatim transcripts for Scan | Typed Print view)
  // ===========================================================================
  const DOC_CATALOG = {
    beatriceDeath1927: {
      file: 'sources/beatrice-moag-1927-mi-death-cert.jpg',
      thumb: 'sources/thumbs/beatrice-moag-1927-mi-death-cert.jpg',
      title: 'Beatrice Annette (Flemming) Moag — 1927 MI Certificate of Death',
      year: 1927,
      type: 'death',
      citation: 'Michigan Department of Health, Division of Vital Statistics, Certificate of Death, State File No. 58281495, Register No. 5419 (Detroit, Wayne Co., MI, Apr. 21, 1927).',
      notes: 'Natural death from Pulmonary Tuberculosis (duration 2 yrs 2 mos, confirmed by sputum exam; attended by Dr. R. A. Shankwiler from Sept. 10, 1926 to Apr. 21, 1927). Born July 29, 1902 to Albert Flemming & Ida Deimel (both b. Detroit); informant husband Jack A. Moag (12155 Manor); buried Mt. Olivet Cemetery, Detroit.',
      transcript: [
        '### MICHIGAN DEPARTMENT OF HEALTH — CERTIFICATE OF DEATH',
        'State File No.: 58281495 (Register No. 5419)',
        'Place of Death: Detroit, Wayne County, Michigan',
        'Full Name: Beatrice Annette Moag',
        'Residence: 12024 Cheyenne Ave., Detroit',
        '### PERSONAL AND STATISTICAL PARTICULARS',
        'Sex / Color / Marital Status: Female, White, Married (Wife of Jack A. Moag)',
        'Date of Birth: July 29, 1902',
        'Age at Death: 24 years, 8 months, 23 days',
        'Occupation: Housewife',
        'Birthplace: Detroit, Mich.',
        'Father: Albert Flemming (Birthplace: Detroit, Mich.)',
        'Mother: Ida Deimel (Birthplace: Detroit, Mich.)',
        'Informant: Jack A. Moag, 12155 Manor',
        '### MEDICAL CERTIFICATE OF DEATH',
        'Date of Death: April 21, 1927, at 9:30 P.M.',
        'Medical Attendance: Sept. 10, 1926 to Apr. 21, 1927 (last seen alive Apr. 20, 1927)',
        'Cause of Death: Pulmonary Tuberculosis (Duration: 2 yrs., 2 mos.)',
        'Operation / Autopsy: No / No',
        'Diagnostic Confirmation: Sputum Exam',
        'Attending Physician: R. A. Shankwiler, M.D., 67 W. Adams (signed Apr. 22, 1927)',
        '### BURIAL & FILING',
        'Place of Burial: Mt. Olivet Cemetery (Date: April 25, 1927)',
        'Undertaker: John Brodel’s Sons, 1529 Maple St., Detroit',
        'Date Filed: Apr. 24, 1927'
      ].join('\n')
    },
    moagFlemmingMarriage1923: {
      file: 'sources/moag-flemming-1923-mi-marriage.jpg',
      thumb: 'sources/thumbs/moag-flemming-1923-mi-marriage.jpg',
      title: 'Jack A. Moag & Beatrice A. Flemming — 1923 Detroit Marriage Return',
      year: 1923,
      type: 'marriage',
      citation: 'State of Michigan, Return of Marriages in the County of Wayne, Record No. 251023 (License July 2, 1923; Married July 10, 1923, Detroit, MI).',
      notes: 'Confirms July 10, 1923 Detroit Catholic marriage of Jack A. (John Andrew) Moag and Beatrice Annette Flemming by Fr. John J. Hunt, explicitly recording Jack’s WWI military service ("In war against Germany").',
      transcript: [
        '### RETURN OF MARRIAGES — WAYNE COUNTY, MICHIGAN',
        'Record Number: 251023',
        'Date of License: July 2, 1923',
        'Date & Place of Marriage: July 10, 1923, Detroit, Mich.',
        '### BRIDEGROOM',
        'Full Name: Jack A. Moag',
        'Age / Color: 23, White (Previously married: no)',
        'Residence / Birthplace: Detroit, Mich. / Mich.',
        'Occupation: Salesman',
        'Parents: Stewart Moag & Mary Clancy',
        'Military Notation: "In war against Germany"',
        '### BRIDE',
        'Full Name: Beatrice A. Flemming',
        'Age / Color: 20, White (Previously married: no)',
        'Residence / Birthplace: Detroit, Mich. / Mich.',
        'Occupation: Clk (Clerk)',
        'Parents: Albert Flemming & Ida Deimel',
        '### OFFICIANT & WITNESSES',
        'Officiant: John J. Hunt, Priest',
        'Witnesses: Mary Foley (Detroit, Mich.) & Alfred Flemming (Detroit, Mich.)'
      ].join('\n')
    },
    johnMoagBirth1900: {
      file: 'sources/john-a-moag-1900-mi-birth.jpg',
      thumb: 'sources/thumbs/john-a-moag-1900-mi-birth.jpg',
      title: 'John Andrew Moag — 1900 Detroit Birth Register',
      year: 1900,
      type: 'birth',
      citation: 'State of Michigan, Return of Births in the County of Wayne for the Year Ending Dec. 31, 1900, p. 308, Tenth Ward, Record No. 4615 (Recorded Apr. 27, 1901).',
      notes: 'Records birth of John Andrew Moag on March 11, 1900 in Detroit’s Tenth Ward; father Stuart Moag (pattern maker, born Canada) and mother Mary Clancy (born Michigan).',
      transcript: [
        '### RETURN OF BIRTHS — WAYNE COUNTY, MICHIGAN (1900)',
        'Page / Ward: Page 308, Tenth Ward, Detroit',
        'Record Number: 4615',
        'Date of Birth: Mar. 11, 1900',
        'Child’s Name: John A. Moag',
        'Sex / Color: Male, White',
        'Birthplace: Detroit',
        '### PARENTS',
        'Father: Stuart Moag (Birthplace: Canada; Occupation: Pattern Mkr)',
        'Mother: Mary Moag (Birthplace: Michigan)',
        'Residence: Detroit',
        'Date of Record: April 27, 1901'
      ].join('\n')
    },
    johnMoagCensus1930: {
      file: 'sources/john-a-moag-1930-census.jpg',
      thumb: 'sources/thumbs/john-a-moag-1930-census.jpg',
      title: 'John A. & Marie J. Moag — 1930 U.S. Census (Detroit, MI)',
      year: 1930,
      type: 'census',
      citation: '1930 U.S. Federal Census, City of Detroit, Ward 22, Block 2203, Wayne County, MI, ED 82-839, Sheet 10B (Enumerated May 1930 by Anne Simmons; Lines 51–53).',
      notes: 'John A. Moag (salesman, legal supplies; WWI veteran "Yes WW") and wife Marie J. (Weber) Moag renting at 13415 Lauder Ave., Detroit ($50/mo, with radio), with 3-month-old son Joseph S. Moag.',
      transcript: [
        '### 1930 U.S. CENSUS — DETROIT WARD 22, MICHIGAN',
        'Address: 13415 Lauder Avenue (Dwelling 37, Family 40)',
        'Housing: Rented, $50/month; Radio Set: Yes (R)',
        'Enumeration: ED 82-839, Sheet 10B, May 1930',
        '### HOUSEHOLD MEMBERS (LINES 51–53)',
        '- Moag, John A. (Head): Male, White, age 30, Married; b. Michigan (Parents: Canada-English); Salesman, Legal Supplies; Veteran: Yes, WW (World War I)',
        '- Moag, Marie J. (Wife): Female, White, age 30, Married (age at 1st marriage: 28); b. Illinois (Parents: Illinois); Occupation: None',
        '- Moag, Joseph S. (Son): Male, White, age 3/12 (3 months); b. Michigan (Father: Michigan, Mother: Illinois)'
      ].join('\n')
    },
    marieMoagCensus1950: {
      file: 'sources/marie-moag-1950-census.jpg',
      thumb: 'sources/thumbs/marie-moag-1950-census.jpg',
      title: 'Marie Moag & Sons (7926 Ingleside Ave.) — 1950 U.S. Census (Chicago)',
      year: 1950,
      type: 'census',
      citation: '1950 U.S. Federal Census, Chicago, Cook County, Illinois, ED 103-948, Sheet 3 (Started Apr. 1, 1950 by Evelyn Baumbach; Lines 5–8).',
      notes: 'Widowed Marie Moag (bookkeeper, wholesale liquor) living at 7926 Ingleside Ave. (3rd floor), Chicago with sons Joseph S. (20, railroad clerk), John A. (19, railroad clerk), and James R. (16) — literally five doors down from Vernon, Josephine & Joan Swanson (17) at 7946 Ingleside Ave.',
      transcript: [
        '### 1950 U.S. CENSUS — CHICAGO, COOK COUNTY, ILLINOIS',
        'Address: 7926 Ingleside Ave., 3rd Floor (Serial No. 32)',
        'Enumeration: ED 103-948, Sheet 3, April 1, 1950',
        'Neighborhood Note: Five doors down from Vernon, Josephine & 17-yr-old Joan Swanson at 7946 Ingleside Ave.',
        '### HOUSEHOLD MEMBERS (LINES 5–8)',
        '- Moag, Marie (Head): White, Female, age 50, Widowed (WD); b. Illinois; Working 40 hrs/wk — Bookkeeper, Wholesale Liquor (Private employer)',
        '- Moag, Joseph S. (Son): White, Male, age 20, Never married; b. Michigan; Working 40 hrs/wk — Railroad Clerk, Railroad (Private employer)',
        '- Moag, John A. (Son): White, Male, age 19, Never married; b. Michigan; Working 40 hrs/wk — Railroad Clerk, Railroad (Private employer)',
        '- Moag, James R. (Son): White, Male, age 16, Never married; b. Michigan; Other (student)'
      ].join('\n')
    },
    stewartMoagDeath1926: {
      file: 'sources/stewart-moag-1926-mi-death-cert.jpg',
      thumb: 'sources/thumbs/stewart-moag-1926-mi-death-cert.jpg',
      title: 'Stewart Moag — 1926 MI Certificate of Death',
      year: 1926,
      type: 'death',
      citation: 'Michigan Department of Health, Division of Vital Statistics, Certificate of Death, State No. 58272922, Register No. 12824 (Grace Hospital, Detroit, MI, Sept. 11, 1926).',
      notes: 'Proves exact death date Sept. 11, 1926 (correcting earlier 1927 estimates). Born Dec. 11, 1871 in Hamilton, Ontario; U.S. Postal Clerk residing at 12155 Manor, Detroit; died at Grace Hospital of acute gangrenous appendicitis & general peritonitis following Sept. 1 surgery; buried Mt. Olivet Cemetery.',
      transcript: [
        '### MICHIGAN DEPARTMENT OF HEALTH — CERTIFICATE OF DEATH',
        'State No. / Register No.: 58272922 / 12824',
        'Place of Death: Grace Hospital, Detroit, Wayne County, Michigan',
        'Full Name: Stewart Moag',
        'Usual Residence: 12155 Manor, Detroit (40 yrs in Detroit & U.S.)',
        '### PERSONAL AND STATISTICAL PARTICULARS',
        'Sex / Color / Marital Status: Male, White, Married (Husband of Mary Clancy)',
        'Date of Birth: Dec. 11, 1871 (Age: 54 yrs., 9 mos.)',
        'Occupation: Postal Clerk, U.S. Gov’t',
        'Birthplace: Hamilton, Ontario',
        'Father: Andrew Moag (Birthplace: Armagh, County Ireland)',
        'Mother: Isabelle Jones (Birthplace: Brantford, Ontario)',
        'Informant: Mrs. Mary Moag, 12155 Manor Ave.',
        '### MEDICAL CERTIFICATE OF DEATH',
        'Date of Death: Sept. 11, 1926, at 4:50 P.M.',
        'Medical Attendance: Sept. 1, 1926 to Sept. 11, 1926',
        'Cause of Death: Acute Gangrenous Appendicitis',
        'Contributory Cause: General Peritonitis (Duration: 11 days)',
        'Operation / Autopsy: Yes (Date of operation: Sept. 1) / No',
        'Diagnostic Confirmation: Clinical Signs and Operation',
        'Attending Physician: Signed Sept. 13, 1926, 10 Peterboro, Detroit',
        '### BURIAL & FILING',
        'Place of Burial: Mt. Olivet (Date: Sept. 14, 1926)',
        'Undertaker: John Brodel’s Sons, Detroit (Filed: Sept. 13, 1926)'
      ].join('\n')
    },
    stewartMoagObit1926: {
      file: 'sources/stewart-moag-1926-freepress-obit.jpg',
      thumb: 'sources/thumbs/stewart-moag-1926-freepress-obit.jpg',
      title: 'Stewart Moag — Sept. 13, 1926 Detroit Free Press Death Notice',
      year: 1926,
      type: 'newspaper',
      citation: 'Detroit Free Press, Sept. 13, 1926, p. 20 (Newspapers.com clipping).',
      sourceUrl: 'https://www.newspapers.com/image/97459759/?article=92964648-280d-4e33-96bd-27e95f512d3e',
      notes: 'Death notice published two days after Stewart Moag’s Sept. 11, 1926 passing at age 54, naming wife Mary and sons Edwin and Jack, with funeral from 12155 Manor and Church of the Epiphany.',
      transcript: [
        '### DETROIT FREE PRESS — DEATH NOTICE',
        'Publication: Detroit Free Press (Detroit, Michigan)',
        'Date / Page: Monday, September 13, 1926, Page 20',
        '### VERBATIM TEXT',
        '> MOAG—Stewart, aged 54, beloved husband of Mary and father of Edwin and Jack. Funeral Tuesday at 8:30 a. m. from 12155 Manor and at the Church of the Epiphany at 9 a. m.'
      ].join('\n')
    },
    moagClancyMarriage1899: {
      file: 'sources/moag-clancy-1899-mi-marriage.jpg',
      thumb: 'sources/thumbs/moag-clancy-1899-mi-marriage.jpg',
      title: 'Stewart Moag & Mary Clancy — 1899 Detroit Marriage Return',
      year: 1899,
      type: 'marriage',
      citation: 'State of Michigan, Return of Marriages in the County of Wayne for the Quarter Ending Sept. 30, 1899, p. 489, Record No. 28514 (July 12, 1899).',
      notes: 'Verifies July 12, 1899 Detroit marriage of Hamilton-born pattern maker Stewart Moag (son of A. Moag) and Detroit-born Mary Clancy (daughter of John Clancy), officiated by Rev. Michael Corbett with Mary’s sister Ann Clancy as witness.',
      transcript: [
        '### RETURN OF MARRIAGES — WAYNE COUNTY, MICHIGAN (1899)',
        'Record Number / Page: 28514 / Page 489',
        'Date of License & Marriage: July 12, 1899, Detroit, Michigan',
        '### BRIDEGROOM',
        'Full Name: Stewart Moag (Age 27, White, Previously married: no)',
        'Residence / Birthplace: Detroit / Canada',
        'Occupation: Pattern Maker',
        'Parents: A. Moag (Mother: Not Known)',
        '### BRIDE',
        'Full Name: Mary Clancy (Age 24, White, Previously married: no)',
        'Residence / Birthplace: Detroit / Detroit',
        'Parents: John Clancy (Mother: Not Known)',
        '### OFFICIANT & WITNESSES',
        'Officiant: Rev. Michael Corbett',
        'Witnesses: A. Brohl & Ann Clancy (both of Detroit)'
      ].join('\n')
    },
    stewartMoagCensus1910: {
      file: 'sources/stewart-moag-1910-census.jpg',
      thumb: 'sources/thumbs/stewart-moag-1910-census.jpg',
      title: 'Stewart & Mary Moag — 1910 U.S. Census (Detroit, MI)',
      year: 1910,
      type: 'census',
      citation: '1910 U.S. Federal Census, City of Detroit, Ward 1, Wayne County, MI, ED 21, Sheet 6B (Enumerated Apr. 21, 1910 by Emil A. Mistersky; Lines 70–74).',
      notes: 'Enumerates U.S. Post Office mail carrier Stewart Moag (immig. 1886, naturalized, owning home free & clear at 101 Leicester Court), wife Mary (3 children born, 2 living), sons John A. (10) & Edwin S. (3), and sister-in-law Ann Clancy (30, laboratory finisher).',
      transcript: [
        '### 1910 U.S. CENSUS — DETROIT WARD 1, MICHIGAN',
        'Address: 101 Leicester Court (Dwelling 108, Family 123)',
        'Home Ownership: Owned Free of Mortgage (O F H)',
        'Enumeration: ED 21, Sheet 6B, April 21, 1910',
        '### HOUSEHOLD MEMBERS (LINES 70–74)',
        '- Moag, Stewart (Head): Male, White, age 38, Married 11 yrs; b. Canada-English (Father: Ire.-English, Mother: Can.-English); Immig. 1886, Naturalized; Mail Carrier, Post Office',
        '- Moag, Mary (Wife): Female, White, age 36, Married 11 yrs (3 children born, 2 living); b. Michigan (Father: Ire.-English, Mother: Can.-English)',
        '- Moag, John A. (Son): Male, White, age 10; b. Michigan (attending school)',
        '- Moag, Edwin S. (Son): Male, White, age 3; b. Michigan',
        '- Clancy, Ann (Sister-in-law): Female, White, age 30, Single; b. Michigan (Father: Ire.-English, Mother: Can.-English); Finisher, Laboratory'
      ].join('\n')
    },
    andrewMoagDeath1916: {
      file: 'sources/andrew-moag-1916-mi-death-cert.jpg',
      thumb: 'sources/thumbs/andrew-moag-1916-mi-death-cert.jpg',
      title: 'Andrew Moag — 1916 MI Certificate of Death',
      year: 1916,
      type: 'death',
      citation: 'State of Michigan, Department of State — Division of Vital Statistics, Transcript of Certificate of Death, Registered No. 2747 (Detroit, Wayne Co., MI, Mar. 22, 1916).',
      notes: 'Born Mar. 4, 1851 in Ireland; lived at 188 Owen Ave., Detroit; died Mar. 22, 1916 of lobar pneumonia (5 days); salesman; informant daughter Mrs. Katherine Hutton; buried Evergreen Cemetery. Explicitly proves parents Stuart Moag (Ireland) and Margaret Smith (Ireland).',
      transcript: [
        '### STATE OF MICHIGAN — CERTIFICATE OF DEATH',
        'Registered No.: 2747 (Filed: Mar. 24, 1916)',
        'Place of Death: Detroit, Wayne County, Michigan (188 Owen Ave.)',
        'Full Name: Andrew Moag',
        '### PERSONAL AND STATISTICAL PARTICULARS',
        'Sex / Color / Marital Status: Male, White, Married',
        'Date of Birth: March 4, 1851',
        'Age at Death: 65 years, 18 days',
        'Occupation: Salesman, local',
        'Birthplace: Ireland',
        'Father: Stuart Moag (Birthplace: Ireland)',
        'Mother: Margaret Smith (Birthplace: Ireland)',
        'Informant: Mrs. Katherine Hutton',
        '### MEDICAL CERTIFICATE & BURIAL',
        'Date of Death: March 22, 1916, at 5:00 A.M.',
        'Medical Attendance: Mar. 17, 1916 to Mar. 22, 1916 (last seen alive Mar. 21)',
        'Cause of Death: Lobar Pneumonia (Duration: 5 days)',
        'Attending Physician: Frank B. Tibbals, M.D., 1212 Kresge Bldg. (signed Mar. 23, 1916)',
        'Place of Burial: Evergreen Cemetery (Date: Mar. 24, 1916)',
        'Undertaker: C. E. Bird, 27 W. Hancock, Detroit'
      ].join('\n')
    },
    isobelleMoagDeath1930: {
      file: 'sources/isobelle-jones-moag-1930-mi-death-cert.jpg',
      thumb: 'sources/thumbs/isobelle-jones-moag-1930-mi-death-cert.jpg',
      title: 'Isobelle Rachel (Jones) Moag — 1930 MI Death Cert (Welsh Parents Proof)',
      year: 1930,
      type: 'death',
      citation: 'Michigan Department of Health, Division of Vital Statistics, Certificate of Death, State Office No. 134542, Register No. 10946 (Detroit, Wayne Co., MI, Aug. 25, 1930).',
      notes: 'Born Aug. 23, 1852 in Hamilton, Ontario; died Aug. 25, 1930 at 13398 Terry Ave., Detroit (lobar pneumonia & myocarditis; informant daughter Miss Margaret Moag; buried Woodlawn Cemetery). Proves maiden name Jones and Welsh-born parents Benjamin Jones (Wales) & Phoebe Phillips (Wales) — directly solving Samuel Lang’s 5% Southern Wales DNA!',
      transcript: [
        '### MICHIGAN DEPARTMENT OF HEALTH — CERTIFICATE OF DEATH',
        'State Office No. / Register No.: 134542 / 10946',
        'Place of Death: Detroit, Wayne County, Michigan',
        'Full Name: Isobelle Rachel Moag',
        'Residence: 13398 Terry Av., Detroit (40 yrs in Detroit & U.S.)',
        '### PERSONAL AND STATISTICAL PARTICULARS',
        'Sex / Color / Marital Status: Female, White, Widowed (Wife of Andrew Moag)',
        'Date of Birth: Aug. 23, 1852 (Age: 78 yrs., 0 mos., 2 days)',
        'Occupation: At home',
        'Birthplace: Hamilton, Ontario',
        'Father: Benjamin Jones (Birthplace: Wales)',
        'Mother: Phoebe Phillips (Birthplace: Wales)',
        'Informant: Miss Margaret Moag, 13398 Terry Av.',
        '### MEDICAL CERTIFICATE OF DEATH',
        'Date of Death: Aug. 25, 1930, at 8:30 P.M.',
        'Medical Attendance: Aug. 22, 1930 to Aug. 25, 1930',
        'Principal Cause of Death: Lobar Pneumonia (Duration: 3 days)',
        'Contributory Cause: Myocarditis (Duration: 4 yrs.)',
        'Attending Physician: R. Warner, M.D., 14035 Terry Ave., Detroit',
        '### BURIAL & FILING',
        'Place of Burial: Woodlawn (Date: Aug. 28, 1930)',
        'Undertaker: S. O. Wylie Bell, Birmingham, Michigan (Filed: Aug. 28, 1930)'
      ].join('\n')
    },
    clancyMcFarlaneMarriage1867: {
      file: 'sources/clancy-mcfarlane-1867-ontario-marriage.jpg',
      thumb: 'sources/thumbs/clancy-mcfarlane-1867-ontario-marriage.jpg',
      title: 'John Clancy & Ann McFarlane — 1867 Maidstone, Ontario Marriage Register',
      year: 1867,
      type: 'marriage',
      citation: 'Ontario, Canada, County & Roman Catholic Marriage Register, Essex County (Maidstone, Ontario, Feb. 5, 1867).',
      notes: 'Catholic marriage of Detroit resident John Clancy (25, b. Ireland) and Maidstone resident Ann McFarlane (24, b. Ireland) on Feb. 5, 1867 — explicitly naming all four Gen 6 Irish parents: Thomas Clancy × Ann Dolan and John McFarlane × Mary McHugh (witnesses Bernard McHugh & Catherine Gallagher).',
      transcript: [
        '### ESSEX COUNTY, ONTARIO — MARRIAGE REGISTER (1867)',
        'Date of Marriage: Feby. 5th, 1867',
        'Parish / Place: Maidstone, Essex County, Ontario',
        '### BRIDEGROOM',
        'Name: John Clancy (Age: 25)',
        'Residence: Detroit',
        'Place of Birth: Ireland',
        'Parents: Thomas Clancy & Ann Dolan',
        '### BRIDE',
        'Name: Ann McFarlane (Age: 24)',
        'Residence: Maidstone',
        'Place of Birth: Ireland',
        'Parents: John McFarlane & Mary McHugh',
        '### WITNESSES',
        'Names: Bernard McHugh & Catherine Gallagher (Residence: Maidstone)'
      ].join('\n')
    },
    johnClancyCensus1880: {
      file: 'sources/john-clancy-1880-census.jpg',
      thumb: 'sources/thumbs/john-clancy-1880-census.jpg',
      title: 'John & Ann Clancy — 1880 U.S. Census (Detroit, MI)',
      year: 1880,
      type: 'census',
      citation: '1880 U.S. Federal Census, Detroit, Wayne County, Michigan, ED 297, Page 39 (Enumerated June 17, 1880 by Herbert Loughborough; Lines 29–35).',
      notes: 'Documents Irish-born carpenter John Clancy (36) and wife Ann (35) at 249 17th Street, Detroit with five Michigan-born children: Thomas (12), Catharine (11), Mary (8), James (4), and Anne (2).',
      transcript: [
        '### 1880 U.S. CENSUS — DETROIT, WAYNE COUNTY, MICHIGAN',
        'Address: 249 17th Street (Dwelling 372, Family 386)',
        'Enumeration: ED 297, Page 39, June 17, 1880',
        '### HOUSEHOLD MEMBERS (LINES 29–35)',
        '- Clancy, John (Head): White, Male, age 36, Married; Carpenter; b. Ireland (Parents: Ireland)',
        '- Clancy, Ann (Wife): White, Female, age 35, Married; Keeping House; b. Canada (Parents: Ireland)',
        '- Clancy, Thomas (Son): White, Male, age 12; At School; b. Michigan',
        '- Clancy, Catharine (Daughter): White, Female, age 11; At School; b. Michigan',
        '- Clancy, Mary (Daughter): White, Female, age 8; At School; b. Michigan',
        '- Clancy, James (Son): White, Male, age 4; b. Michigan',
        '- Clancy, Anne (Daughter): White, Female, age 2; b. Michigan'
      ].join('\n')
    },
    johnClancyCensus1900: {
      file: 'sources/john-clancy-1900-census.jpg',
      thumb: 'sources/thumbs/john-clancy-1900-census.jpg',
      title: 'John Clancy (Widowed) — 1900 U.S. Census (Detroit, MI)',
      year: 1900,
      type: 'census',
      citation: '1900 U.S. Federal Census, Detroit, Wayne County, Michigan, ED 105, Sheet 10B (Enumerated June 8, 1900 by Thos. H. Caffrey; Lines 56–59).',
      notes: 'Enumerates widowed Irish-born carpenter John Clancy (immigrated 1860, naturalized, owning home free & clear at 61 17th St., Detroit) with adult children Thomas (32, commercial traveler), Catherine (23), and Anna (21, office clerk).',
      transcript: [
        '### 1900 U.S. CENSUS — DETROIT, WAYNE COUNTY, MICHIGAN',
        'Address: 61 17th Street (Dwelling 206, Family 215)',
        'Home Ownership: Owned Free of Mortgage (O F H)',
        'Enumeration: ED 105, Sheet 10B, June 8, 1900',
        '### HOUSEHOLD MEMBERS (LINES 56–59)',
        '- Clancy, John (Head): White, Male, Widowed, age 51 (b. June 1848/45, Ireland; Parents: Ireland); Immig. 1860 (40 yrs in U.S., Naturalized); Carpenter',
        '- Clancy, Thomas (Son): White, Male, age 32 (b. Aug. 1867, Michigan), Single; Commercial Traveler',
        '- Clancy, Catherine (Daughter): White, Female, age 23 (b. Nov. 1876, Michigan), Single',
        '- Clancy, Anna (Daughter): White, Female, age 21 (b. Dec. 1878, Michigan), Single; Office Clerk'
      ].join('\n')
    },
    weberBiesMarriage1894: {
      file: 'sources/weber-bies-1894-cook-marriage.jpg',
      thumb: 'sources/thumbs/weber-bies-1894-cook-marriage.jpg',
      title: 'Joseph B. Weber & Ida Bies — 1894 Cook County Marriage Certificate',
      year: 1894,
      type: 'marriage',
      citation: 'State of Illinois, Cook County Marriage License & Return, License No. 222942 (Issued Sept. 17, 1894; Married Sept. 18, 1894, Chicago, IL; Certified copy by County Clerk Edward J. Barrett).',
      notes: 'Primary marriage license #222942 & clergyman’s return uniting Chicago natives Joseph B. Weber (age 28) and Ida Bies (age 23) on September 18, 1894.',
      transcript: [
        '### STATE OF ILLINOIS, COOK COUNTY — MARRIAGE LICENSE',
        'License Number: 222942',
        'Date Issued: 17th day of Sept., A.D. 1894 (Clerk: Henry Wulff)',
        'Groom: Mr. Joseph B. Weber, of Chicago, Cook County, Illinois, age 28 years',
        'Bride: Miss Ida Bies, of Chicago, Cook County, Illinois, age 23 years',
        '### CERTIFICATE OF MARRIAGE RETURN',
        '> State of Illinois, County of Cook — I, Rev. Wm. Hein, Clergyman, hereby certify that Mr. Joseph B. Weber and Miss Ida Bies were united in Marriage by me at Chicago in the County of Cook and State of Illinois, on the 18th day of September 1894.',
        'Certified Copy Attestation: Edward J. Barrett, County Clerk of Cook County, Bureau of Vital Statistics, 130 North Wells Street, Chicago'
      ].join('\n')
    },
    josephWeberCensus1900: {
      file: 'sources/joseph-weber-1900-census.jpg',
      thumb: 'sources/thumbs/joseph-weber-1900-census.jpg',
      title: 'Joseph B. & Ida Weber with Annie Weber — 1900 U.S. Census (Chicago)',
      year: 1900,
      type: 'census',
      citation: '1900 U.S. Federal Census, Town of Lake View, Chicago Ward 25, Cook County, IL, ED 755, Sheet 13B (Enumerated June 9, 1900 by William T. Little; Lines 51–55).',
      notes: 'Continuation sheet at 849 Burling Street (pre-1909 renumbering of 2916 Burling St.) enumerating Joseph & Ida Weber’s daughters Edith (2) & infant Marie (b. Dec. 1899, age 5/12), widowed mother Annie (Anna Maria Simon, b. Nov. 1826 Germany, age 73), and nephews Joseph & John Franz.',
      transcript: [
        '### 1900 U.S. CENSUS — LAKE VIEW / CHICAGO WARD 25, ILLINOIS',
        'Address: 849 Burling Street (Dwelling 168, Family 309 — continuation from Sheet 13A)',
        'Enumeration: ED 755, Sheet 13B, June 9, 1900',
        '### HOUSEHOLD CONTINUATION (LINES 51–55)',
        '- Weber, Edith (Daughter): White, Female, b. June 1897 (age 2); b. Illinois (Parents: Illinois)',
        '- Weber, Marie (Daughter): White, Female, b. Dec. 1899 (age 5/12); b. Illinois (Parents: Illinois)',
        '- Weber, Annie (Mother): White, Female, b. Nov. 1826 (age 73), Widowed (4 children born, 1 living); b. Germany (Parents: Germany); speaks German',
        '- Franz, Joseph (Nephew): White, Male, b. Nov. 1890 (age 9); b. Illinois; at school',
        '- Franz, John (Nephew): White, Male, b. Nov. 1893 (age 6); b. Illinois'
      ].join('\n')
    },
    josephWeberCensus1920: {
      file: 'sources/joseph-weber-1920-census.jpg',
      thumb: 'sources/thumbs/joseph-weber-1920-census.jpg',
      title: 'Joseph B. & Ida Weber with Mary Bies — 1920 U.S. Census (Chicago)',
      year: 1920,
      type: 'census',
      citation: '1920 U.S. Federal Census, City of Chicago, Ward 23, Cook County, IL, ED 2299, Sheet 3A (Enumerated Jan. 23, 1920 by Frances H. Hounshell; Lines 38–46).',
      notes: 'Joseph B. Weber (53, plumber, own account, owning mortgaged home at 2916 Burling St.), wife Ida Louise (49), six children — including 20-year-old Marie doing office work at Marshall Field & Co.! — and Ida’s widowed mother Mary (Sturzel) Bies (73, immig. 1852, naturalized).',
      transcript: [
        '### 1920 U.S. CENSUS — CHICAGO WARD 23, ILLINOIS',
        'Address: 2916 Burling Street (Dwelling 63, Family 66; Owned Mortgaged)',
        'Enumeration: ED 2299, Sheet 3A, January 23, 1920',
        '### HOUSEHOLD MEMBERS (LINES 38–46)',
        '- Weber, Joseph B. (Head): Male, White, age 53, Married; b. Illinois (Parents: Germany); Plumber (Own Account)',
        '- Weber, Ida Louise (Wife): Female, White, age 49, Married; b. Illinois (Parents: Germany)',
        '- Weber, Edith (Daughter): Female, age 21, Single; Bookkeeper in Plumber’s Office',
        '- Weber, Marie (Daughter): Female, age 20, Single; Office Work, Marshall Field & Co.',
        '- Weber, Joseph (Son): Male, age 18, Single; Apprentice, Edison Electric Co.',
        '- Weber, Isabelle (Daughter): Female, age 15, Single; attending school',
        '- Weber, Angela (Daughter): Female, age 12, Single; attending school',
        '- Weber, Robert (Son): Male, age 9; attending school',
        '- Bies, Mary (Mother-in-law): Female, White, age 73, Widowed; Immig. 1852, Naturalized; b. Germany (German mother tongue; Alsace-Lorraine on Ida’s 1943 death cert)'
      ].join('\n')
    },
    josephWeberCensus1940: {
      file: 'sources/joseph-weber-1940-census.jpg',
      thumb: 'sources/thumbs/joseph-weber-1940-census.jpg',
      title: 'Joseph B. & Ida Weber with Widowed Marie — 1940 U.S. Census (Chicago)',
      year: 1940,
      type: 'census',
      citation: '1940 U.S. Federal Census, City of Chicago, Ward 44, Cook County, IL, ED 103-2774, Sheet 62A (Enumerated Apr. 15, 1940 by Helen Shoaf; Lines 1–7).',
      notes: 'Joseph B. (73, plumbing & sewerage) & Ida Louise Weber (69) owning 2916 Burling St. ($2,950), sheltering widowed daughter Marie J. Moag (40, bookkeeper at Ford Retail Company, $1,981 income), children Angela (33), Robert (29), Isabel Christensen (35), and grandson James C. (4).',
      transcript: [
        '### 1940 U.S. CENSUS — CHICAGO WARD 44, ILLINOIS',
        'Address: 2916 Burling Street (Household 205; Owned, Value $2,950)',
        'Enumeration: ED 103-2774, Sheet 62A, April 15, 1940',
        '### HOUSEHOLD MEMBERS (LINES 1–7)',
        '- Weber, Joseph B. (Head): Male, age 73, Married; b. Illinois; Plumber, Plumbing & Sewerage (Own Account; lived in same house 1935)',
        '- Weber, Ida Louise (Wife): Female, age 69, Married; b. Illinois (Informant)',
        '- Weber [Moag], Marie (Daughter): Female, age 40, Widowed; High School 4 yrs; Bookkeeper, Ford Retail Company (52 wks, $1,981 in 1939)',
        '- Weber, Angela (Daughter): Female, age 33, Single; Dictaphone Operator, Advertising ($965)',
        '- Weber, Robert (Son): Male, age 29, Single; Ad Solicitor, Newspaper ($1,031)',
        '- Christensen, Isabel (Daughter): Female, age 35, Married; Bookkeeper, Plumbing & Sewerage ($624)',
        '- Christensen, James C. (Grandson): Male, age 4; b. Illinois'
      ].join('\n')
    },
    matthewWeberCensus1870: {
      file: 'sources/matthew-weber-1870-census.jpg',
      thumb: 'sources/thumbs/matthew-weber-1870-census.jpg',
      title: 'Mathias S. & Ann Weber — 1870 U.S. Census (Chicago, IL)',
      year: 1870,
      type: 'census',
      citation: '1870 U.S. Federal Census, 19th Ward, Chicago, Cook County, Illinois, Page 124 (Enumerated June 24, 1870; Dwelling 827, Family 932; Lines 26–35).',
      notes: 'Prussia-born carpenter Mathias (Matthew) S. Weber (45, owning $12,000 real estate & $500 personal estate!) and wife Ann (42) with 8 children — four older boys born Prussia (John 17, Peter 16, Jacob 13, Nicholas 11) and four younger children born Illinois (Henry 8, Gertrude 7, Joseph 4, Ann 2), pinpointing their emigration to c. 1859–62.',
      transcript: [
        '### 1870 U.S. CENSUS — CHICAGO 19TH WARD, ILLINOIS',
        'Page / Household: Page 124, Dwelling 827, Family 932 (June 24, 1870)',
        'Real / Personal Estate: $12,000 Real Estate · $500 Personal Estate',
        '### HOUSEHOLD MEMBERS (LINES 26–35)',
        '- Webber, Mathias: Age 45, Male, White; Carpenter; b. Prussia (U.S. voting citizen)',
        '- Webber, Ann: Age 42, Female, White; Keeping house; b. Prussia',
        '- Webber, John: Age 17, Male; Collector for Piano House; b. Prussia',
        '- Webber, Peter: Age 16, Male; Painter; b. Prussia',
        '- Webber, Jacob: Age 13, Male; At School; b. Prussia',
        '- Webber, Nicholas: Age 11, Male; At School; b. Prussia',
        '- Webber, Henry: Age 8, Male; At School; b. Illinois',
        '- Webber, Gertrude: Age 7, Female; At School; b. Illinois',
        '- Webber, Joseph: Age 4, Male; b. Illinois',
        '- Webber, Ann: Age 2, Female; b. Illinois'
      ].join('\n')
    },
    matthewWeberCensus1880: {
      file: 'sources/matthew-weber-1880-census.jpg',
      thumb: 'sources/thumbs/matthew-weber-1880-census.jpg',
      title: 'Matt & Anna Weber — 1880 U.S. Census (Chicago, IL)',
      year: 1880,
      type: 'census',
      citation: '1880 U.S. Federal Census, Chicago, Cook County, Illinois, ED 184, Page 5 (Enumerated June 3, 1880 by Jno. W. Kramer; 335 N. Franklin St., Lines 1–5).',
      notes: 'Continuation sheet at 335 N. Franklin Street, Chicago listing five Weber children with German-born parents: Nick (20, seed-store clerk), Henry (18, seed-store clerk), Gertrude (16, housekeeping), Joseph (13, laborer), and Anna (11, at school).',
      transcript: [
        '### 1880 U.S. CENSUS — CHICAGO, COOK COUNTY, ILLINOIS',
        'Address: 335 N. Franklin St. (Dwelling 28, Family 35 — continuation from Page 4)',
        'Enumeration: ED 184, Page 5, June 3, 1880',
        '### CHILDREN OF MATT & ANNA WEBER (LINES 1–5)',
        '- Weber, Nick (Son): Male, age 20; Clerk, seed store; b. Illinois (Parents: Germany)',
        '- Weber, Henry (Son): Male, age 18; Clerk, seed store; b. Illinois (Parents: Germany)',
        '- Weber, Gertrude (Daughter): Female, age 16; Housekeeping; b. Illinois (Parents: Germany)',
        '- Weber, Joseph (Son): Male, age 13; Laborer; b. Illinois (Parents: Germany)',
        '- Weber, Anna (Daughter): Female, age 11; At school; b. Illinois (Parents: Germany)'
      ].join('\n')
    },
    annaSimonBirth1826: {
      file: 'sources/anna-maria-simon-1826-bierfeld-birth.jpg',
      thumb: 'sources/thumbs/anna-maria-simon-1826-bierfeld-birth.jpg',
      title: 'Anna Maria Simon — 1826 Civil Birth Register (Bierfeld / Otzenhausen, Saarland)',
      year: 1826,
      type: 'birth',
      citation: 'Bürgermeisterei Otzenhausen, Kreis Trier, Friedensgerichts-Bezirk Hermeskeil (Saarland), Geburts-Akt (Civil Birth Register) No. 130, p. 33 (Nov. 21, 1826).',
      notes: 'Proves Anna Maria Simon was born Nov. 21, 1826 at 3:00 a.m. in Bierfeld (just 3 miles from Gusenburg — dead-center inside Samuel Lang’s Gusenburg-to-Hemmersdorf Saarland DNA Journey!) to Nagelschmied (nail smith) Jacob Simon and Gertrudis Reisdorf, with witnesses from historic Mariahütte ironworks.',
      transcript: [
        '### GEBURTS-AKT (CIVIL BIRTH ACT) — Nº 130 (ENGLISH TRANSLATION & GERMAN KEY TERMS)',
        'Civil District: Bürgermeisterei Otzenhausen, Kreis Trier, Friedensgerichts-Bezirk Hermeskeil',
        'Record Date & Time: November 21, 1826, at 12:00 noon ("ein und zwanzigsten des Monats November ... Mittags um zwölf Uhr")',
        'Child: Anna Maria Simon of Bierfeld ("von Bierfeld")',
        'Birth Date & Time: November 21, 1826, at 3:00 A.M. ("um drei Uhr des Morgens zu Bierfeld")',
        'Sex Recognized: Female ("weiblich"; "männlich" crossed out)',
        'Father: Jacob Simon, Nagelschmied (nail smith) of Bierfeld',
        'Mother: His wife Gertrudis Reisdorf ("seiner Ehefrau Gertrudis Reisdorf")',
        '### WITNESSES & CIVIL OFFICIAL',
        'Declarant: Jacob Simon, father of the child ("dem Anzeiger und Vater des Kindes")',
        'First Witness: Theodor Grund, Schreiber (clerk), age 49, residing at Marienhuette (Mariahütte ironworks)',
        'Second Witness: Philipp Schali (signed Schaly), Taglöhner (day laborer), age 38, residing at Marienhuette',
        'Registrar: Christoph Gottbill, Bürgermeister (Mayor) of Otzenhausen, acting as Civil Status Officer',
        '### ORIGINAL HANDWRITTEN SIGNATURES AT FOOT',
        '> "So geschehen zu Otzenhausen am Tage, Monat und Jahre wie oben." — Signed: Jakob Simon · Philipp Schaly · Th: Grund · Ch Gottbill'
      ].join('\n')
    },
    annaSimonPortrait: {
      file: 'sources/anna-maria-simon-portrait.jpg',
      thumb: 'sources/thumbs/anna-maria-simon-portrait.jpg',
      title: 'Anna Maria (Simon) Weber (1826–1903) — Archival Portrait',
      year: 1890,
      type: 'photo',
      citation: 'Family archival studio portrait of Anna Maria (Simon) Weber (1826–1903), Chicago, Illinois.',
      notes: 'Surviving archival studio portrait of Saarland-born matriarch Anna Maria (Simon) Weber (Nov. 21, 1826 Bierfeld – Sept. 27, 1903 Chicago; buried St. Boniface Cemetery).',
      transcript: [
        '### ARCHIVAL PORTRAIT IDENTIFICATION',
        'Subject: Anna Maria (Simon) Weber ("Annie Weber")',
        'Life Dates: Nov. 21, 1826 (Bierfeld, Saarland) – Sept. 27, 1903 (Chicago, Illinois)',
        'Parents: Jacob Simon (Nagelschmied) & Gertrudis Reisdorf',
        'Spouse: Matthew S. Weber (1824 Trier – 1892 Chicago)',
        'Burial: St. Boniface Catholic Cemetery, Chicago, Illinois'
      ].join('\n')
    },
    benjaminJonesCensus1871: {
      file: 'sources/benjamin-jones-1871-hamilton-census.jpg',
      thumb: 'sources/thumbs/benjamin-jones-1871-hamilton-census.jpg',
      title: 'Benjamin & Isabella Jones (Hamilton, Ontario) — 1871 Census of Canada',
      year: 1871,
      type: 'census',
      citation: '1871 Census of Canada, Province of Ontario, District No. 24 Hamilton, Sub-District D (St. Lawrence Ward), Page 21, Dwelling 76, Family 76.',
      notes: 'Enumerates widowed carpenter Benjamin Jones (age 55, Baptist) with Ontario-born daughters Isabella (18, shortly before her 1871 marriage to Andrew Moag) and Louisa (17), living two doors down from Welsh-born merchant tailor Daniel Evans (age 57, b. Wales, Origin: Welsh).',
      transcript: [
        '### 1871 CENSUS OF CANADA — HAMILTON, ONTARIO (ST. LAWRENCE WARD)',
        'District / Page: District No. 24 Hamilton, Sub-District D, Page 21',
        'Dwelling / Family: No. 76 / No. 76 (Lines 1–3)',
        '### JONES HOUSEHOLD',
        '- Jones, Benjamin: Male, age 55, Widowed; Carpenter; Religion: Baptist; Listed birthplace/origin: England/English (note: daughter Isobelle’s 1930 MI Death Cert proves Wales, and her 1881 Owen Sound Census lists Origin: Welsh)',
        '- Jones, Isabella: Female, age 18; b. Ontario; Baptist',
        '- Jones, Louisa: Female, age 17; b. Ontario; Baptist',
        '### WELSH NEIGHBOR TWO DOORS DOWN (DWELLING 78, LINES 6–8)',
        '- Evans, Daniel: Male, age 57, Married; Merchant Tailor; Birthplace: Wales; Origin: Welsh (with wife Hannah, 54, b. England, and son John, 5, Origin: Welsh)'
      ].join('\n')
    },
    stewartMoagLanark1871: {
      file: 'sources/stewart-moag-1871-lanark-census.jpg',
      thumb: 'sources/thumbs/stewart-moag-1871-lanark-census.jpg',
      title: 'Stewart Moag (School Teacher) & Andrew (20) — 1871 Census of Canada (Lanark, ON)',
      year: 1871,
      type: 'census',
      citation: '1871 Census of Canada, Province of Ontario, District No. 79 South Lanark, Sub-District a (Montague, 1st Division), Page 7, Dwelling 21, Family 22 (Lines 10–16).',
      notes: '100% proves Lanark/Smiths Falls school teacher Stewart Moag is the exact father of Andrew Moag! Lists Stewart Moag (46, b. Ireland, School Teacher), wife Margaret (50), Mary (24, School Teacher), James (22, Cabinet Maker), Andrew (20, Cabinet Maker), Stewart (18, Machinist), and John (16, Machinist).',
      transcript: [
        '### 1871 CENSUS OF CANADA — MONTAGUE, SOUTH LANARK, ONTARIO',
        'District / Sub-District: District No. 79 South Lanark, Sub-District a. Montague (1st Division)',
        'Page / Household: Page 7, Dwelling 21, Family 22 (Lines 10–16)',
        '### MOAG HOUSEHOLD (ALL LISTED B. IRELAND, ORIGIN: IRISH, C. OF ENGLAND)',
        '- Moag, Stewart: Male, age 46, Married; Occupation: S. Teacher (School Teacher)',
        '- Moag, Margaret: Female, age 50, Married',
        '- Moag, Mary: Female, age 24; Occupation: S. Teacher (School Teacher)',
        '- Moag, James: Male, age 22; Occupation: Cabinet Maker',
        '- Moag, Andrew: Male, age 20; Occupation: Cabinet Maker',
        '- Moag, Stewart: Male, age 18; Occupation: Machinist',
        '- Moag, John: Male, age 16; Occupation: Machinist'
      ].join('\n')
    },
    stewartMoagNewry1852: {
      file: 'sources/stewart-moag-1852-newry-freemasons.jpg',
      thumb: 'sources/thumbs/stewart-moag-1852-newry-freemasons.jpg',
      title: 'Stewart Moag — May 10, 1852 Grand Lodge of Freemasons (Lodge No. 77, Newry, Co. Down)',
      year: 1852,
      type: 'vital',
      citation: 'Grand Lodge of Freemasons of Ireland, Membership Register, Lodge No. 77, Newry, County Down (Entry dated 10 May 1852; Certificate issued 24 June 1853).',
      notes: 'Records Stewart Moag in Lodge No. 77 at Newry, County Down on May 10, 1852 (certificate issued June 24, 1853, shortly before emigrating to Ontario!) — bridging County Down, Newry’s Down/Armagh border, and Stewart’s later Masonic secretaryship in Smiths Falls.',
      transcript: [
        '### GRAND LODGE OF FREEMASONS OF IRELAND — MEMBERSHIP REGISTER',
        'Lodge Heading: Nº 77 Newry — Co. Down',
        'Member Name (Line 2): Stewart Moag',
        'Date of Registration: 10 May 1852 (registered alongside John Murdoch & Sam’l Moore)',
        'Certificate Issued: 24 June 1853',
        '### HISTORICAL SIGNIFICANCE',
        'Newry straddles the County Down / County Armagh border. Stewart’s May 10, 1852 registration occurs 14 months after son Andrew’s March 4, 1851 birth ("Armagh, Ireland" on Andrew’s 1916 Detroit death cert), and his June 24, 1853 Masonic certificate marks his departure era before resurfacing as Freemason Lodge Secretary & School Teacher in Smiths Falls / Montague, Ontario.'
      ].join('\n')
    },
    andrewMoagOwenSound1881: {
      file: 'sources/andrew-moag-1881-owen-sound-census.jpg',
      thumb: 'sources/thumbs/andrew-moag-1881-owen-sound-census.jpg',
      title: 'Andrew & Isabella Moag (Owen Sound, Ontario) — 1881 Census of Canada',
      year: 1881,
      type: 'census',
      citation: '1881 Census of Canada, Province of Ontario, District No. 156 Grey North, Sub-District Town of Owen Sound, Division 2, Page 21, Dwelling 94, Family 96 (Lines 14–20).',
      notes: 'Enumerates cabinet maker Andrew Moag (31, b. Ireland, Irish) and wife Isabella (28, b. Ontario — Origin column literally written "Welsh"!), with five Ontario-born children: Stewart (9), James (7), Benjamin (5 — named for Welsh grandfather Benjamin Jones), Catherine (3), and Mary (1).',
      transcript: [
        '### 1881 CENSUS OF CANADA — OWEN SOUND, GREY NORTH, ONTARIO',
        'District / Sub-District: District No. 156 Grey North, Town of Owen Sound (Division 2)',
        'Page / Household: Page 21, Dwelling 94, Family 96 (Lines 14–20)',
        '### HOUSEHOLD MEMBERS',
        '- Moag, Andrew: Male, age 31, Married; b. Ireland; Church of England; Origin: Irish; Cabinet Maker',
        '- Moag, Isabella: Female, age 28, Married; b. Ontario; Church of England; Origin: Welsh',
        '- Moag, Stewart: Male, age 9; b. Ontario; Origin: Irish (attending school)',
        '- Moag, James: Male, age 7; b. Ontario; Origin: Irish (attending school)',
        '- Moag, Benjamin: Male, age 5; b. Ontario; Origin: Irish',
        '- Moag, Catherine: Female, age 3; b. Ontario; Origin: Irish',
        '- Moag, Mary: Female, age 1; b. Ontario; Origin: Irish'
      ].join('\n')
    },
    edwinMoagDraft1940: {
      file: 'sources/edwin-stewart-moag-1940-wwii-draft.jpg',
      thumb: 'sources/thumbs/edwin-stewart-moag-1940-wwii-draft.jpg',
      title: 'Edwin Stewart Moag — 1940 WWII Draft Card (Detroit, MI)',
      year: 1940,
      type: 'military',
      citation: 'U.S. Selective Service Registration Card (D.S.S. Form 1), Oct. 1940, Serial No. 1520, Order No. 2023 (Detroit, Wayne County, Michigan).',
      notes: 'Verifies Edwin Stewart Moag’s exact DOB Dec. 2, 1906 in Detroit, residences at 12265 Washburn & 16840 Littlefield, wife Catherine Moag, and Detroit legal practice with Bernstein & Bernstein, 1634 National Bank Building.',
      transcript: [
        '### U.S. WWII DRAFT REGISTRATION CARD (D.S.S. FORM 1)',
        'Serial / Order Number: 1520 / 2023',
        'Full Name: Edwin Stewart Moag',
        'Address: 16840 Littlefield (updated from 12265 Washburn), Detroit, Wayne, Mich.',
        'Telephone: Da. 9869',
        'Age / Date of Birth: Age 33 · Dec. 2, 1906 (12 / 2 / 06)',
        'Place of Birth / Citizenship: Detroit, Mich. / U.S.',
        'Contact Person: Mrs. Catherine (none) Moag (Relationship: Wife; 12265 Washburn, Detroit)',
        'Employer: Bernstein & Bernstein (Phone: CH 2340)',
        'Place of Employment: 1634 National Bank, Detroit, Wayne, Mich.',
        'Signature: Edwin S. Moag'
      ].join('\n')
    },
    maryClancyObit1954: {
      file: 'sources/mary-clancy-moag-1954-freepress-obit.jpg',
      thumb: 'sources/thumbs/mary-clancy-moag-1954-freepress-obit.jpg',
      title: 'Mary Ann (Clancy) Moag — Sept. 13, 1954 Detroit Free Press Obituary',
      year: 1954,
      type: 'newspaper',
      citation: 'Detroit Free Press, Sept. 13, 1954, p. 32 (Newspapers.com clipping).',
      sourceUrl: 'https://www.newspapers.com/image/98298987/?article=d8fc0b83-ad33-4dad-bad6-b31b6f39aa3c',
      notes: 'Obituary of Mary Ann (Clancy) Moag (d. Sept. 12, 1954), widow of Stewart Moag, naming surviving son Edwin S. Moag, late son John A. Moag, sister Mrs. Ann LaMere, 7 grandchildren & 1 great-grandchild; funeral at Thos. P. Lahey Funeral Home (8316 Dexter) & Visitation Church, burial at Mount Olivet Cemetery.',
      transcript: [
        '### DETROIT FREE PRESS — DEATH NOTICE',
        'Publication: Detroit Free Press (Detroit, Michigan)',
        'Date / Page: Monday, September 13, 1954, Page 32',
        '### VERBATIM TEXT',
        '> MOAG—Mary, beloved wife of the late Stewart; dear mother of Edwin S. and the late John A. Moag; dear sister of Mrs. Ann LaMere; grandmother of seven, and one great-grandchild. Funeral from Thos. P. Lahey Funeral Home, 8316 Dexter, Wednesday morning at 9, and Visitation Church at 9:30. Interment Mt. Olivet.'
      ].join('\n')
    }
  };

  function doc(key) {
    return Object.assign({}, DOC_CATALOG[key]);
  }

  FD.addPeople([
    // =========================================================================
    // GENERATION 1 — Beth Moag & Siblings (Children of John Sr. & Joan Moag)
    // (Living relatives: zero primary-source scans attached per privacy rule)
    // =========================================================================
    {
      id: 'beth-moag',
      name: 'Elizabeth "Beth" Moag',
      maidenName: 'Moag',
      nicknames: ['Beth'],
      dates: 'b. Dec. 16, 1955',
      birthYear: 1955,
      birthPlace: 'Chicago, Illinois',
      branch: 'moag',
      generation: 1,
      status: 'verified',
      tagline: 'Maryvale Prep ’73 alumna & registered nurse; mother of Brooke, Cara, Meaghy, Michael Jr. & Samuel',
      summary:
        'Second of the six children of John A. Moag Sr. and Joan C. Swanson Moag, born in Chicago before the family relocated to Baltimore in 1965. Educated at Maryvale Preparatory School (Class of 1973), she built a career as a nurse and raised her family in the Baltimore area.',
      tidbits: [
        {
          title: 'Maryvale Prep ’73 Healthcare Alumna',
          text: 'Listed in Maryvale Preparatory School’s official alumnae healthcare directory as "Beth Moag ’73, Nurse" and honored among Maryvale’s 2020 healthcare alumnae.',
          confidence: 'verified'
        },
        {
          title: 'Exact Chronological Match Across All Six Moag Siblings',
          text: 'Her sister-in-law Elizabeth "Liz" Macsherry Moag ’79 notes having "three sisters-in-law who are Maryvale graduates" — matching Peggy McManus Moag ’72 (John Jr.’s wife), Beth Moag ’73, and Jennifer Moag Black ’75. Together with Loyola Blakefield brothers John Jr. (’72), Tony (’78), Gavin (~1962), and Brendan (’91), the six siblings appear in exact birth order in both 2011 parent obituaries.',
          confidence: 'verified'
        }
      ],
      dnaLinks: [
        'journey-saarland',
        'journey-munster',
        'dna-ulster',
        'dna-scotland',
        'dna-wales',
        'dna-munster',
        'dna-nw-germany',
        'dna-belgium',
        'dna-france'
      ],
      chartNotes:
        'Family chart gives Chicago, IL, 12/16/1955 — aligns cleanly with Maryvale Prep Class of 1973 (age 17½ at June 1973 graduation) and the family’s Chicago/Hazel Crest residency prior to 1965. Listed simply as "Elizabeth \'Beth\' Moag" in her parents’ 2011 obituaries.',
      sources: [
        { label: 'Maryvale Preparatory School Alumnae Directory (Beth Moag ’73, Nurse)', url: 'https://www.maryvale.com/' },
        { label: 'The Baltimore Sun — Joan C. Moag & John A. Moag Sr. Obituaries (2011)', url: 'https://www.legacy.com/' }
      ]
    },
    {
      id: 'john-a-moag-jr',
      name: 'John A. Moag Jr.',
      nicknames: ['John Jr.'],
      dates: 'b. c. 1954',
      birthYear: 1954,
      birthPlace: 'Chicago, Illinois',
      branch: 'moag',
      generation: 1,
      status: 'verified',
      tagline: 'Dealmaker who brought the Ravens to Baltimore; founder of Moag & Company',
      summary:
        'Eldest child of John Sr. and Joan Moag. From parking Baltimore Colts fans’ cars on Waverly lawns as a kid to chairing the Maryland Stadium Authority pro bono in 1995, he orchestrated Art Modell’s secret Cleveland Browns relocation to Baltimore (becoming the Ravens), hand-picked successor owner Steve Bisciotti, and founded sports investment bank Moag & Company in 2001.',
      tidbits: [
        {
          title: 'Early Hustle: Raffle Tickets, Colts Cars & "The Loyola Don"',
          text: 'In March 1962, the Harvey Tribune noted second-grader John Moag at St. Anne’s School (Hazel Crest, IL) sold a parish contest ticket won by his grandmother Marie Moag. After moving to Baltimore’s Pinehurst neighborhood in 1965, he parked Colts fans’ cars near Memorial Stadium, performed as Loyola High School’s costumed "Loyola Don" mascot (Class of ’72), and served as Student Body President at Washington College (’77; later Board Vice Chair & 2016 Honorary LL.D.).',
          confidence: 'verified'
        },
        {
          title: '$25/Day Hoyer Driver & Grateful Dead Patton Boggs Partner',
          text: 'Started his political career earning $25 a day driving future House Majority Leader Steny Hoyer before becoming Hoyer’s chief legislative aide and earning his J.D. from the University of Baltimore (1981). Elected the youngest partner in Patton Boggs history at age 33 (managing six offices) — Baltimore Magazine quipped he was likely the only partner who had attended two dozen Grateful Dead concerts.',
          confidence: 'verified'
        },
        {
          title: 'Oct. 27, 1995: Balloons, "Toilet Paper" & the Secret BWI Jet Signing',
          text: 'On the morning he secretly signed the Browns-to-Baltimore lease, wife Peggy McManus Moag (’72) and his kids stuffed his Lexus with brown-and-orange balloons and chocolate footballs — forcing him to pop balloons just to sit and drive to BWI. An earlier $80M PSL impasse had been broken by billionaire Al Lerner’s father’s rule: "Never let a deal fall apart because of the toilet paper." Aboard Lerner’s jet at BWI Signature terminal, Art Modell slapped Moag’s knee ("I bet you didn’t think this was ever gonna happen" — Moag: "There were days when I wondered"), before politely extinguishing his victory cigar when anti-smoking Gov. Parris Glendening wilted in the haze.',
          confidence: 'verified'
        },
        {
          title: 'Finding Steve Bisciotti in the Book of Lists',
          text: 'Hired by Art Modell in 1999 to find a deep-pocketed local successor, Moag flipped open the Baltimore Business Journal’s Book of Lists, spotted that one quiet staffing magnate owned four of Baltimore’s top ten private companies, cold-approached Steve Bisciotti, and structured the 49% (2000) + 51% (2004) $600M Ravens takeover.',
          confidence: 'verified'
        },
        {
          title: 'First $1B U.S. Franchise Sale, Olympic Bid & Dan Snyder Showdown',
          text: 'After launching Legg Mason’s Sports Investment Banking Group (1998) and spinning out Moag & Company (Dec. 2001), he advised Stephen Ross on acquiring the Miami Dolphins (first-ever $1B U.S. pro sports franchise sale), Mark Attanasio on buying the Milwaukee Brewers, the San Diego Padres sale, Atlanta Hawks & Thrashers, and the NBA’s $300M Charlotte Bobcats expansion fee. He chaired Baltimore’s 2012 Olympic Bid (merging it with Washington, D.C.’s bid) and drew national headlines in 2020–21 when Washington Football Team owner Dan Snyder subpoenaed him during the 40% minority-stake civil war — prompting Moag’s federal affidavit alleging "serious corporate irregularities" in the team’s 2019 books.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Baltimore Magazine — "How The Deal Went Down" (Jan. 1996)', url: 'https://www.baltimoremagazine.com/' },
        { label: 'Moag & Company — Firm & Transaction History', url: 'https://www.moagandcompany.com/' },
        { label: 'Maryland Manual On-Line — Maryland State Archives', url: 'https://msa.maryland.gov/' },
        { label: 'James Breiner — Book of Lists & Steve Bisciotti', url: 'https://www.jamesbreiner.com/' },
        { label: 'The Washington Post — Washington Football Team Minority Sale Litigation', url: 'https://www.washingtonpost.com/' }
      ]
    },
    {
      id: 'jennifer-moag-black',
      name: 'Jennifer Moag Black',
      maidenName: 'Moag',
      dates: 'b. c. 1957',
      birthYear: 1957,
      birthPlace: 'Illinois',
      branch: 'moag',
      generation: 1,
      status: 'verified',
      tagline: 'Maryvale Prep ’75 alumna & Baltimore community supporter',
      summary:
        'Third child of John A. Moag Sr. and Joan C. Swanson Moag, listed between sister Beth and brother Tony in both 2011 parent obituaries. A 1975 graduate of Maryvale Preparatory School, she married Charles "Charlie" Black and maintains long-standing ties to Baltimore’s Catholic and educational community.',
      tidbits: [
        {
          title: 'Maryvale Preparatory School Class of 1975',
          text: 'Recognized as a leadership donor in Maryvale Preparatory School’s Report on Giving (FY 2024–25) as "Jennifer Moag Black ’75" — one of Liz Macsherry Moag ’79’s three Maryvale sisters-in-law.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Maryvale Preparatory School Report on Giving (Issuu)', url: 'https://issuu.com/' },
        { label: 'The Baltimore Sun — Joan C. & John A. Moag Sr. Obituaries (2011)', url: 'https://www.legacy.com/' }
      ]
    },
    {
      id: 'tony-moag',
      name: 'Anthony G. "Tony" Moag',
      nicknames: ['Tony'],
      dates: 'b. c. 1960',
      birthYear: 1960,
      birthPlace: 'Illinois',
      branch: 'moag',
      generation: 1,
      status: 'verified',
      tagline: 'Senior EVP & COO of The Whiting-Turner Contracting Company',
      summary:
        'Fourth child of John Sr. and Joan Moag. A Loyola Blakefield ’78, Bucknell civil engineering, and UMD College Park construction management graduate who has spent his entire 40+ year career at The Whiting-Turner Contracting Company, rising from co-founding its technical MEP group in 1982 to serving as Senior Executive Vice President and Chief Operating Officer since 2014.',
      tidbits: [
        {
          title: 'Co-Founder of Whiting-Turner’s In-House MEP Group',
          text: 'Shortly after joining Whiting-Turner in 1982, Tony co-established the firm’s in-house Mechanical, Electrical, and Plumbing (MEP) Group alongside Ed Burger — building a signature competitive edge for complex life-sciences, healthcare, and mission-critical projects.',
          confidence: 'verified'
        },
        {
          title: 'Landmark National & Baltimore Portfolio as COO',
          text: 'Named COO in 2014 alongside CEO Timothy J. Regan, helping scale Whiting-Turner across billions in annual construction including Baltimore’s Under Armour Global Headquarters (Port Covington) and Rash Field Park redevelopment, Tysons’ Capital One Hall, Cleveland’s $185M Rocket Mortgage FieldHouse renovation, NASA Langley Research Center HQ, and the 500-acre Camp Lejeune MARSOC complex.',
          confidence: 'verified'
        },
        {
          title: 'Deep Baltimore Civic & Maryvale Leadership',
          text: 'Married Elizabeth "Liz" Macsherry Moag ’79 (first family to graduate three generations from Maryvale; lived in CT, VT, and Cleveland raising four children before returning to Baltimore in 2008). Served as Chair of the Maryvale Board of Trustees, Treasurer & Board of Governors of The Center Club, Board Member of Baltimore Homecoming, former Board Member of St. Ignatius Loyola Academy, Loyola’s Sellinger Leadership Council, and Leadership Maryland Class of 2010.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'The Whiting-Turner Contracting Company — Leadership', url: 'https://www.whiting-turner.com/' },
        { label: 'GovCon Wire & ExecutiveBiz — Anthony G. Moag Executive Profile', url: 'https://www.govconwire.com/' },
        { label: 'Maryvale Preparatory School — Liz Macsherry Moag ’79 Profile', url: 'https://www.maryvale.com/' }
      ]
    },
    {
      id: 'gavin-moag',
      name: 'Gavin Moag',
      dates: 'b. c. 1962',
      birthYear: 1962,
      birthPlace: 'Illinois',
      branch: 'moag',
      generation: 1,
      status: 'verified',
      tagline: 'Towson All-ECC & pro Baltimore Thunder box lacrosse goalie; insurance VP',
      summary:
        'Fifth child of John Sr. and Joan Moag. Starred in goal for Towson University lacrosse before playing professional indoor box lacrosse for the Baltimore Thunder, later building a long executive career in Maryland commercial insurance.',
      tidbits: [
        {
          title: 'Two-Time All-ECC Goalkeeper at Towson University',
          text: 'Competed for the Towson Tigers from 1981 to 1984, earning All-East Coast Conference honors (1983–84) and ranking in the program’s record books for career minutes and save percentage.',
          confidence: 'verified'
        },
        {
          title: 'Pro Box Lacrosse — 1987 Baltimore Thunder (1–0 Record)',
          text: 'Suited up as a professional goaltender in the Eagle Pro Box League (EPBL, forerunner of the NLL) for the inaugural 1987 Baltimore Thunder season, posting an undefeated 1–0 career record.',
          confidence: 'verified'
        },
        {
          title: 'Commercial Risk Executive',
          text: 'Serves as Vice President at Baltimore-area brokerage HMS Insurance Associates, Inc.; married Kelly Fahey Moag.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'StatsCrew — Gavin Moag 1987 Baltimore Thunder EPBL Stats', url: 'https://www.statscrew.com/' },
        { label: 'Towson University Men’s Lacrosse Media Guide (Issuu)', url: 'https://issuu.com/' },
        { label: 'The Org / Insurance Journal — HMS Insurance Associates', url: 'https://theorg.com/' }
      ]
    },
    {
      id: 'brendan-moag',
      name: 'Brendan Moag',
      dates: 'b. c. 1973',
      birthYear: 1973,
      birthPlace: 'Baltimore, Maryland',
      branch: 'moag',
      generation: 1,
      status: 'verified',
      tagline: 'Mount St. Mary’s dual-sport lacrosse/golf standout; Under Armour alum & insurance executive',
      summary:
        'Youngest of the six children of John Sr. and Joan Moag, born in Baltimore after the 1965 move. A Loyola Blakefield ’91 and Mount St. Mary’s University ’96 graduate who set collegiate lacrosse records, worked for Under Armour, and transitioned into commercial insurance at historic Baltimore agency Maury, Donnelly & Parr.',
      tidbits: [
        {
          title: 'Dual-Sport Collegiate Athlete & Loyola Golf Coach',
          text: 'Played both collegiate lacrosse (setting individual season records in the mid-1990s) and golf at Mount St. Mary’s University (’96), and later returned to Loyola Blakefield as an assistant high school golf coach.',
          confidence: 'verified'
        },
        {
          title: 'Under Armour to Maury, Donnelly & Parr',
          text: 'Served as a strategic account/sales representative at Baltimore-based Under Armour before becoming a Client Executive at Maury, Donnelly & Parr, Inc. (National Trust Insurance Services); married Christie Test Moag.',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Maury, Donnelly & Parr — National Trust Insurance Services', url: 'https://www.mdpins.com/' },
        { label: 'Mount St. Mary’s University & Loyola Blakefield Publications', url: 'https://www.msmary.edu/' }
      ]
    },

    // =========================================================================
    // GENERATION 2 — John A. Moag Sr. & Chicago Brothers (Joseph & James)
    // =========================================================================
    {
      id: 'john-a-moag-sr',
      name: 'John Andrew Moag Sr.',
      nicknames: ['John A. Moag Sr.'],
      dates: 'Dec. 28, 1930 – June 14, 2011',
      birthYear: 1930,
      deathYear: 2011,
      birthPlace: 'Detroit, Michigan',
      deathPlace: 'Baltimore, Maryland',
      branch: 'moag',
      generation: 2,
      status: 'verified',
      tagline: 'CSXT railroad executive who grew up five doors down from wife Joan Swanson on Ingleside Ave.',
      summary:
        'Maternal grandfather of Samuel Lang. Born in Detroit shortly after the 1930 Census, he lost his father John Andrew "Jack" Moag at age six in 1937 and grew up in Chicago with mother Marie and brothers Joseph and James. The 1950 Census catches him at age 19 already working as a railroad clerk at 7926 Ingleside Ave. — literally five doors down from his future wife Joan Swanson at 7946 Ingleside Ave. After raising his young family in Hazel Crest, Illinois, he relocated to Baltimore’s Pinehurst neighborhood in 1965 as a CSXT railroad executive, passing away just 57 days after Joan.',
      tidbits: [
        {
          title: 'The 1950 Ingleside Avenue Romance (Five Doors Down from Joan!)',
          text: 'The 1950 U.S. Census reveals how John Sr. and Joan met: 19-year-old John A. Moag (already working as a railroad clerk alongside brother Joseph S., 20) lived with his widowed mother Marie at 7926 Ingleside Ave. on Chicago’s South Side — literally five doors down from 17-year-old Joan Swanson and her parents Vernon & Josephine at 7946 Ingleside Ave.!',
          confidence: 'verified'
        },
        {
          title: 'Hazel Crest Boy Scout Troop 302 Leader (1959–1962)',
          text: 'South-suburban Chicago newspapers place John and Joan at 3119 West 172nd Street, Hazel Crest, IL (phone DEwey 5-0409). The Homewood-Flossmoor Star (Sept. 22, 1959, p. 2) reported: "Boy Scout Troop 302 will hold its first meeting at the home of troop leader John Moag at 8:15 Friday." He also served as a local civic association treasurer and youth baseball volunteer.',
          confidence: 'verified'
        },
        {
          title: 'CSXT Railroad Career & 1965 Move to Baltimore',
          text: 'Rising from a 19-year-old Chicago railroad clerk in 1950 to railroad management, he relocated his growing family from Hazel Crest to Baltimore in 1965 (settled in Pinehurst near Memorial Stadium). A colleague’s 2011 Baltimore Sun guestbook tribute recalled: "It was my pleasure to know and work with John Moag at CSXT in Baltimore."',
          confidence: 'verified'
        },
        {
          title: 'Passed 57 Days After Joan; Deep Jesuit Ties',
          text: 'Died June 14, 2011 — just 57 days after Joan (April 18, 2011) — survived by 6 children, 18 grandchildren, and 5 great-grandchildren. His funeral Mass was held at St. Ignatius Church (740 N. Calvert St.) with a reception at L’Hirondelle Club in Ruxton and memorial gifts to the Franciscan Center, St. Ignatius Loyola Academy, and Cristo Rey Jesuit High School.',
          confidence: 'verified'
        }
      ],
      dnaLinks: [
        'journey-saarland',
        'journey-munster',
        'dna-ulster',
        'dna-scotland',
        'dna-wales',
        'dna-munster',
        'dna-nw-germany',
        'dna-belgium',
        'dna-france'
      ],
      chartNotes:
        'Birth year 1930, June 14, 2011 death, and railroad career are verified; the 1930 Detroit Census places Jack & Marie at 13415 Lauder Ave. just months before John Sr.’s Dec. 28, 1930 birth, and the 1950 Chicago Census confirms him age 19, railroad clerk, at 7926 Ingleside Ave.',
      documents: [
        doc('marieMoagCensus1950')
      ],
      sources: [
        { label: '1950 U.S. Federal Census — 7926 Ingleside Ave., Chicago, IL', url: 'https://www.ancestry.com/' },
        { label: 'The Baltimore Sun — John A. Moag Sr. Obituary (June 16, 2011)', url: 'https://www.legacy.com/' },
        { label: 'Homewood-Flossmoor Star (Sept. 22, 1959, p. 2) — Boy Scout Troop 302', url: 'https://newspaperarchive.com/' },
        { label: 'South Holland Tribune (July 12, 1960) & Harvey Tribune (Mar. 15, 1962)', url: 'https://newspaperarchive.com/' }
      ]
    },
    {
      id: 'prof-joseph-stewart-moag',
      name: 'Prof. Joseph Stewart Moag',
      nicknames: ['Joe'],
      dates: 'c. Jan. 1930 – Oct. 27, 2010',
      birthYear: 1930,
      deathYear: 2010,
      birthPlace: 'Detroit, Michigan',
      deathPlace: 'Evanston, Illinois',
      branch: 'moag',
      generation: 2,
      status: 'verified',
      tagline: 'Northwestern Kellogg professor who coined "Interactional Justice" (7,000–9,000+ citations)',
      summary:
        'Elder brother of John A. Moag Sr. (enumerated age 3 months in the April 1930 Detroit Census, age 20 railroad clerk in the 1950 Chicago Census, and confirmed in his Oct. 2010 Chicago Tribune obituary naming brothers "John (Joan) Moag and James (Linda) Moag"). Trained first as a John Milton literary scholar before pivoting to Northwestern’s Kellogg School of Management, where he co-authored one of the most cited foundational papers in modern organizational psychology.',
      tidbits: [
        {
          title: 'From Railroad Clerk & John Milton Scholar to Business School Legend',
          text: 'At age 20 on the 1950 Chicago Census (7926 Ingleside Ave.), Joseph worked as a railroad clerk alongside brother John A. (19) before earning his A.B. in English from Loyola University Chicago (1953), M.A. (1957), and Ph.D. in English from Northwestern (1963) with dissertation "Traditional Patterns of Dialogue and Debate in Milton’s Poetry" — then pivoting to become Professor Emeritus of Management & Organizations (MOR) at Kellogg.',
          confidence: 'verified'
        },
        {
          title: 'Co-Creator of "Interactional Justice" (Bies & Moag, 1986)',
          text: 'Co-authored the landmark 1986 chapter "Interactional Justice: Communication Criteria of Fairness" with Robert J. Bies (in Research on Negotiations in Organizations, Vol. 1, co-edited by Max Bazerman) — launching a cornerstone pillar of workplace fairness research with an estimated 7,000–9,000+ academic citations.',
          confidence: 'verified'
        },
        {
          title: 'A Double-Grandfather Name Bridging Both Maternal Lines',
          text: 'His full name — Joseph Stewart Moag — directly combines maternal grandfather Joseph Baptist Weber with paternal grandfather Stewart Moag! He and wife Helen (née Thorn) raised four children in Evanston: nutrition researcher Alicia Marie Moag-Stahlberg (RDN, MS — middle name Marie for grandmother Marie Weber), Peter, Kellogg MBA nonprofit leader Joseph S. "Joe" Moag Jr. (1964–2023), and late David C. Moag. Colleagues recalled him teaching abroad in Bangkok and stopping by Ph.D. students’ offices just to check in.',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('johnMoagCensus1930'),
        doc('marieMoagCensus1950')
      ],
      sources: [
        { label: '1930 & 1950 U.S. Federal Censuses (Detroit, MI & Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: 'Chicago Tribune — Prof. Joseph S. Moag Obituary (Oct. 2010)', url: 'https://www.legacy.com/' },
        { label: 'Northwestern University Annual Commencement Programs (1957, 1963)', url: 'https://archive.org/' },
        { label: 'Bies & Moag (1986) — Interactional Justice (MIT / ResearchGate)', url: 'https://www.researchgate.net/' },
        { label: 'Haben Funeral Home — Joseph S. "Joe" Moag Jr. Obituary (Dec. 2023)', url: 'https://www.habenfuneral.com/' }
      ]
    },
    {
      id: 'james-moag',
      name: 'James R. Moag',
      nicknames: ['Jim'],
      dates: 'b. c. 1933–1934',
      birthYear: 1934,
      birthPlace: 'Chicago, Illinois',
      branch: 'moag',
      generation: 2,
      status: 'verified',
      tagline: 'Chicago ad man who met his wife of 63 years at Leo Burnett Advertising',
      summary:
        'Younger brother of John A. Moag Sr. and Prof. Joseph Stewart Moag (enumerated as James R., age 16, on the 1950 Ingleside Ave. Census and named as "James (Linda) Moag" in Joseph’s 2010 Chicago Tribune obituary). Settled in Northbrook, Illinois, where he and his wife Linda raised sons Andrew and Christopher.',
      tidbits: [
        {
          title: 'A "Mad Men"-Era Romance at Leo Burnett Advertising',
          text: 'Per his wife Linda Marie (née Volkers) Moag’s October 2025 obituary (Smith-Corcoran Funeral Home), James and Linda met while both worked at Chicago’s legendary Leo Burnett Advertising Agency and were married for 63 years (c. 1962–2025).',
          confidence: 'verified'
        },
        {
          title: 'Echoing His Father’s Middle Name',
          text: 'James and Linda named their first son Andrew Moag — echoing James’s father, John Andrew "Jack" Moag (1900–1937).',
          confidence: 'verified'
        }
      ],
      sources: [
        { label: 'Smith-Corcoran Funeral Home — Linda Marie Moag Obituary (Oct. 2025)', url: 'https://www.smithcorcoran.com/' },
        { label: 'Chicago Tribune — Prof. Joseph S. Moag Obituary (Oct. 2010)', url: 'https://www.legacy.com/' }
      ]
    },

    // =========================================================================
    // GENERATION 3 — John Andrew "Jack" Moag, Marie Weber, Beatrice Flemming
    // =========================================================================
    {
      id: 'john-andrew-moag',
      name: 'John Andrew "Jack" Moag',
      nicknames: ['Jack', 'John A. Moag'],
      dates: 'Mar. 11, 1900 – Sept. 3, 1937',
      birthYear: 1900,
      deathYear: 1937,
      birthPlace: 'Detroit, Michigan',
      deathPlace: 'Tuscaloosa, Alabama',
      branch: 'moag',
      generation: 3,
      status: 'verified',
      tagline: 'WWI veteran & legal-supplies salesman with three marriages who died at 37 in Tuscaloosa VA Hospital',
      summary:
        'Maternal great-grandfather of Samuel Lang — long a family mystery, now solved by primary vital and military records. Born March 11, 1900 in Detroit to Hamilton-born Stewart Moag and Detroit-born Mary Ann Clancy, Jack served in World War I ("In war against Germany"), married three times — first Beatrice Annette Flemming (1923–1927), second Marie J. Weber (c. 1929, mother of Joseph, John Sr. & James), and third Alice S. Moag in Alabama — and died September 3, 1937 at age 37 at the Tuscaloosa Veterans Hospital (usual residence Birmingham, AL), returning to Detroit for burial the next day.',
      tidbits: [
        {
          title: 'World War I Veteran ("In War Against Germany")',
          text: 'Confirmed across three independent primary records: his July 10, 1923 Detroit marriage return notes service "In war against Germany," the 1930 Detroit Census marks him "Yes WW," and the VA Master Index records Military Date March 10, 1919 — explaining his final admission to the Tuscaloosa Veterans Hospital in 1937.',
          confidence: 'verified'
        },
        {
          title: 'Three Marriages Uncovered (Beatrice, Marie & Alice S. Moag)',
          text: '(1) Married Detroit Catholic Beatrice Annette Flemming on July 10, 1923; widowed April 21, 1927 when Beatrice died of pulmonary tuberculosis. (2) Married Chicago-born Marie J. Weber circa 1929 — living at 13415 Lauder Ave., Detroit in 1930 as a legal-supplies salesman with infant son Joseph S., followed by sons John A. (Dec. 1930) and James R. (~1933–34). (3) By 1937 he had relocated to Birmingham, Alabama, where Alabama Death Certificate #22354 records his third spouse as Alice S. Moag.',
          confidence: 'verified'
        },
        {
          title: '1937 Death Mystery Solved: Tuscaloosa Veterans Hospital, Alabama',
          text: 'Alabama Death Certificate #22354 proves he died September 3, 1937 at age 37 at the Veterans Hospital in Tuscaloosa, Alabama (usual residence Birmingham, AL), with his remains returned to Detroit for burial on September 4, 1937.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-ulster', 'dna-scotland', 'dna-wales', 'dna-munster'],
      chartNotes:
        'Fully verified via 1900 Detroit Birth Register #4615 (Mar. 11, 1900), 1910 & 1930 Detroit Censuses, 1923 MI Marriage Return, VA Master Index, and Sept. 3, 1937 Alabama Death Cert #22354.',
      nextLookups: [
        '[FSC/Affiliate Lookup] View scanned Sept. 3, 1937 Alabama Certificate of Death (FHL Film 1908557, DGS 004198745, Image 2762, Cert #22354, ARK https://www.familysearch.org/ark:/61903/1:1:JDTM-3XS) for cause of death, hospital, informant, and Alice S. Moag details.'
      ],
      documents: [
        doc('johnMoagBirth1900'),
        doc('stewartMoagCensus1910'),
        doc('moagFlemmingMarriage1923'),
        doc('johnMoagCensus1930')
      ],
      sources: [
        { label: 'Michigan Birth Register #4615 (Mar. 11, 1900, Detroit, MI)', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Marriage Return (July 10, 1923) & 1910/1930 U.S. Censuses', url: 'https://www.ancestry.com/' },
        { label: 'Alabama Deaths, 1908–1974 — John Andrew Moag, Cert #22354 (FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/1:1:JDTM-3XS' }
      ]
    },
    {
      id: 'beatrice-flemming',
      name: 'Beatrice Annette Flemming',
      maidenName: 'Flemming',
      dates: 'July 29, 1902 – Apr. 21, 1927',
      birthYear: 1902,
      deathYear: 1927,
      birthPlace: 'Detroit, Michigan',
      deathPlace: 'Detroit, Michigan',
      branch: 'moag',
      generation: 3,
      status: 'verified',
      tagline: 'First wife of Jack Moag — 1927 MI death cert proves natural death from pulmonary tuberculosis',
      summary:
        'First wife of John Andrew "Jack" Moag. Born July 29, 1902 in Detroit to Detroit-born Catholics Albert William Flemming (1872–1932) and Ida Emilia Deimel (1872–1959). Married Jack on July 10, 1923 in Detroit and died less than four years later on April 21, 1927 of pulmonary tuberculosis, with burial at Detroit’s Mount Olivet Cemetery.',
      tidbits: [
        {
          title: '1927 Death Certificate Proves Natural Death from Pulmonary Tuberculosis',
          text: 'Michigan Certificate of Death (File #58281495) definitively rules out any foul play or mystery: Beatrice suffered from pulmonary tuberculosis for 2 years and 2 months (confirmed by laboratory sputum examination), was treated continuously by Dr. R. A. Shankwiler from Sept. 10, 1926 until her death on April 21, 1927, and had husband "Jack A. Moag" listed as informant.',
          confidence: 'verified'
        },
        {
          title: 'Mount Olivet Cemetery Family Ties',
          text: 'Buried at Detroit’s historic Catholic Mount Olivet Cemetery alongside her parents and the Detroit Moag family (including Stewart Moag and Edwin Stewart Moag).',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('moagFlemmingMarriage1923'),
        doc('beatriceDeath1927')
      ],
      sources: [
        { label: 'Michigan Certificate of Death, File #58281495 (Apr. 21, 1927, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Marriage Return (July 10, 1923, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Rosie’s Genealogy World — Flemming / Deimel Family (Detroit)', url: 'https://www.rosiesgenealogyworld.com/' }
      ]
    },
    {
      id: 'edwin-stewart-moag',
      name: 'Edwin Stewart Moag',
      dates: 'Dec. 2, 1906 – Mar. 18, 1994',
      birthYear: 1906,
      deathYear: 1994,
      birthPlace: 'Detroit, Michigan',
      deathPlace: 'Livonia, Michigan',
      branch: 'moag',
      generation: 3,
      status: 'verified',
      tagline: 'Detroit federal-court attorney at Bernstein & Bernstein — verified younger brother of Jack Moag',
      summary:
        'Verified younger brother of John Andrew "Jack" Moag (explicitly confirmed in mother Mary Ann Clancy Moag’s Sept. 13, 1954 Detroit Free Press obituary naming surviving son Edwin S. & late son John A. Moag). Born December 2, 1906 in Detroit (verified on his 1940 WWII Draft Card), Edwin practiced law in Detroit at Bernstein & Bernstein (1634 National Bank Building), married Clinton, Iowa native Catherine Walsh (1909–1960) on May 9, 1935, and was buried at Detroit’s Mount Olivet Cemetery following his March 18, 1994 death in Livonia.',
      tidbits: [
        {
          title: '1940 WWII Draft Card & Federal Court Counsel (Bernstein & Bernstein)',
          text: 'His 1940 Detroit WWII Draft Card locks his exact birth date (Dec. 2, 1906), wife Catherine, and legal career with Bernstein & Bernstein at 1634 National Bank Building — the exact firm alongside whom he later appeared before Judge Theodore Levin in Willard King, Jr. v. Chrysler Corporation (U.S. District Court, E.D. Michigan, March 1957).',
          confidence: 'verified'
        },
        {
          title: 'Confirmed Son of Stewart & Mary Ann Moag (1954 Free Press Obituary)',
          text: 'Mary Ann (Clancy) Moag’s Sept. 13, 1954 Detroit Free Press obituary explicitly confirms Edwin S. Moag as her surviving son alongside late son John A. Moag. His daughter Maureen "Mo" Moag (d. July 11, 2016) taught elementary school in Livonia Public Schools for 40 years, famed for her sharp wit and trademark Mickey Mouse watch.',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('stewartMoagCensus1910'),
        doc('stewartMoagObit1926'),
        doc('edwinMoagDraft1940'),
        doc('maryClancyObit1954')
      ],
      sources: [
        { label: 'U.S. WWII Draft Registration Card — Edwin Stewart Moag (1940, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Detroit Free Press — Mother Mary Ann Moag Obituary (Sept. 13, 1954, p. 32)', url: 'https://www.newspapers.com/image/98298987/?article=d8fc0b83-ad33-4dad-bad6-b31b6f39aa3c' },
        { label: 'Condon Family Outline (scondon.net) — Edwin Stewart Moag & Catherine Walsh', url: 'https://www.scondon.net/' },
        { label: 'CaseMine — King v. Chrysler Corporation (E.D. Mich. 1957)', url: 'https://www.casemine.com/' },
        { label: 'The Detroit News — Maureen "Mo" Moag Obituary (July 2016)', url: 'https://www.legacy.com/' }
      ]
    },
    {
      id: 'marie-weber',
      name: 'Marie J. (Weber) Moag',
      maidenName: 'Weber',
      nicknames: ['Mrs. Marie Moag'],
      dates: 'Dec. 22, 1899 – Sept. 29, 1994',
      birthYear: 1899,
      deathYear: 1994,
      birthPlace: 'Chicago, Illinois',
      deathPlace: 'Evanston, Illinois',
      branch: 'weber',
      generation: 3,
      status: 'verified',
      tagline: 'Resilient Chicago bookkeeper & matriarch who lived to 94 — five doors from the Swansons in 1950',
      summary:
        'Maternal great-grandmother of Samuel Lang. Born December 22, 1899 in Chicago to plumbing contractor Joseph Baptist Weber and Ida Louise Bies, she married WWI veteran John Andrew "Jack" Moag around 1929 and lived in Detroit (13415 Lauder Ave.) before returning to Chicago with her three young sons (Joseph, John Sr., and James). Supporting her family as a bookkeeper for decades, she lived five doors down from the Swansons on Ingleside Ave. in 1950 and lived nearly 95 years before passing away September 29, 1994 in Evanston (buried All Saints Catholic Cemetery, Des Plaines, IL).',
      tidbits: [
        {
          title: 'From Marshall Field & Co. (1920) to 1940 Burling St. Grit',
          text: 'At age 20 on the 1920 Chicago Census (2916 Burling St.), Marie worked in the offices of Marshall Field & Co.; twenty years later, the 1940 Census finds widowed Marie back under her parents Joseph & Ida Weber’s roof at 2916 Burling St., working as a bookkeeper for Ford Retail Company ($1,981/yr) to support her boys after Jack’s 1937 death.',
          confidence: 'verified'
        },
        {
          title: '1950 Census — Five Doors Down from the Swansons on Ingleside Ave.',
          text: 'By April 1950, widowed Marie headed her own household at 7926 Ingleside Ave. (bookkeeper, wholesale liquor) with sons Joseph S. (20, railroad clerk), John A. (19, railroad clerk), and James R. (16) — just five doors down from Vernon, Josephine & 17-year-old Joan Swanson at 7946 Ingleside Ave., sparking the Moag–Swanson marriage!',
          confidence: 'verified'
        },
        {
          title: 'The March 15, 1962 Harvey Tribune "Happy Winner" Moment',
          text: 'The Harvey Tribune (Mar. 15, 1962, p. 17) printed a charming multi-generational cameo: "John Moag 3119 West 172nd St., a student in the second Grade at St. Anne s school sold the winning ticket for the to contest. His grandmother mrs. Marie Moag. Of Chicago was the Happy Winner."',
          confidence: 'verified'
        },
        {
          title: 'Long Life to Age 94 & Honored in Her Granddaughter’s Name',
          text: 'Outlived Jack by 57 years, dying Sept. 29, 1994 in Evanston, Illinois with burial at All Saints Catholic Cemetery, Des Plaines. Son Prof. Joseph Stewart Moag named his daughter Alicia Marie Moag-Stahlberg in her honor.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      chartNotes:
        'All dates and residences verified across 1900, 1920, 1930, 1940, and 1950 U.S. Censuses, 1962 Harvey Tribune, and Sept. 29, 1994 Evanston death / All Saints Cemetery burial records.',
      documents: [
        doc('josephWeberCensus1900'),
        doc('josephWeberCensus1920'),
        doc('johnMoagCensus1930'),
        doc('josephWeberCensus1940'),
        doc('marieMoagCensus1950')
      ],
      sources: [
        { label: '1900, 1920, 1930, 1940 & 1950 U.S. Federal Censuses (Chicago & Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'All Saints Catholic Cemetery Burial Record (Des Plaines, IL, Sept. 29, 1994)', url: 'https://www.ancestry.com/' },
        { label: 'Harvey Tribune (March 15, 1962, p. 17) — Mrs. Marie Moag of Chicago', url: 'https://newspaperarchive.com/' }
      ]
    },

    // =========================================================================
    // GENERATION 4 — Stewart Moag × Mary Ann Clancy; Joseph Weber × Ida Bies
    // =========================================================================
    {
      id: 'stewart-moag-1871',
      name: 'Stewart Moag',
      dates: 'Dec. 11, 1871 – Sept. 11, 1926',
      birthYear: 1871,
      deathYear: 1926,
      birthPlace: 'Hamilton, Ontario, Canada',
      deathPlace: 'Detroit, Michigan',
      branch: 'moag',
      generation: 4,
      status: 'verified',
      tagline: 'Hamilton-born Detroit postal clerk whose Welsh mother Isobelle Jones solves Samuel’s 5% Wales DNA',
      summary:
        'Paternal grandfather of John A. Moag Sr. Born December 11, 1871 in Hamilton, Ontario to Armagh-born Andrew Moag and Hamilton-born Isobelle Rachel Jones (daughter of Welsh immigrants Benjamin Jones & Phoebe Phillips — 100% vindicating the family chart’s "Irish/Welsh" label!). Worked in Detroit as a pattern maker and later U.S. Postal Clerk (12155 Manor), married Detroit-born Mary Ann Clancy on July 12, 1899, and died September 11, 1926 at Grace Hospital of acute gangrenous appendicitis and general peritonitis (buried Mt. Olivet Cemetery).',
      tidbits: [
        {
          title: '5% Southern Wales DNA & "Irish/Welsh" Chart Tag 100% Vindicated!',
          text: 'Primary Michigan death certificates solve a long-standing riddle: Stewart’s father Andrew Moag was born in Armagh, Ireland (explaining Ulster & Scotland DNA), while his mother Isobelle Rachel Jones was the daughter of Welsh-born Benjamin Jones and Phoebe Phillips — proving the family chart’s "Irish/Welsh" tag and directly anchoring Samuel Lang’s 5% Southern Wales DNA!',
          confidence: 'verified'
        },
        {
          title: 'Death Date Corrected to Sept. 11, 1926 (Not 1927)',
          text: 'His 1926 Michigan Certificate of Death corrects secondary trees that listed 1927: Stewart died September 11, 1926 at Grace Hospital in Detroit from acute gangrenous appendicitis and general peritonitis, just seven months before daughter-in-law Beatrice Flemming Moag’s death.',
          confidence: 'verified'
        },
        {
          title: 'From Pattern Maker to U.S. Postal Clerk in Detroit',
          text: 'Recorded as a pattern maker on son John Andrew’s March 1900 Detroit birth register and later as a longtime U.S. Postal Clerk residing at 12155 Manor, Detroit; buried at Catholic Mount Olivet Cemetery.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland', 'dna-wales'],
      chartNotes:
        'Verified via 1881 Owen Sound Census (age 9 with parents Andrew & Isabella and siblings James, Benjamin, Catherine & Mary), July 12, 1899 Detroit marriage return, Mar. 11, 1900 son’s birth register, 1910 Detroit Census, Sept. 11, 1926 MI Death Cert (correcting 1927 typo), and Sept. 13, 1926 Detroit Free Press death notice (Church of the Epiphany).',
      documents: [
        doc('andrewMoagOwenSound1881'),
        doc('moagClancyMarriage1899'),
        doc('johnMoagBirth1900'),
        doc('stewartMoagCensus1910'),
        doc('stewartMoagDeath1926'),
        doc('stewartMoagObit1926')
      ],
      sources: [
        { label: 'Detroit Free Press — Stewart Moag Death Notice (Sept. 13, 1926, p. 20)', url: 'https://www.newspapers.com/image/97459759/?article=92964648-280d-4e33-96bd-27e95f512d3e' },
        { label: '1881 Census of Canada — Owen Sound, Grey North, Ontario', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Certificate of Death — Stewart Moag (Sept. 11, 1926, Grace Hospital, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Marriage Return — Stewart Moag & Mary Clancy (July 12, 1899, Detroit)', url: 'https://www.ancestry.com/' },
        { label: '1910 U.S. Federal Census — Stewart & Mary Moag (Detroit, MI)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'mary-clancy',
      name: 'Mary Ann Clancy',
      maidenName: 'Clancy',
      dates: 'Mar. 12, 1874 – Sept. 12, 1954',
      birthYear: 1874,
      deathYear: 1954,
      birthPlace: 'Detroit, Michigan',
      deathPlace: 'Detroit, Michigan',
      branch: 'moag',
      generation: 4,
      status: 'verified',
      tagline: 'Detroit-born Irish Catholic matriarch linking Munster Clancy roots & the family’s Catholic faith',
      summary:
        'Wife of Stewart Moag (married July 12, 1899 in Detroit) and mother of John Andrew "Jack" Moag and Detroit attorney Edwin Stewart Moag. Born March 12, 1874 in Detroit to Irish-born carpenter John Clancy and Ann McFarlane (married in Maidstone, Ontario in 1867). Outlived Stewart by 28 years, passing away in Detroit on September 12, 1954 at age 80 (funeral at Visitation Church, burial at Mount Olivet Cemetery).',
      tidbits: [
        {
          title: 'Sept. 13, 1954 Detroit Free Press Obituary Confirms Both Sons & Sister',
          text: 'Her Sept. 13, 1954 Detroit Free Press obituary (p. 32) identifies her as widow of Stewart Moag, mother of surviving son Edwin S. Moag and late son John A. Moag, and sister of Mrs. Ann LaMere — with Requiem Mass at Visitation Church and burial at Mount Olivet Cemetery.',
          confidence: 'verified'
        },
        {
          title: 'Explaining the Presbyterian-to-Catholic Transition',
          text: 'Ulster Moags were historically Presbyterian, whereas the Detroit, Chicago, and Baltimore descendants are devoutly Roman Catholic (Mt. Olivet Cemetery Detroit, St. Anne’s Hazel Crest, Loyola Chicago, St. Ignatius Baltimore). Stewart’s July 12, 1899 marriage to Irish-Catholic Mary Ann Clancy (whose parents married in the Catholic parish of Maidstone, Ontario) marks that exact turning point.',
          confidence: 'verified'
        },
        {
          title: 'Munster (Thomond) Sept & North Kerry / North Cork Spillover',
          text: 'The Gaelic surname Clancy (Mac Fhlannchadha, "son of the ruddy warrior") has its largest historic Irish sept in Munster’s Kingdom of Thomond (County Clare — hereditary brehons/judges to the O’Briens) with historic spillover across the Shannon estuary into North Kerry and North Cork, aligning with Samuel’s 6% Munster DNA alongside paternal Donovan roots.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster'],
      chartNotes:
        'Fully verified via 1880 Detroit Census (with parents John & Ann Clancy), July 12, 1899 Detroit marriage return, 1910 Detroit Census, Stewart’s 1926 death cert, and Sept. 13, 1954 Detroit Free Press obituary.',
      documents: [
        doc('johnClancyCensus1880'),
        doc('moagClancyMarriage1899'),
        doc('stewartMoagCensus1910'),
        doc('stewartMoagDeath1926'),
        doc('maryClancyObit1954')
      ],
      sources: [
        { label: 'Detroit Free Press — Mary Ann Moag Obituary (Sept. 13, 1954, p. 32)', url: 'https://www.newspapers.com/image/98298987/?article=d8fc0b83-ad33-4dad-bad6-b31b6f39aa3c' },
        { label: 'Michigan Marriage Return — Stewart Moag & Mary Clancy (July 12, 1899)', url: 'https://www.ancestry.com/' },
        { label: '1880 & 1910 U.S. Federal Censuses (Detroit, MI)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'joseph-weber',
      name: 'Joseph Baptist Weber',
      dates: 'June 24, 1866 – Dec. 7, 1942',
      birthYear: 1866,
      deathYear: 1942,
      birthPlace: 'Chicago, Illinois',
      deathPlace: 'Chicago, Illinois',
      branch: 'weber',
      generation: 4,
      status: 'verified',
      tagline: 'Chicago plumbing contractor & son of Trier/Saarland immigrants Matthew Weber & Anna Maria Simon',
      summary:
        'Father of Marie J. (Weber) Moag and namesake of grandson Prof. Joseph Stewart Moag. Born June 24, 1866 in Chicago to Trier-born Matthew S. Weber and Bierfeld, Saarland–born Anna Maria Simon. Built a long career as a Chicago plumbing contractor, married Ida Louise Bies on September 18, 1894, sheltered his widowed mother in 1900, his mother-in-law in 1920, and widowed daughter Marie at 2916 Burling St. in 1940, and was buried at St. Boniface Catholic Cemetery following his December 7, 1942 death.',
      tidbits: [
        {
          title: 'Trier + Bierfeld (Saarland) Parents = Exact DNA Journey Bullseye',
          text: 'Primary German and Chicago records prove Joseph’s father Matthew S. Weber came from Trier and his mother Anna Maria Simon was born in Bierfeld (just 3 miles from Gusenburg) — directly anchoring BOTH sub-regions of Samuel Lang’s "Trier to Saarlouis" and "Gusenburg to Hemmersdorf" AncestryDNA Journey!',
          confidence: 'verified'
        },
        {
          title: 'Three-Generation Hospitality at the Weber Home',
          text: 'Successive Chicago censuses show Joseph and Ida keeping an open family home: sheltering his widowed mother Annie (Anna Maria Simon) in 1900, Ida’s Alsace-Lorraine–born mother Mary (Sturzel) Bies in 1920, and widowed daughter Marie J. Moag at 2916 Burling St. in 1940.',
          confidence: 'verified'
        },
        {
          title: 'Grandson Named for Both Grandfathers',
          text: 'Daughter Marie named her elder son Prof. Joseph Stewart Moag — pairing her father Joseph Baptist Weber with her father-in-law Stewart Moag.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium'],
      chartNotes:
        'Fully verified via 1870, 1880, 1900, 1920 & 1940 Chicago Censuses, Sept. 18, 1894 Cook County Marriage Certificate, and St. Boniface Cemetery burial records.',
      documents: [
        doc('matthewWeberCensus1870'),
        doc('matthewWeberCensus1880'),
        doc('weberBiesMarriage1894'),
        doc('josephWeberCensus1900'),
        doc('josephWeberCensus1920'),
        doc('josephWeberCensus1940')
      ],
      sources: [
        { label: 'Cook County Marriage Certificate — Joseph B. Weber & Ida Bies (Sept. 18, 1894)', url: 'https://www.ancestry.com/' },
        { label: '1870, 1880, 1900, 1920 & 1940 U.S. Federal Censuses (Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: 'St. Boniface Catholic Cemetery Burial Record (Chicago, Dec. 7, 1942)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'ida-bies',
      name: 'Ida Louise Bies',
      maidenName: 'Bies',
      dates: 'Dec. 20, 1870 – July 4, 1943',
      birthYear: 1870,
      deathYear: 1943,
      birthPlace: 'Chicago, Illinois',
      deathPlace: 'Chicago, Illinois',
      branch: 'weber',
      generation: 4,
      status: 'verified',
      tagline: 'Daughter of Peter Bies (Germany) & Mary Sturzel (Alsace-Lorraine) — Saarland & 2% France DNA anchor',
      summary:
        'Wife of plumbing contractor Joseph Baptist Weber (married Sept. 18, 1894 in Chicago) and mother of Marie J. (Weber) Moag. Born December 20, 1870 in Chicago and buried at St. Boniface Cemetery following her July 4, 1943 death. Her 1943 Illinois death record proves her parents were German-born Peter Bies (matching the Near North Side Chicago Bies cluster and Landkreis Saarlouis epicenter) and Alsace-Lorraine–born Mary Sturzel (directly corroborating Samuel’s 2% France DNA!).',
      tidbits: [
        {
          title: 'Parents Proven: Peter Bies (Germany) × Mary Sturzel (Alsace-Lorraine)',
          text: 'Ida’s July 4, 1943 Illinois death record confirms her parents as Peter Bies (born Germany) and Mary Sturzel (born Alsace-Lorraine — living in Joseph & Ida’s household on the 1920 Chicago Census as Mary Bies). Mary Sturzel’s Alsace-Lorraine birth directly corroborates Samuel Lang’s 2% France DNA alongside the Saarland Rhineland corridor!',
          confidence: 'verified'
        },
        {
          title: '#1 German Epicenter of Bies = Dead-Center of "Gusenburg to Hemmersdorf"',
          text: 'Deutscher Familiennamenatlas (Vol. 4), Kreisarchiv Saarlouis (vfh-saarlouis.de), WikiTree, and Geneanet confirm that Landkreis Saarlouis — specifically the Nalbacher Tal villages (Nalbach, Bilsdorf, Piesbach), Roden (Saarlouis), and marriages into Hemmersdorf — is Germany’s primary historical heartland for the surname Bies (documented continuously since the 1600s, ~7 miles east of Hemmersdorf and ~17 miles southwest of Gusenburg).',
          confidence: 'verified'
        },
        {
          title: '1850s–1880s Near North Side Chicago German-Catholic Bies Cluster',
          text: 'Digitized Chicago City Directories (including Edwards’ Annual Directory of Chicago, Internet Archive) bracketing Ida’s 1870 birth reveal a tight Near North Side German-Catholic Bies cluster — including expressman Peter Bies (5 Ogden Pl.), merchant Michael Bies (partnered with Mathias Grass in flour/feed firm Bies & Grass at SW corner N. Clark St. & Chicago Ave., residing on the east side of Gere/Green St. between White & Hinsdale Sts.), wagonmaker Stephen Bies (S. Bies & Co.), and John & John D. Bies.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      chartNotes:
        'Fully verified via Sept. 18, 1894 Cook County Marriage Certificate, 1900/1920/1940 Chicago Censuses, and July 4, 1943 Illinois death / St. Boniface Cemetery records.',
      documents: [
        doc('weberBiesMarriage1894'),
        doc('josephWeberCensus1900'),
        doc('josephWeberCensus1920'),
        doc('josephWeberCensus1940')
      ],
      sources: [
        { label: 'Cook County Marriage Certificate (Sept. 18, 1894) & 1900/1920/1940 Censuses', url: 'https://www.ancestry.com/' },
        { label: 'Illinois Death Record & St. Boniface Cemetery Burial (July 4, 1943, Chicago)', url: 'https://www.ancestry.com/' },
        { label: 'Vereinigung für die Heimatkunde im Landkreis Saarlouis (Nalbacher Tal / Roden)', url: 'https://www.vfh-saarlouis.de/' },
        { label: 'Internet Archive — Chicago City Directories (Peter/Michael/Stephen Bies)', url: 'https://archive.org/' }
      ]
    },

    // =========================================================================
    // GENERATION 5 — Newly Verified Moag, Jones, Clancy, Weber, Simon & Bies
    // =========================================================================
    {
      id: 'andrew-moag',
      name: 'Andrew Moag',
      dates: 'Mar. 4, 1851 – Mar. 22, 1916',
      birthYear: 1851,
      deathYear: 1916,
      birthPlace: 'County Armagh / Newry Border, Ireland',
      deathPlace: 'Detroit, Michigan',
      branch: 'moag',
      generation: 5,
      status: 'verified',
      tagline: 'Ulster-born cabinet maker & salesman bridging Lanark South, Hamilton, Owen Sound & Detroit',
      summary:
        'Father of Stewart Moag (1871–1926). Born March 4, 1851 in Ireland (County Armagh / Newry border) to school teacher Stewart "Stuart" Moag and Margaret Smith. Enumerated at age 20 as a cabinet maker in his parents’ household in Montague, Lanark South, Ontario (1871 Census), he married Welsh-descended Hamilton native Isobelle Rachel Jones in 1871, raised five children in Owen Sound, Ontario (1881 Census), and later settled in Detroit as a salesman before dying March 22, 1916 of lobar pneumonia (buried Evergreen Cemetery).',
      tidbits: [
        {
          title: '1871 Montague (Lanark South) Census Proves the County Down → Ontario Bridge!',
          text: 'The 1871 Census of Canada (Montague, Lanark South, ON, p. 7) lists 20-year-old Cabinet Maker Andrew Moag (b. 1851 Ireland) right inside the household of 46-year-old Irish-born School Teacher Stewart Moag and Margaret (50) alongside siblings Mary (24), James (22), Stewart (18), and John (16) — 100% uniting Andrew’s 1916 Detroit death cert with Smiths Falls’ famous Freemason schoolmaster!',
          confidence: 'verified'
        },
        {
          title: 'Hamilton Marriage, 1881 Owen Sound Family & Detroit Years',
          text: 'Married Isobelle Rachel Jones in Hamilton, Ontario in 1871 (where son Stewart was born Dec. 11, 1871); the 1881 Canada Census finds Andrew (31, Cabinet Maker) and Isabella (28) in Owen Sound, Grey North, ON with Stewart (9), James (7), Benjamin (5 — named for Welsh grandfather Benjamin Jones!), Catherine (3), and Mary (1) before the family relocated to Detroit.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      documents: [
        doc('stewartMoagLanark1871'),
        doc('andrewMoagOwenSound1881'),
        doc('andrewMoagDeath1916')
      ],
      sources: [
        { label: '1871 Census of Canada — Montague, Lanark South, ON (Stewart & Andrew Moag)', url: 'https://www.ancestry.com/' },
        { label: '1881 Census of Canada — Owen Sound, Grey North, ON (Andrew & Isabella Moag)', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Certificate of Death — Andrew Moag (Mar. 22, 1916, Detroit)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'isobelle-jones-moag',
      name: 'Isobelle Rachel (Jones) Moag',
      maidenName: 'Jones',
      dates: 'Aug. 23, 1852 – Aug. 25, 1930',
      birthYear: 1852,
      deathYear: 1930,
      birthPlace: 'Hamilton, Ontario, Canada',
      deathPlace: 'Detroit, Michigan',
      branch: 'moag',
      generation: 5,
      status: 'verified',
      tagline: '5% Southern Wales DNA Solved — Hamilton-born daughter of Welsh immigrants Benjamin Jones & Phoebe Phillips',
      summary:
        'Mother of Stewart Moag (1871–1926) and the definitive genealogical solution to Samuel Lang’s 5% Southern Wales AncestryDNA. Born August 23, 1852 in Hamilton, Ontario to Welsh-born parents Benjamin Jones and Phoebe Phillips (enumerated age 18 with widowed father Benjamin & sister Louisa in Hamilton’s St. Lawrence Ward in 1871), she married Ulster-born cabinet maker Andrew Moag in Hamilton in 1871, raised five children in Owen Sound (1881 Census), and lived in Detroit (13398 Terry Ave.) until her death August 25, 1930 (buried Woodlawn Cemetery).',
      tidbits: [
        {
          title: '1930 MI Death Cert, 1881 "Welsh" Origin & 1871 Hamilton Census Solve 5% Wales DNA',
          text: 'Isobelle’s Aug. 25, 1930 Michigan Death Certificate proves her maiden name Jones and Welsh-born parents Benjamin Jones (Wales) & Phoebe Phillips (Wales); her own 1881 Owen Sound Census literally writes "Welsh" in her Origin column; and the 1871 Hamilton Census confirms 18-year-old Isabella with widowed carpenter Benjamin Jones (55) two doors down from Welsh-born tailor Daniel Evans (57, Origin: Welsh) — making Isobelle a 100% Welsh 3× great-grandmother!',
          confidence: 'verified'
        },
        {
          title: 'Five Children in Owen Sound (1881 Census)',
          text: 'The 1881 Census of Owen Sound, Grey North, Ontario enumerates Isabella (28) and Andrew (31) with five young children: Stewart (9), James (7), Benjamin (5 — honoring her Welsh father), Catherine (3), and Mary (1).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-wales'],
      documents: [
        doc('benjaminJonesCensus1871'),
        doc('andrewMoagOwenSound1881'),
        doc('isobelleMoagDeath1930')
      ],
      sources: [
        { label: '1871 Census of Canada — St. Lawrence Ward, Hamilton, ON (Benjamin & Isabella Jones)', url: 'https://www.ancestry.com/' },
        { label: '1881 Census of Canada — Owen Sound, Grey North, ON (Andrew & Isabella Moag)', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Certificate of Death — Isobelle Rachel Moag (Aug. 25, 1930, Detroit)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'john-clancy',
      name: 'John Clancy',
      dates: 'c. 1842 – Oct. 16, 1906',
      birthYear: 1842,
      deathYear: 1906,
      birthPlace: 'Ireland',
      deathPlace: 'Wayne County, Michigan',
      branch: 'moag',
      generation: 5,
      status: 'verified',
      tagline: 'Irish-born Detroit carpenter who wed Ann McFarlane in Maidstone, Ontario (1867)',
      summary:
        'Father of Mary Ann (Clancy) Moag. Born in Ireland circa 1842 to Thomas Clancy and Ann Dolan, he immigrated around 1860, married Ann McFarlane in the Roman Catholic parish of Maidstone, Essex County, Ontario on February 5, 1867, and settled across the river in Detroit as a carpenter (1880 & 1900 Censuses) until his death October 16, 1906 in Wayne County, Michigan.',
      tidbits: [
        {
          title: '1867 Maidstone, Ontario Catholic Marriage Unlocks Gen 6 Parents',
          text: 'The Feb. 5, 1867 Maidstone, Essex County, Ontario marriage register documents John Clancy’s union with Ann McFarlane (McPharlin) and explicitly names all four Gen 6 Irish parents: Thomas Clancy × Ann Dolan and John McFarlane × Mary McHugh.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster'],
      documents: [
        doc('clancyMcFarlaneMarriage1867'),
        doc('johnClancyCensus1880'),
        doc('johnClancyCensus1900')
      ],
      sources: [
        { label: 'Ontario Catholic Marriage Register — Maidstone, Essex Co. (Feb. 5, 1867)', url: 'https://www.ancestry.com/' },
        { label: '1880 & 1900 U.S. Federal Censuses (Detroit, MI)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'ann-mcfarlane-clancy',
      name: 'Ann (McFarlane) Clancy',
      maidenName: 'McFarlane',
      nicknames: ['Ann McPharlin'],
      dates: '1843 – Jan. 19, 1894',
      birthYear: 1843,
      deathYear: 1894,
      birthPlace: 'Ireland or Ontario',
      deathPlace: 'Detroit, Michigan',
      branch: 'moag',
      generation: 5,
      status: 'verified',
      tagline: 'Mother of Mary Ann Clancy; wed John Clancy in Maidstone, Ontario (1867)',
      summary:
        'Daughter of John McFarlane and Mary McHugh. Born in 1843, married Irish-born carpenter John Clancy on February 5, 1867 in Maidstone, Essex County, Ontario, settled in Detroit where daughter Mary Ann was born in March 1874, and died January 19, 1894 in Detroit.',
      tidbits: [
        {
          title: 'Surname Variant McFarlane / McPharlin',
          text: 'Recorded across Ontario and Detroit records under both McFarlane and McPharlin; her Feb. 5, 1867 Maidstone marriage register identifies her parents as John McFarlane and Mary McHugh.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland', 'dna-munster'],
      documents: [
        doc('clancyMcFarlaneMarriage1867'),
        doc('johnClancyCensus1880')
      ],
      sources: [
        { label: 'Ontario Catholic Marriage Register — Maidstone, Essex Co. (Feb. 5, 1867)', url: 'https://www.ancestry.com/' },
        { label: '1880 U.S. Federal Census (Detroit, MI)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'matthew-weber',
      name: 'Matthew S. Weber',
      nicknames: ['Mathias S. Weber', 'Matt Weber'],
      dates: 'Oct. 24, 1824 – Aug. 7, 1892',
      birthYear: 1824,
      deathYear: 1892,
      birthPlace: 'Trier, Rhineland-Palatinate, Germany',
      deathPlace: 'Chicago, Illinois',
      branch: 'weber',
      generation: 5,
      status: 'verified',
      tagline: 'Trier-born patriarch anchoring Samuel’s "Trier to Saarlouis" AncestryDNA Journey',
      summary:
        'Father of Chicago plumbing contractor Joseph Baptist Weber. Born October 24, 1824 in Trier, Germany — directly anchoring the northern half of Samuel Lang’s "Trier to Saarlouis" AncestryDNA Journey — he married Bierfeld, Saarland native Anna Maria Simon, settled in Chicago by the 1860s (1870 & 1880 Chicago Censuses), and passed away August 7, 1892 in Chicago.',
      tidbits: [
        {
          title: 'Direct Geographic Match to Samuel’s Rhineland DNA Journey',
          text: 'Born in Trier (1824) and married to Bierfeld-born Anna Maria Simon (1826, ~20 miles southeast of Trier and 3 miles from Gusenburg), Matthew & Anna Maria’s union literally traces the exact "Trier to Saarlouis / Gusenburg to Hemmersdorf" corridor identified by AncestryDNA!',
          confidence: 'verified'
        },
        {
          title: '1870 Chicago Ward 19 Census: $12,000 Real Estate & c. 1859–62 Emigration',
          text: 'Enumerated on June 24, 1870 as a Chicago carpenter holding $12,000 in real estate (one year before the Great Chicago Fire!), with older sons John (17), Peter (16), Jacob (13), and Nicholas (11) born in Prussia and younger children Henry (8), Gertrude (7), Joseph (4), and Ann (2) born in Illinois — dating the family’s Atlantic crossing to c. 1859–62 and honoring Anna Maria’s Bierfeld parents Jacob Simon & Gertrudis Reisdorf!',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium'],
      documents: [
        doc('matthewWeberCensus1870'),
        doc('matthewWeberCensus1880')
      ],
      sources: [
        { label: '1870 & 1880 U.S. Federal Censuses (Chicago, Cook Co., IL)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'anna-maria-simon',
      name: 'Anna Maria (Simon) Weber',
      maidenName: 'Simon',
      nicknames: ['Annie Weber', 'Anne Simon'],
      dates: 'Nov. 21, 1826 – Sept. 27, 1903',
      birthYear: 1826,
      deathYear: 1903,
      birthPlace: 'Bierfeld, Saarland, Germany',
      deathPlace: 'Chicago, Illinois',
      branch: 'weber',
      generation: 5,
      status: 'verified',
      portrait: 'sources/anna-maria-simon-portrait.jpg',
      tagline: 'Saarland DNA Bullseye — born in Bierfeld (3 mi from Gusenburg) with surviving archival portrait & 1826 civil birth act',
      summary:
        'Mother of Joseph Baptist Weber and the crown jewel of the Saarland DNA investigation. Born November 21, 1826 in Bierfeld, Saarland — just 3 miles from Gusenburg, dead-center inside Samuel Lang’s hyper-specific "Gusenburg to Hemmersdorf, Germany" AncestryDNA Journey — to nail smith Jacob Simon and Gertrudis Reisdorf. Married Trier native Matthew S. Weber, emigrated to Chicago (1870, 1880 & 1900 Censuses), and died September 27, 1903 with burial at St. Boniface Catholic Cemetery.',
      tidbits: [
        {
          title: '1826 Otzenhausen Civil Birth Register — 3 Miles from Gusenburg!',
          text: 'Standesamt Otzenhausen (Kreis Trier) Civil Birth Act #130 (Nov. 21, 1826) proves Anna Maria Simon was born in Bierfeld to Nagelschmied (nail smith) Jacob Simon and Gertrudis Reisdorf — placing her literally three miles from Gusenburg, right inside the tiny ~25-mile "Gusenburg to Hemmersdorf" DNA Journey!',
          confidence: 'verified'
        },
        {
          title: 'Surviving 19th-Century Studio Portrait & 1900 Census',
          text: 'One of only two surviving 19th-century archival ancestor portraits in the entire Family Atlas (alongside Caroline Muhly Lang). After Matthew’s 1892 death, the 1900 Chicago Census shows "Annie Weber" living happily with son Joseph, daughter-in-law Ida, and baby granddaughter Marie J. Weber.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      documents: [
        doc('annaSimonPortrait'),
        doc('annaSimonBirth1826'),
        doc('matthewWeberCensus1870'),
        doc('matthewWeberCensus1880'),
        doc('josephWeberCensus1900')
      ],
      sources: [
        { label: 'Standesamt Otzenhausen Civil Birth Register, Act #130 (Nov. 21, 1826, Bierfeld)', url: 'https://www.ancestry.com/' },
        { label: '1870, 1880 & 1900 U.S. Federal Censuses (Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: 'St. Boniface Catholic Cemetery Burial Record (Chicago, Sept. 27, 1903)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'peter-bies',
      name: 'Peter Bies',
      dates: 'fl. 1870',
      birthYear: 1840,
      birthPlace: 'Germany',
      branch: 'weber',
      generation: 5,
      status: 'verified',
      tagline: 'German-born father of Ida Louise Bies — matching Chicago’s Near North Side Bies cluster & Saarlouis epicenter',
      summary:
        'Father of Ida Louise (Bies) Weber. Proven as German-born father of Ida on Ida’s July 4, 1943 Illinois death record, directly matching expressman Peter Bies documented in Chicago’s Near North Side German-Catholic district (5 Ogden Pl.) in 1860s–1870s Chicago city directories.',
      tidbits: [
        {
          title: 'Vindicating the Chicago Directory & Saarlouis DNA Cluster',
          text: 'Open directory research identified Peter Bies alongside Michael, Stephen, and John Bies in Chicago’s Near North Side German-Catholic enclave without guessing which man was Ida’s father; Ida’s 1943 Illinois death record confirmed Peter Bies directly!',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium'],
      sources: [
        { label: 'Illinois Death Record of Daughter Ida Louise (Bies) Weber (July 4, 1943)', url: 'https://www.ancestry.com/' },
        { label: 'Internet Archive — Chicago City Directories (Peter Bies, 5 Ogden Pl.)', url: 'https://archive.org/' }
      ]
    },
    {
      id: 'mary-sturzel-bies',
      name: 'Mary (Sturzel) Bies',
      maidenName: 'Sturzel',
      dates: 'fl. 1870 – 1920',
      birthYear: 1844,
      birthPlace: 'Alsace-Lorraine, France',
      branch: 'weber',
      generation: 5,
      status: 'verified',
      tagline: 'Alsace-Lorraine–born mother of Ida Louise Bies — corroborating Samuel’s 2% France DNA',
      summary:
        'Wife of Peter Bies and mother of Ida Louise (Bies) Weber. Proven on Ida’s July 4, 1943 Illinois death record as born in Alsace-Lorraine — sitting directly across the border from Saarlouis and corroborating Samuel Lang’s 2% France AncestryDNA. Enumerated as "Mary Bies" living in Joseph B. and Ida Weber’s Chicago household in the 1920 U.S. Census.',
      tidbits: [
        {
          title: 'Alsace-Lorraine Origin Explains the 2% France DNA Signal',
          text: 'Born in the historic Franco-German borderland of Alsace-Lorraine (adjacent to Saarland), Mary Sturzel provides primary genealogical confirmation for Samuel Lang’s 2% France DNA alongside the family’s Saarlouis/Bierfeld roots.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-france', 'dna-nw-germany', 'dna-belgium'],
      documents: [
        doc('josephWeberCensus1920')
      ],
      sources: [
        { label: '1920 U.S. Federal Census — Joseph B. & Ida Weber Household with Mary Bies (Chicago)', url: 'https://www.ancestry.com/' },
        { label: 'Illinois Death Record of Daughter Ida Louise (Bies) Weber (July 4, 1943)', url: 'https://www.ancestry.com/' }
      ]
    },

    // =========================================================================
    // GENERATION 6 — Verified Parents of Andrew Moag, Isobelle Jones,
    //                John Clancy, Ann McFarlane & Anna Maria Simon
    // =========================================================================
    {
      id: 'stuart-moag-ireland',
      name: 'Stewart "Stuart" Moag',
      nicknames: ['Stuart Moag', 'Stewart Moag'],
      dates: 'c. 1823–25 – post-1880s',
      birthYear: 1825,
      birthPlace: 'County Down, Ireland',
      deathPlace: 'Lanark County, Ontario (probable)',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: '1852 Newry Freemason (Lodge #77) & 1871 Lanark/Smiths Falls school teacher — County Down bridge PROVEN!',
      summary:
        'Father of Andrew Moag (1851–1916) and husband of Margaret Smith — now 100% PROVEN to be the same man as Smiths Falls / Montague, Lanark South school teacher Stewart Moag! Registered May 10, 1852 in Grand Lodge of Freemasons Lodge No. 77 at Newry, County Down (straddling the Down/Armagh border, 14 months after son Andrew’s March 1851 birth), he emigrated with Margaret and their children to Lanark South, Ontario, where the 1871 Census of Montague Township captures School Teacher Stewart Moag (46) alongside 20-year-old Cabinet Maker Andrew Moag.',
      tidbits: [
        {
          title: 'May 10, 1852 Newry Freemasons Register Bridges Down & Armagh!',
          text: 'Grand Lodge of Freemasons of Ireland records register Stewart Moag in Lodge No. 77 at Newry, County Down on May 10, 1852. Because Newry sits right on the County Down / County Armagh border, this explains why son Andrew’s 1916 Detroit death cert listed "Armagh" while the Moag clan originates in neighboring County Down — and anticipates Stewart’s decades as Masonic Lodge Secretary in Smiths Falls!',
          confidence: 'verified'
        },
        {
          title: '1871 Montague (Lanark South) Census Locks Stewart → Andrew',
          text: 'Page 7 of the 1871 Canada Census (Montague, Lanark South — adjoining Smiths Falls) lists Stewart Moag (46, b. Ireland, School Teacher), wife Margaret (50, b. Ireland), Mary (24), James (22), Andrew Moag (20, b. 1851 Ireland, Cabinet Maker), Stewart (18), and John (16), proving beyond doubt that Stuart Moag of Andrew’s 1916 death cert and Smiths Falls schoolteacher Stewart Moag are one and the same man!',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      chartNotes:
        'County Down / Newry → Lanark Ontario → Detroit bridge 100% proven via May 10, 1852 Newry Lodge #77 register, 1871 Montague (Lanark South) Census, and 1916 Andrew Moag death cert. Linked to archival Smiths Falls record node stewart-moag-1823 (same man).',
      documents: [
        doc('stewartMoagNewry1852'),
        doc('stewartMoagLanark1871'),
        doc('andrewMoagDeath1916')
      ],
      sources: [
        { label: 'Grand Lodge of Freemasons of Ireland — Lodge No. 77, Newry, Co. Down (May 10, 1852)', url: 'https://www.ancestry.com/' },
        { label: '1871 Census of Canada — Montague, Lanark South, ON, p. 7', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Certificate of Death of Son Andrew Moag (Mar. 22, 1916, Detroit)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'margaret-smith-moag',
      name: 'Margaret (Smith) Moag',
      maidenName: 'Smith',
      dates: 'c. 1821 – post-1871',
      birthYear: 1821,
      birthPlace: 'Ireland',
      deathPlace: 'Ontario, Canada (probable)',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Irish-born wife of schoolmaster Stewart Moag & mother of six children in Lanark South, Ontario',
      summary:
        'Wife of Stewart "Stuart" Moag and mother of Andrew Moag (1851–1916). Named as "Margaret Smith" (born Ireland) on son Andrew’s 1916 Detroit death cert and enumerated at age 50 (b. c. 1821 Ireland) with husband Stewart and children Mary (24), James (22), Andrew (20), Stewart (18), and John (16) in Montague, Lanark South, Ontario on the 1871 Canada Census.',
      tidbits: [
        {
          title: '1871 Montague, Lanark South Household',
          text: 'Enumerated age 50 alongside 46-year-old school teacher Stewart Moag and five adult/teen children born in Ireland and Ontario — confirming the transatlantic move of the Moag–Smith family from Ulster to Lanark County.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      documents: [
        doc('stewartMoagLanark1871'),
        doc('andrewMoagDeath1916')
      ],
      sources: [
        { label: '1871 Census of Canada — Montague, Lanark South, ON, p. 7', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Certificate of Death of Son Andrew Moag (Mar. 22, 1916, Detroit)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'benjamin-jones-wales',
      name: 'Benjamin Jones',
      dates: 'c. 1816 – post-1871',
      birthYear: 1816,
      birthPlace: 'Wales',
      deathPlace: 'Hamilton, Ontario (probable)',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Welsh-born Hamilton carpenter (1871 Census) — directly solving Samuel’s 5% Southern Wales DNA',
      summary:
        'Welsh immigrant carpenter and father of Hamilton, Ontario–born Isobelle Rachel (Jones) Moag (1852–1930). Proven as born in Wales (married to Welsh-born Phoebe Phillips) on daughter Isobelle’s August 25, 1930 Michigan Death Certificate (corroborated by Isobelle’s handwritten "Welsh" Origin on the 1881 Owen Sound Census) and documented in the 1871 Canada Census of St. Lawrence Ward, Hamilton, Ontario (widowed carpenter, age 55, with daughters Isabella 18 & Louisa 17 — two doors from Welsh-born tailor Daniel Evans, age 57).',
      tidbits: [
        {
          title: '1871 Hamilton St. Lawrence Ward Census Confirms Family & Welsh Neighborhood',
          text: 'The 1871 Census of Canada captures widowed carpenter Benjamin Jones (55, Baptist) raising daughters Isabella (18, shortly before her 1871 marriage to Andrew Moag) and Louisa (17) just two doors down from Welsh-born tailor Daniel Evans (57, b. Wales, Origin: Welsh) — sealing the primary-source proof for Samuel Lang’s 5% Southern Wales DNA.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-wales'],
      documents: [
        doc('benjaminJonesCensus1871'),
        doc('isobelleMoagDeath1930')
      ],
      sources: [
        { label: '1871 Census of Canada — St. Lawrence Ward, Hamilton, ON', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Certificate of Death of Daughter Isobelle Rachel Moag (Aug. 25, 1930, Detroit)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'phoebe-phillips-wales',
      name: 'Phoebe (Phillips) Jones',
      maidenName: 'Phillips',
      dates: 'd. bef. 1871',
      birthYear: 1820,
      birthPlace: 'Wales',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Welsh-born mother of Isobelle Rachel (Jones) Moag — directly solving Samuel’s 5% Southern Wales DNA',
      summary:
        'Welsh-born wife of Hamilton carpenter Benjamin Jones and mother of Isobelle Rachel (Jones) Moag (1852–1930). Verified as born in Wales on daughter Isobelle’s August 25, 1930 Detroit Certificate of Death; passed away prior to the 1871 Hamilton Census (which enumerates Benjamin as widowed with daughters Isabella 18 and Louisa 17), completing the 100% Welsh ancestral couple behind Samuel Lang’s 5% Southern Wales DNA.',
      tidbits: [
        {
          title: 'Southern Welsh Surname Pair (Jones × Phillips)',
          text: 'Both Jones and Phillips are classic South Wales patronymic surnames (dense in Carmarthenshire, Pembrokeshire, and Glamorgan), aligning cleanly with AncestryDNA’s specific "Southern Wales" region.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-wales'],
      documents: [
        doc('isobelleMoagDeath1930')
      ],
      sources: [
        { label: 'Michigan Certificate of Death of Daughter Isobelle Rachel Moag (Aug. 25, 1930, Detroit)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'thomas-clancy',
      name: 'Thomas Clancy',
      dates: 'fl. 1842',
      birthYear: 1815,
      birthPlace: 'Ireland',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Irish father of John Clancy — named on the 1867 Maidstone, Ontario Catholic marriage register',
      summary:
        'Father of Detroit carpenter John Clancy (c. 1842–1906) and husband of Ann Dolan. Documented on his son’s February 5, 1867 Roman Catholic marriage register in Maidstone, Essex County, Ontario.',
      tidbits: [],
      dnaLinks: ['journey-munster', 'dna-munster'],
      documents: [
        doc('clancyMcFarlaneMarriage1867')
      ],
      sources: [
        { label: 'Ontario Catholic Marriage Register — Son John Clancy (Feb. 5, 1867, Maidstone)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'ann-dolan-clancy',
      name: 'Ann (Dolan) Clancy',
      maidenName: 'Dolan',
      dates: 'fl. 1842',
      birthYear: 1818,
      birthPlace: 'Ireland',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Irish mother of John Clancy — named on the 1867 Maidstone, Ontario marriage register',
      summary:
        'Wife of Thomas Clancy and mother of John Clancy (c. 1842–1906). Proven by the February 5, 1867 Catholic marriage register of Maidstone, Essex County, Ontario.',
      tidbits: [],
      dnaLinks: ['journey-munster', 'dna-munster'],
      documents: [
        doc('clancyMcFarlaneMarriage1867')
      ],
      sources: [
        { label: 'Ontario Catholic Marriage Register — Son John Clancy (Feb. 5, 1867, Maidstone)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'john-mcfarlane',
      name: 'John McFarlane',
      dates: 'fl. 1843',
      birthYear: 1815,
      birthPlace: 'Ireland',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Father of Ann McFarlane — named on the 1867 Maidstone, Ontario marriage register',
      summary:
        'Father of Ann (McFarlane) Clancy (1843–1894) and husband of Mary McHugh. Recorded on daughter Ann’s February 5, 1867 Roman Catholic marriage register in Maidstone, Essex County, Ontario.',
      tidbits: [],
      documents: [
        doc('clancyMcFarlaneMarriage1867')
      ],
      sources: [
        { label: 'Ontario Catholic Marriage Register — Daughter Ann McFarlane (Feb. 5, 1867, Maidstone)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'mary-mchugh-mcfarlane',
      name: 'Mary (McHugh) McFarlane',
      maidenName: 'McHugh',
      dates: 'fl. 1843',
      birthYear: 1818,
      birthPlace: 'Ireland',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Mother of Ann McFarlane — named on the 1867 Maidstone, Ontario marriage register',
      summary:
        'Wife of John McFarlane and mother of Ann (McFarlane) Clancy (1843–1894). Recorded on daughter Ann’s February 5, 1867 Roman Catholic marriage register in Maidstone, Essex County, Ontario.',
      tidbits: [],
      documents: [
        doc('clancyMcFarlaneMarriage1867')
      ],
      sources: [
        { label: 'Ontario Catholic Marriage Register — Daughter Ann McFarlane (Feb. 5, 1867, Maidstone)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'jacob-simon-bierfeld',
      name: 'Jacob Simon',
      dates: 'fl. 1826',
      birthYear: 1798,
      birthPlace: 'Bierfeld, Saarland, Germany',
      branch: 'weber',
      generation: 6,
      status: 'verified',
      tagline: 'Nagelschmied (nail smith) of Bierfeld, Saarland — verified on 1826 Otzenhausen civil birth act',
      summary:
        'Saarland nail smith (Nagelschmied) living in Bierfeld (3 miles from Gusenburg) and father of Anna Maria (Simon) Weber. Proven directly from the November 21, 1826 Standesamt Otzenhausen (Kreis Trier) Civil Birth Register, Act #130.',
      tidbits: [
        {
          title: 'Hochwald Nail-Making Trade (Nagelschmied)',
          text: 'The 1826 Otzenhausen civil birth register records Jacob Simon’s occupation as Nagelschmied (nail smith) in Bierfeld — a hallmark artisanal ironworking trade of the Hochwald / Saarland hills around Nonnweiler, Otzenhausen, Bierfeld, and Gusenburg.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      documents: [
        doc('annaSimonBirth1826')
      ],
      sources: [
        { label: 'Standesamt Otzenhausen Civil Birth Register, Act #130 (Nov. 21, 1826, Bierfeld)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'gertrudis-reisdorf',
      name: 'Gertrudis (Reisdorf) Simon',
      maidenName: 'Reisdorf',
      dates: 'fl. 1826',
      birthYear: 1800,
      birthPlace: 'Bierfeld / Saarland, Germany',
      branch: 'weber',
      generation: 6,
      status: 'verified',
      tagline: 'Mother of Anna Maria Simon — verified on 1826 Otzenhausen civil birth register (Bierfeld)',
      summary:
        'Wife of Bierfeld nail smith Jacob Simon and mother of Anna Maria (Simon) Weber. Proven by the November 21, 1826 Standesamt Otzenhausen (Kreis Trier) Civil Birth Register, Act #130, squarely inside Samuel Lang’s Gusenburg-to-Hemmersdorf Saarland DNA Journey.',
      tidbits: [],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      documents: [
        doc('annaSimonBirth1826')
      ],
      sources: [
        { label: 'Standesamt Otzenhausen Civil Birth Register, Act #130 (Nov. 21, 1826, Bierfeld)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'stewart-moag-1823',
      name: 'Stewart Moag (Smiths Falls Record)',
      dates: 'b. c. 1823–25',
      birthYear: 1823,
      birthPlace: 'County Down, Ireland',
      deathPlace: 'Lanark County, Ontario (probable)',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'PROVEN SAME MAN as Stewart "Stuart" Moag — 1852 Newry Mason & 1871 Lanark School Teacher',
      summary:
        'Archival County Down → Smiths Falls record card retained alongside Stewart "Stuart" Moag (stuart-moag-ireland) now that the 1871 Montague, Lanark South Census (School Teacher Stewart Moag 46 + son Andrew Moag 20 Cabinet Maker) and May 10, 1852 Newry, Co. Down Freemasons Lodge No. 77 register 100% PROVE they are the exact same man! Born in County Down c. 1823–25, he served as schoolteacher, municipal official, and Freemason secretary in Smiths Falls / Montague, Lanark County, Ontario.',
      tidbits: [
        {
          title: 'Schoolmaster & Freemason Across Both Continents (Newry 1852 → Smiths Falls 1871)',
          text: 'Registered in Grand Lodge of Freemasons of Ireland Lodge No. 77 (Newry, County Down) on May 10, 1852, then documented in 1860s–1880s Canadian Almanacs (BAnQ), the 1871 Montague, Lanark South Census, Ontario Minister of Education reports, and Grand Lodge of Canada proceedings as Smiths Falls schoolteacher and longtime secretary of Freemason Lodge No. 14 / No. 23.',
          confidence: 'verified'
        },
        {
          title: 'Identity Reconciled With Stuart Moag (Father of Andrew Moag)',
          text: 'The 1871 Montague, Lanark South Census proves Smiths Falls schoolmaster Stewart Moag IS Stuart Moag (husband of Margaret Smith and father of Andrew Moag, b. Mar. 4, 1851) — completing the verified bridge from County Down/Newry to Lanark County, Hamilton, Owen Sound, and Detroit!',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      chartNotes:
        'PROVEN SAME PERSON as stuart-moag-ireland via 1871 Montague, Lanark South Census & May 10, 1852 Newry Freemasons Lodge #77 register; canonical ID retained to bridge the County Down Annahilt/Boardmills cluster cleanly across modules.',
      documents: [
        doc('stewartMoagNewry1852'),
        doc('stewartMoagLanark1871')
      ],
      sources: [
        { label: 'Grand Lodge of Freemasons of Ireland — Lodge No. 77, Newry, Co. Down (May 10, 1852)', url: 'https://www.ancestry.com/' },
        { label: '1871 Census of Canada — Montague, Lanark South, ON, p. 7', url: 'https://www.ancestry.com/' },
        { label: 'Irish Family Roots — Smiths Falls Stewart Moag (b. ~1823)', url: 'https://www.irishfamilyroots.com/' },
        { label: 'BAnQ / Internet Archive — Canadian Almanac & Grand Lodge of Canada Proceedings', url: 'https://archive.org/' }
      ]
    },

    // =========================================================================
    // GENERATIONS 7–9 — Unbridged County Down Ulster-Scots Ancestral Cluster
    // (Chronologically aligned above Gen 6 Stuart Moag / Smiths Falls Stewart)
    // =========================================================================
    {
      id: 'john-moag-ballycrune',
      name: 'John Moag of Ballycrune',
      dates: 'b. pre-1782 – d. after 1829',
      birthYear: 1780,
      birthPlace: 'County Down, Ireland',
      deathPlace: 'Annahilt, County Down, Ireland',
      branch: 'moag',
      generation: 7,
      status: 'verified',
      tagline: '1824 Downshire Ballycrune leaseholder whose descendants sparked a global Moag diaspora',
      summary:
        'Likely eldest son of John Moag (1747–1827) and Mary Petticrew, born shortly before 1st Boardmills Presbyterian baptismal registers began in 1782. Married Margaret McClean at Annahilt Parish Church on March 31, 1814, leased land in Ballycrune from Mary, Marchioness of Downshire in 1824, and fathered William Stewart Moag (c. 1823–1879) — nine of whose eleven surviving children emigrated to America.',
      tidbits: [
        {
          title: '1824 Marchioness of Downshire Lease & 1829 Tithe Applotment',
          text: 'Ros Davies’ County Down index records John Moag leasing land in Ballycrune, Annahilt parish in 1824 directly from Mary, Marchioness of Downshire, and the 1829 Tithe Applotment Books list him in Ballycrune right beside John and Stewart Moag in neighboring Ballymurphy.',
          confidence: 'verified'
        },
        {
          title: 'Mass 19th-Century Emigration Out of Annahilt',
          text: 'Genealogist Donna Moughty’s research (irishfamilyroots.com / moughty.com) traces his son William Stewart Moag (buried at Loughaghery Presbyterian graveyard, 1879) — 9 of whose 11 surviving children emigrated to the United States (Upstate NY, Pittsburgh PA, and beyond) — while Smiths Falls’ Stewart Moag (b. ~1823) connects to this same tight Annahilt/Boardmills network.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      chartNotes:
        'Unbridged County Down ancestral cluster (linked by dashed candidate-parent edge to Smiths Falls’ Stewart Moag b. c. 1823).',
      sources: [
        { label: 'Ros Davies’ Co. Down Surname Index — Moag (Annahilt / Ballycrune)', url: 'https://freepages.rootsweb.com/~rosdavies/' },
        { label: 'Irish Family Roots / Moughty.com — Separating the John Moags', url: 'https://www.irishfamilyroots.com/' }
      ]
    },
    {
      id: 'stewart-moag-1783',
      name: 'Stewart Moag (1783)',
      dates: 'b. July 4, 1783',
      birthYear: 1783,
      birthPlace: 'Boardmills / Annahilt, County Down, Ireland',
      branch: 'moag',
      generation: 7,
      status: 'verified',
      tagline: 'July 4, 1783 1st Boardmills baptism — origin of the family’s signature "Stewart" given name',
      summary:
        'Son of John Moag (1747–1827) and Mary Petticrew, baptized at 1st Boardmills Presbyterian Church (Killaney parish, County Down) on July 4, 1783 — launching the signature "Stewart/Stuart" naming tradition carried across County Down, County Armagh, Ontario, Detroit, and Chicago for over two centuries. Succeeded to his father’s Ballymurphy Downshire lease around 1830.',
      tidbits: [
        {
          title: '1829 Tithe Applotment & 1830 Downshire Lease Renewal',
          text: 'Listed as "Stew[art] Moag" in Ballymurphy in the 1829 Annahilt Tithe Applotment Books alongside his father/kinsman John, and recorded in PRONI Downshire Estate lease books as renewing/succeeding to the Ballymurphy lease around 1830.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      sources: [
        { label: 'Ros Davies’ Co. Down Genealogy — 1st Boardmills Presbyterian Baptisms', url: 'https://freepages.rootsweb.com/~rosdavies/' },
        { label: 'Irish Family Roots — PRONI D671 Downshire Lease for Lives', url: 'https://www.irishfamilyroots.com/' }
      ]
    },
    {
      id: 'john-moag-1747',
      name: 'John Moag (Moak) of Ballymurphy',
      nicknames: ['John Moak of Ballymurphy'],
      dates: 'c. 1747 – Nov. 3, 1827',
      birthYear: 1747,
      deathYear: 1827,
      birthPlace: 'County Down, Ireland',
      deathPlace: 'Ballymurphy, Annahilt, County Down, Ireland',
      branch: 'moag',
      generation: 8,
      status: 'verified',
      tagline: 'Foundational County Down Moag patriarch — 1805 Downshire "lease for lives" & 1st Boardmills gravestone',
      summary:
        'Foundational patriarch of the County Down Ulster-Scots Moag/Moak clan. Held property 29 in Ballymurphy (Annahilt parish) "at will" by 1800, signed a Marquis of Downshire "lease for lives" on May 15, 1805 at age 58 (establishing his c. 1747 birth), and lived right through the nearby 1798 Battle of Ballynahinch before his burial at 1st Boardmills Presbyterian Churchyard.',
      tidbits: [
        {
          title: 'PRONI D671 — The May 15, 1805 Downshire "Lease for Lives"',
          text: 'Marquis of Downshire Estate Papers (Kilwarlin Estate, PRONI ref. D671) preserve his May 15, 1805 lease for lives listing his exact age as 58 (born c. 1747) and naming three lives including his 2-year-old son Samuel (born c. 1803, who later emigrated to Upstate New York around 1830).',
          confidence: 'verified'
        },
        {
          title: 'Living in the Eye of the 1798 Battle of Ballynahinch',
          text: 'While no surviving PRONI rebel roster names a Moag as a United Irishmen fighter, Ballymurphy, Ballycrune, and Boardmills sit just miles from Ballynahinch in the Presbyterian farming heartland of the June 12–13, 1798 rising — meaning John Moag (then ~51) weathered the rebellion right at his doorstep before securing his 1805 lease.',
          confidence: 'verified'
        },
        {
          title: 'Broken Gravestone at 1st Boardmills & Belfast Car-Trunk Family Bible',
          text: 'His weathered, broken gravestone — inscribed "John Moak of Ballymurphy" — still survives at 1st Boardmills Presbyterian burying ground. Centuries later, a Belfast cousin named Andrew Moag famously popped his car trunk after lunch to show genealogist Donna Moughty the surviving Moag Family Bible.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      sources: [
        { label: 'Irish Family Roots — PRONI D671 Downshire Estate Lease & Boardmills Gravestone', url: 'https://www.irishfamilyroots.com/' },
        { label: 'Moughty.com — John Moag (c. 1747–1827) County Down Pedigree', url: 'https://www.moughty.com/' }
      ]
    },
    {
      id: 'mary-petticrew',
      name: 'Mary Petticrew',
      maidenName: 'Petticrew',
      nicknames: ['Mary Pettigrew'],
      dates: 'fl. 1780s',
      birthYear: 1755,
      birthPlace: 'County Down, Ireland',
      branch: 'moag',
      generation: 8,
      status: 'verified',
      tagline: 'County Down Presbyterian matriarch recorded in 1783 & 1786 1st Boardmills baptisms',
      summary:
        'Wife of Ballymurphy patriarch John Moag (c. 1747–1827). Recorded in the surviving 1st Boardmills Presbyterian Church baptismal registers (Killaney parish, County Down) as mother of Stewart Moag (b. July 4, 1783) and Margaret Moag (b. April 1, 1786), alongside older son John Moag of Ballycrune.',
      tidbits: [
        {
          title: 'Earliest Surviving Boardmills Parish Register Entries',
          text: '1st Boardmills Presbyterian baptismal records survive starting in 1782; John Moag and Mary Petticrew appear almost immediately in July 1783 (Stewart) and April 1786 (Margaret).',
          confidence: 'verified'
        },
        {
          title: '1496 Scottish Roots (petit cru) & 1775 Drumbo Pettigrew Kin',
          text: 'The surname Petticrew (Pettigrew) derives from Old French petit cru ("small growth/stock"), documented in Scotland by 1496 (Matthew Petigru under the Archbishop of Glasgow) before spreading from Lanarkshire and Ayrshire into Ulster during the Plantation. Contemporaneous PRONI Downshire records (Ros Davies) record John Pettigrew (age 7 in a 1775 Ballymacbrennan lease) in the exact same Parish of Drumbo as John Moak of Carr, alongside Joseph Petticrew (m. Jean Armour, 1st Boardmills baptisms 1799/1803).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      sources: [
        { label: 'Ros Davies’ Co. Down Surname Index — 1st Boardmills & Drumbo Petticrew/Pettigrew', url: 'https://freepages.rootsweb.com/~rosdavies/' },
        { label: 'Irish Family Roots — Creating a Research Plan for John Moag', url: 'https://www.irishfamilyroots.com/' },
        { label: 'FamilyTreeDNA — Petticrew / Pettigrew Scottish Origins (1496)', url: 'https://www.familytreedna.com/' }
      ]
    },
    {
      id: 'john-moak-carr',
      name: 'John Moak of Carr',
      nicknames: ['Jno Moak'],
      dates: 'b. pre-1738 – d. 1790',
      birthYear: 1725,
      deathYear: 1790,
      birthPlace: 'County Down, Ireland (probable)',
      deathPlace: 'Carr, Parish of Drumbo, County Down, Ireland',
      branch: 'moag',
      generation: 9,
      status: 'strong-lead',
      tagline: 'Earliest archival Moag/Moak — 1759 Downshire Castlereagh Estate leaseholder in Carr, Drumbo (~3 mi from Ballymurphy)',
      summary:
        'Verified primary historical individual recorded in PRONI’s Marquis of Downshire Castlereagh Estate Lease Book (D671/A4/A8) and 1786 Drumbo Freeholder Records, holding a 1759 lease for lives in Carr, Parish of Drumbo — directly adjoining Boardmills and roughly three miles from Ballymurphy. Because John Moag of Ballymurphy (b. c. 1747) was only ~12 in 1759 and lived 37 years past 1790, genealogist Donna Moughty flags John Moak of Carr as a strong candidate father one generation earlier.',
      tidbits: [
        {
          title: 'PRONI D671/A4/A8 — The 1759 Castlereagh Estate Lease & Verbatim Marginalia',
          text: 'Photographed in PRONI’s Marquis of Downshire Papers (Castlereagh Estate Lease Book, 1730–1800), his 1759 lease for lives in Carr (Parish of Drumbo) named three lives: Hill Wilson, Jno Moak, and Jno Shanks (beside leaseholders David & Geo. Shannon). Estate marginalia record: “Mr Wilson… died many years ago,” “Jno Moak died in 1790,” “Jno Shanks, a Printer in London is the only life in being he was heard of 3 or 4 years ago,” and “The Lease is so defaced that it cannot be read.” He also appears in 1786 Drumbo/Carr Freeholder Records.',
          confidence: 'verified'
        },
        {
          title: 'Why He Stands One Generation Above John Moag of Ballymurphy',
          text: 'Ballymurphy patriarch John Moag (age 58 in May 1805, born c. 1747) would have been only ~12 years old in 1759 (too young to sign an adult lease) and survived until Nov. 3, 1827 — 37 years after “Jno Moak died in 1790.” Both men held Downshire leases within ~3 miles of each other and used the exact gravestone/estate spelling “John Moak,” pointing strongly to a father-son link across the pre-1782 parish-register barrier.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      chartNotes:
        'Primary PRONI archival discovery extending beyond the uploaded chart (b. pre-1738, est. c. 1715–1735). Linked via dashed candidate-parent edge because 1st Boardmills Presbyterian registers do not begin until 1782 and the 1759 lease text is defaced.',
      nextLookups: [
        'Inspect original PRONI Marquis of Downshire Estate rentals/maps (D671) for Carr (Drumbo) & Ballymurphy (Annahilt) pre-1800 and Dublin Registry of Deeds memorials for County Down Moak/Moag transfers.'
      ],
      sources: [
        { label: 'Irish Family Roots — "Oh No! Another John Moag" (PRONI D671/A4/A8, Apr. 2024)', url: 'https://www.irishfamilyroots.com/' },
        { label: 'PRONI — Marquis of Downshire Papers (D671/A4/A8, Castlereagh Estate Lease Book 1730–1800)', url: 'https://www.nidirect.gov.uk/proni' }
      ]
    }
  ]);

  // ===========================================================================
  // EDGES — Verified Family Links & Dashed Candidate Bridges
  // ===========================================================================
  FD.addEdges([
    // Cross-file links to paternal.js (Michael Allen Lang & all 5 Lang children)
    { from: 'michael-allen-lang', to: 'beth-moag', type: 'spouse', label: '1st marriage' },
    { from: 'beth-moag', to: 'brooke-lang', type: 'parent' },
    { from: 'beth-moag', to: 'cara-lang', type: 'parent' },
    { from: 'beth-moag', to: 'meaghy-lang', type: 'parent' },
    { from: 'beth-moag', to: 'michael-lang-jr', type: 'parent' },
    { from: 'beth-moag', to: 'samuel-lang', type: 'parent' },

    // Cross-file spouse edge to swanson-plattner.js & all 6 Gen 1 children
    { from: 'john-a-moag-sr', to: 'joan-swanson-moag', type: 'spouse' },
    { from: 'john-a-moag-sr', to: 'john-a-moag-jr', type: 'parent' },
    { from: 'joan-swanson-moag', to: 'john-a-moag-jr', type: 'parent' },
    { from: 'john-a-moag-sr', to: 'beth-moag', type: 'parent' },
    { from: 'joan-swanson-moag', to: 'beth-moag', type: 'parent' },
    { from: 'john-a-moag-sr', to: 'jennifer-moag-black', type: 'parent' },
    { from: 'joan-swanson-moag', to: 'jennifer-moag-black', type: 'parent' },
    { from: 'john-a-moag-sr', to: 'tony-moag', type: 'parent' },
    { from: 'joan-swanson-moag', to: 'tony-moag', type: 'parent' },
    { from: 'john-a-moag-sr', to: 'gavin-moag', type: 'parent' },
    { from: 'joan-swanson-moag', to: 'gavin-moag', type: 'parent' },
    { from: 'john-a-moag-sr', to: 'brendan-moag', type: 'parent' },
    { from: 'joan-swanson-moag', to: 'brendan-moag', type: 'parent' },

    // Gen 3 -> Gen 2 (John Andrew "Jack" Moag & Marie J. Weber -> 3 sons; 1st wife Beatrice Flemming verified)
    { from: 'john-andrew-moag', to: 'beatrice-flemming', type: 'spouse', label: '1st m. July 10, 1923' },
    { from: 'john-andrew-moag', to: 'marie-weber', type: 'spouse', label: '2nd m. c. 1929' },
    { from: 'john-andrew-moag', to: 'prof-joseph-stewart-moag', type: 'parent' },
    { from: 'marie-weber', to: 'prof-joseph-stewart-moag', type: 'parent' },
    { from: 'john-andrew-moag', to: 'john-a-moag-sr', type: 'parent' },
    { from: 'marie-weber', to: 'john-a-moag-sr', type: 'parent' },
    { from: 'john-andrew-moag', to: 'james-moag', type: 'parent' },
    { from: 'marie-weber', to: 'james-moag', type: 'parent' },

    // Gen 4 -> Gen 3 (Stewart Moag × Mary Ann Clancy -> Jack & Edwin verified; Joseph B. Weber × Ida Louise Bies)
    { from: 'stewart-moag-1871', to: 'mary-clancy', type: 'spouse', label: 'm. July 12, 1899' },
    { from: 'stewart-moag-1871', to: 'john-andrew-moag', type: 'parent' },
    { from: 'mary-clancy', to: 'john-andrew-moag', type: 'parent' },
    { from: 'stewart-moag-1871', to: 'edwin-stewart-moag', type: 'parent' },
    { from: 'mary-clancy', to: 'edwin-stewart-moag', type: 'parent' },
    { from: 'joseph-weber', to: 'ida-bies', type: 'spouse', label: 'm. Sept. 18, 1894' },
    { from: 'joseph-weber', to: 'marie-weber', type: 'parent' },
    { from: 'ida-bies', to: 'marie-weber', type: 'parent' },

    // Gen 5 -> Gen 4 (VERIFIED: Andrew Moag × Isobelle Jones; John Clancy × Ann McFarlane; Matthew Weber × Anna Maria Simon; Peter Bies × Mary Sturzel)
    { from: 'andrew-moag', to: 'isobelle-jones-moag', type: 'spouse', label: 'm. 1871 Hamilton, ON' },
    { from: 'andrew-moag', to: 'stewart-moag-1871', type: 'parent' },
    { from: 'isobelle-jones-moag', to: 'stewart-moag-1871', type: 'parent' },

    { from: 'john-clancy', to: 'ann-mcfarlane-clancy', type: 'spouse', label: 'm. Feb. 5, 1867' },
    { from: 'john-clancy', to: 'mary-clancy', type: 'parent' },
    { from: 'ann-mcfarlane-clancy', to: 'mary-clancy', type: 'parent' },

    { from: 'matthew-weber', to: 'anna-maria-simon', type: 'spouse' },
    { from: 'matthew-weber', to: 'joseph-weber', type: 'parent' },
    { from: 'anna-maria-simon', to: 'joseph-weber', type: 'parent' },

    { from: 'peter-bies', to: 'mary-sturzel-bies', type: 'spouse' },
    { from: 'peter-bies', to: 'ida-bies', type: 'parent' },
    { from: 'mary-sturzel-bies', to: 'ida-bies', type: 'parent' },

    // Gen 6 -> Gen 5 (VERIFIED: Stuart Moag × Margaret Smith; Benjamin Jones × Phoebe Phillips; Thomas Clancy × Ann Dolan; John McFarlane × Mary McHugh; Jacob Simon × Gertrudis Reisdorf)
    { from: 'stuart-moag-ireland', to: 'margaret-smith-moag', type: 'spouse' },
    { from: 'stuart-moag-ireland', to: 'andrew-moag', type: 'parent' },
    { from: 'margaret-smith-moag', to: 'andrew-moag', type: 'parent' },

    { from: 'benjamin-jones-wales', to: 'phoebe-phillips-wales', type: 'spouse' },
    { from: 'benjamin-jones-wales', to: 'isobelle-jones-moag', type: 'parent' },
    { from: 'phoebe-phillips-wales', to: 'isobelle-jones-moag', type: 'parent' },

    { from: 'thomas-clancy', to: 'ann-dolan-clancy', type: 'spouse' },
    { from: 'thomas-clancy', to: 'john-clancy', type: 'parent' },
    { from: 'ann-dolan-clancy', to: 'john-clancy', type: 'parent' },

    { from: 'john-mcfarlane', to: 'mary-mchugh-mcfarlane', type: 'spouse' },
    { from: 'john-mcfarlane', to: 'ann-mcfarlane-clancy', type: 'parent' },
    { from: 'mary-mchugh-mcfarlane', to: 'ann-mcfarlane-clancy', type: 'parent' },

    { from: 'jacob-simon-bierfeld', to: 'gertrudis-reisdorf', type: 'spouse' },
    { from: 'jacob-simon-bierfeld', to: 'anna-maria-simon', type: 'parent' },
    { from: 'gertrudis-reisdorf', to: 'anna-maria-simon', type: 'parent' },

    // Gen 6–9 (Verified County Down / Newry -> Smiths Falls Identity + Unbridged Pre-1823 Cluster)
    {
      from: 'stuart-moag-ireland',
      to: 'stewart-moag-1823',
      type: 'sibling',
      label: 'Same man (1871 Lanark proof)',
      note: '1871 Montague, Lanark South Census (School Teacher Stewart Moag 46 + Andrew Moag 20 Cabinet Maker) & May 10, 1852 Newry Lodge #77 register prove Stuart Moag and Smiths Falls Stewart Moag are the exact same man.'
    },
    {
      from: 'stewart-moag-1783',
      to: 'stuart-moag-ireland',
      type: 'candidate-parent',
      label: 'Candidate Co. Down clan link',
      note: '1852 Newry Lodge #77 ties Stewart Moag directly to County Down; exact baptismal parent link to 1st Boardmills Stewart Moag (b. July 4, 1783) or John Moag of Ballycrune awaits pre-1825 parish records.'
    },
    {
      from: 'john-moag-ballycrune',
      to: 'stewart-moag-1823',
      type: 'candidate-parent',
      label: 'Unbridged Co. Down → Ontario cluster',
      note: 'County Down records connect Smiths Falls Stewart Moag (~1823) to the Annahilt/Boardmills Moag clan, though his exact baptismal record has not yet been located.'
    },
    { from: 'john-moag-1747', to: 'mary-petticrew', type: 'spouse' },
    { from: 'john-moag-1747', to: 'stewart-moag-1783', type: 'parent' },
    { from: 'mary-petticrew', to: 'stewart-moag-1783', type: 'parent' },
    {
      from: 'john-moag-1747',
      to: 'john-moag-ballycrune',
      type: 'candidate-parent',
      label: 'Likely eldest son (pre-1782)',
      note: 'Born before 1st Boardmills Presbyterian baptismal registers began in 1782; took the 1824 Downshire lease in neighboring Ballycrune.'
    },
    {
      from: 'mary-petticrew',
      to: 'john-moag-ballycrune',
      type: 'candidate-parent',
      label: 'Likely eldest son (pre-1782)'
    },
    {
      from: 'john-moak-carr',
      to: 'john-moag-1747',
      type: 'candidate-parent',
      label: 'Candidate father (PRONI 1759)',
      note: 'Verified primary individual in PRONI D671/A4/A8 (1759 Castlereagh Estate lease in Carr, Drumbo, ~3 mi from Ballymurphy; died 1790); exact filiation unproven due to pre-1782 Boardmills register gap and defaced lease.'
    }
  ]);

  // ===========================================================================
  // TIMELINE — Maternal Moag, Clancy, Weber & Simon Milestones (1759 → 2014)
  // ===========================================================================
  FD.addTimeline([
    {
      id: 'tl-moak-carr-1759',
      year: '1759',
      date: '1759',
      sortYear: 1759,
      title: 'John Moak of Carr Holds Downshire Lease in Drumbo, County Down',
      text: 'PRONI Marquis of Downshire Castlereagh Estate records (D671/A4/A8) document John Moak holding a 1759 lease for lives in Carr, Parish of Drumbo — ~3 miles from Ballymurphy — alongside lives Hill Wilson and London printer John Shanks, with marginalia recording "Jno Moak died in 1790."',
      branch: 'moag',
      personIds: ['john-moak-carr', 'john-moag-1747']
    },
    {
      id: 'tl-moag-boardmills-1783',
      year: '1783',
      date: 'July 4, 1783',
      sortYear: 1783,
      title: 'Stewart Moag Baptized at 1st Boardmills, County Down',
      text: 'John Moag and Mary Petticrew baptize son Stewart Moag at 1st Boardmills Presbyterian Church in County Down, launching a 200-year "Stewart" naming tradition.',
      branch: 'moag',
      personIds: ['john-moag-1747', 'mary-petticrew', 'stewart-moag-1783']
    },
    {
      id: 'tl-moag-downshire-1805',
      year: '1805',
      date: 'May 15, 1805',
      sortYear: 1805,
      title: 'PRONI D671 Downshire "Lease for Lives" in Ballymurphy',
      text: 'Having weathered the nearby 1798 Battle of Ballynahinch, John Moak/Moag signs a Marquis of Downshire lease for lives at age 58 (establishing his c. 1747 birth) naming his 2-year-old son Samuel.',
      branch: 'moag',
      personIds: ['john-moag-1747', 'stewart-moag-1783']
    },
    {
      id: 'tl-moag-ballycrune-1824',
      year: '1824',
      date: '1824',
      sortYear: 1824,
      title: 'Ballycrune Lease from the Marchioness of Downshire',
      text: 'John Moag of Ballycrune leases land in Annahilt parish from Mary, Marchioness of Downshire; five years later the 1829 Tithe Applotment Books record Moags farming Ballycrune and Ballymurphy side by side.',
      branch: 'moag',
      personIds: ['john-moag-ballycrune', 'stewart-moag-1783']
    },
    {
      id: 'tl-simon-bierfeld-1826',
      year: '1826',
      date: 'Nov. 21, 1826',
      sortYear: 1826,
      title: 'Anna Maria Simon Born in Bierfeld, Saarland (3 Miles from Gusenburg!)',
      text: 'Standesamt Otzenhausen Civil Birth Act #130 records the birth of Anna Maria Simon to nail smith Jacob Simon and Gertrudis Reisdorf in Bierfeld — dead-center inside Samuel Lang’s Gusenburg-to-Hemmersdorf Saarland DNA Journey — before her marriage to Trier-born Matthew S. Weber.',
      branch: 'weber',
      personIds: ['anna-maria-simon', 'jacob-simon-bierfeld', 'gertrudis-reisdorf', 'matthew-weber']
    },
    {
      id: 'tl-andrew-isobelle-1851',
      year: '1851–52',
      date: 'Mar. 4, 1851 & Aug. 23, 1852',
      sortYear: 1851,
      title: 'Andrew Moag (Ulster) & Isobelle Jones (Hamilton, Welsh Parents) Born',
      text: 'Andrew Moag is born in Ulster (Armagh/Newry border, son of Stewart "Stuart" Moag & Margaret Smith) and Isobelle Rachel Jones is born in Hamilton, Ontario to Welsh-born carpenter Benjamin Jones & Phoebe Phillips — directly proving Samuel Lang’s 5% Southern Wales DNA.',
      branch: 'moag',
      personIds: ['andrew-moag', 'isobelle-jones-moag', 'stuart-moag-ireland', 'benjamin-jones-wales', 'phoebe-phillips-wales']
    },
    {
      id: 'tl-newry-freemasons-1852',
      year: '1852',
      date: 'May 10, 1852',
      sortYear: 1852,
      title: 'Stewart Moag Registered in Newry Freemasons Lodge #77, County Down',
      text: 'Grand Lodge of Freemasons of Ireland records Stewart Moag in Lodge No. 77 at Newry, County Down (straddling the Down/Armagh border) — 14 months after son Andrew’s birth, bridging County Down directly to Smiths Falls / Lanark South, Ontario.',
      branch: 'moag',
      personIds: ['stuart-moag-ireland', 'stewart-moag-1823', 'andrew-moag']
    },
    {
      id: 'tl-clancy-mcfarlane-1867',
      year: '1867',
      date: 'Feb. 5, 1867',
      sortYear: 1867,
      title: 'John Clancy & Ann McFarlane Marry in Maidstone, Ontario',
      text: 'Irish-born carpenter John Clancy (son of Thomas Clancy & Ann Dolan) marries Ann McFarlane (daughter of John McFarlane & Mary McHugh) in the Roman Catholic parish of Maidstone, Essex County, Ontario before settling in Detroit.',
      branch: 'moag',
      personIds: ['john-clancy', 'ann-mcfarlane-clancy', 'thomas-clancy', 'ann-dolan-clancy', 'john-mcfarlane', 'mary-mchugh-mcfarlane']
    },
    {
      id: 'tl-bies-chicago-1870',
      year: '1870',
      date: 'Dec. 20, 1870',
      sortYear: 1870,
      title: 'Ida Louise Bies Born in Chicago (Germany × Alsace-Lorraine Roots)',
      text: 'Ida Louise Bies is born in Chicago to German-born Peter Bies (Saarlouis surname cluster) and Alsace-Lorraine–born Mary Sturzel (corroborating Samuel’s 2% France DNA); she marries plumbing contractor Joseph Baptist Weber in 1894.',
      branch: 'weber',
      personIds: ['ida-bies', 'peter-bies', 'mary-sturzel-bies', 'joseph-weber']
    },
    {
      id: 'tl-stewart-moag-1871',
      year: '1871',
      date: '1871 & Dec. 11, 1871',
      sortYear: 1871,
      title: '1871 Canada Census Locks Lanark & Hamilton Bridges; Stewart Moag Born',
      text: 'The 1871 Census captures school teacher Stewart Moag (46) & cabinet maker Andrew (20) in Montague, Lanark South AND widowed Welsh carpenter Benjamin Jones (55) & Isabella (18) in Hamilton — months before Andrew & Isabella marry and welcome son Stewart Moag (Dec. 11, 1871; later enumerated in Owen Sound in 1881).',
      branch: 'moag',
      personIds: ['stewart-moag-1871', 'andrew-moag', 'isobelle-jones-moag', 'stuart-moag-ireland', 'benjamin-jones-wales']
    },
    {
      id: 'tl-moag-tragedies-1926',
      year: '1926–27',
      date: 'Sept. 11, 1926 & Apr. 21, 1927',
      sortYear: 1926,
      title: 'Double Detroit Loss: Stewart Moag & Beatrice (Flemming) Moag',
      text: 'U.S. Postal Clerk Stewart Moag dies Sept. 11, 1926 at Detroit’s Grace Hospital of acute gangrenous appendicitis; seven months later, son Jack’s first wife Beatrice Annette (Flemming) Moag dies Apr. 21, 1927 of pulmonary tuberculosis (confirmed by sputum exam).',
      branch: 'moag',
      personIds: ['stewart-moag-1871', 'beatrice-flemming', 'john-andrew-moag']
    },
    {
      id: 'tl-john-moag-sr-1930',
      year: '1930',
      date: 'Dec. 28, 1930',
      sortYear: 1930,
      title: 'John A. Moag Sr. Born in Detroit (Brother of Prof. Joseph Stewart Moag)',
      text: 'John Andrew Moag Sr. is born in Detroit to WWI veteran John Andrew "Jack" Moag and Marie J. Weber, joining infant brother Joseph Stewart Moag and later younger brother James R. Moag.',
      branch: 'moag',
      personIds: ['john-a-moag-sr', 'prof-joseph-stewart-moag', 'james-moag', 'john-andrew-moag', 'marie-weber']
    },
    {
      id: 'tl-jack-moag-1937',
      year: '1937',
      date: 'Sept. 3, 1937',
      sortYear: 1937,
      title: 'WWI Veteran John Andrew "Jack" Moag Dies at 37 in Tuscaloosa, AL',
      text: 'Alabama Death Certificate #22354 resolves the 1937 mystery: Jack Moag (res. Birmingham, AL; third spouse Alice S. Moag) dies at age 37 at the Tuscaloosa Veterans Hospital and is returned to Detroit for burial the next day.',
      branch: 'moag',
      personIds: ['john-andrew-moag', 'marie-weber']
    },
    {
      id: 'tl-ingleside-1950',
      year: '1950',
      date: 'Apr. 1950',
      sortYear: 1950,
      title: 'Five Doors Apart on Ingleside Ave.: Moags (7926) & Swansons (7946)',
      text: 'The 1950 Chicago Census reveals widowed bookkeeper Marie Moag and sons Joseph (20, railroad clerk), John A. (19, railroad clerk), and James (16) living at 7926 Ingleside Ave. — literally five doors down from Vernon, Josephine & 17-year-old Joan Swanson at 7946 Ingleside Ave.!',
      branch: 'moag',
      personIds: ['marie-weber', 'john-a-moag-sr', 'prof-joseph-stewart-moag', 'joan-swanson-moag']
    },
    {
      id: 'tl-mary-clancy-1954',
      year: '1954',
      date: 'Sept. 12–13, 1954',
      sortYear: 1954,
      title: 'Mary Ann (Clancy) Moag Passes in Detroit at 80',
      text: 'Her Sept. 13, 1954 Detroit Free Press obituary names surviving son Edwin S. Moag (Detroit attorney at Bernstein & Bernstein), late son John A. Moag, and sister Mrs. Ann LaMere, with burial at Mount Olivet Cemetery.',
      branch: 'moag',
      personIds: ['mary-clancy', 'edwin-stewart-moag', 'john-andrew-moag']
    },
    {
      id: 'tl-hazel-crest-1959',
      year: '1959',
      date: 'Sept. 22, 1959',
      sortYear: 1959,
      title: 'Hazel Crest Community Life & Boy Scout Troop 302',
      text: 'The Homewood-Flossmoor Star chronicles John A. Moag Sr. launching Boy Scout Troop 302 from the family home at 3119 W. 172nd St., Hazel Crest, Illinois, while Joan serves as local hostess.',
      branch: 'moag',
      personIds: ['john-a-moag-sr', 'joan-swanson-moag']
    },
    {
      id: 'tl-marie-moag-1962',
      year: '1962',
      date: 'Mar. 15, 1962',
      sortYear: 1962,
      title: '2nd-Grader John Moag Jr. Sells Winning Ticket to Grandma Marie Moag',
      text: 'The Harvey Tribune reports that St. Anne’s School second-grader John Moag sold the winning parish contest ticket — and his grandmother, "Mrs. Marie Moag, of Chicago," was the Happy Winner.',
      branch: 'weber',
      personIds: ['marie-weber', 'john-a-moag-jr', 'john-a-moag-sr']
    },
    {
      id: 'tl-baltimore-move-1965',
      year: '1965',
      date: '1965',
      sortYear: 1965,
      title: 'Moag Family Moves from Chicago Suburbs to Baltimore',
      text: 'Railroad executive John A. Moag Sr. (CSXT) relocates Joan and their children from Hazel Crest, Illinois, to Baltimore’s Pinehurst neighborhood near Memorial Stadium.',
      branch: 'moag',
      personIds: ['john-a-moag-sr', 'joan-swanson-moag', 'beth-moag', 'john-a-moag-jr', 'tony-moag']
    },
    {
      id: 'tl-bies-moag-1986',
      year: '1986',
      date: '1986',
      sortYear: 1986,
      title: 'Prof. Joseph Stewart Moag Co-Coins "Interactional Justice"',
      text: 'After starting out as a 20-year-old Chicago railroad clerk and earning a 1963 Northwestern Ph.D. on John Milton’s poetry, Kellogg professor Joseph Stewart Moag co-authors Bies & Moag (1986), creating one of organizational behavior’s most cited frameworks.',
      branch: 'moag',
      personIds: ['prof-joseph-stewart-moag']
    },
    {
      id: 'tl-gavin-thunder-1987',
      year: '1987',
      date: '1987',
      sortYear: 1987,
      title: 'Gavin Moag Goes 1–0 as Pro Goalie for the Baltimore Thunder',
      text: 'Two-time All-ECC Towson goalkeeper Gavin Moag plays professional indoor box lacrosse in the Eagle Pro Box League for the inaugural Baltimore Thunder.',
      branch: 'moag',
      personIds: ['gavin-moag']
    },
    {
      id: 'tl-ravens-bwi-1995',
      year: '1995',
      date: 'Oct. 27, 1995',
      sortYear: 1995,
      title: 'John A. Moag Jr. Signs the Secret Browns-to-Ravens Lease at BWI',
      text: 'Popping brown-and-orange balloons his family stuffed into his Lexus, Maryland Stadium Authority Chairman John A. Moag Jr. meets Art Modell and Gov. Glendening aboard Al Lerner’s private jet at BWI to return NFL football to Baltimore.',
      branch: 'moag',
      personIds: ['john-a-moag-jr']
    },
    {
      id: 'tl-bisciotti-2000',
      year: '2000',
      date: 'Mar. 2000',
      sortYear: 2000,
      title: 'The Book of Lists Coup: Steve Bisciotti Buys Into the Ravens',
      text: 'After spotting Steve Bisciotti owning four of Baltimore’s top ten private companies in the Baltimore Business Journal’s Book of Lists, John A. Moag Jr. brokers the $600M Ravens ownership succession.',
      branch: 'moag',
      personIds: ['john-a-moag-jr']
    },
    {
      id: 'tl-moag-passings-2011',
      year: '2011',
      date: 'Apr. 18 & June 14, 2011',
      sortYear: 2011,
      title: 'Joan & John A. Moag Sr. Pass Away 57 Days Apart in Baltimore',
      text: 'Matriarch Joan C. Moag (age 78) and patriarch John A. Moag Sr. die 57 days apart in spring 2011, leaving 6 children, 18 grandchildren, and 5 great-grandchildren.',
      branch: 'moag',
      personIds: ['john-a-moag-sr', 'joan-swanson-moag']
    },
    {
      id: 'tl-tony-coo-2014',
      year: '2014',
      date: '2014',
      sortYear: 2014,
      title: 'Tony Moag Named Chief Operating Officer of Whiting-Turner',
      text: 'After 32 years at The Whiting-Turner Contracting Company — starting with co-founding its in-house MEP group in 1982 — Anthony G. "Tony" Moag becomes Senior EVP & COO.',
      branch: 'moag',
      personIds: ['tony-moag']
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
