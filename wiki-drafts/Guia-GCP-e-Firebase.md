# Guia GCP e Firebase

Este guia descreve os elementos principais de operacao no ambiente GCP/Firebase do site ADMC.

## Conta de acesso

- Conta de gestao operacional: mensageirosdecristo.sede@gmail.com

## Projeto principal

- Firebase/GCP: chatbot-admc

## Servicos utilizados

### Firebase Hosting

Uso:

- publicacao do frontend estatico
- entrega por CDN global
- suporte a dominio customizado

URLs relevantes:

- https://chatbot-admc.web.app
- https://admc-sede.web.app

### Google Cloud (GCP)

Uso:

- base de projeto e faturamento
- integracao com recursos de hosting
- administracao de permissoes por IAM

## Operacao diaria

1. Verificar se o projeto correto esta selecionado.
2. Publicar via script de deploy.
3. Validar pagina inicial e paginas criticas.
4. Conferir estado do dominio customizado (se em uso).

## Publicacao do site

Comando padrao:

```bash
./scripts/deploy.sh chatbot-admc
```

## Dominio customizado no Firebase

Passos resumidos:

1. Acessar Hosting no projeto correto.
2. Add custom domain.
3. Inserir dominio/subdominio.
4. Aplicar no GoDaddy os registros solicitados pelo Firebase.
5. Aguardar verificacao e emissao SSL.

## Alertas operacionais

- Se web.app funcionar e dominio falhar: problema geralmente e DNS/SSL.
- Se ambos falharem: revisar deploy, hosting e status do projeto.

## Governanca minima

- manter acesso administrativo sob controle
- revisar usuarios com acesso periodicamente
- registrar mudancas criticas de infraestrutura

## Escalonamento

Para incidentes de producao e alteracoes sensiveis:

- Acionar Adeilson Araujo
