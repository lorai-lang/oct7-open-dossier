/* ==========================================================================
   models-renderer.js — CAD-Grade Trilingual SVG & Visual Renderers
   Zero emojis, crisp structural hairlines, dynamic AR/HE/EN labels via UI_STRINGS
   Exposes window.ModelsRenderer
   ========================================================================== */

(function (global) {
  'use strict';

  function esc(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function txt(ui, key, fallback) {
    if (ui && typeof ui[key] === 'string' && ui[key].length > 0) return ui[key];
    return fallback || key;
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  /* De-collide dynamic SVG pins so two markers never stack on top of each other */
  function decollidePoints(points, minDist, bounds) {
    var placed = [];
    for (var i = 0; i < points.length; i++) {
      var p = { x: points[i].x, y: points[i].y, item: points[i].item, index: points[i].index };
      var tries = 0;
      while (tries < 24) {
        var overlap = false;
        for (var j = 0; j < placed.length; j++) {
          var dx = p.x - placed[j].x;
          var dy = p.y - placed[j].y;
          if (Math.hypot(dx, dy) < minDist) {
            overlap = true;
            break;
          }
        }
        if (!overlap) break;
        var angle = (tries * 47) * (Math.PI / 180);
        var radius = minDist * (0.75 + Math.floor(tries / 6) * 0.55);
        p.x = clamp(points[i].x + Math.cos(angle) * radius, bounds.minX, bounds.maxX);
        p.y = clamp(points[i].y + Math.sin(angle) * radius, bounds.minY, bounds.maxY);
        tries++;
      }
      placed.push(p);
    }
    return placed;
  }

  function normalizeCoord(val, minIn, maxIn, minOut, maxOut) {
    if (typeof val !== 'number' || !isFinite(val)) return (minOut + maxOut) / 2;
    if (maxIn <= minIn) return (minOut + maxOut) / 2;
    var ratio = (val - minIn) / (maxIn - minIn);
    return minOut + ratio * (maxOut - minOut);
  }

  /* Pill-backed SVG text label so typography stays legible over CAD gridlines */
  function svgPillLabel(x, y, text, opts) {
    opts = opts || {};
    var str = String(text || '');
    var fontSize = opts.fontSize || 11;
    var charW = opts.charWidth || (fontSize * 0.62);
    var padX = opts.padX || 10;
    var w = Math.max(opts.minWidth || 54, Math.min(opts.maxWidth || 260, Math.round(str.length * charW + padX * 2)));
    var h = opts.height || (fontSize + 10);
    var anchor = opts.anchor || 'middle';
    var rectX = anchor === 'start' ? x : (anchor === 'end' ? x - w : x - w / 2);
    var textX = rectX + w / 2;
    var fill = opts.bg || 'var(--svg-pill-bg, rgba(21,20,18,0.94))';
    var stroke = opts.stroke || 'var(--svg-stroke, #57524a)';
    var textFill = opts.color || 'var(--svg-text, #e8e4dd)';
    var weight = opts.weight || '600';

    return (
      '<g pointer-events="none">' +
        '<rect x="' + rectX.toFixed(1) + '" y="' + (y - h / 2).toFixed(1) + '" width="' + w + '" height="' + h + '" rx="3" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>' +
        '<text x="' + textX.toFixed(1) + '" y="' + (y + fontSize * 0.34).toFixed(1) + '" text-anchor="middle" unicode-bidi="plaintext" fill="' + textFill + '" font-size="' + fontSize + '" font-weight="' + weight + '">' + esc(str) + '</text>' +
      '</g>'
    );
  }

  /* ========================================================================
     MODEL 1: IRON WALL ISOMETRIC / CROSS-SECTION CUTAWAY (960 x 540)
     ======================================================================== */
  function anchorIronWallHotspot(h, index, total, allHotspots) {
    var key = ((h.id || '') + ' ' + (h.label || '') + ' ' + (h.layer || '')).toLowerCase();
    if (/slurry|subterranean|underground|seismic|acoustic|tunnel|جدار خرساني|تحت الأرض|תת-קרקע/.test(key)) {
      if (/seismic|acoustic|sensor|حساس|חייש/.test(key)) return { x: 400, y: 455 };
      return { x: 400, y: 392 };
    }
    if (/ara|buffer|عازل|300|100|חיץ|גישה/.test(key)) return { x: 218, y: 316 };
    if (/magal|fiber|fence|smart_fence|smart-fence|سياج|גדר/.test(key)) return { x: 400, y: 266 };
    if (/hoover|patrol|road|طريق|دوري|הובר|סיור/.test(key)) return { x: 500, y: 314 };
    if (/roeh|yoreh|pillbox|turret|سلاح|برج رشاش|רואה/.test(key)) return { x: 602, y: 256 };
    if (/controp|camera|optic|mast|414|بصري|كاميرا|תצפית|אופט/.test(key)) return { x: 695, y: 158 };
    if (/elm|radar|2112|رادار|מכ״ם/.test(key)) return { x: 800, y: 248 };
    if (/skystar|aerostat|balloon|منطاد|בלון/.test(key)) return { x: 816, y: 86 };
    if (/dji|drone|breach|cut|explosive|مسير|اختراق|כטב״ם|פריצ/.test(key)) {
      if (/drone|dji|مسير|רחפן/.test(key)) return { x: 604, y: 190 };
      return { x: 400, y: 298 };
    }

    // Fallback: normalize provided x/y into safe viewport bounds
    var xs = allHotspots.map(function (item) { return Number(item.x) || 0; });
    var ys = allHotspots.map(function (item) { return Number(item.y) || 0; });
    var maxX = Math.max.apply(null, xs.concat([100]));
    var maxY = Math.max.apply(null, ys.concat([100]));
    var nx = normalizeCoord(Number(h.x), 0, maxX <= 100 ? 100 : Math.max(maxX, 840), 90, 880);
    var ny = normalizeCoord(Number(h.y), 0, maxY <= 100 ? 100 : Math.max(maxY, 500), 72, 480);
    return { x: nx, y: ny };
  }

  function renderIronWallModel(model, options, ui) {
    var layers = options.layers || { subterranean: true, surface: true, optics: true, air: true };
    var overlay = options.overlay || 'design2021'; // 'design2021' | 'march2018' | 'oct7'
    var selectedId = options.selectedId || null;
    var hotspots = Array.isArray(model && model.hotspots) ? model.hotspots : [];

    var svg = [];
    svg.push('<svg class="observatory-svg" direction="ltr" viewBox="0 0 960 554" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(model && model.title || txt(ui, 'model_iron_wall')) + '">');
    svg.push('<defs>');
    svg.push('<pattern id="cadGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--svg-grid, rgba(163,158,150,0.12))" stroke-width="0.8"/></pattern>');
    svg.push('<pattern id="concreteHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--svg-stroke, #57524a)" stroke-width="1.5"/></pattern>');
    svg.push('<pattern id="araHatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="10" stroke="rgba(217,119,6,0.28)" stroke-width="1.2"/></pattern>');
    svg.push('<linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--svg-sky-top, #11100e)"/><stop offset="100%" stop-color="var(--svg-sky-bot, #1a1815)"/></linearGradient>');
    svg.push('<linearGradient id="earthGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--svg-earth-top, #211e1a)"/><stop offset="50%" stop-color="var(--svg-earth-mid, #1a1815)"/><stop offset="100%" stop-color="var(--svg-earth-bot, #13110f)"/></linearGradient>');
    svg.push('</defs>');

    // Backdrop & CAD grid
    svg.push('<rect x="0" y="0" width="960" height="328" fill="url(#skyGrad)"/>');
    svg.push('<rect x="0" y="328" width="960" height="226" fill="url(#earthGrad)"/>');
    svg.push('<rect x="0" y="0" width="960" height="554" fill="url(#cadGrid)"/>');

    // Elevation axis (Left margin CAD rule)
    svg.push('<g stroke="var(--svg-stroke-muted, #403c36)" stroke-width="1">');
    svg.push('<line x1="48" y1="45" x2="48" y2="510"/>');
    var elevMarks = [
      { y: 78, lbl: '+150m' },
      { y: 162, lbl: '+25m' },
      { y: 245, lbl: '+6m' },
      { y: 328, lbl: '0m' },
      { y: 416, lbl: '-25m' },
      { y: 492, lbl: '-45m' }
    ];
    for (var em = 0; em < elevMarks.length; em++) {
      svg.push('<line x1="43" y1="' + elevMarks[em].y + '" x2="53" y2="' + elevMarks[em].y + '"/>');
      svg.push('<text x="40" y="' + (elevMarks[em].y + 3) + '" text-anchor="end" fill="var(--svg-text-muted, #989289)" font-size="9.5" class="mono">' + elevMarks[em].lbl + '</text>');
    }
    svg.push('</g>');

    // Horizon line
    svg.push('<line x1="54" y1="328" x2="940" y2="328" stroke="var(--svg-stroke, #57524a)" stroke-width="1.5"/>');

    // Side Orientation Headers
    svg.push(svgPillLabel(190, 34, txt(ui, 'svg_gaza_side'), { stroke: 'var(--svg-stroke, #57524a)', color: 'var(--svg-text, #e8e4dd)', fontSize: 11.5 }));
    svg.push(svgPillLabel(710, 34, txt(ui, 'svg_israel_side'), { stroke: 'var(--svg-stroke, #57524a)', color: 'var(--svg-text, #e8e4dd)', fontSize: 11.5 }));
    svg.push('<line x1="400" y1="18" x2="400" y2="52" stroke="var(--c-investigative, #38bdf8)" stroke-dasharray="3 3" stroke-width="1"/>');

    // ---- LAYER 1: SUBTERRANEAN ----
    if (layers.subterranean) {
      svg.push('<g class="layer-subterranean">');
      // Groundwater table
      svg.push('<line x1="56" y1="418" x2="938" y2="418" stroke="var(--c-investigative, #38bdf8)" stroke-width="1.2" stroke-dasharray="7 5" opacity="0.72"/>');
      svg.push('<rect x="56" y="418" width="882" height="106" fill="rgba(56,189,248,0.06)"/>');
      svg.push(svgPillLabel(185, 434, txt(ui, 'svg_groundwater'), { stroke: 'var(--svg-sea-stroke, #2a4c6b)', color: 'var(--svg-invest-txt, #7dd3fc)', fontSize: 10 }));

      // Blocked Gaza tunnel illustration showing 100% subterranean hold
      svg.push('<path d="M 90 456 Q 210 452 372 456 L 372 474 Q 210 470 90 474 Z" fill="var(--svg-bg, #11100e)" stroke="var(--svg-stroke, #57524a)" stroke-width="1.2" stroke-dasharray="4 3"/>');
      svg.push('<line x1="376" y1="444" x2="376" y2="486" stroke="var(--c-official, #10b981)" stroke-width="2.5"/>');

      // Deep Reinforced Concrete Slurry Wall
      svg.push('<rect x="382" y="328" width="36" height="176" fill="var(--svg-surface, #25221e)" stroke="var(--svg-stroke, #57524a)" stroke-width="1.5"/>');
      svg.push('<rect x="382" y="328" width="36" height="176" fill="url(#concreteHatch)" opacity="0.65"/>');

      // Embedded Seismic / Acoustic Sensors along slurry wall (always emerald — held on Oct 7)
      var sensorYs = [355, 385, 415, 445, 475];
      for (var sy = 0; sy < sensorYs.length; sy++) {
        svg.push('<circle cx="400" cy="' + sensorYs[sy] + '" r="4" fill="var(--c-official, #10b981)" stroke="var(--svg-bg, #11100e)" stroke-width="1.2"/>');
        svg.push('<circle cx="400" cy="' + sensorYs[sy] + '" r="8.5" fill="none" stroke="var(--c-official, #10b981)" stroke-width="0.8" opacity="0.5"/>');
      }
      svg.push(svgPillLabel(590, 466, txt(ui, 'svg_slurry_wall'), { stroke: 'var(--c-official, #10b981)', color: 'var(--svg-official-txt, #6ee7b7)', fontSize: 10.5 }));
      svg.push('<line x1="420" y1="466" x2="465" y2="466" stroke="var(--c-official, #10b981)" stroke-width="1" stroke-dasharray="3 2"/>');
      svg.push('</g>');
    }

    // ---- LAYER 2: SURFACE FENCE & BUFFER ZONE ----
    if (layers.surface) {
      svg.push('<g class="layer-surface">');
      // Gaza ARA Buffer Zone (300m / 100m) — label placed cleanly above with 35px clearance from hotspot pin (1)
      svg.push('<rect x="92" y="314" width="290" height="14" fill="url(#araHatch)" stroke="rgba(245,158,11,0.55)" stroke-width="1"/>');
      svg.push('<line x1="280" y1="274" x2="280" y2="328" stroke="var(--c-disputed, #f59e0b)" stroke-dasharray="3 3" stroke-width="1"/>');
      svg.push('<line x1="92" y1="274" x2="92" y2="328" stroke="var(--c-disputed, #f59e0b)" stroke-dasharray="3 3" stroke-width="1"/>');
      svg.push(svgPillLabel(218, 258, txt(ui, 'svg_ara_zone'), { stroke: 'var(--c-disputed, #f59e0b)', color: 'var(--svg-amber-txt, #fde68a)', fontSize: 10 }));

      // 6m Galvanized Steel Smart Fence
      if (overlay === 'oct7') {
        // Breached fence sections
        svg.push('<rect x="394" y="236" width="12" height="44" fill="var(--svg-surface-alt, #2e2a25)" stroke="var(--svg-stroke, #94a3b8)" stroke-width="1.3"/>');
        svg.push('<path d="M 390 282 L 412 292 L 388 308 L 414 324" fill="none" stroke="var(--c-alert, #ef4444)" stroke-width="2.2"/>');
        // Explosive breach burst
        svg.push('<circle cx="400" cy="304" r="17" fill="rgba(239,68,68,0.22)" stroke="var(--c-alert, #ef4444)" stroke-width="1.6" stroke-dasharray="4 3"/>');
        svg.push('<path d="M 355 308 L 460 308" stroke="var(--c-alert, #ef4444)" stroke-width="2.2" stroke-dasharray="6 4"/>');
        svg.push('<polygon points="462,308 452,303 452,313" fill="var(--c-alert, #ef4444)"/>');
      } else {
        svg.push('<rect x="394" y="236" width="12" height="92" fill="var(--svg-surface-alt, #2e2a25)" stroke="var(--svg-text-sec, #cbd5e1)" stroke-width="1.4"/>');
        // Fence mesh & Magal fiber trace
        for (var fy = 244; fy <= 320; fy += 12) {
          svg.push('<line x1="394" y1="' + fy + '" x2="406" y2="' + (fy + 6) + '" stroke="var(--svg-stroke, #64748b)" stroke-width="0.9"/>');
        }
        svg.push('<line x1="400" y1="238" x2="400" y2="326" stroke="var(--c-investigative, #38bdf8)" stroke-width="1.4" stroke-dasharray="4 3"/>');
        // Concertina wire crown
        svg.push('<ellipse cx="400" cy="231" rx="11" ry="6" fill="none" stroke="var(--svg-text-sec, #94a3b8)" stroke-width="1.2"/>');
      }
      svg.push(svgPillLabel(286, 210, txt(ui, 'svg_smart_fence'), { stroke: overlay === 'oct7' ? 'var(--c-alert, #ef4444)' : 'var(--c-investigative, #38bdf8)', color: overlay === 'oct7' ? 'var(--svg-alert-txt, #fecaca)' : 'var(--svg-text, #e8e4dd)', fontSize: 10 }));

      // Hoover Patrol Road
      svg.push('<rect x="448" y="321" width="96" height="7" fill="var(--svg-surface-alt, #334155)" stroke="var(--svg-stroke, #64748b)" stroke-width="1"/>');
      svg.push('<line x1="454" y1="324.5" x2="538" y2="324.5" stroke="var(--svg-text-sec, #cbd5e1)" stroke-dasharray="8 6" stroke-width="1"/>');
      svg.push(svgPillLabel(500, 356, txt(ui, 'svg_hoover_road'), { stroke: 'var(--svg-stroke, #57524a)', color: 'var(--svg-text, #e8e4dd)', fontSize: 10 }));
      svg.push('</g>');
    }

    // ---- LAYER 3: TOWERS, OPTICS & RADAR ----
    if (layers.optics) {
      svg.push('<g class="layer-optics">');
      // Pillbox Bunker + Roeh-Yoreh Remote Turret
      svg.push('<polygon points="572,328 578,274 626,274 632,328" fill="var(--svg-surface, #25221e)" stroke="var(--svg-stroke, #64748b)" stroke-width="1.4"/>');
      svg.push('<rect x="588" y="288" width="28" height="9" fill="var(--svg-bg, #11100e)" stroke="var(--svg-stroke-muted, #475569)" stroke-width="1"/>');
      // Remote turret mount
      svg.push('<rect x="593" y="256" width="18" height="18" rx="2" fill="var(--svg-surface-alt, #334155)" stroke="var(--svg-stroke, #94a3b8)" stroke-width="1.2"/>');
      svg.push('<line x1="593" y1="262" x2="564" y2="262" stroke="var(--svg-text, #cbd5e1)" stroke-width="2.4"/>');
      if (overlay !== 'oct7') {
        svg.push('<polygon points="564,262 390,224 390,300" fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.34)" stroke-width="0.9" stroke-dasharray="4 4"/>');
      }

      // Controp EO/IR Mast
      svg.push('<line x1="695" y1="152" x2="695" y2="328" stroke="var(--svg-stroke, #94a3b8)" stroke-width="3"/>');
      svg.push('<line x1="686" y1="328" x2="695" y2="178" stroke="var(--svg-stroke-muted, #475569)" stroke-width="1"/>');
      svg.push('<line x1="704" y1="328" x2="695" y2="178" stroke="var(--svg-stroke-muted, #475569)" stroke-width="1"/>');
      svg.push('<rect x="684" y="142" width="22" height="14" rx="2" fill="var(--svg-surface, #25221e)" stroke="var(--c-investigative, #38bdf8)" stroke-width="1.4"/>');
      if (overlay !== 'oct7') {
        svg.push('<polygon points="684,149 235,280 235,326" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.36)" stroke-width="1" stroke-dasharray="5 4"/>');
      } else {
        svg.push('<line x1="680" y1="138" x2="710" y2="162" stroke="var(--c-alert, #ef4444)" stroke-width="2.5"/>');
        svg.push('<line x1="710" y1="138" x2="680" y2="162" stroke="var(--c-alert, #ef4444)" stroke-width="2.5"/>');
      }

      // ELM-2112 Ground Radar Mast
      svg.push('<line x1="800" y1="246" x2="800" y2="328" stroke="var(--svg-stroke, #64748b)" stroke-width="2.6"/>');
      svg.push('<rect x="787" y="232" width="26" height="16" rx="2" fill="var(--svg-surface, #25221e)" stroke="var(--svg-text-sec, #cbd5e1)" stroke-width="1.3"/>');
      if (overlay !== 'oct7') {
        svg.push('<path d="M 784 240 Q 748 214 748 266" fill="none" stroke="var(--c-investigative, #38bdf8)" stroke-width="1.1" opacity="0.65"/>');
        svg.push('<path d="M 784 240 Q 724 196 724 284" fill="none" stroke="var(--c-investigative, #38bdf8)" stroke-width="1" opacity="0.38"/>');
      }
      svg.push('</g>');
    }

    // ---- LAYER 4: AERIAL / SKYSTAR AEROSTAT ----
    if (layers.air) {
      svg.push('<g class="layer-air">');
      svg.push('<line x1="816" y1="104" x2="858" y2="328" stroke="var(--svg-stroke, #475569)" stroke-width="1.2" stroke-dasharray="5 4"/>');
      // Aerostat hull
      svg.push('<ellipse cx="816" cy="84" rx="44" ry="18" fill="var(--svg-surface, #25221e)" stroke="' + (overlay === 'oct7' ? 'var(--c-alert, #ef4444)' : 'var(--svg-stroke, #94a3b8)') + '" stroke-width="1.5"/>');
      svg.push('<polygon points="852,72 872,62 868,84 872,104 852,96" fill="var(--svg-surface-alt, #2e2a25)" stroke="var(--svg-stroke, #64748b)" stroke-width="1.1"/>');
      svg.push('<circle cx="806" cy="103" r="6" fill="var(--svg-bg, #11100e)" stroke="var(--c-investigative, #38bdf8)" stroke-width="1.2"/>');
      if (overlay !== 'oct7') {
        svg.push('<polygon points="806,109 190,326 490,326" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.28)" stroke-width="0.9" stroke-dasharray="6 5"/>');
      } else {
        svg.push('<line x1="794" y1="68" x2="838" y2="100" stroke="var(--c-alert, #ef4444)" stroke-width="2.4"/>');
        svg.push('<line x1="838" y1="68" x2="794" y2="100" stroke="var(--c-alert, #ef4444)" stroke-width="2.4"/>');
      }
      svg.push('</g>');
    }

    // ---- SCENARIO OVERLAY EXTRAS ----
    if (overlay === 'march2018') {
      // Sniper berms + ROE engagement arcs
      svg.push('<g class="overlay-march2018">');
      svg.push('<polygon points="462,328 485,302 522,302 544,328" fill="var(--svg-surface-alt, #2a241b)" stroke="var(--c-disputed, #f59e0b)" stroke-width="1.3"/>');
      svg.push('<line x1="485" y1="305" x2="215" y2="322" stroke="var(--c-disputed, #f59e0b)" stroke-width="1.5" stroke-dasharray="6 4"/>');
      svg.push('<line x1="485" y1="305" x2="295" y2="324" stroke="var(--c-disputed, #f59e0b)" stroke-width="1.5" stroke-dasharray="6 4"/>');
      // Smoke / Tire screen near Gaza edge
      svg.push('<circle cx="155" cy="306" r="14" fill="rgba(148,163,184,0.18)" stroke="var(--svg-stroke, #64748b)" stroke-dasharray="3 3"/>');
      svg.push('<circle cx="176" cy="296" r="18" fill="rgba(148,163,184,0.14)" stroke="var(--svg-stroke, #64748b)" stroke-dasharray="3 3"/>');
      svg.push(svgPillLabel(480, 74, txt(ui, 'overlay_march_2018'), { stroke: 'var(--c-disputed, #f59e0b)', color: 'var(--svg-amber-txt, #fde68a)', fontSize: 11 }));
      svg.push('</g>');
    } else if (overlay === 'oct7') {
      // Commercial DJI quadcopters dropping munitions on Pillbox + EO Mast
      svg.push('<g class="overlay-oct7">');
      var drones = [{ x: 602, y: 188, tx: 602, ty: 252 }, { x: 695, y: 102, tx: 695, ty: 144 }];
      for (var d = 0; d < drones.length; d++) {
        var dr = drones[d];
        svg.push('<line x1="' + (dr.x - 16) + '" y1="' + dr.y + '" x2="' + (dr.x + 16) + '" y2="' + dr.y + '" stroke="var(--c-alert, #ef4444)" stroke-width="2"/>');
        svg.push('<rect x="' + (dr.x - 6) + '" y="' + (dr.y - 4) + '" width="12" height="8" rx="2" fill="var(--c-alert, #ef4444)"/>');
        svg.push('<line x1="' + dr.x + '" y1="' + (dr.y + 6) + '" x2="' + dr.tx + '" y2="' + dr.ty + '" stroke="var(--c-alert, #ef4444)" stroke-dasharray="3 3" stroke-width="1.5"/>');
        svg.push('<circle cx="' + dr.tx + '" cy="' + dr.ty + '" r="13" fill="rgba(239,68,68,0.22)" stroke="var(--c-alert, #ef4444)" stroke-width="1.5"/>');
      }
      svg.push(svgPillLabel(480, 74, txt(ui, 'overlay_oct7_breach'), { stroke: 'var(--c-alert, #ef4444)', color: 'var(--svg-alert-txt, #fecaca)', fontSize: 11 }));
      svg.push('</g>');
    } else {
      svg.push(svgPillLabel(480, 74, txt(ui, 'overlay_design_2021'), { stroke: 'var(--c-official, #10b981)', color: 'var(--svg-official-txt, #6ee7b7)', fontSize: 11 }));
    }

    // ---- INTERACTIVE NUMBERED HOTSPOTS ----
    var visibleHotspots = [];
    for (var i = 0; i < hotspots.length; i++) {
      var h = hotspots[i];
      var lyr = h.layer || 'surface';
      var show = true;
      if (lyr === 'subterranean') show = !!layers.subterranean;
      else if (lyr === 'surface' || lyr === 'buffer') show = !!layers.surface;
      else if (lyr === 'optics') show = !!layers.optics;
      else if (lyr === 'air') show = !!layers.air;
      else if (lyr === 'breach') show = (overlay === 'oct7');
      if (show) {
        var pos = anchorIronWallHotspot(h, i, hotspots.length, hotspots);
        visibleHotspots.push({ x: pos.x, y: pos.y, item: h, index: i + 1 });
      }
    }

    var placed = decollidePoints(visibleHotspots, 34, { minX: 74, maxX: 916, minY: 62, maxY: 492 });
    var selectedCallout = null;
    for (var pIdx = 0; pIdx < placed.length; pIdx++) {
      var pt = placed[pIdx];
      var isSel = selectedId && pt.item.id === selectedId;
      var isBreach = pt.item.layer === 'breach';
      var pinColor = isBreach ? 'var(--c-alert, #ef4444)' : (isSel ? 'var(--c-investigative, #38bdf8)' : 'var(--c-official, #10b981)');
      if (overlay === 'oct7' && (pt.item.layer === 'optics' || pt.item.layer === 'surface' || pt.item.layer === 'air')) {
        pinColor = 'var(--c-alert, #ef4444)';
      }

      svg.push('<g class="svg-hotspot-pin" data-hotspot-id="' + esc(pt.item.id) + '" tabindex="0" role="button" aria-label="' + esc(pt.item.label) + '">');
      svg.push('<title>' + esc(pt.item.label) + '</title>');
      if (isSel) {
        svg.push('<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="20" fill="none" stroke="' + pinColor + '" stroke-width="1.8" stroke-dasharray="4 3"/>');
        selectedCallout = { idx: pt.index, label: pt.item.label, color: pinColor };
      }
      svg.push('<circle class="pin-core" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="13" fill="var(--svg-bg, #11100e)" stroke="' + pinColor + '" stroke-width="' + (isSel ? '2.4' : '1.8') + '"/>');
      svg.push('<text x="' + pt.x.toFixed(1) + '" y="' + (pt.y + 4).toFixed(1) + '" text-anchor="middle" fill="var(--svg-text, #e8e4dd)" font-size="11" font-weight="700" class="mono">' + pt.index + '</text>');
      svg.push('</g>');
    }

    // Dedicated Safe-Band CAD Callout Footer (zero collision with masts or pins)
    if (selectedCallout) {
      svg.push('<g pointer-events="none">');
      svg.push('<rect x="56" y="514" width="884" height="30" rx="4" fill="var(--svg-surface, #1e1c19)" stroke="' + selectedCallout.color + '" stroke-width="1.2"/>');
      svg.push('<text x="498" y="533" text-anchor="middle" unicode-bidi="plaintext" fill="var(--svg-text, #e8e4dd)" font-size="11.2" font-weight="700">[#' + selectedCallout.idx + '] ' + esc(selectedCallout.label) + '</text>');
      svg.push('</g>');
    }

    svg.push('</svg>');
    return svg.join('');
  }

  /* ========================================================================
     MODEL 2: 5-TIER MULTI-DOMAIN DEFENSE DOME (960 x 540)
     ======================================================================== */
  function renderDefenseDomeModel(model, options, ui) {
    var tiers = Array.isArray(model && model.tiers) ? model.tiers.slice() : [];
    tiers.sort(function (a, b) { return (Number(b.tier_num) || 0) - (Number(a.tier_num) || 0); });
    var selectedId = options.selectedId || (tiers[0] && tiers[0].id) || null;
    var selectedHotspotId = options.selectedHotspotId || null;
    var isAfter = options.diagramState === 'after';
    var hotspots = Array.isArray(model && model.hotspots) ? model.hotspots : [];

    var svg = [];
    svg.push('<svg class="observatory-svg" direction="ltr" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(model && model.title || txt(ui, 'model_defense_dome')) + '">');
    svg.push('<defs>');
    svg.push('<pattern id="domeGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--svg-grid, rgba(163,158,150,0.12))" stroke-width="0.8"/></pattern>');
    svg.push('</defs>');
    svg.push('<rect x="0" y="0" width="960" height="540" fill="var(--svg-bg, #11100e)"/>');
    svg.push('<rect x="0" y="0" width="960" height="540" fill="url(#domeGrid)"/>');

    // Diagram state pill (Before 06:29 Design vs After 06:29 Collapse)
    if (isAfter) {
      svg.push(svgPillLabel(204, 24, 'POST-06:29: OPTICS BLINDED · C4I SEVERED · 2-4H CELL OUTAGE', {
        stroke: 'var(--c-alert, #ef4444)', color: 'var(--svg-alert-txt, #fecaca)', fontSize: 9.2, height: 20, maxWidth: 380
      }));
    } else {
      svg.push(svgPillLabel(158, 24, 'PRE-06:29: 5-TIER DESIGN ARCHITECTURE', {
        stroke: 'var(--c-official, #10b981)', color: 'var(--svg-official-txt, #6ee7b7)', fontSize: 9.5, height: 20, maxWidth: 300
      }));
    }

    // Concentric dome geometry for Tiers 5, 4, 3 above horizon (y=360) + Maritime (Tier 2) + Subterranean (Tier 1)
    // Center of upper dome arcs at (480, 360)
    var tierGeometry = {
      5: { type: 'arc', rOuter: 332, rInner: 248, labelY: 74 },
      4: { type: 'arc', rOuter: 246, rInner: 162, labelY: 160 },
      3: { type: 'arc', rOuter: 160, rInner: 0, labelY: 274 },
      2: { type: 'band', y: 368, h: 72 },
      1: { type: 'band', y: 446, h: 72 }
    };

    var cx = 480;
    var cy = 360;

    function domeBandPath(rOut, rIn) {
      var xOutL = cx - rOut;
      var xOutR = cx + rOut;
      if (rIn <= 0) {
        return 'M ' + xOutL + ' ' + cy + ' A ' + rOut + ' ' + rOut + ' 0 0 1 ' + xOutR + ' ' + cy + ' Z';
      }
      var xInL = cx - rIn;
      var xInR = cx + rIn;
      return (
        'M ' + xOutL + ' ' + cy +
        ' A ' + rOut + ' ' + rOut + ' 0 0 1 ' + xOutR + ' ' + cy +
        ' L ' + xInR + ' ' + cy +
        ' A ' + rIn + ' ' + rIn + ' 0 0 0 ' + xInL + ' ' + cy + ' Z'
      );
    }

    for (var i = 0; i < tiers.length; i++) {
      var tier = tiers[i];
      var num = Number(tier.tier_num) || (5 - i);
      var geom = tierGeometry[num] || tierGeometry[3];
      var color = tier.color || '#38bdf8';
      var isDegradedTier = isAfter && (num === 3 || num === 4 || num === 2);
      var strokeCol = isDegradedTier ? 'var(--c-alert, #ef4444)' : color;
      var isSel = selectedId === tier.id;
      var sysCount = Array.isArray(tier.systems) ? tier.systems.length : 0;

      svg.push('<g class="svg-clickable" data-tier-id="' + esc(tier.id) + '" tabindex="0" role="button" aria-label="' + esc(tier.name) + '">');
      if (geom.type === 'arc') {
        svg.push(
          '<path d="' + domeBandPath(geom.rOuter, geom.rInner) + '" ' +
          'fill="' + strokeCol + '" fill-opacity="' + (isSel ? '0.22' : (isDegradedTier ? '0.14' : '0.08')) + '" ' +
          'stroke="' + strokeCol + '" stroke-width="' + (isSel ? '2.4' : '1.4') + '"' + (isDegradedTier ? ' stroke-dasharray="7 4"' : '') + ' stroke-opacity="' + (isSel ? '1' : '0.78') + '"/>'
        );
        // Clean centered tier label + altitude + system count
        svg.push(svgPillLabel(cx, geom.labelY, '[T' + num + '] ' + tier.name + ' (' + sysCount + ')' + (isDegradedTier ? ' [X]' : ''), {
          stroke: isSel ? strokeCol : (isDegradedTier ? 'var(--c-alert, #ef4444)' : 'var(--svg-stroke, #57524a)'),
          color: isDegradedTier ? 'var(--svg-alert-txt, #fecaca)' : 'var(--svg-text, #e8e4dd)',
          fontSize: 11.5,
          maxWidth: 440
        }));
        svg.push(
          '<text x="' + cx + '" y="' + (geom.labelY + 23) + '" text-anchor="middle" unicode-bidi="plaintext" fill="var(--svg-text-sec, #a39e96)" font-size="10" class="mono">' +
          esc(tier.altitude_depth || '') +
          '</text>'
        );
      } else {
        var bx = 110;
        var bw = 740;
        svg.push(
          '<rect x="' + bx + '" y="' + geom.y + '" width="' + bw + '" height="' + geom.h + '" rx="4" ' +
          'fill="' + strokeCol + '" fill-opacity="' + (isSel ? '0.2' : (isDegradedTier ? '0.14' : '0.08')) + '" ' +
          'stroke="' + strokeCol + '" stroke-width="' + (isSel ? '2.4' : '1.4') + '"' + (isDegradedTier ? ' stroke-dasharray="7 4"' : '') + ' stroke-opacity="' + (isSel ? '1' : '0.78') + '"/>'
        );
        var midY = geom.y + geom.h / 2;
        svg.push(svgPillLabel(cx, midY - 10, '[T' + num + '] ' + tier.name + ' (' + sysCount + ')' + (isDegradedTier ? ' [X]' : ''), {
          stroke: isSel ? strokeCol : (isDegradedTier ? 'var(--c-alert, #ef4444)' : 'var(--svg-stroke, #57524a)'),
          color: isDegradedTier ? 'var(--svg-alert-txt, #fecaca)' : 'var(--svg-text, #e8e4dd)',
          fontSize: 11.5,
          maxWidth: 470
        }));
        svg.push(
          '<text x="' + cx + '" y="' + (midY + 17) + '" text-anchor="middle" unicode-bidi="plaintext" fill="var(--svg-text-sec, #a39e96)" font-size="10" class="mono">' +
          esc(tier.altitude_depth || '') +
          '</text>'
        );
      }
      svg.push('</g>');
    }

    // Horizon datum hairline
    svg.push('<line x1="70" y1="360" x2="890" y2="360" stroke="var(--svg-stroke, #64748b)" stroke-width="1.4" stroke-dasharray="6 4"/>');
    svg.push('<text x="88" y="353" fill="var(--svg-text-sec, #94a3b8)" font-size="9.5" class="mono">0m DATUM</text>');

    // Side technical index dots
    svg.push('<g stroke="var(--svg-stroke-muted, #403c36)" stroke-width="1">');
    svg.push('<line x1="882" y1="54" x2="882" y2="508"/>');
    svg.push('<text x="892" y="70" fill="var(--svg-text-muted, #989289)" font-size="9" class="mono">ORBIT</text>');
    svg.push('<text x="892" y="162" fill="var(--svg-text-muted, #989289)" font-size="9" class="mono">AIR</text>');
    svg.push('<text x="892" y="280" fill="var(--svg-text-muted, #989289)" font-size="9" class="mono">LAND</text>');
    svg.push('<text x="892" y="408" fill="var(--svg-text-muted, #989289)" font-size="9" class="mono">SEA</text>');
    svg.push('<text x="892" y="486" fill="var(--svg-text-muted, #989289)" font-size="9" class="mono">SUB</text>');
    svg.push('</g>');

    // Unified clickable hotspots on left rim (V7)
    if (hotspots.length > 0) {
      var hsCoords = [
        { x: 64, y: 92 },
        { x: 64, y: 184 },
        { x: 64, y: 276 },
        { x: 64, y: 404 },
        { x: 64, y: 482 }
      ];
      for (var hi = 0; hi < hotspots.length; hi++) {
        var hs = hotspots[hi];
        var hc = hsCoords[hi % hsCoords.length];
        var hLbl = hs.label || hs.title || hs.id;
        var isHSel = selectedHotspotId === hs.id;
        var hCol = isHSel ? 'var(--c-investigative, #38bdf8)' : (isAfter ? 'var(--c-alert, #ef4444)' : 'var(--c-official, #10b981)');
        svg.push('<g class="svg-clickable" data-hotspot-id="' + esc(hs.id) + '" tabindex="0" role="button" aria-label="' + esc(hLbl) + '">');
        svg.push('<title>' + esc(hLbl) + '</title>');
        if (isHSel) {
          svg.push('<circle cx="' + hc.x + '" cy="' + hc.y + '" r="18" fill="none" stroke="' + hCol + '" stroke-width="1.8" stroke-dasharray="4 3"/>');
        }
        svg.push('<circle cx="' + hc.x + '" cy="' + hc.y + '" r="12" fill="var(--svg-bg, #11100e)" stroke="' + hCol + '" stroke-width="2"/>');
        svg.push('<text x="' + hc.x + '" y="' + (hc.y + 4) + '" text-anchor="middle" fill="var(--svg-text, #e8e4dd)" font-size="10.5" font-weight="700" class="mono">H' + (hi + 1) + '</text>');
        svg.push('</g>');
      }
    }

    svg.push('</svg>');
    return svg.join('');
  }

  /* ========================================================================
     MODEL 3: ZIKIM MARITIME BARRIER & OCT 7 OVERLAY (960 x 520)
     ======================================================================== */
  function anchorZikimHotspot(h, allHotspots) {
    var key = ((h.id || '') + ' ' + (h.label || '')).toLowerCase();
    if (/foundation|seabed|أساس|قاع|קרקעית/.test(key)) return { x: 522, y: 412 };
    if (/sonar|aquashield|dsit|سونار|סונאר/.test(key)) return { x: 404, y: 342 };
    if (/breakwater|boulder|olenik|كاسر|صخر|שובר/.test(key)) return { x: 522, y: 292 };
    if (/fence|topfence|smart|6m|سياج|גדר/.test(key)) return { x: 522, y: 165 };
    if (/2226|radar|coastal|رادار|מכ״ם/.test(key)) return { x: 782, y: 146 };
    if (/916|snapir|dvora|patrol|زورق|سرب|916|סנפיר/.test(key)) return { x: 222, y: 218 };
    if (/beach|zikim|bahad|gap|شاطئ|חוף/.test(key)) return { x: 690, y: 240 };

    var xs = allHotspots.map(function (item) { return Number(item.x) || 0; });
    var ys = allHotspots.map(function (item) { return Number(item.y) || 0; });
    var maxX = Math.max.apply(null, xs.concat([100]));
    var maxY = Math.max.apply(null, ys.concat([100]));
    return {
      x: normalizeCoord(Number(h.x), 0, maxX <= 100 ? 100 : Math.max(maxX, 840), 90, 870),
      y: normalizeCoord(Number(h.y), 0, maxY <= 100 ? 100 : Math.max(maxY, 480), 80, 440)
    };
  }

  function renderZikimMaritimeModel(model, options, ui) {
    var showOct7 = !!options.showOct7;
    var selectedId = options.selectedId || null;
    var hotspots = Array.isArray(model && model.hotspots) ? model.hotspots : [];
    var ev = (model && model.oct7_event) || {};

    var svg = [];
    svg.push('<svg class="observatory-svg" direction="ltr" viewBox="0 0 960 546" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(model && model.title || txt(ui, 'model_zikim')) + '">');
    svg.push('<defs>');
    svg.push('<pattern id="seaGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--svg-grid, rgba(163,158,150,0.12))" stroke-width="0.8"/></pattern>');
    svg.push('<linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--svg-sea-top, #10202c)"/><stop offset="100%" stop-color="var(--svg-sea-bot, #0c1720)"/></linearGradient>');
    svg.push('</defs>');

    // Sky, Sea, Seabed
    svg.push('<rect x="0" y="0" width="960" height="232" fill="var(--svg-bg, #11100e)"/>');
    svg.push('<rect x="0" y="232" width="960" height="198" fill="url(#waterGrad)"/>');
    svg.push('<rect x="0" y="430" width="960" height="116" fill="var(--svg-earth-mid, #1a1815)"/>');
    svg.push('<rect x="0" y="0" width="960" height="546" fill="url(#seaGrid)" opacity="0.7"/>');

    // Sea surface line
    svg.push('<line x1="20" y1="232" x2="660" y2="232" stroke="var(--c-investigative, #38bdf8)" stroke-width="1.6"/>');
    svg.push(svgPillLabel(122, 214, txt(ui, 'svg_surface_line'), { stroke: 'var(--svg-sea-stroke, #2a4c6b)', color: 'var(--svg-sea-accent, #7dd3fc)', fontSize: 10 }));

    // Zikim Beach & Coastal Bluff (Right / East)
    svg.push('<polygon points="622,430 662,232 728,196 960,196 960,430" fill="var(--svg-surface, #25221e)" stroke="var(--svg-stroke, #57524a)" stroke-width="1.4"/>');
    svg.push(svgPillLabel(808, 250, txt(ui, 'svg_israel_side'), { stroke: 'var(--svg-stroke, #57524a)', color: 'var(--svg-text, #e8e4dd)', fontSize: 10.5 }));

    // Seabed Foundation & Boulder Breakwater (200m x 50m, Olenik)
    svg.push('<polygon points="418,430 456,204 588,204 624,430" fill="var(--svg-surface-alt, #2e2a25)" stroke="var(--svg-stroke, #64748b)" stroke-width="1.5"/>');
    // Structural rock lines inside breakwater
    svg.push('<path d="M 448 390 L 594 390 M 456 340 L 586 340 M 464 290 L 578 290 M 472 248 L 572 248" stroke="var(--svg-stroke-muted, #403c36)" stroke-width="1" stroke-dasharray="10 6"/>');
    svg.push(svgPillLabel(522, 372, txt(ui, 'svg_breakwater'), { stroke: 'var(--svg-stroke, #64748b)', color: 'var(--svg-text, #e8e4dd)', fontSize: 10 }));
    svg.push(svgPillLabel(240, 474, txt(ui, 'svg_seabed'), { stroke: 'var(--svg-stroke, #57524a)', color: 'var(--svg-text-sec, #a39e96)', fontSize: 10 }));

    // 6m Smart Fence atop Breakwater
    svg.push('<rect x="515" y="138" width="14" height="66" fill="var(--svg-surface-alt, #2e2a25)" stroke="var(--svg-text-sec, #cbd5e1)" stroke-width="1.4"/>');
    svg.push('<line x1="522" y1="140" x2="522" y2="202" stroke="var(--c-investigative, #38bdf8)" stroke-dasharray="4 3" stroke-width="1.4"/>');
    svg.push(svgPillLabel(522, 118, txt(ui, 'svg_smart_fence'), { stroke: 'var(--c-investigative, #38bdf8)', color: 'var(--svg-text, #e8e4dd)', fontSize: 10 }));

    // DSIT AquaShield Underwater Diver-Detection Sonar (static crisp CAD arcs, no looping pulse)
    svg.push('<circle cx="404" cy="342" r="9" fill="var(--svg-bg, #11100e)" stroke="var(--c-official, #10b981)" stroke-width="1.8"/>');
    svg.push('<path d="M 384 316 A 36 36 0 0 0 384 368" fill="none" stroke="var(--c-official, #10b981)" stroke-width="1.6" opacity="0.85"/>');
    svg.push('<path d="M 358 292 A 68 68 0 0 0 358 392" fill="none" stroke="var(--c-official, #10b981)" stroke-width="1.3" stroke-dasharray="6 4" opacity="0.6"/>');
    svg.push('<path d="M 326 266 A 104 104 0 0 0 326 418" fill="none" stroke="var(--c-official, #10b981)" stroke-width="1" stroke-dasharray="4 4" opacity="0.4"/>');

    // Squadron 916 / Snapir Patrol Silhouette
    svg.push('<g transform="translate(182, 214)">');
    svg.push('<polygon points="0,16 14,4 66,4 78,16" fill="var(--svg-surface, #25221e)" stroke="var(--c-investigative, #38bdf8)" stroke-width="1.4"/>');
    svg.push('<rect x="26" y="-6" width="22" height="10" fill="var(--svg-surface-alt, #334155)" stroke="var(--svg-stroke, #94a3b8)" stroke-width="1"/>');
    svg.push('<line x1="38" y1="-6" x2="38" y2="-16" stroke="var(--c-investigative, #38bdf8)" stroke-width="1.4"/>');
    svg.push('</g>');

    // ELM-2226 Coastal Radar Tower on Bluff
    svg.push('<line x1="782" y1="126" x2="782" y2="196" stroke="var(--svg-stroke, #94a3b8)" stroke-width="2.6"/>');
    svg.push('<rect x="768" y="114" width="28" height="14" rx="2" fill="var(--svg-surface, #25221e)" stroke="var(--c-investigative, #38bdf8)" stroke-width="1.4"/>');
    svg.push('<polygon points="768,121 280,192 280,232" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.32)" stroke-width="1" stroke-dasharray="5 4"/>');

    // ---- OCT 7 MARITIME EVENT OVERLAY (7 BOATS / 40h BLACKOUT) ----
    if (showOct7) {
      svg.push('<g class="zikim-oct7-overlay">');
      // 5 Intercepted boat tracks (stopped offshore)
      var interceptedY = [248, 266, 286, 304, 322];
      for (var b = 0; b < interceptedY.length; b++) {
        var bxEnd = 240 + (b % 3) * 26;
        svg.push('<path d="M 38 ' + (interceptedY[b] + 10) + ' Q 130 ' + interceptedY[b] + ' ' + bxEnd + ' ' + interceptedY[b] + '" fill="none" stroke="var(--c-disputed, #f59e0b)" stroke-width="1.7" stroke-dasharray="5 4"/>');
        svg.push('<circle cx="' + bxEnd + '" cy="' + interceptedY[b] + '" r="6" fill="var(--svg-bg, #11100e)" stroke="var(--c-disputed, #f59e0b)" stroke-width="1.5"/>');
        svg.push('<text x="' + bxEnd + '" y="' + (interceptedY[b] + 3.5) + '" text-anchor="middle" fill="var(--c-disputed, #f59e0b)" font-size="9" font-weight="700" class="mono">x</text>');
      }
      // 2 Landed boat tracks flanking breakwater onto Zikim Beach
      svg.push('<path d="M 38 192 Q 350 162 678 220" fill="none" stroke="var(--c-alert, #ef4444)" stroke-width="2.2" stroke-dasharray="7 4"/>');
      svg.push('<path d="M 38 206 Q 360 176 692 224" fill="none" stroke="var(--c-alert, #ef4444)" stroke-width="2.2" stroke-dasharray="7 4"/>');
      svg.push('<circle cx="684" cy="222" r="14" fill="none" stroke="var(--c-alert, #ef4444)" stroke-width="1.6" stroke-dasharray="4 3"/>');
      svg.push('<circle cx="684" cy="222" r="8" fill="var(--c-alert, #ef4444)" stroke="var(--svg-bg, #11100e)" stroke-width="1.5"/>');

      // Telemetry Summary Strip at Top of SVG
      var boatsTot = ev.boats_total !== undefined ? ev.boats_total : 7;
      var boatsInt = ev.boats_intercepted !== undefined ? ev.boats_intercepted : 5;
      var boatsLand = ev.boats_landed !== undefined ? ev.boats_landed : 2;
      var ops = ev.operatives_landed !== undefined ? ev.operatives_landed : 16;
      var blackout = ev.comms_blackout_hours !== undefined ? ev.comms_blackout_hours : 40;

      svg.push('<rect x="28" y="18" width="904" height="50" rx="4" fill="var(--svg-pill-bg, rgba(21,20,18,0.94))" stroke="var(--c-alert, #ef4444)" stroke-width="1.2"/>');
      var stats = [
        { x: 118, k: txt(ui, 'zikim_boats_total'), v: String(boatsTot), c: 'var(--svg-text, #e8e4dd)' },
        { x: 298, k: txt(ui, 'zikim_boats_intercepted'), v: String(boatsInt), c: 'var(--c-official, #10b981)' },
        { x: 478, k: txt(ui, 'zikim_boats_landed'), v: String(boatsLand), c: 'var(--c-alert, #ef4444)' },
        { x: 658, k: txt(ui, 'zikim_operatives'), v: String(ops), c: 'var(--c-alert, #ef4444)' },
        { x: 838, k: txt(ui, 'zikim_blackout'), v: blackout + 'h', c: 'var(--c-disputed, #f59e0b)' }
      ];
      for (var st = 0; st < stats.length; st++) {
        svg.push('<text x="' + stats[st].x + '" y="36" text-anchor="middle" unicode-bidi="plaintext" fill="var(--svg-text-sec, #a39e96)" font-size="9.5">' + esc(stats[st].k) + '</text>');
        svg.push('<text x="' + stats[st].x + '" y="56" text-anchor="middle" fill="' + stats[st].c + '" font-size="14" font-weight="700" class="mono">' + esc(stats[st].v) + '</text>');
      }
      svg.push('</g>');
    }

    // ---- INTERACTIVE HOTSPOTS ----
    var pts = hotspots.map(function (h, idx) {
      var a = anchorZikimHotspot(h, hotspots);
      return { x: a.x, y: a.y, item: h, index: idx + 1 };
    });
    var placed = decollidePoints(pts, 36, { minX: 70, maxX: 900, minY: 92, maxY: 478 });
    var zikimCallout = null;
    for (var i = 0; i < placed.length; i++) {
      var pt = placed[i];
      var isSel = selectedId && pt.item.id === selectedId;
      var col = isSel ? 'var(--c-investigative, #38bdf8)' : 'var(--c-official, #10b981)';
      svg.push('<g class="svg-hotspot-pin" data-hotspot-id="' + esc(pt.item.id) + '" tabindex="0" role="button" aria-label="' + esc(pt.item.label) + '">');
      svg.push('<title>' + esc(pt.item.label) + '</title>');
      if (isSel) {
        svg.push('<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="20" fill="none" stroke="' + col + '" stroke-width="1.8" stroke-dasharray="4 3"/>');
        zikimCallout = { idx: pt.index, label: pt.item.label, color: col };
      }
      svg.push('<circle class="pin-core" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="13" fill="var(--svg-bg, #11100e)" stroke="' + col + '" stroke-width="' + (isSel ? '2.4' : '1.8') + '"/>');
      svg.push('<text x="' + pt.x.toFixed(1) + '" y="' + (pt.y + 4).toFixed(1) + '" text-anchor="middle" fill="var(--svg-text, #e8e4dd)" font-size="11" font-weight="700" class="mono">' + pt.index + '</text>');
      svg.push('</g>');
    }

    if (zikimCallout) {
      svg.push('<g pointer-events="none">');
      svg.push('<rect x="28" y="508" width="904" height="28" rx="4" fill="var(--svg-surface, #1e1c19)" stroke="' + zikimCallout.color + '" stroke-width="1.2"/>');
      svg.push('<text x="480" y="526" text-anchor="middle" unicode-bidi="plaintext" fill="var(--svg-text, #e8e4dd)" font-size="11" font-weight="700">[#' + zikimCallout.idx + '] ' + esc(zikimCallout.label) + '</text>');
      svg.push('</g>');
    }

    svg.push('</svg>');
    return svg.join('');
  }

  /* ========================================================================
     MODEL 4: C4I SIGNAL CHAIN & SINGLE POINTS OF FAILURE (960 x 490)
     ======================================================================== */
  function layoutC4iNodes(nodes, links) {
    // Topological layering from links; falls back to sequential distribution if cyclic/disconnected
    var depthMap = {};
    var nodeIds = {};
    for (var i = 0; i < nodes.length; i++) {
      depthMap[nodes[i].id] = 0;
      nodeIds[nodes[i].id] = true;
    }
    for (var pass = 0; pass < nodes.length; pass++) {
      var changed = false;
      for (var l = 0; l < links.length; l++) {
        var u = links[l].from;
        var v = links[l].to;
        if (nodeIds[u] && nodeIds[v] && depthMap[v] < depthMap[u] + 1) {
          depthMap[v] = Math.min(nodes.length - 1, depthMap[u] + 1);
          changed = true;
        }
      }
      if (!changed) break;
    }

    var cols = {};
    var maxCol = 0;
    for (var n = 0; n < nodes.length; n++) {
      var d = depthMap[nodes[n].id] || 0;
      if (!cols[d]) cols[d] = [];
      cols[d].push(nodes[n]);
      if (d > maxCol) maxCol = d;
    }

    // If links didn't differentiate columns, distribute across 4 columns
    if (maxCol === 0 && nodes.length > 2) {
      cols = {};
      maxCol = Math.min(4, nodes.length - 1);
      for (var k = 0; k < nodes.length; k++) {
        var c = Math.min(maxCol, Math.floor((k / nodes.length) * (maxCol + 1)));
        if (!cols[c]) cols[c] = [];
        cols[c].push(nodes[k]);
      }
    }

    var colKeys = Object.keys(cols).map(Number).sort(function (a, b) { return a - b; });
    var colCount = colKeys.length || 1;
    var boxW = colCount >= 5 ? 158 : 178;
    var boxH = 92;
    var leftMargin = 24 + boxW / 2;
    var rightMargin = 1040 - 24 - boxW / 2;
    var posMap = {};

    for (var ci = 0; ci < colKeys.length; ci++) {
      var colNodes = cols[colKeys[ci]];
      var x = colCount === 1 ? 520 : leftMargin + (ci / (colCount - 1)) * (rightMargin - leftMargin);
      var rows = colNodes.length;
      var topY = 92;
      var botY = 452;
      for (var ri = 0; ri < rows; ri++) {
        var y = rows === 1 ? (topY + botY) / 2 : topY + ((ri + 0.5) / rows) * (botY - topY);
        posMap[colNodes[ri].id] = { x: x, y: y, w: boxW, h: boxH, node: colNodes[ri] };
      }
    }
    return posMap;
  }

  function truncateSvgText(str, maxChars) {
    var s = String(str || '');
    if (s.length <= maxChars) return s;
    return s.slice(0, maxChars - 1) + '...';
  }

  function wrapSvgTwoLines(str, maxPerLine) {
    var s = String(str || '').trim();
    if (s.length <= maxPerLine) return [s];
    var cut = s.lastIndexOf(' ', maxPerLine);
    if (cut < 5) cut = maxPerLine;
    var line1 = s.slice(0, cut).trim();
    var line2 = truncateSvgText(s.slice(cut).trim(), maxPerLine);
    return [line1, line2];
  }

  function renderC4iChainModel(model, options, ui) {
    var blinded = options.diagramState ? (options.diagramState === 'after') : !!options.blinded;
    var selectedId = options.selectedId || null;
    var selectedLinkIdx = typeof options.selectedLinkIdx === 'number' ? options.selectedLinkIdx : null;
    var nodes = Array.isArray(model && model.nodes) ? model.nodes : [];
    var links = Array.isArray(model && model.links) ? model.links : [];

    var posMap = layoutC4iNodes(nodes, links);
    var activeCount = 0;
    var severedCount = 0;
    var affectedNodeIds = {};

    for (var li = 0; li < links.length; li++) {
      var lk = links[li];
      if (blinded && lk.fails_on_blinding) {
        severedCount++;
        affectedNodeIds[lk.from] = true;
        affectedNodeIds[lk.to] = true;
      } else {
        activeCount++;
      }
    }

    var svg = [];
    svg.push('<svg class="observatory-svg" direction="ltr" viewBox="0 0 1040 546" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(model && model.title || txt(ui, 'model_c4i')) + '">');
    svg.push('<defs>');
    svg.push('<pattern id="c4iGrid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="var(--svg-grid, rgba(163,158,150,0.12))" stroke-width="0.8"/></pattern>');
    svg.push('<marker id="arrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="var(--c-official, #10b981)"/></marker>');
    svg.push('<marker id="arrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="var(--c-alert, #ef4444)"/></marker>');
    svg.push('</defs>');

    svg.push('<rect x="0" y="0" width="1040" height="546" fill="var(--svg-bg, #11100e)"/>');
    svg.push('<rect x="0" y="0" width="1040" height="546" fill="url(#c4iGrid)"/>');

    // Top Status Strip (explicit direction="ltr" anchors strictly inset inside banner rect)
    var statusColor = blinded ? 'var(--c-alert, #ef4444)' : 'var(--c-official, #10b981)';
    var statusText = blinded ? txt(ui, 'c4i_blinded') : txt(ui, 'c4i_nominal');
    svg.push('<rect x="20" y="14" width="1000" height="38" rx="4" fill="var(--svg-surface, #1e1c19)" stroke="' + statusColor + '" stroke-width="1.2"/>');
    svg.push('<rect x="34" y="29" width="8" height="8" rx="1" fill="' + statusColor + '"/>');
    svg.push('<text x="54" y="37" text-anchor="start" unicode-bidi="plaintext" fill="var(--svg-text, #e8e4dd)" font-size="11.5" font-weight="700">' + esc(statusText) + '</text>');
    svg.push('<text x="1002" y="37" text-anchor="end" unicode-bidi="plaintext" fill="var(--svg-text-sec, #a39e96)" font-size="10.5" class="mono">' +
      esc(txt(ui, 'svg_signal_active')) + ': ' + activeCount + '  |  ' +
      esc(txt(ui, 'svg_signal_severed')) + ': ' + severedCount +
    '</text>');

    // ---- RENDER LINKS FIRST ----
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var a = posMap[link.from];
      var b = posMap[link.to];
      if (!a || !b) continue;

      var isSevered = blinded && !!link.fails_on_blinding;
      var x1, y1, x2, y2;
      if (Math.abs(a.x - b.x) < 10) {
        x1 = a.x;
        y1 = a.y < b.y ? a.y + a.h / 2 : a.y - a.h / 2;
        x2 = b.x;
        y2 = a.y < b.y ? b.y - b.h / 2 : b.y + b.h / 2;
      } else if (a.x < b.x) {
        x1 = a.x + a.w / 2;
        y1 = a.y;
        x2 = b.x - b.w / 2;
        y2 = b.y;
      } else {
        x1 = a.x - a.w / 2;
        y1 = a.y;
        x2 = b.x + b.w / 2;
        y2 = b.y;
      }

      var mx = (x1 + x2) / 2;
      var my = (y1 + y2) / 2;
      var pathD = 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' C ' + mx.toFixed(1) + ' ' + y1.toFixed(1) + ', ' + mx.toFixed(1) + ' ' + y2.toFixed(1) + ', ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
      var isLinkSel = selectedLinkIdx === i;

      svg.push('<g class="svg-clickable" data-c4i-link="' + i + '" role="button" tabindex="0" aria-label="' + esc(link.medium || '') + '">');
      svg.push('<title>' + esc((link.medium || '') + (link.mechanism ? ' — ' + link.mechanism : '')) + '</title>');
      svg.push('<path d="' + pathD + '" fill="none" stroke="transparent" stroke-width="14"/>');

      if (isSevered) {
        svg.push('<path d="' + pathD + '" fill="none" stroke="var(--c-alert, #ef4444)" stroke-width="' + (isLinkSel ? '3' : '2') + '" stroke-dasharray="5 5" marker-end="url(#arrowRed)" opacity="0.88"/>');
        // Severance X badge at midpoint (r=10 cleanly inside ~52px corridor)
        svg.push('<circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="10" fill="var(--svg-bg, #11100e)" stroke="var(--c-alert, #ef4444)" stroke-width="2"/>');
        svg.push('<line x1="' + (mx - 4).toFixed(1) + '" y1="' + (my - 4).toFixed(1) + '" x2="' + (mx + 4).toFixed(1) + '" y2="' + (my + 4).toFixed(1) + '" stroke="var(--c-alert, #ef4444)" stroke-width="2"/>');
        svg.push('<line x1="' + (mx + 4).toFixed(1) + '" y1="' + (my - 4).toFixed(1) + '" x2="' + (mx - 4).toFixed(1) + '" y2="' + (my + 4).toFixed(1) + '" stroke="var(--c-alert, #ef4444)" stroke-width="2"/>');
      } else {
        svg.push('<path d="' + pathD + '" fill="none" stroke="var(--c-official, #10b981)" stroke-width="' + (isLinkSel ? '3' : '1.6') + '" opacity="0.35"/>');
        svg.push('<path d="' + pathD + '" fill="none" stroke="var(--c-official, #10b981)" stroke-width="2.2" stroke-dasharray="9 7" marker-end="url(#arrowGreen)"/>');
      }
      svg.push('</g>');
    }

    // ---- RENDER NODES ----
    for (var ni = 0; ni < nodes.length; ni++) {
      var node = nodes[ni];
      var box = posMap[node.id];
      if (!box) continue;
      var rx = box.x - box.w / 2;
      var ry = box.y - box.h / 2;
      var isSel = selectedId === node.id;
      var isDegraded = blinded && !!affectedNodeIds[node.id];
      var accent = isDegraded ? 'var(--c-alert, #ef4444)' : 'var(--c-official, #10b981)';
      var stroke = isSel ? 'var(--c-investigative, #38bdf8)' : (isDegraded ? 'var(--c-alert, #ef4444)' : 'var(--svg-stroke, #57524a)');

      svg.push('<g class="svg-clickable" data-c4i-node="' + esc(node.id) + '" role="button" tabindex="0" aria-label="' + esc(node.label) + '">');
      svg.push('<title>' + esc(node.label) + '</title>');
      svg.push('<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + box.w + '" height="' + box.h + '" rx="4" fill="' + (isSel ? 'var(--svg-surface-alt, #2e2a25)' : 'var(--svg-surface, #1e1c19)') + '" stroke="' + stroke + '" stroke-width="' + (isSel ? '2.2' : '1.3') + '"/>');
      svg.push('<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + box.w + '" height="4" rx="1" fill="' + accent + '"/>');

      // Row 1: Node ID badge on left + status marker on right
      svg.push('<rect x="' + (rx + 8).toFixed(1) + '" y="' + (ry + 9).toFixed(1) + '" width="26" height="14" rx="2" fill="var(--svg-bg, #11100e)" stroke="var(--svg-stroke-muted, #403c36)" stroke-width="0.9"/>');
      svg.push('<text x="' + (rx + 21).toFixed(1) + '" y="' + (ry + 19).toFixed(1) + '" text-anchor="middle" fill="var(--svg-text-sec, #a39e96)" font-size="9" font-weight="700" class="mono">N' + (ni + 1) + '</text>');
      svg.push('<rect x="' + (rx + box.w - 17).toFixed(1) + '" y="' + (ry + 13).toFixed(1) + '" width="7" height="7" rx="1" fill="' + accent + '"/>');

      // Row 2: Dedicated centered distance line (never touches N1 badge)
      svg.push('<text x="' + box.x.toFixed(1) + '" y="' + (ry + 35).toFixed(1) + '" text-anchor="middle" unicode-bidi="plaintext" fill="var(--svg-text-sec, #a39e96)" font-size="9" class="mono">' + esc(truncateSvgText(node.distance_from_border || '', 20)) + '</text>');

      // Row 3-4: Clean 2-line centered wrapped node title strictly inside box padding
      var titleLines = wrapSvgTwoLines(node.label || '', 19);
      if (titleLines.length > 1) {
        svg.push('<text x="' + box.x.toFixed(1) + '" y="' + (ry + 52).toFixed(1) + '" text-anchor="middle" unicode-bidi="plaintext" fill="var(--svg-text, #e8e4dd)" font-size="10.4" font-weight="700">' + esc(titleLines[0]) + '</text>');
        svg.push('<text x="' + box.x.toFixed(1) + '" y="' + (ry + 67).toFixed(1) + '" text-anchor="middle" unicode-bidi="plaintext" fill="var(--svg-text, #e8e4dd)" font-size="10.4" font-weight="700">' + esc(titleLines[1]) + '</text>');
      } else {
        svg.push('<text x="' + box.x.toFixed(1) + '" y="' + (ry + 59).toFixed(1) + '" text-anchor="middle" unicode-bidi="plaintext" fill="var(--svg-text, #e8e4dd)" font-size="10.6" font-weight="700">' + esc(titleLines[0]) + '</text>');
      }

      // Row 5: Status Footer
      var stLbl = isDegraded ? txt(ui, 'svg_signal_severed') : txt(ui, 'svg_signal_active');
      svg.push('<text x="' + box.x.toFixed(1) + '" y="' + (ry + 83).toFixed(1) + '" text-anchor="middle" unicode-bidi="plaintext" fill="' + accent + '" font-size="9.2" font-weight="600">' + esc(stLbl) + '</text>');
      svg.push('</g>');
    }

    // V7 Post-06:29 telecom outage callout + unified clickable hotspot rail
    var c4iHotspots = Array.isArray(model && model.hotspots) ? model.hotspots : [];
    var selC4iHotspotId = options.selectedHotspotId || null;
    if (blinded) {
      svg.push(svgPillLabel(628, 520, '06:29 BLINDING + 2-4 HR TELECOM GRID-BATTERY OUTAGE (BEZEQ / CELLCOM / PARTNER)', {
        stroke: 'var(--c-alert, #ef4444)', color: 'var(--svg-alert-txt, #fecaca)', fontSize: 9.0, height: 21, maxWidth: 660
      }));
    } else if (c4iHotspots.length > 0) {
      svg.push(svgPillLabel(628, 520, 'PRE-06:29 NOMINAL C4I PIPELINE — CLICK NODES, LINKS, OR HOTSPOTS', {
        stroke: 'var(--c-official, #10b981)', color: 'var(--svg-official-txt, #6ee7b7)', fontSize: 9.0, height: 21, maxWidth: 560
      }));
    }
    if (c4iHotspots.length > 0) {
      var hsStartX = 64;
      for (var chi = 0; chi < c4iHotspots.length; chi++) {
        var ch = c4iHotspots[chi];
        var chLbl = ch.label || ch.title || ch.id;
        var cxPos = hsStartX + chi * 34;
        var isChSel = selC4iHotspotId === ch.id;
        var chCol = isChSel ? 'var(--c-investigative, #38bdf8)' : (blinded ? 'var(--c-alert, #ef4444)' : 'var(--c-official, #10b981)');
        svg.push('<g class="svg-clickable" data-hotspot-id="' + esc(ch.id) + '" tabindex="0" role="button" aria-label="' + esc(chLbl) + '">');
        svg.push('<title>' + esc(chLbl) + '</title>');
        svg.push('<circle cx="' + cxPos + '" cy="520" r="11" fill="var(--svg-bg, #11100e)" stroke="' + chCol + '" stroke-width="' + (isChSel ? '2.4' : '1.6') + '"/>');
        svg.push('<text x="' + cxPos + '" y="524" text-anchor="middle" fill="var(--svg-text, #e8e4dd)" font-size="9.5" font-weight="700" class="mono">H' + (chi + 1) + '</text>');
        svg.push('</g>');
      }
    }

    svg.push('</svg>');
    return svg.join('');
  }

  /* ========================================================================
     MODEL 5: PROPORTIONAL FORCE ASYMMETRY VISUALIZER (HTML + SVG BARS)
     ======================================================================== */
  function renderAsymmetryVisualModel(model, options, ui) {
    var metrics = Array.isArray(model && model.metrics) ? model.metrics : [];
    var hotspots = Array.isArray(model && model.hotspots) ? model.hotspots : [];
    var selectedIdx = typeof options.selectedIdx === 'number' ? options.selectedIdx : 0;
    var selectedHotspotId = options.selectedHotspotId || null;

    var zeroMetrics = [];
    for (var i = 0; i < metrics.length; i++) {
      if (Number(metrics[i].hamas_num) === 0) {
        zeroMetrics.push({ m: metrics[i], idx: i });
      }
    }

    var html = [];
    html.push('<div class="asymmetry-stage">');

    if (hotspots.length > 0) {
      html.push('<div class="asym-hotspots-strip">');
      for (var hi = 0; hi < hotspots.length; hi++) {
        var hs = hotspots[hi];
        var hLbl = hs.label || hs.title || hs.id;
        html.push(
          '<button type="button" class="hotspot-chip' + (selectedHotspotId === hs.id ? ' active' : '') + '" data-hotspot-id="' + esc(hs.id) + '">' +
            '<span class="mono">H' + (hi + 1) + '</span> ' + esc(hLbl) +
          '</button>'
        );
      }
      html.push('</div>');
    }

    // Stark ZERO vs TIER-1 Callout Strip
    if (zeroMetrics.length > 0) {
      html.push('<div class="zero-vs-tier1-strip">');
      for (var z = 0; z < zeroMetrics.length; z++) {
        var zm = zeroMetrics[z].m;
        var zIdx = zeroMetrics[z].idx;
        html.push(
          '<button type="button" class="zero-hero-card' + (selectedIdx === zIdx ? ' active' : '') + '" data-asym-idx="' + zIdx + '">' +
            '<div class="zero-hero-domain">' + esc(zm.domain) + '</div>' +
            '<div class="zero-hero-split">' +
              '<span class="zero-hero-zero mono">0</span>' +
              '<span class="zero-hero-vs mono">VS</span>' +
              '<span class="zero-hero-il mono">' + esc(zm.israel_label) + '</span>' +
            '</div>' +
            '<div class="zero-hero-sub">' + esc(zm.hamas_label) + '</div>' +
          '</button>'
        );
      }
      html.push('</div>');
    }

    // Proportional Horizontal Comparative Bars for ALL metrics
    html.push('<div class="asym-bars-list">');
    for (var k = 0; k < metrics.length; k++) {
      var item = metrics[k];
      var ilNum = Math.max(0, Number(item.israel_num) || 0);
      var hmNum = Math.max(0, Number(item.hamas_num) || 0);
      var maxVal = Math.max(ilNum, hmNum, 1);

      // Proportional width with gentle minimum visibility for very small non-zero values
      var ilPct = ilNum === 0 ? 0 : clamp((ilNum / maxVal) * 100, 4, 100);
      var hmPct = hmNum === 0 ? 0 : clamp((hmNum / maxVal) * 100, 4, 100);

      html.push(
        '<button type="button" class="asym-bar-row' + (selectedIdx === k ? ' active' : '') + '" data-asym-idx="' + k + '">' +
          '<div class="asym-row-head">' +
            '<span class="asym-row-title">' + esc(item.domain) + '</span>' +
            '<span class="mono asym-ratio-note">' + esc(item.ratio_note || '') + '</span>' +
          '</div>' +
          '<div class="asym-track-pair">' +
            '<div class="asym-track-line">' +
              '<span class="asym-side-tag">' + esc(txt(ui, 'col_israel_stack')) + '</span>' +
              '<div class="asym-bar-bg"><div class="asym-bar-fill-il" style="width:' + ilPct.toFixed(1) + '%"></div></div>' +
              '<span class="asym-val-label mono">' + esc(item.israel_label) + '</span>' +
            '</div>' +
            '<div class="asym-track-line">' +
              '<span class="asym-side-tag">' + esc(txt(ui, 'col_hamas_oct7')) + '</span>' +
              (hmNum === 0
                ? '<div><span class="asym-zero-pill mono">0</span></div>'
                : '<div class="asym-bar-bg"><div class="asym-bar-fill-hm" style="width:' + hmPct.toFixed(1) + '%"></div></div>'
              ) +
              '<span class="asym-val-label mono">' + esc(item.hamas_label) + '</span>' +
            '</div>' +
          '</div>' +
        '</button>'
      );
    }
    html.push('</div>');
    html.push('</div>');
    return html.join('');
  }

  /* ========================================================================
     TAB 2: OCT 7 SCHEMATIC 12-SECTOR MAP (840 x 620)
     ======================================================================== */
  function renderTheaterMap(sectors, tick, statusMap, options, ui) {
    var selectedSectorId = options.selectedSectorId || null;
    var showMarchCamps = !!options.showMarchCamps;
    var activeSet = {};
    var activeArr = (tick && Array.isArray(tick.active_sectors)) ? tick.active_sectors : [];
    for (var a = 0; a < activeArr.length; a++) activeSet[activeArr[a]] = true;

    var phase = (tick && tick.phase) || 'overnight';
    var barrierBreached = (phase === 'blinding' || phase === 'breach' || phase === 'collapse' || phase === 'relief');

    var statusColors = {
      holding: 'var(--c-official, #10b981)',
      alert: 'var(--c-disputed, #f59e0b)',
      breached: 'var(--c-alert, #ef4444)',
      relief: 'var(--c-relief, #3b82f6)'
    };

    var svg = [];
    svg.push('<svg class="observatory-svg" direction="ltr" viewBox="0 0 880 620" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(txt(ui, 'tab_sim')) + '">');
    svg.push('<defs>');
    svg.push('<pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--svg-grid, rgba(163,158,150,0.12))" stroke-width="0.8"/></pattern>');
    svg.push('</defs>');

    // Land & Grid
    svg.push('<rect x="0" y="0" width="880" height="620" fill="var(--svg-bg, #11100e)"/>');
    svg.push('<rect x="0" y="0" width="880" height="620" fill="url(#mapGrid)"/>');

    // Mediterranean Sea (West)
    svg.push('<polygon points="0,0 240,0 198,90 156,220 116,380 86,545 64,620 0,620" fill="var(--svg-sea-top, #10202c)" stroke="var(--svg-sea-stroke, #2a4c6b)" stroke-width="1.4"/>');
    svg.push('<path d="M 35 120 Q 65 110 95 120 M 22 280 Q 52 270 82 280 M 18 440 Q 45 430 72 440" stroke="var(--svg-sea-stroke, #2a4c6b)" stroke-width="1" fill="none" opacity="0.6"/>');
    svg.push(svgPillLabel(74, 210, txt(ui, 'map_mediterranean'), { stroke: 'var(--svg-sea-stroke, #2a4c6b)', color: 'var(--svg-sea-accent, #7dd3fc)', fontSize: 10.5 }));

    // Zikim Maritime Barrier Projection
    svg.push('<line x1="176" y1="82" x2="246" y2="82" stroke="var(--c-investigative, #38bdf8)" stroke-width="3.2"/>');
    svg.push('<circle cx="176" cy="82" r="3.5" fill="var(--c-investigative, #38bdf8)"/>');

    // Gaza Strip Polygon (x ~ 110..380, y ~ 92..546)
    svg.push('<polygon points="196,94 358,116 382,216 374,330 356,442 326,546 112,516 128,390 160,230" fill="var(--svg-land-poly, #1e1c19)" stroke="var(--svg-stroke, #57524a)" stroke-width="1.4"/>');
    svg.push(svgPillLabel(246, 314, txt(ui, 'map_gaza'), { stroke: 'var(--svg-stroke, #57524a)', color: 'var(--svg-text, #e8e4dd)', fontSize: 12 }));

    // Gaza Envelope / Israel Region Label
    svg.push(svgPillLabel(712, 34, txt(ui, 'map_israel'), { stroke: 'var(--svg-stroke-muted, #403c36)', color: 'var(--svg-text-sec, #a39e96)', fontSize: 10.5 }));

    // 65 km Smart Barrier Perimeter Line
    var barrierPath = 'M 196 90 L 365 112 L 390 216 L 382 332 L 364 445 L 332 552';
    svg.push('<path d="' + barrierPath + '" fill="none" stroke="' + (barrierBreached ? 'var(--c-alert, #ef4444)' : 'var(--c-official, #10b981)') + '" stroke-width="' + (barrierBreached ? '2.8' : '2.4') + '" ' + (barrierBreached ? 'stroke-dasharray="8 6"' : '') + '/>');
    svg.push(svgPillLabel(316, 580, txt(ui, 'map_barrier_label'), { stroke: barrierBreached ? 'var(--c-alert, #ef4444)' : 'var(--c-official, #10b981)', color: barrierBreached ? 'var(--svg-alert-txt, #fecaca)' : 'var(--svg-official-txt, #6ee7b7)', fontSize: 10 }));

    // Breach Sparks along Barrier during active assault phases
    if (barrierBreached) {
      var breachPts = [{ x: 368, y: 122 }, { x: 386, y: 198 }, { x: 382, y: 274 }, { x: 374, y: 360 }, { x: 358, y: 454 }, { x: 338, y: 530 }];
      for (var bp = 0; bp < breachPts.length; bp++) {
        svg.push('<circle cx="' + breachPts[bp].x + '" cy="' + breachPts[bp].y + '" r="4.5" fill="var(--c-alert, #ef4444)"/>');
      }
    }

    // Route 232 Highway Schematic Curve
    svg.push('<path d="M 638 76 Q 626 175 612 260 T 594 420 Q 570 495 535 568" fill="none" stroke="var(--svg-stroke, #64748b)" stroke-width="2" stroke-dasharray="10 5"/>');
    svg.push('<line x1="636" y1="96" x2="672" y2="96" stroke="var(--svg-stroke, #64748b)" stroke-width="1" stroke-dasharray="3 2"/>');
    svg.push(svgPillLabel(712, 96, txt(ui, 'map_route232'), { stroke: 'var(--svg-stroke, #57524a)', color: 'var(--svg-text, #e8e4dd)', fontSize: 9.8 }));

    // Nova Festival Site Marker near Re'im on Route 232
    svg.push('<g transform="translate(606, 366)">');
    svg.push('<polygon points="0,-8 8,0 0,8 -8,0" fill="var(--svg-surface, #1e1c19)" stroke="' + (phase === 'breach' || phase === 'collapse' ? 'var(--c-alert, #ef4444)' : 'var(--c-disputed, #f59e0b)') + '" stroke-width="1.8"/>');
    svg.push('</g>');
    svg.push(svgPillLabel(606, 390, txt(ui, 'map_nova'), { stroke: 'var(--c-disputed, #f59e0b)', color: 'var(--svg-amber-txt, #fde68a)', fontSize: 9.5 }));

    // Optional 5 Great March of Return Camp Markers (2018-2019)
    if (showMarchCamps) {
      var camps = [
        { x: 336, y: 142, code: 'M1' },
        { x: 356, y: 222, code: 'M2' },
        { x: 350, y: 318, code: 'M3' },
        { x: 334, y: 422, code: 'M4' },
        { x: 306, y: 512, code: 'M5' }
      ];
      svg.push('<g class="march-camps-layer">');
      for (var cm = 0; cm < camps.length; cm++) {
        svg.push('<polygon points="' + camps[cm].x + ',' + (camps[cm].y - 7) + ' ' + (camps[cm].x + 7) + ',' + camps[cm].y + ' ' + camps[cm].x + ',' + (camps[cm].y + 7) + ' ' + (camps[cm].x - 7) + ',' + camps[cm].y + '" fill="var(--svg-bg, #11100e)" stroke="var(--c-disputed, #f59e0b)" stroke-width="1.6"/>');
        svg.push('<text x="' + (camps[cm].x - 14) + '" y="' + (camps[cm].y + 3.5) + '" text-anchor="end" fill="var(--svg-amber-txt, #fcd34d)" font-size="9.5" font-weight="700" class="mono">' + camps[cm].code + '</text>');
      }
      svg.push('</g>');
    }

    // Compass North Indicator
    svg.push('<g transform="translate(840, 56)">');
    svg.push('<circle cx="0" cy="0" r="16" fill="var(--svg-surface, #1e1c19)" stroke="var(--svg-stroke-muted, #403c36)" stroke-width="1"/>');
    svg.push('<polygon points="0,-11 4,3 0,0 -4,3" fill="var(--c-investigative, #38bdf8)"/>');
    svg.push('<text x="0" y="12" text-anchor="middle" fill="var(--svg-text-sec, #a39e96)" font-size="8.5" font-weight="700" class="mono">N</text>');
    svg.push('</g>');

    // ---- 12 CLICKABLE SECTOR NODES ----
    var list = Array.isArray(sectors) ? sectors : [];
    var rawPoints = list.map(function (sec, idx) {
      return {
        x: clamp(Number(sec.x) || 540, 415, 765),
        y: clamp(Number(sec.y) || (72 + idx * 42), 54, 576),
        item: sec,
        index: idx + 1
      };
    });
    var placed = decollidePoints(rawPoints, 34, { minX: 415, maxX: 765, minY: 54, maxY: 576 });

    // Explicit per-sector label offsets guaranteeing zero pill collisions in AR, HE, and EN
    var labelOverrides = {
      'beeri':    { dx: 16, dy: -5, anchor: 'start' },
      'reim-hq':  { dx: 16, dy: -4, anchor: 'start' },
      'kissufim': { dx: 0,  dy: 24, anchor: 'middle' },
      'sderot':   { dx: 16, dy: 0,  anchor: 'start' }
    };

    for (var s = 0; s < placed.length; s++) {
      var sp = placed[s];
      var sec = sp.item;
      var st = statusMap[sec.id] || 'holding';
      var col = statusColors[st] || 'var(--c-official, #10b981)';
      var isSel = selectedSectorId === sec.id;
      var isAct = !!activeSet[sec.id];

      svg.push('<g class="svg-clickable" data-sector-id="' + esc(sec.id) + '" role="button" tabindex="0" aria-label="' + esc(sec.name) + '">');
      svg.push('<title>' + esc(sec.name + ' (' + (sec.breach_time || '') + ')') + '</title>');

      if (isAct) {
        svg.push('<circle cx="' + sp.x.toFixed(1) + '" cy="' + sp.y.toFixed(1) + '" r="15" fill="none" stroke="' + col + '" stroke-width="1.6" stroke-dasharray="3 2"/>');
      }
      if (isSel) {
        svg.push('<rect x="' + (sp.x - 16).toFixed(1) + '" y="' + (sp.y - 16).toFixed(1) + '" width="32" height="32" rx="4" fill="none" stroke="var(--svg-text, #e8e4dd)" stroke-width="1.6" stroke-dasharray="4 3"/>');
      }
      svg.push('<circle cx="' + sp.x.toFixed(1) + '" cy="' + sp.y.toFixed(1) + '" r="10.5" fill="var(--svg-bg, #11100e)" stroke="' + col + '" stroke-width="2.4"/>');
      svg.push('<circle cx="' + sp.x.toFixed(1) + '" cy="' + sp.y.toFixed(1) + '" r="4.2" fill="' + col + '"/>');

      var ov = labelOverrides[sec.id];
      var lx, ly, anchor;
      if (ov) {
        lx = sp.x + ov.dx;
        ly = sp.y + ov.dy;
        anchor = ov.anchor;
      } else {
        var placeLeft = sp.x > 720;
        lx = placeLeft ? sp.x - 16 : sp.x + 16;
        ly = sp.y;
        anchor = placeLeft ? 'end' : 'start';
      }

      svg.push(svgPillLabel(lx, ly, sec.name, {
        anchor: anchor,
        stroke: isSel ? 'var(--c-investigative, #38bdf8)' : col,
        color: 'var(--svg-text, #e8e4dd)',
        fontSize: 10,
        height: 20,
        padX: 7,
        minWidth: 46,
        maxWidth: 162
      }));
      svg.push('</g>');
    }

    svg.push('</svg>');
    return svg.join('');
  }

  /* ========================================================================
     TAB 6: NDAA ANTI-TUNNEL VS COUNTER-UAS GROUPED BAR CHART (920 x 335)
     ======================================================================== */
  function renderNdaaChart(ndaa, ui) {
    var anti = Array.isArray(ndaa && ndaa.anti_tunnel) ? ndaa.anti_tunnel : [];
    var cuas = Array.isArray(ndaa && ndaa.counter_uas) ? ndaa.counter_uas : [];

    // Merge all fiscal years in order
    var fyOrder = [];
    var fyMap = {};
    function touchFy(fy) {
      if (!fyMap[fy]) {
        fyMap[fy] = { fy: fy, anti: 0, cuas: 0 };
        fyOrder.push(fy);
      }
    }
    for (var i = 0; i < anti.length; i++) {
      touchFy(anti[i].fy);
      fyMap[anti[i].fy].anti = Number(anti[i].amount_m) || 0;
    }
    for (var j = 0; j < cuas.length; j++) {
      touchFy(cuas[j].fy);
      fyMap[cuas[j].fy].cuas = Number(cuas[j].amount_m) || 0;
    }
    fyOrder.sort();

    if (fyOrder.length === 0) return '';

    var maxAmount = 10;
    for (var k = 0; k < fyOrder.length; k++) {
      var row = fyMap[fyOrder[k]];
      if (row.anti > maxAmount) maxAmount = row.anti;
      if (row.cuas > maxAmount) maxAmount = row.cuas;
    }
    var yMax = Math.ceil(maxAmount / 10) * 10;

    var W = 920;
    var H = 335;
    var padL = 56;
    var padR = 26;
    var padT = 62;
    var padB = 46;
    var chartW = W - padL - padR;
    var chartH = H - padT - padB;
    var baseY = padT + chartH;

    var svg = [];
    svg.push('<svg class="observatory-svg" direction="ltr" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(txt(ui, 'ndaa_title')) + '">');
    svg.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="var(--svg-bg, #11100e)"/>');

    // Legend Top-Left (explicit direction="ltr" + wide spacing across AR/HE/EN)
    svg.push('<rect x="56" y="14" width="12" height="12" rx="2" fill="var(--c-official, #10b981)"/>');
    svg.push('<text x="75" y="24" text-anchor="start" unicode-bidi="plaintext" fill="var(--svg-text, #e8e4dd)" font-size="11" font-weight="600">' + esc(txt(ui, 'ndaa_anti_tunnel')) + '</text>');
    svg.push('<rect x="368" y="14" width="12" height="12" rx="2" fill="var(--c-investigative, #38bdf8)"/>');
    svg.push('<text x="387" y="24" text-anchor="start" unicode-bidi="plaintext" fill="var(--svg-text, #e8e4dd)" font-size="11" font-weight="600">' + esc(txt(ui, 'ndaa_counter_uas')) + '</text>');

    // Horizontal Y gridlines
    var steps = 5;
    for (var s = 0; s <= steps; s++) {
      var val = (yMax / steps) * s;
      var gy = baseY - (s / steps) * chartH;
      svg.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="var(--svg-grid, rgba(163,158,150,0.16))" stroke-width="1"/>');
      svg.push('<text x="' + (padL - 8) + '" y="' + (gy + 3.5).toFixed(1) + '" text-anchor="end" fill="var(--svg-text-muted, #989289)" font-size="10" class="mono">$' + Math.round(val) + 'M</text>');
    }

    // Bars per FY
    var slotW = chartW / fyOrder.length;
    var barW = Math.min(26, Math.max(12, slotW * 0.34));
    var oct7DividerX = null;

    for (var idx = 0; idx < fyOrder.length; idx++) {
      var fy = fyOrder[idx];
      var d = fyMap[fy];
      var centerX = padL + slotW * (idx + 0.5);

      if (fy === 'FY2023') {
        oct7DividerX = padL + slotW * (idx + 1);
      }

      var hAnti = (d.anti / yMax) * chartH;
      var hCuas = (d.cuas / yMax) * chartH;
      var xAnti = centerX - barW - 2;
      var xCuas = centerX + 2;

      // Anti-Tunnel Bar
      if (d.anti > 0) {
        svg.push('<rect x="' + xAnti.toFixed(1) + '" y="' + (baseY - hAnti).toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + hAnti.toFixed(1) + '" rx="2" fill="var(--c-official, #10b981)"/>');
        svg.push('<text x="' + (xAnti + barW / 2).toFixed(1) + '" y="' + (baseY - hAnti - 5).toFixed(1) + '" text-anchor="middle" fill="var(--svg-official-txt, #6ee7b7)" font-size="9.5" class="mono">' + d.anti + '</text>');
      } else {
        svg.push('<text x="' + (xAnti + barW / 2).toFixed(1) + '" y="' + (baseY - 4).toFixed(1) + '" text-anchor="middle" fill="var(--svg-text-muted, #989289)" font-size="9" class="mono">0</text>');
      }

      // Counter-UAS Bar
      if (d.cuas > 0) {
        svg.push('<rect x="' + xCuas.toFixed(1) + '" y="' + (baseY - hCuas).toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + hCuas.toFixed(1) + '" rx="2" fill="var(--c-investigative, #38bdf8)"/>');
        svg.push('<text x="' + (xCuas + barW / 2).toFixed(1) + '" y="' + (baseY - hCuas - 5).toFixed(1) + '" text-anchor="middle" fill="var(--svg-invest-txt, #7dd3fc)" font-size="9.5" class="mono">' + d.cuas + '</text>');
      } else {
        svg.push('<text x="' + (xCuas + barW / 2).toFixed(1) + '" y="' + (baseY - 4).toFixed(1) + '" text-anchor="middle" fill="var(--svg-text-muted, #989289)" font-size="9" class="mono">0</text>');
      }

      // X-axis FY label
      svg.push('<text x="' + centerX.toFixed(1) + '" y="' + (baseY + 20) + '" text-anchor="middle" fill="var(--svg-text-sec, #a39e96)" font-size="10.2" font-weight="600" class="mono">' + esc(fy) + '</text>');
    }

    // Pre-Oct 7 Divider & 3.6:1 Ratio Callout
    if (oct7DividerX !== null) {
      svg.push('<line x1="' + oct7DividerX.toFixed(1) + '" y1="42" x2="' + oct7DividerX.toFixed(1) + '" y2="' + baseY + '" stroke="var(--c-alert, #ef4444)" stroke-width="1.5" stroke-dasharray="5 4"/>');
      svg.push(svgPillLabel(oct7DividerX, 42, 'OCT 7, 2023', { stroke: 'var(--c-alert, #ef4444)', color: 'var(--svg-alert-txt, #fecaca)', fontSize: 9.5, height: 19, minWidth: 82 }));
      var preMidX = (padL + oct7DividerX) / 2;
      var ratioTxt = txt(ui, 'ndaa_ratio_label') + ': ' + (ndaa.pre_oct7_ratio || '3.6:1');
      svg.push(svgPillLabel(preMidX, 42, ratioTxt, { stroke: 'var(--c-disputed, #f59e0b)', color: 'var(--svg-amber-txt, #fde68a)', fontSize: 10, height: 20, maxWidth: 320 }));
    }

    // X baseline
    svg.push('<line x1="' + padL + '" y1="' + baseY + '" x2="' + (W - padR) + '" y2="' + baseY + '" stroke="var(--svg-stroke, #57524a)" stroke-width="1.3"/>');
    svg.push('</svg>');
    return svg.join('');
  }

  /* ========================================================================
     MODEL 6: MERKAVA MK 4M + RAFAEL TROPHY APS TOP-ATTACK BLIND SPOT & MAMAD DOOR
     ======================================================================== */
  function renderTrophyTopAttackModel(model, options, ui) {
    var opts = options || {};
    var selId = opts.selectedId || null;
    var isBefore = opts.diagramState === 'before';
    var hotspots = Array.isArray(model && model.hotspots) ? model.hotspots : [];

    var svg = [];
    svg.push('<svg class="observatory-svg" direction="ltr" viewBox="0 0 960 540" role="img" aria-label="' + esc((model && model.title) || 'Merkava Trophy APS and Mamad Architectural Cutaway') + '">');
    svg.push('<defs>');
    svg.push('<pattern id="trophyCadGrid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="var(--svg-grid, rgba(163,158,150,0.12))" stroke-width="0.7"/></pattern>');
    svg.push('<pattern id="blindConeHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--c-alert, #ef4444)" stroke-width="1.2" opacity="0.42"/></pattern>');
    svg.push('<pattern id="mamadConcrete" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="10" stroke="var(--svg-stroke, #57524a)" stroke-width="1.3" opacity="0.45"/></pattern>');
    svg.push('<linearGradient id="trophySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--svg-sky-top, #11100e)"/><stop offset="100%" stop-color="var(--svg-sky-bot, #1a1815)"/></linearGradient>');
    svg.push('</defs>');

    // Backdrop & CAD grid
    svg.push('<rect x="0" y="0" width="960" height="540" fill="url(#trophySky)"/>');
    svg.push('<rect x="0" y="0" width="960" height="540" fill="url(#trophyCadGrid)"/>');

    // Vertical panel divider separating Tank CAD (left) and 1992 Mamad Architectural Inset (right)
    svg.push('<line x1="622" y1="18" x2="622" y2="492" stroke="var(--svg-stroke, #57524a)" stroke-width="1.2" stroke-dasharray="5 4"/>');

    // Zone titles
    svg.push(svgPillLabel(310, 30, isBefore ? 'PRE-06:29 DESIGN: TROPHY APS LATERAL HEMISPHERE (ATGM/RPG)' : 'POST-06:29: MERKAVA Mk 4M TROPHY vs. ZENITH TOP-ATTACK', {
      stroke: isBefore ? 'var(--c-official, #10b981)' : 'var(--c-alert, #ef4444)', color: isBefore ? 'var(--svg-official-txt, #6ee7b7)' : 'var(--svg-text, #e8e4dd)', fontSize: 10.2, height: 22, maxWidth: 520
    }));
    svg.push(svgPillLabel(790, 30, isBefore ? '1992 MAMAD SPEC: ROCKET-SHRAPNEL ROOM' : 'POST-06:29: UNLOCKED MAMAD + RAID', {
      stroke: isBefore ? 'var(--svg-stroke, #57524a)' : 'var(--c-disputed, #f59e0b)', color: isBefore ? 'var(--svg-text, #e8e4dd)' : 'var(--svg-amber-txt, #fde68a)', fontSize: 10, height: 22, maxWidth: 295
    }));

    // ---- LEFT ZONE: MERKAVA Mk 4M + TROPHY APS HEMISPHERE + TOP-ATTACK BLIND CONE ----
    var groundY = 408;
    svg.push('<rect x="20" y="' + groundY + '" width="584" height="36" fill="var(--svg-earth-top, #211e1a)" opacity="0.85"/>');
    svg.push('<line x1="20" y1="' + groundY + '" x2="604" y2="' + groundY + '" stroke="var(--svg-stroke, #57524a)" stroke-width="1.6"/>');

    // Trophy APS Lateral Coverage Sectors (Left & Right 0°..~55° elevation arcs centered on turret x=316, y=322)
    var cx = 316, cy = 322, rOuter = 230, rInner = 165;
    // Left lateral fan (180° down to ~126° i.e. 0°..54° elevation)
    svg.push('<path d="M ' + cx + ' ' + cy + ' L ' + (cx - rOuter) + ' ' + cy + ' A ' + rOuter + ' ' + rOuter + ' 0 0 1 ' + (cx - 135) + ' ' + (cy - 186) + ' Z" fill="var(--c-official, #10b981)" opacity="0.13" stroke="var(--c-official, #10b981)" stroke-width="1.3"/>');
    svg.push('<path d="M ' + (cx - rInner) + ' ' + cy + ' A ' + rInner + ' ' + rInner + ' 0 0 1 ' + (cx - 97) + ' ' + (cy - 134) + '" fill="none" stroke="var(--c-official, #10b981)" stroke-width="1" stroke-dasharray="4 3" opacity="0.7"/>');
    // Right lateral fan (0° up to ~54° elevation)
    svg.push('<path d="M ' + cx + ' ' + cy + ' L ' + (cx + rOuter) + ' ' + cy + ' A ' + rOuter + ' ' + rOuter + ' 0 0 0 ' + (cx + 135) + ' ' + (cy - 186) + ' Z" fill="var(--c-official, #10b981)" opacity="0.13" stroke="var(--c-official, #10b981)" stroke-width="1.3"/>');
    svg.push('<path d="M ' + (cx + rInner) + ' ' + cy + ' A ' + rInner + ' ' + rInner + ' 0 0 0 ' + (cx + 97) + ' ' + (cy - 134) + '" fill="none" stroke="var(--c-official, #10b981)" stroke-width="1" stroke-dasharray="4 3" opacity="0.7"/>');

    // Incoming horizontal ATGM intercepted cleanly by Trophy APS (left side)
    svg.push('<line x1="62" y1="300" x2="148" y2="306" stroke="var(--c-official, #10b981)" stroke-width="2" stroke-dasharray="5 3"/>');
    svg.push('<circle cx="152" cy="306" r="11" fill="none" stroke="var(--c-official, #10b981)" stroke-width="1.8"/>');
    svg.push('<path d="M 145 299 L 159 313 M 159 299 L 145 313" stroke="var(--c-official, #10b981)" stroke-width="1.5"/>');
    svg.push('<text x="116" y="286" text-anchor="middle" fill="var(--svg-official-txt, #6ee7b7)" font-size="9.5" font-weight="700" class="mono">ATGM INTERCEPT</text>');

    // Vertical Top-Attack Blind Cone (55°..90°..125° overhead wedge)
    svg.push('<g opacity="' + (isBefore ? '0.26' : '1') + '">');
    svg.push('<path d="M ' + cx + ' ' + cy + ' L ' + (cx - 132) + ' ' + (cy - 188) + ' A ' + rOuter + ' ' + rOuter + ' 0 0 1 ' + (cx + 132) + ' ' + (cy - 188) + ' Z" fill="url(#blindConeHatch)" stroke="var(--c-alert, #ef4444)" stroke-width="1.5" stroke-dasharray="5 3"/>');
    svg.push('<text x="' + cx + '" y="96" text-anchor="middle" fill="var(--svg-alert-txt, #fecaca)" font-size="10" font-weight="700" class="mono">ZENITH BLIND CONE (&gt;55°-90°)</text>');

    // Commercial Quadcopter (DJI) + Suspended PG-7 Warhead overhead
    svg.push('<g transform="translate(316,136)">');
    svg.push('<line x1="-26" y1="0" x2="26" y2="0" stroke="var(--svg-text, #e8e4dd)" stroke-width="2.2"/>');
    svg.push('<rect x="-11" y="-5" width="22" height="10" rx="2" fill="var(--svg-surface-alt, #2e2a25)" stroke="var(--c-alert, #ef4444)" stroke-width="1.3"/>');
    svg.push('<line x1="-34" y1="-6" x2="-16" y2="-6" stroke="var(--c-alert, #ef4444)" stroke-width="1.5"/>');
    svg.push('<line x1="16" y1="-6" x2="34" y2="-6" stroke="var(--c-alert, #ef4444)" stroke-width="1.5"/>');
    // PG-7 munition dropping straight down
    svg.push('<line x1="0" y1="8" x2="0" y2="152" stroke="var(--c-alert, #ef4444)" stroke-width="2.2" stroke-dasharray="6 4"/>');
    svg.push('<polygon points="0,158 -6,144 6,144" fill="var(--c-alert, #ef4444)"/>');
    svg.push('<path d="M -5 24 L 0 42 L 5 24 L 3 16 L -3 16 Z" fill="var(--c-alert, #ef4444)" stroke="var(--svg-bg, #11100e)" stroke-width="0.9"/>');
    svg.push('</g>');
    svg.push(svgPillLabel(418, 146, 'DJI + PG-7 (~$1K)', {
      stroke: 'var(--c-alert, #ef4444)', color: 'var(--svg-alert-txt, #fecaca)', fontSize: 9.5, height: 19, minWidth: 112
    }));
    svg.push('</g>');

    // Merkava Mk 4M Architectural Side-Elevation Silhouette
    svg.push('<g>');
    // Track assembly
    svg.push('<rect x="196" y="382" width="240" height="24" rx="11" fill="var(--svg-bg, #11100e)" stroke="var(--svg-stroke, #57524a)" stroke-width="1.8"/>');
    for (var rw = 0; rw < 6; rw++) {
      var rx = 216 + rw * 40;
      svg.push('<circle cx="' + rx + '" cy="394" r="8.5" fill="var(--svg-surface, #25221e)" stroke="var(--svg-stroke, #57524a)" stroke-width="1.3"/>');
      svg.push('<circle cx="' + rx + '" cy="394" r="3" fill="var(--svg-stroke-muted, #403c36)"/>');
    }
    // Lower & upper sloped hull (rear engine deck on right, front glacis on left)
    svg.push('<path d="M 186 382 L 204 352 L 430 352 L 444 378 L 434 384 L 196 384 Z" fill="var(--svg-surface, #25221e)" stroke="var(--svg-text-sec, #a39e96)" stroke-width="1.5"/>');
    // Front engine louver lines (Merkava front engine)
    for (var lv = 0; lv < 4; lv++) {
      svg.push('<line x1="' + (214 + lv * 10) + '" y1="357" x2="' + (210 + lv * 10) + '" y2="368" stroke="var(--svg-stroke, #57524a)" stroke-width="1.2"/>');
    }
    // Low-profile Merkava Mk 4M Wedge Turret
    svg.push('<path d="M 248 352 L 274 316 L 378 316 L 408 338 L 398 352 Z" fill="var(--svg-surface-alt, #2e2a25)" stroke="var(--svg-text, #e8e4dd)" stroke-width="1.6"/>');
    // 120mm main gun barrel extending left
    svg.push('<line x1="262" y1="328" x2="112" y2="322" stroke="var(--svg-text-sec, #a39e96)" stroke-width="5.2" stroke-linecap="round"/>');
    svg.push('<rect x="172" y="320" width="28" height="9" rx="2" fill="var(--svg-surface, #25221e)" stroke="var(--svg-stroke, #57524a)" stroke-width="1"/>');
    // Turret Roof & Trophy EL/M-2133 Radar Panels + Launchers
    svg.push('<rect x="288" y="310" width="56" height="6" fill="var(--c-alert, #ef4444)" opacity="0.82"/>');
    svg.push('<rect x="352" y="321" width="16" height="10" rx="1.5" fill="var(--c-official, #10b981)" stroke="var(--svg-bg, #11100e)" stroke-width="1"/>');
    svg.push('<rect x="274" y="321" width="14" height="10" rx="1.5" fill="var(--c-official, #10b981)" stroke="var(--svg-bg, #11100e)" stroke-width="1"/>');
    svg.push('<circle cx="316" cy="312" r="14" fill="rgba(239,68,68,0.22)" stroke="var(--c-alert, #ef4444)" stroke-width="1.5" stroke-dasharray="3 2"/>');
    svg.push('</g>');

    // 77th Armored Battalion Operational Status Strip (below ground line)
    svg.push('<rect x="32" y="454" width="564" height="36" rx="3" fill="var(--svg-surface, #25221e)" stroke="var(--svg-stroke, #57524a)" stroke-width="1"/>');
    svg.push('<text x="298" y="476" text-anchor="middle" fill="var(--svg-amber-txt, #fde68a)" font-size="10.2" font-weight="700" class="mono">77th BN OCT 7: ~12–14 OPERATIONAL TANKS / 65 KM (~1 PER 5 KM)</text>');

    // ---- RIGHT INSET: 1992 MAMAD RESIDENTIAL SAFE-ROOM ARCHITECTURAL FLAW ----
    // Concrete structural cut-away frame
    svg.push('<rect x="650" y="78" width="280" height="328" fill="var(--svg-surface, #25221e)" stroke="var(--svg-stroke, #57524a)" stroke-width="1.5"/>');
    svg.push('<rect x="650" y="78" width="280" height="24" fill="url(#mamadConcrete)" stroke="var(--svg-stroke, #57524a)" stroke-width="1"/>');
    svg.push('<rect x="650" y="382" width="280" height="24" fill="url(#mamadConcrete)" stroke="var(--svg-stroke, #57524a)" stroke-width="1"/>');
    svg.push('<rect x="650" y="102" width="24" height="280" fill="url(#mamadConcrete)" stroke="var(--svg-stroke, #57524a)" stroke-width="1"/>');
    svg.push('<rect x="906" y="102" width="24" height="280" fill="url(#mamadConcrete)" stroke="var(--svg-stroke, #57524a)" stroke-width="1"/>');

    // Blast Steel Door
    svg.push('<rect x="720" y="138" width="136" height="244" fill="var(--svg-surface-alt, #2e2a25)" stroke="var(--svg-text-sec, #a39e96)" stroke-width="1.8"/>');
    svg.push('<rect x="730" y="148" width="116" height="224" fill="none" stroke="var(--svg-stroke, #57524a)" stroke-width="1" stroke-dasharray="4 3"/>');
    // Hinges on right
    svg.push('<rect x="852" y="170" width="8" height="20" fill="var(--svg-stroke, #57524a)"/>');
    svg.push('<rect x="852" y="330" width="8" height="20" fill="var(--svg-stroke, #57524a)"/>');
    // External/Internal Unbolted Lever Handle (NO lock cylinder)
    svg.push('<circle cx="744" cy="264" r="18" fill="rgba(245,158,11,0.18)" stroke="var(--c-disputed, #f59e0b)" stroke-width="1.6" stroke-dasharray="3 2"/>');
    svg.push('<rect x="738" y="254" width="10" height="20" rx="2" fill="var(--svg-text, #e8e4dd)"/>');
    svg.push('<line x1="743" y1="264" x2="774" y2="264" stroke="var(--c-disputed, #f59e0b)" stroke-width="4" stroke-linecap="round"/>');
    svg.push('<text x="788" y="294" text-anchor="middle" fill="var(--svg-amber-txt, #fde68a)" font-size="9.5" font-weight="700" class="mono">NO DEADBOLT (1992 CODE)</text>');
    svg.push('<text x="788" y="310" text-anchor="middle" fill="var(--svg-text-sec, #a39e96)" font-size="8.5">ROCKET-RESCUE SPEC</text>');

    // Tzeva Adom Rocket-Only Reflex Box below Mamad
    svg.push('<rect x="650" y="430" width="280" height="60" rx="3" fill="var(--svg-surface, #25221e)" stroke="var(--c-alert, #ef4444)" stroke-width="1.2"/>');
    svg.push('<text x="790" y="451" text-anchor="middle" fill="var(--svg-alert-txt, #fecaca)" font-size="10" font-weight="700" class="mono">TZEVA ADOM — ROCKET REFLEX</text>');
    svg.push('<text x="790" y="467" text-anchor="middle" fill="var(--svg-text-sec, #a39e96)" font-size="9">~3,000 opening wave rockets drove personnel</text>');
    svg.push('<text x="790" y="481" text-anchor="middle" fill="var(--svg-text-sec, #a39e96)" font-size="9">&amp; residents into unlocked blast rooms</text>');

    // Interactive Numbered Hotspot Nodes (explicitly anchored to V6 data IDs)
    var anchorById = {
      'tr-lateral':    { x: 185, y: 266, col: 'var(--c-official, #10b981)' },
      'tr-blindspot':  { x: 316, y: 188, col: 'var(--c-alert, #ef4444)' },
      'tr-fleet':      { x: 568, y: 472, col: 'var(--c-disputed, #f59e0b)' },
      'tr-mamad-code': { x: 744, y: 218, col: 'var(--c-disputed, #f59e0b)' },
      'tr-tzeva-adom': { x: 790, y: 422, col: 'var(--c-alert, #ef4444)' }
    };
    var fallbackAnchors = [
      anchorById['tr-lateral'],
      anchorById['tr-blindspot'],
      anchorById['tr-fleet'],
      anchorById['tr-mamad-code'],
      anchorById['tr-tzeva-adom']
    ];

    var selectedObj = null;
    for (var hi = 0; hi < hotspots.length; hi++) {
      var h = hotspots[hi];
      var pos = anchorById[h.id] || fallbackAnchors[hi % fallbackAnchors.length];
      var isSel = selId === h.id;
      if (isSel) selectedObj = h;
      svg.push('<g class="svg-clickable" data-hotspot-id="' + esc(h.id) + '" tabindex="0" role="button" aria-label="' + esc(h.label || h.id) + '">');
      svg.push('<title>' + esc(h.label || h.id) + '</title>');
      if (isSel) {
        svg.push('<circle cx="' + pos.x + '" cy="' + pos.y + '" r="18" fill="none" stroke="var(--c-investigative, #38bdf8)" stroke-width="2" stroke-dasharray="4 3"/>');
      }
      svg.push('<circle cx="' + pos.x + '" cy="' + pos.y + '" r="12" fill="var(--svg-bg, #11100e)" stroke="' + (isSel ? 'var(--c-investigative, #38bdf8)' : pos.col) + '" stroke-width="2.2"/>');
      svg.push('<text x="' + pos.x + '" y="' + (pos.y + 4) + '" text-anchor="middle" fill="var(--svg-text, #e8e4dd)" font-size="11" font-weight="700" class="mono">' + (hi + 1) + '</text>');
      svg.push('</g>');
    }

    // Active Hotspot Readout Bar along bottom
    var footLabel = selectedObj
      ? '[#' + (hotspots.indexOf(selectedObj) + 1) + '] ' + (selectedObj.label || selectedObj.title || '')
      : ((model && model.title) || 'Merkava Mk 4M + Trophy APS & Mamad');
    svg.push(svgPillLabel(480, 518, footLabel, {
      stroke: 'var(--c-investigative, #38bdf8)', color: 'var(--svg-text, #e8e4dd)', fontSize: 10.5, height: 24, maxWidth: 880
    }));

    svg.push('</svg>');
    return svg.join('');
  }

  /* ========================================================================
     MODEL 7: INTELLIGENCE, COMMAND & SECRECY FUNNEL (960 x 540 CAD)
     ======================================================================== */
  function renderDecisionSecrecyFunnelModel(model, options, ui) {
    var opts = options || {};
    var selId = opts.selectedId || null;
    var isBefore = opts.diagramState === 'before';
    var hotspots = Array.isArray(model && model.hotspots) ? model.hotspots : [];

    var svg = [];
    svg.push('<svg class="observatory-svg" direction="ltr" viewBox="0 0 960 540" role="img" aria-label="' + esc((model && model.title) || 'Intelligence, Command & Secrecy Funnel') + '">');
    svg.push('<defs>');
    svg.push('<pattern id="funnelCadGrid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="var(--svg-grid, rgba(163,158,150,0.12))" stroke-width="0.7"/></pattern>');
    svg.push('<pattern id="funnelCensorHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--c-alert, #ef4444)" stroke-width="1.3" opacity="0.35"/></pattern>');
    svg.push('<marker id="funnelArrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 9 5 L 0 9 z" fill="var(--c-official, #10b981)"/></marker>');
    svg.push('<marker id="funnelArrowAlert" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 9 5 L 0 9 z" fill="var(--c-alert, #ef4444)"/></marker>');
    svg.push('</defs>');

    svg.push('<rect x="0" y="0" width="960" height="540" fill="var(--svg-bg, #11100e)"/>');
    svg.push('<rect x="0" y="0" width="960" height="540" fill="url(#funnelCadGrid)"/>');

    var lang = (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || 'en';
    var funnelI18n = {
      en: {
        hdrBefore: 'NOMINAL INTEL PIPELINE: UNFILTERED WARNING -> ALERT -> PUBLIC ACCOUNTABILITY',
        hdrAfter:  'INTELLIGENCE, COMMAND & SECRECY FUNNEL: FILTERED WARNINGS -> 7,900 CENSOR CUTS',
        s1: ['UNIT 8200 / 414', 'FIELD WARNINGS', 'Jericho Wall & Watchers', '17+ MONTHS PRE-OCT 7'],
        s2: ['AMAN FILTER', 'DISMISSAL & 4 LETTERS', 'Conceptzia Gate', 'MAR-JUL 2023 LETTERS'],
        s3: ['03:00-04:00 HOLD', 'BURNING SOURCES', 'No Border Alert Raised', '04:00 HOLD ORDER'],
        s4: ['PMO & COURT', '06:13 -> 06:40 PROBE', 'Qatargate / Bar HCJ', 'MAY 2025 HCJ RULING'],
        s5: ['SECRECY LOCK', 'CENSOR & FREEZE', '7,900 Cuts / HCJ', '21.6 CUTS/DAY (2024)'],
        foia1: 'IDF MILITARY CENSOR FOIA: 2023: 3,316 CUTS  ->  2024: 7,900 CUTS (21.6/DAY)  ->  2025: 5,727 CUTS',
        foia2: 'SIGNAL ATTENUATION: FIELD EVIDENCE -> CONCEPTZIA -> 04:00 HOLD -> PMO MINUTES -> JUNE 29, 2026 HCJ FREEZE'
      },
      he: {
        hdrBefore: 'צינור מודיעין תקין: התרעה ללא סינון -> כוננות -> שקיפות ציבורית',
        hdrAfter:  'משפך המודיעין, הפיקוד והסודיות: סינון התרעות -> 7,900 חסימות צנזורה',
        s1: ['8200 / גדוד 414', 'התרעות שטח', 'חומות יריחו ותצפיתניות', '17+ חודשים לפני 7.10'],
        s2: ['מסנן אמ"ן', 'דחייה ו-4 מכתבים', 'שער הקונספציה', 'מכתבי מרץ-יולי 2023'],
        s3: ['הקפאת 03:00-04:00', 'שריפת מקורות', 'ללא התרעה לגדר', 'מגבלת 04:00'],
        s4: ['לשכת רה"מ ובג"ץ', 'חקירת 06:13-06:40', 'קטארגייט / בג"ץ בר', 'פסיקת בג"ץ מאי 2025'],
        s5: ['נעילת סודיות', 'צנזורה והקפאה', '7,900 פסילות / בג"ץ', '21.6 חסימות/יום (2024)'],
        foia1: 'צנזורה צבאית (חופש המידע): 2023: 3,316 חסימות  |  2024: 7,900 חסימות (21.6/יום)  |  2025: 5,727 חסימות',
        foia2: 'שחיקת האות: ראיות שטח -> קונספציה -> הקפאת 04:00 -> פרוטוקול 06:40 -> הקפאת בג"ץ 29 ביוני 2026'
      },
      ar: {
        hdrBefore: 'مسار استخباري قياسي: إنذار غير محجوب -> استنفار فوري -> مساءلة علنية',
        hdrAfter:  'قمع الاستخبارات والقرار والسرية: تصفية الإنذارات -> 7,900 تدخل رقابي',
        s1: ['الوحدة 8200 / 414', 'إنذارات الميدان', 'أسوار أريحا والمراقبات', '+17 شهراً قبل 7 أكتوبر'],
        s2: ['مرشح «أمان»', 'استبعاد و4 رسائل', 'بوابة الكونسيبتسيا', 'رسائل مارس-يوليو 2023'],
        s3: ['تجميد 03:00-04:00', 'حرق المصادر', 'صفر إنذار للسياج', 'قيد الساعة 04:00'],
        s4: ['مكتب نتنياهو والعليا', 'تحقيق 06:13-06:40', 'قطرغيت / حكم بار', 'حكم العليا مايو 2025'],
        s5: ['قفل السرية', 'رقابة وتجميد تدقيق', '7,900 تدخل / العليا', '21.6 حجب يومياً (2024)'],
        foia1: 'الرقابة العسكرية (حرية المعلومات): 2023: 3,316 تدخلاً  |  2024: 7,900 تدخل (21.6/يوم)  |  2025: 5,727 تدخلاً',
        foia2: 'مسار التآكل: رصد ميداني -> الكونسيبتسيا -> قيد 04:00 -> محضر 06:40 -> تجميد العليا 29 يونيو 2026'
      }
    };
    var fl = funnelI18n[lang] || funnelI18n.en;

    // Header bar
    svg.push(svgPillLabel(480, 30, isBefore ? fl.hdrBefore : fl.hdrAfter, {
      stroke: isBefore ? 'var(--c-official, #10b981)' : 'var(--c-alert, #ef4444)',
      color: isBefore ? 'var(--svg-official-txt, #6ee7b7)' : 'var(--svg-text, #e8e4dd)',
      fontSize: 10.2,
      height: 24,
      maxWidth: 820
    }));

    // Architectural narrowing funnel contour (left wide intake -> right constricted secrecy throat)
    var funnelPoints = isBefore
      ? '42,102 918,102 918,412 42,412'
      : '42,96 226,118 408,144 590,170 772,192 918,204 918,314 772,326 590,348 408,374 226,400 42,422';
    svg.push('<polygon points="' + funnelPoints + '" fill="' + (isBefore ? 'var(--c-official, #10b981)' : 'var(--c-alert, #ef4444)') + '" fill-opacity="' + (isBefore ? '0.07' : '0.08') + '" stroke="' + (isBefore ? 'var(--c-official, #10b981)' : 'var(--svg-stroke, #57524a)') + '" stroke-width="1.3" stroke-dasharray="5 4"/>');

    // 5 Stage Columns
    var stages = [
      { id: 'dsf-field',  x: 118, y: 258, h: 250, num: 'S1', kicker: fl.s1[0], title1: fl.s1[1], title2: fl.s1[2], stat: fl.s1[3], tone: 'var(--c-official, #10b981)' },
      { id: 'dsf-aman',   x: 298, y: 258, h: 214, num: 'S2', kicker: fl.s2[0], title1: fl.s2[1], title2: fl.s2[2], stat: fl.s2[3], tone: 'var(--c-disputed, #f59e0b)' },
      { id: 'dsf-hold',   x: 478, y: 258, h: 178, num: 'S3', kicker: fl.s3[0], title1: fl.s3[1], title2: fl.s3[2], stat: fl.s3[3], tone: 'var(--c-alert, #ef4444)' },
      { id: 'dsf-pmo',    x: 658, y: 258, h: 146, num: 'S4', kicker: fl.s4[0], title1: fl.s4[1], title2: fl.s4[2], stat: fl.s4[3], tone: 'var(--c-alert, #ef4444)' },
      { id: 'dsf-censor', x: 838, y: 258, h: 118, num: 'S5', kicker: fl.s5[0], title1: fl.s5[1], title2: fl.s5[2], stat: fl.s5[3], tone: 'var(--c-undisclosed, #a78bfa)' }
    ];

    // Inter-stage arrows & attenuation gates
    for (var si = 0; si < stages.length - 1; si++) {
      var a = stages[si];
      var b = stages[si + 1];
      var ax1 = a.x + 74;
      var ax2 = b.x - 74;
      var arrowStroke = isBefore ? 'var(--c-official, #10b981)' : 'var(--c-alert, #ef4444)';
      var markerRef = isBefore ? 'url(#funnelArrowGreen)' : 'url(#funnelArrowAlert)';
      svg.push('<line x1="' + ax1 + '" y1="258" x2="' + ax2 + '" y2="258" stroke="' + arrowStroke + '" stroke-width="2.2" stroke-dasharray="' + (isBefore ? '0' : '5 3') + '" marker-end="' + markerRef + '"/>');
      if (!isBefore) {
        var gx = (ax1 + ax2) / 2;
        svg.push('<line x1="' + gx + '" y1="234" x2="' + gx + '" y2="282" stroke="var(--c-disputed, #f59e0b)" stroke-width="1.6" stroke-dasharray="3 2"/>');
      }
    }

    // Lookup hotspots by id for titles/selection
    var hsById = {};
    for (var hi = 0; hi < hotspots.length; hi++) {
      hsById[hotspots[hi].id] = { item: hotspots[hi], idx: hi };
    }

    var selectedObj = null;
    for (var j = 0; j < stages.length; j++) {
      var st = stages[j];
      var hsEntry = hsById[st.id] || (hotspots[j] ? { item: hotspots[j], idx: j } : null);
      var hsItem = hsEntry ? hsEntry.item : null;
      var hsId = hsItem ? hsItem.id : st.id;
      var isSel = selId === hsId;
      if (isSel && hsItem) selectedObj = hsItem;

      var w = 148;
      var boxH = isBefore ? 200 : st.h;
      var rx = st.x - w / 2;
      var ry = st.y - boxH / 2;
      var borderCol = isSel ? 'var(--c-investigative, #38bdf8)' : (isBefore ? 'var(--c-official, #10b981)' : st.tone);

      svg.push('<g class="svg-clickable" data-hotspot-id="' + esc(hsId) + '" tabindex="0" role="button" aria-label="' + esc((hsItem && (hsItem.label || hsItem.title)) || st.title1) + '">');
      svg.push('<title>' + esc((hsItem && (hsItem.label || hsItem.title)) || st.title1) + '</title>');
      svg.push('<rect x="' + rx + '" y="' + ry + '" width="' + w + '" height="' + boxH + '" rx="4" fill="' + (isSel ? 'var(--svg-surface-alt, #2e2a25)' : 'var(--svg-surface, #1e1c19)') + '" stroke="' + borderCol + '" stroke-width="' + (isSel ? '2.4' : '1.4') + '"/>');
      svg.push('<rect x="' + rx + '" y="' + ry + '" width="' + w + '" height="4" rx="1" fill="' + borderCol + '"/>');

      // Stage index circle on top edge
      if (isSel) {
        svg.push('<circle cx="' + st.x + '" cy="' + (ry - 1) + '" r="17" fill="none" stroke="var(--c-investigative, #38bdf8)" stroke-width="1.8" stroke-dasharray="4 3"/>');
      }
      svg.push('<circle cx="' + st.x + '" cy="' + (ry - 1) + '" r="12" fill="var(--svg-bg, #11100e)" stroke="' + borderCol + '" stroke-width="2"/>');
      svg.push('<text x="' + st.x + '" y="' + (ry + 3) + '" text-anchor="middle" fill="var(--svg-text, #e8e4dd)" font-size="10.5" font-weight="700" class="mono">' + (j + 1) + '</text>');

      // Stage text inside box
      svg.push('<text x="' + st.x + '" y="' + (st.y - 26) + '" text-anchor="middle" fill="' + borderCol + '" font-size="9" font-weight="700" class="mono">' + esc(st.kicker) + '</text>');
      svg.push('<text x="' + st.x + '" y="' + (st.y - 7) + '" text-anchor="middle" fill="var(--svg-text, #e8e4dd)" font-size="10.4" font-weight="700">' + esc(st.title1) + '</text>');
      svg.push('<text x="' + st.x + '" y="' + (st.y + 11) + '" text-anchor="middle" fill="var(--svg-text-sec, #a39e96)" font-size="9">' + esc(st.title2) + '</text>');
      svg.push('<text x="' + st.x + '" y="' + (st.y + 32) + '" text-anchor="middle" fill="var(--svg-amber-txt, #fde68a)" font-size="8.6" font-weight="700" class="mono">' + esc(st.stat) + '</text>');

      // Redaction ink bars inside Stage 5 when Post-06:29 active
      if (!isBefore && j === 4) {
        svg.push('<rect x="' + (rx + 14) + '" y="' + (ry + boxH - 18) + '" width="' + (w - 28) + '" height="7" fill="url(#funnelCensorHatch)" stroke="var(--c-alert, #ef4444)" stroke-width="0.8"/>');
      }
      svg.push('</g>');
    }

    // Bottom FOIA Censor Trend & Comptroller Baseline Strip
    svg.push('<rect x="42" y="438" width="876" height="40" rx="3" fill="var(--svg-surface, #1e1c19)" stroke="var(--svg-stroke, #57524a)" stroke-width="1"/>');
    svg.push('<text x="480" y="456" text-anchor="middle" fill="var(--svg-amber-txt, #fde68a)" font-size="10" font-weight="700" class="mono">' + esc(fl.foia1) + '</text>');
    svg.push('<text x="480" y="471" text-anchor="middle" fill="var(--svg-text-sec, #a39e96)" font-size="9" class="mono">' + esc(fl.foia2) + '</text>');

    // Active Hotspot Readout Bar
    var footTxt = selectedObj
      ? '[#' + (hotspots.indexOf(selectedObj) + 1) + '] ' + (selectedObj.label || selectedObj.title || '')
      : ((model && model.title) || 'Intelligence, Command & Secrecy Funnel');
    svg.push(svgPillLabel(480, 512, footTxt, {
      stroke: 'var(--c-investigative, #38bdf8)', color: 'var(--svg-text, #e8e4dd)', fontSize: 10.5, height: 24, maxWidth: 880
    }));

    svg.push('</svg>');
    return svg.join('');
  }

  global.ModelsRenderer = {
    renderIronWallModel: renderIronWallModel,
    renderDefenseDomeModel: renderDefenseDomeModel,
    renderZikimMaritimeModel: renderZikimMaritimeModel,
    renderC4iChainModel: renderC4iChainModel,
    renderAsymmetryVisualModel: renderAsymmetryVisualModel,
    renderTrophyTopAttackModel: renderTrophyTopAttackModel,
    renderDecisionSecrecyFunnelModel: renderDecisionSecrecyFunnelModel,
    renderTheaterMap: renderTheaterMap,
    renderNdaaChart: renderNdaaChart
  };
})(window);
