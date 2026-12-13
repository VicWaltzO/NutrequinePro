# Bitácora de actualización

| Fecha | ID | Estado anterior → nuevo | Hecho comprobado | Enlace y evidencia |
|---|---|---|---|---|
| 2026-10-24 | Programa | Preparado | Kit documental y fichas diseñadas; código aún no auditado en este programa. | `LEEME_PRIMERO.md` |

Añadir una fila por cambio de estado, bloqueo, decisión o PR. No sobrescribir la historia: agregar eventos sucesivos.

- 2026-10-24: NQP26-00 diagnosticada sobre main 4320656, informe local guardado y matriz de 41 tareas; verify 233 y E2E 29 aprobadas. Commit 62d3fdf sincronizado; PR #11 en borrador, En revisión. Próxima: NQP26-01. Sin cambios funcionales ni datos reales.

- 2026-10-24: revisión técnica de 00 incorporada en fb3f9ce y copia local sincronizada; PR #11 sin fusionar, En revisión. NQP26-01 iniciada desde main 4320656 en rama propia; contratos, matriz y pruebas acotadas, sin cambios de negocio.

- 2026-10-24: NQP26-01 En revisión, PR #12 en borrador sin fusionar. Entrega 53a8c19, trazabilidad e53ad1a sincronizada y verificada por ls-remote. Tres documentos locales idénticos a los versionados mediante SHA-256. Verify: 241 aprobadas, 17 todo, cero fallidas/canceladas/omitidas. E2E inicial 28/29; B no inició en 60 s; repetición sin cambios 1/1 aprobada. Fallo inicial preservado, causa del retraso no determinada. Sin cambios funcionales ni bases empresariales.

- 2026-10-28: revisión técnica de 01 atendida: Conforme para diseño con reservas O1–O6; modelo A no ratificado y 17 todo futuros. GitHub confirma PR #11/#12 fusionados por el responsable (8201ee4/b8651ec), sin fusiones efectuadas por esta sesión. Incidente E2E sigue abierto. Se habilita leer y ejecutar orden NQP26-02.

- 2026-10-28: NQP26-02 En revisión. Se atendió primero revisión 01 (e030a79); después se implementó agregación compatible, elección explícita de variante y unicidad backend con protección legacy (e96cc01). Entrega final ef284a7 sincronizada y comprobada con ls-remote; main permanece b8651ec. PR #13 en borrador sin fusionar. Verify 249 aprobadas/17 todo/0 fallidas; E2E compilado 29/29 en una sola corrida sin repeticiones ni ampliación de timeouts. El incidente E2E de 01 sigue histórico sin causa demostrada. Cuatro copias documentales verificadas por SHA-256; capturas y logs en 04_EVIDENCIAS. No se ejecuta 03 ni reservas/migraciones.

- 2026-10-29: NQP26-08 implementada y validada localmente para Capa 1, en revisión. Base7f987c5 de PR18 todavía draft; main2219f98 reconfirmado. Rama aislada codex/nqp26-08-aviso-global. Commits17e8836 y af1d4f8 publicados y cotejados con ls-remote; PR19 draft apilado sobre18, sin merge/despliegue. verify355passed/6todo/0fail; E2E33/33 en una corrida. Revisión estática sin P0-P2, visual ship limitada a extensión sintética. A08-15/16 parciales; E07-14 e I14-I19 conservados. CI40960962132 pendiente al registrar este evento. Evidencias y capturas sintéticas fuera de Git.

- 2026-10-29: NQP26-08 cierre técnico conforme para Capa1. CIaf1d4f8 completed/success40960962132, logs verificados:355pass/6todo/0fail y E2E33/33. Matriz20 técnicos aprobados y A08-15/16 parciales. Commit documental6bc6194 publicado y cotejado; no cambia código. Copias locales de reporte/matriz actualizadas. PR19 sigue draft y sin fusionar. CI del cierre documental40961917327 en curso.

- 2026-10-29: comprobación final NQP26-08, CI de cabeza6bc6194 completed/success40961917327, incluidos verify y E2E Linux. PR19 open/draft y sin fusión, base rama07; diff9 archivos de tarea. Worktree limpio y sincronizado. Matriz20 técnicos aprobados/2parciales A08-15/16; estado Parcial-En revisión, Conforme Capa1. Reporte/matriz locales idénticos a versionados mediante SHA-256. Sin activación empresarial ni cambios ajenos.

- 2026-10-30 America/Bogota: NQP26-11 sincronizada en la carpeta principal del plan. Inventario 51 superficies/268 columnas; 27 controles aprobados y D11-25 visual parcial. Verify 380 aprobadas +6 TODO; E2E35/35; revisión independiente sin P0-P2 pendientes. PR23 draft sin fusionar; SHA final1ed523e67b6e8b4c9ad4943d26b013a1aa9e4d2e; CI41082198134 completed/success. Informes03_REPORTES, evidencias04_EVIDENCIAS/NQP26-11 y cierre GitHub en04_EVIDENCIAS. Sin despliegue.
