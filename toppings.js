/* Toppings — hand-drawn ink sketches with a slightly misregistered vermilion
   flat (risograph look). Same keys as before so main.js is unchanged.
   The previous glossy 3D versions are kept in v5-sombre-bleu/toppings.js. */
(function () {
  var R = '#e0431b';   // vermilion flat
  var P = '#fbf7ef';   // paper fill
  function svg(body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none" stroke="#1b1815" ' +
      'stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }
  function flat(d) { return '<path d="' + d + '" fill="' + R + '" stroke="none" opacity=".92"/>'; }

  window.TOPPINGS = {
    cap: svg(
      flat('M30 62 L33 92 C40 100 80 100 88 92 L90 62 Z') +
      '<path d="M60 22 L108 44 L60 66 L12 44 Z" fill="' + P + '"/>' +
      '<path d="M28 54 L28 88 C36 97 84 97 92 88 L92 54"/>' +
      '<path d="M60 44 L96 52 L97 78"/><circle cx="97" cy="82" r="3.5" fill="#1b1815"/>'
    ),
    laptop: svg(
      flat('M30 32 H92 V76 H30 Z') +
      '<path d="M26 28 C46 27 74 27 94 29 L93 78 L27 79 Z" fill="' + P + '"/>' +
      '<path d="M14 82 L106 81 L100 92 C74 94 46 94 20 93 Z" fill="' + P + '"/>' +
      '<path d="M38 44 H66 M38 54 H80 M38 64 H58"/>'
    ),
    passport: svg(
      flat('M38 22 H90 V100 H38 Z') +
      '<path d="M30 18 C50 17 70 17 84 19 L86 98 C66 100 48 100 32 99 Z" fill="' + P + '"/>' +
      '<circle cx="58" cy="50" r="15"/><path d="M43 50 H73 M58 35 C52 44 52 56 58 65 M58 35 C64 44 64 56 58 65"/>' +
      '<path d="M44 80 H72 M48 88 H68"/>'
    ),
    code: svg(
      flat('M26 34 H96 V90 H26 Z') +
      '<path d="M20 28 C46 26 76 27 100 29 L98 88 C72 90 46 90 22 89 Z" fill="' + P + '"/>' +
      '<path d="M48 46 L36 59 L48 72 M72 46 L84 59 L72 72 M64 42 L56 76"/>'
    ),
    globe: svg(
      flat('M60 22 A30 30 0 1 1 59.9 22 Z') +
      '<circle cx="56" cy="50" r="30" fill="' + P + '"/>' +
      '<path d="M27 46 C44 40 68 40 85 46 M28 60 C44 66 68 66 84 60 M56 20 C42 36 42 64 56 80 M56 20 C70 36 70 64 56 80"/>' +
      '<path d="M90 26 C102 46 96 72 76 86 M56 86 V100 M38 102 C50 100 62 100 74 102"/>'
    ),
    chip: svg(
      flat('M38 38 H90 V90 H38 Z') +
      '<rect x="32" y="32" width="54" height="54" rx="6" fill="' + P + '"/>' +
      '<rect x="46" y="46" width="26" height="26" rx="2"/>' +
      '<path d="M44 32 V20 M59 32 V20 M74 32 V20 M44 86 V98 M59 86 V98 M74 86 V98 M32 44 H20 M32 59 H20 M32 74 H20 M86 44 H98 M86 59 H98 M86 74 H98"/>'
    ),
    planet: svg(
      flat('M62 34 A24 24 0 1 1 61.9 34 Z') +
      '<circle cx="58" cy="58" r="24" fill="' + P + '"/>' +
      '<path d="M36 50 C46 56 66 62 82 62"/>' +
      '<path d="M84 46 C104 44 112 50 104 58 C94 70 50 82 24 80 C10 79 8 72 20 64"/>' +
      '<path d="M96 22 L98 28 L104 30 L98 32 L96 38 L94 32 L88 30 L94 28 Z" fill="#1b1815" stroke="none"/>'
    ),
    megaphone: svg(
      flat('M44 46 L88 28 L90 90 L46 74 Z') +
      '<path d="M40 44 L84 24 L86 88 L42 70 Z" fill="' + P + '"/>' +
      '<path d="M40 44 H26 C20 44 18 48 18 57 C18 66 20 70 26 70 H42"/>' +
      '<path d="M32 70 L40 94 H50 L46 72"/>' +
      '<path d="M96 42 C102 48 102 64 96 70 M104 34 C114 46 114 66 104 78"/>'
    ),
    compass: svg(
      flat('M62 26 A32 32 0 1 1 61.9 26 Z') +
      '<circle cx="58" cy="62" r="32" fill="' + P + '"/>' +
      '<path d="M58 22 V30 M54 22 H62"/>' +
      '<path d="M70 48 L63 66 L46 76 L53 58 Z" fill="#1b1815"/>' +
      '<path d="M58 34 V38 M58 86 V90 M30 62 H34 M82 62 H86"/>'
    ),
    terminal: svg(
      flat('M24 30 H98 V92 H24 Z') +
      '<path d="M18 24 C46 22 74 23 102 25 L100 88 C72 90 46 90 20 89 Z" fill="' + P + '"/>' +
      '<path d="M18 38 H101"/><path d="M32 54 L42 62 L32 70 M50 72 H70"/>'
    ),
    chat: svg(
      flat('M48 30 C70 26 96 30 98 50 C100 66 86 74 70 74 L60 86 L58 74 C46 72 40 62 40 52 C40 40 42 32 48 30 Z') +
      '<path d="M26 32 C48 28 74 30 78 48 C82 64 66 72 50 72 L36 86 L36 71 C24 68 18 58 18 50 C18 40 20 34 26 32 Z" fill="' + P + '"/>' +
      '<path d="M34 50 H62 M34 58 H52"/>'
    ),
    crow: svg(
      flat('M44 46 C60 36 84 40 92 58 L104 62 L92 66 C88 84 64 92 46 82 Z') +
      '<path d="M40 44 C56 32 80 36 88 54 L100 58 L88 62 C84 80 60 88 42 78 C30 70 28 54 40 44 Z" fill="' + P + '"/>' +
      '<circle cx="76" cy="52" r="2.6" fill="#1b1815"/>' +
      '<path d="M42 78 L30 96 M54 82 L50 100 M46 58 C56 62 64 66 70 74"/>'
    ),
    magnifier: svg(
      flat('M56 26 A26 26 0 1 1 55.9 26 Z') +
      '<circle cx="52" cy="50" r="26" fill="' + P + '"/>' +
      '<path d="M71 70 L98 97" stroke-width="7"/><path d="M38 40 C42 34 48 31 54 31"/>'
    ),
    blocks: svg(
      flat('M30 64 H58 V92 H30 Z M62 64 H90 V92 H62 Z') +
      '<rect x="26" y="60" width="28" height="28" rx="3" fill="' + P + '"/>' +
      '<rect x="58" y="60" width="28" height="28" rx="3" fill="' + P + '"/>' +
      '<rect x="42" y="28" width="28" height="28" rx="3" fill="' + P + '" transform="rotate(-8 56 42)"/>'
    ),
    plane: svg(
      flat('M20 60 L104 24 L76 100 L60 72 Z') +
      '<path d="M14 56 L100 20 L72 96 L56 68 Z" fill="' + P + '"/>' +
      '<path d="M56 68 L100 20 M56 68 L54 90 L64 78"/>' +
      '<path d="M40 92 C30 98 22 96 16 104" stroke-dasharray="3 6"/>'
    ),
    bulb: svg(
      flat('M62 18 C80 18 92 32 92 48 C92 62 82 68 78 80 H50 C46 68 34 62 34 48 C34 32 46 18 62 18 Z') +
      '<path d="M58 14 C76 14 88 28 88 44 C88 58 78 64 74 76 H44 C40 64 30 58 30 44 C30 28 42 14 58 14 Z" fill="' + P + '"/>' +
      '<path d="M46 84 H72 M48 92 H70 M54 100 H64 M52 76 L56 52 L60 60 L64 52 L66 76"/>'
    )
  };
})();
