# NQP26-41 — Preparación empresarial privada

## Plantilla

`NQP26-41_PLANTILLA_SINTETICA.json` es un ejemplo validable del contrato de
importación. Su catálogo, identidades, referencias, dosis de 1 g y totales de
17 g son datos ficticios de estructura; **no son ingredientes ni fórmulas
operativas**. No importar el ejemplo en una instalación empresarial.

## Convertir la fuente empresarial autorizada

1. El responsable obtiene por canal privado la versión autorizada de catálogo y
   recetas. A01, A03, A04 y A05 siguen pendientes hasta contar con ella.
2. Copia el JSON de ejemplo a un destino privado fuera del repositorio y
   reemplaza todos los valores ficticios. Mantiene las claves exactas:
   `schema_version` (1), `package_id`, `source_reference`, `catalog` y
   `formulas`. No añadir campos no previstos.
3. El catálogo contiene una fila por cada ID operativo 1–13 y 15–18. ID14 está
   reservado. Cada fila lleva `name` y `aliases` como arreglo de textos.
4. Incluye una fórmula por familia (`ROSADO` y `VERDE_AMARILLO`). Cada línea
   identifica `operational_id` y `dose_grams` como entero positivo. Escribe
   `expected_total_grams` como entero igual a la suma exacta de las dosis de esa
   fórmula. Las dosis se transcriben de la fuente autorizada; nunca se deducen
   del total ni de este ejemplo.
5. Un segundo responsable compara identidad, alias, familia y cada línea de
   dosis contra la fuente aprobada. Los totales son una comprobación aritmética,
   no sustituyen la comparación línea por línea. Añade
   `acceptance_profile: "NQP26-41-INITIAL"` solo si además se quiere validar el
   criterio inicial; sin ese campo, las dosis futuras no se fijan a ese perfil.
6. Conserva el archivo y su fuente fuera de Git, `dist-node`, capturas y
   artefactos de revisión. Un ADMIN lo selecciona en Configuración inicial de
   microinsumos, revisa el preview y lo importa como borrador. Después publica
   y autoriza explícitamente cada fórmula.
7. Las existencias físicas se registran por separado en Inventario →
   Microinsumos. La importación no las crea ni cambia historia o costos.

El esquema exacto y sus límites se validan en el servidor por
`validateMicroPackage`; los errores deben resolverse en el archivo privado y
volver a previsualizar. Nunca adjuntar el paquete empresarial a un ticket,
commit, ZIP o reporte.
