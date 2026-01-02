#!/bin/bash

# ========================================
# Script de Setup - Infraestrutura AWS
# ========================================
# Este script inicializa e aplica a infraestrutura Terraform
# ========================================

set -e

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}   SETUP INFRAESTRUTURA - SITE ADMC${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Verificar se AWS CLI está instalado
if ! command -v aws &> /dev/null; then
    echo -e "${RED}❌ AWS CLI não está instalado!${NC}"
    echo -e "${YELLOW}Instale com:${NC}"
    echo -e "  Ubuntu/Debian: sudo apt install awscli"
    echo -e "  MacOS: brew install awscli"
    exit 1
fi

# Verificar se Terraform está instalado
if ! command -v terraform &> /dev/null; then
    echo -e "${RED}❌ Terraform não está instalado!${NC}"
    echo -e "${YELLOW}Instale com:${NC}"
    echo -e "  Ubuntu/Debian: https://www.terraform.io/downloads"
    echo -e "  MacOS: brew install terraform"
    exit 1
fi

echo -e "${GREEN}✓ AWS CLI encontrado: $(aws --version)${NC}"
echo -e "${GREEN}✓ Terraform encontrado: $(terraform version | head -n1)${NC}"
echo ""

# Entrar no diretório terraform
cd ../terraform

# Verificar se terraform.tfvars existe
if [ ! -f "terraform.tfvars" ]; then
    echo -e "${RED}❌ Arquivo terraform.tfvars não encontrado!${NC}"
    exit 1
fi

echo -e "${YELLOW}⚠️  ATENÇÃO: Este script irá criar recursos na AWS.${NC}"
echo -e "${YELLOW}    Verifique se as credenciais em terraform.tfvars estão corretas.${NC}"
echo ""
read -p "Deseja continuar? (s/n): " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Ss]$ ]]; then
    echo -e "${YELLOW}Operação cancelada.${NC}"
    exit 0
fi

echo ""
echo -e "${BLUE}🔧 Inicializando Terraform...${NC}"
terraform init

echo ""
echo -e "${BLUE}📋 Planejando infraestrutura...${NC}"
terraform plan

echo ""
echo -e "${YELLOW}Deseja aplicar as mudanças? (s/n): ${NC}"
read -p "" -n 1 -r
echo ""

if [[ $REPLY =~ ^[Ss]$ ]]; then
    echo ""
    echo -e "${BLUE}🚀 Aplicando infraestrutura...${NC}"
    terraform apply -auto-approve
    
    echo ""
    echo -e "${BLUE}========================================${NC}"
    echo -e "${GREEN}✅ INFRAESTRUTURA CRIADA COM SUCESSO!${NC}"
    echo -e "${BLUE}========================================${NC}"
    echo ""
    
    # Mostrar outputs
    terraform output next_steps
    
    echo ""
    echo -e "${YELLOW}📝 Próximo passo: Fazer deploy do site${NC}"
    echo -e "   cd ../scripts"
    echo -e "   ./deploy.sh"
    echo ""
else
    echo -e "${YELLOW}Aplicação cancelada.${NC}"
fi
