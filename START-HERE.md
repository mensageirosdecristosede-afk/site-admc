# 🚀 INÍCIO RÁPIDO - 3 Passos Simples

## Bem-vindo ao Site ADMC!

Este projeto está **100% pronto** para ser implantado. Siga os 3 passos abaixo:

---

## 📝 Passo 1: Configure Suas Informações (5 min)

Abra e edite o arquivo de configuração:

```bash
nano terraform/terraform.tfvars
```

**Atualize estes campos OBRIGATÓRIOS:**

```hcl
# 📞 Seus contatos
church_phone   = "+55 (62) 9XXXX-XXXX"    # Telefone real
church_email   = "contato@suaigreja.com"  # Email real
church_address = "Rua X, Número Y..."     # Endereço completo

# 📱 Redes sociais
instagram_username = "seu_instagram"
youtube_channel_id = "UCxxxxx"            # ID do seu canal
whatsapp_number   = "5562999999999"      # Formato: 55 + DDD + número
```

> ⚠️ **As credenciais AWS já estão preenchidas!**

---

## ⚙️ Passo 2: Criar Infraestrutura (15 min)

Execute o script de setup:

```bash
cd scripts
./setup.sh
```

Este script vai:
- ✅ Verificar AWS CLI e Terraform
- ✅ Criar bucket S3
- ✅ Configurar CloudFront CDN
- ✅ Ativar proteção WAF
- ✅ Gerar URL do site

**Aguarde:** ~15 minutos

---

## 🌐 Passo 3: Publicar o Site (5 min)

Faça upload dos arquivos:

```bash
./deploy.sh
```

**Pronto! Seu site está no ar!** 🎉

URL: `https://[ID].cloudfront.net`

> ⏱️ Aguarde 5-10 minutos para o CloudFront propagar globalmente

---

## 📚 Documentação Completa

Depois do deploy, consulte:

- 📖 [README.md](README.md) - Documentação completa
- 🚀 [DEPLOYMENT.md](DEPLOYMENT.md) - Guia detalhado de implantação
- ⚡ [QUICK-START.md](QUICK-START.md) - Comandos úteis
- 🎨 [CUSTOMIZATION.md](CUSTOMIZATION.md) - Personalizar design
- 📋 [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md) - Resumo do projeto

---

## 🎯 Checklist Básico

Antes de começar:
- [ ] AWS CLI instalado (`aws --version`)
- [ ] Terraform instalado (`terraform --version`)
- [ ] Credenciais AWS testadas (`aws sts get-caller-identity`)

Após deploy:
- [ ] Site acessível
- [ ] Todas as 7 páginas carregam
- [ ] Testado no celular
- [ ] WhatsApp funcionando
- [ ] Custos AWS = $0.00

---

## 💰 Custos

**GRÁTIS por 12 meses!**

Depois: ~$1-3/mês (muito barato!)

---

## 📞 Precisa de Ajuda?

1. Leia: [DEPLOYMENT.md](DEPLOYMENT.md) → Seção "Troubleshooting"
2. Verifique: AWS Free Tier em uso
3. Teste: Credenciais AWS

---

## ⚠️ IMPORTANTE

**NÃO COMMITE** o arquivo `terraform/terraform.tfvars` no Git!
(Já está no .gitignore)

---

**🎉 Sucesso no seu projeto!**

_Desenvolvido com ❤️ para a ADMC - Valparaíso de Goiás_
