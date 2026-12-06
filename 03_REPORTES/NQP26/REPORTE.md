# NQP26-15 · Catálogo en Inventario

**Implementada y verificada; pendiente de revisión técnica posterior de ChatGPT.** 2026-11-01 · America/Bogota.

PR en borrador: [#27](https://github.com/VicWaltzO/NutrequinePro/pull/27). SHA funcional/final: `312a4e45dc652769f49191252edc46ed8d38b2e6`. Base: `b93fc24d0c362ebeb2e487aa3f488450c3008ba0`. Push cotejado; worktree limpio. CI asociada al mismo SHA: [pull_request](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41312387392) y [push](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41312353993), ambas completed/success. Los logs remotos confirman 496 PASS + seis TODO y E2E 39/39 PASS en ambas; el revisor cotejó independientemente sus metadatos.

## Resultado y diagnóstico

Antes de editar se cotejaron GitHub, PR26 y origin/main. PR26 ya estaba fusionado y main coincidía con su merge b93fc24; no se fusionó durante esta tarea. Se creó worktree gestionado independiente `C:\Users\vicve\.codex\worktrees\nqp26-15-productos\Nutrequine Pro` y rama codex/nqp26-15-trasladar-catalogo-productos. El checkout original, con cambios ajenos, quedó intacto.

La brecha era de ubicación/navegación: Configuration contenía el catálogo único, con editor, PRODUCT_SAVE y autorización ya existentes. Se extrajo esa vista a ProductCatalog en Inventario y se pasaron permisos desde AdminWorkspace. Inventario ofrece Stock actual | Movimientos | Productos; Configuración conserva Empresa y valores | Usuarios | Auditoría | Apariencia. Solo ADMIN ve Nuevo producto/Editar. Los lectores consultan los mismos productos.

Los enlaces #products y #config/products renderizan inmediatamente Inventario y se canonicalizan con history.replaceState a #inventory/products. Recarga y atrás/adelante comprobados. La tabla conserva comparadores tipados y añade modalidad de ingreso e imagen vigente; imagen/acciones no son ordenables. El editor sigue en su ubicación interna existente para evitar cambios colaterales.

Sin cambios de backend, migraciones, persistencia, contratos, ProductFields ni reservas. Se conservan IDs, fotos, precios en centavos, BAG/BOTTLE/UNIT y estados independientes is_active/is_sellable. BASE conserva 50.000 g y consumo interno; CascoPlus+ conserva 2.200 g/FIXED/DIRECT_STOCK; el producto comercial conserva 25.000 g y fabricación por núcleos.

## Verificación

- verify-01 exit0: **496 PASS + seis TODO I14–I19**, 0 FAIL/skip/cancel; 502 casos, 488654.2271 ms de pruebas. Tres TypeScript, lint, formato, build y auditoría correctos: 2080 archivos, 69 paquetes y cero archivos privados.
- E2E completo final después del build: **39 PASS, 0 FAIL/skip/cancel/TODO**. Chrome, fixtures SQLite aislados; duración 856511.0811 ms.
- Alta BOTTLE y UNIT, edición por mismo ID, toggles/foto persistidos, HTTP 403 de alta/edición para ambos lectores y HTTP 422 de contrato sin cambios de estado/auditoría. Venta previa de S/ 24,68 y snapshots íntegros después de cambiar el precio base a S/ 22,22; lotes, fórmulas, stock y movimientos intactos.
- Ordenamiento inicial/asc/desc por teclado y pruebas tipadas existentes; selector nominal de unidades; navegación desktop/móvil, claro/oscuro. Capturas catálogo, editor y fila CascoPlus+ desplazada.
- Golden: 66 escenarios cotejados con base y actual; 12 deltas individuales justificados, 54 intactos. No reemplazo masivo. Inventario histórico NQP26-11 preservado; prueba aplica overlay de ubicación y dos columnas nuevas.

## Revisión e incidentes

Revisor independiente sin historial de implementación: 67 pruebas dirigidas PASS (repetidas y archivadas), 12 renders SSR y cotejo golden reproducido 66/66. Sin hallazgos P0–P2 abiertos. Inspeccionó pruebas y logs finales, diferenciando ejecución propia de lectura. No es aprobación formal GitHub ni sustituye revisión posterior de ChatGPT.

El intento dirigido 01 falló por venta sintética sin site_id; se corrigió el fixture sin tocar runtime. Dirigido 02 pasó 1/1. Después se ampliaron capturas de editor/fila desplazada, ejecutadas en el E2E completo final. Se preservan ambos intentos, el log completo y las revisiones en EVIDENCIAS.zip.

## Límites y entrega

Viewports emulados 1440×1000 y 390×844 y temas verificados; en móvil la tabla desplaza horizontalmente y el editor verticalmente. Capturas representativas, no auditoría WCAG completa ni dispositivo físico/lector de pantalla. SSR usa hooks inertes y no se presenta como prueba interactiva. Las seis TODO siguen fuera de alcance.

Matriz: 40/40 A15 aprobados en alcance documentado; 12 filas R14 históricas sin modificar sus valores. ZIP con fuentes originales y hashes, diagnóstico previo, comandos y revisión, logs íntegros, patch y capturas sintéticas. Se centralizan también los 238 artefactos seguros de regresión. Las dos trazas de red se conservan localmente y se excluyen del paquete porque pueden contener credenciales sintéticas; sus hashes y motivos constan en exclusiones-trazas.json. Solo estos cuatro archivos son entregables: REPORTE.md, MATRIZ.csv, ORDEN_CODEX.md, EVIDENCIAS.zip; documentación segura resumida en app/docs/actualizacion-seguridad.

**Sin fusión, despliegue, datos empresariales reales, reservas activadas ni aprobación automática.**
