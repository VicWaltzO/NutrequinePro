# NQP26-13 — Revisión técnica posterior · NutrequinePro

**Dictamen:** **CONFORME DOCUMENTAL CON LÍMITES VISUALES EXPLÍCITOS**. Inventario apto como contrato de entrada de NQP26-14; no acredita implementación A–Z, aceptación empresarial ni despliegue.

**Fecha de revisión:** 2026-11-01. **Repo:** `VicWaltzO/NutrequinePro`. **Origen:** los archivos NQP26-13 adjuntos por el usuario y consultas de lectura del conector GitHub; no se han ejecutado suites localmente ni modificado el repositorio.

## 1. Comprobaciones independientes

| Control | Dato comprobado | Alcance de la evidencia |
| --- | --- | --- |
| Matriz NQP26-13 | **34/34 APROBADO** | Inspección CSV adjunto: 34 filas, estados APROBADO. |
| Inventario | **64 filas, 23 campos, 64 IDs únicos** | CSV adjunto; sin valores vacíos. |
| Clasificación | **41 NOMINAL_AZ, 2 AGRUPADO_AZ_INTERNO, 20 SECUENCIA_NEGOCIO, 1 CRONOLOGICO** | Conteo propio sobre las 64 filas. **43 contextos objetivo / 21 excepciones**. |
| Fuentes | **31 declaraciones consumidoras de select** (28 compartidas, 3 nativas), más Check filtrable, mes y radios | Traza documental de conciliación y revisión independiente; inspección de componentes representativos en GitHub. |
| Diff PR #25 | **6 archivos** bajo `app/docs/actualizacion-seguridad/`; **0 archivos runtime** | GitHub, lista de archivos del PR. |
| PR #25 | **OPEN, draft=true, merged=false**, head `9ee058311fa1a60da613bfc277bf9e24cd0364ee` | Estado vivo consultado el 2026-11-01. No se fusionó. |
| CI del SHA final | Run de PR **41271314130**, success; run push **41271300335**, success | Pasos `npm run verify` y `npm run test:e2e` success, observados por conector GitHub. |
| Verificación local reportada | **427 PASS + seis TODO I14–I19; 36/36 E2E** | Resultado comunicado por Codex, *no* nueva ejecución de ChatGPT. |
| Revisión independiente de Codex | Sin hallazgos abiertos; cuatro incidencias documentales corregidas | Revisor inspeccionó código y CSV; **no** ejecutó navegador ni suites, ni formalizó una GitHub Review. |
| Conciliación NQP26-12 | 300 entradas: siete idénticos, 291 copiados, dos ausentes; dos ZIP originales extra | Manifiesto y reporte aportados por Codex; **no** acceso directo a la unidad C: desde ChatGPT. |

## 2. Examen técnico de contrato y código

Se inspeccionaron muestras reales del repositorio para contrastar riesgos: `shared/ui/Select.tsx`, `client/admin/RecordFilters.tsx`, `CustomerSiteFields.tsx`, `FormulaForm.tsx`, `CostRows.tsx`, `PaymentFields.tsx`, `ProductFields.tsx`, `SaleForm.tsx` y `ExpenseFields.tsx`. El `Select` compartido recibe `options` en orden del proveedor y distingue `string → label(code)` de objetos `{id,name} → name`; por ello **ordenar por ID o transformar el estado compartido es incorrecto**.

1. **Cumplimiento nominal:** NQP26-14 tiene **43 contextos por implementar o demostrar**, incluidos los dos agrupados de sedes de ventas, que ya tienen orden natural interno. Se distinguen *contextos* de *declaraciones reutilizadas*; no se debe sumar 43 implementaciones de componentes independientes.
2. **Excepciones:** 20 secuencias operativas y un selector temporal conservan orden lógico. Los placeholders, `OTHER` y valores fijos se preservan en sus posiciones definidas, sin alterar el conteo de 64.
3. **Preservación de identidad:** `CustomerSiteFields` usa `new:index` sobre el array fuente `new_sites`; jamás ordenar el array y luego utilizar los índices antiguos. `FormulaForm` usa el primer producto/ingrediente de la fuente como valor por defecto: ordenar la proyección de opciones **no** puede modificar ese default. `ProductFields` tiene reglas dependientes de BAG/BOTTLE/UNIT que no deben cambiar.
4. **Accesibilidad previa:** el `<select>` de insumo en `FormulaForm` carece de nombre accesible propio, detectado en la auditoría. Acreditar la deuda; una corrección mínima directa con prueba puede proponerse en NQP26-14, pero no debe ocultarse como producto del inventario ni alterar lógica de formulación.
5. **Cobertura:** las 107 rutas/estados SSR con hooks inertes prueban alcance documental y ausencia de mutaciones en esas simulaciones, no interacción real ni permisos efectivos del modal directo. La tarea 14 requiere E2E real sobre grupos, alta rápida, recargas, roles y formatos móviles.

## 3. Hallazgos y pendientes

- **Bloqueantes actuales para cerrar NQP26-13:** ninguno demostrado en el alcance de inventario. **PR #25 sigue abierto/draft**; aceptación técnica no concede autorización para fusionarlo.
- **P2 funcional futuro:** `new:index`, defaults dependientes de catálogo y grupos; deben cerrarse por pruebas NQP26-14.
- **P3 documentales:** la integridad del contenido local se sustenta en manifiestos SHA256 suministrados; dos rutas antiguas ausentes están consignadas, no equivale a pérdida demostrada de evidencia. Conservar los originales sin sobrescritura silenciosa.
- **Límite:** no he repetido npm verify/E2E localmente, ni inspeccionado visualmente cada selector en navegador real. La revisión del código GitHub fue selectiva, no una auditoría íntegra de los 64 renderizados.

## 4. Dictamen y continuidad

**NQP26-13 CONFORME DOCUMENTAL, 34/34 aceptados en su alcance.** Autorizar *preparación de la implementación* NQP26-14 no significa autorizar integración, despliegue ni datos empresariales. La matriz de 64 contextos seguirá siendo fuente congelada y cada delta deberá reconciliarse antes de declarar 43/43.

**Importante:** si PR #25 sigue abierto, recomendar PR NQP26-14 **apilado sobre su rama documental** con worktree propio; si #25 ya fue fusionado al comenzar Codex, rama independiente desde `origin/main`. Al integrarse #25, revalidar base y retarget sin duplicar commits; nunca fusionar ningún PR automáticamente.

**Ruta documental única del usuario:** `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`, con `03_REPORTES`, `04_EVIDENCIAS` y `05_BITACORA`.
