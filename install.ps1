# Super Markdown - instalador para Windows
# Uso:  powershell -ExecutionPolicy Bypass -File .\install.ps1 -Vault "C:\ruta\a\mi\vault"
# Compatible con Windows PowerShell 5.1 y PowerShell 7+.

param(
  [Parameter(Mandatory = $true)][string]$Vault,
  [switch]$SinEjemplo
)

$ErrorActionPreference = 'Stop'
$id   = 'super-markdown'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$src  = $here
$utf8 = New-Object System.Text.UTF8Encoding($false)

if (-not (Test-Path -LiteralPath $Vault -PathType Container)) { throw "No existe la carpeta del vault: $Vault" }
$obs = Join-Path $Vault '.obsidian'
if (-not (Test-Path -LiteralPath $obs -PathType Container)) {
  throw "No encuentro '$obs'. Abre esa carpeta como vault en Obsidian al menos una vez y vuelve a ejecutar."
}
foreach ($f in 'manifest.json', 'main.js', 'styles.css') {
  if (-not (Test-Path -LiteralPath (Join-Path $src $f))) { throw "Falta $f en $src. Ejecuta el script desde la carpeta del pack." }
}

# 1. Copiar el plugin
$dst = Join-Path $obs "plugins\$id"
New-Item -ItemType Directory -Force -Path $dst | Out-Null
foreach ($f in 'manifest.json', 'main.js', 'styles.css') { Copy-Item -LiteralPath (Join-Path $src $f) -Destination $dst -Force }
Write-Host "[ok] Plugin copiado en $dst"

# 2. Activarlo en community-plugins.json (conserva los demás)
$cfg = Join-Path $obs 'community-plugins.json'
$lista = @()
if (Test-Path -LiteralPath $cfg) {
  $txt = [IO.File]::ReadAllText($cfg)
  # foreach desenrolla el array (PowerShell 5.1 lo devuelve como un solo objeto)
  if ($txt.Trim()) { foreach ($x in (ConvertFrom-Json $txt)) { if ("$x") { $lista += [string]$x } } }
}
if ($lista -notcontains $id) { $lista += $id }
$json = '[' + [Environment]::NewLine + (($lista | ForEach-Object { '  "' + $_ + '"' }) -join (',' + [Environment]::NewLine)) + [Environment]::NewLine + ']'
[IO.File]::WriteAllText($cfg, $json, $utf8)
Write-Host "[ok] Activado en $cfg"

# 3. Nota de ejemplo
if (-not $SinEjemplo) {
  $ej = Join-Path $Vault 'Super Markdown'
  New-Item -ItemType Directory -Force -Path $ej | Out-Null
  Copy-Item -LiteralPath (Join-Path $here 'docs\ejemplo.md') -Destination (Join-Path $ej 'Super Markdown - Ejemplo.md') -Force
  Write-Host "[ok] Ejemplo copiado en $ej"
}

Write-Host ''
Write-Host 'Listo. En Obsidian: Settings > Community plugins (desactiva el modo restringido si aparece)'
Write-Host 'y recarga con Ctrl+P > "Reload app without saving".'
