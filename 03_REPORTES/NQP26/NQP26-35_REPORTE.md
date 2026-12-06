# NQP26-35 · Correcciones auditables de compras confirmadas

**Estado: PENDIENTE_REVISION_CHATGPT.** Implementación técnicamente verificada;
50/50 controles VERIFICADO_TECNICO, sin P0–P2 abiertos identificados por revisión
independiente tras dos ciclos. Esto no certifica ausencia universal de defectos.

PR independiente DRAFT: [PR #47](https://github.com/VicWaltzO/NutrequinePro/pull/47)
Base main: `c2d22d1bbc21bfdcfddb045c6b18ff46a8fd1837`. SHA final: `7c873859da5e9d1d0bd4e398cdf0af70e0812576`.
GitHub sincronizado mediante push de la rama propia; sin fusión ni despliegue.
Revisión CODEX solicitada: [comentario](https://github.com/VicWaltzO/NutrequinePro/pull/47#issuecomment-6900475132).

## Resultado y contrato

Corregir 25 kg → 20 kg aplica una sola diferencia de −5 kg si el saldo libre la admite,
conservando comprobante, proveedor/referencia/fecha original y gasto vinculado.
Líneas versionadas y snapshots antes/después conservan importes originales.
El gasto pasa de S/250 a S/200 sin otro gasto. Precio solo registra delta económico
con cantidad física cero; factura multirrenglón corrige solo los libros afectados.
Descuentos siguen explícitos por artículo y total. Flete conserva gasto LOGISTICS
independiente. Los históricos anteriores al corte no se convierten en recepciones.

Política solicitada y autorizada por el usuario: toda diferencia económica se aplica
prospectivamente al valor remanente. Ejemplo aprobado: 25 kg/S/250 menos consumo de 10 kg por S/100,
corregido a 20 kg/S/200, deja 10 kg/S/100. ISSUE, RETURN, costos de preparaciones,
cierres y ventas anteriores no se reescriben. Un saldo físico/económico imposible,
compromisos no cubiertos o valor sin stock rechaza atómicamente. No asientos nuevos.

ADMIN conserva el permiso de compras; OPERATOR/VIEWER consultan. Motivo, referencia,
fecha efectiva, versión/CAS, autor/rol/fecha de servidor y deltas quedan auditados.
Reintentos por actor/tipo/payload/request_id recuperan la misma respuesta sin duplicar.
Migración 0012 aditiva, sin tablas nuevas ni cambios en 0000–0011. Upgrade administrativo
requiere respaldo externo; el servidor no prepara datos ni migra al arrancar.

## Verificación real

- `npm.cmd run verify`: 731 casos: 725 PASS, 0 FAIL, 6 TODO históricos I14–I19; tres TypeScript, lint, formato, build y distribución (2123 archivos, 69 paquetes de runtime, 0 privados) aprobados; exit 0.
- `npm.cmd run test:e2e` después del build: 57/57 PASS, 0 FAIL, 0 SKIP, 0 TODO; Chrome, ejecución global completa posterior al build final; exit 0 (Chrome local).
- E2E propio 25→20: PASS, pérdida de respuesta y replay durable, foco/Tab/historia;
  cuatro capturas 1440/390 claro/oscuro revisadas, sin desbordamiento horizontal.
- Revisión independiente: 13/13 pruebas propias, NQP28 completo 6/6 PASS;
  dos ciclos cerraron cinco grupos P1. No se ejecutó un tercer ciclo funcional.
- SQLite real: upgrade 0011, dos procesos/conexiones, request igual/distinto,
  CAS, rollback de última sentencia, importación adversarial, integridad/FK,
  respaldo/restauración y conservación de tablas/costos históricos.
- HTTP: 401/403/409/422, CSRF/sesión, ADMIN/OPERATOR/VIEWER, GET sin escritura.
- Precisión: 0.01 g/0.5 g/1 g en consumos, cifras grandes, racionales y carry preservados;
  cantidades de compra mantienen el contrato NQP26-22 de gramos enteros.
- `git diff --check`, lint/formato/tipos/build/distribución incluidos en verify.

CI del SHA exacto:

- pull_request: [43754561667](https://github.com/VicWaltzO/NutrequinePro/actions/runs/43754561667) — SUCCESS; verify y E2E aprobados.
- push: [43754520938](https://github.com/VicWaltzO/NutrequinePro/actions/runs/43754520938) — SUCCESS; verify y E2E aprobados.

## Diagnóstico y alcance

PR46 ya fusionado; origin/main integra NQP26-34 en c2d22d1. Worktree independiente
con rama propia, sin tocar cambios previos del checkout original. La ficha oficial,
R49 y contratos 20/21/22/23/28/33/34 precedieron al código. DIAGNOSTICO_PREVIO.md y
AUTORIZACION_NEGOCIO.md preservan diagnóstico y decisión; GIT_DIFF.patch contiene
el alcance completo. Cambios en dominio, integridad/importación, migración 0012,
despachador/store/permisos, formulario e historial y pruebas sintéticas.

Los logs incluyen intentos iniciales y sus fallos reales, además del resultado final.
Una prueba HTTP se corrigió para volver a autenticar después de cambiar rol; una
prueba de teclado dejó de suponer que un date HTML tiene una sola parada Tab.
Una regresión NQP28 coincidió con edición de SQL y falló por hash; con SQL estable
pasó el archivo completo 6/6. El verify preliminar superado se interrumpió y no se
cuenta como verificación final. Un primer E2E global parcial se detuvo para evitar
solaparlo con el build final; la ejecución global final se hizo después del build. Se conservan los seis TODO históricos I14–I19.

Límites: datos exclusivamente sintéticos; no se inspeccionó ni migró base empresarial,
no auditoría contable formal, no certificación WCAG completa ni dispositivos físicos.
La importación detecta inconsistencias, no ofrece autenticidad criptográfica frente
a reescritura coordinada de toda la base. La revisión técnica y autorización humana
de integración siguen pendientes. Impeccable detectó sidecar de diseño preexistente
desactualizado; se preservó fuera de este alcance, detector UI final sin hallazgos.

## Entrega y hashes

Exactamente cuatro archivos oficiales:

- 03_REPORTES/NQP26-35_REPORTE.md
- 03_REPORTES/NQP26-35_MATRIZ.csv
- 04_EVIDENCIAS/NQP26-35_EVIDENCIAS.zip
- 05_BITACORA/NQP26-35_ORDEN_CODEX.md

SHA256 matriz: `29d0beb5f88aedc0dfc3fc027554011e9761ad023f9f7132b39a7ddd100466d8`
SHA256 orden: `0371c9a9bf662a482a5489a67ab3b2d2cb15937f8119480baa813836685d579a`
SHA256 ZIP: `df6ea1e175033a7ec56bc8430bb4f29d0d0d8f12076eeb3156d0906ae79a9bc5`

ZIP verificado: CRC correcto y 45/45 hashes del manifiesto válidos.
Sin bases, credenciales, datos reales ni paquetes de despliegue en los entregables.
El hash del reporte final se calcula al entregar junto con los otros tres archivos;
no se introduce un hash recursivo dentro del mismo archivo.
