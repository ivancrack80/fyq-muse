md
# GUÍA DEL PROYECTO — Apuntes FyQ

Sistema unificado de apuntes de Física y Química para ESO, publicados en HTML estático y servidos vía GitHub Pages.

- **Repo:** `ivancrack80/apuntesfyq`
- **URL Base:** `https://ivancrack80.github.io/apuntesfyq/`

---

## 1. Estructura del repositorio

```text
apuntesfyq/
├── index.html                     ← Índice general (portada del sitio; los menús
│                                    principales viven en Google Sites, ver nota abajo)
├── css/
│   └── gs-styles.css              ← Hoja de estilos única del sistema
├── js/
│   └── gs-core.js                 ← Núcleo JS común (afecta a TODAS las páginas)
├── pictogramas/                   ← SVGs de pictogramas GHS
├── materiales/                    ← Fotos del material de laboratorio
├── soluciones/                    ← HTML con las soluciones para el GAS
├── paginas/
│   ├── 2eso/
│   │   ├── info.html              ← Presentación del curso
│   │   ├── criterios.html         ← Guía de evaluación
│   │   ├── ud1/ ...               ← ud1_00.html (portada), ud1_01.html…,
│   │   ├── ud2/ ...               │  ud1_sda.html, ud1_actfin.html, readme.md,
│   │   └── ud3/ ...               │  js/ (scripts locales) y archivo/ (versiones antiguas)
│   ├── 3eso/
│   │   ├── info.html
│   │   ├── criterios.html
│   │   ├── ud1/ ...
│   │   ├── ud2/ ...
│   │   └── ud3/ ...
│   ├── 4eso/
│   │   ├── ud1/ ...
│   │   └── ud2/ ...               ← OJO: la portada canónica es ud2_0.html
│   │                               (un solo cero), no ud2_00.html
│   └── lab/
│       └── densidad/
│           └── densidad.html      ← Laboratorio virtual de densidad (canónico)
└── README.md                      ← Esta guía
```

**Nota sobre Google Sites:** las URLs de GitHub Pages se enlazan desde un Google Sites, donde se monta la estructura de menús. Por eso **no se renombran ni se mueven las URLs canónicas ya publicadas**. El `index.html` de la raíz es un índice de emergencia y la navegación dentro de cada página es solo anterior/siguiente + vuelta a la portada de su unidad; no hay un menú global duplicado en las páginas.

**Nota sobre `archivo/`:** las versiones antiguas de un contenido no se borran nunca: se mueven a `archivo/` dentro de su unidad, con un `README.md` que dice cuál es la versión canónica. Ver `paginas/2eso/ud1/archivo/`, `paginas/4eso/ud2/archivo/` y `paginas/lab/archivo/`.

**Contenido compartido:** `paginas/2eso/ud1/ud1_03.html` («3. En el laboratorio») es intencionadamente el mismo contenido que `paginas/3eso/ud1/ud1_03.html`, porque ese apartado se imparte igual en 2.º y 3.º ESO. Son dos copias: si se corrige una, hay que corregir la otra. Sus `data-unit` sí son distintos (`2eso_ud1_3` y `3eso_ud1_3`).

Convenciones de nombres
Carpetas de curso: paginas/2eso/, paginas/3eso/, paginas/4eso/.

Carpetas de unidad: ud1/, ud2/, ...

Archivos HTML: ud{N}_{MM}.html (00 portada, 01..n apartados, sda situación de aprendizaje, actfin actividades finales). Excepción histórica: la portada de 4.º UD2 es ud2_0.html (un solo cero).

IDs de unidad (GAS): {curso}_ud{N}_{M} (ej. 4eso_ud2_3). Un data-unit = una página = un archivo de solucionario.

Solucionarios: soluciones/{curso}/ud{N}/ud{N}_{M}.html (un dígito para el apartado; sda y actfin tal cual).

JS local: dentro de ud{N}/js/, llamado ud{N}_{MM}.js.

Carga del sistema (única vía, desde la Fase 0, dic 2026): todas las páginas usan las URLs absolutas de GitHub Pages, https://ivancrack80.github.io/apuntesfyq/css/gs-styles.css y https://ivancrack80.github.io/apuntesfyq/js/gs-core.js. No se mezcla con jsDelivr ni con rutas relativas.

2. Cabecera común de todos los HTML
html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>...</title>
    <link rel="stylesheet" href="https://ivancrack80.github.io/apuntesfyq/css/gs-styles.css">
    <script src="https://ivancrack80.github.io/apuntesfyq/js/gs-core.js"></script>
    <!-- Si hace falta JS propio: <script src="js/udX_YY.js"></script> -->
</head>
<body>
<div class="gs-container">
    ...
</div>
</body>
</html>
Reglas:

El sistema carga automáticamente Google Fonts, Font Awesome, MathJax 3 y JSXGraph.

gs-core.js dispara el evento gs-ready cuando todo está listo.

Los scripts locales esperan a gs-ready antes de inicializar.

3. Esqueleto del <body>
html
<div class="gs-container">
    <!-- 1. BARRA DE ACCESIBILIDAD -->
    <div class="accessibility-bar">
        <!-- Botones A-, A, A+, A++ y Lectura Fácil -->
    </div>

    <!-- 2. CABECERA -->
    <header class="gs-header">
        <div class="gs-header-meta">Física y Química • X.º ESO • Unidad N</div>
        <h1 class="gs-title">Título de la página</h1>
        <div class="gs-subtitle">Subtítulo breve</div>
        <!-- Se puede añadir la temporalización aquí -->
    </header>

    <!-- 3. CONTENIDO -->
    ...

    <!-- 4. SOLUCIONARIO -->
    <div class="sol-lock-box" data-unit="Xeso_udN_M"></div>
</div>
4. Catálogo de componentes CSS
4.1. Estructura general
.gs-container — contenedor principal.

.gs-header, .gs-header-meta, .gs-title, .gs-subtitle.

.gs-section-title — título de apartado (<h2>), con icono FA.

.gs-latex-container — caja para fórmulas LaTeX.

4.2. Bloques de contenido (.gs-box + modificador)
Modificador	Título interno	Uso
.gs-comprender	.gs-comprender-title	Conceptos clave, definiciones
.gs-lectura	.gs-lectura-title	Lecturas, narrativas
.gs-ejemplo	.gs-ejemplo-title	Ejemplos resueltos
.gs-aplicar	.gs-aplicar-title	Bloque de actividades
4.3. Otros componentes
Diálogos: .gs-dialogo, .gs-dialogo-linea, .gs-dialogo-nombre.

Flowchart: .gs-flowchart, .gs-flow-step, .gs-flow-arrow, .gs-flow-decision, .gs-flow-branches.

Gráficas: .gs-visual-block, .gs-graph-wrapper, .gs-panel-datos.

Tablas: .gs-table-wrapper + .gs-table (grandes), .gs-tabla-datos (pequeñas).

Galerías: .gs-pictogramas-grid, .gs-material-grupo, .gs-material-grid.

Índice: .gs-index-list, .gs-index-item.

Selectores: .gs-selector-btns, .gs-selector-btn.

Utilidades: .no-print.

4.4. Iframe de Ptable
Se usa la clase .iframe-cropper y .cropped-iframe (definidas en el CSS) para recortar la tabla periódica interactiva y ocultar la publicidad. En la impresión, se oculta y se muestra un aviso con #aviso-tabla-impresa.

5. API JavaScript de gs-core.js
Accesibilidad: window.setFontSize(), window.toggleDyslexiaMode().

Impresión: window.generarPDFSinSolucionario().

Solucionario: window.verifySolPin(), window.GS.verifyPinOnly(pin).

Helpers (window.GS.*): setPanel, num, punto, vector, aNotacionCientifica, redondear.

Aleatoriedad (window.GS.aleatorio.*): entero, decimal, elemento, variosDistintos, booleano, signo, potencia10, barajar.

Eventos: document.addEventListener('gs-ready', ...).

6. Sistema de Actividades Aleatorias con JS Local
A partir de la UD2 de 2º ESO, se implementó un sistema de actividades aleatorias generadas por JS (ej. js/ud2_01.js y js/ud2_03.js).

¿Cómo funciona?
El JS local genera los datos aleatorios y los inyecta en el HTML (ej. act-densidad-1).

El JS calcula las soluciones exactas y las guarda en una variable interna (ej. problemasActuales).

Cuando el usuario introduce el PIN, el JS llama a GS.verifyPinOnly(pin). Si es correcto, el JS inyecta el HTML con las soluciones exactas usando generarHTMLSoluciones().

Ventajas
Los alumnos no pueden copiar las soluciones porque los números cambian.

El GAS solo actúa como "portero" (valida PIN) y no necesita almacenar soluciones estáticas.

Permite formatear las soluciones paso a paso (Datos - Fórmula - Operaciones - Solución).

Nota sobre el GAS
Para las páginas con actividades fijas (como las de 4º ESO), el solucionario sigue estando en la carpeta soluciones/ y el GAS lo devuelve al validar el PIN.

7. Convenciones de estilo
Colores: azul primario #1e3a8a, rojo #dc2626, verde #16a34a, ámbar #b45309, gris #94a3b8.

Iconos: fa-solid coherentes con el contenido.

Idioma: español de España, rigor científico.

Boards JSXGraph: patrón de inicialización y actualización con GS.setPanel.

8. Tareas pendientes del sistema
□ Solucionario autogenerado: gs-core.js debe inyectar el formulario del solucionario si .sol-lock-box está vacío (retrocompatible).
□ Cuatro modos de impresión: Implementar generarPDF(opciones).
□ Recursos de curso: crear info.html y criterios.html para 4º ESO (hechos para 2º y 3º).
□ Solucionarios con huecos: completar soluciones/2eso/ud1/ud1_1.html («completar»), ud1_2.html y ud1_3.html (no existen); soluciones/3eso/ud1/ud1_2.html (no existe) y ud1_3.html («provisional»); ampliar soluciones/4eso/ud2/ud2_1.html (solo 3 respuestas).
9. Estado actual del proyecto (actualizado en la Fase 0, dic 2026; ver AUDIT.md)
2º ESO
☑ UD1 — La Actividad Científica (completa; SdA canónica: ud1_sda3.html, «El laboratorio destrozado»; las versiones antiguas están en paginas/2eso/ud1/archivo/).
☑ UD2 — La Materia y sus Propiedades (teoría completa, actividades aleatorias y solucionarios dinámicos; faltan la SdA y las actividades finales).
☑ UD3 — La diversidad de la materia (completa: portada, 4 apartados, SdA, actividades finales y solucionarios).
□ UD4 Cambios químicos, UD5 El movimiento, UD6 Las fuerzas y sus efectos, UD7 La energía y sus fuentes, calor y temperatura (temario definido en el plan de 2º ESO; pendientes de construir).
3º ESO
☑ UD1 — La Actividad Científica (completa, incluye SdA y actividades finales).
□ UD2 — El Átomo y la Organización Periódica (teoría completa; la SdA «El Cofre del Alquimista» existe solo como borrador; faltan las actividades finales).
□ UD3 — El Enlace Químico y Nomenclatura (empezada: portada, apartado 1 y juego; faltan nomenclatura, SdA, actividades finales y solucionarios).
□ UD4 en adelante.
4º ESO
☑ UD1 — La Actividad Científica y sus Herramientas Matemáticas (completa, 5 apartados; el álgebra vectorial es solo el apartado 4, no el título de la unidad).
□ UD2 — Estructura Atómica, Enlace y Nomenclatura (en proceso: teoría de átomo, enlace y sistema periódico casi terminada; faltan nomenclatura, corregir los SVGs de Lewis, la tabla resumen de propiedades de ud2_04.html, la SdA y las actividades finales).
□ UD3 en adelante. Faltan también paginas/4eso/info.html y paginas/4eso/criterios.html.
10. Flujo de creación de una unidad nueva
Definir los puntos de estudio.

Diseñar el gancho (portada).

Diseñar la SdA.

Crear el README.md de la unidad.

Crear las páginas HTML.

Crear las soluciones (en GAS o generadas por JS).

Subir recursos.
