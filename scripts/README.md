# Scripts de automacao

Fluxo atual: Firebase Hosting (GCP).

## Scripts ativos

- `setup.sh`: valida Node/npm/Firebase CLI e mostra o fluxo de login/deploy.
- `deploy.sh`: publica `website/` no Firebase Hosting.
- `destroy.sh`: publica uma pagina minima de indisponibilidade.

## Uso

1. Setup:

```bash
./scripts/setup.sh
```

2. Deploy com projeto padrao:

```bash
./scripts/deploy.sh
```

3. Deploy com projeto especifico:

```bash
./scripts/deploy.sh chatbot-admc
```

4. Substituir site por pagina de manutencao:

```bash
./scripts/destroy.sh
```

## Scripts legados (AWS)

- `rotate-aws-keys.sh`
- `lambda-update-carousel.js`
- `README-LAMBDA.md`

Esses itens foram mantidos como historico e nao fazem parte do deploy atual em GCP.
