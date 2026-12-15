/* UD3_01 — Modelo de bolas (Genially, diap. 4, ventana de la actividad)
   Colores del Genially: azul oscuro, gris claro, naranja, negro, rojo, verde.
   Las bolas se dibujan con relleno plano del color, sin brillo ni sombreado 3D,
   para que el modelo se lea bien sobre fondo blanco.
   Recuentos aproximados del original (±1-2 en A-D; E y F claros).
   Solución visual (priorizada): A mezcla de dos simples atómicas;
   B pura simple atómica en red cristalina; C mezcla de una simple
   atómica (azul, suelta) y una simple molecular (gris, en parejas);
   D mezcla de tres compuestos moleculares (RESUELTA: sin las 5 bolas
   verdes aisladas del dibujo original, que no encajaban con la
   solución; aquí el tercer compuesto es verde+gris, en molécula);
   E pura simple molecular (parejas azules); F pura compuesta
   molecular (1 roja + 2 grises por molécula).
   Discrepancia anotada: una extracción de texto anterior daba C como
   mezcla de dos simples moleculares y D como mezcla de una simple
   atómica con dos compuestos moleculares; se sigue la revisión visual.
   VENTANA EMERGENTE (diap. 4, "Sustancias Simples vs. Compuestas",
   captura del autor): sus colores tienen PRIORIDAD para los ejemplos
   de sustancias simples/compuestas del explorador — cristal simple:
   8 bolas naranja en 2 filas de 4; molécula simple: 2 bolas rojas
   en pareja; red iónica: 8 bolas en 2 filas de 4 alternando verde y
   gris (arriba verde-gris-verde-gris, abajo gris-verde-gris-verde);
   molécula compuesta: 1 bola roja grande + 2 bolitas blancas
   (tipo H2O). Los modelos A-F mantienen SUS colores ya descritos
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
            correcta: 'mezcla', explicacion: 'Mezcla de tres compuestos moleculares: se distinguen tres tipos de moléculas, cada una con átomos de colores distintos unidos entre sí (naranja+gris, negra+2 rojas y verde+gris). Varias sustancias puras compuestas juntas = mezcla. Nota: en el Genially original aparecían además unas bolas verdes aisladas que no encajaban con la solución; aquí el tercer compuesto está completo, en molécula.' },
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
            moleculas: { titulo: 'Elemento en forma de moléculas: oxígeno (O\u2082)', desc: 'Todas las moléculas son iguales: parejas de dos bolas ROJAS unidas (moléculas diatómicas), como en la ventana emergente del Genially. Es una sustancia pura simple, aunque sus átomos formen moléculas.', balls: parejas(5, COL.rojo, 13, 71, 300, 170) },
            cristal: { titulo: 'Elemento en forma de cristal: cobre (Cu)', desc: 'Átomos iguales NARANJA, 8 bolas en 2 filas de 4, juntas y ordenadas, como en la ventana emergente del Genially. Es una sustancia pura simple: una sola clase de átomos, aunque estén ordenados en cristal.', balls: (function () { var o = []; for (var f = 0; f < 2; f++) for (var i = 0; i < 4; i++) o.push({ x: 45 + i * 70, y: 55 + f * 60, r: 24, c: COL.naranja }); return o; })() }
        },
        compuesto: {
            moleculas: { titulo: 'Compuesto en forma de moléculas: agua (H\u2082O)', desc: 'Todas las moléculas son iguales: 1 bola ROJA central grande + 2 bolitas BLANCAS pegadas, como en la ventana emergente del Genially. Dos clases de átomos unidas en proporción fija = compuesto.', balls: (function () { var o = []; [[55, 45], [140, 35], [225, 45], [85, 125], [175, 125], [255, 115]].forEach(function (c) { o = o.concat(molecula(c[0], c[1], [{ dx: 0, dy: 0, r: 12, c: COL.rojo }, { dx: -15, dy: 9, r: 10, c: '#f8fafc' }, { dx: 15, dy: 9, r: 10, c: '#f8fafc' }])); }); return o; })() },
            cristal: { titulo: 'Compuesto en forma de red iónica: sal (NaCl)', desc: 'Dos clases de átomos alternados en una red ordenada: 8 bolas en 2 filas de 4 — arriba verde-gris-verde-gris y abajo gris-verde-gris-verde — como en la ventana emergente del Genially. No hay moléculas aisladas: toda la red es el cristal. Sigue siendo un compuesto: proporción fija 1:1.', balls: (function () { var o = []; var cols = [[COL.verde, COL.gris, COL.verde, COL.gris], [COL.gris, COL.verde, COL.gris, COL.verde]]; for (var f = 0; f < 2; f++) for (var i = 0; i < 4; i++) o.push({ x: 45 + i * 70, y: 55 + f * 60, r: 24, c: cols[f][i] }); return o; })() }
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
