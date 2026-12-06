# NQP26-36 — Orden condicional para Codex

**Tarea oficial:** Dos clases de alertas de microinsumos.  
**Prioridad:** P1 · Fase 13 · Referencias R44 y R45.  
**Dependencias oficiales:** NQP26-20, NQP26-24, NQP26-26.  
**Matriz complementaria:** 47 controles A36-01…A36-47, subordinados a ficha oficial.

## PUERTA 0 — verificación obligatoria en vivo

1. Reconsultar GitHub y origin/main. El PR #48 fue visto **MERGED** en `2536fba1f53900084ad87312bc81dedec7a96d5e`, el 15/11/2026 21:31:26 de Perú. No confiar en la captura o informe anterior.
2. Confirmar que el último review Codex del SHA `3c627940b3fff951c8b06b18966a7166953aad8f` terminó sin P0–P2. En última lectura el recibo inicial no tenía hallazgos mayores, pero una segunda revisión figuraba `running` tras marcarse ready. Si sigue así, limitarse al diagnóstico de lectura y **BLOQUEADO_REVISION_CODEX** para cambios funcionales.
3. El hilo P2 original PR #47 permanecía abierto. Registrar referencia al PR #48/SHA de remediación, comprobar que no subsiste un hallazgo funcional; el hilo administrativo no debe usarse para reabrir código corregido sin evidencia.
4. Leer `AGENTS.md`, `app/AGENTS.md`, ficha oficial `Kit/02_TAREAS/NQP26-36.md`, R44, R45 y contratos implementados de apertura (20), fórmulas (24), orden (26), asignaciones (27), consumos (28), sustituciones (25), rectificaciones (34) y compras corregidas (35/HF01).
5. Diagnosticar el comportamiento existente de `evaluatePreparation` y `preparationOverview` antes de programar; comprobar si se reutiliza. Crear worktree independiente desde main actualizado después de superar los controles.

## RESULTADO EMPRESARIAL OBLIGATORIO

**Dos alertas distintas y complementarias:**

**Preventiva:** para cada microinsumo que participa en alguna de las **dos fórmulas activas**, umbral = `20 × max(dosis en ROSADO, dosis en VERDE_AMARILLO)`. No sumar ni promediar dosis de familias. No vigilar ingredientes agotados que dejaron de formar parte de fórmulas activas. No incluir versiones históricas ni sustitutos reemplazados en advertencia preventiva.

**Por orden:** evaluar exclusivamente las preparaciones/órdenes pendientes, usando su versión `formula_id` ya guardada. Informar faltantes reales por ingrediente y orden, considerando compromisos y asignaciones. Una compra/confirmación/reversión/rectificación autorizada debe actualizar la evaluación, sin inventar reservas ni crear material.

## PRECISIÓN Y CONTRATOS VIGENTES

- Los campos `microFormulaLines.dose_grams` están expresados internamente en **gramos enteros**; los requerimientos por núcleo utilizan **centésimas de gramo** (`microFormulaRequirement`); `valuationHundredths` y `assignedHundredths` se expresan también en **centésimas de gramo**. No mezclar kg/g/0,01g.
- Las fórmulas activas se identifican por `microFormulaHeads.active_formula_id`; las órdenes por `microPreparations.formula_id`. Debe verificarse el contrato de políticas privadas antes de publicar contenido.
- Las existencias pueden originarse en apertura/ledger; no confundir `sin apertura`, `costo desconocido`, `saldo cero` y `stock insuficiente`.
- Las órdenes históricas pueden conservar fórmulas inactivas (su demanda es específica); eso NO significa que deban aparecer en la alerta preventiva.
- Compras de NQP26-35 y correcciones NQP26-34 actualizan el saldo prospectivo; las rectificaciones `AUDIT_ONLY` **no** devuelven stock.
- Las alertas no deben mutar tablas, emitir órdenes de compra ni activar reservas parciales I14–I19.

## ALCANCE EXCLUIDO

No anticipar NQP26-37 (matriz global de permisos), NQP26-38 (franja global minimalista y alertas agrupadas), NQP26-39 ni 40. Presentar ahora dos clases con separación clara y diseño sobrio; no rediseñar navegación global. No exponer recetas/dosis empresariales privadas en documentación, bundle ni logs. No usar datos reales, desplegar ni fusionar.

## PRUEBAS Y SEGURIDAD

Acreditar los 47 controles pendientes. Probar máximo de dosis, ingrediente exclusivo, sustituto fuera de receta, dos fórmulas activas, fórmula histórica de orden, asignaciones propias / de terceros, mezcla 10+10, pedidos con faltante, igualdad con umbral y déficit de 0,01 g. Pruebas de actualización tras compra, rectificación de compra, confirmación, devolución legal y cambio de fórmula activa. Confirmar GET sin escritura, permisos 401/403, integridad SQLite e importación adversarial si se cambia persistencia. E2E 1440/390 px, claro/oscuro, teclado/foco. Revisión independiente sin contexto, dos ciclos automáticos como máximo; solucionar P0–P2 y verificar ambas CI sobre SHA final.

## ENTREGA

Exactamente cuatro entregables en el directorio oficial:

`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

- `03_REPORTES/NQP26-36_REPORTE.md`
- `03_REPORTES/NQP26-36_MATRIZ.csv`
- `04_EVIDENCIAS/NQP26-36_EVIDENCIAS.zip`
- `05_BITACORA/NQP26-36_ORDEN_CODEX.md`

Abrir PR independiente **en borrador**, sin merge, despliegue ni acceso a bases empresariales. El resultado queda sujeto a revisión técnica posterior y aprobación humana.

### PROMPT CORTO DE EJECUCIÓN

Verifica la puerta 0; si el último review Codex sigue en curso, detén cambios funcionales y emite `BLOQUEADO_REVISION_CODEX`. Si está cerrado sin P0–P2, implementa NQP26-36 conforme ficha oficial, R44–R45 y los 47 controles adjuntos. Dos clases distintas: mínimo preventivo por ingrediente activo (20 × máxima dosis de dos fórmulas activas) y faltante por orden pendiente según su versión específica y compromisos. Reutilizar evaluación existente sin mutar historial/inventario, no adelantar NQP38. Verify, E2E, revisión independiente, ambas CI del SHA final. Cuatro entregables oficiales, PR draft, no merge/deploy/datos reales.


## Bitácora de ejecución

Puerta 0 superada: Codex completed sin hallazgos para 3c627940. Base integrada 2536fba1. Diagnóstico previo y worktree independiente; dos clases de avisos con lectura pura. Un ciclo por lint; revisión independiente sin P0–P2. Primer E2E concurrente detenido tras fallo de reinicio en recuperación heredada; reintento aislado registrado en evidencia.

SHA final: 1a64032df418384dc36352f6968e1e337018d1b7
PR borrador: https://github.com/VicWaltzO/NutrequinePro/pull/49

- pull_request: https://github.com/VicWaltzO/NutrequinePro/actions/runs/43803833024 — SUCCESS, SHA 1a64032df418384dc36352f6968e1e337018d1b7
- push: https://github.com/VicWaltzO/NutrequinePro/actions/runs/43803793265 — SUCCESS, SHA 1a64032df418384dc36352f6968e1e337018d1b7

Sin merge, despliegue ni bases empresariales. Revisión técnica posterior y aprobación humana expresa pendientes.
