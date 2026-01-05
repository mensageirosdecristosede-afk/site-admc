# 🏛️ Site ADMC - Assembleia de Deus Mensageiros de Cristo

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

| Funcionalidade | Descrição |
|----------------|-----------|
| 📱 **Responsivo** | Mobile, tablet e desktop |
| 🎥 **YouTube** | Vídeos do canal integrados |
| 📸 **Instagram** | Feed atualizado automaticamente |
| 💬 **WhatsApp** | Contato direto |
| ⚡ **CDN** | CloudFront para performance |
| 🔒 **Segurança** | AWS WAF + rotação de credenciais |

### 🏢 Ministérios

- 🎸 Restaurados Pela Graça (Louvor)
- 👥 SAMTEEN (Jovens)
- 👨 União Masculina (Omega)
- 👩 União Feminina (Alfa)
- 👶 ADMC Kids (Crianças)
- 🎥 Equipe de Mídia
- 🎵 Lira de Davi (Orquestra)
- 🕺 Grupo Ritmos
- 📖 EBD (Escola Bíblica)
- 🎓 Escola de Teologia
- ✈️ Missões
- 🤝 Assistência Social
- 🎪 Congresso

---

## 📁 Estrutura do Projeto

```
site-admc/
├── 📄 README.md              # Este arquivo (visão geral)
├── 📁 scripts/               # Scripts de automação
│   └── README.md             # Documentação dos scripts
├── 📁 terraform/             # Infraestrutura como código
│   └── README.md             # Documentação do Terraform
├── 📁 website/               # Código fonte do site
│   ├── README.md             # Documentação do website
│   ├── 📁 assets/            # Recursos estáticos
│   │   └── README.md         # Documentação dos assets
│   └── 📁 images/            # Imagens dos ministérios
│       └── README.md         # Documentação das imagens
└── 📁 logs/                  # Logs de rotação de credenciais
```

> 📖 Cada pasta possui seu próprio `README.md` com detalhes específicos.

---

## 🚀 Início Rápido

### Pré-requisitos

- [AWS CLI](https://aws.amazon.com/cli/) instalado e configurado
- [Terraform](https://www.terraform.io/downloads) >= 1.0
- Linux/MacOS (ou WSL no Windows)

### 1️⃣ Configuração

```bash
# Clone o repositório
git clone https://github.com/mensageirosdecristosede-afk/site-admc.git
cd site-admc

# Execute o setup inicial
./scripts/setup.sh
```

### 2️⃣ Configurar Credenciais

Edite o arquivo `terraform/terraform.tfvars` com suas configurações:

```bash
nano terraform/terraform.tfvars
```

> ⚠️ **IMPORTANTE**: O arquivo `terraform.tfvars` contém credenciais sensíveis e é ignorado pelo Git.

### 3️⃣ Deploy

```bash
./scripts/deploy.sh
```

---

## 🏗️ Arquitetura AWS

```
┌─────────────────────────────────────────────────────┐
│                   USUÁRIOS                          │
└───────────────────┬─────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────────┐
│              AWS CloudFront (CDN)                   │
│  • Cache global • HTTPS • Compressão GZIP          │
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

| Serviço | Limite Free Tier | Custo |
|---------|------------------|-------|
| S3 | 5 GB armazenamento | $0.00 |
| CloudFront | 50 GB/mês transferência | $0.00 |
| WAF | 10M requisições/mês | $0.00 |
| **TOTAL** | - | **$0.00** |

---

## 🔒 Segurança

### Rotação Automática de Credenciais

As credenciais AWS são rotacionadas automaticamente a cada 15 dias:

```bash
# Executar manualmente
./scripts/rotate-aws-keys.sh

# Agendamento automático (crontab)
# Dias 1 e 15 de cada mês às 10h
```

### Arquivos Protegidos (.gitignore)

- `*.tfvars` - Credenciais do Terraform
- `*.tfstate` - Estado da infraestrutura
- `logs/` - Logs de rotação

---

## 📝 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `./scripts/setup.sh` | Configura o ambiente inicial |
| `./scripts/deploy.sh` | Faz deploy do site na AWS |
| `./scripts/destroy.sh` | Remove toda a infraestrutura |
| `./scripts/rotate-aws-keys.sh` | Rotaciona credenciais AWS |

Veja mais detalhes em [scripts/README.md](scripts/README.md).

---

## 🔄 Fluxo de Trabalho

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  1. Editar   │───▶│  2. Testar   │───▶│  3. Deploy   │───▶│  4. Acessar  │
│   website/   │    │  Navegador   │    │  deploy.sh   │    │  CloudFront  │
└──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘
```

1. **Editar conteúdo**: Modifique os arquivos em `website/`
2. **Testar localmente**: Abra os arquivos HTML no navegador
3. **Deploy**: Execute `./scripts/deploy.sh`
4. **Acessar**: O site estará disponível na URL do CloudFront

---

## 📞 Contato

**Assembleia de Deus Mensageiros de Cristo**
- 📍 Valparaíso de Goiás - GO
- 📞 (61) 3205-6711
- 🌐 [admcvg.org](https://admcvg.org)

---

## 📄 Licença

Este projeto é de uso exclusivo da ADMC - Assembleia de Deus Mensageiros de Cristo.

---

<p align="center">
  <strong>🙏 "Ide por todo o mundo e pregai o evangelho a toda criatura." - Marcos 16:15</strong>
</p>
