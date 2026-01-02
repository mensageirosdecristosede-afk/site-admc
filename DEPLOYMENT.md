# 🚀 GUIA DE IMPLANTAÇÃO - Site ADMC

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter:

- [x] Conta AWS ativa (Free Tier)
- [x] AWS CLI instalado ([Download](https://aws.amazon.com/cli/))
- [x] Terraform instalado ([Download](https://www.terraform.io/downloads))
- [x] Git instalado
- [x] Terminal Linux/MacOS ou WSL no Windows

## 🎯 Passo a Passo

### 1. Preparação Inicial

```bash
# Clone ou navegue até o diretório do projeto
cd /home/adeilson/projeto-pessoal/igreja-admc/site-admc

# Verifique a estrutura
ls -la
```

### 2. Configurar Credenciais e Informações

Edite o arquivo de configuração:

```bash
nano terraform/terraform.tfvars
```

**Configure os seguintes campos:**

```hcl
# ========== CREDENCIAIS AWS ==========
aws_access_key = "SUA_ACCESS_KEY_AQUI"
aws_secret_key = "SUA_SECRET_KEY_AQUI"

# ========== INFORMAÇÕES DA IGREJA ==========
church_phone   = "+55 (62) 9XXXX-XXXX"  # ⚠️ ATUALIZE!
church_email   = "contato@admcvg.org"    # ⚠️ ATUALIZE!
church_address = "Endereço completo..."  # ⚠️ ATUALIZE!

# ========== REDES SOCIAIS ==========
instagram_username = "admcvg"           # ⚠️ ATUALIZE!
youtube_channel_id = "UCxxxxxx"         # ⚠️ ATUALIZE!
whatsapp_number   = "5562999999999"    # ⚠️ ATUALIZE!

# ========== DOMÍNIO (opcional) ==========
domain_name = ""  # Deixe vazio por enquanto
```

### 3. Personalizar o Site

Antes de fazer o deploy, personalize o conteúdo:

#### 3.1. Atualizar Informações de Contato

Edite os seguintes arquivos e substitua os dados de exemplo:

```bash
# Atualizar telefones, emails e endereço
nano website/index.html
nano website/contato.html
nano website/sobre.html
```

#### 3.2. Adicionar Logo da Igreja

Substitua o arquivo de logo:

```bash
# Copie o logo da sua igreja (PNG ou SVG)
cp /caminho/seu-logo.png website/assets/img/logo.png
```

#### 3.3. Atualizar Localização no Google Maps

Edite `website/contato.html` e substitua o iframe do Google Maps:

1. Acesse [Google Maps](https://www.google.com/maps)
2. Encontre a igreja
3. Clique em "Compartilhar" > "Incorporar um mapa"
4. Copie o código iframe
5. Cole em `contato.html` na seção de mapa

### 4. Deploy da Infraestrutura

Execute o script de setup:

```bash
cd scripts
./setup.sh
```

O script irá:
- ✅ Verificar dependências (AWS CLI, Terraform)
- ✅ Inicializar Terraform
- ✅ Mostrar plano de execução
- ✅ Criar recursos na AWS (S3, CloudFront, WAF)

**Tempo estimado:** 10-15 minutos

### 5. Deploy do Site

Após a infraestrutura estar pronta:

```bash
./deploy.sh
```

O script irá:
- ✅ Fazer upload dos arquivos para S3
- ✅ Invalidar cache do CloudFront
- ✅ Exibir a URL do site

**Tempo estimado:** 2-5 minutos

### 6. Acessar o Site

Após o deploy, acesse o site pela URL fornecida:

```
https://d123abc456def.cloudfront.net
```

⚠️ **Aguarde 5-10 minutos** para o CloudFront propagar as mudanças globalmente.

## 🌐 Configurar Domínio Personalizado

### Opção 1: Freenom (Gratuito)

1. Acesse [Freenom](https://www.freenom.com)
2. Registre um domínio gratuito (.tk, .ml, .ga, .cf, .gq)
3. Configure DNS:
   - Tipo: **CNAME**
   - Nome: **@** e **www**
   - Destino: `d123abc456def.cloudfront.net` (sua URL CloudFront)
   - TTL: 3600

4. Atualize `terraform/terraform.tfvars`:
   ```hcl
   domain_name = "admcvg.tk"
   ```

5. Aplique mudanças:
   ```bash
   cd terraform
   terraform apply
   ```

### Opção 2: Afraid.org (Subdomínio Gratuito)

1. Acesse [FreeDNS](https://freedns.afraid.org)
2. Crie conta
3. Escolha subdomínio disponível
4. Configure CNAME para CloudFront
5. Atualize terraform.tfvars

### Opção 3: No-IP (DNS Dinâmico)

1. Acesse [No-IP](https://www.noip.com)
2. Crie hostname gratuito
3. Configure redirecionamento
4. Atualize terraform.tfvars

## 🔧 Atualizações do Site

Para atualizar o conteúdo do site:

1. Edite os arquivos em `website/`
2. Execute o deploy:
   ```bash
   cd scripts
   ./deploy.sh
   ```

**Tipos comuns de atualização:**

### Adicionar novo vídeo destacado:
Edite `website/index.html` na seção de vídeos

### Atualizar horários de cultos:
Edite `website/index.html` na seção de programação

### Mudar fotos:
Substitua arquivos em `website/assets/img/`

## 📱 Configurar Integrações

### YouTube

1. Obtenha o Channel ID:
   - Acesse seu canal no YouTube
   - Clique com botão direito > Ver código-fonte
   - Procure por `"channelId":"UCxxxxx"`
   
2. Atualize em `terraform/terraform.tfvars`:
   ```hcl
   youtube_channel_id = "UCxxxxx"
   ```

### Instagram

1. Crie App no [Facebook Developers](https://developers.facebook.com)
2. Configure Instagram Basic Display API
3. Obtenha Access Token
4. Atualize em `website/assets/js/integrations.js`:
   ```javascript
   CONFIG.instagram.accessToken = 'seu_token_aqui';
   ```

### Google Photos

1. Crie álbum compartilhado
2. Copie o ID da URL do álbum
3. Atualize em `terraform/terraform.tfvars`:
   ```hcl
   google_photos_album_id = "album_id_aqui"
   ```

### WhatsApp Business

1. Use o número no formato internacional: `5562999999999`
2. Atualize em `terraform/terraform.tfvars`:
   ```hcl
   whatsapp_number = "5562999999999"
   ```

## 📊 Monitoramento

### Verificar Custos (Free Tier)

```bash
# AWS Console > Billing > Free Tier Usage
# Configure alertas de faturamento
```

### Logs do CloudFront

```bash
aws cloudfront get-distribution --id DISTRIBUTION_ID
```

### Métricas WAF

```bash
aws wafv2 list-web-acls --scope=CLOUDFRONT --region=us-east-1
```

### Uso do S3

```bash
cd terraform
terraform output s3_bucket_name
aws s3 ls s3://$(terraform output -raw s3_bucket_name) --recursive --summarize
```

## 🛟 Problemas Comuns

### Site não atualiza

**Solução:** Invalide o cache do CloudFront

```bash
cd terraform
DIST_ID=$(terraform output -raw cloudfront_distribution_id)
aws cloudfront create-invalidation --distribution-id $DIST_ID --paths "/*"
```

### Erro 403 Forbidden

**Possíveis causas:**
- Arquivos não foram enviados corretamente
- Permissões do bucket S3 incorretas

**Solução:**

```bash
cd scripts
./deploy.sh
```

### Custo inesperado

**Verificações:**
1. Confirme que está usando Free Tier
2. Verifique transferência de dados
3. Configure alertas de billing

### Erro ao executar Terraform

**Solução:**

```bash
cd terraform
rm -rf .terraform*
terraform init
terraform plan
```

## 🔐 Segurança

### Proteger Credenciais

```bash
# NUNCA commite o terraform.tfvars no Git!
# Já está no .gitignore

# Verificar:
cat .gitignore | grep tfvars
```

### Rotacionar Credenciais AWS

1. AWS Console > IAM > Users
2. Gerar novas chaves
3. Atualizar `terraform.tfvars`
4. Testar: `aws sts get-caller-identity`

### Backup

```bash
# Backup dos arquivos do site
tar -czf backup-site-$(date +%Y%m%d).tar.gz website/

# Backup do estado do Terraform
cd terraform
cp terraform.tfstate terraform.tfstate.backup
```

## 🗑️ Remover Infraestrutura

⚠️ **ATENÇÃO: Esta ação é irreversível!**

Para remover TUDO da AWS:

```bash
cd scripts
./destroy.sh
```

Digite `DELETAR` para confirmar.

## 📞 Suporte

### Documentação Oficial

- [AWS S3](https://docs.aws.amazon.com/s3/)
- [CloudFront](https://docs.aws.amazon.com/cloudfront/)
- [Terraform AWS](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [AWS CLI](https://docs.aws.amazon.com/cli/)

### Comunidade

- [Terraform Discuss](https://discuss.hashicorp.com/c/terraform-core)
- [AWS Forums](https://forums.aws.amazon.com/)

### Equipe TI ADMC

- Email: ti@admcvg.org
- WhatsApp: (Configure após deploy)

## ✅ Checklist Pós-Deploy

- [ ] Site carregando corretamente
- [ ] Todas as páginas acessíveis
- [ ] Links funcionando
- [ ] WhatsApp redirecionando corretamente
- [ ] Formulários enviando
- [ ] Responsivo em mobile
- [ ] Imagens carregando
- [ ] Redes sociais linkadas
- [ ] Google Maps funcionando
- [ ] Custos AWS = $0.00

## 🎉 Pronto!

Seu site está no ar! Compartilhe com a igreja:

```
🌐 Site ADMC: https://seu-dominio.cloudfront.net
📱 WhatsApp: wa.me/5562999999999
📸 Instagram: @admcvg
🎥 YouTube: youtube.com/@admcvg
```

---

**Desenvolvido com ❤️ pela Equipe de TI ADMC**
