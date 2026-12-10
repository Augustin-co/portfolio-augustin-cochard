(function () {
  'use strict';

  /* ==========================================================================
     1. World Geometry, Palette & Mock UI Copy
     ========================================================================== */

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const WORLD_W = 13600;
  const WORLD_H = 1920;
  const WORLD_CENTER_Y = 960;
  const HERO_RIGHT = 1440;

  const ZONE_COLORS = {
    parcours: '#1b1815',
    neomia: '#1b1815',
    projets: '#1b1815',
    methode: '#1b1815'
  };

  const ZONES = [
    { id: 'parcours', x: 2160, y: 360, w: 3360, h: 960, color: ZONE_COLORS.parcours, glow: [3840, 820] },
    { id: 'neomia', x: 6120, y: 360, w: 1680, h: 960, color: ZONE_COLORS.neomia, glow: [6920, 800] },
    { id: 'projets', x: 8280, y: 360, w: 1680, h: 960, color: ZONE_COLORS.projets, glow: [9000, 800] },
    { id: 'methode', x: 10320, y: 360, w: 2720, h: 960, color: ZONE_COLORS.methode, glow: [11660, 820] }
  ];

  const ROCKET_FROM = [5380, 890];
  const ROCKET_TO = [6340, 820];
  const ROCKET_RAIL_START = 3100;
  const ROCKET_RAIL_END = 4200;
  const RAIL_END = 7900;

  const MINIMAP_MIN_X = 2040;
  const MINIMAP_MAX_X = 13100;
  const MINIMAP_SPAN_X = MINIMAP_MAX_X - MINIMAP_MIN_X;

  // Compact UI-chrome labels inside the miniature visual project mocks
  const MOCK_UI = {
    fr: {
      compassHead: 'Weekly · maintenant',
      compassTag: 'DSI · Q2',
      compassRows: [
        { name: 'Refonte SSO', pct: 78, pill: 'On track', cls: 'green' },
        { name: 'API Portails', pct: 52, pill: 'À suivre', cls: 'amber' },
        { name: 'Data Hub', pct: 100, pill: 'Livré', cls: 'indigo' },
        { name: 'ERP Région', pct: 34, pill: 'Arbitrage', cls: 'red' }
      ],
      termBadge: '26 min',
      termLines: [
        { cls: 'term-cmd', text: '$ claude run test-writer --spec=si-v3' },
        { cls: 'term-dim', text: '→ analyse 14 specs + règles métier…' },
        { cls: '', text: '→ 84 cas de test générés & vérifiés' },
        { cls: 'term-ok', text: '✓ cahier de recette prêt' }
      ],
      graphBadge: '368 endpoints',
      chatUser: 'Prévalence bouleau > 18 ans ?',
      chatBotVal: '31,4 %',
      chatBotSub: 'calculé par code · 4 271 patients',
      pivots: [
        { name: 'AI Impact Tracker', tag: 'v1 · Chrome', cls: 'past' },
        { name: 'Corvaxis', tag: 'v2 · CFO', cls: 'past' },
        { name: 'CROW', tag: 'v3 · En cours', cls: 'current' }
      ]
    },
    en: {
      compassHead: 'Weekly · now',
      compassTag: 'CIO · Q2',
      compassRows: [
        { name: 'SSO Overhaul', pct: 78, pill: 'On track', cls: 'green' },
        { name: 'Portal APIs', pct: 52, pill: 'Watch', cls: 'amber' },
        { name: 'Data Hub', pct: 100, pill: 'Shipped', cls: 'indigo' },
        { name: 'Regional ERP', pct: 34, pill: 'Decision', cls: 'red' }
      ],
      termBadge: '26 min',
      termLines: [
        { cls: 'term-cmd', text: '$ claude run test-writer --spec=is-v3' },
        { cls: 'term-dim', text: '→ reading 14 specs + business rules…' },
        { cls: '', text: '→ 84 test cases generated & checked' },
        { cls: 'term-ok', text: '✓ QA test suite exported' }
      ],
      graphBadge: '368 endpoints',
      chatUser: 'Birch prevalence > 18 yrs?',
      chatBotVal: '31.4%',
      chatBotSub: 'computed by code · 4,271 patients',
      pivots: [
        { name: 'AI Impact Tracker', tag: 'v1 · Chrome', cls: 'past' },
        { name: 'Corvaxis', tag: 'v2 · CFO', cls: 'past' },
        { name: 'CROW', tag: 'v3 · Active', cls: 'current' }
      ]
    }
  };

  // Paris Strava map geometry (viewBox 1000 x 800)
  const MAP_START = [560, 770];
  const MAP_SEINE_PTS = [
    [1000, 540], [780, 500], [620, 450], [540, 410],
    [440, 415], [340, 460], [250, 420], [200, 300], [160, 140]
  ];

  // Monument positions mapped by index order to end.outside.run.runs[i]
  const MAP_MONUMENTS = [
    {
      pos: [540, 480],
      labelSide: 'right',
      labelDx: 14,
      labelDy: 14,
      route: [[560, 770], [564, 722], [568, 668], [562, 610], [556, 556], [548, 514], [540, 480]]
    },
    {
      pos: [560, 430],
      labelSide: 'right',
      labelDx: 15,
      labelDy: -12,
      route: [[560, 770], [578, 720], [590, 664], [594, 598], [588, 532], [580, 476], [572, 446], [560, 430]]
    },
    {
      pos: [500, 385],
      labelSide: 'left',
      labelDx: -14,
      labelDy: -14,
      route: [[560, 770], [546, 718], [530, 662], [516, 596], [512, 532], [518, 472], [514, 422], [500, 385]]
    },
    {
      pos: [320, 450],
      labelSide: 'left',
      labelDx: -14,
      labelDy: 4,
      route: [[560, 770], [534, 724], [498, 678], [456, 636], [428, 586], [398, 540], [364, 504], [338, 476], [320, 450]]
    },
    {
      pos: [330, 320],
      labelSide: 'left',
      labelDx: -14,
      labelDy: -14,
      route: [[560, 770], [538, 716], [500, 654], [468, 586], [448, 518], [434, 454], [418, 400], [390, 360], [358, 336], [330, 320]]
    },
    {
      pos: [545, 210],
      labelSide: 'right',
      labelDx: 14,
      labelDy: -10,
      route: [[560, 770], [574, 712], [594, 650], [612, 580], [616, 504], [602, 430], [588, 364], [578, 298], [562, 248], [545, 210]]
    }
  ];

  const RUN_STEP_MS = 1400;
  const RUN_PAUSE_MS = 220;

  /* ==========================================================================
     2. DOM References & Application State
     ========================================================================== */

  const root = document.documentElement;
  const body = document.body;

  const progressBarEl = document.getElementById('progress-bar');
  const langSwitchEl = document.getElementById('lang-switch');
  const langBtns = Array.from(document.querySelectorAll('.lang-btn'));
  const logoHomeBtn = document.getElementById('logo-home');

  const sceneEl = document.getElementById('scene');
  const stageEl = document.getElementById('stage');
  const worldGlowsEl = document.getElementById('world-glows');
  const worldPathsEl = document.getElementById('world-paths');
  const worldInkGradEl = document.getElementById('world-ink-grad');
  const worldItemsEl = document.getElementById('world-items');
  const worldRocketsEl = document.getElementById('world-rockets');

  const heroKickerEl = document.getElementById('hero-kicker');
  const heroTitleEl = document.getElementById('hero-title');
  const heroAiEl = document.getElementById('hero-ai');
  const heroCityEl = document.getElementById('hero-city');
  const parisTimeEl = document.getElementById('paris-time');
  const heroCornerNoteEl = document.getElementById('hero-corner-note');
  const heroEnterBtn = document.getElementById('hero-enter-btn');
  const heroCtaLabelEl = document.getElementById('hero-cta-label');
  const heroHintEl = document.getElementById('hero-hint');

  const navExitBtn = document.getElementById('nav-exit');
  const navTabs = Array.from(document.querySelectorAll('.nav-tab'));
  const navPillBgEl = document.getElementById('nav-pill-bg');
  const navMobileLabelEl = document.getElementById('nav-mobile-label');
  const navPrevBtn = document.getElementById('nav-prev');
  const navNextBtn = document.getElementById('nav-next');

  const minimapEl = document.getElementById('minimap');
  const minimapSvgEl = document.getElementById('minimap-svg');
  const minimapZonesEl = document.getElementById('minimap-zones');
  const minimapPathsEl = document.getElementById('minimap-paths');
  const minimapDotsEl = document.getElementById('minimap-dots');
  const minimapViewportEl = document.getElementById('minimap-viewport');

  // Detail modal
  const detailModalEl = document.getElementById('detail-modal');
  const detailBackdropEl = document.getElementById('modal-backdrop');
  const detailPanelEl = detailModalEl ? detailModalEl.querySelector('.modal-panel') : null;
  const detailCloseBtn = document.getElementById('modal-close');
  const modalImageWrapEl = document.getElementById('modal-image-wrap');
  const modalImageEl = document.getElementById('modal-image');
  const modalHeadingEl = document.getElementById('modal-heading');
  const modalDateEl = document.getElementById('modal-date');
  const modalLabelContextEl = document.getElementById('modal-label-context');
  const modalContextEl = document.getElementById('modal-context');
  const modalLabelRoleEl = document.getElementById('modal-label-role');
  const modalRoleEl = document.getElementById('modal-role');
  const modalTimelineSectionEl = document.getElementById('modal-timeline-section');
  const modalLabelTimelineEl = document.getElementById('modal-label-timeline');
  const modalTimelineEl = document.getElementById('modal-timeline');
  const modalLabelDidEl = document.getElementById('modal-label-did');
  const modalDidEl = document.getElementById('modal-did');
  const modalLearnedSectionEl = document.getElementById('modal-learned-section');
  const modalLabelLearnedEl = document.getElementById('modal-label-learned');
  const modalLearnedEl = document.getElementById('modal-learned');
  const modalTagsEl = document.getElementById('modal-tags');

  // Projects modal
  const projectsModalEl = document.getElementById('projects-modal');
  const projectsBackdropEl = document.getElementById('projects-modal-backdrop');
  const projectsPanelEl = projectsModalEl ? projectsModalEl.querySelector('.modal-panel') : null;
  const projectsCloseBtn = document.getElementById('projects-modal-close');
  const projectsTitleEl = document.getElementById('projects-modal-title');
  const projectsGridEl = document.getElementById('projects-modal-grid');

  // End page & Strava map
  const endPageEl = document.getElementById('end-page');
  const endLinePathEl = document.getElementById('end-line-path');
  const endLabelEl = document.getElementById('end-label');
  const endHeadlineEl = document.getElementById('end-headline');
  const endParagraphsEl = document.getElementById('end-paragraphs');
  const endValuesEl = document.getElementById('end-values');
  const endOutsideTitleEl = document.getElementById('end-outside-title');
  const runMapPanelEl = document.getElementById('run-map-panel');
  const runMapBgEl = document.getElementById('run-map-bg');
  const runMapRoutesEl = document.getElementById('run-map-routes');
  const runMapPinsEl = document.getElementById('run-map-pins');
  const runRunnerEl = document.getElementById('run-runner');
  const runTitleEl = document.getElementById('run-title');
  const runTextEl = document.getElementById('run-text');
  const runCounterValEl = document.getElementById('run-counter-val');
  const runCounterUnitEl = document.getElementById('run-counter-unit');
  const runCounterLabelEl = document.getElementById('run-counter-label');
  const runProgressCountEl = document.getElementById('run-progress-count');
  const runListEl = document.getElementById('run-list');
  const runReplayBtn = document.getElementById('run-replay-btn');
  const runReplayLabelEl = document.getElementById('run-replay-label');
  const endChipsEl = document.getElementById('end-chips');
  const endLanguagesEl = document.getElementById('end-languages');
  const contactTitleEl = document.getElementById('contact-title');
  const contactHandEl = document.getElementById('contact-hand');
  const contactEmailEl = document.getElementById('contact-email');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const contactLinkedinEl = document.getElementById('contact-linkedin');
  const contactAvailableEl = document.getElementById('contact-available');
  const footerCopyEl = document.getElementById('footer-copy');
  const replayBtn = document.getElementById('replay-btn');
  const toastEl = document.getElementById('toast');

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let isMobile = vw <= 820;
  let heroX = HERO_RIGHT - vw;
  let heroY = WORLD_CENTER_Y - vh / 2;
  let heroCenterX = heroX + vw / 2;
  let heroCenterY = WORLD_CENTER_Y;

  let currentLang = detectInitialLang();
  let state = 'hero'; // 'hero' | 'journey' | 'end'
  let activeSection = 'parcours';
  let hintDismissed = false;

  // Rail state
  let rail = [];
  let stopPositions = [];
  let sectionFirstStop = {};
  let targetPos = 0;
  let curPos = 0;
  let lerpRate = reducedMotion ? 0.32 : 0.095;

  // Touch & scroll transition state
  let touchVel = 0;
  let isDragging = false;
  let isMinimapDragging = false;
  let endPushAccum = 0;
  let backPushAccum = 0;

  // World registries
  const revealables = [];
  const revealedKeys = new Set();
  const neomiaStatEls = [];
  const detailRegistry = new Map();
  const zoneLines = [];
  const rockets = [];
  let minimapDotEls = [];
  let methodLoopPathEl = null;
  let methodLoopArrowEl = null;
  let methodLoopLen = 0;
  let lastMethodLoopProg = -1;

  // Modal state
  let activeModal = null; // null | 'detail' | 'projects'
  let openDetailId = null;
  let lastFocusedEl = null;

  // Strava map sequential playback state
  let runMapStaticBuilt = false;
  let runItems = []; // { pathEl, len, pinEl, listEl, km, to }
  let runAnimState = 'idle'; // 'idle' | 'playing' | 'done'
  let runAnimStartTime = 0;
  let runMapInView = false;
  let runLastCounterText = '';
  let runLastProgressText = '';
  let runObserver = null;

  // Frame write cache (avoid redundant DOM/CSS writes)
  const lastWritten = {
    camX: NaN,
    camY: NaN,
    tilt: NaN,
    spin: NaN,
    zoom: NaN,
    progress: -1,
    miniX: -1,
    miniW: -1,
    activeStopIdx: -1
  };

  let rafId = null;
  let copyResetTimer = null;
  let toastTimer = null;
  let rocketIdCounter = 0;

  /* ==========================================================================
     3. Utilities
     ========================================================================== */

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function smoothstep(t) {
    const c = clamp(t, 0, 1);
    return c * c * (3 - 2 * c);
  }

  function easeInOutQuad(t) {
    const c = clamp(t, 0, 1);
    return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {
      // Ignore storage access errors in restricted environments
    }
  }

  function detectInitialLang() {
    const saved = safeStorageGet('ac_lang');
    if (saved === 'fr' || saved === 'en') return saved;
    const nav = (navigator.language || 'fr').toLowerCase();
    return nav.startsWith('en') ? 'en' : 'fr';
  }

  function getContent(lang) {
    const store = window.CONTENT || {};
    return store[lang || currentLang] || store.fr || store.en || null;
  }

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      const keys = Object.keys(attrs);
      for (let i = 0; i < keys.length; i++) {
        el.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    return el;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-shown');
    }, 2200);
  }

  function formatFloorTitle(text) {
    const str = String(text || '');
    if (str.endsWith('.')) {
      return escHtml(str.slice(0, -1)) + '<span class="title-dot">.</span>';
    }
    return escHtml(str);
  }

  function shortReplayWord(fullReplay) {
    const cleaned = String(fullReplay || '').replace(/^[^A-Za-zÀ-ÿ0-9]+/, '').trim();
    if (!cleaned) return '';
    return cleaned.split(/\s+/)[0];
  }

  function classifyImageVariant(src) {
    const s = String(src || '').toLowerCase();
    if (s.indexOf('neomia-ia') !== -1) return 'round';
    if (s.indexOf('cnoec') !== -1 || s.endsWith('.jpg') || s.endsWith('.jpeg')) return 'thumb';
    return 'logo';
  }

  function zoneColorAtX(x) {
    if (x < 5700) return ZONE_COLORS.parcours;
    if (x < 7950) return ZONE_COLORS.neomia;
    if (x < 9250) return ZONE_COLORS.projets;
    if (x < 10050) return ZONE_COLORS.projets;
    return ZONE_COLORS.methode;
  }

  /* ==========================================================================
     4. Scroll-Scrubbed Camera Rail (Near Top-Down, Shorter Journey)
     ========================================================================== */

  function buildRail() {
    rail = [
      // K0: Flat full-screen hero
      { pos: 0, camX: heroCenterX, camY: heroCenterY, tilt: 0, spin: 0, zoom: 1, stop: true, section: 'parcours' },

      // K1: Overview — hero tilts onto floor, Parcours enters view
      { pos: 700, camX: 2020, camY: 850, tilt: 26, spin: -2, zoom: 0.55, stop: false, section: 'parcours' },

      // Parcours A (cards 1-3)
      { pos: 1500, camX: 3160, camY: 840, tilt: 22, spin: -2, zoom: 0.9, stop: true, section: 'parcours' },

      // Parcours B (cards 3-5)
      { pos: 2550, camX: 4380, camY: 840, tilt: 22, spin: -2, zoom: 0.9, stop: true, section: 'parcours' },

      // Rocket flight between Parcours and NEOMIA (no stop)
      { pos: ROCKET_RAIL_START, camX: 5380, camY: 860, tilt: 28, spin: -1.5, zoom: 0.82, stop: false, section: 'parcours' },
      { pos: 3650, camX: 5860, camY: 790, tilt: 30, spin: -1, zoom: 0.64, stop: false, section: 'neomia' },

      // NEOMIA (single featured card + 4 stat blocks + landing pad)
      { pos: ROCKET_RAIL_END, camX: 6920, camY: 815, tilt: 22, spin: -2, zoom: 0.94, stop: true, section: 'neomia' },

      // Flyover to À côté
      { pos: 4900, camX: 7960, camY: 820, tilt: 25, spin: -2, zoom: 0.66, stop: false, section: 'projets' },

      // À côté (3 featured projects + all-projects pill)
      { pos: 5600, camX: 9000, camY: 815, tilt: 22, spin: -2, zoom: 0.94, stop: true, section: 'projets' },

      // Flyover to Méthode
      { pos: 6300, camX: 10020, camY: 820, tilt: 25, spin: -2, zoom: 0.66, stop: false, section: 'methode' },

      // Méthode (3 colored phase tiles + loop arrow)
      { pos: 7000, camX: 11020, camY: 860, tilt: 22, spin: -2, zoom: 0.86, stop: true, section: 'methode' },
      { pos: RAIL_END, camX: 12160, camY: 880, tilt: 22, spin: -2, zoom: 0.86, stop: true, section: 'methode' }
    ];

    stopPositions = [];
    sectionFirstStop = {};
    for (let i = 0; i < rail.length; i++) {
      const k = rail[i];
      if (k.stop) {
        stopPositions.push(k);
        if (k.pos > 0 && sectionFirstStop[k.section] === undefined) {
          sectionFirstStop[k.section] = k.pos;
        }
      }
    }
  }

  function sampleRail(pos) {
    const clamped = clamp(pos, 0, RAIL_END);
    let idx = 0;
    for (let i = 0; i < rail.length - 1; i++) {
      if (clamped >= rail[i].pos && clamped <= rail[i + 1].pos) {
        idx = i;
        break;
      }
    }
    const a = rail[idx];
    const b = rail[Math.min(rail.length - 1, idx + 1)];
    const span = b.pos - a.pos;
    const rawT = span > 0 ? (clamped - a.pos) / span : 0;
    const t = smoothstep(rawT);

    let tilt = lerp(a.tilt, b.tilt, t);
    let zoom = lerp(a.zoom, b.zoom, t);
    const spin = lerp(a.spin, b.spin, t);
    const camX = lerp(a.camX, b.camX, t);
    const camY = lerp(a.camY, b.camY, t);

    const floorBlend = clamp(tilt / 22, 0, 1);

    if (isMobile) {
      tilt = tilt * 0.85;
      zoom = zoom * lerp(1, 0.54, floorBlend);
    } else if (floorBlend > 0.001) {
      // Gently adapt floor zoom to viewport size so content stays clear of top UI and 150px bottom safe area
      const fit = clamp(Math.min(vw / 1400, vh / 820), 0.72, 1.05);
      zoom = zoom * lerp(1, fit, floorBlend);
    }

    const section = rawT < 0.5 ? a.section : b.section;
    return { camX: camX, camY: camY, tilt: tilt, spin: spin, zoom: zoom, section: section };
  }

  function posForWorldX(worldX) {
    const startIdx = 2; // Parcours A stop
    if (worldX <= rail[startIdx].camX) return rail[startIdx].pos;
    const last = rail[rail.length - 1];
    if (worldX >= last.camX) return last.pos;

    for (let i = startIdx; i < rail.length - 1; i++) {
      const a = rail[i];
      const b = rail[i + 1];
      if (worldX >= a.camX && worldX <= b.camX) {
        const span = b.camX - a.camX;
        const ratio = span > 0 ? (worldX - a.camX) / span : 0;
        return lerp(a.pos, b.pos, ratio);
      }
    }
    return RAIL_END;
  }

  /* ==========================================================================
     5. Catmull-Rom Undulating Ink Line Utilities
     ========================================================================== */

  function catmullRomToBezierPath(pts) {
    if (pts.length < 2) return '';
    let d = 'M ' + pts[0][0] + ' ' + pts[0][1];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];

      const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
      const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
      const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
      const cp2y = p2[1] - (p3[1] - p1[1]) / 6;

      d += ' C ' + cp1x.toFixed(1) + ' ' + cp1y.toFixed(1) + ', ' +
        cp2x.toFixed(1) + ' ' + cp2y.toFixed(1) + ', ' + p2[0] + ' ' + p2[1];
    }
    return d;
  }

  function roundedStreetPath(pts, radius) {
    if (pts.length < 2) return '';
    const r = radius || 14;
    let d = 'M ' + pts[0][0] + ' ' + pts[0][1];
    for (let i = 1; i < pts.length - 1; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const next = pts[i + 1];

      const v1x = prev[0] - curr[0];
      const v1y = prev[1] - curr[1];
      const d1 = Math.hypot(v1x, v1y) || 1;
      const v2x = next[0] - curr[0];
      const v2y = next[1] - curr[1];
      const d2 = Math.hypot(v2x, v2y) || 1;

      const rad = Math.min(r, d1 * 0.42, d2 * 0.42);
      const sx = curr[0] + (v1x / d1) * rad;
      const sy = curr[1] + (v1y / d1) * rad;
      const ex = curr[0] + (v2x / d2) * rad;
      const ey = curr[1] + (v2y / d2) * rad;

      d += ' L ' + sx.toFixed(1) + ' ' + sy.toFixed(1) +
        ' Q ' + curr[0] + ' ' + curr[1] + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
    }
    const last = pts[pts.length - 1];
    d += ' L ' + last[0] + ' ' + last[1];
    return d;
  }

  // Hand-drawn feel: deterministic jitter + small wobble points between anchors,
  // so the line never reads as a perfect machine sinusoid. x stays monotonic.
  function humanizeLine(pts, seed) {
    let s = seed || 7;
    const rnd = function () { s = (s * 9301 + 49297) % 233280; return s / 233280 - 0.5; };
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const edge = i === 0 || i === pts.length - 1;
      out.push(edge ? p : [Math.round(p[0] + rnd() * 50), Math.round(p[1] + rnd() * 70)]);
      const q = pts[i + 1];
      if (q && Math.abs(q[0] - p[0]) > 240) {
        const t = 0.42 + rnd() * 0.2;
        out.push([Math.round(p[0] + (q[0] - p[0]) * t),
          Math.round(p[1] + (q[1] - p[1]) * t + rnd() * 46)]);
      }
    }
    return out;
  }

  function createZoneLine(id, waypoints, color) {
    let seed = 0;
    for (let i = 0; i < id.length; i++) seed += id.charCodeAt(i) * (i + 3);
    const d = catmullRomToBezierPath(humanizeLine(waypoints, seed));
    const group = createSvgEl('g', { class: 'zone-path', 'data-zone': id });
    const line = createSvgEl('path', { class: 'zone-path-line', d: d });
    const arrow = createSvgEl('path', {
      class: 'zone-path-arrow',
      d: 'M -11 -7 L 2 0 L -11 7',
      opacity: '0'
    });
    if (color) {
      arrow.style.setProperty('--zone-color', color);
    }

    group.appendChild(line);
    group.appendChild(arrow);
    worldPathsEl.appendChild(group);

    let totalLen = 0;
    try {
      totalLen = line.getTotalLength();
    } catch (_) {
      totalLen = 1000;
    }

    line.style.strokeDasharray = totalLen.toFixed(1);
    line.style.strokeDashoffset = totalLen.toFixed(1);

    const samples = [];
    const step = 10;
    let runningMaxX = -Infinity;
    for (let len = 0; len <= totalLen; len += step) {
      const pt = line.getPointAtLength(len);
      if (pt.x > runningMaxX) runningMaxX = pt.x;
      samples.push({ maxX: runningMaxX, len: len });
    }
    const endPt = line.getPointAtLength(totalLen);
    if (endPt.x > runningMaxX) runningMaxX = endPt.x;
    samples.push({ maxX: runningMaxX, len: totalLen });

    const miniPath = createSvgEl('path', { class: 'minimap-path', d: d });
    minimapPathsEl.appendChild(miniPath);

    return {
      id: id,
      line: line,
      arrow: arrow,
      totalLen: totalLen,
      samples: samples,
      curLen: 0,
      lastWrittenLen: -1,
      arrowVisible: false
    };
  }

  function lengthAtZoneX(zl, worldX) {
    const s = zl.samples;
    const n = s.length;
    if (n === 0 || worldX <= s[0].maxX) return 0;
    if (worldX >= s[n - 1].maxX) return zl.totalLen;

    let lo = 0;
    let hi = n - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (s[mid].maxX < worldX) lo = mid + 1;
      else hi = mid;
    }

    const curr = s[lo];
    const prev = s[Math.max(0, lo - 1)];
    const span = curr.maxX - prev.maxX;
    if (span <= 0.001) return curr.len;
    return prev.len + ((worldX - prev.maxX) / span) * (curr.len - prev.len);
  }

  /* ==========================================================================
     6. Reusable 3D Rocket Component
     ========================================================================== */

  function createRocket(fromXY, toXY, railStartPos, railEndPos) {
    const uid = ++rocketIdCounter;
    const ctrlX = (fromXY[0] + toXY[0]) * 0.5;
    const ctrlY = (fromXY[1] + toXY[1]) * 0.5 - 140;
    const trailD = 'M ' + fromXY[0] + ' ' + fromXY[1] + ' Q ' + ctrlX + ' ' + ctrlY + ' ' + toXY[0] + ' ' + toXY[1];

    let defs = worldPathsEl.querySelector('defs');
    if (!defs) {
      defs = createSvgEl('defs');
      worldPathsEl.insertBefore(defs, worldPathsEl.firstChild);
    }

    const maskId = 'rocket-trail-mask-' + uid;
    const mask = createSvgEl('mask', { id: maskId, maskUnits: 'userSpaceOnUse' });
    const maskPath = createSvgEl('path', {
      d: trailD,
      fill: 'none',
      stroke: '#ffffff',
      'stroke-width': '16',
      'stroke-linecap': 'round'
    });
    mask.appendChild(maskPath);
    defs.appendChild(mask);

    const trailPath = createSvgEl('path', {
      class: 'rocket-trail',
      d: trailD,
      mask: 'url(#' + maskId + ')'
    });
    worldPathsEl.appendChild(trailPath);

    const miniArc = createSvgEl('path', {
      class: 'minimap-path',
      d: trailD,
      'stroke-dasharray': '40 80'
    });
    minimapPathsEl.appendChild(miniArc);

    let trailLen = 0;
    try {
      trailLen = maskPath.getTotalLength();
    } catch (_) {
      trailLen = Math.hypot(toXY[0] - fromXY[0], toXY[1] - fromXY[1]);
    }
    maskPath.style.strokeDasharray = trailLen.toFixed(1);
    maskPath.style.strokeDashoffset = trailLen.toFixed(1);

    // Launch & landing pads
    const launchPad = document.createElement('div');
    launchPad.className = 'w-item w-pad w-pad--launch';
    launchPad.style.left = fromXY[0] + 'px';
    launchPad.style.top = fromXY[1] + 'px';
    launchPad.setAttribute('aria-hidden', 'true');
    launchPad.innerHTML = '<span class="pad-ring"></span><span class="pad-core"></span>';
    worldItemsEl.appendChild(launchPad);

    const landPad = document.createElement('div');
    landPad.className = 'w-item w-pad w-pad--land';
    landPad.style.left = toXY[0] + 'px';
    landPad.style.top = toXY[1] + 'px';
    landPad.setAttribute('aria-hidden', 'true');
    landPad.innerHTML = '<span class="pad-ring"></span><span class="pad-core"></span>';
    worldItemsEl.appendChild(landPad);

    const rocketEl = document.createElement('div');
    rocketEl.className = 'w-rocket is-idle';
    rocketEl.setAttribute('aria-hidden', 'true');
    rocketEl.innerHTML =
      '<div class="rocket-shadow"></div>' +
      '<div class="rocket-altitude">' +
        '<div class="rocket-stand">' +
          '<div class="rocket-tilt">' +
            '<div class="rocket-body">' +
              '<svg class="rocket-svg" viewBox="0 0 100 170" fill="none">' +
                '<defs>' +
                  '<linearGradient id="rk-body-' + uid + '" x1="20" y1="24" x2="80" y2="120" gradientUnits="userSpaceOnUse">' +
                    '<stop offset="0%" stop-color="#ffffff"/>' +
                    '<stop offset="56%" stop-color="#fbf7ef"/>' +
                    '<stop offset="100%" stop-color="#efe7da"/>' +
                  '</linearGradient>' +
                  '<linearGradient id="rk-nose-' + uid + '" x1="34" y1="8" x2="66" y2="42" gradientUnits="userSpaceOnUse">' +
                    '<stop offset="0%" stop-color="#e0431b"/>' +
                    '<stop offset="100%" stop-color="#b8320f"/>' +
                  '</linearGradient>' +
                  '<linearGradient id="rk-fin-' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
                    '<stop offset="0%" stop-color="#e0431b"/>' +
                    '<stop offset="100%" stop-color="#b8320f"/>' +
                  '</linearGradient>' +
                  '<radialGradient id="rk-win-' + uid + '" cx="35%" cy="32%" r="68%">' +
                    '<stop offset="0%" stop-color="#f3ede2"/>' +
                    '<stop offset="55%" stop-color="#1b1815"/>' +
                    '<stop offset="100%" stop-color="#1b1815"/>' +
                  '</radialGradient>' +
                  '<linearGradient id="rk-flame-' + uid + '" x1="50" y1="126" x2="50" y2="166" gradientUnits="userSpaceOnUse">' +
                    '<stop offset="0%" stop-color="#f08a3c"/>' +
                    '<stop offset="50%" stop-color="#e0431b"/>' +
                    '<stop offset="100%" stop-color="#e0431b" stop-opacity="0"/>' +
                  '</linearGradient>' +
                '</defs>' +
                '<g class="rocket-smoke">' +
                  '<circle class="rocket-puff" cx="44" cy="146" r="6"/>' +
                  '<circle class="rocket-puff" cx="56" cy="150" r="7"/>' +
                  '<circle class="rocket-puff" cx="50" cy="142" r="5"/>' +
                '</g>' +
                '<g class="rocket-flame-wrap">' +
                  '<path class="rocket-flame" d="M39 128C39 144 45 158 50 165C55 158 61 144 61 128H39Z" fill="url(#rk-flame-' + uid + ')"/>' +
                  '<path class="rocket-flame-core" d="M44 128C44 138 47.5 147 50 152C52.5 147 56 138 56 128H44Z" fill="#f3f5f7"/>' +
                '</g>' +
                '<path d="M29 88L12 114C10.8 116 12 118.5 14.3 118.5H31L29 88Z" fill="url(#rk-fin-' + uid + ')"/>' +
                '<path d="M71 88L88 114C89.2 116 88 118.5 85.7 118.5H69L71 88Z" fill="url(#rk-fin-' + uid + ')"/>' +
                '<path d="M39 118H61L57.5 129H42.5L39 118Z" fill="#1b1815"/>' +
                '<path d="M50 8C34 26 28 52 28 84L33 118H67L72 84C72 52 66 26 50 8Z" fill="url(#rk-body-' + uid + ')" stroke="#1b1815" stroke-width="1.5"/>' +
                '<path d="M50 8C42.4 16.6 37.3 26.8 34.4 37.5H65.6C62.7 26.8 57.6 16.6 50 8Z" fill="url(#rk-nose-' + uid + ')"/>' +
                '<path d="M37 44C34.5 62 34.5 82 37.5 106" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.88"/>' +
                '<circle cx="50" cy="64" r="12.5" fill="#e8ecf1"/>' +
                '<circle cx="50" cy="64" r="9.5" fill="url(#rk-win-' + uid + ')"/>' +
                '<ellipse cx="46.5" cy="60.5" rx="3" ry="1.8" transform="rotate(-32 46.5 60.5)" fill="#ffffff" opacity="0.88"/>' +
                '<path d="M48 92H52L53 121H47L48 92Z" fill="#e0431b" opacity="0.85"/>' +
              '</svg>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    worldRocketsEl.appendChild(rocketEl);

    let lastRawT = -1;
    let lastState = 'idle';
    let landedOnce = false;

    function update(pos, force) {
      const span = railEndPos - railStartPos;
      const rawT = span > 0 ? clamp((pos - railStartPos) / span, 0, 1) : 0;
      if (!force && Math.abs(rawT - lastRawT) < 0.0004) return;
      lastRawT = rawT;

      const t = smoothstep(rawT);
      const omt = 1 - t;
      const x = omt * omt * fromXY[0] + 2 * omt * t * ctrlX + t * t * toXY[0];
      const y = omt * omt * fromXY[1] + 2 * omt * t * ctrlY + t * t * toXY[1];

      const arc = Math.sin(Math.PI * t);
      const alt = arc * 460;
      const angle = Math.sin(2 * Math.PI * t) * 48;
      const shadowScale = 1 - 0.56 * arc;
      const shadowOpacity = 0.36 - 0.24 * arc;

      rocketEl.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      rocketEl.style.setProperty('--r-alt', alt.toFixed(1) + 'px');
      rocketEl.style.setProperty('--r-angle', angle.toFixed(2) + 'deg');
      rocketEl.style.setProperty('--r-shadow-scale', shadowScale.toFixed(3));
      rocketEl.style.setProperty('--r-shadow-opacity', shadowOpacity.toFixed(3));

      maskPath.style.strokeDashoffset = (trailLen * (1 - t)).toFixed(1);

      const nextState = rawT <= 0.01 ? 'idle' : rawT >= 0.99 ? 'landed' : 'flying';
      if (nextState !== lastState) {
        rocketEl.classList.toggle('is-idle', nextState === 'idle');
        rocketEl.classList.toggle('is-flying', nextState === 'flying');
        rocketEl.classList.toggle('is-landed', nextState === 'landed');
        lastState = nextState;
      }

      if (nextState === 'landed' && !landedOnce) {
        landedOnce = true;
        for (let i = 0; i < neomiaStatEls.length; i++) {
          neomiaStatEls[i].classList.add('is-visible');
        }
      }
    }

    update(0, true);

    return {
      el: rocketEl,
      update: update
    };
  }

  /* ==========================================================================
     7. World Rendering Helpers (Cards, Mocks, Clay Objects, Glows, Lines)
     ========================================================================== */

  function registerRevealable(el, worldX, key) {
    if (key && revealedKeys.has(key)) {
      el.classList.add('is-visible');
    }
    revealables.push({ el: el, x: worldX, key: key || null });
  }

  function addClay(type, x, y, floatDelay) {
    const el = document.createElement('div');
    el.className = 'w-item w-clay w-clay--' + type;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    if (floatDelay != null) {
      el.style.setProperty('--float-delay', floatDelay + 's');
    }
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<div class="clay-shadow"></div>' +
      '<div class="clay-stand"><div class="clay-body"></div></div>';
    worldItemsEl.appendChild(el);
    registerRevealable(el, x + 48, 'clay:' + type + ':' + x);
    return el;
  }


  /* v5 toppings: contextual 3D objects (SVG from toppings.js), standing on the floor */
  function addTopping(type, x, y, size, floatDelay) {
    const svg = window.TOPPINGS && window.TOPPINGS[type];
    if (!svg) return null;
    const el = document.createElement('div');
    el.className = 'w-item w-topping w-topping--' + type;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--tsize', (size || 104) + 'px');
    el.style.setProperty('--float-delay', (floatDelay != null ? floatDelay : 0.6) + 's');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<div class="topping-shadow"></div>' +
      '<div class="topping-stand"><div class="topping-body">' + svg + '</div></div>';
    worldItemsEl.appendChild(el);
    registerRevealable(el, x + 40, 'topping:' + type + ':' + x);
    return el;
  }

  function addFloorTitle(text, x, y, zoneId) {
    const h = document.createElement('h2');
    h.className = 'w-item w-title w-title--' + zoneId;
    h.style.left = x + 'px';
    h.style.top = y + 'px';
    h.innerHTML = formatFloorTitle(text);
    worldItemsEl.appendChild(h);
    registerRevealable(h, x + 120, 'title:' + zoneId);
    return h;
  }

  function addNote(text, x, y, extraClass, rot) {
    const p = document.createElement('p');
    p.className = 'w-item w-note' + (extraClass ? ' ' + extraClass : '');
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    if (rot !== undefined) {
      p.style.setProperty('--rot', rot + 'deg');
    }
    p.textContent = text;
    worldItemsEl.appendChild(p);
    registerRevealable(p, x + 90, 'note:' + x + ':' + y);
    return p;
  }

  function buildCardMediaHtml(item, forceRound) {
    if (item.image) {
      const variant = forceRound ? 'round' : classifyImageVariant(item.image);
      const safeSrc = escHtml(item.image);
      if (variant === 'round') {
        return '<span class="card-logo-round"><img src="' + safeSrc + '" alt="" loading="lazy"></span>';
      }
      if (variant === 'thumb') {
        return '<img class="card-thumb" src="' + safeSrc + '" alt="" loading="lazy">';
      }
      return '<img class="card-logo-img" src="' + safeSrc + '" alt="" loading="lazy">';
    }
    if (item.flag === 'SK') {
      return '<span class="card-flag card-flag--sk" aria-hidden="true"></span>';
    }
    return '';
  }

  function addExperienceCard(item, x, y, zoneId, openLabel, opts) {
    const options = opts || {};
    const detailId = zoneId + ':' + item.id;
    const hasDetail = Boolean(item.detail);
    if (hasDetail) {
      detailRegistry.set(detailId, item.detail);
    }

    const el = document.createElement(hasDetail ? 'button' : 'div');
    if (hasDetail) {
      el.type = 'button';
      el.dataset.detailId = detailId;
      el.setAttribute('aria-label', item.title + ' — ' + openLabel);
    }

    let cls = 'w-item w-card w-card--' + zoneId;
    if (hasDetail) cls += ' w-card--clickable';
    if (options.featured) cls += ' w-card--featured';
    if (item.next) cls += ' w-card--next';

    el.className = cls;
    el.style.left = x + 'px';
    el.style.top = y + 'px';

    const mediaHtml = buildCardMediaHtml(item, Boolean(options.roundLogo));
    const badgeHtml = hasDetail
      ? '<span class="card-badge' + (item.next ? ' card-badge--next' : '') + '" aria-hidden="true">' +
          (item.next ? '→' : '+') +
        '</span>'
      : '';

    el.innerHTML =
      '<div class="card-top">' +
        '<p class="card-date">' + escHtml(item.date) + '</p>' +
        (mediaHtml ? '<div class="card-media">' + mediaHtml + '</div>' : '') +
      '</div>' +
      '<h3 class="card-title">' + escHtml(item.title) + '</h3>' +
      '<p class="card-sub">' + escHtml(item.subtitle) + '</p>' +
      badgeHtml;

    worldItemsEl.appendChild(el);
    registerRevealable(el, x + (options.featured ? 220 : 174), 'card:' + detailId);
    return el;
  }

  function buildProjectMockHtml(kind, lang) {
    const m = MOCK_UI[lang] || MOCK_UI.fr;

    if (kind === 'compass') {
      let rows = '';
      for (let i = 0; i < m.compassRows.length; i++) {
        const r = m.compassRows[i];
        rows +=
          '<div class="mc-row">' +
            '<span class="mc-name">' + escHtml(r.name) + '</span>' +
            '<span class="mc-bar"><span style="width:' + r.pct + '%"></span></span>' +
            '<span class="mc-pill mc-pill--' + r.cls + '">' + escHtml(r.pill) + '</span>' +
          '</div>';
      }
      return (
        '<div class="w-mock w-mock--compass" aria-hidden="true">' +
          '<div class="mc-head">' +
            '<span><span class="mock-dot-live"></span>' + escHtml(m.compassHead) + '</span>' +
            '<span>' + escHtml(m.compassTag) + '</span>' +
          '</div>' +
          '<div class="mc-rows">' + rows + '</div>' +
        '</div>'
      );
    }

    if (kind === 'terminal') {
      let lines = '';
      for (let i = 0; i < m.termLines.length; i++) {
        const l = m.termLines[i];
        lines += '<div class="term-line' + (l.cls ? ' ' + l.cls : '') + '">' + escHtml(l.text) + '</div>';
      }
      return (
        '<div class="w-mock w-mock--terminal" aria-hidden="true">' +
          '<div class="term-top">' +
            '<div class="term-dots"><span></span><span></span><span></span></div>' +
            '<span class="term-badge">' + escHtml(m.termBadge) + '</span>' +
          '</div>' +
          '<div class="term-lines">' + lines + '</div>' +
        '</div>'
      );
    }

    if (kind === 'chat') {
      const dots = [
        [24, 24, 0], [46, 20, 1], [68, 28, 0], [88, 22, 0],
        [18, 46, 0], [38, 44, 1], [60, 48, 1], [82, 44, 0], [98, 52, 0],
        [26, 70, 0], [48, 68, 1], [70, 72, 0], [90, 68, 1],
        [34, 92, 0], [56, 94, 0], [78, 90, 1], [46, 114, 0], [68, 112, 0]
      ];
      let dotsSvg = '';
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        dotsSvg += '<circle class="chat-dot' + (d[2] ? ' chat-dot--hot' : '') +
          '" cx="' + d[0] + '" cy="' + d[1] + '" r="' + (d[2] ? 4.5 : 3) + '"/>';
      }
      return (
        '<div class="w-mock w-mock--chat" aria-hidden="true">' +
          '<div class="chat-messages">' +
            '<div class="chat-bubble chat-bubble--user">' + escHtml(m.chatUser) + '</div>' +
            '<div class="chat-bubble chat-bubble--bot"><strong>' + escHtml(m.chatBotVal) + '</strong>' + escHtml(m.chatBotSub) + '</div>' +
          '</div>' +
          '<svg class="chat-map" viewBox="0 0 116 132" fill="none">' + dotsSvg + '</svg>' +
        '</div>'
      );
    }

    if (kind === 'graph') {
      const nodes = [
        [26, 26, 0], [76, 18, 0], [134, 24, 1], [198, 20, 0], [254, 30, 0],
        [44, 62, 1], [98, 56, 0], [156, 60, 1], [218, 56, 0], [268, 66, 0],
        [28, 102, 0], [84, 98, 1], [142, 106, 0], [202, 98, 1], [256, 108, 0]
      ];
      const edges = [
        [0, 5], [1, 5], [1, 6], [2, 6], [2, 7], [3, 7], [3, 8], [4, 8], [4, 9],
        [5, 10], [5, 11], [6, 11], [7, 11], [7, 12], [7, 13], [8, 13], [9, 14], [11, 12], [12, 13]
      ];
      let svg = '';
      for (let i = 0; i < edges.length; i++) {
        const a = nodes[edges[i][0]];
        const b = nodes[edges[i][1]];
        svg += '<line class="graph-edge" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>';
      }
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        svg += '<circle class="graph-node' + (n[2] ? ' graph-node--accent' : '') +
          '" cx="' + n[0] + '" cy="' + n[1] + '" r="' + (n[2] ? 6 : 4) + '"/>';
      }
      return (
        '<div class="w-mock w-mock--graph" aria-hidden="true">' +
          '<svg class="graph-svg" viewBox="0 0 292 128" fill="none">' + svg + '</svg>' +
          '<span class="graph-badge">' + escHtml(m.graphBadge) + '</span>' +
        '</div>'
      );
    }

    // pivots fallback
    let stack = '';
    for (let i = 0; i < m.pivots.length; i++) {
      const p = m.pivots[i];
      if (i > 0) stack += '<span class="pivot-arrow">↓</span>';
      stack +=
        '<div class="pivot-step pivot-step--' + p.cls + '">' +
          '<span>' + escHtml(p.name) + '</span>' +
          '<span class="pivot-tag">' + escHtml(p.tag) + '</span>' +
        '</div>';
    }
    return '<div class="w-mock w-mock--pivots" aria-hidden="true"><div class="pivot-stack">' + stack + '</div></div>';
  }

  function renderGlows() {
    if (!worldGlowsEl) return;
    worldGlowsEl.innerHTML = '';
    for (let i = 0; i < ZONES.length; i++) {
      const z = ZONES[i];
      const glow = document.createElement('div');
      glow.className = 'w-glow w-glow--' + z.id;
      glow.style.left = z.glow[0] + 'px';
      glow.style.top = z.glow[1] + 'px';
      worldGlowsEl.appendChild(glow);
    }
  }

  function configureWorldInkGradient() {
    if (!worldInkGradEl) return;
    worldInkGradEl.setAttribute('gradientUnits', 'userSpaceOnUse');
    worldInkGradEl.setAttribute('x1', '2200');
    worldInkGradEl.setAttribute('y1', '0');
    worldInkGradEl.setAttribute('x2', '12900');
    worldInkGradEl.setAttribute('y2', '0');
  }

  function renderWorld(content) {
    // Clear previous world elements while keeping #world-paths <defs> intact
    worldItemsEl.innerHTML = '';
    worldRocketsEl.innerHTML = '';
    minimapZonesEl.innerHTML = '';
    minimapPathsEl.innerHTML = '';
    minimapDotsEl.innerHTML = '';

    const defs = worldPathsEl.querySelector('defs');
    worldPathsEl.innerHTML = '';
    if (defs) {
      // Remove dynamic rocket masks while preserving #world-ink-grad
      const masks = Array.from(defs.querySelectorAll('mask'));
      for (let i = 0; i < masks.length; i++) {
        masks[i].remove();
      }
      worldPathsEl.appendChild(defs);
    }
    configureWorldInkGradient();

    revealables.length = 0;
    neomiaStatEls.length = 0;
    detailRegistry.clear();
    zoneLines.length = 0;
    rockets.length = 0;
    minimapDotEls = [];
    methodLoopPathEl = null;
    methodLoopArrowEl = null;
    methodLoopLen = 0;
    lastMethodLoopProg = -1;

    renderGlows();

    // Subtle zone plates & minimap zone rectangles
    for (let i = 0; i < ZONES.length; i++) {
      const z = ZONES[i];
      const plate = document.createElement('div');
      plate.className = 'w-zone';
      plate.style.left = z.x + 'px';
      plate.style.top = z.y + 'px';
      plate.style.width = z.w + 'px';
      plate.style.height = z.h + 'px';
      plate.setAttribute('aria-hidden', 'true');
      worldItemsEl.appendChild(plate);

      const mz = createSvgEl('rect', {
        class: 'minimap-zone',
        x: z.x,
        y: z.y,
        width: z.w,
        height: z.h,
        rx: 90
      });
      mz.style.stroke = z.color;
      minimapZonesEl.appendChild(mz);
    }

    const sec = content.sections;
    const openLabel = content.ui.open;

    /* ---------------- 1. PARCOURS (5 alternating cards, undulating line) ---------------- */
    addFloorTitle(sec.parcours.title, 2290, 372, 'parcours');
    addNote(sec.parcours.start, 2180, 922, 'w-note--start', -3);

    // Alternating low / high / low / high / low (vertical diff = 280px, card width = 348px)
    const parcoursCoords = [
      { x: 2420, y: 840, noteX: 2430, noteY: 1044, rot: -2 }, // 0: NEOMA (low)
      { x: 3000, y: 560, noteX: 3010, noteY: 474, rot: 1.5 }, // 1: CNOEC (high)
      { x: 3580, y: 840, noteX: 3590, noteY: 1044, rot: -1.5 }, // 2: Summer Camp (low)
      { x: 4160, y: 560, noteX: 4170, noteY: 474, rot: 2 }, // 3: Efrei Paris (high)
      { x: 4740, y: 840, noteX: 4750, noteY: 1044, rot: -2.5 } // 4: Prochaine étape (low)
    ];

    const pItems = sec.parcours.items || [];
    for (let i = 0; i < pItems.length && i < parcoursCoords.length; i++) {
      const item = pItems[i];
      const c = parcoursCoords[i];
      addExperienceCard(item, c.x, c.y, 'parcours', openLabel);
      if (item.note) {
        addNote(item.note, c.noteX, c.noteY, '', c.rot);
      }
    }

    // Parcours clay objects in clear gaps between cards

    // Launch note right below rocket launch pad
    addNote(sec.neomia.launch, 5310, 974, 'w-note--launch', -3);

    // Parcours undulating ink line: alternates high (670) / low (900) -> diff 230px >= 160px
    // Passes above LOW cards (y=840) and below HIGH cards (y=560..745), ending at launch pad (5380, 890)
    zoneLines.push(createZoneLine('parcours', [
      [2230, 890],
      [2594, 670],
      [3174, 900],
      [3754, 670],
      [4334, 900],
      [4914, 670],
      [5380, 890]
    ], ZONE_COLORS.parcours));

    /* ---------------- ROCKET COMPONENT (Parcours -> NEOMIA) ---------------- */
    rockets.push(createRocket(ROCKET_FROM, ROCKET_TO, ROCKET_RAIL_START, ROCKET_RAIL_END));

    /* ---------------- 2. NEOMIA (1 big featured card + 4 amber 3D stat blocks) ---------------- */
    addFloorTitle(sec.neomia.title, 6260, 410, 'neomia');

    const neomiaItem = sec.neomia.item;
    if (neomiaItem) {
      addExperienceCard(neomiaItem, 6520, 530, 'neomia', openLabel, {
        featured: true,
        roundLogo: true
      });
      if (neomiaItem.note) {
        addNote(neomiaItem.note, 6540, 792, 'w-note--neomia', -2);
      }
    }

    // 4 chunky pastel amber 3D stat blocks in a 2x2 grid beside the featured card
    const statCoords = [
      [7060, 530],
      [7296, 530],
      [7060, 704],
      [7296, 704]
    ];
    const stats = sec.neomia.stats || [];
    for (let i = 0; i < stats.length && i < statCoords.length; i++) {
      const st = stats[i];
      const pos = statCoords[i];
      const stEl = document.createElement('div');
      stEl.className = 'w-item w-stat';
      stEl.style.left = pos[0] + 'px';
      stEl.style.top = pos[1] + 'px';
      stEl.style.setProperty('--delay', (i * 85) + 'ms');
      stEl.innerHTML =
        '<div class="stat-shadow" aria-hidden="true"></div>' +
        '<div class="stat-stand">' +
          '<div class="stat-block">' +
            '<p class="stat-value">' + escHtml(st.value) + '</p>' +
            '<p class="stat-label">' + escHtml(st.label) + '</p>' +
          '</div>' +
        '</div>';
      worldItemsEl.appendChild(stEl);
      neomiaStatEls.push(stEl);
      registerRevealable(stEl, pos[0] + 98, 'stat:' + i);
    }

    // NEOMIA clay objects (clouds near pads, planet, golden star)

    /* ---------------- 3. À CÔTÉ (3 featured project cards + all-projects pill) ---------------- */
    addFloorTitle(sec.projets.title, 8380, 410, 'projets');

    const allProjects = sec.projets.items || [];
    const featuredProjects = [];
    for (let i = 0; i < allProjects.length; i++) {
      const p = allProjects[i];
      if (p.detail) {
        detailRegistry.set('projets:' + p.id, p.detail);
      }
      if (p.featured) {
        featuredProjects.push(p);
      }
    }

    const projectCoords = [
      [8400, 550],
      [8820, 595],
      [9240, 550]
    ];

    for (let i = 0; i < featuredProjects.length && i < projectCoords.length; i++) {
      const proj = featuredProjects[i];
      const pos = projectCoords[i];
      const detailId = 'projets:' + proj.id;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-item w-project';
      btn.style.left = pos[0] + 'px';
      btn.style.top = pos[1] + 'px';
      btn.style.setProperty('--project-color', proj.color || ZONE_COLORS.projets);
      btn.dataset.detailId = detailId;
      btn.setAttribute('aria-label', proj.title + ' — ' + openLabel);
      btn.innerHTML =
        buildProjectMockHtml(proj.kind, currentLang) +
        '<div class="project-body">' +
          '<h3 class="project-title">' + escHtml(proj.title) + '</h3>' +
          '<p class="project-caption">' + escHtml(proj.caption) + '</p>' +
        '</div>' +
        '<span class="card-badge" aria-hidden="true">+</span>';
      worldItemsEl.appendChild(btn);
      registerRevealable(btn, pos[0] + 172, 'project:' + proj.id);
    }

    // "Voir tous les projets" pill button opening #projects-modal
    const allProjBtn = document.createElement('button');
    allProjBtn.type = 'button';
    allProjBtn.className = 'w-item w-all-projects-btn';
    allProjBtn.style.left = '8876px';
    allProjBtn.style.top = '956px';
    allProjBtn.dataset.action = 'open-projects';
    allProjBtn.innerHTML = '<span>' + escHtml(content.ui.allProjects) + '</span><span aria-hidden="true">→</span>';
    worldItemsEl.appendChild(allProjBtn);
    registerRevealable(allProjBtn, 8992, 'all-projects-btn');

    // À côté clay objects

    /* ---------------- 4. MÉTHODE (reference-style: numbered phase heading + row of small step cards + notes, line underneath, loop back) ---------------- */
    addFloorTitle(sec.methode.title, 10420, 410, 'methode');

    const PHASE_X = [10440, 11300, 12160];
    const STEP_W = 196, STEP_GAP = 20;
    const phases = sec.methode.phases || [];
    for (let i = 0; i < phases.length && i < PHASE_X.length; i++) {
      const ph = phases[i];
      const px = PHASE_X[i];

      const head = document.createElement('div');
      head.className = 'w-item w-mhead';
      head.style.left = px + 'px';
      head.style.top = '596px';
      head.innerHTML =
        '<span class="mhead-num">' + escHtml(ph.num) + '</span>' +
        '<h3 class="mhead-title">' + escHtml(ph.title) + '</h3>';
      worldItemsEl.appendChild(head);
      registerRevealable(head, px + 60, 'mhead:' + i);

      const steps = ph.steps || [];
      for (let j = 0; j < steps.length; j++) {
        const st = steps[j];
        const sx = px + j * (STEP_W + STEP_GAP);
        const card = document.createElement('div');
        card.className = 'w-item w-mstep' + (st.ai ? ' w-mstep--ai' : '');
        card.style.left = sx + 'px';
        card.style.top = '700px';
        card.style.setProperty('--delay', (j * 70) + 'ms');
        card.innerHTML = '<p class="mstep-label">' + escHtml(st.label) + '</p>';
        worldItemsEl.appendChild(card);
        registerRevealable(card, sx + 40, 'mstep:' + i + ':' + j);

        if (st.note) {
          const n = addNote(st.note, sx + 6, 792, 'w-note--mstep' + (st.ai ? ' w-note--ai' : ''), j % 2 ? 1.2 : -1.2);
          if (n) n.style.width = (STEP_W - 10) + 'px';
        }
      }
    }

    // Loop return arrow under the three phases + "et on reboucle." note
    const loopGroup = createSvgEl('g', { class: 'method-loop' });
    methodLoopPathEl = createSvgEl('path', {
      class: 'method-loop-path',
      d: 'M 12920 1060 C 12840 1270, 10760 1270, 10560 1130'
    });
    methodLoopArrowEl = createSvgEl('path', {
      class: 'method-loop-arrow',
      d: 'M 10568 1156 L 10560 1130 L 10586 1127',
      opacity: '0'
    });
    loopGroup.appendChild(methodLoopPathEl);
    loopGroup.appendChild(methodLoopArrowEl);
    worldPathsEl.appendChild(loopGroup);

    try {
      methodLoopLen = methodLoopPathEl.getTotalLength();
    } catch (_) {
      methodLoopLen = 2600;
    }
    methodLoopPathEl.style.strokeDasharray = methodLoopLen.toFixed(1);
    methodLoopPathEl.style.strokeDashoffset = methodLoopLen.toFixed(1);

    addNote(sec.methode.loop, 12060, 1140, 'w-note--loop', -1.5);
    // Continuous undulating gradient ink line from NEOMIA landing pad -> À côté -> Méthode
    // Every consecutive anchor alternates vertically by >= 170px so the line never runs flat
    zoneLines.push(createZoneLine('journey-main', [
      [6360, 880],
      [6690, 1050],
      [7010, 880],
      [7340, 1050],
      [7640, 860],
      [7980, 560],
      [8280, 910],
      [8572, 935],
      [8992, 515],
      [9412, 935],
      [9780, 620],
      [10120, 700],
      [10380, 1040],
      [10650, 900],
      [10920, 1060],
      [11190, 905],
      [11470, 1060],
      [11750, 905],
      [12040, 1060],
      [12320, 905],
      [12600, 1060],
      [12880, 800]
    ], ZONE_COLORS.neomia));


    // v5 toppings, placed in free floor space of each zone (never over text)
    // Parcours
    addTopping('cap', 2810, 880, 104, 0.2);
    addTopping('laptop', 3400, 560, 108, 1.0);
    addTopping('passport', 3990, 600, 100, 1.8);
    addTopping('code', 4560, 880, 96, 0.6);
    addTopping('globe', 5110, 660, 104, 2.4);
    // NEOMIA
    addTopping('chip', 6880, 400, 100, 0.8);
    addTopping('planet', 7590, 470, 112, 2.0);
    addTopping('megaphone', 7610, 700, 96, 1.3);
    // À côté
    addTopping('compass', 9060, 410, 104, 0.5);
    addTopping('chat', 9420, 412, 100, 1.5);
    addTopping('crow', 9690, 560, 104, 2.2);
    addTopping('terminal', 9680, 800, 100, 0.9);
    // Méthode
    addTopping('magnifier', 11170, 690, 92, 0.4);
    addTopping('bulb', 11820, 452, 100, 1.6);
    addTopping('blocks', 12030, 690, 92, 2.3);
    addTopping('plane', 12860, 600, 100, 1.1);

    // Minimap stop dots (exclude hero stop at pos 0)
    for (let i = 0; i < stopPositions.length; i++) {
      const st = stopPositions[i];
      if (st.pos === 0) continue;
      const dot = createSvgEl('circle', {
        class: 'minimap-dot',
        cx: st.camX,
        cy: st.camY,
        r: 92
      });
      dot.style.fill = ZONE_COLORS[st.section] || ZONE_COLORS.parcours;
      minimapDotsEl.appendChild(dot);
      minimapDotEls.push({ el: dot, pos: st.pos });
    }

    minimapSvgEl.setAttribute('viewBox', MINIMAP_MIN_X + ' 240 ' + MINIMAP_SPAN_X + ' 1320');
  }

  /* ==========================================================================
     8. Hero, Fixed Chrome & End Page Rendering (i18n from window.CONTENT)
     ========================================================================== */

  function renderHero(content) {
    const h = content.hero;
    if (heroKickerEl) heroKickerEl.textContent = h.kicker;

    if (heroTitleEl) {
      let html = '';
      for (let i = 0; i < h.lines.length; i++) {
        const line = h.lines[i];
        html +=
          '<span class="hero-line">' +
            '<span class="hero-ink">' + escHtml(line.ink) + '</span> ' +
            '<span class="hero-muted">' + escHtml(line.muted) + '</span>' +
          '</span>';
      }
      heroTitleEl.innerHTML = html;
    }

    if (heroAiEl) {
      const parts = String(h.ai || '').split(',');
      const underlineSvg =
        '<svg class="hero-underline" viewBox="0 0 120 12" fill="none" preserveAspectRatio="none" aria-hidden="true">' +
          '<path d="M2 8.5C32 3.2 84 2.8 118 7.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>';
      if (parts.length > 1) {
        heroAiEl.innerHTML =
          '<span class="hero-ai-em">' + escHtml(parts[0]) + underlineSvg + '</span>,' +
          escHtml(parts.slice(1).join(','));
      } else {
        heroAiEl.innerHTML = '<span class="hero-ai-em">' + escHtml(h.ai) + underlineSvg + '</span>';
      }
    }

    if (heroCityEl) heroCityEl.textContent = h.city;
    if (heroCornerNoteEl) heroCornerNoteEl.textContent = h.note;
    if (heroCtaLabelEl) heroCtaLabelEl.textContent = content.ui.discover || '';
    if (heroEnterBtn) heroEnterBtn.setAttribute('aria-label', content.ui.next);
    if (heroHintEl) heroHintEl.textContent = content.ui.hint;
  }

  function renderChrome(content) {
    const ui = content.ui;
    document.documentElement.lang = currentLang;
    document.title = content.meta.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', content.meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', content.meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', content.meta.description);

    if (langSwitchEl) langSwitchEl.setAttribute('aria-label', ui.lang);
    for (let i = 0; i < langBtns.length; i++) {
      const btn = langBtns[i];
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    if (logoHomeBtn) logoHomeBtn.setAttribute('aria-label', ui.exit);
    if (navExitBtn) navExitBtn.setAttribute('aria-label', ui.exit);
    if (navPrevBtn) navPrevBtn.setAttribute('aria-label', ui.prev);
    if (navNextBtn) navNextBtn.setAttribute('aria-label', ui.next);
    if (detailCloseBtn) detailCloseBtn.setAttribute('aria-label', ui.close);
    if (projectsCloseBtn) projectsCloseBtn.setAttribute('aria-label', ui.close);

    for (let i = 0; i < navTabs.length; i++) {
      const tab = navTabs[i];
      const sec = tab.dataset.section;
      if (ui.nav[sec]) tab.textContent = ui.nav[sec];
    }

    updateNavActive(activeSection, true);
  }

  function buildStaticParisMap() {
    if (runMapStaticBuilt || !runMapBgEl) return;
    runMapStaticBuilt = true;
    runMapBgEl.innerHTML = '';

    // Base Mapbox/Strava light canvas
    runMapBgEl.appendChild(createSvgEl('rect', {
      class: 'map-bg-rect',
      x: 0,
      y: 0,
      width: 1000,
      height: 800
    }));

    // Subtle urban street grid
    const streetPaths = [
      'M 180 220 L 820 220',
      'M 180 300 L 840 300',
      'M 190 380 L 840 380',
      'M 200 465 L 850 465',
      'M 210 550 L 840 550',
      'M 250 630 L 810 630',
      'M 340 715 L 740 715',
      'M 280 150 L 280 650',
      'M 380 140 L 380 680',
      'M 475 135 L 475 760',
      'M 575 135 L 575 785',
      'M 670 150 L 670 690',
      'M 760 190 L 760 660'
    ];
    for (let i = 0; i < streetPaths.length; i++) {
      runMapBgEl.appendChild(createSvgEl('path', { class: 'map-street', d: streetPaths[i] }));
    }

    // Parks (#d0d8ea blobs at specified Paris locations)
    const parks = [
      // Bois de Boulogne ~(150, 420)
      'M 78 365 C 102 332, 166 334, 198 370 C 224 402, 212 468, 174 494 C 128 518, 72 490, 66 436 C 62 406, 66 382, 78 365 Z',
      // Jardin du Luxembourg ~(500, 500)
      'M 476 482 C 492 472, 520 478, 524 498 C 528 516, 512 528, 492 524 C 474 520, 466 494, 476 482 Z',
      // Jardin des Tuileries ~(470, 385)
      'M 436 376 C 454 368, 488 370, 496 382 C 500 392, 482 402, 456 398 C 436 396, 428 384, 436 376 Z',
      // Champ de Mars ~(320, 455)
      'M 296 444 L 334 426 L 352 468 L 314 486 Z',
      // Buttes-Chaumont ~(680, 230)
      'M 652 214 C 668 196, 704 202, 712 224 C 718 246, 696 262, 672 256 C 652 250, 642 228, 652 214 Z',
      // Parc Montsouris ~(520, 628)
      'M 504 614 C 516 606, 536 610, 538 626 C 540 640, 522 646, 508 640 C 498 634, 496 620, 504 614 Z',
      // Bois de Vincennes edge east ~(895, 535)
      'M 848 492 C 884 476, 944 492, 956 534 C 966 574, 922 612, 876 598 C 844 588, 830 524, 848 492 Z'
    ];
    for (let i = 0; i < parks.length; i++) {
      runMapBgEl.appendChild(createSvgEl('path', { class: 'map-park', d: parks[i] }));
    }

    // Seine (exact brief path)
    const seineD = catmullRomToBezierPath(MAP_SEINE_PTS);
    runMapBgEl.appendChild(createSvgEl('path', { class: 'map-seine', d: seineD }));
    runMapBgEl.appendChild(createSvgEl('path', { class: 'map-seine-inner', d: seineD }));

    const seineLabel = createSvgEl('text', {
      class: 'map-water-label',
      x: 682,
      y: 478,
      transform: 'rotate(13 682 478)'
    });
    seineLabel.textContent = 'LA SEINE';
    runMapBgEl.appendChild(seineLabel);

    // Périphérique ring (white with gray outline)
    const periphD =
      'M 235 280 C 260 175, 400 138, 540 142 C 695 146, 808 212, 822 365 ' +
      'C 834 505, 764 636, 622 664 C 482 690, 315 654, 245 548 C 204 484, 212 372, 235 280 Z';
    runMapBgEl.appendChild(createSvgEl('path', { class: 'map-periph-outer', d: periphD }));
    runMapBgEl.appendChild(createSvgEl('path', { class: 'map-periph-inner', d: periphD }));

    // Major white boulevards
    const boulevards = [
      'M 245 316 L 330 320 L 455 376 L 560 402 L 775 432',
      'M 548 148 L 552 385 L 548 530 L 562 670 L 560 778',
      'M 330 320 L 420 278 L 570 284 L 740 318',
      'M 318 450 L 445 480 L 580 468 L 760 518',
      'M 295 572 L 455 568 L 620 582 L 772 560'
    ];
    for (let i = 0; i < boulevards.length; i++) {
      runMapBgEl.appendChild(createSvgEl('path', { class: 'map-boulevard', d: boulevards[i] }));
    }
  }

  function createPinGroup(x, y, nameText, kmText, opts) {
    const options = opts || {};
    const g = createSvgEl('g', {
      class: 'map-pin' + (options.isStart ? ' map-pin--start' : ''),
      transform: 'translate(' + x + ',' + y + ')'
    });

    if (!options.isStart) {
      g.appendChild(createSvgEl('circle', { class: 'map-pin-pulse', r: 12 }));
    }
    g.appendChild(createSvgEl('circle', { class: 'map-pin-dot', r: options.isStart ? 7 : 6 }));

    const isLeft = options.labelSide === 'left';
    const dx = options.labelDx != null ? options.labelDx : 14;
    const dy = options.labelDy != null ? options.labelDy : 0;

    // Estimate pill width from label text
    const nameLen = String(nameText || '').length;
    const kmLen = String(kmText || '').length;
    const padX = 9;
    const gap = kmText ? 6 : 0;
    const estW = Math.round(nameLen * 6.9 + kmLen * 6.4 + padX * 2 + gap);
    const pillH = 24;
    const rectX = isLeft ? dx - estW : dx;
    const rectY = dy - pillH / 2;

    g.appendChild(createSvgEl('rect', {
      class: 'map-pin-bg',
      x: rectX,
      y: rectY,
      width: estW,
      height: pillH,
      rx: 8
    }));

    const labelEl = createSvgEl('text', {
      class: 'map-pin-label',
      x: rectX + padX,
      y: dy + 4
    });
    labelEl.textContent = nameText;
    g.appendChild(labelEl);

    if (kmText) {
      const kmEl = createSvgEl('text', {
        class: 'map-pin-km',
        x: rectX + estW - padX,
        y: dy + 4,
        'text-anchor': 'end'
      });
      kmEl.textContent = kmText;
      g.appendChild(kmEl);
    }

    return g;
  }

  function renderStravaMap(content) {
    const run = content.end.outside.run;
    const ui = content.ui;
    const runs = run.runs || [];

    buildStaticParisMap();

    if (runTitleEl) runTitleEl.textContent = run.title;
    if (runTextEl) runTextEl.textContent = run.text;
    if (runCounterUnitEl) runCounterUnitEl.textContent = ui.km;
    if (runCounterLabelEl) runCounterLabelEl.textContent = ui.total;
    if (runReplayLabelEl) runReplayLabelEl.textContent = shortReplayWord(ui.replay);
    if (runReplayBtn) runReplayBtn.setAttribute('aria-label', ui.replay);

    if (!runMapRoutesEl || !runMapPinsEl || !runListEl) return;

    runMapRoutesEl.innerHTML = '';
    runMapPinsEl.innerHTML = '';
    runListEl.innerHTML = '';
    runItems = [];

    // Villejuif start pin
    runMapPinsEl.appendChild(
      createPinGroup(MAP_START[0], MAP_START[1], run.start, '', {
        isStart: true,
        labelSide: 'right',
        labelDx: 14,
        labelDy: 0
      })
    );

    const count = Math.min(runs.length, MAP_MONUMENTS.length);
    for (let i = 0; i < count; i++) {
      const r = runs[i];
      const m = MAP_MONUMENTS[i];
      const kmStr = r.km + ' ' + ui.km;

      // Individual route SVG path
      const pathEl = createSvgEl('path', {
        class: 'run-route',
        d: roundedStreetPath(m.route, 14)
      });
      runMapRoutesEl.appendChild(pathEl);

      let len = 0;
      try {
        len = pathEl.getTotalLength();
      } catch (_) {
        len = 400;
      }
      pathEl.style.strokeDasharray = len.toFixed(1);
      pathEl.style.strokeDashoffset = len.toFixed(1);

      // Monument pin
      const pinEl = createPinGroup(m.pos[0], m.pos[1], r.to, kmStr, {
        labelSide: m.labelSide,
        labelDx: m.labelDx,
        labelDy: m.labelDy
      });
      runMapPinsEl.appendChild(pinEl);

      // Sidebar run list item
      const li = document.createElement('li');
      li.className = 'run-list-item';
      li.innerHTML =
        '<span class="run-list-check" aria-hidden="true">✓</span>' +
        '<span class="run-list-route">' + escHtml(run.start) + ' → ' + escHtml(r.to) + '</span>' +
        '<span class="run-list-km">' + escHtml(kmStr) + '</span>';
      runListEl.appendChild(li);

      runItems.push({
        pathEl: pathEl,
        len: len,
        pinEl: pinEl,
        listEl: li,
        km: Number(r.km) || 0,
        to: r.to
      });
    }

    runLastCounterText = '';
    runLastProgressText = '';

    if (reducedMotion || runAnimState === 'done') {
      showStravaFinalState();
    } else if (runAnimState === 'playing') {
      startStravaPlayback();
    } else {
      resetStravaVisuals();
    }
  }

  function resetStravaVisuals() {
    for (let i = 0; i < runItems.length; i++) {
      const it = runItems[i];
      it.pathEl.classList.remove('run-route--active', 'run-route--done');
      it.pathEl.style.strokeDashoffset = it.len.toFixed(1);
      it.pinEl.classList.remove('is-active', 'is-done');
      it.listEl.classList.remove('is-active', 'is-done');
    }
    if (runRunnerEl) {
      runRunnerEl.setAttribute('transform', 'translate(' + MAP_START[0] + ',' + MAP_START[1] + ')');
      runRunnerEl.classList.add('is-hidden');
    }
    setStravaCounter(0, 0);
  }

  function setStravaCounter(kmVal, doneCount) {
    const valText = String(Math.round(kmVal));
    if (valText !== runLastCounterText) {
      runLastCounterText = valText;
      if (runCounterValEl) runCounterValEl.textContent = valText;
    }
    const progText = doneCount + '/' + runItems.length;
    if (progText !== runLastProgressText) {
      runLastProgressText = progText;
      if (runProgressCountEl) runProgressCountEl.textContent = progText;
    }
  }

  function showStravaFinalState() {
    if (window.RUNS3D) return;
    let totalKm = 0;
    for (let i = 0; i < runItems.length; i++) {
      const it = runItems[i];
      totalKm += it.km;
      it.pathEl.classList.remove('run-route--active');
      it.pathEl.classList.add('run-route--done');
      it.pathEl.style.strokeDashoffset = '0';
      it.pinEl.classList.remove('is-active');
      it.pinEl.classList.add('is-done');
      it.listEl.classList.remove('is-active');
      it.listEl.classList.add('is-done');
    }

    if (runRunnerEl && runItems.length > 0) {
      const last = runItems[runItems.length - 1];
      const pt = last.pathEl.getPointAtLength(last.len);
      runRunnerEl.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');
      runRunnerEl.classList.remove('is-hidden');
    }

    setStravaCounter(totalKm, runItems.length);
    runAnimState = 'done';
  }

  function startStravaPlayback() {
    if (window.RUNS3D) return;
    if (runItems.length === 0) return;
    if (reducedMotion) {
      showStravaFinalState();
      return;
    }
    resetStravaVisuals();
    runAnimState = 'playing';
    runAnimStartTime = performance.now();
    if (runRunnerEl) runRunnerEl.classList.remove('is-hidden');
  }

  function updateStravaPlayback(now) {
    if (runAnimState !== 'playing' || runItems.length === 0) return;

    const slotMs = RUN_STEP_MS + RUN_PAUSE_MS;
    const elapsed = Math.max(0, now - runAnimStartTime);
    const totalMs = runItems.length * slotMs;

    if (elapsed >= totalMs) {
      showStravaFinalState();
      return;
    }

    const activeIdx = Math.min(runItems.length - 1, Math.floor(elapsed / slotMs));
    const slotElapsed = elapsed - activeIdx * slotMs;
    const rawT = clamp(slotElapsed / RUN_STEP_MS, 0, 1);
    const eased = easeInOutQuad(rawT);
    const arrived = rawT >= 0.999;

    let runningKm = 0;
    let doneCount = 0;

    for (let i = 0; i < runItems.length; i++) {
      const it = runItems[i];
      if (i < activeIdx) {
        runningKm += it.km;
        doneCount++;
        if (!it.pathEl.classList.contains('run-route--done')) {
          it.pathEl.classList.remove('run-route--active');
          it.pathEl.classList.add('run-route--done');
          it.pathEl.style.strokeDashoffset = '0';
        }
        if (!it.pinEl.classList.contains('is-done')) {
          it.pinEl.classList.remove('is-active');
          it.pinEl.classList.add('is-done');
        }
        if (!it.listEl.classList.contains('is-done')) {
          it.listEl.classList.remove('is-active');
          it.listEl.classList.add('is-done');
        }
      } else if (i === activeIdx) {
        runningKm += it.km * eased;
        if (arrived) doneCount++;

        it.pathEl.classList.remove('run-route--done');
        it.pathEl.classList.add('run-route--active');
        it.pathEl.style.strokeDashoffset = (it.len * (1 - eased)).toFixed(1);

        const pt = it.pathEl.getPointAtLength(it.len * eased);
        if (runRunnerEl) {
          runRunnerEl.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');
        }

        if (arrived) {
          it.pinEl.classList.add('is-active', 'is-done');
          it.listEl.classList.remove('is-active');
          it.listEl.classList.add('is-done');
        } else {
          it.pinEl.classList.remove('is-active', 'is-done');
          it.listEl.classList.add('is-active');
          it.listEl.classList.remove('is-done');
        }
      } else {
        it.pathEl.classList.remove('run-route--active', 'run-route--done');
        it.pathEl.style.strokeDashoffset = it.len.toFixed(1);
        it.pinEl.classList.remove('is-active', 'is-done');
        it.listEl.classList.remove('is-active', 'is-done');
      }
    }

    setStravaCounter(runningKm, doneCount);
  }

  function setupStravaObserver() {
    if (window.RUNS3D) return;
    if (!runMapPanelEl || !('IntersectionObserver' in window)) return;
    if (runObserver) runObserver.disconnect();

    runObserver = new IntersectionObserver(function (entries) {
      for (let i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          runMapInView = true;
          if (state === 'end' && runAnimState === 'idle') {
            startStravaPlayback();
          }
        }
      }
    }, {
      root: endPageEl,
      threshold: 0.25
    });

    runObserver.observe(runMapPanelEl);
  }

  function renderEndPage(content) {
    const end = content.end;
    const ui = content.ui;

    if (endLabelEl) endLabelEl.textContent = end.label;
    if (endHeadlineEl) endHeadlineEl.textContent = end.headline;

    if (endParagraphsEl) {
      let html = '';
      for (let i = 0; i < end.paragraphs.length; i++) {
        const cls = i === end.paragraphs.length - 1 ? ' class="end-bio-accent"' : '';
        html += '<p' + cls + '>' + escHtml(end.paragraphs[i]) + '</p>';
      }
      endParagraphsEl.innerHTML = html;
    }

    if (endValuesEl) {
      let html = '';
      for (let i = 0; i < end.values.length; i++) {
        const v = end.values[i];
        html +=
          '<div class="value-card">' +
            '<h3 class="value-title">' + escHtml(v.title) + '</h3>' +
            '<p class="value-body">' + escHtml(v.text) + '</p>' +
          '</div>';
      }
      endValuesEl.innerHTML = html;
    }

    if (endOutsideTitleEl) endOutsideTitleEl.textContent = end.outside.title;

    if (!window.RUNS3D) renderStravaMap(content);

    if (endChipsEl) {
      let html = '';
      for (let i = 0; i < end.outside.chips.length; i++) {
        html += '<li class="chip">' + escHtml(end.outside.chips[i]) + '</li>';
      }
      endChipsEl.innerHTML = html;
    }

    if (endLanguagesEl) endLanguagesEl.textContent = end.outside.languages;
    if (contactTitleEl) contactTitleEl.textContent = end.contact.title;
    if (contactHandEl) contactHandEl.textContent = end.contact.hand;

    if (contactEmailEl) {
      contactEmailEl.textContent = end.contact.email;
      contactEmailEl.href = 'mailto:' + end.contact.email;
    }
    if (copyEmailBtn) copyEmailBtn.textContent = ui.copy;
    if (contactLinkedinEl) contactLinkedinEl.href = end.contact.linkedin;
    if (contactAvailableEl) contactAvailableEl.textContent = end.contact.available;
    if (footerCopyEl) footerCopyEl.textContent = end.footer;
    if (replayBtn) replayBtn.textContent = ui.replay;
  }

  function renderProjectsModal(content) {
    if (!projectsGridEl || !projectsTitleEl) return;
    projectsTitleEl.textContent = content.ui.allProjectsTitle;

    const items = content.sections.projets.items || [];
    const openLabel = content.ui.open;
    let html = '';

    for (let i = 0; i < items.length; i++) {
      const p = items[i];
      const detailId = 'projets:' + p.id;
      html +=
        '<button type="button" class="project-grid-card" data-detail-id="' + escHtml(detailId) + '"' +
          ' style="--project-color:' + escHtml(p.color || ZONE_COLORS.projets) + '"' +
          ' aria-label="' + escHtml(p.title + ' — ' + openLabel) + '">' +
          '<span class="project-grid-chip" aria-hidden="true"></span>' +
          '<h3 class="project-grid-title">' + escHtml(p.title) + '</h3>' +
          '<p class="project-grid-caption">' + escHtml(p.caption) + '</p>' +
          '<span class="project-grid-open" aria-hidden="true">→</span>' +
        '</button>';
    }

    projectsGridEl.innerHTML = html;
  }

  function renderAll() {
    const content = getContent(currentLang);
    if (!content) return;

    renderHero(content);
    renderChrome(content);
    renderWorld(content);
    renderEndPage(content);
    renderProjectsModal(content);

    if (activeModal === 'detail' && openDetailId) {
      populateDetailModal(openDetailId);
    }

    // Re-sync camera & ink lines immediately
    lastWritten.camX = NaN;
    updateFrame(performance.now(), true);
  }

  /* ==========================================================================
     9. Modals: Detail Sheet & All-Projects Grid (Focus Trap + Esc)
     ========================================================================== */

  function populateDetailModal(detailId) {
    const detail = detailRegistry.get(detailId);
    const content = getContent(currentLang);
    if (!detail || !content) return false;

    const labels = content.ui.modal;

    // Optional header image (logo, thumbnail, or round circle)
    if (modalImageWrapEl && modalImageEl) {
      if (detail.image) {
        const variant = classifyImageVariant(detail.image);
        modalImageEl.src = detail.image;
        modalImageEl.alt = detail.heading || '';
        modalImageEl.className = 'modal-image modal-image--' + variant;
        modalImageWrapEl.classList.remove('is-hidden');
      } else {
        modalImageEl.removeAttribute('src');
        modalImageEl.alt = '';
        modalImageWrapEl.classList.add('is-hidden');
      }
    }

    if (modalHeadingEl) modalHeadingEl.textContent = detail.heading || '';
    if (modalDateEl) modalDateEl.textContent = detail.date || '';

    if (modalLabelContextEl) modalLabelContextEl.textContent = labels.context;
    if (modalContextEl) modalContextEl.textContent = detail.context || '';

    if (modalLabelRoleEl) modalLabelRoleEl.textContent = labels.role;
    if (modalRoleEl) modalRoleEl.textContent = detail.role || '';

    // Optional vertical timeline
    if (modalTimelineSectionEl && modalTimelineEl) {
      if (Array.isArray(detail.timeline) && detail.timeline.length > 0) {
        if (modalLabelTimelineEl) modalLabelTimelineEl.textContent = labels.timeline;
        let tHtml = '';
        for (let i = 0; i < detail.timeline.length; i++) {
          tHtml +=
            '<li class="modal-timeline-item">' +
              '<span class="modal-timeline-dot" aria-hidden="true"></span>' +
              '<p class="modal-timeline-text">' + escHtml(detail.timeline[i]) + '</p>' +
            '</li>';
        }
        modalTimelineEl.innerHTML = tHtml;
        modalTimelineSectionEl.classList.remove('is-hidden');
      } else {
        modalTimelineEl.innerHTML = '';
        modalTimelineSectionEl.classList.add('is-hidden');
      }
    }

    // Did bullets
    if (modalLabelDidEl) modalLabelDidEl.textContent = labels.did;
    if (modalDidEl) {
      let didHtml = '';
      const didList = detail.did || [];
      for (let i = 0; i < didList.length; i++) {
        didHtml += '<li>' + escHtml(didList[i]) + '</li>';
      }
      modalDidEl.innerHTML = didHtml;
    }

    // Optional "What I learned" — hidden completely when absent
    if (modalLearnedSectionEl && modalLearnedEl) {
      const learnedText = detail.learned ? String(detail.learned).trim() : '';
      if (learnedText) {
        if (modalLabelLearnedEl) modalLabelLearnedEl.textContent = labels.learned;
        modalLearnedEl.textContent = learnedText;
        modalLearnedSectionEl.classList.remove('is-hidden');
      } else {
        modalLearnedEl.textContent = '';
        modalLearnedSectionEl.classList.add('is-hidden');
      }
    }

    // Tags
    if (modalTagsEl) {
      let tagsHtml = '';
      const tags = detail.tags || [];
      for (let i = 0; i < tags.length; i++) {
        tagsHtml += '<li class="modal-tag">' + escHtml(tags[i]) + '</li>';
      }
      modalTagsEl.innerHTML = tagsHtml;
    }

    return true;
  }

  function openDetailModal(detailId, triggerEl) {
    if (!detailModalEl || !populateDetailModal(detailId)) return;

    // Close projects modal first if transitioning from it
    if (activeModal === 'projects' && projectsModalEl) {
      projectsModalEl.classList.remove('is-open');
      projectsModalEl.setAttribute('aria-hidden', 'true');
    } else {
      lastFocusedEl = triggerEl || document.activeElement;
    }

    openDetailId = detailId;
    activeModal = 'detail';
    touchVel = 0;
    body.classList.add('modal-open');
    detailModalEl.classList.add('is-open');
    detailModalEl.setAttribute('aria-hidden', 'false');
    if (detailPanelEl) detailPanelEl.scrollTop = 0;
    if (detailCloseBtn) detailCloseBtn.focus();
  }

  function openProjectsModal(triggerEl) {
    if (!projectsModalEl) return;
    if (activeModal === 'detail' && detailModalEl) {
      detailModalEl.classList.remove('is-open');
      detailModalEl.setAttribute('aria-hidden', 'true');
    }
    lastFocusedEl = triggerEl || document.activeElement;
    activeModal = 'projects';
    openDetailId = null;
    touchVel = 0;
    body.classList.add('modal-open');
    projectsModalEl.classList.add('is-open');
    projectsModalEl.setAttribute('aria-hidden', 'false');
    if (projectsPanelEl) projectsPanelEl.scrollTop = 0;
    if (projectsCloseBtn) projectsCloseBtn.focus();
  }

  function closeActiveModal() {
    if (!activeModal) return;

    if (detailModalEl) {
      detailModalEl.classList.remove('is-open');
      detailModalEl.setAttribute('aria-hidden', 'true');
    }
    if (projectsModalEl) {
      projectsModalEl.classList.remove('is-open');
      projectsModalEl.setAttribute('aria-hidden', 'true');
    }

    activeModal = null;
    openDetailId = null;
    body.classList.remove('modal-open');

    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function' && document.contains(lastFocusedEl)) {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  function trapModalFocus(e) {
    if (!activeModal || e.key !== 'Tab') return;
    const panel = activeModal === 'detail' ? detailPanelEl : projectsPanelEl;
    if (!panel) return;

    const focusables = Array.from(
      panel.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return el.offsetParent !== null;
    });

    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ==========================================================================
     10. State Transitions, Navigation & Minimap
     ========================================================================== */

  function dismissHint() {
    if (hintDismissed) return;
    hintDismissed = true;
    if (heroHintEl) heroHintEl.classList.add('is-hidden');
  }

  function setState(nextState) {
    if (state === nextState) return;
    state = nextState;
    body.classList.toggle('state-hero', state === 'hero');
    body.classList.toggle('state-journey', state === 'journey');
    body.classList.toggle('state-end', state === 'end');

    if (endPageEl) {
      endPageEl.setAttribute('aria-hidden', state === 'end' ? 'false' : 'true');
    }
  }

  function enterEndPage() {
    if (state === 'end') return;
    dismissHint();
    targetPos = RAIL_END;
    endPushAccum = 0;
    backPushAccum = 0;
    touchVel = 0;
    setState('end');
    updateNavActive('moi', true);

    if (endPageEl) {
      endPageEl.scrollTop = 0;
    }

    // Re-trigger end page ink stroke animation cleanly
    if (endLinePathEl && !reducedMotion) {
      endLinePathEl.style.transition = 'none';
      endLinePathEl.style.strokeDashoffset = '2200';
      void endLinePathEl.getBoundingClientRect();
      endLinePathEl.style.transition = '';
      endLinePathEl.style.strokeDashoffset = '';
    }

    if (reducedMotion) {
      showStravaFinalState();
    } else if (runMapInView && runAnimState === 'idle') {
      startStravaPlayback();
    }
  }

  function leaveEndPage(destPos) {
    if (state !== 'end') return;
    backPushAccum = 0;
    endPushAccum = 0;
    setState(destPos === 0 ? 'hero' : 'journey');
    targetPos = clamp(destPos !== undefined ? destPos : RAIL_END, 0, RAIL_END);
    if (destPos === 0) {
      curPos = Math.min(curPos, 2400);
    }
  }

  function jumpToPos(pos) {
    dismissHint();
    touchVel = 0;
    endPushAccum = 0;
    backPushAccum = 0;
    if (state === 'end') {
      leaveEndPage(pos);
      return;
    }
    targetPos = clamp(pos, 0, RAIL_END);
  }

  function stepStop(dir) {
    dismissHint();
    touchVel = 0;

    if (state === 'end') {
      if (dir < 0) leaveEndPage(RAIL_END);
      return;
    }

    const eps = 60;
    if (dir > 0) {
      for (let i = 0; i < stopPositions.length; i++) {
        if (stopPositions[i].pos > targetPos + eps) {
          targetPos = stopPositions[i].pos;
          return;
        }
      }
      enterEndPage();
    } else {
      for (let i = stopPositions.length - 1; i >= 0; i--) {
        if (stopPositions[i].pos < targetPos - eps) {
          targetPos = stopPositions[i].pos;
          return;
        }
      }
      targetPos = 0;
    }
  }

  function updateNavActive(section, force) {
    if (!force && section === activeSection) return;
    activeSection = section;

    let activeTab = null;
    for (let i = 0; i < navTabs.length; i++) {
      const tab = navTabs[i];
      const match = tab.dataset.section === section;
      tab.classList.toggle('is-active', match);
      tab.setAttribute('aria-selected', match ? 'true' : 'false');
      if (match) activeTab = tab;
    }

    if (activeTab && navPillBgEl) {
      const left = activeTab.offsetLeft;
      const width = activeTab.offsetWidth;
      if (width > 0) {
        navPillBgEl.style.width = width + 'px';
        navPillBgEl.style.transform = 'translate3d(' + left + 'px,0,0)';
      }
    }

    const content = getContent(currentLang);
    if (navMobileLabelEl && content && content.ui.nav[section]) {
      navMobileLabelEl.textContent = content.ui.nav[section];
    }
  }

  function scrubMinimapFromClientX(clientX) {
    if (!minimapEl) return;
    const rect = minimapEl.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const worldX = MINIMAP_MIN_X + ratio * MINIMAP_SPAN_X;
    jumpToPos(posForWorldX(worldX));
  }

  /* ==========================================================================
     11. Main RequestAnimationFrame Loop
     ========================================================================== */

  function updateMethodLoop(pos) {
    if (!methodLoopPathEl || !methodLoopArrowEl) return;
    const prog = smoothstep((pos - 7250) / 600);
    if (Math.abs(prog - lastMethodLoopProg) < 0.002) return;
    lastMethodLoopProg = prog;

    methodLoopPathEl.style.strokeDashoffset = (methodLoopLen * (1 - prog)).toFixed(1);
    methodLoopArrowEl.setAttribute('opacity', prog > 0.92 ? '1' : '0');
  }

  function updateFrame(now, force) {
    // 1. Touch inertia decay
    if (!isDragging && Math.abs(touchVel) > 0.08 && !activeModal && state !== 'end') {
      targetPos += touchVel;
      touchVel *= 0.92;
      if (targetPos < 0) {
        targetPos = 0;
        touchVel = 0;
      } else if (targetPos > RAIL_END) {
        endPushAccum += (targetPos - RAIL_END);
        targetPos = RAIL_END;
        if (endPushAccum > 180) {
          enterEndPage();
          touchVel = 0;
        }
      }
    }

    // 2. Lerp rail position
    const diff = targetPos - curPos;
    if (Math.abs(diff) > 0.06) {
      curPos += diff * lerpRate;
    } else if (diff !== 0) {
      curPos = targetPos;
    }

    // 3. Sync hero / journey state
    if (state !== 'end') {
      const nextState = curPos > 14 || targetPos > 14 ? 'journey' : 'hero';
      if (nextState !== state) {
        setState(nextState);
        if (nextState === 'journey') {
          updateNavActive(activeSection, true);
        }
      }
    }

    // 4. Sample camera & write CSS variables only when changed
    const cam = sampleRail(curPos);
    const camChanged = force ||
      Math.abs(cam.camX - lastWritten.camX) > 0.05 ||
      Math.abs(cam.camY - lastWritten.camY) > 0.05 ||
      Math.abs(cam.tilt - lastWritten.tilt) > 0.01 ||
      Math.abs(cam.spin - lastWritten.spin) > 0.01 ||
      Math.abs(cam.zoom - lastWritten.zoom) > 0.0004;

    if (camChanged && stageEl) {
      stageEl.style.setProperty('--camX', cam.camX.toFixed(2));
      stageEl.style.setProperty('--camY', cam.camY.toFixed(2));
      stageEl.style.setProperty('--tilt', cam.tilt.toFixed(2) + 'deg');
      stageEl.style.setProperty('--spin', cam.spin.toFixed(2) + 'deg');
      stageEl.style.setProperty('--zoom', cam.zoom.toFixed(4));

      lastWritten.camX = cam.camX;
      lastWritten.camY = cam.camY;
      lastWritten.tilt = cam.tilt;
      lastWritten.spin = cam.spin;
      lastWritten.zoom = cam.zoom;
    }

    // 5. Top progress bar
    const progress = state === 'end' ? 1 : clamp(curPos / RAIL_END, 0, 1);
    if (force || Math.abs(progress - lastWritten.progress) > 0.0005) {
      if (progressBarEl) {
        progressBarEl.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
      }
      lastWritten.progress = progress;
    }

    // 6. Active section tab
    if (state === 'journey' && cam.section !== activeSection) {
      updateNavActive(cam.section, false);
    }

    // 7. Progressive undulating ink lines + arrowheads
    const tipWorldX = curPos > 200 ? cam.camX + 460 : -9999;
    for (let i = 0; i < zoneLines.length; i++) {
      const zl = zoneLines[i];
      const desiredLen = lengthAtZoneX(zl, tipWorldX);
      if (force) {
        zl.curLen = desiredLen;
      } else {
        zl.curLen += (desiredLen - zl.curLen) * (reducedMotion ? 0.35 : 0.14);
      }

      if (force || Math.abs(zl.curLen - zl.lastWrittenLen) > 0.4) {
        zl.lastWrittenLen = zl.curLen;
        zl.line.style.strokeDashoffset = Math.max(0, zl.totalLen - zl.curLen).toFixed(1);

        const showArrow = zl.curLen > 24 && zl.curLen < zl.totalLen - 4;
        if (showArrow) {
          const pt = zl.line.getPointAtLength(zl.curLen);
          const prevPt = zl.line.getPointAtLength(Math.max(0, zl.curLen - 8));
          const deg = Math.atan2(pt.y - prevPt.y, pt.x - prevPt.x) * (180 / Math.PI);
          zl.arrow.setAttribute(
            'transform',
            'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ') rotate(' + deg.toFixed(1) + ')'
          );
          zl.arrow.style.setProperty('--zone-color', zoneColorAtX(pt.x));
          if (!zl.arrowVisible) {
            zl.arrow.setAttribute('opacity', '1');
            zl.arrowVisible = true;
          }
        } else if (zl.arrowVisible) {
          zl.arrow.setAttribute('opacity', '0');
          zl.arrowVisible = false;
        }
      }
    }

    // 8. Méthode loop return arrow
    updateMethodLoop(curPos);

    // 9. Rockets
    for (let i = 0; i < rockets.length; i++) {
      rockets[i].update(curPos, force);
    }

    // 10. Reveal world items once as camera approaches
    if (curPos > 260) {
      const revealLimitX = cam.camX + (isMobile ? 960 : 1080);
      for (let i = 0; i < revealables.length; i++) {
        const item = revealables[i];
        if (!item.el.classList.contains('is-visible') && item.x <= revealLimitX) {
          item.el.classList.add('is-visible');
          if (item.key) revealedKeys.add(item.key);
        }
      }
    }

    // 11. Minimap viewport frame & active stop dot
    if (minimapEl && minimapViewportEl && !isMobile) {
      const miniW = minimapEl.clientWidth || 192;
      const viewWorldW = vw / Math.max(0.4, cam.zoom);
      const vpW = clamp((viewWorldW / MINIMAP_SPAN_X) * miniW, 18, miniW * 0.45);
      const normX = clamp((cam.camX - MINIMAP_MIN_X) / MINIMAP_SPAN_X, 0, 1);
      const vpX = clamp(normX * miniW - vpW * 0.5, 2, miniW - vpW - 2);

      if (force || Math.abs(vpX - lastWritten.miniX) > 0.3 || Math.abs(vpW - lastWritten.miniW) > 0.3) {
        minimapViewportEl.style.width = vpW.toFixed(1) + 'px';
        minimapViewportEl.style.transform = 'translate3d(' + vpX.toFixed(1) + 'px,0,0)';
        lastWritten.miniX = vpX;
        lastWritten.miniW = vpW;
      }

      let nearestIdx = -1;
      let nearestDist = Infinity;
      for (let i = 0; i < minimapDotEls.length; i++) {
        const d = Math.abs(curPos - minimapDotEls[i].pos);
        if (d < nearestDist) {
          nearestDist = d;
          nearestIdx = i;
        }
      }
      if (nearestIdx !== lastWritten.activeStopIdx) {
        for (let i = 0; i < minimapDotEls.length; i++) {
          minimapDotEls[i].el.classList.toggle('is-active', i === nearestIdx);
        }
        lastWritten.activeStopIdx = nearestIdx;
      }
    }

    // 12. Strava sequential runs playback on end page
    if (state === 'end' && runAnimState === 'playing') {
      updateStravaPlayback(now);
    }
  }

  function loop(now) {
    updateFrame(now, false);
    rafId = window.requestAnimationFrame(loop);
  }

  function startLoop() {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (rafId === null) return;
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }

  /* ==========================================================================
     12. Viewport Sizing, Paris Clock & Event Listeners
     ========================================================================== */

  function updateViewportMetrics() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    isMobile = vw <= 820;
    heroX = HERO_RIGHT - vw;
    heroY = WORLD_CENTER_Y - vh / 2;
    heroCenterX = heroX + vw / 2;
    heroCenterY = WORLD_CENTER_Y;

    root.style.setProperty('--vw', vw + 'px');
    root.style.setProperty('--vh', vh + 'px');
    root.style.setProperty('--world-w', WORLD_W + 'px');
    root.style.setProperty('--world-h', WORLD_H + 'px');
    root.style.setProperty('--hero-x', heroX + 'px');
    root.style.setProperty('--hero-y', heroY + 'px');

    buildRail();
    lastWritten.camX = NaN;
    updateNavActive(activeSection, true);
  }

  function updateParisClock() {
    if (!parisTimeEl) return;
    try {
      const fmt = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Europe/Paris',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      parisTimeEl.textContent = fmt.format(new Date());
    } catch (_) {
      const d = new Date();
      parisTimeEl.textContent =
        String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    }
  }

  function copyEmailToClipboard() {
    const content = getContent(currentLang);
    if (!content) return;
    const email = content.end.contact.email;

    function onCopied() {
      showToast(content.ui.toast);
      if (copyEmailBtn) {
        copyEmailBtn.textContent = content.ui.copied;
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(function () {
          const latest = getContent(currentLang);
          if (copyEmailBtn && latest) copyEmailBtn.textContent = latest.ui.copy;
        }, 2000);
      }
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(email).then(onCopied).catch(function () {
        fallbackCopy(email, onCopied);
      });
    } else {
      fallbackCopy(email, onCopied);
    }
  }

  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      cb();
    } catch (_) {
      // Clipboard unavailable
    }
  }

  function bindEvents() {
    // Wheel / trackpad scrubbing
    window.addEventListener('wheel', function (e) {
      if (activeModal) return;

      let delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (e.deltaMode === 1) delta *= 16;
      else if (e.deltaMode === 2) delta *= vh * 0.8;

      if (state === 'end') {
        if (endPageEl && endPageEl.scrollTop <= 2 && delta < 0) {
          backPushAccum += -delta;
          if (backPushAccum > 130) {
            e.preventDefault();
            leaveEndPage(RAIL_END);
          }
        } else {
          backPushAccum = 0;
        }
        return;
      }

      e.preventDefault();
      if (Math.abs(delta) > 1) dismissHint();

      touchVel = 0;
      targetPos += delta;

      if (targetPos < 0) {
        targetPos = 0;
        endPushAccum = 0;
      } else if (targetPos > RAIL_END) {
        endPushAccum += (targetPos - RAIL_END);
        targetPos = RAIL_END;
        if (endPushAccum > 210) {
          enterEndPage();
        }
      } else {
        endPushAccum = 0;
      }
    }, { passive: false });

    // Touch drag + inertia on 3D scene
    let touchLastX = 0;
    let touchLastY = 0;
    let touchMoved = false;

    if (sceneEl) {
      sceneEl.addEventListener('touchstart', function (e) {
        if (activeModal || state === 'end' || e.touches.length !== 1) return;
        isDragging = true;
        touchMoved = false;
        touchVel = 0;
        touchLastX = e.touches[0].clientX;
        touchLastY = e.touches[0].clientY;
      }, { passive: true });

      sceneEl.addEventListener('touchmove', function (e) {
        if (!isDragging || activeModal || state === 'end' || e.touches.length !== 1) return;
        const x = e.touches[0].clientX;
        const y = e.touches[0].clientY;
        const dx = touchLastX - x;
        const dy = touchLastY - y;
        touchLastX = x;
        touchLastY = y;

        const delta = (Math.abs(dy) >= Math.abs(dx) ? dy : dx) * 1.5;
        if (Math.abs(delta) > 1.5) {
          touchMoved = true;
          dismissHint();
        }

        targetPos += delta;
        touchVel = delta * 0.82;

        if (targetPos < 0) {
          targetPos = 0;
          touchVel = 0;
          endPushAccum = 0;
        } else if (targetPos > RAIL_END) {
          endPushAccum += (targetPos - RAIL_END);
          targetPos = RAIL_END;
          if (endPushAccum > 180) {
            isDragging = false;
            enterEndPage();
          }
        } else {
          endPushAccum = 0;
        }
      }, { passive: true });

      sceneEl.addEventListener('touchend', function () {
        if (!isDragging) return;
        isDragging = false;
        if (!touchMoved) touchVel = 0;
      }, { passive: true });
    }

    // Touch pull-down at top of end page to return to Méthode
    let endTouchStartY = 0;
    if (endPageEl) {
      endPageEl.addEventListener('touchstart', function (e) {
        if (e.touches.length === 1) {
          endTouchStartY = e.touches[0].clientY;
        }
      }, { passive: true });

      endPageEl.addEventListener('touchmove', function (e) {
        if (state !== 'end' || e.touches.length !== 1) return;
        if (endPageEl.scrollTop <= 2 && e.touches[0].clientY - endTouchStartY > 110) {
          leaveEndPage(RAIL_END);
        }
      }, { passive: true });
    }

    // Keyboard navigation & modal accessibility
    window.addEventListener('keydown', function (e) {
      if (activeModal) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeActiveModal();
        } else if (e.key === 'Tab') {
          trapModalFocus(e);
        }
        return;
      }

      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && state !== 'end')) {
        if (state === 'end') return;
        e.preventDefault();
        stepStop(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (state === 'end') {
          if (endPageEl && endPageEl.scrollTop <= 4) {
            e.preventDefault();
            leaveEndPage(RAIL_END);
          }
          return;
        }
        e.preventDefault();
        stepStop(-1);
      } else if (e.key === 'Home' || e.key === 'Escape') {
        e.preventDefault();
        jumpToPos(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        enterEndPage();
      }
    });

    // World clicks (cards, featured projects, all-projects pill button)
    if (worldItemsEl) {
      worldItemsEl.addEventListener('click', function (e) {
        const allBtn = e.target.closest('[data-action="open-projects"]');
        if (allBtn) {
          openProjectsModal(allBtn);
          return;
        }
        const trigger = e.target.closest('[data-detail-id]');
        if (trigger) {
          openDetailModal(trigger.dataset.detailId, trigger);
        }
      });
    }

    // Projects modal grid clicks -> open corresponding detail sheet
    if (projectsGridEl) {
      projectsGridEl.addEventListener('click', function (e) {
        const card = e.target.closest('[data-detail-id]');
        if (card) {
          openDetailModal(card.dataset.detailId, card);
        }
      });
    }

    // Modal close triggers
    if (detailCloseBtn) detailCloseBtn.addEventListener('click', closeActiveModal);
    if (detailBackdropEl) detailBackdropEl.addEventListener('click', closeActiveModal);
    if (projectsCloseBtn) projectsCloseBtn.addEventListener('click', closeActiveModal);
    if (projectsBackdropEl) projectsBackdropEl.addEventListener('click', closeActiveModal);

    // Hero CTA & Top Bar
    if (heroEnterBtn) {
      heroEnterBtn.addEventListener('click', function () {
        const firstStop = sectionFirstStop.parcours || 1500;
        jumpToPos(firstStop);
      });
    }

    if (logoHomeBtn) {
      logoHomeBtn.addEventListener('click', function () {
        if (activeModal) closeActiveModal();
        jumpToPos(0);
      });
    }

    for (let i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function () {
        const lang = this.dataset.lang;
        if (lang !== currentLang && (lang === 'fr' || lang === 'en')) {
          currentLang = lang;
          safeStorageSet('ac_lang', lang);
          renderAll();
        }
      });
    }

    // Bottom Navigation
    if (navExitBtn) {
      navExitBtn.addEventListener('click', function () {
        jumpToPos(0);
      });
    }

    if (navPrevBtn) {
      navPrevBtn.addEventListener('click', function () {
        stepStop(-1);
      });
    }

    if (navNextBtn) {
      navNextBtn.addEventListener('click', function () {
        stepStop(1);
      });
    }

    for (let i = 0; i < navTabs.length; i++) {
      navTabs[i].addEventListener('click', function () {
        const sec = this.dataset.section;
        if (sec === 'moi') {
          enterEndPage();
          return;
        }
        const dest = sectionFirstStop[sec];
        if (dest !== undefined) {
          jumpToPos(dest);
          updateNavActive(sec, true);
        }
      });
    }

    // Minimap pointer scrubbing
    if (minimapEl) {
      minimapEl.addEventListener('pointerdown', function (e) {
        isMinimapDragging = true;
        if (minimapEl.setPointerCapture) {
          try { minimapEl.setPointerCapture(e.pointerId); } catch (_) {}
        }
        scrubMinimapFromClientX(e.clientX);
      });

      minimapEl.addEventListener('pointermove', function (e) {
        if (!isMinimapDragging) return;
        scrubMinimapFromClientX(e.clientX);
      });

      const endMiniDrag = function () {
        isMinimapDragging = false;
      };
      minimapEl.addEventListener('pointerup', endMiniDrag);
      minimapEl.addEventListener('pointercancel', endMiniDrag);
    }

    // End Page buttons
    if (runReplayBtn) {
      runReplayBtn.addEventListener('click', function () {
        startStravaPlayback();
      });
    }

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', copyEmailToClipboard);
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        jumpToPos(0);
      });
    }

    // Resize & visibility & reduced motion changes
    let resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        updateViewportMetrics();
        updateFrame(performance.now(), true);
      }, 80);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    });

    const onMotionChange = function (e) {
      reducedMotion = e.matches;
      lerpRate = reducedMotion ? 0.32 : 0.095;
      if (reducedMotion && runItems.length > 0) {
        showStravaFinalState();
      }
    };
    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', onMotionChange);
    } else if (typeof reducedMotionQuery.addListener === 'function') {
      reducedMotionQuery.addListener(onMotionChange);
    }
  }

  /* ==========================================================================
     13. Bootstrap
     ========================================================================== */

  function init() {
    updateViewportMetrics();
    updateParisClock();
    setInterval(updateParisClock, 15000);

    renderAll();
    setupStravaObserver();
    bindEvents();

    // Ensure sliding nav pill aligns once fonts settle
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        updateNavActive(activeSection, true);
      });
    }

    startLoop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
