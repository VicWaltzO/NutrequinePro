# NQP26-25 — Reporte para revisión técnica

Fecha: 2026-11-12, America/Bogota. Estado: EN REVISIÓN, sin autorización de integración.

Se implementó la sustitución autorizada de microinsumos conservando identidades, existencias, consumos y costos separados. Una tanda 10+10 se representa mediante dos preparaciones vinculadas; cada una consume su receta exacta y conserva su propio cierre. La sustitución publica nuevas versiones futuras en ambas familias y no cambia órdenes pendientes automáticamente.

Una pendiente solo adopta la receta nueva tras consentimiento explícito: se conserva el original como supersedido y no ejecutable, se libera su asignación sin consumir y se crea una sucesora pendiente sin asignar. Las preparaciones confirmadas y sus ISSUE permanecen íntegros. La solución mínima fue autorizada expresamente por el usuario antes de cambiar reglas.

## Base y diagnóstico previo

PR39 confirmado MERGED; origin/main actualizado: eaf23197d08d5353535cc7d5a269a3012ec911b8. Worktree independiente y rama codex/nqp26-25-sustituciones. Diagnóstico previo 87b30a6838b74aa93569d1bea2ffe2ce748b5363. Commit final: b798cfde6e2be387991126b6edd613000490d1ba. PR en borrador: https://github.com/VicWaltzO/NutrequinePro/pull/40.

El chat se inició por error en RUS-30. Se trasladaron 25 archivos con 25/25 hashes idénticos al worktree gestionado de Nutrequine Pro. Se conservó la rama y el diagnóstico; el checkout original de Nutrequine Pro y sus cambios ajenos no se modificaron. La copia anterior quedó como respaldo y las pruebas posteriores usan el worktree definitivo.

## Implementado

- Política privada exacta, sin valores predeterminados, con identidades origen/destino y recetas completas aprobadas por familia. La ausencia de aprobación bloquea uso empresarial. No se cargaron recetas reales.
- Comandos MICRO_SUBSTITUTE, MICRO_ADOPT y MICRO_GROUP_LINK para ADMIN/OPERATOR; VIEWER solo consulta. La edición general de fórmulas sigue ADMIN.
- SQL 0008 aditivo: tres tablas con FKs, UNIQUE, CHECK y triggers. SQL 0000–0007 y cierre único 28 conservados. Las publicaciones conjuntas respetan el guard histórico de revisión por familia.
- Sesión/CSRF, auditoría real de autor/motivo/aprobación, CAS, replay por actor/payload y request_id. Colisiones globales de identidad de operación responden 409 sin escritura.
- Interfaz con comparación de recetas y consentimiento; reintento conserva request_id aun tras pérdida de respuesta. Grupos y costos visibles por preparación.

## Probado

- Verify completo: 614 casos, 608 PASS, seis TODO históricos, 0 FAIL. Tipos servidor/cliente/dominio, lint, formato, build y auditoría de distribución aprobados.
- E2E global después del build: 50/50 PASS, 0 FAIL/SKIP. Incluye 10+10, cancelación/consentimiento, red fallida y snapshots históricos.
- Revisión independiente final: 12/12 pruebas propias PASS, más cuatro aserciones de configuración. Dos procesos para publicar sustitución y dos para adoptar la misma orden asignada; un ganador, una reversión, un sucesor y cero ISSUE en adopción.
- SQLite real: upgrade desde 0007, respaldo y restauración sintéticos, hashes protegidos, integridad/FKs, rollback tardío, ataques SQL e inmutabilidad. Costos null/cero y precisión 0.01 g diferenciados.
- Ambas CI success sobre el SHA final exacto.
  - pull_request: https://github.com/VicWaltzO/NutrequinePro/actions/runs/43316221259 (run 43316221259, job 131524817416).
  - push: https://github.com/VicWaltzO/NutrequinePro/actions/runs/43316134056 (run 43316134056, job 131524522672).

Matriz: 53/53 controles técnicos aprobados en el alcance probado. No equivale a aprobación empresarial ni nutricional.

## Hallazgos corregidos e intentos

Revisión independiente: dos P1 (cabecera+2 incompatible con CAS, identidad SQL falsa) y cuatro P2 (sucesor SQL ajeno, comparación insuficiente antes del consentimiento, clasificación 422 de replay entre actores y retorno del foco). Todos corregidos y revalidados; ver actas y pruebas propias.

Se preservan los intentos fallidos. La suite inicial detectó cuatro expectativas obsoletas de pruebas tras añadir tablas/selectores; se actualizaron sin relajar contratos. Hubo restricciones del sandbox y latencia de permisos de acceso de Windows (ACL) y timeout de arranque E2E antes de llegar a la pantalla. El diagnóstico aislado confirmó arranque y cierre; el E2E25 usa plazo de arranque 180 s, sin omitir verificaciones de seguridad. El runner final se inició con afinidad de dos CPU para reducir paralelismo y después recuperó los CPU disponibles sin reiniciar ni alterar su configuración de pruebas; package.json y el conjunto de casos se conservaron. El primer snapshot paralelo incluía solo backend y el E2E global rechazó el arranque al faltar public-client. Se completó con el frontend del mismo código final, se verificaron 2107 archivos y se repitió la suite completa sobre esa copia fija. La ejecución final aprobada es la identificada en los logs finales, no los intentos anteriores.

## Fuentes y compatibilidad

|Fuente|Contrato preservado|
|---|---|
|Ficha 25, R01–R05/R52|Dos identidades, dosis aprobadas y nuevas versiones de ambas familias|
|R28 y NQP26-24/26|Fórmula histórica fijada y consentimiento antes de adoptar; original inmutable|
|NQP26-27/28 y SQL 0007|Compromiso sin consumo, cierre único y ISSUE/costo congelado|
|NQP26-23|Cantidad canónica centesimal, racionales y carry|
|AGENTS raíz/app y fuente A|Datos privados fuera del código, pruebas reales y PR sin integración|

## Pendiente y no comprobado

Pendientes revisión técnica posterior de ChatGPT y aprobación expresa del usuario. No fusionado, desplegado ni aplicado a bases empresariales. Sin reservas comerciales ni organización completa de jornadas NQP29. Los seis TODO I14–I19 permanecen intactos.

Pruebas con datos ficticios; móvil emulado. No se certifican dispositivos físicos, lectores de pantalla, WCAG integral, rendimiento empresarial ni equivalencias nutricionales. La revisión independiente no sustituye revisión humana.

Rollback: respaldo completo compatible y servidor detenido; nunca reabrir cierres ni borrar/recostear ISSUE.

## Entrega

Solo cuatro archivos oficiales NQP26-25_: reporte y matriz en 03_REPORTES, ZIP en 04_EVIDENCIAS y orden/bitácora en 05_BITACORA. El ZIP incluye fuentes, diff, pruebas, logs finales y fallidos, actas, capturas sintéticas y manifiesto SHA-256 sin auto-hash.
