(function (global) {
  'use strict';

  const D = global.FAMILY_DATA;
  if (!D) {
    throw new Error('FAMILY_DATA must be initialized by data/schema.js before data/dna-presets.js');
  }

  // =========================================================================
  // 1. SAMUEL LANG'S ANCESTRYDNA DATA (Exact percentages summing to 100%)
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
  // 2. VIEW PRESETS (Edition-scoped via requiredIds using exact canonical IDs)
  // =========================================================================
  D.presets = [
    {
      id: 'core',
      label: 'Core Tree (Samuel Lang)',
      description: 'Clean 4-generation starting view (Samuel, Caroline, siblings, parents, 4 grandparents & 8 great-grandparents) — click +N on any card to expand deeper.',
      requiredIds: ['samuel-lang'],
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
      requiredIds: ['michael-allen-lang'],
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
      requiredIds: ['beth-moag'],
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
      id: 'nacios-core',
      label: 'Nacios Core (Meaghy & James Nacios)',
      description: 'Clean 4-generation starting tree for James & Meaghy Nacios (Ceres, Odin & Nova, parents Edward & Gail, grandparents & great-grandparents) — click +N to expand deeper.',
      requiredIds: ['james-nacios'],
      focusId: 'james-nacios',
      visibleIds: [
        'ceres-nacios', 'odin-nacios', 'nova-nacios',
        'meaghy-lang', 'james-nacios',
        'edward-nacios', 'gail-wormelle',
        'frederick-wormelle-jr', 'beatrice-phillips', 'william-nacios-jr', 'julia-sakosky', 'mary-visotski',
        'frederick-wormelle-sr', 'edith-dalton', 'frederick-phillips', 'ethel-pratt',
        'william-nacios-sr', 'mary-domislawska', 'michael-sakosky', 'theresa-pendel'
      ]
    },
    {
      id: 'nacios',
      label: 'Nacios & Wormelle Deep (to 1757 Cape Breton Loyalists)',
      description: 'Nacios, Wormelle, Dalton, Lawley, Pratt and Pendel families with proposed earlier connections in Europe and Cape Breton.',
      requiredIds: ['james-nacios'],
      focusId: 'james-nacios',
      visibleIds: [
        'ceres-nacios', 'odin-nacios', 'nova-nacios',
        'meaghy-lang', 'james-nacios',
        'edward-nacios', 'gail-wormelle',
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
      requiredIds: ['caroline-bryant'],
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
      requiredIds: ['caroline-bryant'],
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
