(function (global) {
  'use strict';

  const FD = global.FAMILY_DATA;
  if (!FD) return;

  // ===========================================================================
  // PRIMARY SOURCE SCANS — Canonical Paths from primary-sources-manifest
  // Typed Print includes selected fields, translations and editorial notes.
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
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342238-00201',
      notes: 'Original-resolution scan confirming July 10, 1923 Detroit Catholic marriage of Jack A. Moog [sic: Moag] and Beatrice Annette Flemming by Fr. John J. Hunt, explicitly recording Jack’s WWI service ("In war against Germany") and witnesses Mary Foley and Albert Flemming.',
      transcript: [
        '### RETURN OF MARRIAGES — WAYNE COUNTY, MICHIGAN',
        'Record Number: 251023',
        'Date of License: July 2, 1923 (by ditto)',
        'Date & Place of Marriage: July 10, 1923, Detroit, Mich.',
        '### BRIDEGROOM',
        'Full Name: Jack A. Moog [sic: Moag]',
        'Age / Color: 23, White (Previously married: no)',
        'Residence / Birthplace: Detroit, Mich. / Mich.',
        'Occupation: Salesman',
        'Parents: Stewart Moag & Mary Clancy',
        'Military Notation: "In war against Germany" (no unit or dates recorded)',
        '### BRIDE',
        'Full Name: Beatrice A. Flemming',
        'Age / Color: 20, White (Previously married: no)',
        'Residence / Birthplace: Detroit, Mich. / Mich.',
        'Occupation: Clk (Clerk)',
        'Parents: Albert Flemming & Ida Deimel',
        '### OFFICIANT & WITNESSES',
        'Officiant: John J. Hunt, Priest',
        'Witnesses: Mary Foley (Detroit, Mich.) & Albert Flemming (Detroit, Mich.)'
      ].join('\n')
    },
    johnMoagBirth1900: {
      file: 'sources/john-a-moag-1900-mi-birth.jpg',
      thumb: 'sources/thumbs/john-a-moag-1900-mi-birth.jpg',
      title: 'John Andrew Moag — 1900 Detroit Birth Register',
      year: 1900,
      type: 'birth',
      citation: 'State of Michigan, Return of Births in the County of Wayne for the Year Ending Dec. 31, 1900, p. 308, Tenth Ward, Record No. 4615 (Recorded Apr. 27, 1901).',
      notes: 'Line 4615 records John A. Moag in Detroit on March 11, 1900. His parents appear as Stuart and Mary. The marriage return supplies Mary’s maiden name.',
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
      citation: '1930 U.S. census, Detroit, Ward 22, Block 2203, Wayne County, Michigan, ED 82-839, sheet 10B, lines 51–53.',
      notes: 'John A. Moag (salesman, legal supplies; WWI veteran "Yes WW") and wife Marie J. (Weber) Moag renting at 13415 Lauder Ave., Detroit ($50/mo, with radio), with 3-month-old son Joseph S. Moag.',
      transcript: [
        '### 1930 U.S. CENSUS — DETROIT WARD 22, MICHIGAN',
        'Address: 13415 Lauder Avenue (Dwelling 37, Family 40)',
        'Housing: Rented, $50/month; Radio Set: Yes (R)',
        'Enumeration: ED 82-839, Sheet 10B, April [7?], 1930',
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
      citation: '1950 U.S. Federal Census, Chicago, Cook County, Illinois, ED 103-948 (Ward 8, Tract 650, Block 5), Sheet 3 (Started Apr. 1, 1950 by Evelyn Baumbach; Lines 5–8; NARA file 211952 img 4).',
      sourceUrl: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Illinois/43290879-Illinois-211952/43290879-Illinois-211952-0004.jpg',
      notes: 'Marie and her sons appear at 7926 Ingleside (3rd floor, serial 32) on ED 103-948 Sheet 3; the Swanson household appears on the same block at 7946 Ingleside (1st floor, serial 64) on ED 103-948 Sheet 5 (started Apr. 4 by the same enumerator — not ED 103-1952). Does not establish how or when the families met.',
      transcript: [
        '### 1950 U.S. CENSUS — CHICAGO, COOK COUNTY, ILLINOIS',
        'Address: 7926 Ingleside Ave., 3rd Floor (Serial No. 32)',
        'Enumeration: ED 103-948 (Ward 8, Tract 650, Block 5), Sheet 3, April 1, 1950',
        'Comparison: The Swansons appear at 7946 Ingleside (1st floor, Serial No. 64) on Sheet 5 of the same district (ED 103-948).',
        '### HOUSEHOLD MEMBERS (LINES 5–8)',
        '- Moag, Marie (Head): White, Female, age 50, Widowed (WD); b. Illinois; Working 40 hrs/wk — Bookkeeper, Wholesale Liquor (Private employer)',
        '- Moag, Joseph S. (Son): White, Male, age 20, Never married; b. Michigan; Working 40 hrs/wk — Railroad Clerk, Railroad (Private employer)',
        '- Moag, John A. (Son): White, Male, age 19, Never married; b. Michigan; Working 40 hrs/wk — Railroad Clerk, Railroad (Private employer)',
        '- Moag, James R. (Son): White, Male, age 16, Never married; b. Michigan; OT [other activity]'
      ].join('\n')
    },
    stewartMoagDeath1926: {
      file: 'sources/stewart-moag-1926-mi-death-cert.jpg',
      thumb: 'sources/thumbs/stewart-moag-1926-mi-death-cert.jpg',
      title: 'Stewart Moag — 1926 MI Certificate of Death',
      year: 1926,
      type: 'death',
      citation: 'Michigan Department of Health, Division of Vital Statistics, Certificate of Death, State No. 58272922, Register No. 12824 (Grace Hospital, Detroit, MI, Sept. 11, 1926).',
      notes: 'Records death on Sept. 11, 1926 and a reported birth on Dec. 11, 1871 in Hamilton, Ontario; U.S. Postal Clerk residing at 12155 Manor, Detroit; died at Grace Hospital of acute gangrenous appendicitis & general peritonitis following Sept. 1 surgery; buried Mt. Olivet Cemetery.',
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
        'Father: Andrew Moag (Birthplace: Armagh County, Ireland)',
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
      notes: 'The return identifies the groom’s father as A. Moag and the bride’s as John Clancy. Ann Clancy is a witness. Neither mother is named.',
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
      notes: 'Andrew Moag died March 22, 1916 of lobar pneumonia. The informant reports his parents as Stuart Moag and Margaret Smith, both born in Ireland. No county appears here.',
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
      notes: 'The certificate gives Hamilton as Isobelle’s birthplace and Wales for both parents. Compare Brantford on son Stewart’s death certificate and England for Benjamin in the Hamilton census.',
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
        'Contributory cause: Myocarditis [duration appears to read 14 years]',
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
      notes: 'Joseph B. Weber, 28, and Ida Bies, 23, both residents of Chicago, married there on Sept. 18, 1894. The license was issued the previous day.',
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
      notes: 'Sheet 13B begins with daughters Edith and Marie, mother Annie and two nephews. The household head and spouse are on the preceding sheet, absent from this scan.',
      transcript: [
        '### 1900 U.S. CENSUS — LAKE VIEW / CHICAGO WARD 25, ILLINOIS',
        'Address: 849 [number struck through, continuation sheet]',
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
      title: 'Joseph B. & Ida Weber with Mary Bies — 1920 U.S. Census (Chicago, ED 2292)',
      year: 1920,
      type: 'census',
      citation: '1920 U.S. Federal Census, City of Chicago, Ward 23, Cook County, IL, NARA T625 Roll 334, Frame n757, ED 2292 [overwritten from 2299; distinct from ED 2299 Sheet 3A n537], Sheet 3A (Enumerated Jan. 23, 1920 by Frances H. Hounshell; Dwelling 63, Family 66, Lines 38–46).',
      sourceUrl: 'https://archive.org/download/14thcensusofpopu334unit/page/n757.jpg',
      notes: 'Same household enumeration as Archive.org T625 roll 334 frame n757 (overwritten heading reads ED 2292, corroborated by sheets 1A n753, 4A n759, and Soundex M1559 roll 472 W160 n4537; distinct from ED 2299 Sheet 3A n537). Entered under spelling "Webber": Joseph B. and Ida Louise with six children (Edith bookkeeper in plumbing office; Marie office work at Marshall Field & Co. — no store location, employment span, or authorship inferred) and Mary Bies marked "Mother" (does not specify whose mother, maiden name, or naturalization proof; Mary’s birthplace is legible as Germany here and read as Germany on Soundex card n4538, though obscured by a dark mark on IA scan n757).',
      transcript: [
        '### 1920 U.S. CENSUS — CHICAGO WARD 23, ILLINOIS (ED 2292)',
        'Address: 2916 Burling Street (Dwelling 63, Family 66; Owned Mortgaged)',
        'Enumeration: ED 2292 [overwritten from 2299; distinct from ED 2299 n537], Sheet 3A, January 23, 1920 (NARA T625 Roll 334, Frame n757; Enumerator Frances H. Hounshell)',
        '### HOUSEHOLD MEMBERS (LINES 38–46; SURNAME WRITTEN "WEBBER")',
        '- Webber, Joseph B. (Head): Male, White, age 53, Married; b. Illinois (Parents: Germany / German); Plumber (O.A. in industry field, Em in class of worker)',
        '- Webber, Ida Louise (Wife): Female, White, age 49, Married; b. Illinois (Parents: Germany / German)',
        '- Webber, Edith (Daughter): Female, age 22, Single; Bookkeeper in Plumbing Office, W',
        '- Webber, Marie (Daughter): Female, age 20, Single; Office Work, Marshall Field & Co., W (no store location or span inferred)',
        '- Webber, Joseph (Son): Male, age 18, Single; Apprentice, Edison Electric Co., W',
        '- Webber, Isabelle (Daughter): Female, age 15, Single; attending school',
        '- Webber, Angela (Daughter): Female, age 12, Single; attending school',
        '- Webber, Robert (Son): Male, age 9; attending school',
        '- Bies, Mary (Mother [as written — whose mother unstated]): Female, White, age 73, Widowed; Immig. 1852, Na; b. Germany [legible here & on Soundex n4538; obscured on IA n757] (German mother tongue)'
      ].join('\n')
    },
    josephWeberCensus1940: {
      file: 'sources/joseph-weber-1940-census.jpg',
      thumb: 'sources/thumbs/joseph-weber-1940-census.jpg',
      title: 'Joseph B. & Ida Weber with Widowed Marie — 1940 U.S. Census (Chicago)',
      year: 1940,
      type: 'census',
      citation: '1940 U.S. Federal Census, City of Chicago, Ward 44, Cook County, IL, NARA T627 Roll 1009, Frame 201, ED 103-2774, Sheet 62A (Enumerated Apr. 15, 1940 by Helen Shoaf; Household 208, Lines 1–7).',
      sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/il/cook-county/ed/103-2774/m-t0627-01009-00201.jpg',
      notes: 'Ida Louise bears the circled-X informant mark (§446; Helen Shoaf signed; no family signature). Household 208 includes widowed daughter Marie (surname carried by dash = Weber under §444; age corrected 39 to 40; H-4; bookkeeper, 40 hrs, 52 wks, $1,981 in 1939; industry appears "Food–Ret Company" [uncertain abbreviation, no employer name]). "Same House" for 1935 repeats even for four-year-old grandson James E. contrary to §§481–482 — do NOT date Marie’s return to Chicago from this column.',
      transcript: [
        '### 1940 U.S. CENSUS — CHICAGO WARD 44, ILLINOIS',
        'Address: 2916 Burling Street (Household 208; Owned, Value $2,950)',
        'Enumeration: ED 103-2774, Sheet 62A, April 15, 1940 (NARA T627 Roll 1009, Frame 201; Enumerator Helen Shoaf)',
        '### HOUSEHOLD MEMBERS (LINES 1–7)',
        '- Weber, Joseph B. (Head): Male, age 73, Married; b. Illinois; Plumber, Plumbing & Sewerage (Own Account)',
        '- Weber, Ida Louise (Wife): Female, age 69, Married; b. Illinois (Circled-X Informant per §446)',
        '- Weber [dash surname per §444], Marie (Daughter): Female, age 40 [corrected from 39], Widowed; H-4; Bookkeeper, Food–Ret Company [uncertain, employer unnamed] (40 hrs, 52 wks, $1,981 in 1939; no Moag sons on lines 1–7)',
        '- Weber, Angela (Daughter): Female, age 33, Single; Dictaphone Operator, Advertising ($965)',
        '- Weber, Robert (Son): Male, age 29, Single; Ad Solicitor, Newspaper ($1,031)',
        '- Christensen, Isabel (Daughter): Female, age 35, Married; Bookkeeper, Plumbing & Sewerage ($624)',
        '- Christensen, James E. (Grandson): Male, age 4; b. Illinois ("Same House" improperly repeated in 1935 col. 17 contrary to §§481–482 — do not date Marie’s Chicago move from this column)'
      ].join('\n')
    },
    matthewWeberCensus1870: {
      file: 'sources/matthew-weber-1870-census.jpg',
      thumb: 'sources/thumbs/matthew-weber-1870-census.jpg',
      title: 'Mathias S. & Ann Weber — 1870 U.S. Census (Chicago, IL)',
      year: 1870,
      type: 'census',
      citation: '1870 U.S. Federal Census, 19th Ward, Chicago, Cook County, Illinois, Page 124 (Enumerated June 24, 1870; Dwelling 827, Family 932; Lines 26–35).',
      notes: 'Mathias, 45, is a carpenter. The birthplace column carries ditto marks down from Prussia, even for the younger children. The 1880 schedule lists Illinois for five of them. Do not infer a migration year from this page.',
      transcript: [
        '### 1870 U.S. CENSUS — CHICAGO 19TH WARD, ILLINOIS',
        'Page / Household: Page 124, Dwelling 827, Family 932 (June 24, 1870)',
        'Real / Personal Estate: $12,000 Real Estate · $500 Personal Estate',
        '### HOUSEHOLD MEMBERS (LINES 26–35)',
        '- Webber, Mathias: Age 45, Male, White; Carpenter; b. Prussia (U.S. voting citizen)',
        '- Webber, Ann: Age 42, Female, White; Keeping house; b. Prussia',
        '- Webber, John: 17, collector for piano store [reading uncertain], birthplace ditto',
        '- Webber, Peter: Age 16, Male; Painter; b. Prussia',
        '- Webber, Jacob: Age 13, Male; At School; b. Prussia',
        '- Webber, Nicholas: Age 11, Male; At School; b. Prussia',
        '- Webber, Henry: Age 8, at school, birthplace ditto',
        '- Webber, Joseph: Age 4, birthplace ditto',
        '- Webber, Gertrude: Age 7, at school, birthplace ditto',
        '- Webber, Ann: Age 2, birthplace ditto [compare Illinois in 1880]'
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
      notes: 'Act 130, lower half of page 33. The clerk records Anna Maria Simon in Bierfeld on November 21, 1826, and names Jacob Simon and his wife Gertrudis Reisdorf. The registration time is distinct from the birth hour.',
      transcript: [
        '### GEBURTS-AKT (CIVIL BIRTH ACT) — Nº 130 (ENGLISH TRANSLATION & GERMAN KEY TERMS)',
        'Civil District: Bürgermeisterei Otzenhausen, Kreis Trier, Friedensgerichts-Bezirk Hermeskeil',
        'Record Date & Time: November 21, 1826, at 12:00 noon ("ein und zwanzigsten des Monats November ... Mittags um zwölf Uhr")',
        'Child: Anna Maria Simon of Bierfeld ("von Bierfeld")',
        'Birth: November 21, 1826, Bierfeld, morning [hour appears to read vier, four. Handwriting uncertain.]',
        'Sex Recognized: Female ("weiblich"; "männlich" crossed out)',
        'Father: Jacob Simon, Nagelschmied (nail smith) of Bierfeld',
        'Mother: His wife Gertrudis Reisdorf ("seiner Ehefrau Gertrudis Reisdorf")',
        '### WITNESSES & CIVIL OFFICIAL',
        'Declarant: Jacob Simon, father of the child ("dem Anzeiger und Vater des Kindes")',
        'First Witness: Theodor Grund, Schreiber (clerk), age 49, residing at Marienhuette [place name]',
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
      type: 'photo',
      citation: 'Family portrait attributed to Anna Maria (Simon) Weber, undated.',
      notes: 'Family identification. No inscription, date or place is visible on this print.',
      transcript: [
        '### ARCHIVAL PORTRAIT IDENTIFICATION',
        'Subject: Anna Maria (Simon) Weber ("Annie Weber")',
        'Description: Head and shoulders, dark dress, high collar and brooch. [Identification supplied by the family.]',
      ].join('\n')
    },
    benjaminJonesCensus1871: {
      file: 'sources/benjamin-jones-1871-hamilton-census.jpg',
      thumb: 'sources/thumbs/benjamin-jones-1871-hamilton-census.jpg',
      title: 'Benjamin & Isabella Jones (Hamilton, Ontario) — 1871 Census of Canada',
      year: 1871,
      type: 'census',
      citation: '1871 Census of Canada, Province of Ontario, District No. 24 Hamilton, Sub-District D (St. Lawrence Ward), Page 21, Dwelling 76, Family 76.',
      notes: 'Benjamin Jones appears in dwelling 76 with Isabella and Louisa. The form records England and English for Benjamin. Check the household identification against a marriage or baptism record.',
      transcript: [
        '### 1871 CENSUS OF CANADA — HAMILTON, ONTARIO (ST. LAWRENCE WARD)',
        'District / Page: District No. 24 Hamilton, Sub-District D, Page 21',
        'Dwelling / Family: No. 76 / No. 76 (Lines 1–3)',
        '### JONES HOUSEHOLD',
        '- Jones, Benjamin: 55, widower, carpenter, Baptist. Birthplace England, origin English [conflicts with Wales on Isobelle’s death certificate].',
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
      notes: 'Stewart and Margaret appear in household 22 with Andrew, 20, a cabinet maker. The schedule gives no kinship column. Compare the parents named on Andrew’s 1916 death record.',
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
      citation: 'Grand Lodge of Freemasons of Ireland, membership register, Lodge No. 77, Newry, County Down, second entry.',
      notes: 'Stewart Moag appears on line 2. A later date appears at right without a visible column heading. The page gives no family, occupation, or destination.',
      transcript: [
        '### GRAND LODGE OF FREEMASONS OF IRELAND — MEMBERSHIP REGISTER',
        'Lodge Heading: Nº 77 Newry — Co. Down',
        'Member Name (Line 2): Stewart Moag',
        'Date of Registration: 10 May 1852 (registered alongside John Murdoch & Sam’l Moore)',
        'Right margin: 24 June 1853 [purpose of this date unclear]',
        '### READING THE ENTRY',
        '- Month and year repeat the entry above by ditto marks. No migration date is shown.'
      ].join('\n')
    },
    andrewMoagOwenSound1881: {
      file: 'sources/andrew-moag-1881-owen-sound-census.jpg',
      thumb: 'sources/thumbs/andrew-moag-1881-owen-sound-census.jpg',
      title: 'Andrew & Isabella Moag (Owen Sound, Ontario) — 1881 Census of Canada',
      year: 1881,
      type: 'census',
      citation: '1881 Census of Canada, Ontario, Grey North, Owen Sound, lines 14–20 [very faint].',
      notes: 'Andrew, Isabella and five younger Moags appear together. The scan is faded. Confirm the column values against another copy.',
      transcript: [
        '### 1881 CENSUS OF CANADA — OWEN SOUND, GREY NORTH, ONTARIO',
        'District / Sub-District: District No. 156 Grey North, Town of Owen Sound (Division 2)',
        'Lines: 14–20 [dwelling and family numbers faint]',
        '### HOUSEHOLD MEMBERS [TENTATIVE READINGS]',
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
      notes: 'Edwin’s card gives his wife Catherine as the contact, a change of address and the name of his employer. It gives no job title.',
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
    },
    johnMoagJrTeamQuest1995: {
      file: 'sources/john-a-moag-jr-1995-sun-team-quest.jpg',
      thumb: 'sources/thumbs/john-a-moag-jr-1995-sun-team-quest.jpg',
      title: 'John A. Moag Jr. — Apr. 25, 1995 Baltimore Sun ("Heating Up Team Quest")',
      year: 1995,
      type: 'newspaper',
      citation: 'The Baltimore Sun, April 25, 1995, p. 1C / p. 35 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/373622135/',
      notes: 'Sports front-page profile with office photograph introducing newly appointed Maryland Stadium Authority chair John A. Moag Jr., 40, fast-tracking Baltimore’s bid for an NFL franchise six months before the Ravens deal.',
      transcript: [
        '### THE BALTIMORE SUN • APRIL 25, 1995, P. 1C (P. 35)',
        'Headline: HEATING UP TEAM QUEST — New stadium authority head puts bid for football franchise on fast track',
        'Byline: By Jon Morgan (Photo: Amy Deputy / Sun Staff)',
        'Subject: John A. Moag Jr., 40, newly appointed Chairman of the Maryland Stadium Authority',
        'Key Details: Recommended to Gov. Parris Glendening by mentor Rep. Steny Hoyer to succeed Herbert J. Belgrad; publicly declares he is exploring a lawsuit against the NFL (drawing criticism from NY Giants co-owner Robert Tisch) and vows a tougher, fast-track departure from Belgrad’s patient approach.'
      ].join('\n')
    },
    johnMoagJrBrownsProfile1995: {
      file: 'sources/john-a-moag-jr-1995-sun-browns-profile.jpg',
      thumb: 'sources/thumbs/john-a-moag-jr-1995-sun-browns-profile.jpg',
      title: 'John A. Moag Jr. — Nov. 7, 1995 Baltimore Sun ("Mover Moag comes out of hiding, with a team")',
      year: 1995,
      type: 'newspaper',
      citation: 'The Baltimore Sun, November 7, 1995, p. 6A / p. 6 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/172286558/',
      notes: 'Signature profile published the morning after the Browns-to-Baltimore announcement, detailing his secret talks with Art Modell, childhood near Memorial Stadium, Loyola HS, Washington College, Hoyer aide years, UB Law, Patton Boggs partnership, and quoting father John A. Moag Sr. ("Tenacious").',
      transcript: [
        '### THE BALTIMORE SUN • NOVEMBER 7, 1995, P. 6A (P. 6)',
        'Headline: Mover Moag comes out of hiding, with a team — Stadium Authority chief sees behind-scenes work, risky strategy pay off',
        'Byline: By Jon Morgan and William F. Zorzi Jr.',
        'Subject: John A. Moag Jr., 41, Chairman of the Maryland Stadium Authority',
        'Biographical Extract: Born in Chicago, oldest of six children; moved young to Baltimore near Memorial Stadium (attended St. Bernard’s School, parked cars at Colts games), moved to Pittsburgh at age 9, returned 4½ years later to North Baltimore (at the beginning of 1969) and Loyola HS (’72); Washington College SGA president; $25-a-day driver for then-gubernatorial candidate Steny Hoyer in 1978 and chief legislative aide to Rep. Steny Hoyer; UB Law (1981); youngest partner in Patton, Boggs & Blow (1987). Married to Peggy McManus (McDonogh pre-first teacher); father John A. Moag Sr. (retired Chessie System marketing exec) summed up his success in one word: "Tenacious."'
      ].join('\n')
    },
    johnMoagJrReappointed1998: {
      file: 'sources/john-a-moag-jr-1998-sun-reappointed.jpg',
      thumb: 'sources/thumbs/john-a-moag-jr-1998-sun-reappointed.jpg',
      title: 'John A. Moag Jr. — Feb. 20, 1998 Baltimore Sun ("Glendening reappointing Moag")',
      year: 1998,
      type: 'newspaper',
      citation: 'The Baltimore Sun, February 20, 1998, p. 12D / p. 52 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/172768645/',
      notes: 'Portrait feature covering Gov. Glendening reappointing Moag to his first full four-year term as Maryland Stadium Authority chair (after completing the final two years of retired chair Herbert Belgrad’s term), with Art Modell’s backing despite Orioles owner Peter Angelos’s opposition.',
      transcript: [
        '### THE BALTIMORE SUN • FEBRUARY 20, 1998, P. 12D (P. 52)',
        'Headline: Glendening reappointing Moag — Orioles aren’t thrilled with governor’s decision',
        'Byline: By Jon Morgan (Photo: Algerina Perna / Sun Staff)',
        'Key Details: Reports Gov. Parris N. Glendening’s reappointment of Patton Boggs LLP partner John A. Moag Jr. to his first full four-year term chairing the Maryland Stadium Authority (after completing the final two years of retired chair Herbert Belgrad’s term); credits Moag with landing the Ravens and quotes Ravens owner Art Modell praising his leadership.'
      ].join('\n')
    },
    johnMoagJrLeggMason1998: {
      file: 'sources/john-a-moag-jr-1998-sun-legg-mason.jpg',
      thumb: 'sources/thumbs/john-a-moag-jr-1998-sun-legg-mason.jpg',
      title: 'John A. Moag Jr. — May 29, 1998 Baltimore Sun ("Moag joining Legg Mason")',
      year: 1998,
      type: 'newspaper',
      citation: 'The Baltimore Sun, May 29, 1998, p. 1C / p. 39 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/173569874/',
      notes: 'Business section front-page feature announcing John A. Moag Jr., 43, leaving Patton Boggs to serve as first head (based in Baltimore) of Legg Mason Wood Walker’s professional sports industry group, which had existed for several years out of its Philadelphia real-estate department.',
      transcript: [
        '### THE BALTIMORE SUN • MAY 29, 1998, P. 1C (P. 39)',
        'Headline: Moag joining Legg Mason — He’ll head group servicing the sports industry',
        'Byline: By Mark Guidera',
        'Key Details: Reports John A. Moag Jr., 43, departing Patton Boggs LLP to serve as managing director and first head (based in Baltimore) of Legg Mason Wood Walker Inc.’s professional sports industry group — which had operated "for several years" out of its Philadelphia real-estate department — praised by Chairman/CEO Raymond A. "Chip" Mason.'
      ].join('\n')
    },
    tonyMoagPennLax1981: {
      file: 'sources/tony-moag-1981-sun-penn-lacrosse.jpg',
      thumb: 'sources/thumbs/tony-moag-1981-sun-penn-lacrosse.jpg',
      title: 'Tony Moag (UPenn Hat Trick vs. Yale) — Mar. 29, 1981 Baltimore Sun',
      year: 1981,
      type: 'newspaper',
      citation: 'The Baltimore Sun, March 29, 1981, p. 22 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/377506087/',
      notes: 'College lacrosse roundup and box score recording Tony Moag’s 3 goals (hat trick) in undefeated University of Pennsylvania’s 13–5 victory over Yale.',
      transcript: [
        '### THE BALTIMORE SUN • MARCH 29, 1981, P. 22',
        'Section: Sports — College Lacrosse Roundup & Summaries',
        'Game: Pennsylvania 13, Yale 5 (Penn improves to 4–0)',
        'Highlight: Tony Moag scored 3 goals (listed in summary box as "P—Moag 3") as Pennsylvania defeated Yale 13–5.'
      ].join('\n')
    },
    tonyMoagEngagement1985: {
      file: 'sources/tony-moag-1985-sun-engagement.jpg',
      thumb: 'sources/thumbs/tony-moag-1985-sun-engagement.jpg',
      title: 'Anthony Gerard Moag & Elizabeth Macsherry — Sept. 8, 1985 Baltimore Sun Engagement',
      year: 1985,
      type: 'newspaper',
      citation: 'The Baltimore Sun, September 8, 1985, p. 10H / p. 130 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/377607553/',
      notes: 'Engagement announcement confirming middle name Gerard, Loyola High School, University of Pennsylvania degree, Greenwich CT residence, and marriage to Elizabeth Kilty Macsherry.',
      transcript: [
        '### THE BALTIMORE SUN • SEPTEMBER 8, 1985, P. 10H (P. 130)',
        'Heading: Moag–Macsherry (People / Engagements)',
        'Bride: Elizabeth Kilty Macsherry, daughter of Mr. and Mrs. John H. Macsherry of Roland Park (Maryvale Preparatory School & Western Maryland College)',
        'Groom: Anthony Gerard Moag of Greenwich, Conn., son of Mr. and Mrs. John A. Moag of Cleveland (Loyola High School & University of Pennsylvania)',
        'Wedding: Planned for November 1985.'
      ].join('\n')
    },
    tonyMoagIbm1986: {
      file: 'sources/tony-moag-1986-journal-news-ibm.jpg',
      thumb: 'sources/thumbs/tony-moag-1986-journal-news-ibm.jpg',
      title: 'Tony Moag (Whiting-Turner, IBM Palisades) — Aug. 9, 1986 Journal News (NY)',
      year: 1986,
      type: 'newspaper',
      citation: 'The Journal News (White Plains / Rockland County, NY), August 9, 1986, p. A3 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/163288659/',
      notes: 'Early Whiting-Turner Contracting Co. project press mention identifying Tony Moag on-site at the $58.9M IBM Palisades education center project in Rockland County, NY.',
      transcript: [
        '### THE JOURNAL NEWS (ROCKLAND COUNTY, NY) • AUGUST 9, 1986, P. A3',
        'Headline: Dirt from IBM Palisades site not credited to Orangetown',
        'Byline: By Alan Snel',
        'Mention: Identifies Tony Moag as a Whiting-Turner Contracting Co. spokesman reached at the firm’s trailer office on the $58.9 million, 462,000-sq-ft IBM education center construction site in Palisades, NY.'
      ].join('\n')
    },
    gavinMoagAllMetro1980: {
      file: 'sources/gavin-moag-1980-sun-all-metro.jpg',
      thumb: 'sources/thumbs/gavin-moag-1980-sun-all-metro.jpg',
      title: 'Gavin Moag (All-Metro First Team Goalie, Loyola) — June 1, 1980 Baltimore Sun',
      year: 1980,
      type: 'newspaper',
      citation: 'The Baltimore Sun, June 1, 1980, p. C20 / p. 40 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/377546230/',
      notes: 'Full-page 1980 All-Metro Lacrosse First Team spread featuring Gavin Moag’s Loyola portrait photograph and praising his clutch MSA championship goaltending.',
      transcript: [
        '### THE BALTIMORE SUN • JUNE 1, 1980, P. C20 (P. 40)',
        'Headline: Andy Smith heads lacrosse stars — Loyola, St. Mary’s each place 3 players on All-Metro',
        'Byline: By Bill Glauber',
        'Honor: First-Team All-Metro Goalie — Gavin Moag, Loyola, senior (with uniform portrait photo)',
        'Highlight: Praises his standout postseason goaltending during Loyola’s MSA championship run, noting several important saves in Loyola’s two victories over St. Paul’s, stymieing Gilman in the fourth quarter of both contests, and frustrating Calvert Hall in the 8–3 championship game.'
      ].join('\n')
    },
    gavinMoagTowson1984: {
      file: 'sources/gavin-moag-1984-eveningsun-towson.jpg',
      thumb: 'sources/thumbs/gavin-moag-1984-eveningsun-towson.jpg',
      title: 'Gavin Moag — Apr. 20, 1984 Evening Sun ("Moag beats painful wait for Towson")',
      year: 1984,
      type: 'newspaper',
      citation: 'The Evening Sun (Baltimore), April 20, 1984, p. C4 / p. 22 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/371728656/',
      notes: 'Signature biographical sports profile with action photo recounting Gavin Moag’s path from Chicago, Pittsburgh, and Baltimore and Loyola All-Metro honors through injuries and two years as 3rd-stringer to First-Team All-ECC and Towson senior tri-captain.',
      transcript: [
        '### THE EVENING SUN (BALTIMORE) • APRIL 20, 1984, P. C4 (P. 22)',
        'Column & Headline: COLLEGES / Doug Brown — Moag beats painful wait for Towson',
        'Subject: Gavin Moag, Towson State University senior tri-captain goalkeeper (with action photo)',
        'Biographical Extract: Born in Chicago, moved to Pittsburgh, then settled in Baltimore; tried midfielder for one week in second grade and switched to goalie because "They needed a goalie"; earned All-Metro honors at Loyola despite weighing 120 lbs; waited two seasons at Towson under Coach Carl Runk while overcoming broken bones in both hands, wrenched knees, a separated shoulder, ankle sprains, and arthroscopic knee surgery before recording 216 saves and First-Team All-ECC honors in 1983 (10–4) and leading No. 8 Towson to a 7–1 start in 1984.'
      ].join('\n')
    },
    gavinMoagThunder1987: {
      file: 'sources/gavin-moag-1987-sun-thunder-debut.jpg',
      thumb: 'sources/thumbs/gavin-moag-1987-sun-thunder-debut.jpg',
      title: 'Gavin Moag (20 Saves in Baltimore Thunder Debut) — Jan. 25, 1987 Baltimore Sun',
      year: 1987,
      type: 'newspaper',
      citation: 'The Baltimore Sun, January 25, 1987, p. 21C / p. 49 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/377773829/',
      notes: 'Banner game story and box score from the inaugural Baltimore Thunder home debut (20–19 OT win over Philadelphia Wings before 6,593 fans), where Cornell alum Dave Sheain made 17 first-half saves and Gavin Moag recorded 20 saves during his stint in goal.',
      transcript: [
        '### THE BALTIMORE SUN • JANUARY 25, 1987, P. 21C (P. 49)',
        'Headline: Thunder clips Wings, 20–19, before 6,593 in Baltimore debut',
        'Byline: By James H. Jackson',
        'Event: Inaugural Eagle Pro Box Lacrosse League home opener at Baltimore Arena (Baltimore Thunder 20, Philadelphia Wings 19, OT)',
        'Performance: Dave Sheain (Cornell) made 17 first-half saves and Gavin Moag (Towson) recorded 20 saves during his stint in goal as Baltimore sealed its first home victory in overtime.'
      ].join('\n')
    },
    brendanMoagMount1995: {
      file: 'sources/brendan-moag-1995-gettysburg-mount.jpg',
      thumb: 'sources/thumbs/brendan-moag-1995-gettysburg-mount.jpg',
      title: 'Brendan Moag (Mount St. Mary’s Lacrosse) — Mar. 24, 1995 Gettysburg Times',
      year: 1995,
      type: 'newspaper',
      citation: 'The Gettysburg Times (Gettysburg, PA), March 24, 1995, p. B2 / p. 16 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/55663216/',
      notes: 'Mount St. Mary’s game report and box score recording Brendan Moag scoring the Mountaineers’ opening goal against Stony Brook.',
      transcript: [
        '### THE GETTYSBURG TIMES (PA) • MARCH 24, 1995, P. B2 (P. 16)',
        'Headline: Mount laxers fall to Stony Brook',
        'Game: Stony Brook 13, Mount St. Mary’s 3',
        'Highlight: Notes Brendan Moag scored Mount St. Mary’s first goal at 6:06 of the first half (confirmed in official box score).'
      ].join('\n')
    },
    brendanMoagPreview1996: {
      file: 'sources/brendan-moag-1996-sun-lacrosse-preview.jpg',
      thumb: 'sources/thumbs/brendan-moag-1996-sun-lacrosse-preview.jpg',
      title: 'Brendan Moag (Mount St. Mary’s Top Returnee) — Feb. 23, 1996 Baltimore Sun',
      year: 1996,
      type: 'newspaper',
      citation: 'The Baltimore Sun, February 23, 1996, p. 4D / p. 40 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/171322938/',
      notes: 'Baltimore Sun 1996 Division I College Lacrosse Preview naming midfielder Brendan Moag among Mount St. Mary’s five top returnees.',
      transcript: [
        '### THE BALTIMORE SUN • FEBRUARY 23, 1996, P. 4D (P. 40)',
        'Section: Lacrosse Preview — Select Division I teams at a glance (Mount St. Mary’s)',
        'Coach: Tom Gravante (entering inaugural provisional MAAC season)',
        'Top Returnees Listed: Matt Moran (Sr., A), Todd Sauer (Sr., A), Brendan Moag (Sr., M), Ed Grant (Sr., D), Jon Conrey (Sr., G).'
      ].join('\n')
    },
    brendanMoagFourGoals1997: {
      file: 'sources/brendan-moag-1997-sun-four-goals.jpg',
      thumb: 'sources/thumbs/brendan-moag-1997-sun-four-goals.jpg',
      title: 'Brendan Moag (Career-High 4 Goals for Mount St. Mary’s) — Mar. 16, 1997 Baltimore Sun',
      year: 1997,
      type: 'newspaper',
      citation: 'The Baltimore Sun, March 16, 1997, p. 12C / p. 44 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/172828997/',
      notes: 'College lacrosse state roundup highlighting Brendan Moag’s career-high four-goal performance for Mount St. Mary’s against Radford.',
      transcript: [
        '### THE BALTIMORE SUN • MARCH 16, 1997, P. 12C (P. 44)',
        'Headline: Towson rolls by Vermont; Mount falls to Radford (State Roundup)',
        'Game: Radford 12, Mount St. Mary’s 10',
        'Highlight: Reports Brendan Moag finished with a career-high four goals for Mount St. Mary’s (2–3).'
      ].join('\n')
    },
    jenniferMoagEngagement1980: {
      file: 'sources/jennifer-moag-1980-sun-engagement.jpg',
      thumb: 'sources/thumbs/jennifer-moag-1980-sun-engagement.jpg',
      title: 'Jennifer Ann Moag & Charles Foster Black — Feb. 24, 1980 Baltimore Sun Engagement',
      year: 1980,
      type: 'newspaper',
      citation: 'The Baltimore Sun, February 24, 1980, p. E8 / p. 62 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/377525736/',
      notes: 'Featured engagement portrait and announcement [left edge of article column clipped] naming Jennifer Ann Moag (Pinehurst; [Maryvale Preparatory] School & attending [Villa Julie] College), groom Charles Foster Black (Poplar Hill; [Gilman] School & Washington [College]), and both grandmothers ([Mrs. Vernon] Swanson & Mrs. John [Andrew Moag]).',
      transcript: [
        '### THE BALTIMORE SUN • FEBRUARY 24, 1980, P. E8 (P. 62)',
        'Headline: [Miss] Moag to marry Mr. Black (with intact portrait photograph and caption; [left edge of column clipped])',
        'Bride: Jennifer Ann Moag, daughter of [Mr. and Mrs.] John Andrew Moag of Pinehurst (graduate of [Maryvale Preparatory] School; attending [Villa Julie Coll]ege)',
        'Grandmothers Named: [Mrs. Vernon Sw]anson of Rodgers Forge, [the late Mr.] Swanson, and Mrs. John [Andrew Moag, of] Chicago',
        'Groom: Charles Foster Black, son of Mr. [and Mrs. Walter] Evan Black Jr. of Poplar Hill (graduate of [Gilman] School & Washington [College, Chest]ertown)',
        'Wedding: [September] wedding planned.'
      ].join('\n')
    },
    johnMoagSrCapitalHolding1989: {
      file: 'sources/john-a-moag-sr-1989-eveningsun-capital-holding.jpg',
      thumb: 'sources/thumbs/john-a-moag-sr-1989-eveningsun-capital-holding.jpg',
      title: 'John A. Moag Sr. (Capital Holding Corp. / ex-CSX AVP) — Apr. 10, 1989 Evening Sun',
      year: 1989,
      type: 'newspaper',
      citation: 'The Evening Sun (Baltimore), April 10, 1989, p. C2 / p. 16 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/372717487/',
      notes: 'Business people portrait blurb noting his post-CSX appointment with Capital Holding Corp. and adult education consulting at the College of Notre Dame of Maryland.',
      transcript: [
        '### THE EVENING SUN (BALTIMORE) • APRIL 10, 1989, P. C2 (P. 16)',
        'Section: ...on business people (with portrait headshot)',
        'Headline: Capital Holding Corp.',
        'Career Details: Reports John A. Moag Sr.’s appointment as Baltimore-area marketing representative for Capital Holding Corp.’s Home Income Security Plan (reverse mortgages); notes his prior service as assistant vice president for CSX Transportation and adult-education consulting at the College of Notre Dame of Maryland.'
      ].join('\n')
    },
    johnMoagSrObit2011: {
      file: 'sources/john-a-moag-sr-2011-sun-obit.jpg',
      thumb: 'sources/thumbs/john-a-moag-sr-2011-sun-obit.jpg',
      title: 'John A. Moag Sr. — June 20, 2011 Baltimore Sun Feature Obituary',
      year: 2011,
      type: 'newspaper',
      citation: 'The Baltimore Sun, June 20, 2011, p. A12 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/252776537/',
      notes: 'Full staff obituary by Frederick N. Rasmussen documenting his death ("died Tuesday" [June 14, 2011]) at age 80, U.S. Army service in Heidelberg, railroad rise from Illinois Central mailroom (1954) to CSX marketing executive, becoming the first male graduate of the College of Notre Dame of Maryland at age 50, and St. Ignatius Academy philanthropy.',
      transcript: [
        '### THE BALTIMORE SUN • JUNE 20, 2011, P. A12',
        'Headline: John A. Moag Sr. — CSX marketing executive got his start in a Central Illinois mailroom; volunteer for St. Ignatius, Franciscan Sisters',
        'Byline: By Frederick N. Rasmussen (with portrait photo)',
        'Vital Details: Died Tuesday [June 14, 2011] from complications of a stroke, age 80, at Gilchrist Hospice Care in Towson (Blakehurst resident); born Detroit, raised Chicago (St. Norbert HS ’49); U.S. Army service in Heidelberg, Germany.',
        'Career & Education: Started in Illinois Central Railroad mailroom (1954), joined B&O (1962), moved to Baltimore (1963), led Auto-Trans marketing for C&O/B&O, Chessie System, and CSX until retiring in 1986. Enrolled at the College of Notre Dame of Maryland at age 50 and became its first male graduate.',
        'Philanthropy & Family: Endowed a $100,000 scholarship at St. Ignatius Academy and served on the Franciscan Center board. Survived by six children (John A. Moag Jr., Anthony "Tony" Moag, Gavin Moag, Brendan Moag, Elizabeth Moag, and Jennifer Moag Black), 18 grandchildren, and five great-grandchildren; predeceased in April [57 days earlier] by wife Joan.'
      ].join('\n')
    },
    josephMoagNorthwestern1960: {
      file: 'sources/joseph-moag-1960-tribune-northwestern.jpg',
      thumb: 'sources/thumbs/joseph-moag-1960-tribune-northwestern.jpg',
      title: 'Joseph S. Moag (Northwestern Business Faculty Appointment) — Sept. 25, 1960 Chicago Tribune',
      year: 1960,
      type: 'newspaper',
      citation: 'Chicago Sunday Tribune, September 25, 1960, Part 3, p. 9 / p. 23 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/374686992/',
      notes: 'Announces Joseph S. Moag’s appointment as instructor in business writing at Northwestern University’s School of Business (later Kellogg School of Management).',
      transcript: [
        '### CHICAGO SUNDAY TRIBUNE • SEPTEMBER 25, 1960, PART 3, P. 9 (P. 23)',
        'Headline: NORTHWESTERN NAMES SIX TO SCHOOL STAFF',
        'Appointment: Dean Richard H. Donham announced Joseph S. Moag (1719 Touhy Ave.) as instructor in the business writing department of Northwestern University’s School of Business, following his M.A. in English from Northwestern and service as departmental research assistant.'
      ].join('\n')
    },
    josephMoagWorkshop1966: {
      file: 'sources/joseph-moag-1966-alton-workshop.jpg',
      thumb: 'sources/thumbs/joseph-moag-1966-alton-workshop.jpg',
      title: 'Dr. Joseph Moag (Northwestern Business Professor) — May 21, 1966 Alton Evening Telegraph',
      year: 1966,
      type: 'newspaper',
      citation: 'Alton Evening Telegraph (Alton, IL), May 21, 1966, p. A-5 / p. 5 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/14793083/',
      notes: 'Features Dr. Joseph Moag, professor in Northwestern’s School of Business, headlining a statewide Illinois communications workshop at Alton State Hospital.',
      transcript: [
        '### ALTON EVENING TELEGRAPH (IL) • MAY 21, 1966, P. A-5 (P. 5)',
        'Headline: 2-Day Workshop Opens Monday at Alton State',
        'Speaker: Dr. Joseph Moag, professor in the School of Business at Northwestern University, featured speaker for volunteer supervisors from 14 Illinois mental health institutions on effective oral communication and report preparation.'
      ].join('\n')
    },
    josephMoagObit2010: {
      file: 'sources/joseph-moag-2010-tribune-obit.jpg',
      thumb: 'sources/thumbs/joseph-moag-2010-tribune-obit.jpg',
      title: 'Prof. Joseph S. Moag — Oct. 31, 2010 Chicago Tribune Death Notice',
      year: 2010,
      type: 'newspaper',
      citation: 'Chicago Tribune, October 31, 2010, Section 1, p. 32 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/233325682/',
      notes: 'Chicago Tribune obituary confirming Oct. 27, 2010 death at age 80 in Evanston, military veteran flag emblem, Kellogg Professor Emeritus status, wife Helen (née Thorn), children, and brothers John (Joan) and James (Linda).',
      transcript: [
        '### CHICAGO TRIBUNE • OCTOBER 31, 2010, SECTION 1, P. 32',
        'Heading: MOAG, JOSEPH S. [with U.S. veteran flag emblem]',
        'Vital Details: Age 80, of Evanston, passed away Oct. 27, 2010.',
        'Career: Professor Emeritus, Kellogg School of Management, Northwestern University.',
        'Survivors: Wife Helen (née Thorn); children Alicia (Scott) Stahlberg, Peter, Joseph, and the late David Moag; four grandchildren and one great-grandson; brothers John (Joan) and James (Linda) Moag.',
        'Services: Wm. H. Scott Funeral Home, Wilmette; Memorial Mass at St. Mary Church, Evanston.'
      ].join('\n')
    },
    jamesMoagLeoBurnett1982: {
      file: 'sources/james-moag-1982-tribune-leo-burnett.jpg',
      thumb: 'sources/thumbs/james-moag-1982-tribune-leo-burnett.jpg',
      title: 'James Moag Elected VP of Leo Burnett Co. — May 20, 1982 Chicago Tribune',
      year: 1982,
      type: 'newspaper',
      citation: 'Chicago Tribune, May 20, 1982, Section 2, p. 5 / p. 29 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/387906447/',
      notes: 'George Lazarus advertising column ("On the move") announcing James Moag’s election as Vice President at Chicago advertising agency Leo Burnett Co.',
      transcript: [
        '### CHICAGO TRIBUNE • MAY 20, 1982, SECTION 2, P. 5 (P. 29)',
        'Column: George Lazarus ("On the move")',
        'Notice: Reports Robert Blumer, James Moag, and Linda Reynolds were elected Vice Presidents at Leo Burnett Co.'
      ].join('\n')
    },
    jamesMoagLindaObit2025: {
      file: 'sources/james-moag-2025-tribune-linda-obit.jpg',
      thumb: 'sources/thumbs/james-moag-2025-tribune-linda-obit.jpg',
      title: 'Linda M. Moag (Wife of James Moag, 63 Years) — Nov. 9, 2025 Chicago Tribune Obituary',
      year: 2025,
      type: 'newspaper',
      citation: 'Chicago Tribune, November 9, 2025, Section 1, p. 21 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/1270899336/',
      notes: 'Chicago Tribune obituary of Linda Marie Moag (née Volkers, d. Oct. 24, 2025, Northbrook) confirming 63 years of marriage to James Moag and noting they met while both worked at Leo Burnett Advertising Agency.',
      transcript: [
        '### CHICAGO TRIBUNE • NOVEMBER 9, 2025, SECTION 1, P. 21',
        'Heading: Moag, Linda M. (with portrait photo)',
        'Vital Details: Linda Marie Moag, née Volkers, of Northbrook, died Oct. 24, 2025.',
        'Family & Leo Burnett Note: Loving wife of 63 years to James Moag; notes Linda met him while both worked at Leo Burnett Advertising Agency; mother of Andrew and Christopher (Tracy) and grandmother of four. Services handled by Smith-Corcoran Funeral Homes.'
      ].join('\n')
    },
    bethMoagSenateRes1979: {
      file: 'sources/beth-moag-1979-sun-senate-resolution.jpg',
      thumb: 'sources/thumbs/beth-moag-1979-sun-senate-resolution.jpg',
      title: 'Maryland Senate Resolution SR 475 to Michael & Beth Lang — Apr. 6, 1979 Baltimore Sun',
      year: 1979,
      type: 'newspaper',
      citation: 'The Baltimore Sun, April 6, 1979, p. D5 / p. 53 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/372938665/',
      notes: 'General Assembly summary recording passage of Maryland Senate Resolution SR 475 congratulating Michael and Beth Lang (sponsored by Sen. Crawford during the era when brother John A. Moag Jr. worked in Annapolis).',
      transcript: [
        '### THE BALTIMORE SUN • APRIL 6, 1979, P. D5 (P. 53)',
        'Section: [Legislative actions of the General Assembly —] SENATE / Resolutions adopted',
        'Entry: SR 475—CONGRATULATIONS—by Crawford—To Michael and Beth Lang.'
      ].join('\n')
    },
    bethMoagWeddingParty1979: {
      file: 'sources/beth-moag-1979-sun-moag-wedding.jpg',
      thumb: 'sources/thumbs/beth-moag-1979-sun-moag-wedding.jpg',
      title: 'John A. Moag Jr. Wedding Naming Bridesmaid Mrs. Michael Lang — Sept. 30, 1979 Baltimore Sun',
      year: 1979,
      type: 'newspaper',
      citation: 'The Baltimore Sun, September 30, 1979, p. E10 / p. 76 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/377555895/',
      notes: 'Wedding notice and bridal portrait for brother John Andrew Moag Jr. and Margaret Ann McManus at Loyola College Chapel naming sister Mrs. Michael Lang [Elizabeth "Beth" Moag] as bridesmaid alongside sister Jennifer Moag and brothers Anthony G. and Gavin G. Moag as ushers.',
      transcript: [
        '### THE BALTIMORE SUN • SEPTEMBER 30, 1979, P. E10 (P. 76)',
        'Headline: Miss McManus wed (with bridal portrait of Mrs. John Andrew Moag, Jr.)',
        'Couple: Margaret Ann McManus (daughter of Mr. and Mrs. George W. McManus, Jr., of Greenway) and John Andrew Moag, Jr. (son of Mr. and Mrs. John A. Moag, of Rodgers Forge), married at Loyola College Chapel.',
        'Wedding Party: Lists sisters of the bridegroom Mrs. Michael Lang [Beth Moag] and Miss Jennifer Moag as bridesmaids, and brothers Anthony G. Moag and Gavin G. Moag alongside bride’s brother George W. McManus 3d among the ushers. Also names grandmothers Mrs. George W. McManus of Arbutus, Mrs. Vernon Swanson of Chicago, and Mrs. John Moag of Chicago.'
      ].join('\n')
    },
    josephinePlattnerObit1988: {
      file: 'sources/josephine-plattner-1988-sun-obit.jpg',
      thumb: 'sources/thumbs/josephine-plattner-1988-sun-obit.jpg',
      title: 'Josephine A. (Plattner) Swanson Death Notice (Names Beth Lang) — Sept. 23, 1988 Baltimore Sun',
      year: 1988,
      type: 'newspaper',
      citation: 'The Baltimore Sun, September 23, 1988, p. C13 / p. 37 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/378183895/',
      notes: 'Death notice of maternal grandmother Josephine A. Swanson (née Plattner, d. Sept. 20, 1988), naming daughter Joan C. Moag, son-in-law John A. Moag Sr., and grandchildren John Moag Jr., Beth Lang, Jennifer Black, Tony Moag, Gavin Moag, and Brandan [Brendan] Moag.',
      transcript: [
        '### THE BALTIMORE SUN • SEPTEMBER 23, 1988, P. C13 (P. 37)',
        'Heading: SWANSON',
        'Vital Details: Josephine A. (née Plattner) Swanson died September 20, 1988; Mass of Christian Burial at the Lady Chapel, Cathedral of Mary Our Queen; interment Dulaney Valley Memorial Gardens.',
        'Survivors Named: Daughter Joan C. Moag, son-in-law John A. Moag Sr., six grandchildren (John Moag Jr., Beth Lang, Jennifer Black, Tony Moag, Gavin Moag, and Brandan [Brendan] Moag), and nine great-grandchildren.'
      ].join('\n')
    },
    johnMoagKofC1931: {
      file: 'sources/john-andrew-moag-1931-detroitnews-kofc.jpg',
      thumb: 'sources/thumbs/john-andrew-moag-1931-detroitnews-kofc.jpg',
      title: 'Jack Moag (Dearborn K. of C. Portrait Photo) — Feb. 8, 1931 Detroit News',
      year: 1931,
      type: 'newspaper',
      citation: 'The Detroit News, February 8, 1931, Home & Society p. 14 / p. 48 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/1379047640/',
      notes: 'Rare contemporary posed group photograph picturing Jack Moag (far left) among five standing men and one circular inset (six total) — four end men Jack Moag, Charles Gordon [brother-in-law], Carroll Murphy, and Jack V. Kahoun, musical director & soloist Charles W. Wiggle, and inset interlocutor & monologist Alvin D. Fry, Sr. — for Dearborn Council No. 2401, Knights of Columbus ("Ye Olde Tyme Minstrels" at Sacred Heart Auditorium, Military & Michigan Aves.).',
      transcript: [
        '### THE DETROIT NEWS • FEBRUARY 8, 1931, P. 48',
        'Headline: SOME OF THE K. OF C. MINSTREL MEN',
        'Photograph Identification: Pictures six principals (five standing + one circular inset) for Dearborn Council No. 2401, Knights of Columbus ("Ye Olde Tyme Minstrels" at Sacred Heart Auditorium, Military & Michigan Aves.): standing from left, four end men Jack Moag, Charles Gordon [brother-in-law via Beatrice Flemming’s sister], Carroll Murphy, and Jack V. Kahoun, plus fifth standing figure Charles W. Wiggle (musical director & soloist); circular inset Alvin D. Fry, Sr. (interlocutor & monologist).'
      ].join('\n')
    },
    beatriceFlemmingObit1927: {
      file: 'sources/beatrice-flemming-1927-detroitnews-obit.jpg',
      thumb: 'sources/thumbs/beatrice-flemming-1927-detroitnews-obit.jpg',
      title: 'Beatrice (Flemming) Moag — Apr. 22, 1927 Detroit News Death Notice',
      year: 1927,
      type: 'newspaper',
      citation: 'The Detroit News, April 22, 1927, p. 52 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/1378899210/',
      notes: 'Contemporary death notice naming husband Jack, parents Mr. and Mrs. A. W. Flemming, sister Mrs. Charles Gordon, brothers Albert E. and Arthur Flemming, and aunt’s residence at 12024 Cheyenne Ave.',
      transcript: [
        '### THE DETROIT NEWS • APRIL 22, 1927, P. 52',
        'Heading: MOAG (nee Flemming)',
        'Notice: Beatrice, beloved wife of Jack, darling daughter of Mr. and Mrs. A. W. Flemming, beloved sister of Mrs. Charles Gordon, Albert E., and Arthur Flemming. Funeral from aunt’s residence, 12024 Cheyenne Ave. Time of funeral later.'
      ].join('\n')
    },
    edwinMoagMarriage1935: {
      file: 'sources/edwin-stewart-moag-1935-freepress-marriage-license.jpg',
      thumb: 'sources/thumbs/edwin-stewart-moag-1935-freepress-marriage-license.jpg',
      title: 'Edwin S. Moag & Catherine Walsh Marriage License — May 10, 1935 Detroit Free Press',
      year: 1935,
      type: 'newspaper',
      citation: 'Detroit Free Press, May 10, 1935, p. 26 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/97829214/',
      notes: 'Detroit vital statistics column recording marriage license issued to Edwin S. Moag (age 28) and Catherine Walsh (age 26).',
      transcript: [
        '### DETROIT FREE PRESS • MAY 10, 1935, P. 26',
        'Section: Vital Statistics of Detroit — Marriage Licenses',
        'Entry: Edwin S. Moag, 28; Catherine Walsh, 26.'
      ].join('\n')
    },
    edwinMoagCatherineObit1960: {
      file: 'sources/edwin-stewart-moag-1960-detroitnews-catherine-obit.jpg',
      thumb: 'sources/thumbs/edwin-stewart-moag-1960-detroitnews-catherine-obit.jpg',
      title: 'Catherine (Walsh) Moag (Wife of Edwin S. Moag) — Mar. 23, 1960 Detroit News Death Notice',
      year: 1960,
      type: 'newspaper',
      citation: 'The Detroit News, March 23, 1960, p. 7-D / p. 51 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/1409443182/',
      notes: 'Death notice confirming Catherine Moag’s March 22, 1960 passing, husband Edwin S. Moag, children Dennis S., Mrs. Anthony Fonte (Mary Ann), Maureen, and Sally, and siblings Leon J. Walsh and Mrs. Walter J. Dunne.',
      transcript: [
        '### THE DETROIT NEWS • MARCH 23, 1960, P. 7-D (P. 51)',
        'Heading: MOAG—Catherine',
        'Notice: March 22 [1960], beloved wife of Edwin S., dear mother of Dennis S., Mrs. Anthony Fonte (Mary Ann), Maureen, and Sally; sister of Leon J. Walsh and Mrs. Walter J. Dunne. Funeral from Ted C. Sullivan Funeral Home to Precious Blood Church.'
      ].join('\n')
    },
    edwinMoagObit1994: {
      file: 'sources/edwin-stewart-moag-1994-freepress-obit.jpg',
      thumb: 'sources/thumbs/edwin-stewart-moag-1994-freepress-obit.jpg',
      title: 'Edwin S. Moag — Mar. 23, 1994 Detroit Free Press Death Notice',
      year: 1994,
      type: 'newspaper',
      citation: 'Detroit Free Press, March 23, 1994, p. 2B / p. 16 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/97751152/',
      notes: 'Death notice confirming Edwin S. Moag’s March 18, 1994 passing at age 87, late wife Catherine, children Mary (Tony) Fonte, Maureen, Sally, and late Dennis, grandchildren, great-grandchildren, and Memorial Mass at St. Collette Church, Livonia.',
      transcript: [
        '### DETROIT FREE PRESS • MARCH 23, 1994, P. 2B (P. 16)',
        'Heading: MOAG — EDWIN S.',
        'Vital Details: Age 87, died March 18, 1994; beloved husband of the late Catherine.',
        'Survivors & Service: Children Mary (Tony) Fonte, Maureen, Sally, and the late Dennis; grandchildren Mark, Sandy, Kevin, Chris, Kristin, Sue, and Teri; great-grandfather of Callee and Patrick Kelly; Memorial Mass at St. Collette Church, Livonia.'
      ].join('\n')
    },
    marieWeberObit1994: {
      file: 'sources/marie-weber-1994-tribune-obit.jpg',
      thumb: 'sources/thumbs/marie-weber-1994-tribune-obit.jpg',
      title: 'Marie W. (Weber) Moag — Oct. 2, 1994 Chicago Tribune Death Notice',
      year: 1994,
      type: 'newspaper',
      citation: 'Chicago Tribune, October 2, 1994, Sec. 2, p. 7 / p. 111 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/167146695/',
      notes: 'Chicago Tribune death notice confirming Marie W. Moag, age 94, of Chicago and Evanston, sons Joseph (Helen), John (Joan), and James (Linda) Moag, 12 grandchildren, 17 great-grandchildren, and surviving sister Isabel Christensen.',
      transcript: [
        '### CHICAGO TRIBUNE • OCTOBER 2, 1994, SEC. 2, P. 7 (P. 111)',
        'Heading: MOAG',
        'Notice: Marie W. Moag, age 94, of Chicago and Evanston; beloved mother of Joseph (Helen), John (Joan), and James (Linda) Moag; loving grandmother of 12 and great-grandmother of 17; dear sister of Isabel Christensen. Funeral Mass and interment private.'
      ].join('\n')
    },
    josephWeberObit1942: {
      file: 'sources/joseph-weber-1942-tribune-obit.jpg',
      thumb: 'sources/thumbs/joseph-weber-1942-tribune-obit.jpg',
      title: 'Joseph B. Weber (Master Plumber & Chicago Zouaves Captain) — Dec. 9, 1942 Chicago Tribune',
      year: 1942,
      type: 'newspaper',
      citation: 'Chicago Tribune, December 9, 1942, p. 26 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/370748612/',
      notes: 'Editorial obituary revealing that lifelong Chicago resident Joseph B. Weber (age 76, 2916 Burling St.) was a captain in the old Chicago Zouaves and a master plumber since 1905.',
      transcript: [
        '### CHICAGO TRIBUNE • DECEMBER 9, 1942, P. 26 (OBITUARIES)',
        'Heading: Joseph B. Weber.',
        'Summary: Died Monday [Dec. 7, 1942] at his home, 2916 Burling St., age 76; lifetime Chicago resident, captain in the old Chicago Zouaves, and master plumber since 1905; services at St. Sebastian’s Church; survived by widow Ida, five daughters, and two sons.'
      ].join('\n')
    },
    josephWeberNotice1942: {
      file: 'sources/joseph-weber-1942-tribune-notice.jpg',
      thumb: 'sources/thumbs/joseph-weber-1942-tribune-notice.jpg',
      title: 'Joseph B. Weber — Dec. 9, 1942 Chicago Tribune Death Notice',
      year: 1942,
      type: 'newspaper',
      citation: 'Chicago Tribune, December 9, 1942, p. 26 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/370748612/',
      notes: 'Paid death notice confirming Dec. 7, 1942 death, wife Ida Louise née Bies, all seven children (Dorothy Donovan, Edith Myers, Marie Moag, Joseph G., Isabel Christensen, Angela Schmidt, Robert L.), Plumbing Contractors Association membership, and St. Boniface Cemetery interment.',
      transcript: [
        '### CHICAGO TRIBUNE • DECEMBER 9, 1942, P. 26 (DEATH NOTICES)',
        'Heading: WEBER',
        'Notice: Joseph B. Weber, Dec. 7, 1942, of 2916 Burling St., beloved husband of Ida Louise née Bies; father of Dorothy Donovan, Edith Myers, Marie Moag, Joseph G., Isabel Christensen, Angela Schmidt, and Robert L.; member of Plumbing Contractors Association; St. Sebastian’s Church; interment St. Boniface Cemetery.'
      ].join('\n')
    },
    idaBiesObit1943: {
      file: 'sources/ida-bies-1943-tribune-obit.jpg',
      thumb: 'sources/thumbs/ida-bies-1943-tribune-obit.jpg',
      title: 'Ida (Bies) Weber — July 6, 1943 Chicago Tribune Death Notice',
      year: 1943,
      type: 'newspaper',
      citation: 'Chicago Tribune, July 6, 1943, p. 24 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/372158298/',
      notes: 'Death notice confirming July 4, 1943 death, maiden name Bies, late husband Joseph B. Weber, all seven children with residences (Dorothy M. Donovan of Oak Park, Edith Myers of Bedford OH, Marie Moag, Joseph G. of Lake Bluff, Isabel Christensen, Angela Schmidt of Mount Prospect, Robert L.), 15 grandchildren, and St. Boniface Cemetery burial.',
      transcript: [
        '### CHICAGO TRIBUNE • JULY 6, 1943, P. 24 (DEATH NOTICES)',
        'Heading: WEBER',
        'Notice: Ida Weber née Bies, July 4, 1943, of 2916 Burling St., beloved wife of the late Joseph B.; mother of Mrs. Dorothy M. Donovan (Oak Park, IL), Mrs. Edith Myers (Bedford, OH), Mrs. Marie Moag, Joseph G. (Lake Bluff, IL), Mrs. Isabel Christensen, Mrs. Angela Schmidt (Mount Prospect, IL), and Robert L.; 15 grandchildren; St. Sebastian’s Church; interment St. Boniface Cemetery.'
      ].join('\n')
    },
    andrewMoagNotice1916: {
      file: 'sources/andrew-moag-1916-detroitnews-notice.jpg',
      thumb: 'sources/thumbs/andrew-moag-1916-detroitnews-notice.jpg',
      title: 'Andrew Moag (188 Owen Ave.) — Mar. 23, 1916 Detroit News Death Notice',
      year: 1916,
      type: 'newspaper',
      citation: 'The Detroit News, Thursday, March 23, 1916, p. 27 (Death Notices, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/1378321874/',
      notes: 'Contemporary death notice confirming March 22, 1916 death at residence, 188 Owen Ave., Detroit.',
      transcript: [
        '### THE DETROIT NEWS • THURSDAY, MARCH 23, 1916, P. 27 (DEATH NOTICES)',
        '### VERBATIM NOTICE',
        '> "MOAG—March 22, at his residence, 188 Owen ave., Andrew Moag. Funeral from his late residence, Friday at 2 p. m."'
      ].join('\n')
    },
    andrewMoagDeathList1916: {
      file: 'sources/andrew-moag-1916-detroitnews-deathlist.jpg',
      thumb: 'sources/thumbs/andrew-moag-1916-detroitnews-deathlist.jpg',
      title: 'Andrew Moag ("The Death List" — Lobar Pneumonia) — Mar. 26, 1916 Detroit News',
      year: 1916,
      type: 'newspaper',
      citation: 'The Detroit News Tribune, Sunday, March 26, 1916, p. 17 (The Death List, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/1378322456/',
      notes: 'Official city death list confirming address 188 Owen Ave., age 65, and cause of death lobar pneumonia.',
      transcript: [
        '### THE DETROIT NEWS TRIBUNE • SUNDAY, MARCH 26, 1916, P. 17 (THE DEATH LIST)',
        '### VERBATIM ENTRY',
        '> "Andrew Moag, 188 Owen avenue, 65 years, lobar pneumonia."'
      ].join('\n')
    },
    isobelleMoagObit1930: {
      file: 'sources/isobelle-jones-moag-1930-freepress-obit.jpg',
      thumb: 'sources/thumbs/isobelle-jones-moag-1930-freepress-obit.jpg',
      title: 'Isobelle (Jones) Moag (13398 Terry Ave.) — Aug. 27, 1930 Detroit Free Press Death Notice',
      year: 1930,
      type: 'newspaper',
      citation: 'Detroit Free Press, Wednesday, August 27, 1930, p. 22 (Death Notices, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/97549739/',
      notes: 'Death notice naming widow of Andrew Moag at 13398 Terry Ave. and listing all seven children (Doctor J. A., Benjamin F., Miss Margaret, Mrs. W. H. Leavens, Mrs. W. D. C. Moebs, the late Stewart, and Mrs. R. S. Hutton).',
      transcript: [
        '### DETROIT FREE PRESS • WEDNESDAY, AUGUST 27, 1930, P. 22 (DEATH NOTICES)',
        'Heading: MOAG—Isobelle',
        'Residence & Status: 13398 Terry Ave., Detroit; widow of Andrew Moag',
        'Children Listed: Doctor J. A., Benjamin F., Miss Margaret, Mrs. W. H. Leavens, Mrs. W. D. C. Moebs, the late Stewart, and Mrs. R. S. Hutton',
        'Service: Funeral from residence, Thursday [Aug. 28] at 2:30 p.m.'
      ].join('\n')
    },
    isobelleMoagVitals1930: {
      file: 'sources/isobelle-jones-moag-1930-detroitnews-vitals.jpg',
      thumb: 'sources/thumbs/isobelle-jones-moag-1930-detroitnews-vitals.jpg',
      title: 'Isobelle Rachel Moag (Age 78) — Aug. 30, 1930 Detroit News Vital Statistics',
      year: 1930,
      type: 'newspaper',
      citation: 'The Detroit News, Saturday, August 30, 1930, p. 11 (Vital Statistics — Deaths, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/1379017669/',
      notes: 'Official vital statistics listing confirming middle name Rachel, residence 13398 Terry Ave., and age 78.',
      transcript: [
        '### THE DETROIT NEWS • SATURDAY, AUGUST 30, 1930, P. 11 (VITAL STATISTICS — DEATHS)',
        'Name: Isobelle Rachel Moag',
        'Residence & Age: 13398 Terry Ave., Detroit · Age 78'
      ].join('\n')
    },
    johnClancyObit1906: {
      file: 'sources/john-clancy-1906-detroitnews-obit.jpg',
      thumb: 'sources/thumbs/john-clancy-1906-detroitnews-obit.jpg',
      title: '"John Clancy Dead" — Oct. 18, 1906 Detroit News Obituary',
      year: 1906,
      type: 'newspaper',
      citation: 'The Detroit News, Thursday, October 18, 1906, p. 5 (Town Talk, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/1377987111/',
      notes: 'News obituary noting he came from Ireland as a boy, resided at daughter Mrs. Patrick O’Leary’s home (198 Custer Ave.), belonged to Branch 5, C.M.B.A., with Holy Rosary Church funeral and Mt. Elliott burial (prints "Wednesday" [Oct. 17] vs. Oct. 16 in paid notice).',
      transcript: [
        '### THE DETROIT NEWS • THURSDAY, OCTOBER 18, 1906, P. 5 (TOWN TALK)',
        '### VERBATIM OBITUARY',
        '> "John Clancy Dead.—John Clancy, an old resident of Detroit, died Wednesday at the home of his daughter, Mrs. Patrick O’Leary, 198 Custer avenue, after a long illness. Mr. Clancy came from Ireland when a boy. He has lived in Detroit with his daughter for several years. He was a member of branch 5, C. M. B. A. The funeral will be held at the home of his daughter Friday morning at 8:30 o’clock and from Holy Rosary church at 9. Interment in Mt. Elliott."'
      ].join('\n')
    },
    johnClancyNotice1906: {
      file: 'sources/john-clancy-1906-detroitnews-notice.jpg',
      thumb: 'sources/thumbs/john-clancy-1906-detroitnews-notice.jpg',
      title: 'John T. Clancy Death & C.M.B.A. Notice (Names Mrs. S. Moag) — Oct. 18, 1906 Detroit News',
      year: 1906,
      type: 'newspaper',
      citation: 'The Detroit News, Thursday, October 18, 1906, p. 14 (Died & Meetings, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/1377987182/',
      notes: 'Paid death notice and Branch 5 C.M.B.A. lodge notice revealing middle initial T. ("John T. Clancy"), Oct. 16, 1906 death date, and explicitly naming children Thos. J. Clancy, Anna Clancy, Mrs. P. O’Leary, and Mrs. S. Moag [Mary Clancy Moag].',
      transcript: [
        '### THE DETROIT NEWS • THURSDAY, OCTOBER 18, 1906, P. 14 (DIED & MEETINGS)',
        '### VERBATIM DEATH NOTICE',
        '> "CLANCY—Oct. 16, 1906, John T. Clancy, father of Thos. J. and Anna Clancy, Mrs. P. O’Leary, Mrs. S. Moag. Funeral from residence of his daughter, Mrs. P. O’Leary, 198 Custer ave., at 8:30 a. m., from Holy Rosary church at 9 a. m. Deceased was member of Branch No. 5, C. M. B. A. Interment at Mt. Elliott (pri[vate). — bottom line cropped in scan]"',
        '### VERBATIM LODGE NOTICE',
        '> "BRANCH 5, C. M. B. A.—Special meeting called to take action on the death of Bro. John Clancy at 7:30 Thursday evening. J. H. Crumley, President. E. L. Leddy, Secretary."'
      ].join('\n')
    },
    annClancyObit1894: {
      file: 'sources/ann-mcfarlane-clancy-1894-detroitnews-obit.jpg',
      thumb: 'sources/thumbs/ann-mcfarlane-clancy-1894-detroitnews-obit.jpg',
      title: 'Ann (McFarlane) Clancy (64 Seventeenth St.) — Jan. 21, 1894 Detroit News Death Notice',
      year: 1894,
      type: 'newspaper',
      citation: 'The Sunday News-Tribune (The Detroit News), Sunday, January 21, 1894, p. 14 (Deaths, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/1378023935/',
      notes: 'Death notice confirming Ann Clancy, wife of John Clancy, 64 Seventeenth St., died Friday, Jan. 19, 1894; funeral at St. Vincent’s Church.',
      transcript: [
        '### THE SUNDAY NEWS-TRIBUNE (DETROIT) • JANUARY 21, 1894, P. 14 (DEATHS)',
        '### VERBATIM NOTICE',
        '> "CLANCY—Ann Clancy, beloved wife of John Clancy, 64 Seventeenth st., Friday, Jan. 19, 1894. Funeral Monday at 8:30 from the residence, and 9 o’clock from St. Vincent’s Church. Friends invited."'
      ].join('\n')
    },
    matthewWeberObit1892: {
      file: 'sources/matthew-weber-1892-interocean-obit.jpg',
      thumb: 'sources/thumbs/matthew-weber-1892-interocean-obit.jpg',
      title: 'Mathias Weber (No. 50 Hill St., All 8 Children Named) — Aug. 9, 1892 Chicago Inter Ocean',
      year: 1892,
      type: 'newspaper',
      citation: 'The Inter Ocean (Chicago, IL), Tuesday, August 9, 1892, p. 7 (Deaths, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/34353822/',
      notes: 'Confirms Aug. 7, 1892 death at 2 p.m., age 67 years 9 months 7 days (matching Oct. 1824 birth), wife Anna, all eight children (John, Peter, Jacob, Nicholas, Henry, Joseph, Gertrude, Anna), and residence No. 50 Hill Street.',
      transcript: [
        '### THE INTER OCEAN (CHICAGO) • TUESDAY, AUGUST 9, 1892, P. 7 (DEATHS)',
        '### VERBATIM NOTICE',
        '> "WEBER—Aug. 7, at 2 p. m., Mathias, beloved husband of Anna, and father of John, Peter, Jacob, Nicholas, Henry, Joseph, Gertrude, and Anna Weber, aged 67 years 9 months and 7 days. Funeral to-day from late residence, No. 50 Hill street, at 9 a. m."'
      ].join('\n')
    },
    annaSimonObit1903: {
      file: 'sources/anna-maria-simon-1903-tribune-obit.jpg',
      thumb: 'sources/thumbs/anna-maria-simon-1903-tribune-obit.jpg',
      title: 'Anna (Simon) Weber (849 Burling St., St. Boniface) — Sept. 29, 1903 Chicago Tribune Notice',
      year: 1903,
      type: 'newspaper',
      citation: 'Chicago Tribune, Tuesday, September 29, 1903, p. 9 (Deaths, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/350248997/',
      notes: 'Paid death notice confirming Sept. 27, 1903 death at age 76, late husband Mathias [printed Mathais] S. Weber, residence 849 Burling St., Mass at St. Joseph’s Church, and burial at St. Boniface Cemetery.',
      transcript: [
        '### CHICAGO TRIBUNE • TUESDAY, SEPTEMBER 29, 1903, P. 9 (DEATHS)',
        '### VERBATIM NOTICE',
        '> "WEBER—Anna, Sept. 27, aged 76 years, wife of the late Mathais S. Weber. Funeral Wednesday from 849 Burling-st. Mass at St. Joseph’s church at 10 a. m.; burial at St. Boniface."'
      ].join('\n')
    },
    annaSimonRecord1903: {
      file: 'sources/anna-maria-simon-1903-tribune-record.jpg',
      thumb: 'sources/thumbs/anna-maria-simon-1903-tribune-record.jpg',
      title: 'Annie Weber Official Burial Permit Record — Oct. 1, 1903 Chicago Tribune',
      year: 1903,
      type: 'newspaper',
      citation: 'Chicago Tribune, Thursday, October 1, 1903, p. 9 (Official Death Record, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/350219915/',
      notes: 'Health department burial-permit listing corroborating Annie Weber, age 76, 849 Burling-st., Sept. 27, 1903.',
      transcript: [
        '### CHICAGO TRIBUNE • THURSDAY, OCTOBER 1, 1903, P. 9 (OFFICIAL DEATH RECORD)',
        '### VERBATIM ENTRY',
        '> "Weber, Annie, 76; 849 Burling-st., Sept. 27."'
      ].join('\n')
    },
    marySturzelBiesObit1929: {
      file: 'sources/mary-sturzel-bies-1929-tribune-obit.jpg',
      thumb: 'sources/thumbs/mary-sturzel-bies-1929-tribune-obit.jpg',
      title: 'Mary (Sturzel) Bies (2916 Burling St., Late Peter) — Mar. 28, 1929 Chicago Tribune Notice',
      year: 1929,
      type: 'newspaper',
      citation: 'Chicago Tribune, Thursday, March 28, 1929, p. 36 (Death Notices, Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/355050852/',
      notes: 'Major breakthrough notice verifying maiden name Sturzel, late husband Peter Bies, exact death date March 26, 1929 at age 82 at 2916 Burling St., all four children (George M., Ida Weber, Amelia Olson, Dorothea Juhnke), St. Sebastian Church, and St. Boniface Cemetery.',
      transcript: [
        '### CHICAGO TRIBUNE • THURSDAY, MARCH 28, 1929, P. 36 (DEATH NOTICES)',
        'Heading: BIES—Mary Bies, née Sturzel',
        'Vital Details: Age 82 years; died March 26 [1929] at residence, 2916 Burling St., Chicago; widow of the late Peter Bies',
        'Children Listed: George M., Ida Weber, Amelia Olson, and Dorothea Juhnke',
        'Service & Burial: Funeral Friday, March 29, 10:30 a.m. at St. Sebastian Church; interment at St. Boniface Cemetery'
      ].join('\n')
    },
    dorothyMoagBirth1906: {
      file: 'sources/dorothy-moag-1906-mi-birth.jpg',
      thumb: 'sources/thumbs/dorothy-moag-1906-mi-birth.jpg',
      title: 'Dorothy Marie Moag — Jan. 14, 1906 Detroit Certificate of Birth',
      year: 1906,
      type: 'birth',
      citation: 'State of Michigan, Department of State — Division of Vital Statistics, Certificate of Birth, Reg. No. 291 (Detroit, Ward 1, Wayne Co., MI, Jan. 14, 1906; filed Jan. 23, 1906; supplemental name report Jan. 18, 1907).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/62374/images/62374_302022005611_0356-00043',
      notes: 'Identifies the missing second child of Stewart Moag and Mary Clancy (explaining the 1910 census count of 3 born, 2 living). Father’s birthplace is overwritten to read "Smiths Falls Canada" (directly linking Stewart to his Ontario family). Mother’s reported age (27) conflicts with other records.',
      transcript: [
        '### STATE OF MICHIGAN — CERTIFICATE OF BIRTH',
        'Registered No.: 291 (Filed Jan. 23, 1906; Supplemental Name Report Jan. 18, 1907)',
        'Place of Birth: 101 Leicester Court, 1st Ward, Detroit, Wayne Co., Mich.',
        'Full Name of Child: Dorothy Marie Moag (amended from "Mary Moag")',
        'Sex / Legitimacy / Birth Order: Female, White, Legitimate · 2nd child of mother (2 now living)',
        'Date & Time of Birth: January 14, 1906, at 4:30 P.M.',
        '### PARENTS',
        'Father: Stewart Moag (Age 34, White; Residence: 101 Leicester Ct.; Occupation: Pattern Maker)',
        'Father’s Birthplace: Smiths Falls, Canada (overwritten over street address)',
        'Mother: Mary Moag (Age 27, White; Residence: 101 Leicester Ct.; Birthplace: Detroit, Mich.; Occupation: Wife)',
        '### CERTIFICATION',
        'Attending Physician: Albert Lodge, 44 W. High St., Detroit (signed Jan. 22, 1906)',
        'Local Registrar: Guy L. Kiefer'
      ].join('\n')
    },
    dorothyMoagDeath1906: {
      file: 'sources/dorothy-moag-1906-mi-death.jpg',
      thumb: 'sources/thumbs/dorothy-moag-1906-mi-death.jpg',
      title: 'Dorothy Marie Moag — Feb. 18, 1906 Detroit Certificate of Death',
      year: 1906,
      type: 'death',
      citation: 'State of Michigan, Department of State — Division of Vital Statistics, Transcript of Certificate of Death, Reg. No. 742 (Detroit, Ward 1, Wayne Co., MI, Feb. 18, 1906; filed Feb. 19, 1906).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/60872/images/44471_354668-00446',
      notes: 'Records the death of infant Dorothy Marie Moag (indexed Moog) at age 1 month, 4 days at 101 Leicester Court, explicitly naming parents Stuart [Stewart] Moag (Ontario) and Mary Clancy (Michigan), cause "Inanition due to Congenital mal development blue baby," and burial Feb. 20, 1906 at Mt. Elliott Cemetery.',
      transcript: [
        '### STATE OF MICHIGAN — TRANSCRIPT OF CERTIFICATE OF DEATH',
        'Registered No.: 742 (Filed Feb. 19, 1906)',
        'Place of Death: 101 Leicester Court, 1st Ward, Detroit, Wayne Co., Mich.',
        'Full Name: Dorothy Marie Moag',
        'Sex / Color / Status: Female, White, Single',
        'Date of Birth: [January] 14, 1906 (Birthplace: Michigan)',
        'Age at Death: 1 month, 4 days',
        '### PARENTS',
        'Father: Stuart [Stewart] Moag (Birthplace: Ontario)',
        'Mother: Mary Clancy (Birthplace: Michigan)',
        '### MEDICAL CERTIFICATE & BURIAL',
        'Date of Death: February 18, 1906, at 7 P.M. (one medical visit)',
        'Cause of Death: Inanition due to Congenital mal development, "blue baby" (Code 150.2)',
        'Physician & Informant: F. E. McClure, M.D., 78 Mott Ave., Detroit (signed Feb. 19, 1906)',
        'Place & Date of Burial: Mt. Elliott Cemetery, February 20, 1906 (Undertaker: John Brodel, 143 Maple)'
      ].join('\n')
    },
    edwinMoagBirth1906: {
      file: 'sources/edwin-stewart-moag-1906-mi-birth.jpg',
      thumb: 'sources/thumbs/edwin-stewart-moag-1906-mi-birth.jpg',
      title: 'Edwin Stewart Moag — Dec. 2, 1906 Detroit Certificate of Birth',
      year: 1906,
      type: 'birth',
      citation: 'State of Michigan, Department of State — Division of Vital Statistics, Certificate of Birth, Reg. No. 7355 (Detroit, Ward 1, Wayne Co., MI, Dec. 2, 1906; filed Dec. 10, 1906).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/62374/images/62374_da9e8f97_0167-00125',
      notes: 'Confirms Edwin Stewart Moag was born Dec. 2, 1906 at 101 Leicester Court as the 3rd child of Mary Clancy with 2 now living — solving the 1910 census child-count mystery alongside sister Dorothy’s Jan.–Feb. 1906 records. Also dates Stewart’s transition from pattern maker (Jan. 1906) to U.S. letter carrier (Dec. 1906).',
      transcript: [
        '### STATE OF MICHIGAN — CERTIFICATE OF BIRTH',
        'Registered No.: 7355 (Filed Dec. 10, 1906)',
        'Place of Birth: 101 Leicester Court, 1st Ward, Detroit, Wayne Co., Mich.',
        'Full Name of Child: Edwin Stewart Moag',
        'Sex / Legitimacy / Birth Order: Male, White, Legitimate · 3rd child of mother (2 now living)',
        'Date & Time of Birth: December 2, 1906, at 1:30 A.M.',
        '### PARENTS',
        'Father: Stewart Moag (Age 34, White; Residence: 101 Leicester Ct.; Birthplace: Hamilton, Ontario; Occupation: Letter Carrier)',
        'Mother: Mary Clancy (Age 31, White; Residence: 101 Leicester Ct.; Birthplace: Detroit, Mich.)',
        '### CERTIFICATION',
        'Attending Physician: E. C. [or E. L.] Brown, 270 Woodward, Detroit (signed Dec. 10, 1906)'
      ].join('\n')
    },
    maryClancyBirth1872: {
      file: 'sources/mary-clancy-1872-mi-birth.jpg',
      thumb: 'sources/thumbs/mary-clancy-1872-mi-birth.jpg',
      title: 'Mary Clancy — Mar. 10, 1872 Detroit Birth Return (Entry 1649)',
      year: 1872,
      type: 'birth',
      citation: 'State of Michigan, Return of Births in the County of Wayne for the Year Ending Dec. 31, 1872, p. 236, Record No. 1649 (Recorded Oct. 7, 1873).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/62374/images/i2283833-00572',
      notes: 'Primary civil return recording Mary Clancy born March 10, 1872 in Detroit’s 9th Ward to wood dealer John Clancy and Ann Clancy — matching John’s Ward 9 wood-dealer entry in the 1870 census and Mary’s age 8 in the 1880 census. Conflicts with the later-reported March 12, 1874 date and with Ann’s Canada birthplace on 1870/1880 censuses; mother’s maiden name is not stated.',
      transcript: [
        '### RETURN OF BIRTHS — WAYNE COUNTY, MICHIGAN (1872)',
        'Page / Record Number: Page 236, Record No. 1649 (Recorded Oct. 7, 1873)',
        'Date of Birth: March 10, 1872',
        'Child’s Name: Mary Clancy (indexed Clancey)',
        'Sex / Color: Female, White',
        'Birthplace: 9th Ward, Detroit, Michigan',
        '### PARENTS',
        'Father: John Clancy (Residence: Detroit; Birthplace: Ireland; Occupation: Wood Dealer)',
        'Mother: Ann Clancy (Residence: Detroit; Birthplace: Ireland)'
      ].join('\n')
    },
    stewartMoagCensus1900: {
      file: 'sources/stewart-moag-1900-census.jpg',
      thumb: 'sources/thumbs/stewart-moag-1900-census.jpg',
      title: 'Stuart, Mary & Infant John Moag — 1900 U.S. Census (Detroit, MI)',
      year: 1900,
      type: 'census',
      citation: '1900 U.S. Federal Census, City of Detroit, Ward 10, Wayne County, MI, T623 Roll 751, ED 114, Sheet 3A (Stamped 179; Enumerated June 2, 1900 by James N. Downey; Lines 6–8).',
      sourceUrl: 'https://archive.org/download/12thcensusofpopu751unit/page/n359.jpg',
      notes: 'Enumerates newlyweds Stuart (patternmaker, immig. 1885, naturalized) and Mary Moag (married 1 year, 1 child born / 1 living) renting on Linden Street with 3-month-old son John (b. Mar. 1900). Both parents’ census birth years (Dec. 1872/73 and Mar. 1876) differ from vital records.',
      transcript: [
        '### 1900 U.S. CENSUS — DETROIT WARD 10, MICHIGAN',
        'Address: 148 [149] Linden Street (Dwelling 45, Families 47–48, Rented)',
        'Enumeration: ED 114, Sheet 3A (Stamped 179), June 2, 1900',
        '### HOUSEHOLD MEMBERS (LINES 6–8)',
        '- Moag, Stuart (Head): White, Male, b. Dec. 1872 [overwritten, age 28/26], Married 1 yr; b. Canada Eng. (Father: Ireland, Mother: Canada Eng.); Immig. 1885 (15 yrs, Naturalized); Patternmaker',
        '- Moag, Mary (Wife): White, Female, b. Mar. 1876 [age 24], Married 1 yr (1 child born, 1 living); b. Michigan (Father: Ireland, Mother: Canada Eng.)',
        '- Moag, John (Son): White, Male, b. Mar. 1900 (infant); b. Michigan (Father: Canada Eng., Mother: Michigan)'
      ].join('\n')
    },
    stewartMoagCensus1920: {
      file: 'sources/stewart-moag-1920-census.jpg',
      thumb: 'sources/thumbs/stewart-moag-1920-census.jpg',
      title: 'Stewart & Mary Moag, Jack, Edwin & Anna Clancy — 1920 U.S. Census (Detroit)',
      year: 1920,
      type: 'census',
      citation: '1920 U.S. Federal Census, City of Detroit, Ward 3, Precinct 10, Wayne County, MI, T625 Roll 805, ED 110, Sheet 3A (Enumerated Jan. 3, 1920 by Mrs. Margaret Hart; Lines 21–25).',
      sourceUrl: 'https://archive.org/download/14thcensusofpopu805unit/page/n69.jpg',
      notes: 'Documents Stewart Moag (48, U.S. P.O. mail carrier), Mary (45), son Jack (19, clerical worker at a publishing company), son Edwin (13), and single sister-in-law Anna Clancy (36, laboratory finisher) renting Apt. H at 259 Chandler Avenue — independent evidence tying Mary to the Clancy family.',
      transcript: [
        '### 1920 U.S. CENSUS — DETROIT WARD 3, MICHIGAN',
        'Address: 259 Chandler Avenue, Apt. H (Family 57, Rented)',
        'Enumeration: ED 110, Sheet 3A, January 3, 1920',
        '### HOUSEHOLD MEMBERS (LINES 21–25)',
        '- Moag, Stewart (Head): Male, White, age 48, Married; b. Canada Eng. (Father: Ireland, Mother: Canada Eng.); Naturalized; Mail Carrier, U.S. P.O.',
        '- Moag, Mary (Wife): Female, White, age 45, Married; b. Michigan (Father: Ireland, Mother: Canada Eng.)',
        '- Moag, Jack (Son): Male, White, age 19, Single; b. Michigan; Clerical, Publishing Company',
        '- Moag, Edwin (Son): Male, White, age 13, Single; b. Michigan; attending school',
        '- Clancy, Anna (Sister-in-law): Female, White, age 36, Single; b. Michigan (Father: Ireland, Mother: Canada Eng.); Finisher, Laboratory'
      ].join('\n')
    },
    maryClancyCensus1940: {
      file: 'sources/mary-clancy-1940-census.jpg',
      thumb: 'sources/thumbs/mary-clancy-1940-census.jpg',
      title: 'Widowed Mary Moag & Sister Ann LaMere — 1940 U.S. Census (Detroit)',
      year: 1940,
      type: 'census',
      citation: '1940 U.S. Federal Census, City of Detroit, Ward 8, Wayne County, MI, T627 Roll 1852, ED 84-374, Sheet 13A (Enumerated Apr. 18, 1940 by Oscar R. Everlove; Lines 8–9).',
      sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/mi/wayne-county/ed/84-374/m-t0627-01852-00365.jpg',
      notes: 'Documents widowed Mary Moag living with widowed sister Ann LaMere (matching "Mrs. Ann LaMere" in Mary’s 1954 Detroit Free Press obituary). Mary bears the circled-X informant mark in col. 7 (§446; enumerator-recorded testimony; sex entry looks like M despite female name and 1950 F; age 59 understates 1872/1874 records; indexed Moad). Cols. 31–32 read 0 while overwritten col. 33 appears Yes — per 1940 Instructions §§590–594, nonwage income ($50+ threshold) cannot distinguish pension, rent, profits, or in-kind benefits (no pension or property ownership inferred).',
      transcript: [
        '### 1940 U.S. CENSUS — DETROIT WARD 8, MICHIGAN',
        'Address: Apt. 22, Household 323 (Rented, $40/month)',
        'Enumeration: ED 84-374, Sheet 13A, April 18, 1940',
        '### HOUSEHOLD MEMBERS (LINES 8–9)',
        '- Moag, Mary (Head): White, age 59 [understated vs. 1872/1874 records; sex mark looks like M; Circled-X Informant per §446], Widowed; Grade 8; b. Michigan; same residence 1935; keeping house; cols. 31–32 = 0, overwritten col. 33 appears Yes [nonwage income $50+ per §§590–594 — source unspecified]',
        '- LaMere, Ann (Sister): Female, White, age 54, Widowed; Grade 8; b. Michigan; same residence 1935; Laboratory Worker, Chemical (52 wks, $780 in 1939)'
      ].join('\n')
    },
    beatriceFlemmingBirth1902: {
      file: 'sources/beatrice-flemming-1902-mi-birth.jpg',
      thumb: 'sources/thumbs/beatrice-flemming-1902-mi-birth.jpg',
      title: 'Beatrice Fleming — July 29, 1902 Detroit Birth Return (Entry 1896)',
      year: 1902,
      type: 'birth',
      citation: 'State of Michigan, Return of Births in the County of Wayne for the Year Ending Dec. 31, 1902, p. 127, Record No. 1896 (Recorded Apr. 18, 1903).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/62374/images/i2283858-00078',
      notes: 'Records Beatrice Fleming born July 29, 1902 in Detroit to paper hanger Albert Fleming and Ida (both b. Michigan). Compare duplicate Wayne Co. birth entry #1846 on p. 124 (recorded four days earlier, Apr. 14, 1903) listing father "Arthur W. Fleming, decorator" — corroborated as a clerical slip for Albert W. Flemming by the 1899 marriage (#28422) and 1900/1920 censuses.',
      transcript: [
        '### RETURN OF BIRTHS — WAYNE COUNTY, MICHIGAN (1902)',
        'Page / Record Number: Page 127, Record No. 1896 (Recorded Apr. 18, 1903)',
        'Date of Birth: July 29, 1902',
        'Child’s Name: Beatrice Fleming',
        'Sex / Color / Birthplace: Female, White · Detroit, Michigan',
        '### PARENTS',
        'Father: Albert Fleming (Residence: Detroit; Birthplace: Michigan; Occupation: Paper Hanger)',
        'Mother: Ida Fleming (Residence: Detroit; Birthplace: Michigan)',
        '### EDITORIAL NOTE',
        '- Duplicate return #1846 (p. 124, recorded Apr. 14, 1903) lists the same July 29, 1902 birth to "Arthur W. Fleming, Decorator" and Ida; 1899–1927 Detroit records consistently identify her father as Albert W. Flemming.'
      ].join('\n')
    },
    beatriceFlemmingCensus1920: {
      file: 'sources/beatrice-flemming-1920-census.jpg',
      thumb: 'sources/thumbs/beatrice-flemming-1920-census.jpg',
      title: 'Beatrice Flemming (17) in Albert & Ida Flemming Household — 1920 Census (Detroit)',
      year: 1920,
      type: 'census',
      citation: '1920 U.S. Federal Census, City of Detroit, Ward 6, Wayne County, MI, T625 Roll 806, ED 193, Sheet 3A (Stamped 131; Enumerated Jan. 3, 1920 by Wm. J. Parke; Lines 2–7).',
      sourceUrl: 'https://archive.org/download/14thcensusofpopu806unit/page/n264.jpg',
      notes: 'Documents 17-year-old student Beatrice Flemming in her parents’ owned Brooklyn Ave. home alongside father Albert W. Flemming (44, appraiser), mother Ida (47), older sister Mercedes (19, stenographer — later Mrs. Charles Gordon), and brothers Albert E. (15) and younger son (9, name overwritten).',
      transcript: [
        '### 1920 U.S. CENSUS — DETROIT WARD 6, MICHIGAN',
        'Address: 421 Brooklyn Ave. (Dwelling 25, Family 64; Owned Free)',
        'Enumeration: ED 193, Sheet 3A (Stamped 131), January 3, 1920',
        '### FLEMMING HOUSEHOLD (LINES 2–7)',
        '- Flemming, Albert W. (Head): Male, White, age 44, Married; b. Michigan (Father: Germany, Mother: Luxembourg [written over Germany]); Appraiser',
        '- Flemming, Ida (Wife): Female, White, age 47, Married; b. Michigan (Father: Germany, Mother: Michigan); Housewife',
        '- Flemming, Mercedes (Daughter): Female, White, age 19, Single; b. Michigan; Stenographer, Candy Co.',
        '- Flemming, Beatrice (Daughter): Female, White, age 17, Single; b. Michigan; Student',
        '- Flemming, Albert E. (Son): Male, White, age 15, Single; b. Michigan; Student',
        '- Flemming, [Constantine / overwritten] (Son): Male, White, age 9, Single; b. Michigan; Student'
      ].join('\n')
    },
    edwinMoagYearbook1929: {
      file: 'sources/edwin-stewart-moag-1929-udetroit-yearbook.jpg',
      thumb: 'sources/thumbs/edwin-stewart-moag-1929-udetroit-yearbook.jpg',
      title: 'Edwin Stewart Moag, LL.B. — University of Detroit "The Tower" (1929, p. 61)',
      year: 1929,
      type: 'photo',
      citation: 'University of Detroit, The Tower (1929 Yearbook), p. 61 (University of Detroit Mercy Digital Collections).',
      sourceUrl: 'https://libraries.udmercy.edu/digital_collections/tower_tyb/1929_tyb/tyb_1929_0071.JPG',
      notes: 'Senior graduation portrait and degree entry for Edwin Stewart Moag, LL.B. (Law), listing legal fraternity Delta Theta Phi and Sigma Kappa Phi.',
      transcript: [
        '### UNIVERSITY OF DETROIT — THE TOWER (1929), PAGE 61',
        'Portrait Position: Top oval graduation portrait (cap and gown)',
        'Entry Heading: EDWIN STEWART MOAG, LL.B.',
        'Residence / College: Detroit, Michigan · LAW',
        'Societies Listed: Delta Theta Phi; Sigma Kappa Phi'
      ].join('\n')
    },
    edwinMoagMarriageCert1935: {
      file: 'sources/edwin-stewart-moag-1935-mi-marriage.jpg',
      thumb: 'sources/thumbs/edwin-stewart-moag-1935-mi-marriage.jpg',
      title: 'Edwin S. Moag & Catherine Walsh — May 9, 1935 Detroit Marriage Certificate',
      year: 1935,
      type: 'marriage',
      citation: 'State of Michigan, County of Wayne, Marriage License & Certificate No. 455826 / State File 140701-1935 (License May 8, 1935; Married May 9, 1935, Detroit, MI).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_341707-02380',
      notes: 'Primary civil certificate confirming attorney Edwin S. Moag (28, parents Stewart Moag & Mary Clancy) married investigator Catherine Walsh (26, parents John R. Walsh & Nora Condon) on May 9, 1935 at Christ the King Parish, Detroit — a day before the Free Press license notice.',
      transcript: [
        '### MICHIGAN MARRIAGE LICENSE & CERTIFICATE — WAYNE COUNTY',
        'County / State File No.: 455826 / 140701-1935',
        'Date of License: May 8, 1935',
        'Date & Place of Marriage: May 9, 1935, Detroit, Michigan',
        '### BRIDEGROOM',
        'Full Name: Edwin S. Moag (Age 28, White; Previously married: No)',
        'Residence / Birthplace: Detroit, Mich. / Michigan',
        'Occupation: Attorney',
        'Parents: Stewart Moag & Mary Clancy',
        '### BRIDE',
        'Full Name: Catherine Walsh (Age 26, White; Previously married: No)',
        'Residence / Birthplace: Detroit, Mich. / Illinois [compare Iowa on 1940/1950 censuses]',
        'Occupation: Investigator',
        'Parents: John R. Walsh & Nora Condon',
        '### OFFICIANT & WITNESSES',
        'Officiant: Rev. F. J. Delaney, Ass’t. Pastor, Christ the King Parish',
        'Witnesses: Edward Hoban & Margaret O’Brien (both of Detroit)'
      ].join('\n')
    },
    edwinMoagCensus1940: {
      file: 'sources/edwin-stewart-moag-1940-census.jpg',
      thumb: 'sources/thumbs/edwin-stewart-moag-1940-census.jpg',
      title: 'Edwin & Catherine Moag (12265 Washburn) — 1940 U.S. Census (Detroit)',
      year: 1940,
      type: 'census',
      citation: '1940 U.S. Federal Census, City of Detroit, Ward 16, Wayne County, MI, T627 Roll 1870, ED 84-1000, Sheet 5B (Enumerated Apr. 17, 1940 by Philip E. Heideman; Lines 64–67).',
      sourceUrl: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/mi/wayne-county/ed/84-1000/m-t0627-01870-00013.jpg',
      notes: 'Documents Detroit lawyer Edwin Moag (33, C-4 education, 52 wks, $2,159), wife Catherine (32, C-2, b. Iowa), and young children Dennis (3) and Mary A. (1) renting at 12265 Washburn — matching the original address on his Oct. 1940 WWII draft card.',
      transcript: [
        '### 1940 U.S. CENSUS — DETROIT WARD 16, MICHIGAN',
        'Address: 12265 Washburn (Household 106; Rented, $30/month)',
        'Enumeration: ED 84-1000, Sheet 5B, April 17, 1940',
        '### HOUSEHOLD MEMBERS (LINES 64–67)',
        '- Moag, Edwin (Head): Male, White, age 33, Married; College 4 yrs; b. Michigan; Lawyer, Law office (52 wks, $2,159 in 1939)',
        '- Moag, Catherine (Wife): Female, White, age 32, Married; College 2 yrs; b. Iowa; Respondent',
        '- Moag, Dennis (Son): Male, White, age 3; b. Michigan',
        '- Moag, Mary A. (Daughter): Female, White, age 1; b. Michigan'
      ].join('\n')
    },
    johnMoagSrBaseball1949: {
      file: 'sources/john-a-moag-sr-1949-stnorbert-baseball.jpg',
      thumb: 'sources/thumbs/john-a-moag-sr-1949-stnorbert-baseball.jpg',
      title: 'John Moag (St. Norbert High Baseball, Third Base) — Apr. 16, 1949 Green Bay Press-Gazette',
      year: 1949,
      type: 'newspaper',
      citation: 'Green Bay Press-Gazette (Green Bay, WI), Saturday, April 16, 1949, p. 14 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/186306940/',
      notes: 'Preseason sports preview for St. Norbert High School’s revived varsity baseball team in De Pere, Wisconsin, listing senior John Moag among third-base candidates — corroborating his 2011 Baltimore Sun obituary’s St. Norbert HS ’49 schooling.',
      transcript: [
        '### GREEN BAY PRESS-GAZETTE • APRIL 16, 1949, P. 14',
        'Headline: New Deal — St. Norbert Hi ’9’ Shaping Up',
        'Location & Team: De Pere, Wisconsin — St. Norbert High School Squires (Coach Fred Dillon)',
        'Mention: Lists John Moag alongside Ed Samz and Tony Cristian as third-base candidates for the school’s revived interscholastic baseball season opening May 3 against St. Mary of Menasha.'
      ].join('\n')
    },
    johnMoagSrAutoTrans1969: {
      file: 'sources/john-a-moag-sr-1969-sun-autotrans.jpg',
      thumb: 'sources/thumbs/john-a-moag-sr-1969-sun-autotrans.jpg',
      title: 'John A. Moag (C&O/B&O Auto-Trans Marketing Executive) — Sept. 30, 1969 Baltimore Sun',
      year: 1969,
      type: 'newspaper',
      citation: 'The Baltimore Sun, Tuesday, September 30, 1969, p. C9 / p. 33 (Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/377196418/',
      notes: 'Contemporary business-section report naming John A. Moag as marketing executive for the affiliated Chesapeake & Ohio and Baltimore & Ohio railroads launching the experimental Auto-Trans passenger-car rail transport service.',
      transcript: [
        '### THE BALTIMORE SUN • SEPTEMBER 30, 1969, P. C9 (P. 33)',
        'Headline: New Rail Plan In Transporting Cars Developed (By Harold S. Roberts)',
        'Subject: John A. Moag, marketing executive for the affiliated Chesapeake & Ohio and Baltimore & Ohio Railroads',
        'Key Details: Announces the experimental Auto-Trans rail-transport plan for individual and corporate passenger autos; quotes Moag on time savings for business travelers and eliminating wear and tear of long-distance driving (continued p. C13).'
      ].join('\n')
    },
    andrewMoagMarriage1871: {
      file: 'sources/andrew-moag-1871-ontario-marriage.jpg',
      thumb: 'sources/thumbs/andrew-moag-1871-ontario-marriage.jpg',
      title: 'Andrew Moag & Rachel Isabella Jones — Aug. 22, 1871 Hamilton, Ontario Marriage Register',
      year: 1871,
      type: 'marriage',
      citation: 'Archives of Ontario, Registrations of Marriages, Wentworth County (City of Hamilton), MS 932, Reel 4, p. 112 (Aug. 22, 1871).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_4-0512',
      notes: 'Landmark civil register proving the exact Aug. 22, 1871 Hamilton wedding of Andrew Moag (21, b. Ireland) and Rachel Isabella Jones (19, b. Canada), naming both sets of parents (Stewart & Margaret Moag; Benjamin & Phebe [Phoebe] Jones) and witness Louisa Jones (matching Benjamin’s 1871 Hamilton household).',
      transcript: [
        '### ONTARIO MARRIAGE REGISTER — CITY OF HAMILTON, WENTWORTH COUNTY',
        'Page / Date of Marriage: Page 112 · August 22, 1871 (by License)',
        'Officiant / Denomination: Robert Cade · Both parties Methodist',
        '### BRIDEGROOM',
        'Full Name: Andrew Moag (Age 21, Bachelor)',
        'Residence / Birthplace: Hamilton / Ireland',
        'Parents: Stewart Moag & Margaret Moag',
        '### BRIDE',
        'Full Name: Rachel Isabella Jones (Age 19, Spinster)',
        'Residence / Birthplace: Hamilton / Canada',
        'Parents: Benjamin Jones & Phebe [Phoebe] Jones',
        '### WITNESSES',
        'Names: James Gully & Louisa Jones (both of Hamilton)'
      ].join('\n')
    },
    stuartMoagCensus1861: {
      file: 'sources/stuart-moag-1861-montague-census.jpg',
      thumb: 'sources/thumbs/stuart-moag-1861-montague-census.jpg',
      title: 'Stuart & Margaret Moag with Andrew & Catherine Smith — 1861 Canada West Census (Montague)',
      year: 1861,
      type: 'census',
      citation: '1861 Census of Canada West, Township of Montague, Lanark County, ED 10, p. 39 (127), Lines 27–34 (Library and Archives Canada, Microfilm C-1042).',
      sourceUrl: 'https://data2.collectionscanada.gc.ca/1861/jpg/4391940_00504.jpg',
      notes: 'Earliest Ontario household enumeration of Irish-born schoolteacher Stuart Moag (36), wife Margaret (35), children Mary (14), James (12), Andrew (10), Stuart Jr. (8), and John (6), plus Irish-born widow Catherine Smith (60, C. of S.) on line 34. Because the first three children were born in Ireland and the younger two in Upper Canada (U.C., though ditto marks vary in transcriptions), it brackets emigration closely to c. 1851–53.',
      transcript: [
        '### 1861 CENSUS OF CANADA WEST — MONTAGUE, LANARK COUNTY',
        'District / Page: Enumeration District 10, Page 39 (Lines 27–34; ages next birthday)',
        '### MOAG HOUSEHOLD & CATHERINE SMITH',
        '- Moag, Stuart: Age 36, Married; S. Teacher (School Teacher); b. Ireland; C. of E.',
        '- Moag, Margaret: Age 35, Married; b. Ireland; C. of E. [age conflicts with 50 in 1871]',
        '- Moag, Mary: Age 14; b. Ireland; C. of E.',
        '- Moag, James: Age 12; b. Ireland; C. of E.',
        '- Moag, Andrew: Age 10; b. Ireland; C. of E.',
        '- Moag, Stuart Jr.: Age 8; b. U. C. [Upper Canada / ditto marks ambiguous]; C. of E.',
        '- Moag, John: Age 6; b. U. C. [Upper Canada / ditto marks ambiguous]; C. of E.',
        '- Smith, Catherine: Age 60, Widow; b. Ireland; C. of S. [Church of Scotland — relationship not stated]'
      ].join('\n')
    },
    stuartMoagCensus1881: {
      file: 'sources/stuart-moag-1881-smiths-falls-census.jpg',
      thumb: 'sources/thumbs/stuart-moag-1881-smiths-falls-census.jpg',
      title: 'Widowed Stewart Moag with Gilroy Family & Catherine Smith — 1881 Census (Smiths Falls, ON)',
      year: 1881,
      type: 'census',
      citation: '1881 Census of Canada, South Lanark (District 111 G), Village of Smiths Falls, Ontario, p. 41, Dwelling & Family 192, Lines 17–23 (LAC C-13233).',
      sourceUrl: 'https://data2.collectionscanada.gc.ca/e/e327/e008172488.jpg',
      notes: 'Documents Stewart Moag (58, schoolteacher) as a widower in Smiths Falls alongside daughter Mary Gilroy’s family, sons Stewart (28, machinist) and John (26, clerk), and 80-year-old blind widow Catherine Smith — proving Margaret (Smith) Moag died between the 1871 and 1881 censuses.',
      transcript: [
        '### 1881 CENSUS OF CANADA — SMITHS FALLS, SOUTH LANARK, ONTARIO',
        'Page / Household: Page 41, Dwelling 192, Family 192 (Lines 17–23)',
        '### HOUSEHOLD MEMBERS',
        '- Gilroy, William: Male, age 40, Married; b. Ontario; Ch. Eng.; Merchant',
        '- Gilroy, Mary: Female, age 34, Married; b. Ireland; Ch. Eng. [daughter of Stewart Moag]',
        '- Gilroy, Stewart C.: Male, age 6; b. Ontario',
        '- Smith, Catherine: Female, age 80, Widowed; b. Ireland; Blind',
        '- Moag, Stewart: Male, age 58, Widowed; b. Ireland; Ch. Eng., Irish; School Teacher',
        '- Moag, Stewart: Male, age 28; b. Ontario [ditto Ireland in column]; Machinist',
        '- Moag, John: Male, age 26; b. Ontario [ditto Ireland in column]; Clerk'
      ].join('\n')
    },
    stuartMoagDeath1897: {
      file: 'sources/stuart-moag-1897-ontario-death.jpg',
      thumb: 'sources/thumbs/stuart-moag-1897-ontario-death.jpg',
      title: 'Stewart Moag (Age 74, Smiths Falls) — Apr. 1, 1897 Ontario Death Registration',
      year: 1897,
      type: 'death',
      citation: 'Archives of Ontario, Registrations of Deaths, Lanark County, Division of Smiths Falls, MS 935, Reel 84, pp. 479–480, Entry 12 / Reg. 013957 (Apr. 1, 1897; registered Apr. 3, 1897).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8946/images/ONMS935_84-0091',
      notes: 'Resolves Stewart Moag’s exact death date (April 1, 1897, Smiths Falls), age (74, implying birth c. 1822–23 in Ireland), late-life occupation (insurance agent), Anglican denomination (Epis.), cause (kidney disease, 6 weeks), and informant (son James Moag).',
      transcript: [
        '### ONTARIO SCHEDULE C — DEATHS (LANARK COUNTY, SMITHS FALLS)',
        'Registration No. / Entry: 013957 / Entry 12 (pp. 479–480; Registered Apr. 3, 1897)',
        'Full Name: Stewart Moag',
        'Date of Death: April 1, 1897',
        'Sex / Age at Death: Male · 74 years (implies birth c. 1822–23)',
        'Occupation: Insurance Agent',
        'Place of Birth: Ireland (no county or parish specified)',
        'Cause of Death: Kidney disease, 6 weeks (Physician: Dr. McKenzie)',
        'Religion: Epis. [Church of England / Anglican]',
        'Informant: James Moag [son]'
      ].join('\n')
    },
    stuartMoagGrandLodge1897: {
      file: 'sources/stuart-moag-1897-grandlodge-memorial.jpg',
      thumb: 'sources/thumbs/stuart-moag-1897-grandlodge-memorial.jpg',
      title: 'Bro. S. Moag (St. Francis Lodge No. 24, 38 Yrs Secretary) — 1897 Grand Lodge of Canada',
      year: 1897,
      type: 'vital',
      citation: 'Proceedings of the Grand Lodge of Ancient, Free and Accepted Masons of Canada in the Province of Ontario, 42nd Annual Communication (Brantford, July 1897), p. 231.',
      sourceUrl: 'https://archive.org/download/grandlodge1897onta/page/n234.jpg',
      notes: 'Official Grand Lodge of Canada memorial notice honoring Bro. S. Moag of St. Francis Lodge, No. 24, G.R.C., Smiths Falls — correcting earlier secondary references ("Lodge No. 14 / No. 23") and establishing his 38-year tenure as lodge secretary (c. 1859–1897).',
      transcript: [
        '### GRAND LODGE OF CANADA IN ONTARIO — 1897 PROCEEDINGS (PAGE 231)',
        'Publication: 42nd Annual Communication, Brantford, A.L. 5897 (1897)',
        'Section: Report on the Fraternal Dead (continuation from p. 230)',
        '### VERBATIM EXTRACT',
        '> "Also Bro. S. Moag of St. Francis Lodge, No. 24, G. R. C., Smith’s Falls, who had served his thirty-eight years as secretary."'
      ].join('\n')
    },
    benjaminJonesSonMarriage1883: {
      file: 'sources/benjamin-jones-1883-windsor-son-marriage.jpg',
      thumb: 'sources/thumbs/benjamin-jones-1883-windsor-son-marriage.jpg',
      title: 'John M. Jones (Son of Benjamin Jones & Phoebe Phillips) — 1883 Windsor Marriage',
      year: 1883,
      type: 'marriage',
      citation: 'Archives of Ontario, Registrations of Marriages, Essex County (Windsor), MS 932, Reel 42, p. 212, No. 35 / Reg. 003015 (Feb. 10, 1883).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_42-1209',
      notes: 'Independent Ontario civil marriage of Hamilton-born Baptist John M. Jones (31, bartender, residing East Saginaw, MI) naming parents Benjamin Jones and Phoebe Phillips — corroborating Isobelle’s 1930 death certificate parents and indicating a probable elder brother.',
      transcript: [
        '### ONTARIO SCHEDULE B — MARRIAGES (ESSEX COUNTY, WINDSOR)',
        'Registration No. / Entry: 003015 / No. 35 (p. 212)',
        'Date & Place of Marriage: February 10, 1883, Windsor, Ontario (by License; Rev. John Gray)',
        '### BRIDEGROOM',
        'Full Name: John M. Jones (Age 31, Bachelor; Baptist; Bartender)',
        'Residence / Birthplace: East Saginaw [Mich.] / Hamilton, Ontario',
        'Parents: Benjamin Jones & Phoebe Phillips',
        '### BRIDE & WITNESSES',
        'Bride: Loa Cushman (Age 20, Spinster; Methodist; Res. Jackson; b. Lockport, NY; Parents: F. C. Cushman & M. J. Stephens)',
        'Witnesses: Chas. Jones & L. Jones (both of Windsor)'
      ].join('\n')
    },
    clancyMcFarlaneParish1867: {
      file: 'sources/clancy-mcfarlane-1867-maidstone-parish.jpg',
      thumb: 'sources/thumbs/clancy-mcfarlane-1867-maidstone-parish.jpg',
      title: 'John Clancy & Ann McFarlane — Feb. 5, 1867 Ste-Marie (Maidstone) Parish Entry',
      year: 1867,
      type: 'marriage',
      citation: 'Paroisse Ste-Marie (St. Mary’s), Maidstone, Essex County, Ontario, Parish Register 1866–1906, p. 9 (Drouin Collection, Vol. 3218, Image 150; Feb. 5, 1867).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180150',
      notes: 'Original narrative parish-register entry signed by Fr. Jas. Scanlan (distinct from the tabular register), confirming three banns, parents Thos. Clancy & Ann Dolan and Jno. McFarlane & Mary McHugh, and witnesses Bernard McHugh & Catherine Gallagher.',
      transcript: [
        '### PAROISSE STE-MARIE, MAIDSTONE, ESSEX COUNTY, ONTARIO (1867)',
        'Register / Page: Parish Register 1866–1906, Page 9 (Drouin Image 150)',
        'Date of Marriage: February 5, 1867',
        'Officiant: Rev. Jas. Scanlan, Priest',
        '### VERBATIM ENTRY',
        '> "Were married, after three publications, according to the rites of our Holy Mother the Church, Jno Clancy son of Thos Clancy and Ann Dolan, on the one part; and Ann McFarlane daughter of Jno McFarlane and Mary McHugh, on the other part: The witnesses were Bernard McHugh and Catherine Gallagher, et alii. By me Jas. Scanlan Pt."'
      ].join('\n')
    },
    johnClancyCensus1870: {
      file: 'sources/john-clancy-1870-census.jpg',
      thumb: 'sources/thumbs/john-clancy-1870-census.jpg',
      title: 'John & Ann Clancy (Wood Dealer, 9th Ward) — 1870 U.S. Census (Detroit, MI)',
      year: 1870,
      type: 'census',
      citation: '1870 U.S. Federal Census, City of Detroit, 9th Ward, Wayne County, MI, p. 112, Dwelling 854, Family 838, Lines 8–11 (NARA M593).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7163/images/4273772_00116',
      notes: 'Earliest Detroit census of John Clancy (28, Ireland, Wood Dealer with $3,000 real estate and $5,000 personal estate — matching his wood-dealer occupation on daughter Mary’s 1872 Ward 9 birth return), Ann (27, Lower Canada), Thomas (3), and Kate (2). Indexed as Claney.',
      transcript: [
        '### 1870 U.S. CENSUS — DETROIT 9TH WARD, WAYNE COUNTY, MICHIGAN',
        'Page / Household: Page 112, Dwelling 854, Family 838 (Lines 8–11)',
        'Real / Personal Estate: $3,000 Real Estate · $5,000 Personal Estate',
        '### HOUSEHOLD MEMBERS',
        '- Clancy, John: Age 28, Male, White; Wood Dealer; b. Ireland (U.S. voting citizen)',
        '- Clancy, Ann: Age 27, Female, White; Keeping House; b. L [Lower] Canada',
        '- Clancy, Thomas: Age 3, Male, White; b. Michigan',
        '- Clancy, Kate: Age 2, Female, White; b. Michigan'
      ].join('\n')
    },
    johnMcFarlaneChildren1871: {
      file: 'sources/john-mcfarlane-1871-maidstone-marriages.jpg',
      thumb: 'sources/thumbs/john-mcfarlane-1871-maidstone-marriages.jpg',
      title: 'Jane & Hugh McFarlane (Children of John McFarlane & Mary McHugh) — 1871 Maidstone Marriages',
      year: 1871,
      type: 'marriage',
      citation: 'Paroisse Ste-Marie, Maidstone, Essex County, Ontario, Tabular Marriage Register 1858–1903, 1871 Entries 2 & 4 (Drouin Collection, Vol. 3218, Image 433).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180433',
      notes: 'Two 1871 Maidstone parish marriages of Ann (McFarlane) Clancy’s siblings — Jane (25, m. Jan. 17 to Bernard McHugh of Detroit, the 1867 witness!) and Hugh (23, m. Feb. 14 to Mary Barrett) — both Canada-born and naming parents John McFarlane and Mary McHugh.',
      transcript: [
        '### PAROISSE STE-MARIE, MAIDSTONE, ONTARIO — 1871 MARRIAGES',
        'Register: Tabular Register 1858–1903, 1871 Entries 2 & 4 (Drouin Image 433)',
        '### ENTRY 2 — JANUARY 17, 1871',
        '- Groom: Bernard McHugh (Age 31; Res. Detroit; b. Ireland; Parents: Patrick McHugh & Isabelle Clancy)',
        '- Bride: Jane McFarlane (Age 25; Res. Maidstone; b. Canada; Parents: John McFarlane & Mary McHugh)',
        '### ENTRY 4 — FEBRUARY 14, 1871',
        '- Groom: Hugh McFarlane (Age 23; Res. Maidstone; b. Canada; Parents: John McFarlane & Mary McHugh)',
        '- Bride: Mary Barrett (Age 21; Res. Sandwich East; b. Canada)'
      ].join('\n')
    },
    jacobSimonMarriage1816: {
      file: 'sources/jacob-simon-1816-otzenhausen-marriage.jpg',
      thumb: 'sources/thumbs/jacob-simon-1816-otzenhausen-marriage.jpg',
      title: 'Johann Jacob Simon & Gertrude Reisdorf — Aug. 16, 1816 Otzenhausen Marriage Act',
      year: 1816,
      type: 'marriage',
      citation: 'Bürgermeisterei Otzenhausen, Kreis Trier (Saarland), Heuraths-Akt (Civil Marriage Register) No. 19 (Aug. 16, 1816, 9:00 A.M.).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/61110/images/43077_znr%5E%5E5908-00024',
      notes: 'Extends the Bierfeld/Saarland line one generation deeper to Generation 7: names groom Johann Jacob Simon (21, nail smith, son of deceased farmer Johannes Simon & Anna Maria [surname uncertain]) and bride Gertrude Reisdorf (19, daughter of farmer Johannes Reisdorf & Gertrude [appears Schemer]), all of Bierfeld. Groom’s signature ("Jakob Simon") matches 1826 birth act #130.',
      transcript: [
        '### HEURATHS-AKT (CIVIL MARRIAGE ACT) — Nº 19 (OTZENHAUSEN, SAARLAND)',
        'Date & Time of Marriage: August 16, 1816, at 9:00 A.M. (Banns Aug. 4 & 11, 1816)',
        'Civil Registrar: Ch. Gottlieb [Gottbill], Bürgermeisterei Otzenhausen',
        '### BRIDEGROOM',
        'Full Name: Johann Jacob Simon (signed "Jakob Simon")',
        'Age / Birthplace / Occupation: Age 21 (b. c. 1795, Bierfeld) · Nagelschmied (nail smith)',
        'Parents: Deceased Johannes Simon (Ackermann / farmer, Bierfeld) & Anna Maria [surname uncertain], present',
        '### BRIDE',
        'Full Name: Gertrude [Gertrudis] Reisdorf (signed with mark X; indexed Neisdorf)',
        'Age / Birthplace / Occupation: Age 19 (b. c. 1797, Bierfeld) · Taglöhnerin (day laborer)',
        'Parents: Johannes Reisdorf (Ackermann / farmer, Bierfeld) & Gertrude [appears Schemer], both present'
      ].join('\n')
    },
    josephWeberCensus1910: {
      file: 'sources/joseph-weber-1910-census.jpg',
      thumb: 'sources/thumbs/joseph-weber-1910-census.jpg',
      title: 'Joseph B., Ida & Marie J. Weber (2916 Burling St.) — 1910 U.S. Census (Chicago)',
      year: 1910,
      type: 'census',
      citation: '1910 U.S. Federal Census, City of Chicago, Ward 25, Cook County, IL, ED 1086, Sheet 10B (Enumerated Apr. 22, 1910 by Edward R. Abbott; Lines 92–99).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7884/images/31111_4328163-00985',
      notes: 'Documents plumber-contractor Joseph B. Weber (43), wife Ida (39, 15 yrs married, 6 children born / 6 living), and six children including 10-year-old Marie J. Weber owning their home free of mortgage at 2916 Burling Street.',
      transcript: [
        '### 1910 U.S. CENSUS — CHICAGO WARD 25, COOK COUNTY, ILLINOIS',
        'Address: 2916 Burling Street (Family 280; Owned Free of Mortgage)',
        'Enumeration: ED 1086, Sheet 10B, April 22, 1910',
        '### HOUSEHOLD MEMBERS (LINES 92–99)',
        '- Weber, Joseph B. (Head): Male, White, age 43, M1 15 yrs; b. Illinois (Parents: Germany); Plumber, Contractor (Employer)',
        '- Weber, Ida L. [initial appears F] (Wife): Female, White, age 39, M1 15 yrs (6 children born, 6 living); b. Illinois (Parents: Germany)',
        '- Weber, Dorothy M. (Daughter): Female, age 14; b. Illinois',
        '- Weber, Edith L. (Daughter): Female, age 12; b. Illinois',
        '- Weber, Marie J. (Daughter): Female, age 10; b. Illinois',
        '- Weber, Joseph G. (Son): Male, age 8; b. Illinois',
        '- Weber, Isabelle R. (Daughter): Female, age 5; b. Illinois',
        '- Weber, Angela G. (Daughter): Female, age 3; b. Illinois'
      ].join('\n')
    },
    maryBiesCensus1900: {
      file: 'sources/mary-sturzel-bies-1900-census.jpg',
      thumb: 'sources/thumbs/mary-sturzel-bies-1900-census.jpg',
      title: 'Widowed Mary Bies & Daughter Dorothy (733 Milwaukee Ave.) — 1900 Census (Chicago)',
      year: 1900,
      type: 'census',
      citation: '1900 U.S. Federal Census, City of Chicago, Ward 16, Cook County, IL, T623 Roll 266, ED 525, Sheet 11A (Stamped p. 165; Enumerated June 8, 1900 by B. Sosnowski; Lines 23–24).',
      sourceUrl: 'https://archive.org/download/12thcensusofpopu266unit/page/n779.jpg',
      notes: 'Documents widowed Mary Bies (b. Sept. 1847, Germany, immig. 1854, 6 children born / 4 living, house owner) and daughter Dorothy (b. Aug. 1881, assistant cashier) at 733 Milwaukee Avenue — matching the 1892 & 1902 Chicago directories and Mary’s 1929 obituary naming four surviving children.',
      transcript: [
        '### 1900 U.S. CENSUS — CHICAGO WARD 16, COOK COUNTY, ILLINOIS',
        'Address: 733 Milwaukee Avenue (Owned Mortgaged)',
        'Enumeration: ED 525, Sheet 11A (Stamped p. 165), June 8, 1900',
        '### HOUSEHOLD MEMBERS (LINES 23–24)',
        '- Bies, Mary (Head): Female, White, b. Sept. 1847 (age 52/53), Widowed (6 children born, 4 living); b. Germany (Parents: Germany); Immig. 1854 (46 yrs in U.S.); House owner',
        '- Bies, Dorothy (Daughter): Female, White, b. Aug. 1881 (age 18/19), Single; b. Illinois (Parents: Germany); Assistant Cashier'
      ].join('\n')
    },
    stewartMoagFreeholders1818: {
      file: 'sources/stewart-moag-1818-down-freeholders.jpg',
      thumb: 'sources/thumbs/stewart-moag-1818-down-freeholders.jpg',
      title: 'Stewart Moak of Ballymurphy — Sept. 1, 1818 Co. Down Freeholders Register (PRONI)',
      year: 1818,
      type: 'vital',
      citation: 'Public Record Office of Northern Ireland (PRONI), County Down Freeholders Register, Barony of Lower Iveagh, D/654/A3/1H, p. 14, No. 206 (Registered Hillsborough, Sept. 1, 1818).',
      sourceUrl: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=85&PageNo=14&LineNum=2&Result=3',
      notes: 'Primary PRONI freeholder entry recording Stewart Moak holding a 40-shilling freehold in Ballymurphy under the Marchioness of Downshire with John Moak named as the life. Does not state kinship or prove Stewart was the infant born July 4, 1783.',
      transcript: [
        '### PRONI COUNTY DOWN FREEHOLDERS — BARONY OF LOWER IVEAGH (1818)',
        'Archive Reference: PRONI D/654/A3/1H, Printed Page 14, Entry No. 206',
        'Name of Freeholder: Moak, Stewart',
        'Place of Abode & Freehold: Ballymurphy',
        'Name of Landlord: Marchioness of Downshire (by ditto from No. 205)',
        'Value / Lives: 40s · Life: John Moak',
        'Place & Date of Registry: Hillsborough, September 1, 1818 (by ditto from No. 205)'
      ].join('\n')
    },
    johnMoagFreeholders1813: {
      file: 'sources/john-moag-1813-down-freeholders.jpg',
      thumb: 'sources/thumbs/john-moag-1813-down-freeholders.jpg',
      title: 'John Moak (Ballymurphy) & John Maag (Ballycrune) — Jan. 15, 1813 Co. Down Freeholders',
      year: 1813,
      type: 'vital',
      citation: 'Public Record Office of Northern Ireland (PRONI), County Down Freeholders Register, Barony of Lower Iveagh, D/654/A3/1H, p. 12, Nos. 27 & 37 (Registered Hillsborough, Jan. 15, 1813).',
      sourceUrl: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=85&PageNo=12&LineNum=50&Result=2',
      notes: 'Primary PRONI page cleanly distinguishing two contemporary men registered the same day under Mary, Marchioness of Downshire: No. 27 John Moak in Ballymurphy (life: John Moak) and No. 37 John Maag in Ballycrune (life: John Dubourdieu). Neither entry states age, spouse, or parentage.',
      transcript: [
        '### PRONI COUNTY DOWN FREEHOLDERS — BARONY OF LOWER IVEAGH (1813)',
        'Archive Reference: PRONI D/654/A3/1H, Printed Page 12, Entries No. 27 & No. 37',
        'Place & Date of Registry: Hillsborough, January 15, 1813 (carried from No. 1)',
        'Landlord: Mary, Marchioness of Downshire (carried from No. 21)',
        '### ENTRY NO. 27 (BALLYMURPHY)',
        '- Freeholder: Moak, John · Abode & Freehold: Ballymurphy · Value: 40s · Life: John Moak',
        '### ENTRY NO. 37 (BALLYCRUNE)',
        '- Freeholder: Maag, John · Abode & Freehold: Ballycrune · Value: 40s · Life: John Dubourdieu'
      ].join('\n')
    },
    johnMoagLease1805: {
      file: 'sources/john-moag-1805-ballymurphy-lease.jpg',
      thumb: 'sources/thumbs/john-moag-1805-ballymurphy-lease.jpg',
      title: 'John Moak (Age 58) & 1830 Stewart Moak Entry — Ballymurphy Lease Register (p. 34, No. 28)',
      year: 1805,
      type: 'deed',
      citation: 'Downshire Estate Ballymurphy Lease Register, p. 34, Entry No. 28 (reproduced via Irish Family Roots; exact PRONI call number pending confirmation).',
      sourceUrl: 'https://www.irishfamilyroots.com/post/oh-no-another-john-moag',
      notes: 'Corrects two prior secondary errors: (1) Entry 28 commences Nov. 1, 1805 (ditto from Row 26, NOT May 15), naming lessee John Moak age 58 and marked Living in 1816; (2) the "2-year-old son Samuel" cited in old notes belongs to Row 27 (Samuel Scott), NOT John Moak. The red-ink 1830 update substitutes Stewart Moak (19A 1R 9P, Nov. 1, 1830, life Gustavus H. Reilly age 17) without the word "son".',
      transcript: [
        '### DOWNSHIRE ESTATE — BALLYMURPHY LEASE REGISTER (PAGE 34, ENTRY 28)',
        'Townland / Entry No.: Ballymurphy · Entry No. 28 (Old/New No. 4)',
        'Original Tenant: John Moak · Quantity: 11 A 3 R 27 P',
        'Lease Commencement: 1805, 1 Nov. (day/month carried by ditto from Entry 26)',
        'Life Named / Age / 1816 Status: John Moak, Lessee · Age 58 · State of Lives 1816: Living',
        '### RED-INK 1830 SUBSTITUTION (BELOW ENTRY 28)',
        '- Tenant: Stewart Moak · Quantity: 19 A 1 R 9 P · Commenced: 1830, 1 Nov. · Life: Gustavus H. Reilly, age 17 (word "son" absent)',
        '### CORRECTION NOTE (ROW 27 VS. ROW 28)',
        '- Row 27 immediately above belongs to Samuel Scott ("Samuel son 2 Living") — not John Moak.'
      ].join('\n')
    },
    johnMoagGravestone: {
      file: 'sources/john-moag-boardmills-gravestone.jpg',
      thumb: 'sources/thumbs/john-moag-boardmills-gravestone.jpg',
      title: 'John Moak of Ballymurphy — 1st Boardmills Presbyterian Churchyard Stone',
      type: 'photo',
      citation: 'Photograph of weathered gravestone in 1st Boardmills Presbyterian Churchyard, County Down (reproduced via Irish Family Roots).',
      sourceUrl: 'https://www.irishfamilyroots.com/post/sometimes-you-need-to-re-evaluate',
      notes: 'Wide photograph showing the legible upper inscription "The Burying place of John Moak of Ballymurphy." No death date, spouse, or child is legible on the stone; the reported Nov. 3, 1827 death date comes from secondary notes and the stone alone cannot prove lease identity.',
      transcript: [
        '### 1ST BOARDMILLS PRESBYTERIAN CHURCHYARD — COUNTY DOWN',
        'Location: Boardmills (Killaney Parish), County Down, Northern Ireland',
        '### LEGIBLE INSCRIPTION',
        '> "The Burying place of / John Moak of Ballymurphy"',
        '### EVIDENTIARY LIMITATION',
        '- No death date, age, spouse, or child is legible on the photograph.'
      ].join('\n')
    },
    johnMoagBallycruneFreeholders1824: {
      file: 'sources/john-moag-ballycrune-1824-freeholders.jpg',
      thumb: 'sources/thumbs/john-moag-ballycrune-1824-freeholders.jpg',
      title: 'John Moag of Ballycrune — July 22, 1824 Co. Down Freeholders Register (PRONI)',
      year: 1824,
      type: 'vital',
      citation: 'Public Record Office of Northern Ireland (PRONI), County Down Freeholders Register, Barony of Lower Iveagh, D/654/A3/1T, p. 94, No. 388 (Registered Hillsborough, July 22, 1824).',
      sourceUrl: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=95&PageNo=18&LineNum=7&Result=1',
      notes: 'Primary PRONI registration of John Moag of Ballycrune (40s freehold under Mary, Marchioness of Downshire, life Rev. John Duberdieu), echoing the 1813 Ballycrune entry under John Maag (life John Dubourdieu). Supplies no lease start date or family details.',
      transcript: [
        '### PRONI COUNTY DOWN FREEHOLDERS — BARONY OF LOWER IVEAGH (1824)',
        'Archive Reference: PRONI D/654/A3/1T, Printed Page 94, Entry No. 388',
        'Name of Freeholder: Moag, John',
        'Place of Abode & Freehold: Ballycrune',
        'Landlord: Mary, Marchioness of Downshire',
        'Value / Lives: 40s · Life: Rev. John Duberdieu',
        'Place & Date of Registry: Hillsboro’, 22 July 1824 (carried from Nos. 382 & 384)'
      ].join('\n')
    },
    johnMoakCarrLeaseBook: {
      file: 'sources/john-moak-carr-lease-book.jpg',
      thumb: 'sources/thumbs/john-moak-carr-lease-book.jpg',
      title: 'John Moak of Carr — PRONI D671/A4/A8 Lease Book (Row 17, Date Blank)',
      type: 'deed',
      citation: 'Public Record Office of Northern Ireland (PRONI), Marquis of Downshire Castlereagh Estate Lease Book (1730–1800), D671/A4/A8, Carr, Row 17 (reproduced via Irish Family Roots).',
      sourceUrl: 'https://www.irishfamilyroots.com/post/oh-no-another-john-moag',
      notes: 'Corrects earlier secondary summaries: on Row 17 ("John Moak", 10 A 2 R 20 P, Lives: Hill Wilson, Jn° Moak & Jn° Shanks), the "When it commenced" column is BLANK. The year 1759 belongs to Row 16 (David & Geo. Shannon) directly above.',
      transcript: [
        '### PRONI D671/A4/A8 — CASTLEREAGH ESTATE LEASE BOOK (CARR, ROW 17)',
        'Townland / Row: Carr (Parish of Drumbo, Co. Down) · Row 17',
        'Tenant Name: John Moak',
        'Quantity / Term: 10 A 2 R 20 P · Term: D° [Lives]',
        'When Commenced: [BLANK — year 1759 belongs to Row 16, David & Geo. Shannon]',
        'Lives Named: Hill Wilson, Jn° Moak & Jn° Shanks'
      ].join('\n')
    },
    johnMoakCarrNotes1790: {
      file: 'sources/john-moak-carr-1790-notes.jpg',
      thumb: 'sources/thumbs/john-moak-carr-1790-notes.jpg',
      title: 'John Moak of Carr ("died in 1790") — PRONI D671/A4/A8 Manager’s Notes (Row 17)',
      year: 1790,
      type: 'deed',
      citation: 'Public Record Office of Northern Ireland (PRONI), Marquis of Downshire Castlereagh Estate Lease Book, D671/A4/A8, Carr status annotations, Row 17 (reproduced via Irish Family Roots).',
      sourceUrl: 'https://www.irishfamilyroots.com/post/oh-no-another-john-moag',
      notes: 'Estate manager’s marginalia explicitly stating "Jn° Moak died in 1790" and "The Lease is so defaced that it cannot be read." Separates this Carr man from the Ballymurphy John Moak marked Living in 1816; states no kinship.',
      transcript: [
        '### PRONI D671/A4/A8 — CARR LEASE STATUS ANNOTATIONS (ROW 17)',
        '### VERBATIM MANAGER’S NOTE',
        '> "17. Mr Wilson was one of the Lives & died many years ago - Jn° Moak died in 1790 - Jn° Shanks a Printer in London is the only life in being he was heard of 3 or 4 yrs ago - The Lease is so defaced that it cannot be read.-"'
      ].join('\n')
    },
    boardmillsBirths1783: {
      file: 'sources/boardmills-1783-births-copy.jpg',
      thumb: 'sources/thumbs/boardmills-1783-births-copy.jpg',
      title: '1st Boardmills Presbyterian 1783 Birth List (1941 Typescript Copy — Stewart Moag)',
      year: 1783,
      type: 'vital',
      citation: '1st Boardmills Presbyterian Church, "List of Names and Birth Dates, 1782 To 1889," p. 1 (1783) — later typescript transcribed from original by Rev. David Stewart, Belfast, Oct. 1941, copied by Z. Mettam.',
      notes: 'Later 1941 typescript copy (NOT the original register). Column heading states BORN (not confirmed baptism); July 4, 1783 line reads "STEWART | (4TH) | JOHN MOAG & MARY PETTICREW | DO [SAINTFIELD]." The companion title leaf cautions that "Not all birth dates have been recorded in their correct order," and this copy cannot tie John Moag to a specific Downshire estate tenant.',
      transcript: [
        '### 1ST BOARDMILLS PRESBYTERIAN CHURCH — 1941 TYPESCRIPT COPY (PAGE 1)',
        'Provenance (Title Leaf): Transcribed from original by Rev. David Stewart, Belfast, Oct. 1941; copied by Z. Mettam',
        'Column Heading: BORN (birth dates; baptism date unconfirmed)',
        '### 1783 ENTRY (JULY 4)',
        '- Date / Child / Order: 4 JLY [1783] · STEWART · (4TH)',
        '- Parents / Residence: JOHN MOAG & MARY PETTICREW · DO [SAINTFIELD]',
        '### EVIDENTIARY CAVEAT',
        '- Secondary 1941 transcription; title leaf warns entries are not always in chronological order. Cannot identify John Moag with Ballymurphy, Ballycrune, or Carr leases.'
      ].join('\n')
    },
    josephMoagCornish1971: {
      file: 'sources/joseph-moag-1971-cornish-vita.jpg',
      thumb: 'sources/thumbs/joseph-moag-1971-cornish-vita.jpg',
      title: 'Prof. J. S. Moag Listed in Northwestern Vita (Alan F. Cornish, Aug. 1971)',
      year: 1971,
      type: 'vital',
      citation: 'Alan F. Cornish, Traffic Growth and Market Penetration (Northwestern University Transportation Center, Aug. 1971), p. ii, Vita — Fields of Study (Northwestern Arch).',
      sourceUrl: 'https://arch.library.northwestern.edu/downloads/9s161651q?locale=en#page=4',
      notes: 'Student academic vita naming Prof. J. S. Moag among Northwestern faculty in Organizational Theory and Communications alongside C. W. N. Thompson, R. J. Johnson, N. P. Roos, and R. B. Duncan (with Philip Kotler listed below under Marketing). No thesis supervision or coauthorship inferred.',
      transcript: [
        '### NORTHWESTERN UNIVERSITY TRANSPORTATION CENTER (AUGUST 1971)',
        'Publication / Page: Alan F. Cornish, Traffic Growth and Market Penetration, p. ii (Fields of Study)',
        'Major Field: Transportation Management',
        'Relevant Faculty Entry: Organizational Theory and Communications — Professors C. W. N. Thompson, R. J. Johnson, N. P. Roos, R. B. Duncan, and J. S. Moag'
      ].join('\n')
    },
    josephMoagSherbrooke1974: {
      file: 'sources/joseph-moag-1974-sherbrooke-calendar.pdf',
      title: 'Prof. Joe Moag (Northwestern) — Université de Sherbrooke Visiting Professor (1974–75)',
      year: 1974,
      type: 'vital',
      citation: 'Université de Sherbrooke, Faculté d’administration, Annuaire 1974–1975, pp. 1, 19, 21 (Professeurs invités, M.B.A. et M.A.).',
      sourceUrl: 'https://www.usherbrooke.ca/registraire/fileadmin/sites/registraire/Annuaires_en_PDF/1970-1980/1974-1975_administration.PDF#page=21',
      notes: 'Official Quebec university faculty calendar listing Joe Moag of Northwestern University under Professeurs invités (visiting professors) for the MBA and MA programs alongside visiting faculty from Harvard, Columbia, NYU, UPenn, and McGill. Lists roster affiliation only without specific course dates.',
      transcript: [
        '### UNIVERSITÉ DE SHERBROOKE — FACULTÉ D’ADMINISTRATION (1974–1975)',
        'Program Section: Maîtrise en administration (M.B.A.) et Maîtrise ès arts (M.A.), p. 19',
        'Roster Heading: Professeurs invités (Visiting Professors), p. 21',
        'Listed Entry: MOAG Joe, Northwestern University'
      ].join('\n')
    },
    josephMoagSherbrooke1977: {
      file: 'sources/joseph-moag-1977-sherbrooke-calendar.pdf',
      title: 'Prof. Joe Moag (Northwestern) — Université de Sherbrooke MBA & M.Sc. Rosters (1977–78)',
      year: 1977,
      type: 'vital',
      citation: 'Université de Sherbrooke, Faculté d’administration, Annuaire 1977–1978, pp. 1, 23, 26, 33, 35 (Professeurs invités).',
      sourceUrl: 'https://www.usherbrooke.ca/registraire/fileadmin/sites/registraire/Annuaires_en_PDF/1970-1980/1977-1978_administration.PDF#page=23',
      notes: 'Official faculty calendar listing Joe Moag (Northwestern University, Illinois) as a visiting professor on both the MBA roster (p. 26) and the Master of Science in Administration roster (p. 35), continuing his 1974–77 Sherbrooke visiting-faculty listings. Roster entries alone do not confirm specific lecture dates.',
      transcript: [
        '### UNIVERSITÉ DE SHERBROOKE — FACULTÉ D’ADMINISTRATION (1977–1978)',
        'MBA Visiting Roster: Programme de Maîtrise en Administration des Affaires, p. 26 — MOAG Joe, Northwestern University, Illinois',
        'M.Sc. Visiting Roster: Programme de Maîtrise ès Sciences en Administration, p. 35 — MOAG Joe, Northwestern University, Illinois',
        'Scope Caveat: Annual faculty calendar roster; does not specify course titles or teaching dates.'
      ].join('\n')
    },
    josephWeberPlumbers1942: {
      file: 'sources/joseph-weber-1942-plumbers-directory.jpg',
      thumb: 'sources/thumbs/joseph-weber-1942-plumbers-directory.jpg',
      title: 'Jos. B. Weber (Plumber, 2911 N. Halsted) — Sept. 1942 Chicago Classified Directory',
      year: 1942,
      type: 'vital',
      citation: 'Chicago Classified Telephone Directory ("Red Book"), Sept. 1942, p. 685, col. 5 under Plumbers (Library of Congress, usteledirec04798x, frame 0356).',
      sourceUrl: 'https://tile.loc.gov/image-services/iiif/public:gdcmassbookdig:usteledirec04798x:usteledirec04798x_0356/full/4200,/0/default.jpg',
      notes: 'Published trade listing compiled three months before Joseph B. Weber’s Dec. 7, 1942 death, showing his plumbing shop at 2911 N. Halsted (LAK vw-9480) directly below unrelated Jacob G. Weber Co. (2841 N. Clark). Removed from the Sept. 1943 classified plumbers list (p. 608).',
      transcript: [
        '### CHICAGO CLASSIFIED TELEPHONE DIRECTORY (SEPTEMBER 1942, PAGE 685)',
        'Section / Column: Plumbers—(Cont’d), Column 5',
        'Listing: Weber Jos B · 2911 N Halsted · LAK vw-9480',
        'Disambiguation: Directly below unrelated concern Jacob G. Weber Co. (2841 N Clark).'
      ].join('\n')
    },
    josephWeberDirectory1943: {
      file: 'sources/joseph-weber-1943-chicago-directory.jpg',
      thumb: 'sources/thumbs/joseph-weber-1943-chicago-directory.jpg',
      title: 'Jos. B. Weber (Shop & 2916 N. Burling Res.) — June 1943 Chicago White Pages (Posthumous)',
      year: 1943,
      type: 'vital',
      citation: 'Chicago Alphabetical Telephone Directory (LAPEK–Z), June 1943, p. 1584, col. 4 (Library of Congress, usteledirec04807x, frame 0379).',
      sourceUrl: 'https://tile.loc.gov/image-services/iiif/public:gdcmassbookdig:usteledirec04807x:usteledirec04807x_0379/full/4200,/0/default.jpg',
      notes: 'Subscriber listing still carried under Joseph B. Weber’s name six months after his Dec. 7, 1942 death (and one month before widow Ida’s July 4, 1943 death), retaining both the 2911 N. Halsted plumbing line and 2916 N. Burling residence from the Sept. 1942 White Pages (p. 1562). Does not establish whether the shop stayed open or who paid the account.',
      transcript: [
        '### CHICAGO ALPHABETICAL TELEPHONE DIRECTORY (JUNE 1943, PAGE 1584)',
        'Column / Status: Column 4 · Posthumous subscriber listing (6 months after Dec. 7, 1942 death)',
        'Shop Entry: Weber Jos B plmbg · 2911 N Halsted · LAK vw-9480',
        'Residence Entry: res 2916 N Burling · LAK vw-1930',
        'Caveat: Retaining the listing does not establish active shop operations or account holder; separate W. Addison Ida Weber entry is unrelated.'
      ].join('\n')
    },
    maryBiesLakeside1887: {
      file: 'sources/mary-sturzel-bies-1887-lakeside-dir-p213.jpg',
      thumb: 'sources/thumbs/mary-sturzel-bies-1887-lakeside-dir-p213.jpg',
      title: 'Mary Bies (wid. Peter) & George M. Bies — 1887 Chicago Lakeside Directory (p. 213)',
      year: 1887,
      type: 'vital',
      citation: 'The Lakeside Annual Directory of the City of Chicago, 1887, p. 213, left column (Google Books highlighted strip extract).',
      sourceUrl: 'https://books.google.com/books?id=VB9WoDuBaKAC&pg=PA213&vq=Bies',
      notes: 'Contemporary directory extract listing Mary, widow of Peter, and clerk George M. Bies (174 State) at 733 Milwaukee Ave., bringing the same address and widowhood five years earlier than 1892 (within one directory year of the unconfirmed May 14, 1886 inquest lead, favoring the Inter Ocean’s 733 Milwaukee Ave. over the Tribune’s 783). Neither independently dates the death nor names the dead expressman’s wife; both parent links to Ida remain provisional.',
      transcript: [
        '### LAKESIDE ANNUAL DIRECTORY OF CHICAGO (1887, PAGE 213)',
        'Column / Highlight: Left column, Bies entries (Google Books extract)',
        'Mary Bies Entry: Bies Mary, wid. Peter, h. 733 Milwaukee av.',
        'George M. Bies Entry: Bies George M. clk. 174 State, h. 733 Milwaukee av.',
        'Adjacent Bies Entries: Alexander (salesman, h. 342 N. Franklin); Michael (coal, 359 North av., h. 301 N. Market); Nicholas A. (salesman, 129 South Water, h. 342 N. Franklin)',
        'Scope Caveat: Confirms widowhood at 733 Milwaukee av. by 1887; does not establish death date, confirm the 1886 inquest lead, or prove Ida’s parentage (both parent links remain provisional).'
      ].join('\n')
    },
    maryBiesLakeside1906: {
      file: 'sources/mary-sturzel-bies-1906-lakeside-dir-p302.jpg',
      thumb: 'sources/thumbs/mary-sturzel-bies-1906-lakeside-dir-p302.jpg',
      title: 'Mary Bies (wid. Peter) & Dorothea Bies — 1906 Chicago Lakeside Directory (p. 302)',
      year: 1906,
      type: 'vital',
      citation: 'The Lakeside Annual Directory of the City of Chicago, 1906, p. 302, right column (Google Books highlighted strip extract).',
      sourceUrl: 'https://books.google.com/books?id=LvWS04kgczcC&pg=PA302&vq=Bies',
      notes: 'Contemporary directory extract extending Mary (wid. Peter) and music teacher Miss Dorothea Bies at 733 Milwaukee Ave. four years past the 1902 directory and 1900 census, while clerk George M. Bies appears separately at 1003 N. California Ave. (no kinship to George stated). Does not prove birthplace or parentage; both parent links to Ida remain provisional.',
      transcript: [
        '### LAKESIDE ANNUAL DIRECTORY OF CHICAGO (1906, PAGE 302)',
        'Column / Highlight: Right column, Bies entries (Google Books extract)',
        'Mary Bies Entry: Bies Mary wid Peter h 733 Milwaukee av',
        'Dorothea Bies Entry: Bies Dorothea Miss music teacher 733 Milwaukee av',
        'George M. Bies Entry: Bies George M clk h 1003 N California av',
        'Adjacent Bies Entries: Joseph E (driver, h 264 W Erie); Michael J (clk B 205 Lasalle, h 74 Hill); Nicholas A (salesman, 159 South Water, h 74 Hill)',
        'Scope Caveat: Extends 733 Milwaukee av. residence through 1906; states no kinship to George M. and does not prove birthplace or parentage (both parent links to Ida remain provisional).'
      ].join('\n')
    },
    benjaminJonesCensus1852: {
      file: 'sources/benjamin-jones-1852-hamilton-census.jpg',
      thumb: 'sources/thumbs/benjamin-jones-1852-hamilton-census.jpg',
      title: 'Benjamin & Phebe [Phoebe] Jones Livery Household — Jan. 1852 Hamilton Census (p. 313)',
      year: 1852,
      type: 'census',
      citation: 'Library and Archives Canada, 1851 Census of Canada West (taken Jan. 11–12, 1852), Hamilton City (Dist. 45), St. Lawrence Ward (Subdist. 439), Reel C-11768, stamped p. 313 / manuscript p. 314 (e002380410).',
      sourceUrl: 'https://data2.collectionscanada.gc.ca/e/e096/e002380410.jpg',
      notes: 'Earliest located Hamilton household schedule for Welsh-born Baptist livery stable keeper Benjamin Jones (33) and wife Phebe (32), recording 11 horses, 1 cow, 7 carriages for hire, five children, and Irish ostler John Temple (20) — matching the 1861 Catharine St. household. Birthplace/religion appear on line 1 only; no maiden name or relationship column is printed. Rachel (age 2 next birthday in Jan. 1852) conflicts as written with daughter Rachel Isabella Moag’s Aug. 23, 1852 death-certificate birth date, and continuity to the England-born 1871 carpenter remains open.',
      transcript: [
        '### 1851 CENSUS OF CANADA WEST — HAMILTON, ST. LAWRENCE WARD (NIGHT OF JAN. 11, 1852)',
        'Page / Reel: Stamped p. 313 (manuscript p. 314) · District 45, Subdistrict 439 · LAC Reel C-11768',
        'House & Livery Stock: 1½-story frame house · 11 horses · 1 cow · 7 carriages for hire · ¼ [acre] attached land',
        'Household Totals: 6 Male, 3 Female (9 total residents)',
        '### ENUMERATED RESIDENTS (AGE NEXT BIRTHDAY)',
        '- Jones, Benjamin: Age 33, Male, Married; Livery Stable Keeper; b. Wales; Baptist',
        '- Jones, Phebe [Phoebe]: Age 32, Female, Married; birthplace & religion blank on line 2',
        '- Jones, Frederick [W.?]: Age 9, Male (middle initial uncertain)',
        '- Jones, William A.: Age 7, Male',
        '- Jones, John M.: Age 5, Male',
        '- Jones, Charles B.: Age 3, Male',
        '- Jones, Rachel [E.?]: Age 2, Female (letters after Rachel unclear; age 2 in Jan. 1852 conflicts with Aug. 1852 birth date)',
        '- Temple, John: Age 20, Male, Single; Ostler; b. Ireland; Methodist',
        '- [Cinder? / Ander?], Elizabeth: Age 18, Female, Single; b. Canada; Methodist'
      ].join('\n')
    },
    benjaminJonesDeclaration1852: {
      file: 'sources/benjamin-jones-1852-hamilton-declaration.jpg',
      thumb: 'sources/thumbs/benjamin-jones-1852-hamilton-declaration.jpg',
      title: 'B. [Benjamin] Jones — Signed Jan. 11–12, 1852 Hamilton Census Declaration (Reverse of p. 313)',
      year: 1852,
      type: 'census',
      citation: 'Library and Archives Canada, 1851 Census of Canada West, Hamilton City, St. Lawrence Ward, Reel C-11768, reverse of stamped p. 313 (e002380411).',
      sourceUrl: 'https://data2.collectionscanada.gc.ca/e/e096/e002380411.jpg',
      notes: 'Reverse of Benjamin Jones’s Jan. 1852 Hamilton livery-household return bearing a handwritten "B Jones" signature on the declaration beside the Board of Registration notice for the night of Sunday, Jan. 11, 1852 (collection Monday, Jan. 12). Printed Act 14 & 15 Victoria Cap. 49 instructions permitted another capable household member to complete and sign in the occupant’s absence; no forensic handwriting authentication or authorship of all front-page entries is claimed.',
      transcript: [
        '### 1851 CENSUS OF CANADA WEST — REVERSE OF STAMPED PAGE 313 (JAN. 11–12, 1852)',
        'Declaration Text: "I declare the above to be full and true in all its particulars to the best of my knowledge and belief."',
        'Signature Line: (Signature,) B Jones [handwritten cursive; Benjamin Jones, livery stable keeper on front]',
        'Schedule Notice: "NOTICE.—This Schedule will be called for on Monday, the 12th of January." (night of Sunday, Jan. 11, 1852; W. C. Crofton, Secretary)',
        'Attribution Caveat: Printed instructions allowed another capable family member to fill up and sign in the occupant’s absence; no forensic authentication claimed.'
      ].join('\n')
    },
    benjaminJonesDirectory1856: {
      file: 'sources/benjamin-jones-1856-hamilton-directory-ad.jpg',
      thumb: 'sources/thumbs/benjamin-jones-1856-hamilton-directory-ad.jpg',
      title: 'Benjamin Jones ("B. Jones’ Livery Stables", 16 Catharine St.) — 1856 Hamilton Directory (pp. 30 & 118)',
      year: 1856,
      type: 'vital',
      citation: 'Shepard’s City of Hamilton Directory (1856), p. 30 (n33, display advertisement) paired with p. 118 (n121, alphabetical cross-reference), Archive.org.',
      sourceUrl: 'https://archive.org/download/1856ShepardsHamiltonCityDirectory/page/n33.jpg',
      notes: 'Composite extract pairing the p. 30 "B. Jones’ Livery Stables" display advertisement at No. 16 Catharine St. with the explicit p. 118 directory cross-reference ("JONES, BENJAMIN, livery stable, 16 Catharine.— See adv. p. 30."), tying "B. Jones" directly to Benjamin Jones (separate from cab driver M. Jones). Comparable to the 1858 full-name livery ad; does not establish whether Benjamin composed the advertising copy himself.',
      transcript: [
        '### SHEPARD’S CITY OF HAMILTON DIRECTORY (1856, PAGES 30 & 118)',
        'Page 30 Heading: B. JONES’ LIVERY STABLES, No. 16, Catharine Street, FEW DOORS NORTH OF BUCHANAN, HARRIS & CO.',
        'Page 30 Ad Copy: "Carriages furnished at the shortest notice, to convey parties to and from Trains, Steamers, &c., with Trusy [sic] Drivers."',
        'Page 118 Cross-Reference: JONES, BENJAMIN, livery stable, 16 Catharine.— See adv. p. 30.',
        'Scope Caveat: Pairs initial "B. Jones" to Benjamin Jones at 16 Catharine St. (distinct from cab driver M. Jones); no claim that Benjamin authored the printed copy.'
      ].join('\n')
    },
    stuartMoagAlmanac1860: {
      file: 'sources/stuart-moag-1860-canadian-almanac-st-francis.jpg',
      thumb: 'sources/thumbs/stuart-moag-1860-canadian-almanac-st-francis.jpg',
      title: 'S. [Stewart] Moag, Secretary of St. Francis No. 24 — Canadian Almanac for 1860 (p. 67)',
      year: 1860,
      type: 'vital',
      citation: 'The Canadian Almanac for 1860, Masonic section (The Grand Lodge of Canada, List of Grand Officers 1859–60), p. 67 (CIHM 32381, PDF p. 71, Archive.org).',
      sourceUrl: 'https://archive.org/download/cihm_32381/cihm_32381.pdf#page=71',
      notes: 'Bookend directory listing opening a 1860–1884 Canadian Almanac sequence documenting S. / Stewart Moag as Secretary of St. Francis Lodge No. 24 at Smith’s Falls (Row 24: *St. Francis, Worshipful Master A. Matheson, Secretary S. Moag; asterisk denotes St. John the Evangelist election festival). Published directory entry only; supplies no signature or prior lodge.',
      transcript: [
        '### THE CANADIAN ALMANAC FOR 1860 — MASONIC LODGES, G. R. C. (PAGE 67)',
        'Directory Section: The Grand Lodge of Canada — List of Grand Officers for 1859–60',
        'Lodge Row (No. 24): *St. Francis · Where Held: Smith’s Falls · Nights of Meeting: Friday on or before F. M. of every month',
        'Officers Listed: Worshipful Master W.Br. A. Matheson · Secretary Br. S. [Stewart] Moag',
        'Scope Caveat: Contemporary directory listing (asterisk marks St. John the Evangelist election festival); supplies no signature or prior lodge.'
      ].join('\n')
    },
    stuartMoagGrandLodge1860: {
      file: 'sources/stuart-moag-1860-grand-lodge-return.pdf',
      title: 'Stewart Moag, Secretary of St. Francis Lodge No. 24 — June 24, 1860 Grand Lodge Return (p. ii)',
      year: 1860,
      type: 'vital',
      citation: 'Grand Lodge of Canada, Proceedings 1860, Appendix p. ii (PDF p. 122), Returns of Subordinate Lodges, rendered 24th June, 1860 (Archive.org).',
      sourceUrl: 'https://archive.org/download/grandlodge1860onta/grandlodge1860onta.pdf#page=122',
      notes: 'Earliest retrieved printed Grand Lodge of Canada annual return in this sequence showing Stewart Moag already serving as Secretary of St. Francis Lodge No. 24 at Smith’s Falls (under Worshipful Master Edwd. Chambers). Printed compilation only; no autograph.',
      transcript: [
        '### GRAND LODGE OF CANADA PROCEEDINGS (JUNE 24, 1860, APPENDIX PAGE II)',
        'Table Heading: Returns of Subordinate Lodges, rendered 24th June, 1860',
        'Lodge Row (No. 24): *St. Francis · Where Held: Smith’s Falls · Meeting: Friday on or before full moon of every month',
        'Officers Listed: Worshipful Master W.Br. Edwd. Chambers · Secretary Br. Stewart Moag',
        'Installation Note: Asterisk (*) denotes installation of officers on the Festival of St. John the Evangelist.'
      ].join('\n')
    },
    stuartMoagGrandLodge1874: {
      file: 'sources/stuart-moag-1874-grand-lodge-st-francis.pdf',
      title: 'Stewart Moag, Secretary of St. Francis Lodge No. 24 — June 24, 1874 Grand Lodge Return (p. 688)',
      year: 1874,
      type: 'vital',
      citation: 'Grand Lodge of A.F. & A.M. of Canada, Proceedings 1874, printed p. 688 (PDF p. 138), Returns of Subordinate Lodges rendered 24th June, 1874 (Archive.org).',
      sourceUrl: 'https://archive.org/download/ProceedingsGrandLodgeOfA.F.A.M.OfCanada1874/Proceedings%20-%20Grand%20Lodge%20of%20A.F.%20%26%20A.M.%20of%20Canada%20-%201874.pdf#page=138',
      notes: 'Printed annual return filling the exact gap between the 1873 and 1875 Grand Lodge proceedings returns for St. Francis Lodge No. 24, Smith’s Falls (Row 24: *St Francis, W. Master D. A. Ferguson, Secretary Stewart Moag; meetings Friday on or before full moon). Retained as a compact 63 KB upright archival PDF (rotated clockwise in PDF display metadata); shows no handwriting or previous affiliation.',
      transcript: [
        '### GRAND LODGE OF CANADA PROCEEDINGS (JUNE 24, 1874, PAGE 688)',
        'Table Heading: Returns of Subordinate Lodges, rendered 24th June, 1874',
        'Lodge Row (No. 24): *St Francis · Where Held: Smith’s Falls · Night of Meeting: Friday on or before full moon',
        'Officers Listed: W. Master D. A. Ferguson · Secretary Stewart Moag',
        'Scope Caveat: Printed annual return bridging 1873 and 1875 Proceedings; supplies no signature or previous lodge affiliation.'
      ].join('\n')
    },
    stuartMoagGrandLodge1893: {
      file: 'sources/stuart-moag-1893-grand-lodge-books.pdf',
      title: 'Stewart Moag ("Models of Neatness", 35th Year as Secretary) — 1893 Grand Lodge Proceedings (pp. 227, 292)',
      year: 1893,
      type: 'vital',
      citation: 'Grand Lodge of Canada, Annual Communication, Ottawa, 1893 [5893], p. 227 (District Visitation) & p. 292 (June 24 Return; PDF pp. 231, 296, Archive.org).',
      sourceUrl: 'https://archive.org/download/grandlodge1893onta/grandlodge1893onta.pdf#page=231',
      notes: 'Two-page archival extract pairing the District Deputy Grand Master’s inspection praise of both the Secretary’s and Treasurer’s books at St. Francis Lodge No. 24 (identifying veteran secretary S. Moag at 35 years) with the June 24, 1893 return listing Stewart Moag alongside W. Master A. G. Foster.',
      transcript: [
        '### GRAND LODGE OF CANADA — OTTAWA ANNUAL COMMUNICATION (1893, PAGES 227 & 292)',
        'Visitation Dates (p. 227): Dec. 27, 1892 (installation & "At Home") and March 3, 1893 (30 members present)',
        'Inspection Praise (p. 227): "The Secretary’s and Treasurer’s books are models of neatness and correctly kept. The veteran S. Moag still holds the office of Secretary, and has held it for thirty-five years."',
        'June 24, 1893 Return (p. 292): Row 24a · St. Francis, Smith’s Falls · W. Master A. G. Foster · Secretary Stewart Moag',
        'Scope Caveat: Praise covers both Secretary’s and Treasurer’s books; printed proceedings do not reproduce Stewart’s handwriting or independently audit continuous early years.'
      ].join('\n')
    },
    stuartMoagByLawsRule12_1895: {
      file: 'sources/stuart-moag-1895-st-francis-rule12.jpg',
      thumb: 'sources/thumbs/stuart-moag-1895-st-francis-rule12.jpg',
      title: 'St. Francis Lodge No. 24 By-Laws (Rule XII: The Secretary) — 1895 Office Duties of Stewart Moag (p. 4)',
      year: 1895,
      type: 'vital',
      citation: 'By-Laws of St. Francis Lodge, No. 24, G. R. C., A. F. and A. M. (Smith’s Falls, adopted Nov. 9, 1894; approved Feb. 21, 1895), printed p. 4 (CIHM 03253, PDF p. 7, Archive.org).',
      sourceUrl: 'https://archive.org/download/cihm_03253/cihm_03253.pdf#page=7',
      notes: 'Printed Rule XII defining the exact archival duties of the Secretary of St. Francis Lodge No. 24 — accompanying the p. 11 printed joint attestation signed in type by S. Hislop and S. Moag (Stewart Moag; Rule VI provides for annual election by written ballot). Establishes what signed certificates, minutes, and returns Stewart was tasked to produce without proving he drafted the by-laws text.',
      transcript: [
        '### BY-LAWS OF ST. FRANCIS LODGE, NO. 24, G. R. C. (1895, PRINTED PAGE 4)',
        'Context / Attestation: Rule XII defining Secretary duties under 1894/95 by-laws attested on p. 11 by W.M. S. Hislop & Sec. S. [Stewart] Moag',
        'Rule XII Records: Keep a faithful record of Lodge proceedings, preserve all papers/documents, and maintain member register & accounts',
        'Rule XII Signatures & Seal: Sign all authorized certificates and affix Lodge seal; issue meeting notices/summonses; countersign all orders & charges for Worshipful Master',
        'Rule XII Returns & Moneys: Prepare all Grand Lodge returns, notify committee chairs, and transfer all moneys received without deduction to Treasurer at first opportunity',
        'Attribution Caveat: Documents Stewart Moag’s official duties; printed joint attestation does not prove he authored the rules.'
      ].join('\n')
    },
    stuartMoagByLawsAttestation1895: {
      file: 'sources/stuart-moag-1895-st-francis-attestation.jpg',
      thumb: 'sources/thumbs/stuart-moag-1895-st-francis-attestation.jpg',
      title: 'St. Francis Lodge No. 24 By-Laws (p. 11) — Printed Adoption Attestation of S. Moag, Secretary & Grand Master Approval (1894–95)',
      year: 1895,
      type: 'vital',
      citation: 'By-Laws of St. Francis Lodge, No. 24, G. R. C., A. F. and A. M. (The News Print, 1895; CIHM 03253, complete 22-page microfilm), printed p. 11 (PDF p. 14 / 0-indexed p. 13, Archive.org).',
      sourceUrl: 'https://archive.org/download/cihm_03253/cihm_03253.pdf#page=13',
      notes: 'Printed p. 11 of the complete 22-page News Print (1895) CIHM 03253 booklet (count once with stuartMoagByLawsRule12_1895 p. 4 — same printed edition) recording Nov. 9, 1894 adoption attested in type by W.M. S. Hislop and Secretary S. Moag (Stewart Moag), submission by D.D.G.M. J. A. Houston, and Feb. 21, 1895 Pembroke approval by Grand Master Wm. R. White. Companion Rules XXXIV/XXXVI (pp. 9–10) and blank forms (pp. 16–18) identify an annual minute-book inventory, a sealed signed By-Laws book, and prior-lodge joining forms to seek; printed type supplies no autograph, sole authorship, 1850s practice proof, or link to Newry Lodge #77.',
      transcript: [
        '### BY-LAWS OF ST. FRANCIS LODGE, NO. 24, G. R. C. (1895, PRINTED PAGE 11)',
        'Adoption (p. 11): "Read and adopted in open Lodge This Ninth day of November, A. D., 1894."',
        'Lodge Officers: "S. HISLOP, W. M." · "S. MOAG, Secretary."',
        'District Submission: "Submitted, J. A. HOUSTON, D. D. G. M."',
        'Grand Master Approval: "I approve of the foregoing By-Laws of St Francis Lodge, No. 24, A. F. & A. M., G. R. C. / Wm. R. WHITE, Grand Master. / Pembroke, 21st. Feb., 1895."',
        'Archival Rules (pp. 9–10): Rule XXXIV requires an annual minute-book inventory of Lodge books, papers, jewels & paraphernalia; Rule XXXVI requires a fair sealed manuscript By-Laws book signed by Master, Secretary & every Brother',
        'Blank Forms (pp. 16–18): Distinguishes Application for Joining (requesting prior Lodge name, number, locality, profession & signature) from Initiation and Withdrawal; blank printed forms only',
        'Attribution & Deduplication Caveat: Printed type attestation only (no autograph, sole authorship, or link to Newry Lodge #77); count once with Rule XII p. 4 (same 1895 News Print CIHM 03253 booklet)'
      ].join('\n')
    },
    stuartMoagGrandLodge1896: {
      file: 'sources/stuart-moag-1896-grand-lodge-assistant.pdf',
      title: 'Stewart Moag (37th Year, Assistant Sec. R. W. Bro. Houston) — 1896 Grand Lodge Proceedings (pp. 182, 222, 238)',
      year: 1896,
      type: 'vital',
      citation: 'Grand Lodge of Canada, Proceedings 1896, pp. 182 (Feb. 28 Visitation), 222 (Old Officers Summary), & 238 (June 24 Return; PDF pp. 186, 226, 242, Archive.org).',
      sourceUrl: 'https://archive.org/download/grandlodge1896onta/grandlodge1896onta.pdf#page=186',
      notes: 'Three-page archival extract from Stewart Moag’s final full year before his April 1, 1897 death: the Feb. 28, 1896 visit notes his 37th year as Secretary with R. W. Bro. J. A. Houston explicitly serving as assistant Secretary (plus newly installed electric light in the lodge room), p. 222 honors him under "Old Officers," and p. 238 lists Secretary Stewart Moag alongside W. Master Wm. Hyndman. Because Houston assisted from 1894–96, distinguish their hands before attributing any late lodge minutes.',
      transcript: [
        '### GRAND LODGE OF CANADA PROCEEDINGS (1896, PAGES 182, 222 & 238)',
        'Feb. 28, 1896 Visitation (p. 182): 35 present; "Bro. Moag is serving his thirty-seventh year as Secretary, and with R. W. Bro. Houston as assistant Secretary the books can not fail to be all that could be desired." (electric light & Past Masters’ portraits newly noted)',
        'Old Officers Honor (p. 222): "Bro. Moag, of St. Francis, 24, Smith’s Falls, has acted as secretary of his lodge for 37 years."',
        'June 24, 1896 Return (p. 238): Row 24a · St Francis, Smith’s Falls · W. Master Wm. Hyndman · Secretary Stewart Moag',
        'Handwriting Caveat: J. A. Houston assisted in 1894 and served as assistant Secretary in 1896; distinguish Moag’s hand from Houston’s on any surviving 1894–96 lodge minutes.'
      ].join('\n')
    },
    josephMoagRipon1978: {
      file: 'sources/prof-joseph-stewart-moag-1978-oshkosh-ripon.jpg',
      thumb: 'sources/thumbs/prof-joseph-stewart-moag-1978-oshkosh-ripon.jpg',
      title: 'Ripon College "Education for Moral Leadership" Keynote Notice — Oshkosh Northwestern (Mar. 17, 1978, p. 10)',
      year: 1978,
      type: 'newspaper',
      citation: 'The Oshkosh Northwestern (Oshkosh, Wis.), March 17, 1978, p. 10 ("Ripon calls leadership sessions," Newspapers.com).',
      sourceUrl: 'https://www.newspapers.com/image/248041601/',
      notes: 'Advance conference notice identifying Northwestern University Graduate School of Management professor of organizational behavior Joseph Moag as keynote speaker for Ripon College’s March 30–31, 1978 "Education for Moral Leadership" conference (unrelated neighboring articles cropped out). Because it is an advance notice, it cannot confirm delivery or preserve the spoken text.',
      transcript: [
        '### THE OSHKOSH NORTHWESTERN (MARCH 17, 1978, PAGE 10 — STRUCTURED EXTRACT)',
        'Headline: Ripon calls leadership sessions',
        'Sponsors: United Church of Christ & Ripon Project on Leadership, Organizations, and Values',
        'Conference: "Education for Moral Leadership," March 30–31, 1978, Ripon College campus',
        'Speaker & Title: Joseph Moag, professor of organizational behavior, Northwestern University Graduate School of Management',
        'Announced Keynote: "In What Ways Does American Society Lack Leadership?"',
        'Schedule & Venue: 8 p.m. Thursday, March 30, 1978, Great Hall, Harwood Memorial Union (free, open to the public)',
        'Follow-up Panel: 9 a.m. Friday, March 31, moderated by Ripon College President Bernard S. Adams',
        'Scope Caveat: Advance conference announcement only; cannot confirm delivery or exact wording of the address.'
      ].join('\n')
    },
    josephWeberPlumbers1912: {
      file: 'sources/joseph-weber-1912-plumbers-journal-wisconsin.jpg',
      thumb: 'sources/thumbs/joseph-weber-1912-plumbers-journal-wisconsin.jpg',
      title: 'Jos. B. Weber (4753 Evanston Ave.) Northern Wisconsin Trip — Plumbers’ Trade Journal (Oct. 15, 1912, p. 589)',
      year: 1912,
      type: 'newspaper',
      citation: 'The Plumbers’ Trade Journal, Steam and Hot Water Fitters’ Review, Oct. 15, 1912, p. 589, col. 2 ("Chicago as Seen by the Plumber," Archive.org).',
      sourceUrl: 'https://archive.org/download/plumberstradejou5219unse/page/n618.jpg',
      notes: 'Pre-1928 trade-press personal note tying Jos. B. Weber to his verified 4753 Evanston Ave. Chicago shop/address after a Northern Wisconsin hunting and fishing trip. The portrait directly beneath this paragraph depicts salesman H. Vollum (Clifford Peterson) — NOT Joseph B. Weber — and the game-warden and beard remarks should be read as trade-press humor.',
      transcript: [
        '### THE PLUMBERS’ TRADE JOURNAL (OCTOBER 15, 1912, PAGE 589, COL. 2)',
        'Column: CHICAGO AS SEEN BY THE PLUMBER',
        'Subject & Address: Jos. B. Weber, 4753 Evanston avenue, Chicago, Ill.',
        'Verbatim Extract: "Jos. B. Weber, 4753 Evanston avenue, Chicago, Ill., has just gotten back from a hunting and fishing trip in Northern Wisconsin, bringing back with him forty ducks and one \'musky,\' the latter weighing ten pounds more or less. We understand he had quite a time dodging the game warden. Besides shooting and other things, Joe managed to raise a fine crop of alfalfa on his face, there being no barbers in that particular neck of the woods."',
        'Portrait Caveat: The photograph directly below this paragraph depicts H. Vollum, Salesman for Clifford Peterson — NOT Joseph B. Weber; treat the game-warden and beard lines as humor.'
      ].join('\n')
    },
    josephWeberPlumbers1915: {
      file: 'sources/joseph-weber-1915-plumbers-journal-pennington.jpg',
      thumb: 'sources/thumbs/joseph-weber-1915-plumbers-journal-pennington.jpg',
      title: 'Jos. B. Weber (4834 Broadway) $2,500 Pennington, Wis. Contract — Plumbers’ Trade Journal (Feb. 1, 1915, p. 163)',
      year: 1915,
      type: 'newspaper',
      citation: 'The Plumbers’ Trade Journal, Steam and Hot Water Fitters’ Review, Feb. 1, 1915, p. 163, col. 1 ("Trade Notes from Chicago and Other Cities in Illinois," Archive.org).',
      sourceUrl: 'https://archive.org/download/plumberstradejou5719unse/page/n188.jpg',
      notes: 'Pre-1928 trade-press report linking Jos. B. Weber at 4834 Broadway (matching his July 1914 classified shop address) to a $2,500 residential plumbing contract near Pennington, Wisconsin (~300 miles from Chicago). No client is named, and the neighboring Jan. 9 Chicago Master Plumbers’ Association banquet group photograph and officer portraits (Pres. Chas. F. Taffe, Sec’y F. W. Page) do not establish Joseph’s attendance.',
      transcript: [
        '### THE PLUMBERS’ TRADE JOURNAL (FEBRUARY 1, 1915, PAGE 163, COL. 1)',
        'Column: Trade Notes from Chicago AND OTHER CITIES IN ILLINOIS',
        'Subject & Address: Jos. B. Weber, 4834 Broadway, Chicago, Ill.',
        'Verbatim Extract: "Jos. B. Weber, 4834 Broadway, Chicago, Ill., has lately returned from a several days\' trip to northern Wisconsin, about 300 miles from Chicago, where he has the contract for a $2,500 plumbing job in a residence being built by a Chicago man, in the woods near Pennington, Wis."',
        'Illustration Caveat: No client is named; the adjacent Jan. 9 Chicago Master Plumbers’ Association banquet group photo and officer portraits (Pres. Chas. F. Taffe, Sec’y F. W. Page) do not establish Joseph B. Weber’s attendance.'
      ].join('\n')
    },
    stewartMoagBirth1871: {
      file: 'sources/stewart-moag-1871-hamilton-birth.jpg',
      thumb: 'sources/thumbs/stewart-moag-1871-hamilton-birth.jpg',
      title: 'Stewart Moag Birth Registration #002531 — City of Hamilton, Ontario (Dec. 11, 1871; reg. Dec. 28)',
      year: 1871,
      type: 'vital',
      citation: 'Archives of Ontario, Registrations of Births and Stillbirths (MS 929, Reel 4, Entry 002531, City of Hamilton, Wentworth County; parallel return MS 940, Reel 10, Entry 480; Ancestry.com).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_4-0158',
      notes: 'Enlarged lower-half register view of Entry 002531 recording Stewart Moag born Dec. 11, 1871 in City of Hamilton to cabinet maker Andrew Moag (named as informant) and Rachel Isabella Jones, registered Dec. 28, 1871 by Registrar Thos. Beasley (accoucheur D. Mackintosh). Resolves the Jan. 1906 "Smiths Falls" birthplace overwrite on infant daughter Dorothy Marie’s birth return. Uniform clerk script across adjacent columns precludes treating Andrew Moag’s name as an autograph.',
      transcript: [
        '### ONTARIO BIRTH REGISTER — CITY OF HAMILTON, WENTWORTH COUNTY (ENTRY 002531, 1871)',
        'When Born: Dec. 11th, 1871',
        'Child & Sex: Stewart · Male (M)',
        'Father & Occupation: Andrew Moag · Cabinet Maker',
        'Mother (Maiden Name): Rachel Isabella Jones',
        'Informant: Andrew Moag (clerk-entered; uniform register hand)',
        'When Registered: Dec. 28th, 1871',
        'Accoucheur & Registrar: D. Mackintosh · Thos. Beasley, City of Hamilton, Wentworth County',
        'Parallel Return: Duplicate register MS 940 Entry 480 records the same Dec. 11 / Dec. 28 event with "Rachel I. Jones."'
      ].join('\n')
    },
    maryLouiseMoagDelayedBirth1943: {
      file: 'sources/edwin-stewart-moag-1943-notary-mary-louise-birth.jpg',
      thumb: 'sources/thumbs/edwin-stewart-moag-1943-notary-mary-louise-birth.jpg',
      title: 'Mary Louise Moag Delayed Birth #901596 — Aunt Louisa Brooks Declaration & Edwin S. Moag Notarial Certificate B 224028 (Oct. 1943)',
      year: 1943,
      type: 'vital',
      citation: 'Archives of Ontario, Delayed Registrations of Births (MS 933, Reel 7, #901596, frames 34–35, Ancestry.com; stamped May 2, 1944).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS933_7-0871',
      notes: 'Side-by-side two-frame archival composite: Frame 34 (left) shows Wayne County Circuit Court Notarial Acknowledgment No. B 224028 (Oct. 30, 1943) certifying Notary Public EDWIN S. MOAG; Frame 35 (right, certificate lifted) reveals the full declaration signed by maternal aunt Louisa Brooks of Detroit and notarized by Ed S. Moag (commission expiring Jan. 26, 1946). The notary attests execution only, not the birth or authorship; keep this May 4, 1879 delayed statement separate from the contemporaneous June 22, 1877 Paisley birth entry #002518 pending further evidence.',
      transcript: [
        '### ONTARIO DELAYED BIRTH DECLARATION #901596 & WAYNE CO. CERT. B 224028 (OCT. 1943)',
        'Child & Stated Birth: Mary Louise Moag · Female · May 4th, 1879 · Paisley, County of Bruce, Ontario',
        'Parents Named: Andrew Moag (Cabinet Maker, Paisley) & Rachael Isabelle Jones (both stated deceased)',
        'Declarant & Signature: Louisa Brooks, City of Detroit, Wayne Co., Mich. (aunt; states she assisted her sister at birth)',
        'Notary Signature: Ed S. Moag, Notary Public, Wayne County, Michigan (commission expires Jan. 26th, 1946)',
        'Declaration Date: October 1943 (day partly under signature, reads 6th; Ontario filing stamp May 2, 1944)',
        'Wayne Co. Clerk Cert.: No. B 224028 (Oct. 30, 1943), Caspar J. Lingeman, Clerk, certifying EDWIN S. MOAG',
        'Scope Caveats: Retrospective testimony 64 years later; notary attests execution only; keep distinct from 1877 Paisley birth #002518.'
      ].join('\n')
    },
    isabelMoagEdwardsMarriage1904: {
      file: 'sources/andrew-moag-1904-edwards-moag-marriage.jpg',
      thumb: 'sources/thumbs/andrew-moag-1904-edwards-moag-marriage.jpg',
      title: 'Isabel L. Moag & Robert [T.?] Edwards Marriage #007508 — Windsor, Essex Co., Ontario (July 21, 1904)',
      year: 1904,
      type: 'vital',
      citation: 'Archives of Ontario, Registrations of Marriages (MS 932, Reel 113, Schedule B, Essex County, Division of Windsor, pp. 532–533, #007508, Ancestry.com).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_113-1304',
      notes: 'Stacked detail composite of facing Schedule B pages 532 and 533 resolving the August 10, 1904 Detroit News wedding announcement: confirms Isabel L. Moag (19, b. Ontario, parents Andrew Moag & Isabel Jones) married Detroit barber Robt [T.?] Edwards at Windsor on July 21, 1904 (by licence, D. H. Hind; recurring Windsor witnesses James & Amelia Oliver). Retain initial discrepancies vs. the 1904 press notice ("Isabell P." / "Robert E.") and age variance vs. her July 31, 1883 Owen Sound birth (#009540).',
      transcript: [
        '### ONTARIO SCHEDULE B MARRIAGE REGISTER — WINDSOR, ESSEX CO. (#007508, JULY 21, 1904)',
        'Groom: Robt [T.?] Edwards · Age 22 · Res. Detroit · Born Ohio · Bachelor · Barber · Presbyterian',
        'Groom Parents: Ed. W. Edwards & Ida Edwards',
        'Bride: Isabel L. Moag · Age 19 · Res. Detroit · Born Ontario · Spinster · Episcopalian',
        'Bride Parents: Andrew Moag & Isabel Jones',
        'Date, Place & Officiant: July 21, 1904 · Windsor, Ontario · D. H. Hind (Licence; reg. Aug. 19, 1904)',
        'Witnesses: James Oliver & Amelia Oliver, Windsor (recurring register witnesses; registrar copy, no family autographs)',
        'Discrepancy Note: Retain groom/bride initial variances vs. Aug. 10, 1904 Detroit News and age 19 vs. July 31, 1883 birth #009540.'
      ].join('\n')
    },
    isabellaEdwardsMoebsMarriage1913: {
      file: 'sources/andrew-moag-1913-moebs-edwards-marriage.jpg',
      thumb: 'sources/thumbs/andrew-moag-1913-moebs-edwards-marriage.jpg',
      title: 'Isabella L. Edwards (née Moag) & Wm. D. C. Moebs Marriage #92305 — Detroit, Michigan (Mar. 24, 1913)',
      year: 1913,
      type: 'vital',
      citation: 'Michigan Department of Community Health, Marriage Returns, Wayne County (p. 98, Record #92305, Mar. 24, 1913, Detroit, Ancestry.com).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342302-00248',
      notes: 'County clerk marriage return directly bridging the 1904 Edwards marriage and 1909 divorce to the "Mrs. W. D. C. Moebs" named among Isobelle Moag’s seven children in August 1930: identifies bride Isabella L. Edwards, maiden surname Moog [Moag] (one prior marriage), parents Andrew Moog [Moag] and Isabelle Jones. Clerk transcript (no family autographs); stated age 26 differs from her July 31, 1883 Owen Sound birth (#009540).',
      transcript: [
        '### MICHIGAN MARRIAGE RETURN — WAYNE COUNTY (RECORD #92305, MARCH 24, 1913)',
        'Groom: Wm. D. C. Moebs · Res. Detroit, Mich. · Born Michigan · Hotel · Parents Geo. Moebs & Frederika Baumann · One prior marriage',
        'Bride: Isabella L. Edwards (maiden name Moog [Moag]) · Age 26 · Res. Detroit, Mich. · One prior marriage',
        'Bride Parents: Andrew Moog [Moag] & Isabelle Jones',
        'Date, Place & Officiant: March 24, 1913 · Detroit, Michigan · Geo. C. Haas, Clergyman',
        'Witnesses: Eugene Moebs & Jennie Faer, Detroit, Mich.',
        'Research Significance: Proves Isabell Edwards (m. 1904, div. 1909) was Mrs. W. D. C. Moebs of Isobelle Moag’s 1930 death notices.'
      ].join('\n')
    },
    maryMoagLeavensMarriage1905: {
      file: 'sources/andrew-moag-1905-leavens-moag-marriage.jpg',
      thumb: 'sources/thumbs/andrew-moag-1905-leavens-moag-marriage.jpg',
      title: 'Mary L. Moag & William H. Leavens Marriage #46534 — Detroit, Wayne Co., Michigan (July 1, 1905)',
      year: 1905,
      type: 'vital',
      citation: 'Michigan Department of Community Health, Marriage Returns, Wayne County (p. 274 / 128, Record #46534, July 1, 1905, Detroit, Ancestry.com).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342378-00519',
      notes: 'Official county clerk marriage return corroborating the June 25, 1905 Detroit Free Press engagement notice for daughter Mary Louise Moag and William H. Leavens, naming parents Andrew Moag and Rachel [E.?] Jones (middle initial uncertain) with witnesses Walter Jones and Margaret Moag, officiated by Rector John McCarroll (Grace Episcopal Church, Detroit in 1905 clergy directory; return states no building). Clerk copy, no family autographs.',
      transcript: [
        '### MICHIGAN MARRIAGE RETURN — WAYNE COUNTY (RECORD #46534, JULY 1, 1905)',
        'Groom: William H. Leavens · Age 35 · White · Res. Detroit, Mich. · Born New York St. · Salesman · No prior marriage',
        'Groom Parents: John Leavens & Jennette Sills',
        'Bride: Mary L. Moag · Age 26 · White · Res. Detroit, Mich. · Born Canada · No prior marriage',
        'Bride Parents: Andrew Moag & Rachel [E.?] Jones (middle initial uncertain)',
        'Date, Place & Officiant: July 1, 1905 · Detroit, Mich. · John McCarroll, Rector',
        'Witnesses: Walter Jones & Margaret Moag, Detroit, Mich. (clerk transcript; no autographs)'
      ].join('\n')
    },
    louiseHorsburghBrooksMarriage1882: {
      file: 'sources/benjamin-jones-wales-1882-louisa-brooks-marriage.jpg',
      thumb: 'sources/thumbs/benjamin-jones-wales-1882-louisa-brooks-marriage.jpg',
      title: 'Widow Louise Horsburgh (Parents Benjamin & Phoebe Jones) & Richard O. Brooks Marriage #002782 — Windsor, ON (Feb. 22, 1882)',
      year: 1882,
      type: 'vital',
      citation: 'Archives of Ontario, Registrations of Marriages (MS 932, Reel 39, Schedule B, Essex County, Division of Windsor, p. 146, #002782 / No. 11, Ancestry.com).',
      sourceUrl: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_39-0659',
      notes: 'Ontario Schedule B marriage return identifying Hamilton-born widow Louise Horsburgh (age 26, parents Benjamin Jones & Phoebe Jones) marrying Windsor cutter Richard O. Brooks (widower, 28, b. Niagara Co., NY) with witnesses Charles B. Jones and Charlotte Jones of Windsor. Strong evidence of a sister to Rachel Isabella (Jones) Moag and John M. Jones, though it omits Phoebe’s maiden surname (Phillips) and does not by itself establish Detroit residence for the 1940–43 Moag birth declarant Louisa Brooks.',
      transcript: [
        '### ONTARIO SCHEDULE B MARRIAGE REGISTER — WINDSOR, ESSEX CO. (#002782, FEB. 22, 1882)',
        'Groom: Richard O. Brooks · Age 28 · Res. Windsor · Born Niagara Co., N.Y. · Widower · Cutter · Baptist',
        'Groom Parents: Robert Brooks & Debora Brooks',
        'Bride: Louise Horsburgh · Age 26 · Res. Windsor · Born Hamilton, Ont. · Widow · Methodist',
        'Bride Parents: Benjamin Jones & Phoebe Jones (no mother’s maiden surname given)',
        'Witnesses: Charles B. Jones (Windsor) & Charlotte Jones (Windsor)',
        'Date, Place & Officiant: Feb. 22, 1882 · Windsor · Rev. W. Smith · By Licence (certified July 15, 1882, Stephen Lusted)',
        'Scope Caveat: Strong sister match for Rachel Isabella & John M. Jones; cross-border proof tying Windsor family to 1940–43 Detroit declarant Louisa Brooks remains open.'
      ].join('\n')
    },
    peterBiesDirectory1871: {
      file: 'sources/peter-bies-1871-edwards-directory-ogden.jpg',
      thumb: 'sources/thumbs/peter-bies-1871-edwards-directory-ogden.jpg',
      title: 'Peter Bies, Expressman, 5 Ogden Place — Edwards’ Chicago Directory (1871, p. 122)',
      year: 1871,
      type: 'vital',
      citation: 'Edwards’ Fourteenth Annual Directory of the City of Chicago, 1871, p. 122, col. 1 (Archive.org, page n111).',
      sourceUrl: 'https://archive.org/download/edwardsannualdir141871chic/page/n111.jpg',
      notes: 'Earliest located Chicago directory entry for expressman Peter Bies — significant because it records the exact same "5 Ogden pl." residence given by Burley & Tyrrell porter John Sturzel on p. 866 of the same volume. Mary Sturzel is not named, no kinship or household grouping is stated, and continuity to 733 Milwaukee Ave. as well as Ida’s parentage remain provisional.',
      transcript: [
        '### EDWARDS’ ANNUAL DIRECTORY OF CHICAGO (1871, PAGE 122, COL. 1)',
        'Entry (2nd line below coal ad): "Bies Peter, expressman, r. 5 Ogden pl."',
        'Same-Address Comparison (p. 866): "Sturzel John, porter, Burley & Tyrrell, r. 5 Ogden pl." (below Gottlieb Sturzel, 40 Orchard)',
        'Scope Caveats: Matches expressman trade of later 733 Milwaukee Ave. listings (1880/1885), but Mary is unnamed, no kinship to John Sturzel is proved, and Ida’s parentage remains provisional.'
      ].join('\n')
    },
    johnClancyDirectory1870: {
      file: 'sources/john-clancy-1870-detroit-directory.pdf',
      title: 'John Clancy (Stone & Wood Yard, o. 399 Woodbridge W.) & Neighbor George S. Hazard — 1870–71 Detroit Directory (pp. 167, 247 & Key)',
      year: 1870,
      type: 'vital',
      citation: 'Charles F. Clark & Co.’s Detroit City Directory for the Years 1870–71, printed pp. 167 (Clancy), 247 (Hazard), & 15 (Abbreviation Key; Wayback Machine archive of JewishGen KehilaLinks PDF).',
      sourceUrl: 'https://web.archive.org/web/20260730131012/https://kehilalinks.jewishgen.org/detroit/1870%20Detroit%20Directory.pdf#page=154',
      notes: 'Three-page lossless directory extract locking John Clancy’s 1870 Ward 9 wood-dealer occupation and Fort Street neighborhood alongside immediate 1870 census neighbor George S. Hazard (lines 4 and 8 of Ward 9 p. 112), while separating the contemporary potashmaker John Clancy at 28 Seventeenth. The abbreviation key confirms "o." denotes old street numbering — verify cross-streets and renumbering before treating the 1872 "511, 513 Woodbridge W." dock listing as a relocation.',
      transcript: [
        '### CHARLES F. CLARK & CO.’S DETROIT CITY DIRECTORY (1870–71, PAGES 167, 247 & 15)',
        'John Clancy (p. 167, col. 1): "Clancy, John, stone and wood yard, o. 399 Woodbridge w., h. s. s. Fort, bet. Thirteenth and Fourteenth."',
        'Distinct Namesake (p. 167, col. 1): "Clancy, John, potashmaker, h. 28 Seventeenth." (separate household)',
        'Census Neighbor (p. 247, col. 2): "Hazard, George S., Superintendent Fort street and Elmwood R. R., h. 626 Fort w." (cf. 1870 Ward 9 p. 112 lines 4 & 8)',
        'Abbreviation Key (p. 15): "o. preceding a number signifies old number." · "s. s. south side."',
        'Scope Caveat: Strong identification by trade and census neighbor order; neither wife Ann nor exact Fort St. house number is stated.'
      ].join('\n')
    },
    stuartMoagAlmanac1876: {
      file: 'sources/stuart-moag-1876-canadian-almanac-st-francis.pdf',
      title: 'The Canadian Almanac for 1876 (p. 122) — Grand Lodge Roster & St. Francis Lodge No. 24 (Sec. Stewart Moag)',
      year: 1876,
      type: 'vital',
      citation: 'The Canadian Almanac and Repository of Useful Knowledge for the Year 1876 (Toronto: Copp, Clark & Co.), printed p. 122, Masonic / Subordinate Lodges, Row 24 (CIHM 32699, PDF p. 130, Archive.org).',
      sourceUrl: 'https://archive.org/download/cihm_32699/cihm_32699.pdf#page=130',
      notes: 'Lossless single-page Canadian Almanac extract showing the full 1875–76 Grand Lodge of Canada officers roster above Subordinate Lodges Row 24 (*St. Francis, Smith’s Falls, W.M. Wm. Johnson, Secretary Stewart Moag). Part of the continuous 1874–79 Almanac sequence bridging the 1872–73 revival and 1880–84 run; annual almanacs may lag prior lodge returns and supply no prior or Irish lodge affiliation.',
      transcript: [
        '### THE CANADIAN ALMANAC FOR 1876 — MASONIC / SUBORDINATE LODGES (PAGE 122)',
        'Grand Lodge Context: Grand Lodge of Ancient Free and Accepted Masons of Canada, List of Grand Officers for 1875–76 (M.W. Bro. James K. Kerr, Grand Master)',
        'Subordinate Lodge Row 24: No. 24 · *St. Francis · Smith’s Falls · Friday on or before full moon',
        'Officers Printed: Worshipful Master Wm. Johnson · Secretary Stewart Moag',
        'Scope Caveat: Annual directory listing (may reflect prior annual return); establishes neither separate election nor Irish lodge affiliation.'
      ].join('\n')
    },
    stuartMoagAlmanac1879: {
      file: 'sources/stuart-moag-1879-canadian-almanac-st-francis.pdf',
      title: 'The Canadian Almanac for 1879 (p. 121) — St. Francis Lodge No. 24 (W.M. J. S. McCallum, Sec. Stewart Moag)',
      year: 1879,
      type: 'vital',
      citation: 'The Canadian Almanac and Repository of Useful Knowledge for the Year 1879 (Toronto: Copp, Clark & Co.), printed p. 121, Masonic / Subordinate Lodges, Row 24 (CIHM 29834, PDF p. 131, Archive.org).',
      sourceUrl: 'https://archive.org/download/cihm_29834/cihm_29834.pdf#page=131',
      notes: 'Lossless single-page Canadian Almanac extract documenting St. Francis Lodge No. 24 (Smith’s Falls) under Worshipful Master J. S. McCallum and veteran Secretary Stewart Moag — closing the 1874–79 Canadian Almanac bridge into the 1880–84 run. Annual directory listing only; supplies no prior or Irish lodge affiliation.',
      transcript: [
        '### THE CANADIAN ALMANAC FOR 1879 — MASONIC / SUBORDINATE LODGES (PAGE 121)',
        'Subordinate Lodge Row 24: No. 24 · *St. Francis · Smith’s Falls · Friday on or before full moon',
        'Officers Printed: Worshipful Master J. S. McCallum · Secretary Stewart Moag',
        'Installation Footnote: Asterisk marks lodges installing officers on Festival of St. John the Evangelist',
        'Scope Caveat: Annual directory listing (may reflect prior annual return); establishes neither separate election nor Irish lodge affiliation.'
      ].join('\n')
    },
    profJosephMoagFuchs1972: {
      file: 'sources/prof-joseph-stewart-moag-1972-fuchs-committee.jpg',
      thumb: 'sources/thumbs/prof-joseph-stewart-moag-1972-fuchs-committee.jpg',
      title: 'Eliezer Fuchs Northwestern Ph.D. Dissertation Acknowledgments — Committee Member Prof. Joseph Moag (Aug. 1972, p. vi)',
      year: 1972,
      type: 'vital',
      citation: 'Eliezer Fuchs, The Policy Formation Process: A Conceptual Framework for Analysis (Northwestern University Ph.D. Dissertation, Field of Organization Behavior, Evanston, IL, Aug. 1972; NASA-CR-130669 / N73-17982), printed p. vi (NASA NTRS PDF p. 9).',
      sourceUrl: 'https://ntrs.nasa.gov/api/citations/19730009255/downloads/19730009255.pdf#page=9',
      notes: 'Contemporaneous Northwestern doctoral acknowledgment thanking Dissertation Supervisor Prof. Michael Radnor and dissertation committee members Professors Noralou Roos, Joseph Moag, and Gustave Rath. Field of Organization Behavior, Evanston, and Aug. 1972 date identify Prof. Joseph S. Moag; contains no Moag signature or coauthorship.',
      transcript: [
        '### NORTHWESTERN UNIVERSITY PH.D. DISSERTATION — ACKNOWLEDGMENTS (PAGE vi)',
        'Author & Date: Eliezer Fuchs · Evanston, Illinois · August 1972 (NASA-CR-130669 / N73-17982)',
        'Field & Title: Organization Behavior · The Policy Formation Process: A Conceptual Framework for Analysis',
        'Supervisor & Committee: Supervisor Prof. Michael Radnor · Committee Professors Noralou Roos, Joseph Moag, and Gustave Rath',
        'Scope Caveat: Contemporaneous doctoral acknowledgment only; no Joseph Moag signature, coauthorship, or direct quotation.'
      ].join('\n')
    },
    benjaminJonesLivery1858: {
      file: 'sources/benjamin-jones-1858-hamilton-livery-directory.jpg',
      thumb: 'sources/thumbs/benjamin-jones-1858-hamilton-livery-directory.jpg',
      title: 'Benjamin Jones, Livery Stables (Catharine bt. King William & Rebecca) — Shepard’s Hamilton Directory (1858, p. 281)',
      year: 1858,
      type: 'vital',
      citation: 'Shepard’s City of Hamilton Directory for 1858, Business Directory p. 281, under Livery Stables (Archive.org, leaf n299).',
      sourceUrl: 'https://archive.org/download/1858ShepardHamiltonCityDirectory/page/n299.jpg',
      notes: 'Lists Benjamin Jones first of five livery stable operators in Hamilton on Catharine Street between King William and Rebecca, with publisher cross-reference to his p. 92 advertisement (16 Catharine St.). Bridges the 1852–56 livery listings toward the 1861 census and 1862–63 Hutchinson directory; establishes no authorship of ad text.',
      transcript: [
        '### SHEPARD’S CITY OF HAMILTON DIRECTORY (1858, BUSINESS DIRECTORY PAGE 281)',
        'Heading & Position: Livery Stables · First of five operators listed',
        'Entry Printed: JONES BENJAMIN, Catharine, bt. King William and Rebecca.—See Adv., p. 92.',
        'Other Livery Operators: John Kemp (Main), J. B. Matthews (Market), Owen Nowlan (Hughson & King William), H. W. Perry (Catharine)',
        'Scope Caveat: Contemporary trade listing matching 1856/1862 directories; supplies no household names or ad-copy authorship.'
      ].join('\n')
    },
    stuartMoagRetirement1883: {
      file: 'sources/stuart-moag-1883-almonte-gazette-retirement.jpg',
      thumb: 'sources/thumbs/stuart-moag-1883-almonte-gazette-retirement.jpg',
      title: 'The Almonte Gazette (Jan. 5, 1883, p. 3) — Pupils’ Retirement Presentation to Teacher S. Moag & Obituary of Daughter Mrs. Wm. Gilroy',
      year: 1883,
      type: 'newspaper',
      citation: 'The Almonte Gazette (Almonte, Ont.), Friday, January 5, 1883, archive p. 3, "Smith’s Falls News" — "Address and Presentation" & "Obit." (Mississippi Valley Textile Museum / Gazette Archive).',
      sourceUrl: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1883/1883-01-05-03.pdf',
      notes: 'Focused newspaper crop preserving the January 5, 1883 masthead alongside two consecutive Smith’s Falls items: (1) pupils presenting gold cuff buttons and a printed farewell address (over the name Alice Gould) to retiring veteran teacher Mr. S. Moag after twenty-two years in his post (his spoken thanks are summarized, not quoted verbatim); and (2) the sudden death on Tuesday, Dec. 26, 1882 of his daughter Mrs. Wm. Gilroy (Mary Moag).',
      transcript: [
        '### THE ALMONTE GAZETTE — SMITH’S FALLS NEWS (FRIDAY, JANUARY 5, 1883, PAGE 3)',
        'Address and Presentation: Pupils presented gold cuff buttons and small tokens of affection to retiring veteran teacher Mr. S. Moag at the close of the Public School year',
        'Printed Pupils’ Address: Signed "in behalf of the school, ALICE GOULD" thanking him for unceasing efforts to benefit the students',
        'Reported Response & Tenure: Mr. Moag, taken by surprise and much moved, thanked his pupils; retires after twenty-two years in the position just vacated',
        'Adjacent Obituary (Obit.): Sudden death Tuesday morning, Dec. 26, 1882 of Mrs. Wm. Gilroy (daughter Mary Moag), largely attended Thursday funeral',
        'Scope Caveat: Reporter summarizes Moag’s thanks without verbatim transcript; neither wife Margaret nor Irish origin is named.'
      ].join('\n')
    },
    stuartMoagCondolence1883: {
      file: 'sources/stuart-moag-1883-almonte-gazette-condolence.jpg',
      thumb: 'sources/thumbs/stuart-moag-1883-almonte-gazette-condolence.jpg',
      title: 'The Almonte Gazette (Jan. 26, 1883, p. 3) — St. Francis Lodge No. 24 Condolence Address to Secretary Moag on Only Daughter’s Death',
      year: 1883,
      type: 'newspaper',
      citation: 'The Almonte Gazette (Almonte, Ont.), Friday, January 26, 1883, archive p. 3, "Smith’s Falls News" — "Address of Condolence" (Mississippi Valley Textile Museum / Gazette Archive).',
      sourceUrl: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1883/1883-01-26-03.pdf',
      notes: 'Focused crop from the January 26, 1883 Smith’s Falls column documenting St. Francis Lodge No. 24’s January 19, 1883 address of condolence to its veteran Secretary Mr. Moag following the sudden death of "his only daughter, Mrs. Wm. Gilroy." The correspondent summarizes Moag’s warm reply and notes the text was unavailable to the uninitiated.',
      transcript: [
        '### THE ALMONTE GAZETTE — SMITH’S FALLS NEWS (FRIDAY, JANUARY 26, 1883, PAGE 3)',
        'Lodge & Meeting Date: St. Francis Lodge No. 24, A. F. and A. M. · Meeting on Jan. 19, 1883 at Smith’s Falls',
        'Condolence Presented: Brethren presented their Secretary, Mr. Moag, an address of condolence on the sudden death of "his only daughter, Mrs. Wm. Gilroy"',
        'Reported Reply: Mr. Moag made a suitable reply thanking the brethren warmly; reporter regrets not obtaining copies of the private address and reply',
        'Scope Caveat: Contemporary newspaper report with no verbatim Moag words and no mention of mother Margaret Smith.'
      ].join('\n')
    },
    stuartMoagObit1897: {
      file: 'sources/stuart-moag-1897-almonte-gazette-obit.jpg',
      thumb: 'sources/thumbs/stuart-moag-1897-almonte-gazette-obit.jpg',
      title: 'The Almonte Gazette (Apr. 9, 1897, p. 3) — Obituary of Stewart Moag, 74, Naming Sons Andrew (Detroit), James & John',
      year: 1897,
      type: 'newspaper',
      citation: 'The Almonte Gazette (Almonte, Ont.), 30th Year, No. 28, Friday, April 9, 1897, archive p. 3, "District News Nuggets," col. 1 (Mississippi Valley Textile Museum / Gazette Archive).',
      sourceUrl: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1897/1897-04-09-03.pdf',
      notes: 'Landmark obituary explicitly bridging Smith’s Falls schoolmaster Stewart Moag (d. Thursday, Apr. 1, 1897, age 74) directly to surviving sons "Andrew, of Detroit, and James and John, of Smith’s Falls." Reports arrival at Smith’s Falls from Ireland in 1858, teaching 1859–82, superannuation, subsequent service as school board secretary-treasurer, and Sunday afternoon funeral attended in a body by Masonic brethren and the Board of Education (compare the reported 1858 arrival with 1861 census birthplaces, and compare charter/37-year lodge claims with Grand Lodge records; OCR misread surname as "Hoag").',
      transcript: [
        '### THE ALMONTE GAZETTE — DISTRICT NEWS NUGGETS (FRIDAY, APRIL 9, 1897, PAGE 3)',
        'Deceased & Death Day: Mr. Stewart Moag, aged 74, old and worthy citizen of Smith’s Falls · Died Thursday last (Apr. 1, 1897)',
        'Migration & Teaching Career: Came to Smith’s Falls from Ireland in 1858; taught in the schools from 1859 till superannuated in 1882',
        'Civic & Masonic Roles: Secretary-treasurer of the school board since 1882; reported charter member & 37-year secretary of S. F. Masonic lodge',
        'Funeral & Surviving Sons: Sunday afternoon funeral attended in a body by Masonic brethren and Board of Education; leaves three sons — Andrew of Detroit, James and John of Smith’s Falls',
        'Scope Caveat: Newspaper report (image clearly reads Stewart Moag despite OCR "Hoag"); names no Irish county, wife, or author; test charter/arrival claims against primary records.'
      ].join('\n')
    },
    stuartMoagAlmanac1897: {
      file: 'sources/stuart-moag-1897-canadian-almanac-st-francis.pdf',
      title: 'The Canadian Almanac for 1897 (p. 190) — Final Annual Listing of St. Francis Lodge No. 24 (W.M. W. Hyndman, Sec. Stewart Moag)',
      year: 1897,
      type: 'vital',
      citation: 'The Canadian Almanac and Miscellaneous Directory for the Year 1897 (Toronto: Copp, Clark Co.), printed p. 190, Masonic / Subordinate Lodges, Row 24 (CIHM 34959, PDF p. 199, Archive.org).',
      sourceUrl: 'https://archive.org/download/cihm_34959/cihm_34959.pdf#page=199',
      notes: 'Lossless single-page Canadian Almanac extract capturing the final annual directory listing of Stewart Moag as Secretary of St. Francis Lodge No. 24, Smith’s Falls (under W.M. W. Hyndman), capping the 1860–97 Canadian Almanac sequence in the year of his April 1, 1897 death. Annual directories reflect prior lodge returns and do not establish service after his death.',
      transcript: [
        '### THE CANADIAN ALMANAC FOR 1897 — MASONIC / SUBORDINATE LODGES (PAGE 190)',
        'Subordinate Lodge Row 24: No. 24 · *St. Francis · Smith’s Falls · Friday on or before full moon',
        'Officers Printed: Worshipful Master W. Hyndman · Secretary Stewart Moag',
        'Installation Footnote: Asterisk marks lodges installing officers on Festival of St. John the Evangelist',
        'Scope Caveat: Annual directory listing prepared before his April 1, 1897 death; establishes neither post-April service nor Irish lodge affiliation.'
      ].join('\n')
    },
    andrewMoagPaisley1876: {
      file: 'sources/andrew-moag-1876-bruce-paisley-directory.pdf',
      title: 'Directory for the County of Bruce, Ontario (May 1876, Paisley p. 166) — "Moag, Andrew, cabinetmaker"',
      year: 1876,
      type: 'vital',
      citation: 'J. H. Brownell, Compiler, Directory for the County of Bruce, Ontario, Canada, 1876 (Kincardine: Crabbe & Brownell, Reporter Office, preface May 1876), Title, Preface & Paisley pp. 163–166 (Archive.org, PDF p. 186).',
      sourceUrl: 'https://archive.org/download/directoryforcoun00brow/directoryforcoun00brow.pdf#page=186',
      notes: 'Lossless 6-page directory extract providing a contemporary residential and occupational bridge during Andrew Moag’s Paisley, Bruce County years — directly between son Benjamin’s June 1875 Paisley birth (#901674) and daughter Mary’s June 1877 Paisley registration (#002518). Page 163 notes Paisley (pop. ~1,200) had three cabinet factories without identifying Andrew’s employer, street, kin, or autograph.',
      transcript: [
        '### DIRECTORY FOR THE COUNTY OF BRUCE, ONTARIO (MAY 1876 — PAISLEY, PAGE 166)',
        'Publication & Date: J. H. Brownell, Compiler · Crabbe & Brownell, Kincardine · Preface dated May 1876',
        'Village Context (p. 163): Paisley, Elderslie Twp. (~1,200 inhabitants; incorporates 1873; notes three cabinet factories)',
        'Paisley Resident Entry (p. 166): "Moag, Andrew, cabinetmaker" (between Thos Mitchell, agent, and Alex Murdoch, woollen manufacturer)',
        'Scope Caveat: Strong village and trade match to 1875–77 Paisley births; supplies no employer, street address, household names, or autograph.'
      ].join('\n')
    },
    profJosephMoagNavy1955: {
      file: 'sources/prof-joseph-stewart-moag-1955-naval-reserve.jpg',
      thumb: 'sources/thumbs/prof-joseph-stewart-moag-1955-naval-reserve.jpg',
      title: 'U.S. Naval Reserve Officer Register (July 1, 1955, p. 515) — LTJG Joseph S. Moag (File 575017)',
      year: 1955,
      type: 'military',
      citation: 'Register of Commissioned and Warrant Officers of the United States Naval Reserve, July 1, 1955 (NAVPERS 15009, Washington: GPO), printed p. 515, left column (Archive.org, page 515.jpg).',
      sourceUrl: 'https://archive.org/download/registerofcommis1955unit/page/515.jpg',
      notes: 'Federal personnel register recording File 575017 Joseph S. Moag as LTJG (date of rank Jan. 20, 1955), designator 1107 (line officer on active duty in Training and Administration of Reserves [TAR], incl. rotated billets), birth year 29, pay entry base date May 21, 1953 (service for pay purposes — not necessarily commission date), register 065435. Strong candidate linking the Apr. 15, 1954 Daily Calumet Ensign notice to the professor, though full middle name, address, unit, parents, and exact birth date are omitted and birth year 1929 conflicts with the 1930 census infant-age reading (2/12).',
      transcript: [
        '### REGISTER OF COMMISSIONED AND WARRANT OFFICERS, U.S. NAVAL RESERVE (JULY 1, 1955, PAGE 515)',
        'Officer Entry (left col.): File 575017 · MOAG JOSEPH S · Present Rank LTJG · Register No. 065435',
        'Designator & Date of Rank: Designator 1107 (active-duty TAR line officer) · Date of Rank Jan. 20, 1955',
        'Birth Year & Pay Entry Base Date: Year of Birth 29 [1929] · Pay Entry Base Date May 21, 1953',
        'Scope Caveat: Probable identification with Prof. Joseph S. Moag; omits middle name, address, parents, unit, and exact birthday (1929 conflicts with 1930 census 2/12).'
      ].join('\n')
    },
    profJosephMoagNavy1959: {
      file: 'sources/prof-joseph-stewart-moag-1959-naval-reserve.jpg',
      thumb: 'sources/thumbs/prof-joseph-stewart-moag-1959-naval-reserve.jpg',
      title: 'U.S. Naval Reserve Officer Register (July 1, 1959, p. 397) — LT Joseph S. Moag (File 575017)',
      year: 1959,
      type: 'military',
      citation: 'Register of Commissioned and Warrant Officers of the United States Naval Reserve, July 1, 1959 (NAVPERS 15009, Washington: GPO), printed p. 397, right column (Archive.org, page 397.jpg).',
      sourceUrl: 'https://archive.org/download/registerofcommis1959unit/page/397.jpg',
      notes: 'Federal personnel register tracking the same officer (File 575017, Joseph S. Moag) after promotion to LT (date of rank July 1, 1957), designator 1105 (Naval Reserve line officer outside active-duty TAR — does not alone establish inactive status), birth year 29, pay entry base date May 21, 1953, register 034007. Explicitly distinguishes nearby Joseph Samuel Moak (File 565507). Derives from the same Bureau of Naval Personnel series as 1955 (two observations of one officer, not independent birth proof).',
      transcript: [
        '### REGISTER OF COMMISSIONED AND WARRANT OFFICERS, U.S. NAVAL RESERVE (JULY 1, 1959, PAGE 397)',
        'Officer Entry (right col.): File 575017 · MOAG JOSEPH S · Present Rank LT · Register No. 034007',
        'Designator & Date of Rank: Designator 1105 (Naval Reserve line officer outside TAR) · Date of Rank July 1, 1957',
        'Birth Year & Pay Entry Base Date: Year of Birth 29 [1929] · Pay Entry Base Date May 21, 1953',
        'Distinct Namesake Below: File 565507 · MOAK JOSEPH SAMUEL (different officer)',
        'Scope Caveat: Same officer as 1955 Register; 1105 alone does not prove inactive status, and 1929 birth year still conflicts with 1930 census 2/12.'
      ].join('\n')
    },
    andrewMoagCensus1900: {
      file: 'sources/andrew-moag-1900-detroit-census.jpg',
      thumb: 'sources/thumbs/andrew-moag-1900-detroit-census.jpg',
      title: 'Andrew & R. I. Moag (137 National Ave.) — 1900 U.S. Census (Detroit, MI)',
      year: 1900,
      type: 'census',
      citation: '1900 U.S. Federal Census, Detroit, Ward 8, Wayne County, Michigan, NARA T623 Roll 750 (n146), S.D. 116, E.D. 84, Sheet 11A (stamped 331), June 8, 1900 (Enumerator Chas. R. Becker; Lines 28–33).',
      sourceUrl: 'https://archive.org/download/12thcensusofpopu750unit/page/n146.jpg',
      notes: 'Enumerator’s household record at 137 National Ave. (rented house) showing Irish cabinetmaker Andrew Moag (b. Mar. 1850 vs. Mar. 4, 1851 on 1916 death cert; immig. 1886, 14 yrs, Pa [first papers — NOT yet naturalized]) and Canadian-born wife R. I. (Aug. 1852, both parents Wales, 8 children born / 7 living; 30 yrs married exceeds completed years since Aug. 22, 1871 Hamilton marriage) with daughters Kate (June 1878), Mary (May 1879 — matches delayed declaration notarized by Edwin; keep June 22, 1877 Mary separate), Margaret (July 1881), and Isabelle (July 1883).',
      transcript: [
        '### 1900 U.S. CENSUS — DETROIT WARD 8, WAYNE COUNTY, MICHIGAN',
        'Address & Dwelling: 137 National Ave. (Dwelling 209, Family 219; Rented House)',
        'Enumeration: S.D. 116, E.D. 84, Sheet 11A (stamped 331), June 8, 1900 (Enumerator Chas. R. Becker; Lines 28–33)',
        '### HOUSEHOLD MEMBERS (LINES 28–33)',
        '- Moag, Andrew (Head): White, Male, b. Mar. 1850 (age 50; compare Mar. 4, 1851 on 1916 death cert), Married 30 yrs; b. Ireland (Parents: Ireland); Immig. 1886 (14 yrs), Citizenship Pa [first papers]; Cabinetmaker',
        '- Moag, R. I. (Wife): White, Female, b. Aug. 1852 (age 47), Married 30 yrs (8 children born, 7 living); b. Canada (Father: Wales, Mother: Wales); Immig. 1886 (13 yrs)',
        '- Moag, Kate (Daughter): White, Female, b. June 1878 (age 22), Single; b. Canada (Father: Ireland, Mother: Canada); Immig. 1886 (13 yrs); Saleslady',
        '- Moag, Mary (Daughter): White, Female, b. May 1879 (age 21), Single; b. Canada (Father: Ireland, Mother: Canada); Immig. 1886 (13 yrs); Saleslady',
        '- Moag, Margaret (Daughter): White, Female, b. July 1881 (age 18), Single; b. Canada (Father: Ireland, Mother: Canada); Immig. 1886 (13 yrs); attended school 10 mos.',
        '- Moag, Isabelle (Daughter): White, Female, b. July 1883 (age 16), Single; b. Canada (Father: Ireland, Mother: Canada); Immig. 1886 (13 yrs); attended school 10 mos.',
        'Scope Caveat: Thirty years married exceeds completed years since Aug. 22, 1871 marriage; Pa citizenship warrants revisiting whether Stewart’s naturalization derived before age 21; keep June 22, 1877 Mary separate from May 1879 Mary.'
      ].join('\n')
    },
    andrewMoagCensus1910: {
      file: 'sources/andrew-moag-1910-detroit-census.pdf',
      title: 'Andrew, Isabella & Margaret Moag (Lysander Ave.) — 1910 U.S. Census (Detroit, MI)',
      year: 1910,
      type: 'census',
      citation: '1910 U.S. Federal Census, City of Detroit, Ward 8, Wayne County, Michigan, NARA T624 Roll 683 (PDF p. 727), S.D. 1, E.D. 118, Sheet 3A (stamped 61), April 16, 1910 (Dwelling 65, Family 75, Lines 35–37).',
      sourceUrl: 'https://archive.org/download/13thcensus1910po683unit/13thcensus1910po683unit.pdf#page=727',
      notes: 'Resolves Andrew and Isabella Moag’s 1910 Detroit household (ED 118 Sheet 3A, Lysander Ave., rented house R/H; house number uncertain 295 or 285). Confirms Irish-born Andrew (59, Na [vs. Pa in June 1900 — narrow naturalization search toward 1900–10 without settling date], "Sewing Machine" legible with uncertain job title), Canadian-born Isabella (57, Can. Welsh, both parents Wales Welsh, 8 children born / 7 living; reported 39 yrs married exceeds 38 completed yrs since Aug. 22, 1871), and daughter Margaret S. (27 [vs. 28 from July 15, 1881 birth], Nurse). Arrival years are overwritten; no citizenship date, employer, or handwriting attribution established.',
      transcript: [
        '### 1910 U.S. CENSUS — DETROIT WARD 8, WAYNE COUNTY, MICHIGAN (ED 118)',
        'Enumeration: S.D. 1, E.D. 118, Sheet 3A (stamped 61), April 16, 1910 (NARA T624 Roll 683, PDF p. 727; Lines 35–37)',
        'Address & Tenure: Lysander Ave., house no. 295 [possibly 285], Dwelling 65, Family 75; Rented House (R, H)',
        'Head (Line 35): Moag, Andrew — Male, White, age 59, M1 39 yrs; b. Ire. English (Parents: Ire. English); Arrival overwritten; Citizenship Na; English; [uncertain job title] Sewing Machine, W, No, 0 wks',
        'Wife (Line 36): Moag, Isabella — Female, White, age 57, M1 39 yrs (8 children born, 7 living); b. Can. Welsh (Parents: Wales Welsh / Wales Welsh); Arrival overwritten; English; None',
        'Daughter (Line 37): Moag, Margaret S. — Female, White, age 27, Single; b. Can. English (Father: Ire. English, Mother: Can. Welsh); Arrival overwritten; English; Nurse, W, No, 6 wks',
        'Conflicts & Caveats: Reported 39 yrs married exceeds 38 completed yrs since Aug. 22, 1871; Margaret age 27 vs. 28 from July 15, 1881 birth; Na (vs. 1900 Pa) narrows naturalization search without giving a date; house 295 vs. 285 unresolved across 1921 table & Sanborn maps.'
      ].join('\n')
    },
    isobelleMoagCensus1930: {
      file: 'sources/isobelle-jones-moag-1930-detroit-census.jpg',
      thumb: 'sources/thumbs/isobelle-jones-moag-1930-detroit-census.jpg',
      title: 'Isabelle Moag with Benjamin & Margaret (Terry Ave.) — 1930 U.S. Census (Detroit, MI)',
      year: 1930,
      type: 'census',
      citation: '1930 U.S. Federal Census, Detroit, Ward 22, Block 2203, Wayne County, Michigan, NARA T626 Roll 1067 (n813), S.D. 18, E.D. 82-839, Sheet 9A (stamped 125), April 7, 1930 (Enumerator Anna Simmons; Lines 7–11).',
      sourceUrl: 'https://archive.org/download/michigancensus00reel1067/page/n813.jpg',
      notes: 'Enumerator’s household record on Terry Avenue (house no. 1339[?], last digit obscured — compare 13398 Terry in Aug. 25 death cert & Aug. 27 notice) four months before Isobelle’s death and three frames before grandson John A. Moag on Sheet 10B (n816). Widowed mother Isabelle (74, 1st marriage 18, Canada-English, parents Wales B.I., 1880, Na) resides with son Benjamin J. (49, Wd, salesman), daughter Margaret (37, Dept. of Health nurse), granddaughter Gertrude I. (23, public school teacher), and grandson Stewart G. (21, City Gas Co. clerk). Ages (49/37/74 vs. 54/48/77), Michigan birthplaces for Margaret/Gertrude/Stewart (vs. Owen Sound/Arnprior), and 1880 arrival (vs. 1886 in 1900) all conflict with earlier primary records.',
      transcript: [
        '### 1930 U.S. CENSUS — DETROIT WARD 22, BLOCK 2203, MICHIGAN',
        'Enumeration: S.D. 18, E.D. 82-839, Sheet 9A (stamped 125), April 7, 1930 (Enumerator Anna Simmons; Lines 7–11)',
        'Address & Home: Terry Avenue, house no. 1339[?] (last digit obscured; compare 13398 Terry in Aug. 1930 death records), Dwelling 3, Family 3; Owned $9,500, Radio (R)',
        'Head & Family (Lines 7–10): Benjamin J. (49, Wd, Canada-English, Father N. Ireland, Immig. 1880 Na, Salesman); sister Margaret (37, S, Michigan, Nurse, Dept. of Health); daughter Gertrude I. (23, S, Michigan, Teacher, Public School); son Stewart G. (21, S, Michigan, Clerk, City Gas Co.)',
        'Mother (Line 11): Moag, Isabelle — Female, White, age 74, Widowed (1st marriage age 18); b. Canada-English (Father: Wales B.I., Mother: Wales B.I.); Immig. 1880, Citizenship Na',
        'Conflicts & Context: Ages 49/37/74 understate 54/48/77 from earlier records; Michigan birthplaces conflict with Owen Sound (Margaret) and Arnprior (Gertrude); 1880 conflicts with 1886 in 1900; grandson John A. Moag appears three frames later on Sheet 10B (n816).'
      ].join('\n')
    },
    matthewWeberDirectory1866: {
      file: 'sources/matthew-weber-1866-chicago-directory.pdf',
      title: '1866 Chicago City Directory — Mathias S. Webber, Carpenter, 42 E. Pearson',
      year: 1866,
      type: 'vital',
      citation: '1866 Chicago City Directory (Newberry Library, W section PDF 8, left page col. 1 under WEB; printed page number illegible).',
      sourceUrl: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDHXC1',
      notes: 'Published directory listing placing carpenter Mathias S. Webber at 42 E. Pearson one full edition earlier than the 1867 Edwards Chicago Directory (p. 801). No personal authorship or family names appear; the 1855–56 ship-carpenter listing remains an unconfirmed candidate.',
      transcript: [
        '### 1866 CHICAGO CITY DIRECTORY — W SECTION (NEWBERRY PDF 8)',
        'Page Location: Left page, column 1 under WEB (printed page number illegible)',
        'Verbatim Entry: Webber Mathias S. carpenter, r. 42 E. Pearson',
        'Scope Caveat: Published directory listing matching 1867 Edwards (42 E. Pearson) one edition earlier; supplies no personal authorship, household names, or confirmation of the 1855 ship-carpenter candidate.'
      ].join('\n')
    },
    maryBiesDirectory1923: {
      file: 'sources/mary-sturzel-bies-1923-chicago-directory.pdf',
      title: '1923 Chicago City Directory (p. 935) — Mary Bies (wid. Peter), 2916 Burling',
      year: 1923,
      type: 'vital',
      citation: '1923 Chicago City Directory (Newberry Library, Ba–Bl section PDF 38, printed p. 935, col. 4).',
      sourceUrl: 'https://collections.newberry.org/asset-management/2KXJ8Z8MI38L4',
      notes: 'Published directory entry explicitly naming deceased spouse Peter ("Bies Mary (wid Peter) r2916 Burling") at the exact Burling Street address of the 1920 Weber household, 1923 plumber Jos. G. Weber (p. 2721), and Mary’s March 28, 1929 Tribune death notice. Supplies no maiden name, death date, or explicit kinship to Ida on the line.',
      transcript: [
        '### 1923 CHICAGO CITY DIRECTORY — BA–BL SECTION (PAGE 935)',
        'Page Location: Printed page 935, column 4 under BIES (Newberry PDF 38)',
        'Verbatim Entry: Bies Mary (wid Peter) r2916 Burling',
        'Scope Caveat: Published directory listing naming deceased spouse Peter at 2916 Burling (compare 1920 Weber census, 1923 Jos. G. Weber p. 2721, and Mar. 1929 death notice); supplies no maiden name, death date, or explicit link to Ida.'
      ].join('\n')
    },
    benjaminJonesSchedule3_1871: {
      file: 'sources/benjamin-jones-1871-hamilton-schedule3-property.jpg',
      thumb: 'sources/thumbs/benjamin-jones-1871-hamilton-schedule3-property.jpg',
      title: 'Benjamin Jones (Hamilton Carpenter, Ref. 21/1) — 1871 Census Schedule 3 (Real Estate & Vehicles)',
      year: 1871,
      type: 'census',
      citation: '1871 Census of Canada, Ontario, District No. 24 Hamilton, Sub-District D (Division 2, St. Lawrence Ward), Schedule 3, p. 4, line 16 (ref. Schedule 1 p. 21 line 1; LAC Reel C-9927, frame 4396295_00549).',
      sourceUrl: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396295_00549.jpg',
      notes: 'Linked by Schedule 1 page/line reference 21/1 directly to Hamilton carpenter Benjamin Jones (Family 76, St. Lawrence Ward Div. 2): dashes fill the real estate and vehicle columns (no owned stable, dwelling, or carriages recorded; counts on lines 15 and 18 belong to other households). Contrasts sharply with liveryman John Temple’s Catharine St. return (25 carriages/sleighs) while leaving Benjamin’s link to the 1852–63 Welsh liveryman unresolved.',
      transcript: [
        '### 1871 CENSUS OF CANADA — SCHEDULE 3 (HAMILTON, ONTARIO)',
        'District & Sub-District: District No. 24 Hamilton, Sub-District D (Division 2, St. Lawrence Ward)',
        'Page & Line Reference: Upper Sheet, Page 4, Line 16 — Schedule 1 Ref. 21/1 (Benjamin Jones, Family 76)',
        'Real Estate & Vehicles: Dashes across owned land, building lots, dwellings, shops, barns/stables, carriages/sleighs, and wagons',
        'Scope Caveat: Links strictly to the 1871 carpenter (21/1); figures on lines 15 and 18 belong to other households; identity with the 1852–63 Welsh liveryman remains unresolved.'
      ].join('\n')
    },
    benjaminJonesSchedule4_1871: {
      file: 'sources/benjamin-jones-1871-hamilton-schedule4-tenant.jpg',
      thumb: 'sources/thumbs/benjamin-jones-1871-hamilton-schedule4-tenant.jpg',
      title: 'Benjamin Jones (Hamilton Carpenter, Ref. 21/1) — 1871 Census Schedule 4 (Tenant Entry)',
      year: 1871,
      type: 'census',
      citation: '1871 Census of Canada, Ontario, District No. 24 Hamilton, Sub-District D (Division 2, St. Lawrence Ward), Schedule 4, p. 4, line 16 (ref. Schedule 1 p. 21 line 1; LAC Reel C-9927, frame 4396295_00559).',
      sourceUrl: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396295_00559.jpg',
      notes: 'Linked by Schedule 1 reference 21/1 to Hamilton carpenter Benjamin Jones (Family 76, St. Lawrence Ward Div. 2): column 5 records "T" (Tenant per the 1871 Census Enumerator Manual p. 28) with no lot number, street address, or agricultural figures. Documents tenancy only for the 1871 candidate without resolving continuity from the earlier Welsh liveryman.',
      transcript: [
        '### 1871 CENSUS OF CANADA — SCHEDULE 4 (HAMILTON, ONTARIO)',
        'District & Sub-District: District No. 24 Hamilton, Sub-District D (Division 2, St. Lawrence Ward)',
        'Page & Line Reference: Upper Sheet, Page 4, Line 16 — Schedule 1 Ref. 21/1 (Benjamin Jones, Family 76)',
        'Tenure Entry (Col. 5): T (Tenant, per 1871 Census Enumerator Manual p. 28); no lot number, acreage, or crop figures entered',
        'Scope Caveat: Documents tenancy only for the 1871 carpenter (21/1) without street address, parcel, or proof of identity with the earlier Welsh liveryman.'
      ].join('\n')
    },
    stuartMoagInstallation1874: {
      file: 'sources/stuart-moag-1874-almonte-gazette-installation.jpg',
      thumb: 'sources/thumbs/stuart-moag-1874-almonte-gazette-installation.jpg',
      title: 'The Almonte Gazette (Jan. 9, 1874) — Stewart Moag Installed Secretary of St. Francis No. 24',
      year: 1874,
      type: 'newspaper',
      citation: 'The Almonte Gazette (Almonte, Ontario), Jan. 9, 1874, archive leaf 02, col. 4 ("District News — Masonic"; MVTM).',
      sourceUrl: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1874/1874-01-09-02.pdf',
      notes: 'Contemporary newspaper notice explicitly naming Stewart Moag installed Dec. 27, 1873 as Secretary of St. Francis Lodge No. 24, Smith’s Falls alongside Master D. A. Ferguson and Chaplain Rev. G. W. White (regular communications Friday on or before the full moon). Contains no personal statement or autograph.',
      transcript: [
        '### THE ALMONTE GAZETTE • JANUARY 9, 1874 (LEAF 02, COL. 4)',
        'Section & Lodge: District News — Masonic: St. Francis Lodge, No. 24, A. F. & A. M., Smith’s Falls',
        'Installation Date: Installed December 27, 1873',
        'Officers Reported: D. A. Ferguson (W. M.), Rev. G. W. White (Chaplain), Stewart Moag (Secretary), and fellow officers',
        'Meeting Schedule: Regular communications Friday evening on or before the full moon',
        'Scope Caveat: Contemporary newspaper installation list naming Stewart Moag in full; contains no personal statement or autograph.'
      ].join('\n')
    },
    stuartMoagAlmanac1885: {
      file: 'sources/stuart-moag-1885-canadian-almanac-st-francis.pdf',
      title: 'The Canadian Almanac for 1885 (p. 128) — St. Francis Lodge No. 24, Sec. S. Moag',
      year: 1885,
      type: 'vital',
      citation: 'The Canadian Almanac and Repository of Useful Knowledge for the Year 1885 (Toronto: Copp, Clark & Co.), Masonic, Subordinate Lodges, p. 128, Row 24 (CIHM 29840, PDF p. 132).',
      sourceUrl: 'https://archive.org/download/cihm_29840/cihm_29840.pdf#page=132',
      notes: 'Contemporary annual Masonic lodge roster listing *St. Francis No. 24, Smith’s Falls (meeting Friday on or before full moon) with W. Br. D. A. Ferguson as Worshipful Master and Br. S. Moag as Secretary, bridging the 1879 and 1897 Almanac scans. Annual almanacs may carry over prior returns and supply no autograph or fresh appointment proof.',
      transcript: [
        '### THE CANADIAN ALMANAC FOR 1885 — MASONIC, SUBORDINATE LODGES (PAGE 128)',
        'Lodge Row (No. 24): *St. Francis · Where Held: Smith’s Falls · Night of Meeting: Friday on or before f. moon',
        'Worshipful Master & Secretary: W. Br. D. A. Ferguson · Br. S. Moag',
        'Installation Footnote: Asterisk (*) denotes installation of officers on the Festival of St. John the Evangelist',
        'Scope Caveat: Annual directory listing (may carry over prior returns; supplies no autograph or fresh appointment proof).'
      ].join('\n')
    },
    stuartMoagMath1874: {
      file: 'sources/stuart-moag-1874-journal-education-math.jpg',
      thumb: 'sources/thumbs/stuart-moag-1874-journal-education-math.jpg',
      title: 'Journal of Education, Ontario (Dec. 1874, p. 185) — S. Moag, Smith’s Falls Math Solution Credit',
      year: 1874,
      type: 'vital',
      citation: 'Journal of Education for the Province of Ontario, Vol. XXVII, No. 12 (Toronto, Dec. 1874), VI. Mathematical Department, p. 185 (answering "Clericus" problem from Sept. 1874, p. 139; Archive.org journaleducatio05educgoog, PDF p. 193).',
      sourceUrl: 'https://archive.org/download/journaleducatio05educgoog/journaleducatio05educgoog.pdf#page=193',
      notes: 'Editorial acknowledgment crediting "S. Moag, Smith’s Falls" among correspondents submitting "Correct and elegant solutions" to Clericus’s 60-foot broken-pole mensuration problem (26 ft 8 in. from the stump). The printed calculation is not attributed to any single respondent, and initials "S. Moag" alone cannot distinguish father Stewart Sr. from younger namesake son Stuart.',
      transcript: [
        '### JOURNAL OF EDUCATION, PROVINCE OF ONTARIO • VOL. XXVII, NO. 12 (DEC. 1874, P. 185)',
        'Department & Problem: VI. Mathematical Department — Solution of question proposed by "Clericus" (Sept. 1874, p. 139: where to break a 60-ft pole so its top lands 20 ft from the stump)',
        'Printed Calculation: (60² − 20²) ÷ 2 × 60 = 26 feet 8 inches from stump (33 ft 4 in. from top); x² + 20² = (60 − x)², x = 26⅔; Euclid Book III, Prop. 35',
        'Credited Correspondent: "Correct and elegant solutions received from the following correspondents: ... D. J. Doran, Cathcart; S. Moag, Smith’s Falls; S. R. Brown, London..."',
        'Editorial Contact Note: Sept. 1874 p. 139 directs replies to Mr. A. Doyle, Ottawa; Dec. 1874 p. 185 prints Mr. P. Doyle, Ottawa',
        'Scope Caveat: Editorial acknowledgment only; printed calculation is unattributed to a single correspondent, and initials "S. Moag" alone cannot separate Stewart Sr. from younger namesake son Stuart.'
      ].join('\n')
    },
    stuartMoagSchoolJournal1880: {
      file: 'sources/stuart-moag-1880-canada-school-journal.jpg',
      thumb: 'sources/thumbs/stuart-moag-1880-canada-school-journal.jpg',
      title: 'The Canada School Journal (1880, p. 147) — Lanark Teachers’ Committee of Management, Mr. Moag',
      year: 1880,
      type: 'vital',
      citation: 'The Canada School Journal, Vol. V (Toronto, 1880), County of Lanark Teachers’ Association Semi-Annual Meeting (Almonte, May 21–22, 1880), p. 147 (Archive.org canada-school-journal-vol.-5-1880, n188).',
      sourceUrl: 'https://archive.org/download/canada-school-journal-vol.-5-1880/page/n188.jpg',
      notes: 'Professional journal report of the May 21–22, 1880 County of Lanark Teachers’ Association meeting at Almonte (over 90 teachers attending) naming "Mr. Moag" among five members elected to the Committee of Management. Compare The Almonte Gazette (May 28, 1880, leaf 03), which prints S. Moag of Smith’s Falls Public School on a longer executive committee slate. No evidence that Moag wrote this report.',
      transcript: [
        '### THE CANADA SCHOOL JOURNAL • VOL. V (1880, PAGE 147)',
        'Association & Session: County of Lanark Teachers’ Association — Semi-Annual Meeting at Almonte, Friday & Saturday, May 21–22, 1880 (more than ninety teachers present)',
        'Elected Officers: H. L. Slack, M.A., I.P.S. (President); P. C. McGregor, M.A. (Vice-President); H. Beer (Secretary-Treasurer)',
        'Committee of Management: Miss Todd, Mr. Raine, Mr. Moag, Mr. Hannah, and Mr. J. P. Anderson (Auditors: Mr. Michel and Mr. McCarter)',
        'Press Comparison: Compare The Almonte Gazette (May 28, 1880, leaf 03), listing S. Moag of Smith’s Falls Public School on a longer executive committee slate including McCarter',
        'Scope Caveat: Professional journal meeting report naming Mr. Moag on the management committee; no evidence of Moag authorship.'
      ].join('\n')
    },
    stuartMoagRetirementNotice1882: {
      file: 'sources/stuart-moag-1882-almonte-gazette-retirement.jpg',
      thumb: 'sources/thumbs/stuart-moag-1882-almonte-gazette-retirement.jpg',
      title: 'The Almonte Gazette (Nov. 17, 1882) — School Changes: Mr. Moag Retires on Pension After 24 Years',
      year: 1882,
      type: 'newspaper',
      citation: 'The Almonte Gazette (Almonte, Ontario), Nov. 17, 1882, archive leaf 02, Smith’s Falls News ("School Changes"; MVTM).',
      sourceUrl: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1882/1882-11-17-02.pdf',
      notes: 'Contemporary Smith’s Falls correspondent report announcing Mr. Moag’s retirement from active public-school teaching on a pension after twenty-four years and the board’s engagement of Mr. Wm. Black of Lyn. Compare same issue leaf 03 ("a quarter of a century"), Jan. 5, 1883 ("twenty-two years"), and Feb. 2, 1883 (Mr. Edgar of Stouffville arriving Jan. 24 to fill Moag’s vacancy); verify exact dates against Archives of Ontario superannuation file RG 2-114-1-989 and school board minutes.',
      transcript: [
        '### THE ALMONTE GAZETTE • NOVEMBER 17, 1882 (LEAF 02, SMITH’S FALLS NEWS)',
        'Column & Heading: Smith’s Falls News (From our own Correspondent) — School Changes',
        'Retirement Announcement: "Mr. Moag retires this year from active service as a teacher, having spent twenty-four years as a director of youthful thought in our public school."',
        'Appreciation & Pension: "Mr. Moag’s services have been fully appreciated, both by the Board and the parents, as may be inferred from his long engagement, and he now retires on his well earned pension."',
        'Reported Successor: School Board engaged Mr. Wm. Black of Lyn on Tuesday evening to take Mr. Moag’s room (compare Feb. 2, 1883 Gazette reporting Mr. Edgar of Stouffville arriving Jan. 24)',
        'Service-Length Note: Same issue Local Chips (leaf 03) prints "a quarter of a century" and Jan. 5, 1883 prints "twenty-two years"; test against AO superannuation file RG 2-114-1-989.'
      ].join('\n')
    },
    stuartMoagAuditor1887: {
      file: 'sources/stuart-moag-1887-almonte-gazette-auditor.jpg',
      thumb: 'sources/thumbs/stuart-moag-1887-almonte-gazette-auditor.jpg',
      title: 'The Almonte Gazette (Feb. 11, 1887, leaf 08) — Stewart Moag Appointed Town Auditor by Mayor of Smith’s Falls',
      year: 1887,
      type: 'newspaper',
      citation: 'The Almonte Gazette (Almonte, Ontario), February 11, 1887, archive leaf 08, col. 2, "Smith’s Falls News — Council Meeting" (Mississippi Valley Textile Museum / Gazette Archive).',
      sourceUrl: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1887/1887-02-11-08.pdf',
      notes: 'Contemporary Smith’s Falls municipal council report printing full name "Stewart Moag" as the Mayor’s replacement appointee for town auditor alongside Council appointee W. T. Briggs after the previously named auditors declined to act — immediately following the Finance Committee’s report of a $1,872.45 treasurer’s deficit, $67.10 unpaid accounts, and $36,800 debenture debt. Directly illuminates the April 8, 1887 joint $20 audit expense item for W. T. Briggs and S. Moag; unsigned press account with no autograph.',
      transcript: [
        '### THE ALMONTE GAZETTE • FEBRUARY 11, 1887 (LEAF 08, SMITH’S FALLS NEWS)',
        'Column & Meeting: Smith’s Falls News (From our own Correspondent) — Council Meeting (regular meeting held Monday evening last, likely Feb. 7, all members present)',
        'Town Deficit Reported: Finance Committee reported from the Treasurer’s statement a deficit from last year of $1,872.45, besides $67.10 in unpaid accounts, with no funds to pay liabilities; debenture debt $36,800; special meeting called next Monday evening',
        'Auditors Appointed: "The Auditors appointed at last meeting having declined to act, W. T. Briggs was appointed by the council and Stewart Moag by the Mayor."',
        'Other Officers Passed: Assessor John Craine ($100), Treasurer R. W. Bartlett ($100), Collector George McDonald ($100), Clerk W. M. Keith ($150), Engineers W. Barker ($75) & Geo. Vandusen ($50), pound-keepers Jas. T. Jarvis & William Martin, High School Trustee Rev. A. C. Nesbitt',
        'Scope Caveat: Contemporary newspaper report without signature; deficit figure comes from the Treasurer’s statement prior to the Briggs/Moag audit; seek original 1887 municipal audit report bearing both auditors’ names.'
      ].join('\n')
    },
    josephWeberDirectors1906: {
      file: 'sources/joseph-weber-1906-directors-weber-hofmann.pdf',
      title: 'Directory of Directors in the City of Chicago (May 1, 1906, pp. 208 & 481) — Jos. B. Weber & Fred F. Hofmann, Weber-Hofmann Co.',
      year: 1906,
      type: 'vital',
      citation: 'The Audit Company of New York, Directory of Directors in the City of Chicago, Sixth Annual Edition (May 1, 1906), title, edition leaf, p. 208 (Fred F. Hofmann) & p. 481 (Jos. B. Weber) (Archive.org directoryofdirec00audi, PDF pp. 7, 9, 218, 491).',
      sourceUrl: 'https://archive.org/download/directoryofdirec00audi/directoryofdirec00audi.pdf#page=491',
      notes: 'Contemporary Chicago corporate officer directory independently confirming Jos. B. Weber as President and Director of The Weber-Hofmann Co. at 1410 North Clark Street (p. 481) alongside Secretary, Treasurer, and Director Fred F. Hofmann at the same address (p. 208) — matching 1906 Lakeside Directory pp. 2405–2406 and clearly separating adjacent Joseph M. Weber (538 South Humboldt Ave., Perfection Broom-corn Harvester Co.). Supplies no personal signature or proof of who submitted the directory text.',
      transcript: [
        '### DIRECTORY OF DIRECTORS IN THE CITY OF CHICAGO — SIXTH ANNUAL EDITION (MAY 1, 1906)',
        'Publisher: The Audit Company of New York, New York Life Building, Chicago (1906; edition dated May 1, 1906)',
        'Page 481 Entry: WEBER, JOS. B., 1410 North Clark Street. — Weber-Hofmann Co., The, President and Director.',
        'Adjacent Exclusion (p. 481): WEBER, JOSEPH M., 538 South Humboldt Avenue — Perfection Broom-corn Harvester Co., Treasurer and Director (distinct individual)',
        'Page 208 Companion Entry: HOFMANN, FRED F., 1410 North Clark Street. — Weber-Hofmann Co., The, Secretary, Treasurer and Director.',
        'Corroboration & Caveat: Matches 1906 Lakeside Annual Directory pp. 2405–2406 (giving plumbing trade & 849 Burling residence); no autograph or submission record.'
      ].join('\n')
    },
    josephWeberAuto1917: {
      file: 'sources/joseph-weber-1917-il-auto-license-oakland.jpg',
      thumb: 'sources/thumbs/joseph-weber-1917-il-auto-license-oakland.jpg',
      title: 'Illinois Secretary of State Automobile Licenses (Jan.–Feb. 1917, p. 384) — Joseph B. Weber, 2916 Burling St., Oakland',
      year: 1917,
      type: 'vital',
      citation: 'Louis L. Emmerson, Secretary of State of Illinois, List of Automobile Licenses, Vol. II (Jan. 1 – Feb. 28, 1917), p. 384, Col. 2, License No. 86268 (Illinois State Archives, RS 103.264, Object 336140).',
      sourceUrl: 'https://oa-isla.libnova.com/view/336140/list-of-automobile-licenses-january-1-1917-to-february-28-1917',
      notes: 'Official Illinois Secretary of State printed motor-vehicle registration naming Joseph B. Weber at 2916 Burling St. (bare street address designates Chicago, Illinois per the opening page rule) with an Oakland automobile — complementing his Jan. 1913 (No. 7103) and Apr. 1916 (No. 144455) registrations at 2916 Burling St. and differing from the Buick reported in the Aug. 15, 1913 Plumbers’ Trade Journal trip note. Supplies no model, sale history, or occupation.',
      transcript: [
        '### ILLINOIS SECRETARY OF STATE — LIST OF AUTOMOBILE LICENSES (JAN. 1 – FEB. 28, 1917, VOL. II, P. 384)',
        'License Number: 86268 (Column 2)',
        'Registered Owner & Address: Joseph B. Weber, 2916 Burling st. (opening volume rule: street-only address is Chicago, Illinois)',
        'Vehicle Make: Oakland',
        'Related Wheel Books: Also registered at 2916 Burling st., Chicago under No. 7103 (Jan. 1913, p. 90) and No. 144455 (Apr. 1916, p. 202; neither lists make)',
        'Scope Caveat: Official state owner list only; differs from the Buick make in the Aug. 15, 1913 trip note and gives no model, sale history, or occupation.'
      ].join('\n')
    },
    josephWeberDomestic1917: {
      file: 'sources/joseph-weber-1917-domestic-engineering.pdf',
      title: 'Domestic Engineering (Feb. 10, 1917, p. 210) — Joseph Weber, 4834 Broadway, Willow & Linden Plumbing Contract',
      year: 1917,
      type: 'newspaper',
      citation: 'Domestic Engineering, Vol. LXXVIII, No. 6 (Feb. 10, 1917), "Among the Plumbing and Heating Contractors — Illinois: Chicago and Vicinity," p. 210, Col. 2 (Archive.org sim_plumbing-heating-piping_1917-02-10_78_6, PDF p. 22).',
      sourceUrl: 'https://archive.org/download/sim_plumbing-heating-piping_1917-02-10_78_6/sim_plumbing-heating-piping_1917-02-10_78_6.pdf#page=22',
      notes: 'Contemporary trade-journal report linking Joseph Weber at his verified 4834 Broadway plumbing shop (compare Feb. 13, 1915 Domestic Engineering p. 220) to the plumbing contract on a proposed $10,000 residence and garage at the northwest corner of Willow and Linden Avenues. The $10,000 figure describes the proposed building cost (not contract price), and the portrait on the left depicts R. H. Patch & W. J. Hilliard (NOT Weber).',
      transcript: [
        '### DOMESTIC ENGINEERING • VOL. LXXVIII, NO. 6 (FEBRUARY 10, 1917, PAGE 210)',
        'Section: Among the Plumbing and Heating Contractors — Illinois (Chicago and Vicinity, Right Column)',
        'Contractor & Shop Address: Joseph Weber, of 4834 Broadway (verified shop address from 1914–15 directories & trade reports)',
        'Reported Contract: Plumbing installation in a residence and garage to be erected at the northwest corner of Willow and Linden Avenues',
        'Reported Project Cost: $10,000 (proposed building cost; no plumbing contract price, owner, municipality, or signature stated)',
        'Illustration Caveat: Left-column photograph depicts R. H. Patch of Glen Ellyn and W. J. Hilliard of Elmhurst (NOT Weber).'
      ].join('\n')
    },
    josephWeberCicero1920: {
      file: 'sources/joseph-weber-1920-domestic-engineering-cicero.jpg',
      thumb: 'sources/thumbs/joseph-weber-1920-domestic-engineering-cicero.jpg',
      title: 'Domestic Engineering (Feb. 7, 1920, p. 301) — Jos. B. Weber, 4834 Broadway, Cicero Tailor Shop Plumbing',
      year: 1920,
      type: 'newspaper',
      citation: 'Domestic Engineering, Vol. 90, No. 6 (Whole No. 1417, Feb. 7, 1920), "Among the Plumbing and Heating Contractors — Illinois: Chicago and Vicinity," p. 301, Col. 1 (Archive.org sim_plumbing-heating-piping_1920-02-07_90_6, PDF p. 31).',
      sourceUrl: 'https://archive.org/download/sim_plumbing-heating-piping_1920-02-07_90_6/sim_plumbing-heating-piping_1920-02-07_90_6.pdf#page=31',
      notes: 'First of four 1920 Domestic Engineering commercial plumbing contract announcements naming Jos. B. / J. B. Weber at his verified 4834 Broadway shop (preceding Feb. 14 Mutual Tailoring Co., June 5 Clyne Ave., and Aug. 14 S. Clark loft reports). Prospective trade notice only: the $80,000 figure describes the proposed whole building (not Weber’s plumbing fee), proves neither completion nor signature, and must be compared against the differing June 5 "John R. Bones / 2640–2666 Clyne Avenue" report. The lower-right photograph depicts the Cedar Rapids delegation at the Iowa Master Plumbers’ convention in Fort Dodge (NOT Weber).',
      transcript: [
        '### DOMESTIC ENGINEERING • VOL. 90, NO. 6 (FEBRUARY 7, 1920, PAGE 301)',
        'Section: Among the Plumbing and Heating Contractors — Illinois (Chicago and Vicinity, Left Column, 5th Item)',
        'Verbatim Notice: "Geo. A. Henrich, 5650 Broadway, will install the heating, and Jos. B. Weber, 4834 Broadway, the plumbing in the $80,000 tailor shop to be erected for John R. Bowes at 2300 South Fifty-sixth Avenue, Cicero."',
        'Project Scope Caveat: Prospective trade report; $80,000 is the stated building cost (no plumbing fee, signed contract, or completion verified); compare differing June 5, 1920 report naming "John R. Bones" at 2640–2666 Clyne Avenue.',
        'Illustration Caveat: Lower-right group photograph depicts the Cedar Rapids delegation at the Iowa Master Plumbers’ Association convention, Fort Dodge (NOT Weber).'
      ].join('\n')
    },
    josephWeberHalsted1923: {
      file: 'sources/joseph-weber-1923-domestic-engineering-halsted.pdf',
      title: 'Domestic Engineering (Nov. 3, 1923, p. 238) — Joseph B. Weber Moves Shop from 2958 N. Clark to New 2911 N. Halsted Building',
      year: 1923,
      type: 'newspaper',
      citation: 'Domestic Engineering: The Plumbing and Heating Weekly, Vol. 105, No. 5 (Whole No. 1612, Nov. 3, 1923), "With Dealers and Contractors — News and Views: Business Changes," p. 238, Col. 2 (Archive.org sim_plumbing-heating-piping_1923-11-03_105_5, PDF pp. 1 & 30).',
      sourceUrl: 'https://archive.org/download/sim_plumbing-heating-piping_1923-11-03_105_5/sim_plumbing-heating-piping_1923-11-03_105_5.pdf#page=30',
      notes: 'Unsigned contemporary trade report directly linking Joseph B. Weber’s 1923 shop at 2958 N. Clark St. (Polk p. 2721) to his long-running shop at 2911 N. Halsted St. (1934–43 telephone directories), describing the Halsted premises as his own newly completed building. Exact move date and building ownership deed remain unverified (target UIC building permit reel d3xs5jt3t & North books 25/29). The bottom group photograph depicts the Heating and Piping Employers’ Association outing at Schiller’s Park and is unrelated.',
      transcript: [
        '### DOMESTIC ENGINEERING • VOL. 105, NO. 5 (NOVEMBER 3, 1923, PAGE 238)',
        'Section: With Dealers and Contractors — News and Views (Business Changes, Right Column, below J. Byron)',
        'Verbatim Notice: "Joseph B. Weber has moved his plumbing and heating business from 2958 North Clark street, Chicago, to his own new building, which has just been completed at 2911 North Halsted street in this city."',
        'Shop Continuity: Bridges his 1923 Polk Directory listing at 2958 N. Clark (p. 2721) directly to his 1934–43 telephone directory shop at 2911 N. Halsted (home 2916 Burling)',
        'Ownership & Date Caveat: Unsigned trade notice; building ownership deed and exact moving date remain unverified (check UIC permit reel d3xs5jt3t & North books 25/29)',
        'Illustration Caveat: Bottom group photograph depicts the Heating and Piping Employers’ Association outing at Schiller’s Park near Kolze, Illinois (separate item, NOT Weber)'
      ].join('\n')
    },
    matthewWeberPorchFall1892: {
      file: 'sources/matthew-weber-1892-tribune-porch-fall.jpg',
      thumb: 'sources/thumbs/matthew-weber-1892-tribune-porch-fall.jpg',
      title: 'The Chicago Sunday Tribune (Aug. 7, 1892, p. 7) — Mathew Weber Injured in 15-Foot Rear-Porch Fall',
      year: 1892,
      type: 'newspaper',
      citation: 'The Chicago Tribune (Sunday Edition), Vol. LI, No. 220 (Aug. 7, 1892), p. 7, Col. 5, 2nd item (Archive.org per_chicago-daily-tribune_the-chicago-sunday-tribu_1892-08-07_51_220, PDF p. 7).',
      sourceUrl: 'https://archive.org/download/per_chicago-daily-tribune_the-chicago-sunday-tribu_1892-08-07_51_220/per_chicago-daily-tribune_the-chicago-sunday-tribu_1892-08-07_51_220.pdf#page=7',
      notes: 'Contemporary newspaper injury report published on the exact day of Matthew Weber’s death (Aug. 7, 1892), matching his home address at 50 Hill Street from the Aug. 9 Chicago Inter Ocean death notice (compare 48 Hill St. in the 1892 Lakeside Directory). The visiting street number visually favors 373 Franklin Street (OCR reads 378; check both). Critically, this Tribune paragraph reports only his Saturday, Aug. 6 fall and internal injury — it does NOT state he died or confirm the fall as cause of death pending the Cook County death certificate or coroner’s inquest (NEIU series 7/0044/01).',
      transcript: [
        '### THE CHICAGO SUNDAY TRIBUNE • AUGUST 7, 1892 (PAGE 7, COLUMN 5)',
        'Verbatim Report: "Mathew Weber, while visiting at No. 373 [OCR 378] Franklin street yesterday, fell off the rear porch to the ground. The distance was fifteen feet and Weber was hurt internally. He was taken to his home at No. 50 Hill street."',
        'Date of Fall: Saturday, August 6, 1892 ("yesterday" in the Sunday, Aug. 7 issue)',
        'Home Address Match: No. 50 Hill Street (matches Aug. 9, 1892 Chicago Inter Ocean death notice reporting Mathias Weber died Aug. 7 at 2 p.m.)',
        'Cause-of-Death Caveat: This report does not state he died or establish the fall as cause of death; inspect the Aug. 7, 1892 Cook County death return and NEIU Coroner’s Inquest series 7/0044/01.'
      ].join('\n')
    },
    edwinMoagSborow1953: {
      file: 'sources/edwin-stewart-moag-1953-sborow-337-mich-214.pdf',
      title: 'Supreme Court of Michigan — Sborow v. Workmen’s Circle Educational Centre, 337 Mich. 214 (June 22, 1953)',
      year: 1953,
      type: 'vital',
      citation: 'Sborow v. Workmen’s Circle Educational Centre, 337 Mich. 214–218 (Docket No. 67, Calendar No. 43,828; submitted May 20, 1953; decided June 22, 1953; official Michigan Reports via Harvard Caselaw Access Project).',
      sourceUrl: 'https://static.case.law/mich/337/case-pdfs/0214-01.pdf#page=2',
      notes: 'Official Michigan Supreme Court reported decision naming "Bernstein & Bernstein (Edwin S. Moag, of counsel), for plaintiffs" on p. 215 (printed S. despite OCR "8") in consolidated premises-liability appeals by Helen and Samuel Sborow from Wayne County Circuit Court (Judge James E. Chenot; directed verdict for defendant affirmed). Opinion is Justice Sharpe’s; trial examination quoted on pp. 216–217 is not personally attributed to Moag, and no brief or signature appears here.',
      transcript: [
        '### SUPREME COURT OF MICHIGAN • 337 MICH. 214–218 (JUNE 22, 1953)',
        'Case Caption: Sborow v. Workmen’s Circle Educational Centre (Appeal from Wayne; Chenot, James E., J.)',
        'Docket & Dates: Docket No. 67, Calendar No. 43,828 · Submitted May 20, 1953 · Decided June 22, 1953',
        'Counsel Line (p. 215): "Bernstein & Bernstein (Edwin S. Moag, of counsel), for plaintiffs." (middle initial printed S., correcting OCR "8")',
        'Opposing Counsel (p. 215): Alexander, Cholette, Buchanan, Perkins & Conklin (Richard A. Harvey, of counsel), for defendant',
        'Disposition & Caveat: Directed verdict and judgment for defendant affirmed by Justice Sharpe (unanimous); trial examination excerpts on pp. 216–217 are not individually credited to Moag, and no signed brief is included.'
      ].join('\n')
    },
    edwinMoagYearbook1927: {
      file: 'sources/edwin-stewart-moag-1927-tower-freshman-law.jpg',
      thumb: 'sources/thumbs/edwin-stewart-moag-1927-tower-freshman-law.jpg',
      title: 'University of Detroit — The Tower (1927 Jubilee Yearbook, p. 156: Freshman Day Law Group Photo, Edwin S. Moag)',
      year: 1927,
      type: 'photo',
      citation: 'University of Detroit, The Tower (1877–1927 Jubilee Edition, 1927), Freshman Day Law, printed p. 156 (University of Detroit Mercy Libraries Digital Collections, tyb_1927_0160.JPG).',
      sourceUrl: 'https://libraries.udmercy.edu/digital_collections/tower_tyb/1927_tyb/tyb_1927_0160.JPG',
      notes: 'Earlier freshman-year institutional photograph complementing Edwin’s 1929 senior LL.B. portrait (p. 61). The upper Freshman Day Law group shows four rows of 7, 7, 8, and 9 students, though the caption erroneously prints "Third Row" twice before the final group of nine names ("... H. R. Hughes, Edwin S. Moag, Rodolphe E. Roulier ..."). Matching row counts makes the central front-row figure (5th of 9) probable, preserving the duplicate-heading caveat. Companion p. 200 separately names Edwin Moag in Sigma Kappa Phi Alpha Chapter among members absent from the p. 201 portrait.',
      transcript: [
        '### UNIVERSITY OF DETROIT • THE TOWER (1927 JUBILEE EDITION, PAGE 156)',
        'Section & Photograph: Freshman Day Law — upper four-row class group photograph (rows of 7, 7, 8, and 9 students)',
        'Named Entry: Edwin S. Moag — listed fifth of nine names in the final caption group, between H. R. Hughes and Rodolphe E. Roulier',
        'Printed Row Headings: Top Row (7), Second Row (7), Third Row (8), and duplicate printed heading "Third Row" (9)',
        'Figure Count & Caveat: Matching the 7/7/8/9 row counts makes the central front-row figure probable; preserve the duplicate printed "Third Row" caption warning',
        'Companion Page (p. 200): Sigma Kappa Phi (Alpha Chapter) lists Edwin Moag between Clarence Masterson and Sidney Moss among members whose portraits are absent from p. 201 (no initiation date stated)',
        'Related Yearbook: Precedes Edwin Stewart Moag’s senior LL.B. portrait in the 1929 Tower (p. 61).'
      ].join('\n')
    },
    peterBiesCensus1870: {
      file: 'sources/peter-bies-1870-chicago-ward17-census.jpg',
      thumb: 'sources/thumbs/peter-bies-1870-chicago-ward17-census.jpg',
      title: '1870 U.S. Federal Census — Chicago Ward 17 (June 1, 1870, p. 5 line 40: Peter Bies, 34, Expressman, Prussia)',
      year: 1870,
      type: 'census',
      citation: '1870 U.S. Federal Census, Cook County, Illinois, City of Chicago, Ward 17 (June 1, 1870), NARA M593 Roll 209, stamped p. 180, handwritten p. 5 line 40 (continued p. 6 lines 1–2; Archive.org populationschedu0209unit.pdf#page=361).',
      sourceUrl: 'https://archive.org/download/populationschedu0209unit/populationschedu0209unit.pdf#page=361',
      notes: 'Earliest located federal census record for expressman Peter Bies (age 34, born Prussia, $1,600 real estate and $230 personal estate verified to the exact dollar by the sheet column totals of $11,000 and $2,030; U.S. male citizen tick in col. 19), starting Family 47 with a blank dwelling box below Family 46 in Dwelling 25. Continued on p. 6 lines 1–2 with Marie (24, keeping house, Württemberg) and Georg (1, Illinois; Ida absent before her reported Dec. 1870 birth). Relationships and street addresses are unstated in 1870; nearby barber John Fritz (p. 5) and drayman John McDonald (p. 4) match Edwards’ 1871 Ogden Place / Grand Haven neighbors.',
      transcript: [
        '### 1870 U.S. FEDERAL CENSUS • CHICAGO WARD 17, COOK COUNTY, ILLINOIS (JUNE 1, 1870)',
        'Microfilm & Page: NARA M593 Roll 209, stamped p. 180, handwritten p. 5, line 40 (Schedule 1 — Inhabitants in 17th Ward, Chicago)',
        'Line 40 (Dw. 25, Fam. 47): Bies Peter — 34, M, W, Expressman; birthplace Prussia; father & mother of foreign birth',
        'Property & Citizenship: Real Estate $1,600; Personal Estate $230 (verified by exact p. 5 totals $11,000 & $2,030); U.S. male citizen 21+ tick (col. 19)',
        'Continuation (p. 6, lines 1–2): Bies Marie (24, F, W, Keeping house, Württemberg) and Georg (1, M, W, Illinois; Ida absent before reported Dec. 1870 birth)',
        'Shared Dwelling 25 (Fam. 46): Preceding unnormalized German-surname household (Johann 50 store laborer, $1,100 real, Württemberg; Barbara 48 Prussia; Pauline 19, Louisa 13, Anna 11, Magdalena 3)',
        'Nearby Neighbors: Barber John Fritz (p. 5) and drayman John McDonald (p. 4) parallel Edwards’ 1871 directory neighbors at 6 Ogden Pl. & 45 Grand Haven; separate Michael Bies (40, flour & feed dealer, Prussia) appears at Dw. 27 Fam. 51 (p. 6)',
        'Scope Caveat: 1870 federal schedule prints no street addresses or kinship column; both parent links to Ida remain provisional.'
      ].join('\n')
    }
  };

  function doc(key) {
    return Object.assign({}, DOC_CATALOG[key]);
  }

  FD.addPeople([
    // =========================================================================
    // GENERATION 1 — Beth Moag & Siblings (Children of John Sr. & Joan Moag)
    // (Living relatives: public newspaper clippings allowed; private scans blocked)
    // =========================================================================
    {
      id: 'beth-moag',
      name: 'Elizabeth "Beth" Moag',
      maidenName: 'Moag',
      nicknames: ['Beth', 'M. Elizabeth Lang', 'Beth Lang'],
      dates: 'b. Dec. 16, 1955',
      birthYear: 1955,
      birthPlace: 'Chicago, Illinois',
      branch: 'moag',
      generation: 1,
      status: 'verified',
      tagline: 'Maryvale Prep ’73 alumna & registered nurse; mother of Brooke, Cara, Meaghy, Michael Jr. & Samuel',
      summary:
        'Second of the six children of John A. Moag Sr. and Joan C. Swanson Moag, born in Chicago before the family relocated to Baltimore in 1963. Educated at Maryvale Preparatory School (Class of 1973), she built a career as a nurse and raised her family in the Baltimore area. Contemporary Baltimore Sun records confirm her formal name M. Elizabeth Lang (1980 Roland Park/Homeland real-estate transaction), a congratulatory 1979 Maryland Senate resolution (SR 475) to Michael and Beth Lang, and her appearance as bridesmaid Mrs. Michael Lang at brother John Jr.’s September 1979 wedding.',
      tidbits: [
        {
          title: 'Maryvale Prep ’73 Healthcare Alumna',
          text: 'Listed in Maryvale Preparatory School’s official alumnae healthcare directory as "Beth Moag ’73, Nurse" and honored among Maryvale’s 2020 healthcare alumnae.',
          confidence: 'verified'
        },
        {
          title: '1979–80 Baltimore Sun Records: Senate Resolution SR 475 & Baltimore Property Purchase',
          text: 'On April 6, 1979, The Baltimore Sun recorded passage of Maryland Senate Resolution SR 475 congratulating "Michael and Beth Lang." She served as a bridesmaid ("Mrs. Michael Lang") at brother John A. Moag Jr.’s Sept. 1979 Loyola College Chapel wedding, and Feb. 17, 1980 Sun realty transfers record her formal name ("M. Elizabeth Lang") in a Roland Park/Homeland residential property transaction with Michael A. Lang.',
          confidence: 'verified'
        },
        {
          title: 'Exact Chronological Match Across All Six Moag Siblings',
          text: 'Her sister-in-law Elizabeth "Liz" Macsherry Moag ’79 notes having "three sisters-in-law who are Maryvale graduates" — matching Peggy McManus Moag ’72 (John Jr.’s wife), Beth Moag ’73, and Jennifer Moag Black ’75. Together with Loyola Blakefield brothers John Jr. (’72), Tony (’78), Gavin (~1962), and Brendan (’91), the six siblings appear in exact birth order in grandmother Josephine Swanson’s 1988 notice and both 2011 parent obituaries.',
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
        'Family chart gives Chicago, IL, 12/16/1955 — aligns cleanly with Maryvale Prep Class of 1973 (age 17½ at June 1973 graduation) and the family’s Chicago/Hazel Crest residency prior to the 1963 move to Baltimore. Contemporary Baltimore Sun records list her as "Beth Lang" (Apr. 1979 SR 475; Sept. 1988 Swanson notice), "Mrs. Michael Lang" (Sept. 1979), and "M. Elizabeth Lang" (Feb. 1980 realty transfers). Disambiguation (identity unresolved): seven 1974–1977 issues of The Drew Acorn (Drew University, Madison, NJ) print the name "Beth Moag" without hometown, middle name, or high school — Nov. 1, 1974 (p. 3) & Apr. 4, 1975 (p. 3) Inquiring Reporter features by Bob Zwengler (no photo attributed), May 6, 1975 (p. 2) staff box, Sept. 24, 1976 (p. 1) Election Results by Gery Monaco (George Alexakis 35 / Beth Moag 13, both reported winners from Hoyt-Brown; Sept. 27 receipt stamp), Nov. 1 & Nov. 19, 1976 (joint letter, committee list, staff box), and Feb. 4, 1977 (p. 2) collective list. No independent link to the Maryvale Prep ’73 alumna is established, and no campus writings, photos, or opinions are attributed to her.',
      nextLookups: [
        "Compare Drew University’s 1977 commencement program or Oak Leaves yearbook against an independently published high school (Maryvale Prep ’73) or middle name before attributing any 1974–1977 Drew Acorn entries to Baltimore’s Elizabeth 'Beth' Moag."
      ],
      documents: [
        doc('bethMoagSenateRes1979'),
        doc('bethMoagWeddingParty1979'),
        doc('josephinePlattnerObit1988')
      ],
      sources: [
        { label: 'The Baltimore Sun — Maryland Senate Resolution SR 475 (Apr. 6, 1979, p. D5)', url: 'https://www.newspapers.com/image/372938665/' },
        { label: 'The Baltimore Sun — Moag–McManus Wedding (Sept. 30, 1979, p. E10)', url: 'https://www.newspapers.com/image/377555895/' },
        { label: 'The Baltimore Sun — Baltimore Realty Transfers (Feb. 17, 1980, p. F6)', url: 'https://www.newspapers.com/image/377517989/' },
        { label: 'The Baltimore Sun — Josephine A. Swanson Death Notice (Sept. 23, 1988, p. C13)', url: 'https://www.newspapers.com/image/378183895/' },
        { label: 'Maryvale Preparatory School Alumnae Directory (Beth Moag ’73, Nurse)', url: 'https://www.maryvale.com/' },
        { label: 'The Baltimore Sun — Joan C. Moag & John A. Moag Sr. Obituaries (2011)', url: 'https://www.newspapers.com/image/252776537/' },
        { label: 'Unresolved-Identity Lead: The Drew Acorn (Nov. 1, 1974, p. 3 — Inquiring Reporter, Archive.org)', url: 'https://archive.org/download/drew-acorn-1974-11-01/Users/haileylewis/Desktop/AcornArchive/1974/19741101-reduce.pdf#page=2' },
        { label: 'Unresolved-Identity Lead: The Drew Acorn (Apr. 4, 1975, p. 3 — Inquiring Reporter, Archive.org)', url: 'https://archive.org/download/drew-acorn-1975-04-04/Users/haileylewis/Desktop/AcornArchive/1975/19750404-reduce.pdf#page=2' },
        { label: 'Unresolved-Identity Lead: The Drew Acorn (May 6, 1975, p. 2 — Staff List, Archive.org)', url: 'https://archive.org/download/drew-acorn-1975-05-06/Users/haileylewis/Desktop/AcornArchive/1975/19750506-reduce.pdf#page=2' },
        { label: 'Unresolved-Identity Lead: The Drew Acorn (Sept. 24, 1976, p. 1 — Election Results, Archive.org)', url: 'https://archive.org/download/drew-acorn-1976-09-24/Users/haileylewis/Desktop/AcornArchive/1976/19760924-reduce.pdf#page=1' },
        { label: 'Unresolved-Identity Lead: The Drew Acorn (Feb. 4, 1977, p. 2 — Collective List, Archive.org)', url: 'https://archive.org/download/drew-acorn-1977-02-04/Users/haileylewis/Desktop/AcornArchive/1977/19770204-reduce.pdf#page=2' }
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
          text: 'In March 1962, the Harvey Tribune noted second-grader John Moag at St. Anne’s School (Hazel Crest, IL) sold a parish contest ticket won by his grandmother Marie Moag. After moving to Baltimore in 1963 (living near Memorial Stadium, spending 4½ years in Pittsburgh, and returning to North Baltimore/Pinehurst), he parked Colts fans’ cars near Memorial Stadium, performed as Loyola High School’s costumed "Loyola Don" mascot (Class of ’72), and served as Student Body President at Washington College (’77; later Board Vice Chair & 2016 Honorary LL.D.).',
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
          title: 'MSA Annual Reports (1995–98), U.S. Senate Judiciary Testimony & Olympic Bid',
          text: 'Across the Maryland Stadium Authority’s 1995–98 Annual Reports (jointly signed in print with Executive Director Bruce H. Hoffman; reproduced letters do not establish individual authorship), he chronicled the Browns relocation, Memorial Stadium renovations, and the Sept. 6, 1998 opening of the Camden Yards NFL stadium (named 1996 Sportsman of the Year by the Sports Boosters of Maryland), stepping down as chairman in Jan. 1999 with formal farewell thanks in the 1999 MSA report (succeeded by John Brown III). On Nov. 29, 1995 (Congressional Record Daily Digest, pp. D1395–D1396), he testified before the Senate Judiciary Antitrust Subcommittee on franchise relocation alongside NFL Commissioner Paul Tagliabue; on June 15, 1999 (S. Hrg. 106-484, pp. 25–30, chaired by Sen. Arlen Specter), testifying as former MSA chair and Legg Mason Sports Industry Group managing director, he opposed S. 952 ("paraphrasing Tip O’Neill that, like politics, all sports is local"), detailed Baltimore’s lottery/admissions-tax stadium model, and accurately predicted Houston would secure an NFL expansion team ahead of Los Angeles. Salisbury State University also announced him to lecture Apr. 21, 1999 on "Is There an Olympics in Maryland’s Future?" (announcement only; delivery unverified here).',
          confidence: 'verified'
        },
        {
          title: 'First $1B U.S. Franchise Sale, Olympic Bid & Dan Snyder Showdown',
          text: 'After launching Legg Mason’s Sports Investment Banking Group (1998) and spinning out Moag & Company (Dec. 2001), he advised Stephen Ross on acquiring the Miami Dolphins (first-ever $1B U.S. pro sports franchise sale), Mark Attanasio on buying the Milwaukee Brewers, the San Diego Padres sale, Atlanta Hawks & Thrashers, and the NBA’s $300M Charlotte Bobcats expansion fee. He chaired Baltimore’s 2012 Olympic Bid (merging it with Washington, D.C.’s bid) and drew national headlines in 2020–21 when Washington Football Team owner Dan Snyder subpoenaed him during the 40% minority-stake civil war — prompting Moag’s federal affidavit alleging "serious corporate irregularities" in the team’s 2019 books.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Public official records include MSA Annual Reports (1995–99), U.S. Senate Judiciary hearings (Nov. 29, 1995; June 15, 1999), Pasadena City Council/RBOC records (2002), and a Nov. 10, 2015 CBS Baltimore retrospective interview (recalling roughly a year of negotiations and announcement day with Art Modell & Al Lerner; no suffix or complete transcript). (1) Nov. 29, 1995 U.S. Senate Judiciary Antitrust Subcommittee printed hearing (S. Hrg. 104-552, Serial J-104-58, GPO 1996, pp. iii–iv, 23 & 37–52; bibliographic control GPO Monthly Catalog Jan. 1997 entry 97-2231, p. 65, iv, 133 p., OCLC 35684195): p. 23 identifies MSA Chairman John A. Moag Jr. on a panel with Cleveland Mayor Michael R. White and Houston Mayor Bob Lanier (Pete Rozelle’s Oct. 29, 1986 letter stands atop p. 37 before Moag’s oral summary pp. 37–38 and prepared statement pp. 38–40); during questioning (pp. 40–51), he states "I have participated in the drafting of this lease, Senator" (p. 45, supporting participation only), answers Sen. Feingold on Green Bay public ownership (p. 48), and in Sen. DeWine’s exchange (p. 50) distinguishes earlier overtures "going back as far as February" from "I never met Art Modell until September 17th" (compare Baltimore Magazine’s account placing a Georgetown errand on Sept. 17 and a meeting in Al Lerner’s office on Sept. 18); p. 38 refers to the Oct. 27 instrument as a lease (retain AG memorandum terminology pending execution copy; public testimony only, no autograph, verified recording, or independent verification of projections). (2) Official Maryland Stadium Authority annual report profiles & event records (1995–98; official agency publications, no personal bylines or verbatim speeches): 1995 report pp. 4–5 & 12–15 date his chair appointment to Feb. 17, 1995 and record the Nov. 6, 1995 press briefing with Glendening, Schmoke & Modell announcing the planned move; 1996 report p. 11 names him among July 23 Camden Yards groundbreaking participants (event photos unkeyed; compare portrait/roster leaf 11); 1997 report p. 12 documents an early April construction media tour with Bruce Hoffman, Art Modell & Ted Marchibroda (no exact day/transcript; compare Apr. 17, 1997 Washington Post collective paraphrase — do NOT assign opening quote to Moag); and 1998 report pp. 8, 19–20 record the Apr. 22 MBE contractors tribute (photo 2nd from left), Aug. 24 salute to 1,500 construction workers with the governor, Sept. 6 on-field football handoff from Rocket Man, and June 1998 move to Legg Mason Wood Walker. (3) Contemporary press quotations & signed op-ed: Dec. 14, 1997 Washington Post quotes MSA chair & Baltimore bid leader John A. Moag on a regional Olympic bid ("will include Baltimore, the District and a whole lot in between" — contemporary proposal view only, no article byline or scope proof); and The Washington Post "Close to Home" opinion essay "Rah, Rah, Ravens Stadium" (archive display Sept. 12, 1998; URL & John Naughton’s Oct. 10/11 reply give Sept. 13, 1998; credited in type to MSA Chairman John A. Moag Jr., no page image/autograph) presents six FACT sections defending lottery/ticket-tax financing and closes "But good news -- such as the news about the Ravens stadium -- deserves to be shared" (Naughton disputes cost accounting; neither figure independently audited). (4) Official Maryland Board of Public Works records: Nov. 15, 1995 transcript (pp. 13–14) notes Comptroller Louis Goldstein citing an Oct. 27 AG opinion requested by MSA Chair John A. Moag Jr. (absent in Washington; underlying letter unseen; May 1 & Dec. 18, 1996 BPW transcripts feature Bruce Hoffman speaking for MSA), while the companion Nov. 15 minutes (p. 4, Secretary’s Agenda item 1, approved with discussion) approve the Browns Memorandum of Agreement naming "BSC, LLP" (conflicting with "BSC, LLC" in the AG opinion & Apr. 1996 minutes; no signatories named; compare Jan. 1996 Baltimore Magazine p. 102 reconstruction calling the Oct. 27 BWI signing a lease — execution copy unseen); Apr. 10, 1996 transcript (pp. 8–9) & minutes (p. 4, item 1 part 3) record MSA General Counsel Alison L. Asti delivering a construction-contribution lease amendment under HB 1267 ("BSC, LLC") reported as signed by Art Modell and John Moag (signature date & execution pages unseen). (5) Pasadena / Rose Bowl public council & press records (2002–05; no Moag signature, verbatim transcript, executed contract, or proof of payment): Aug. 19, 2002 Rose Bowl Operating Company Agenda Report 7.C.1 (pp. 1–6, prepared by GM Darryl Dunn & submitted by RBOC President Patrick T. Green) links Chairman & CEO John A. Moag / Moag LLC to the 1995 MSA chair and proposes appointing them as special agents to assemble a seven-part stadium plan and pursue a long-term NFL tenant under conditional compensation terms; companion Aug. 19, 2002 City Council minutes (pp. 3–4, Contract No. 18,062) record John Moag speaking for Moag & Company and answering questions before a unanimous council vote (Councilmember Madison explicitly noting no contract had been finalized and the Mayor requesting final-contract clauses preserving Council discretion and City use of work product); Nov. 18, 2002 Council minutes (p. 19, signed by Mayor Bill Bogaard & City Clerk Jane L. Rodriguez) note the City Manager announcing a prospective undated Rotary Club update by Mr. Moag (distinct from GM Darryl Dunn’s Nov. 21 district update — verify delivery in a club bulletin); Sam Farmer’s Los Angeles Times reports quote Moag on Aug. 20, 2002 ("I would not be devoting my or my company’s resources to this if I didn’t view this as a highly viable project") and Apr. 23, 2003 ("It is the league that decides" — naming different prospective payers of the conditional fee vs. the 2002 staff report); Elizabeth Newman’s May 13, 2003 Daily Bruin report quotes him before the council vote ("Pasadena is in the final stages of preparing an offer for the NFL" and cautioning phased construction "could make the project extraordinarily lengthy and expensive" — plan under discussion); May 19, 2003 Council minutes (pp. 9–13, Bill Thompson presenting business plan) adopt amended Vision Statement & 15 NFL objectives, record Councilmember Holden thanking John Moag (p. 12), and name Moag among six Agency Negotiators in closed session with the NFL (p. 13, no reportable action; no proof he drafted objectives), followed by July 28, 2003 Council minutes (pp. 9–10) naming four Agency Negotiators (Kurtz, Dunn, Moag, Braun; no reportable action or attendance proof); Aug. 16, 2004 RBOC Agenda Report 7.C.(1) (pp. 1–3, signed by Darryl Dunn & RBOC Pres. Edward S. Garlock) reports the two-year Moag & Company agreement (RBOC recommended Aug. 14, 2002; Council approved Aug. 19, 2002) terminated by its express terms on Aug. 1, 2004 while retaining surviving city ownership of work, indemnity, and conditional post-termination NFL compensation terms (pp. 2–3 concern separate consulting appropriations); and June 6, 2005 Council minutes (adjourned June 7, pp. 13–14 — project-outcome lead, no Moag named) record a 5–1 vote (2 abstentions) to pursue a non-NFL Rose Bowl alternative while a motion to continue NFL talks died for lack of a second. (6) Unresolved-identity public byline leads (NOT attributed to living John A. Moag Jr.): The Evening Sun (Baltimore) printed an Apr. 12, 1972 letter to the editor (p. 24, signed in type "JOHN MOAG, JR., Baltimore") and an Apr. 19, 1972 third-party reply by Richard F. Oles (p. 28) — neither provides a middle initial, school, or employer; logged strictly as unresolved identity.',
      nextLookups: [
        'Search Maryland Stadium Authority media files, local television news logs, and governor’s audiovisual archives for first-generation recordings of the Nov. 6, 1995 announcement, early April 1997 site briefing, and Aug. 24, 1998 construction-workers tribute; check MSA meeting/travel diaries (Alison Asti / Bruce Hoffman) for Sept. 17–18, 1995 reconciliation, and Pasadena municipal records/Rotary bulletins for executed Contract No. 18,062 and any delivered 2002–03 Rotary Club update.'
      ],
      documents: [
        doc('johnMoagJrTeamQuest1995'),
        doc('johnMoagJrBrownsProfile1995'),
        doc('johnMoagJrReappointed1998'),
        doc('johnMoagJrLeggMason1998')
      ],
      sources: [
        { label: 'The Baltimore Sun — "Heating Up Team Quest" (Apr. 25, 1995, p. 1C)', url: 'https://www.newspapers.com/image/373622135/' },
        { label: 'The Baltimore Sun — "Mover Moag comes out of hiding, with a team" (Nov. 7, 1995, p. 6A)', url: 'https://www.newspapers.com/image/172286558/' },
        { label: 'Maryland Board of Public Works Minutes — Browns Memorandum Approval (Nov. 15, 1995, p. 4, Lead)', url: 'https://bpw.maryland.gov/MeetingDocsArchives/11-1995%20November%2015%20Minutes.pdf#page=4' },
        { label: 'Maryland Board of Public Works Transcript — AG Opinion Reference (Nov. 15, 1995, pp. 13–14, Lead)', url: 'https://bpw.maryland.gov/MeetingDocsArchives/11-1995%20November%2015%20Transcript.pdf#page=13' },
        { label: 'Congressional Record Daily Digest — Senate Judiciary Relocation Hearing Witness (Nov. 29, 1995, pp. D1395–D1396)', url: 'https://www.govinfo.gov/content/pkg/CREC-1995-11-29/pdf/CREC-1995-11-29-dailydigest.pdf#page=2' },
        { label: 'U.S. Senate Judiciary Antitrust Subcommittee — S. Hrg. 104-552 (Serial J-104-58, GPO 1996, pp. iii–iv, 23, 37–52 — Oral & Prepared Testimony of John A. Moag Jr., Nov. 29, 1995, Google Books)', url: 'https://books.google.com/books?id=qBruWy6DdQIC&pg=PA37' },
        { label: 'Bibliographic Control: GPO Monthly Catalog (Jan. 1997, p. 65, Entry 97-2231 — S. Hrg. 104-552, OCLC 35684195, GovInfo)', url: 'https://www.govinfo.gov/content/pkg/GOVPUB-GP3-5336eca3c2b85128ca624ba3276803e4/pdf/GOVPUB-GP3-5336eca3c2b85128ca624ba3276803e4.pdf#page=87' },
        { label: 'Maryland Board of Public Works Transcript — Alison Asti Delivers $24M Amendment (Apr. 10, 1996, pp. 8–9, Lead)', url: 'https://bpw.maryland.gov/MeetingDocsArchives/04-1996%20April%2010%20Transcript.pdf#page=8' },
        { label: 'Maryland Board of Public Works Minutes — $24M HB 1267 Amendment Approval (Apr. 10, 1996, p. 4, Lead)', url: 'https://bpw.maryland.gov/MeetingDocsArchives/04-1996%20April%2010%20Minutes.pdf#page=4' },
        { label: 'Maryland Stadium Authority — 1995 Annual Report (Transmittal Letter, p. 3)', url: 'https://mdstad.com/sites/default/files/2023-09/1995%20MSA%20Annual%20Report.pdf#page=2' },
        { label: 'Maryland Stadium Authority — 1995 Annual Report (Feb. 17 Appointment Profile & Nov. 6 Press Briefing, pp. 4–5, 12–15)', url: 'https://mdstad.com/sites/default/files/2023-09/1995%20MSA%20Annual%20Report.pdf#page=4' },
        { label: 'Maryland Stadium Authority — 1996 Annual Report (Letter & Honors, pp. 2–4)', url: 'https://mdstad.com/sites/default/files/2023-09/1996%20MSA%20Annual%20Report.pdf#page=2' },
        { label: 'Maryland Stadium Authority — 1996 Annual Report (July 23 Camden Yards Groundbreaking & Roster, p. 11 / Leaf 11)', url: 'https://mdstad.com/sites/default/files/2023-09/1996%20MSA%20Annual%20Report.pdf#page=6' },
        { label: 'Maryland Stadium Authority — 1997 Annual Report (Transmittal Letter, p. 4)', url: 'https://mdstad.com/sites/default/files/2023-09/1997%20MSA%20Annual%20Report.pdf#page=4' },
        { label: 'Maryland Stadium Authority — 1997 Annual Report (Early April Stadium Construction Media Briefing & Portrait, p. 12 / Leaf 12)', url: 'https://mdstad.com/sites/default/files/2023-09/1997%20MSA%20Annual%20Report.pdf#page=9' },
        { label: 'The Washington Post — "For Olympics, United Cities Might Be United States’ Best Chance" (Dec. 14, 1997, Regional Bid Quote)', url: 'https://www.washingtonpost.com/archive/local/1997/12/14/for-olympics-united-cities-might-be-united-states-best-chance/d4655ab4-7928-436d-893d-8c558721f660/' },
        { label: 'Maryland Stadium Authority — 1998 Annual Report (Transmittal Letter, p. 5)', url: 'https://mdstad.com/sites/default/files/2023-09/1998%20MSA%20Annual%20Report_0.pdf#page=3' },
        { label: 'The Washington Post — "Rah, Rah, Ravens Stadium" Opinion Essay Signed in Type by MSA Chair John A. Moag Jr. (Sept. 12/13, 1998)', url: 'https://www.washingtonpost.com/archive/opinions/1998/09/13/rah-rah-ravens-stadium/f81be640-59e2-4144-a0d6-4580429cbbc5/' },
        { label: 'Maryland Stadium Authority — 1998 Annual Report (Apr. 22 Contractors Event, Aug. 24 Workforce Tribute, Sept. 6 Opening & June Legg Mason Bio, pp. 8, 19–20)', url: 'https://mdstad.com/sites/default/files/2023-09/1998%20MSA%20Annual%20Report.pdf#page=5' },
        { label: 'Maryland Stadium Authority — 1999 Annual Report (Farewell to Former Chair John A. Moag, p. 4)', url: 'https://mdstad.com/sites/default/files/2023-09/1999%20MSA%20Annual%20Report.pdf#page=3' },
        { label: 'Salisbury State University — Announced Olympic Bid Lecture by John Moag (Mar. 31, 1999)', url: 'https://www.salisbury.edu/news/article/1999-3-31-Is-There-an-Olympics-In-Marylands-Future-Subject-of-April-21-Lecture-by-John-Moag' },
        { label: 'U.S. Senate Judiciary Committee — S. Hrg. 106-484, Testimony of John Moag Jr. (June 15, 1999, pp. 25–30)', url: 'https://www.govinfo.gov/content/pkg/CHRG-106shrg63000/pdf/CHRG-106shrg63000.pdf#page=5' },
        { label: 'City of Pasadena / Rose Bowl Operating Company — Agenda Report 7.C.1: Proposed Appointment of John A. Moag & Moag LLC (Aug. 19, 2002, pp. 1–6)', url: 'https://ww2.cityofpasadena.net/2002%20agendas/Aug_19_02/7C1.pdf' },
        { label: 'City of Pasadena City Council Minutes — John Moag Speaks for Moag & Company & Unanimous Approval of Contract No. 18,062 (Aug. 19, 2002, pp. 3–4)', url: 'https://ww2.cityofpasadena.net/2002%20agendas/Minutes2002/20020819.pdf#page=3' },
        { label: 'Prospective Event Lead: City of Pasadena City Council Minutes — City Manager Mentions Undated Rotary Club Update by Mr. Moag (Nov. 18, 2002, p. 19)', url: 'https://ww2.cityofpasadena.net/2002%20agendas/Minutes2002/20021118.pdf#page=19' },
        { label: 'Los Angeles Times — Sam Farmer: "Rose Bowl’s NFL Player" (Aug. 20, 2002; Compare Apr. 23, 2003 Report)', url: 'https://www.latimes.com/archives/la-xpm-2002-aug-20-sp-moag20-story.html' },
        { label: 'Daily Bruin — Elizabeth Newman: "Renovation plans’ impact on UCLA uncertain" Quoting John Moag (May 13, 2003)', url: 'https://dailybruin.com/2003/05/13/renovation-plans-impact-on-ucl' },
        { label: 'City of Pasadena City Council Minutes — Amended Rose Bowl NFL Objectives, Thanks to John Moag & Six Agency Negotiators (May 19, 2003, pp. 9–13)', url: 'https://ww2.cityofpasadena.net/2003%20agendas/Minutes2003/20030519.pdf#page=9' },
        { label: 'City of Pasadena City Council Minutes — Closed-Session Rose Bowl NFL Negotiators Naming John Moag (July 28, 2003, pp. 9–10)', url: 'https://ww2.cityofpasadena.net/2003%20agendas/Minutes2003/20030728.pdf#page=9' },
        { label: 'City of Pasadena / Rose Bowl Operating Company — Agenda Report 7.C.(1): Aug. 1, 2004 Expiration & Surviving Terms of Moag Agreement (Aug. 16, 2004, pp. 1–3)', url: 'https://ww2.cityofpasadena.net/2004%20agendas/Aug_16_04/7c1.pdf' },
        { label: 'Project Outcome Lead: City of Pasadena City Council Minutes — 5–1 Vote for Non-NFL Rose Bowl Alternative (June 6–7, 2005, pp. 13–14; No Moag Named)', url: 'https://ww2.cityofpasadena.net/2005%20agendas/Minutes2005/20050606.pdf#page=13' },
        { label: 'The Baltimore Sun — "Glendening reappointing Moag" (Feb. 20, 1998, p. 12D)', url: 'https://www.newspapers.com/image/172768645/' },
        { label: 'The Baltimore Sun — "Moag joining Legg Mason" (May 29, 1998, p. 1C)', url: 'https://www.newspapers.com/image/173569874/' },
        { label: 'Baltimore Magazine — "How The Deal Went Down" (Jan. 1996, p. 102 Reconstruction Lead)', url: 'https://www.baltimoremagazine.com/section/historypolitics/how-the-cleveland-browns-became-the-baltimore-ravens/' },
        { label: 'CBS Baltimore — John Moag Retrospective Interview on Bringing the Ravens to Baltimore (Nov. 10, 2015)', url: 'https://www.cbsnews.com/baltimore/news/john-moag-on-his-role-in-bringing-the-ravens-to-baltimore/' },
        { label: 'Unresolved-Identity Lead: The Evening Sun — Letter Signed "John Moag, Jr., Baltimore" (Apr. 12, 1972, p. 24)', url: 'https://www.newspapers.com/image/371838855/' },
        { label: 'Unresolved-Identity Lead: The Evening Sun — Richard F. Oles Reply Referencing Apr. 12 Letter (Apr. 19, 1972, p. 28)', url: 'https://www.newspapers.com/image/371816241/' },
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
        'Third child of John A. Moag Sr. and Joan C. Swanson Moag, listed between sister Beth and brother Tony in both 2011 parent obituaries. A 1975 graduate of Maryvale Preparatory School who was attending Villa Julie College in February 1980, she married Charles Foster "Charlie" Black in 1980 and maintains long-standing ties to Baltimore’s Catholic and educational community.',
      tidbits: [
        {
          title: 'Maryvale Preparatory School Class of 1975',
          text: 'Recognized as a leadership donor in Maryvale Preparatory School’s Report on Giving (FY 2024–25) as "Jennifer Moag Black ’75" — one of Liz Macsherry Moag ’79’s three Maryvale sisters-in-law.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Archived WebbMason corporate records (cite-only; company testimony, no family relationship or appointment date stated): (1) Jan. 1, 2013 UTC Wayback capture of WebbMason’s "Meet WebbMason" executive page displays full-name heading "Jennifer Moag Black — Chief Operating Officer," stating she joined WebbMason in 1995 after three years as a client and oversaw client service coordinators, its MarketingBench set-up team, and the corporate services group; (2) May 2, 2013 Hunt Valley WebbMason news release ("WebbMason Solidifies Move into Integrated Marketing Services Space," Wayback capture Mar. 19, 2015) prospectively announces board member David Rich as chairman and acting CEO of the new Interactive Solutions Division (ISD) while "Jennifer Black will lead day-to-day activities as ISD president and chief operating officer" — narrowing the ISD division appointment between the Jan. 2013 and Oct. 2014 full-name executive cards without dating her earlier company COO role, quoting her, or proving board service; (3) Oct. 8, 2014 UTC capture (repeated Feb. 6, 2015) expands the full-name heading to "Jennifer Moag Black — Chief Operating Officer and President, Interactive Solutions Division," matching the exact dual titles ("COO and president, WebbMason Interactive Solutions Division") attributed to "Jennifer Black" in the original Hunt Valley, MD WebbMason news release of March 10, 2014 (Wayback capture Mar. 19, 2015 — same underlying release as the PRWeb excerpt, counted once; no personal byline or recording). Unverified lead: a public search-index extract of a 2010 SEC Form D filing for Webb-Mason, Inc. (accession 0001481081-10-000001; direct EDGAR XML returned 403) lists "Jennifer Moag Black" as a related-person "Director" — neither executive card establishes that Form D director role or any signature.',
      nextLookups: [
        'Inspect the original SEC EDGAR Form D XML (accession 0001481081-10-000001), remaining archived WebbMason releases (incl. Dunbar announcement), and trade interviews about MarketingBench or an independent alumna profile confirming her WebbMason career and family identification.'
      ],
      documents: [
        doc('jenniferMoagEngagement1980')
      ],
      sources: [
        { label: 'The Baltimore Sun — "Miss Moag to marry Mr. Black" (Feb. 24, 1980, p. E8)', url: 'https://www.newspapers.com/image/377525736/' },
        { label: 'WebbMason — "Meet WebbMason" Executive Card: Jennifer Moag Black, Chief Operating Officer (Archived Jan. 1, 2013, Wayback Machine)', url: 'https://web.archive.org/web/20130101004613/http://webbmason.com/meet-webbmason/' },
        { label: 'WebbMason News Release — "WebbMason Solidifies Move into Integrated Marketing Services Space" Naming Jennifer Black ISD President & COO (May 2, 2013; Archived Mar. 19, 2015, Wayback Machine)', url: 'https://web.archive.org/web/20150319141143/http://webbmason.com/news-and-events/news-releases/current-releases/webbmason-solidifies-move-into-integrated-marketing-services-space/' },
        { label: 'WebbMason — "Meet WebbMason" Executive Card: Jennifer Moag Black, COO & President, Interactive Solutions Division (Archived Oct. 8, 2014, Wayback Machine)', url: 'https://web.archive.org/web/20141008092225/http://www.webbmason.com/meet-webbmason' },
        { label: 'WebbMason News Release — Hunt Valley Software Developers List Release Quoting COO & Interactive Solutions President Jennifer Black (Mar. 10, 2014; Archived Mar. 19, 2015, Wayback Machine)', url: 'https://web.archive.org/web/20150319143054/http://webbmason.com/news-and-events/news-releases/current-releases/webbmason-debuts-on-baltimore-business-journals-largest-software-developers-list/' },
        { label: 'Unverified Identity Lead: SEC EDGAR Form D Index — Webb-Mason, Inc. Related-Person Name Block (2010, Direct XML 403)', url: 'https://www.sec.gov/Archives/edgar/data/1481081/000148108110000001/primary_doc.xml' },
        { label: 'Syndicated Copy of Mar. 10, 2014 Release: PRWeb — WebbMason Release Quoting "Jennifer Black" (Same Statement as Company Release)', url: 'https://www.prweb.com/releases/webbmason_debuts_on_baltimore_business_journal_s_largest_software_developers_list/prweb11651604.htm' },
        { label: 'Maryvale Preparatory School Report on Giving (Issuu)', url: 'https://issuu.com/' },
        { label: 'The Baltimore Sun — Joan C. & John A. Moag Sr. Obituaries (2011)', url: 'https://www.newspapers.com/image/252776537/' }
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
        'Fourth child of John Sr. and Joan Moag. A Loyola Blakefield ’78 and University of Pennsylvania graduate (where he played varsity lacrosse, scoring a hat trick against Yale in 1981) who has spent his entire 40+ year career at The Whiting-Turner Contracting Company, rising from co-founding its technical MEP group in 1982 and managing major Northeast builds like IBM Palisades to serving as Senior Executive Vice President and Chief Operating Officer since 2014.',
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
          title: 'Deep Baltimore Civic, Higher-Ed & Maryvale Leadership',
          text: 'Married Elizabeth Kilty "Liz" Macsherry Moag ’79 in November 1985 (first family to graduate three generations from Maryvale; lived in CT, VT, and Cleveland raising four children before returning to Baltimore in 2008). Served as Chair of the Maryvale Board of Trustees, Treasurer & Board of Governors of The Center Club, Board Member of Baltimore Homecoming, former Board Member of St. Ignatius Loyola Academy, Loyola’s Sellinger Leadership Council, and Leadership Maryland Class of 2010. Public filings also include a June 18, 2019 Whiting-Turner COO letter to Loyola Sellinger Dean Kathleen A. Getz supporting downtown PMBA courses at The Center Club (MHEC filing p. 73; no independent proof of drafting), an Apr. 30, 2024 Whiting-Turner board written consent listing Anthony G. Moag second on officer and signing-authority rosters (Flagler Beach Pier filing; published copy), and Oct. 5, 2026 participation on Goucher College’s NACCED panel "The Connected Campus."',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'University of Pennsylvania 226th Commencement program (May 17, 1982, pp. 8 & 19) lists "Anthony Gerard Moag" among tentative candidates for Bachelor of Science in Engineering (Civil and Urban Engineering; p. 8 cautions lists are tentative — not a diploma), matching his full name across Whiting-Turner Nevada State Contractors Board consent-agenda filings (Apr. 18, 2019; June 17, 2021; May 15 & June 26, 2025 — routine corporate license/officer actions naming him Treasurer; May 15 tabled item 1046758 approved May 9 on June 26 agenda; no personal application or election date) and Penn Men’s Lacrosse All-Time Letter Winners (p. 6: four varsity letters 1979–82; All-Time Results p. 18 dates the Mar. 28, 1981 13–5 win over Yale without naming scorers). Employer timeline & regulatory notices (cite-only; no personal drafting or backdated titles): Whiting-Turner’s public company timeline ("1982 Anthony Moag, current senior executive vice president and COO, joins Whiting-Turner") records his 1982 entry year while citing current titles (do NOT backdate Senior EVP/COO to 1982); and California Attorney General regulatory filing sb24-60875 (Exhibit B, PDF pp. 9–11; compare Montana DOJ pp. 9–11) preserves an undated 2016 corporate staff circular (enrollment deadline June 30, 2016; agency page dates incident Mar. 8, 2016) closing in type "Anthony G. Moag, Chief Operating Officer" (no handwriting, writing date, delivery header, or sole drafting credit; the filing’s other two notices are in another officer’s name). Public executive & civic rosters (cite-only; no personal drafting or term-boundary claims): Ledyard, CT RFP 2016-03 (July 20, 2015, AIA A305 p. 2 §1.3.4) lists Anthony G. Moag first among vice presidents as Senior EVP & COO (while §1.3.6 names W. Daniel White as Treasurer — transition to Treasurer undated); Catholic Charities of Baltimore Annual Reports (2011–12 printed p. 19 / PDF p. 21 and 2013–17) list trustee Anthony G. Moag (EVP title is corporate, not a charity office; no appointment date or writing credit); Cristo Rey Jesuit High School 2019–20 Annual Philanthropy Report (PDF p. 2, col. 3) lists trustee Anthony Moag, COO, The Whiting-Turner Contracting Company (under Chair Robert T. Cawley; no term or chair date inferred); Baltimore Homecoming programs — 2019 host committee (pp. 45 & 89, distinguishing prior charity/Maryvale/Loyola Blakefield trusteeships from then-current Downtown Partnership, Cristo Rey Jesuit & Loyola Board of Sponsors roles) and 2023 Board of Directors & Team (printed p. 55 / PDF p. 28, captioning COO overseeing operations & finance and mentioning chairing boards like Cristo Rey Jesuit School & Loyola’s Business School without dates) — document civic leadership; Johns Hopkins Hub coverage of the May 17, 2017 "Investing in Baltimore" panel (May 18, 2017, by Katie Pearce) prints "Anthony Moag, CEO of Whiting-Turner" (keep printed wording), whereas the companion Aug. 2017 21st Century Cities Initiative brief (p. 7 n. 2, text-viewer check) identifies him as "Chief Operating Officer, The Whiting-Turner Contracting Company" (agreeing with the 2016 circular; neither assigns an individual quote); Maryvale Strategic Planning Committee list (text-viewer lead only, filename dated 2017, sheets 1 & 4; verify against original images) lists "Anthony Moag | Chair, Board of Trustees | COO, The Whiting-Turner Contracting Co." on the Steering Committee and as a Stewardship of Resources member (corroborating the June 19, 2015 notice naming him board chair without dating election or committee chairmanship); Leadership Maryland (Class of ’10), Loyola Sellinger Leadership Council, and June 8, 2022 Center Club Board of Governors re-election announcement (prose says six, list prints seven) corroborate civic affiliations; June 18, 2019 MHEC letter & Apr. 30, 2024 Flagler Beach Pier board consent are published reproductions. Unverified 2026 press leads: Baltimore Business Journal 2026 Executive Leadership Awards honoree page (indexed Q&A response omitted from directly opened page — confirm in print issue before quoting externally) and Mar. 20, 2026 BBJ sponsored Executive Insights video locator (naming COO & CFO; Brightcove video 6389906183112 unreviewed, no transcript).',
      nextLookups: [
        'Confirm the Baltimore Business Journal 2026 Executive Leadership Awards Q&A wording against the printed supplement, review the Mar. 20, 2026 Executive Insights video (Brightcove 6389906183112), check for a dated public transmittal of Whiting-Turner’s 2016 Exhibit B staff circular, verify original images of the 2017 Maryvale Strategic Planning committee roster, and check intervening Cristo Rey / Loyola annual reports plus any May 17, 2017 Johns Hopkins panel recording.'
      ],
      documents: [
        doc('tonyMoagPennLax1981'),
        doc('tonyMoagEngagement1985'),
        doc('tonyMoagIbm1986')
      ],
      sources: [
        { label: 'University of Pennsylvania — 226th Commencement Program: Candidate Anthony Gerard Moag, B.S.E. Civil & Urban Engineering (May 17, 1982, pp. 8 & 19)', url: 'https://archives.upenn.edu/wp-content/uploads/2018/04/commencement-program-1982.pdf#page=1' },
        { label: 'The Whiting-Turner Contracting Company — Company Timeline: 1982 Entry for Anthony Moag (Retrospective Employer Account)', url: 'https://www.whiting-turner.com/timeline-2/wt/' },
        { label: 'University of Pennsylvania Men’s Lacrosse — All-Time Letter Winners (Anthony G. Moag, 1979–82, p. 6)', url: 'https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/penn.sidearmsports.com/documents/2025/7/11/MLAX_history_-_letter_winners.pdf#page=6' },
        { label: 'University of Pennsylvania Men’s Lacrosse — All-Time Results by Year (Mar. 28, 1981 Penn 13–5 Yale, p. 18, Lead)', url: 'https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/penn.sidearmsports.com/documents/2025/6/20/MLAX_history_-_results_by_year.pdf#page=18' },
        { label: 'The Baltimore Sun — UPenn Lacrosse Hat Trick vs. Yale (Mar. 29, 1981, p. 22)', url: 'https://www.newspapers.com/image/377506087/' },
        { label: 'The Baltimore Sun — Moag–Macsherry Engagement (Sept. 8, 1985, p. 10H)', url: 'https://www.newspapers.com/image/377607553/' },
        { label: 'The Journal News (NY) — Whiting-Turner IBM Palisades Project (Aug. 9, 1986, p. A3)', url: 'https://www.newspapers.com/image/163288659/' },
        { label: 'Leadership Maryland — Class of 2010 Member Profile: Anthony G. "Tony" Moag', url: 'https://web.leadershipmd.org/class/Builders-Contractors/Anthony-G-Tony-Moag-%2710-5346' },
        { label: 'Catholic Charities of Baltimore — 2011–12 Annual Report, Board of Trustees: Anthony G. Moag, EVP, Whiting-Turner (p. 19 / PDF p. 21)', url: 'https://cc-md.org/wp-content/uploads/2022/09/2011-12annual-report.pdf#page=21' },
        { label: 'Catholic Charities of Baltimore — 2013 Annual Report, Board of Trustees (p. 19)', url: 'https://cc-md.org/wp-content/uploads/2022/09/CC_AR-2013_Final.pdf#page=1' },
        { label: 'Catholic Charities of Baltimore — 2014 Annual Report, Board of Trustees (p. 48)', url: 'https://cc-md.org/wp-content/uploads/2022/09/2013-14-aa-book-newpages-final.pdf#page=1' },
        { label: 'Catholic Charities of Baltimore — 2015 Annual Report, Board of Trustees (p. 36)', url: 'https://cc-md.org/wp-content/uploads/2022/09/annual-report2014-15.pdf#page=1' },
        { label: 'Town of Ledyard, CT RFP 2016-03 — Whiting-Turner AIA A305 Officer Roster: Anthony G. Moag, Senior EVP & COO (July 20, 2015)', url: 'https://doc-storage.ledyardct.gov/rfp/2016-03/whiting_turner2016_03/1/v1.pdf#page=1' },
        { label: 'California Attorney General Regulatory Filing (sb24-60875) — Whiting-Turner Exhibit B Staff Circular Closing "Anthony G. Moag, Chief Operating Officer" (2016, PDF pp. 9–11)', url: 'https://oag.ca.gov/system/files/Whiting%20Turner%20Contracting%20NOTICE%20only%20CA%20Regulator%20Notice%20Exhibits_0_1.pdf#page=9' },
        { label: 'Catholic Charities of Baltimore — 2016 Annual Report, Board of Trustees (opp. p. 30)', url: 'https://cc-md.org/wp-content/uploads/2022/09/2015-16-annual-report.pdf#page=1' },
        { label: 'Catholic Charities of Baltimore — 2017 Annual Report, Board of Trustees (opp. p. 32)', url: 'https://cc-md.org/wp-content/uploads/2022/09/CC_AR_2017_250_Donors_low_res.pdf#page=18' },
        { label: 'Johns Hopkins Hub — "Investing in Baltimore" Panel Coverage (May 18, 2017; Prints "CEO", Compare Aug. 2017 21CC Brief p. 7 n. 2 "COO")', url: 'https://hub.jhu.edu/2017/05/18/investing-in-baltimore-panel-discussion/' },
        { label: 'Committee Roster Lead (Text Viewer Only): Maryvale Strategic Planning — Steering & Stewardship Rosters Naming Board Chair Anthony Moag (2017)', url: 'https://www.maryvale.com/uploaded/PDFs/2017_Maryvale_Strategic_Planning_Committee_List.pdf#page=1' },
        { label: 'Nevada State Contractors Board — Whiting-Turner Corporate Officer Roster: Treasurer Anthony Gerard Moag (Apr. 18, 2019, p. 58)', url: 'https://www.nvcontractorsboard.com/wp-content/uploads/2023/09/04-18-19-Board-Meeting.pdf#page=62' },
        { label: 'Maryland Higher Education Commission — COO Anthony Moag Letter to Loyola Dean Kathleen Getz (June 18, 2019, p. 73)', url: 'https://mhec.maryland.gov/institutions_training/Documents/Loyola%20University%20Maryland%20Response%20-%20off-campus%20MBA.pdf#page=73' },
        { label: 'Baltimore Homecoming 2019 Program — Host Committee Profile: Anthony Moag, COO, Whiting-Turner (pp. 45 & 89)', url: 'https://baltimorehomecoming.com/wp-content/uploads/2019/10/BaltimoreHomecoming_2019.pdf#page=23' },
        { label: 'Cristo Rey Jesuit High School — 2019–20 Annual Philanthropy Report, Board of Trustees: Anthony Moag, COO, Whiting-Turner (PDF p. 2)', url: 'https://www.cristoreybalt.org/wp-content/uploads/2020/10/2019-20-Annual-Philanthropy-Report.pdf#page=2' },
        { label: 'Nevada State Contractors Board — Whiting-Turner Corporate License Roster: Treasurer Anthony Gerard Moag (June 17, 2021, p. 103)', url: 'https://www.nvcontractorsboard.com/wp-content/uploads/2023/09/06-17-21-Board-Meeting-Agenda.pdf#page=106' },
        { label: 'I95 Business — The Center Club Board of Governors Re-Election Announcement (June 8, 2022)', url: 'https://i95business.com/releases/4123' },
        { label: 'Baltimore Homecoming 2023 Program — Board of Directors & Team Bio: Anthony Moag, COO, Whiting-Turner (p. 55 / PDF p. 28)', url: 'https://baltimorehomecoming.com/wp-content/uploads/2023/10/2023-_BALTIMORE-HOMECOMING-PROGRAM_Digital.pdf#page=28' },
        { label: 'City of Flagler Beach Public Filing — Whiting-Turner Board Written Consent (Apr. 30, 2024, p. 9)', url: 'https://mccmeetingspublic.blob.core.usgovcloudapi.net/flglrbchfl-meet-e88c1c6292594951a454f9086372c88d/ITEM-Attachment-001-66b7928fba7b4215a8d9a9b0ddc7120d.pdf#page=9' },
        { label: 'Nevada State Contractors Board — Whiting-Turner Corporate Action 1046758 Tabled, Treasurer Anthony Gerard Moag (May 15, 2025, p. 98)', url: 'https://www.nvcontractorsboard.com/wp-content/uploads/2025/05/05-15-25-Board-Meeting-AGENDA.pdf#page=101' },
        { label: 'Nevada State Contractors Board — Whiting-Turner Corporate Action 1046758 Approved, Treasurer Anthony Gerard Moag (June 26, 2025, p. 129)', url: 'https://www.nvcontractorsboard.com/wp-content/uploads/2025/06/06-26-25-Board-Meeting-AGENDA.pdf#page=132' },
        { label: 'Loyola University Maryland — Sellinger School of Business Leadership Council Roster', url: 'https://www.loyola.edu/sellinger-business/about/leadership-council.html' },
        { label: 'Press Lead: Baltimore Business Journal — 2026 Executive Leadership Awards Honoree Profile (Confirm Q&A in Print)', url: 'https://www.bizjournals.com/baltimore/c/executive-leadership-awards-honorees-2026/42469/tony-moag.html' },
        { label: 'Video Locator Lead: Baltimore Business Journal — Executive Insights with Tony Moag (Mar. 20, 2026, Unreviewed Video)', url: 'https://www.bizjournals.com/baltimore/news/2026/03/20/executive-insights-tony-moag-whiting-turner.html' },
        { label: 'Goucher College — "The Connected Campus" NACCED Conference Panel (Oct. 5, 2026)', url: 'https://www.goucher.edu/news/nacced-conference-goucher-connected-campus' },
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
      tagline: 'Loyola All-Metro, Towson All-ECC & pro Baltimore Thunder box lacrosse goalie; insurance VP',
      summary:
        'Fifth child of John Sr. and Joan Moag. Earned First-Team All-Metro honors at Loyola (1980), starred in goal as senior tri-captain and First-Team All-ECC goalkeeper at Towson University (216 saves in 1983), and made 20 saves during his stint in goal in the 1987 Baltimore Thunder’s inaugural home OT win before building a long executive career in Maryland commercial insurance.',
      tidbits: [
        {
          title: 'Two-Time All-ECC Goalkeeper at Towson University',
          text: 'Competed for the Towson Tigers from 1981 to 1984 after winning First-Team All-Metro honors at Loyola (1980), earning All-East Coast Conference honors (1983–84; 216 saves in 1983) and ranking in the program’s record books for career minutes and save percentage.',
          confidence: 'verified'
        },
        {
          title: 'Pro Box Lacrosse — 1987 Baltimore Thunder Debut (20 Saves in OT Win)',
          text: 'Suited up as a professional goaltender in the Eagle Pro Box League (EPBL, forerunner of the NLL) for the inaugural 1987 Baltimore Thunder season, recording 20 saves during his stint in goal in the Jan. 24, 1987 home debut 20–19 OT win over the Philadelphia Wings before 6,593 fans.',
          confidence: 'verified'
        },
        {
          title: 'Commercial Risk Executive',
          text: 'Promoted to Vice President at Baltimore-area brokerage HMS Insurance Associates, Inc. (reported in Insurance Journal, Nov. 3, 2009, summarizing a company announcement; no Towson reference or effective date stated on the page); married Kelly Fahey Moag.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Contemporaneous collegiate lacrosse coverage: David Elfin’s Washington Post game report (archive display May 14; URL May 15, 1983, referring to "yesterday" at Byrd Stadium — independently dated Saturday, May 14, 1983, away 10–14 loss at Maryland in Towson’s 2020 record book p. 19) identifies "Tiger goalie Gavin Moag" during play (not quoted). Towson magazine (Summer 2009, printed p. 31 / PDF leaf 33, visually confirmed via Sept. 11, 2021 Wayback Machine capture) prints "Gavin Moag ’84" in the second column of At Large Members of the 2008–2009 Towson University Alumni Association Board of Directors (between Frank Mezzanotte ’74 and Cathy Plakatoris ’83; appointment year, office, authorship, and degree unstated). Nov. 3, 2009 Insurance Journal promotion notice matches name and employer HMS Insurance Associates Inc. without supplying an independent link to the Towson athlete or a quoted statement (archived Nov. 2015 HMS team page did not list individual names).',
      nextLookups: [
        'Search The Towerlight and The Diamondback around May 14–17, 1983 for goalkeeper interviews, 2008–09 Towson University Alumni Association board minutes, and an original 1987 Baltimore Thunder game program.'
      ],
      documents: [
        doc('gavinMoagAllMetro1980'),
        doc('gavinMoagTowson1984'),
        doc('gavinMoagThunder1987')
      ],
      sources: [
        { label: 'The Baltimore Sun — 1980 All-Metro First Team Lacrosse (June 1, 1980, p. C20)', url: 'https://www.newspapers.com/image/377546230/' },
        { label: 'The Washington Post — David Elfin: Towson State at Maryland 10–14 Game Report Naming "Tiger goalie Gavin Moag" (May 14/15, 1983)', url: 'https://www.washingtonpost.com/archive/sports/1983/05/15/maryland-closes-in-on-ncaa-lacrosse-bid-by-beating-towson-state-14-10/066f23af-4b56-49ae-ab6d-a7b73c55e1b0/' },
        { label: 'The Evening Sun — "Moag beats painful wait for Towson" (Apr. 20, 1984, p. C4)', url: 'https://www.newspapers.com/image/371728656/' },
        { label: 'The Baltimore Sun — Baltimore Thunder Home Debut (Jan. 25, 1987, p. 21C)', url: 'https://www.newspapers.com/image/377773829/' },
        { label: 'Towson Magazine — 2008–2009 Alumni Association Board of Directors Listing "Gavin Moag ’84" (Summer 2009, p. 31 / PDF Leaf 33, Visually Verified Wayback Capture)', url: 'https://web.archive.org/web/20210911024030/https://www.towson.edu/magazine/documents/magazine-summer-2009.pdf#page=33' },
        { label: 'Towson Magazine — Summer 2009 Original PDF URL (Direct Download 403; Verified via Wayback Capture Above)', url: 'https://www.towson.edu/magazine/documents/magazine-summer-2009.pdf' },
        { label: 'Insurance Journal — HMS Insurance Associates Inc. Promotions (Nov. 3, 2009)', url: 'https://www.insurancejournal.com/news/east/2009/11/03/105046.htm' },
        { label: 'StatsCrew — Gavin Moag 1987 Baltimore Thunder EPBL Stats', url: 'https://www.statscrew.com/' },
        { label: 'Towson University Men’s Lacrosse Media Guide (Issuu)', url: 'https://issuu.com/' },
        { label: 'The Org — HMS Insurance Associates Leadership Directory', url: 'https://theorg.com/' }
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
        'Youngest of the six children of John Sr. and Joan Moag, born in Baltimore. A Loyola Blakefield ’91 and Mount St. Mary’s University standout who played both varsity lacrosse (named among the Mount’s top D-I returnees in 1996 and scoring a career-high four goals against Radford in 1997) and golf before working at Under Armour and Maury, Donnelly & Parr.',
      tidbits: [
        {
          title: 'Dual-Sport Collegiate Athlete & Loyola Golf Coach',
          text: 'Played both collegiate lacrosse (named among Mount St. Mary’s top Division I returnees in The Baltimore Sun’s 1996 preview and posting a career-high four-goal game against Radford in 1997) and golf at Mount St. Mary’s University, later returning to Loyola Blakefield as an assistant high school golf coach.',
          confidence: 'verified'
        },
        {
          title: 'Under Armour to Maury, Donnelly & Parr / National Trust Insurance Services',
          text: 'Served as a strategic account/sales representative at Baltimore-based Under Armour before becoming Client Executive and New Client Procurement for Civic Associations & Main Street Organizations at Maury, Donnelly & Parr, Inc. (National Trust Insurance Services); married Christie Test Moag. Announced as featured speaker for Missouri Main Street Connection’s June 4, 2025 program "Disaster Preparedness and Insurance for Main Street" and listed as Speaker 1 on the advance agenda for Main Street Now (Tulsa, Apr. 15, 2026, 10:30–11 a.m., Boston room, "Risk Management 101" — advance schedule only; actual delivery and summary authorship unproved).',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Northeast Conference Men’s Golf Record Book (pp. 120–121, Scotch Valley CC, Hollidaysburg, PA) documents Brendan Moag competing for Mount St. Mary’s in consecutive NEC championships — Sept. 24–25, 1992 (30th, 99–85 = 184) and Sept. 23–24, 1993 (26th, 79–90 = 169; Mount 2025–26 golf record book p. 6 contextual team totals 663 and 633 reflect top four daily rounds without player names; golf results alone do not link to lacrosse or insurance work). Loyola Blakefield’s Sept. 11, 2017 public athletic announcement ("Joe Plecker ’90 Named Loyola Blakefield Varsity Golf Coach," para. 6) quotes incoming head coach Plecker naming "assistant coaches Brendan Moag ‘91 and Ben Shields ’09" (class year ’91 is Loyola Blakefield, distinct from Mount St. Mary’s ’96; no words attributed to Moag, no coaching term, university, or employer named). Public Mount St. Mary’s University alumni rosters (Mount Magazine, five issues 2010–13 — cite-only; do NOT attribute surrounding Class Notes prose to listed agents or assume continuous service outside these issues): Class of 1996 lists "Brendan Moag" with the Class Agent dot in Fall 2010 (p. 33 / PDF 35, dot key PDF 34), Spring 2011 (p. 32 / PDF 34, key p. 30 / PDF 32 noting annual-fund encouragement), Winter 2011 (p. 34 / PDF 36, same-page key; visible cover says Winter 2011 despite stray Spring 2011 text layer), and Fall 2012 (p. 39 / PDF 41, same dot symbol without local key), and under Class of 1996 in Spring 2013 (p. 34 / PDF 36, same-page note "*The names listed after class years are your FY’13 Class Agents!"). Maury, Donnelly & Parr’s Civic Associations/Main Street and National Trust Insurance Services Historic Properties pages confirm his Client Executive & New Client Procurement assignments (no byline/authorship of program text). Both the June 4, 2025 Missouri workshop and the Apr. 15, 2026 Main Street Now Tulsa session (advance agenda row 73; organizer program brochure p. 20 confirms slot & Boston room without naming speaker) are advance program listings rather than proof of delivery.',
      documents: [
        doc('brendanMoagMount1995'),
        doc('brendanMoagPreview1996'),
        doc('brendanMoagFourGoals1997')
      ],
      sources: [
        { label: 'Northeast Conference Men’s Golf Record Book — 1992 (184) & 1993 (169) Championships, Mount St. Mary’s (pp. 120–121)', url: 'https://necsports.com/Pdfs/general/2010/9/2/NEC%20Recordbook%202%20-%2010-11.pdf#page=19' },
        { label: 'Contextual Team Totals Lead: Mount St. Mary’s Men’s Golf Record Book — 1992–93 (663) & 1993–94 (633) Team Scores (p. 6, No Names)', url: 'https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/mountathletics.com/documents/2026/6/18/MGolf_Record_Book_2025-26.pdf#page=6' },
        { label: 'The Gettysburg Times — Mount St. Mary’s vs. Stony Brook (Mar. 24, 1995, p. B2)', url: 'https://www.newspapers.com/image/55663216/' },
        { label: 'The Baltimore Sun — Division I Lacrosse Preview (Feb. 23, 1996, p. 4D)', url: 'https://www.newspapers.com/image/171322938/' },
        { label: 'The Baltimore Sun — 4-Goal Game vs. Radford (Mar. 16, 1997, p. 12C)', url: 'https://www.newspapers.com/image/172828997/' },
        { label: 'Mount Magazine — Class of 1996 Class Agent Roster: Brendan Moag (Fall 2010, p. 33 / PDF 35; Dot Key PDF 34)', url: 'https://msmary.edu/alumni-and-friends/files/mount-magazine-2010-fall.pdf#page=35' },
        { label: 'Mount Magazine — Class of 1996 Class Agent Roster: Brendan Moag (Spring 2011, p. 32 / PDF 34; Key p. 30 / PDF 32)', url: 'https://msmary.edu/alumni-and-friends/files/mount-magazine-2011-spring.pdf#page=34' },
        { label: 'Mount Magazine — Class of 1996 Class Agent Roster: Brendan Moag (Winter 2011, p. 34 / PDF 36; Same-Page Key)', url: 'https://msmary.edu/alumni-and-friends/files/mount-magazine-2011-winter.pdf#page=36' },
        { label: 'Mount Magazine — Class of 1996 Alumni Roster: Brendan Moag (Fall 2012, p. 39 / PDF 41; Dot Symbol, No Local Key)', url: 'https://msmary.edu/alumni-and-friends/files/mount-magazine-2012-fall.pdf#page=41' },
        { label: 'Mount Magazine — Class of 1996 FY’13 Class Agent Roster: Brendan Moag (Spring 2013, p. 34 / PDF 36)', url: 'https://msmary.edu/alumni-and-friends/files/mount-magazine-2013-spring.pdf#page=36' },
        { label: 'Loyola Blakefield — "Joe Plecker ’90 Named Loyola Blakefield Varsity Golf Coach" Naming Assistant Coach Brendan Moag ’91 (Sept. 11, 2017)', url: 'https://www.loyolablakefield.org/news-detail?pk=947183' },
        { label: 'Missouri Main Street Connection — Disaster Preparedness & Insurance Workshop Speaker (June 4, 2025)', url: 'https://momainstreet.org/events/disaster-preparedness-and-insurance-for-main-street/' },
        { label: 'Maury, Donnelly & Parr — Civic Associations & Main Street Organizations Program Listing', url: 'https://www.mdpins.com/civic-associations-and-main-street-organizations/' },
        { label: 'Maury, Donnelly & Parr — National Trust Insurance Services Historic Properties Program Contact Listing', url: 'https://www.mdpins.com/historic-properties/' },
        { label: 'Main Street Now 2026 (Tulsa) — Advance Conference Agenda Listing Brendan Moag, "Risk Management 101" (Apr. 15, 2026)', url: 'https://public.destinyhosted.com/edmondocs/2026/CC/20260323_31017/22757_Conference_Agenda.pdf#page=11' },
        { label: 'Main Street Now 2026 — Official Wednesday Program Brochure (p. 20, Boston Room Confirmation, Lead)', url: 'https://cdn.mainstreet.org/media/Resources/Main-Street-Now-Conference/MSN-2026/NMSC102_MSNOW26_BROCH_F_WEB.pdf?v=1777412911#page=22' },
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
      tagline: 'CSX marketing executive & first male graduate of the College of Notre Dame of Maryland',
      summary:
        'Born in Detroit and raised in Chicago (enumerated at age 19 as a railroad clerk on Ingleside Avenue in 1950). After U.S. Army service in Heidelberg, rose from the Illinois Central mailroom (1954) through B&O/C&O and Chessie System to CSX Transportation assistant VP, enrolled at the College of Notre Dame of Maryland at age 50 to become its first male graduate, and died June 14, 2011 in Towson at age 80 — 57 days after wife Joan.',
      tidbits: [
        {
          title: 'Two families on the same block (ED 103-948)',
          text: 'NARA’s 1950 Chicago ED descriptions (p. 295) confirm that both households sat inside single-block ED 103-948 (Ward 8, Tract 650, Block 5, bounded by E. 79th, S. Ingleside, E. 80th & S. Drexel; file 211952): John, 19 (railroad clerk, 40 hrs), appears at 7926 Ingleside (3rd floor, Sheet 3, Apr. 1) while Joan, 17, appears at 7946 Ingleside (1st floor, Sheet 5, Apr. 4, same enumerator). Per 1950 Census Instructions (§§136–137), work/activity refers to the preceding week and "OT" alone does not prove school attendance; these sheets do not establish how or when John and Joan met.',
          confidence: 'verified'
        },
        {
          title: 'Auto-Trans Executive (1969) & College of Notre Dame Weekend College (1975)',
          text: 'Per his June 20, 2011 Baltimore Sun obituary, after rising from the Illinois Central mailroom (1954) to B&O/C&O and Chessie System / CSX Transportation Auto-Trans marketing executive (retiring 1986), he became the first male graduate of the College of Notre Dame of Maryland and later consulted for its adult education program. Contemporary press corroborates both chapters: a Sept. 30, 1969 Associated Press wire story ("Man Planes, Car Trains," Hagerstown Herald-Mail, p. 7) quoted Auto-Trans marketing executive John Moag on the experimental St. Louis/Southern Pacific car-train venture, and a May 4, 1975 Sunday Sun Weekend College feature (p. 35, by Gerri Kobren) noted his two eldest children were in college and quoted Chessie employee John Moag (no suffix) on studying even after being established in his career (neither establishes his graduation date nor attributes any specific class paper).',
          confidence: 'verified'
        },
        {
          title: 'Hazel Crest Boy Scout Troop 302 Leader (1959–1962)',
          text: 'South-suburban Chicago newspapers place John and Joan at 3119 West 172nd Street, Hazel Crest, IL (phone DEwey 5-0409). The Homewood-Flossmoor Star (Sept. 22, 1959, p. 2) reported: "Boy Scout Troop 302 will hold its first meeting at the home of troop leader John Moag at 8:15 Friday." He also served as a local civic association treasurer and youth baseball volunteer.',
          confidence: 'strong-lead'
        },
        {
          title: 'Passed 57 Days After Joan; Deep Jesuit Ties & June 16 Sun Notice',
          text: 'Died June 14, 2011 — just 57 days after Joan (April 18, 2011) — survived by 6 children, 18 grandchildren, and 5 great-grandchildren. Endowed a $100,000 scholarship at St. Ignatius Academy and served on the Franciscan Center board. The June 16, 2011 Baltimore Sun death notice (Legacy.com, distinct from the June 20 feature) announced a June 20 Mass at St. Ignatius Church and gathering at the L’Hirondelle Club in Ruxton; in its Legacy.com guestbook (July 2, 2011), a commenter recalled working with John Moag at CSXT in Baltimore (guestbook recollection only — no title, project, or employment dates).',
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
        'The 1950 Chicago schedule (ED 103-948, Ward 8, Tract 650, Block 5 — Sheet 3 for 7926 Ingleside & Sheet 5 for Swansons at 7946 Ingleside, same enumerator; distinguish file 211952 from ED number; 1950 Census Instructions §§128, 136–137, 204, 247–248), Apr. 1949 St. Norbert HS baseball report, Sept. 9, 1953 Cook County marriage index (license #2286697), Sept. 30, 1969 Sun & AP Auto-Trans stories, May 4, 1975 Sunday Sun Weekend College feature, June 16, 2011 Sun death notice (Legacy.com), and June 20, 2011 feature obituary confirm Detroit birth, Chicago youth, CSX career, and June 14, 2011 passing at age 80. Provisional, negative-check & archival leads (none attributes student work or names Moag in archive descriptions): (1) St. Norbert High School’s 1947 yearbook prints surname-only "Moag" in two group captions (p. 56 Knights of the Altar; p. 59 N Club) — unconfirmed without a given name; (2) Negative white-pages checks across 1964–69 (Library of Congress microfilms 90/5013 & 90/5020): visual inspection of five alphabetical M spreads — Chicago Suburban South Region 1964/65 (usteledirec04960x p. 189 col. 4), 1966 (04961x p. 261 col. 2), 1967 (04962x p. 265 col. 4), Aug. 1968–[May] 1969 (04963x p. 272 col. 3), and Baltimore Dec. 1967 (05167 p. 651 col. 3) — shows NO exact Moag listing between Hazel Crest (1961–62) and Midhurst Rd. (1969), proving neither exact move date nor absence of an unlisted line (1962/63–1963/64 reel 04959x unavailable online); (3) The Baltimore Sun (Mar. 2, 1969, p. 146) lists a property transfer at "218 Midhurst road" (Gideon N. Stieff, Jr. to "Mr. and Mrs. John A. Moag"; Nov. 16 preview repeats the same item), corroborated by the Dec. 1969 Chesapeake & Potomac Telephone Co. Baltimore white pages (p. 766 col. 4, LoC usteledirec05164 fr. 396: "Moag John A 218MidhurstRd", matching the 1970 directory; Senior inferred from household chronology — no suffix, wife, or move date appears); (4) Retrospective guestbook lead (Feb. 18, 2012, Legacy.com memorial for John A. Moag Sr.): a third-party entry noting the loss of both parents recalls "Bethany Beach and in Hazel Crest" without stating an address, date, or stay details (byline and sign-off differ); (5) Loyola Notre Dame Library item-level Weekend College locators prompted by the May 4, 1975 Sun article: Columns 1970–82 (NDMU-007-004 Box 2, obj. 13648), Damozel 1975–78 (NDMU-007-003 Box 5 Folders 6 & 8–10), Today 1973–79 (NDMU-004-002 Box 2 Folders 13–14), catalogs In Focus 1974–76 / A World of Possibilities 1976–78 (Box 11 Folders 4–5) & Student handbook 1975–76 (Box 3 Folder 17), and Audiovisual NDMU-002-004 (The Weekend College undated U-matic Box 13 Obj. 310 [15680]; 25th Anniv. VHS Box 2 Obj. 128; Continuing Ed. Box 2 Obj. 174; note 1976 Today’s Woman TV interview Box 3 Obj. 195 features Sister Mary Oliver Hudon with students Violet Bater & Holly Curlett — NOT Moag); (6) B&O Railroad Museum finding aid (Hays T. Watkins Research Library Periodical Collection Finding Aid, pp. 2–3 — archival locator only, no Moag name or individual-issue confirmation) maps B&O Railroader (May 1943–Mar. 1978), partial Chessie News (Oct. 1957–Summer 2004), CSX News (1986–92), and partial CSX Today (1986–2003) as targets for autumn 1969 Auto-Trans coverage (note B&O Employee Magazine ends Feb. 1962).',
      nextLookups: [
        "Request the signed Sept. 9, 1953 Cook County marriage return (#2286697), inspect alternate library copies of Illinois microform 90/5013 (1962/63–1963/64 Chicago South Region, reel 04959x unavailable online) and reverse directories for 3119 W. 172nd St. (Hazel Crest), check Baltimore County land records for the 218 Midhurst Rd. deed naming Joan, check B&O Railroad Museum’s Hays T. Watkins Research Library periodicals (B&O Railroader through Mar. 1978, partial Chessie News Oct. 1957–2004, and CSX News/Today 1986–2003 — targeting autumn 1969 for Auto-Trans; B&O Employee Magazine ends Feb. 1962), and inspect Loyola Notre Dame Library Weekend College holdings (Columns Box 2, Today Box 2 Folder 13, Damozel Box 5 Folder 6, and undated U-matic NDMU-002-004 Box 13 Obj. 310; none currently indexes Moag)."
      ],
      documents: [
        doc('johnMoagSrBaseball1949'),
        doc('marieMoagCensus1950'),
        doc('johnMoagSrAutoTrans1969'),
        doc('johnMoagSrCapitalHolding1989'),
        doc('johnMoagSrObit2011')
      ],
      sources: [
        { label: 'Saint Norbert High School 1947 Yearbook — Knights of the Altar (p. 56) & N Club (p. 59, surname-only lead)', url: 'https://www.ancestry.com/imageviewer/collections/1265/images/sid_24424_1947_0060' },
        { label: 'Green Bay Press-Gazette — St. Norbert High Baseball Prospects (Apr. 16, 1949, p. 14)', url: 'https://www.newspapers.com/image/186306940/' },
        { label: '1950 U.S. Federal Census — Chicago ED 103-948 Sheet 3, 7926 Ingleside Ave. (NARA File 211952 Img 4)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Illinois/43290879-Illinois-211952/43290879-Illinois-211952-0004.jpg' },
        { label: '1950 U.S. Federal Census — Chicago ED 103-948 Sheet 5, Swanson Household at 7946 Ingleside Ave. (NARA File 211952 Img 6)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Illinois/43290879-Illinois-211952/43290879-Illinois-211952-0006.jpg' },
        { label: '1950 Chicago ED Descriptions (p. 295 — ED 103-948 Ward 8, Tract 650, Block 5, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census-descriptions/Illinois/Illinois-0103/Illinois-0103_0321.jpg' },
        { label: '1950 U.S. Census Enumerator Instructions (pp. 1-470–1-482, §§128, 136–137, 204, 247–248, Census.gov)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1950instructions.pdf#page=15' },
        { label: 'Cook County Marriage Index — John A. Moag & Joan C. Swanson, License #2286697 (Sept. 9, 1953)', url: 'https://www.ancestry.com/' },
        { label: 'Negative Directory Checks: Chicago Suburban South Region (1964/65–1968/69, LoC 04960x–04963x) & Baltimore (Dec. 1967, LoC 05167) White Pages — No Moag Visible', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04960x/?sp=306' },
        { label: 'Provisional Lead: The Baltimore Sun — 218 Midhurst Road Property Listing (Mar. 2, 1969, p. 146)', url: 'https://www.newspapers.com/image/377616461/' },
        { label: 'The Baltimore Sun — John A. Moag on C&O/B&O Auto-Trans Plan (Sept. 30, 1969, p. C9)', url: 'https://www.newspapers.com/image/377196418/' },
        { label: 'Associated Press / The Herald-Mail (Hagerstown) — "Man Planes, Car Trains" Auto-Trans Launch (Sept. 30, 1969, p. 7)', url: 'https://www.newspapers.com/image/1358990057/' },
        { label: 'Archival Locator: B&O Railroad Museum Hays T. Watkins Research Library — Periodical Collection Finding Aid (pp. 2–3: B&O Railroader, Chessie News & CSX News/Today; No Moag Named)', url: 'https://www.borail.org/wp-content/uploads/2021/10/periodical-collection.pdf#page=2' },
        { label: 'Chesapeake & Potomac Telephone Co. Baltimore White Pages — "Moag John A 218MidhurstRd" (Dec. 1969, p. 766, LoC usteledirec05164)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec05164/?sp=397' },
        { label: 'The Sunday Sun (Baltimore) — College of Notre Dame Weekend College Feature (May 4, 1975, p. 35)', url: 'https://www.newspapers.com/image/377441892/' },
        { label: 'Archival Locator: Loyola Notre Dame Library — Columns (Box 2), Damozel (Box 5 F6), Today (Box 2 F13) & Weekend College U-matic (Box 13 Obj. 310)', url: 'https://lndlarchives.libraryhost.com/repositories/4/archival_objects/13648' },
        { label: 'The Evening Sun — Capital Holding Corp. Appointment (Apr. 10, 1989, p. C2)', url: 'https://www.newspapers.com/image/372717487/' },
        { label: 'The Baltimore Sun (Legacy.com) — John A. Moag Sr. Death Notice & Guestbook (June 16, 2011; Incl. July 2, 2011 CSXT & Feb. 18, 2012 Hazel Crest/Bethany Beach Leads)', url: 'https://www.legacy.com/us/obituaries/baltimoresun/name/john-moag-obituary?id=22455848' },
        { label: 'The Baltimore Sun — John A. Moag Sr. Feature Obituary (June 20, 2011, p. A12)', url: 'https://www.newspapers.com/image/252776537/' },
        { label: 'Homewood-Flossmoor Star (Sept. 22, 1959, p. 2), South Holland Tribune (1960) & Harvey Tribune (1962)', url: 'https://newspaperarchive.com/' }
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
        'Elder brother of John A. Moag Sr. (enumerated age 3 months in the April 1930 Detroit Census, age 20 railroad clerk in the 1950 Chicago Census, and confirmed in his Oct. 31, 2010 Chicago Tribune obituary naming brothers "John (Joan) and James (Linda) Moag"). Appointed to Northwestern’s School of Business faculty in Sept. 1960, he became Professor Emeritus at the Kellogg School of Management and co-authored the landmark "Interactional Justice" paper.',
      tidbits: [
        {
          title: 'From Railroad Clerk & Finance Scholar to Kellogg MORS Chair, Doctoral Mentor & Sasin Visiting Professor',
          text: 'At age 20 on the 1950 Chicago Census (7926 Ingleside Ave.), Joseph worked as a railroad clerk alongside brother John A. (19) before earning his M.A. and Ph.D. from Northwestern, joining Northwestern’s School of Business faculty in September 1960, and becoming Professor Emeritus at the Kellogg School of Management. Early publications include two Journal of Finance papers coauthored with Eugene M. Lerner and Willard T. Carleton — American Finance Association online issue contents confirm the full subtitle, pagination, and lead-author sequence for "Defining the Finance Function: A Model-Systems Approach" (Vol. 22, No. 4, Dec. 1967, pp. 543–555: Joseph S. Moag, Willard T. Carleton, Eugene M. Lerner) and "Capital Budgeting Decisions under Imperfect Market Conditions—A Systems Framework" (Vol. 24, No. 4, Sept. 1969, pp. 613–621: Joseph S. Moag, Eugene M. Lerner; Crossref publisher-deposited references 6 & 7 cross-link back to his 1968 Land Economics and 1967 Journal of Finance papers, though online contents supply no affiliation or full article text). Alan F. Cornish’s Aug. 1971 Northwestern vita lists J. S. Moag among faculty in Organizational Theory and Communications, Eliezer Fuchs’s Aug. 1972 Northwestern Ph.D. dissertation (The Policy Formation Process, NASA-CR-130669, p. vi) thanks dissertation committee members Professors Noralou Roos, Joseph Moag, and Gustave Rath (supervisor Michael Radnor; no Moag signature or coauthorship), and Université de Sherbrooke calendars (1974–78) list Joe Moag of Northwestern as a visiting professor across MBA and M.Sc. rosters. In Nov. 2010 Legacy.com tributes, Kellogg colleagues Paul Hirsch recalled him as a "longstanding Chair" of the MORS Department and Sid & Neela Deshmukh recalled teaching in Bangkok together — corroborated as a secondary lead by Deborah Jackson Pembleton’s May 2011 Univ. of Minnesota dissertation (pp. 222–223 Table 9 & App. F pp. 292/295, citing Sasin List of Instructors 2008), which lists Joseph Moag teaching at Sasin Graduate Institute in Bangkok for nine years (1983–90 and 1992; no course titles).',
          confidence: 'verified'
        },
        {
          title: 'Co-Creator of "Interactional Justice" (Bies & Moag, 1986)',
          text: 'Coauthored the landmark 1986 chapter "Interactional Justice: Communication Criteria of Fairness" with Robert J. Bies (in Lewicki, Sheppard & Bazerman, Eds., Research on Negotiation in Organizations, Vol. 1, JAI Press, pp. 43–55) — launching a cornerstone pillar of workplace fairness research. In his later retrospective chapter ("Interactional (In)Justice: The Sacred and the Profane," Advances in Organizational Justice, pp. 89–93, 113), Bies traces the construct from his Stanford dissertation proposal and 1985 Duke conference paper to Bies & Moag (1986), quoting p. 44 on "the quality of interpersonal treatment they receive during the enactment of organizational procedures" (no family kinship with Robert J. Bies is stated or implied).',
          confidence: 'verified'
        },
        {
          title: 'Coauthored 1998–99 Negotiation Papers (JEBO & OBHDP)',
          text: 'Coauthored two widely cited Kellogg negotiation papers with Max H. Bazerman: "A matter of trust" with Kathleen L. Valley [McGinn] in Journal of Economic Behavior & Organization 34(2) (1998, pp. 211–238; DOI 10.1016/S0167-2681(97)00054-1, corroborated on McGinn’s 2024 HBS CV p. 5; p. 211 author-posted preview confirms Moag & Bazerman sharing Kellogg affiliation b; p. 218 Table 1 reports 25 mutually beneficial agreements in 37 face-to-face vs. 15 in 46 written negotiations; p. 233 concludes honesty may be endogenous to the interaction medium, thanking Northwestern’s DRRC on p. 234) and "The Negotiation Matching Process: Relationships and Partner Selection" with Ann E. Tenbrunsel and Kimberly A. Wade-Benzoni in Organizational Behavior and Human Decision Processes 80(3) (Dec. 1999, pp. 252–283; DOI 10.1006/obhd.1999.2861; MEDLINE 10579965; credited as Joseph Moag, Northwestern Kellogg, with DRRC support; p. 279 frames open questions on the short- and long-term social and economic costs of full partner search; compare the unpublished 1994 DRRC manuscript "The costs of friendship" cited in ASQ 44 [1999] p. 762 without conflating the two titles). Because both papers are jointly written, individual sentences cannot be assigned to Moag.',
          confidence: 'verified'
        },
        {
          title: '1965 Alumni Directory Bridge, 1966–67 JBC Articles, 1976 Manpower Papers & 1978 Ripon Keynote',
          text: 'The fall 1965 Northwestern University Chicagoland Area Alumni Directory (23rd ed., p. 377 — editorial compilation; p. 71 selection note allows either returned questionnaire or staff-collected data) links "MOAG, Joseph S.; English, G., ’57, Ph.D.; Asst., Professor, Northwestern University, 2046 Sheridan Rd." directly to his home at 1719 W. Touhy (1957 is his Northwestern MA year per the 1965 commencement program p. 53, not Ph.D. year; does not imply teaching English). Two sole-authored Journal of Business Communication papers from his early Northwestern years document his communication-theory research: "Field Logic and Communication" (Vol. 3, No. 2, July 1966, pp. 11–13; bibliographic deposit only, citing Toulmin, no abstract or full text retrieved) and "Computers, Artificial Languages, and Linguistic Behavior" (Vol. 4, No. 2, Nov. 1967, pp. 47–52; publisher-deposited abstract examines how computer block diagrams, flowcharts, and artificial languages such as COBOL sharpen human communication, while Note 2 explicitly narrows his scope to cognitive rather than emotional obstacles; full text not yet retrieved). In Northwestern’s 1976 Graduate School of Management Manpower Project manual (Intergovernmental Linkage and Cooperation, eds. Juris & Nathanson, ERIC ED138729 — printed bylines only, no autograph), two individually credited papers map his applied organizational models: "Communication Strategies for Liaison Relationships" (PDF pp. 52–63, opening p. 47 "Linkage is communication") and "Implementation: Defining and Solving Liaison Problems" (PDF pp. 75–85, opening under Problem-Solving Strategies for Liaison Functions with p. 73’s newspaper-photograph dot analogy: "what appears rigid may in fact be flexible"; keep separate teaching case exhibits by Cynthia Goldring [PDF 65–69] & Ronald Rodgers [PDF 70–74, 87–95] and collective Applying the Models distinct). Four March 1978 Wisconsin press notices — The Ripon Commonwealth-Press (Mar. 16 p. 8, Mar. 30 p. 2 calendar & Mar. 30 p. 7 preview) alongside The Oshkosh Northwestern (Mar. 17 p. 10) — announced Northwestern organizational behavior professor Joseph Moag to open Ripon College’s two-day "Education for Moral Leadership" conference (sponsored by RIPLOV and funded by the United Church of Christ) on Thursday, March 30 at 8 p.m. in Great Hall of Harwood Memorial Union with the free public keynote "In What Ways Does American Society Lack Leadership?" (separate from Friday’s 9 a.m. panel and 8 p.m. Threlkeld talk; opening preview questions are newspaper text, all four notices are prospective, and delivery/spoken text remain unconfirmed).',
          confidence: 'verified'
        },
        {
          title: 'A Double-Grandfather Name Bridging Both Maternal Lines',
          text: 'His full name — Joseph Stewart Moag — directly combines maternal grandfather Joseph Baptist Weber with paternal grandfather Stewart Moag! He and wife Helen (née Thorn) raised four children in Evanston: Alicia (Scott) Stahlberg, Peter, Joseph, and late David Moag.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Caveated leads awaiting primary corroboration: (1) Probable U.S. Naval Reserve officer career (File 575017) & 1929 vs. 1930 birth-year tension — U.S. Naval Reserve Registers (NAVPERS 15009) record Joseph S. Moag, File 575017 (pay entry base date May 21, 1953 [for pay purposes, not necessarily commission date], birth year 29 [1929]): July 1, 1955 (p. 515) as LTJG (date of rank Jan. 20, 1955, designator 1107 active-duty TAR line, reg. 065435) and July 1, 1959 (p. 397) promoted to LT (date of rank July 1, 1957, designator 1105 Reserve line outside TAR [alone cannot establish inactive status], reg. 034007; distinct from nearby Joseph Samuel Moak, File 565507). Strong candidate for the Apr. 15, 1954 Daily Calumet (p. 4) notice placing Ensign Joseph S. Moag of 7922 Ingleside in Operation Flag Hoist training on Iwo Jima (distinct from the 1945 battle; 1950 ED 103-948 Sheet 3 places Marie & sons at 7926 Ingleside while Sheet 2 lines 19–23 & callback sheets 71/75 show other families at 7922 Ingleside in April 1950 — no inference about 1954 occupancy). Keep identity probable pending File 575017 orders/commissioning papers because the registers omit middle name, parents, address, and unit, and birth year 1929 conflicts with the 1930 Detroit census (T626 r1067 n816, ED 82-839 sh. 10B l. 53) where infant age appears 2/12 (completed months as of Apr. 1 per 1930 Instructions pp. 26–27 §158 -> Jan. 2–Feb. 1, 1930 inclusive, even though dated Apr. 7; age 20 in Apr. 1950 fits either late 1929 or early 1930). (2) Unresolved Chicago namesake — Effingham Daily News (July 8, 1949, p. 3) names a Chicago Joseph Moag receiving the First Order Franciscan habit at Teutopolis as "Frater Malcolm" (no middle name or family named; receiving the habit does not prove vows or ordination; check Sacred Heart Province records before attributing). (3) Unassigned namesake leads (1985 UIUC folder & 1992–93 Chicago Urban League) — University of Illinois Archives RS 15/42/5 (Afro-American Studies & Research Program Subject File, Box 5, inventory p. 5) indexes a folder "Moag, Joseph S., ‘Affirmative Action and the University of Illinois,’ 1985" with zero text, affiliation, suffix, or signature; likewise, alongside 1992 ERIC ED404411 ("Joseph S. Moag"), two further Chicago Urban League reports thank "Joe Moag" without generational suffix (The Job Seekers, Feb. 1992, ED403343 p. 3; Dispelling Myths, May 1993, ED404413 p. 5) and a July 12, 1993 U.S. House Government Operations hearing (printed 1994, pp. 38–39, 41–42, 44; Suzanne A. Daniel transmittal) cites four League reports by Joseph S. Moag & colleagues plus an omitted Sept. 1992 attachment; because son Joseph S. Moag Jr. shared the identical name and Kellogg affiliation (1993 MBA), leave the 1985 UIUC folder and all four League/House citations unassigned unless cover/letterhead/suffix or staff lists disambiguate father vs. son. (4) Uninspected archival/program, publication & directory leads — Land Economics Vol. 44 (1968, annual index p. 536, Reports and Comments — clearly prints "MOAG, JOSEPH S." despite OCR "Moac") cross-indexes Eugene M. Lerner & Joseph S. Moag’s joint paper "Toward an Improved Decision Framework for Public Utility Regulation" (Aug. 1968, pp. 403–409; DOI 10.2307/3159790; index gives no affiliation or full text, connecting with his 1969 Journal of Finance refs 6–7), while NRRI 93-13 (Nov. 1993, pp. 59 n.1 & 62 n.4, text-only check) cites both that 1968 report and a separate 1969 Michigan State Univ. chapter ("Information Requirements for Regulatory Decisions," Rate of Return Under Regulation, eds. Trebing & Howard, LoC HD2766 .R227, conference Apr. 17–18, 1968 — LoC MARC does not name Moag; confirm p. 195 byline before crediting a presentation); Denise M. Rousseau (Kellogg address) & Robert A. Cooke acknowledge "Joseph Moag" for comments in Journal of Management 10(3) (1984, p. 345, text-only check — no middle initial, role beyond comments, or Moag text); Forsythe, Lundholm & Rietz (Review of Financial Studies 12(3), Fall 1999, pp. 481, 485 n.2 & 518) cite a 1995 Harvard working paper "Away with the Curse" by Valley, J. Moag & Bazerman (distinguishing it from the 4-author "Is Talk Really Cheap?" manuscript lacking Moag — do not assume draft identity with 1998 JEBO without inspecting HBS item 12196); Northwestern Univ. Archives series 12/7/1 (Kellogg Banking Research Center Working Papers, 1970–91, Box 7) indexes Folder 5 (sole-name target: Joseph S. Moag, "Strategic planning in banking: A behavioral science perspective") and Folder 1 (Jacobs, Lerner & Moag on electronic payments); Jack M. Christ’s Leadership Education ’87 report (ERIC ED286398, pp. 63–64) describes Ripon’s Leadership Studies tape archive starting in 1979 (postdating the 1978 conference; no Moag recording established); ASQ 44 (1999, p. 762) cites a 1994 DRRC manuscript "The costs of friendship" (do not equate with the 1999 OBHDP text without comparison); OCR sweeps of May/June 1954 & Aug./Dec. 1955 All Hands returned no Moag/Flag Hoist credit (text-only check); and LoC Chicago white pages (June 1961 p. 1084 col. 5; June 1962 p. 1077 col. 3; June 1963 p. 1064 col. 5; July 1964 p. 1060 col. 2) listing "Jos S. Moag" at 1719 W. Touhy (retaining the line listed at 1645 W. Lunt in June 1958) are now independently bridged to Prof. Joseph S. Moag by the fall 1965 Northwestern Chicagoland Area Alumni Directory (23rd ed., p. 377 — listing "MOAG, Joseph S.; English, G., ’57, Ph.D.; Asst., Professor, Northwestern University, 2046 Sheridan Rd." at "r. 1719 W. Touhy, 60626"; p. 71 selection note allows staff compilation without proving he submitted a questionnaire, and 1957 is his MA year per the 1965 commencement program p. 53).',
      nextLookups: [
        'Inspect Rate of Return Under Regulation (MSU, 1969, LoC HD2766 .R227, pp. 195–204) to confirm the Lerner & Moag byline on "Information Requirements for Regulatory Decisions," compare it with Land Economics 44 (Aug. 1968, pp. 403–409), and check the Apr. 17–18, 1968 conference program for speakers.',
        'Request Northwestern University Archives series 12/7/1 (Kellogg Banking Research Center Working Papers, Box 7, Folder 5 — sole-name paper "Strategic planning in banking: A behavioral science perspective" — and Folder 1 joint payments report) and check whether any 1965 Alumni Directory questionnaire survives.',
        'Inspect University of Illinois Archives RS 15/42/5 Box 5 folder ("Moag, Joseph S., Affirmative Action and the University of Illinois, 1985" — cover/letterhead/suffix) and Chicago Urban League 1992–94 staff rosters to disambiguate Prof. Joseph S. Moag vs. son Joseph S. Moag Jr. across the 1985 folder, ERIC ED404411, ED403343, ED404413, and the July 12, 1993 U.S. House Government Operations hearing.',
        'Query Ripon College Archives (Dean Northrop 2:11/4 folder 3 Riplov & 2:11/3 folder 14 Northrop/Adams correspondence, President Adams 1:3/6 folder 9 UCC, 3:2/4 folder 1 Guest Speakers, 3:2/3 folder 6 Guest Professors 1977–78, College Days 1977–78 shelf 9, and 6:8/2–3 campus publications; collection guide does not name Moag) for confirmation or coverage of the March 30, 1978 keynote.',
        'Request U.S. Naval Reserve commissioning papers/orders under File 575017 (plus Navy Dept. Library 1953–55 assignment directories, missing May/June 1954 & Aug./Dec. 1955 All Hands issues, an original Michigan birth record to resolve 1929 vs. early 1930, and 1953–55 Chicago reverse directories for 7922 vs. 7926 Ingleside), and Sacred Heart Province Franciscan entrance records to verify or rule out the July 1949 Teutopolis namesake (Frater Malcolm).'
      ],
      documents: [
        doc('johnMoagCensus1930'),
        doc('marieMoagCensus1950'),
        doc('profJosephMoagNavy1955'),
        doc('profJosephMoagNavy1959'),
        doc('josephMoagNorthwestern1960'),
        doc('josephMoagWorkshop1966'),
        doc('josephMoagCornish1971'),
        doc('profJosephMoagFuchs1972'),
        doc('josephMoagSherbrooke1974'),
        doc('josephMoagSherbrooke1977'),
        doc('josephMoagRipon1978'),
        doc('josephMoagObit2010')
      ],
      sources: [
        { label: '1930 U.S. Federal Census (Detroit, MI)', url: 'https://www.ancestry.com/' },
        { label: '1930 U.S. Census Enumerator Instructions (pp. 26–27, §158 — Infant Completed-Months Rule, Census.gov)', url: 'https://www2.census.gov/prod2/decennial/documents/1930InstructionstoEnumerators.pdf#page=19' },
        { label: '1950 U.S. Federal Census — Chicago ED 103-948 Sheet 3, 7926 Ingleside Ave. (NARA File 211952 Img 4)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Illinois/43290879-Illinois-211952/43290879-Illinois-211952-0004.jpg' },
        { label: '1950 U.S. Federal Census — Chicago ED 103-948 Sheet 5, Same-Block Swanson Comparison at 7946 Ingleside (NARA File 211952 Img 6)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Illinois/43290879-Illinois-211952/43290879-Illinois-211952-0006.jpg' },
        { label: 'Effingham Daily News — Chicago Namesake Joseph Moag ("Frater Malcolm," July 8, 1949, p. 3, Unresolved Lead)', url: 'https://www.newspapers.com/image/898304708/' },
        { label: 'The Daily Calumet — Ensign Joseph S. Moag at 7922 Ingleside, Operation Flag Hoist (Apr. 15, 1954, p. 4, Probable Lead)', url: 'https://www.newspapers.com/image/755833074/' },
        { label: 'U.S. Naval Reserve Officer Register (July 1, 1955, p. 515 — LTJG Joseph S. Moag, File 575017, Designator 1107, Archive.org)', url: 'https://archive.org/download/registerofcommis1955unit/page/515.jpg' },
        { label: 'U.S. Naval Reserve Officer Register (July 1, 1959, p. 397 — LT Joseph S. Moag, File 575017, Designator 1105, Archive.org)', url: 'https://archive.org/download/registerofcommis1959unit/page/397.jpg' },
        { label: 'Chicago Tribune — Northwestern Business Faculty Appointment (Sept. 25, 1960, p. 23)', url: 'https://www.newspapers.com/image/374686992/' },
        { label: 'Directory Lead: Chicago White Pages — "Jos S. Moag", 1719 W. Touhy (June 1961, p. 1084, LoC usteledirec04869x; Unconfirmed)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04869x/?sp=105' },
        { label: 'Directory Lead: Chicago White Pages — "Jos S. Moag", 1719 W. Touhy (June 1962–July 1964, pp. 1077/1064/1060, LoC usteledirec04868x/04870x/04873x; Unconfirmed)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04868x/?sp=553' },
        { label: 'Northwestern University Chicagoland Area Alumni Directory (23rd Ed., Fall 1965, p. 377 — Joseph S. Moag, English ’57, Ph.D., Asst. Prof. NU, 2046 Sheridan Rd. / 1719 W. Touhy, Archive.org)', url: 'https://archive.org/download/northwesternuniv00nort_1/page/n380.jpg' },
        { label: 'Alton Evening Telegraph — Dr. Joseph Moag Workshop (May 21, 1966, p. A-5)', url: 'https://www.newspapers.com/image/14793083/' },
        { label: 'Journal of Business Communication 3(2) (July 1966, pp. 11–13) — Joseph S. Moag, "Field Logic and Communication" (DOI)', url: 'https://doi.org/10.1177/002194366600300202' },
        { label: 'Journal of Business Communication 4(2) (Nov. 1967, pp. 47–52) — Joseph S. Moag, "Computers, Artificial Languages, and Linguistic Behavior" (SAGE)', url: 'https://journals.sagepub.com/doi/10.1177/002194366700400206' },
        { label: 'The Journal of Finance 22 (1967, p. 543) — Moag, Carleton & Lerner (DOI)', url: 'https://doi.org/10.1111/j.1540-6261.1967.tb00291.x' },
        { label: 'Issue Contents Index: American Finance Association — Journal of Finance Vol. 22 Issue 4 (Dec. 1967, pp. 543–555 — Full Subtitle & First-Author Sequence, Moag, Carleton & Lerner)', url: 'https://afajof.org/issue/volume-22-issue-4/' },
        { label: 'Journal Index: Land Economics Vol. 44 (1968, p. 536 — Lerner & Moag, "Toward an Improved Decision Framework for Public Utility Regulation", Archive.org)', url: 'https://archive.org/download/sim_land-economics_february-november-1968_44_index/sim_land-economics_february-november-1968_44_index.pdf#page=2' },
        { label: 'Book Locator Lead: Library of Congress MARC 69063015 — Rate of Return Under Regulation (MSU, 1969, HD2766 .R227; Confirm p. 195 Byline)', url: 'https://lccn.loc.gov/69063015/marcxml' },
        { label: 'The Journal of Finance 24 (1969, p. 613) — Moag & Lerner (DOI)', url: 'https://doi.org/10.1111/j.1540-6261.1969.tb00386.x' },
        { label: 'Issue Contents Index: American Finance Association — Journal of Finance Vol. 24 Issue 4 (Sept. 1969, pp. 613–621 — Moag & Lerner; Crossref Refs 6–7 Link 1968/1967 Papers)', url: 'https://afajof.org/issue/volume-24-issue-4/' },
        { label: 'Northwestern University Arch — Alan F. Cornish Vita Listing Prof. J. S. Moag (Aug. 1971, p. ii)', url: 'https://arch.library.northwestern.edu/downloads/9s161651q?locale=en#page=4' },
        { label: 'NASA NTRS (NASA-CR-130669) — Eliezer Fuchs Northwestern Ph.D. Dissertation Committee Naming Prof. Joseph Moag (Aug. 1972, p. vi)', url: 'https://ntrs.nasa.gov/api/citations/19730009255/downloads/19730009255.pdf#page=9' },
        { label: 'Finding Aid Index: Northwestern Univ. Archives 12/7/1 Box 7 — Banking Research Center Papers (Folders 1 & 5, Joseph S. Moag)', url: 'https://findingaids.library.northwestern.edu/repositories/6/top_containers/8656' },
        { label: 'Université de Sherbrooke — Faculté d’administration 1974–75 Calendar (Visiting Prof. Joe Moag, p. 21)', url: 'https://www.usherbrooke.ca/registraire/fileadmin/sites/registraire/Annuaires_en_PDF/1970-1980/1974-1975_administration.PDF#page=21' },
        { label: 'Paper & Case-Attribution Index: Northwestern Manpower Manual (1976, ERIC ED138729 — Moag Papers PDF 52–63 & 75–85; Goldring/Rodgers Exhibits Separate)', url: 'https://files.eric.ed.gov/fulltext/ED138729.pdf#page=52' },
        { label: 'Université de Sherbrooke — Faculté d’administration 1977–78 Calendar (MBA & M.Sc. Rosters, pp. 26 & 35)', url: 'https://www.usherbrooke.ca/registraire/fileadmin/sites/registraire/Annuaires_en_PDF/1970-1980/1977-1978_administration.PDF#page=23' },
        { label: 'The Ripon Commonwealth-Press — "Leadership and morals to be topic" Advance Notice (Mar. 16, 1978, p. 8, Winnefox ResCarta)', url: 'https://archives.winnefox.org/ResCarta-Web/iiif/api/image/2/de378f10-e2d7-4bfc-8668-a4763dda7942%252Fwirippl0%252F20220923%252F00010986%252F8/820,1230,5940,2060/max/0/default.jpg' },
        { label: 'The Oshkosh Northwestern — Ripon "Education for Moral Leadership" Keynote Notice (Mar. 17, 1978, p. 10)', url: 'https://www.newspapers.com/image/248041601/' },
        { label: 'The Ripon Commonwealth-Press — "What’s Happening" Conference Calendar (Mar. 30, 1978, p. 2, Winnefox ResCarta)', url: 'https://archives.winnefox.org/ResCarta-Web/iiif/api/image/2/de378f10-e2d7-4bfc-8668-a4763dda7942%252Fwirippl0%252F20220923%252F00010988%252F1/810,1210,3010,2030/max/0/default.jpg' },
        { label: 'The Ripon Commonwealth-Press — "Moral leadership to be focus" RIPLOV Preview (Mar. 30, 1978, p. 7, Winnefox ResCarta)', url: 'https://archives.winnefox.org/ResCarta-Web/iiif/api/image/2/de378f10-e2d7-4bfc-8668-a4763dda7942%252Fwirippl0%252F20220923%252F00010988%252F6/4550,1080,3000,2720/max/0/default.jpg' },
        { label: 'Ripon College Archives Collection Guide (pp. 26, 7–8, 101 — RIPLOV, Northrop/Adams & UCC Folders Locator)', url: 'https://ripon.edu/wp-content/uploads/2024/10/Ripon-College-Archives-Collection-Guide-1.pdf#page=26' },
        { label: 'Ripon College Archives Collection Guide (pp. 36, 58–59, 129 — Guest Speakers & College Days 1977–78 Locator)', url: 'https://ripon.edu/wp-content/uploads/2024/10/Ripon-College-Archives-Collection-Guide-1.pdf#page=36' },
        { label: 'Program Archive Lead: Jack M. Christ — Ripon Leadership Studies Program (1987, ERIC ED286398 pp. 63–64)', url: 'https://files.eric.ed.gov/fulltext/ED286398.pdf#page=60' },
        { label: 'Journal of Management 10(3) (1984, p. 345) — Rousseau & Cooke Acknowledgement of Joseph Moag’s Comments (CiteSeerX Text Check)', url: 'https://citeseerx.ist.psu.edu/document?doi=becf8b4b87bb8ecc96ffbcc73de5226752ebcbd8&repid=rep1&type=pdf#page=1' },
        { label: 'Unresolved Namesake Lead: Univ. of Illinois Archives RS 15/42/5 Box 5 Inventory (p. 5 — "Moag, Joseph S., Affirmative Action and the University of Illinois, 1985"; Father vs. Son Open)', url: 'https://files.archon.library.illinois.edu/uasfa/1542005.pdf#page=5' },
        { label: 'Citation Lead: NRRI Report 93-13 (Nov. 1993, pp. 59 n.1 & 62 n.4 — Citing 1968 Land Economics & 1969 MSU Lerner/Moag Chapter, NARUC)', url: 'https://pubs.naruc.org/pub/FA85D571-DD55-9201-4E18-FE4953D399B4#page=101' },
        { label: 'Working-Paper Lead: Forsythe, Lundholm & Rietz (RFS 12(3), Fall 1999, p. 518 — 1995 Harvard Paper "Away with the Curse", Valley, J. Moag & Bazerman)', url: 'https://www.biz.uiowa.edu/faculty/trietz/papers/flrpaper.pdf#page=38' },
        { label: 'Robert J. Bies — "Interactional (In)Justice" Retrospective on Bies & Moag (1986) (MIT PDF)', url: 'https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Justice/Interactional%28In%29JusticeTheSacredAndTheProfane_Bies.pdf#page=2' },
        { label: 'Valley, Moag & Bazerman (1998) — "A matter of trust," JEBO 34(2), pp. 211–238 (DOI)', url: 'https://doi.org/10.1016/S0167-2681(97)00054-1' },
        { label: 'Valley, Moag & Bazerman (1998) — JEBO 34 p. 211 Author-Posted First Page & ResearchGate Text (p. 233)', url: 'https://www.researchgate.net/publication/222455892_A_Matter_of_Trust_Effects_of_Communication_on_the_Efficiency_and_Distribution_of_Outcomes' },
        { label: 'Kathleen L. McGinn (HBS CV, 2024, p. 5) — Valley, Moag & Bazerman (1998) Listing', url: 'https://www.hbs.edu/ris/Profile%20Files/AcademicVita_McGinn_202501_91f5aec9-c144-445c-9c17-05a5bcd13c88.pdf#page=5' },
        { label: 'Tenbrunsel, Wade-Benzoni, Moag & Bazerman (1999) — OBHDP 80(3), pp. 252–283 (DOI)', url: 'https://doi.org/10.1006/obhd.1999.2861' },
        { label: 'Tenbrunsel, Wade-Benzoni, Moag & Bazerman (1999) — Open Discussion Text, p. 279 (Academia.edu)', url: 'https://www.academia.edu/112861962/The_Negotiation_Matching_Process_Relationships_and_Partner_Selection' },
        { label: 'Bibliography Lead: Jehn, Northcraft & Neale (ASQ 44, Dec. 1999, p. 762 — 1994 DRRC Manuscript "The costs of friendship", MIT PDF)', url: 'https://web.mit.edu/cortiz/www/Diversity/Jehn%20et%20al%201999.pdf#page=23' },
        { label: 'EuropePMC / MEDLINE 10579965 — The Negotiation Matching Process (1999 Abstract)', url: 'https://europepmc.org/article/MED/10579965' },
        { label: 'Visiting-Faculty Lead: Deborah J. Pembleton (Univ. of Minnesota Ph.D., May 2011, pp. 222–223 & 292/295 — Sasin Bangkok 1983–90 & 1992)', url: 'https://conservancy.umn.edu/server/api/core/bitstreams/d2370155-67ec-4b95-8ba3-0663389d2cb5/content#page=241' },
        { label: 'Chicago Tribune — Prof. Joseph S. Moag Obituary (Oct. 31, 2010, Sec. 1, p. 32)', url: 'https://www.newspapers.com/image/233325682/' },
        { label: 'Chicago Tribune (Legacy.com) — Nov. 2010 Kellogg Colleagues’ Tributes (MORS Chair & Bangkok)', url: 'https://www.legacy.com/us/obituaries/chicagotribune/name/joseph-moag-obituary?id=2797312' },
        { label: 'ERIC ED403343 — Chicago Urban League "The Job Seekers" (Feb. 1992, p. 3, Joe Moag Unassigned Lead)', url: 'https://files.eric.ed.gov/fulltext/ED403343.pdf#page=3' },
        { label: 'ERIC ED404411 — 1992 Chicago Urban League Report (Joseph S. Moag, Father vs. Son Unassigned Lead)', url: 'https://files.eric.ed.gov/fulltext/ED404411.pdf#page=3' },
        { label: 'ERIC ED404413 — Chicago Urban League "Dispelling Myths" (May 1993, p. 5, Joe Moag Unassigned Lead)', url: 'https://files.eric.ed.gov/fulltext/ED404413.pdf#page=5' },
        { label: 'Unassigned Lead: U.S. House Gov’t Operations Hearing (July 12, 1993, pp. 38–44 — Four Chicago Urban League Reports by Joseph S. Moag, GovInfo)', url: 'https://www.govinfo.gov/content/pkg/GOVPUB-Y1_2-a4247a32cb1a32119af7220be9029f6c/pdf/GOVPUB-Y1_2-a4247a32cb1a32119af7220be9029f6c.pdf#page=48' },
        { label: 'Haben Funeral Home — Joseph S. "Joe" Moag Jr. Obituary (Dec. 2023)', url: 'https://www.habenfuneral.com/' }
      ]
    },
    {
      id: 'james-moag',
      name: 'James R. Moag',
      nicknames: ['Jim'],
      dates: 'b. c. 1933–1934',
      birthYear: 1934,
      birthPlace: 'Michigan',
      branch: 'moag',
      generation: 2,
      status: 'verified',
      tagline: 'Vice President (Systems Development) at Leo Burnett Advertising who met his wife of 63 years at the agency',
      summary:
        'Younger brother of John A. Moag Sr. and Prof. Joseph Stewart Moag (enumerated as James R., age 16, on the 1950 Ingleside Ave. Census and named as "James (Linda) Moag" in Joseph’s 2010 Chicago Tribune obituary). Elected Vice President (Manager of Systems Development) at Leo Burnett, U.S.A., Chicago in May 1982 (after a 25+ year career there) and settled in Northbrook, Illinois, with wife Linda (married 63 years, 1962–2025) and sons Andrew and Christopher.',
      tidbits: [
        {
          title: 'Vice President (Systems Development) & 63-Year Romance at Leo Burnett Advertising',
          text: 'Elected Vice President at Chicago advertising powerhouse Leo Burnett, U.S.A. in May 1982 (Chicago Tribune, May 20, 1982); Broadcasting magazine’s May 31, 1982 "Fates & Fortunes" column (p. 83) specifies his role as Manager of Systems Development among three new VPs (alongside media computer systems director Robert Blumer and associate creative director Linda Reynolds). Per wife Linda Marie (née Volkers) Moag’s Nov. 9, 2025 Chicago Tribune obituary, they met while both worked at Leo Burnett and were married for 63 years.',
          confidence: 'verified'
        },
        {
          title: 'Echoing His Father’s Middle Name',
          text: 'James and Linda named their first son Andrew Moag — echoing James’s father, John Andrew "Jack" Moag (1900–1937).',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('jamesMoagLeoBurnett1982'),
        doc('jamesMoagLindaObit2025')
      ],
      sources: [
        { label: 'Chicago Tribune — Elected VP, Leo Burnett Co. (May 20, 1982, Sec. 2, p. 5)', url: 'https://www.newspapers.com/image/387906447/' },
        { label: 'Broadcasting Magazine — "Fates & Fortunes": James Moag, Manager of Systems Development, Leo Burnett U.S.A. (May 31, 1982, p. 83)', url: 'https://www.worldradiohistory.com/Archive-All-BC/Broadcasting-Magazine/BC-1982/BC-1982-05-31.pdf#page=83' },
        { label: 'Chicago Tribune — Linda M. Moag Obituary (Nov. 9, 2025, Sec. 1, p. 21)', url: 'https://www.newspapers.com/image/1270899336/' },
        { label: 'Chicago Tribune — Prof. Joseph S. Moag Obituary (Oct. 31, 2010, Sec. 1, p. 32)', url: 'https://www.newspapers.com/image/233325682/' }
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
      tagline: 'Detroit salesman and World War I veteran in the 1930 census',
      summary:
        'The Detroit birth register lists John A. Moag on March 11, 1900. Jack A. Moag married Beatrice A. Flemming in 1923. The 1930 census lists John A. with wife Marie and son Joseph. A 1937 Alabama death index entry needs comparison with the original certificate.',
      tidbits: [
        {
          title: 'World War I Veteran ("In War Against Germany") & 1919 VA Master Index',
          text: 'The 1923 marriage return (#251023, original-resolution scan) bears the notation “In war against Germany,” and the 1930 census records veteran status as Yes, WW. Reciprocal U.S. Veterans Administration Master Index entries under both John Andrew Moag and Jack Andrew Moag (born Mar. 11, 1900, Detroit) list a Military Date of March 10, 1919 — corroborating both names and WWI service, though the original NARA RG 15 card (NAID 76193916) is needed to confirm whether that date marks enlistment, discharge, or another event.',
          confidence: 'verified'
        },
        {
          title: 'Two documented households',
          text: 'Enumerated as a 19-year-old publishing-company clerk in his parents’ Chandler Ave. home in 1920, Jack signed as informant on Beatrice’s 1927 death record. By 1930 John and Marie were living at 13415 Lauder with Joseph, age three months. Their marriage date requires a separate record.',
          confidence: 'verified'
        },
        {
          title: 'Alabama certificate pending inspection',
          text: 'FamilySearch index JDTM-3XS (cert #22354, Batch B01990-3) lists John A. Moag (age 37, salesman, married, res. Birmingham, d. 1937 Tuscaloosa, burial Detroit, parents Stewart Moag & Mary Clancy) with spouse Alice S. Moag — differing from Marie J. in 1930 and omitting middle name expansion as well as month/day in the displayed summary. Do not infer remarriage or equate Alice S. and Marie J. until the original certificate is inspected.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-ulster', 'dna-scotland', 'dna-wales', 'dna-munster'],
      chartNotes:
        'Birth and Detroit family records (1900–1930 censuses, 1923 return #251023, 1919 VA Master Index) are on file. 1900–1920 Detroit federal Soundex/Miracode indexes & 1910 schedule review (derived from existing schedules; no new signature): 1900 Soundex M200 (T1052 r140 n2086) reads Stuart at 148 Linden (Dec. 1873 / 26 / Na; Mary Mar. 1876; John Mar. 1900); 1910 Miracode M200 (T1268 r137 n278, 093 0021 0123 = family 123, not dwelling 108) indexes Stewart 38, Mary 36, John 10, Edwin 3 & Ann Clancy SIL (unclear age/NR), whereas the original 1910 schedule (T624 r679 n1148, ED 21 sh. 6B lines 70–74, 101 Leicester Ct.) shows apparent O F H (owned free of mortgage — per 1910 Instructions §§186–190 recorded on head without naming title holder) and Ann Clancy age 30, Michigan, laboratory finisher; and 1920 Soundex M200 (M1568 r159 n1963, Chandler Ave.) shows stacked words consistent with "fathers Papers" (Stewart 48, Mary 45, Jack 19, Edwin 13, Anna Clancy 36; no naturalization year). 1930 Detroit census occupational-code check (ED 82-839 Sheet 10B line 51, 13415 Lauder Ave. — note dwelling 37 recurs for family 40 Moag & family 41 Healy): federal 1930 Classified Index of Occupations (pp. 6, 9 & 178; classification guide only, NOT a personal record) decodes apparent code 45 90 beside "Salesman" and industry reading "Legal supplies" as 45 = Salesmen or saleswomen (distinct from 42 commercial travelers & 44 sales agents) in 90 = nonautomobile wholesale and retail trade (excluding dealers/laborers in coal & lumber yards) — identifies neither employer, specific merchandise, nor sales territory (and 1933 Detroit Law Directory hits belong to brother Edwin at Bernstein & Bernstein — do NOT assign to John). 1897 Sanborn Detroit map check (Vol. 2 Sheet 54, Block 2, LoC — map only, no occupants proved): places single dwelling 148 on the north side of Linden bet. 14th & 15th opposite the alley rear of 738 Fifteenth (with adjacent 740 & 742 matching the census order), strongly supporting the reading "148 Linden" for infant John’s 1900 household (ED 114 sh. 3A lines 6–8). Death details and the competing spouse entry ("Alice S. Moag") are provisional pending inspection of Alabama certificate 22354. Birmingham negative & scope checks (none proves non-residence or marital status): five consecutive Library of Congress Birmingham telephone directories (Mar. 1936 p. 83, Dec. 1936 p. 87, June 1937 p. 90, Dec. 1937 p. 92, June 1938 p. 92; LoC usteledirec00047 & usteledirec00115) show NO Moag listing (John, Jack, J. A., or Alice) between Mizerany/Moates and Mobbs (listed subscribers only); Birmingham Public Library’s digitized probate inventory spans 1852–1936 (Boxes 1–637; scope check only, does not exclude a 1937 estate) and its city-directory guide notes a 1936 gap (check 1935, 1937 & 1938 directories). Exclude Archive.org’s mislabeled "directorycityofdetroit1937" (actually 1837 on PDF p. 2). Unconfirmed Detroit Free Press namesake leads lacking middle initial or address: Dec. 7, 1924 (p. 80 — "Jack Moag" first of four on the dance committee for Epsilon Alpha Chapter of Pi Psi’s ball at the Book-Cadillac Hotel) and Sept. 14, 1928 (p. 17 — 7:50 p.m. slot for "Jack Moag" on Detroit radio station WAFD 1300 Kc.). Station-check leads for WAFD (NO Moag named): Radio Listeners’ Guide and Call Book (Summer 1928, p. 23) places WAFD at Charlotte St. & Woodward Ave., Detroit, operated by Albert B. Parfet Co. (100W, 230.6m, 1300 kc., dividing time with WRAV — matching the clipping’s 1300 kc.); Radio Digest Illustrated (Vol. XXIII No. 2 Mar. 1928 p. 78 & No. 3 Oct. 1928 p. 91) confirms Parfet Co., announcer Owen F. Uridge, founded Jan. 1925, and 1300 kc. retained in parentheses beside 1420 kc., while No. 6 (Oct. 1929, "WJR Four Years Old," pp. 55–56) states Uridge joined WJR after WAFD folded in July 1929 — conflicting with the same Oct. 1929 issue’s printed log on p. 89 still listing WAFD at 1500 kc. (showing directory lag).',
      nextLookups: [
        '[FSC/Affiliate Lookup] View scanned Sept. 3, 1937 Alabama Certificate of Death (FHL Film 1908557, DGS 004198745, Image 2762, Cert #22354, ARK https://www.familysearch.org/ark:/61903/1:1:JDTM-3XS) for exact date, cause of death, hospital, informant, and Alice S. Moag details, and check 1935, 1937 & 1938 Birmingham city directories (1936 has a known gap) plus Jefferson County Probate M-index (1868–1937) & administrators record (1870–1948) for late 1937/1938.',
        'Obtain the original VA Master Index card (NARA RG 15, NAID 76193916, Military Date Mar. 10, 1919) for unit and service dates, and check both the 1923 Michigan veterans questionnaires (FamilySearch 3007553) and Michigan WWI state bonus service card reverse under John Andrew & Jack Andrew Moag (no assumption either was filed).',
        'Request the July 10, 1923 marriage entry from Archdiocese of Detroit closed-parish records for former St. Patrick / Cathedral of SS. Peter & Paul (John R. & Adelaide, where officiant Fr. John J. Hunt served in 1923; DPL BHC 1286 Reel 84 ends 1911 and Reel 88 covers the separate Jesuit SS. Peter & Paul parish only).',
        'Check 1924 Pi Psi / Book-Cadillac society notes and Albert B. Parfet Co.’s Sept. 14, 1928 WAFD station logs / Owen F. Uridge program papers to test whether those Detroit "Jack Moag" leads refer to John Andrew Moag.'
      ],
      documents: [
        doc('johnMoagBirth1900'),
        doc('stewartMoagCensus1900'),
        doc('stewartMoagCensus1910'),
        doc('stewartMoagCensus1920'),
        doc('moagFlemmingMarriage1923'),
        doc('stewartMoagObit1926'),
        doc('beatriceDeath1927'),
        doc('johnMoagCensus1930'),
        doc('johnMoagKofC1931'),
        doc('maryClancyObit1954')
      ],
      sources: [
        { label: 'Michigan Birth Register #4615 (Mar. 11, 1900, Detroit, MI)', url: 'https://www.ancestry.com/' },
        { label: '1900 U.S. Federal Census — Stuart, Mary & Infant John Moag (Detroit, Archive.org)', url: 'https://archive.org/download/12thcensusofpopu751unit/page/n359.jpg' },
        { label: 'Census Index: 1900 Michigan Soundex M200 — Stuart, Mary & John Moag at 148 Linden (T1052 r140 n2086, Archive.org)', url: 'https://archive.org/download/soundex1900mi140/page/n2086.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 2 Sheet 54 (1897 — 148 Linden at Alley East of 15th, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189702/03985_02_1897-0054.jp2' },
        { label: '1910 U.S. Federal Census — Stewart & Mary Moag at 101 Leicester Ct., O F H & Ann Clancy (T624 r679 n1148, Archive.org)', url: 'https://archive.org/details/13thcensus1910po679unit/page/n1148/mode/1up' },
        { label: 'Census Index: 1910 Michigan Miracode M200 — Stewart, Mary, John, Edwin & Ann Clancy SIL (T1268 r137 n278, Archive.org)', url: 'https://archive.org/download/soundex1910mi137/page/n278.jpg' },
        { label: '1920 U.S. Federal Census — Stewart & Mary Moag Household with Jack (Detroit, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu805unit/page/n69.jpg' },
        { label: 'Census Index: 1920 Michigan Soundex M200 — Stewart Moag, Chandler Ave. & Citizenship Entry (M1568 r159 n1963, Archive.org)', url: 'https://archive.org/download/soundex1920mi159/page/n1963.jpg' },
        { label: 'Michigan Marriage Return #251023 — Jack A. Moog [Moag] & Beatrice A. Flemming (July 10, 1923)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342238-00201' },
        { label: 'Detroit Free Press — Pi Psi Dance Committee ("Jack Moag", Dec. 7, 1924, p. 80, Unconfirmed Lead)', url: 'https://www.newspapers.com/image/97563526/' },
        { label: 'Detroit Free Press — WAFD Radio Schedule ("Jack Moag", Sept. 14, 1928, p. 17, Unconfirmed Lead)', url: 'https://www.newspapers.com/image/97630733/' },
        { label: 'Station Context Lead: Radio Listeners’ Guide and Call Book (Summer 1928, p. 23 — WAFD Detroit, Albert B. Parfet Co., 1300 kc.; No Moag Named, WorldRadioHistory)', url: 'https://www.worldradiohistory.com/Archive-Radio-Listeners-Guide/Radio-Listeners-Guide-1928-Summer.pdf#page=25' },
        { label: 'Station Context Lead: Radio Digest Illustrated Vol. XXIII (Mar. 1928 p. 78, Oct. 1928 p. 91 & Oct. 1929 pp. 55–56, 89 — WAFD, Parfet Co. & Owen F. Uridge; No Moag Named, Archive.org)', url: 'https://archive.org/download/radiodigest1928123radi/radiodigest1928123radi.pdf#page=84' },
        { label: 'U.S. Veterans Administration Master Index — John Andrew / Jack Andrew Moag (Mar. 10, 1919, NARA RG 15)', url: 'https://www.familysearch.org/' },
        { label: 'Detroit Free Press — Father Stewart Moag Death Notice (Sept. 13, 1926, p. 20)', url: 'https://www.newspapers.com/image/97459759/?article=92964648-280d-4e33-96bd-27e95f512d3e' },
        { label: 'Federal Reference Guide: 1930 Census Classified Index of Occupations (pp. 6, 9 & 178 — Decoding Code 4590 on ED 82-839 sh. 10B, Census.gov)', url: 'https://www2.census.gov/library/publications/decennial/1930/occupation-indexes/occupation-index-class.pdf#page=6' },
        { label: 'The Detroit News — Dearborn K. of C. Portrait Photo of Jack Moag (Feb. 8, 1931, p. 48)', url: 'https://www.newspapers.com/image/1379047640/' },
        { label: 'Negative Telephone Check: Birmingham Telephone Directories (Mar. 1936–June 1938 — No Moag Listed, LoC usteledirec00047 & 00115)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec00047/?sp=326' },
        { label: 'Detroit Free Press — Mother Mary Ann Moag Obituary (Sept. 13, 1954, p. 32)', url: 'https://www.newspapers.com/image/98298987/?article=d8fc0b83-ad33-4dad-bad6-b31b6f39aa3c' },
        { label: 'Alabama Deaths, 1908–1974 — John A. Moag, Cert #22354 (FamilySearch ARK)', url: 'https://www.familysearch.org/ark:/61903/1:1:JDTM-3XS' }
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
      tagline: 'Beatrice Annette Moag, Detroit, 1902–1927',
      summary:
        'Beatrice married Jack A. Moag on July 10, 1923. Wayne County birth return #1896, the 1920 Detroit census (421 Brooklyn Ave., age 17 student), and her 1927 death certificate confirm July 29, 1902 in Detroit, parents Albert W. Flemming and Ida Deimel, and death from pulmonary tuberculosis on April 21, 1927.',
      tidbits: [
        {
          title: 'Conflicting 1902 Birth Returns Resolved in Favor of Albert W. Flemming',
          text: 'Wayne County recorded Beatrice’s July 29, 1902 birth twice four days apart in April 1903: entry #1846 (p. 124, Apr. 14) names father "Arthur W. Fleming, decorator," while entry #1896 (p. 127, Apr. 18) names "Albert Fleming, paper hanger." The June 29, 1899 Detroit marriage (#28422, A. W. Flemming, decorator, s/o C. Flemming & Margaret Puhl × Ida E. Deimel, d/o A. Deimel & Catherine Grenier) and the 1900 & 1920 censuses at 421 Brooklyn Ave. consistently establish Albert W. Flemming as her father.',
          confidence: 'verified'
        },
        {
          title: 'Pulmonary tuberculosis on the death certificate',
          text: 'The physician recorded two years and two months of illness and a sputum examination. The certificate names Jack A. Moag as informant and records no operation or autopsy.',
          confidence: 'verified'
        },
        {
          title: 'Mount Olivet Cemetery Family Ties',
          text: 'The certificate gives April 25 for burial at Mt. Olivet. It does not identify a shared plot.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        '1923 Detroit wedding parish disambiguation: Official Catholic Directory (1923, pp. 335 & 337) places wedding officiant Rev. John J. Hunt at the Cathedral of SS. Peter & Paul / former St. Patrick parish (John R. & Adelaide), distinct from the Jesuit SS. Peter & Paul church (Jefferson & St. Antoine). Because DPL Burton Historical Collection BHC 1286 St. Patrick marriage Reel 84 ends in 1911 (while Reel 88 1914–30 covers only the Jesuit parish), a July 10, 1923 sacramental entry must be requested from Archdiocese of Detroit closed-parish archives (officiant’s assignment alone does not prove wedding venue). Detroit address cross-reference & collateral radio-callbook audit (1923–29 — NO Beatrice entry, do NOT collapse younger brother Albert E. into father Albert W., assume 2813 Brooklyn was Beatrice’s post-marriage address, or attribute radio activity to her): Detroit DPW’s Old and New House Numbers (effective Jan. 1, 1921, p. 16) shows old 421 Brooklyn Ave. (matching the 1910 & 1920 Flemming households) was renumbered to 2813 Brooklyn Ave. (address table only). U.S. Department of Commerce Eighth District Amateur Radio Callbooks (1923–29) and The Wireless Age (June 1924, p. 96) trace station 8UI/W8UI at 2813 Brooklyn Ave. to plausible sibling Albert E. Flemming while proving the call sign alone misleads before 1924 and after 1928: June 30, 1923 (p. 227) EXCLUSION — 8UI held by The Radiofone Corporation, 5680 Twelfth St. (180W); June 30, 1924 (pp. 207 & 212) — 8UI Albert E. / Albert Edward Flemming, 2813 Brooklyn (100W); June 30, 1925 (pp. 202 & 206) — 8UI Albert E. Flemming (40W), while owner index p. 206 prints "Fleming, Albert Edwin" (retain discrepancy); June 30, 1926 (p. 203) & June 30, 1927 (p. 217) — 8UI Albert Edward Flemming, 2813 Brooklyn (40W); June 30, 1928 (p. 234, bound in 1927 IA scan #page=308) — W8UI "Albert E. Fleming" [one m], 2813 Brooklyn (20W); and June 30, 1929 (p. 236, bound #page=648) EXCLUSION — W8UI reassigned to Bud R. Bates, 4852 Woodward Ave. Useful for neighborhood directory searches without linking to the Sept. 1928 WAFD Jack Moag lead.',
      nextLookups: [
        'Request the July 10, 1923 Moag–Flemming sacramental marriage entry via Archdiocese of Detroit closed-parish records for St. Patrick / Cathedral of SS. Peter & Paul (John R. & Adelaide; DPL BHC 1286 Reel 84 ends 1911).',
        'Search 1921–23 Detroit city directories, neighborhood parish registers, and Detroit newspapers under renumbered 2813 Brooklyn Ave. (formerly 421 Brooklyn Ave.), and check original 1924–28 Commerce Dept. radio license applications for 2813 Brooklyn to resolve brother Albert Edward vs. Albert Edwin Flemming.'
      ],
      documents: [
        doc('beatriceFlemmingBirth1902'),
        doc('beatriceFlemmingCensus1920'),
        doc('moagFlemmingMarriage1923'),
        doc('beatriceDeath1927'),
        doc('beatriceFlemmingObit1927')
      ],
      sources: [
        { label: 'Michigan Birth Return #1896 — Beatrice Fleming, father Albert (July 29, 1902, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/62374/images/i2283858-00078' },
        { label: '1920 U.S. Federal Census — Albert W. & Ida Flemming with Beatrice (421 Brooklyn Ave., Archive.org)', url: 'https://archive.org/download/14thcensusofpopu806unit/page/n264.jpg' },
        { label: 'Address Index: Detroit DPW Old and New House Numbers (Effective Jan. 1, 1921, p. 16 — 421 -> 2813 Brooklyn Ave.)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=29' },
        { label: 'Call-Sign Exclusion Lead: U.S. Commerce Amateur Radio Callbook (June 30, 1923, p. 227 — 8UI Held by Radiofone Corp., Not Flemming, Archive.org)', url: 'https://archive.org/download/1923_Amateur_Callbook/Amateur_Radio_Stations_of_the_US_June_1923.pdf#page=3' },
        { label: 'Collateral Lead: The Wireless Age (June 1924, p. 96 — Brother Albert E. Flemming, 8 UI, 2813 Brooklyn Ave., Detroit)', url: 'https://www.worldradiohistory.com/Archive-Wireless-Age/Wireless-Age-1924-06.pdf#page=98' },
        { label: 'Collateral Lead: U.S. Commerce Amateur Radio Callbook (June 30, 1924, pp. 207 & 212 — 8UI Albert Edward Flemming, 2813 Brooklyn, Archive.org)', url: 'https://archive.org/download/1924_Amateur_Callbook/Amateur_Radio_Stations_of_the_US_June_1924.pdf#page=1' },
        { label: 'Collateral Lead: U.S. Commerce Amateur Radio Callbook (June 30, 1925, pp. 202 & 206 — 8UI Albert E. Flemming / Index "Albert Edwin Fleming", Archive.org)', url: 'https://archive.org/download/1925_Amateur_Callbook/Amateur_Radio_Stations_of_the_US_June_1925.pdf#page=1' },
        { label: 'Collateral Lead: U.S. Commerce Amateur Radio Callbook (June 30, 1926, p. 203 — 8UI Albert Edward Flemming, 2813 Brooklyn, Archive.org)', url: 'https://archive.org/download/1926_Amateur_Callbook/Amateur_Radio_Stations_of_the_US_June_1926.pdf#page=1' },
        { label: 'Collateral Lead: U.S. Commerce Amateur Radio Callbook (June 30, 1927, p. 217 — 8UI Albert Edward Flemming, 2813 Brooklyn, Archive.org)', url: 'https://archive.org/download/1927_Amateur_Callbook/Amateur_Radio_Stations_of_the_US_June_1927.pdf#page=1' },
        { label: 'Collateral Lead: U.S. Commerce Amateur Radio Callbook (June 30, 1928, p. 234 — W8UI "Albert E. Fleming", 2813 Brooklyn, Bound in 1927 IA Scan)', url: 'https://archive.org/download/1927_Amateur_Callbook/Amateur_Radio_Stations_of_the_US_June_1927.pdf#page=308' },
        { label: 'Call-Sign Exclusion Lead: U.S. Commerce Amateur Radio Callbook (June 30, 1929, p. 236 — W8UI Reassigned to Bud R. Bates, Bound in 1927 IA Scan)', url: 'https://archive.org/download/1927_Amateur_Callbook/Amateur_Radio_Stations_of_the_US_June_1927.pdf#page=648' },
        { label: 'Michigan Marriage Return #251023 — Jack A. Moog [Moag] & Beatrice A. Flemming (July 10, 1923)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342238-00201' },
        { label: 'Official Catholic Directory (1923, pp. 335 & 337) — Rev. John J. Hunt & Two Detroit SS. Peter & Paul Churches', url: 'https://archive.org/download/officialcatholic1923unse/page/335.jpg' },
        { label: 'Detroit Public Library BHC 1286 — Archdiocese of Detroit Register Reel Index (pp. 50 & 53)', url: 'https://d2qp1eesgvzzix.cloudfront.net/uploads/forms/Index-of-Roman-Catholic-Church-Records-from-Archdiocese-of-Detroit.pdf#page=50' },
        { label: 'The Detroit News — Beatrice (Flemming) Moag Death Notice (Apr. 22, 1927, p. 52)', url: 'https://www.newspapers.com/image/1378899210/' },
        { label: 'Michigan Certificate of Death, File #58281495 (Apr. 21, 1927, Detroit)', url: 'https://www.ancestry.com/' },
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
      tagline: 'Detroit federal-court attorney (U of Detroit LL.B. ’29, Bernstein & Bernstein) — younger brother of Jack Moag',
      summary:
        'Verified younger brother of John Andrew "Jack" Moag, born December 2, 1906 at 101 Leicester Court, Detroit (Michigan Birth Certificate #7355, recording him as Mary Clancy’s third child with two living after infant sister Dorothy Marie’s Feb. 1906 death). Graduated in law from the University of Detroit (LL.B., 1929 Tower yearbook), married investigator Catherine Walsh (1909–1960, d/o John R. Walsh & Nora Condon) on May 9, 1935 at Christ the King Parish, practiced law in Detroit at Bernstein & Bernstein (1634 National Bank Building), and died March 18, 1994 in Livonia (burial Mount Olivet Cemetery).',
      tidbits: [
        {
          title: 'University of Detroit Law School (1927–29) & Appellate/Federal Court Counsel (Bernstein & Bernstein)',
          text: 'Tracked from freshman year to graduation in the University of Detroit’s Tower yearbooks: the 1927 Jubilee Tower names "Edwin S. Moag" in the Freshman Day Law group photograph (p. 156 — 5th of 9 in the last caption group between H. R. Hughes and Rodolphe E. Roulier, making the central front-row figure probable across the 7/7/8/9 rows while preserving the caption’s duplicate printed "Third Row" heading as a warning) and lists "Edwin Moag" in Sigma Kappa Phi Alpha Chapter (p. 200, among members absent from the p. 201 portrait; neither the Savoy Hotel Feb. 19 initiation nor semiannual directory establishes Edwin’s initiation date), preceding his senior portrait in the 1929 Tower (p. 61: "Edwin Stewart Moag, LL.B.", Delta Theta Phi; Sigma Kappa Phi). Enumerated as a Detroit law-office lawyer in 1940 (12265 Washburn) and 1950 (16840 Littlefield), his Oct. 1940 WWII Draft Card records employment at Bernstein & Bernstein (1634 National Bank Bldg.), with whom he appeared of counsel in at least six Michigan Supreme Court appeals (1948–65) — including Sborow v. Workmen’s Circle Educational Centre, 337 Mich. 214–218 (decided June 22, 1953, p. 215: "Bernstein & Bernstein (Edwin S. Moag, of counsel), for plaintiffs") — as well as federal court before Judge Theodore Levin in Willard King, Jr. v. Chrysler Corporation (E.D. Mich., March 1957).',
          confidence: 'verified'
        },
        {
          title: 'Jan. 7, 1933 Detroit Abduction & Robbery Report (Detroit News)',
          text: 'The Detroit News reported on Jan. 8 (p. 2) and Jan. 9, 1933 (p. 8) that two armed men forced Detroit attorney Edwin S. Moag into a car at Fort and St. Antoine on Saturday night (Jan. 7) and robbed him near Woodbridge and Beaubien. The two consecutive-day reports disagree on details — Jan. 8 gives his address as 1927 Longfellow Ave. and loss as $4.25, while Jan. 9 gives 1927 Burlingame Ave. and loss as $4 and a watch (no direct quote attributed to Edwin; check police report or directory to reconcile). The Detroit News (May 10, 1935, p. 41) also separately printed his marriage license as "Ed. Moag 28, Catherine Walsh 26."',
          confidence: 'verified'
        },
        {
          title: '1906 Birth Certificate Resolves Family Birth Order; 1935 Christ the King Marriage',
          text: 'Edwin’s Dec. 2, 1906 birth certificate (#7355) documents him as child #3 with 2 living — accounting for infant sister Dorothy Marie Moag (Jan. 14 – Feb. 18, 1906). Wayne County Marriage Certificate #455826 confirms his May 9, 1935 wedding to Catherine Walsh (noting Illinois birthplace vs. Iowa on 1940/1950 censuses) officiated by Rev. F. J. Delaney. Daughter Maureen "Mo" Moag (d. July 11, 2016) taught in Livonia Public Schools for 40 years.',
          confidence: 'verified'
        },
        {
          title: 'Oct. 1943 Detroit Notarization of Aunt Mary Louise & Aunt Margaret’s Delayed Births',
          text: 'Ontario delayed birth declaration #901596 for paternal aunt Mary Louise Moag (sworn in Detroit in Oct. 1943 by great-aunt Louisa Brooks; filed May 2, 1944) carries Wayne County Circuit Court Notarial Acknowledgment No. B 224028 (Oct. 30, 1943) explicitly certifying Notary Public "EDWIN S. MOAG," with his handwritten signature "Ed S. Moag" (commission expiring Jan. 26, 1946) visible on the lifted second frame. A companion Oct. 6, 1943 Detroit declaration for paternal aunt Margaret Moag (#901699, same Jan. 1946 expiry and May 2, 1944 stamp) shows closely matching notarial handwriting (strong comparison, though without a printed clerk expansion). The notary attests execution only, not the birth facts or authorship.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        '1910 & 1920 Detroit federal Soundex/Miracode & 1910 schedule checks (derived from existing schedules; no autograph): 1910 Miracode M200 (T1268 r137 n278, family 123) lists Edwin age 3 with Stewart 38, Mary 36, John 10 & Ann Clancy SIL, while the original 1910 schedule (T624 r679 n1148, ED 21 sh. 6B lines 70–74, 101 Leicester Ct.) shows apparent O F H (owned free of mortgage — no named title holder) and Ann age 30; 1920 Soundex M200 (M1568 r159 n1963, Chandler Ave.) lists Edwin 13 with Stewart’s stacked "fathers Papers" citizenship note. 1933 robbery street-address check: 1930 Detroit census T626-1040 confirms 1927 Burlingame exists on ED 82-221 sh. 38A (n110; no Moag/LaMere yet in Apr. 1930) while 1927 Longfellow is absent between 1941 and 1925 on ED 82-220 sh. 9B (n19) — favoring the Jan. 9, 1933 Burlingame address as a directory target over Jan. 8 Longfellow. Appellate reporter audit (Caselaw Access Project screen across 643 volumes, 91,150 decisions — Mich. Reports 265–448, Mich. Appeals 1–208, F. Supp. 1–251; OCR may miss names): recovered Sborow v. Workmen’s Circle Educational Centre, 337 Mich. 214–218 (Docket 67, Calendar 43,828; decided June 22, 1953; p. 215 prints "Edwin S. Moag, of counsel" despite OCR "8"; Justice Sharpe’s opinion supplies no Moag signature, brief, or personal attribution for pp. 216–217 trial questions) alongside five other Michigan Supreme Court appearances with Bernstein & Bernstein (Yampolsky 320 Mich. 647 [1948, Dkt. 64 / Cal. 43,723, plaintiff], Scott 336 Mich. 532 [1953, Dkt. 16 / Cal. 45,536, plaintiff], Potter 355 Mich. 328 [1959, Dkt. 7 / Cal. 47,751, plaintiff], Kroll 374 Mich. 364 [1965, Dkt. 49,972 / Cal. 32, defendant], Black 375 Mich. 353 [1965, Dkt. 50,384 / Cal. 30, plaintiff]; exclude Lau in 304 Mich., another attorney).',
      nextLookups: [
        'Search Michigan Supreme Court Records & Briefs (Wayne State / LLMC Digital / Google Books) for signed briefs or certificates of service by Edwin S. Moag across his six reported appeals (Yampolsky 320 Mich. 647 [Cal. 43,723], Scott 336 Mich. 532 [Cal. 45,536], Sborow 337 Mich. 214 [Cal. 43,828], Potter 355 Mich. 328 [Cal. 47,751], Kroll 374 Mich. 364 [Dkt. 49,972], Black 375 Mich. 353 [Dkt. 50,384]), and inspect NARA Chicago U.S. District Court (Detroit) Civil Action 15597 (King v. Chrysler Corp., Mar. 14, 1957; docket series 7489318, case files 587749 / 7479853) for signed federal pleadings.'
      ],
      documents: [
        doc('edwinMoagBirth1906'),
        doc('stewartMoagCensus1910'),
        doc('stewartMoagCensus1920'),
        doc('stewartMoagObit1926'),
        doc('edwinMoagYearbook1927'),
        doc('edwinMoagYearbook1929'),
        doc('edwinMoagMarriageCert1935'),
        doc('edwinMoagMarriage1935'),
        doc('edwinMoagCensus1940'),
        doc('edwinMoagDraft1940'),
        doc('maryLouiseMoagDelayedBirth1943'),
        doc('edwinMoagSborow1953'),
        doc('maryClancyObit1954'),
        doc('edwinMoagCatherineObit1960'),
        doc('edwinMoagObit1994')
      ],
      sources: [
        { label: 'Michigan Certificate of Birth #7355 — Edwin Stewart Moag (Dec. 2, 1906, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/62374/images/62374_da9e8f97_0167-00125' },
        { label: '1910 U.S. Federal Census — Stewart & Mary Moag at 101 Leicester Ct., O F H & Ann Clancy (T624 r679 n1148, Archive.org)', url: 'https://archive.org/details/13thcensus1910po679unit/page/n1148/mode/1up' },
        { label: 'Census Index: 1910 Michigan Miracode M200 — Stewart, Mary, John, Edwin & Ann Clancy SIL (T1268 r137 n278, Archive.org)', url: 'https://archive.org/download/soundex1910mi137/page/n278.jpg' },
        { label: '1920 U.S. Federal Census — Stewart & Mary Moag Household with Edwin (Detroit, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu805unit/page/n69.jpg' },
        { label: 'Census Index: 1920 Michigan Soundex M200 — Stewart Moag, Chandler Ave. & Citizenship Entry (M1568 r159 n1963, Archive.org)', url: 'https://archive.org/download/soundex1920mi159/page/n1963.jpg' },
        { label: 'Detroit Free Press — Father Stewart Moag Death Notice (Sept. 13, 1926, p. 20)', url: 'https://www.newspapers.com/image/97459759/?article=92964648-280d-4e33-96bd-27e95f512d3e' },
        { label: 'University of Detroit — The Tower (1927 Jubilee Yearbook, p. 156: Freshman Day Law Group Photo, Edwin S. Moag)', url: 'https://libraries.udmercy.edu/digital_collections/tower_tyb/1927_tyb/tyb_1927_0160.JPG' },
        { label: 'University of Detroit — The Tower (1927 Jubilee Yearbook, p. 200: Sigma Kappa Phi Alpha Chapter, Edwin Moag)', url: 'https://libraries.udmercy.edu/digital_collections/tower_tyb/1927_tyb/tyb_1927_0204.JPG' },
        { label: 'University of Detroit — The Tower (1929 Yearbook, p. 61: Edwin Stewart Moag, LL.B.)', url: 'https://libraries.udmercy.edu/digital_collections/tower_tyb/1929_tyb/tyb_1929_0071.JPG' },
        { label: 'The Detroit News — "2 Bandits Kidnap and Rob 2 Victims" (Jan. 8, 1933, p. 2)', url: 'https://www.newspapers.com/image/1379344189/' },
        { label: 'The Detroit News — Follow-Up on Edwin S. Moag Robbery (Jan. 9, 1933, p. 8)', url: 'https://www.newspapers.com/image/1379344974/' },
        { label: 'Michigan Marriage Certificate #455826 — Edwin S. Moag & Catherine Walsh (May 9, 1935)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_341707-02380' },
        { label: 'Detroit Free Press — Marriage License: Edwin S. Moag & Catherine Walsh (May 10, 1935, p. 26)', url: 'https://www.newspapers.com/image/97829214/' },
        { label: 'The Detroit News — Marriage Licenses: Ed. Moag & Catherine Walsh (May 10, 1935, p. 41)', url: 'https://www.newspapers.com/image/1379307000/' },
        { label: '1940 U.S. Federal Census — Edwin & Catherine Moag, 12265 Washburn (NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/mi/wayne-county/ed/84-1000/m-t0627-01870-00013.jpg' },
        { label: 'Ontario Delayed Birth #901596 — Mary Louise Moag, Notarized by Edwin S. Moag (Oct. 1943, Cert. B 224028)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS933_7-0871' },
        { label: 'Ontario Delayed Birth #901699 — Margaret Moag, Probable Second Notarial Signature (Oct. 6, 1943)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS933_8-1735' },
        { label: '1950 U.S. Federal Census — Edwin S. & Catherine B. Moag, 16840 Littlefield (NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Michigan/43290879-Michigan-182437/43290879-Michigan-182437-0019.jpg' },
        { label: 'U.S. WWII Draft Registration Card — Edwin Stewart Moag (1940, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Supreme Court of Michigan — Sborow v. Workmen’s Circle Educational Centre, 337 Mich. 214–218 (June 22, 1953, p. 215: Bernstein & Bernstein, Edwin S. Moag of Counsel, Caselaw Access Project)', url: 'https://static.case.law/mich/337/case-pdfs/0214-01.pdf#page=2' },
        { label: 'Detroit Free Press — Mother Mary Ann Moag Obituary (Sept. 13, 1954, p. 32)', url: 'https://www.newspapers.com/image/98298987/?article=d8fc0b83-ad33-4dad-bad6-b31b6f39aa3c' },
        { label: 'NARA Chicago Finding Aid — U.S. Courts Detroit (King v. Chrysler Civil Action 15597 Locator)', url: 'https://www.archives.gov/chicago/finding-aids/courts/us-courts-detroit.html' },
        { label: 'The Detroit News — Catherine Moag Death Notice (Mar. 23, 1960, p. 7-D)', url: 'https://www.newspapers.com/image/1409443182/' },
        { label: 'Detroit Free Press — Edwin S. Moag Death Notice (Mar. 23, 1994, p. 2B)', url: 'https://www.newspapers.com/image/97751152/' },
        { label: 'CaseMine — King v. Chrysler Corporation (E.D. Mich. 1957)', url: 'https://www.casemine.com/' }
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
      tagline: 'Chicago bookkeeper and head of household on Ingleside Avenue',
      summary: 'Marie appears as an infant in the 1900 Weber household, age 10 at 2916 Burling St. in 1910, and with John A. Moag and their son Joseph in 1930. The 1950 Chicago schedule lists her as widowed with sons Joseph, John and James. She worked as a bookkeeper in the wholesale liquor business.',
      tidbits: [
        {
          title: 'From Marshall Field & Co. (1920) to 1940 Burling St. Grit (1935-Residence Caveat)',
          text: 'The 1920 census records office work at Marshall Field & Co. On the Apr. 15, 1940 Chicago schedule (NARA T627 r1009 fr. 201, ED 103-2774 Sheet 62A, 2916 Burling, HH 208; informant mother Ida Louise per circled X, §446), Marie is entered as a widowed daughter (dash surname = Weber per §444, age corrected 39 to 40, H-4, bookkeeper, 40 hrs, 52 wks, $1,981 in 1939; industry reads "Food–Ret Company" [uncertain abbreviation; no employer name or employment at her father’s business established]; no Moag sons on lines 1–7). Crucially, do NOT date Marie’s return to Chicago from the 1935 "Same House" column: that answer was carried down even onto four-year-old grandson James E. contrary to 1940 Census Instructions §§481–482, reducing confidence in column 17.',
          confidence: 'verified'
        },
        {
          title: 'The family on Ingleside Avenue in 1950',
          text: 'In 1950 Marie and her sons Joseph, John and James lived at 7926 Ingleside. Vernon and Josephine Swanson lived with daughter Joan at 7946. The census gives no account of how the families met.',
          confidence: 'verified'
        },
        {
          title: 'The March 15, 1962 Harvey Tribune "Happy Winner" Moment',
          text: 'The Harvey Tribune (Mar. 15, 1962, p. 17) printed a charming multi-generational cameo: "John Moag 3119 West 172nd St., a student in the second Grade at St. Anne s school sold the winning ticket for the to contest. His grandmother mrs. Marie Moag. Of Chicago was the Happy Winner."',
          confidence: 'strong-lead'
        },
        {
          title: '1942–1983 Family Death Notices & 1968 Rockford Probate Petition for Amalia M. Olsen',
          text: 'Chicago Tribune family notices track Marie Moag continuously alongside her six Weber siblings: father Joseph B. Weber’s earlier Dec. 8, 1942 notice (p. 22; count Dec. 8 & 9 as one death), sister Angela W. Schmidt’s Aug. 23, 1973 notice (p. 71 — naming sister Marie Moag and distinguishing brother Robert L.’s wife Marie; omits Dorothy without dating Dorothy’s death), and brother Robert L. Weber’s Jan. 26, 1983 notice (p. 17 — clearly separating wife Marie, née Murtaugh, from surviving sister Marie Moag; uses "Meyers" vs. earlier "Myers" and notes late Dorothy Donovan [unrelated to Frank Robert Donovan]). Earlier, both the Rockford Morning Star (June 5, 1968, p. 12) and Rockford Register-Republic (June 15, 1968, p. 2) reported the same Winnebago County petition to probate the will of Amalia M. Olsen (1114 Benton St., Rockford; $500 personal / $9,000 real estate), naming Marie Moag and her siblings (repeated coverage of one petition; no will text, stated kinship, or distributions printed).',
          confidence: 'verified'
        },
        {
          title: 'Long Life to Age 94 & Honored in Her Granddaughter’s Name',
          text: 'Outlived Jack by 57 years, dying Sept. 29, 1994 in Evanston, Illinois with burial at All Saints Catholic Cemetery, Des Plaines. Son Prof. Joseph Stewart Moag named his daughter Alicia Marie Moag-Stahlberg in her honor.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      chartNotes:
        'All dates and residences verified across 1900–1950 U.S. Censuses: 1910 IL Miracode/Soundex (T1264 r455 n150, top group W160 080-1086-0280, distinct from four other Joseph Weber heads on frame) lists Marie (10) third of six Illinois-born children and supplies the reading "Angeline" (3) for the faint final line of Sheet 10B; on Jan. 23, 1920 (NARA T625 r334 n757, Chicago Ward 23, 2916 Burling, dwelling 63 family 66, lines 38–46 — same return as attached joseph-weber-1920-census.jpg), the corrected Enumeration District is ED 2292 (overwritten from 2299, corroborated by Sheets 1A n753 & 4A n759 and 1920 Soundex M1559 r472 [IA mislabeled 473] W160 n4537 under "Webber"; ED 2299 Sheet 3A n537 is a different return), placing Marie (20, line 41) in office work at Marshall Field & Co. (W; Edith line 40 in a plumbing office; no store location, employment span, or extension to 1923 Polk clerk listing inferred); in 1940, ED 103-2774 Sheet 62A HH 208 [NARA T627 r1009 fr. 201; informant Ida Louise §446] carries "Weber" by dash under §444 and repeats "Same House" for 1935 even onto four-year-old grandson James E. contrary to §§481–482 — do NOT assign Marie a Chicago return date from col. 17; in 1950, NARA ED descriptions p. 295 place both Marie’s 7926 Ingleside 3rd-floor household on Sheet 3 and the Swansons’ 7946 Ingleside 1st-floor household on Sheet 5 inside single-block ED 103-948, Ward 8, Tract 650, Block 5; same enumerator, no proof of how or when the families met), 1942/1973/1983 Chicago Tribune family notices (distinguishing sister Marie Moag from sister-in-law Marie [Murtaugh] Weber and retaining Myers/Meyers & Isabel/Isabelle variants as printed), 1962 Harvey Tribune, June 5 & June 15, 1968 Rockford probate petition reports (one filing by June 5), and Sept. 29, 1994 Evanston death / All Saints Cemetery burial records. Chicago telephone directory sequence (LoC white pages; subscriber listings only, no writing or occupancy proof): June 1958 (p. 1313 col. 2, usteledirec04851x sp. 134) bridges the 1957 and 1959 listings with "M. Moag, 7922 S. Ingleside" (matching STewart line ending 3457; strong address/family match for Marie, John A. absent here; separate "Jos S." at 1645 W. Lunt); later initial-only "M. Moag" listings — June 1961 (p. 1084 col. 5, 2228 E. 70th, changed number, matching 1960), June 1962–July 1964 (1628 W. Sherwin, changed number, alongside Jos S. at 1719 W. Touhy & Jas R. at 3650 N. Bell), and nine editions July 1966–July 1975 (1965 & 1968 unexamined; 260 E. Chestnut, line ending 9845; OCR missed 1970/1972/1975 and misread 1969; separate Adelaida above in 1973–75) — remain unconfirmed candidate leads until bridged by an address on the 1968 Olsen probate petition or another full-name record.',
      nextLookups: [
        "Inspect the Winnebago County Circuit Clerk probate file for Amalia M. Olsen (filed by June 5, 1968; note Winnebago Recorder does not prove probate coverage) for will text, service receipts, Marie Moag’s 1968 street address (testing the 1966–75 'M. Moag, 260 E. Chestnut' candidate), waivers, or distribution receipts bearing her signature.",
        "Locate an independent 1935 address for Marie and separate 1940 census returns for her sons (absent from 2916 Burling lines 1–7) rather than relying on the flawed 1940 'Same House' column; check Chicago History Museum’s Marshall Field collection (1919–21 office correspondence under Weber/Webber; Clarence Hoff Field Glass runs postdate 1920) and Harvey Public Library’s service copy of The Harvey Tribune (Mar. 15, 1962, p. 17)."
      ],
      documents: [
        doc('josephWeberCensus1900'),
        doc('josephWeberCensus1910'),
        doc('josephWeberCensus1920'),
        doc('johnMoagCensus1930'),
        doc('josephWeberCensus1940'),
        doc('marieMoagCensus1950'),
        doc('marieWeberObit1994')
      ],
      sources: [
        { label: '1910 U.S. Federal Census — Joseph B., Ida & Marie J. Weber (2916 Burling St.)', url: 'https://www.ancestry.com/imageviewer/collections/7884/images/31111_4328163-00985' },
        { label: 'Census Index: 1910 Illinois Miracode/Soundex — W160 Joseph Weber Household, Marie Age 10 & Angeline Age 3 (T1264 Roll 455 n150, Archive.org)', url: 'https://archive.org/download/soundex1910il455/page/n150.jpg' },
        { label: 'Census Index: 1920 Illinois Soundex — W160 "Webber, Joseph B." Card 1 Naming ED 2292, 2916 Burling & Marie Age 20 (M1559 Roll 472 n4537, Archive.org)', url: 'https://archive.org/download/soundex1920il472/page/n4537.jpg' },
        { label: '1920 U.S. Federal Census — Chicago Ward 23, ED 2292 Sheet 3A, 2916 Burling, Marie Office Work at Marshall Field & Co. (NARA T625 Roll 334 n757, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu334unit/page/n757.jpg' },
        { label: 'District-Verification Lead: 1920 U.S. Census Chicago Ward 23 Headings — ED 2292 Sheets 1A/3A/4A (n753/n757/n759) vs. Distinct ED 2299 Sheet 3A (n537, NARA T625 Roll 334, Archive.org)', url: 'https://archive.org/details/14thcensusofpopu334unit/page/n753/mode/1up' },
        { label: '1940 U.S. Federal Census — Chicago ED 103-2774 Sheet 62A, 2916 Burling St. (NARA T627 Roll 1009, Frame 201)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/il/cook-county/ed/103-2774/m-t0627-01009-00201.jpg' },
        { label: '1940 U.S. Census Instructions (pp. 41 & 48, §§444, 481–482 — Dash Surnames & 1935 Residence Rules, Census.gov)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1940instructions.pdf#page=50' },
        { label: 'Chicago Daily Tribune — Joseph B. Weber Earlier Death Notice Naming Marie Moag (Dec. 8, 1942, p. 22)', url: 'https://www.newspapers.com/image/370746557/' },
        { label: '1950 U.S. Federal Census — Chicago ED 103-948 Sheet 3, 7926 Ingleside Ave. (NARA File 211952 Img 4)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Illinois/43290879-Illinois-211952/43290879-Illinois-211952-0004.jpg' },
        { label: '1950 U.S. Federal Census — Chicago ED 103-948 Sheet 5, Same-Block Swanson Household at 7946 Ingleside (NARA File 211952 Img 6)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Illinois/43290879-Illinois-211952/43290879-Illinois-211952-0006.jpg' },
        { label: '1950 Chicago ED Descriptions (p. 295 — ED 103-948 Ward 8, Tract 650, Block 5, NARA)', url: 'https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census-descriptions/Illinois/Illinois-0103/Illinois-0103_0321.jpg' },
        { label: 'Chicago White Pages — "M. Moag, 7922 S. Ingleside" & "Jos S., 1645 W. Lunt" (June 1958, p. 1313, LoC usteledirec04851x)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04851x/?sp=134' },
        { label: 'Directory Lead: Chicago White Pages — "M. Moag, 2228 E. 70" & "Jos S., 1719 W. Touhy" (June 1961, p. 1084, LoC usteledirec04869x; Unconfirmed)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04869x/?sp=105' },
        { label: 'Directory Lead: Chicago White Pages — "M. Moag, 1628 W. Sherwin" & "Jos S., 1719 W. Touhy" (June 1962–July 1964, LoC usteledirec04868x/04870x/04873x; Unconfirmed)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04868x/?sp=553' },
        { label: 'Directory Lead: Chicago White Pages — Unresolved Initial "M. Moag, 260 E. Chestnut" Across 9 Editions (July 1966–July 1975, LoC usteledirec04880x–04938x)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04880x/?sp=36' },
        { label: 'Rockford Morning Star — Amalia M. Olsen Probate Petition, Earlier Report (June 5, 1968, p. 12)', url: 'https://www.newspapers.com/image/1289771721/' },
        { label: 'Rockford Register-Republic — Amalia M. Olsen Probate Petition (June 15, 1968, p. 2)', url: 'https://www.newspapers.com/image/1286560395/' },
        { label: 'Chicago Tribune — Sister Angela W. Schmidt Death Notice Naming Marie Moag (Aug. 23, 1973, p. 71)', url: 'https://www.newspapers.com/image/383973445/' },
        { label: 'Chicago Tribune — Brother Robert L. Weber Notice Separating Wife Marie from Sister Marie Moag (Jan. 26, 1983, p. 17)', url: 'https://www.newspapers.com/image/387825197/' },
        { label: 'Chicago Tribune — Marie W. Moag Death Notice (Oct. 2, 1994, Sec. 2, p. 7)', url: 'https://www.newspapers.com/image/167146695/' },
        { label: '1900, 1920 & 1930 U.S. Federal Censuses (Chicago & Detroit)', url: 'https://www.ancestry.com/' },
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
      tagline: 'Hamilton-born Detroit pattern maker, mail carrier and postal clerk',
      summary:
        'Stewart married Mary Clancy in Detroit on July 12, 1899. Michigan vital records from 1906 pinpoint both his career shift from pattern maker (Jan. 1906) to U.S. letter carrier (Dec. 1906) and his family’s brief loss of infant daughter Dorothy Marie Moag (Jan. 14 – Feb. 18, 1906). His death certificate records birth in Hamilton on December 11, 1871 and death at Grace Hospital on September 11, 1926.',
      tidbits: [
        {
          title: 'Original Dec. 11, 1871 Hamilton, Ontario Civil Birth Registers (#002531 & #480)',
          text: 'Two parallel Ontario civil birth registers for City of Hamilton, Wentworth County (#002531 and shorter return #480, both registered Dec. 28, 1871 by Registrar Thos. Beasley; accoucheur D. Mackintosh) record Stewart born Dec. 11, 1871 to cabinet maker Andrew Moag (named as informant; uniform clerk script precludes autograph attribution) and Rachel Isabella Jones ("Rachel I. Jones" in #480) — confirming Hamilton at the source and resolving the Jan. 1906 "Smiths Falls" overwrite on daughter Dorothy Marie’s birth certificate.',
          confidence: 'verified'
        },
        {
          title: 'Missing Child Mystery Solved: Infant Daughter Dorothy Marie Moag (Jan.–Feb. 1906)',
          text: 'Michigan Birth Certificate #291 (Jan. 14, 1906) and Death Certificate #742 (Feb. 18, 1906) at 101 Leicester Court identify Stewart and Mary’s previously unknown second child, Dorothy Marie Moag, who died at 1 month 4 days ("Inanition due to Congenital mal development blue baby," buried Mt. Elliott). Notably, Dorothy’s birth certificate overwrites Stewart’s birthplace as "Smiths Falls Canada" (his father’s Lanark Co. hometown), while Edwin’s Dec. 2, 1906 birth certificate (#7355, child 3 / 2 living) reverts to Hamilton, Ontario — fully explaining the 1910 census "3 born, 2 living" count.',
          confidence: 'verified'
        },
        {
          title: 'Birthplaces reported by Mary Moag',
          text: 'Mary gave County Armagh for Andrew and Brantford for Isabelle Jones. Andrew’s own death record gives Ireland without a county, while Isobelle’s gives Hamilton.',
          confidence: 'verified'
        },
        {
          title: 'Grace Hospital, September 11, 1926',
          text: 'The certificate records acute gangrenous appendicitis with general peritonitis and a September 1 operation. Burial followed on September 14 at Mt. Olivet.',
          confidence: 'verified'
        },
        {
          title: 'From Pattern Maker to U.S. Postal Clerk in Detroit',
          text: 'Recorded as a pattern maker in 1900 and Jan. 1906 before transitioning to U.S. Post Office letter carrier by Dec. 1906 (1910 & 1920 censuses) and U.S. Postal Clerk at 12155 Manor by 1926; buried at Catholic Mount Olivet Cemetery.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland', 'dna-wales'],
      chartNotes:
        '1900–1920 censuses, 1906 birth/death certificates for Dorothy Marie and Edwin, and the 1926 death certificate document his family and career. His own birthplace is reported as Hamilton, Ontario (1906/1926) and Smiths Falls, Canada (Jan. 1906). 1900–1920 Detroit federal Soundex/Miracode & 1910 schedule checks (derived from existing schedules; no new signature): (1) 1900 Soundex M200 (T1052 r140 n2086) reads Stuart at 148 Linden, Dec. 1873, age 26, Na, Mary Mar. 1876 & John Mar. 1900 — supporting the schedule’s overwritten reading while retaining the Dec. 1873 vs. Hamilton Dec. 11, 1871 conflict; (2) 1910 Miracode M200 (T1268 r137 n278, 093 0021 0123 = family 123, not dwelling 108) leaves sister-in-law Ann Clancy’s age/birthplace incomplete ("NR"), whereas full-resolution review of the 1910 schedule (T624 r679 n1148, ED 21 sh. 6B lines 70–74, 101 Leicester Ct.) shows Ann age 30, Michigan, laboratory finisher, and line 70 home columns reading apparent O, F, H (owned free of mortgage — per 1910 Instructions §§186–190 recorded on head even if a resident relative held title, making 101 Leicester Ct. / later 223 a Wayne County deed target under Stewart, Mary & Ann Clancy; employment codes W, No, 0 under §§177–180 reflect Apr. 15 status & 0 weeks unemployed in 1909 without proving a full year with one employer); (3) 1920 Soundex M200 (M1568 r159 n1963, Chandler Ave.) shows two stacked words consistent with "fathers Papers" (no naturalization year or parent name; compare father Andrew’s faint 1910 Miracode where T624-683 has a filmed gap at blank n617). U.S. Official Register rosters confirm his Detroit postal carrier service in 1909 ($800) and 1911 ($1,000; absent from 1907 Detroit list; 1911 was the last Postal Service volume); Senate Doc. 422 (66th Cong., 3d sess., 1921, Vol. 1 pp. 59–60 — statute context only, no personal names) places $800 in 2nd grade and $1,000 in 4th grade under the Mar. 2, 1907 postal reclassification act (intervening 3rd grade paid $900; substitutes/auxiliaries paid 30¢/hr; the special June 30, 1907 $800->4th-grade clause does NOT apply to Stewart’s 1909 listing, and Edwin’s Dec. 1906 "letter carrier" entry predated the 1907 act — check 1906–09 substitute & regular payrolls). NARA St. Louis civilian personnel holdings cover Post Office Department OPFs (1919–1951) and Civil Service Commission files (1883–1950, incomplete coverage; no individual file located yet). The 1920 Census Instructions to Enumerators (p. 29, ¶¶129 & 132) clarify Stewart’s col. 14–15 entry ("Na" / "fathers Papers" on Detroit ED 110 sh. 3A line 21) as derivative citizenship through a parent naturalized before age 21 — directing naturalization searches toward father Andrew Moag (~1885–92) in DPL Burton BHC 1257 (Detroit Recorder’s Court naturalizations 1854–1906 & MS/Detroit Recorders Court declarations 1860–1906), Wayne Co. RG 85-36, and NARA Chicago RG 21. Detroit Sanborn map address comparisons (LoC — maps only, no occupants or title proved): (a) 1897 Vol. 2 Sheet 54 Block 2 places single dwelling 148 on north side of Linden bet. 14th & 15th opposite alley rear of 738 Fifteenth (740 & 742 match 1900 ED 114 sh. 3A lines 6–8); (b) 1910 Vol. 7 Sheet 9 & 1915 Vol. 10 Sheet 37 (Block 5, north side of Leicester Ct., 4th building east of John R; Mott Ave. became Kenilworth Ave. by 1915) show standalone 2-story frame dwelling 101 between 99 and joined 103–105 (1910 ED 21 lines 61–75 step 123->105->101->93, skipping 103/99/97; use stretch east of John R for tract/deed search); (c) 1910 Vol. 7 Sheet 23 shows vacant Oakland corner lots beyond 251 Chandler, whereas 1915 Vol. 10 Sheet 7 (Block 2) shows a new 2-story corner building spanning 259–261 Chandler & 317–321 Oakland beside separate 255 Chandler — closely matching 1920 ED 110 sh. 3A stepping 319/317 Oakland -> 259 Chandler (line 13, Moags line 21) -> 255 Chandler (line 36, correcting earlier "line 35" note; plan cannot identify unit or doorway). Detroit’s Jan. 1, 1921 street renumbering concordance (DetroitManson.pdf, pp. 27, 98, 101) maps 259 Chandler Ave. -> 669, 101 Leicester Ct. -> 223, and 148 Linden St. -> 2226 (address concordance only, no occupancy or ownership proved); Burton BHC 1593 covers Mt. Elliott interments (~1865–1997, for Dorothy Marie’s Feb. 1906 burial; BHC 1571 estate index ends in 1901). Archival probate & pre-1900 naturalization finding-aid map (no estate or naturalization file located yet): Archives of Michigan Wayne County Guide (rev. Aug. 2024, pp. 3–4) maps probate series RG 2013-72 (Journal of Wills, 1870–1955), RG 2018-67 (Estate Case Files, 1901–1968) & RG 2020-47 (Refiled Estate Cases, 1900–1969; older RG 85-35 ends 1901) alongside Wayne County naturalizations RG 85-36 (declarations 1837–1946, petitions 1818–1935 — convert microfilm box/vol. numbers via state finding aid), while NARA Chicago Detroit federal court records list pre-1900 Circuit Court (71974148, 71962659, 71962661, 71962684) and District Court (18216261, 18216027, 18215980, 1151178) alien registers, declarations & applications (count overlapping register numbers once; online Detroit petition cards begin 1907).',
      nextLookups: [
        'Check Wayne County historical tract/liber indexes (~1899–1920) under Stewart/Stuart Moag, Mary Moag, and Ann/Anna Clancy for the Leicester Ct. frontage east of John R (101 Leicester Ct., renumbered 223 in 1921) based on the 1910 census "O, F, H" home-ownership reading.',
        'Check Detroit Public Library BHC 1286 Reel 78 (St. Vincent marriage index, 1867–1930) for the July 12, 1899 Stewart Moag & Mary Clancy marriage, and search Archives of Michigan Wayne County probate series RG 2013-72 (Journal of Wills, 1870–1955), RG 2018-67 (Estate Files, 1901–1968) & RG 2020-47 (Refiled Cases, 1900–1969) from Sept. 1926 under Stewart/Stuart Moag (plus Moak/Moog).',
        'Search father Andrew Moag’s & Stewart’s naturalization (~1885–92) in DPL Burton BHC 1257 (Recorder’s Court 1854–1906) / MS/Detroit Recorders Court (declarations 1860–1906), Wayne Co. RG 85-36 (converting microfilm index numbers via Archives of Michigan finding aid), and NARA Chicago RG 21 Detroit federal Circuit/District Court pre-1900 alien registers, declarations & applications (71974148/18216261/71962684/1151178; post-1907 online cards leave pre-1907 open).',
        'Check 1906–09 Detroit Post Office substitute and regular carrier payrolls alongside NARA St. Louis (Post Office Department OPFs 1919–1951 / CSC 1883–1950) for a signed appointment or personnel file, and inspect DPL Burton BHC 1593 (Mt. Elliott interments) for Dorothy Marie’s Feb. 20, 1906 burial.'
      ],
      documents: [
        doc('stewartMoagBirth1871'),
        doc('andrewMoagOwenSound1881'),
        doc('moagClancyMarriage1899'),
        doc('johnMoagBirth1900'),
        doc('stewartMoagCensus1900'),
        doc('dorothyMoagBirth1906'),
        doc('dorothyMoagDeath1906'),
        doc('edwinMoagBirth1906'),
        doc('stewartMoagCensus1910'),
        doc('stewartMoagCensus1920'),
        doc('moagFlemmingMarriage1923'),
        doc('stewartMoagDeath1926'),
        doc('stewartMoagObit1926'),
        doc('edwinMoagMarriageCert1935'),
        doc('maryClancyObit1954')
      ],
      sources: [
        { label: 'Ontario Birth Register #002531 — Stewart Moag (Dec. 11, 1871, City of Hamilton, Wentworth Co.)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_4-0158' },
        { label: 'Ontario Parallel Birth Register #480 — Stewart Moag (Dec. 11, 1871, City of Hamilton)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS940_10-0945' },
        { label: '1881 Census of Canada — Owen Sound, Grey North, Ontario', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Marriage Return — Stewart Moag & Mary Clancy (July 12, 1899, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Detroit Public Library BHC 1286 — St. Vincent Parish Reel Index (p. 56, Reel 78)', url: 'https://d2qp1eesgvzzix.cloudfront.net/uploads/forms/Index-of-Roman-Catholic-Church-Records-from-Archdiocese-of-Detroit.pdf#page=50' },
        { label: '1900 U.S. Federal Census — Stuart, Mary & Infant John Moag (Detroit, Archive.org)', url: 'https://archive.org/download/12thcensusofpopu751unit/page/n359.jpg' },
        { label: 'Census Index: 1900 Michigan Soundex M200 — Stuart, Mary & John Moag at 148 Linden (T1052 r140 n2086, Archive.org)', url: 'https://archive.org/download/soundex1900mi140/page/n2086.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 2 Sheet 54 (1897 — 148 Linden at Alley East of 15th, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189702/03985_02_1897-0054.jp2' },
        { label: 'Michigan Certificate of Birth #291 — Dorothy Marie Moag (Jan. 14, 1906, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/62374/images/62374_302022005611_0356-00043' },
        { label: 'Michigan Certificate of Death #742 — Dorothy Marie Moag (Feb. 18, 1906, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/60872/images/44471_354668-00446' },
        { label: 'Michigan Certificate of Birth #7355 — Edwin Stewart Moag (Dec. 2, 1906, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/62374/images/62374_da9e8f97_0167-00125' },
        { label: '1910 U.S. Federal Census — Stewart & Mary Moag (Detroit, MI)', url: 'https://www.ancestry.com/' },
        { label: '1910 U.S. Federal Census — Stewart & Mary Moag at 101 Leicester Ct., O F H & Ann Clancy (T624 r679 n1148, Archive.org)', url: 'https://archive.org/details/13thcensus1910po679unit/page/n1148/mode/1up' },
        { label: 'Census Index: 1910 Michigan Miracode M200 — Stewart, Mary, John, Edwin & Ann Clancy SIL (T1268 r137 n278, Archive.org)', url: 'https://archive.org/download/soundex1910mi137/page/n278.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 7 Sheet 9 (1910 — Block 5, 101 Leicester Ct. East of John R, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985191007/03985_07_1910-0009.jp2' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 10 Sheet 37 (1915 — Block 5, 101 Leicester Ct. Footprint East of John R, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985191510/03985_10_1915-0037.jp2' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 7 Sheet 23 (1910 — Block 2 Chandler/Oakland Vacant Corner Beyond 251, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985191007/03985_07_1910-0023.jp2' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 10 Sheet 7 (1915 — Block 2 Corner 259–261 Chandler & 317–321 Oakland Beside 255, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985191510/03985_10_1915-0007.jp2' },
        { label: 'Postal Pay Context Lead: Joint Commission on Postal Salaries, Senate Doc. 422 (1921, Vol. 1 pp. 59–60 — Mar. 2, 1907 Carrier Grades $800/$900/$1,000; No Names, GovInfo)', url: 'https://www.govinfo.gov/content/pkg/SERIALSET-07789_00_00-002-0422-0000/pdf/SERIALSET-07789_00_00-002-0422-0000.pdf#page=60' },
        { label: '1920 U.S. Federal Census — Stewart & Mary Moag, Jack, Edwin & Anna Clancy (Archive.org)', url: 'https://archive.org/download/14thcensusofpopu805unit/page/n69.jpg' },
        { label: 'Census Index: 1920 Michigan Soundex M200 — Stewart Moag, Chandler Ave. & Citizenship Entry (M1568 r159 n1963, Archive.org)', url: 'https://archive.org/download/soundex1920mi159/page/n1963.jpg' },
        { label: '1920 U.S. Census Instructions to Enumerators (p. 29, ¶¶129 & 132 — Derivative "fathers Papers" Rule, Census.gov)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1920instructions.pdf#page=15' },
        { label: 'City of Detroit — Old and New House Numbers (Jan. 1, 1921, pp. 27, 98, 101 — Chandler, Leicester Ct. & Linden)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=111' },
        { label: 'NARA St. Louis — Civilian Personnel Holdings Table (Post Office Dept. OPFs 1919–1951 & CSC 1883–1950)', url: 'https://www.archives.gov/st-louis/civilian-personnel/holdings-table' },
        { label: 'Detroit Public Library Burton Historical Collection — BHC 1257 (Naturalizations), BHC 1571 & BHC 1593 (Mt. Elliott) Guide', url: 'https://www.detroitpubliclibrary.org/research/burton-historical-collection/michigan-and-detroit-selected-genealogical-resources' },
        { label: 'Archival Series Guide: Archives of Michigan Wayne County Guide (rev. Aug. 2024, pp. 3–4 — Probate RG 2013-72/2018-67/2020-47 & Naturalization RG 85-36; No Moag File Located)', url: 'https://www.michigan.gov/mhc/-/media/Project/Websites/mhc/documents/county-guides/O-W/Wayne-County-Guide---Archives-of-Michigan.pdf?rev=c62f863b58d842189805f171a450bcf5#page=4' },
        { label: 'Michigan Marriage Return #251023 — Son Jack A. Moog [Moag] & Beatrice Flemming (July 10, 1923)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342238-00201' },
        { label: 'Michigan Certificate of Death — Stewart Moag (Sept. 11, 1926, Grace Hospital, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Detroit Free Press — Stewart Moag Death Notice (Sept. 13, 1926, p. 20)', url: 'https://www.newspapers.com/image/97459759/?article=92964648-280d-4e33-96bd-27e95f512d3e' },
        { label: 'Michigan Marriage Certificate #455826 — Son Edwin S. Moag & Catherine Walsh (May 9, 1935)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_341707-02380' },
        { label: 'Detroit Free Press — Widow Mary Ann Moag Obituary (Sept. 13, 1954, p. 32)', url: 'https://www.newspapers.com/image/98298987/?article=d8fc0b83-ad33-4dad-bad6-b31b6f39aa3c' }
      ]
    },
    {
      id: 'mary-clancy',
      name: 'Mary Ann Clancy',
      maidenName: 'Clancy',
      dates: 'Mar. 10, 1872? – Sept. 12, 1954',
      birthYear: 1872,
      deathYear: 1954,
      birthPlace: 'Detroit, Michigan',
      deathPlace: 'Detroit, Michigan',
      branch: 'moag',
      generation: 4,
      status: 'conflict',
      tagline: 'Wife of Stewart Moag and mother of Jack, Dorothy Marie (1906) and Edwin Moag',
      summary:
        'Wayne County Birth Return #1649 records Mary Clancy on March 10, 1872 in Detroit’s 9th Ward to wood dealer John Clancy and Ann Clancy (aligning with John’s 1870 Ward 9 occupation and Mary’s age 8 in 1880), though family charts and later adult records conflict across 1874–1880. She married Stewart Moag on July 12, 1899, lost infant daughter Dorothy Marie in February 1906, lived widowed with sister Ann LaMere in 1940, and died September 12, 1954.',
      tidbits: [
        {
          title: 'Primary 1872 Detroit Birth Return (#1649) vs. Later Age Drift',
          text: 'Wayne County Birth Return #1649 (p. 236, recorded Oct. 7, 1873) lists Mary Clancy on March 10, 1872 in Detroit’s 9th Ward to wood dealer John Clancy and Ann — matching John’s 1870 Ward 9 wood-dealer listing and Mary’s age 8 in 1880. Later records drift progressively younger: age 24 at her 1899 marriage, Mar. 1876 on the 1900 census, age 27 vs. 31 in 1906, age 36 in 1910, a family-chart date of Mar. 12, 1874, and age 59 in 1940. Because #1649 omits Ann’s maiden name and enters Ann’s birthplace as Ireland (vs. Canada in 1870/1880), the 1872 vs. 1874 discrepancy remains flagged as conflict.',
          confidence: 'conflict'
        },
        {
          title: '1906 Vital Records Solve the 1910 "3 Born, 2 Living" Mystery',
          text: 'Detroit certificates #291 and #742 document infant daughter Dorothy Marie Moag (Jan. 14 – Feb. 18, 1906) at 101 Leicester Court, and Edwin’s Dec. 2, 1906 birth certificate (#7355) explicitly lists him as Mary Clancy’s 3rd child with 2 living.',
          confidence: 'verified'
        },
        {
          title: '1940 Household with Sister Ann LaMere & 1954 Free Press Obituary',
          text: 'The 1940 Detroit census (Ward 8, ED 84-374) confirms widowed Mary Moag sharing an apartment with widowed sister Ann LaMere (laboratory worker) — directly matching Mary’s Sept. 13, 1954 Detroit Free Press obituary naming surviving son Edwin S. Moag, late son John A. Moag, and sister Mrs. Ann LaMere (Visitation Church; Mt. Olivet Cemetery).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster'],
      chartNotes:
        'Wayne Co. Birth Return #1649 (Mar. 10, 1872, Ward 9, father John Clancy wood dealer) is stronger primary evidence than the later-reported Mar. 12, 1874 date, but lacks Ann’s maiden name and conflicts on Ann’s birthplace (Ireland vs. Canada in 1870/1880/1920). 1900–1920 Detroit Soundex/Miracode & 1910 schedule checks (derived from existing schedules; no new signature): 1900 Soundex M200 (T1052 r140 n2086) reads Mary Mar. 1876 at 148 Linden; 1910 Miracode M200 (T1268 r137 n278, family 123) codes Ann Clancy SIL with unclear age/NR whereas the original 1910 schedule (T624 r679 n1148, ED 21 sh. 6B lines 70–74, 101 Leicester Ct.) shows Ann age 30, Michigan, laboratory finisher, and line 70 apparent O, F, H (owned free of mortgage — check Wayne County deeds ~1899–1920 under Stewart, Mary & Ann Clancy without assuming title); and 1920 Soundex M200 (M1568 r159 n1963) reads Mary 45 & Anna Clancy 36 on Chandler Ave. (no marriage to LaMere inferred; 1930 T626-1040 confirms 1927 Burlingame on ED 82-221 sh. 38A without Moag/LaMere yet). 1940 & 1950 census reading cautions: on 1940 Detroit ED 84-374 Sheet 13A line 8, Mary herself bears the circled-X informant mark (§446; enumerator-recorded testimony; sex mark looks like M despite female name and 1950 F), cols. 31–32 read 0, and overwritten col. 33 appears Yes — per 1940 Census Instructions pp. 73–74 (§§590–594), a positive col. 33 nonwage-income ($50+) mark cannot distinguish a pension from rent, profits, or in-kind benefits (no pension or property ownership inferred); likewise, her 1950 entry at 1927 Burlingame (managing a residence apartment, 10 hrs, class O per 1950 Instructions §179) denotes work for profit/fees in one’s own business without establishing building title. Next parish target (guided by mother Ann’s 1894 funeral at St. Vincent’s): Detroit Public Library BHC 1286 Reel 20 (starts with St. Vincent baptisms 1866–77 under St. Boniface) for Mary’s 1872–74 baptism and Reel 78 marriage index for July 12, 1899. Detroit Sanborn map address comparisons (LoC — maps only, no occupants or title proved): 1897 Vol. 2 Sheet 54 Block 2 locates single dwelling 148 on north side of Linden bet. 14th & 15th opposite rear of 738 Fifteenth (740 & 742 match 1900 ED 114 sh. 3A lines 6–8); 1910 Vol. 7 Sheet 9 & 1915 Vol. 10 Sheet 37 (Block 5, north side of Leicester Ct., 4th building east of John R) confirm standalone 2-story dwelling 101 between 99 and joined 103–105 (1910 lines 61–75 skip 103/99/97); and 1910 Vol. 7 Sheet 23 (vacant corner beyond 251 Chandler) vs. 1915 Vol. 10 Sheet 7 (Block 2 connected corner building at 259–261 Chandler & 317–321 Oakland beside separate 255) corroborate the 1920 ED 110 sh. 3A walk sequence (319/317 Oakland -> 259 Chandler line 13, Moags line 21 -> 255 Chandler line 36; plan identifies neither unit nor entrance). Detroit’s Jan. 1, 1921 street renumbering concordance (DetroitManson.pdf, pp. 27, 98, 101) converts the family’s earlier addresses to 669 Chandler Ave. (from 259), 223 Leicester Ct. (from 101), and 2226 Linden St. (from 148; address concordance only, no occupancy proved); DPL Burton BHC 1593 covers Mt. Elliott interments (~1865–1997, for infant Dorothy Marie’s Feb. 1906 burial) and BHC 1571 (Wayne Co. estate packet index, 1797–1901) may list a Jan. 1894 probate for mother Ann Clancy. Post-1901 Wayne County probate finding-aid map (no Mary Moag estate file located yet): Archives of Michigan Wayne County Guide (rev. Aug. 2024, p. 4) identifies RG 2013-72 (Journal of Wills, 1870–1955), RG 2018-67 (Estate Case Files, 1901–1968), and RG 2020-47 (Refiled Estate Cases, 1900–1969) spanning Mary’s Sept. 1954 death (check Mary / Mary A. / Mary Ann Moag plus Moak/Moog).',
      nextLookups: [
        'Inspect Detroit Public Library BHC 1286 Reel 20 (St. Vincent baptisms 1866–77, filed at start of St. Boniface reel) for Mary Ann Clancy (1872–74) and Reel 78 marriage index for July 12, 1899.',
        'Check Wayne County grantee/grantor indexes (~1899–1920) under Stewart/Stuart Moag, Mary Moag, and Ann/Anna Clancy for 101 Leicester Ct. (later 223 Leicester Ct.) based on the 1910 census "O, F, H" reading, and pursue sister Ann Clancy’s marriage to LaMere separately.',
        'Check Archives of Michigan Wayne County probate series RG 2013-72 (Journal of Wills, 1870–1955), RG 2018-67 (Estate Case Files, 1901–1968) & RG 2020-47 (Refiled Estate Cases, 1900–1969) from Sept. 1954 under Mary / Mary A. / Mary Ann Moag (plus Moak/Moog), DPL Burton BHC 1593 (Mt. Elliott interments) for Dorothy Marie (Feb. 20, 1906), BHC 1571 (Wayne Co. estate index, 1797–1901) for any Jan. 1894 estate of mother Ann Clancy naming daughter Mary, 1950 Detroit tax rolls / Wayne County deeds for 1927 Burlingame, and post-1921 directories/deeds under 669 Chandler, 223 Leicester Ct., and 2226 Linden.'
      ],
      documents: [
        doc('maryClancyBirth1872'),
        doc('johnClancyCensus1880'),
        doc('moagClancyMarriage1899'),
        doc('johnMoagBirth1900'),
        doc('stewartMoagCensus1900'),
        doc('dorothyMoagBirth1906'),
        doc('dorothyMoagDeath1906'),
        doc('edwinMoagBirth1906'),
        doc('stewartMoagCensus1910'),
        doc('stewartMoagCensus1920'),
        doc('moagFlemmingMarriage1923'),
        doc('stewartMoagDeath1926'),
        doc('stewartMoagObit1926'),
        doc('edwinMoagMarriageCert1935'),
        doc('maryClancyCensus1940'),
        doc('maryClancyObit1954')
      ],
      sources: [
        { label: 'Michigan Birth Return #1649 — Mary Clancy (Mar. 10, 1872, Ward 9 Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/62374/images/i2283833-00572' },
        { label: 'Detroit Public Library BHC 1286 — St. Vincent Baptism (Reel 20) & Marriage (Reel 78) Index', url: 'https://d2qp1eesgvzzix.cloudfront.net/uploads/forms/Index-of-Roman-Catholic-Church-Records-from-Archdiocese-of-Detroit.pdf#page=50' },
        { label: '1880 & 1910 U.S. Federal Censuses (Detroit, MI)', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Marriage Return — Stewart Moag & Mary Clancy (July 12, 1899)', url: 'https://www.ancestry.com/' },
        { label: '1900 U.S. Federal Census — Stuart, Mary & Infant John Moag (Detroit, Archive.org)', url: 'https://archive.org/download/12thcensusofpopu751unit/page/n359.jpg' },
        { label: 'Census Index: 1900 Michigan Soundex M200 — Stuart, Mary & John Moag at 148 Linden (T1052 r140 n2086, Archive.org)', url: 'https://archive.org/download/soundex1900mi140/page/n2086.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 2 Sheet 54 (1897 — 148 Linden at Alley East of 15th, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189702/03985_02_1897-0054.jp2' },
        { label: 'Michigan Certificate of Birth #291 — Dorothy Marie Moag (Jan. 14, 1906, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/62374/images/62374_302022005611_0356-00043' },
        { label: 'Michigan Certificate of Death #742 — Dorothy Marie Moag (Feb. 18, 1906, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/60872/images/44471_354668-00446' },
        { label: 'Michigan Certificate of Birth #7355 — Edwin Stewart Moag (Dec. 2, 1906, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/62374/images/62374_da9e8f97_0167-00125' },
        { label: '1910 U.S. Federal Census — Stewart & Mary Moag at 101 Leicester Ct., O F H & Ann Clancy (T624 r679 n1148, Archive.org)', url: 'https://archive.org/details/13thcensus1910po679unit/page/n1148/mode/1up' },
        { label: 'Census Index: 1910 Michigan Miracode M200 — Stewart, Mary, John, Edwin & Ann Clancy SIL (T1268 r137 n278, Archive.org)', url: 'https://archive.org/download/soundex1910mi137/page/n278.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 7 Sheet 9 (1910 — Block 5, 101 Leicester Ct. East of John R, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985191007/03985_07_1910-0009.jp2' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 10 Sheet 37 (1915 — Block 5, 101 Leicester Ct. Footprint East of John R, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985191510/03985_10_1915-0037.jp2' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 7 Sheet 23 (1910 — Block 2 Chandler/Oakland Vacant Corner Beyond 251, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985191007/03985_07_1910-0023.jp2' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 10 Sheet 7 (1915 — Block 2 Corner 259–261 Chandler & 317–321 Oakland Beside 255, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985191510/03985_10_1915-0007.jp2' },
        { label: '1920 U.S. Federal Census — Stewart & Mary Moag with Anna Clancy (Archive.org)', url: 'https://archive.org/download/14thcensusofpopu805unit/page/n69.jpg' },
        { label: 'Census Index: 1920 Michigan Soundex M200 — Stewart Moag, Chandler Ave. & Citizenship Entry (M1568 r159 n1963, Archive.org)', url: 'https://archive.org/download/soundex1920mi159/page/n1963.jpg' },
        { label: 'City of Detroit — Old and New House Numbers (Jan. 1, 1921, pp. 27, 98, 101 — Chandler, Leicester Ct. & Linden)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=111' },
        { label: 'Detroit Public Library Burton Historical Collection — BHC 1571 (Estates 1797–1901) & BHC 1593 (Mt. Elliott) Guide', url: 'https://www.detroitpubliclibrary.org/research/burton-historical-collection/michigan-and-detroit-selected-genealogical-resources' },
        { label: 'Archival Series Guide: Archives of Michigan Wayne County Guide (rev. Aug. 2024, p. 4 — Probate RG 2013-72/2018-67/2020-47; No Moag File Located)', url: 'https://www.michigan.gov/mhc/-/media/Project/Websites/mhc/documents/county-guides/O-W/Wayne-County-Guide---Archives-of-Michigan.pdf?rev=c62f863b58d842189805f171a450bcf5#page=4' },
        { label: 'Michigan Marriage Return #251023 — Son Jack A. Moog [Moag] & Beatrice Flemming (July 10, 1923)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342238-00201' },
        { label: 'Detroit Free Press — Husband Stewart Moag Death Notice (Sept. 13, 1926, p. 20)', url: 'https://www.newspapers.com/image/97459759/?article=92964648-280d-4e33-96bd-27e95f512d3e' },
        { label: 'Michigan Marriage Certificate #455826 — Son Edwin S. Moag & Catherine Walsh (May 9, 1935)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_341707-02380' },
        { label: '1940 U.S. Federal Census — Mary Moag & Sister Ann LaMere (Detroit, NARA)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/mi/wayne-county/ed/84-374/m-t0627-01852-00365.jpg' },
        { label: '1940 U.S. Census Instructions (pp. 73–74, §§590–594 — Nonwage Income Col. 33 Rules, Census.gov)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1940instructions.pdf#page=82' },
        { label: 'Detroit Free Press — Mary Ann Moag Obituary (Sept. 13, 1954, p. 32)', url: 'https://www.newspapers.com/image/98298987/?article=d8fc0b83-ad33-4dad-bad6-b31b6f39aa3c' }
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
      tagline: 'Chicago master plumber (since 1905) & captain in the old Chicago Zouaves; married Ida Bies in 1894',
      summary:
        'The Chicago marriage license names Joseph B. Weber and Ida Bies. Continuous 1910–1940 censuses document their owned 2916 Burling St. home and plumbing contracting business (including daughter Marie in 1910, 1920, and 1940). His December 9, 1942 Chicago Tribune editorial obituary and death notice identify him as a master plumber since 1905, a captain in the old Chicago Zouaves, and father of seven children.',
      tidbits: [
        {
          title: 'Captain in the Old Chicago Zouaves & Master Plumber (2911 N. Halsted Shop)',
          text: 'His Dec. 9, 1942 Chicago Tribune editorial obituary and companion death notice record that the lifelong Chicago resident served as a captain in the old Chicago Zouaves, worked in plumbing throughout his adult life (master plumber since 1905; Plumbing Contractors Association member), and was survived by widow Ida and seven children (Dorothy Donovan, Edith Myers, Marie Moag, Joseph G., Isabel Christensen, Angela Schmidt, and Robert L.). Library of Congress Chicago telephone directories (Sept. 1942 White Pages p. 1562 & Classified Plumbers p. 685) list his plumbing shop at 2911 N. Halsted (LAK vw-9480) alongside residence 2916 N. Burling (LAK vw-1930); the June 1943 White Pages (p. 1584) still carried both numbers six months after his death (just before Ida’s July 4, 1943 death), before Jos. B. Weber disappeared from the Sept. 1943 classified plumbers roster (p. 608).',
          confidence: 'verified'
        },
        {
          title: '1887–1920 Directory, Auto-License & Trade-Press Continuity (341 N. Franklin -> 4753 Evanston / 4834 Broadway)',
          text: 'Chicago Lakeside Directories trace Joseph’s plumbing career from 1887 (p. 1614: "Webber Joseph, plumber" sharing 341 N. Franklin with carpenter M. S. and plumber Harry Webber; no kinship stated on line) and 1900 (p. 1970: "Joseph Weber, plumber, 849 Burling," matching the 1900 census & 1902 listing) to 1906 (pp. 2405–2406), identifying Joseph B. Weber (home 849 Burling) as president of Weber-Hofmann Co., plumbers at 1410 N. Clark with secretary Fred F. Hofmann (renumbered 2841 N. Clark in 1909; by 1911 Henry H. Diedesch and Wm. Blome ran Weber-Hofmann while Joseph operated separately at 4753 Evanston Ave., renamed Broadway on Aug. 15, 1913 in Lake View, then 4834 Broadway; keep Jacob G. Weber Co. — which occupied 2841 N. Clark by 1919 — distinct). Three official Illinois Secretary of State Wheel Books (RS 103.264) independently register automobiles to Joseph B. Weber at 2916 Burling St., Chicago — Jan. 1913 (No. 7103, p. 90, prior to the Aug. 1913 road-trip item; no make), Apr. 1916 (No. 144455, p. 202; no make), and Jan.–Feb. 1917 (Vol. II, No. 86268, p. 384 — explicitly listing an Oakland, differing from the 1913 Buick report). Address-verified trade-press items capture his personality and regional/commercial contracting: on Oct. 15, 1912 (p. 589), The Plumbers’ Trade Journal teased that "Jos. B. Weber, 4753 Evanston avenue" returned from a Northern Wisconsin hunting and fishing trip with forty ducks, a ten-pound "musky," a "crop of alfalfa" on his face, and tall tales of dodging the game warden (trade-press banter; portrait beneath depicts salesman H. Vollum, NOT Weber); on Feb. 1, 1915 (p. 163) & Feb. 13, 1915 (Domestic Engineering p. 220), "Joseph B. Weber, 4834 Broadway" returned from supervising a $2,500 plumbing contract on a Chicago client’s residence near Pennington, Wis.; on Feb. 10, 1917 (Domestic Engineering Vol. 78 No. 6, p. 210), "Joseph Weber, of 4834 Broadway" secured the plumbing contract for a proposed $10,000 residence and garage at Willow and Linden Avenues (project cost only; left-column photo depicts Patch & Hilliard, NOT Weber); and four 1920 Domestic Engineering notices name Jos. B. / J. B. Weber at 4834 Broadway for commercial plumbing installations — a proposed $80,000 tailor shop for John R. Bowes at 2300 S. 56th Ave., Cicero with heating contractor Geo. A. Henrich (Feb. 7, p. 301), a proposed $170,000 seven-story Mutual Tailoring Co. shop at 19 W. Van Buren St. (Feb. 14, p. 353), a proposed $220,000 tailor shop for printed "John R. Bones" at 2640–2666 Clyne Ave. again with Geo. A. Henrich Co. (June 5, p. 457 — preserve Bowes/Bones & street differences unresolved), and a $50,000 loft building under construction at 2023–[faint] S. Clark St. with A. Kilander & Co. (Aug. 14, p. 350; all four are prospective trade notices citing whole-building cost without proving contract fees or completion).',
          confidence: 'verified'
        },
        {
          title: 'Evidence for the earlier Weber generation',
          text: 'The 1870 census places Joseph with Mathias and Ann Webber. On the 1930 census (2916 Burling St., ED 16-1611, Sheet 18A), Joseph reported his mother’s birthplace as France (vs. Germany in 1880, 1910, and 1920) — a Saarland/border-region variance worth noting while seeking Mathias and Anna Maria’s marriage record.',
          confidence: 'verified'
        },
        {
          title: 'Three-Generation Hospitality at the Weber Home',
          text: 'Mary Bies appears in the 1920 household as “Mother.” In 1940 the daughter Marie is recorded with the Weber surname and marked widowed.',
          confidence: 'verified'
        },
        {
          title: 'The names Joseph and Stewart',
          text: 'Joseph Stewart Moag shares a given name with each grandfather. The records do not identify who chose the names.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium'],
      chartNotes:
        'The 1870 and 1880 schedules differ about the children’s birthplaces, and the 1930 Chicago census (2916 Burling St.) gives France for Joseph’s mother (vs. Germany elsewhere). Federal census index & 1920 district verification: 1910 IL Miracode/Soundex (T1264 r455 n150, top group W160 080-1086-0280, distinct from four other Joseph Weber entries on frame) reads youngest daughter "Angeline" (3) for faint Sheet 10B line 99; for Jan. 23, 1920 (NARA T625 r334 n757, Chicago Ward 23, 2916 Burling, dwelling 63 family 66, lines 38–46 — same return as attached joseph-weber-1920-census.jpg), the corrected district is ED 2292 (overwritten from 2299, corroborated by Sheets 1A n753 & 4A n759 and 1920 Soundex M1559 r472 [IA mislabeled 473] W160 cards n4537–n4538 under "Webber"; ED 2299 Sheet 3A n537 is a different return; continuation card n4538 reads Mary Bies 73 M Germany Na where a dark mark obscures IA n757 line 46 without specifying whose mother, maiden name, or naturalization proof). Chicago directory, corporate-officer, street-renaming & auto-registration continuity (1900–23, Newberry, Audit Co. of NY & Illinois State Archives RS 103.264 — no personal authorship): (1) 1900 Business Directory p. 2397 lists Jacob G. Weber at 244 & 1410 N. Clark (do not assume partner remained John Weppner) alongside distinct "J. Joseph" Weber at 409 N. Clark — separate from Joseph Weber, plumber, 849 Burling on p. 1970 (do NOT assign 409 N. Clark to Joseph B.); (2) Weber-Hofmann / Weber-Hoffman Co. (1905–08): Domestic Engineering (Feb. 18, 1905, Vol. XXX No. 7, p. 43 left col.) reports incorporation of "The Weber-Hoffman Company of Chicago" ($5,000 capital, plumbing business; incorporators J. B. Weber, F. F. Hoffman & Theodore Johnson — report date only, no charter or individual subscription amount), and The Audit Company of New York’s Directory of Directors in the City of Chicago (6th annual ed., May 1, 1906, pp. 208 & 481) independently lists Jos. B. Weber as President & Director and Fred F. Hofmann as Secretary, Treasurer & Director of The Weber-Hofmann Co. at 1410 N. Clark (matching 1906 Lakeside pp. 2405–06 and cleanly separating adjacent Joseph M. Weber of Perfection Broom-corn Harvester Co. at 538 S. Humboldt Ave.); Domestic Engineering (Dec. 5, 1908, Vol. XLV No. 10, p. 286) notes a Nov. 27 burglary at "The Weber-Hoffman Company’s plumbing establishment, at 1410 North Clark street" ($1,000 checks & $125 cash taken; no officer named — proves neither Joseph’s presence nor whether he was still an officer before Diedesch & Blome appear in 1911); and Domestic Engineering (July 5, 1919, Vol. 88 No. 1, p. 30, both columns — exclusion control!) names separate firm "Jacob G. Weber Co., 2841 North Clark Street" (the renumbered former Weber-Hofmann address) on Congress/Ashland & Hammond/Eugenie projects — proving the 2841 N. Clark address cannot assign Jacob G. Weber Co. contracts or family kinship to Joseph B. Weber; (3) 1910 Directory p. 1381 (distinct from Jos. E. at 2105 State) & Classified p. 1674 list "Jos B" plumber at 4753 Evanston Ave. (New Street Names table confirms Lake View’s Evanston Ave. became Broadway on Aug. 15, 1913, while Rogers Park’s Evanston Ave. became Sheridan Rd. — renaming alone does not explain the shop move from 4753 to 4834 Broadway); Domestic Engineering (June 18, 1910, p. 279, bottom right — initials-only lead!) ends the National Assoc. of Master Plumbers Chicago convention Automobile Committee with "J. B. Weber" (keep separate from J. G. Weber on Arrangements, Reception & Mesdames Ladies’ Auxiliary — do NOT assign J. G.’s lines to Joseph or Ida, or infer attendance/car ownership from appointment alone); Domestic Engineering (May 30, 1914, Vol. 67 No. 9, p. 273 — caveated lead!) reports "Joseph G. Webber, formerly at 4753 Broadway ... now located at 4834 Broadway" (matching Joseph B. Weber’s Feb. 1913 & July 1914 classified phone Edgewater 85 while son Joseph G. was only 12 in 1914 — keep the middle-initial/surname spelling conflict visible; the "one block south" move belongs to Arthur Deppmann above); (4) 1920 commercial plumbing contract notices at 4834 Broadway (Domestic Engineering — prospective trade reports citing whole-building estimates; neither plumbing fees nor completion proved): Feb. 7 (Vol. 90 No. 6, p. 301: Jos. B. Weber & heating contractor Geo. A. Henrich, $80,000 tailor shop for John R. Bowes at 2300 S. 56th Ave., Cicero), Feb. 14 (Vol. 90 No. 7, p. 353: J. B. Weber, $170,000 7-story Mutual Tailoring Co. shop at 19 W. Van Buren St.), June 5 (Vol. 91 No. 10, p. 457: J. B. Weber & Geo. A. Henrich Co., $220,000 tailor shop for printed "John R. Bones" at 2640–2666 Clyne Ave. — keep Bowes/Bones & street differences unresolved pending permits), and Aug. 14 (Vol. 92 No. 7, p. 350: J. B. Weber & A. Kilander & Co., $50,000 loft building under construction at 2023–[faint] S. Clark St.); (5) three Illinois Wheel Books (Jan. 1913 No. 7103 p. 90, Apr. 1916 No. 144455 p. 202, Jan.–Feb. 1917 No. 86268 p. 384 [Oakland]) independently confirm Joseph B. Weber at 2916 Burling St. between the disputed 1910/1923 directory prints ("h2016 Burling" — likely ink loss on a degraded "9", since the 1909 renumbering table skips 2010 -> 2018 while mapping old 849 -> 2916, though keep the print reading visible; 1923 Directory p. 2721 & Classified p. 3050 list Jos. B. at 2958 N. Clark alongside Jos. G. plumber r2916 Burling and Mary Bies, wid. Peter, p. 935); (6) 1923 Halsted move, 1924 picnic caption lead & UIC permit map: Domestic Engineering (Nov. 3, 1923, Vol. 105 No. 5, p. 238 col. 2, unsigned — attached scan) directly bridges his 1923 2958 N. Clark shop to "his own new building, which has just been completed at 2911 North Halsted street" (ownership deed & exact move date unverified; bottom Schiller’s Park group photo is unrelated); Domestic Engineering (Sept. 13, 1924, Vol. 108 No. 11, p. 82, top-right photo — provisional captioned lead) labels two sitters at the Aug. 27 Chicago North & Northwest Side Master Plumbers’ Pleasure Club outing (Wayside Inn Picnic Grove) as "R. S. Weber and J. B. Weber" (J. B. Weber at far right; trade, initials & locality suggest Joseph, but no full names, shop address, kinship, or certain portrait identification); and UIC Chicago Building Permits indexes (digital.library.uic.edu/permits-index; image viewer returned HTTP 403, no permit or title verified) map street reel d3xs5jt3t (Halsted) & North books 25 (Apr. 1922–Sept. 26, 1923, d38912101) / 29 (from Sept. 27, 1923, d3f18sq5j) for 2911 N. Halsted, Clark/Clybourn reel d3bv7b59w for 2958 N. Clark (separate from Jacob G. Weber 2841 N. Clark) & 2023 S. Clark (South book 20, d33j3995j), and Van Buren reel d3rv0db2n / Central book 4 (d3kk94n3z) for 19 W. Van Buren (Cicero outside Chicago permits); exclude unrelated Illinois/national namesakes (Wm. Weber East St. Louis, Frank Weber Pontiac, Louis Weber Alhambra, Mr. & Mrs. Jacob G. Weber Apr. 1914, G. A. Weber Tacoma, Pittsburgh Bessemer Bldg. Joseph Weber, Cincinnati Crane-Hawley baseball & asst. treas. J. B. Weber). Six consecutive Library of Congress Chicago White Pages directories (June 1934 p. 1190 col. 1, Dec. 1935 p. 1257 col. 2, June 1937 p. 1333 col. 4 [faint; corroborated against 1935 & 1938], Dec. 1938 p. 1352 col. 1, Sept. 1939 p. 1374 col. 1, and Nov. 1941 p. 1525 col. 1) continuously tie "Jos B, plbg, 2911 N Halsted (LAK vw-9480)" to "r 2916 N Burling (LAK vw-1930)" across 1934–41 (bridging into Sept. 1942 & posthumous June 1943 White Pages — Joseph’s own subscriber listings neither place widowed daughter Marie at 2916 N. Burling in 1935 nor identify her employer, and June 1940 / Nov. 1941 / Sept. 1942 Chicago White Pages jump Moad to Moak with no Moag entry). On the Apr. 15, 1940 schedule (NARA T627 r1009 fr. 201, ED 103-2774 Sheet 62A, HH 208; informant Ida Louise per circled X, §446), widowed daughter Marie carries "Weber" by dash (§444) and "Same House" for 1935 improperly repeats even onto 4-year-old grandson James E. contrary to §§481–482 (do not date Marie’s Chicago move from col. 17). Joseph is continuously documented 1870–1942 (with an earlier Dec. 8, 1942 Chicago Daily Tribune p. 22 insertion of his death notice preceding the Dec. 9 p. 26 notice & obituary — count Dec. 8 & 9 as one death — plus a posthumous June 1943 White Pages subscriber listing at 2911 N. Halsted / 2916 N. Burling; the separate W. Addison "Ida Weber" and N. Mozart / N. Linder "Jos B Weber" directory listings are unrelated). Unconfirmed 1913 trade-press leads: (1) The Plumbers’ Trade Journal (Aug. 15, 1913, p. 253 col. 3) lists initials-only "J. B. Weber" (no address/first name, neither names Ida nor captions him in group photos) on the Chicago Master Plumbers’ Association excursion to Milwaukee aboard the Christopher Columbus; (2) the same Aug. 15, 1913 issue (p. 273) reports "Jos. B. Weber" of Chicago sliding a Buick roadster into a ditch at printed "Knightstown, Ohio" (verify state — likely Indiana) during a 950-mile trip (no street address, unkeyed photo, unreadable plate — Jan. 1913 license 7103 proves car ownership beforehand without confirming the make or trip).',
      nextLookups: [
        'Inspect Illinois State Archives Secretary of State corporate series for Weber-Hofmann Co. / Weber-Hoffman Co. (start under W in Anti-Trust register RS 103.152 [1904–17] for charter number & annual report dates, cross-check daily charter dates before Feb. 18, 1905 in RS 103.120, then pull RS 103.112 incorporation/dissolved charter files & RS 103.125 changes/dissolutions), check whether underlying Illinois automobile license applications survive for Nos. 7103 (1913), 144455 (1916) & 86268 (1917), check June 28–30, 1910 NAMP convention proceedings for Automobile Committee confirmation, and search UIC Chicago Building Permits street indexes & ledgers (Halsted reel d3xs5jt3t & North books 25 [d38912101] / 29 [d3f18sq5j] for the 1923 2911 N. Halsted shop build; Clark/Clybourn reel d3bv7b59w for 2958 N. Clark & 2023 S. Clark [South book 20, d33j3995j]; Van Buren reel d3rv0db2n & Central book 4 [d3kk94n3z] for 19 W. Van Buren; Cicero permits separately for 2300 S. 56th Ave.) plus the Aug. 27, 1924 North & Northwest Side Master Plumbers’ Pleasure Club outing roster to test the "R. S. Weber and J. B. Weber" photograph caption.',
        'Check German St. Boniface Catholic parish microfilms (FHL 1710640 items 6–7 for Ida’s Dec. 1870 baptism; FHL 1710641 items 1–9 for the Sept. 18, 1894 marriage; note cemetery burial does not prove parish of marriage) and any probate petition or receipts in Joseph’s estate after Dec. 7, 1942.'
      ],
      documents: [
        doc('matthewWeberCensus1870'),
        doc('matthewWeberCensus1880'),
        doc('weberBiesMarriage1894'),
        doc('josephWeberDirectors1906'),
        doc('josephWeberCensus1910'),
        doc('josephWeberPlumbers1912'),
        doc('josephWeberPlumbers1915'),
        doc('josephWeberAuto1917'),
        doc('josephWeberDomestic1917'),
        doc('josephWeberCensus1920'),
        doc('josephWeberCicero1920'),
        doc('josephWeberHalsted1923'),
        doc('josephWeberCensus1940'),
        doc('josephWeberPlumbers1942'),
        doc('josephWeberObit1942'),
        doc('josephWeberNotice1942'),
        doc('josephWeberDirectory1943')
      ],
      sources: [
        { label: 'Lakeside Annual Directory of Chicago (1887, p. 1614 — M. S., Joseph & Harry Webber at 341 N. Franklin, Google Books)', url: 'https://books.google.com/books?id=VB9WoDuBaKAC&pg=PA1614&vq=Webber+Mathias' },
        { label: 'Lakeside Annual Directory of Chicago (1900, p. 1970 — Joseph Weber, plumber, 849 Burling, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIXJC8' },
        { label: 'Distinct Listing Check: Chicago Business Directory (1900, p. 2397 — Jacob G. Weber 244/1410 N. Clark vs. Unrelated J. Joseph 409 N. Clark, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIXWRX' },
        { label: 'Domestic Engineering Vol. XXX No. 7 (Feb. 18, 1905, p. 43 — Weber-Hoffman Co. Incorporation Notice: J. B. Weber, F. F. Hoffman & Theodore Johnson, $5,000, Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1905-02-18_30_7/sim_plumbing-heating-piping_1905-02-18_30_7.pdf#page=45' },
        { label: 'Directory of Directors in the City of Chicago (May 1, 1906, pp. 208 & 481 — Jos. B. Weber Pres./Dir. & Fred F. Hofmann Sec./Treas., Weber-Hofmann Co., 1410 N. Clark, Archive.org)', url: 'https://archive.org/download/directoryofdirec00audi/directoryofdirec00audi.pdf#page=491' },
        { label: 'Archival Lookup Guide: Illinois State Archives Secretary of State Corporate Series (RS 103.152, 103.120, 103.112, 103.125 & 103.126 — Route to Weber-Hofmann Charter Files)', url: 'https://ila.axaem.com/web/Series?seriesRid=8107' },
        { label: 'Lakeside Annual Directory of Chicago (1906, p. 2405 — Weber-Hofmann Co., 1410 N. Clark, Google Books)', url: 'https://books.google.com/books?id=LvWS04kgczcC&pg=PA2405&vq=Hofmann+Co' },
        { label: 'Lakeside Annual Directory of Chicago (1906, p. 2406 — Joseph B. Weber, pres., 849 Burling, Google Books)', url: 'https://books.google.com/books?id=LvWS04kgczcC&pg=PA2406&vq=Joseph+B+pres' },
        { label: 'Firm News Lead: Domestic Engineering Vol. XLV No. 10 (Dec. 5, 1908, p. 286 — Nov. 27 Burglary at Weber-Hoffman Co., 1410 N. Clark; No Officer Named, Archive.org)', url: 'https://archive.org/details/sim_plumbing-heating-piping_1908-12-05_45_10/page/n19/mode/1up' },
        { label: 'Chicago Street Renumbering Table (1909, p. 26 — 1410 to 2841 N. Clark, Northwestern Homicide Project)', url: 'https://homicide.northwestern.edu/docs_hc/renumbering/Chicago-Street-Renumbering-1909-Citywide-House-Numbers.pdf#page=30' },
        { label: 'Initials-Only Lead: Domestic Engineering Vol. LI No. 12 (June 18, 1910, p. 279 — NAMP Chicago Convention Automobile Committee "J. B. Weber"; Distinct from J. G. Weber, Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1910-06-18_51_12/sim_plumbing-heating-piping_1910-06-18_51_12.pdf#page=9' },
        { label: 'Lakeside Annual Directory of Chicago (1910, p. 1381 — Jos. B. Weber, plumber, 4753 Evanston Ave., house prints h2016 Burling, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIZMW2' },
        { label: 'Lakeside Classified Directory of Chicago (1910, p. 1674 — Jos. B. Weber, 4753 Evanston Ave., Plumbers & Gasfitters, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIX58I' },
        { label: 'The Plumbers’ Trade Journal (Oct. 15, 1912, p. 589 — Jos. B. Weber, 4753 Evanston Ave., Wisconsin Trip, Archive.org)', url: 'https://archive.org/download/plumberstradejou5219unse/page/n618.jpg' },
        { label: 'Illinois Secretary of State Wheel Books — License No. 7103: Joseph B. Weber, 2916 Burling St., Chicago (Jan. 1913, p. 90, RS 103.264)', url: 'https://oa-isla.libnova.com/view/415504/list-of-automobile-licenses-january-1-1913-to-january-31-1913' },
        { label: 'Street-Renaming Index: Chicago New Street Names (Aug. 15, 1913 — Lake View Evanston Ave. -> Broadway, Chicagology)', url: 'https://chicagology.com/wp-content/themes/revolution-20/chicagoimages8/1913streetnamechanges1.jpg' },
        { label: 'Initials-Only Lead: The Plumbers’ Trade Journal (Aug. 15, 1913, p. 253 — J. B. Weber on Chicago Master Plumbers’ Excursion Roll, Archive.org)', url: 'https://archive.org/download/plumberstradejou5419unse/page/n292.jpg' },
        { label: 'The Plumbers’ Trade Journal (Aug. 15, 1913, p. 273 — Jos. B. Weber Buick Roadster Trip, Unverified Address Lead, Archive.org)', url: 'https://archive.org/download/plumberstradejou5419unse/page/n312.jpg' },
        { label: 'Spelling-Conflict Lead: Domestic Engineering Vol. 67 No. 9 (May 30, 1914, p. 273 — "Joseph G. Webber", 4753 -> 4834 Broadway, Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1914-05-30_67_9/sim_plumbing-heating-piping_1914-05-30_67_9.pdf#page=17' },
        { label: 'The Plumbers’ Trade Journal (Feb. 1, 1915, p. 163 — Jos. B. Weber, 4834 Broadway, $2,500 Pennington Job, Archive.org)', url: 'https://archive.org/download/plumberstradejou5719unse/page/n188.jpg' },
        { label: 'Domestic Engineering Vol. 70 No. 7 (Feb. 13, 1915, p. 220 — Joseph B. Weber, 4834 Broadway, Three-Day Pennington Supervision Trip, Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1915-02-13_70_7/sim_plumbing-heating-piping_1915-02-13_70_7.pdf#page=22' },
        { label: 'Illinois Secretary of State Wheel Books — License No. 144455: Joseph B. Weber, 2916 Burling St., Chicago (Apr. 1916, p. 202, RS 103.264)', url: 'https://oa-isla.libnova.com/view/335993/list-of-automobile-licenses-april-1-1916-to-april-30-1916' },
        { label: 'Illinois Secretary of State Wheel Books — License No. 86268: Joseph B. Weber, 2916 Burling St., Oakland (Jan.–Feb. 1917, Vol. II, p. 384, RS 103.264)', url: 'https://oa-isla.libnova.com/view/336140/list-of-automobile-licenses-january-1-1917-to-february-28-1917' },
        { label: 'Domestic Engineering Vol. 78 No. 6 (Feb. 10, 1917, p. 210 — Joseph Weber, 4834 Broadway, Willow & Linden Plumbing Contract, Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1917-02-10_78_6/sim_plumbing-heating-piping_1917-02-10_78_6.pdf#page=22' },
        { label: 'Exclusion Control: Domestic Engineering Vol. 88 No. 1 (July 5, 1919, p. 30 — Distinct Jacob G. Weber Co. at Former Address 2841 N. Clark, Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1919-07-05_88_1/sim_plumbing-heating-piping_1919-07-05_88_1.pdf#page=30' },
        { label: 'Domestic Engineering Vol. 90 No. 6 (Feb. 7, 1920, p. 301 — Jos. B. Weber, 4834 Broadway, Proposed $80,000 John R. Bowes Tailor Shop, Cicero, Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1920-02-07_90_6/sim_plumbing-heating-piping_1920-02-07_90_6.pdf#page=31' },
        { label: 'Domestic Engineering Vol. 90 No. 7 (Feb. 14, 1920, p. 353 — J. B. Weber, 4834 Broadway, Proposed $170,000 Mutual Tailoring Co. 7-Story Shop, 19 W. Van Buren, Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1920-02-14_90_7/sim_plumbing-heating-piping_1920-02-14_90_7.pdf#page=27' },
        { label: 'Domestic Engineering Vol. 91 No. 10 (June 5, 1920, p. 457 — J. B. Weber, 4834 Broadway, Proposed $220,000 "John R. Bones" Shop, 2640–2666 Clyne Ave., Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1920-06-05_91_10/sim_plumbing-heating-piping_1920-06-05_91_10.pdf#page=29' },
        { label: 'Domestic Engineering Vol. 92 No. 7 (Aug. 14, 1920, p. 350 — J. B. Weber, 4834 Broadway, $50,000 Loft Building, 2023–[Faint] S. Clark St., Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1920-08-14_92_7/sim_plumbing-heating-piping_1920-08-14_92_7.pdf#page=32' },
        { label: 'Chicago City Directory (1923, p. 2721 — Jos. B. Weber 2958 N. Clark [h2016 Burling?] & Jos. G. Weber r2916 Burling, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIPNYO' },
        { label: 'Chicago Classified Directory (1923, p. 3050 — Joseph B. Weber, 2958 N. Clark, Plumbers, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MI65CI' },
        { label: 'Domestic Engineering Vol. 105 No. 5 (Nov. 3, 1923, p. 238 — Joseph B. Weber Moves from 2958 N. Clark to New Building at 2911 N. Halsted, Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1923-11-03_105_5/sim_plumbing-heating-piping_1923-11-03_105_5.pdf#page=30' },
        { label: 'Provisional Portrait Lead: Domestic Engineering Vol. 108 No. 11 (Sept. 13, 1924, p. 82 — Aug. 27 Chicago Master Plumbers’ Outing Caption "R. S. Weber and J. B. Weber", Archive.org)', url: 'https://archive.org/download/sim_plumbing-heating-piping_1924-09-13_108_11/sim_plumbing-heating-piping_1924-09-13_108_11.pdf#page=80' },
        { label: 'Permit Finding-Aid Map: UIC Chicago Building Permits Index & Ledgers (Halsted Reel d3xs5jt3t, North Books 25/29, Clark d3bv7b59w & Van Buren d3rv0db2n; Viewer 403)', url: 'https://digital.library.uic.edu/permits-index' },
        { label: 'Chicago Alphabetical Telephone Directory (June 1934, p. 1190 col. 1 — Jos. B. Weber, 2911 N. Halsted & r2916 N. Burling, LoC usteledirec04775x)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04775x/?sp=291' },
        { label: 'Chicago Alphabetical Telephone Directory (Dec. 1935, p. 1257 col. 2 — Jos. B. Weber, 2911 N. Halsted & r2916 N. Burling, LoC usteledirec04780x)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04780x/?sp=275' },
        { label: 'Chicago Alphabetical Telephone Directory (June 1937, p. 1333 col. 4 — Jos. B. Weber, 2911 N. Halsted & r2916 N. Burling [Faint], LoC usteledirec04787x)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04787x/?sp=231' },
        { label: 'Chicago Alphabetical Telephone Directory (Dec. 1938, p. 1352 col. 1 — Jos. B. Weber, 2911 N. Halsted & r2916 N. Burling, LoC usteledirec04785x)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04785x/?sp=231' },
        { label: 'Chicago Alphabetical Telephone Directory (Sept. 1939, p. 1374 col. 1 — Jos. B. Weber, 2911 N. Halsted & r2916 N. Burling, LoC usteledirec04792x)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04792x/?sp=295' },
        { label: 'Chicago Alphabetical Telephone Directory (Nov. 1941, p. 1525 col. 1 — Jos. B. Weber, 2911 N. Halsted & r2916 N. Burling, LoC usteledirec04797x)', url: 'https://www.loc.gov/resource/gdcmassbookdig.usteledirec04797x/?sp=363' },
        { label: 'Chicago Classified Telephone Directory (Sept. 1942, p. 685 — Jos. B. Weber, Plumbers, LoC)', url: 'https://tile.loc.gov/image-services/iiif/public:gdcmassbookdig:usteledirec04798x:usteledirec04798x_0356/full/4200,/0/default.jpg' },
        { label: 'Chicago Alphabetical Telephone Directory (Sept. 1942, p. 1562 — 2911 N. Halsted & 2916 N. Burling, LoC)', url: 'https://tile.loc.gov/image-services/iiif/public:gdcmassbookdig:usteledirec04800x:usteledirec04800x_0371/full/4200,/0/default.jpg' },
        { label: 'Chicago Alphabetical Telephone Directory (June 1943, p. 1584 — Posthumous Shop & Residence Listing, LoC)', url: 'https://tile.loc.gov/image-services/iiif/public:gdcmassbookdig:usteledirec04807x:usteledirec04807x_0379/full/4200,/0/default.jpg' },
        { label: 'Chicago Daily Tribune — Joseph B. Weber Earlier Death Notice (Dec. 8, 1942, p. 22)', url: 'https://www.newspapers.com/image/370746557/' },
        { label: 'Chicago Tribune — Joseph B. Weber Obituary & Death Notice (Dec. 9, 1942, p. 26)', url: 'https://www.newspapers.com/image/370748612/' },
        { label: 'Cook County Marriage Certificate — Joseph B. Weber & Ida Bies (Sept. 18, 1894)', url: 'https://www.ancestry.com/' },
        { label: '1910 U.S. Federal Census — Joseph B., Ida & Children (2916 Burling St.)', url: 'https://www.ancestry.com/imageviewer/collections/7884/images/31111_4328163-00985' },
        { label: 'Census Index: 1910 Illinois Miracode/Soundex — W160 Joseph Weber Household, Top Group (T1264 Roll 455 n150, Archive.org)', url: 'https://archive.org/download/soundex1910il455/page/n150.jpg' },
        { label: 'Census Index: 1920 Illinois Soundex — W160 "Webber, Joseph B." Card 1 Naming ED 2292 & 2916 Burling (M1559 Roll 472 n4537, Archive.org)', url: 'https://archive.org/download/soundex1920il472/page/n4537.jpg' },
        { label: 'Census Index: 1920 Illinois Soundex — W160 "Webber, Joseph B." Continuation Card 2 Naming Angela, Robert & Mary Bies (M1559 Roll 472 n4538, Archive.org)', url: 'https://archive.org/download/soundex1920il472/page/n4538.jpg' },
        { label: '1920 U.S. Federal Census — Chicago Ward 23, ED 2292 Sheet 3A, 2916 Burling, "Webber, Joseph B." (NARA T625 Roll 334 n757, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu334unit/page/n757.jpg' },
        { label: 'District-Verification Lead: 1920 U.S. Census Chicago Ward 23 Headings — ED 2292 Sheets 1A/3A/4A (n753/n757/n759) vs. Distinct ED 2299 Sheet 3A (n537, NARA T625 Roll 334, Archive.org)', url: 'https://archive.org/details/14thcensusofpopu334unit/page/n753/mode/1up' },
        { label: '1930 U.S. Federal Census — Joseph B. & Eda [Ida] Weber (2916 Burling St., Archive.org)', url: 'https://archive.org/download/illinoiscensus00reel485/page/n464.jpg' },
        { label: '1940 U.S. Federal Census — Chicago ED 103-2774 Sheet 62A, 2916 Burling St. (NARA T627 Roll 1009, Frame 201)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/il/cook-county/ed/103-2774/m-t0627-01009-00201.jpg' },
        { label: '1940 U.S. Census Instructions (pp. 41 & 48, §§444, 481–482 — Dash Surnames & 1935 Residence Rules, Census.gov)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1940instructions.pdf#page=50' },
        { label: '1870, 1880, 1900 & 1920 U.S. Federal Censuses (Chicago, IL)', url: 'https://www.ancestry.com/' },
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
      tagline: 'Ida Bies of Chicago, wife of Joseph B. Weber',
      summary:
        'Ida was 23 on the 1894 license. The 1910, 1920, and 1930 Chicago censuses (2916 Burling St.) give Illinois as her birthplace and Germany for both parents; her mother Mary (Sturzel) Bies’s 1929 Tribune obituary directly names daughter Ida Weber.',
      tidbits: [
        {
          title: 'Mary Bies at 2916 Burling Street',
          text: 'The 1920 schedule calls Mary “Mother,” and Mary (née Sturzel) Bies’s Mar. 28, 1929 Chicago Tribune notice names daughter Ida Weber alongside siblings George M., Amelia Olson, and Dorothea Juhnke. Obtain Ida’s baptism and death certificate to verify Peter and Mary’s German parish of origin.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      chartNotes:
        'The 1894 marriage, 1910–1940 censuses (1910 IL Miracode/Soundex T1264 r455 n150 top group W160 080-1086-0280 lists Ida 39 & six children incl. "Angeline" 3; on Jan. 23, 1920, NARA T625 r334 n757 Chicago Ward 23, 2916 Burling lines 38–46 — same return as attached joseph-weber-1920-census.jpg — the corrected district is ED 2292 [overwritten from 2299, verified across Sheets 1A n753 & 4A n759 and Soundex M1559 r472 W160 n4537 under "Webber"; ED 2299 Sheet 3A n537 is a different return]; on Apr. 15, 1940, NARA T627 r1009 fr. 201, ED 103-2774 Sheet 62A HH 208, Ida Louise bears the circled-X informant mark per §446 [enumerator Helen Shoaf signed; no family signature], reporting widowed daughter Marie by dash surname [§444] — note "Same House" for 1935 improperly repeats onto 4-year-old grandson James E. contrary to §§481–482, so do not date Marie’s Chicago return from col. 17), 1929 maternal obituary, Dec. 8, 1942 earlier Tribune notice of husband Joseph B. Weber (naming wife Ida Louise, née Bies — same death as Dec. 9), and 1943 death notice are documented. 1880 Chicago screen: NARA T9 Roll 196 PDF p. 242 (ED 146 p. 11, June 4, lines 18–42 covering odd numbers around 733 Milwaukee Ave., plus 1880 IL Soundex B200 frames 831–877) yields no secure Peter/Mary/Ida Bies household (overwriting obscures house numbers; proves no absence — check ED 146 supplementary returns & St. Boniface baptisms FHL 1710640). Treat the Saarland/Alsace-Lorraine village origin for Peter and Mary Bies as leads.',
      documents: [
        doc('weberBiesMarriage1894'),
        doc('josephWeberCensus1910'),
        doc('josephWeberCensus1920'),
        doc('josephWeberCensus1940'),
        doc('idaBiesObit1943')
      ],
      sources: [
        { label: 'Address Screen (Negative): 1880 U.S. Census Chicago ED 146 p. 11 — Odd Side Near 733 Milwaukee Ave. (NARA T9 Roll 196 PDF p. 242, Archive.org)', url: 'https://archive.org/download/10thcensus0196unit/10thcensus0196unit.pdf#page=242' },
        { label: '1910 U.S. Federal Census — Joseph B. & Ida Weber (2916 Burling St.)', url: 'https://www.ancestry.com/imageviewer/collections/7884/images/31111_4328163-00985' },
        { label: 'Census Index: 1910 Illinois Miracode/Soundex — W160 Joseph & Ida Weber Household (T1264 Roll 455 n150, Archive.org)', url: 'https://archive.org/download/soundex1910il455/page/n150.jpg' },
        { label: 'Census Index: 1920 Illinois Soundex — W160 "Webber, Joseph B." & Ida Louise Card 1, ED 2292 (M1559 Roll 472 n4537, Archive.org)', url: 'https://archive.org/download/soundex1920il472/page/n4537.jpg' },
        { label: '1920 U.S. Federal Census — Chicago Ward 23, ED 2292 Sheet 3A, 2916 Burling, Ida Louise "Webber" (NARA T625 Roll 334 n757, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu334unit/page/n757.jpg' },
        { label: 'District-Verification Lead: 1920 U.S. Census Chicago Ward 23 Headings — ED 2292 Sheets 1A/3A/4A (n753/n757/n759) vs. Distinct ED 2299 Sheet 3A (n537, NARA T625 Roll 334, Archive.org)', url: 'https://archive.org/details/14thcensusofpopu334unit/page/n753/mode/1up' },
        { label: '1930 U.S. Federal Census — Joseph B. & Eda [Ida] Weber (2916 Burling St., Archive.org)', url: 'https://archive.org/download/illinoiscensus00reel485/page/n464.jpg' },
        { label: '1940 U.S. Federal Census — Chicago ED 103-2774 Sheet 62A, 2916 Burling St., Informant Ida Louise (NARA T627 Roll 1009, Frame 201)', url: 'https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/il/cook-county/ed/103-2774/m-t0627-01009-00201.jpg' },
        { label: '1940 U.S. Census Instructions (pp. 41 & 48, §§444, 481–482 — Dash Surnames & 1935 Residence Rules, Census.gov)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1940instructions.pdf#page=50' },
        { label: 'Chicago Daily Tribune — Husband Joseph B. Weber Earlier Death Notice Naming Ida Louise, née Bies (Dec. 8, 1942, p. 22)', url: 'https://www.newspapers.com/image/370746557/' },
        { label: 'Chicago Tribune — Ida (Bies) Weber Death Notice (July 6, 1943, p. 24)', url: 'https://www.newspapers.com/image/372158298/' },
        { label: 'Cook County Marriage Certificate (Sept. 18, 1894) & 1900/1920 Censuses', url: 'https://www.ancestry.com/' },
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
      birthPlace: 'Ireland (County Armagh according to son Stewart’s death record)',
      deathPlace: 'Detroit, Michigan',
      branch: 'moag',
      generation: 5,
      status: 'verified',
      tagline: 'Irish-born cabinet maker & Detroit salesman; married Rachel Isabella Jones in Hamilton (Aug. 22, 1871)',
      summary:
        'Enumerated in his parents’ Montague, Lanark County household in 1861 (age 10) and 1871 (age 20, cabinet maker), Andrew married Rachel Isabella Jones in Hamilton, Ontario on August 22, 1871 (naming parents Stewart & Margaret Moag and Benjamin & Phebe Jones). He settled in Owen Sound (1881) and later Detroit, dying March 22, 1916 of lobar pneumonia at 188 Owen Ave.',
      tidbits: [
        {
          title: 'Aug. 22, 1871 Hamilton Marriage & Apr. 9, 1897 Almonte Gazette Obituary Bridge Smith’s Falls to Detroit',
          text: 'The Wentworth County marriage register (p. 112; officiated by Rev. Robert Cade — pastor of Hamilton’s Gore & Hughson Primitive Methodist congregation per Sutherland’s 1871–72 directory p. 3, though venue and membership are not inferred) locks Andrew Moag’s Aug. 22, 1871 wedding to Rachel Isabella Jones (witnessed by Louisa Jones and James Gully), naming parents Stewart & Margaret Moag and Benjamin & Phebe Jones. Father Stewart Moag’s Apr. 9, 1897 Almonte Gazette obituary (p. 3) independently seals the cross-border link by naming surviving sons "Andrew, of Detroit, and James and John, of Smith’s Falls."',
          confidence: 'verified'
        },
        {
          title: '1861–1871 Montague Childhood, Ontario Trajectory (Hamilton -> 1876 Paisley Directory -> Owen Sound) & 1916 Death Listings',
          text: 'The 1861 Montague census shows Irish-born children Mary (14), James (12), and Andrew (10) followed by younger brothers Stuart Jr. (8) and John (6) born in Upper Canada — bracketing the Moag family’s Ireland-to-Ontario migration to c. 1851–53. Ontario civil birth registers, J. H. Brownell’s May 1876 Directory for the County of Bruce (Paisley p. 166: "Moag, Andrew, cabinetmaker", between Thos Mitchell and Alex Murdoch — contemporaneous with his Paisley residence; p. 163 notes three cabinet factories without identifying his employer, street, or kin), and 1940–43 delayed declarations by maternal aunt Louisa Brooks track Andrew and Rachel Isabella’s family across Ontario: Stewart (b. Dec. 11, 1871 Hamilton, #002531 & #480, informant cabinet maker Andrew Moag), Benjamin F. (b. June 23, 1875 Paisley, delayed #901674; m. Etta B. Hunter Mar. 8, 1905 Smiths Falls #011803), Mary / Mary Louise (contemporaneous June 22, 1877 Paisley birth #002518 [indexed R S Jones] kept strictly separate from May 4, 1879 delayed declaration #901596 notarized by grandson Edwin S. Moag; m. William H. Leavens July 1, 1905 Detroit #46534, witnesses Walter Jones & Margaret Moag), Margaret (b. July 15, 1881 Owen Sound, delayed #901699), Isabella (b. July 31, 1883 Owen Sound #009540, father Andrew Moag mechanic), and John (b. Apr. 3, 1886 Owen Sound #010249, father cabinet maker; later Dr. J. A. Moag — distinct from Detroit-born grandson John Andrew Moag, 1900–1937). The March 28, 1916 Detroit Evening Times (p. 11) independently confirmed Andrew’s death at 188 Owen (age 65, lobar pneumonia).',
          confidence: 'verified'
        },
        {
          title: '1904 Edwards Mystery Solved: Daughter Isabella Married Robert Edwards (1904), Divorced (1909) & Wed Wm. D. C. Moebs (1913)',
          text: 'Civil vital records completely solve why the Aug. 10, 1904 Detroit News announcement of daughter "Isabell P." marrying "Robert E. Edwards" left no Edwards surname in Isobelle’s 1930 notices: Windsor Schedule B marriage #007508 (July 21, 1904, D. H. Hind) confirms Isabel L. Moag (19, b. Ontario, parents Andrew Moag & Isabel Jones) wed Detroit barber Robt [T.?] Edwards (22, b. Ohio); two Michigan divorce returns follow — #32569 (Wayne Circuit, filed Feb. 7, 1908, citing Sandwich, withdrawn Oct. 24, 1908; allegations not findings) and #33830 (filed Oct. 27, 1908, citing Windsor, uncontested absolute divorce granted Jan. 5, 1909); and Detroit marriage #92305 (Mar. 24, 1913, Geo. C. Haas) records "Isabella L. Edwards" (maiden name Moog [Moag], one prior marriage, parents Andrew Moag & Isabelle Jones) marrying Wm. D. C. Moebs — directly matching "Mrs. W. D. C. Moebs" in 1930 (retain initial differences and age discrepancies vs. her July 31, 1883 Owen Sound birth #009540).',
          confidence: 'verified'
        }
      ],
      chartNotes:
        '1900 Detroit census (June 8, 1900, Ward 8 ED 84 Sheet 11A, stamped 331, lines 28–33, 137 National Ave., T623 r750 n146; indexed on 1900 MI Soundex T1052 r139 n2830 — same enumeration) records Irish cabinetmaker Andrew (b. Mar. 1850 vs. Mar. 4, 1851 on 1916 death cert; immig. 1886, 14 yrs, Pa [first papers — NOT yet naturalized]) and Canadian-born wife R. I. (Aug. 1852, parents Wales/Wales, 8 born / 7 living; 30 yrs married exceeds completed years since Aug. 22, 1871 Hamilton marriage) with daughters Kate (June 1878), Mary (May 1879 — aligns with delayed declaration #901596 notarized by Edwin), Margaret (July 1881), and Isabelle (July 1883). Address maps, concordance & 1910 comparison (neither occupancy continuity nor 1910 location established): 1897 Sanborn Detroit Vol. 2 Key & Sheet 26 (LoC) place 137 National Ave. (between Perry & Spruce in odd sequence 145, 141, 139, 137, 135, 131 — matching the 1900 enumeration sequence; Fourteenth & Linden appears separately around sheets 54–55) at a small dwelling ("D") set farther back than 139 and 135 (3 yrs before 1900; no owner/rebuilding conclusion); by 1910 (Ward 8 ED 113 Sheet 4A stamped 284, T624 r683 fr. 577 lines 41–45, dw. 82 fam. 92), Geo. E. Walther’s family occupied 137 National (does not locate the Moags in 1910 or date their move); Detroit’s 1921 Manson house-number concordance (printed pp. 124 & 128, PDF pp. 137 & 141) renumbers odd 137 National -> 2715 National and even 188 Owen -> 514 Owen (after 158 -> 336) for deed/directory tracing. Because Andrew still shows "Pa" in June 1900, reconsider son Stewart’s 1920 "Na / fathers Papers" notation (1920 Instructions p. 29, ¶¶129 & 132) before assuming Andrew completed naturalization before Stewart turned 21 (Dec. 1892): prioritize a declaration of intention before June 1900 and a later final petition across DPL Burton BHC 1257 (Detroit Recorder’s Court naturalizations 1854–1906 & declarations 1860–1906), Wayne Co. RG 85-36, and NARA Chicago RG 21 (registers 71962661/18215980 & applications 71962684/1151178). 1910 Detroit Census recovered (resolving earlier faint Miracode T1268 r136 n455 & excluded ED 114 sh. 3B–4B): NARA T624 r683 PDF p. 727 (Ward 8 ED 118 Sheet 3A, stamped 61, Apr. 16, 1910, Lysander Ave., dw. 65 fam. 75, lines 35–37, rented house R/H — distinct from unrelated Isabella/Margaret on p. 767) enumerates Andrew (59, Ire. English, M1 39 yrs [vs. 38 completed yrs since Aug. 22, 1871 — retain both], overwritten arrival, Na [vs. Pa in June 1900 — strongly targets 1900–10 final papers without settling date], uncertain job title with "Sewing Machine" legible), Isabella (57, Can. Welsh, both parents Wales Welsh, 8 born / 7 living), and daughter Margaret S. (27 [vs. 28 from 1881 declaration], Can. English, Nurse). Lysander Ave. address comparison leads (no footprint or continued occupancy assigned): the census house reads 295 (possibly 285; adjacent Spitler & Seymour entries appear to end in 7); Detroit’s 1921 Manson table (p. 105 / PDF p. 118) converts odd 277 -> 1751 and 285 -> 1765 before jumping to 313 (leaving 295 unresolved); 1897 Sanborn Vol. 2 Sheet 85 shows even 300/292/288 on the north side and undeveloped lots east of the corner German Lutheran church (299); and later Detroit municipal Sanborn Vol. 2 Sheet 90 (v2p090.tif) marks corner 299/1793 beside Emmaus Evangelical Lutheran Church and 1753/1751 (old 279/277) east of the alley. Keep the contemporaneous June 22, 1877 Paisley birth entry #002518 (Mary Moag, indexed R S Jones) strictly separate from the May 4, 1879 delayed declaration #901596 for Mary Louise Moag until Paisley parish/burial checks or a clearer 1881 census scan resolve whether one or two children existed. Collateral lead: Arnprior birth #039411 (Dec. 29, 1905 [indexed 1906], Renfrew Co.) records Gertrude Isabel Moag to merchant Benjamin Frederick Moag & Henrietta Isabella Hunter (neither grandparent named).',
      nextLookups: [
        'Search Paisley, Bruce Co. 1875–77 village assessment rolls, signed petitions, and baptism/burial registers (1877–80) alongside Owen Sound rolls through April 1886 and a clearer scan of the 1881 Owen Sound census to reconcile the June 22, 1877 birth (#002518) vs. May 4, 1879 delayed birth (#901596) for Mary / Mary Louise Moag; check Grace Episcopal Church (Detroit; Rector John McCarroll, 1905 Clerical Directory pp. 188, 364) for the July 1, 1905 Leavens–Moag register.',
        'Search Andrew Moag’s declaration of intention (before June 1900, per 1900 "Pa") and final naturalization papers (especially 1900–10, per 1910 "Na") in DPL Burton BHC 1257 (Detroit Recorder’s Court 1854–1906) / MS/Detroit Recorders Court (declarations 1860–1906), Wayne Co. RG 85-36, and NARA Chicago RG 21; check 1909–11 Detroit reverse directories on Lysander Ave. (including neighbors Spitler & Seymour from ED 118 sh. 3A lines 33 & 38) to resolve house 295 vs. 285 (rented house R/H) and Andrew’s sewing-machine employer, and use 1921 Manson conversions (137 National -> 2715; 188 Owen -> 514) for post-1921 deed checks.'
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      documents: [
        doc('stuartMoagCensus1861'),
        doc('stewartMoagLanark1871'),
        doc('andrewMoagMarriage1871'),
        doc('stewartMoagBirth1871'),
        doc('andrewMoagPaisley1876'),
        doc('andrewMoagOwenSound1881'),
        doc('stuartMoagObit1897'),
        doc('moagClancyMarriage1899'),
        doc('andrewMoagCensus1900'),
        doc('andrewMoagCensus1910'),
        doc('isabelMoagEdwardsMarriage1904'),
        doc('maryMoagLeavensMarriage1905'),
        doc('isabellaEdwardsMoebsMarriage1913'),
        doc('andrewMoagDeath1916'),
        doc('andrewMoagNotice1916'),
        doc('andrewMoagDeathList1916'),
        doc('stewartMoagDeath1926'),
        doc('isobelleMoagDeath1930'),
        doc('maryLouiseMoagDelayedBirth1943')
      ],
      sources: [
        { label: '1861 Census of Canada West — Montague, Lanark Co., ON (Stuart, Margaret & Andrew Moag, LAC)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4391940_00504.jpg' },
        { label: '1871 Census of Canada — Montague, Lanark South, ON (Stewart & Andrew Moag)', url: 'https://www.ancestry.com/' },
        { label: 'Ontario Marriage Register — Andrew Moag & Rachel Isabella Jones (Aug. 22, 1871, Hamilton)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_4-0512' },
        { label: 'Church Locator: Sutherland’s Hamilton Directory (1871–72, p. 3 — Marriage Officiant Rev. Robert Cade, Primitive Methodist, Gore & Hughson, Archive.org)', url: 'https://archive.org/download/187172SutherlandsHamiltonCityDirectory/page/n76.jpg' },
        { label: 'Ontario Birth Register #002531 — Son Stewart Moag (Dec. 11, 1871, Hamilton; parallel #480)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_4-0158' },
        { label: 'Ontario Parallel Birth Register #480 — Son Stewart Moag (Dec. 11, 1871, Hamilton)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS940_10-0945' },
        { label: 'Ontario Delayed Birth #901674 — Son Benjamin Moag (June 23, 1875, Paisley; Louisa Brooks, Apr. 3, 1940)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS933_4-0840' },
        { label: 'Directory for the County of Bruce, Ontario (May 1876, Paisley p. 166 — "Moag, Andrew, cabinetmaker", Archive.org)', url: 'https://archive.org/download/directoryforcoun00brow/directoryforcoun00brow.pdf#page=186' },
        { label: 'Ontario Birth Register #002518 — Mary Moag (June 22, 1877, Paisley; indexed R S Jones)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_27-0390' },
        { label: 'Ontario Delayed Birth #901596 — Mary Louise Moag (May 4, 1879, Paisley; Louisa Brooks & Notary Edwin S. Moag, Oct. 1943)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS933_7-0871' },
        { label: '1881 Census of Canada — Owen Sound, Grey North, ON (Andrew & Isabella Moag)', url: 'https://www.ancestry.com/' },
        { label: 'Ontario Delayed Birth #901699 — Daughter Margaret Moag (July 15, 1881, Owen Sound; Louisa Brooks, Oct. 6, 1943)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS933_8-1735' },
        { label: 'Ontario Birth Register #009540 — Daughter Isabella Moag (July 31, 1883, Owen Sound)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_59-0156' },
        { label: 'Ontario Birth Register #010249 — Son John Moag (Apr. 3, 1886, Owen Sound)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_76-0105' },
        { label: 'The Almonte Gazette — Father Stewart Moag Obituary Naming Son "Andrew, of Detroit" (Apr. 9, 1897, p. 3, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1897/1897-04-09-03.pdf' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 2 Key (1897 — Locating National Ave. at Perry & Spruce on Sheet 26, LoC)', url: 'https://tile.loc.gov/image-services/iiif/service:gmd:gmd411m:g4114m:g4114dm:g03985189702:03985_02_1897-0000/full/pct:25/0/default.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 2 Sheet 26 (1897 — 137 National Ave. Set-Back Dwelling Footprint, LoC)', url: 'https://tile.loc.gov/image-services/iiif/service:gmd:gmd411m:g4114m:g4114dm:g03985189702:03985_02_1897-0026/full/pct:50/0/default.jpg' },
        { label: '1900 U.S. Federal Census — Andrew & R. I. Moag, 137 National Ave., Detroit (Ward 8 ED 84 Sheet 11A, NARA T623 r750 n146, Archive.org)', url: 'https://archive.org/download/12thcensusofpopu750unit/page/n146.jpg' },
        { label: 'Index Locator: 1900 Michigan Soundex M200 — Andrew & R. I. Moag, 137 National Ave. (NARA T1052 r139 n2830, Archive.org)', url: 'https://archive.org/download/soundex1900mi139/page/n2830.jpg' },
        { label: 'Address Comparison: 1910 U.S. Census Detroit Ward 8 ED 113 Sh. 4A — Geo. E. Walther at 137 National Ave. (NARA T624 r683 fr. 577, Archive.org)', url: 'https://archive.org/download/13thcensus1910po683unit/page/n577/scale:4.jpg' },
        { label: 'Index Lead (Faint): 1910 Michigan Miracode M200 — Probable Andrew, Isabella & Margaret Moag, Detroit (NARA T1268 r136 n455, Archive.org)', url: 'https://archive.org/download/soundex1910mi136/page/n455.jpg' },
        { label: 'Excluded Comparison: 1910 U.S. Census Detroit Ward 8 ED 114 Sh. 3B–4B — Family 77 (Thompson) & Dwelling 77 Excluded (NARA T624 r683 PDF pp. 606–608, Archive.org)', url: 'https://archive.org/download/13thcensus1910po683unit/13thcensus1910po683unit.pdf#page=606' },
        { label: '1910 U.S. Federal Census — Andrew, Isabella (Can. Welsh) & Margaret Moag, Lysander Ave., Detroit (Ward 8 ED 118 Sheet 3A, NARA T624 r683 PDF p. 727, Archive.org)', url: 'https://archive.org/download/13thcensus1910po683unit/13thcensus1910po683unit.pdf#page=727' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 2 Sheet 85 (1897 — Lysander at 12th & Avery, Pre-1910 Block Context, LoC)', url: 'https://tile.loc.gov/image-services/iiif/service:gmd:gmd411m:g4114m:g4114dm:g03985189702:03985_02_1897-0085/full/pct:50/0/default.jpg' },
        { label: 'Address Map Lead: Detroit Municipal Revised Sanborn Vol. 2 Sheet 90 (Lysander bet. 12th & Avery, Corner 299/1793 & 277/1751; Comparison Only)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Sanborn/v2p090.tif' },
        { label: 'Address Concordance: Detroit 1921 Manson Table — Lysander Street (p. 105 / PDF p. 118: 277 -> 1751, 285 -> 1765, 295 Unlisted)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=118' },
        { label: 'Address Concordance: Detroit 1921 Manson Table (pp. 124 & 128 / PDF pp. 137 & 141 — 137 National -> 2715; 188 Owen -> 514)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=137' },
        { label: 'Ontario Marriage Register #007508 — Daughter Isabel L. Moag & Robt [T.?] Edwards (July 21, 1904, Windsor)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_113-1304' },
        { label: 'The Detroit News — Moag & Edwards Marriage Notice (Aug. 10, 1904, p. 8)', url: 'https://www.newspapers.com/image/1377941353/' },
        { label: 'Ontario Marriage Register #011803 — Son Benjamin F. Moag & Etta B. Hunter (Mar. 8, 1905, Smiths Falls)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_118-0860' },
        { label: 'Detroit Free Press — Daughter Mary Louise Moag & William H. Leavens Engagement (June 25, 1905, p. 28)', url: 'https://www.newspapers.com/image/1048668242/' },
        { label: 'Michigan Marriage Return #46534 — Daughter Mary L. Moag & William H. Leavens (July 1, 1905, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342378-00519' },
        { label: 'American Church Clergy (1905, pp. 188 & 364 — Rector John McCarroll, Grace Episcopal, Detroit Locator)', url: 'https://www.episcopalarchives.org/files/clerical-directories/1905_Clerical_Directory.pdf#page=184' },
        { label: 'Collateral Lead: Ontario Birth Register #039411 — Gertrude Isabel Moag (Dec. 29, 1905 [indexed 1906], Arnprior)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_181-0887' },
        { label: 'Michigan Divorce Return #32569 — Isabella & Robert L. Edwards (Wayne Circuit, 1908 Withdrawn Lead)', url: 'https://www.ancestry.com/imageviewer/collections/9092/images/41327_335104-00078' },
        { label: 'Michigan Divorce Return #33830 — Isabelle Moag Edwards & Robert Edwards (Divorce Granted Jan. 5, 1909 Lead)', url: 'https://www.ancestry.com/imageviewer/collections/9092/images/41327_335104-00453' },
        { label: 'Michigan Marriage Return #92305 — Daughter Isabella L. Edwards (née Moag) & Wm. D. C. Moebs (Mar. 24, 1913, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342302-00248' },
        { label: 'Michigan Certificate of Death — Andrew Moag (Mar. 22, 1916, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'The Detroit News — Death Notice (Mar. 23, 1916, p. 27)', url: 'https://www.newspapers.com/image/1378321874/' },
        { label: 'The Detroit News Tribune — The Death List (Mar. 26, 1916, p. 17)', url: 'https://www.newspapers.com/image/1378322456/' },
        { label: 'Detroit Evening Times — Deaths: Andrew Moag, 188 Owen (Mar. 28, 1916, p. 11)', url: 'https://www.newspapers.com/image/835252073/' },
        { label: '1920 U.S. Census Instructions to Enumerators (p. 29, ¶¶129 & 132 — Derivative "fathers Papers" Rule, Census.gov)', url: 'https://www.census.gov/content/dam/Census/programs-surveys/decennial/technical-documentation/questionnaires/1920instructions.pdf#page=15' },
        { label: 'Detroit Public Library Burton Historical Collection — BHC 1257 Detroit Recorder’s Court Naturalizations Guide', url: 'https://www.detroitpubliclibrary.org/research/burton-historical-collection/michigan-and-detroit-selected-genealogical-resources' },
        { label: 'The Detroit News — Widow Isobelle Moag Death Notice (Aug. 27, 1930, p. 34)', url: 'https://www.newspapers.com/image/1379017239/' }
      ]
    },
    {
      id: 'isobelle-jones-moag',
      nextLookups: [
        "Compare 1852–53 baptisms in Hamilton and Brantford for a daughter of Benjamin Jones and Phoebe. Check the parents’ residence on the entry.",
        "Check 1940–43 Detroit directories, 1940 census, or Detroit–Windsor border crossings to test whether Windsor resident Sarah Louise (Jones) Horsburgh Brooks (d. Sept. 6, 1946) was the Detroit declarant Louisa J. Brooks on the 1940–43 Moag birth statements, and check Paisley 1877–80 parish records to reconcile Mary’s 1877 (#002518) vs. 1879 (#901596) dates.",
        "Check 1909–11 Detroit reverse directories on Lysander Ave. (including neighbors Spitler & Seymour from 1910 ED 118 sh. 3A lines 33 & 38) to resolve house 295 vs. 285 (rented house R/H) and check leasing records rather than assuming ownership; check 1920 MI Soundex under married daughter Mary Louise Leavens (1920 r158 Gertrude/John & r159 Margaret/Rachel sampling found no secure match), use 1921 Manson conversions (137 National -> 2715 & 188 Owen -> 514) for deed checks, and check Michigan nursing registration for daughter Margaret (nurse in 1910 & Dept. of Health nurse in 1930) to verify identity."
      ],
      name: 'Isobelle Rachel (Jones) Moag',
      maidenName: 'Jones',
      dates: 'Aug. 23, 1852 – Aug. 25, 1930',
      birthYear: 1852,
      deathYear: 1930,
      birthPlace: 'Hamilton or Brantford, Ontario, Canada',
      deathPlace: 'Detroit, Michigan',
      branch: 'moag',
      generation: 5,
      status: 'conflict',
      tagline: 'Daughter of Benjamin Jones and Phoebe Phillips; wed Andrew Moag in Hamilton (Aug. 22, 1871)',
      summary:
        'Her August 22, 1871 Hamilton marriage register (as Rachel Isabella Jones, witnessed by sister Louisa Jones) and her 1930 Detroit death certificate both identify parents Benjamin Jones and Phoebe Phillips and husband Andrew Moag. Her 1930 certificate gives Hamilton as birthplace (vs. Brantford on son Stewart’s 1926 certificate), and her August 1930 Detroit notices document her 13398 Terry Ave. residence and seven children.',
      tidbits: [
        {
          title: 'Aug. 22, 1871 Hamilton Wedding & Two Accounts of Benjamin’s Origin',
          text: 'The 1871 Hamilton marriage return (officiated by Rev. Robert Cade, pastor of Hamilton’s Gore & Hughson Primitive Methodist congregation per Sutherland’s 1871–72 directory p. 3 — congregation locator only, neither venue nor membership inferred) names Rachel Isabella Jones (residing Hamilton, parents Benjamin & Phebe Jones) with witness Louisa Jones — locking her into Benjamin Jones’s 1871 St. Lawrence Ward household alongside Louisa (17). Isobelle’s 1930 certificate gives Wales for both parents, whereas the 1871 census enters England/English for Benjamin.',
          confidence: 'conflict'
        },
        {
          title: 'Seven Children Documented Across Ontario & Detroit (Solving the 1904 Edwards -> 1913 Moebs Link)',
          text: 'Ontario civil births and 1940–43 delayed declarations by maternal aunt Louisa Brooks corroborate all children named in Isobelle’s Aug. 27, 1930 notices (13398 Terry Ave.): Stewart (Dec. 11, 1871 Hamilton #002531/#480), Benjamin F. (June 23, 1875 Paisley #901674; m. Etta B. Hunter Mar. 8, 1905 Smiths Falls #011803), Mary / Mary Louise (June 22, 1877 Paisley #002518 kept distinct from May 4, 1879 delayed #901596 notarized by grandson Edwin S. Moag; m. William H. Leavens July 1, 1905 Detroit #46534, witnesses Walter Jones & Margaret Moag), Margaret (July 15, 1881 Owen Sound #901699), Isabella (July 31, 1883 Owen Sound #009540), and John (Apr. 3, 1886 Owen Sound #010249; Dr. J. A. Moag). Civil records also resolve the Aug. 10, 1904 Edwards announcement: daughter Isabel L. Moag wed barber Robt [T.?] Edwards in Windsor on July 21, 1904 (#007508), divorced him on Jan. 5, 1909 (#33830, after withdrawing #32569), and married Wm. D. C. Moebs in Detroit on Mar. 24, 1913 (#92305, maiden name Moag, parents Andrew Moag & Isabelle Jones) — directly matching Mrs. W. D. C. Moebs in 1930.',
          confidence: 'verified'
        },
        {
          title: 'Sister Louisa Brooks — 1882 Windsor Remarriage (#002782) & 1940–43 Birth Declarations',
          text: 'Maternal aunt Louisa J. Brooks of Detroit signed three retrospective Ontario birth declarations (1940 for Benjamin #901674; Oct. 1943 for Mary Louise #901596 & Margaret #901699) attesting she assisted her sister Rachael Isabelle Jones in Paisley and Owen Sound. Windsor marriage #002782 (Feb. 22, 1882) documents Hamilton-born widow Louise Horsburgh (26, parents Benjamin Jones & Phoebe Jones; witnesses Charles B. & Charlotte Jones) marrying cutter Richard O. Brooks (28, NY) — strongly matching Isobelle’s 1871 wedding witness Louisa Jones, though cross-border proof tying Windsor’s Sarah Louise Brooks (d. Sept. 6, 1946 Windsor, 3 children in Detroit) directly to the 1940–43 Detroit declarant remains open.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        '1900 & 1930 Detroit census records independently confirm Wales for both of Isobelle’s parents while exhibiting age, birthplace, and arrival conflicts: (1) June 8, 1900 (Ward 8 ED 84 Sheet 11A, stamped 331, lines 28–33, 137 National Ave., T623 r750 n146; indexed on 1900 Soundex T1052 r139 n2830 — same enumeration) enumerates R. I. Moag (b. Aug. 1852, age 47, Canada, parents Wales/Wales, immig. 1886/13 yrs, 8 born / 7 living; 30 yrs married exceeds completed years since Aug. 22, 1871) with Andrew (Pa) and daughters Kate, Mary (May 1879), Margaret (July 1881), and Isabelle (July 1883) — 1897 Sanborn Vol. 2 Key & Sheet 26 locate 137 National (set-back dwelling between Perry & Spruce; 1921 Manson pp. 124/128 renumber 137 National -> 2715 & 188 Owen -> 514; no occupancy continuity proved), and 1910 Ward 8 ED 113 sh. 4A (T624 r683 fr. 577) shows Geo. E. Walther at 137 National (does not locate the Moags in 1910 or date their move); (2) 1910 Detroit Census recovered (NARA T624 r683 PDF p. 727, Ward 8 ED 118 Sheet 3A, stamped 61, Apr. 16, 1910, Lysander Ave., dw. 65 fam. 75, lines 35–37, rented house R/H — resolving faint Miracode T1268 r136 n455 & excluding ED 114 sh. 3B–4B & p. 767 unrelated household): Andrew (59, Ire. English, M1 39 yrs [vs. 38 completed yrs since Aug. 22, 1871 — retain both], overwritten arrival, Na [vs. 1900 Pa], uncertain title / "Sewing Machine"), Isabella (57, Can. Welsh, both parents Wales Welsh, 8 born / 7 living), and Margaret S. (27 [vs. 28 from 1881 declaration], Can. English, Nurse); Lysander Ave. house 295 vs. 285 remains unresolved across 1921 Manson p. 105 (277 -> 1751, 285 -> 1765, skips 295), 1897 Sanborn Vol. 2 Sheet 85 (even 300/292/288 north side; undeveloped south frontage east of corner church 299), and revised municipal Sanborn Vol. 2 Sheet 90 (v2p090.tif, corner 299/1793 beside Emmaus Evangelical Lutheran Church & 1753/1751 [279/277] east of alley; comparison only, no footprint assigned); 1920 MI Soundex r158 Gertrude/John & r159 Margaret/Rachel screens found no match; and (3) April 7, 1930 (Ward 22 Block 2203 ED 82-839 Sheet 9A, stamped 125, lines 7–11, Terry Ave. 1339[?] — last digit obscured, compare 13398 Terry in Aug. 1930 death records — three frames before grandson John A. Moag on Sheet 10B n816) records widowed mother Isabelle (74, 1st marriage 18, Canada-English, parents Wales B.I., 1880, Na) with son Benjamin J. (49, Wd, salesman), daughter Margaret (37, Dept. of Health nurse), granddaughter Gertrude I. (23, public school teacher), and grandson Stewart G. (21, City Gas Co. clerk) — ages 49/37/74 understate 54/48/77 from declarations & 1900, Michigan birthplaces for Margaret/Gertrude/Stewart conflict with Owen Sound/Arnprior, and 1880 conflicts with 1886. Keep the contemporaneous June 22, 1877 Paisley birth entry #002518 (Mary Moag, indexed R S Jones) strictly separate from the May 4, 1879 delayed declaration #901596 for Mary Louise Moag, and retain daughter Isabella’s age discrepancies (19 in July 1904 and 26 in Mar. 1913 vs. July 31, 1883 birth #009540). Collateral Windsor/Detroit Brooks leads (do not merge without a cross-border address bridge): 1891 (indexed Brookes; Sarah 36, both parents born Wales) & 1901 (Sarah L b. Feb. 21?, 1854; Ethel, Charles R., Russell A., Florence L. [corrected from Thomas]) Windsor censuses; marriages of Charles R. Brooks (1912 Detroit #88833, Louisa Jones), Russel A. Brooks (1913 Windsor #004338, Louise Jones), Ethel Olive Brooks (1914 Windsor #010508, Sarah L. Jones), and Florence Louise Brooks (1915 Walkerville #004099, Sarah Louise Jones); Sept. 7, 1946 Windsor Star obituary (p. 5, 72 yrs in Windsor, 3 children in Detroit, no Moag mention); and Sept. 6, 1946 Ontario death #026882 (30 Ellis Ave. E., Sarah Louise Brooks, b. Feb. 23, 1854 Hamilton, signed by daughter Florence L. Totten — gives mother Phoebe Phillips [Wales] but enters father "Phillip Jones," conflicting with Benjamin Jones in 1882).',
      dnaLinks: ['dna-wales'],
      documents: [
        doc('benjaminJonesCensus1871'),
        doc('andrewMoagMarriage1871'),
        doc('stewartMoagBirth1871'),
        doc('andrewMoagOwenSound1881'),
        doc('louiseHorsburghBrooksMarriage1882'),
        doc('andrewMoagCensus1900'),
        doc('andrewMoagCensus1910'),
        doc('isabelMoagEdwardsMarriage1904'),
        doc('maryMoagLeavensMarriage1905'),
        doc('isabellaEdwardsMoebsMarriage1913'),
        doc('stewartMoagDeath1926'),
        doc('isobelleMoagCensus1930'),
        doc('isobelleMoagDeath1930'),
        doc('isobelleMoagObit1930'),
        doc('isobelleMoagVitals1930'),
        doc('maryLouiseMoagDelayedBirth1943')
      ],
      sources: [
        { label: 'Ontario Marriage Register — Andrew Moag & Rachel Isabella Jones (Aug. 22, 1871, Hamilton)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_4-0512' },
        { label: 'Church Locator: Sutherland’s Hamilton Directory (1871–72, p. 3 — Marriage Officiant Rev. Robert Cade, Primitive Methodist, Gore & Hughson, Archive.org)', url: 'https://archive.org/download/187172SutherlandsHamiltonCityDirectory/page/n76.jpg' },
        { label: 'Ontario Birth Register #002531 — Son Stewart Moag (Dec. 11, 1871, Hamilton; parallel #480)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_4-0158' },
        { label: 'Ontario Parallel Birth Register #480 — Son Stewart Moag (Dec. 11, 1871, Hamilton)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS940_10-0945' },
        { label: 'Ontario Delayed Birth #901674 — Son Benjamin Moag (June 23, 1875, Paisley; Louisa Brooks, Apr. 3, 1940)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS933_4-0840' },
        { label: 'Ontario Birth Register #002518 — Mary Moag (June 22, 1877, Paisley; indexed R S Jones)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_27-0390' },
        { label: 'Ontario Delayed Birth #901596 — Mary Louise Moag (May 4, 1879, Paisley; Louisa Brooks & Notary Edwin S. Moag, Oct. 1943)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS933_7-0871' },
        { label: '1871 Census of Canada — St. Lawrence Ward, Hamilton, ON (Benjamin & Isabella Jones)', url: 'https://www.ancestry.com/' },
        { label: '1881 Census of Canada — Owen Sound, Grey North, ON (Andrew & Isabella Moag)', url: 'https://www.ancestry.com/' },
        { label: 'Ontario Delayed Birth #901699 — Daughter Margaret Moag (July 15, 1881, Owen Sound; Louisa Brooks, Oct. 6, 1943)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS933_8-1735' },
        { label: 'Ontario Marriage Register #002782 — Sister Louise Horsburgh & Richard O. Brooks (Feb. 22, 1882, Windsor)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_39-0659' },
        { label: 'Ontario Birth Register #009540 — Daughter Isabella Moag (July 31, 1883, Owen Sound)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_59-0156' },
        { label: 'Ontario Birth Register #010249 — Son John Moag (Apr. 3, 1886, Owen Sound)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_76-0105' },
        { label: 'Collateral Lead: 1891 Census of Canada — Richard & Sarah Brookes [Brooks] Household (Windsor, LAC)', url: 'https://data2.collectionscanada.gc.ca/1891/jpg/30953_148137-00292.jpg' },
        { label: 'Collateral Lead: 1901 Census of Canada — Richard & Sarah L. Brooks Household, p. 4 (Windsor, LAC)', url: 'https://data2.collectionscanada.ca/1901/z/z002/jpg/z000060710.jpg' },
        { label: 'Collateral Lead: 1901 Census of Canada — Brooks Household Continuation, Russell A. & Florence L., p. 5 (Windsor, LAC)', url: 'https://data2.collectionscanada.ca/1901/z/z002/jpg/z000060711.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 2 Key (1897 — Locating National Ave. at Perry & Spruce on Sheet 26, LoC)', url: 'https://tile.loc.gov/image-services/iiif/service:gmd:gmd411m:g4114m:g4114dm:g03985189702:03985_02_1897-0000/full/pct:25/0/default.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 2 Sheet 26 (1897 — 137 National Ave. Set-Back Dwelling Footprint, LoC)', url: 'https://tile.loc.gov/image-services/iiif/service:gmd:gmd411m:g4114m:g4114dm:g03985189702:03985_02_1897-0026/full/pct:50/0/default.jpg' },
        { label: '1900 U.S. Federal Census — Andrew & R. I. Moag, 137 National Ave., Detroit (Ward 8 ED 84 Sheet 11A, NARA T623 r750 n146, Archive.org)', url: 'https://archive.org/download/12thcensusofpopu750unit/page/n146.jpg' },
        { label: 'Index Locator: 1900 Michigan Soundex M200 — Andrew & R. I. Moag, 137 National Ave. (NARA T1052 r139 n2830, Archive.org)', url: 'https://archive.org/download/soundex1900mi139/page/n2830.jpg' },
        { label: 'Address Comparison: 1910 U.S. Census Detroit Ward 8 ED 113 Sh. 4A — Geo. E. Walther at 137 National Ave. (NARA T624 r683 fr. 577, Archive.org)', url: 'https://archive.org/download/13thcensus1910po683unit/page/n577/scale:4.jpg' },
        { label: 'Index Lead (Faint): 1910 Michigan Miracode M200 — Probable Andrew, Isabella & Margaret Moag, Detroit (NARA T1268 r136 n455, Archive.org)', url: 'https://archive.org/download/soundex1910mi136/page/n455.jpg' },
        { label: 'Excluded Comparison: 1910 U.S. Census Detroit Ward 8 ED 114 Sh. 3B–4B — Family 77 (Thompson) & Dwelling 77 Excluded (NARA T624 r683 PDF pp. 606–608, Archive.org)', url: 'https://archive.org/download/13thcensus1910po683unit/13thcensus1910po683unit.pdf#page=606' },
        { label: '1910 U.S. Federal Census — Andrew, Isabella (Can. Welsh) & Margaret Moag, Lysander Ave., Detroit (Ward 8 ED 118 Sheet 3A, NARA T624 r683 PDF p. 727, Archive.org)', url: 'https://archive.org/download/13thcensus1910po683unit/13thcensus1910po683unit.pdf#page=727' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 2 Sheet 85 (1897 — Lysander at 12th & Avery, Pre-1910 Block Context, LoC)', url: 'https://tile.loc.gov/image-services/iiif/service:gmd:gmd411m:g4114m:g4114dm:g03985189702:03985_02_1897-0085/full/pct:50/0/default.jpg' },
        { label: 'Address Map Lead: Detroit Municipal Revised Sanborn Vol. 2 Sheet 90 (Lysander bet. 12th & Avery, Corner 299/1793 & 277/1751; Comparison Only)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Sanborn/v2p090.tif' },
        { label: 'Address Concordance: Detroit 1921 Manson Table — Lysander Street (p. 105 / PDF p. 118: 277 -> 1751, 285 -> 1765, 295 Unlisted)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=118' },
        { label: 'Address Concordance: Detroit 1921 Manson Table (pp. 124 & 128 / PDF pp. 137 & 141 — 137 National -> 2715; 188 Owen -> 514)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=137' },
        { label: 'Ontario Marriage Register #007508 — Daughter Isabel L. Moag & Robt [T.?] Edwards (July 21, 1904, Windsor)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_113-1304' },
        { label: 'The Detroit News — Moag & Edwards Marriage Notice (Aug. 10, 1904, p. 8)', url: 'https://www.newspapers.com/image/1377941353/' },
        { label: 'Ontario Marriage Register #011803 — Son Benjamin F. Moag & Etta B. Hunter (Mar. 8, 1905, Smiths Falls)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_118-0860' },
        { label: 'Detroit Free Press — Daughter Mary Louise Moag & William H. Leavens Engagement (June 25, 1905, p. 28)', url: 'https://www.newspapers.com/image/1048668242/' },
        { label: 'Michigan Marriage Return #46534 — Daughter Mary L. Moag & William H. Leavens (July 1, 1905, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342378-00519' },
        { label: 'American Church Clergy (1905, pp. 188 & 364 — Rector John McCarroll, Grace Episcopal, Detroit Locator)', url: 'https://www.episcopalarchives.org/files/clerical-directories/1905_Clerical_Directory.pdf#page=184' },
        { label: 'Collateral Lead: Ontario Birth Register #039411 — Gertrude Isabel Moag (Dec. 29, 1905 [indexed 1906], Arnprior)', url: 'https://www.ancestry.com/imageviewer/collections/8838/images/ONMS929_181-0887' },
        { label: 'Michigan Divorce Return #32569 — Isabella & Robert L. Edwards (Wayne Circuit, 1908 Withdrawn Lead)', url: 'https://www.ancestry.com/imageviewer/collections/9092/images/41327_335104-00078' },
        { label: 'Michigan Divorce Return #33830 — Isabelle Moag Edwards & Robert Edwards (Divorce Granted Jan. 5, 1909 Lead)', url: 'https://www.ancestry.com/imageviewer/collections/9092/images/41327_335104-00453' },
        { label: 'Collateral Lead: Michigan Marriage Return #88833 — Charles R. Brooks (Oct. 10, 1912, Detroit; Parents Richard O. & Louisa Jones)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342374-00492' },
        { label: 'Collateral Lead: Ontario Marriage Register #004338 — Russel A. Brooks & May Scott (Jan. 1, 1913, Windsor; Mother Louise Jones)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_252-0639' },
        { label: 'Michigan Marriage Return #92305 — Daughter Isabella L. Edwards (née Moag) & Wm. D. C. Moebs (Mar. 24, 1913, Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/9093/images/41326_342302-00248' },
        { label: 'Collateral Lead: Ontario Marriage Register #010508 — Ethel Olive Brooks & Wm. H. McLellan (Apr. 9, 1914, Windsor)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_306-0906' },
        { label: 'Collateral Lead: Ontario Marriage Register #004099 — Florence Louise Brooks & O. Raymond Totten (Jan. 9, 1915, Walkerville)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_335-0104' },
        { label: '1930 U.S. Federal Census — Isabelle Moag with Benjamin & Margaret, Terry Ave., Detroit (Ward 22 ED 82-839 Sheet 9A, NARA T626 r1067 n813, Archive.org)', url: 'https://archive.org/download/michigancensus00reel1067/page/n813.jpg' },
        { label: 'Michigan Certificate of Death — Isobelle Rachel Moag (Aug. 25, 1930, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Detroit Free Press — Isobelle Moag Death Notice (Aug. 27, 1930, p. 22)', url: 'https://www.newspapers.com/image/97549739/' },
        { label: 'The Detroit News — Isobelle Moag Death Notice (Aug. 27, 1930, p. 34)', url: 'https://www.newspapers.com/image/1379017239/' },
        { label: 'The Detroit News — Vital Statistics: Isobelle Rachel Moag (Aug. 30, 1930, p. 11)', url: 'https://www.newspapers.com/image/1379017669/' },
        { label: 'Collateral Lead: Ontario Death #026882 — Sarah Louise Brooks (Sept. 6, 1946, Windsor; Parent Conflict "Phillip Jones" & Phoebe Phillips)', url: 'https://www.ancestry.com/imageviewer/collections/8946/images/47659_302022005561_2209-00392' },
        { label: 'Collateral Lead: The Windsor Star — Sarah Louise Brooks Obituary (Sept. 7, 1946, p. 5)', url: 'https://www.newspapers.com/image/501217281/?article=9edc176a-9364-4e08-958b-b252e98de16e' }
      ]
    },
    {
      id: 'john-clancy',
      nextLookups: [
        "Locate John T. Clancy’s October 1906 Wayne County death certificate (using pre-1921 address 198 Custer Ave., renumbered to 544 Custer Jan. 1, 1921 per Manson concordance p. 51; check 1905–07 Detroit street directories) and inspect DPL Burton BHC 1286 Reel 8A (Our Lady of the Rosary deaths, Oct. 16–19, 1906) & St. Vincent Reel 78 (Jan. 19–22, 1894) to compare informant, parents, places, and reported age across 1867–1900.",
        "Inspect original 1870–74 Detroit city directories to confirm the proprietors of Clancy & Co.’s dock (511–513 W. Woodbridge) and test whether the Oct. 12, 1873 Third Street coal merchant ('John Clancy') was the same man; use 1921 renumbered 1036 Seventeenth St. (formerly 64 Seventeenth) and conditional 1758 Vermont Ave. (formerly 248 Thirteenth — check Detroit Common Council Nov. 17, 1903 third readings after Nov. 10 p. 1126 to confirm renaming passage for the 248 block; People v. Wolverine Mfg. Co., 149 Mich. 580 confirms Thirteenth was later Vermont Ave. by Oct. 1907 on a different stretch) for post-1921 deed/directory checks, and prioritize signed naturalization papers by 1870 over port surname searches."
      ],
      name: 'John T. Clancy',
      nicknames: ['John Clancy'],
      dates: 'c. 1842 – Oct. 16, 1906',
      birthYear: 1842,
      deathYear: 1906,
      birthPlace: 'Ireland',
      deathPlace: 'Detroit, Wayne County, Michigan',
      branch: 'moag',
      generation: 5,
      status: 'conflict',
      tagline: 'Irish-born Detroit wood dealer, carpenter & C.M.B.A. Branch 5 member; wed Ann McFarlane (1867)',
      summary:
        'Both the original Ste-Marie Maidstone parish entry (Rev. Jas. Scanlan) and tabular register record John Clancy’s February 5, 1867 marriage to Ann McFarlane, naming parents Thomas Clancy and Ann Dolan. In 1870 Detroit’s 9th Ward he appears as a 28-year-old Irish-born wood dealer ($3,000 real / $5,000 personal estate — matching his wood-dealer listing on daughter Mary’s 1872 birth return and a March 27, 1872 Free Press ad for Clancy & Co.’s wood dock at 511–513 W. Woodbridge) before working as a carpenter by 1880. His October 18, 1906 Detroit News notices reveal middle initial T., Branch 5 C.M.B.A. membership, and surviving daughter Mrs. S. Moag (burial Mt. Elliott).',
      tidbits: [
        {
          title: '1870–71 Detroit Directory (Wood Yard & Fort St. Neighbor), 1872 Dock Ad & Mary’s Birth Return',
          text: 'The 1870 Detroit 9th Ward census (p. 112, indexed Claney) places John Clancy (28, Ireland, Wood Dealer, $3,000 real / $5,000 personal) with Ann (27, Lower Canada), Thomas (3), and Kate (2) immediately beside streetcar superintendent George S. Hazard (line 4) — directly corroborated by Clark’s 1870–71 Detroit Directory (pp. 167, 247 & abbreviation key p. 15), which lists "Clancy, John, stone and wood yard, o. [old no.] 399 Woodbridge w., h. s. s. Fort, bet. Thirteenth and Fourteenth" alongside Hazard at 626 Fort W. while separating potashmaker John Clancy at 28 Seventeenth. Daughter Mary’s March 10, 1872 Ward 9 birth return (#1649) again calls him "Wood Dealer," and seventeen days later the March 27, 1872 Detroit Free Press (p. 1) advertised "WOOD, WOOD—First cargo per steamer Petronelle, this season, just arrived at CLANCY & CO’S dock, 511, 513 Woodbridge st. west" near the M.C.R.R. crossing (check cross-streets/renumbering before treating old 399 vs. 511–513 Woodbridge W. as a relocation).',
          confidence: 'verified'
        },
        {
          title: 'Oct. 18, 1906 Detroit News Obituary & Notice Explicitly Name "Mrs. S. Moag"',
          text: 'The Oct. 18, 1906 Detroit News paid notice ("John T. Clancy, Oct. 16, 1906") directly names his children Thos. J. Clancy, Anna Clancy, Mrs. P. O’Leary (198 Custer Ave.), and Mrs. S. Moag (daughter Mary Clancy Moag), with funeral at Holy Rosary Church and Mt. Elliott burial (note the news brief on p. 5 states "died Wednesday" [Oct. 17] vs. Oct. 16 in the paid notice).',
          confidence: 'verified'
        },
        {
          title: 'Age progression across 1867–1900 records',
          text: 'John gives age 25 in 1867 and 28 in 1870 (consistent with c. 1842), then 36 in 1880 and 51 in 1900. Obtain his 1906 Wayne County death certificate to check age and parentage.',
          confidence: 'conflict'
        }
      ],
      chartNotes:
        'Unresolved 1873–75 coal vs. carpenter leads: Weeks’s Detroit directories sharpen the identification problem around the Oct. 12, 1873 Free Press barge ad ("JOHN CLANCY, Coal Merchant, FOOT OF THIRD STREET"). Weeks 1873–74 (pp. 195 & 601) lists coal & pig iron at foot of Third with house on s. s. Howard bet. 11th & 12th; Weeks 1874–75 (p. 189) prints two consecutive Howard entries — coal dealer at 395 Howard immediately followed by carpenter on Howard bet. 11th & 12th (leaving open whether one man changed trades or two namesakes overlapped); and Weeks 1875–76 (p. 202) lists carpenter on s. s. Howard bet. 10th & 12th with no separate coal entry (separating the potashmaker/brickmaker at 28 Seventeenth, butcher at 407 Seventeenth, and unrelated widow Mary of Thomas at 127 Labrosse). Keep the 1873 coal/barge attribution open pending a property or trade bridge. 1880 wholesale-butcher namesake exclusion (do NOT attach to our family): 1880 Detroit census ED 299 p. 34 lines 25–31 (June 10, 1880, T9 r613 n314, dw. 310 fam. 341, 407 Seventeenth St.; 1897 Sanborn Vol. 1 Sheet 39 Block 1 off Michigan Ave. beside alley & 399) enumerates Irish wholesale butcher John Clancy (54) with wife Ellen G. (37, New Brunswick) and children William (8), Kate (8), Margaret (6), Ella (3), and George F. (9/12) — matching the 1873–75 directory butcher at 407 Seventeenth and decisively distinct from our carpenter John & Ann at 248 Thirteenth. 1880 & 1900 Soundex checks & 248 Thirteenth street-history locators (derived indexes & maps only — no independent proof of birthdates, naturalization, or occupancy continuity): (1) 1880 MI Soundex C452 (T755 r12 n2751 head card & n2752 continuation card, mirroring ED 297 sh. 39 lines 29–35 at 248 Thirteenth) records John 36 Ireland, Ann 35 Canada, Thomas J. 12, Catharine 11, Mary 8, James 4, and daughter Anne 2 MI (distinct from wife Ann; compare Anna in 1900); (2) 1900 MI Soundex C452 (T1052 r41 n1830, mirroring ED 105 sh. 10 line 56 at 64 Seventeenth) indexes John (June 1848, 51, Ireland, Na), Thomas J. (May 1868, 32), Catherine (Nov. 1876, 23 — sharply conflicting with age 11 in 1880 & Kate 2 in 1870), and Anna (Nov. 1879, 20); (3) 1897 Sanborn Detroit Vol. 1 Sheet 33 Block 1 places 248 Thirteenth (between Marantette & Baker in sequence 252, 250, 248, 242, mirroring 1880 T9 r613 n209) sharing one connected footprint with 250 (no inference of shared residence or 1880 structure); and (4) Detroit Common Council proceedings of Oct. 20, 1903 (p. 1042, James McMillan petition) and Nov. 10, 1903 (p. 1126, expanded substitute tabled after two readings — final passage not shown) trace the proposed Thirteenth -> Vermont Ave. renaming, with 1921 Manson (p. 171 / PDF p. 184) mapping Vermont even 242, 248 -> 1758, 250, 252 as a conditional locator only. 1897 Sanborn fire-insurance maps & 1921 address concordance (maps/tables only — neither occupants nor family events established): (1) Sanborn Detroit Vol. 1 Sheet 48 (LoC) puts 64 Seventeenth (Block 1, 2-story dwelling bet. Howard & Lafayette, bet. 66 & 58) on the opposite side of Lafayette Ave. from 20 Seventeenth (Block 4, toward Fort, bet. 22 & 18) — physically separating our John’s household from veteran/widow Matilda Clancy’s household; Detroit’s 1921 Manson concordance (p. 146 / PDF p. 159) converts 64 Seventeenth -> 1036 Seventeenth (no conversion printed for 20); (2) Sanborn Vol. 3 Sheet 87 (Block 2, Harper bet. Woodward & John R.) distinguishes clergy dwelling 26 (matching 1906 Catholic Directory p. 303), Our Lady of the Rosary church 32 (present well before the 1907 dedication), and hall 46; and (3) Sanborn Vol. 6 Sheet 31 (Block 7, bet. Beaubien & St. Antoine) shows 198 Custer as a 1½-story dwelling with rear extension & detached outbuilding across the alley from Palmer School (1921 Manson p. 51 -> 544 Custer; 1910 ED 44 sh. 1A records later unrelated tenants Elwood & Edna Oddy at 198 Custer). 1906 parish locators (no Clancy entries): 1906 Official Catholic Directory (p. 303), June 1941 WPA Michigan Church Archives Inventory (pp. 72, 83, 85 — St. Vincent No. 92 deaths from 1866; omits Rosary deaths No. 115; distinguishes unrelated Smith Creek mission No. 118a), and DPL Burton BHC 1286 (p. 9 — Rosary reel 8A holds deaths 1890–1912). Civil War veteran & Windsor press exclusions (assign NO military service): (1) Pvt. John Clancy of Co. C, 14th Michigan Infantry (age 26 in 1861 per 1904 Vol. 14 p. 22; discharged Mar. 14, 1865, 1866 Mich. Adj. Gen. Report Vol. III pp. 174–175; 1890 Detroit Veterans Schedule ED 265 line 6 at 20 Seventeenth St.; NARA T288 pension card — soldier filed May 25, 1892, widow Matilda filed Oct. 15, 1897, cert. 505301) is cleanly excluded because our John Clancy lived at 64 Seventeenth in 1900 (ED 105 sh. 10B line 56, right before widowed Matilda Clancy 56 & stepson Patrick 45 at 20 Seventeenth on sh. 11A!) and died Oct. 16, 1906; (2) John C. Clancy & wife Ann E. (Co. G, 15th Michigan Infantry — age 44 in 1862 per 1904 Vol. 15 p. 35 [b. c. 1818!], NARA T288 invalid Aug. 28, 1888 cert. 948680, widow Ann E. app. 858114 Nov. 8, 1906?) differ on birth era, middle initial, and wife’s survival (Ann McFarlane died Jan. 19, 1894); (3) the 1915 Michigan Soldiers/Sailors Index (p. 198) + 1904 Vols. 23 p. 25 & 34 p. 33 and 1894 Michigan State Soldiers/Sailors Census (Vol. III pp. 262–263, Detroit Ward 10) supply no proof of service; and (4) exclude unrelated Comber Herald (June 23, 1892, Brooklyn horse-car driver) and Windsor Evening Record (Sept. 23, 1907 p. 7, Mrs. Thomas Clancy of Parsons, Kansas). Detroit DPW parcel, paving, survey & plat locators (maps/plans only; NO Clancy names or ownership proved): (a) 64 Seventeenth — Address Map W101 aligns old 64 against Stanton Farm PC 473 Lot 75 (tick near new 1036; check adjacent Lot 68 too given Sanborn sheet 48 midblock placement; revised Sanborn v1p048 shows urban renewal clearing; 1893 July 10 paving plan & 1954 Survey Sheet 18 confirm east-side lots 83, 76, 75, 68, 67, 60, 59; 1912 repaving plan gives block lengths 327.29/325.70; Plat Book 3–61 cites Wayne Deed Liber 47 pp. 558–559 despite server filename 588); (b) 198 Custer (1906 address after Ann’s death) — Address Map E023 aligns old 198 to Lot 21 (196/198/200 -> Lots 22/21/20, 1921 -> 538/544/550; later 1952 Survey Sheet 31 substation overprint obscures lots); and (c) conditional 248 Thirteenth — Address Map W037 places new 1758 near Lafferty’s Farm Lots 69/74, while Plat Book 3–50 (May 14, 1867, citing L.1 P.193 despite filename 305) prints Vermont, 13th & Lafferty on one street label between Marantette & Bagley/Baker (renaming enactment & numbering continuity remain open).',
      dnaLinks: ['journey-munster', 'dna-munster'],
      documents: [
        doc('clancyMcFarlaneMarriage1867'),
        doc('clancyMcFarlaneParish1867'),
        doc('johnClancyCensus1870'),
        doc('johnClancyDirectory1870'),
        doc('maryClancyBirth1872'),
        doc('johnClancyCensus1880'),
        doc('moagClancyMarriage1899'),
        doc('johnClancyCensus1900'),
        doc('johnClancyObit1906'),
        doc('johnClancyNotice1906')
      ],
      sources: [
        { label: 'Paroisse Ste-Marie (Maidstone, ON) — Original Parish Marriage Entry (Feb. 5, 1867, Drouin Image 150)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180150' },
        { label: '1870 U.S. Federal Census — John & Ann Clancy, Ward 9 Detroit (Wood Dealer)', url: 'https://www.ancestry.com/imageviewer/collections/7163/images/4273772_00116' },
        { label: 'Charles F. Clark & Co. Detroit Directory (1870–71, pp. 167 & 247 — Stone & Wood Yard & Neighbor Hazard, Wayback)', url: 'https://web.archive.org/web/20260730131012/https://kehilalinks.jewishgen.org/detroit/1870%20Detroit%20Directory.pdf#page=154' },
        { label: 'Michigan Birth Return #1649 — Daughter Mary Clancy (Mar. 10, 1872, Ward 9 Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/62374/images/i2283833-00572' },
        { label: 'Detroit Free Press — Clancy & Co.’s Dock First Wood Cargo (Mar. 27, 1872, p. 1)', url: 'https://www.newspapers.com/image/1049353129/' },
        { label: 'Detroit Free Press — Steam Barge Jacques Cartier / Third St. Coal Merchant (Oct. 12, 1873, p. 3, Unresolved Lead)', url: 'https://www.newspapers.com/image/1048489581/' },
        { label: 'Unresolved Lead: J. W. Weeks Detroit Directory (1873–74, pp. 195 & 601 — Coal & Pig Iron, Foot of Third, Wayback)', url: 'https://web.archive.org/web/20260730125708/https://kehilalinks.jewishgen.org/detroit/1873%20Detroit%20Directory.pdf#page=177' },
        { label: 'Unresolved Lead: J. W. Weeks Detroit Directory (1874–75, p. 189 — Two Consecutive Howard St. Entries, Wayback)', url: 'https://web.archive.org/web/20260730090808/https://kehilalinks.jewishgen.org/detroit/1874%20detroit%20directory.pdf#page=191' },
        { label: 'Unresolved Lead: J. W. Weeks Detroit Directory (1875–76, p. 202 — Carpenter on Howard St., Wayback)', url: 'https://web.archive.org/web/20260730124331/https://kehilalinks.jewishgen.org/detroit/1875%20Detroit%20Directory.pdf#page=212' },
        { label: 'Namesake Exclusion: Mich. Adj. Gen. Report 1865–66 Vol. III pp. 174–175 — John Clancy, Co. C 14th MI Inf. (Archive.org)', url: 'https://archive.org/download/annualreportofa186566mich/annualreportofa186566mich.pdf#page=181' },
        { label: 'Namesake Exclusion: 1915 Michigan Soldiers & Sailors Index (p. 198) & 1904 Vols. 14/15/23/34 (15th MI John C. Age 44 in 1862, GAR Museum)', url: 'https://library.garmuseum.com/Library/State%20of%20MI.%201915.%20Alphabetical%20Index%20of%20MI%20Soldiers%20%26%20Sailors%20Records%20%281%2C097p%29%20726.pdf#page=200' },
        { label: 'Namesake Exclusion: 1890 Detroit Veterans Schedule ED 265 — Pvt. John Clancy at 20 Seventeenth St. (M123 Roll 17)', url: 'https://www.ancestry.com/imageviewer/collections/8667/images/MIM123_17-1171' },
        { label: 'Namesake Exclusion: NARA T288 Pension Card — John Clancy & Widow Matilda, Co. C 14th MI Inf. (Cert. 505301)', url: 'https://www.ancestry.com/imageviewer/collections/4654/images/32959_032748-00175' },
        { label: 'Namesake Exclusion: NARA T288 Pension Card — John C. Clancy & Ann E., 15th MI Inf. (Cert. 948680)', url: 'https://www.ancestry.com/imageviewer/collections/4654/images/32959_032748-00200' },
        { label: 'Namesake Comparison: 1894 Michigan Soldiers & Sailors Census Vol. III pp. 262–263 (Detroit Ward 10, Archive.org)', url: 'https://archive.org/download/cu31924072676715/cu31924072676715.pdf#page=268' },
        { label: 'Namesake Exclusion: 1900 U.S. Census Detroit ED 105 Sh. 11A — Widow Matilda Clancy at 20 Seventeenth St. (Archive.org)', url: 'https://archive.org/download/12thcensusofpopu751unit/page/n113.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 1 Sheet 48 (1897 — Separating 64 vs. 20 Seventeenth St. Across Lafayette, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189701/03985_01_1897-0048.jp2' },
        { label: 'Parish Map Lead: Sanborn Detroit Vol. 3 Sheet 87 (1897 — Our Lady of the Rosary, 26/32/46 Harper, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189703/03985_03_1897-0087.jp2' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 6 Sheet 31 (1897 — 198 Custer Ave. Across Alley from Palmer School, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189706/03985_06_1897-0031.jp2' },
        { label: 'Address Concordance: Detroit 1921 Manson Table (p. 146 / PDF p. 159 — Old 64 -> New 1036 Seventeenth St.)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=159' },
        { label: 'Parcel Locator: Detroit DPW Address Map W101 — Old 64 Seventeenth Aligned to Lot 75, Stanton Farm (Compare Lot 68)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Address%20Maps%20(Index%20Missing)/W101.TIF' },
        { label: 'Parcel Locator: Detroit DPW Address Map E023 — Old 198 Custer Aligned to Lot 21 (1921 -> 544 Custer)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Address%20Maps%20(Index%20Missing)/e023.TIF' },
        { label: 'Parcel Locator: Detroit DPW Address Map W037 — Vermont at Marantette, Lafferty’s Farm Lots 69/74 Scale (Conditional)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Address%20Maps%20(Index%20Missing)/W037.TIF' },
        { label: 'Paving Plan Lead: Detroit DPW 17th St. Paving Profile (July 10, 1893 — Fort to Michigan, Parcels 59–83 Sequence)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Paving%20Profiles%20(By%20Street%20Name)/17th/17TH%20ST.%20FROM%20NC%20FORT%20ST.%20TO%20SC%20MICHIGAN%20AVE.%20-%201893%20-.TIF' },
        { label: 'Paving Plan Lead: Detroit DPW 17th St. Repaving Profile (1912 — Fort to Baker Block Dimensions Control)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Paving%20Profiles%20(By%20Street%20Name)/17th/17TH%20ST.%20FROM%20NL%20FORT%20TO%20SL%20BAKER%20-%201912%20-.TIF' },
        { label: 'Survey Locator: Detroit DPW Topographical Survey Sheet 18 (Oct. 1, 1954 — Stanton Farm PC 473 Lots 83–59)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Carto%20Index/18.TIF' },
        { label: 'Survey Locator: Detroit DPW Topographical Survey Sheet 31 (Aug. 18, 1952 — Hibbard & Baker Subdiv., Custer Area)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Carto%20Index/31.TIF' },
        { label: 'Survey Key: Detroit DPW Topographical Survey Sheet Index (1954 — Key for Sheets 18 & 31)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Carto%20Index/DETRMAPINDEX_01011954.jpg' },
        { label: 'Urban Renewal Comparison: Detroit DPW Revised Sanborn Vol. 1 Sheet 48 (Block 1 East Side of 17th, 1036 Cleared)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Sanborn/v1p048.tif' },
        { label: 'Plat Locator: Detroit DPW Book 3–61 — Stanton Farm PC 473 (Sheet Cites Deed Liber 47 pp. 558–559 Despite Filename 588)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Plats%20-%20TIF%20Files/L.47_P.588&559.tif' },
        { label: 'Plat Locator: Detroit DPW Book 3–50 — Lafferty Farm May 14, 1867 (Labels Vermont/13th/Lafferty; Cites L.1 P.193 Despite Filename 305)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Plats%20-%20TIF%20Files/L.1_P.305.tif' },
        { label: 'Parish Locator: Official Catholic Directory (1906, p. 303 — Our Lady of the Rosary & St. Vincent de Paul, Detroit, Archive.org)', url: 'https://archive.org/download/officialcatholic1906unse/page/n432.jpg' },
        { label: 'Parish Locator: WPA Inventory of Michigan Church Archives, Archdiocese of Detroit (June 1941, pp. 72, 83, 85 — Nos. 92, 115 & Distinct 118a, Archive.org)', url: 'https://archive.org/download/inventoryofchurc00mich/inventoryofchurc00mich.pdf#page=97' },
        { label: 'Microfilm Locator: DPL Burton BHC 1286 (p. 9 — Our Lady of the Rosary Reel 8A Deaths 1890–1912)', url: 'https://d2qp1eesgvzzix.cloudfront.net/uploads/files/Roman-Catholic-Church-Records_2026-07-31-163812_qxqg.pdf#page=9' },
        { label: 'Address Control: 1910 U.S. Census Detroit Ward 3 ED 44 Sh. 1A — Later Tenants Oddy at 198 Custer Ave. (Archive.org)', url: 'https://archive.org/download/13thcensus1910po681unit/page/n431.jpg' },
        { label: 'Census Index: 1880 Michigan Soundex C452 — John & Ann Clancy at 248 Thirteenth, Head Card (T755 r12 n2751, Archive.org)', url: 'https://archive.org/download/soundex1880mi012/page/n2751.jpg' },
        { label: 'Census Index: 1880 Michigan Soundex C452 — Daughter Anne Clancy, Age 2, Continuation Card (T755 r12 n2752, Archive.org)', url: 'https://archive.org/download/soundex1880mi012/page/n2752.jpg' },
        { label: 'Namesake Exclusion: 1880 U.S. Census Detroit ED 299 p. 34 — Wholesale Butcher John & Ellen G. Clancy, 407 Seventeenth St. (T9 r613 n314, Archive.org)', url: 'https://archive.org/download/10thcensus0613unit/page/n314.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 1 Sheet 33 (1897 — 248 Thirteenth St. Connected Footprint with 250, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189701/03985_01_1897-0033.jp2' },
        { label: 'Namesake Map Lead: Sanborn Detroit Vol. 1 Sheet 39 (1897 — Butcher’s 407 Seventeenth St. off Michigan Ave., LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189701/03985_01_1897-0039.jp2' },
        { label: 'Census Index: 1900 Michigan Soundex C452 — John Clancy & Children at 64 Seventeenth St. (T1052 r41 n1830, Archive.org)', url: 'https://archive.org/download/soundex1900mi041/page/n1830.jpg' },
        { label: 'Street-Name Lead: Detroit Common Council Proceedings (Oct. 20, 1903, p. 1042 — Initial Thirteenth -> Vermont Ave. Petition)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Street%20Name%20Changes/1903/1903_pg1042.PNG' },
        { label: 'Street-Name Lead: Detroit Common Council Proceedings (Nov. 10, 1903, p. 1126 — Expanded Thirteenth -> Vermont Substitute Tabled)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Street%20Name%20Changes/1903/1903_pg1126.PNG' },
        { label: 'Street-Name Lead: People v. Wolverine Manufacturing Co., 149 Mich. 580–583 (Oct. 4, 1907 — Thirteenth Later Called Vermont Ave. on Separate Stretch)', url: 'https://static.case.law/mich/149/case-pdfs/0580-01.pdf' },
        { label: 'Address Concordance: Detroit 1921 Manson Table (p. 171 / PDF p. 184 — Conditional Locator Vermont Ave. 248 -> 1758)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=184' },
        { label: 'Address Concordance: Detroit 1921 Manson House-Number Table (PDF p. 51 — Old 198 -> New 544 Custer Ave.)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=51' },
        { label: 'The Detroit News — "John Clancy Dead" Obituary (Oct. 18, 1906, p. 5)', url: 'https://www.newspapers.com/image/1377987111/' },
        { label: 'The Detroit News — John T. Clancy Paid Notice & C.M.B.A. Meeting (Oct. 18, 1906, p. 14)', url: 'https://www.newspapers.com/image/1377987182/' },
        { label: 'Ontario Catholic Marriage Register (Tabular) & 1880/1900 U.S. Censuses', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'ann-mcfarlane-clancy',
      nextLookups: [
        "Locate Ann’s Jan. 1894 Detroit death return and the 1851/1861 Ontario censuses for the McFarlane household to resolve Ireland vs. Canada birthplace.",
        "Check Detroit Public Library Burton Historical Collection BHC 1571 (Wayne County estate packet index, 1797–1901) for any Jan. 1894 estate packet naming surviving children (including daughter Mary Clancy Moag), and BHC 1593 for Mt. Elliott Cemetery interments."
      ],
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
      status: 'conflict',
      tagline: 'Mother of Mary Ann Clancy; wed John Clancy at Ste-Marie, Maidstone, Ontario (1867)',
      summary:
        'Ann married John Clancy on February 5, 1867 at Paroisse Ste-Marie, Maidstone (officiated by Rev. Jas. Scanlan; parents John McFarlane and Mary McHugh). She appears in Detroit’s 9th Ward in 1870 (age 27, Lower Canada) and 1880 (age 35, Canada), and died Friday, January 19, 1894 at 64 Seventeenth Street with funeral at St. Vincent’s Church.',
      tidbits: [
        {
          title: 'Jan. 19, 1894 Death Verified at 64 Seventeenth St. (Detroit News)',
          text: 'The Jan. 21, 1894 Sunday News-Tribune death notice confirms "Ann Clancy, beloved wife of John Clancy, 64 Seventeenth st., Friday, Jan. 19, 1894," with funeral Monday from her residence and St. Vincent’s Church.',
          confidence: 'verified'
        },
        {
          title: 'Birthplace Conflict Across 1867–1880 Records',
          text: 'The 1867 tabular register and daughter Mary’s 1872 birth return list Ireland, whereas the 1870 Detroit census enters L [Lower] Canada and 1880 lists Canada (both parents Ireland) — matching her siblings Jane and Hugh McFarlane, who reported Canada birthplaces on their 1871 Maidstone marriages.',
          confidence: 'conflict'
        }
      ],
      chartNotes:
        'Archival, Soundex, map & parish locators (indexes/maps/tables/collection references only; neither independent birthplace proof, occupancy continuity, funerals, nor packets established yet): (1) 1880 MI Soundex C452 (T755 r12 n2751 head card & n2752 continuation card, mirroring 1880 ED 297 sh. 39 lines 29–35 at 248 Thirteenth) records John 36 Ireland, Ann 35 Canada, Thomas J. 12, Catharine 11, Mary 8, James 4, and daughter Anne 2 MI (separating daughter Anne from wife Ann); 1897 Sanborn Detroit Vol. 1 Sheet 33 Block 1 puts 248 Thirteenth (between Marantette & Baker, sequence 252, 250, 248, 242) in one connected footprint with 250 (no 1880 structure inference), and Detroit Common Council Oct. 20 (p. 1042) & Nov. 10, 1903 (p. 1126, tabled substitute — final passage unlocated) trace the proposed Thirteenth -> Vermont Ave. renaming, corroborated by People v. Wolverine Manufacturing Co., 149 Mich. 580–583 (Oct. 4, 1907, p. 580: Chief Justice McAlvay notes "Thirteenth street (later called Vermont avenue)" on a separate Stanley-to-railroad obstruction stretch — the Dec. 5, 1905 vacation decree on pp. 581–82 is not the renaming date, and no Clancy is named), with 1921 Manson p. 171 (PDF p. 184) mapping Vermont 248 -> 1758 as a conditional locator only; (2) 1897 Sanborn Detroit Vol. 1 Sheet 48 (LoC) locates 64 Seventeenth (Block 1, 2-story dwelling bet. Howard & Lafayette, bet. 66 & 58) across Lafayette from unrelated 20 Seventeenth (Block 4), and Detroit’s 1921 Manson concordance (p. 146 / PDF p. 159) converts 64 -> 1036 Seventeenth (no conversion for 20); (3) 1897 Sanborn Detroit Vol. 1 Sheet 32 (Block 3 bet. Dalzelle & Marantette) distinguishes St. Vincent’s school 294, church 278, and priests’ residence 270 (check St. Vincent burial register reel 78 for Jan. 19–22, 1894); (4) Detroit Public Library Burton Historical Collection BHC 1571 (Wayne County estate packet index, 1797–1901) spans Ann’s January 19, 1894 death and could locate a probate receipt or waiver naming daughter Mary Clancy, while BHC 1593 indexes Mt. Elliott Cemetery interments (~1865–1997); and (5) 1906 Official Catholic Directory (p. 303) & June 1941 WPA Michigan Church Archives Inventory (pp. 72, 83, 85) confirm St. Vincent death registers run from 1866 (No. 92; distinct from Smith Creek mission No. 118a). (6) Detroit DPW parcel, paving, survey & plat locators (maps/plans only; NO Clancy names or ownership proved; 198 Custer omitted since 1906 postdates Ann): Address Map W101 aligns old 64 Seventeenth to Stanton Farm PC 473 Lot 75 (check adjacent Lot 68; 1893 July 10 paving plan & 1954 Survey Sheet 18 list east-side lots 83–59; 1912 repaving plan gives block dimensions; revised Sanborn v1p048 shows urban renewal clearing; Plat Book 3–61 cites Deed Liber 47 pp. 558–559 despite server filename 588); conditional 248 Thirteenth maps near Lafferty’s Farm Lots 69/74 on W037, while Plat Book 3–50 (May 14, 1867, citing L.1 P.193 despite filename 305) prints Vermont, 13th & Lafferty on one street label between Marantette & Bagley/Baker.',
      dnaLinks: ['dna-ulster', 'dna-scotland', 'dna-munster'],
      documents: [
        doc('clancyMcFarlaneMarriage1867'),
        doc('clancyMcFarlaneParish1867'),
        doc('johnClancyCensus1870'),
        doc('maryClancyBirth1872'),
        doc('johnClancyCensus1880'),
        doc('annClancyObit1894')
      ],
      sources: [
        { label: 'Paroisse Ste-Marie (Maidstone, ON) — Original Parish Marriage Entry (Feb. 5, 1867, Drouin Image 150)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180150' },
        { label: '1870 U.S. Federal Census — John & Ann Clancy, Ward 9 Detroit', url: 'https://www.ancestry.com/imageviewer/collections/7163/images/4273772_00116' },
        { label: 'Michigan Birth Return #1649 — Daughter Mary Clancy (Mar. 10, 1872, Ward 9 Detroit)', url: 'https://www.ancestry.com/imageviewer/collections/62374/images/i2283833-00572' },
        { label: 'The Sunday News-Tribune (Detroit) — Ann Clancy Death Notice (Jan. 21, 1894, p. 14)', url: 'https://www.newspapers.com/image/1378023935/' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 1 Sheet 48 (1897 — 64 vs. 20 Seventeenth St., LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189701/03985_01_1897-0048.jp2' },
        { label: 'Parish Map Lead: Sanborn Detroit Vol. 1 Sheet 32 (1897 — St. Vincent’s Church 278, School 294 & Rectory 270 Fourteenth St., LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189701/03985_01_1897-0032.jp2' },
        { label: 'Address Concordance: Detroit 1921 Manson Table (p. 146 / PDF p. 159 — Old 64 -> New 1036 Seventeenth St.)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=159' },
        { label: 'Parish Locator: Official Catholic Directory (1906, p. 303 — St. Vincent de Paul & Our Lady of the Rosary, Detroit, Archive.org)', url: 'https://archive.org/download/officialcatholic1906unse/page/n432.jpg' },
        { label: 'Parish Locator: WPA Inventory of Michigan Church Archives, Archdiocese of Detroit (June 1941, pp. 72, 83, 85 — St. Vincent No. 92 Deaths from 1866, Archive.org)', url: 'https://archive.org/download/inventoryofchurc00mich/inventoryofchurc00mich.pdf#page=97' },
        { label: 'Detroit Public Library Burton Historical Collection — BHC 1571 (Wayne Co. Estates 1797–1901) & BHC 1593 Guide', url: 'https://www.detroitpubliclibrary.org/research/burton-historical-collection/michigan-and-detroit-selected-genealogical-resources' },
        { label: 'Census Index: 1880 Michigan Soundex C452 — John & Ann Clancy at 248 Thirteenth, Head Card (T755 r12 n2751, Archive.org)', url: 'https://archive.org/download/soundex1880mi012/page/n2751.jpg' },
        { label: 'Census Index: 1880 Michigan Soundex C452 — Daughter Anne Clancy, Age 2, Continuation Card (T755 r12 n2752, Archive.org)', url: 'https://archive.org/download/soundex1880mi012/page/n2752.jpg' },
        { label: 'Address Map Lead: Sanborn Detroit Vol. 1 Sheet 33 (1897 — 248 Thirteenth St. Connected Footprint with 250, LoC)', url: 'https://tile.loc.gov/storage-services/service/gmd/gmd411m/g4114m/g4114dm/g03985189701/03985_01_1897-0033.jp2' },
        { label: 'Street-Name Lead: Detroit Common Council Proceedings (Oct. 20, 1903, p. 1042 — Initial Thirteenth -> Vermont Ave. Petition)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Street%20Name%20Changes/1903/1903_pg1042.PNG' },
        { label: 'Street-Name Lead: Detroit Common Council Proceedings (Nov. 10, 1903, p. 1126 — Expanded Thirteenth -> Vermont Substitute Tabled)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Street%20Name%20Changes/1903/1903_pg1126.PNG' },
        { label: 'Street-Name Lead: People v. Wolverine Manufacturing Co., 149 Mich. 580–583 (Oct. 4, 1907 — Thirteenth Later Called Vermont Ave. on Separate Stretch)', url: 'https://static.case.law/mich/149/case-pdfs/0580-01.pdf' },
        { label: 'Address Concordance: Detroit 1921 Manson Table (p. 171 / PDF p. 184 — Conditional Locator Vermont Ave. 248 -> 1758)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Website%20%26%20OpenGov%20Links/DetroitManson.pdf#page=184' },
        { label: 'Parcel Locator: Detroit DPW Address Map W101 — Old 64 Seventeenth Aligned to Lot 75, Stanton Farm (Compare Lot 68)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Address%20Maps%20(Index%20Missing)/W101.TIF' },
        { label: 'Parcel Locator: Detroit DPW Address Map W037 — Vermont at Marantette, Lafferty’s Farm Lots 69/74 Scale (Conditional)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Address%20Maps%20(Index%20Missing)/W037.TIF' },
        { label: 'Paving Plan Lead: Detroit DPW 17th St. Paving Profile (July 10, 1893 — Fort to Michigan, Parcels 59–83 Sequence)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Paving%20Profiles%20(By%20Street%20Name)/17th/17TH%20ST.%20FROM%20NC%20FORT%20ST.%20TO%20SC%20MICHIGAN%20AVE.%20-%201893%20-.TIF' },
        { label: 'Paving Plan Lead: Detroit DPW 17th St. Repaving Profile (1912 — Fort to Baker Block Dimensions Control)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Paving%20Profiles%20(By%20Street%20Name)/17th/17TH%20ST.%20FROM%20NL%20FORT%20TO%20SL%20BAKER%20-%201912%20-.TIF' },
        { label: 'Survey Locator: Detroit DPW Topographical Survey Sheet 18 (Oct. 1, 1954 — Stanton Farm PC 473 Lots 83–59)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Carto%20Index/18.TIF' },
        { label: 'Survey Key: Detroit DPW Topographical Survey Sheet Index (1954 — Key for Sheets 18 & 31)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Carto%20Index/DETRMAPINDEX_01011954.jpg' },
        { label: 'Urban Renewal Comparison: Detroit DPW Revised Sanborn Vol. 1 Sheet 48 (Block 1 East Side of 17th, 1036 Cleared)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Sanborn/v1p048.tif' },
        { label: 'Plat Locator: Detroit DPW Book 3–61 — Stanton Farm PC 473 (Sheet Cites Deed Liber 47 pp. 558–559 Despite Filename 588)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Plats%20-%20TIF%20Files/L.47_P.588&559.tif' },
        { label: 'Plat Locator: Detroit DPW Book 3–50 — Lafferty Farm May 14, 1867 (Labels Vermont/13th/Lafferty; Cites L.1 P.193 Despite Filename 305)', url: 'https://dpwmaps.detroitmi.gov/dpw_maps/Maps%20and%20Records%20Bureau/Plats%20-%20TIF%20Files/L.1_P.305.tif' },
        { label: 'Ontario Catholic Marriage Register (Tabular) & 1880 U.S. Census', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'matthew-weber',
      nextLookups: [
        "Check Newberry Church Guide Chicago German Catholic parish microfilms: St. Joseph (Cass & Chicago Ave. pre-1878, later Hill & Orleans, p. 128 — deaths FHL 1579730 item 1, baptisms 1579728 items 7–8 from 1856 including Joseph c. 1865–66 & Ann c. 1867–68 for mother’s maiden name and Simon sponsors, marriages 1579729; avoid Bohemian/Polish St. Joseph) and St. Michael (Eugenie & Cleveland, p. 137 — deaths 1579541 items 1–3, baptisms 1579537 items 4–7 & 1579538 items 1–4); neither parish is established yet.",
        "Locate the Aug. 7, 1892 Cook County death return and Northeastern Illinois University IRAD Coroner’s Inquest series 7/0044/01 (1872–1911; search Weber/Webber in Aug. 1892 to test whether the Aug. 6 Franklin St. rear-porch fall caused his Aug. 7 death), plus Anna’s Sept. 27, 1903 death return & Sept. 30 St. Joseph funeral register (FHL 1579730 item 1); check 1888, 1890, and 1892 Chicago voter books for 335 N. Franklin, 48 Hill, and 50 Hill; seek Illinois Burnt Records Act / pre-fire tax abstracts for 42 E. Pearson ($12,000 real estate in 1870), Chicago plumbing permits for Jacob Weber & John Weppner at 244 N. Clark, and check Nicholas Simon’s death/naturalization before linking him to Anna.",
        "Inspect Nonnweiler St. Hubertus registers (Kb 6, Kb 8) and Walter Petto’s 1841–1870 emigration index to test the Bierfeld/Trier link without conflating the 1819 and 1826 Anna Maria Simon sisters."
      ],
      name: 'Matthew S. Weber',
      nicknames: ['Mathias S. Weber', 'Matt Weber'],
      dates: 'Oct. 24, 1824 – Aug. 7, 1892',
      birthYear: 1824,
      deathYear: 1892,
      birthPlace: 'Prussia (Trier unconfirmed)',
      deathPlace: 'Chicago, Illinois',
      branch: 'weber',
      generation: 5,
      status: 'verified',
      tagline: 'Prussian-born Chicago carpenter (50 Hill St.); father of all eight Weber children',
      summary:
        'The 1870 Chicago census lists Mathias Webber, 45, carpenter, born in Prussia, with Ann and eight children including Joseph (4). His August 9, 1892 Chicago Inter Ocean death notice confirms his death on August 7, 1892 at 2 p.m. at age 67 years, 9 months, and 7 days (50 Hill St.), naming wife Anna and all eight children: John, Peter, Jacob, Nicholas, Henry, Joseph, Gertrude, and Anna Weber.',
      tidbits: [
        {
          title: 'Aug. 7, 1892 Tribune Porch-Fall Report & Aug. 9 Inter Ocean Notice',
          text: 'On Sunday, Aug. 7, 1892 (p. 7, col. 5), The Chicago Tribune reported that "Mathew Weber, while visiting at No. 373 [OCR 378] Franklin street yesterday [Sat., Aug. 6], fell off the rear porch to the ground. The distance was fifteen feet and Weber was hurt internally. He was taken to his home at No. 50 Hill street." Although the home matches his Aug. 9, 1892 Chicago Inter Ocean death notice — which confirms Mathias Weber died Aug. 7, 1892 at 2 p.m., aged 67 years 9 months and 7 days, leaving wife Anna and all eight children (John, Peter, Jacob, Nicholas, Henry, Joseph, Gertrude, and Anna Weber) with funeral from 50 Hill Street — the Tribune paragraph does NOT state he died; cause of death remains unconfirmed pending his Cook County death return or coroner’s inquest (NEIU 7/0044/01).',
          confidence: 'verified'
        },
        {
          title: 'Trier remains a search lead',
          text: 'No town is named in the census. Find the marriage of Mathias Weber and Anna Maria Simon and compare their parents with the Bierfeld register.',
          confidence: 'strong-lead'
        },
        {
          title: 'The children’s birthplace columns disagree',
          text: 'The 1870 schedule carries down ditto marks below Prussia. The five children at the top of the 1880 page are listed as Illinois-born. The pages cannot establish a crossing year.',
          confidence: 'conflict'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium'],
      chartNotes:
        'North Franklin Street & East Pearson directory continuity (1866–87, Newberry): the 1866 Chicago Directory (W section PDF 8, left col. 1: "Webber Mathias S. carpenter, r. 42 E. Pearson") places Mathias at 42 E. Pearson one edition earlier than Edwards 1867 (p. 801), continuing in 1869–70 (p. 928) and 1871 (p. 930; distinct from cigarmaker Matthias J. and 529 S. Jefferson carpenter Matthew). At 335 N. Franklin (matching 1880 ED 184 p. 4 lines 46–50), the 1880 Directory (pp. 1152–1153; Business pp. 1440–1441) lists sons Jacob (plumber, partner of John Weppner in Weber & Weppner at 244 N. Clark; firm still at 244 N. Clark in 1885 Business p. 1756, distinct from Weber Bros. & Co. store fixtures, and Jacob G. Weber at 244 & 1410 N. Clark in 1900 Business p. 2397 alongside unrelated J. Joseph at 409 N. Clark) and cabinetmaker Peter F. at 335 N. Franklin (directory neither names parents, proves Peter’s middle initial in the census, nor shows parental firm ownership); Lakeside 1885 (pp. 1426–27) lists "M. S. Weber, carpenter, 335 N. Franklin" (with Nicholas J. of Weber Bros. & Co.; keep separate Mathew at rear 369 Chestnut & woodworker Matthias Webber at 23 Moore), and Lakeside 1887 (p. 1614) lists "Webber M. S., carpenter" with plumbers Joseph and Harry Webber at 341 N. Franklin (separate Henry, printer, at 36 Reese; no assumption that Harry == son Henry or that 335 -> 341 was a move). Pre-1866 & Ward 19 neighborhood leads (unconfirmed; no kinship proved): (1) E. H. Hall 1855–56 (p. 150): "Webber Mat. S. ship carpenter, h 109 N. Dearb." (separate Peter at 97 N. Dearborn); (2) Halpin & Bailey 1863–64 (p. 473): "Weber Matthew, ship carpenter, 300 Chicago av." (sharing address with sausagemaker Martin Weber); (3) supporting the 42 E. Pearson cluster, 1869–70 Edwards p. 818 lists moulder Nicholas Simon at 42 E. Pearson (print reads 42, not OCR 43; later rear 271 Rush in 1871 p. 825; widow Maggie Sevalia also at 42 Pearson — do NOT assign Nicholas as Anna’s brother!), and 1870 Ward 19 census pp. 123–124 places Mathias & Ann (dwelling 827, $12,000 real / $500 personal) right beside neighbors matching Joseph B. Sellers (46 Pearson, 1871 p. 810), Quirin & Lambert Regneri (196 Cass, 1869–70 p. 737), and six dwellings from German St. Joseph Church clergy (dwelling 821, Cass & Chicago Ave., prior to 1878 Hill & Orleans relocation — matching 1869–70 p. 771 Rev. Leander M. Schneir & 1871 pp. 44/557 Benedictine pastor Valentine Lobmayer at 187 Cass, D. Stolz & A. Stubinger). Aug. 7, 1892 Chicago Sunday Tribune (p. 7, col. 5) reports Mathew Weber’s 15-ft. rear-porch fall while visiting 373 [OCR 378] Franklin St. on Aug. 6 and return home to 50 Hill St. (matching Aug. 9 Inter Ocean vs. 48 Hill in 1892 directory; do NOT record the fall as cause of death without the death return or NEIU Coroner’s Inquest 7/0044/01). Full public page of wife Anna Weber’s Sept. 29, 1903 Chicago Daily Tribune death notice (p. 9 col. 1, printing "wife of the late Mathais S. Weber", 849 Burling St., St. Joseph’s Church & St. Boniface; same notice as previously clipped, counted once).',
      documents: [
        doc('matthewWeberDirectory1866'),
        doc('matthewWeberCensus1870'),
        doc('matthewWeberPorchFall1892'),
        doc('matthewWeberObit1892')
      ],
      sources: [
        { label: 'Chicago City Directory (1866, Newberry W PDF 8 — Mathias S. Webber, carpenter, 42 E. Pearson)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDHXC1' },
        { label: 'The Chicago Sunday Tribune — Mathew Weber 15-Foot Rear-Porch Fall, Taken Home to 50 Hill St. (Aug. 7, 1892, p. 7 col. 5, Archive.org)', url: 'https://archive.org/download/per_chicago-daily-tribune_the-chicago-sunday-tribu_1892-08-07_51_220/per_chicago-daily-tribune_the-chicago-sunday-tribu_1892-08-07_51_220.pdf#page=7' },
        { label: 'The Inter Ocean (Chicago) — Mathias Weber Death Notice (Aug. 9, 1892, p. 7)', url: 'https://www.newspapers.com/image/34353822/' },
        { label: 'Chicago Daily Tribune — Wife Anna Weber Death Notice Naming "Late Mathais S. Weber" (Sept. 29, 1903, p. 9 col. 1 Full Public Page, Archive.org)', url: 'https://archive.org/download/per_chicago-daily-tribune_1903-09-29_62_233/per_chicago-daily-tribune_1903-09-29_62_233.pdf#page=9' },
        { label: '1870 & 1880 U.S. Federal Censuses (Chicago, Cook Co., IL)', url: 'https://www.ancestry.com/' },
        { label: 'Son Trade Lead: Chicago Directory (1880, pp. 1152–1153 — Jacob [Weber & Weppner] & Peter F. Weber at 335 N. Franklin, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD22QQ' },
        { label: 'Son Trade Lead: Chicago Business Directory (1880, pp. 1440–1441 — Weber & Weppner, Plumbers, 244 N. Clark, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIW9_4' },
        { label: 'Lakeside Annual Directory of Chicago (1885, pp. 1426–27 — M. S. Weber, carpenter, 335 N. Franklin, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIAWLX' },
        { label: 'Son Trade Lead: Chicago Business Directory (1885, p. 1756 — Weber & Weppner, 244 N. Clark, Plumbers, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIWG_K' },
        { label: 'Lakeside Annual Directory of Chicago (1887, p. 1614 — M. S., Joseph & Harry Webber at 341 N. Franklin, Google Books)', url: 'https://books.google.com/books?id=VB9WoDuBaKAC&pg=PA1614&vq=Webber+Mathias' },
        { label: 'Son Trade Lead: Chicago Business Directory (1900, p. 2397 — Jacob G. Weber 244/1410 N. Clark vs. Distinct J. Joseph 409 N. Clark, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIXWRX' },
        { label: 'Unconfirmed Lead: E. H. Hall Chicago Directory (1855–56, p. 150 — Mat. S. Webber, ship carpenter, 109 N. Dearb., Archive.org)', url: 'https://archive.org/download/chicagocitydire01unkngoog/chicagocitydire01unkngoog.pdf#page=190' },
        { label: 'Unconfirmed Lead: Halpin & Bailey Chicago Directory (1863–64, p. 473 — Matthew Weber, ship carpenter, 300 Chicago av., Archive.org)', url: 'https://archive.org/download/chicagocitydirec18631864chic/chicagocitydirec18631864chic.pdf#page=477' },
        { label: 'Unconfirmed Lead: Edwards Chicago Directory (1869–70, Vol. 12, p. 928 — Matthias Weber, carpenter, 42 E. Pearson, Archive.org)', url: 'https://archive.org/download/edwardsannualdir12186970chic/page/n935.jpg' },
        { label: 'Unconfirmed Lead: Edwards Chicago Directory (1869–70, p. 818 — Nicholas Simon, moulder, 42 E. Pearson, Archive.org)', url: 'https://archive.org/download/edwardsannualdir12186970chic/page/n825.jpg' },
        { label: 'Neighborhood Lead: Edwards Chicago Directory (1869–70, p. 771 — St. Joseph German Catholic Church, Cass & Chicago Ave., Archive.org)', url: 'https://archive.org/download/edwardsannualdir12186970chic/page/n778.jpg' },
        { label: 'Neighborhood Lead: Edwards Chicago Directory (1869–70, p. 737 — Quirin & Lambert Regneri, 196 Cass, Archive.org)', url: 'https://archive.org/download/edwardsannualdir12186970chic/page/n744.jpg' },
        { label: 'Neighborhood Lead: 1870 U.S. Census Ward 19 p. 123 — St. Joseph Clergy Six Dwellings Before Webber (M593 Roll 211, Archive.org)', url: 'https://archive.org/download/populationschedu0211unit/page/n124.jpg' },
        { label: 'Unconfirmed Lead: Edwards Chicago Directory (1871, Vol. 14, p. 930 — Mathias at 42 Pearson vs. Matthew at 529 S. Jefferson & Mathias J. cigarmnfr., Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n925.jpg' },
        { label: 'Unconfirmed Lead: Edwards Chicago Directory (1871, p. 825 — Nicholas Simon, moulder, rear 271 Rush, Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n820.jpg' },
        { label: 'Neighborhood Lead: Edwards Chicago Directory (1871, pp. 44 & 557 — St. Joseph Clergy & Pastor Valentine Lobmayer, Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n35.jpg' },
        { label: 'Neighborhood Lead: Edwards Chicago Directory (1871, p. 557 — Valentine Lobmayer, 187 Cass, Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n550.jpg' },
        { label: 'Neighborhood Lead: Edwards Chicago Directory (1871, p. 810 — Joseph B. Sellers, 46 Pearson, Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n805.jpg' },
        { label: 'Research Target: Newberry Library Chicago Church Guide — St. Joseph German Parish (Hill & Orleans, p. 128)', url: 'https://www.newberry.org/uploads/files/churchguide.pdf#page=128' },
        { label: 'Research Target: Newberry Library Chicago Church Guide — St. Michael German Parish (Eugenie & Cleveland, p. 137)', url: 'https://www.newberry.org/uploads/files/churchguide.pdf#page=137' }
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
      tagline: 'Anna Maria Simon, recorded in Bierfeld in 1826; died Sept. 27, 1903 at 849 Burling St., Chicago',
      summary:
        'Act 130 is the lower entry on page 33. Jacob Simon reported the birth of his daughter Anna Maria in Bierfeld on November 21, 1826, naming his wife Gertrudis Reisdorf. Her September 29 and October 1, 1903 Chicago Tribune notices confirm her death on September 27, 1903 at age 76 at 849 Burling Street as widow of Mathias S. Weber, with Mass at St. Joseph’s Church and burial at St. Boniface Cemetery.',
      tidbits: [
        {
          title: 'Reading the civil register & Distinguishing Elder Namesake Sister (1819)',
          text: 'Nagelschmied means nail smith. The father appears as Jacob in the entry and Jakob in his signature. Otzenhausen civil records also document an elder namesake sister (Oct. 23, 1819, Act #113) who wed Peter Molter on Feb. 15, 1844 (Act #17, with both parents consenting) — proving two living sisters shared the same given names and ensuring the 1844 marriage is not misassigned to the 1826 namesake.',
          confidence: 'verified'
        },
        {
          title: '1900 Census & Sept. 27, 1903 Chicago Tribune Death Notice (St. Boniface)',
          text: 'Both the 1900 Chicago census (Nov. 1826, Germany) and the Sept. 29 / Oct. 1, 1903 Chicago Tribune notices lock her death date (Sept. 27, 1903, age 76, 849 Burling St.), late husband Mathias S. Weber, Mass at St. Joseph’s Church, and burial at St. Boniface Cemetery.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      chartNotes:
        'Son trade context at 335 N. Franklin (1880–85, Newberry; directory neither names parents, proves Peter’s middle initial in 1880 census, nor shows parental firm ownership): 1880 Chicago Directory pp. 1152–1153 & Business pp. 1440–1441 list Jacob Weber (partner of John Weppner in plumbers/gasfitters Weber & Weppner, 244 N. Clark; still at 244 N. Clark in 1885 Business p. 1756, distinct from Weber Bros. & Co.) and cabinetmaker Peter F. Weber at the family’s 335 N. Franklin home. Unconfirmed Ward 19 / Pearson St. & 1845 Bierfeld emigration leads (no new record proves Chicago identity; do NOT assign Nicholas Simon as Anna’s brother without primary proof): (1) Landeshauptarchiv Koblenz Best. 700,348 (APERTUS Auswanderer index citing 655,153 Nr. 7) lists 11 Bierfeld entries dated 1845 (Jan. 1 placeholder = year only; no recorded destination) including Gertrud Simon née Riesdorf, two Jakobs (one unaged, one 24), Anna (18, b. c. 1827 — matching Nov. 21, 1826 before her birthday), and Nikolaus (12, b. c. 1833), alongside Peter (22), Johannetta (16), Johann (13), Michel (9), Wilhelm (7), and Sanni (5) — explicitly separate from two cross-referenced 1842 Sitzerath entries (Jakob 57 & Barbara née Finkler 58); index only, proving neither completed departure nor destination. (2) Chicago Simon directory comparisons (unproven Bierfeld/kinship link — do NOT link across the 1871–85 gap or merge distinct trades/addresses): Hall 1855–56 (p. 132) lists Jacob Simon on Dearborn bet. Elm & Division, moulder Peter on N. Dearborn near Division (distinct from tinsmith Peter near cemetery), and tinsmiths Nicholas & Matthias with Thomas Floyd; Halpin & Bailey 1863–64 (pp. 416–417) lists gardener Jacob at 407 N. Dearborn, moulder Peter & boarding printer John Simons at 419 N. Dearborn (compare foreman John, Chicago Union), and moulder Nicholas at 260 Wolcott (distinct from N. Dearborn tinner); two 1860–63 comparison leads strengthen this Ward 8 / N. Dearborn cluster without establishing Bierfeld or Anna Weber kinship — July 6, 1860 Chicago Ward 8 Schedule 1 (M653 r168, p. 155 / PDF 158, no street or kinship column) places Prussian gardener Jacob Simon (67, $10,000 real / $200 personal), Gertrude (64, Prussia), and a 20-yr Prussian moulder whose given name appears Simon (compare 1863 moulder Simon Simon on North Ave. east of Sedgwick; do NOT equate with 1845 Bierfeld Sanni, 5) at dw. 1018 fam. 1222, four dwellings after Prussian moulder Peter Simon (40, $800 real / $500 personal), Margt (30, Bavaria), and IL-born Mary (7), Peter (6, close to Nov. 1854 printer Peter Jr. in 1900), and Michel (1) at dw. 1014 fam. 1217 (Peter’s age 40 vs. June 1823 in 1900 conflicts by ~3 yrs), and Halpin & Bailey 1863–64 p. 422 (PDF 426) lists laborer Nicholas Smith at 415 N. Dearborn between Jacob (407) & Peter (419), echoing 1860 dw. 1015 gardener Nick Smith (65; tentative block clue given common name & differing trades; distinguish engineer Nicholas Smith below); Edwards 1867 (p. 713) pairs foreman John & moulder Peter at 419 N. Dearborn and moulder Nicholas at 252 N. State — matching the moulder trade of 1869–70 Edwards (p. 818) Nicholas Simon at 42 E. Pearson (same address as carpenter Matthias Weber on p. 928, alongside widow Maggie Sevalia; scan reads 42 despite OCR 43; later rear 271 Rush in 1871 p. 825, distinct from S. Morgan entries and from 484 Sedgwick tinsmith); later Newberry Chicago directories track competing printing/molder candidates with zero proof of 419 N. Dearborn continuity or Bierfeld origin — 1885 (p. 1269, S-38: publisher John at 88 Fifth Ave. / 76 Hudson, printer John Jr. 544 N. Market, printer Peter W. 128 Goethe, separate Peter 484 Sedgwick, and molder Nicholas 327 S. Jefferson), 1892 (pp. 1382–83, S-41: John Simon Printing Co. at 88 Fifth Ave. [Edward pres., Emil sec.] with foreman Peter at 128 Goethe, separate foreman Peter 3339 Lowe, and Peter 484 Sedgwick), and 1900 (p. 1745, S-52: John Simon Printing Co. [Edward pres., William F. sec.], foreman Peter at 128 Goethe, immediately above separate molder Peter boarding at 947 Clybourn Ave., plus Peter 484 Sedgwick). Newberry 1875/1880 directory & 1900 census cross-checks (still ZERO proven link to Bierfeld or Anna): 1875 (p. 915, S-26) repeats the 1871 trade pair (molder Peter & printer Peter) together at 522 Division alongside printers John & John Jr. at 4 Church, John R. at 76 Church, molder Nicholas at 421 Loomis & tinner Peter at 484 Sedgwick; 1880 (p. 1026, S-29) lists printer Peter Jr. at 522 Division, John Simon & Sons (John, John Jr., Edward & Robert, 153 Fifth Ave., res. 4 Church; plus printer William at 4 Church), and molder Nicholas at 327 S. Jefferson; the 1880 street guide & front matter (pp. 84–89 & p. 30, compiler Thomas Hutchinson) place 419 N. Dearborn and 522 Division on the same North Division block (Ward 18 south of Division & east of Franklin; separate West Division range exists; no common occupancy proved); and 1900 IL Soundex S550 (T1043 r420 cards 441, 447, 439 [484 Sedgwick, June 1829, living alone], 433 [181 22nd Pl., Oct. 1827]) & June 7, 1900 Ward 22 ED 663 sh. 8B (T623 r271 p. 906) locate two nearby but unlinked households — widowed father-in-law Peter Simon (June 1823 Germany, imm. "844" / 56 yrs -> 1844, Na — conflicting with a literal 1845 Bierfeld emigration date) in John & Mary Tempel’s home at 499 N. Clark, and printer Peter Simon Jr. (Nov. 1854 IL, German parents) at 128 Goethe with Anna, Rosa, another "Peter Jr" (June 1890 vs. Soundex Jan. 1891 — cautioning against linking by suffix alone) and Walter. Meanwhile, 1870 Ward 19 census pp. 123–124 locates Mathias & Ann (dwelling 827) six dwellings from German St. Joseph Church clergy (dwelling 821, Cass & Chicago Ave., prior to 1878 Hill & Orleans relocation — matching 1869–70 p. 771 & 1871 pp. 44/557 Lobmayer, Stolz, Stubinger) and adjacent to neighbors matching Regneri (196 Cass) and Sellers (46 Pearson). Additional German-press WPA English typescript leads (Chicago Foreign Language Press Survey — translations only, unproven Simon kinship): Illinois Staats-Zeitung Apr. 8, 1873 History (pp. 3–4, 5418474_8) names an 1848 founding apprentice "John Simon" earning 75¢/week setting type; July 1, 1881 "An Establishment Worth Seeing" (pp. 1–2, 5418474_6) praises "John Simons’ establishment, 88 Fifth Avenue (Times Building)" printing 112 newspapers on two steam-driven Potter presses (linking 88 Fifth Ave. to 1885 publisher John Simon while preserving the Simons/Simon spelling difference and establishing neither 1848 apprentice continuity nor Bierfeld/Anna kinship). Full public page of Sept. 29, 1903 Chicago Daily Tribune p. 9 col. 1 (Archive.org) reproduces the same Anna Weber notice previously clipped (prints "Mathais S. Weber", omits maiden name Simon — count once).',
      nextLookups: [
        'Inspect German St. Joseph Catholic Church baptism film FHL 1579728 items 7–8 (Joseph c. 1865–66, Ann c. 1867–68) for Anna’s maiden surname Simon and any sponsors named Nicholas Simon, check St. Joseph funeral register FHL 1579730 item 1 for Sept. 30, 1903, check pre-fire / Burnt Records Cook County deeds & probate papers for the $10,000 real-estate gardener Jacob & Gertrude Simon (1860 Ward 8 dw. 1018 / 1863 407 N. Dearborn) for signatures and any married Weber heir, test Cook County marriage/baptism records for John & Mary Tempel (~1873) and printer Peter Simon Jr. (~Nov. 1854) plus Peter Simon’s naturalization before linking 499 N. Clark / 128 Goethe to Bierfeld, and request Landesarchiv Saarbrücken 655,153 Nr. 7 (1845 Bierfeld emigration file) to test actual departure and port arrival.'
      ],
      documents: [
        doc('annaSimonPortrait'),
        doc('annaSimonBirth1826'),
        doc('matthewWeberCensus1870'),
        doc('josephWeberCensus1900'),
        doc('annaSimonObit1903'),
        doc('annaSimonRecord1903')
      ],
      sources: [
        { label: 'Chicago Tribune — Anna Weber Death Notice (Sept. 29, 1903, p. 9)', url: 'https://www.newspapers.com/image/350248997/' },
        { label: 'Chicago Daily Tribune — Anna Weber Death Notice in Context (Sept. 29, 1903, p. 9 col. 1 Full Public Page, Same Notice, Archive.org)', url: 'https://archive.org/download/per_chicago-daily-tribune_1903-09-29_62_233/per_chicago-daily-tribune_1903-09-29_62_233.pdf#page=9' },
        { label: 'Chicago Tribune — Annie Weber Official Death Record (Oct. 1, 1903, p. 9)', url: 'https://www.newspapers.com/image/350219915/' },
        { label: 'Standesamt Otzenhausen Civil Birth Register, Act #130 (Nov. 21, 1826, Bierfeld)', url: 'https://www.ancestry.com/' },
        { label: 'Emigration Index Lead: Landeshauptarchiv Koblenz 700,348 (APERTUS — 1845 Bierfeld Simon Group incl. Gertrud née Riesdorf & Anna, 18)', url: 'https://apertus.rlp.de/index.php?PLINK=1&ID=dd4c7618-924e-44c4-84a8-4dceade4bb6d' },
        { label: 'Chicago Comparison Lead: Hall Chicago Directory (1855–56, p. 132 — Jacob, Peter, Nicholas & Matthias Simon, Archive.org)', url: 'https://archive.org/download/chicagocitydire01unkngoog/chicagocitydire01unkngoog.pdf#page=172' },
        { label: 'Chicago Comparison Lead: 1860 U.S. Census Ward 8 p. 155 — Gardener Jacob ($10,000 Real) & Gertrude Simon (Dw. 1018) Four Dwellings from Moulder Peter Simon (Dw. 1014; M653 r168 PDF 158, Archive.org)', url: 'https://archive.org/download/populationschedu168unit/populationschedu168unit.pdf#page=158' },
        { label: 'Chicago Comparison Lead: Halpin & Bailey Directory (1863–64, pp. 416–417 — Jacob 407 & Peter/John 419 N. Dearborn, Archive.org)', url: 'https://archive.org/download/chicagocitydirec18631864chic/chicagocitydirec18631864chic.pdf#page=420' },
        { label: 'Block-Neighbor Lead: Halpin & Bailey Directory (1863–64, p. 422 — Laborer Nicholas Smith at 415 N. Dearborn Between Jacob 407 & Peter 419, Archive.org)', url: 'https://archive.org/download/chicagocitydirec18631864chic/chicagocitydirec18631864chic.pdf#page=426' },
        { label: 'Chicago Comparison Lead: Edwards Chicago Directory (1867, p. 713 — John & Peter 419 N. Dearborn, Moulder Nicholas 252 N. State, Archive.org)', url: 'https://archive.org/download/edwardsannualdir00unse_0/page/n676.jpg' },
        { label: '1870, 1880 & 1900 U.S. Federal Censuses (Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: 'Unconfirmed Lead: Edwards Chicago Directory (1869–70, p. 818 — Nicholas Simon, moulder, 42 E. Pearson, Archive.org)', url: 'https://archive.org/download/edwardsannualdir12186970chic/page/n825.jpg' },
        { label: 'Unconfirmed Lead: Edwards Chicago Directory (1871, p. 825 — Nicholas Simon, moulder, rear 271 Rush, Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n820.jpg' },
        { label: 'Neighborhood Lead: 1870 U.S. Census Ward 19 p. 123 — St. Joseph Clergy Six Dwellings Before Webber (M593 Roll 211, Archive.org)', url: 'https://archive.org/download/populationschedu0211unit/page/n124.jpg' },
        { label: 'Neighborhood Lead: Edwards Chicago Directory (1869–70, p. 771 — St. Joseph Church & 1869–70 p. 737 Regneri, Archive.org)', url: 'https://archive.org/download/edwardsannualdir12186970chic/page/n778.jpg' },
        { label: 'Neighborhood Lead: Edwards Chicago Directory (1871, p. 44 — St. Joseph Clergy, Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n35.jpg' },
        { label: 'Son Trade Lead: Chicago Directory (1880, pp. 1152–1153 — Jacob [Weber & Weppner] & Peter F. Weber at 335 N. Franklin, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD22QQ' },
        { label: 'Son Trade Lead: Chicago Business Directory (1880, pp. 1440–1441 — Weber & Weppner, Plumbers, 244 N. Clark, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIW9_4' },
        { label: 'Son Trade Lead: Chicago Business Directory (1885, p. 1756 — Weber & Weppner, 244 N. Clark, Plumbers, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIWG_K' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1875, p. 915, S-26 — Molder & Printer Peter Simon at 522 Division, John & John Jr. at 4 Church, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDU6JB' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1880, p. 1026, S-29 — Printer Peter Simon Jr. 522 Division & John Simon & Sons 153 Fifth Ave., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD2K8P' },
        { label: 'Street Locator: Chicago Directory Street Guide (1880, pp. 84–89 — 419 N. Dearborn & 522 Division Block Cross-Check, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIWV_5' },
        { label: 'Ward Locator: Chicago Directory Front Matter (1880, Title & p. 30 — Ward 18 South of Division & East of Franklin, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDVJOW' },
        { label: 'Chicago Comparison Lead: 1900 IL Soundex S550 — Four Competing Peter Simon Cards incl. 499 N. Clark & 128 Goethe (T1043 r420 p. 441, Archive.org)', url: 'https://archive.org/download/soundex1900il420/soundex1900il420.pdf#page=441' },
        { label: 'Chicago Comparison Lead: 1900 Census Chicago Ward 22 ED 663 sh. 8B — Peter Simon (June 1823, Tempel Home) & Printer Peter Jr. (128 Goethe) (T623 r271 p. 906, Archive.org)', url: 'https://archive.org/download/12thcensusofpopu271unit/12thcensusofpopu271unit.pdf#page=906' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1885, p. 1269, S-38 — Pub. John Simon, Printer Peter W. 128 Goethe & Molder Nicholas 327 S. Jefferson, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD2QD2' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1892, pp. 1382–83, S-41 — John Simon Printing Co. 88 Fifth Ave. & Foreman Peter 128 Goethe, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIKFV1' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1900, p. 1745, S-52 — Foreman Peter 128 Goethe vs. Molder Peter 947 Clybourn & 484 Sedgwick, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MI542U' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (Apr. 8, 1873, History p. 3 — 1848 Apprentice John Simon, Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_8/5418474_8_jp2.zip/5418474_8_jp2%2F5418474_8_0627.jp2' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (Apr. 8, 1873, History p. 4 — Apprentice 75¢ Weekly Pay, Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_8/5418474_8_jp2.zip/5418474_8_jp2%2F5418474_8_0628.jp2' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (July 1, 1881, p. 1 — "John Simons’ Establishment, 88 Fifth Ave.", Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_6/5418474_6_jp2.zip/5418474_6_jp2%2F5418474_6_1217.jp2' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (July 1, 1881, p. 2 — Conclusion on Mr. Simons’ Press Firm, Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_6/5418474_6_jp2.zip/5418474_6_jp2%2F5418474_6_1218.jp2' },
        { label: 'St. Boniface Catholic Cemetery Burial Record (Chicago, Sept. 27, 1903)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'peter-bies',
      nextLookups: [
        "Inspect the original May 14, 1886 Cook County coroner’s inquest (Vol. 14, p. 36) and original 1886 death return (plus Ida Weber’s 1943 death certificate) for birthplace, informant, or spouse to test whether the 1886 Milwaukee Ave. death (age 50, closely aligning with age 34 on June 1, 1870) belongs to Mary Sturzel’s husband.",
        "Seek the underlying May 3, 1869 Ogden Place naming petition (Chicago Common Council p. 468, H. O. Stone’s subdivision of Astor’s addition) for possible owner/resident signatures, check Cook County naturalization records (1870 Ward 17 census marks Peter a U.S. male citizen 21+ with $1,600 real / $230 personal estate) and pre-fire / Burnt Records Act deeds for Ogden Place / Ritchie Place, and check 1880 Chicago ED 146 supplementary/missed returns (regular sheet p. 11 [T9 r196 PDF p. 242], frames 243–245, end of ED 146 [275–278], and Soundex B200 frames 831–877 yielded no secure Bies entry; overwriting obscures house numbers) and St. Boniface baptisms (FHL 1710640); do not assign the 1853 Helvetia Baden lead without primary corroboration."
      ],
      name: 'Peter Bies',
      dates: 'c. 1836 – bef. 1887',
      birthYear: 1836,
      birthPlace: 'Prussia (Germany)',
      branch: 'weber',
      generation: 5,
      status: 'verified',
      tagline: 'Provisional father of Ida (Bies) Weber & husband of Mary (Sturzel) Bies (Prussian-born expressman: 1870 Ward 17 census, 5 Ogden Pl. 1871 & 733 Milwaukee Ave. 1880–85)',
      summary:
        'Verified as husband of Mary (née Sturzel) Bies by her March 28, 1929 Chicago Tribune death notice ("beloved wife of the late Peter," naming George M., Ida Weber, Amelia Olson, and Dorothea Juhnke; both parent links to Ida remain provisional pending primary vital proof). The June 1, 1870 Chicago Ward 17 federal census (M593 r209, stamped 180, p. 5 line 40 & p. 6 lines 1–2) enumerates Prussian-born expressman Peter Bies (age 34, $1,600 real / $230 personal estate, U.S. male citizen) with Württemberg-born Marie (24) and Illinois-born Georg (1), and Edwards’ 1871 Chicago Census Report & Annual Directory place him at 5 Ogden Place (sharing the address with Burley & Tyrrell porter John Sturzel) before Lakeside Directories trace him to 733 Milwaukee Ave. (1880–85), where "Mary, wid. Peter" appears continuously from 1887 through 1906.',
      tidbits: [
        {
          title: 'June 1, 1870 Ward 17 Federal Census ($1,600 Real / $230 Personal, Citizen) & 1871 Edwards Census Report',
          text: 'The June 1, 1870 Chicago Ward 17 census (M593 r209, stamped 180, p. 5 line 40 & p. 6 lines 1–2) locates Peter Bies (34, expressman, Prussia, $1,600 real estate and $230 personal estate — verified to the exact dollar by the page totals $11,000 and $2,030 — with a U.S. male citizen tick in col. 19) starting Family 47 with a blank dwelling box beneath Family 46 in Dwelling 25, followed on p. 6 by Marie (24, keeping house, Württemberg) and Georg (1, Illinois; Ida absent before her reported Dec. 1870 birth). Although 1870 prints neither street nor kinship, nearby barber John Fritz (p. 5) and drayman John McDonald (p. 4) parallel Edwards’ 1871 directory neighbors at 6 Ogden Pl. & 45 Grand Haven. Distinct from Edwards’ annual directory, Richard Edwards’ 1871 Merchants’ Chicago Census Report (p. 106, right above sidewalk builder Peter Biesen) prints "Bies Peter, expressman, r. 5 Ogden pl. w 17 m 2 f 2 t 4, b Germany" — recording four household members (2 males, 2 females, unnamed; do not identify the extra female solely from Ida’s Dec. 1870 birth, and note p. 383 anomalously prints neighbor barber John Fritz at 6 Ogden pl. in w 16).',
          confidence: 'verified'
        },
        {
          title: '1871 Ogden Place Sturzel Overlap & 1880–1906 Milwaukee Ave. Directory Chain',
          text: 'Edwards’ 1871 Chicago Directory (p. 122) records "Bies Peter, expressman, r. 5 Ogden pl." — the exact same address given by Burley & Tyrrell porter John Sturzel on p. 866 (Mary is unnamed and no kinship or shared household is proved, making John Sturzel a key lead for Mary’s origin). Lakeside Directories then place "Bies Peter, express, house 733 Milwaukee av." in both 1880 (p. 182, immediately following an unrelated clerk Peter Bies boarding at 301 N. Market — keep apart!) and 1885 (p. 202, one year before the unconfirmed May 1886 inquest, with George Bies listed as a business college student), directly preceding continuous "Mary, wid. Peter" listings at 733 Milwaukee Ave. in 1887 (p. 213), 1892 (p. 196), 1900 (p. 254, alongside music teacher Miss Dorothea; clerk George M. at 36 Frances Pl.), 1902 (p. 270), and 1906 (p. 302). Both parent links to Ida remain provisional.',
          confidence: 'verified'
        },
        {
          title: 'Unconfirmed Research Lead: May 14, 1886 Cook County Inquest & Death Index',
          text: 'Illinois State Archives indexes record a Cook County coroner’s inquest (Vol. 14, p. 36) and death entry (age 50 — closely matching age 34 on June 1, 1870!) for a Peter Bies on May 14, 1886. Contemporary May 15, 1886 press reports conflict: the Daily Inter Ocean (p. 6) prints 733 Milwaukee Ave. (matching Peter’s 1880/1885 and Mary’s 1887–1906 address) but spells the surname Beis and gives age "over 70," while the Chicago Tribune (p. 8) prints expressman Peter Bies, age 50, at 783 Milwaukee Ave. Pairing 1885 Peter (express, 733 Milwaukee) with 1887 Mary (wid. Peter, 733 Milwaukee) strongly favors 733 over 783, but neither newspaper names Mary Sturzel; keep strictly unconfirmed pending the original coroner’s file or death return.',
          confidence: 'strong-lead'
        },
        {
          title: 'Unverified Passenger Namesake Leads to Distinguish (1853 Helvetia vs. 1867 Ottawa)',
          text: 'NARA Germans to America (Series 1746067) indexes two distinct New York arrivals named Peter Bies that must not be conflated or assigned without a Chicago bridge: (1) Aug. 16, 1853, Ship Helvetia from Havre (M237 Roll 130, MID 00007530, entry 373): Peter Bies, age 19, farmer, apparent ditto under Baden (near the 1870 census age 34 and 1886 Cook death index age 50, but Prussia on 1870 differs from Baden, the surname crosses a dark film line, the manifest has no autograph, and there is no Illinois destination or link to Mary); (2) July 9, 1867, Ottawa from Antwerp (M237 Roll 282, MID 00030476): Peter Bies, age 46, joiner, Germany, traveling with Anna (42) and other Bies passengers (no Illinois link). No ship or arrival year is assigned.',
          confidence: 'uncertain'
        }
      ],
      chartNotes:
        'Both parent links to Ida (ida-bies) remain provisional (candidate-parent). 1870 Ward 17 census context & Ogden Place -> Ritchie Place street history (geography/neighbor comparisons only; no kinship or house-number continuity proved): (1) on June 1, 1870 (M593 r209, stamped 180, p. 5 line 40 & p. 6 lines 1–2), Peter (34, Prussia) shares Dwelling 25 (Family 47) beneath Family 46 — an unnormalized German-surname household (Johann 50 store laborer, $1,100 real, Württemberg; Barbara 48 Prussia; Pauline 19 sewing in store, Württemberg; Louisa 13, Anna 11, Magdalena 3, IL), whose Sturzel reading is now directly strengthened by the June 18, 1880 Ward 16 ED 170 census (T9 r198, p. 62 / PDF 13, lines 29–32, dw. 427 fam. 558, 5 Ritchie Place — renamed from 5 Ogden Pl., shared with Peter in 1871 directories) enumerating laborer John Sturzel (59, Württemberg), wife Barbara (58, Württemberg — birthplace shifts from Prussia in 1870), and IL-born daughters Anna (21, dressmaker) & Lena (13, at school; separate fam. 559 Barbara Meyer below — shared dwelling/address still supplies zero proof that Mary Bies was their daughter), while separate flour & feed dealer Michael Bies (40, Prussia, $2,000 real) appears at Dwelling 27 Family 51 on p. 6 (no kinship assumed); (2) Edwards 1869–70 (pp. 315, 850) places barber John Fritz between Astor & Stone / Banks & Grand Haven (shop 12 Rush) and lists Burley & Tyrrell porter "John Stetzel" (no home address; no basis for calling him Marie’s father), while Edwards 1871 (pp. 36, 337, 579) defines Ward 17 between Division & North Ave. and pairs Fritz (6 Ogden Pl.) and expressman John McDonald (45 Grand Haven) with 1870 pp. 4–5; (3) Chicago Common/City Council proceedings establish the street segment between Astor & Stone from Banks to Grand Haven/Goethe: May 3 & Aug. 19, 1869 (pp. 468, 675) named the 66-ft street in H. O. Stone’s subdivision of Astor’s addition "Ogden Place"; Aug. 3 & 7, 1871 (pp. 242, 247) renamed Grand Haven -> Goethe and confirmed a sidewalk assessment on "Ogden Court"; and Oct. 11, 1875 (p. 411) designated Banks-to-Goethe "Ritchie Place" (a Jan. 17, 1876 p. 514 request to rename it Ogden Ave. was merely referred to committee — not enacted; house-number parity unproved). Pre-Fire Ogden Place & Milwaukee Ave. directory continuity (1870–1923, Newberry): the 1870 Chicago Directory (p. 87 col. 1: "Bies Peter, expressman, r. ws. Ogden pl. bet. Grand Haven and Banks", distinct from sidewalk builder Peter Biesen at 256 Burnside; no house number, spouse, or child) predates Edwards 1871 p. 122 ("5 Ogden pl.", same address as John Sturzel on p. 866 without proving continuity or kinship) and Edwards’ 1871 Merchants’ Chicago Census Report (p. 106: w 17 m 2 f 2 t 4); the 1870 Street & Avenue Guide (pp. 945, 947, 949) locates both Banks and Grand Haven east from N. State to the lake in the North Division while listing Ogden Avenue in the West Division (no Ogden Place entry — do NOT substitute Ogden Avenue for Ogden Place). Newberry 1880 (p. 182) and 1885 (p. 202) Lakeside Directories bracket Peter Bies, express, at 733 Milwaukee Ave. directly before 1887–1906 "Mary, wid. Peter" listings there and the 1923 Chicago Directory (p. 935: "Bies Mary (wid Peter) r2916 Burling" — explicitly naming deceased spouse Peter at the Webers’ 2916 Burling address; keep 1880 clerk Peter Bies at 301 N. Market and unassigned 1875 expressman Peter Bye at 150 N. Desplaines separate; negative Bies/Beis checks in 1875 & 1910). 1880 Street Guide p. 98 locates 733 Milwaukee on the odd side between Emma/Noble (715) and Tell Place (751), though an 1880 census screen of ED 146 p. 11 (NARA T9 r196 PDF p. 242, frames 243–245, and end of ED 146 frames 275–278) and IL Soundex B200 (frames 831–877) found no secure Bies household (overwriting obscures house numbers; proves no absence). Keep the May 14, 1886 inquest and both NARA NY passenger namesakes (1853 Helvetia; 1867 Ottawa) strictly unconfirmed until a primary Chicago/Illinois record proves identity.',
      documents: [
        doc('peterBiesCensus1870'),
        doc('peterBiesDirectory1871'),
        doc('maryBiesLakeside1887'),
        doc('maryBiesLakeside1906'),
        doc('maryBiesDirectory1923'),
        doc('marySturzelBiesObit1929')
      ],
      sources: [
        { label: 'Street-Naming Lead: Chicago Common Council Proceedings (May 3 & Aug. 19, 1869, pp. 468 & 675 — Naming Ogden Place, Archive.org)', url: 'https://archive.org/download/proceedingsofcom04chic/page/n763.jpg' },
        { label: 'Locality & Employer Lead: Edwards’ Chicago Directory (1869–70, pp. 315 & 850 — Barber John Fritz & Burley & Tyrrell Porter John Stetzel, Archive.org)', url: 'https://archive.org/download/edwardsannualdir12186970chic/page/n322.jpg' },
        { label: '1870 U.S. Federal Census — Chicago Ward 17 (June 1, 1870, M593 r209, stamped 180, p. 5 line 40 & p. 6 lines 1–2: Peter, Marie & Georg Bies, Archive.org)', url: 'https://archive.org/download/populationschedu0209unit/populationschedu0209unit.pdf#page=361' },
        { label: 'Chicago City Directory (1870, p. 87 — Peter Bies, expressman, w.s. Ogden Pl. bet. Grand Haven & Banks, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDL9V2' },
        { label: 'Street Locator: Chicago Street & Avenue Guide (1870, pp. 945, 947, 949 — Banks & Grand Haven in North Division vs. West Division Ogden Ave., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDTER9' },
        { label: 'Richard Edwards — Merchants’ Chicago Census Report (1871, pp. 106 & 383 — Peter Bies, 5 Ogden Pl., w 17 m 2 f 2 t 4 & Neighbor John Fritz, Archive.org)', url: 'https://archive.org/download/chicagocensusrep01edwa/page/n164.jpg' },
        { label: 'Edwards’ Annual Directory of Chicago (1871, p. 122 — Peter Bies, expressman, 5 Ogden pl., Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n111.jpg' },
        { label: 'Ward & Neighbor Lead: Edwards’ Chicago Directory (1871, pp. 36, 337 & 579 — Ward 17 Boundaries, Barber John Fritz & Expressman John McDonald, Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n27.jpg' },
        { label: 'Same-Address Lead: Edwards’ Chicago Directory (1871, p. 866 — John Sturzel, porter, 5 Ogden pl., Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n861.jpg' },
        { label: 'Street-Naming Lead: Chicago Common Council Proceedings (Aug. 3 & 7, 1871, pp. 242 & 247 — Grand Haven -> Goethe & Ogden Court Sidewalk, Archive.org)', url: 'https://archive.org/download/proceedingsofcom06chic/page/n291.jpg' },
        { label: 'Street-Naming Lead: Chicago City Council Proceedings (Oct. 11, 1875 & Jan. 17, 1876, pp. 411 & 514 — Ritchie Place Designation, Archive.org)', url: 'https://archive.org/download/proceedingsofcom10chic/page/n464.jpg' },
        { label: 'Lakeside Annual Directory of Chicago (1880, p. 182 — Peter Bies, express, 733 Milwaukee vs. clerk 301 N. Market, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDKTNU' },
        { label: 'Former-Address Household Lead: 1880 U.S. Census Chicago ED 170 p. 62 — John (59) & Barbara (58) Sturzel with Anna (21) & Lena (13) at 5 Ritchie Place (T9 r198 PDF 13, Archive.org)', url: 'https://archive.org/download/10thcensus0198unit/10thcensus0198unit.pdf#page=13' },
        { label: 'Lakeside Chicago Street Guide (1880, p. 98 — 733 Milwaukee Ave. Between Emma/Noble & Tell Pl., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIWV_5' },
        { label: 'Address Screen (Negative): 1880 U.S. Census Chicago ED 146 p. 11 — Odd Side Near 733 Milwaukee Ave. (NARA T9 Roll 196 PDF p. 242, Archive.org)', url: 'https://archive.org/download/10thcensus0196unit/10thcensus0196unit.pdf#page=242' },
        { label: 'Lakeside Annual Directory of Chicago (1885, p. 202 — Peter Bies, express, 733 Milwaukee Ave., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD2BU5' },
        { label: 'Lakeside Annual Directory of Chicago (1887, p. 213 — Mary, wid. Peter & George M., 733 Milwaukee Ave., Google Books)', url: 'https://books.google.com/books?id=VB9WoDuBaKAC&pg=PA213&vq=Bies' },
        { label: 'Lakeside Annual Directory of Chicago (1892, p. 196 — Mary, wid. Peter, 733 Milwaukee Ave., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8ZSLUHGRD' },
        { label: 'Lakeside Annual Directory of Chicago (1900, p. 254 — Mary, wid. Peter & Dorothea, 733 Milwaukee Ave., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIKA3O' },
        { label: 'Lakeside City Directory of Chicago (1902, p. 270 — Mary, wid. Peter & Dorothea, Archive.org)', url: 'https://archive.org/download/LakesideCityDirectoryOfChicago1902/Lakeside%20City%20Directory%20of%20Chicago%2C%201902.pdf#page=274' },
        { label: 'Lakeside Annual Directory of Chicago (1906, p. 302 — Mary, wid. Peter & Dorothea, 733 Milwaukee Ave., Google Books)', url: 'https://books.google.com/books?id=LvWS04kgczcC&pg=PA302&vq=Bies' },
        { label: 'Chicago City Directory (1923, p. 935 — Mary Bies, wid. Peter, r2916 Burling, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MI38L4' },
        { label: 'Chicago Tribune — Mary (Sturzel) Bies Death Notice Naming Late Husband Peter (Mar. 28, 1929, p. 36)', url: 'https://www.newspapers.com/image/355050852/' },
        { label: 'Chicago Daily Tribune — Mary Bies Death Notice Full Public Page (Mar. 28, 1929, p. 36, Alternate Microfilm of Same Notice, Archive.org)', url: 'https://archive.org/download/per_chicago-daily-tribune_1929-03-28_88_75/per_chicago-daily-tribune_1929-03-28_88_75.pdf#page=36' },
        { label: 'Illinois Death Record of Daughter Ida Louise (Bies) Weber (July 4, 1943)', url: 'https://www.ancestry.com/' },
        { label: 'Unconfirmed Namesake Lead: NARA M237 Roll 130, Ship Helvetia (Aug. 16, 1853, entry 373 — Peter Bies, 19, Baden, Archive.org)', url: 'https://archive.org/details/passengerlistsoo0130unix/page/n187/mode/1up' },
        { label: 'Unconfirmed Namesake Index: NARA Germans to America (Series 1746067 — 1853 Helvetia MID 00007530 & 1867 Ottawa MID 00030476)', url: 'https://catalog.archives.gov/id/1746067' }
      ]
    },
    {
      id: 'mary-sturzel-bies',
      nextLookups: [
        "Locate Mary Bies’s March 26, 1929 Cook County death certificate and original Bies–Sturzel marriage entry to check her Württemberg village of birth (1870 Ward 17 census), parents’ names, and any kinship to John & Barbara Sturzel (Dwelling 25 Family 46 in 1870, 5 Ogden Pl. in 1871 alongside Peter Bies, and 5 Ritchie Pl. on June 18, 1880 ED 170 p. 62 — also search the 1860 census near Wolcott & Bishop for John J. Sturzel with Mary & Pauline based on Hall 1855–56 p. 139).",
        "Seek the underlying May 3, 1869 Ogden Place naming petition (Chicago Common Council p. 468, H. O. Stone’s subdivision of Astor’s addition) for signatures, check Old Town / Gold Coast parish registers, 1880 ED 146 supplementary returns (regular p. 11 [T9 r196 PDF p. 242], frames 243–245, end of ED 146 [275–278], & Soundex B200 frames 831–877 yielded no secure Bies entry; overwriting obscures house numbers), and St. Boniface baptisms (FHL 1710640)."
      ],
      name: 'Mary (Sturzel) Bies',
      maidenName: 'Sturzel',
      dates: 'c. 1846–47 – Mar. 26, 1929',
      birthYear: 1846,
      deathYear: 1929,
      birthPlace: 'Württemberg, Germany (1870, 1900 & 1920 censuses)',
      deathPlace: 'Chicago, Illinois',
      branch: 'weber',
      generation: 5,
      status: 'verified',
      tagline: 'Provisional mother of Ida (Bies) Weber & widow of Peter Bies (Württemberg-born; 1870 Ward 17 census & 733 Milwaukee Ave., 1887–1906); died Mar. 26, 1929 at 2916 Burling St.',
      summary:
        'Born in Württemberg, Germany c. 1846–47 (age 24, keeping house, Württemberg, enumerated with Prussian-born expressman Peter Bies [34] and Illinois-born Georg [1] on the June 1, 1870 Chicago Ward 17 federal census; Sept. 1847, immig. 1854, 6 children born / 4 living on the 1900 census at 733 Milwaukee Ave.; age 73, immig. 1852 in 1920; age 82 at death); listed continuously as widow of Peter Bies at 733 Milwaukee Ave. across the 1887, 1892, 1900, 1902, and 1906 Chicago Lakeside Directories (both parent links to Ida remain provisional pending primary vital proof). Later resided with daughter Ida and son-in-law Joseph B. Weber at 2916 Burling Street, where she died March 26, 1929 (St. Sebastian Church; St. Boniface Cemetery).',
      tidbits: [
        {
          title: 'June 1, 1870 Ward 17 Federal Census Identifies Württemberg Origin',
          text: 'The June 1, 1870 Chicago Ward 17 federal census (M593 r209, stamped 180, p. 5 line 40 & p. 6 lines 1–2) lists "Bies Marie" (age 24, keeping house, born Württemberg) directly following expressman Peter Bies (34, Prussia, $1,600 real / $230 personal, U.S. male citizen) and above one-year-old Illinois-born Georg (Ida is absent prior to her reported Dec. 1870 birth). Although 1870 records no street or kinship column, nearby neighbors John Fritz (barber, p. 5) and John McDonald (drayman, p. 4) match Edwards’ 1871 directory addresses at 6 Ogden Pl. & 45 Grand Haven, and Family 47 shares Dwelling 25 below an unnormalized Württemberg/Prussia German-surname household (Family 46: Johann 50 store laborer, Barbara 48, Pauline 19, Louisa 13, Anna 11, Magdalena 3 — a compelling comparison to Burley & Tyrrell porter John Sturzel at 5 Ogden Pl. in 1871, though no kinship is proved).',
          confidence: 'verified'
        },
        {
          title: '1887–1906 Milwaukee Ave. Household & 1900 Census (6 Born, 4 Living)',
          text: 'The 1887 (p. 213), 1892 (p. 196), 1900 (p. 254, Newberry), 1902 (p. 270), and 1906 (p. 302) Lakeside Chicago Directories continuously list "Mary, wid. Peter" at 733 Milwaukee Ave. — with clerk George M. Bies (174 State in 1887/1892; 36 Frances Pl. in 1900; 1003 N. California Ave. in 1906, no kinship stated on line) and music teacher Miss Dorothea Bies (1900–06). The 1900 census enumerates Mary there as a widowed German-born house owner (immig. 1854) with 6 children born and 4 living alongside daughter Dorothy (b. Aug. 1881, assistant cashier). Both parent links to Ida remain provisional.',
          confidence: 'verified'
        },
        {
          title: 'Maiden Name "Sturzel", Husband Peter & Exact Death Date Verified (Mar. 28, 1929 Tribune)',
          text: 'The March 28, 1929 Chicago Tribune death notice ("Mary Bies, nee Sturzel, age 82 years, beloved wife of the late Peter, March 26, at her residence, 2916 Burling-st.") resolves her exact death date, confirms her maiden surname Sturzel, and names all four surviving children: George M., Ida Weber, Amelia Olson, and Dorothea Juhnke (interment St. Boniface Cemetery).',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Both parent links to Ida (ida-bies) remain provisional (candidate-parent). 1920 census district correction & 1923 Burling Street bridge: on Jan. 23, 1920 (NARA T625 r334 n757, Chicago Ward 23, 2916 Burling, line 46 — same return as attached joseph-weber-1920-census.jpg), the corrected Enumeration District is ED 2292 (overwritten from 2299, verified via Sheets 1A n753 & 4A n759 vs. distinct ED 2299 Sheet 3A n537); 1920 IL Soundex continuation card (M1559 r472 [IA mislabeled 473] W160 n4538 under "Webber, Joseph B.") reads "Bies, Mary, M, 73, Germany, Na" where a dark mark obscures Mary’s birthplace on IA scan n757 (neither resolves whose mother, maiden name, or naturalization proof). The 1923 Chicago Directory (p. 935, Newberry) lists "Bies Mary (wid Peter) r2916 Burling" — naming late spouse Peter at the same 2916 Burling address as the 1920 Weber household, 1923 plumber Jos. G. Weber (p. 2721), and her Mar. 28, 1929 death notice (no maiden name, death date, or kinship to Ida on line; on the 1910 Weber sheet, line 100 carries a separate family number and indistinct name and cannot be identified as Mary; negative Bies check in 1910 directory). Sturzel research lead & Ogden Place -> Ritchie Place street history (no kinship or house-number continuity proved; Mary is unnamed; negative Sturzel checks in 1866 & 1870): Edwards 1869–70 (pp. 315, 850) locates barber John Fritz between Astor & Stone / Banks & Grand Haven (12 Rush) and lists Burley & Tyrrell porter "John Stetzel" (no home address — same employer as Sturzel in 1871, but no basis for calling him Marie’s father); in Edwards’ 1871 Directory, Burley & Tyrrell porter John Sturzel (p. 866, below Gottlieb Sturzel at 40 Orchard) shares "5 Ogden pl." with expressman Peter Bies (p. 122; 1870 p. 87 places Peter on the west side of Ogden Place between Grand Haven & Banks, which the 1870 Street Guide pp. 945/947/949 locates in the North Division east of N. State — distinct from West Division Ogden Ave.; Edwards 1871 pp. 36/337/579 define Ward 17 from Division to North Ave. and place Fritz at 6 Ogden Pl. & expressman John McDonald at 45 Grand Haven, matching 1870 Ward 17 census pp. 4–5). Chicago Common/City Council proceedings establish the street segment (Astor to Stone, Banks to Grand Haven/Goethe): May 3 & Aug. 19, 1869 (pp. 468, 675) named H. O. Stone’s subdivision street "Ogden Place"; Aug. 3 & 7, 1871 (pp. 242, 247) renamed Grand Haven -> Goethe and confirmed a sidewalk assessment on "Ogden Court"; and Oct. 11, 1875 (p. 411) designated Banks-to-Goethe "Ritchie Place" (Jan. 17, 1876 p. 514 request to rename it Ogden Ave. was referred to committee — not enacted). Compare Hall 1855–56 Chicago Directory p. 139 (PDF 179, top right: earlier collateral candidate "Sturzel John J. lab, h Wolcot nr Bishop" — keep separate from bottom-left "Stueze John J. lab, h Bishop"; initials match 1880 5 Ritchie Pl. listing, no wife/children named), John J. Sturzel, packer at Burley & Tyrrell, 219 Elm (1867 p. 749), laborer John Sturzel at 5 Ogden av. (1875 p. 957 — retain av. vs. pl. discrepancy; separate John Sturzl at 221 Hurlbut), porter John J. Sturzel at 5 Ritchie pl. (1880 p. 1076; directly corroborated by the June 18, 1880 Ward 16 ED 170 census, T9 r198 p. 62 / PDF 13, lines 29–32, dw. 427 fam. 558 at 5 Ritchie Place: laborer John Sturzel 59 [Württemberg], wife Barbara 58 [Württemberg — shifting from Prussia in 1870], and IL-born daughters Anna 21 [dressmaker] & Lena 13 [at school; separate fam. 559 Barbara Meyer below], strongly matching 1870 Dwelling 25 Family 46 Johann/Barbara/Anna/Magdalena above Peter & Marie Bies without proving Mary Bies was their daughter; 1880 Street Guide p. 102 defines Ritchie Place north from 231 Goethe to Banks with even numbers on the west side — internally conflicting with p. 91 Goethe listing Astor 220, Ritchie Place 241, Stone 254, lake 264, while p. 82 Astor [Goethe 45, Banks 73] & Banks [Astor 28, Ritchie Place 52, Stone 76] bound the block; do NOT equate odd/east-side 5 Ritchie with the 1870 west side of Ogden Place without house-numbering proof), and John J. Sturzel at 16 Goethe (1885 p. 1331, no occupation on line; Gottlieb at 40 Orchard). The 1880 Lakeside Street Guide (p. 98) places 733 Milwaukee on the odd side between Emma/Noble (715) and Tell Place (751), though an 1880 census screen of ED 146 p. 11 (NARA T9 r196 PDF p. 242, frames 243–245, and end of ED 146 frames 275–278) and IL Soundex B200 (frames 831–877) located no secure Bies entry (overwriting obscures house numbers; proves no absence). Alternate public microfilm of the Mar. 28, 1929 Chicago Daily Tribune p. 36 death notice (Archive.org, same issue as Newspapers.com 355050852 — one witness) names George M., Ida Weber (husband unnamed), Amelia Olson & Dorothea [indistinct on film, compare Juhnke]. NARA Germans to America Sturzel/Sterzel passenger candidates (1853, 1857, 1863) all conflict on age or arrival year; no passenger match assigned.',
      documents: [
        doc('maryBiesLakeside1887'),
        doc('maryBiesCensus1900'),
        doc('maryBiesLakeside1906'),
        doc('josephWeberCensus1920'),
        doc('maryBiesDirectory1923'),
        doc('marySturzelBiesObit1929')
      ],
      sources: [
        { label: 'Collateral Sturzel Lead: Hall Chicago Directory (1855–56, p. 139 — John J. Sturzel, lab., Wolcot nr Bishop; Keep Separate from Stueze, Archive.org)', url: 'https://archive.org/download/chicagocitydire01unkngoog/chicagocitydire01unkngoog.pdf#page=179' },
        { label: 'Sturzel Comparison Lead: Edwards’ Chicago Directory (1867, p. 749 — John J. Sturzel, 219 Elm, Archive.org)', url: 'https://archive.org/download/edwardsannualdir00unse_0/page/n712.jpg' },
        { label: 'Street-Naming Lead: Chicago Common Council Proceedings (May 3 & Aug. 19, 1869, pp. 468 & 675 — Naming Ogden Place, Archive.org)', url: 'https://archive.org/download/proceedingsofcom04chic/page/n763.jpg' },
        { label: 'Locality & Employer Lead: Edwards’ Chicago Directory (1869–70, pp. 315 & 850 — Barber John Fritz & Burley & Tyrrell Porter John Stetzel, Archive.org)', url: 'https://archive.org/download/edwardsannualdir12186970chic/page/n322.jpg' },
        { label: '1870 U.S. Federal Census — Chicago Ward 17 (June 1, 1870, M593 r209, stamped 180, p. 5 line 40 & p. 6 lines 1–2: Peter, Marie [Württemberg] & Georg Bies, Archive.org)', url: 'https://archive.org/download/populationschedu0209unit/populationschedu0209unit.pdf#page=361' },
        { label: 'Street Locator: Chicago Street & Avenue Guide (1870, pp. 945, 947, 949 — Banks & Grand Haven in North Division vs. West Division Ogden Ave., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDTER9' },
        { label: 'Ward & Neighbor Lead: Edwards’ Chicago Directory (1871, pp. 36, 337 & 579 — Ward 17 Boundaries, Barber John Fritz & Expressman John McDonald, Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n27.jpg' },
        { label: 'Same-Address Lead: Edwards’ Chicago Directory (1871, p. 866 — John Sturzel, 5 Ogden pl., Archive.org)', url: 'https://archive.org/download/edwardsannualdir141871chic/page/n861.jpg' },
        { label: 'Street-Naming Lead: Chicago Common Council Proceedings (Aug. 3 & 7, 1871, pp. 242 & 247 — Grand Haven -> Goethe & Ogden Court Sidewalk, Archive.org)', url: 'https://archive.org/download/proceedingsofcom06chic/page/n291.jpg' },
        { label: 'Sturzel Comparison Lead: Lakeside Directory (1875, p. 957 — John Sturzel, 5 Ogden av., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDU6JB' },
        { label: 'Street-Naming Lead: Chicago City Council Proceedings (Oct. 11, 1875 & Jan. 17, 1876, pp. 411 & 514 — Ritchie Place Designation, Archive.org)', url: 'https://archive.org/download/proceedingsofcom10chic/page/n464.jpg' },
        { label: 'Sturzel Comparison Lead: Lakeside Directory (1880, p. 1076 — John J. Sturzel, 5 Ritchie pl., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD2K8P' },
        { label: 'Sturzel Household Lead: 1880 U.S. Census Chicago ED 170 p. 62 — John (59) & Barbara (58) Sturzel with Anna (21) & Lena (13) at 5 Ritchie Place (T9 r198 PDF 13, Archive.org)', url: 'https://archive.org/download/10thcensus0198unit/10thcensus0198unit.pdf#page=13' },
        { label: 'Lakeside Chicago Street Guide (1880, pp. 82, 91, 98 & 102 — Astor/Banks Block, Goethe [Ritchie 241 vs. p. 102 231 Conflict], 733 Milwaukee & Ritchie Place, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIWV_5' },
        { label: 'Address Screen (Negative): 1880 U.S. Census Chicago ED 146 p. 11 — Odd Side Near 733 Milwaukee Ave. (NARA T9 Roll 196 PDF p. 242, Archive.org)', url: 'https://archive.org/download/10thcensus0196unit/10thcensus0196unit.pdf#page=242' },
        { label: 'Sturzel Comparison Lead: Chicago Directory (1885, p. 1331 — John J. Sturzel, 16 Goethe; Gottlieb, 40 Orchard, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD2QD2' },
        { label: 'Lakeside Annual Directory of Chicago (1887, p. 213 — Mary, wid. Peter & George M., 733 Milwaukee Ave., Google Books)', url: 'https://books.google.com/books?id=VB9WoDuBaKAC&pg=PA213&vq=Bies' },
        { label: 'Lakeside Annual Directory of Chicago (1900, p. 254 — Mary, wid. Peter & Dorothea, 733 Milwaukee Ave., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIKA3O' },
        { label: '1900 U.S. Federal Census — Widowed Mary & Dorothy Bies, 733 Milwaukee Ave. (Archive.org)', url: 'https://archive.org/download/12thcensusofpopu266unit/page/n779.jpg' },
        { label: 'Lakeside Annual Directory of Chicago (1892, p. 196 — Newberry) & 1902 Directory (p. 270, Archive.org)', url: 'https://archive.org/download/LakesideCityDirectoryOfChicago1902/Lakeside%20City%20Directory%20of%20Chicago%2C%201902.pdf#page=274' },
        { label: 'Lakeside Annual Directory of Chicago (1906, p. 302 — Mary, wid. Peter & Dorothea, 733 Milwaukee Ave., Google Books)', url: 'https://books.google.com/books?id=LvWS04kgczcC&pg=PA302&vq=Bies' },
        { label: 'Census Index: 1920 Illinois Soundex — W160 "Webber, Joseph B." Continuation Card 2 Naming Mary Bies, 73, M, Germany, Na (M1559 Roll 472 n4538, Archive.org)', url: 'https://archive.org/download/soundex1920il472/page/n4538.jpg' },
        { label: '1920 U.S. Federal Census — Chicago Ward 23, ED 2292 Sheet 3A, 2916 Burling Line 46, Mary Bies "Mother" (NARA T625 Roll 334 n757, Archive.org)', url: 'https://archive.org/download/14thcensusofpopu334unit/page/n757.jpg' },
        { label: 'District-Verification Lead: 1920 U.S. Census Chicago Ward 23 Headings — ED 2292 Sheets 1A/3A/4A (n753/n757/n759) vs. Distinct ED 2299 Sheet 3A (n537, NARA T625 Roll 334, Archive.org)', url: 'https://archive.org/details/14thcensusofpopu334unit/page/n753/mode/1up' },
        { label: 'Chicago City Directory (1923, p. 935 — Mary Bies, wid. Peter, r2916 Burling, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MI38L4' },
        { label: 'Chicago Tribune — Mary (Sturzel) Bies Death Notice (Mar. 28, 1929, p. 36)', url: 'https://www.newspapers.com/image/355050852/' },
        { label: 'Chicago Daily Tribune — Mary Bies Death Notice Full Public Page (Mar. 28, 1929, p. 36, Alternate Microfilm of Same Notice, Archive.org)', url: 'https://archive.org/download/per_chicago-daily-tribune_1929-03-28_88_75/per_chicago-daily-tribune_1929-03-28_88_75.pdf#page=36' },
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
      nextLookups: [
        "Consult Archives of Ontario self-service microfilm reel MS 3685 for exact superannuation file RG 2-114-1-989 ('Moag, Stewart', 1882, AIMS record 949284 — originals closed for conservation per parent 10786; pair with RG 2-110 payments) to check for his autograph, residence, and teaching service account (resolving the 22/24/25-year press figures), and check Smith’s Falls School Board minutes for the Nov. 1882 (Wm. Black of Lyn) vs. Jan. 1883 (Mr. Edgar of Stouffville) successor discrepancy.",
        "Search County Lanark Teachers’ Association minutes and local reprints for Stewart Moag’s unprinted essays 'The Importance of Education' (Jan. 1873) and 'Elementary Instruction' (Dec. 1878), check mathematical editor A./P. Doyle’s Ottawa correspondence for the 1874 pole-question answers, inspect the published 1883 Smith’s Falls Mechanics’ Institute annual report and original roll (separating Stewart Sr. from younger namesake son Stuart), check the Dec. 1884 municipal bylaw/poll book for Dufferin Ward returning officer ('Stewart Moog/Moag'), and check the Royal Victoria Club roster for the unattributed Sept. 24, 1870 S. Moag scorecard.",
        "Search pre-June 1859 minute books and pasted notices of St. Francis Lodge No. 24 (and predecessor Antient Grand Lodge 17 P.R., represented July 14, 1858 at Toronto by W.M. James Shaw) for Stewart Moag’s affiliation summons (under the July 1859 Grand Lodge of Canada Constitution p. 63, summonses stated occupation, abode, and prior/initiating lodge name & number; compare the blank 1895 joining form on CIHM 03253 p. 16 without back-projecting 1895 forms onto the 1850s; check departure certificate pp. 61–62, the sealed signed By-Laws book per Rule XXXVI p. 10 & Constitution p. 47, annual minute-book property inventory per Rule XXXIV p. 9, Grand Lodge certificate margin signature pp. 69–70, D.D.G.M. W. B. Simpson’s Nov. 17 & Dec. 17, 1858 correspondence/reply, another exemplar of 1862 Proceedings Appendix VIII–IX missing from both Archive.org copies, Dec. 27, 1873 installation minute, and Ottawa D.D.G.M. William Mostyn’s 1874 ballot-inquiry papers/minutes).",
        "Search Lanark County 1880–81 surrogate estate files (via Surrogate Court Index Vol. 16, 1859–1900) for Joseph Murdoch / Murdock of Perth (d. Oct. 30, 1880; reported ~$27,000 bequests to Ireland) and any receipt/deed from brother William Murdock of Forkhill, Co. Armagh (reported staying with 'a relative, Mr. S. Moag' on May 6, 1881 — do not infer birthplace or kinship without proof), plus Forkhill parish marriages/baptisms for the Carrickasticken Thomas Smith / Shanroe John Murdock / Kildare St. Newry James Smith cluster; inspect St. John’s Anglican burial register (Diocese of Ottawa Archives) around Apr. 9, 1882 for son Stewart Moag Jr. (d. Apr. 8, 1882 at father’s William St. home) and the English Church Cemetery plot for wife Margaret (1871–81), plus Smith’s Falls Mechanics’ Institute 1885–87 original reports/ledgers and the May 1888 Rideau Record meeting report, council incoming papers (July 1886, Apr. 1887), Aug. 1886 school board minutes, Jan. 1886/1887/1888 signed election returns (Elgin/Rideau wards), and the Feb.–Apr. 1887 municipal auditors’ report bearing both W. T. Briggs’s and Stewart Moag’s names."
      ],
      name: 'Stewart "Stuart" Moag',
      nicknames: ['Stuart Moag', 'Stewart Moag'],
      dates: 'c. 1823 – Apr. 1, 1897',
      birthYear: 1823,
      deathYear: 1897,
      birthPlace: 'Ireland',
      deathPlace: 'Smiths Falls, Lanark County, Ontario, Canada',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Irish-born Montague/Smiths Falls schoolmaster, school board sec.-treas. & 38-year secretary of St. Francis Lodge No. 24',
      summary:
        'Father of Andrew Moag (named on Andrew’s Aug. 22, 1871 Hamilton marriage register, 1916 Detroit death certificate, and Stewart’s Apr. 9, 1897 Almonte Gazette obituary naming surviving sons "Andrew, of Detroit, and James and John, of Smith’s Falls"). Enumerated continuously across the 1861 Montague, 1871 Montague, and 1881 Smiths Falls (widowed) censuses as an Irish-born Anglican schoolteacher, he retired in Dec. 1882 (receiving gold cuff buttons from his pupils just days before his only daughter Mrs. Wm. Gilroy died Dec. 26, 1882), then served as school board secretary-treasurer alongside four decades (1860–1897) as Secretary of St. Francis Lodge No. 24 before dying April 1, 1897 at age 74. Identity with the May 10, 1852 Newry, Co. Down Freemason remains a separate unconfirmed lead.',
      tidbits: [
        {
          title: '1873–1882 Lanark Teachers’ Association Essays, Ontario Math Solution Credit & Retirement Press Coverage',
          text: 'A sweep of 1872–1884 Almonte Gazette columns and provincial journals traces Stewart Moag’s active voice in Lanark County education: reading "an admirable and exhaustive essay on ‘The Importance of Education’" and replying to Rev. F. F. McNab (Jan. 31, 1873), delivering remarks on Object Lessons and reading "The Natural Bridge" at Carleton Place (Apr. 11 & 25, 1873; performance only, not authorship), serving as librarian for the Teachers’ Association Smith’s Falls distribution centre (July 31, 1874 — distinct from the later Mechanics’ Institute librarianship), earning editorial credit as "S. Moag, Smith’s Falls" among correspondents submitting "Correct and elegant solutions" to the 60-foot broken-pole mensuration problem in the Journal of Education, Ontario (Dec. 1874, p. 185; initials alone cannot distinguish father from younger namesake son), delivering a paper on "Elementary Instruction" commended as "what might be expected from an old teacher like Mr. Moag" (Dec. 20, 1878), serving on the County of Lanark Committee of Management (Canada School Journal 1880, p. 147) and as 3rd Vice-President of the Eastern Ontario Educational Society (Aug. 6, 1880), and retiring on pension in Nov. 1882 after "twenty-four years as a director of youthful thought in our public school" (Nov. 17, 1882 — same issue leaf 03 says "a quarter of a century" and Jan. 5, 1883 says "twenty-two years").',
          confidence: 'verified'
        },
        {
          title: '1883 Almonte Gazette: Pupils’ Gold Cuff Buttons, Daughter Mary’s Death & Lodge Condolence',
          text: 'Two newly located Almonte Gazette Smith’s Falls columns capture Stewart Moag’s poignant December 1882 turning point: on Jan. 5, 1883 (p. 3), pupils at the close of the school year surprised retiring veteran teacher Mr. S. Moag with gold cuff buttons and a printed farewell address over the name Alice Gould after twenty-two years in his post (his spoken thanks are summarized, not quoted verbatim), immediately followed by the obituary of his daughter Mrs. Wm. Gilroy (Mary Moag), who died suddenly Tuesday morning, Dec. 26, 1882. Three weeks later, the Jan. 26, 1883 Gazette (p. 3) reported St. Francis Lodge No. 24’s Jan. 19 address of condolence to Secretary Moag on the loss of "his only daughter, Mrs. Wm. Gilroy" (warmly thanked in a private reply not printed).',
          confidence: 'verified'
        },
        {
          title: '1885–1887 Post-Retirement Public Service: Mechanics’ Institute Librarian, School Board Treasurer, Town Auditor & Returning Officer',
          text: 'Following the April 8, 1882 death of namesake son Stewart Moag Jr. (machinist, aged 29 / in his 29th year, dying at his father’s William Street residence with funeral to St. John’s Church & the English Church Cemetery — removing father-vs.-son ambiguity for all subsequent Smiths Falls entries), 1885–87 Almonte Gazette columns capture Stewart Sr.’s active civic second chapter: submitting detailed annual Mechanics’ Institute circulation reports (May 15, 1885: 4,084 issues, 118 worn — noting fiction books "shamefully abused" — and 2,731 volumes incl. 151 reference; May 7, 1886: unanimous vote of thanks for a "very complete and satisfactory" report showing 5,094 issues [+25%], Science up 71% to 723, 2,812 volumes, 201 members, $207 subscriptions, and 34 periodicals each evening; May 6, 1887: reading his report on book use and care under Pres. F. T. Frost), serving as School Board Secretary before his unanimous Aug. 1886 appointment as Treasurer after Wm. Graham’s death (pressing council in July–Aug. 1886 to clean, whitewash, and paint Elgin Schoolhouse after doctors and guards occupied it without board authority during the smallpox epidemic, and requesting extra playground space north of town hall in Apr. 1887), accepting direct appointment by the Mayor as replacement Town Auditor alongside Council appointee W. T. Briggs after the prior appointees declined amid a $1,872.45 treasurer’s deficit and $36,800 debenture debt (Feb. 11, 1887 leaf 08, directly illuminating the Apr. 8 joint $20 audit item), and serving as municipal election returning officer for Elgin Ward (Dec. 1885), Rideau Ward (Dec. 1886), and Elgin Ward again (Dec. 23, 1887 Holiday Edition leaf 04, under Mayor D. A. Ferguson & Reeve Ogle Carss). All articles are unsigned press extracts/summaries (no original manuscript or autograph recovered).',
          confidence: 'verified'
        },
        {
          title: 'Apr. 9, 1897 Almonte Gazette Obituary Bridges Smith’s Falls Directly to Andrew Moag of Detroit',
          text: 'Following a brief illness notice on Apr. 2, 1897 (p. 1, "Mr. S. Moag, Smith Falls, is very ill" — printed a day after his Apr. 1 death, #013957), The Almonte Gazette of Apr. 9, 1897 (p. 3, "District News Nuggets"; image clearly reads Stewart Moag despite OCR "Hoag") eulogized Stewart Moag, aged 74: arrival at Smith’s Falls from Ireland in 1858 (compare 1861 Montague census listing Upper Canada-born sons Stuart Jr. 8 & John 6, narrowing Ontario arrival to c. 1851–53), teaching from 1859 until superannuation in 1882 (Archives of Ontario AIMS record 949284 directly locates file RG 2-114-1-989 on microfilm reel MS 3685), subsequent service as school board secretary-treasurer, Sunday afternoon funeral attended in a body by Masonic brethren and the Board of Education, and surviving sons "Andrew, of Detroit, and James and John, of Smith’s Falls."',
          confidence: 'verified'
        },
        {
          title: '1860–1897 St. Francis Lodge No. 24 Secretary: Complete Almanac & Grand Lodge Sequence, 1874 Installation & 1895 By-Laws Attestation',
          text: 'The Jan. 9, 1874 Almonte Gazette (leaf 02 col. 4) explicitly names "Stewart Moag" installed Dec. 27, 1873 as Secretary of St. Francis Lodge No. 24, Smith’s Falls (under Master D. A. Ferguson & Chaplain Rev. G. W. White; Friday on or before full moon). Grand Lodge of Canada annual proceedings (1860–61, 1863–64, 1874 p. 688, 1875–80, 1884–96, incl. variant "Stewart Moug" in 1892 p. 194) and the now-complete Canadian Almanac sequence running continuously from 1860 through 1897 (1860–68, 1869–71 hiatus omissions, 1872–73 revival, 1874–84, 1885 p. 128 Ferguson / S. Moag, 1886 p. 131 Percival, 1887–93 [Percival/Carss/Houston; 1888–92 print faint S. M[oa]g], and 1894–97) document his four-decade tenure without supplying any prior lodge. In 1893 (p. 227) the visitor praised the Secretary’s and Treasurer’s books as "models of neatness and correctly kept" (35th year); the complete 22-page 1895 by-laws booklet (The News Print, CIHM 03253 — count once across p. 4 Rule XII and p. 11) prints his type attestation "S. MOAG, Secretary." beside "S. HISLOP, W. M." on Nov. 9, 1894 adoption (approved Feb. 21, 1895 by Grand Master Wm. R. White; Rules XXXIV/XXXVI & blank p. 16 joining form flag sealed signed by-laws book, minute-book inventory, and prior-lodge form targets without proving autograph, sole authorship, or Newry link); four companion 1858–74 Grand Lodge procedural leads map predecessor Antient Grand Lodge representation (July 14, 1858, W.M. James Shaw), W. B. Simpson’s Nov.–Dec. 1858 correspondence, the 1862 p. 322 $30.08 aggregate & missing Appendix VIII–IX, and William Mostyn’s 1874 ballot inquiry (none naming Moag); and 1894–96 reports name J. A. Houston assisting/assistant Secretary through his 37th year before the 1897 memorial (p. 231) honors 38 years of service (cautioning against assuming charter membership or uninterrupted service across the 1868–71 hiatus).',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      chartNotes:
        'Fully verified in Ontario across 1861, 1871, 1881 censuses, 1871 son Andrew’s marriage, Jan. 9, 1874 (St. Francis No. 24 Dec. 27, 1873 installation), Nov. 17, 1882, Jan. 5 & Jan. 26, 1883, and Apr. 2 & Apr. 9, 1897 Almonte Gazette reports (retirement notices, gold cuff buttons, daughter Mary Gilroy’s Dec. 26, 1882 death, lodge condolence, and obituary naming sons Andrew of Detroit, James & John of Smith’s Falls — test reported 1858 arrival and lodge charter/37-year claims against 1861 census and Grand Lodge records), 1897 Smiths Falls death registration (#013957), 1895 St. Francis No. 24 by-laws (CIHM 03253, Rule VI/XII), Grand Lodge of Canada proceedings across 1860–97 (1892 p. 194 "Stewart Moug"; 1894–96 assistant J. A. Houston), and the complete Canadian Almanac run from 1860 through 1897: 1860–68, 1869–71 hiatus omissions, 1872–73 revival, 1874–84 continuous, 1885 (p. 128, Ferguson / S. Moag), 1886 (p. 131, Percival), 1887–93 (1887 p. 108 Percival / S. Moag; 1888 p. 115 Carss, 1889 p. 84 Percival, 1890 p. 134, 1891 p. 135 & 1892 p. 155 Houston printing faint S. M[oa]g; 1893 p. 157 Percival / S. Moag), and 1894–97 (annual directory carryover caveat; ZERO prior-lodge evidence across the entire run). Expanded 1872–1884 teaching, journal & library press record (Almonte Gazette, Journal of Education & Canada School Journal — NO original manuscripts, autographs, or isolated full texts survive here): (1) Lanark Teachers’ Assoc. & educational leadership: July 26, 1872 (leaf 02, surname-only lead: Moag on Perth standing committee with McCreary & Watts); Jan. 31, 1873 (leaf 02: Mr. Moag of Smith’s Falls read "The Importance of Education" and replied to Rev. F. F. McNab — preserves Saturday vs. apparent Jan. 19 calendar discrepancy; no essay text); Apr. 11 & Apr. 25, 1873 (leaf 02: remarks on Object Lessons; Stewart Moag read "The Natural Bridge" at Carleton Place Apr. 14 — performance only, NOT authorship, and program differs between advance notice and report); July 31, 1874 (leaf 02: Stewart Moag named librarian for Teachers’ Assoc. Smith’s Falls distribution centre & arrangements committee — distinct from Mechanics’ Institute); Nov. 27, 1874 (leaf 02 col. 4, Dec. 23 Perth exam committee; essay below is John McCarter’s), Jan. 1, 1875 (leaf 03, awkward "23rd inst."), & Journal of Education XXVIII Jan. 1875 p. 7 (reprint crediting the Courier: "23rd ult." confirms Dec. 23, 1874; 103 competitors from 24 schools; Mr. Moag of Smith’s Falls among Perth examiners — not independent eyewitness testimony); Feb. 23, 1877 (leaf 03: grammar discussion after McCarter’s paper on Interrogation); Apr. 5, 1878 (leaf 02: seconded thanks after G. W. Ross lecture); Dec. 13 & Dec. 20, 1878 (leaf 03: advance schedule "Elementary Education" 10–11 Sat. between Slack & McCarter matches Dec. 20 report of "Elementary Instruction" commended with reservations — one paper, no full text); May 28, 1880 (leaf 03: S. Moag of Smith’s Falls Public School on executive) vs. Canada School Journal V (1880, p. 147: Mr. Moag on 5-member Committee of Management, McCarter/Michel auditors — no evidence Moag wrote the report); Aug. 6, 1880 (leaf 03, creased column: S. Moag, 3rd VP, Eastern Ontario Educational Society at Perth); July 1, 1881 (leaf 02: advance notice of Mr. Moag’s public school exam). (2) Ontario Math Problem Credit: Journal of Education XXVII (Sept. 1874 p. 139 & Dec. 1874 p. 185) credits "S. Moag, Smith’s Falls" among correspondents submitting "Correct and elegant solutions" to Clericus’s 60-ft broken-pole problem (26 ft 8 in. from stump; Sept. names A. Doyle, Dec. prints P. Doyle, Ottawa; printed calculation is unattributed, letter above is by another author, and initials alone cannot distinguish Stewart Sr. from younger namesake son Stuart). (3) Retirement & Successor Discrepancies: Nov. 17, 1882 leaf 02 ("School Changes": 24 years, retires on pension, Wm. Black of Lyn engaged) vs. leaf 03 ("Local Chips": "a quarter of a century without an interruption") vs. Jan. 5, 1883 ("twenty-two years") — do NOT derive exact start year from conflicting press totals; Feb. 2, 1883 leaf 03 reports Mr. Edgar of Stouffville arriving Jan. 24 for Moag’s vacant post (check board minutes vs. Black). (4) Mechanics’ Institute, School Board, Municipal & Family/Armagh Leads (1880–87 Almonte Gazette — all unsigned press extracts/summaries; no original manuscripts or signatures recovered): June 24, 1881 (leaf 02: initial-only "S. Moag"), May 12, 1882 (leaf 03: full name "Librarian—Stewart Moag", nearly 5,000 vols. circulated — now clearly Stewart Sr., because namesake machinist son Stewart Moag Jr. died Apr. 8, 1882 at 3 a.m. at his father’s William St. residence per Apr. 14 leaf 03 [in his 29th year, inflammation of lungs, funeral to St. John’s & English Church Cemetery] and Apr. 21 leaf 03 [aged 29, congestion of lungs; keep the unrelated Apr. 6 St. Francis Lodge condolence to a widow in col. 5 of Apr. 21 strictly separate!]), May 4, 1883 (leaf 03: S. Moag thanked), May 15, 1885 (leaf 08: M. I. table prints 4,084 issues / 118 worn / 2,580 + 151 ref. = 2,731 vols., though the 8 visible rows sum to 3,834 / 106 / 2,343 — consistent with an omitted History row rather than correcting the print — and prose notes 1,264 fewer issues incl. 622 Fiction & 568 Misc. without separating librarian prose from editorial comment), May 7, 1886 (leaf 08: explicitly selected figures & unanimous vote of thanks — 8 categories incl. History sum exactly to 5,094 issues [Science 723, +71%] & 2,813 vs. printed 2,812 In Library [omitting Religious], 201 members, $207 subscriptions, 34 periodicals; prose claiming declining fiction conflicts with raw 1,718 -> 1,813 unless proportional), and May 6, 1887 (leaf 08: Mr. Moag reads report on book use/care under F. T. Frost; distinguish treasurer’s surplus). School Board & Municipal: Dec. 5, 1884 leaf 03 (uncertain spelling "Stewart Moog/Moag", Dufferin Ward), Dec. 25, 1885 leaf 05 (Stewart Moag, Elgin Ward returning officer — no residence/service proof), July 9, 1886 leaf 05 (Stewart Moag notice to clean Elgin School House; intervening committee report belongs to Shields/Wood/Carss), Aug. 13, 1886 leaf 04 (Secretary Stewart Moag unanimously appointed Treasurer after Wm. Graham’s death; Elgin Schoolhouse whitewashing after unauthorized smallpox-epidemic occupation by doctor & guards), Dec. 24, 1886 leaf 08 (S. Moag, Rideau Ward returning officer), Feb. 11, 1887 leaf 08 (full name "Stewart Moag" appointed replacement town auditor by the Mayor alongside Council appointee W. T. Briggs after prior appointees declined amid a $1,872.45 treasurer’s deficit, $67.10 unpaid accounts & $36,800 debenture debt; no signature), Apr. 8, 1887 leaf 08 (joint $20 audit item for W. T. Briggs & S. Moag — no individual fee/signature), Apr. 22, 1887 leaf 08 (School Board sec. S. Moag requesting playground space north of town hall; no outcome), and Dec. 23, 1887 Holiday Edition leaf 04 (Council bylaw under Mayor D. A. Ferguson & Reeve Ogle Carss again appointing Stewart Moag returning officer for Elgin Ward alongside R. W. Bartlett [Dufferin] & W. M. Keith [Rideau]; proves neither a contested poll nor Elgin residence; note May 11, 1888 leaf 05 Mechanics’ Institute report omits Moag/librarian without dating end of tenure). Forkhill, Co. Armagh visitor & collateral PRONI leads (strictly unverified kinship): Nov. 12, 1880 leaves 02 & 03 report the Oct. 30 death of Joseph Murdoch of Perth (age 67) leaving ~$27,000 (~$200 excepted) to friends in Ireland, and May 6, 1881 leaf 03 ("In Search of a Fortune", repeated on leaf 02) reports "Mr. Wm. Murdock, of Forkhill, County Armagh, Ireland" coming for his late brother Joseph’s fortune and "stopping here with a relative, Mr. S. Moag" — a striking geographic lead (Forkhill borders Newry & echoes son Stewart’s 1926 death cert naming Co. Armagh for Andrew), but "a relative" leaves kinship (Moag vs. Smith) and which S. Moag hosted him unresolved, and Forkhill is William’s reported residence only. Collateral Armagh valuation & probate checks (zero proven link to Joseph of Perth, S. Moag, Margaret Smith, or Newry Lodge #77): 1864 Griffith’s Valuation for Forkill, Tievecrom p. 101 map ref. 22 lists William Murdock occupying land only (3a 3r 20p, £3 5s, lessor Henry Alexander, no house), and PRONI revision book VAL/12/B/15/13A ms. p. 106 (pencilled 230–231) strikes through Wm Murdock and substitutes James Hanratty with "74" at right (predating 1881; gives no residence or cause); PRONI Armagh Will Register A-0003 pp. 627–629 (calendar 161678, will of John Murdock of Shanroe, Forkhill, dated Nov. 14, 1867, proved July 1, 1868; register copy) names Forde cousins in Liverpool and America (Clause 7 cousin Margaret Forde in America — do NOT conflate with Margaret Smith Moag!), bequeaths £20 each in Clause 9 to Jane and Ellen Smith, daughters of the late Thomas Smith of Carrickasticken, explicitly "brother of my late dearly beloved wife ... their Aunt, my dear wife" (nieces, not sisters), and names "my late wife’s nephew James Smith now of Kildare Street Newry" executor — a collateral Forkhill/Newry Smith–Murdock cluster to test without assuming identity with Newry Lodge #77 John Murdock or our Smith/Moag families. Supporting Ontario Education Reports (1880–81 p. 341 & 1882 pp. 334–335) give institutional context only; Sept. 24, 1870 scorecard ("S. Moag") remains unattributed between father and son, and Nov. 2, 1883 Woods wedding attendant John Moag is unlinked. Direct archival file locator: Archives of Ontario AIMS record 949284 identifies Stewart Moag’s 1882 teacher superannuation application as file RG 2-114-1-989 on self-service microfilm reel MS 3685 (1 textual file, originals closed for conservation per parent 10786; 1884 Public Accounts p. 120 prints only the superannuation total with no teacher names; Lanark will index lists John M. only). Parish & collateral leads: Canadian Almanac Anglican clergy rosters place Rev. G. W. White, B.A. at Smith’s Falls in 1873 (p. 96) & 1875 (p. 99) before Rev. C. P. Emery in 1877 (p. 102); Lovell’s 1882 Business Directory (p. 886) lists "Gilroy Wm. & Co., Beckwith" with "John Moage". Procedural lead: Grand Lodge of Canada Book of Constitution (July 1859, CIHM 50895, pp. 47, 61–64, 69–70). Complete 1895 By-Laws & 1858–74 St. Francis Lodge archival-search leads: (a) full 22-page CIHM 03253 booklet (The News Print, 1895 — count ONCE with Rule XII p. 4) prints on p. 11 Nov. 9, 1894 adoption attested in type by "S. HISLOP, W. M." & "S. MOAG, Secretary.", submitted by D.D.G.M. J. A. Houston, and approved Feb. 21, 1895 by Grand Master Wm. R. White (no autograph, sole authorship, or Newry link), while Rules XXXIV/XXXVI (pp. 9–10) prescribe an annual minute-book inventory and a fair sealed By-Laws book signed by Master, Secretary & every Brother, and blank forms (pp. 16–18) distinguish Application for Joining (prior lodge name/number/locality, profession & signature) from Initiation and Withdrawal without proving 1850s practice; (b) 1858 Proceedings pp. 60–62 (Especial Communication of the Antient Grand Lodge of Canada, Toronto, July 14, 1858) list "St. Francis Lodge, Smith’s Falls — W. Br. James Shaw, W. M." (predecessor #17 P.R. prior to union; zero mention of Moag, no inference from absence; keep St. Francis #35 Melbourne separate); (c) 1859 Proceedings pp. 58–62 (Kingston, July 13, 1859; Central District D.D.G.M. W. B. Simpson pp. 60–61) report letters sent Nov. 17 and by express Dec. 17, 1858 to the Master of St. Francis over an unnamed Brockville initiand and a reply to the Dec. 17 letter (neither reply author nor initiand attributed to Moag; seek reply/minutes alongside the 1859 officer list naming Moag Secretary); (d) 1862 Proceedings (St. Catharines, July 9, 1862) p. 322 records lodge aggregate "24 St. Francis, Smith’s Falls .. $30.08" for the year ending Dec. 27, 1861 (no individual dues/office proof), and the Appendix jumps directly from VII to X (returns starting at No. 61 Acacia) in BOTH Archive.org copies, explaining the 1862 proceedings secretary gap and flagging Appendix VIII–IX in another exemplar; (e) 1874 Proceedings pp. 616–620 (Toronto, July 8–9, 1874; Ottawa D.D.G.M. William Mostyn pp. 618–619, Almonte July 4) report a St. Francis inquiry over a disputed ballot (charge against W.M. & acting Wardens, letter to Master, witness testimony, temporary suspension & Grand Master reinstatement — neither complaint nor letters attributed to Moag; p. 619’s Irish Grand Lodge warrant note concerns L’Orignal, NOT Smith’s Falls). Keep separate from the May 10, 1852 Newry Lodge #77 entry (stewart-moag-1823) until a lodge demit or Irish parish record proves one-man identity. Family-recollection lead: unsigned March 6, 1931 Pavilion, NY typed transcription attributed to James Moag likely conflates father Stewart (schoolmaster) and son James (cabinet maker).',
      documents: [
        doc('stuartMoagAlmanac1860'),
        doc('stuartMoagGrandLodge1860'),
        doc('stuartMoagCensus1861'),
        doc('stewartMoagLanark1871'),
        doc('andrewMoagMarriage1871'),
        doc('stuartMoagInstallation1874'),
        doc('stuartMoagGrandLodge1874'),
        doc('stuartMoagMath1874'),
        doc('stuartMoagAlmanac1876'),
        doc('stuartMoagAlmanac1879'),
        doc('stuartMoagSchoolJournal1880'),
        doc('stuartMoagCensus1881'),
        doc('stuartMoagRetirementNotice1882'),
        doc('stuartMoagRetirement1883'),
        doc('stuartMoagCondolence1883'),
        doc('stuartMoagAlmanac1885'),
        doc('stuartMoagAuditor1887'),
        doc('stuartMoagGrandLodge1893'),
        doc('stuartMoagByLawsRule12_1895'),
        doc('stuartMoagByLawsAttestation1895'),
        doc('stuartMoagGrandLodge1896'),
        doc('stuartMoagAlmanac1897'),
        doc('stuartMoagDeath1897'),
        doc('stuartMoagObit1897'),
        doc('stuartMoagGrandLodge1897'),
        doc('andrewMoagDeath1916')
      ],
      sources: [
        { label: 'Predecessor Lodge Lead: Grand Lodge of Canada Proceedings (July 14, 1858, pp. 60–62 — Antient Grand Lodge, St. Francis Smith’s Falls, W.M. James Shaw; No Moag Named, Archive.org)', url: 'https://archive.org/download/grandlodge1858onta/grandlodge1858onta.pdf#page=66' },
        { label: 'Correspondence Lead: Grand Lodge of Canada Proceedings (July 13, 1859, pp. 58–62 — D.D.G.M. W. B. Simpson’s Nov. 17 & Dec. 17, 1858 Letters to Master of St. Francis; No Moag Attribution, Archive.org)', url: 'https://archive.org/download/grandlodge1859onta/grandlodge1859onta.pdf#page=66' },
        { label: 'The Canadian Almanac for 1860 (p. 67 — St. Francis No. 24, Master A. Matheson, Sec. S. Moag, CIHM 32381, Archive.org)', url: 'https://archive.org/download/cihm_32381/cihm_32381.pdf#page=71' },
        { label: 'Grand Lodge of Canada Proceedings (June 24, 1860, p. ii — St. Francis No. 24, Sec. Stewart Moag, Archive.org)', url: 'https://archive.org/download/grandlodge1860onta/grandlodge1860onta.pdf#page=122' },
        { label: 'Pagination-Gap & Account Lead: Grand Lodge of Canada Proceedings (July 9, 1862, p. 322 & App. VII->X Gap — St. Francis $30.08 Aggregate & Missing App. VIII–IX in Both IA Copies, Archive.org)', url: 'https://archive.org/download/grandlodgeb1862onta/grandlodgeb1862onta.pdf#page=98' },
        { label: 'The Canadian Almanac (1861–68 St. Francis No. 24 Sequence — 1868 Blank Master / Stewart Moag p. 91, CIHM 28639, Archive.org)', url: 'https://archive.org/download/cihm_28639/cihm_28639.pdf#page=101' },
        { label: 'The Canadian Almanac (1869–71 Omissions of No. 24 During Warrant Hiatus — 1869 p. 100, CIHM 32266, Archive.org)', url: 'https://archive.org/download/cihm_32266/cihm_32266.pdf#page=104' },
        { label: 'The Canadian Almanac (1872–73 Post-Revival — 1872 p. 117, CIHM 32697, Archive.org)', url: 'https://archive.org/download/cihm_32697/cihm_32697.pdf#page=125' },
        { label: 'Surname-Only Lead: The Almonte Gazette — Teachers Organize at Perth, Standing Committee "Moag" (July 26, 1872, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1872/1872-07-26-02.pdf' },
        { label: 'The Almonte Gazette — Mr. Moag of Smith’s Falls Essay "The Importance of Education" & Reply to Rev. McNab (Jan. 31, 1873, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1873/1873-01-31-02.pdf' },
        { label: 'The Almonte Gazette — Advance Program: Stewart Moag Scheduled to Read "The Natural Bridge" at Carleton Place (Apr. 11, 1873, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1873/1873-04-11-02.pdf' },
        { label: 'The Almonte Gazette — Teachers’ Meeting Remarks on Object Lessons & Stewart Moag Reading "Natural Bridge" (Apr. 25, 1873, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1873/1873-04-25-02.pdf' },
        { label: 'Parish Locator: The Canadian Almanac for 1873 (p. 96 — Anglican Clergy G. W. White, Smith’s Falls, CIHM 36570)', url: 'https://archive.org/download/cihm_36570/cihm_36570.pdf#page=106' },
        { label: 'The Canadian Almanac for 1874 (p. 120 — St. Francis No. 24, D. A. Ferguson / Sec. Stewart Moag, CIHM 32698)', url: 'https://archive.org/download/cihm_32698/cihm_32698.pdf#page=126' },
        { label: 'The Almonte Gazette — Stewart Moag Installed Secretary of St. Francis No. 24 on Dec. 27, 1873 (Jan. 9, 1874, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1874/1874-01-09-02.pdf' },
        { label: 'Grand Lodge of Canada Proceedings (June 24, 1874, p. 688 — D. A. Ferguson / Sec. Stewart Moag, Archive.org)', url: 'https://archive.org/download/ProceedingsGrandLodgeOfA.F.A.M.OfCanada1874/Proceedings%20-%20Grand%20Lodge%20of%20A.F.%20%26%20A.M.%20of%20Canada%20-%201874.pdf#page=138' },
        { label: 'Inquiry Lead: Grand Lodge of Canada Proceedings (July 8–9, 1874, pp. 616–620 — Ottawa D.D.G.M. William Mostyn St. Francis Ballot Inquiry & W.M. Suspension; No Moag Attribution, Archive.org)', url: 'https://archive.org/download/proceedingsgrand1874free/proceedingsgrand1874free.pdf#page=70' },
        { label: 'The Almonte Gazette — Stewart Moag Named Smith’s Falls Teachers’ Library Distributor & Arrangements Committee (July 31, 1874, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1874/1874-07-31-02.pdf' },
        { label: 'Surname-Only Lead: The Almonte Gazette — Co. Lanark Teachers’ Assoc., Mr. Moag on Perth Exam Committee (Nov. 27, 1874, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1874/1874-11-27-02.pdf' },
        { label: 'Journal of Education, Ontario Vol. XXVII (Sept. 1874 p. 139 & Dec. 1874 p. 185 — "S. Moag, Smith’s Falls" Math Solution Credit, Archive.org)', url: 'https://archive.org/download/journaleducatio05educgoog/journaleducatio05educgoog.pdf#page=193' },
        { label: 'Surname-Only Lead: The Almonte Gazette — County Competitive Examination, Mr. Moag Examiner at Perth (Jan. 1, 1875, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1875/1875-01-01-03.pdf' },
        { label: 'Journal of Education, Ontario Vol. XXVIII (Jan. 1875, p. 7 — County Lanark Competitive Examination Reprint Crediting Courier, Mr. Moag of Smith’s Falls, Archive.org)', url: 'https://archive.org/download/journaleducatio05educgoog/journaleducatio05educgoog.pdf#page=207' },
        { label: 'The Canadian Almanac for 1875 (p. 122 — St. Francis No. 24, D. A. Fergusson / Sec. Stewart Moag, CIHM 39849)', url: 'https://archive.org/download/cihm_39849/cihm_39849.pdf#page=126' },
        { label: 'Parish Locator: The Canadian Almanac for 1875 (p. 99 — Anglican Clergy G. W. White, Smith’s Falls, CIHM 39849)', url: 'https://archive.org/download/cihm_39849/cihm_39849.pdf#page=103' },
        { label: 'The Canadian Almanac for 1876 (p. 122 — St. Francis No. 24, Wm. Johnson / Sec. Stewart Moag, CIHM 32699)', url: 'https://archive.org/download/cihm_32699/cihm_32699.pdf#page=130' },
        { label: 'The Almonte Gazette — Lanark Teachers’ Assoc. Grammar Discussion After McCarter’s Paper (Feb. 23, 1877, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1877/1877-02-23-03.pdf' },
        { label: 'The Canadian Almanac for 1877 (p. 128 — St. Francis No. 24, W. Johnson / Sec. Stewart Moag, CIHM 32700)', url: 'https://archive.org/download/cihm_32700/cihm_32700.pdf#page=136' },
        { label: 'Parish Locator: The Canadian Almanac for 1877 (p. 102 — Anglican Clergy C. P. Emery at Smith’s Falls, CIHM 32700)', url: 'https://archive.org/download/cihm_32700/cihm_32700.pdf#page=110' },
        { label: 'The Almonte Gazette — Mr. Moag of Smith’s Falls Seconded Vote of Thanks After G. W. Ross Lecture (Apr. 5, 1878, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1878/1878-04-05-02.pdf' },
        { label: 'The Almonte Gazette — Advance Program: S. Moag Scheduled on "Elementary Education" (Dec. 13, 1878, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1878/1878-12-13-03.pdf' },
        { label: 'The Almonte Gazette — Teachers’ Assoc. Report on Mr. Moag’s Paper "Elementary Instruction" (Dec. 20, 1878, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1878/1878-12-20-03.pdf' },
        { label: 'The Canadian Almanac for 1878 (p. 130 — St. Francis No. 24, D. A. Ferguson / Sec. Stewart Moag, CIHM 32701)', url: 'https://archive.org/download/cihm_32701/cihm_32701.pdf#page=138' },
        { label: 'The Canadian Almanac for 1879 (p. 121 — St. Francis No. 24, J. S. McCallum / Sec. Stewart Moag, CIHM 29834)', url: 'https://archive.org/download/cihm_29834/cihm_29834.pdf#page=131' },
        { label: 'The Almonte Gazette — S. Moag of Smith’s Falls Public School Elected to County Teachers’ Executive (May 28, 1880, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1880/1880-05-28-03.pdf' },
        { label: 'The Canada School Journal Vol. V (1880, p. 147 — County of Lanark Semi-Annual Meeting, Mr. Moag on Committee of Management, Archive.org)', url: 'https://archive.org/download/canada-school-journal-vol.-5-1880/page/n188.jpg' },
        { label: 'The Almonte Gazette — S. Moag of Smith’s Falls Elected 3rd VP, Eastern Ontario Educational Society at Perth (Aug. 6, 1880, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1880/1880-08-06-03.pdf' },
        { label: 'Estate Search Control: The Almonte Gazette — Joseph Murdoch of Perth Death Notice, Oct. 30, Age 67 (Nov. 12, 1880, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1880/1880-11-12-02.pdf' },
        { label: 'Estate Search Control: The Almonte Gazette — Joseph Murdoch’s ~$27,000 Bequests to Ireland (Nov. 12, 1880, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1880/1880-11-12-03.pdf' },
        { label: 'Kinship Lead: The Almonte Gazette — Wm. Murdock of Forkhill, Co. Armagh Staying with "Relative, Mr. S. Moag" (May 6, 1881, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1881/1881-05-06-03.pdf' },
        { label: 'Collateral Armagh Lead: Griffith’s Valuation — William Murdock, Tievecrom Map Ref. 22, Forkill, Co. Armagh (1864, p. 101, Land Only, 3a 3r 20p)', url: 'https://griffiths.librariesireland.ie/page/23111?record=158939' },
        { label: 'Collateral Armagh Lead: PRONI VAL/12/B/15/13A — Tievecrom Ref. 22 Changed from Wm Murdock to James Hanratty, "74" (1864–82, ms. p. 106)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_057/IRELBEL1D_VAL12B-15-13A/IRELBEL1D_VAL12B-15-13A_M_00106.jpg' },
        { label: 'Collateral Armagh Probate Lead: PRONI Armagh Will Register A-0003 p. 627 — John Murdock of Shanroe, Forkhill, Opening (1868, Cal. 161678)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/A-0003-0627-0.png' },
        { label: 'Collateral Armagh Probate Lead: PRONI Armagh Will Register A-0003 p. 628 — John Murdock of Shanroe, Clause 9 Smith Nieces & Executor James Smith of Newry (1868)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/A-0003-0628-0.png' },
        { label: 'Collateral Armagh Probate Lead: PRONI Armagh Will Register A-0003 p. 629 — John Murdock of Shanroe, Attestation & July 1, 1868 Probate Copy', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/A-0003-0629-0.png' },
        { label: 'Initial-Only Lead: The Almonte Gazette — Smith’s Falls Mechanics’ Institute Librarian "S. Moag" (June 24, 1881, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1881/1881-06-24-02.pdf' },
        { label: 'Surname-Only Lead: The Almonte Gazette — Mr. Moag’s Smith’s Falls Public School Examination Notice (July 1, 1881, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1881/1881-07-01-02.pdf' },
        { label: 'Context Lead: Ontario Minister of Education Report (1880–81, p. 341 — Smith’s Falls Mechanics’ Institute, Pres. Frost Letter, Archive.org)', url: 'https://archive.org/download/reportofministe188081onta/page/n342.jpg' },
        { label: 'Context Lead: Ontario Minister of Education Report (1882, p. 334 — Smith’s Falls Mechanics’ Institute Statistics, Archive.org)', url: 'https://archive.org/download/reportofministe1882onta/page/n337.jpg' },
        { label: 'Context Lead: Ontario Minister of Education Report (1882, p. 335 — Smith’s Falls Mechanics’ Institute Continuation, Archive.org)', url: 'https://archive.org/download/reportofministe1882onta/page/n338.jpg' },
        { label: 'Collateral Death Lead: The Almonte Gazette — Death of Son Stewart Moag Jr. at Father’s William St. Home & St. John’s Funeral (Apr. 14, 1882, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1882/1882-04-14-03.pdf' },
        { label: 'Collateral Death Notice: The Almonte Gazette — Stewart Moag Jr., Machinist, Apr. 8, Age 29 (Apr. 21, 1882, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1882/1882-04-21-03.pdf' },
        { label: 'The Almonte Gazette — Smith’s Falls Mechanics’ Institute Annual Meeting: "Librarian—Stewart Moag" (May 12, 1882, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1882/1882-05-12-03.pdf' },
        { label: 'Collateral Lead: Lovell’s Business & Professional Directory (1882, p. 886 — Wm. Gilroy & Co. & John Moage, Smith’s Falls, Archive.org)', url: 'https://archive.org/download/lovellsbusinessp00john/page/n897.jpg' },
        { label: 'Archives of Ontario AIMS Record 949284 — File RG 2-114-1-989 "Moag, Stewart" (1882 Teacher Superannuation, Microfilm MS 3685)', url: 'https://aims.archives.gov.on.ca/scripts/mwimain.dll/144/DESCRIPTION_WEB/WEB_DESC_DET?SESSIONSEARCH&exp=sisn%20949284' },
        { label: 'The Almonte Gazette — School Changes: Mr. Moag Retires on Pension After 24 Years; Wm. Black of Lyn Engaged (Nov. 17, 1882, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1882/1882-11-17-02.pdf' },
        { label: 'The Almonte Gazette — Local Chips: Mr. Moag Retires as Pensioner After "a Quarter of a Century" (Nov. 17, 1882, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1882/1882-11-17-03.pdf' },
        { label: 'The Almonte Gazette — Pupils’ Retirement Presentation to S. Moag & Obituary of Daughter Mrs. Wm. Gilroy (Jan. 5, 1883, p. 3, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1883/1883-01-05-03.pdf' },
        { label: 'The Almonte Gazette — St. Francis Lodge No. 24 Condolence Address on Only Daughter’s Death (Jan. 26, 1883, p. 3, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1883/1883-01-26-03.pdf' },
        { label: 'The Almonte Gazette — Smith’s Falls News: Mr. Edgar of Stouffville Arrives Jan. 24 to Fill Mr. Moag’s Vacated Post (Feb. 2, 1883, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1883/1883-02-02-03.pdf' },
        { label: 'The Almonte Gazette — Smith’s Falls Mechanics’ Institute Annual Meeting: S. Moag Thanked as Librarian (May 4, 1883, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1883/1883-05-04-03.pdf' },
        { label: 'Uncertain-Spelling Lead: The Almonte Gazette — Dufferin Ward Returning Officer Candidate "Stewart Moog/Moag" (Dec. 5, 1884, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1884/1884-12-05-03.pdf' },
        { label: 'The Almonte Gazette — Mechanics’ Institute Annual Meeting: S. Moag’s Circulation & Book-Condition Table (May 15, 1885, leaf 08, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1885/1885-05-15-08.pdf' },
        { label: 'The Almonte Gazette — Council Meeting: Stewart Moag Selected Elgin Ward Returning Officer (Dec. 25, 1885, leaf 05, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1885/1885-12-25-05.pdf' },
        { label: 'The Almonte Gazette — Mechanics’ Institute Annual Meeting: S. Moag’s 2nd Annual Table & Unanimous Vote of Thanks (May 7, 1886, leaf 08, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1886/1886-05-07-08.pdf' },
        { label: 'The Almonte Gazette — Council Meeting: Stewart Moag Requests Cleaning & Renovation of Elgin School House (July 9, 1886, leaf 05, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1886/1886-07-09-05.pdf' },
        { label: 'The Almonte Gazette — School Board: Secretary Stewart Moag Appointed Treasurer & Elgin Schoolhouse Renovation (Aug. 13, 1886, leaf 04, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1886/1886-08-13-04.pdf' },
        { label: 'The Almonte Gazette — Council Meeting: S. Moag Named Rideau Ward Returning Officer (Dec. 24, 1886, leaf 08, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1886/1886-12-24-08.pdf' },
        { label: 'The Almonte Gazette — Council Meeting: Stewart Moag Appointed Town Auditor by the Mayor of Smith’s Falls (Feb. 11, 1887, leaf 08, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1887/1887-02-11-08.pdf' },
        { label: 'Joint Audit Lead: The Almonte Gazette — Council Finance Committee $20 Audit Item for W. T. Briggs & S. Moag (Apr. 8, 1887, leaf 08, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1887/1887-04-08-08.pdf' },
        { label: 'The Almonte Gazette — Council Meeting: School Board Sec. S. Moag Requests Playground Space North of Town Hall (Apr. 22, 1887, leaf 08, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1887/1887-04-22-08.pdf' },
        { label: 'The Almonte Gazette — Mechanics’ Institute Annual Meeting: Librarian Mr. Moag Reads Report on Book Use & Care (May 6, 1887, leaf 08, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1887/1887-05-06-08.pdf' },
        { label: 'The Almonte Gazette Holiday Edition — Council Meeting: Stewart Moag Again Appointed Returning Officer for Elgin Ward (Dec. 23, 1887, leaf 04, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1887/1887-12-23-04.pdf' },
        { label: 'The Canadian Almanac for 1884 (p. 129 — Geo. Brown / S. Moag Directory Lag vs. 1884 Proceedings, CIHM 29839, Archive.org)', url: 'https://archive.org/download/cihm_29839/cihm_29839.pdf#page=144' },
        { label: 'The Canadian Almanac for 1885 (p. 128 — St. Francis No. 24, D. A. Ferguson / Sec. S. Moag, CIHM 29840)', url: 'https://archive.org/download/cihm_29840/cihm_29840.pdf#page=132' },
        { label: 'The Canadian Almanac for 1886 (p. 131 — St. Francis No. 24, S. N. Percival / S. Moag, CIHM 29841)', url: 'https://archive.org/download/cihm_29841/cihm_29841.pdf#page=142' },
        { label: 'The Canadian Almanac for 1887 (p. 108 — St. Francis No. 24, Percival / S. Moag, CIHM 29842)', url: 'https://archive.org/download/cihm_29842/cihm_29842.pdf#page=118' },
        { label: 'The Canadian Almanac for 1888 (p. 115 — St. Francis No. 24, Carss / faint S. M[oa]g, CIHM 29843)', url: 'https://archive.org/download/cihm_29843/cihm_29843.pdf#page=130' },
        { label: 'The Canadian Almanac for 1889 (p. 84 — St. Francis No. 24, Percival / faint S. M[oa]g, CIHM 29844)', url: 'https://archive.org/download/cihm_29844/cihm_29844.pdf#page=87' },
        { label: 'The Canadian Almanac for 1890 (p. 134 — St. Francis No. 24, Houston / faint S. M[oa]g, CIHM 29673)', url: 'https://archive.org/download/cihm_29673/cihm_29673.pdf#page=140' },
        { label: 'The Canadian Almanac for 1891 (p. 135 — St. Francis No. 24, Houston / faint S. M[oa]g, CIHM 29674)', url: 'https://archive.org/download/cihm_29674/cihm_29674.pdf#page=141' },
        { label: 'The Canadian Almanac for 1892 (p. 155 — St. Francis No. 24, Houston / faint S. M[oa]g, CIHM 29675)', url: 'https://archive.org/download/cihm_29675/cihm_29675.pdf#page=161' },
        { label: 'The Canadian Almanac for 1893 (p. 157 — St. Francis No. 24, Percival / S. Moag, CIHM 29676)', url: 'https://archive.org/download/cihm_29676/cihm_29676.pdf#page=164' },
        { label: 'Grand Lodge of Canada Proceedings (1861 p. xc, 1875–80, 1884–92 incl. 1892 "Stewart Moug" p. 194, Archive.org)', url: 'https://archive.org/download/grandlodge1892onta/grandlodge1892onta.pdf#page=202' },
        { label: '1861 Census of Canada West — Montague, Lanark Co., ON (LAC C-1042)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4391940_00504.jpg' },
        { label: '1871 Census of Canada — Montague, Lanark South, ON, p. 7', url: 'https://www.ancestry.com/' },
        { label: 'Ontario Marriage Register — Son Andrew Moag & Rachel Isabella Jones (Aug. 22, 1871, Hamilton)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_4-0512' },
        { label: '1881 Census of Canada — Smiths Falls, South Lanark, ON (Widowed Stewart Moag, LAC C-13233)', url: 'https://data2.collectionscanada.gc.ca/e/e327/e008172488.jpg' },
        { label: 'Grand Lodge of Canada Proceedings (1893, pp. 227 & 292 — Books "Models of Neatness", 35 yrs, Archive.org)', url: 'https://archive.org/download/grandlodge1893onta/grandlodge1893onta.pdf#page=231' },
        { label: 'The Canadian Almanac for 1894 (p. 217 — St. Francis No. 24, A. G. Foster / Sec. Stewart Moag, CIHM 29677)', url: 'https://archive.org/download/cihm_29677/cihm_29677.pdf#page=225' },
        { label: 'Grand Lodge of Canada Proceedings (1894, pp. 199–200 & 262 — 36th Year, J. A. Houston Assisting, Archive.org)', url: 'https://archive.org/download/grandlodge1894onta/grandlodge1894onta.pdf#page=203' },
        { label: 'The Canadian Almanac for 1895 (p. 242 — St. Francis No. 24, Stewart Hislop / Sec. Stewart Moag, CIHM 34280)', url: 'https://archive.org/download/cihm_34280/cihm_34280.pdf#page=251' },
        { label: 'By-Laws of St. Francis Lodge, No. 24, G. R. C. (1895, Rule XII p. 4 — CIHM 03253, Archive.org)', url: 'https://archive.org/download/cihm_03253/cihm_03253.pdf#page=7' },
        { label: 'By-Laws of St. Francis Lodge, No. 24, G. R. C. (1895 Complete 22 pp., p. 11 Printed Attestation S. Hislop / S. Moag, Rules XXXIV/XXXVI & Blank Forms — Count Once with Rule XII, CIHM 03253, Archive.org)', url: 'https://archive.org/download/cihm_03253/cihm_03253.pdf#page=13' },
        { label: 'Grand Lodge of Canada Proceedings (1895, pp. 39, 206 & 266 — Feb. 21 By-Laws Approval, Archive.org)', url: 'https://archive.org/download/grandlodge1895onta/grandlodge1895onta.pdf#page=214' },
        { label: 'The Canadian Almanac for 1896 (p. 252 — St. Francis No. 24, Robt. Hawkins / Sec. Stewart Moag, CIHM 34281)', url: 'https://archive.org/download/cihm_34281/cihm_34281.pdf#page=264' },
        { label: 'Grand Lodge of Canada Proceedings (1896, pp. 182, 222 & 238 — 37th Year & Asst. Sec. Houston, Archive.org)', url: 'https://archive.org/download/grandlodge1896onta/grandlodge1896onta.pdf#page=186' },
        { label: 'The Canadian Almanac for 1897 (p. 190 — Final Listing, W. Hyndman / Sec. Stewart Moag, CIHM 34959)', url: 'https://archive.org/download/cihm_34959/cihm_34959.pdf#page=199' },
        { label: 'Ontario Death Registration #013957 — Stewart Moag (Apr. 1, 1897, Smiths Falls)', url: 'https://www.ancestry.com/imageviewer/collections/8946/images/ONMS935_84-0091' },
        { label: 'The Almonte Gazette — Illness Brief: "Mr. S. Moag, Smith Falls, is very ill" (Apr. 2, 1897, p. 1, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1897/1897-04-02-01.pdf' },
        { label: 'The Almonte Gazette — Stewart Moag Obituary Naming Sons Andrew (Detroit), James & John (Apr. 9, 1897, p. 3, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1897/1897-04-09-03.pdf' },
        { label: 'Grand Lodge of Canada Proceedings (1897, p. 231 — St. Francis Lodge No. 24, Archive.org)', url: 'https://archive.org/download/grandlodge1897onta/page/n234.jpg' },
        { label: 'Michigan Certificate of Death of Son Andrew Moag (Mar. 22, 1916, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Procedural Research Guide: Grand Lodge of Canada Book of Constitution (July 1859, pp. 47, 61–64, 69–70 — Affiliation Summons & Signatures, CIHM 50895)', url: 'https://archive.org/download/cihm_50895/cihm_50895.pdf#page=64' },
        { label: 'Research Target: Archives of Ontario Research Guide 216 (p. 11, sec. 2.3 — RG 2-114-1 Teacher Superannuation, 1882 Entry 684 Lead)', url: 'https://www.archives.gov.on.ca/ao-content/media/uploads/2025/08/research_guide_216_student_and_teacher-1.pdf#page=11' },
        { label: 'Family-Recollection Lead: Mar. 6, 1931 Pavilion, NY Typed Transcription (Attributed to James Moag — Smith Falls Teacher Conflict, Irish Family Roots)', url: 'https://www.irishfamilyroots.com/post/re-read-everything' }
      ]
    },
    {
      id: 'margaret-smith-moag',
      name: 'Margaret (Smith) Moag',
      maidenName: 'Smith',
      dates: 'c. 1821–26 – bef. 1881',
      birthYear: 1821,
      birthPlace: 'Ireland',
      deathPlace: 'Lanark County, Ontario, Canada (probable)',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Mother of Andrew Moag; enumerated in Montague (1861 & 1871) and predeceased husband Stewart by 1881',
      summary:
        'Named as mother of Andrew Moag on his August 22, 1871 Hamilton marriage register ("Stewart & Margaret Moag") and 1916 Detroit death certificate ("Margaret Smith", b. Ireland). Enumerated beside Stewart in Montague in 1861 (age 35) and 1871 (age 50); husband Stewart’s widowed status on the 1881 Smiths Falls census places her death between 1871 and 1881.',
      tidbits: [
        {
          title: '1861–1871 Montague Censuses & Catherine Smith Household Lead',
          text: 'Both the 1861 Montague census (age 35 — conflicting with age 50 in 1871) and 1881 Smiths Falls census place Irish-born widow Catherine Smith (age 60 in 1861; age 80, blind, in 1881) in the same household as Stewart Moag and daughter Mary Gilroy — a strong research lead for Margaret Smith’s mother, though neither schedule states relationships explicitly.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Parish, family-plot & Armagh kinship search leads (NONE names Margaret directly or proves Margaret’s burial): (1) Canadian Almanac Anglican clergy rosters locate Rev. G. W. White, B.A. (officiant at daughter Mary Moag’s 1873 wedding) at Smith’s Falls in 1873 (p. 96) and 1875 (p. 99), followed by Rev. C. P. Emery in 1877 (p. 102, White at Iroquois) — identifying the Anglican parish registers to check for Margaret’s 1871–81 burial; (2) Almonte Gazette Apr. 14 (leaf 03) & Apr. 21, 1882 (leaf 03) report the Apr. 8, 1882 death of machinist son Stewart Moag Jr. (aged 29 / in his 29th year, inflammation/congestion of the lungs) at his father’s William St. residence with funeral to St. John’s Church and the English Church Cemetery — targeting the Diocese of Ottawa Archives St. John’s burial register and family plot for a possible 1871–81 Margaret burial (no direct burial evidence for Margaret here); (3) Almonte Gazette Nov. 12, 1880 (leaves 02–03: Joseph Murdoch of Perth d. Oct. 30, age 67, reported ~$27,000 bequests to friends in Ireland) and May 6, 1881 (leaf 03: Wm. Murdock of Forkhill, Co. Armagh staying with "a relative, Mr. S. Moag") provide an estate/kinship lead to test whether Murdock kinship ran through Margaret Smith or Stewart Moag (kinship route and which S. Moag hosted him remain unresolved); and (4) Lovell’s 1882 Business Directory (p. 886) lists "Gilroy Wm. & Co., Beckwith" with "John Moage" (matching the 1881 Smiths Falls household). (5) Collateral Forkhill, Co. Armagh valuation & probate leads (ZERO proven link to Margaret Smith Moag, Stewart Moag, Joseph of Perth, or Newry Lodge #77): 1864 Griffith’s Valuation (Forkill, Tievecrom p. 101 ref. 22) lists William Murdock on land only (3a 3r 20p, £3 5s, lessor Henry Alexander, no house), and PRONI revision VAL/12/B/15/13A ms. p. 106 (pencilled 230–231) strikes through Wm Murdock for James Hanratty ("74", predating 1881; no cause/residence); PRONI Armagh Will Register A-0003 pp. 627–629 (calendar 161678, John Murdock of Shanroe, Forkhill, dated Nov. 14, 1867, proved July 1, 1868, register copy) names Forde cousins incl. Clause 7 Margaret Forde in America (do NOT identify her as Margaret Smith Moag), leaves £20 each in Clause 9 to Jane and Ellen Smith, daughters of the late Thomas Smith of Carrickasticken, explicitly "brother of my late dearly beloved wife ... their Aunt, my dear wife" (nieces, correcting any "sisters" reading), and appoints "my late wife’s nephew James Smith now of Kildare Street Newry" executor — a Forkhill/Newry Smith–Murdock family to test in parish registers without assuming kinship.',
      nextLookups: [
        'Inspect St. John’s Anglican Church burial registers (Diocese of Ottawa Archives, 1871–81 under Rev. G. W. White & Rev. C. P. Emery, plus Apr. 9, 1882 entry for son Stewart Moag Jr.) and the English Church Cemetery family plot for Margaret Moag’s death and burial, check 1880–81 Lanark County surrogate files (via Surrogate Court Index Vol. 16, 1859–1900) for Joseph Murdoch/Murdock of Perth, and check Forkhill parish marriages & baptisms for the Carrickasticken Thomas Smith / Shanroe John Murdock / Kildare St. Newry James Smith cluster.'
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      documents: [
        doc('stuartMoagCensus1861'),
        doc('stewartMoagLanark1871'),
        doc('andrewMoagMarriage1871'),
        doc('andrewMoagDeath1916')
      ],
      sources: [
        { label: '1861 Census of Canada West — Montague, Lanark Co., ON (LAC C-1042)', url: 'https://data2.collectionscanada.gc.ca/1861/jpg/4391940_00504.jpg' },
        { label: '1871 Census of Canada — Montague, Lanark South, ON, p. 7', url: 'https://www.ancestry.com/' },
        { label: 'Ontario Marriage Register — Son Andrew Moag & Rachel Isabella Jones (Aug. 22, 1871, Hamilton)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_4-0512' },
        { label: 'Parish Locator: Canadian Almanac Anglican Clergy — Smith’s Falls (1873 p. 96, G. W. White, CIHM 36570)', url: 'https://archive.org/download/cihm_36570/cihm_36570.pdf#page=106' },
        { label: 'Parish Locator: Canadian Almanac Anglican Clergy — Smith’s Falls (1875 p. 99, G. W. White, CIHM 39849)', url: 'https://archive.org/download/cihm_39849/cihm_39849.pdf#page=103' },
        { label: 'Parish Locator: Canadian Almanac Anglican Clergy — Smith’s Falls (1877 p. 102, C. P. Emery, CIHM 32700)', url: 'https://archive.org/download/cihm_32700/cihm_32700.pdf#page=110' },
        { label: '1881 Census of Canada — Smiths Falls (Widowed Stewart Moag & Catherine Smith, LAC)', url: 'https://data2.collectionscanada.gc.ca/e/e327/e008172488.jpg' },
        { label: 'Collateral Lead: Lovell’s Business & Professional Directory (1882, p. 886 — Wm. Gilroy & Co. & John Moage, Archive.org)', url: 'https://archive.org/download/lovellsbusinessp00john/page/n897.jpg' },
        { label: 'Estate Search Control: The Almonte Gazette — Joseph Murdoch of Perth Death Notice, Oct. 30, Age 67 (Nov. 12, 1880, leaf 02, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1880/1880-11-12-02.pdf' },
        { label: 'Estate Search Control: The Almonte Gazette — Joseph Murdoch’s ~$27,000 Bequests to Ireland (Nov. 12, 1880, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1880/1880-11-12-03.pdf' },
        { label: 'Kinship Lead: The Almonte Gazette — Wm. Murdock of Forkhill, Co. Armagh Staying with "Relative, Mr. S. Moag" (May 6, 1881, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1881/1881-05-06-03.pdf' },
        { label: 'Collateral Armagh Lead: Griffith’s Valuation — William Murdock, Tievecrom Map Ref. 22, Forkill, Co. Armagh (1864, p. 101, Land Only, 3a 3r 20p)', url: 'https://griffiths.librariesireland.ie/page/23111?record=158939' },
        { label: 'Collateral Armagh Lead: PRONI VAL/12/B/15/13A — Tievecrom Ref. 22 Changed from Wm Murdock to James Hanratty, "74" (1864–82, ms. p. 106)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_057/IRELBEL1D_VAL12B-15-13A/IRELBEL1D_VAL12B-15-13A_M_00106.jpg' },
        { label: 'Collateral Armagh Probate Lead: PRONI Armagh Will Register A-0003 p. 627 — John Murdock of Shanroe, Forkhill, Opening (1868, Cal. 161678)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/A-0003-0627-0.png' },
        { label: 'Collateral Armagh Probate Lead: PRONI Armagh Will Register A-0003 p. 628 — John Murdock of Shanroe, Clause 9 Smith Nieces & Executor James Smith of Newry (1868)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/A-0003-0628-0.png' },
        { label: 'Collateral Armagh Probate Lead: PRONI Armagh Will Register A-0003 p. 629 — John Murdock of Shanroe, Attestation & July 1, 1868 Probate Copy', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/A-0003-0629-0.png' },
        { label: 'Collateral Death Lead: The Almonte Gazette — Death of Son Stewart Moag Jr. at Father’s William St. Home & St. John’s Funeral (Apr. 14, 1882, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1882/1882-04-14-03.pdf' },
        { label: 'Collateral Death Notice: The Almonte Gazette — Stewart Moag Jr., Machinist, Apr. 8, Age 29 (Apr. 21, 1882, leaf 03, MVTM)', url: 'https://storage.googleapis.com/www.mvtm.ca/gazette/1882/1882-04-21-03.pdf' },
        { label: 'Michigan Certificate of Death of Son Andrew Moag (Mar. 22, 1916, Detroit)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'benjamin-jones-wales',
      nextLookups: [
        "Check Canadian Baptist Archives (James St. Baptist Church, Park St. Jan. 7, 1844 founding list, minutes 1843–78, dismissals & John St. letters 1843–65) and Hamilton cemetery registers for adult membership, transfers, or letters naming Benjamin & Phebe Jones.",
        "Search Ontario Wentworth & adjacent marriage registers (1868–72) for hatter Frederick (V./N.) Jones & Margaret — plus civil & Hamilton Primitive Methodist registers (Gore & Hughson, Rev. James Goodman) for children William A. (~1871–72) and Edward (~Sept. 1880) to recover Margaret’s surname and test whether Ward 7 family 208 is Benjamin’s eldest son; search 1876–78 Ontario births and Essex/Wayne Co. records under Elberg/Horsburgh with Mabel before assigning Windsor 1881 family 242; and check Hamilton assessment rolls (HPL 1834–99) for 16 & 20 Catharine N. (1861–66), 44 Kelly & 134 West Ave. N. (1870–72), and 127 Wellington N. (1881–86), plus Gore District marriages (from 1842) and HPL Spectator/Journal & Express indexes."
      ],
      name: 'Benjamin Jones',
      dates: 'c. 1816 – post-1871',
      birthYear: 1816,
      birthPlace: 'England or Wales',
      deathPlace: 'Hamilton, Ontario (probable)',
      branch: 'moag',
      generation: 6,
      status: 'conflict',
      tagline: 'Hamilton, Ontario livery stable keeper (16 Catharine St., 1852–61) & 1871 carpenter lead; named with Phoebe Phillips in 1871 & 1883 marriages',
      summary:
        'Named with Phoebe Phillips as parents of Rachel Isabella Jones (Aug. 22, 1871 Hamilton marriage, witness Louisa Jones) and Hamilton-born Baptist John M. Jones (Feb. 10, 1883 Windsor marriage). The January 1852 Hamilton St. Lawrence Ward census (signed "B Jones" on the reverse declaration) and Shepard’s 1856 Hamilton Directory (pp. 30 & 118) document Welsh-born Baptist livery stable keeper Benjamin Jones at 16 Catharine Street (11 horses, 1 cow, 7 carriages for hire) with wife Phebe, five children including John M. (5) and Rachel (2), and Irish ostler John Temple — matching the 1861 livery household. Continuity to the England-born 1871 St. Lawrence Ward carpenter (55) and Rachel’s age discrepancy remain open.',
      tidbits: [
        {
          title: 'Jan. 1852 Hamilton Census Return, "B Jones" Declaration & 1856–63 Livery Directories (16 Catharine St.)',
          text: 'The Jan. 11–12, 1852 Hamilton St. Lawrence Ward census (LAC Reel C-11768, stamped p. 313, signed "B Jones" on the reverse — though printed Act 14 & 15 Vict. Cap. 49 rules allowed completion by another in the occupant’s absence, with no forensic authentication claimed) enumerates Welsh-born Baptist livery stable keeper Benjamin Jones (33) and wife Phebe (32) with children Frederick (9), William A. (7), John M. (5), Charles B. (3), and Rachel (2), plus Irish ostler John Temple (20), operating 11 horses and 7 carriages for hire. Business directories trace his Catharine Street livery across a full decade: Shepard’s 1856 Hamilton Directory (pp. 30 & 118, "B. Jones’ Livery Stables, No. 16, Catharine Street", distinct from cab driver M. Jones), Shepard’s 1858 Business Directory (p. 281, first of five under Livery Stables, Catharine bt. King William & Rebecca, pointing to p. 92 ad), and Hutchinson’s 1862–63 Business Directory (p. 174, first under Livery Stables, Catharine n Rebecca) — before Mitchell’s 1865–66 directory (p. 207) shows former ostler namesake John Temple and Temple & Co. (with E. S. Whipple) running livery stables on that same Catharine block.',
          confidence: 'verified'
        },
        {
          title: 'Three Independent Ontario Marriages (1871, 1882 & 1883) & Unresolved Conflicts',
          text: 'Three Ontario marriages name Benjamin and Phoebe Jones as parents of Hamilton-born children: Rachel Isabella (Aug. 22, 1871 Hamilton, witness Louisa Jones), widow Louise Horsburgh (Feb. 22, 1882 Windsor #002782, age 26, marrying Richard O. Brooks, witnessed by Charles B. & Charlotte Jones of Windsor), and Baptist John M. Jones (Feb. 10, 1883 Windsor #003015, explicitly naming Phoebe Phillips). Keep three open tensions: (1) Jan. 1852 lists Rachel age 2 next birthday (cannot reconcile as written with Isobelle’s Aug. 23, 1852 death-certificate birth date); (2) continuity from the Welsh livery stable keeper (1852–63) to the England-born 1871 St. Lawrence Ward carpenter (55) awaits church/assessment proof; and (3) Windsor’s Sept. 6, 1946 collateral death certificate (#026882) for Sarah Louise Brooks (b. Feb. 23, 1854 Hamilton, signed by daughter Florence L. Totten) names Phoebe Phillips (Wales) but enters father "Phillip Jones," conflicting with Benjamin Jones on the 1882 marriage (do not assume copying error).',
          confidence: 'conflict'
        }
      ],
      chartNotes:
        'Jan. 1852 Hamilton return (e002380410/e002380411), Shepard’s 1856 (pp. 30 & 118) & 1858 (p. 281) and Hutchinson’s 1862–63 (p. 174) Hamilton directories, 1861 return, and Feb. 22, 1882 Windsor marriage #002782 reinforce the Hamilton livery cluster. 1871 linked non-population schedules for the carpenter candidate (LAC C-9927 Hamilton 24 d-2, RG 31 vols. 718/716; full Schedule 1 frame 509 confirms Div. 2 p. 21 lines 1–3, same event as atlas census; decoded via 1871 Census Enumerator Manual pp. 25–28 [William Jones example is illustrative only]): reference 21/1 on p. 4 line 16 enters T (Tenant) on Schedule 4 (no lot/farm) and dashes across owned property/vehicles on Schedule 3 and horses/cattle on Schedule 5 (line 15 figures belong to 20/10; no matching Jones proprietor on Schedule 6 or useful quantities on 7–8; does NOT prove he never kept horses or resolve identity with the 1852–63 Welsh liveryman). Sutherland 1871–72 street list p. 89 places "134 Ben Jones, carpenter" on east side West Ave. N. (bet. Cannon & Robert, matching area neighbors McKibbin/Moore/Davis/Faulk without putting him at 134 on census day). Collateral 1871 John Temple livery comparison (C-9927 Hamilton 24 d-1, p. 25 line 1 / ref. 25/1, family 95; Sutherland 1871–72 Catharine St. N. p. 21: Dickson 16, John Temple & Co. livery & E. S. Whipple 20, Temple 22, Cann 24, Gordon 30): Irish-born liveryman John Temple (40, beside groom David Nash) returns Owner (O) on Schedule 4, 2 dwellings / 1 barn-stable / 25 carriages & sleighs on Schedule 3, and 12 horses over 3 yrs + 1 milch cow on Schedule 5 — comparison with 1853/1861 ostler John Temple only (no Jones sale or transfer instrument proved; Mitchell 1865–66 p. 207 & Sutherland 1870 p. 105 leave parcel renumbering open). St. Mary’s Ward search correction & 1872–87 collateral hatter leads for candidate Frederick Jones (do NOT assume he is Benjamin’s son or normalize his printed middle initials — neither parents, age, nor birthplace is stated): 1870 p. 274 & 1871–72 p. 85 place painter William Cook at 41 Vine (where 1870 p. 419 put hat finisher Frederick V. Jones; Louis Jones plumber at 71), and 1870 p. 25 puts Vine St. in St. Mary’s Ward; Cherrier 1872–73 lists shoemaker Johnston at 44 Kelly (pp. 56, 151) & tailor Samuel H. Harman at 134 West Ave. N. (p. 92 — change in listing cannot date a death or move) and tracks hatter Frederick Jones at 101 Hughson N. (pp. 45, 151), followed by Irwin directories at 43 Market (1877–78 p. 94 F V; 1878–79 pp. 103/290 Fred V / F V — gap unbridged) and 127 Wellington N. (1879–80 pp. 109/328 F N; 1880–81 p. 104 F B vs. p. 316 F N [Canada felt hat works listed separately on p. 316, no employer proved]; 1881–82 p. 98 F V vs. p. 315 F N; 1882–83 p. 103 Frederick vs. p. 328 F N; 1883–84 p. 108 Fred N vs. p. 342 F N; 1885–86 pp. 108/344 F V in both; replaced by Mrs. Warren Davis at 127 in 1887–88 p. 381), with 1881 Hamilton Ward 6 (District 149 C-13257) F1/F2/F3 archival guide cards (e008190449, e008190495, e008190540) marking west-side Wellington N. Complete 1881 Borealis CC0 screening of District 149 located the sole adult Fred/Frederick Jones across Ward 7 Div. 1 (G1, C-13257, e008190588, lower sheet corrected p. 37 paired out of sequence with p. 32, dwelling 82, family 208, lines 7–13, right after engineer Alfred Robbins): Fred V. Jones (36, Ontario, Primitive Methodist, Welsh origin, col. 14 clearly reading "Hatter" despite blank TCP transcription; middle initial faint), wife Margaret (35, Ontario, English), and children William A. (9 — echoing 1852 son William A.), Elizabeth (7), Frederick (5), Jane [indexed June] (2), and Edward (7/12, Sep); neither parent is named and no street number appears, while preceding corrected pp. 35–36 two frames later (e008190590: John Truscott, Wm. Truscott, Daniel McLaren, moulder William Chiswell, carpenter William Roland, family 206) closely align with Irwin 1881–82 nos. 113–127 Wellington N. (some neighbor occupations differ; 1852/1861 Frederick ages 9 vs. 16 next birthday remain inconsistent; 4396294 frame 3 points to C-9923 rather than C-9926, leaving St. Mary’s 1871 open). Primitive Methodist register locators (no Jones membership stated; note 1880 heritage merger account & possible directory carryover): Irwin 1881–82 p. 235 (n238, east side Hughson N. after Gore: Primitive Methodist Church beside 74 Rev Jas Goodman; p. 7 prints "T Goodman") and Irwin 1883–84 p. 164 (n155: "Primitive Methodist Church, Rev James Goodman, pastor, cor Gore and Hughson"). Windsor 1881 witness comparison (District 181 Essex, Windsor 2nd Div. M1 p. 45, C-13281 e008208634, lower sheet, dwelling 240, family 242, lines 6–9 — no identification or relationships stated): Charles Jones (31, U States, Catholic, Welsh, Tailor, M) and Charlot (24, U States, Methodist, German, M) match the 1882 Brooks marriage witness names without the B. initial while conflicting with 1861 Upper Canada / Baptist C. B.; lines 8–9 under the same family number enter difficult handwriting indexed Lonnie Elberg (M, 25, Ontario, Methodist, Welsh, widowed W, col. 14 indexed farming / ambiguous handwriting) and Mabel (F, 4, Ontario, Welsh) — preserve the conflicting surname, sex M, and trade without identifying Louisa Horsburgh. Exclusions: do NOT merge 1871 d-1 hospital inmate John Jones (22, Wales, Baptist, mason, frame 432) with Hamilton-born son John M. Jones; 1871 Schedule 2 mortality screen (d-1–d-3; Phebe Brown on frame 437) found no Phoebe Jones (covers prior 12 mos only; widowed mark cannot date death). Keep three tensions explicitly open: (1) Rachel age 2 next birthday in Jan. 1852 vs. Aug. 23, 1852; (2) Welsh livery keeper (1852–63) vs. England-born 1871 St. Lawrence Ward carpenter (55); and (3) collateral 1946 Brooks death #026882 naming "Phillip Jones." Reverse "B Jones" declaration carries no forensic handwriting authentication.',
      dnaLinks: ['dna-wales'],
      documents: [
        doc('benjaminJonesCensus1852'),
        doc('benjaminJonesDeclaration1852'),
        doc('benjaminJonesDirectory1856'),
        doc('benjaminJonesLivery1858'),
        doc('benjaminJonesCensus1871'),
        doc('benjaminJonesSchedule3_1871'),
        doc('benjaminJonesSchedule4_1871'),
        doc('andrewMoagMarriage1871'),
        doc('louiseHorsburghBrooksMarriage1882'),
        doc('benjaminJonesSonMarriage1883'),
        doc('isobelleMoagDeath1930')
      ],
      sources: [
        { label: '1851 Census of Canada West (Jan. 1852) — Hamilton, St. Lawrence Ward, stamped p. 313 (LAC C-11768)', url: 'https://data2.collectionscanada.gc.ca/e/e096/e002380410.jpg' },
        { label: '1851 Census of Canada West (Jan. 1852) — Reverse of p. 313, Signed "B Jones" Declaration (LAC C-11768)', url: 'https://data2.collectionscanada.gc.ca/e/e096/e002380411.jpg' },
        { label: 'Church Locator: City of Hamilton Directory (1853, p. 35 — Three Distinct John St. Churches incl. 26 John Baptist, Archive.org)', url: 'https://archive.org/download/1853HamiltonAndDundasCityDirectory/page/n64.jpg' },
        { label: 'Church Locator: Shepard’s Hamilton Directory (1856, p. 9 — Baptist Pastors Alfred Booker & George Duncan, Archive.org)', url: 'https://archive.org/download/1856ShepardsHamiltonCityDirectory/page/n12.jpg' },
        { label: 'Shepard’s City of Hamilton Directory (1856, p. 30 — B. Jones’ Livery Stables Ad, 16 Catharine St., Archive.org)', url: 'https://archive.org/download/1856ShepardsHamiltonCityDirectory/page/n33.jpg' },
        { label: 'Shepard’s City of Hamilton Directory (1856, p. 118 — Benjamin Jones Cross-Reference to Adv. p. 30, Archive.org)', url: 'https://archive.org/download/1856ShepardsHamiltonCityDirectory/page/n121.jpg' },
        { label: 'Shepard’s City of Hamilton Directory (1858, p. 281 — Benjamin Jones First Under Livery Stables, Catharine St., Archive.org)', url: 'https://archive.org/download/1858ShepardHamiltonCityDirectory/page/n299.jpg' },
        { label: 'Hutchinson’s Hamilton Directory (1862–63, p. 174 — Benjamin Jones First Under Livery Stables, Catharine n Rebecca, Archive.org)', url: 'https://archive.org/download/186263HutchinsonHamiltonCityDirectory/page/n225.jpg' },
        { label: 'Successor Lead: Mitchell’s Hamilton Directory (1865–66, p. 207 — John Temple & E. S. Whipple on Catharine Livery Block, Archive.org)', url: 'https://archive.org/download/186566MitchellsHamiltonCityDirectory/page/n226.jpg' },
        { label: 'Candidate Lead: Sutherland’s Hamilton Directory (1867–68, p. 182 — Benj. Jones, East Market St., Archive.org)', url: 'https://archive.org/download/186768SutherlandsHamiltonCityDirectory/page/n222.jpg' },
        { label: 'Ward Boundary Lead: Sutherland’s Hamilton Directory (1870, p. 25 — St. Mary’s vs. St. Lawrence Wards, Archive.org)', url: 'https://archive.org/download/1870SutherlandsHamiltonCityDirectory/page/n27.jpg' },
        { label: 'Address Control: Sutherland’s Hamilton Directory (1870, p. 105 — Catharine St. N., Stable at 20 vs. Packer at 16, Archive.org)', url: 'https://archive.org/download/1870SutherlandsHamiltonCityDirectory/page/n103.jpg' },
        { label: 'Address Check Lead: Sutherland’s Hamilton Directory (1870, p. 274 — 41 Vine William Cook & 71 Vine Louis Jones, Archive.org)', url: 'https://archive.org/download/1870SutherlandsHamiltonCityDirectory/page/n274.jpg' },
        { label: 'Candidate Lead: Sutherland’s Hamilton Directory (1870, p. 419 — Carpenter Benjamin Jones 44 Kelly & Hat Finisher Frederick V. Jones 41 Vine, Archive.org)', url: 'https://archive.org/download/1870SutherlandsHamiltonCityDirectory/page/n419.jpg' },
        { label: '1871 Census of Canada — St. Lawrence Ward, Hamilton, ON (Schedule 1 Full Key Frame d-2 p. 21, LAC C-9927)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396295_00509.jpg' },
        { label: '1871 Census of Canada — Hamilton d-2 Schedule 3 p. 4 Line 16 (Ref. 21/1, Real Estate & Vehicles, LAC C-9927)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396295_00549.jpg' },
        { label: '1871 Census of Canada — Hamilton d-2 Schedule 4 p. 4 Line 16 (Ref. 21/1, Tenant "T", LAC C-9927)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396295_00559.jpg' },
        { label: '1871 Census of Canada — Hamilton d-2 Schedule 5 p. 4 Line 16 (Ref. 21/1, Livestock Dashes, LAC C-9927)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396295_00569.jpg' },
        { label: 'Census Instructions: Canada Dept. of Agriculture 1871 Manual (pp. 25–28 — Schedule Linking & O/T/E Tenure Codes)', url: 'https://publications.gc.ca/collections/collection_2016/statcan/CS98-1871I-eng.pdf#page=27' },
        { label: 'Street Cross-Reference: Sutherland’s Hamilton Directory (1871–72, p. 89 — Ben Jones, Carpenter, 134 West Ave. N., Archive.org)', url: 'https://archive.org/download/187172SutherlandsHamiltonCityDirectory/page/n162.jpg' },
        { label: 'Address Check Lead: Sutherland’s Hamilton Directory (1871–72, p. 85 — Painter William Cook at 41 Vine, Archive.org)', url: 'https://archive.org/download/187172SutherlandsHamiltonCityDirectory/page/n158.jpg' },
        { label: 'Livery Comparison Lead: Sutherland’s Hamilton Directory (1871–72, p. 21 — Catharine St. N., 20 John Temple & Co. Livery, Archive.org)', url: 'https://archive.org/download/187172SutherlandsHamiltonCityDirectory/page/n94.jpg' },
        { label: 'Collateral Livery Comparison: 1871 Census Hamilton d-1 Schedule 1 (John Temple 40, Liveryman, Ref. 25/1, LAC C-9927)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396295_00393.jpg' },
        { label: 'Collateral Livery Comparison: 1871 Census Hamilton d-1 Schedule 3 (John Temple — 25 Carriages/Sleighs, LAC C-9927)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396295_00439.jpg' },
        { label: 'Collateral Livery Comparison: 1871 Census Hamilton d-1 Schedule 4 (John Temple — Owner "O", LAC C-9927)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396295_00451.jpg' },
        { label: 'Collateral Livery Comparison: 1871 Census Hamilton d-1 Schedule 5 (John Temple — 12 Horses & 1 Cow, LAC C-9927)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396295_00463.jpg' },
        { label: 'Ontario Marriage Register — Daughter Rachel Isabella Jones & Andrew Moag (Aug. 22, 1871, Hamilton)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_4-0512' },
        { label: 'Ontario Marriage Register #002782 — Probable Daughter Louise Horsburgh & Richard O. Brooks (Feb. 22, 1882, Windsor)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_39-0659' },
        { label: 'Ontario Marriage Register #003015 — Son John M. Jones (Feb. 10, 1883, Windsor)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_42-1209' },
        { label: 'Michigan Certificate of Death of Daughter Isobelle Rachel Moag (Aug. 25, 1930, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Address Check Lead: Cherrier & Kirwin Hamilton Directory (1872–73, p. 56 — 44 Kelly After Benjamin: Johnston, Shoemaker, Archive.org)', url: 'https://archive.org/download/187273CherrierHamiltonCityDirectory/page/n49.jpg' },
        { label: 'Address Check Lead: Cherrier & Kirwin Hamilton Directory (1872–73, p. 92 — 134 West Ave. N. After Benjamin: Samuel H. Harman, Tailor, Archive.org)', url: 'https://archive.org/download/187273CherrierHamiltonCityDirectory/page/n85.jpg' },
        { label: 'Collateral Hatter Lead: Cherrier & Kirwin Hamilton Directory (1872–73, p. 45 — Frederick Jones, Hatter, 101 Hughson N., Archive.org)', url: 'https://archive.org/download/187273CherrierHamiltonCityDirectory/page/n38.jpg' },
        { label: 'Collateral Hatter Lead: Cherrier & Kirwin Hamilton Directory (1872–73, p. 151 — Frederick Jones, 101 Hughson N. & 44 Kelly Johnston, Archive.org)', url: 'https://archive.org/download/187273CherrierHamiltonCityDirectory/page/n146.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1877–78, p. 94 — F V Jones, Hatter, 43 Market, Archive.org)', url: 'https://archive.org/download/187778IrwinsHamiltonCityDirectory/page/n100.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1878–79, p. 103 — Fred V Jones, Hatter, 43 Market, Archive.org)', url: 'https://archive.org/download/187879IrwinsHamiltonCityDirectory/page/n105.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1878–79, p. 290 — F V Jones, Hatter, 43 Market Street List, Archive.org)', url: 'https://archive.org/download/187879IrwinsHamiltonCityDirectory/page/n290.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1879–80, p. 109 — F N Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/187980IrwinsHamiltonCityDirectory/page/n112.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1879–80, p. 328 — F N Jones, 127 Wellington N. Street List, Archive.org)', url: 'https://archive.org/download/187980IrwinsHamiltonCityDirectory/page/n331.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1880–81, p. 104 — F B Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/188081IrwinsHamiltonCityDirectory/page/n105.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1880–81, p. 316 — F N Jones, 127 Wellington N. & Separate Felt Hat Works, Archive.org)', url: 'https://archive.org/download/188081IrwinsHamiltonCityDirectory/page/n317.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1881–82, p. 98 — F V Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/188182IrwinsHamiltonCityDirectory/page/n103.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1881–82, p. 315 — F N Jones, 127 Wellington N. Street List, Archive.org)', url: 'https://archive.org/download/188182IrwinsHamiltonCityDirectory/page/n316.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1882–83, p. 103 — Frederick Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/188283IrwinsHamiltonCityDirectory/page/n106.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1882–83, p. 328 — F N Jones, 127 Wellington N. Street List, Archive.org)', url: 'https://archive.org/download/188283IrwinsHamiltonCityDirectory/page/n333.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1883–84, p. 108 — Fred N Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/188384IrwinsHamiltonCityDirectory/page/n101.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1883–84, p. 342 — F N Jones, 127 Wellington N. Street List, Archive.org)', url: 'https://archive.org/download/188384IrwinsHamiltonCityDirectory/page/n331.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1885–86, p. 108 — F V Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/188586IrwinsHamiltonCityDirectory/page/n107.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1885–86, p. 344 — F V Jones, 127 Wellington N. Street List, Archive.org)', url: 'https://archive.org/download/188586IrwinsHamiltonCityDirectory/page/n345.jpg' },
        { label: 'Address Comparison Lead: Irwin’s Hamilton Directory (1887–88, p. 381 — 127 Wellington N., Mrs. Warren Davis, Archive.org)', url: 'https://archive.org/download/188788IrwinsHamiltonCityDirectory/page/n368.jpg' },
        { label: 'Census Locator: 1881 Hamilton Ward 6 Dist. 149 Div. F1 Guide Card (pp. 1–91, LAC C-13257)', url: 'https://data2.collectionscanada.gc.ca/e/e328/e008190449.jpg' },
        { label: 'Census Locator: 1881 Hamilton Ward 6 Dist. 149 Div. F2 Guide Card (pp. 1–89, LAC C-13257)', url: 'https://data2.collectionscanada.gc.ca/e/e328/e008190495.jpg' },
        { label: 'Census Locator: 1881 Hamilton Ward 6 Dist. 149 Div. F3 Guide Card (pp. 1–63, LAC C-13257)', url: 'https://data2.collectionscanada.gc.ca/e/e328/e008190540.jpg' },
        { label: 'Collateral Hatter Lead: 1881 Census Hamilton Ward 7 G1 p. 37 — Fred V. Jones (36, Welsh, Prim. Meth., Hatter) & Family 208 (LAC C-13257)', url: 'https://data2.collectionscanada.gc.ca/e/e328/e008190588.jpg' },
        { label: 'Neighbor Alignment Lead: 1881 Census Hamilton Ward 7 G1 pp. 35–36 — Wellington N. Neighbors Truscott, McLaren, Chiswell & Roland (LAC C-13257)', url: 'https://data2.collectionscanada.gc.ca/e/e328/e008190590.jpg' },
        { label: 'Register Locator: Irwin’s Hamilton Directory (1881–82, p. 235 — Primitive Methodist Church Beside 74 Hughson N., Rev. Jas. Goodman, Archive.org)', url: 'https://archive.org/download/188182IrwinsHamiltonCityDirectory/page/n238.jpg' },
        { label: 'Register Locator: Irwin’s Hamilton Directory (1883–84, p. 164 — Primitive Methodist Church, Rev. James Goodman, Cor. Gore & Hughson, Archive.org)', url: 'https://archive.org/download/188384IrwinsHamiltonCityDirectory/page/n155.jpg' },
        { label: 'Collateral Witness Lead: 1881 Census Windsor M1 p. 45 — Charles Jones (31, Tailor, U.S., Cath.) & Charlot, Fam. 242 w/ Elberg & Mabel (LAC C-13281)', url: 'https://data2.collectionscanada.gc.ca/e/e329/e008208634.jpg' },
        { label: 'Collateral Lead: Ontario Death #026882 — Sarah Louise Brooks (Sept. 6, 1946, Windsor; Parent Conflict "Phillip Jones")', url: 'https://www.ancestry.com/imageviewer/collections/8946/images/47659_302022005561_2209-00392' }
      ]
    },
    {
      id: 'phoebe-phillips-wales',
      nextLookups: [
        "Search Canadian Baptist Archives (James St. / Park St. Jan. 7, 1844 founding list, minutes 1843–78, dismissals & John St. letters 1843–65), Gore District marriages from 1842, Hamilton Spectator / Journal & Express indexes for Phebe (Phillips) Jones’s Welsh origin, marriage, and death before 1871; check Wentworth & adjacent marriage registers (1868–72) for hatter Frederick (V./N.) Jones & Margaret plus civil & Primitive Methodist registers (Gore & Hughson, Rev. James Goodman) for William A. (~1871–72) and Edward (~Sept. 1880) before linking Ward 7 family 208 to Jan. 1852 son Frederick; and check 1876–78 Ontario births & Essex/Wayne records under Elberg/Horsburgh with Mabel."
      ],
      name: 'Phoebe (Phillips) Jones',
      maidenName: 'Phillips',
      nicknames: ['Phebe Jones', 'Phebe Phillips'],
      dates: 'c. 1820 – bef. 1871',
      birthYear: 1820,
      birthPlace: 'Wales',
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Mother of Rachel Isabella (Jones) Moag & John M. Jones — enumerated in Jan. 1852 Hamilton & named in 1871, 1883 & 1930 records',
      summary:
        'Independently documented in four records: the January 1852 Hamilton St. Lawrence Ward census ("Phebe Jones," age 32 next birthday, married to Welsh Baptist livery stable keeper Benjamin Jones, with five children including John M. and Rachel), daughter Rachel Isabella’s August 22, 1871 Hamilton marriage ("Benjamin & Phebe Jones"), Hamilton-born son John M. Jones’s February 10, 1883 Windsor marriage ("Benjamin Jones & Phoebe Phillips"), and Isobelle’s 1930 Detroit death certificate (reporting birthplace Wales). Benjamin’s widowed status in the 1871 Hamilton census places her death before 1871.',
      tidbits: [
        {
          title: 'Jan. 1852 Hamilton Household Return ("Phebe Jones", Age 32)',
          text: 'Enumerated on stamped p. 313 of the Jan. 1852 Hamilton St. Lawrence Ward census as married wife Phebe Jones (age 32 next birthday; birthplace/religion blank on line 2 below Benjamin’s "Wales / Baptist") in a 9-person livery-stable household with five children (Frederick 9, William A. 7, John M. 5, Charles B. 3, Rachel 2). As on Benjamin’s profile, Rachel’s age 2 in Jan. 1852 conflicts with Isobelle’s Aug. 1852 death-certificate birth date and remains unresolved.',
          confidence: 'verified'
        },
        {
          title: 'Maiden Surname "Phillips" Verified in 1883 Marriage; 1882 & 1946 Windsor Records for Louise Brooks',
          text: 'Whereas Rachel Isabella’s 1871 Hamilton marriage and widow Louise Horsburgh’s Feb. 22, 1882 Windsor marriage to Richard O. Brooks (#002782, witnesses Charles B. & Charlotte Jones) enter only "Phebe/Phoebe Jones," Hamilton-born Baptist John M. Jones’s Feb. 10, 1883 Windsor marriage (#003015) explicitly names "Benjamin Jones & Phoebe Phillips" — confirming her maiden surname 47 years before Isobelle’s 1930 death certificate. Collateral Sept. 6, 1946 Ontario death #026882 for Windsor resident Sarah Louise Brooks (signed by daughter Florence L. Totten) likewise names "Phoebe Phillips" of Wales while conflicting on the father’s name ("Phillip Jones" vs. Benjamin in 1882).',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Jan. 1852 Hamilton census (e002380410) leaves Phebe’s birthplace/religion blank on line 2 and gives no maiden surname or relationship column; her Welsh birthplace rests on 1861/1930 (and collateral 1891/1946 Brooks) records and her maiden name Phillips on son John M.’s 1883 Windsor marriage, Isobelle’s 1930 death certificate, and collateral Sarah Louise Brooks’s 1946 Windsor death (#026882, which conflicts on father "Phillip Jones"). Hamilton parish & candidate leads (no membership or kinship proved): 1853 (p. 35) & 1856 (p. 9) Hamilton directories distinguish the Baptist Church at 26 John St. (pastor George Duncan, same block cross-streets as the Catharine St. livery; separate from Park St. pastor Alfred Booker, Wesley Chapel 31 John, and Primitive Methodist 60 John); Sutherland’s 1870 directory (p. 419) lists carpenter Benjamin Jones (44 Kelly) alongside hat finisher Frederick V. Jones (41 Vine — check parents before linking to Jan. 1852 son Frederick). Collateral hatter leads (1872–87 Hamilton directories & 1881 Ward 6 C-13257 F1–F3 census guide cards — neither parents, age, nor kinship proved; do NOT normalize printed initials): Cherrier 1872–73 (pp. 45, 151: Frederick Jones, hatter, 101 Hughson N.), Irwin 1877–79 (43 Market: F V / Fred V), and Irwin 1879–86 (127 Wellington N., rotating printed initials F N, F B, F V, Frederick & Fred N; replaced by Mrs. Warren Davis in 1887–88 p. 381; Canada felt hat works listed separately on 1880–81 p. 316; 1881 Dist. 149 F1–F3 guide cards e008190449/495/540 mark west-side Wellington N., while full 1881 screening located the sole adult Fred/Frederick Jones in Ward 7 Div. 1 (G1 p. 37, C-13257 e008190588, family 208, lines 7–13): Fred V. Jones (36, Ontario, Primitive Methodist, Welsh, col. 14 "Hatter" despite blank TCP transcription; faint initial), wife Margaret (35, English), and children William A. (9), Elizabeth (7), Frederick (5), Jane [indexed June] (2), and Edward (7/12, Sep), aligned via preceding pp. 35–36 neighbors Truscott/McLaren/Chiswell/Roland (e008190590) to 113–127 Wellington N. (no parents or street number stated); Primitive Methodist Church locators appear in Irwin 1881–82 p. 235 (n238, beside 74 Hughson N., Rev. Jas. Goodman) and 1883–84 p. 164 (n155, cor. Gore & Hughson, Rev. James Goodman — note 1880 merger & possible carryover; no Jones membership stated). Windsor 1881 M1 p. 45 (C-13281 e008208634, family 242, lines 6–9) lists tailor Charles Jones (31, U States, Catholic, Welsh) & Charlot (24, U States, Methodist, German) matching 1882 Brooks witness names without a B. initial and conflicting with 1861 Upper Canada C. B., alongside difficult lines indexed widowed male Lonnie Elberg (25, Ontario, Welsh) & Mabel (4) — preserve all conflicts with no identification of Louisa or parents). Preserve the unresolved Jan. 1852 Rachel (age 2) vs. Aug. 23, 1852 birth discrepancy and the open 1871 carpenter link.',
      dnaLinks: ['dna-wales'],
      documents: [
        doc('benjaminJonesCensus1852'),
        doc('andrewMoagMarriage1871'),
        doc('louiseHorsburghBrooksMarriage1882'),
        doc('benjaminJonesSonMarriage1883'),
        doc('isobelleMoagDeath1930')
      ],
      sources: [
        { label: '1851 Census of Canada West (Jan. 1852) — Hamilton, St. Lawrence Ward, stamped p. 313 (LAC C-11768)', url: 'https://data2.collectionscanada.gc.ca/e/e096/e002380410.jpg' },
        { label: 'Church Locator: City of Hamilton Directory (1853, p. 35 — Three Distinct John St. Churches incl. 26 John Baptist, Archive.org)', url: 'https://archive.org/download/1853HamiltonAndDundasCityDirectory/page/n64.jpg' },
        { label: 'Church Locator: Shepard’s Hamilton Directory (1856, p. 9 — Baptist Pastors Alfred Booker & George Duncan, Archive.org)', url: 'https://archive.org/download/1856ShepardsHamiltonCityDirectory/page/n12.jpg' },
        { label: 'Candidate Lead: Sutherland’s Hamilton Directory (1870, p. 419 — Benjamin Jones 44 Kelly & Frederick V. Jones 41 Vine, Archive.org)', url: 'https://archive.org/download/1870SutherlandsHamiltonCityDirectory/page/n419.jpg' },
        { label: 'Ontario Marriage Register — Daughter Rachel Isabella Jones & Andrew Moag (Aug. 22, 1871, Hamilton)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_4-0512' },
        { label: 'Ontario Marriage Register #002782 — Probable Daughter Louise Horsburgh & Richard O. Brooks (Feb. 22, 1882, Windsor)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_39-0659' },
        { label: 'Ontario Marriage Register #003015 — Son John M. Jones Naming Phoebe Phillips (Feb. 10, 1883, Windsor)', url: 'https://www.ancestry.com/imageviewer/collections/7921/images/ONMS932_42-1209' },
        { label: 'Michigan Certificate of Death of Daughter Isobelle Rachel Moag (Aug. 25, 1930, Detroit)', url: 'https://www.ancestry.com/' },
        { label: 'Collateral Hatter Lead: Cherrier & Kirwin Hamilton Directory (1872–73, p. 45 — Frederick Jones, Hatter, 101 Hughson N., Archive.org)', url: 'https://archive.org/download/187273CherrierHamiltonCityDirectory/page/n38.jpg' },
        { label: 'Collateral Hatter Lead: Cherrier & Kirwin Hamilton Directory (1872–73, p. 151 — Frederick Jones, 101 Hughson N., Archive.org)', url: 'https://archive.org/download/187273CherrierHamiltonCityDirectory/page/n146.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1877–78, p. 94 — F V Jones, Hatter, 43 Market, Archive.org)', url: 'https://archive.org/download/187778IrwinsHamiltonCityDirectory/page/n100.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1878–79, p. 103 — Fred V Jones, Hatter, 43 Market, Archive.org)', url: 'https://archive.org/download/187879IrwinsHamiltonCityDirectory/page/n105.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1878–79, p. 290 — F V Jones, Hatter, 43 Market Street List, Archive.org)', url: 'https://archive.org/download/187879IrwinsHamiltonCityDirectory/page/n290.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1879–80, p. 109 — F N Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/187980IrwinsHamiltonCityDirectory/page/n112.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1879–80, p. 328 — F N Jones, 127 Wellington N. Street List, Archive.org)', url: 'https://archive.org/download/187980IrwinsHamiltonCityDirectory/page/n331.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1880–81, p. 104 — F B Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/188081IrwinsHamiltonCityDirectory/page/n105.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1880–81, p. 316 — F N Jones, 127 Wellington N. & Separate Felt Hat Works, Archive.org)', url: 'https://archive.org/download/188081IrwinsHamiltonCityDirectory/page/n317.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1881–82, p. 98 — F V Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/188182IrwinsHamiltonCityDirectory/page/n103.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1881–82, p. 315 — F N Jones, 127 Wellington N. Street List, Archive.org)', url: 'https://archive.org/download/188182IrwinsHamiltonCityDirectory/page/n316.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1882–83, p. 103 — Frederick Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/188283IrwinsHamiltonCityDirectory/page/n106.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1882–83, p. 328 — F N Jones, 127 Wellington N. Street List, Archive.org)', url: 'https://archive.org/download/188283IrwinsHamiltonCityDirectory/page/n333.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1883–84, p. 108 — Fred N Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/188384IrwinsHamiltonCityDirectory/page/n101.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1883–84, p. 342 — F N Jones, 127 Wellington N. Street List, Archive.org)', url: 'https://archive.org/download/188384IrwinsHamiltonCityDirectory/page/n331.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1885–86, p. 108 — F V Jones, Hatter, 127 Wellington N., Archive.org)', url: 'https://archive.org/download/188586IrwinsHamiltonCityDirectory/page/n107.jpg' },
        { label: 'Collateral Hatter Lead: Irwin’s Hamilton Directory (1885–86, p. 344 — F V Jones, 127 Wellington N. Street List, Archive.org)', url: 'https://archive.org/download/188586IrwinsHamiltonCityDirectory/page/n345.jpg' },
        { label: 'Address Comparison Lead: Irwin’s Hamilton Directory (1887–88, p. 381 — 127 Wellington N., Mrs. Warren Davis, Archive.org)', url: 'https://archive.org/download/188788IrwinsHamiltonCityDirectory/page/n368.jpg' },
        { label: 'Census Locator: 1881 Hamilton Ward 6 Dist. 149 Div. F1 Guide Card (pp. 1–91, LAC C-13257)', url: 'https://data2.collectionscanada.gc.ca/e/e328/e008190449.jpg' },
        { label: 'Census Locator: 1881 Hamilton Ward 6 Dist. 149 Div. F2 Guide Card (pp. 1–89, LAC C-13257)', url: 'https://data2.collectionscanada.gc.ca/e/e328/e008190495.jpg' },
        { label: 'Census Locator: 1881 Hamilton Ward 6 Dist. 149 Div. F3 Guide Card (pp. 1–63, LAC C-13257)', url: 'https://data2.collectionscanada.gc.ca/e/e328/e008190540.jpg' },
        { label: 'Collateral Hatter Lead: 1881 Census Hamilton Ward 7 G1 p. 37 — Fred V. Jones (36, Welsh, Prim. Meth., Hatter) & Family 208 (LAC C-13257)', url: 'https://data2.collectionscanada.gc.ca/e/e328/e008190588.jpg' },
        { label: 'Neighbor Alignment Lead: 1881 Census Hamilton Ward 7 G1 pp. 35–36 — Wellington N. Neighbors Truscott, McLaren, Chiswell & Roland (LAC C-13257)', url: 'https://data2.collectionscanada.gc.ca/e/e328/e008190590.jpg' },
        { label: 'Register Locator: Irwin’s Hamilton Directory (1881–82, p. 235 — Primitive Methodist Church Beside 74 Hughson N., Rev. Jas. Goodman, Archive.org)', url: 'https://archive.org/download/188182IrwinsHamiltonCityDirectory/page/n238.jpg' },
        { label: 'Register Locator: Irwin’s Hamilton Directory (1883–84, p. 164 — Primitive Methodist Church, Rev. James Goodman, Cor. Gore & Hughson, Archive.org)', url: 'https://archive.org/download/188384IrwinsHamiltonCityDirectory/page/n155.jpg' },
        { label: 'Collateral Witness Lead: 1881 Census Windsor M1 p. 45 — Charles Jones (31, Tailor, U.S., Cath.) & Charlot, Fam. 242 w/ Elberg & Mabel (LAC C-13281)', url: 'https://data2.collectionscanada.gc.ca/e/e329/e008208634.jpg' },
        { label: 'Collateral Lead: Ontario Death #026882 — Sarah Louise Brooks Naming Phoebe Phillips, Wales (Sept. 6, 1946, Windsor; Father Conflict)', url: 'https://www.ancestry.com/imageviewer/collections/8946/images/47659_302022005561_2209-00392' }
      ]
    },
    {
      id: 'thomas-clancy',
      name: 'Thomas Clancy',
      dates: 'fl. 1842',
      birthYear: 1815,
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Father of John Clancy — named on both 1867 Maidstone parish & tabular marriage registers',
      summary:
        'Father of Detroit wood dealer and carpenter John T. Clancy (c. 1842–1906) and husband of Ann Dolan. Documented on both the original Paroisse Ste-Marie narrative register (Fr. Jas. Scanlan) and the tabular marriage register in Maidstone, Essex County, Ontario (Feb. 5, 1867).',
      tidbits: [],
      chartNotes:
        'Unlikely & unconfirmed Michigan namesake leads (NO connection proved to Ann Dolan or John of Detroit; nothing locates Thomas in Michigan): (1) Wayne County Deputy Thomas Clancy (killed May 5, 1860; Mar. 2025 End-of-Watch list p. 9; linked by transcriber to Detroit Ward 8 mortality entry for butcher Thomas Clanchy, age 33) lacks any Ann Dolan connection and at age 33 in 1860 would be improbably young to father John around 1842; (2) Sept. 24, 1880 Augusta, Washtenaw Co. namesake cluster (do NOT silently reconcile spelling, age, or relative date): Michigan GENDIS #163368 (ledger p. 205 no. 116) indexes widowed laborer Thomas Clancy, age 80, dying Sept. 24, 1880 in Augusta ("Result of Runaway"; birthplace/parents unknown); Ann Arbor Argus Oct. 1, 1880 (issue 40 leaf 3 col. 7, York/Milan) reports an older man named Clancy northeast of Milan dying from a suspected skull fracture after a runaway team (distinct from Robert Way above); and Ann Arbor Argus Oct. 8, 1880 (issue 41 leaf 3 foot of col. 6, Died) prints "GLANCY.—In Augusta, on the 24th inst., Thos. Glancy, aged 72 years" ("24th inst." cannot literally mean Oct. 24 in an Oct. 8 paper); (3) 1880 Augusta census comparison (June 22, 1880, ED 226 p. 34 dw. 239 fam. 245, T9 r608 n552) lists Canadian-born farmer Tomas Craney (29) and widowed/divorced father Tomas Crany/Crane (69, line 30) — keep strictly separate on surname and lack of link to the runaway or Ann Dolan (1870 roll 708 & 1880 roll 609 York, Washtenaw Co. screens likewise found no elderly Thomas Clancy; 1870 York p. 30 John 27 looks closer to Crainy). (4) Unlinked Canada East namesake petition (poor candidate — do NOT attribute to John’s father): Upper Canada / Province of Canada land index cards (LAC C-10814 f4365–4366), Sept. 6, 1847 Land Book D p. 233 (C-108 f316, C 73), and RG 1 L 3 Vol. 135 C 4/73 (LAC C-1735 f864–865 petition dated June 30, 1846, f877 May 8, 1847 survey plan certified by D. B. Papineau spelling "Thos Clancey" on 147½ acres across lots 8–10 Range III, and f899 July 19, 1845 "True Copy" notice to Finlay/George Fisher) belong to Thomas Patrick Clancy Esq. of Hemmingford, Canada East (Quebec), who stated he emigrated from Ireland in 1822 and settled at Hemmingford in 1823 — two decades before the Detroit groom’s c. 1842 Irish birth, with no link to Ann Dolan or Essex County and unauthenticated clerk-hand signature.',
      nextLookups: [
        'Inspect original Washtenaw County death ledger p. 205 no. 116 (Sept. 24, 1880, Augusta), township return, and any probate/inquest under both Clancy and Glancy (plus neighboring York) to rule in or out the Augusta namesake, and check Boston (M265 r41), Philadelphia (M360 r22), and supplemental (M334 r28) arrival indexes for Clan- alongside Irish parish origins for Thomas Clancy & Ann Dolan.'
      ],
      dnaLinks: ['journey-munster', 'dna-munster'],
      documents: [
        doc('clancyMcFarlaneMarriage1867'),
        doc('clancyMcFarlaneParish1867')
      ],
      sources: [
        { label: 'Paroisse Ste-Marie (Maidstone, ON) — Original Parish Marriage Entry (Feb. 5, 1867, Drouin Image 150)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180150' },
        { label: 'Ontario Catholic Marriage Register — Son John Clancy (Feb. 5, 1867, Maidstone)', url: 'https://www.ancestry.com/' },
        { label: 'Probable Namesake Lead: Canada Land Petitions RG 1 L 3 Vol. 135 C 4/73 — Thomas Patrick Clancy Esq. of Hemmingford, Imm. 1822 (First Leaf, LAC C-1735 f864)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-1735/jpg/c-1735-00864.jpg' },
        { label: 'Probable Namesake Lead: Hemmingford Petition Final Leaf — Dated June 30, 1846, "Thomas P. Clancy" Hand Unauthenticated (LAC C-1735 f865)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-1735/jpg/c-1735-00865.jpg' },
        { label: 'Probable Namesake Lead: Hemmingford Survey Plan — "Thos Clancey" & Fisher Lots 8–10 Range III, 147½ Acres (May 8, 1847, LAC C-1735 f877)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-1735/jpg/c-1735-00877.jpg' },
        { label: 'Probable Namesake Lead: Hemmingford Notice to Fisher Representatives — July 19, 1845 "True Copy" (LAC C-1735 f899)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-1735/jpg/c-1735-00899.jpg' },
        { label: 'Clerical Index Locator: Thomas P. Clancy, Land Book D p. 233 (1847–48, LAC C-10814 f4365)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0125q82mf58/full/full/0/default.jpg' },
        { label: 'Clerical Index Locator: Thomas Patrick Clancy, Hemmingford, 1847 Petition Card C 4/73 (LAC C-10814 f4366)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0w950g50441/full/full/0/default.jpg' },
        { label: 'Geographic Comparison Lead: Province of Canada Land Book D p. 233 — Sept. 6, 1847 Minute C 73, Hemmingford C.E. (LAC C-108 f316)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0s17sn1gp65/full/full/0/default.jpg' },
        { label: 'Unlikely Namesake Lead: Wayne Co. Deputy Thomas Clancy (May 5, 1860, End-of-Watch List p. 9)', url: 'https://irp.cdn-website.com/cea07305/files/uploaded/End-of-Watch_List_for_the_Web_March_2025_UPDATED.pdf#page=9' },
        { label: 'Unconfirmed Namesake Lead: Michigan GENDIS #163368 — Thomas Clancy, 80, Widowed Laborer, Runaway (Sept. 24, 1880, Augusta, Washtenaw Co.)', url: 'https://vitalstats.michigan.gov/osr/gendisx/scripts/individual.asp?UniqueID=163368' },
        { label: 'Unconfirmed Namesake Lead: Ann Arbor Argus (Oct. 1, 1880, leaf 3 col. 7 — Older Man "Clancy" NE of Milan Runaway Accident, AADL)', url: 'https://aadl.org/files/documents/pdf/aa_argus/aa_argus_18801001.pdf#page=3' },
        { label: 'Unconfirmed Namesake Lead: Ann Arbor Argus (Oct. 8, 1880, leaf 3 col. 6 — "Thos. Glancy, aged 72", Augusta, 24th inst., AADL)', url: 'https://aadl.org/files/documents/pdf/aa_argus/aa_argus_18801008.pdf#page=3' },
        { label: 'Census Comparison (Separate Surname): 1880 U.S. Census Augusta, Washtenaw Co., ED 226 p. 34 — Tomas Craney (29) & Father Tomas Crany (69) (T9 r608 n552, Archive.org)', url: 'https://archive.org/download/10thcensus0608unit/page/n552.jpg' }
      ]
    },
    {
      id: 'ann-dolan-clancy',
      name: 'Ann (Dolan) Clancy',
      maidenName: 'Dolan',
      dates: 'fl. 1842',
      birthYear: 1818,
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Mother of John Clancy — named on both 1867 Maidstone marriage registers',
      summary:
        'Wife of Thomas Clancy and mother of John T. Clancy (c. 1842–1906). Proven by both the original Ste-Marie narrative entry and tabular Catholic marriage register of Maidstone, Essex County, Ontario (Feb. 5, 1867).',
      tidbits: [],
      chartNotes:
        'Unconfirmed Detroit & Maidstone namesake comparisons (NO link to Ann Dolan proved): (1) Johnston’s 1861 Detroit City Directory (p. 133, lower right) lists an Anne Clancy on Second Street (number reads 130 or 180; compare later Mrs. George at 130 Second, and distinguish butcher John Clancy at 270 Michigan Ave. W.); supplies neither husband’s name nor maiden surname Dolan. (2) 1871 Maidstone census p. 21 lines 16–20 (LAC C-9890 f167, altered family nos. 77/78) lists Irish-born Hugh Dollan (73) & Mary (63) directly next to John Renaud (26) & Bridget (26) — paralleling the May 14, 1867 Ste-Marie marriage of Bridget Dolan (parents Hugh Dolan & Mary McHugh, witnesses Peter & Ann McHugh), with zero demonstrated kinship to Ann Dolan and no maiden names on the census (Upper Canada Land Index C-10817 likewise found no Ann Dolan).',
      dnaLinks: ['journey-munster', 'dna-munster'],
      documents: [
        doc('clancyMcFarlaneMarriage1867'),
        doc('clancyMcFarlaneParish1867')
      ],
      sources: [
        { label: 'Paroisse Ste-Marie (Maidstone, ON) — Original Parish Marriage Entry (Feb. 5, 1867, Drouin Image 150)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180150' },
        { label: 'Ontario Catholic Marriage Register — Son John Clancy (Feb. 5, 1867, Maidstone)', url: 'https://www.ancestry.com/' },
        { label: 'Comparison Lead: Johnston’s Detroit City Directory (1861, p. 133 — Anne Clancy on Second St., Archive.org)', url: 'https://archive.org/download/johnstonsdetroi00unkngoog/johnstonsdetroi00unkngoog.pdf#page=149' },
        { label: 'Collateral Comparison Lead: 1871 Maidstone Census pp. 20–21 — Hugh & Mary Dollan Adjacent to John & Bridget Renaud (No Link to Ann Proved, LAC C-9890 f167)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396284_00167.jpg' }
      ]
    },
    {
      id: 'john-mcfarlane',
      name: 'John McFarlane',
      dates: 'fl. 1843–1871',
      birthYear: 1815,
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Father of Bridget, Ann, Jane & Hugh McFarlane — verified across 1865, 1867 & 1871 Maidstone parish registers',
      summary:
        'Father of Bridget McPharlin (b. c. 1842), Ann (McFarlane) Clancy (1843–1894), Jane McFarlane (b. c. 1846), and Hugh McFarlane (b. c. 1848), and husband of Mary McHugh. Documented across daughter Bridget’s October 30, 1865 marriage, daughter Ann’s February 5, 1867 marriage, and children Jane’s and Hugh’s 1871 marriages at Paroisse Ste-Marie, Maidstone, Essex County, Ontario.',
      tidbits: [
        {
          title: 'Oct. 30, 1865 Maidstone Marriage of Daughter Bridget (Witnessed by John Clancy)',
          text: 'Paroisse Ste-Marie’s 1858–1903 marriage register (Drouin 3218, probable locator d13p_32180432, second row directly above the 1866 heading — distinct from the June 19, 1866 John and Feb. 5, 1867 Ann rows on the same opening) records the Oct. 30, 1865 marriage of Bridget McPharlin (23, Maidstone, b. Canada), daughter of John McPharlin & Mary McHugh, to Patrick Cogley [tentative reading; does not resemble Dooly] (26, b. Ireland, res. resembles Kenockee, MI), witnessed by future son-in-law John Clancy of Detroit and Anne McPh[...]. Contains no parent autographs and does not state whether the parents attended.',
          confidence: 'verified'
        },
        {
          title: '1871 Maidstone Sibling Marriages & Unconfirmed 1874 Co. Cavan Death Lead',
          text: 'Ste-Marie’s 1871 register records two more children of John McFarlane and Mary McHugh: Jane (25, m. Jan. 17 to 1867 witness Bernard McHugh of Detroit) and Hugh (23, m. Feb. 14 to Mary Barrett). Separately, Ontario civil death #002762 records a Roman Catholic farmer John McPharlin, age 74, born County Cavan, Ireland, dying in Maidstone on July 12, 1874 (informant son John McPharlin); because neither the civil entry nor parish burial names Mary McHugh or Ann, treat the County Cavan origin and 1874 death as a strong lead pending land/probate corroboration.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Unconfirmed Maidstone land, parish, census, farm & press leads (no relationships or maiden names stated): (0) Upper Canada Land Book, RG 1 L 3 Petitions & Patent Plan leads (NO kinship, immigration date, or patent delivery proved; John’s own petition is missing): May 31, 1847 Land Book D (LAC C-108 f268–270, pp. 126–131; indexed C-10826 f3824) lists Mc 59 "John McPharlin, south half of lot 10 on the north side of Talbot Middle road in Maidstone" recommended for patent on payment of Crown fees — however, RG 1 L 3 Vol. 316 Mc Bundle 4 (LAC C-2182 frames 931–932) expressly marks "Missing (Nos 51–100)" (resuming at 101 on f933), explaining why John’s underlying petition/signature is absent there. Companion RG 1 L 3 Vol. 317 (C-2183 index f548, petitions & Apr. 15, 1848 John Weston dockets f715–718, f720–721) and Apr. 15, 1848 Land Book D pp. 507–509 (C-108 f453–454, Montreal Executive Council under Earl of Elgin: Lafontaine, Sullivan, Leslie, Viger & Taché) document three distinct Maidstone McPharlin applicants (all 100 acres, recommended & sworn before Thomas Talbot; formulaic hands unauthenticated): Mc 299 Hugh (Port Talbot Aug. 27, 1846, located 1830; marginal postscript adds "North half" to No. 11 S. Talbot Middle Rd., omitted on Land Book p. 509), Mc 300 Peter Sr. (Aug. 28, 1846, signed "Peter McPharlin seanor", located 1830 on the complementary N½ Lot 10 N. Talbot Middle Rd. — "Senior" does NOT prove parentage), and Mc 301 Patrick (Port Talbot Feb. 16, 1848, located 1831 on S½ Lot 14 S. Talbot Middle Rd. — distinct from Patrick McHugh). Archives of Ontario Patent Plan RG 1-100 I0050834 (Maidstone & Rochester lots 9–15 detail, U. of Toronto; multi-ink administrative annotations, undated) places Peter McPharlin (N½) directly above John McPharlin (S½, surname partly overwritten by bold ink/SDP) on Lot 10 N. of the road, Patrick McHugh on Lot 11 N½ & Peter McHugh on Lot 13 N½, Hugh McPharlin across the road on Lot 11 S. (N½, above Patrick Kelly), and Patrick Mac Pharlin on Lot 14 S. (S½). (1) Ste-Marie baptism & witness checks (Drouin 3218; Institut Drouin inventory MF-Ontario-M-W p. 16 notes overlapping runs on Maidstone 3218 [check burial sequence after images 527/537 for Jan. 1890] and p. 62 on Windsor/L’Assomption de Sandwich 3216 [for Feb. 1852]): June 26, 1853 baptism (probable d13p_32180080) names godparents John & Mary McPharlen (could be younger John or another Mary); Apr. 17, 1866 (d13p_32180432 row 1) pairs witnesses John McFarlane & Catherine Power at Michael Power’s wedding (favoring comparison with younger groom John McFarlane, who wed Michael’s sister Catherine Power June 19, 1866), while May 1, 1866 names John Clancy of Detroit witnessing John McHugh’s wedding; and Feb. 26, 1867 (d13p_32180150 p. 10, facing Ann’s marriage) baptizes Thomas (b. Feb. 22, 1867) to John McFarlane & Catherine [Power?] (matching ages 4 [1871] & 14 [1881], and age 22 when Maidstone farmer Thomas McPharlin reported Mary’s 1890 death — still no stated kinship on the 1890 death entry). (2) 1871 Census of Canada (LAC C-9890, Maidstone, Essex, Schedule 1 p. 17) lists four adjacent "McParlane/McParline" households (HH 62 Hugh & Margaret; HH 63 U.S.-born John ~38, Catherine & Thomas; HH 64 Ireland-born John late 60s, Mary 60 & Ontario-born Elizabeth; HH 65 Feb. newlyweds recorded as John 23 & Mary 20 — do not silently substitute Hugh despite Hugh McFarlane’s Feb. 14, 1871 marriage). Companion Schedules 3/4/5/7 link those four entries to Middle Road Lots 11 & 10 (HH 64 ref. 17/16: 75 acres owned total, 25 acres occupied/improved & 10 pasture on Lot 10, 1 house, 2 barns/stables, 1 carriage/sleigh, 2 carts/wagons, 30 cords firewood; Schedule 5 row "16/17" appears reversed so its livestock/butter are not assigned to 17/16). 1891 Maidstone collateral census screens (Essex North 62, T-6334 — namesake comparisons only): f530 (p. 34, May 5, family 178) separates U.S.-born widower John (55, parents Ireland) & Ontario-born son Thomas (24 — compare 1866 groom & 1890 informant without proving Thomas filed the 1890 death) from John (28, family 177) & widowed Margaret (family 176); f531 (p. 36 line 7) lists domestic Francis McPharlin (15) near John & Jane McHugh (p. 35 family 181); and f556 (p. 85 lines 9–17) lists Peter (78) & Sarah, John (26), James (24), and Patrick (38) & Ellen McPharlin (corrected numbers & absent relationships preclude inferring parents). (3) The 1882 Belden Essex & Kent Atlas (p. 17) locates Middle Road Lot 10 near Luttrell P.O. with Hugh McPharlin south of the road (John not shown); the derivative 1874 Essex County Surrogate Court estate index lists "MCPHARLIN JOHN .. 1874" without file number, will, or heirs; and the Jan. 31, 1890 Amherstburg Echo (p. 5 col. 3) prints an unsigned notice for Mary McPharlin, 84, dying in Maidstone Jan. 17, 1890 as widow of the late John McPharlin (matching the 1890 civil death; no maiden name, children, or John’s death date). (4) Visually verified Essex Record & Amherstburg Echo Maidstone local-office leads (1871–90 — none proves older John Sr.’s officeholding or parentage of John Jr.): Dec. 21, 1871, Jan. 4, 1872 (190 votes) & Jan. 10, 1873 (176 votes) name councillor John/J. McPharlin without suffix, while Jan. 2 & Jan. 9, 1874 (142 votes over T. F. Kane’s 137) explicitly identify the re-elected councillor as "John McPharlin, jr."; post-July-1874 reports confirm a living namesake remained active on council across 1875–76 — nominated Jan. 1, 1875 & topping the Jan. 8, 1875 council poll (218 votes, no suffix), re-nominated Dec. 31, 1875 & elected Jan. 7, 1876 (107 votes; Michael McHugh Sr. 82), moving audit/statute-labor motions on Mar. 17, 1876, June 9, 1876 (May 27 minutes: leases including James & Francis McHugh on N½ Lots 11–12 N.M.R. and John & Patrick McHugh on N½ Lot 13 N.M.R. — no kinship to Mary proved), and Sept. 1, 1876 (July 8 $10 audit-printing payment to John Lewis; Aug. 26 McPharlin motion for John McHugh lease, separate from Taylor/Cada motion concerning Hugh McPharlin on Lots 11 & 14 S.M.R. and ditching between Lots 10 & 11). Separately, Mar. 7, 1873 (p. 3) prints the joint Feb. 8–9, 1873 auditors’ report ($327.95) in type under "Michael McAuliffe and John McPharlin" (no signatures/suffix; repeated Apr. 10, 1874 — count $28.70 once): crucially, Harrison’s 1867 Municipal Manual (pp. 125–126, 129–131, §§169–173, 179–185) and 1873 Ontario statute 36 Vict. c. 48 (pp. 192, 242, §§203–204) barred serving and previous-year councillors from appointment as auditors and required signed declarations deposited with the township clerk within eight days! Finally, the June 20, 1890 Amherstburg Echo (p. 5) notes a May 26 Court of Revision assessment of NE¼ Lot 11 S.M.R. (49 acres) to John J. & Mrs. Margaret McPharlin (separate parcel from Lot 10; no Jr. or succession proved). Note Ann’s Feb. 1867 row on d13p_32180432 appears to give Ireland as birthplace (conflicting with Canada in 1870 Detroit), and LAC reports the 1851 Maidstone census missing.',
      nextLookups: [
        'Pull Ontario Land Registrations / Essex abstract registers (onland.ca) and Crown patents for BOTH halves of Lot 10 north of Talbot Middle Road (John S½ & Peter Sr. N½; Mc 4/51–100 on LAC C-2182 is confirmed missing, so do not re-search C-2182 for John’s petition) — comparing first deeds, dower releases, estate transfers, and signatures — plus the Archives of Ontario 1874 Essex Surrogate Court estate file for John McPharlin and 1871–80 Maidstone assessment rolls (FHL 8481255).',
        'Seek Maidstone Township’s 1873 municipal appointment resolution and the signed auditor declaration deposited with the clerk within eight days (per 1867 Harrison §§181/185; councillors were statutorily ineligible under §169) to identify auditor John McPharlin.',
        'Check overlapping register runs on Drouin Maidstone reel 3218 (burial sequence after images 527/537 for Jan. 1890) and Windsor/L’Assomption reel 3216 (Feb. 1852) per Institut Drouin inventory pp. 16 & 62.'
      ],
      documents: [
        doc('clancyMcFarlaneMarriage1867'),
        doc('clancyMcFarlaneParish1867'),
        doc('johnMcFarlaneChildren1871')
      ],
      sources: [
        { label: 'Land Minute Lead: Upper Canada Land Book (May 31, 1847, pp. 126–127 — Col. Talbot Settlers Heading, LAC C-108 f268)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0zw18k8mn2h/full/full/0/default.jpg' },
        { label: 'Land Minute Lead: Upper Canada Land Book (May 31, 1847, pp. 128–129, Mc 59 — John McPharlin, S½ Lot 10 N. Talbot Middle Rd. Maidstone, LAC C-108 f269)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0v40jt0zw02/full/full/0/default.jpg' },
        { label: 'Land Minute Lead: Upper Canada Land Book (May 31, 1847, pp. 130–131 — Committee Patent Recommendation, LAC C-108 f270)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0qb9v13b38v/full/full/0/default.jpg' },
        { label: 'Land Index Card: John McPharlin, Land Book 1847–48 p. 128 (LAC C-10826 f3824)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc02n4zg7zg46/full/full/0/default.jpg' },
        { label: 'Collateral Land Index Card: Hugh McPharlin, Maidstone 1846, Mc 4/299 (LAC C-10826 f3823)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0696zw2s33g/full/full/0/default.jpg' },
        { label: 'Collateral Land Index Card: Patrick McPharlin, Maidstone 1848, Mc 4/301 (LAC C-10826 f3825)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0xw47q0b55r/full/full/0/default.jpg' },
        { label: 'Collateral Land Index Card: Peter McPharlin Sr., Maidstone 1846, Mc 4/300 (LAC C-10826 f3826)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0t43hx2pd3p/full/full/0/default.jpg' },
        { label: 'Finding Aid: UNB Loyalist Collection — Upper Canada RG 1 L 3 Shelf List (p. 22 — Mc 4 Reels C-2182 Vol. 316 & C-2183 Vols. 316A/317)', url: 'https://loyalist.lib.unb.ca/sites/default/files/Shelf-List_Petitions-Land-Grants-Leases_UC-Executive-Council.pdf#page=22' },
        { label: 'Archival Gap Notice 1: Upper Canada Land Petitions Mc 4, Vol. 316 — "Missing (Nos 51–100)" Covering Mc 59 (LAC C-2182 f931)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2182/jpg/c-2182-00931.jpg' },
        { label: 'Archival Gap Notice 2: Upper Canada Land Petitions Mc 4, Vol. 316 — Second Slip "Mc 4 (51–100) = missing" (LAC C-2182 f932)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2182/jpg/c-2182-00932.jpg' },
        { label: 'Collateral Petition Index: RG 1 L 3 Vol. 317 Mc 4 Rows 299–301 — Hugh, Peter Sr. & Patrick McPharlin (LAC C-2183 f548)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00548.jpg' },
        { label: 'Collateral Petition Lead: Hugh McPharlin, Port Talbot (Aug. 27, 1846, No. 299 — Lot 11 S. N½, LAC C-2183 f715)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00715.jpg' },
        { label: 'Collateral Docket Lead: Hugh McPharlin, Talbot Settler Approved Apr. 15, 1848 (No. 299, LAC C-2183 f716)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00716.jpg' },
        { label: 'Collateral Petition Lead: Peter McPharlin Sr., Port Talbot (Aug. 28, 1846, No. 300 — N½ Lot 10 N., LAC C-2183 f717)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00717.jpg' },
        { label: 'Collateral Docket Lead: Peter McPharlin Sr., Talbot Settler Approved Apr. 15, 1848 (No. 300, LAC C-2183 f718)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00718.jpg' },
        { label: 'Collateral Petition Lead: Patrick McPharlin, Port Talbot (Feb. 16, 1848, No. 301 — S½ Lot 14 S., LAC C-2183 f720)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00720.jpg' },
        { label: 'Collateral Docket Lead: Patrick McPharlin, Talbot Settler Approved Apr. 15, 1848 (No. 301, LAC C-2183 f721)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00721.jpg' },
        { label: 'Land Minute Lead: Province of Canada Land Book D (Apr. 15, 1848, p. 507 — Talbot Settlers Opening, LAC C-108 f453)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc02r3nw0rk7f/full/full/0/default.jpg' },
        { label: 'Land Minute Lead: Province of Canada Land Book D (Apr. 15, 1848, pp. 508–509 — Mc 299–301 Hugh, Peter Sr. & Patrick McPharlin, LAC C-108 f454)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0z02z33486j/full/full/0/default.jpg' },
        { label: 'Patent Plan Lead: Maidstone & Rochester Townships Lots 9–15 Detail — Peter & John McPharlin (Lot 10 N.), Hugh (11 S.), Patrick (14 S.) & McHughs (AO RG 1-100 I0050834, U. of Toronto)', url: 'https://maps.library.utoronto.ca/datapub/Ontario/PatentPlans/Originals_not_georeferenced/Patent%20Plan%20Images%20-%20I0050000%20-%20I0050999/I0050834.tif' },
        { label: 'Paroisse Ste-Marie (Maidstone, ON) — Daughter Bridget’s Marriage Naming John McPharlin & Mary McHugh (Oct. 30, 1865, Drouin 3218, probable d13p_32180432)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180432' },
        { label: 'Paroisse Ste-Marie (Maidstone, ON) — Daughter Ann’s Parish Marriage Entry & Facing Feb. 26, 1867 Thomas Baptism (Drouin Image 150)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180150' },
        { label: 'Paroisse Ste-Marie (Maidstone, ON) — 1871 Marriages of Children Jane & Hugh McFarlane (Drouin Image 433)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180433' },
        { label: 'Register Locator: Institut Drouin Ontario M–W Microfilm Inventory (pp. 16 & 62 — Maidstone 3218 & Windsor 3216)', url: 'https://institutdrouin.com/microfilms/MF-Ontario-M-W.pdf#page=16' },
        { label: 'Unconfirmed Lead: Paroisse Ste-Marie (Maidstone) — June 26, 1853 Paired Sponsors John & Mary McPharlen (Drouin 3218, probable d13p_32180080)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180080' },
        { label: '1871 Census of Canada — Maidstone, Essex, Schedules 1, 3, 4, 5 & 7 (LAC C-9890, Unconfirmed Leads)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396284_00165.jpg' },
        { label: 'Statutory Rule: Harrison’s Municipal Manual for Upper Canada (1867, pp. 125–126, 129–131 — Auditor Eligibility & Declarations, Archive.org)', url: 'https://archive.org/download/municipalmanual00harrgoog/municipalmanual00harrgoog.pdf#page=144' },
        { label: 'Statutory Cross-Reference: Ontario Statutes 36 Vict. c. 48 (1873, pp. 192 & 242 — Auditor Rule §§203–204, Archive.org)', url: 'https://archive.org/download/statutesofprovin1873onta/statutesofprovin1873onta.pdf#page=284' },
        { label: 'Comparison Lead: The Essex Record — Maidstone Nominations, John McPharlin (Dec. 21, 1871, p. 2, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1871-12-21-00002&qterms=mcpharlin&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — Maidstone Election Report by "Witness" (Jan. 4, 1872, p. 2, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1872-01-04-00002&qterms=mcpharlin&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — Maidstone District Poll, J. & H. McPharlin (Jan. 10, 1873, p. 2, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1873-01-10-00002&qterms=mcpharlin&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — Maidstone Treasurer’s Accounts & Joint Auditors’ Report (Mar. 7, 1873, p. 3, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1873-03-07-00003&qterms=mcpharlin&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — Maidstone Candidates, John McPharlin Jr. (Jan. 2, 1874, p. 2, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1874-01-02-00002&qterms=mcpharlin&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — Maidstone Re-election, J. McPharlin Jr. (Jan. 9, 1874, p. 2, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1874-01-09-00002&qterms=mcpharlin&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — 1874 Auditors’ Comparison Report, Hugh McPharlin (Apr. 10, 1874, p. 3, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1874-04-10-00003&qterms=mcpharlin&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — Post-1874 Maidstone Nomination, John McPharlin (Jan. 1, 1875, img 2, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1875-01-01-00002&qterms=mcphar*&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — John McPharlin Heads Maidstone Council Poll, 218 Votes (Jan. 8, 1875, img 2, Scholars Portal)', url: 'https://static.scholarsportal.info/windsor/assets/ER/1875/1875_01/ER_18750108/manifest.json' },
        { label: 'Comparison Lead: The Essex Record — Post-1874 Maidstone Nomination, John McPharlin (Dec. 31, 1875, img 2, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1875-12-31-00002&qterms=McPharlin&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — John McPharlin Elected to Maidstone Council (Jan. 7, 1876, img 2, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1876-01-07-00002&qterms=McPharlin&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — Maidstone Council Audit Motions by Mr. McPharlin (Mar. 17, 1876, img 4, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1876-03-17-00004&qterms=McPharlin&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — May 27 Minutes: Mr. McPharlin & McHugh Statute-Labor Leases N.M.R. (June 9, 1876, img 1, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1876-06-09-00001&qterms=mcpharl*&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — July/Aug. Minutes: Audit Printing & Hugh McPharlin Lots 11/14 S.M.R. (Sept. 1, 1876, img 2, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1876-09-01-00002&qterms=mcpharl*&sort=&box=true' },
        { label: '1882 Belden Illustrated Historical Atlas of Essex & Kent — Maidstone p. 17, Middle Rd. Lot 10 / Luttrell P.O. (SWODA Lead)', url: 'https://swoda.uwindsor.ca/node/3403' },
        { label: 'Unconfirmed Lead: The Amherstburg Echo — Death Notice of Mary McPharlin, 84, Widow of Late John (Jan. 31, 1890, p. 5, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ECHO_1890-01-31-00003&qterms=maidstone&sort=&box=true' },
        { label: 'Comparison Lead: The Amherstburg Echo — Lot 11 S.M.R. Assessment, John J. & Mrs. Margaret McPharlin (June 20, 1890, p. 5, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ECHO_1890-06-20-00005&qterms=mcpharl*&sort=&box=true' },
        { label: 'Collateral Census Lead: 1891 Maidstone p. 34 — Separating Widower John (55, US) & Thomas (24) from John (28) & Margaret (LAC T-6334 f530)', url: 'https://data2.collectionscanada.gc.ca/1891/jpg/30953_148136-00530.jpg' },
        { label: 'Collateral Census Lead: 1891 Maidstone pp. 35–36 — John & Jane McHugh & Francis McPharlin (15) (LAC T-6334 f531)', url: 'https://data2.collectionscanada.gc.ca/1891/jpg/30953_148136-00531.jpg' },
        { label: 'Collateral Census Lead: 1891 Maidstone pp. 85–86 — Peter (78), John (26), James (24), Patrick (38) McPharlin & McHugh Households (LAC T-6334 f556)', url: 'https://data2.collectionscanada.gc.ca/1891/jpg/30953_148136-00556.jpg' },
        { label: 'Essex County Surrogate Court Estate Index — John McPharlin (1874, Derivative Finding Aid)', url: 'https://www.ontariogenealogy.com/uppercanadaontariopioneerwillsestatefiles/essexcountywillssurrogaterecords/essexcountywillestateindex.html' },
        { label: 'Ontario Catholic Marriage Register — Daughter Ann McFarlane (Feb. 5, 1867, Maidstone)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'mary-mchugh-mcfarlane',
      name: 'Mary (McHugh) McFarlane',
      maidenName: 'McHugh',
      dates: 'fl. 1843–1871',
      birthYear: 1818,
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Mother of Bridget, Ann, Jane & Hugh McFarlane — verified across 1865, 1867 & 1871 Maidstone parish registers',
      summary:
        'Wife of John McFarlane and mother of Bridget (m. Patrick Cogley [tentative], Oct. 30, 1865, witnessed by John Clancy), Ann (McFarlane) Clancy (1843–1894), Jane (m. Bernard McHugh, Jan. 1871), and Hugh (m. Mary Barrett, Feb. 1871). Documented in Paroisse Ste-Marie’s 1865, 1867, and 1871 marriage registers in Maidstone, Essex County, Ontario.',
      tidbits: [
        {
          title: 'Oct. 30, 1865 Maidstone Marriage of Daughter Bridget Names Mary McHugh',
          text: 'Paroisse Ste-Marie’s 1858–1903 marriage register (Drouin 3218, probable locator d13p_32180432, second row above 1866) names "John McPharlin and Mary McHugh" as parents of bride Bridget McPharlin (23, Maidstone, b. Canada) marrying Patrick Cogley [tentative; does not resemble Dooly] with John Clancy of Detroit and Anne McPh[...] as witnesses — distinct from the June 1866 and Feb. 1867 rows on the same spread.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Unconfirmed Maidstone land, census, press & sponsor leads (no maiden names or kinship stated): (0) Upper Canada Land Book, RG 1 L 3 Petition & Patent Plan leads (NO kinship to Mary established; no wife or daughter named): Feb. 22, 1848 Land Book D (LAC C-108 f422, pp. 444–445, Mc 230; indexed C-10825 f4991–4992) and RG 1 L 3 Vol. 316(a) Mc 4/230 (LAC C-2183 index f44, petition f522, oath f523, docket f524) document Maidstone farmer Patrick McHugh (distinct from Patrick McPharlin) petitioning Sept. 20, 1847 (recommended by Thomas Talbot) on 100 acres — N½ Lot 11 N. of Talbot Middle Road, where he stated Talbot located him in 1831 — swearing allegiance to Queen Victoria at Sandwich on Nov. 19, 1847 before J. Baby, Commr. Queen’s Bench (unverified hand matching petition signature line), and receiving committee/council approval Feb. 22, 1848 (filed with Zenus Orton; communicated to Commissioner of Crown Lands Feb. 25, 1848). Archives of Ontario Patent Plan RG 1-100 I0050834 (Maidstone lots 9–15 detail, U. of Toronto; multi-ink administrative annotations, undated) places Patrick McHugh on Lot 11 N½ (directly adjoining Peter & John McPharlin on Lot 10 N.) and Peter McHugh on Lot 13 N½ (no patent delivery, simultaneous occupancy, or kinship proved; keep Peter McHugh of Maidstone strictly separate from the June 13, 1836 Land Book R pp. 468–469 entry [LAC C-106 f27, indexed C-10825 f4994] for Peter Mac Hugh on N½ Lot 1 Con. 5 in Adelaide Township and from the Aug. 10, 1832 Book P p. 263 Royal African Corps soldier). (1) Ste-Marie parish checks (Drouin 3218; Institut Drouin inventory pp. 16 & 62 notes overlapping runs on Maidstone 3218 [burial sequence after images 527/537 for Jan. 1890] & Windsor 3216): June 26, 1853 baptism (probable d13p_32180080) names godparents John & Mary McPharlen (could be younger John or another Mary); Apr. 17 & May 1, 1866 witness rows on d13p_32180432 name John McFarlane/Catherine Power and John Clancy (Detroit); and Feb. 26, 1867 baptism on d13p_32180150 (p. 10, facing Ann’s marriage) records Thomas (b. Feb. 22, 1867) to John McFarlane & Catherine [Power?] — fitting Thomas (age 4 in 1871, 14 in 1881, and 22 in 1890 when Maidstone farmer Thomas McPharlin reported Mary’s death without stating kinship). (2) 1871 Maidstone Schedule 1 p. 17 (LAC C-9890, HH 64) lists Ireland-born older John (late 60s) & Mary (60) with Elizabeth among four adjacent Middle Road Lots 10–11 McParlane/McParline households, while adjacent 1871 Maidstone pp. 18–21 (LAC C-9890 f166–167 — collateral comparisons only, no relationships or maiden names stated) sort multiple McHugh/Dolan households: p. 19 lines 12–20 list Michael McHugh (62) with Ellen (60), Ann (90, W) and newlyweds Peter McHugh (25, m. Aug.) & Rose (22) — distinct from Peter McHugh (58) & Ellen (50) on p. 20 (leaving the 1867 witness & Lot 13 Peter unresolved); p. 21 lists Patrick (64) & Catherine (61) and lines 16–20 place Hugh Dollan (73) & Mary (63) beside John Renaud (26) & Bridget (26), paralleling the May 14, 1867 Ste-Marie marriage of Bridget Dolan naming parents Hugh Dolan & Mary McHugh (keep that Mary McHugh strictly separate from John McFarlane’s wife Mary McHugh!); 1876 Essex Record Maidstone minutes (June 9 & Sept. 1, 1876) note neighboring McHugh statute-labor leases (N½ Lots 11–13 N.M.R.) and Hugh McPharlin on Lots 11 & 14 S.M.R. without proving kinship to Mary. (3) 1881 Maidstone Division 2, pp. 82–83 (LAC C-13281, e008208810.jpg, p. 82 line 23, Family 379) lists widow "Mary McPharlin" (65, Ireland, Catholic, Irish, W) with U.S.-born Thomas Dooly (14) directly near Families 381–382 (U.S.-born John 45/Catherine 39/Thomas 14; Hugh 65/Margaret 49 — mirroring 1871 HH 62–64; distinct widowed Hugh 34 appears on e008208785 family 149). 1891 Maidstone collateral census screens (T-6334 — surname comparisons only, no connection to Mary proved): f518 (p. 11 family 51: teacher Michael McHugh 40 & widowed Irish mother Ellen 83), f530 (p. 34 family 178: U.S.-born widower John McPharlin 55 & son Thomas 24 vs. John 28 & Margaret), f531 (p. 35 family 181: John 50 & Jane McHugh; p. 36 Francis McPharlin 15), and f556 (pp. 85–86: Peter 78/Sarah, John 26, James 24, Patrick 38 McPharlin & James 54, Francis 34, widowed mother Catherine 75 McHugh). (4) The Jan. 31, 1890 Amherstburg Echo (p. 5 col. 3, unsigned) records "Mary McPharlin, aged 84," dying in Maidstone on Friday, Jan. 17, 1890, explicitly naming the late John McPharlin as her husband (matching the 1890 civil death candidate, but supplying no maiden name, children, or John’s death date). Caveats: reported ages progress irregularly across 1861 (53), 1871 (60), 1881 (65), and 1890 (84); Bridget’s 1865 groom looks like Cogley rather than Dooly; check the 1874 Essex estate file before merging.',
      nextLookups: [
        'Pull Ontario Land Registrations / Essex abstract registers (onland.ca) and Crown patents separately for Range 5 Lots 11, 16 & 17 and north of Talbot Middle Road Lots 10 (John & Peter McPharlin), 11 (Patrick McHugh), and 13 (Peter McHugh) seeking deeds, dower releases, or estate instruments explicitly naming Mary or Ann (note Mc 4/51–100 on LAC C-2182 is confirmed missing and Mc 4/230 on C-2183 names neither wife nor daughter), compare the original May 14, 1867 Ste-Marie marriage of Bridget Dolan (just after Drouin 3218 frame 150) to keep Mary (McHugh) Dolan separate from Mary (McHugh) McFarlane, and pull the 1874 Essex Surrogate Court estate file for John McPharlin and Drouin Maidstone reel 3218 burial sequence (after images 527/537 per Institut Drouin inventory p. 16) to test whether 1871 HH 64 (Mary, 60), 1881 Family 379 (widow Mary McPharlin, 65), and the Jan. 17, 1890 Maidstone death (age 84, Amherstburg Echo) belong to Mary McHugh.'
      ],
      documents: [
        doc('clancyMcFarlaneMarriage1867'),
        doc('clancyMcFarlaneParish1867'),
        doc('johnMcFarlaneChildren1871')
      ],
      sources: [
        { label: 'Collateral Land Minute Lead: Upper Canada Land Book (Feb. 22, 1848, pp. 444–445, Mc 230 — Patrick McHugh, N½ Lot 11 N. Talbot Middle Rd. Maidstone, LAC C-108 f422)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc02v2c83kr1t/full/full/0/default.jpg' },
        { label: 'Collateral Land Index Card: Patrick McHugh, Land Book 1847–48 p. 444 (LAC C-10825 f4991)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0z31ng60d9r/full/full/0/default.jpg' },
        { label: 'Collateral Land Index Card: Patrick McHugh, Maidstone 1847, Mc 4/230 (LAC C-10825 f4992)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0tb0xp8bn6s/full/full/0/default.jpg' },
        { label: 'Clerical Index Locator (Distinct Township): Peter MacHugh, Land Book R p. 469 — Adelaide, Not Maidstone (LAC C-10825 f4994)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc0js9h43239f/full/full/0/default.jpg' },
        { label: 'Geographic Comparison Lead (Distinct Township): Upper Canada Land Book R pp. 468–469 — June 13, 1836 Adelaide Settlers, Peter Mac Hugh N½ Lot 1 Con. 5 (LAC C-106 f27)', url: 'https://image-uab.canadiana.ca/iiif/2/69429%2Fc02n4zg7sp4x/full/full/0/default.jpg' },
        { label: 'Finding Aid: UNB Loyalist Collection — Upper Canada RG 1 L 3 Shelf List (p. 22 — Mc 4 Reels C-2182 Vol. 316 & C-2183 Vols. 316A/317)', url: 'https://loyalist.lib.unb.ca/sites/default/files/Shelf-List_Petitions-Land-Grants-Leases_UC-Executive-Council.pdf#page=22' },
        { label: 'Collateral Petition Index: RG 1 L 3 Vol. 316(a) Mc 4 Row 230 — Patrick McHugh, Maidstone 1847 (LAC C-2183 f44)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00044.jpg' },
        { label: 'Collateral Petition Lead: Patrick McHugh, Maidstone (Sept. 20, 1847, No. 230 — N½ Lot 11 N. Talbot Middle Rd., LAC C-2183 f522)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00522.jpg' },
        { label: 'Collateral Oath Lead: Patrick McHugh Oath of Allegiance at Sandwich Before J. Baby (Nov. 19, 1847, No. 230a, LAC C-2183 f523)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00523.jpg' },
        { label: 'Collateral Docket Lead: Patrick McHugh, Approved Feb. 22 & Comd. to C.C.L. Feb. 25, 1848 (No. 230, LAC C-2183 f524)', url: 'https://data2.collectionscanada.gc.ca/microform/data2/dm14/d14/006003/c-2183/jpg/c-2183-00524.jpg' },
        { label: 'Patent Plan Lead: Maidstone & Rochester Townships Lots 9–15 Detail — Patrick McHugh (Lot 11 N.), Peter McHugh (13 N.) & McPharlins (AO RG 1-100 I0050834, U. of Toronto)', url: 'https://maps.library.utoronto.ca/datapub/Ontario/PatentPlans/Originals_not_georeferenced/Patent%20Plan%20Images%20-%20I0050000%20-%20I0050999/I0050834.tif' },
        { label: 'Paroisse Ste-Marie (Maidstone, ON) — Daughter Bridget’s Marriage Naming John McPharlin & Mary McHugh (Oct. 30, 1865, Drouin 3218, probable d13p_32180432)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180432' },
        { label: 'Paroisse Ste-Marie (Maidstone, ON) — Daughter Ann’s Parish Marriage Entry & Facing Feb. 26, 1867 Thomas Baptism (Drouin Image 150)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180150' },
        { label: 'Paroisse Ste-Marie (Maidstone, ON) — 1871 Marriages of Children Jane & Hugh McFarlane (Drouin Image 433)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180433' },
        { label: 'Register Locator: Institut Drouin Ontario M–W Microfilm Inventory (pp. 16 & 62 — Maidstone 3218 & Windsor 3216)', url: 'https://institutdrouin.com/microfilms/MF-Ontario-M-W.pdf#page=16' },
        { label: 'Unconfirmed Lead: Paroisse Ste-Marie (Maidstone) — June 26, 1853 Paired Sponsors John & Mary McPharlen (Drouin 3218, probable d13p_32180080)', url: 'https://www.ancestry.com/imageviewer/collections/1109/images/d13p_32180080' },
        { label: '1871 Census of Canada — Maidstone, Essex, Schedule 1 p. 17, HH 62–65 (LAC C-9890, Unconfirmed Lead)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396284_00165.jpg' },
        { label: 'Collateral Comparison Lead: 1871 Maidstone Census pp. 18–19 — McHugh Households incl. Michael (62), Ann (90) & Newlyweds Peter (25)/Rose (LAC C-9890 f166)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396284_00166.jpg' },
        { label: 'Collateral Comparison Lead: 1871 Maidstone Census pp. 20–21 — Peter (58)/Ellen, Patrick (64)/Catherine McHugh & Hugh/Mary Dollan Beside Renaud (LAC C-9890 f167)', url: 'https://data2.collectionscanada.gc.ca/1871/jpg/4396284_00167.jpg' },
        { label: 'Comparison Lead: The Essex Record — May 27 Minutes: McHugh Statute-Labor Leases N.M.R. (June 9, 1876, img 1, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1876-06-09-00001&qterms=mcpharl*&sort=&box=true' },
        { label: 'Comparison Lead: The Essex Record — July/Aug. Minutes: John McHugh Lease & Hugh McPharlin Lots 11/14 S.M.R. (Sept. 1, 1876, img 2, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ER_1876-09-01-00002&qterms=mcpharl*&sort=&box=true' },
        { label: 'Unconfirmed Lead: 1881 Census of Canada — Maidstone Div. 2, pp. 82–83, Widow Mary McPharlin 65 (LAC C-13281)', url: 'https://data2.collectionscanada.gc.ca/e/e329/e008208810.jpg' },
        { label: 'Unconfirmed Lead: The Amherstburg Echo — Death Notice of Mary McPharlin, 84, Widow of Late John (Jan. 31, 1890, p. 5, Windsor INK2)', url: 'https://swoda.uwindsor.ca/ink2/zipit?page=ECHO_1890-01-31-00003&qterms=maidstone&sort=&box=true' },
        { label: 'Collateral Census Lead: 1891 Maidstone p. 11 — Teacher Michael McHugh (40) & Widowed Mother Ellen (83) (LAC T-6334 f518)', url: 'https://data2.collectionscanada.gc.ca/1891/jpg/30953_148136-00518.jpg' },
        { label: 'Collateral Census Lead: 1891 Maidstone p. 34 — Separating Widower John (55, US) & Thomas (24) McPharlin (LAC T-6334 f530)', url: 'https://data2.collectionscanada.gc.ca/1891/jpg/30953_148136-00530.jpg' },
        { label: 'Collateral Census Lead: 1891 Maidstone pp. 35–36 — John (50) & Jane McHugh & Francis McPharlin (15) (LAC T-6334 f531)', url: 'https://data2.collectionscanada.gc.ca/1891/jpg/30953_148136-00531.jpg' },
        { label: 'Collateral Census Lead: 1891 Maidstone pp. 85–86 — McPharlin & McHugh (James 54, Francis 34, Catherine 75) Households (LAC T-6334 f556)', url: 'https://data2.collectionscanada.gc.ca/1891/jpg/30953_148136-00556.jpg' },
        { label: 'Ontario Catholic Marriage Register — Daughter Ann McFarlane (Feb. 5, 1867, Maidstone)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'jacob-simon-bierfeld',
      nextLookups: [
        "Verify the Aug. 3, 1844 date and bride’s mother’s surname (tentative Marx) in the Beuren civil marriage register, check 1817 Otzenhausen civil birth / Nonnweiler St. Hubertus Kb 6 for son Matthias Simon, and inspect Beuren/Hochwald St. Paulinus Kb 7 (Archion 392249) for Gertrud Simon (b. 1844 Beuren) to check parents and sponsors.",
        "Search pre-fire / Burnt Records Cook County deeds & probate papers for the $10,000 real-estate gardener Jacob & Gertrude Simon (1860 Ward 8 dw. 1018 / 1863 407 N. Dearborn) for signatures and named heirs (incl. any married Weber daughter); use a Cook County name index to locate moulder Peter Simon/Simons and printer John/Johann Simon across 1860–80 (continuing 1880 Ward 18 along Division near Dearborn; testing Cook County marriage ~1873 for John & Mary Tempel, baptism ~Nov. 1854 for Peter Simon Jr., Peter Simon’s naturalization, and 484 Sedgwick in the 1900 return independently without merging competing Peters or assuming Bierfeld kinship), check German St. Joseph Chicago baptisms (FHL 1579728 items 7–8 under Weber/Webber) for Simon sponsors, and pull Saarbrücken 655,153 Nr. 7 before claiming a U.S. destination."
      ],
      name: 'Johann Jacob Simon',
      nicknames: ['Jacob Simon', 'Jakob Simon'],
      dates: 'c. 1795 – post-1844',
      birthYear: 1795,
      birthPlace: 'Bierfeld, Saarland, Germany',
      branch: 'weber',
      generation: 6,
      status: 'verified',
      tagline: 'Nagelschmied (nail smith) of Bierfeld, Saarland; wed Gertrude Reisdorf (Aug. 16, 1816)',
      summary:
        'Saarland nail smith (Nagelschmied) born c. 1795 in Bierfeld (3 miles from Gusenburg) to Bierfeld farmer Johannes Simon (deceased by 1816) and Anna Maria. Married Gertrude Reisdorf at Standesamt Otzenhausen on August 16, 1816 (Act #19); verified children include son Matthias Simon (married Anna Maria Dewald at Beuren/Hochwald St. Paulinus on Aug. 3, 1844, Kb 9 p. 274) and two surviving daughters named Anna Maria (Oct. 23, 1819, Act #113, who wed Peter Molter Feb. 15, 1844 with Jakob consenting; and Nov. 21, 1826, Act #130).',
      tidbits: [
        {
          title: 'Aug. 16, 1816 Otzenhausen Marriage Extends Bierfeld Lineage to Generation 7',
          text: 'Standesamt Otzenhausen Marriage Act #19 (Aug. 16, 1816) records 21-year-old Bierfeld nail smith Johann Jacob Simon (signed "Jakob Simon," matching 1826 Act #130) as minor son of deceased Bierfeld farmer Johannes Simon and Anna Maria (surname uncertain). Both Jakob and Gertrude were still living in Bierfeld when consenting to elder daughter Anna Maria’s Feb. 15, 1844 marriage (Act #17).',
          confidence: 'verified'
        },
        {
          title: 'Aug. 3, 1844 Beuren/Hochwald Marriage Names Son Matthias Simon (Distinct from 1823 Namesake)',
          text: 'Bistumsarchiv Trier Beuren/Hochwald St. Paulinus Kb 9 (Archion 392251, frame 283, p. 274, first 1844 entry; sole signer parish priest Pet. Molz) records the marriage (Tertia Augusti, likely Aug. 3, 1844, after three banns) of "Matthiam Simon filium legitimum Jacobi Simon et Gertrudis Reisdorf, conjugum ex Bierfeld, parochiae Nonnweiler" to Anna Maria Dewald (parents appear Johann Dewald & Katharina Marx [surname tentative] of Beuren). The entry gives no ages, birth years, family signatures, or proof of parents’ attendance; keep strictly distinct from the older namesake Mathias Simon who married in 1823 (Otzenhausen Act #12).',
          confidence: 'verified'
        },
        {
          title: 'Hochwald Nail-Making Trade (Nagelschmied)',
          text: 'The 1816, 1819, 1826, and 1844 Otzenhausen civil acts consistently record Jacob Simon’s occupation as Nagelschmied (nail smith) in Bierfeld — a hallmark artisanal ironworking trade of the Hochwald / Saarland hills around Nonnweiler, Otzenhausen, Bierfeld, and Gusenburg.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Otzenhausen civil signature & mark comparison (1816–44, five previously acquired acts — register marks/signatures only; neither proves narrative authorship nor establishes kinship by handwriting alone): (a) 1816 Marriage #19 (5908-00024) shows apparent "Jakob Simon" above a separate cross and clerk label attributed to Gertrud (do NOT describe as Gertrud writing her name); (b) 1819 Birth #113 (5762-00062, elder Anna Maria) shows Jakob’s long descending strokes comparable to 1816 and 1827; (c) 1827 Death #22 (6006-00016) pairs informants Vater (father Jakob, ~32) and Oheim (uncle Mathias, ~26 — compare tall opening M of 1823 Marriage #7 groom Mathias [5915-00012], whose adjacent cross concerns a different bride; Oheim alone does not resolve exact kinship); and (d) 1844 Marriage #17 (5937-00037/38) carries 1819-born bride Anna Maria’s signature above Jakob’s broader lower-left signature while Gertrud appears in the writing exception. Beuren/Hochwald St. Paulinus Kb 9 p. 274 (Archion 392251, frame 283) directly confirms son Matthias Simon marrying Anna Maria Dewald in 1844 (likely Aug. 3; bride’s mother’s surname Marx tentative; keep distinct from 1823 namesake in Otzenhausen Act #12), corroborated by the Beuren civil marriage index (PStA 657,027 Nr. 109, act 7 dated Aug. 2, 1844 — check underlying act 7 & enclosures for parental consent/signatures). Key APERTUS emigration, Chicago directory & Beuren civil index leads (none proves departure, Chicago destination, or parentage alone): (1) Landeshauptarchiv Koblenz 700,348 (citing Landesarchiv Saarbrücken 655,153 Nr. 7) lists 11 Bierfeld entries dated 1845 (Jan. 1 placeholder = year only; no destination recorded) including Gertrud Simon née Riesdorf, two Jakobs (one unaged, one 24), Peter (22), Anna (18), Johannetta (16), Johann (13), Nikolaus (12), Michel (9), Wilhelm (7), and Sanni (5) — explicitly separate from two cross-referenced 1842 Sitzerath entries (Jakob 57 & Barbara née Finkler 58). (2) Unproven Chicago directory & 1870 Ward 19 visual screen (no documentary link to 1845 Bierfeld candidates; a Chicago Jacob could match either 1845 Jakob, and no U.S. record proves Gertrud emigrated): Hall 1855–56 (p. 132: Jacob on Dearborn bet. Elm & Division [Ward 19 bet. Chicago Ave. & Division east of N. Franklin per Edwards 1871 p. 36], moulder Peter on N. Dearborn, tinsmiths Nicholas & Matthias with Thomas Floyd), Halpin & Bailey 1863–64 (pp. 416–417: gardener Jacob 407 N. Dearborn, moulder Peter & printer John Simons 419 N. Dearborn, moulder Nicholas 260 Wolcott; plus p. 422 laborer Nicholas Smith at 415 N. Dearborn between them — tentative block clue paralleling 1860 dw. 1015 gardener Nick Smith 65; distinguish engineer Nicholas Smith below), July 6, 1860 Chicago Ward 8 census (M653 r168, p. 155 / PDF 158, no street or kinship column: dw. 1018 fam. 1222 Prussian gardener Jacob Simon 67 [$10,000 real / $200 personal], Gertrude 64 [Prussia], and 20-yr Prussian moulder appearing as Simon [cf. 1863 moulder Simon Simon on North Ave.; do NOT equate with 1845 Bierfeld Sanni, 5], four dwellings after dw. 1014 fam. 1217 Prussian moulder Peter Simon 40 [$800/$500 — conflicts ~3 yrs with June 1823 in 1900], Margt 30 [Bavaria], and IL-born Mary 7, Peter 6, Michel 1 — Bierfeld & Anna Weber links remain open), and Edwards 1867 (p. 713: foreman John & moulder Peter 419 N. Dearborn, moulder Nicholas 252 N. State — unproven Bierfeld origin), plus competing 1885–1900 Newberry Chicago directories (no bridge across the 1871–85 gap or proof of 419 N. Dearborn/Bierfeld origin): 1885 (p. 1269, S-38: pub. John at 88 Fifth Ave. / 76 Hudson, printer John Jr. 544 N. Market, printer Peter W. 128 Goethe, separate Peter 484 Sedgwick, and molder Nicholas 327 S. Jefferson), 1892 (pp. 1382–83, S-41: John Simon Printing Co. at 88 Fifth Ave. [Edward pres., Emil sec.], foreman Peter at 128 Goethe, separate foreman Peter 3339 Lowe, and Peter 484 Sedgwick), and 1900 (p. 1745, S-52: John Simon Printing Co. [Edward pres., William F. sec.], foreman Peter 128 Goethe, immediately above separate molder Peter boarding at 947 Clybourn, plus Peter 484 Sedgwick), alongside Newberry 1875 (p. 915, S-26: molder Peter & printer Peter recurring at 522 Division; printers John & John Jr. at 4 Church; John R. 76 Church; molder Nicholas 421 Loomis; tinner Peter 484 Sedgwick), 1880 (p. 1026, S-29: printer Peter Jr. 522 Division; John Simon & Sons [John, John Jr., Edward, Robert] 153 Fifth Ave., res. 4 Church; molder Nicholas 327 S. Jefferson), 1880 street guide & front matter (pp. 84–89 & p. 30, Thomas Hutchinson compiler: putting 419 N. Dearborn & 522 Division on the same North Division block in Ward 18, separate West Division range exists, no common occupancy proved), and 1900 IL Soundex S550 (T1043 r420 cards 441, 447, 439 [484 Sedgwick, June 1829, living alone], 433 [181 22nd Pl., Oct. 1827]) + June 7, 1900 Ward 22 ED 663 sh. 8B (T623 r271 p. 906: widowed father-in-law Peter Simon, June 1823 Germany, imm. "844" / 56 yrs -> 1844, Na [conflicting with literal 1845 Bierfeld emigration index] in John & Mary Tempel’s home at 499 N. Clark, seven lines above unlinked printer Peter Simon Jr., Nov. 1854 IL, at 128 Goethe with wife Anna & children Rosa, repeated "Peter Jr" [June 1890 vs. Soundex Jan. 1891], and Walter); a visual contact-sheet screen of 1870 Chicago Ward 19 (M593 r211 n2–221 + Ward 20 samples) found no confident matching Simon household (faint pages cannot exclude anyone; printers on n33 are Barlow; house painter Peter Weber on n109 is distinct from carpenter Mathias Webber on n125 p. 124; infer no kinship from St. Joseph clergy on p. 123); WPA English typescripts of Illinois Staats-Zeitung (Apr. 8, 1873 History pp. 3–4 [1848 apprentice John Simon at 75¢/wk] & July 1, 1881 pp. 1–2 [John Simons’ 88 Fifth Ave. printing plant, cf. 1885 publisher John Simon — spelling differs]) establish neither 1848->1881 continuity nor Bierfeld kinship. (3) Beuren civil indexes (PStA 657,027): Dec. 31, 1844 birth act #28 for Gertrud Simon (Nr. 22, parents absent); Aug. 27, 1844 death act #17 for an unaged Anna Maria Simon (Nr. 228 — distinct from Otzenhausen marriage act #17; test against 1819/1826 daughters, Mathias’s bride, and unrelated women in Beuren Kb 9); and competing Dewald bride/parent leads — Nov. 6, 1824 birth #32 Maria Dewald of Prosterath (Nr. 2, cf. Scholer Hermeskeil 1820 Beuren vs. Beuren index 1824 Prosterath), Mar. 1, 1819 marriage #3 Johann Dewald & Catharina Marx (Nr. 84), Feb. 20, 1817 marriage #9 Johann Dehwald & Margaretha Breid (Nr. 82, vs. WGfF Margarethe Jacobi), and autumn 1818 deaths (Nr. 202: Margaretha Breid im Kindbette Oct. 22 + Susanna & Margaretha Dewald).',
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      documents: [
        doc('jacobSimonMarriage1816'),
        doc('annaSimonBirth1826')
      ],
      sources: [
        { label: 'Standesamt Otzenhausen Civil Marriage Register, Act #19 (Aug. 16, 1816, Bierfeld — Jakob Signature & Cross Attributed to Gertrud; 1816–44 Hand Comparison Anchor)', url: 'https://www.ancestry.com/imageviewer/collections/61110/images/43077_znr%5E%5E5908-00024' },
        { label: 'Standesamt Otzenhausen Civil Birth Act #113 (Oct. 23, 1819) & Marriage Act #17 (Feb. 15, 1844)', url: 'https://www.ancestry.com/imageviewer/collections/61110/images/43077_znr%5E%5E5937-00037' },
        { label: 'Standesamt Otzenhausen Civil Birth Register, Act #130 (Nov. 21, 1826, Bierfeld)', url: 'https://www.ancestry.com/' },
        { label: 'Bistumsarchiv Trier, Beuren/Hochwald St. Paulinus Kb 9, p. 274 — Son Matthias Simon & Anna Maria Dewald Marriage (Aug. 3, 1844, Archion 392251)', url: 'https://www.archion.de/de/alle-archive/rheinland-pfalz/bistumsarchiv-trier/beuren/hochwald-st-paulinus/392251' },
        { label: 'Civil Marriage Index: PStA Rheinland-Pfalz Beuren 657,027 Nr. 109 — Act #7 Mathias Simon & Anna Maria Dewald (Aug. 2, 1844, APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_109.pdf' },
        { label: 'Emigration Index Lead: Landeshauptarchiv Koblenz 700,348 (APERTUS — 1845 Bierfeld Simon Group incl. Gertrud née Riesdorf, Jakob & Anna)', url: 'https://apertus.rlp.de/index.php?PLINK=1&ID=dd4c7618-924e-44c4-84a8-4dceade4bb6d' },
        { label: 'Chicago Comparison Lead: Hall Chicago Directory (1855–56, p. 132 — Jacob, Peter, Nicholas & Matthias Simon, Archive.org)', url: 'https://archive.org/download/chicagocitydire01unkngoog/chicagocitydire01unkngoog.pdf#page=172' },
        { label: 'Chicago Comparison Lead: 1860 U.S. Census Ward 8 p. 155 — Gardener Jacob ($10,000 Real) & Gertrude Simon (Dw. 1018) Four Dwellings from Moulder Peter Simon (Dw. 1014; M653 r168 PDF 158, Archive.org)', url: 'https://archive.org/download/populationschedu168unit/populationschedu168unit.pdf#page=158' },
        { label: 'Chicago Comparison Lead: Halpin & Bailey Directory (1863–64, pp. 416–417 — Jacob 407 & Peter/John 419 N. Dearborn, Archive.org)', url: 'https://archive.org/download/chicagocitydirec18631864chic/chicagocitydirec18631864chic.pdf#page=420' },
        { label: 'Block-Neighbor Lead: Halpin & Bailey Directory (1863–64, p. 422 — Laborer Nicholas Smith at 415 N. Dearborn Between Jacob 407 & Peter 419, Archive.org)', url: 'https://archive.org/download/chicagocitydirec18631864chic/chicagocitydirec18631864chic.pdf#page=426' },
        { label: 'Chicago Comparison Lead: Edwards Chicago Directory (1867, p. 713 — John & Peter 419 N. Dearborn, Moulder Nicholas 252 N. State, Archive.org)', url: 'https://archive.org/download/edwardsannualdir00unse_0/page/n676.jpg' },
        { label: 'Civil Index Lead: PStA Beuren 657,027 Nr. 22 — Act #28 Gertrud Simon Birth (Dec. 31, 1844, APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_22.pdf' },
        { label: 'Civil Index Lead: PStA Beuren 657,027 Nr. 228 — Act #17 Anna Maria Simon Death (Aug. 27, 1844, Identity Open, APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_228.pdf' },
        { label: 'Civil Index Leads: PStA Beuren Dewald Comparisons — 1824 Birth #32 Maria Dewald (Nr. 2, APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_2.pdf' },
        { label: 'Civil Index Lead: PStA Beuren 657,027 Nr. 84 — 1819 Marriage #3 Johann Dewald & Catharina Marx (APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_84.pdf' },
        { label: 'Civil Index Lead: PStA Beuren 657,027 Nr. 82 — 1817 Marriage #9 Johann Dehwald & Margaretha Breid (APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_82.pdf' },
        { label: 'Civil Index Lead: PStA Beuren 657,027 Nr. 202 — Autumn 1818 Deaths, Margaretha Breid & Dewalds (APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_202.pdf' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1875, p. 915, S-26 — Molder & Printer Peter Simon at 522 Division, John & John Jr. at 4 Church, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDU6JB' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1880, p. 1026, S-29 — Printer Peter Simon Jr. 522 Division & John Simon & Sons 153 Fifth Ave., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD2K8P' },
        { label: 'Street Locator: Chicago Directory Street Guide (1880, pp. 84–89 — 419 N. Dearborn & 522 Division Block Cross-Check, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIWV_5' },
        { label: 'Ward Locator: Chicago Directory Front Matter (1880, Title & p. 30 — Ward 18 South of Division & East of Franklin, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDVJOW' },
        { label: 'Chicago Comparison Lead: 1900 IL Soundex S550 — Four Competing Peter Simon Cards incl. 499 N. Clark & 128 Goethe (T1043 r420 p. 441, Archive.org)', url: 'https://archive.org/download/soundex1900il420/soundex1900il420.pdf#page=441' },
        { label: 'Chicago Comparison Lead: 1900 Census Chicago Ward 22 ED 663 sh. 8B — Peter Simon (June 1823, Tempel Home) & Printer Peter Jr. (128 Goethe) (T623 r271 p. 906, Archive.org)', url: 'https://archive.org/download/12thcensusofpopu271unit/12thcensusofpopu271unit.pdf#page=906' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1885, p. 1269, S-38 — Pub. John Simon, Printer Peter W. 128 Goethe & Molder Nicholas 327 S. Jefferson, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD2QD2' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1892, pp. 1382–83, S-41 — John Simon Printing Co. 88 Fifth Ave. & Foreman Peter 128 Goethe, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIKFV1' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1900, p. 1745, S-52 — Foreman Peter 128 Goethe vs. Molder Peter 947 Clybourn & 484 Sedgwick, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MI542U' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (Apr. 8, 1873, History p. 3 — 1848 Apprentice John Simon, Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_8/5418474_8_jp2.zip/5418474_8_jp2%2F5418474_8_0627.jp2' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (Apr. 8, 1873, History p. 4 — Apprentice 75¢ Weekly Pay, Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_8/5418474_8_jp2.zip/5418474_8_jp2%2F5418474_8_0628.jp2' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (July 1, 1881, p. 1 — "John Simons’ Establishment, 88 Fifth Ave.", Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_6/5418474_6_jp2.zip/5418474_6_jp2%2F5418474_6_1217.jp2' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (July 1, 1881, p. 2 — Conclusion on Mr. Simons’ Press Firm, Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_6/5418474_6_jp2.zip/5418474_6_jp2%2F5418474_6_1218.jp2' },
        { label: 'Secondary Index Lead: Heribert Scholer, Verbandsgemeinde Hermeskeil (pp. 948, 204, 946 — Conflicting 1844 Bride Birthplaces, WGfF)', url: 'https://www.wgff.de/trier/download/ABC/Hermeskeil.pdf#page=948' }
      ]
    },
    {
      id: 'gertrudis-reisdorf',
      nextLookups: [
        "Check the 1820 Otzenhausen civil death register and Nonnweiler St. Hubertus Kb 10 (1820 death) & Kb 3 (1797 baptism of Gertrudis) to test Heribert Scholer’s secondary index lead for parents Johann Reisdorf (*1753 Bierfeld) & Gertrud Schömer (+1820 Bierfeld, ∞ 1781).",
        "Check Beuren civil marriage act #7 (Aug. 2, 1844) & enclosures, Beuren Kb 9 for Aug. 27, 1844 Anna Maria Simon death act #17, Beuren Kb 7 (Archion 392249) for Dec. 31, 1844 Gertrud Simon, Landesarchiv Saarbrücken 655,153 Nr. 7 (1845 Bierfeld emigration file), pre-fire / Burnt Records Cook County deeds & probate papers for the $10,000 real-estate gardener Jacob & Gertrude Simon (1860 Ward 8 dw. 1018 / 1863 407 N. Dearborn) for signatures and named heirs, Cook County marriage (~1873 John & Mary Tempel), baptism (~Nov. 1854 Peter Simon Jr.), naturalization & 1880 Ward 18 / 1900 484 Sedgwick returns before linking competing Chicago Peters to Bierfeld, and German St. Joseph Chicago baptisms (FHL 1579728 items 7–8) for Simon sponsors."
      ],
      name: 'Gertrudis (Reisdorf) Simon',
      maidenName: 'Reisdorf',
      nicknames: ['Gertrude Reisdorf'],
      dates: 'c. 1797 – post-1844',
      birthYear: 1797,
      birthPlace: 'Bierfeld, Saarland, Germany',
      branch: 'weber',
      generation: 6,
      status: 'verified',
      tagline: 'Born c. 1797 in Bierfeld, Saarland; wed Johann Jacob Simon at Otzenhausen (Aug. 16, 1816)',
      summary:
        'Born c. 1797 in Bierfeld to Bierfeld farmer Johannes Reisdorf and Gertrude [appears Schemer]. Married nail smith Johann Jacob Simon on August 16, 1816 at Standesamt Otzenhausen (Act #19, age 19, Taglöhnerin); verified children include son Matthias Simon (married Anna Maria Dewald at Beuren/Hochwald St. Paulinus on Aug. 3, 1844, Kb 9 p. 274), elder namesake daughter Anna Maria (b. Oct. 23, 1819, m. Feb. 15, 1844 with Gertrude consenting), and younger daughter Anna Maria Simon (b. Nov. 21, 1826, Act #130).',
      tidbits: [
        {
          title: 'Gen 7 Parents Named in 1816 Otzenhausen Marriage Act (#19)',
          text: 'Marriage Act #19 (Aug. 16, 1816; indexed Neisdorf) names Gertrude Reisdorf’s parents as Bierfeld farmer Johannes Reisdorf and Gertrude [surname appears Schemer], both present and consenting, squarely inside Samuel Lang’s Gusenburg-to-Hemmersdorf Saarland DNA Journey.',
          confidence: 'verified'
        },
        {
          title: 'Aug. 3, 1844 Beuren/Hochwald Marriage Names Son Matthias Simon',
          text: 'Beuren/Hochwald St. Paulinus Kb 9 (Archion 392251, frame 283, p. 274; sole signer Pet. Molz, parochus) names Matthias Simon as the legitimate son of Jacob Simon and Gertrud Reisdorf of Bierfeld (parish of Nonnweiler) marrying Anna Maria Dewald (parents appear Johann Dewald & Katharina Marx [tentative] of Beuren) — distinct from the 1823 Otzenhausen namesake, with no ages or proof of parents’ attendance.',
          confidence: 'verified'
        }
      ],
      chartNotes:
        'Otzenhausen civil mark & writing-exception note (1816–44 comparison across five previously acquired acts — no new original counted): on 1816 Marriage #19 (5908-00024), the separate cross and handwritten identification below Jakob’s signature should NOT be described as Gertrud writing her own name; on 1844 Marriage #17 (5937-00037/38), Gertrud is named in the writing exception above the signatures (while the upper Anna Maria Simon signature belongs to the 1819-born bride, and the cross on 1823 Marriage #7 [5915-00012] belongs to a different bride). APERTUS emigration, Chicago directory & Beuren civil index leads (index/directory entries only — no proof of departure, Chicago destination, or that Gertrud accompanied anyone to America): (1) Landeshauptarchiv Koblenz 700,348 (citing 655,153 Nr. 7) lists 11 Bierfeld 1845 emigration cards headed by "Simon Gertrud, Geburtsname Riesdorf," alongside two Jakobs (unaged & 24), Peter (22), Anna (18), Johannetta (16), Johann (13), Nikolaus (12), Michel (9), Wilhelm (7), and Sanni (5) — keep separate from two cross-referenced 1842 Sitzerath cards (Jakob 57 & Barbara née Finkler 58). (2) Unproven Chicago directory comparisons & 1870 Ward 19 visual screen: Hall 1855–56 (p. 132: Jacob & Peter on N. Dearborn, tinsmiths Nicholas & Matthias), Halpin & Bailey 1863–64 (pp. 416–417: gardener Jacob 407 N. Dearborn, moulder Peter & John Simons 419 N. Dearborn, moulder Nicholas 260 Wolcott; plus p. 422 laborer Nicholas Smith 415 N. Dearborn between them — tentative block clue paralleling 1860 dw. 1015 Nick Smith 65; distinguish engineer Nicholas Smith), July 6, 1860 Chicago Ward 8 census (M653 r168, p. 155 / PDF 158, no street/kinship: dw. 1018 fam. 1222 Prussian gardener Jacob Simon 67 [$10,000 real / $200 personal], Gertrude 64 [Prussia], & 20-yr Prussian moulder appearing as Simon [cf. 1863 Simon Simon; do NOT equate with 1845 Bierfeld Sanni, 5], four dwellings after dw. 1014 Prussian moulder Peter Simon 40, Margt 30 [Bavaria], & IL-born Mary 7, Peter 6, Michel 1 — Bierfeld & Anna Weber identity still open), and Edwards 1867 (p. 713: John & Peter 419 N. Dearborn, moulder Nicholas 252 N. State — unproven Bierfeld origin), plus competing 1885–1900 Newberry Chicago directories (no bridge across the 1871–85 gap or proof of Bierfeld/419 N. Dearborn origin): 1885 (p. 1269, S-38: pub. John 88 Fifth Ave. / 76 Hudson, printer John Jr. 544 N. Market, printer Peter W. 128 Goethe, Peter 484 Sedgwick, molder Nicholas 327 S. Jefferson), 1892 (pp. 1382–83, S-41: John Simon Printing Co. 88 Fifth Ave. [Edward pres., Emil sec.], foreman Peter 128 Goethe, separate foreman Peter 3339 Lowe, Peter 484 Sedgwick), and 1900 (p. 1745, S-52: John Simon Printing Co. [Edward pres., William F. sec.], foreman Peter 128 Goethe, separate molder Peter 947 Clybourn, Peter 484 Sedgwick), alongside Newberry 1875 (p. 915, S-26: molder & printer Peter Simon at 522 Division; John & John Jr. 4 Church; Nicholas 421 Loomis; tinner Peter 484 Sedgwick), 1880 (p. 1026, S-29: printer Peter Jr. 522 Division; John Simon & Sons 153 Fifth Ave., res. 4 Church; Nicholas 327 S. Jefferson), 1880 street guide & front matter (pp. 84–89 & p. 30, Ward 18 block cross-check for 419 N. Dearborn & 522 Division; no common occupancy proved), and 1900 IL Soundex S550 (T1043 r420 cards 441, 447, 439, 433) + June 7, 1900 Ward 22 ED 663 sh. 8B (T623 r271 p. 906: widowed father-in-law Peter Simon, June 1823 Germany, imm. 1844 ["844", 56 yrs, Na — conflicting with literal 1845 Bierfeld index], in Tempel home at 499 N. Clark, and separate printer Peter Simon Jr., Nov. 1854 IL, at 128 Goethe with repeated son "Peter Jr" [June 1890 vs. Soundex Jan. 1891]); a visual screen of 1870 Ward 19 (M593 r211 n2–221 + Ward 20 samples) found no confident matching Simon household (faint pages cannot exclude anyone); WPA English typescripts of Illinois Staats-Zeitung (Apr. 8, 1873 History pp. 3–4 [1848 apprentice John Simon at 75¢/wk] & July 1, 1881 pp. 1–2 [John Simons’ 88 Fifth Ave. printing plant, cf. 1885 publisher John Simon — spelling differs]) establish neither 1848->1881 continuity nor Bierfeld kinship. (3) Beuren civil indexes (PStA 657,027): Aug. 2, 1844 marriage act #7 (Mathias Simon & Anna Maria Dewald, Nr. 109), Dec. 31, 1844 birth #28 (Gertrud Simon, Nr. 22), Aug. 27, 1844 unaged death #17 (Anna Maria Simon, Nr. 228 — distinct from Otzenhausen marriage act #17; test in Beuren Kb 9), and Dewald comparison indexes (1824 Nr. 2, 1819 Nr. 84, 1817 Nr. 82, 1818 Nr. 202). Secondary compiled leads from Heribert Scholer’s Verbandsgemeinde Hermeskeil alphabetical list (WGfF) remain unverified pending original registers: pp. 899 & 784 list Gertrud Schömer (+1820 Bierfeld, ∞ 1781 Johann Reisdorf) and Johann Reisdorf (*1753 Bierfeld); pp. 948, 204 & 946 conflict with Scholer’s Beuren index p. 28 on Mathias’s 1844 bride (1820 Beuren vs. 1824 Prosterath).',
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      documents: [
        doc('jacobSimonMarriage1816'),
        doc('annaSimonBirth1826')
      ],
      sources: [
        { label: 'Standesamt Otzenhausen Civil Marriage Register, Act #19 (Aug. 16, 1816, Bierfeld — Cross Attributed to Gertrud Below Jakob’s Signature; 1816–44 Hand Comparison Anchor)', url: 'https://www.ancestry.com/imageviewer/collections/61110/images/43077_znr%5E%5E5908-00024' },
        { label: 'Standesamt Otzenhausen Civil Birth Act #113 (Oct. 23, 1819) & Marriage Act #17 (Feb. 15, 1844)', url: 'https://www.ancestry.com/imageviewer/collections/61110/images/43077_znr%5E%5E5937-00037' },
        { label: 'Standesamt Otzenhausen Civil Birth Register, Act #130 (Nov. 21, 1826, Bierfeld)', url: 'https://www.ancestry.com/' },
        { label: 'Bistumsarchiv Trier, Beuren/Hochwald St. Paulinus Kb 9, p. 274 — Son Matthias Simon & Anna Maria Dewald Marriage (Aug. 3, 1844, Archion 392251)', url: 'https://www.archion.de/de/alle-archive/rheinland-pfalz/bistumsarchiv-trier/beuren/hochwald-st-paulinus/392251' },
        { label: 'Civil Marriage Index: PStA Rheinland-Pfalz Beuren 657,027 Nr. 109 — Act #7 Mathias Simon & Anna Maria Dewald (Aug. 2, 1844, APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_109.pdf' },
        { label: 'Emigration Index Lead: Landeshauptarchiv Koblenz 700,348 (APERTUS — 1845 Bierfeld Gertrud Simon née Riesdorf & Family Group)', url: 'https://apertus.rlp.de/index.php?PLINK=1&ID=dd4c7618-924e-44c4-84a8-4dceade4bb6d' },
        { label: 'Chicago Comparison Lead: Hall Chicago Directory (1855–56, p. 132 — Jacob, Peter, Nicholas & Matthias Simon, Archive.org)', url: 'https://archive.org/download/chicagocitydire01unkngoog/chicagocitydire01unkngoog.pdf#page=172' },
        { label: 'Chicago Comparison Lead: 1860 U.S. Census Ward 8 p. 155 — Gardener Jacob ($10,000 Real) & Gertrude Simon (Dw. 1018) Four Dwellings from Moulder Peter Simon (Dw. 1014; M653 r168 PDF 158, Archive.org)', url: 'https://archive.org/download/populationschedu168unit/populationschedu168unit.pdf#page=158' },
        { label: 'Chicago Comparison Lead: Halpin & Bailey Directory (1863–64, pp. 416–417 — Jacob 407 & Peter/John 419 N. Dearborn, Archive.org)', url: 'https://archive.org/download/chicagocitydirec18631864chic/chicagocitydirec18631864chic.pdf#page=420' },
        { label: 'Block-Neighbor Lead: Halpin & Bailey Directory (1863–64, p. 422 — Laborer Nicholas Smith at 415 N. Dearborn Between Jacob 407 & Peter 419, Archive.org)', url: 'https://archive.org/download/chicagocitydirec18631864chic/chicagocitydirec18631864chic.pdf#page=426' },
        { label: 'Chicago Comparison Lead: Edwards Chicago Directory (1867, p. 713 — John & Peter 419 N. Dearborn, Moulder Nicholas 252 N. State, Archive.org)', url: 'https://archive.org/download/edwardsannualdir00unse_0/page/n676.jpg' },
        { label: 'Civil Index Lead: PStA Beuren 657,027 Nr. 22 — Act #28 Gertrud Simon Birth (Dec. 31, 1844, APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_22.pdf' },
        { label: 'Civil Index Lead: PStA Beuren 657,027 Nr. 228 — Act #17 Anna Maria Simon Death (Aug. 27, 1844, Identity Open, APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_228.pdf' },
        { label: 'Civil Index Leads: PStA Beuren Dewald Comparisons — 1824 Birth #32 Maria Dewald (Nr. 2, APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_2.pdf' },
        { label: 'Civil Index Lead: PStA Beuren 657,027 Nr. 84 — 1819 Marriage #3 Johann Dewald & Catharina Marx (APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_84.pdf' },
        { label: 'Civil Index Lead: PStA Beuren 657,027 Nr. 82 — 1817 Marriage #9 Johann Dehwald & Margaretha Breid (APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_82.pdf' },
        { label: 'Civil Index Lead: PStA Beuren 657,027 Nr. 202 — Autumn 1818 Deaths, Margaretha Breid & Dewalds (APERTUS)', url: 'https://apertus.rlp.de/Bild/PStA_657,027_202.pdf' },
        { label: 'Secondary Index Lead: Heribert Scholer, Verbandsgemeinde Hermeskeil (pp. 899 & 784 — Gertrud Schömer +1820 / Johann Reisdorf *1753, WGfF)', url: 'https://www.wgff.de/trier/download/ABC/Hermeskeil.pdf#page=899' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1875, p. 915, S-26 — Molder & Printer Peter Simon at 522 Division, John & John Jr. at 4 Church, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDU6JB' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1880, p. 1026, S-29 — Printer Peter Simon Jr. 522 Division & John Simon & Sons 153 Fifth Ave., Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD2K8P' },
        { label: 'Street Locator: Chicago Directory Street Guide (1880, pp. 84–89 — 419 N. Dearborn & 522 Division Block Cross-Check, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIWV_5' },
        { label: 'Ward Locator: Chicago Directory Front Matter (1880, Title & p. 30 — Ward 18 South of Division & East of Franklin, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MDVJOW' },
        { label: 'Chicago Comparison Lead: 1900 IL Soundex S550 — Four Competing Peter Simon Cards incl. 499 N. Clark & 128 Goethe (T1043 r420 p. 441, Archive.org)', url: 'https://archive.org/download/soundex1900il420/soundex1900il420.pdf#page=441' },
        { label: 'Chicago Comparison Lead: 1900 Census Chicago Ward 22 ED 663 sh. 8B — Peter Simon (June 1823, Tempel Home) & Printer Peter Jr. (128 Goethe) (T623 r271 p. 906, Archive.org)', url: 'https://archive.org/download/12thcensusofpopu271unit/12thcensusofpopu271unit.pdf#page=906' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1885, p. 1269, S-38 — Pub. John Simon, Printer Peter W. 128 Goethe & Molder Nicholas 327 S. Jefferson, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MD2QD2' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1892, pp. 1382–83, S-41 — John Simon Printing Co. 88 Fifth Ave. & Foreman Peter 128 Goethe, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MIKFV1' },
        { label: 'Chicago Comparison Lead: Chicago Directory (1900, p. 1745, S-52 — Foreman Peter 128 Goethe vs. Molder Peter 947 Clybourn & 484 Sedgwick, Newberry)', url: 'https://collections.newberry.org/asset-management/2KXJ8Z8MI542U' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (Apr. 8, 1873, History p. 3 — 1848 Apprentice John Simon, Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_8/5418474_8_jp2.zip/5418474_8_jp2%2F5418474_8_0627.jp2' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (Apr. 8, 1873, History p. 4 — Apprentice 75¢ Weekly Pay, Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_8/5418474_8_jp2.zip/5418474_8_jp2%2F5418474_8_0628.jp2' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (July 1, 1881, p. 1 — "John Simons’ Establishment, 88 Fifth Ave.", Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_6/5418474_6_jp2.zip/5418474_6_jp2%2F5418474_6_1217.jp2' },
        { label: 'German-Press Lead (WPA Typescript): Illinois Staats-Zeitung (July 1, 1881, p. 2 — Conclusion on Mr. Simons’ Press Firm, Unproved Link, Archive.org)', url: 'https://archive.org/download/5418474_6/5418474_6_jp2.zip/5418474_6_jp2%2F5418474_6_1218.jp2' },
        { label: 'Secondary Index Lead: Heribert Scholer, Verbandsgemeinde Hermeskeil (pp. 948, 204, 946 — Conflicting 1844 Bride Birthplaces, WGfF)', url: 'https://www.wgff.de/trier/download/ABC/Hermeskeil.pdf#page=948' }
      ]
    },
    {
      id: 'stewart-moag-1823',
      nextLookups: [
        "Consult Grand Lodge of Ireland Archives (Dublin) for the volume’s opening column instructions on Newry Lodge No. 77’s May 10, 1852 entry (frames 366, 369, 370 & 371 of Ancestry 60904 supply NO label for the right-hand June 24, 1853 date — do not assign it to transfer, degree, certificate, departure, or death), the original 1852 Report and Abstract of Accounts, subsequent Lodge 77 returns for a Rule 123 retirement notice, and certificate orders near June 24, 1853 (note 1858 Dublin Constitutions postdate 1852, and 1899 signature rules cannot be applied retrospectively).",
        "Search surviving copies, PRONI/VRTI reconstructions, or St. Patrick Lodge No. 77 duplicates/minutes/enclosures for the statutory Clerk of the Peace return due on or before March 25, 1853 (comparing 1852 & 1854) under County Down (and Armagh border) Crown & Peace Freemasons’ and Friendly Brothers’ Memorials (2 & 3 Vict. c. 74 §§II–III as continued by 14 & 15 Vict. c. 48) to recover member descriptions/professions for Stewart Moag alongside adjacent register names John Murdock & Sam[l] Moore before testing identity with Canadian teacher stuart-moag-ireland.",
        "To test (without assuming) whether the 1852 Newry lodge member worked as a National School teacher in Ireland, search PRONI ED/6 county/district school correspondence registers and National Archives of Ireland (Dublin) ED/4 pre-1899 teacher salary books (provincial volumes 1844–55, county volumes 1856–70) across BOTH Co. Armagh (Newry Model Schools, rolls 5624–5626) and Co. Down (High Street 243, Windsor Hill 6642–6643, Grinan 7100) under BOTH old District 13 (Dec. 1854) and renumbered District 20 (Sept. 1855, Inspector Alexander J. Simpson).",
        "Search St. Francis Lodge No. 24 (Smiths Falls, and predecessor Antient Grand Lodge 17 P.R. represented July 14, 1858 at Toronto by W.M. James Shaw — separate from St. Francis #35 Melbourne) pre-June 1859 minute books/pasted summonses for an affiliation summons naming prior lodge/number, departure certificate, by-laws book signature, or Grand Lodge certificate margin signature (per July 1859 Canada Constitution pp. 47, 61–64, 69–70; admission may precede July 1859; compare blank 1895 joining form on CIHM 03253 p. 16 without back-projecting 1895 practice onto the 1850s)."
      ],
      name: 'Stewart Moag (Newry lodge entry)',
      dates: 'fl. 1852',
      branch: 'moag',
      generation: 6,
      status: 'strong-lead',
      tagline: 'May 10, 1852 Newry Lodge #77 member — provisional match to Smiths Falls schoolmaster Stewart Moag',
      summary:
        'The Grand Lodge of Freemasons of Ireland register lists Stewart Moag in Lodge No. 77 at Newry, County Down on May 10, 1852 (with an unexplained right-margin date June 24, 1853). In Ontario, primary census, death, and 1897 Grand Lodge of Canada records document Smiths Falls schoolmaster Stewart Moag (c. 1823–Apr. 1, 1897) serving 38 years as secretary of St. Francis Lodge, No. 24. Because the Newry entry gives no age, family, or destination, identity between the Newry Mason and Andrew Moag’s father remains provisional.',
      tidbits: [
        {
          title: 'May 10, 1852 Newry Freemasons Register (Lodge No. 77)',
          text: 'The surviving Grand Lodge of Freemasons of Ireland ledger records Stewart Moag in Lodge No. 77 at Newry, County Down on May 10, 1852 (margin note June 24, 1853) — on the Down/Armagh border near the historic Annahilt/Boardmills Moag cluster, though the entry records no age, occupation, parentage, or emigration note.',
          confidence: 'verified'
        },
        {
          title: 'Parallel to Smiths Falls St. Francis Lodge No. 24 Secretary',
          text: 'The 1897 Grand Lodge of Canada proceedings (p. 231) confirm that Smiths Falls schoolmaster Stewart Moag (stuart-moag-ireland) served 38 years as secretary of St. Francis Lodge, No. 24 (c. 1859–1897), and his 1861 Montague census brackets emigration to c. 1851–53 — an arresting parallel to the 1852–53 Newry lodge dates that still requires a lodge demit/transfer or Irish parish record to prove one-man identity.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Keep the May 10, 1852 Newry Lodge #77 entry separate from verified Ontario schoolmaster stuart-moag-ireland (c. 1823–1897, St. Francis Lodge No. 24, Smiths Falls) until a lodge transfer, family record, or migration record proves they are the same man. Multi-leaf register control (Ancestry 60904, image group 43991_3082375_0009, frames 366, 369, 370 & 371): three consecutive entries on frame 370 read John Murdock (10 May 1852 | blank), Stewart Moag (10 [May 1852] | 24 June 1853), and Sam[l] Moore (10 [May 1852] | 14 May 1857); surrounding leaves supply NO column label for the right-hand dates — do NOT assign June 24, 1853 to a transfer, degree, certificate, departure, or death, or infer member signatures. Procedural, statutory, archival & Newry-directory guides (NO Moag entries; do NOT establish Irish schoolmaster employment, retirement, emigration, or Canadian affiliation): (1) John Robinson, Irish Masonic Certificates (Leicester, 1903, ed. J. T. Thorp, pp. 33–36, 50 & Plate VII) reprints the Grand Lodge notice for the year ending Dec. 27, 1852 requiring an existing member to produce a certificate to join another lodge (distinct from 1849 retirement returns; year-end notice cannot date a May event), attributes reporting all three degree dates to 1863 (do not back-project 1899 signature rules on p. 35), and illustrates Belfast Lodge #106 member William Galway’s two-date certificate (registered Oct. 2, 1865, certificate Mar. 2, 1866; lower panel changed in 1860 — later example only, neither defines Newry frame 370’s unlabeled right-hand date nor proves migration); (2) Grand Lodge of Ireland Constitutions (Dublin, 1858, pp. 67, 70–73, Rules 109, 118–119, 122–123) document separate 3-month returns for raisings vs. incoming transfers, Rule 122 signed/sealed Master & Secretary orders for Grand Lodge certificates, and Rule 123 retirement notices (postdates 1852); (3) Grand Lodge of Canada Book of Constitution (Hamilton, July 1859, CIHM 50895, pp. 47, 61–64, 69–70) specifies affiliation summonses stating prior/initiating lodge name and number, departure certificates, by-laws book signatures, and certificate margin signatures (admission may precede July 1859); (4) PRONI Education Archive Guide (pp. 36–37, ED/6 & ED/7) and Commissioners of National Education in Ireland 21st Report (for 1854, pub. 1855, pp. 152, 168, 176, 405–406, 409, 418) map Newry’s cross-border schools (Co. Armagh: Newry Model Schools rolls 5624–5626; Co. Down: High Street 243, Windsor Hill 6642–6643, Grinan 7100) and Inspector Alexander J. Simpson’s renumbering from District 13 (Dec. 1854) to District 20 (Sept. 1855), pointing to PRONI ED/6 correspondence books and NAI Dublin ED/4 pre-1899 salary volumes (provincial 1844–55, county 1856–70) — no Moag is named and the Irish schoolmaster hypothesis remains unproved; (5) Statutory Clerk-of-the-Peace filing series covering 1852–53: Unlawful Oaths (Ireland) Act 2 & 3 Vict. c. 74 (Aug. 24, 1839, §§II–III, pp. 747–748; continued by 7 & 8 Vict. c. 78, 8 & 9 Vict. c. 55 [July 31, 1845, p. 718 — enacted text continues Two Years despite "One Year" marginal slip], 11 & 12 Vict. c. 89 [Aug. 31, 1848, pp. 930–931], and 14 & 15 Vict. c. 48 §I [Aug. 1, 1851, pp. 398–399, continuing the amended Act for 5 years plus the next session]) exempted Irish Freemasons’ lodges only upon depositing a magistrate-attested certificate subscribed by TWO members AND registering the lodge’s name, meeting place/times, and the "Names and Descriptions of all and every the Members thereof" with the Clerk of the Peace on or before March 25 annually (so a listed member need not have signed the two-member certificate); (6) Archival transfer locator: the 32nd Report of the Deputy Keeper of the Public Records in Ireland (Dublin, 1900, Cd. 274, App. p. 55, Sched. III p. 96, Sched. IV pp. 97, 110–111 row 126) defines Freemasons’ and Friendly Brothers’ Memorials (1824–78) as listing member names and professions alongside the two-member oaths/certificates, records the Down Clerk’s secondhand 1885 report of losses in an 1856 office fire, and tabulates pre-1900 transfers spanning 1839–1876 for Co. Down (and 1824–1873 for Co. Armagh; 1841–1878 Dublin City) — historical transfer endpoints do NOT prove continuous annual coverage, post-1922 survival, or a Moag entry; (7) Later Newry institutional & namesake control: Edward Wyly’s 1868 Directory and Hand-book for Newry (title, preface, pp. 22, 29, 34, 79 — a householder list with zero Moag/Moak in the M sequence) shows St. Patrick (No. 77, 1st Tuesday 8 p.m.) and The Union (No. 23, 3rd Friday 8 p.m.) sharing Masonic Hall, Hill Street (distinct from Nelson No. 18 at the Savings Bank, and distinct from the public-subscription ground-floor Masonic News-room on p. 79), and lists High Street blacksmith Samuel Moore (p. 22) and Monaghan Street auctioneer/provision merchant Henry Wright (p. 29) as 1868 namesakes ONLY — proving neither 1852 premises/timetable nor identity with register entry Sam[l] Moore; (8) Predecessor Ontario lodge jurisdiction lead: Grand Lodge of Canada 1858 Proceedings (pp. 60–62, Especial Communication of the Antient Grand Lodge of Canada, Toronto, July 14, 1858) list "St. Francis Lodge, Smith’s Falls — W. Br. James Shaw, W. M." (predecessor #17 P.R. before union; zero mention of Moag, no inference from absence; keep St. Francis #35 Melbourne separate).',
      documents: [
        doc('stewartMoagNewry1852')
      ],
      sources: [
        { label: 'Grand Lodge of Freemasons of Ireland — Lodge No. 77, Newry, Co. Down (May 10, 1852, Frame 370 & Adjacent Leaves 366/369/371)', url: 'https://www.ancestry.com/imageviewer/collections/60904/images/43991_3082375_0009-00370' },
        { label: 'Grand Lodge of Canada Proceedings (1897, p. 231 — St. Francis Lodge No. 24, Archive.org)', url: 'https://archive.org/download/grandlodge1897onta/page/n234.jpg' },
        { label: 'Predecessor Lodge Lead: Grand Lodge of Canada Proceedings (July 14, 1858, pp. 60–62 — Antient Grand Lodge, St. Francis Smith’s Falls, W.M. James Shaw; No Moag Named, Archive.org)', url: 'https://archive.org/download/grandlodge1858onta/grandlodge1858onta.pdf#page=66' },
        { label: 'Statutory Filing Series: Unlawful Oaths (Ireland) Act 2 & 3 Vict. c. 74 §§II–III (1839, pp. 747–748 — Annual Mar. 25 Lodge Member Lists & Descriptions; Continued Through 1852–53 by 1845 c. 55, 1848 c. 89 & 1851 c. 48 §I, Legislation.gov.uk)', url: 'https://www.legislation.gov.uk/ukpga/Vict/2-3/74/pdfs/ukpga_18390074_en.pdf' },
        { label: 'Archival Series Locator: 32nd Report of the Deputy Keeper of the Public Records in Ireland (Dublin, 1900, Cd. 274, App. p. 55, Sched. III p. 96 & Sched. IV pp. 97, 110–111 Row 126 — Co. Down Freemasons’ Memorials 1839–1876 & 1856 Fire Note; No Moag Named, Archive.org)', url: 'https://archive.org/download/reportofdeputyke31irel/reportofdeputyke31irel.pdf' },
        { label: 'Later Newry Directory Control: Edward Wyly, Directory and Hand-book for Newry (1868, pp. 22, 29, 34, 79 — St. Patrick No. 77 & Union No. 23 at Masonic Hall, Hill St.; Namesake Samuel Moore; Zero Moag/Moak, Archive.org)', url: 'https://archive.org/download/directoryhandboo00unse/directoryhandboo00unse.pdf' },
        { label: 'Administrative Comparison: John Robinson, Irish Masonic Certificates (1903, pp. 33–36, 50 & Plate VII — 1852 Notice & Two-Date Specimen)', url: 'https://research2429.org.uk/wp-content/uploads/2018/12/Irish-Masonic-Cetificates.pdf#page=34' },
        { label: 'Procedural Research Guide: Grand Lodge of Ireland Constitutions (Dublin, 1858, pp. 67, 70–73, Rules 109, 118–119, 122–123, Archive.org)', url: 'https://archive.org/download/constitutionsoff00free/constitutionsoff00free.pdf#page=82' },
        { label: 'Procedural Research Guide: Grand Lodge of Canada Book of Constitution (July 1859, pp. 47, 61–64, 69–70 — Affiliation Summons & Signatures, CIHM 50895)', url: 'https://archive.org/download/cihm_50895/cihm_50895.pdf#page=64' },
        { label: 'Archive Guide: PRONI Ministry/Department of Education Archive (pp. 36–37 — ED/6 School Correspondence & NAI Dublin Pre-1899 ED/4 Salary Books; No Moag Named)', url: 'https://www.proni.gov.uk/files/proni/2025-12/Introduction%20-%20Ministry~Department%20of%20Education%20Archive.pdf#page=38' },
        { label: 'School & District Locator: Commissioners of National Education in Ireland, 21st Report (1854/1855, pp. 152, 168, 176, 405–406, 409, 418 — Newry Armagh/Down Rolls & Dist. 13 -> 20; No Moag Named, Archive.org)', url: 'https://archive.org/download/op1247620-1001/op1247620-1001.pdf#page=424' },
        { label: 'Irish Family Roots — Smiths Falls Stewart Moag (b. ~1823)', url: 'https://www.irishfamilyroots.com/' }
      ]
    },

    // =========================================================================
    // GENERATIONS 7–9 — Unbridged County Down Ulster-Scots Ancestral Cluster
    // (Chronologically aligned above Gen 6 Stuart Moag / Smiths Falls Stewart)
    // =========================================================================
    {
      id: 'john-moag-ballycrune',
      nextLookups: [
        "Compare Ballycrune and Ballymurphy across PRONI Kilwarlin ledgers D671/A/1/54 (1813–23) & D671/A/1/61 (1824–35), lease books D671/A/4/3 (1794) & D671/A/4/9A–9B (1802), and Ballycrune lease bundle D671/L/8/5 (1750–1849; boundary controls D671/M/8/17B/24, D3822/1/1A–3) for rent receipts or renewals under both Maag/Moag spellings.",
        "Locate the complete sheet of PRONI FIN/5/A/12 (and cross-check FIN/5/12) to date Ballycrune line 20, trace the Land Purchase file or conveyance for holding 14 plus the deed for the Orange Hall site 14c (and a Ballycrune 14 deed under D671/L/8/5 with explicit boundaries, lives & succession), and check Henry Snowdon/Snowden, Robert Gillespie & Joseph Gillespie across PRONI valuation revisions to test holding 13 against 14b before connecting Rush, Graham, or Gillespie neighbors to the earlier Moag tenancy.",
        "Request PRONI D671/C/170 (15 items, 1810–39 — correspondence of Rev. John Dubourdieu of Anahilt/Ballygroney, plausible match to the 1813/1824 Ballycrune lease life; keep Capt. Francis Dubourdieu D671/C/62 separate; neither John Moag is established as a correspondent) and D671/C/136 (Anahilt schools, 1812–29).",
        "Locate the original Mar. 6, 1931 Pavilion, NY letter (with Agnes’s letter, envelope & addressee) alongside Covington, Wyoming Co., NY naturalization records for James & Agnes Moag (1930 ED 61-14 sh. 2A, immig. 1883/1888, Na) and Loughaghery CR3/8/1 entries (#815877 John 1853, #816219 James 1865, #814700 Joseph 1867), and seek the County Down will spelled 'Moak' mentioned in James Moag’s recollection without substituting the 1891 William Moag administration or 1901 Ballylintagh will on surname alone."
      ],
      name: 'John Moag of Ballycrune',
      dates: 'b. pre-1782 – d. after 1829',
      birthYear: 1780,
      birthPlace: 'County Down, Ireland',
      deathPlace: 'Annahilt, County Down, Ireland',
      branch: 'moag',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Ballycrune 40s freeholder documented in PRONI 1813 & 1824 Lower Iveagh registers',
      summary:
        'Primary PRONI County Down Freeholders registers confirm a John Maag / Moag holding a 40-shilling freehold in Ballycrune under Mary, Marchioness of Downshire on January 15, 1813 (D/654/A3/1H, p. 12, No. 37, life John Dubourdieu — distinguished on the same page from John Moak of Ballymurphy) and again on July 22, 1824 (D/654/A3/1T, p. 94, No. 388, life Rev. John Duberdieu). Kinship to Ballymurphy or Ontario Moags remains unconfirmed.',
      tidbits: [
        {
          title: 'PRONI 1813 & 1824 Freeholders Distinguish Ballycrune from Ballymurphy',
          text: 'Page 12 of PRONI D/654/A3/1H (Hillsborough, Jan. 15, 1813) registers BOTH John Moak of Ballymurphy (No. 27, life John Moak) and John Maag of Ballycrune (No. 37, life John Dubourdieu) on the exact same day; D/654/A3/1T (p. 94, No. 388, July 22, 1824) re-registers John Moag of Ballycrune under life Rev. John Duberdieu. Neither freeholder roll supplies an age, lease start date, spouse, or parentage.',
          confidence: 'verified'
        },
        {
          title: 'Annahilt Emigration Research Lead (Irish Family Roots)',
          text: 'Genealogist Donna Moughty’s County Down research (irishfamilyroots.com / moughty.com) traces an Annahilt branch through William Stewart Moag (buried at Loughaghery Presbyterian graveyard, 1879), most of whose surviving children emigrated to the United States (Upstate New York and Pittsburgh), placing the Ontario Smiths Falls Moag lead within the same small Annahilt/Boardmills surname network.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Primary PRONI freeholder scans confirm Ballycrune tenancy in 1813 and 1824 separate from Ballymurphy (both listing Rev. John Dubourdieu / John Duberdieu as the lease life, with no kinship implied). Measuring-life, tithe, freeholder-control, valuation, probate & statutory checks (none proves Ballycrune–Ballymurphy–Ontario descent or Moag authorship): (1) Measuring life Rev. John Dubourdieu: PRONI T/761/20 p. 33 line 17 (119_0331.png, Dromore Diocese clergy list) visually reads "Revd John Dubourdieu | Drumgoolan" (final cursive clearly "-ieu", correcting PRONI’s index "Dubourdiew"), with Revd W. B. Forde at Anahilt ten lines above (no date, signature, or Moag link on the sheet); the Aug. 3, 1839 Limerick Chronicle (deaths col. 1) notices his death at Broom-mount as rector of Drumgooland & Drumballyroney, aged 86 (paired with PRONI DIO/1/25/C/2A–B, D2838 & D2798/3/51). Because Jan. 15, 1813 predates the July opening of Kilwarlin 4th rentals (D671/R/8/4 & /4A), start Ballycrune checks in ledger D671/A/1/51 (1806–16), 3rd rental lease notes D671/R/8/3 (1810–12), D671/R/8/22–23A (1824–25), and D671/R/8/51A, /52 & /53A (1839–40). (2) 1829 tithe vs. 1863 Griffith parcel & acreage controls: PRONI FIN/5/12 (30 Oct. 1829 Anahilt 14-p. rental, examined by William Moore Nov. 1834; 3,834 acres / £367 5s 4d totals need full heading check) matches the Ballycrune p. 3 heading sequence better than generic FIN/5/A/12 (source copy undated/unresolved); full provisional transcription of all 21 rows on Ballycrune p. 3 (via Irish Family Roots) places John Moag in both grantee and occupier columns at row 20 (14a 2r 15p, £1 7s 7½d, undivided — three subdivided rows on the same sheet reconcile exactly: row 4 3.1.27+3.1.27+3.1.26=10.1.0, row 7 4.2.27×2=9.1.14, row 11 14.1.4×2=28.2.8; inspect full pages before fixing volume/date). ONLY if row 20 is converted from Plantation to Statute acres (×(7/5.5)² ≈ 23.64 statute acres, cf. Gibson 1762 / Maynooth thesis) does it approach Griffith 14a (23a 3r 5p, William Moag) AND Plot 1 (23a 3r 15p), while Griffith Annahilt p. 61 places John Matthews at Nos. 19–20 (20a = 33a 1r 25p), proving parcel numbers CANNOT be carried forward from 1829 to 1863 without checking bounds in D671/L/8/5. (3) Ballycrune PRONI Freeholder neighborhood controls (127 distinct Ballycrune address line references + 2 property-supplement rows across 1B/1H/1T/DOW/T761, 66 visually verified; zero Moag/Moak outside John’s 1813/1824 rows and no kinship inferred): PRONI D/654/A3/1B p. 276 (079_2761.png, "Ballycrune — Ld Downshire") holds a single 23-line block (two lines for George Maxwell; 23 duplicated PRONI catalogue pointers resolve to this same scan) with zero Moag/Moak entries; 12 D/654/A3/1H & 9 D/654/A3/1T comparison scans document address-vs-property divergence (1H E10 William Erwin lives in Ballycrune / holds in Carricknedariff; 1T P84 William Patterson & P88 John D. Patterson live in Ballycrune / hold in Ballyworfy; conversely 1T M305 Abraham Matthews [Maghryconluce] & M312 Alexander Moreland [Carricknedarriff, same James & David Moreland / Wm. Cowan lives as 1H M96] hold in Ballycrune while living outside), same-day namesake separation (1T p. 86, 095_0101.png, Sept. 29, 1824 separates G213 Robert Gillespie of Ballykeelloughern [life Hugh Hamilton] from G214 Robert Gillespie of Ballycrune [life Robert Gillespie]), and recurring neighbor life trios (Beatty, Brown, Ferguson, Maxwell/Magill, McElroy/Kilpatrick, McCherry, McTeer, McKee, Preshagh P23–25/P71–73, Scott S151/S304, Youart Y1/Y4/Y5); and PRONI T/761/19 p. 38 (118_0381.png, Lower Iveagh Barony) records line 6 No. 228 John Scott of Ballycrune (£10) separately from line 25 No. 248 Hu. Spiers of "Ballycrum" (£10, visually ending "-m", excluded from the exact Ballycrune set and kept apart from p. 3 row 19 Hugh Spe[a/e]rs). (4) Later Ballycrune holding 14 valuation continuity (no proof of 18th-c. lease or kinship): PRONI VAL/12/B/20/1B pp. 46–47 reconcile the exact 2-rood / 10s. land deduction from 14 against entry 14c (Orange Hall trustees; buildings assessed separately) without bridging back to undated line 20; VAL/12/B/20/1D img 50 (1897–1914) shows Jas Rush at 14 (23a 1r 5p, replacing Mary Moag in Book C) and VAL/12/B/20/1E img 10 (1915–29) shows James Rush with a later red alteration possibly Graham (date & identity uncorroborated). Locality-only PRONI Belfast will-register comparisons (clerk copies; NO Moag authorship, holding number, or kinship established): (a) John Rush of Ballycrune (will June 30, 1890, probate Apr. 24, 1891 to Rev. John Nesbitt Moorhead & Samuel Patterson of Ballycrune, reserving right of James Gibson [of Ballymurphy/Ballyworphy]; Book 40 pp. 139–140, No. 439, id=199730; p. 140 top lines complete grant above unrelated No. 440 Alexander Watson) leaves his farm to his wife and daughters Elizabeth & Elenor for life, remainder to son James, plus 2-year educational provision for son John — no holding number (`14` unstated) and no Moag transfer; do NOT equate son James with the later Book D/E occupant of 14 without intervening records (separate John Rush d. Sept. 21, 1936, admin. to Thomas James Rush, no image); (b) William Graham of Ballycrune, Gentleman (will Nov. 30, 1898, proved June 19, 1899; Book 55 pp. 221–222, No. 781, id=223161; p. 222 top attestation above unrelated No. 791 Ann Gilmore) names Samuel & James Patterson of Ballycrune executors, leaves 3 Belfast houses (2, 4, 6 Rathmore St., Ballymacarrett) to Mrs. Agnes Patterson and legacies to Martha Rea & brother Samuel Graham — second witness reading is uncertain (`John Kirk` / possibly `John Rush`, certainly NOT the John Rush who died in 1890), with NO demonstrated tie to James Graham or holding 14 (separate 1943 admin. for James Graham of Ballycrune, d. Feb. 4, 1942, widow Mary, & 1877 Clintagh John Graham admin., no images, are locality leads only); (c) Charles Gillespie of Ballycrune (will Jan. 13, 1866; d. Mar. 7, 1874; probate Feb. 26, 1909; Book 75 pp. 77–78, No. 333, id=258393 — cf. Ballycrune 1829 p. 3 row 21 & 1863 Griffith p. 60 no. 13 immediately preceding William Moag at 14a) provides for wife Ellen, daughters Mary/Ellen/Agnes/Eliza, and residuary son Robert (executors sons Robert, Charles & Joseph), witnessed by Joseph Gillespie and "Henry Snowd[e/o]n X his mark" (no witness address; compares with 1863 Henry Snowdon under William Moag at 14b without proving identity or holding continuity); (d) James Patterson of Ballycrune (will Feb. 26, 1906; Book 76 pp. 403–404, No. 1413, id=260209; wife Agnes, son Robert; witnesses Samuel Hanna & J. N. Moorhead) explicitly directs a £10 headstone for "my late brother in law William Graham" (linking directly to Graham’s 1898 will B-0055-0221 naming James Patterson executor — check which marriage made them brothers-in-law; no Moag proof); and (e) John Mateer of Ballycrune (will Aug. 15, 1891, codicil Sept. 29, 1891, probate Jan. 4, 1893 to Thomas McKee reserving widow Anna; Book 44 p. 1, No. 2, id=205005) divides his farm by lot between sons Joseph & John (£50 emigration buyout; compares with earlier row 9 Mateer without proving continuity or Moag tenancy). (5) Marriage & signature controls: UHF public record 10478475 shows "John Moag & Anne, 1804" (inspect PRONI CR3/8/1 since MIC1P/119/1 skips 1811–29); and under the Marriages (Ireland) Act 1844 (7 & 8 Vict. c. 81 §§LXIV, LXV, LXVII & Sched. G, pp. 684–686, 696), two signed numbered books plus separate quarterly certified copies existed, so the 1852 Loughaghery William Moge × Mary Rush (#52; check CR3/8/3) crop alone cannot establish original vs. copy or identify which John witnessed. (6) Family-recollection & Pavilion/Covington NY collateral test leads (NONE establishes kinship to Stewart or Ballycrune/Boardmills descent): unsigned March 6, 1931 typed transcription attributed to James Moag (66) of Pavilion, NY recalls father William S. Moag, grandfather John Moag ("spelled his name Moak in his Will"), tentative Boardmills burial "William am not shure," son Alfred, brothers John (Bangor) & Joseph (Belfast), and Smith Falls teacher "James Moag"; PRONI Belfast Will Calendar administration (Jan. 28, 1891, farmer William Moag of Ballycrune, d. Sept. 20, 1879, £610 6s., to widow Mary) gives no parents and must NOT be substituted for the reported Moak will. Cross-county 1930 U.S. Census Covington Town, Wyoming Co., NY (NARA T626 r1670, ED 61-14 — adjacent to Pavilion, Genesee Co., NY, NOT Covington, KY) locates strong writer candidate James Moag on Sheet 2A (Apr. 7, 1930, dw. 36 fam. 36, lines 34–37, n297: James 64, farm laborer, m. age 23, b. North Ireland, immig. 1883 Na; wife Agnes 60, m. 21, b. North Ireland, immig. 1888 Na; NY-born sons Hugh 34 [road laborer, WWI veteran] & Alfred 24 [farm laborer]; no parents or Irish cousins named) alongside same-ED comparison Howard T. Moag on Sheet 7B (Apr. 22, 1930, lines 73–74, n308: farmer age 30, b. NY to North Ireland parents, wife Viola 20 — no kinship stated). UHF public index crosswalk (father William / mother surname Rush, 1852–90; finding aid only, check CR3/8/1 originals) returns 1852 William Moag × Mary Rush (#432973 / #10478321) and 11 child rows including John (1853, #815877), William Stewart (1855), James (1865, #816219), and Joseph (1867, #814700) — distinct from father Stewart’s rows (#816292/#816503) and proving neither 15 siblings nor an unbroken Boardmills line.',
      documents: [
        doc('johnMoagFreeholders1813'),
        doc('johnMoagBallycruneFreeholders1824')
      ],
      sources: [
        { label: 'PRONI County Down Freeholders — D/654/A3/1H, p. 12, Nos. 27 & 37 (Jan. 15, 1813)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=85&PageNo=12&LineNum=50&Result=2' },
        { label: 'PRONI County Down Freeholders — D/654/A3/1T, p. 94, No. 388 (July 22, 1824)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=95&PageNo=18&LineNum=7&Result=1' },
        { label: 'Measuring-Life Control: PRONI T/761/20 p. 33, Line 17 — Dromore Diocese Clergy List, Revd John Dubourdieu at Drumgoolan (Cursive "-ieu" vs. Index "Dubourdiew"; Revd W. B. Forde at Anahilt; 119_0331.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/119_0331.png' },
        { label: 'Measuring-Life Lead: Limerick Chronicle — Death Notice of Rev. John Dubourdieu, 86, Broom-mount (Aug. 3, 1839, Limerick Local Studies)', url: 'https://limericklocalstudies.ie/wp-content/uploads/obits/1839/08%2003%2039.pdf' },
        { label: 'Working Transcription: Ballycrune Applotment p. 3, Rows 1–21 — Row 20 John Moag (Grantee & Occupier, 14a 2r 15p, £1 7s 7½d; Divided Rows 4, 7 & 11 Reconciled; Via Irish Family Roots)', url: 'https://www.irishfamilyroots.com/post/best-genealogy-sites-for-irish-research-proni' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1B p. 276 — Ballycrune (Ld Downshire) 23-Line Block (Zero Moag/Moak; 23 Duplicated Pointers; 079_2761.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/079_2761.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 1 — Ballycrune Entries B30, B31 & B34 (Beatty; 085_0011.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0011.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 2 — Ballycrune Entry B85 (Hugh Brown; 085_0021.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0021.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 3 — Ballycrune Entries B179 & B180 (William Beatty; 085_0031.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0031.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 6 — Ballycrune Entries E9, E10 (Carricknedariff Property), E24 & F9 (Erwin & Ferguson; 085_0061.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0061.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 7 — Ballycrune Entries F36, F37 & G16 (Ferguson & Gillespie; 085_0071.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0071.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 8 — Ballycrune Entry G110 (Robert Gillespie; 085_0081.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0081.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 13 — Ballycrune Entries M96–M100 & M195 (Moreland, Maxwell, Magill & Mathews; 085_0131.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0131.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 15 — Ballycrune Entries Mc96, Mc97, Mc140 & Mc154 (McElroy, McCherry & McTeer; 085_0151.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0151.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 16 — Ballycrune Entries Mc207, Mc212 & Mc265 (McKee, McCherry & McTeer; 085_0161.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0161.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 17 — Ballycrune Entries P23 & P24 (James & Joseph Preshagh; 085_0171.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0171.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 20 — Ballycrune Entry S151 (John Scott; 085_0201.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0201.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1H img 22 — Ballycrune Entries Y1 & Y4 (William Youart; 085_0221.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0221.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1T img 1 — Ballycrune Entries B266 & B267 (William Beatty; 095_0011.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0011.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1T img 2 — Ballycrune Entry B282 (Hugh Brown; 095_0021.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0021.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1T img 10 — Ballycrune Entry G214 Robert Gillespie (Distinguished Same Day from G213 Ballykeelloughern; 095_0101.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0101.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1T img 14 — Ballycrune Entry K77 (David Kilpatrick, McElroy Lives; 095_0141.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0141.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1T img 19 — Ballycrune Entries Mc402, Mc412 & Mc425 (McCherry, McTeer & McKee; 095_0191.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0191.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1T img 21 — Ballycrune Entry Mc490 (Joseph McTeer; 095_0211.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0211.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1T img 22 — Ballycrune Entries P71–P73 (Preshagh) & P84 William Patterson (Ballyworfy Property; 095_0221.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0221.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1T img 26 — Ballycrune Entry S304 (Joseph Scott; 095_0261.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0261.png' },
        { label: 'Neighborhood Control: PRONI D/654/A3/1T img 29 — Ballycrune Entry Y5 (William Youart; 095_0291.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0291.png' },
        { label: 'Neighborhood Control: PRONI T/761/19 img 38 — Lower Iveagh No. 228 John Scott (Ballycrune) vs. No. 248 Hu. Spiers ("Ballycrum" Exclusion; 118_0381.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/118_0381.png' },
        { label: 'Neighborhood Index: PRONI Freeholders Search — Ballycrune Address & Property Crosswalk (127 Distinct Line Refs + 2 Property Supplements; 66 Visual Readings)', url: 'https://apps.proni.gov.uk/Freeholders/' },
        { label: 'Statutory Rule: Marriages (Ireland) Act 1844 (7 & 8 Vict. c. 81, §§LXIV–LXVII & Sched. G — Dual Signed Registers vs. Quarterly Copies, Legislation.gov.uk)', url: 'https://www.legislation.gov.uk/ukpga/Vict/7-8/81/pdfs/ukpga_18440081_en.pdf#page=20' },
        { label: 'Parcel-Number Control: Griffith’s Valuation Annahilt p. 61 — John Matthews at Ballycrune Nos. 19–20 (Libraries Ireland)', url: 'https://griffiths.librariesireland.ie/page/83067' },
        { label: 'Survey-Unit Reference: Plantation vs. Statute Acreage Comparison (Maynooth Thesis Sec. 2.4.1, pp. 107–108, citing Gibson 1762)', url: 'https://mural.maynoothuniversity.ie/id/eprint/2568/1/Thesis_CD.pdf#page=122' },
        { label: 'Later Holding Control: PRONI VAL/12/B/20/1D img 50 — Ballycrune 1897–1914, Jas Rush at 14 (23a 1r 5p)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1D/IRELBEL1D_VAL12B-20-1D_M_00050.jpg' },
        { label: 'Later Holding Control: PRONI VAL/12/B/20/1E img 10 — Ballycrune 1915–29, James Rush & Later Alteration at 14', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1E/IRELBEL1D_VAL12B-20-1E_M_00010.jpg' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 40 p. 139 — John Rush of Ballycrune, No. 439 (Dated June 30, 1890; Proved Apr. 24, 1891; No Holding No. or Moag Link)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0040-0139-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 40 p. 140 — John Rush Grant Continuation (Top Lines Reserving Right of James Gibson; Below Unrelated No. 440)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0040-0140-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 55 p. 221 — William Graham of Ballycrune, No. 781 (Dated Nov. 30, 1898; Proved June 19, 1899; No Holding 14 or Moag Link)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0055-0221-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 55 p. 222 — William Graham Attestation (Top Only; Uncertain 2nd Witness Reading; Below Unrelated No. 791 Ann Gilmore)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0055-0222-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 75 p. 77 — Charles Gillespie of Ballycrune, No. 333 (Jan. 13, 1866; Compare No. 13 Beside Wm. Moag 14a)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0075-0077-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 75 p. 78 — Charles Gillespie Residue to Son Robert & Witness "Henry Snowd[e/o]n" Mark (d. 1874; Probate Feb. 26, 1909)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0075-0078-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 76 p. 403 — James Patterson of Ballycrune, No. 1413 (Feb. 26, 1906; Wife Agnes & Son Robert)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0076-0403-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 76 p. 404 — James Patterson £10 Headstone for Late Brother-in-Law William Graham (Compare Book 55 p. 221)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0076-0404-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 44 p. 1 — John Mateer of Ballycrune, No. 2 (Aug. 15 & Sept. 29, 1891; Grant Jan. 4, 1893; No Moag Link)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0044-0001-0.png' },
        { label: 'Marriage Index Comparison: UHF Antrim & Down Marriages — John Moag & Anne (1804, #10478475; Test 1814 Loughaghery CR3/8/1)', url: 'https://ulsterhistoricalfoundation.com/genealogy-databases/irish-marriage-records-co-antrim-co-down-c-1660-1930?s_HSurname=Moag&start=1750&end=1844' },
        { label: 'Family-Recollection Lead: Mar. 6, 1931 Pavilion, NY Typed Transcription (Attributed to James Moag — Irish Family Roots)', url: 'https://www.irishfamilyroots.com/post/re-read-everything' },
        { label: 'Collateral Writer Test: 1930 U.S. Census Covington, Wyoming Co., NY, ED 61-14 Sh. 2A — James (64), Agnes, Hugh & Alfred Moag (T626 r1670 n297, Archive.org)', url: 'https://archive.org/details/newyorkcensus00reel1670/page/n297/mode/1up' },
        { label: 'Collateral Comparison: 1930 U.S. Census Covington, Wyoming Co., NY, ED 61-14 Sh. 7B — Howard T. (30) & Viola Moag (T626 r1670 n308, Archive.org)', url: 'https://archive.org/details/newyorkcensus00reel1670/page/n308/mode/1up' },
        { label: 'Index Crosswalk: UHF Antrim & Down Births/Baptisms — Father William Moag & Mother Surname Rush (1852–90, 11 Rows incl. John 1853, James 1865, Joseph 1867)', url: 'https://ulsterhistoricalfoundation.com/genealogy-databases/irish-birth-baptism-records-co-antrim-co-down-c-1660-1930?s_Surname=Moag&s_MotherSurname=Rush&s_FatherFirstname=William&start=1852&end=1890' },
        { label: 'Probate Index Lead: PRONI Belfast Administration — Farmer William Moag of Ballycrune (d. Sept. 20, 1879; Grant Jan. 28, 1891 to Widow Mary, £610 6s.)', url: 'https://www.irishfamilyroots.com/post/wills-and-administrations-after-1858' },
        { label: 'PRONI eCatalogue Locators: FIN/5/12 (30 Oct. 1829 Anahilt Tithe) vs. FIN/5/A/12, Kilwarlin D671/A/1/51–61, D671/R/8/3–53A, D671/L/8/5, D671/C/170, DIO/1/25/C/2A–B & CR3/8/1–3', url: 'https://apps.proni.gov.uk/eCatNI_IE/SearchPage.aspx' },
        { label: 'Ros Davies’ Co. Down Surname Index — Moag (Annahilt / Ballycrune)', url: 'https://freepages.rootsweb.com/~rosdavies/' },
        { label: 'Irish Family Roots / Moughty.com — Separating the John Moags', url: 'https://www.irishfamilyroots.com/' }
      ]
    },
    {
      id: 'stewart-moag-1783',
      nextLookups: [
        "Inspect the original 1st Boardmills Presbyterian register (PRONI MIC1P/72/2: July 1783 & Apr. 1786 entries, 1824–42 disciplinary/certificate records, 1823–44 marriages) alongside open microfilm PRONI MIC637/2 (open substitute for closed D1759/1/D/2 [Boardmills copies 1782–1889 with burial notes] & D1759/1/C/1 [1789–1923 inscriptions]; reject D1693/2 [Fitzsimmons/Edgar]) and Loughaghery records (CR3/8/1, CR3/8/4).",
        "Inspect Downshire/Kilwarlin estate records at PRONI: Ballymurphy leases (D671/L/8/13 — seeking signed counterpart or mark for Nov. 1, 1830), estate transfers before Jan. 3, 1866 under William Rea & Alexander Moag plus 1866–67 Hillsborough Office deposit books, lease books (D671/A/4/18, /22, /34, /39), rentals around Nov. 1830 & post-1841 (D671/R/8/11, /22, /31, /33, /34 & /34A, /35, /56 & /57A [testing Gustavus H. Reilly’s July 29, 1841 death]), and later Ballymurphy/Ballylintagh rentals (D671/R/8/93, /99, /135, /136 & /136A [1895], /137, /149).",
        "Check the original Aug. 15, 1860 civil marriage return (John Moag, father Stewart, m. Eleanor McMaster, father James), Loughaghery CR3/8/1 (1835 Mary; Rush-filtered entries #815877/#816219/#814700) & CR3/8/4 (1860 John & Ellen / 1875 Alexander & Elizabeth), both Joseph Scott marriages (1845 Margaret vs. 1854 Isabella) for the bride’s father, Killaney Feb. 2, 1858 register (William Dunwoody × Mary Moag), Banbridge Guardians’ 1909 dispensary minutes & 1910 registrar returns for Dr. J. H. Moag, PRONI probate papers for John Dunwoody (1863 Carrickmadrow / 1888 Magheradroll), 1912–14 Belfast rate/valuation books for 7 Geoffrey St. vs. 112 Silvio St., and the original Mar. 1931 Pavilion letter (with Agnes’s letter & envelope) to test collateral links without equating any of them to the 1783 Boardmills child."
      ],
      name: 'Stewart Moag (1783)',
      dates: 'b. July 4, 1783',
      birthYear: 1783,
      birthPlace: 'Boardmills / Saintfield, County Down, Ireland',
      branch: 'moag',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Born July 4, 1783 in 1941 Boardmills copy; possible match to 1818/1830 Ballymurphy Stewart Moak',
      summary:
        'A 1941 typescript copy of 1st Boardmills Presbyterian Church birth dates lists Stewart (4th child) born July 4, 1783 to John Moag and Mary Petticrew (residence dittoed Saintfield; birth date rather than confirmed baptism). Separately, PRONI records an adult Stewart Moak in Ballymurphy on September 1, 1818 (40s freeholder, life John Moak) and in a November 1, 1830 red-ink lease update — neither of which states kinship or proves identity with the 1783 infant.',
      tidbits: [
        {
          title: 'PRONI Sept. 1, 1818 Freeholders & 1830 Ballymurphy Lease Update',
          text: 'PRONI D/654/A3/1H (p. 14, No. 206, Hillsborough, Sept. 1, 1818) registers Stewart Moak of Ballymurphy (40s freehold under the Marchioness of Downshire, life John Moak), and the Ballymurphy lease register adds a Nov. 1, 1830 red-ink entry for Stewart Moak (19A 1R 9P, life Gustavus H. Reilly, age 17 — cf. Burke’s 1847 Landed Gentry Vol. II p. 972: Gustavus Handcock Reilly of Scarvagh, b. Feb. 1813, d. July 29, 1841, plus Hart’s Army Lists 1839/1841/1842 tracing Lt. G. H. Reilly, 1st West India Regt., Fort Adj. at Dominica, listed under 1842 Deaths pp. 549–550; officer identity as lease life unproven) beneath John Moak’s 1805 row. Neither entry includes the word "son" or links him directly to the July 4, 1783 Boardmills birth entry.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Unbridged County Down collateral leads & indexes (NONE proves identity with the 1783 child or the Ontario Smiths Falls line; no family autographs): (1) Ros Davies & UHF public index cross-checks (search filters only; originals uninspected): father Stewart (1799–1855) returns Sarah Jane (1829, #816292) & Mary (1835, #816503) to test alongside bride marriages Margaret × Joseph Scott (1845), Sarah Jane × James McIlwain (1846) & Mary × William Dunwoody (1857 — compare 1901 Killaney/Carrickmaddyroe No. 25 Forms A/B1 [nai000748069/041/042] for farmer John Dunwoody [age appears 41 vs. indexed 40], widowed mother Mary 65 & uncle Jas. 68, 15 outbuildings whose types are skipped by B2 044/045 — do not infer types or maiden name). Carrickmaddyroe PRONI Valuation Books (VAL/12/B/20/15A–15D, 1866–1923) distinguish William Dunwoody at 33A b (£2 15s., under lessor John / Reps John Dunwoody, obs. 87 — neither kinship nor death year proved) from John’s holdings 33A a (14a 1r), 33B (11a 0r 15p), and 34 (58a 0r 5p), overlaid c. 1901 by Thomas Welsh/Welch (no Dunwoody kinship proved); PRONI Belfast Will Book 5 pp. 382–384 (No. 2421, dated Feb. 9, 1860, d. Apr. 1, 1862, probate Apr. 20, 1863, distinct from Magheradroll John d. Oct. 14, 1886) records Carrickmadrow farmer John Dunwoody leaving his farm to wife Eliza and naming ONLY daughters Agnes Dunwoody, Margaret Jamison (husband David), and Jain Cleland (husband William) — omitting any son William, daughter Mary, or Moag tie, keeping him separate from the 1901 household. Mother-surname McMaster (1859–1900, father John) lists Isabella (1862), Agnes Ellen (1863), Susanna (1864), William Stuart (1866), James Henry (1868), Margaret (1870) & Alexander (1873; cf. 1860 McMaster, 1875 Blakely, 1886 Samuel Laird × Isabella [#126324] & 1905 Kirk marriages). (2) Collateral physician Dr. James Henry Moag (no proven link to 1783 Stewart): 1901 Saintfield No. 47 (Downpatrick St., 9 rooms, Forms A/B1 nai000748833/8782 — Dr. James H. Moag 32, widowed sister Isabella Laird 39 & nephew Samuel W. C. Laird 12), 1911 Loughbrickland / Bovennett No. 4 (11 rooms, 6 outbuildings incl. 2 coach houses, Forms A/A2/B1/B2 nai002153833/34/25/27 — Edinburgh physician Dr. James Henry Moag [visible age again reads 32 — retain 1901/1911 age conflict!], sister Maggie 29 & cousin/chauffeur; census House 4 != valuation map 53), PRONI Bovennett Valuation Books VAL/12/B/16/18C–18D (1891–1920, pp. 15–16, map 53 [0a 2r 18p, lessor James Little -> Joseph Sands] & exempt dispensary in 53 [half rent £2 10s.] — Dr. J. H. Moag succeeds struck Dr. Francis Heron c. 1905; green 09 margin note on 18D p. 16 tentatively reads "Temporarily disused as a dispensary owing to Dr Moags eviction / He is back in [...] again and this room is again the dispensary" before purple 1915 removal adds value back to 53 — neither eviction date/circumstances nor physical return in 1912 can be dated from overlapping clerk revisions), and PRONI Will Calendar Belfast administration (d. Dec. 9, 1911; granted Jan. 15, 1912 to spinster Maggie Leslie Moag, £549 5s. 0d., relationship unstated; cf. 1910 Ulster Directory medical officer & registrar). (3) Ballylintagh & Ballymurphy holdings 28–30 across PRONI Valuation Books VAL/12/B/20/1A–1E (1866–1929, no proof of 18th-c. lease identity): Book B img 14 (1876–85: John Moag at Ballymurphy 28 [7a 3r 25p], 29 [2a 2r 10p] & 30 [19a 2r 15p]), Books C–E imgs 14/35 (1895–1929: Wm Peake replacing John in fee, 28+29 consolidated to 10a 1r 35p), while John replaced Martin Shaw at Ballylintagh 30/31/31a/35 in 1895 -> 1901 Form A (no. 2, John Moag 73, Ellen 65, Maggie 29, Alexander 27), Belfast will #1681 (d. Jan. 11, 1908, £673 13s.), 1911 Form A (no. 14, Alex Moag 38, Annie 28), and Book E imgs 28–29 (1915–29: Alex Moag in fee at Ballylintagh 30/31 & 35 [7a 1r 20p] — separate townland from Peake’s Ballymurphy 30). (4) Ballymurphy holding 36 (separate adult Alexander Moag, d. June 8, 1906, Belfast admin. Dec. 9, 1908): Books A–D imgs 13/16/15/16 (Alexr Moag 30a 2r 30p at 36a & lessor to Gordon Scott at 36b; 1903 vacancy struck in red), 1901 Form A (no. 2, Alexander 70, Lizzie 49, Alexander 24, Mary Agnes 22, James Rea 18, Agnes Carlisle 58), 1911 Form A (no. 3, James Rea Moag 28, Mary Agnes 30, Agnes Carlisle 70), Sept. 28, 1912 Hillsborough Ulster Covenant (M0028850006), and Book E imgs 36–37 (1915–29: Jas Rea Moag in fee 30a 2r 30p, while Alexr Moag still printed in lessor column on vacant 36b — unchanged lessor column cannot prove survival!). Seven Ballymurphy/neighbor PRONI Belfast registered wills (all clerk’s register copies — no original signatures, no proven link to 1783 Stewart) plus Griffith p. 55, VAL/12/B/20/1A pp. 8–10 & UHF public index comparisons illuminate the Ballymurphy 36a transfer and neighbor web: (a) William Rea of Ballymurphy (B-0009 pp. 796–797, #4295, Jan. 3, 1866; d. Ballykine Feb. 22, 1866; effects under £450) directs "the proceeds of my farm which is sold to Alexander Moag" into the Hillsborough Office for four Scott grandchildren (Wm. Rea, Mary, Eliza & Isabella Scott; son-in-law Joseph Scott £10) and names Ballymurphy farmers John Moag & Robert Swords executors (probate Feb. 25, 1867 to John Moag, power reserved to Swords — independently pointing to purchase for holding 36a without stating map number or sale date); (b) William Black of Ballymurphy (B-0007 pp. 252–254, #3154, will Jan. 4, 1856, codicil June 1, 1864 appointing Rev. Thomas Black of Aughmagurgan, d. Nov. 4, 1864, proved Dec. 8, 1864) has codicil witnesses John Moag, William Kee & William Rea; (c) Nancy May Black, widow of Ballymurphy (B-0028 pp. 456–457, #83, dated June 29, 1875 [visually 29th, not 20th], proved Jan. 28, 1885 by William Black; do not equate with 1856 Nancy on name alone) has witnesses William Kee & Alexander Moag; (d) John Shilliday of Ballykine (B-0030 pp. 63–64, #255, Dec. 4, 1884, proved Mar. 23, 1885) appoints Francis McMaster of Ballykine & Alexander Moag of Ballymurphy executors; (e) Robert Stokes of Ballymurphy (B-0033 pp. 494–495, #91, Dec. 1888, proved Jan. 28, 1889) has witnesses Rev. John Nesbitt Moorhead & Ellen Moag (no address; unproved link to Ballylintagh Ellen); (f) William Spratt of Growall (B-0070 p. 206, #730, Oct. 8, 1903, proved May 21, 1906) appoints Joseph Coulter Jr. & an unaddressed Alexander Moag executors; (g) John Boyd of Ballymurphy (B-0005 pp. 367–369, #2398, Dec. 14, 1861, d. Jan. 25, 1863, proved Mar. 30, 1863) devises numbered farms No. 1 (~9 Irish acres) & No. 24 (~8.5 Irish acres) — cautioning against mechanically aligning 1816 lease rows (Boyd 25, Moak 28, Rea 29), Irish acres & Griffith statute numbers; (h) Griffith’s Valuation Co. Down p. 55 & PRONI VAL/12/B/20/1A pp. 8–10 track these same Ballymurphy neighbors (1a John Boyd replaced; 4 James -> Robert Stokes; 10a/b–d Robert Swords; 14b William Kee under Crothers; 15b Gordon Scott struck "down"); and (i) UHF public index comparisons (#814231 Alexander 1876, #814234 Mary Agnes 1878, #814245 James Rea 1880 [conflicts with 1901/1911 ages 18/28; name Rea alone proves no kinship to seller William Rea]; Joseph Scott × Isabella [Rea filter] 1854 #383125/#10480468 vs. 1845 Margaret [Moag filter] & 1853 Margaret Scott #754586 — Rea’s will names no Margaret Scott, so keep both Joseph Scott marriages separate). (5) Critical Belfast namesake control: 1911 census of 19 Donegall Rd., Belfast (Kirk household, nai001475841/42) separately enumerates Down-born bread server Alexander Moag (30) & wife Margaret Sarah (29) — exact address on 1912 Belfast Ulster Covenant signatures (M0045640005 & W0045830009; do NOT conflate with Ballylintagh farmer Alexander Moag). (6) Collateral tests of the Mar. 6, 1931 Pavilion, NY recollection (NONE proves descent from 1783 Stewart or Ballymurphy cousinship; do NOT conflate the Smiths Falls namesake with teacher Stewart): (a) 1930 Covington Town, Wyoming Co., NY (ED 61-14, T626 r1670 — adjacent to Pavilion, Genesee Co., NY, NOT KY): Sheet 2A (n297, Apr. 7, dw./fam. 36) enumerates North Ireland-born farm laborer James Moag (64, m. 23, immig. 1883 Na), Agnes (60, m. 21, immig. 1888 Na), and NY-born sons Hugh (34, road laborer, WWI vet) & Alfred (24, farm laborer) — strong candidate for the letter writer — while Sheet 7B (n308, Apr. 22) lists Howard T. (30, NY, North Ireland parents, farmer) & Viola (20) with no kinship stated; (b) UHF Rush crosswalk (1852 William Moag × Mary Rush #432973/#10478321 & 11 William/Rush child rows incl. John 1853, Wm. Stewart 1855, James 1865, Joseph 1867 — distinct from father Stewart’s rows #816292/#816503; inspect CR3/8/1 originals); (c) Bangor (Rathgael/Rathgill) Presbyterian farmer John Moag (distinct from Annahilt): 1901 No. 1 (Forms A/B1 nai000762237/235 — 11 rooms, John 48 [Antrim written over struck Co Down], Sarah 47, 8 children incl. Lizzie 23, William 21, Minnie 17, Maggie 14, James W. 10, Charles J. 9, Ida 7, Mia C. 5), 1911 No. 1 (Forms A/A2/B1 nai002283959/960/955 — 10 rooms, 16 outbuildings, John 58 Co Down, Sarah 57, 36 yrs married, 14 born / 8 living, Maggie 24, drapers James H. 20 & Charles J. 19, milliner Ida Isabel 18, Kathleen 15, grandchild Betsy McMurray 4), and Sept. 28, 1912 Bangor Guild Hall Ulster Covenant (M0024190003 & cover M0024190000: indexed "J M Moag" at Rathgael, though second initial visually resembles G/H — unassigned between John and son); and (d) Belfast Methodist Joseph Moag: 1901 Crimea St. House 44 (Forms A/B1 nai000300283/237 — 4 rooms, shipwrights laborer Joseph 29 & Elizabeth 27 Co Down, Belfast-born Elizabeth C. 6, William S. 4, Mary J. 1 week), 1911 7 Geoffrey St. Form 4 (Forms A/A2/B1 nai001446168/169/156 — 6 rooms, foreman carter Joseph 44 & Elizabeth 40 [adult ages advance +15/+13 yrs!], 17 yrs married, 8 born / 4 living, yarn spinner Elizabeth C. 16, William S. 14, Mary J. 10, Sarah D. 4), and Sept. 28, 1912 Ulster Covenant/Declaration sheets at 112 Silvio/Silvo St. (Joseph M0051210006/0000, two distinct hands for Lizzie W0049490004/0000 [Albert Hall] & W0050000005/0000 [Orange Hall] — unassigned by generation — and William M0043890007/0000 ["112 silvo steet", St. Mary’s Men’s Inst.]; note 1912 directory lists Joseph at 7 Geoffrey and R. Hadden at 112 Silvio — check 1912–14 rate books before linking).',
      documents: [
        doc('boardmillsBirths1783'),
        doc('stewartMoagFreeholders1818')
      ],
      sources: [
        { label: 'PRONI County Down Freeholders — D/654/A3/1H, p. 14, No. 206 (Stewart Moak, Sept. 1, 1818)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=85&PageNo=14&LineNum=2&Result=3' },
        { label: '1st Boardmills Presbyterian Church Births 1782–1889 (1941 Rev. David Stewart / Z. Mettam copy)', url: 'https://www.irishfamilyroots.com/' },
        { label: 'Measuring-Life Lead: Burke’s Landed Gentry (1847, Vol. II p. 972 — Gustavus Handcock Reilly of Scarvagh, 1813–41, Archive.org)', url: 'https://archive.org/download/bub_gb_0NEKAAAAYAAJ/page/n197.jpg' },
        { label: 'Measuring-Life Lead: H. G. Hart’s New Army List (Aug. 1839, #page=158 — Lt. Gustavus H. Reilly, 1st West India Regt., NLS)', url: 'https://deriv.nls.uk/dcn23/1203/2383/120323835.23.pdf#page=158' },
        { label: 'Measuring-Life Lead: H. G. Hart’s New Annual Army List (1841, #page=329 — Fort Adj. G. H. Reilly, 1 W.I.R., Dominica, Archive.org)', url: 'https://archive.org/download/newannualarmylis1841lond/newannualarmylis1841lond.pdf#page=329' },
        { label: 'Measuring-Life Lead: H. G. Hart’s New Annual Army List (1842, pp. 549–550 — Deaths: Lt. G. H. Reilly, 1 W.I. Regt., Archive.org)', url: 'https://archive.org/download/newannualarmylis1842lond/newannualarmylis1842lond.pdf#page=562' },
        { label: 'Secondary Index Lead: Ros Davies Co. Down Moa–Mon Index (1860 John Moag [father Stewart] × Eleanor McMaster)', url: 'https://www.rosdavies.com/SURNAMES/M/MoaMon.htm' },
        { label: 'Public Index Cross-Check: UHF Antrim & Down Births/Baptisms (Father Stewart 1829/1835 & Mother McMaster 1862–73 Filters)', url: 'https://ulsterhistoricalfoundation.com/genealogy-databases/irish-birth-baptism-records-co-antrim-co-down-c-1660-1930?s_FatherFirstname=Stewart&s_Surname=Moag&start=1799&end=1855' },
        { label: 'Marriage Index Crosswalk: UHF Antrim & Down Marriages (1845–1905 — Scott, McIlwain, Dunwoody, McMaster, Blakely, Laird & Kirk Filters)', url: 'https://ulsterhistoricalfoundation.com/genealogy-databases/irish-marriage-records-co-antrim-co-down-c-1660-1930?s_HSurname=Moag&start=1845&end=1912' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/1A p. 12 — Ballymurphy 1866–75, John Moag Holdings 28–30', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1A/IRELBEL1D_VAL12B-20-1A_M_00012.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/1A p. 13 — Ballymurphy 1866–75, Separate Adult Alexander Moag at 36a/b', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1A/IRELBEL1D_VAL12B-20-1A_M_00013.jpg' },
        { label: 'Collateral Lead: Griffith’s Valuation Annahilt/Ballymurphy p. 55 — Neighbors Boyd 1a, Stokes 4, Swords 10a, Kee 14b & Scott 15b (1863)', url: 'https://griffiths.librariesireland.ie/page/83061' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/1A p. 8 — Ballymurphy 1866–75, Boyd Replaced at 1 & Robert Stokes Replacing James at 4', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1A/IRELBEL1D_VAL12B-20-1A_M_00008.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/1A p. 9 — Ballymurphy 1866–75, Robert Swords at 10a & Lessor 10b–d', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1A/IRELBEL1D_VAL12B-20-1A_M_00009.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/1A p. 10 — Ballymurphy 1866–75, William Kee 14b & Struck Gordon Scott 15b', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1A/IRELBEL1D_VAL12B-20-1A_M_00010.jpg' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 9 p. 796 — William Rea of Ballymurphy, Farm Sold to Alexander Moag & Executor John Moag (Jan. 3, 1866, #4295)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0009-0796-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 9 p. 797 — William Rea Probate Grant to John Moag of Ballymurphy (Feb. 25, 1867, #4295)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0009-0797-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 7 p. 252 — William Black of Ballymurphy Opening (1856/1864, #3154)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0007-0252-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 7 p. 253 — William Black June 1, 1864 Codicil Witnessed by John Moag, William Kee & William Rea (#3154)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0007-0253-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 7 p. 254 — William Black Probate Grant to Rev. Thomas Black (Dec. 8, 1864, #3154)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0007-0254-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 28 p. 456 — Nancy May Black, Widow of Ballymurphy Opening (#83)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0028-0456-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 28 p. 457 — Nancy May Black Will (June 29, 1875; Grant Jan. 28, 1885), Witnessed by William Kee & Alexander Moag (#83)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0028-0457-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 30 p. 63 — John Shilliday of Ballykine Opening (Dec. 4, 1884, #255)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0030-0063-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 30 p. 64 — John Shilliday Executors Francis McMaster & Alexander Moag of Ballymurphy (Grant Mar. 23, 1885, #255)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0030-0064-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 33 p. 494 — Robert Stokes of Ballymurphy Opening (Dec. 1888, #91)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0033-0494-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 33 p. 495 — Robert Stokes Will Witnessed by Rev. John Nesbitt Moorhead & Ellen Moag (Grant Jan. 28, 1889, #91)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0033-0495-0.png' },
        { label: 'Collateral Probate Lead: PRONI Belfast Will Book 70 p. 206 — William Spratt of Growall, Executors Joseph Coulter Jr. & Alexander Moag (Oct. 8, 1903; Grant May 21, 1906, #730)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0070-0206-0.png' },
        { label: 'Collateral Acreage Control: PRONI Belfast Will Book 5 p. 367 — John Boyd of Ballymurphy, Numbered Farms No. 1 & No. 24 in Irish Acres (Dec. 14, 1861, #2398)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0005-0367-0.png' },
        { label: 'Collateral Acreage Control: PRONI Belfast Will Book 5 p. 368 — John Boyd Mark, Attestation & Executors (#2398)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0005-0368-0.png' },
        { label: 'Collateral Acreage Control: PRONI Belfast Will Book 5 p. 369 — John Boyd Probate Grant (Mar. 30, 1863, #2398)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0005-0369-0.png' },
        { label: 'Index Crosswalk: UHF Antrim & Down Births/Marriages — Alexander Moag / Blakely Children (1876–80) & Competing Joseph Scott Marriages (1845/1854)', url: 'https://ulsterhistoricalfoundation.com/genealogy-databases/irish-birth-baptism-records-co-antrim-co-down-c-1660-1930?s_Surname=Moag&s_FatherFirstname=Alexander&s_MotherSurname=Blakely&start=1875&end=1890' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/1B img 14 & 16 — Ballymurphy 1876–85, John Moag 28–30 & Alexander Moag/Gordon Scott 36a/b', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1B/IRELBEL1D_VAL12B-20-1B_M_00014.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/1C pp. 6–7 & 15 — 1886–97 Ballylintagh (John Moag 30–35) & Ballymurphy (Alexander Moag 36)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1C/IRELBEL1D_VAL12B-20-1C_M_00006.jpg' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Ballylintagh No. 2, John Moag Form A (NAI nai000742879; B1/B2 875/877)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000742879' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Ballymurphy No. 2, Alexander Moag Form A (NAI nai000742915; B1/B2 911/913)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000742915' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Saintfield No. 47, Dr. James H. Moag & Isabella Laird Forms A/B1 (NAI nai000748833/8782)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000748833' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Killaney Carrickmaddyroe No. 25, John & Mary Dunwoody Forms A/B1 (NAI nai000748069/041/042)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000748069' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/1D pp. 6–7, 14–16 — 1897–1914 Ballylintagh (Alexr for Jno) & Ballymurphy (Peake 28–30; Jas Rea 36; 1903 Vacancy 36b)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1D/IRELBEL1D_VAL12B-20-1D_M_00006.jpg' },
        { label: 'Collateral Lead: PRONI Belfast Will #1681 — John Moag of Ballylintagh (Apr. 30, 1901; Probate Dec. 14, 1908)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0074-0443-0.png' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/1D p. 15 — Ballymurphy Holding 36, Separate Alexander to Jas Rea Moag (Dec. 9, 1908 Admin.)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1D/IRELBEL1D_VAL12B-20-1D_M_00015.jpg' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Ballylintagh No. 14, Alex Moag Form A (NAI nai002249046; A2/B1/B2 047/018/020)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002249046' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Ballymurphy No. 3, James Rea Moag Form A (NAI nai002249086; A2/B1/B2 087/077/079)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002249086' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Loughbrickland No. 4, Dr. James Henry Moag Forms A/A2/B1/B2 (NAI nai002153833/34/25/27)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002153833' },
        { label: 'Collateral Lead: PRONI Will Calendar — Dr. James Henry Moag (Loughbrickland, d. Dec. 9, 1911; Admin. Jan. 15, 1912 to Maggie Leslie Moag, £549 5s.)', url: 'https://apps.proni.gov.uk/WillsCalendar_IE/WillsSearch.aspx' },
        { label: 'Collateral Lead: PRONI Ulster Covenant (Sept. 28, 1912, Hillsborough — James Rea Moag, Ballymurphy, M0028850006)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=M0028850006' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/1E imgs 28–29 & 35–37 — 1915–29 Ballylintagh (Alex Moag 30/31/35) & Ballymurphy (Peake 28–30; Jas Rea 36; Lessor 36b)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1E/IRELBEL1D_VAL12B-20-1E_M_00036.jpg' },
        { label: 'Namesake Control: 1911 Census of Ireland — 19 Donegall Rd., Belfast, Alexander & Margaret Sarah Moag in Kirk Household (NAI nai001475841)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai001475841' },
        { label: 'Namesake Control: PRONI Ulster Covenant (1912, Belfast — Alexander Moag M0045640005 & Maggie S. Moag W0045830009, 19 Donegall Rd.)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=M0045640005' },
        { label: 'Collateral Lead: PRONI VAL/12/B/16/18C p. 15 — Bovennett 1891–1908, Map 53 Dr. J. H. Moag (Succeeding Dr. Heron, c. 1905)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_035/IRELBEL1D_VAL12B-16-18C/IRELBEL1D_VAL12B-16-18C_M_00015.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/16/18C p. 16 — Bovennett 1891–1908, Exempt Dispensary in 53 (Dr. J. H. Moag, £2 10s.)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_035/IRELBEL1D_VAL12B-16-18C/IRELBEL1D_VAL12B-16-18C_M_00016.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/16/18D p. 15 — Bovennett 1909–20, Entry 6938 Map 53 (Dr. J. H. Moag, Little -> Sands)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_035/IRELBEL1D_VAL12B-16-18D/IRELBEL1D_VAL12B-16-18D_M_00015.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/16/18D p. 16 — Bovennett 1909–20, Entry 6939 Dispensary (Tentative 09 Eviction Note & 1915 Removal)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_035/IRELBEL1D_VAL12B-16-18D/IRELBEL1D_VAL12B-16-18D_M_00016.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/15A p. 7 — Carrickmaddyroe 1866–81, John & William Dunwoody (Map 33A, 33B, 34)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-15A/IRELBEL1D_VAL12B-20-15A_M_00007.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/15B p. 9 — Carrickmaddyroe 1881–97, Reps John & William Dunwoody (33A b, obs. 87)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-15B/IRELBEL1D_VAL12B-20-15B_M_00009.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/15C p. 9 — Carrickmaddyroe 1898–1908, Reps John Dunwoody Overlaid by Thomas Welsh/Welch (c. 1901)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_038/IRELBEL1D_VAL12B-20-15C/IRELBEL1D_VAL12B-20-15C_M_00009.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/15D p. 19 — Carrickmaddyroe 1909–23, Map 33A Successor Thomas Welsh/Welch', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_038/IRELBEL1D_VAL12B-20-15D/IRELBEL1D_VAL12B-20-15D_M_00019.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/15D p. 20 — Carrickmaddyroe 1909–23, Map 34 & 33B Successor Thomas Welsh/Welch', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_038/IRELBEL1D_VAL12B-20-15D/IRELBEL1D_VAL12B-20-15D_M_00020.jpg' },
        { label: 'Collateral Control: PRONI Belfast Will Book 5 p. 382 — John Dunwoody of Carrickmadrow, No. 2421 (d. Apr. 1, 1862; Wife Eliza & Daughters Only)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0005-0382-0.png' },
        { label: 'Collateral Control: PRONI Belfast Will Book 5 p. 383 — John Dunwoody Will (Dated Feb. 9, 1860; Executors & Execution Affidavit)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0005-0383-0.png' },
        { label: 'Collateral Control: PRONI Belfast Will Book 5 p. 384 — John Dunwoody Probate Grant (Apr. 20, 1863, Belfast)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0005-0384-0.png' },
        { label: 'Index Crosswalk: UHF Antrim & Down Births/Baptisms — Father William Moag & Mother Surname Rush (1852–90, 11 Rows vs. Father Stewart)', url: 'https://ulsterhistoricalfoundation.com/genealogy-databases/irish-birth-baptism-records-co-antrim-co-down-c-1660-1930?s_Surname=Moag&s_MotherSurname=Rush&s_FatherFirstname=William&start=1852&end=1890' },
        { label: 'Pavilion Test Lead: 1901 Census of Ireland — Rathgael, Bangor No. 1, John Moag Form A (NAI nai000762237)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000762237' },
        { label: 'Pavilion Test Lead: 1901 Census of Ireland — Rathgael, Bangor No. 1, John Moag Form B1 (NAI nai000762235)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000762235' },
        { label: 'Pavilion Test Lead: 1911 Census of Ireland — Rathgael, Bangor No. 1, John Moag Form A (NAI nai002283959)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002283959' },
        { label: 'Pavilion Test Lead: 1911 Census of Ireland — Rathgael, Bangor No. 1, John Moag Form A2 Reverse (NAI nai002283960)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002283960' },
        { label: 'Pavilion Test Lead: 1911 Census of Ireland — Rathgael, Bangor No. 1, John Moag Form B1 (NAI nai002283955)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002283955' },
        { label: 'Pavilion Test Lead: 1901 Census of Ireland — Crimea St. Belfast No. 44, Joseph Moag Form A (NAI nai000300283)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000300283' },
        { label: 'Pavilion Test Lead: 1901 Census of Ireland — Crimea St. Belfast No. 44, Joseph Moag Form B1 (NAI nai000300237)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000300237' },
        { label: 'Pavilion Test Lead: 1911 Census of Ireland — 7 Geoffrey St. Belfast No. 4, Joseph Moag Form A (NAI nai001446168)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai001446168' },
        { label: 'Pavilion Test Lead: 1911 Census of Ireland — 7 Geoffrey St. Belfast No. 4, Joseph Moag Form A2 Reverse (NAI nai001446169)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai001446169' },
        { label: 'Pavilion Test Lead: 1911 Census of Ireland — 7 Geoffrey St. Belfast No. 4, Joseph Moag Form B1 (NAI nai001446156)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai001446156' },
        { label: 'Pavilion Test Lead: PRONI Ulster Covenant (Sept. 28, 1912, Bangor — J. G./M. Moag, Rathgael, M0024190003)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=M0024190003' },
        { label: 'Pavilion Test Lead: PRONI Ulster Covenant Folder Cover (Bangor Guild Hall, M0024190000)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=M0024190000' },
        { label: 'Pavilion Test Lead: PRONI Ulster Covenant (Sept. 28, 1912, Belfast — Joseph Moag, 112 Silvio St., M0051210006)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=M0051210006' },
        { label: 'Pavilion Test Lead: PRONI Ulster Covenant Folder Cover (Belfast South / St. Anne’s, M0051210000)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=M0051210000' },
        { label: 'Pavilion Test Lead: PRONI Ulster Declaration (Sept. 28, 1912, West Belfast — Lizzie Moag, 112 Silvio St., W0049490004)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=W0049490004' },
        { label: 'Pavilion Test Lead: PRONI Ulster Declaration Folder Cover (Albert Hall, Shankill Rd., W0049490000)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=W0049490000' },
        { label: 'Pavilion Test Lead: PRONI Ulster Declaration (Sept. 28, 1912, West Belfast — Distinct Lizzie Moag, 112 Silvio St., W0050000005)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=W0050000005' },
        { label: 'Pavilion Test Lead: PRONI Ulster Declaration Folder Cover (Orange Hall, Shankill Rd., W0050000000)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=W0050000000' },
        { label: 'Pavilion Test Lead: PRONI Ulster Covenant (Sept. 28, 1912, North Belfast — William Moag, 112 Silvo St., M0043890007)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=M0043890007' },
        { label: 'Pavilion Test Lead: PRONI Ulster Covenant Folder Cover (St. Mary’s Men’s Institute, Crumlin Rd., M0043890000)', url: 'https://apps.proni.gov.uk/ulstercovenant/image.aspx?image=M0043890000' },
        { label: 'Collateral Writer Test: 1930 U.S. Census Covington, Wyoming Co., NY, ED 61-14 Sh. 2A — James (64), Agnes, Hugh & Alfred Moag (T626 r1670 n297, Archive.org)', url: 'https://archive.org/details/newyorkcensus00reel1670/page/n297/mode/1up' },
        { label: 'Collateral Comparison: 1930 U.S. Census Covington, Wyoming Co., NY, ED 61-14 Sh. 7B — Howard T. (30) & Viola Moag (T626 r1670 n308, Archive.org)', url: 'https://archive.org/details/newyorkcensus00reel1670/page/n308/mode/1up' },
        { label: 'PRONI eCatalogue Locator: MIC637/2 (Open Boardmills Copy Replacing Closed D1759/1/D/2 & D1759/1/C/1)', url: 'https://apps.proni.gov.uk/eCatNI_IE/SearchPage.aspx' }
      ]
    },
    {
      id: 'john-moag-1747',
      nextLookups: [
        "Compare PRONI MIC637/2 (open microfilm for closed D1759/1/D/2 [Boardmills 1782–1889 copies & burial notes] and D1759/1/C/1 [selected 1789–1923 inscriptions & Killaney-area Down diocesan wills 1734–1856]; reject D1693/2 [Fitzsimmons/Edgar]) against original 1st Boardmills register MIC1P/72/2 (checking July 4, 1783, Apr. 1, 1786, and any Nov. 1827 burial notes), and check Loughaghery CR3/8/1 (1801–45 marriages & 1814–15 baptisms incl. Mary Ann Moak 815251).",
        "Verify Ballymurphy Lease Register p. 34 (Entry 28) across PRONI Kilwarlin ledgers D671/A/1/40A (1792–1805), /51 (1806–16), /54 (1813–23), /61 (1824–35), lease book D671/A/4/18 (1816, p. 34), Ballymurphy bundle D671/L/8/13 (locating John’s counterpart for signature or mark), and rentals D671/R/8/29 & /30A (July 1827–July 1828) and /56–57A (testing Gustavus Handcock Reilly’s July 29, 1841 death); note D671/C/170 (Rev. John Dubourdieu) concerns Ballycrune rather than Ballymurphy."
      ],
      name: 'John Moag (Moak) of Ballymurphy',
      nicknames: ['John Moak of Ballymurphy'],
      dates: 'c. 1747 – post-1816',
      birthYear: 1747,
      birthPlace: 'County Down, Ireland',
      deathPlace: 'Ballymurphy, Annahilt, County Down, Ireland',
      branch: 'moag',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Ballymurphy lessee (Nov. 1, 1805, age 58, living 1816) & 1813 PRONI freeholder; Boardmills stone',
      summary:
        'Ballymurphy lease register Entry 28 records John Moak holding 11A 3R 27P commencing November 1, 1805 (NOT May 15) as sole life aged 58 (implying birth c. 1747) and marked Living in 1816; PRONI registers him in Ballymurphy on January 15, 1813 (separate from John Maag of Ballycrune) and as life for Stewart Moak in 1818. A weathered 1st Boardmills stone reads "The Burying place of John Moak of Ballymurphy" (no death date legible; Nov. 3, 1827 is secondary only).',
      tidbits: [
        {
          title: 'Archival Correction on Ballymurphy Lease Entry 28 (Nov. 1, 1805)',
          text: 'Direct inspection of Ballymurphy lease register p. 34, Entry 28 corrects two errors from older secondary abstracts: (1) the lease commenced 1 Nov. 1805 (ditto from Row 26, not May 15), and (2) the "2-year-old son Samuel" cited in earlier notes actually appears on Row 27 above for neighbor Samuel Scott — NOT John Moak. Row 28 names only "John Moak Lessee, age 58, Living [1816]," later crossed in red for Stewart Moak (Nov. 1, 1830, life Gustavus H. Reilly, age 17 — cf. Burke’s 1847 Landed Gentry Vol. II p. 972: Gustavus Handcock Reilly of Scarvagh, b. Feb. 1813, d. July 29, 1841, with no word "son").',
          confidence: 'verified'
        },
        {
          title: '1st Boardmills Gravestone & 1941 Boardmills Copy Caveat',
          text: 'The surviving 1st Boardmills churchyard photograph clearly reads "The Burying place of John Moak of Ballymurphy," with no death date, spouse, or child legible (the reported Nov. 3, 1827 death comes from secondary family notes). Likewise, the 1941 Rev. David Stewart typescript of 1st Boardmills births (naming John Moag & Mary Petticrew for Stewart on July 4, 1783, Saintfield ditto) cannot prove this John was the Ballymurphy lessee.',
          confidence: 'strong-lead'
        },
        {
          title: 'Proximity to the 1798 Battle of Ballynahinch',
          text: 'Ballymurphy, Ballycrune, and Boardmills lie just a few miles from Ballynahinch in the Presbyterian farming heartland of County Down’s June 12–13, 1798 rising. No surviving PRONI rebel roster names a Moag as a United Irishmen combatant, though any Ballymurphy tenant of that generation lived immediately beside the conflict.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Keep John Moak of Carr (d. 1790), John Moak of Ballymurphy (age 58 in Nov. 1805, living 1816), John Maag/Moag of Ballycrune (1813/1824), and the John Moag of the 1941 Boardmills copy distinct until a record explicitly proves identity. Public UHF birth/baptism & marriage index controls (omitting townlands & mothers; may cover multiple fathers named John): (1) ten 1805–27 child rows under Moag/Moak/Moge (Sarah 1805, unnamed 1806, Letitia 1808, John 1814, Mary Ann Moak 1814 [#815251 — check against May 22, 1815 in Loughaghery CR3/8/1], Mary 1816, Margaret 1820, John 1822, William Moge 1825, David Martin 1827) name neither Mary Petticrew nor Anne Furey; (2) UHF marriage row 10478475 lists "John Moag & Anne, 1804" (cf. 1803 Ann Furey & reported Mar. 31, 1814 Mary McCleau cert in CR3/8/1; MIC1P/119/1 skips 1811–29). On the Jan. 15, 1813 freeholder page (D/654/A3/1H p. 12), Ballymurphy lists John Moak with life John Moak (No. 27) whereas Ballycrune lists John Maag with life John Dubourdieu (No. 37). Neighboring Ballymurphy lease-row freeholder controls (independent confirmation of Entry 26–29 structure; repeating lives does not prove survival, and zero Moak kinship is stated): (a) PRONI D/654/A3/1B (079_3281, Oct. 14, 1789: John Scott & dittoed Samuel Scott, below earlier sold/expired Philip & Robert Scott — matching the 1789 year on Row 27 of the estate ledger where Samuel’s 2-yr-old son implies birth c. 1787 rather than 1803, confirming the boy belonged to Samuel Scott and NOT John Moak, while leaving open whether John Moak ever had another son Samuel); (b) D/654/A3/1H p. 19 (085_0191, Sept. 5, 1815) & D/654/A3/1T p. 100 (095_0241, June 21–22, 1824) separate Row 26 John Scott (S70/S231: two John Scotts & Samuel Bell under Wills, Earl of Hillsborough) from Row 27 Samuel Scott (S69/S73 & S229/S237: two Samuel Scotts & Hugh Boyd; distinct S233 trio); and (c) D/654/A3/1H p. 18 (085_0181, R9 [smeared Jan. 15 year indexed 1818 despite April 1813 at R12] & R54 Sept. 1, 1818) & D/654/A3/1T p. 99 (095_0231, R93 June 21, 1824) parallel Row 29 John Rea immediately below John Moak (single life John Rea under Mary, Marchioness of Downshire — matching the Jan. 1813 / Sept. 1818 / June 21, 1824 registration dates for John & Stewart Moak). Burke’s 1847 Landed Gentry (Vol. II p. 972) identifies Gustavus Handcock Reilly of Scarvagh (Feb. 1813–July 29, 1841) and H. G. Hart’s Army Lists (1839 p. 158, 1841 p. 329, 1842 pp. 549–550) trace Lt. G. H. Reilly (1st West India Regt., Fort Adj. Dominica; listed under 1842 Deaths) as biographical leads for testing the red-ink Nov. 1830 Ballymurphy lease life (D671/R/8/56–57A; officer identity unproven). Later PRONI Valuation Books (VAL/12/B/20/1B–1E, 1876–1929 — Ballymurphy 28–30 John Moag -> Wm Peake [consolidated 10a 1r 35p + 19a 2r 15p] & Ballycrune 14 Mary Moag -> Jas Rush [23a 1r 5p]) document later namesakes and parcels only, proving neither descent nor 18th-century lease identity. Family-recollection lead: unsigned Mar. 6, 1931 Pavilion, NY typed transcription attributed to James Moag (66) recalls grandfather John Moag ("Moak in his Will") and tentative Boardmills burial "William am not shure" (conflicting with the weathered stone). PRONI MIC637/2 is the open microfilm substitute for closed D1759/1/D/2 & D1759/1/C/1 (reject D1693/2).',
      documents: [
        doc('boardmillsBirths1783'),
        doc('johnMoagLease1805'),
        doc('johnMoagFreeholders1813'),
        doc('stewartMoagFreeholders1818'),
        doc('johnMoagGravestone')
      ],
      sources: [
        { label: 'Ballymurphy Lease Register, p. 34, Entry 28 (Nov. 1, 1805 — Irish Family Roots)', url: 'https://www.irishfamilyroots.com/post/oh-no-another-john-moag' },
        { label: 'PRONI County Down Freeholders — D/654/A3/1H, p. 12, No. 27 (Jan. 15, 1813)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=85&PageNo=12&LineNum=50&Result=2' },
        { label: 'PRONI County Down Freeholders — D/654/A3/1H, p. 14, No. 206 (Stewart Moak, life John Moak, Sept. 1, 1818)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=85&PageNo=14&LineNum=2&Result=3' },
        { label: 'Neighbor Lease Control: PRONI D/654/A3/1B — Ballymurphy Oct. 14, 1789 John & Samuel Scott (079_3281)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/079_3281.png' },
        { label: 'Neighbor Lease Control: PRONI D/654/A3/1H p. 19 — Sept. 5, 1815 Ballymurphy Scott Trios S69/S70/S73 Separating Rows 26–27 from John Moak (085_0191)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0191.png' },
        { label: 'Neighbor Lease Control: PRONI D/654/A3/1T p. 100 — June 21–22, 1824 Ballymurphy Scott Leases S229/S231/S233/S237 (095_0241)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0241.png' },
        { label: 'Neighbor Lease Control: PRONI D/654/A3/1H p. 18 — Ballymurphy Row 29 John Rea R9 [1813/1818?] & R54 Sept. 1, 1818 (085_0181)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/085_0181.png' },
        { label: 'Neighbor Lease Control: PRONI D/654/A3/1T p. 99 — June 21, 1824 Ballymurphy John Rea R93 Under Marchioness of Downshire (095_0231)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/095_0231.png' },
        { label: 'Measuring-Life Lead: Burke’s Landed Gentry (1847, Vol. II p. 972 — Gustavus Handcock Reilly of Scarvagh, 1813–41, Archive.org)', url: 'https://archive.org/download/bub_gb_0NEKAAAAYAAJ/page/n197.jpg' },
        { label: 'Measuring-Life Lead: H. G. Hart’s New Army List (Aug. 1839, #page=158 — Lt. Gustavus H. Reilly, 1st West India Regt., NLS)', url: 'https://deriv.nls.uk/dcn23/1203/2383/120323835.23.pdf#page=158' },
        { label: 'Measuring-Life Lead: H. G. Hart’s New Annual Army List (1841, #page=329 — Fort Adj. G. H. Reilly, Dominica, Archive.org)', url: 'https://archive.org/download/newannualarmylis1841lond/newannualarmylis1841lond.pdf#page=329' },
        { label: 'Measuring-Life Lead: H. G. Hart’s New Annual Army List (1842, pp. 549–550 — Deaths: Lt. G. H. Reilly, Archive.org)', url: 'https://archive.org/download/newannualarmylis1842lond/newannualarmylis1842lond.pdf#page=562' },
        { label: 'Later Holding Control: PRONI VAL/12/B/20/1B img 14 — Ballymurphy 1876–85, Later John Moag at 28–30 (No 18th-c. Lease Link)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1B/IRELBEL1D_VAL12B-20-1B_M_00014.jpg' },
        { label: 'Later Holding Control: PRONI VAL/12/B/20/1D img 14 & 1E img 35 — Ballymurphy 1897–1929, Wm Peake at 28–30 (Consolidated 10a 1r 35p)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1E/IRELBEL1D_VAL12B-20-1E_M_00035.jpg' },
        { label: 'Later Holding Control: PRONI VAL/12/B/20/1D img 50 & 1E img 10 — Ballycrune 1897–1929, Jas Rush at 14 (23a 1r 5p)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-1D/IRELBEL1D_VAL12B-20-1D_M_00050.jpg' },
        { label: 'Birth/Baptism Index Controls: UHF Antrim & Down — 10 Children of Father John Moag/Moak/Moge (1805–27)', url: 'https://ulsterhistoricalfoundation.com/genealogy-databases/irish-birth-baptism-records-co-antrim-co-down-c-1660-1930?s_Surname=Moag&start=1750&end=1830' },
        { label: 'Marriage Index Comparison: UHF Antrim & Down Marriages — John Moag & Anne (1804, #10478475; Test CR3/8/1)', url: 'https://ulsterhistoricalfoundation.com/genealogy-databases/irish-marriage-records-co-antrim-co-down-c-1660-1930?s_HSurname=Moag&start=1750&end=1844' },
        { label: '1st Boardmills Churchyard Gravestone ("John Moak of Ballymurphy" — Irish Family Roots)', url: 'https://www.irishfamilyroots.com/post/sometimes-you-need-to-re-evaluate' },
        { label: 'Family-Recollection Lead: Mar. 6, 1931 Pavilion, NY Typed Transcription (Attributed to James Moag — Irish Family Roots)', url: 'https://www.irishfamilyroots.com/post/re-read-everything' },
        { label: 'PRONI eCatalogue Locators: MIC637/2 (Boardmills), CR3/8/1 (Loughaghery), Kilwarlin D671/A/1/54 & /61, D671/R/8/56–57A & D671/C/170', url: 'https://apps.proni.gov.uk/eCatNI_IE/SearchPage.aspx' },
        { label: 'Moughty.com — John Moag County Down Pedigree', url: 'https://www.moughty.com/' }
      ]
    },
    {
      id: 'mary-petticrew',
      nextLookups: [
        "Compare PRONI MIC637/2 (open microfilm for closed D1759/1/D/2 [Boardmills copies 1782–1889 & burial notes] & D1759/1/C/1 [selected inscriptions 1789–1923]; reject D1693/2) against original 1st Boardmills register MIC1P/72/2 (1784–1816 session discipline, c. 1787–95 accounts, 1783 & Apr. 1, 1786 births) independently of the 1941 Rev. David Stewart copy.",
        "Inspect PRONI Castlereagh estate lease/rental records for Carricknaveagh, Drumra, Bresha & Ballymacbrennan (D671/A/1/30 Ledger Q 1766–70; D671/A/4/8A–8B 1802 lease books; D671/A/4/17 1816 Castlereagh lease book; rentals D671/R/4/2, /3, /6 & /6A [July 1815–16 for McClurg], /11 & /11A [July 1818–Jan. 1819 for McMaster], /22 & /23–23A [1824], & D671/D/4/9/2 [1810]; maps D671/M/4/21, /25 — checking named Petticrew lives, ages & relationships), Registry of Deeds memorial 648/15/441299 (indexes Ballycrune, Drumra & Ballymurphy; may list no tenants), original 1859 Cargycreevy Robert administration & executed 1861/1863/1871/1894 probate files, and the Sept. 4, 1809 Killaney tenants’ tithe-relief petition (D607/I/170 via open microfilm MIC565/15) for Petticrew names/marks.",
        "Inspect PRONI D607/F/255 via open microfilm MIC565/12 (Thomas Lane to Lord Downshire, June 19, 1798, mentioning prisoner John Pettycrew of Carrickneveagh) alongside D607/F/251 (June 17) to test regional Pettycrew context without assuming kinship to Mary; for collateral Boardmills/Bresagh Pettigrew leads, check original UHF marriage entries (1869 William Johnston × Sarah #416718, 1879 Hamilton McConnell × Ann #129822, 1877 Joseph McConnell × Mary Eliza #374580/#10503118, 1879 Matthew Dales × Margaret Ann #24728) and the unlinked PRONI will/grant of Rev. Samuel Pettigrew of 13 Carleton Gardens, Eastleigh Drive, Belfast (proved Mar. 25, 1914 to Margaret A. Pettigrew, Rev. John Moody & Thomas R. Dobbin)."
      ],
      name: 'Mary Petticrew',
      maidenName: 'Petticrew',
      nicknames: ['Mary Pettigrew'],
      dates: 'fl. 1780s',
      birthYear: 1755,
      birthPlace: 'County Down, Ireland',
      branch: 'moag',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Mother named with John Moag in the 1941 typescript copy of 1st Boardmills births (July 4, 1783)',
      summary:
        'Named alongside John Moag as parents of Stewart (4th child, born July 4, 1783, Saintfield ditto) in Rev. David Stewart’s October 1941 typescript transcription of 1st Boardmills Presbyterian birth dates (copied by Z. Mettam). Because this is a later copy rather than the original church register, both the 1783 birth (not confirmed baptism) and any link to Ballymurphy or Ballycrune remain unconfirmed.',
      tidbits: [
        {
          title: '1941 1st Boardmills Typescript Copy & Evidentiary Caveats',
          text: 'The October 1941 typescript copy lists "4 JLY [1783] | STEWART | (4TH) | JOHN MOAG & MARY PETTICREW | DO [SAINTFIELD]" under column heading BORN. Its title leaf explicitly cautions that "Not all birth dates have been recorded in their correct order," and original parish books are still needed to verify Stewart (1783) and Margaret (1786).',
          confidence: 'strong-lead'
        },
        {
          title: 'Scottish Surname Origin (Petticrew / Pettigrew) & Drumbo Context',
          text: 'The surname Petticrew (Pettigrew) is documented in Scotland by 1496 (from Old French petit cru) before spreading from Lanarkshire and Ayrshire into Ulster. Ros Davies’ County Down index also records contemporaneous Pettigrew/Petticrew entries in neighboring Drumbo parish (a 1775 Ballymacbrennan lease) and 1st Boardmills (1799/1803 baptisms), providing regional context without proving direct kinship.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'The attached 1st Boardmills leaf is a 1941 typescript copy (Rev. David Stewart / Z. Mettam), not the original parish register. PRONI investigative locators & County Down Petticrew/Pettigrew collateral comparisons (NONE proves kinship to Mary Petticrew or supplies verified writings by Mary or John Moag — even recurring names such as wife Mary in 1870 Cargycreevy cannot identify the 1783 mother): (1) MIC637/2 is the open microfilm substitute for closed Boardmills copies D1759/1/D/2 & D1759/1/C/1 (compare against MIC1P/72/2; reject D1693/2). (2) Regional freeholder controls (1783–1824, printed lists, no signatures): D/654/A3/1B p. 101 (079_1011, Drumraw James Petticrew marginal note & David Harrison), DOW/5/3/1 pp. 56–57 (101_0561/0571, duplicated Oct. 7, 1783 James Petticrew & Wm. Parr), D/654/A3/1B p. 342 line 22 (results 6 & 7 duplicate one single James Petticrew entry — do not double-count), D/654/A3/1L & 1P (088_0051 Mar. 1813 & 091_0291 1821 Kinnelarty #36: John Pettigrew/Petticrew of Cargacreevy under David Ker, lives Armstrong & Rogers), D/654/A3/1N (090_0171, 1813/1818: Robert Pettycrew of Drumra, own life; distinct Ballymacbrennan & Mealough rows), and D/654/A3/1S pp. 39–40 (094_0271: 1824 John of Mealough & Robert of Bresagh under Joseph Wright; 094_0281: spelling "Pettygrew" — Nos. 162–163 John & Robert Pettygrew of Drumra, own lives; distinct Ballymacbrennan Nos. 158 & 160). Additional Castlereagh & Co. Down tenant-life and neighbor controls (lives determine lease duration only — zero kinship to Mary proved): D/654/A3/1N p. 16 (090_0161, M736 Aug. 31, 1818: Robert McMaster of Drumra under Arthur, Marq. of Downshire, lives Robert McMaster, Hugh Maxwell & James Petticrew; M724 Thomas of Bresagh) & D/654/A3/1S p. 37 (094_0251, M642 Aug. 3, 1824: abode Bresha, freehold Drumra, same trio with Jas. Pettygrew — distinct from D/654/A3/1S p. 38 [094_0261, M702 Sept. 29, 1824, Drumra/Drumra under Marchioness, life Thomas McMaster — visually check tight vertical alignment against M701 Robert McClure]); D/654/A3/1N p. 15 (090_0151, M666 Feb. 12, 1816: James McClurg of Ballymacbrenan under Wills, Earl of Hillsborough, lives James McClurg, John Pettycrew & Patrick Niblock — matches reported 1775 trio without giving ages/year) & D/654/A3/1S p. 31 (094_0191, M515 Aug. 2, 1824: Samuel Miles of Ballymacbrennan, lives James, Thomas & John Pettygrew — do NOT equate the two Ballymacbrennan Johns); DOW/5/3/1 Oct. 7, 1783 pp. 48 (101_0481: Hugh, Patrick & Robert McMaster of Drumra) & 29 (101_0291: William Harrison of Drumra — distinct from Davison Harrison on the 1783 Boardmills list); and DOW/5/3/2 img 165 (102_1651, Aug. 16, 1790: Mathew Petticrew of Ballymacbreenan, Castlereagh — do NOT reassign to Carricknaveagh). (3) Four PRONI Belfast registered wills (clerk copies & copied marks, no autographs): 1861 Hugh Petticrew of Drumra (B-0004-0273–0275, No. 1713, July 25, 1860, grant Nov. 1, 1861 to brother Francis; Thomas Jordan affidavit Apr. 2, 1861; names brothers Francis, Robert [check Dec. 27, 1859 Cargycreevy admin. to Elizabeth Anne rather than assuming 1863 Bressagh Robert] & James, and distinct nephews Hugh of Francis & Hugh of James; clipped right edge); 1863 Robert Pettigrew of Bressagh (B-0006-0420–0421, No. 2547, d. Feb. 13, 1863, dated Feb. 28, 1859 [attestation miswritten "38th", resolved by writer Rev. Thomas Clugston of Carricknaveagh Map 39 per VAL/12/B/20/15A p. 17]; grant Aug. 11, 1863 to son David & nephew Thomas Pettigrew of Drumra, expressly "son of brother John"; wife Elizabeth & children incl. Chancellor, James [Downshire rent — do not equate with 1824 Wright-tenant Robert solely on this], Joseph, David); 1871 John Petticrew of Cargycreevy (B-0012-0543, July 21, 1870, probate Mar. 13, 1871: farm to William, wife Mary, son John & 4 daughters — neither 1813 voter nor 1783 Mary); and 1894 John Pettigrew of Carrickmaddyroe (B-0046-0025, No. 83, July 10, 1893, probate Jan. 17, 1894 to David Pettigrew of Bresagh & Matthew Dales of Drumra [kinship unstated; do not equate with Robert’s brother John]; unnamed wife, son John, daughter Maggie = Mrs. James Martin; witnessed by Rev. John Moody). (4) Drumra PRONI Valuation Books VAL/12/B/20/3A–3E (1868–1929, 10 leaves) & 1901/1911 NAI censuses (11 returns, unverified apparent signatures): trace Thomas Pettigrew (3a, 4–5) -> Matthew Dales (red 93; transfer != death date) -> Thomas P. Dales (cf. 1901 Drumra House 2 [nai000745294] Matthew & Margaret Ann Dales, son Thos. Pettigrew Dales & Thomas Pettigrew 89 entered as grandfather [do not reassign relationship], and 1911 House 4 [nai002253527/528]), Francis (6) -> Reps (88, after Jan. 21 / Oct. 7, 1887 grant to widow Ellen) -> Hugh (2, 6, 7; cf. 1901 Drumra House 3 [nai000745295] widow Ellen 65 vs. 1911 House 1 [nai002253523/524] Ellen 82 & watchmaker Francis 42 [indexed Pettiecrew] — keep incompatible age progressions as written!), plus 1901 Bresagh House 5 (nai000748191: David 82 & nephew Samuel 54), 1901 Cargycreevy Houses 28 (nai000743184: William 60, Agnes, Margaret) & 33 (nai000743189: John 66 & Mary 65 — too late for 1870 testator), and 1911 Carrickmaddyroe House 14 (nai002258538/539: Rev. John Moody & visitor Margaret Pettigrew — cannot equate with Mrs. James Martin on given name alone). (4b) Extended Bresagh/Belfast Pettigrew probate & 1901/1911 census comparison leads (six PRONI clerk register copies + ten NAI Form A pages — ALL collateral comparison leads only; ZERO proven connection to 1783 Mary Petticrew): (i) Rachel Young of Bresagh (B-0038 p. 313, #711, Nov. 5, 1889, X mark, probate June 16, 1890 to Matthew Dales & Thomas Petticrew/Pettigrew [both spellings on page]) leaves legacies to son John Young, daughter Rachel Girvin, Thos. Young’s children & residue to son Samuel Young (maiden name unstated); (ii) Joseph Pettigrew of Bresagh (B-0044 pp. 198–199, #474, Jan. 2, 1892, d. Jan. 29, 1892, probate Apr. 12, 1893 to David Pettigrew, reserving James Dales; witnesses Alexr. Dobbin & Matthew Dales) splits estate among brothers John (1/6) & Thomas, niece Mary Eliza McConnell formerly Pettigrew (brother James’s daughter), niece Leah Hill formerly Lindsay (sister Leah’s daughter), and nephew Samuel Young (sister Rachel’s son — distinct brother Thomas cautions against merging collateral branches by executor alone); (iii) David Pettigrew of Bresagh (B-0072 p. 248, #793, June 2, 1904, d. Oct. 3, 1906, grant May 27, 1907 to brother Rev. Samuel Pettigrew; executors Rev. John Moody, Rev. Samuel Pettigrew & Matthew Dales) separates TWO Samuel Pettigrews — nephew Samuel of Bresagh (£100 via Miss Maggie Pettigrew at £10/yr) vs. residuary brother Rev. Samuel Pettigrew of Belfast, plus £50 to niece Mrs. Anna McConnell of Bresagh, £5 to David Wright of Liverpool & £25 to the Foreign Mission of the Original Secession Church of Scotland; (iv) nephew Samuel Pettigrew of Bresagh, Boardmills (B-0074 pp. 288–289, #1077, June 8, 1908, X mark, witnesses David Harvey & William Hall, d. June 15, 1908 as labourer of 9 Adelaide St. Belfast, grant July 10, 1908 to Rev. John Moody; co-executor Matthew Dales) recites £89 still due from late uncle David’s legacy and leaves all to sister Mrs. Sarah Johnston of 9 Adelaide St., Belfast (contingent to nieces Sarah, Annie & Minnie); and (v) companion NAI Form A returns (apparent householder signatures; preserves all age conflicts without merging): 1901 33 University St. Belfast (nai000343213: Presbyterian clergyman Samuel Pettigrew 75, Co. Down, Margaret Anne 60 & 4 Monaghan-born daughters incl. Margaret Rosetta 30) vs. 1911 13 Eastleigh Dr. Belfast (nai002205562/563: retired Secession minister Samuel Pettigrew 90 [+15 yrs!], Margaret Rosetta 35 & Mary Eleanor 32; matches PRONI death Mar. 24, 1913 / grant Mar. 25, 1914 vs. Ros Davies secondary 1914 death), 1901 Adelaide St. Belfast sch. 12 (nai000339661: tailor William Johnstone / signed Johnston 60, Sarah 64 [dittoed Belfast], Sarah, Samuel, Annie & Minnie — sch. 12 != postal no. 9; Lennon-Wylie directories show 25 Adelaide 1901 & 9 Adelaide 1907–09), 1901/1911 Bresagh/Bressagh House 4 (nai000748190 & nai002258792/793: widowed farmer Anna/Annie McConnell 56/67 & son Hamilton 15/25 — maiden name unstated; do not equate with Mary Eliza), and 1901/1911 Bresagh/Bressagh Houses 11/10 (nai000748197 & nai002258803/804: Samuel Young 40/56 [+16 yrs!], Sarah Jane 36/46, 5–6 children & 1911 Aunt Mary Ellison 71). (5) D607/F/255 (open microfilm MIC565/12): June 19, 1798 letter from Thomas Lane naming "John Pettycrew, a tenant of Carrickneveagh" among Ballynahinch prisoners (Lane’s account only; compare D607/F/251; proves no kinship to Mary). (6) Castlereagh lease/rental targets: D671/A/1/30 (1766–70), D671/A/4/8A–8B (1802), D671/A/4/17 (1816), D671/R/4/2, /3, /6A, D671/D/4/9/2 (1810), D671/M/4/21 & /25, and D607/I/170 (Sept. 4, 1809 Killaney tithe-relief petition on MIC565/15); Irish Deeds Index searches yielded no Moag/Petticrew lease recording (check 648/15/441299).',
      documents: [
        doc('boardmillsBirths1783')
      ],
      sources: [
        { label: 'PRONI Freeholders Comparison: D/654/A3/1B p. 101 — Drumraw, James Petticrew Marginal Note & David Harrison (079_1011)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/079_1011.png' },
        { label: 'PRONI Freeholders Comparison: DOW/5/3/1 p. 56 — Oct. 7, 1783 James Petticrew of Drumra (101_0561)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/101_0561.png' },
        { label: 'PRONI Freeholders Comparison: DOW/5/3/1 p. 57 — Duplicated Recording of James Petticrew & Wm. Parr (101_0571)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/101_0571.png' },
        { label: 'Collateral Lead: PRONI Down Freeholders D/654/A3/1L — Mar. 1813 John Pettigrew, Cargacreevy (088_0051)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/088_0051.png' },
        { label: 'Collateral Lead: PRONI Down Freeholders D/654/A3/1N — 1813/1818 Robert Pettycrew of Drumra (090_0171)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/090_0171.png' },
        { label: 'Collateral Lead: PRONI Down Freeholders D/654/A3/1P — 1821 Kinnelarty #36 John Petticrew, Cargacreevy (091_0291)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/091_0291.png' },
        { label: 'Collateral Lead: PRONI Down Freeholders D/654/A3/1S p. 39 — 1824 John (Mealough) & Robert (Bresagh) (094_0271)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/094_0271.png' },
        { label: 'Collateral Lead: PRONI Down Freeholders D/654/A3/1S p. 40 — 1824 John & Robert Pettygrew of Drumra (094_0281)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/094_0281.png' },
        { label: 'Neighbor Control: PRONI DOW/5/3/1 p. 29 — Oct. 7, 1783 William Harrison of Drumra (101_0291)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/101_0291.png' },
        { label: 'Neighbor Control: PRONI DOW/5/3/1 p. 48 — Oct. 7, 1783 Hugh, Patrick & Robert McMaster of Drumra (101_0481)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/101_0481.png' },
        { label: 'Collateral Lead: PRONI DOW/5/3/2 img 165 — Aug. 16, 1790 Mathew Petticrew of Ballymacbreenan, Castlereagh (102_1651)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/102_1651.png' },
        { label: 'Tenant-Life Lead: PRONI D/654/A3/1N p. 15 — Feb. 12, 1816 James McClurg (Ballymacbrenan), Life John Pettycrew (090_0151)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/090_0151.png' },
        { label: 'Tenant-Life Lead: PRONI D/654/A3/1N p. 16 — Aug. 31, 1818 Robert McMaster (Drumra), Life James Petticrew (090_0161)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/090_0161.png' },
        { label: 'Tenant-Life Lead: PRONI D/654/A3/1S p. 31 — Aug. 2, 1824 Samuel Miles (Ballymacbrennan), Lives James, Thomas & John Pettygrew (094_0191)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/094_0191.png' },
        { label: 'Tenant-Life Lead: PRONI D/654/A3/1S p. 37 — Aug. 3, 1824 Robert McMaster (Bresha/Drumra), Life Jas. Pettygrew (094_0251)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/094_0251.png' },
        { label: 'Tenure Control: PRONI D/654/A3/1S p. 38 — Sept. 29, 1824 Robert McMaster (Drumra, Life Thomas McMaster, Distinct Tenure M702, 094_0261)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/094_0261.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1861 — Hugh Petticrew, Drumra, p. 273 (No. 1713)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0004-0273-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1861 — Hugh Petticrew, Drumra, p. 274 (Thomas Jordan Affidavit)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0004-0274-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1861 — Hugh Petticrew, Drumra, p. 275 (Grant Nov. 1, 1861)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0004-0275-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1863 — Robert Pettigrew, Bressagh, p. 420 (No. 2547; Nephew Thomas of Drumra)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0006-0420-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1863 — Robert Pettigrew, Bressagh, p. 421 (Rev. Thomas Clugston Affidavit & Grant)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0006-0421-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1871 — John Petticrew, Cargycreevy, p. 543 (July 21, 1870)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0012-0543-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1894 — John Pettigrew, Carrickmaddyroe, p. 25 (No. 83; Rev. John Moody Witness)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0046-0025-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1890 — Rachel Young of Bresagh, p. 313 (No. 711; Executors Thomas Petticrew/Pettigrew & Matthew Dales)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0038-0313-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1893 — Joseph Pettigrew of Bresagh, p. 198 (No. 474, Jan. 2, 1892; Siblings & Nephew Samuel Young)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0044-0198-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1893 — Joseph Pettigrew of Bresagh, Grant Continued p. 199 (Apr. 12, 1893)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0044-0199-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1907 — David Pettigrew of Bresagh, p. 248 (No. 793, June 2, 1904; Separating Nephew & Brother Rev. Samuel)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0072-0248-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1908 — Nephew Samuel Pettigrew of Bresagh & Belfast, p. 288 (No. 1077; Uncle David Legacy & Sister Sarah Johnston)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0074-0288-0.png' },
        { label: 'Collateral Lead: PRONI Belfast Registered Will 1908 — Nephew Samuel Pettigrew, Continued p. 289 (June 8, 1908 X Mark & Grant July 10, 1908)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0074-0289-0.png' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/15A p. 17 — Carricknaveagh 1866–81, Map 39 Rev. Thos. Clugston', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-15A/IRELBEL1D_VAL12B-20-15A_M_00017.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/3A p. 36 — Drumra 1868–76, Thomas Pettigrew (3a, 4, 5)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-3A/IRELBEL1D_VAL12B-20-3A_M_00036.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/3A p. 37 — Drumra 1868–76, Francis Pettigrew (6)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-3A/IRELBEL1D_VAL12B-20-3A_M_00037.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/3B p. 53 — Drumra 1877–85, Thomas Pettigrew (3a)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-3B/IRELBEL1D_VAL12B-20-3B_M_00053.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/3B p. 54 — Drumra 1877–85, Thomas (4–5) & Francis (6)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-3B/IRELBEL1D_VAL12B-20-3B_M_00054.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/3C p. 50 — Drumra 1886–96, Matthew Dales (3–5, red 93) & Hugh Pettigrew (2)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-3C/IRELBEL1D_VAL12B-20-3C_M_00050.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/3C p. 51 — Drumra 1886–96, Reps Francis Pettigrew (6)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-3C/IRELBEL1D_VAL12B-20-3C_M_00051.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/3D p. 50 — Drumra 1897–1914, Hugh & Matthew Dales Separate Plots', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-3D/IRELBEL1D_VAL12B-20-3D_M_00050.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/3D p. 51 — Drumra 1897–1914, Hugh Pettigrew at 6 & 7', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-3D/IRELBEL1D_VAL12B-20-3D_M_00051.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/3E p. 53 — Drumra 1915–29, Hugh & Dales Revisions Distinct', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-3E/IRELBEL1D_VAL12B-20-3E_M_00053.jpg' },
        { label: 'Collateral Lead: PRONI VAL/12/B/20/3E p. 54 — Drumra 1915–29, Thomas P. Over Matthew Dales', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_036/IRELBEL1D_VAL12B-20-3E/IRELBEL1D_VAL12B-20-3E_M_00054.jpg' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Bresagh House 5, David Pettigrew (82) & Nephew Samuel (54) (NAI nai000748191)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000748191' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Cargycreevy House 28, William (60), Agnes & Margaret Petticrew (NAI nai000743184)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000743184' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Cargycreevy House 33, John (66) & Mary (65) (NAI nai000743189)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000743189' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Drumra House 2, Matthew Dales & Grandfather Thomas Pettigrew (89) (NAI nai000745294)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000745294' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Drumra House 3, Widow Ellen (65) & Household (NAI nai000745295)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000745295' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Drumra House 1, Widow Ellen (82) & Watchmaker Francis (42), Face (NAI nai002253523)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002253523' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Drumra House 1, Reverse Locality Sheet (NAI nai002253524)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002253524' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Drumra House 4, Matthew & Margaret Ann Dales, Face (NAI nai002253527)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002253527' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Drumra House 4, Reverse Locality Sheet (NAI nai002253528)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002253528' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Carrickmaddyroe House 14, Rev. John Moody & Visitor Margaret Pettigrew, Face (NAI nai002258538)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002258538' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Carrickmaddyroe House 14, Reverse Locality Sheet (NAI nai002258539)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002258539' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Belfast 33 University St., Clergyman Samuel Pettigrew (75) & Family (NAI nai000343213)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000343213' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Belfast 13 Eastleigh Dr., Retired Secession Minister Samuel Pettigrew (90), Face (NAI nai002205562)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002205562' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Belfast 13 Eastleigh Dr., Reverse Address Panel (NAI nai002205563)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002205563' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Belfast Adelaide St. Sch. 12, Tailor William Johnston(e) & Sarah w/ Sarah, Annie & Minnie (NAI nai000339661)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000339661' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Bresagh House 4, Widow Anna McConnell (56) & Sons (NAI nai000748190)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000748190' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Bressagh House 4, Widow Annie McConnell (67) & Hamilton (25), Face (NAI nai002258792)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002258792' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Bressagh House 4, Reverse Locality Sheet (NAI nai002258793)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002258793' },
        { label: 'Collateral Lead: 1901 Census of Ireland — Bresagh House 11, Samuel Young (40) & Sarah Jane (36) (NAI nai000748197)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000748197' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Bressagh House 10, Samuel Young (56), Sarah Jane (46) & Aunt Mary Ellison (71), Face (NAI nai002258803)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002258803' },
        { label: 'Collateral Lead: 1911 Census of Ireland — Bressagh House 10, Reverse Locality Sheet (NAI nai002258804)', url: 'https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai002258804' },
        { label: 'PRONI eCatalogue Locators: D607/F/255 (MIC565/12, 1798 John Pettycrew), MIC637/2 (Boardmills), Castlereagh D671/A/1/30, A/4/17, D/4/9/2 & D607/I/170 (MIC565/15)', url: 'https://apps.proni.gov.uk/eCatNI_IE/SearchPage.aspx' },
        { label: 'Ros Davies’ Co. Down Surname Index — 1st Boardmills, Drumbo & Carricknaveagh Petticrew/Pettigrew', url: 'https://rosdavies.com/SURNAMES/P/Pe.htm' },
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
      tagline: 'Tenant & life in Carr, Drumbo parish (PRONI D671/A4/A8 Row 17; died 1790)',
      summary:
        'PRONI Castlereagh Estate Lease Book D671/A4/A8 (Row 17, Carr) lists John Moak as tenant of 10A 2R 20P for lives (Hill Wilson, Jn° Moak & Jn° Shanks) with the commencement date BLANK (correcting older summaries that borrowed "1759" from Row 16 above). The estate manager’s note records "Jn° Moak died in 1790," cleanly separating him from Ballymurphy’s John Moak (marked Living in 1816); no kinship is stated.',
      tidbits: [
        {
          title: 'Archival Correction on PRONI D671/A4/A8 Row 17 (Date Blank; Died 1790)',
          text: 'Direct inspection of PRONI D671/A4/A8 shows that the year "1759" belongs to Row 16 (David & Geo. Shannon), whereas Row 17 (John Moak, 10A 2R 20P, lives Hill Wilson, Jn° Moak & Jn° Shanks) leaves the commencement date blank. The companion manager’s note adds: "Jn° Moak died in 1790 — Jn° Shanks a Printer in London is the only life in being ... The Lease is so defaced that it cannot be read." PRONI D/654/A3/1B (folio 30, line 18) also indexes a John Moak of Carr under Downshire (1786).',
          confidence: 'verified'
        },
        {
          title: 'Generational Hypothesis Above John Moag of Ballymurphy',
          text: 'Carr in Drumbo parish lies roughly three miles from Ballymurphy in Annahilt parish, and the 1790 Carr death annotation proves John Moak of Carr cannot be the same man as Ballymurphy’s John Moak (marked Living in 1816). Shared estate geography and the "John Moak" spelling make a father–son link plausible, though completely unproven across the pre-1782 parish-register gap.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Primary PRONI D671/A4/A8 images confirm Row 17’s lease date is blank (1759 belongs to Row 16 Shannon) and Jn° Moak died in 1790 (named-life note supplies no exact day in 1790, no signature, no birth pre-1738, and no Ballymurphy kinship — nor can a namesake lessee and named life be presumed identical without estate corroboration). Full working transcription of consecutive Carr rows 11–21 reconciles the carried area exactly (197A 0R 32P brought over + rows 11–21 = 376A 9R 223P = 379A 2R 23P), confirms Row 17 (John Moak, 10A 2R 20P, Do. [Lives], commencement blank, lives Hill Wilson, Jno. Moak & Jno. Shanks) parallels Row 13 (John Herron / life Jno. Herron), notes that Row 11’s later-added "7th March 1814" death warns against dating all notes to one year, and flags shelf-reference reconciliation between D671/A/4/8A and 8B. Third-life John Shanks comparison controls in PRONI D/654/A3/1B (NO occupation, Carr tie, or London-printer link established; do NOT merge): p. 288 (079_2881.png, "By. Gonohan") and p. 295 (079_2951.png, "By. Gunaghan") visually represent duplicate/parallel spellings of the SAME Downshire townland (Ballygunaghan), sharing identical "26 Jan 89" registration dates, "17 June" poll notations, and identical neighbor lines beside John, James & Michl Shanks, while p. 117 (079_1171.png, "Gillenahirk Cont.") places John Shanks (2 June) above Adam Shanks (£10, pasted slip) with "Belfast" belonging to Stewart Wm below. Collateral Carr freeholder, landlord & check-book controls confirm adjacent rows operated independently (do NOT assign to John Moak or date Row 17): (1) Alphabetical check book PRONI D654/A/3/1/A (A–G only) distinguishes registration dates from July 6 polling notations across Carr neighbors — nos. 644–647 Thomas/Robert/George Blakely & Wm. Brice (Nov. 1, 1786 reg. vs. July 6 poll, 078_0591), no. 346 Wm. Dornan (Feb. 1788 breaking the 1786 run, 078_1661), nos. 356 & 358 Thomas & Robert Graham (Nov. 1, 1786, 078_2311), and no. 505 John Graham (May 20, 1789, blank poll column, 078_2391) — while post-poll PRONI DOW/5/3/2 (Aug. 16, 1790, imgs 66 & 80) registers Carr namesakes John Graham & William Heron without identifying Moak or dating his death; (2) PRONI D/654/A3/1N p. 6 (Jan. 15, 1813, G nos. 18–19, 090_0061) proves address field != freehold location (John Graham lives in Carr with a freehold elsewhere under Victor Coates, while James Graham of Lisnode holds the Carr freehold under Hill Wilson with John, Samuel & William Herron as lives — no Moak succession); (3) PRONI D/654/A3/1N p. 19 nos. 142 & 144 (1815, George & David Shannon under Hill Willson), D/654/A3/1S p. 43 no. 330 (Aug. 2, 1824, David Shannon), and D/654/A3/1S p. 24 no. 232 (Aug. 2, 1824, Thomas Graham) repeat Rows 16 & 19; (4) Landlord audit across all 47 Wilson/Willson rows in D/654/A3/1N & 1S (reconciling 36 Carr-address rows + 11 remaining entries + 2 Whigam/Whigham checks; no John Moak registration) corrects a PRONI database landlord shift on D/654/A3/1N p. 21 (090_0211, Sept. 29, 1815 Saintfield by ditto) — No. 67 Francis Wilson (Slatady) is under Wills, Marquis of Downshire (NOT Hill Wilson), No. 68 James Whigam (Carr/Carr, 40s, lives Hill Willson, Samuel Herron & John Shannon) is under Hill Willson Esq. (NOT Nicholas Price), and Nicholas Price belongs to No. 69 John Ward — independently confirmed by D/654/A3/1S p. 46 No. 188 (094_0341, Aug. 2, 1824 Hillsborough by ditto, James Whigham, Carr/Carr, Hill Willson Esq., same 3 lives reordered: Samuel Herron, Hill Willson & John Shannon; no Moak or Shanks). D/654/A3/1N p. 8 Nos. 98 & 126 (090_0081) show two Alexander Herron Carr entries under Hill Willson (explicit at 98, ditto at 126) with a separate trio (Hill Willson, Elizabeth Gowdy & Agnes Gowdy; no kinship inferred). D/654/A3/1N p. 9 (090_0091) excludes No. 65 John Jackson (Ballycloghan under David Willson — outside Carr) and separates Carr James Johnston No. 49 (under Samuel Sloane, with Hill Wilson as a lease life only) from No. 68 (under Arthur, Marquis of Downshire), proving landlord-only searches miss lease lives and namesakes cannot be merged. D/654/A3/1S p. 20 No. 189 (094_0081, Feb. 27, 1824) excludes James Dixon (Tullygirvan under David Willson — outside Carr), and both Moneyrea John Patterson entries (P12/P13) list Moneyrea in both columns (no Row 18 proof). Screening all 104 exact Carr address rows in PRONI Freeholders (36 Wilson/Willson rows + 68 additional rows) recovered no Moak/Shanks combination. Preserve estate numbering: Carr belongs to Castlereagh (D671/R/4, incl. /R/4/3 [1809–12 lease details] & /R/4/4 [July 1813–14, checking Row 11 Mar. 7, 1814 death & Row 17]), distinct from Kilwarlin (D671/R/8, Ballycrune & Ballymurphy). (5) Later Carr & Ballynagarrick (Drumbo, Ord. S. 15) valuation & PRONI probate neighbor controls (35 leads + 3 book indexes — ALL later namesakes & locality controls only; ZERO Moak tenancy, parentage, or London-printer bridge): (a) Shanks & Johnston separation — 1863 Griffith Carr p. 141 & PRONI VAL/12/B/20/11A–11C (indexes + Carr frames 11A 79–80 [pp. 74–75], 11B 85 [p. 82], 11C 86–87 [pp. 86–87]) place a later house-only John Shanks at 2b (£1 10s.) under John Johnston (1–2, 36a 0r 35p + 68a 2r 5p -> Wm. John Johnston, marked 87 — matching John Johnston’s Dec. 6, 1885 will, probate June 23, 1886, B-0029 pp. 329–330, #517, leaving residue to son William John), struck in red in 11C p. 86 with "96 / Down" (cancellation cannot date a death or link to 1790 London printer John Shanks); keep distinct from James Johnston at 9–10 (10 -> William in 11C p. 87 marked 95, matching James Johnston’s Dec. 2, 1893 will & Apr. 18, 1894 codicil, B-0049 pp. 50–51, #184) and from William Shanks under James Shaw at Ballynagarrick 75Aa (1863 Griffith p. 135; cancelled in 11A f35); (b) Shaw Carr vs. Ballynagarrick reconciliation — 1863 Griffith Carr p. 142 & VAL/12/B/20/11A f81 / 11B f86 / 11C f87 track Mawhinney Shaw -> Christopher Shaw at Carr 11a (59a 0r 5p, distinct from estate row numbers), while 1863 Griffith Ballynagarrick p. 135 & VAL/12/B/20/11A f35 / 11B f39 / 11C f38–39 split late brother James Shaw’s 43a 1r 5p (74) cleanly into Mawhinney Shaw’s 74A (33a 0r 25p under Lord A. E. Hill Trevor) + Christopher Shaw’s 74B (10a 0r 20p under Lord Trevor) alongside Christopher’s 75B (6a 0r 10p under Joseph Shaw), matching Mawhinney Shaw’s Apr. 9, 1881 will (probate Jan. 13, 1882, B-0025 pp. 154–156, #31; cf. PRONI D2127/29–30) devising Ballymagarrick (~24 Cunningham acres inherited from bachelor brother James) to son Mawhinney and both the Carr home farm (~33 acres — do NOT conflate with 74A’s 33a 0r 25p statute acres!) and two Ballynagarrick farms (~9 acres in perpetuity + ~4 acres under Joseph Shaw) to son Christopher (no link to 1773 Row 15 Mawhinny/Shaw); and (c) Crawford & Bleakly/Blakely neighbor wills — John Crawford of Carr (B-0013 pp. 218–220, #6286, July 28, 1856, Aug. 3, 1870 affidavit, probate Sept. 23, 1870; two Carr farms, no Row 12 Susan link), Samuel Bleakly (B-0015 pp. 18–21, Mar. 17, 1836, Nov. 18, 1871 affidavit by son John of Carr placing death at his Carr house in April 1836, probate Jan. 17, 1872; wife Mary p. 18 vs. mother Margaret p. 20; no 1815 map D671/M/4/33 Jane Blackley link), and John Blakely of Carr (B-0026 pp. 67–68, #557, Dec. 28, 1881, probate Aug. 9, 1882; compare 13a without merging by name).',
      nextLookups: [
        'Inspect PRONI Downshire Castlereagh Ledger 18B D671/A/1/37 (1778–95 — match Row 17 area 10a 2r 20p & three lives Hill Wilson, Jn° Moak & Jn° Shanks across the 1790 death annotation; compare D671/A/1/36 Ledger T 1778–87 & D671/A/1/26B Ledger 14 1758–61) and Castlereagh rentals D671/R/4/1 (1801–04), /R/4/3 (1809–12 lease details), and /R/4/4 (July 1813–July 1814) to trace post-1790 Carr succession and subletting back from 2b.',
        'Seek pre-Sept. 1815 Carr deeds for James Whigam/Whigham, the underlying May 29, 1804 Heron mortgage referenced in bond PRONI D/820/11 (June 2, 1804, 27 acres in Carr), and PRONI D2127/29–30 (James & Mawhinney Shaw grants), and compare Castlereagh lease books D671/A/4/1 (1794), D671/A/4/8A–8B (1802), & D671/A/4/17 (1816), later ledgers/rentals (D671/A/1/41A, /55, /59; D671/R/4/6, /6A, /22–23A), and Carr survey maps (D671/M/4/20, /21; note /33 concerns Jane Blackley’s farm) using Shannon (Row 16) and Graham (Row 19) as controls.'
      ],
      documents: [
        doc('johnMoakCarrLeaseBook'),
        doc('johnMoakCarrNotes1790')
      ],
      sources: [
        { label: 'PRONI D671/A4/A8 — Castlereagh Estate Lease Book & 1790 Notes (Rows 11–21 Full Balance 379A 2R 23P; Row 17 John Moak, via Irish Family Roots)', url: 'https://www.irishfamilyroots.com/post/oh-no-another-john-moag' },
        { label: 'PRONI County Down Freeholders — D/654/A3/1B, Folio 30, Line 18 (John Moak of Carr, 1786)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=79&PageNo=30&LineNum=18&Result=1' },
        { label: 'Third-Life Control: PRONI D/654/A3/1B p. 288, Line 28 — Ballygonohan John Shanks (Same Townland/Dates as p. 295; No Carr or London Link; 079_2881.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/079_2881.png' },
        { label: 'Third-Life Control: PRONI D/654/A3/1B p. 295, Line 24 — Ballygunaghan John Shanks (Parallel Spelling of p. 288; No Carr or London Link; 079_2951.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/079_2951.png' },
        { label: 'Third-Life Control: PRONI D/654/A3/1B p. 117, Line 3 — Gillenahirk John Shanks (Above Adam Shanks; No Carr or London Link; 079_1171.png)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/079_1171.png' },
        { label: 'Check-Book Control: PRONI D654/A/3/1/A p. 59 — Carr, Blakely & Brice Nov. 1, 1786 Reg. vs. July 6 Poll (078_0591)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=78&PageNo=59&LineNum=4&Result=1' },
        { label: 'Check-Book Control: PRONI D654/A/3/1/A p. 166 — Carr, Wm. Dornan Feb. 1788 Reg. & July 6 Poll (078_1661)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=78&PageNo=166&LineNum=6&Result=1' },
        { label: 'Check-Book Control: PRONI D654/A/3/1/A p. 231 — Carr, Thomas & Robert Graham Nov. 1, 1786 (078_2311)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=78&PageNo=231&LineNum=16&Result=1' },
        { label: 'Check-Book Control: PRONI D654/A/3/1/A p. 239 — Carr, John Graham May 20, 1789 Blank Poll (078_2391)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=78&PageNo=239&LineNum=5&Result=1' },
        { label: 'Post-Poll Control: PRONI DOW/5/3/2 img 66 — Carr, John Graham Aug. 16, 1790 Registration (102_0661)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=102&PageNo=66&LineNum=3&Result=104' },
        { label: 'Post-Poll Control: PRONI DOW/5/3/2 img 80 — Carr, William Heron Aug. 16, 1790 Registration (102_0801)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=102&PageNo=80&LineNum=6&Result=105' },
        { label: 'Address-vs-Freehold Control: PRONI D/654/A3/1N p. 6 — Jan. 15, 1813 John Graham (Carr Res.) & James Graham (Lisnode Res., Carr Lease, 090_0061)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=90&PageNo=6&LineNum=104&Result=1' },
        { label: 'Collateral Control: PRONI D/654/A3/1N p. 8, Nos. 98 & 126 — Carr, Alexander Herron under Hill Willson (Distinct Gowdy Lives, 090_0081)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/090_0081.png' },
        { label: 'Collateral Control: PRONI D/654/A3/1N p. 9, Nos. 49, 65 & 68 — Carr James Johnston (Sloane vs. Downshire) & Ballycloghan John Jackson Exclusion (090_0091)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/090_0091.png' },
        { label: 'Collateral Control: PRONI D/654/A3/1N p. 19, Nos. 142 & 144 — Carr, George & David Shannon under Hill Willson (1815, Row 16 Control)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=90&PageNo=19&LineNum=122&Result=1' },
        { label: 'Collateral Control: PRONI D/654/A3/1N p. 21, Nos. 67–69 — Sept. 29, 1815 Carr James Whigam under Hill Willson (Corrects PRONI Index Landlord Shift, 090_0211)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/090_0211.png' },
        { label: 'Exclusion Control: PRONI D/654/A3/1S p. 20, No. 189 — Feb. 27, 1824 Tullygirvan James Dixon under David Willson (Outside Carr, 094_0081)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/094_0081.png' },
        { label: 'Collateral Control: PRONI D/654/A3/1S p. 43, No. 330 — Carr, David Shannon under Hill Willson (Aug. 2, 1824, Row 16 Control)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=94&PageNo=31&LineNum=39&Result=1' },
        { label: 'Collateral Control: PRONI D/654/A3/1S p. 24, No. 232 — Carr, Thomas Graham under Hill Willson (Aug. 2, 1824, Row 19 Control)', url: 'https://apps.proni.gov.uk/Freeholders/DetailedSearchResults.aspx?VolumeNo=94&PageNo=12&LineNum=1&Result=1' },
        { label: 'Collateral Control: PRONI D/654/A3/1S p. 46, No. 188 — Aug. 2, 1824 Carr James Whigham under Hill Willson (Same 3 Lives as 1815 W68, Reordered; 094_0341)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_FreeHolders/094_0341.png' },
        { label: 'Collateral Index: PRONI Freeholders Search — 104 Exact Carr Address Rows & 47 Wilson/Willson Landlord Audit Rows Screened (Incl. 13-Row Audit Reconciling Displaced Landlords; No Moak/Shanks Match)', url: 'https://apps.proni.gov.uk/Freeholders/' },
        { label: 'Later Locality Control: Griffith’s Valuation Drumbo/Carr p. 141 — House-Only John Shanks (2b) Under John Johnston (1863, Libraries Ireland)', url: 'https://griffiths.librariesireland.ie/page/83147?record=447471' },
        { label: 'Later Locality Control: Griffith’s Valuation Drumbo/Carr p. 142 — Mawhinney Shaw (11a, 59a 0r 5p), Crawford (12) & Blakely (13a) (1863, Libraries Ireland)', url: 'https://griffiths.librariesireland.ie/page/83148?record=447488' },
        { label: 'Later Locality Control: Griffith’s Valuation Drumbo/Ballynagarrick p. 135 — James Shaw (74, 43a 1r 5p) & Distinct William Shanks (75Aa) (1863, Libraries Ireland)', url: 'https://griffiths.librariesireland.ie/page/83141?record=447077' },
        { label: 'Valuation Book Index: PRONI VAL/12/B/20/11A — Drumbo Index Pointing to Carr p. 75', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11A/IRELBEL1D_VAL12B-20-11A_M_00000-ae.jpg' },
        { label: 'Valuation Book Index: PRONI VAL/12/B/20/11B — Drumbo Index Pointing to Carr p. 82', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11B/IRELBEL1D_VAL12B-20-11B_M_00000-ae.jpg' },
        { label: 'Valuation Book Index: PRONI VAL/12/B/20/11C — Drumbo Index Pointing to Carr p. 86', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11c/IRELBEL1D_VAL12B-20-11c_M_00000-ae.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11A f79 (p. 74) — Carr Start Below Mealough, John Johnston 1–2', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11A/IRELBEL1D_VAL12B-20-11A_M_00079.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11A f80 (p. 75) — Carr, John Shanks 2b Under John Johnston', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11A/IRELBEL1D_VAL12B-20-11A_M_00080.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11A f81 (p. 76) — Carr, Mawhinney Shaw 11a (59a 0r 5p), Crawford 12 & Blakely 13', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11A/IRELBEL1D_VAL12B-20-11A_M_00081.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11B f85 (p. 82) — Carr, John -> Wm. John Johnston (87) & John Shanks 2b', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11B/IRELBEL1D_VAL12B-20-11B_M_00085.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11B f86 (p. 83) — Carr, Mawhinney -> Christopher Shaw at 11', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11B/IRELBEL1D_VAL12B-20-11B_M_00086.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11C f86 (p. 86) — Carr, John Shanks 2b Struck Red "96 / Down" Under Wm. John Johnston', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11c/IRELBEL1D_VAL12B-20-11c_M_00086.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11C f87 (p. 87) — Carr, John Johnston (9), James -> William Johnston (10, "95") & Christopher Shaw (11)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11c/IRELBEL1D_VAL12B-20-11c_M_00087.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11A f35 (p. 33) — Ballynagarrick, James Shaw Block & Struck William Shanks', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11A/IRELBEL1D_VAL12B-20-11A_M_00035.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11B f39 (p. 36) — Ballynagarrick, Holding 74 Split 33a 0r 25p + 10a 0r 20p', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11B/IRELBEL1D_VAL12B-20-11B_M_00039.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11C f38 (p. 38) — Ballynagarrick, Mawhinney Shaw 74A (33a 0r 25p) Under Lord Hill Trevor', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11c/IRELBEL1D_VAL12B-20-11c_M_00038.jpg' },
        { label: 'Later Locality Control: PRONI VAL/12/B/20/11C f39 (p. 39) — Ballynagarrick, Christopher Shaw 74B (10a 0r 20p) & 75B (6a 0r 10p Under Joseph Shaw)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_037/IRELBEL1D_VAL12B-20-11c/IRELBEL1D_VAL12B-20-11c_M_00039.jpg' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 25 p. 154 — Mawhinney Shaw of Carr, No. 31 (Ballymagarrick ~24 Cunningham Acres Inherited from Brother James)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0025-0154-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 25 p. 155 — Mawhinney Shaw, Apr. 9, 1881 (Carr ~33-Acre Home Farm & Two Ballynagarrick Farms to Son Christopher)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0025-0155-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 25 p. 156 — Mawhinney Shaw Probate Grant (Jan. 13, 1882)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0025-0156-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 29 p. 329 — John Johnston of Carr, No. 517 (Dec. 6, 1885; Wife Mary Ann)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0029-0329-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 29 p. 330 — John Johnston Residue to Son William John Johnston (Probate June 23, 1886)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0029-0330-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 49 p. 50 — James Johnston of Carr, No. 184 (Dec. 2, 1893; Downshire Farm to Son William)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0049-0050-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 49 p. 51 — James Johnston Apr. 18, 1894 Codicil (Compare No. 10 Distinct from 1–2)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0049-0051-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 13 p. 218 — John Crawford of Carr, No. 6286 (Two Distinct Carr Farms)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0013-0218-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 13 p. 219 — John Crawford July 28, 1856 Execution & Aug. 3, 1870 Affidavit', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0013-0219-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 13 p. 220 — John Crawford Probate Grant (Sept. 23, 1870)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0013-0220-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 15 p. 18 — Samuel Bleakly, Will Dated Mar. 17, 1836 (Wife Appears Mary)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0015-0018-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 15 p. 19 — Samuel Bleakly Will & Son John Bleakly of Carr Affidavit (Writer William Herron)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0015-0019-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 15 p. 20 — John Bleakly Nov. 18, 1871 Affidavit (Mother Margaret; Death Apr. 1836 at Carr)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0015-0020-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 15 p. 21 — Samuel Bleakly Probate Grant to Son John (Jan. 17, 1872)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0015-0021-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 26 p. 67 — John Blakely of Carr, No. 557 (Dec. 28, 1881; Sisters Ellen & Jane)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0026-0067-0.png' },
        { label: 'Locality Control: PRONI Belfast Will Register Book 26 p. 68 — John Blakely Probate Grant (Aug. 9, 1882; Compare 13a Without Merging)', url: 'https://apps.proni.gov.uk/DCAL_PRONI_WillsCalendar/B-0026-0068-0.png' },
        { label: 'PRONI eCatalogue Locators: Castlereagh D671/A/1/37 (1778–95 Ledger 18B), D671/R/4/1, /3, /4, /22–23A (Castlereagh Rentals) & D/820/11 (1804 Herron/Heron Mortgage)', url: 'https://apps.proni.gov.uk/eCatNI_IE/SearchPage.aspx' },
        { label: 'PRONI — Marquis of Downshire Papers (D671/A4/A8)', url: 'https://www.nidirect.gov.uk/proni' }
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
    { from: 'john-a-moag-sr', to: 'joan-swanson-moag', type: 'spouse', label: 'm. Sept. 9, 1953, Cook Co., IL' },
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
    { from: 'john-andrew-moag', to: 'marie-weber', type: 'spouse', label: 'Spouses in 1930 census' },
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

    // Generation 5, including the proposed Bies household
    { from: 'andrew-moag', to: 'isobelle-jones-moag', type: 'spouse', label: 'm. Aug. 22, 1871, Hamilton, ON' },
    { from: 'andrew-moag', to: 'stewart-moag-1871', type: 'parent' },
    { from: 'isobelle-jones-moag', to: 'stewart-moag-1871', type: 'parent' },

    { from: 'john-clancy', to: 'ann-mcfarlane-clancy', type: 'spouse', label: 'm. Feb. 5, 1867' },
    { from: 'john-clancy', to: 'mary-clancy', type: 'parent' },
    { from: 'ann-mcfarlane-clancy', to: 'mary-clancy', type: 'parent' },

    { from: 'matthew-weber', to: 'anna-maria-simon', type: 'spouse' },
    { from: 'matthew-weber', to: 'joseph-weber', type: 'parent' },
    { from: 'anna-maria-simon', to: 'joseph-weber', type: 'parent' },

    { from: 'peter-bies', to: 'mary-sturzel-bies', type: 'candidate-spouse' },
    { from: 'peter-bies', to: 'ida-bies', type: 'candidate-parent' },
    { from: 'mary-sturzel-bies', to: 'ida-bies', type: 'candidate-parent' },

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

    { from: 'jacob-simon-bierfeld', to: 'gertrudis-reisdorf', type: 'spouse', label: 'm. Aug. 16, 1816, Otzenhausen' },
    { from: 'jacob-simon-bierfeld', to: 'anna-maria-simon', type: 'parent' },
    { from: 'gertrudis-reisdorf', to: 'anna-maria-simon', type: 'parent' },

    // Newry and Ontario may refer to one person. No sibling relationship is documented.
    {
      from: 'stewart-moag-1783',
      to: 'stuart-moag-ireland',
      type: 'candidate-parent',
      label: 'Candidate Co. Down clan link',
      note: 'Candidate only. Seek an Irish baptism naming the parents of Andrew’s father.'
    },
    {
      from: 'john-moag-ballycrune',
      to: 'stewart-moag-1823',
      type: 'candidate-parent',
      label: 'Unbridged Co. Down → Ontario cluster',
      note: 'No baptism or other parentage record for the Newry lodge member has been inspected.'
    },
    { from: 'john-moag-1747', to: 'mary-petticrew', type: 'candidate-spouse' },
    { from: 'john-moag-1747', to: 'stewart-moag-1783', type: 'candidate-parent' },
    { from: 'mary-petticrew', to: 'stewart-moag-1783', type: 'candidate-parent' },
    {
      from: 'john-moag-1747',
      to: 'john-moag-ballycrune',
      type: 'candidate-parent',
      label: 'Possible son',
      note: 'The original register and lease have not been matched. Birth order is unknown.'
    },
    {
      from: 'mary-petticrew',
      to: 'john-moag-ballycrune',
      type: 'candidate-parent',
      label: 'Possible son'
    },
    {
      from: 'john-moak-carr',
      to: 'john-moag-1747',
      type: 'candidate-parent',
      label: 'Candidate father (Carr lease, d. 1790)',
      note: 'Row 17 commencement date is blank (1759 belongs to Row 16 Shannon); consult estate rentals and deeds for any named heir.'
    }
  ]);

  // ===========================================================================
  // TIMELINE — Maternal Moag, Clancy, Weber & Simon Milestones (1783 → 2014)
  // ===========================================================================
  FD.addTimeline([
    {
      id: 'tl-moak-carr-1759',
      year: '1786–90',
      date: '1786–1790',
      sortYear: 1790,
      title: 'John Moak of Carr in PRONI Lease Book & Freeholders',
      text: 'PRONI D671/A4/A8 Row 17 names John Moak as tenant and life in Carr (commencement date blank; 1759 belongs to Row 16 Shannon) with marginalia noting "Jn° Moak died in 1790," separating him from Ballymurphy’s John Moak marked Living in 1816.',
      branch: 'moag',
      personIds: ['john-moak-carr', 'john-moag-1747']
    },
    {
      id: 'tl-moag-boardmills-1783',
      year: '1783',
      date: 'July 4, 1783',
      sortYear: 1783,
      title: '1st Boardmills 1783 Birth List (1941 Typescript Copy)',
      text: 'Rev. David Stewart’s October 1941 copy lists Stewart (4th child) born July 4, 1783 to John Moag and Mary Petticrew (Saintfield ditto; birth date rather than confirmed baptism). Original church books are needed to test estate links.',
      branch: 'moag',
      personIds: ['john-moag-1747', 'mary-petticrew', 'stewart-moag-1783']
    },
    {
      id: 'tl-moag-downshire-1805',
      year: '1805',
      date: 'Nov. 1, 1805',
      sortYear: 1805,
      title: 'Ballymurphy Lease Register Entry (John Moak, Age 58)',
      text: 'Ballymurphy Lease Register p. 34, Entry 28 records John Moak holding 11A 3R 27P from Nov. 1, 1805 (not May 15) at age 58 and marked Living in 1816; the 2-year-old son Samuel in older notes belongs to neighbor Samuel Scott on Row 27.',
      branch: 'moag',
      personIds: ['john-moag-1747', 'stewart-moag-1783']
    },
    {
      id: 'tl-simon-otzenhausen-1816',
      year: '1816',
      date: 'Aug. 16, 1816',
      sortYear: 1816,
      title: 'Johann Jacob Simon & Gertrude Reisdorf Marry at Otzenhausen',
      text: 'Otzenhausen Civil Marriage Act #19 unites Bierfeld nail smith Johann Jacob Simon (21, s/o deceased Johannes Simon & Anna Maria) and Gertrude Reisdorf (19, d/o Johannes Reisdorf & Gertrude), extending the Saarland line to Generation 7.',
      branch: 'weber',
      personIds: ['jacob-simon-bierfeld', 'gertrudis-reisdorf']
    },
    {
      id: 'tl-moag-ballycrune-1824',
      year: '1813–24',
      date: 'Jan. 15, 1813 & July 22, 1824',
      sortYear: 1824,
      title: 'PRONI Freeholders Distinguish Ballycrune & Ballymurphy Moags',
      text: 'PRONI Lower Iveagh rolls register John Moak in Ballymurphy (No. 27) and John Maag in Ballycrune (No. 37, life John Dubourdieu) on Jan. 15, 1813, Stewart Moak in Ballymurphy in 1818, and John Moag in Ballycrune on July 22, 1824.',
      branch: 'moag',
      personIds: ['john-moag-ballycrune', 'stewart-moag-1783', 'john-moag-1747']
    },
    {
      id: 'tl-simon-bierfeld-1826',
      year: '1826',
      date: 'Nov. 21, 1826',
      sortYear: 1826,
      title: 'Anna Maria Simon born in Bierfeld',
      text: 'Civil birth act 130 in Otzenhausen names Jacob Simon and Gertrudis Reisdorf as parents of Anna Maria, born in Bierfeld.',
      branch: 'weber',
      personIds: ['anna-maria-simon', 'jacob-simon-bierfeld', 'gertrudis-reisdorf', 'matthew-weber']
    },
    {
      id: 'tl-andrew-isobelle-1851',
      year: '1851–52',
      date: 'Mar. 4, 1851 & Aug. 23, 1852',
      sortYear: 1851,
      title: 'Births reported on the Moag death certificates',
      text: 'Andrew’s certificate gives Ireland and names Stuart Moag and Margaret Smith. Isobelle’s gives Hamilton and names Benjamin Jones and Phoebe Phillips. Other records differ on the Jones birthplaces.',
      branch: 'moag',
      personIds: ['andrew-moag', 'isobelle-jones-moag', 'stuart-moag-ireland', 'benjamin-jones-wales', 'phoebe-phillips-wales']
    },
    {
      id: 'tl-newry-freemasons-1852',
      year: '1852',
      date: 'May 10, 1852',
      sortYear: 1852,
      title: 'Stewart Moag Registered in Newry Freemasons Lodge #77, County Down',
      text: 'Stewart Moag is the second entry under No. 77 Newry, Co. Down. A connection to Ontario remains a research question.',
      branch: 'moag',
      personIds: ['stewart-moag-1823']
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
      title: 'Ida Bies of Chicago',
      text: 'The date is provisional. Her 1894 Cook County marriage license gives her age as 23. The 1920 census reports Illinois as her birthplace.',
      branch: 'weber',
      personIds: ['ida-bies', 'peter-bies', 'mary-sturzel-bies', 'joseph-weber']
    },
    {
      id: 'tl-stewart-moag-1871',
      year: '1871',
      date: 'Aug. 22 & Dec. 11, 1871',
      sortYear: 1871,
      title: 'Andrew Moag & Rachel Isabella Jones Marry in Hamilton; Son Stewart Follows',
      text: 'Following the 1871 Montague and Hamilton censuses, Andrew Moag (s/o Stewart & Margaret Moag) and Rachel Isabella Jones (d/o Benjamin & Phebe Jones) marry in Hamilton on Aug. 22, 1871 (witness Louisa Jones); son Stewart’s death certificate later reports a Dec. 11, 1871 birth in Hamilton.',
      branch: 'moag',
      personIds: ['andrew-moag', 'isobelle-jones-moag', 'stewart-moag-1871', 'stuart-moag-ireland', 'benjamin-jones-wales']
    },
    {
      id: 'tl-stuart-moag-1897',
      year: '1897',
      date: 'Apr. 1, 1897',
      sortYear: 1897,
      title: 'Stewart Moag Dies in Smiths Falls After 38 Years as St. Francis Lodge No. 24 Secretary',
      text: 'Ontario Death Registration #013957 records Smiths Falls schoolmaster and insurance agent Stewart Moag dying Apr. 1, 1897 at age 74 (informant son James Moag); the 1897 Grand Lodge of Canada proceedings honor his 38-year tenure as secretary of St. Francis Lodge, No. 24.',
      branch: 'moag',
      personIds: ['stuart-moag-ireland', 'andrew-moag']
    },
    {
      id: 'tl-dorothy-edwin-1906',
      year: '1906',
      date: 'Jan. 14 – Dec. 2, 1906',
      sortYear: 1906,
      title: 'Dorothy Marie & Edwin Stewart Moag at 101 Leicester Court, Detroit',
      text: 'Michigan vital records resolve Stewart and Mary Moag’s 1910 "3 born, 2 living" count: second child Dorothy Marie arrives Jan. 14, 1906 (father’s birthplace entered as Smiths Falls, Canada) and dies Feb. 18 ("blue baby," buried Mt. Elliott); third child Edwin Stewart follows Dec. 2, 1906 (2 living).',
      branch: 'moag',
      personIds: ['stewart-moag-1871', 'mary-clancy', 'edwin-stewart-moag']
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
      title: 'Research lead · John A. Moag Sr. Born in Detroit (Brother of Prof. Joseph Stewart Moag)',
      text: 'John Andrew Moag Sr. is born in Detroit to WWI veteran John Andrew "Jack" Moag and Marie J. Weber, joining infant brother Joseph Stewart Moag and later younger brother James R. Moag.',
      branch: 'moag',
      personIds: ['john-a-moag-sr', 'prof-joseph-stewart-moag', 'james-moag', 'john-andrew-moag', 'marie-weber']
    },
    {
      id: 'tl-jack-moag-1937',
      year: '1937',
      date: 'Sept. 3, 1937',
      sortYear: 1937,
      title: 'Possible Alabama death of John Andrew Moag',
      text: 'The Alabama index entry for September 3 points to certificate 22354. Verify the identity, hospital, spouse and burial against the original.',
      branch: 'moag',
      personIds: ['john-andrew-moag', 'marie-weber']
    },
    {
      id: 'tl-ingleside-1950',
      year: '1950',
      date: 'Apr. 1950',
      sortYear: 1950,
      title: 'Moag and Swanson households on Ingleside Avenue',
      text: 'The census gives 7926 for Marie and sons Joseph, John and James, and 7946 for Vernon, Josephine and Joan.',
      branch: 'moag',
      personIds: ['marie-weber', 'john-a-moag-sr', 'prof-joseph-stewart-moag', 'joan-swanson-moag']
    },
    {
      id: 'tl-mary-clancy-1954',
      year: '1954',
      date: 'Sept. 12–13, 1954',
      sortYear: 1954,
      title: 'Mary Moag’s Detroit funeral notice',
      text: 'The September 13 Free Press names Edwin S., the late John A. and sister Mrs. Ann LaMere. The notice announces interment at Mount Olivet. It gives no age.',
      branch: 'moag',
      personIds: ['mary-clancy', 'edwin-stewart-moag', 'john-andrew-moag']
    },
    {
      id: 'tl-hazel-crest-1959',
      year: '1959',
      date: 'Sept. 22, 1959',
      sortYear: 1959,
      title: 'Research lead · Hazel Crest Community Life & Boy Scout Troop 302',
      text: 'The Homewood-Flossmoor Star chronicles John A. Moag Sr. launching Boy Scout Troop 302 from the family home at 3119 W. 172nd St., Hazel Crest, Illinois, while Joan serves as local hostess.',
      branch: 'moag',
      personIds: ['john-a-moag-sr', 'joan-swanson-moag']
    },
    {
      id: 'tl-marie-moag-1962',
      year: '1962',
      date: 'Mar. 15, 1962',
      sortYear: 1962,
      title: 'Research lead · 2nd-Grader John Moag Jr. Sells Winning Ticket to Grandma Marie Moag',
      text: 'The Harvey Tribune reports that St. Anne’s School second-grader John Moag sold the winning parish contest ticket — and his grandmother, "Mrs. Marie Moag, of Chicago," was the Happy Winner.',
      branch: 'weber',
      personIds: ['marie-weber', 'john-a-moag-jr', 'john-a-moag-sr']
    },
    {
      id: 'tl-baltimore-move-1965',
      year: '1963',
      date: '1963',
      sortYear: 1963,
      title: 'Moag Family Moves from Chicago Suburbs to Baltimore',
      text: 'Per both parents’ 2011 Baltimore Sun obituaries, B&O/C&O (later CSX) railroad executive John A. Moag Sr. relocates Joan and their children from Hazel Crest, Illinois, to Baltimore in 1963 (living in Lakeside, Pinehurst, and later Cloverhill Road).',
      branch: 'moag',
      personIds: ['john-a-moag-sr', 'joan-swanson-moag', 'beth-moag', 'john-a-moag-jr', 'tony-moag']
    },
    {
      id: 'tl-bies-moag-1986',
      year: '1986',
      date: '1986',
      sortYear: 1986,
      title: 'Research lead · Prof. Joseph Stewart Moag Co-Coins "Interactional Justice"',
      text: 'After starting out as a 20-year-old Chicago railroad clerk and earning a 1963 Northwestern Ph.D. on John Milton’s poetry, Kellogg professor Joseph Stewart Moag co-authors Bies & Moag (1986), creating one of organizational behavior’s most cited frameworks.',
      branch: 'moag',
      personIds: ['prof-joseph-stewart-moag']
    },
    {
      id: 'tl-gavin-thunder-1987',
      year: '1987',
      date: '1987',
      sortYear: 1987,
      title: 'Research lead · Gavin Moag Goes 1–0 as Pro Goalie for the Baltimore Thunder',
      text: 'Two-time All-ECC Towson goalkeeper Gavin Moag plays professional indoor box lacrosse in the Eagle Pro Box League for the inaugural Baltimore Thunder.',
      branch: 'moag',
      personIds: ['gavin-moag']
    },
    {
      id: 'tl-ravens-bwi-1995',
      year: '1995',
      date: 'Oct. 27, 1995',
      sortYear: 1995,
      title: 'Research lead · John A. Moag Jr. Signs the Secret Browns-to-Ravens Lease at BWI',
      text: 'Popping brown-and-orange balloons his family stuffed into his Lexus, Maryland Stadium Authority Chairman John A. Moag Jr. meets Art Modell and Gov. Glendening aboard Al Lerner’s private jet at BWI to return NFL football to Baltimore.',
      branch: 'moag',
      personIds: ['john-a-moag-jr']
    },
    {
      id: 'tl-bisciotti-2000',
      year: '2000',
      date: 'Mar. 2000',
      sortYear: 2000,
      title: 'Research lead · The Book of Lists Coup: Steve Bisciotti Buys Into the Ravens',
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
      title: 'Research lead · Tony Moag Named Chief Operating Officer of Whiting-Turner',
      text: 'After 32 years at The Whiting-Turner Contracting Company — starting with co-founding its in-house MEP group in 1982 — Anthony G. "Tony" Moag becomes Senior EVP & COO.',
      branch: 'moag',
      personIds: ['tony-moag']
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
