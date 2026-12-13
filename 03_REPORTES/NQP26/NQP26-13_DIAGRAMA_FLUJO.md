# NQP26-13 · Flujo de descubrimiento y aceptación

```mermaid
flowchart TD
  A[Verificar GitHub main / PR24 fusionado] --> B[Crear worktree independiente NQP26-13]
  B --> C[Diagnóstico real y lectura UX-07 + ficha 13]
  C --> D[Buscar select nativo / Select / combos / menús]
  D --> E[Seguir consumidores y proveedores dinámicos]
  E --> F[Inventario: 1 fila por instancia/contexto]
  F --> G{¿Orden nominal?}
  G -->|Sí| H[NOMINAL_AZ / AGRUPADO_AZ_INTERNO]
  G -->|No| I[Temporal / secuencia / numérico / fijo / exclusión]
  H --> J[Conciliar fuente → contexto → opción → tipo]
  I --> J
  J --> K[Inspección de roles, filtros, selección y actualización]
  K --> L[Revisión independiente + correcciones documentales]
  L --> M[verify + E2E final + CI de head]
  M --> N[PR draft: SOLO documentación NQP26-13]
  N --> O[Reporte + matriz + inventario en carpeta oficial]
  O --> P[Revisión y autorización ChatGPT]
  P --> Q[NQP26-14: implementación A–Z posterior]
```

**Invariante:** NQP26-13 es inventario: ningún sort ni cambio de UI/servidor/datos. La única etapa autorizable aquí es documentación, pruebas y evidencia sintética local. No fusionar ni desplegar.
