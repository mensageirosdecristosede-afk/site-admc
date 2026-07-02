# Manual da Infraestrutura e Backend do Site ADMC

Este manual descreve a infraestrutura atual do site ADMC, responsabilidades operacionais e procedimentos de manutencao.

## Escopo

Este documento cobre:

- hospedagem e publicacao do frontend
- servicos em GCP e Firebase
- operacao de dominio e DNS no GoDaddy
- uso de Terraform no projeto
- rotina de suporte e manutencao

## Responsavel tecnico

- Nome: Adeilson Araujo
- Contato operacional principal: mensageirosdecristo.sede@gmail.com
- Responsabilidades:
  - manutencao tecnica do site
  - ajustes de infraestrutura
  - deploy e publicacao
  - correcoes criticas de indisponibilidade

## Arquitetura atual (resumo)

- Frontend estatico servido por Firebase Hosting
- Projeto Firebase/GCP principal: chatbot-admc
- Site de hosting ativo:
  - chatbot-admc.web.app
  - admc-sede.web.app
- Dominio institucional: mensageirosdecristo.com
- DNS gerenciado via GoDaddy

## Repositorio e diretorios importantes

- frontend: website/
- scripts operacionais: scripts/
- infraestrutura IaC: terraform/
- configuracao hosting: firebase.json e .firebaserc

## Fluxo de deploy recomendado

1. Atualizar conteudo/codigo no repositorio.
2. Validar localmente as paginas alteradas.
3. Executar deploy:

```bash
./scripts/deploy.sh chatbot-admc
```

4. Validar URL publicada e paginas criticas.
5. Confirmar status de dominio customizado (quando aplicavel).

## Rotina de manutencao

### Manutencao corretiva

Aplicar quando houver:

- site fora do ar
- erro de certificado SSL
- pagina quebrada
- falha de script frontend
- problema de DNS

### Manutencao preventiva

- revisar expiracao de dominio anualmente
- revisar status de SSL do dominio customizado
- validar deploy apos alteracoes relevantes
- manter documentacao de operacao atualizada

## Dependencias externas criticas

- GitHub (codigo e versionamento)
- Firebase Hosting (publicacao)
- GCP Console (projeto e recursos)
- GoDaddy (dominio e DNS)
- Conta de gestao: mensageirosdecristo.sede@gmail.com

## Plano de contingencia rapido

Se o dominio customizado falhar:

1. Confirmar acesso por URL web.app.
2. Validar DNS no GoDaddy.
3. Validar dominio no Firebase Hosting.
4. Reexecutar deploy para garantir versao atual.
5. Acionar Adeilson Araujo para ajuste tecnico.

## Guias complementares

- GoDaddy e DNS: Guia-GoDaddy-Dominio-e-DNS
- GCP e Firebase: Guia-GCP-e-Firebase
- Terraform e deploy IaC: Guia-Terraform-e-Deploy-IaC
