Los catálogos nominales aparecían en el orden del proveedor. Ahora 41 contextos nominales y dos de sedes agrupadas muestran orden natural español por la etiqueta visible; las 20 secuencias de negocio y el mes conservan su orden.

La utilidad pura común es-PE ordena copias, con desempate determinista. Select requiere opt-in nominal; placeholders y OTHER quedan en sus posiciones funcionales. Se conservan IDs, valores seleccionados, principal, grupos cliente/otras, defaults de fórmula y new:index. FormulaForm añade nombre accesible por fila. Sin API, esquema, reglas comerciales ni reservas modificadas.

Base verificada: PR #25 fusionado; origin/main 46bf47e92c9d89539073b5112b0bb0acc4817432. Worktree independiente, checkout original preservado. 23 archivos de app; sin datos privados, logs, capturas ni despliegues versionados.

Validación local final del árbol 8617eeed57b4c893305862c0207fd6326ab5d90c:
- verify-04 exit0: 502 casos, 496 PASS, seis TODO I14–I19, cero fallos/omitidos/cancelados; tres TS, lint, formato, build y auditoría (2080 archivos, 69 paquetes, cero privados/retirados).
- E2E full-03 secuencial tras build final, Chrome: 38/38 PASS, cero fallos/omitidos/cancelados/TODO.
- Integración de 64 IDs y AST de 31 declaraciones. Revisión independiente: dos P2 de cobertura corregidos; 69/69 y 4/4 propias del revisor, y cotejo golden 66 escenarios/20 hashes reproducido.
- Los intentos anteriores fallidos se conservan. Se corrigieron un corte de fecha vencido del fixture y las precondiciones observables del gesto CDP; sin aumentar timeouts ni quitar aserciones. La causa histórica exacta del gesto fallido no se da por demostrada.

SSR usa hooks inertes; recorridos Chrome y capturas son representativos, no todas las combinaciones ni auditoría WCAG completa/dispositivo físico. Matrices y evidencia completa centralizadas en Actualizacion_2026-10-24_Codex, bajo 03_REPORTES/04_EVIDENCIAS/05_BITACORA. [Resumen seguro](https://github.com/VicWaltzO/NutrequinePro/blob/87045d8be85dce589f160de6235e326619fc0979/app/docs/actualizacion-seguridad/NQP26-14_RESUMEN_REPOSITORIO.md).

SHA final: 87045d8be85dce589f160de6235e326619fc0979. Push/ls-remote cotejados; worktree limpio. CI exacta comprobada: [run 41303172389](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41303172389) y [run 41303132796](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41303132796), ambos completed/success para este head. En el log completo del job PR: 502 casos/496 PASS/6 TODO/0 FAIL y E2E 38/38 PASS; verify y E2E success. Avisos de Actions/Ubuntu son de infraestructura, sin fallos de checks. Entrega en borrador para revisión técnica posterior de ChatGPT: sin fusión, despliegue, datos empresariales ni aprobación automática.
