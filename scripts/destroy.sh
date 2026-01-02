#!/bin/bash

# ========================================
# Script de Destruição - Infraestrutura AWS
# ========================================
# CUIDADO: Este script remove TODA a infraestrutura
# ========================================

set -e

# Cores
RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
NC='\033[0m'

echo -e "${RED}========================================${NC}"
echo -e "${RED}   DESTRUIR INFRAESTRUTURA AWS${NC}"
echo -e "${RED}========================================${NC}"
echo ""

echo -e "${RED}⚠️  ATENÇÃO: Esta ação é IRREVERSÍVEL!${NC}"
echo -e "${RED}    Toda a infraestrutura e conteúdo serão removidos.${NC}"
echo ""

read -p "Tem certeza que deseja continuar? Digite 'DELETAR' para confirmar: " confirm

if [ "$confirm" != "DELETAR" ]; then
    echo -e "${GREEN}Operação cancelada. Nenhuma alteração foi feita.${NC}"
    exit 0
fi

cd ../terraform

echo ""
echo -e "${YELLOW}🗑️  Removendo infraestrutura...${NC}"
terraform destroy

echo ""
echo -e "${GREEN}✅ Infraestrutura removida com sucesso.${NC}"
