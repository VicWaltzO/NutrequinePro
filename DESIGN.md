---
name: Nutrequine Pro
description: Un espacio corporativo preciso para las operaciones de nutrición equina.
colors:
  canvas: "#f7f6f1"
  surface: "#fffefa"
  surface-subtle: "#f1f0e9"
  surface-hover: "#e9ece4"
  rail: "#203b33"
  rail-text: "#fffdf3"
  rail-muted: "#c4d2c7"
  rail-hover: "#324e43"
  rail-rule: "#536b5e"
  rail-selected: "#eceddb"
  on-rail-selected: "#243c30"
  border: "#dcded3"
  border-strong: "#818879"
  ink: "#252d27"
  muted: "#586157"
  accent: "#355e48"
  accent-hover: "#264936"
  accent-soft: "#e4ecdf"
  on-accent: "#ffffff"
  success: "#31633d"
  success-soft: "#e7f0e3"
  warning: "#785420"
  warning-soft: "#faf0d9"
  danger: "#973c37"
  danger-soft: "#fae9e5"
  focus: "#377351"
  scrollbar: "#969f91"
  overlay: "#1b281f66"
  dark-canvas: "#191e1b"
  dark-surface: "#222923"
  dark-surface-subtle: "#2a322b"
  dark-surface-hover: "#343f35"
  dark-rail: "#152920"
  dark-rail-selected: "#c6d6bf"
  dark-border: "#3f493f"
  dark-border-strong: "#828f7e"
  dark-ink: "#f1f1e8"
  dark-muted: "#b7c1b3"
  dark-accent: "#b1d4ad"
  dark-accent-hover: "#cce6c5"
  dark-accent-soft: "#324838"
  dark-on-accent: "#203526"
  dark-success: "#a4d9aa"
  dark-success-soft: "#293f2f"
  dark-warning: "#e9ce94"
  dark-warning-soft: "#403829"
  dark-danger: "#f1b1a7"
  dark-danger-soft: "#49312d"
  dark-focus: "#b8dda8"
  dark-scrollbar: "#788573"
  dark-overlay: "#0b120dcc"
typography:
  display:
    fontFamily: 'Georgia, "Times New Roman", serif'
    fontSize: "clamp(2rem, 3.7vw, 3.5rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  headline:
    fontFamily: 'Georgia, "Times New Roman", serif'
    fontSize: "2.5rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: 'system-ui, "Segoe UI", sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 650
    lineHeight: 1.45
    letterSpacing: "-0.015em"
  body:
    fontFamily: 'system-ui, "Segoe UI", sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: 'system-ui, "Segoe UI", sans-serif'
    fontSize: "0.8125rem"
    fontWeight: 550
  caption:
    fontFamily: 'system-ui, "Segoe UI", sans-serif'
    fontSize: "0.8125rem"
    lineHeight: 1.5
  control:
    fontFamily: 'system-ui, "Segoe UI", sans-serif'
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  metric:
    fontFamily: 'system-ui, "Segoe UI", sans-serif'
    fontSize: "clamp(1.25rem, 1.65vw, 1.75rem)"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.025em"
rounded:
  control: "8px"
  surface: "12px"
  dialog: "12px"
  tag: "5px"
  nav: "8px"
  inset: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  control: "10px"
  md: "12px"
  lg: "16px"
  mobile-panel: "18px"
  block: "20px"
  panel: "22px"
  section: "24px"
  dialog: "26px"
  desktop-gutter: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "10px 15px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "10px 15px"
  button-text:
    textColor: "{colors.accent}"
    typography: "{typography.control}"
    padding: "4px 0"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 11px"
  navigation-selected:
    backgroundColor: "{colors.rail-selected}"
    textColor: "{colors.on-rail-selected}"
    rounded: "{rounded.nav}"
    padding: "11px 14px"
  badge-success:
    backgroundColor: "{colors.success-soft}"
    textColor: "{colors.success}"
    rounded: "{rounded.tag}"
    padding: "4px 8px"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.surface}"
    padding: "22px"
  tab-selected:
    textColor: "{colors.accent}"
    padding: "14px 0"
  empty:
    textColor: "{colors.ink}"
    padding: "44px 24px"
---

# Design System: Nutrequine Pro

## Overview

**Creative North Star: "El espacio de trabajo preciso"**

La barra lateral verde identifica la sección activa. El lienzo marfil separa el área de trabajo de la navegación. Las cabeceras en Georgia distinguen el título de página y el nombre del cliente. Las etiquetas, los controles y los importes usan la fuente del sistema.

El escritorio y el móvil comparten el logo, las fotografías de producto y las acciones disponibles. La navegación pasa a un cajón en pantallas pequeñas y las tablas conservan su desplazamiento horizontal.

**Key Characteristics:**

- Navegación verde y superficies cálidas con temas claro y oscuro.
- Jerarquía tipográfica contenida, cifras tabulares e iconos de línea.
- Navegación reconocible, controles consistentes y foco visible.
- Elevación reservada principalmente a superposiciones y movimiento breve.

Los tokens viven en `app/client/tokens.css`. Las hojas del espacio de trabajo, el acceso, la ficha de cliente y los formularios concretan su aplicación.

## Colors

Los dos temas comparten las variables CSS. El tema oscuro sustituye los valores bajo `data-theme="dark"`. Las rampas del panel de diseño muestran variaciones tonales de cada color.

### Primary

- **Verde de acción** (`accent`, `accent-hover`, `accent-soft`, `on-accent`): botones principales, enlaces, selección y sus fondos. El tema oscuro adapta tanto el acento como el texto sobre él; no basta con invertir el fondo.
- **Verde de foco** (`focus`): contorno de navegación por teclado y búsqueda activa.

### Secondary

- **Verde de operación completada** (`success`, `success-soft`): pagada, entregada, cerrada y confirmaciones.
- **Ámbar de trabajo pendiente** (`warning`, `warning-soft`): borradores, pendientes y pagos parciales.
- **Rojo de error o cancelación** (`danger`, `danger-soft`): alertas y estados que requieren atención.

### Neutral

- **Lienzo marfil** (`canvas`) y **riel verde** (`rail`): separan la página de su navegación.
- **Superficie clara** (`surface`), **superficie de apoyo** (`surface-subtle`) y **respuesta al puntero** (`surface-hover`): paneles, cabeceras de tabla y estados interactivos.
- **Tinta** (`ink`) y **texto secundario** (`muted`): datos principales, contexto, etiquetas y ayudas.
- **Línea** (`border`, `border-strong`): límites, divisiones y respuesta de controles; `scrollbar` mantiene visible el desplazamiento.
- **Velo** (`overlay`): separa diálogos y cajón móvil del espacio que queda detrás.

**The Estado con palabra Rule.** El color acompaña una etiqueta o un mensaje comprensible: Pagada, Pendiente, Entregada, error o confirmación. No sustituye esa información.

**The Acento de acción Rule.** Usar el verde para actuar, seleccionar y enfocar. Reservar la tinta y los tonos neutros para la lectura.

## Typography

Georgia se utiliza en el acceso, en los títulos de página y en el nombre de la ficha del cliente. La navegación, los controles, las tablas y las etiquetas usan la familia del sistema. Las fuentes son locales.

Los pesos moderados y las cifras tabulares permiten comparar importes y distinguir los títulos de los datos.

### Hierarchy

- **Display:** solo la introducción del acceso, según el rol `display`; ancho de párrafo limitado a (36ch). En móvil se oculta esa introducción.
- **Headline:** títulos de página y acceso, según `headline`; la página baja a (2rem) en móvil. El título del formulario de acceso usa (2.25rem).
- **Title:** títulos de sección según `title`; en móvil, los de cabecera de sección bajan a (1rem). El título del diálogo usa (1.25rem). Los nombres de producto usan (0.875rem), peso (650).
- **Body:** texto operativo habitual según `body`. La raíz es (16px); la introducción del acceso usa (1rem), su ayuda de formulario (0.9375rem) y las tablas (0.875rem) con interlineado de celda (1.4). No existe una escala geométrica única impuesta.
- **Label:** etiquetas de formulario según `label`; navegación y pestañas usan (0.875rem), peso (500) o (600), y selección de navegación (650). Ayudas y estados recurren a `caption`. No convertir etiquetas en titulares en mayúsculas espaciadas.
- **Metric:** importes del resumen según `metric`; móvil fija (1.375rem). Las cantidades de producto usan (1.5rem), interlineado (1.3).

**The Cifras alineadas Rule.** Importes, métricas, tablas y contexto numérico usan cifras tabulares para facilitar la comparación.

## Layout

El espacio parte de un riel fijo lateral de (244px), cabecera persistente de (64px) y contenido con ancho máximo de (1660px). El contenido tiene relleno de (30px 32px); el título y sus acciones comparten una fila cuando caben. Los paneles usan el espaciado `panel`; los huecos habituales están entre `md` y `section`. Es un ritmo práctico de valores pares, no una cuadrícula rígida de ocho puntos.

En escritorio, el resumen agrupa cuatro métricas dentro de una superficie dividida; los productos comparten una superficie dividida en columnas y los paneles inferiores combinan una columna flexible con una de (280px). Los pendientes forman una banda operativa con enlaces a producción y entregas. Estas son composiciones del resumen, no una obligación para cada sección.

- Hasta **1250px**: riel de (220px), contenido y cabecera con (26px) laterales, inventario en dos columnas, panel auxiliar de (250px) y título de pendientes sobre sus dos acciones.
- Hasta **1000px**: el título permite salto de fila; métricas en dos columnas, paneles del resumen y balance en una columna; se oculta el contexto numérico de cabecera.
- Hasta **760px**: riel convertido en cajón de ancho `min(300px, calc(100vw - 48px))`, contenido sin margen lateral y relleno de (24px 18px). Cabecera de (60px), acciones distribuidas y controles táctiles de al menos (44px). Métricas e inventario siguen en dos columnas, tarjetas de producto verticales, pendientes y formularios en una. Las tablas y pestañas mantienen desplazamiento horizontal; no se comprimen sus columnas hasta volverlas ilegibles.

Los diálogos usan `min(1040px, calc(100vw - 48px))` y un máximo de (90dvh); en móvil, ancho `calc(100vw - 24px)` y (94dvh). El cuerpo desplaza su contenido; el pie de acciones es opaco, llega a los bordes y ofrece margen de lectura al desplazarse. La corrección final conserva Notas, Condición y Entrega alcanzables y visibles.

Los registros de venta, pago, gasto, producción y ajuste de inventario agrupan sus
campos por tarea en tarjetas consecutivas. Cada cabecera combina icono de línea,
título y contexto breve; el grupo central usa `accent-soft`. Separación de (26px) en escritorio y (18px) en móvil,
cuerpo de (20px), reducido a (16px) en móvil. Producción conserva cuatro grupos
por su densidad. Las tablas desplazan dentro de su grupo; los costos adicionales
usan filas divididas, sin otra tarjeta anidada.

## Elevation & Depth

El espacio de trabajo se organiza con tono, bordes y divisiones; las tarjetas ordinarias no se levantan al pasar el puntero. Diálogo, cajón móvil abierto y confirmación flotante usan sombras suaves. El velo de diálogo desenfoca el fondo (4px). Las fotografías de producto existentes conservan una sombra de recorte tenue (`drop-shadow(0 5px 3px #0000000c)`); no es una sombra general de tarjetas.

### Shadow Vocabulary

- **Diálogo y cajón:** `elevation-dialog` del código, (0 20px 68px #17281b36) en claro y (0 20px 68px #00000066) en oscuro.
- **Confirmación:** `elevation-toast`, (0 6px 24px #17281b26) en claro y (0 6px 24px #0000004d) en oscuro.

**The Plano en reposo Rule.** Separar superficies ordinarias mediante tono y borde; reservar la elevación estructural para elementos que se superponen al trabajo.

## Shapes

Los controles tienen esquinas contenidas (`control`); las superficies amplias, esquinas más suaves (`surface`). La navegación usa `nav`, las etiquetas de estado `tag` y los recuadros de apoyo `inset`. Los diálogos usan `dialog` en escritorio y (14px) en móvil. Bordes finos de (1px), sin contornos decorativos gruesos; el destino activo utiliza un fondo salvia en la barra lateral y una línea inferior de (3px) en las pestañas.

Iconos de línea mediante SVG de Lucide, generalmente entre (15px) y (24px), con texto o nombre accesible para las acciones. El avatar de usuario es una inicial dentro de un círculo; esa inicial identifica a la persona, no sustituye un icono de acción.

## Components

### Buttons

Controles directos y consistentes. El primario usa el acento y `on-accent`; el secundario conserva superficie y borde; los enlaces de texto eliminan el contenedor. Relleno base (10px 15px), mínimo (40px), cabecera y pie de formulario (42px), y móvil (44px). En el acceso, campos y botón alcanzan (46px).

Al pasar el puntero, el primario usa `accent-hover`; los demás usan `surface-hover` y borde más marcado, y el enlace se subraya. Al pulsar se desplazan (1px) verticalmente. Deshabilitados: opacidad (0.5) y cursor no permitido. El foco visible es un contorno de (2px), separado (3px), con `focus`.

### Chips

Etiquetas informativas, no botones de filtro: fondos semánticos suaves, texto del mismo estado, relleno (4px 8px), sin borde visible y radio `tag`. El estado sigue escrito; una etiqueta no recibe animación ni foco si no es interactiva.

### Cards / Containers

Los paneles usan borde y radio `surface`. Los productos comparten una superficie con divisiones interiores. El panel usa `panel` de relleno y baja a `mobile-panel`; el producto usa (20px 16px), cambia a (18px 22px) en el tramo intermedio y (18px 16px) en móvil. Las métricas agrupadas comparten recipiente y divisiones interiores. Las filas de tabla responden al puntero con `surface-subtle` en una transición breve.

La ficha reúne el nombre, las acciones y cinco indicadores sobre un fondo común. El contacto presenta etiquetas y valores por pares. Las sedes y la actividad se leen en filas separadas. En móvil, los indicadores pasan a dos columnas y el contacto a una.

Las cabeceras ordenables mantienen un botón de (44px) con (2px) de relleno vertical en su celda. En la exportación de entregas, cada cliente tiene una casilla y cada parada indica sede, fecha y carga.

### Inputs / Fields

Superficie sólida, borde fino, radio `control`, relleno (10px 11px), mínimo (42px). Etiqueta visible sobre el campo, separado por (7px); en móvil los caracteres de entrada usan (16px) y mínimo (44px). El foco cambia el borde a acento y añade el contorno visible sin brillo. La búsqueda aplica su contorno al conjunto (`focus-within`, separación de 2px), no duplica el del campo interior. Los errores muestran mensaje con fondo y tinta de peligro; la espera de acceso deshabilita campos y cambia el texto de la acción.

El registro de producción usa una tabla de siete columnas. El precio permanece
en lectura con lápiz; descuento opcional por fila; cobro al teórico neto destacado
con `accent-soft` y texto Automático o Valor ajustado. Restablecer recupera el
cálculo automático. Pagado/Pendiente siempre lleva texto y control independiente.
El editor de precio tiene Aplicar/Cancelar y equivalentes Enter/Escape sin cerrar
el diálogo; todas las acciones permanecen dentro del desplazamiento de la tabla.

Los nombres comerciales en producción y el selector de venta incorporan un
marcador de (12px) inmediatamente después del nombre. Nutrelin: (#DDB83E),
Hi-Performance: (#2F926C), Potripregnant: (#C74A8A), BASE: (#F2F1EC) con borde
`border-strong`. Son identificadores secundarios; no reemplazan nombres ni estados.

### Navigation

La barra verde presenta la sección activa sobre un fondo salvia, con texto oscuro y peso reforzado. Botones de (44px) de alto en escritorio y (46px) en cajón móvil; puntero sobre superficie de respuesta. Las pestañas desplazan horizontalmente, conservan su texto y señalan la selección con color y línea inferior; representan navegación de página y usan `aria-current`.

El cajón entra desde la izquierda. Se cierra con botón, fondo exterior, Escape, selección de sección o gesto táctil hacia la izquierda de más de (70px), con desviación vertical menor de (45px). Mantiene desplazamiento vertical nativo (`touch-action: pan-y`), bloquea el fondo, contiene Tab y restaura el foco al cerrar. El gesto complementa los controles visibles.

### Empty / Feedback / Dialog

El vacío combina el icono Inbox de línea sobre el fondo de selección suave, mensaje legible y acción cuando existe; no usa glifos decorativos. Carga, error y confirmación nombran el estado. La confirmación flotante usa texto, icono de validación y `role="status"`; errores usan alerta cuando corresponde. Los permisos se expresan mediante las acciones disponibles, conservando las reglas del producto.

Las transiciones de controles duran (120ms); diálogo, cajón y confirmación usan (220ms) y `cubic-bezier(0.16, 1, 0.3, 1)`. La entrada de diálogo desplaza (10px) y la de confirmación (8px), con opacidad. No se anima cada tarjeta. Con `prefers-reduced-motion: reduce`, se eliminan animaciones y transiciones, el desplazamiento vuelve a automático y el botón no se mueve al pulsar.

El diálogo conserva su contenido al salir: se desvanece con el velo y se desplaza
(6px) durante (120ms), sin aceptar otra interacción, antes del cierre nativo y la restauración del foco. Una
apertura nueva interrumpe esa salida. Los formularios seccionados y los estados
que aparecen al seleccionar datos o agregar costos entran en (220ms), con
desplazamientos de (4–6px). El movimiento reducido omite estas secuencias y cierra
inmediatamente; no oculta contenido ni confirmaciones.

## Do's and Don'ts

### Do:

- **Do** reutilizar las variables semánticas y verificar la superficie en claro y oscuro.
- **Do** conservar foco visible, etiquetas, cifras tabulares y estados escritos.
- **Do** adaptar la estructura en los tres puntos de corte y mantener controles táctiles alcanzables.
- **Do** ofrecer botones y teclado equivalentes al gesto del cajón y respetar movimiento reducido.
- **Do** conservar el logo y las fotografías de producto originales con su procedencia, sin modificar sus píxeles.
- **Do** mantener acciones de formulario opacas y contenido desplazable completamente alcanzable.

### Don't:

- **Don't** afirmar afiliación con Microsoft o Apple al aplicar las referencias aprobadas.
- **Don't** confundir venta, entrega y pago mediante etiquetas o estados visuales.
- **Don't** añadir elevación a cada tarjeta ni animar toda la cuadrícula al entrar.
- **Don't** usar el color como única explicación de estado o convertir acciones en glifos de texto.
- **Don't** reintroducir grandes bloques promocionales, marca repetida sobre títulos o pequeños titulares decorativos.
- **Don't** inventar imágenes, métricas, certificaciones o restricciones comerciales para completar una pantalla.

No canonizado: las reglas antiguas sin uso de titulares pequeños espaciados que aún conserva `globals.css`, y el espaciado heredado del marcador de producto BASE, no son patrones para nuevas superficies. Se documenta el resultado efectivo de la cascada; el antiguo solapamiento del pie de formulario está resuelto según el veredicto final y no se convierte en una regla visual.
