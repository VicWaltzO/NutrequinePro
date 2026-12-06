# NQP26-14 · Validación visual y accesibilidad básica final

Inspección directa del coordinador de cuatro capturas del Chrome final, sobre el mismo árbol/commit 87045d8be85dce589f160de6235e326619fc0979: `04_EVIDENCIAS/NQP26-14/outputs/frontend-08/2026-11-01T11-33-04-693Z-8819d7f6/nqp14-sites-*.png`.

- 1440×1000 claro/oscuro: etiquetas y valores legibles; foco azul visible; advertencia, radios/consentimiento y acciones diferenciados.
- 390×844 claro/oscuro: selector dentro del ancho disponible, texto/foco legibles y acciones persistentes. Parte de advertencia y controles queda bajo el pliegue del body desplazable, no simultáneamente visible. La prueba D10 completa también valida uso y posiciones móviles al desplazarse.
- Sin desbordamiento horizontal observado; chequeo automatizado adicional de scrollWidth.

Full03 final38/38: teclado Home/ArrowDown/Enter/Tab/Space, foco, nombres accesibles y roles donde existen controles. FormulaForm tiene Insumo N por fila; lint jsx-a11y aprobado. La prueba corporativa verifica gesto táctil real CDP tras foco, transición terminada y hit-test del punto inicial; misma aserción de cierre, sin aumentar timeout.

Son accesibilidad básica y viewport emulado, no auditoría WCAG completa ni lector de pantalla/dispositivo físico. Un select cerrado no muestra popup nativo: orden comprobado por DOM real/selección/payload. Capturas representativas, no inspección individual de64contextos ni todas las combinaciones. Las capturas de intentos previos se preservan con su procedencia, sin presentarlas como suites aprobadas.
