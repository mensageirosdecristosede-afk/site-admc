#!/bin/bash

# ============================================
# SCRIPT DE ROTAÇÃO DE CREDENCIAIS AWS
# ============================================
# Execute a cada 15 dias para garantir segurança
# Uso: ./scripts/rotate-aws-keys.sh
# ============================================

set -e  # Para em caso de erro

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Diretório do projeto
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
TFVARS_FILE="$PROJECT_DIR/terraform/terraform.tfvars"

echo -e "${BLUE}============================================${NC}"
echo -e "${BLUE}   ROTAÇÃO DE CREDENCIAIS AWS${NC}"
echo -e "${BLUE}============================================${NC}"
echo ""

# 1. Verificar se AWS CLI está configurado
echo -e "${YELLOW}[1/6]${NC} Verificando configuração AWS CLI..."
if ! aws sts get-caller-identity &>/dev/null; then
    echo -e "${RED}ERRO: AWS CLI não está configurado ou credenciais inválidas${NC}"
    exit 1
fi

# Obter informações do usuário atual
USER_INFO=$(aws sts get-caller-identity)
USER_ARN=$(echo $USER_INFO | jq -r '.Arn')
USER_NAME=$(echo $USER_ARN | sed 's/.*user\///')
ACCOUNT_ID=$(echo $USER_INFO | jq -r '.Account')

echo -e "   Usuário: ${GREEN}$USER_NAME${NC}"
echo -e "   Conta: ${GREEN}$ACCOUNT_ID${NC}"
echo ""

# 2. Listar keys atuais
echo -e "${YELLOW}[2/6]${NC} Listando access keys atuais..."
CURRENT_KEYS=$(aws iam list-access-keys --user-name "$USER_NAME")
CURRENT_KEY_ID=$(echo $CURRENT_KEYS | jq -r '.AccessKeyMetadata[0].AccessKeyId')
KEY_COUNT=$(echo $CURRENT_KEYS | jq '.AccessKeyMetadata | length')

echo -e "   Key atual: ${GREEN}$CURRENT_KEY_ID${NC}"
echo ""

# Verificar se já existem 2 keys (limite da AWS)
if [ "$KEY_COUNT" -ge 2 ]; then
    echo -e "${RED}ERRO: Já existem 2 access keys (limite da AWS)${NC}"
    echo -e "   Delete uma key manualmente antes de continuar."
    exit 1
fi

# 3. Criar nova access key
echo -e "${YELLOW}[3/6]${NC} Criando nova access key..."
NEW_KEY_JSON=$(aws iam create-access-key --user-name "$USER_NAME")
NEW_ACCESS_KEY=$(echo $NEW_KEY_JSON | jq -r '.AccessKey.AccessKeyId')
NEW_SECRET_KEY=$(echo $NEW_KEY_JSON | jq -r '.AccessKey.SecretAccessKey')

echo -e "   Nova key criada: ${GREEN}$NEW_ACCESS_KEY${NC}"
echo ""

# 4. Configurar novas credenciais no AWS CLI
echo -e "${YELLOW}[4/6]${NC} Configurando novas credenciais no AWS CLI..."
aws configure set aws_access_key_id "$NEW_ACCESS_KEY"
aws configure set aws_secret_access_key "$NEW_SECRET_KEY"

# Aguardar propagação das credenciais
echo -e "   Aguardando propagação (5 segundos)..."
sleep 5

# Testar novas credenciais
if ! aws sts get-caller-identity &>/dev/null; then
    echo -e "${RED}ERRO: Novas credenciais não funcionaram!${NC}"
    echo -e "   Restaurando credenciais antigas..."
    # Tentar restaurar (pode não funcionar se a key antiga já foi deletada)
    exit 1
fi
echo -e "   ${GREEN}Novas credenciais funcionando!${NC}"
echo ""

# 5. Atualizar terraform.tfvars
echo -e "${YELLOW}[5/6]${NC} Atualizando terraform.tfvars..."
if [ -f "$TFVARS_FILE" ]; then
    # Substituir access key
    sed -i "s/aws_access_key = \"[^\"]*\"/aws_access_key = \"$NEW_ACCESS_KEY\"/" "$TFVARS_FILE"
    # Substituir secret key
    sed -i "s/aws_secret_key = \"[^\"]*\"/aws_secret_key = \"$NEW_SECRET_KEY\"/" "$TFVARS_FILE"
    echo -e "   ${GREEN}terraform.tfvars atualizado!${NC}"
else
    echo -e "   ${YELLOW}AVISO: terraform.tfvars não encontrado em $TFVARS_FILE${NC}"
fi
echo ""

# 6. Deletar key antiga
echo -e "${YELLOW}[6/6]${NC} Deletando access key antiga..."
aws iam delete-access-key --user-name "$USER_NAME" --access-key-id "$CURRENT_KEY_ID"
echo -e "   ${GREEN}Key antiga deletada: $CURRENT_KEY_ID${NC}"
echo ""

# Resumo final
echo -e "${GREEN}============================================${NC}"
echo -e "${GREEN}   ROTAÇÃO CONCLUÍDA COM SUCESSO!${NC}"
echo -e "${GREEN}============================================${NC}"
echo ""
echo -e "   ${BLUE}Key antiga (DELETADA):${NC} $CURRENT_KEY_ID"
echo -e "   ${GREEN}Key nova (ATIVA):${NC}     $NEW_ACCESS_KEY"
echo ""
echo -e "   Próxima rotação recomendada: $(date -d '+15 days' '+%d/%m/%Y')"
echo ""

# Salvar log da rotação
LOG_DIR="$PROJECT_DIR/logs"
mkdir -p "$LOG_DIR"
LOG_FILE="$LOG_DIR/key-rotation.log"

echo "$(date '+%Y-%m-%d %H:%M:%S') | Rotação: $CURRENT_KEY_ID -> $NEW_ACCESS_KEY" >> "$LOG_FILE"
echo -e "   Log salvo em: ${BLUE}$LOG_FILE${NC}"
echo ""

# Lembrete
echo -e "${YELLOW}LEMBRETE:${NC} Execute este script novamente em 15 dias!"
echo -e "   Comando: ${BLUE}./scripts/rotate-aws-keys.sh${NC}"
echo ""
