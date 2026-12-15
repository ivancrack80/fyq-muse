# UD3 — La diversidad de la materia
**Curso:** 2.º ESO · **Materia:** Física y Química

---

## Estructura de la unidad

- **Gancho (portada)**: un vaso de agua del grifo, el aire y una moneda de 1 €: ¿qué hay dentro de cada uno?
- **Motivación (portada)**: la industria química: obtener, purificar y separar sustancias; genera miles de millones de euros (formulación cualitativa).
- **Estructura en 3 puntos, un HTML por punto** (las URLs cambian respecto a la v5; el autor actualiza Google Sites): **1** — La clasificación de la materia (`ud3_01.html`, con el mapa conceptual como introducción); **2** — La solubilidad y la concentración (`ud3_02.html`, con problemas resueltos 2.8); **3** — Técnicas de separación (`ud3_03.html`: A heterogéneas, B homogéneas, C compuestos).
- **Puntos de desarrollo**: 3 puntos con los contenidos.
- **SdA**: «El laboratorio de análisis» — cuatro muestras sin etiquetar.
- **Actividades finales**: repaso general de la unidad.

---

## Puntos de estudio

1. **La clasificación de la materia** — `ud3_01.html` (Incluye: mapa conceptual de la unidad como introducción; 1.1 sustancias puras — 1.1.1 simples y 1.1.2 compuestas, con el modelo de bolas integrado en cada subapartado — cobre en cristal y oxígeno en moléculas, sal en red iónica y agua en moléculas; 1.2 mezclas — 1.2.1 homogéneas y 1.2.2 heterogéneas, con su modelo de bolas, y actividad de cierre con el explorador elemento/compuesto/mezcla × moléculas/cristal y la actividad de clasificación A–F; 1.3 clasificación de las mezclas según el tamaño de partícula — escala de tamaños; 1.4 mezclas de especial interés — 1.4.1 coloides, 1.4.2 aleaciones y 1.4.3 disoluciones, breve, con enlace al punto 2; laboratorio virtual del efecto Tyndall como conclusión sin numerar; esquema dicotómico final para clasificar la materia).
2. **La solubilidad y la concentración** — `2eso_ud3_2.html` (Incluye: concentración en g/L, % en masa, % en volumen, ejemplos del Genially con alcohol y azúcar, solubilidad y tipos de disolución, gráficas de solubilidad frente a temperatura, preparación de una disolución en 5 pasos, **problemas resueltos 2.8** (7 problemas: g/L sólido y líquido, % masa, % volumen, masa para preparar, solubilidad, comparación y dilución), PhET «Concentración», gráfica JSXGraph y actividades aleatorias (sin calculadora: las cuentas las hace el alumno).
3. **Técnicas de separación** — `2eso_ud3_3.html` (Incluye: **A** heterogéneas: filtración, decantación, separación magnética, tamizado; **B** homogéneas: evaporación y cristalización, destilación, cromatografía, extracción con disolventes; **C** compuestos: electrólisis —incluido el **electrorrefinado del cobre**, industrialmente importante— y descomposición térmica; 3.10, mezclas de 3 sustancias con esquemas bifurcados y material de laboratorio; vídeos incrustados y huecos para los vídeos privados del autor).

---

## Saberes básicos (LOMLOE)

- Sustancias puras: elementos y compuestos. Símbolos y fórmulas químicas.
- Mezclas: homogéneas (disoluciones: disolvente y soluto) y heterogéneas.
- Mezclas de especial interés: coloides (efecto Tyndall) y aleaciones.
- Concentración de una disolución: gramos por litro, porcentaje en masa y porcentaje en volumen.
- Técnicas de separación de mezclas y la propiedad en la que se basa cada una.

---

## Páginas HTML

| Archivo | Apartados | `data-unit` | Boards | JS propio |
|---|---|---|---|---|
| `2eso_ud3_0.html` | Portada + gancho + ruta + debate inicial | — | No | No |
| `ud3_01.html` | 1.1–1.4 (Mapa, 1.1 sustancias puras — 1.1.1 simples, 1.1.2 compuestas; 1.2 mezclas — 1.2.1 homogéneas, 1.2.2 heterogéneas; actividad de cierre modelo de bolas; 1.3 tamaño de partícula; 1.4 coloides, aleaciones, disoluciones; Tyndall sin numerar; esquema dicotómico) | `2eso_ud3_1` | No | Inline (clasificador + quiz) + `js/ud3_01.js` (bolas, Tyndall, escala) |
| `2eso_ud3_2.html` | 2.1–2.8 (Disoluciones, g/L, % masa, % volumen, ejemplos Genially, solubilidad, preparación, problemas resueltos) | `2eso_ud3_2` | Sí (gráfica C–m + 2 gráficas de solubilidad) | `js/ud3_02.js` (actividades) |
| `2eso_ud3_3.html` | 3.1–3.10 (Filtración, decantación, evaporación, destilación, cromatografía, separación magnética, tamizado, extracción, separación de compuestos, mezclas de 3 sustancias) | `2eso_ud3_3` | No | `js/ud3_03.js` (simulador, 8 casos) |
| `2eso_ud3_sda.html` | SdA «El laboratorio de análisis» | `2eso_ud3_sda` | No | No |
| `2eso_ud3_actfin.html` | Actividades finales de repaso | `2eso_ud3_actfin` | No | No |

---

## Situación de aprendizaje — «El laboratorio de análisis»

**Archivo:** `2eso_ud3_sda.html`
**Producto final:** Informe de análisis (2-3 páginas).
**Duración:** 2 sesiones + elaboración del producto final.

### Hilo conductor

Aparecen cuatro muestras sin etiquetar en el laboratorio del centro: un líquido transparente (A), agua turbia con arena (B), un líquido blanco y espeso (C) y una moneda antigua (D). El equipo de análisis debe clasificarlas, preparar una disolución de 20 g/L y separar la muestra B.

### Misiones

1. **¿Sustancia pura o mezcla?** — Clasificar las cuatro muestras con justificación.
2. **¿Qué tipo de mezcla es cada una?** — Homogénea, heterogénea o coloide; prueba del efecto Tyndall en la muestra C.
3. **Preparad una disolución de 20 g/L** — Calcular la masa de sal para 250 mL (5 g) y preparar la disolución.
4. **Separad la muestra B** — Filtración (arena) y evaporación/destilación (sal y agua).
5. **Informe final** — Informe de análisis con conclusiones.

### Repaso curricular

| Punto de la UD3 | Dónde se trabaja en la SdA |
|---|---|
| 1. La clasificación de la materia (1.1–1.4) | Misiones 1 y 2 |
| 2. La solubilidad y la concentración | Misión 3 |
| 3. Técnicas de separación | Misión 4 |

### Evaluación

- **Rúbrica** con 6 criterios ponderados (20/20/15/15/15/15 %), ver `rubrica_2eso_ud3_sda.md`.
- **Trabajo en equipo** con roles asignados.
- **Acta de coevaluación** firmada por el coordinador/a.

---

## Recursos usados

- **PhET «Concentración»** (en español): https://phet.colorado.edu/sims/html/concentration/latest/concentration_es.html — usada en `ud3_02.html` con actividad guiada. Nota: la simulación mide en mol/L; en esta unidad se trabaja en g/L y %. Se advierte en la propia página.
- **Gráfica JSXGraph** en `ud3_02.html`: concentración frente a masa de soluto, con volúmenes de 1 L y 0,5 L.
- **Sin calculadora de concentración** (eliminada en v7, a propósito: las cuentas las hace el alumno con el método de 5 pasos).
- **Solucionarios**: en `/soluciones/2eso/ud3/` (servidos por el GAS con PIN).
  - `ud3_1.html`, `ud3_2.html`, `ud3_3.html`, `ud3_sda.html`, `ud3_actfin.html`.
  - Excepción: las actividades aleatorias de `ud3_02.html` no usan el solucionario estático: `js/ud3_02.js` genera las soluciones exactas al validar el PIN con `GS.verifyPinOnly()` (mismo patrón que 2.º UD2). El archivo `soluciones/2eso/ud3/ud3_2.html` recoge las soluciones de los ejemplos resueltos y de la actividad guiada con PhET.

---

## Estado

- [x] Portada (`2eso_ud3_0.html`)
- [x] Punto 1 — La clasificación de la materia (`2eso_ud3_1.html`)
- [x] Punto 2 — La solubilidad y la concentración (`2eso_ud3_2.html`)
- [x] Punto 3 — Técnicas de separación (`2eso_ud3_3.html`)
- [x] SdA — «El laboratorio de análisis» (`2eso_ud3_sda.html`)
- [x] Actividades finales (`2eso_ud3_actfin.html`)
- [x] Solucionarios en GAS (`/soluciones/2eso/ud3/`)

**Unidad 3 de 2.º ESO: COMPLETA.**

---

## Notas de diseño

- **Tono**: español de España, adaptado a 2.º ESO (segundo contacto con la materia, tras UD2).
- **PhET**: la simulación «Concentración» mide en mol/L; se usa solo para la idea cualitativa (más soluto o menos disolvente → más concentrada) y se advierte en la página. No se usa «Molaridad», que es contenido de cursos posteriores.
- **Ficción**: el caso de la SdA está contextualizado en el propio centro pero se indica claramente que es ficticio.

## Actualización Genially (v2, 8 de diciembre de 2026)

Basada en el Genially de clase «UD3. La diversidad de la materia» (https://view.genially.com/634f26e35febf600134c9747),
revisado en texto y en imagen (17 diapositivas). Ver `~/workspace/apuntesfyq/work/UD3_GENIALLY_UPDATE.md` para el
detalle, la discrepancia C/D y la ausencia de imagen Tyndall en el Genially. Cambios principales: modelo de bolas A–F
integrado en los subapartados 1.1 y 1.2 y como actividad de cierre; laboratorio Tyndall como conclusión sin numerar y escala de tamaños en 1.3; solubilidad, gráficas frente a
temperatura, preparación en 5 pasos y ejemplos de alcohol y azúcar en el apartado 3; tamizado, extracción con
disolventes y separación de compuestos (electrólisis y descomposición térmica) en el apartado 4.

## Actualización v5 (8 de diciembre de 2026)

- Estructura en **3 partes** sin cambiar URLs: Parte 1 (páginas 1–2), Parte 2 (página 3), Parte 3 (página 4); cabeceras, navegación y ruta de la portada indican la parte; índice general actualizado.
- **Motivación** en la portada: la industria química y por qué este tema es fundamental (sal, agua potable, petróleo, medicamentos, cobre, acero; miles de millones de euros, formulación cualitativa, sin cifra inventada).
- **Problemas resueltos 3.8** (7 problemas verificados): 30 g/L; 63,2 g/L; 5 % en masa; 8 % en volumen; 36 g para 1,5 L a 24 g/L; solubilidad (concentrada, faltan 15 g; 5 g sin disolver con 40 g); comparación 30 vs 40 g/L y dilución a 15 g/L. Soluciones en `soluciones/2eso/ud3/ud3_3.html`; 2 actividades nuevas en actividades finales (dilución a 10 g/L; 70 g máximo en 200 g de agua, 10 g sin disolver).
- **Electrólisis del cobre (electrorrefinado)** en 4.9: ánodo de cobre impuro, cátodo de cobre puro, disolución de sulfato de cobre(II); pureza muy alta, del orden del 99,9 % (aproximada); por qué fundir no purifica.
- Parte 3 clasificada en A (heterogéneas), B (homogéneas) y C (compuestos, químicos): guía al inicio de 4.4, tablas resumen en 3 bloques y simulador con el bloque de cada caso.
- Ver `~/workspace/apuntesfyq/work/UD3_GENIALLY_UPDATE.md`, sección 10.

## Actualización v4 (8 de diciembre de 2026)

- Mapa de la unidad (Genially diap. 3) en la portada y al inicio del apartado 1, con nodos clicables.
- Apartado 4.10: mezclas de 3 sustancias (agua+sal+aceite resuelta; agua+aceite+arena y agua+alcohol+sal para resolver) con esquemas bifurcados y material de laboratorio al lado de cada técnica; actividad 7 y solución en `soluciones/2eso/ud3/ud3_4.html`.
- Vídeos en el apartado 4: 4 públicos incrustados (cromatografía sndgYGGlJMs, extracción HmjKQhGcKs8, electrólisis wlAU0zReIRY, descomposición térmica 0lRZ0pqtOGU) y 5 huecos con instrucciones para los vídeos privados del autor (filtración, decantación, cristalización, calentamiento a sequedad, destilación).
- Estilos propios de la unidad modularizados en `css/ud3.css` (con prefijo `ud3-`); `gs-styles.css` no se toca. Retoque: contorno visible #94a3b8 en las bolas blancas/claras del explorador de bolas.
- Ver `~/workspace/apuntesfyq/work/UD3_GENIALLY_UPDATE.md`, sección 9.

## Actualización v6 (8 de diciembre de 2026)

- **Un HTML por punto**: `ud3_01.html` contiene TODO lo de clasificación de la materia (sustancias puras con el modelo de bolas integrado, mezclas, escala de tamaños, coloides, aleaciones, disoluciones, Tyndall y esquema dicotómico, numerado 1.1–1.4); `ud3_02.html` contiene TODO lo de solubilidad y concentración (antes página 3, numerado 2.1–2.8, problemas resueltos 2.8); `ud3_03.html` contiene TODO lo de técnicas de separación (antes página 4, numerado 3.1–3.10). La antigua `ud3_04.html` ya no es una sección activa: está archivada en `paginas/2eso/ud3/archivo/ud3_04_v5.html`.
- **El mapa conceptual** (Genially diap. 3) ya no está en la portada: está como introducción del punto 1 (`ud3_01.html`), con nodos clicables a sus subapartados (1.1, 1.1.1, 1.1.2, 1.2, 1.2.1, 1.2.2) y a los puntos 2 y 3. La portada (`ud3_00.html`) queda como gancho + motivación + ruta de 3 puntos.
- **Menú y navegación sin duplicados**: 00 Gancho, 01 Clasificación de la materia, 02 Solubilidad y concentración, 03 Técnicas de separación, SdA, Actividades finales. Nada de «Parte 1» dos veces.
- **Solucionarios renumerados igual**: el nuevo `ud3_1.html` fusiona los antiguos `ud3_1.html` + `ud3_2.html`; el nuevo `ud3_2.html` es el antiguo `ud3_3.html`; el nuevo `ud3_3.html` es el antiguo `ud3_4.html` (archivado en `soluciones/2eso/ud3/archivo/`).
- **JS renumerado igual**: `js/ud3_01.js` fusiona los antiguos `ud3_01.js` + `ud3_02.js` (bolas, Tyndall, escala, árbol); `js/ud3_02.js` es el antiguo `ud3_03.js` (actividades de concentración); `js/ud3_03.js` es el antiguo `ud3_04.js` (simulador). Los JS antiguos están en `js/archivo/`.
- Contenido íntegro: modelo de bolas A–F, Tyndall, PhET Concentración, gráfica, actividades aleatorias, 7 problemas resueltos con el método de 5 pasos, preparación en 5 pasos, electrólisis del cobre, esquemas de 3 sustancias, 4 vídeos públicos y 5 huecos para los vídeos privados del autor.
- Ver `~/workspace/apuntesfyq/work/UD3_GENIALLY_UPDATE.md`, sección 11.

## Actualización v7 (8 de diciembre de 2026)

- **Calculadora de concentración eliminada** (decisión del autor: si la aplicación calcula, el alumno no aprende a despejar ni a hacer las operaciones). En su lugar, una caja en `ud3_02.html` explica por qué no hay calculadora.
- **Método de resolución en 5 pasos**, siempre en este orden: 1) Datos, 2) Cambios de unidades, 3) Fórmula, 4) Sustitución de datos y despeje, 5) Solución. Aplicado a todos los ejemplos y problemas resueltos de `ud3_02.html` (2.2, 2.3, 2.4, 2.5 y 2.8), a las soluciones de las actividades aleatorias (`js/ud3_02.js`), a los solucionarios (`ud3_2.html`, SdA Misión 3 y actividades finales Repaso 2) y a la Misión 3 de la SdA.
- **Arreglo de la SdA**: la Misión 3 ya no menciona la calculadora («comprobad el resultado siguiendo los pasos del método de resolución del apartado 2») y su producto intermedio pide la hoja con los 5 pasos. Comentario `<!-- 3.8 PROBLEMAS RESUELTOS -->` corregido a `<!-- 2.8 PROBLEMAS RESUELTOS -->`.
- Ver `~/workspace/apuntesfyq/work/UD3_GENIALLY_UPDATE.md`, sección 12.
