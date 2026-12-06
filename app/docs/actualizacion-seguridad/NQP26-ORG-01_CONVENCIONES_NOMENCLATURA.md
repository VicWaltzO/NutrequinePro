# NQP26-ORG-01 — Convenciones de nombres documentales

## Patrón

`IDENTIFICADOR_TIPO_DOCUMENTAL_VERSION_OPCIONAL.ext`

Ejemplos válidos: `NQP26-40_REPORTE.md`, `NQP26-40_DIAGNOSTICO_FORMULAS_MICROINSUMOS.md`, `NQP26-41_DISENO_TECNICO.md`, `NQP26-41_MATRIZ_ACEPTACION.csv`, `NQP26-ORG-01_PLAN_CONSOLIDACION.md`.

## Reglas

- Conservar identificadores NQP y nombres correctos existentes.
- Usar tipos estables y concretos: `ORDEN`, `DISENO_TECNICO`, `DIAGNOSTICO`, `REPORTE`, `REVISION_INDEPENDIENTE`, `MATRIZ_ACEPTACION`, `EVIDENCIAS`, `BITACORA`, `PLAN_RESPALDO`.
- Añadir versión solo cuando existan versiones deliberadas (`V01`, `V02`); no usar fecha de carpeta como sustituto del identificador de tarea.
- Evitar acentos, espacios, rutas absolutas en nombres, abreviaturas ambiguas y sufijos de herramienta.
- No renombrar evidencia congelada ni contenido de paquetes históricos. Registrar alias original→propuesto en la matriz de migración si se aprueba un cambio.
- Una similitud de nombre no autoriza fusión ni borrado; duplicidad exacta requiere SHA-256 coincidente y revisión de referencias.
