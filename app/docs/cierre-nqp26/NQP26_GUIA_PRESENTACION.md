# NutrequinePro · Guía para la presentación ejecutiva

**16 de diciembre de 2026**

La demostración sigue una operación desde el alta del cliente hasta el cobro y sus efectos en inventario y caja. La base preparada es local, sintética y tiene el nombre de empresa «Nutrequine Pro · DEMOSTRACIÓN» en Configuración y en los documentos exportados.

## Inicio en el equipo de cierre

Abrir PowerShell en `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\app` con la misma cuenta de Windows que preparó la demostración. El build ya está generado. Copiar la clave de la demostración al portapapeles y arrancar el servicio con estos comandos.

```powershell
$demoNqp26 = Join-Path $env:LOCALAPPDATA 'NutrequinePro-NQP26-Cierre-Demo-Verificada'
$claveNqp26 = Get-Content -LiteralPath (Join-Path $demoNqp26 'clave.dpapi') -Raw | ConvertTo-SecureString
[System.Net.NetworkCredential]::new('admin.local', $claveNqp26).Password | Set-Clipboard
$claveNqp26.Dispose()
npm.cmd start -- --config (Join-Path $demoNqp26 'servidor.json')
```

Esperar `LISTENING`, abrir [la demostración local](http://127.0.0.1:4386/) en Chrome e ingresar como `admin.local`. Pegar la clave en Contraseña. Para terminar, cerrar sesión y pulsar `Ctrl+C` en la terminal. El mismo arranque vuelve a abrir la base con las operaciones guardadas. La clave está cifrada para la cuenta de Windows que preparó el entorno y se conserva fuera del paquete.

Para preparar la demostración en otro equipo, seguir el apartado «Inicio rápido de demostración en Windows 11» de `app/docs/INSTALACION_LOCAL.md` y crear registros propios de prueba con los formularios. Los importes esperados de esta guía corresponden a la base instalada en el equipo de cierre.

## Recorrido de 8–10 minutos

| Paso | Vista y acción                                                                                                                                                                | Qué comprobar                                                                                                                                                                                                                     |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | **Resumen**. Mostrar ventas, cobros, saldo y acceso a movimientos.                                                                                                            | La base comienza con ventas de S/ 200.00, cobros de S/ 60.00 y saldo por cobrar de S/ 140.00.                                                                                                                                     |
| 2    | **Clientes**. Buscar «Cliente demostración», abrir la cuenta y revisar su sede e historial.                                                                                   | La operación previa aparece asociada al cliente y a «Sede demostración».                                                                                                                                                          |
| 3    | **Ventas → Nueva venta**. Seleccionar ese cliente, la sede y una unidad de «Producto demostración» a S/ 50.00. Elegir venta a crédito y entrega inmediata. Confirmar una vez. | El detalle muestra el importe, la condición y la entrega. El stock físico baja de 8 a 7 si se sigue el recorrido desde el estado inicial.                                                                                         |
| 4    | **Cobranza → Registrar pago**. Aplicar S/ 20.00 a la venta recién creada. Abrir **Historial de pagos** y filtrar por cliente.                                                 | La nueva venta queda con S/ 30.00 de saldo. El abono figura en el historial y los cobros acumulados pasan a S/ 80.00.                                                                                                             |
| 5    | **Resumen → Ver movimientos** y **Inventario → Stock actual**. Mostrar la salida vinculada a la venta y la cantidad física.                                                   | El vínculo conduce al historial de movimientos. Los estados de pago, entrega y cantidad se consultan desde sus registros correspondientes.                                                                                        |
| 6    | **Inventario → Microinsumos** y **Producción → Insumos**. Mostrar el saldo inicial sintético del microinsumo, el macroinsumo de muestra y los formularios de compra.          | La compra operativa recibe existencias. La compra histórica documenta el comprobante anterior al corte y no vuelve a ingresarlas.                                                                                                 |
| 7    | **Producción → Fórmulas**. Abrir la advertencia de microinsumos y mostrar la disponibilidad de fórmulas, la preparación y las jornadas.                                       | La preparación y el registro productivo requieren fórmulas aprobadas. En esta base se muestra el requisito de configuración. La ejecución de producción y sus movimientos está respaldada por las pruebas sintéticas del informe. |
| 8    | **Gastos → Balance**. Mostrar el gasto inicial de S/ 15.00, los cobros y el resultado de caja. Exportar el balance mensual en PDF.                                            | La caja parte en S/ 45.00 y pasa a S/ 65.00 tras el abono del paso 4, si se usa el mismo mes y no se registran otros movimientos. El resultado estimado tiene su propia base de cálculo.                                          |

Las cifras de apertura cambian al repetir el recorrido. Para una segunda presentación, consultar los saldos actuales antes de confirmar operaciones adicionales.

## Alcance de la presentación

La base preparada permite demostrar en vivo clientes y sedes, venta, cobro parcial, salida física, consulta de insumos, gastos, balance y exportación. Los avisos de fórmulas pendientes permanecen visibles. El cierre de molino, el consumo de núcleos y la valorización de producción se muestran por navegación y mediante sus resultados de prueba. Su ejecución en una instalación empresarial requiere la configuración vigente, insumos con cantidades comprobadas y las autorizaciones correspondientes.
