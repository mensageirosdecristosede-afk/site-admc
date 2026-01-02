# ⚡ COMANDOS RÁPIDOS - Site ADMC

## 🚀 Deploy Inicial (Primeira vez)

```bash
# 1. Editar configurações
nano terraform/terraform.tfvars

# 2. Criar infraestrutura AWS
cd scripts
./setup.sh

# 3. Fazer deploy do site
./deploy.sh
```

## 🔄 Atualizar Site

```bash
# Edite os arquivos em website/ e depois:
cd scripts
./deploy.sh
```

## 🔧 Comandos Terraform

```bash
cd terraform

# Ver estado atual
terraform show

# Ver outputs
terraform output

# Aplicar mudanças
terraform apply

# Planejar mudanças
terraform plan

# Ver URL do site
terraform output website_url

# Ver bucket S3
terraform output s3_bucket_name

# Ver CloudFront ID
terraform output cloudfront_distribution_id
```

## 📊 Monitoramento AWS

```bash
# Listar distribuições CloudFront
aws cloudfront list-distributions

# Invalidar cache
aws cloudfront create-invalidation --distribution-id DIST_ID --paths "/*"

# Listar arquivos no S3
aws s3 ls s3://BUCKET_NAME --recursive

# Tamanho total do bucket
aws s3 ls s3://BUCKET_NAME --recursive --summarize --human-readable

# Ver WAF
aws wafv2 list-web-acls --scope=CLOUDFRONT --region=us-east-1
```

## 🧹 Limpeza

```bash
# Remover TODA infraestrutura
cd scripts
./destroy.sh
# Digite: DELETAR
```

## 🔐 Teste de Credenciais

```bash
# Verificar se credenciais AWS estão funcionando
aws sts get-caller-identity

# Listar buckets
aws s3 ls
```

## 📝 Edições Comuns

### Atualizar telefone/email
```bash
nano website/index.html
nano website/contato.html
nano website/sobre.html
# Depois: ./scripts/deploy.sh
```

### Mudar logo
```bash
cp seu-logo.png website/assets/img/logo.png
./scripts/deploy.sh
```

### Adicionar domínio
```bash
nano terraform/terraform.tfvars
# Adicione: domain_name = "seudominio.com"
cd terraform && terraform apply
```

## 🆘 Resolução de Problemas

### Site não carrega
```bash
# Aguarde 5-10 minutos após deploy
# CloudFront demora para propagar

# Forçar atualização do cache:
cd terraform
aws cloudfront create-invalidation \
  --distribution-id $(terraform output -raw cloudfront_distribution_id) \
  --paths "/*"
```

### Erro no Terraform
```bash
cd terraform
rm -rf .terraform .terraform.lock.hcl
terraform init
terraform plan
```

### Verificar erros AWS
```bash
# Ver logs do CloudFormation (se houver)
aws cloudformation describe-stack-events --stack-name STACK_NAME

# Ver logs do S3
aws s3api get-bucket-logging --bucket BUCKET_NAME
```

## 📱 Links Úteis

```bash
# Abrir console AWS
echo "https://console.aws.amazon.com"

# Abrir CloudFront
echo "https://console.aws.amazon.com/cloudfront"

# Abrir S3
echo "https://s3.console.aws.amazon.com"

# Abrir WAF
echo "https://console.aws.amazon.com/wafv2"

# Abrir Billing
echo "https://console.aws.amazon.com/billing"
```

## 🎯 Checklist Rápido

Antes do deploy:
- [ ] Editou terraform.tfvars com suas informações
- [ ] Testou credenciais AWS: `aws sts get-caller-identity`
- [ ] Personalizou telefones/emails no site
- [ ] Adicionou logo da igreja (opcional)

Após o deploy:
- [ ] Site acessível via URL CloudFront
- [ ] Todas as páginas carregam
- [ ] WhatsApp funciona
- [ ] Formulários redirecionam
- [ ] Responsivo no mobile
- [ ] Custos AWS = $0.00

## 🌐 Domínio Gratuito

```bash
# Opções de domínio gratuito:
# 1. Freenom: https://www.freenom.com (.tk, .ml, .ga)
# 2. Afraid.org: https://freedns.afraid.org (subdomínios)
# 3. No-IP: https://www.noip.com (DNS dinâmico)

# Após registrar, adicione em terraform.tfvars:
domain_name = "seudominio.tk"

# E aplique:
cd terraform && terraform apply
```

## 📞 Suporte

```bash
# Equipe TI ADMC
# Email: ti@admcvg.org
# WhatsApp: (Configure após deploy)
```

---

**💡 Dica:** Mantenha este arquivo aberto durante o trabalho para referência rápida!
