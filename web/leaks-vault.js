/* ==========================================================================
   leaks-vault.js — Mode 4 Archival Leaks & Cables Vault
   A: Classified & Leaked Cables reader (filter + search + split dossier view)
   B: Secrecy & Classification Architecture
   C: Stand-Down / External-Role Hypothesis vs. Documented Counter-Constraints
   D: Layer-by-Layer Defense Failure Audit + Frontline Outposts Ledger
   Exposes window.LeaksVault
   ========================================================================== */

(function (global) {
  'use strict';

  var STYLE_ID = 'leaks-vault-editorial-css';

  var FALLBACK_I18N = {
    ar: {
      mode_vault: '04 أرشيف التسريبات',
      vault_title: 'أرشيف البرقيات المسرّبة والمفصح عنها',
      vault_subtitle: 'سجلات مسرّبة أو مفصح عنها رسمياً، مع تمييز صريح لما بقي محجوباً وأسباب حجبه.',
      vault_filter_all: 'الكل',
      vault_cat_intel: 'استخبارات',
      vault_cat_night: 'عمليات الليل',
      vault_cat_contracts: 'عقود أمريكية',
      vault_cat_secrecy: 'قانون وسرية',
      vault_search_placeholder: 'ابحث في البرقيات والعقود والأسماء...',
      vault_disclosed_title: 'مقتطفات مفصح عنها',
      vault_redacted_title: 'فجوات محجوبة',
      vault_why_secret: 'لماذا بقي سرياً',
      vault_redacted_stamp: '[محجوب / غير مفصح عنه]',
      vault_jump_3d: 'الانتقال إلى المشهد ثلاثي الأبعاد',
      vault_jump_graph: 'إبراز في شبكة الأدلة',
      vault_secrecy_title: 'بنية السرية والتصنيف',
      vault_confrontation_title: 'مواجهة تحليلية: فرضية التراخي أو الدور الخارجي مقابل القيود الموثقة',
      vault_circumstantial_col: 'خيوط ظرفية',
      vault_counter_col: 'قيود تقنية وزمنية موثقة وأدلة مضادة',
      vault_unresolved_title: 'الأسئلة الجنائية المعلقة',
      vault_defense_audit_title: 'تدقيق إخفاق الدفاع طبقة بطبقة',
      vault_outposts_title: 'سجل المواقع الأمامية (05:30–07:30)',
      lv_section_cables: 'البرقيات المصنفة والمسرّبة',
      lv_pin: 'تثبيت',
      lv_pinned: 'مثبت',
      lv_sources: 'المصادر',
      lv_leak_source: 'مصدر التسريب أو الإفصاح',
      lv_no_match: 'لا توجد برقيات مطابقة لهذا البحث.',
      lv_no_data: 'بيانات الأرشيف غير محملة بعد.',
      lv_select_prompt: 'اختر برقية من القائمة لعرض ملفها الكامل.',
      lv_cables_count: 'برقية',
      lv_col_mechanism: 'الآلية',
      lv_col_jurisdiction: 'الجهة / الولاية',
      lv_col_hidden: 'ما المحجوب',
      lv_col_boundary: 'الحد العلني',
      lv_col_epistemic: 'درجة التوثيق',
      lv_col_layer: 'الطبقة',
      lv_col_pre: 'الوضع قبل 7 أكتوبر',
      lv_col_outcome: 'النتيجة في 7 أكتوبر',
      lv_col_failure: 'آلية الإخفاق',
      lv_col_outpost: 'الموقع',
      lv_col_unit: 'الوحدة / القوة',
      lv_col_window: 'النافذة الزمنية',
      lv_col_event: 'الحدث والنتيجة',
      lv_status: 'الحالة',
      copy_permalink: 'نسخ الرابط',
      copied_link: 'تم النسخ',
      vault_claim_col: 'السجل المسرّب / المفصح عنه',
      vault_counter_col: 'الرد الرسمي / التدقيق المضاد',
      vault_contradictions_title: 'مصفوفة تناقضات الرواية الرسمية',
      vault_debunking_title: 'مصفوفة التحقق والتفنيد: المثبت مقابل المفنّد والمعلق',
      verdict_verified: 'موثق ومثبت',
      verdict_debunked: 'مفنّد بالأدلة',
      verdict_unresolved: 'معلق دون حسم',
      verdict_disputed: 'متباين',
      lv_col_topic: 'المحور',
      lv_col_official_stmt: 'التصريح الرسمي',
      lv_col_contradicting: 'السجل الموثق المناقض',
      lv_col_verdict: 'الحكم الجنائي',
      lv_col_claim: 'الادعاء المتداول',
      lv_col_rebuttal: 'السجل المثبت والتفنيد',
      badge_official: 'موثق رسمياً',
      badge_investigative: 'استقصائي',
      badge_disputed: 'متباين',
      badge_undisclosed: 'غير مفصح عنه',
      badge_counterfactual: 'تحليل مقارن'
    },
    he: {
      mode_vault: '04 ארכיון ההדלפות',
      vault_title: 'ארכיון המברקים שהודלפו ונחשפו',
      vault_subtitle: 'רשומות שהודלפו או נחשפו רשמית, עם סימון מפורש של מה שנותר חסוי ומדוע.',
      vault_filter_all: 'הכול',
      vault_cat_intel: 'מודיעין',
      vault_cat_night: 'מבצעי הלילה',
      vault_cat_contracts: 'חוזים אמריקאיים',
      vault_cat_secrecy: 'משפט וחיסיון',
      vault_search_placeholder: 'חיפוש במברקים, חוזים ושמות...',
      vault_disclosed_title: 'קטעים שנחשפו',
      vault_redacted_title: 'פערים חסויים',
      vault_why_secret: 'מדוע נותר חסוי',
      vault_redacted_stamp: '[מושחר / לא נחשף]',
      vault_jump_3d: 'מעבר לסצנת התלת-ממד',
      vault_jump_graph: 'מיקוד בגרף הראיות',
      vault_secrecy_title: 'ארכיטקטורת החיסיון והסיווג',
      vault_confrontation_title: 'עימות אנליטי: השערת ההשבתה או התפקיד החיצוני מול האילוצים המתועדים',
      vault_circumstantial_col: 'חוטים נסיבתיים',
      vault_counter_col: 'אילוצים טכניים ועיתיים מתועדים וראיות נגד',
      vault_unresolved_title: 'השאלות הפורנזיות הפתוחות',
      vault_defense_audit_title: 'ביקורת כשל ההגנה שכבה אחר שכבה',
      vault_outposts_title: 'יומן המוצבים הקדמיים (05:30–07:30)',
      lv_section_cables: 'מברקים מסווגים ומודלפים',
      lv_pin: 'נעיצה',
      lv_pinned: 'נעוץ',
      lv_sources: 'מקורות',
      lv_leak_source: 'מקור ההדלפה או החשיפה',
      lv_no_match: 'אין מברקים התואמים לחיפוש.',
      lv_no_data: 'נתוני הארכיון טרם נטענו.',
      lv_select_prompt: 'בחרו מברק מהרשימה להצגת התיק המלא.',
      lv_cables_count: 'מברקים',
      lv_col_mechanism: 'מנגנון',
      lv_col_jurisdiction: 'גוף / סמכות',
      lv_col_hidden: 'מה מוסתר',
      lv_col_boundary: 'הגבול הפומבי',
      lv_col_epistemic: 'רמת תיעוד',
      lv_col_layer: 'שכבה',
      lv_col_pre: 'מצב לפני 7 באוקטובר',
      lv_col_outcome: 'התוצאה ב-7 באוקטובר',
      lv_col_failure: 'מנגנון הכשל',
      lv_col_outpost: 'מוצב',
      lv_col_unit: 'יחידה / כוח',
      lv_col_window: 'חלון זמן',
      lv_col_event: 'אירוע ותוצאה',
      lv_status: 'סטטוס',
      copy_permalink: 'העתקת קישור',
      copied_link: 'הקישור הועתק',
      vault_claim_col: 'התיעוד שהודלף / נחשף',
      vault_counter_col: 'העמדה הרשמית / הבדיקה שכנגד',
      vault_contradictions_title: 'מטריצת סתירות בנרטיב הרשמי',
      vault_debunking_title: 'מטריצת אימות והפרכה: מאומת מול מופרך ופתוח',
      verdict_verified: 'מאומת',
      verdict_debunked: 'מופרך',
      verdict_unresolved: 'פתוח / לא הוכרע',
      verdict_disputed: 'שנוי במחלוקת',
      lv_col_topic: 'נושא',
      lv_col_official_stmt: 'הצהרה רשמית',
      lv_col_contradicting: 'תיעוד סותר',
      lv_col_verdict: 'ממצא פורנזי',
      lv_col_claim: 'טענה נפוצה',
      lv_col_rebuttal: 'התיעוד המאומת וההפרכה',
      badge_official: 'מתועד רשמית',
      badge_investigative: 'תחקירי',
      badge_disputed: 'שנוי במחלוקת',
      badge_undisclosed: 'לא נחשף',
      badge_counterfactual: 'ניתוח השוואתי'
    },
    en: {
      mode_vault: '04 Leaks Vault',
      vault_title: 'Leaked & Disclosed Cables Vault',
      vault_subtitle: 'Leaked or officially disclosed records, with what remains withheld, and why, marked explicitly.',
      vault_filter_all: 'All',
      vault_cat_intel: 'Intel',
      vault_cat_night: 'Night Ops',
      vault_cat_contracts: 'US Contracts',
      vault_cat_secrecy: 'Legal / Secrecy',
      vault_search_placeholder: 'Search cables, contracts, names...',
      vault_disclosed_title: 'Disclosed Excerpts',
      vault_redacted_title: 'Redacted Gaps',
      vault_why_secret: 'Why It Stays Secret',
      vault_redacted_stamp: '[REDACTED / UNDISCLOSED]',
      vault_jump_3d: 'Jump to 3D Scene',
      vault_jump_graph: 'Focus in Evidence Graph',
      vault_secrecy_title: 'Secrecy & Classification Architecture',
      vault_confrontation_title: 'Analytical Confrontation: Stand-Down / External-Role Hypothesis vs. Documented Constraints',
      vault_circumstantial_col: 'Circumstantial Threads',
      vault_counter_col: 'Documented Technical / Timeline Constraints & Counter-Evidence',
      vault_unresolved_title: 'Unresolved Forensic Questions',
      vault_defense_audit_title: 'Layer-by-Layer Defense Failure Audit',
      vault_outposts_title: 'Frontline Outposts Ledger (05:30–07:30)',
      lv_section_cables: 'Classified & Leaked Cables',
      lv_pin: 'Pin',
      lv_pinned: 'Pinned',
      lv_sources: 'Sources',
      lv_leak_source: 'Leak / Disclosure Source',
      lv_no_match: 'No cables match this search.',
      lv_no_data: 'Vault dataset is not loaded yet.',
      lv_select_prompt: 'Select a cable from the list to open its full dossier.',
      lv_cables_count: 'cables',
      lv_col_mechanism: 'Mechanism',
      lv_col_jurisdiction: 'Body / Jurisdiction',
      lv_col_hidden: 'What Is Hidden',
      lv_col_boundary: 'Public Boundary',
      lv_col_epistemic: 'Epistemic',
      lv_col_layer: 'Layer',
      lv_col_pre: 'Pre-Oct 7 Posture',
      lv_col_outcome: 'Oct 7 Outcome',
      lv_col_failure: 'Failure Mechanism',
      lv_col_outpost: 'Outpost',
      lv_col_unit: 'Unit / Force',
      lv_col_window: 'Time Window',
      lv_col_event: 'Event & Outcome',
      lv_status: 'Status',
      copy_permalink: 'Copy Permalink',
      copied_link: 'Link Copied',
      vault_claim_col: 'Disclosed Record / Claim',
      vault_counter_col: 'Official Denial / Counter-Audit',
      vault_contradictions_title: 'Official Narrative Contradictions Matrix',
      vault_debunking_title: 'Forensic Verification Matrix: Verified vs. Debunked vs. Unresolved',
      verdict_verified: 'Verified',
      verdict_debunked: 'Debunked',
      verdict_unresolved: 'Unresolved',
      verdict_disputed: 'Disputed',
      lv_col_topic: 'Topic',
      lv_col_official_stmt: 'Official Statement',
      lv_col_contradicting: 'Contradicting Documented Record',
      lv_col_verdict: 'Verdict',
      lv_col_claim: 'Circulated Claim',
      lv_col_rebuttal: 'Verified Record & Rebuttal',
      badge_official: 'Officially Documented',
      badge_investigative: 'Investigative',
      badge_disputed: 'Disputed',
      badge_undisclosed: 'Undisclosed',
      badge_counterfactual: 'Counterfactual'
    }
  };

  var CATEGORIES = [
    { id: 'intel', key: 'vault_cat_intel' },
    { id: 'night_ops', key: 'vault_cat_night' },
    { id: 'us_contracts', key: 'vault_cat_contracts' },
    { id: 'legal_secrecy', key: 'vault_cat_secrecy' }
  ];

  var REDACT_WIDTHS = [100, 84, 92, 68, 96, 76];

  var _containerEl = null;
  var _opts = {};
  var _selectedId = null;
  var _category = 'all';
  var _query = '';
  var _provenanceFilter = null;
  var _lastStateProvSig = '';
  var _localPins = {};

  /* ---------- helpers ---------- */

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

  function verdictBadge(status, label) {
    var st = String(status || 'unresolved').toLowerCase();
    if (st !== 'verified' && st !== 'debunked' && st !== 'unresolved' && st !== 'disputed') st = 'unresolved';
    var txt = label || t('verdict_' + st);
    return (
      '<span class="lv-verdict" data-verdict="' + esc(st) + '">' +
        '<span class="lv-verdict-sq" data-verdict="' + esc(st) + '" aria-hidden="true"></span>' +
        '<span>' + esc(txt) + '</span>' +
      '</span>'
    );
  }

  function renderDateBidi(val, cls) {
    if (!val) return '';
    var hasRtl = /[\u0590-\u06FF]/.test(String(val));
    if (!hasRtl) {
      return '<bdi class="' + esc(cls) + '" dir="ltr">' + esc(val) + '</bdi>';
    }
    return '<span class="' + esc(cls) + '">' + escBidi(val) + '</span>';
  }

  function prefersReducedMotion() {
    return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function getStateSafe() {
    if (typeof _opts.getState === 'function') return _opts.getState() || {};
    return {};
  }

  function getLang() {
    var st = getStateSafe();
    var l = st.lang || document.documentElement.lang || 'ar';
    return (l === 'ar' || l === 'he' || l === 'en') ? l : 'ar';
  }

  function getDataSafe() {
    if (typeof _opts.getData === 'function') return _opts.getData() || null;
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
    var fb = FALLBACK_I18N[getLang()] || FALLBACK_I18N.en;
    if (typeof fb[key] === 'string') return fb[key];
    if (typeof FALLBACK_I18N.en[key] === 'string') return FALLBACK_I18N.en[key];
    return key;
  }

  function normalizeEpistemic(ep) {
    if (ep === 'official' || ep === 'investigative' || ep === 'disputed' || ep === 'undisclosed' || ep === 'counterfactual') {
      return ep;
    }
    return 'undisclosed';
  }

  function epistemicLabel(ep) {
    return t('badge_' + normalizeEpistemic(ep));
  }

  function epBadge(ep) {
    var e = normalizeEpistemic(ep);
    return (
      '<span class="lv-ep">' +
        '<span class="lv-ep-sq" data-ep="' + esc(e) + '" aria-hidden="true"></span>' +
        '<span>' + esc(epistemicLabel(e)) + '</span>' +
      '</span>'
    );
  }

  function dirAttrFor(val) {
    return /[\u0590-\u06FF]/.test(String(val || '')) ? 'auto' : 'ltr';
  }

  function toArray(v) {
    if (Array.isArray(v)) return v;
    if (v === null || v === undefined || v === '') return [];
    return [v];
  }

  function sourceText(s) {
    if (s === null || s === undefined) return '';
    if (typeof s === 'string') return s;
    if (typeof s === 'object') {
      var main = s.label || s.title || s.name || s.citation || '';
      var extra = [s.publisher || s.outlet || '', s.date || ''].filter(Boolean).join(', ');
      var url = s.url || s.link || '';
      return [main, extra, url].filter(Boolean).join(' — ');
    }
    return String(s);
  }

  function sourcesInline(list) {
    var arr = toArray(list).map(sourceText).filter(Boolean);
    if (!arr.length) return '';
    return '<span class="lv-src-inline">' + escBidi(arr.join(' · ')) + '</span>';
  }

  function categoryLabel(catId) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === catId) return t(CATEGORIES[i].key);
    }
    return catId || '';
  }

  function cableKey(c) {
    return String((c && (c.id || c.code)) || '');
  }

  function normRef(ref) {
    return String(ref || '').trim().toUpperCase();
  }

  function extractCableRefs(ref) {
    if (Array.isArray(ref)) {
      var out = [];
      for (var i = 0; i < ref.length; i++) out = out.concat(extractCableRefs(ref[i]));
      return out;
    }
    var s = String(ref || '');
    var m = s.match(/CABLE-\d+/gi);
    if (m && m.length) return m.map(function (x) { return x.toUpperCase(); });
    return s.trim() ? [s.trim()] : [];
  }

  /* ---------- data accessors ---------- */

  function getCables() {
    var d = getDataSafe();
    return Array.isArray(d && d.classified_cables) ? d.classified_cables.filter(Boolean) : [];
  }

  function findCable(ref) {
    var r = normRef(ref);
    if (!r) return null;
    var list = getCables();
    for (var i = 0; i < list.length; i++) {
      if (normRef(list[i].id) === r || normRef(list[i].code) === r) return list[i];
    }
    return null;
  }

  function cableHaystack(c) {
    return [
      c.id, c.code, c.date, c.category, categoryLabel(c.category), c.classification_label,
      c.leak_source, c.title, c.summary, c.counter_position, c.why_secret, c.linked_scene_id, c.linked_graph_id,
      toArray(c.disclosed_excerpts).join(' '),
      toArray(c.redacted_gaps).join(' '),
      toArray(c.sources).map(sourceText).join(' ')
    ].join(' ').toLowerCase();
  }

  function filteredCables() {
    var q = _query.trim().toLowerCase();
    return getCables().filter(function (c) {
      if (_category !== 'all' && c.category !== _category) return false;
      if (_provenanceFilter && _provenanceFilter.length) {
        if (_provenanceFilter.indexOf(normalizeEpistemic(c.epistemic)) === -1) return false;
      }
      if (q && cableHaystack(c).indexOf(q) === -1) return false;
      return true;
    });
  }

  function resolveSelected(list) {
    if (!list.length) return null;
    for (var i = 0; i < list.length; i++) {
      if (cableKey(list[i]) === _selectedId) return list[i];
    }
    _selectedId = cableKey(list[0]);
    return list[0];
  }

  function buildPinItem(c) {
    return {
      key: 'cable:' + cableKey(c),
      tab: 'vault',
      ref_tab: 'vault',
      type: 'cable',
      id: cableKey(c),
      title: (c.code || c.id || '') + ' — ' + (c.title || ''),
      summary: c.summary || '',
      epistemic: normalizeEpistemic(c.epistemic),
      sources: toArray(c.sources).map(sourceText).filter(Boolean)
    };
  }

  function isPinned(key) {
    if (global.ResearcherTools && typeof global.ResearcherTools.isPinned === 'function') {
      return !!global.ResearcherTools.isPinned(key);
    }
    return !!_localPins[key];
  }

  /* ---------- styles ---------- */

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      ':root, html[data-theme="ink"] { --lv-redact: #070706; --lv-redact-edge: rgba(163,158,150,0.48); --lv-redact-text: #ABA59C; }',
      'html[data-theme="paper"] { --lv-redact: #1C1B19; --lv-redact-edge: #1C1B19; --lv-redact-text: #E5E0D6; }',
      '.lv-shell { box-sizing: border-box; display: flex; flex-direction: column; gap: 34px; padding: 18px clamp(12px, 3vw, 32px) 56px; width: 100%; max-width: 1280px; margin-inline: auto; color: var(--text-primary, #E8E4DD); min-width: 0; overflow-wrap: break-word; }',
      '.lv-head { display: flex; flex-direction: column; gap: 6px; }',
      '.lv-title { margin: 0; font-family: var(--font-serif, Georgia, serif); font-size: clamp(1.4rem, 2.3vw, 1.95rem); font-weight: 700; line-height: 1.25; text-wrap: balance; }',
      '.lv-subtitle { margin: 0; max-width: 65ch; font-size: 0.95rem; line-height: 1.6; color: var(--text-secondary, #A39E96); }',
      '.lv-section { display: flex; flex-direction: column; gap: 12px; padding-top: 16px; border-top: 1px solid var(--hairline-strong, rgba(163,158,150,0.42)); min-width: 0; }',
      '.lv-section-title { margin: 0; font-size: clamp(1.05rem, 1.45vw, 1.28rem); font-weight: 700; line-height: 1.35; text-wrap: balance; }',
      '.lv-framing { margin: 0; max-width: 72ch; font-size: 0.92rem; line-height: 1.62; color: var(--text-secondary, #A39E96); }',
      '.lv-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }',
      '.lv-filters { display: flex; flex-wrap: wrap; gap: 4px; min-width: 0; }',
      '.lv-controls { display: flex; align-items: center; gap: 10px; min-width: 0; }',
      '.lv-filter-btn { appearance: none; height: 28px; padding: 0 10px; border: 1px solid var(--hairline, rgba(163,158,150,0.22)); border-radius: 2px; background: transparent; color: var(--text-secondary, #A39E96); font-family: inherit; font-size: 0.78rem; font-weight: 600; cursor: pointer; white-space: nowrap; transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease; }',
      '.lv-filter-btn.is-active { background: var(--text-primary, #E8E4DD); border-color: var(--text-primary, #E8E4DD); color: var(--bg-base, #151412); }',
      '.lv-search { min-width: 220px; width: 260px; max-width: 100%; height: 30px; padding: 0 9px; border: 1px solid var(--hairline-strong, rgba(163,158,150,0.42)); border-radius: 2px; background: var(--bg-base, #151412); color: var(--text-primary, #E8E4DD); font-family: inherit; font-size: 0.82rem; }',
      '.lv-search::placeholder { color: var(--text-muted, #989289); }',
      '.lv-count { font-family: var(--font-mono, monospace); font-size: 0.74rem; color: var(--text-secondary, #A39E96); font-variant-numeric: tabular-nums; white-space: nowrap; }',
      '.lv-split { display: grid; grid-template-columns: minmax(250px, 340px) minmax(0, 1fr); border: 1px solid var(--hairline, rgba(163,158,150,0.22)); border-radius: 2px; min-width: 0; }',
      '.lv-list { list-style: none; margin: 0; padding: 0; max-height: 74vh; overflow-y: auto; border-inline-end: 1px solid var(--hairline, rgba(163,158,150,0.22)); min-width: 0; }',
      '.lv-list-empty { padding: 14px 12px; font-size: 0.86rem; color: var(--text-secondary, #A39E96); }',
      '.lv-item-btn { appearance: none; width: 100%; display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border: 0; border-bottom: 1px solid var(--hairline, rgba(163,158,150,0.22)); border-inline-start: 2px solid transparent; background: transparent; color: var(--text-primary, #E8E4DD); font-family: inherit; text-align: start; cursor: pointer; transition: background-color 140ms ease, border-color 140ms ease; }',
      '.lv-item-btn.is-active { background: var(--bg-surface, #1e1c19); border-inline-start-color: var(--accent, #D88A60); }',
      '.lv-item-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font-size: 0.72rem; color: var(--text-secondary, #A39E96); }',
      '.lv-code { font-family: var(--font-mono, monospace); font-size: 0.76rem; font-weight: 600; color: var(--text-primary, #E8E4DD); }',
      '.lv-date { font-family: var(--font-mono, monospace); font-variant-numeric: tabular-nums; }',
      '.lv-class-tag { display: inline-block; max-width: 100%; padding: 0 5px; border: 1px solid var(--hairline-strong, rgba(163,158,150,0.42)); border-radius: 2px; font-family: var(--font-mono, monospace); font-size: 0.68rem; line-height: 1.5; color: var(--c-alert-text, #FCA5A5); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
      '.lv-item-title { font-size: 0.86rem; font-weight: 600; line-height: 1.38; }',
      '.lv-viewer { display: flex; flex-direction: column; gap: 14px; padding: 18px clamp(14px, 2.4vw, 30px) 24px; min-width: 0; }',
      '.lv-viewer-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; font-size: 0.78rem; color: var(--text-secondary, #A39E96); }',
      '.lv-viewer-title { margin: 0; font-family: var(--font-serif, Georgia, serif); font-size: clamp(1.18rem, 1.7vw, 1.5rem); font-weight: 700; line-height: 1.32; text-wrap: balance; }',
      '.lv-leak-src { margin: 0; font-size: 0.82rem; color: var(--text-secondary, #A39E96); }',
      '.lv-leak-src strong { color: var(--text-primary, #E8E4DD); font-weight: 600; }',
      '.lv-summary { margin: 0; max-width: 65ch; font-size: 0.97rem; line-height: 1.68; }',
      '.lv-block { display: flex; flex-direction: column; gap: 8px; padding-top: 12px; border-top: 1px solid var(--hairline, rgba(163,158,150,0.22)); }',
      '.lv-block-label { font-size: 0.8rem; font-weight: 700; color: var(--text-secondary, #A39E96); }',
      '.lv-balance-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding-top: 12px; border-top: 1px solid var(--hairline, rgba(163,158,150,0.22)); }',
      'body.ui-expert .lv-balance-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 24px; }',
      '@media (max-width: 860px) { body.ui-expert .lv-balance-grid { grid-template-columns: minmax(0, 1fr); } }',
      '.lv-balance-col { display: flex; flex-direction: column; gap: 8px; min-width: 0; }',
      '.lv-balance-head { margin: 0; padding-bottom: 5px; border-bottom: 2px solid var(--c-investigative, #38BDF8); font-size: 0.8rem; font-weight: 700; color: var(--text-primary, #E8E4DD); }',
      '.lv-balance-col[data-col="counter"] .lv-balance-head { border-bottom-color: var(--c-official, #10B981); }',
      '.lv-counter-text { margin: 0; font-size: 0.9rem; line-height: 1.62; color: var(--text-secondary, #A39E96); unicode-bidi: plaintext; }',
      '.lv-verdict { display: inline-flex; align-items: center; gap: 5px; font-size: 0.74rem; font-weight: 700; color: var(--text-primary, #E8E4DD); }',
      '.lv-verdict-sq { width: 8px; height: 8px; border-radius: 1px; flex: 0 0 8px; background: var(--c-undisclosed, #94A3B8); }',
      '.lv-verdict-sq[data-verdict="verified"] { background: var(--c-official, #10B981); }',
      '.lv-verdict-sq[data-verdict="debunked"] { background: var(--c-alert, #EF4444); }',
      '.lv-verdict-sq[data-verdict="disputed"] { background: var(--c-disputed, #F59E0B); }',
      '.lv-verdict-sq[data-verdict="unresolved"] { background: var(--c-undisclosed, #94A3B8); }',
      '.lv-excerpt { margin: 0; max-width: 65ch; padding-inline-start: 12px; border-inline-start: 2px solid var(--c-official, #10B981); font-family: var(--font-serif, Georgia, serif); font-size: 0.95rem; line-height: 1.62; unicode-bidi: plaintext; }',
      '.lv-redact-row { display: flex; flex-direction: column; gap: 4px; max-width: 65ch; }',
      '.lv-redact-bar { display: flex; align-items: center; height: 18px; padding-inline: 8px; background: var(--lv-redact); border: 1px solid var(--lv-redact-edge); border-radius: 1px; max-width: 100%; min-width: 0; }',
      '.lv-redact-stamp { font-family: var(--font-mono, monospace); font-size: 0.66rem; color: var(--lv-redact-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
      '.lv-redact-desc { font-size: 0.84rem; line-height: 1.52; color: var(--text-secondary, #A39E96); }',
      '.lv-why { margin: 0; max-width: 65ch; padding-inline-start: 12px; border-inline-start: 2px solid var(--c-undisclosed, #94A3B8); font-size: 0.9rem; line-height: 1.6; color: var(--text-secondary, #A39E96); }',
      '.lv-src-list { margin: 0; padding-inline-start: 18px; font-size: 0.82rem; line-height: 1.55; color: var(--text-secondary, #A39E96); overflow-wrap: anywhere; }',
      '.lv-src-inline { display: block; margin-top: 4px; font-size: 0.74rem; line-height: 1.45; color: var(--text-muted, #989289); overflow-wrap: anywhere; }',
      '.lv-actions { display: flex; flex-wrap: wrap; gap: 8px; padding-top: 4px; }',
      '.lv-btn { appearance: none; display: inline-flex; align-items: center; gap: 6px; min-height: 32px; max-width: 100%; padding: 5px 12px; border: 1px solid var(--hairline-strong, rgba(163,158,150,0.42)); border-radius: 2px; background: transparent; color: var(--text-primary, #E8E4DD); font-family: inherit; font-size: 0.82rem; font-weight: 600; cursor: pointer; text-align: start; transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease; }',
      '.lv-btn-primary { background: var(--text-primary, #E8E4DD); border-color: var(--text-primary, #E8E4DD); color: var(--bg-base, #151412); }',
      '.lv-btn.is-pinned { border-color: var(--c-official, #10B981); color: var(--c-official-text, #6EE7B7); }',
      '.lv-ep { display: inline-flex; align-items: center; gap: 5px; font-size: 0.72rem; color: var(--text-secondary, #A39E96); white-space: nowrap; }',
      '.lv-ep-sq { width: 8px; height: 8px; border-radius: 1px; flex: 0 0 8px; background: var(--c-undisclosed, #94A3B8); }',
      '.lv-ep-sq[data-ep="official"] { background: var(--c-official, #10B981); }',
      '.lv-ep-sq[data-ep="investigative"] { background: var(--c-investigative, #38BDF8); }',
      '.lv-ep-sq[data-ep="disputed"] { background: var(--c-disputed, #F59E0B); }',
      '.lv-ep-sq[data-ep="counterfactual"] { background: var(--c-counterfactual, #A78BFA); }',
      '.lv-table-wrap { width: 100%; max-width: 100%; overflow-x: auto; }',
      '.lv-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; line-height: 1.52; }',
      '.lv-table th { padding: 8px 10px; border-bottom: 1px solid var(--hairline-strong, rgba(163,158,150,0.42)); font-size: 0.76rem; font-weight: 700; color: var(--text-secondary, #A39E96); text-align: start; vertical-align: bottom; }',
      '.lv-table td { padding: 10px; border-bottom: 1px solid var(--hairline, rgba(163,158,150,0.22)); vertical-align: top; min-width: 0; overflow-wrap: break-word; }',
      '.lv-table td.lv-td-key { font-weight: 700; }',
      '.lv-table .lv-ep { white-space: normal; }',
      '.lv-table .lv-mono { font-family: var(--font-mono, monospace); font-variant-numeric: tabular-nums; white-space: nowrap; }',
      '@media (max-width: 960px) { .lv-table .lv-mono { white-space: normal; } }',
      '.lv-confront { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 32px; min-width: 0; }',
      '.lv-col { display: flex; flex-direction: column; min-width: 0; }',
      '.lv-col-head { margin: 0; padding-bottom: 8px; border-bottom: 2px solid var(--c-disputed, #F59E0B); font-size: 0.9rem; font-weight: 700; }',
      '.lv-col[data-col="counter"] .lv-col-head { border-bottom-color: var(--c-official, #10B981); }',
      '.lv-thread-list { list-style: none; margin: 0; padding: 0; }',
      '.lv-thread { display: flex; flex-direction: column; gap: 5px; padding: 11px 0; border-bottom: 1px solid var(--hairline, rgba(163,158,150,0.22)); }',
      '.lv-thread-title { font-size: 0.92rem; font-weight: 600; line-height: 1.4; }',
      '.lv-thread-detail { margin: 0; font-size: 0.86rem; line-height: 1.58; color: var(--text-secondary, #A39E96); }',
      '.lv-thread-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; }',
      '.lv-cable-link { appearance: none; height: 24px; padding: 0 7px; border: 1px solid var(--hairline-strong, rgba(163,158,150,0.42)); border-radius: 2px; background: transparent; color: var(--c-investigative-text, #7DD3FC); font-family: var(--font-mono, monospace); font-size: 0.74rem; font-weight: 600; cursor: pointer; transition: border-color 140ms ease, background-color 140ms ease; }',
      '.lv-questions { margin: 0; padding-inline-start: 24px; display: flex; flex-direction: column; gap: 10px; max-width: 78ch; }',
      '.lv-questions li { font-size: 0.94rem; line-height: 1.58; padding-inline-start: 4px; }',
      '.lv-q-status { display: inline-block; margin-inline-start: 8px; font-size: 0.74rem; font-weight: 600; color: var(--c-disputed-text, #FCD34D); }',
      '.lv-empty { margin: 0; font-size: 0.88rem; color: var(--text-secondary, #A39E96); }',
      '.lv-shell button:focus-visible, .lv-shell input:focus-visible { outline: 2px solid var(--c-investigative, #38BDF8); outline-offset: 2px; }',
      '@media (hover: hover) {',
      '  .lv-filter-btn:hover { border-color: var(--text-secondary, #A39E96); color: var(--text-primary, #E8E4DD); }',
      '  .lv-filter-btn.is-active:hover { color: var(--bg-base, #151412); }',
      '  .lv-item-btn:hover { background: var(--bg-surface, #1e1c19); }',
      '  .lv-btn:hover { background: var(--bg-elevated, #272420); border-color: var(--text-primary, #E8E4DD); }',
      '  .lv-btn-primary:hover { opacity: 0.9; background: var(--text-primary, #E8E4DD); color: var(--bg-base, #151412); }',
      '  .lv-cable-link:hover { border-color: var(--c-investigative, #38BDF8); background: var(--bg-elevated, #272420); }',
      '}',
      '@media (max-width: 920px) {',
      '  .lv-split { grid-template-columns: minmax(0, 1fr); }',
      '  .lv-list { max-height: 300px; border-inline-end: 0; border-bottom: 1px solid var(--hairline-strong, rgba(163,158,150,0.42)); }',
      '  .lv-confront { grid-template-columns: minmax(0, 1fr); gap: 22px; }',
      '}',
      '@media (max-width: 767px) {',
      '  .lv-shell { gap: 26px; padding-top: 12px; }',
      '  .lv-controls { flex: 1 1 100%; }',
      '  .lv-search { min-width: 0; flex: 1 1 auto; width: auto; }',
      '  .lv-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }',
      '  .lv-table, .lv-table tbody, .lv-table tr, .lv-table td { display: block; width: 100%; }',
      '  .lv-table tr { padding: 8px 0; border-bottom: 1px solid var(--hairline-strong, rgba(163,158,150,0.42)); }',
      '  .lv-table td { display: grid; grid-template-columns: minmax(84px, 34%) minmax(0, 1fr); gap: 10px; padding: 4px 0; border-bottom: 0; }',
      '  .lv-table td::before { content: attr(data-label); font-size: 0.72rem; font-weight: 700; color: var(--text-secondary, #A39E96); }',
      '  .lv-table .lv-mono { white-space: normal; }',
      '}',
      '@media (prefers-reduced-motion: reduce) { .lv-shell * { transition: none !important; animation: none !important; } }'
    ].join('\n');
    var styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  /* ---------- Section A: cables ---------- */

  function renderFilterButtons() {
    var html = '<button type="button" class="lv-filter-btn' + (_category === 'all' ? ' is-active' : '') + '" data-lv-cat="all" aria-pressed="' + (_category === 'all') + '">' + esc(t('vault_filter_all')) + '</button>';
    for (var i = 0; i < CATEGORIES.length; i++) {
      var c = CATEGORIES[i];
      var on = _category === c.id;
      html += '<button type="button" class="lv-filter-btn' + (on ? ' is-active' : '') + '" data-lv-cat="' + esc(c.id) + '" aria-pressed="' + on + '">' + esc(t(c.key)) + '</button>';
    }
    return html;
  }

  function renderListHtml(list, selected) {
    if (!list.length) {
      return '<li class="lv-list-empty">' + esc(getCables().length ? t('lv_no_match') : t('lv_no_data')) + '</li>';
    }
    return list.map(function (c) {
      var key = cableKey(c);
      var on = selected && cableKey(selected) === key;
      return (
        '<li>' +
          '<button type="button" class="lv-item-btn' + (on ? ' is-active' : '') + '" data-lv-cable="' + esc(key) + '"' + (on ? ' aria-current="true"' : '') + '>' +
            '<span class="lv-item-meta">' +
              '<bdi class="lv-code" dir="ltr">' + esc(c.code || c.id || '') + '</bdi>' +
              renderDateBidi(c.date, 'lv-date') +
              epBadge(c.epistemic) +
            '</span>' +
            '<span class="lv-item-title">' + escBidi(c.title || '') + '</span>' +
            (c.classification_label ? '<span class="lv-item-meta"><span class="lv-class-tag" dir="' + dirAttrFor(c.classification_label) + '">' + escBidi(c.classification_label) + '</span><span>' + esc(categoryLabel(c.category)) + '</span></span>' : '') +
          '</button>' +
        '</li>'
      );
    }).join('');
  }

  function renderViewerHtml(c) {
    if (!c) {
      return '<p class="lv-empty">' + esc(getCables().length ? t('lv_no_match') : t('lv_no_data')) + '</p>';
    }
    var key = cableKey(c);
    var excerpts = toArray(c.disclosed_excerpts);
    var gaps = toArray(c.redacted_gaps);
    var sources = toArray(c.sources).map(sourceText).filter(Boolean);
    var pinned = isPinned('cable:' + key);

    var balanceHtml = '';
    if (excerpts.length || c.counter_position) {
      if (c.counter_position) {
        balanceHtml =
          '<div class="lv-balance-grid" data-balance-cable="' + esc(key) + '">' +
            '<div class="lv-balance-col" data-col="claim">' +
              '<h5 class="lv-balance-head">' + esc(t('vault_claim_col')) + '</h5>' +
              (excerpts.length
                ? excerpts.map(function (x) { return '<blockquote class="lv-excerpt" dir="auto">' + escBidi(x) + '</blockquote>'; }).join('')
                : '<p class="lv-counter-text">' + escBidi(c.summary || '') + '</p>') +
            '</div>' +
            '<div class="lv-balance-col" data-col="counter">' +
              '<h5 class="lv-balance-head">' + esc(t('vault_counter_col')) + '</h5>' +
              '<p class="lv-counter-text" dir="auto">' + escBidi(c.counter_position) + '</p>' +
            '</div>' +
          '</div>';
      } else {
        balanceHtml =
          '<div class="lv-block"><span class="lv-block-label">' + esc(t('vault_disclosed_title')) + '</span>' +
            excerpts.map(function (x) { return '<blockquote class="lv-excerpt" dir="auto">' + escBidi(x) + '</blockquote>'; }).join('') +
          '</div>';
      }
    }

    var gapsHtml = gaps.length
      ? '<div class="lv-block"><span class="lv-block-label">' + esc(t('vault_redacted_title')) + '</span>' +
          gaps.map(function (g, i) {
            var w = REDACT_WIDTHS[i % REDACT_WIDTHS.length];
            return (
              '<div class="lv-redact-row">' +
                '<span class="lv-redact-bar" style="width:' + w + '%"><span class="lv-redact-stamp">' + esc(t('vault_redacted_stamp')) + '</span></span>' +
                '<span class="lv-redact-desc">' + escBidi(g) + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      : '';

    var whyHtml = c.why_secret
      ? '<div class="lv-block"><span class="lv-block-label">' + esc(t('vault_why_secret')) + '</span><p class="lv-why">' + escBidi(c.why_secret) + '</p></div>'
      : '';

    var srcHtml = sources.length
      ? '<div class="lv-block"><span class="lv-block-label">' + esc(t('lv_sources')) + '</span><ol class="lv-src-list">' +
          sources.map(function (s) { return '<li dir="auto">' + escBidi(s) + '</li>'; }).join('') +
        '</ol></div>'
      : '';

    var actions =
      (c.linked_scene_id ? '<button type="button" class="lv-btn lv-btn-primary" data-lv-act="scene" data-lv-target="' + esc(c.linked_scene_id) + '">' + esc(t('vault_jump_3d')) + '</button>' : '') +
      (c.linked_graph_id ? '<button type="button" class="lv-btn" data-lv-act="graph" data-lv-target="' + esc(c.linked_graph_id) + '">' + esc(t('vault_jump_graph')) + '</button>' : '') +
      '<button type="button" class="lv-btn' + (pinned ? ' is-pinned' : '') + '" data-lv-act="pin" aria-pressed="' + pinned + '">' + esc(pinned ? t('lv_pinned') : t('lv_pin')) + '</button>' +
      '<button type="button" class="lv-btn" data-lv-act="permalink">' + esc(t('copy_permalink')) + '</button>';

    return (
      '<article class="lv-dossier" data-cable-id="' + esc(key) + '" aria-live="polite">' +
        '<div class="lv-viewer-meta">' +
          '<bdi class="lv-code" dir="ltr">' + esc(c.code || c.id || '') + '</bdi>' +
          renderDateBidi(c.date, 'lv-date') +
          (c.classification_label ? '<span class="lv-class-tag" dir="' + dirAttrFor(c.classification_label) + '">' + escBidi(c.classification_label) + '</span>' : '') +
          '<span>' + esc(categoryLabel(c.category)) + '</span>' +
          epBadge(c.epistemic) +
        '</div>' +
        '<h4 class="lv-viewer-title">' + escBidi(c.title || '') + '</h4>' +
        (c.leak_source ? '<p class="lv-leak-src"><strong>' + esc(t('lv_leak_source')) + ':</strong> ' + escBidi(c.leak_source) + '</p>' : '') +
        (c.summary ? '<p class="lv-summary">' + escBidi(c.summary) + '</p>' : '') +
        balanceHtml +
        gapsHtml +
        whyHtml +
        srcHtml +
        '<div class="lv-actions">' + actions + '</div>' +
      '</article>'
    );
  }

  function renderCablesRegion() {
    if (!_containerEl) return;
    var list = filteredCables();
    var selected = resolveSelected(list);
    var listEl = _containerEl.querySelector('#lv-list');
    var viewerEl = _containerEl.querySelector('#lv-viewer');
    var filtersEl = _containerEl.querySelector('#lv-filters');
    var countEl = _containerEl.querySelector('#lv-count');
    if (filtersEl) filtersEl.innerHTML = renderFilterButtons();
    if (countEl) countEl.textContent = list.length + ' / ' + getCables().length + ' ' + t('lv_cables_count');
    if (listEl) listEl.innerHTML = renderListHtml(list, selected);
    if (viewerEl) viewerEl.innerHTML = renderViewerHtml(selected);
    bindCablesRegion();
  }

  function bindCablesRegion() {
    var filtersEl = _containerEl.querySelector('#lv-filters');
    if (filtersEl) {
      var fBtns = filtersEl.querySelectorAll('[data-lv-cat]');
      for (var i = 0; i < fBtns.length; i++) {
        fBtns[i].addEventListener('click', function (e) {
          _category = e.currentTarget.getAttribute('data-lv-cat') || 'all';
          renderCablesRegion();
        });
      }
    }

    var listEl = _containerEl.querySelector('#lv-list');
    if (listEl) {
      var items = listEl.querySelectorAll('[data-lv-cable]');
      for (var j = 0; j < items.length; j++) {
        items[j].addEventListener('click', function (e) {
          _selectedId = e.currentTarget.getAttribute('data-lv-cable');
          renderCablesRegion();
          focusListItem(_selectedId);
          var sel = findCable(_selectedId);
          if (sel && typeof _opts.onSelectCable === 'function') _opts.onSelectCable(sel);
        });
        items[j].addEventListener('keydown', onListKeydown);
      }
    }

    var viewerEl = _containerEl.querySelector('#lv-viewer');
    if (viewerEl) {
      var acts = viewerEl.querySelectorAll('[data-lv-act]');
      for (var k = 0; k < acts.length; k++) {
        acts[k].addEventListener('click', onViewerAction);
      }
    }
  }

  function focusListItem(id) {
    if (!_containerEl || !id) return;
    var el = _containerEl.querySelector('[data-lv-cable="' + String(id).replace(/"/g, '') + '"]');
    if (el && typeof el.focus === 'function') {
      try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
    }
  }

  function onListKeydown(e) {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Home' && e.key !== 'End') return;
    var list = filteredCables();
    if (!list.length) return;
    e.preventDefault();
    var cur = e.currentTarget.getAttribute('data-lv-cable');
    var idx = 0;
    for (var i = 0; i < list.length; i++) {
      if (cableKey(list[i]) === cur) { idx = i; break; }
    }
    if (e.key === 'ArrowDown') idx = Math.min(list.length - 1, idx + 1);
    else if (e.key === 'ArrowUp') idx = Math.max(0, idx - 1);
    else if (e.key === 'Home') idx = 0;
    else idx = list.length - 1;
    _selectedId = cableKey(list[idx]);
    renderCablesRegion();
    focusListItem(_selectedId);
  }

  function onViewerAction(e) {
    var act = e.currentTarget.getAttribute('data-lv-act');
    var target = e.currentTarget.getAttribute('data-lv-target');
    var c = findCable(_selectedId);
    if (act === 'scene' && target && typeof _opts.onJumpScene === 'function') {
      _opts.onJumpScene(target);
    } else if (act === 'graph' && target && typeof _opts.onJumpGraph === 'function') {
      _opts.onJumpGraph(target);
    } else if (act === 'permalink' && c) {
      var key = cableKey(c);
      var btnEl = e.currentTarget;
      if (global.ObservatoryApp && typeof global.ObservatoryApp.copyPermalink === 'function') {
        global.ObservatoryApp.copyPermalink({ mode: 'vault', cable: key });
      } else if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === 'function') {
        var base = global.location ? (global.location.origin + global.location.pathname) : '';
        try { global.navigator.clipboard.writeText(base + '#mode=vault&cable=' + encodeURIComponent(key) + '&lang=' + encodeURIComponent(getLang())); } catch (err) {}
      }
      if (btnEl) {
        var orig = t('copy_permalink');
        btnEl.textContent = t('copied_link');
        setTimeout(function () { if (btnEl) btnEl.textContent = orig; }, 1600);
      }
    } else if (act === 'pin' && c) {
      var item = buildPinItem(c);
      if (typeof _opts.onPinItem === 'function') _opts.onPinItem(item);
      _localPins[item.key] = !_localPins[item.key];
      var viewerEl = _containerEl && _containerEl.querySelector('#lv-viewer');
      if (viewerEl) {
        viewerEl.innerHTML = renderViewerHtml(c);
        var acts = viewerEl.querySelectorAll('[data-lv-act]');
        for (var k = 0; k < acts.length; k++) acts[k].addEventListener('click', onViewerAction);
        var pinBtn = viewerEl.querySelector('[data-lv-act="pin"]');
        if (pinBtn && typeof pinBtn.focus === 'function') pinBtn.focus();
      }
    }
  }

  /* ---------- Section B: secrecy architecture ---------- */

  function renderSecrecySection(data) {
    var rows = Array.isArray(data && data.secrecy_architecture) ? data.secrecy_architecture.filter(Boolean) : [];
    if (!rows.length) return '';
    var L = {
      m: t('lv_col_mechanism'), j: t('lv_col_jurisdiction'), h: t('lv_col_hidden'),
      b: t('lv_col_boundary'), e: t('lv_col_epistemic')
    };
    var body = rows.map(function (r) {
      return (
        '<tr data-secrecy-id="' + esc(r.id || '') + '">' +
          '<td class="lv-td-key" data-label="' + esc(L.m) + '"><span>' + escBidi(r.mechanism || '') + '</span></td>' +
          '<td data-label="' + esc(L.j) + '"><span>' + escBidi(r.jurisdiction || '') + '</span></td>' +
          '<td data-label="' + esc(L.h) + '"><span>' + escBidi(r.what_is_hidden || '') + '</span></td>' +
          '<td data-label="' + esc(L.b) + '"><span>' + escBidi(r.public_boundary || '') + sourcesInline(r.sources) + '</span></td>' +
          '<td data-label="' + esc(L.e) + '"><span>' + epBadge(r.epistemic) + '</span></td>' +
        '</tr>'
      );
    }).join('');
    return (
      '<section class="lv-section" id="lv-sec-secrecy" aria-labelledby="lv-h-secrecy">' +
        '<h3 class="lv-section-title" id="lv-h-secrecy">' + esc(t('vault_secrecy_title')) + '</h3>' +
        '<div class="lv-table-wrap"><table class="lv-table">' +
          '<thead><tr><th scope="col">' + esc(L.m) + '</th><th scope="col">' + esc(L.j) + '</th><th scope="col">' + esc(L.h) + '</th><th scope="col">' + esc(L.b) + '</th><th scope="col">' + esc(L.e) + '</th></tr></thead>' +
          '<tbody>' + body + '</tbody>' +
        '</table></div>' +
      '</section>'
    );
  }

  /* ---------- Section C: stand-down confrontation ---------- */

  function cableLinkButtons(ref) {
    var refs = extractCableRefs(ref);
    return refs.map(function (r) {
      var c = findCable(r);
      var label = c ? (c.code || c.id) : r;
      return '<button type="button" class="lv-cable-link" data-lv-goto-cable="' + esc(c ? cableKey(c) : r) + '"><bdi dir="ltr">' + esc(label) + '</bdi></button>';
    }).join('');
  }

  function renderConfrontationSection(data) {
    var d = (data && data.stand_down_dossier) || null;
    if (!d) return '';
    var threads = toArray(d.circumstantial_threads).filter(Boolean);
    var counters = toArray(d.counter_constraints).filter(Boolean);
    var questions = toArray(d.unresolved_questions).filter(Boolean);

    var threadsHtml = threads.map(function (th) {
      var links = cableLinkButtons(th.cable_ref);
      return (
        '<li class="lv-thread" data-thread-id="' + esc(th.id || '') + '">' +
          '<span class="lv-thread-title">' + escBidi(th.title || '') + '</span>' +
          (th.detail ? '<p class="lv-thread-detail">' + escBidi(th.detail) + '</p>' : '') +
          '<span class="lv-thread-foot">' + links + epBadge(th.epistemic) + '</span>' +
        '</li>'
      );
    }).join('');

    var countersHtml = counters.map(function (cc) {
      return (
        '<li class="lv-thread" data-constraint-id="' + esc(cc.id || '') + '">' +
          '<span class="lv-thread-title">' + escBidi(cc.title || '') + '</span>' +
          (cc.detail ? '<p class="lv-thread-detail">' + escBidi(cc.detail) + '</p>' : '') +
          sourcesInline(cc.sources) +
        '</li>'
      );
    }).join('');

    var questionsHtml = questions.length
      ? '<div class="lv-block">' +
          '<h4 class="lv-section-title" id="lv-h-unresolved">' + esc(t('vault_unresolved_title')) + '</h4>' +
          '<ol class="lv-questions" aria-labelledby="lv-h-unresolved">' +
            questions.map(function (q) {
              var text = typeof q === 'string' ? q : (q.question || '');
              var status = typeof q === 'object' ? (q.status || '') : '';
              return '<li data-question-id="' + esc((q && q.id) || '') + '">' + escBidi(text) + (status ? '<span class="lv-q-status">' + escBidi(status) + '</span>' : '') + '</li>';
            }).join('') +
          '</ol>' +
        '</div>'
      : '';

    return (
      '<section class="lv-section" id="lv-sec-confront" aria-labelledby="lv-h-confront">' +
        '<h3 class="lv-section-title" id="lv-h-confront">' + esc(t('vault_confrontation_title')) + '</h3>' +
        (d.framing_note ? '<p class="lv-framing">' + esc(d.framing_note) + '</p>' : '') +
        '<div class="lv-confront">' +
          '<div class="lv-col" data-col="threads">' +
            '<h4 class="lv-col-head">' + esc(t('vault_circumstantial_col')) + ' <span class="lv-count" dir="ltr">(' + threads.length + ')</span></h4>' +
            '<ul class="lv-thread-list">' + threadsHtml + '</ul>' +
          '</div>' +
          '<div class="lv-col" data-col="counter">' +
            '<h4 class="lv-col-head">' + esc(t('vault_counter_col')) + ' <span class="lv-count" dir="ltr">(' + counters.length + ')</span></h4>' +
            '<ul class="lv-thread-list">' + countersHtml + '</ul>' +
          '</div>' +
        '</div>' +
        questionsHtml +
      '</section>'
    );
  }

  /* ---------- Section D: defense audit + outposts ---------- */

  function renderDefenseSection(data) {
    var layers = Array.isArray(data && data.defense_failure_layers) ? data.defense_failure_layers.filter(Boolean) : [];
    var outposts = Array.isArray(data && data.outposts_ledger) ? data.outposts_ledger.filter(Boolean) : [];
    if (!layers.length && !outposts.length) return '';

    var html = '';
    if (layers.length) {
      var L = { l: t('lv_col_layer'), p: t('lv_col_pre'), o: t('lv_col_outcome'), f: t('lv_col_failure'), e: t('lv_col_epistemic') };
      html +=
        '<section class="lv-section" id="lv-sec-defense" aria-labelledby="lv-h-defense">' +
          '<h3 class="lv-section-title" id="lv-h-defense">' + esc(t('vault_defense_audit_title')) + '</h3>' +
          '<div class="lv-table-wrap"><table class="lv-table">' +
            '<thead><tr><th scope="col">' + esc(L.l) + '</th><th scope="col">' + esc(L.p) + '</th><th scope="col">' + esc(L.o) + '</th><th scope="col">' + esc(L.f) + '</th><th scope="col">' + esc(L.e) + '</th></tr></thead>' +
            '<tbody>' +
              layers.map(function (r) {
                return (
                  '<tr data-layer-id="' + esc(r.id || '') + '">' +
                    '<td class="lv-td-key" data-label="' + esc(L.l) + '"><span>' + escBidi(r.layer || '') + '</span></td>' +
                    '<td data-label="' + esc(L.p) + '"><span>' + escBidi(r.pre_oct7_posture || '') + '</span></td>' +
                    '<td data-label="' + esc(L.o) + '"><span>' + escBidi(r.oct7_outcome || '') + '</span></td>' +
                    '<td data-label="' + esc(L.f) + '"><span>' + escBidi(r.failure_mechanism || '') + sourcesInline(r.sources) + '</span></td>' +
                    '<td data-label="' + esc(L.e) + '"><span>' + epBadge(r.epistemic) + '</span></td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table></div>' +
        '</section>';
    }

    if (outposts.length) {
      var O = { o: t('lv_col_outpost'), u: t('lv_col_unit'), w: t('lv_col_window'), ev: t('lv_col_event'), e: t('lv_col_epistemic') };
      html +=
        '<section class="lv-section" id="lv-sec-outposts" aria-labelledby="lv-h-outposts">' +
          '<h3 class="lv-section-title" id="lv-h-outposts">' + esc(t('vault_outposts_title')) + '</h3>' +
          '<div class="lv-table-wrap"><table class="lv-table">' +
            '<thead><tr><th scope="col">' + esc(O.o) + '</th><th scope="col">' + esc(O.u) + '</th><th scope="col">' + esc(O.w) + '</th><th scope="col">' + esc(O.ev) + '</th><th scope="col">' + esc(O.e) + '</th></tr></thead>' +
            '<tbody>' +
              outposts.map(function (r) {
                return (
                  '<tr data-outpost-id="' + esc(r.id || '') + '">' +
                    '<td class="lv-td-key" data-label="' + esc(O.o) + '"><span>' + escBidi(r.outpost || '') + '</span></td>' +
                    '<td data-label="' + esc(O.u) + '"><span>' + escBidi(r.unit_force || '') + '</span></td>' +
                    '<td data-label="' + esc(O.w) + '">' + renderDateBidi(r.time_window || '', 'lv-mono') + '</td>' +
                    '<td data-label="' + esc(O.ev) + '"><span>' + escBidi(r.event_outcome || '') + sourcesInline(r.sources) + '</span></td>' +
                    '<td data-label="' + esc(O.e) + '"><span>' + epBadge(r.epistemic) + '</span></td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table></div>' +
        '</section>';
    }
    return html;
  }

  /* ---------- Section E: contradictions & debunking ---------- */

  function renderContradictionsSection(data) {
    var cd = (data && data.contradictions_and_debunking) || null;
    if (!cd) return '';
    var contradictions = Array.isArray(cd.official_contradictions) ? cd.official_contradictions.filter(Boolean) : [];
    var debunking = Array.isArray(cd.debunking_matrix) ? cd.debunking_matrix.filter(Boolean) : [];
    if (!contradictions.length && !debunking.length) return '';

    var html = '';
    if (contradictions.length) {
      var C = {
        t: t('lv_col_topic'),
        o: t('lv_col_official_stmt'),
        r: t('lv_col_contradicting'),
        e: t('lv_col_epistemic')
      };
      html +=
        '<section class="lv-section" id="lv-sec-contradictions" aria-labelledby="lv-h-contradictions">' +
          '<h3 class="lv-section-title" id="lv-h-contradictions">' + esc(t('vault_contradictions_title')) + '</h3>' +
          (cd.subtitle ? '<p class="lv-framing">' + escBidi(cd.subtitle) + '</p>' : '') +
          '<div class="lv-table-wrap"><table class="lv-table">' +
            '<thead><tr><th scope="col">' + esc(C.t) + '</th><th scope="col">' + esc(C.o) + '</th><th scope="col">' + esc(C.r) + '</th><th scope="col">' + esc(C.e) + '</th></tr></thead>' +
            '<tbody>' +
              contradictions.map(function (item) {
                return (
                  '<tr data-contradiction-id="' + esc(item.id || '') + '">' +
                    '<td class="lv-td-key" data-label="' + esc(C.t) + '"><span>' + escBidi(item.topic || '') + '</span></td>' +
                    '<td data-label="' + esc(C.o) + '"><span>' + escBidi(item.official_statement || '') + '</span></td>' +
                    '<td data-label="' + esc(C.r) + '"><span>' + escBidi(item.contradicting_record || '') + sourcesInline(item.source || item.sources) + '</span></td>' +
                    '<td data-label="' + esc(C.e) + '"><span>' + epBadge(item.epistemic) + '</span></td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table></div>' +
        '</section>';
    }

    if (debunking.length) {
      var D = {
        t: t('lv_col_topic'),
        v: t('lv_col_verdict'),
        c: t('lv_col_claim'),
        r: t('lv_col_rebuttal')
      };
      html +=
        '<section class="lv-section" id="lv-sec-debunking" aria-labelledby="lv-h-debunking">' +
          '<h3 class="lv-section-title" id="lv-h-debunking">' + esc(t('vault_debunking_title')) + '</h3>' +
          '<div class="lv-table-wrap"><table class="lv-table">' +
            '<thead><tr><th scope="col">' + esc(D.t) + '</th><th scope="col">' + esc(D.v) + '</th><th scope="col">' + esc(D.c) + '</th><th scope="col">' + esc(D.r) + '</th></tr></thead>' +
            '<tbody>' +
              debunking.map(function (item) {
                return (
                  '<tr data-debunk-id="' + esc(item.id || '') + '">' +
                    '<td class="lv-td-key" data-label="' + esc(D.t) + '"><span>' + escBidi(item.topic || '') + '</span></td>' +
                    '<td data-label="' + esc(D.v) + '"><span>' + verdictBadge(item.verdict_status, item.verdict_label) + '</span></td>' +
                    '<td data-label="' + esc(D.c) + '"><span>' + escBidi(item.claim || '') + '</span></td>' +
                    '<td data-label="' + esc(D.r) + '"><span>' + escBidi(item.verified_record_and_rebuttal || '') + sourcesInline(item.source || item.sources) + '</span></td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table></div>' +
        '</section>';
    }
    return html;
  }

  /* ---------- render ---------- */

  function render() {
    if (!_containerEl) return;
    injectStyles();
    var st = getStateSafe();
    if (Array.isArray(st.provenanceFilter)) {
      var sig = st.provenanceFilter.join(',');
      if (sig !== _lastStateProvSig) {
        _lastStateProvSig = sig;
        _provenanceFilter = normalizeProvenanceList(st.provenanceFilter);
      }
    }
    var data = getDataSafe();
    var prevSearch = _containerEl.querySelector('#lv-search');
    var hadFocus = !!(prevSearch && document.activeElement === prevSearch);

    _containerEl.innerHTML =
      '<div class="lv-shell">' +
        '<header class="lv-head">' +
          '<h2 class="lv-title">' + esc(t('vault_title')) + '</h2>' +
          '<p class="lv-subtitle">' + esc(t('vault_subtitle')) + '</p>' +
        '</header>' +
        '<section class="lv-section" id="lv-sec-cables" aria-labelledby="lv-h-cables">' +
          '<h3 class="lv-section-title" id="lv-h-cables">' + esc(t('lv_section_cables')) + '</h3>' +
          '<div class="lv-toolbar">' +
            '<div class="lv-filters" id="lv-filters" role="group" aria-label="' + esc(t('lv_section_cables')) + '"></div>' +
            '<div class="lv-controls">' +
              '<input type="search" class="lv-search" id="lv-search" value="' + esc(_query) + '" placeholder="' + esc(t('vault_search_placeholder')) + '" aria-label="' + esc(t('vault_search_placeholder')) + '"/>' +
              '<span class="lv-count" id="lv-count" dir="auto"></span>' +
            '</div>' +
          '</div>' +
          '<div class="lv-split">' +
            '<ul class="lv-list" id="lv-list" aria-label="' + esc(t('lv_section_cables')) + '"></ul>' +
            '<div class="lv-viewer" id="lv-viewer"></div>' +
          '</div>' +
        '</section>' +
        renderSecrecySection(data) +
        renderConfrontationSection(data) +
        renderContradictionsSection(data) +
        renderDefenseSection(data) +
      '</div>';

    var searchEl = _containerEl.querySelector('#lv-search');
    if (searchEl) {
      searchEl.addEventListener('input', function (e) {
        _query = e.target.value || '';
        renderCablesRegion();
      });
      if (hadFocus) searchEl.focus();
    }

    var gotoBtns = _containerEl.querySelectorAll('[data-lv-goto-cable]');
    for (var i = 0; i < gotoBtns.length; i++) {
      gotoBtns[i].addEventListener('click', function (e) {
        selectCable(e.currentTarget.getAttribute('data-lv-goto-cable'), { scroll: true });
      });
    }

    renderCablesRegion();
  }

  function isHidden(el) {
    if (!el) return true;
    if (typeof el.getClientRects === 'function' && el.getClientRects().length === 0) return true;
    return false;
  }

  function selectCable(cableId, callOpts) {
    var c = findCable(cableId);
    if (!c) return null;
    var o = callOpts || {};
    var key = cableKey(c);
    var visible = filteredCables().some(function (x) { return cableKey(x) === key; });
    if (!visible) {
      _category = 'all';
      _query = '';
      _provenanceFilter = null;
      _lastStateProvSig = '';
      var searchEl = _containerEl && _containerEl.querySelector('#lv-search');
      if (searchEl) searchEl.value = '';
    }
    _selectedId = key;
    if (!_containerEl) return c;
    if (!_containerEl.querySelector('#lv-list')) render();
    else renderCablesRegion();
    if (!o.silent && typeof _opts.onSelectCable === 'function') _opts.onSelectCable(c);

    if (o.scroll !== false) {
      var target = _containerEl.querySelector('#lv-sec-cables');
      if (target && !isHidden(target) && typeof target.scrollIntoView === 'function') {
        try {
          target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        } catch (err) {
          target.scrollIntoView(true);
        }
      }
      focusListItem(key);
    }
    return c;
  }

  function setProvenanceFilter(tagsArray) {
    _provenanceFilter = normalizeProvenanceList(tagsArray);
    _lastStateProvSig = _provenanceFilter ? _provenanceFilter.join(',') : '';
    if (!_containerEl) return;
    if (_containerEl.querySelector('#lv-list')) renderCablesRegion();
    else render();
  }

  function init(containerEl, opts) {
    _containerEl = resolveEl(containerEl);
    _opts = opts || {};
    _selectedId = null;
    _category = 'all';
    _query = '';
    _provenanceFilter = null;
    _lastStateProvSig = '';
    _localPins = {};
    var st = getStateSafe();
    if (st && st.activeCableId) {
      _selectedId = st.activeCableId;
    }
    if (Array.isArray(st.provenanceFilter)) {
      _provenanceFilter = normalizeProvenanceList(st.provenanceFilter);
      _lastStateProvSig = st.provenanceFilter.join(',');
    }
    render();
  }

  function destroy() {
    if (_containerEl) _containerEl.innerHTML = '';
    _containerEl = null;
    _selectedId = null;
    _provenanceFilter = null;
  }

  global.LeaksVault = {
    init: init,
    render: render,
    selectCable: selectCable,
    openCable: selectCable,
    setProvenanceFilter: setProvenanceFilter,
    getProvenanceFilter: function () { return _provenanceFilter ? _provenanceFilter.slice() : null; },
    getSelectedCable: function () { return findCable(_selectedId); },
    destroy: destroy
  };
})(window);
