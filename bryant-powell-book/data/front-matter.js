/**
 * From Hartford to White Hall — Front Matter
 * Title Page, Dedication, Reader Note & Part Introductions.
 * Zero-dependency, file://-safe IIFE conforming to DATA_CONTRACT.md.
 */
(function (global) {
  'use strict';

  var B = global.BOOK_DATA = global.BOOK_DATA || {
    frontMatter: null,
    chapters: {},
    backMatter: null
  };

  B.frontMatter = {
    title: 'From Hartford to White Hall',
    subtitle: 'The Powell, Rustin, Morris, Bryant & Herring Story',
    editionLine: 'A Family History · 1586–2026',
    preparedFor: 'Prepared for Margaret (Powell) Bryant',
    frontispiece: null,

    dedication: {
      heading: 'Dedication',
      forLine: 'For Margaret',
      paragraphs: [
        'For Margaret (Powell) Bryant — who grew up in Towson and Ruxton surrounded by the portraits, stories, and hospitality of both sides of this family, carried her ancestors’ names into a marriage at the Church of the Good Shepherd in 1985, and built a gathering place among the fir hills of White Hall.',
        'These seven chapters gather four centuries of verified records — colonial wills, Salem trade cards, Omaha newspapers, cathedral sermons, wartime letters, and *Baltimore Sun* portraits — so the people who came before can be met on their own terms, in their own words, and passed intact to Carter, Rustin, Freddy, and the generation growing up behind them.'
      ],
      inMemoriamHeading: 'In Loving Memory',
      inMemoriam: [
        {
          name: 'Margaret Glenn “Margie” (Morris) Powell',
          dates: 'October 3, 1931 – October 16, 2026',
          line: 'Mother, Richmond bride, gardener, and fifty-year steward of the Maryland House and Garden Pilgrimage'
        },
        {
          name: 'Priscilla Spalding “Missy” (Powell) Adams',
          dates: 'September 28, 1956 – April 17, 2026',
          line: 'Sister, Sweet Briar alumna, Gibson Island sailor, educator, and co-founder of Themis Bar Review'
        }
      ]
    },

    readerNote: {
      heading: 'A Note on This Book',
      paragraphs: [
        'Every person, date, place, and quotation in this book comes directly from the historical records compiled in the Bryant & Powell Family Atlas — town books, probate packets, federal censuses, military service files, university yearbooks, published sermons, and contemporary newspapers. Nothing has been invented to fill a silence: no imagined conversations, no reconstructed weather, no tidy answers where the paper trail pauses.',
        'Family history is richest when it is both vivid and candid. Where records confirm a story outright, the narrative tells it plainly. Where a cherished tradition rests on indirect evidence or conflicting dates, an Archivist’s Note sets the documents side by side so you can see exactly what is proved and what still invites another look.'
      ],
      guideItems: [
        {
          title: 'Archival Plates & Typed Transcripts',
          text: 'Tap or click any photograph, newspaper clipping, trade card, or record to open a zoomable lightbox. Inside the lightbox, switch to the Typed Transcript tab to read verified transcriptions alongside full archival citations.'
        },
        {
          title: 'Archivist’s Notes & “In Their Own Words”',
          text: 'Collapsible Archivist’s Notes explain record conflicts, provisional parent links, and open research questions without interrupting the narrative. Shaded “In Their Own Words” callouts preserve primary wills, letters, sermons, poems, and published remarks.'
        },
        {
          title: 'Reading Comfort & Saving to PDF',
          text: 'Use the top toolbar to adjust text size (A− / A+), switch among Cream Paper, Soft Sepia, and Evening modes for comfortable iPad or laptop reading, or choose Print / Save as PDF to produce a clean, book-formatted edition.'
        },
        {
          title: 'Lineage Ribbons, Back Matter & Full Tree',
          text: 'Each chapter opens with a visual lineage ribbon showing how its cast connects down to Margaret or Ric. At the back of the book you will find a 1586–2026 Master Chronology, a searchable Cast of all 127 relatives, and a Family Keepsake section where the family can add photos and memories from 1954 to 2026.'
        }
      ],
      treeLink: {
        label: 'Explore the Full Interactive Family Tree',
        url: 'https://samolang.github.io/public/bryant-family-tree/',
        description: 'Open the companion Bryant & Powell Family Atlas to explore interactive pedigree charts, full document folders, and complete source links for all 127 relatives.'
      }
    },

    parts: [
      {
        number: 1,
        roman: 'Part I',
        title: 'Margaret’s Heritage',
        subtitle: 'New England, the Frontier, the South & Baltimore',
        eraSpan: '1586–2026',
        chapters: [1, 2, 3, 4],
        intro: 'Four centuries of ministers, magistrates, apothecaries, frontier entrepreneurs, and civic stewards trace Margaret’s maternal and paternal lines from Hartford, Plymouth, and Salem through Alabama, Omaha, Nashville, and Richmond to Baltimore’s Ruxton hills.'
      },
      {
        number: 2,
        roman: 'Part II',
        title: 'Ric’s Heritage',
        subtitle: 'The Carolinas, War & Towson',
        eraSpan: '1701–2019',
        chapters: [5, 6],
        intro: 'From Catfish Creek in South Carolina and the Black River farms of Sampson County, North Carolina, Ric’s Bryant, McMillan, Herring, Underwood, and Warren forebears weathered two wars, built a flight-test career in Omaha, and planted deep roots in Towson.'
      },
      {
        number: 3,
        roman: 'Part III',
        title: 'Where the Lines Meet',
        subtitle: 'Towson, Ruxton & Three Blessings',
        eraSpan: '1960–2026',
        chapters: [7],
        intro: 'In Baltimore County, the Powell–Morris household and the Bryant–Herring household converged at the Church of the Good Shepherd in 1985 — carrying both multi-century trees north to White Hall’s 3 Blessings Christmas Tree Farm and into the lives of Carter, Rustin, and Freddy.'
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
