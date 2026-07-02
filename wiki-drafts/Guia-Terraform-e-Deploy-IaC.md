# Guia Terraform e Deploy IaC

Este guia organiza o uso de Terraform no repositorio e explica um fluxo seguro de deploy de infraestrutura como codigo.

## Contexto

A operacao principal atual do site esta focada em Firebase Hosting, mas o repositorio ainda possui estrutura Terraform em terraform/ para cenarios de infraestrutura.

## Diretorio Terraform

- caminho: terraform/
- arquivos principais:
  - provider.tf
  - variables.tf
  - main.tf
  - outputs.tf
  - terraform.tfvars (local, sensivel)
  - terraform.tfvars.example (modelo)

## Pre-requisitos

- Terraform instalado
- credenciais validas do provedor alvo
- variaveis preenchidas conforme ambiente

## Fluxo recomendado de IaC

1. Entrar no diretorio terraform/.
2. Inicializar:

```bash
terraform init
```

3. Validar sintaxe:

```bash
terraform validate
```

4. Gerar plano:

```bash
terraform plan -out=tfplan
```

5. Revisar o plano com cuidado.
6. Aplicar somente se aprovado:

```bash
terraform apply tfplan
```

## Boas praticas

- Nunca aplicar sem revisar plan.
- Evitar commitar arquivos sensiveis.
- Manter terraform.tfvars fora de exposicao publica.
- Usar terraform.tfvars.example como referencia.
- Registrar mudancas de infraestrutura no changelog.

## Estado e seguranca

- proteger state e backups
- evitar conflitos de execucao simultanea
- manter padrao consistente de variaveis

## Relacao com deploy do site

- Deploy de frontend: scripts/deploy.sh (Firebase Hosting)
- Deploy IaC: terraform (infraestrutura)

Ambos podem coexistir, com responsabilidades separadas.

## Quando usar Terraform neste projeto

Usar Terraform quando houver necessidade de:

- provisionar/ajustar recursos de infraestrutura
- replicar ambiente de forma controlada
- manter historico de configuracao de infra via codigo

## Suporte

Para mudancas de IaC ou incidentes de infraestrutura:

- Acionar Adeilson Araujo
