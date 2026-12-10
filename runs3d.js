/* ==========================================================================
   Courses — carte 3D et replay (MapLibre GL + OpenFreeMap, gratuits, sans clé)
   Remplace l'ancienne carte SVG de main.js (désactivée via window.RUNS3D).
   Textes : window.CONTENT[lang].end.outside.run ; tracés : window.RUN_ROUTES.
   ========================================================================== */
(function () {
  'use strict';
  window.RUNS3D = true;

  var MAPLIBRE_JS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';
  var MAPLIBRE_CSS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';
  var STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';

  var START = [2.3679, 48.7876];
  var MONUMENTS = {
    italie: [2.3556, 48.8313], pantheon: [2.3464, 48.8462], notredame: [2.3499, 48.8530],
    louvre: [2.3376, 48.8606], eiffel: [2.2945, 48.8584], arc: [2.2950, 48.8738],
    sacrecoeur: [2.3431, 48.8867]
  };
  var OVERVIEW = { center: [2.334, 48.838], zoom: 11.55, pitch: 42, bearing: -14 };
  var ACTIVE = '#fc4c02';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var el = {};
  var map = null, mapReady = false, loading = false;
  var anim = null;          // current animation handle
  var introDone = false, introPending = false;
  var selected = -1;
  var markers = [];

  /* ---------------- helpers ---------------- */
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'fr'; }
  function data() {
    var c = window.CONTENT && window.CONTENT[lang()];
    return c && c.end && c.end.outside && c.end.outside.run;
  }
  function runs() { return (data() && data().runs) || []; }
  function routeOf(r) { return (window.RUN_ROUTES || {})[r.id]; }
  function kmOf(r) {
    if (r.km) return r.km;
    var rt = routeOf(r); return rt ? rt.km : 0;
  }
  function fmtKm(v, dec) {
    var s = v.toFixed(dec == null ? 2 : dec);
    return lang() === 'fr' ? s.replace('.', ',') : s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function hav(a, b) {
    var R = 6371000, toR = Math.PI / 180;
    var dLat = (b[1] - a[1]) * toR, dLon = (b[0] - a[0]) * toR;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a[1] * toR) * Math.cos(b[1] * toR) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  function bearing(a, b) {
    var toR = Math.PI / 180;
    var y = Math.sin((b[0] - a[0]) * toR) * Math.cos(b[1] * toR);
    var x = Math.cos(a[1] * toR) * Math.sin(b[1] * toR) -
      Math.sin(a[1] * toR) * Math.cos(b[1] * toR) * Math.cos((b[0] - a[0]) * toR);
    return Math.atan2(y, x) / toR;
  }
  function lerpAngle(a, b, t) {
    var d = ((b - a + 540) % 360) - 180;
    return a + d * t;
  }
  function measure(coords) {
    var cum = [0];
    for (var i = 1; i < coords.length; i++) cum.push(cum[i - 1] + hav(coords[i - 1], coords[i]));
    return cum;
  }
  // point at distance d + the line up to it
  function cut(coords, cum, d) {
    var i = 1;
    while (i < cum.length - 1 && cum[i] < d) i++;
    var seg = cum[i] - cum[i - 1] || 1;
    var t = Math.max(0, Math.min(1, (d - cum[i - 1]) / seg));
    var p = [coords[i - 1][0] + (coords[i][0] - coords[i - 1][0]) * t,
      coords[i - 1][1] + (coords[i][1] - coords[i - 1][1]) * t];
    return { point: p, line: coords.slice(0, i).concat([p]) };
  }
  function boundsOf(coords) {
    var b = [[180, 90], [-180, -90]];
    coords.forEach(function (c) {
      b[0][0] = Math.min(b[0][0], c[0]); b[0][1] = Math.min(b[0][1], c[1]);
      b[1][0] = Math.max(b[1][0], c[0]); b[1][1] = Math.max(b[1][1], c[1]);
    });
    return b;
  }
  function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  /* ---------------- sidebar & card (DOM) ---------------- */
  function renderTexts() {
    var d = data(); if (!d) return;
    var L = d.labels || {};
    el.title.textContent = d.title || '';
    el.text.textContent = d.text || '';
    el.counterUnit.textContent = 'km';
    el.counterLabel.textContent = L.total || '';
    el.playAll.textContent = L.all || '';
    el.source.textContent = L.source || '';
    if (el.loading) el.loading.textContent = L.loading || '';
    var html = '';
    runs().forEach(function (r, i) {
      var approx = !r.km;
      html += '<li><button type="button" class="run3d-item' + (i === selected ? ' is-active' : '') +
        '" data-i="' + i + '">' +
        '<span class="run3d-item-num">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="run3d-item-name">' + esc(r.to) + '</span>' +
        '<span class="run3d-item-km">' + (approx ? '≈ ' + fmtKm(kmOf(r), 1) : fmtKm(kmOf(r))) + ' km</span>' +
        '<span class="run3d-item-play" aria-hidden="true">▶</span>' +
        '</button></li>';
    });
    el.list.innerHTML = html;
    setCounter(introDone || reduced ? totalKm() : 0);
    if (selected >= 0) showCard(selected, true);
    markers.forEach(function (m, i) {
      var r = runs()[i]; if (r) m.getElement().querySelector('.run3d-pin-label').textContent = r.to;
    });
  }
  function totalKm() { return runs().reduce(function (s, r) { return s + kmOf(r); }, 0); }
  function setCounter(v) {
    var approx = runs().some(function (r) { return !r.km; });
    el.counterVal.textContent = (approx ? '≈ ' : '') + fmtKm(v, 0);
  }
  function setActiveItem(i) {
    var items = el.list.querySelectorAll('.run3d-item');
    for (var k = 0; k < items.length; k++) items[k].classList.toggle('is-active', k === i);
  }
  function showCard(i, final, liveKm) {
    var r = runs()[i]; if (!r) return;
    var L = (data() && data().labels) || {};
    var approx = !r.km;
    var kmTxt = (approx ? '≈ ' : '') + fmtKm(final ? kmOf(r) : (liveKm || 0), approx ? 1 : 2) + ' km';
    var stats =
      '<div><dt>' + esc(L.distance) + '</dt><dd>' + kmTxt + '</dd></div>' +
      (r.pace ? '<div><dt>' + esc(L.pace) + '</dt><dd>' + esc(r.pace) + '</dd></div>' : '') +
      (r.time ? '<div><dt>' + esc(L.time) + '</dt><dd>' + esc(r.time) + '</dd></div>' : '');
    el.card.innerHTML =
      (r.photo && final ? '<img class="run3d-card-photo" src="' + esc(r.photo) + '" alt="' + esc(r.photoAlt || r.to) + '">' : '') +
      '<div class="run3d-card-body">' +
        '<p class="run3d-card-kicker">' + esc(data().start) + ' → ' + esc(r.to) + '</p>' +
        '<dl class="run3d-stats">' + stats + '</dl>' +
        (approx ? '<p class="run3d-card-note">' + esc(L.approx) + '</p>' : '') +
        (r.photoCaption && final ? '<p class="run3d-card-caption">' + esc(r.photoCaption) + '</p>' : '') +
      '</div>';
    el.card.classList.add('is-shown');
  }

  /* ---------------- map ---------------- */
  function loadLib(cb) {
    if (window.maplibregl) return cb();
    if (loading) return;
    loading = true;
    var css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = MAPLIBRE_CSS;
    document.head.appendChild(css);
    var s = document.createElement('script');
    s.src = MAPLIBRE_JS; s.async = true;
    s.onload = cb;
    s.onerror = function () { el.panel.classList.add('is-error'); };
    document.head.appendChild(s);
  }

  function paperize() {
    var layers = map.getStyle().layers || [];
    layers.forEach(function (l) {
      try {
        if (l.type === 'background') map.setPaintProperty(l.id, 'background-color', '#f2ede3');
        else if (/water/.test(l.id) && l.type === 'fill') map.setPaintProperty(l.id, 'fill-color', '#cddadb');
        else if (/park|landuse|landcover|wood|grass/.test(l.id) && l.type === 'fill') map.setPaintProperty(l.id, 'fill-color', '#e3e4d0');
        else if (l.type === 'symbol' && /poi/.test(l.id)) map.setLayoutProperty(l.id, 'visibility', 'none');
        else if (l.type === 'symbol' && l.layout && l.layout['text-field'] && !/shield|ref/.test(l.id)) {
          map.setLayoutProperty(l.id, 'text-field', ['coalesce', ['get', 'name:' + lang()], ['get', 'name']]);
        }
      } catch (e) { /* style differences are fine */ }
    });
    var firstSymbol = layers.find(function (l) { return l.type === 'symbol'; });
    var srcName = Object.keys(map.getStyle().sources).find(function (k) { return k === 'openmaptiles'; }) ||
      Object.keys(map.getStyle().sources)[0];
    try {
      map.addLayer({
        id: 'run3d-buildings', source: srcName, 'source-layer': 'building', type: 'fill-extrusion', minzoom: 13,
        paint: {
          'fill-extrusion-color': '#e4dccd',
          'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 12],
          'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
          'fill-extrusion-opacity': 0.9
        }
      }, firstSymbol && firstSymbol.id);
    } catch (e) { /* no buildings layer: map still works */ }
  }

  function addRunLayers() {
    var all = { type: 'FeatureCollection', features: [] };
    runs().forEach(function (r, i) {
      var rt = routeOf(r); if (!rt) return;
      all.features.push({ type: 'Feature', properties: { i: i }, geometry: { type: 'LineString', coordinates: rt.coords } });
    });
    map.addSource('run3d-all', { type: 'geojson', data: reduced ? all : { type: 'FeatureCollection', features: [] } });
    map.addSource('run3d-active', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    map.addSource('run3d-runner', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    map.addLayer({ id: 'run3d-all', type: 'line', source: 'run3d-all',
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': '#1b1815', 'line-width': ['interpolate', ['linear'], ['zoom'], 11, 1.6, 15, 3], 'line-opacity': 0.55 } });
    map.addLayer({ id: 'run3d-active-casing', type: 'line', source: 'run3d-active',
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 11, 5, 15, 9] } });
    map.addLayer({ id: 'run3d-active', type: 'line', source: 'run3d-active',
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': ACTIVE, 'line-width': ['interpolate', ['linear'], ['zoom'], 11, 3, 15, 5.5] } });
    map.addLayer({ id: 'run3d-runner-halo', type: 'circle', source: 'run3d-runner',
      paint: { 'circle-radius': 16, 'circle-color': ACTIVE, 'circle-opacity': 0.18 } });
    map.addLayer({ id: 'run3d-runner', type: 'circle', source: 'run3d-runner',
      paint: { 'circle-radius': 6.5, 'circle-color': ACTIVE, 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2.5 } });
    window.__run3dAll = all;

    // pins
    var startEl = document.createElement('div');
    startEl.className = 'run3d-pin run3d-pin--start';
    startEl.innerHTML = '<span class="run3d-pin-dot"></span><span class="run3d-pin-label">' + esc(data().start) + '</span>';
    new window.maplibregl.Marker({ element: startEl, anchor: 'left' }).setLngLat(START).addTo(map);
    runs().forEach(function (r, i) {
      var pos = MONUMENTS[r.id]; if (!pos) return;
      var m = document.createElement('button');
      m.type = 'button';
      m.className = 'run3d-pin';
      m.innerHTML = '<span class="run3d-pin-dot"></span><span class="run3d-pin-label">' + esc(r.to) + '</span>';
      m.addEventListener('click', function () { replay(i); });
      markers.push(new window.maplibregl.Marker({ element: m, anchor: 'left' }).setLngLat(pos).addTo(map));
    });
  }

  function initMap() {
    if (map) return;
    map = new window.maplibregl.Map({
      container: el.map, style: STYLE_URL,
      center: OVERVIEW.center, zoom: OVERVIEW.zoom, pitch: OVERVIEW.pitch, bearing: OVERVIEW.bearing,
      maxPitch: 70, attributionControl: { compact: true }, cooperativeGestures: true
    });
    map.addControl(new window.maplibregl.NavigationControl({ visualizePitch: true, showZoom: true }), 'top-right');
    map.on('load', function () {
      map.resize();
      paperize();
      addRunLayers();
      mapReady = true;
      el.panel.classList.add('is-ready');
      if (introPending) intro();
    });
  }

  function stop() {
    if (anim) { cancelAnimationFrame(anim); anim = null; }
  }

  /* Overview: draw every run one after another, counter adds up. */
  function intro() {
    if (!mapReady) { introPending = true; return; }
    introPending = false;
    if (introDone || reduced) return;
    introDone = true;
    stop();
    var list = runs(), feats = [], idx = 0, t0 = performance.now(), per = 1100, base = 0;
    var allSrc = map.getSource('run3d-all'), actSrc = map.getSource('run3d-active');
    function frame(now) {
      var r = list[idx], rt = r && routeOf(r);
      if (!rt) { allSrc.setData(window.__run3dAll); actSrc.setData({ type: 'FeatureCollection', features: [] }); setCounter(totalKm()); anim = null; return; }
      var t = Math.min(1, (now - t0) / per);
      var coords = rt.coords, cum = rt.cum || (rt.cum = measure(coords));
      var c = cut(coords, cum, easeInOut(t) * cum[cum.length - 1]);
      actSrc.setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: c.line } });
      setCounter(base + kmOf(r) * t);
      setActiveItem(idx);
      if (t >= 1) {
        feats.push({ type: 'Feature', geometry: { type: 'LineString', coordinates: coords } });
        allSrc.setData({ type: 'FeatureCollection', features: feats });
        base += kmOf(r); idx++; t0 = now;
        if (idx >= list.length) setActiveItem(-1);
      }
      anim = requestAnimationFrame(frame);
    }
    anim = requestAnimationFrame(frame);
  }

  /* 3D follow-cam replay of one run. */
  function replay(i) {
    var r = runs()[i], rt = r && routeOf(r);
    if (!rt || !mapReady) return;
    stop();
    selected = i;
    introDone = true;
    map.getSource('run3d-all').setData(window.__run3dAll);
    setCounter(totalKm());
    setActiveItem(i);
    var coords = rt.coords, cum = rt.cum || (rt.cum = measure(coords)), total = cum[cum.length - 1];
    var actSrc = map.getSource('run3d-active'), runSrc = map.getSource('run3d-runner');

    function finish() {
      actSrc.setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: coords } });
      runSrc.setData({ type: 'FeatureCollection', features: [] });
      showCard(i, true);
      map.fitBounds(boundsOf(coords), { padding: { top: 60, bottom: 220, left: 60, right: 70 }, pitch: 45, bearing: -14, duration: reduced ? 0 : 1800 });
      anim = null;
    }
    if (reduced) return finish();

    var dur = 7000 + kmOf(r) * 600;
    var first = coords[0];
    var cam = { bearing: bearing(first, cut(coords, cum, 400).point) };
    showCard(i, false, 0);
    map.flyTo({ center: first, zoom: 15, pitch: 62, bearing: cam.bearing, duration: 1600, essential: true });
    map.once('moveend', function () {
      var t0 = performance.now();
      function frame(now) {
        var t = Math.min(1, (now - t0) / dur);
        var d = t * total;
        var c = cut(coords, cum, d);
        var ahead = cut(coords, cum, Math.min(total, d + 350)).point;
        if (hav(c.point, ahead) > 30) cam.bearing = lerpAngle(cam.bearing, bearing(c.point, ahead), 0.035);
        actSrc.setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: c.line } });
        runSrc.setData({ type: 'Feature', geometry: { type: 'Point', coordinates: c.point } });
        map.jumpTo({ center: c.point, bearing: cam.bearing, pitch: 62, zoom: 14.8 });
        showCard(i, false, kmOf(r) * t);
        if (t >= 1) return finish();
        anim = requestAnimationFrame(frame);
      }
      anim = requestAnimationFrame(frame);
    });
  }

  function playAll() {
    if (!mapReady) return;
    stop();
    introDone = false;
    selected = -1;
    el.card.classList.remove('is-shown');
    map.getSource('run3d-runner').setData({ type: 'FeatureCollection', features: [] });
    map.easeTo(Object.assign({ duration: reduced ? 0 : 1400 }, OVERVIEW));
    setTimeout(intro, reduced ? 0 : 1400);
  }

  /* ---------------- boot ---------------- */
  function boot() {
    el.panel = document.getElementById('run-map-panel');
    if (!el.panel) return;
    ['map', 'card', 'title', 'text', 'list', 'counterVal', 'counterUnit', 'counterLabel', 'playAll', 'source', 'loading']
      .forEach(function (k) { el[k] = document.getElementById('run3d-' + k.replace(/[A-Z]/g, function (m) { return '-' + m.toLowerCase(); })); });

    renderTexts();
    el.list.addEventListener('click', function (e) {
      var b = e.target.closest('.run3d-item'); if (b) replay(+b.getAttribute('data-i'));
    });
    el.playAll.addEventListener('click', playAll);
    new MutationObserver(renderTexts).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        loadLib(function () { initMap(); });
        if (en.intersectionRatio > 0.3) intro();
      });
    }, { threshold: [0, 0.35], rootMargin: '300px 0px' });
    io.observe(el.panel);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
