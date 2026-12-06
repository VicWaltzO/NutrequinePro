# NQP26-10 · Flujo de decisión (referencia, no implementación)
```mermaid
flowchart TD
 A[Seleccionar cliente] --> B[Seleccionar sede activa]
 B --> C{Relación activa vigente?}
 C -- Sí --> D[Venta normal, sin tocar vínculos]
 C -- No --> E[Advertencia contextual]
 E --> F[Solo esta venta: predeterminado]
 E --> G[Vincular sede: aceptación explícita]
 F --> H[Servidor valida venta y rol]
 G --> H
 H --> I{Venta confirmada y válida?}
 I -- No --> J[Rollback: ni venta ni vínculo]
 I -- Sí y uso puntual --> K[Venta conserva site_id; sin customerSites]
 I -- Sí y vincular --> L[Upsert idempotente de vínculo en mismo batch]
 K --> M[Históricos intactos]
 L --> M
```

**En borradores:** nunca modificar `customerSites`; si se conserva intención futura, volver a validarla antes de confirmar.

**Nota de modelo:** venta y asociación son conceptos diferentes. En ningún caso «crear sede» equivale a «asociarla permanentemente al cliente».
