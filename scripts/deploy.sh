#!/bin/bash

# ========================================
# Script de Deploy - Site ADMC (Firebase Hosting)
# ========================================
# Este script faz deploy do site estático para Firebase Hosting (GCP)
# ========================================

set -e

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}   DEPLOY SITE ADMC - FIREBASE${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Definir diretório base do projeto
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

# Verificar Firebase CLI
if ! command -v firebase &> /dev/null; then
    echo -e "${RED}❌ Firebase CLI não encontrado!${NC}"
    echo -e "${YELLOW}Instale com:${NC}"
    echo -e "  npm install -g firebase-tools"
    exit 1
fi

# Verificar arquivos obrigatórios
if [ ! -f "$PROJECT_ROOT/firebase.json" ]; then
    echo -e "${RED}❌ Arquivo firebase.json não encontrado na raiz do projeto.${NC}"
    exit 1
fi

if [ ! -d "$PROJECT_ROOT/website" ]; then
    echo -e "${RED}❌ Pasta website/ não encontrada.${NC}"
    exit 1
fi

# Projeto pode ser passado como argumento
PROJECT_ID="$1"

cd "$PROJECT_ROOT"

if [ -n "$PROJECT_ID" ]; then
    echo -e "${BLUE}📌 Projeto informado: ${PROJECT_ID}${NC}"
    DEPLOY_CMD=(firebase deploy --only hosting --project "$PROJECT_ID")
else
    echo -e "${YELLOW}⚠️ Nenhum project_id informado no argumento.${NC}"
    echo -e "${YELLOW}   Usando projeto padrão configurado no Firebase CLI.${NC}"
    DEPLOY_CMD=(firebase deploy --only hosting)
fi

echo -e "${BLUE}🚀 Publicando site no Firebase Hosting...${NC}"
"${DEPLOY_CMD[@]}"

# Resultado final
echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}✅ DEPLOY CONCLUÍDO COM SUCESSO!${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo -e "${YELLOW}🌐 Verifique a URL exibida pelo Firebase ao final do deploy.${NC}"
