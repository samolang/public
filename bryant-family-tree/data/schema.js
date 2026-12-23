/**
 * Family Atlas — Shared Schema & Data Registry
 * Loaded first before all branch data modules (zero-dependency, file:// safe).
 */
(function (global) {
  'use strict';

  const BRANCH_META = {
    core:     { id: 'core',     label: 'Core',     order: 50, colorDark: '#e2b857', colorLight: '#a67c1e' },
    muhly:    { id: 'muhly',    label: 'Muhly',    order: 15, colorDark: '#38b2ac', colorLight: '#1c7c77' },
    lang:     { id: 'lang',     label: 'Lang',     order: 22, colorDark: '#5b9bd5', colorLight: '#28649e' },
    donovan:  { id: 'donovan',  label: 'Donovan',  order: 32, colorDark: '#e0824d', colorLight: '#b35320' },
    fischer:  { id: 'fischer',  label: 'Fischer',  order: 42, colorDark: '#b784e0', colorLight: '#7b43a8' },
    moag:     { id: 'moag',     label: 'Moag',     order: 62, colorDark: '#4db883', colorLight: '#207d4f' },
    weber:    { id: 'weber',    label: 'Weber',    order: 72, colorDark: '#8ab356', colorLight: '#4e7322' },
    swanson:  { id: 'swanson',  label: 'Swanson',  order: 82, colorDark: '#52b1d4', colorLight: '#1e7194' },
    plattner: { id: 'plattner', label: 'Plattner', order: 92, colorDark: '#d6748e', colorLight: '#9e3b56' },
    wormelle: { id: 'wormelle', label: 'Wormelle', order: 112, colorDark: '#de81a8', colorLight: '#a63e6c' },
    nacios:   { id: 'nacios',   label: 'Nacios',   order: 122, colorDark: '#5bc290', colorLight: '#247f55' },
    bryant:   { id: 'bryant',   label: 'Bryant',   order: 132, colorDark: '#d9a441', colorLight: '#9c6e12' },
    herring:  { id: 'herring',  label: 'Herring',  order: 142, colorDark: '#4da3c4', colorLight: '#1c6b8a' },
    powell:   { id: 'powell',   label: 'Powell',   order: 152, colorDark: '#9d7fe0', colorLight: '#6142a8' },
    rustin:   { id: 'rustin',   label: 'Rustin & Hooker', order: 162, colorDark: '#e07b67', colorLight: '#a84232' },
    morris:   { id: 'morris',   label: 'Morris',   order: 172, colorDark: '#6db88b', colorLight: '#2a7849' }
  };

  const STATUS_META = {
    'verified':    { id: 'verified',    label: 'Verified',    short: 'Verified' },
    'strong-lead': { id: 'strong-lead', label: 'Strong Lead', short: 'Strong Lead' },
    'conflict':    { id: 'conflict',    label: 'Conflict',    short: 'Conflict' },
    'open-gap':    { id: 'open-gap',    label: 'Open Gap',    short: 'Open Gap' }
  };

  const GENERATION_LABELS = {
    '12': 'Gen 12 · 10× Great-Grandparents (Founders)',
    '11': 'Gen 11 · 9× Great-Grandparents',
    '10': 'Gen 10 · 8× Great-Grandparents',
    '9':  'Gen 9 · 7× Great-Grandparents',
    '8':  'Gen 8 · 6× Great-Grandparents',
    '7':  'Gen 7 · 5× Great-Grandparents',
    '6':  'Gen 6 · 4× Great-Grandparents',
    '5':  'Gen 5 · 3× Great-Grandparents',
    '4':  'Gen 4 · 2× Great-Grandparents',
    '3':  'Gen 3 · Great-Grandparents',
    '2':  'Gen 2 · Grandparents',
    '1':  'Gen 1 · Parents & Aunts/Uncles',
    '0':  'Gen 0 · Subject & Siblings',
    '-1': 'Gen −1 · Next Generation'
  };

  const FAMILY_DATA = {
    people: {},
    edges: [],
    timeline: [],
    dna: null,
    presets: [],
    meta: {
      branches: BRANCH_META,
      statuses: STATUS_META,
      generations: GENERATION_LABELS
    },
    addPeople(list) {
      if (!Array.isArray(list)) return;
      for (const p of list) {
        if (p && typeof p.id === 'string' && p.id.trim()) {
          this.people[p.id] = p;
        }
      }
    },
    addEdges(list) {
      if (!Array.isArray(list)) return;
      for (const e of list) {
        if (e && e.from && e.to && e.type) {
          this.edges.push(e);
        }
      }
    },
    addTimeline(list) {
      if (!Array.isArray(list)) return;
      for (const item of list) {
        if (item) this.timeline.push(item);
      }
    }
  };

  global.FAMILY_DATA = FAMILY_DATA;
})(typeof window !== 'undefined' ? window : globalThis);
