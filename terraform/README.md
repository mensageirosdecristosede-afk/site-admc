# 📁 Terraform - Infraestrutura como Código

Este diretório contém a configuração do Terraform para provisionar a infraestrutura AWS.

---

## 📋 Arquivos

| Arquivo | Descrição | Versionado |
|---------|-----------|------------|
| `main.tf` | Recursos AWS (S3, CloudFront, WAF) | ✅ Sim |
| `variables.tf` | Definição das variáveis | ✅ Sim |
| `outputs.tf` | Outputs após o deploy | ✅ Sim |
| `provider.tf` | Configuração do provider AWS | ✅ Sim |
| `terraform.tfvars.example` | Exemplo de configuração | ✅ Sim |
| `terraform.tfvars` | **Suas credenciais** (sensível) | ❌ Não |
| `terraform.tfstate` | Estado da infraestrutura | ❌ Não |
| `.terraform/` | Providers baixados | ❌ Não |

---

## 🔧 Configuração (terraform.tfvars)

Este é o **único arquivo** que você precisa editar:

```hcl
# ========== CREDENCIAIS AWS ==========
aws_access_key = "SUA_ACCESS_KEY_AQUI"
aws_secret_key = "SUA_SECRET_KEY_AQUI"
aws_region     = "us-east-1"

# ========== CONFIGURAÇÕES DO PROJETO ==========
project_name = "site-admc"
environment  = "prod"
domain_name  = ""  # Opcional: seu domínio

# ========== INFORMAÇÕES DA IGREJA ==========
church_name    = "Assembleia de Deus Mensageiros de Cristo"
church_city    = "Valparaíso de Goiás"
church_phone   = "+55 (61) 3205 6711"
church_email   = "contato@admcvg.org"
church_address = "Endereço completo..."

# ========== REDES SOCIAIS ==========
instagram_username = "admcvg"
youtube_channel_id = "UCxxxxxxxxx"
whatsapp_number    = "5561999999999"
```

> ⚠️ **IMPORTANTE**: Este arquivo contém credenciais sensíveis e é ignorado pelo Git.

---

## 📦 Recursos Criados

### S3 Bucket
- Hospedagem de site estático
- Versionamento habilitado
- Acesso bloqueado (apenas via CloudFront)

### CloudFront (CDN)
- Distribuição global
- HTTPS automático
- Compressão GZIP
- Cache otimizado

### WAF (Web Application Firewall)
- Rate limiting (2000 req/5min)
- Proteção contra ataques
- Logs de acesso

---

## 🔄 Comandos Úteis

```bash
# Inicializar (primeira vez)
cd terraform
terraform init

# Ver o que será criado
terraform plan

# Aplicar infraestrutura
terraform apply

# Destruir tudo
terraform destroy

# Ver outputs
terraform output
```

---

## 📤 Outputs Disponíveis

Após o deploy, estes valores são exibidos:

| Output | Descrição |
|--------|-----------|
| `website_url` | URL do CloudFront para acessar o site |
| `bucket_name` | Nome do bucket S3 |
| `distribution_id` | ID do CloudFront (para invalidação) |

---

## 🔐 Segurança

### Arquivos Ignorados pelo Git

```gitignore
*.tfstate
*.tfstate.*
.terraform/
*.tfvars
```

### Rotação de Credenciais

As credenciais em `terraform.tfvars` são atualizadas automaticamente pelo script `rotate-aws-keys.sh`.

---

## 🔄 Como fazer parte do todo

```
┌─────────────────────────────────────────────────────────────────┐
│                     FLUXO DO TERRAFORM                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  terraform.tfvars          main.tf              outputs.tf      │
│  (Suas configs)         (Recursos AWS)        (URLs e IDs)      │
│        │                     │                      │           │
│        ▼                     ▼                      ▼           │
│  ┌──────────┐          ┌──────────┐          ┌──────────┐       │
│  │ Credenc. │─────────▶│ Provisão │─────────▶│ Website  │       │
│  │ + Dados  │          │ S3/CDN   │          │   URL    │       │
│  └──────────┘          └──────────┘          └──────────┘       │
│                              │                                  │
│                              ▼                                  │
│                        terraform.tfstate                        │
│                     (Estado da infraestr.)                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

O Terraform lê as configurações de `terraform.tfvars`, provisiona os recursos definidos em `main.tf`, e armazena o estado em `terraform.tfstate` para gerenciar atualizações futuras.

---

## 💰 Custos

Toda infraestrutura está dentro do **AWS Free Tier**:

| Recurso | Free Tier |
|---------|-----------|
| S3 | 5 GB armazenamento |
| CloudFront | 50 GB transferência/mês |
| WAF | 10M requisições/mês |

**Custo mensal estimado: $0.00**
