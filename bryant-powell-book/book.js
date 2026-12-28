/**
 * From Hartford to White Hall — Interactive Hardcover Book Engine
 * Zero-dependency, file:// safe. Renders window.BOOK_DATA into #book-main.
 */
(function (global) {
  'use strict';

  var DATA = global.BOOK_DATA || { frontMatter: null, chapters: {}, backMatter: null };
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  var THEMES = ['cream', 'sepia', 'evening'];
  var THEME_LABELS = { cream: 'Cream', sepia: 'Sepia', evening: 'Evening' };
  var FONT_STEPS = [0.88, 0.94, 1.0, 1.08, 1.16, 1.26];
  var TREE_URL = 'https://samolang.github.io/public/bryant-family-tree/';

  var STORAGE_KEYS = {
    theme: 'bpb.theme',
    fontScale: 'bpb.fontScale',
    readChapters: 'bpb.readChapters',
    lastSection: 'bpb.lastSection',
    keepsake: 'bpb.keepsake'
  };

  var ALL_PLATES = [];
  var PLATE_BY_INDEX = [];
  var SECTION_META = {};
  var lightboxState = {
    open: false,
    index: 0,
    zoom: 1,
    panX: 0,
    panY: 0,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragOriginX: 0,
    dragOriginY: 0,
    panelOpen: false,
    activeTab: 'transcript',
    lastFocusEl: null
  };

  // =========================================================================
  // Storage & Safe Formatting Utilities
  // =========================================================================
  function storeGet(key, fallback) {
    try {
      var val = localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch (e) {
      return fallback;
    }
  }

  function storeSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  function storeGetJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function storeSetJSON(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch (e) {}
  }

  function escHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Safe inline typography formatter: escapes HTML first, then converts
   * **bold** and *italic* markers without allowing raw HTML injection.
   */
  function formatInline(str) {
    if (!str) return '';
    var s = escHtml(str);
    s = s.replace(/\*\*([^\s*](?:[^*\n]*[^\s*])?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[\s([{"'\u2018\u201C\u2014-])\*([^\s*](?:[^*\n]*[^\s*])?)\*/g, '$1<em>$2</em>');
    return s;
  }

  function toArray(val) {
    if (!val) return [];
    return Array.isArray(val) ? val : [val];
  }

  function normalizeAssetName(raw) {
    if (!raw || typeof raw !== 'string') return '';
    var clean = raw.trim().replace(/\\/g, '/');
    clean = clean.replace(/^(?:\.\/)?(?:assets\/(?:scans|thumbs)\/|sources\/(?:thumbs\/)?)/i, '');
    return clean;
  }

  function scanUrl(filename) {
    var name = normalizeAssetName(filename);
    return name ? 'assets/scans/' + encodeURI(name) : '';
  }

  function thumbUrl(plate) {
    var name = normalizeAssetName(plate.thumb || plate.filename);
    return name ? 'assets/thumbs/' + encodeURI(name) : '';
  }

  function countWords(text) {
    if (!text) return 0;
    var m = String(text).trim().match(/\S+/g);
    return m ? m.length : 0;
  }

  function estimateChapterStats(ch) {
    if (!ch) return { words: 0, minutes: 0, plateCount: 0 };
    var words = 0;
    var plateCount = 0;
    if (ch.epigraph && ch.epigraph.text) words += countWords(ch.epigraph.text);
    toArray(ch.sections).forEach(function (sec) {
      if (sec.heading) words += countWords(sec.heading);
      toArray(sec.blocks).forEach(function (b) {
        if (!b) return;
        if (b.type === 'paragraph' || b.type === 'subheading' || b.type === 'crossRef') {
          words += countWords(b.text);
        } else if (b.type === 'quote') {
          toArray(b.text).forEach(function (t) { words += countWords(t); });
        } else if (b.type === 'archivistNote') {
          words += countWords(b.title) + countWords(b.summary);
          toArray(b.body).forEach(function (t) { words += countWords(t); });
        } else if (b.type === 'tribute') {
          toArray(b.paragraphs).forEach(function (t) { words += countWords(t); });
          if (b.portrait && b.portrait.filename) plateCount += 1;
        } else if (b.type === 'plate') {
          plateCount += 1;
          words += countWords(b.caption);
        } else if (b.type === 'platePair') {
          plateCount += toArray(b.plates).length;
          words += countWords(b.caption);
        }
      });
    });
    var minutes = Math.max(1, Math.round(words / 220));
    return { words: words, minutes: minutes, plateCount: plateCount };
  }

  function registerPlate(plate, contextLabel) {
    var idx = ALL_PLATES.length;
    var record = {
      index: idx,
      id: plate.id || ('plate-' + (idx + 1)),
      filename: normalizeAssetName(plate.filename),
      thumb: normalizeAssetName(plate.thumb || plate.filename),
      title: plate.title || 'Archival Plate',
      year: plate.year || '',
      caption: plate.caption || '',
      credit: plate.credit || '',
      citation: plate.citation || '',
      transcript: plate.transcript || '',
      personId: plate.personId || '',
      contextLabel: contextLabel || 'Archival Plate'
    };
    ALL_PLATES.push(record);
    PLATE_BY_INDEX[idx] = record;
    return record;
  }

  // =========================================================================
  // Default Fallbacks (Graceful rendering if any module is still in progress)
  // =========================================================================
  function getFrontMatter() {
    var fm = DATA.frontMatter || {};
    return {
      title: fm.title || 'From Hartford to White Hall',
      subtitle: fm.subtitle || 'The Powell, Rustin, Morris, Bryant & Herring Story',
      editionLine: fm.editionLine || 'A Family History · 1586–2026',
      preparedFor: fm.preparedFor || 'Prepared for Margaret (Powell) Bryant',
      frontispiece: fm.frontispiece || null,
      dedication: fm.dedication || {
        heading: 'Dedication',
        forLine: 'For Margaret',
        paragraphs: [
          'For Margaret (Powell) Bryant — bringing together four centuries of family stories, photographs, letters, and archival records from New England, the Midwest, the Carolinas, Virginia, and Maryland.'
        ],
        inMemoriamHeading: 'In Loving Memory',
        inMemoriam: [
          {
            name: 'Margaret Glenn "Margie" (Morris) Powell',
            dates: 'October 3, 1931 – October 16, 2026',
            line: 'Beloved mother and fifty-year steward of the Maryland House & Garden Pilgrimage'
          },
          {
            name: 'Priscilla Spalding "Missy" (Powell) Adams',
            dates: 'September 28, 1956 – April 17, 2026',
            line: 'Beloved sister, sailor, educator, and co-founder of Themis Bar Review'
          }
        ]
      },
      readerNote: fm.readerNote || {
        heading: 'A Note on This Book',
        paragraphs: [
          'This digital book is arranged like a traditional family history volume so you can read it straight through from Hartford to White Hall or dip into any chapter by branch or era.'
        ],
        guideItems: [
          { title: 'Archival Plates & Transcripts', text: 'Tap or click any archival scan to zoom in closely and toggle a typed transcript alongside its citation.' },
          { title: 'Archivist’s Notes', text: 'Whenever a family tradition rests on indirect evidence or conflicting records, an Archivist’s Note lays out the exact documentation.' },
          { title: 'Reading Comfort & Print', text: 'Use A− / A+, Cream / Sepia / Evening modes, or Print / Save as PDF from the top bar at any time.' }
        ],
        treeLink: {
          label: 'Open the Interactive Family Tree',
          url: TREE_URL,
          description: 'Explore all 127 relatives, full pedigree charts, and complete document folders in the companion Bryant & Powell Family Atlas.'
        }
      },
      parts: (Array.isArray(fm.parts) && fm.parts.length) ? fm.parts : [
        { number: 1, roman: 'Part I', title: 'Margaret’s Heritage', subtitle: 'New England, the Frontier, the South & Baltimore', eraSpan: '1586–2026', chapters: [1, 2, 3, 4], intro: '' },
        { number: 2, roman: 'Part II', title: 'Ric’s Heritage', subtitle: 'The Carolinas, War & Towson', eraSpan: '1701–2019', chapters: [5, 6], intro: '' },
        { number: 3, roman: 'Part III', title: 'Where the Lines Meet', subtitle: 'Towson, Ruxton & Three Blessings', eraSpan: '1960–2026', chapters: [7], intro: '' }
      ]
    };
  }

  function getChapterMetaFallback(num) {
    var map = {
      1: { title: 'Founders of New England & New York', subtitle: 'Hartford, Plymouth, Stow & Salem', eraSpan: '1586–1793', part: 1 },
      2: { title: 'Pulpits, Reformers & the Road South', subtitle: 'Farmington, Haverhill, Paris & Lowndesboro', eraSpan: '1780s–1913', part: 1 },
      3: { title: 'The Rustins of Omaha', subtitle: 'Sioux City, Omaha, World’s Fairs & Yale', eraSpan: '1857–1912', part: 1 },
      4: { title: 'Nashville, Richmond & the Cathedral', subtitle: 'The Powells, Morrises & Spaldings', eraSpan: '1845–2026', part: 1 },
      5: { title: 'Catfish Creek & Sampson County', subtitle: 'Bryants, McMillans, Herrings & Underwoods', eraSpan: '1701–1935', part: 2 },
      6: { title: 'Wings Over Omaha, Berlin & Iwo Jima', subtitle: 'Service, Letters & the Move to Towson', eraSpan: '1904–2019', part: 2 },
      7: { title: 'Towson, Ruxton & Three Blessings', subtitle: 'Where the Lines Meet in Maryland', eraSpan: '1960–2026', part: 3 }
    };
    return map[num] || { title: 'Chapter ' + num, subtitle: '', eraSpan: '', part: 1 };
  }

  // =========================================================================
  // SVG Mini Lineage Ribbon Renderer
  // =========================================================================
  function wrapSvgLabel(text, maxChars) {
    var str = String(text || '').trim();
    if (str.length <= maxChars) return [str];
    var words = str.split(/\s+/);
    var line1 = '';
    var line2 = '';
    for (var i = 0; i < words.length; i++) {
      var candidate = line1 ? (line1 + ' ' + words[i]) : words[i];
      if (!line1 || candidate.length <= maxChars) {
        line1 = candidate;
      } else {
        line2 = words.slice(i).join(' ');
        break;
      }
    }
    if (line2 && line2.length > maxChars + 3) {
      line2 = line2.slice(0, maxChars + 1).trim() + '…';
    }
    return line2 ? [line1, line2] : [line1];
  }

  function renderLineageRibbon(ribbon, chapterNum) {
    if (!ribbon || !Array.isArray(ribbon.paths) || !ribbon.paths.length) return '';

    var paths = ribbon.paths.filter(function (p) { return p && Array.isArray(p.nodes) && p.nodes.length; });
    if (!paths.length) return '';

    // Check if multiple paths converge on the same right-hand anchor node
    var canMergeAnchor = paths.length > 1 && paths.every(function (p) {
      var last = p.nodes[p.nodes.length - 1];
      return last && last.isAnchor;
    });

    var anchorNode = canMergeAnchor ? paths[0].nodes[paths[0].nodes.length - 1] : null;
    var laneNodesList = paths.map(function (p) {
      return canMergeAnchor ? p.nodes.slice(0, p.nodes.length - 1) : p.nodes.slice();
    });

    var maxLaneCols = 1;
    laneNodesList.forEach(function (nodes) {
      if (nodes.length > maxLaneCols) maxLaneCols = nodes.length;
    });

    var totalCols = canMergeAnchor ? (maxLaneCols + 1) : maxLaneCols;
    var hasUncertain = false;
    paths.forEach(function (p) {
      p.nodes.forEach(function (n) { if (n && n.uncertain) hasUncertain = true; });
    });

    var boxW = 148;
    var boxH = 60;
    var colGap = 28;
    var padX = 16;
    var topPad = 24;
    var rowPitch = 108;
    var svgW = padX * 2 + totalCols * boxW + Math.max(0, totalCols - 1) * colGap;
    var svgH = topPad + paths.length * rowPitch + 14;

    var markerId = 'ribbon-arrow-ch' + chapterNum;
    var markerGoldId = 'ribbon-arrow-gold-ch' + chapterNum;

    var svgParts = [];
    svgParts.push(
      '<svg class="lineage-svg" viewBox="0 0 ' + svgW + ' ' + svgH + '" role="img" aria-label="' +
      escHtml(ribbon.title || 'Chapter lineage diagram') + '">'
    );
    svgParts.push(
      '<defs>' +
      '<marker id="' + markerId + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">' +
      '<path d="M0,1 L7,4 L0,7 Z" fill="var(--border-strong)"/></marker>' +
      '<marker id="' + markerGoldId + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">' +
      '<path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-gold)"/></marker>' +
      '</defs>'
    );

    function drawNodeBox(node, x, y) {
      var isAnchor = !!node.isAnchor;
      var inCh = !!node.inChapter;
      var fill = isAnchor ? 'var(--accent-primary)' : (inCh ? 'var(--bg-elevated)' : 'var(--bg-inset)');
      var stroke = isAnchor ? 'var(--accent-primary)' : (inCh ? 'var(--accent-gold)' : 'var(--border-strong)');
      var strokeW = isAnchor ? '1.8' : (inCh ? '1.6' : '1');
      var textFill = isAnchor ? 'var(--ink-on-accent)' : (inCh ? 'var(--ink-primary)' : 'var(--ink-secondary)');
      var subFill = isAnchor ? 'var(--ink-on-accent)' : 'var(--ink-muted)';
      var lines = wrapSvgLabel(node.label, 17);
      var out = [];

      out.push('<g class="lineage-node">');
      out.push(
        '<rect x="' + x + '" y="' + y + '" width="' + boxW + '" height="' + boxH + '" rx="5" ' +
        'fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + strokeW + '"' +
        (node.uncertain ? ' stroke-dasharray="4 3"' : '') + '/>'
      );
      if (inCh && !isAnchor) {
        out.push('<rect x="' + x + '" y="' + y + '" width="4" height="' + boxH + '" rx="2" fill="var(--accent-gold)"/>');
      }

      var cx = x + boxW / 2;
      if (lines.length === 1) {
        var fs1 = lines[0].length > 15 ? '11.2' : '12.2';
        out.push(
          '<text x="' + cx + '" y="' + (y + 25) + '" text-anchor="middle" ' +
          'font-family="var(--font-serif)" font-size="' + fs1 + '" font-weight="' + (isAnchor || inCh ? '600' : '500') + '" ' +
          'fill="' + textFill + '">' + escHtml(lines[0]) + '</text>'
        );
      } else {
        var maxLineLen = Math.max(lines[0].length, lines[1].length);
        var fs2 = maxLineLen > 16 ? '10.4' : '11.2';
        out.push(
          '<text x="' + cx + '" y="' + (y + 20) + '" text-anchor="middle" ' +
          'font-family="var(--font-serif)" font-size="' + fs2 + '" font-weight="' + (isAnchor || inCh ? '600' : '500') + '" ' +
          'fill="' + textFill + '">' + escHtml(lines[0]) + '</text>'
        );
        out.push(
          '<text x="' + cx + '" y="' + (y + 34) + '" text-anchor="middle" ' +
          'font-family="var(--font-serif)" font-size="' + fs2 + '" font-weight="' + (isAnchor || inCh ? '600' : '500') + '" ' +
          'fill="' + textFill + '">' + escHtml(lines[1]) + '</text>'
        );
      }

      if (node.dates) {
        out.push(
          '<text x="' + cx + '" y="' + (y + 50) + '" text-anchor="middle" ' +
          'font-family="var(--font-ui)" font-size="9.8" fill="' + subFill + '" ' +
          (isAnchor ? 'opacity="0.9"' : '') + '>' + escHtml(node.dates) + '</text>'
        );
      }
      if (node.note) {
        out.push(
          '<text x="' + cx + '" y="' + (y + boxH + 14) + '" text-anchor="middle" ' +
          'font-family="var(--font-serif)" font-style="italic" font-size="9.8" fill="var(--ink-muted)">' +
          escHtml(node.note) + '</text>'
        );
      }
      out.push('</g>');
      return out.join('');
    }

    // Coordinates for unified anchor if merged
    var anchorX = padX + maxLaneCols * (boxW + colGap);
    var anchorY = topPad + ((paths.length - 1) * rowPitch) / 2;

    paths.forEach(function (pathObj, rowIdx) {
      var nodes = laneNodesList[rowIdx];
      var y = topPad + rowIdx * rowPitch;
      var midY = y + boxH / 2;

      // Subtle branch label above first node in lane
      if (pathObj.branch) {
        svgParts.push(
          '<text x="' + padX + '" y="' + (y - 7) + '" font-family="var(--font-ui)" font-size="10" ' +
          'font-weight="700" letter-spacing="0.08em" fill="var(--accent-primary)">' +
          escHtml(String(pathObj.branch).toUpperCase()) + '</text>'
        );
      }

      // Spread nodes cleanly across maxLaneCols so right edge stays balanced
      var laneSpan = maxLaneCols > 1 ? (maxLaneCols - 1) * (boxW + colGap) : 0;
      var positions = nodes.map(function (_n, idx) {
        if (nodes.length === 1) return padX;
        var step = laneSpan / (nodes.length - 1);
        return Math.round(padX + idx * step);
      });

      // Draw edges between lane nodes
      for (var i = 0; i < nodes.length - 1; i++) {
        var x1 = positions[i] + boxW;
        var x2 = positions[i + 1] - 2;
        var isDash = !!(nodes[i].uncertain || nodes[i + 1].uncertain);
        svgParts.push(
          '<line x1="' + x1 + '" y1="' + midY + '" x2="' + x2 + '" y2="' + midY + '" ' +
          'stroke="' + (isDash ? 'var(--accent-gold)' : 'var(--border-strong)') + '" ' +
          'stroke-width="1.5"' + (isDash ? ' stroke-dasharray="5 4"' : '') +
          ' marker-end="url(#' + (isDash ? markerGoldId : markerId) + ')"/>'
        );
      }

      // Draw converging curve from last lane node into merged anchor
      if (canMergeAnchor && nodes.length > 0) {
        var lastX = positions[nodes.length - 1] + boxW;
        var targetX = anchorX - 2;
        var targetY = anchorY + boxH / 2;
        var ctrlX = Math.round((lastX + targetX) / 2);
        var lastUncertain = !!(nodes[nodes.length - 1].uncertain || (anchorNode && anchorNode.uncertain));
        svgParts.push(
          '<path d="M' + lastX + ',' + midY + ' C' + ctrlX + ',' + midY + ' ' + ctrlX + ',' + targetY + ' ' + targetX + ',' + targetY + '" ' +
          'fill="none" stroke="' + (lastUncertain ? 'var(--accent-gold)' : 'var(--border-strong)') + '" ' +
          'stroke-width="1.5"' + (lastUncertain ? ' stroke-dasharray="5 4"' : '') +
          ' marker-end="url(#' + (lastUncertain ? markerGoldId : markerId) + ')"/>'
        );
      }

      // Draw node boxes
      for (var j = 0; j < nodes.length; j++) {
        svgParts.push(drawNodeBox(nodes[j], positions[j], y));
      }
    });

    if (canMergeAnchor && anchorNode) {
      svgParts.push(drawNodeBox(anchorNode, anchorX, anchorY));
    }

    svgParts.push('</svg>');

    var legendHtml =
      '<div class="lineage-ribbon-legend">' +
      '<span class="legend-chip"><span class="legend-dot legend-dot-chapter"></span>This chapter</span>' +
      '<span class="legend-chip"><span class="legend-dot legend-dot-bridge"></span>Bridging chapters</span>' +
      '<span class="legend-chip"><span class="legend-dot legend-dot-anchor"></span>Destination</span>' +
      (hasUncertain ? '<span class="legend-chip"><span class="legend-line-uncertain"></span>Indirect lead / open record</span>' : '') +
      '</div>';

    return (
      '<figure class="lineage-ribbon" aria-label="Pedigree connection diagram">' +
      '<div class="lineage-ribbon-header">' +
      '<div class="lineage-ribbon-title">' + escHtml(ribbon.title || 'Lineage Path') + '</div>' +
      legendHtml +
      '</div>' +
      '<div class="lineage-scroll-hint" aria-hidden="true">Swipe &rarr; to trace full path</div>' +
      '<div class="lineage-ribbon-scroll-wrap">' +
      '<div class="lineage-ribbon-scroll">' + svgParts.join('') + '</div>' +
      '</div>' +
      (ribbon.caption ? '<figcaption class="lineage-ribbon-caption">' + formatInline(ribbon.caption) + '</figcaption>' : '') +
      '</figure>'
    );
  }

  // =========================================================================
  // Plate & Chapter Block Renderers
  // =========================================================================
  function renderPlateFigure(plate, contextLabel, extraClass) {
    if (!plate || !plate.filename) return '';
    var rec = registerPlate(plate, contextLabel);
    var layoutClass = plate.layout ? ('layout-' + escHtml(plate.layout)) : 'layout-wide';
    var hasTranscript = !!(rec.transcript && String(rec.transcript).trim());
    var imgSrc = scanUrl(rec.filename);
    var thumbSrc = thumbUrl(rec);

    return (
      '<figure class="archival-plate ' + layoutClass + (extraClass ? ' ' + extraClass : '') + '" id="' + escHtml(rec.id) + '">' +
      '<button type="button" class="plate-stage-btn" data-open-plate="' + rec.index + '" aria-label="Inspect ' + escHtml(rec.title) + ' in lightbox">' +
      '<img class="plate-img" src="' + escHtml(imgSrc) + '" srcset="' + escHtml(thumbSrc) + ' 360w, ' + escHtml(imgSrc) + ' 1200w" sizes="(max-width: 440px) 360px, 760px" data-fallback-src="' + escHtml(thumbSrc) + '" alt="' + escHtml(rec.title) + '" loading="lazy" decoding="async">' +
      '<span class="plate-hover-pill">' + (hasTranscript ? 'Zoom &amp; Transcript &#10530;' : 'Zoom Scan &#10530;') + '</span>' +
      '</button>' +
      '<figcaption class="plate-caption-block">' +
      '<div class="plate-title-row">' +
      '<span class="plate-title">' + formatInline(rec.title) + '</span>' +
      (rec.year ? '<span class="plate-year">' + escHtml(rec.year) + '</span>' : '') +
      '</div>' +
      (rec.caption ? '<p class="plate-caption">' + formatInline(rec.caption) + '</p>' : '') +
      '<div class="plate-footer-row">' +
      '<span class="plate-credit">' + escHtml(rec.credit || rec.citation || 'Archival record') + '</span>' +
      '<button type="button" class="plate-inspect-btn" data-open-plate="' + rec.index + '"' + (hasTranscript ? ' data-open-transcript="1"' : '') + '>' +
      (hasTranscript ? 'Inspect Scan &amp; Transcript' : 'Inspect Scan &amp; Citation') +
      '</button>' +
      '</div>' +
      '</figcaption>' +
      '</figure>'
    );
  }

  function renderStatusLabel(status) {
    var s = String(status || 'context').toLowerCase();
    if (s === 'verified') return 'Verified Record';
    if (s === 'strong-lead') return 'Strong Lead';
    if (s === 'conflict') return 'Record Conflict';
    if (s === 'open-lead') return 'Open Lead';
    return 'Archival Context';
  }

  function renderBlock(block, chapterContext, state) {
    if (!block || !block.type) return '';

    if (block.type === 'paragraph') {
      var useDropCap = false;
      if (!state.usedFirstPara) {
        state.usedFirstPara = true;
        useDropCap = block.dropCap !== false;
      } else if (block.dropCap === true) {
        useDropCap = true;
      }
      return '<p class="book-para' + (useDropCap ? ' has-dropcap' : '') + '">' + formatInline(block.text) + '</p>';
    }

    if (block.type === 'subheading') {
      return '<h4 class="chapter-subheading">' + formatInline(block.text) + '</h4>';
    }

    if (block.type === 'plate') {
      return renderPlateFigure(block, chapterContext);
    }

    if (block.type === 'platePair') {
      var plates = toArray(block.plates).filter(function (p) { return p && p.filename; });
      if (!plates.length) return '';
      return (
        '<div class="plate-pair-block">' +
        '<div class="plate-pair-grid">' +
        plates.map(function (p) { return renderPlateFigure(p, chapterContext); }).join('') +
        '</div>' +
        (block.caption ? '<p class="plate-pair-shared-caption">' + formatInline(block.caption) + '</p>' : '') +
        '</div>'
      );
    }

    if (block.type === 'quote') {
      var paras = toArray(block.text).map(function (t) {
        return '<p>' + formatInline(t) + '</p>';
      }).join('');
      var attrParts = [];
      if (block.author) attrParts.push('<span class="quote-author">' + escHtml(block.author) + '</span>');
      if (block.date) attrParts.push(escHtml(block.date));
      if (block.source) attrParts.push('<em>' + formatInline(block.source) + '</em>');
      return (
        '<aside class="quote-callout" aria-label="Historical quotation">' +
        '<div class="quote-callout-label">' + escHtml(block.label || 'In Their Own Words') + '</div>' +
        (block.title ? '<div class="quote-callout-title">' + formatInline(block.title) + '</div>' : '') +
        '<blockquote class="quote-callout-body">' + paras + '</blockquote>' +
        '<footer class="quote-callout-footer">' +
        attrParts.join(' &middot; ') +
        (block.copyrightNote ? '<span class="quote-copyright">' + escHtml(block.copyrightNote) + '</span>' : '') +
        '</footer>' +
        '</aside>'
      );
    }

    if (block.type === 'archivistNote') {
      var status = String(block.status || 'context').toLowerCase();
      var bodyParas = toArray(block.body).map(function (t) {
        return '<p>' + formatInline(t) + '</p>';
      }).join('');
      return (
        '<details class="archivist-note" data-status="' + escHtml(status) + '"' + (block.defaultOpen ? ' open' : '') + '>' +
        '<summary class="archivist-note-summary">' +
        '<span class="archivist-note-top">' +
        '<span class="archivist-kicker">Archivist’s Note</span>' +
        '<span class="status-pill status-pill-' + escHtml(status) + '">' + escHtml(renderStatusLabel(status)) + '</span>' +
        '</span>' +
        '<span class="archivist-note-title">' + formatInline(block.title || 'Documentary Note') + '</span>' +
        (block.summary ? '<span class="archivist-note-teaser">' + formatInline(block.summary) + '</span>' : '') +
        '</summary>' +
        '<div class="archivist-note-body">' + bodyParas + '</div>' +
        '</details>'
      );
    }

    if (block.type === 'tribute') {
      var portraitHtml = (block.portrait && block.portrait.filename)
        ? '<div class="tribute-portrait-wrap">' + renderPlateFigure(block.portrait, block.name || chapterContext) + '</div>'
        : '';
      var tribParas = toArray(block.paragraphs).map(function (t) {
        return '<p>' + formatInline(t) + '</p>';
      }).join('');
      return (
        '<section class="tribute-panel" aria-label="Memorial tribute to ' + escHtml(block.name || '') + '">' +
        '<header class="tribute-header">' +
        '<div class="tribute-label">' + escHtml(block.label || 'In Loving Memory') + '</div>' +
        '<h3 class="tribute-name">' + escHtml(block.name || '') + '</h3>' +
        (block.dates ? '<div class="tribute-dates">' + escHtml(block.dates) + '</div>' : '') +
        (block.subtitle ? '<p class="tribute-subtitle">' + formatInline(block.subtitle) + '</p>' : '') +
        '</header>' +
        portraitHtml +
        '<div class="tribute-body">' + tribParas + '</div>' +
        (block.closingLine ? '<p class="tribute-closing">' + formatInline(block.closingLine) + '</p>' : '') +
        '</section>'
      );
    }

    if (block.type === 'crossRef') {
      var targetNum = parseInt(block.targetChapter, 10);
      var href = targetNum ? ('#ch' + targetNum) : '#toc';
      var linkLabel = targetNum ? ('Chapter ' + (ROMAN[targetNum] || targetNum) + ' \u2192') : 'Contents';
      return (
        '<aside class="cross-ref">' +
        '<span>' + formatInline(block.text) + '</span>' +
        '<a class="cross-ref-link" href="' + href + '">' + linkLabel + '</a>' +
        '</aside>'
      );
    }

    return '';
  }

  // =========================================================================
  // Full Book Render
  // =========================================================================
  function renderBook() {
    ALL_PLATES = [];
    PLATE_BY_INDEX = [];
    SECTION_META = {};

    var fm = getFrontMatter();
    var readSet = {};
    toArray(storeGetJSON(STORAGE_KEYS.readChapters, [])).forEach(function (n) {
      readSet[String(n)] = true;
    });

    var chapterStats = {};
    var totalWords = 0;
    var totalMinutes = 0;
    for (var cn = 1; cn <= 7; cn++) {
      var st = estimateChapterStats(DATA.chapters[cn]);
      chapterStats[cn] = st;
      totalWords += st.words;
      totalMinutes += st.minutes;
    }

    var partsHtml = [];

    // 1. COVER / TITLE PAGE
    SECTION_META['cover'] = 'Title Page';
    var frontispieceHtml = (fm.frontispiece && fm.frontispiece.filename)
      ? '<div class="cover-frontispiece">' + renderPlateFigure(fm.frontispiece, 'Frontispiece') + '</div>'
      : '';

    partsHtml.push(
      '<section id="cover" class="book-cover" data-track-section="cover" aria-label="Title Page">' +
      '<div class="book-cover-frame">' +
      '<div class="cover-edition">' + escHtml(fm.editionLine) + '</div>' +
      '<h1 class="cover-title">' + escHtml(fm.title) + '</h1>' +
      '<p class="cover-subtitle">' + escHtml(fm.subtitle) + '</p>' +
      '<svg class="cover-ornament-svg" viewBox="0 0 180 22" aria-hidden="true">' +
      '<line x1="6" y1="11" x2="72" y2="11" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>' +
      '<path d="M90 3 L97 11 L90 19 L83 11 Z" fill="none" stroke="currentColor" stroke-width="1.2"/>' +
      '<circle cx="90" cy="11" r="2.2" fill="currentColor"/>' +
      '<line x1="108" y1="11" x2="174" y2="11" stroke="currentColor" stroke-width="0.9" opacity="0.7"/>' +
      '</svg>' +
      '<p class="cover-prepared-for">' + escHtml(fm.preparedFor) + '</p>' +
      frontispieceHtml +
      '<div id="resume-slot"></div>' +
      '<div class="cover-actions">' +
      '<a href="#dedication" class="btn-primary">Begin Reading</a>' +
      '<a href="#toc" class="btn-secondary">Table of Contents</a>' +
      '</div>' +
      '</div>' +
      '</section>'
    );

    // 2. DEDICATION
    SECTION_META['dedication'] = 'Dedication';
    var ded = fm.dedication || {};
    var dedParas = toArray(ded.paragraphs).map(function (p) {
      return '<p>' + formatInline(p) + '</p>';
    }).join('');
    var memItems = toArray(ded.inMemoriam).map(function (m) {
      return (
        '<div class="in-memoriam-item">' +
        '<div class="in-memoriam-name">' + escHtml(m.name) + '</div>' +
        (m.dates ? '<div class="in-memoriam-dates">' + escHtml(m.dates) + '</div>' : '') +
        (m.line ? '<p class="in-memoriam-line">' + formatInline(m.line) + '</p>' : '') +
        '</div>'
      );
    }).join('');

    partsHtml.push(
      '<section id="dedication" class="front-section book-dedication" data-track-section="dedication" aria-labelledby="dedication-heading">' +
      '<div id="dedication-heading" class="small-caps-kicker">' + escHtml(ded.heading || 'Dedication') + '</div>' +
      (ded.forLine ? '<p class="dedication-for">' + escHtml(ded.forLine) + '</p>' : '') +
      '<div class="dedication-body">' + dedParas + '</div>' +
      (memItems
        ? '<div class="in-memoriam-box">' +
          '<h2 class="in-memoriam-heading">' + escHtml(ded.inMemoriamHeading || 'In Loving Memory') + '</h2>' +
          '<div class="in-memoriam-grid">' + memItems + '</div>' +
          '</div>'
        : '') +
      '</section>'
    );

    // 3. A NOTE ON THIS BOOK
    SECTION_META['reader-note'] = 'A Note on This Book';
    var rn = fm.readerNote || {};
    var rnParas = toArray(rn.paragraphs).map(function (p) {
      return '<p class="book-para">' + formatInline(p) + '</p>';
    }).join('');
    var rnGuide = toArray(rn.guideItems).map(function (g) {
      return (
        '<div class="guide-card">' +
        '<h3 class="guide-card-title">' + escHtml(g.title) + '</h3>' +
        '<p>' + formatInline(g.text) + '</p>' +
        '</div>'
      );
    }).join('');
    var treeLink = rn.treeLink || { label: 'Open Interactive Family Tree', url: TREE_URL, description: '' };

    partsHtml.push(
      '<section id="reader-note" class="front-section book-reader-note" data-track-section="reader-note" aria-labelledby="reader-note-heading">' +
      '<div class="small-caps-kicker">Reader’s Guide</div>' +
      '<h2 id="reader-note-heading" class="reader-note-heading">' + escHtml(rn.heading || 'A Note on This Book') + '</h2>' +
      rnParas +
      (rnGuide ? '<div class="reader-note-guide">' + rnGuide + '</div>' : '') +
      '<div class="tree-companion-card">' +
      '<div>' +
      '<div class="tree-companion-title">Companion Archive: Bryant &amp; Powell Family Tree</div>' +
      (treeLink.description ? '<p>' + formatInline(treeLink.description) + '</p>' : '') +
      '</div>' +
      '<a class="btn-secondary" href="' + escHtml(treeLink.url || TREE_URL) + '" target="_blank" rel="noopener noreferrer">' +
      escHtml(treeLink.label || 'Open Interactive Tree') + ' &#8599;</a>' +
      '</div>' +
      '</section>'
    );

    // 4. TABLE OF CONTENTS
    SECTION_META['toc'] = 'Table of Contents';
    var tocPartsHtml = fm.parts.map(function (part) {
      var chItems = toArray(part.chapters).map(function (num) {
        var ch = DATA.chapters[num];
        var fb = getChapterMetaFallback(num);
        var title = ch ? ch.title : fb.title;
        var subtitle = ch ? ch.subtitle : fb.subtitle;
        var era = ch ? ch.eraSpan : fb.eraSpan;
        var stats = chapterStats[num];
        var isRead = !!readSet[String(num)];
        return (
          '<li class="toc-chapter-item">' +
          '<a class="toc-chapter-link" href="#ch' + num + '">' +
          '<span class="toc-ch-num">Chapter ' + (ROMAN[num] || num) + '</span>' +
          '<span><span class="toc-ch-title">' + escHtml(title) + '</span>' +
          (subtitle ? '<span class="toc-ch-sub">' + escHtml(subtitle) + '</span>' : '') +
          '</span>' +
          '<span class="toc-ch-meta">' +
          (era ? '<span>' + escHtml(era) + '</span><br>' : '') +
          (stats.words > 0 ? '<span>~' + stats.minutes + ' min read</span>' : '<span>Draft pending</span>') +
          '<span class="toc-ch-read-badge" data-toc-read-badge="' + num + '"' + (isRead ? '' : ' hidden') + '> &#10003; Read</span>' +
          '</span>' +
          '</a>' +
          '</li>'
        );
      }).join('');

      return (
        '<div class="toc-part">' +
        '<div class="toc-part-head">' +
        '<div><span class="toc-part-roman">' + escHtml(part.roman || ('Part ' + part.number)) + '</span>' +
        '<span class="toc-part-title">' + escHtml(part.title) + '</span></div>' +
        (part.eraSpan ? '<span class="toc-part-era">' + escHtml(part.eraSpan) + '</span>' : '') +
        '</div>' +
        (part.intro ? '<p class="toc-part-intro">' + formatInline(part.intro) + '</p>' : '') +
        '<ol class="toc-chapter-list">' + chItems + '</ol>' +
        '</div>'
      );
    }).join('');

    var castCount = (DATA.backMatter && DATA.backMatter.cast && Array.isArray(DATA.backMatter.cast.people))
      ? DATA.backMatter.cast.people.length : 127;

    partsHtml.push(
      '<section id="toc" class="book-toc" data-track-section="toc" aria-labelledby="toc-heading">' +
      '<header class="toc-header">' +
      '<div class="small-caps-kicker">Contents</div>' +
      '<h2 id="toc-heading" class="toc-heading">Table of Contents</h2>' +
      (totalWords > 0
        ? '<div class="toc-summary-meta">Seven Chapters &middot; ~' + totalWords.toLocaleString() + ' words &middot; ~' + totalMinutes + ' min total reading</div>'
        : '') +
      '</header>' +
      tocPartsHtml +
      '<div class="toc-part">' +
      '<div class="toc-part-head">' +
      '<div><span class="toc-part-roman">Back Matter</span><span class="toc-part-title">Reference &amp; Family Keepsake</span></div>' +
      '<span class="toc-part-era">1586–2026</span>' +
      '</div>' +
      '<div class="toc-backmatter-links">' +
      '<a class="toc-appendix-link" href="#chronology"><div class="toc-appendix-title">Master Chronology</div><div class="toc-appendix-desc">Four-century timeline jumping to chapters</div></a>' +
      '<a class="toc-appendix-link" href="#cast"><div class="toc-appendix-title">Cast of Characters</div><div class="toc-appendix-desc">Searchable index of all ' + castCount + ' relatives</div></a>' +
      '<a class="toc-appendix-link" href="#keepsake"><div class="toc-appendix-title">Family Keepsake</div><div class="toc-appendix-desc">Photos &amp; memories to add (1954–2026)</div></a>' +
      '</div>' +
      '</div>' +
      '</section>'
    );

    // 5. PARTS I–III & CHAPTERS 1–7
    fm.parts.forEach(function (part) {
      var partId = 'part-' + part.number;
      SECTION_META[partId] = (part.roman || ('Part ' + part.number)) + ' · ' + part.title;
      partsHtml.push(
        '<section id="' + partId + '" class="part-divider" data-track-section="' + partId + '" aria-label="' + escHtml(part.roman + ': ' + part.title) + '">' +
        '<div class="part-divider-roman">' + escHtml(part.roman || ('Part ' + part.number)) + '</div>' +
        '<h2 class="part-divider-title">' + escHtml(part.title) + '</h2>' +
        (part.subtitle ? '<p class="part-divider-sub">' + escHtml(part.subtitle) + '</p>' : '') +
        (part.eraSpan ? '<div class="part-divider-era">' + escHtml(part.eraSpan) + '</div>' : '') +
        (part.intro ? '<p class="part-divider-intro">' + formatInline(part.intro) + '</p>' : '') +
        '</section>'
      );

      toArray(part.chapters).forEach(function (num) {
        var ch = DATA.chapters[num];
        var fb = getChapterMetaFallback(num);
        var chId = 'ch' + num;
        var title = ch ? ch.title : fb.title;
        var subtitle = ch ? ch.subtitle : fb.subtitle;
        var era = ch ? ch.eraSpan : fb.eraSpan;
        var roman = ROMAN[num] || String(num);
        var stats = chapterStats[num];
        var isRead = !!readSet[String(num)];
        var ctxLabel = 'Chapter ' + roman + ' · ' + title;
        SECTION_META[chId] = ctxLabel;

        var chParts = [];
        chParts.push(
          '<article id="' + chId + '" class="book-chapter" data-chapter="' + num + '" data-track-section="' + chId + '" aria-labelledby="ch-title-' + num + '">' +
          '<header class="chapter-header">' +
          '<div class="chapter-kicker">' + escHtml((part.roman || ('Part ' + part.number)) + ' · ' + part.title) + '</div>' +
          '<div class="chapter-number-label">Chapter ' + roman + '</div>' +
          '<h2 id="ch-title-' + num + '" class="chapter-title">' + escHtml(title) + '</h2>' +
          (subtitle ? '<p class="chapter-subtitle">' + escHtml(subtitle) + '</p>' : '') +
          '<div class="chapter-meta-row">' +
          (era ? '<span>' + escHtml(era) + '</span>' : '') +
          (stats.words > 0 ? '<span>&middot;</span><span>~' + stats.minutes + ' min read</span>' : '') +
          (stats.plateCount > 0 ? '<span>&middot;</span><span>' + stats.plateCount + ' archival ' + (stats.plateCount === 1 ? 'plate' : 'plates') + '</span>' : '') +
          '<button type="button" class="chapter-read-toggle' + (isRead ? ' is-read' : '') + '" data-toggle-read="' + num + '" aria-pressed="' + (isRead ? 'true' : 'false') + '">' +
          (isRead ? '&#10003; Marked read' : 'Mark chapter read') +
          '</button>' +
          '</div>' +
          '</header>'
        );

        if (!ch) {
          chParts.push(
            '<div class="chapter-placeholder">Chapter ' + roman + ' (' + escHtml(title) + ') is currently being drafted.</div>'
          );
        } else {
          if (ch.epigraph && ch.epigraph.text) {
            var epAttr = [];
            if (ch.epigraph.attribution) epAttr.push('&mdash; ' + escHtml(ch.epigraph.attribution));
            if (ch.epigraph.source) epAttr.push('<em>' + formatInline(ch.epigraph.source) + '</em>');
            chParts.push(
              '<figure class="chapter-epigraph">' +
              '<blockquote>&ldquo;' + formatInline(ch.epigraph.text) + '&rdquo;</blockquote>' +
              (epAttr.length ? '<figcaption>' + epAttr.join(', ') + '</figcaption>' : '') +
              '</figure>'
            );
          }

          if (ch.lineageRibbon) {
            chParts.push(renderLineageRibbon(ch.lineageRibbon, num));
          }

          var blockState = { usedFirstPara: false };
          toArray(ch.sections).forEach(function (sec, sIdx) {
            var secId = sec.id || (chId + '-sec-' + (sIdx + 1));
            chParts.push('<section id="' + escHtml(secId) + '" class="chapter-section">');
            if (sec.heading) {
              chParts.push('<h3 class="chapter-section-heading">' + formatInline(sec.heading) + '</h3>');
            }
            toArray(sec.blocks).forEach(function (b) {
              chParts.push(renderBlock(b, ctxLabel, blockState));
            });
            chParts.push('</section>');
          });

          if (ch.sources && (ch.sources.summary || (Array.isArray(ch.sources.items) && ch.sources.items.length))) {
            var srcItems = toArray(ch.sources.items).map(function (it) {
              if (typeof it === 'string') return '<li>' + formatInline(it) + '</li>';
              var labelHtml = it.url
                ? '<a href="' + escHtml(it.url) + '" target="_blank" rel="noopener noreferrer">' + escHtml(it.label || it.url) + '</a>'
                : '<strong>' + escHtml(it.label || '') + '</strong>';
              return '<li>' + labelHtml + (it.detail ? ' &mdash; ' + formatInline(it.detail) : '') + '</li>';
            }).join('');
            chParts.push(
              '<details class="chapter-sources">' +
              '<summary>Sources &amp; Archival Records for Chapter ' + roman + '</summary>' +
              '<div class="chapter-sources-body">' +
              (ch.sources.summary ? '<p>' + formatInline(ch.sources.summary) + '</p>' : '') +
              (srcItems ? '<ul class="chapter-sources-list">' + srcItems + '</ul>' : '') +
              '</div>' +
              '</details>'
            );
          }
        }

        // Prev / Next Chapter Nav
        var prevHref = num > 1 ? ('#ch' + (num - 1)) : '#toc';
        var prevLabel = num > 1
          ? ('Chapter ' + ROMAN[num - 1] + ': ' + ((DATA.chapters[num - 1] && DATA.chapters[num - 1].title) || getChapterMetaFallback(num - 1).title))
          : 'Table of Contents';
        var nextHref = num < 7 ? ('#ch' + (num + 1)) : '#chronology';
        var nextLabel = num < 7
          ? ('Chapter ' + ROMAN[num + 1] + ': ' + ((DATA.chapters[num + 1] && DATA.chapters[num + 1].title) || getChapterMetaFallback(num + 1).title))
          : 'Back Matter: Master Chronology';

        chParts.push(
          '<nav class="chapter-nav" aria-label="Chapter navigation">' +
          '<a class="chapter-nav-btn is-prev" href="' + prevHref + '">' +
          '<span class="chapter-nav-dir">&larr; Previous</span>' +
          '<span class="chapter-nav-title">' + escHtml(prevLabel) + '</span>' +
          '</a>' +
          '<a class="chapter-nav-btn is-next" href="' + nextHref + '">' +
          '<span class="chapter-nav-dir">Next &rarr;</span>' +
          '<span class="chapter-nav-title">' + escHtml(nextLabel) + '</span>' +
          '</a>' +
          '</nav>' +
          '</article>'
        );

        partsHtml.push(chParts.join(''));
      });
    });

    // 6. BACK MATTER: Chronology, Cast of Characters, Family Keepsake
    partsHtml.push(renderBackMatter());

    var mainEl = document.getElementById('book-main');
    if (mainEl) {
      mainEl.innerHTML = partsHtml.join('');
    }

    renderTocDrawer(fm, chapterStats, readSet);
    renderResumeCard();
    bindDynamicEvents();
    bindImageFallbacks();
  }

  function renderBackMatter() {
    var bm = DATA.backMatter || {};
    var out = [];

    // Chronology
    SECTION_META['chronology'] = 'Master Chronology';
    var chron = bm.chronology || {};
    var entries = toArray(chron.entries).slice().sort(function (a, b) {
      return (a.sortYear || 0) - (b.sortYear || 0);
    });

    var chronBranches = [];
    var seenBranch = {};
    entries.forEach(function (e) {
      if (e && e.branch && !seenBranch[e.branch]) {
        seenBranch[e.branch] = true;
        chronBranches.push(e.branch);
      }
    });

    out.push(
      '<section id="chronology" class="back-matter-section" data-track-section="chronology" aria-labelledby="chronology-heading">' +
      '<header class="back-matter-header">' +
      '<div class="small-caps-kicker">Back Matter &middot; I</div>' +
      '<h2 id="chronology-heading" class="back-matter-heading">' + escHtml(chron.heading || 'Master Chronology') + '</h2>' +
      (chron.subtitle ? '<p class="back-matter-sub">' + escHtml(chron.subtitle) + '</p>' : '') +
      (chron.intro ? '<p class="back-matter-intro">' + formatInline(chron.intro) + '</p>' : '') +
      '</header>'
    );

    if (entries.length) {
      out.push(
        '<div class="chronology-filters" role="group" aria-label="Filter chronology by branch">' +
        '<button type="button" class="filter-pill is-active" data-chron-filter="all">All (' + entries.length + ')</button>' +
        chronBranches.map(function (br) {
          return '<button type="button" class="filter-pill" data-chron-filter="' + escHtml(br) + '">' + escHtml(br) + '</button>';
        }).join('') +
        '</div>' +
        '<ol id="chronology-list" class="chronology-list">' +
        entries.map(function (e) {
          var chNum = parseInt(e.chapterNumber || e.chapterId, 10) || 1;
          return (
            '<li class="chronology-entry" data-chron-branch="' + escHtml(e.branch || '') + '">' +
            '<div class="chronology-year">' + escHtml(e.year || e.sortYear || '') + '</div>' +
            '<div class="chronology-card">' +
            '<div class="chronology-card-top">' +
            '<span class="chronology-title">' + formatInline(e.title) + '</span>' +
            '<a class="chronology-jump" href="#ch' + chNum + '">Chapter ' + (ROMAN[chNum] || chNum) + ' &rarr;</a>' +
            '</div>' +
            (e.summary ? '<p class="chronology-summary">' + formatInline(e.summary) + '</p>' : '') +
            (e.branch ? '<span class="chronology-branch">' + escHtml(e.branch) + '</span>' : '') +
            '</div>' +
            '</li>'
          );
        }).join('') +
        '</ol>'
      );
    } else {
      out.push('<div class="chapter-placeholder">Master Chronology (1586–2026) is currently being assembled.</div>');
    }
    out.push('</section>');

    // Cast of Characters
    SECTION_META['cast'] = 'Cast of Characters';
    var cast = bm.cast || {};
    var people = toArray(cast.people);
    var canonicalBranches = [
      'Powell',
      'Rustin / Hooker / Willett',
      'Morris / Spalding',
      'Bryant / McMillan',
      'Herring / Underwood / Warren',
      'Powell–Bryant'
    ];
    var branchOrder = [];
    canonicalBranches.forEach(function (b) {
      if (people.some(function (p) { return p && p.branch === b; })) branchOrder.push(b);
    });
    people.forEach(function (p) {
      if (p && p.branch && branchOrder.indexOf(p.branch) === -1) branchOrder.push(p.branch);
    });

    out.push(
      '<section id="cast" class="back-matter-section" data-track-section="cast" aria-labelledby="cast-heading">' +
      '<header class="back-matter-header">' +
      '<div class="small-caps-kicker">Back Matter &middot; II</div>' +
      '<h2 id="cast-heading" class="back-matter-heading">' + escHtml(cast.heading || 'Cast of Characters') + '</h2>' +
      (cast.subtitle ? '<p class="back-matter-sub">' + escHtml(cast.subtitle) + '</p>' : '') +
      (cast.intro ? '<p class="back-matter-intro">' + formatInline(cast.intro) + '</p>' : '') +
      '</header>'
    );

    if (people.length) {
      out.push(
        '<div class="cast-controls">' +
        '<div class="cast-search-row">' +
        '<input type="search" id="cast-search" class="cast-search-input" placeholder="Search by name, relationship, era, or story\u2026" aria-label="Search Cast of Characters">' +
        '<select id="cast-chapter-filter" class="cast-chapter-select" aria-label="Filter by chapter">' +
        '<option value="all">All Chapters (I–VII)</option>' +
        '<option value="1">Chapter I &middot; Founders (1586–1793)</option>' +
        '<option value="2">Chapter II &middot; Pulpits &amp; Road South</option>' +
        '<option value="3">Chapter III &middot; The Rustins of Omaha</option>' +
        '<option value="4">Chapter IV &middot; Nashville, Richmond &amp; Cathedral</option>' +
        '<option value="5">Chapter V &middot; Catfish Creek &amp; Sampson Co.</option>' +
        '<option value="6">Chapter VI &middot; Omaha, Berlin &amp; Iwo Jima</option>' +
        '<option value="7">Chapter VII &middot; Towson, Ruxton &amp; 3 Blessings</option>' +
        '</select>' +
        '</div>' +
        '<div id="cast-branch-pills" class="cast-branch-pills" role="group" aria-label="Filter by family branch">' +
        '<button type="button" class="filter-pill is-active" data-cast-branch="all">All Branches</button>' +
        branchOrder.map(function (b) {
          return '<button type="button" class="filter-pill" data-cast-branch="' + escHtml(b) + '">' + escHtml(b) + '</button>';
        }).join('') +
        '</div>' +
        '<div class="cast-count-bar">' +
        '<span id="cast-count-label">Showing ' + people.length + ' of ' + people.length + ' relatives</span>' +
        '<button type="button" id="cast-reset-btn" class="cast-reset-btn" hidden>Clear filters</button>' +
        '</div>' +
        '</div>' +
        '<div id="cast-grid" class="cast-grid"></div>'
      );
    } else {
      out.push('<div class="chapter-placeholder">Cast of Characters (127 relatives) is currently being assembled.</div>');
    }
    out.push('</section>');

    // Family Keepsake
    SECTION_META['keepsake'] = 'Family Keepsake';
    var ks = bm.keepsake || {};
    var savedKeepsake = storeGetJSON(STORAGE_KEYS.keepsake, {});
    var categories = toArray(ks.categories);

    out.push(
      '<section id="keepsake" class="back-matter-section" data-track-section="keepsake" aria-labelledby="keepsake-heading">' +
      '<header class="back-matter-header">' +
      '<div class="small-caps-kicker">Back Matter &middot; III</div>' +
      '<h2 id="keepsake-heading" class="back-matter-heading">' + escHtml(ks.heading || 'Family Keepsake — Photos & Memories to Add') + '</h2>' +
      (ks.subtitle ? '<p class="back-matter-sub">' + escHtml(ks.subtitle) + '</p>' : '') +
      (ks.intro ? '<p class="back-matter-intro">' + formatInline(ks.intro) + '</p>' : '') +
      '</header>'
    );

    if (categories.length) {
      out.push(
        '<div class="keepsake-actions">' +
        '<button type="button" id="keepsake-export-btn" class="btn-secondary">Export Saved Memories (.txt)</button>' +
        '<button type="button" id="keepsake-print-btn" class="btn-primary">Print / Save Keepsake as PDF</button>' +
        '</div>'
      );

      categories.forEach(function (cat, cIdx) {
        var prompts = toArray(cat.prompts);
        out.push(
          '<div class="keepsake-category" id="' + escHtml(cat.id || ('ks-cat-' + cIdx)) + '">' +
          '<div class="keepsake-cat-header">' +
          '<h3 class="keepsake-cat-title">' + escHtml(cat.title) + '</h3>' +
          (cat.eraSpan ? '<span class="keepsake-cat-era">' + escHtml(cat.eraSpan) + '</span>' : '') +
          '</div>' +
          (cat.description ? '<p class="keepsake-cat-desc">' + formatInline(cat.description) + '</p>' : '') +
          prompts.map(function (pr, pIdx) {
            var pid = pr.id || ('ks-p-' + cIdx + '-' + pIdx);
            var existing = savedKeepsake[pid] || '';
            return (
              '<div class="keepsake-prompt-card">' +
              '<label class="keepsake-prompt-title" for="ks-input-' + escHtml(pid) + '">' + escHtml(pr.title) + '</label>' +
              '<p class="keepsake-prompt-text">' + formatInline(pr.prompt) + '</p>' +
              '<textarea id="ks-input-' + escHtml(pid) + '" class="keepsake-textarea" data-keepsake-id="' + escHtml(pid) + '" ' +
              'placeholder="' + escHtml(pr.placeholder || 'Write a memory, photo note, or family story here…') + '">' +
              escHtml(existing) + '</textarea>' +
              '<div class="keepsake-save-status" data-keepsake-status="' + escHtml(pid) + '">' +
              (existing ? 'Saved in this browser' : '') + '</div>' +
              '<div class="keepsake-print-output" data-keepsake-print="' + escHtml(pid) + '">' +
              renderKeepsakePrintMarkup(existing) +
              '</div>' +
              '</div>'
            );
          }).join('') +
          '</div>'
        );
      });
    } else {
      out.push('<div class="chapter-placeholder">Family Keepsake prompts (1954–2026) are currently being assembled.</div>');
    }

    out.push('</section>');
    return out.join('');
  }

  function renderKeepsakePrintMarkup(text) {
    if (text && String(text).trim()) {
      return '<div class="keepsake-print-filled">' + escHtml(text) + '</div>';
    }
    return (
      '<div class="keepsake-print-lines" aria-hidden="true">' +
      '<div class="keepsake-rule-line"></div>' +
      '<div class="keepsake-rule-line"></div>' +
      '<div class="keepsake-rule-line"></div>' +
      '<div class="keepsake-rule-line"></div>' +
      '</div>'
    );
  }

  // =========================================================================
  // Slide-Over TOC Drawer & Resume Bookmark
  // =========================================================================
  function renderTocDrawer(fm, chapterStats, readSet) {
    var nav = document.getElementById('toc-drawer-nav');
    if (!nav) return;

    var html = [];
    html.push('<div class="drawer-section-label">Front Matter</div>');
    html.push('<a class="drawer-link" href="#cover" data-drawer-link="cover"><span>Title Page</span></a>');
    html.push('<a class="drawer-link" href="#dedication" data-drawer-link="dedication"><span>Dedication &amp; In Memoriam</span></a>');
    html.push('<a class="drawer-link" href="#reader-note" data-drawer-link="reader-note"><span>A Note on This Book</span></a>');
    html.push('<a class="drawer-link" href="#toc" data-drawer-link="toc"><span>Table of Contents</span></a>');

    fm.parts.forEach(function (part) {
      html.push('<div class="drawer-section-label">' + escHtml((part.roman || ('Part ' + part.number)) + ' · ' + part.title) + '</div>');
      toArray(part.chapters).forEach(function (num) {
        var ch = DATA.chapters[num];
        var fb = getChapterMetaFallback(num);
        var title = ch ? ch.title : fb.title;
        var st = chapterStats[num];
        var isRead = !!readSet[String(num)];
        html.push(
          '<a class="drawer-link" href="#ch' + num + '" data-drawer-link="ch' + num + '">' +
          '<span><span class="drawer-link-num">' + (ROMAN[num] || num) + '.</span>' + escHtml(title) +
          '<span class="drawer-read-check" data-drawer-read-check="' + num + '"' + (isRead ? '' : ' hidden') + '>&#10003;</span></span>' +
          (st.words > 0 ? '<span class="drawer-link-meta">' + st.minutes + 'm</span>' : '') +
          '</a>'
        );
      });
    });

    html.push('<div class="drawer-section-label">Back Matter</div>');
    html.push('<a class="drawer-link" href="#chronology" data-drawer-link="chronology"><span>Master Chronology (1586–2026)</span></a>');
    html.push('<a class="drawer-link" href="#cast" data-drawer-link="cast"><span>Cast of Characters</span></a>');
    html.push('<a class="drawer-link" href="#keepsake" data-drawer-link="keepsake"><span>Family Keepsake</span></a>');

    nav.innerHTML = html.join('');
  }

  function renderResumeCard() {
    var slot = document.getElementById('resume-slot');
    if (!slot) return;
    var last = storeGet(STORAGE_KEYS.lastSection, '');
    if (!last || last === 'cover' || !SECTION_META[last]) {
      slot.innerHTML = '';
      return;
    }
    slot.innerHTML =
      '<div class="resume-card">' +
      '<div><div class="resume-kicker">Bookmark</div>' +
      '<div class="resume-label">' + escHtml(SECTION_META[last]) + '</div></div>' +
      '<a class="resume-link" href="#' + escHtml(last) + '">Continue Reading</a>' +
      '</div>';
  }

  // =========================================================================
  // Cast of Characters Interactive Filter
  // =========================================================================
  function initCastFilter() {
    var grid = document.getElementById('cast-grid');
    if (!grid || !DATA.backMatter || !DATA.backMatter.cast) return;
    var people = toArray(DATA.backMatter.cast.people);
    var searchInput = document.getElementById('cast-search');
    var chapterSelect = document.getElementById('cast-chapter-filter');
    var pillsWrap = document.getElementById('cast-branch-pills');
    var countLabel = document.getElementById('cast-count-label');
    var resetBtn = document.getElementById('cast-reset-btn');

    var activeBranch = 'all';

    function renderList() {
      var q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      var chFilter = chapterSelect ? chapterSelect.value : 'all';

      var filtered = people.filter(function (p) {
        if (!p) return false;
        if (activeBranch !== 'all' && p.branch !== activeBranch) return false;
        if (chFilter !== 'all' && String(p.chapterNumber) !== chFilter) return false;
        if (q) {
          var hay = [p.name, p.dates, p.branch, p.relationship, p.blurb, p.id].join(' ').toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (countLabel) {
        countLabel.textContent = 'Showing ' + filtered.length + ' of ' + people.length + ' relatives';
      }
      if (resetBtn) {
        resetBtn.hidden = !(q || activeBranch !== 'all' || chFilter !== 'all');
      }

      if (!filtered.length) {
        grid.innerHTML = '<div class="cast-empty">No relatives match that search. Try clearing a filter or searching by surname.</div>';
        return;
      }

      grid.innerHTML = filtered.map(function (p) {
        var chNum = parseInt(p.chapterNumber, 10) || 1;
        var stBadge = (p.status === 'strong-lead' || p.status === 'conflict')
          ? '<span class="status-pill status-pill-' + escHtml(p.status) + '">' +
            (p.status === 'conflict' ? 'Conflict' : 'Lead') + '</span>'
          : '';
        return (
          '<article class="cast-card" data-person-id="' + escHtml(p.id || '') + '">' +
          '<div class="cast-card-head">' +
          '<h3 class="cast-name">' + escHtml(p.name) + '</h3>' +
          stBadge +
          '</div>' +
          (p.dates ? '<div class="cast-dates">' + escHtml(p.dates) + '</div>' : '') +
          (p.relationship ? '<div class="cast-rel">' + escHtml(p.relationship) + '</div>' : '') +
          (p.blurb ? '<p class="cast-blurb">' + formatInline(p.blurb) + '</p>' : '') +
          '<div class="cast-card-foot">' +
          '<span class="cast-branch-tag">' + escHtml(p.branch || '') + '</span>' +
          '<a class="cast-ch-link" href="#ch' + chNum + '">Chapter ' + (ROMAN[chNum] || chNum) + ' &rarr;</a>' +
          '</div>' +
          '</article>'
        );
      }).join('');
    }

    if (searchInput) searchInput.addEventListener('input', renderList);
    if (chapterSelect) chapterSelect.addEventListener('change', renderList);
    if (pillsWrap) {
      pillsWrap.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-cast-branch]');
        if (!btn) return;
        activeBranch = btn.getAttribute('data-cast-branch') || 'all';
        pillsWrap.querySelectorAll('[data-cast-branch]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderList();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        if (chapterSelect) chapterSelect.value = 'all';
        activeBranch = 'all';
        if (pillsWrap) {
          pillsWrap.querySelectorAll('[data-cast-branch]').forEach(function (b) {
            b.classList.toggle('is-active', b.getAttribute('data-cast-branch') === 'all');
          });
        }
        renderList();
      });
    }

    renderList();
  }

  // =========================================================================
  // Lightbox Modal (Zoom, Pan, Typed Transcript, Citation, Keyboard)
  // =========================================================================
  function formatTranscriptHtml(raw) {
    if (!raw || !String(raw).trim()) {
      return '<p class="lb-transcript-line"><em>No verbatim transcript is stored for this visual plate. See the Caption &amp; Citation tab for archival provenance.</em></p>';
    }
    var lines = String(raw).replace(/\r\n/g, '\n').split('\n');
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      if (line.indexOf('### ') === 0) {
        out.push('<h3 class="lb-transcript-heading">' + escHtml(line.slice(4).trim()) + '</h3>');
      } else if (line.indexOf('> ') === 0) {
        out.push('<blockquote class="lb-transcript-quote">' + formatInline(line.slice(2).trim()) + '</blockquote>');
      } else {
        out.push('<p class="lb-transcript-line">' + formatInline(line) + '</p>');
      }
    }
    return out.join('');
  }

  function applyLightboxTransform() {
    var wrap = document.getElementById('lightbox-img-wrap');
    var stage = document.getElementById('lightbox-stage');
    var fitBtn = document.getElementById('lb-zoom-fit');
    if (!wrap || !stage) return;
    if (lightboxState.zoom <= 1.01) {
      lightboxState.zoom = 1;
      lightboxState.panX = 0;
      lightboxState.panY = 0;
    }
    wrap.style.transform = 'translate(' + Math.round(lightboxState.panX) + 'px, ' + Math.round(lightboxState.panY) + 'px) scale(' + lightboxState.zoom.toFixed(2) + ')';
    stage.classList.toggle('is-zoomed', lightboxState.zoom > 1.01);
    if (fitBtn) {
      fitBtn.textContent = lightboxState.zoom > 1.01 ? Math.round(lightboxState.zoom * 100) + '%' : 'Fit';
    }
  }

  function setLightboxTab(tabName) {
    lightboxState.activeTab = tabName;
    var tBtn = document.getElementById('lb-tab-transcript');
    var cBtn = document.getElementById('lb-tab-citation');
    var tPane = document.getElementById('lb-pane-transcript');
    var cPane = document.getElementById('lb-pane-citation');
    var isT = tabName === 'transcript';
    if (tBtn) { tBtn.classList.toggle('is-active', isT); tBtn.setAttribute('aria-selected', isT ? 'true' : 'false'); }
    if (cBtn) { cBtn.classList.toggle('is-active', !isT); cBtn.setAttribute('aria-selected', !isT ? 'true' : 'false'); }
    if (tPane) { tPane.hidden = !isT; tPane.classList.toggle('is-active', isT); }
    if (cPane) { cPane.hidden = isT; cPane.classList.toggle('is-active', !isT); }
  }

  function setLightboxPanelOpen(open) {
    lightboxState.panelOpen = !!open;
    var body = document.getElementById('lightbox-body');
    var btn = document.getElementById('lb-transcript-toggle');
    if (body) body.classList.toggle('has-panel-open', lightboxState.panelOpen);
    if (btn) btn.setAttribute('aria-pressed', lightboxState.panelOpen ? 'true' : 'false');
  }

  function showLightboxPlate(index) {
    if (!ALL_PLATES.length) return;
    var safeIdx = ((index % ALL_PLATES.length) + ALL_PLATES.length) % ALL_PLATES.length;
    lightboxState.index = safeIdx;
    lightboxState.zoom = 1;
    lightboxState.panX = 0;
    lightboxState.panY = 0;

    var rec = PLATE_BY_INDEX[safeIdx];
    var img = document.getElementById('lightbox-img');
    var meta = document.getElementById('lightbox-meta');
    var title = document.getElementById('lightbox-title');
    var counter = document.getElementById('lb-counter');
    var capBar = document.getElementById('lightbox-caption-bar');
    var trContent = document.getElementById('lb-transcript-content');
    var capContent = document.getElementById('lb-caption-content');
    var citContent = document.getElementById('lb-citation-content');
    var trLabel = document.getElementById('lb-transcript-label');
    var prevBtn = document.getElementById('lb-prev-btn');
    var nextBtn = document.getElementById('lb-next-btn');

    if (meta) meta.textContent = rec.contextLabel + (rec.year ? ' · ' + rec.year : '');
    if (title) title.textContent = rec.title;
    if (counter) counter.textContent = (safeIdx + 1) + ' / ' + ALL_PLATES.length;
    if (capBar) capBar.innerHTML = formatInline(rec.caption || rec.citation || rec.title);

    if (img) {
      img.src = scanUrl(rec.filename);
      img.alt = rec.title;
    }

    var hasTranscript = !!(rec.transcript && String(rec.transcript).trim());
    if (trLabel) trLabel.textContent = hasTranscript ? 'Typed Transcript' : 'Citation & Notes';
    if (trContent) trContent.innerHTML = formatTranscriptHtml(rec.transcript);
    if (capContent) {
      capContent.innerHTML = rec.caption
        ? '<p>' + formatInline(rec.caption) + '</p>'
        : '<p><em>' + escHtml(rec.title) + '</em></p>';
    }
    if (citContent) {
      var boxes = [];
      if (rec.citation) {
        boxes.push('<div class="lb-citation-box"><div class="lb-citation-label">Archival Citation</div><div>' + formatInline(rec.citation) + '</div></div>');
      }
      if (rec.credit) {
        boxes.push('<div class="lb-citation-box"><div class="lb-citation-label">Source Credit</div><div>' + escHtml(rec.credit) + '</div></div>');
      }
      citContent.innerHTML = boxes.join('');
    }

    if (prevBtn) prevBtn.disabled = ALL_PLATES.length <= 1;
    if (nextBtn) nextBtn.disabled = ALL_PLATES.length <= 1;

    setLightboxTab(hasTranscript ? 'transcript' : 'citation');
    applyLightboxTransform();
  }

  function openLightbox(plateIndex, openPanel) {
    var modal = document.getElementById('plate-lightbox');
    if (!modal || !ALL_PLATES.length) return;
    lightboxState.lastFocusEl = document.activeElement;
    lightboxState.open = true;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    showLightboxPlate(plateIndex);
    setLightboxPanelOpen(!!openPanel);
    var closeBtn = document.getElementById('lb-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var modal = document.getElementById('plate-lightbox');
    if (!modal || !lightboxState.open) return;
    lightboxState.open = false;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lightboxState.lastFocusEl && typeof lightboxState.lastFocusEl.focus === 'function') {
      lightboxState.lastFocusEl.focus();
    }
  }

  function initLightboxControls() {
    var modal = document.getElementById('plate-lightbox');
    if (!modal) return;

    modal.addEventListener('click', function (ev) {
      if (ev.target.hasAttribute('data-lightbox-close')) closeLightbox();
    });

    var closeBtn = document.getElementById('lb-close-btn');
    var prevBtn = document.getElementById('lb-prev-btn');
    var nextBtn = document.getElementById('lb-next-btn');
    var zoomInBtn = document.getElementById('lb-zoom-in');
    var zoomOutBtn = document.getElementById('lb-zoom-out');
    var zoomFitBtn = document.getElementById('lb-zoom-fit');
    var trToggle = document.getElementById('lb-transcript-toggle');
    var tabTr = document.getElementById('lb-tab-transcript');
    var tabCit = document.getElementById('lb-tab-citation');
    var stage = document.getElementById('lightbox-stage');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { showLightboxPlate(lightboxState.index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showLightboxPlate(lightboxState.index + 1); });
    if (zoomInBtn) zoomInBtn.addEventListener('click', function () {
      lightboxState.zoom = Math.min(3.5, lightboxState.zoom + 0.4);
      applyLightboxTransform();
    });
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', function () {
      lightboxState.zoom = Math.max(1, lightboxState.zoom - 0.4);
      applyLightboxTransform();
    });
    if (zoomFitBtn) zoomFitBtn.addEventListener('click', function () {
      lightboxState.zoom = 1;
      lightboxState.panX = 0;
      lightboxState.panY = 0;
      applyLightboxTransform();
    });
    if (trToggle) trToggle.addEventListener('click', function () {
      setLightboxPanelOpen(!lightboxState.panelOpen);
    });
    if (tabTr) tabTr.addEventListener('click', function () { setLightboxTab('transcript'); });
    if (tabCit) tabCit.addEventListener('click', function () { setLightboxTab('citation'); });

    if (stage) {
      stage.addEventListener('dblclick', function () {
        if (lightboxState.zoom > 1.05) {
          lightboxState.zoom = 1;
          lightboxState.panX = 0;
          lightboxState.panY = 0;
        } else {
          lightboxState.zoom = 2.0;
        }
        applyLightboxTransform();
      });

      stage.addEventListener('wheel', function (ev) {
        if (!lightboxState.open) return;
        ev.preventDefault();
        var delta = ev.deltaY < 0 ? 0.25 : -0.25;
        lightboxState.zoom = Math.max(1, Math.min(3.5, lightboxState.zoom + delta));
        applyLightboxTransform();
      }, { passive: false });

      stage.addEventListener('pointerdown', function (ev) {
        if (lightboxState.zoom <= 1.01) return;
        lightboxState.dragging = true;
        lightboxState.dragStartX = ev.clientX;
        lightboxState.dragStartY = ev.clientY;
        lightboxState.dragOriginX = lightboxState.panX;
        lightboxState.dragOriginY = lightboxState.panY;
        stage.classList.add('is-dragging');
        if (stage.setPointerCapture) stage.setPointerCapture(ev.pointerId);
      });

      stage.addEventListener('pointermove', function (ev) {
        if (!lightboxState.dragging) return;
        lightboxState.panX = lightboxState.dragOriginX + (ev.clientX - lightboxState.dragStartX);
        lightboxState.panY = lightboxState.dragOriginY + (ev.clientY - lightboxState.dragStartY);
        applyLightboxTransform();
      });

      function endDrag() {
        if (!lightboxState.dragging) return;
        lightboxState.dragging = false;
        stage.classList.remove('is-dragging');
      }
      stage.addEventListener('pointerup', endDrag);
      stage.addEventListener('pointercancel', endDrag);
    }

    document.addEventListener('keydown', function (ev) {
      if (!lightboxState.open) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeLightbox();
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        showLightboxPlate(lightboxState.index - 1);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        showLightboxPlate(lightboxState.index + 1);
      } else if (ev.key === '+' || ev.key === '=') {
        ev.preventDefault();
        lightboxState.zoom = Math.min(3.5, lightboxState.zoom + 0.4);
        applyLightboxTransform();
      } else if (ev.key === '-') {
        ev.preventDefault();
        lightboxState.zoom = Math.max(1, lightboxState.zoom - 0.4);
        applyLightboxTransform();
      } else if (ev.key === '0') {
        ev.preventDefault();
        lightboxState.zoom = 1;
        lightboxState.panX = 0;
        lightboxState.panY = 0;
        applyLightboxTransform();
      } else if (ev.key === 't' || ev.key === 'T') {
        ev.preventDefault();
        setLightboxPanelOpen(!lightboxState.panelOpen);
      }
    });
  }

  // =========================================================================
  // Reader Controls (Theme, Font Size, TOC Drawer, Scroll Progress, Keepsake)
  // =========================================================================
  function initReaderControls() {
    // Theme Toggle
    var themeBtn = document.getElementById('theme-cycle-btn');
    var themeLabel = document.getElementById('theme-label');

    function syncThemeUI() {
      var cur = document.documentElement.getAttribute('data-theme') || 'cream';
      if (themeLabel) themeLabel.textContent = THEME_LABELS[cur] || 'Cream';
    }
    syncThemeUI();

    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') || 'cream';
        var next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
        document.documentElement.setAttribute('data-theme', next);
        storeSet(STORAGE_KEYS.theme, next);
        syncThemeUI();
      });
    }

    // Font Size Controls (A- / A+)
    var decBtn = document.getElementById('font-dec-btn');
    var incBtn = document.getElementById('font-inc-btn');

    function getCurrentFontIndex() {
      var raw = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--font-scale')) || 1.0;
      var bestIdx = 2;
      var bestDiff = 99;
      for (var i = 0; i < FONT_STEPS.length; i++) {
        var d = Math.abs(FONT_STEPS[i] - raw);
        if (d < bestDiff) { bestDiff = d; bestIdx = i; }
      }
      return bestIdx;
    }

    function applyFontIndex(idx) {
      var clamped = Math.max(0, Math.min(FONT_STEPS.length - 1, idx));
      var val = FONT_STEPS[clamped];
      document.documentElement.style.setProperty('--font-scale', String(val));
      storeSet(STORAGE_KEYS.fontScale, String(val));
    }

    if (decBtn) decBtn.addEventListener('click', function () { applyFontIndex(getCurrentFontIndex() - 1); });
    if (incBtn) incBtn.addEventListener('click', function () { applyFontIndex(getCurrentFontIndex() + 1); });

    // Print Button
    var printBtn = document.getElementById('print-book-btn');
    if (printBtn) {
      printBtn.addEventListener('click', function () { window.print(); });
    }

    // TOC Drawer
    var drawer = document.getElementById('toc-drawer');
    var backdrop = document.getElementById('toc-backdrop');
    var openBtn = document.getElementById('toc-open-btn');
    var closeBtn = document.getElementById('toc-close-btn');

    function setDrawerOpen(open) {
      if (!drawer || !backdrop) return;
      drawer.hidden = !open;
      backdrop.hidden = !open;
      if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && closeBtn) closeBtn.focus();
    }

    if (openBtn) openBtn.addEventListener('click', function () { setDrawerOpen(drawer.hidden); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawerOpen(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawerOpen(false); });
    if (drawer) {
      drawer.addEventListener('click', function (ev) {
        if (ev.target.closest('a')) setDrawerOpen(false);
      });
    }
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer && !drawer.hidden) {
        setDrawerOpen(false);
        if (openBtn) openBtn.focus();
      }
    });

    // Reading progress bar & running header
    var fill = document.getElementById('reading-progress-fill');
    var runningEl = document.getElementById('running-header');

    function updateScrollProgress() {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.max(0, Math.min(100, (window.scrollY / docH) * 100)) : 0;
      if (fill) fill.style.width = pct.toFixed(1) + '%';
    }
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    if ('IntersectionObserver' in global) {
      var tracked = document.querySelectorAll('[data-track-section]');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var secId = entry.target.getAttribute('data-track-section');
          if (!secId || !SECTION_META[secId]) return;
          if (runningEl) runningEl.textContent = SECTION_META[secId];
          if (secId !== 'cover') {
            storeSet(STORAGE_KEYS.lastSection, secId);
          }
          document.querySelectorAll('[data-drawer-link]').forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('data-drawer-link') === secId);
          });
        });
      }, { rootMargin: '-18% 0px -65% 0px', threshold: 0 });
      tracked.forEach(function (el) { io.observe(el); });
    }

    // Automatically expand all Archivist's Notes for Print / Save as PDF, then restore
    var closedBeforePrint = [];
    window.addEventListener('beforeprint', function () {
      closedBeforePrint = [];
      document.querySelectorAll('details.archivist-note').forEach(function (d) {
        if (!d.open) {
          d.open = true;
          closedBeforePrint.push(d);
        }
      });
    });
    window.addEventListener('afterprint', function () {
      closedBeforePrint.forEach(function (d) { d.open = false; });
      closedBeforePrint = [];
    });
  }

  function bindDynamicEvents() {
    var mainEl = document.getElementById('book-main');
    if (!mainEl) return;

    // Plate clicks -> open Lightbox
    mainEl.addEventListener('click', function (ev) {
      var plateBtn = ev.target.closest('[data-open-plate]');
      if (plateBtn) {
        var idx = parseInt(plateBtn.getAttribute('data-open-plate'), 10);
        var openTr = plateBtn.getAttribute('data-open-transcript') === '1';
        openLightbox(idx, openTr);
        return;
      }

      // Mark chapter read toggle
      var readBtn = ev.target.closest('[data-toggle-read]');
      if (readBtn) {
        var chNum = String(readBtn.getAttribute('data-toggle-read'));
        var list = toArray(storeGetJSON(STORAGE_KEYS.readChapters, [])).map(String);
        var pos = list.indexOf(chNum);
        var nowRead;
        if (pos === -1) {
          list.push(chNum);
          nowRead = true;
        } else {
          list.splice(pos, 1);
          nowRead = false;
        }
        storeSetJSON(STORAGE_KEYS.readChapters, list);
        readBtn.classList.toggle('is-read', nowRead);
        readBtn.setAttribute('aria-pressed', nowRead ? 'true' : 'false');
        readBtn.innerHTML = nowRead ? '&#10003; Marked read' : 'Mark chapter read';
        var tocBadge = document.querySelector('[data-toc-read-badge="' + chNum + '"]');
        if (tocBadge) tocBadge.hidden = !nowRead;
        var drawerCheck = document.querySelector('[data-drawer-read-check="' + chNum + '"]');
        if (drawerCheck) drawerCheck.hidden = !nowRead;
        return;
      }

      // Chronology branch filter
      var chronBtn = ev.target.closest('[data-chron-filter]');
      if (chronBtn) {
        var targetBr = chronBtn.getAttribute('data-chron-filter');
        document.querySelectorAll('[data-chron-filter]').forEach(function (b) {
          b.classList.toggle('is-active', b === chronBtn);
        });
        document.querySelectorAll('#chronology-list .chronology-entry').forEach(function (li) {
          var br = li.getAttribute('data-chron-branch');
          li.hidden = (targetBr !== 'all' && br !== targetBr);
        });
        return;
      }
    });

    // Keepsake auto-save & export
    mainEl.addEventListener('input', function (ev) {
      var ta = ev.target.closest('[data-keepsake-id]');
      if (!ta) return;
      var pid = ta.getAttribute('data-keepsake-id');
      var saved = storeGetJSON(STORAGE_KEYS.keepsake, {});
      saved[pid] = ta.value;
      storeSetJSON(STORAGE_KEYS.keepsake, saved);

      var statusEl = mainEl.querySelector('[data-keepsake-status="' + pid + '"]');
      if (statusEl) {
        statusEl.textContent = ta.value.trim() ? 'Saved privately in this browser' : '';
      }
      var printOut = mainEl.querySelector('[data-keepsake-print="' + pid + '"]');
      if (printOut) {
        printOut.innerHTML = renderKeepsakePrintMarkup(ta.value);
      }
    });

    var ksPrintBtn = document.getElementById('keepsake-print-btn');
    if (ksPrintBtn) {
      ksPrintBtn.addEventListener('click', function () { window.print(); });
    }

    var ksExportBtn = document.getElementById('keepsake-export-btn');
    if (ksExportBtn) {
      ksExportBtn.addEventListener('click', function () {
        var saved = storeGetJSON(STORAGE_KEYS.keepsake, {});
        var ks = (DATA.backMatter && DATA.backMatter.keepsake) || {};
        var lines = [
          'FROM HARTFORD TO WHITE HALL — FAMILY KEEPSAKE NOTES',
          '==================================================',
          ''
        ];
        toArray(ks.categories).forEach(function (cat) {
          lines.push(String(cat.title || '').toUpperCase() + (cat.eraSpan ? ' (' + cat.eraSpan + ')' : ''));
          lines.push('--------------------------------------------------');
          toArray(cat.prompts).forEach(function (pr) {
            var val = (saved[pr.id] || '').trim();
            lines.push('');
            lines.push(pr.title + ':');
            lines.push(pr.prompt);
            lines.push(val ? ('> ' + val.replace(/\n/g, '\n> ')) : '[Not yet filled in]');
          });
          lines.push('');
        });
        var blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'hartford-to-white-hall-keepsake-notes.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    }

    initCastFilter();
  }

  function bindImageFallbacks() {
    document.querySelectorAll('img.plate-img[data-fallback-src]').forEach(function (img) {
      img.addEventListener('error', function () {
        var fb = img.getAttribute('data-fallback-src');
        if (fb && img.getAttribute('src') !== fb) {
          img.setAttribute('src', fb);
        }
      }, { once: true });
    });
  }

  // =========================================================================
  // Bootstrap
  // =========================================================================
  function boot() {
    renderBook();
    initLightboxControls();
    initReaderControls();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(typeof window !== 'undefined' ? window : globalThis);
