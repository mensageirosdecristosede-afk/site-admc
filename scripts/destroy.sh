#!/bin/bash

# ========================================
# Script de Limpeza - Firebase Hosting
# ========================================
# CUIDADO: Este script remove os arquivos publicados no Hosting
# ========================================

set -e

# Cores
RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
NC='\033[0m'

echo -e "${RED}========================================${NC}"
echo -e "${RED}   LIMPAR DEPLOY FIREBASE HOSTING${NC}"
echo -e "${RED}========================================${NC}"
echo ""

echo -e "${RED}⚠️  ATENÇÃO: Esta ação remove os arquivos publicados no Hosting.${NC}"
echo -e "${RED}    O projeto GCP/Firebase continuará existindo.${NC}"
echo ""

if ! command -v firebase &> /dev/null; then
        echo -e "${RED}❌ Firebase CLI não encontrado!${NC}"
        exit 1
fi

read -p "Tem certeza que deseja continuar? Digite 'DELETAR' para confirmar: " confirm

if [ "$confirm" != "DELETAR" ]; then
    echo -e "${GREEN}Operação cancelada. Nenhuma alteração foi feita.${NC}"
    exit 0
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
cd "$PROJECT_ROOT"

echo ""
echo -e "${YELLOW}🗑️  Publicando página mínima para limpar conteúdo antigo...${NC}"

TMP_DIR="$(mktemp -d)"
cat > "$TMP_DIR/index.html" << 'EOF'
<!doctype html>
<html lang="pt-BR">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Site temporariamente indisponivel</title>
</head>
<body style="font-family: sans-serif; padding: 2rem; text-align: center;">
    <h1>Site temporariamente indisponivel</h1>
    <p>Este ambiente foi despublicado.</p>
</body>
</html>
EOF

cat > "$TMP_DIR/firebase.json" << 'EOF'
{
    "hosting": {
        "public": "."
    }
}
EOF

(
        cd "$TMP_DIR"
        firebase deploy --only hosting
)

rm -rf "$TMP_DIR"

echo ""
echo -e "${GREEN}✅ Conteúdo publicado substituído por página de indisponibilidade.${NC}"
