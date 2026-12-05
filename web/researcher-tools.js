/* ==========================================================================
   researcher-tools.js — Offline Forensic Researcher Workbench
   Global Search (Ctrl+K), Pinboard & Field Notes (localStorage),
   Archival Citation Copy, UTF-8 BOM CSV/JSON/Markdown Exporters, Deep-Links
   Exposes window.ResearcherTools
   ========================================================================== */

(function (global) {
  'use strict';

  var STORAGE_PINS = 'forensic_obs_pins_v1';
  var STORAGE_NOTES = 'forensic_obs_notes_v1';

  var _ctx = null; // { getState, getData, getUI, getBadgeLabel, matchesEpistemic, navigateToRecord }
  var _registry = {}; // key -> item metadata registered during render
  var _pins = [];     // array of saved pin objects
  var _notes = {};    // key -> researcher note string

  function esc(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(key) {
    var ui = _ctx ? _ctx.getUI() : null;
    return (ui && ui[key]) || key;
  }

  function loadStorage() {
    try {
      var rawPins = global.localStorage.getItem(STORAGE_PINS);
      if (rawPins) {
        var parsedPins = JSON.parse(rawPins);
        if (Array.isArray(parsedPins)) _pins = parsedPins;
      }
      var rawNotes = global.localStorage.getItem(STORAGE_NOTES);
      if (rawNotes) {
        var parsedNotes = JSON.parse(rawNotes);
        if (parsedNotes && typeof parsedNotes === 'object') _notes = parsedNotes;
      }
    } catch (err) {
      // Storage unavailable (private/restricted context) — operate in-memory cleanly
    }
  }

  function saveStorage() {
    try {
      global.localStorage.setItem(STORAGE_PINS, JSON.stringify(_pins));
      global.localStorage.setItem(STORAGE_NOTES, JSON.stringify(_notes));
    } catch (err) {
      // Ignore quota/security exceptions cleanly
    }
  }

  function showToast(message) {
    var region = document.getElementById('toast-region');
    if (!region) return;
    var el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = message;
    region.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2400);
  }

  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(
        function () { showToast(successMsg); },
        function () { fallbackCopy(text, successMsg); }
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(successMsg);
    } catch (e) {
      showToast(successMsg);
    }
  }

  /* ========================================================================
     URL HASH DEEP-LINK PERMALINKS
     ======================================================================== */
  function parseHash() {
    var raw = (global.location.hash || '').replace(/^#/, '');
    var out = {};
    if (!raw) return out;
    var parts = raw.split('&');
    for (var i = 0; i < parts.length; i++) {
      var kv = parts[i].split('=');
      if (kv.length === 2) {
        try {
          out[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1]);
        } catch (e) {
          out[kv[0]] = kv[1];
        }
      }
    }
    return out;
  }

  function buildHashString(state, overrides) {
    var mode = (overrides && overrides.mode) || (overrides && overrides.tab ? 'dossier' : state.mode) || 'story';
    var merged = {
      lang: (overrides && overrides.lang) || state.lang || 'ar',
      mode: mode
    };
    var pov = (overrides && overrides.pov) || state.pov;
    if (pov && pov !== 'neutral') {
      merged.pov = pov;
    }
    if (mode === 'story') {
      merged.scene = (overrides && overrides.scene) || state.activeSceneId || 's01';
    } else if (mode === 'graph') {
      if (overrides && overrides.node) merged.node = overrides.node;
      else if (state.activeGraphNodeId) merged.node = state.activeGraphNodeId;
      if (overrides && overrides.scenario) merged.scenario = overrides.scenario;
      else if (state.sim3dExplicit && state.sim3d && state.sim3d.preset) merged.scenario = state.sim3d.preset;
      if (overrides && overrides.tick) merged.tick = overrides.tick;
      else if (state.currentTickCode) merged.tick = state.currentTickCode;
    } else if (mode === 'vault') {
      if (overrides && overrides.cable) merged.cable = overrides.cable;
      else if (state.activeCableId) merged.cable = state.activeCableId;
    } else {
      merged.tab = (overrides && overrides.tab) || (overrides && overrides.model ? 'models' : state.tab) || 'models';
      if (merged.tab === 'models') {
        merged.model = (overrides && overrides.model) || state.activeModel || 'iron_wall';
      } else if (merged.tab === 'sim') {
        if (overrides && overrides.tick) merged.tick = overrides.tick;
        else if (state.currentTickCode) merged.tick = state.currentTickCode;
        if (overrides && overrides.sector) merged.sector = overrides.sector;
        else if (state.selectedSectorId) merged.sector = state.selectedSectorId;
      } else if (merged.tab === 'lab') {
        if (overrides && overrides.preset) merged.preset = overrides.preset;
        else if (state.activePresetId) merged.preset = state.activePresetId;
      }
    }
    var uiMode = (overrides && overrides.ui) || state.uiMode;
    if (uiMode === 'expert') {
      merged.ui = 'expert';
    }
    if (state.epistemicScope && state.epistemicScope !== 'all') {
      merged.epistemic = state.epistemicScope;
    }
    if (overrides && overrides.record) {
      merged.record = overrides.record;
    }

    var pairs = [];
    var keys = Object.keys(merged);
    for (var i = 0; i < keys.length; i++) {
      if (merged[keys[i]]) {
        pairs.push(encodeURIComponent(keys[i]) + '=' + encodeURIComponent(merged[keys[i]]));
      }
    }
    return '#' + pairs.join('&');
  }

  function buildPermalink(state, overrides) {
    var base = global.location.href.split('#')[0];
    return base + buildHashString(state, overrides);
  }

  function syncHash(state) {
    var nextHash = buildHashString(state);
    if (global.location.hash !== nextHash) {
      try {
        if (global.history && typeof global.history.replaceState === 'function') {
          global.history.replaceState(null, '', nextHash);
        } else {
          global.location.hash = nextHash;
        }
      } catch (err) {
        // Fallback silently on restricted origins
      }
    }
  }

  /* ========================================================================
     ITEM REGISTRY, PINNING & CITATION COPY
     ======================================================================== */
  function registerItem(spec) {
    if (!spec || !spec.key) return;
    _registry[spec.key] = spec;
  }

  function isPinned(key) {
    for (var i = 0; i < _pins.length; i++) {
      if (_pins[i].key === key) return true;
    }
    return false;
  }

  function renderActionButtons(spec) {
    registerItem(spec);
    var pinned = isPinned(spec.key);
    return (
      '<span class="item-actions-bar no-print">' +
        '<button type="button" class="micro-btn' + (pinned ? ' is-pinned' : '') + '" data-pin-key="' + esc(spec.key) + '">' +
          esc(pinned ? t('pinned_btn') : t('pin_btn')) +
        '</button>' +
        '<button type="button" class="micro-btn" data-cite-key="' + esc(spec.key) + '">' +
          esc(t('cite_btn')) +
        '</button>' +
      '</span>'
    );
  }

  function togglePin(key) {
    var idx = -1;
    for (var i = 0; i < _pins.length; i++) {
      if (_pins[i].key === key) { idx = i; break; }
    }
    if (idx >= 0) {
      _pins.splice(idx, 1);
    } else {
      var spec = _registry[key];
      if (!spec) return;
      _pins.unshift({
        key: spec.key,
        mode: spec.mode || 'dossier',
        tab: spec.tab || 'models',
        type: spec.type || 'record',
        id: spec.id || '',
        model: spec.model || '',
        title: spec.title || '',
        summary: spec.summary || '',
        epistemic: spec.epistemic || 'official',
        sources: Array.isArray(spec.sources) ? spec.sources : (spec.source ? [spec.source] : []),
        pinned_at: new Date().toISOString()
      });
    }
    saveStorage();
    updatePinBadge();
    syncPinButtonsInDom(key);
    renderPinboardDrawer();
  }

  function pinItem(spec) {
    if (!spec || !spec.key) return false;
    registerItem(spec);
    togglePin(spec.key);
    return isPinned(spec.key);
  }

  function syncPinButtonsInDom(key) {
    var pinned = isPinned(key);
    var btns = document.querySelectorAll('[data-pin-key]');
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].getAttribute('data-pin-key') === key) {
        btns[i].classList.toggle('is-pinned', pinned);
        btns[i].textContent = pinned ? t('pinned_btn') : t('pin_btn');
      }
    }
  }

  function updatePinBadge() {
    var badge = document.getElementById('pinboard-count-badge');
    if (badge) {
      badge.textContent = String(_pins.length);
      badge.classList.toggle('has-pins', _pins.length > 0);
    }
    var meta = document.getElementById('pinboard-drawer-meta');
    if (meta) {
      meta.textContent = _pins.length + ' ' + t('items_count');
    }
  }

  function formatCitation(spec) {
    var state = _ctx.getState();
    var epLabel = _ctx.getBadgeLabel(spec.epistemic || 'official');
    var srcList = Array.isArray(spec.sources) ? spec.sources.filter(Boolean) : (spec.source ? [spec.source] : []);
    var srcText = srcList.length ? srcList.join('; ') : t('source_label');
    var link = buildPermalink(state, {
      tab: spec.tab || state.tab,
      model: spec.model || undefined,
      sector: spec.type === 'sector' ? spec.id : undefined,
      record: spec.key
    });
    return '[' + (spec.title || '') + '] | [' + epLabel + '] | ' + t('source_label') + ': ' + srcText + ' | ' + t('permalink_btn') + ': ' + link;
  }

  function copyCitationByKey(key) {
    var spec = _registry[key];
    if (!spec) {
      for (var i = 0; i < _pins.length; i++) {
        if (_pins[i].key === key) { spec = _pins[i]; break; }
      }
    }
    if (!spec) return;
    copyTextToClipboard(formatCitation(spec), t('cite_copied'));
  }

  /* ========================================================================
     CROSS-DATASET SEARCH INDEX & MODAL (Ctrl+K / /)
     ======================================================================== */
  function buildSearchIndex() {
    var data = _ctx.getData();
    if (!data) return [];
    var items = [];

    function push(entry) {
      items.push(entry);
    }

    // 1. Sectors
    var sectors = Array.isArray(data.sectors) ? data.sectors : [];
    for (var s = 0; s < sectors.length; s++) {
      var sec = sectors[s];
      push({
        key: 'sector:' + sec.id,
        tab: 'sim',
        type: 'sector',
        id: sec.id,
        sectionLabel: t('tab_sim'),
        title: sec.name,
        snippet: (sec.breach_time ? sec.breach_time + ' — ' : '') + (sec.failure_mode || sec.breach_method || ''),
        searchBlob: [sec.name, sec.brigade, sec.troops_stationed, sec.breach_method, sec.failure_mode, sec.casualties_note, (sec.sources || []).join(' ')].join(' '),
        epistemic: sec.epistemic || 'official',
        sources: sec.sources || []
      });
    }

    // 2. Warnings
    var warnings = Array.isArray(data.warnings_timeline) ? data.warnings_timeline : [];
    for (var w = 0; w < warnings.length; w++) {
      var wn = warnings[w];
      push({
        key: 'warning:' + (wn.id || w),
        tab: 'warnings',
        type: 'warning',
        id: wn.id || String(w),
        sectionLabel: t('tab_warnings'),
        title: (wn.date ? wn.date + ' — ' : '') + (wn.title || ''),
        snippet: wn.content || '',
        searchBlob: [wn.date, wn.category, wn.title, wn.recipient, wn.content, wn.response, (wn.sources || []).join(' ')].join(' '),
        epistemic: wn.epistemic || 'official',
        sources: wn.sources || []
      });
    }

    // 3. Anomalies
    var anomalies = Array.isArray(data.anomalies_registry) ? data.anomalies_registry : [];
    for (var a = 0; a < anomalies.length; a++) {
      var an = anomalies[a];
      push({
        key: 'anomaly:' + (an.id || a),
        tab: 'warnings',
        type: 'anomaly',
        id: an.id || String(a),
        sectionLabel: t('anomalies_title'),
        title: an.title || '',
        snippet: an.critical_question || an.official_record || '',
        searchBlob: [an.category, an.title, an.official_record, an.critical_question, (an.sources || []).join(' ')].join(' '),
        epistemic: an.epistemic || 'investigative',
        sources: an.sources || []
      });
    }

    // 4. Variables V1-V14
    var vars = Array.isArray(data.variables) ? data.variables : [];
    for (var v = 0; v < vars.length; v++) {
      var vr = vars[v];
      push({
        key: 'variable:' + vr.id,
        tab: 'lab',
        type: 'variable',
        id: vr.id,
        sectionLabel: t('tab_lab'),
        title: '[' + vr.id + '] ' + (vr.name_ar || vr.name_en || ''),
        snippet: vr.mechanism || vr.oct7_baseline || '',
        searchBlob: [vr.id, vr.name_ar, vr.name_en, vr.category, vr.oct7_baseline, vr.hardened_alt, vr.mechanism, vr.source].join(' '),
        epistemic: vr.epistemic || 'official',
        sources: vr.source ? [vr.source] : []
      });
    }

    // 5. Israeli Tech Stack
    var tech = Array.isArray(data.israeli_tech_stack) ? data.israeli_tech_stack : [];
    for (var tc = 0; tc < tech.length; tc++) {
      var tk = tech[tc];
      push({
        key: 'tech:' + (tk.id || tc),
        tab: 'compare',
        type: 'tech',
        id: tk.id || String(tc),
        sectionLabel: t('tech_stack_title'),
        title: tk.name || '',
        snippet: (tk.oem ? tk.oem + ' — ' : '') + (tk.role || ''),
        searchBlob: [tk.name, tk.oem, tk.layer, tk.role, tk.deployment_scope, tk.oct7_status, tk.source].join(' '),
        epistemic: tk.epistemic || 'official',
        sources: tk.source ? [tk.source] : []
      });
    }

    // 6. Contractors
    var contractors = Array.isArray(data.fortification_contractors) ? data.fortification_contractors : [];
    for (var c = 0; c < contractors.length; c++) {
      var ct = contractors[c];
      push({
        key: 'contractor:' + (ct.id || c),
        tab: 'contractors',
        type: 'contractor',
        id: ct.id || String(c),
        sectionLabel: t('contractors_title'),
        title: ct.name || '',
        snippet: (ct.scope || '') + (ct.value_or_backlog ? ' (' + ct.value_or_backlog + ')' : ''),
        searchBlob: [ct.name, ct.role_category, ct.country, ct.scope, ct.value_or_backlog, ct.status_tag, ct.source].join(' '),
        epistemic: ct.epistemic || 'official',
        sources: ct.source ? [ct.source] : []
      });
    }

    // 7. International Supply
    var supply = Array.isArray(data.international_supply) ? data.international_supply : [];
    for (var sp = 0; sp < supply.length; sp++) {
      var su = supply[sp];
      push({
        key: 'supply:' + sp,
        tab: 'contractors',
        type: 'supply',
        id: String(sp),
        sectionLabel: t('intl_supply_title'),
        title: su.country || '',
        snippet: (su.share_or_value || '') + ' — ' + (su.legal_export_status || ''),
        searchBlob: [su.country, su.share_or_value, su.key_firms, su.legal_export_status, su.source].join(' '),
        epistemic: su.epistemic || 'official',
        sources: su.source ? [su.source] : []
      });
    }

    // 8. Interpretive Schools
    var schools = Array.isArray(data.interpretive_schools) ? data.interpretive_schools : [];
    for (var sc = 0; sc < schools.length; sc++) {
      var sch = schools[sc];
      push({
        key: 'school:' + (sch.id || sc),
        tab: 'contractors',
        type: 'school',
        id: sch.id || String(sc),
        sectionLabel: t('schools_title'),
        title: sch.title || '',
        snippet: sch.core_thesis || '',
        searchBlob: [sch.title, sch.proponents, sch.core_thesis, (sch.supporting_evidence || []).join(' '), (sch.internal_tensions_or_critiques || []).join(' ')].join(' '),
        epistemic: sch.epistemic || 'disputed',
        sources: []
      });
    }

    // 9. Audits & Quotes
    var audits = (data.audits_and_quotes && Array.isArray(data.audits_and_quotes.audits)) ? data.audits_and_quotes.audits : [];
    for (var au = 0; au < audits.length; au++) {
      var aud = audits[au];
      push({
        key: 'audit:' + au,
        tab: 'contractors',
        type: 'audit',
        id: String(au),
        sectionLabel: t('audits_title'),
        title: (aud.year ? aud.year + ' — ' : '') + (aud.title || ''),
        snippet: aud.finding || '',
        searchBlob: [aud.year, aud.body, aud.title, aud.finding, aud.source].join(' '),
        epistemic: aud.epistemic || 'official',
        sources: aud.source ? [aud.source] : []
      });
    }
    var quotes = (data.audits_and_quotes && Array.isArray(data.audits_and_quotes.officer_quotes)) ? data.audits_and_quotes.officer_quotes : [];
    for (var q = 0; q < quotes.length; q++) {
      var qt = quotes[q];
      push({
        key: 'quote:' + q,
        tab: 'contractors',
        type: 'quote',
        id: String(q),
        sectionLabel: t('quotes_title'),
        title: (qt.person || '') + (qt.role ? ' — ' + qt.role : ''),
        snippet: qt.pre_oct7_quote || qt.post_oct7_quote_or_action || '',
        searchBlob: [qt.person, qt.role, qt.pre_oct7_quote, qt.post_oct7_quote_or_action, qt.source].join(' '),
        epistemic: 'official',
        sources: qt.source ? [qt.source] : []
      });
    }

    // 10. Defense Models Hotspots & C4I Nodes
    var dm = data.defense_models || {};
    if (dm.iron_wall && Array.isArray(dm.iron_wall.hotspots)) {
      for (var iw = 0; iw < dm.iron_wall.hotspots.length; iw++) {
        var h = dm.iron_wall.hotspots[iw];
        push({
          key: 'model:iron_wall:' + h.id,
          tab: 'models',
          model: 'iron_wall',
          type: 'model_hotspot',
          id: h.id,
          sectionLabel: t('model_iron_wall'),
          title: h.label || '',
          snippet: h.specs || h.oct7_status || '',
          searchBlob: [h.label, h.oem, h.specs, h.oct7_status, h.march2018_status, h.source].join(' '),
          epistemic: h.epistemic || 'official',
          sources: h.source ? [h.source] : []
        });
      }
    }
    if (dm.zikim_maritime && Array.isArray(dm.zikim_maritime.hotspots)) {
      for (var zk = 0; zk < dm.zikim_maritime.hotspots.length; zk++) {
        var zh = dm.zikim_maritime.hotspots[zk];
        push({
          key: 'model:zikim_maritime:' + zh.id,
          tab: 'models',
          model: 'zikim_maritime',
          type: 'model_hotspot',
          id: zh.id,
          sectionLabel: t('model_zikim'),
          title: zh.label || '',
          snippet: zh.specs || zh.oct7_status || '',
          searchBlob: [zh.label, zh.oem, zh.specs, zh.oct7_status, zh.source].join(' '),
          epistemic: zh.epistemic || 'official',
          sources: zh.source ? [zh.source] : []
        });
      }
    }
    if (dm.c4i_chain && Array.isArray(dm.c4i_chain.nodes)) {
      for (var c4 = 0; c4 < dm.c4i_chain.nodes.length; c4++) {
        var nd = dm.c4i_chain.nodes[c4];
        push({
          key: 'model:c4i_chain:' + nd.id,
          tab: 'models',
          model: 'c4i_chain',
          type: 'model_node',
          id: nd.id,
          sectionLabel: t('model_c4i'),
          title: nd.label || '',
          snippet: nd.vulnerability || nd.role || '',
          searchBlob: [nd.label, nd.role, nd.nominal_status, nd.blinded_status, nd.vulnerability, nd.source].join(' '),
          epistemic: nd.epistemic || 'official',
          sources: nd.source ? [nd.source] : []
        });
      }
    }
    if (dm.trophy_top_attack && Array.isArray(dm.trophy_top_attack.hotspots)) {
      for (var tr = 0; tr < dm.trophy_top_attack.hotspots.length; tr++) {
        var th = dm.trophy_top_attack.hotspots[tr];
        push({
          key: 'model:trophy_top_attack:' + th.id,
          tab: 'models',
          model: 'trophy_top_attack',
          type: 'model_hotspot',
          id: th.id,
          sectionLabel: t('model_trophy'),
          title: th.label || th.title || '',
          snippet: th.specs || th.spec || th.oct7_status || '',
          searchBlob: [dm.trophy_top_attack.title, th.label, th.title, th.oem, th.specs, th.spec, th.oct7_status, th.source, 'Merkava Trophy Mamad PG-7'].join(' '),
          epistemic: th.epistemic || 'official',
          sources: th.source ? [th.source] : []
        });
      }
    }
    if (dm.decision_secrecy_funnel && Array.isArray(dm.decision_secrecy_funnel.hotspots)) {
      for (var fn = 0; fn < dm.decision_secrecy_funnel.hotspots.length; fn++) {
        var fh = dm.decision_secrecy_funnel.hotspots[fn];
        push({
          key: 'model:decision_secrecy_funnel:' + fh.id,
          tab: 'models',
          model: 'decision_secrecy_funnel',
          type: 'model_hotspot',
          id: fh.id,
          sectionLabel: t('model_funnel'),
          title: fh.label || fh.title || '',
          snippet: fh.specs || fh.spec || fh.oct7_status || '',
          searchBlob: [dm.decision_secrecy_funnel.title, fh.id, fh.label, fh.title, fh.oem, fh.specs, fh.spec, fh.oct7_status, fh.source, 'Decision Secrecy Funnel Censor 7900 Burning Sources'].join(' '),
          epistemic: fh.epistemic || 'official',
          sources: fh.source ? [fh.source] : []
        });
      }
    }

    // 11. 5-Act Story Scenes
    var acts = Array.isArray(data.story_acts) ? data.story_acts : [];
    for (var ai = 0; ai < acts.length; ai++) {
      var act = acts[ai];
      var scs = Array.isArray(act.scenes) ? act.scenes : [];
      for (var si = 0; si < scs.length; si++) {
        var sc = scs[si];
        push({
          key: 'scene:' + sc.id,
          mode: 'story',
          type: 'story_scene',
          id: sc.id,
          sectionLabel: t('mode_story'),
          title: (sc.time_label ? sc.time_label + ' — ' : '') + (sc.title || ''),
          snippet: sc.narrative || '',
          searchBlob: [act.title, sc.time_label, sc.title, sc.narrative].join(' '),
          epistemic: 'official',
          sources: (sc.linked_sources || []).map(function (ls) { return ls.label; })
        });
      }
    }

    // 12. Evidence Graph Nodes
    var gNodes = (data.evidence_graph && Array.isArray(data.evidence_graph.nodes)) ? data.evidence_graph.nodes : [];
    for (var gn = 0; gn < gNodes.length; gn++) {
      var node = gNodes[gn];
      push({
        key: 'graph:' + node.id,
        mode: 'graph',
        type: 'graph_node',
        id: node.id,
        sectionLabel: t('mode_graph'),
        title: node.label || node.short_label || node.id,
        snippet: node.summary || '',
        searchBlob: [node.id, node.type, node.label, node.short_label, node.summary, (node.sources || []).join(' ')].join(' '),
        epistemic: node.epistemic || 'official',
        sources: node.sources || []
      });
    }

    // 13. Classified & Leaked Cables Vault (Mode 4)
    var cables = Array.isArray(data.classified_cables) ? data.classified_cables : [];
    for (var cbIdx = 0; cbIdx < cables.length; cbIdx++) {
      var cb = cables[cbIdx];
      push({
        key: 'cable:' + cb.id,
        mode: 'vault',
        type: 'cable',
        id: cb.id,
        sectionLabel: t('mode_vault'),
        title: (cb.code ? cb.code + ' — ' : '') + (cb.title || cb.id),
        snippet: cb.summary || '',
        searchBlob: [
          cb.id, cb.code, cb.date, cb.category, cb.classification_label,
          cb.leak_source, cb.title, cb.summary, cb.counter_position, cb.why_secret,
          (cb.disclosed_excerpts || []).join(' '),
          (cb.redacted_gaps || []).join(' '),
          (cb.sources || []).join(' ')
        ].join(' '),
        epistemic: cb.epistemic || 'investigative',
        sources: cb.sources || []
      });
    }

    // 14. Stand-Down Confrontation Dossier
    var sd = data.stand_down_dossier || {};
    var sdThreads = Array.isArray(sd.circumstantial_threads) ? sd.circumstantial_threads : [];
    for (var sdt = 0; sdt < sdThreads.length; sdt++) {
      var thr = sdThreads[sdt];
      push({
        key: 'standdown:thread:' + (thr.id || sdt),
        mode: 'vault',
        type: 'stand_down_thread',
        id: thr.cable_ref || '',
        domSelector: '#lv-sec-confront',
        sectionLabel: t('vault_confrontation_title'),
        title: thr.title || '',
        snippet: thr.detail || '',
        searchBlob: [thr.id, thr.title, thr.detail, thr.cable_ref].join(' '),
        epistemic: thr.epistemic || 'disputed',
        sources: []
      });
    }
    var sdCounters = Array.isArray(sd.counter_constraints) ? sd.counter_constraints : [];
    for (var sdc = 0; sdc < sdCounters.length; sdc++) {
      var ctr = sdCounters[sdc];
      push({
        key: 'standdown:counter:' + (ctr.id || sdc),
        mode: 'vault',
        type: 'stand_down_counter',
        id: '',
        domSelector: '#lv-sec-confront',
        sectionLabel: t('vault_confrontation_title'),
        title: ctr.title || '',
        snippet: ctr.detail || '',
        searchBlob: [ctr.id, ctr.title, ctr.detail, (ctr.sources || []).join(' ')].join(' '),
        epistemic: 'official',
        sources: ctr.sources || []
      });
    }

    // 15. 9 Frontline Outposts Ledger (05:30-07:30)
    var outposts = Array.isArray(data.outposts_ledger) ? data.outposts_ledger : [];
    for (var op = 0; op < outposts.length; op++) {
      var outp = outposts[op];
      push({
        key: 'outpost:' + (outp.id || op),
        mode: 'vault',
        type: 'outpost',
        id: outp.id || String(op),
        domSelector: '#lv-sec-outposts',
        sectionLabel: t('vault_outposts_title'),
        title: (outp.outpost || '') + (outp.time_window ? ' (' + outp.time_window + ')' : ''),
        snippet: outp.event_outcome || '',
        searchBlob: [outp.id, outp.outpost, outp.unit_force, outp.time_window, outp.event_outcome, (outp.sources || []).join(' ')].join(' '),
        epistemic: outp.epistemic || 'official',
        sources: outp.sources || []
      });
    }

    // 16. 6-Layer Defense Failure Audit
    var defLayers = Array.isArray(data.defense_failure_layers) ? data.defense_failure_layers : [];
    for (var dl = 0; dl < defLayers.length; dl++) {
      var dfl = defLayers[dl];
      push({
        key: 'deflayer:' + (dfl.id || dl),
        mode: 'vault',
        type: 'defense_layer',
        id: dfl.id || String(dl),
        domSelector: '#lv-sec-defense',
        sectionLabel: t('vault_defense_audit_title'),
        title: dfl.layer || '',
        snippet: dfl.failure_mechanism || dfl.oct7_outcome || '',
        searchBlob: [dfl.id, dfl.layer, dfl.pre_oct7_posture, dfl.oct7_outcome, dfl.failure_mechanism, (dfl.sources || []).join(' ')].join(' '),
        epistemic: dfl.epistemic || 'official',
        sources: dfl.sources || []
      });
    }

    // 17. V7 Commanders & Turgeman Review Panel
    var cl = data.commanders_ledger || {};
    var officers = Array.isArray(cl.officers) ? cl.officers : [];
    for (var oi = 0; oi < officers.length; oi++) {
      var off = officers[oi];
      push({
        key: 'commander:' + (off.id || oi),
        tab: 'commanders',
        type: 'commander',
        id: off.id || String(oi),
        sectionLabel: t('dossier_tab_commanders'),
        title: off.name || '',
        snippet: (off.role_oct7 ? off.role_oct7 + ' — ' : '') + (off.turgeman_action || off.status_2023_2026 || ''),
        searchBlob: [off.id, off.name, off.role_oct7, off.status_2023_2026, off.turgeman_action, off.key_record, off.source, 'Turgeman Zamir'].join(' '),
        epistemic: off.epistemic || 'official',
        sources: off.source ? [off.source] : []
      });
    }

    // 18. V7 Corporate, US Primes & Local TASE
    var corp = data.corporate_and_financial_ledger || {};
    var macro = Array.isArray(corp.macro_war_costs) ? corp.macro_war_costs : [];
    for (var mc = 0; mc < macro.length; mc++) {
      var mItem = macro[mc];
      push({
        key: 'macro:' + (mItem.id || mc),
        tab: 'corporate',
        type: 'macro_cost',
        id: mItem.id || String(mc),
        sectionLabel: t('dossier_tab_corporate'),
        title: (mItem.entity || '') + (mItem.figure ? ' (' + mItem.figure + ')' : ''),
        snippet: mItem.scope || '',
        searchBlob: [mItem.entity, mItem.figure, mItem.scope, mItem.source].join(' '),
        epistemic: 'official',
        sources: mItem.source ? [mItem.source] : []
      });
    }
    var primes = Array.isArray(corp.us_primes) ? corp.us_primes : [];
    for (var pr = 0; pr < primes.length; pr++) {
      var pm = primes[pr];
      push({
        key: 'company:' + (pm.id || pr),
        tab: 'corporate',
        type: 'company',
        id: pm.id || String(pr),
        sectionLabel: t('dossier_tab_corporate'),
        title: (pm.company || '') + (pm.ticker ? ' (' + pm.ticker + ')' : ''),
        snippet: (pm.fy2024_revenue || '') + ' / ' + (pm.backlog || '') + ' — ' + (pm.oct7_nexus || ''),
        searchBlob: [pm.company, pm.ticker, pm.fy2024_revenue, pm.backlog, pm.oct7_nexus, pm.source].join(' '),
        epistemic: 'official',
        sources: pm.source ? [pm.source] : []
      });
    }
    var localFirms = Array.isArray(corp.local_tase_and_domestic) ? corp.local_tase_and_domestic : [];
    for (var lf = 0; lf < localFirms.length; lf++) {
      var firm = localFirms[lf];
      push({
        key: 'company:' + (firm.id || lf),
        tab: 'corporate',
        type: 'company',
        id: firm.id || String(lf),
        sectionLabel: t('dossier_tab_corporate'),
        title: firm.firm || '',
        snippet: (firm.financial_or_contract || '') + ' — ' + (firm.role_or_note || ''),
        searchBlob: [firm.firm, firm.ticker_or_sector, firm.financial_or_contract, firm.role_or_note, firm.source, 'TASE'].join(' '),
        epistemic: firm.epistemic || 'official',
        sources: firm.source ? [firm.source] : []
      });
    }

    // 19. V7 Energy & Corridors
    var ec = data.energy_and_corridors || {};
    var ecItems = Array.isArray(ec.items) ? ec.items : [];
    for (var ei = 0; ei < ecItems.length; ei++) {
      var eIt = ecItems[ei];
      push({
        key: 'energy:' + (eIt.id || ei),
        tab: 'energy',
        type: 'energy',
        id: eIt.id || String(ei),
        sectionLabel: t('dossier_tab_energy'),
        title: (eIt.date ? eIt.date + ' — ' : '') + (eIt.title || ''),
        snippet: eIt.details || '',
        searchBlob: [eIt.id, eIt.date, eIt.title, eIt.details, eIt.counter_context, eIt.source, 'OBR4 IMEC Gaza Marine UNCLOS'].join(' '),
        epistemic: eIt.epistemic || 'official',
        sources: eIt.source ? [eIt.source] : []
      });
    }

    // 20. V7 Official Contradictions & Debunking Matrix
    var cd = data.contradictions_and_debunking || {};
    var contras = Array.isArray(cd.official_contradictions) ? cd.official_contradictions : [];
    for (var cdi = 0; cdi < contras.length; cdi++) {
      var co = contras[cdi];
      push({
        key: 'contradiction:' + (co.id || cdi),
        mode: 'vault',
        type: 'contradiction',
        id: co.id || String(cdi),
        domSelector: '#lv-sec-contradictions',
        sectionLabel: t('vault_contradictions_title'),
        title: co.topic || '',
        snippet: (co.official_statement || '') + ' vs. ' + (co.contradicting_record || ''),
        searchBlob: [co.id, co.topic, co.official_statement, co.contradicting_record, co.source].join(' '),
        epistemic: co.epistemic || 'disputed',
        sources: co.source ? [co.source] : []
      });
    }
    var debunks = Array.isArray(cd.debunking_matrix) ? cd.debunking_matrix : [];
    for (var dbi = 0; dbi < debunks.length; dbi++) {
      var db = debunks[dbi];
      push({
        key: 'debunk:' + (db.id || dbi),
        mode: 'vault',
        type: 'debunk',
        id: db.id || String(dbi),
        domSelector: '#lv-sec-debunking',
        sectionLabel: t('vault_debunking_title'),
        title: (db.verdict_label ? '[' + db.verdict_label + '] ' : '') + (db.topic || ''),
        snippet: db.verified_record_and_rebuttal || db.claim || '',
        searchBlob: [db.id, db.topic, db.verdict_status, db.verdict_label, db.claim, db.verified_record_and_rebuttal, db.source].join(' '),
        epistemic: db.verdict_status === 'verified' ? 'official' : 'disputed',
        sources: db.source ? [db.source] : []
      });
    }

    return items;
  }

  function renderSearchResults() {
    var input = document.getElementById('global-search-input');
    var listEl = document.getElementById('global-search-results');
    var countEl = document.getElementById('global-search-count');
    if (!input || !listEl) return;

    var q = (input.value || '').trim().toLowerCase();
    var all = buildSearchIndex();
    var filtered = [];
    for (var i = 0; i < all.length; i++) {
      var item = all[i];
      if (!_ctx.matchesEpistemic(item.epistemic)) continue;
      if (!q || item.searchBlob.toLowerCase().indexOf(q) !== -1) {
        filtered.push(item);
      }
    }

    if (countEl) countEl.textContent = filtered.length + ' ' + t('search_results_count');

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-state">' + esc(t('search_no_results')) + '</div>';
      return;
    }

    var capped = filtered.slice(0, 60);
    var html = [];
    for (var k = 0; k < capped.length; k++) {
      var r = capped[k];
      var epCls = 'badge badge-' + (r.epistemic || 'official');
      html.push(
        '<button type="button" class="search-result-row" data-search-jump="' + k + '">' +
          '<div class="search-result-top">' +
            '<span class="search-result-title">' + esc(r.title) + '</span>' +
            '<span style="display:inline-flex;gap:5px;align-items:center;">' +
              '<span class="badge badge-neutral">' + esc(r.sectionLabel) + '</span>' +
              '<span class="' + epCls + '">' + esc(_ctx.getBadgeLabel(r.epistemic)) + '</span>' +
            '</span>' +
          '</div>' +
          '<div class="search-result-snippet">' + esc(String(r.snippet || '').slice(0, 180)) + '</div>' +
        '</button>'
      );
    }
    listEl.innerHTML = html.join('');

    var rows = listEl.querySelectorAll('[data-search-jump]');
    for (var j = 0; j < rows.length; j++) {
      (function (idx) {
        rows[idx].addEventListener('click', function () {
          closeModal('modal-search');
          _ctx.navigateToRecord(capped[idx]);
        });
      })(j);
    }
  }

  /* ========================================================================
     PINBOARD DRAWER RENDERER
     ======================================================================== */
  function renderPinboardDrawer() {
    var body = document.getElementById('pinboard-items-list');
    updatePinBadge();
    if (!body) return;

    if (_pins.length === 0) {
      body.innerHTML = '<div class="empty-state">' + esc(t('pinboard_empty')) + '</div>';
      return;
    }

    var html = [];
    for (var i = 0; i < _pins.length; i++) {
      var p = _pins[i];
      var live = _registry[p.key] || p;
      var noteVal = _notes[p.key] || '';
      var epCls = 'badge badge-' + (live.epistemic || 'official');
      var srcs = Array.isArray(live.sources) ? live.sources.join(' | ') : (live.source || '');

      html.push(
        '<div class="pin-item-row" data-drawer-pin-key="' + esc(p.key) + '">' +
          '<div class="pin-item-head">' +
            '<button type="button" class="pin-item-title-btn" data-pin-jump="' + esc(p.key) + '">' + esc(live.title || p.title) + '</button>' +
            '<span class="' + epCls + '">' + esc(_ctx.getBadgeLabel(live.epistemic || p.epistemic)) + '</span>' +
          '</div>' +
          (live.summary ? '<p class="pin-item-summary">' + esc(String(live.summary).slice(0, 220)) + '</p>' : '') +
          (srcs ? '<div class="pin-item-source">' + esc(t('source_label')) + ': ' + esc(srcs) + '</div>' : '') +
          '<textarea class="pin-note-input" data-note-key="' + esc(p.key) + '" aria-label="' + esc(t('pinboard_note_placeholder')) + '" placeholder="' + esc(t('pinboard_note_placeholder')) + '">' + esc(noteVal) + '</textarea>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
            '<button type="button" class="micro-btn" data-cite-key="' + esc(p.key) + '">' + esc(t('cite_btn')) + '</button>' +
            '<button type="button" class="micro-btn" data-pin-remove="' + esc(p.key) + '">' + esc(t('pinboard_remove')) + '</button>' +
          '</div>' +
        '</div>'
      );
    }
    body.innerHTML = html.join('');

    // Wire textarea notes persistence
    var textareas = body.querySelectorAll('[data-note-key]');
    for (var ti = 0; ti < textareas.length; ti++) {
      textareas[ti].addEventListener('input', function (e) {
        var k = e.target.getAttribute('data-note-key');
        _notes[k] = e.target.value;
        saveStorage();
      });
    }

    // Wire remove buttons
    var remBtns = body.querySelectorAll('[data-pin-remove]');
    for (var ri = 0; ri < remBtns.length; ri++) {
      remBtns[ri].addEventListener('click', function (e) {
        var k = e.currentTarget.getAttribute('data-pin-remove');
        togglePin(k);
      });
    }

    // Wire jump links
    var jumps = body.querySelectorAll('[data-pin-jump]');
    for (var ji = 0; ji < jumps.length; ji++) {
      jumps[ji].addEventListener('click', function (e) {
        var k = e.currentTarget.getAttribute('data-pin-jump');
        var target = _registry[k];
        if (!target) {
          for (var pi = 0; pi < _pins.length; pi++) {
            if (_pins[pi].key === k) { target = _pins[pi]; break; }
          }
        }
        if (target) {
          closePinboard();
          _ctx.navigateToRecord(target);
        }
      });
    }
  }

  /* ========================================================================
     CLIENT-SIDE OFFLINE EXPORTERS (MD, JSON, UTF-8 BOM CSV, PRINT PDF)
     ======================================================================== */
  function triggerDownload(filename, content, mime) {
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function csvCell(val) {
    var s = val === null || val === undefined ? '' : String(val);
    if (/[",\r\n]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function buildCsv(headers, rows) {
    var lines = [headers.map(csvCell).join(',')];
    for (var i = 0; i < rows.length; i++) {
      lines.push(rows[i].map(csvCell).join(','));
    }
    // Prepend UTF-8 BOM so Microsoft Excel renders Arabic & Hebrew cleanly
    return '\uFEFF' + lines.join('\r\n');
  }

  function exportPinnedMarkdown() {
    var state = _ctx.getState();
    var lines = [];
    lines.push('# ' + t('pinboard_title') + ' (' + state.lang.toUpperCase() + ')');
    lines.push('');
    lines.push('> ' + t('app_title'));
    lines.push('> Exported: ' + new Date().toISOString());
    lines.push('');
    if (_pins.length === 0) {
      lines.push(t('pinboard_empty'));
    } else {
      for (var i = 0; i < _pins.length; i++) {
        var p = _pins[i];
        var live = _registry[p.key] || p;
        var srcs = Array.isArray(live.sources) ? live.sources.join('; ') : (live.source || '');
        lines.push('## ' + (i + 1) + '. ' + (live.title || p.title));
        lines.push('- **' + t('epistemic_filter_label') + ':** ' + _ctx.getBadgeLabel(live.epistemic || p.epistemic));
        if (live.summary) lines.push('- **Summary:** ' + live.summary);
        if (srcs) lines.push('- **' + t('source_label') + ':** ' + srcs);
        if (_notes[p.key]) {
          lines.push('- **Researcher Note:** ' + _notes[p.key]);
        }
        lines.push('');
      }
    }
    triggerDownload('pinned-dossier-' + state.lang + '.md', lines.join('\n'), 'text/markdown;charset=utf-8');
  }

  function exportFullMarkdown() {
    var data = _ctx.getData();
    var state = _ctx.getState();
    if (!data) return;
    var lines = [];
    lines.push('# ' + (data.meta && data.meta.title || t('app_title')));
    lines.push('');
    lines.push((data.meta && data.meta.subtitle) || t('app_subtitle'));
    lines.push('');
    lines.push('---');
    lines.push('## 1. ' + t('tab_sim'));
    var sectors = Array.isArray(data.sectors) ? data.sectors : [];
    for (var s = 0; s < sectors.length; s++) {
      var sec = sectors[s];
      lines.push('### ' + sec.name + ' (' + (sec.brigade || '') + ')');
      lines.push('- ' + t('sector_troops') + ': ' + (sec.troops_stationed || ''));
      lines.push('- ' + t('sector_breach_time') + ': ' + (sec.breach_time || ''));
      lines.push('- ' + t('sector_failure_mode') + ': ' + (sec.failure_mode || ''));
      lines.push('- ' + t('sector_casualties') + ': ' + (sec.casualties_note || ''));
      lines.push('- ' + t('source_label') + ': ' + (sec.sources || []).join('; '));
      lines.push('');
    }

    lines.push('## 2. ' + t('warnings_title'));
    var warns = Array.isArray(data.warnings_timeline) ? data.warnings_timeline : [];
    for (var w = 0; w < warns.length; w++) {
      lines.push('- **' + (warns[w].date || '') + ' — ' + (warns[w].title || '') + '** [' + _ctx.getBadgeLabel(warns[w].epistemic) + ']: ' + (warns[w].content || '') + ' (' + (warns[w].sources || []).join('; ') + ')');
    }
    lines.push('');

    lines.push('## 3. ' + t('anomalies_title'));
    var anoms = Array.isArray(data.anomalies_registry) ? data.anomalies_registry : [];
    for (var a = 0; a < anoms.length; a++) {
      lines.push('### ' + (anoms[a].title || '') + ' [' + _ctx.getBadgeLabel(anoms[a].epistemic) + ']');
      lines.push('- ' + t('field_official_record') + ': ' + (anoms[a].official_record || ''));
      lines.push('- ' + t('field_critical_question') + ': ' + (anoms[a].critical_question || ''));
      lines.push('');
    }

    lines.push('## 4. ' + t('schools_title'));
    lines.push('> ' + t('schools_disclaimer'));
    var schools = Array.isArray(data.interpretive_schools) ? data.interpretive_schools : [];
    for (var sc = 0; sc < schools.length; sc++) {
      lines.push('### ' + (schools[sc].title || ''));
      lines.push('- ' + t('school_thesis') + ': ' + (schools[sc].core_thesis || ''));
      lines.push('');
    }

    var cables = Array.isArray(data.classified_cables) ? data.classified_cables : [];
    if (cables.length) {
      lines.push('## 5. ' + t('vault_title'));
      for (var ci = 0; ci < cables.length; ci++) {
        var cb = cables[ci];
        lines.push('### ' + (cb.code || cb.id) + ' — ' + (cb.title || '') + ' [' + _ctx.getBadgeLabel(cb.epistemic) + ']');
        lines.push('- ' + (cb.date || '') + ' | ' + (cb.classification_label || '') + ' | ' + (cb.leak_source || ''));
        lines.push('- ' + (cb.summary || ''));
        if (cb.counter_position) lines.push('- ' + t('vault_counter_col') + ': ' + cb.counter_position);
        if (cb.why_secret) lines.push('- ' + t('vault_why_secret') + ': ' + cb.why_secret);
        lines.push('');
      }
    }

    if (data.commanders_ledger && Array.isArray(data.commanders_ledger.officers)) {
      lines.push('## 6. ' + (data.commanders_ledger.title || t('dossier_tab_commanders')));
      data.commanders_ledger.officers.forEach(function (off) {
        lines.push('- **' + (off.name || '') + '** (' + (off.role_oct7 || '') + '): ' + (off.status_2023_2026 || '') + ' — ' + (off.turgeman_action || ''));
      });
      lines.push('');
    }

    if (data.corporate_and_financial_ledger && Array.isArray(data.corporate_and_financial_ledger.us_primes)) {
      lines.push('## 7. ' + (data.corporate_and_financial_ledger.title || t('dossier_tab_corporate')));
      data.corporate_and_financial_ledger.us_primes.forEach(function (p) {
        lines.push('- **' + (p.company || '') + '** (' + (p.ticker || '') + '): ' + (p.fy2024_revenue || '') + ' / ' + (p.backlog || '') + ' — ' + (p.oct7_nexus || ''));
      });
      lines.push('');
    }

    if (data.energy_and_corridors && Array.isArray(data.energy_and_corridors.items)) {
      lines.push('## 8. ' + (data.energy_and_corridors.title || t('dossier_tab_energy')));
      data.energy_and_corridors.items.forEach(function (eIt) {
        lines.push('- **' + (eIt.date || '') + ' — ' + (eIt.title || '') + '**: ' + (eIt.details || '') + ' | ' + (eIt.counter_context || ''));
      });
      lines.push('');
    }

    triggerDownload('forensic-dossier-' + state.lang + '.md', lines.join('\n'), 'text/markdown;charset=utf-8');
  }

  function runExportAction(action) {
    var data = _ctx.getData();
    var state = _ctx.getState();
    var lang = state.lang || 'ar';
    if (!data && action !== 'print_pdf') return;

    if (action === 'md_pinned') {
      exportPinnedMarkdown();
    } else if (action === 'md_full') {
      exportFullMarkdown();
    } else if (action === 'json_full') {
      var bundle = {
        exported_at: new Date().toISOString(),
        lang: lang,
        dataset: data,
        pinned_items: _pins,
        researcher_notes: _notes
      };
      triggerDownload('forensic-dataset-' + lang + '.json', JSON.stringify(bundle, null, 2), 'application/json;charset=utf-8');
    } else if (action === 'print_pdf') {
      closeModal('modal-export');
      setTimeout(function () { global.print(); }, 120);
    } else if (action === 'csv_sectors') {
      var secs = Array.isArray(data.sectors) ? data.sectors : [];
      var csv1 = buildCsv(
        ['id', 'name', 'brigade', 'troops_stationed', 'breach_time', 'breach_method', 'attackers_est', 'comms_status', 'relief_time', 'casualties_note', 'failure_mode', 'epistemic', 'sources'],
        secs.map(function (s) {
          return [s.id, s.name, s.brigade, s.troops_stationed, s.breach_time, s.breach_method, s.attackers_est, s.comms_status, s.relief_time, s.casualties_note, s.failure_mode, s.epistemic, (s.sources || []).join('; ')];
        })
      );
      triggerDownload('sectors-' + lang + '.csv', csv1, 'text/csv;charset=utf-8');
    } else if (action === 'csv_warnings') {
      var warns = Array.isArray(data.warnings_timeline) ? data.warnings_timeline : [];
      var csv2 = buildCsv(
        ['id', 'date', 'category', 'title', 'recipient', 'content', 'response', 'epistemic', 'sources'],
        warns.map(function (w) {
          return [w.id, w.date, w.category, w.title, w.recipient, w.content, w.response, w.epistemic, (w.sources || []).join('; ')];
        })
      );
      triggerDownload('warnings-' + lang + '.csv', csv2, 'text/csv;charset=utf-8');
    } else if (action === 'csv_variables') {
      var vars = Array.isArray(data.variables) ? data.variables : [];
      var csv3 = buildCsv(
        ['id', 'name_ar', 'name_en', 'category', 'oct7_baseline', 'hardened_alt', 'mechanism', 'w_early_warning', 'w_optics_comms', 'w_barrier_hold', 'w_c2_survival', 'w_response_speed', 'epistemic', 'source'],
        vars.map(function (v) {
          var w = v.impact_weights || {};
          return [v.id, v.name_ar, v.name_en, v.category, v.oct7_baseline, v.hardened_alt, v.mechanism, w.early_warning || 0, w.optics_comms || 0, w.barrier_hold || 0, w.c2_survival || 0, w.response_speed || 0, v.epistemic, v.source];
        })
      );
      triggerDownload('variables-' + lang + '.csv', csv3, 'text/csv;charset=utf-8');
    } else if (action === 'csv_contractors') {
      var ctrs = Array.isArray(data.fortification_contractors) ? data.fortification_contractors : [];
      var csv4 = buildCsv(
        ['id', 'name', 'role_category', 'country', 'scope', 'value_or_backlog', 'status_tag', 'epistemic', 'source'],
        ctrs.map(function (c) {
          return [c.id, c.name, c.role_category, c.country, c.scope, c.value_or_backlog, c.status_tag, c.epistemic, c.source];
        })
      );
      triggerDownload('contractors-' + lang + '.csv', csv4, 'text/csv;charset=utf-8');
    } else if (action === 'csv_ndaa') {
      var ndaa = data.ndaa_funding || {};
      var fySet = {};
      var anti = Array.isArray(ndaa.anti_tunnel) ? ndaa.anti_tunnel : [];
      var cuas = Array.isArray(ndaa.counter_uas) ? ndaa.counter_uas : [];
      anti.forEach(function (r) { fySet[r.fy] = { fy: r.fy, anti: r.amount_m, cuas: 0 }; });
      cuas.forEach(function (r) {
        if (!fySet[r.fy]) fySet[r.fy] = { fy: r.fy, anti: 0, cuas: r.amount_m };
        else fySet[r.fy].cuas = r.amount_m;
      });
      var fys = Object.keys(fySet).sort();
      var csv5 = buildCsv(
        ['fiscal_year', 'anti_tunnel_usd_m', 'counter_uas_usd_m', 'source'],
        fys.map(function (fy) { return [fy, fySet[fy].anti, fySet[fy].cuas, ndaa.source || '']; })
      );
      triggerDownload('ndaa-funding-' + lang + '.csv', csv5, 'text/csv;charset=utf-8');
    } else if (action === 'csv_tech') {
      var tech = Array.isArray(data.israeli_tech_stack) ? data.israeli_tech_stack : [];
      var csv6 = buildCsv(
        ['id', 'layer', 'name', 'oem', 'role', 'deployment_scope', 'oct7_status', 'epistemic', 'source'],
        tech.map(function (x) {
          return [x.id, x.layer, x.name, x.oem, x.role, x.deployment_scope, x.oct7_status, x.epistemic, x.source];
        })
      );
      triggerDownload('tech-stack-' + lang + '.csv', csv6, 'text/csv;charset=utf-8');
    }
  }

  /* ========================================================================
     NATIVE <dialog> MODALS, DRAWER & GLOBAL KEYBOARD SHORTCUTS
     ======================================================================== */
  function isDialogOpen(el) {
    if (!el) return false;
    if (typeof el.open === 'boolean') return el.open;
    return !el.classList.contains('hidden');
  }

  function showDialogEl(el) {
    if (!el) return;
    if (typeof el.showModal === 'function') {
      if (!el.open) el.showModal();
    } else {
      el.setAttribute('open', '');
      el.classList.remove('hidden');
    }
  }

  function closeDialogEl(el) {
    if (!el) return;
    if (typeof el.close === 'function') {
      if (el.open) el.close();
    } else {
      el.removeAttribute('open');
      el.classList.add('hidden');
    }
  }

  function openModal(id) {
    var el = document.getElementById(id);
    if (!el) return;
    showDialogEl(el);
    if (id === 'modal-search') {
      renderSearchResults();
      var inp = document.getElementById('global-search-input');
      if (inp) {
        setTimeout(function () { inp.focus(); inp.select(); }, 30);
      }
    }
  }

  function closeModal(id) {
    closeDialogEl(document.getElementById(id));
  }

  function openPinboard() {
    renderPinboardDrawer();
    showDialogEl(document.getElementById('drawer-pinboard'));
  }

  function closePinboard() {
    closeDialogEl(document.getElementById('drawer-pinboard'));
  }

  function bindGlobalEvents() {
    var btnSearch = document.getElementById('btn-open-search');
    if (btnSearch) btnSearch.addEventListener('click', function () { openModal('modal-search'); });

    var btnPinboard = document.getElementById('btn-open-pinboard');
    if (btnPinboard) btnPinboard.addEventListener('click', openPinboard);

    var btnClosePinboard = document.getElementById('btn-close-pinboard');
    if (btnClosePinboard) btnClosePinboard.addEventListener('click', closePinboard);

    var btnClearPins = document.getElementById('btn-clear-pinboard');
    if (btnClearPins) {
      btnClearPins.addEventListener('click', function () {
        _pins = [];
        saveStorage();
        updatePinBadge();
        renderPinboardDrawer();
        var btns = document.querySelectorAll('[data-pin-key]');
        for (var i = 0; i < btns.length; i++) {
          btns[i].classList.remove('is-pinned');
          btns[i].textContent = t('pin_btn');
        }
      });
    }

    var btnExportPinnedQuick = document.getElementById('btn-export-pinned-quick');
    if (btnExportPinnedQuick) btnExportPinnedQuick.addEventListener('click', exportPinnedMarkdown);

    var btnExport = document.getElementById('btn-open-export');
    if (btnExport) btnExport.addEventListener('click', function () { openModal('modal-export'); });

    var btnPrint = document.getElementById('btn-print-pdf');
    if (btnPrint) btnPrint.addEventListener('click', function () { global.print(); });

    var btnPermalink = document.getElementById('btn-copy-permalink');
    if (btnPermalink) {
      btnPermalink.addEventListener('click', function () {
        var link = buildPermalink(_ctx.getState());
        copyTextToClipboard(link, t('permalink_copied'));
      });
    }

    // Search input live filtering
    var searchInp = document.getElementById('global-search-input');
    if (searchInp) searchInp.addEventListener('input', renderSearchResults);

    // Close modals via button or ::backdrop click on native <dialog>
    var closeBtns = document.querySelectorAll('[data-close-modal]');
    for (var i = 0; i < closeBtns.length; i++) {
      closeBtns[i].addEventListener('click', function (e) {
        closeModal(e.currentTarget.getAttribute('data-close-modal'));
      });
    }
    var dialogs = document.querySelectorAll('dialog.editorial-dialog');
    for (var d = 0; d < dialogs.length; d++) {
      dialogs[d].addEventListener('click', function (e) {
        if (e.target === e.currentTarget) closeDialogEl(e.currentTarget);
      });
    }

    // Export modal buttons
    var expBtns = document.querySelectorAll('[data-export-action]');
    for (var ex = 0; ex < expBtns.length; ex++) {
      expBtns[ex].addEventListener('click', function (e) {
        runExportAction(e.currentTarget.getAttribute('data-export-action'));
      });
    }

    // Event delegation for Pin & Cite buttons anywhere in document
    document.addEventListener('click', function (e) {
      var pinBtn = e.target.closest ? e.target.closest('[data-pin-key]') : null;
      if (pinBtn) {
        e.stopPropagation();
        togglePin(pinBtn.getAttribute('data-pin-key'));
        return;
      }
      var citeBtn = e.target.closest ? e.target.closest('[data-cite-key]') : null;
      if (citeBtn) {
        e.stopPropagation();
        copyCitationByKey(citeBtn.getAttribute('data-cite-key'));
      }
    });

    // Global Keyboard Shortcuts: Ctrl+K, '/', Escape
    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      var inInput = (tag === 'input' || tag === 'textarea' || tag === 'select');

      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        openModal('modal-search');
        return;
      }
      if (e.key === '/' && !inInput) {
        e.preventDefault();
        openModal('modal-search');
        return;
      }
      if (e.key === 'Escape') {
        closeModal('modal-search');
        closeModal('modal-export');
        closePinboard();
      }
    });
  }

  function init(ctx) {
    _ctx = ctx;
    loadStorage();
    bindGlobalEvents();
    updatePinBadge();
  }

  function refreshLanguage() {
    updatePinBadge();
    if (isDialogOpen(document.getElementById('drawer-pinboard'))) {
      renderPinboardDrawer();
    }
    if (isDialogOpen(document.getElementById('modal-search'))) {
      renderSearchResults();
    }
  }

  global.ResearcherTools = {
    init: init,
    refreshLanguage: refreshLanguage,
    registerItem: registerItem,
    renderActionButtons: renderActionButtons,
    parseHash: parseHash,
    buildPermalink: buildPermalink,
    syncHash: syncHash,
    copyText: copyTextToClipboard,
    showToast: showToast,
    isPinned: isPinned,
    pinItem: pinItem,
    togglePin: togglePin
  };
})(window);
