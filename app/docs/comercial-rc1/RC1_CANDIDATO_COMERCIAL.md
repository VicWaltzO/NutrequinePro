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

- No se recuperaron los paquetes originales v0.1/v0.2 ni `NQP26-20_EVIDENCIAS.zip`. El usuario proporcionó una tabla maestra actualizada; sus 17 microinsumos y dos fórmulas se cargaron en la base local como referencias de borrador. No se reconstruyeron dosis ni se accedió a bases empresariales.
- Las fórmulas siguen sin publicar ni autorizar. Lipidol Prime a 0.15 kg permanece provisional en ambas; Proapak BRO y ATX requieren revisión técnica. La carga no crea compras, saldos, consumos ni movimientos.
- Requiere Node.js 24.18+, npm y Windows/Linux/macOS compatible con Node SQLite. En Windows se ha documentado el procedimiento de PowerShell y navegador Chrome. Primera instalación de dependencias necesita conexión; la operación posterior es local.
- El E2E focal no sustituye la matriz completa E2E de interfaz ni el cotejo de configuración empresarial.

## Instalación y transferencia

El paquete ejecutable incluye `app/` compilada y manifiesto de hashes; no incluye bases, usuarios, credenciales, `.env`, configuración privada, dependencias de desarrollo ni datos demo. El responsable externo debe verificar `TRANSFER-SHA256.txt`, copiar el módulo a una carpeta nueva, preparar por separado una base y credenciales autorizadas siguiendo `INSTALACION_LOCAL.md`, y comprobar que servicio y datos queden en ubicaciones privadas distintas. El servicio escucha solo en `127.0.0.1`; no exponerlo a LAN ni desplegarlo como servicio online sin el trabajo y autorización del responsable externo.

La WebApp local vive en `%LOCALAPPDATA%\NutrequinePro-RC1-Demo-9691c7b`. La base activa está en el directorio privado hermano `%LOCALAPPDATA%\NutrequinePro-RC1-Demo-9691c7b-master-data`; su configuración de arranque y credencial local se mantienen en `%LOCALAPPDATA%\NutrequinePro-RC1-Demo-9691c7b-data`. La base sintética previa se conservó aparte y no es la que carga la WebApp.

La base activa contiene 20 clientes, 6 sedes y 19 relaciones, más 17 microinsumos y dos fórmulas de borrador. Samanta Rodrigues y Francisco Polanco siguen sin sede asignada; CASCOPLUS no se creó como sede. No hay inventario, compras, ventas, pagos, gastos, movimientos ni encargos de producción. Estos datos empresariales locales no están incluidos en el paquete de transferencia.

## Transferencia autorizada

Entregar el ZIP RC1 al responsable externo de implementación online. El paquete no incluye las bases locales ni datos de clientes o fórmulas. Antes de publicación online o uso operativo, el responsable debe validar los datos maestros con negocio y el responsable técnico, aprobar expresamente las fórmulas, preparar credenciales por canal privado, instalar en ruta nueva y documentar aceptación técnica. Este candidato no está desplegado.
