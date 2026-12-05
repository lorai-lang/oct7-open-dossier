/* ==========================================================================
   app.js — Trilingual Forensic Observatory Controller (AR / HE / EN)
   3 Modes: 01 Watch 3D Story | 02 Evidence Graph & 3D | 03 Research Dossier
   Editorial Ink & Archival Paper themes, POV Lens, 100% offline-first
   ========================================================================== */

(function (global) {
  'use strict';

  var STORAGE_LANG = 'forensic_obs_lang_v1';
  var STORAGE_THEME = 'forensic_obs_theme_v1';
  var STORAGE_MAP_STYLE = 'forensic_obs_map_style_v2';
  var STORAGE_UI_MODE = 'forensic_obs_ui_mode_v7';

  var LAB_BASELINE = {
    early_warning: 15,
    optics_comms: 12,
    barrier_hold: 18,
    c2_survival: 14,
    response_speed: 10
  };

  var VALID_MODES = ['story', 'graph', 'dossier', 'vault'];
  var VALID_POVS = ['neutral', 'conceptzia', 'tech_neglect', 'anomalies_accountability'];
  var VALID_TABS = ['models', 'sim', 'lab', 'warnings', 'compare', 'contractors', 'commanders', 'corporate', 'energy'];
  var VALID_MODELS = ['iron_wall', 'defense_dome', 'zikim_maritime', 'c4i_chain', 'asymmetry_visual', 'trophy_top_attack', 'decision_secrecy_funnel'];

  var state = {
    lang: 'en',
    theme: 'ink', // 'ink' | 'paper'
    uiMode: 'brief', // 'brief' | 'expert'
    mode: 'story', // 'story' | 'graph' | 'dossier' | 'vault'
    pov: 'neutral', // 'neutral' | 'conceptzia' | 'tech_neglect' | 'anomalies_accountability'
    provenanceFilters: [], // [] = all; subset of official|investigative|disputed|undisclosed|counterfactual
    drawerSpec: null, // { type, id }

    // Mode 1: 3D Story
    activeSceneId: 's01',
    storyFreeExplore: false,
    mapStyle: 'satellite', // 'satellite' | 'carto'
    storyDissectionOverride: null, // null (auto) | 'dissection' | 'map'
    dissectionC4iBlinded: true,
    activeCableId: 'CABLE-01',
    sim3dExplicit: false,
    sim3d: {
      preset: 'oct7_actual', // 'oct7_actual' | 'normal_2021' | 'march_2018'
      vars: {
        v1_troops: false,
        v4_cuas: false,
        v3_balloon: false,
        v8_iaf: false
      }
    },
    sceneLayers: {
      subterranean: true,
      surface: true,
      c4i: true,
      forces: true,
      anomalies: true
    },

    // Mode 2: Evidence Graph + Free 3D
    activeGraphNodeId: null,
    graphLayout: 'split', // 'split' | 'graph-only' | 'scene-only'

    // Mode 3: Research Dossier
    tab: 'models',
    epistemicScope: 'all', // 'all' | 'official' | 'verified' | 'contested'

    // Dossier Tab 1: Engineering Defense Models (7 CAD models)
    activeModel: 'iron_wall',
    diagramState: 'after', // 'before' (Design) | 'after' (Collapse)
    ironWallLayers: { subterranean: true, surface: true, optics: true, air: true },
    ironWallOverlay: 'oct7', // 'design2021' | 'march2018' | 'oct7'
    ironWallSelectedId: null,
    domeSelectedTierId: null,
    domeSelectedHotspotId: null,
    zikimShowOct7: true,
    zikimSelectedId: null,
    c4iBlinded: true,
    c4iSelectedNodeId: null,
    c4iSelectedLinkIdx: null,
    c4iSelectedHotspotId: null,
    asymSelectedIdx: 0,
    asymSelectedHotspotId: null,
    trophySelectedId: null,
    funnelSelectedId: null,

    // Shared Oct 7 Timeline (Mode 2 scrubber & Dossier Tab 2 Sim)
    tickIndex: 0,
    currentTickCode: '',
    selectedSectorId: null,
    showMarchCamps: false,
    isPlaying: false,
    playTimer: null,
    playSpeedMs: 1600,

    // Dossier Tab 3: Counterfactual & Fault-Tree Lab
    activePresetId: 'oct7_actual',
    hardenedVars: {},
    labVarCat: 'all',
    labFaultFilter: null,

    // Dossier Tab 4: Warnings & Anomalies
    warningsQuery: '',
    warningsCat: 'all',
    anomaliesCat: 'all',

    // Dossier Tab 5: 2018 vs 2023 & Tech Stack
    techQuery: '',
    techLayer: 'all',

    // Dossier Tab 6: Contractors & NDAA
    contractorQuery: '',
    contractorRole: 'all',
    contractorEpistemic: 'all'
  };

  var _datasets = {}; // { ar, en, he }
  var _sceneInitialized = false;
  var _storyInitialized = false;
  var _graphInitialized = false;
  var _vaultInitialized = false;

  /* ========================================================================
     UTILITIES & I18N HELPERS
     ======================================================================== */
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
    var safe = esc(val);
    if (!safe) return '';
    return safe.replace(
      /(?:~?(?:\$|NIS\s?)[0-9][0-9.,]*[BMKbmk+]?(?:–~?(?:\$|NIS\s?)?[0-9][0-9.,]*[BMKbmk+]?)?|TASE:\s*[A-Z0-9]+|CABLE-\d{2}|W912GB-[0-9A-Z-]+|\b\d{4}-\d{2}(?:-\d{2})?\b|\b\d{2}:\d{2}(?:[–-]\d{2}:\d{2})?\b)/g,
      '<bdi dir="ltr">$&</bdi>'
    );
  }

  function getUI(lang) {
    var l = lang || state.lang || 'ar';
    var bag = global.UI_STRINGS || {};
    return bag[l] || bag.ar || bag.en || {};
  }

  function t(key) {
    var ui = getUI(state.lang);
    return (ui && typeof ui[key] === 'string') ? ui[key] : key;
  }

  function getData() {
    return _datasets[state.lang] || _datasets.ar || _datasets.en || _datasets.he || null;
  }

  function getBadgeLabel(ep) {
    var map = {
      official: 'badge_official',
      investigative: 'badge_investigative',
      disputed: 'badge_disputed',
      undisclosed: 'badge_undisclosed',
      counterfactual: 'badge_counterfactual'
    };
    return t(map[ep] || 'badge_official');
  }

  function renderBadge(ep) {
    var safe = (ep === 'official' || ep === 'investigative' || ep === 'disputed' || ep === 'undisclosed' || ep === 'counterfactual')
      ? ep : 'official';
    return '<span class="badge badge-' + safe + '">' + esc(getBadgeLabel(safe)) + '</span>';
  }

  function matchesEpistemic(ep) {
    var norm = ep || 'official';
    if (Array.isArray(state.provenanceFilters) && state.provenanceFilters.length > 0) {
      if (state.provenanceFilters.indexOf(norm) === -1) return false;
    }
    var scope = state.epistemicScope;
    if (scope === 'all') return true;
    if (scope === 'official') return norm === 'official';
    if (scope === 'verified') return norm === 'official' || norm === 'investigative';
    if (scope === 'contested') return norm === 'disputed' || norm === 'undisclosed';
    return true;
  }

  function uniqueValues(arr, prop) {
    var out = [];
    var seen = {};
    for (var i = 0; i < arr.length; i++) {
      var v = arr[i] && arr[i][prop];
      if (v && !seen[v]) {
        seen[v] = true;
        out.push(v);
      }
    }
    return out;
  }

  function phaseLabel(phase) {
    var map = {
      overnight: 'phase_overnight',
      blinding: 'phase_blinding',
      breach: 'phase_breach',
      collapse: 'phase_collapse',
      relief: 'phase_relief'
    };
    return t(map[phase] || 'phase_overnight');
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function actionButtons(spec) {
    if (global.ResearcherTools && typeof global.ResearcherTools.renderActionButtons === 'function') {
      return global.ResearcherTools.renderActionButtons(spec);
    }
    return '';
  }

  function syncUrl() {
    if (global.ResearcherTools && typeof global.ResearcherTools.syncHash === 'function') {
      global.ResearcherTools.syncHash(state);
    }
  }

  /* ========================================================================
     DATA LOADING (OFFLINE SCRIPT BUNDLES + HTTP JSON FALLBACK)
     ======================================================================== */
  function syncGlobalBundles() {
    var bundle = global.FORENSIC_DATASETS || {};
    if (bundle.ar) _datasets.ar = bundle.ar;
    if (bundle.en) _datasets.en = bundle.en;
    if (bundle.he) _datasets.he = bundle.he;
  }

  function ensureDataset(lang, callback) {
    syncGlobalBundles();
    if (_datasets[lang]) {
      callback(true);
      return;
    }
    if (typeof global.fetch === 'function' && global.location.protocol !== 'file:') {
      global.fetch('data/data-' + lang + '.json')
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(function (json) {
          _datasets[lang] = json;
          callback(true);
        })
        .catch(function () {
          callback(false);
        });
    } else {
      callback(false);
    }
  }

  function showLoadError(msg) {
    var el = document.getElementById('app-error-banner');
    if (el) {
      el.textContent = msg;
      el.classList.remove('hidden');
    }
  }

  /* ========================================================================
     THEME, STATIC I18N, MODE, POV & PERSISTENT 3D VIEWPORT MOUNTING
     ======================================================================== */
  function applyTheme(nextTheme, skipSave) {
    var theme = nextTheme === 'paper' ? 'paper' : 'ink';
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    if (!skipSave) {
      try { global.localStorage.setItem(STORAGE_THEME, theme); } catch (e) {}
    }

    var toggleBtn = document.getElementById('btn-theme-toggle');
    var toggleLbl = document.getElementById('theme-toggle-label');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', theme === 'paper' ? 'true' : 'false');
    }
    if (toggleLbl) {
      toggleLbl.setAttribute('data-i18n', theme === 'paper' ? 'theme_ink' : 'theme_paper');
      toggleLbl.textContent = t(theme === 'paper' ? 'theme_ink' : 'theme_paper');
    }

    if (global.Scene3D && _sceneInitialized) {
      global.Scene3D.setTheme(theme);
    }
  }

  function applyUiMode(nextMode, skipSave, skipUrlSync) {
    var mode = nextMode === 'expert' ? 'expert' : 'brief';
    state.uiMode = mode;
    document.body.classList.toggle('ui-expert', mode === 'expert');
    if (!skipSave) {
      try { global.localStorage.setItem(STORAGE_UI_MODE, mode); } catch (e) {}
    }

    var btns = document.querySelectorAll('#ui-mode-toggle .ui-mode-btn[data-ui-mode]');
    for (var i = 0; i < btns.length; i++) {
      var act = btns[i].getAttribute('data-ui-mode') === mode;
      btns[i].classList.toggle('active', act);
      btns[i].setAttribute('aria-pressed', act ? 'true' : 'false');
    }

    renderExpertTelemetryBar();
    if (global.LeaksVault && _vaultInitialized && typeof global.LeaksVault.render === 'function') {
      global.LeaksVault.render();
    }
    if (state.mode === 'dossier' && state.tab === 'energy') {
      renderEnergyTab();
    }
    if (global.Scene3D && _sceneInitialized && (state.mode === 'story' || state.mode === 'graph')) {
      global.requestAnimationFrame(function () { global.Scene3D.resize(); });
    }
    if (!skipUrlSync) syncUrl();
  }

  function renderExpertTelemetryBar() {
    var el = document.getElementById('expert-telemetry-metrics');
    if (!el) return;
    var data = getData() || {};
    var cableCnt = Array.isArray(data.classified_cables) ? data.classified_cables.length : 20;
    var modelCnt = data.defense_models ? Object.keys(data.defense_models).length : 7;
    var officerCnt = (data.commanders_ledger && Array.isArray(data.commanders_ledger.officers)) ? data.commanders_ledger.officers.length : 15;
    var graphCnt = (data.evidence_graph && Array.isArray(data.evidence_graph.nodes)) ? data.evidence_graph.nodes.length : 58;

    el.innerHTML =
      '<span><bdi dir="ltr">' + cableCnt + '</bdi> ' + esc(t('telemetry_cables')) + '</span>' +
      '<span class="expert-telemetry-sep">·</span>' +
      '<span><bdi dir="ltr">' + modelCnt + '</bdi> ' + esc(t('telemetry_models')) + '</span>' +
      '<span class="expert-telemetry-sep">·</span>' +
      '<span><bdi dir="ltr">' + officerCnt + '</bdi> ' + esc(t('telemetry_commanders')) + '</span>' +
      '<span class="expert-telemetry-sep">·</span>' +
      '<span><bdi dir="ltr">7,900</bdi> ' + esc(t('telemetry_censor')) + '</span>' +
      '<span class="expert-telemetry-sep">·</span>' +
      '<span><bdi dir="ltr">' + graphCnt + '</bdi> ' + esc(t('telemetry_graph')) + '</span>';

    var chips = document.querySelectorAll('#expert-provenance-filters [data-prov-tag]');
    var active = state.provenanceFilters || [];
    for (var i = 0; i < chips.length; i++) {
      var tag = chips[i].getAttribute('data-prov-tag');
      var isOn = tag === 'all' ? active.length === 0 : active.indexOf(tag) !== -1;
      chips[i].classList.toggle('active', isOn);
      chips[i].setAttribute('aria-pressed', isOn ? 'true' : 'false');
    }
  }

  function setProvenanceFilters(tags) {
    var clean = [];
    var valid = ['official', 'investigative', 'disputed', 'undisclosed', 'counterfactual'];
    if (Array.isArray(tags)) {
      for (var i = 0; i < tags.length; i++) {
        if (valid.indexOf(tags[i]) !== -1 && clean.indexOf(tags[i]) === -1) clean.push(tags[i]);
      }
    }
    state.provenanceFilters = clean;
    renderExpertTelemetryBar();
    if (global.EvidenceGraph && _graphInitialized && typeof global.EvidenceGraph.setProvenanceFilter === 'function') {
      global.EvidenceGraph.setProvenanceFilter(clean);
    }
    if (global.LeaksVault && _vaultInitialized && typeof global.LeaksVault.setProvenanceFilter === 'function') {
      global.LeaksVault.setProvenanceFilter(clean);
    }
    renderLabTab();
    renderWarningsTab();
    renderCompareTab();
    renderContractorsTab();
    renderCommandersTab();
    renderCorporateTab();
    renderEnergyTab();
    if (global.ResearcherTools) global.ResearcherTools.refreshLanguage();
  }

  function copyPermalinkWithToast(overrides) {
    if (global.ResearcherTools && typeof global.ResearcherTools.buildPermalink === 'function') {
      var url = global.ResearcherTools.buildPermalink(state, overrides);
      var msg = t('copied_link');
      if (!msg || msg === 'copied_link') msg = t('permalink_copied');
      if (typeof global.ResearcherTools.copyText === 'function') {
        global.ResearcherTools.copyText(url, msg);
      } else if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(url).then(function () { global.ResearcherTools.showToast(msg); }, function () { global.ResearcherTools.showToast(msg); });
      } else {
        global.ResearcherTools.showToast(msg);
      }
      return url;
    }
    return global.location.href;
  }

  /* ========================================================================
     SPLIT FORENSIC INSPECTOR DRAWER (window.ObservatoryDrawer)
     ======================================================================== */
  function renderDrawerContent(spec) {
    var kickerEl = document.getElementById('expert-drawer-kicker');
    var titleEl = document.getElementById('expert-drawer-title');
    var bodyEl = document.getElementById('expert-drawer-body');
    if (!bodyEl || !spec) return;

    var data = getData() || {};
    var type = spec.type || 'cable';
    var id = spec.id || '';

    if (type === 'cable') {
      var cables = Array.isArray(data.classified_cables) ? data.classified_cables : [];
      var cable = null;
      for (var i = 0; i < cables.length; i++) {
        if (cables[i].id === id) { cable = cables[i]; break; }
      }
      if (!cable && cables.length) cable = cables[0];
      if (!cable) { bodyEl.innerHTML = '<p class="kv-val">' + esc(t('inspector_empty')) + '</p>'; return; }

      if (kickerEl) kickerEl.innerHTML = '<bdi dir="ltr">' + esc(cable.id) + '</bdi> · <bdi dir="ltr">' + esc(cable.date || '') + '</bdi>';
      if (titleEl) titleEl.innerHTML = escBidi(cable.title || cable.id);

      var facts = Array.isArray(cable.disclosed_excerpts) ? cable.disclosed_excerpts : (Array.isArray(cable.disclosed_facts) ? cable.disclosed_facts : (Array.isArray(cable.excerpts) ? cable.excerpts : []));
      var redactions = Array.isArray(cable.redacted_gaps) ? cable.redacted_gaps : (Array.isArray(cable.redactions) ? cable.redactions : []);
      var srcs = Array.isArray(cable.sources) ? cable.sources : (cable.source ? [cable.source] : []);
      var clsLbl = cable.classification_label || cable.classification || '';

      bodyEl.innerHTML =
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
          renderBadge(cable.epistemic || 'investigative') +
          (clsLbl ? '<span class="badge badge-neutral">' + esc(clsLbl) + '</span>' : '') +
        '</div>' +
        '<div class="drawer-compare-grid">' +
          '<div class="drawer-pane drawer-pane-claim">' +
            '<span class="drawer-pane-label">' + esc(t('vault_claim_col')) + '</span>' +
            '<p class="kv-val">' + escBidi(cable.summary || '') + '</p>' +
            (facts.length ? '<ul class="drawer-list">' + facts.map(function (f) { return '<li>' + escBidi(f) + '</li>'; }).join('') + '</ul>' : '') +
          '</div>' +
          '<div class="drawer-pane drawer-pane-counter">' +
            '<span class="drawer-pane-label">' + esc(t('vault_counter_col')) + '</span>' +
            '<p class="kv-val">' + escBidi(cable.counter_position || cable.why_secret || '') + '</p>' +
          '</div>' +
        '</div>' +
        (redactions.length
          ? '<div class="kv-block"><span class="kv-label">' + esc(t('vault_redacted_title')) + '</span>' +
              redactions.map(function (r) { return '<div class="drawer-redacted-line">' + escBidi(r) + '</div>'; }).join('') +
            '</div>'
          : '') +
        (srcs.length ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_source')) + '</span><p class="kv-val">' + escBidi(srcs.join(' | ')) + '</p></div>' : '');
      return;
    }

    if (type === 'model') {
      var dm = data.defense_models || {};
      var mKey = VALID_MODELS.indexOf(id) !== -1 ? id : 'iron_wall';
      var model = dm[mKey] || {};
      var ui = getUI();
      if (kickerEl) kickerEl.textContent = mKey.toUpperCase();
      if (titleEl) titleEl.innerHTML = escBidi(model.title || mKey);

      var svgHtml = '';
      if (global.ModelsRenderer) {
        if (mKey === 'iron_wall') svgHtml = global.ModelsRenderer.renderIronWallModel(model, { layers: state.ironWallLayers, overlay: state.diagramState === 'before' ? 'design2021' : 'oct7', selectedId: state.ironWallSelectedId }, ui);
        else if (mKey === 'defense_dome') svgHtml = global.ModelsRenderer.renderDefenseDomeModel(model, { diagramState: state.diagramState, selectedId: state.domeSelectedTierId, selectedHotspotId: state.domeSelectedHotspotId }, ui);
        else if (mKey === 'zikim_maritime') svgHtml = global.ModelsRenderer.renderZikimMaritimeModel(model, { showOct7: state.diagramState === 'after', selectedId: state.zikimSelectedId }, ui);
        else if (mKey === 'c4i_chain') svgHtml = global.ModelsRenderer.renderC4iChainModel(model, { diagramState: state.diagramState, blinded: state.diagramState === 'after', selectedId: state.c4iSelectedNodeId, selectedHotspotId: state.c4iSelectedHotspotId }, ui);
        else if (mKey === 'asymmetry_visual') svgHtml = global.ModelsRenderer.renderAsymmetryVisualModel(model, { selectedIdx: state.asymSelectedIdx, selectedHotspotId: state.asymSelectedHotspotId }, ui);
        else if (mKey === 'trophy_top_attack') svgHtml = global.ModelsRenderer.renderTrophyTopAttackModel(model, { diagramState: state.diagramState, selectedId: state.trophySelectedId }, ui);
        else if (mKey === 'decision_secrecy_funnel') svgHtml = global.ModelsRenderer.renderDecisionSecrecyFunnelModel(model, { diagramState: state.diagramState, selectedId: state.funnelSelectedId }, ui);
      }

      var hs = Array.isArray(model.hotspots) ? model.hotspots : [];
      bodyEl.innerHTML =
        '<p class="kv-val">' + escBidi(model.summary || model.subtitle || '') + '</p>' +
        (svgHtml ? '<div class="drawer-svg-wrap">' + svgHtml + '</div>' : '') +
        (hs.length
          ? '<div class="kv-block"><span class="kv-label">' + esc(t('items_count')) + ' (<bdi dir="ltr">' + hs.length + '</bdi>)</span><ul class="drawer-list">' +
              hs.map(function (h) {
                return '<li><strong>' + escBidi(h.label || h.title || h.id) + '</strong> — ' + escBidi(h.oct7_status || h.specs || h.spec || '') + '</li>';
              }).join('') +
            '</ul></div>'
          : '');
      return;
    }

    if (type === 'commander') {
      var officers = (data.commanders_ledger && Array.isArray(data.commanders_ledger.officers)) ? data.commanders_ledger.officers : [];
      var off = null;
      for (var oi = 0; oi < officers.length; oi++) {
        if (officers[oi].id === id || officers[oi].name === id) { off = officers[oi]; break; }
      }
      if (!off && officers.length) off = officers[0];
      if (!off) { bodyEl.innerHTML = '<p class="kv-val">' + esc(t('inspector_empty')) + '</p>'; return; }
      if (kickerEl) kickerEl.textContent = off.role_oct7 || 'COMMANDER';
      if (titleEl) titleEl.innerHTML = escBidi(off.name || id);
      bodyEl.innerHTML =
        '<div>' + renderBadge(off.epistemic || 'official') + '</div>' +
        '<div class="kv-block"><span class="kv-label">Oct 7 Role</span><p class="kv-val">' + escBidi(off.role_oct7 || '') + '</p></div>' +
        '<div class="kv-block kv-amber"><span class="kv-label">2023–2026 Status</span><p class="kv-val">' + escBidi(off.status_2023_2026 || '') + '</p></div>' +
        '<div class="kv-block kv-alert"><span class="kv-label">Turgeman / Zamir Action</span><p class="kv-val">' + escBidi(off.turgeman_action || '') + '</p></div>' +
        '<div class="kv-block"><span class="kv-label">' + esc(t('field_official_record')) + '</span><p class="kv-val">' + escBidi(off.key_record || '') + '</p></div>' +
        (off.source ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_source')) + '</span><p class="kv-val">' + escBidi(off.source) + '</p></div>' : '');
      return;
    }

    if (type === 'company') {
      var corp = data.corporate_and_financial_ledger || {};
      var primes = Array.isArray(corp.us_primes) ? corp.us_primes : [];
      var local = Array.isArray(corp.local_tase_and_domestic) ? corp.local_tase_and_domestic : [];
      var ctrs = Array.isArray(data.fortification_contractors) ? data.fortification_contractors : [];
      var found = null;
      var kind = '';
      for (var p = 0; p < primes.length; p++) {
        if (primes[p].id === id || primes[p].company === id || primes[p].ticker === id) { found = primes[p]; kind = 'prime'; break; }
      }
      if (!found) {
        for (var l = 0; l < local.length; l++) {
          if (local[l].id === id || local[l].firm === id) { found = local[l]; kind = 'local'; break; }
        }
      }
      if (!found) {
        for (var c = 0; c < ctrs.length; c++) {
          if (ctrs[c].id === id || ctrs[c].name === id) { found = ctrs[c]; kind = 'contractor'; break; }
        }
      }
      if (!found) { bodyEl.innerHTML = '<p class="kv-val">' + esc(t('inspector_empty')) + '</p>'; return; }
      if (kickerEl) kickerEl.innerHTML = escBidi(found.ticker || found.ticker_or_sector || found.role_category || 'CORPORATE');
      if (titleEl) titleEl.innerHTML = escBidi(found.company || found.firm || found.name || id);
      if (kind === 'prime') {
        bodyEl.innerHTML =
          '<div>' + renderBadge('official') + '</div>' +
          '<div class="kv-block"><span class="kv-label">FY2024 Revenue / Backlog</span><p class="kv-val mono">' + escBidi((found.fy2024_revenue || '') + ' / ' + (found.backlog || '')) + '</p></div>' +
          '<div class="kv-block"><span class="kv-label">Oct 7 Nexus</span><p class="kv-val">' + escBidi(found.oct7_nexus || '') + '</p></div>' +
          (found.source ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_source')) + '</span><p class="kv-val">' + escBidi(found.source) + '</p></div>' : '');
      } else if (kind === 'local') {
        bodyEl.innerHTML =
          '<div>' + renderBadge(found.epistemic || 'official') + '</div>' +
          '<div class="kv-block"><span class="kv-label">Financial / Contract</span><p class="kv-val mono">' + escBidi(found.financial_or_contract || '') + '</p></div>' +
          '<div class="kv-block"><span class="kv-label">' + esc(t('field_role')) + '</span><p class="kv-val">' + escBidi(found.role_or_note || '') + '</p></div>' +
          (found.source ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_source')) + '</span><p class="kv-val">' + escBidi(found.source) + '</p></div>' : '');
      } else {
        bodyEl.innerHTML =
          '<div>' + renderBadge(found.epistemic || 'official') + '</div>' +
          '<div class="kv-block"><span class="kv-label">' + esc(t('col_scope')) + '</span><p class="kv-val">' + escBidi(found.scope || '') + '</p></div>' +
          (found.value_or_backlog ? '<div class="kv-block"><span class="kv-label">' + esc(t('col_value')) + '</span><p class="kv-val mono">' + escBidi(found.value_or_backlog) + '</p></div>' : '') +
          (found.source ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_source')) + '</span><p class="kv-val">' + escBidi(found.source) + '</p></div>' : '');
      }
    }
  }

  function openExpertDrawer(spec) {
    if (!spec || !spec.type) return;
    state.drawerSpec = { type: spec.type, id: spec.id || '' };
    var el = document.getElementById('expert-drawer');
    if (!el) return;
    renderDrawerContent(state.drawerSpec);
    el.classList.remove('hidden');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    if (global.Scene3D && _sceneInitialized) {
      global.requestAnimationFrame(function () { global.Scene3D.resize(); });
    }
  }

  function closeExpertDrawer() {
    state.drawerSpec = null;
    var el = document.getElementById('expert-drawer');
    if (el) {
      el.classList.add('hidden');
      el.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('drawer-open');
    if (global.Scene3D && _sceneInitialized) {
      global.requestAnimationFrame(function () { global.Scene3D.resize(); });
    }
  }

  global.ObservatoryDrawer = {
    open: openExpertDrawer,
    close: closeExpertDrawer
  };

  function setMapStyle(nextStyle, skipSave) {
    var style = nextStyle === 'carto' ? 'carto' : 'satellite';
    state.mapStyle = style;
    if (!skipSave) {
      try { global.localStorage.setItem(STORAGE_MAP_STYLE, style); } catch (e) {}
    }

    var btns = document.querySelectorAll('.stage-seg-btn[data-map-style]');
    for (var i = 0; i < btns.length; i++) {
      var act = btns[i].getAttribute('data-map-style') === style;
      btns[i].classList.toggle('active', act);
      btns[i].setAttribute('aria-pressed', act ? 'true' : 'false');
    }

    if (global.Scene3D && _sceneInitialized && typeof global.Scene3D.setMapStyle === 'function') {
      global.Scene3D.setMapStyle(style);
    }
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'en' ? 'ltr' : 'rtl';
    document.title = t('app_title');

    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n');
      els[i].textContent = t(key);
    }

    var phEls = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < phEls.length; j++) {
      var pKey = phEls[j].getAttribute('data-i18n-placeholder');
      phEls[j].setAttribute('placeholder', t(pKey));
    }

    var langBtns = document.querySelectorAll('.lang-btn[data-lang]');
    for (var k = 0; k < langBtns.length; k++) {
      var l = langBtns[k].getAttribute('data-lang');
      langBtns[k].classList.toggle('active', l === state.lang);
      langBtns[k].setAttribute('aria-pressed', l === state.lang ? 'true' : 'false');
    }

    // Keep theme toggle text showing the destination theme
    var toggleLbl = document.getElementById('theme-toggle-label');
    if (toggleLbl) {
      toggleLbl.textContent = t(state.theme === 'paper' ? 'theme_ink' : 'theme_paper');
    }

    var povSelect = document.getElementById('global-pov-select');
    if (povSelect) {
      povSelect.value = state.pov;
    }
  }

  function renderHeaderAndLegend() {
    var data = getData();
    var meta = (data && data.meta) || {};
    var titleText = meta.title || t('app_title');
    var subText = meta.subtitle || t('app_subtitle');

    var appTitleEl = document.getElementById('app-title');
    var dossierTitleEl = document.getElementById('dossier-title');
    var subEl = document.getElementById('app-subtitle');
    var updEl = document.getElementById('app-meta-updated');
    var printTitleEl = document.getElementById('print-title');
    var printSubEl = document.getElementById('print-subtitle');

    if (appTitleEl) {
      var shortTitle = t('app_title_short');
      appTitleEl.textContent = (shortTitle && shortTitle !== 'app_title_short') ? shortTitle : titleText;
    }
    if (dossierTitleEl) dossierTitleEl.textContent = titleText;
    if (subEl) subEl.textContent = subText;
    if (updEl) updEl.textContent = meta.last_updated || '2026-12-05';
    if (printTitleEl) printTitleEl.textContent = titleText;
    if (printSubEl) printSubEl.textContent = subText;

    var legEl = document.getElementById('epistemic-legend-bar');
    if (legEl) {
      var legend = Array.isArray(meta.epistemic_legend) && meta.epistemic_legend.length
        ? meta.epistemic_legend
        : [
            { id: 'official', label: t('badge_official'), color: 'var(--c-official)', desc: '' },
            { id: 'investigative', label: t('badge_investigative'), color: 'var(--c-investigative)', desc: '' },
            { id: 'disputed', label: t('badge_disputed'), color: 'var(--c-disputed)', desc: '' },
            { id: 'undisclosed', label: t('badge_undisclosed'), color: 'var(--c-undisclosed)', desc: '' },
            { id: 'counterfactual', label: t('badge_counterfactual'), color: 'var(--c-counterfactual)', desc: '' }
          ];
      var html = [];
      for (var i = 0; i < legend.length; i++) {
        var item = legend[i];
        html.push(
          '<span class="legend-badge-item" title="' + esc(item.desc || item.label) + '">' +
            '<span class="legend-swatch" style="background:' + esc(item.color || 'var(--c-investigative)') + '"></span>' +
            '<span>' + esc(item.label || getBadgeLabel(item.id)) + '</span>' +
          '</span>'
        );
      }
      legEl.innerHTML = html.join('');
    }
  }

  function mountSceneViewportForMode(modeId) {
    var viewport = document.getElementById('scene-3d-viewport');
    if (!viewport) return;

    var targetSlot = null;
    if (modeId === 'story') {
      targetSlot = document.getElementById('story-stage-slot');
    } else if (modeId === 'graph') {
      targetSlot = document.getElementById('graph-stage-slot');
    } else {
      targetSlot = document.getElementById('scene-3d-archive-pool');
    }

    if (targetSlot && viewport.parentNode !== targetSlot) {
      targetSlot.appendChild(viewport);
    }

    if ((modeId === 'story' || modeId === 'graph') && global.Scene3D && _sceneInitialized) {
      global.requestAnimationFrame(function () {
        global.Scene3D.resize();
        global.Scene3D.setLayers(state.sceneLayers);
      });
    }
  }

  function syncSceneLayerCheckboxes() {
    var cbs = document.querySelectorAll('[data-layer3d]');
    for (var i = 0; i < cbs.length; i++) {
      var k = cbs[i].getAttribute('data-layer3d');
      cbs[i].checked = !!state.sceneLayers[k];
    }
  }

  function findStorySceneById(sceneId) {
    var data = getData();
    var acts = (data && Array.isArray(data.story_acts)) ? data.story_acts : [];
    var fallback = null;
    for (var i = 0; i < acts.length; i++) {
      var scenes = Array.isArray(acts[i].scenes) ? acts[i].scenes : [];
      for (var j = 0; j < scenes.length; j++) {
        if (!fallback) fallback = scenes[j];
        if (scenes[j].id === sceneId) return scenes[j];
      }
    }
    return fallback;
  }

  function findScenePresetForNode(nodeId) {
    if (!nodeId) return null;
    var data = getData();
    var acts = (data && Array.isArray(data.story_acts)) ? data.story_acts : [];
    for (var i = 0; i < acts.length; i++) {
      var scenes = Array.isArray(acts[i].scenes) ? acts[i].scenes : [];
      for (var j = 0; j < scenes.length; j++) {
        var sc = scenes[j];
        var hn = Array.isArray(sc.highlight_nodes) ? sc.highlight_nodes : [];
        var hs = Array.isArray(sc.highlight_sectors) ? sc.highlight_sectors : [];
        if (hn.indexOf(nodeId) !== -1 || hs.indexOf(nodeId) !== -1) {
          return sc.camera_preset || null;
        }
      }
    }
    return null;
  }

  function switchMode(modeId, skipSync) {
    if (VALID_MODES.indexOf(modeId) === -1) modeId = 'story';
    var prevMode = state.mode;
    state.mode = modeId;

    var modeBtns = document.querySelectorAll('.mode-tab[data-mode]');
    for (var i = 0; i < modeBtns.length; i++) {
      var isAct = modeBtns[i].getAttribute('data-mode') === modeId;
      modeBtns[i].classList.toggle('active', isAct);
      modeBtns[i].setAttribute('aria-selected', isAct ? 'true' : 'false');
    }

    var panels = document.querySelectorAll('.mode-panel');
    for (var j = 0; j < panels.length; j++) {
      panels[j].classList.toggle('active', panels[j].id === 'mode-' + modeId + '-panel');
    }

    if (modeId !== 'story' && global.StoryEngine && _storyInitialized && global.StoryEngine.isPlaying()) {
      global.StoryEngine.pause();
    }
    if (modeId === 'story' && state.isPlaying) {
      stopPlayback();
    }

    // Re-parent shared 3D canvas cleanly without recreating WebGL context
    mountSceneViewportForMode(modeId);

    var resumeBtn = document.getElementById('btn-resume-guided');
    if (resumeBtn) {
      resumeBtn.classList.toggle('hidden', modeId !== 'story' || !state.storyFreeExplore);
    }

    var data = getData();
    if (modeId === 'story') {
      if (global.StoryEngine && _storyInitialized) {
        global.StoryEngine.render();
        if (prevMode !== 'story' || (state.activeSceneId && state.activeSceneId !== 's01')) {
          var targetSceneId = state.activeSceneId || 's01';
          global.requestAnimationFrame(function () {
            if (global.StoryEngine && typeof global.StoryEngine.scrollToScene === 'function') {
              global.StoryEngine.scrollToScene(targetSceneId);
            }
          });
        }
      }
      if (global.Scene3D && _sceneInitialized) {
        var sc = findStorySceneById(state.activeSceneId);
        if (sc && sc.camera_preset && !state.storyFreeExplore) {
          applyPresetToScene(sc);
        }
        global.Scene3D.setPovLens(state.pov, data && data.evidence_graph);
      }
      syncStoryDissectionTheater();
      applySim3dToScene();
    } else if (modeId === 'graph') {
      if (global.EvidenceGraph && _graphInitialized) {
        global.EvidenceGraph.render();
      }
      renderGraphTickScrubber();
      if (global.Scene3D && _sceneInitialized && data) {
        var ticks = Array.isArray(data.timeline_ticks) ? data.timeline_ticks : [];
        var tick = ticks[clamp(state.tickIndex, 0, Math.max(0, ticks.length - 1))] || null;
        global.Scene3D.setTick(tick, data.sectors || []);
        global.Scene3D.setPovLens(state.pov, data.evidence_graph);
      }
      applySim3dToScene();
    } else if (modeId === 'dossier') {
      applySim3dToScene();
      switchTab(state.tab, true);
    } else if (modeId === 'vault') {
      applySim3dToScene();
      if (global.LeaksVault && _vaultInitialized) {
        if (typeof global.LeaksVault.render === 'function') {
          global.LeaksVault.render();
        }
        if (state.activeCableId && typeof global.LeaksVault.selectCable === 'function') {
          global.LeaksVault.selectCable(state.activeCableId);
        }
      }
    }

    if (!skipSync) syncUrl();
  }

  function setPovLens(povId, skipSync) {
    if (VALID_POVS.indexOf(povId) === -1) povId = 'neutral';
    state.pov = povId;

    var povSelect = document.getElementById('global-pov-select');
    if (povSelect && povSelect.value !== povId) {
      povSelect.value = povId;
    }

    var data = getData();
    if (global.Scene3D && _sceneInitialized) {
      global.Scene3D.setPovLens(povId, data && data.evidence_graph);
    }
    if (global.EvidenceGraph && _graphInitialized) {
      global.EvidenceGraph.setPovLens(povId);
    }
    if (global.StoryEngine && _storyInitialized) {
      global.StoryEngine.render();
    }

    if (!skipSync) syncUrl();
  }

  function switchTab(tabId, skipSync) {
    if (VALID_TABS.indexOf(tabId) === -1) tabId = 'models';
    state.tab = tabId;

    var tabBtns = document.querySelectorAll('.nav-tab[data-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      var active = tabBtns[i].getAttribute('data-tab') === tabId;
      tabBtns[i].classList.toggle('active', active);
      tabBtns[i].setAttribute('aria-selected', active ? 'true' : 'false');
    }

    var panels = document.querySelectorAll('.tab-panel');
    for (var j = 0; j < panels.length; j++) {
      panels[j].classList.toggle('active', panels[j].id === 'tab-' + tabId);
    }

    if (tabId !== 'sim' && state.mode === 'dossier' && state.isPlaying) {
      stopPlayback();
    }

    if (!skipSync) syncUrl();
  }

  function switchLanguage(nextLang) {
    if (nextLang !== 'ar' && nextLang !== 'he' && nextLang !== 'en') return;
    ensureDataset(nextLang, function (ok) {
      if (!ok) {
        if (global.ResearcherTools) {
          global.ResearcherTools.showToast(nextLang.toUpperCase() + ' pack unavailable');
        }
        return;
      }
      state.lang = nextLang;
      try { global.localStorage.setItem(STORAGE_LANG, nextLang); } catch (e) {}

      state.warningsCat = 'all';
      state.anomaliesCat = 'all';
      state.techLayer = 'all';
      state.contractorRole = 'all';
      state.labVarCat = 'all';
      state.labFaultFilter = null;

      applyStaticI18n();
      renderAll();
      if (global.Scene3D && _sceneInitialized) {
        global.Scene3D.setData(getData(), getUI(state.lang));
      }
      if (global.StoryEngine && _storyInitialized) {
        global.StoryEngine.render();
      }
      if (global.EvidenceGraph && _graphInitialized) {
        global.EvidenceGraph.render();
      }
      if (global.LeaksVault && _vaultInitialized && typeof global.LeaksVault.render === 'function') {
        global.LeaksVault.render();
      }
      renderExpertTelemetryBar();
      if (state.drawerSpec) renderDrawerContent(state.drawerSpec);
      syncStoryDissectionTheater();
      applySim3dToScene();
      if (global.Scene3D && _sceneInitialized && (state.mode === 'story' || state.mode === 'graph')) {
        global.requestAnimationFrame(function () {
          global.Scene3D.resize();
        });
      }
      if (global.ResearcherTools) global.ResearcherTools.refreshLanguage();
      syncUrl();
    });
  }

  /* ========================================================================
     3D SCENE, STORY ENGINE & EVIDENCE GRAPH CALLBACKS
     ======================================================================== */
  function applyPresetToScene(sceneObj) {
    if (!sceneObj || !global.Scene3D || !_sceneInitialized) return;
    var cp = sceneObj.camera_preset || {};
    if (cp.layers) {
      var keys = ['subterranean', 'surface', 'c4i', 'forces', 'anomalies'];
      for (var i = 0; i < keys.length; i++) {
        if (typeof cp.layers[keys[i]] === 'boolean') {
          state.sceneLayers[keys[i]] = cp.layers[keys[i]];
        }
      }
      syncSceneLayerCheckboxes();
    }
    var preset = {};
    for (var prop in cp) {
      if (Object.prototype.hasOwnProperty.call(cp, prop)) {
        preset[prop] = cp[prop];
      }
    }
    preset.mode = cp.mode || 'perimeter';
    preset.scene_3d = sceneObj.scene_3d || cp.scene_3d || null;
    preset.tick_code = cp.tick_code || 'baseline';
    preset.layers = state.sceneLayers;
    preset.highlight_sectors = sceneObj.highlight_sectors || [];
    preset.highlight_nodes = sceneObj.highlight_nodes || [];
    preset.show_march_camps = !!cp.show_march_camps;
    global.Scene3D.applyScenePreset(preset);
  }

  function getDissectionKindForScene(sceneId) {
    if (sceneId === 's02') return 'iron_wall';
    if (sceneId === 's03') return 'zikim_ndaa';
    if (sceneId === 's10') return 'c4i_chain';
    return null;
  }

  function renderStoryDissectionContent(overlayEl, kind) {
    var data = getData();
    if (!data || !global.ModelsRenderer) return;
    var ui = getUI(state.lang);
    var dm = data.defense_models || {};

    if (kind === 'iron_wall') {
      var iwModel = dm.iron_wall;
      if (!iwModel) return;
      var iwHotspots = Array.isArray(iwModel.hotspots) ? iwModel.hotspots : [];
      if (!state.ironWallSelectedId && iwHotspots.length) state.ironWallSelectedId = iwHotspots[0].id;
      var selIw = iwHotspots[0] || null;
      for (var i = 0; i < iwHotspots.length; i++) {
        if (iwHotspots[i].id === state.ironWallSelectedId) { selIw = iwHotspots[i]; break; }
      }
      var L = state.ironWallLayers;
      var ov = state.ironWallOverlay;
      overlayEl.innerHTML =
        '<div class="dissection-bar">' +
          '<h3 class="dissection-title">' + esc(iwModel.title || t('model_iron_wall')) + '</h3>' +
          '<div class="dissection-tools">' +
            '<button type="button" class="dissection-tool-btn' + (L.subterranean ? ' active' : '') + '" data-d-iw-layer="subterranean">' + esc(t('layer_subterranean')) + '</button>' +
            '<button type="button" class="dissection-tool-btn' + (L.surface ? ' active' : '') + '" data-d-iw-layer="surface">' + esc(t('layer_surface')) + '</button>' +
            '<button type="button" class="dissection-tool-btn' + (L.optics ? ' active' : '') + '" data-d-iw-layer="optics">' + esc(t('layer_optics')) + '</button>' +
            '<button type="button" class="dissection-tool-btn' + (L.air ? ' active' : '') + '" data-d-iw-layer="air">' + esc(t('layer_air')) + '</button>' +
            '<button type="button" class="dissection-tool-btn' + (ov === 'design2021' ? ' active' : '') + '" data-d-iw-ov="design2021">' + esc(t('overlay_design_2021')) + '</button>' +
            '<button type="button" class="dissection-tool-btn' + (ov === 'march2018' ? ' active' : '') + '" data-d-iw-ov="march2018">' + esc(t('overlay_march_2018')) + '</button>' +
            '<button type="button" class="dissection-tool-btn is-alert' + (ov === 'oct7' ? ' active' : '') + '" data-d-iw-ov="oct7">' + esc(t('overlay_oct7_breach')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="dissection-body">' +
          global.ModelsRenderer.renderIronWallModel(iwModel, { layers: L, overlay: ov, selectedId: state.ironWallSelectedId }, ui) +
        '</div>' +
        (selIw
          ? '<div class="dissection-caption">' +
              '<div class="dissection-caption-main">' +
                '<strong>' + esc(selIw.label) + '</strong> — ' + esc(selIw.specs || '') +
                (selIw.oct7_status ? '<span class="dissection-caption-alert">' + esc(selIw.oct7_status) + '</span>' : '') +
              '</div>' +
              '<div class="dissection-caption-meta">' + renderBadge(selIw.epistemic || 'official') + '</div>' +
            '</div>'
          : '');

      overlayEl.querySelectorAll('[data-hotspot-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.ironWallSelectedId = el.getAttribute('data-hotspot-id');
          renderStoryDissectionContent(overlayEl, kind);
        });
      });
      overlayEl.querySelectorAll('[data-d-iw-layer]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var lk = btn.getAttribute('data-d-iw-layer');
          state.ironWallLayers[lk] = !state.ironWallLayers[lk];
          renderStoryDissectionContent(overlayEl, kind);
        });
      });
      overlayEl.querySelectorAll('[data-d-iw-ov]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.ironWallOverlay = btn.getAttribute('data-d-iw-ov');
          renderStoryDissectionContent(overlayEl, kind);
        });
      });
      return;
    }

    if (kind === 'zikim_ndaa') {
      var zModel = dm.zikim_maritime || {};
      var zHotspots = Array.isArray(zModel.hotspots) ? zModel.hotspots : [];
      if (!state.zikimSelectedId && zHotspots.length) state.zikimSelectedId = zHotspots[0].id;
      var selZ = zHotspots[0] || null;
      for (var zi = 0; zi < zHotspots.length; zi++) {
        if (zHotspots[zi].id === state.zikimSelectedId) { selZ = zHotspots[zi]; break; }
      }
      var ndaa = data.ndaa_funding || {};
      var antiArr = Array.isArray(ndaa.anti_tunnel) ? ndaa.anti_tunnel : [];
      var cuasArr = Array.isArray(ndaa.counter_uas) ? ndaa.counter_uas : [];
      var antiPre = 0, cuasPre = 0;
      antiArr.forEach(function (r) { if (String(r.fy) <= 'FY2023') antiPre += Number(r.amount_m) || 0; });
      cuasArr.forEach(function (r) { if (String(r.fy) <= 'FY2023') cuasPre += Number(r.amount_m) || 0; });

      overlayEl.innerHTML =
        '<div class="dissection-split-grid">' +
          '<div class="dissection-pane">' +
            '<div class="dissection-pane-head">' +
              '<h3 class="dissection-pane-title">' + esc(zModel.title || t('model_zikim')) + '</h3>' +
              '<button type="button" class="dissection-tool-btn is-alert' + (state.zikimShowOct7 ? ' active' : '') + '" data-d-zikim-oct7="1">' + esc(t('zikim_toggle_oct7')) + '</button>' +
            '</div>' +
            '<div class="dissection-pane-svg">' +
              global.ModelsRenderer.renderZikimMaritimeModel(zModel, { showOct7: state.zikimShowOct7, selectedId: state.zikimSelectedId }, ui) +
            '</div>' +
          '</div>' +
          '<div class="dissection-pane">' +
            '<div class="dissection-pane-head">' +
              '<h3 class="dissection-pane-title">' + esc(t('dissection_ndaa_title')) + '</h3>' +
            '</div>' +
            '<div class="dissection-pane-svg">' +
              global.ModelsRenderer.renderNdaaChart(ndaa, ui) +
            '</div>' +
            '<div class="dissection-ndaa-strip">' +
              '<div class="dissection-ndaa-stat" data-tone="good"><span class="dissection-ndaa-val"><bdi dir="ltr">$' + antiPre.toFixed(0) + 'M</bdi></span><span class="dissection-ndaa-lbl">' + esc(t('ndaa_anti_tunnel')) + '</span></div>' +
              '<div class="dissection-ndaa-stat" data-tone="info"><span class="dissection-ndaa-val"><bdi dir="ltr">$' + cuasPre.toFixed(0) + 'M</bdi></span><span class="dissection-ndaa-lbl">' + esc(t('ndaa_counter_uas')) + '</span></div>' +
              '<div class="dissection-ndaa-stat" data-tone="warn"><span class="dissection-ndaa-val"><bdi dir="ltr">' + esc(ndaa.pre_oct7_ratio || '3.6:1') + '</bdi></span><span class="dissection-ndaa-lbl">' + esc(t('ndaa_ratio_label')) + '</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        (selZ
          ? '<div class="dissection-caption">' +
              '<div class="dissection-caption-main">' +
                '<strong>' + esc(selZ.label) + '</strong> — ' + esc(selZ.specs || '') +
                (selZ.oct7_status ? '<span class="dissection-caption-alert">' + esc(selZ.oct7_status) + '</span>' : '') +
              '</div>' +
              '<div class="dissection-caption-meta">' + renderBadge(selZ.epistemic || 'official') + '</div>' +
            '</div>'
          : '');

      overlayEl.querySelectorAll('[data-hotspot-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.zikimSelectedId = el.getAttribute('data-hotspot-id');
          renderStoryDissectionContent(overlayEl, kind);
        });
      });
      var zBtn = overlayEl.querySelector('[data-d-zikim-oct7]');
      if (zBtn) {
        zBtn.addEventListener('click', function () {
          state.zikimShowOct7 = !state.zikimShowOct7;
          renderStoryDissectionContent(overlayEl, kind);
        });
      }
      return;
    }

    if (kind === 'c4i_chain') {
      var cModel = dm.c4i_chain;
      if (!cModel) return;
      var cNodes = Array.isArray(cModel.nodes) ? cModel.nodes : [];
      var cLinks = Array.isArray(cModel.links) ? cModel.links : [];
      if (!state.c4iSelectedNodeId && state.c4iSelectedLinkIdx === null && cNodes.length) {
        state.c4iSelectedNodeId = cNodes[0].id;
      }
      var capTitle = '';
      var capDesc = '';
      var capAlert = '';
      var capEp = 'official';
      if (state.c4iSelectedLinkIdx !== null && cLinks[state.c4iSelectedLinkIdx]) {
        var lnk = cLinks[state.c4iSelectedLinkIdx];
        capTitle = (lnk.from || '') + ' -> ' + (lnk.to || '') + (lnk.label ? ' (' + lnk.label + ')' : '');
        capDesc = lnk.mechanism || '';
        capAlert = state.dissectionC4iBlinded ? (lnk.oct7_failure || '') : '';
        capEp = lnk.epistemic || 'official';
      } else {
        var selN = cNodes[0] || null;
        for (var ci = 0; ci < cNodes.length; ci++) {
          if (cNodes[ci].id === state.c4iSelectedNodeId) { selN = cNodes[ci]; break; }
        }
        if (selN) {
          capTitle = selN.label || selN.id;
          capDesc = state.dissectionC4iBlinded ? (selN.blinded_status || selN.role || '') : (selN.nominal_status || selN.role || '');
          capAlert = selN.vulnerability || '';
          capEp = selN.epistemic || 'official';
        }
      }

      overlayEl.innerHTML =
        '<div class="dissection-bar">' +
          '<h3 class="dissection-title">' + esc(cModel.title || t('model_c4i')) + '</h3>' +
          '<div class="dissection-tools">' +
            '<button type="button" class="dissection-tool-btn' + (!state.dissectionC4iBlinded ? ' active' : '') + '" data-d-c4i="nominal">' + esc(t('c4i_nominal')) + '</button>' +
            '<button type="button" class="dissection-tool-btn is-alert' + (state.dissectionC4iBlinded ? ' active' : '') + '" data-d-c4i="blinded">' + esc(t('c4i_blinded')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="dissection-body">' +
          global.ModelsRenderer.renderC4iChainModel(cModel, {
            blinded: state.dissectionC4iBlinded,
            selectedId: state.c4iSelectedNodeId,
            selectedLinkIdx: state.c4iSelectedLinkIdx
          }, ui) +
        '</div>' +
        (capTitle
          ? '<div class="dissection-caption">' +
              '<div class="dissection-caption-main">' +
                '<strong>' + esc(capTitle) + '</strong> — ' + esc(capDesc) +
                (capAlert ? '<span class="dissection-caption-alert">' + esc(capAlert) + '</span>' : '') +
              '</div>' +
              '<div class="dissection-caption-meta">' + renderBadge(capEp) + '</div>' +
            '</div>'
          : '');

      overlayEl.querySelectorAll('[data-c4i-node]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.c4iSelectedNodeId = el.getAttribute('data-c4i-node');
          state.c4iSelectedLinkIdx = null;
          renderStoryDissectionContent(overlayEl, kind);
        });
      });
      overlayEl.querySelectorAll('[data-c4i-link]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.c4iSelectedLinkIdx = Number(el.getAttribute('data-c4i-link'));
          state.c4iSelectedNodeId = null;
          renderStoryDissectionContent(overlayEl, kind);
        });
      });
      overlayEl.querySelectorAll('[data-d-c4i]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.dissectionC4iBlinded = btn.getAttribute('data-d-c4i') === 'blinded';
          renderStoryDissectionContent(overlayEl, kind);
        });
      });
    }
  }

  function syncStoryDissectionTheater() {
    var overlayEl = document.getElementById('story-dissection-overlay');
    var toggleGroup = document.getElementById('story-dissection-toggle');
    var mapStyleSeg = document.getElementById('story-map-style-seg');
    if (!overlayEl) return;

    var kind = state.mode === 'story' ? getDissectionKindForScene(state.activeSceneId) : null;
    var showDissection = !!kind && state.storyDissectionOverride !== 'map';

    if (toggleGroup) {
      toggleGroup.classList.toggle('hidden', !kind);
      var viewBtns = toggleGroup.querySelectorAll('[data-stage-view]');
      for (var i = 0; i < viewBtns.length; i++) {
        var v = viewBtns[i].getAttribute('data-stage-view');
        var act = (showDissection && v === 'dissection') || (!showDissection && v === 'map');
        viewBtns[i].classList.toggle('active', act);
        viewBtns[i].setAttribute('aria-pressed', act ? 'true' : 'false');
      }
    }
    if (mapStyleSeg) {
      mapStyleSeg.classList.toggle('hidden', showDissection);
    }

    if (!showDissection) {
      var wasVisible = !overlayEl.classList.contains('hidden');
      overlayEl.classList.add('hidden');
      overlayEl.innerHTML = '';
      if (wasVisible && state.mode === 'story' && global.Scene3D && _sceneInitialized) {
        global.requestAnimationFrame(function () {
          global.Scene3D.resize();
        });
      }
      return;
    }

    overlayEl.classList.remove('hidden');
    overlayEl.setAttribute('data-dissection-kind', kind);
    renderStoryDissectionContent(overlayEl, kind);
  }

  function openCable(cableId) {
    if (cableId) state.activeCableId = cableId;
    switchMode('vault', true);
    if (global.LeaksVault && _vaultInitialized) {
      if (state.activeCableId && typeof global.LeaksVault.selectCable === 'function') {
        global.LeaksVault.selectCable(state.activeCableId);
      } else if (typeof global.LeaksVault.render === 'function') {
        global.LeaksVault.render();
      }
    }
    syncUrl();
  }

  function isSim3dCounterfactual() {
    var s = state.sim3d;
    if (!s) return false;
    return s.preset !== 'oct7_actual' || !!(s.vars.v1_troops || s.vars.v4_cuas || s.vars.v3_balloon || s.vars.v8_iaf);
  }

  var SIM3D_TO_LAB_PRESET = {
    oct7_actual: 'oct7_actual',
    normal_2021: 'normal_2021_day',
    march_2018: 'march_of_return_posture'
  };

  var LAB_TO_SIM3D_PRESET = {
    oct7_actual: 'oct7_actual',
    normal_2021_day: 'normal_2021',
    march_of_return_posture: 'march_2018'
  };

  function resetSim3dState() {
    state.sim3dExplicit = false;
    state.sim3d.preset = 'oct7_actual';
    state.sim3d.vars.v1_troops = false;
    state.sim3d.vars.v4_cuas = false;
    state.sim3d.vars.v3_balloon = false;
    state.sim3d.vars.v8_iaf = false;
  }

  function ensureAssaultTickForMode2() {
    if (state.mode !== 'graph') return;
    if (state.tickIndex >= 7) return;
    var data = getData();
    var ticks = (data && Array.isArray(data.timeline_ticks)) ? data.timeline_ticks : [];
    if (!ticks.length) return;
    var targetIdx = Math.min(13, ticks.length - 1);
    for (var i = 0; i < ticks.length; i++) {
      if (ticks[i].time_code === '07:30') { targetIdx = i; break; }
    }
    state.tickIndex = targetIdx;
    state.currentTickCode = ticks[targetIdx].time_code || ticks[targetIdx].time || '07:30';
    renderGraphTickScrubber();
    renderSimulationTab();
    if (global.Scene3D && _sceneInitialized) {
      global.Scene3D.setTick(ticks[targetIdx], data.sectors || []);
    }
  }

  function syncSim3dToLab() {
    var data = getData();
    var presets = (data && Array.isArray(data.scenario_presets)) ? data.scenario_presets : [];
    var labPresetId = SIM3D_TO_LAB_PRESET[state.sim3d.preset] || 'oct7_actual';
    state.activePresetId = labPresetId;
    var nextHard = {};
    for (var i = 0; i < presets.length; i++) {
      if (presets[i].id === labPresetId && Array.isArray(presets[i].active_hardened_vars)) {
        for (var k = 0; k < presets[i].active_hardened_vars.length; k++) {
          nextHard[presets[i].active_hardened_vars[k]] = true;
        }
        break;
      }
    }
    nextHard.V1 = !!state.sim3d.vars.v1_troops;
    nextHard.V4 = !!state.sim3d.vars.v4_cuas;
    nextHard.V3 = !!state.sim3d.vars.v3_balloon;
    nextHard.V8 = !!state.sim3d.vars.v8_iaf;
    state.hardenedVars = nextHard;
    renderLabTab();
  }

  function syncLabToSim3d() {
    var mapped = LAB_TO_SIM3D_PRESET[state.activePresetId] || 'oct7_actual';
    state.sim3d.preset = mapped;
    state.sim3d.vars.v1_troops = !!state.hardenedVars.V1;
    state.sim3d.vars.v4_cuas = !!state.hardenedVars.V4;
    state.sim3d.vars.v3_balloon = !!state.hardenedVars.V3;
    state.sim3d.vars.v8_iaf = !!state.hardenedVars.V8;
    state.sim3dExplicit = true;
    applySim3dToScene();
  }

  function setSim3dPreset(presetId) {
    if (presetId !== 'oct7_actual' && presetId !== 'normal_2021' && presetId !== 'march_2018') {
      presetId = 'oct7_actual';
    }
    state.sim3dExplicit = true;
    state.sim3d.preset = presetId;
    if (presetId === 'oct7_actual') {
      state.sim3d.vars.v1_troops = false;
      state.sim3d.vars.v4_cuas = false;
      state.sim3d.vars.v3_balloon = false;
      state.sim3d.vars.v8_iaf = false;
    } else if (presetId === 'normal_2021') {
      state.sim3d.vars.v1_troops = true;
      state.sim3d.vars.v4_cuas = false;
      state.sim3d.vars.v3_balloon = true;
      state.sim3d.vars.v8_iaf = false;
    } else if (presetId === 'march_2018') {
      state.sim3d.vars.v1_troops = true;
      state.sim3d.vars.v4_cuas = false;
      state.sim3d.vars.v3_balloon = true;
      state.sim3d.vars.v8_iaf = true;
    }
    ensureAssaultTickForMode2();
    syncSim3dToLab();
    applySim3dToScene();
  }

  function toggleSim3dVar(varKey) {
    if (!Object.prototype.hasOwnProperty.call(state.sim3d.vars, varKey)) return;
    state.sim3dExplicit = true;
    state.sim3d.vars[varKey] = !state.sim3d.vars[varKey];
    ensureAssaultTickForMode2();
    syncSim3dToLab();
    applySim3dToScene();
  }

  function isPureSim3dPreset() {
    var p = state.sim3d.preset;
    var v = state.sim3d.vars;
    if (p === 'oct7_actual') return !v.v1_troops && !v.v4_cuas && !v.v3_balloon && !v.v8_iaf;
    if (p === 'normal_2021') return !!v.v1_troops && !v.v4_cuas && !!v.v3_balloon && !v.v8_iaf;
    if (p === 'march_2018') return !!v.v1_troops && !v.v4_cuas && !!v.v3_balloon && !!v.v8_iaf;
    return false;
  }

  function localizedRoute232State(code) {
    var lang = state.lang || 'ar';
    if (lang === 'en') {
      return code === 'open' ? 'Open (relief corridors)' : (code === 'contested' ? 'Contested / partial relief' : 'Cut by mobile ambushes');
    }
    if (lang === 'he') {
      return code === 'open' ? 'פתוח (מסדרונות סיוע)' : (code === 'contested' ? 'בלחימה / תגבור חלקי' : 'חסום במארבים ניידים');
    }
    return code === 'open' ? 'مفتوح (ممرات إمداد)' : (code === 'contested' ? 'مشتبك / إمداد جزئي' : 'مقطوع بكمائن متحركة');
  }

  function renderSim3dOutcomeStrip(barVisible) {
    var outEl = document.getElementById('sim3d-outcome-strip');
    if (!outEl) return;
    if (!barVisible) {
      outEl.innerHTML = '';
      return;
    }
    var m = (global.Scene3D && _sceneInitialized && typeof global.Scene3D.getSimulationMetrics === 'function')
      ? global.Scene3D.getSimulationMetrics()
      : null;
    var data = getData();
    var profiles = (data && data.scenario_3d_profiles) || {};
    var prof = profiles[state.sim3d.preset] || null;
    var purePreset = isPureSim3dPreset();

    var holding = (m && typeof m.holding === 'number') ? m.holding : (state.sim3d.preset === 'march_2018' ? 10 : (state.sim3d.preset === 'normal_2021' ? 5 : 0));
    var contested = (m && typeof m.contested === 'number') ? m.contested : (state.sim3d.preset === 'march_2018' ? 2 : (state.sim3d.preset === 'normal_2021' ? 7 : 0));
    var breached = (m && typeof m.breached === 'number') ? m.breached : (state.sim3d.preset === 'oct7_actual' ? 12 : 0);
    var c2Pct = (m && typeof m.c2Pct === 'number') ? m.c2Pct : (state.sim3d.preset === 'march_2018' ? 88 : (state.sim3d.preset === 'normal_2021' ? 62 : 18));

    var lblHold = t('sim3d_out_holding');
    var lblCont = t('sim3d_out_contested');
    var lblBrch = t('sim3d_out_breached');
    var lblC2 = t('sim3d_out_c2');
    var lblR232 = t('sim3d_out_route232');
    var r232Txt = (purePreset && prof && prof.route232_status)
      ? prof.route232_status
      : localizedRoute232State((m && m.route232State) || (state.sim3d.preset === 'march_2018' ? 'open' : (state.sim3d.preset === 'normal_2021' ? 'contested' : 'cut')));

    var diffTxt = '';
    if (purePreset && prof && prof.diff_vs_oct7) {
      diffTxt = prof.diff_vs_oct7;
    } else {
      var activeLabels = [];
      if (state.sim3d.vars.v1_troops) activeLabels.push(t('sim3d_var_troops'));
      if (state.sim3d.vars.v4_cuas) activeLabels.push(t('sim3d_var_cuas'));
      if (state.sim3d.vars.v3_balloon) activeLabels.push(t('sim3d_var_balloon'));
      if (state.sim3d.vars.v8_iaf) activeLabels.push(t('sim3d_var_iaf'));
      diffTxt = t('sim3d_out_diff') + ': ' + (activeLabels.length ? activeLabels.join(' + ') : t('sim3d_preset_oct7'));
    }

    outEl.innerHTML =
      '<span class="sim3d-out-counts">' +
        '<span class="sim3d-out-hold">' + esc(lblHold) + ' <bdi dir="ltr">' + holding + '</bdi></span>' +
        '<span>|</span>' +
        '<span class="sim3d-out-cont">' + esc(lblCont) + ' <bdi dir="ltr">' + contested + '</bdi></span>' +
        '<span>|</span>' +
        '<span class="sim3d-out-brch">' + esc(lblBrch) + ' <bdi dir="ltr">' + breached + '/12</bdi></span>' +
      '</span>' +
      '<span class="sim3d-out-meta">' + esc(lblC2) + ': <bdi dir="ltr">' + c2Pct + '%</bdi></span>' +
      (r232Txt ? '<span class="sim3d-out-meta">' + esc(lblR232) + ': ' + esc(r232Txt) + '</span>' : '') +
      (diffTxt ? '<span class="sim3d-out-diff">' + esc(diffTxt) + '</span>' : '');
  }

  function buildLocalizedSimHudMetrics() {
    var lang = state.lang || 'ar';
    var p = state.sim3d.preset;
    var v = state.sim3d.vars;
    var is2018 = p === 'march_2018';
    var is2021 = p === 'normal_2021';
    var reinforced = is2018 || is2021 || v.v1_troops;

    if (lang === 'en') {
      return {
        troops: is2018 ? '~2,500+ (High Alert)' : (reinforced ? '~1,500+ (2× Reserve)' : '767 (~12–14 tanks)'),
        c4i: v.v4_cuas ? 'Hardened C-UAS' : (v.v3_balloon ? 'SkyStar Online' : (is2018 ? 'Layered 65 km' : 'Partial C4I')),
        breaches: is2018 ? '0 overrun (10/2/0)' : (v.v4_cuas && reinforced ? 'Reduced (5/7/0)' : (reinforced ? 'Contested (5/7/0)' : '12/12 breached')),
        attackers: v.v8_iaf || is2018 ? 'IAF Intercept Active' : 'Model Counterfactual'
      };
    }
    if (lang === 'he') {
      return {
        troops: is2018 ? '~2,500+ (כוננות 2018)' : (reinforced ? '~1,500+ (כוח ×2)' : '767 (12–14 טנקים)'),
        c4i: v.v4_cuas ? 'הגנת C-UAS פעילה' : (v.v3_balloon ? 'בלון SkyStar פעיל' : (is2018 ? 'כיסוי מלא 65 ק"מ' : 'C4I חלקי')),
        breaches: is2018 ? '0 פריצות (10/2/0)' : (reinforced ? 'בלימה חלקית (5/7/0)' : '12/12 נפרצו'),
        attackers: v.v8_iaf || is2018 ? 'יירוט חיל אוויר פעיל' : 'מודל השוואתי'
      };
    }
    return {
      troops: is2018 ? '~2,500+ (استنفار 2018)' : (reinforced ? '~1,500+ (قوات ×2)' : '767 (12–14 دبابة)'),
      c4i: v.v4_cuas ? 'دفاع C-UAS نشط' : (v.v3_balloon ? 'منطاد SkyStar نشط' : (is2018 ? 'تغطية 65 كم كاملة' : 'اتصال C4I جزئي')),
      breaches: is2018 ? 'احتواء تام (10/2/0)' : (reinforced ? 'اشتباك محدود (5/7/0)' : '12/12 مخترق'),
      attackers: v.v8_iaf || is2018 ? 'اعتراض جوي نشط' : 'مقارنة بنيوية'
    };
  }

  function applySim3dToScene() {
    var simBar = document.getElementById('sim3d-bar');
    var storySlot = document.getElementById('story-sim3d-slot');
    var graphSlot = document.getElementById('graph-sim3d-slot');
    var archivePool = document.getElementById('scene-3d-archive-pool');

    var showInStory = state.mode === 'story' && !!state.storyFreeExplore;
    var showInGraph = state.mode === 'graph';
    var barVisible = showInStory || showInGraph;

    var prevStoryHidden = storySlot ? storySlot.classList.contains('hidden') : true;
    if (storySlot) {
      storySlot.classList.toggle('hidden', !showInStory);
    }

    if (simBar) {
      var targetSlot = showInGraph ? graphSlot : (showInStory ? storySlot : archivePool);
      if (targetSlot && simBar.parentNode !== targetSlot) {
        targetSlot.appendChild(simBar);
      }
    }

    var cfActive = barVisible && isSim3dCounterfactual();
    var simActive = barVisible && (cfActive || state.sim3dExplicit || (showInGraph && state.tickIndex >= 7));
    if (simBar) {
      simBar.classList.toggle('is-counterfactual', cfActive);
      var pBtns = simBar.querySelectorAll('[data-sim3d-preset]');
      for (var i = 0; i < pBtns.length; i++) {
        var pAct = pBtns[i].getAttribute('data-sim3d-preset') === state.sim3d.preset;
        pBtns[i].classList.toggle('active', pAct);
        pBtns[i].setAttribute('aria-pressed', pAct ? 'true' : 'false');
      }
      var vBtns = simBar.querySelectorAll('[data-sim3d-var]');
      for (var j = 0; j < vBtns.length; j++) {
        var vk = vBtns[j].getAttribute('data-sim3d-var');
        var vAct = !!state.sim3d.vars[vk];
        vBtns[j].classList.toggle('active', vAct);
        vBtns[j].setAttribute('aria-pressed', vAct ? 'true' : 'false');
      }
      var badge = document.getElementById('sim3d-cf-badge');
      if (badge) badge.classList.toggle('hidden', !cfActive);
    }

    if (global.Scene3D && _sceneInitialized && typeof global.Scene3D.setScenarioSimulation === 'function') {
      global.Scene3D.setScenarioSimulation(simActive ? {
        preset: state.sim3d.preset,
        forceAssaultView: true,
        vars: {
          v1_troops: !!state.sim3d.vars.v1_troops,
          v4_cuas: !!state.sim3d.vars.v4_cuas,
          v3_balloon: !!state.sim3d.vars.v3_balloon,
          v8_iaf: !!state.sim3d.vars.v8_iaf
        }
      } : null);
    }

    renderSim3dOutcomeStrip(barVisible);

    // Update live HUD in Mode 1 Free Explore while counterfactual is active
    var hudRoot = document.querySelector('#story-hud-container .se-hud');
    if (hudRoot) {
      if (showInStory && cfActive) {
        hudRoot.classList.add('is-counterfactual');
        var metrics = buildLocalizedSimHudMetrics();
        var keys = ['troops', 'c4i', 'breaches', 'attackers'];
        for (var k = 0; k < keys.length; k++) {
          var valEl = hudRoot.querySelector('[data-hud-key="' + keys[k] + '"] .se-hud-val');
          if (valEl && metrics[keys[k]]) valEl.textContent = metrics[keys[k]];
        }
      } else if (hudRoot.classList.contains('is-counterfactual')) {
        hudRoot.classList.remove('is-counterfactual');
        if (global.StoryEngine && _storyInitialized) {
          global.StoryEngine.render();
        }
      }
    }

    var nextStoryHidden = storySlot ? storySlot.classList.contains('hidden') : true;
    if ((prevStoryHidden !== nextStoryHidden || barVisible) && global.Scene3D && _sceneInitialized) {
      global.requestAnimationFrame(function () {
        global.Scene3D.resize();
      });
    }
  }

  function handleStorySceneChange(sceneObj) {
    if (!sceneObj) return;
    var prevSceneId = state.activeSceneId;
    state.activeSceneId = sceneObj.id || 's01';
    state.storyFreeExplore = false;
    if (state.mode === 'story') {
      resetSim3dState();
    }
    if (state.activeSceneId !== prevSceneId) {
      state.storyDissectionOverride = null;
      if (state.activeSceneId === 's10') {
        state.dissectionC4iBlinded = true;
      }
    }

    var resumeBtn = document.getElementById('btn-resume-guided');
    if (resumeBtn) resumeBtn.classList.add('hidden');

    if (sceneObj.camera_preset && sceneObj.camera_preset.tick_code && sceneObj.camera_preset.tick_code !== 'baseline') {
      var data = getData();
      var ticks = (data && Array.isArray(data.timeline_ticks)) ? data.timeline_ticks : [];
      for (var i = 0; i < ticks.length; i++) {
        if (ticks[i].time_code === sceneObj.camera_preset.tick_code) {
          state.tickIndex = i;
          state.currentTickCode = ticks[i].time_code;
          break;
        }
      }
    }

    if (state.mode === 'story') {
      applyPresetToScene(sceneObj);
      syncStoryDissectionTheater();
      applySim3dToScene();
    }
    syncUrl();
  }

  function handleToggleStoryExplore(exploring) {
    state.storyFreeExplore = !!exploring;
    var resumeBtn = document.getElementById('btn-resume-guided');
    if (resumeBtn) resumeBtn.classList.toggle('hidden', !state.storyFreeExplore);
    if (state.storyFreeExplore) {
      if (getDissectionKindForScene(state.activeSceneId)) {
        state.storyDissectionOverride = 'map';
        syncStoryDissectionTheater();
      }
    } else {
      resetSim3dState();
      var sc = findStorySceneById(state.activeSceneId);
      if (sc) applyPresetToScene(sc);
    }
    applySim3dToScene();
  }

  function handleSceneCameraInteract() {
    if (state.mode === 'story') {
      if (global.StoryEngine && _storyInitialized) {
        if (typeof global.StoryEngine.notifyUserCameraInteract === 'function') {
          global.StoryEngine.notifyUserCameraInteract();
        } else if (global.StoryEngine.isPlaying && global.StoryEngine.isPlaying()) {
          global.StoryEngine.pause();
        }
      }
      if (!state.storyFreeExplore) {
        state.storyFreeExplore = true;
        var resumeBtn = document.getElementById('btn-resume-guided');
        if (resumeBtn) resumeBtn.classList.remove('hidden');
        applySim3dToScene();
      }
    }
  }

  function handleScenePinSelect(pinId) {
    if (!pinId) return;
    var data = getData();
    if (!data) return;

    if (state.mode === 'graph' && global.EvidenceGraph && _graphInitialized) {
      state.activeGraphNodeId = pinId;
      global.EvidenceGraph.focusNode(pinId);
      syncUrl();
      return;
    }

    // In Story mode, show clean non-blocking readout toast without stealing focus from 3D stage
    var evNodes = (data.evidence_graph && Array.isArray(data.evidence_graph.nodes)) ? data.evidence_graph.nodes : [];
    var label = null;
    for (var i = 0; i < evNodes.length; i++) {
      if (evNodes[i].id === pinId) {
        label = evNodes[i].label + (evNodes[i].summary ? ' — ' + String(evNodes[i].summary).slice(0, 96) : '');
        break;
      }
    }
    if (!label && Array.isArray(data.sectors)) {
      for (var s = 0; s < data.sectors.length; s++) {
        if (data.sectors[s].id === pinId) {
          label = data.sectors[s].name + (data.sectors[s].breach_time ? ' (' + data.sectors[s].breach_time + ')' : '');
          state.selectedSectorId = pinId;
          break;
        }
      }
    }
    if (label && global.ResearcherTools) {
      global.ResearcherTools.showToast(label);
    }
  }

  function handleOpenSourceRef(refType, refId) {
    if (!refType && !refId) return;
    if (refType === 'model') {
      navigateToRecord({ mode: 'dossier', tab: 'models', model: refId });
    } else if (refType === 'sector') {
      navigateToRecord({ mode: 'dossier', tab: 'sim', type: 'sector', id: refId, key: 'sector:' + refId });
    } else if (refType === 'variable') {
      navigateToRecord({ mode: 'dossier', tab: 'lab', type: 'variable', id: refId, key: 'variable:' + refId });
    } else if (refType === 'warning') {
      navigateToRecord({ mode: 'dossier', tab: 'warnings', type: 'warning', id: refId, key: 'warning:' + refId });
    } else if (refType === 'anomaly') {
      navigateToRecord({ mode: 'dossier', tab: 'warnings', type: 'anomaly', id: refId, key: 'anomaly:' + refId });
    } else if (refType === 'compare') {
      var targetSel = refId === 'casualty_ledger' ? '#march-casualty-ledger' : '#comparison-2018-2023-table';
      navigateToRecord({ mode: 'dossier', tab: 'compare', domSelector: targetSel });
    } else if (refType === 'contractor') {
      if (refId === 'ndaa') {
        navigateToRecord({ mode: 'dossier', tab: 'contractors', domSelector: '#ndaa-chart-container' });
      } else {
        navigateToRecord({ mode: 'dossier', tab: 'contractors', type: 'contractor', id: refId, key: 'contractor:' + refId });
      }
    } else if (refType === 'school') {
      navigateToRecord({ mode: 'dossier', tab: 'contractors', type: 'school', id: refId, key: 'school:' + refId });
    } else if (refType === 'audit') {
      navigateToRecord({ mode: 'dossier', tab: 'contractors', type: 'audit', id: refId, key: 'audit:' + refId });
    } else if (refType === 'tech') {
      navigateToRecord({ mode: 'dossier', tab: 'compare', type: 'tech', id: refId, key: 'tech:' + refId });
    }
  }

  function handleGraphNodeSelect(node) {
    state.activeGraphNodeId = node ? node.id : null;
    if (node && global.Scene3D && _sceneInitialized && state.mode === 'graph') {
      var preset = findScenePresetForNode(node.id);
      if (preset) {
        global.Scene3D.applyScenePreset({
          pos: preset.pos,
          target: preset.target,
          mode: preset.mode || 'perimeter',
          layers: state.sceneLayers,
          highlight_sectors: node.type === 'sector' ? [node.id] : [],
          highlight_nodes: [node.id]
        });
      }
    }
    syncUrl();
  }

  function handleOpenDossierRecord(refTab, refId) {
    if (!refTab) return;
    if (refTab === 'sim') {
      navigateToRecord({ mode: 'dossier', tab: 'sim', type: 'sector', id: refId, key: 'sector:' + refId });
    } else if (refTab === 'lab') {
      navigateToRecord({ mode: 'dossier', tab: 'lab', type: 'variable', id: refId, key: 'variable:' + refId });
    } else if (refTab === 'warnings') {
      if (String(refId).indexOf('AN') === 0) {
        navigateToRecord({ mode: 'dossier', tab: 'warnings', type: 'anomaly', id: refId, key: 'anomaly:' + refId });
      } else {
        navigateToRecord({ mode: 'dossier', tab: 'warnings', type: 'warning', id: refId, key: 'warning:' + refId });
      }
    } else if (refTab === 'compare') {
      navigateToRecord({ mode: 'dossier', tab: 'compare', type: 'tech', id: refId, key: 'tech:' + refId });
    } else if (refTab === 'contractors') {
      if (refId === 'ndaa') {
        navigateToRecord({ mode: 'dossier', tab: 'contractors', domSelector: '#ndaa-chart-container' });
      } else if (String(refId).indexOf('audit:') === 0) {
        navigateToRecord({ mode: 'dossier', tab: 'contractors', type: 'audit', id: refId.split(':')[1], key: refId });
      } else if (String(refId).indexOf('school-') === 0) {
        navigateToRecord({ mode: 'dossier', tab: 'contractors', type: 'school', id: refId, key: 'school:' + refId });
      } else {
        navigateToRecord({ mode: 'dossier', tab: 'contractors', type: 'contractor', id: refId, key: 'contractor:' + refId });
      }
    } else if (refTab === 'models') {
      navigateToRecord({ mode: 'dossier', tab: 'models', model: refId || 'iron_wall' });
    }
  }

  function handleGraphPinItem(item) {
    if (!item || !global.ResearcherTools) return false;
    return global.ResearcherTools.pinItem({
      key: item.key || ('graph:' + item.id),
      mode: 'graph',
      tab: item.ref_tab || 'contractors',
      type: item.type || 'graph_node',
      id: item.id || '',
      title: item.title || item.label || '',
      summary: item.summary || '',
      epistemic: item.epistemic || 'official',
      sources: Array.isArray(item.sources) ? item.sources : []
    });
  }

  function initEngines() {
    mountSceneViewportForMode(state.mode);

    var stageEl = document.getElementById('scene-3d-stage');
    if (stageEl && global.Scene3D && !_sceneInitialized) {
      global.Scene3D.init(stageEl, {
        theme: state.theme,
        mapStyle: state.mapStyle,
        onSelectPin: handleScenePinSelect,
        onCameraInteract: handleSceneCameraInteract
      });
      global.Scene3D.setData(getData(), getUI(state.lang));
      global.Scene3D.setLayers(state.sceneLayers);
      if (typeof global.Scene3D.setMapStyle === 'function') {
        global.Scene3D.setMapStyle(state.mapStyle);
      }
      _sceneInitialized = true;
    }

    var storyStepsEl = document.getElementById('story-steps-container');
    var storyHudEl = document.getElementById('story-hud-container');
    var storyTransportEl = document.getElementById('story-transport-container');
    if (storyStepsEl && storyHudEl && storyTransportEl && global.StoryEngine && !_storyInitialized) {
      global.StoryEngine.init({
        stepsEl: storyStepsEl,
        hudEl: storyHudEl,
        transportEl: storyTransportEl
      }, {
        getData: getData,
        getUI: function () { return getUI(state.lang); },
        getState: function () { return state; },
        onSceneChange: handleStorySceneChange,
        onPovChange: function (povId) { setPovLens(povId); },
        onOpenSourceRef: handleOpenSourceRef,
        onToggleExplore: handleToggleStoryExplore,
        onOpenMode: function (modeId) { switchMode(modeId || 'graph'); },
        onOpenCable: function (cableId) {
          if (state.uiMode === 'expert') {
            openExpertDrawer({ type: 'cable', id: cableId });
          } else {
            openCable(cableId);
          }
        },
        onOpenModel: function (modelId) {
          if (state.uiMode === 'expert') {
            openExpertDrawer({ type: 'model', id: modelId });
          } else {
            navigateToRecord({ mode: 'dossier', tab: 'models', model: modelId });
          }
        },
        onOpenScenario: function (scenarioId) {
          switchMode('graph');
          setSim3dPreset(scenarioId || 'oct7_actual');
          syncUrl();
        },
        onDiveAction: function (act) {
          if (!act) return;
          if (act.type === 'scenario') {
            switchMode('graph');
            setSim3dPreset(act.target || 'oct7_actual');
            syncUrl();
          } else if (act.type === 'cable') {
            if (state.uiMode === 'expert') openExpertDrawer({ type: 'cable', id: act.target });
            else openCable(act.target);
          } else if (act.type === 'model') {
            if (state.uiMode === 'expert') openExpertDrawer({ type: 'model', id: act.target });
            else navigateToRecord({ mode: 'dossier', tab: 'models', model: act.target });
          }
        },
        onOpenGraph: function (nodeId) {
          switchMode('graph');
          if (nodeId && global.EvidenceGraph && _graphInitialized) {
            global.EvidenceGraph.focusNode(nodeId);
          }
        }
      });
      _storyInitialized = true;
    }

    var graphEl = document.getElementById('evidence-graph-container');
    var detailEl = document.getElementById('evidence-detail-panel');
    if (graphEl && detailEl && global.EvidenceGraph && !_graphInitialized) {
      global.EvidenceGraph.init(graphEl, detailEl, {
        getData: getData,
        getUI: function () { return getUI(state.lang); },
        getState: function () { return state; },
        onSelectNode: handleGraphNodeSelect,
        onOpenDossierRecord: handleOpenDossierRecord,
        onOpenCable: openCable,
        onPinItem: handleGraphPinItem
      });
      _graphInitialized = true;
    }

    var vaultEl = document.getElementById('leaks-vault-container');
    if (vaultEl && global.LeaksVault && !_vaultInitialized) {
      global.LeaksVault.init(vaultEl, {
        getData: getData,
        getUI: function () { return getUI(state.lang); },
        getState: function () { return state; },
        onSelectCable: function (cable) {
          if (cable && cable.id) {
            state.activeCableId = cable.id;
            syncUrl();
          }
        },
        onJumpScene: function (sceneId) {
          state.activeSceneId = sceneId || 's01';
          switchMode('story');
          if (global.StoryEngine && _storyInitialized) {
            global.StoryEngine.goToScene(state.activeSceneId);
          }
        },
        onJumpGraph: function (nodeId) {
          state.activeGraphNodeId = nodeId || null;
          switchMode('graph');
          if (nodeId && global.EvidenceGraph && _graphInitialized) {
            global.EvidenceGraph.focusNode(nodeId);
          }
        },
        onPinItem: function (item) {
          if (!item || !global.ResearcherTools) return false;
          return global.ResearcherTools.pinItem({
            key: item.key || ('cable:' + (item.id || '')),
            mode: 'vault',
            type: item.type || 'cable',
            id: item.id || '',
            title: item.title || '',
            summary: item.summary || '',
            epistemic: item.epistemic || 'investigative',
            sources: Array.isArray(item.sources) ? item.sources : []
          });
        }
      });
      _vaultInitialized = true;
    }
  }

  /* ========================================================================
     MODE 2: 22-TICK TIMELINE SCRUBBER (SYNCED WITH 3D & DOSSIER TAB 2)
     ======================================================================== */
  function renderGraphTickScrubber() {
    var data = getData();
    if (!data) return;
    var ticks = Array.isArray(data.timeline_ticks) ? data.timeline_ticks : [];
    if (!ticks.length) return;

    state.tickIndex = clamp(state.tickIndex, 0, ticks.length - 1);
    var tick = ticks[state.tickIndex];
    state.currentTickCode = tick.time_code || tick.time || '';

    var slider = document.getElementById('graph-tick-slider');
    if (slider) {
      slider.max = String(ticks.length - 1);
      slider.value = String(state.tickIndex);
    }

    var timeEl = document.getElementById('graph-tick-time');
    if (timeEl) {
      timeEl.removeAttribute('dir');
      timeEl.innerHTML = formatTickTimeHtml(tick);
    }

    var cntEl = document.getElementById('graph-tick-counter');
    if (cntEl) cntEl.textContent = (state.tickIndex + 1) + ' / ' + ticks.length;

    var phaseEl = document.getElementById('graph-tick-phase');
    if (phaseEl) {
      phaseEl.textContent = phaseLabel(tick.phase);
      phaseEl.className = 'phase-pill phase-' + (tick.phase || 'overnight');
    }

    var titleEl = document.getElementById('graph-tick-title');
    if (titleEl) {
      titleEl.textContent = (tick.title || '') + (tick.summary ? ' — ' + tick.summary : '');
    }

    var playLbl = document.getElementById('graph-play-label');
    if (playLbl) playLbl.textContent = state.isPlaying ? t('sim_pause') : t('sim_play');

    if (state.mode === 'graph' && global.Scene3D && _sceneInitialized) {
      global.Scene3D.setTick(tick, data.sectors || []);
    }
  }

  /* ========================================================================
     DOSSIER TAB 1: 5 INTERACTIVE ENGINEERING DEFENSE MODELS
     ======================================================================== */
  function renderModelsTab() {
    var data = getData();
    var dm = (data && data.defense_models) || {};
    var ui = getUI();
    var active = state.activeModel || 'iron_wall';
    var model = dm[active] || {};

    var subBtns = document.querySelectorAll('.model-subtab[data-model]');
    for (var i = 0; i < subBtns.length; i++) {
      var isAct = subBtns[i].getAttribute('data-model') === active;
      subBtns[i].classList.toggle('active', isAct);
      subBtns[i].setAttribute('aria-selected', isAct ? 'true' : 'false');
    }

    var hdr = document.getElementById('model-header-info');
    if (hdr) {
      hdr.innerHTML =
        '<div class="model-header-top">' +
          '<h3>' + esc(model.title || '') + '</h3>' +
          '<span class="model-header-sub">' + esc(model.subtitle || '') + '</span>' +
        '</div>' +
        '<p class="model-header-summary">' + esc(model.summary || '') + '</p>';
    }

    renderModelControls(active, model);
    renderModelStageAndInspector(active, model, ui);
  }

  function renderDiagramStateBarHtml() {
    var st = state.diagramState === 'before' ? 'before' : 'after';
    return (
      '<div class="diagram-state-bar" role="group" aria-label="Diagram state before or after 06:29">' +
        '<button type="button" class="diagram-state-btn' + (st === 'before' ? ' active' : '') + '" data-diagram-state="before" aria-pressed="' + (st === 'before' ? 'true' : 'false') + '">' + esc(t('model_state_before')) + '</button>' +
        '<button type="button" class="diagram-state-btn' + (st === 'after' ? ' active' : '') + '" data-diagram-state="after" aria-pressed="' + (st === 'after' ? 'true' : 'false') + '">' + esc(t('model_state_after')) + '</button>' +
      '</div>'
    );
  }

  function bindDiagramStateBar(container) {
    if (!container) return;
    container.querySelectorAll('[data-diagram-state]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-diagram-state') === 'before' ? 'before' : 'after';
        state.diagramState = next;
        state.ironWallOverlay = next === 'before' ? 'design2021' : 'oct7';
        state.zikimShowOct7 = next === 'after';
        state.c4iBlinded = next === 'after';
        renderModelsTab();
      });
    });
  }

  function renderModelControls(active, model) {
    var bar = document.getElementById('model-controls-bar');
    if (!bar) return;

    if (active === 'iron_wall') {
      var L = state.ironWallLayers;
      var ov = state.ironWallOverlay;
      bar.innerHTML =
        '<div class="control-group">' +
          renderDiagramStateBarHtml() +
          '<span class="control-group-label">' + esc(t('layer_toggles_title')) + ':</span>' +
          '<label class="toggle-chip"><input type="checkbox" data-iw-layer="subterranean"' + (L.subterranean ? ' checked' : '') + '/><span>' + esc(t('layer_subterranean')) + '</span></label>' +
          '<label class="toggle-chip"><input type="checkbox" data-iw-layer="surface"' + (L.surface ? ' checked' : '') + '/><span>' + esc(t('layer_surface')) + '</span></label>' +
          '<label class="toggle-chip"><input type="checkbox" data-iw-layer="optics"' + (L.optics ? ' checked' : '') + '/><span>' + esc(t('layer_optics')) + '</span></label>' +
          '<label class="toggle-chip"><input type="checkbox" data-iw-layer="air"' + (L.air ? ' checked' : '') + '/><span>' + esc(t('layer_air')) + '</span></label>' +
        '</div>' +
        '<div class="control-group">' +
          '<span class="control-group-label">' + esc(t('overlay_mode_title')) + ':</span>' +
          '<div class="segmented-control">' +
            '<button type="button" class="seg-btn' + (ov === 'design2021' ? ' active-green' : '') + '" data-iw-overlay="design2021">' + esc(t('overlay_design_2021')) + '</button>' +
            '<button type="button" class="seg-btn' + (ov === 'march2018' ? ' active-amber' : '') + '" data-iw-overlay="march2018">' + esc(t('overlay_march_2018')) + '</button>' +
            '<button type="button" class="seg-btn' + (ov === 'oct7' ? ' active-red' : '') + '" data-iw-overlay="oct7">' + esc(t('overlay_oct7_breach')) + '</button>' +
          '</div>' +
        '</div>';

      bindDiagramStateBar(bar);
      bar.querySelectorAll('[data-iw-layer]').forEach(function (cb) {
        cb.addEventListener('change', function (e) {
          state.ironWallLayers[e.target.getAttribute('data-iw-layer')] = e.target.checked;
          renderModelsTab();
        });
      });
      bar.querySelectorAll('[data-iw-overlay]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          state.ironWallOverlay = e.currentTarget.getAttribute('data-iw-overlay');
          state.diagramState = state.ironWallOverlay === 'oct7' ? 'after' : 'before';
          renderModelsTab();
        });
      });
    } else if (active === 'defense_dome') {
      var tiers = Array.isArray(model.tiers) ? model.tiers : [];
      if (!state.domeSelectedTierId && tiers.length) {
        state.domeSelectedTierId = tiers[tiers.length - 1].id;
      }
      var pills = tiers.map(function (tr) {
        var isSel = !state.domeSelectedHotspotId && state.domeSelectedTierId === tr.id;
        return '<button type="button" class="pill-btn' + (isSel ? ' active' : '') + '" data-dome-tier-btn="' + esc(tr.id) + '">' +
          '<span class="mono">[T' + esc(tr.tier_num) + ']</span> ' + esc(tr.name) +
        '</button>';
      }).join('');
      bar.innerHTML = '<div class="control-group">' + renderDiagramStateBarHtml() + pills + '</div>';
      bindDiagramStateBar(bar);
      bar.querySelectorAll('[data-dome-tier-btn]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          state.domeSelectedTierId = e.currentTarget.getAttribute('data-dome-tier-btn');
          state.domeSelectedHotspotId = null;
          renderModelsTab();
        });
      });
    } else if (active === 'zikim_maritime') {
      bar.innerHTML =
        '<div class="control-group">' +
          renderDiagramStateBarHtml() +
          '<label class="toggle-chip" style="' + (state.zikimShowOct7 ? 'border-color:var(--c-alert);color:var(--c-alert-text);' : '') + '">' +
            '<input type="checkbox" id="cb-zikim-oct7"' + (state.zikimShowOct7 ? ' checked' : '') + '/>' +
            '<span>' + esc(t('zikim_toggle_oct7')) + '</span>' +
          '</label>' +
        '</div>';
      bindDiagramStateBar(bar);
      var cb = document.getElementById('cb-zikim-oct7');
      if (cb) {
        cb.addEventListener('change', function (e) {
          state.zikimShowOct7 = e.target.checked;
          state.diagramState = state.zikimShowOct7 ? 'after' : 'before';
          renderModelsTab();
        });
      }
    } else if (active === 'c4i_chain') {
      bar.innerHTML =
        '<div class="control-group">' +
          renderDiagramStateBarHtml() +
          '<div class="segmented-control">' +
            '<button type="button" class="seg-btn' + (!state.c4iBlinded ? ' active-green' : '') + '" data-c4i-mode="nominal">' + esc(t('c4i_nominal')) + '</button>' +
            '<button type="button" class="seg-btn' + (state.c4iBlinded ? ' active-red' : '') + '" data-c4i-mode="blinded">' + esc(t('c4i_blinded')) + '</button>' +
          '</div>' +
        '</div>';
      bindDiagramStateBar(bar);
      bar.querySelectorAll('[data-c4i-mode]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          state.c4iBlinded = e.currentTarget.getAttribute('data-c4i-mode') === 'blinded';
          state.diagramState = state.c4iBlinded ? 'after' : 'before';
          renderModelsTab();
        });
      });
    } else if (active === 'asymmetry_visual') {
      var metrics = Array.isArray(model.metrics) ? model.metrics : [];
      var zCount = metrics.filter(function (m) { return Number(m.hamas_num) === 0; }).length;
      bar.innerHTML =
        '<div class="control-group">' +
          '<span class="count-badge mono">' + metrics.length + ' ' + esc(t('items_count')) + '</span>' +
          '<span class="badge badge-alert mono">0 VS TIER-1: ' + zCount + '</span>' +
        '</div>';
    } else if (active === 'trophy_top_attack') {
      var trH = Array.isArray(model.hotspots) ? model.hotspots : [];
      var trBase = model.tanks_baseline || '77th Bn: ~12–14 Tanks · 1992 Mamad';
      bar.innerHTML =
        '<div class="control-group">' +
          renderDiagramStateBarHtml() +
          '<span class="count-badge mono">' + trH.length + ' ' + esc(t('items_count')) + '</span>' +
          '<span class="badge badge-alert badge-wrap mono">' + escBidi(trBase) + '</span>' +
        '</div>';
      bindDiagramStateBar(bar);
    } else if (active === 'decision_secrecy_funnel') {
      var fH = Array.isArray(model.hotspots) ? model.hotspots : [];
      var fBase = model.stages_baseline || '8200 / 414 -> Aman -> 04:00 Hold -> PMO -> 7,900 Censor Cuts';
      bar.innerHTML =
        '<div class="control-group">' +
          renderDiagramStateBarHtml() +
          '<span class="count-badge mono">' + fH.length + ' ' + esc(t('items_count')) + '</span>' +
          '<span class="badge badge-undisclosed badge-wrap mono">' + escBidi(fBase) + '</span>' +
        '</div>';
      bindDiagramStateBar(bar);
    }
  }

  function renderModelStageAndInspector(active, model, ui) {
    var stage = document.getElementById('model-stage-container');
    var insp = document.getElementById('model-inspector-panel');
    if (!stage || !insp || !global.ModelsRenderer) return;

    if (active === 'iron_wall') {
      var hotspots = Array.isArray(model.hotspots) ? model.hotspots : [];
      if (!state.ironWallSelectedId && hotspots.length) state.ironWallSelectedId = hotspots[0].id;

      stage.innerHTML = '<div class="svg-stage-wrap">' + global.ModelsRenderer.renderIronWallModel(model, {
        layers: state.ironWallLayers,
        overlay: state.ironWallOverlay,
        selectedId: state.ironWallSelectedId
      }, ui) + '</div>';

      stage.querySelectorAll('[data-hotspot-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.ironWallSelectedId = el.getAttribute('data-hotspot-id');
          renderModelsTab();
        });
      });

      var selH = null;
      for (var i = 0; i < hotspots.length; i++) {
        if (hotspots[i].id === state.ironWallSelectedId) { selH = hotspots[i]; break; }
      }
      renderHotspotInspector(insp, selH, hotspots, 'iron_wall');

    } else if (active === 'defense_dome') {
      var tiers = Array.isArray(model.tiers) ? model.tiers : [];
      var domeHotspots = Array.isArray(model.hotspots) ? model.hotspots : [];
      if (!state.domeSelectedTierId && tiers.length) state.domeSelectedTierId = tiers[tiers.length - 1].id;

      stage.innerHTML = '<div class="svg-stage-wrap">' + global.ModelsRenderer.renderDefenseDomeModel(model, {
        diagramState: state.diagramState,
        selectedId: state.domeSelectedTierId,
        selectedHotspotId: state.domeSelectedHotspotId
      }, ui) + '</div>';

      stage.querySelectorAll('[data-tier-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.domeSelectedTierId = el.getAttribute('data-tier-id');
          state.domeSelectedHotspotId = null;
          renderModelsTab();
        });
      });
      stage.querySelectorAll('[data-hotspot-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.domeSelectedHotspotId = el.getAttribute('data-hotspot-id');
          renderModelsTab();
        });
      });

      if (state.domeSelectedHotspotId && domeHotspots.length) {
        var selDH = null;
        for (var dhi = 0; dhi < domeHotspots.length; dhi++) {
          if (domeHotspots[dhi].id === state.domeSelectedHotspotId) { selDH = domeHotspots[dhi]; break; }
        }
        if (selDH) { renderHotspotInspector(insp, selDH, domeHotspots, 'defense_dome'); return; }
      }

      var selTier = null;
      for (var ti = 0; ti < tiers.length; ti++) {
        if (tiers[ti].id === state.domeSelectedTierId) { selTier = tiers[ti]; break; }
      }
      renderDomeInspector(insp, selTier);

    } else if (active === 'zikim_maritime') {
      var zHotspots = Array.isArray(model.hotspots) ? model.hotspots : [];
      if (!state.zikimSelectedId && zHotspots.length) state.zikimSelectedId = zHotspots[0].id;

      stage.innerHTML = '<div class="svg-stage-wrap">' + global.ModelsRenderer.renderZikimMaritimeModel(model, {
        showOct7: state.zikimShowOct7,
        selectedId: state.zikimSelectedId
      }, ui) + '</div>';

      stage.querySelectorAll('[data-hotspot-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.zikimSelectedId = el.getAttribute('data-hotspot-id');
          renderModelsTab();
        });
      });

      var selZ = null;
      for (var zi = 0; zi < zHotspots.length; zi++) {
        if (zHotspots[zi].id === state.zikimSelectedId) { selZ = zHotspots[zi]; break; }
      }
      renderZikimInspector(insp, selZ, zHotspots, model.oct7_event);

    } else if (active === 'c4i_chain') {
      var nodes = Array.isArray(model.nodes) ? model.nodes : [];
      var links = Array.isArray(model.links) ? model.links : [];
      var c4iHotspots = Array.isArray(model.hotspots) ? model.hotspots : [];
      if (!state.c4iSelectedNodeId && state.c4iSelectedLinkIdx === null && !state.c4iSelectedHotspotId && nodes.length) {
        state.c4iSelectedNodeId = nodes[0].id;
      }

      stage.innerHTML = '<div class="svg-stage-wrap">' + global.ModelsRenderer.renderC4iChainModel(model, {
        diagramState: state.diagramState,
        blinded: state.c4iBlinded,
        selectedId: state.c4iSelectedNodeId,
        selectedLinkIdx: state.c4iSelectedLinkIdx,
        selectedHotspotId: state.c4iSelectedHotspotId
      }, ui) + '</div>';

      stage.querySelectorAll('[data-c4i-node]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.c4iSelectedNodeId = el.getAttribute('data-c4i-node');
          state.c4iSelectedLinkIdx = null;
          state.c4iSelectedHotspotId = null;
          renderModelsTab();
        });
      });
      stage.querySelectorAll('[data-c4i-link]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.c4iSelectedLinkIdx = Number(el.getAttribute('data-c4i-link'));
          state.c4iSelectedNodeId = null;
          state.c4iSelectedHotspotId = null;
          renderModelsTab();
        });
      });
      stage.querySelectorAll('[data-hotspot-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.c4iSelectedHotspotId = el.getAttribute('data-hotspot-id');
          state.c4iSelectedNodeId = null;
          state.c4iSelectedLinkIdx = null;
          renderModelsTab();
        });
      });

      if (state.c4iSelectedHotspotId && c4iHotspots.length) {
        var selCH = null;
        for (var chi = 0; chi < c4iHotspots.length; chi++) {
          if (c4iHotspots[chi].id === state.c4iSelectedHotspotId) { selCH = c4iHotspots[chi]; break; }
        }
        if (selCH) { renderHotspotInspector(insp, selCH, c4iHotspots, 'c4i_chain'); return; }
      }

      renderC4iInspector(insp, nodes, links);

    } else if (active === 'asymmetry_visual') {
      var metrics = Array.isArray(model.metrics) ? model.metrics : [];
      var asymHotspots = Array.isArray(model.hotspots) ? model.hotspots : [];
      if (state.asymSelectedIdx >= metrics.length) state.asymSelectedIdx = 0;

      stage.innerHTML = global.ModelsRenderer.renderAsymmetryVisualModel(model, {
        selectedIdx: state.asymSelectedIdx,
        selectedHotspotId: state.asymSelectedHotspotId
      }, ui);

      stage.querySelectorAll('[data-asym-idx]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.asymSelectedIdx = Number(el.getAttribute('data-asym-idx'));
          state.asymSelectedHotspotId = null;
          renderModelsTab();
        });
      });
      stage.querySelectorAll('[data-hotspot-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.asymSelectedHotspotId = el.getAttribute('data-hotspot-id');
          renderModelsTab();
        });
      });

      if (state.asymSelectedHotspotId && asymHotspots.length) {
        var selAH = null;
        for (var ahi = 0; ahi < asymHotspots.length; ahi++) {
          if (asymHotspots[ahi].id === state.asymSelectedHotspotId) { selAH = asymHotspots[ahi]; break; }
        }
        if (selAH) { renderHotspotInspector(insp, selAH, asymHotspots, 'asymmetry_visual'); return; }
      }

      renderAsymmetryInspector(insp, metrics[state.asymSelectedIdx], state.asymSelectedIdx);

    } else if (active === 'trophy_top_attack') {
      var tHotspots = Array.isArray(model.hotspots) ? model.hotspots : [];
      if (!state.trophySelectedId && tHotspots.length) state.trophySelectedId = tHotspots[0].id;

      stage.innerHTML = '<div class="svg-stage-wrap">' + global.ModelsRenderer.renderTrophyTopAttackModel(model, {
        diagramState: state.diagramState,
        selectedId: state.trophySelectedId
      }, ui) + '</div>';

      stage.querySelectorAll('[data-hotspot-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.trophySelectedId = el.getAttribute('data-hotspot-id');
          renderModelsTab();
        });
      });

      var selT = null;
      for (var ti2 = 0; ti2 < tHotspots.length; ti2++) {
        if (tHotspots[ti2].id === state.trophySelectedId) { selT = tHotspots[ti2]; break; }
      }
      renderHotspotInspector(insp, selT, tHotspots, 'trophy_top_attack');

    } else if (active === 'decision_secrecy_funnel') {
      var fHotspots = Array.isArray(model.hotspots) ? model.hotspots : [];
      if (!state.funnelSelectedId && fHotspots.length) state.funnelSelectedId = fHotspots[0].id;

      stage.innerHTML = '<div class="svg-stage-wrap">' + global.ModelsRenderer.renderDecisionSecrecyFunnelModel(model, {
        diagramState: state.diagramState,
        selectedId: state.funnelSelectedId
      }, ui) + '</div>';

      stage.querySelectorAll('[data-hotspot-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.funnelSelectedId = el.getAttribute('data-hotspot-id');
          renderModelsTab();
        });
      });

      var selF = null;
      for (var fi2 = 0; fi2 < fHotspots.length; fi2++) {
        if (fHotspots[fi2].id === state.funnelSelectedId) { selF = fHotspots[fi2]; break; }
      }
      renderHotspotInspector(insp, selF, fHotspots, 'decision_secrecy_funnel');
    }
  }

  function renderHotspotInspector(container, h, allHotspots, modelKey) {
    if (!h) {
      container.innerHTML = '<p class="kv-val">' + esc(t('inspector_empty')) + '</p>';
      return;
    }
    var hLabel = h.label || h.title || h.id;
    var hSpecs = h.specs || h.spec || '';
    var pinHtml = actionButtons({
      key: 'model:' + modelKey + ':' + h.id,
      tab: 'models',
      model: modelKey,
      type: 'model_hotspot',
      id: h.id,
      title: hLabel,
      summary: hSpecs || h.oct7_status || '',
      epistemic: h.epistemic || 'official',
      source: h.source || ''
    });

    var chips = allHotspots.map(function (item, idx) {
      var isSel = item.id === h.id;
      return '<button type="button" class="hotspot-chip' + (isSel ? ' active' : '') + '" data-insp-hotspot="' + esc(item.id) + '">' +
        '<span class="mono">' + (idx + 1) + '</span> ' + esc(item.label || item.title || item.id) +
      '</button>';
    }).join('');

    container.innerHTML =
      '<div class="inspector-head">' +
        '<div>' +
          '<div class="inspector-kicker mono">' + esc(h.layer || h.zone || '') + '</div>' +
          '<h4 class="inspector-title">' + escBidi(hLabel) + '</h4>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
          renderBadge(h.epistemic) +
          '<div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;">' +
            pinHtml +
            '<button type="button" class="micro-btn" data-model-permalink="' + esc(modelKey) + '">' + esc(t('copy_permalink')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="inspector-kv">' +
        (h.oem ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_oem')) + '</span><p class="kv-val">' + escBidi(h.oem) + '</p></div>' : '') +
        (hSpecs ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_specs')) + '</span><p class="kv-val">' + escBidi(hSpecs) + '</p></div>' : '') +
        (h.march2018_status ? '<div class="kv-block kv-amber"><span class="kv-label">' + esc(t('field_march2018_status')) + '</span><p class="kv-val">' + escBidi(h.march2018_status) + '</p></div>' : '') +
        (h.oct7_status ? '<div class="kv-block kv-alert"><span class="kv-label">' + esc(t('field_oct7_status')) + '</span><p class="kv-val">' + escBidi(h.oct7_status) + '</p></div>' : '') +
        (h.source ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_source')) + '</span><p class="kv-val">' + escBidi(h.source) + '</p></div>' : '') +
      '</div>' +
      '<div class="inspector-quick-list"><div class="hotspot-chip-list">' + chips + '</div></div>';

    container.querySelectorAll('[data-model-permalink]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        copyPermalinkWithToast({ mode: 'dossier', tab: 'models', model: btn.getAttribute('data-model-permalink') });
      });
    });

    container.querySelectorAll('[data-insp-hotspot]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-insp-hotspot');
        if (modelKey === 'iron_wall') state.ironWallSelectedId = id;
        else if (modelKey === 'defense_dome') state.domeSelectedHotspotId = id;
        else if (modelKey === 'zikim_maritime') state.zikimSelectedId = id;
        else if (modelKey === 'c4i_chain') state.c4iSelectedHotspotId = id;
        else if (modelKey === 'asymmetry_visual') state.asymSelectedHotspotId = id;
        else if (modelKey === 'trophy_top_attack') state.trophySelectedId = id;
        else if (modelKey === 'decision_secrecy_funnel') state.funnelSelectedId = id;
        renderModelsTab();
      });
    });
  }

  function renderDomeInspector(container, tier) {
    if (!tier) {
      container.innerHTML = '<p class="kv-val">' + esc(t('inspector_empty')) + '</p>';
      return;
    }
    var systems = Array.isArray(tier.systems) ? tier.systems : [];
    var sysHtml = systems.map(function (sys, idx) {
      var act = actionButtons({
        key: 'dome:' + tier.id + ':' + idx,
        tab: 'models',
        model: 'defense_dome',
        type: 'dome_system',
        id: tier.id,
        title: sys.name,
        summary: (sys.role || '') + ' — ' + (sys.oct7_status || ''),
        epistemic: sys.epistemic || 'official',
        source: sys.source || ''
      });
      return (
        '<div class="dome-system-row">' +
          '<div class="dome-sys-head">' +
            '<strong>' + esc(sys.name) + '</strong>' +
            renderBadge(sys.epistemic) +
          '</div>' +
          '<div class="dome-sys-oem">' + esc(sys.oem || '') + '</div>' +
          '<div class="dome-sys-meta"><strong>' + esc(t('field_role')) + ':</strong> ' + esc(sys.role || '') + '</div>' +
          '<div class="dome-sys-meta"><strong>' + esc(t('field_specs')) + ':</strong> ' + esc(sys.specs || '') + '</div>' +
          '<div class="dome-sys-meta dome-sys-status-alert"><strong>' + esc(t('field_oct7_status')) + ':</strong> ' + esc(sys.oct7_status || '') + '</div>' +
          '<div class="dome-sys-foot">' +
            '<span>' + esc(sys.source || '') + '</span>' +
            act +
          '</div>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="inspector-head">' +
        '<div>' +
          '<div class="inspector-kicker mono">Tier ' + esc(tier.tier_num) + ' — ' + esc(tier.altitude_depth || '') + '</div>' +
          '<h4 class="inspector-title">' + esc(tier.name) + '</h4>' +
        '</div>' +
        '<span class="count-badge mono">' + systems.length + ' ' + esc(t('items_count')) + '</span>' +
      '</div>' +
      sysHtml;
  }

  function renderZikimInspector(container, h, allHotspots, oct7Event) {
    renderHotspotInspector(container, h, allHotspots, 'zikim_maritime');
    if (state.zikimShowOct7 && oct7Event) {
      var box = document.createElement('div');
      box.className = 'kv-block kv-alert';
      box.style.marginTop = '12px';
      box.innerHTML =
        '<span class="kv-label">' + esc(t('zikim_toggle_oct7')) + '</span>' +
        '<p class="kv-val">' + esc(oct7Event.summary || '') + '</p>' +
        (oct7Event.source ? '<div class="cell-source">' + esc(t('source_label')) + ': ' + esc(oct7Event.source) + '</div>' : '');
      container.insertBefore(box, container.querySelector('.inspector-quick-list'));
    }
  }

  function renderC4iInspector(container, nodes, links) {
    if (state.c4iSelectedLinkIdx !== null && links[state.c4iSelectedLinkIdx]) {
      var lk = links[state.c4iSelectedLinkIdx];
      var severed = state.c4iBlinded && !!lk.fails_on_blinding;
      container.innerHTML =
        '<div class="inspector-head">' +
          '<div>' +
            '<div class="inspector-kicker mono">' + esc(lk.from) + ' -> ' + esc(lk.to) + '</div>' +
            '<h4 class="inspector-title">' + esc(lk.medium || '') + '</h4>' +
          '</div>' +
          '<span class="badge ' + (severed ? 'badge-alert' : 'badge-official') + '">' +
            esc(severed ? t('svg_signal_severed') : t('svg_signal_active')) +
          '</span>' +
        '</div>' +
        '<div class="inspector-kv">' +
          '<div class="kv-block ' + (severed ? 'kv-alert' : 'kv-official') + '">' +
            '<span class="kv-label">' + esc(t('field_vulnerability')) + '</span>' +
            '<p class="kv-val">' + esc(lk.mechanism || '') + '</p>' +
          '</div>' +
        '</div>';
      return;
    }

    var node = null;
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].id === state.c4iSelectedNodeId) { node = nodes[i]; break; }
    }
    if (!node) {
      container.innerHTML = '<p class="kv-val">' + esc(t('inspector_empty')) + '</p>';
      return;
    }
    var act = actionButtons({
      key: 'model:c4i_chain:' + node.id,
      tab: 'models',
      model: 'c4i_chain',
      type: 'model_node',
      id: node.id,
      title: node.label,
      summary: node.vulnerability || node.role || '',
      epistemic: node.epistemic || 'official',
      source: node.source || ''
    });

    var nodeChips = nodes.map(function (n, idx) {
      return '<button type="button" class="hotspot-chip' + (n.id === node.id ? ' active' : '') + '" data-c4i-chip="' + esc(n.id) + '">' +
        '<span class="mono">N' + (idx + 1) + '</span> ' + esc(n.label) +
      '</button>';
    }).join('');

    container.innerHTML =
      '<div class="inspector-head">' +
        '<div>' +
          '<div class="inspector-kicker mono">' + esc(t('field_distance')) + ': ' + esc(node.distance_from_border || '') + '</div>' +
          '<h4 class="inspector-title">' + esc(node.label) + '</h4>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
          renderBadge(node.epistemic) + act +
        '</div>' +
      '</div>' +
      '<div class="inspector-kv">' +
        '<div class="kv-block"><span class="kv-label">' + esc(t('field_role')) + '</span><p class="kv-val">' + esc(node.role || '') + '</p></div>' +
        '<div class="kv-block kv-official"><span class="kv-label">' + esc(t('c4i_nominal')) + '</span><p class="kv-val">' + esc(node.nominal_status || '') + '</p></div>' +
        '<div class="kv-block kv-alert"><span class="kv-label">' + esc(t('c4i_blinded')) + '</span><p class="kv-val">' + esc(node.blinded_status || '') + '</p></div>' +
        '<div class="kv-block kv-amber"><span class="kv-label">' + esc(t('field_vulnerability')) + '</span><p class="kv-val">' + esc(node.vulnerability || '') + '</p></div>' +
        (node.source ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_source')) + '</span><p class="kv-val">' + esc(node.source) + '</p></div>' : '') +
      '</div>' +
      '<div class="inspector-quick-list"><div class="hotspot-chip-list">' + nodeChips + '</div></div>';

    container.querySelectorAll('[data-c4i-chip]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.c4iSelectedNodeId = btn.getAttribute('data-c4i-chip');
        state.c4iSelectedLinkIdx = null;
        renderModelsTab();
      });
    });
  }

  function renderAsymmetryInspector(container, metric, idx) {
    if (!metric) {
      container.innerHTML = '<p class="kv-val">' + esc(t('inspector_empty')) + '</p>';
      return;
    }
    var act = actionButtons({
      key: 'asym:' + idx,
      tab: 'models',
      model: 'asymmetry_visual',
      type: 'asymmetry_metric',
      id: String(idx),
      title: metric.domain,
      summary: (metric.israel_label || '') + ' vs. ' + (metric.hamas_label || '') + ' — ' + (metric.ratio_note || ''),
      epistemic: metric.epistemic || 'official',
      source: metric.source || ''
    });

    container.innerHTML =
      '<div class="inspector-head">' +
        '<div>' +
          '<div class="inspector-kicker mono">#' + (idx + 1) + '</div>' +
          '<h4 class="inspector-title">' + esc(metric.domain) + '</h4>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
          renderBadge(metric.epistemic) + act +
        '</div>' +
      '</div>' +
      '<div class="inspector-kv">' +
        '<div class="kv-block kv-official"><span class="kv-label">' + esc(t('col_israel_stack')) + '</span><p class="kv-val mono">' + esc(metric.israel_label) + '</p></div>' +
        '<div class="kv-block kv-alert"><span class="kv-label">' + esc(t('col_hamas_oct7')) + '</span><p class="kv-val mono">' + esc(metric.hamas_label) + '</p></div>' +
        '<div class="kv-block"><span class="kv-label">' + esc(t('col_analysis')) + '</span><p class="kv-val">' + esc(metric.ratio_note || '') + '</p></div>' +
        (metric.source ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_source')) + '</span><p class="kv-val">' + esc(metric.source) + '</p></div>' : '') +
      '</div>';
  }

  /* ========================================================================
     DOSSIER TAB 2: OCT 7 SIMULATION THEATER (12 SECTORS & 22 TICKS)
     ======================================================================== */
  function computeCumulativeSectorStatus(sectors, ticks, upToIndex) {
    var status = {};
    for (var s = 0; s < sectors.length; s++) status[sectors[s].id] = 'holding';

    for (var i = 0; i <= upToIndex && i < ticks.length; i++) {
      var tk = ticks[i];
      var act = Array.isArray(tk.active_sectors) ? tk.active_sectors : [];
      var ph = tk.phase || 'overnight';
      for (var a = 0; a < act.length; a++) {
        var sid = act[a];
        if (ph === 'overnight') {
          if (status[sid] === 'holding') status[sid] = 'alert';
        } else if (ph === 'blinding' || ph === 'breach' || ph === 'collapse') {
          status[sid] = 'breached';
        } else if (ph === 'relief') {
          status[sid] = 'relief';
        }
      }
    }
    return status;
  }

  function formatTickTimeHtml(tick) {
    var full = String((tick && tick.time) || (tick && tick.time_code) || '').trim();
    var code = String((tick && tick.time_code) || '').trim();
    var m = full.match(/^(\d{1,2}:\d{2})\s*(.*)$/);
    if (m) {
      var timePart = m[1];
      var restPart = (m[2] || '').trim();
      return '<bdi class="mono" dir="ltr">' + esc(timePart) + '</bdi>' +
        (restPart ? ' <bdi class="time-date-part">' + esc(restPart) + '</bdi>' : '');
    }
    if (code && full.indexOf(code) === 0) {
      var tail = full.slice(code.length).trim();
      return '<bdi class="mono" dir="ltr">' + esc(code) + '</bdi>' +
        (tail ? ' <bdi class="time-date-part">' + esc(tail) + '</bdi>' : '');
    }
    return '<bdi>' + esc(full) + '</bdi>';
  }

  function renderSimulationTab() {
    var data = getData();
    if (!data) return;
    var sectors = Array.isArray(data.sectors) ? data.sectors : [];
    var ticks = Array.isArray(data.timeline_ticks) ? data.timeline_ticks : [];
    if (ticks.length === 0) return;

    state.tickIndex = clamp(state.tickIndex, 0, ticks.length - 1);
    var tick = ticks[state.tickIndex];
    state.currentTickCode = tick.time_code || tick.time || '';

    if (!state.selectedSectorId && sectors.length) {
      state.selectedSectorId = sectors[0].id;
    }

    var slider = document.getElementById('tick-slider');
    if (slider) {
      slider.max = String(ticks.length - 1);
      slider.value = String(state.tickIndex);
    }
    var timeEl = document.getElementById('current-tick-time');
    if (timeEl) {
      timeEl.removeAttribute('dir');
      timeEl.innerHTML = formatTickTimeHtml(tick);
    }

    var cntEl = document.getElementById('current-tick-counter');
    if (cntEl) cntEl.textContent = (state.tickIndex + 1) + ' / ' + ticks.length;

    var phaseEl = document.getElementById('current-tick-phase');
    if (phaseEl) {
      phaseEl.textContent = phaseLabel(tick.phase);
      phaseEl.className = 'phase-pill phase-' + (tick.phase || 'overnight');
    }

    var ppLbl = document.getElementById('play-pause-label');
    var ppIco = document.getElementById('play-pause-icon');
    if (ppLbl) ppLbl.textContent = state.isPlaying ? t('sim_pause') : t('sim_play');
    if (ppIco) ppIco.textContent = state.isPlaying ? '[||]' : '[>]';

    var jumpEl = document.getElementById('phase-jump-pills');
    if (jumpEl) {
      var firstOfPhase = {};
      var phaseOrder = ['overnight', 'blinding', 'breach', 'collapse', 'relief'];
      for (var ti = 0; ti < ticks.length; ti++) {
        var ph = ticks[ti].phase;
        if (firstOfPhase[ph] === undefined) firstOfPhase[ph] = ti;
      }
      var pHtml = [];
      for (var p = 0; p < phaseOrder.length; p++) {
        var pk = phaseOrder[p];
        if (firstOfPhase[pk] !== undefined) {
          var isCur = tick.phase === pk;
          pHtml.push(
            '<button type="button" class="pill-btn' + (isCur ? ' active' : '') + '" data-jump-tick="' + firstOfPhase[pk] + '">' +
              esc(phaseLabel(pk)) + ' <span class="mono" dir="ltr">(' + esc(ticks[firstOfPhase[pk]].time_code || '') + ')</span>' +
            '</button>'
          );
        }
      }
      jumpEl.innerHTML = pHtml.join('');
      jumpEl.querySelectorAll('[data-jump-tick]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          stopPlayback();
          state.tickIndex = Number(btn.getAttribute('data-jump-tick'));
          renderSimulationTab();
          renderGraphTickScrubber();
          syncUrl();
        });
      });
    }

    var healthEl = document.getElementById('layer-health-strip');
    if (healthEl) {
      var lh = tick.layer_health || {};
      var defs = [
        { k: 'subterranean', label: t('layer_h_subterranean') },
        { k: 'surface_fence', label: t('layer_h_surface') },
        { k: 'optics_isr', label: t('layer_h_optics') },
        { k: 'comms_c2', label: t('layer_h_comms') },
        { k: 'air_sea_response', label: t('layer_h_airsea') }
      ];
      healthEl.innerHTML = defs.map(function (d) {
        var v = clamp(Number(lh[d.k] !== undefined ? lh[d.k] : 100), 0, 100);
        var color = v >= 70 ? 'var(--c-official)' : (v >= 35 ? 'var(--c-disputed)' : 'var(--c-alert)');
        return (
          '<div class="health-item">' +
            '<div class="health-item-top">' +
              '<span class="health-item-name">' + esc(d.label) + '</span>' +
              '<span class="health-item-val mono" style="color:' + color + '">' + v + '%</span>' +
            '</div>' +
            '<div class="health-bar-track"><div class="health-bar-fill" style="width:' + v + '%;background:' + color + '"></div></div>' +
          '</div>'
        );
      }).join('');
    }

    var statusMap = computeCumulativeSectorStatus(sectors, ticks, state.tickIndex);
    var mapWrap = document.getElementById('theater-map-container');
    if (mapWrap && global.ModelsRenderer) {
      mapWrap.innerHTML = global.ModelsRenderer.renderTheaterMap(sectors, tick, statusMap, {
        selectedSectorId: state.selectedSectorId,
        showMarchCamps: state.showMarchCamps
      }, getUI());
      mapWrap.querySelectorAll('[data-sector-id]').forEach(function (el) {
        el.addEventListener('click', function () {
          state.selectedSectorId = el.getAttribute('data-sector-id');
          renderSimulationTab();
          syncUrl();
        });
      });
    }

    var selWrap = document.getElementById('theater-sector-selector');
    if (selWrap) {
      var north = sectors.filter(function (s) { return s.brigade_id === 'north' || (!s.brigade_id && String(s.brigade || '').indexOf('شمال') !== -1); });
      var south = sectors.filter(function (s) { return north.indexOf(s) === -1; });
      function renderRow(label, arr) {
        return (
          '<div class="brigade-row">' +
            '<span class="brigade-label">' + esc(label) + ':</span>' +
            arr.map(function (sec) {
              var st = statusMap[sec.id] || 'holding';
              var swCls = st === 'breached' ? 'swatch-red' : (st === 'alert' ? 'swatch-amber' : (st === 'relief' ? 'swatch-blue' : 'swatch-green'));
              return '<button type="button" class="sector-pill' + (state.selectedSectorId === sec.id ? ' selected' : '') + '" data-select-sector="' + esc(sec.id) + '">' +
                '<i class="swatch-bar ' + swCls + '"></i>' + esc(sec.name) +
              '</button>';
            }).join('') +
          '</div>'
        );
      }
      selWrap.innerHTML = renderRow(t('brigade_north'), north) + renderRow(t('brigade_south'), south);
      selWrap.querySelectorAll('[data-select-sector]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.selectedSectorId = btn.getAttribute('data-select-sector');
          renderSimulationTab();
          syncUrl();
        });
      });
    }

    var tickInsp = document.getElementById('theater-tick-inspector');
    if (tickInsp) {
      var tickAct = actionButtons({
        key: 'tick:' + (tick.id || state.tickIndex),
        tab: 'sim',
        type: 'tick',
        id: tick.id || String(state.tickIndex),
        title: (tick.time || '') + ' — ' + (tick.title || ''),
        summary: tick.summary || '',
        epistemic: tick.epistemic || 'official',
        source: tick.source || ''
      });
      var secLookup = {};
      sectors.forEach(function (s) { secLookup[s.id] = s; });
      var activeChips = (tick.active_sectors || []).map(function (sid) {
        var nm = secLookup[sid] ? secLookup[sid].name : sid;
        return '<button type="button" class="hotspot-chip" data-jump-sec="' + esc(sid) + '">' + esc(nm) + '</button>';
      }).join('');

      tickInsp.innerHTML =
        '<div class="inspector-head">' +
          '<div>' +
            '<div class="inspector-kicker">' + formatTickTimeHtml(tick) + ' <span class="mono">/</span> <bdi>' + esc(phaseLabel(tick.phase)) + '</bdi></div>' +
            '<h4 class="inspector-title">' + esc(tick.title || '') + '</h4>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
            renderBadge(tick.epistemic) + tickAct +
          '</div>' +
        '</div>' +
        '<p class="kv-val" style="margin-bottom:10px;">' + esc(tick.summary || '') + '</p>' +
        (activeChips ? '<div class="hotspot-chip-list" style="margin-bottom:10px;">' + activeChips + '</div>' : '') +
        (tick.source ? '<div class="cell-source">' + esc(t('source_label')) + ': ' + esc(tick.source) + '</div>' : '');

      tickInsp.querySelectorAll('[data-jump-sec]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.selectedSectorId = btn.getAttribute('data-jump-sec');
          renderSimulationTab();
          syncUrl();
        });
      });
    }

    var secInsp = document.getElementById('theater-sector-inspector');
    if (secInsp) {
      var selSec = null;
      for (var k = 0; k < sectors.length; k++) {
        if (sectors[k].id === state.selectedSectorId) { selSec = sectors[k]; break; }
      }
      if (!selSec) {
        secInsp.innerHTML = '<p class="kv-val">' + esc(t('sector_select_prompt')) + '</p>';
      } else {
        var secActions = actionButtons({
          key: 'sector:' + selSec.id,
          tab: 'sim',
          type: 'sector',
          id: selSec.id,
          title: selSec.name,
          summary: (selSec.breach_time || '') + ' — ' + (selSec.failure_mode || ''),
          epistemic: selSec.epistemic || 'official',
          sources: selSec.sources || []
        });
        secInsp.setAttribute('data-record-key', 'sector:' + selSec.id);
        secInsp.innerHTML =
          '<div class="inspector-head">' +
            '<div>' +
              '<div class="inspector-kicker">' + esc(t('sector_brigade')) + ': ' + esc(selSec.brigade || '') + '</div>' +
              '<h4 class="inspector-title">' + esc(selSec.name) + '</h4>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
              renderBadge(selSec.epistemic) + secActions +
            '</div>' +
          '</div>' +
          '<div class="inspector-kv">' +
            '<div class="kv-block"><span class="kv-label">' + esc(t('sector_troops')) + '</span><p class="kv-val">' + esc(selSec.troops_stationed || '') + '</p></div>' +
            '<div class="kv-block kv-alert"><span class="kv-label">' + esc(t('sector_breach_time')) + '</span><p class="kv-val mono"><bdi dir="ltr">' + esc(selSec.breach_time || '') + '</bdi></p><p class="kv-val" style="margin-top:4px;">' + esc(selSec.breach_method || '') + '</p></div>' +
            '<div class="kv-block"><span class="kv-label">' + esc(t('sector_attackers')) + '</span><p class="kv-val">' + esc(selSec.attackers_est || '') + '</p></div>' +
            '<div class="kv-block kv-amber"><span class="kv-label">' + esc(t('sector_comms')) + '</span><p class="kv-val">' + esc(selSec.comms_status || '') + '</p></div>' +
            '<div class="kv-block"><span class="kv-label">' + esc(t('sector_relief')) + '</span><p class="kv-val mono"><bdi dir="ltr">' + esc(selSec.relief_time || '') + '</bdi></p>' + (selSec.relief_lag_note ? '<p class="kv-val" style="margin-top:4px;">' + esc(selSec.relief_lag_note) + '</p>' : '') + '</div>' +
            '<div class="kv-block"><span class="kv-label">' + esc(t('sector_casualties')) + '</span><p class="kv-val">' + esc(selSec.casualties_note || '') + '</p></div>' +
            '<div class="kv-block kv-alert"><span class="kv-label">' + esc(t('sector_failure_mode')) + '</span><p class="kv-val">' + esc(selSec.failure_mode || '') + '</p></div>' +
            (Array.isArray(selSec.sources) && selSec.sources.length ? '<div class="kv-block"><span class="kv-label">' + esc(t('field_source')) + '</span><p class="kv-val">' + esc(selSec.sources.join(' | ')) + '</p></div>' : '') +
          '</div>';
      }
    }
  }

  function startPlayback() {
    var data = getData();
    var ticks = (data && data.timeline_ticks) || [];
    if (ticks.length <= 1) return;
    stopPlayback();
    state.isPlaying = true;
    if (state.tickIndex >= ticks.length - 1) state.tickIndex = 0;
    renderSimulationTab();
    renderGraphTickScrubber();
    state.playTimer = setInterval(function () {
      if (state.tickIndex < ticks.length - 1) {
        state.tickIndex++;
        renderSimulationTab();
        renderGraphTickScrubber();
      } else {
        stopPlayback();
      }
    }, state.playSpeedMs);
  }

  function stopPlayback() {
    if (state.playTimer) {
      clearInterval(state.playTimer);
      state.playTimer = null;
    }
    state.isPlaying = false;
    var ppLbl = document.getElementById('play-pause-label');
    var ppIco = document.getElementById('play-pause-icon');
    if (ppLbl) ppLbl.textContent = t('sim_play');
    if (ppIco) ppIco.textContent = '[>]';
    var gLbl = document.getElementById('graph-play-label');
    if (gLbl) gLbl.textContent = t('sim_play');
  }

  /* ========================================================================
     DOSSIER TAB 3: COUNTERFACTUAL & FAULT-TREE LAB (14 VARIABLES + 3 PRESETS)
     ======================================================================== */
  function applyPreset(presetId, skipSimSync) {
    var data = getData();
    var presets = (data && data.scenario_presets) || [];
    var target = null;
    for (var i = 0; i < presets.length; i++) {
      if (presets[i].id === presetId) { target = presets[i]; break; }
    }
    if (!target) return;
    state.activePresetId = target.id;
    state.hardenedVars = {};
    var arr = Array.isArray(target.active_hardened_vars) ? target.active_hardened_vars : [];
    for (var k = 0; k < arr.length; k++) state.hardenedVars[arr[k]] = true;
    renderLabTab();
    if (!skipSimSync) syncLabToSim3d();
    syncUrl();
  }

  function detectMatchingPreset(presets) {
    var activeIds = Object.keys(state.hardenedVars).filter(function (k) { return state.hardenedVars[k]; }).sort().join(',');
    for (var i = 0; i < presets.length; i++) {
      var pIds = (presets[i].active_hardened_vars || []).slice().sort().join(',');
      if (pIds === activeIds) return presets[i].id;
    }
    return null;
  }

  function renderLabTab() {
    var data = getData();
    if (!data) return;
    var presets = Array.isArray(data.scenario_presets) ? data.scenario_presets : [];
    var variables = Array.isArray(data.variables) ? data.variables : [];

    var matchedPresetId = detectMatchingPreset(presets);

    var presetsGrid = document.getElementById('lab-presets-grid');
    if (presetsGrid) {
      presetsGrid.innerHTML = presets.map(function (p) {
        var isAct = matchedPresetId === p.id;
        var isOff = p.epistemic === 'official';
        var cnt = (p.active_hardened_vars || []).length;
        return (
          '<button type="button" class="preset-card' + (isOff ? ' preset-official' : '') + (isAct ? ' active' : '') + '" data-preset-id="' + esc(p.id) + '">' +
            '<div class="preset-card-top">' +
              renderBadge(p.epistemic) +
              '<span class="count-badge mono">' + cnt + ' / ' + variables.length + '</span>' +
            '</div>' +
            '<h3>' + esc(p.name) + '</h3>' +
            '<p>' + esc(p.summary || '') + '</p>' +
          '</button>'
        );
      }).join('');
      presetsGrid.querySelectorAll('[data-preset-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyPreset(btn.getAttribute('data-preset-id'));
        });
      });
    }

    var detailBox = document.getElementById('lab-preset-detail');
    var activePreset = null;
    for (var pi = 0; pi < presets.length; pi++) {
      if (presets[pi].id === (matchedPresetId || state.activePresetId)) { activePreset = presets[pi]; break; }
    }
    if (detailBox && activePreset) {
      detailBox.innerHTML =
        '<div class="kv-block"><span class="kv-label">' + esc(t('lab_outcome_title')) + '</span><p class="kv-val">' + esc(activePreset.projected_outcome || '') + '</p></div>' +
        '<div class="kv-block"><span class="kv-label">' + esc(t('lab_science_note')) + '</span><p class="kv-val">' + esc(activePreset.military_science_note || '') + '</p>' +
          (Array.isArray(activePreset.sources) && activePreset.sources.length ? '<div class="cell-source">' + esc(t('source_label')) + ': ' + esc(activePreset.sources.join(' | ')) + '</div>' : '') +
        '</div>';
    }

    var scores = {
      early_warning: LAB_BASELINE.early_warning,
      optics_comms: LAB_BASELINE.optics_comms,
      barrier_hold: LAB_BASELINE.barrier_hold,
      c2_survival: LAB_BASELINE.c2_survival,
      response_speed: LAB_BASELINE.response_speed
    };

    var activeCount = 0;
    for (var v = 0; v < variables.length; v++) {
      var vr = variables[v];
      if (state.hardenedVars[vr.id]) {
        activeCount++;
        var w = vr.impact_weights || {};
        scores.early_warning += Number(w.early_warning) || 0;
        scores.optics_comms += Number(w.optics_comms) || 0;
        scores.barrier_hold += Number(w.barrier_hold) || 0;
        scores.c2_survival += Number(w.c2_survival) || 0;
        scores.response_speed += Number(w.response_speed) || 0;
      }
    }

    var kpiDefs = [
      { key: 'early_warning', label: t('kpi_early_warning') },
      { key: 'optics_comms', label: t('kpi_optics_comms') },
      { key: 'barrier_hold', label: t('kpi_barrier_hold') },
      { key: 'c2_survival', label: t('kpi_c2_survival') },
      { key: 'response_speed', label: t('kpi_response_speed') }
    ];

    var totalScore = 0;
    var gaugesEl = document.getElementById('lab-gauges-grid');
    if (gaugesEl) {
      gaugesEl.innerHTML = kpiDefs.map(function (d) {
        var val = clamp(Math.round(scores[d.key]), 0, 100);
        totalScore += val;
        var base = LAB_BASELINE[d.key];
        var delta = val - base;
        var col = val >= 68 ? 'var(--c-official)' : (val >= 38 ? 'var(--c-disputed)' : 'var(--c-alert)');
        return (
          '<div class="gauge-row">' +
            '<div class="gauge-meta">' +
              '<span class="gauge-name">' + esc(d.label) + '</span>' +
              '<span class="gauge-numbers mono">' +
                (delta > 0 ? '<span class="gauge-delta">+' + delta + '</span>' : '') +
                '<strong style="color:' + col + '">' + val + '%</strong>' +
              '</span>' +
            '</div>' +
            '<div class="gauge-track">' +
              '<span class="gauge-baseline-mark" style="inset-inline-start:' + base + '%;"></span>' +
              '<div class="gauge-fill" style="width:' + val + '%;background:' + col + '"></div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    var compBox = document.getElementById('lab-composite-score');
    if (compBox) {
      var avg = Math.round(totalScore / kpiDefs.length);
      var avgCol = avg >= 68 ? 'var(--c-official)' : (avg >= 38 ? 'var(--c-disputed)' : 'var(--c-alert)');
      compBox.innerHTML = '<strong class="mono" style="color:' + avgCol + '">' + avg + '%</strong><span>INDEX</span>';
    }

    var faultMap = {};
    var faultOrder = [];
    for (var fi = 0; fi < variables.length; fi++) {
      var fVar = variables[fi];
      var nodes = Array.isArray(fVar.affected_fault_nodes) ? fVar.affected_fault_nodes : [];
      for (var ni = 0; ni < nodes.length; ni++) {
        var fn = nodes[ni];
        if (!faultMap[fn]) {
          faultMap[fn] = { total: 0, active: 0 };
          faultOrder.push(fn);
        }
        faultMap[fn].total++;
        if (state.hardenedVars[fVar.id]) faultMap[fn].active++;
      }
    }

    var faultBar = document.getElementById('lab-fault-tree-bar');
    var clearFaultBtn = document.getElementById('btn-clear-fault-filter');
    if (clearFaultBtn) clearFaultBtn.classList.toggle('hidden', !state.labFaultFilter);

    if (faultBar) {
      faultBar.innerHTML = faultOrder.map(function (fn) {
        var st = faultMap[fn];
        var cls = st.active === 0 ? 'state-exposed' : (st.active >= st.total ? 'state-mitigated' : 'state-partial');
        var stLbl = st.active === 0 ? t('fault_exposed') : t('fault_mitigated');
        var isSel = state.labFaultFilter === fn;
        return (
          '<button type="button" class="fault-chip ' + cls + (isSel ? ' selected-filter' : '') + '" data-fault-node="' + esc(fn) + '">' +
            '<span>' + esc(fn) + '</span>' +
            '<span class="mono">(' + st.active + '/' + st.total + ')</span>' +
            '<span style="opacity:0.8;font-size:0.75rem;">[' + esc(stLbl) + ']</span>' +
          '</button>'
        );
      }).join('');
      faultBar.querySelectorAll('[data-fault-node]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var node = btn.getAttribute('data-fault-node');
          state.labFaultFilter = (state.labFaultFilter === node) ? null : node;
          renderLabTab();
        });
      });
    }

    var cats = uniqueValues(variables, 'category');
    var catPills = document.getElementById('lab-var-cat-pills');
    if (catPills) {
      var pillsHtml = '<button type="button" class="pill-btn' + (state.labVarCat === 'all' ? ' active' : '') + '" data-var-cat="all">' + esc(t('filter_all')) + '</button>';
      cats.forEach(function (c) {
        pillsHtml += '<button type="button" class="pill-btn' + (state.labVarCat === c ? ' active' : '') + '" data-var-cat="' + esc(c) + '">' + esc(c) + '</button>';
      });
      catPills.innerHTML = pillsHtml;
      catPills.querySelectorAll('[data-var-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.labVarCat = btn.getAttribute('data-var-cat');
          renderLabTab();
        });
      });
    }

    var cntBadge = document.getElementById('lab-active-var-count');
    if (cntBadge) cntBadge.textContent = t('var_active_count') + ': ' + activeCount + ' / ' + variables.length;

    var varsGrid = document.getElementById('lab-variables-grid');
    if (varsGrid) {
      var filtered = variables.filter(function (v) {
        if (!matchesEpistemic(v.epistemic || 'official')) return false;
        if (state.labVarCat !== 'all' && v.category !== state.labVarCat) return false;
        if (state.labFaultFilter && (!Array.isArray(v.affected_fault_nodes) || v.affected_fault_nodes.indexOf(state.labFaultFilter) === -1)) return false;
        return true;
      });

      if (filtered.length === 0) {
        varsGrid.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>';
      } else {
        varsGrid.innerHTML = filtered.map(function (v) {
          var isHard = !!state.hardenedVars[v.id];
          var w = v.impact_weights || {};
          var weightChips = [];
          kpiDefs.forEach(function (kd) {
            if (Number(w[kd.key]) > 0) {
              weightChips.push('<span class="weight-tag mono">+' + w[kd.key] + ' ' + esc(kd.label) + '</span>');
            }
          });
          var acts = actionButtons({
            key: 'variable:' + v.id,
            tab: 'lab',
            type: 'variable',
            id: v.id,
            title: '[' + v.id + '] ' + (v.name_ar || v.name_en || ''),
            summary: v.mechanism || '',
            epistemic: v.epistemic || 'official',
            source: v.source || ''
          });

          return (
            '<article class="var-card' + (isHard ? ' hardened' : '') + '" data-record-key="variable:' + esc(v.id) + '">' +
              '<div class="var-card-head">' +
                '<div>' +
                  '<div class="var-code-row">' +
                    '<span class="var-code mono">' + esc(v.id) + '</span>' +
                    '<span class="badge badge-neutral">' + esc(v.category || '') + '</span>' +
                    renderBadge(v.epistemic) +
                  '</div>' +
                  '<h4 class="var-name-ar">' + esc(v.name_ar || v.name_en || '') + '</h4>' +
                  (v.name_en && v.name_en !== v.name_ar ? '<div class="var-name-en mono">' + esc(v.name_en) + '</div>' : '') +
                '</div>' +
                '<button type="button" class="var-toggle-btn' + (isHard ? ' is-hardened' : '') + '" data-toggle-var="' + esc(v.id) + '">' +
                  '<span class="toggle-knob"></span>' +
                  '<span>' + esc(isHard ? t('var_hardened_state') : t('var_oct7_state')) + '</span>' +
                '</button>' +
              '</div>' +
              '<div class="var-compare-split">' +
                '<div class="var-col var-col-base"><strong>' + esc(t('var_oct7_state')) + '</strong>' + esc(v.oct7_baseline || '') + '</div>' +
                '<div class="var-col var-col-alt"><strong>' + esc(t('var_hardened_state')) + '</strong>' + esc(v.hardened_alt || '') + '</div>' +
              '</div>' +
              '<p class="var-mechanism"><strong>' + esc(t('var_mechanism')) + ':</strong> ' + esc(v.mechanism || '') + '</p>' +
              '<div class="var-weights-row">' + weightChips.join('') + '</div>' +
              '<div class="var-foot">' +
                '<span>' + esc(t('source_label')) + ': ' + esc(v.source || '') + '</span>' +
                acts +
              '</div>' +
            '</article>'
          );
        }).join('');

        varsGrid.querySelectorAll('[data-toggle-var]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-toggle-var');
            state.hardenedVars[id] = !state.hardenedVars[id];
            renderLabTab();
            syncLabToSim3d();
          });
        });
      }
    }
  }

  /* ========================================================================
     DOSSIER TAB 4: WARNINGS TIMELINE, EXPOSED VS HIDDEN & 8 ANOMALIES
     ======================================================================== */
  function renderWarningsTab() {
    var data = getData();
    if (!data) return;
    var warnings = Array.isArray(data.warnings_timeline) ? data.warnings_timeline : [];
    var exposed = Array.isArray(data.exposed_vs_hidden) ? data.exposed_vs_hidden : [];
    var anomalies = Array.isArray(data.anomalies_registry) ? data.anomalies_registry : [];

    var wCats = uniqueValues(warnings, 'category');
    var wCatEl = document.getElementById('warnings-cat-pills');
    if (wCatEl) {
      var html = '<button type="button" class="pill-btn' + (state.warningsCat === 'all' ? ' active' : '') + '" data-w-cat="all">' + esc(t('warnings_filter_all')) + '</button>';
      wCats.forEach(function (c) {
        html += '<button type="button" class="pill-btn' + (state.warningsCat === c ? ' active' : '') + '" data-w-cat="' + esc(c) + '">' + esc(c) + '</button>';
      });
      wCatEl.innerHTML = html;
      wCatEl.querySelectorAll('[data-w-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.warningsCat = btn.getAttribute('data-w-cat');
          renderWarningsTab();
        });
      });
    }

    var q = (state.warningsQuery || '').trim().toLowerCase();
    var filteredW = warnings.filter(function (w) {
      if (!matchesEpistemic(w.epistemic || 'official')) return false;
      if (state.warningsCat !== 'all' && w.category !== state.warningsCat) return false;
      if (q) {
        var blob = [w.date, w.category, w.title, w.recipient, w.content, w.response, (w.sources || []).join(' ')].join(' ').toLowerCase();
        if (blob.indexOf(q) === -1) return false;
      }
      return true;
    });

    var wCnt = document.getElementById('warnings-count-badge');
    if (wCnt) wCnt.textContent = filteredW.length + ' / ' + warnings.length + ' ' + t('items_count');

    var wList = document.getElementById('warnings-timeline-list');
    if (wList) {
      if (filteredW.length === 0) {
        wList.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>';
      } else {
        wList.innerHTML = filteredW.map(function (w, idx) {
          var key = 'warning:' + (w.id || idx);
          var acts = actionButtons({
            key: key,
            tab: 'warnings',
            type: 'warning',
            id: w.id || String(idx),
            title: (w.date ? w.date + ' — ' : '') + (w.title || ''),
            summary: w.content || '',
            epistemic: w.epistemic || 'official',
            sources: w.sources || []
          });
          return (
            '<article class="warning-entry" data-record-key="' + esc(key) + '">' +
              '<div class="warning-top">' +
                '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
                  '<bdi class="warning-date mono" dir="ltr">' + esc(w.date || '') + '</bdi>' +
                  '<span class="badge badge-neutral">' + esc(w.category || '') + '</span>' +
                  renderBadge(w.epistemic) +
                '</div>' +
                acts +
              '</div>' +
              '<h4 class="warning-title">' + esc(w.title || '') + '</h4>' +
              '<div class="warning-body-grid">' +
                '<div class="warning-col"><strong>' + esc(t('field_recipient')) + ': ' + esc(w.recipient || '') + '</strong>' + esc(w.content || '') + '</div>' +
                '<div class="warning-col"><strong>' + esc(t('field_response')) + '</strong>' + esc(w.response || '') + '</div>' +
              '</div>' +
              '<div class="warning-meta-foot">' +
                '<span>' + esc(t('source_label')) + ': ' + esc((w.sources || []).join(' | ')) + '</span>' +
              '</div>' +
            '</article>'
          );
        }).join('');
      }
    }

    var expEl = document.getElementById('exposed-hidden-table');
    if (expEl) {
      expEl.innerHTML =
        '<div class="table-scroll"><table class="forensic-table">' +
          '<thead><tr>' +
            '<th>' + esc(t('col_dimension')) + '</th>' +
            '<th>' + esc(t('col_exposed')) + '</th>' +
            '<th>' + esc(t('col_concealed')) + '</th>' +
            '<th>' + esc(t('col_analysis')) + '</th>' +
          '</tr></thead>' +
          '<tbody>' +
            exposed.map(function (row) {
              return (
                '<tr>' +
                  '<td class="cell-strong">' + esc(row.dimension) + '</td>' +
                  '<td>' + esc(row.exposed_in_files) + '</td>' +
                  '<td>' + esc(row.concealed_by_hamas) + '</td>' +
                  '<td>' + esc(row.analytical_note) + (row.source ? '<span class="cell-source">' + esc(row.source) + '</span>' : '') + '</td>' +
                '</tr>'
              );
            }).join('') +
          '</tbody>' +
        '</table></div>';
    }

    var aCats = uniqueValues(anomalies, 'category');
    var aCatEl = document.getElementById('anomalies-cat-pills');
    if (aCatEl) {
      var aHtml = '<button type="button" class="pill-btn' + (state.anomaliesCat === 'all' ? ' active' : '') + '" data-a-cat="all">' + esc(t('filter_all')) + '</button>';
      aCats.forEach(function (c) {
        aHtml += '<button type="button" class="pill-btn' + (state.anomaliesCat === c ? ' active' : '') + '" data-a-cat="' + esc(c) + '">' + esc(c) + '</button>';
      });
      aCatEl.innerHTML = aHtml;
      aCatEl.querySelectorAll('[data-a-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.anomaliesCat = btn.getAttribute('data-a-cat');
          renderWarningsTab();
        });
      });
    }

    var filteredA = anomalies.filter(function (an) {
      if (!matchesEpistemic(an.epistemic || 'investigative')) return false;
      if (state.anomaliesCat !== 'all' && an.category !== state.anomaliesCat) return false;
      return true;
    });

    var aCnt = document.getElementById('anomalies-count-badge');
    if (aCnt) aCnt.textContent = filteredA.length + ' / ' + anomalies.length + ' ' + t('items_count');

    var aGrid = document.getElementById('anomalies-grid');
    if (aGrid) {
      if (filteredA.length === 0) {
        aGrid.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>';
      } else {
        aGrid.innerHTML = filteredA.map(function (an, idx) {
          var key = 'anomaly:' + (an.id || idx);
          var acts = actionButtons({
            key: key,
            tab: 'warnings',
            type: 'anomaly',
            id: an.id || String(idx),
            title: an.title || '',
            summary: an.critical_question || an.official_record || '',
            epistemic: an.epistemic || 'investigative',
            sources: an.sources || []
          });
          return (
            '<article class="anomaly-entry" data-record-key="' + esc(key) + '">' +
              '<div class="warning-top">' +
                '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
                  '<span class="badge badge-neutral">' + esc(an.category || '') + '</span>' +
                  renderBadge(an.epistemic) +
                '</div>' +
                acts +
              '</div>' +
              '<h4 class="warning-title">' + esc(an.title || '') + '</h4>' +
              '<div class="anomaly-split">' +
                '<div class="anomaly-half anomaly-official"><strong>' + esc(t('field_official_record')) + '</strong>' + esc(an.official_record || '') + '</div>' +
                '<div class="anomaly-half anomaly-question"><strong>' + esc(t('field_critical_question')) + '</strong>' + esc(an.critical_question || '') + '</div>' +
              '</div>' +
              '<div class="warning-meta-foot">' +
                '<span>' + esc(t('source_label')) + ': ' + esc((an.sources || []).join(' | ')) + '</span>' +
              '</div>' +
            '</article>'
          );
        }).join('');
      }
    }
  }

  /* ========================================================================
     DOSSIER TAB 5: 2018 VS 2023, CASUALTY LEDGER, TECH STACK & ASYMMETRY
     ======================================================================== */
  function renderCompareTab() {
    var data = getData();
    if (!data) return;

    var comp = Array.isArray(data.comparison_2018_2023) ? data.comparison_2018_2023 : [];
    var compEl = document.getElementById('comparison-2018-2023-table');
    if (compEl) {
      compEl.innerHTML =
        '<div class="table-scroll"><table class="forensic-table">' +
          '<thead><tr>' +
            '<th>' + esc(t('col_dimension')) + '</th>' +
            '<th>' + esc(t('col_march2018')) + '</th>' +
            '<th>' + esc(t('col_oct7')) + '</th>' +
            '<th>' + esc(t('col_delta')) + '</th>' +
          '</tr></thead>' +
          '<tbody>' +
            comp.map(function (r) {
              return (
                '<tr>' +
                  '<td class="cell-strong">' + esc(r.dimension) + '<div style="margin-top:5px;">' + renderBadge(r.epistemic) + '</div></td>' +
                  '<td>' + esc(r.march_2018_2019) + '</td>' +
                  '<td>' + esc(r.oct7_2023) + '</td>' +
                  '<td>' + esc(r.delta_analysis) + (r.source ? '<span class="cell-source">' + esc(r.source) + '</span>' : '') + '</td>' +
                '</tr>'
              );
            }).join('') +
          '</tbody>' +
        '</table></div>';
    }

    var ledger = Array.isArray(data.march_casualty_ledger) ? data.march_casualty_ledger : [];
    var ledEl = document.getElementById('march-casualty-ledger');
    if (ledEl) {
      ledEl.innerHTML = ledger.map(function (l) {
        return (
          '<article class="ledger-entry">' +
            '<h4>' + esc(l.source_org) + '</h4>' +
            '<div class="ledger-stat-row"><strong>' + esc(t('col_scope')) + '</strong>' + esc(l.scope) + '</div>' +
            '<div class="ledger-stat-row"><strong>' + esc(t('col_fatalities')) + '</strong><span class="mono">' + esc(l.fatalities) + '</span></div>' +
            '<div class="ledger-stat-row"><strong>' + esc(t('col_injuries')) + '</strong><span class="mono">' + esc(l.injuries) + '</span></div>' +
            '<div class="ledger-stat-row"><strong>' + esc(t('col_affiliation')) + '</strong>' + esc(l.affiliation_finding) + '</div>' +
            (l.notes ? '<div class="cell-source"><strong>' + esc(t('col_notes')) + ':</strong> ' + esc(l.notes) + '</div>' : '') +
          '</article>'
        );
      }).join('');
    }

    var tech = Array.isArray(data.israeli_tech_stack) ? data.israeli_tech_stack : [];
    var layers = uniqueValues(tech, 'layer');
    var layerPills = document.getElementById('tech-stack-layer-pills');
    if (layerPills) {
      var pHtml = '<button type="button" class="pill-btn' + (state.techLayer === 'all' ? ' active' : '') + '" data-tech-layer="all">' + esc(t('filter_all')) + '</button>';
      layers.forEach(function (ly) {
        pHtml += '<button type="button" class="pill-btn' + (state.techLayer === ly ? ' active' : '') + '" data-tech-layer="' + esc(ly) + '">' + esc(ly) + '</button>';
      });
      layerPills.innerHTML = pHtml;
      layerPills.querySelectorAll('[data-tech-layer]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.techLayer = btn.getAttribute('data-tech-layer');
          renderCompareTab();
        });
      });
    }

    var tq = (state.techQuery || '').trim().toLowerCase();
    var filteredTech = tech.filter(function (x) {
      if (!matchesEpistemic(x.epistemic || 'official')) return false;
      if (state.techLayer !== 'all' && x.layer !== state.techLayer) return false;
      if (tq) {
        var blob = [x.name, x.oem, x.layer, x.role, x.deployment_scope, x.oct7_status, x.source].join(' ').toLowerCase();
        if (blob.indexOf(tq) === -1) return false;
      }
      return true;
    });

    var tCnt = document.getElementById('tech-stack-count-badge');
    if (tCnt) tCnt.textContent = filteredTech.length + ' / ' + tech.length + ' ' + t('items_count');

    var tGrid = document.getElementById('tech-stack-grid');
    if (tGrid) {
      if (filteredTech.length === 0) {
        tGrid.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>';
      } else {
        tGrid.innerHTML = filteredTech.map(function (x, idx) {
          var key = 'tech:' + (x.id || idx);
          var acts = actionButtons({
            key: key,
            tab: 'compare',
            type: 'tech',
            id: x.id || String(idx),
            title: x.name || '',
            summary: (x.oem || '') + ' — ' + (x.oct7_status || x.role || ''),
            epistemic: x.epistemic || 'official',
            source: x.source || ''
          });
          return (
            '<article class="tech-entry" data-record-key="' + esc(key) + '">' +
              '<div class="tech-card-head">' +
                '<div>' +
                  '<h4>' + esc(x.name) + '</h4>' +
                  '<div class="tech-oem">' + esc(x.oem || '') + '</div>' +
                '</div>' +
                renderBadge(x.epistemic) +
              '</div>' +
              '<div><span class="badge badge-neutral">' + esc(x.layer || '') + '</span></div>' +
              '<div class="tech-row"><strong>' + esc(t('field_role')) + ':</strong> ' + esc(x.role || '') + '</div>' +
              '<div class="tech-row"><strong>' + esc(t('col_scope')) + ':</strong> ' + esc(x.deployment_scope || '') + '</div>' +
              '<div class="tech-row"><strong>' + esc(t('field_oct7_status')) + ':</strong> ' + esc(x.oct7_status || '') + '</div>' +
              '<div class="var-foot">' +
                '<span>' + esc(x.source || '') + '</span>' +
                acts +
              '</div>' +
            '</article>'
          );
        }).join('');
      }
    }

    var asym = Array.isArray(data.asymmetry_matrix) ? data.asymmetry_matrix : [];
    var asymEl = document.getElementById('asymmetry-matrix-table');
    if (asymEl) {
      asymEl.innerHTML =
        '<div class="table-scroll"><table class="forensic-table">' +
          '<thead><tr>' +
            '<th>' + esc(t('col_dimension')) + '</th>' +
            '<th>' + esc(t('col_israel_stack')) + '</th>' +
            '<th>' + esc(t('col_hamas_oct7')) + '</th>' +
            '<th>' + esc(t('source_label')) + '</th>' +
          '</tr></thead>' +
          '<tbody>' +
            asym.map(function (row) {
              return (
                '<tr>' +
                  '<td class="cell-strong">' + esc(row.domain) + '</td>' +
                  '<td>' + esc(row.israel_stack) + '</td>' +
                  '<td>' + esc(row.hamas_oct7) + '</td>' +
                  '<td class="cell-source" style="margin:0;">' + esc(row.source || '') + '</td>' +
                '</tr>'
              );
            }).join('') +
          '</tbody>' +
        '</table></div>';
    }

    var seized = Array.isArray(data.idf_seized_weapons) ? data.idf_seized_weapons : [];
    var seizedEl = document.getElementById('seized-weapons-grid');
    if (seizedEl) {
      seizedEl.innerHTML = seized.map(function (s) {
        return (
          '<article class="seized-entry">' +
            '<div class="seized-num mono">' + esc(Number(s.count || 0).toLocaleString('en-US')) + '</div>' +
            '<div class="seized-item">' + esc(s.item) + '</div>' +
            '<p class="seized-notes">' + esc(s.notes || '') + '</p>' +
            (s.source ? '<div class="cell-source">' + esc(s.source) + '</div>' : '') +
          '</article>'
        );
      }).join('');
    }
  }

  /* ========================================================================
     DOSSIER TAB 6: CONTRACTORS, SITE 512, NDAA, SUPPLY, 3 SCHOOLS & AUDITS
     ======================================================================== */
  function renderContractorsTab() {
    var data = getData();
    if (!data) return;

    var ctrs = Array.isArray(data.fortification_contractors) ? data.fortification_contractors : [];
    var roles = uniqueValues(ctrs, 'role_category');
    var roleEl = document.getElementById('contractors-role-pills');
    if (roleEl) {
      var rHtml = '<button type="button" class="pill-btn' + (state.contractorRole === 'all' ? ' active' : '') + '" data-c-role="all">' + esc(t('filter_all')) + '</button>';
      roles.forEach(function (r) {
        rHtml += '<button type="button" class="pill-btn' + (state.contractorRole === r ? ' active' : '') + '" data-c-role="' + esc(r) + '">' + esc(r) + '</button>';
      });
      roleEl.innerHTML = rHtml;
      roleEl.querySelectorAll('[data-c-role]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.contractorRole = btn.getAttribute('data-c-role');
          renderContractorsTab();
        });
      });
    }

    var cEpEl = document.getElementById('contractors-epistemic-pills');
    if (cEpEl) {
      var epOpts = [
        { k: 'all', lbl: t('filter_all'), cls: '' },
        { k: 'official', lbl: t('badge_official'), cls: '' },
        { k: 'investigative', lbl: t('badge_investigative'), cls: '' },
        { k: 'undisclosed', lbl: t('badge_undisclosed'), cls: ' pill-undisclosed' },
        { k: 'disputed', lbl: t('badge_disputed'), cls: '' }
      ];
      cEpEl.innerHTML = epOpts.map(function (o) {
        return '<button type="button" class="pill-btn' + o.cls + (state.contractorEpistemic === o.k ? ' active' : '') + '" data-c-ep="' + o.k + '">' + esc(o.lbl) + '</button>';
      }).join('');
      cEpEl.querySelectorAll('[data-c-ep]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.contractorEpistemic = btn.getAttribute('data-c-ep');
          renderContractorsTab();
        });
      });
    }

    var cq = (state.contractorQuery || '').trim().toLowerCase();
    var filteredCtrs = ctrs.filter(function (c) {
      if (!matchesEpistemic(c.epistemic || 'official')) return false;
      if (state.contractorRole !== 'all' && c.role_category !== state.contractorRole) return false;
      if (state.contractorEpistemic !== 'all' && c.epistemic !== state.contractorEpistemic) return false;
      if (cq) {
        var blob = [c.name, c.role_category, c.country, c.scope, c.value_or_backlog, c.status_tag, c.source].join(' ').toLowerCase();
        if (blob.indexOf(cq) === -1) return false;
      }
      return true;
    });

    var cCnt = document.getElementById('contractors-count-badge');
    if (cCnt) cCnt.textContent = filteredCtrs.length + ' / ' + ctrs.length + ' ' + t('items_count');

    var cGrid = document.getElementById('contractors-grid');
    if (cGrid) {
      if (filteredCtrs.length === 0) {
        cGrid.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>';
      } else {
        cGrid.innerHTML = filteredCtrs.map(function (c, idx) {
          var key = 'contractor:' + (c.id || idx);
          var isUndisc = c.epistemic === 'undisclosed';
          var acts = actionButtons({
            key: key,
            tab: 'contractors',
            type: 'contractor',
            id: c.id || String(idx),
            title: c.name || '',
            summary: (c.scope || '') + (c.value_or_backlog ? ' (' + c.value_or_backlog + ')' : ''),
            epistemic: c.epistemic || 'official',
            source: c.source || ''
          });
          return (
            '<article class="contractor-entry' + (isUndisc ? ' is-undisclosed' : '') + '" data-record-key="' + esc(key) + '">' +
              '<div class="contractor-head">' +
                '<h4>' + esc(c.name) + '</h4>' +
                renderBadge(c.epistemic) +
              '</div>' +
              '<div class="contractor-meta-pills">' +
                '<span class="badge badge-neutral">' + esc(c.role_category || '') + '</span>' +
                (c.country ? '<span class="badge badge-neutral">' + esc(c.country) + '</span>' : '') +
              '</div>' +
              '<div class="tech-row">' + esc(c.scope || '') + '</div>' +
              (c.value_or_backlog ? '<div class="contractor-val mono"><bdi dir="ltr">' + esc(c.value_or_backlog) + '</bdi></div>' : '') +
              (c.status_tag ? '<div class="tech-row"><strong>' + esc(t('col_status')) + ':</strong> ' + esc(c.status_tag) + '</div>' : '') +
              '<div class="var-foot">' +
                '<span>' + esc(c.source || '') + '</span>' +
                acts +
              '</div>' +
            '</article>'
          );
        }).join('');
      }
    }

    var ndaa = data.ndaa_funding || {};
    var antiArr = Array.isArray(ndaa.anti_tunnel) ? ndaa.anti_tunnel : [];
    var cuasArr = Array.isArray(ndaa.counter_uas) ? ndaa.counter_uas : [];

    var antiTotal = 0, antiPre = 0, cuasTotal = 0, cuasPre = 0;
    antiArr.forEach(function (r) {
      var v = Number(r.amount_m) || 0;
      antiTotal += v;
      if (String(r.fy) <= 'FY2023') antiPre += v;
    });
    cuasArr.forEach(function (r) {
      var v = Number(r.amount_m) || 0;
      cuasTotal += v;
      if (String(r.fy) <= 'FY2023') cuasPre += v;
    });

    var kpiEl = document.getElementById('ndaa-summary-kpis');
    if (kpiEl) {
      kpiEl.innerHTML =
        '<div class="ndaa-kpi"><strong class="mono" style="color:var(--c-official-text)"><bdi dir="ltr">$' + antiTotal.toFixed(0) + 'M</bdi></strong><span>' + esc(t('ndaa_anti_tunnel')) + ' <bdi dir="ltr">(FY16–FY25)</bdi></span></div>' +
        '<div class="ndaa-kpi"><strong class="mono" style="color:var(--c-investigative-text)"><bdi dir="ltr">$' + cuasTotal.toFixed(0) + 'M</bdi></strong><span>' + esc(t('ndaa_counter_uas')) + ' <bdi dir="ltr">(FY20–FY25)</bdi></span></div>' +
        '<div class="ndaa-kpi"><strong class="mono" style="color:var(--c-disputed-text)"><bdi dir="ltr">' + esc(ndaa.pre_oct7_ratio || '3.6:1') + '</bdi></strong><span>' + esc(t('ndaa_ratio_label')) + '</span></div>' +
        '<div class="ndaa-kpi"><strong class="mono"><bdi dir="ltr">$' + antiPre.toFixed(0) + 'M / $' + cuasPre.toFixed(0) + 'M</bdi></strong><span><bdi dir="ltr">FY16–FY23 (Pre-Oct 7)</bdi></span></div>';
    }

    var chartEl = document.getElementById('ndaa-chart-container');
    if (chartEl && global.ModelsRenderer) {
      chartEl.innerHTML = global.ModelsRenderer.renderNdaaChart(ndaa, getUI());
    }
    var footEl = document.getElementById('ndaa-footnote');
    if (footEl) {
      footEl.textContent = (ndaa.summary || '') + (ndaa.source ? ' — ' + t('source_label') + ': ' + ndaa.source : '');
    }

    var supply = Array.isArray(data.international_supply) ? data.international_supply : [];
    var filteredSup = supply.filter(function (s) { return matchesEpistemic(s.epistemic || 'official'); });
    var supEl = document.getElementById('international-supply-grid');
    if (supEl) {
      if (filteredSup.length === 0) {
        supEl.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>';
      } else {
        supEl.innerHTML = filteredSup.map(function (s, idx) {
          var key = 'supply:' + idx;
          var acts = actionButtons({
            key: key,
            tab: 'contractors',
            type: 'supply',
            id: String(idx),
            title: s.country || '',
            summary: (s.share_or_value || '') + ' — ' + (s.legal_export_status || ''),
            epistemic: s.epistemic || 'official',
            source: s.source || ''
          });
          return (
            '<article class="supply-entry" data-record-key="' + esc(key) + '">' +
              '<div class="supply-head">' +
                '<h4>' + esc(s.country) + '</h4>' +
                renderBadge(s.epistemic) +
              '</div>' +
              '<div class="supply-share mono">' + esc(s.share_or_value || '') + '</div>' +
              '<div class="tech-row"><strong>' + esc(t('col_contractor')) + ':</strong> ' + esc(s.key_firms || '') + '</div>' +
              '<div class="tech-row"><strong>' + esc(t('col_status')) + ':</strong> ' + esc(s.legal_export_status || '') + '</div>' +
              '<div class="var-foot"><span>' + esc(s.source || '') + '</span>' + acts + '</div>' +
            '</article>'
          );
        }).join('');
      }
    }

    var schools = Array.isArray(data.interpretive_schools) ? data.interpretive_schools : [];
    var schEl = document.getElementById('interpretive-schools-grid');
    if (schEl) {
      schEl.innerHTML = schools.map(function (sch, idx) {
        var key = 'school:' + (sch.id || idx);
        var acts = actionButtons({
          key: key,
          tab: 'contractors',
          type: 'school',
          id: sch.id || String(idx),
          title: sch.title || '',
          summary: sch.core_thesis || '',
          epistemic: sch.epistemic || 'disputed',
          sources: []
        });
        var evList = (sch.supporting_evidence || []).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('');
        var tenList = (sch.internal_tensions_or_critiques || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
        return (
          '<article class="school-entry" data-record-key="' + esc(key) + '">' +
            '<div class="school-header">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">' +
                '<span class="mono" style="font-size:0.78rem;color:var(--text-muted);">[0' + (idx + 1) + ']</span>' +
                '<div style="display:flex;gap:5px;align-items:center;">' + renderBadge(sch.epistemic) + acts + '</div>' +
              '</div>' +
              '<h4>' + esc(sch.title) + '</h4>' +
              '<div class="school-proponents"><strong>' + esc(t('school_proponents')) + ':</strong> ' + esc(sch.proponents || '') + '</div>' +
            '</div>' +
            '<div class="school-thesis"><strong>' + esc(t('school_thesis')) + ':</strong> ' + esc(sch.core_thesis || '') + '</div>' +
            '<div class="school-list-section"><h5>' + esc(t('school_evidence')) + '</h5><ul>' + evList + '</ul></div>' +
            '<div class="school-list-section tensions-box"><h5>' + esc(t('school_tensions')) + '</h5><ul>' + tenList + '</ul></div>' +
          '</article>'
        );
      }).join('');
    }

    var aq = data.audits_and_quotes || {};
    var rawAudits = Array.isArray(aq.audits) ? aq.audits : [];
    var audits = rawAudits.filter(function (a) { return matchesEpistemic(a.epistemic || 'official'); });
    var audEl = document.getElementById('audits-list');
    if (audEl) {
      if (audits.length === 0) {
        audEl.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>';
      } else {
        audEl.innerHTML = audits.map(function (a) {
          var origIdx = rawAudits.indexOf(a);
          var key = 'audit:' + origIdx;
          var acts = actionButtons({
            key: key,
            tab: 'contractors',
            type: 'audit',
            id: String(origIdx),
            title: (a.year ? a.year + ' — ' : '') + (a.title || ''),
            summary: a.finding || '',
            epistemic: a.epistemic || 'official',
            source: a.source || ''
          });
          return (
            '<article class="audit-entry" data-record-key="' + esc(key) + '">' +
              '<div class="audit-top">' +
                '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-width:0;">' +
                  '<bdi class="warning-date mono" dir="ltr">' + esc(a.year || '') + '</bdi>' +
                  '<span class="badge badge-neutral">' + esc(a.body || '') + '</span>' +
                  renderBadge(a.epistemic) +
                '</div>' +
                acts +
              '</div>' +
              '<h4 class="warning-title">' + esc(a.title || '') + '</h4>' +
              '<p class="kv-val">' + esc(a.finding || '') + '</p>' +
              '<div class="cell-source">' + esc(t('source_label')) + ': ' + esc(a.source || '') + '</div>' +
            '</article>'
          );
        }).join('');
      }
    }

    var quotes = Array.isArray(aq.officer_quotes) ? aq.officer_quotes : [];
    var qtEl = document.getElementById('officer-quotes-grid');
    if (qtEl) {
      qtEl.innerHTML = quotes.map(function (q, idx) {
        var key = 'quote:' + idx;
        var acts = actionButtons({
          key: key,
          tab: 'contractors',
          type: 'quote',
          id: String(idx),
          title: (q.person || '') + (q.role ? ' — ' + q.role : ''),
          summary: (q.pre_oct7_quote || '') + ' / ' + (q.post_oct7_quote_or_action || ''),
          epistemic: 'official',
          source: q.source || ''
        });
        return (
          '<article class="quote-entry" data-record-key="' + esc(key) + '">' +
            '<div class="quote-person">' +
              '<div><h5>' + esc(q.person || '') + '</h5><span class="quote-role">' + esc(q.role || '') + '</span></div>' +
              acts +
            '</div>' +
            '<div class="quote-compare">' +
              '<div class="quote-pane quote-pre"><strong>' + esc(t('quote_pre')) + '</strong>' + esc(q.pre_oct7_quote || '') + '</div>' +
              '<div class="quote-pane quote-post"><strong>' + esc(t('quote_post')) + '</strong>' + esc(q.post_oct7_quote_or_action || '') + '</div>' +
            '</div>' +
            '<div class="cell-source">' + esc(t('source_label')) + ': ' + esc(q.source || '') + '</div>' +
          '</article>'
        );
      }).join('');
    }
  }

  /* ========================================================================
     DOSSIER TABS 7, 8, 9 (V7): COMMANDERS, CORPORATE & TASE, ENERGY & CORRIDORS
     ======================================================================== */
  function renderCommandersTab() {
    var root = document.getElementById('commanders-panel-content');
    if (!root) return;
    var data = getData();
    var cl = (data && data.commanders_ledger) || null;
    if (!cl) { root.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>'; return; }

    var tp = cl.turgeman_panel || {};
    var g = Number(tp.green) || 10;
    var o = Number(tp.orange) || 10;
    var r = Number(tp.red) || 5;
    var tot = Math.max(1, g + o + r);
    var redProbes = Array.isArray(tp.red_probes) ? tp.red_probes : [];
    var officers = (Array.isArray(cl.officers) ? cl.officers : []).filter(function (off) {
      return matchesEpistemic(off.epistemic || 'official');
    });

    root.innerHTML =
      '<div class="editorial-header-block">' +
        '<div class="model-header-top"><h3>' + escBidi(cl.title || t('dossier_tab_commanders')) + '</h3><span class="count-badge mono">' + officers.length + ' ' + esc(t('items_count')) + '</span></div>' +
        '<p class="model-header-summary">' + escBidi(cl.subtitle || '') + '</p>' +
      '</div>' +
      '<div class="v7-section-card">' +
        '<h4 class="subsection-title">' + escBidi(tp.title || 'Sami Turgeman Review Panel') + '</h4>' +
        '<p class="model-header-summary">' + escBidi(tp.summary || '') + '</p>' +
        '<div class="turgeman-bar-wrap">' +
          '<div class="turgeman-bar" role="img" aria-label="Turgeman 10 Green / 10 Orange / 5 Red">' +
            '<div class="turgeman-seg turgeman-seg-green mono" style="width:' + ((g / tot) * 100).toFixed(1) + '%">' + g + '</div>' +
            '<div class="turgeman-seg turgeman-seg-orange mono" style="width:' + ((o / tot) * 100).toFixed(1) + '%">' + o + '</div>' +
            '<div class="turgeman-seg turgeman-seg-red mono" style="width:' + ((r / tot) * 100).toFixed(1) + '%">' + r + '</div>' +
          '</div>' +
          '<div class="turgeman-legend">' +
            '<span><strong>' + esc(t('turgeman_green')) + ':</strong> <bdi dir="ltr">' + g + '</bdi></span>' +
            '<span><strong>' + esc(t('turgeman_orange')) + ':</strong> <bdi dir="ltr">' + o + '</bdi></span>' +
            '<span><strong>' + esc(t('turgeman_red')) + ':</strong> <bdi dir="ltr">' + r + '</bdi></span>' +
          '</div>' +
        '</div>' +
        (redProbes.length
          ? '<div class="turgeman-red-list">' + redProbes.map(function (rp, idx) {
              return '<div class="turgeman-red-item"><span class="mono" style="color:var(--c-alert-text);font-weight:700;">R' + (idx + 1) + '</span> ' + escBidi(rp) + '</div>';
            }).join('') + '</div>'
          : '') +
        (tp.zamir_vs_katz ? '<p class="kv-val" style="margin-top:10px;max-width:75ch;">' + escBidi(tp.zamir_vs_katz) + '</p>' : '') +
      '</div>' +
      '<div class="table-scroll"><table class="forensic-table">' +
        '<thead><tr>' +
          '<th>' + esc(t('dossier_tab_commanders')) + '</th>' +
          '<th>' + esc(t('field_role')) + '</th>' +
          '<th>' + esc(t('col_status')) + '</th>' +
          '<th>' + esc(t('field_official_record')) + '</th>' +
          '<th></th>' +
        '</tr></thead>' +
        '<tbody>' +
          (officers.length
            ? officers.map(function (off, idx) {
                var key = 'commander:' + (off.id || idx);
                var acts = actionButtons({
                  key: key, tab: 'commanders', type: 'commander', id: off.id || String(idx),
                  title: off.name || '', summary: off.turgeman_action || off.status_2023_2026 || '',
                  epistemic: off.epistemic || 'official', source: off.source || ''
                });
                return (
                  '<tr data-record-key="' + esc(key) + '">' +
                    '<td class="cell-strong">' + escBidi(off.name || '') + '<div style="margin-top:4px;">' + renderBadge(off.epistemic) + '</div></td>' +
                    '<td>' + escBidi(off.role_oct7 || '') + '</td>' +
                    '<td>' + escBidi(off.status_2023_2026 || '') + (off.turgeman_action ? '<div class="cell-source">' + escBidi(off.turgeman_action) + '</div>' : '') + '</td>' +
                    '<td>' + escBidi(off.key_record || '') + (off.source ? '<span class="cell-source">' + escBidi(off.source) + '</span>' : '') + '</td>' +
                    '<td><div style="display:flex;flex-wrap:wrap;gap:4px;">' +
                      '<button type="button" class="micro-btn" data-drawer-open="commander" data-drawer-id="' + esc(off.id || off.name) + '">' + esc(t('btn_inspect_drawer')) + '</button>' +
                      acts +
                    '</div></td>' +
                  '</tr>'
                );
              }).join('')
            : '<tr><td colspan="5"><div class="empty-state">' + esc(t('search_no_results')) + '</div></td></tr>') +
        '</tbody>' +
      '</table></div>';

    root.querySelectorAll('[data-drawer-open="commander"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openExpertDrawer({ type: 'commander', id: btn.getAttribute('data-drawer-id') });
      });
    });
  }

  function renderCorporateTab() {
    var root = document.getElementById('corporate-panel-content');
    if (!root) return;
    var data = getData();
    var corp = (data && data.corporate_and_financial_ledger) || null;
    if (!corp) { root.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>'; return; }

    var macro = Array.isArray(corp.macro_war_costs) ? corp.macro_war_costs : [];
    var primes = Array.isArray(corp.us_primes) ? corp.us_primes : [];
    var lobby = corp.lobbying_and_stock_act || {};
    var local = (Array.isArray(corp.local_tase_and_domestic) ? corp.local_tase_and_domestic : []).filter(function (f) {
      return matchesEpistemic(f.epistemic || 'official');
    });

    root.innerHTML =
      '<div class="editorial-header-block">' +
        '<div class="model-header-top"><h3>' + escBidi(corp.title || t('dossier_tab_corporate')) + '</h3></div>' +
        '<p class="model-header-summary">' + escBidi(corp.subtitle || '') + '</p>' +
      '</div>' +
      (macro.length
        ? '<div class="v7-kpi-grid">' + macro.map(function (m) {
            return (
              '<article class="v7-kpi-card" data-record-key="macro:' + esc(m.id || '') + '">' +
                '<div class="v7-kpi-entity">' + escBidi(m.entity || '') + '</div>' +
                '<span class="v7-kpi-val mono">' + escBidi(m.figure || '') + '</span>' +
                '<p class="v7-kpi-scope">' + escBidi(m.scope || '') + '</p>' +
                (m.source ? '<div class="cell-source">' + escBidi(m.source) + '</div>' : '') +
              '</article>'
            );
          }).join('') + '</div>'
        : '') +
      '<div class="v7-section-card">' +
        '<h4 class="subsection-title">US Defense Primes &amp; Tier-1 Contractors (FY2024)</h4>' +
        '<div class="table-scroll"><table class="forensic-table">' +
          '<thead><tr><th>' + esc(t('col_contractor')) + '</th><th>FY2024 / Backlog</th><th>Oct 7 Nexus</th><th></th></tr></thead>' +
          '<tbody>' +
            primes.map(function (p, idx) {
              var key = 'company:' + (p.id || idx);
              return (
                '<tr data-record-key="' + esc(key) + '">' +
                  '<td class="cell-strong">' + escBidi(p.company || '') + ' <span class="mono" style="color:var(--text-muted);">(<bdi dir="ltr">' + esc(p.ticker || '') + '</bdi>)</span></td>' +
                  '<td class="mono">' + escBidi((p.fy2024_revenue || '') + ' · ' + (p.backlog || '')) + '</td>' +
                  '<td>' + escBidi(p.oct7_nexus || '') + (p.source ? '<span class="cell-source">' + escBidi(p.source) + '</span>' : '') + '</td>' +
                  '<td><button type="button" class="micro-btn" data-drawer-open="company" data-drawer-id="' + esc(p.id || p.company) + '">' + esc(t('btn_inspect_drawer')) + '</button></td>' +
                '</tr>'
              );
            }).join('') +
          '</tbody>' +
        '</table></div>' +
      '</div>' +
      '<div class="v7-section-card">' +
        '<h4 class="subsection-title">' + escBidi(lobby.title || 'Lobbying & STOCK Act') + '</h4>' +
        '<div class="v7-kpi-grid">' +
          '<div class="v7-kpi-card"><div class="v7-kpi-entity">OpenSecrets 2023</div><span class="v7-kpi-val mono">' + escBidi(lobby.opensecrets_2023 || '~$141M') + '</span></div>' +
          '<div class="v7-kpi-card"><div class="v7-kpi-entity">OpenSecrets 2024</div><span class="v7-kpi-val mono">' + escBidi(lobby.opensecrets_2024 || '~$149M') + '</span></div>' +
          '<div class="v7-kpi-card"><div class="v7-kpi-entity">AIPAC / UDP 2024</div><span class="v7-kpi-val mono">' + escBidi(lobby.aipac_udp_2024 || '~$126.9M') + '</span></div>' +
        '</div>' +
        (lobby.stock_act_note ? '<p class="kv-val" style="max-width:75ch;margin-bottom:8px;">' + escBidi(lobby.stock_act_note) + '</p>' : '') +
        (lobby.zero_charges_note ? '<div class="v7-boundary-banner">' + escBidi(lobby.zero_charges_note) + (lobby.source ? '<div class="cell-source">' + escBidi(lobby.source) + '</div>' : '') + '</div>' : '') +
      '</div>' +
      '<div class="v7-section-card">' +
        '<h4 class="subsection-title">Local TASE, MAFAT C-UAS, Telecom &amp; Domestic Firms</h4>' +
        '<div class="table-scroll"><table class="forensic-table">' +
          '<thead><tr><th>' + esc(t('col_contractor')) + '</th><th>' + esc(t('col_value')) + '</th><th>' + esc(t('field_role')) + '</th><th></th></tr></thead>' +
          '<tbody>' +
            (local.length
              ? local.map(function (f, idx) {
                  var key = 'company:' + (f.id || idx);
                  var acts = actionButtons({
                    key: key, tab: 'corporate', type: 'company', id: f.id || String(idx),
                    title: f.firm || '', summary: (f.financial_or_contract || '') + ' — ' + (f.role_or_note || ''),
                    epistemic: f.epistemic || 'official', source: f.source || ''
                  });
                  return (
                    '<tr data-record-key="' + esc(key) + '">' +
                      '<td class="cell-strong">' + escBidi(f.firm || '') + '<div class="cell-source">' + escBidi(f.ticker_or_sector || '') + '</div><div style="margin-top:4px;">' + renderBadge(f.epistemic) + '</div></td>' +
                      '<td class="mono">' + escBidi(f.financial_or_contract || '') + '</td>' +
                      '<td>' + escBidi(f.role_or_note || '') + (f.source ? '<span class="cell-source">' + escBidi(f.source) + '</span>' : '') + '</td>' +
                      '<td><div style="display:flex;flex-wrap:wrap;gap:4px;">' +
                        '<button type="button" class="micro-btn" data-drawer-open="company" data-drawer-id="' + esc(f.id || f.firm) + '">' + esc(t('btn_inspect_drawer')) + '</button>' +
                        acts +
                      '</div></td>' +
                    '</tr>'
                  );
                }).join('')
              : '<tr><td colspan="4"><div class="empty-state">' + esc(t('search_no_results')) + '</div></td></tr>') +
          '</tbody>' +
        '</table></div>' +
      '</div>';

    root.querySelectorAll('[data-drawer-open="company"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openExpertDrawer({ type: 'company', id: btn.getAttribute('data-drawer-id') });
      });
    });
  }

  function renderEnergyTab() {
    var root = document.getElementById('energy-panel-content');
    if (!root) return;
    var data = getData();
    var ec = (data && data.energy_and_corridors) || null;
    if (!ec) { root.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>'; return; }

    var items = (Array.isArray(ec.items) ? ec.items : []).filter(function (it) {
      return matchesEpistemic(it.epistemic || 'official');
    });

    root.innerHTML =
      '<div class="editorial-header-block">' +
        '<div class="model-header-top"><h3>' + escBidi(ec.title || t('dossier_tab_energy')) + '</h3><span class="count-badge mono">' + items.length + ' ' + esc(t('items_count')) + '</span></div>' +
        '<p class="model-header-summary">' + escBidi(ec.subtitle || '') + '</p>' +
      '</div>' +
      '<div class="v7-energy-grid">' +
        (items.length
          ? items.map(function (it, idx) {
              var key = 'energy:' + (it.id || idx);
              var acts = actionButtons({
                key: key, tab: 'energy', type: 'energy', id: it.id || String(idx),
                title: it.title || '', summary: it.details || '',
                epistemic: it.epistemic || 'official', source: it.source || ''
              });
              return (
                '<article class="v7-energy-entry" data-record-key="' + esc(key) + '">' +
                  '<div class="warning-top">' +
                    '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
                      '<bdi class="warning-date mono" dir="ltr">' + esc(it.date || '') + '</bdi>' +
                      renderBadge(it.epistemic) +
                    '</div>' +
                    acts +
                  '</div>' +
                  '<h4 class="warning-title">' + escBidi(it.title || '') + '</h4>' +
                  '<div class="v7-energy-cols">' +
                    '<div class="v7-energy-col">' +
                      '<span class="drawer-pane-label">' + esc(t('vault_claim_col')) + '</span>' +
                      '<div>' + escBidi(it.details || '') + '</div>' +
                    '</div>' +
                    '<div class="v7-energy-col v7-energy-col-counter">' +
                      '<span class="drawer-pane-label">' + esc(t('vault_counter_col')) + '</span>' +
                      '<div>' + escBidi(it.counter_context || '') + '</div>' +
                    '</div>' +
                  '</div>' +
                  (it.source ? '<div class="cell-source">' + esc(t('source_label')) + ': ' + escBidi(it.source) + '</div>' : '') +
                '</article>'
              );
            }).join('')
          : '<div class="empty-state">' + esc(t('search_no_results')) + '</div>') +
      '</div>';
  }

  /* ========================================================================
     CROSS-MODE RECORD NAVIGATION (FROM SEARCH, PINBOARD, STORY, GRAPH & HASH)
     ======================================================================== */
  function navigateToRecord(rec) {
    if (!rec) return;

    if (rec.mode === 'story' && rec.id) {
      state.activeSceneId = rec.id;
      switchMode('story', true);
      if (global.StoryEngine && _storyInitialized) {
        global.StoryEngine.goToScene(rec.id);
        if (typeof global.StoryEngine.scrollToScene === 'function') {
          global.requestAnimationFrame(function () {
            global.StoryEngine.scrollToScene(rec.id);
          });
        }
      }
      syncUrl();
      return;
    }

    if (rec.mode === 'graph' && rec.id) {
      switchMode('graph', true);
      if (global.EvidenceGraph && _graphInitialized) {
        global.EvidenceGraph.focusNode(rec.id);
      }
      syncUrl();
      return;
    }

    if (rec.mode === 'vault') {
      if (rec.id && String(rec.id).indexOf('CABLE-') === 0) {
        openCable(rec.id);
        return;
      }
      switchMode('vault', true);
      syncUrl();
      if (rec.domSelector) {
        var vaultScrollBehavior = (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth';
        setTimeout(function () {
          var vTarget = document.querySelector(rec.domSelector);
          if (vTarget) {
            vTarget.scrollIntoView({ behavior: vaultScrollBehavior, block: 'start' });
            vTarget.classList.add('jump-highlight');
            setTimeout(function () { vTarget.classList.remove('jump-highlight'); }, 1800);
          }
        }, 60);
      }
      return;
    }

    // Dossier jump
    switchMode('dossier', true);
    if (rec.tab) switchTab(rec.tab, true);

    if (rec.tab === 'models' && rec.model) {
      state.activeModel = rec.model;
      if (rec.model === 'iron_wall' && rec.id) {
        state.ironWallSelectedId = rec.id;
        state.ironWallLayers = { subterranean: true, surface: true, optics: true, air: true };
        if (rec.id.indexOf('breach') !== -1) state.ironWallOverlay = 'oct7';
      } else if (rec.model === 'zikim_maritime' && rec.id) {
        state.zikimSelectedId = rec.id;
      } else if (rec.model === 'c4i_chain' && rec.id) {
        state.c4iSelectedNodeId = rec.id;
        state.c4iSelectedLinkIdx = null;
      } else if (rec.model === 'trophy_top_attack' && rec.id) {
        state.trophySelectedId = rec.id;
      } else if (rec.model === 'decision_secrecy_funnel' && rec.id) {
        state.funnelSelectedId = rec.id;
      } else if (rec.model === 'defense_dome' && rec.id) {
        state.domeSelectedHotspotId = rec.id;
      } else if (rec.model === 'asymmetry_visual' && rec.id) {
        state.asymSelectedHotspotId = rec.id;
      }
      renderModelsTab();
    } else if (rec.tab === 'sim' && rec.type === 'sector' && rec.id) {
      state.selectedSectorId = rec.id;
      renderSimulationTab();
    } else if (rec.tab === 'warnings') {
      state.warningsCat = 'all';
      state.anomaliesCat = 'all';
      state.warningsQuery = '';
      var wi = document.getElementById('warnings-search');
      if (wi) wi.value = '';
      renderWarningsTab();
    } else if (rec.tab === 'lab') {
      state.labVarCat = 'all';
      state.labFaultFilter = null;
      renderLabTab();
    } else if (rec.tab === 'compare') {
      state.techLayer = 'all';
      state.techQuery = '';
      var ti = document.getElementById('tech-stack-search');
      if (ti) ti.value = '';
      renderCompareTab();
    } else if (rec.tab === 'contractors') {
      state.contractorRole = 'all';
      state.contractorEpistemic = 'all';
      state.contractorQuery = '';
      var ci = document.getElementById('contractors-search');
      if (ci) ci.value = '';
      renderContractorsTab();
    }

    syncUrl();

    var scrollBehavior = (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth';

    if (rec.domSelector) {
      setTimeout(function () {
        var domTarget = document.querySelector(rec.domSelector);
        if (domTarget) {
          domTarget.scrollIntoView({ behavior: scrollBehavior, block: 'center' });
          domTarget.classList.add('jump-highlight');
          setTimeout(function () { domTarget.classList.remove('jump-highlight'); }, 1800);
        }
      }, 60);
    } else if (rec.key) {
      setTimeout(function () {
        var el = document.querySelector('[data-record-key="' + rec.key.replace(/"/g, '') + '"]');
        if (el) {
          el.scrollIntoView({ behavior: scrollBehavior, block: 'center' });
          el.classList.add('jump-highlight');
          setTimeout(function () { el.classList.remove('jump-highlight'); }, 1800);
        }
      }, 60);
    }
  }

  function applyHashParams() {
    if (!global.ResearcherTools) return;
    var h = global.ResearcherTools.parseHash();
    var data = getData();
    if (!data) return;

    if (h.ui === 'expert' || h.ui === 'brief') {
      state.uiMode = h.ui;
    }
    if (h.epistemic && ['all', 'official', 'verified', 'contested'].indexOf(h.epistemic) !== -1) {
      state.epistemicScope = h.epistemic;
      document.querySelectorAll('#global-epistemic-filter [data-ep-scope]').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-ep-scope') === state.epistemicScope);
      });
    }
    if (h.pov && VALID_POVS.indexOf(h.pov) !== -1) {
      state.pov = h.pov;
    }
    if (h.scene) {
      state.activeSceneId = h.scene;
    }
    if (h.node) {
      state.activeGraphNodeId = h.node;
    }
    if (h.cable) {
      state.activeCableId = h.cable;
      if (!h.mode) state.mode = 'vault';
    }
    if (h.model && VALID_MODELS.indexOf(h.model) !== -1) {
      state.activeModel = h.model;
      if (!h.tab) state.tab = 'models';
    }
    if (h.sector && Array.isArray(data.sectors)) {
      for (var s = 0; s < data.sectors.length; s++) {
        if (data.sectors[s].id === h.sector) { state.selectedSectorId = h.sector; break; }
      }
    }
    if (h.tick && Array.isArray(data.timeline_ticks)) {
      for (var ti = 0; ti < data.timeline_ticks.length; ti++) {
        if (data.timeline_ticks[ti].time_code === h.tick || data.timeline_ticks[ti].id === h.tick) {
          state.tickIndex = ti;
          break;
        }
      }
    }
    if (h.scenario && (h.scenario === 'oct7_actual' || h.scenario === 'normal_2021' || h.scenario === 'march_2018')) {
      state.sim3d.preset = h.scenario;
      state.sim3dExplicit = true;
      state.sim3d.vars.v1_troops = (h.scenario === 'normal_2021' || h.scenario === 'march_2018');
      state.sim3d.vars.v4_cuas = false;
      state.sim3d.vars.v3_balloon = (h.scenario === 'normal_2021' || h.scenario === 'march_2018');
      state.sim3d.vars.v8_iaf = (h.scenario === 'march_2018');
      state.activePresetId = SIM3D_TO_LAB_PRESET[h.scenario] || 'oct7_actual';
      if (state.tickIndex < 7 && Array.isArray(data.timeline_ticks)) {
        for (var ti3 = 0; ti3 < data.timeline_ticks.length; ti3++) {
          if (data.timeline_ticks[ti3].time_code === '07:30') { state.tickIndex = ti3; break; }
        }
      }
    }
    if (h.preset && Array.isArray(data.scenario_presets)) {
      applyPreset(h.preset, true);
      state.sim3d.preset = LAB_TO_SIM3D_PRESET[state.activePresetId] || 'oct7_actual';
      state.sim3d.vars.v1_troops = !!state.hardenedVars.V1;
      state.sim3d.vars.v4_cuas = !!state.hardenedVars.V4;
      state.sim3d.vars.v3_balloon = !!state.hardenedVars.V3;
      state.sim3d.vars.v8_iaf = !!state.hardenedVars.V8;
      if (state.sim3d.preset !== 'oct7_actual') state.sim3dExplicit = true;
    }
    if (h.tab && VALID_TABS.indexOf(h.tab) !== -1) {
      state.tab = h.tab;
      if (!h.mode) state.mode = 'dossier';
    }
    if (h.mode && VALID_MODES.indexOf(h.mode) !== -1) {
      state.mode = h.mode;
    }
  }

  function applyLiveHashNavigation() {
    if (!global.ResearcherTools) return;
    var h = global.ResearcherTools.parseHash();
    if (!h || !Object.keys(h).length) return;

    function finishHashNav() {
      applyHashParams();
      applyStaticI18n();
      applyUiMode(state.uiMode, true, true);
      renderAll();
      if (global.Scene3D && _sceneInitialized) {
        global.Scene3D.setData(getData(), getUI(state.lang));
      }
      if (state.mode === 'story' && state.activeSceneId && global.StoryEngine && _storyInitialized) {
        global.StoryEngine.goToScene(state.activeSceneId);
      }
      if (state.mode === 'story' && state.activeSceneId && global.Scene3D && _sceneInitialized && typeof global.Scene3D.setScene === 'function') {
        global.Scene3D.setScene(state.activeSceneId, { immediate: true });
      }
      if (state.activeGraphNodeId && global.EvidenceGraph && _graphInitialized) {
        global.EvidenceGraph.focusNode(state.activeGraphNodeId);
      }
      setPovLens(state.pov, true);
      switchMode(state.mode, true);
      if (state.mode === 'graph' && state.sim3dExplicit) {
        syncSim3dToLab();
        applySim3dToScene();
      }
      if (state.mode === 'vault' && state.activeCableId && global.LeaksVault && _vaultInitialized && typeof global.LeaksVault.selectCable === 'function') {
        global.LeaksVault.selectCable(state.activeCableId);
      }
      if (state.mode === 'dossier') {
        switchTab(state.tab, true);
        if (state.tab === 'models') renderModelsTab();
      }
      if (global.ResearcherTools) global.ResearcherTools.refreshLanguage();
    }

    if (h.lang && (h.lang === 'ar' || h.lang === 'he' || h.lang === 'en') && h.lang !== state.lang) {
      ensureDataset(h.lang, function (ok) {
        if (ok) state.lang = h.lang;
        finishHashNav();
      });
    } else {
      finishHashNav();
    }
  }

  /* ========================================================================
     EVENT BINDINGS & BOOTSTRAP
     ======================================================================== */
  function bindStaticControls() {
    // Primary 3 Mode Tabs
    document.querySelectorAll('.mode-tab[data-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchMode(btn.getAttribute('data-mode'));
      });
    });

    // Global POV Lens Selector
    var povSelect = document.getElementById('global-pov-select');
    if (povSelect) {
      povSelect.addEventListener('change', function (e) {
        setPovLens(e.target.value);
      });
    }

    // Brief / Expert UI Toggle
    document.querySelectorAll('#ui-mode-toggle .ui-mode-btn[data-ui-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyUiMode(btn.getAttribute('data-ui-mode'));
      });
    });

    // Expert Telemetry Provenance Multi-Filter Chips
    document.querySelectorAll('#expert-provenance-filters [data-prov-tag]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tag = btn.getAttribute('data-prov-tag');
        if (tag === 'all') {
          setProvenanceFilters([]);
          return;
        }
        var cur = (state.provenanceFilters || []).slice();
        var idx = cur.indexOf(tag);
        if (idx >= 0) cur.splice(idx, 1);
        else cur.push(tag);
        setProvenanceFilters(cur);
      });
    });

    // Split Forensic Drawer Controls & Escape Key
    var btnDrawerClose = document.getElementById('btn-drawer-close');
    if (btnDrawerClose) btnDrawerClose.addEventListener('click', closeExpertDrawer);
    var btnDrawerPermalink = document.getElementById('btn-drawer-permalink');
    if (btnDrawerPermalink) {
      btnDrawerPermalink.addEventListener('click', function () {
        var sp = state.drawerSpec;
        if (!sp) { copyPermalinkWithToast(); return; }
        if (sp.type === 'cable') copyPermalinkWithToast({ mode: 'vault', cable: sp.id, ui: state.uiMode });
        else if (sp.type === 'model') copyPermalinkWithToast({ mode: 'dossier', tab: 'models', model: sp.id, ui: state.uiMode });
        else if (sp.type === 'commander') copyPermalinkWithToast({ mode: 'dossier', tab: 'commanders', ui: state.uiMode });
        else if (sp.type === 'company') copyPermalinkWithToast({ mode: 'dossier', tab: 'corporate', ui: state.uiMode });
        else copyPermalinkWithToast({ ui: state.uiMode });
      });
    }
    var btnDrawerFull = document.getElementById('btn-drawer-open-full');
    if (btnDrawerFull) {
      btnDrawerFull.addEventListener('click', function () {
        var sp = state.drawerSpec;
        closeExpertDrawer();
        if (!sp) return;
        if (sp.type === 'cable') openCable(sp.id);
        else if (sp.type === 'model') navigateToRecord({ mode: 'dossier', tab: 'models', model: sp.id });
        else if (sp.type === 'commander') navigateToRecord({ mode: 'dossier', tab: 'commanders', key: 'commander:' + sp.id });
        else if (sp.type === 'company') navigateToRecord({ mode: 'dossier', tab: 'corporate', key: 'company:' + sp.id });
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.drawerSpec) {
        closeExpertDrawer();
      }
    });
    global.addEventListener('hashchange', applyLiveHashNavigation);

    // Language Switcher
    document.querySelectorAll('.lang-btn[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchLanguage(btn.getAttribute('data-lang'));
      });
    });

    // Editorial Ink / Archival Paper Theme Toggle
    var themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(state.theme === 'ink' ? 'paper' : 'ink');
      });
    }

    // Shared 3D Overlay Layer Checkboxes & Camera Controls
    document.querySelectorAll('[data-layer3d]').forEach(function (cb) {
      cb.addEventListener('change', function (e) {
        var key = e.target.getAttribute('data-layer3d');
        state.sceneLayers[key] = !!e.target.checked;
        if (global.Scene3D && _sceneInitialized) {
          global.Scene3D.setLayers(state.sceneLayers);
        }
      });
    });

    var resetCamBtn = document.getElementById('btn-scene-reset-camera');
    if (resetCamBtn) {
      resetCamBtn.addEventListener('click', function () {
        if (!global.Scene3D || !_sceneInitialized) return;
        if (state.mode === 'story') {
          state.storyFreeExplore = false;
          var resumeBtn = document.getElementById('btn-resume-guided');
          if (resumeBtn) resumeBtn.classList.add('hidden');
          var sc = findStorySceneById(state.activeSceneId);
          if (sc) applyPresetToScene(sc);
        } else {
          global.Scene3D.applyScenePreset({
            pos: [6, 39, 43],
            target: [0.5, 0, 3.5],
            stage: 'synthesis',
            mode: 'perimeter',
            layers: state.sceneLayers
          });
        }
      });
    }

    var resumeGuidedBtn = document.getElementById('btn-resume-guided');
    if (resumeGuidedBtn) {
      resumeGuidedBtn.addEventListener('click', function () {
        handleToggleStoryExplore(false);
        if (global.StoryEngine && _storyInitialized) {
          global.StoryEngine.render();
        }
      });
    }

    document.querySelectorAll('.stage-seg-btn[data-map-style]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMapStyle(btn.getAttribute('data-map-style'));
      });
    });

    document.querySelectorAll('.stage-seg-btn[data-stage-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var view = btn.getAttribute('data-stage-view');
        state.storyDissectionOverride = view === 'map' ? 'map' : 'dissection';
        syncStoryDissectionTheater();
      });
    });

    document.querySelectorAll('[data-sim3d-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setSim3dPreset(btn.getAttribute('data-sim3d-preset'));
      });
    });

    document.querySelectorAll('[data-sim3d-var]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleSim3dVar(btn.getAttribute('data-sim3d-var'));
      });
    });

    // Mode 2 Layout Switcher & 22-Tick Timeline Scrubber
    document.querySelectorAll('[data-graph-layout]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var layout = btn.getAttribute('data-graph-layout');
        state.graphLayout = layout;
        document.querySelectorAll('[data-graph-layout]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        var gw = document.getElementById('graph-workspace');
        if (gw) {
          gw.className = 'graph-workspace layout-' + layout;
        }
        if (layout !== 'graph-only' && global.Scene3D && _sceneInitialized) {
          global.requestAnimationFrame(function () { global.Scene3D.resize(); });
        }
      });
    });

    var gPlay = document.getElementById('btn-graph-play');
    if (gPlay) gPlay.addEventListener('click', function () {
      if (state.isPlaying) stopPlayback(); else startPlayback();
    });
    var gPrev = document.getElementById('btn-graph-prev');
    if (gPrev) gPrev.addEventListener('click', function () {
      stopPlayback();
      if (state.tickIndex > 0) {
        state.tickIndex--;
        if (state.tickIndex < 7 && !isSim3dCounterfactual()) state.sim3dExplicit = false;
        renderGraphTickScrubber();
        renderSimulationTab();
        applySim3dToScene();
        syncUrl();
      }
    });
    var gNext = document.getElementById('btn-graph-next');
    if (gNext) gNext.addEventListener('click', function () {
      stopPlayback();
      var ticks = (getData() && getData().timeline_ticks) || [];
      if (state.tickIndex < ticks.length - 1) {
        state.tickIndex++;
        renderGraphTickScrubber();
        renderSimulationTab();
        applySim3dToScene();
        syncUrl();
      }
    });
    var gSlider = document.getElementById('graph-tick-slider');
    if (gSlider) gSlider.addEventListener('input', function (e) {
      stopPlayback();
      state.tickIndex = Number(e.target.value) || 0;
      if (state.tickIndex < 7 && !isSim3dCounterfactual()) state.sim3dExplicit = false;
      renderGraphTickScrubber();
      renderSimulationTab();
      applySim3dToScene();
      syncUrl();
    });

    // Dossier 6 Sub-Tabs
    document.querySelectorAll('.nav-tab[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    // Global Epistemic Provenance Filter
    document.querySelectorAll('#global-epistemic-filter [data-ep-scope]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.epistemicScope = btn.getAttribute('data-ep-scope');
        document.querySelectorAll('#global-epistemic-filter [data-ep-scope]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderLabTab();
        renderWarningsTab();
        renderCompareTab();
        renderContractorsTab();
        renderCommandersTab();
        renderCorporateTab();
        renderEnergyTab();
        if (global.ResearcherTools) global.ResearcherTools.refreshLanguage();
        syncUrl();
      });
    });

    // Dossier Tab 1: Model Sub-Tabs
    document.querySelectorAll('.model-subtab[data-model]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeModel = btn.getAttribute('data-model');
        renderModelsTab();
        syncUrl();
      });
    });

    // Dossier Tab 2: Simulation Transport
    var btnPlay = document.getElementById('btn-play-pause');
    if (btnPlay) btnPlay.addEventListener('click', function () {
      if (state.isPlaying) stopPlayback(); else startPlayback();
    });
    var btnPrev = document.getElementById('btn-prev-tick');
    if (btnPrev) btnPrev.addEventListener('click', function () {
      stopPlayback();
      if (state.tickIndex > 0) { state.tickIndex--; renderSimulationTab(); renderGraphTickScrubber(); syncUrl(); }
    });
    var btnNext = document.getElementById('btn-next-tick');
    if (btnNext) btnNext.addEventListener('click', function () {
      stopPlayback();
      var ticks = (getData() && getData().timeline_ticks) || [];
      if (state.tickIndex < ticks.length - 1) { state.tickIndex++; renderSimulationTab(); renderGraphTickScrubber(); syncUrl(); }
    });
    var btnReset = document.getElementById('btn-reset-tick');
    if (btnReset) btnReset.addEventListener('click', function () {
      stopPlayback();
      state.tickIndex = 0;
      renderSimulationTab();
      renderGraphTickScrubber();
      syncUrl();
    });
    var selSpeed = document.getElementById('select-play-speed');
    if (selSpeed) selSpeed.addEventListener('change', function (e) {
      state.playSpeedMs = Number(e.target.value) || 1600;
      if (state.isPlaying) startPlayback();
    });
    var slider = document.getElementById('tick-slider');
    if (slider) slider.addEventListener('input', function (e) {
      stopPlayback();
      state.tickIndex = Number(e.target.value) || 0;
      renderSimulationTab();
      renderGraphTickScrubber();
      syncUrl();
    });
    var cbCamps = document.getElementById('toggle-march-camps');
    if (cbCamps) cbCamps.addEventListener('change', function (e) {
      state.showMarchCamps = e.target.checked;
      renderSimulationTab();
    });

    // Dossier Tab 3: Lab Controls
    var btnLabReset = document.getElementById('btn-lab-reset');
    if (btnLabReset) btnLabReset.addEventListener('click', function () { applyPreset('oct7_actual'); });
    var btnClearFault = document.getElementById('btn-clear-fault-filter');
    if (btnClearFault) btnClearFault.addEventListener('click', function () {
      state.labFaultFilter = null;
      renderLabTab();
    });

    // Dossier Tabs 4, 5, 6 Search Inputs
    var wSearch = document.getElementById('warnings-search');
    if (wSearch) wSearch.addEventListener('input', function (e) {
      state.warningsQuery = e.target.value;
      renderWarningsTab();
    });
    var tSearch = document.getElementById('tech-stack-search');
    if (tSearch) tSearch.addEventListener('input', function (e) {
      state.techQuery = e.target.value;
      renderCompareTab();
    });
    var cSearch = document.getElementById('contractors-search');
    if (cSearch) cSearch.addEventListener('input', function (e) {
      state.contractorQuery = e.target.value;
      renderContractorsTab();
    });
  }

  function renderAll() {
    renderHeaderAndLegend();
    renderExpertTelemetryBar();
    renderGraphTickScrubber();
    renderModelsTab();
    renderSimulationTab();
    renderLabTab();
    renderWarningsTab();
    renderCompareTab();
    renderContractorsTab();
    renderCommandersTab();
    renderCorporateTab();
    renderEnergyTab();
  }

  function boot() {
    syncGlobalBundles();

    var savedTheme = null;
    try { savedTheme = global.localStorage.getItem(STORAGE_THEME); } catch (e) {}
    state.theme = savedTheme === 'paper' ? 'paper' : 'ink';

    var savedMapStyle = null;
    try { savedMapStyle = global.localStorage.getItem(STORAGE_MAP_STYLE); } catch (e) {}
    state.mapStyle = savedMapStyle === 'carto' ? 'carto' : 'satellite';

    var savedUiMode = null;
    try { savedUiMode = global.localStorage.getItem(STORAGE_UI_MODE); } catch (e) {}
    state.uiMode = savedUiMode === 'expert' ? 'expert' : 'brief';

    var hashParams = global.ResearcherTools ? global.ResearcherTools.parseHash() : {};
    var savedLang = null;
    try { savedLang = global.localStorage.getItem(STORAGE_LANG); } catch (e) {}
    var requestedLang = hashParams.lang || savedLang || 'en';
    if (requestedLang !== 'ar' && requestedLang !== 'he' && requestedLang !== 'en') requestedLang = 'ar';

    ensureDataset(requestedLang, function (ok) {
      if (ok) {
        state.lang = requestedLang;
      } else {
        if (_datasets.ar) state.lang = 'ar';
        else if (_datasets.en) state.lang = 'en';
        else if (_datasets.he) state.lang = 'he';
      }

      if (!getData()) {
        applyStaticI18n();
        applyTheme(state.theme, true);
        showLoadError('Dataset not loaded. Ensure web/data/data-ar.js, data-en.js, and data-he.js are present.');
        return;
      }

      if (global.ResearcherTools) {
        global.ResearcherTools.init({
          getState: function () { return state; },
          getData: getData,
          getUI: function () { return getUI(state.lang); },
          getBadgeLabel: getBadgeLabel,
          matchesEpistemic: matchesEpistemic,
          navigateToRecord: navigateToRecord
        });
      }

      bindStaticControls();
      applyHashParams();
      applyStaticI18n();
      applyTheme(state.theme, true);
      applyUiMode(state.uiMode, true, true);
      setMapStyle(state.mapStyle, true);
      initEngines();
      renderAll();

      if (state.mode === 'story' && state.activeSceneId && global.StoryEngine && _storyInitialized) {
        global.StoryEngine.goToScene(state.activeSceneId);
      }
      if (state.mode === 'story' && state.activeSceneId && global.Scene3D && _sceneInitialized && typeof global.Scene3D.setScene === 'function') {
        global.Scene3D.setScene(state.activeSceneId, { immediate: true });
      }
      if (state.activeGraphNodeId && global.EvidenceGraph && _graphInitialized) {
        global.EvidenceGraph.focusNode(state.activeGraphNodeId);
      }
      setPovLens(state.pov, true);
      switchMode(state.mode, true);
      if (state.mode === 'graph' && state.sim3dExplicit) {
        syncSim3dToLab();
        applySim3dToScene();
      }
      syncUrl();
    });
  }

  global.ObservatoryApp = {
    copyPermalink: copyPermalinkWithToast,
    openScenario: function (scenarioId) {
      switchMode('graph');
      setSim3dPreset(scenarioId || 'oct7_actual');
      syncUrl();
    },
    openModel: function (modelId) {
      navigateToRecord({ mode: 'dossier', tab: 'models', model: modelId || 'iron_wall' });
    },
    openCable: openCable,
    setUiMode: function (mode) { applyUiMode(mode); },
    setProvenanceFilters: setProvenanceFilters,
    getState: function () { return state; }
  };


  // Archival seal verifier (silent unless invoked directly in DevTools: __0629())
  global.__0629 = function () {
    try {
      var meta = document.querySelector('meta[name="archive-digest"]');
      var hex = meta ? meta.getAttribute('content') : '';
      if (!hex) return '';
      var ascii = '';
      for (var i = 0; i < hex.length; i += 2) {
        ascii += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
      }
      var b64 = ascii.split('').reverse().join('');
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var j = 0; j < bin.length; j++) bytes[j] = bin.charCodeAt(j);
      return new TextDecoder('utf-8').decode(bytes);
    } catch (e) {
      return '';
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
