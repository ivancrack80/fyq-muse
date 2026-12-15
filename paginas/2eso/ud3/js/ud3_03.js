/* UD3_03 — Simulador de técnicas de separación.
   Incluye tamizado/cribado y extracción con
   disolventes (mezclas) y una subsección de separación de compuestos
   (electrólisis y descomposición térmica), que son PROCESOS QUÍMICOS,
   no técnicas físicas de separación de mezclas.
   v5: cada caso indica su bloque (A heterogénea / B homogénea).
*/
(function () {
    'use strict';
    var casos = [
        { nombre: 'Agua con arena', correcta: 'Filtración', grupo: 'A · Mezcla heterogénea' },
        { nombre: 'Agua con aceite', correcta: 'Decantación', grupo: 'A · Mezcla heterogénea' },
        { nombre: 'Sal disuelta en agua (quiero la sal)', correcta: 'Evaporación', grupo: 'B · Mezcla homogénea' },
        { nombre: 'Alcohol mezclado con agua', correcta: 'Destilación', grupo: 'B · Mezcla homogénea' },
        { nombre: 'Limaduras de hierro mezcladas con arena', correcta: 'Separación magnética', grupo: 'A · Mezcla heterogénea' },
        { nombre: 'Tinta negra de rotulador (¿de qué colores está hecha?)', correcta: 'Cromatografía', grupo: 'B · Mezcla homogénea' },
        { nombre: 'Harina con piedrecitas y grumos grandes', correcta: 'Tamizado', grupo: 'A · Mezcla heterogénea' },
        { nombre: 'Arena mezclada con sal (quiero separarlas)', correcta: 'Extracción con disolventes', grupo: 'A · Heterogénea de sólidos (se crea una disolución)' },
        { nombre: 'Leche', correcta: 'Ninguna técnica sencilla de esta unidad', grupo: 'Coloide' },
        { nombre: 'Acero (hierro + carbono)', correcta: 'Ninguna técnica sencilla de esta unidad', grupo: 'Aleación' }
    ];
    var tecnicas = ['Filtración', 'Decantación', 'Separación magnética', 'Tamizado', 'Evaporación', 'Destilación', 'Cromatografía', 'Extracción con disolventes', 'Ninguna técnica sencilla de esta unidad'];
    var aciertos = 0, respondidos = 0;
    var cont = document.getElementById('sim-separacion');
    if (!cont) return;
    var html = '<ol style="margin-bottom: 0;">';
    casos.forEach(function (c, i) {
        html += '<li style="margin-bottom: 12px;"><strong>' + c.nombre + '</strong> <span style="font-size: 0.85rem; color: #475569;">(' + c.grupo + ')</span><br>';
        html += '<select id="sep-' + i + '" style="padding: 5px 8px; border-radius: 6px; border: 1px solid #cbd5e1; font-family: inherit; margin-top: 4px;">';
        html += '<option value="">Elige la técnica…</option>';
        tecnicas.forEach(function (t) { html += '<option value="' + t + '">' + t + '</option>'; });
        html += '</select> ';
        html += '<button class="gs-selector-btn" onclick="comprobarSeparacion(' + i + ')">Comprobar</button> <span id="sep-ok-' + i + '" style="font-weight: 600;"></span></li>';
    });
    html += '</ol>';
    cont.innerHTML = html;
    window.comprobarSeparacion = function (i) {
        var sel = document.getElementById('sep-' + i);
        var marca = document.getElementById('sep-ok-' + i);
        if (!sel || !sel.value || marca.textContent) return;
        respondidos++;
        if (sel.value === casos[i].correcta) { aciertos++; marca.textContent = '✓ Correcto'; marca.style.color = '#16a34a'; }
        else { marca.textContent = '✗ La adecuada es: ' + casos[i].correcta; marca.style.color = '#dc2626'; }
        document.getElementById('resultado-sim').textContent = 'Llevas ' + aciertos + ' aciertos de ' + respondidos + ' respondidas (de ' + casos.length + ').';
    };
})();
