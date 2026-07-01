# Site ADMC - Deploy na GCP (Firebase Hosting)

Site oficial da ADMC com páginas estáticas (HTML/CSS/JS), publicado no Firebase Hosting com foco em custo zero.

## Objetivo atual

- Ambiente AWS foi descontinuado para este projeto.
- Deploy oficial agora é na GCP via Firebase Hosting.
- Estratégia de custo: manter somente recursos de camada gratuita e monitorar consumo.

## Estrutura principal

- `website/`: código do site.
- `scripts/setup.sh`: valida ambiente local para Firebase.
- `scripts/deploy.sh`: publica o site no Firebase Hosting.
- `scripts/destroy.sh`: substitui conteúdo publicado por página de manutenção.
- `firebase.json`: configuração de hosting.
- `.firebaserc`: projeto Firebase padrão (atualmente `chatbot-admc`).

## Deploy rápido

1. Instalar dependências locais:

```bash
sudo apt install -y nodejs npm
npm install -g firebase-tools
```

2. Login:

```bash
firebase login
```

3. Rodar setup:

```bash
./scripts/setup.sh
```

4. Deploy para o projeto padrão do `.firebaserc`:

```bash
./scripts/deploy.sh
```

5. Deploy para um projeto específico:

```bash
./scripts/deploy.sh chatbot-admc
```

## Custos zero (boas práticas)

- Use apenas Firebase Hosting estático.
- Não habilite serviços pagos (Cloud Run, Cloud SQL, Load Balancer, etc.) para este site.
- Configure alerta de orçamento no Billing da GCP com limite baixo (ex: R$ 5).
- Monitore uso de banda/storage do Hosting mensalmente.

## Observações sobre legado AWS

- A pasta `terraform/` e scripts antigos de AWS foram mantidos apenas como histórico.
- Não são necessários para o deploy atual em GCP.

## Contato

Assembleia de Deus Mensageiros de Cristo - Valparaíso de Goiás
