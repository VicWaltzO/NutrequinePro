# NQP26-40 · Bitácora de ejecución de la orden técnica

**Fecha de registro** 24 de noviembre de 2026, America/Bogota  
**Rama** `codex/nqp26-40-auditoria-final`  
**Base de origin/main** `18bfba0068a9281c340e9e38949ec6b7e27b6437`  
**Candidato local** `569b7cfbe2ea3a306a01350083d860895f8c354c`

Se ejecutó la solicitud del usuario. La orden, las fichas y la matriz recibidas
aportaron criterios de auditoría. Se conservaron sus textos como fuentes en el ZIP.
La orden final de publicación se limita a un PR en borrador condicionado a los
controles y requiere revisión humana antes de cualquier integración.

## Secuencia

1. `git fetch origin main`, consulta a GitHub de los PR #51 y #52 y
   `git merge-base --is-ancestor 18bfba00 origin/main`. Se creó un worktree
   gestionado independiente y se comprobaron AGENTS, plataforma, rutas, scripts y esquema.
   El diagnóstico previo fue preservado con SHA-256
   `665cb7e5d39be5510369c5ad839316c849322aefa113d44c5eabb417b12aa032`.
2. Se leyó la ficha de cierre del ZIP interno y se contrastaron el plan maestro,
   las fuentes UX/operativa y la historia Git. Se registraron 85 controles,
   25 condiciones, 54 reglas y 41 tareas. Los seis TODO I14–I19 quedaron intactos.
3. Desde `app/` se ejecutó `npm ci` con el lockfile. Los avisos de deprecación
   y scripts transitorios de esbuild quedaron en `01-npm-ci.log`.
4. Se ejecutó un primer `verify` de exploración y se inició el ciclo de correcciones.
   Ese ciclo se solapó con cambios incompatibles en el tiempo y registró una importación
   de módulos fallida. También registró el cambio transitorio del faltante bruto y
   la diferencia legítima de estado financiero al mostrar el historial. Se mantiene íntegro en
   `02-verify-base.log`. La auditoría usó ejecuciones posteriores para acreditar el SHA.
5. Se reprodujeron rectificación financiera, stock con peso imposible, repetición
   de USER_SAVE e importación incoherente de molino sobre datos sintéticos. Se
   ajustaron únicamente las rutas afectadas y se repitieron los casos dirigidos.
   La revisión independiente confirmó el diagnóstico original de faltante y los
   tres ajustes de consistencia que revisó.
6. Se ejecutaron `npm run check`, `check:node`, `check:client`, `lint`,
   `format:check`, `build` y `check:distribution`. El primer reintento de
   build con procesos superpuestos obtuvo EPERM en Windows. Se documentó y se
   repitió de forma secuencial. La única huella modificada corresponde al campo de
   auditoría del detalle de venta. El resto de las referencias se conservó.
7. Se ejecutó `npm run verify` en el candidato y `npm run test:e2e` tras build
   fresco con Chrome. Se verificó el módulo local mediante `package:module`,
   pruebas HTTP de loopback y recuperación sintética. Dos ensayos de empaquetado agotaron sus límites durante la copia e inventario. Se
   conservan `07a-paquete-timeout.log` y `07b-paquete-timeout.log`, y el resultado de la repetición.
8. Se revisaron el delta preparado, `git diff --check`, el manifiesto de fuente y el
   inventario de distribución. El commit describe los cambios de auditoría. Las
   evidencias y archivos locales se conservaron fuera de Git.
9. Se reconstruyó el ZIP fuente dos veces desde el mismo commit. Se verificaron
   los CRC y el SHA-256 individual de cada miembro de las evidencias. Las rutas
   personales se sustituyeron en los logs sin suprimir líneas ni resultados.

La validación se repitió con registros persistentes tras reanudarse el entorno. El ZIP conserva los primeros fallos recuperados y los resultados de las nuevas ejecuciones.

## Resultado y siguiente autorización

Candidato técnico validado para revisión humana. [PR #53 en borrador](https://github.com/VicWaltzO/NutrequinePro/pull/53) · [CI push, success](https://github.com/VicWaltzO/NutrequinePro/actions/runs/45475955725) · [CI pull_request, success](https://github.com/VicWaltzO/NutrequinePro/actions/runs/45476028418) · [Revisión Codex GitHub, completed](https://github.com/VicWaltzO/NutrequinePro/pull/53#issuecomment-7142915907).

**Archivo de evidencia** `NQP26-40_EVIDENCIAS.zip` con 123 miembros inventariados y un manifiesto.  
**SHA-256** `b73bf56021179ec561b91f60c6d5be025dbd4863657cbde9614cfce0b6e1ee11`  
**Código fuente** 662 archivos, SHA-256 `938507b631b36842ad9b45de26c67c96fc54d756270d96da0623a119f6cc1b0d`.

- [Reporte técnico](../03_REPORTES/NQP26-40_REPORTE.md)
- [Matriz de trazabilidad](../03_REPORTES/NQP26-40_MATRIZ.csv)
- [Evidencias](../04_EVIDENCIAS/NQP26-40_EVIDENCIAS.zip)

El trámite de revisión técnica de ChatGPT y la autorización humana expresa
permanecen pendientes. No se autorizó ni ejecutó fusión, despliegue o intervención
sobre servidores, dominios o bases empresariales.
