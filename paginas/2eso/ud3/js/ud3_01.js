// UD3_01 — Modelo de bolas + laboratorio Tyndall, escala de tamaños y árbol
// v6: fusión de js/ud3_01.js (modelo de bolas) y js/ud3_02.js (Tyndall, escala, árbol).
// Las versiones v5 están en js/archivo/.

/* UD3_01 — Modelo de bolas.
   Colores de los modelos: azul oscuro, gris claro, naranja, negro, rojo, verde.
   Las bolas se dibujan con relleno plano del color, sin brillo ni sombreado 3D,
   para que el modelo se lea bien sobre fondo blanco.
   Recuentos: A mezcla de dos simples atómicas;
   B pura simple atómica en red cristalina; C mezcla de una simple
   atómica (azul, suelta) y una simple molecular (gris, en parejas);
   D mezcla de tres compuestos moleculares (el tercer compuesto es
   verde+gris, en molécula); E pura simple molecular (parejas azules);
   F pura compuesta molecular (1 roja + 2 grises por molécula).
   Ejemplos de sustancias simples/compuestas: cristal simple,
   8 bolas naranja en 2 filas de 4; molécula simple, 2 bolas rojas
   en pareja; red iónica, 8 bolas en 2 filas de 4 alternando verde y
   gris; molécula compuesta, 1 bola roja grande + 2 bolitas blancas
   (tipo H2O). Los modelos A-F mantienen sus propios colores
   (son la actividad de clasificación, no estos ejemplos).
*/
(function () {
    'use strict';
    var COL = {
        azul: '#1d4ed8', gris: '#94a3b8', grisClaro: '#cbd5e1',
        naranja: '#f97316', negro: '#1f2937', rojo: '#dc2626', verde: '#16a34a'
    };
    function mulberry32(a) {
        return function () {
            a |= 0; a = (a + 0x6D2B79F5) | 0;
            var t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    // Relleno plano: cada bola usa su color sólido, sin gradientes ni brillo.
    function bola(x, y, r, c) {
        // v4: las bolas claras (#f8fafc blancas de H2O y #cbd5e1 gris claro)
        // casi no se ven sobre fondo blanco con el contorno tenue genérico;
        // llevan el contorno #94a3b8 a opacidad completa, como la versión
        // estática de ud3_01.html. Las demás mantienen el contorno tenue.
        var claro = (c === '#f8fafc' || c === '#cbd5e1');
        var stroke = claro ? '#94a3b8' : '#0f172a';
        var op = claro ? '1' : '0.18';
        var w = claro ? '1.5' : '1';
        return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + stroke + '" stroke-opacity="' + op + '" stroke-width="' + w + '"/>';
    }
    function svgDe(balls, w, h) {
        var s = '<svg class="ud3-bolas-svg" viewBox="0 0 ' + (w || 260) + ' ' + (h || 160) + '" style="width:100%;max-width:280px;height:auto;display:block;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;" role="img" aria-label="Modelo de bolas">';
        balls.forEach(function (b) { s += bola(b.x, b.y, b.r, b.c); });
        return s + '</svg>';
    }
    function dispersas(n, color, r, seed, w, h, existentes) {
        var rnd = mulberry32(seed), out = [], tries = 0;
        var ocupadas = existentes ? existentes.slice() : [];
        while (out.length < n && tries < 500) {
            tries++;
            var x = 20 + rnd() * (w - 40), y = 18 + rnd() * (h - 36), ok = true;
            for (var i = 0; i < ocupadas.length; i++) {
                var dx = ocupadas[i].x - x, dy = ocupadas[i].y - y;
                if (dx * dx + dy * dy < (r + ocupadas[i].r + 4) * (r + ocupadas[i].r + 4)) { ok = false; break; }
            }
            if (ok) { var nb = { x: Math.round(x), y: Math.round(y), r: r, c: color }; out.push(nb); ocupadas.push(nb); }
        }
        return out;
    }
    function parejas(n, color, r, seed, w, h, existentes) {
        var rnd = mulberry32(seed), out = [], tries = 0;
        var ocupadas = existentes ? existentes.slice() : [];
        while (out.length < n * 2 && tries < 500) {
            tries++;
            var cx = 30 + rnd() * (w - 60), cy = 25 + rnd() * (h - 50), ang = rnd() * Math.PI;
            var dx = Math.cos(ang) * r * 0.95, dy = Math.sin(ang) * r * 0.95;
            var p1 = { x: Math.round(cx - dx), y: Math.round(cy - dy), r: r, c: color };
            var p2 = { x: Math.round(cx + dx), y: Math.round(cy + dy), r: r, c: color };
            var ok = true;
            [p1, p2].forEach(function (p) {
                ocupadas.forEach(function (q) {
                    var ddx = q.x - p.x, ddy = q.y - p.y;
                    if (ddx * ddx + ddy * ddy < (p.r + q.r + 6) * (p.r + q.r + 6)) ok = false;
                });
            });
            if (ok) { out.push(p1); out.push(p2); ocupadas.push(p1); ocupadas.push(p2); }
        }
        return out;
    }
    function rejilla(color, r, filas, cols, x0, y0, dx, dy) {
        var out = [];
        for (var f = 0; f < filas; f++) {
            var n = (f % 2 === 0) ? cols : cols - 1;
            for (var i = 0; i < n; i++) {
                out.push({ x: x0 + i * dx + (f % 2 === 0 ? 0 : dx / 2), y: y0 + f * dy, r: r, c: color });
            }
        }
        return out;
    }
    function molecula(cx, cy, partes) {
        // partes: [{dx,dy,r,c}]
        return partes.map(function (p) { return { x: cx + p.dx, y: cy + p.dy, r: p.r, c: p.c }; });
    }
    var MODELOS = {
        A: { titulo: 'Modelo A', balls: (function () { var a = dispersas(12, COL.azul, 14, 11, 260, 160); return a.concat(dispersas(8, COL.gris, 10, 23, 260, 160, a)); })(),
             correcta: 'mezcla', explicacion: 'Mezcla de dos sustancias simples, ambas atómicas: hay bolas azules sueltas y bolas grises sueltas, sin unirse en moléculas y sin orden. Dos clases de átomos sueltos = dos sustancias simples mezcladas.' },
        B: { titulo: 'Modelo B', balls: rejilla(COL.gris, 11, 5, 5, 30, 25, 48, 28).slice(0, 22),
             correcta: 'simple', explicacion: 'Sustancia pura simple, atómica y en red cristalina: todas las bolas son iguales (grises) y están ordenadas en una retícula, como los átomos de cobre en su cristal. Una sola clase de átomos = un solo elemento.' },
        C: { titulo: 'Modelo C', balls: (function () { var a = dispersas(10, COL.azul, 14, 37, 260, 160); return a.concat(parejas(4, COL.gris, 10, 41, 260, 160, a)); })(),
             correcta: 'mezcla', explicacion: 'Mezcla de dos sustancias simples: bolas azules sueltas (átomos de un elemento) y bolas grises unidas en parejas (moléculas de otro elemento). Dos sustancias simples juntas, sin unirse químicamente entre sí.' },
        D: { titulo: 'Modelo D', balls: (function () {
                var out = [];
                // Compuesto 1: naranja grande + gris diminuta (3 moléculas)
                [[55, 40], [150, 35], [105, 120]].forEach(function (c) {
                    out = out.concat(molecula(c[0], c[1], [{ dx: 0, dy: 0, r: 14, c: COL.naranja }, { dx: 15, dy: -8, r: 7, c: COL.gris }]));
                });
                // Compuesto 2: negra + 2 rojas (3 moléculas)
                [[210, 45], [55, 125], [205, 125]].forEach(function (c) {
                    out = out.concat(molecula(c[0], c[1], [{ dx: 0, dy: 0, r: 10, c: COL.negro }, { dx: -13, dy: 8, r: 11, c: COL.rojo }, { dx: 13, dy: 8, r: 11, c: COL.rojo }]));
                });
                // Compuesto 3: verde + gris (3 moléculas) — resuelve la ambigüedad del original
                [[150, 85], [95, 75], [215, 90]].forEach(function (c) {
                    out = out.concat(molecula(c[0], c[1], [{ dx: 0, dy: 0, r: 13, c: COL.verde }, { dx: 14, dy: 6, r: 10, c: COL.grisClaro }]));
                });
                return out;
            })(),
            correcta: 'mezcla', explicacion: 'Mezcla de tres compuestos moleculares: se distinguen tres tipos de moléculas, cada una con átomos de colores distintos unidos entre sí (naranja+gris, negra+2 rojas y verde+gris). Varias sustancias puras compuestas juntas = mezcla. El tercer compuesto está completo, en molécula.' },
        E: { titulo: 'Modelo E', balls: parejas(5, COL.azul, 13, 53, 260, 160),
             correcta: 'simple', explicacion: 'Sustancia pura simple, molecular: todas las bolas son azules y están unidas en parejas iguales (moléculas diatómicas, como el O\u2082). Una sola clase de átomos = un elemento, aunque forme moléculas.' },
        F: { titulo: 'Modelo F', balls: (function () {
                var out = [];
                [[50, 45], [130, 35], [210, 45], [75, 115], [160, 115], [225, 115]].forEach(function (c) {
                    out = out.concat(molecula(c[0], c[1], [{ dx: 0, dy: 0, r: 11, c: COL.rojo }, { dx: -14, dy: 8, r: 10, c: COL.grisClaro }, { dx: 14, dy: 8, r: 10, c: COL.grisClaro }]));
                });
                return out;
            })(),
            correcta: 'compuesto', explicacion: 'Sustancia pura compuesta, molecular: todas las moléculas son idénticas y cada una está formada por átomos de dos clases (1 roja central + 2 grises, como el H\u2082O). Dos o más clases de átomos unidos en proporción fija = compuesto.' }
    };
    var OPCIONES = [
        { valor: 'simple', texto: 'Sustancia pura simple (elemento)' },
        { valor: 'compuesto', texto: 'Sustancia pura compuesta' },
        { valor: 'mezcla', texto: 'Mezcla' }
    ];

    /* --- Explorador: tipo x vista --- */
    var EXPLORADOR = {
        elemento: {
            moleculas: { titulo: 'Elemento en forma de moléculas: oxígeno (O\u2082)', desc: 'Todas las moléculas son iguales: parejas de dos bolas ROJAS unidas (moléculas diatómicas). Es una sustancia pura simple, aunque sus átomos formen moléculas.', balls: parejas(5, COL.rojo, 13, 71, 300, 170) },
            cristal: { titulo: 'Elemento en forma de cristal: cobre (Cu)', desc: 'Átomos iguales NARANJA, 8 bolas en 2 filas de 4, juntas y ordenadas. Es una sustancia pura simple: una sola clase de átomos, aunque estén ordenados en cristal.', balls: (function () { var o = []; for (var f = 0; f < 2; f++) for (var i = 0; i < 4; i++) o.push({ x: 45 + i * 70, y: 55 + f * 60, r: 24, c: COL.naranja }); return o; })() }
        },
        compuesto: {
            moleculas: { titulo: 'Compuesto en forma de moléculas: agua (H\u2082O)', desc: 'Todas las moléculas son iguales: 1 bola ROJA central grande + 2 bolitas BLANCAS pegadas. Dos clases de átomos unidas en proporción fija = compuesto.', balls: (function () { var o = []; [[55, 45], [140, 35], [225, 45], [85, 125], [175, 125], [255, 115]].forEach(function (c) { o = o.concat(molecula(c[0], c[1], [{ dx: 0, dy: 0, r: 12, c: COL.rojo }, { dx: -15, dy: 9, r: 10, c: '#f8fafc' }, { dx: 15, dy: 9, r: 10, c: '#f8fafc' }])); }); return o; })() },
            cristal: { titulo: 'Compuesto en forma de red iónica: sal (NaCl)', desc: 'Dos clases de átomos alternados en una red ordenada: 8 bolas en 2 filas de 4 — arriba verde-gris-verde-gris y abajo gris-verde-gris-verde. No hay moléculas aisladas: toda la red es el cristal. Sigue siendo un compuesto: proporción fija 1:1.', balls: (function () { var o = []; var cols = [[COL.verde, COL.gris, COL.verde, COL.gris], [COL.gris, COL.verde, COL.gris, COL.verde]]; for (var f = 0; f < 2; f++) for (var i = 0; i < 4; i++) o.push({ x: 45 + i * 70, y: 55 + f * 60, r: 24, c: cols[f][i] }); return o; })() }
        },
        homogenea: {
            moleculas: { titulo: 'Mezcla homogénea (moléculas): aire', desc: 'Moléculas de dos sustancias simples (parejas azules y parejas grises) repartidas por igual por todo el recipiente: no se distinguen zonas. Es una mezcla, aunque a simple vista parezca una sola sustancia.', balls: parejas(3, COL.azul, 12, 83, 300, 170).concat(parejas(3, COL.gris, 10, 97, 300, 170)) },
            cristal: { titulo: 'Mezcla homogénea en red: una aleación (bronce)', desc: 'Átomos de dos metales (grises mayoritarios y azules) repartidos por igual dentro de la misma red cristalina. Es una mezcla homogénea sólida: una aleación.', balls: (function () { var g = rejilla(COL.gris, 11, 5, 6, 35, 28, 46, 28); [3, 8, 14, 19, 24].forEach(function (i) { if (g[i]) g[i].c = COL.azul; }); return g; })() }
        },
        heterogenea: {
            moleculas: { titulo: 'Mezcla heterogénea (moléculas): agua + aceite', desc: 'Las moléculas de cada sustancia quedan agrupadas en zonas distintas: a la izquierda las parejas azules y a la derecha las moléculas rojas+grises. Se distinguen las partes.', balls: (function () { var o = []; [[45, 50], [45, 110], [105, 80]].forEach(function (c) { o = o.concat(molecula(c[0], c[1], [{ dx: -9, dy: 0, r: 12, c: COL.azul }, { dx: 9, dy: 0, r: 12, c: COL.azul }])); }); [[200, 50], [200, 115], [255, 82]].forEach(function (c) { o = o.concat(molecula(c[0], c[1], [{ dx: 0, dy: 0, r: 11, c: COL.rojo }, { dx: -14, dy: 8, r: 10, c: COL.grisClaro }, { dx: 14, dy: 8, r: 10, c: COL.grisClaro }])); }); return o; })() },
            cristal: { titulo: 'Mezcla heterogénea en cristal: granito', desc: 'Dos cristales distintos pegados, cada uno con su propio color y su propia red: se distinguen a simple vista las zonas de cada mineral.', balls: (function () { var o = []; for (var f = 0; f < 5; f++) for (var i = 0; i < 3; i++) o.push({ x: 35 + i * 40, y: 28 + f * 28, r: 11, c: COL.gris }); for (var f2 = 0; f2 < 5; f2++) for (var i2 = 0; i2 < 3; i2++) o.push({ x: 185 + i2 * 40, y: 28 + f2 * 28, r: 11, c: COL.naranja }); return o; })() }
        }
    };
    var tipoActual = 'elemento', vistaActual = 'moleculas';
    function pintarExplorador() {
        var m = EXPLORADOR[tipoActual][vistaActual];
        var el = document.getElementById('bolas-explorador');
        if (!el) return;
        el.innerHTML = '<p style="font-weight:700;margin-bottom:8px;">' + m.titulo + '</p>' + svgDe(m.balls, 300, 170) + '<p style="margin-top:8px;margin-bottom:0;">' + m.desc + '</p>';
        el.classList.remove('aparece'); void el.offsetWidth; el.classList.add('aparece');
        document.querySelectorAll('#bolas-tipo button').forEach(function (b) { b.classList.toggle('active', b.dataset.tipo === tipoActual); });
        document.querySelectorAll('#bolas-vista button').forEach(function (b) { b.classList.toggle('active', b.dataset.vista === vistaActual); });
    }
    window.elegirBolasTipo = function (t) { tipoActual = t; pintarExplorador(); };
    window.elegirBolasVista = function (v) { vistaActual = v; pintarExplorador(); };

    /* --- Actividad A-F --- */
    function construirAF() {
        var cont = document.getElementById('bolas-af');
        if (!cont) return;
        var html = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;">';
        Object.keys(MODELOS).forEach(function (letra) {
            var m = MODELOS[letra];
            html += '<div class="ud3-bolas-card">'
                + '<p style="font-weight:700;text-align:center;margin:0 0 8px;">' + m.titulo + '</p>'
                + svgDe(m.balls, 260, 160)
                + '<label style="display:block;margin-top:8px;font-size:0.9rem;">Clasificación: <select id="af-' + letra + '" style="padding:5px 8px;border-radius:6px;border:1px solid #cbd5e1;font-family:inherit;max-width:100%;">'
                + '<option value="">Elige…</option>'
                + OPCIONES.map(function (o) { return '<option value="' + o.valor + '">' + o.texto + '</option>'; }).join('')
                + '</select></label>'
                + '<p id="af-exp-' + letra + '" style="font-size:0.9rem;margin:8px 0 0;"></p></div>';
        });
        html += '</div>';
        cont.innerHTML = html;
    }
    window.comprobarBolasAF = function () {
        var aciertos = 0, total = Object.keys(MODELOS).length;
        Object.keys(MODELOS).forEach(function (letra) {
            var sel = document.getElementById('af-' + letra);
            var exp = document.getElementById('af-exp-' + letra);
            if (!sel || !exp) return;
            if (sel.value === MODELOS[letra].correcta) {
                aciertos++;
                exp.innerHTML = '<strong style="color:#16a34a;">✓ Correcto.</strong> ' + MODELOS[letra].explicacion;
            } else {
                exp.innerHTML = '<strong style="color:#dc2626;">✗ Revisa este modelo.</strong> ' + MODELOS[letra].explicacion;
            }
        });
        var r = document.getElementById('resultado-bolas-af');
        if (r) {
            r.textContent = 'Has acertado ' + aciertos + ' de ' + total + ' modelos.';
            r.style.color = aciertos === total ? '#16a34a' : '#b45309';
        }
    };
    window.reiniciarBolasAF = function () {
        construirAF();
        var r = document.getElementById('resultado-bolas-af');
        if (r) r.textContent = '';
    };
    construirAF();
    pintarExplorador();
})();

/* Laboratorio Tyndall, escala de tamaños y esquema dicotómico.
   El laboratorio Tyndall es un interactivo propio: en la disolución
   (agua+sal) el rayo NO se ve y en el coloide (leche) SÍ se ve.
*/
(function () {
    'use strict';

    /* --- Laboratorio Tyndall --- */
    var laserOn = false;
    function vasoSVG(id, tipo) {
        // tipo: 'disolucion' | 'coloide' | 'suspension'
        var liquido = tipo === 'coloide' ? '#f8fafc' : (tipo === 'suspension' ? '#bae6fd' : '#dbeafe');
        var opacidad = tipo === 'coloide' ? '0.95' : '0.55';
        var haz = '';
        if (laserOn) {
            if (tipo === 'disolucion') {
                // Rayo invisible: solo un punto de entrada y otro de salida
                haz = '<circle cx="28" cy="70" r="3.5" fill="#dc2626"/><circle cx="132" cy="70" r="3.5" fill="#dc2626"/>';
            } else if (tipo === 'coloide') {
                haz = '<polygon class="haz" points="10,64 150,56 150,84 10,76" fill="#ef4444" opacity="0.9"/>'
                    + '<line x1="10" y1="70" x2="150" y2="70" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>';
            } else {
                haz = '<polygon class="haz" points="10,64 150,56 150,84 10,76" fill="#fca5a5" opacity="0.4"/>'
                    + '<line x1="10" y1="70" x2="150" y2="70" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>'
                    + '<circle cx="60" cy="95" r="3" fill="#92400e"/><circle cx="85" cy="110" r="3" fill="#92400e"/><circle cx="110" cy="100" r="3" fill="#92400e"/>';
            }
        }
        var fondo = '';
        if (tipo === 'suspension') {
            fondo = '<ellipse cx="80" cy="128" rx="48" ry="8" fill="#d97706" opacity="0.8"/>'
                + '<circle cx="55" cy="122" r="4" fill="#92400e"/><circle cx="95" cy="124" r="4" fill="#92400e"/><circle cx="75" cy="120" r="3" fill="#78350f"/>';
        } else if (tipo === 'coloide') {
            fondo = '<circle cx="55" cy="100" r="2.5" fill="#94a3b8"/><circle cx="90" cy="115" r="2.5" fill="#94a3b8"/><circle cx="115" cy="95" r="2.5" fill="#94a3b8"/><circle cx="70" cy="120" r="2" fill="#94a3b8"/>';
        }
        return '<svg viewBox="0 0 160 150" style="width:100%;max-width:180px;height:auto;display:block;margin:0 auto;" role="img" aria-label="Vaso con láser">'
            + '<text x="10" y="18" font-size="11" fill="#dc2626" font-weight="700">LÁSER →</text>'
            + '<path d="M30 35 L130 35 L122 140 L38 140 Z" fill="' + liquido + '" fill-opacity="' + opacidad + '" stroke="#64748b" stroke-width="2"/>'
            + '<line x1="30" y1="35" x2="130" y2="35" stroke="#64748b" stroke-width="2"/>'
            + haz + fondo + '</svg>';
    }
    var VASOS = [
        { id: 'disolucion', nombre: 'Vaso 1: agua + sal', subtitulo: '¿Disolución, coloide o suspensión?', correcta: 'disolucion',
          obs: 'Observa: el haz atraviesa el vaso, pero NO se ve desde el lado.',
          desc: 'Es una disolución verdadera: partículas menores de 1 nm. El haz atraviesa el vaso pero NO se ve desde el lado: la luz no se dispersa.' },
        { id: 'coloide', nombre: 'Vaso 2: leche', subtitulo: '¿Disolución, coloide o suspensión?', correcta: 'coloide',
          obs: 'Observa: el haz SÍ se ve desde el lado, como un cono luminoso.',
          desc: 'Es un coloide: partículas de 1 nm a 1 µm. El haz SÍ se ve desde el lado: las partículas dispersan la luz. Es el efecto Tyndall.' },
        { id: 'suspension', nombre: 'Vaso 3: agua + arena', subtitulo: '¿Disolución, coloide o suspensión?', correcta: 'suspension',
          obs: 'Observa: el haz se ve entrecortado y hay un sólido depositado en el fondo.',
          desc: 'Es una suspensión (mezcla heterogénea): partículas grandes, visibles, que sedimentan. El haz se ve entrecortado por las partículas y la arena se deposita en el fondo.' }
    ];
    function pintarTyndall() {
        var cont = document.getElementById('tyndall-vasos');
        if (!cont) return;
        var html = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;">';
        VASOS.forEach(function (v) {
            var acento = v.id === 'disolucion' ? '#2563eb' : (v.id === 'coloide' ? '#16a34a' : '#d97706');
            html += '<div class="ud3-tyndall-card" style="border-left: 5px solid ' + acento + ';">'
                + '<p style="font-weight:700;margin:0 0 2px;">' + v.nombre + '</p>'
                + '<p style="font-size:0.85rem;color:#475569;margin:0 0 8px;">' + v.subtitulo + '</p>'
                + vasoSVG(v.id, v.id)
                + '<p style="font-size:0.9rem;margin:8px 0;">' + (laserOn ? v.obs : 'Enciende el láser y observa si se ve el haz desde el lado.') + '</p>'
                + '<label style="font-size:0.9rem;">¿Qué es? <select id="tyndall-' + v.id + '" style="padding:5px 8px;border-radius:6px;border:1px solid #cbd5e1;font-family:inherit;">'
                + '<option value="">Elige…</option><option value="disolucion">Disolución verdadera</option><option value="coloide">Coloide</option><option value="suspension">Suspensión</option>'
                + '</select></label>'
                + '<p id="tyndall-exp-' + v.id + '" style="font-size:0.9rem;margin:8px 0 0;"></p></div>';
        });
        html += '</div>';
        cont.innerHTML = html;
        var btn = document.getElementById('btn-laser');
        if (btn) btn.textContent = laserOn ? 'Apagar el láser' : 'Encender el láser';
    }
    window.cambiarLaser = function () { laserOn = !laserOn; pintarTyndall(); };
    window.comprobarTyndall = function () {
        if (!laserOn) {
            var r0 = document.getElementById('resultado-tyndall');
            if (r0) { r0.textContent = 'Primero enciende el láser: la prueba consiste en ver si el haz se ve o no.'; r0.style.color = '#b45309'; }
            return;
        }
        var aciertos = 0;
        VASOS.forEach(function (v) {
            var sel = document.getElementById('tyndall-' + v.id);
            var exp = document.getElementById('tyndall-exp-' + v.id);
            if (!sel || !exp) return;
            if (sel.value === v.correcta) { aciertos++; exp.innerHTML = '<strong style="color:#16a34a;">✓ Correcto.</strong> ' + v.desc; }
            else { exp.innerHTML = '<strong style="color:#dc2626;">✗ Revisa este vaso.</strong> ' + v.desc; }
        });
        var r = document.getElementById('resultado-tyndall');
        if (r) {
            r.textContent = 'Has acertado ' + aciertos + ' de ' + VASOS.length + ' vasos.';
            r.style.color = aciertos === VASOS.length ? '#16a34a' : '#b45309';
        }
    };

    /* --- Escala de tamaños --- */
    var ESCALA = [
        { id: 'gruesas', rango: 'Más de 50 µm', titulo: 'Mezclas groseras', desc: 'Partículas visibles a simple vista. Ejemplos: granito, ensalada, agua con arena gruesa. Se separan a simple vista o por tamizado.' },
        { id: 'suspensiones', rango: '0,1 – 50 µm', titulo: 'Suspensiones', desc: 'Partículas que se ven al microscopio y que sedimentan con el tiempo. Ejemplo: agua con arena fina. Se separan por filtración o decantación.' },
        { id: 'coloides', rango: '1 nm – 1 µm', titulo: 'Coloides y emulsiones', desc: 'Partículas demasiado pequeñas para verse a simple vista, pero que dispersan la luz: producen el efecto Tyndall. Ejemplos: leche, mayonesa, niebla, humo, geles. No sedimentan (o lo hacen muy despacio). Los límites entre tramos son orientativos y se solapan: lo que decide es el comportamiento (Tyndall, sedimentación), no un número exacto.' },
        { id: 'disoluciones', rango: 'Menos de 1 nm', titulo: 'Disoluciones', desc: 'Partículas del tamaño de átomos, iones o moléculas. Mezcla homogénea de verdad: no se ven ni con el microscopio óptico, no sedimentan y no dispersan la luz. Las aleaciones también son homogéneas a escala atómica, pero son sólidas y no se separan con las técnicas de esta unidad.' }
    ];
    window.elegirEscala = function (id) {
        var m = null;
        ESCALA.forEach(function (e) { if (e.id === id) m = e; });
        var out = document.getElementById('escala-info');
        if (out && m) {
            out.innerHTML = '<p style="margin-bottom:4px;"><strong>' + m.titulo + ' — ' + m.rango + '</strong></p><p style="margin-bottom:0;">' + m.desc + '</p>';
            out.classList.remove('aparece'); void out.offsetWidth; out.classList.add('aparece');
        }
        document.querySelectorAll('#escala-barra button').forEach(function (b) { b.classList.toggle('active', b.dataset.escala === id); });
    };

    /* --- Esquema dicotómico (preguntas sí/no) --- */
    var ARBOL = {
        inicio: { pregunta: '¿La materia tiene el mismo aspecto en todas sus partes?', opciones: [
            { texto: 'No, se distinguen partes diferentes', siguiente: 'heterogenea' },
            { texto: 'Sí, aspecto homogéneo', siguiente: 'fisicos' } ] },
        fisicos: { pregunta: '¿Se puede separar en otras sustancias por procedimientos físicos (filtrar, evaporar…)?', opciones: [
            { texto: 'Sí', siguiente: 'homogenea' },
            { texto: 'No, no se separa por medios físicos', siguiente: 'quimicos' } ] },
        quimicos: { pregunta: '¿Se puede descomponer en sustancias más simples por procedimientos químicos (electrólisis, descomposición térmica…)?', opciones: [
            { texto: 'Sí', siguiente: 'compuesto' },
            { texto: 'No', siguiente: 'elemento' } ] },
        heterogenea: { resultado: 'Mezcla heterogénea', desc: 'Ejemplo: granito, agua con arena, ensalada. Sus componentes se distinguen y se separan por medios físicos.' },
        homogenea: { resultado: 'Mezcla homogénea (disolución)', desc: 'Ejemplo: agua con sal, aire, vinagre. Aspecto uniforme, pero se separa por medios físicos (evaporación, destilación…). Ojo: coloides y aleaciones parecen homogéneos y no se separan con técnicas sencillas; haz antes la prueba de Tyndall.' },
        compuesto: { resultado: 'Sustancia pura: compuesto', desc: 'Ejemplo: agua (H\u2082O), sal (NaCl). Una sola sustancia, con átomos de dos o más elementos unidos químicamente.' },
        elemento: { resultado: 'Sustancia pura: elemento', desc: 'Ejemplo: oro (Au), oxígeno (O\u2082). Una sola sustancia, con átomos de un solo elemento. No se puede descomponer.' }
    };
    function pintarArbol(nodo) {
        var cont = document.getElementById('arbol-decision');
        if (!cont) return;
        var n = ARBOL[nodo];
        if (n.resultado) {
            cont.innerHTML = '<p class="ud3-arbol-resultado">Resultado: ' + n.resultado + '</p>'
                + '<p style="margin-bottom:10px;">' + n.desc + '</p>'
                + '<button class="gs-selector-btn" onclick="reiniciarArbol()">Empezar de nuevo</button>';
        } else {
            var html = '<p class="ud3-arbol-pregunta">' + n.pregunta + '</p><div class="gs-selector-btns">';
            n.opciones.forEach(function (op) {
                html += '<button class="gs-selector-btn" onclick="irArbol(\'' + op.siguiente + '\')">' + op.texto + '</button>';
            });
            html += '</div><p style="margin-top:10px;margin-bottom:0;"><button class="gs-selector-btn" onclick="reiniciarArbol()">Empezar de nuevo</button></p>';
            cont.innerHTML = html;
        }
    }
    window.irArbol = function (nodo) { pintarArbol(nodo); };
    window.reiniciarArbol = function () { pintarArbol('inicio'); };

    pintarTyndall();
    pintarArbol('inicio');
})();

/* --- Simulador animado de mezclas (v9) ---
   Canvas con requestAnimationFrame: las partículas se mueven y
   rebotan en los bordes. 4 casos: aire y agua+O2 (homogéneas,
   repartidas por igual) y aire+hollín y agua+arena (heterogéneas,
   con grumos de hollín o arena sedimentada). La animación se
   pausa con el botón y también cuando la pestaña no está visible. */
(function () {
    'use strict';
    var canvas = document.getElementById('ud3-sim-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W = 640, H = 360;
    var ROJO = '#dc2626', AZUL = '#0284c7', NEGRO = '#1f2937', ARENA = '#b45309';
    var casoActual = 'aire', pausadoManual = false, pausadoAuto = false;
    var mols = [], grumos = [], granos = [];

    function rnd(a, b) { return a + Math.random() * (b - a); }
    function par(x, y, color, r) {
        return { tipo: 'par', x: x, y: y, vx: rnd(-0.7, 0.7), vy: rnd(-0.7, 0.7),
                 ang: rnd(0, Math.PI), va: rnd(-0.02, 0.02), color: color, r: r };
    }
    function sola(x, y, color, r) {
        return { tipo: 'sola', x: x, y: y, vx: rnd(-0.5, 0.5), vy: rnd(-0.5, 0.5), color: color, r: r };
    }
    function cargarCaso(caso) {
        mols = []; grumos = []; granos = [];
        var i;
        if (caso === 'aire') {
            for (i = 0; i < 6; i++) mols.push(par(rnd(40, W - 40), rnd(40, H - 40), ROJO, 9));
            for (i = 0; i < 20; i++) mols.push(par(rnd(40, W - 40), rnd(40, H - 40), AZUL, 9));
        } else if (caso === 'agua-o2') {
            for (i = 0; i < 16; i++) mols.push(sola(rnd(30, W - 30), rnd(30, H - 30), AZUL, 10));
            for (i = 0; i < 10; i++) mols.push(par(rnd(40, W - 40), rnd(40, H - 40), ROJO, 9));
        } else if (caso === 'aire-hollin') {
            for (i = 0; i < 11; i++) mols.push(par(rnd(40, W - 40), rnd(40, H - 40), ROJO, 9));
            for (i = 0; i < 11; i++) mols.push(par(rnd(40, W - 40), rnd(40, H - 40), AZUL, 9));
            for (i = 0; i < 3; i++) {
                var miembros = [];
                for (var j = 0; j < 8; j++) miembros.push({ dx: rnd(-16, 16), dy: rnd(-14, 14), r: 6 });
                grumos.push({ x: rnd(90, W - 90), y: rnd(70, H - 70), vx: rnd(-0.25, 0.25), vy: rnd(-0.25, 0.25), miembros: miembros });
            }
        } else if (caso === 'agua-arena') {
            for (i = 0; i < 18; i++) mols.push(sola(rnd(30, W - 30), rnd(30, H - 110), AZUL, 10));
            for (i = 0; i < 26; i++) granos.push({ x: rnd(20, W - 20), y: rnd(20, 160), vx: rnd(-0.15, 0.15), vy: rnd(0.4, 1.0), r: 7, asentado: false });
        }
        var exp = document.getElementById('ud3-sim-explicacion');
        if (exp) exp.textContent = EXPLICACIONES[caso];
        document.querySelectorAll('.ud3-sim-btn').forEach(function (b) { b.classList.toggle('active', b.dataset.caso === caso); });
    }
    var EXPLICACIONES = {
        'aire': 'Aire: mezcla homogénea. Las moléculas de nitrógeno (azules, mayoría: unas 78 de cada 100) y de oxígeno (rojas, unas 21 de cada 100) están repartidas por igual por todo el recipiente: no se distinguen zonas. El dibujo no está a escala.',
        'agua-o2': 'Agua + O2: mezcla homogénea. Las moléculas de agua (azules) y de oxígeno (rojas, en parejas) están repartidas por igual: no se distinguen zonas. En la realidad hay poquísimo oxígeno disuelto (por eso los peces necesitan branquias); aquí se exagera para poder verlo.',
        'aire-hollin': 'Aire + hollín: mezcla heterogénea cuando los grumos negros son grandes y se distinguen zonas. Si las partículas fueran muy finas y quedaran flotando sin sedimentar, sería un coloide, como el humo: el tamaño de partícula decide (apartado 1.3).',
        'agua-arena': 'Agua + arena: mezcla heterogénea. La arena (marrón) se deposita en el fondo y el agua queda arriba: se distinguen las dos partes.'
    };
    window.elegirSimMezcla = function (caso) { casoActual = caso; cargarCaso(caso); };
    function actualizarBoton() {
        var b = document.getElementById('ud3-sim-pausa');
        if (b) b.textContent = (pausadoManual || pausadoAuto) ? 'Reanudar la animación' : 'Pausar la animación';
    }
    window.pausarSimMezcla = function () {
        pausadoManual = !pausadoManual;
        if (!pausadoManual) pausadoAuto = false;
        actualizarBoton();
    };
    document.addEventListener('visibilitychange', function () {
        pausadoAuto = document.hidden;
        actualizarBoton();
    });

    function paso() {
        var i, m;
        for (i = 0; i < mols.length; i++) {
            m = mols[i];
            m.x += m.vx; m.y += m.vy;
            if (m.tipo === 'par') m.ang += m.va;
            if (m.x < m.r + 4) { m.x = m.r + 4; m.vx = Math.abs(m.vx); }
            if (m.x > W - m.r - 4) { m.x = W - m.r - 4; m.vx = -Math.abs(m.vx); }
            if (m.y < m.r + 4) { m.y = m.r + 4; m.vy = Math.abs(m.vy); }
            if (m.y > H - m.r - 4) { m.y = H - m.r - 4; m.vy = -Math.abs(m.vy); }
        }
        for (i = 0; i < grumos.length; i++) {
            var g = grumos[i];
            g.x += g.vx; g.y += g.vy;
            if (g.x < 30) { g.x = 30; g.vx = Math.abs(g.vx); }
            if (g.x > W - 30) { g.x = W - 30; g.vx = -Math.abs(g.vx); }
            if (g.y < 30) { g.y = 30; g.vy = Math.abs(g.vy); }
            if (g.y > H - 30) { g.y = H - 30; g.vy = -Math.abs(g.vy); }
        }
        for (i = 0; i < granos.length; i++) {
            var gr = granos[i];
            if (gr.asentado) continue;
            gr.vy = Math.min(gr.vy + 0.02, 1.2);
            gr.x += gr.vx; gr.y += gr.vy;
            if (gr.x < gr.r + 2) { gr.x = gr.r + 2; gr.vx = Math.abs(gr.vx); }
            if (gr.x > W - gr.r - 2) { gr.x = W - gr.r - 2; gr.vx = -Math.abs(gr.vx); }
            if (gr.y > H - gr.r - 2) { gr.y = H - gr.r - 2; gr.asentado = true; }
        }
    }
    function dibujar() {
        ctx.clearRect(0, 0, W, H);
        var i, m;
        for (i = 0; i < mols.length; i++) {
            m = mols[i];
            ctx.fillStyle = m.color;
            if (m.tipo === 'par') {
                var dx = Math.cos(m.ang) * m.r * 0.95, dy = Math.sin(m.ang) * m.r * 0.95;
                ctx.beginPath(); ctx.arc(m.x - dx, m.y - dy, m.r, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(m.x + dx, m.y + dy, m.r, 0, Math.PI * 2); ctx.fill();
            } else {
                ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
            }
        }
        for (i = 0; i < grumos.length; i++) {
            var g = grumos[i];
            ctx.fillStyle = NEGRO;
            g.miembros.forEach(function (p) {
                ctx.beginPath(); ctx.arc(g.x + p.dx, g.y + p.dy, p.r, 0, Math.PI * 2); ctx.fill();
            });
        }
        for (i = 0; i < granos.length; i++) {
            var gr2 = granos[i];
            ctx.fillStyle = ARENA;
            ctx.beginPath(); ctx.arc(gr2.x, gr2.y, gr2.r, 0, Math.PI * 2); ctx.fill();
        }
    }
    function bucle() {
        if (!pausadoManual && !pausadoAuto) { paso(); dibujar(); }
        requestAnimationFrame(bucle);
    }
    cargarCaso(casoActual);
    dibujar();
    requestAnimationFrame(bucle);
})();
