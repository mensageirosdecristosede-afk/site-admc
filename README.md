# Site ADMC - Assembleia de Deus Mensageiros de Cristo

<p align="center">
  <img src="website/assets/img/logo.png" alt="ADMC Logo" width="200"/>
</p>

<p align="center">
  <strong>Site oficial da ADMC - Valparaíso de Goiás</strong><br>
  Infraestrutura 100% serverless na AWS (Free Tier)
</p>

---

## 📋 Sobre o Projeto

Site moderno, responsivo e dinâmico para a Assembleia de Deus Mensageiros de Cristo em Valparaíso de Goiás. O projeto utiliza infraestrutura serverless na AWS com custos ZERO através do Free Tier.

### ✨ Funcionalidades

- 📱 **Totalmente Responsivo** - Funciona perfeitamente em mobile, tablet e desktop
- 🎥 **Integração YouTube** - Vídeos do canal da igreja direto no site
- 📸 **Feed Instagram** - Posts atualizados automaticamente
- 🖼️ **Google Photos** - Álbuns de fotos compartilhados
- 💬 **WhatsApp API** - Contato direto via WhatsApp
- 📊 **Sistema Igreja Digital** - Integração com iframes públicos
- ⚡ **Performance** - CloudFront CDN para carregamento ultra-rápido
- 🔒 **Segurança** - AWS WAF com proteção contra ataques

### 🏢 Ministérios

- 🎸 **Restaurados Pela Graça** - Louvor e Adoração
- 👥 **SAMTEEN** - Jovens
- 👨 **Omega** - Homens
- 👩 **Alfa** - Mulheres  
- 👶 **ADMC Kids** - Crianças
- 🎥 **Equipe de Mídia** - Comunicação e TI
- 👨‍👩‍👧‍👦 **Famílias ADMC**
- ✈️ **Missões ADMC**
- ⛪ **Campo ADMC** - Congregações

---

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────────────────┐
│                   USUÁRIOS                          │
└───────────────────┬─────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────────┐
│              AWS CloudFront (CDN)                   │
│  • Cache global                                     │
│  • HTTPS automático                                 │
│  • Compressão GZIP                                  │
└───────────────────┬─────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌───────────────┐     ┌──────────────────┐
│   AWS WAF     │     │   S3 Bucket      │
│  • Rate Limit │────▶│  • Site estático │
│  • Proteção   │     │  • Versionamento │
└───────────────┘     └──────────────────┘
```

### 💰 Custos (FREE TIER)

| Serviço | Uso Mensal | Custo |
|---------|------------|-------|
| S3 | 5 GB armazenamento | $0.00 |
| CloudFront | 50 GB transferência | $0.00 |
| WAF | 10M requisições | $0.00 |
| **TOTAL** | - | **$0.00** |

---

## 🚀 Instalação e Deploy

### Pré-requisitos

- [AWS CLI](https://aws.amazon.com/cli/) instalado
- [Terraform](https://www.terraform.io/downloads) >= 1.0
- Conta AWS com credenciais configuradas
- Sistema Linux/MacOS (ou WSL no Windows)

### 1️⃣ Configuração Inicial

Clone o repositório e configure as variáveis:

```bash
cd site-admc

# Edite o arquivo de configuração (PONTO ÚNICO DE ALTERAÇÃO)
nano terraform/terraform.tfvars
```

**Configure as seguintes variáveis:**

```hcl
# Credenciais AWS
aws_access_key = "SUA_ACCESS_KEY"
aws_secret_key = "SUA_SECRET_KEY"

# Informações da Igreja
church_name    = "Assembleia de Deus Mensageiros de Cristo"
church_phone   = "+55 (62) XXXX-XXXX"
church_email   = "contato@admc.org.br"
church_address = "Seu endereço completo"

# Redes Sociais
instagram_username = "admcvg"
youtube_channel_id = "SEU_CHANNEL_ID"
whatsapp_number   = "5562999999999"

# Domínio (deixe vazio se não tiver)
domain_name = ""
```

### 2️⃣ Deploy da Infraestrutura

```bash
# Executar script de setup
cd scripts
./setup.sh
```

Este script irá:
- ✅ Validar AWS CLI e Terraform
- ✅ Inicializar Terraform
- ✅ Criar infraestrutura na AWS
- ✅ Configurar S3, CloudFront e WAF

### 3️⃣ Deploy do Site

```bash
# Upload dos arquivos para S3
./deploy.sh
```

Aguarde alguns minutos para o CloudFront propagar as mudanças.

### 4️⃣ Acessar o Site

Seu site estará disponível na URL fornecida ao final do deploy:

```
https://xxxxxx.cloudfront.net
```

---

## 🌐 Configuração de Domínio Personalizado

### Opções de Domínios Gratuitos

1. **Freenom** - domínios .tk, .ml, .ga, .cf, .gq
   - Site: https://www.freenom.com
   - 100% gratuito por 12 meses (renovável)

2. **Afraid.org** - subdomínios gratuitos
   - Site: https://freedns.afraid.org
   - Vários domínios disponíveis

3. **No-IP** - DNS dinâmico gratuito
   - Site: https://www.noip.com
   - Subdomínios gratuitos

### Configurar Domínio

Após registrar um domínio gratuito:

1. Adicione o domínio no `terraform.tfvars`:
   ```hcl
   domain_name = "admcvg.tk"  # seu domínio
   ```

2. Aplique as mudanças:
   ```bash
   cd terraform
   terraform apply
   ```

3. Configure o DNS do domínio:
   - Tipo: **CNAME**
   - Nome: **@** ou **www**
   - Valor: **[seu-cloudfront-url].cloudfront.net**

---

## 📁 Estrutura do Projeto

```
site-admc/
├── terraform/              # Infraestrutura como código
│   ├── provider.tf        # Configuração AWS
│   ├── variables.tf       # Definições de variáveis
│   ├── terraform.tfvars   # ⚙️ PONTO ÚNICO DE CONFIG
│   ├── main.tf           # Recursos AWS (S3, CloudFront, WAF)
│   └── outputs.tf        # Outputs após deploy
├── website/              # Código do site
│   ├── index.html       # Página principal
│   ├── sobre.html       # Sobre a igreja
│   ├── ministerios.html # Ministérios
│   ├── midia.html       # Vídeos e fotos
│   ├── contato.html     # Contato
│   ├── oracao.html      # Pedidos de oração
│   └── assets/
│       ├── css/         # Estilos
│       ├── js/          # JavaScript
│       └── img/         # Imagens
└── scripts/             # Scripts de automação
    ├── setup.sh        # Setup inicial
    ├── deploy.sh       # Deploy do site
    └── destroy.sh      # Remover infraestrutura
```

---

## 🔧 Comandos Úteis

### Deploy e Atualização

```bash
# Fazer upload de mudanças no site
cd scripts
./deploy.sh

# Atualizar infraestrutura
cd terraform
terraform apply

# Ver status da infraestrutura
terraform show
```

### Monitoramento

```bash
# Logs do CloudFront
aws cloudfront list-distributions

# Métricas do WAF
aws wafv2 list-web-acls --scope=CLOUDFRONT --region=us-east-1

# Uso do S3
aws s3 ls s3://[seu-bucket] --recursive --human-readable --summarize
```

### Limpeza

```bash
# Remover TODA a infraestrutura
cd scripts
./destroy.sh

# ⚠️ ATENÇÃO: Ação irreversível!
```

---

## 📱 Integrações

### YouTube

Configure o ID do canal em `terraform.tfvars`:
```hcl
youtube_channel_id = "UC_x5XG1OV2P6uZZ5FSM9Ttw"
```

Os vídeos mais recentes serão exibidos automaticamente.

### Instagram

1. Crie uma conta de desenvolvedor: https://developers.facebook.com
2. Obtenha um token de acesso (Access Token)
3. Configure no JavaScript em `assets/js/integrations.js`

### Google Photos

1. Crie um álbum compartilhado
2. Copie o ID do álbum da URL
3. Configure em `terraform.tfvars`:
   ```hcl
   google_photos_album_id = "SEU_ALBUM_ID"
   ```

### WhatsApp Business API

Configure o número em `terraform.tfvars`:
```hcl
whatsapp_number = "5562999999999"  # Formato internacional
```

---

## 🛡️ Segurança

### AWS WAF Rules Implementadas

- ✅ **Rate Limiting** - 2000 req/5min por IP
- ✅ **AWS Managed Rules** - Proteção contra vulnerabilidades comuns
- ✅ **Bad Input Protection** - Bloqueia entradas maliciosas

### Boas Práticas

- 🔐 Credenciais AWS armazenadas apenas em `terraform.tfvars`
- 🔐 Arquivo `.tfvars` no `.gitignore`
- 🔒 HTTPS forçado via CloudFront
- 🔒 Versionamento S3 habilitado
- 📊 Logs do CloudFront opcionais

---

## 🆘 Troubleshooting

### Erro: "Bucket name already exists"

**Solução**: Altere o `project_name` em `terraform.tfvars` para gerar um nome único.

### Site não atualiza após deploy

**Solução**: Invalide o cache do CloudFront:
```bash
aws cloudfront create-invalidation --distribution-id SEU_ID --paths "/*"
```

### Erro de credenciais AWS

**Solução**: Verifique as credenciais em `terraform.tfvars` e teste:
```bash
aws sts get-caller-identity
```

### Custo inesperado

**Solução**: Monitore o Free Tier:
- Console AWS → Billing → Free Tier
- Configure alertas de faturamento

---

## 📞 Suporte

### Equipe de TI ADMC

- 📧 Email: ti@admc.org.br
- 💬 WhatsApp: +55 (62) XXXX-XXXX
- 🌐 Site: https://admc.org.br

### Links Úteis

- [Documentação AWS S3](https://docs.aws.amazon.com/s3/)
- [Documentação CloudFront](https://docs.aws.amazon.com/cloudfront/)
- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)

---

## 📄 Licença

Este projeto é de propriedade da Assembleia de Deus Mensageiros de Cristo - ADMC.

© 2025 ADMC - Todos os direitos reservados.

---

<p align="center">
  Desenvolvido com ❤️ pela Equipe de TI ADMC<br>
  <strong>Valparaíso de Goiás - GO</strong>
</p>
