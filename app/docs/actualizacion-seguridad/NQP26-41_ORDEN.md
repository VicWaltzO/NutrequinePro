# NQP26-41 — Orden de implementación (pendiente de aprobación)

## Propósito

Habilitar la preparación empresarial explícita de microinsumos desde archivo privado, la gestión auditada de autorizaciones y una experiencia localizable desde Producción, sin cargar recetas en código, seeds, fixtures públicos o repositorios.

## Estado de autorización

Esta orden es propuesta de trabajo. La primera ejecución está limitada a diseño/documentación por la sección 11 de la ficha. **No iniciar cambios funcionales hasta que las decisiones humanas de NQP26-41 estén resueltas y exista una autorización expresa para la fase de implementación.**

No se dispone de ruta autorizada de una base empresarial. No acceder ni modificar rutas inferidas o por defecto. Usar exclusivamente fixtures SQLite efímeros/sintéticos hasta recibir autorización separada.

## Invariantes no negociables

1. No incorporar los nombres, alias, dosis o referencias comerciales privados a código, seed, fixture público, bundle, documentación pública, logs o evidencia versionada.
2. Mantener ID operativo 14 reservado y la identidad operativa 1–13, 15–18 cuando se coteje el paquete autorizado.
3. Validar composición renglón por renglón además de 16.65 kg/núcleo Rosado, 17.45 kg/núcleo Verde/Amarillo, 333/349 kg por 20 y 0.15 kg/núcleo para Lipidol Prime en ambas. Los totales no sustituyen la validación individual.
4. Fórmula importada comienza como borrador. Guardar/publicar no concede autorización de preparación; autorización/revocación es acción ADMIN explícita trazable.
5. Una sola transacción: fallos de validación, CAS, FK, trigger, auditoría o idempotencia no dejan escrituras parciales. Mismo `package_id` + hash canónico no duplica; ID repetido con contenido distinto rechaza.
6. Importar no crea ni corrige existencias, openings, ledger, compras, movimientos, recibos, costos o producciones. No tocar historia ni snapshots previos.
7. Conservar FK, snapshots inmutables, permisos de servidor, CSRF, CAS, auditoría no sensible y revisión/restauración de backup.
8. No desplegar, intervenir servidor externo ni fusionar PR.

## Secuencia ordenada

### F0 — Decisiones y fuente

- Resolver las siete decisiones enumeradas en `NQP26-41_DISENO_TECNICO.md`.
- Recibir paquete oficial y referencia de aceptación por canal privado seguro; si no, limitar la verificación de composición a una ejecución temporal autorizada con limpieza/verificación de artefactos.
- Para diagnóstico de la instalación del hallazgo, registrar la ruta explícitamente autorizada y usar conexión read-only; reportar solo conteos/estados/códigos, nunca recetas o credenciales.
- Resultado: acta de decisiones y matriz de reglas aprobada. Bloqueante para F1.

### F1 — Esquema y validación pura

- Añadir versión de paquete y estructuras de validación estrictas.
- Diseñar migración SQLite aditiva para recibo/idempotencia e historial append-only de autorización, solo si se aprobó DB como autoridad.
- Añadir preflight que compare catálogo/fórmulas con estado actual y devuelva plan sin escritura, huella, revisión base, filas nuevas/idénticas/conflictivas y errores sanitizados.
- Comprobar sumas por familia y reglas individuales con fuente privada inyectada temporalmente; ningún fixture versionado contiene esos datos.

### F2 — Commit transaccional

- Añadir operación de servidor restringida a ADMIN activo; revalidar archivo, rol, revisión/hash y reglas en la misma frontera transaccional que escribe.
- Escribir catálogo, snapshots borrador, cabeceras necesarias, recibo e historial/auditoría juntos; CAS/replay a través de la infraestructura existente.
- Hacer rollback ante cada etapa inyectable de fallo y probar segunda ejecución idempotente.
- No activar/autorizar recetas durante importación. Separar acciones explícitas y auditar autorización/revocación minimizando datos.

### F3 — API y UI

- Proteger endpoint de preflight/import con autenticación, CSRF y autorización server-side ADMIN; lecturas diagnósticas exponen únicamente estados/códigos permitidos.
- Montar `MicroFormulas` compartido en Producción → Fórmulas junto a macrofórmulas. Mantener catálogo/compras/movimientos/existencias en Inventario → Microinsumos.
- Añadir importador ADMIN con previsualización, conflictos bloqueantes, revisión/CAS, confirmación explícita y resultado resumido. No almacenar archivo subido.
- Agrupar y contraer avisos inicialmente, separar fallo de configuración, autorización, mínimos preventivos y suficiencia por orden; proveer rutas contextuales.

### F4 — Aceptación y revisión

- Completar 17 controles de `NQP26-41_MATRIZ.csv` en unit, integración, SQLite, API y Playwright E2E.
- Ejecutar suite de proyecto desde `app/`: test, check, lint, build, format:check, test:e2e; usar exclusivamente instalaciones efímeras.
- Ejecutar `PRAGMA foreign_key_check`, `integrity_check`, comparación de huella, snapshot de tablas históricas y restore en copia sintética.
- Revisión independiente de seguridad, privacidad, transacción y no regresión; corregir y repetir controles afectados.

### F5 — Entrega

- Actualizar reporte/matriz con resultados, SHAs, controles, exclusiones y limitaciones. Entregar evidencias reproducibles saneadas; nunca adjuntar base, archivo empresarial o captura sensible.
- Dejar cambios en rama de trabajo para revisión. No crear/fusionar PR ni desplegar en esta orden; solicitar autorización humana para integración en una fase posterior.

## Salida de fase 1 (esta tarea)

Se entregan solamente diagnóstico, diseño, esta orden y matriz inicial. Código funcional sin modificar; importaciones/base empresarial sin tocar. Las decisiones y fuente autorizada son prerrequisitos explícitos para continuar.
