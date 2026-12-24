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
      citation: '1950 U.S. Federal Census, Chicago, Cook County, Illinois, ED 103-948, Sheet 3 (Started Apr. 1, 1950 by Evelyn Baumbach; Lines 5–8).',
      notes: 'Marie and her sons appear at 7926 Ingleside. Compare the Swanson household at 7946 on a separate sheet.',
      transcript: [
        '### 1950 U.S. CENSUS — CHICAGO, COOK COUNTY, ILLINOIS',
        'Address: 7926 Ingleside Ave., 3rd Floor (Serial No. 32)',
        'Enumeration: ED 103-948, Sheet 3, April 1, 1950',
        'Comparison: The Swansons appear at 7946 Ingleside on a separate sheet in this district.',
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
      title: 'Joseph B. & Ida Weber with Mary Bies — 1920 U.S. Census (Chicago)',
      year: 1920,
      type: 'census',
      citation: '1920 U.S. Federal Census, City of Chicago, Ward 23, Cook County, IL, ED 2299, Sheet 3A (Enumerated Jan. 23, 1920 by Frances H. Hounshell; Lines 38–46).',
      notes: 'Joseph B. Weber and Ida Louise lived with six children and Mary Bies. The enumerator wrote “Mother” beside Mary. Her surname suggests a connection to Ida. Check a baptism or death record to confirm it.',
      transcript: [
        '### 1920 U.S. CENSUS — CHICAGO WARD 23, ILLINOIS',
        'Address: 2916 Burling Street (Dwelling 63, Family 66; Owned Mortgaged)',
        'Enumeration: ED 2299, Sheet 3A, January 23, 1920',
        '### HOUSEHOLD MEMBERS (LINES 38–46)',
        '- Weber, Joseph B. (Head): Male, White, age 53, Married; b. Illinois (Parents: Germany); Plumber (O.A. in industry field, Em in class of worker)',
        '- Weber, Ida Louise (Wife): Female, White, age 49, Married; b. Illinois (Parents: Germany)',
        '- Weber, Edith (Daughter): Female, age 2[2?], Single; Bookkeeper in Plumber’s Office',
        '- Weber, Marie (Daughter): Female, age 20, Single; Office Work, Marshall Field & Co.',
        '- Weber, Joseph (Son): Male, age 18, Single; Apprentice, Edison Electric Co.',
        '- Weber, Isabelle (Daughter): Female, age 15, Single; attending school',
        '- Weber, Angela (Daughter): Female, age 12, Single; attending school',
        '- Weber, Robert (Son): Male, age 9; attending school',
        '- Bies, Mary (Mother [as written]): Female, White, age 73, Widowed; Immig. 1852, Naturalized; b. Germany (German mother tongue)'
      ].join('\n')
    },
    josephWeberCensus1940: {
      file: 'sources/joseph-weber-1940-census.jpg',
      thumb: 'sources/thumbs/joseph-weber-1940-census.jpg',
      title: 'Joseph B. & Ida Weber with Widowed Marie — 1940 U.S. Census (Chicago)',
      year: 1940,
      type: 'census',
      citation: '1940 U.S. Federal Census, City of Chicago, Ward 44, Cook County, IL, ED 103-2774, Sheet 62A (Enumerated Apr. 15, 1940 by Helen Shoaf; Lines 1–7).',
      notes: 'Household 205 includes widowed daughter Marie. Her occupation is bookkeeper. The industry appears to read “Food – Ret Company” [retail]. The schedule does not establish an employer name.',
      transcript: [
        '### 1940 U.S. CENSUS — CHICAGO WARD 44, ILLINOIS',
        'Address: 2916 Burling Street (Household 205; Owned, Value $2,950)',
        'Enumeration: ED 103-2774, Sheet 62A, April 15, 1940',
        '### HOUSEHOLD MEMBERS (LINES 1–7)',
        '- Weber, Joseph B. (Head): Male, age 73, Married; b. Illinois; Plumber, Plumbing & Sewerage (Own Account; lived in same house 1935)',
        '- Weber, Ida Louise (Wife): Female, age 69, Married; b. Illinois (Informant)',
        '- Weber [Moag], Marie (Daughter): Female, age 40, Widowed; High School 4 yrs; Bookkeeper, [apparently food retail, employer unnamed] (52 wks, $1,981 in 1939)',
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
        'Family chart gives Chicago, IL, 12/16/1955 — aligns cleanly with Maryvale Prep Class of 1973 (age 17½ at June 1973 graduation) and the family’s Chicago/Hazel Crest residency prior to the 1963 move to Baltimore. Contemporary Baltimore Sun records list her as "Beth Lang" (Apr. 1979 SR 475; Sept. 1988 Swanson notice), "Mrs. Michael Lang" (Sept. 1979), and "M. Elizabeth Lang" (Feb. 1980 realty transfers).',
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
        { label: 'The Baltimore Sun — Joan C. Moag & John A. Moag Sr. Obituaries (2011)', url: 'https://www.newspapers.com/image/252776537/' }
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
          title: 'First $1B U.S. Franchise Sale, Olympic Bid & Dan Snyder Showdown',
          text: 'After launching Legg Mason’s Sports Investment Banking Group (1998) and spinning out Moag & Company (Dec. 2001), he advised Stephen Ross on acquiring the Miami Dolphins (first-ever $1B U.S. pro sports franchise sale), Mark Attanasio on buying the Milwaukee Brewers, the San Diego Padres sale, Atlanta Hawks & Thrashers, and the NBA’s $300M Charlotte Bobcats expansion fee. He chaired Baltimore’s 2012 Olympic Bid (merging it with Washington, D.C.’s bid) and drew national headlines in 2020–21 when Washington Football Team owner Dan Snyder subpoenaed him during the 40% minority-stake civil war — prompting Moag’s federal affidavit alleging "serious corporate irregularities" in the team’s 2019 books.',
          confidence: 'verified'
        }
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
        { label: 'The Baltimore Sun — "Glendening reappointing Moag" (Feb. 20, 1998, p. 12D)', url: 'https://www.newspapers.com/image/172768645/' },
        { label: 'The Baltimore Sun — "Moag joining Legg Mason" (May 29, 1998, p. 1C)', url: 'https://www.newspapers.com/image/173569874/' },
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
        'Third child of John A. Moag Sr. and Joan C. Swanson Moag, listed between sister Beth and brother Tony in both 2011 parent obituaries. A 1975 graduate of Maryvale Preparatory School who was attending Villa Julie College in February 1980, she married Charles Foster "Charlie" Black in 1980 and maintains long-standing ties to Baltimore’s Catholic and educational community.',
      tidbits: [
        {
          title: 'Maryvale Preparatory School Class of 1975',
          text: 'Recognized as a leadership donor in Maryvale Preparatory School’s Report on Giving (FY 2024–25) as "Jennifer Moag Black ’75" — one of Liz Macsherry Moag ’79’s three Maryvale sisters-in-law.',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('jenniferMoagEngagement1980')
      ],
      sources: [
        { label: 'The Baltimore Sun — "Miss Moag to marry Mr. Black" (Feb. 24, 1980, p. E8)', url: 'https://www.newspapers.com/image/377525736/' },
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
          title: 'Deep Baltimore Civic & Maryvale Leadership',
          text: 'Married Elizabeth Kilty "Liz" Macsherry Moag ’79 in November 1985 (first family to graduate three generations from Maryvale; lived in CT, VT, and Cleveland raising four children before returning to Baltimore in 2008). Served as Chair of the Maryvale Board of Trustees, Treasurer & Board of Governors of The Center Club, Board Member of Baltimore Homecoming, former Board Member of St. Ignatius Loyola Academy, Loyola’s Sellinger Leadership Council, and Leadership Maryland Class of 2010.',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('tonyMoagPennLax1981'),
        doc('tonyMoagEngagement1985'),
        doc('tonyMoagIbm1986')
      ],
      sources: [
        { label: 'The Baltimore Sun — UPenn Lacrosse Hat Trick vs. Yale (Mar. 29, 1981, p. 22)', url: 'https://www.newspapers.com/image/377506087/' },
        { label: 'The Baltimore Sun — Moag–Macsherry Engagement (Sept. 8, 1985, p. 10H)', url: 'https://www.newspapers.com/image/377607553/' },
        { label: 'The Journal News (NY) — Whiting-Turner IBM Palisades Project (Aug. 9, 1986, p. A3)', url: 'https://www.newspapers.com/image/163288659/' },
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
          text: 'Serves as Vice President at Baltimore-area brokerage HMS Insurance Associates, Inc.; married Kelly Fahey Moag.',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('gavinMoagAllMetro1980'),
        doc('gavinMoagTowson1984'),
        doc('gavinMoagThunder1987')
      ],
      sources: [
        { label: 'The Baltimore Sun — 1980 All-Metro First Team Lacrosse (June 1, 1980, p. C20)', url: 'https://www.newspapers.com/image/377546230/' },
        { label: 'The Evening Sun — "Moag beats painful wait for Towson" (Apr. 20, 1984, p. C4)', url: 'https://www.newspapers.com/image/371728656/' },
        { label: 'The Baltimore Sun — Baltimore Thunder Home Debut (Jan. 25, 1987, p. 21C)', url: 'https://www.newspapers.com/image/377773829/' },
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
        'Youngest of the six children of John Sr. and Joan Moag, born in Baltimore. A Loyola Blakefield ’91 and Mount St. Mary’s University standout who played both varsity lacrosse (named among the Mount’s top D-I returnees in 1996 and scoring a career-high four goals against Radford in 1997) and golf before working at Under Armour and Maury, Donnelly & Parr.',
      tidbits: [
        {
          title: 'Dual-Sport Collegiate Athlete & Loyola Golf Coach',
          text: 'Played both collegiate lacrosse (named among Mount St. Mary’s top Division I returnees in The Baltimore Sun’s 1996 preview and posting a career-high four-goal game against Radford in 1997) and golf at Mount St. Mary’s University, later returning to Loyola Blakefield as an assistant high school golf coach.',
          confidence: 'verified'
        },
        {
          title: 'Under Armour to Maury, Donnelly & Parr',
          text: 'Served as a strategic account/sales representative at Baltimore-based Under Armour before becoming a Client Executive at Maury, Donnelly & Parr, Inc. (National Trust Insurance Services); married Christie Test Moag.',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('brendanMoagMount1995'),
        doc('brendanMoagPreview1996'),
        doc('brendanMoagFourGoals1997')
      ],
      sources: [
        { label: 'The Gettysburg Times — Mount St. Mary’s vs. Stony Brook (Mar. 24, 1995, p. B2)', url: 'https://www.newspapers.com/image/55663216/' },
        { label: 'The Baltimore Sun — Division I Lacrosse Preview (Feb. 23, 1996, p. 4D)', url: 'https://www.newspapers.com/image/171322938/' },
        { label: 'The Baltimore Sun — 4-Goal Game vs. Radford (Mar. 16, 1997, p. 12C)', url: 'https://www.newspapers.com/image/172828997/' },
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
      tagline: 'CSX marketing executive & first male graduate of the College of Notre Dame of Maryland',
      summary:
        'Born in Detroit and raised in Chicago (enumerated at age 19 as a railroad clerk on Ingleside Avenue in 1950). After U.S. Army service in Heidelberg, rose from the Illinois Central mailroom (1954) through B&O/C&O and Chessie System to CSX Transportation assistant VP, enrolled at the College of Notre Dame of Maryland at age 50 to become its first male graduate, and died June 14, 2011 in Towson at age 80 — 57 days after wife Joan.',
      tidbits: [
        {
          title: 'Two families on the same block',
          text: 'John, 19, appears at 7926 Ingleside, while Joan, 17, appears at 7946. These records do not give the circumstances of their meeting.',
          confidence: 'verified'
        },
        {
          title: 'First Male Graduate of the College of Notre Dame of Maryland',
          text: 'Per his June 20, 2011 Baltimore Sun obituary, after rising from the Illinois Central mailroom (1954) to CSX Transportation Auto-Trans marketing executive (retiring 1986), he enrolled at the College of Notre Dame of Maryland at age 50, became its first male graduate, and later consulted for its adult education program.',
          confidence: 'verified'
        },
        {
          title: 'Hazel Crest Boy Scout Troop 302 Leader (1959–1962)',
          text: 'South-suburban Chicago newspapers place John and Joan at 3119 West 172nd Street, Hazel Crest, IL (phone DEwey 5-0409). The Homewood-Flossmoor Star (Sept. 22, 1959, p. 2) reported: "Boy Scout Troop 302 will hold its first meeting at the home of troop leader John Moag at 8:15 Friday." He also served as a local civic association treasurer and youth baseball volunteer.',
          confidence: 'strong-lead'
        },
        {
          title: 'Passed 57 Days After Joan; Deep Jesuit Ties',
          text: 'Died June 14, 2011 — just 57 days after Joan (April 18, 2011) — survived by 6 children, 18 grandchildren, and 5 great-grandchildren. Endowed a $100,000 scholarship at St. Ignatius Academy and served on the Franciscan Center board.',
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
        'The 1950 Chicago schedule and 2011 Baltimore Sun obituary confirm Detroit birth, Chicago youth, CSX career, and June 14, 2011 passing at age 80.',
      documents: [
        doc('marieMoagCensus1950'),
        doc('johnMoagSrCapitalHolding1989'),
        doc('johnMoagSrObit2011')
      ],
      sources: [
        { label: '1950 U.S. Federal Census — 7926 Ingleside Ave., Chicago, IL', url: 'https://www.ancestry.com/' },
        { label: 'The Evening Sun — Capital Holding Corp. Appointment (Apr. 10, 1989, p. C2)', url: 'https://www.newspapers.com/image/372717487/' },
        { label: 'The Baltimore Sun — John A. Moag Sr. Feature Obituary (June 20, 2011, p. A12)', url: 'https://www.newspapers.com/image/252776537/' },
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
        'Elder brother of John A. Moag Sr. (enumerated age 3 months in the April 1930 Detroit Census, age 20 railroad clerk in the 1950 Chicago Census, and confirmed in his Oct. 31, 2010 Chicago Tribune obituary naming brothers "John (Joan) and James (Linda) Moag"). Appointed to Northwestern’s School of Business faculty in Sept. 1960, he became Professor Emeritus at the Kellogg School of Management and co-authored the landmark "Interactional Justice" paper.',
      tidbits: [
        {
          title: 'From Railroad Clerk & John Milton Scholar to Business School Legend',
          text: 'At age 20 on the 1950 Chicago Census (7926 Ingleside Ave.), Joseph worked as a railroad clerk alongside brother John A. (19) before earning his M.A. and Ph.D. from Northwestern, joining Northwestern’s School of Business faculty in September 1960, and serving as Professor Emeritus at the Kellogg School of Management.',
          confidence: 'verified'
        },
        {
          title: 'Co-Creator of "Interactional Justice" (Bies & Moag, 1986)',
          text: 'Co-authored the landmark 1986 chapter "Interactional Justice: Communication Criteria of Fairness" with Robert J. Bies (in Research on Negotiations in Organizations, Vol. 1, co-edited by Max Bazerman) — launching a cornerstone pillar of workplace fairness research with an estimated 7,000–9,000+ academic citations.',
          confidence: 'strong-lead'
        },
        {
          title: 'A Double-Grandfather Name Bridging Both Maternal Lines',
          text: 'His full name — Joseph Stewart Moag — directly combines maternal grandfather Joseph Baptist Weber with paternal grandfather Stewart Moag! He and wife Helen (née Thorn) raised four children in Evanston: Alicia (Scott) Stahlberg, Peter, Joseph, and late David Moag.',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('johnMoagCensus1930'),
        doc('marieMoagCensus1950'),
        doc('josephMoagNorthwestern1960'),
        doc('josephMoagWorkshop1966'),
        doc('josephMoagObit2010')
      ],
      sources: [
        { label: '1930 & 1950 U.S. Federal Censuses (Detroit, MI & Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: 'Chicago Tribune — Northwestern Business Faculty Appointment (Sept. 25, 1960, p. 23)', url: 'https://www.newspapers.com/image/374686992/' },
        { label: 'Alton Evening Telegraph — Dr. Joseph Moag Workshop (May 21, 1966, p. A-5)', url: 'https://www.newspapers.com/image/14793083/' },
        { label: 'Chicago Tribune — Prof. Joseph S. Moag Obituary (Oct. 31, 2010, Sec. 1, p. 32)', url: 'https://www.newspapers.com/image/233325682/' },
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
      birthPlace: 'Michigan',
      branch: 'moag',
      generation: 2,
      status: 'verified',
      tagline: 'Vice President at Leo Burnett Advertising who met his wife of 63 years at the agency',
      summary:
        'Younger brother of John A. Moag Sr. and Prof. Joseph Stewart Moag (enumerated as James R., age 16, on the 1950 Ingleside Ave. Census and named as "James (Linda) Moag" in Joseph’s 2010 Chicago Tribune obituary). Elected Vice President at Leo Burnett Co. in May 1982 (after a 25+ year career there) and settled in Northbrook, Illinois, with wife Linda (married 63 years, 1962–2025) and sons Andrew and Christopher.',
      tidbits: [
        {
          title: 'Vice President & 63-Year Romance at Leo Burnett Advertising',
          text: 'Elected Vice President at Chicago advertising powerhouse Leo Burnett Co. in May 1982 (Chicago Tribune, May 20, 1982). Per wife Linda Marie (née Volkers) Moag’s Nov. 9, 2025 Chicago Tribune obituary, they met while both worked at Leo Burnett and were married for 63 years.',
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
          title: 'World War I Veteran ("In War Against Germany")',
          text: 'The 1923 return bears the notation “In war against Germany.” The 1930 census records veteran status as Yes, WW.',
          confidence: 'verified'
        },
        {
          title: 'Two documented households',
          text: 'Jack signed as informant on Beatrice’s 1927 death record. By 1930 John and Marie were living at 13415 Lauder with Joseph, age three months. Their marriage date requires a separate record.',
          confidence: 'verified'
        },
        {
          title: 'Alabama certificate pending inspection',
          text: 'Index JDTM-3XS points to a possible death on September 3, 1937. Check the image for hospital, spouse, address, informant and disposition. A spouse entry alone cannot establish marriage order.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-ulster', 'dna-scotland', 'dna-wales', 'dna-munster'],
      chartNotes:
        'Birth and Detroit family records are on file. Death details are provisional pending review of Alabama certificate 22354.',
      nextLookups: [
        '[FSC/Affiliate Lookup] View scanned Sept. 3, 1937 Alabama Certificate of Death (FHL Film 1908557, DGS 004198745, Image 2762, Cert #22354, ARK https://www.familysearch.org/ark:/61903/1:1:JDTM-3XS) for cause of death, hospital, informant, and Alice S. Moag details.'
      ],
      documents: [
        doc('beatriceDeath1927'),
        doc('stewartMoagObit1926'),
        doc('maryClancyObit1954'),
        doc('johnMoagBirth1900'),
        doc('stewartMoagCensus1910'),
        doc('moagFlemmingMarriage1923'),
        doc('johnMoagCensus1930'),
        doc('johnMoagKofC1931')
      ],
      sources: [
        { label: 'The Detroit News — Dearborn K. of C. Portrait Photo of Jack Moag (Feb. 8, 1931, p. 48)', url: 'https://www.newspapers.com/image/1379047640/' },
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
      tagline: 'Beatrice Annette Moag, Detroit, 1902–1927',
      summary:
        'Beatrice married Jack A. Moag on July 10, 1923. Her death certificate gives July 29, 1902 in Detroit, parents Albert Flemming and Ida Deimel, and death from pulmonary tuberculosis on April 21, 1927.',
      tidbits: [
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
      documents: [
        doc('moagFlemmingMarriage1923'),
        doc('beatriceDeath1927'),
        doc('beatriceFlemmingObit1927')
      ],
      sources: [
        { label: 'The Detroit News — Beatrice (Flemming) Moag Death Notice (Apr. 22, 1927, p. 52)', url: 'https://www.newspapers.com/image/1378899210/' },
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
        doc('edwinMoagMarriage1935'),
        doc('edwinMoagDraft1940'),
        doc('maryClancyObit1954'),
        doc('edwinMoagCatherineObit1960'),
        doc('edwinMoagObit1994')
      ],
      sources: [
        { label: 'Detroit Free Press — Marriage License: Edwin S. Moag & Catherine Walsh (May 10, 1935, p. 26)', url: 'https://www.newspapers.com/image/97829214/' },
        { label: 'The Detroit News — Catherine Moag Death Notice (Mar. 23, 1960, p. 7-D)', url: 'https://www.newspapers.com/image/1409443182/' },
        { label: 'Detroit Free Press — Edwin S. Moag Death Notice (Mar. 23, 1994, p. 2B)', url: 'https://www.newspapers.com/image/97751152/' },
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
      tagline: 'Chicago bookkeeper and head of household on Ingleside Avenue',
      summary: 'Marie appears as an infant in the 1900 Weber household and with John A. Moag and their son Joseph in 1930. The 1950 Chicago schedule lists her as widowed with sons Joseph, John and James. She worked as a bookkeeper in the wholesale liquor business.',
      tidbits: [
        {
          title: 'From Marshall Field & Co. (1920) to 1940 Burling St. Grit',
          text: 'The 1920 census records office work at Marshall Field & Co. In 1940 Marie is listed as a widowed daughter and bookkeeper in her parents’ household. The industry entry appears to describe food retail.',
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
          title: 'Long Life to Age 94 & Honored in Her Granddaughter’s Name',
          text: 'Outlived Jack by 57 years, dying Sept. 29, 1994 in Evanston, Illinois with burial at All Saints Catholic Cemetery, Des Plaines. Son Prof. Joseph Stewart Moag named his daughter Alicia Marie Moag-Stahlberg in her honor.',
          confidence: 'strong-lead'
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
        doc('marieMoagCensus1950'),
        doc('marieWeberObit1994')
      ],
      sources: [
        { label: 'Chicago Tribune — Marie W. Moag Death Notice (Oct. 2, 1994, Sec. 2, p. 7)', url: 'https://www.newspapers.com/image/167146695/' },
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
      tagline: 'Hamilton-born Detroit pattern maker, mail carrier and postal clerk',
      summary:
        'Stewart married Mary Clancy in Detroit on July 12, 1899. The 1910 census lists him as a mail carrier. His death certificate records his birth in Hamilton on December 11, 1871 and death at Grace Hospital on September 11, 1926.',
      tidbits: [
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
          text: 'Recorded as a pattern maker on son John Andrew’s March 1900 Detroit birth register and later as a longtime U.S. Postal Clerk residing at 12155 Manor, Detroit; buried at Catholic Mount Olivet Cemetery.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland', 'dna-wales'],
      chartNotes:
        'The marriage return, census and death certificate document his changes of occupation. His mother’s birthplace remains disputed.',
      documents: [
        doc('moagFlemmingMarriage1923'),
        doc('maryClancyObit1954'),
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
      status: 'conflict',
      tagline: 'Wife of Stewart and mother of Edwin and John A. Moag',
      summary:
        'Mary married Stewart in Detroit on July 12, 1899. Her death notice identifies her sons and sister. The birth year needs a separate check against Detroit records.',
      tidbits: [
        {
          title: 'Sept. 13, 1954 Detroit Free Press Obituary Confirms Both Sons & Sister',
          text: 'Her Sept. 13, 1954 Detroit Free Press obituary (p. 32) identifies her as widow of Stewart Moag, mother of surviving son Edwin S. Moag and late son John A. Moag, and sister of Mrs. Ann LaMere — with Requiem Mass at Visitation Church and burial at Mount Olivet Cemetery.',
          confidence: 'strong-lead'
        },
        {
          title: 'The age entries differ',
          text: 'The 1880 Mary Clancy is eight. The bride in 1899 is 24 and the 1910 wife is 36. Those ages do not yield a single birth year.',
          confidence: 'conflict'
        },
      ],
      dnaLinks: ['journey-munster', 'dna-munster'],
      chartNotes:
        'Check the Detroit birth or baptismal register between 1871 and 1875 for Mary, daughter of John and Ann. No Irish parish is identified in these documents.',
      documents: [
        doc('johnMoagBirth1900'),
        doc('moagFlemmingMarriage1923'),
        doc('stewartMoagObit1926'),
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
      tagline: 'Chicago master plumber (since 1905) & captain in the old Chicago Zouaves; married Ida Bies in 1894',
      summary:
        'The Chicago marriage license names Joseph B. Weber and Ida Bies. Their household included daughter Marie in 1920 and again in 1940. His December 9, 1942 Chicago Tribune editorial obituary and death notice identify him as a master plumber since 1905, a captain in the old Chicago Zouaves, and father of seven children.',
      tidbits: [
        {
          title: 'Captain in the Old Chicago Zouaves & Master Plumber Since 1905',
          text: 'His Dec. 9, 1942 Chicago Tribune editorial obituary and companion death notice record that the lifelong Chicago resident served as a captain in the old Chicago Zouaves, worked in plumbing throughout his adult life (master plumber since 1905; Plumbing Contractors Association member), and was survived by widow Ida and seven children (Dorothy Donovan, Edith Myers, Marie Moag, Joseph G., Isabel Christensen, Angela Schmidt, and Robert L.).',
          confidence: 'verified'
        },
        {
          title: 'Evidence for the earlier Weber generation',
          text: 'The 1870 census places Joseph with Mathias and Ann Webber. The Bierfeld birth record identifies Anna Maria Simon’s parents. A marriage record is needed to connect the two records independently.',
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
        'The 1870 and 1880 schedules differ about the children’s birthplaces. Joseph is identified in the 1880 census and the 1894 marriage license.',
      documents: [
        doc('matthewWeberCensus1870'),
        doc('matthewWeberCensus1880'),
        doc('weberBiesMarriage1894'),
        doc('josephWeberCensus1920'),
        doc('josephWeberCensus1940'),
        doc('josephWeberObit1942'),
        doc('josephWeberNotice1942')
      ],
      sources: [
        { label: 'Chicago Tribune — Joseph B. Weber Obituary & Death Notice (Dec. 9, 1942, p. 26)', url: 'https://www.newspapers.com/image/370748612/' },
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
      tagline: 'Ida Bies of Chicago, wife of Joseph B. Weber',
      summary:
        'Ida was 23 on the 1894 license. The 1920 census gives Illinois as her birthplace and Germany for both parents.',
      tidbits: [
        {
          title: 'Mary Bies at 2916 Burling Street',
          text: 'The 1920 schedule calls Mary “Mother.” The surname suggests she was Ida’s mother. Obtain Ida’s baptism and death record to verify her parents and Mary’s maiden name.',
          confidence: 'strong-lead'
        },
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      chartNotes:
        'The 1894 marriage is documented. Treat the parent names and Alsace-Lorraine origin as leads.',
      documents: [
        doc('weberBiesMarriage1894'),
        doc('josephWeberCensus1920'),
        doc('josephWeberCensus1940'),
        doc('idaBiesObit1943')
      ],
      sources: [
        { label: 'Chicago Tribune — Ida (Bies) Weber Death Notice (July 6, 1943, p. 24)', url: 'https://www.newspapers.com/image/372158298/' },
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
      birthPlace: 'Ireland (County Armagh according to son Stewart’s death record)',
      deathPlace: 'Detroit, Michigan',
      branch: 'moag',
      generation: 5,
      status: 'verified',
      tagline: 'Irish-born Andrew Moag, later a Detroit salesman',
      summary:
        'His death record lists a March 4, 1851 birth in Ireland, parents Stuart Moag and Margaret Smith, and death in Detroit on March 22, 1916. The 1881 household in Owen Sound includes Stewart, age nine.',
      tidbits: [
        {
          title: 'A possible match in Montague',
          text: 'The 1871 schedule places a 20-year-old Irish-born cabinet maker named Andrew with Stewart and Margaret Moag. It records neither family relationships nor Irish counties.',
          confidence: 'strong-lead'
        },
        {
          title: 'Hamilton Marriage, 1881 Owen Sound Family & Detroit Years',
          text: 'Stewart’s death record names Andrew Moag and Isabelle Jones. Compare the Owen Sound family and the 1871 Montague household before assigning the earlier residence.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      documents: [
        doc('stewartMoagDeath1926'),
        doc('moagClancyMarriage1899'),
        doc('isobelleMoagDeath1930'),
        doc('stewartMoagLanark1871'),
        doc('andrewMoagOwenSound1881'),
        doc('andrewMoagDeath1916'),
        doc('andrewMoagNotice1916'),
        doc('andrewMoagDeathList1916')
      ],
      sources: [
        { label: 'The Detroit News — Death Notice (Mar. 23, 1916, p. 27) & Death List (Mar. 26, 1916, p. 17)', url: 'https://www.newspapers.com/image/1378321874/' },
        { label: '1871 Census of Canada — Montague, Lanark South, ON (Stewart & Andrew Moag)', url: 'https://www.ancestry.com/' },
        { label: '1881 Census of Canada — Owen Sound, Grey North, ON (Andrew & Isabella Moag)', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Certificate of Death — Andrew Moag (Mar. 22, 1916, Detroit)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'isobelle-jones-moag',
      nextLookups: [
        "Compare 1852–53 baptisms in Hamilton and Brantford for a daughter of Benjamin Jones and Phoebe. Check the parents’ residence on the entry."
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
      tagline: 'Daughter of Benjamin Jones and Phoebe Phillips',
      summary:
        'Her 1930 death certificate identifies her parents, her husband Andrew and her birthplace as Hamilton. Four years earlier Mary Moag reported Brantford as Isabelle’s birthplace on Stewart’s certificate. Her August 1930 Detroit Free Press and Detroit News notices document her 13398 Terry Ave. residence, middle name Rachel, age 78, and seven children.',
      tidbits: [
        {
          title: 'Two accounts of Benjamin’s origin',
          text: 'Isobelle’s certificate gives Wales for both parents. The possible 1871 Hamilton household gives England for Benjamin. A Welsh origin entry for Isabella in 1881 would not resolve her father’s birthplace.',
          confidence: 'conflict'
        },
        {
          title: 'Five Children in Owen Sound (1881) & Seven Children Named in 1930 Obituary',
          text: 'Five younger Moags follow Andrew and Isabella in the 1881 Owen Sound schedule, and her Aug. 27, 1930 Detroit Free Press death notice (13398 Terry Ave.) names all seven children: Doctor J. A., Benjamin F., Miss Margaret, Mrs. W. H. Leavens, Mrs. W. D. C. Moebs, the late Stewart, and Mrs. R. S. Hutton.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['dna-wales'],
      documents: [
        doc('stewartMoagDeath1926'),
        doc('benjaminJonesCensus1871'),
        doc('andrewMoagOwenSound1881'),
        doc('isobelleMoagDeath1930'),
        doc('isobelleMoagObit1930'),
        doc('isobelleMoagVitals1930')
      ],
      sources: [
        { label: 'Detroit Free Press Death Notice (Aug. 27, 1930, p. 22) & Detroit News Vitals (Aug. 30, 1930, p. 11)', url: 'https://www.newspapers.com/image/97549739/' },
        { label: '1871 Census of Canada — St. Lawrence Ward, Hamilton, ON (Benjamin & Isabella Jones)', url: 'https://www.ancestry.com/' },
        { label: '1881 Census of Canada — Owen Sound, Grey North, ON (Andrew & Isabella Moag)', url: 'https://www.ancestry.com/' },
        { label: 'Michigan Certificate of Death — Isobelle Rachel Moag (Aug. 25, 1930, Detroit)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'john-clancy',
      nextLookups: [
        "Compare the 1867 Maidstone return with John’s Wayne County death register and the 1870 census. Use his parents’ names to distinguish namesakes."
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
      tagline: 'Irish-born Detroit carpenter & C.M.B.A. Branch 5 member; wed Ann McFarlane (1867)',
      summary:
        'The 1867 register lists John as a Detroit resident born in Ireland, with parents Thomas Clancy and Ann Dolan. His October 18, 1906 Detroit News obituary and paid notice reveal middle initial T., confirm he came from Ireland as a boy, belonged to Branch 5, C.M.B.A., died at daughter Mrs. Patrick O’Leary’s home (198 Custer Ave.), and explicitly name surviving daughter Mrs. S. Moag alongside Thos. J. and Anna Clancy (burial Mt. Elliott). Reported ages differ across censuses.',
      tidbits: [
        {
          title: 'Oct. 18, 1906 Detroit News Obituary & Notice Explicitly Name "Mrs. S. Moag"',
          text: 'The Oct. 18, 1906 Detroit News paid notice ("John T. Clancy, Oct. 16, 1906") directly names his children Thos. J. Clancy, Anna Clancy, Mrs. P. O’Leary (198 Custer Ave.), and Mrs. S. Moag (daughter Mary Clancy Moag), with funeral at Holy Rosary Church and Mt. Elliott burial (note the news brief on p. 5 states "died Wednesday" [Oct. 17] vs. Oct. 16 in the paid notice).',
          confidence: 'verified'
        },
        {
          title: 'Age and parentage in the marriage return',
          text: 'John gives age 25 in 1867. The 1880 Detroit carpenter is 36, and the 1900 entry gives 51. Verify the later household against directories and the death return before relying on a birth year.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-munster', 'dna-munster'],
      documents: [
        doc('moagClancyMarriage1899'),
        doc('clancyMcFarlaneMarriage1867'),
        doc('johnClancyCensus1880'),
        doc('johnClancyCensus1900'),
        doc('johnClancyObit1906'),
        doc('johnClancyNotice1906')
      ],
      sources: [
        { label: 'The Detroit News — "John Clancy Dead" (Oct. 18, 1906, p. 5) & Paid Notice (p. 14)', url: 'https://www.newspapers.com/image/1377987182/' },
        { label: 'Ontario Catholic Marriage Register — Maidstone, Essex Co. (Feb. 5, 1867)', url: 'https://www.ancestry.com/' },
        { label: '1880 & 1900 U.S. Federal Censuses (Detroit, MI)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'ann-mcfarlane-clancy',
      nextLookups: [
        "Locate Ann’s 1894 Detroit death return and the 1851 and 1861 Ontario censuses for the McFarlane household. Compare the recorded birthplace with the marriage entry."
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
      tagline: 'Mother of Mary Ann Clancy; wed John Clancy in Maidstone, Ontario (1867)',
      summary:
        'Ann married John Clancy on February 5, 1867. The register gives her residence as Maidstone and names her parents John McFarlane and Mary McHugh. Her January 21, 1894 Detroit Sunday News-Tribune death notice confirms her death on Friday, January 19, 1894 at 64 Seventeenth Street with funeral at St. Vincent’s Church.',
      tidbits: [
        {
          title: 'Jan. 19, 1894 Death Verified at 64 Seventeenth St. (Detroit News)',
          text: 'The Jan. 21, 1894 Sunday News-Tribune death notice confirms "Ann Clancy, beloved wife of John Clancy, 64 Seventeenth st., Friday, Jan. 19, 1894," with funeral Monday from her residence and St. Vincent’s Church.',
          confidence: 'verified'
        },
        {
          title: 'Surname Variant McFarlane / McPharlin',
          text: 'The 1867 register lists Ireland. The 1880 Detroit census gives Canada and names Ireland for both parents. A baptism record could distinguish these accounts.',
          confidence: 'conflict'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland', 'dna-munster'],
      documents: [
        doc('clancyMcFarlaneMarriage1867'),
        doc('johnClancyCensus1880'),
        doc('annClancyObit1894')
      ],
      sources: [
        { label: 'The Sunday News-Tribune (Detroit) — Ann Clancy Death Notice (Jan. 21, 1894, p. 14)', url: 'https://www.newspapers.com/image/1378023935/' },
        { label: 'Ontario Catholic Marriage Register — Maidstone, Essex Co. (Feb. 5, 1867)', url: 'https://www.ancestry.com/' },
        { label: '1880 U.S. Federal Census (Detroit, MI)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'matthew-weber',
      nextLookups: [
        "Locate the 1892 Cook County death return and Chicago baptisms of the younger Webber children to establish where the family lived before 1870."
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
          title: 'Aug. 9, 1892 Inter Ocean Notice Names Wife Anna & All Eight Children',
          text: 'The Aug. 9, 1892 Chicago Inter Ocean confirms Mathias Weber died Aug. 7, 1892 at 2 p.m., aged 67 years 9 months and 7 days, leaving wife Anna and all eight children (John, Peter, Jacob, Nicholas, Henry, Joseph, Gertrude, and Anna Weber), with funeral from 50 Hill Street.',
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
      documents: [
        doc('matthewWeberCensus1870'),
        doc('matthewWeberObit1892')
      ],
      sources: [
        { label: 'The Inter Ocean (Chicago) — Mathias Weber Death Notice (Aug. 9, 1892, p. 7)', url: 'https://www.newspapers.com/image/34353822/' },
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
      tagline: 'Anna Maria Simon, recorded in Bierfeld in 1826; died Sept. 27, 1903 at 849 Burling St., Chicago',
      summary:
        'Act 130 is the lower entry on page 33. Jacob Simon reported the birth of his daughter Anna Maria in Bierfeld on November 21, 1826, naming his wife Gertrudis Reisdorf. Her September 29 and October 1, 1903 Chicago Tribune notices confirm her death on September 27, 1903 at age 76 at 849 Burling Street as widow of Mathias S. Weber, with Mass at St. Joseph’s Church and burial at St. Boniface Cemetery.',
      tidbits: [
        {
          title: 'Reading the civil register',
          text: 'Nagelschmied means nail smith. The father appears as Jacob in the entry and Jakob in his signature. The entry above, number 129, concerns another family.',
          confidence: 'verified'
        },
        {
          title: '1900 Census & Sept. 27, 1903 Chicago Tribune Death Notice (St. Boniface)',
          text: 'Both the 1900 Chicago census (Nov. 1826, Germany) and the Sept. 29 / Oct. 1, 1903 Chicago Tribune notices lock her death date (Sept. 27, 1903, age 76, 849 Burling St.), late husband Mathias S. Weber, Mass at St. Joseph’s Church, and burial at St. Boniface Cemetery.',
          confidence: 'verified'
        }
      ],
      dnaLinks: ['journey-saarland', 'dna-nw-germany', 'dna-belgium', 'dna-france'],
      documents: [
        doc('annaSimonPortrait'),
        doc('annaSimonBirth1826'),
        doc('matthewWeberCensus1870'),
        doc('josephWeberCensus1900'),
        doc('annaSimonObit1903'),
        doc('annaSimonRecord1903')
      ],
      sources: [
        { label: 'Chicago Tribune — Anna Weber Death Notice (Sept. 29, 1903, p. 9) & Official Death Record (Oct. 1, 1903, p. 9)', url: 'https://www.newspapers.com/image/350248997/' },
        { label: 'Standesamt Otzenhausen Civil Birth Register, Act #130 (Nov. 21, 1826, Bierfeld)', url: 'https://www.ancestry.com/' },
        { label: '1870, 1880 & 1900 U.S. Federal Censuses (Chicago, IL)', url: 'https://www.ancestry.com/' },
        { label: 'St. Boniface Catholic Cemetery Burial Record (Chicago, Sept. 27, 1903)', url: 'https://www.ancestry.com/' }
      ]
    },
    {
      id: 'peter-bies',
      nextLookups: [
        "Obtain Ida Weber’s death certificate and her baptism under Bies to verify Peter Bies’s German village and death date prior to March 1929."
      ],
      name: 'Peter Bies',
      dates: 'fl. 1870 – bef. Mar. 1929',
      birthYear: 1840,
      birthPlace: 'Germany',
      branch: 'weber',
      generation: 5,
      status: 'verified',
      tagline: 'Father of Ida (Bies) Weber & husband of Mary (Sturzel) Bies (verified in 1929 Tribune notice)',
      summary:
        'Verified as husband of Mary (née Sturzel) Bies and father of Ida (Bies) Weber, George M., Amelia Olson, and Dorothea Juhnke by his widow’s March 28, 1929 Chicago Tribune death notice ("beloved wife of the late Peter"). Died before 1920 (Mary was already widowed in the 1920 Chicago census).',
      tidbits: [
        {
          title: 'Confirmed Husband of Mary Sturzel & Father of Ida Weber (Mar. 28, 1929 Tribune)',
          text: 'Wife Mary (née Sturzel) Bies’s March 28, 1929 Chicago Tribune obituary identifies her as "beloved wife of the late Peter" and mother of George M., Ida Weber, Amelia Olson, and Dorothea Juhnke—linking Peter Bies directly to daughter Ida Weber at 2916 Burling St.',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('marySturzelBiesObit1929')
      ],
      sources: [
        { label: 'Chicago Tribune — Mary (Sturzel) Bies Death Notice Naming Late Husband Peter (Mar. 28, 1929, p. 36)', url: 'https://www.newspapers.com/image/355050852/' },
        { label: 'Illinois Death Record of Daughter Ida Louise (Bies) Weber (July 4, 1943)', url: 'https://www.ancestry.com/' },
        { label: 'Internet Archive — Chicago City Directories (Peter Bies, 5 Ogden Pl.)', url: 'https://archive.org/' }
      ]
    },
    {
      id: 'mary-sturzel-bies',
      nextLookups: [
        "Locate Mary Bies’s March 26, 1929 Cook County death certificate to check her German village of birth and parents’ names."
      ],
      name: 'Mary (Sturzel) Bies',
      maidenName: 'Sturzel',
      dates: 'c. 1846–47 – Mar. 26, 1929',
      birthYear: 1846,
      deathYear: 1929,
      birthPlace: 'Germany (1920 census)',
      deathPlace: 'Chicago, Illinois',
      branch: 'weber',
      generation: 5,
      status: 'verified',
      tagline: 'Mother of Ida (Bies) Weber & widow of Peter Bies; died Mar. 26, 1929 at 2916 Burling St.',
      summary:
        'Born in Germany c. 1846–47 (age 73 in the 1920 Chicago census, age 82 at death); widow of Peter Bies. Resided with daughter Ida and son-in-law Joseph B. Weber at 2916 Burling Street, Chicago, where she died March 26, 1929. Her March 28, 1929 Chicago Tribune notice confirms her maiden surname Sturzel, late husband Peter, all four children (George M., Ida Weber, Amelia Olson, Dorothea Juhnke), funeral at St. Sebastian Church, and burial at St. Boniface Cemetery.',
      tidbits: [
        {
          title: 'Maiden Name "Sturzel", Husband Peter & Exact Death Date Verified (Mar. 28, 1929 Tribune)',
          text: 'The March 28, 1929 Chicago Tribune death notice ("Mary Bies, nee Sturzel, age 82 years, beloved wife of the late Peter, March 26, at her residence, 2916 Burling-st.") resolves her exact death date, confirms her maiden surname Sturzel, and names all four children: George M., Ida Weber, Amelia Olson, and Dorothea Juhnke (interment St. Boniface Cemetery).',
          confidence: 'verified'
        }
      ],
      documents: [
        doc('josephWeberCensus1920'),
        doc('marySturzelBiesObit1929')
      ],
      sources: [
        { label: 'Chicago Tribune — Mary (Sturzel) Bies Death Notice (Mar. 28, 1929, p. 36)', url: 'https://www.newspapers.com/image/355050852/' },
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
      dates: 'fl. c. 1851',
      birthPlace: 'Ireland',
      branch: 'moag',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Father named in Andrew Moag’s death record',
      summary:
        'Andrew’s 1916 record gives the names Stuart Moag and Margaret Smith. The 1871 Montague household fits these names and Andrew’s age. The link to a Stewart Moag in Newry remains unconfirmed.',
      tidbits: [
        {
          title: '1871 Montague, Lanark South Household Match',
          text: 'Page 7 of the 1871 Canada Census for Montague Township, Lanark South, Ontario (adjoining Smiths Falls) enumerates Irish-born school teacher Stewart Moag (age 46) and Margaret Moag (age 50) in the same household as five younger Moags including 20-year-old Irish-born cabinet maker Andrew Moag — closely matching the parents "Stuart Moag" and "Margaret Smith" named on Andrew’s 1916 Detroit death certificate, though the 1871 schedule contains no explicit relationship column.',
          confidence: 'verified'
        },
        {
          title: 'Newry Border & Smiths Falls Research Lead',
          text: 'A separate May 10, 1852 Grand Lodge of Freemasons of Ireland register records a Stewart Moag in Lodge No. 77 at Newry (straddling the County Down / County Armagh border), and Ontario almanacs and Masonic proceedings document Smiths Falls schoolmaster Stewart Moag as lodge secretary. Because the Newry entry gives no age, occupation, family, or destination, linking the Newry Mason directly to Andrew’s father requires a lodge transfer, Irish baptism, or Ontario marriage/migration record.',
          confidence: 'strong-lead'
        }
      ],
      dnaLinks: ['dna-ulster', 'dna-scotland'],
      chartNotes:
        'Compare Andrew’s marriage return and Irish baptism with the Montague family. The Newry lodge page supplies no parentage.',
      documents: [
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
      tagline: 'Mother of Andrew Moag named on his death record',
      summary:
        'Andrew’s death certificate gives his mother as Margaret Smith of Ireland. A Margaret Moag aged 50 appears in the 1871 Montague household beside Stewart.',
      tidbits: [
        {
          title: '1871 Montague, Lanark South Household',
          text: 'The census places five younger Moags in this household, including Andrew, a cabinet maker aged 20. Margaret’s maiden name is absent.',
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
      nextLookups: [
        "Check the 1861 Ontario household and the original baptism of Isobelle Jones. Compare the parents’ names and birthplaces with the 1871 census and the 1930 informant’s account."
      ],
      name: 'Benjamin Jones',
      dates: 'c. 1816 – post-1871',
      birthYear: 1816,
      birthPlace: 'England or Wales',
      deathPlace: 'Hamilton, Ontario (probable)',
      branch: 'moag',
      generation: 6,
      status: 'conflict',
      tagline: 'Two records give different countries of birth',
      summary:
        'His daughter’s 1930 death certificate reports Wales. An 1871 Hamilton census entry for Benjamin Jones, carpenter, with Isabella, 18, and Louisa, 17, gives England and English.',
      tidbits: [
        {
          title: 'Household 76 in Hamilton',
          text: 'The 1871 schedule does not specify relationships. A Welsh-born neighbour in household 78 is no evidence of kinship.',
          confidence: 'conflict'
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
      nextLookups: [
        "Check the 1861 Ontario household and the original baptism of Isobelle Jones. Compare the parents’ names and birthplaces with the 1871 census and the 1930 informant’s account."
      ],
      name: 'Phoebe (Phillips) Jones',
      maidenName: 'Phillips',
      dates: 'd. bef. 1871',
      birthYear: 1820,
      birthPlace: 'Wales',
      branch: 'moag',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Mother named in Isobelle Moag’s death record',
      summary:
        'The 1930 record gives Phoebe Phillips and Wales. The inferred death before 1871 depends on the identification of a widowed Benjamin Jones in Hamilton.',
      tidbits: [
        {
          title: 'Search for the parents’ marriage',
          text: 'A marriage or baptism naming Phoebe would help identify the household and narrow the Welsh search.',
          confidence: 'strong-lead'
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
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Father of John Clancy — named on the 1867 Maidstone, Ontario Catholic marriage register',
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
      branch: 'moag',
      generation: 6,
      status: 'verified',
      tagline: 'Mother of John Clancy — named on the 1867 Maidstone, Ontario marriage register',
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
      nextLookups: [
        "Search for a Newry lodge withdrawal or Ontario admission record identifying the former lodge, occupation and age."
      ],
      name: 'Stewart Moag (Newry lodge entry)',
      dates: 'fl. 1852',
      branch: 'moag',
      generation: 6,
      status: 'strong-lead',
      tagline: 'Newry lodge member, possible match to the Smiths Falls / Ontario schoolmaster',
      summary:
        'The Grand Lodge of Freemasons of Ireland register lists Stewart Moag in Lodge No. 77 at Newry, County Down on May 10, 1852. Secondary and published Ontario sources (irishfamilyroots.com, BAnQ Canadian Almanacs, and Grand Lodge of Canada proceedings) separately track a Smiths Falls / Montague, Lanark South schoolmaster, municipal official, and Freemason lodge secretary (Lodge No. 14 / No. 23) matching the 46-year-old school teacher in the 1871 Montague census. Because the Newry register gives no age, family, or destination, identity between the Newry Mason and the Ontario teacher remains provisional.',
      tidbits: [
        {
          title: 'May 10, 1852 Newry Freemasons Register (Lodge No. 77)',
          text: 'The surviving Grand Lodge of Freemasons of Ireland ledger records Stewart Moag in Lodge No. 77 at Newry, County Down on May 10, 1852 — on the Down/Armagh border near the historic Annahilt/Boardmills Moag cluster, though the entry records no age, occupation, parentage, or emigration note.',
          confidence: 'verified'
        },
        {
          title: 'Smiths Falls Schoolmaster & Masonic Lodge Secretary Lead',
          text: 'Published Ontario sources (irishfamilyroots.com, 1860s–1880s Canadian Almanacs via BAnQ, Ontario education reports, and Grand Lodge of Canada proceedings) document Smiths Falls schoolmaster Stewart Moag as longtime secretary of Freemason Lodge No. 14 / No. 23 in Lanark County, aligning geographically with the 1871 Montague school teacher household — a strong parallel that still requires a lodge demit/transfer or family migration record to prove one-man identity.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'Provisional lead bridging County Down and Smiths Falls / Montague, Lanark South, Ontario (schoolmaster & Masonic Lodge No. 14 / No. 23 secretary in BAnQ Canadian Almanacs, Grand Lodge of Canada proceedings, and irishfamilyroots.com). Keep the May 10, 1852 Newry Lodge #77 entry separate from stuart-moag-ireland until a lodge transfer, family record, or migration record identifies the same man in Ontario.',
      documents: [
        doc('stewartMoagNewry1852')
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
      nextLookups: [
        "Compare original Boardmills baptism and marriage entries with Downshire estate leases for named relatives, townlands and dates."
      ],
      name: 'John Moag of Ballycrune',
      dates: 'b. pre-1782 – d. after 1829',
      birthYear: 1780,
      birthPlace: 'County Down, Ireland',
      deathPlace: 'Annahilt, County Down, Ireland',
      branch: 'moag',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Possible Ballycrune tenant in a reported 1824 lease',
      summary:
        'The County Down index points to a Ballycrune tenant. Compare the reported March 31, 1814 Annahilt marriage to Margaret McClean with the lease and the 1829 tithe entries before assigning children or parents.',
      tidbits: [
        {
          title: 'Reported 1824 Downshire Lease & 1829 Tithe Applotment',
          text: 'Ros Davies’ County Down index cites a John Moag leasing land in Ballycrune, Annahilt parish in 1824 from Mary, Marchioness of Downshire, and the 1829 Tithe Applotment Books list a John Moag in Ballycrune alongside John and Stewart Moag in neighboring Ballymurphy; original PRONI lease and tithe pages should be inspected to separate same-name tenants.',
          confidence: 'strong-lead'
        },
        {
          title: 'Annahilt Emigration Research Lead (Irish Family Roots)',
          text: 'Genealogist Donna Moughty’s County Down research (irishfamilyroots.com / moughty.com) traces an Annahilt branch through William Stewart Moag (buried at Loughaghery Presbyterian graveyard, 1879), most of whose surviving children emigrated to the United States (Upstate New York and Pittsburgh), placing the Ontario Smiths Falls Moag lead within the same small Annahilt/Boardmills surname network.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'John of Ballycrune is a candidate relative only. Verify the original lease, register and tithe entries before drawing a generational link.',
      sources: [
        { label: 'Ros Davies’ Co. Down Surname Index — Moag (Annahilt / Ballycrune)', url: 'https://freepages.rootsweb.com/~rosdavies/' },
        { label: 'Irish Family Roots / Moughty.com — Separating the John Moags', url: 'https://www.irishfamilyroots.com/' }
      ]
    },
    {
      id: 'stewart-moag-1783',
      nextLookups: [
        "Compare original Boardmills baptism and marriage entries with Downshire estate leases for named relatives, townlands and dates."
      ],
      name: 'Stewart Moag (1783)',
      dates: 'b. July 4, 1783',
      birthYear: 1783,
      birthPlace: 'Boardmills / Annahilt, County Down, Ireland',
      branch: 'moag',
      generation: 7,
      status: 'strong-lead',
      tagline: 'Reported Boardmills baptism of July 4, 1783',
      summary:
        'A secondary index associates Stewart with John Moag and Mary Petticrew. To identify any descendants, first verify the baptism and distinguish the adult men of the same name in the estate papers.',
      tidbits: [
        {
          title: 'Ballymurphy tenancy',
          text: 'Compare the names in the 1829 tithe applotment and the proposed 1830 lease renewal. A shared residence alone does not establish kinship.',
          confidence: 'strong-lead'
        }
      ],
      sources: [
        { label: 'Ros Davies’ Co. Down Genealogy — 1st Boardmills Presbyterian Baptisms', url: 'https://freepages.rootsweb.com/~rosdavies/' },
        { label: 'Irish Family Roots — PRONI D671 Downshire Lease for Lives', url: 'https://www.irishfamilyroots.com/' }
      ]
    },
    {
      id: 'john-moag-1747',
      nextLookups: [
        "Compare original Boardmills baptism and marriage entries with Downshire estate leases for named relatives, townlands and dates."
      ],
      name: 'John Moag (Moak) of Ballymurphy',
      nicknames: ['John Moak of Ballymurphy'],
      dates: 'c. 1747 – Nov. 3, 1827',
      birthYear: 1747,
      deathYear: 1827,
      birthPlace: 'County Down, Ireland',
      deathPlace: 'Ballymurphy, Annahilt, County Down, Ireland',
      branch: 'moag',
      generation: 8,
      status: 'strong-lead',
      tagline: 'Ballymurphy tenant in a reported 1805 lease',
      summary:
        'The reported May 15, 1805 lease gives an age of 58, suggesting a birth around 1747. Compare the original lease with the Boardmills inscription attributed to John Moak before using the proposed date of death.',
      tidbits: [
        {
          title: 'Reported PRONI D671 May 15, 1805 Downshire "Lease for Lives"',
          text: 'Secondary abstracts of the Marquis of Downshire Kilwarlin Estate papers (PRONI ref. D671) report a May 15, 1805 lease for lives in Ballymurphy (Annahilt parish) giving lessee John Moag’s age as 58 (implying birth c. 1747) and naming three lives including a 2-year-old son Samuel; original PRONI lease images remain to be added to this collection.',
          confidence: 'strong-lead'
        },
        {
          title: 'Proximity to the 1798 Battle of Ballynahinch',
          text: 'Ballymurphy, Ballycrune, and Boardmills lie just a few miles from Ballynahinch in the Presbyterian farming heartland of County Down’s June 12–13, 1798 rising. No surviving PRONI rebel roster names a Moag as a United Irishmen combatant, though any Ballymurphy tenant of that generation lived immediately beside the conflict.',
          confidence: 'strong-lead'
        },
        {
          title: 'Reported 1st Boardmills Gravestone ("John Moak of Ballymurphy")',
          text: 'Genealogist Donna Moughty’s research notes a weathered, broken gravestone at 1st Boardmills Presbyterian burying ground inscribed "John Moak of Ballymurphy" (reported death Nov. 3, 1827) as well as a Moag family Bible preserved by a Belfast descendant; original photographic copies have not yet been inspected here.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'Neither the lease nor an image of the gravestone is in the collection. Keep the men of Carr, Ballymurphy and Ballycrune separate.',
      sources: [
        { label: 'Irish Family Roots — PRONI D671 Downshire Estate Lease & Boardmills Gravestone', url: 'https://www.irishfamilyroots.com/' },
        { label: 'Moughty.com — John Moag (c. 1747–1827) County Down Pedigree', url: 'https://www.moughty.com/' }
      ]
    },
    {
      id: 'mary-petticrew',
      nextLookups: [
        "Compare original Boardmills baptism and marriage entries with Downshire estate leases for named relatives, townlands and dates."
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
      tagline: 'Proposed mother in the Boardmills entries',
      summary:
        'Check whether both the July 1783 baptism of Stewart and the April 1786 baptism of Margaret name this Mary. The Ballycrune relationship is a separate question.',
      tidbits: [
        {
          title: 'Earliest Surviving 1st Boardmills Baptismal Entries',
          text: 'Surviving 1st Boardmills Presbyterian baptismal registers (Killaney parish, County Down) begin in 1782; secondary transcripts list John Moag and Mary Petticrew as parents of Stewart (July 1783) and Margaret (April 1786), pending direct inspection of the original church register.',
          confidence: 'strong-lead'
        },
        {
          title: 'Scottish Surname Origin (Petticrew / Pettigrew) & Drumbo Context',
          text: 'The surname Petticrew (Pettigrew) is documented in Scotland by 1496 (from Old French petit cru) before spreading from Lanarkshire and Ayrshire into Ulster. Ros Davies’ County Down index also records contemporaneous Pettigrew/Petticrew entries in neighboring Drumbo parish (a 1775 Ballymacbrennan lease) and 1st Boardmills (1799/1803 baptisms), providing regional context without proving direct kinship.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes: 'The family grouping is based on a secondary index. The original parish entries are needed.',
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
      tagline: 'Possible namesake in the Carr estate papers',
      summary:
        'A research account points to a John Moak in the Castlereagh estate book for Carr in 1759. A person named as a life in a lease need not be the tenant. Check the original for his role.',
      tidbits: [
        {
          title: 'Reported PRONI D671/A4/A8 — 1759 Castlereagh Estate Lease & Marginalia',
          text: 'Published research by Donna Moughty (irishfamilyroots.com, Apr. 2024) reports an entry in PRONI’s Marquis of Downshire Castlereagh Estate Lease Book (D671/A4/A8, 1730–1800) for Carr, Parish of Drumbo, naming three lives — Hill Wilson, Jno Moak, and London printer Jno Shanks — with marginalia noting "Jno Moak died in 1790" and "The Lease is so defaced that it cannot be read," alongside a 1786 Drumbo/Carr freeholder entry. Because a named "life" need not be the lessee, original PRONI pages should be checked for his exact role.',
          confidence: 'strong-lead'
        },
        {
          title: 'Generational Hypothesis Above John Moag of Ballymurphy',
          text: 'Carr in Drumbo parish lies roughly three miles from Ballymurphy in Annahilt parish, and the Ballymurphy tenant (reportedly age 58 in May 1805, b. c. 1747) would have been a child in 1759 and outlived the 1790 Carr death annotation by 37 years. Shared estate geography and the "John Moak" spelling make a father–son link plausible, though unproven across the pre-1782 parish-register gap.',
          confidence: 'strong-lead'
        }
      ],
      chartNotes:
        'The name and proximity to Ballymurphy do not prove a father–son relationship. Verify the reported 1790 death annotation on PRONI D671/A4/A8.',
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
    { from: 'andrew-moag', to: 'isobelle-jones-moag', type: 'spouse', label: 'm. 1871 Hamilton, ON [date unverified]' },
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

    { from: 'jacob-simon-bierfeld', to: 'gertrudis-reisdorf', type: 'spouse' },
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
      label: 'Candidate father (PRONI 1759)',
      note: 'Consult the original Carr lease and any associated deeds for a named child or heir.'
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
      title: 'Reported Carr lease in the Downshire estate papers',
      text: 'Check PRONI D671/A4/A8 for the lease terms and marginal death entry before identifying the lessee with any later Moag household.',
      branch: 'moag',
      personIds: ['john-moak-carr', 'john-moag-1747']
    },
    {
      id: 'tl-moag-boardmills-1783',
      year: '1783',
      date: 'July 4, 1783',
      sortYear: 1783,
      title: 'Reported Boardmills baptism',
      text: 'Seek the original July 4 entry naming Stewart and verify both parents. A repeated given name cannot connect him to the later Ontario family.',
      branch: 'moag',
      personIds: ['john-moag-1747', 'mary-petticrew', 'stewart-moag-1783']
    },
    {
      id: 'tl-moag-downshire-1805',
      year: '1805',
      date: 'May 15, 1805',
      sortYear: 1805,
      title: 'Ballymurphy lease lead',
      text: 'Check the original Downshire lease for John’s age and whether Samuel is explicitly identified as his son.',
      branch: 'moag',
      personIds: ['john-moag-1747', 'stewart-moag-1783']
    },
    {
      id: 'tl-moag-ballycrune-1824',
      year: '1824',
      date: '1824',
      sortYear: 1824,
      title: 'Ballycrune tenancy lead',
      text: 'Compare the reported 1824 lease with the 1829 tithe entries to distinguish Ballycrune from Ballymurphy.',
      branch: 'moag',
      personIds: ['john-moag-ballycrune', 'stewart-moag-1783']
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
      date: '1871 & Dec. 11, 1871',
      sortYear: 1871,
      title: 'Moag and Jones households in Ontario',
      text: 'Stewart and Andrew Moag appear in Montague. A Benjamin Jones and Isabella appear in Hamilton. The younger Stewart’s death certificate later reports a December 11 birth in Hamilton.',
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
