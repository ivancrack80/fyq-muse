/* UD3_02 — Laboratorio Tyndall, escala de tamaños y árbol de decisión.
   Nota importante: en el Genially del autor NO hay ninguna imagen de
   vasos con láser. Solo hay texto: en la mezcla homogénea (agua+sal)
   el rayo NO se ve, y en la heterogénea (agua+leche) SÍ se ve, más
   una línea "Producen Efecto Tyndall" en el panel de coloides.
   El laboratorio de abajo es, por tanto, un interactivo NUEVO, no
   una copia de una imagen del Genially.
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
        { id: 'disolucion', nombre: 'Agua + sal', subtitulo: 'Disolución verdadera', correcta: 'disolucion',
          desc: 'Partículas menores de 1 nm. El haz atraviesa el vaso pero NO se ve desde el lado: la luz no se dispersa.' },
        { id: 'coloide', nombre: 'Leche', subtitulo: 'Coloide', correcta: 'coloide',
          desc: 'Partículas de 1 nm a 1 µm. El haz SÍ se ve desde el lado: las partículas dispersan la luz. Es el efecto Tyndall.' },
        { id: 'suspension', nombre: 'Agua + arena', subtitulo: 'Suspensión', correcta: 'suspension',
          desc: 'Partículas mayores de 0,1 µm, visibles, que sedimentan. El haz se ve entrecortado por las partículas y la arena se deposita en el fondo.' }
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
                + '<p style="font-size:0.9rem;margin:8px 0;">' + (laserOn ? v.desc : 'Enciende el láser y observa si se ve el haz desde el lado.') + '</p>'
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

    /* --- Escala de tamaños (Genially diap. 5) --- */
    var ESCALA = [
        { id: 'gruesas', rango: 'Más de 50 µm', titulo: 'Mezclas groseras', desc: 'Partículas visibles a simple vista. Ejemplos: granito, ensalada, agua con arena gruesa. Se separan a simple vista o por tamizado.' },
        { id: 'suspensiones', rango: '0,1 – 50 µm', titulo: 'Suspensiones', desc: 'Partículas que se ven al microscopio y que sedimentan con el tiempo. Ejemplo: agua con arena fina. Se separan por filtración o decantación.' },
        { id: 'coloides', rango: '1 nm – 1 µm', titulo: 'Coloides y emulsiones', desc: 'Partículas demasiado pequeñas para verse, pero que dispersan la luz: producen el efecto Tyndall. Ejemplos: leche, mayonesa, niebla, humo, geles. No sedimentan.' },
        { id: 'disoluciones', rango: 'Menos de 1 nm', titulo: 'Disoluciones y aleaciones', desc: 'Partículas del tamaño de átomos o moléculas. Mezcla homogénea de verdad: no se ven ni con microscopio, no sedimentan y no dispersan la luz.' }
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

    /* --- Árbol de decisión (Genially diap. 13) --- */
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
        homogenea: { resultado: 'Mezcla homogénea (disolución)', desc: 'Ejemplo: agua con sal, aire, vinagre. Aspecto uniforme, pero se separa por medios físicos (evaporación, destilación…).' },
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
