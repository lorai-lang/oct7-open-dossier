/* ==========================================================================
   evidence-graph.js — Interactive SVG Evidence Connection Graph & Detail Panel
   5-Lane Architecture + Curved Bezier Edges + POV Lens + Epistemic Limits.
   Exposes window.EvidenceGraph
   ========================================================================== */

(function (global) {
  'use strict';

  var STYLE_ID = 'evidence-graph-editorial-css';

  var FALLBACK_I18N = {
    ar: {
      graph_title: 'شبكة الأدلة والعلاقات السببية',
      graph_filter_all: 'الكل',
      graph_search_placeholder: 'تصفية العقد والمصادر...',
      graph_select_prompt: 'انقر على أي عقدة في الشبكة لإبراز روابطها الصاعدة والهابطة وعرض ملخصها الموثق ومصادرها.',
      graph_connected_nodes: 'الروابط المتصلة',
      graph_upstream: 'عوامل وسوابق متصلة',
      graph_downstream: 'نتائج وقطاعات متأثرة',
      graph_open_dossier: 'فتح في أرشيف الباحث',
      graph_open_cable: 'فتح البرقية',
      graph_pin_node: 'تثبيت في لوحة الأدلة',
      graph_pinned_node: 'مثبت في اللوحة',
      graph_clear_selection: 'إلغاء التحديد',
      graph_col_warnings: 'التحذيرات والمذكرات',
      graph_col_anomalies: 'الشواذات والقرارات',
      graph_col_tech: 'التقنية والمقاولون وSite 512',
      graph_col_sectors: 'القطاعات والمواقع',
      graph_col_sources: 'وجهات النظر والمصادر',
      graph_type_warning: 'تحذير',
      graph_type_anomaly: 'شذوذ',
      graph_type_tech: 'منظومة تقنية',
      graph_type_contractor: 'مقاول / تمويل',
      graph_type_sector: 'قطاع',
      graph_type_source: 'مصدر أولي',
      graph_type_pov: 'عدسة تفسيرية',
      graph_no_data: 'بيانات شبكة الأدلة غير متوفرة حالياً.',
      graph_no_links: 'لا توجد روابط مسجلة لهذه العقدة.',
      graph_sources_label: 'المصادر الموثقة',
      graph_epistemic_limits: 'التوتر الداخلي والحد المعرفي',
      graph_neutral_limit: 'العرض المحايد يساوي في الوزن بين كل العقد ويصنّفها حصراً وفق درجة توثيقها (رسمي، استقصائي، متباين، غير مفصح عنه) دون تبني فرضية مسبقة.',
      graph_nodes_count: 'عقدة',
      graph_links_count: 'رابط',
      graph_links_unit: 'روابط',
      pov_neutral: 'العرض المحايد',
      pov_conceptzia: 'الكونسيبتسيا',
      pov_tech_neglect: 'الإهمال التكنولوجي',
      pov_anomalies: 'الشواذ والمساءلة',
      badge_official: 'موثق رسمياً',
      badge_investigative: 'استقصائي',
      badge_disputed: 'متباين',
      badge_undisclosed: 'غير مفصح عنه',
      badge_counterfactual: 'تحليل مقارن'
    },
    he: {
      graph_title: 'רשת הראיות והקשרים הסיבתיים',
      graph_filter_all: 'הכול',
      graph_search_placeholder: 'סינון צמתים ומקורות...',
      graph_select_prompt: 'לחצו על כל צומת ברשת להדגשת קשריו הנכנסים והיוצאים ולהצגת התקציר המתועד והמקורות.',
      graph_connected_nodes: 'צמתים מקושרים',
      graph_upstream: 'גורמים והתרעות קודמות',
      graph_downstream: 'השלכות וגזרות מושפעות',
      graph_open_dossier: 'פתיחה בתיק המחקר',
      graph_open_cable: 'פתיחת מברק',
      graph_pin_node: 'נעיצה בלוח הראיות',
      graph_pinned_node: 'נעוץ בלוח',
      graph_clear_selection: 'ניקוי בחירה',
      graph_col_warnings: 'התרעות ומסמכים',
      graph_col_anomalies: 'אנומליות והחלטות',
      graph_col_tech: 'טכנולוגיה, קבלנים ו-Site 512',
      graph_col_sectors: 'גזרות ואתרים',
      graph_col_sources: 'אסכולות ומקורות ראשוניים',
      graph_type_warning: 'התרעה',
      graph_type_anomaly: 'אנומליה',
      graph_type_tech: 'מערכת טכנולוגית',
      graph_type_contractor: 'קבלן / מימון',
      graph_type_sector: 'גזרה',
      graph_type_source: 'מקור ראשוני',
      graph_type_pov: 'עדשת פרשנות',
      graph_no_data: 'נתוני רשת הראיות טרם נטענו.',
      graph_no_links: 'אין קשרים רשומים לצומת זה.',
      graph_sources_label: 'מקורות מתועדים',
      graph_epistemic_limits: 'מתח פנימי וגבול אפיסטמי',
      graph_neutral_limit: 'התצוגה הניטרלית מציגה את כלל הצמתים במשקל שווה ומסווגת אותם אך ורק לפי רמת התיעוד (רשמי, תחקירי, שנוי במחלוקת, לא נחשף).',
      graph_nodes_count: 'צמתים',
      graph_links_count: 'קשרים',
      graph_links_unit: 'קישורים',
      pov_neutral: 'תצוגה ניטרלית',
      pov_conceptzia: 'הקונספציה',
      pov_tech_neglect: 'הזנחה טכנולוגית',
      pov_anomalies: 'אנומליות ואחריותיות',
      badge_official: 'מתועד רשמית',
      badge_investigative: 'תחקירי',
      badge_disputed: 'שנוי במחלוקת',
      badge_undisclosed: 'לא נחשף',
      badge_counterfactual: 'ניתוח השוואתי'
    },
    en: {
      graph_title: 'Evidence Connection Graph',
      graph_filter_all: 'All',
      graph_search_placeholder: 'Filter nodes, contractors, or sources...',
      graph_select_prompt: 'Select any node in the graph to highlight all upstream and downstream links and inspect full provenance.',
      graph_connected_nodes: 'Connected Nodes',
      graph_upstream: 'Upstream Inputs & Precursors',
      graph_downstream: 'Downstream Impacts & Sectors',
      graph_open_dossier: 'Open in Research Dossier',
      graph_open_cable: 'Open Cable',
      graph_pin_node: 'Pin to Dossier',
      graph_pinned_node: 'Pinned',
      graph_clear_selection: 'Clear Selection',
      graph_col_warnings: 'Warnings & Memos',
      graph_col_anomalies: 'Anomalies & Decisions',
      graph_col_tech: 'Tech, Contractors & Site 512',
      graph_col_sectors: 'Sectors & Locations',
      graph_col_sources: 'POVs & Primary Sources',
      graph_type_warning: 'Warning',
      graph_type_anomaly: 'Anomaly',
      graph_type_tech: 'Tech System',
      graph_type_contractor: 'Contractor / Funding',
      graph_type_sector: 'Sector',
      graph_type_source: 'Primary Source',
      graph_type_pov: 'POV Lens',
      graph_no_data: 'Evidence graph dataset is not loaded.',
      graph_no_links: 'No recorded links for this node.',
      graph_sources_label: 'Documented Sources',
      graph_epistemic_limits: 'Counter-Tensions & Epistemic Limits',
      graph_neutral_limit: 'Neutral view weights all evidence nodes equally and separates records strictly by provenance (official, investigative, disputed, undisclosed) without endorsing one thesis.',
      graph_nodes_count: 'nodes',
      graph_links_count: 'links',
      graph_links_unit: 'links',
      pov_neutral: 'Neutral Record',
      pov_conceptzia: 'Conceptzia',
      pov_tech_neglect: 'Tech Neglect',
      pov_anomalies: 'Anomalies & Accountability',
      badge_official: 'Officially Documented',
      badge_investigative: 'Investigative / OSINT',
      badge_disputed: 'Disputed / Contested',
      badge_undisclosed: 'Undisclosed / Unconfirmed',
      badge_counterfactual: 'Structural Counterfactual'
    }
  };

  var LANE_CONFIG = [
    { index: 0, filterId: 'lane-0', uiKeys: ['graph_col_warnings', 'graph_col_warning'], fbKey: 'graph_col_warnings' },
    { index: 1, filterId: 'lane-1', uiKeys: ['graph_col_anomalies', 'graph_col_anomaly'], fbKey: 'graph_col_anomalies' },
    { index: 2, filterId: 'lane-2', uiKeys: ['graph_col_systems', 'graph_col_tech', 'graph_col_contractors', 'graph_col_infra'], fbKey: 'graph_col_tech' },
    { index: 3, filterId: 'lane-3', uiKeys: ['graph_col_sectors', 'graph_col_sector'], fbKey: 'graph_col_sectors' },
    { index: 4, filterId: 'lane-4', uiKeys: ['graph_col_povs', 'graph_col_sources'], fbKey: 'graph_col_sources' }
  ];

  var _containerEl = null;
  var _detailEl = null;
  var _opts = {};
  var _selectedNodeId = null;
  var _searchQuery = '';
  var _laneFilter = 'all';
  var _provenanceFilter = null;
  var _lastStateProvSig = '';
  var _pov = 'neutral';
  var _lastStatePov = null;
  var _localPins = {};

  function resolveEl(ref) {
    if (!ref) return null;
    if (typeof ref === 'string') return document.getElementById(ref);
    return ref;
  }

  function esc(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escBidi(val) {
    var s = esc(val);
    if (!s) return '';
    return s.replace(
      /(?:CABLE-\d+|TASE:\s*[A-Z]{2,6}|\b(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9]{2,}(?:-[A-Z0-9]+)+\b|\b(?=[A-Z0-9]*\d)(?=[A-Z0-9]*[A-Z])[A-Z0-9]{8,}\b|[~≈]?\$[0-9]+(?:,[0-9]{3})*(?:\.[0-9]+)?(?:\s*[BMK]\b)?(?:[–-]\$[0-9]+(?:,[0-9]{3})*(?:\.[0-9]+)?(?:\s*[BMK]\b)?)?|[~≈]?NIS\s*[0-9]+(?:,[0-9]{3})*(?:\.[0-9]+)?(?:\s*[BMK]\b)?|\b\d{4}-\d{2}(?:-\d{2})?\b|\b\d{1,2}:\d{2}(?:[–-]\d{1,2}:\d{2})?\b)/g,
      '<bdi dir="ltr">$&</bdi>'
    );
  }

  function normalizeProvenanceList(tagsArray) {
    if (!Array.isArray(tagsArray) || !tagsArray.length) return null;
    var valid = [];
    for (var i = 0; i < tagsArray.length; i++) {
      var tag = String(tagsArray[i] || '').toLowerCase().trim();
      if (tag === 'all') return null;
      if ((tag === 'official' || tag === 'investigative' || tag === 'disputed' || tag === 'undisclosed' || tag === 'counterfactual') && valid.indexOf(tag) === -1) {
        valid.push(tag);
      }
    }
    return valid.length ? valid : null;
  }

  function getStateSafe() {
    if (typeof _opts.getState === 'function') {
      return _opts.getState() || {};
    }
    return {};
  }

  function getLang() {
    var st = getStateSafe();
    var l = st.lang || document.documentElement.lang || 'ar';
    return (l === 'ar' || l === 'he' || l === 'en') ? l : 'ar';
  }

  function getDataSafe() {
    if (typeof _opts.getData === 'function') {
      return _opts.getData() || null;
    }
    return null;
  }

  function getUISafe() {
    if (typeof _opts.getUI === 'function') {
      var ui = _opts.getUI();
      if (ui && typeof ui === 'object') return ui;
    }
    var bundle = global.UI_STRINGS || {};
    return bundle[getLang()] || {};
  }

  function t(key) {
    var ui = getUISafe();
    if (ui && typeof ui[key] === 'string' && ui[key]) return ui[key];
    var lang = getLang();
    var fb = FALLBACK_I18N[lang] || FALLBACK_I18N.en;
    if (typeof fb[key] === 'string') return fb[key];
    if (typeof FALLBACK_I18N.en[key] === 'string') return FALLBACK_I18N.en[key];
    return key;
  }

  function tAny(keys, fbKey) {
    var ui = getUISafe();
    for (var i = 0; i < keys.length; i++) {
      if (ui && typeof ui[keys[i]] === 'string' && ui[keys[i]]) {
        return ui[keys[i]];
      }
    }
    return t(fbKey);
  }

  function normalizePov(pov) {
    if (!pov || pov === 'all' || pov === 'neutral') return 'neutral';
    if (pov === 'conceptzia' || pov === 'tech_neglect' || pov === 'anomalies_accountability') {
      return pov;
    }
    return 'neutral';
  }

  function normalizeEpistemic(ep) {
    if (ep === 'official' || ep === 'investigative' || ep === 'disputed' || ep === 'undisclosed' || ep === 'counterfactual') {
      return ep;
    }
    return 'official';
  }

  function epistemicColor(ep) {
    var map = {
      official: '#10b981',
      investigative: '#38bdf8',
      disputed: '#f59e0b',
      undisclosed: '#94a3b8',
      counterfactual: '#a78bfa'
    };
    return map[normalizeEpistemic(ep)];
  }

  function epistemicLabel(ep) {
    var map = {
      official: 'badge_official',
      investigative: 'badge_investigative',
      disputed: 'badge_disputed',
      undisclosed: 'badge_undisclosed',
      counterfactual: 'badge_counterfactual'
    };
    return t(map[normalizeEpistemic(ep)]);
  }

  function typeLabel(type) {
    var map = {
      warning: 'graph_type_warning',
      anomaly: 'graph_type_anomaly',
      decision: 'graph_type_anomaly',
      tech: 'graph_type_tech',
      contractor: 'graph_type_contractor',
      ndaa: 'graph_type_contractor',
      facility: 'graph_type_contractor',
      sector: 'graph_type_sector',
      source: 'graph_type_source',
      pov: 'graph_type_pov'
    };
    return t(map[type] || 'graph_type_contractor');
  }

  function laneIndexForType(type) {
    if (type === 'warning') return 0;
    if (type === 'anomaly' || type === 'decision') return 1;
    if (type === 'sector') return 3;
    if (type === 'pov' || type === 'source') return 4;
    return 2; // tech, contractor, ndaa, facility, etc.
  }

  function povColor(pov) {
    if (pov === 'conceptzia') return '#10b981';
    if (pov === 'tech_neglect') return '#38bdf8';
    if (pov === 'anomalies_accountability') return '#f59e0b';
    return '#a39e96';
  }

  function povTitle(pov) {
    if (pov === 'conceptzia') return t('pov_conceptzia');
    if (pov === 'tech_neglect') return t('pov_tech_neglect');
    if (pov === 'anomalies_accountability') return t('pov_anomalies');
    return t('pov_neutral');
  }

  function nodeMatchesPov(node, pov) {
    if (pov === 'neutral') return true;
    if (Array.isArray(node.povs) && node.povs.indexOf(pov) !== -1) return true;
    if (node.type === 'pov') {
      var idLow = String(node.id || '').toLowerCase();
      if (pov === 'conceptzia' && /conceptzia/.test(idLow)) return true;
      if (pov === 'tech_neglect' && /vacuum|neglect|tech/.test(idLow)) return true;
      if (pov === 'anomalies_accountability' && /skeptic|anomal|account|commission/.test(idLow)) return true;
    }
    return false;
  }

  function linkMatchesPov(link, sourceNode, targetNode, pov) {
    if (pov === 'neutral') return true;
    if (Array.isArray(link.povs) && link.povs.length) {
      return link.povs.indexOf(pov) !== -1;
    }
    return !!(sourceNode && targetNode && nodeMatchesPov(sourceNode, pov) && nodeMatchesPov(targetNode, pov));
  }

  function getSchoolForPov(data, pov) {
    var schools = Array.isArray(data && data.interpretive_schools) ? data.interpretive_schools : [];
    if (!schools.length || pov === 'neutral') return null;
    for (var i = 0; i < schools.length; i++) {
      var sid = String(schools[i].id || '').toLowerCase();
      if (pov === 'conceptzia' && /conceptzia/.test(sid)) return schools[i];
      if (pov === 'tech_neglect' && /vacuum|neglect|tech/.test(sid)) return schools[i];
      if (pov === 'anomalies_accountability' && /skeptic|anomal|commission/.test(sid)) return schools[i];
    }
    if (pov === 'conceptzia') return schools[0] || null;
    if (pov === 'tech_neglect') return schools[1] || null;
    if (pov === 'anomalies_accountability') return schools[2] || null;
    return null;
  }

  function nodeMatchesSearch(node, query, laneFilter) {
    if (_provenanceFilter && _provenanceFilter.length) {
      if (_provenanceFilter.indexOf(normalizeEpistemic(node.epistemic)) === -1) return false;
    }
    if (laneFilter !== 'all') {
      var laneIdx = laneIndexForType(node.type);
      if (laneFilter !== 'lane-' + laneIdx) return false;
    }
    if (!query) return true;
    var q = query.toLowerCase();
    var hay = [
      node.id,
      node.type,
      typeLabel(node.type),
      node.label,
      node.short_label,
      node.summary,
      Array.isArray(node.sources) ? node.sources.join(' ') : (node.sources || '')
    ].join(' ').toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function wrapSvgLabel(text, maxLineLen) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [''];
    if (clean.length <= maxLineLen) return [clean];

    var words = clean.split(' ');
    var lines = [];
    var current = '';
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var candidate = current ? (current + ' ' + w) : w;
      if (candidate.length <= maxLineLen) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current.length > maxLineLen ? current.slice(0, maxLineLen - 1).trim() + '\u2026' : current);
          current = w;
        } else {
          lines.push(w.slice(0, maxLineLen - 1).trim() + '\u2026');
          current = '';
        }
        if (lines.length >= 1 && current) {
          // Join remaining words into line 2 and truncate cleanly
          var rest = words.slice(i).join(' ');
          if (rest.length > maxLineLen) {
            rest = rest.slice(0, maxLineLen - 1).trim() + '\u2026';
          }
          lines.push(rest);
          current = '';
          break;
        } else if (lines.length >= 2) {
          current = '';
          break;
        }
      }
    }
    if (current) {
      if (current.length > maxLineLen) {
        current = current.slice(0, maxLineLen - 1).trim() + '\u2026';
      }
      lines.push(current);
    }
    return lines.slice(0, 2);
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      ':root, html[data-theme="ink"] { --eg-svg-bg: #171512; --eg-node-fill: #23211d; --eg-node-fill-hover: #2e2b25; --eg-node-fill-selected: #38332a; --eg-node-stroke: #524c42; --eg-node-stroke-connected: #38bdf8; --eg-node-stroke-selected: #c9884a; --eg-node-text: #EDE9E1; --eg-lane-title: #D6D1C7; --eg-lane-sep: rgba(214,209,199,0.16); --eg-edge-stroke: #8c8478; --eg-edge-opacity: 0.34; }',
      'html[data-theme="paper"] { --eg-svg-bg: #FBFAF7; --eg-node-fill: #FFFFFF; --eg-node-fill-hover: #F4F0E8; --eg-node-fill-selected: #ECE6DA; --eg-node-stroke: #C7C0B4; --eg-node-stroke-connected: #0284c7; --eg-node-stroke-selected: #1C1B19; --eg-node-text: #1C1B19; --eg-lane-title: #2E2B26; --eg-lane-sep: rgba(46,43,38,0.14); --eg-edge-stroke: #827b70; --eg-edge-opacity: 0.42; }',
      '.eg-shell { display: flex; flex-direction: column; gap: 6px; color: var(--text-primary, #E8E4DD); min-width: 0; max-width: 100%; }',
      '.eg-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 8px; padding-bottom: 6px; border-bottom: 1px solid var(--hairline, rgba(232,228,221,0.14)); }',
      '.eg-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; flex: 1 1 auto; min-width: 0; }',
      '.eg-controls { display: flex; align-items: center; gap: 8px; flex: 0 1 auto; min-width: 0; }',
      '.eg-counts { font-family: var(--font-mono, monospace); font-size: 0.74rem; color: var(--text-secondary, #A39E96); font-variant-numeric: tabular-nums; white-space: nowrap; }',
      '.eg-search { min-width: 145px; max-width: 220px; width: 170px; padding: 3px 8px; height: 28px; border: 1px solid var(--hairline-strong, rgba(232,228,221,0.24)); border-radius: 2px; background: var(--bg-base, #151412); color: var(--text-primary, #E8E4DD); font-family: inherit; font-size: 0.78rem; }',
      '.eg-search::placeholder { color: var(--text-secondary, #A39E96); }',
      '.eg-filter-btn { appearance: none; padding: 3px 8px; height: 26px; border: 1px solid var(--hairline, rgba(232,228,221,0.18)); border-radius: 2px; background: transparent; color: var(--text-secondary, #A39E96); font-family: inherit; font-size: 0.74rem; font-weight: 600; cursor: pointer; white-space: nowrap; transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease; }',
      '.eg-filter-btn.is-active { background: var(--text-primary, #E8E4DD); color: var(--bg-base, #151412); border-color: var(--text-primary, #E8E4DD); }',
      '.eg-tension-strip { padding: 4px 0 5px; padding-inline-start: 10px; border-inline-start: 2px solid var(--hairline-strong, rgba(232,228,221,0.3)); display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; }',
      '.eg-tension-strip[data-pov="conceptzia"] { border-inline-start-color: var(--c-official, #10b981); }',
      '.eg-tension-strip[data-pov="tech_neglect"] { border-inline-start-color: var(--c-investigative, #38bdf8); }',
      '.eg-tension-strip[data-pov="anomalies_accountability"] { border-inline-start-color: var(--c-disputed, #f59e0b); }',
      '.eg-tension-head { font-size: 0.76rem; font-weight: 700; color: var(--text-primary, #E8E4DD); }',
      '.eg-tension-body { margin: 0; font-size: 0.76rem; line-height: 1.42; color: var(--text-secondary, #A39E96); }',
      '.eg-svg-viewport { width: 100%; max-width: 100%; overflow-x: auto; overflow-y: hidden; border: 1px solid var(--hairline, rgba(232,228,221,0.16)); border-radius: 2px; background: var(--eg-svg-bg); }',
      '.eg-svg { display: block; width: 100%; height: auto; user-select: none; }',
      '@media (max-width: 580px) { .eg-svg { min-width: 620px; } }',
      '.eg-legend-footer { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; padding-top: 2px; }',
      '.eg-lane-sep { stroke: var(--eg-lane-sep); stroke-width: 1; stroke-dasharray: 4 4; }',
      '.eg-lane-title { fill: var(--eg-lane-title); font-size: 12px; font-weight: 700; font-family: var(--font-sans, sans-serif); }',
      '.eg-edge { fill: none; stroke: var(--eg-edge-stroke); stroke-width: 1.15; opacity: var(--eg-edge-opacity); transition: opacity 140ms ease, stroke 140ms ease, stroke-width 140ms ease; }',
      '.eg-edge.is-pov-match { opacity: 0.78; stroke-width: 1.5; }',
      '.eg-edge.is-dimmed { opacity: 0.08; }',
      '.eg-edge.is-connected { opacity: 0.95; stroke-width: 1.8; }',
      '.eg-node { cursor: pointer; transition: opacity 140ms ease; }',
      '.eg-node.is-dimmed { opacity: 0.24; }',
      '.eg-node-box { fill: var(--eg-node-fill); stroke: var(--eg-node-stroke); stroke-width: 1.15; transition: stroke 140ms ease, stroke-width 140ms ease, fill 140ms ease; }',
      '.eg-node:focus-visible .eg-node-box { fill: var(--eg-node-fill-hover); stroke: var(--eg-node-stroke-connected); stroke-width: 1.6; }',
      '.eg-node.is-selected .eg-node-box { fill: var(--eg-node-fill-selected); stroke: var(--eg-node-stroke-selected); stroke-width: 2.2; }',
      '.eg-node.is-neighbor .eg-node-box { fill: var(--eg-node-fill-hover); stroke: var(--eg-node-stroke-connected); stroke-width: 1.7; }',
      '.eg-node-label { fill: var(--eg-node-text); opacity: 0.96; font-size: 11.8px; font-weight: 500; font-family: var(--font-sans, sans-serif); pointer-events: none; }',
      '.eg-node-id { fill: var(--text-secondary, #A39E96); font-size: 9px; font-family: var(--font-mono, monospace); pointer-events: none; }',
      '.eg-detail { display: flex; flex-direction: column; gap: 14px; color: var(--text-primary, #E8E4DD); min-width: 0; }',
      '.eg-detail-empty { margin: 0; max-width: 65ch; font-size: 0.94rem; line-height: 1.65; color: var(--text-secondary, #A39E96); }',
      '.eg-detail-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 10px; border-bottom: 1px solid var(--hairline, rgba(232,228,221,0.14)); }',
      '.eg-detail-meta { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 0.8rem; color: var(--text-secondary, #A39E96); }',
      '.eg-ep-pill { display: inline-flex; align-items: center; gap: 5px; padding: 2px 7px; border: 1px solid var(--hairline, rgba(232,228,221,0.18)); border-radius: 2px; font-size: 0.72rem; font-weight: 600; color: var(--text-secondary, #A39E96); }',
      '.eg-ep-dot { width: 8px; height: 8px; border-radius: 1px; display: inline-block; }',
      '.eg-detail-title { margin: 0; font-size: clamp(1.06rem, 1.3vw, 1.25rem); line-height: 1.35; font-weight: 700; color: var(--text-primary, #E8E4DD); text-wrap: balance; }',
      '.eg-detail-summary { margin: 0; max-width: 65ch; font-size: 0.94rem; line-height: 1.66; color: var(--text-primary, #E8E4DD); }',
      '.eg-detail-actions { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.eg-btn { appearance: none; display: inline-flex; align-items: center; gap: 6px; padding: 6px 11px; border: 1px solid var(--hairline-strong, rgba(232,228,221,0.26)); border-radius: 2px; background: transparent; color: var(--text-primary, #E8E4DD); font-family: inherit; font-size: 0.82rem; font-weight: 600; cursor: pointer; transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease; }',
      '.eg-btn.is-pinned { border-color: var(--c-official, #10b981); color: var(--c-official, #10b981); }',
      '.eg-btn-primary { background: var(--text-primary, #E8E4DD); color: var(--bg-base, #151412); border-color: var(--text-primary, #E8E4DD); }',
      '.eg-btn-cable { border-color: var(--c-investigative, #38bdf8); color: var(--c-investigative-text, #7dd3fc); }',
      '.eg-btn-cable .mono { font-family: var(--font-mono, monospace); }',
      '.eg-detail-section { padding-top: 12px; border-top: 1px solid var(--hairline, rgba(232,228,221,0.14)); display: flex; flex-direction: column; gap: 7px; }',
      '.eg-section-label { font-size: 0.82rem; font-weight: 700; color: var(--text-secondary, #A39E96); }',
      '.eg-conn-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; }',
      '.eg-conn-btn { appearance: none; width: 100%; text-align: start; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 12px; padding: 5px 8px; border: 1px solid var(--hairline, rgba(232,228,221,0.12)); border-radius: 2px; background: transparent; color: var(--text-primary, #E8E4DD); font-family: inherit; font-size: 0.82rem; cursor: pointer; transition: border-color 140ms ease, background-color 140ms ease; }',
      '@media (hover: hover) {',
      '  .eg-filter-btn:hover { border-color: var(--text-secondary, #A39E96); color: var(--text-primary, #E8E4DD); }',
      '  .eg-node:hover .eg-node-box { fill: var(--eg-node-fill-hover); stroke: var(--eg-node-stroke-connected); stroke-width: 1.6; }',
      '  .eg-btn:hover { background: var(--bg-elevated, rgba(232,228,221,0.08)); border-color: var(--text-primary, #E8E4DD); }',
      '  .eg-btn-cable:hover { background: var(--bg-elevated, rgba(232,228,221,0.1)); border-color: var(--c-investigative, #38bdf8); }',
      '  .eg-btn-primary:hover { opacity: 0.9; background: var(--text-primary, #E8E4DD); color: var(--bg-base, #151412); }',
      '  .eg-conn-btn:hover { border-color: var(--c-investigative, #38bdf8); background: var(--bg-elevated, rgba(232,228,221,0.06)); }',
      '}',
      '.eg-conn-rel { font-size: 0.76rem; color: var(--text-secondary, #A39E96); }',
      '.eg-sources-items { margin: 0; padding-inline-start: 18px; font-size: 0.83rem; line-height: 1.55; color: var(--text-secondary, #A39E96); }',
      '.eg-shell button:focus-visible, .eg-shell input:focus-visible, .eg-detail button:focus-visible, .eg-node:focus-visible { outline: 2px solid var(--c-investigative, #38bdf8); outline-offset: 2px; }',
      '@media (prefers-reduced-motion: reduce) { .eg-shell *, .eg-detail * { transition: none !important; animation: none !important; } }'
    ].join('\n');

    var styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  function buildGraphModel(data) {
    var raw = (data && data.evidence_graph) || {};
    var nodes = Array.isArray(raw.nodes) ? raw.nodes : [];
    var links = Array.isArray(raw.links) ? raw.links : [];

    var nodeMap = {};
    var lanes = [[], [], [], [], []];

    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (!n || !n.id) continue;
      nodeMap[n.id] = n;
      lanes[laneIndexForType(n.type)].push(n);
    }

    // Sort Lane 4 so POV schools sit neatly above primary sources
    lanes[4].sort(function (a, b) {
      var ap = a.type === 'pov' ? 0 : 1;
      var bp = b.type === 'pov' ? 0 : 1;
      return ap - bp;
    });

    var W = 940;
    var nodeW = 160;
    var nodeH = 44;
    var colCenters = [88, 279, 470, 661, 852];
    var topPad = 62;
    var baseStep = 56;

    var maxCount = 1;
    for (var l = 0; l < lanes.length; l++) {
      if (lanes[l].length > maxCount) maxCount = lanes[l].length;
    }

    var contentH = maxCount * baseStep;
    var svgH = Math.max(520, topPad + contentH + 28);
    var posMap = {};

    for (var col = 0; col < lanes.length; col++) {
      var list = lanes[col];
      var count = list.length;
      if (!count) continue;
      var step = count <= 1 ? 0 : Math.min(84, (contentH - nodeH) / Math.max(1, count - 1));
      if (count === maxCount) step = baseStep;
      var laneSpan = (count - 1) * step + nodeH;
      var startY = topPad + Math.max(0, (contentH - laneSpan) * 0.35);

      for (var r = 0; r < count; r++) {
        var nd = list[r];
        var cy = startY + r * step + nodeH / 2;
        posMap[nd.id] = {
          node: nd,
          col: col,
          cx: colCenters[col],
          cy: cy,
          x: colCenters[col] - nodeW / 2,
          y: cy - nodeH / 2,
          w: nodeW,
          h: nodeH
        };
      }
    }

    return {
      nodes: nodes,
      links: links,
      nodeMap: nodeMap,
      lanes: lanes,
      posMap: posMap,
      colCenters: colCenters,
      width: W,
      height: svgH,
      nodeW: nodeW,
      nodeH: nodeH
    };
  }

  function computeEdgePath(srcPos, dstPos) {
    var x1, x2, cx1, cx2;
    var y1 = srcPos.cy;
    var y2 = dstPos.cy;

    if (srcPos.col === dstPos.col) {
      var side = srcPos.col === 4 ? -1 : 1;
      x1 = srcPos.cx + (srcPos.w / 2) * side;
      x2 = dstPos.cx + (dstPos.w / 2) * side;
      var arc = 42 * side;
      return 'M ' + x1 + ' ' + y1 + ' C ' + (x1 + arc) + ' ' + y1 + ', ' + (x2 + arc) + ' ' + y2 + ', ' + x2 + ' ' + y2;
    }

    if (srcPos.col < dstPos.col) {
      x1 = srcPos.cx + srcPos.w / 2;
      x2 = dstPos.cx - dstPos.w / 2;
    } else {
      x1 = srcPos.cx - srcPos.w / 2;
      x2 = dstPos.cx + dstPos.w / 2;
    }

    var dx = Math.abs(x2 - x1) * 0.48;
    cx1 = srcPos.col < dstPos.col ? x1 + dx : x1 - dx;
    cx2 = srcPos.col < dstPos.col ? x2 - dx : x2 + dx;
    return 'M ' + x1 + ' ' + y1 + ' C ' + cx1 + ' ' + y1 + ', ' + cx2 + ' ' + y2 + ', ' + x2 + ' ' + y2;
  }

  function getConnectedSets(links, selectedId) {
    var upstream = [];
    var downstream = [];
    var neighborIds = {};
    if (!selectedId) {
      return { upstream: upstream, downstream: downstream, neighborIds: neighborIds };
    }
    neighborIds[selectedId] = true;
    for (var i = 0; i < links.length; i++) {
      var ln = links[i];
      if (!ln) continue;
      if (ln.target === selectedId) {
        upstream.push(ln);
        neighborIds[ln.source] = true;
      }
      if (ln.source === selectedId) {
        downstream.push(ln);
        neighborIds[ln.target] = true;
      }
    }
    return { upstream: upstream, downstream: downstream, neighborIds: neighborIds };
  }

  function renderTensionBanner(data, activePov) {
    if (activePov === 'neutral') {
      return (
        '<div class="eg-tension-strip" data-pov="neutral">' +
          '<div class="eg-tension-head">' + esc(povTitle('neutral')) + ' — ' + esc(t('graph_epistemic_limits')) + '</div>' +
          '<p class="eg-tension-body">' + esc(t('graph_neutral_limit')) + '</p>' +
        '</div>'
      );
    }

    var school = getSchoolForPov(data, activePov);
    if (!school) {
      return (
        '<div class="eg-tension-strip" data-pov="' + esc(activePov) + '">' +
          '<div class="eg-tension-head">' + esc(povTitle(activePov)) + '</div>' +
        '</div>'
      );
    }

    var critiques = Array.isArray(school.internal_tensions_or_critiques)
      ? school.internal_tensions_or_critiques.join(' ')
      : '';

    return (
      '<div class="eg-tension-strip" data-pov="' + esc(activePov) + '">' +
        '<div class="eg-tension-head">' + esc(school.title || povTitle(activePov)) + '</div>' +
        '<p class="eg-tension-body"><strong>' + esc(t('graph_epistemic_limits')) + ':</strong> ' + esc(critiques || school.core_thesis || '') + '</p>' +
      '</div>'
    );
  }

  function renderGraphCanvas(model, data) {
    if (!_containerEl) return;

    var activePov = _pov;
    var conn = getConnectedSets(model.links, _selectedNodeId);

    // Filter match map
    var filterMatches = {};
    var visibleCount = 0;
    for (var i = 0; i < model.nodes.length; i++) {
      var nd = model.nodes[i];
      var match = nodeMatchesSearch(nd, _searchQuery, _laneFilter);
      filterMatches[nd.id] = match;
      if (match) visibleCount++;
    }

    // Build SVG
    var svg = [];
    svg.push(
      '<svg class="eg-svg" direction="ltr" viewBox="0 0 ' + model.width + ' ' + model.height + '" preserveAspectRatio="xMidYMin meet" role="img" aria-label="' + esc(t('graph_title')) + '">'
    );
    svg.push(
      '<defs>' +
        '<marker id="eg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
          '<path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="currentColor"/>' +
        '</marker>' +
      '</defs>'
    );

    // Lane dividers & headers
    for (var col = 0; col < LANE_CONFIG.length; col++) {
      var cx = model.colCenters[col];
      if (col > 0) {
        var sepX = Math.round((model.colCenters[col - 1] + cx) / 2);
        svg.push('<line class="eg-lane-sep" x1="' + sepX + '" y1="12" x2="' + sepX + '" y2="' + (model.height - 12) + '"/>');
      }
      var laneTitle = tAny(LANE_CONFIG[col].uiKeys, LANE_CONFIG[col].fbKey);
      svg.push(
        '<text class="eg-lane-title" x="' + cx + '" y="28" text-anchor="middle" unicode-bidi="plaintext">' +
          esc(laneTitle) +
        '</text>'
      );
    }

    // Partition edges so highlighted edges render on top
    var baseEdges = [];
    var topEdges = [];

    for (var e = 0; e < model.links.length; e++) {
      var ln = model.links[e];
      if (!ln) continue;
      var sPos = model.posMap[ln.source];
      var tPos = model.posMap[ln.target];
      if (!sPos || !tPos) continue;

      var isSelectedEdge = !!(_selectedNodeId && (ln.source === _selectedNodeId || ln.target === _selectedNodeId));
      var matchesSearchFilter = filterMatches[ln.source] || filterMatches[ln.target];
      var matchesPov = linkMatchesPov(ln, sPos.node, tPos.node, activePov);

      var isDimmed = false;
      var hasActiveFilter = !!(_searchQuery || _laneFilter !== 'all' || (_provenanceFilter && _provenanceFilter.length));
      if (_selectedNodeId) {
        isDimmed = !isSelectedEdge;
      } else if (hasActiveFilter) {
        isDimmed = !matchesSearchFilter;
      } else if (activePov !== 'neutral') {
        isDimmed = !matchesPov;
      }

      var cls = 'eg-edge';
      if (isSelectedEdge) cls += ' is-connected';
      else if (isDimmed) cls += ' is-dimmed';
      else if (activePov !== 'neutral' && matchesPov) cls += ' is-pov-match';

      var strokeAttr = '';
      if (isSelectedEdge) {
        var edgeColor = ln.target === _selectedNodeId ? 'var(--c-official, #10b981)' : 'var(--c-investigative, #38bdf8)';
        strokeAttr = ' style="stroke:' + edgeColor + ';color:' + edgeColor + '" marker-end="url(#eg-arrow)"';
      } else if (activePov !== 'neutral' && matchesPov && !isDimmed) {
        var pCol = povColor(activePov);
        strokeAttr = ' style="stroke:' + pCol + '"';
      }

      var pathD = computeEdgePath(sPos, tPos);
      var edgeMarkup =
        '<path class="' + cls + '" d="' + pathD + '"' + strokeAttr + '>' +
          '<title>' + esc(sPos.node.short_label || sPos.node.label) + ' \u2192 ' + esc(tPos.node.short_label || tPos.node.label) + (ln.relation ? ' (' + esc(ln.relation) + ')' : '') + '</title>' +
        '</path>';

      if (isSelectedEdge) topEdges.push(edgeMarkup);
      else baseEdges.push(edgeMarkup);
    }

    svg.push('<g class="eg-edges-base">' + baseEdges.join('') + '</g>');
    svg.push('<g class="eg-edges-top">' + topEdges.join('') + '</g>');

    // Nodes
    var nodesMarkup = [];
    for (var k = 0; k < model.nodes.length; k++) {
      var node = model.nodes[k];
      var pos = model.posMap[node.id];
      if (!pos) continue;

      var isSel = _selectedNodeId === node.id;
      var isNeighbor = !!(_selectedNodeId && !isSel && conn.neighborIds[node.id]);
      var searchOk = filterMatches[node.id];
      var povOk = nodeMatchesPov(node, activePov);

      var nDimmed = false;
      var hasNodeFilter = !!(_searchQuery || _laneFilter !== 'all' || (_provenanceFilter && _provenanceFilter.length));
      if (_selectedNodeId) {
        nDimmed = !(isSel || isNeighbor);
      } else if (hasNodeFilter) {
        nDimmed = !searchOk;
      } else if (activePov !== 'neutral') {
        nDimmed = !povOk;
      }

      var nCls = 'eg-node';
      if (isSel) nCls += ' is-selected';
      else if (isNeighbor) nCls += ' is-neighbor';
      if (nDimmed) nCls += ' is-dimmed';

      var epCol = epistemicColor(node.epistemic);
      var lines = wrapSvgLabel(node.short_label || node.label || node.id, 18);
      var textStartY = lines.length > 1 ? (pos.cy - 4) : (pos.cy + 4);

      var labelsSvg = lines.map(function (lnText, idx) {
        return '<text class="eg-node-label" x="' + (pos.cx + 4) + '" y="' + (textStartY + idx * 13) + '" text-anchor="middle" unicode-bidi="plaintext">' + esc(lnText) + '</text>';
      }).join('');

      var povOutline = '';
      if (!isSel && !nDimmed && activePov !== 'neutral' && povOk) {
        povOutline = ' style="stroke:' + povColor(activePov) + ';stroke-width:1.6"';
      }

      nodesMarkup.push(
        '<g class="' + nCls + '" data-eg-node="' + esc(node.id) + '" tabindex="0" role="button" aria-label="' + esc(node.label || node.id) + '" aria-pressed="' + (isSel ? 'true' : 'false') + '">' +
          '<title>' + esc(node.label || node.id) + '</title>' +
          '<rect class="eg-node-box" x="' + pos.x + '" y="' + pos.y + '" width="' + pos.w + '" height="' + pos.h + '" rx="3"' + povOutline + '/>' +
          '<rect x="' + pos.x + '" y="' + pos.y + '" width="4" height="' + pos.h + '" rx="1" fill="' + epCol + '"/>' +
          labelsSvg +
        '</g>'
      );
    }

    svg.push('<g class="eg-nodes-layer">' + nodesMarkup.join('') + '</g>');
    svg.push('</svg>');

    var filterChipsHtml =
      '<button type="button" class="eg-filter-btn' + (_laneFilter === 'all' ? ' is-active' : '') + '" data-eg-filter="all">' + esc(t('graph_filter_all')) + '</button>' +
      LANE_CONFIG.map(function (lc) {
        var active = _laneFilter === lc.filterId;
        var label = tAny(lc.uiKeys, lc.fbKey);
        return (
          '<button type="button" class="eg-filter-btn' + (active ? ' is-active' : '') + '" data-eg-filter="' + esc(lc.filterId) + '">' +
            esc(label) +
          '</button>'
        );
      }).join('');

    var legendHtml = ['official', 'investigative', 'disputed', 'undisclosed'].map(function (epKey) {
      return (
        '<span class="eg-ep-pill">' +
          '<span class="eg-ep-dot" style="background:' + epistemicColor(epKey) + '" aria-hidden="true"></span>' +
          '<span>' + esc(epistemicLabel(epKey)) + '</span>' +
        '</span>'
      );
    }).join('');

    _containerEl.innerHTML =
      '<div class="eg-shell">' +
        '<div class="eg-toolbar">' +
          '<div class="eg-filters" role="group" aria-label="' + esc(t('graph_title')) + '">' + filterChipsHtml + '</div>' +
          '<div class="eg-controls">' +
            '<input type="search" class="eg-search" id="eg-search-input" value="' + esc(_searchQuery) + '" placeholder="' + esc(t('graph_search_placeholder')) + '" aria-label="' + esc(t('graph_search_placeholder')) + '"/>' +
            '<span class="eg-counts"><bdi dir="ltr">' + esc(visibleCount + '/' + model.nodes.length) + '</bdi> · <bdi dir="ltr">' + esc(model.links.length) + '</bdi> ' + esc(t('graph_links_unit')) + '</span>' +
          '</div>' +
        '</div>' +
        renderTensionBanner(data, activePov) +
        '<div class="eg-svg-viewport">' + svg.join('') + '</div>' +
        '<div class="eg-legend-footer">' + legendHtml + '</div>' +
      '</div>';

    bindGraphEvents(model);
  }

  function bindGraphEvents(model) {
    if (!_containerEl) return;

    var searchInp = _containerEl.querySelector('#eg-search-input');
    if (searchInp) {
      searchInp.addEventListener('input', function (e) {
        var pos = e.target.selectionStart;
        _searchQuery = e.target.value || '';
        renderInternal();
        var reInp = _containerEl.querySelector('#eg-search-input');
        if (reInp) {
          reInp.focus();
          if (typeof pos === 'number') {
            try { reInp.setSelectionRange(pos, pos); } catch (err) {}
          }
        }
      });
    }

    var filterBtns = _containerEl.querySelectorAll('[data-eg-filter]');
    for (var f = 0; f < filterBtns.length; f++) {
      filterBtns[f].addEventListener('click', function (e) {
        _laneFilter = e.currentTarget.getAttribute('data-eg-filter') || 'all';
        renderInternal();
      });
    }

    var svgEl = _containerEl.querySelector('.eg-svg');
    if (svgEl) {
      svgEl.addEventListener('click', function (e) {
        if (e.target === svgEl) {
          _selectedNodeId = null;
          renderInternal();
        }
      });
    }

    var nodeEls = _containerEl.querySelectorAll('[data-eg-node]');
    for (var i = 0; i < nodeEls.length; i++) {
      nodeEls[i].addEventListener('click', function (e) {
        e.stopPropagation();
        var nid = e.currentTarget.getAttribute('data-eg-node');
        selectNodeInternal(nid, model, true);
      });
      nodeEls[i].addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          var nid = e.currentTarget.getAttribute('data-eg-node');
          selectNodeInternal(nid, model, true);
        } else if (e.key === 'Escape' && _selectedNodeId) {
          _selectedNodeId = null;
          renderInternal();
        }
      });
    }
  }

  function getLinkedCablesForNode(data, node) {
    var cables = Array.isArray(data && data.classified_cables) ? data.classified_cables : [];
    if (!cables.length || !node) return [];
    var nid = String(node.id || '').toLowerCase();
    var rid = String(node.ref_id || '').toLowerCase();
    var directRef = String(node.cable_ref || node.linked_cable_id || '').toUpperCase();
    var out = [];
    var seen = {};
    for (var i = 0; i < cables.length; i++) {
      var c = cables[i];
      if (!c) continue;
      var cid = String(c.id || c.code || '');
      if (!cid || seen[cid]) continue;
      var gid = String(c.linked_graph_id || '').toLowerCase();
      var gids = Array.isArray(c.linked_graph_ids) ? c.linked_graph_ids.map(function (x) { return String(x || '').toLowerCase(); }) : [];
      var codeUp = String(c.code || c.id || '').toUpperCase();
      var match =
        (gid && (gid === nid || (rid && gid === rid))) ||
        (gids.length && (gids.indexOf(nid) !== -1 || (rid && gids.indexOf(rid) !== -1))) ||
        (directRef && (codeUp === directRef || cid.toUpperCase() === directRef));
      if (match) {
        seen[cid] = true;
        out.push(c);
      }
    }
    return out;
  }

  function buildPinItem(node) {
    return {
      key: 'graph:' + node.id,
      tab: node.ref_tab || 'contractors',
      ref_tab: node.ref_tab || 'contractors',
      type: node.type || 'record',
      id: node.ref_id || node.id,
      title: node.label || node.short_label || node.id,
      summary: node.summary || '',
      epistemic: normalizeEpistemic(node.epistemic),
      sources: Array.isArray(node.sources) ? node.sources : (node.sources ? [node.sources] : [])
    };
  }

  function renderDetail(model, data) {
    if (!_detailEl) return;
    if (!model.nodes.length) {
      _detailEl.innerHTML = '<div class="eg-detail"><p class="eg-detail-empty">' + esc(t('graph_no_data')) + '</p></div>';
      return;
    }

    var node = _selectedNodeId ? model.nodeMap[_selectedNodeId] : null;
    if (!node) {
      _detailEl.innerHTML =
        '<div class="eg-detail">' +
          '<p class="eg-detail-empty">' + esc(t('graph_select_prompt')) + '</p>' +
        '</div>';
      return;
    }

    var ep = normalizeEpistemic(node.epistemic);
    var epCol = epistemicColor(ep);
    var conn = getConnectedSets(model.links, node.id);
    var pinItem = buildPinItem(node);
    var isPinned = (global.ResearcherTools && typeof global.ResearcherTools.isPinned === 'function')
      ? !!global.ResearcherTools.isPinned(pinItem.key)
      : !!_localPins[pinItem.key];
    var sources = Array.isArray(node.sources) ? node.sources : (node.sources ? [node.sources] : []);

    var activePov = _pov;
    var school = getSchoolForPov(data, activePov);
    var povSectionHtml = '';
    if (school) {
      var critiques = Array.isArray(school.internal_tensions_or_critiques)
        ? school.internal_tensions_or_critiques.join(' ')
        : '';
      if (critiques) {
        povSectionHtml =
          '<div class="eg-detail-section">' +
            '<span class="eg-section-label">' + esc(povTitle(activePov)) + ' — ' + esc(t('graph_epistemic_limits')) + '</span>' +
            '<p class="eg-tension-body">' + esc(critiques) + '</p>' +
          '</div>';
      }
    }

    function renderConnList(list, isUp) {
      if (!list.length) return '';
      var items = list.map(function (ln) {
        var peerId = isUp ? ln.source : ln.target;
        var peer = model.nodeMap[peerId];
        if (!peer) return '';
        return (
          '<li>' +
            '<button type="button" class="eg-conn-btn" data-eg-jump="' + esc(peer.id) + '">' +
              '<span>' + esc(peer.label || peer.short_label || peer.id) + '</span>' +
              (ln.relation ? '<span class="eg-conn-rel">' + esc(ln.relation) + '</span>' : '') +
            '</button>' +
          '</li>'
        );
      }).join('');
      if (!items) return '';
      return (
        '<div class="eg-detail-section">' +
          '<span class="eg-section-label">' + esc(isUp ? t('graph_upstream') : t('graph_downstream')) + '</span>' +
          '<ul class="eg-conn-list">' + items + '</ul>' +
        '</div>'
      );
    }

    var connHtml = renderConnList(conn.upstream, true) + renderConnList(conn.downstream, false);
    if (!connHtml) {
      connHtml =
        '<div class="eg-detail-section">' +
          '<span class="eg-section-label">' + esc(t('graph_connected_nodes')) + '</span>' +
          '<p class="eg-tension-body">' + esc(t('graph_no_links')) + '</p>' +
        '</div>';
    }

    var sourcesHtml = '';
    if (sources.length) {
      sourcesHtml =
        '<div class="eg-detail-section">' +
          '<span class="eg-section-label">' + esc(t('graph_sources_label')) + '</span>' +
          '<ul class="eg-sources-items">' +
            sources.map(function (s) { return '<li>' + escBidi(s) + '</li>'; }).join('') +
          '</ul>' +
        '</div>';
    }

    var canJumpDossier = !!(node.ref_tab || node.ref_id);
    var linkedCables = getLinkedCablesForNode(data, node);
    var cableBtnsHtml = linkedCables.map(function (c) {
      var cid = c.id || c.code || '';
      var code = c.code || c.id || '';
      return (
        '<button type="button" class="eg-btn eg-btn-cable" data-eg-cable="' + esc(cid) + '" title="' + esc(c.title || code) + '">' +
          '<span>' + esc(t('graph_open_cable')) + '</span>' +
          '<span class="mono" dir="ltr">' + esc(code) + '</span>' +
        '</button>'
      );
    }).join('');

    _detailEl.innerHTML =
      '<article class="eg-detail" data-node-id="' + esc(node.id) + '">' +
        '<div class="eg-detail-top">' +
          '<div class="eg-detail-meta">' +
            '<span class="eg-ep-pill">' +
              '<span class="eg-ep-dot" style="background:' + epCol + '" aria-hidden="true"></span>' +
              '<span>' + esc(epistemicLabel(ep)) + '</span>' +
            '</span>' +
            '<span>' + esc(typeLabel(node.type)) + '</span>' +
            '<span class="mono" dir="ltr">' + esc(node.id) + '</span>' +
          '</div>' +
          '<button type="button" class="eg-btn" id="eg-btn-clear">' + esc(t('graph_clear_selection')) + '</button>' +
        '</div>' +
        '<h3 class="eg-detail-title">' + escBidi(node.label || node.short_label || node.id) + '</h3>' +
        (node.summary ? '<p class="eg-detail-summary">' + escBidi(node.summary) + '</p>' : '') +
        '<div class="eg-detail-actions">' +
          '<button type="button" class="eg-btn' + (isPinned ? ' is-pinned' : '') + '" id="eg-btn-pin" aria-pressed="' + (isPinned ? 'true' : 'false') + '">' +
            esc(isPinned ? t('graph_pinned_node') : t('graph_pin_node')) +
          '</button>' +
          (canJumpDossier
            ? '<button type="button" class="eg-btn eg-btn-primary" id="eg-btn-dossier">' + esc(t('graph_open_dossier')) + '</button>'
            : '') +
          cableBtnsHtml +
        '</div>' +
        povSectionHtml +
        connHtml +
        sourcesHtml +
      '</article>';

    var btnClear = _detailEl.querySelector('#eg-btn-clear');
    if (btnClear) {
      btnClear.addEventListener('click', function () {
        _selectedNodeId = null;
        renderInternal();
      });
    }

    var btnPin = _detailEl.querySelector('#eg-btn-pin');
    if (btnPin) {
      btnPin.addEventListener('click', function () {
        var item = buildPinItem(node);
        if (typeof _opts.onPinItem === 'function') {
          _opts.onPinItem(item);
        }
        _localPins[item.key] = !_localPins[item.key];
        renderDetail(model, data);
      });
    }

    var btnDossier = _detailEl.querySelector('#eg-btn-dossier');
    if (btnDossier) {
      btnDossier.addEventListener('click', function () {
        if (typeof _opts.onOpenDossierRecord === 'function') {
          _opts.onOpenDossierRecord(node.ref_tab || 'contractors', node.ref_id || node.id);
        }
      });
    }

    var cableBtns = _detailEl.querySelectorAll('[data-eg-cable]');
    for (var c = 0; c < cableBtns.length; c++) {
      cableBtns[c].addEventListener('click', function (e) {
        var cid = e.currentTarget.getAttribute('data-eg-cable');
        if (!cid) return;
        var isExpert = !!(document.body && document.body.classList && document.body.classList.contains('ui-expert'));
        if (isExpert && global.ObservatoryDrawer && typeof global.ObservatoryDrawer.open === 'function') {
          global.ObservatoryDrawer.open({ type: 'cable', id: cid });
        } else if (typeof _opts.onOpenCable === 'function') {
          _opts.onOpenCable(cid);
        } else if (typeof _opts.onOpenDossierRecord === 'function') {
          _opts.onOpenDossierRecord('vault', cid);
        }
      });
    }

    var jumpBtns = _detailEl.querySelectorAll('[data-eg-jump]');
    for (var j = 0; j < jumpBtns.length; j++) {
      jumpBtns[j].addEventListener('click', function (e) {
        var peerId = e.currentTarget.getAttribute('data-eg-jump');
        selectNodeInternal(peerId, model, true);
      });
    }
  }

  function selectNodeInternal(nodeId, model, emitCallback) {
    var m = model || buildGraphModel(getDataSafe());
    var node = m.nodeMap[nodeId];
    if (!node) return null;
    _selectedNodeId = node.id;
    renderInternal();
    if (emitCallback && typeof _opts.onSelectNode === 'function') {
      _opts.onSelectNode(node);
    }
    return node;
  }

  function renderInternal() {
    injectStyles();
    var data = getDataSafe();
    var model = buildGraphModel(data);
    if (_selectedNodeId && !model.nodeMap[_selectedNodeId]) {
      _selectedNodeId = null;
    }
    renderGraphCanvas(model, data);
    renderDetail(model, data);
  }

  function render() {
    var st = getStateSafe();
    var stPov = st.pov || st.povLens;
    if (stPov !== undefined && stPov !== _lastStatePov) {
      _lastStatePov = stPov;
      _pov = normalizePov(stPov);
    }
    if (Array.isArray(st.provenanceFilter)) {
      var sig = st.provenanceFilter.join(',');
      if (sig !== _lastStateProvSig) {
        _lastStateProvSig = sig;
        _provenanceFilter = normalizeProvenanceList(st.provenanceFilter);
      }
    }
    renderInternal();
  }

  function focusNode(nodeId) {
    var data = getDataSafe();
    var model = buildGraphModel(data);
    if (!nodeId) return null;
    var target = model.nodeMap[nodeId] || null;
    if (!target) {
      var low = String(nodeId).toLowerCase();
      for (var i = 0; i < model.nodes.length; i++) {
        var n = model.nodes[i];
        if (n && (String(n.id || '').toLowerCase() === low || String(n.ref_id || '').toLowerCase() === low)) {
          target = n;
          break;
        }
      }
    }
    if (!target) return null;
    _selectedNodeId = target.id;
    renderInternal();
    return target;
  }

  function setPovLens(povId) {
    _pov = normalizePov(povId);
    renderInternal();
  }

  function setProvenanceFilter(tagsArray) {
    _provenanceFilter = normalizeProvenanceList(tagsArray);
    _lastStateProvSig = _provenanceFilter ? _provenanceFilter.join(',') : '';
    renderInternal();
  }

  function init(containerEl, detailEl, opts) {
    _containerEl = resolveEl(containerEl);
    _detailEl = resolveEl(detailEl);
    _opts = opts || {};
    _selectedNodeId = null;
    _searchQuery = '';
    _laneFilter = 'all';
    _provenanceFilter = null;
    _lastStateProvSig = '';
    _localPins = {};
    var st = getStateSafe();
    _lastStatePov = st.pov || st.povLens;
    _pov = normalizePov(_lastStatePov);
    if (Array.isArray(st.provenanceFilter)) {
      _provenanceFilter = normalizeProvenanceList(st.provenanceFilter);
      _lastStateProvSig = st.provenanceFilter.join(',');
    }
    renderInternal();
  }

  function destroy() {
    if (_containerEl) _containerEl.innerHTML = '';
    if (_detailEl) _detailEl.innerHTML = '';
    _containerEl = null;
    _detailEl = null;
    _selectedNodeId = null;
    _provenanceFilter = null;
  }

  global.EvidenceGraph = {
    init: init,
    render: render,
    focusNode: focusNode,
    setPovLens: setPovLens,
    setProvenanceFilter: setProvenanceFilter,
    getProvenanceFilter: function () { return _provenanceFilter ? _provenanceFilter.slice() : null; },
    getSelectedNode: function () {
      var m = buildGraphModel(getDataSafe());
      return _selectedNodeId ? (m.nodeMap[_selectedNodeId] || null) : null;
    },
    destroy: destroy
  };
})(window);
