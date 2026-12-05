/* ==========================================================================
   scene-3d.js — V5 Flagship NYT Editorial Satellite, Continuous Regional Earth
   & Live Counterfactual Simulation 3D Engine
   Integrates offline window.GAZA_BASEMAPS (z=9 391x391km continuous regional
   Earth + z=12 high-res Gaza detail + authoritative OSM border & Route 232).
   Projection: EPSG:3857 centered on z=12 tile rect (1 unit = 1 Mercator km)
   Public API on window.Scene3D:
     init, setTheme, setMapStyle, setData, applyScenePreset, setScene, setTick,
     setPovLens, setLayers, setScenarioSimulation, getSimulationMetrics,
     resize, destroy
   Zero external runtime requests, zero CORS, zero emojis, zero primitive clutter.
   ========================================================================== */

(function (global) {
  'use strict';

  var R_EARTH = 6378137.0;

  var DEFAULT_BOUNDS = {
    z: 12, xMin: 2436, xMax: 2442, yMin: 1667, yMax: 1674,
    westM: 3796168.78, eastM: 3864656.36,
    southM: 3649409.42, northM: 3727680.94,
    centerMercX: 3830412.57, centerMercY: 3688545.18,
    widthKm: 68.4876, heightKm: 78.2715,
    latMin: 31.1282, latMax: 31.7282, lonMin: 34.1016, lonMax: 34.7168
  };

  var DEFAULT_REGIONAL_BOUNDS = {
    z: 9, xMin: 302, xMax: 306, yMin: 206, yMax: 210,
    widthKm: 391.3576, heightKm: 391.3576,
    offsetXKm: -34.2438, offsetZKm: -29.3518,
    latMin: 30.14513, latMax: 33.13755, lonMin: 32.34375, lonMax: 35.85938
  };

  /* Strict camera orbit/pan limits keeping 100% continuous regional Earth in view (0% void even at max zoom) */
  var CAM_LIMITS = {
    minR: 5.5, maxR: 72.0,
    minPhi: 0.14, maxPhi: 0.90,
    minX: -16.0, maxX: 22.0,
    minZ: -24.0, maxZ: 26.0
  };

  /* Concise localized NYT cartographic short pin labels (never verbose multi-word pills) */
  var SHORT_PIN_LABELS = {
    ar: {
      'zikim': 'زيكيم', 'netiv-haasara': 'نتيف هعسراه', 'erez': 'إيرز',
      'sderot': 'سديروت', 'nahal-oz': 'ناحال عوز', 'kfar-aza': 'كفار عزة',
      'beeri': 'بئيري', 'reim-hq': 'رعيم (القيادة)', 'kissufim': 'كيسوفيم',
      'nir-oz': 'نير عوز', 'sufa': 'صوفا', 'kerem-shalom': 'كرم أبو سالم',
      'AN1': 'حوارة (16:1)', 'fc-20': 'الموقع 512', 'AN4': 'موقع نوفا',
      'AN7': 'سكاي ستار', 'tech-16': 'أبراج C4I'
    },
    en: {
      'zikim': 'Zikim', 'netiv-haasara': 'Netiv HaAsara', 'erez': 'Erez',
      'sderot': 'Sderot', 'nahal-oz': 'Nahal Oz', 'kfar-aza': 'Kfar Aza',
      'beeri': 'Be\'eri', 'reim-hq': 'Re\'im HQ', 'kissufim': 'Kissufim',
      'nir-oz': 'Nir Oz', 'sufa': 'Sufa', 'kerem-shalom': 'Kerem Shalom',
      'AN1': 'Huwara (16:1)', 'fc-20': 'Site 512', 'AN4': 'Nova Site',
      'AN7': 'SkyStar', 'tech-16': 'C4I Relay'
    },
    he: {
      'zikim': 'זיקים', 'netiv-haasara': 'נתיב העשרה', 'erez': 'ארז',
      'sderot': 'שדרות', 'nahal-oz': 'נחל עוז', 'kfar-aza': 'כפר עזה',
      'beeri': 'בארי', 'reim-hq': 'רעים (מפקדה)', 'kissufim': 'כיסופים',
      'nir-oz': 'ניר עוז', 'sufa': 'סופה', 'kerem-shalom': 'כרם שלום',
      'AN1': 'חווארה (16:1)', 'fc-20': 'אתר 512', 'AN4': 'אתר נובה',
      'AN7': 'סקייסטאר', 'tech-16': 'ממסר C4I'
    }
  };

  var DEFAULT_LANDMARKS = {
    'zikim':         { lat: 31.6085, lon: 34.5025, x:  10.39, z: -23.48 },
    'zikim-jetty':   { lat: 31.5955, lon: 34.4910, x:   9.11, z: -21.79 },
    'netiv-haasara': { lat: 31.5736, lon: 34.5432, x:  14.92, z: -18.92 },
    'erez':          { lat: 31.5582, lon: 34.5446, x:  15.07, z: -16.91 },
    'sderot':        { lat: 31.5250, lon: 34.5969, x:  20.90, z: -12.57 },
    'nahal-oz':      { lat: 31.4718, lon: 34.4878, x:   8.75, z:  -5.63 },
    'kfar-aza':      { lat: 31.4833, lon: 34.5339, x:  13.88, z:  -7.13 },
    'beeri':         { lat: 31.4241, lon: 34.4910, x:   9.11, z:   0.59 },
    'nova':          { lat: 31.3982, lon: 34.4706, x:   6.84, z:   3.97 },
    'reim-hq':       { lat: 31.3853, lon: 34.4590, x:   5.55, z:   5.66 },
    'kissufim':      { lat: 31.3746, lon: 34.3994, x:  -1.09, z:   7.05 },
    'nir-oz':        { lat: 31.3095, lon: 34.4021, x:  -0.79, z:  15.54 },
    'sufa':          { lat: 31.2367, lon: 34.3411, x:  -7.58, z:  25.02 },
    'kerem-shalom':  { lat: 31.2286, lon: 34.2856, x: -13.76, z:  26.07 },
    'rafah-crossing':{ lat: 31.2485, lon: 34.2588, x: -16.74, z:  23.48 },
    'gaza-city':     { lat: 31.5017, lon: 34.4668, x:   6.41, z:  -9.53 },
    'khan-younis':   { lat: 31.3462, lon: 34.3060, x: -11.49, z:  10.75 }
  };

  /* Refined NYT / Forensic cartographic marker archetypes per sector */
  var SECTOR_ARCHETYPES = {
    'zikim':         'community',
    'netiv-haasara': 'community',
    'erez':          'crossing',
    'sderot':        'community',
    'nahal-oz':      'base',
    'kfar-aza':      'community',
    'beeri':         'community',
    'reim-hq':       'base',
    'kissufim':      'community',
    'nir-oz':        'community',
    'sufa':          'base',
    'kerem-shalom':  'community'
  };

  var THEMES = {
    ink: {
      bgHex: 0x151412,
      bgCss: '#151412',
      surfaceCss: '#1e1c19',
      textCss: '#E8E4DD',
      mutedCss: '#A39E96',
      borderCss: 'rgba(232, 228, 221, 0.26)',
      satTintHex: 0xc8c4bc,
      cartoTintHex: 0xffffff,
      seaTintHex: 0x1c4f73,
      concrete: 0x7c766d,
      fence: 0xcbd2d9,
      baseFill: 0x262420,
      route232: 0xe2dcd0,
      philadelphi: 0xf59e0b,
      sinaiBorder: 0xa89f91,
      watermarkRgba: 'rgba(232, 228, 221, 0.62)',
      watermarkSeaRgba: 'rgba(166, 206, 227, 0.66)',
      watermarkShadow: 'rgba(12, 11, 10, 0.85)',
      nominal: 0x10b981,
      c4i: 0x38bdf8,
      coverage: 0x22d3ee,
      gapAmber: 0xf59e0b,
      troopBlue: 0x60a5fa,
      breach: 0xef4444,
      breachCore: 0xfca5a5,
      relief: 0x3b82f6,
      disputed: 0xf59e0b,
      undisclosed: 0x94a3b8,
      site512: 0x38bdf8,
      ghost: 0xdbeafe
    },
    paper: {
      bgHex: 0xfbfaf7,
      bgCss: '#FBFAF7',
      surfaceCss: '#F3F0E9',
      textCss: '#1C1B19',
      mutedCss: '#5C5853',
      borderCss: 'rgba(28, 27, 25, 0.26)',
      satTintHex: 0xe8e4dc,
      cartoTintHex: 0xffffff,
      seaTintHex: 0x6ea8c9,
      concrete: 0x7d7569,
      fence: 0x363c42,
      baseFill: 0xebe6dc,
      route232: 0x4d473f,
      philadelphi: 0xb45309,
      sinaiBorder: 0x787166,
      watermarkRgba: 'rgba(28, 27, 25, 0.56)',
      watermarkSeaRgba: 'rgba(36, 78, 104, 0.65)',
      watermarkShadow: 'rgba(251, 250, 247, 0.80)',
      nominal: 0x047857,
      c4i: 0x0284c7,
      coverage: 0x0891b2,
      gapAmber: 0xd97706,
      troopBlue: 0x1d4ed8,
      breach: 0xdc2626,
      breachCore: 0xfecaca,
      relief: 0x2563eb,
      disputed: 0xb45309,
      undisclosed: 0x64748b,
      site512: 0x0284c7,
      ghost: 0x475569
    }
  };

  function getBasemapData() { return global.GAZA_BASEMAPS || null; }
  function getBounds() {
    var bm = getBasemapData();
    return (bm && bm.bounds) ? bm.bounds : DEFAULT_BOUNDS;
  }
  function getRegionalBounds() {
    var bm = getBasemapData();
    return (bm && bm.regionalBounds) ? bm.regionalBounds : DEFAULT_REGIONAL_BOUNDS;
  }

  function projectLatLon(lat, lon) {
    var b = getBounds();
    var mx = R_EARTH * (lon * Math.PI / 180.0);
    var my = R_EARTH * Math.log(Math.tan(Math.PI / 4.0 + (lat * Math.PI / 180.0) / 2.0));
    return [(mx - b.centerMercX) / 1000.0, -(my - b.centerMercY) / 1000.0];
  }

  function getLandmarkXZ(id) {
    var bm = getBasemapData();
    if (bm && bm.landmarks && bm.landmarks[id]) {
      return [bm.landmarks[id].x, bm.landmarks[id].z];
    }
    var fb = DEFAULT_LANDMARKS[id];
    return fb ? [fb.x, fb.z] : [0, 0];
  }

  var GEO = {
    barrierPts: [],
    barrierCumLen: [],
    barrierTotalLen: 1,
    philadelphiPts: [],
    sinaiBorderPts: [],
    coastPts: [],
    gazaRingPts: [],
    route232Polylines: []
  };

  function initProjectedGeometry() {
    var bm = getBasemapData();
    var gj = bm && bm.geojson ? bm.geojson : null;

    if (gj && Array.isArray(gj.barrier_line) && gj.barrier_line.length >= 2) {
      GEO.barrierPts = gj.barrier_line.map(function (p) { return projectLatLon(p[0], p[1]); });
    } else {
      GEO.barrierPts = [
        [9.0, -21.9], [15.1, -16.9], [17.7, -14.7], [13.5, -10.0],
        [7.8, -6.55], [4.5, -1.0], [-1.8, 5.8], [-3.2, 13.5], [-8.0, 21.8], [-15.7, 26.9]
      ];
    }

    GEO.barrierCumLen = [0];
    var acc = 0;
    for (var i = 1; i < GEO.barrierPts.length; i++) {
      acc += Math.hypot(GEO.barrierPts[i][0] - GEO.barrierPts[i - 1][0], GEO.barrierPts[i][1] - GEO.barrierPts[i - 1][1]);
      GEO.barrierCumLen.push(acc);
    }
    GEO.barrierTotalLen = acc || 1;

    if (gj && Array.isArray(gj.philadelphi_line) && gj.philadelphi_line.length >= 2) {
      GEO.philadelphiPts = gj.philadelphi_line.map(function (p) { return projectLatLon(p[0], p[1]); });
    } else {
      GEO.philadelphiPts = [[-15.7, 26.9], [-16.74, 23.48], [-21.4, 13.5]];
    }

    /* Real Egypt-Israel international border continuing SSE from Kerem Shalom (31.2201,34.2675 -> 31.1282,34.3121) */
    GEO.sinaiBorderPts = [
      projectLatLon(31.2201, 34.2675),
      projectLatLon(31.1740, 34.2900),
      projectLatLon(31.1282, 34.3121)
    ];

    if (gj && Array.isArray(gj.coast_line) && gj.coast_line.length >= 2) {
      GEO.coastPts = gj.coast_line.map(function (p) { return projectLatLon(p[0], p[1]); });
    } else {
      GEO.coastPts = [[-21.4, 13.5], [9.0, -21.9]];
    }

    if (gj && Array.isArray(gj.gaza_ring) && gj.gaza_ring.length >= 3) {
      GEO.gazaRingPts = gj.gaza_ring.map(function (p) { return projectLatLon(p[0], p[1]); });
    } else {
      GEO.gazaRingPts = GEO.barrierPts.concat(GEO.philadelphiPts.slice(1)).concat(GEO.coastPts.slice(1));
    }

    GEO.route232Polylines = [];
    if (gj && Array.isArray(gj.route232_lines) && gj.route232_lines.length > 0) {
      for (var r = 0; r < gj.route232_lines.length; r++) {
        var seg = gj.route232_lines[r];
        if (Array.isArray(seg) && seg.length >= 2) {
          GEO.route232Polylines.push(seg.map(function (p) { return projectLatLon(p[0], p[1]); }));
        }
      }
    } else {
      GEO.route232Polylines.push([
        [16.8, -21.3], [19.9, -11.3], [13.9, -4.9], [7.6, 3.2], [5.5, 5.6], [2.0, 16.2], [-4.9, 24.7], [-13.7, 26.1]
      ]);
    }
  }

  function sampleBarrierAtFrac(frac) {
    var targetDist = clamp(frac, 0, 1) * GEO.barrierTotalLen;
    var pts = GEO.barrierPts;
    var cum = GEO.barrierCumLen;
    for (var i = 1; i < pts.length; i++) {
      if (cum[i] >= targetDist || i === pts.length - 1) {
        var segLen = (cum[i] - cum[i - 1]) || 1;
        var t = clamp((targetDist - cum[i - 1]) / segLen, 0, 1);
        var x = lerp(pts[i - 1][0], pts[i][0], t);
        var z = lerp(pts[i - 1][1], pts[i][1], t);
        var dx = pts[i][0] - pts[i - 1][0];
        var dz = pts[i][1] - pts[i - 1][1];
        var ang = Math.atan2(dx, dz);
        var len = Math.hypot(dx, dz) || 1;
        var nx = dz / len;
        var nz = -dx / len;
        if (nx + nz * 0.4 < 0) { nx = -nx; nz = -nz; }
        return { x: x, z: z, angle: ang, nx: nx, nz: nz };
      }
    }
    return { x: 0, z: 0, angle: 0, nx: 1, nz: 0 };
  }

  function sliceBarrierSubline(t0, t1, steps) {
    var out = [];
    for (var s = 0; s <= steps; s++) out.push(sampleBarrierAtFrac(lerp(t0, t1, s / steps)));
    return out;
  }

  function getC4iAnchors() {
    var nahal = getLandmarkXZ('nahal-oz');
    var reim = getLandmarkXZ('reim-hq');
    var kiss = getLandmarkXZ('kissufim');
    return [
      { id: 'c4i-sensors',    code: 'N1', x: 7.80,     y: 0.22, z: -6.55 },
      { id: 'c4i-turrets',    code: 'N2', x: 4.50,     y: 0.22, z: -1.10 },
      { id: 'c4i-relays',     code: 'N3', x: kiss[0],  y: 0.24, z: kiss[1] },
      { id: 'c4i-power-aero', code: 'N4', x: nahal[0], y: 2.35, z: nahal[1] },
      { id: 'c4i-nahal-oz',   code: 'N5', x: nahal[0], y: 0.24, z: nahal[1] },
      { id: 'c4i-reim',       code: 'N6', x: reim[0],  y: 0.26, z: reim[1] },
      { id: 'c4i-south-iaf',  code: 'N7', x: 26.50,    y: 0.40, z:  8.50 }
    ];
  }

  var C4I_LINK_PAIRS = [
    [0, 4], [1, 4], [1, 2], [2, 5], [3, 4], [4, 5], [5, 6]
  ];

  var UNMANNED_GAP_SPANS = [
    { id: 'gap-north',    t0: 0.14, t1: 0.27, width: 2.2 },
    { id: 'gap-central',  t0: 0.37, t1: 0.50, width: 2.4 },
    { id: 'gap-kissufim', t0: 0.54, t1: 0.66, width: 2.4 },
    { id: 'gap-niroz',    t0: 0.68, t1: 0.84, width: 3.1 }, // Nir Oz: 0 troops 6h
    { id: 'gap-south',    t0: 0.86, t1: 0.96, width: 2.2 }
  ];

  /* Complete 12-corridor Stage 3 Hamas directional penetration paths from real Gaza launch zones */
  function getBreachFlowPaths() {
    var erez = getLandmarkXZ('erez');
    var sderot = getLandmarkXZ('sderot');
    var kfar = getLandmarkXZ('kfar-aza');
    var nahal = getLandmarkXZ('nahal-oz');
    var beeri = getLandmarkXZ('beeri');
    var reim = getLandmarkXZ('reim-hq');
    var nova = getLandmarkXZ('nova');
    var kiss = getLandmarkXZ('kissufim');
    var niroz = getLandmarkXZ('nir-oz');
    var sufa = getLandmarkXZ('sufa');
    var kerem = getLandmarkXZ('kerem-shalom');
    var gaza = getLandmarkXZ('gaza-city');
    var ky = getLandmarkXZ('khan-younis');

    var bErez = sampleBarrierAtFrac(0.14);
    var bSderot = sampleBarrierAtFrac(0.19);
    var bKfar = sampleBarrierAtFrac(0.28);
    var bNahal = sampleBarrierAtFrac(0.35);
    var bBeeri = sampleBarrierAtFrac(0.46);
    var bNova = sampleBarrierAtFrac(0.55);
    var bReim = sampleBarrierAtFrac(0.59);
    var bKiss = sampleBarrierAtFrac(0.62);
    var bNiroz = sampleBarrierAtFrac(0.75);
    var bSufa = sampleBarrierAtFrac(0.89);
    var bKerem = sampleBarrierAtFrac(0.97);

    return [
      { from: [10.4, -15.6], via: [bErez.x, bErez.z],       to: erez,   arch: 0.55 }, // Beit Hanoun -> Erez
      { from: [10.8, -14.0], via: [bSderot.x, bSderot.z],   to: sderot, arch: 0.85 }, // Beit Hanoun -> Sderot
      { from: [gaza[0] + 1.8, gaza[1] - 2.4], via: [bKfar.x, bKfar.z],   to: kfar,  arch: 0.72 }, // Jabalia/Shuja'iyya -> Kfar Aza
      { from: [gaza[0] + 0.4, gaza[1] - 0.3], via: [bNahal.x, bNahal.z], to: nahal, arch: 0.55 }, // Shuja'iyya -> Nahal Oz
      { from: [1.8, -3.2],   via: [bBeeri.x, bBeeri.z],     to: beeri,  arch: 0.72 }, // Bureij/Nuseirat -> Be'eri
      { from: [-1.4, 1.0],   via: [bNova.x, bNova.z],       to: nova,   arch: 0.80 }, // Nuseirat -> Nova
      { from: [-2.4, 3.4],   via: [bReim.x, bReim.z],       to: reim,   arch: 0.76 }, // Nuseirat/Maghazi -> Re'im HQ
      { from: [-4.6, 5.8],   via: [bKiss.x, bKiss.z],       to: kiss,   arch: 0.55 }, // Deir al-Balah -> Kissufim
      { from: [ky[0] + 2.2, ky[1] + 2.4], via: [bNiroz.x, bNiroz.z], to: niroz, arch: 0.85 }, // Khan Younis/Abasan -> Nir Oz
      { from: [ky[0] + 0.8, ky[1] + 9.2], via: [bSufa.x, bSufa.z],   to: sufa,  arch: 0.70 }, // Khuza'a/E.Rafah -> Sufa
      { from: [-15.2, 22.0], via: [bKerem.x, bKerem.z],     to: kerem,  arch: 0.55 }  // Rafah -> Kerem Shalom
    ];
  }

  var ROUTE232_AMBUSH_LATLON = [
    [31.4956, 34.5588],
    [31.4660, 34.5345],
    [31.4040, 34.4770],
    [31.3860, 34.4580],
    [31.3350, 34.4325],
    [31.3040, 34.4270]
  ];

  var DEFAULT_CAMERA_PRESETS = {
    fortress:            { pos: [ 6, 39, 43],     target: [ 0.5, 0,  3.5] },
    cutaway:             { pos: [12.5, 6.8, 3.0], target: [ 7.8, -0.4, -6.55] },
    zikim:               { pos: [14, 15, -7],     target: [ 9.5, 0.2, -20.5] },
    gaps:                { pos: [14, 52, 46],     target: [ 9.0, 0, -5.0] },
    assault:             { pos: [ 6, 37, 41],     target: [ 1.0, 0,  3.5] },
    synthesis:           { pos: [ 7, 41, 45],     target: [ 1.0, 0,  3.5] },
    perimeter:           { pos: [ 6, 39, 43],     target: [ 0.5, 0,  3.5] },
    regional:            { pos: [14, 52, 46],     target: [ 9.0, 0, -5.0] },
    blinding:            { pos: [12, 14, 10],     target: [ 7.5, 0.6, -4.5] },
    postbattle:          { pos: [ 7, 39, 43],     target: [ 1.5, 0,  3.5] },
    accountability_2025: { pos: [ 9, 36, 40],     target: [ 4.5, 0, -4.0] },
    pmo_secrecy_2025:    { pos: [11, 24, 24],     target: [ 6.0, 0.2, 0.0] },
    money_energy_proof:  { pos: [ 5, 48, 52],     target: [-3.0, 0,  8.0] }
  };

  var ACT5_DIRECTIVE_DEFAULTS = {
    'accountability_2025': {
      stage: 'act5', substage: 'accountability_2025',
      pos: [9, 36, 40], target: [4.5, 0, -4.0],
      highlight_sectors: ['reim-hq', 'nahal-oz', 'zikim'], highlight_nodes: []
    },
    'pmo_secrecy_2025': {
      stage: 'act5', substage: 'pmo_secrecy_2025',
      pos: [11, 24, 24], target: [6.0, 0.2, 0.0],
      highlight_sectors: ['reim-hq', 'nahal-oz', 'kissufim'], highlight_nodes: ['tech-16']
    },
    'money_energy_proof': {
      stage: 'act5', substage: 'money_energy_proof',
      pos: [5, 48, 52], target: [-3.0, 0, 8.0],
      highlight_sectors: ['zikim', 'kerem-shalom'], highlight_nodes: ['fc-20']
    }
  };
  var SCENE_ID_TO_DIRECTIVE = {
    's16': 'accountability_2025',
    's17': 'pmo_secrecy_2025',
    's18': 'money_energy_proof'
  };

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function isFiniteVec3(arr) {
    return Array.isArray(arr) && arr.length >= 3 &&
      isFinite(Number(arr[0])) && isFinite(Number(arr[1])) && isFinite(Number(arr[2]));
  }
  function prefersReducedMotion() {
    try { return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  }
  function probeWebGLSupport() {
    try {
      var testCanvas = document.createElement('canvas');
      var opts = { antialias: true, powerPreference: 'default', failIfMajorPerformanceCaveat: false };
      var gl = testCanvas.getContext('webgl2', opts) ||
               testCanvas.getContext('webgl', opts) ||
               testCanvas.getContext('experimental-webgl', opts);
      return !!(gl && gl.getParameter(gl.VERSION));
    } catch (e) {
      return false;
    }
  }

  function createStyleInjector() {
    var styleId = 'scene-3d-overlay-styles';
    if (document.getElementById(styleId)) return;
    var css = [
      '.s3d-root{position:relative;width:100%;height:100%;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;}',
      '.s3d-root:focus-visible{outline:2px solid var(--accent,#38bdf8);outline-offset:-2px;}',
      '.s3d-canvas{display:block;width:100%;height:100%;}',
      '.s3d-overlay{position:absolute;inset:0;pointer-events:none;overflow:hidden;}',
      '.s3d-leaders{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:2;}',
      '.s3d-pin-label{position:absolute;top:0;left:0;box-sizing:border-box;transform:translate3d(-9999px,-9999px,0);pointer-events:auto;cursor:pointer;z-index:3;',
      '  display:inline-flex;align-items:center;gap:5px;max-width:132px;padding:2px 7px;border-radius:2px;',
      '  font-size:11px;line-height:1.25;font-weight:600;white-space:nowrap;',
      '  border:1px solid var(--s3d-border,rgba(232,228,221,0.26));background:var(--s3d-surface,#1e1c19);color:var(--s3d-text,#E8E4DD);}',
      '@media (max-width:520px){.s3d-pin-label{max-width:112px;font-size:10px;padding:2px 5px;}}',
      '@media (hover:hover){.s3d-pin-label:hover{border-color:var(--s3d-text,#E8E4DD);}}',
      '.s3d-pin-label:focus-visible{outline:2px solid var(--accent,#38bdf8);outline-offset:1px;}',
      '.s3d-pin-label.is-hidden{display:none;opacity:0;visibility:hidden;pointer-events:none;}',
      '.s3d-pin-label.is-highlighted{border-width:1.5px;z-index:4;}',
      '.s3d-pin-bar{width:3px;height:11px;border-radius:1px;flex:0 0 auto;}',
      '.s3d-pin-text{min-width:0;flex:0 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;unicode-bidi:plaintext;}',
      '.s3d-fallback-badge{position:absolute;bottom:10px;inset-inline-start:10px;pointer-events:none;',
      '  padding:4px 9px;border-radius:2px;font-size:11px;line-height:1.3;',
      '  border:1px solid var(--s3d-border,rgba(232,228,221,0.22));background:var(--s3d-surface,#1e1c19);color:var(--s3d-muted,#A39E96);',
      '  unicode-bidi:plaintext;z-index:5;}',
      '@media (prefers-reduced-motion:reduce){.s3d-pin-label{transition:none;}}'
    ].join('\n');
    var el = document.createElement('style');
    el.id = styleId;
    el.textContent = css;
    document.head.appendChild(el);
  }

  /* ========================================================================
     SCENE3D V4 CONTROLLER STATE
     ======================================================================== */
  var state = {
    initialized: false,
    useWebGL: false,
    container: null,
    rootEl: null,
    canvasEl: null,
    overlayEl: null,
    leaderSvgEl: null,
    fallbackBadgeEl: null,
    ctx2d: null,

    theme: 'ink',           // 'ink' | 'paper'
    mapStyle: 'satellite',  // V4 DEFAULT: 'satellite' ('carto' | 'satellite')
    stage: 'fortress',      // 'fortress' | 'gaps' | 'assault' | 'synthesis'
    substage: 'overview',
    closeUp: null,
    compare2018: false,
    pov: 'neutral',
    layers: {
      subterranean: true,
      surface: true,
      c4i: true,
      forces: true,
      anomalies: true
    },

    sim: null,              // null = documented Oct 7 reality | { preset, vars }
    pendingSceneKey: null,
    hasRenderedOnce: false,

    dataset: null,
    uiStrings: {},
    evidenceGraph: null,
    currentTick: null,
    sectors: [],
    sectorStatus: {},
    highlightSectors: {},
    highlightNodes: {},
    selectedPinId: null,
    hoveredPinId: null,

    onSelectPin: null,
    onCameraInteract: null,

    basemapImages: {
      ink: null, paper: null, satellite: null,
      regional_ink: null, regional_paper: null, regional_satellite: null
    },
    basemapTextures: {
      ink: null, paper: null, satellite: null,
      regional_ink: null, regional_paper: null, regional_satellite: null
    },
    vignetteAlphaTex: null,
    seaMaskTex: null,

    cam: {
      pos: [6, 39, 43],
      target: [0.5, 0, 3.5],
      radius: 56,
      theta: 0.14,
      phi: 0.79,
      goalRadius: 56,
      goalTheta: 0.14,
      goalPhi: 0.79,
      goalTarget: [0.5, 0, 3.5],
      tween: null
    },

    pointer: {
      active: false, mode: 'orbit',
      startX: 0, startY: 0, lastX: 0, lastY: 0,
      movedPx: 0, notifiedGesture: false
    },

    pins: [],
    labelPool: [],
    rafId: null,
    resizeObserver: null,
    boundHandlers: null,
    clockPhase: 0,
    lastFrameMs: 0,
    needsRender: true,

    three: {
      renderer: null,
      scene: null,
      camera: null,
      raycaster: null,
      pointerNdc: null,
      regionalBasemapMat: null,
      horizonLandMat: null,
      horizonSeaMat: null,
      basemapMat: null,
      seaUnderlayMat: null,
      watermarkGroup: null,
      watermarkDisposables: [],
      groups: {},
      sectorMeshes: {},
      barrierMat: null,
      coverageFans: [],
      c4iLinks: [],
      c4iNodes: [],
      troops2018Group: null,
      zikimPatrolGroup: null,
      soldierGapsGroup: null,
      huwaraDrainGroup: null,
      localBlindspotsGroup: null,
      ghostJerichoGroup: null,
      site512Group: null,
      nightSimsGroup: null,
      nightSimBeacons: [],
      blindingDronesGroup: null,
      blindingDrones: [],
      breachTicks114Group: null,
      breachFlowsGroup: null,
      breachFlowChevrons: [],
      paragliderObj: null,
      zikimAssaultGroup: null,
      route232AmbushGroup: null,
      reliefLinesGroup: null,
      aerostatGroup: null,
      aerostatMat: null,
      aerostatCable: null,
      gapBandMeshes: [],
      gapMat: null,
      gapEdgeMat: null,
      breachTickMat: null,
      simReinforceGroup: null,
      simSensorFansGroup: null,
      simShortFlowsGroup: null,
      simContainedGroup: null,
      simIafGroup: null,
      simIafChevrons: [],
      simCuasGroup: null,
      simAerostatHaloGroup: null,
      act5AuditGroup: null,
      act5SecrecyGroup: null,
      act5MaritimeGroup: null,
      hitMeshes: [],
      disposables: []
    }
  };

  /* ========================================================================
     V5 COUNTERFACTUAL SCENARIO SIMULATION MODEL
     Presets map 1:1 to dataset.scenario_presets; impact weights come from
     dataset.variables[].impact_weights (structural model, not prophecy).
     ======================================================================== */
  var SIM_PRESET_ALIASES = {
    'oct7_actual': 'oct7_actual',
    'oct7': 'oct7_actual',
    'normal_2021': 'normal_2021',
    'normal_2021_day': 'normal_2021',
    'march_2018': 'march_2018',
    'march_of_return_posture': 'march_2018'
  };
  var SIM_PRESET_DATA_IDS = {
    'oct7_actual': 'oct7_actual',
    'normal_2021': 'normal_2021_day',
    'march_2018': 'march_of_return_posture'
  };
  var SIM_PRESET_FALLBACK_VARS = {
    'oct7_actual': [],
    'normal_2021': ['V1', 'V3', 'V12', 'V10'],
    'march_2018': ['V1', 'V2', 'V3', 'V6', 'V8', 'V9', 'V10', 'V12', 'V13']
  };
  var SIM_TOGGLE_VARS = { v1_troops: 'V1', v4_cuas: 'V4', v3_balloon: 'V3', v8_iaf: 'V8' };
  var ALL_12_SECTOR_IDS = [
    'zikim', 'netiv-haasara', 'erez', 'sderot', 'nahal-oz', 'kfar-aza',
    'beeri', 'reim-hq', 'kissufim', 'nir-oz', 'sufa', 'kerem-shalom'
  ];

  var SIM_DOCUMENTED = {
    troops: 767,              // Gaza Division combat troops on Oct 7 (V1 baseline)
    troopsFullManning: 1500,  // V1 hardened_alt: ~1,500+ divisional combat troops
    troopsHighAlert: 2500,    // March 2018-2019 surge posture (~2,500+ across 65 km)
    surgeBrigades2019: 3,     // March 2019 surge: 3 additional brigades
    attackers: 5000,          // V1 baseline: ~5,000 attackers
    localRatio: 6.5,          // ~6.5:1 local attacker superiority (oct7_actual)
    localRatioNormal: 3.2,    // normal_2021_day projected ~3.2:1
    localRatioSurge: 2.0,     // march_2018 high-alert surge ~2.0:1
    breaches: 114,            // 114 breach points
    gatesForced: 37,          // incl. 37 gates forced open
    referenceCeiling: 8       // Parash Peleshet reference: max 8 breach points
  };

  function normalizeSimState(sim) {
    if (!sim || typeof sim !== 'object') return null;
    var preset = SIM_PRESET_ALIASES[String(sim.preset || 'oct7_actual')] || 'oct7_actual';
    var v = sim.vars || {};
    return {
      preset: preset,
      forceAssaultView: !!sim.forceAssaultView,
      vars: {
        v1_troops: !!v.v1_troops,
        v4_cuas: !!v.v4_cuas,
        v3_balloon: !!v.v3_balloon,
        v8_iaf: !!v.v8_iaf
      }
    };
  }

  function getSimFlags() {
    var s = state.sim;
    if (!s) return null;
    var normal = s.preset === 'normal_2021';
    var march = s.preset === 'march_2018';
    var anyVar = s.vars.v1_troops || s.vars.v4_cuas || s.vars.v3_balloon || s.vars.v8_iaf;
    var isCounterfactual = !!(normal || march || anyVar);
    return {
      preset: s.preset,
      normal: normal,
      march: march,
      force: normal || march || s.vars.v1_troops,
      highAlert: march,
      cuas: s.vars.v4_cuas,
      balloon: normal || march || s.vars.v3_balloon,
      iaf: march || s.vars.v8_iaf,
      v1: s.vars.v1_troops,
      v3: s.vars.v3_balloon,
      v4: s.vars.v4_cuas,
      v8: s.vars.v8_iaf,
      forceAssaultView: !!s.forceAssaultView,
      isCounterfactual: isCounterfactual,
      activeView: !!(isCounterfactual || s.forceAssaultView)
    };
  }

  /* Deterministic V6 12-sector battle/containment status engine across all 3 scenarios + 4 variables */
  function computeSimulatedSectorStatuses(simFlags) {
    var map = {};
    var i, sid;
    if (!simFlags) {
      for (i = 0; i < ALL_12_SECTOR_IDS.length; i++) map[ALL_12_SECTOR_IDS[i]] = 'breached';
      return map;
    }

    if (simFlags.highAlert) {
      /* march_2018: 10 emerald holding + 2 border-line amber friction (erez, nahal-oz) + 0 breached */
      for (i = 0; i < ALL_12_SECTOR_IDS.length; i++) {
        sid = ALL_12_SECTOR_IDS[i];
        map[sid] = (sid === 'erez' || sid === 'nahal-oz') ? 'alert' : 'holding';
      }
      return map;
    }

    if (simFlags.normal) {
      /* normal_2021: 5 emerald holding + 7 amber contested + 0 overrun */
      var normHold = { 'zikim': 1, 'sderot': 1, 'reim-hq': 1, 'sufa': 1, 'kerem-shalom': 1 };
      for (i = 0; i < ALL_12_SECTOR_IDS.length; i++) {
        sid = ALL_12_SECTOR_IDS[i];
        map[sid] = normHold[sid] ? 'holding' : 'alert';
      }
      if (simFlags.cuas) { map['nahal-oz'] = 'holding'; map['kissufim'] = 'holding'; }
      if (simFlags.iaf) { map['beeri'] = 'holding'; map['nir-oz'] = 'holding'; }
      return map;
    }

    /* oct7_actual baseline: 12/12 breached, upgraded selectively by individual V1/V4/V3/V8 toggles */
    for (i = 0; i < ALL_12_SECTOR_IDS.length; i++) map[ALL_12_SECTOR_IDS[i]] = 'breached';
    if (simFlags.v1) {
      map['zikim'] = 'holding';
      map['kerem-shalom'] = 'holding';
      map['sderot'] = 'alert';
      map['sufa'] = 'alert';
    }
    if (simFlags.v4) {
      if (map['nahal-oz'] === 'breached') map['nahal-oz'] = 'alert';
      if (map['reim-hq'] === 'breached') map['reim-hq'] = 'alert';
      if (map['kissufim'] === 'breached') map['kissufim'] = 'alert';
    }
    if (simFlags.v8) {
      if (map['beeri'] === 'breached') map['beeri'] = 'alert';
      if (map['nir-oz'] === 'breached') map['nir-oz'] = 'alert';
    }
    if (simFlags.v3) {
      if (map['zikim'] === 'breached') map['zikim'] = 'alert';
      if (map['netiv-haasara'] === 'breached') map['netiv-haasara'] = 'alert';
    }
    return map;
  }

  function getEffectiveSectorStatus(sectorId) {
    var f = getSimFlags();
    if (f && f.activeView) {
      var simMap = computeSimulatedSectorStatuses(f);
      return simMap[sectorId] || 'holding';
    }
    return state.sectorStatus[sectorId] || 'holding';
  }

  function getSimHardenedVarIds() {
    var s = state.sim;
    if (!s) return [];
    var ids = [];
    var presets = state.dataset && Array.isArray(state.dataset.scenario_presets) ? state.dataset.scenario_presets : [];
    var dataId = SIM_PRESET_DATA_IDS[s.preset];
    var found = null;
    for (var i = 0; i < presets.length; i++) {
      if (presets[i].id === dataId) { found = presets[i]; break; }
    }
    var base = found && Array.isArray(found.active_hardened_vars) ? found.active_hardened_vars : SIM_PRESET_FALLBACK_VARS[s.preset];
    for (var b = 0; b < base.length; b++) if (ids.indexOf(base[b]) === -1) ids.push(base[b]);
    var tKeys = Object.keys(SIM_TOGGLE_VARS);
    for (var t = 0; t < tKeys.length; t++) {
      if (s.vars[tKeys[t]] && ids.indexOf(SIM_TOGGLE_VARS[tKeys[t]]) === -1) ids.push(SIM_TOGGLE_VARS[tKeys[t]]);
    }
    return ids;
  }

  function computeSimResilience(hardenedIds) {
    var dims = ['early_warning', 'optics_comms', 'barrier_hold', 'c2_survival', 'response_speed'];
    var vars = state.dataset && Array.isArray(state.dataset.variables) ? state.dataset.variables : [];
    var out = {};
    for (var d = 0; d < dims.length; d++) {
      var total = 0, hard = 0;
      for (var i = 0; i < vars.length; i++) {
        var w = vars[i].impact_weights && Number(vars[i].impact_weights[dims[d]]);
        if (!isFinite(w)) continue;
        total += w;
        if (hardenedIds.indexOf(vars[i].id) !== -1) hard += w;
      }
      out[dims[d]] = total > 0 ? Math.round((hard / total) * 100) : 0;
    }
    return out;
  }

  function computeSimulationMetrics() {
    var f = getSimFlags();
    var hardened = getSimHardenedVarIds();
    var res = computeSimResilience(hardened);
    var sectorStatuses = computeSimulatedSectorStatuses(f);
    var holding = 0, contested = 0, breached = 0;
    for (var i = 0; i < ALL_12_SECTOR_IDS.length; i++) {
      var st = sectorStatuses[ALL_12_SECTOR_IDS[i]];
      if (st === 'holding') holding++;
      else if (st === 'alert') contested++;
      else breached++;
    }

    if (!f || !f.isCounterfactual) {
      return {
        isCounterfactual: false,
        preset: f ? f.preset : 'oct7_actual',
        presetDataId: f ? SIM_PRESET_DATA_IDS[f.preset] : 'oct7_actual',
        hardenedVars: hardened,
        epistemic: 'official',
        modeled: false,
        holding: 0,
        contested: 0,
        breached: 12,
        sectorStatuses: sectorStatuses,
        troops: SIM_DOCUMENTED.troops,
        surgeBrigades: 0,
        attackers: SIM_DOCUMENTED.attackers,
        localRatio: SIM_DOCUMENTED.localRatio,
        localRatioQualifier: 'approx',
        c4i: 'fractured',
        c2Pct: 18,
        c4iIntegrity: 18,
        breaches: SIM_DOCUMENTED.breaches,
        breachesContained: false,
        gatesForced: SIM_DOCUMENTED.gatesForced,
        route232State: 'cut',
        depthState: 'deep_inland',
        resilience: res
      };
    }

    var troops = f.highAlert
      ? SIM_DOCUMENTED.troopsHighAlert
      : (f.force ? SIM_DOCUMENTED.troopsFullManning : SIM_DOCUMENTED.troops);
    var localRatio = f.highAlert
      ? SIM_DOCUMENTED.localRatioSurge
      : (f.force ? SIM_DOCUMENTED.localRatioNormal : SIM_DOCUMENTED.localRatio);

    var c2Pct = 18;
    if (f.highAlert) c2Pct = f.cuas ? 94 : 88;
    else if (f.normal) c2Pct = clamp(62 + (f.cuas ? 22 : 0) + (f.iaf ? 6 : 0), 18, 95);
    else c2Pct = clamp(18 + (f.v4 ? 44 : 0) + (f.v3 ? 14 : 0) + (f.v1 ? 12 : 0) + (f.v8 ? 10 : 0), 18, 92);

    var c4iProtected = f.cuas || f.highAlert;
    var c4i = (c4iProtected || c2Pct >= 75) ? 'nominal' : (c2Pct >= 42 ? 'degraded' : 'fractured');

    var breaches;
    if (f.highAlert) breaches = 0;
    else if (f.normal) breaches = Math.max(12, 48 - (f.cuas ? 16 : 0) - (f.iaf ? 12 : 0));
    else breaches = Math.max(18, Math.round(SIM_DOCUMENTED.breaches * (1 - (f.v1 ? 0.42 : 0) - (f.v4 ? 0.20 : 0) - (f.v8 ? 0.16 : 0) - (f.v3 ? 0.08 : 0))));

    var route232State = (f.highAlert || f.iaf) ? 'open' : (f.normal || f.v1 ? 'contested' : 'cut');
    var depthState = f.highAlert ? 'fence_contained' : ((f.normal || f.v1) ? 'perimeter_belt' : (f.v8 || f.v4 ? 'interdicted' : 'deep_inland'));

    return {
      isCounterfactual: true,
      preset: f.preset,
      presetDataId: SIM_PRESET_DATA_IDS[f.preset],
      hardenedVars: hardened,
      epistemic: 'counterfactual',
      modeled: true,
      holding: holding,
      contested: contested,
      breached: breached,
      sectorStatuses: sectorStatuses,
      troops: troops,
      surgeBrigades: f.highAlert ? SIM_DOCUMENTED.surgeBrigades2019 : 0,
      attackers: SIM_DOCUMENTED.attackers,
      localRatio: localRatio,
      localRatioQualifier: f.highAlert ? 'lte' : 'approx',
      c4i: c4i,
      c2Pct: c2Pct,
      c4iIntegrity: c2Pct,
      breaches: breaches,
      breachesContained: !!f.highAlert,
      gatesForced: f.highAlert ? 0 : null,
      route232State: route232State,
      depthState: depthState,
      resilience: res
    };
  }

  function getPalette() { return THEMES[state.theme === 'paper' ? 'paper' : 'ink']; }
  function getActiveBasemapKey() {
    if (state.mapStyle === 'satellite') return 'satellite';
    return state.theme === 'paper' ? 'paper' : 'ink';
  }
  function uiText(key, fallback) {
    if (state.uiStrings && typeof state.uiStrings[key] === 'string' && state.uiStrings[key].length > 0) {
      return state.uiStrings[key];
    }
    return fallback;
  }

  function detectLangFromUI() {
    var g = uiText('map_gaza', '');
    if (/[\u0600-\u06FF]/.test(g)) return 'ar';
    if (/[\u0590-\u05FF]/.test(g)) return 'he';
    return 'en';
  }

  function getGroundWatermarkSpecs() {
    var lang = detectLangFromUI();
    var egyptLbl = lang === 'ar' ? 'مصر — سيناء' : (lang === 'he' ? 'מצרים (סיני)' : 'Egypt (Sinai)');
    var seaLbl = uiText('map_mediterranean', lang === 'ar' ? 'البحر المتوسط' : (lang === 'he' ? 'הים התיכון' : 'Mediterranean Sea'));
    var gazaLbl = uiText('map_gaza', lang === 'ar' ? 'قطاع غزة' : (lang === 'he' ? 'רצועת עזה' : 'Gaza Strip'));
    var envLbl = uiText('map_israel', lang === 'ar' ? 'غلاف غزة / النقب' : (lang === 'he' ? 'עוטף עזה' : 'Gaza Envelope'));
    return [
      { id: 'wm-sea',   text: seaLbl,   x: -13.5, z: -13.0, w: 18.0, h: 4.5, rotY: 0.62,  isSea: true },
      { id: 'wm-egypt', text: egyptLbl, x: -21.5, z:  25.5, w: 15.0, h: 3.8, rotY: 0,     isSea: false },
      { id: 'wm-gaza',  text: gazaLbl,  x:  -5.4, z:   1.4, w: 12.5, h: 3.2, rotY: 0.62,  isSea: false },
      { id: 'wm-env',   text: envLbl,   x:  20.5, z:  14.5, w: 16.5, h: 4.0, rotY: 0,     isSea: false }
    ];
  }

  function vecToSpherical(pos, target) {
    var dx = pos[0] - target[0], dy = pos[1] - target[1], dz = pos[2] - target[2];
    var r = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (r < 0.001) r = 10;
    var phi = Math.acos(clamp(dy / r, -0.99, 0.99));
    var theta = Math.atan2(dx, dz);
    return {
      radius: clamp(r, CAM_LIMITS.minR, CAM_LIMITS.maxR),
      theta: theta,
      phi: clamp(phi, CAM_LIMITS.minPhi, CAM_LIMITS.maxPhi)
    };
  }

  function sphericalToPos(target, r, theta, phi) {
    var sinPhi = Math.sin(phi);
    return [
      target[0] + r * sinPhi * Math.sin(theta),
      target[1] + r * Math.cos(phi),
      target[2] + r * sinPhi * Math.cos(theta)
    ];
  }

  function setCameraImmediate(pos, target) {
    var sph = vecToSpherical(pos, target);
    state.cam.target = [target[0], target[1], target[2]];
    state.cam.goalTarget = [target[0], target[1], target[2]];
    state.cam.radius = sph.radius;
    state.cam.theta = sph.theta;
    state.cam.phi = sph.phi;
    state.cam.goalRadius = sph.radius;
    state.cam.goalTheta = sph.theta;
    state.cam.goalPhi = sph.phi;
    state.cam.pos = sphericalToPos(state.cam.target, sph.radius, sph.theta, sph.phi);
    state.cam.tween = null;
    state.needsRender = true;
  }

  /* ========================================================================
     SMOOTH EDGE-FEATHERED VIGNETTE ALPHA MASK & COASTLINE-CLIPPED SEA MASK
     ======================================================================== */
  function evalVignetteFactor(u, v) {
    var border = 0.14; // Smooth 14% feathered vignette on all 4 edges (zero floating cliff)
    var dx = Math.min(u, 1 - u);
    var dy = Math.min(v, 1 - v);
    var fx = dx < border ? 0.5 - 0.5 * Math.cos((dx / border) * Math.PI) : 1.0;
    var fy = dy < border ? 0.5 - 0.5 * Math.cos((dy / border) * Math.PI) : 1.0;
    var rx = (u - 0.5) * 2.0;
    var ry = (v - 0.5) * 2.0;
    var rDist = Math.hypot(rx, ry);
    var fCorner = rDist > 1.15 ? clamp(1.0 - (rDist - 1.15) / 0.28, 0, 1) : 1.0;
    return clamp(fx * fy * fCorner, 0, 1);
  }

  function getMediterraneanSeaPolygonXZ() {
    var rb = getRegionalBounds();
    var minX = rb.offsetXKm - rb.widthKm / 2;
    var minZ = rb.offsetZKm - rb.heightKm / 2;
    /* Authoritative Eastern Mediterranean coastline across full 391x391 km regional Earth */
    var portSaid = projectLatLon(31.26, 32.34);
    var bardawilW = projectLatLon(31.08, 32.65);
    var bardawilE = projectLatLon(31.22, 33.30);
    var elArish = projectLatLon(31.14, 33.80);
    var sheikhZuweid = projectLatLon(31.24, 34.11);
    var ashkelon = projectLatLon(31.68, 34.55);
    var ashdod = projectLatLon(31.82, 34.64);
    var telAviv = projectLatLon(32.09, 34.77);
    var netanya = projectLatLon(32.33, 34.85);
    var haifa = projectLatLon(32.83, 34.97);
    var nahariya = projectLatLon(33.14, 35.10);

    var pts = [[minX, minZ], [minX, portSaid[1]], portSaid, bardawilW, bardawilE, elArish, sheikhZuweid];
    for (var i = 0; i < GEO.coastPts.length; i++) pts.push(GEO.coastPts[i]);
    pts.push(ashkelon, ashdod, telAviv, netanya, haifa, [nahariya[0], minZ]);
    return pts;
  }

  function buildVignetteAlphaTexture(THREE) {
    if (state.vignetteAlphaTex) return state.vignetteAlphaTex;
    try {
      var size = 256;
      var c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      var ctx = c.getContext('2d');
      if (!ctx || typeof ctx.createImageData !== 'function') return null;

      var imgData = ctx.createImageData(size, size);
      var data = imgData.data;
      for (var y = 0; y < size; y++) {
        var v = y / (size - 1);
        for (var x = 0; x < size; x++) {
          var u = x / (size - 1);
          var val = Math.round(evalVignetteFactor(u, v) * 255);
          var idx = (y * size + x) * 4;
          data[idx] = val;
          data[idx + 1] = val;
          data[idx + 2] = val;
          data[idx + 3] = 255;
        }
      }
      ctx.putImageData(imgData, 0, 0);

      var tex = new THREE.CanvasTexture(c);
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.needsUpdate = true;
      state.vignetteAlphaTex = tex;
      return tex;
    } catch (e) {
      return null;
    }
  }

  function buildSeaMaskTexture(THREE) {
    if (state.seaMaskTex) return state.seaMaskTex;
    try {
      var size = 256;
      var rb = getRegionalBounds();
      var minX = rb.offsetXKm - rb.widthKm / 2;
      var minZ = rb.offsetZKm - rb.heightKm / 2;
      var c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      var ctx = c.getContext('2d');
      if (!ctx || typeof ctx.fillRect !== 'function' || typeof ctx.getImageData !== 'function') return null;

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, size, size);

      var poly = getMediterraneanSeaPolygonXZ();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      for (var i = 0; i < poly.length; i++) {
        var px = ((poly[i][0] - minX) / rb.widthKm) * size;
        var py = ((poly[i][1] - minZ) / rb.heightKm) * size;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      var imgData = ctx.getImageData(0, 0, size, size);
      var data = imgData.data;
      for (var y = 0; y < size; y++) {
        var v = y / (size - 1);
        var dy = Math.min(v, 1 - v);
        var fy = dy < 0.04 ? dy / 0.04 : 1.0;
        for (var x = 0; x < size; x++) {
          var idx = (y * size + x) * 4;
          if (data[idx] === 0) continue;
          var u = x / (size - 1);
          var dx = Math.min(u, 1 - u);
          var fx = dx < 0.04 ? dx / 0.04 : 1.0;
          var val = Math.round(data[idx] * fx * fy);
          data[idx] = val;
          data[idx + 1] = val;
          data[idx + 2] = val;
          data[idx + 3] = 255;
        }
      }
      ctx.putImageData(imgData, 0, 0);

      var tex = new THREE.CanvasTexture(c);
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.needsUpdate = true;
      state.seaMaskTex = tex;
      return tex;
    } catch (e) {
      return null;
    }
  }

  function preloadBasemapAssets() {
    var bm = getBasemapData();
    if (!bm || !bm.images) return;
    if (typeof global.Image !== 'function') return;

    var keys = ['ink', 'paper', 'satellite', 'regional_ink', 'regional_paper', 'regional_satellite'];
    for (var i = 0; i < keys.length; i++) {
      (function (k) {
        if (state.basemapImages[k] || !bm.images[k]) return;
        var img = new global.Image();
        img.onload = function () {
          state.basemapImages[k] = img;
          if (state.useWebGL && global.THREE) {
            var THREE = global.THREE;
            var tex = new THREE.Texture(img);
            tex.generateMipmaps = false;
            tex.minFilter = THREE.LinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.wrapS = THREE.ClampToEdgeWrapping;
            tex.wrapT = THREE.ClampToEdgeWrapping;
            if (state.three.renderer && state.three.renderer.capabilities &&
                typeof state.three.renderer.capabilities.getMaxAnisotropy === 'function') {
              tex.anisotropy = Math.min(8, state.three.renderer.capabilities.getMaxAnisotropy() || 1);
            }
            tex.needsUpdate = true;
            state.basemapTextures[k] = tex;
            var activeKey = getActiveBasemapKey();
            if (k === activeKey || k === ('regional_' + activeKey)) applyActiveBasemapTexture();
          }
          state.needsRender = true;
        };
        img.src = bm.images[k];
      })(keys[i]);
    }
  }

  function applyActiveBasemapTexture() {
    if (!state.useWebGL || !state.three.basemapMat) return;
    var key = getActiveBasemapKey();
    var tex = state.basemapTextures[key];
    var regTex = state.basemapTextures['regional_' + key];
    var pal = getPalette();
    var activeTint = state.mapStyle === 'satellite' ? pal.satTintHex : pal.cartoTintHex;

    if (state.three.regionalBasemapMat) {
      if (regTex) {
        state.three.regionalBasemapMat.map = regTex;
        state.three.regionalBasemapMat.color.setHex(activeTint);
      } else {
        state.three.regionalBasemapMat.map = null;
        state.three.regionalBasemapMat.color.setHex(pal.bgHex);
      }
      state.three.regionalBasemapMat.needsUpdate = true;
    }

    if (tex) {
      state.three.basemapMat.map = tex;
      state.three.basemapMat.color.setHex(activeTint);
      state.three.basemapMat.needsUpdate = true;
    } else {
      state.three.basemapMat.map = null;
      state.three.basemapMat.color.setHex(pal.bgHex);
      state.three.basemapMat.needsUpdate = true;
    }

    if (state.three.horizonLandMat) {
      var hLandHex = state.mapStyle === 'satellite'
        ? (state.theme === 'paper' ? 0xd2be9a : 0x9c8868)
        : (state.theme === 'paper' ? 0xededed : 0x464648);
      state.three.horizonLandMat.color.setHex(hLandHex);
    }
    if (state.three.horizonSeaMat) {
      var hSeaHex = state.mapStyle === 'satellite'
        ? (state.theme === 'paper' ? 0x2f5a74 : 0x0e2a3b)
        : (state.theme === 'paper' ? 0x99b8ca : 0x264357);
      state.three.horizonSeaMat.color.setHex(hSeaHex);
    }

    if (state.three.seaUnderlayMat) {
      state.three.seaUnderlayMat.color.setHex(pal.seaTintHex);
      state.three.seaUnderlayMat.opacity = state.mapStyle === 'satellite'
        ? (state.theme === 'paper' ? 0.20 : 0.32)
        : (state.theme === 'paper' ? 0.28 : 0.42);
    }
    if (state.three.scene) {
      state.three.scene.background.setHex(pal.bgHex);
      if (state.three.scene.fog) {
        state.three.scene.fog.color.setHex(pal.bgHex);
        state.three.scene.fog.density = state.mapStyle === 'satellite' ? 0.00085 : 0.0010;
      }
    }
    state.needsRender = true;
  }

  /* ========================================================================
     GROUND-PLANE CARTOGRAPHIC WATERMARKS (SEA, EGYPT/SINAI, GAZA, ENVELOPE)
     Flat y=0.04 map typography — NEVER collides with clickable 3D pins
     ======================================================================== */
  function rebuildGroundWatermarks() {
    if (!state.useWebGL || !state.three.watermarkGroup || !global.THREE) return;
    var THREE = global.THREE;
    var grp = state.three.watermarkGroup;

    while (grp.children.length > 0) grp.remove(grp.children[0]);
    for (var d = 0; d < state.three.watermarkDisposables.length; d++) {
      try { state.three.watermarkDisposables[d].dispose(); } catch (e) { /* noop */ }
    }
    state.three.watermarkDisposables = [];

    var pal = getPalette();
    var specs = getGroundWatermarkSpecs();

    for (var i = 0; i < specs.length; i++) {
      var sp = specs[i];
      try {
        var c = document.createElement('canvas');
        c.width = 512;
        c.height = 128;
        var ctx = c.getContext('2d');
        if (!ctx || typeof ctx.fillText !== 'function') continue;

        ctx.clearRect(0, 0, c.width, c.height);
        ctx.font = '600 34px "Segoe UI Variable", "Segoe UI", "Cairo", "Heebo", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = pal.watermarkShadow;
        ctx.shadowBlur = 8;
        ctx.fillStyle = sp.isSea ? pal.watermarkSeaRgba : pal.watermarkRgba;
        ctx.fillText(sp.text, c.width / 2, c.height / 2);

        var tex = new THREE.CanvasTexture(c);
        tex.generateMipmaps = false;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.needsUpdate = true;

        var geom = new THREE.PlaneGeometry(sp.w, sp.h);
        var mat = new THREE.MeshBasicMaterial({
          map: tex, transparent: true, opacity: 0.78, depthWrite: false
        });
        var mesh = new THREE.Mesh(geom, mat);
        mesh.rotation.x = -Math.PI / 2;
        mesh.rotation.z = sp.rotY || 0;
        mesh.position.set(sp.x, 0.04, sp.z);
        mesh.renderOrder = -4;
        grp.add(mesh);

        state.three.watermarkDisposables.push(tex, geom, mat);
      } catch (err) { /* headless canvas without fillText gracefully skipped */ }
    }
    state.needsRender = true;
  }

  /* ========================================================================
     DATA, SECTOR STATUSES & PIN CATALOG
     ======================================================================== */
  function computeSectorStatuses(tickObj, sectors) {
    var map = {};
    var list = Array.isArray(sectors) ? sectors : state.sectors;
    for (var i = 0; i < list.length; i++) map[list[i].id] = 'holding';

    if (!tickObj || state.stage === 'fortress' || state.stage === 'gaps') {
      if (state.stage === 'gaps' && state.substage === 'night_sims') {
        map['reim-hq'] = 'alert';
        map['nahal-oz'] = 'alert';
      }
      return map;
    }

    var ticks = (state.dataset && Array.isArray(state.dataset.timeline_ticks))
      ? state.dataset.timeline_ticks : [];
    var targetIdx = -1;
    for (var t = 0; t < ticks.length; t++) {
      if ((tickObj.id && ticks[t].id === tickObj.id) ||
          (tickObj.time_code && ticks[t].time_code === tickObj.time_code)) {
        targetIdx = t;
        break;
      }
    }

    if (targetIdx >= 0) {
      for (var k = 0; k <= targetIdx; k++) {
        var tk = ticks[k];
        var ph = tk.phase || 'overnight';
        var act = Array.isArray(tk.active_sectors) ? tk.active_sectors : [];
        for (var a = 0; a < act.length; a++) {
          var sid = act[a];
          if (ph === 'overnight') {
            if (map[sid] === 'holding') map[sid] = 'alert';
          } else if (ph === 'blinding' || ph === 'breach' || ph === 'collapse') {
            map[sid] = 'breached';
          } else if (ph === 'relief') {
            map[sid] = 'relief';
          }
        }
      }
    } else {
      var actSingle = Array.isArray(tickObj.active_sectors) ? tickObj.active_sectors : [];
      var phase = tickObj.phase || 'overnight';
      for (var s = 0; s < actSingle.length; s++) {
        if (phase === 'overnight') map[actSingle[s]] = 'alert';
        else if (phase === 'relief') map[actSingle[s]] = 'relief';
        else map[actSingle[s]] = 'breached';
      }
    }
    return map;
  }

  function findEvidenceNode(id) {
    var g = state.evidenceGraph || (state.dataset && state.dataset.evidence_graph);
    if (!g || !Array.isArray(g.nodes)) return null;
    for (var i = 0; i < g.nodes.length; i++) {
      if (g.nodes[i].id === id) return g.nodes[i];
    }
    return null;
  }

  function findAnomaly(id) {
    var list = state.dataset && Array.isArray(state.dataset.anomalies_registry)
      ? state.dataset.anomalies_registry : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function hideLabelEl(lbl) {
    if (!lbl) return;
    lbl.classList.add('is-hidden');
    lbl.classList.remove('is-highlighted');
    lbl.setAttribute('aria-hidden', 'true');
    lbl.tabIndex = -1;
    lbl.style.opacity = '';
    lbl.style.borderColor = '';
    lbl.style.transform = 'translate3d(-9999px,-9999px,0)';
    if (lbl.removeAttribute) lbl.removeAttribute('data-pin-id');
    var txt = lbl.querySelector ? lbl.querySelector('.s3d-pin-text') : null;
    if (txt && txt.textContent !== '') txt.textContent = '';
  }

  function ensureLabelPool(count) {
    if (!state.overlayEl) return;
    var lang = detectLangFromUI();
    var dirStr = (lang === 'ar' || lang === 'he') ? 'rtl' : 'ltr';
    while (state.labelPool.length < count) {
      var el = document.createElement('button');
      el.type = 'button';
      el.className = 's3d-pin-label is-hidden';
      el.setAttribute('dir', dirStr);
      el.setAttribute('aria-hidden', 'true');
      el.tabIndex = -1;
      el.innerHTML = '<span class="s3d-pin-bar"></span><span class="s3d-pin-text"></span>';
      (function (btnEl) {
        btnEl.addEventListener('click', function (ev) {
          ev.stopPropagation();
          var pid = btnEl.getAttribute('data-pin-id');
          if (pid) selectPin(pid);
        });
      })(el);
      state.overlayEl.appendChild(el);
      state.labelPool.push(el);
    }
    for (var i = 0; i < state.labelPool.length; i++) {
      state.labelPool[i].setAttribute('dir', dirStr);
      hideLabelEl(state.labelPool[i]);
    }
  }

  function getShortPinLabel(id, fallback) {
    var lang = detectLangFromUI();
    var tbl = SHORT_PIN_LABELS[lang] || SHORT_PIN_LABELS.en;
    if (tbl && tbl[id]) return tbl[id];
    return fallback || id;
  }

  function rebuildPinsCatalog() {
    var pins = [];
    var sectors = Array.isArray(state.sectors) ? state.sectors : [];
    var priorityMajor = {
      'nahal-oz': 210, 'reim-hq': 200, 'zikim': 190, 'nir-oz': 185,
      'sderot': 180, 'beeri': 175, 'erez': 165, 'kerem-shalom': 160
    };

    for (var i = 0; i < sectors.length; i++) {
      var sec = sectors[i];
      var xz = getLandmarkXZ(sec.id);
      var evNode = findEvidenceNode(sec.id);
      pins.push({
        id: sec.id,
        kind: 'sector',
        layerKey: 'surface',
        label: sec.name || sec.id,
        shortLabel: getShortPinLabel(sec.id, sec.name || sec.id),
        worldPos: [xz[0], 0.36, xz[1]],
        epistemic: sec.epistemic || 'official',
        povs: (evNode && evNode.povs) || ['conceptzia', 'tech_neglect', 'anomalies_accountability'],
        basePriority: priorityMajor[sec.id] || 120
      });
    }

    var an1 = findAnomaly('AN1');
    var an4 = findAnomaly('AN4');
    var an7 = findAnomaly('AN7');
    var siteNode = findEvidenceNode('fc-20');
    var relayNode = findEvidenceNode('tech-16');

    var novaXZ = getLandmarkXZ('nova');
    var nahalXZ = getLandmarkXZ('nahal-oz');
    var kissXZ = getLandmarkXZ('kissufim');

    pins.push({
      id: 'AN1',
      kind: 'anomaly',
      layerKey: 'forces',
      stages: ['gaps', 'synthesis'],
      label: uiText('westbank_drain_label', (an1 && an1.title) || 'West Bank / Huwara (16:1)'),
      shortLabel: getShortPinLabel('AN1', 'Huwara (16:1)'),
      worldPos: [34.0, 0.85, -37.0],
      epistemic: (an1 && an1.epistemic) || 'official',
      povs: ['conceptzia', 'anomalies_accountability'],
      basePriority: 165
    });

    pins.push({
      id: 'fc-20',
      kind: 'contractor',
      layerKey: 'forces',
      stages: ['gaps', 'synthesis'],
      label: uiText('site512_label', (siteNode && siteNode.short_label) || 'Site 512 ($35.89M, Aug 2023)'),
      shortLabel: getShortPinLabel('fc-20', 'Site 512'),
      worldPos: [10.5, 0.85, 38.5],
      epistemic: (siteNode && siteNode.epistemic) || 'investigative',
      povs: ['tech_neglect', 'anomalies_accountability'],
      basePriority: 155
    });

    pins.push({
      id: 'AN4',
      kind: 'anomaly',
      layerKey: 'anomalies',
      stages: ['gaps', 'assault', 'synthesis'],
      label: uiText('map_nova', (an4 && an4.title) || 'Nova Site (Re\'im)'),
      shortLabel: getShortPinLabel('AN4', 'Nova Site'),
      worldPos: [novaXZ[0], 0.36, novaXZ[1]],
      epistemic: (an4 && an4.epistemic) || 'official',
      povs: ['anomalies_accountability', 'conceptzia'],
      basePriority: 170
    });

    pins.push({
      id: 'AN7',
      kind: 'anomaly',
      layerKey: 'c4i',
      stages: ['fortress', 'gaps', 'assault', 'synthesis'],
      label: (an7 && an7.title) || 'SkyStar Aerostat',
      shortLabel: getShortPinLabel('AN7', 'SkyStar'),
      worldPos: [nahalXZ[0], 2.45, nahalXZ[1]],
      epistemic: 'official',
      povs: ['tech_neglect', 'anomalies_accountability'],
      basePriority: 132
    });

    pins.push({
      id: 'tech-16',
      kind: 'tech',
      layerKey: 'c4i',
      stages: ['fortress', 'assault', 'synthesis'],
      label: (relayNode && relayNode.short_label) || 'Exposed C4I Relay Masts',
      shortLabel: getShortPinLabel('tech-16', 'C4I Relay'),
      worldPos: [kissXZ[0], 0.48, kissXZ[1]],
      epistemic: 'investigative',
      povs: ['tech_neglect'],
      basePriority: 118
    });

    state.pins = pins;
    ensureLabelPool(pins.length);
  }

  function selectPin(pinId) {
    state.selectedPinId = pinId;
    state.needsRender = true;
    updatePinVisualStates();
    updateOverlayLabels();
    if (typeof state.onSelectPin === 'function') state.onSelectPin(pinId);
  }

  function isPinLayerVisible(pin) {
    if (!state.layers.anomalies && pin.kind === 'anomaly') return false;
    if (pin.layerKey && state.layers[pin.layerKey] === false) return false;
    if (Array.isArray(pin.stages) && pin.stages.indexOf(state.stage) === -1) {
      if (!state.highlightNodes[pin.id] && state.selectedPinId !== pin.id) return false;
    }
    return true;
  }

  function isPinPovActive(pin) {
    if (state.pov === 'neutral') return true;
    if (state.highlightNodes[pin.id] || state.highlightSectors[pin.id]) return true;
    return Array.isArray(pin.povs) && pin.povs.indexOf(state.pov) !== -1;
  }

  function getPinColorCss(pin) {
    var pal = getPalette();
    if (pin.kind === 'sector') {
      var st = getEffectiveSectorStatus(pin.id);
      if (st === 'breached') return '#ef4444';
      if (st === 'alert') return '#f59e0b';
      if (st === 'relief') return '#3b82f6';
      return pal.nominal === 0x10b981 ? '#10b981' : '#047857';
    }
    if (pin.id === 'AN4') {
      var sf = getSimFlags();
      if (sf && sf.activeView) {
        if (sf.highAlert) return pal.nominal === 0x10b981 ? '#10b981' : '#047857';
        if (sf.iaf || sf.normal) return '#f59e0b';
        return '#ef4444';
      }
    }
    if (pin.epistemic === 'disputed') return '#f59e0b';
    if (pin.epistemic === 'investigative') return '#38bdf8';
    if (pin.epistemic === 'undisclosed') return '#94a3b8';
    return pal.nominal === 0x10b981 ? '#10b981' : '#047857';
  }

  /* ========================================================================
     THREE.JS PROCEDURAL GEOMETRY HELPERS (TAPERED ARROWS & CRISP RIBBONS)
     ======================================================================== */
  function trackDisposable(obj) {
    state.three.disposables.push(obj);
    return obj;
  }

  function disposeSceneObjects() {
    var T = state.three;
    for (var i = 0; i < T.disposables.length; i++) {
      var d = T.disposables[i];
      if (d && typeof d.dispose === 'function') {
        try { d.dispose(); } catch (e) { /* noop */ }
      }
    }
    for (var w = 0; w < T.watermarkDisposables.length; w++) {
      try { T.watermarkDisposables[w].dispose(); } catch (e2) { /* noop */ }
    }
    T.disposables = [];
    T.watermarkDisposables = [];
    T.regionalBasemapMat = null;
    T.horizonLandMat = null;
    T.horizonSeaMat = null;
    T.basemapMat = null;
    T.seaUnderlayMat = null;
    T.watermarkGroup = null;
    T.barrierMat = null;
    T.sectorMeshes = {};
    T.coverageFans = [];
    T.c4iLinks = [];
    T.c4iNodes = [];
    T.nightSimBeacons = [];
    T.blindingDrones = [];
    T.breachFlowChevrons = [];
    T.gapBandMeshes = [];
    T.gapMat = null;
    T.gapEdgeMat = null;
    T.breachTickMat = null;
    T.simReinforceGroup = null;
    T.simSensorFansGroup = null;
    T.simShortFlowsGroup = null;
    T.simContainedGroup = null;
    T.simIafGroup = null;
    T.simIafChevrons = [];
    T.simCuasGroup = null;
    T.simAerostatHaloGroup = null;
    T.act5AuditGroup = null;
    T.act5SecrecyGroup = null;
    T.act5MaritimeGroup = null;
    T.hitMeshes = [];
    T.groups = {};
  }

  function makeLineFrom2D(THREE, pts2d, y, mat) {
    var vecs = pts2d.map(function (p) { return new THREE.Vector3(p[0], y, p[1]); });
    var geom = trackDisposable(new THREE.BufferGeometry().setFromPoints(vecs));
    return new THREE.Line(geom, mat);
  }

  /* Sleek NYT-grade tapered curved vector ribbon + sharp arrowhead triangle */
  function createTaperedArrowMesh(THREE, curve, startW, endW, headW, headLen, steps, mat) {
    var pts = curve.getPoints(steps);
    var positions = [];
    var indices = [];
    var up = new THREE.Vector3(0, 1, 0);
    var tangent = new THREE.Vector3();
    var side = new THREE.Vector3();

    /* Stop shaft cleanly before arrowhead tip */
    var shaftEndIdx = Math.max(2, steps - 2);
    for (var i = 0; i <= shaftEndIdx; i++) {
      var frac = i / shaftEndIdx;
      var p = pts[i];
      tangent.subVectors(pts[Math.min(steps, i + 1)], pts[Math.max(0, i - 1)]).normalize();
      side.crossVectors(up, tangent).normalize();
      if (side.lengthSq() < 0.001) side.set(1, 0, 0);
      var halfW = lerp(startW, endW, Math.pow(frac, 0.7)) * 0.5;
      positions.push(
        p.x - side.x * halfW, p.y, p.z - side.z * halfW,
        p.x + side.x * halfW, p.y, p.z + side.z * halfW
      );
      if (i < shaftEndIdx) {
        var row = i * 2;
        indices.push(row, row + 1, row + 2, row + 1, row + 3, row + 2);
      }
    }

    /* Crisp vector arrowhead triangle at tip */
    var tip = pts[steps];
    var prev = pts[shaftEndIdx];
    tangent.subVectors(tip, prev);
    var tipLen = tangent.length() || 0.01;
    tangent.divideScalar(tipLen);
    side.crossVectors(up, tangent).normalize();
    if (side.lengthSq() < 0.001) side.set(1, 0, 0);

    var baseCenter = new THREE.Vector3().copy(tip).addScaledVector(tangent, -Math.max(headLen, tipLen));
    var hBase = positions.length / 3;
    positions.push(
      baseCenter.x - side.x * (headW * 0.5), baseCenter.y + 0.02, baseCenter.z - side.z * (headW * 0.5),
      baseCenter.x + side.x * (headW * 0.5), baseCenter.y + 0.02, baseCenter.z + side.z * (headW * 0.5),
      tip.x, tip.y + 0.02, tip.z
    );
    indices.push(hBase, hBase + 1, hBase + 2);

    var geom = trackDisposable(new THREE.BufferGeometry());
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    var arrowMesh = new THREE.Mesh(geom, mat);
    arrowMesh.renderOrder = 2;
    return arrowMesh;
  }

  /* ========================================================================
     THREE.JS FLAGSHIP V4 SCENE BUILDER
     ======================================================================== */
  function buildThreeScene() {
    var THREE = global.THREE;
    var T = state.three;
    var pal = getPalette();

    if (T.scene) {
      while (T.scene.children.length > 0) T.scene.remove(T.scene.children[0]);
    } else {
      T.scene = new THREE.Scene();
    }
    disposeSceneObjects();

    T.scene.background = new THREE.Color(pal.bgHex);
    T.scene.fog = new THREE.FogExp2(pal.bgHex, state.mapStyle === 'satellite' ? 0.00085 : 0.0010);

    var hemi = new THREE.HemisphereLight(
      state.theme === 'paper' ? 0xfffdf8 : 0xe8e4dd,
      state.theme === 'paper' ? 0xc2bab0 : 0x1a1815,
      0.92
    );
    T.scene.add(hemi);

    var keyLight = new THREE.DirectionalLight(0xfff6e8, 0.72);
    keyLight.position.set(36, 54, 24);
    T.scene.add(keyLight);

    var terrainGroup = new THREE.Group();
    var subGroup = new THREE.Group();
    var surfaceGroup = new THREE.Group();
    var c4iGroup = new THREE.Group();
    var forcesGroup = new THREE.Group();
    var anomaliesGroup = new THREE.Group();

    T.groups = {
      terrain: terrainGroup,
      subterranean: subGroup,
      surface: surfaceGroup,
      c4i: c4iGroup,
      forces: forcesGroup,
      anomalies: anomaliesGroup
    };
    T.scene.add(terrainGroup, subGroup, surfaceGroup, c4iGroup, forcesGroup, anomaliesGroup);

    buildEditorialBasemapGroup(THREE, terrainGroup, pal);
    buildSubterraneanGroup(THREE, subGroup, pal);
    buildSurfaceCartographicGroup(THREE, surfaceGroup, pal);
    buildC4iConduitGroup(THREE, c4iGroup, pal);
    buildStagesAndVectorFlowsGroup(THREE, forcesGroup, pal);
    buildInteractivePinsGroup(THREE, anomaliesGroup, pal);

    applyActiveBasemapTexture();
    rebuildGroundWatermarks();
    applyStageAndTickVisuals();
  }

  /* ------------------------------------------------------------------------
     1. EDITORIAL SATELLITE / CARTO BASEMAP + VIGNETTE + SEA/SINAI CONTEXT
     ------------------------------------------------------------------------ */
  function buildEditorialBasemapGroup(THREE, group, pal) {
    var b = getBounds();
    var rb = getRegionalBounds();
    var alphaTex = buildVignetteAlphaTexture(THREE);
    var seaMaskTex = buildSeaMaskTexture(THREE);
    var activeKey = getActiveBasemapKey();
    var activeTint = state.mapStyle === 'satellite' ? pal.satTintHex : pal.cartoTintHex;

    /* Layer -1: Infinite Horizon Continental/Sea Extension (1200x1200 km -> mathematically 0% black corner void!) */
    var hLandMat = trackDisposable(new THREE.MeshBasicMaterial({ color: state.theme === 'paper' ? 0xd2be9a : 0x9c8868, depthWrite: true }));
    var hLand = new THREE.Mesh(trackDisposable(new THREE.PlaneGeometry(1200, 1200)), hLandMat);
    hLand.rotation.x = -Math.PI / 2;
    hLand.position.set(0, -0.05, 0);
    hLand.renderOrder = -14;
    state.three.horizonLandMat = hLandMat;
    group.add(hLand);

    var hSeaMat = trackDisposable(new THREE.MeshBasicMaterial({ color: state.theme === 'paper' ? 0x2f5a74 : 0x0e2a3b, depthWrite: true }));
    var hSea = new THREE.Mesh(trackDisposable(new THREE.PlaneGeometry(600, 620)), hSeaMat);
    hSea.rotation.x = -Math.PI / 2;
    hSea.position.set(-300, -0.04, -300);
    hSea.renderOrder = -13;
    state.three.horizonSeaMat = hSeaMat;
    group.add(hSea);

    /* Layer 0: Wide Regional z=9 Continuous Earth (391x391 km, ZERO floating carpet, ZERO black void!) */
    var regTex = state.basemapTextures['regional_' + activeKey] || null;
    var regMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: regTex ? activeTint : pal.bgHex,
      map: regTex,
      depthWrite: true
    }));
    var regMesh = new THREE.Mesh(trackDisposable(new THREE.PlaneGeometry(rb.widthKm, rb.heightKm)), regMat);
    regMesh.rotation.x = -Math.PI / 2;
    regMesh.position.set(rb.offsetXKm, -0.02, rb.offsetZKm);
    regMesh.renderOrder = -12;
    state.three.regionalBasemapMat = regMat;
    group.add(regMesh);

    /* Layer 1: High-res z=12 Gaza Detail Sheet smoothly edge-feathered into z=9 Earth underneath */
    var basemapGeom = trackDisposable(new THREE.PlaneGeometry(b.widthKm, b.heightKm));
    var activeTex = state.basemapTextures[activeKey] || null;
    var basemapMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: activeTex ? activeTint : pal.bgHex,
      map: activeTex,
      alphaMap: alphaTex,
      transparent: !!alphaTex,
      depthWrite: !alphaTex
    }));
    var basemapMesh = new THREE.Mesh(basemapGeom, basemapMat);
    basemapMesh.rotation.x = -Math.PI / 2;
    basemapMesh.position.set(0, 0.0, 0);
    basemapMesh.renderOrder = -10;
    state.three.basemapMat = basemapMat;
    group.add(basemapMesh);

    /* Layer 2: Coastline-clipped Mediterranean marine wash across full 391x391 km region */
    var seaOverlayMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.seaTintHex,
      alphaMap: seaMaskTex,
      transparent: true,
      opacity: state.mapStyle === 'satellite' ? (state.theme === 'paper' ? 0.20 : 0.32) : (state.theme === 'paper' ? 0.28 : 0.42),
      depthWrite: false
    }));
    var seaOverlay = new THREE.Mesh(trackDisposable(new THREE.PlaneGeometry(rb.widthKm, rb.heightKm)), seaOverlayMat);
    seaOverlay.rotation.x = -Math.PI / 2;
    seaOverlay.position.set(rb.offsetXKm, 0.015, rb.offsetZKm);
    seaOverlay.renderOrder = -8;
    seaOverlay.visible = !!seaMaskTex;
    state.three.seaUnderlayMat = seaOverlayMat;
    group.add(seaOverlay);

    /* International Border: Philadelphi Corridor (Gaza-Egypt) + Egypt-Israel Sinai Border */
    var philMat = trackDisposable(new THREE.LineDashedMaterial({
      color: pal.philadelphi, dashSize: 0.80, gapSize: 0.45, transparent: true, opacity: 0.85
    }));
    var philLine = makeLineFrom2D(THREE, GEO.philadelphiPts, 0.06, philMat);
    philLine.computeLineDistances();
    philLine.renderOrder = -3;
    group.add(philLine);

    var sinaiMat = trackDisposable(new THREE.LineDashedMaterial({
      color: pal.sinaiBorder, dashSize: 0.90, gapSize: 0.55, transparent: true, opacity: 0.72
    }));
    var sinaiLine = makeLineFrom2D(THREE, GEO.sinaiBorderPts, 0.06, sinaiMat);
    sinaiLine.computeLineDistances();
    sinaiLine.renderOrder = -3;
    group.add(sinaiLine);

    /* Authoritative OSM Route 232 subtle highlight */
    var r232Mat = trackDisposable(new THREE.LineBasicMaterial({
      color: pal.route232, transparent: true, opacity: 0.65
    }));
    for (var r = 0; r < GEO.route232Polylines.length; r++) {
      var rLine = makeLineFrom2D(THREE, GEO.route232Polylines[r], 0.05, r232Mat);
      rLine.renderOrder = -3;
      group.add(rLine);
    }

    /* Flat Ground-Plane Cartographic Watermarks Container (y=0.04) */
    var wmGrp = new THREE.Group();
    state.three.watermarkGroup = wmGrp;
    group.add(wmGrp);
  }

  /* ------------------------------------------------------------------------
     2. SUBTERRANEAN SLURRY BARRIER CURTAIN (SLEEK — ZERO PRIMITIVE BOX CLUTTER)
     ------------------------------------------------------------------------ */
  function buildSubterraneanGroup(THREE, group, pal) {
    /* Refined translucent subterranean concrete line tracing exact 65km OSM border */
    var curtainMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.nominal, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false
    }));
    for (var i = 0; i < GEO.barrierPts.length - 1; i++) {
      var x0 = GEO.barrierPts[i][0], z0 = GEO.barrierPts[i][1];
      var x1 = GEO.barrierPts[i + 1][0], z1 = GEO.barrierPts[i + 1][1];
      var len = Math.hypot(x1 - x0, z1 - z0);
      if (len < 0.01) continue;
      var plane = new THREE.Mesh(trackDisposable(new THREE.PlaneGeometry(len, 1.8)), curtainMat);
      plane.position.set((x0 + x1) / 2, -0.92, (z0 + z1) / 2);
      plane.rotation.y = Math.atan2(x1 - x0, z1 - z0) + Math.PI / 2;
      plane.renderOrder = -6;
      group.add(plane);
    }
  }

  /* ------------------------------------------------------------------------
     3. SLEEK 65KM SMART BARRIER, COVERAGE FANS, ZIKIM JETTY & SECTOR MARKERS
     ------------------------------------------------------------------------ */
  function buildSurfaceCartographicGroup(THREE, group, pal) {
    /* Sleek continuous 65km OSM Smart Barrier Ribbon (ZERO thick jagged boxes!) */
    var bVecs = GEO.barrierPts.map(function (p) { return new THREE.Vector3(p[0], 0.09, p[1]); });
    var bCurve = new THREE.CatmullRomCurve3(bVecs, false);
    var bGeom = trackDisposable(new THREE.TubeGeometry(bCurve, 120, 0.13, 6, false));
    var bMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.fence }));
    var barrierRibbon = new THREE.Mesh(bGeom, bMat);
    barrierRibbon.scale.set(1, 0.35, 1);
    state.three.barrierMat = bMat;
    group.add(barrierRibbon);

    /* Translucent Ground-Hugging Radar & Optic Coverage Fans (aimed inward over Gaza) */
    var fanSamples = [0.08, 0.20, 0.34, 0.48, 0.62, 0.76, 0.90];
    var fanGeom = trackDisposable(new THREE.CircleGeometry(4.6, 28, -Math.PI * 0.36, Math.PI * 0.72));
    for (var fi = 0; fi < fanSamples.length; fi++) {
      var smp = sampleBarrierAtFrac(fanSamples[fi]);
      var fanMat = trackDisposable(new THREE.MeshBasicMaterial({
        color: pal.coverage, transparent: true, opacity: 0.20, side: THREE.DoubleSide, depthWrite: false
      }));
      var fan = new THREE.Mesh(fanGeom, fanMat);
      fan.rotation.x = -Math.PI / 2;
      fan.rotation.z = Math.atan2(smp.nz, -smp.nx);
      fan.position.set(smp.x, 0.07, smp.z);
      fan.renderOrder = -2;
      state.three.coverageFans.push({ mesh: fan, mat: fanMat });
      group.add(fan);
    }

    /* Zikim Maritime Jetty (sleek cartographic breakwater + AquaShield sonar arc) */
    var jettyXZ = getLandmarkXZ('zikim-jetty');
    var jettyGrp = new THREE.Group();
    jettyGrp.position.set(jettyXZ[0], 0, jettyXZ[1]);
    jettyGrp.rotation.y = 0.58;
    var jettyLine = new THREE.Mesh(
      trackDisposable(new THREE.BoxGeometry(2.6, 0.08, 0.22)),
      trackDisposable(new THREE.MeshBasicMaterial({ color: pal.c4i }))
    );
    jettyLine.position.set(-1.3, 0.08, 0);
    jettyGrp.add(jettyLine);

    var sonarArc = new THREE.Mesh(
      trackDisposable(new THREE.RingGeometry(1.4, 4.4, 32, 1, Math.PI * 0.55, Math.PI * 0.95)),
      trackDisposable(new THREE.MeshBasicMaterial({
        color: pal.c4i, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false
      }))
    );
    sonarArc.rotation.x = -Math.PI / 2;
    sonarArc.position.set(-2.5, 0.06, 0);
    sonarArc.renderOrder = -2;
    jettyGrp.add(sonarArc);
    group.add(jettyGrp);

    /* Friendly Squadron 916 Naval Patrol Chevrons (Stage 1 & 2) */
    var patrolGrp = new THREE.Group();
    var pMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.c4i, side: THREE.DoubleSide }));
    var pPts = [[jettyXZ[0] - 4.0, jettyXZ[1] - 2.6], [jettyXZ[0] - 1.6, jettyXZ[1] - 5.0]];
    for (var cp = 0; cp < pPts.length; cp++) {
      var chevron = new THREE.Mesh(trackDisposable(new THREE.CircleGeometry(0.32, 3)), pMat);
      chevron.rotation.x = -Math.PI / 2;
      chevron.rotation.z = -0.6;
      chevron.position.set(pPts[cp][0], 0.09, pPts[cp][1]);
      patrolGrp.add(chevron);
    }
    state.three.zikimPatrolGroup = patrolGrp;
    group.add(patrolGrp);

    /* Refined NYT Cartographic Architectural Markers for ALL 12 Sectors (NO grey boxes/cones!) */
    var secIds = Object.keys(SECTOR_ARCHETYPES);
    for (var s = 0; s < secIds.length; s++) {
      var sid = secIds[s];
      var arch = SECTOR_ARCHETYPES[sid];
      var xz = getLandmarkXZ(sid);
      var secGrp = new THREE.Group();
      secGrp.position.set(xz[0], 0.06, xz[1]);

      var accentMat = trackDisposable(new THREE.MeshBasicMaterial({
        color: pal.nominal, transparent: true, opacity: 0.92, side: THREE.DoubleSide
      }));
      var coreMat = trackDisposable(new THREE.MeshBasicMaterial({
        color: pal.baseFill, transparent: true, opacity: 0.85, side: THREE.DoubleSide
      }));

      if (arch === 'base') {
        /* Military Base (Nahal Oz, Re'im HQ, Sufa): flat octagonal command plate + crisp perimeter ring */
        var octPlate = new THREE.Mesh(trackDisposable(new THREE.CylinderGeometry(0.72, 0.78, 0.14, 8)), coreMat);
        octPlate.position.y = 0.07;
        var octRing = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(0.84, 1.00, 8)), accentMat);
        octRing.rotation.x = -Math.PI / 2;
        octRing.position.y = 0.09;
        var octDot = new THREE.Mesh(trackDisposable(new THREE.CircleGeometry(0.24, 8)), accentMat);
        octDot.rotation.x = -Math.PI / 2;
        octDot.position.y = 0.16;
        secGrp.add(octPlate, octRing, octDot);
      } else if (arch === 'crossing') {
        /* Border Crossing (Erez): sleek twin-bar gate symbol + outer ring */
        var barGeom = trackDisposable(new THREE.BoxGeometry(0.95, 0.06, 0.16));
        var bar1 = new THREE.Mesh(barGeom, accentMat); bar1.position.set(0, 0.06, -0.22);
        var bar2 = new THREE.Mesh(barGeom, accentMat); bar2.position.set(0, 0.06,  0.22);
        var gateRing = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(0.68, 0.80, 24)), accentMat);
        gateRing.rotation.x = -Math.PI / 2;
        gateRing.position.y = 0.05;
        secGrp.rotation.y = -0.68;
        secGrp.add(bar1, bar2, gateRing);
      } else {
        /* Civilian Community / Town: clean concentric architectural ring + flush center beacon */
        var outerRing = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(0.54, 0.68, 28)), accentMat);
        outerRing.rotation.x = -Math.PI / 2;
        outerRing.position.y = 0.05;
        var innerDisc = new THREE.Mesh(trackDisposable(new THREE.CircleGeometry(0.48, 24)), coreMat);
        innerDisc.rotation.x = -Math.PI / 2;
        innerDisc.position.y = 0.04;
        var centerDot = new THREE.Mesh(trackDisposable(new THREE.CircleGeometry(0.22, 20)), accentMat);
        centerDot.rotation.x = -Math.PI / 2;
        centerDot.position.y = 0.07;
        secGrp.add(outerRing, innerDisc, centerDot);
      }

      state.three.sectorMeshes[sid] = { group: secGrp, accentMat: accentMat };
      group.add(secGrp);
    }

    /* 2018-2019 March of Return Dense Troop Line (compare2018 === true in s04) */
    var m2018 = new THREE.Group();
    var t2018Mat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.nominal }));
    var tBarGeom = trackDisposable(new THREE.BoxGeometry(0.22, 0.08, 0.72));
    for (var mt = 0; mt < 30; mt++) {
      var smp2 = sampleBarrierAtFrac(0.03 + (mt / 29) * 0.94);
      var bar = new THREE.Mesh(tBarGeom, t2018Mat);
      bar.position.set(smp2.x + smp2.nx * 0.85, 0.10, smp2.z + smp2.nz * 0.85);
      bar.rotation.y = smp2.angle;
      m2018.add(bar);
    }
    var campRingGeom = trackDisposable(new THREE.RingGeometry(0.36, 0.56, 6));
    var campMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.gapAmber, side: THREE.DoubleSide }));
    var campTs = [0.16, 0.34, 0.52, 0.72, 0.88];
    for (var cm = 0; cm < campTs.length; cm++) {
      var cs = sampleBarrierAtFrac(campTs[cm]);
      var cRing = new THREE.Mesh(campRingGeom, campMat);
      cRing.rotation.x = -Math.PI / 2;
      cRing.position.set(cs.x - cs.nx * 1.4, 0.09, cs.z - cs.nz * 1.4);
      m2018.add(cRing);
    }
    m2018.visible = false;
    state.three.troops2018Group = m2018;
    group.add(m2018);
  }

  /* ------------------------------------------------------------------------
     4. GROUND-HUGGING C4I CONDUITS & SLEEK SKYSTAR ALTITUDE RETICLE
     ------------------------------------------------------------------------ */
  function buildC4iConduitGroup(THREE, group, pal) {
    /* Sleek cartographic SkyStar altitude reticle over Nahal Oz (NO chunky oval blob!) */
    var nahalXZ = getLandmarkXZ('nahal-oz');
    var aeroGrp = new THREE.Group();
    aeroGrp.position.set(nahalXZ[0], 2.35, nahalXZ[1]);
    var aeroMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.c4i, side: THREE.DoubleSide }));
    var aeroRing = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(0.38, 0.52, 24)), aeroMat);
    aeroRing.rotation.x = -Math.PI / 2;
    var aeroDot = new THREE.Mesh(trackDisposable(new THREE.CircleGeometry(0.16, 16)), aeroMat);
    aeroDot.rotation.x = -Math.PI / 2;
    aeroGrp.add(aeroRing, aeroDot);
    state.three.aerostatGroup = aeroGrp;
    state.three.aerostatMat = aeroMat;
    group.add(aeroGrp);

    var cable = new THREE.Line(
      trackDisposable(new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(nahalXZ[0], 0.16, nahalXZ[1]),
        new THREE.Vector3(nahalXZ[0], 2.35, nahalXZ[1])
      ])),
      trackDisposable(new THREE.LineDashedMaterial({ color: pal.concrete, dashSize: 0.22, gapSize: 0.18 }))
    );
    cable.computeLineDistances();
    state.three.aerostatCable = cable;
    group.add(cable);

    /* V5 Counterfactual V3: Active SkyStar Aerial Surveillance Footprint Halo */
    var aeroHaloGrp = new THREE.Group();
    var aeroFootMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.c4i, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false
    }));
    var aeroFootRingMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.coverage, transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false
    }));
    var aeroFootFill = new THREE.Mesh(trackDisposable(new THREE.CircleGeometry(5.6, 36)), aeroFootMat);
    aeroFootFill.rotation.x = -Math.PI / 2;
    aeroFootFill.position.set(nahalXZ[0], 0.075, nahalXZ[1]);
    aeroFootFill.renderOrder = -2;
    var aeroFootRing = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(5.45, 5.75, 40)), aeroFootRingMat);
    aeroFootRing.rotation.x = -Math.PI / 2;
    aeroFootRing.position.set(nahalXZ[0], 0.085, nahalXZ[1]);
    aeroFootRing.renderOrder = -1;
    var aeroHighHalo = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(0.68, 0.92, 28)), aeroFootRingMat);
    aeroHighHalo.rotation.x = -Math.PI / 2;
    aeroHighHalo.position.set(nahalXZ[0], 2.35, nahalXZ[1]);
    aeroHighHalo.renderOrder = 3;
    aeroHaloGrp.add(aeroFootFill, aeroFootRing, aeroHighHalo);
    aeroHaloGrp.visible = false;
    state.three.simAerostatHaloGroup = aeroHaloGrp;
    group.add(aeroHaloGrp);

    /* V5 Counterfactual V4: Crisp Cyan Point C-UAS Shield Rings on Optical/RCWS Hubs */
    var cuasGrp = new THREE.Group();
    var cuasMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.c4i, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false
    }));
    var cuasFillMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.coverage, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false
    }));
    var cuasRingG = trackDisposable(new THREE.RingGeometry(1.15, 1.38, 6));
    var cuasInnerG = trackDisposable(new THREE.CircleGeometry(1.12, 6));
    var cuasTickG = trackDisposable(new THREE.BoxGeometry(0.12, 0.05, 0.45));
    var cuasHubs = [
      [7.80, -6.55], [4.50, -1.10], getLandmarkXZ('kissufim'), getLandmarkXZ('erez'),
      getLandmarkXZ('nahal-oz'), getLandmarkXZ('sufa'), getLandmarkXZ('kerem-shalom'), getLandmarkXZ('zikim-jetty')
    ];
    for (var chIdx = 0; chIdx < cuasHubs.length; chIdx++) {
      var hx = cuasHubs[chIdx][0], hz = cuasHubs[chIdx][1];
      var hRing = new THREE.Mesh(cuasRingG, cuasMat);
      hRing.rotation.x = -Math.PI / 2; hRing.position.set(hx, 0.16, hz); hRing.renderOrder = 3;
      var hFill = new THREE.Mesh(cuasInnerG, cuasFillMat);
      hFill.rotation.x = -Math.PI / 2; hFill.position.set(hx, 0.14, hz); hFill.renderOrder = 2;
      cuasGrp.add(hRing, hFill);
      for (var tq = 0; tq < 4; tq++) {
        var qa = (tq * Math.PI) / 2;
        var qt = new THREE.Mesh(cuasTickG, cuasMat);
        qt.position.set(hx + Math.sin(qa) * 1.55, 0.16, hz + Math.cos(qa) * 1.55);
        qt.rotation.y = qa;
        qt.renderOrder = 3;
        cuasGrp.add(qt);
      }
    }
    cuasGrp.visible = false;
    state.three.simCuasGroup = cuasGrp;
    group.add(cuasGrp);

    var anchors = getC4iAnchors();
    var nodeGeom = trackDisposable(new THREE.RingGeometry(0.18, 0.30, 16));
    for (var n = 0; n < 7; n++) {
      var a = anchors[n];
      var nMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.c4i, side: THREE.DoubleSide }));
      var nMesh = new THREE.Mesh(nodeGeom, nMat);
      nMesh.rotation.x = -Math.PI / 2;
      nMesh.position.set(a.x, a.y, a.z);
      state.three.c4iNodes.push({ mesh: nMesh, mat: nMat, anchor: a });
      group.add(nMesh);
    }

    var pulseGeom = trackDisposable(new THREE.SphereGeometry(0.13, 10, 10));
    for (var l = 0; l < C4I_LINK_PAIRS.length; l++) {
      var pA = anchors[C4I_LINK_PAIRS[l][0]];
      var pB = anchors[C4I_LINK_PAIRS[l][1]];
      var v0 = new THREE.Vector3(pA.x, pA.y, pA.z);
      var v2 = new THREE.Vector3(pB.x, pB.y, pB.z);
      var midY = Math.max(pA.y, pB.y) + 0.35;
      var curve = new THREE.QuadraticBezierCurve3(v0, new THREE.Vector3((pA.x + pB.x) / 2, midY, (pA.z + pB.z) / 2), v2);
      var pts = curve.getPoints(20);

      var solidLine = new THREE.Line(
        trackDisposable(new THREE.BufferGeometry().setFromPoints(pts)),
        trackDisposable(new THREE.LineBasicMaterial({ color: pal.c4i, transparent: true, opacity: 0.85 }))
      );
      group.add(solidLine);

      var dashedLine = new THREE.Line(
        trackDisposable(new THREE.BufferGeometry().setFromPoints(pts)),
        trackDisposable(new THREE.LineDashedMaterial({ color: pal.breach, dashSize: 0.55, gapSize: 0.45, transparent: true, opacity: 0.88 }))
      );
      dashedLine.computeLineDistances();
      dashedLine.visible = false;
      group.add(dashedLine);

      var pulse = new THREE.Mesh(pulseGeom, trackDisposable(new THREE.MeshBasicMaterial({ color: pal.nominal })));
      group.add(pulse);

      var xGrp = new THREE.Group();
      var xBarGeom = trackDisposable(new THREE.BoxGeometry(0.60, 0.05, 0.10));
      var xBarMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.breach }));
      var xb1 = new THREE.Mesh(xBarGeom, xBarMat); xb1.rotation.y = Math.PI / 4;
      var xb2 = new THREE.Mesh(xBarGeom, xBarMat); xb2.rotation.y = -Math.PI / 4;
      xGrp.add(xb1, xb2);
      xGrp.position.copy(curve.getPoint(0.5));
      xGrp.visible = false;
      group.add(xGrp);

      state.three.c4iLinks.push({
        curve: curve, solidLine: solidLine, dashedLine: dashedLine,
        pulseMesh: pulse, snapX: xGrp, phaseOffset: l * 0.14
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. STAGE 2 (GAPS & WARNINGS) + STAGE 3 (TAPERED CURVED PENETRATION ARROWS)
     ------------------------------------------------------------------------ */
  function buildStagesAndVectorFlowsGroup(THREE, group, pal) {
    /* --- STAGE 2A: SPARSE 767 TROOPS + AMBER UNMANNED KM-GAP BANDS --- */
    var gapsGrp = new THREE.Group();
    var gapMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.gapAmber, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false
    }));
    var gapEdgeMat = trackDisposable(new THREE.LineBasicMaterial({
      color: pal.gapAmber, transparent: true, opacity: 0.88
    }));
    state.three.gapMat = gapMat;
    state.three.gapEdgeMat = gapEdgeMat;

    for (var g = 0; g < UNMANNED_GAP_SPANS.length; g++) {
      var spn = UNMANNED_GAP_SPANS[g];
      var subPts = sliceBarrierSubline(spn.t0, spn.t1, 6);
      for (var k = 0; k < subPts.length - 1; k++) {
        var a = subPts[k], b = subPts[k + 1];
        var len = Math.hypot(b.x - a.x, b.z - a.z);
        if (len < 0.05) continue;
        var ang = Math.atan2(b.x - a.x, b.z - a.z);
        var mx = (a.x + b.x) / 2 + a.nx * (spn.width * 0.45);
        var mz = (a.z + b.z) / 2 + a.nz * (spn.width * 0.45);
        var bandGeom = trackDisposable(new THREE.PlaneGeometry(spn.width, len));
        var band = new THREE.Mesh(bandGeom, gapMat);
        band.rotation.x = -Math.PI / 2;
        band.rotation.z = -ang;
        band.position.set(mx, 0.08, mz);
        band.renderOrder = -1;
        var wire = new THREE.LineSegments(trackDisposable(new THREE.EdgesGeometry(bandGeom)), gapEdgeMat);
        wire.rotation.x = -Math.PI / 2;
        wire.rotation.z = -ang;
        wire.position.set(mx, 0.09, mz);
        wire.renderOrder = -1;
        state.three.gapBandMeshes.push({ band: band, wire: wire });
        gapsGrp.add(band, wire);
      }
    }

    /* Sleek flat cartographic squad chevrons at the 5 sparse manned posts (0 at Nir Oz) */
    var squadMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.troopBlue }));
    var squadGeom = trackDisposable(new THREE.BoxGeometry(0.68, 0.08, 0.24));
    var mannedIds = ['erez', 'nahal-oz', 'kissufim', 'sufa', 'kerem-shalom'];
    for (var sp = 0; sp < mannedIds.length; sp++) {
      var mxz = getLandmarkXZ(mannedIds[sp]);
      var sm = new THREE.Mesh(squadGeom, squadMat);
      sm.position.set(mxz[0] + 0.55, 0.14, mxz[1] + 0.45);
      sm.rotation.y = -0.62;
      gapsGrp.add(sm);
    }
    gapsGrp.visible = false;
    state.three.soldierGapsGroup = gapsGrp;
    group.add(gapsGrp);

    /* --- STAGE 2B: WEST BANK / HUWARA FORCE DRAIN (Sleek Cartographic Vector Hub) --- */
    var huwara = new THREE.Group();
    var wbHub = new THREE.Group();
    wbHub.position.set(34.0, 0.08, -37.0);
    var wbRingMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.troopBlue, transparent: true, opacity: 0.88, side: THREE.DoubleSide }));
    var wbOuter = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(2.6, 3.0, 32)), wbRingMat);
    wbOuter.rotation.x = -Math.PI / 2;
    var wbInner = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(1.4, 1.85, 28)), wbRingMat);
    wbInner.rotation.x = -Math.PI / 2;
    var wbCore = new THREE.Mesh(trackDisposable(new THREE.CircleGeometry(0.75, 20)), wbRingMat);
    wbCore.rotation.x = -Math.PI / 2;
    wbHub.add(wbOuter, wbInner, wbCore);
    /* 28 radial graduated battalion ticks around hub (replacing 28 blocky cubes!) */
    var wbTickGeom = trackDisposable(new THREE.BoxGeometry(0.16, 0.06, 0.55));
    for (var bt2 = 0; bt2 < 28; bt2++) {
      var th = (bt2 / 28) * Math.PI * 2;
      var tk = new THREE.Mesh(wbTickGeom, wbRingMat);
      tk.position.set(Math.sin(th) * 3.55, 0.02, Math.cos(th) * 3.55);
      tk.rotation.y = th;
      wbHub.add(tk);
    }
    huwara.add(wbHub);

    var drainCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(13.8, 0.18, -7.2),
      new THREE.Vector3(24.0, 2.8, -22.5),
      new THREE.Vector3(31.5, 0.25, -34.2)
    );
    var drainArrowMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.gapAmber, transparent: true, opacity: 0.88, side: THREE.DoubleSide
    }));
    huwara.add(createTaperedArrowMesh(THREE, drainCurve, 0.16, 0.42, 1.05, 1.4, 28, drainArrowMat));
    huwara.visible = false;
    state.three.huwaraDrainGroup = huwara;
    group.add(huwara);

    /* --- STAGE 2C: LOCAL BLIND SPOTS (Nova Double Ring AN4 + Locked Armories AN3) --- */
    var blindGrp = new THREE.Group();
    var novaXZ = getLandmarkXZ('nova');
    var novaMatA = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.gapAmber, transparent: true, opacity: 0.88, side: THREE.DoubleSide }));
    var novaMatB = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.breach, transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
    var novaR1 = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(0.75, 0.96, 32)), novaMatA);
    novaR1.rotation.x = -Math.PI / 2; novaR1.position.set(novaXZ[0], 0.11, novaXZ[1]);
    var novaR2 = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(1.22, 1.38, 32)), novaMatB);
    novaR2.rotation.x = -Math.PI / 2; novaR2.position.set(novaXZ[0], 0.10, novaXZ[1]);
    blindGrp.add(novaR1, novaR2);

    /* Sleek locked-armory ring-and-bar reticle at Sderot & Nahal Oz (ZERO lock cubes!) */
    var lockIds = ['sderot', 'nahal-oz'];
    for (var lk = 0; lk < lockIds.length; lk++) {
      var lxz = getLandmarkXZ(lockIds[lk]);
      var lRing = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(0.82, 0.98, 24)), novaMatA);
      lRing.rotation.x = -Math.PI / 2;
      lRing.position.set(lxz[0], 0.11, lxz[1]);
      var lSlash = new THREE.Mesh(trackDisposable(new THREE.BoxGeometry(1.5, 0.05, 0.12)), novaMatA);
      lSlash.rotation.y = Math.PI / 4;
      lSlash.position.set(lxz[0], 0.12, lxz[1]);
      blindGrp.add(lRing, lSlash);
    }
    blindGrp.visible = false;
    state.three.localBlindspotsGroup = blindGrp;
    group.add(blindGrp);

    /* --- STAGE 2D: GHOST-DASHED JERICHO WALL PLAN OVERLAY (s07) --- */
    var ghostGrp = new THREE.Group();
    var ghostMat = trackDisposable(new THREE.LineDashedMaterial({
      color: pal.ghost, dashSize: 0.75, gapSize: 0.60, transparent: true, opacity: 0.75
    }));
    var flowPaths = getBreachFlowPaths();
    for (var gh = 0; gh < flowPaths.length; gh += 2) {
      var bf = flowPaths[gh];
      var gCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(bf.from[0], 0.25, bf.from[1]),
        new THREE.Vector3(bf.via[0], 1.4, bf.via[1]),
        new THREE.Vector3(bf.to[0], 0.25, bf.to[1])
      );
      var gLine = new THREE.Line(trackDisposable(new THREE.BufferGeometry().setFromPoints(gCurve.getPoints(18))), ghostMat);
      gLine.computeLineDistances();
      ghostGrp.add(gLine);
    }
    ghostGrp.visible = false;
    state.three.ghostJerichoGroup = ghostGrp;
    group.add(ghostGrp);

    /* --- STAGE 2E: SITE 512 (Sleek Cartographic Radar Reticle at [10.5, 0, 38.5]) --- */
    var s512 = new THREE.Group();
    s512.position.set(10.5, 0.08, 38.5);
    var s512Mat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.site512, transparent: true, opacity: 0.86, side: THREE.DoubleSide }));
    var sRing1 = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(1.8, 2.05, 32)), s512Mat); sRing1.rotation.x = -Math.PI / 2;
    var sRing2 = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(0.95, 1.15, 28)), s512Mat); sRing2.rotation.x = -Math.PI / 2;
    var sCore = new THREE.Mesh(trackDisposable(new THREE.CircleGeometry(0.38, 20)), s512Mat); sCore.rotation.x = -Math.PI / 2;
    var cross1 = new THREE.Mesh(trackDisposable(new THREE.BoxGeometry(4.4, 0.04, 0.08)), s512Mat);
    var cross2 = new THREE.Mesh(trackDisposable(new THREE.BoxGeometry(0.08, 0.04, 4.4)), s512Mat);
    s512.add(sRing1, sRing2, sCore, cross1, cross2);

    var keremXZ = getLandmarkXZ('kerem-shalom');
    var distLine = new THREE.Line(
      trackDisposable(new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(keremXZ[0] - 10.5, 0.14, keremXZ[1] - 38.5),
        new THREE.Vector3(0, 0.14, 0)
      ])),
      trackDisposable(new THREE.LineDashedMaterial({ color: pal.site512, dashSize: 0.85, gapSize: 0.60, transparent: true, opacity: 0.65 }))
    );
    distLine.computeLineDistances();
    s512.add(distLine);
    state.three.site512Group = s512;
    group.add(s512);

    /* --- STAGE 2F: NIGHT PULSING SIM NODES INSIDE REAL GAZA CITIES (s09) --- */
    var simGrp = new THREE.Group();
    var gazaXZ = getLandmarkXZ('gaza-city');
    var kyXZ = getLandmarkXZ('khan-younis');
    var rafahXZ = getLandmarkXZ('rafah-crossing');
    var simPts = [
      gazaXZ,
      [gazaXZ[0] + 3.2, gazaXZ[1] - 4.0],
      [-1.8, 0.2],
      kyXZ,
      [rafahXZ[0] + 2.0, rafahXZ[1] - 2.2]
    ];
    var simRingGeom = trackDisposable(new THREE.RingGeometry(0.32, 0.58, 24));
    for (var si = 0; si < simPts.length; si++) {
      var sMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.gapAmber, transparent: true, opacity: 0.88, side: THREE.DoubleSide }));
      var sBeacon = new THREE.Mesh(simRingGeom, sMat);
      sBeacon.rotation.x = -Math.PI / 2;
      sBeacon.position.set(simPts[si][0], 0.14, simPts[si][1]);
      simGrp.add(sBeacon);
      state.three.nightSimBeacons.push({ mesh: sBeacon, mat: sMat, offset: si * 0.22 });
    }
    var reimXZ = getLandmarkXZ('reim-hq');
    var teqLine = makeLineFrom2D(THREE, [[18.0, -30.0], [11.5, -8.0], reimXZ], 0.24,
      trackDisposable(new THREE.LineDashedMaterial({ color: pal.troopBlue, dashSize: 0.55, gapSize: 0.45 })));
    teqLine.computeLineDistances();
    simGrp.add(teqLine);
    simGrp.visible = false;
    state.three.nightSimsGroup = simGrp;
    group.add(simGrp);

    /* --- STAGE 3A: 06:29 BLINDING QUADCOPTERS (s10) --- */
    var dronesGrp = new THREE.Group();
    var erezXZ = getLandmarkXZ('erez');
    var kissXZ = getLandmarkXZ('kissufim');
    var droneTargets = [
      { from: [4.6, 1.8, -9.2],   to: [7.80, 0.8, -6.55] },
      { from: [1.5, 1.6, -3.5],   to: [4.50, 0.8, -1.10] },
      { from: [-5.8, 1.8, 6.2],   to: [kissXZ[0], 0.8, kissXZ[1]] },
      { from: [11.2, 1.8, -17.5], to: [erezXZ[0], 0.8, erezXZ[1]] }
    ];
    var armMat = trackDisposable(new THREE.MeshBasicMaterial({ color: 0xe2e8f0 }));
    var coreMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.breach }));
    var trailMat = trackDisposable(new THREE.LineDashedMaterial({ color: pal.breach, dashSize: 0.35, gapSize: 0.22, transparent: true, opacity: 0.78 }));

    for (var dr = 0; dr < droneTargets.length; dr++) {
      var dt = droneTargets[dr];
      var dCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(dt.from[0], dt.from[1], dt.from[2]),
        new THREE.Vector3((dt.from[0] + dt.to[0]) / 2, Math.max(dt.from[1], dt.to[1]) + 1.2, (dt.from[2] + dt.to[2]) / 2),
        new THREE.Vector3(dt.to[0], dt.to[1], dt.to[2])
      );
      var dLine = new THREE.Line(trackDisposable(new THREE.BufferGeometry().setFromPoints(dCurve.getPoints(18))), trailMat);
      dLine.computeLineDistances();
      dronesGrp.add(dLine);

      var quad = new THREE.Group();
      var arm1 = new THREE.Mesh(trackDisposable(new THREE.BoxGeometry(0.58, 0.04, 0.06)), armMat); arm1.rotation.y = Math.PI / 4;
      var arm2 = new THREE.Mesh(trackDisposable(new THREE.BoxGeometry(0.58, 0.04, 0.06)), armMat); arm2.rotation.y = -Math.PI / 4;
      var belly = new THREE.Mesh(trackDisposable(new THREE.CircleGeometry(0.14, 12)), coreMat); belly.rotation.x = -Math.PI / 2;
      quad.add(arm1, arm2, belly);
      dronesGrp.add(quad);
      state.three.blindingDrones.push({ mesh: quad, curve: dCurve, offset: dr * 0.23 });
    }
    dronesGrp.visible = false;
    state.three.blindingDronesGroup = dronesGrp;
    group.add(dronesGrp);

    /* --- STAGE 3B: 114 SUBTLE AMBER BREACH TICKS FLUSH ALONG OSM BORDER (s11+) --- */
    var ticksGrp = new THREE.Group();
    var tickMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.gapAmber, transparent: true, opacity: 0.90 }));
    state.three.breachTickMat = tickMat;
    var tickGeom = trackDisposable(new THREE.BoxGeometry(0.46, 0.05, 0.09));
    for (var bt = 0; bt < 44; bt++) {
      var bSmp = sampleBarrierAtFrac(0.02 + (bt / 43) * 0.96);
      var bTick = new THREE.Mesh(tickGeom, tickMat);
      bTick.position.set(bSmp.x, 0.13, bSmp.z);
      bTick.rotation.y = bSmp.angle;
      ticksGrp.add(bTick);
    }
    ticksGrp.visible = false;
    state.three.breachTicks114Group = ticksGrp;
    group.add(ticksGrp);

    /* --- STAGE 3C: SLEEK TAPERED CURVED DIRECTIONAL PENETRATION ARROWS (s11-s12) --- */
    var flowsGrp = new THREE.Group();
    var arrowMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.breach, transparent: true, opacity: 0.86, side: THREE.DoubleSide
    }));
    var chevGeom = trackDisposable(new THREE.ConeGeometry(0.22, 0.62, 3));
    var chevMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.breachCore }));

    for (var f = 0; f < flowPaths.length; f++) {
      var fp = flowPaths[f];
      var fCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(fp.from[0], 0.14, fp.from[1]),
        new THREE.Vector3(fp.via[0], fp.arch || 0.72, fp.via[1]),
        new THREE.Vector3(fp.to[0], 0.14, fp.to[1])
      );
      var arrowRibbon = createTaperedArrowMesh(THREE, fCurve, 0.10, 0.30, 0.68, 0.92, 22, arrowMat);
      flowsGrp.add(arrowRibbon);

      var chev = new THREE.Mesh(chevGeom, chevMat);
      flowsGrp.add(chev);
      state.three.breachFlowChevrons.push({ mesh: chev, curve: fCurve, offset: f * 0.09 });
    }

    /* Paraglider Vertical Arc over Northern Fence -> Netiv HaAsara */
    var netivXZ = getLandmarkXZ('netiv-haasara');
    var pgCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(netivXZ[0] - 5.2, 0.9, netivXZ[1] + 2.0),
      new THREE.Vector3(netivXZ[0] - 2.4, 3.6, netivXZ[1] + 0.8),
      new THREE.Vector3(netivXZ[0], 0.25, netivXZ[1])
    );
    var pgLine = new THREE.Line(
      trackDisposable(new THREE.BufferGeometry().setFromPoints(pgCurve.getPoints(22))),
      trackDisposable(new THREE.LineDashedMaterial({ color: pal.breach, dashSize: 0.42, gapSize: 0.28 }))
    );
    pgLine.computeLineDistances();
    flowsGrp.add(pgLine);

    var pgWing = new THREE.Mesh(
      trackDisposable(new THREE.CircleGeometry(0.42, 12, 0, Math.PI)),
      trackDisposable(new THREE.MeshBasicMaterial({ color: pal.breach, side: THREE.DoubleSide }))
    );
    pgWing.rotation.x = -Math.PI / 2;
    flowsGrp.add(pgWing);
    state.three.paragliderObj = { mesh: pgWing, curve: pgCurve };
    flowsGrp.visible = false;
    state.three.breachFlowsGroup = flowsGrp;
    group.add(flowsGrp);

    /* --- STAGE 3D: ZIKIM 7 MARITIME BOATS (5 intercepted / 2 curved landing arrows) (s12) --- */
    var zikAssault = new THREE.Group();
    var zikXZ = getLandmarkXZ('zikim');
    var jetXZ = getLandmarkXZ('zikim-jetty');
    var intLineMat = trackDisposable(new THREE.LineDashedMaterial({ color: pal.gapAmber, dashSize: 0.4, gapSize: 0.25 }));
    var stopMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.gapAmber, side: THREE.DoubleSide }));
    var stopGeom = trackDisposable(new THREE.RingGeometry(0.14, 0.28, 12));

    for (var bi = 0; bi < 5; bi++) {
      var ex = jetXZ[0] - 4.5 + bi * 0.45;
      var ez = jetXZ[1] + 2.8 - bi * 0.65;
      var ibCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(jetXZ[0] - 3.8, 0.12, jetXZ[1] + 7.2),
        new THREE.Vector3(jetXZ[0] - 6.0, 0.12, jetXZ[1] + 4.5 - bi * 0.3),
        new THREE.Vector3(ex, 0.12, ez)
      );
      var ibLine = new THREE.Line(trackDisposable(new THREE.BufferGeometry().setFromPoints(ibCurve.getPoints(14))), intLineMat);
      ibLine.computeLineDistances();
      var stopMark = new THREE.Mesh(stopGeom, stopMat);
      stopMark.rotation.x = -Math.PI / 2;
      stopMark.position.set(ex, 0.14, ez);
      zikAssault.add(ibLine, stopMark);
    }

    for (var lb = 0; lb < 2; lb++) {
      var lbCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(jetXZ[0] - 3.5, 0.14, jetXZ[1] + 7.0),
        new THREE.Vector3(jetXZ[0] - 4.2 - lb * 0.6, 0.16, jetXZ[1] - 2.4 - lb * 0.5),
        new THREE.Vector3(zikXZ[0] - 0.3, 0.14, zikXZ[1] - lb * 0.4)
      );
      zikAssault.add(createTaperedArrowMesh(THREE, lbCurve, 0.08, 0.22, 0.52, 0.72, 20, arrowMat));
    }
    zikAssault.visible = false;
    state.three.zikimAssaultGroup = zikAssault;
    group.add(zikAssault);

    /* --- STAGE 3E: ROUTE 232 RED AMBUSH CUT X-BARS ON REAL OSM JUNCTIONS (s12) --- */
    var ambushGrp = new THREE.Group();
    var chokeMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.breach }));
    var xLegGeom = trackDisposable(new THREE.BoxGeometry(1.15, 0.08, 0.16));
    for (var ab = 0; ab < ROUTE232_AMBUSH_LATLON.length; ab++) {
      var ap = projectLatLon(ROUTE232_AMBUSH_LATLON[ab][0], ROUTE232_AMBUSH_LATLON[ab][1]);
      var xUnit = new THREE.Group();
      var l1 = new THREE.Mesh(xLegGeom, chokeMat); l1.rotation.y = Math.PI / 4;
      var l2 = new THREE.Mesh(xLegGeom, chokeMat); l2.rotation.y = -Math.PI / 4;
      xUnit.add(l1, l2);
      xUnit.position.set(ap[0], 0.15, ap[1]);
      ambushGrp.add(xUnit);
    }
    ambushGrp.visible = false;
    state.three.route232AmbushGroup = ambushGrp;
    group.add(ambushGrp);

    /* --- STAGE 3F: POST-BATTLE RELIEF VECTORS (s13) --- */
    var relGrp = new THREE.Group();
    var relMat = trackDisposable(new THREE.LineDashedMaterial({ color: pal.relief, dashSize: 0.7, gapSize: 0.45 }));
    var relPaths = [
      [[26.0, -14.0], getLandmarkXZ('sderot'), getLandmarkXZ('beeri')],
      [[27.0, 8.0],   getLandmarkXZ('reim-hq'), getLandmarkXZ('nir-oz')],
      [[-3.0, 32.0],  getLandmarkXZ('sufa')]
    ];
    for (var rl = 0; rl < relPaths.length; rl++) {
      var rLine = makeLineFrom2D(THREE, relPaths[rl], 0.22, relMat);
      rLine.computeLineDistances();
      relGrp.add(rLine);
    }
    relGrp.visible = false;
    state.three.reliefLinesGroup = relGrp;
    group.add(relGrp);

    /* --- V5 COUNTERFACTUAL 1: REINFORCED EMERALD SQUAD RINGS (normal_2021 / v1_troops) --- */
    var reinfGrp = new THREE.Group();
    var reinfRingMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.nominal, transparent: true, opacity: 0.90, side: THREE.DoubleSide, depthWrite: false
    }));
    var reinfFillMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.nominal, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false
    }));
    var reinfOuterG = trackDisposable(new THREE.RingGeometry(0.95, 1.18, 24));
    var reinfInnerG = trackDisposable(new THREE.CircleGeometry(0.88, 20));
    var reinfSectorIds = ['zikim', 'erez', 'nahal-oz', 'kfar-aza', 'beeri', 'kissufim', 'nir-oz', 'sufa', 'kerem-shalom'];
    var reinfPts = reinfSectorIds.map(function (id) { return getLandmarkXZ(id); });
    var plugFracs = [0.18, 0.42, 0.60, 0.72, 0.78, 0.91]; // Explicitly plugs Nir Oz & central km gaps
    for (var pf = 0; pf < plugFracs.length; pf++) {
      var ps = sampleBarrierAtFrac(plugFracs[pf]);
      reinfPts.push([ps.x + ps.nx * 1.15, ps.z + ps.nz * 1.15]);
    }
    for (var ri = 0; ri < reinfPts.length; ri++) {
      var rx = reinfPts[ri][0], rz = reinfPts[ri][1];
      var rRing = new THREE.Mesh(reinfOuterG, reinfRingMat);
      rRing.rotation.x = -Math.PI / 2; rRing.position.set(rx, 0.13, rz); rRing.renderOrder = 1;
      var rFill = new THREE.Mesh(reinfInnerG, reinfFillMat);
      rFill.rotation.x = -Math.PI / 2; rFill.position.set(rx, 0.12, rz); rFill.renderOrder = 1;
      reinfGrp.add(rRing, rFill);
    }
    reinfGrp.visible = false;
    state.three.simReinforceGroup = reinfGrp;
    group.add(reinfGrp);

    /* --- V5 COUNTERFACTUAL 2: 2018-2019 CONTINUOUS 65KM SENSOR & DEFENSE FANS --- */
    var simFansGrp = new THREE.Group();
    var simFanGeom = trackDisposable(new THREE.CircleGeometry(5.8, 28, -Math.PI * 0.44, Math.PI * 0.88));
    var simFanMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.nominal, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false
    }));
    var simFanArcMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.coverage, transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false
    }));
    var simArcGeom = trackDisposable(new THREE.RingGeometry(5.55, 5.85, 28, 1, -Math.PI * 0.44, Math.PI * 0.88));
    for (var sf = 0; sf < 13; sf++) {
      var sfs = sampleBarrierAtFrac(0.03 + (sf / 12) * 0.94);
      var fMesh = new THREE.Mesh(simFanGeom, simFanMat);
      fMesh.rotation.x = -Math.PI / 2; fMesh.rotation.z = Math.atan2(sfs.nz, -sfs.nx);
      fMesh.position.set(sfs.x, 0.08, sfs.z); fMesh.renderOrder = -2;
      var fArc = new THREE.Mesh(simArcGeom, simFanArcMat);
      fArc.rotation.x = -Math.PI / 2; fArc.rotation.z = Math.atan2(sfs.nz, -sfs.nx);
      fArc.position.set(sfs.x, 0.09, sfs.z); fArc.renderOrder = -1;
      simFansGrp.add(fMesh, fArc);
    }
    simFansGrp.visible = false;
    state.three.simSensorFansGroup = simFansGrp;
    group.add(simFansGrp);

    /* --- V5 COUNTERFACTUAL 3: SHORTENED PENETRATION ARROWS (normal_2021 / v1_troops) --- */
    var shortFlowsGrp = new THREE.Group();
    var shortArrowMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: state.theme === 'paper' ? 0xea580c : 0xf97316, transparent: true, opacity: 0.84, side: THREE.DoubleSide
    }));
    for (var sfi = 0; sfi < flowPaths.length; sfi++) {
      var sfp = flowPaths[sfi];
      var shortToX = lerp(sfp.via[0], sfp.to[0], 0.42);
      var shortToZ = lerp(sfp.via[1], sfp.to[1], 0.42);
      var sfCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(sfp.from[0], 0.14, sfp.from[1]),
        new THREE.Vector3(sfp.via[0], (sfp.arch || 0.72) * 0.7, sfp.via[1]),
        new THREE.Vector3(shortToX, 0.14, shortToZ)
      );
      shortFlowsGrp.add(createTaperedArrowMesh(THREE, sfCurve, 0.08, 0.22, 0.50, 0.70, 18, shortArrowMat));
    }
    shortFlowsGrp.visible = false;
    state.three.simShortFlowsGroup = shortFlowsGrp;
    group.add(shortFlowsGrp);

    /* --- V5 COUNTERFACTUAL 4: BARRIER-CONTAINED ARROWS (march_2018 High-Alert) --- */
    var containedGrp = new THREE.Group();
    var contArrowMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.breach, transparent: true, opacity: 0.65, side: THREE.DoubleSide
    }));
    var stopBarGeom = trackDisposable(new THREE.BoxGeometry(0.18, 0.08, 1.35));
    var stopBarMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.nominal }));
    for (var ci = 0; ci < flowPaths.length; ci++) {
      var cfp = flowPaths[ci];
      var midX = lerp(cfp.from[0], cfp.via[0], 0.55);
      var midZ = lerp(cfp.from[1], cfp.via[1], 0.55);
      var cCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(cfp.from[0], 0.14, cfp.from[1]),
        new THREE.Vector3(midX, 0.42, midZ),
        new THREE.Vector3(cfp.via[0], 0.14, cfp.via[1])
      );
      containedGrp.add(createTaperedArrowMesh(THREE, cCurve, 0.07, 0.18, 0.42, 0.58, 14, contArrowMat));
      var sBar = new THREE.Mesh(stopBarGeom, stopBarMat);
      sBar.position.set(cfp.via[0], 0.16, cfp.via[1]);
      sBar.rotation.y = Math.atan2(cfp.via[0] - cfp.from[0], cfp.via[1] - cfp.from[1]) + Math.PI / 2;
      containedGrp.add(sBar);
    }
    containedGrp.visible = false;
    state.three.simContainedGroup = containedGrp;
    group.add(containedGrp);

    /* --- V5 COUNTERFACTUAL 5: SOUTHERN IAF RAPID INTERCEPT ARCS (v8_iaf / march_2018) --- */
    var iafGrp = new THREE.Group();
    var iafMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.c4i, transparent: true, opacity: 0.86, side: THREE.DoubleSide
    }));
    var iafChevGeom = trackDisposable(new THREE.ConeGeometry(0.26, 0.72, 3));
    var iafChevMat = trackDisposable(new THREE.MeshBasicMaterial({ color: pal.troopBlue }));
    var iafTargets = [
      { from: [31.0, 14.0], to: getLandmarkXZ('nahal-oz'), arch: 4.8 }, // Hatzerim AFB -> Nahal Oz
      { from: [31.0, 14.0], to: getLandmarkXZ('beeri'),    arch: 4.2 }, // Hatzerim AFB -> Be'eri / R232
      { from: [31.0, 14.0], to: getLandmarkXZ('nova'),     arch: 3.8 }, // Hatzerim AFB -> Nova / Re'im
      { from: [22.0, 36.0], to: getLandmarkXZ('nir-oz'),   arch: 4.4 }, // Ramon AFB -> Nir Oz
      { from: [22.0, 36.0], to: getLandmarkXZ('sufa'),     arch: 4.0 }  // Ramon AFB -> Sufa / Kerem Shalom
    ];
    for (var ia = 0; ia < iafTargets.length; ia++) {
      var it = iafTargets[ia];
      var iaCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(it.from[0], 0.8, it.from[1]),
        new THREE.Vector3((it.from[0] + it.to[0]) / 2, it.arch, (it.from[1] + it.to[1]) / 2),
        new THREE.Vector3(it.to[0], 0.35, it.to[1])
      );
      iafGrp.add(createTaperedArrowMesh(THREE, iaCurve, 0.12, 0.28, 0.68, 0.95, 24, iafMat));
      var iChev = new THREE.Mesh(iafChevGeom, iafChevMat);
      iafGrp.add(iChev);
      state.three.simIafChevrons.push({ mesh: iChev, curve: iaCurve, offset: ia * 0.19 });
    }
    iafGrp.visible = false;
    state.three.simIafGroup = iafGrp;
    group.add(iafGrp);

    /* --- V7 ACT 5A: accountability_2025 (s16 — Neutral Amber Command Audit Rings) --- */
    var auditGrp = new THREE.Group();
    var auditMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.gapAmber, transparent: true, opacity: 0.90, side: THREE.DoubleSide, depthWrite: false
    }));
    var auditFillMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.gapAmber, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false
    }));
    var auditOuterG = trackDisposable(new THREE.RingGeometry(1.55, 1.82, 32));
    var auditInnerG = trackDisposable(new THREE.RingGeometry(1.05, 1.20, 28));
    var auditDiscG = trackDisposable(new THREE.CircleGeometry(1.52, 28));
    var auditTickG = trackDisposable(new THREE.BoxGeometry(0.14, 0.05, 0.52));
    var auditIds = ['reim-hq', 'nahal-oz', 'zikim'];
    var auditPts = [];
    for (var ai = 0; ai < auditIds.length; ai++) {
      var axz = getLandmarkXZ(auditIds[ai]);
      auditPts.push(axz);
      var aOut = new THREE.Mesh(auditOuterG, auditMat);
      aOut.rotation.x = -Math.PI / 2; aOut.position.set(axz[0], 0.15, axz[1]); aOut.renderOrder = 2;
      var aIn = new THREE.Mesh(auditInnerG, auditMat);
      aIn.rotation.x = -Math.PI / 2; aIn.position.set(axz[0], 0.15, axz[1]); aIn.renderOrder = 2;
      var aDisc = new THREE.Mesh(auditDiscG, auditFillMat);
      aDisc.rotation.x = -Math.PI / 2; aDisc.position.set(axz[0], 0.12, axz[1]); aDisc.renderOrder = 1;
      auditGrp.add(aOut, aIn, aDisc);
      for (var at = 0; at < 4; at++) {
        var angA = (at * Math.PI) / 2;
        var aTk = new THREE.Mesh(auditTickG, auditMat);
        aTk.position.set(axz[0] + Math.sin(angA) * 2.05, 0.15, axz[1] + Math.cos(angA) * 2.05);
        aTk.rotation.y = angA; aTk.renderOrder = 2;
        auditGrp.add(aTk);
      }
    }
    var auditTriMat = trackDisposable(new THREE.LineDashedMaterial({
      color: pal.gapAmber, dashSize: 0.9, gapSize: 0.6, transparent: true, opacity: 0.68
    }));
    var auditTri = makeLineFrom2D(THREE, [auditPts[0], auditPts[1], auditPts[2], auditPts[0]], 0.18, auditTriMat);
    auditTri.computeLineDistances();
    auditTri.renderOrder = 2;
    auditGrp.add(auditTri);
    auditGrp.visible = false;
    state.three.act5AuditGroup = auditGrp;
    group.add(auditGrp);

    /* --- V7 ACT 5B: pmo_secrecy_2025 (s17 — Command & Regional Oversight Focus) --- */
    var secGrp = new THREE.Group();
    var secCyanMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.c4i, transparent: true, opacity: 0.88, side: THREE.DoubleSide, depthWrite: false
    }));
    var secAmberMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.gapAmber, transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false
    }));
    var reimPt = getLandmarkXZ('reim-hq');
    var nahalPt = getLandmarkXZ('nahal-oz');
    var kissPt = getLandmarkXZ('kissufim');
    var secR1 = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(1.9, 2.15, 36)), secCyanMat);
    secR1.rotation.x = -Math.PI / 2; secR1.position.set(reimPt[0], 0.16, reimPt[1]); secR1.renderOrder = 2;
    var secR2 = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(2.6, 2.78, 36)), secAmberMat);
    secR2.rotation.x = -Math.PI / 2; secR2.position.set(reimPt[0], 0.15, reimPt[1]); secR2.renderOrder = 2;
    var secR3 = new THREE.Mesh(trackDisposable(new THREE.RingGeometry(1.35, 1.58, 32)), secCyanMat);
    secR3.rotation.x = -Math.PI / 2; secR3.position.set(nahalPt[0], 0.16, nahalPt[1]); secR3.renderOrder = 2;
    secGrp.add(secR1, secR2, secR3);
    var secTraceMat = trackDisposable(new THREE.LineDashedMaterial({
      color: pal.c4i, dashSize: 0.75, gapSize: 0.45, transparent: true, opacity: 0.85
    }));
    var secTrace = makeLineFrom2D(THREE, [nahalPt, reimPt, kissPt, [26.5, 8.5]], 0.24, secTraceMat);
    secTrace.computeLineDistances();
    secTrace.renderOrder = 2;
    secGrp.add(secTrace);
    secGrp.visible = false;
    state.three.act5SecrecyGroup = secGrp;
    group.add(secGrp);

    /* --- V7 ACT 5C: money_energy_proof (s18 — Offshore Gaza Marine / OBR4 Maritime Zone + Negev/Site 512) --- */
    var marGrp = new THREE.Group();
    var marFillMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.c4i, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false
    }));
    var marZoneGMat = trackDisposable(new THREE.MeshBasicMaterial({
      color: pal.gapAmber, transparent: true, opacity: 0.20, side: THREE.DoubleSide, depthWrite: false
    }));
    var marEdgeCyan = trackDisposable(new THREE.LineDashedMaterial({
      color: pal.c4i, dashSize: 1.0, gapSize: 0.65, transparent: true, opacity: 0.82
    }));
    var marEdgeAmber = trackDisposable(new THREE.LineDashedMaterial({
      color: pal.gapAmber, dashSize: 0.9, gapSize: 0.55, transparent: true, opacity: 0.86
    }));
    /* Gaza Marine (~30km offshore west of Gaza City) */
    var gmPoly = [[-26, -15], [-16, -21], [-12, -13], [-22, -7], [-26, -15]];
    var gmBox = new THREE.Mesh(trackDisposable(new THREE.PlaneGeometry(11.5, 9.2)), marFillMat);
    gmBox.rotation.x = -Math.PI / 2; gmBox.rotation.z = 0.56; gmBox.position.set(-19.0, 0.08, -14.0); gmBox.renderOrder = -2;
    var gmLine = makeLineFrom2D(THREE, gmPoly, 0.12, marEdgeCyan); gmLine.computeLineDistances(); gmLine.renderOrder = -1;
    /* OBR4 Zone G offshore corridor (northwest of Gaza Strip / disputed UNCLOS overlap) */
    var zgPoly = [[-33, -7], [-23, -13], [-19, -4], [-29, 2], [-33, -7]];
    var zgBox = new THREE.Mesh(trackDisposable(new THREE.PlaneGeometry(11.5, 9.8)), marZoneGMat);
    zgBox.rotation.x = -Math.PI / 2; zgBox.rotation.z = 0.56; zgBox.position.set(-26.0, 0.08, -5.5); zgBox.renderOrder = -2;
    var zgLine = makeLineFrom2D(THREE, zgPoly, 0.12, marEdgeAmber); zgLine.computeLineDistances(); zgLine.renderOrder = -1;
    /* Clean strategic reference arc connecting offshore maritime zone -> Gaza coast -> Negev Site 512 */
    var marLink = makeLineFrom2D(THREE, [[-21.0, -11.0], getLandmarkXZ('gaza-city'), [10.5, 38.5]], 0.18, marEdgeCyan);
    marLink.computeLineDistances(); marLink.renderOrder = 1;
    marGrp.add(gmBox, gmLine, zgBox, zgLine, marLink);
    marGrp.visible = false;
    state.three.act5MaritimeGroup = marGrp;
    group.add(marGrp);
  }

  /* ------------------------------------------------------------------------
     6. FLUSH INTERACTIVE PIN HIT TARGETS & SUBTLE SELECTION HALOS
     ------------------------------------------------------------------------ */
  function buildInteractivePinsGroup(THREE, group) {
    var hitGeom = trackDisposable(new THREE.SphereGeometry(1.35, 8, 8));
    var hitMat = trackDisposable(new THREE.MeshBasicMaterial({ visible: false }));
    var haloGeom = trackDisposable(new THREE.RingGeometry(0.95, 1.15, 28));

    for (var i = 0; i < state.pins.length; i++) {
      var pin = state.pins[i];
      var wp = pin.worldPos;
      var col = new THREE.Color(getPinColorCss(pin));

      var haloMat = trackDisposable(new THREE.MeshBasicMaterial({
        color: col, transparent: true, opacity: 0.90, side: THREE.DoubleSide
      }));
      var halo = new THREE.Mesh(haloGeom, haloMat);
      halo.rotation.x = -Math.PI / 2;
      halo.position.set(wp[0], 0.14, wp[2]);
      halo.renderOrder = 4;
      halo.visible = false;

      var hitMesh = new THREE.Mesh(hitGeom, hitMat);
      hitMesh.position.set(wp[0], wp[1], wp[2]);
      hitMesh.userData.pinId = pin.id;

      pin._three = { halo: halo, haloMat: haloMat, hitMesh: hitMesh };
      state.three.hitMeshes.push(hitMesh);
      group.add(halo, hitMesh);
    }
  }

  /* ========================================================================
     4-STAGE CHOREOGRAPHY VISIBILITY ENGINE
     ======================================================================== */
  function applyStageAndTickVisuals() {
    if (!state.useWebGL || !state.three.scene) return;
    var T = state.three;
    var pal = getPalette();

    if (T.groups.subterranean) T.groups.subterranean.visible = !!state.layers.subterranean;
    if (T.groups.surface) T.groups.surface.visible = !!state.layers.surface;
    if (T.groups.c4i) T.groups.c4i.visible = !!state.layers.c4i;
    if (T.groups.forces) T.groups.forces.visible = !!state.layers.forces;
    if (T.groups.anomalies) T.groups.anomalies.visible = !!state.layers.anomalies;

    var stg = state.stage || 'fortress';
    var sub = state.substage || 'overview';
    var isFortress = stg === 'fortress';
    var isGaps = stg === 'gaps';
    var isAssault = stg === 'assault';
    var isSynth = stg === 'synthesis';
    var isAct5 = stg === 'act5' || sub === 'accountability_2025' || sub === 'pmo_secrecy_2025' || sub === 'money_energy_proof';
    var isAct5Audit = isAct5 && sub === 'accountability_2025';
    var isAct5Secrecy = isAct5 && sub === 'pmo_secrecy_2025';
    var isAct5Maritime = isAct5 && sub === 'money_energy_proof';

    var sim = getSimFlags();
    var simActive = !!(sim && sim.isCounterfactual);
    var simAssault = !!(sim && sim.activeView);
    var isBlinding = isAssault && (sub === 'blinding_0629');
    var isBreachFlow = simAssault || (isAssault && (sub === 'breach_flow' || sub === 'sea_route232')) || isSynth;
    var isSeaRoute = (isAssault && (sub === 'sea_route232')) || (simAssault && !sim.highAlert && !sim.normal && !sim.v1);
    var isPostbattle = !simAssault && isAssault && (sub === 'postbattle');
    var c4iProtected = !!(sim && (sim.cuas || sim.highAlert));
    var c4iFractured = (simAssault || isAssault || isSynth) && !c4iProtected && !isAct5;

    if (T.barrierMat) {
      var bCol = pal.fence;
      if (sim && sim.highAlert) bCol = pal.nominal;
      else if (simAssault || (isAssault && !isPostbattle)) bCol = (sim && sim.force) ? pal.gapAmber : pal.breach;
      else if (isGaps) bCol = (sim && sim.force) ? pal.nominal : pal.gapAmber;
      else if (isFortress) bCol = pal.nominal;
      T.barrierMat.color.setHex(bCol);
    }

    for (var fi = 0; fi < T.coverageFans.length; fi++) {
      var cf = T.coverageFans[fi];
      if (sim && (sim.cuas || sim.highAlert)) {
        cf.mesh.visible = true;
        cf.mesh.scale.set(1.0, 1.0, 1.0);
        cf.mat.color.setHex(pal.coverage);
        cf.mat.opacity = 0.24;
      } else if (simAssault) {
        cf.mesh.visible = !!(sim.normal || sim.balloon);
        cf.mesh.scale.set(0.62, 0.62, 1.0);
        cf.mat.color.setHex(pal.gapAmber);
        cf.mat.opacity = 0.11;
      } else if (isFortress) {
        cf.mesh.visible = true;
        cf.mesh.scale.set(1.0, 1.0, 1.0);
        cf.mat.color.setHex(pal.coverage);
        cf.mat.opacity = 0.22;
      } else if (isGaps) {
        cf.mesh.visible = true;
        cf.mesh.scale.set(0.68, 0.68, 1.0);
        cf.mat.color.setHex(pal.gapAmber);
        cf.mat.opacity = 0.09;
      } else if (isBlinding) {
        cf.mesh.visible = true;
        cf.mesh.scale.set(0.42, 0.42, 1.0);
        cf.mat.color.setHex(pal.breach);
        cf.mat.opacity = 0.14;
      } else {
        cf.mesh.visible = false;
      }
    }

    for (var l = 0; l < T.c4iLinks.length; l++) {
      var lk = T.c4iLinks[l];
      lk.solidLine.visible = !c4iFractured;
      lk.dashedLine.visible = c4iFractured;
      lk.pulseMesh.visible = !c4iFractured;
      lk.snapX.visible = c4iFractured && (simAssault || isBlinding || (isAssault && !isPostbattle));
    }
    for (var cn = 0; cn < T.c4iNodes.length; cn++) {
      T.c4iNodes[cn].mat.color.setHex(c4iFractured ? pal.breach : pal.c4i);
    }

    if (T.aerostatGroup && T.aerostatMat) {
      var grounded = (simAssault || isGaps || isAssault || !!state.highlightNodes.AN7 || state.pov === 'tech_neglect') && !(sim && sim.balloon);
      T.aerostatGroup.position.y = grounded ? 0.28 : 2.35;
      T.aerostatMat.color.setHex(grounded ? pal.gapAmber : pal.c4i);
      if (T.aerostatCable) T.aerostatCable.visible = !grounded;
    }
    if (T.simAerostatHaloGroup) T.simAerostatHaloGroup.visible = !!(sim && sim.balloon);
    if (T.simCuasGroup) T.simCuasGroup.visible = !!(sim && sim.cuas);

    if (T.troops2018Group) T.troops2018Group.visible = !!state.compare2018 || !!(sim && sim.highAlert);
    if (T.zikimPatrolGroup) T.zikimPatrolGroup.visible = (!simAssault && (isFortress || isGaps)) || !!(sim && sim.highAlert);

    /* Stage 2: Gaps & Warnings (modified dynamically by V6 counterfactual force density!) */
    var showGaps = (simAssault || isGaps || isBlinding || (isAssault && sub === 'breach_flow') || isSynth) && !(sim && sim.highAlert);
    if (T.soldierGapsGroup) T.soldierGapsGroup.visible = showGaps;
    if (T.gapMat && T.gapEdgeMat) {
      var shrinkGaps = !!(sim && sim.force && !sim.highAlert);
      T.gapMat.opacity = shrinkGaps ? 0.12 : 0.28;
      T.gapEdgeMat.opacity = shrinkGaps ? 0.35 : 0.88;
      for (var gb = 0; gb < T.gapBandMeshes.length; gb++) {
        var scX = shrinkGaps ? 0.40 : 1.0;
        var scY = shrinkGaps ? 0.68 : 1.0;
        T.gapBandMeshes[gb].band.scale.set(scX, scY, 1.0);
        T.gapBandMeshes[gb].wire.scale.set(scX, scY, 1.0);
      }
    }
    if (T.huwaraDrainGroup) T.huwaraDrainGroup.visible = (isGaps || isSynth || !!state.highlightNodes.AN1) && !(sim && sim.highAlert);
    if (T.localBlindspotsGroup) T.localBlindspotsGroup.visible = ((isGaps && sub === 'local_blindspots') || isSeaRoute || !!state.highlightNodes.AN4 || !!state.highlightNodes.AN3) && !(sim && sim.highAlert);
    if (T.ghostJerichoGroup) T.ghostJerichoGroup.visible = !simAssault && isGaps && sub === 'jericho_ghost';
    if (T.site512Group) T.site512Group.visible = (!isFortress && !isAct5) || isAct5Maritime || !!state.highlightNodes['fc-20'];
    if (T.nightSimsGroup) T.nightSimsGroup.visible = !simAssault && isGaps && sub === 'night_sims';

    /* V7 Act 5 Oversight & Regional Accountability Layers (clean, zero battle clutter when !simAssault) */
    if (T.act5AuditGroup) T.act5AuditGroup.visible = !simAssault && isAct5Audit;
    if (T.act5SecrecyGroup) T.act5SecrecyGroup.visible = !simAssault && isAct5Secrecy;
    if (T.act5MaritimeGroup) T.act5MaritimeGroup.visible = !simAssault && isAct5Maritime;

    /* Stage 3: Hamas 06:29 Assault (active on Stage 3 OR whenever any of the 3 V6 scenarios is engaged!) */
    if (T.blindingDronesGroup) T.blindingDronesGroup.visible = isBlinding;
    if (T.breachTicks114Group) {
      T.breachTicks114Group.visible = (isBreachFlow || isPostbattle) && !(sim && sim.highAlert);
      if (T.breachTickMat) {
        T.breachTickMat.color.setHex((simAssault && !sim.force) ? pal.breach : pal.gapAmber);
        T.breachTickMat.opacity = (sim && sim.force) ? 0.42 : 0.92;
      }
    }
    if (T.breachFlowsGroup) T.breachFlowsGroup.visible = isBreachFlow && !(sim && (sim.force || sim.highAlert));
    if (T.simShortFlowsGroup) T.simShortFlowsGroup.visible = isBreachFlow && !!(sim && sim.force && !sim.highAlert);
    if (T.simContainedGroup) T.simContainedGroup.visible = isBreachFlow && !!(sim && sim.highAlert);
    if (T.zikimAssaultGroup) T.zikimAssaultGroup.visible = isSeaRoute && !(sim && (sim.highAlert || sim.normal || sim.v1));
    if (T.route232AmbushGroup) T.route232AmbushGroup.visible = (isSeaRoute || (simAssault && !sim.normal && !sim.v1)) && !(sim && (sim.highAlert || sim.iaf));
    if (T.reliefLinesGroup) T.reliefLinesGroup.visible = isPostbattle;

    /* V6 Counterfactual live overlay groups (visible immediately on ANY stage when active!) */
    if (T.simReinforceGroup) T.simReinforceGroup.visible = !!(simActive && sim.force);
    if (T.simSensorFansGroup) T.simSensorFansGroup.visible = !!(simActive && sim.highAlert);
    if (T.simIafGroup) T.simIafGroup.visible = !!(simActive && sim.iaf);

    var secKeys = Object.keys(T.sectorMeshes);
    for (var s = 0; s < secKeys.length; s++) {
      var sid = secKeys[s];
      var sm = T.sectorMeshes[sid];
      var st = getEffectiveSectorStatus(sid);
      var colHex = pal.nominal;
      if (st === 'breached') colHex = pal.breach;
      else if (st === 'alert') colHex = pal.gapAmber;
      else if (st === 'relief') colHex = pal.relief;
      sm.accentMat.color.setHex(colHex);
      var sc = state.highlightSectors[sid] ? 1.28 : 1.0;
      sm.group.scale.set(sc, 1.0, sc);
    }

    updatePinVisualStates();
    state.needsRender = true;
  }

  function updatePinVisualStates() {
    for (var i = 0; i < state.pins.length; i++) {
      var pin = state.pins[i];
      var isHigh = !!(state.highlightSectors[pin.id] || state.highlightNodes[pin.id] ||
        state.selectedPinId === pin.id || state.hoveredPinId === pin.id);
      var visible = isPinLayerVisible(pin);

      if (pin._three) {
        pin._three.hitMesh.visible = visible;
        pin._three.halo.visible = visible && isHigh;
        pin._three.haloMat.color.copy(new global.THREE.Color(getPinColorCss(pin)));
      }
    }
    state.needsRender = true;
  }

  /* ========================================================================
     STRICT ZERO-OVERLAP 2D SCREEN-SPACE AABB LABEL CULLING
     ======================================================================== */
  var _projVec = null;
  function projectWorldToScreen(wp, width, height) {
    if (state.useWebGL && state.three.camera) {
      if (!_projVec) _projVec = new global.THREE.Vector3();
      _projVec.set(wp[0], wp[1] + 0.35, wp[2]);
      _projVec.project(state.three.camera);
      if (_projVec.z < -1 || _projVec.z > 1) return null;
      return {
        x: (_projVec.x * 0.5 + 0.5) * width,
        y: (-_projVec.y * 0.5 + 0.5) * height,
        depth: _projVec.z
      };
    }
    return projectWorldTo2DCanvas(wp, width, height);
  }

  function boxesOverlap(a, b, padX, padY) {
    return !(a.right + padX <= b.left || b.right + padX <= a.left ||
             a.bottom + padY <= b.top || b.bottom + padY <= a.top);
  }

  function clearLeaderSvg() {
    var svg = state.leaderSvgEl;
    if (!svg) return;
    if (svg.innerHTML !== undefined) svg.innerHTML = '';
    else if (svg.children) svg.children.length = 0;
  }

  function appendLeaderMark(anchorX, anchorY, box, colorCss, opacity) {
    var svg = state.leaderSvgEl;
    if (!svg) return;
    var ns = 'http://www.w3.org/2000/svg';
    var mk = (typeof document.createElementNS === 'function')
      ? function (tag) { return document.createElementNS(ns, tag); }
      : function (tag) { return document.createElement(tag); };
    var nearX = clamp(anchorX, box.left, box.right);
    var nearY = clamp(anchorY, box.top, box.bottom);
    var pal = getPalette();

    var line = mk('line');
    line.setAttribute('x1', Math.round(anchorX));
    line.setAttribute('y1', Math.round(anchorY));
    line.setAttribute('x2', Math.round(nearX));
    line.setAttribute('y2', Math.round(nearY));
    line.setAttribute('stroke', colorCss);
    line.setAttribute('stroke-width', '1');
    line.setAttribute('stroke-opacity', String(opacity * 0.85));
    svg.appendChild(line);

    var dot = mk('rect');
    dot.setAttribute('x', Math.round(anchorX - 2.5));
    dot.setAttribute('y', Math.round(anchorY - 2.5));
    dot.setAttribute('width', '5');
    dot.setAttribute('height', '5');
    dot.setAttribute('fill', colorCss);
    dot.setAttribute('stroke', pal.bgCss);
    dot.setAttribute('stroke-width', '1');
    dot.setAttribute('opacity', String(opacity));
    svg.appendChild(dot);
  }

  function updateOverlayLabels() {
    if (!state.overlayEl || !state.container) return;
    var w = state.container.clientWidth || 0;
    var h = state.container.clientHeight || 0;
    clearLeaderSvg();
    if (w <= 0 || h <= 0) {
      for (var hIdx = 0; hIdx < state.labelPool.length; hIdx++) hideLabelEl(state.labelPool[hIdx]);
      return;
    }

    var candidates = [];
    for (var i = 0; i < state.pins.length; i++) {
      var pin = state.pins[i];
      if (!isPinLayerVisible(pin)) continue;
      var scr = projectWorldToScreen(pin.worldPos, w, h);
      if (!scr || scr.x < 14 || scr.x > w - 14 || scr.y < 14 || scr.y > h - 14) continue;

      var isSel = state.selectedPinId === pin.id || state.hoveredPinId === pin.id;
      var isHigh = !!(state.highlightSectors[pin.id] || state.highlightNodes[pin.id] || isSel);
      var povActive = isPinPovActive(pin);
      var score = pin.basePriority +
        (isSel ? 2000 : 0) +
        (isHigh ? 1000 : 0) +
        (povActive ? 200 : -100) +
        (1 - clamp(scr.depth, 0, 1)) * 100;
      if (pin.kind === 'sector' && getEffectiveSectorStatus(pin.id) === 'breached') score += 120;

      candidates.push({
        pin: pin, idx: i, x: scr.x, y: scr.y, score: score,
        isHigh: isHigh, povActive: povActive
      });
    }

    candidates.sort(function (a, b) { return b.score - a.score; });

    var maxLabels = w < 540 ? 4 : (w < 740 ? 5 : 7);
    var maxBoxW = w < 520 ? 112 : (w < 740 ? 122 : 132);
    var marginX = 8, gutterX = 8, gutterY = 6;
    /* V6 Fix #2: Strict exclusion strips for top 46px controls & bottom 52px hint bar */
    var safeTop = h > 220 ? 46 : 8;
    var safeBottom = h > 220 ? 52 : 8;
    var maxLeaderDist = 26; // Hard <= 26px cap: cull cleanly rather than teleporting over sea/Gaza!
    var placedBoxes = [
      { left: 0, top: 0, right: w, bottom: safeTop },
      { left: 0, top: Math.max(safeTop, h - safeBottom), right: w, bottom: h }
    ];
    var usedIndices = {};
    var shown = 0;

    for (var c = 0; c < candidates.length; c++) {
      if (shown >= maxLabels) break;
      var cand = candidates[c];
      var lblEl = state.labelPool[cand.idx];
      if (!lblEl) continue;

      /* V6 Fix #3: Guard non-empty label text BEFORE placement/unhiding (zero blank pin boxes!) */
      var displayStr = String(cand.pin.shortLabel || cand.pin.label || '').trim();
      if (!displayStr) continue;

      var estW = Math.min(maxBoxW, Math.max(54, Math.ceil(displayStr.length * 6.8 + 22)));
      var bw = Math.min(maxBoxW, Math.max(lblEl.offsetWidth || 0, estW));
      var bh = Math.max(lblEl.offsetHeight || 0, 24);

      /* Favor landward-eastward (+X) placement so Israeli Envelope labels NEVER sit over sea/Gaza */
      var offsets = [
        { dx: 10,       dy: -bh / 2 },
        { dx: 10,       dy: -bh - 4 },
        { dx: 10,       dy: 4 },
        { dx: -bw / 2,  dy: -bh - 9 },
        { dx: -bw / 2,  dy: 9 }
      ];

      var chosenBox = null;
      for (var oi = 0; oi < offsets.length; oi++) {
        var left = Math.round(clamp(cand.x + offsets[oi].dx, marginX, Math.max(marginX, w - bw - marginX)));
        var top = Math.round(clamp(cand.y + offsets[oi].dy, safeTop + 2, Math.max(safeTop + 2, h - safeBottom - bh - 2)));
        var box = { left: left, top: top, right: left + bw, bottom: top + bh };

        /* Enforce strict <= 26px distance from true ground anchor to nearest box edge */
        var nearX = clamp(cand.x, box.left, box.right);
        var nearY = clamp(cand.y, box.top, box.bottom);
        if (Math.hypot(nearX - cand.x, nearY - cand.y) > maxLeaderDist) continue;

        var hit = false;
        for (var pb = 0; pb < placedBoxes.length; pb++) {
          var pX = pb < 2 ? 0 : gutterX;
          var pY = pb < 2 ? 0 : gutterY;
          if (boxesOverlap(box, placedBoxes[pb], pX, pY)) {
            hit = true;
            break;
          }
        }
        if (!hit) { chosenBox = box; break; }
      }

      if (!chosenBox) continue;

      placedBoxes.push(chosenBox);
      usedIndices[cand.idx] = true;
      shown++;

      /* V6/V7 Fix #3: Populate text, dir, pin-id, aria-label, accent bar & transform BEFORE removing .is-hidden */
      var colCss = getPinColorCss(cand.pin);
      var lblOpacity = (cand.povActive || cand.isHigh) ? 1 : 0.45;
      var txtEl = lblEl.querySelector('.s3d-pin-text');
      var bar = lblEl.querySelector('.s3d-pin-bar');
      if (!txtEl || !bar) {
        lblEl.innerHTML = '<span class="s3d-pin-bar"></span><span class="s3d-pin-text"></span>';
        txtEl = lblEl.querySelector('.s3d-pin-text');
        bar = lblEl.querySelector('.s3d-pin-bar');
      }
      if (txtEl && txtEl.textContent !== displayStr) txtEl.textContent = displayStr;
      if (bar) bar.style.backgroundColor = colCss;
      var langNow = detectLangFromUI();
      lblEl.setAttribute('dir', (langNow === 'ar' || langNow === 'he') ? 'rtl' : 'ltr');
      lblEl.setAttribute('data-pin-id', cand.pin.id);
      lblEl.setAttribute('aria-label', displayStr);
      if (lblEl.removeAttribute) lblEl.removeAttribute('aria-hidden');
      lblEl.tabIndex = 0;
      lblEl.classList.toggle('is-highlighted', cand.isHigh);
      lblEl.style.transform = 'translate3d(' + chosenBox.left + 'px,' + chosenBox.top + 'px,0)';
      lblEl.style.opacity = String(lblOpacity);
      lblEl.style.borderColor = cand.isHigh ? colCss : '';
      lblEl.classList.remove('is-hidden');
      appendLeaderMark(cand.x, cand.y, chosenBox, colCss, lblOpacity);
    }

    for (var j = 0; j < state.labelPool.length; j++) {
      if (!usedIndices[j]) hideLabelEl(state.labelPool[j]);
    }
  }

  /* ========================================================================
     GRACEFUL 2D CANVAS FALLBACK (EDITORIAL SATELLITE DEFAULT + VIGNETTE)
     ======================================================================== */
  function projectWorldTo2DCanvas(wp, width, height) {
    var pos = state.cam.pos, tgt = state.cam.target;
    var fx = tgt[0] - pos[0], fy = tgt[1] - pos[1], fz = tgt[2] - pos[2];
    var fLen = Math.hypot(fx, fy, fz) || 1;
    fx /= fLen; fy /= fLen; fz /= fLen;

    var rx = -fz, ry = 0, rz = fx;
    var rLen = Math.hypot(rx, rz) || 1;
    rx /= rLen; rz /= rLen;

    var ux = ry * fz - rz * fy, uy = rz * fx - rx * fz, uz = rx * fy - ry * fx;
    var dx = wp[0] - pos[0], dy = wp[1] - pos[1], dz = wp[2] - pos[2];

    var camZ = dx * fx + dy * fy + dz * fz;
    if (camZ <= 0.5) return null;

    var camX = dx * rx + dy * ry + dz * rz;
    var camY = dx * ux + dy * uy + dz * uz;
    var fovScale = (height * 0.5) / Math.tan((42 * Math.PI) / 360);
    return {
      x: width * 0.5 + (camX / camZ) * fovScale,
      y: height * 0.5 - (camY / camZ) * fovScale,
      depth: clamp(camZ / 145, 0, 1)
    };
  }

  function drawTexturedTriangle2D(ctx, img, x0, y0, u0, v0, x1, y1, u1, v1, x2, y2, u2, v2) {
    var denom = u0 * (v1 - v2) + u1 * (v2 - v0) + u2 * (v0 - v1);
    if (Math.abs(denom) < 1e-4) return;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.closePath(); ctx.clip();

    var a = (x0 * (v1 - v2) + x1 * (v2 - v0) + x2 * (v0 - v1)) / denom;
    var b = (y0 * (v1 - v2) + y1 * (v2 - v0) + y2 * (v0 - v1)) / denom;
    var c = (x0 * (u2 - u1) + x1 * (u0 - u2) + x2 * (u1 - u0)) / denom;
    var d = (y0 * (u2 - u1) + y1 * (u0 - u2) + y2 * (u1 - u0)) / denom;
    var e = (x0 * (u1 * v2 - u2 * v1) + x1 * (u2 * v0 - u0 * v2) + x2 * (u0 * v1 - u1 * v0)) / denom;
    var f = (y0 * (u1 * v2 - u2 * v1) + y1 * (u2 * v0 - u0 * v2) + y2 * (u0 * v1 - u1 * v0)) / denom;
    ctx.transform(a, b, c, d, e, f);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
  }

  function render2DFallback() {
    var ctx = state.ctx2d;
    var w = state.container ? state.container.clientWidth : 0;
    var h = state.container ? state.container.clientHeight : 0;
    if (!ctx || w <= 0 || h <= 0) return;

    var pal = getPalette();
    ctx.save();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = pal.bgCss;
    ctx.fillRect(0, 0, w, h);

    function drawSheet2D(sheetImg, minX, minZ, sheetW, sheetH, yPlane) {
      if (!sheetImg || sheetImg.width <= 0 || sheetImg.height <= 0 || typeof ctx.transform !== 'function') return;
      var N = 6, gridScr = [];
      for (var gy = 0; gy <= N; gy++) {
        var row = [];
        for (var gx = 0; gx <= N; gx++) {
          row.push({
            scr: projectWorldTo2DCanvas([minX + (gx / N) * sheetW, yPlane, minZ + (gy / N) * sheetH], w, h),
            u: (gx / N) * sheetImg.width, v: (gy / N) * sheetImg.height
          });
        }
        gridScr.push(row);
      }
      for (var r = 0; r < N; r++) {
        for (var c = 0; c < N; c++) {
          var p00 = gridScr[r][c], p10 = gridScr[r][c + 1], p01 = gridScr[r + 1][c], p11 = gridScr[r + 1][c + 1];
          if (p00.scr && p10.scr && p11.scr) {
            drawTexturedTriangle2D(ctx, sheetImg, p00.scr.x, p00.scr.y, p00.u, p00.v, p10.scr.x, p10.scr.y, p10.u, p10.v, p11.scr.x, p11.scr.y, p11.u, p11.v);
          }
          if (p00.scr && p11.scr && p01.scr) {
            drawTexturedTriangle2D(ctx, sheetImg, p00.scr.x, p00.scr.y, p00.u, p00.v, p11.scr.x, p11.scr.y, p11.u, p11.v, p01.scr.x, p01.scr.y, p01.u, p01.v);
          }
        }
      }
    }

    var activeKey = getActiveBasemapKey();
    var regImg = state.basemapImages['regional_' + activeKey];
    var detImg = state.basemapImages[activeKey];
    var rb = getRegionalBounds();
    var b = getBounds();
    if (regImg) drawSheet2D(regImg, rb.offsetXKm - rb.widthKm / 2, rb.offsetZKm - rb.heightKm / 2, rb.widthKm, rb.heightKm, -0.02);
    if (detImg) drawSheet2D(detImg, -b.widthKm / 2, -b.heightKm / 2, b.widthKm, b.heightKm, 0);

    if (regImg || detImg) {
      if (state.mapStyle === 'satellite') {
        ctx.fillStyle = state.theme === 'paper' ? 'rgba(251,250,247,0.14)' : 'rgba(21,20,18,0.20)';
        ctx.fillRect(0, 0, w, h);
      }
      var seaPoly = getMediterraneanSeaPolygonXZ();
      ctx.beginPath();
      var seaStarted = false;
      for (var spIdx = 0; spIdx < seaPoly.length; spIdx++) {
        var spScr = projectWorldTo2DCanvas([seaPoly[spIdx][0], 0.015, seaPoly[spIdx][1]], w, h);
        if (!spScr) continue;
        if (!seaStarted) { ctx.moveTo(spScr.x, spScr.y); seaStarted = true; }
        else ctx.lineTo(spScr.x, spScr.y);
      }
      if (seaStarted) {
        ctx.closePath();
        ctx.fillStyle = state.theme === 'paper' ? 'rgba(110,168,201,0.20)' : 'rgba(28,79,115,0.32)';
        ctx.fill();
      }
    }

    function drawPoly(pts, y, strokeStyle, lineW) {
      ctx.beginPath();
      var started = false;
      for (var i = 0; i < pts.length; i++) {
        var pr = projectWorldTo2DCanvas([pts[i][0], y, pts[i][1]], w, h);
        if (!pr) continue;
        if (!started) { ctx.moveTo(pr.x, pr.y); started = true; }
        else ctx.lineTo(pr.x, pr.y);
      }
      if (!started) return;
      ctx.strokeStyle = strokeStyle; ctx.lineWidth = lineW || 1.2; ctx.stroke();
    }

    for (var rp = 0; rp < GEO.route232Polylines.length; rp++) {
      drawPoly(GEO.route232Polylines[rp], 0.05, state.theme === 'paper' ? '#4d473f' : '#e2dcd0', 1.3);
    }
    ctx.setLineDash([6, 4]);
    drawPoly(GEO.philadelphiPts, 0.06, '#f59e0b', 1.7);
    drawPoly(GEO.sinaiBorderPts, 0.06, state.theme === 'paper' ? '#787166' : '#a89f91', 1.3);
    ctx.setLineDash([]);

    /* Subtle ground-plane cartographic watermarks */
    if (typeof ctx.fillText === 'function') {
      var wms = getGroundWatermarkSpecs();
      ctx.font = '600 11px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      for (var wi = 0; wi < wms.length; wi++) {
        var wp2 = projectWorldTo2DCanvas([wms[wi].x, 0.04, wms[wi].z], w, h);
        if (wp2) {
          ctx.fillStyle = wms[wi].isSea ? pal.watermarkSeaRgba : pal.watermarkRgba;
          ctx.fillText(wms[wi].text, wp2.x, wp2.y);
        }
      }
    }

    var isFortress = state.stage === 'fortress';
    var isGaps = state.stage === 'gaps';
    var isAssault = state.stage === 'assault';
    var isSynth = state.stage === 'synthesis';
    var isAct5 = state.stage === 'act5' || state.substage === 'accountability_2025' || state.substage === 'pmo_secrecy_2025' || state.substage === 'money_energy_proof';
    var sim = getSimFlags();
    var simActive = !!(sim && sim.isCounterfactual);
    var simAssault = !!(sim && sim.activeView);
    var c4iProtected = !!(sim && (sim.cuas || sim.highAlert));
    var c4iFractured = (simAssault || isAssault || isSynth) && !c4iProtected && !isAct5;

    if (state.layers.surface && ((isFortress && !simAssault) || (sim && (sim.cuas || sim.highAlert)))) {
      var fanCount = (sim && sim.highAlert) ? 12 : 6;
      for (var fi = 0; fi < fanCount; fi++) {
        var fsmp = sampleBarrierAtFrac(0.05 + (fi / Math.max(1, fanCount - 1)) * 0.90);
        var sf = projectWorldTo2DCanvas([fsmp.x, 0.08, fsmp.z], w, h);
        if (sf) {
          ctx.fillStyle = (sim && sim.highAlert) ? 'rgba(16,185,129,0.20)' : 'rgba(34,211,238,0.18)';
          ctx.beginPath(); ctx.arc(sf.x, sf.y, (sim && sim.highAlert) ? 28 : 24, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    if (state.layers.forces && (simAssault || isGaps || isAssault || isSynth) && !(sim && sim.highAlert)) {
      var shrinkGaps2d = !!(sim && sim.force);
      for (var g = 0; g < UNMANNED_GAP_SPANS.length; g++) {
        var sub = sliceBarrierSubline(UNMANNED_GAP_SPANS[g].t0, UNMANNED_GAP_SPANS[g].t1, 5);
        drawPoly(sub.map(function (p) { return [p.x, p.z]; }), 0.09, shrinkGaps2d ? 'rgba(245,158,11,0.34)' : 'rgba(245,158,11,0.75)', shrinkGaps2d ? 3 : 6);
      }
    }

    /* V6 2D Counterfactual: Reinforced Emerald Perimeter Rings (normal_2021 / v1_troops) */
    if (state.layers.forces && simActive && sim.force) {
      var rIds2d = ['zikim', 'erez', 'nahal-oz', 'kfar-aza', 'beeri', 'kissufim', 'nir-oz', 'sufa', 'kerem-shalom'];
      for (var ri2 = 0; ri2 < rIds2d.length; ri2++) {
        var rxz = getLandmarkXZ(rIds2d[ri2]);
        var rScr = projectWorldTo2DCanvas([rxz[0], 0.13, rxz[1]], w, h);
        if (rScr) {
          ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.arc(rScr.x, rScr.y, 9, 0, Math.PI * 2); ctx.stroke();
        }
      }
    }

    /* V6 2D Counterfactual: Active SkyStar Halo (v3_balloon) */
    if (state.layers.c4i && sim && sim.balloon) {
      var nh2 = getLandmarkXZ('nahal-oz');
      var nhScr = projectWorldTo2DCanvas([nh2[0], 0.12, nh2[1]], w, h);
      if (nhScr) {
        ctx.fillStyle = 'rgba(56,189,248,0.18)';
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(nhScr.x, nhScr.y, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }

    /* V6 2D Counterfactual: C-UAS Shield Rings (v4_cuas) */
    if (state.layers.c4i && sim && sim.cuas) {
      var cuasPts2d = [[7.80, -6.55], [4.50, -1.10], getLandmarkXZ('kissufim'), getLandmarkXZ('erez'), getLandmarkXZ('nahal-oz'), getLandmarkXZ('sufa')];
      for (var cu2 = 0; cu2 < cuasPts2d.length; cu2++) {
        var cScr = projectWorldTo2DCanvas([cuasPts2d[cu2][0], 0.16, cuasPts2d[cu2][1]], w, h);
        if (cScr) {
          ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.arc(cScr.x, cScr.y, 11, 0, Math.PI * 2); ctx.stroke();
        }
      }
    }

    if (state.layers.surface) {
      var barCol2d = (sim && sim.highAlert) ? '#10b981' : ((simAssault || isAssault) ? ((sim && sim.force) ? '#f59e0b' : '#ef4444') : (isGaps ? '#f59e0b' : '#10b981'));
      drawPoly(GEO.barrierPts, 0.10, barCol2d, 2.2);
    }

    if (state.layers.c4i) {
      var anchors = getC4iAnchors();
      for (var l = 0; l < C4I_LINK_PAIRS.length; l++) {
        var a = anchors[C4I_LINK_PAIRS[l][0]], b2 = anchors[C4I_LINK_PAIRS[l][1]];
        var pA = projectWorldTo2DCanvas([a.x, a.y, a.z], w, h);
        var pB = projectWorldTo2DCanvas([b2.x, b2.y, b2.z], w, h);
        if (pA && pB) {
          ctx.strokeStyle = c4iFractured ? '#ef4444' : '#38bdf8'; ctx.lineWidth = 1.5;
          if (c4iFractured) ctx.setLineDash([5, 5]);
          ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.stroke();
          ctx.setLineDash([]);
        }
      }
    }

    /* V6 2D Counterfactual: Southern IAF Intercept Arcs (v8_iaf / march_2018) */
    if (state.layers.forces && simActive && sim.iaf) {
      var iaf2d = [
        { from: [31.0, 14.0], to: getLandmarkXZ('nahal-oz') },
        { from: [31.0, 14.0], to: getLandmarkXZ('beeri') },
        { from: [22.0, 36.0], to: getLandmarkXZ('nir-oz') }
      ];
      for (var ia2 = 0; ia2 < iaf2d.length; ia2++) {
        var ip0 = projectWorldTo2DCanvas([iaf2d[ia2].from[0], 0.8, iaf2d[ia2].from[1]], w, h);
        var ipm = projectWorldTo2DCanvas([(iaf2d[ia2].from[0] + iaf2d[ia2].to[0]) / 2, 4.0, (iaf2d[ia2].from[1] + iaf2d[ia2].to[1]) / 2], w, h);
        var ip1 = projectWorldTo2DCanvas([iaf2d[ia2].to[0], 0.35, iaf2d[ia2].to[1]], w, h);
        if (ip0 && ipm && ip1) {
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.moveTo(ip0.x, ip0.y); ctx.quadraticCurveTo(ipm.x, ipm.y, ip1.x, ip1.y); ctx.stroke();
        }
      }
    }

    if (state.layers.forces && (simAssault || ((isAssault || isSynth) && state.substage !== 'postbattle'))) {
      if (simAssault || state.substage === 'breach_flow' || state.substage === 'sea_route232' || isSynth) {
        var fps = getBreachFlowPaths();
        for (var bf = 0; bf < fps.length; bf++) {
          var endX = (sim && sim.highAlert) ? fps[bf].via[0] : ((sim && sim.force) ? lerp(fps[bf].via[0], fps[bf].to[0], 0.42) : fps[bf].to[0]);
          var endZ = (sim && sim.highAlert) ? fps[bf].via[1] : ((sim && sim.force) ? lerp(fps[bf].via[1], fps[bf].to[1], 0.42) : fps[bf].to[1]);
          var p0 = projectWorldTo2DCanvas([fps[bf].from[0], 0.14, fps[bf].from[1]], w, h);
          var pm = projectWorldTo2DCanvas([fps[bf].via[0], 0.60, fps[bf].via[1]], w, h);
          var p1 = projectWorldTo2DCanvas([endX, 0.14, endZ], w, h);
          if (p0 && pm && p1) {
            ctx.strokeStyle = '#ef4444'; ctx.lineWidth = (sim && sim.highAlert) ? 1.5 : 2.0;
            ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.quadraticCurveTo(pm.x, pm.y, p1.x, p1.y); ctx.stroke();
          }
        }
      }
    }

    /* V7 Act 5 2D Fallback Visuals (accountability_2025 / pmo_secrecy_2025 / money_energy_proof) */
    if (!simAssault && isAct5) {
      if (state.substage === 'accountability_2025') {
        var audIds2d = ['reim-hq', 'nahal-oz', 'zikim'];
        for (var a2 = 0; a2 < audIds2d.length; a2++) {
          var axz2 = getLandmarkXZ(audIds2d[a2]);
          var aScr2 = projectWorldTo2DCanvas([axz2[0], 0.15, axz2[1]], w, h);
          if (aScr2) {
            ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.0;
            ctx.beginPath(); ctx.arc(aScr2.x, aScr2.y, 13, 0, Math.PI * 2); ctx.stroke();
          }
        }
      } else if (state.substage === 'pmo_secrecy_2025') {
        ctx.setLineDash([5, 4]);
        drawPoly([getLandmarkXZ('nahal-oz'), getLandmarkXZ('reim-hq'), getLandmarkXZ('kissufim'), [26.5, 8.5]], 0.22, '#38bdf8', 1.8);
        ctx.setLineDash([]);
      } else if (state.substage === 'money_energy_proof') {
        ctx.setLineDash([6, 4]);
        drawPoly([[-26, -15], [-16, -21], [-12, -13], [-22, -7], [-26, -15]], 0.12, '#38bdf8', 1.6);
        drawPoly([[-33, -7], [-23, -13], [-19, -4], [-29, 2], [-33, -7]], 0.12, '#f59e0b', 1.6);
        drawPoly([[-21, -11], getLandmarkXZ('gaza-city'), [10.5, 38.5]], 0.18, '#38bdf8', 1.4);
        ctx.setLineDash([]);
      }
    }

    for (var i = 0; i < state.pins.length; i++) {
      var pin = state.pins[i];
      if (!isPinLayerVisible(pin)) continue;
      var scr = projectWorldTo2DCanvas(pin.worldPos, w, h);
      if (!scr) continue;
      var isHigh = !!(state.highlightSectors[pin.id] || state.highlightNodes[pin.id] || state.selectedPinId === pin.id);
      ctx.strokeStyle = getPinColorCss(pin); ctx.lineWidth = isHigh ? 2.2 : 1.5;
      ctx.beginPath(); ctx.arc(scr.x, scr.y, isHigh ? 6 : 4.5, 0, Math.PI * 2); ctx.stroke();
    }

    ctx.restore();
    updateOverlayLabels();
  }

  /* ========================================================================
     CAMERA TWEEN, ORBIT/PAN/ZOOM & RAYCASTING
     ======================================================================== */
  function startCameraTween(goalPos, goalTarget) {
    var clampedTgt = [
      clamp(goalTarget[0], CAM_LIMITS.minX, CAM_LIMITS.maxX),
      clamp(goalTarget[1], -3.5, 8),
      clamp(goalTarget[2], CAM_LIMITS.minZ, CAM_LIMITS.maxZ)
    ];
    var sph = vecToSpherical(goalPos, clampedTgt);
    var clampedPos = sphericalToPos(clampedTgt, sph.radius, sph.theta, sph.phi);
    clampedPos[1] = Math.max(0.9, clampedPos[1]);

    var dPos = Math.hypot(clampedPos[0] - state.cam.pos[0], clampedPos[1] - state.cam.pos[1], clampedPos[2] - state.cam.pos[2]);
    var dTgt = Math.hypot(clampedTgt[0] - state.cam.target[0], clampedTgt[1] - state.cam.target[1], clampedTgt[2] - state.cam.target[2]);
    if (dPos < 0.05 && dTgt < 0.05 && !state.cam.tween) return;

    if (prefersReducedMotion()) { setCameraImmediate(clampedPos, clampedTgt); return; }
    state.cam.tween = {
      startTime: performance.now(), duration: 850,
      fromPos: state.cam.pos.slice(), fromTarget: state.cam.target.slice(),
      toPos: clampedPos, toTarget: clampedTgt
    };
    state.needsRender = true;
  }

  function yieldToUserInteraction() {
    if (state.cam.tween) state.cam.tween = null;
    if (!state.pointer.notifiedGesture && typeof state.onCameraInteract === 'function') {
      state.pointer.notifiedGesture = true;
      state.onCameraInteract();
    }
  }

  function handleCanvasPick(clientX, clientY) {
    if (!state.canvasEl) return;
    var rect = state.canvasEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    if (state.useWebGL && state.three.raycaster && state.three.camera) {
      var ndc = state.three.pointerNdc;
      ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      state.three.raycaster.setFromCamera(ndc, state.three.camera);
      var hits = state.three.raycaster.intersectObjects(state.three.hitMeshes, false);
      for (var i = 0; i < hits.length; i++) {
        if (hits[i].object && hits[i].object.visible && hits[i].object.userData.pinId) {
          selectPin(hits[i].object.userData.pinId);
          return;
        }
      }
      return;
    }

    var lx = clientX - rect.left, ly = clientY - rect.top;
    var bestId = null, bestDist = 18;
    for (var p = 0; p < state.pins.length; p++) {
      var pin = state.pins[p];
      if (!isPinLayerVisible(pin)) continue;
      var scr = projectWorldTo2DCanvas(pin.worldPos, rect.width, rect.height);
      if (!scr) continue;
      var d = Math.hypot(scr.x - lx, scr.y - ly);
      if (d < bestDist) { bestDist = d; bestId = pin.id; }
    }
    if (bestId) selectPin(bestId);
  }

  function bindInputListeners() {
    var root = state.rootEl;
    if (!root) return;

    var activePts = {}, pinchDist = 0;
    function getPairDist() {
      var keys = Object.keys(activePts);
      if (keys.length < 2) return 0;
      return Math.hypot(activePts[keys[1]].x - activePts[keys[0]].x, activePts[keys[1]].y - activePts[keys[0]].y);
    }

    function onPointerDown(e) {
      if (e.target && e.target.closest && e.target.closest('.s3d-pin-label')) return;
      activePts[e.pointerId] = { x: e.clientX, y: e.clientY };
      state.pointer.notifiedGesture = false;
      if (Object.keys(activePts).length >= 2) {
        state.pointer.active = true; state.pointer.mode = 'pinch'; pinchDist = getPairDist(); return;
      }
      state.pointer.active = true;
      state.pointer.mode = (e.button === 2 || e.shiftKey || e.button === 1) ? 'pan' : 'orbit';
      state.pointer.startX = e.clientX; state.pointer.startY = e.clientY;
      state.pointer.lastX = e.clientX; state.pointer.lastY = e.clientY;
      state.pointer.movedPx = 0;
      if (root.setPointerCapture && e.pointerId !== undefined) {
        try { root.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      }
    }

    function onPointerMove(e) {
      if (activePts[e.pointerId]) { activePts[e.pointerId].x = e.clientX; activePts[e.pointerId].y = e.clientY; }
      if (!state.pointer.active) { updateHoverCursor(e.clientX, e.clientY); return; }
      if (state.pointer.mode === 'pinch' && Object.keys(activePts).length >= 2) {
        var nextDist = getPairDist();
        if (pinchDist > 0 && nextDist > 0) {
          yieldToUserInteraction();
          state.cam.goalRadius = clamp(state.cam.goalRadius * (pinchDist / nextDist), CAM_LIMITS.minR, CAM_LIMITS.maxR);
          state.needsRender = true;
        }
        pinchDist = nextDist;
        return;
      }
      var dx = e.clientX - state.pointer.lastX, dy = e.clientY - state.pointer.lastY;
      state.pointer.lastX = e.clientX; state.pointer.lastY = e.clientY;
      state.pointer.movedPx += Math.hypot(dx, dy);
      if (state.pointer.movedPx > 4) yieldToUserInteraction();

      if (state.pointer.mode === 'pan') {
        var panSpeed = state.cam.goalRadius * 0.0018;
        var cosT = Math.cos(state.cam.theta), sinT = Math.sin(state.cam.theta);
        state.cam.goalTarget[0] = clamp(state.cam.goalTarget[0] - (dx * cosT + dy * sinT) * panSpeed, CAM_LIMITS.minX, CAM_LIMITS.maxX);
        state.cam.goalTarget[2] = clamp(state.cam.goalTarget[2] + (dx * sinT - dy * cosT) * panSpeed, CAM_LIMITS.minZ, CAM_LIMITS.maxZ);
      } else {
        state.cam.goalTheta -= dx * 0.0065;
        state.cam.goalPhi = clamp(state.cam.goalPhi - dy * 0.0065, CAM_LIMITS.minPhi, CAM_LIMITS.maxPhi);
      }
      state.needsRender = true;
    }

    function onPointerUp(e) {
      delete activePts[e.pointerId];
      if (!state.pointer.active) return;
      if (state.pointer.mode === 'pinch') {
        if (Object.keys(activePts).length < 2) { state.pointer.active = false; pinchDist = 0; }
        return;
      }
      var wasClick = state.pointer.movedPx <= 5;
      state.pointer.active = false;
      state.pointer.notifiedGesture = false;
      if (wasClick) handleCanvasPick(e.clientX, e.clientY);
    }

    function onWheel(e) {
      e.preventDefault();
      state.pointer.notifiedGesture = false;
      yieldToUserInteraction();
      state.cam.goalRadius = clamp(state.cam.goalRadius * (1 + clamp(e.deltaY, -180, 180) * 0.0012), CAM_LIMITS.minR, CAM_LIMITS.maxR);
      state.needsRender = true;
    }

    function onContextMenu(e) { e.preventDefault(); }

    function onKeyDown(e) {
      var step = 0.08;
      state.pointer.notifiedGesture = false;
      if (e.key === 'ArrowLeft') { yieldToUserInteraction(); state.cam.goalTheta -= step; }
      else if (e.key === 'ArrowRight') { yieldToUserInteraction(); state.cam.goalTheta += step; }
      else if (e.key === 'ArrowUp') { yieldToUserInteraction(); state.cam.goalPhi = clamp(state.cam.goalPhi - step, CAM_LIMITS.minPhi, CAM_LIMITS.maxPhi); }
      else if (e.key === 'ArrowDown') { yieldToUserInteraction(); state.cam.goalPhi = clamp(state.cam.goalPhi + step, CAM_LIMITS.minPhi, CAM_LIMITS.maxPhi); }
      else if (e.key === '+' || e.key === '=') { yieldToUserInteraction(); state.cam.goalRadius = clamp(state.cam.goalRadius * 0.88, CAM_LIMITS.minR, CAM_LIMITS.maxR); }
      else if (e.key === '-' || e.key === '_') { yieldToUserInteraction(); state.cam.goalRadius = clamp(state.cam.goalRadius * 1.12, CAM_LIMITS.minR, CAM_LIMITS.maxR); }
      else return;
      e.preventDefault();
      state.needsRender = true;
    }

    root.addEventListener('pointerdown', onPointerDown);
    root.addEventListener('pointermove', onPointerMove);
    root.addEventListener('pointerup', onPointerUp);
    root.addEventListener('pointercancel', onPointerUp);
    root.addEventListener('wheel', onWheel, { passive: false });
    root.addEventListener('contextmenu', onContextMenu);
    root.addEventListener('keydown', onKeyDown);

    state.boundHandlers = {
      onPointerDown: onPointerDown, onPointerMove: onPointerMove, onPointerUp: onPointerUp,
      onWheel: onWheel, onContextMenu: onContextMenu, onKeyDown: onKeyDown
    };
  }

  function updateHoverCursor(clientX, clientY) {
    if (!state.canvasEl || !state.useWebGL || !state.three.raycaster || !state.three.camera) return;
    var rect = state.canvasEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    state.three.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    state.three.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    state.three.raycaster.setFromCamera(state.three.pointerNdc, state.three.camera);
    var hits = state.three.raycaster.intersectObjects(state.three.hitMeshes, false);
    var nextHover = null;
    for (var i = 0; i < hits.length; i++) {
      if (hits[i].object && hits[i].object.visible && hits[i].object.userData.pinId) {
        nextHover = hits[i].object.userData.pinId;
        break;
      }
    }
    if (nextHover !== state.hoveredPinId) {
      state.hoveredPinId = nextHover;
      state.canvasEl.style.cursor = nextHover ? 'pointer' : 'grab';
      updatePinVisualStates();
    }
  }

  /* ========================================================================
     ANIMATION LOOP
     ======================================================================== */
  var _upVec = null;
  function animateThreeEffects(t) {
    var T = state.three;
    if (!_upVec && global.THREE) _upVec = new global.THREE.Vector3(0, 1, 0);

    for (var l = 0; l < T.c4iLinks.length; l++) {
      var lk = T.c4iLinks[l];
      if (lk.pulseMesh.visible) lk.curve.getPoint((t * 0.36 + lk.phaseOffset) % 1, lk.pulseMesh.position);
    }

    if (T.nightSimsGroup && T.nightSimsGroup.visible) {
      for (var si = 0; si < T.nightSimBeacons.length; si++) {
        var sb = T.nightSimBeacons[si];
        var ph = (t * 0.8 + sb.offset) % 1;
        var sc = 0.85 + Math.sin(ph * Math.PI) * 0.55;
        sb.mesh.scale.set(sc, sc, 1);
        sb.mat.opacity = 0.45 + Math.sin(ph * Math.PI) * 0.45;
      }
    }

    if (T.blindingDronesGroup && T.blindingDronesGroup.visible) {
      for (var dr = 0; dr < T.blindingDrones.length; dr++) {
        var dObj = T.blindingDrones[dr];
        dObj.curve.getPoint((t * 0.42 + dObj.offset) % 1, dObj.mesh.position);
        dObj.mesh.rotation.y = t * 1.4;
      }
    }

    if (T.breachFlowsGroup && T.breachFlowsGroup.visible) {
      for (var fc = 0; fc < T.breachFlowChevrons.length; fc++) {
        var ch = T.breachFlowChevrons[fc];
        var fu = (t * 0.46 + ch.offset) % 1;
        ch.curve.getPoint(fu, ch.mesh.position);
        var tan = ch.curve.getTangent(fu).normalize();
        ch.mesh.quaternion.setFromUnitVectors(_upVec, tan);
      }
      if (T.paragliderObj) T.paragliderObj.curve.getPoint((t * 0.35) % 1, T.paragliderObj.mesh.position);
    }

    if (T.simIafGroup && T.simIafGroup.visible) {
      for (var ic = 0; ic < T.simIafChevrons.length; ic++) {
        var ich = T.simIafChevrons[ic];
        var iu = (t * 0.58 + ich.offset) % 1;
        ich.curve.getPoint(iu, ich.mesh.position);
        var itan = ich.curve.getTangent(iu).normalize();
        ich.mesh.quaternion.setFromUnitVectors(_upVec, itan);
      }
    }
  }

  function tickFrame(nowMs) {
    state.rafId = global.requestAnimationFrame(tickFrame);
    if (!state.container || state.container.clientWidth === 0 || state.container.clientHeight === 0) return;

    var dt = state.lastFrameMs ? Math.min(0.05, (nowMs - state.lastFrameMs) / 1000) : 0.016;
    state.lastFrameMs = nowMs;
    var reduced = prefersReducedMotion();

    var moved = false;
    if (state.cam.tween) {
      var tw = state.cam.tween;
      var rawT = clamp((nowMs - tw.startTime) / tw.duration, 0, 1);
      var k = easeInOutCubic(rawT);
      var curPos = [lerp(tw.fromPos[0], tw.toPos[0], k), lerp(tw.fromPos[1], tw.toPos[1], k), lerp(tw.fromPos[2], tw.toPos[2], k)];
      var curTgt = [lerp(tw.fromTarget[0], tw.toTarget[0], k), lerp(tw.fromTarget[1], tw.toTarget[1], k), lerp(tw.fromTarget[2], tw.toTarget[2], k)];
      var sph = vecToSpherical(curPos, curTgt);
      state.cam.target = curTgt; state.cam.goalTarget = curTgt.slice();
      state.cam.radius = sph.radius; state.cam.theta = sph.theta; state.cam.phi = sph.phi;
      state.cam.goalRadius = sph.radius; state.cam.goalTheta = sph.theta; state.cam.goalPhi = sph.phi;
      state.cam.pos = curPos;
      moved = true;
      if (rawT >= 1) state.cam.tween = null;
    } else {
      var damp = reduced ? 1 : clamp(dt * 9.5, 0.09, 0.45);
      if (Math.abs(state.cam.goalRadius - state.cam.radius) > 0.01 ||
          Math.abs(state.cam.goalTheta - state.cam.theta) > 0.0005 ||
          Math.abs(state.cam.goalPhi - state.cam.phi) > 0.0005 ||
          Math.abs(state.cam.goalTarget[0] - state.cam.target[0]) > 0.005 ||
          Math.abs(state.cam.goalTarget[1] - state.cam.target[1]) > 0.005 ||
          Math.abs(state.cam.goalTarget[2] - state.cam.target[2]) > 0.005) {
        state.cam.radius = lerp(state.cam.radius, state.cam.goalRadius, damp);
        state.cam.theta = lerp(state.cam.theta, state.cam.goalTheta, damp);
        state.cam.phi = lerp(state.cam.phi, state.cam.goalPhi, damp);
        state.cam.target[0] = lerp(state.cam.target[0], state.cam.goalTarget[0], damp);
        state.cam.target[1] = lerp(state.cam.target[1], state.cam.goalTarget[1], damp);
        state.cam.target[2] = lerp(state.cam.target[2], state.cam.goalTarget[2], damp);
        state.cam.pos = sphericalToPos(state.cam.target, state.cam.radius, state.cam.theta, state.cam.phi);
        moved = true;
      }
    }

    if (!reduced) {
      state.clockPhase += dt;
      if (state.useWebGL) { animateThreeEffects(state.clockPhase); moved = true; }
    } else if (state.useWebGL && state.needsRender) {
      animateThreeEffects(0.45);
    }

    if (!moved && !state.needsRender) return;
    state.needsRender = false;

    if (state.useWebGL && state.three.renderer && state.three.camera) {
      state.three.camera.position.set(state.cam.pos[0], state.cam.pos[1], state.cam.pos[2]);
      state.three.camera.lookAt(state.cam.target[0], state.cam.target[1], state.cam.target[2]);
      state.three.camera.updateMatrixWorld();
      state.three.renderer.render(state.three.scene, state.three.camera);
      updateOverlayLabels();
    } else {
      render2DFallback();
    }
  }

  function resolveStageFromPreset(preset) {
    var sv = preset.stage_visual || {};
    var directive = preset.scene_3d || preset.directive || sv.scene_3d || null;
    var stage = preset.stage || sv.stage || null;
    var closeUp = preset.closeUp !== undefined ? preset.closeUp : (sv.closeUp !== undefined ? sv.closeUp : null);
    var compare2018 = !!(preset.compare2018 || sv.compare2018);
    var substage = preset.substage || sv.substage || null;

    if (!directive && (substage === 'accountability_2025' || substage === 'pmo_secrecy_2025' || substage === 'money_energy_proof')) {
      directive = substage;
    }
    if (!directive && (preset.mode === 'accountability_2025' || preset.mode === 'pmo_secrecy_2025' || preset.mode === 'money_energy_proof')) {
      directive = preset.mode;
    }
    if (directive && ACT5_DIRECTIVE_DEFAULTS[directive]) {
      return { stage: 'act5', closeUp: directive, compare2018: false, substage: directive };
    }

    if (!stage) {
      var m = preset.mode || '';
      if (m === 'cutaway') { stage = 'fortress'; closeUp = 'cutaway'; }
      else if (m === 'regional') { stage = 'gaps'; }
      else if (m === 'blinding') { stage = 'assault'; substage = 'blinding_0629'; }
      else if (m === 'postbattle') { stage = 'assault'; substage = 'postbattle'; }
      else stage = 'fortress';
    }

    if (!substage) {
      if (stage === 'fortress') {
        if (closeUp === 'cutaway') substage = 'cutaway';
        else if (closeUp === 'zikim') substage = 'zikim_ndaa';
        else if (compare2018) substage = 'march2018';
        else substage = 'overview';
      } else if (stage === 'gaps') {
        if (closeUp === 'nahal-oz') substage = 'local_blindspots';
        else if (preset.tick_code && preset.tick_code !== 'baseline') substage = 'night_sims';
        else substage = 'troop_gaps';
      } else if (stage === 'assault') {
        if (preset.tick_code === '06:29') substage = 'blinding_0629';
        else if (closeUp === 'route232' || preset.tick_code === '13:50') substage = 'sea_route232';
        else if (preset.tick_code === '19:00') substage = 'postbattle';
        else substage = 'breach_flow';
      } else if (stage === 'act5' || stage === 'accountability') {
        substage = 'accountability_2025';
      } else {
        substage = 'convergence';
      }
    }

    return { stage: stage, closeUp: closeUp, compare2018: compare2018, substage: substage };
  }

  function renderImmediateFrame() {
    if (!state.container || state.container.clientWidth <= 0 || state.container.clientHeight <= 0) return;
    if (state.useWebGL && state.three.renderer && state.three.camera && state.three.scene) {
      state.three.camera.position.set(state.cam.pos[0], state.cam.pos[1], state.cam.pos[2]);
      state.three.camera.lookAt(state.cam.target[0], state.cam.target[1], state.cam.target[2]);
      state.three.camera.updateMatrixWorld();
      state.three.renderer.render(state.three.scene, state.three.camera);
      updateOverlayLabels();
      state.hasRenderedOnce = true;
    } else if (state.ctx2d) {
      render2DFallback();
      state.hasRenderedOnce = true;
    }
  }

  /* ========================================================================
     PUBLIC API: window.Scene3D
     ======================================================================== */
  var Scene3D = {
    init: function (containerEl, opts) {
      if (!containerEl) return;
      if (state.initialized) Scene3D.destroy();

      opts = opts || {};
      createStyleInjector();
      initProjectedGeometry();

      state.container = containerEl;
      state.theme = opts.theme === 'paper' ? 'paper' : 'ink';
      state.mapStyle = opts.mapStyle === 'carto' ? 'carto' : 'satellite';
      state.onSelectPin = typeof opts.onSelectPin === 'function' ? opts.onSelectPin : null;
      state.onCameraInteract = typeof opts.onCameraInteract === 'function' ? opts.onCameraInteract : null;

      var root = document.createElement('div');
      root.className = 's3d-root';
      root.tabIndex = 0;
      root.setAttribute('role', 'region');
      root.setAttribute('aria-label', '3D Gaza Perimeter Tactical Scene');

      var canvas = document.createElement('canvas');
      canvas.className = 's3d-canvas';
      canvas.style.cursor = 'grab';

      var overlay = document.createElement('div');
      overlay.className = 's3d-overlay';

      var leaderSvg = (typeof document.createElementNS === 'function')
        ? document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        : document.createElement('svg');
      leaderSvg.setAttribute('class', 's3d-leaders');
      leaderSvg.setAttribute('aria-hidden', 'true');
      overlay.appendChild(leaderSvg);

      root.appendChild(canvas);
      root.appendChild(overlay);
      containerEl.innerHTML = '';
      containerEl.appendChild(root);

      state.rootEl = root;
      state.canvasEl = canvas;
      state.overlayEl = overlay;
      state.leaderSvgEl = leaderSvg;

      var hasWebGL = !!(global.THREE && typeof global.THREE.WebGLRenderer === 'function' && probeWebGLSupport());
      state.useWebGL = false;

      if (hasWebGL) {
        try {
          var THREE = global.THREE;
          var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'default' });
          renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
          var w = Math.max(containerEl.clientWidth || 800, 1);
          var h = Math.max(containerEl.clientHeight || 500, 1);
          renderer.setSize(w, h, false);

          var camera = new THREE.PerspectiveCamera(42, w / h, 0.25, 720);
          state.three.renderer = renderer;
          state.three.camera = camera;
          state.three.raycaster = new THREE.Raycaster();
          state.three.pointerNdc = new THREE.Vector2();
          state.useWebGL = true;
        } catch (err) {
          state.useWebGL = false;
        }
      }

      if (!state.useWebGL) {
        state.ctx2d = canvas.getContext('2d');
        var badge = document.createElement('div');
        badge.className = 's3d-fallback-badge';
        badge.textContent = uiText('scene_fallback_notice', '2D Tactical Projection (WebGL unavailable)');
        root.appendChild(badge);
        state.fallbackBadgeEl = badge;
      }

      preloadBasemapAssets();
      rebuildPinsCatalog();
      if (state.useWebGL) buildThreeScene();

      Scene3D.setTheme(state.theme);
      setCameraImmediate(DEFAULT_CAMERA_PRESETS.fortress.pos, DEFAULT_CAMERA_PRESETS.fortress.target);
      bindInputListeners();

      if (typeof global.ResizeObserver === 'function') {
        state.resizeObserver = new global.ResizeObserver(function () { Scene3D.resize(); });
        state.resizeObserver.observe(containerEl);
        if (containerEl.parentElement && containerEl.parentElement !== containerEl) {
          try { state.resizeObserver.observe(containerEl.parentElement); } catch (eObs) { /* noop */ }
        }
      } else {
        global.addEventListener('resize', Scene3D.resize);
      }

      state.initialized = true;
      Scene3D.resize();
      if (state.pendingSceneKey) {
        var pk = state.pendingSceneKey;
        state.pendingSceneKey = null;
        Scene3D.setScene(pk, { immediate: true });
      }
      state.lastFrameMs = performance.now();
      state.rafId = global.requestAnimationFrame(tickFrame);
    },

    setTheme: function (theme) {
      state.theme = theme === 'paper' ? 'paper' : 'ink';
      var pal = getPalette();
      if (state.rootEl) {
        state.rootEl.style.backgroundColor = pal.bgCss;
        state.rootEl.style.setProperty('--s3d-surface', pal.surfaceCss);
        state.rootEl.style.setProperty('--s3d-text', pal.textCss);
        state.rootEl.style.setProperty('--s3d-muted', pal.mutedCss);
        state.rootEl.style.setProperty('--s3d-border', pal.borderCss);
      }
      if (state.useWebGL && state.three.scene) buildThreeScene();
      updateOverlayLabels();
      state.needsRender = true;
    },

    setMapStyle: function (style) {
      state.mapStyle = style === 'carto' ? 'carto' : 'satellite';
      preloadBasemapAssets();
      if (state.useWebGL && state.three.basemapMat) {
        applyActiveBasemapTexture();
      } else if (state.ctx2d) {
        render2DFallback();
      }
      state.needsRender = true;
    },

    setData: function (dataset, uiStrings) {
      state.dataset = dataset || null;
      state.uiStrings = uiStrings || {};
      state.sectors = (dataset && Array.isArray(dataset.sectors)) ? dataset.sectors : [];
      state.evidenceGraph = (dataset && dataset.evidence_graph) || null;
      state.sectorStatus = computeSectorStatuses(state.currentTick, state.sectors);

      if (state.fallbackBadgeEl) {
        state.fallbackBadgeEl.textContent = uiText('scene_fallback_notice', '2D Tactical Projection (WebGL unavailable)');
      }

      rebuildPinsCatalog();
      if (state.useWebGL && state.three.scene) buildThreeScene();
      if (state.pendingSceneKey) {
        var pend = state.pendingSceneKey;
        state.pendingSceneKey = null;
        Scene3D.setScene(pend, { immediate: true });
      } else {
        updateOverlayLabels();
        if (state.sim) renderImmediateFrame();
      }
      state.needsRender = true;
    },

    applyScenePreset: function (preset) {
      if (!preset) return;
      var resolved = resolveStageFromPreset(preset);
      state.stage = resolved.stage;
      state.closeUp = resolved.closeUp;
      state.compare2018 = resolved.compare2018;
      state.substage = resolved.substage;

      if (preset.layers) Scene3D.setLayers(preset.layers);

      state.highlightSectors = {};
      if (Array.isArray(preset.highlight_sectors)) {
        for (var i = 0; i < preset.highlight_sectors.length; i++) state.highlightSectors[preset.highlight_sectors[i]] = true;
      }
      state.highlightNodes = {};
      if (Array.isArray(preset.highlight_nodes)) {
        for (var j = 0; j < preset.highlight_nodes.length; j++) state.highlightNodes[preset.highlight_nodes[j]] = true;
      }

      if (preset.tick_code && preset.tick_code !== 'baseline' && state.dataset && Array.isArray(state.dataset.timeline_ticks)) {
        var matched = null;
        var ticks = state.dataset.timeline_ticks;
        for (var t = 0; t < ticks.length; t++) {
          if (ticks[t].time_code === preset.tick_code || ticks[t].id === preset.tick_code) {
            matched = ticks[t]; break;
          }
        }
        state.currentTick = matched;
      } else if (preset.tick_code === 'baseline') {
        state.currentTick = null;
      }

      state.sectorStatus = computeSectorStatuses(state.currentTick, state.sectors);
      applyStageAndTickVisuals();

      var fallbackCam = DEFAULT_CAMERA_PRESETS[state.substage] || DEFAULT_CAMERA_PRESETS[state.closeUp] || DEFAULT_CAMERA_PRESETS[state.stage] || DEFAULT_CAMERA_PRESETS.fortress;
      var goalPos = isFiniteVec3(preset.pos) ? preset.pos.map(Number) : fallbackCam.pos;
      var goalTarget = isFiniteVec3(preset.target) ? preset.target.map(Number) : fallbackCam.target;
      if (preset.immediate || !state.hasRenderedOnce) {
        setCameraImmediate(goalPos, goalTarget);
        renderImmediateFrame();
      } else {
        startCameraTween(goalPos, goalTarget);
        updateOverlayLabels();
      }
    },

    setScene: function (sceneKey, opts) {
      if (!sceneKey) return;
      var key = String(sceneKey).trim();
      if (!key) return;
      var imm = !!(opts && opts.immediate);

      if (!state.initialized) {
        state.pendingSceneKey = key;
        return;
      }

      /* 1. Try exact match in loaded dataset story_acts (s01..s18 or scene_3d directive) */
      if (state.dataset && Array.isArray(state.dataset.story_acts)) {
        for (var a = 0; a < state.dataset.story_acts.length; a++) {
          var scenes = state.dataset.story_acts[a].scenes || [];
          for (var s = 0; s < scenes.length; s++) {
            var sc = scenes[s];
            if (sc.id === key || sc.scene_3d === key || (sc.camera_preset && sc.camera_preset.substage === key)) {
              var merged = Object.assign({}, sc.camera_preset || {}, {
                scene_3d: sc.scene_3d || (sc.camera_preset && sc.camera_preset.scene_3d) || SCENE_ID_TO_DIRECTIVE[sc.id],
                highlight_sectors: sc.highlight_sectors,
                highlight_nodes: sc.highlight_nodes,
                immediate: imm
              });
              Scene3D.applyScenePreset(merged);
              return;
            }
          }
        }
      }

      /* 2. Direct Act 5 directive or scene alias (s16/s17/s18 -> accountability_2025/pmo_secrecy_2025/money_energy_proof) */
      var mappedDir = ACT5_DIRECTIVE_DEFAULTS[key] ? key : (SCENE_ID_TO_DIRECTIVE[key] || null);
      if (mappedDir && ACT5_DIRECTIVE_DEFAULTS[mappedDir]) {
        Scene3D.applyScenePreset(Object.assign({}, ACT5_DIRECTIVE_DEFAULTS[mappedDir], { scene_3d: mappedDir, immediate: imm }));
        return;
      }

      /* 3. Named default preset fallback (fortress, gaps, assault, synthesis, cutaway, zikim, blinding, postbattle) */
      if (DEFAULT_CAMERA_PRESETS[key]) {
        Scene3D.applyScenePreset({
          stage: (key === 'fortress' || key === 'gaps' || key === 'assault' || key === 'synthesis') ? key : undefined,
          mode: key,
          pos: DEFAULT_CAMERA_PRESETS[key].pos,
          target: DEFAULT_CAMERA_PRESETS[key].target,
          immediate: imm
        });
        return;
      }

      /* Remember for post-setData replay if invoked before dataset arrived */
      state.pendingSceneKey = key;
    },

    setTick: function (tickObj, sectors) {
      state.currentTick = tickObj || null;
      if (Array.isArray(sectors)) state.sectors = sectors;

      if (!tickObj) {
        state.stage = 'fortress'; state.substage = 'overview';
      } else {
        var ph = tickObj.phase || 'overnight';
        if (ph === 'overnight') { state.stage = 'gaps'; state.substage = 'night_sims'; }
        else if (ph === 'blinding') { state.stage = 'assault'; state.substage = 'blinding_0629'; }
        else if (ph === 'breach') { state.stage = 'assault'; state.substage = 'breach_flow'; }
        else if (ph === 'collapse') { state.stage = 'assault'; state.substage = 'sea_route232'; }
        else if (ph === 'relief') { state.stage = 'assault'; state.substage = 'postbattle'; }
      }

      state.sectorStatus = computeSectorStatuses(state.currentTick, state.sectors);
      applyStageAndTickVisuals();
      updateOverlayLabels();
    },

    setPovLens: function (povId, evidenceGraph) {
      state.pov = povId || 'neutral';
      if (evidenceGraph) state.evidenceGraph = evidenceGraph;
      for (var i = 0; i < state.pins.length; i++) {
        var evNode = findEvidenceNode(state.pins[i].id);
        if (evNode && Array.isArray(evNode.povs)) state.pins[i].povs = evNode.povs;
      }
      applyStageAndTickVisuals();
      updateOverlayLabels();
      state.needsRender = true;
    },

    setLayers: function (layersObj) {
      if (!layersObj) return;
      var keys = ['subterranean', 'surface', 'c4i', 'forces', 'anomalies'];
      for (var i = 0; i < keys.length; i++) {
        if (typeof layersObj[keys[i]] === 'boolean') state.layers[keys[i]] = layersObj[keys[i]];
      }
      applyStageAndTickVisuals();
      updateOverlayLabels();
    },

    setScenarioSimulation: function (simState) {
      state.sim = normalizeSimState(simState);
      if (state.useWebGL && state.three.scene) {
        applyStageAndTickVisuals();
        renderImmediateFrame();
      } else if (state.ctx2d) {
        render2DFallback();
      } else {
        updateOverlayLabels();
      }
      state.needsRender = true;
      return computeSimulationMetrics();
    },

    getSimulationMetrics: function () {
      return computeSimulationMetrics();
    },

    resize: function () {
      if (!state.container || !state.canvasEl) return;
      var w = state.container.clientWidth || 0;
      var h = state.container.clientHeight || 0;
      if (w <= 0 || h <= 0) {
        for (var i = 0; i < state.labelPool.length; i++) hideLabelEl(state.labelPool[i]);
        clearLeaderSvg();
        return;
      }

      if (state.useWebGL && state.three.renderer && state.three.camera) {
        state.canvasEl.style.width = '100%';
        state.canvasEl.style.height = '100%';
        state.three.camera.aspect = w / h;
        state.three.camera.position.set(state.cam.pos[0], state.cam.pos[1], state.cam.pos[2]);
        state.three.camera.lookAt(state.cam.target[0], state.cam.target[1], state.cam.target[2]);
        state.three.camera.updateProjectionMatrix();
        state.three.camera.updateMatrixWorld();
        state.three.renderer.setSize(w, h, false);
        if (state.three.scene) {
          state.three.renderer.render(state.three.scene, state.three.camera);
          state.hasRenderedOnce = true;
        }
        updateOverlayLabels();
      } else if (state.ctx2d) {
        var dpr = Math.min(global.devicePixelRatio || 1, 2);
        state.canvasEl.width = Math.round(w * dpr);
        state.canvasEl.height = Math.round(h * dpr);
        state.ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        render2DFallback();
        state.hasRenderedOnce = true;
      } else {
        updateOverlayLabels();
      }
      state.needsRender = true;
    },

    destroy: function () {
      if (state.rafId !== null) {
        global.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      if (state.resizeObserver) {
        try { state.resizeObserver.disconnect(); } catch (e) { /* noop */ }
        state.resizeObserver = null;
      }
      global.removeEventListener('resize', Scene3D.resize);

      if (state.rootEl && state.boundHandlers) {
        var bh = state.boundHandlers;
        state.rootEl.removeEventListener('pointerdown', bh.onPointerDown);
        state.rootEl.removeEventListener('pointermove', bh.onPointerMove);
        state.rootEl.removeEventListener('pointerup', bh.onPointerUp);
        state.rootEl.removeEventListener('pointercancel', bh.onPointerUp);
        state.rootEl.removeEventListener('wheel', bh.onWheel);
        state.rootEl.removeEventListener('contextmenu', bh.onContextMenu);
        state.rootEl.removeEventListener('keydown', bh.onKeyDown);
      }
      state.boundHandlers = null;

      disposeSceneObjects();
      var texKeys = ['ink', 'paper', 'satellite', 'regional_ink', 'regional_paper', 'regional_satellite'];
      for (var tk = 0; tk < texKeys.length; tk++) {
        if (state.basemapTextures[texKeys[tk]]) {
          try { state.basemapTextures[texKeys[tk]].dispose(); } catch (eTex) { /* noop */ }
          state.basemapTextures[texKeys[tk]] = null;
        }
        state.basemapImages[texKeys[tk]] = null;
      }
      if (state.vignetteAlphaTex) {
        try { state.vignetteAlphaTex.dispose(); } catch (eV) { /* noop */ }
        state.vignetteAlphaTex = null;
      }
      if (state.seaMaskTex) {
        try { state.seaMaskTex.dispose(); } catch (eS) { /* noop */ }
        state.seaMaskTex = null;
      }

      if (state.three.renderer) {
        try { state.three.renderer.dispose(); } catch (e2) { /* noop */ }
        state.three.renderer = null;
      }
      state.three.scene = null;
      state.three.camera = null;

      if (state.container) state.container.innerHTML = '';
      state.container = null; state.rootEl = null; state.canvasEl = null;
      state.overlayEl = null; state.leaderSvgEl = null; state.fallbackBadgeEl = null; state.ctx2d = null;
      state.labelPool = []; state.highlightSectors = {}; state.highlightNodes = {};
      state.sim = null; state.pendingSceneKey = null; state.hasRenderedOnce = false;
      state.selectedPinId = null; state.hoveredPinId = null; state.initialized = false;
    }
  };

  global.Scene3D = Scene3D;
})(window);
