$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path
$tasks = Get-ChildItem (Join-Path $root '01_ESPECIFICACIONES\NQP26\TAREAS') -Filter 'NQP26-*.md' | Where-Object { $_.BaseName -notmatch '__VARIANTE' }
$csv = Import-Csv (Join-Path $root '00_CONTROL_DEL_PROYECTO\NQP26\DIRECCION\MATRIZ_TRAZABILIDAD.csv')
$expectedIds = 0..40 | ForEach-Object { 'NQP26-{0:D2}' -f $_ }
if ($tasks.Count -ne 41) { throw "Se esperaban 41 fichas; encontradas $($tasks.Count)." }
foreach ($i in $expectedIds) {
    if (-not (Test-Path (Join-Path $root "01_ESPECIFICACIONES\NQP26\TAREAS\$i.md"))) { throw "Falta $i.md" }
}
$rx = @($csv | Where-Object {$_.Requisito -match '^R\d{2}$'})
$ux = @($csv | Where-Object {$_.Fuente -like 'A*'})
if ($rx.Count -ne 54 -or $ux.Count -ne 15) { throw "Cobertura incompleta: R=$($rx.Count); UX=$($ux.Count)" }
foreach ($r in $csv) {
    if ([string]::IsNullOrWhiteSpace($r.Tareas)) { throw "Sin tareas: $($r.Requisito)" }
}
Write-Host "Kit consistente: $($tasks.Count) tareas, $($ux.Count) requisitos UX/logistica, $($rx.Count) reglas operativas." -ForegroundColor Green

