# NQP26-35 · Orden aplicada y bitácora

Estado: PENDIENTE_REVISION_CHATGPT. Fecha: 2026-11-15, America/Bogota.
Base: c2d22d1bbc21bfdcfddb045c6b18ff46a8fd1837. SHA final: 7c873859da5e9d1d0bd4e398cdf0af70e0812576. PR draft: [PR #47](https://github.com/VicWaltzO/NutrequinePro/pull/47).

Se ejecutó la orden del ZIP con ficha oficial NQP26-35, R49 y 50 controles complementarios.
PR46 fusionado, integración c2d22d1 verificada mediante GitHub y origin/main.
Worktree independiente nqp26-35-compras; checkout original y sus cambios preservados.
Diagnóstico escrito antes del primer cambio de código, preservado en evidencias.

Decisión empresarial requerida y obtenida: «Autorizar ajuste prospectivo descrito».
Compra de 25 kg por S/250, consumo de 10 kg por S/100 cerrado, corrección a 20 kg por S/200:
aplicar −5 kg/−S/50 al remanente, resultando 10 kg/S/100. Conservar gasto único en S/200
y consumo cerrado en S/100. Rechazar todo si saldo/valor negativo, compromisos no
cubiertos o valor no cero sin stock. No generar asientos ni devoluciones ficticias.

Ciclo1: corregidos tres grupos P1 (evidencia huérfana, importes/evidencia económica,
guarda SQL documental). Ciclo2: corregidos dos grupos P1 (auditoría original,
metadatos de gasto). Revisor independiente 13/13 propias y NQP28 completo 6/6 PASS.
Sin tercer ciclo funcional. Correcciones de formato/lint y del arnés de prueba
(fecha HTML tiene varios segmentos Tab; sesión se invalida al cambiar rol)
no cambiaron política ni funcionalidad y se documentan en logs.
Un ensayo verify preliminar se interrumpió al quedar superado por el segundo lote;
se ejecutó verify final completo con esquema estable. El primer E2E global parcial
se interrumpió para encadenar la ejecución completa después del build final. El fallo transitorio de hash
NQP28 al cambiar SQL durante un ensayo se revalidó en estable con 6/6 PASS.

Verificación final: 731 casos: 725 PASS, 0 FAIL, 6 TODO históricos I14–I19; tres TypeScript, lint, formato, build y distribución (2123 archivos, 69 paquetes de runtime, 0 privados) aprobados; exit 0. E2E global: 57/57 PASS, 0 FAIL, 0 SKIP, 0 TODO; Chrome, ejecución global completa posterior al build final; exit 0.
Dos CI del mismo SHA verificadas, detalle en CI_FINAL.json.
Solo datos sintéticos; bases, credenciales, outputs locales y paquetes de despliegue
excluidos de Git. Migraciones 0000–0011 conservadas. No merge ni despliegue.

Cuatro entregables oficiales en 03_REPORTES/04_EVIDENCIAS/05_BITACORA.
Esta entrega no autoriza integración ni operación empresarial; requiere revisión
posterior de ChatGPT y autorización expresa. Revisión CODEX solicitada: [comentario](https://github.com/VicWaltzO/NutrequinePro/pull/47#issuecomment-6900475132).
