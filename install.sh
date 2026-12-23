#!/usr/bin/env bash
# Instala e atualiza a skill estilo-signature (Claude Code, Codex e outras IAs). macOS e Linux.
# Instalador adaptado do pacote estilo-mongarde (github.com/xCONEx/estilo-mongarde, MIT).
#   bash install.sh              instala ou atualiza
#   bash install.sh --check      só avisa se há versão nova (não muda nada)
#   bash install.sh --uninstall  remove a skill
set -euo pipefail

REPO="${SIGNATURE_REPO:-https://github.com/adm491/estilo-signature.git}"
BASE="${SIGNATURE_HOME:-$HOME/.estilo-signature}"
CLAUDE="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/estilo-signature"
GERAL="$HOME/.agents/skills/estilo-signature"   # Codex e outras IAs

# Copia a skill para $1. Uma cópia que não veio deste instalador é guardada antes.
colocar() {
  local dest="$1" nome="$2"
  mkdir -p "$(dirname "$dest")"
  if [ -d "$dest" ] && [ ! -f "$dest/.instalado-por-script" ]; then
    local copia="$BASE-copia-anterior-$nome-$(date +%Y%m%d%H%M%S)"
    mv "$dest" "$copia"
    echo "A skill que já existia foi guardada em $copia"
  fi
  rm -rf "$dest"
  cp -R "$BASE/skill/estilo-signature" "$dest"
  touch "$dest/.instalado-por-script"
}

main() {
  command -v git >/dev/null || { echo "Instale o git e rode de novo." >&2; exit 1; }
  local modo="${1:-}"

  if [ "$modo" = "--uninstall" ]; then
    local d
    for d in "$CLAUDE" "$GERAL"; do
      if [ -f "$d/.instalado-por-script" ]; then rm -rf "$d"; fi
    done
    rm -rf "$BASE"
    echo "Skill removida."
    return
  fi

  if [ "$modo" = "--check" ]; then
    [ -d "$BASE/.git" ] || { echo "Ainda não instalado pelo install.sh."; return; }
    git -C "$BASE" fetch -q origin main || { echo "Não consegui consultar o git agora."; return; }
    if [ "$(git -C "$BASE" rev-parse HEAD)" = "$(git -C "$BASE" rev-parse origin/main)" ]; then
      echo "Em dia (versão $(cat "$BASE/VERSION"))."
    else
      echo "Há atualização: $(cat "$BASE/VERSION") -> $(git -C "$BASE" show origin/main:VERSION)."
      git -C "$BASE" log --format='  - %s' HEAD..origin/main
      echo "Para atualizar: bash \"$BASE/install.sh\""
    fi
    return
  fi

  local antes=""
  if [ -d "$BASE/.git" ]; then
    antes="$(cat "$BASE/VERSION" 2>/dev/null || true)"
    git -C "$BASE" pull -q --ff-only || { echo "Não consegui atualizar. Há mudanças locais em $BASE?" >&2; exit 1; }
  else
    git clone -q --depth 1 "$REPO" "$BASE"
  fi

  colocar "$CLAUDE" claude
  colocar "$GERAL" geral

  local agora; agora="$(cat "$BASE/VERSION")"
  if [ -n "$antes" ] && [ "$antes" != "$agora" ]; then
    echo "Atualizado: $antes -> $agora"
  else
    echo "Pronto: versão $agora"
  fi
  echo "  Claude Code:      $CLAUDE"
  echo "  Codex e outras:   $GERAL"
  echo
  echo "No Claude Code: /estilo-signature aplica no meu sistema, mostra o plano antes"
  echo "No Codex:       \$estilo-signature aplica no meu sistema, mostra o plano antes"
  echo "Em outra IA:    Leia $GERAL/SKILL.md e aplique no meu sistema"
}

main "$@"
