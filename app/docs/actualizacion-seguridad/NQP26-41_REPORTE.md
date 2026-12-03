# NQP26-41 — Reporte de diagnóstico y diseño inicial

## Alcance ejecutado

Se revisó la ficha NQP26-41 aportada, las instrucciones de `app/AGENTS.md`, el commit NQP26-40 `b56c5ea`, el diagnóstico previo y los componentes/contratos de microfórmulas, autorización, alertas, importación y navegación existentes.

Se cumplió la puerta de aprobación de la sección 11: esta entrega comprende únicamente diagnóstico, diseño técnico, orden de implementación y matriz inicial. No se modificó código funcional, configuración, base de datos ni historial empresarial. No se creó una importación, no se publicaron ni autorizaron fórmulas, no se desplegó y no se fusionó un PR.

## Resultado

- La base concreta del aviso no se inspeccionó: la ficha no contiene una ruta de base ni autorización específica para abrir una. Se documentó qué evidencia read-only se necesita, sin inferir rutas ni abrir bases locales.
- La autorización actual es una lista de políticas privadas en `servidor.json`; ausente equivale a lista vacía. Cada política ata `formula_id`, familia, referencia y conjunto exacto de dosis. Es fuerte frente a composición implícita, pero cada cambio operativo requiere edición privada/reinicio y la app no puede mostrar quién autorizó o revocó desde UI.
- Se recomienda migración explícita a autorización append-only en SQLite, con actor, fecha, referencia minimizada y digest calculado desde líneas publicadas. El JSON no se sincroniza automáticamente al inicio. Durante transición, conflictos entre archivo y BD bloquean nuevas operaciones hasta resolución documentada. Esta decisión requiere aprobación humana antes de código.
- Se propone paquete JSON empresarial privado con prevalidación, vista previa revisable, política no destructiva, confirmación ADMIN, transacción SQLite única, CAS, idempotencia por `package_id`+hash, auditoría minimizada y rollback ante fallo precommit. La importación produce borradores; publicar y autorizar siguen siendo acciones separadas.
- Se recomienda reutilizar el componente `MicroFormulas` en Producción → Fórmulas y mantener el catálogo/compra/movimientos/existencias en Inventario → Microinsumos. No duplicar editor/estado.
- La alerta debe distinguir configuración inicial, catálogo, fórmula activa/borrador, autorización, ingrediente/referencia y stock preventivo; mostrar estados de una orden aparte. La presentación compacta/contraída y las acciones por rol no deben ocultar problemas.
- Los totales y requisitos especificados se preservan: 16.65 y 17.45 kg por núcleo, 333 y 349 kg por 20; Lipidol Prime ID13 0.15 kg/núcleo en ambas. Para aceptar composición se requiere comparación individual de cada línea contra fuente empresarial autorizada; la suma por sí sola no certifica la receta.

## Decisiones que bloquean implementación

1. Autorizar BD como fuente de autorizaciones, incluida migración y política de discrepancia frente a `servidor.json`.
2. Definir quién puede autorizar/revocar y qué evidencia/folio se conserva.
3. Aprobar el esquema del paquete, alias y política de actualización de identidades existentes.
4. Confirmar borrador inicial y separación obligatoria de publicación y autorización.
5. Aprobar ubicación compartida de `MicroFormulas` en Producción → Fórmulas.
6. Aprobar estados/precedencia del diagnóstico y separación de mínimos preventivos frente a stock suficiente para una orden.
7. Para cerrar causa en instalación concreta, proporcionar ruta y autorización de consulta solo lectura por canal privado. No enviar secretos ni recetas por Git o reporte público.

## Artefactos

- `NQP26-41_DISENO_TECNICO.md`: arquitectura, alternativas, riesgos, decisiones y fases.
- `NQP26-41_ORDEN.md`: secuencia ordenada y bloqueos antes de tocar código.
- `NQP26-41_MATRIZ.csv`: un control diagnóstico y 17 controles de aceptación.
- `NQP26-41_REPORTE.md`: resumen de esta primera entrega.

No se incluye un ZIP de evidencias porque esta fase fue documental y no se ejecutaron importaciones ni pruebas de implementación. Los controles quedan propuestos, no aprobados ni ejecutados. La evidencia de diagnóstico corresponde al código y a los contratos NQP26 referenciados en el diseño; no se modifica la receta empresarial ni se reproduce en los entregables.
