(function () {
    'use strict';

    let problemasActuales = [];

    function random(min, max, dec) {
        var d = dec === undefined ? 0 : dec;
        var num = Math.random() * (max - min) + min;
        return parseFloat(num.toFixed(d));
    }

    function elegirAlAzar(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    function num(valor, decimales) {
        var d = decimales === undefined ? 1 : decimales;
        var txt = valor.toFixed(d).replace('.', ',');
        if (txt.indexOf(',') !== -1) txt = txt.replace(/0+$/, '').replace(/,$/, '');
        return txt;
    }

    function generarHTMLSoluciones() {
        var html = '\n        <div class="no-print" style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 15px; margin-bottom: 22px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">\n            <div>\n                <strong style="color: #166534; font-size: 0.98rem; display: block;">\n                    <i class="fa-solid fa-print"></i> Panel de Impresión Docente\n                </strong>\n                <span style="font-size: 0.85rem; color: #15803d;">\n                    Genera un PDF maquetado como libro de texto (sin solucionario).\n                </span>\n            </div>\n            <button onclick="window.generarPDFSinSolucionario()" style="background-color: #16a34a; color: white; border: none; padding: 10px 18px; border-radius: 6px; font-weight: 700; font-size: 0.9rem; cursor: pointer; display: flex; align-items: center; gap: 8px;">\n                <i class="fa-solid fa-file-pdf"></i> Imprimir / Guardar PDF\n            </button>\n        </div>\n        ';
        html += '<div class="gs-box gs-ejemplo" style="border-left-color: var(--gs-green);">';
        html += '<div class="gs-ejemplo-title"><i class="fa-solid fa-pen-clip"></i> Resolución paso a paso</div>';
        html += '<ol>';
        problemasActuales.forEach(function (p) {
            html += '<li style="margin-bottom: 20px;">';
            html += '<strong>Problema:</strong> ' + p.enunciado + '<br><br>';
            html += '<div style="background: #f8fafc; padding: 10px; border-radius: 6px; border-left: 3px solid #0284c7;">';
            html += '<strong>Solución:</strong><br>' + p.solucion;
            html += '</div></li>';
        });
        html += '</ol></div>';
        return html;
    }

    window.generarNuevasActividades = function () {
        if (!document.getElementById('act-conc-1')) return;
        problemasActuales = [];
        // Si el solucionario estaba abierto, se cierra: era de las actividades anteriores
        var contentDiv = document.getElementById('protectedSolutions');
        if (contentDiv && contentDiv.style.display === 'block') {
            contentDiv.style.display = 'none';
            contentDiv.innerHTML = '';
            var authContainer = document.getElementById('solAuthContainer');
            if (authContainer) authContainer.style.display = 'flex';
            var btn = document.getElementById('btnUnlockSol');
            if (btn) btn.disabled = false;
            var lockIcon = document.getElementById('lockIcon');
            if (lockIcon) lockIcon.className = 'fa-solid fa-user-lock';
        }

        // --- BLOQUE 1: concentración en g/L (cálculo directo) ---
        var v1 = elegirAlAzar([0.25, 0.5, 1, 2]);
        // Masa acotada para no superar la solubilidad de la sal (unos 35 g/100 g de agua)
        var m1 = Math.round(random(5, v1 === 0.25 ? 40 : 60) / 5) * 5;
        var c1 = m1 / v1;
        var en1 = 'Disolvemos <strong>' + num(m1, 0) + ' g</strong> de sal en agua hasta completar <strong>' + num(v1, 2) + ' L</strong> de disolución. Calcula su concentración en g/L.';
        document.getElementById('act-conc-1').innerHTML = en1;
        var sol1 = '1) Datos: \\\\(m = ' + num(m1, 0) + ' \\\\text{ g}; \\\\; V = ' + num(v1, 2) + ' \\\\text{ L}\\\\)<br>'
            + '2) Cambios de unidades: no hace falta: la masa ya está en gramos y el volumen en litros.<br>'
            + '3) Fórmula: \\\\(C = \\\\frac{m}{V}\\\\)<br>'
            + '4) Sustitución de datos y despeje: \\\\(C = \\\\frac{' + num(m1, 0) + '}{' + num(v1, 2) + '} = \\\\mathbf{' + num(c1, 1) + ' \\\\text{ g/L}}\\\\)<br>'
            + '5) Solución: \\\\mathbf{' + num(c1, 1) + ' \\\\text{ g/L}}';
        problemasActuales.push({ enunciado: en1, solucion: sol1 });

        // --- BLOQUE 2: despejar la masa ---
        var c2 = elegirAlAzar([10, 20, 25, 40, 50, 80]);
        var v2 = elegirAlAzar([0.5, 1, 2, 4]);
        var m2 = c2 * v2;
        var en2 = 'Queremos preparar <strong>' + num(v2, 1) + ' L</strong> de una disolución de azúcar de concentración <strong>' + num(c2, 0) + ' g/L</strong>. ¿Qué masa de azúcar necesitamos?';
        document.getElementById('act-conc-2').innerHTML = en2;
        var sol2 = '1) Datos: \\\\(C = ' + num(c2, 0) + ' \\\\text{ g/L}; \\\\; V = ' + num(v2, 1) + ' \\\\text{ L}\\\\)<br>'
            + '2) Cambios de unidades: no hace falta: la concentración ya está en g/L y el volumen en litros.<br>'
            + '3) Fórmula: \\\\(m = C \\\\cdot V\\\\) (despeje de \\\\(C = \\\\frac{m}{V}\\\\))<br>'
            + '4) Sustitución de datos y despeje: \\\\(m = ' + num(c2, 0) + ' \\\\cdot ' + num(v2, 1) + ' = \\\\mathbf{' + num(m2, 0) + ' \\\\text{ g}}\\\\)<br>'
            + '5) Solución: \\\\mathbf{' + num(m2, 0) + ' \\\\text{ g}}';
        problemasActuales.push({ enunciado: en2, solucion: sol2 });

        // --- BLOQUE 3: despejar el volumen ---
        var v3 = elegirAlAzar([0.5, 1, 2, 4]);
        var c3 = elegirAlAzar([10, 20, 25, 40, 50]);
        var m3 = c3 * v3;
        var en3 = 'Tenemos <strong>' + num(m3, 0) + ' g</strong> de sal y queremos preparar una disolución de concentración <strong>' + num(c3, 0) + ' g/L</strong>. ¿Qué volumen de disolución obtendremos?';
        document.getElementById('act-conc-3').innerHTML = en3;
        var sol3 = '1) Datos: \\\\(m = ' + num(m3, 0) + ' \\\\text{ g}; \\\\; C = ' + num(c3, 0) + ' \\\\text{ g/L}\\\\)<br>'
            + '2) Cambios de unidades: no hace falta: la masa está en gramos y la concentración en g/L.<br>'
            + '3) Fórmula: \\\\(V = \\\\frac{m}{C}\\\\) (despeje de \\\\(C = \\\\frac{m}{V}\\\\))<br>'
            + '4) Sustitución de datos y despeje: \\\\(V = \\\\frac{' + num(m3, 0) + '}{' + num(c3, 0) + '} = \\\\mathbf{' + num(v3, 2) + ' \\\\text{ L}}\\\\)<br>'
            + '5) Solución: \\\\mathbf{' + num(v3, 2) + ' \\\\text{ L}}';
        problemasActuales.push({ enunciado: en3, solucion: sol3 });

        // --- BLOQUE 4: porcentaje en masa ---
        var s4 = elegirAlAzar([5, 10, 20, 25]);
        var tot4 = elegirAlAzar([100, 200, 250]);
        var agua4 = tot4 - s4;
        var p4 = s4 / tot4 * 100;
        var en4 = 'Disolvemos <strong>' + num(s4, 0) + ' g</strong> de sal en <strong>' + num(agua4, 0) + ' g</strong> de agua. Calcula el porcentaje en masa de la disolución.';
        document.getElementById('act-conc-4').innerHTML = en4;
        var sol4 = '1) Datos: \\\\(m_{\\\\text{soluto}} = ' + num(s4, 0) + ' \\\\text{ g}; \\\\; m_{\\\\text{agua}} = ' + num(agua4, 0) + ' \\\\text{ g}\\\\)<br>'
            + '2) Cambios de unidades: no hace falta cambiar unidades, pero hay que calcular la masa de disolución: \\\\(m_{\\\\text{disolución}} = ' + num(s4, 0) + ' + ' + num(agua4, 0) + ' = ' + num(tot4, 0) + ' \\\\text{ g}\\\\)<br>'
            + '3) Fórmula: \\\\(\\\\% \\\\text{ en masa} = \\\\frac{m_{\\\\text{soluto}}}{m_{\\\\text{disolución}}} \\\\cdot 100\\\\)<br>'
            + '4) Sustitución de datos y despeje: \\\\(\\\\% = \\\\frac{' + num(s4, 0) + '}{' + num(tot4, 0) + '} \\\\cdot 100 = \\\\mathbf{' + num(p4, 1) + ' \\\\text{ %}}\\\\)<br>'
            + '5) Solución: \\\\mathbf{' + num(p4, 1) + ' \\\\text{ % en masa}}';
        problemasActuales.push({ enunciado: en4, solucion: sol4 });

        // --- BLOQUE 5: porcentaje en volumen ---
        var p5 = elegirAlAzar([4, 5, 8, 10, 12, 20]);
        var tot5 = elegirAlAzar([100, 200, 250, 500]);
        var vsol5 = p5 * tot5 / 100;
        var en5 = 'Mezclamos <strong>' + num(vsol5, 0) + ' mL</strong> de alcohol con agua hasta completar <strong>' + num(tot5, 0) + ' mL</strong> de disolución. Calcula su porcentaje en volumen.';
        document.getElementById('act-conc-5').innerHTML = en5;
        var sol5 = '1) Datos: \\\\(V_{\\\\text{soluto}} = ' + num(vsol5, 0) + ' \\\\text{ mL}; \\\\; V_{\\\\text{disolución}} = ' + num(tot5, 0) + ' \\\\text{ mL}\\\\)<br>'
            + '2) Cambios de unidades: no hace falta: los dos volúmenes están en mililitros y se cancelan al dividir.<br>'
            + '3) Fórmula: \\\\(\\\\% \\\\text{ en volumen} = \\\\frac{V_{\\\\text{soluto}}}{V_{\\\\text{disolución}}} \\\\cdot 100\\\\)<br>'
            + '4) Sustitución de datos y despeje: \\\\(\\\\% = \\\\frac{' + num(vsol5, 0) + '}{' + num(tot5, 0) + '} \\\\cdot 100 = \\\\mathbf{' + num(p5, 0) + ' \\\\text{ %}}\\\\)<br>'
            + '5) Solución: \\\\mathbf{' + num(p5, 0) + ' \\\\text{ % en volumen}}';
        problemasActuales.push({ enunciado: en5, solucion: sol5 });
    };

    // --- VERIFICAR PIN (igual que en 2.º UD2) ---
    window.verificarPin = async function () {
        var pinInput = document.getElementById('solPinInput');
        var errorMsg = document.getElementById('solErrorMsg');
        var btn = document.getElementById('btnUnlockSol');
        var contentDiv = document.getElementById('protectedSolutions');
        var lockIcon = document.getElementById('lockIcon');
        if (!pinInput) return;
        var pin = pinInput.value.trim();
        if (!pin || pin.length !== 6) {
            if (errorMsg) {
                errorMsg.innerText = 'Escribe el código completo de 6 dígitos.';
                errorMsg.style.color = '#dc2626';
                errorMsg.style.display = 'block';
            }
            return;
        }
        if (errorMsg) { errorMsg.innerText = 'Verificando código...'; errorMsg.style.color = '#1e3a8a'; errorMsg.style.display = 'block'; }
        if (btn) btn.disabled = true;
        var ok = await GS.verifyPinOnly(pin);
        if (ok) {
            if (errorMsg) errorMsg.style.display = 'none';
            contentDiv.innerHTML = generarHTMLSoluciones();
            contentDiv.style.display = 'block';
            if (lockIcon) lockIcon.className = 'fa-solid fa-user-check';
            if (window.MathJax && window.MathJax.typesetPromise) {
                window.MathJax.typesetPromise([contentDiv]);
            }
            contentDiv.scrollIntoView({ behavior: 'smooth' });
            var authContainer = document.getElementById('solAuthContainer');
            if (authContainer) authContainer.style.display = 'none';
        } else {
            if (errorMsg) {
                errorMsg.innerText = 'Código incorrecto. Inténtalo de nuevo.';
                errorMsg.style.color = '#dc2626';
                errorMsg.style.display = 'block';
            }
            if (btn) btn.disabled = false;
        }
    };

    document.addEventListener('gs-ready', window.generarNuevasActividades);
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        setTimeout(window.generarNuevasActividades, 100);
    }
})();
