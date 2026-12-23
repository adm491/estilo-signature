# Instala e atualiza a skill estilo-signature (Claude Code, Codex e outras IAs). Windows.
#   .\install.ps1              instala ou atualiza
#   .\install.ps1 -Check       só avisa se há versão nova
#   .\install.ps1 -Uninstall   remove a skill
param([switch]$Check, [switch]$Uninstall)
$ErrorActionPreference = 'Stop'

$repo = if ($env:SIGNATURE_REPO) { $env:SIGNATURE_REPO } else { 'https://github.com/adm491/estilo-signature.git' }
$base = Join-Path $HOME '.estilo-signature'
$config = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $HOME '.claude' }
$claude = Join-Path $config 'skills\estilo-signature'
$geral = Join-Path $HOME '.agents\skills\estilo-signature'  # Codex e outras IAs

if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw 'Instale o git e rode de novo.' }

if ($Uninstall) {
  foreach ($p in @($claude, $geral)) {
    if (Test-Path (Join-Path $p '.instalado-por-script')) { Remove-Item $p -Recurse -Force }
  }
  if (Test-Path $base) { Remove-Item $base -Recurse -Force }
  Write-Host 'Skill removida.'; return
}

if ($Check) {
  if (-not (Test-Path (Join-Path $base '.git'))) { Write-Host 'Ainda não instalado pelo instalador.'; return }
  git -C $base fetch -q origin main
  if ((git -C $base rev-parse HEAD) -eq (git -C $base rev-parse origin/main)) { Write-Host 'Em dia.' }
  else { Write-Host 'Há atualização:'; git -C $base log --format='  - %s' HEAD..origin/main; Write-Host "Para atualizar, rode: $base\install.ps1" }
  return
}

if (Test-Path (Join-Path $base '.git')) { git -C $base pull -q --ff-only } else { git clone -q --depth 1 $repo $base }
if ($LASTEXITCODE -ne 0) { throw 'O git falhou. Nada foi alterado na skill.' }

foreach ($alvo in @(@($claude, 'claude'), @($geral, 'geral'))) {
  $dest, $nome = $alvo
  New-Item -ItemType Directory -Force (Split-Path $dest) | Out-Null
  # Uma cópia que não veio deste instalador é guardada antes de ser trocada.
  if ((Test-Path $dest) -and -not (Test-Path (Join-Path $dest '.instalado-por-script'))) {
    $copia = "$base-copia-anterior-$nome-$(Get-Date -Format yyyyMMddHHmmss)"
    Move-Item $dest $copia
    Write-Host "A skill que já existia foi guardada em $copia"
  }
  if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
  Copy-Item (Join-Path $base 'skill\estilo-signature') $dest -Recurse
  New-Item -ItemType File -Force (Join-Path $dest '.instalado-por-script') | Out-Null
}
Write-Host "Pronto: versão $(Get-Content (Join-Path $base 'VERSION'))"
Write-Host "  Claude Code:      $claude"
Write-Host "  Codex e outras:   $geral"
Write-Host ''
Write-Host 'No Claude Code: /estilo-signature aplica no meu sistema, mostra o plano antes'
Write-Host 'No Codex:       $estilo-signature aplica no meu sistema, mostra o plano antes'
Write-Host "Em outra IA:    Leia $geral\SKILL.md e aplique no meu sistema"
