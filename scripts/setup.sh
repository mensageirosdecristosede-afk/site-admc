#!/bin/bash

# ========================================
# Script de Setup - Firebase Hosting (GCP)
# ========================================
# Este script valida o ambiente para deploy no Firebase Hosting
# ========================================

set -e

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}   SETUP FIREBASE HOSTING - SITE ADMC${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js não está instalado!${NC}"
    echo -e "${YELLOW}Instale com:${NC}"
    echo -e "  Ubuntu/Debian: sudo apt install nodejs npm"
    echo -e "  MacOS: brew install node"
    exit 1
fi

# Verificar npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm não está instalado!${NC}"
    exit 1
fi

# Verificar Firebase CLI
if ! command -v firebase &> /dev/null; then
    echo -e "${YELLOW}⚠️  Firebase CLI não encontrado globalmente.${NC}"
    echo -e "${YELLOW}   Você pode usar sem instalar globalmente via npx.${NC}"
    echo -e "${YELLOW}   Comando sugerido:${NC}"
    echo -e "   npm install -g firebase-tools"
else
    echo -e "${GREEN}✓ Firebase CLI encontrado: $(firebase --version)${NC}"
fi

echo -e "${GREEN}✓ Node.js encontrado: $(node --version)${NC}"
echo -e "${GREEN}✓ npm encontrado: $(npm --version)${NC}"
echo ""

echo -e "${BLUE}📌 Próximos passos:${NC}"
echo -e "  1) Login no Firebase"
echo -e "     firebase login"
echo -e ""
echo -e "  2) Configurar projeto alvo (somente uma vez)"
echo -e "     firebase use --add"
echo -e ""
echo -e "  3) Deploy"
echo -e "     ./scripts/deploy.sh <PROJECT_ID_GCP>"
echo -e ""

echo -e "${GREEN}✅ Ambiente pronto para Firebase Hosting.${NC}"
