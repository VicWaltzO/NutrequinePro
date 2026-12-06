param(
    [Parameter(Mandatory=$true)][ValidatePattern('^NQP26-(?:\d{2}|ORG-\d{2})$')][string]$Id,
    [Parameter(Mandatory=$true)][string]$Origen,
    [string]$BaseDir = 'C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro'
)
$ErrorActionPreference = 'Stop'
$destFolder = Join-Path $BaseDir '03_REPORTES'
if (-not (Test-Path -LiteralPath $Origen -PathType Leaf)) { throw "No existe el reporte de origen: $Origen" }
New-Item -Path $destFolder -ItemType Directory -Force | Out-Null
$suffix = if ($Id -like 'NQP26-ORG-*') { '_REPORTE_FINAL.md' } else { '_REPORTE.md' }
$dest = Join-Path $destFolder ($Id + $suffix)
if (Test-Path -LiteralPath $dest) {
    throw "El reporte ya existe: $dest. Revisar diferencias manualmente; no se sobrescribe."
}
Copy-Item -LiteralPath $Origen -Destination $dest -ErrorAction Stop
Write-Host "Reporte copiado: $dest"
