# NQP26-12 · Revisión técnica posterior a la entrega

**Dictamen:** **CONFORME TÉCNICO, INTEGRADO EN `main` POR ACCIÓN EXTERNA.** No equivale a aceptación empresarial, ni autoriza despliegue, datos reales o activación de reservas. Informe elaborado tras estudiar los siete archivos adjuntos, conciliar las tres matrices con Python/CSV y examinar código y CI de GitHub de `VicWaltzO/NutrequinePro`.

## 1. Estado GitHub contrastado

- PR **#24**, `NQP26-12: ordenamiento tipado y accesible en todas las tablas`: **closed, merged=true**, fusión **2026-10-31T04:15:28Z** (2026-10-30, 23:15:28, Lima). El informe de Codex que afirma «draft/abierto» es una fotografía anterior, **no el estado vigente**.
- SHA funcional: `7e6d909a961589322812e8a6b120d4e2bc99a048`.
- SHA final del PR: `e2fe1f5113a8485af0e0b36a4c67e11bc1d3ff43`.
- SHA del merge: `fa6a7eadb95aca1d7fc6cd434c24854a76821ec0`.
- Workflow del SHA final: **41136580325**, `Calidad de Nutrequine Pro`, **completed/success**, comprobado conector GitHub.
- El diff del PR incluye **39 archivos**, principalmente utilidad reutilizable, consumidores UI, pruebas, estilos y documentos. No se ejecutó merge/despliegue desde esta revisión.

## 2. Conciliación material de las matrices adjuntas

| Verificación | Resultado |
| --- | --- |
| NQP26-12_MATRIZ_ACEPTACION | **36 de 36 APROBADO** (declaraciones y evidencias Codex) |
| NQP26-12_MATRIZ_COBERTURA_43_UI | **43 filas**: **42 APROBADO**, **FORMULA-EDITOR EXCLUIDO_CONTRATO** |
| Columnas elegibles en 43 UI | **208 SI** |
| Columnas no elegibles en 43 UI | **25 NO** |
| Seguimiento total de columnas | **268 filas**, **51 IDs de superficies** |
| Estados del seguimiento | **208 IMPLEMENTADO, 60 EXCLUIDO_CONTRATO** |
| PDFs | **8 superficies / 35 NO**; se preserva orden documental |
| Cuadre de no elegibles | **25 UI + 35 PDF = 60 NO** |

Se cotejaron recuentos, encabezados CSV, estados y conjuntos de IDs. **La conciliación prueba coherencia documental, no demuestra por sí sola interacción efectiva de cada columna**.

## 3. Evidencia funcional documentada

- Codex reportó verify-03: **427 PASS / 6 TODO I14–I19 / 0 FAIL**, con controles TS, lint, formato, build y distribución correctos.
- Codex reportó E2E-03: **36/36 PASS** sobre build final, cero omisiones y 0 fallos. Son resultados del agente principal; esta revisión no ejecutó las suites localmente.
- Revisión independiente ejecutó sus propios **47/47** tests dirigidos, diff --check e inspección de consumidores; no ejecutó E2E completo ni verificó cada render en dispositivo físico.
- El E2E global comprueba ascendente→descendente→inicial, teclado, foco y preservación de estado; los seis guardados sintéticos corresponden a acciones de prueba deliberadas, no al ordenamiento.
- El recorrido SSR inyecta un sustituto en la frontera `SortableTable` para inspeccionar accesores. **No equivale por sí solo a comprobar todas las interacciones reales**. El E2E cubre una muestra amplia, no el producto cartesiano de todos los roles, tablas y datos históricos.
- Un intento verify-02 falló por tres timeouts no diagnosticados definitivamente. La posterior ejecución completa verify-03 se informa correcta. Conservar ambos logs.

## 4. Contraste directo de código

Archivos contrastados en `main`: `app/shared/lib/table-sort.ts`, `app/shared/ui/SortableTable.tsx`, `ProductionCorrectionForm.tsx`, `ReconcileForm.tsx`, `table-sort-coverage.test.mjs`, además de rutas de consumidores.

**Conforme:**
- `sortRows` decora una copia y preserva `originalIndex`; no muta la entrada. Las claves de desempate son estables y los valores ausentes permanecen al final en ambas direcciones.
- `SortableTable` recibe datos y accesores, no inspecciona DOM ni intenta ordenar children arbitrarios. Usa encabezados semánticos, `<button type="button">` y `aria-sort` activo.
- El estado hace ciclo inicial → ASC → DESC → inicial; controles no elegibles conservan `<th>` sin botón.
- Los formularios de corrección/conciliación usan `originalIndex` para leer `a.products[i]` y actualizar la fila original pese al orden visual.
- La cobertura declarada conserva los ocho PDF sin ordenar y la superficie FORMULA-EDITOR íntegramente no elegible.

**Límites y mejoras no bloqueantes:**
1. La revisión independiente no hizo ensayo visual propio. Antes de usar UX-01 como referencia para nuevas tablas, mantener pruebas Chrome reales adicionales con casos de múltiples filas, empates y valores ausentes (P3 preventivo).
2. El indicador de rendimiento «10 000 filas en 8,92 ms» mide la utilidad pura en un entorno sintético; no representa tiempo de respuesta de la UI ni un SLA (informativo).
3. **La reorganización documental no está demostrada en el disco del usuario**. El reporte versionado sigue citando `C:/Users/vicve/Documents/ChatGPT/NQP26-12-entrega/`, ruta divergente de la carpeta oficial. Codex debe copiar y conciliar originales sin borrar evidencias (gobernanza P2 administrativa).
4. El resultado histórico D11-25 PARCIAL queda histórico; las 36 aprobaciones de NQP26-12 no reescriben NQP26-11 retrospectivamente.
5. La ausencia de «GitHub Review» formal es distinta del informe de revisión independiente adjunto; no confundir ambas evidencias.

## 5. Dictamen y gobierno

**Aprobación técnica de NQP26-12:** conforme por evidencia documental, consistencia de matrices, revisión de código selectiva, CI de SHA final y ausencia de hallazgos bloqueantes confirmados.

**Integración:** ya realizada en `main` antes de esta revisión. No retrotraer ni fusionar nuevamente. **Despliegue / datos empresariales / reservas:** no autorizados; el alcance permanece local.

**Controles posteriores:** centralizar los archivos históricos bajo la ruta oficial, mantener trazabilidad del PR/merge/CI, y continuar hacia **NQP26-13**, que es **INVENTARIO DE SELECTORES, NO implementación de orden A–Z**. NQP26-14 será la implementación.

## 6. Carpeta de trabajo obligatoria

`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

- `03_REPORTES`: diagnósticos, matrices, revisiones, inventarios.
- `04_EVIDENCIAS`: logs, capturas, fixtures externos sintéticos.
- `05_BITACORA`: registro de tareas, SHAs, aprobaciones, discrepancias.

No afirmar que esta carpeta está actualizada hasta cotejarla desde el equipo Windows. Las copias presentes en los adjuntos y en GitHub **no son prueba de su ubicación en C:**.

## 7. Fuentes

- Adjuntos NQP26-12: informe, diagnóstico, revisión independiente, contrato comparadores y tres matrices.
- GitHub PR #24 y workflow 41136580325.
- `NUTREQUINEPRO_PLAN_CODEX_2026-10-24.zip / Kit/02_TAREAS/NQP26-13.md`.
- `NUTREQUINEPRO_BACKLOG_UX_LOGISTICA_v1.1_2026-10-24(1).md`, UX-07, C.5–C.7.
