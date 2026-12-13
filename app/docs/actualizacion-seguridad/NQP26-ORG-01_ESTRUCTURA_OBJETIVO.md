# NQP26-ORG-01 — Estructura documental permanente implementada

La estructura estable por finalidad ya está implementada. La carpeta temporal original se preservó como respaldo histórico fuera del árbol operativo; véase el manifiesto final y `07_ARCHIVO_HISTORICO/NQP26-ORG-01_RESPALDO_TEMPORAL/`.

```text
Nutrequine Pro/
├── 00_CONTROL_DEL_PROYECTO/
│   ├── ESTADO_ACTUAL.md
│   ├── INDICE_DOCUMENTAL.md
│   ├── HISTORIAL_VERSIONES.md
│   ├── MAPA_DEL_PROYECTO.md
│   ├── INVENTARIO_GIT.csv
│   ├── INVENTARIO_DOCUMENTAL.csv
│   ├── MATRIZ_FUNCIONALIDADES.csv
│   ├── PROCEDIMIENTO_DESARROLLO.md
│   ├── REGISTRO_DECISIONES.md
│   ├── PLAN_RECUPERACION.md
│   └── PLANTILLAS/
├── 01_ESPECIFICACIONES/NQP26/{FUENTES,TAREAS}/
├── 02_DESARROLLO/NQP26/{DISENOS,ORDENES,HERRAMIENTAS}/
├── 03_REPORTES/NQP26/
├── 04_EVIDENCIAS/NQP26/
├── 05_BITACORA/NQP26/
├── 06_DOCUMENTACION_EMPRESARIAL/  # privada, ACL explícita, fuera de Git público
├── 07_ARCHIVO_HISTORICO/NQP26/
├── 08_RESPALDOS/NQP26/            # fuera del repositorio
├── 09_ENTREGAS/NQP26/
└── app/
    └── docs/                      # documentación operativa y técnica del producto
```

`00_CONTROL_DEL_PROYECTO` reside en la raíz administrativa externa, como indica la directiva. `app/docs` conserva guías e instrucciones necesarias al instalar/distribuir el software y referencia el estado administrativo sin duplicarlo. Datos empresariales, bases, recetas y secretos no se trasladan a un repositorio ni ZIP público.
