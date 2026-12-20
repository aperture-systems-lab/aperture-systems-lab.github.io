(function () {
  "use strict";

  var DATA = window.APERTURE_DATA || {};
  var projects = DATA.projects || [];
  var site = DATA.site || {};

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function $(id) { return document.getElementById(id); }
  function setText(id, txt) { var el = $(id); if (el && txt != null) el.textContent = txt; }

  function applyPage() {
    if (site.projectsTitle) {
      document.title = 'Aperture - ' + site.projectsTitle.charAt(0) + site.projectsTitle.slice(1).toLowerCase();
      setText('pjTitle', site.projectsTitle);
    }
    setText('pjText', site.projectsText);
  }

  function projectTags(p, size) {
    return (p.tags || []).map(function (t) {
      return '<span style="flex:1 1 auto; text-align:center; font-family:\'JetBrains Mono\',monospace; font-size:' + size +
        'px; color:' + p.accent + '; border:1px solid #1f4b54; background:#0a1622; padding:9px 14px;">' + esc(t) + '</span>';
    }).join('');
  }

  function projectBrand(p, tam) {
    if (p.brand) return p.brand;
    return '<span style="font-family:\'JetBrains Mono\',monospace; font-weight:700; font-size:' + tam +
      '; color:' + p.accent + ';">' + esc(p.name) + '</span>';
  }

  var ICONOS = {
    repo: '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>',
    demo: '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5-9-5.5Z"/></svg>',
    slides: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="9"/><path d="M8 11.5v3M5 14.5h6"/></svg>',
    link: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6.5 9.5l3-3M7 4.5l1.5-1.5a2.8 2.8 0 0 1 4 4L11 8.5M9 11.5L7.5 13a2.8 2.8 0 0 1-4-4L5 7.5"/></svg>'
  };
  function linkIcon(texto) {
    var t = String(texto).toLowerCase();
    if (/repo|c[oó]digo|github/.test(t)) return ICONOS.repo;
    if (/despliegue|demo|app|probar/.test(t)) return ICONOS.demo;
    if (/presentaci|diapositiva|slides/.test(t)) return ICONOS.slides;
    return ICONOS.link;
  }

  // Latido de ECG dibujado como path SVG. raro=true da un latido ventricular (ancho e invertido).
  function beatPath(x, y, w, a, raro) {
    function px(f) { return (x + w * f).toFixed(1); }
    if (raro) {
      return 'M' + px(0) + ',' + y + ' L' + px(0.28) + ',' + y + ' L' + px(0.4) + ',' + (y + a * 0.55) +
        ' L' + px(0.52) + ',' + (y - a * 0.75) + ' L' + px(0.66) + ',' + (y + a * 0.35) +
        ' Q' + px(0.8) + ',' + (y + a * 0.5) + ' ' + px(0.9) + ',' + y + ' L' + px(1) + ',' + y;
    }
    return 'M' + px(0) + ',' + y + ' L' + px(0.14) + ',' + y + ' Q' + px(0.2) + ',' + (y - a * 0.16) + ' ' + px(0.26) + ',' + y +
      ' L' + px(0.36) + ',' + y + ' L' + px(0.4) + ',' + (y + a * 0.12) + ' L' + px(0.47) + ',' + (y - a) +
      ' L' + px(0.54) + ',' + (y + a * 0.25) + ' L' + px(0.6) + ',' + y + ' L' + px(0.68) + ',' + y +
      ' Q' + px(0.78) + ',' + (y - a * 0.3) + ' ' + px(0.88) + ',' + y + ' L' + px(1) + ',' + y;
  }

  // ECG: latidos -> encoder -> 8 valores -> decoder -> reconstrucción -> error por latido.
  // Animado en bucle con SMIL (mismo ciclo CICLO que PlagIA). Los atributos base son el estado final,
  // así que sin animación se ve el diagrama completo.
  function diagramEcg(p) {
    var A = p.accent, R = '#ff5a61', W = 44, Y = 72, AMP = 36;
    function f3(n) { return +n.toFixed(3); }
    // trazo que se dibuja de izquierda a derecha entre t0 y t1 y se borra al cerrar el ciclo
    function trazo(d, color, t0, t1) {
      return '<path d="' + d + '" stroke="' + color + '" pathLength="1" stroke-dasharray="1">' +
        an('stroke-dashoffset', [1, 1, 0, 0, 1], [0, t0, t1, 0.95, 1]) + '</path>';
    }

    // 1) entran tres latidos (el del medio es ventricular: atípico)
    var entrada = '', salida = '';
    for (var i = 0; i < 3; i++) {
      entrada += trazo(beatPath(14 + i * W, Y, W, AMP, i === 1), i === 1 ? R : A, f3(0.02 + i * 0.08), f3(0.1 + i * 0.08));
      // 4) el decoder los reconstruye todos como latidos normales
      salida += trazo(beatPath(376 + i * W, Y, W, AMP, false), A, f3(0.57 + i * 0.06), f3(0.63 + i * 0.06));
    }
    // el latido raro "original" encima de la reconstrucción, para que se vea la diferencia
    salida += '<path d="' + beatPath(376 + W, Y, W, AMP, true) + '" stroke="' + R + '" stroke-dasharray="3 3" opacity="0.75">' +
      an('opacity', [0, 0, 0.75, 0.75, 0], [0, 0.76, 0.79, 0.95, 1]) + '</path>';

    // 2) la señal viaja por el encoder, se comprime en el cuello de botella y 3) sale por el decoder
    var kt = '0;0.28;0.38;0.46;0.56;1';
    var pulso = '<g opacity="0">' + an('opacity', [0, 0, 1, 1, 0, 0], [0, 0.27, 0.28, 0.56, 0.57, 1]) +
      '<animateTransform attributeName="transform" type="translate" dur="' + CICLO + '" repeatCount="indefinite" ' +
        'values="150,72;150,72;261,72;261,72;372,72;372,72" keyTimes="' + kt + '"/>' +
      '<circle r="5" fill="' + A + '" style="filter:drop-shadow(0 0 6px ' + A + ')">' +
        '<animate attributeName="r" values="5;5;2;2;5;5" keyTimes="' + kt + '" dur="' + CICLO + '" repeatCount="indefinite"/>' +
      '</circle></g>';
    function realce(pts, t0) {
      return '<polygon points="' + pts + '" fill="' + A + '" opacity="0">' +
        an('opacity', [0, 0, 0.3, 0.3, 0, 0], [0, t0, t0 + 0.04, t0 + 0.09, t0 + 0.15, 1]) + '</polygon>';
    }
    var ENC = '182,30 246,58 246,86 182,114', DEC = '340,30 276,58 276,86 340,114';
    var latente = '' +
      '<rect x="248" y="56" width="26" height="32" fill="' + A + '">' +
        an('opacity', [0.5, 0.5, 1, 1, 0.5], [0, 0.37, 0.4, 0.94, 1]) + '</rect>' +
      '<rect x="248" y="56" width="26" height="32" fill="none" stroke="' + A + '" stroke-width="1.5" opacity="0">' +
        an('opacity', [0, 0, 0.9, 0, 0], [0, 0.4, 0.401, 0.5, 1]) +
        an('x', [248, 248, 238, 238], [0, 0.4, 0.5, 1]) + an('y', [56, 56, 46, 46], [0, 0.4, 0.5, 1]) +
        an('width', [26, 26, 46, 46], [0, 0.4, 0.5, 1]) + an('height', [32, 32, 52, 52], [0, 0.4, 0.5, 1]) +
      '</rect>' +
      '<text x="261" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#050a0e">8</text>';

    // 5) error de reconstrucción por latido: solo el atípico supera el umbral
    var errores = [0.18, 0.22, 0.15, 0.26, 0.2, 0.17, 0.95, 0.21, 0.16, 0.24, 0.19, 0.23, 0.14, 0.2];
    var umbral = 0.5, base = 204, alto = 40, paso = 492 / errores.length, cruce = 0.9;
    var barras = errores.map(function (e, k) {
      var h = +(e * alto).toFixed(1), yb = +(base - h).toFixed(1), raro = e > umbral;
      var a0 = f3(0.76 + k * 0.009), a1 = f3(a0 + 0.04), t = [0, a0, a1, 0.95, 1];
      if (raro) cruce = f3(a0 + 0.04 * umbral / e);
      return '<rect x="' + (16 + k * paso).toFixed(1) + '" y="' + yb + '" width="' + (paso - 9).toFixed(1) +
        '" height="' + h + '" fill="' + (raro ? R : A) + '" opacity="' + (raro ? 1 : 0.55) + '">' +
        an('height', [0, 0, h, h, 0], t) + an('y', [base, base, yb, yb, base], t) +
        (raro ? an('fill', [A, R, A], [0, cruce, 0.97], true) + an('opacity', [0.55, 1, 0.55], [0, cruce, 0.97], true) : '') +
        '</rect>';
    }).join('');
    var yU = base - umbral * alto, xRaro = 16 + 6 * paso + (paso - 9) / 2, yRaro = base - 0.95 * alto - 6;
    var etiqueta = '<g opacity="1">' + an('opacity', [0, 0, 1, 1, 0, 0], [0, f3(cruce + 0.03), f3(cruce + 0.05), 0.94, 0.97, 1]) +
      dgText(xRaro.toFixed(1), yRaro, 'at&iacute;pico', 'font-size="9" font-weight="700" fill="' + R + '" text-anchor="middle"') + '</g>';

    return '' +
    '<div class="pjdiagram">' +
      '<svg viewBox="0 0 520 212" role="img" aria-label="Diagrama animado: los latidos entran al encoder, se comprimen a 8 valores, el decoder los reconstruye como latidos normales y el error de reconstrucción del latido atípico supera el umbral.">' +
        '<g fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + entrada + salida + '</g>' +
        '<g stroke="' + A + '" stroke-width="1.5">' +
          '<path d="M152,72 H176" /><path d="M170,67 L176,72 L170,77" fill="none"/>' +
          '<path d="M346,72 H370" /><path d="M364,67 L370,72 L364,77" fill="none"/>' +
        '</g>' +
        '<polygon points="' + ENC + '" fill="' + A + '" fill-opacity="0.12" stroke="' + A + '" stroke-width="1.5"/>' +
        '<polygon points="' + DEC + '" fill="' + A + '" fill-opacity="0.12" stroke="' + A + '" stroke-width="1.5"/>' +
        realce(ENC, 0.28) + realce(DEC, 0.46) + pulso + latente +
        '<line x1="14" x2="506" y1="' + base + '" y2="' + base + '" stroke="#1f4b54"/>' +
        barras + etiqueta +
        '<line x1="14" x2="506" y1="' + yU + '" y2="' + yU + '" stroke="' + R + '" stroke-dasharray="4 4" opacity="0.7">' +
          an('opacity', [0.7, 0.7, 1, 1, 0.7], [0, cruce, f3(cruce + 0.01), 0.94, 1]) + '</line>' +
      '</svg>' +
    '</div>';
  }

  var FUENTE = 'font-family="JetBrains Mono, monospace"';
  function dgText(x, y, s, extra) {
    return '<text x="' + x + '" y="' + y + '" ' + FUENTE + ' ' + (extra || 'font-size="10" fill="#5c7a86"') + '>' + s + '</text>';
  }
  function dgArrow(x1, x2, y, color) {
    return '<g stroke="' + color + '" stroke-width="1.5" fill="none"><path d="M' + x1 + ',' + y + ' H' + x2 + '"/>' +
      '<path d="M' + (x2 - 5) + ',' + (y - 4) + ' L' + x2 + ',' + y + ' L' + (x2 - 5) + ',' + (y + 4) + '"/></g>';
  }
  function dgFrame(cabeza, derecha, colorDerecha, aria, cuerpo) {
    return '<div class="pjdiagram">' +
      '<svg viewBox="0 0 520 212" role="img" aria-label="' + aria + '">' + cuerpo + '</svg>' +
    '</div>';
  }

  // Sanghelios: inventario -> pronóstico 14 días -> alerta -> agentes IA -> difusión.
  // Animado en bucle con CSS (.dgs-*). Sin animación se ve el estado final.
  function diagramSanghelios(p) {
    var A = p.accent, W = '#f5b94d', T = '#cfe8ec', D = '#1f4b54', G = '#5c7a86';
    var hist = [0.76, 0.79, 0.76, 0.73, 0.75, 0.71, 0.68, 0.67, 0.63, 0.62];
    var futuro = [0.62, 0.53, 0.43, 0.34, 0.25, 0.17];
    function X(i) { return 24 + i * 14; }
    function Y(v) { return +(135 - v * 100).toFixed(1); }
    // curva suave (Catmull-Rom -> Bézier) por una lista de puntos
    function suave(pts) {
      var d = 'M' + pts[0][0] + ',' + pts[0][1];
      for (var i = 0; i < pts.length - 1; i++) {
        var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ',' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) +
          ' ' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ',' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) +
          ' ' + p2[0] + ',' + p2[1];
      }
      return d;
    }
    var ptsH = hist.map(function (v, i) { return [X(i), Y(v)]; });
    var ptsF = futuro.map(function (v, i) { return [X(i + 9), Y(v)]; });
    var lineaH = suave(ptsH), lineaF = suave(ptsF);
    var areaH = lineaH + ' L' + X(9) + ',135 L' + X(0) + ',135 Z';
    var yC = Y(0.3), xHoy = X(9), xFin = X(14), yFin = Y(0.17);
    var rejilla = [35, 60, 85, 110].map(function (y) {
      return '<line x1="24" x2="232" y1="' + y + '" y2="' + y + '"/>';
    }).join('');

    var CX = 316, CY = 85, OX = 446;
    var iconos = [
      function (y) { return '<rect x="' + (OX - 8) + '" y="' + (y - 5.5) + '" width="16" height="11" rx="1"/><path d="M' + (OX - 8) + ',' + (y - 5.5) + ' l8,6 8,-6"/>'; },
      function (y) { return '<path d="M' + (OX - 6) + ',' + (y + 6) + ' v-5 M' + (OX - 2) + ',' + (y + 6) + ' v-9 M' + (OX + 2) + ',' + (y + 6) + ' v-7 M' + (OX + 6) + ',' + (y + 6) + ' v-12"/>'; },
      function (y) { return '<path d="M' + OX + ',' + (y - 9) + ' a6,6 0 0 1 6,6 c0,5 -6,11 -6,11 s-6,-6 -6,-11 a6,6 0 0 1 6,-6z"/><circle cx="' + OX + '" cy="' + (y - 3) + '" r="1.6"/>'; }
    ];
    var salidas = [40, 85, 130].map(function (y, k) {
      var ruta = 'M' + (CX + 30) + ',' + CY + ' C' + (CX + 70) + ',' + CY + ' ' + (OX - 60) + ',' + y + ' ' + (OX - 20) + ',' + y;
      return '' +
        '<path d="' + ruta + '" stroke="' + D + '" stroke-width="1.5" fill="none"/>' +
        '<path class="dgs-cm dgs-c' + (k + 2) + '" d="' + ruta + '" pathLength="1" stroke="' + A + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<circle cx="' + OX + '" cy="' + y + '" r="20" fill="#0a1622" stroke="' + D + '" stroke-width="1.5"/>' +
        '<g stroke="' + G + '" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">' + iconos[k](y) + '</g>' +
        '<g class="dgs-k dgs-k' + (k + 1) + '">' +
          '<circle cx="' + OX + '" cy="' + y + '" r="20" fill="' + A + '" fill-opacity="0.15" stroke="' + A + '" stroke-width="1.5" style="filter:drop-shadow(0 0 6px ' + p.glow + ')"/>' +
          '<g stroke="' + A + '" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">' + iconos[k](y) + '</g>' +
        '</g>';
    }).join('');

    var satelites = [[-17, 13], [0, 20], [17, 13]];
    var agentes = satelites.map(function (s) {
      return '<line x1="' + CX + '" y1="' + (CY - 4) + '" x2="' + (CX + s[0]) + '" y2="' + (CY + s[1]) + '" stroke="' + D + '" stroke-width="1.2"/>';
    }).join('') + satelites.map(function (s, k) {
      return '<circle cx="' + (CX + s[0]) + '" cy="' + (CY + s[1]) + '" r="3.5" fill="#0a1622" stroke="' + G + '" stroke-width="1.2"/>' +
        '<circle class="dgs-n dgs-n' + (k + 1) + '" cx="' + (CX + s[0]) + '" cy="' + (CY + s[1]) + '" r="3.5" fill="' + A + '"/>';
    }).join('');

    var cuerpo = '' +
      '<defs>' +
        '<clipPath id="dgsClipH"><rect class="dgs-rev dgs-revH" x="20" y="20" width="131" height="120"/></clipPath>' +
        '<clipPath id="dgsClipF"><rect class="dgs-rev dgs-revF" x="149" y="20" width="90" height="120"/></clipPath>' +
        '<clipPath id="dgsBajo"><rect x="140" y="' + yC + '" width="100" height="' + (140 - yC) + '"/></clipPath>' +
        '<linearGradient id="dgsArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + T + '" stop-opacity="0.2"/><stop offset="1" stop-color="' + T + '" stop-opacity="0.02"/></linearGradient>' +
      '</defs>' +
      // --- gráfico: rejilla, zona futura y nivel crítico ---
      '<g stroke="' + D + '" stroke-opacity="0.45">' + rejilla + '</g>' +
      '<rect x="' + xHoy + '" y="35" width="' + (232 - xHoy) + '" height="100" fill="' + W + '" opacity="0.04"/>' +
      '<rect class="dgs-zone" x="24" y="' + yC + '" width="208" height="' + (135 - yC) + '" fill="' + A + '"/>' +
      '<line x1="24" x2="232" y1="' + yC + '" y2="' + yC + '" stroke="' + A + '" stroke-dasharray="3 4" opacity="0.9"/>' +
      '<line x1="24" x2="232" y1="135" y2="135" stroke="' + D + '"/>' +
      '<line x1="' + xHoy + '" x2="' + xHoy + '" y1="35" y2="135" stroke="' + G + '" stroke-opacity="0.6" stroke-dasharray="2 3"/>' +
      dgText(xFin, 149, '+14 d', 'font-size="9" font-weight="700" fill="' + W + '" text-anchor="middle"') +
      '<g class="dgs-fade">' +
        '<g clip-path="url(#dgsClipH)">' +
          '<path d="' + areaH + '" fill="url(#dgsArea)"/>' +
          '<path d="' + lineaH + '" fill="none" stroke="' + T + '" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="' + xHoy + '" cy="' + Y(0.62) + '" r="3" fill="' + T + '"/>' +
        '</g>' +
        '<g clip-path="url(#dgsClipF)">' +
          '<path d="' + lineaF + '" fill="none" stroke="' + W + '" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>' +
          '<path d="' + lineaF + '" clip-path="url(#dgsBajo)" fill="none" stroke="' + A + '" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>' +
        '</g>' +
      '</g>' +
      // --- alerta: ondas, punto y señal de advertencia ---
      '<circle class="dgs-ring" cx="' + xFin + '" cy="' + yFin + '" r="6" fill="none" stroke="' + A + '" stroke-width="2"/>' +
      '<circle class="dgs-ring dgs-ring2" cx="' + xFin + '" cy="' + yFin + '" r="6" fill="none" stroke="' + A + '" stroke-width="2"/>' +
      '<g class="dgs-alert">' +
        '<circle cx="' + xFin + '" cy="' + yFin + '" r="6" fill="' + A + '" style="filter:drop-shadow(0 0 6px ' + A + ') drop-shadow(0 0 12px ' + A + ')"/>' +
        '<circle cx="' + xFin + '" cy="' + yFin + '" r="2.2" fill="#fff"/>' +
      '</g>' +
      '<g class="dgs-warn">' +
        '<path d="M' + xFin + ',' + (yFin - 42) + ' l11,19 h-22z" fill="' + A + '" stroke="' + A + '" stroke-width="2" stroke-linejoin="round" style="filter:drop-shadow(0 0 6px ' + A + ')"/>' +
        '<path d="M' + xFin + ',' + (yFin - 35) + ' v6 M' + xFin + ',' + (yFin - 26) + ' v0.5" stroke="#050a0e" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line x1="' + xFin + '" x2="' + xFin + '" y1="' + (yFin - 20) + '" y2="' + (yFin - 9) + '" stroke="' + A + '" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      '</g>' +
      // --- hacia los agentes ---
      '<path d="M250,' + CY + ' H' + (CX - 34) + '" stroke="' + D + '" stroke-width="1.5"/>' +
      '<path class="dgs-cm dgs-c1" d="M250,' + CY + ' H' + (CX - 34) + '" pathLength="1" stroke="' + A + '" stroke-width="2" stroke-linecap="round"/>' +
      // --- agentes IA ---
      '<circle class="dgs-orbit" cx="' + CX + '" cy="' + CY + '" r="38" fill="none" stroke="' + A + '" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="2 6"/>' +
      '<circle cx="' + CX + '" cy="' + CY + '" r="30" fill="#0a1622" stroke="' + D + '" stroke-width="1.5"/>' +
      '<circle class="dgs-box" cx="' + CX + '" cy="' + CY + '" r="30" fill="' + A + '" fill-opacity="0.12" stroke="' + A + '" stroke-width="1.5" style="filter:drop-shadow(0 0 8px ' + p.glow + ')"/>' +
      agentes +
      '<path class="dg-z" d="M' + CX + ',' + (CY - 18) + ' l2.8,8.2 8.2,2.8 -8.2,2.8 -2.8,8.2 -2.8,-8.2 -8.2,-2.8 8.2,-2.8z" fill="' + A + '"/>' +
      // --- difusión ---
      salidas;
    return '<div class="pjdiagram dgs">' +
      '<svg viewBox="0 0 520 170" role="img" aria-label="Diagrama: el inventario de sangre se pronostica 14 días adelante con XGBoost; si cae bajo el nivel crítico salta una alerta, agentes de IA diseñan campañas de donación y se difunden por correo, dashboard y mapa 3D.">' +
      cuerpo + '</svg></div>';
  }

  function diagramSiis(p) {
    var A = p.accent, R = '#ff5a61', T = '#cfe8ec', D = '#1f4b54', G = '#5c7a86', F = '#0a1622';
    function r(x, y, w, h, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" ' + (extra || '') + '/>'; }
    function retraso(s) { return ' style="animation-delay:' + s.toFixed(2) + 's"'; }
    var trazo = 'fill="' + F + '" stroke="' + A + '" stroke-width="1.6" stroke-linejoin="round"';

    // --- empresa A: edificio de oficinas ---
    var vent = '';
    for (var f = 0; f < 4; f++) for (var c = 0; c < 2; c++) {
      vent += r(49 + c * 14, 66 + f * 14, 8, 7, 'rx="1" class="dgr-win" fill="' + A + '"' + retraso(-((f * 2 + c) * 5 % 7) * 0.55));
    }
    var empresaA = '<g class="dgr-empA">' +
      r(40, 54, 40, 84, 'rx="2" ' + trazo) + vent +
      r(55, 122, 10, 16, 'rx="1" fill="' + A + '"') +
      '<line x1="60" x2="60" y1="44" y2="54" stroke="' + A + '" stroke-width="1.6"/>' +
      '<circle class="dgr-blink" cx="60" cy="43" r="2.4" fill="' + A + '"/>' +
    '</g>';

    // --- empresa B: fábrica con chimenea ---
    var humo = [0, 0.8, 1.6].map(function (d) {
      return '<circle class="dgr-humo" cx="86" cy="62" r="4" fill="' + G + '"' + retraso(-d) + '/>';
    }).join('');
    var empresaB = '<g class="dgr-empB" opacity="0">' + humo +
      r(81, 66, 10, 72, 'rx="1" ' + trazo) +
      '<path d="M30,138 V104 L46,92 V104 L62,92 V104 L78,92 V138 Z" ' + trazo + '/>' +
      [38, 54].map(function (x, i) { return r(x, 112, 10, 8, 'rx="1" class="dgr-win" fill="' + A + '"' + retraso(-i * 1.3)); }).join('') +
      r(62, 124, 10, 14, 'rx="1" fill="' + A + '"') +
    '</g>';

    // --- estados financieros: hoja que se escanea ---
    function hoja(color, op) {
      return '<g opacity="' + op + '" stroke="' + color + '" stroke-width="2" stroke-linecap="round">' +
        '<path d="M180,70 h14"/><path d="M180,82 h26 M180,92 h20 M180,102 h24" stroke-width="1.6"/>' +
        [10, 16, 8, 20].map(function (h, i) { return '<path d="M' + (183 + i * 7) + ',128 v-' + h + '" stroke-width="4"/>'; }).join('') +
      '</g>';
    }
    var documento = '' +
      '<path d="M170,54 h32 l14,14 v70 h-46 Z" ' + trazo + '/>' +
      '<path d="M202,54 v14 h14" fill="none" stroke="' + A + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      hoja(G, 0.5) +
      '<g clip-path="url(#dgrClipDoc)">' + hoja(A, 1) + '</g>' +
      '<g class="dgr-scan" opacity="0">' + r(164, 50, 58, 2, 'rx="1" fill="' + T + '" style="filter:drop-shadow(0 0 4px ' + A + ')"') + '</g>';

    // --- modelo IA: un árbol de decisión que se enciende por niveles ---
    var nodos = [[331, 70, 0], [313, 96, 1], [349, 96, 1], [303, 122, 2], [323, 122, 2], [339, 122, 2], [359, 122, 2]];
    var ramas = 'M331,70 L313,96 M331,70 L349,96 M313,96 L303,122 M313,96 L323,122 M349,96 L339,122 M349,96 L359,122';
    var modelo = '' +
      r(290, 52, 82, 88, 'rx="10" fill="' + A + '" fill-opacity="0.05" stroke="' + D + '" stroke-width="1.6"') +
      r(290, 52, 82, 88, 'rx="10" class="dgr-box" fill="' + A + '" fill-opacity="0.08" stroke="' + A + '" stroke-width="1.6" opacity="0" style="filter:drop-shadow(0 0 6px ' + (p.glow || A) + ')"') +
      '<path d="' + ramas + '" stroke="' + G + '" stroke-width="1.4" fill="none"/>' +
      '<path class="dgr-ramas" d="' + ramas + '" stroke="' + A + '" stroke-width="1.6" fill="none"/>' +
      nodos.map(function (n) {
        return '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="5" fill="' + F + '" stroke="' + G + '" stroke-width="1.4"/>' +
          '<circle class="dgr-n" cx="' + n[0] + '" cy="' + n[1] + '" r="5" fill="' + A + '" style="animation-delay:' + (n[2] * 0.3 - 6).toFixed(2) + 's;filter:drop-shadow(0 0 4px ' + A + ')"/>';
      }).join('');

    // --- semáforo verde / rojo ---
    function luz(cy, color, clase) {
      return '<circle cx="464" cy="' + cy + '" r="12" fill="' + color + '" opacity="0.15"/>' +
        '<circle class="' + clase + '"' + (clase === 'dgr-roja' ? ' opacity="0"' : '') + ' cx="464" cy="' + cy + '" r="12" fill="' + color + '" style="filter:drop-shadow(0 0 9px ' + color + ')"/>' +
        '<circle class="' + clase + '-halo" cx="464" cy="' + cy + '" r="12" fill="none" stroke="' + color + '" stroke-width="2" opacity="0"/>';
    }
    var semaforo = '' +
      r(461, 132, 6, 12, 'fill="' + D + '"') +
      r(446, 52, 36, 80, 'rx="12" fill="#050a0e" stroke="' + D + '" stroke-width="1.8"') +
      luz(74, R, 'dgr-roja') + luz(110, A, 'dgr-verde');

    // --- conectores con destello que viaja ---
    function conector(x1, x2, n) {
      var d = 'M' + x1 + ',96 H' + x2;
      return '<path d="' + d + '" stroke="' + D + '" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M' + (x2 - 5) + ',92 L' + x2 + ',96 L' + (x2 - 5) + ',100" stroke="' + D + '" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path class="dgr-cm dgr-c' + n + '" d="' + d + '" pathLength="1" stroke="' + A + '" stroke-width="2" stroke-linecap="round"/>';
    }

    var cuerpo = '' +
      '<defs><clipPath id="dgrClipDoc"><rect class="dgr-rev" x="166" y="52" width="54" height="88"/></clipPath></defs>' +
      empresaA + empresaB +
      conector(104, 152, 1) + documento +
      conector(234, 280, 2) + modelo +
      conector(384, 436, 3) + semaforo;
    return '<div class="pjdiagram dgr">' +
      '<svg viewBox="0 30 520 128" role="img" aria-label="Diagrama animado: una empresa entrega sus estados financieros, el modelo de IA los analiza y el semáforo queda en verde (riesgo bajo) o en rojo (riesgo alto).">' +
      cuerpo + '</svg></div>';
  }

  // Animación SMIL sincronizada: todas comparten un ciclo de 8 s, así las etapas quedan en fase.
  var CICLO = '8s';
  function an(attr, vals, kt, discreto) {
    return '<animate attributeName="' + attr + '" values="' + vals.join(';') + '" keyTimes="' + kt.join(';') +
      '" dur="' + CICLO + '" repeatCount="indefinite"' + (discreto ? ' calcMode="discrete"' : '') + '/>';
  }

  function diagramPlagia(p) {
    var A = p.accent, R = '#ff5a61', T = '#cfe8ec';
    // [nombre, subtítulo, inicio y fin de la etapa dentro del ciclo]
    var skills = [['preparar', 'entregas', 0.13, 0.22], ['calificar', 'r&uacute;brica', 0.29, 0.38],
      ['plagio', 'entre pares', 0.45, 0.60], ['uso de IA', 'detecci&oacute;n', 0.67, 0.76]];

    // paquete (la entrega) que recorre el flujo; va detrás de las cajas y se ve en las flechas
    var paquete = '<g><animateTransform attributeName="transform" type="translate" dur="' + CICLO + '" repeatCount="indefinite" ' +
        'values="34,66;34,66;116,66;116,66;208,66;208,66;300,66;300,66;392,66;392,66;466,66;466,66" ' +
        'keyTimes="0;0.05;0.13;0.22;0.29;0.38;0.45;0.60;0.67;0.76;0.84;1"/>' +
      '<circle r="4" fill="' + A + '" style="filter:drop-shadow(0 0 5px ' + A + ')">' +
        an('fill', [A, R, A], [0, 0.60, 0.97], true) +
        an('opacity', [0, 1, 1, 0, 0], [0, 0.04, 0.86, 0.9, 1]) +
      '</circle></g>';

    var cajas = skills.map(function (s, k) {
      var x = 76 + k * 92, a = s[2], b = s[3], esPlagio = k === 2, col = esPlagio ? R : A;
      var resto = esPlagio ? 0.4 : 0.22;
      return '<rect x="' + x + '" y="38" width="80" height="56" fill="#0a1622"/>' +
        '<rect x="' + x + '" y="38" width="80" height="56" fill="' + col + '" opacity="0">' +
          an('opacity', [0, 0, 0.32, 0.32, resto, resto, 0], [0, a - 0.01, a, b, b + 0.04, 0.94, 1]) +
        '</rect>' +
        '<rect x="' + x + '" y="38" width="80" height="56" fill="none" stroke="' + A + '" stroke-width="1.5">' +
          (esPlagio ? an('stroke', [A, A, R, R, A], [0, 0.52, 0.56, 0.94, 1]) : '') +
        '</rect>' +
        dgText(x + 40, 62, s[0], 'font-size="11" font-weight="700" fill="' + T + '" text-anchor="middle"') +
        dgText(x + 40, 76, s[1], 'font-size="8" fill="#5c7a86" text-anchor="middle"') +
        '<rect x="' + (x + 8) + '" y="84" width="64" height="3" fill="#16384a"/>' +
        '<rect x="' + (x + 8) + '" y="84" width="0" height="3" fill="' + col + '">' +
          an('width', [0, 0, 64, 64, 0], [0, a, b, 0.94, 1]) +
        '</rect>' +
        (k < 3 ? dgArrow(x + 80, x + 92, 66, A) : '');
    }).join('');

    // insignia de alerta sobre la caja de plagio
    var alertaPlagio = '<g opacity="0">' + an('opacity', [0, 0, 1, 1, 0], [0, 0.56, 0.58, 0.94, 0.98]) +
      '<circle cx="340" cy="38" r="7" fill="' + R + '" style="filter:drop-shadow(0 0 4px ' + R + ')"/>' +
      dgText(340, 41.5, '!', 'font-size="10" font-weight="700" fill="#050a0e" text-anchor="middle"') + '</g>';

    var docs = [0, 5].map(function (d) {
      return '<rect x="' + (16 + d) + '" y="' + (44 + d) + '" width="30" height="40" fill="#0a1622" stroke="' + A + '" stroke-width="1.3"/>';
    }).join('');

    var persona = '<circle cx="486" cy="72" r="14" fill="none" stroke="' + R + '" stroke-width="1.5" opacity="0">' +
        an('r', [14, 14, 30, 30], [0, 0.84, 0.95, 1]) + an('opacity', [0, 0, 0.9, 0, 0], [0, 0.84, 0.85, 0.95, 1]) +
      '</circle>' +
      '<circle cx="486" cy="54" r="9" fill="none" stroke="' + A + '" stroke-width="1.6"/>' +
      '<path d="M470,90 c0,-14 7,-20 16,-20 s16,6 16,20" fill="none" stroke="' + A + '" stroke-width="1.6"/>' +
      '<g opacity="0">' + an('opacity', [0, 0, 1, 1, 0], [0, 0.84, 0.86, 0.95, 0.98]) +
        '<rect x="496" y="38" width="14" height="14" fill="' + R + '"/>' +
        dgText(503, 48.5, '!', 'font-size="10" font-weight="700" fill="#050a0e" text-anchor="middle"') + '</g>';

    // --- detalle de la etapa de plagio: dos entregas comparadas línea a línea (izquierda) y similitud (derecha) ---
    var DA = 44, DB = 196, DY = 130, DW = 70, DH = 72;
    function doc(x, anchos, sospechosas) {
      return '<rect x="' + x + '" y="' + DY + '" width="' + DW + '" height="' + DH + '" fill="#0a1622" stroke="#1f4b54"/>' +
        '<path d="M' + (x + DW - 12) + ',' + DY + ' V' + (DY + 12) + ' H' + (x + DW) + '" fill="none" stroke="#1f4b54"/>' +
        anchos.map(function (w, i) {
          var y = DY + 14 + i * 9, sos = sospechosas.indexOf(i) >= 0;
          return '<line x1="' + (x + 8) + '" x2="' + (x + 8 + w) + '" y1="' + y + '" y2="' + y + '" stroke="' + A + '" stroke-width="2.5" opacity="0.5">' +
            (sos ? an('stroke', [A, R, A], [0, 0.5, 0.97], true) + an('opacity', [0.5, 1, 0.5], [0, 0.5, 0.97], true) : '') + '</line>';
        }).join('');
    }
    var pares = [[1, 0], [2, 3], [4, 5]];
    var enlaces = pares.map(function (pr, i) {
      var y1 = DY + 14 + pr[0] * 9, y2 = DY + 14 + pr[1] * 9, x1 = DA + DW + 2, x2 = DB - 2, xm = (x1 + x2) / 2;
      var t0 = 0.5 + i * 0.02, t1 = t0 + 0.05;
      return '<path d="M' + x1 + ',' + y1 + ' C' + xm + ',' + y1 + ' ' + xm + ',' + y2 + ' ' + x2 + ',' + y2 + '" fill="none" stroke="' + R + '" stroke-width="1.2" ' +
        'pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" opacity="0">' +
        an('stroke-dashoffset', [1, 1, 0, 0, 1], [0, t0, t1, 0.97, 1]) +
        an('opacity', [0, 0, 0.9, 0.9, 0, 0], [0, t0 - 0.001, t0, 0.94, 0.97, 1]) + '</path>';
    }).join('');
    var brillo = 'style="filter:drop-shadow(0 0 3px ' + A + ')"';
    var barrido = '<g opacity="0">' + an('opacity', [0, 1, 0], [0, 0.45, 0.6], true) +
      '<animateTransform attributeName="transform" type="translate" values="0,0;0,0;0,' + (DH - 4) + ';0,' + (DH - 4) + '" keyTimes="0;0.45;0.6;1" dur="' + CICLO + '" repeatCount="indefinite"/>' +
      '<line x1="' + DA + '" x2="' + (DA + DW) + '" y1="' + (DY + 2) + '" y2="' + (DY + 2) + '" stroke="' + T + '" stroke-width="1" ' + brillo + '/>' +
      '<line x1="' + DB + '" x2="' + (DB + DW) + '" y1="' + (DY + 2) + '" y2="' + (DY + 2) + '" stroke="' + T + '" stroke-width="1" ' + brillo + '/></g>';

    // medidor de similitud contra el umbral
    var X0 = 310, WM = 196, umbral = X0 + WM * 0.6;
    var medidor = '' +
      dgText(X0, 146, 'similitud') +
      dgText(umbral + 4, 146, 'umbral', 'font-size="8" fill="' + R + '" opacity="0.8"') +
      '<rect x="' + X0 + '" y="154" width="' + WM + '" height="10" fill="#0a1622" stroke="#1f4b54"/>' +
      '<rect x="' + X0 + '" y="154" width="0" height="10" fill="' + A + '">' +
        an('width', [0, 0, WM * 0.87, WM * 0.87, 0], [0, 0.52, 0.62, 0.95, 1]) +
        an('fill', [A, A, R, R, A], [0, 0.57, 0.6, 0.95, 1]) + '</rect>' +
      '<line x1="' + umbral + '" x2="' + umbral + '" y1="150" y2="168" stroke="' + R + '" stroke-dasharray="3 2"/>' +
      '<g opacity="0">' + an('opacity', [0, 0, 1, 1, 0], [0, 0.62, 0.64, 0.94, 0.97]) +
        dgText(X0, 190, '87 %', 'font-size="16" font-weight="700" fill="' + R + '"') +
        dgText(X0 + 50, 189, 'posible plagio', 'font-size="9" fill="' + R + '"') + '</g>';

    var cuerpo = '' +
      paquete + docs +
      dgArrow(52, 72, 66, A) + cajas + alertaPlagio + dgArrow(436, 462, 66, A) + persona +
      '<line x1="14" x2="506" y1="118" y2="118" stroke="#16384a"/>' +
      '<path d="M300,94 V112 M296,108 L300,113 L304,108" fill="none" stroke="#1f4b54" stroke-width="1.2"/>' +
      doc(DA, [50, 42, 52, 38, 48, 32], [1, 2, 4]) +
      doc(DB, [46, 52, 36, 50, 42, 40], [0, 3, 5]) +
      enlaces + barrido + medidor;
    return dgFrame('4 skills de Claude', 'el docente decide', A,
      'Diagrama animado: cada entrega recorre cuatro skills (preparar, calificar con rúbrica, revisar plagio entre pares y detectar uso de IA). En la etapa de plagio se comparan dos entregas línea a línea, la similitud llega al 87 % y supera el umbral, y la alerta llega al docente, que toma la decisión.', cuerpo);
  }

  var DIAGRAMAS = { ecg: diagramEcg, sanghelios: diagramSanghelios, siis: diagramSiis, plagia: diagramPlagia };
  function projectDiagram(p) { return DIAGRAMAS[p.key] ? DIAGRAMAS[p.key](p) : ''; }

  function svgIco(d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  var ICO_PREV = svgIco('M15 5l-7 7 7 7');
  var ICO_NEXT = svgIco('M9 5l7 7-7 7');
  var ICO_FULL = svgIco('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5');
  var ICO_CLOSE = svgIco('M6 6l12 12M18 6L6 18');

  function openLightbox(srcs, alts, start, onClose, accent) {
    var cur = start;
    var box = document.createElement('div');
    box.className = 'pjlb';
    if (accent) box.style.setProperty('--acento', accent);
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<img alt="">' +
      '<button type="button" class="pjlb-btn prev" aria-label="Anterior">' + ICO_PREV + '</button>' +
      '<button type="button" class="pjlb-btn next" aria-label="Siguiente">' + ICO_NEXT + '</button>' +
      '<button type="button" class="pjlb-btn close" aria-label="Cerrar">' + ICO_CLOSE + '</button>' +
      '<div class="pjlb-count"></div>';
    var img = box.querySelector('img'), prev = box.querySelector('.prev'), next = box.querySelector('.next');
    var count = box.querySelector('.pjlb-count');
    function show(i) {
      cur = Math.max(0, Math.min(srcs.length - 1, i));
      img.src = srcs[cur]; img.alt = alts[cur];
      prev.disabled = cur <= 0; next.disabled = cur >= srcs.length - 1;
      count.textContent = (cur + 1) + ' / ' + srcs.length;
    }
    function close() {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      box.remove();
      if (onClose) onClose(cur);
    }
    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'ArrowLeft') show(cur - 1);
    }
    prev.addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); });
    next.addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); });
    box.querySelector('.close').addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    });
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    document.body.appendChild(box);
    show(start);
    box.querySelector('.close').focus();
  }

  function projectPanel(p) {
    var slides = p.carousel || [];
    var carrusel = slides.length
      ? '<div class="pjcar" style="--acento:' + p.accent + ';">' +
          '<div class="pjcar-track" tabindex="0" aria-label="Carrusel de ' + esc(p.name) + '">' +
            slides.map(function (src, i) {
              return '<img src="../' + esc(src) + '" alt="' + esc(p.name) + ', diapositiva ' + (i + 1) + ' de ' + slides.length +
                '" loading="' + (i === 0 ? 'eager' : 'lazy') + '" width="1080" height="1350">';
            }).join('') +
          '</div>' +
          '<button type="button" class="pjcar-btn prev" aria-label="Anterior">' + ICO_PREV + '</button>' +
          '<button type="button" class="pjcar-btn next" aria-label="Siguiente">' + ICO_NEXT + '</button>' +
          '<button type="button" class="pjcar-btn full" aria-label="Ver en pantalla completa">' + ICO_FULL + '</button>' +
          (slides.length > 1 ? '<div class="pjcar-dots" aria-hidden="true">' + slides.map(function () { return '<span></span>'; }).join('') + '</div>' : '') +
        '</div>'
      : '';

    var enlaces = (p.links || []).map(function (l) {
      return '<a class="pjact' + (l.primary ? ' primary' : '') + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
        '<span class="pjact-ico">' + linkIcon(l.text) + '</span>' +
        '<span class="pjact-txt">' + esc(l.text) + '</span>' +
        '<span class="pjact-arrow">&#8599;</span></a>';
    }).join('');

    var autores = (p.authors || []).length
      ? '<div class="pjteam">' +
          '<div class="pjlabel">equipo</div>' +
          '<div class="pjteam-list">' + p.authors.map(function (a) {
            return '<span class="pjmember">' + esc(a) + '</span>';
          }).join('') + '</div>' +
        '</div>'
      : '';

    var diagrama = projectDiagram(p);

    var info = '' +
      '<div class="pjinfo">' +
        '<div style="margin-bottom:14px;">' + projectBrand(p, 'clamp(30px,5vw,44px)') + '</div>' +
        '<p class="pjsummary">' + esc(p.summary || p.title) + '</p>' +
        diagrama +
        '<div class="pjfoot">' +
          autores +
          (enlaces ? '<div class="pjactions">' + enlaces + '</div>' : '') +
        '</div>' +
      '</div>';

    return '' +
    '<article id="proyecto-' + esc(p.key) + '" class="pjcard" style="--acento:' + p.accent + '; scroll-margin-top:76px; background:#070f18; ' +
      'border:2px solid #173241; border-top:4px solid ' + p.accent + ';">' +
      '<div class="' + (carrusel ? 'pjsimple' : '') + '" style="padding:26px;">' + info + carrusel + '</div>' +
    '</article>';
  }

  function renderProjects() {
    var mount = $('projectsMount');
    if (!mount) return;
    if (!projects.length) {
      mount.innerHTML = '<div style="font-family:\'JetBrains Mono\',monospace; font-size:15px; color:#5c7a86; ' +
        'border:2px dashed #173241; padding:26px 20px;">aperture@lab:~$ ls ./proyectos/ &rarr; todavía no hay nada por aquí.</div>';
      return;
    }
    mount.innerHTML = '<div style="display:flex; flex-direction:column; gap:26px;">' +
      projects.map(projectPanel).join('') + '</div>';
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // congela las animaciones SMIL en el momento en que el flujo está completo
      Array.prototype.forEach.call(mount.querySelectorAll('.pjdiagram svg'), function (s) {
        if (s.pauseAnimations) { s.pauseAnimations(); s.setCurrentTime(7); }
      });
    }
    initCarousels(mount);
  }

  function initCarousels(root) {
    Array.prototype.forEach.call(root.querySelectorAll('.pjcar'), function (car) {
      var track = car.querySelector('.pjcar-track');
      var prev = car.querySelector('.prev'), next = car.querySelector('.next');
      var full = car.querySelector('.full');
      var dots = car.querySelectorAll('.pjcar-dots span');
      var imgs = Array.prototype.slice.call(track.children);
      var total = imgs.length;
      var cur = 0;
      function index() { return Math.round(track.scrollLeft / track.clientWidth); }
      function show(i) {
        cur = i;
        prev.disabled = i <= 0;
        next.disabled = i >= total - 1;
        Array.prototype.forEach.call(dots, function (d, k) { d.classList.toggle('on', k === i); });
      }
      function openFull(i) {
        openLightbox(imgs.map(function (im) { return im.currentSrc || im.src; }),
          imgs.map(function (im) { return im.alt; }), i, function (last) {
            show(last);
            track.scrollTo({ left: last * track.clientWidth });
            full.focus();
          }, getComputedStyle(car).getPropertyValue('--acento').trim());
      }
      full.addEventListener('click', function () { openFull(cur); });
      imgs.forEach(function (im, k) { im.addEventListener('click', function () { openFull(k); }); });
      function update() { show(index()); }
      function go(d) {
        var i = Math.max(0, Math.min(total - 1, cur + d));
        show(i);
        track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
      }
      prev.addEventListener('click', function () { go(-1); });
      next.addEventListener('click', function () { go(1); });
      track.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      });
      var t;
      track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(update, 60); });
      update();
    });
  }

  function initNav() {
    var open = false;
    var tabs = $('navtabs'), toggle = $('mobtoggle');
    if (!tabs || !toggle) return;
    toggle.addEventListener('click', function () {
      open = !open;
      tabs.classList.toggle('open', open);
      toggle.innerHTML = open ? '[ x ]' : '[ &#8801; ]';
    });
  }

  function startMatrix() {
    var c = $('matrixRain');
    if (!c) return;
    var ctx = c.getContext('2d');
    var fs = 15, drops = [];
    function resize() {
      c.width = window.innerWidth; c.height = window.innerHeight;
      var cols = Math.floor(c.width / fs);
      drops = Array(cols).fill(0).map(function () { return Math.floor(Math.random() * -40); });
    }
    resize();
    window.addEventListener('resize', resize);
    var chars = '01<>{}[]()/\\=;:#$+*!?abcdef01'.split('');
    function draw() {
      ctx.fillStyle = 'rgba(5,10,14,0.09)';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.font = fs + 'px monospace';
      for (var i = 0; i < drops.length; i++) {
        var t = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = Math.random() < 0.025 ? '#cfe8ec' : '#1f8fa0';
        ctx.fillText(t, i * fs, drops[i] * fs);
        if (drops[i] * fs > c.height && Math.random() > 0.972) drops[i] = 0;
        drops[i]++;
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  function init() {
    applyPage();
    renderProjects();
    initNav();
    if (window.location.hash.length > 1) {
      var destino = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (destino) setTimeout(function () { destino.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
    }
    startMatrix();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
