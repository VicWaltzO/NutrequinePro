# NutrequinePro — candidato comercial RC1

## Identificación

- Rama de referencia: `codex/nqp26-41-importacion-autorizada`.
- Commit de referencia: `9691c7b0e6efbe364b8f8096bdc87f98ed733f6f`.
- Estado: candidato local para presentación y transferencia técnica; no desplegado.
- La revisión independiente se limitó al diff `7ccabf7..9691c7b`; no se repitió la auditoría general.

## Verificación

`npm.cmd run verify` — código de salida 0. Suites: 794 tests, 788 aprobados, 0 fallidos, 0 cancelados, 0 omitidos y 6 TODO históricos. También pasaron `check`, `check:node`, `check:client`, `lint`, `format:check`, `build` y `check:distribution` (2.129 archivos, 69 paquetes de runtime, 0 archivos privados y 0 paquetes retirados).

E2E focal: `REGRESSION_BROWSER_CHANNEL=chrome node --test tests/local-e2e/app-flows.test.mjs` — código 0, 16 aprobados, 0 fallidos, 0 omitidos. Cubre sesión, clientes, ventas, cobros/crédito, inventario, producción, gastos, balance, reinicio y restauración con datos sintéticos.

Revisión independiente localizada: no se demostró un hallazgo funcional o de seguridad abierto en H05. El historial conserva seis TODO que no bloquean la verificación.

## Funcionalidades disponibles

Autenticación local por roles; clientes y sedes; ventas contado/crédito y cobranzas; inventario; compras; gastos y balance; producción y cierres; catálogo, fórmulas, autorizaciones, preparación y movimientos de microinsumos; reportes; respaldos y restauración SQLite. La transferencia está compilada para Node/Fastify y loopback.

## Limitaciones conocidas

- No se recuperaron los paquetes empresariales de digitalización de microinsumos v0.1/v0.2 ni `NQP26-20_EVIDENCIAS.zip` del archivo ORG-01/`NQP26-ORG-01_RESPALDO_TEMPORAL`, `08_RESPALDOS` o las referencias de worktrees listadas. No se reconstruyeron dosis ni se accedió a bases empresariales.
- Queda pendiente cotejar la composición, nombres, alias e IDs reales con la fuente autorizada. Las fórmulas de la demo, si se incorporan, se identificarán como ficticias y no son aptas para operaciones reales.
- Requiere Node.js 24.18+, npm y Windows/Linux/macOS compatible con Node SQLite. En Windows se ha documentado el procedimiento de PowerShell y navegador Chrome. Primera instalación de dependencias necesita conexión; la operación posterior es local.
- El E2E focal no sustituye la matriz completa E2E de interfaz ni el cotejo de configuración empresarial.

## Instalación y transferencia

El paquete ejecutable incluye `app/` compilada y manifiesto de hashes; no incluye bases, usuarios, credenciales, `.env`, configuración privada, dependencias de desarrollo ni datos demo. El responsable externo debe verificar `TRANSFER-SHA256.txt`, copiar el módulo a una carpeta nueva, preparar por separado una base y credenciales autorizadas siguiendo `INSTALACION_LOCAL.md`, y comprobar que servicio y datos queden en ubicaciones privadas distintas. El servicio escucha solo en `127.0.0.1`; no exponerlo a LAN ni desplegarlo como servicio online sin el trabajo y autorización del responsable externo.

La instalación de demostración vive en `%LOCALAPPDATA%\NutrequinePro-RC1-Demo-9691c7b`; sus datos y credenciales privados están separados en el directorio hermano `%LOCALAPPDATA%\NutrequinePro-RC1-Demo-9691c7b-data`. Sus registros y fórmulas son sintéticos, se identifican en el README de la demo y no deben copiarse a una instalación empresarial.

La copia local preparada tiene 5 clientes, 4 ventas, 3 pagos, movimientos de inventario, 1 lote de producción, 2 gastos, 17 microinsumos, 2 fórmulas activas de muestra, 1 compra sintética de microinsumos y 1 preparación pendiente. El balance se deriva de esos movimientos de prueba. Sus credenciales se guardan solo en `ACCESO-LOCAL.txt` dentro del directorio privado hermano.

## Transferencia autorizada

Entregar el ZIP RC1 y este documento al responsable externo de implementación online. Antes de una operación real, ese responsable debe recibir la configuración empresarial validada por el responsable de negocio, preparar credenciales por canal privado, instalar en ruta nueva, respaldar y verificar la base autorizada, y documentar aceptación técnica. Este candidato no está desplegado, no contiene configuración empresarial y no autoriza publicación o carga de datos reales.
