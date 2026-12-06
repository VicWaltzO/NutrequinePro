# NQP26-14 — Diagrama secuencial de implementación y control

```mermaid
flowchart TD
 A[Verificar PR25 y main actuales] --> B{¿PR25 sigue abierto?}
 B -->|Sí| C[Worktree aislado desde head de PR25; PR14 apilado]
 B -->|No, fusionado| D[Worktree aislado desde origin/main]
 C --> E[Diagnóstico de 64 contextos y riesgos]
 D --> E
 E --> F[Comparador es-PE puro + unitarias]
 F --> G[Select compartido con orden explícito]
 G --> H[41 contextos NOMINAL_AZ]
 H --> I[2 grupos internos A-Z; nativos; Check filtrable]
 I --> J[21 excepciones sin cambios]
 J --> K[Pruebas de identidad / defaults / new:index / payload]
 K --> L[Revisión independiente]
 L --> M{¿P0-P2 abiertos?}
 M -->|Sí| N[Corregir y revisar de nuevo]
 N --> L
 M -->|No| O[Verify completo secuencial → build → E2E]
 O --> P[CI HEAD del PR draft]
 P --> Q[Reporte y matrices 03_REPORTES; evidencias 04; bitácora 05]
 Q --> R[Revisión ChatGPT y aprobación humana]
```

No se fusiona ni despliega en ninguna fase sin autorización. Los contextos son 64, no 64 declaraciones únicas; los 43 objetivos se derivan de 41 nominales + 2 agrupados.
