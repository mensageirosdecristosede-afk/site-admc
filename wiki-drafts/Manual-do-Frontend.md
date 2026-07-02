# Manual do Frontend - Site ADMC

Este manual descreve o que o usuário encontra em cada página, como usar e como alterar quando aplicável.

## Visão geral

O site é estático, composto por páginas HTML na pasta `website/`, com estilos em `website/assets/css/style.css` e scripts em `website/assets/js/`.

## Página inicial

### index.html
- O que encontra:
  - apresentação da ADMC
  - acessos rápidos para ministérios e páginas institucionais
  - destaques e navegação principal
- Como usar:
  - navegar pelos menus e blocos de destaque
- Como alterar:
  - editar títulos, textos e chamadas no arquivo `website/index.html`

## Páginas institucionais

### sobre.html
- O que encontra: história, identidade e visão da igreja
- Como usar: leitura institucional para visitantes
- Como alterar: editar seções de texto em `website/sobre.html`

### oracao-contato.html
- O que encontra: canais de contato e pedidos de oração
- Como usar: preencher e acionar os meios de contato exibidos
- Como alterar: atualizar texto e informações em `website/oracao-contato.html`

### dizimos.html
- O que encontra: orientações para dízimos/ofertas
- Como usar: consultar instruções e meios disponíveis
- Como alterar: atualizar dados e instruções em `website/dizimos.html`

### faq.html
- O que encontra: perguntas frequentes
- Como usar: consultar dúvidas comuns
- Como alterar: adicionar/remover blocos de pergunta e resposta em `website/faq.html`

### devocional.html
- O que encontra: conteúdo devocional
- Como usar: leitura de reflexão e orientação espiritual
- Como alterar: editar texto devocional em `website/devocional.html`

### filiais.html
- O que encontra: informações de congregações/filiais
- Como usar: localizar unidades e referências
- Como alterar: atualizar lista e dados em `website/filiais.html`

### congresso.html
- O que encontra: conteúdo relacionado a congresso/eventos
- Como usar: consultar informações de programação
- Como alterar: editar conteúdo em `website/congresso.html`

### ministerios.html
- O que encontra: visão geral dos ministérios
- Como usar: ponto central para acessar páginas ministeriais
- Como alterar: atualizar cards/links em `website/ministerios.html`

## Páginas de ministérios

### restaurados.html
- O que encontra: ministério de louvor Restaurados Pela Graça
- Como usar: conhecer equipe, atuação e agenda
- Como alterar: ajustar conteúdo em `website/restaurados.html`

### samteen.html
- O que encontra: ministério jovem SAMTEEN
- Como usar: acompanhar identidade e atividades
- Como alterar: editar conteúdo em `website/samteen.html`

### admc-kids.html
- O que encontra: ministério infantil ADMC Kids
- Como usar: consulta por pais e responsáveis
- Como alterar: editar conteúdo em `website/admc-kids.html`

### uniao-masculina.html
- O que encontra: ministério masculino
- Como usar: conhecer ações e propósito
- Como alterar: editar conteúdo em `website/uniao-masculina.html`

### uniao-feminina.html
- O que encontra: ministério feminino
- Como usar: conhecer ações e propósito
- Como alterar: editar conteúdo em `website/uniao-feminina.html`

### ministerio-familia.html
- O que encontra: ministério da família
- Como usar: acompanhar orientações e atividades
- Como alterar: editar conteúdo em `website/ministerio-familia.html`

### lira-de-davi.html
- O que encontra: ministério/orquestra Lira de Davi
- Como usar: conhecer atuação musical
- Como alterar: editar conteúdo em `website/lira-de-davi.html`

### grupo-ritmos.html
- O que encontra: ministério de coreografia
- Como usar: conhecer propostas e participação
- Como alterar: editar conteúdo em `website/grupo-ritmos.html`

### midia.html
- O que encontra: equipe de mídia e comunicação
- Como usar: conhecer funções e suporte
- Como alterar: editar conteúdo em `website/midia.html`

### ebd.html
- O que encontra: Escola Bíblica Dominical
- Como usar: consulta de organização da EBD
- Como alterar: editar conteúdo em `website/ebd.html`

### escola-teologia.html
- O que encontra: informações da escola de teologia
- Como usar: consulta de formação e estudo
- Como alterar: editar conteúdo em `website/escola-teologia.html`

### missoes.html
- O que encontra: ministério de missões
- Como usar: consultar frentes e ações missionárias
- Como alterar: editar conteúdo em `website/missoes.html`

### assistencia-social.html
- O que encontra: ações de assistência social
- Como usar: conhecer projetos e apoio
- Como alterar: editar conteúdo em `website/assistencia-social.html`

### noe.html
- O que encontra: NOE (melhor idade)
- Como usar: consulta de atividades e direcionamento
- Como alterar: editar conteúdo em `website/noe.html`

## Página de erro

### error.html
- O que encontra: página de fallback para erros de navegação
- Como usar: retorno para navegação principal
- Como alterar: editar layout e mensagens em `website/error.html`

## Componentes compartilhados

### CSS global
- Arquivo: `website/assets/css/style.css`
- Função: identidade visual, responsividade, tipografia, cores e layout
- Alteração: editar com cautela para evitar regressões visuais globais

### JavaScript principal
- Arquivo: `website/assets/js/main.js`
- Função: interações globais do frontend
- Alteração: ajustar comportamentos de UI e navegação

### Outros scripts
- `website/assets/js/integrations.js`: integrações externas
- `website/assets/js/youtube-live-detector.js`: detecção de live
- `website/assets/js/carousel-config.js`: configuração de carrossel
- `website/assets/js/sara-assistant.js`: recursos do assistente SARA

## Como editar conteúdo com segurança

1. Localize a página HTML correspondente.
2. Edite apenas os blocos de texto necessários.
3. Teste localmente no navegador.
4. Valide visualmente em desktop e mobile.
5. Faça deploy somente após validação.

## Como publicar (deploy)

Na raiz do projeto, execute:

```bash
./scripts/deploy.sh chatbot-admc
```

## Quando acionar manutenção técnica

Acionar quando houver:

- erro de carregamento de página
- links quebrados
- falha de deploy
- problema com domínio/certificado SSL
- comportamento anormal de scripts JS
- necessidade de mudança estrutural do site

## Responsável por manutenção

- Nome: Adeilson Araujo
- Escopo: manutenção técnica, correções críticas, publicação e ajustes estruturais do site