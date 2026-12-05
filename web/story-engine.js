/* ==========================================================================
   story-engine.js — V2 NYT-Style Sticky-3D Scrollytelling & Transport Engine
   4 Stages / 15 Analytical Steps + Live Analytical HUD + Glitch-Free Scroll/Play
   Exposes window.StoryEngine
   ========================================================================== */

(function (global) {
  'use strict';

  var STYLE_ID = 'story-engine-v2-editorial-css';
  var DEFAULT_DURATION_MS = 11000;
  var SCROLL_LOCK_MS = 1200;

  var FALLBACK_I18N = {
    ar: {
      story_play: 'تشغيل',
      story_pause: 'إيقاف مؤقت',
      story_prev: 'السابق',
      story_next: 'التالي',
      story_free_explore: 'استكشاف حر 3D',
      story_resume_guided: 'العودة للسرد',
      story_sources_title: 'المصادر الأولية المرتبطة',
      story_pov_note: 'قراءة عدسة التفسير',
      story_act_prefix: 'المرحلة',
      stage_label: 'المرحلة',
      story_scroll_hint: 'مرّر للأسفل للتقدم عبر التحليل أو اضغط تشغيل',
      story_step_of: 'من',
      story_open_graph: 'فتح شبكة الأدلة وعدسة الآراء',
      story_open_vault: 'فتح أرشيف التسريبات ومواجهة فرضية التراخي',
      forensic_force: 'القوات والانتشار',
      forensic_decision: 'فجوة القرار',
      forensic_cable: 'البرقية المرجعية',
      story_hook_label: 'سؤال التحقيق',
      dive_open_cable: 'فتح البرقية',
      dive_inspect_model: 'فحص النموذج الهندسي',
      dive_test_3d: 'اختبار السيناريو ثلاثي الأبعاد',
      copy_permalink: 'نسخ الرابط',
      copied_link: 'تم النسخ',
      story_no_data: 'بيانات المراحل السردية غير محملة بعد.',
      story_no_sources: 'لا توجد مصادر محددة لهذه الخطوة.',
      hud_troops: 'القوات على الحدود',
      hud_c4i: 'حالة القيادة C4I',
      hud_breaches: 'ثغرات السياج',
      hud_attackers: 'القوة المهاجمة',
      legend_coverage: 'تغطية الحساسات',
      legend_soldier_gap: 'فجوة الجنود',
      legend_hamas_flow: 'مسار الاقتحام',
      legend_ambush: 'كمائن طريق 232',
      pov_label: 'عدسة التفسير',
      pov_neutral: 'العرض المحايد',
      pov_conceptzia: 'الكونسيبتسيا',
      pov_tech_neglect: 'الإهمال التكنولوجي',
      pov_anomalies: 'الشواذ والمساءلة',
      pov_switch_hint: 'بدّل عدسة التفسير من الشريط العلوي',
      badge_official: 'موثق رسمياً',
      badge_investigative: 'استقصائي',
      badge_disputed: 'متباين',
      badge_undisclosed: 'غير مفصح عنه',
      badge_counterfactual: 'تحليل مقارن'
    },
    he: {
      story_play: 'ניגון',
      story_pause: 'השהיה',
      story_prev: 'הקודם',
      story_next: 'הבא',
      story_free_explore: 'חקר חופשי 3D',
      story_resume_guided: 'חזרה לנרטיב',
      story_sources_title: 'מקורות ראשוניים מקושרים',
      story_pov_note: 'קריאת עדשת הפרשנות',
      story_act_prefix: 'שלב',
      stage_label: 'שלב',
      story_scroll_hint: 'גללו למטה להתקדמות בניתוח או לחצו ניגון',
      story_step_of: 'מתוך',
      story_open_graph: 'פתיחת גרף הראיות ועדשות הפרשנות',
      story_open_vault: 'פתיחת ארכיון ההדלפות ועימות ההשערות',
      forensic_force: 'פריסת כוחות',
      forensic_decision: 'פער החלטה',
      forensic_cable: 'מברק מקור',
      story_hook_label: 'שאלת החקירה',
      dive_open_cable: 'פתיחת מברק',
      dive_inspect_model: 'בדיקת דגם הנדסי',
      dive_test_3d: 'בדיקת תרחיש 3D',
      copy_permalink: 'העתקת קישור',
      copied_link: 'הקישור הועתק',
      story_no_data: 'נתוני שלבי הנרטיב טרם נטענו.',
      story_no_sources: 'אין מקורות מקושרים לשלב זה.',
      hud_troops: 'סד״כ בגבול',
      hud_c4i: 'כשירות שו״ב C4I',
      hud_breaches: 'פרצות בגדר',
      hud_attackers: 'כוח תוקף',
      legend_coverage: 'כיסוי חיישנים',
      legend_soldier_gap: 'פער כוח אדם',
      legend_hamas_flow: 'נתיב חדירה',
      legend_ambush: 'מארבי ציר 232',
      pov_label: 'עדשת פרשנות',
      pov_neutral: 'תצוגה ניטרלית',
      pov_conceptzia: 'הקונספציה',
      pov_tech_neglect: 'הזנחה טכנולוגית',
      pov_anomalies: 'אנומליות ואחריותיות',
      pov_switch_hint: 'החלף עדשת פרשנות בסרגל העליון',
      badge_official: 'מתועד רשמית',
      badge_investigative: 'תחקירי',
      badge_disputed: 'שנוי במחלוקת',
      badge_undisclosed: 'לא נחשף',
      badge_counterfactual: 'ניתוח השוואתי'
    },
    en: {
      story_play: 'Play',
      story_pause: 'Pause',
      story_prev: 'Previous',
      story_next: 'Next',
      story_free_explore: 'Explore 3D',
      story_resume_guided: 'Resume Story',
      story_sources_title: 'Linked Primary Sources',
      story_pov_note: 'POV Lens Interpretation',
      story_act_prefix: 'Stage',
      stage_label: 'Stage',
      story_scroll_hint: 'Scroll down to step through the analysis or press Play',
      story_step_of: 'of',
      story_open_graph: 'Open Evidence Graph & POV Lenses',
      story_open_vault: 'Open Leaks Vault & Stand-Down Dossier',
      forensic_force: 'Force Posture',
      forensic_decision: 'Decision Gap',
      forensic_cable: 'Source Cable',
      story_hook_label: 'Investigation Question',
      dive_open_cable: 'Open Cable',
      dive_inspect_model: 'Inspect Model',
      dive_test_3d: 'Test 3D Scenario',
      copy_permalink: 'Copy Permalink',
      copied_link: 'Link Copied',
      story_no_data: 'Story stages dataset is not loaded.',
      story_no_sources: 'No specific linked sources for this step.',
      hud_troops: 'Border Troops',
      hud_c4i: 'C4I Status',
      hud_breaches: 'Fence Breaches',
      hud_attackers: 'Attacking Force',
      legend_coverage: 'Sensor Coverage',
      legend_soldier_gap: 'Soldier Gap',
      legend_hamas_flow: 'Assault Flow',
      legend_ambush: 'Route 232 Ambush',
      pov_label: 'POV Lens',
      pov_neutral: 'Neutral Record',
      pov_conceptzia: 'Conceptzia',
      pov_tech_neglect: 'Tech Neglect',
      pov_anomalies: 'Anomalies & Accountability',
      pov_switch_hint: 'Switch POV lens in top bar',
      badge_official: 'Officially Documented',
      badge_investigative: 'Investigative',
      badge_disputed: 'Disputed',
      badge_undisclosed: 'Undisclosed',
      badge_counterfactual: 'Counterfactual'
    }
  };

  var POV_ORDER = [
    { id: 'neutral', key: 'pov_neutral' },
    { id: 'conceptzia', key: 'pov_conceptzia' },
    { id: 'tech_neglect', key: 'pov_tech_neglect' },
    { id: 'anomalies_accountability', key: 'pov_anomalies' }
  ];

  var _stepsEl = null;
  var _hudEl = null;
  var _transportEl = null;
  var _opts = {};

  var _currentSceneId = null;
  var _lastStateSceneId = null;
  var _renderedStepsSig = null;
  var _renderedTransportSig = null;

  var _playing = false;
  var _rafId = null;
  var _stepTimeoutId = null;
  var _stepStartedAt = 0;

  var _observer = null;
  var _programmaticScrollUntil = 0;
  var _scrollLockTimer = null;
  var _openDetails = {};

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

  function copyPermalinkUrl(sceneId, btnEl) {
    if (global.ObservatoryApp && typeof global.ObservatoryApp.copyPermalink === 'function') {
      global.ObservatoryApp.copyPermalink({ mode: 'story', scene: sceneId });
    } else if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === 'function') {
      var base = (global.location ? (global.location.origin + global.location.pathname) : '');
      var url = base + '#mode=story&scene=' + encodeURIComponent(sceneId) + '&lang=' + encodeURIComponent(getLang());
      try { global.navigator.clipboard.writeText(url); } catch (err) {}
    }
    if (btnEl) {
      var orig = t('copy_permalink');
      btnEl.textContent = t('copied_link');
      setTimeout(function () { if (btnEl) btnEl.textContent = orig; }, 1600);
    }
  }

  function prefersReducedMotion() {
    return !!(
      global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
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

  function normalizePov(pov) {
    if (!pov || pov === 'all' || pov === 'neutral') return 'neutral';
    if (pov === 'conceptzia' || pov === 'tech_neglect' || pov === 'anomalies_accountability') {
      return pov;
    }
    return 'neutral';
  }

  function getActivePov() {
    var st = getStateSafe();
    return normalizePov(st.pov || st.povLens);
  }

  function povLabel(povId) {
    for (var i = 0; i < POV_ORDER.length; i++) {
      if (POV_ORDER[i].id === povId) return t(POV_ORDER[i].key);
    }
    return t('pov_neutral');
  }

  function normalizeEpistemic(ep) {
    if (ep === 'official' || ep === 'investigative' || ep === 'disputed' || ep === 'undisclosed' || ep === 'counterfactual') {
      return ep;
    }
    return 'official';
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

  function getActsAndScenes() {
    var data = getDataSafe();
    var acts = Array.isArray(data && data.story_acts) ? data.story_acts : [];
    var flat = [];
    for (var i = 0; i < acts.length; i++) {
      var act = acts[i];
      var scList = Array.isArray(act && act.scenes) ? act.scenes : [];
      for (var j = 0; j < scList.length; j++) {
        var sc = scList[j];
        if (!sc) continue;
        flat.push({
          raw: sc,
          act: act,
          actIndex: i,
          sceneInActIndex: j,
          flatIndex: flat.length
        });
      }
    }
    return { acts: acts, flat: flat, data: data };
  }

  function resolveCurrentEntry(flat) {
    if (!flat.length) return null;
    var st = getStateSafe();
    var stSceneId = st.activeSceneId || st.sceneId || st.storySceneId || st.scene || null;
    var requestedId = _currentSceneId;
    if (stSceneId && stSceneId !== _lastStateSceneId) {
      _lastStateSceneId = stSceneId;
      requestedId = stSceneId;
    } else if (!requestedId) {
      requestedId = stSceneId;
    }
    if (requestedId) {
      for (var i = 0; i < flat.length; i++) {
        if (flat[i].raw.id === requestedId) {
          _currentSceneId = flat[i].raw.id;
          return flat[i];
        }
      }
    }
    _currentSceneId = flat[0].raw.id;
    return flat[0];
  }

  function findEntryById(flat, sceneId) {
    if (!sceneId) return null;
    for (var i = 0; i < flat.length; i++) {
      if (flat[i].raw.id === sceneId) return flat[i];
    }
    return null;
  }

  function buildSignature(info) {
    var lang = getLang();
    var parts = [lang, String(info.acts.length), String(info.flat.length)];
    for (var i = 0; i < info.acts.length; i++) {
      var a = info.acts[i];
      parts.push((a.id || i) + ':' + (a.title || ''));
    }
    for (var j = 0; j < info.flat.length; j++) {
      var s = info.flat[j].raw;
      parts.push((s.id || j) + ':' + (s.title || ''));
    }
    return parts.join('|');
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      '.se-steps-wrap { display: flex; flex-direction: column; gap: 0; color: var(--text-primary, #E8E4DD); min-width: 0; max-width: 100%; }',
      '.se-stage-banner { padding: 18px 0 14px; border-bottom: 1px solid var(--hairline-strong, rgba(232,228,221,0.22)); }',
      '.se-stage-banner-kicker { font-size: 0.82rem; font-weight: 700; color: var(--c-investigative, #38bdf8); margin-bottom: 4px; }',
      '.se-stage-banner-title { margin: 0 0 4px; font-size: clamp(1.05rem, 1.3vw, 1.25rem); font-weight: 700; color: var(--text-primary, #E8E4DD); text-wrap: balance; }',
      '.se-stage-banner-sub { margin: 0; max-width: 65ch; font-size: 0.86rem; color: var(--text-secondary, #A39E96); line-height: 1.5; }',
      '.se-step { display: flex; flex-direction: column; gap: 14px; padding: 26px 0; padding-inline-start: 16px; border-bottom: 1px solid var(--hairline, rgba(232,228,221,0.14)); border-inline-start: 2px solid transparent; opacity: 0.62; transition: opacity 160ms ease, border-color 160ms ease; min-width: 0; max-width: 100%; scroll-margin-top: 72px; }',
      '.se-step.is-active { opacity: 1; border-inline-start-color: var(--accent, var(--text-primary, #E8E4DD)); }',
      '@media (min-width: 980px) { .se-step { min-height: 54vh; justify-content: center; } }',
      '.se-step-meta { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 12px; font-size: 0.82rem; color: var(--text-secondary, #A39E96); }',
      '.se-step-kicker { font-weight: 600; color: var(--text-secondary, #A39E96); }',
      '.se-step-nums { display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-mono, monospace); font-variant-numeric: tabular-nums; font-size: 0.8rem; }',
      '.se-time-badge { color: var(--c-investigative, #38bdf8); font-weight: 600; }',
      '.se-step-title { margin: 0; font-size: clamp(1.12rem, 1.45vw, 1.42rem); line-height: 1.32; font-weight: 700; color: var(--text-primary, #E8E4DD); text-wrap: balance; }',
      '.se-narrative { max-width: 65ch; font-size: 0.98rem; line-height: 1.68; color: var(--text-primary, #E8E4DD); }',
      '.se-narrative p { margin: 0 0 10px; }',
      '.se-narrative p:last-child { margin-bottom: 0; }',
      '.se-scroll-hint { margin: 0; font-size: 0.8rem; color: var(--text-secondary, #A39E96); font-style: italic; }',
      '.se-metrics-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px 12px; padding: 10px 0; border-top: 1px solid var(--hairline, rgba(232,228,221,0.12)); border-bottom: 1px solid var(--hairline, rgba(232,228,221,0.12)); max-width: 65ch; }',
      '.se-metric-chip { display: flex; flex-direction: column; gap: 2px; padding-inline-start: 9px; border-inline-start: 2px solid var(--hairline-strong, rgba(232,228,221,0.3)); min-width: 0; }',
      '.se-metric-chip[data-tone="good"] { border-inline-start-color: var(--c-official, #10b981); }',
      '.se-metric-chip[data-tone="warn"] { border-inline-start-color: var(--c-disputed, #f59e0b); }',
      '.se-metric-chip[data-tone="danger"] { border-inline-start-color: var(--c-alert, #ef4444); }',
      '.se-metric-val { font-family: var(--font-sans, inherit); font-variant-numeric: tabular-nums; font-size: 1.04rem; font-weight: 600; color: var(--text-primary, #E8E4DD); line-height: 1.25; overflow-wrap: anywhere; }',
      'html[lang="en"] .se-metric-val, html[lang="en"] .se-hud-val { letter-spacing: -0.01em; }',
      '.se-metric-chip[data-tone="good"] .se-metric-val { color: var(--c-official, #10b981); }',
      '.se-metric-chip[data-tone="warn"] .se-metric-val { color: var(--c-disputed, #f59e0b); }',
      '.se-metric-chip[data-tone="danger"] .se-metric-val { color: var(--c-alert, #ef4444); }',
      '.se-metric-lbl { font-size: 0.76rem; color: var(--text-secondary, #A39E96); line-height: 1.3; }',
      '.se-forensic-strip { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px; max-width: 65ch; padding: 7px 0; padding-inline-start: 10px; border-inline-start: 2px solid var(--c-investigative, #38bdf8); border-bottom: 1px solid var(--hairline, rgba(232,228,221,0.12)); font-size: 0.78rem; line-height: 1.42; min-width: 0; }',
      '.se-forensic-item { display: inline-flex; flex-wrap: wrap; align-items: baseline; gap: 4px; min-width: 0; }',
      '.se-forensic-lbl { color: var(--text-secondary, #A39E96); font-weight: 600; white-space: nowrap; }',
      '.se-forensic-val { color: var(--text-primary, #E8E4DD); overflow-wrap: anywhere; }',
      '.se-cable-btn { appearance: none; display: inline-flex; align-items: center; gap: 4px; padding: 1px 7px; height: 22px; border: 1px solid var(--hairline-strong, rgba(232,228,221,0.34)); border-radius: 2px; background: transparent; color: var(--c-investigative-text, #7dd3fc); font-family: var(--font-mono, monospace); font-size: 0.74rem; font-weight: 600; cursor: pointer; white-space: nowrap; transition: border-color 140ms ease, background-color 140ms ease; }',
      '.se-hook-block { max-width: 65ch; padding: 8px 0 8px; padding-inline-start: 11px; border-inline-start: 2px solid var(--accent, #D88A60); display: flex; flex-direction: column; gap: 3px; }',
      '.se-hook-label { font-size: 0.72rem; font-weight: 700; color: var(--accent, #D88A60); }',
      '.se-hook-text { margin: 0; font-family: var(--font-serif, Georgia, serif); font-size: 0.94rem; line-height: 1.54; color: var(--text-primary, #E8E4DD); }',
      '.se-dive-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; max-width: 65ch; }',
      '.se-dive-btn { appearance: none; display: inline-flex; align-items: center; gap: 5px; min-height: 26px; max-width: 100%; padding: 3px 9px; border: 1px solid var(--hairline-strong, rgba(232,228,221,0.28)); border-radius: 2px; background: transparent; color: var(--text-primary, #E8E4DD); font-family: inherit; font-size: 0.76rem; font-weight: 600; cursor: pointer; text-align: start; transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease; }',
      '.se-dive-btn[data-se-dive-type="cable"] { color: var(--c-investigative-text, #7dd3fc); }',
      '.se-dive-btn[data-se-dive-type="scenario"] { color: var(--c-disputed-text, #fcd34d); }',
      '.se-permalink-btn { appearance: none; display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 8px; border: 1px solid var(--hairline, rgba(232,228,221,0.2)); border-radius: 2px; background: transparent; color: var(--text-secondary, #A39E96); font-family: inherit; font-size: 0.72rem; font-weight: 600; cursor: pointer; white-space: nowrap; transition: border-color 140ms ease, color 140ms ease, background-color 140ms ease; }',
      '.se-pov-section { display: flex; flex-direction: column; gap: 6px; max-width: 65ch; }',
      '.se-pov-header { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 10px; }',
      '.se-pov-title { font-size: 0.78rem; font-weight: 600; color: var(--text-secondary, #A39E96); }',
      '.se-pov-active-name { color: var(--text-primary, #E8E4DD); font-weight: 700; }',
      '.se-pov-hint { font-size: 0.72rem; color: var(--text-muted, var(--text-secondary, #A39E96)); }',
      '.se-pov-note { margin: 0; padding-inline-start: 10px; border-inline-start: 2px solid var(--hairline-strong, rgba(232,228,221,0.34)); font-size: 0.88rem; line-height: 1.58; color: var(--text-secondary, #A39E96); }',
      '.se-pov-note[data-pov="conceptzia"] { border-inline-start-color: var(--c-official, #10b981); }',
      '.se-pov-note[data-pov="tech_neglect"] { border-inline-start-color: var(--c-investigative, #38bdf8); }',
      '.se-pov-note[data-pov="anomalies_accountability"] { border-inline-start-color: var(--c-disputed, #f59e0b); }',
      '.se-sources-details { padding-top: 6px; max-width: 65ch; }',
      '.se-sources-summary { cursor: pointer; font-size: 0.82rem; font-weight: 600; color: var(--text-secondary, #A39E96); list-style-position: outside; padding: 2px 0; }',
      '.se-sources-list { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 8px; }',
      '.se-source-chip { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; padding: 4px 9px; border: 1px solid var(--hairline, rgba(232,228,221,0.18)); border-radius: 2px; background: transparent; color: var(--text-primary, #E8E4DD); font-family: inherit; font-size: 0.78rem; line-height: 1.35; text-align: start; cursor: pointer; transition: border-color 140ms ease, background-color 140ms ease; }',
      '.se-ep-dot { width: 8px; height: 8px; border-radius: 1px; flex: 0 0 8px; }',
      '.se-ep-dot[data-ep="official"] { background-color: var(--c-official, #10b981); }',
      '.se-ep-dot[data-ep="investigative"] { background-color: var(--c-investigative, #38bdf8); }',
      '.se-ep-dot[data-ep="disputed"] { background-color: var(--c-disputed, #f59e0b); }',
      '.se-ep-dot[data-ep="undisclosed"] { background-color: var(--c-undisclosed, #94a3b8); }',
      '.se-ep-dot[data-ep="counterfactual"] { background-color: var(--c-counterfactual, #a78bfa); }',
      '.se-ep-tag { font-size: 0.72rem; color: var(--text-secondary, #A39E96); white-space: nowrap; }',
      '.se-source-label { overflow-wrap: anywhere; }',
      '.se-open-graph-wrap { display: flex; flex-wrap: wrap; gap: 8px; padding-top: 6px; }',
      '.se-open-graph-btn { appearance: none; display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border: 1px solid var(--text-primary, #E8E4DD); border-radius: 2px; background: var(--text-primary, #E8E4DD); color: var(--bg-base, #151412); font-family: inherit; font-size: 0.86rem; font-weight: 700; cursor: pointer; transition: opacity 140ms ease; }',
      '.se-open-vault-btn { appearance: none; display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border: 1px solid var(--hairline-strong, rgba(232,228,221,0.36)); border-radius: 2px; background: transparent; color: var(--text-primary, #E8E4DD); font-family: inherit; font-size: 0.86rem; font-weight: 700; cursor: pointer; transition: border-color 140ms ease, background-color 140ms ease; }',
      '.se-hud { display: flex; flex-direction: row; align-items: center; justify-content: space-between; gap: 10px; padding: 5px 12px; min-height: 42px; border-bottom: 1px solid var(--hairline, rgba(232,228,221,0.14)); background: var(--bg-surface, #1e1c19); color: var(--text-primary, #E8E4DD); min-width: 0; max-width: 100%; }',
      '.se-hud-grid { flex: 1 1 auto; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px 10px; min-width: 0; }',
      '.se-hud-cell { display: flex; flex-direction: column; gap: 1px; padding-inline-end: 8px; border-inline-end: 1px solid var(--hairline, rgba(232,228,221,0.12)); min-width: 0; }',
      '.se-hud-cell:last-child { border-inline-end: none; padding-inline-end: 0; }',
      '.se-hud-lbl { font-size: 0.68rem; line-height: 1.15; color: var(--text-secondary, #A39E96); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
      '.se-hud-val { font-family: var(--font-sans, inherit); font-variant-numeric: tabular-nums; font-size: 0.82rem; font-weight: 600; color: var(--text-primary, #E8E4DD); line-height: 1.2; white-space: normal; overflow-wrap: break-word; unicode-bidi: plaintext; }',
      '.se-hud[data-stage="assault"] .se-hud-cell[data-hud-key="breaches"] .se-hud-val, .se-hud[data-stage="assault"] .se-hud-cell[data-hud-key="attackers"] .se-hud-val { color: var(--c-alert, #ef4444); }',
      '.se-hud[data-stage="gaps"] .se-hud-cell[data-hud-key="troops"] .se-hud-val { color: var(--c-disputed, #f59e0b); }',
      '.se-hud-legend { display: flex; flex-wrap: nowrap; align-items: center; gap: 8px; flex: 0 0 auto; padding-inline-start: 8px; border-inline-start: 1px solid var(--hairline, rgba(232,228,221,0.12)); font-size: 0.7rem; color: var(--text-secondary, #A39E96); }',
      '.se-legend-item { display: inline-flex; align-items: center; gap: 4px; opacity: 0.45; white-space: nowrap; }',
      '.se-legend-item.is-active { opacity: 1; color: var(--text-primary, #E8E4DD); font-weight: 600; }',
      '.se-legend-sq { width: 7px; height: 7px; border-radius: 1px; flex: 0 0 7px; }',
      '@media (max-width: 1480px) { .se-legend-item:not(.is-active) { display: none; } }',
      '@media (max-width: 1120px) { .se-hud-legend { display: none; } }',
      '.se-transport-wrap { position: relative; display: flex; flex-direction: column; container-type: inline-size; background: var(--bg-surface, #1e1c19); color: var(--text-primary, #E8E4DD); min-width: 0; max-width: 100%; overflow: hidden; }',
      '.se-progress-track { width: 100%; height: 2px; background: var(--hairline, rgba(232,228,221,0.14)); overflow: hidden; }',
      '.se-progress-fill { height: 100%; width: 0%; background: var(--c-investigative, #38bdf8); }',
      '.se-transport-bar { display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; gap: 8px; padding: 5px 12px; min-height: 42px; min-width: 0; max-width: 100%; }',
      '.se-transport-btns { display: inline-flex; align-items: center; gap: 5px; flex: 0 0 auto; }',
      '.se-btn { appearance: none; display: inline-flex; align-items: center; justify-content: center; gap: 5px; padding: 4px 9px; height: 30px; border: 1px solid var(--hairline-strong, rgba(232,228,221,0.26)); border-radius: 2px; background: transparent; color: var(--text-primary, #E8E4DD); font-family: inherit; font-size: 0.78rem; font-weight: 600; cursor: pointer; white-space: nowrap; transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease; }',
      '.se-btn:disabled { opacity: 0.38; cursor: not-allowed; }',
      '.se-btn-primary { background: var(--text-primary, #E8E4DD); color: var(--bg-base, #151412); border-color: var(--text-primary, #E8E4DD); }',
      '.se-btn-explore.is-exploring { border-color: var(--c-investigative, #38bdf8); color: var(--c-investigative, #38bdf8); }',
      '.se-mobile-only { display: none; }',
      '.se-stages-row { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 4px; flex: 1 1 0; min-width: 0; max-width: 580px; }',
      '.se-stage-btn { appearance: none; display: flex; flex-direction: column; gap: 3px; padding: 3px 7px; border: 1px solid var(--hairline, rgba(232,228,221,0.16)); border-radius: 2px; background: transparent; color: var(--text-secondary, #A39E96); font-family: inherit; font-size: 0.72rem; text-align: start; cursor: pointer; min-width: 0; transition: border-color 140ms ease, color 140ms ease, background-color 140ms ease; }',
      '.se-stage-btn.is-active { border-color: var(--text-primary, #E8E4DD); color: var(--text-primary, #E8E4DD); background: var(--bg-elevated, rgba(232,228,221,0.06)); }',
      '.se-stage-title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; line-height: 1.15; }',
      '.se-stage-pips { display: flex; gap: 3px; width: 100%; }',
      '.se-stage-pip { flex: 1 1 0; height: 2px; border-radius: 1px; background: var(--hairline, rgba(232,228,221,0.18)); }',
      '.se-stage-pip.is-past { background: var(--text-secondary, #A39E96); }',
      '.se-stage-pip.is-current { background: var(--c-investigative, #38bdf8); }',
      '.se-transport-meta { display: inline-flex; align-items: center; gap: 8px; margin-inline-end: 6px; font-size: 0.78rem; color: var(--text-secondary, #A39E96); white-space: nowrap; min-width: 0; }',
      '#se-step-time { display: inline-block; max-width: 118px; overflow: hidden; text-overflow: ellipsis; vertical-align: bottom; }',
      '.se-steps-wrap button:focus-visible, .se-steps-wrap summary:focus-visible, .se-transport-wrap button:focus-visible { outline: 2px solid var(--c-investigative, #38bdf8); outline-offset: 2px; }',
      '@media (hover: hover) {',
      '  .se-sources-summary:hover { color: var(--c-investigative, #38bdf8); }',
      '  .se-source-chip:hover { border-color: var(--c-investigative, #38bdf8); background: var(--bg-elevated, rgba(232,228,221,0.06)); }',
      '  .se-cable-btn:hover { border-color: var(--c-investigative, #38bdf8); background: var(--bg-elevated, rgba(232,228,221,0.08)); }',
      '  .se-dive-btn:hover { border-color: var(--c-investigative, #38bdf8); background: var(--bg-elevated, rgba(232,228,221,0.08)); }',
      '  .se-permalink-btn:hover { border-color: var(--text-secondary, #A39E96); color: var(--text-primary, #E8E4DD); background: var(--bg-elevated, rgba(232,228,221,0.06)); }',
      '  .se-open-graph-btn:hover { opacity: 0.9; }',
      '  .se-open-vault-btn:hover { border-color: var(--text-primary, #E8E4DD); background: var(--bg-elevated, rgba(232,228,221,0.08)); }',
      '  .se-btn:hover:not(:disabled) { background: var(--bg-elevated, rgba(232,228,221,0.08)); border-color: var(--text-secondary, #A39E96); }',
      '  .se-btn-primary:hover:not(:disabled) { opacity: 0.9; background: var(--text-primary, #E8E4DD); color: var(--bg-base, #151412); }',
      '  .se-stage-btn:hover { border-color: var(--text-secondary, #A39E96); color: var(--text-primary, #E8E4DD); }',
      '}',
      '@media (max-width: 1400px) {',
      '  #se-step-time, #se-btn-prev .se-mobile-hide, #se-btn-next .se-mobile-hide { display: none; }',
      '  .se-transport-bar { gap: 5px; padding: 5px 8px; }',
      '  .se-transport-btns { gap: 4px; }',
      '  .se-btn { padding: 3px 7px; font-size: 0.72rem; }',
      '  .se-transport-meta { gap: 4px; margin-inline-end: 2px; font-size: 0.72rem; }',
      '  .se-stages-row { gap: 3px; max-width: none; }',
      '  .se-stage-btn { padding: 3px 5px; font-size: 0.7rem; text-align: center; }',
      '}',
      '@container (max-width: 580px) {',
      '  #se-step-time, .se-mobile-hide { display: none; }',
      '  .se-mobile-only { display: inline; }',
      '  .se-btn { padding: 0 7px; }',
      '  .se-stage-btn { padding: 3px 4px; font-size: 0.68rem; }',
      '}',
      '@media (max-width: 1020px) {',
      '  #se-step-time, .se-mobile-hide { display: none; }',
      '  .se-mobile-only { display: inline; }',
      '  .se-btn { padding: 0 9px; }',
      '}',
      '@media (max-width: 767px) {',
      '  .se-hud { padding: 5px 10px; min-height: 0; }',
      '  .se-hud-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px 10px; }',
      '  .se-hud-cell:nth-child(2n) { border-inline-end: none; padding-inline-end: 0; }',
      '  .se-hud-val { font-size: 0.78rem; }',
      '  .se-metrics-row { grid-template-columns: 1fr; }',
      '  .se-transport-bar { flex-wrap: nowrap; height: 42px; min-height: 42px; padding: 0 8px; gap: 6px; }',
      '  .se-transport-btns { display: contents; }',
      '  .se-stages-row, #se-step-time, .se-mobile-hide { display: none; }',
      '  .se-mobile-only { display: inline; }',
      '  #se-btn-play { order: 1; padding: 0 10px; }',
      '  #se-btn-prev { order: 2; padding: 0 10px; }',
      '  .se-transport-meta { order: 3; flex: 1 1 auto; justify-content: center; }',
      '  #se-btn-next { order: 4; padding: 0 10px; }',
      '  #se-btn-explore { order: 5; padding: 0 9px; }',
      '}',
      '@media (prefers-reduced-motion: reduce) { .se-steps-wrap *, .se-hud *, .se-transport-wrap * { transition: none !important; animation: none !important; } }'
    ].join('\n');

    var styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  function iconSvg(kind) {
    if (kind === 'play') {
      return '<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.8l9.2 5.2L4 13.2V2.8z"/></svg>';
    }
    if (kind === 'pause') {
      return '<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="3" width="3.2" height="10"/><rect x="9.3" y="3" width="3.2" height="10"/></svg>';
    }
    if (kind === 'prev') {
      var isRtl = document.documentElement.dir === 'rtl';
      return isRtl
        ? '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>'
        : '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5"/></svg>';
    }
    if (kind === 'next') {
      var rtl = document.documentElement.dir === 'rtl';
      return rtl
        ? '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5"/></svg>'
        : '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>';
    }
    if (kind === 'orbit') {
      return '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><ellipse cx="8" cy="8" rx="5.5" ry="2.2"/></svg>';
    }
    return '';
  }

  function dirAttrFor(val) {
    return /[\u0590-\u06FF]/.test(String(val || '')) ? 'auto' : 'ltr';
  }

  function formatNarrative(text) {
    if (!text) return '';
    var blocks = String(text).split(/\n\s*\n|\n/);
    var html = [];
    for (var i = 0; i < blocks.length; i++) {
      var line = blocks[i].trim();
      if (line) html.push('<p>' + escBidi(line) + '</p>');
    }
    return html.join('');
  }

  function formatActHeading(act) {
    if (!act) return '';
    var title = act.title || '';
    var num = act.act_number;
    var prefix = t('stage_label');
    if (title && prefix && title.indexOf(prefix) === 0) {
      return title;
    }
    if (num !== undefined && num !== null && title) {
      return prefix + ' ' + num + ': ' + title;
    }
    return title;
  }

  function extractCableRefs(ref) {
    if (Array.isArray(ref)) {
      var out = [];
      for (var i = 0; i < ref.length; i++) out = out.concat(extractCableRefs(ref[i]));
      return out;
    }
    var s = String(ref || '');
    var matches = s.match(/CABLE-\d+/gi);
    if (matches && matches.length) {
      return matches.map(function (m) { return m.toUpperCase(); });
    }
    var trimmed = s.trim();
    return trimmed ? [trimmed] : [];
  }

  function renderForensicStrip(scene) {
    var fs = scene && scene.forensic_strip;
    if (!fs || typeof fs !== 'object') return '';
    var parts = [];
    if (fs.force) {
      parts.push(
        '<span class="se-forensic-item">' +
          '<span class="se-forensic-lbl">' + esc(t('forensic_force')) + ':</span>' +
          '<span class="se-forensic-val" dir="' + dirAttrFor(fs.force) + '">' + escBidi(fs.force) + '</span>' +
        '</span>'
      );
    }
    if (fs.decision_gap) {
      parts.push(
        '<span class="se-forensic-item">' +
          '<span class="se-forensic-lbl">' + esc(t('forensic_decision')) + ':</span>' +
          '<span class="se-forensic-val" dir="' + dirAttrFor(fs.decision_gap) + '">' + escBidi(fs.decision_gap) + '</span>' +
        '</span>'
      );
    }
    var refs = extractCableRefs(fs.cable_ref);
    if (refs.length) {
      parts.push(
        '<span class="se-forensic-item">' +
          '<span class="se-forensic-lbl">' + esc(t('forensic_cable')) + ':</span>' +
          refs.map(function (cid) {
            return '<button type="button" class="se-cable-btn" dir="ltr" data-se-cable="' + esc(cid) + '">' + esc(cid) + '</button>';
          }).join(' ') +
        '</span>'
      );
    }
    if (!parts.length) return '';
    return '<div class="se-forensic-strip" data-forensic-scene="' + esc(scene.id || '') + '">' + parts.join('') + '</div>';
  }

  function diveActionLabel(act) {
    if (act && act.label) return act.label;
    var type = act && act.type;
    if (type === 'cable') return t('dive_open_cable') + ' ' + (act.target || '');
    if (type === 'model') return t('dive_inspect_model');
    if (type === 'scenario') return t('dive_test_3d');
    return (act && act.target) || '';
  }

  function renderHookAndDive(scene) {
    var out = '';
    if (scene && scene.investigation_hook) {
      out +=
        '<div class="se-hook-block" data-hook-scene="' + esc(scene.id || '') + '">' +
          '<span class="se-hook-label">' + esc(t('story_hook_label')) + '</span>' +
          '<p class="se-hook-text">' + escBidi(scene.investigation_hook) + '</p>' +
        '</div>';
    }
    var dives = Array.isArray(scene && scene.dive_actions) ? scene.dive_actions.filter(Boolean) : [];
    var btns = dives.map(function (da) {
      var dType = String(da.type || 'cable');
      var dTarget = String(da.target || da.id || '');
      if (!dTarget) return '';
      return (
        '<button type="button" class="se-dive-btn" data-se-dive-type="' + esc(dType) + '" data-se-dive-target="' + esc(dTarget) + '" data-se-dive-scene="' + esc(scene.id || '') + '">' +
          escBidi(diveActionLabel(da)) +
        '</button>'
      );
    }).filter(Boolean);
    btns.push(
      '<button type="button" class="se-permalink-btn" data-se-permalink="' + esc(scene.id || '') + '">' +
        esc(t('copy_permalink')) +
      '</button>'
    );
    out += '<div class="se-dive-row">' + btns.join('') + '</div>';
    return out;
  }

  function buildStepsDom(info, activeEntry) {
    if (!_stepsEl) return;
    if (!info.flat.length) {
      _stepsEl.innerHTML = '<div class="se-steps-wrap"><p class="se-narrative">' + esc(t('story_no_data')) + '</p></div>';
      _renderedStepsSig = buildSignature(info);
      return;
    }

    var activePov = getActivePov();
    var activeId = activeEntry ? activeEntry.raw.id : info.flat[0].raw.id;
    var totalScenes = info.flat.length;
    var html = ['<div class="se-steps-wrap">'];
    var flatCursor = 0;

    for (var a = 0; a < info.acts.length; a++) {
      var act = info.acts[a];
      var scenes = Array.isArray(act && act.scenes) ? act.scenes : [];
      var stageNum = (act.act_number !== undefined && act.act_number !== null) ? act.act_number : (a + 1);

      var stagePrefix = t('stage_label');
      var hasStagePrefix = act.title && stagePrefix && act.title.indexOf(stagePrefix) === 0;
      html.push(
        '<div class="se-stage-banner" data-act-id="' + esc(act.id || ('act-' + stageNum)) + '">' +
          (!hasStagePrefix ? '<div class="se-stage-banner-kicker">' + esc(stagePrefix + ' ' + stageNum) + '</div>' : '') +
          '<h2 class="se-stage-banner-title">' + esc(act.title || '') + '</h2>' +
          (act.subtitle ? '<p class="se-stage-banner-sub">' + esc(act.subtitle) + '</p>' : '') +
        '</div>'
      );

      for (var s = 0; s < scenes.length; s++) {
        var scene = scenes[s];
        var myIdx = flatCursor++;
        var isActive = scene.id === activeId;
        var isLast = myIdx === totalScenes - 1;
        var metrics = Array.isArray(scene.metrics) ? scene.metrics : [];
        var sources = Array.isArray(scene.linked_sources) ? scene.linked_sources : [];
        var povNotes = scene.pov_notes || {};
        var noteText = povNotes[activePov] || povNotes.neutral || '';

        var metricsHtml = '';
        if (metrics.length) {
          metricsHtml = '<div class="se-metrics-row">' + metrics.slice(0, 3).map(function (m) {
            var tone = (m.tone === 'good' || m.tone === 'warn' || m.tone === 'danger') ? m.tone : 'neutral';
            return (
              '<div class="se-metric-chip" data-tone="' + esc(tone) + '">' +
                '<span class="se-metric-val" dir="' + dirAttrFor(m.value) + '">' + esc(m.value || '') + '</span>' +
                '<span class="se-metric-lbl">' + esc(m.label || '') + '</span>' +
              '</div>'
            );
          }).join('') + '</div>';
        }

        var sourcesListHtml;
        if (!sources.length) {
          sourcesListHtml = '<div class="se-sources-list"><span class="se-ep-tag">' + esc(t('story_no_sources')) + '</span></div>';
        } else {
          sourcesListHtml = '<div class="se-sources-list">' + sources.map(function (src) {
            var ep = normalizeEpistemic(src.epistemic);
            return (
              '<button type="button" class="se-source-chip" data-ref-type="' + esc(src.ref_type || '') + '" data-ref-id="' + esc(src.ref_id || '') + '">' +
                '<span class="se-ep-dot" data-ep="' + esc(ep) + '" aria-hidden="true"></span>' +
                '<span class="se-ep-tag">' + esc(epistemicLabel(ep)) + '</span>' +
                '<span class="se-source-label">' + esc(src.label || '') + '</span>' +
              '</button>'
            );
          }).join('') + '</div>';
        }

        var isOpen = !!_openDetails[scene.id];

        html.push(
          '<article class="se-step story-step' + (isActive ? ' is-active' : '') + '" data-scene-id="' + esc(scene.id) + '" data-act-id="' + esc(act.id || '') + '"' + (isActive ? ' aria-current="step"' : '') + '>' +
            '<div class="se-step-meta">' +
              '<span class="se-step-kicker">' + esc(formatActHeading(act)) + '</span>' +
              '<span class="se-step-nums" dir="ltr">' +
                (scene.time_label ? '<bdi class="se-time-badge se-step-time" dir="ltr">' + esc(scene.time_label) + '</bdi>' : '') +
                '<span>' + esc((myIdx + 1) + ' / ' + totalScenes) + '</span>' +
              '</span>' +
            '</div>' +
            '<h3 class="se-step-title">' + escBidi(scene.title || '') + '</h3>' +
            '<div class="se-narrative">' + formatNarrative(scene.narrative || '') + '</div>' +
            (myIdx === 0 ? '<p class="se-scroll-hint">' + esc(t('story_scroll_hint')) + '</p>' : '') +
            metricsHtml +
            renderForensicStrip(scene) +
            renderHookAndDive(scene) +
            '<div class="se-pov-section" data-pov-box="' + esc(scene.id) + '">' +
              '<div class="se-pov-header">' +
                '<span class="se-pov-title">' + esc(t('story_pov_note')) + ': <strong class="se-pov-active-name">' + esc(povLabel(activePov)) + '</strong></span>' +
                '<span class="se-pov-hint">' + esc(t('pov_switch_hint')) + '</span>' +
              '</div>' +
              '<p class="se-pov-note" data-pov="' + esc(activePov) + '">' + escBidi(noteText) + '</p>' +
            '</div>' +
            '<details class="se-sources-details" data-sources-scene="' + esc(scene.id) + '"' + (isOpen ? ' open' : '') + '>' +
              '<summary class="se-sources-summary">' + esc(t('story_sources_title')) + ' <span class="mono" dir="ltr">(' + sources.length + ')</span></summary>' +
              sourcesListHtml +
            '</details>' +
            (isLast
              ? '<div class="se-open-graph-wrap">' +
                  '<button type="button" class="se-open-graph-btn" data-se-open-graph="true">' + esc(t('story_open_graph')) + '</button>' +
                  '<button type="button" class="se-open-vault-btn" data-se-open-vault="true">' + esc(t('story_open_vault')) + '</button>' +
                '</div>'
              : '') +
          '</article>'
        );
      }
    }

    html.push('</div>');
    _stepsEl.innerHTML = html.join('');
    _renderedStepsSig = buildSignature(info);

    bindStepsDomEvents();
    setupIntersectionObserver();
  }

  function bindStepsDomEvents() {
    if (!_stepsEl) return;

    var srcBtns = _stepsEl.querySelectorAll('.se-source-chip');
    for (var j = 0; j < srcBtns.length; j++) {
      srcBtns[j].addEventListener('click', function (e) {
        e.stopPropagation();
        var rType = e.currentTarget.getAttribute('data-ref-type');
        var rId = e.currentTarget.getAttribute('data-ref-id');
        if (typeof _opts.onOpenSourceRef === 'function') {
          _opts.onOpenSourceRef(rType, rId);
        }
      });
    }

    var detailsEls = _stepsEl.querySelectorAll('.se-sources-details[data-sources-scene]');
    for (var d = 0; d < detailsEls.length; d++) {
      detailsEls[d].addEventListener('toggle', function (e) {
        var sid = e.currentTarget.getAttribute('data-sources-scene');
        if (sid) _openDetails[sid] = !!e.currentTarget.open;
      });
    }

    var cableBtns = _stepsEl.querySelectorAll('[data-se-cable]');
    for (var c = 0; c < cableBtns.length; c++) {
      cableBtns[c].addEventListener('click', function (e) {
        e.stopPropagation();
        var cid = e.currentTarget.getAttribute('data-se-cable');
        if (!cid) return;
        pause();
        var isExpert = !!(document.body && document.body.classList && document.body.classList.contains('ui-expert'));
        if (isExpert && global.ObservatoryDrawer && typeof global.ObservatoryDrawer.open === 'function') {
          global.ObservatoryDrawer.open({ type: 'cable', id: cid });
        } else if (typeof _opts.onOpenCable === 'function') {
          _opts.onOpenCable(cid);
        } else if (typeof _opts.onOpenSourceRef === 'function') {
          _opts.onOpenSourceRef('cable', cid);
        }
      });
    }

    var diveBtns = _stepsEl.querySelectorAll('[data-se-dive-type]');
    for (var dv = 0; dv < diveBtns.length; dv++) {
      diveBtns[dv].addEventListener('click', function (e) {
        e.stopPropagation();
        var dType = e.currentTarget.getAttribute('data-se-dive-type');
        var dTarget = e.currentTarget.getAttribute('data-se-dive-target');
        var dScene = e.currentTarget.getAttribute('data-se-dive-scene');
        if (!dType || !dTarget) return;
        pause();
        var isExpert = !!(document.body && document.body.classList && document.body.classList.contains('ui-expert'));
        if ((dType === 'cable' || dType === 'model') && isExpert && global.ObservatoryDrawer && typeof global.ObservatoryDrawer.open === 'function') {
          global.ObservatoryDrawer.open({ type: dType, id: dTarget });
          return;
        }
        if (typeof _opts.onDiveAction === 'function') {
          _opts.onDiveAction({ type: dType, target: dTarget, sceneId: dScene });
          return;
        }
        if (dType === 'cable') {
          if (typeof _opts.onOpenCable === 'function') _opts.onOpenCable(dTarget);
          else if (typeof _opts.onOpenSourceRef === 'function') _opts.onOpenSourceRef('cable', dTarget);
        } else if (dType === 'model') {
          if (typeof _opts.onOpenModel === 'function') _opts.onOpenModel(dTarget);
          else if (typeof _opts.onOpenSourceRef === 'function') _opts.onOpenSourceRef('model', dTarget);
          else if (typeof _opts.onOpenMode === 'function') _opts.onOpenMode('dossier', { model: dTarget });
        } else if (dType === 'scenario') {
          if (typeof _opts.onOpenScenario === 'function') _opts.onOpenScenario(dTarget);
          else if (typeof _opts.onOpenSourceRef === 'function') _opts.onOpenSourceRef('scenario', dTarget);
          else if (typeof _opts.onOpenMode === 'function') _opts.onOpenMode('graph', { scenario: dTarget });
        }
      });
    }

    var permBtns = _stepsEl.querySelectorAll('[data-se-permalink]');
    for (var pm = 0; pm < permBtns.length; pm++) {
      permBtns[pm].addEventListener('click', function (e) {
        e.stopPropagation();
        var sid = e.currentTarget.getAttribute('data-se-permalink');
        if (sid) copyPermalinkUrl(sid, e.currentTarget);
      });
    }

    var openGraphBtns = _stepsEl.querySelectorAll('[data-se-open-graph]');
    for (var g = 0; g < openGraphBtns.length; g++) {
      openGraphBtns[g].addEventListener('click', function (e) {
        e.stopPropagation();
        pause();
        if (typeof _opts.onOpenMode === 'function') {
          _opts.onOpenMode('graph');
        } else if (typeof _opts.onOpenSourceRef === 'function') {
          _opts.onOpenSourceRef('mode', 'graph');
        }
      });
    }

    var openVaultBtns = _stepsEl.querySelectorAll('[data-se-open-vault]');
    for (var v = 0; v < openVaultBtns.length; v++) {
      openVaultBtns[v].addEventListener('click', function (e) {
        e.stopPropagation();
        pause();
        if (typeof _opts.onOpenMode === 'function') {
          _opts.onOpenMode('vault');
        } else if (typeof _opts.onOpenSourceRef === 'function') {
          _opts.onOpenSourceRef('mode', 'vault');
        }
      });
    }

    var stepEls = _stepsEl.querySelectorAll('.se-step[data-scene-id]');
    for (var k = 0; k < stepEls.length; k++) {
      stepEls[k].addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('button, summary, a, details')) return;
        var sid = e.currentTarget.getAttribute('data-scene-id');
        if (sid && sid !== _currentSceneId) {
          pause();
          goToScene(sid, { scroll: true });
        }
      });
    }
  }

  function syncStepsInPlace(info, activeEntry) {
    if (!_stepsEl) return;
    var activeId = activeEntry ? activeEntry.raw.id : null;
    var activePov = getActivePov();

    var stepMap = {};
    for (var i = 0; i < info.flat.length; i++) {
      stepMap[info.flat[i].raw.id] = info.flat[i].raw;
    }

    var stepEls = _stepsEl.querySelectorAll('.se-step[data-scene-id]');
    for (var s = 0; s < stepEls.length; s++) {
      var el = stepEls[s];
      var sid = el.getAttribute('data-scene-id');
      var isActv = sid === activeId;
      if (el.classList) el.classList.toggle('is-active', isActv);
      if (isActv) el.setAttribute('aria-current', 'step');
      else el.removeAttribute('aria-current');

      var sc = stepMap[sid];
      if (sc) {
        var noteEl = el.querySelector('.se-pov-note');
        if (noteEl) {
          var povNotes = sc.pov_notes || {};
          noteEl.setAttribute('data-pov', activePov);
          noteEl.innerHTML = escBidi(povNotes[activePov] || povNotes.neutral || '');
        }
        var povNameEl = el.querySelector('.se-pov-active-name');
        if (povNameEl) {
          povNameEl.textContent = povLabel(activePov);
        }
      }
    }
  }

  function renderHud(activeEntry) {
    if (!_hudEl) return;
    if (!activeEntry) {
      _hudEl.innerHTML = '';
      return;
    }

    var sc = activeEntry.raw;
    var hud = sc.hud || {};
    var cp = sc.camera_preset || {};
    var stage = cp.stage || (cp.stage_visual && cp.stage_visual.stage) || 'fortress';

    var legendItems = [
      { id: 'coverage', label: t('legend_coverage'), color: '#10b981', active: stage === 'fortress' || stage === 'synthesis' },
      { id: 'gap', label: t('legend_soldier_gap'), color: '#f59e0b', active: stage === 'gaps' || stage === 'assault' || stage === 'synthesis' },
      { id: 'flow', label: t('legend_hamas_flow'), color: '#ef4444', active: stage === 'assault' || stage === 'synthesis' },
      { id: 'ambush', label: t('legend_ambush'), color: '#dc2626', active: (stage === 'assault' && (sc.id === 's12' || cp.closeUp === 'route232')) || stage === 'synthesis' }
    ];

    var legendHtml = legendItems.map(function (it) {
      return (
        '<span class="se-legend-item' + (it.active ? ' is-active' : '') + '">' +
          '<span class="se-legend-sq" style="background:' + it.color + '" aria-hidden="true"></span>' +
          '<span>' + esc(it.label) + '</span>' +
        '</span>'
      );
    }).join('');

    _hudEl.innerHTML =
      '<div class="se-hud" data-stage="' + esc(stage) + '">' +
        '<div class="se-hud-grid">' +
          '<div class="se-hud-cell" data-hud-key="troops">' +
            '<span class="se-hud-lbl">' + esc(t('hud_troops')) + '</span>' +
            '<span class="se-hud-val" dir="' + dirAttrFor(hud.troops) + '">' + esc(hud.troops || '—') + '</span>' +
          '</div>' +
          '<div class="se-hud-cell" data-hud-key="c4i">' +
            '<span class="se-hud-lbl">' + esc(t('hud_c4i')) + '</span>' +
            '<span class="se-hud-val" dir="' + dirAttrFor(hud.c4i) + '">' + esc(hud.c4i || '—') + '</span>' +
          '</div>' +
          '<div class="se-hud-cell" data-hud-key="breaches">' +
            '<span class="se-hud-lbl">' + esc(t('hud_breaches')) + '</span>' +
            '<span class="se-hud-val" dir="' + dirAttrFor(hud.breaches) + '">' + esc(hud.breaches || '—') + '</span>' +
          '</div>' +
          '<div class="se-hud-cell" data-hud-key="attackers">' +
            '<span class="se-hud-lbl">' + esc(t('hud_attackers')) + '</span>' +
            '<span class="se-hud-val" dir="' + dirAttrFor(hud.attackers) + '">' + esc(hud.attackers || '—') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="se-hud-legend">' + legendHtml + '</div>' +
      '</div>';
  }

  function buildTransportDom(info) {
    if (!_transportEl) return;
    if (!info.flat.length) {
      _transportEl.innerHTML = '';
      _renderedTransportSig = buildSignature(info);
      return;
    }

    var stagesHtml = info.acts.map(function (act, aIdx) {
      var scenes = Array.isArray(act && act.scenes) ? act.scenes : [];
      var stageNum = (act.act_number !== undefined && act.act_number !== null) ? act.act_number : (aIdx + 1);
      var firstId = scenes.length ? scenes[0].id : '';
      var pipsHtml = scenes.map(function (sc) {
        return '<span class="se-stage-pip" data-pip-scene="' + esc(sc.id) + '"></span>';
      }).join('');
      return (
        '<button type="button" class="se-stage-btn" data-se-stage-idx="' + aIdx + '" data-se-stage-first="' + esc(firstId) + '" title="' + esc(act.title || '') + '">' +
          '<span class="se-stage-title">' + esc(t('stage_label') + ' ' + stageNum) + '</span>' +
          '<span class="se-stage-pips" aria-hidden="true">' + pipsHtml + '</span>' +
        '</button>'
      );
    }).join('');

    _transportEl.innerHTML =
      '<div class="se-transport-wrap">' +
        '<div class="se-progress-track" aria-hidden="true"><div class="se-progress-fill" id="se-progress-fill"></div></div>' +
        '<div class="se-transport-bar">' +
          '<div class="se-transport-btns">' +
            '<button type="button" class="se-btn se-btn-primary" id="se-btn-play" aria-pressed="false" aria-label="' + esc(t('story_play')) + '">' +
              '<span id="se-play-ico">' + iconSvg('play') + '</span>' +
              '<span id="se-play-lbl" class="se-mobile-hide">' + esc(t('story_play')) + '</span>' +
            '</button>' +
            '<button type="button" class="se-btn" id="se-btn-prev" aria-label="' + esc(t('story_prev')) + '">' +
              iconSvg('prev') +
              '<span class="se-mobile-hide">' + esc(t('story_prev')) + '</span>' +
            '</button>' +
            '<button type="button" class="se-btn" id="se-btn-next" aria-label="' + esc(t('story_next')) + '">' +
              '<span class="se-mobile-hide">' + esc(t('story_next')) + '</span>' +
              iconSvg('next') +
            '</button>' +
          '</div>' +
          '<div class="se-stages-row" role="group" aria-label="' + esc(t('stage_label')) + '">' + stagesHtml + '</div>' +
          '<div class="se-transport-btns">' +
            '<div class="se-transport-meta">' +
              '<bdi class="mono" dir="ltr" id="se-step-counter">1 / ' + info.flat.length + '</bdi>' +
              '<bdi class="se-time-badge mono" dir="ltr" id="se-step-time"></bdi>' +
            '</div>' +
            '<button type="button" class="se-btn se-btn-explore" id="se-btn-explore" aria-pressed="false" aria-label="' + esc(t('story_free_explore')) + '">' +
              iconSvg('orbit') +
              '<span id="se-explore-lbl" class="se-mobile-hide">' + esc(t('story_free_explore')) + '</span>' +
              '<span class="se-mobile-only" aria-hidden="true">3D</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    _renderedTransportSig = buildSignature(info);

    var btnPlay = _transportEl.querySelector('#se-btn-play');
    var btnPrev = _transportEl.querySelector('#se-btn-prev');
    var btnNext = _transportEl.querySelector('#se-btn-next');
    var btnExplore = _transportEl.querySelector('#se-btn-explore');

    if (btnPlay) {
      btnPlay.addEventListener('click', function () {
        if (_playing) pause(); else play();
      });
    }
    if (btnPrev) {
      btnPrev.addEventListener('click', function () {
        pause();
        prev();
      });
    }
    if (btnNext) {
      btnNext.addEventListener('click', function () {
        pause();
        next();
      });
    }
    if (btnExplore) {
      btnExplore.addEventListener('click', function () {
        var curSt = getStateSafe();
        var curExp = !!(curSt.storyFreeExplore || curSt.freeExplore || curSt.isExploring);
        var nextExp = !curExp;
        if (nextExp) pause();
        if (typeof _opts.onToggleExplore === 'function') {
          _opts.onToggleExplore(nextExp);
        }
        syncTransportInPlace(getActsAndScenes(), resolveCurrentEntry(getActsAndScenes().flat));
      });
    }

    var stageBtns = _transportEl.querySelectorAll('[data-se-stage-first]');
    for (var i = 0; i < stageBtns.length; i++) {
      stageBtns[i].addEventListener('click', function (e) {
        var firstId = e.currentTarget.getAttribute('data-se-stage-first');
        pause();
        if (firstId) goToScene(firstId, { scroll: true });
      });
    }
  }

  function syncTransportInPlace(info, activeEntry) {
    if (!_transportEl || !info.flat.length || !activeEntry) return;
    var curIdx = activeEntry.flatIndex;
    var st = getStateSafe();
    var isExploring = !!(st.storyFreeExplore || st.freeExplore || st.isExploring);

    var btnPlay = _transportEl.querySelector('#se-btn-play');
    var playIco = _transportEl.querySelector('#se-play-ico');
    var playLbl = _transportEl.querySelector('#se-play-lbl');
    var playText = _playing ? t('story_pause') : t('story_play');
    if (btnPlay) {
      btnPlay.setAttribute('aria-pressed', _playing ? 'true' : 'false');
      btnPlay.setAttribute('aria-label', playText);
    }
    if (playIco) playIco.innerHTML = iconSvg(_playing ? 'pause' : 'play');
    if (playLbl) playLbl.textContent = playText;

    var btnPrev = _transportEl.querySelector('#se-btn-prev');
    var btnNext = _transportEl.querySelector('#se-btn-next');
    if (btnPrev) btnPrev.disabled = curIdx <= 0;
    if (btnNext) btnNext.disabled = curIdx >= info.flat.length - 1;

    var btnExplore = _transportEl.querySelector('#se-btn-explore');
    var exploreLbl = _transportEl.querySelector('#se-explore-lbl');
    var expText = isExploring ? t('story_resume_guided') : t('story_free_explore');
    if (btnExplore) {
      if (btnExplore.classList) btnExplore.classList.toggle('is-exploring', isExploring);
      btnExplore.setAttribute('aria-pressed', isExploring ? 'true' : 'false');
      btnExplore.setAttribute('aria-label', expText);
    }
    if (exploreLbl) {
      exploreLbl.textContent = expText;
    }

    var counterEl = _transportEl.querySelector('#se-step-counter');
    var timeEl = _transportEl.querySelector('#se-step-time');
    if (counterEl) counterEl.textContent = (curIdx + 1) + ' / ' + info.flat.length;
    if (timeEl) timeEl.textContent = activeEntry.raw.time_label || '';

    var stageBtns = _transportEl.querySelectorAll('[data-se-stage-idx]');
    for (var s = 0; s < stageBtns.length; s++) {
      var aIdx = Number(stageBtns[s].getAttribute('data-se-stage-idx'));
      var isAct = aIdx === activeEntry.actIndex;
      if (stageBtns[s].classList) stageBtns[s].classList.toggle('is-active', isAct);
      stageBtns[s].setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }

    var flatOrder = {};
    for (var f = 0; f < info.flat.length; f++) {
      flatOrder[info.flat[f].raw.id] = f;
    }
    var pips = _transportEl.querySelectorAll('[data-pip-scene]');
    for (var p = 0; p < pips.length; p++) {
      var pId = pips[p].getAttribute('data-pip-scene');
      var pIdx = flatOrder[pId];
      if (pips[p].classList) {
        pips[p].classList.toggle('is-current', pIdx === curIdx);
        pips[p].classList.toggle('is-past', typeof pIdx === 'number' && pIdx < curIdx);
      }
    }

    if (!_playing) {
      setProgressPct(0);
    }
  }

  function setProgressPct(pct) {
    if (!_transportEl) return;
    var fill = _transportEl.querySelector('#se-progress-fill');
    if (fill && fill.style) {
      var clamped = Math.max(0, Math.min(100, pct));
      fill.style.width = clamped.toFixed(2) + '%';
    }
  }

  function lockProgrammaticScroll() {
    _programmaticScrollUntil = Date.now() + SCROLL_LOCK_MS;
    if (_scrollLockTimer) {
      clearTimeout(_scrollLockTimer);
      _scrollLockTimer = null;
    }
    _scrollLockTimer = setTimeout(function () {
      _programmaticScrollUntil = 0;
      _scrollLockTimer = null;
    }, SCROLL_LOCK_MS);
    if ('onscrollend' in global && typeof global.addEventListener === 'function') {
      var onEnd = function () {
        global.removeEventListener('scrollend', onEnd);
        _programmaticScrollUntil = Date.now() + 90;
      };
      global.addEventListener('scrollend', onEnd, { once: true, passive: true });
    }
  }

  function isElementHidden(el) {
    if (!el) return true;
    if (typeof el.getClientRects === 'function' && el.getClientRects().length === 0) return true;
    if (global.getComputedStyle && global.getComputedStyle(el).display === 'none') return true;
    return false;
  }

  function scrollToSceneEl(sceneId) {
    if (!_stepsEl || !sceneId) return;
    var target = _stepsEl.querySelector('.se-step[data-scene-id="' + sceneId.replace(/"/g, '') + '"]');
    if (!target || typeof target.scrollIntoView !== 'function') return;
    // Skip scrolling if Mode 1 panel or ancestor is hidden
    if (isElementHidden(target)) {
      return;
    }
    lockProgrammaticScroll();
    try {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'center',
        inline: 'nearest'
      });
    } catch (e) {
      target.scrollIntoView(true);
    }
  }

  function disconnectObserver() {
    if (_observer) {
      try { _observer.disconnect(); } catch (e) {}
      _observer = null;
    }
  }

  function setupIntersectionObserver() {
    disconnectObserver();
    if (!_stepsEl || typeof global.IntersectionObserver !== 'function') return;

    var stepEls = _stepsEl.querySelectorAll('.se-step[data-scene-id]');
    if (!stepEls.length) return;

    _observer = new global.IntersectionObserver(function (entries) {
      if (Date.now() < _programmaticScrollUntil) return;
      if (isElementHidden(_stepsEl)) return;

      var vh = global.innerHeight || 800;
      var targetY = vh * 0.42;
      var bestId = null;
      var bestDist = Infinity;

      for (var i = 0; i < entries.length; i++) {
        var en = entries[i];
        if (!en.isIntersecting) continue;
        var rect = en.boundingClientRect;
        var center = rect.top + rect.height / 2;
        var dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestId = en.target.getAttribute('data-scene-id');
        }
      }

      if (bestId && bestId !== _currentSceneId) {
        goToScene(bestId, { scroll: false, fromObserver: true });
      }
    }, {
      root: null,
      rootMargin: '-35% 0px -45% 0px',
      threshold: [0, 0.25, 0.5]
    });

    for (var j = 0; j < stepEls.length; j++) {
      _observer.observe(stepEls[j]);
    }
  }

  function stopPlayLoop() {
    if (_rafId) {
      var caf = global.cancelAnimationFrame || clearTimeout;
      caf(_rafId);
      _rafId = null;
    }
    if (_stepTimeoutId) {
      clearTimeout(_stepTimeoutId);
      _stepTimeoutId = null;
    }
  }

  function startPlayLoop() {
    stopPlayLoop();
    if (!_playing) return;
    var duration = Number(_opts.sceneDurationMs) > 0 ? Number(_opts.sceneDurationMs) : DEFAULT_DURATION_MS;
    var nowFn = (global.performance && typeof global.performance.now === 'function')
      ? function () { return global.performance.now(); }
      : function () { return Date.now(); };
    _stepStartedAt = nowFn();

    if (prefersReducedMotion()) {
      setProgressPct(100);
      _stepTimeoutId = setTimeout(function () {
        if (!_playing) return;
        var moved = next({ scroll: true, fromAutoPlay: true });
        if (moved) startPlayLoop(); else pause();
      }, Math.max(duration, 14000));
      return;
    }

    var raf = global.requestAnimationFrame || function (cb) {
      return setTimeout(function () { cb(nowFn()); }, 50);
    };

    function tick(ts) {
      if (!_playing) return;
      var elapsed = Math.max(0, ts - _stepStartedAt);
      var pct = Math.min(100, (elapsed / duration) * 100);
      setProgressPct(pct);
      if (elapsed >= duration) {
        var moved = next({ scroll: true, fromAutoPlay: true });
        if (moved && _playing) {
          _stepStartedAt = nowFn();
          setProgressPct(0);
          _rafId = raf(tick);
        } else {
          pause();
        }
        return;
      }
      _rafId = raf(tick);
    }

    _rafId = raf(tick);
  }

  function render() {
    injectStyles();
    var info = getActsAndScenes();
    var sig = buildSignature(info);
    var entry = resolveCurrentEntry(info.flat);

    if (_stepsEl) {
      if (_renderedStepsSig !== sig || (_stepsEl.children && _stepsEl.children.length === 0)) {
        buildStepsDom(info, entry);
      } else {
        syncStepsInPlace(info, entry);
      }
    }

    renderHud(entry);

    if (_transportEl) {
      if (_renderedTransportSig !== sig || (_transportEl.children && _transportEl.children.length === 0)) {
        buildTransportDom(info);
      }
      syncTransportInPlace(info, entry);
    }
  }

  function goToScene(sceneId, callOpts) {
    var info = getActsAndScenes();
    if (!info.flat.length) return null;
    var found = findEntryById(info.flat, sceneId);
    if (!found) return null;

    var optsObj = callOpts || {};
    _currentSceneId = found.raw.id;

    if (!(optsObj.silent) && typeof _opts.onSceneChange === 'function') {
      _opts.onSceneChange(found.raw);
    }

    render();

    if (optsObj.scroll !== false) {
      scrollToSceneEl(found.raw.id);
    }

    if (_playing && !optsObj.fromAutoPlay) {
      startPlayLoop();
    }

    return found.raw;
  }

  function scrollToScene(sceneId, callOpts) {
    var info = getActsAndScenes();
    var found = findEntryById(info.flat, sceneId);
    if (!found) return null;
    _currentSceneId = found.raw.id;
    if (callOpts && callOpts.emit && typeof _opts.onSceneChange === 'function') {
      _opts.onSceneChange(found.raw);
    }
    render();
    scrollToSceneEl(found.raw.id);
    return found.raw;
  }

  function next(callOpts) {
    var info = getActsAndScenes();
    if (!info.flat.length) return false;
    var cur = resolveCurrentEntry(info.flat);
    if (!cur || cur.flatIndex >= info.flat.length - 1) {
      return false;
    }
    var target = info.flat[cur.flatIndex + 1];
    goToScene(target.raw.id, callOpts);
    return true;
  }

  function prev(callOpts) {
    var info = getActsAndScenes();
    if (!info.flat.length) return false;
    var cur = resolveCurrentEntry(info.flat);
    if (!cur || cur.flatIndex <= 0) {
      return false;
    }
    var target = info.flat[cur.flatIndex - 1];
    goToScene(target.raw.id, callOpts);
    return true;
  }

  function play() {
    var info = getActsAndScenes();
    if (!info.flat.length) return;
    var cur = resolveCurrentEntry(info.flat);
    if (cur && cur.flatIndex >= info.flat.length - 1) {
      goToScene(info.flat[0].raw.id, { scroll: true, fromAutoPlay: true });
    } else if (cur) {
      scrollToSceneEl(cur.raw.id);
    }
    _playing = true;
    render();
    startPlayLoop();
  }

  function pause() {
    var wasPlaying = _playing;
    _playing = false;
    stopPlayLoop();
    setProgressPct(0);
    if (wasPlaying) {
      var info = getActsAndScenes();
      syncTransportInPlace(info, resolveCurrentEntry(info.flat));
    }
  }

  function notifyUserCameraInteract() {
    if (_playing) {
      pause();
    }
    var info = getActsAndScenes();
    syncTransportInPlace(info, resolveCurrentEntry(info.flat));
  }

  function getCurrentScene() {
    var info = getActsAndScenes();
    var entry = resolveCurrentEntry(info.flat);
    return entry ? entry.raw : null;
  }

  function init(containers, opts) {
    pause();
    disconnectObserver();
    var c = containers || {};
    _stepsEl = resolveEl(c.stepsEl || c.cardEl);
    _hudEl = resolveEl(c.hudEl);
    _transportEl = resolveEl(c.transportEl || c.scrubberEl);
    _opts = opts || {};
    _currentSceneId = null;
    _lastStateSceneId = null;
    _renderedStepsSig = null;
    _renderedTransportSig = null;
    injectStyles();
    render();
  }

  function destroy() {
    pause();
    disconnectObserver();
    if (_scrollLockTimer) {
      clearTimeout(_scrollLockTimer);
      _scrollLockTimer = null;
    }
    if (_stepsEl) _stepsEl.innerHTML = '';
    if (_hudEl) _hudEl.innerHTML = '';
    if (_transportEl) _transportEl.innerHTML = '';
    _stepsEl = null;
    _hudEl = null;
    _transportEl = null;
    _currentSceneId = null;
    _renderedStepsSig = null;
    _renderedTransportSig = null;
  }

  global.StoryEngine = {
    init: init,
    render: render,
    play: play,
    pause: pause,
    next: next,
    prev: prev,
    goToScene: goToScene,
    scrollToScene: scrollToScene,
    notifyUserCameraInteract: notifyUserCameraInteract,
    getCurrentScene: getCurrentScene,
    isPlaying: function () { return _playing; },
    destroy: destroy
  };
})(window);
