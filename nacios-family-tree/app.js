/**
 * Lang + Moag — Family Atlas
 * Zero-dependency frontend engine:
 *   - Non-overlapping PAV hierarchical pedigree layout
 *   - Coupled family-bus & candidate-curve SVG edge renderer
 *   - Smooth pointer pan & cursor-centered wheel zoom with animated transitions
 *   - Progressive +N expansion & collapse on every card
 *   - Rich dossier drawer, instant full-text search (/), DNA Map highlight, Timeline drawer
 */
(function () {
  'use strict';

  const DATA = window.FAMILY_DATA || {
    people: {},
    edges: [],
    timeline: [],
    dna: null,
    presets: [],
    meta: {}
  };

  const PEOPLE = DATA.people || {};
  const META = DATA.meta || {};
  const BRANCH_META = META.branches || {};
  const STATUS_META = META.statuses || {};
  const GEN_LABELS = META.generations || {};
  const DOC_TYPE_META = META.docTypes || {
    death:     { id: 'death',     label: 'Death',     colorDark: '#fb7185', colorLight: '#be123c' },
    birth:     { id: 'birth',     label: 'Birth',     colorDark: '#34d399', colorLight: '#0f7653' },
    marriage:  { id: 'marriage',  label: 'Marriage',  colorDark: '#f472b6', colorLight: '#a63e6c' },
    census:    { id: 'census',    label: 'Census',    colorDark: '#60a5fa', colorLight: '#2563eb' },
    military:  { id: 'military',  label: 'Military',  colorDark: '#fbbf24', colorLight: '#b45309' },
    newspaper: { id: 'newspaper', label: 'Newspaper', colorDark: '#fb923c', colorLight: '#c2410c' },
    deed:      { id: 'deed',      label: 'Deed',      colorDark: '#a78bfa', colorLight: '#6d28d9' },
    probate:   { id: 'probate',   label: 'Probate',   colorDark: '#c084fc', colorLight: '#7e22ce' },
    photo:     { id: 'photo',     label: 'Photo',     colorDark: '#38bdf8', colorLight: '#0284c7' },
    vital:     { id: 'vital',     label: 'Vital',     colorDark: '#2dd4bf', colorLight: '#0f766e' }
  };

  // Layout Geometry Constants (sync with styles.css .person-card)
  const CARD_W = 228;
  const CARD_H = 124;
  const COUPLE_GAP = 32;
  const SIBLING_GAP = 26;
  const UNIT_GAP = 48;
  const ROW_GAP = 114;
  const ROW_STEP = CARD_H + ROW_GAP;
  const LANE_LEFT_PAD = 28;

  const MIN_SCALE = 0.12;
  const MAX_SCALE = 1.9;

  // =========================================================================
  // Utilities & Safe HTML Helpers
  // =========================================================================

  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (typeof url !== 'string') return null;
    const trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return null;
  }

  function isPdfPath(p) {
    return typeof p === 'string' && /\.pdf(?:[?#].*)?$/i.test(p.trim());
  }

  function safeAssetPath(p) {
    if (typeof p !== 'string') return null;
    const trimmed = p.trim();
    if (!trimmed || trimmed.includes('..') || trimmed.includes('\\')) return null;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^[a-zA-Z0-9_\-./]+\.(?:jpe?g|png|webp|pdf)$/i.test(trimmed) && !trimmed.startsWith('/')) {
      return trimmed;
    }
    return null;
  }

  function deriveThumbPath(filePath) {
    const clean = safeAssetPath(filePath);
    if (!clean || isPdfPath(clean)) return null;
    if (clean.startsWith('sources/') && !clean.startsWith('sources/thumbs/')) {
      return 'sources/thumbs/' + clean.slice('sources/'.length);
    }
    return clean;
  }

  function getDocTypeInfo(typeId) {
    const key = String(typeId || 'vital').toLowerCase();
    return DOC_TYPE_META[key] || { id: key, label: key.charAt(0).toUpperCase() + key.slice(1), colorDark: '#e2b857', colorLight: '#a67c1e' };
  }

  function getDocTypeColor(typeId) {
    const info = getDocTypeInfo(typeId);
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    return theme === 'light' ? info.colorLight : info.colorDark;
  }

  function getPersonDocuments(person) {
    if (!person) return [];
    const rawDocs = [
      ...(Array.isArray(person.documents) ? person.documents : []),
      ...(Array.isArray(person.primaryDocs) ? person.primaryDocs : [])
    ];
    if (!rawDocs.length) return [];
    const list = [];
    for (const raw of rawDocs) {
      if (!raw || typeof raw !== 'object') continue;
      const file = safeAssetPath(raw.file);
      if (!file) continue;
      const pdf = isPdfPath(file);
      const rawThumb = safeAssetPath(raw.thumb);
      const thumb = (rawThumb && !isPdfPath(rawThumb)) ? rawThumb : deriveThumbPath(file);
      list.push({
        file,
        thumb,
        isPdf: pdf,
        title: raw.title || file.split('/').pop(),
        year: raw.year || '',
        type: String(raw.type || 'vital').toLowerCase(),
        citation: raw.citation || '',
        notes: raw.notes || '',
        transcript: raw.transcript || '',
        sourceUrl: safeUrl(raw.sourceUrl) || '',
        personIds: [person.id]
      });
    }
    return list;
  }

  function truncate(str, max) {
    if (!str) return '';
    const s = String(str).trim();
    return s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s;
  }

  function getBranchInfo(branchId) {
    const key = branchId && BRANCH_META[branchId] ? branchId : 'core';
    return BRANCH_META[key] || { id: key, label: key, order: 50, colorDark: '#e2b857', colorLight: '#a67c1e' };
  }

  function getBranchColor(branchId) {
    const info = getBranchInfo(branchId);
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    return theme === 'light' ? info.colorLight : info.colorDark;
  }

  function getStatusInfo(statusId) {
    const key = statusId && STATUS_META[statusId] ? statusId : 'verified';
    return STATUS_META[key] || { id: 'verified', label: 'Verified', short: 'Verified' };
  }

  function getPersonDates(p) {
    if (!p) return '';
    if (p.dates) return String(p.dates);
    if (p.birthYear && p.deathYear) return `${p.birthYear}–${p.deathYear}`;
    if (p.birthYear) return `b. ${p.birthYear}`;
    if (p.deathYear) return `d. ${p.deathYear}`;
    return '';
  }

  /**
   * Compact date span (<= ~12 chars) for tree cards and list rows so branch labels
   * never get squeezed, while full verbose `getPersonDates(p)` stays in Dossier & tooltips.
   */
  function getCardDates(p) {
    if (!p) return '';
    const full = String(p.dates || '').trim();
    const b = p.birthYear ? parseNumericYear(p.birthYear) : null;
    const d = p.deathYear ? parseNumericYear(p.deathYear) : null;

    if (b && d) {
      const approx = /\bc\.\s*\d|~/.test(full) ? 'c. ' : '';
      const uncertain = /\*|\?/.test(full) ? '*' : '';
      return `${approx}${b}–${d}${uncertain}`;
    }

    if (b && !d) {
      const befMatch = full.match(/bef\.?\s*(1[5-9]\d{2}|20\d{2})/i);
      if (befMatch) return `${b}–<${befMatch[1]}`;
      const aftMatch = full.match(/(?:aft\.?|after|post-)\s*(?:[A-Za-z]+\.?\s*)?(1[5-9]\d{2}|20\d{2})/i);
      if (aftMatch) return `${b}–${aftMatch[1]}+`;
      const approx = /\bc\.\s*\d|~/.test(full) ? 'c. ' : '';
      return `b. ${approx}${b}`;
    }

    if (!b && d) {
      const approx = /\bc\.\s*\d|~/.test(full) ? 'c. ' : '';
      return `d. ${approx}${d}`;
    }

    if (!full) return '';
    if (full.length <= 12) return full;

    // Compact patterns for people without numeric birthYear/deathYear fields
    const diedMatch = full.match(/d\.\s*(c\.\s*)?(1[5-9]\d{2}|20\d{2})/i);
    if (diedMatch) return `d. ${diedMatch[1] ? 'c. ' : ''}${diedMatch[2]}`;
    if (/18th.*19th/i.test(full)) return '18th–19th c.';
    const centuryMatch = full.match(/(\d{2}(?:st|nd|rd|th))\s*cent/i);
    if (centuryMatch) return `${centuryMatch[1]} c.`;
    const years = full.match(/(1[5-9]\d{2}|20\d{2})/g);
    if (years && years.length >= 2) return `${years[0]}–${years[years.length - 1]}`;
    if (years && years.length === 1) return years[0];
    return truncate(full, 12);
  }

  function parseNumericYear(val) {
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    if (typeof val === 'string') {
      const m = val.match(/(1[5-9]\d{2}|20\d{2})/);
      if (m) return parseInt(m[1], 10);
    }
    return null;
  }

  function getPersonBirthSort(p) {
    if (!p) return 9999;
    const y = parseNumericYear(p.birthYear);
    if (y !== null) return y;
    const d = parseNumericYear(p.dates);
    if (d !== null) return d;
    return 9999;
  }

  function getGenerationLabel(gen) {
    const key = String(gen);
    if (GEN_LABELS[key]) return GEN_LABELS[key];
    if (gen > 1) return `Gen ${gen} · ${gen - 2}× Great-Grandparents`;
    if (gen === 1) return 'Gen 1 · Parents';
    if (gen === 0) return 'Gen 0 · Current Generation';
    return `Gen ${gen}`;
  }

  function pairKey(a, b) {
    return a < b ? `${a}|${b}` : `${b}|${a}`;
  }

  function formatNicknames(nicknames) {
    if (!nicknames) return '';
    if (Array.isArray(nicknames)) {
      return nicknames.filter(Boolean).map(n => `"${n}"`).join(', ');
    }
    return String(nicknames);
  }

  // =========================================================================
  // Graph & Index Construction (Deduplicated, Defensive)
  // =========================================================================

  const EDGES = [];
  const REL = {}; // id -> relationship buckets
  const DNA_INDEX = {}; // dnaId -> { id, kind, title, subtitle, pct, branchOwner, summary, subregions, personIds: Set }
  const PERSON_DNA = {}; // personId -> [dnaId, ...]
  const TIMELINE_ITEMS = [];
  const PRESETS = [];
  const ARCHIVE_DOCS = [];
  const ARCHIVE_DOC_BY_FILE = new Map();

  function initIndexes() {
    for (const id of Object.keys(PEOPLE)) {
      REL[id] = {
        parents: [],           // { id, edge }
        children: [],          // { id, edge }
        spouses: [],           // { id, edge }
        siblings: [],          // [id, ...] derived from shared verified parents
        candidateParents: [],  // { id, edge }
        candidateChildren: [], // { id, edge }
        candidateSpouses: [],  // { id, edge }
        candidateSiblings: [], // { id, edge }
        directNeighbors: new Set()
      };
      PERSON_DNA[id] = [];
    }

    // 1. Deduplicate edges defensively
    const seenEdges = new Map();
    const rawEdges = Array.isArray(DATA.edges) ? DATA.edges : [];
    for (const raw of rawEdges) {
      if (!raw || !raw.from || !raw.to || !raw.type) continue;
      if (!PEOPLE[raw.from] || !PEOPLE[raw.to] || raw.from === raw.to) continue;

      const type = String(raw.type);
      const isSym = type === 'spouse' || type === 'candidate-spouse' || type === 'candidate-sibling' || type === 'sibling';
      const key = isSym ? `${type}:${pairKey(raw.from, raw.to)}` : `${type}:${raw.from}->${raw.to}`;

      if (seenEdges.has(key)) {
        const existing = seenEdges.get(key);
        if (!existing.label && raw.label) existing.label = raw.label;
        if (!existing.note && raw.note) existing.note = raw.note;
        continue;
      }

      const normalized = {
        from: raw.from,
        to: raw.to,
        type,
        label: raw.label || '',
        note: raw.note || ''
      };
      seenEdges.set(key, normalized);
      EDGES.push(normalized);
    }

    // 2. Populate adjacency buckets
    for (const edge of EDGES) {
      const { from, to, type } = edge;
      REL[from].directNeighbors.add(to);
      REL[to].directNeighbors.add(from);

      if (type === 'parent') {
        REL[from].children.push({ id: to, edge });
        REL[to].parents.push({ id: from, edge });
      } else if (type === 'spouse') {
        REL[from].spouses.push({ id: to, edge });
        REL[to].spouses.push({ id: from, edge });
      } else if (type === 'candidate-parent') {
        REL[from].candidateChildren.push({ id: to, edge });
        REL[to].candidateParents.push({ id: from, edge });
      } else if (type === 'candidate-spouse') {
        REL[from].candidateSpouses.push({ id: to, edge });
        REL[to].candidateSpouses.push({ id: from, edge });
      } else if (type === 'candidate-sibling') {
        REL[from].candidateSiblings.push({ id: to, edge });
        REL[to].candidateSiblings.push({ id: from, edge });
      } else if (type === 'sibling') {
        if (!REL[from].siblings.includes(to)) REL[from].siblings.push(to);
        if (!REL[to].siblings.includes(from)) REL[to].siblings.push(from);
      }
    }

    // 3. Derive verified siblings from shared verified parents
    for (const id of Object.keys(PEOPLE)) {
      const sibSet = new Set(REL[id].siblings);
      for (const pLink of REL[id].parents) {
        const parentRel = REL[pLink.id];
        if (!parentRel) continue;
        for (const cLink of parentRel.children) {
          if (cLink.id !== id) sibSet.add(cLink.id);
        }
      }
      REL[id].siblings = Array.from(sibSet).sort((a, b) => {
        const diff = getPersonBirthSort(PEOPLE[a]) - getPersonBirthSort(PEOPLE[b]);
        return diff !== 0 ? diff : (PEOPLE[a].name || a).localeCompare(PEOPLE[b].name || b);
      });

      // Sort children chronologically
      REL[id].children.sort((a, b) => {
        const diff = getPersonBirthSort(PEOPLE[a.id]) - getPersonBirthSort(PEOPLE[b.id]);
        return diff !== 0 ? diff : (PEOPLE[a.id].name || a.id).localeCompare(PEOPLE[b.id].name || b.id);
      });
    }

    // 4. Build bidirectional DNA index (merging dna.groups, dna.journeys, and person.dnaLinks)
    const dna = DATA.dna;
    if (dna) {
      if (Array.isArray(dna.groups)) {
        for (const grp of dna.groups) {
          if (!grp || !Array.isArray(grp.regions)) continue;
          for (const reg of grp.regions) {
            if (!reg || !reg.id) continue;
            const validIds = new Set((reg.personIds || []).filter(pid => Boolean(PEOPLE[pid])));
            DNA_INDEX[reg.id] = {
              id: reg.id,
              kind: 'region',
              title: reg.name || reg.id,
              groupName: grp.name || '',
              pct: reg.pct,
              personIds: validIds
            };
          }
        }
      }
      if (Array.isArray(dna.journeys)) {
        for (const j of dna.journeys) {
          if (!j || !j.id) continue;
          const validIds = new Set((j.personIds || []).filter(pid => Boolean(PEOPLE[pid])));
          DNA_INDEX[j.id] = {
            id: j.id,
            kind: 'journey',
            title: j.title || j.id,
            branchOwner: j.branchOwner || '',
            summary: j.summary || '',
            subregions: Array.isArray(j.subregions) ? j.subregions : [],
            personIds: validIds
          };
        }
      }
    }

    // Merge person.dnaLinks bidirectionally
    for (const id of Object.keys(PEOPLE)) {
      const links = Array.isArray(PEOPLE[id].dnaLinks) ? PEOPLE[id].dnaLinks : [];
      for (const dnaId of links) {
        if (!dnaId) continue;
        if (!DNA_INDEX[dnaId]) {
          DNA_INDEX[dnaId] = {
            id: dnaId,
            kind: dnaId.startsWith('journey-') ? 'journey' : 'region',
            title: dnaId.replace(/^(dna|journey)-/, '').replace(/-/g, ' '),
            personIds: new Set()
          };
        }
        DNA_INDEX[dnaId].personIds.add(id);
      }
    }

    for (const [dnaId, entry] of Object.entries(DNA_INDEX)) {
      for (const pid of entry.personIds) {
        if (PERSON_DNA[pid] && !PERSON_DNA[pid].includes(dnaId)) {
          PERSON_DNA[pid].push(dnaId);
        }
      }
    }

    // 5. Normalize & sort Timeline entries
    const rawTimeline = Array.isArray(DATA.timeline) ? DATA.timeline : [];
    const seenTl = new Set();
    for (const item of rawTimeline) {
      if (!item || !item.title) continue;
      const pIds = [];
      if (Array.isArray(item.personIds)) {
        for (const pid of item.personIds) {
          if (PEOPLE[pid] && !pIds.includes(pid)) pIds.push(pid);
        }
      } else if (item.personId && PEOPLE[item.personId]) {
        pIds.push(item.personId);
      }
      const displayYear = item.year || item.date || (item.sortYear ? String(item.sortYear) : '');
      const sortYear = parseNumericYear(item.sortYear) ?? parseNumericYear(displayYear) ?? 0;
      const branch = item.branch || (pIds[0] && PEOPLE[pIds[0]].branch) || 'core';
      const dedupeKey = `${sortYear}:${item.title.toLowerCase().trim()}`;
      if (seenTl.has(dedupeKey)) continue;
      seenTl.add(dedupeKey);

      TIMELINE_ITEMS.push({
        sortYear,
        displayYear: String(displayYear || sortYear),
        title: item.title,
        text: item.text || item.summary || item.description || '',
        branch,
        personIds: pIds
      });
    }
    TIMELINE_ITEMS.sort((a, b) => a.sortYear - b.sortYear || a.title.localeCompare(b.title));

    // 6. Normalize Presets (with automatic fallback if empty)
    const allIds = Object.keys(PEOPLE);
    if (Array.isArray(DATA.presets) && DATA.presets.length > 0) {
      for (const pr of DATA.presets) {
        if (!pr || !pr.id) continue;
        if (Array.isArray(pr.requiredIds) && !pr.requiredIds.every(id => Boolean(PEOPLE[id]))) continue;
        const isAll = pr.visibleIds === 'ALL' || pr.visibleIds === '*' || !pr.visibleIds;
        if (isAll && PRESETS.some(existing => Array.isArray(existing.visibleIds) && existing.visibleIds.length === allIds.length)) {
          continue;
        }
        const ids = isAll
          ? allIds.slice()
          : (Array.isArray(pr.visibleIds) ? pr.visibleIds.filter(id => Boolean(PEOPLE[id])) : []);
        if (ids.length === 0) continue;
        PRESETS.push({
          id: pr.id,
          label: pr.label || pr.id,
          shortLabel: shortenPresetLabel(pr.id, pr.label || pr.id),
          description: pr.description || '',
          focusId: pr.focusId && PEOPLE[pr.focusId] ? pr.focusId : ids[0],
          visibleIds: isAll ? 'ALL' : ids
        });
      }
    }

    if (PRESETS.length === 0 && allIds.length > 0) {
      const rootId = PEOPLE['samuel-lang'] ? 'samuel-lang' : allIds[0];
      const coreIds = buildFocusSubgraph(rootId, 3, 1);
      PRESETS.push(
        {
          id: 'core',
          label: 'Core Tree',
          shortLabel: 'Core Tree',
          description: 'Core immediate ancestors and siblings',
          focusId: rootId,
          visibleIds: Array.from(coreIds)
        },
        {
          id: 'all',
          label: 'Full Family Atlas',
          shortLabel: 'Full Atlas',
          description: 'All cataloged family members',
          focusId: rootId,
          visibleIds: 'ALL'
        }
      );
    }
    // 7. Build deduplicated Primary Sources Archive index across all loaded people
    ARCHIVE_DOCS.length = 0;
    ARCHIVE_DOC_BY_FILE.clear();
    for (const p of Object.values(PEOPLE)) {
      const docs = getPersonDocuments(p);
      for (const doc of docs) {
        if (ARCHIVE_DOC_BY_FILE.has(doc.file)) {
          const existing = ARCHIVE_DOC_BY_FILE.get(doc.file);
          if (!existing.personIds.includes(p.id)) existing.personIds.push(p.id);
          if (!existing.thumb && doc.thumb) existing.thumb = doc.thumb;
          if (!existing.citation && doc.citation) existing.citation = doc.citation;
          if (!existing.notes && doc.notes) existing.notes = doc.notes;
          if (!existing.transcript && doc.transcript) existing.transcript = doc.transcript;
          if (!existing.sourceUrl && doc.sourceUrl) existing.sourceUrl = doc.sourceUrl;
          if (!existing.year && doc.year) existing.year = doc.year;
        } else {
          const entry = {
            file: doc.file,
            thumb: doc.thumb,
            isPdf: doc.isPdf,
            title: doc.title,
            year: doc.year,
            type: doc.type,
            citation: doc.citation,
            notes: doc.notes,
            transcript: doc.transcript,
            sourceUrl: doc.sourceUrl,
            personIds: [p.id]
          };
          ARCHIVE_DOC_BY_FILE.set(doc.file, entry);
          ARCHIVE_DOCS.push(entry);
        }
      }
    }
    ARCHIVE_DOCS.sort((a, b) => {
      const ya = parseNumericYear(a.year) ?? 9999;
      const yb = parseNumericYear(b.year) ?? 9999;
      if (ya !== yb) return ya - yb;
      return String(a.title).localeCompare(String(b.title));
    });
  }

  function shortenPresetLabel(id, label) {
    if (id === 'core') return 'Samuel';
    if (id === 'paternal') return 'Paternal';
    if (id === 'maternal') return 'Maternal';
    if (id === 'nacios-core') return 'Nacios Core';
    if (id === 'nacios') return 'Nacios Deep';
    if (id === 'bryant-core') return 'Caroline';
    if (id === 'bryant-deep') return 'Bryant Deep';
    if (id === 'all') return 'Full Atlas';
    // Strip long parentheticals for crisp pill labels
    const stripped = String(label).replace(/\s*\([^)]*\)\s*/g, '').trim();
    return stripped.length <= 22 ? stripped : truncate(stripped, 20);
  }

  function isDnaEnabled() {
    return !window.FAMILY_ATLAS_HIDE_DNA && Boolean(DATA.dna && DATA.dna.subjectId && PEOPLE[DATA.dna.subjectId]);
  }

  function getDefaultPresetId() {
    try {
      const params = new URLSearchParams(window.location.search || '');
      const fromUrl = params.get('preset');
      if (fromUrl && PRESETS.some(p => p.id === fromUrl)) return fromUrl;
    } catch (_) {
      // Ignore query-string errors on restricted file:// contexts
    }
    if (window.FAMILY_ATLAS_DEFAULT_PRESET && PRESETS.some(p => p.id === window.FAMILY_ATLAS_DEFAULT_PRESET)) {
      return window.FAMILY_ATLAS_DEFAULT_PRESET;
    }
    return PRESETS.some(p => p.id === 'core') ? 'core' : (PRESETS[0] ? PRESETS[0].id : 'core');
  }

  // =========================================================================
  // Application State
  // =========================================================================

  const state = {
    visibleIds: new Set(),
    activePresetId: null,
    selectedId: null,
    activeDnaId: null,
    timelineBranch: 'all',
    sourcesType: 'all',
    sourcesQuery: '',
    lightbox: {
      open: false,
      mode: 'scan', // 'scan' | 'print'
      printScale: 1,
      list: [],
      index: 0,
      scale: 1,
      panX: 0,
      panY: 0,
      rotation: 0
    },
    expandedByNode: new Map(), // nodeId -> Set of IDs added by clicking +N on nodeId
    recentlyRevealed: new Set(),
    layout: {
      nodes: {},    // id -> { x, y, cx, cy, left, right, top, bottom, gen }
      rows: [],     // [{ gen, y, minX, maxX }]
      bounds: { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0 }
    },
    camera: { x: 0, y: 0, scale: 1 },
    animFrame: null,
    searchActiveIndex: -1,
    searchMatches: []
  };

  // DOM References
  const dom = {};

  function cacheDom() {
    dom.visibleCounter = document.getElementById('visible-counter');
    dom.presetBar = document.getElementById('preset-bar');
    dom.searchWrap = document.getElementById('search-wrap');
    dom.searchInput = document.getElementById('search-input');
    dom.searchResults = document.getElementById('search-results');
    dom.btnDna = document.getElementById('btn-dna');
    dom.btnTimeline = document.getElementById('btn-timeline');
    dom.btnSources = document.getElementById('btn-sources');
    dom.btnTheme = document.getElementById('btn-theme');

    dom.workspace = document.getElementById('workspace');
    dom.statusBanner = document.getElementById('status-banner');
    dom.viewport = document.getElementById('viewport');
    dom.world = document.getElementById('world');
    dom.genLanes = document.getElementById('gen-lanes');
    dom.edgeLayer = document.getElementById('edge-layer');
    dom.nodeLayer = document.getElementById('node-layer');
    dom.emptyState = document.getElementById('empty-state');

    dom.dnaPanel = document.getElementById('dna-panel');
    dom.dnaClose = document.getElementById('dna-close');
    dom.dnaContent = document.getElementById('dna-content');

    dom.timelinePanel = document.getElementById('timeline-panel');
    dom.timelineClose = document.getElementById('timeline-close');
    dom.timelineTitle = document.getElementById('timeline-title');
    dom.timelineFilters = document.getElementById('timeline-filters');
    dom.timelineContent = document.getElementById('timeline-content');

    dom.sourcesPanel = document.getElementById('sources-panel');
    dom.sourcesClose = document.getElementById('sources-close');
    dom.sourcesTitle = document.getElementById('sources-title');
    dom.sourcesFilterInput = document.getElementById('sources-filter-input');
    dom.sourcesFilters = document.getElementById('sources-filters');
    dom.sourcesContent = document.getElementById('sources-content');

    dom.lightbox = document.getElementById('lightbox');
    dom.lbCounter = document.getElementById('lb-counter');
    dom.lbType = document.getElementById('lb-type');
    dom.lbYear = document.getElementById('lb-year');
    dom.lbTitle = document.getElementById('lb-title');
    dom.lbModeScan = document.getElementById('lb-mode-scan');
    dom.lbModePrint = document.getElementById('lb-mode-print');
    dom.lbRasterTools = document.getElementById('lb-raster-tools');
    dom.lbPrintTools = document.getElementById('lb-print-tools');
    dom.lbFontDown = document.getElementById('lb-font-down');
    dom.lbFontUp = document.getElementById('lb-font-up');
    dom.lbCopyText = document.getElementById('lb-copy-text');
    dom.lbZoomOut = document.getElementById('lb-zoom-out');
    dom.lbZoomIn = document.getElementById('lb-zoom-in');
    dom.lbZoomReadout = document.getElementById('lb-zoom-readout');
    dom.lbZoomReset = document.getElementById('lb-zoom-reset');
    dom.lbRotate = document.getElementById('lb-rotate');
    dom.lbOpenTab = document.getElementById('lb-open-tab');
    dom.lbDownload = document.getElementById('lb-download');
    dom.lbClose = document.getElementById('lb-close');
    dom.lbPrev = document.getElementById('lb-prev');
    dom.lbNext = document.getElementById('lb-next');
    dom.lbCanvas = document.getElementById('lb-canvas');
    dom.lbImg = document.getElementById('lb-img');
    dom.lbPdfWrap = document.getElementById('lb-pdf-wrap');
    dom.lbPdfFrame = document.getElementById('lb-pdf-frame');
    dom.lbPdfPath = document.getElementById('lb-pdf-path');
    dom.lbFallback = document.getElementById('lb-fallback');
    dom.lbFallbackPath = document.getElementById('lb-fallback-path');
    dom.lbPrintView = document.getElementById('lb-print-view');
    dom.lbPrintSheet = document.getElementById('lb-print-sheet');
    dom.lbFooter = document.getElementById('lb-footer');
    dom.lbCitationRow = document.getElementById('lb-citation-row');
    dom.lbCitation = document.getElementById('lb-citation');
    dom.lbNotesRow = document.getElementById('lb-notes-row');
    dom.lbNotes = document.getElementById('lb-notes');
    dom.lbPeople = document.getElementById('lb-people');

    dom.dossierDrawer = document.getElementById('dossier-drawer');
    dom.dossierContent = document.getElementById('dossier-content');

    dom.legendBox = document.getElementById('legend-box');
    dom.legendToggle = document.getElementById('legend-toggle');
    dom.legendBranches = document.getElementById('legend-branches');

    dom.btnExpandAll = document.getElementById('btn-expand-all');
    dom.btnZoomOut = document.getElementById('btn-zoom-out');
    dom.btnZoomIn = document.getElementById('btn-zoom-in');
    dom.zoomReadout = document.getElementById('zoom-readout');
    dom.btnFit = document.getElementById('btn-fit');
    dom.btnReset = document.getElementById('btn-reset');
  }

  // =========================================================================
  // Progressive Disclosure Helpers
  // =========================================================================

  /**
   * Returns IDs of hidden relatives directly expandable from `personId`:
   *   1. Any hidden node connected via a direct graph edge to `personId`
   *   2. Any hidden verified sibling of `personId` whose shared parent is ALREADY visible
   */
  function getExpandableHiddenIds(personId) {
    const r = REL[personId];
    if (!r) return [];
    const hidden = new Set();

    for (const nid of r.directNeighbors) {
      if (!state.visibleIds.has(nid)) {
        hidden.add(nid);
      }
    }

    // Verified siblings whose shared parent is currently on the canvas
    for (const sibId of r.siblings) {
      if (state.visibleIds.has(sibId)) continue;
      const sharedVisibleParent = r.parents.some(
        p => state.visibleIds.has(p.id) && REL[sibId].parents.some(sp => sp.id === p.id)
      );
      if (sharedVisibleParent) {
        hidden.add(sibId);
      }
    }

    return Array.from(hidden);
  }

  function getCollapsibleIds(personId) {
    const added = state.expandedByNode.get(personId);
    if (!added || added.size === 0) return [];
    const removable = [];
    for (const id of added) {
      if (state.visibleIds.has(id) && id !== personId && id !== state.selectedId) {
        removable.push(id);
      }
    }
    return removable;
  }

  function expandFromNode(personId) {
    const toAdd = getExpandableHiddenIds(personId);
    if (toAdd.length === 0) {
      // Check toggle collapse if previously expanded from this card
      const removable = getCollapsibleIds(personId);
      if (removable.length > 0) {
        for (const id of removable) {
          state.visibleIds.delete(id);
          state.expandedByNode.delete(id);
        }
        state.expandedByNode.delete(personId);
        reRenderKeepingAnchor(personId);
        if (state.selectedId) renderDossier(state.selectedId);
      }
      return;
    }

    const prevSet = state.expandedByNode.get(personId) || new Set();
    state.recentlyRevealed = new Set(toAdd);
    for (const id of toAdd) {
      state.visibleIds.add(id);
      prevSet.add(id);
    }
    state.expandedByNode.set(personId, prevSet);
    state.activePresetId = null;
    updatePresetButtons();

    reRenderKeepingAnchor(personId);
    if (state.selectedId) renderDossier(state.selectedId);
    window.setTimeout(() => {
      state.recentlyRevealed.clear();
    }, 1600);
  }

  function buildFocusSubgraph(centerId, ancestorDepth, descendantDepth) {
    const set = new Set();
    if (!PEOPLE[centerId]) return set;
    set.add(centerId);

    // Immediate spouses & candidate spouses & siblings
    const r0 = REL[centerId];
    for (const s of r0.spouses) set.add(s.id);
    for (const s of r0.candidateSpouses) set.add(s.id);
    for (const s of r0.siblings) set.add(s);
    for (const s of r0.candidateSiblings) set.add(s.id);

    // Ancestors upward
    let frontier = [centerId];
    for (let d = 0; d < ancestorDepth; d++) {
      const next = [];
      for (const cur of frontier) {
        const rel = REL[cur];
        if (!rel) continue;
        for (const p of rel.parents) {
          if (!set.has(p.id)) {
            set.add(p.id);
            next.push(p.id);
          }
        }
        for (const p of rel.candidateParents) {
          if (!set.has(p.id)) {
            set.add(p.id);
            next.push(p.id);
          }
        }
      }
      frontier = next;
    }

    // Descendants downward
    let downFrontier = [centerId];
    for (let d = 0; d < descendantDepth; d++) {
      const next = [];
      for (const cur of downFrontier) {
        const rel = REL[cur];
        if (!rel) continue;
        for (const c of rel.children) {
          if (!set.has(c.id)) {
            set.add(c.id);
            next.push(c.id);
          }
          // Include co-parents / spouses of direct children
          for (const sp of REL[c.id].spouses) set.add(sp.id);
        }
      }
      downFrontier = next;
    }

    return set;
  }

  function focusTreeOnPerson(personId) {
    if (!PEOPLE[personId]) return;
    state.visibleIds = buildFocusSubgraph(personId, 3, 2);
    state.activePresetId = null;
    state.expandedByNode.clear();
    state.recentlyRevealed.clear();
    updatePresetButtons();
    renderTree();
    renderStatusBanner();
    selectPerson(personId, { openDossier: true, panTo: true });
  }

  // =========================================================================
  // Non-Overlapping Hierarchical Layout Engine (Couple Units + PAV)
  // =========================================================================

  function computeLayout(visibleSet) {
    const ids = Array.from(visibleSet).filter(id => Boolean(PEOPLE[id]));
    if (ids.length === 0) {
      return {
        nodes: {},
        rows: [],
        bounds: { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0 }
      };
    }

    // 1. Group visible people by numeric generation (descending: oldest at top)
    const genMap = new Map();
    for (const id of ids) {
      const rawGen = PEOPLE[id].generation;
      const gen = typeof rawGen === 'number' && Number.isFinite(rawGen) ? rawGen : 0;
      if (!genMap.has(gen)) genMap.set(gen, []);
      genMap.get(gen).push(id);
    }
    const gens = Array.from(genMap.keys()).sort((a, b) => b - a);

    // 2. Build spouse-chain Units within each generation row
    const rowUnits = new Map(); // gen -> Unit[]
    const nodeToUnit = new Map(); // id -> Unit

    for (const gen of gens) {
      const rowIds = genMap.get(gen);
      const rowSet = new Set(rowIds);

      // Same-row spouse adjacency (verified + candidate-spouse)
      const spAdj = new Map();
      for (const id of rowIds) spAdj.set(id, []);
      for (const id of rowIds) {
        const r = REL[id];
        for (const s of r.spouses) {
          if (rowSet.has(s.id) && !spAdj.get(id).includes(s.id)) spAdj.get(id).push(s.id);
        }
        for (const s of r.candidateSpouses) {
          if (rowSet.has(s.id) && !spAdj.get(id).includes(s.id)) spAdj.get(id).push(s.id);
        }
      }

      const visited = new Set();
      const units = [];

      for (const id of rowIds) {
        if (visited.has(id)) continue;
        // BFS spouse component
        const comp = [];
        const q = [id];
        visited.add(id);
        while (q.length > 0) {
          const cur = q.shift();
          comp.push(cur);
          for (const nxt of spAdj.get(cur)) {
            if (!visited.has(nxt)) {
              visited.add(nxt);
              q.push(nxt);
            }
          }
        }

        const ordered = orderSpouseChain(comp, spAdj);
        const width = ordered.length * CARD_W + (ordered.length - 1) * COUPLE_GAP;
        const avgBranchOrder = ordered.reduce((sum, pid) => sum + getBranchInfo(PEOPLE[pid].branch).order, 0) / ordered.length;
        const minBranchOrder = Math.min(...ordered.map(pid => getBranchInfo(PEOPLE[pid].branch).order));
        const minBirth = Math.min(...ordered.map(pid => getPersonBirthSort(PEOPLE[pid])));

        // Identify shared verified parent signature for sibling clustering
        const parentSig = getUnitParentSignature(ordered, visibleSet);

        const unit = {
          id: ordered.join('|'),
          gen,
          members: ordered,
          width,
          centerX: 0,
          desiredX: 0,
          avgBranchOrder,
          minBranchOrder,
          minBirth,
          parentSig
        };
        units.push(unit);
        for (const pid of ordered) nodeToUnit.set(pid, unit);
      }

      // Deterministic initial row ordering
      units.sort((a, b) => {
        if (a.avgBranchOrder !== b.avgBranchOrder) return a.avgBranchOrder - b.avgBranchOrder;
        if (a.parentSig !== b.parentSig) return a.parentSig.localeCompare(b.parentSig);
        if (a.minBirth !== b.minBirth) return a.minBirth - b.minBirth;
        return a.id.localeCompare(b.id);
      });

      // Initial symmetrical packing centered around 0
      packRowAroundCenter(units, 0);
      rowUnits.set(gen, units);
    }

    // Helper: get current center X of a specific person inside their unit
    function getMemberX(pid) {
      const u = nodeToUnit.get(pid);
      if (!u) return 0;
      const idx = u.members.indexOf(pid);
      const unitLeft = u.centerX - u.width / 2;
      return unitLeft + idx * (CARD_W + COUPLE_GAP) + CARD_W / 2;
    }

    // 3. Alternating Top-Down & Bottom-Up Barycenter Relaxation with PAV Non-Overlap
    const PASSES = 7;
    for (let pass = 0; pass < PASSES; pass++) {
      // Top-Down pass (align children to parents)
      for (let gi = 1; gi < gens.length; gi++) {
        const gen = gens[gi];
        const units = rowUnits.get(gen);
        for (const u of units) {
          u.desiredX = computeUnitDesiredX(u, visibleSet, getMemberX, 'down');
        }
        sortRowUnits(units);
        resolveRowOverlapsPAV(units);
      }

      // Bottom-Up pass (align parents to children)
      for (let gi = gens.length - 2; gi >= 0; gi--) {
        const gen = gens[gi];
        const units = rowUnits.get(gen);
        for (const u of units) {
          // Optimize 2-person couple orientation if parents strictly cross above them
          if (u.members.length === 2) {
            maybeOrientCouple(u, visibleSet, getMemberX);
          }
          u.desiredX = computeUnitDesiredX(u, visibleSet, getMemberX, 'up');
        }
        sortRowUnits(units);
        resolveRowOverlapsPAV(units);
      }
    }

    // Final gentle top-down centering pass so leaf siblings sit squarely beneath their parents
    for (let gi = 1; gi < gens.length; gi++) {
      const gen = gens[gi];
      const units = rowUnits.get(gen);
      for (const u of units) {
        u.desiredX = computeUnitDesiredX(u, visibleSet, getMemberX, 'down');
      }
      sortRowUnits(units);
      resolveRowOverlapsPAV(units);
    }

    // 4. Materialize exact pixel coordinates & bounding box
    const nodes = {};
    const rows = [];
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = 0;
    let maxY = 0;

    gens.forEach((gen, rowIdx) => {
      const y = rowIdx * ROW_STEP;
      const units = rowUnits.get(gen);
      let rowMinX = Infinity;
      let rowMaxX = -Infinity;

      for (const u of units) {
        const unitLeft = u.centerX - u.width / 2;
        u.members.forEach((pid, idx) => {
          const x = Math.round(unitLeft + idx * (CARD_W + COUPLE_GAP));
          nodes[pid] = {
            id: pid,
            gen,
            x,
            y,
            left: x,
            right: x + CARD_W,
            top: y,
            bottom: y + CARD_H,
            cx: x + CARD_W / 2,
            cy: y + CARD_H / 2
          };
          if (x < minX) minX = x;
          if (x + CARD_W > maxX) maxX = x + CARD_W;
          if (x < rowMinX) rowMinX = x;
          if (x + CARD_W > rowMaxX) rowMaxX = x + CARD_W;
        });
      }

      maxY = y + CARD_H;
      rows.push({ gen, y, minX: rowMinX, maxX: rowMaxX });
    });

    // Shift X so minX sits cleanly at LANE_LEFT_PAD
    const shiftX = Math.round(LANE_LEFT_PAD - minX);
    for (const id of Object.keys(nodes)) {
      const n = nodes[id];
      n.x += shiftX;
      n.left += shiftX;
      n.right += shiftX;
      n.cx += shiftX;
    }
    for (const r of rows) {
      r.minX += shiftX;
      r.maxX += shiftX;
    }

    const bounds = {
      minX: LANE_LEFT_PAD,
      minY,
      maxX: maxX + shiftX,
      maxY,
      width: (maxX + shiftX) - LANE_LEFT_PAD,
      height: maxY - minY
    };

    return { nodes, rows, bounds };
  }

  function orderSpouseChain(comp, spAdj) {
    if (comp.length <= 1) return comp.slice();

    if (comp.length === 2) {
      return comp.slice().sort(compareCoupleMembers);
    }

    // Walk path-graph spouse chains (e.g. A -- B -- C or A -- B -- C -- D) so
    // every married pair sits directly adjacent without interleaving unrelated spouses.
    const endpoints = comp.filter(id => (spAdj.get(id) || []).length === 1);
    if (endpoints.length >= 2) {
      endpoints.sort(compareCoupleMembers);
      const start = endpoints[0];
      const chain = [];
      const seen = new Set();
      let cur = start;
      while (cur && !seen.has(cur)) {
        seen.add(cur);
        chain.push(cur);
        const nexts = (spAdj.get(cur) || []).filter(n => !seen.has(n));
        nexts.sort((a, b) => (spAdj.get(b).length - spAdj.get(a).length) || compareCoupleMembers(a, b));
        cur = nexts[0] || null;
      }
      // Append any remaining nodes in branching graphs
      for (const id of comp) {
        if (!seen.has(id)) chain.push(id);
      }
      // Ensure left-to-right orientation matches branch affinity of endpoints
      if (chain.length >= 2 && compareCoupleMembers(chain[0], chain[chain.length - 1]) > 0) {
        chain.reverse();
      }
      return chain;
    }

    // Fallback for star/cycle components: center highest-degree hub
    const sortedByDeg = comp.slice().sort((a, b) => spAdj.get(b).length - spAdj.get(a).length);
    const hub = sortedByDeg[0];
    const others = comp.filter(id => id !== hub).sort(compareCoupleMembers);
    const half = Math.floor(others.length / 2);
    return [...others.slice(0, half), hub, ...others.slice(half)];
  }

  function compareCoupleMembers(a, b) {
    const oa = getBranchInfo(PEOPLE[a].branch).order;
    const ob = getBranchInfo(PEOPLE[b].branch).order;
    if (oa !== ob) return oa - ob;
    // Same branch: prefer person with more visible/total children on inner/left or older birthYear for stability
    const ba = getPersonBirthSort(PEOPLE[a]);
    const bb = getPersonBirthSort(PEOPLE[b]);
    if (ba !== bb) return ba - bb;
    return a.localeCompare(b);
  }

  function getUnitParentSignature(members, visibleSet) {
    const sigs = [];
    for (const pid of members) {
      const r = REL[pid];
      if (!r) continue;
      const vp = r.parents.map(p => p.id).filter(id => visibleSet.has(id)).sort();
      if (vp.length > 0) sigs.push(vp.join('+'));
    }
    return sigs.sort().join(';') || '';
  }

  function packRowAroundCenter(units, center) {
    let totalW = 0;
    for (let i = 0; i < units.length; i++) {
      totalW += units[i].width;
      if (i > 0) totalW += gapBetweenUnits(units[i - 1], units[i]);
    }
    let cursor = center - totalW / 2;
    for (let i = 0; i < units.length; i++) {
      if (i > 0) cursor += gapBetweenUnits(units[i - 1], units[i]);
      units[i].centerX = cursor + units[i].width / 2;
      units[i].desiredX = units[i].centerX;
      cursor += units[i].width;
    }
  }

  function gapBetweenUnits(uLeft, uRight) {
    if (uLeft.parentSig && uLeft.parentSig === uRight.parentSig) {
      return SIBLING_GAP;
    }
    return UNIT_GAP;
  }

  function computeUnitDesiredX(unit, visibleSet, getMemberX, direction) {
    let weightedSum = 0;
    let totalWeight = 0;

    const wParent = direction === 'down' ? 4.0 : 0.65;
    const wCandParent = direction === 'down' ? 2.2 : 0.4;
    const wChild = direction === 'up' ? 4.0 : 0.75;
    const wCandChild = direction === 'up' ? 2.2 : 0.4;
    const wCandSib = 1.2;

    for (let idx = 0; idx < unit.members.length; idx++) {
      const pid = unit.members[idx];
      const rel = REL[pid];
      if (!rel) continue;

      // Offset of this member from the unit's own centerX
      const memberOffset = (-unit.width / 2) + idx * (CARD_W + COUPLE_GAP) + CARD_W / 2;

      const visParents = rel.parents.filter(p => visibleSet.has(p.id));
      for (const p of visParents) {
        weightedSum += (getMemberX(p.id) - memberOffset) * wParent;
        totalWeight += wParent;
      }

      if (visParents.length === 0) {
        for (const cp of rel.candidateParents) {
          if (visibleSet.has(cp.id)) {
            weightedSum += (getMemberX(cp.id) - memberOffset) * wCandParent;
            totalWeight += wCandParent;
          }
        }
      }

      for (const c of rel.children) {
        if (visibleSet.has(c.id)) {
          weightedSum += (getMemberX(c.id) - memberOffset) * wChild;
          totalWeight += wChild;
        }
      }

      for (const cc of rel.candidateChildren) {
        if (visibleSet.has(cc.id)) {
          weightedSum += (getMemberX(cc.id) - memberOffset) * wCandChild;
          totalWeight += wCandChild;
        }
      }

      for (const cs of rel.candidateSiblings) {
        if (visibleSet.has(cs.id)) {
          const sibX = getMemberX(cs.id);
          const dirOffset = unit.avgBranchOrder >= getBranchInfo(PEOPLE[cs.id].branch).order
            ? (CARD_W + UNIT_GAP)
            : -(CARD_W + UNIT_GAP);
          weightedSum += (sibX + dirOffset - memberOffset) * wCandSib;
          totalWeight += wCandSib;
        }
      }
    }

    if (totalWeight > 0) {
      return weightedSum / totalWeight;
    }
    return unit.centerX;
  }

  function maybeOrientCouple(unit, visibleSet, getMemberX) {
    const [a, b] = unit.members;
    const pa = REL[a].parents.filter(p => visibleSet.has(p.id));
    const pb = REL[b].parents.filter(p => visibleSet.has(p.id));
    if (pa.length === 0 || pb.length === 0) return;

    const avgPa = pa.reduce((s, p) => s + getMemberX(p.id), 0) / pa.length;
    const avgPb = pb.reduce((s, p) => s + getMemberX(p.id), 0) / pb.length;

    // Only swap if parents are strictly reversed beyond threshold (avoids edge crossing!)
    if (avgPa > avgPb + 60) {
      unit.members = [b, a];
    }
  }

  function getSiblingAffinity(unit) {
    let best = unit.avgBranchOrder;
    const subjectId = DATA.dna && DATA.dna.subjectId;
    for (const pid of unit.members) {
      const r = REL[pid];
      if (!r) continue;
      // If married to a rightward/leftward in-law branch (even if currently hidden),
      // nudge toward that edge so progressive +N expansion never shuffles siblings.
      for (const sp of r.spouses) {
        const spOrder = getBranchInfo(PEOPLE[sp.id].branch).order;
        if (spOrder > best + 25) best = Math.max(best, unit.avgBranchOrder + 12);
        else if (spOrder < best - 25) best = Math.min(best, unit.avgBranchOrder - 12);
      }
      if (subjectId && pid === subjectId) {
        best = unit.avgBranchOrder + 1; // keep DNA subject centered between older sibling & married right-edge sibling
      }
    }
    return best;
  }

  function sortRowUnits(units) {
    units.sort((a, b) => {
      // Keep siblings with identical desiredX ordered cleanly by affinity & birth year
      if (Math.abs(a.desiredX - b.desiredX) > 2) {
        return a.desiredX - b.desiredX;
      }
      const affA = getSiblingAffinity(a);
      const affB = getSiblingAffinity(b);
      if (affA !== affB) return affA - affB;
      if (a.minBirth !== b.minBirth) return a.minBirth - b.minBirth;
      return a.id.localeCompare(b.id);
    });
  }

  /**
   * Exact O(N) Pool Adjacent Violators (PAV) 1D overlap removal.
   * Guarantees zero overlapping units while keeping every merged cluster
   * centered on the exact mean of its desired positions (never drifting!).
   */
  function resolveRowOverlapsPAV(units) {
    if (units.length === 0) return;

    const blocks = [];

    for (let i = 0; i < units.length; i++) {
      const u = units[i];
      const block = {
        items: [{ unit: u, relOffset: 0 }],
        totalWidth: u.width,
        sumDesiredLeft: u.desiredX - u.width / 2,
        count: 1,
        leftEdge: u.desiredX - u.width / 2
      };
      blocks.push(block);

      // Merge backward while previous block overlaps current block
      while (blocks.length >= 2) {
        const curr = blocks[blocks.length - 1];
        const prev = blocks[blocks.length - 2];
        const lastPrevUnit = prev.items[prev.items.length - 1].unit;
        const firstCurrUnit = curr.items[0].unit;
        const minGap = gapBetweenUnits(lastPrevUnit, firstCurrUnit);

        if (prev.leftEdge + prev.totalWidth + minGap <= curr.leftEdge) {
          break;
        }

        // Merge curr into prev
        const shift = prev.totalWidth + minGap;
        for (const entry of curr.items) {
          prev.items.push({
            unit: entry.unit,
            relOffset: entry.relOffset + shift
          });
        }
        prev.totalWidth += minGap + curr.totalWidth;

        // Recompute optimal least-squares leftEdge for merged rigid block:
        // minimize sum_j (leftEdge + relOffset_j + w_j/2 - desiredX_j)^2
        let sumTargetLeft = 0;
        for (const entry of prev.items) {
          sumTargetLeft += (entry.unit.desiredX - entry.unit.width / 2 - entry.relOffset);
        }
        prev.count = prev.items.length;
        prev.leftEdge = sumTargetLeft / prev.count;

        blocks.pop();
      }
    }

    // Write final collision-free centers back to units
    for (const b of blocks) {
      for (const entry of b.items) {
        entry.unit.centerX = b.leftEdge + entry.relOffset + entry.unit.width / 2;
      }
    }
  }

  // =========================================================================
  // Tree DOM & SVG Rendering
  // =========================================================================

  function renderTree() {
    const totalPeople = Object.keys(PEOPLE).length;
    if (dom.visibleCounter) {
      dom.visibleCounter.textContent = `${state.visibleIds.size} / ${totalPeople}`;
    }

    if (state.visibleIds.size === 0) {
      dom.emptyState.classList.remove('hidden');
      dom.genLanes.innerHTML = '';
      dom.edgeLayer.innerHTML = '';
      dom.nodeLayer.innerHTML = '';
      return;
    }
    dom.emptyState.classList.add('hidden');

    state.layout = computeLayout(state.visibleIds);
    renderGenerationLanes();
    renderEdges();
    renderNodes();
    renderLegend();
    applyHighlightClasses();
  }

  function renderGenerationLanes() {
    const { rows, bounds } = state.layout;
    const laneWidth = Math.max(bounds.width + 160, 1200);
    const frag = document.createDocumentFragment();

    for (const row of rows) {
      const lane = document.createElement('div');
      lane.className = 'gen-lane';
      lane.style.top = `${row.y}px`;
      lane.style.left = `${bounds.minX - 40}px`;
      lane.style.width = `${laneWidth}px`;

      const lbl = document.createElement('span');
      lbl.className = 'gen-lane-label';
      lbl.textContent = getGenerationLabel(row.gen);
      lane.appendChild(lbl);

      frag.appendChild(lane);
    }

    dom.genLanes.innerHTML = '';
    dom.genLanes.appendChild(frag);
  }

  function svgEl(tag, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        el.setAttribute(k, String(v));
      }
    }
    return el;
  }

  function renderEdges() {
    const { nodes, bounds } = state.layout;
    const svg = dom.edgeLayer;
    const pad = 260;
    const svgW = Math.max(bounds.maxX + pad, 1000);
    const svgH = Math.max(bounds.maxY + pad, 800);

    svg.setAttribute('width', String(svgW));
    svg.setAttribute('height', String(svgH));
    svg.setAttribute('viewBox', `0 0 ${svgW} ${svgH}`);
    svg.innerHTML = '';

    const spouseGroup = svgEl('g', { class: 'edges-spouses' });
    const lineageGroup = svgEl('g', { class: 'edges-lineage' });
    const candidateGroup = svgEl('g', { class: 'edges-candidate' });
    const labelGroup = svgEl('g', { class: 'edges-labels' });
    const placedLabels = [];

    const unionAnchors = {}; // pairKey -> { x, y, leftId, rightId, isCandidate }

    // 1. Spouse & Candidate-Spouse Connectors
    for (const edge of EDGES) {
      if (edge.type !== 'spouse' && edge.type !== 'candidate-spouse') continue;
      const a = nodes[edge.from];
      const b = nodes[edge.to];
      if (!a || !b) continue;

      const isCand = edge.type === 'candidate-spouse';
      const L = a.cx <= b.cx ? a : b;
      const R = a.cx <= b.cx ? b : a;
      const key = pairKey(edge.from, edge.to);
      const sameRowAdjacent = L.gen === R.gen && (R.left - L.right) <= COUPLE_GAP + 18;

      let d;
      let anchorX;
      let anchorY;

      if (sameRowAdjacent) {
        anchorX = (L.right + R.left) / 2;
        anchorY = L.cy;
        d = `M ${L.right} ${L.cy} L ${R.left} ${R.cy}`;
      } else if (L.gen === R.gen) {
        const arcY = Math.max(L.bottom, R.bottom) + 18;
        anchorX = (L.cx + R.cx) / 2;
        anchorY = arcY;
        d = `M ${L.cx} ${L.bottom} Q ${anchorX} ${arcY + 12} ${R.cx} ${R.bottom}`;
      } else {
        anchorX = (L.cx + R.cx) / 2;
        anchorY = (L.cy + R.cy) / 2;
        d = `M ${L.cx} ${L.cy} C ${L.cx} ${anchorY}, ${R.cx} ${anchorY}, ${R.cx} ${R.cy}`;
      }

      unionAnchors[key] = { x: anchorX, y: anchorY, isCandidate: isCand, leftId: L.id, rightId: R.id };

      const path = svgEl('path', {
        d,
        class: `edge-path spouse${isCand ? ' candidate' : ''}`,
        'data-from': edge.from,
        'data-to': edge.to,
        'data-edge-type': edge.type
      });
      spouseGroup.appendChild(path);

      // Union diamond marker on horizontal adjacent unions
      if (sameRowAdjacent) {
        const marker = svgEl('rect', {
          x: anchorX - 3.5,
          y: anchorY - 3.5,
          width: 7,
          height: 7,
          transform: `rotate(45 ${anchorX} ${anchorY})`,
          class: `union-marker${isCand ? ' candidate' : ''}`,
          'data-from': edge.from,
          'data-to': edge.to
        });
        spouseGroup.appendChild(marker);
      }

      if (edge.label) {
        if (sameRowAdjacent) {
          // Place pill cleanly below the card row (out of [L.top, L.bottom]) so adjacent cards never clip it
          const lblY = Math.max(L.bottom, R.bottom) + 15;
          // Subtle vertical stem tying the marriage diamond to the label pill
          spouseGroup.appendChild(svgEl('path', {
            d: `M ${anchorX} ${anchorY + 4} L ${anchorX} ${lblY - 8}`,
            class: `edge-path spouse${isCand ? ' candidate' : ''}`,
            'data-from': edge.from,
            'data-to': edge.to,
            'data-edge-type': edge.type
          }));
          appendEdgeLabel(labelGroup, anchorX, lblY, truncate(edge.label, 24), !isCand, [edge.from, edge.to], placedLabels);
        } else {
          appendEdgeLabel(labelGroup, anchorX, anchorY + 12, truncate(edge.label, 24), !isCand, [edge.from, edge.to], placedLabels);
        }
      }
    }

    // 2. Verified Parent-Child Connectors (Grouped Family Buses!)
    // Group visible children by their visible verified parent set
    const familyBuses = new Map(); // parentSetKey -> { parents: [], children: [] }

    for (const childId of Object.keys(nodes)) {
      const visParents = REL[childId].parents
        .map(p => p.id)
        .filter(pid => Boolean(nodes[pid]))
        .sort();
      if (visParents.length === 0) continue;

      const key = visParents.join('+');
      if (!familyBuses.has(key)) {
        familyBuses.set(key, { parents: visParents, children: [] });
      }
      familyBuses.get(key).children.push(childId);
    }

    // Track horizontal bus intervals per row-gap to prevent bus overlap
    const rowBusLanes = new Map(); // gapKey -> [{ x1, x2, y }]

    function allocateBusY(gapKey, x1, x2, defaultY, minY, maxY) {
      if (!rowBusLanes.has(gapKey)) rowBusLanes.set(gapKey, []);
      const used = rowBusLanes.get(gapKey);
      const offsets = [0, -10, 10, -20, 20, -30, 30];
      for (const off of offsets) {
        const candY = Math.max(minY, Math.min(maxY, defaultY + off));
        const collides = used.some(seg =>
          Math.abs(seg.y - candY) < 7 && !(x2 + 8 < seg.x1 || x1 - 8 > seg.x2)
        );
        if (!collides) {
          used.push({ x1, x2, y: candY });
          return candY;
        }
      }
      used.push({ x1, x2, y: defaultY });
      return defaultY;
    }

    for (const fam of familyBuses.values()) {
      const pNodes = fam.parents.map(id => nodes[id]);
      const cNodes = fam.children.map(id => nodes[id]).sort((a, b) => a.cx - b.cx);

      // Determine trunk origin
      let trunkX;
      let trunkStartY;
      let needsIndividualParentDrop = false;

      if (pNodes.length === 2) {
        const pk = pairKey(pNodes[0].id, pNodes[1].id);
        const union = unionAnchors[pk];
        if (union && pNodes[0].gen === pNodes[1].gen) {
          trunkX = union.x;
          trunkStartY = union.y + 4;
        } else {
          trunkX = (pNodes[0].cx + pNodes[1].cx) / 2;
          trunkStartY = Math.max(pNodes[0].bottom, pNodes[1].bottom) + 22;
          needsIndividualParentDrop = true;
        }
      } else if (pNodes.length === 1) {
        trunkX = pNodes[0].cx;
        trunkStartY = pNodes[0].bottom;
      } else {
        trunkX = pNodes.reduce((s, n) => s + n.cx, 0) / pNodes.length;
        trunkStartY = Math.max(...pNodes.map(n => n.bottom)) + 22;
        needsIndividualParentDrop = true;
      }

      // Check if children are on the immediately next row below parents
      const maxParentBottom = Math.max(...pNodes.map(n => n.bottom));
      const minChildTop = Math.min(...cNodes.map(n => n.top));
      const isDirectNextRow = minChildTop > maxParentBottom && (minChildTop - maxParentBottom) <= ROW_GAP + 12;

      if (needsIndividualParentDrop) {
        for (const pn of pNodes) {
          const d = `M ${pn.cx} ${pn.bottom} C ${pn.cx} ${trunkStartY}, ${trunkX} ${pn.bottom + 8}, ${trunkX} ${trunkStartY}`;
          lineageGroup.appendChild(svgEl('path', {
            d,
            class: 'edge-path',
            'data-from': pn.id,
            'data-to': cNodes.map(c => c.id).join(','),
            'data-edge-type': 'parent'
          }));
        }
      }

      if (!isDirectNextRow) {
        // Cross-generation curved connectors
        for (const cn of cNodes) {
          const midY = (trunkStartY + cn.top) / 2;
          const d = `M ${trunkX} ${trunkStartY} C ${trunkX} ${midY}, ${cn.cx} ${midY}, ${cn.cx} ${cn.top}`;
          lineageGroup.appendChild(svgEl('path', {
            d,
            class: 'edge-path',
            'data-from': fam.parents.join(','),
            'data-to': cn.id,
            'data-edge-type': 'parent'
          }));
        }
        continue;
      }

      const gapKey = `${Math.round(maxParentBottom)}-${Math.round(minChildTop)}`;
      const spanMinX = Math.min(trunkX, cNodes[0].cx);
      const spanMaxX = Math.max(trunkX, cNodes[cNodes.length - 1].cx);
      const defaultBusY = maxParentBottom + ROW_GAP * 0.48;
      const busY = allocateBusY(gapKey, spanMinX, spanMaxX, defaultBusY, maxParentBottom + 18, minChildTop - 18);

      // Draw individual rounded orthogonal path per child so per-person highlighting lights up the exact lineage!
      for (const cn of cNodes) {
        const d = buildOrthogonalDropPath(trunkX, trunkStartY, cn.cx, cn.top, busY);
        lineageGroup.appendChild(svgEl('path', {
          d,
          class: 'edge-path',
          'data-from': fam.parents.join(','),
          'data-to': cn.id,
          'data-edge-type': 'parent'
        }));
      }
    }

    // 3. Candidate-Parent Connectors (Grouped by candidate parent spouse-pair if applicable!)
    const candGroupsByChild = new Map(); // childId -> [{ parents: [], label, edges: [] }]

    for (const childId of Object.keys(nodes)) {
      const candLinks = REL[childId].candidateParents.filter(cp => Boolean(nodes[cp.id]));
      if (candLinks.length === 0) continue;

      const used = new Set();
      const groups = [];

      for (const link of candLinks) {
        if (used.has(link.id)) continue;
        // Check if another candidate parent of this same child is their visible spouse
        const spouseMatch = candLinks.find(other =>
          other.id !== link.id && !used.has(other.id) && Boolean(unionAnchors[pairKey(link.id, other.id)])
        );
        if (spouseMatch) {
          used.add(link.id);
          used.add(spouseMatch.id);
          groups.push({
            parents: [link.id, spouseMatch.id],
            label: link.edge.label || spouseMatch.edge.label || 'Candidate parents',
            edges: [link.edge, spouseMatch.edge]
          });
        } else {
          used.add(link.id);
          groups.push({
            parents: [link.id],
            label: link.edge.label || 'Candidate link',
            edges: [link.edge]
          });
        }
      }
      candGroupsByChild.set(childId, groups);
    }

    for (const [childId, groups] of candGroupsByChild.entries()) {
      const cn = nodes[childId];
      const count = groups.length;

      groups.forEach((grp, idx) => {
        let startX;
        let startY;
        if (grp.parents.length === 2) {
          const union = unionAnchors[pairKey(grp.parents[0], grp.parents[1])];
          startX = union.x;
          startY = union.y + 4;
        } else {
          const pn = nodes[grp.parents[0]];
          startX = pn.cx;
          startY = pn.bottom;
        }

        // Spread arrival port cleanly when child has multiple candidate hypotheses (e.g. Frank Robert Donovan)
        const portSpread = count > 1 ? ((idx / (count - 1)) - 0.5) * 64 : 0;
        const endX = cn.cx + portSpread;
        const endY = cn.top;
        const midY = startY + (endY - startY) * 0.52;

        const d = `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`;
        candidateGroup.appendChild(svgEl('path', {
          d,
          class: 'edge-path candidate',
          'data-from': grp.parents.join(','),
          'data-to': childId,
          'data-edge-type': 'candidate-parent'
        }));

        if (grp.label) {
          // Place candidate-parent label squarely in an open row-gap (never straddling intermediate rows)
          const parentBottom = Math.max(...grp.parents.map(pid => nodes[pid].bottom));
          const isSkipGen = (endY - parentBottom) > (ROW_GAP + 24);
          let lx;
          let ly;
          if (isSkipGen) {
            // Place cleanly in the open row-gap directly above the child card
            const t = 0.88;
            lx = cubicPt(startX, startX, endX, endX, t);
            ly = endY - 36;
          } else {
            const t = count > 1 ? (0.58 + idx * 0.08) : 0.6;
            lx = cubicPt(startX, startX, endX, endX, t);
            const rawLy = cubicPt(startY, midY, midY, endY, t);
            ly = Math.max(parentBottom + 44, Math.min(endY - 18, rawLy));
          }
          appendEdgeLabel(labelGroup, lx, ly, truncate(grp.label, 24), false, [...grp.parents, childId], placedLabels);
        }
      });
    }

    // 4. Candidate-Sibling Connectors (Subtle dashed arc above row)
    for (const edge of EDGES) {
      if (edge.type !== 'candidate-sibling') continue;
      const a = nodes[edge.from];
      const b = nodes[edge.to];
      if (!a || !b) continue;

      const L = a.cx <= b.cx ? a : b;
      const R = a.cx <= b.cx ? b : a;
      const midX = (L.cx + R.cx) / 2;
      const apexY = Math.min(L.top, R.top) - 26;

      const d = `M ${L.cx} ${L.top} Q ${midX} ${apexY - 12} ${R.cx} ${R.top}`;
      candidateGroup.appendChild(svgEl('path', {
        d,
        class: 'edge-path candidate',
        'data-from': edge.from,
        'data-to': edge.to,
        'data-edge-type': 'candidate-sibling'
      }));

      const lbl = edge.label || 'Candidate sibling';
      appendEdgeLabel(labelGroup, midX, apexY - 4, truncate(lbl, 22), false, [edge.from, edge.to], placedLabels);
    }

    svg.appendChild(lineageGroup);
    svg.appendChild(candidateGroup);
    svg.appendChild(spouseGroup);
    svg.appendChild(labelGroup);
  }

  function buildOrthogonalDropPath(x1, y1, x2, y2, busY) {
    const dx = x2 - x1;
    if (Math.abs(dx) < 2) {
      return `M ${x1} ${y1} L ${x2} ${y2}`;
    }
    const r = Math.min(9, Math.abs(dx) / 2, Math.abs(busY - y1) / 2, Math.abs(y2 - busY) / 2);
    const dir = dx > 0 ? 1 : -1;
    return [
      `M ${x1} ${y1}`,
      `L ${x1} ${busY - r}`,
      `Q ${x1} ${busY} ${x1 + dir * r} ${busY}`,
      `L ${x2 - dir * r} ${busY}`,
      `Q ${x2} ${busY} ${x2} ${busY + r}`,
      `L ${x2} ${y2}`
    ].join(' ');
  }

  function cubicPt(p0, p1, p2, p3, t) {
    const mt = 1 - t;
    return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
  }

  function appendEdgeLabel(container, cx, cy, text, isNeutral, relatedIds, placedLabels) {
    const w = Math.max(46, text.length * 5.9 + 14);
    const h = 17;
    let finalY = cy;
    if (Array.isArray(placedLabels)) {
      let guard = 0;
      while (guard < 6 && placedLabels.some(b =>
        (cx - w / 2) < (b.x + b.w + 4) &&
        (b.x - 4) < (cx + w / 2) &&
        (finalY - h / 2) < (b.y + b.h + 3) &&
        (b.y - 3) < (finalY + h / 2)
      )) {
        finalY += h + 4;
        guard++;
      }
      placedLabels.push({ x: cx - w / 2, y: finalY - h / 2, w, h });
    }
    const g = svgEl('g', {
      class: 'edge-label-group',
      'data-related': relatedIds.join(',')
    });
    g.appendChild(svgEl('rect', {
      x: cx - w / 2,
      y: finalY - h / 2,
      width: w,
      height: h,
      rx: 8.5,
      class: `edge-label-rect${isNeutral ? ' neutral' : ''}`
    }));
    const tEl = svgEl('text', {
      x: cx,
      y: finalY + 0.5,
      class: `edge-label-text${isNeutral ? ' neutral' : ''}`
    });
    tEl.textContent = text;
    g.appendChild(tEl);
    container.appendChild(g);
  }

  function renderNodes() {
    const { nodes } = state.layout;
    const frag = document.createDocumentFragment();

    for (const id of Object.keys(nodes)) {
      const p = PEOPLE[id];
      const pos = nodes[id];
      const branch = getBranchInfo(p.branch);
      const status = getStatusInfo(p.status);
      const hiddenIds = getExpandableHiddenIds(id);
      const collapsibleIds = hiddenIds.length === 0 ? getCollapsibleIds(id) : [];
      const dnaCount = (PERSON_DNA[id] || []).length;
      const docs = getPersonDocuments(p);
      const portraitThumb = p.portrait ? deriveThumbPath(p.portrait) : null;

      const card = document.createElement('article');
      card.className = 'person-card';
      if (state.recentlyRevealed.has(id)) card.classList.add('newly-revealed');
      card.dataset.id = id;
      card.style.left = `${pos.x}px`;
      card.style.top = `${pos.y}px`;
      card.style.setProperty('--branch-color', getBranchColor(p.branch));
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `${p.name}, ${getPersonDates(p) || 'dates unknown'}, ${branch.label} branch`);

      const placeText = p.birthPlace || p.deathPlace || '';
      const fullDates = getPersonDates(p);
      const cardDates = getCardDates(p);

      let expandBtnHtml = '';
      if (hiddenIds.length > 0) {
        expandBtnHtml = `<button type="button" class="card-expand-btn" data-expand-id="${escapeHtml(id)}" title="Reveal ${hiddenIds.length} hidden connected relative${hiddenIds.length === 1 ? '' : 's'}">+${hiddenIds.length}</button>`;
      } else if (collapsibleIds.length > 0) {
        expandBtnHtml = `<button type="button" class="card-expand-btn collapse-mode" data-expand-id="${escapeHtml(id)}" title="Collapse ${collapsibleIds.length} expanded relative${collapsibleIds.length === 1 ? '' : 's'}">&minus;</button>`;
      }

      const docPipHtml = docs.length > 0
        ? `<span class="card-doc-pip" title="${docs.length} primary source scan${docs.length === 1 ? '' : 's'}"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>${docs.length}</span>`
        : '';

      const bodyHtml = portraitThumb
        ? `<div class="card-body has-portrait">
            <span class="card-portrait-wrap">
              <img class="card-portrait" src="${escapeHtml(portraitThumb)}" alt="" loading="lazy">
            </span>
            <div class="card-body-text">
              <h3 class="card-name" title="${escapeHtml(p.name)}">${escapeHtml(p.name)}</h3>
              <p class="card-tagline">${escapeHtml(p.tagline || p.summary || '')}</p>
            </div>
          </div>`
        : `<div class="card-body">
            <h3 class="card-name" title="${escapeHtml(p.name)}">${escapeHtml(p.name)}</h3>
            <p class="card-tagline">${escapeHtml(p.tagline || p.summary || '')}</p>
          </div>`;

      card.innerHTML = `
        <div class="card-meta-row">
          <span class="card-branch-pill" title="${escapeHtml(branch.label)} · ${escapeHtml(status.label)}">
            <span class="status-dot ${escapeHtml(status.id)}"></span>
            <span>${escapeHtml(branch.label)}</span>
          </span>
          <span class="card-dates" title="${escapeHtml(fullDates)}">${escapeHtml(cardDates)}</span>
        </div>
        ${bodyHtml}
        <div class="card-footer">
          <span class="card-place" title="${escapeHtml(placeText)}">
            ${dnaCount > 0 ? `<span class="card-dna-pip" title="${dnaCount} AncestryDNA link${dnaCount === 1 ? '' : 's'}">DNA</span>` : ''}
            <span>${escapeHtml(placeText)}</span>
          </span>
          <span class="card-footer-right">
            ${docPipHtml}
            ${expandBtnHtml}
          </span>
        </div>
      `;

      if (portraitThumb) {
        const imgEl = card.querySelector('.card-portrait');
        if (imgEl) {
          imgEl.addEventListener('error', () => {
            const wrap = imgEl.closest('.card-portrait-wrap');
            if (wrap) wrap.style.display = 'none';
          });
        }
      }

      frag.appendChild(card);
    }

    dom.nodeLayer.innerHTML = '';
    dom.nodeLayer.appendChild(frag);
  }

  function applyHighlightClasses() {
    const selId = state.selectedId;
    const dnaId = state.activeDnaId;
    const dnaEntry = dnaId ? DNA_INDEX[dnaId] : null;
    const dnaSubjectId = DATA.dna && DATA.dna.subjectId ? DATA.dna.subjectId : null;

    // Direct family neighbor set for selected card
    const relatedSet = new Set();
    if (selId && REL[selId]) {
      relatedSet.add(selId);
      for (const nid of REL[selId].directNeighbors) relatedSet.add(nid);
      for (const sib of REL[selId].siblings) relatedSet.add(sib);
    }

    // Update card classes
    const cardEls = dom.nodeLayer.querySelectorAll('.person-card');
    cardEls.forEach(card => {
      const id = card.dataset.id;
      card.classList.toggle('selected', id === selId);
      card.classList.toggle('related-highlight', Boolean(selId) && id !== selId && relatedSet.has(id));

      if (dnaEntry) {
        const isMatch = dnaEntry.personIds.has(id);
        const isSubj = id === dnaSubjectId;
        card.classList.toggle('dna-match', isMatch);
        card.classList.toggle('dna-subject', !isMatch && isSubj);
        card.classList.toggle('dna-dimmed', !isMatch && !isSubj);
      } else {
        card.classList.remove('dna-match', 'dna-subject', 'dna-dimmed');
      }
    });

    // Update SVG edges & markers
    const edgeEls = dom.edgeLayer.querySelectorAll('.edge-path, .union-marker');
    edgeEls.forEach(el => {
      const fromList = (el.getAttribute('data-from') || '').split(',').filter(Boolean);
      const toList = (el.getAttribute('data-to') || '').split(',').filter(Boolean);
      const touchesSel = Boolean(selId) && (fromList.includes(selId) || toList.includes(selId));

      if (dnaEntry) {
        const matchTouch = fromList.some(id => dnaEntry.personIds.has(id) || id === dnaSubjectId) &&
                           toList.some(id => dnaEntry.personIds.has(id) || id === dnaSubjectId);
        el.classList.toggle('highlighted', matchTouch || touchesSel);
        el.classList.toggle('dimmed', !matchTouch && !touchesSel);
      } else if (selId) {
        el.classList.toggle('highlighted', touchesSel);
        el.classList.toggle('dimmed', !touchesSel);
      } else {
        el.classList.remove('highlighted', 'dimmed');
      }
    });

    const lblEls = dom.edgeLayer.querySelectorAll('.edge-label-group');
    lblEls.forEach(el => {
      const relList = (el.getAttribute('data-related') || '').split(',').filter(Boolean);
      if (dnaEntry) {
        const active = relList.some(id => dnaEntry.personIds.has(id));
        el.classList.toggle('dimmed', !active);
      } else if (selId) {
        el.classList.toggle('dimmed', !relList.includes(selId));
      } else {
        el.classList.remove('dimmed');
      }
    });
  }

  // =========================================================================
  // Camera, Pan, Zoom & Animated Transitions
  // =========================================================================

  function applyCameraTransform() {
    const { x, y, scale } = state.camera;
    dom.world.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;

    // Sync subtle dot grid with world pan/zoom for tactile map feel
    const gridSize = Math.max(12, Math.min(48, 24 * scale));
    dom.workspace.style.backgroundSize = `${gridSize}px ${gridSize}px, 100% 100%`;
    dom.workspace.style.backgroundPosition = `${x % gridSize}px ${y % gridSize}px, 0 0`;

    if (dom.zoomReadout) {
      dom.zoomReadout.textContent = `${Math.round(scale * 100)}%`;
    }
  }

  function animateCameraTo(targetX, targetY, targetScale, durationMs) {
    if (state.animFrame) {
      cancelAnimationFrame(state.animFrame);
      state.animFrame = null;
    }

    const startX = state.camera.x;
    const startY = state.camera.y;
    const startScale = state.camera.scale;
    const clampedScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale));

    if (!durationMs || durationMs <= 0) {
      state.camera.x = targetX;
      state.camera.y = targetY;
      state.camera.scale = clampedScale;
      applyCameraTransform();
      return;
    }

    const t0 = performance.now();
    function step(now) {
      const elapsed = now - t0;
      const p = Math.min(1, elapsed / durationMs);
      const ease = 1 - Math.pow(1 - p, 3); // cubic ease-out

      state.camera.x = startX + (targetX - startX) * ease;
      state.camera.y = startY + (targetY - startY) * ease;
      state.camera.scale = startScale + (clampedScale - startScale) * ease;
      applyCameraTransform();

      if (p < 1) {
        state.animFrame = requestAnimationFrame(step);
      } else {
        state.animFrame = null;
      }
    }
    state.animFrame = requestAnimationFrame(step);
  }

  function getEffectiveViewportCenter() {
    const rect = dom.viewport.getBoundingClientRect();
    let leftInset = 0;
    let rightInset = 0;
    if (!dom.dossierDrawer.classList.contains('hidden') && rect.width > 900) {
      rightInset = dom.dossierDrawer.offsetWidth + 16;
    }
    const leftPanelOpen =
      (dom.dnaPanel && !dom.dnaPanel.classList.contains('hidden')) ||
      (dom.timelinePanel && !dom.timelinePanel.classList.contains('hidden')) ||
      (dom.sourcesPanel && !dom.sourcesPanel.classList.contains('hidden'));
    if (leftPanelOpen && rect.width > 960) {
      leftInset = 404;
    }
    return {
      cx: leftInset + (rect.width - leftInset - rightInset) / 2,
      cy: rect.height / 2,
      availW: Math.max(260, rect.width - leftInset - rightInset),
      availH: Math.max(220, rect.height)
    };
  }

  function fitToViewport(options) {
    const opts = options || {};
    const { bounds } = state.layout;
    if (!bounds || bounds.width <= 0) return;

    const vp = getEffectiveViewportCenter();
    const padX = 88;
    const padY = 84;
    const scaleX = (vp.availW - padX) / Math.max(bounds.width, CARD_W);
    const scaleY = (vp.availH - padY) / Math.max(bounds.height, CARD_H);
    let targetScale = Math.min(scaleX, scaleY, opts.maxScale || 1.0);
    targetScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale));

    // If initial preset load would shrink huge graph too tiny, center cleanly on focusId at readable scale
    if (opts.preferReadableFocus && opts.focusId && state.layout.nodes[opts.focusId] && targetScale < 0.56) {
      panToNode(opts.focusId, { scale: 0.78, animate: opts.animate !== false });
      return;
    }

    const worldCenterX = bounds.minX + bounds.width / 2;
    const worldCenterY = bounds.minY + bounds.height / 2;
    const targetX = vp.cx - worldCenterX * targetScale;
    const targetY = vp.cy - worldCenterY * targetScale;

    animateCameraTo(targetX, targetY, targetScale, opts.animate === false ? 0 : 320);
  }

  function panToNode(personId, options) {
    const opts = options || {};
    const node = state.layout.nodes[personId];
    if (!node) return;

    const vp = getEffectiveViewportCenter();
    const targetScale = opts.scale || Math.max(0.84, Math.min(1.12, state.camera.scale));
    const targetX = vp.cx - node.cx * targetScale;
    const targetY = vp.cy - node.cy * targetScale;

    animateCameraTo(targetX, targetY, targetScale, opts.animate === false ? 0 : 340);
  }

  function reRenderKeepingAnchor(anchorId) {
    const oldPos = state.layout.nodes[anchorId];
    const oldScreenX = oldPos ? oldPos.cx * state.camera.scale + state.camera.x : null;
    const oldScreenY = oldPos ? oldPos.cy * state.camera.scale + state.camera.y : null;

    renderTree();

    const newPos = state.layout.nodes[anchorId];
    if (newPos && oldScreenX !== null) {
      const targetX = oldScreenX - newPos.cx * state.camera.scale;
      const targetY = oldScreenY - newPos.cy * state.camera.scale;
      animateCameraTo(targetX, targetY, state.camera.scale, 260);
    }
    renderStatusBanner();
  }

  function zoomAtPoint(factor, clientX, clientY) {
    if (state.animFrame) {
      cancelAnimationFrame(state.animFrame);
      state.animFrame = null;
    }
    const rect = dom.viewport.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;

    const oldScale = state.camera.scale;
    const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, oldScale * factor));
    if (Math.abs(newScale - oldScale) < 0.0001) return;

    const worldX = (px - state.camera.x) / oldScale;
    const worldY = (py - state.camera.y) / oldScale;

    state.camera.scale = newScale;
    state.camera.x = px - worldX * newScale;
    state.camera.y = py - worldY * newScale;
    applyCameraTransform();
  }

  function zoomByCenter(factor) {
    const rect = dom.viewport.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const targetScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, state.camera.scale * factor));
    const px = rect.width / 2;
    const py = rect.height / 2;
    const worldX = (px - state.camera.x) / state.camera.scale;
    const worldY = (py - state.camera.y) / state.camera.scale;
    animateCameraTo(px - worldX * targetScale, py - worldY * targetScale, targetScale, 180);
  }

  function setupPointerPanZoom() {
    let pointerDown = false;
    let dragged = false;
    let activePointerId = null;
    let startX = 0;
    let startY = 0;
    let camStartX = 0;
    let camStartY = 0;

    dom.viewport.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      // Ignore direct clicks on expand button
      if (e.target.closest('.card-expand-btn')) return;

      if (state.animFrame) {
        cancelAnimationFrame(state.animFrame);
        state.animFrame = null;
      }

      pointerDown = true;
      dragged = false;
      activePointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      camStartX = state.camera.x;
      camStartY = state.camera.y;
    });

    window.addEventListener('pointermove', (e) => {
      if (!pointerDown || e.pointerId !== activePointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!dragged && Math.hypot(dx, dy) > 5) {
        dragged = true;
        dom.viewport.classList.add('dragging');
      }

      if (dragged) {
        state.camera.x = camStartX + dx;
        state.camera.y = camStartY + dy;
        applyCameraTransform();
      }
    });

    window.addEventListener('pointerup', (e) => {
      if (!pointerDown || e.pointerId !== activePointerId) return;
      pointerDown = false;
      activePointerId = null;
      dom.viewport.classList.remove('dragging');

      // Clicking empty canvas deselects card & closes dossier gently
      if (!dragged && !e.target.closest('.person-card')) {
        if (state.selectedId) {
          closeDossier();
        }
      }
      if (dragged) {
        // Suppress accidental click right after drag release
        dom.viewport.dataset.justDragged = '1';
        window.setTimeout(() => { delete dom.viewport.dataset.justDragged; }, 60);
      }
    });

    dom.viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = -e.deltaY;
      const factor = delta > 0 ? 1.12 : 1 / 1.12;
      zoomAtPoint(factor, e.clientX, e.clientY);
    }, { passive: false });

    // Delegated clicks on node cards and +N expand buttons
    dom.nodeLayer.addEventListener('click', (e) => {
      if (dom.viewport.dataset.justDragged) return;

      const expandBtn = e.target.closest('.card-expand-btn');
      if (expandBtn) {
        e.stopPropagation();
        const expandId = expandBtn.dataset.expandId;
        if (expandId) expandFromNode(expandId);
        return;
      }

      const card = e.target.closest('.person-card');
      if (card && card.dataset.id) {
        e.stopPropagation();
        selectPerson(card.dataset.id, { openDossier: true, panTo: false });
      }
    });

    dom.nodeLayer.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.person-card');
      if (card && card.dataset.id && !e.target.closest('.card-expand-btn')) {
        e.preventDefault();
        selectPerson(card.dataset.id, { openDossier: true, panTo: true });
      }
    });
  }

  // =========================================================================
  // Selection, Jump-to-Person & Dossier Slide-Over Drawer
  // =========================================================================

  function jumpToPerson(personId, options) {
    if (!PEOPLE[personId]) return;
    const opts = options || {};
    let added = false;

    if (!state.visibleIds.has(personId)) {
      state.visibleIds.add(personId);
      state.recentlyRevealed = new Set([personId]);
      state.activePresetId = null;
      updatePresetButtons();
      added = true;
    }

    state.selectedId = personId;
    if (added) {
      renderTree();
      window.setTimeout(() => { state.recentlyRevealed.clear(); }, 1600);
    } else {
      applyHighlightClasses();
    }

    renderDossier(personId);
    renderStatusBanner();
    panToNode(personId, { animate: opts.animate !== false });
  }

  function selectPerson(personId, options) {
    if (!PEOPLE[personId]) return;
    const opts = options || {};
    state.selectedId = personId;
    applyHighlightClasses();

    if (opts.openDossier !== false) {
      renderDossier(personId);
    }
    if (opts.panTo) {
      panToNode(personId, { animate: opts.animate !== false });
    }
  }

  function closeDossier() {
    state.selectedId = null;
    dom.dossierDrawer.classList.add('hidden');
    applyHighlightClasses();
  }

  function renderDossier(personId) {
    const p = PEOPLE[personId];
    if (!p) return;

    const branch = getBranchInfo(p.branch);
    const status = getStatusInfo(p.status);
    const branchColor = getBranchColor(p.branch);
    const rel = REL[personId];
    const hiddenIds = getExpandableHiddenIds(personId);
    const dnaIds = PERSON_DNA[personId] || [];
    const docs = getPersonDocuments(p);
    const portraitFile = safeAssetPath(p.portrait);
    const portraitThumb = portraitFile ? deriveThumbPath(portraitFile) : null;

    const akaParts = [];
    if (p.maidenName) akaParts.push(`née ${p.maidenName}`);
    const nicks = formatNicknames(p.nicknames);
    if (nicks) akaParts.push(`aka ${nicks}`);

    // Vitals grid rows
    const vitals = [];
    const datesText = getPersonDates(p);
    if (datesText) vitals.push({ label: 'Dates', value: datesText, mono: true });
    if (p.birthPlace) vitals.push({ label: 'Born', value: p.birthPlace });
    if (p.deathPlace) vitals.push({ label: 'Died', value: p.deathPlace });
    vitals.push({ label: 'Lineage', value: getGenerationLabel(p.generation) });

    // DNA Chips HTML
    let dnaHtml = '';
    if (dnaIds.length > 0) {
      const chips = dnaIds.map(id => {
        const entry = DNA_INDEX[id];
        if (!entry) return '';
        const isActive = state.activeDnaId === id;
        const pctTag = typeof entry.pct === 'number' ? `<span class="dna-chip-pct">${entry.pct}%</span>` : '';
        return `
          <button type="button" class="dna-chip${isActive ? ' active' : ''}" data-dna-id="${escapeHtml(id)}" title="Highlight matching ancestors on the tree">
            <span>${escapeHtml(entry.title)}</span>
            ${pctTag}
          </button>
        `;
      }).join('');
      if (chips) {
        dnaHtml = `
          <section class="dossier-section">
            <h3 class="section-heading">AncestryDNA Connections</h3>
            <div class="dna-chip-list">${chips}</div>
          </section>
        `;
      }
    }

    // Primary Sources Gallery (Scans, PDFs & Archival Photographs)
    let docsGalleryHtml = '';
    if (docs.length > 0) {
      const cards = docs.map((doc, idx) => {
        const dt = getDocTypeInfo(doc.type);
        const dtColor = getDocTypeColor(doc.type);
        const previewHtml = (doc.isPdf && !doc.thumb)
          ? `<span class="doc-pdf-cover">
               <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                 <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                 <polyline points="14 2 14 8 20 8"></polyline>
                 <line x1="8" y1="13" x2="16" y2="13"></line>
                 <line x1="8" y1="17" x2="13" y2="17"></line>
               </svg>
               <span class="doc-pdf-chip">PDF Document</span>
             </span>`
          : `<img class="doc-thumb-img" src="${escapeHtml(doc.thumb || doc.file)}" alt="${escapeHtml(doc.title)}" loading="lazy">
             <span class="doc-thumb-fallback hidden">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                 <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                 <polyline points="14 2 14 8 20 8"></polyline>
               </svg>
               <span>${escapeHtml(dt.label)}</span>
             </span>
             ${doc.isPdf ? '<span class="doc-pdf-corner">PDF</span>' : ''}`;
        return `
          <div class="doc-card">
            <button type="button" class="doc-card-open" data-doc-idx="${idx}" title="Open ${doc.isPdf ? 'PDF document' : 'high-resolution scan'}: ${escapeHtml(doc.title)}">
              <span class="doc-thumb-wrap">
                ${previewHtml}
                <span class="doc-thumb-overlay">
                  <span class="doc-type-badge doc-type-${escapeHtml(dt.id)}" style="--doc-color: ${escapeHtml(dtColor)};">${escapeHtml(dt.label)}</span>
                  ${doc.year ? `<span class="doc-year-pill">${escapeHtml(doc.year)}</span>` : ''}
                </span>
              </span>
              <span class="doc-card-body">
                <span class="doc-card-title">${escapeHtml(doc.title)}</span>
                ${doc.notes ? `<span class="doc-card-note">${escapeHtml(doc.notes)}</span>` : ''}
              </span>
            </button>
            <div class="doc-card-actions">
              <button type="button" class="doc-print-btn" data-doc-print-idx="${idx}" title="Open crisp computer-printed version (Typed Print)">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="8" y1="13" x2="16" y2="13"></line>
                  <line x1="8" y1="17" x2="14" y2="17"></line>
                </svg>
                <span>Print View</span>
              </button>
            </div>
          </div>
        `;
      }).join('');
      docsGalleryHtml = `
        <section class="dossier-section">
          <h3 class="section-heading">Primary Sources (${docs.length})</h3>
          <div class="doc-grid">${cards}</div>
        </section>
      `;
    }

    // Tidbits HTML
    let tidbitsHtml = '';
    if (Array.isArray(p.tidbits) && p.tidbits.length > 0) {
      const cards = p.tidbits.map(tb => {
        if (typeof tb === 'string') {
          return `<div class="tidbit-card"><p class="tidbit-text">${escapeHtml(tb)}</p></div>`;
        }
        if (!tb) return '';
        const conf = tb.confidence ? getStatusInfo(tb.confidence) : null;
        return `
          <div class="tidbit-card">
            <div class="tidbit-head">
              <h4 class="tidbit-title">${escapeHtml(tb.title || 'Archival Note')}</h4>
              ${conf ? `<span class="tidbit-conf ${escapeHtml(conf.id)}">${escapeHtml(conf.short)}</span>` : ''}
            </div>
            <p class="tidbit-text">${escapeHtml(tb.text || '')}</p>
          </div>
        `;
      }).join('');
      tidbitsHtml = `
        <section class="dossier-section">
          <h3 class="section-heading">Archival Findings &amp; Tidbits</h3>
          <div class="tidbit-list">${cards}</div>
        </section>
      `;
    }

    // Family Links grouped by role
    const familyGroupsHtml = buildDossierFamilyLinks(rel);

    // Chart Corrections / Notes
    let chartNotesHtml = '';
    if (p.chartNotes) {
      let inner = '';
      if (Array.isArray(p.chartNotes)) {
        inner = `<ul>${p.chartNotes.filter(Boolean).map(n => `<li>${escapeHtml(n)}</li>`).join('')}</ul>`;
      } else {
        inner = escapeHtml(p.chartNotes);
      }
      chartNotesHtml = `
        <section class="dossier-section">
          <h3 class="section-heading">Chart Corrections &amp; Verification Notes</h3>
          <div class="chart-callout">${inner}</div>
        </section>
      `;
    }

    // Next Primary Lookups
    let lookupsHtml = '';
    if (Array.isArray(p.nextLookups) && p.nextLookups.length > 0) {
      const items = p.nextLookups.map(item => {
        if (typeof item === 'string') return `<li>${escapeHtml(item)}</li>`;
        if (item && (item.label || item.text)) {
          return `<li>${escapeHtml(item.label ? `${item.label}: ${item.text || ''}` : item.text)}</li>`;
        }
        return '';
      }).join('');
      if (items) {
        lookupsHtml = `
          <section class="dossier-section">
            <h3 class="section-heading">Next Primary Lookups</h3>
            <ul class="lookup-list">${items}</ul>
          </section>
        `;
      }
    }

    // Primary Sources
    let sourcesHtml = '';
    if (Array.isArray(p.sources) && p.sources.length > 0) {
      const links = p.sources.map(src => {
        if (typeof src === 'string') {
          const u = safeUrl(src);
          return u
            ? `<a class="source-link" href="${escapeHtml(u)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(u)}</span><span class="source-ext">&#8599;</span></a>`
            : `<span class="source-link"><span>${escapeHtml(src)}</span></span>`;
        }
        if (!src) return '';
        const label = src.label || src.title || src.url || 'Source';
        const u = safeUrl(src.url);
        if (u) {
          return `<a class="source-link" href="${escapeHtml(u)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(label)}</span><span class="source-ext">&#8599;</span></a>`;
        }
        return `<span class="source-link"><span>${escapeHtml(label)}</span></span>`;
      }).join('');
      if (links) {
        sourcesHtml = `
          <section class="dossier-section">
            <h3 class="section-heading">Primary Sources &amp; References</h3>
            <div class="source-list">${links}</div>
          </section>
        `;
      }
    }

    const expandLabel = hiddenIds.length > 0
      ? `Expand Connected (+${hiddenIds.length})`
      : 'All Links Visible';

    const portraitBtnHtml = portraitFile
      ? `<button type="button" class="dossier-portrait-btn" id="dossier-portrait-btn" title="View archival portrait in lightbox">
           <img class="dossier-portrait-img" src="${escapeHtml(portraitThumb || portraitFile)}" alt="${escapeHtml(p.name)} portrait" loading="lazy">
         </button>`
      : '';

    dom.dossierContent.innerHTML = `
      <div class="dossier-header" style="--branch-color: ${escapeHtml(branchColor)};">
        <div class="dossier-badges">
          <div class="dossier-badge-group">
            <span class="branch-badge">
              <span class="branch-dot" style="background: ${escapeHtml(branchColor)};"></span>
              <span>${escapeHtml(branch.label)}</span>
            </span>
            <span class="status-badge ${escapeHtml(status.id)}">${escapeHtml(status.label)}</span>
          </div>
          <button type="button" class="close-btn" id="dossier-close-btn" aria-label="Close dossier">&times;</button>
        </div>
        <div class="dossier-identity">
          ${portraitBtnHtml}
          <div class="dossier-identity-text">
            <h2 class="dossier-name">${escapeHtml(p.name)}</h2>
            ${akaParts.length > 0 ? `<div class="dossier-aka">${escapeHtml(akaParts.join(' · '))}</div>` : ''}
            <div class="dossier-vitals">
              ${vitals.map(v => `
                <span class="vital-label">${escapeHtml(v.label)}</span>
                <span class="vital-value${v.mono ? ' mono' : ''}">${escapeHtml(v.value)}</span>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="dossier-actions">
        <button type="button" class="action-btn primary" data-dossier-action="focus">Focus Tree Here</button>
        <button type="button" class="action-btn" data-dossier-action="expand"${hiddenIds.length === 0 ? ' disabled' : ''}>${escapeHtml(expandLabel)}</button>
        <button type="button" class="action-btn" data-dossier-action="center">Center</button>
      </div>

      <div class="dossier-scroll">
        ${(p.tagline || p.summary) ? `
          <section class="dossier-section">
            <h3 class="section-heading">Overview</h3>
            ${p.tagline ? `<p class="dossier-tagline" style="--branch-color: ${escapeHtml(branchColor)};">${escapeHtml(p.tagline)}</p>` : ''}
            ${p.summary ? `<p class="dossier-summary">${escapeHtml(p.summary)}</p>` : ''}
          </section>
        ` : ''}

        ${dnaHtml}
        ${docsGalleryHtml}
        ${tidbitsHtml}
        ${familyGroupsHtml}
        ${chartNotesHtml}
        ${lookupsHtml}
        ${sourcesHtml}
      </div>
    `;

    dom.dossierDrawer.classList.remove('hidden');

    // Bind interactive controls inside freshly rendered dossier
    const closeBtn = document.getElementById('dossier-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeDossier);

    const portraitBtn = document.getElementById('dossier-portrait-btn');
    if (portraitBtn && portraitFile) {
      const pImg = portraitBtn.querySelector('.dossier-portrait-img');
      if (pImg) {
        pImg.addEventListener('error', () => { portraitBtn.style.display = 'none'; });
      }
      portraitBtn.addEventListener('click', () => {
        const matchIdx = docs.findIndex(d => d.file === portraitFile);
        if (matchIdx >= 0) {
          openLightbox(docs, matchIdx);
        } else {
          openLightbox([{
            file: portraitFile,
            thumb: portraitThumb || portraitFile,
            title: `${p.name} — Archival Portrait`,
            year: p.birthYear || '',
            type: 'photo',
            citation: '',
            notes: p.tagline || '',
            personIds: [p.id]
          }], 0);
        }
      });
    }

    dom.dossierContent.querySelectorAll('.doc-thumb-img').forEach(img => {
      img.addEventListener('error', () => {
        img.classList.add('hidden');
        const fb = img.parentElement && img.parentElement.querySelector('.doc-thumb-fallback');
        if (fb) fb.classList.remove('hidden');
      });
    });

    dom.dossierContent.querySelectorAll('[data-doc-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.docIdx, 10);
        if (!Number.isNaN(idx) && docs[idx]) {
          openLightbox(docs, idx, 'scan');
        }
      });
    });

    dom.dossierContent.querySelectorAll('[data-doc-print-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.docPrintIdx, 10);
        if (!Number.isNaN(idx) && docs[idx]) {
          openLightbox(docs, idx, 'print');
        }
      });
    });

    dom.dossierContent.querySelectorAll('[data-dossier-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.dossierAction;
        if (act === 'focus') focusTreeOnPerson(personId);
        else if (act === 'expand') expandFromNode(personId);
        else if (act === 'center') panToNode(personId, { scale: Math.max(0.92, state.camera.scale), animate: true });
      });
    });

    dom.dossierContent.querySelectorAll('[data-jump-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.jumpId;
        if (targetId) jumpToPerson(targetId);
      });
    });

    dom.dossierContent.querySelectorAll('[data-dna-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dnaId = btn.dataset.dnaId;
        if (dnaId) toggleDnaHighlight(dnaId);
      });
    });
  }

  function buildDossierFamilyLinks(rel) {
    if (!rel) return '';

    function renderGroup(title, items, isCandidate) {
      if (!items || items.length === 0) return '';
      const btns = items.map(item => {
        const target = PEOPLE[item.id];
        if (!target) return '';
        const col = getBranchColor(target.branch);
        const isHidden = !state.visibleIds.has(item.id);
        const noteParts = [item.role, item.label, item.note].filter(Boolean);
        return `
          <button type="button" class="rel-link-btn${isCandidate ? ' candidate' : ''}" data-jump-id="${escapeHtml(item.id)}">
            <span class="rel-link-left">
              <span class="branch-dot" style="background: ${escapeHtml(col)};"></span>
              <span class="rel-link-info">
                <span class="rel-link-name">${escapeHtml(target.name)}</span>
                ${noteParts.length > 0 ? `<span class="rel-link-note">${escapeHtml(noteParts.join(' · '))}</span>` : ''}
              </span>
            </span>
            <span class="rel-link-right">
              ${isHidden ? '<span class="rel-hidden-tag">Show</span>' : ''}
              <span class="rel-link-dates" title="${escapeHtml(getPersonDates(target))}">${escapeHtml(getCardDates(target))}</span>
            </span>
          </button>
        `;
      }).join('');
      return `
        <div class="rel-group">
          <div class="rel-group-label">${escapeHtml(title)}</div>
          <div class="rel-list">${btns}</div>
        </div>
      `;
    }

    const parents = rel.parents.map(x => ({ id: x.id, label: x.edge.label, note: x.edge.note }));
    const spouses = rel.spouses.map(x => ({ id: x.id, label: x.edge.label, note: x.edge.note }));
    const siblings = rel.siblings.map(id => ({ id }));
    const children = rel.children.map(x => ({ id: x.id, label: x.edge.label, note: x.edge.note }));

    const candidates = [
      ...rel.candidateParents.map(x => ({ id: x.id, role: 'Candidate Parent', label: x.edge.label, note: x.edge.note })),
      ...rel.candidateSpouses.map(x => ({ id: x.id, role: 'Candidate Spouse', label: x.edge.label, note: x.edge.note })),
      ...rel.candidateSiblings.map(x => ({ id: x.id, role: 'Candidate Sibling', label: x.edge.label, note: x.edge.note })),
      ...rel.candidateChildren.map(x => ({ id: x.id, role: 'Candidate Child', label: x.edge.label, note: x.edge.note }))
    ];

    const combined = [
      renderGroup('Parents', parents, false),
      renderGroup('Spouses', spouses, false),
      renderGroup('Siblings', siblings, false),
      renderGroup('Children', children, false),
      renderGroup('Possible / Candidate Links', candidates, true)
    ].filter(Boolean).join('');

    if (!combined) return '';
    return `
      <section class="dossier-section">
        <h3 class="section-heading">Family Links</h3>
        ${combined}
      </section>
    `;
  }

  // =========================================================================
  // Presets & Top Bar
  // =========================================================================

  function renderPresets() {
    dom.presetBar.innerHTML = '';
    for (const pr of PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-btn';
      btn.dataset.presetId = pr.id;
      btn.textContent = pr.shortLabel;
      btn.title = pr.description ? `${pr.label} — ${pr.description}` : pr.label;
      btn.addEventListener('click', () => activatePreset(pr.id, { animate: true }));
      dom.presetBar.appendChild(btn);
    }
    updatePresetButtons();
  }

  function updatePresetButtons() {
    dom.presetBar.querySelectorAll('.preset-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.presetId === state.activePresetId);
    });
  }

  function activatePreset(presetId, options) {
    const opts = options || {};
    const pr = PRESETS.find(p => p.id === presetId) || PRESETS[0];
    if (!pr) return;

    const ids = pr.visibleIds === 'ALL' ? Object.keys(PEOPLE) : pr.visibleIds;
    state.visibleIds = new Set(ids.filter(id => Boolean(PEOPLE[id])));
    state.activePresetId = pr.id;
    state.expandedByNode.clear();
    state.recentlyRevealed.clear();
    if (state.selectedId && !state.visibleIds.has(state.selectedId)) {
      closeDossier();
    }

    updatePresetButtons();
    renderTree();
    renderStatusBanner();
    fitToViewport({
      animate: opts.animate !== false,
      preferReadableFocus: true,
      focusId: pr.focusId
    });
  }

  // =========================================================================
  // Instant Full-Text Search (/)
  // =========================================================================

  function runSearch(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) {
      state.searchMatches = [];
      state.searchActiveIndex = -1;
      dom.searchResults.classList.add('hidden');
      dom.searchResults.innerHTML = '';
      return;
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const scored = [];

    for (const p of Object.values(PEOPLE)) {
      const fields = [
        { text: p.name || '', weight: 100 },
        { text: p.maidenName || '', weight: 90 },
        { text: formatNicknames(p.nicknames), weight: 85 },
        { text: p.dates || '', weight: 40 },
        { text: p.birthPlace || '', weight: 65 },
        { text: p.deathPlace || '', weight: 55 },
        { text: p.tagline || '', weight: 60 },
        { text: p.summary || '', weight: 45 },
        { text: Array.isArray(p.chartNotes) ? p.chartNotes.join(' ') : (p.chartNotes || ''), weight: 35 }
      ];

      if (Array.isArray(p.tidbits)) {
        for (const tb of p.tidbits) {
          if (typeof tb === 'string') {
            fields.push({ text: tb, weight: 50 });
          } else if (tb) {
            fields.push({ text: tb.title || '', weight: 62 });
            fields.push({ text: tb.text || '', weight: 48 });
          }
        }
      }

      const personDocs = [
        ...(Array.isArray(p.documents) ? p.documents : []),
        ...(Array.isArray(p.primaryDocs) ? p.primaryDocs : [])
      ];
      if (personDocs.length) {
        for (const doc of personDocs) {
          if (!doc) continue;
          if (doc.title) fields.push({ text: doc.title, weight: 52 });
          if (doc.notes) fields.push({ text: doc.notes, weight: 42 });
          if (doc.citation) fields.push({ text: doc.citation, weight: 32 });
          if (doc.transcript) fields.push({ text: doc.transcript, weight: 38 });
        }
      }

      const fullBlob = fields.map(f => f.text).join(' ').toLowerCase();
      if (!terms.every(t => fullBlob.includes(t))) continue;

      let bestScore = 0;
      let bestSnippet = p.tagline || p.summary || '';

      for (const f of fields) {
        const lower = f.text.toLowerCase();
        if (!lower) continue;
        let hitCount = 0;
        let firstIdx = -1;
        for (const t of terms) {
          const idx = lower.indexOf(t);
          if (idx !== -1) {
            hitCount++;
            if (firstIdx === -1 || idx < firstIdx) firstIdx = idx;
          }
        }
        if (hitCount > 0) {
          let score = f.weight * hitCount;
          if (lower.includes(q)) score += 35;
          if (firstIdx === 0) score += 15;
          if (score > bestScore) {
            bestScore = score;
            if (f.text !== p.name) {
              bestSnippet = buildSnippet(f.text, firstIdx, 96);
            }
          }
        }
      }

      scored.push({ person: p, score: bestScore, snippet: bestSnippet });
    }

    scored.sort((a, b) => b.score - a.score || (a.person.name || '').localeCompare(b.person.name || ''));
    state.searchMatches = scored.slice(0, 14);
    state.searchActiveIndex = state.searchMatches.length > 0 ? 0 : -1;
    renderSearchDropdown(terms);
  }

  function buildSnippet(text, matchIdx, maxLen) {
    const clean = String(text).replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return clean;
    const start = Math.max(0, matchIdx - 28);
    const end = Math.min(clean.length, start + maxLen);
    return (start > 0 ? '…' : '') + clean.slice(start, end).trim() + (end < clean.length ? '…' : '');
  }

  function highlightTermsHtml(text, terms) {
    const raw = String(text || '');
    const uniq = Array.from(new Set((terms || []).filter(Boolean)))
      .sort((a, b) => b.length - a.length);
    if (uniq.length === 0) return escapeHtml(raw);

    const pattern = uniq
      .map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|');
    const re = new RegExp(pattern, 'ig');

    let out = '';
    let lastIdx = 0;
    let match;
    while ((match = re.exec(raw)) !== null) {
      if (match.index > lastIdx) {
        out += escapeHtml(raw.slice(lastIdx, match.index));
      }
      out += `<mark>${escapeHtml(match[0])}</mark>`;
      lastIdx = match.index + match[0].length;
      if (match[0].length === 0) re.lastIndex++;
    }
    if (lastIdx < raw.length) {
      out += escapeHtml(raw.slice(lastIdx));
    }
    return out;
  }

  function renderSearchDropdown(terms) {
    if (state.searchMatches.length === 0) {
      dom.searchResults.innerHTML = '<div class="search-empty">No matching records in the archive.</div>';
      dom.searchResults.classList.remove('hidden');
      return;
    }

    dom.searchResults.innerHTML = state.searchMatches.map((m, idx) => {
      const p = m.person;
      const col = getBranchColor(p.branch);
      return `
        <button type="button" class="search-item${idx === state.searchActiveIndex ? ' active' : ''}" data-search-id="${escapeHtml(p.id)}" role="option" aria-selected="${idx === state.searchActiveIndex}">
          <span class="search-item-head">
            <span class="search-item-name">
              <span class="branch-dot" style="background: ${escapeHtml(col)};"></span>
              <span>${highlightTermsHtml(p.name, terms)}</span>
            </span>
            <span class="search-item-dates" title="${escapeHtml(getPersonDates(p))}">${escapeHtml(getCardDates(p))}</span>
          </span>
          <span class="search-item-snippet">${highlightTermsHtml(m.snippet, terms)}</span>
        </button>
      `;
    }).join('');

    dom.searchResults.classList.remove('hidden');

    dom.searchResults.querySelectorAll('[data-search-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.searchId;
        selectSearchResult(id);
      });
    });
  }

  function selectSearchResult(personId) {
    if (!personId) return;
    dom.searchResults.classList.add('hidden');
    dom.searchInput.blur();
    jumpToPerson(personId);
  }

  // =========================================================================
  // AncestryDNA Map Panel & Tree Highlighting
  // =========================================================================

  function renderDnaPanel() {
    const dna = DATA.dna;
    if (!dna) {
      dom.dnaContent.innerHTML = '<p class="dna-intro">No AncestryDNA profile data loaded.</p>';
      return;
    }

    const subject = PEOPLE[dna.subjectId];
    const subjectName = subject ? subject.name : 'Tree Subject';

    let groupsHtml = '';
    if (Array.isArray(dna.groups)) {
      groupsHtml = dna.groups.map(grp => {
        const regionsHtml = (grp.regions || []).map(reg => {
          const entry = DNA_INDEX[reg.id];
          const count = entry ? entry.personIds.size : 0;
          const active = state.activeDnaId === reg.id;
          const pctVal = Number(reg.pct) || 0;
          const barW = Math.min(100, Math.max(4, (pctVal / Math.max(grp.pct || 1, 1)) * 100));
          return `
            <button type="button" class="dna-region-btn${active ? ' active' : ''}" data-dna-id="${escapeHtml(reg.id)}">
              <span class="dna-region-top">
                <span class="dna-region-name">${escapeHtml(reg.name)}</span>
                <span class="dna-region-right">
                  ${count > 0 ? `<span class="dna-region-count">${count} linked</span>` : ''}
                  <span class="dna-region-pct">${escapeHtml(pctVal)}%</span>
                </span>
              </span>
              <span class="dna-subbar-track">
                <span class="dna-subbar-fill" style="width: ${barW}%;"></span>
              </span>
            </button>
          `;
        }).join('');

        return `
          <div class="dna-group">
            <div class="dna-group-head">
              <span class="dna-group-name">${escapeHtml(grp.name)}</span>
              <span class="dna-group-pct">${escapeHtml(grp.pct)}%</span>
            </div>
            <div class="dna-group-bar-track">
              <div class="dna-group-bar-fill" style="width: ${Math.min(100, Number(grp.pct) || 0)}%;"></div>
            </div>
            ${regionsHtml}
          </div>
        `;
      }).join('');
    }

    let journeysHtml = '';
    if (Array.isArray(dna.journeys) && dna.journeys.length > 0) {
      journeysHtml = dna.journeys.map(j => {
        const entry = DNA_INDEX[j.id];
        const count = entry ? entry.personIds.size : 0;
        const active = state.activeDnaId === j.id;
        const subs = Array.isArray(j.subregions) ? j.subregions : [];
        return `
          <button type="button" class="dna-journey-card${active ? ' active' : ''}" data-dna-id="${escapeHtml(j.id)}">
            <div class="dna-journey-head">
              <span class="dna-journey-title">${escapeHtml(j.title)}</span>
              ${j.branchOwner ? `<span class="dna-journey-owner">${escapeHtml(j.branchOwner)}</span>` : ''}
            </div>
            ${subs.length > 0 ? `
              <div class="dna-journey-subregions">
                ${subs.map(s => `<span class="dna-subregion-tag">${escapeHtml(s)}</span>`).join('')}
              </div>
            ` : ''}
            <p class="dna-journey-summary">${escapeHtml(j.summary || '')}${count > 0 ? ` (${count} linked)` : ''}</p>
          </button>
        `;
      }).join('');
    }

    dom.dnaContent.innerHTML = `
      <p class="dna-intro">
        Verified AncestryDNA breakdown for <strong>${escapeHtml(subjectName)}</strong> (${escapeHtml(dna.totalCheck || 100)}%).
        Select any region or Ancestral Journey below to illuminate matching ancestors across the tree.
      </p>

      ${journeysHtml ? `
        <div class="dna-section-label">
          <span>Ancestral Journeys (${dna.journeys.length})</span>
          ${state.activeDnaId ? '<button type="button" class="status-banner-btn" id="dna-clear-inline">Clear</button>' : ''}
        </div>
        ${journeysHtml}
      ` : ''}

      <div class="dna-section-label">
        <span>Ancestral Regions</span>
        <span>${escapeHtml(dna.totalCheck || 100)}%</span>
      </div>
      ${groupsHtml}
    `;

    dom.dnaContent.querySelectorAll('[data-dna-id]').forEach(btn => {
      btn.addEventListener('click', () => toggleDnaHighlight(btn.dataset.dnaId));
    });

    const clearInline = document.getElementById('dna-clear-inline');
    if (clearInline) {
      clearInline.addEventListener('click', () => clearDnaHighlight());
    }
  }

  function toggleDnaHighlight(dnaId) {
    if (!isDnaEnabled()) return;
    if (state.activeDnaId === dnaId) {
      clearDnaHighlight();
      return;
    }
    state.activeDnaId = dnaId;
    applyHighlightClasses();
    renderDnaPanel();
    if (state.selectedId) renderDossier(state.selectedId);
    renderStatusBanner();
  }

  function clearDnaHighlight() {
    if (!state.activeDnaId) return;
    state.activeDnaId = null;
    applyHighlightClasses();
    renderDnaPanel();
    if (state.selectedId) renderDossier(state.selectedId);
    renderStatusBanner();
  }

  function revealDnaMatches(dnaId) {
    const entry = DNA_INDEX[dnaId];
    if (!entry) return;
    const added = [];
    for (const pid of entry.personIds) {
      if (!state.visibleIds.has(pid)) {
        state.visibleIds.add(pid);
        added.push(pid);
      }
    }
    if (added.length > 0) {
      state.recentlyRevealed = new Set(added);
      state.activePresetId = null;
      updatePresetButtons();
      renderTree();
      fitToViewport({ animate: true });
      window.setTimeout(() => { state.recentlyRevealed.clear(); }, 1600);
    }
    renderStatusBanner();
  }

  function renderStatusBanner() {
    if (!state.activeDnaId || !DNA_INDEX[state.activeDnaId]) {
      dom.statusBanner.classList.add('hidden');
      dom.statusBanner.innerHTML = '';
      return;
    }

    const entry = DNA_INDEX[state.activeDnaId];
    const totalMatches = entry.personIds.size;
    let visibleMatches = 0;
    for (const pid of entry.personIds) {
      if (state.visibleIds.has(pid)) visibleMatches++;
    }
    const hiddenMatches = totalMatches - visibleMatches;
    const pctStr = typeof entry.pct === 'number' ? ` (${entry.pct}%)` : '';

    dom.statusBanner.innerHTML = `
      <span class="status-banner-dot" aria-hidden="true"></span>
      <span class="status-banner-text">
        <strong>${escapeHtml(entry.title)}${escapeHtml(pctStr)}</strong> · ${visibleMatches}/${totalMatches} visible
      </span>
      ${hiddenMatches > 0 ? `<button type="button" class="status-banner-btn" id="banner-show-matches">Show +${hiddenMatches}</button>` : ''}
      <button type="button" class="status-banner-clear" id="banner-clear-dna" aria-label="Clear DNA highlight">&times;</button>
    `;
    dom.statusBanner.classList.remove('hidden');

    const showBtn = document.getElementById('banner-show-matches');
    if (showBtn) showBtn.addEventListener('click', () => revealDnaMatches(state.activeDnaId));

    const clearBtn = document.getElementById('banner-clear-dna');
    if (clearBtn) clearBtn.addEventListener('click', clearDnaHighlight);
  }

  // =========================================================================
  // Chronological Timeline Drawer
  // =========================================================================

  function renderTimelineDrawer() {
    if (TIMELINE_ITEMS.length === 0) {
      dom.timelineTitle.textContent = 'Family Timeline';
      dom.timelineFilters.innerHTML = '';
      dom.timelineContent.innerHTML = '<p class="dna-intro">No timeline milestones loaded.</p>';
      return;
    }

    const firstYear = TIMELINE_ITEMS[0].sortYear;
    const lastYear = TIMELINE_ITEMS[TIMELINE_ITEMS.length - 1].sortYear;
    dom.timelineTitle.textContent = `${firstYear} — ${lastYear} (${TIMELINE_ITEMS.length})`;

    // Branch filters
    const presentBranches = new Set(TIMELINE_ITEMS.map(it => it.branch));
    const orderedBranches = Array.from(presentBranches).sort(
      (a, b) => getBranchInfo(a).order - getBranchInfo(b).order
    );

    const filterBtns = [
      `<button type="button" class="tl-filter-btn${state.timelineBranch === 'all' ? ' active' : ''}" data-tl-branch="all">All</button>`,
      ...orderedBranches.map(b => {
        const info = getBranchInfo(b);
        return `<button type="button" class="tl-filter-btn${state.timelineBranch === b ? ' active' : ''}" data-tl-branch="${escapeHtml(b)}">${escapeHtml(info.label)}</button>`;
      })
    ].join('');
    dom.timelineFilters.innerHTML = filterBtns;

    dom.timelineFilters.querySelectorAll('[data-tl-branch]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.timelineBranch = btn.dataset.tlBranch;
        renderTimelineDrawer();
      });
    });

    const filtered = state.timelineBranch === 'all'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter(it => it.branch === state.timelineBranch);

    dom.timelineContent.innerHTML = `
      <div class="timeline-list">
        ${filtered.map(it => {
          const col = getBranchColor(it.branch);
          const chips = it.personIds.map(pid => {
            const p = PEOPLE[pid];
            if (!p) return '';
            return `
              <button type="button" class="person-jump-chip" data-tl-jump="${escapeHtml(pid)}">
                <span class="branch-dot" style="background: ${escapeHtml(getBranchColor(p.branch))};"></span>
                <span>${escapeHtml(p.name)}</span>
              </button>
            `;
          }).join('');
          return `
            <article class="timeline-item" style="--branch-color: ${escapeHtml(col)};">
              <div class="timeline-year">${escapeHtml(it.displayYear)}</div>
              <h3 class="timeline-item-title">${escapeHtml(it.title)}</h3>
              ${it.text ? `<p class="timeline-item-text">${escapeHtml(it.text)}</p>` : ''}
              ${chips ? `<div class="timeline-people">${chips}</div>` : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;

    dom.timelineContent.querySelectorAll('[data-tl-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.tlJump;
        if (pid) jumpToPerson(pid);
      });
    });
  }

  // =========================================================================
  // Primary Sources Archive Drawer & Interactive Full-Screen Lightbox
  // =========================================================================

  function renderSourcesDrawer() {
    if (!dom.sourcesContent) return;

    if (ARCHIVE_DOCS.length === 0) {
      if (dom.sourcesTitle) dom.sourcesTitle.textContent = 'Sources Archive';
      if (dom.sourcesFilters) dom.sourcesFilters.innerHTML = '';
      dom.sourcesContent.innerHTML = '<p class="dna-intro">No primary source scans attached to currently loaded people.</p>';
      return;
    }

    if (dom.sourcesTitle) {
      dom.sourcesTitle.textContent = `Primary Sources (${ARCHIVE_DOCS.length})`;
    }

    // Count documents per category
    const typeCounts = new Map();
    for (const doc of ARCHIVE_DOCS) {
      const t = doc.type || 'vital';
      typeCounts.set(t, (typeCounts.get(t) || 0) + 1);
    }

    const categoryOrder = ['death', 'census', 'marriage', 'military', 'newspaper', 'birth', 'deed', 'probate', 'photo', 'vital'];
    const presentTypes = Array.from(typeCounts.keys()).sort((a, b) => {
      const ia = categoryOrder.indexOf(a);
      const ib = categoryOrder.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

    if (dom.sourcesFilters) {
      dom.sourcesFilters.innerHTML = [
        `<button type="button" class="tl-filter-btn${state.sourcesType === 'all' ? ' active' : ''}" data-src-type="all">All (${ARCHIVE_DOCS.length})</button>`,
        ...presentTypes.map(t => {
          const info = getDocTypeInfo(t);
          return `<button type="button" class="tl-filter-btn${state.sourcesType === t ? ' active' : ''}" data-src-type="${escapeHtml(t)}">${escapeHtml(info.label)} (${typeCounts.get(t)})</button>`;
        })
      ].join('');

      dom.sourcesFilters.querySelectorAll('[data-src-type]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.sourcesType = btn.dataset.srcType;
          renderSourcesDrawer();
        });
      });
    }

    const q = (state.sourcesQuery || '').trim().toLowerCase();
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];

    const filtered = ARCHIVE_DOCS.filter(doc => {
      if (state.sourcesType !== 'all' && doc.type !== state.sourcesType) return false;
      if (terms.length === 0) return true;
      const names = doc.personIds.map(pid => (PEOPLE[pid] && PEOPLE[pid].name) || '').join(' ');
      const blob = `${doc.title} ${doc.year} ${doc.type} ${doc.citation} ${doc.notes} ${doc.transcript || ''} ${names}`.toLowerCase();
      return terms.every(t => blob.includes(t));
    });

    if (filtered.length === 0) {
      dom.sourcesContent.innerHTML = '<p class="dna-intro">No primary sources match the current filter.</p>';
      return;
    }

    dom.sourcesContent.innerHTML = `
      <div class="sources-archive-list">
        ${filtered.map((doc, idx) => {
          const dt = getDocTypeInfo(doc.type);
          const dtColor = getDocTypeColor(doc.type);
          const thumbInner = (doc.isPdf && !doc.thumb)
            ? `<span class="doc-pdf-cover">
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                   <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                   <polyline points="14 2 14 8 20 8"></polyline>
                 </svg>
                 <span class="doc-pdf-chip">PDF</span>
               </span>`
            : `<img class="src-thumb-img" src="${escapeHtml(doc.thumb || doc.file)}" alt="${escapeHtml(doc.title)}" loading="lazy">
               <span class="doc-thumb-fallback hidden">${escapeHtml(dt.label)}</span>
               ${doc.isPdf ? '<span class="doc-pdf-corner">PDF</span>' : ''}`;
          const chips = doc.personIds.map(pid => {
            const p = PEOPLE[pid];
            if (!p) return '';
            return `
              <button type="button" class="person-jump-chip" data-src-jump="${escapeHtml(pid)}">
                <span class="branch-dot" style="background: ${escapeHtml(getBranchColor(p.branch))};"></span>
                <span>${escapeHtml(p.name)}</span>
              </button>
            `;
          }).join('');
          return `
            <article class="source-archive-card">
              <button type="button" class="source-archive-main" data-src-open="${idx}" title="Inspect ${doc.isPdf ? 'PDF document' : 'full-resolution scan'}">
                <span class="source-archive-thumb">
                  ${thumbInner}
                </span>
                <span class="source-archive-info">
                  <span class="source-archive-meta">
                    <span class="doc-type-badge doc-type-${escapeHtml(dt.id)}" style="--doc-color: ${escapeHtml(dtColor)};">${escapeHtml(dt.label)}</span>
                    ${doc.year ? `<span class="source-archive-year">${escapeHtml(doc.year)}</span>` : ''}
                  </span>
                  <h3 class="source-archive-title">${escapeHtml(doc.title)}</h3>
                  ${doc.notes ? `<p class="source-archive-note">${escapeHtml(doc.notes)}</p>` : ''}
                </span>
              </button>
              <div class="source-archive-footer">
                ${chips ? `<div class="timeline-people">${chips}</div>` : '<span></span>'}
                <button type="button" class="doc-print-btn" data-src-print="${idx}" title="Open computer-printed version (Typed Print)">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="8" y1="13" x2="16" y2="13"></line>
                    <line x1="8" y1="17" x2="14" y2="17"></line>
                  </svg>
                  <span>Print View</span>
                </button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    dom.sourcesContent.querySelectorAll('.src-thumb-img').forEach(img => {
      img.addEventListener('error', () => {
        img.classList.add('hidden');
        const fb = img.parentElement && img.parentElement.querySelector('.doc-thumb-fallback');
        if (fb) fb.classList.remove('hidden');
      });
    });

    dom.sourcesContent.querySelectorAll('[data-src-open]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.srcOpen, 10);
        if (!Number.isNaN(idx) && filtered[idx]) {
          openLightbox(filtered, idx, 'scan');
        }
      });
    });

    dom.sourcesContent.querySelectorAll('[data-src-print]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.srcPrint, 10);
        if (!Number.isNaN(idx) && filtered[idx]) {
          openLightbox(filtered, idx, 'print');
        }
      });
    });

    dom.sourcesContent.querySelectorAll('[data-src-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.srcJump;
        if (pid) jumpToPerson(pid);
      });
    });
  }

  const PRINT_DOC_STAMPS = {
    death:     'CERTIFICATE OF DEATH',
    census:    'U.S. FEDERAL CENSUS',
    newspaper: 'NEWSPAPER ARTICLE',
    military:  'MILITARY RECORD',
    marriage:  'MARRIAGE RECORD',
    probate:   'PROBATE / WILL',
    deed:      'LAND DEED',
    birth:     'BIRTH REGISTER',
    photo:     'ARCHIVAL PHOTOGRAPH',
    vital:     'VITAL RECORD'
  };

  function getDocPrintStamp(typeId) {
    const key = String(typeId || 'vital').toLowerCase();
    return PRINT_DOC_STAMPS[key] || `${getDocTypeInfo(key).label.toUpperCase()} RECORD`;
  }

  const KV_LINE_RE = /^([A-Za-z0-9 &/'’().#,\[\]?–—\-]{2,46}):\s+(.+)$/;

  function isKeyValueMatch(line) {
    const m = KV_LINE_RE.exec(line);
    if (!m) return null;
    if (/^https?$/i.test(m[1].trim())) return null;
    return { key: m[1].trim(), val: m[2].trim() };
  }

  function renderStructuredPrintHtml(rawText) {
    const clean = String(rawText || '').replace(/\r\n/g, '\n').trim();
    if (!clean) return '';

    // Case A: Single-line / dense semicolon-delimited notes (no explicit newlines)
    if (!clean.includes('\n')) {
      const semiParts = clean.split(/;\s+/).map(s => s.trim()).filter(Boolean);
      if (semiParts.length >= 2) {
        const kvCount = semiParts.filter(s => Boolean(isKeyValueMatch(s))).length;
        if (kvCount >= 2) {
          let html = '';
          let kvRows = [];
          const flushKv = () => {
            if (kvRows.length > 0) {
              html += `<dl class="print-kv-grid">${kvRows.map(r => `<div class="print-kv-row"><dt>${escapeHtml(r.key)}</dt><dd>${escapeHtml(r.val)}</dd></div>`).join('')}</dl>`;
              kvRows = [];
            }
          };
          for (const part of semiParts) {
            const kv = isKeyValueMatch(part);
            if (kv) {
              kvRows.push(kv);
            } else {
              flushKv();
              html += `<p class="print-para">${escapeHtml(part)}</p>`;
            }
          }
          flushKv();
          return html;
        }
        // Multiple narrative clauses separated by semicolons -> scannable archival list
        const itemsHtml = semiParts.map(part => {
          const kv = isKeyValueMatch(part);
          if (kv) {
            return `<li><span class="print-bullet-key">${escapeHtml(kv.key)}:</span> ${escapeHtml(kv.val)}</li>`;
          }
          return `<li>${escapeHtml(part)}</li>`;
        }).join('');
        return `<ul class="print-bullets">${itemsHtml}</ul>`;
      }

      // Single dense multi-sentence paragraph -> split gently into readable 2-sentence paragraphs if long
      if (clean.length > 260) {
        const sentences = clean.split(/(?<=[.!?])\s+(?=[A-Z"“])/).filter(Boolean);
        if (sentences.length >= 3) {
          const paras = [];
          for (let i = 0; i < sentences.length; i += 2) {
            paras.push(sentences.slice(i, i + 2).join(' '));
          }
          return paras.map(p => `<p class="print-para">${escapeHtml(p)}</p>`).join('');
        }
      }
      return `<p class="print-para">${escapeHtml(clean)}</p>`;
    }

    // Case B: Structured multi-line transcript (headings, key-value grids, blockquotes, bullets, paragraphs)
    const lines = clean.split('\n');
    const out = [];
    let kvRows = [];
    let quoteLines = [];
    let bulletItems = [];

    const flushKv = () => {
      if (kvRows.length === 0) return;
      out.push(`<dl class="print-kv-grid">${kvRows.map(r => `<div class="print-kv-row"><dt>${escapeHtml(r.key)}</dt><dd>${escapeHtml(r.val)}</dd></div>`).join('')}</dl>`);
      kvRows = [];
    };
    const flushQuotes = () => {
      if (quoteLines.length === 0) return;
      out.push(`<blockquote class="print-quote">${quoteLines.map(q => `<p>${escapeHtml(q)}</p>`).join('')}</blockquote>`);
      quoteLines = [];
    };
    const flushBullets = () => {
      if (bulletItems.length === 0) return;
      out.push(`<ul class="print-bullets">${bulletItems.map(item => {
        const kv = isKeyValueMatch(item);
        return kv
          ? `<li><span class="print-bullet-key">${escapeHtml(kv.key)}:</span> ${escapeHtml(kv.val)}</li>`
          : `<li>${escapeHtml(item)}</li>`;
      }).join('')}</ul>`);
      bulletItems = [];
    };
    const flushAll = () => { flushKv(); flushQuotes(); flushBullets(); };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        flushAll();
        continue;
      }
      if (/^---+$/.test(line)) {
        flushAll();
        out.push('<hr class="print-rule">');
        continue;
      }
      const headMatch = /^#{2,3}\s+(.+)$/.exec(line);
      if (headMatch) {
        flushAll();
        out.push(`<h4 class="print-subheading">${escapeHtml(headMatch[1].trim())}</h4>`);
        continue;
      }
      const quoteMatch = /^>\s?(.*)$/.exec(line);
      if (quoteMatch) {
        flushKv();
        flushBullets();
        if (quoteMatch[1].trim()) quoteLines.push(quoteMatch[1].trim());
        continue;
      }
      const bulletMatch = /^[-•*]\s+(.+)$/.exec(line);
      if (bulletMatch) {
        flushKv();
        flushQuotes();
        bulletItems.push(bulletMatch[1].trim());
        continue;
      }
      const kv = isKeyValueMatch(line);
      if (kv) {
        flushQuotes();
        flushBullets();
        kvRows.push(kv);
        continue;
      }
      flushAll();
      out.push(`<p class="print-para">${escapeHtml(line)}</p>`);
    }
    flushAll();
    return out.join('');
  }

  function buildPlainPrintText(doc, linkedIds) {
    const lines = [];
    lines.push(`${getDocPrintStamp(doc.type)}${doc.year ? ` (${doc.year})` : ''}`);
    lines.push(doc.title || 'Primary Source');
    if (doc.citation) lines.push(`Citation: ${doc.citation}`);
    lines.push('');
    const tr = (doc.transcript || '').trim();
    const nt = (doc.notes || '').trim();
    if (tr) {
      lines.push('TYPED PRINT · TRANSCRIPTION AND EXTRACTS');
      lines.push(tr);
      if (nt && nt !== tr) {
        lines.push('');
        lines.push('ARCHIVAL SUMMARY & CONTEXT');
        lines.push(nt);
      }
    } else if (nt) {
      lines.push(nt);
    }
    if (linkedIds && linkedIds.length > 0) {
      const names = linkedIds.map(id => PEOPLE[id] && PEOPLE[id].name).filter(Boolean);
      if (names.length > 0) {
        lines.push('');
        lines.push(`People Referenced: ${names.join(', ')}`);
      }
    }
    if (doc.sourceUrl) lines.push(`Source link: ${doc.sourceUrl}`);
    return lines.join('\n');
  }

  function renderLightboxPrintSheet(doc, linkedIds) {
    if (!dom.lbPrintSheet) return;
    const dt = getDocTypeInfo(doc.type);
    const dtColor = getDocTypeColor(doc.type);
    const stamp = getDocPrintStamp(doc.type);
    const tr = (doc.transcript || '').trim();
    const nt = (doc.notes || '').trim();
    const editionLabel = 'Typed Print Edition';

    let bodyHtml = '';
    if (tr && nt && tr !== nt) {
      bodyHtml = `
        <section class="print-section">
          <h4 class="print-section-title">Transcription and extracts</h4>
          ${renderStructuredPrintHtml(tr)}
        </section>
        <section class="print-section">
          <h4 class="print-section-title">Archival Summary &amp; Context</h4>
          ${renderStructuredPrintHtml(nt)}
        </section>
      `;
    } else if (tr) {
      bodyHtml = `
        <section class="print-section">
          <h4 class="print-section-title">Transcription and extracts</h4>
          ${renderStructuredPrintHtml(tr)}
        </section>
      `;
    } else if (nt) {
      bodyHtml = `
        <section class="print-section">
          <h4 class="print-section-title">Document Transcription &amp; Verified Notes</h4>
          ${renderStructuredPrintHtml(nt)}
        </section>
      `;
    } else {
      bodyHtml = '<p class="print-para">No written transcription has been added for this primary source yet.</p>';
    }

    const peopleHtml = linkedIds.map(pid => {
      const p = PEOPLE[pid];
      if (!p) return '';
      return `
        <button type="button" class="person-jump-chip" data-print-jump="${escapeHtml(pid)}">
          <span class="branch-dot" style="background: ${escapeHtml(getBranchColor(p.branch))};"></span>
          <span>${escapeHtml(p.name)}</span>
        </button>
      `;
    }).join('');

    const sourceLink = safeUrl(doc.sourceUrl);

    dom.lbPrintSheet.innerHTML = `
      <header class="print-sheet-header">
        <div class="print-stamp-row">
          <span class="print-stamp" style="--doc-color: ${escapeHtml(dtColor)};">${escapeHtml(stamp)}</span>
          <span class="print-stamp-meta">
            ${doc.year ? `<span class="print-year-tag">${escapeHtml(doc.year)}</span>` : ''}
            <span class="print-edition-tag">${escapeHtml(editionLabel)}</span>
          </span>
        </div>
        <h3 class="print-doc-title">${escapeHtml(doc.title || 'Primary Source')}</h3>
        ${doc.citation ? `
          <div class="print-citation-box">
            <span class="print-citation-text"><span class="print-citation-label">Citation</span>${escapeHtml(doc.citation)}</span>
          </div>
        ` : ''}
      </header>

      ${bodyHtml}

      <footer class="print-sheet-footer">
        ${peopleHtml ? `
          <div class="print-people-row">
            <span class="print-citation-label">People Referenced</span>
            ${peopleHtml}
          </div>
        ` : ''}
        <div class="print-footer-actions">
          ${sourceLink ? `<a class="print-action-btn" href="${escapeHtml(sourceLink)}" target="_blank" rel="noopener noreferrer">Source link &#8599;</a>` : '<span></span>'}
          <button type="button" class="print-action-btn primary" id="lb-switch-to-scan">Switch to Original Scan (T)</button>
        </div>
      </footer>
    `;

    dom.lbPrintSheet.style.setProperty('--print-scale', String(state.lightbox.printScale));

    dom.lbPrintSheet.querySelectorAll('[data-print-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.printJump;
        closeLightbox();
        if (pid) jumpToPerson(pid);
      });
    });

    const switchBtn = document.getElementById('lb-switch-to-scan');
    if (switchBtn) {
      switchBtn.addEventListener('click', () => setLightboxMode('scan'));
    }
  }

  function setLightboxMode(mode) {
    const next = mode === 'print' ? 'print' : 'scan';
    if (state.lightbox.mode === next && state.lightbox.open) return;
    state.lightbox.mode = next;
    if (state.lightbox.open) {
      renderLightbox();
    }
  }

  function adjustPrintScale(delta) {
    const next = Math.max(0.85, Math.min(1.5, Math.round((state.lightbox.printScale + delta) * 100) / 100));
    state.lightbox.printScale = next;
    if (dom.lbPrintSheet) {
      dom.lbPrintSheet.style.setProperty('--print-scale', String(next));
    }
  }

  function copyActivePrintText() {
    const doc = state.lightbox.list[state.lightbox.index];
    if (!doc) return;
    const archiveMatch = ARCHIVE_DOC_BY_FILE.get(doc.file);
    const linkedIds = (archiveMatch && archiveMatch.personIds) || doc.personIds || [];
    const text = buildPlainPrintText(doc, linkedIds);

    const flashCopied = () => {
      if (!dom.lbCopyText) return;
      dom.lbCopyText.textContent = 'Copied';
      dom.lbCopyText.classList.add('copied');
      window.setTimeout(() => {
        if (dom.lbCopyText) {
          dom.lbCopyText.textContent = 'Copy Text';
          dom.lbCopyText.classList.remove('copied');
        }
      }, 1500);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(flashCopied).catch(() => fallbackCopyText(text, flashCopied));
    } else {
      fallbackCopyText(text, flashCopied);
    }
  }

  function fallbackCopyText(text, onSuccess) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(ta);
      if (copied && onSuccess) onSuccess();
    } catch (_) {
      // Ignore copy failure under locked contexts
    }
  }

  function openLightbox(docList, startIndex, initialMode) {
    if (!dom.lightbox || !Array.isArray(docList) || docList.length === 0) return;
    const idx = Math.max(0, Math.min(docList.length - 1, startIndex || 0));
    state.lightbox.open = true;
    state.lightbox.mode = initialMode === 'print' ? 'print' : 'scan';
    state.lightbox.list = docList;
    state.lightbox.index = idx;
    resetLightboxTransform(false);
    dom.lightbox.classList.remove('hidden');
    renderLightbox();
  }

  function closeLightbox() {
    if (!state.lightbox.open) return;
    state.lightbox.open = false;
    if (dom.lightbox) dom.lightbox.classList.add('hidden');
    if (dom.lbImg) dom.lbImg.removeAttribute('src');
    if (dom.lbPdfFrame) dom.lbPdfFrame.removeAttribute('src');
  }

  function stepLightbox(delta) {
    const len = state.lightbox.list.length;
    if (len <= 1) return;
    state.lightbox.index = (state.lightbox.index + delta + len) % len;
    resetLightboxTransform(false);
    if (dom.lbPrintView) dom.lbPrintView.scrollTop = 0;
    renderLightbox();
  }

  function resetLightboxTransform(applyNow) {
    state.lightbox.scale = 1;
    state.lightbox.panX = 0;
    state.lightbox.panY = 0;
    state.lightbox.rotation = 0;
    if (applyNow !== false) applyLightboxTransform();
  }

  function zoomLightbox(factor) {
    const next = Math.max(0.5, Math.min(5.0, state.lightbox.scale * factor));
    state.lightbox.scale = next;
    if (next <= 1.01) {
      state.lightbox.panX = 0;
      state.lightbox.panY = 0;
    }
    applyLightboxTransform();
  }

  function rotateLightbox() {
    state.lightbox.rotation = (state.lightbox.rotation + 90) % 360;
    applyLightboxTransform();
  }

  function applyLightboxTransform() {
    const { scale, panX, panY, rotation } = state.lightbox;
    if (dom.lbImg) {
      dom.lbImg.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${scale}) rotate(${rotation}deg)`;
    }
    if (dom.lbZoomReadout) {
      dom.lbZoomReadout.textContent = `${Math.round(scale * 100)}%`;
    }
    if (dom.lbCanvas) {
      dom.lbCanvas.classList.toggle('zoomed', scale > 1.02);
    }
  }

  function renderLightbox() {
    const doc = state.lightbox.list[state.lightbox.index];
    if (!doc) return;

    const total = state.lightbox.list.length;
    const dt = getDocTypeInfo(doc.type);
    const dtColor = dt.colorDark || '#e2b857';
    const isPrint = state.lightbox.mode === 'print';

    // Update segmented Scan | Typed Print tabs
    if (dom.lbModeScan && dom.lbModePrint) {
      dom.lbModeScan.classList.toggle('active', !isPrint);
      dom.lbModeScan.setAttribute('aria-selected', String(!isPrint));
      dom.lbModePrint.classList.toggle('active', isPrint);
      dom.lbModePrint.setAttribute('aria-selected', String(isPrint));
    }

    dom.lbCounter.textContent = `${state.lightbox.index + 1} / ${total}`;
    dom.lbType.textContent = dt.label;
    dom.lbType.className = `doc-type-badge doc-type-${dt.id}`;
    dom.lbType.style.setProperty('--doc-color', dtColor);
    dom.lbYear.textContent = doc.year ? String(doc.year) : '';
    dom.lbYear.classList.toggle('hidden', !doc.year);
    dom.lbTitle.textContent = doc.title || 'Primary Source';

    dom.lbPrev.disabled = total <= 1;
    dom.lbNext.disabled = total <= 1;
    dom.lbPrev.classList.toggle('hidden', total <= 1);
    dom.lbNext.classList.toggle('hidden', total <= 1);

    const fileUrl = safeAssetPath(doc.file) || '';
    const pdfMode = Boolean(doc.isPdf || isPdfPath(fileUrl));
    state.lightbox.isPdf = pdfMode;

    dom.lbDownload.href = fileUrl || '#';
    dom.lbDownload.textContent = pdfMode ? 'Download PDF' : 'Download';
    dom.lbDownload.setAttribute('download', fileUrl ? fileUrl.split('/').pop() : (pdfMode ? 'document.pdf' : 'source.jpg'));
    dom.lbDownload.classList.toggle('hidden', !fileUrl);

    if (dom.lbOpenTab) {
      dom.lbOpenTab.href = fileUrl || '#';
      dom.lbOpenTab.classList.toggle('hidden', isPrint || !pdfMode || !fileUrl);
    }
    if (dom.lbRasterTools) {
      dom.lbRasterTools.classList.toggle('hidden', isPrint || pdfMode);
    }
    if (dom.lbPrintTools) {
      dom.lbPrintTools.classList.toggle('hidden', !isPrint);
    }
    if (dom.lbCanvas) {
      dom.lbCanvas.classList.toggle('hidden', isPrint);
      dom.lbCanvas.classList.toggle('pdf-mode', !isPrint && pdfMode);
    }
    if (dom.lbPrintView) {
      dom.lbPrintView.classList.toggle('hidden', !isPrint);
    }
    if (dom.lbFooter) {
      dom.lbFooter.classList.toggle('hidden', isPrint);
    }

    // Linked ancestor chips (prefer full archive merge so shared scans list every linked ancestor)
    const archiveMatch = ARCHIVE_DOC_BY_FILE.get(doc.file);
    const linkedIds = (archiveMatch && archiveMatch.personIds) || doc.personIds || [];

    if (isPrint) {
      if (dom.lbPdfFrame) dom.lbPdfFrame.removeAttribute('src');
      renderLightboxPrintSheet(doc, linkedIds);
    } else if (pdfMode) {
      dom.lbFallback.classList.add('hidden');
      dom.lbImg.classList.add('hidden');
      dom.lbImg.removeAttribute('src');
      if (dom.lbPdfWrap && dom.lbPdfFrame) {
        dom.lbPdfWrap.classList.remove('hidden');
        dom.lbPdfFrame.src = fileUrl;
        if (dom.lbPdfPath) dom.lbPdfPath.textContent = fileUrl;
      }
    } else {
      if (dom.lbPdfWrap) dom.lbPdfWrap.classList.add('hidden');
      if (dom.lbPdfFrame) dom.lbPdfFrame.removeAttribute('src');
      // Show image with graceful fallback if local sources/ folder is missing
      dom.lbFallback.classList.add('hidden');
      dom.lbImg.classList.remove('hidden');
      dom.lbImg.alt = doc.title || 'Primary source scan';
      dom.lbFallbackPath.textContent = fileUrl;
      dom.lbImg.src = fileUrl;
    }

    // Metadata footer (shown in Scan mode)
    dom.lbCitation.textContent = doc.citation || '';
    dom.lbCitationRow.classList.toggle('hidden', !doc.citation);
    dom.lbNotes.textContent = doc.notes || '';
    dom.lbNotesRow.classList.toggle('hidden', !doc.notes);

    dom.lbPeople.innerHTML = linkedIds.map(pid => {
      const p = PEOPLE[pid];
      if (!p) return '';
      return `
        <button type="button" class="person-jump-chip" data-lb-jump="${escapeHtml(pid)}">
          <span class="branch-dot" style="background: ${escapeHtml(getBranchColor(p.branch))};"></span>
          <span>${escapeHtml(p.name)}</span>
        </button>
      `;
    }).join('');

    dom.lbPeople.querySelectorAll('[data-lb-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.lbJump;
        closeLightbox();
        if (pid) jumpToPerson(pid);
      });
    });

    applyLightboxTransform();
  }

  function setupLightbox() {
    if (!dom.lightbox) return;

    dom.lbClose.addEventListener('click', closeLightbox);
    dom.lbPrev.addEventListener('click', () => stepLightbox(-1));
    dom.lbNext.addEventListener('click', () => stepLightbox(1));
    dom.lbZoomIn.addEventListener('click', () => zoomLightbox(1.3));
    dom.lbZoomOut.addEventListener('click', () => zoomLightbox(1 / 1.3));
    dom.lbZoomReset.addEventListener('click', () => resetLightboxTransform(true));
    dom.lbRotate.addEventListener('click', rotateLightbox);
    if (dom.lbModeScan) dom.lbModeScan.addEventListener('click', () => setLightboxMode('scan'));
    if (dom.lbModePrint) dom.lbModePrint.addEventListener('click', () => setLightboxMode('print'));
    if (dom.lbFontDown) dom.lbFontDown.addEventListener('click', () => adjustPrintScale(-0.1));
    if (dom.lbFontUp) dom.lbFontUp.addEventListener('click', () => adjustPrintScale(0.1));
    if (dom.lbCopyText) dom.lbCopyText.addEventListener('click', copyActivePrintText);

    dom.lbImg.addEventListener('error', () => {
      if (!state.lightbox.open || state.lightbox.mode !== 'scan') return;
      dom.lbImg.classList.add('hidden');
      dom.lbFallback.classList.remove('hidden');
    });

    // Wheel zoom on lightbox stage (raster scans only)
    dom.lbCanvas.addEventListener('wheel', (e) => {
      if (!state.lightbox.open || state.lightbox.mode !== 'scan' || state.lightbox.isPdf) return;
      e.preventDefault();
      zoomLightbox(e.deltaY < 0 ? 1.18 : 1 / 1.18);
    }, { passive: false });

    // Double-click quick zoom toggle (raster scans only)
    dom.lbCanvas.addEventListener('dblclick', (e) => {
      if (!state.lightbox.open || state.lightbox.mode !== 'scan' || state.lightbox.isPdf || dom.lbImg.classList.contains('hidden')) return;
      e.preventDefault();
      if (state.lightbox.scale > 1.2) {
        resetLightboxTransform(true);
      } else {
        state.lightbox.scale = 2.2;
        applyLightboxTransform();
      }
    });

    // Pointer drag-to-pan when zoomed (raster scans only)
    let lbDown = false;
    let lbPointerId = null;
    let lbStartX = 0;
    let lbStartY = 0;
    let lbPanStartX = 0;
    let lbPanStartY = 0;

    dom.lbCanvas.addEventListener('pointerdown', (e) => {
      if (!state.lightbox.open || state.lightbox.mode !== 'scan' || state.lightbox.isPdf || e.button !== 0 || state.lightbox.scale <= 1.02) return;
      lbDown = true;
      lbPointerId = e.pointerId;
      lbStartX = e.clientX;
      lbStartY = e.clientY;
      lbPanStartX = state.lightbox.panX;
      lbPanStartY = state.lightbox.panY;
      dom.lbCanvas.classList.add('dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!lbDown || e.pointerId !== lbPointerId) return;
      state.lightbox.panX = lbPanStartX + (e.clientX - lbStartX);
      state.lightbox.panY = lbPanStartY + (e.clientY - lbStartY);
      applyLightboxTransform();
    });

    window.addEventListener('pointerup', (e) => {
      if (!lbDown || e.pointerId !== lbPointerId) return;
      lbDown = false;
      lbPointerId = null;
      dom.lbCanvas.classList.remove('dragging');
    });
  }

  // =========================================================================
  // Legend & Theme Management
  // =========================================================================

  function renderLegend() {
    const sourcePeople = state.visibleIds && state.visibleIds.size > 0
      ? Array.from(state.visibleIds).map(id => PEOPLE[id]).filter(Boolean)
      : Object.values(PEOPLE);
    const presentBranches = new Set(sourcePeople.map(p => p.branch || 'core'));
    const sorted = Array.from(presentBranches).sort(
      (a, b) => getBranchInfo(a).order - getBranchInfo(b).order
    );

    dom.legendBranches.innerHTML = sorted.map(b => {
      const info = getBranchInfo(b);
      return `
        <span class="legend-branch-item">
          <span class="branch-dot" style="background: ${escapeHtml(getBranchColor(b))};"></span>
          <span>${escapeHtml(info.label)}</span>
        </span>
      `;
    }).join('');
  }

  function setTheme(theme) {
    const t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    try {
      window.localStorage.setItem('family-atlas-theme', t);
    } catch (_) {
      // Ignore storage errors under restricted file:// contexts
    }
    // Refresh theme-dependent branch accent colors on rendered elements
    renderLegend();
    if (state.visibleIds.size > 0) renderNodes();
    applyHighlightClasses();
    if (state.selectedId) renderDossier(state.selectedId);
    if (!dom.timelinePanel.classList.contains('hidden')) renderTimelineDrawer();
    if (dom.sourcesPanel && !dom.sourcesPanel.classList.contains('hidden')) renderSourcesDrawer();
    if (state.lightbox.open && state.lightbox.mode === 'print') renderLightbox();
  }

  function initTheme() {
    let saved = 'dark';
    try {
      const val = window.localStorage.getItem('family-atlas-theme');
      if (val === 'light' || val === 'dark') saved = val;
    } catch (_) {
      saved = 'dark';
    }
    document.documentElement.setAttribute('data-theme', saved);
  }

  // =========================================================================
  // Left Panel Toggles & Keyboard Shortcuts
  // =========================================================================

  function toggleLeftPanel(panelName) {
    const dnaAllowed = isDnaEnabled();
    const openDna = panelName === 'dna' && dnaAllowed && dom.dnaPanel.classList.contains('hidden');
    const openTimeline = panelName === 'timeline' && dom.timelinePanel.classList.contains('hidden');
    const openSources = panelName === 'sources' && dom.sourcesPanel && dom.sourcesPanel.classList.contains('hidden');

    dom.dnaPanel.classList.toggle('hidden', !openDna);
    dom.timelinePanel.classList.toggle('hidden', !openTimeline);
    if (dom.sourcesPanel) dom.sourcesPanel.classList.toggle('hidden', !openSources);

    if (dom.btnDna) dom.btnDna.setAttribute('aria-pressed', String(openDna));
    dom.btnTimeline.setAttribute('aria-pressed', String(openTimeline));
    if (dom.btnSources) dom.btnSources.setAttribute('aria-pressed', String(openSources));

    if (openDna) renderDnaPanel();
    if (openTimeline) renderTimelineDrawer();
    if (openSources) renderSourcesDrawer();
  }

  function setupControlsAndShortcuts() {
    dom.btnDna.addEventListener('click', () => toggleLeftPanel('dna'));
    dom.dnaClose.addEventListener('click', () => toggleLeftPanel(null));

    dom.btnTimeline.addEventListener('click', () => toggleLeftPanel('timeline'));
    dom.timelineClose.addEventListener('click', () => toggleLeftPanel(null));

    if (dom.btnSources) dom.btnSources.addEventListener('click', () => toggleLeftPanel('sources'));
    if (dom.sourcesClose) dom.sourcesClose.addEventListener('click', () => toggleLeftPanel(null));
    if (dom.sourcesFilterInput) {
      dom.sourcesFilterInput.addEventListener('input', (e) => {
        state.sourcesQuery = e.target.value;
        renderSourcesDrawer();
      });
    }

    dom.btnTheme.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      setTheme(cur === 'dark' ? 'light' : 'dark');
    });

    dom.legendToggle.addEventListener('click', () => {
      const collapsed = dom.legendBox.classList.toggle('collapsed');
      dom.legendToggle.setAttribute('aria-expanded', String(!collapsed));
    });

    dom.btnZoomIn.addEventListener('click', () => zoomByCenter(1.22));
    dom.btnZoomOut.addEventListener('click', () => zoomByCenter(1 / 1.22));
    dom.btnFit.addEventListener('click', () => fitToViewport({ animate: true }));
    dom.btnReset.addEventListener('click', () => {
      clearDnaHighlight();
      closeDossier();
      activatePreset(getDefaultPresetId(), { animate: true });
    });
    dom.btnExpandAll.addEventListener('click', () => {
      const total = Object.keys(PEOPLE).length;
      const allPreset = PRESETS.find(p => p.visibleIds === 'ALL')
        || PRESETS.find(p => Array.isArray(p.visibleIds) && p.visibleIds.length === total);
      if (allPreset) {
        activatePreset(allPreset.id, { animate: true });
      } else {
        state.visibleIds = new Set(Object.keys(PEOPLE));
        state.activePresetId = null;
        updatePresetButtons();
        renderTree();
        fitToViewport({ animate: true });
      }
    });

    // Search interactions
    dom.searchInput.addEventListener('input', (e) => runSearch(e.target.value));
    dom.searchInput.addEventListener('focus', () => {
      if (dom.searchInput.value.trim()) runSearch(dom.searchInput.value);
    });
    dom.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        if (state.searchMatches.length === 0) return;
        e.preventDefault();
        state.searchActiveIndex = (state.searchActiveIndex + 1) % state.searchMatches.length;
        updateSearchActiveItem();
      } else if (e.key === 'ArrowUp') {
        if (state.searchMatches.length === 0) return;
        e.preventDefault();
        state.searchActiveIndex = (state.searchActiveIndex - 1 + state.searchMatches.length) % state.searchMatches.length;
        updateSearchActiveItem();
      } else if (e.key === 'Enter') {
        if (state.searchActiveIndex >= 0 && state.searchMatches[state.searchActiveIndex]) {
          e.preventDefault();
          selectSearchResult(state.searchMatches[state.searchActiveIndex].person.id);
        }
      } else if (e.key === 'Escape') {
        dom.searchResults.classList.add('hidden');
        dom.searchInput.blur();
      }
    });

    document.addEventListener('click', (e) => {
      if (!dom.searchWrap.contains(e.target)) {
        dom.searchResults.classList.add('hidden');
      }
    });

    // Global Keyboard Shortcuts (Lightbox first; then /, Escape, +, -, F)
    document.addEventListener('keydown', (e) => {
      if (state.lightbox.open) {
        const inPrint = state.lightbox.mode === 'print';
        if (e.key === 'Escape') {
          e.preventDefault();
          closeLightbox();
        } else if (e.key === 't' || e.key === 'T') {
          e.preventDefault();
          setLightboxMode(inPrint ? 'scan' : 'print');
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepLightbox(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepLightbox(1);
        } else if (inPrint && (e.key === '+' || e.key === '=')) {
          e.preventDefault();
          adjustPrintScale(0.1);
        } else if (inPrint && (e.key === '-' || e.key === '_')) {
          e.preventDefault();
          adjustPrintScale(-0.1);
        } else if (inPrint && e.key === '0') {
          e.preventDefault();
          state.lightbox.printScale = 1;
          if (dom.lbPrintSheet) dom.lbPrintSheet.style.setProperty('--print-scale', '1');
        } else if (!inPrint && !state.lightbox.isPdf && (e.key === '+' || e.key === '=')) {
          e.preventDefault();
          zoomLightbox(1.25);
        } else if (!inPrint && !state.lightbox.isPdf && (e.key === '-' || e.key === '_')) {
          e.preventDefault();
          zoomLightbox(1 / 1.25);
        } else if (!inPrint && !state.lightbox.isPdf && e.key === '0') {
          e.preventDefault();
          resetLightboxTransform(true);
        } else if (!inPrint && !state.lightbox.isPdf && (e.key === 'r' || e.key === 'R')) {
          e.preventDefault();
          rotateLightbox();
        }
        return;
      }

      const inInput = document.activeElement && (
        document.activeElement.tagName === 'INPUT' ||
        document.activeElement.tagName === 'TEXTAREA'
      );

      if (e.key === '/' && !inInput && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        dom.searchInput.focus();
        dom.searchInput.select();
        return;
      }

      if (e.key === 'Escape' && !inInput) {
        if (!dom.dossierDrawer.classList.contains('hidden')) {
          closeDossier();
        } else if (state.activeDnaId) {
          clearDnaHighlight();
        } else if (
          !dom.dnaPanel.classList.contains('hidden') ||
          !dom.timelinePanel.classList.contains('hidden') ||
          (dom.sourcesPanel && !dom.sourcesPanel.classList.contains('hidden'))
        ) {
          toggleLeftPanel(null);
        }
        return;
      }

      if (inInput) return;

      if (e.key === '=' || e.key === '+') {
        e.preventDefault();
        zoomByCenter(1.18);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomByCenter(1 / 1.18);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        fitToViewport({ animate: true });
      }
    });

    // Keep layout cleanly centered on window resize
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        applyCameraTransform();
      }, 120);
    });
  }

  function updateSearchActiveItem() {
    const items = dom.searchResults.querySelectorAll('.search-item');
    items.forEach((el, idx) => {
      const isAct = idx === state.searchActiveIndex;
      el.classList.toggle('active', isAct);
      el.setAttribute('aria-selected', String(isAct));
      if (isAct) el.scrollIntoView({ block: 'nearest' });
    });
  }

  // =========================================================================
  // Bootstrap
  // =========================================================================

  function init() {
    initTheme();
    cacheDom();
    initIndexes();
    renderLegend();
    renderPresets();
    if (isDnaEnabled()) {
      renderDnaPanel();
    } else {
      if (dom.btnDna) dom.btnDna.classList.add('hidden');
      if (dom.dnaPanel) dom.dnaPanel.classList.add('hidden');
    }
    const defPresetId = getDefaultPresetId();
    const defPresetObj = PRESETS.find(p => p.id === defPresetId);
    if (dom.btnReset && defPresetObj) {
      dom.btnReset.title = `Reset to ${defPresetObj.shortLabel || defPresetObj.label}`;
    }
    renderTimelineDrawer();
    renderSourcesDrawer();
    setupPointerPanZoom();
    setupLightbox();
    setupControlsAndShortcuts();

    // Collapse legend automatically on narrow viewports
    if (window.innerWidth < 1100) {
      dom.legendBox.classList.add('collapsed');
      dom.legendToggle.setAttribute('aria-expanded', 'false');
    }

    // Load default preset cleanly (honoring ?preset= or FAMILY_ATLAS_DEFAULT_PRESET)
    if (PRESETS.length > 0) {
      activatePreset(getDefaultPresetId(), { animate: false });
    } else {
      renderTree();
    }

    // Expose tiny debug hook for automated QA verification
    window.FAMILY_ATLAS = {
      getState: () => ({
        visibleCount: state.visibleIds.size,
        totalCount: Object.keys(PEOPLE).length,
        activePresetId: state.activePresetId,
        selectedId: state.selectedId,
        activeDnaId: state.activeDnaId,
        archiveDocCount: ARCHIVE_DOCS.length,
        lightboxOpen: state.lightbox.open,
        lightboxMode: state.lightbox.mode,
        nodes: state.layout.nodes
      }),
      activatePreset: (id) => activatePreset(id, { animate: false }),
      jumpToPerson: (id) => jumpToPerson(id, { animate: false }),
      expandFromNode,
      toggleDnaHighlight,
      clearDnaHighlight,
      toggleLeftPanel,
      openLightbox,
      setLightboxMode,
      closeLightbox,
      fitToViewport: () => fitToViewport({ animate: false })
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
