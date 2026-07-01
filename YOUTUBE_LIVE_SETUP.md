# Configuracao da deteccao automatica de live

## Objetivo

Detectar lives do YouTube e exibir automaticamente no site hospedado no Firebase Hosting.

## API key (YouTube Data API v3)

1. Acesse Google Cloud Console.
2. No projeto que vai usar para o site, habilite YouTube Data API v3.
3. Crie uma API key em Credenciais.
4. Restrinja por HTTP referrer com seu dominio de producao do Firebase (e opcionalmente dominio customizado).
5. Restrinja a chave para YouTube Data API v3.

## Configuracao no codigo

No arquivo `website/assets/js/youtube-live-detector.js` ajuste:

```javascript
const API_KEY = 'SUA_CHAVE_AQUI';
```

## Frequencia recomendada para manter gratis

No mesmo arquivo, use intervalo de 15 minutos para nao estourar cota diaria:

```javascript
checkInterval: 900000
```

Referencia rapida:

- 5 min: alto consumo da cota gratuita.
- 15 min: adequado para cota gratuita na maioria dos cenarios.

## Teste

1. Salve a chave no arquivo.
2. Rode deploy:

```bash
./scripts/deploy.sh chat-bot-admc
```

3. Abra o site publicado e acompanhe o console do navegador.

## Troubleshooting

- Erro 403/400: chave invalida, restricao errada ou API nao habilitada.
- Live nao aparece: canal sem live ativa ou atraso conforme `checkInterval`.
