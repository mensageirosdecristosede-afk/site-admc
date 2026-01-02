#!/bin/bash

# ========================================
# Script de Deploy - Site ADMC
# ========================================
# Este script faz o deploy do site para S3 e invalida o cache do CloudFront
# ========================================

set -e

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}   DEPLOY SITE ADMC - AWS S3${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Definir diretório base do projeto
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

# Verificar se Terraform foi executado
if [ ! -f "$PROJECT_ROOT/terraform/terraform.tfstate" ]; then
    echo -e "${RED}❌ Erro: Terraform não foi executado ainda!${NC}"
    echo -e "${YELLOW}Execute primeiro:${NC}"
    echo -e "  cd terraform"
    echo -e "  terraform init"
    echo -e "  terraform apply"
    exit 1
fi

# Obter outputs do Terraform
cd "$PROJECT_ROOT/terraform"
BUCKET_NAME=$(terraform output -raw s3_bucket_name 2>/dev/null || echo "")
CLOUDFRONT_ID=$(terraform output -raw cloudfront_distribution_id 2>/dev/null || echo "")
WEBSITE_URL=$(terraform output -raw website_url 2>/dev/null || echo "")
cd "$PROJECT_ROOT"

if [ -z "$BUCKET_NAME" ]; then
    echo -e "${RED}❌ Erro: Não foi possível obter o nome do bucket S3${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Bucket S3: $BUCKET_NAME${NC}"
echo -e "${GREEN}✓ CloudFront: $CLOUDFRONT_ID${NC}"
echo ""

# Sincronizar arquivos com S3
echo -e "${BLUE}📦 Fazendo upload dos arquivos...${NC}"
aws s3 sync "$PROJECT_ROOT/website/" s3://$BUCKET_NAME/ \
    --delete \
    --exclude ".DS_Store" \
    --exclude "*.map" \
    --cache-control "public, max-age=31536000" \
    --metadata-directive REPLACE

echo -e "${GREEN}✓ Upload concluído!${NC}"
echo ""

# Invalidar cache do CloudFront
if [ ! -z "$CLOUDFRONT_ID" ]; then
    echo -e "${BLUE}🔄 Invalidando cache do CloudFront...${NC}"
    aws cloudfront create-invalidation \
        --distribution-id $CLOUDFRONT_ID \
        --paths "/*" \
        --output text > /dev/null
    echo -e "${GREEN}✓ Cache invalidado!${NC}"
    echo ""
fi

# Resultado final
echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}✅ DEPLOY CONCLUÍDO COM SUCESSO!${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo -e "${YELLOW}🌐 Seu site está disponível em:${NC}"
echo -e "   ${GREEN}$WEBSITE_URL${NC}"
echo ""
echo -e "${YELLOW}⏱️  Aguarde alguns minutos para o CloudFront propagar as mudanças.${NC}"
echo ""
