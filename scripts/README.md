# 📁 Scripts de Automação

Este diretório contém scripts shell para automatizar tarefas do projeto.

---

## 📋 Arquivos

| Arquivo | Descrição |
|---------|-----------|
| `setup.sh` | Configuração inicial do ambiente |
| `deploy.sh` | Deploy do site para AWS |
| `destroy.sh` | Remove toda a infraestrutura AWS |
| `rotate-aws-keys.sh` | Rotação de credenciais AWS |

---

## 🔧 setup.sh

**Propósito**: Prepara o ambiente de desenvolvimento.

**O que faz**:
1. Verifica pré-requisitos (AWS CLI, Terraform)
2. Copia `terraform.tfvars.example` para `terraform.tfvars`
3. Inicializa o Terraform

**Quando usar**: Uma única vez, ao clonar o repositório.

**Uso**:
```bash
./scripts/setup.sh
```

---

## 🚀 deploy.sh

**Propósito**: Faz deploy do site na AWS.

**O que faz**:
1. Valida configurações do Terraform
2. Aplica a infraestrutura (S3, CloudFront, WAF)
3. Sincroniza arquivos do `website/` com o S3
4. Invalida cache do CloudFront

**Quando usar**: Sempre que houver alterações no site.

**Uso**:
```bash
./scripts/deploy.sh
```

---

## 💥 destroy.sh

**Propósito**: Remove toda a infraestrutura AWS.

**O que faz**:
1. Esvazia o bucket S3
2. Destrói todos os recursos do Terraform
3. Limpa arquivos de estado

**Quando usar**: Apenas quando quiser remover completamente o site.

**Uso**:
```bash
./scripts/destroy.sh
```

> ⚠️ **CUIDADO**: Esta ação é irreversível!

---

## 🔐 rotate-aws-keys.sh

**Propósito**: Rotaciona credenciais AWS para segurança.

**O que faz**:
1. Cria nova access key AWS
2. Configura no AWS CLI
3. Atualiza `terraform/terraform.tfvars`
4. Deleta a key antiga
5. Registra log em `logs/key-rotation.log`

**Quando usar**: A cada 15 dias (automático via crontab).

**Uso manual**:
```bash
./scripts/rotate-aws-keys.sh
```

**Agendamento automático**:
```
# Crontab (dias 1 e 15 de cada mês às 10h)
0 10 1,15 * * /caminho/scripts/rotate-aws-keys.sh
```

---

## 🔄 Como fazer parte do todo

```
┌─────────────────────────────────────────────────────────────────┐
│                         FLUXO DE DEPLOY                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   setup.sh                 deploy.sh              destroy.sh    │
│      │                        │                       │         │
│      ▼                        ▼                       ▼         │
│  ┌────────┐              ┌────────┐              ┌────────┐     │
│  │ Config │──────────────│ Deploy │──────────────│ Remove │     │
│  │ Inicial│              │  Site  │              │  Tudo  │     │
│  └────────┘              └────────┘              └────────┘     │
│      │                        │                                 │
│      │                        │     rotate-aws-keys.sh          │
│      │                        │            │                    │
│      ▼                        ▼            ▼                    │
│  terraform/               website/    Credenciais               │
│  terraform.tfvars         → S3        Rotacionadas              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📝 Boas Práticas

1. **Sempre execute da raiz do projeto**: `./scripts/nome.sh`
2. **Teste localmente antes do deploy**: Abra os HTMLs no navegador
3. **Mantenha credenciais seguras**: Rotacione a cada 15 dias
4. **Faça backup antes de destroy**: Salve arquivos importantes
