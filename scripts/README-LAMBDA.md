# 🔄 Lambda de Atualização Automática dos Carrosseis

Esta Lambda automatiza a atualização das fotos dos carrosseis do site ADMC, buscando imagens do Google Drive e publicando no S3.

## 📅 Agenda de Execução

- **Automático**: Todo dia **01** de cada mês às **06:00 (horário de Brasília)**
- **Manual**: Pode ser invocada a qualquer momento via console AWS

## 🚀 Como Configurar na AWS

### 1. Criar a Lambda

```bash
# Via AWS CLI
aws lambda create-function \
  --function-name admc-carousel-update \
  --runtime nodejs20.x \
  --handler index.handler \
  --timeout 60 \
  --memory-size 256 \
  --role arn:aws:iam::SEU_ACCOUNT_ID:role/lambda-carousel-role
```

Ou via Console AWS:
1. Acesse **AWS Lambda** no console
2. Clique em **Create function**
3. Escolha **Author from scratch**
4. Nome: `admc-carousel-update`
5. Runtime: **Node.js 20.x**
6. Clique em **Create function**
7. Cole o conteúdo de `lambda-update-carousel.js`
8. Em **Configuration > General**, defina:
   - Timeout: **1 minuto**
   - Memory: **256 MB**

### 2. Configurar Variáveis de Ambiente

Na Lambda, vá em **Configuration > Environment variables** e adicione:

| Variável | Valor |
|----------|-------|
| `S3_BUCKET` | `site-admc-prod-c1b9964c` |
| `CLOUDFRONT_ID` | `E2VQ6V66Z8BVT4` |
| `GOOGLE_API_KEY` | Sua API Key do Google Cloud |

### 3. Criar Role IAM

Crie uma role com as seguintes permissões:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "s3:PutObject"
            ],
            "Resource": "arn:aws:s3:::site-admc-prod-c1b9964c/*"
        },
        {
            "Effect": "Allow",
            "Action": [
                "cloudfront:CreateInvalidation"
            ],
            "Resource": "arn:aws:cloudfront::*:distribution/E2VQ6V66Z8BVT4"
        },
        {
            "Effect": "Allow",
            "Action": [
                "logs:CreateLogGroup",
                "logs:CreateLogStream",
                "logs:PutLogEvents"
            ],
            "Resource": "arn:aws:logs:*:*:*"
        }
    ]
}
```

### 4. Criar Trigger do EventBridge

```bash
# Criar a regra de agendamento
aws events put-rule \
  --name "admc-carousel-monthly-update" \
  --schedule-expression "cron(0 9 1 * ? *)" \
  --description "Atualiza carrosseis no dia 01 de cada mes as 06:00 BRT"

# Associar a Lambda à regra
aws events put-targets \
  --rule "admc-carousel-monthly-update" \
  --targets "Id"="1","Arn"="arn:aws:lambda:us-east-1:SEU_ACCOUNT_ID:function:admc-carousel-update"

# Dar permissão para o EventBridge invocar a Lambda
aws lambda add-permission \
  --function-name admc-carousel-update \
  --statement-id "EventBridgeRule" \
  --action "lambda:InvokeFunction" \
  --principal events.amazonaws.com \
  --source-arn "arn:aws:events:us-east-1:SEU_ACCOUNT_ID:rule/admc-carousel-monthly-update"
```

## 🔑 Obter Google API Key

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie ou selecione um projeto
3. Vá em **APIs & Services > Library**
4. Ative **Google Drive API**
5. Vá em **APIs & Services > Credentials**
6. Clique em **Create Credentials > API Key**
7. Restrinja a key (opcional mas recomendado):
   - Em **API restrictions**, selecione **Google Drive API**
   - Em **Application restrictions**, deixe **None** (para Lambda)

## 📁 Estrutura das Pastas no Drive

Pasta principal: [Fotos-Site-ADMC](https://drive.google.com/drive/folders/1ufxwfhreAsGhXDWAaDYNoDiVKclSgLHg)

```
Fotos-Site-ADMC/
├── KIDS/              ← 10 fotos na raiz
├── SAMTEEN/           ← 10 fotos na raiz
├── CONGRESSO-ADMC/    ← 10 fotos na raiz
├── UN.MASCULINA/      ← 10 fotos na raiz
├── UN.FEMININA/       ← 10 fotos na raiz
├── ORQUESTRA/         ← 10 fotos na raiz
├── RESTAURADOS/       ← 10 fotos na raiz
├── CONGREGACOES-ADMC/ ← 10 fotos na raiz
├── ANIVERSARIO-ADMC/  ← 10 fotos na raiz
└── RITMOS/            ← Criar quando houver fotos
```

### ⚠️ Regras Importantes

1. **Quantidade**: Manter **exatamente 10 fotos** na raiz de cada pasta
2. **Localização**: Fotos devem estar na **raiz** da pasta, não em subpastas
3. **Formato**: Usar arquivos de imagem (JPG, PNG, WebP)
4. **Permissão**: Pasta deve estar com compartilhamento público ou link

### IDs das Pastas

| Departamento | ID da Pasta |
|--------------|-------------|
| KIDS | `1O3P3MPFAGJS-jzTeRtrnY0SHRqIvi4LZ` |
| SAMTEEN | `1qlGb6XI7oLjIgle7LTnrsFM3mCt11K8r` |
| CONGRESSO | `1YsHmuGUS23nm5lgrOufH0vk7MRZ_s3Lz` |
| UN.MASCULINA | `1w7mMUbgjwfBufwimZVUmhaQGw89PnaxM` |
| UN.FEMININA | `1Leqdymvk25szbMhaKuKXjGvvQmfbz-UG` |
| ORQUESTRA | `1MuvoI5TQpQO8ArkHTocVOOxcgR44ueS8` |
| RESTAURADOS | `1trknoCj8piC2fqdShzFkFiIrc5XhUApH` |
| CONGREGAÇÕES | `1XvDt1Rvthh9jkm8WPYRaEocgBHHOkqDv` |
| ANIVERSÁRIO | `1m0_kN-h2PUS7EbRWU3OyGaWPzo6ABeMu` |

## 🧪 Testar Localmente

```bash
# Definir API Key
export GOOGLE_API_KEY="sua-api-key-aqui"

# Executar teste
node scripts/lambda-update-carousel.js
```

## 📊 Monitoramento

### Logs

Os logs ficam em **CloudWatch Logs** no grupo `/aws/lambda/admc-carousel-update`.

### Métricas

Monitore em **CloudWatch Metrics**:
- `Invocations` - Número de execuções
- `Errors` - Falhas
- `Duration` - Tempo de execução

## 💰 Custo Estimado

| Recurso | Uso | Custo/mês |
|---------|-----|-----------|
| Lambda | 1x/mês, ~30s | ~$0.001 |
| CloudWatch | Logs | ~$0.01 |
| S3 | 1 PUT | ~$0.00 |
| CloudFront Invalidation | 1x | $0.00 |
| **Total** | | **~$0.01/mês** |

## 🔧 Adicionar Novo Departamento

1. **Crie a pasta** no Google Drive (dentro de Fotos-Site-ADMC)
2. **Anote o ID** da pasta (URL: `drive.google.com/drive/folders/ID_AQUI`)
3. **Edite** `lambda-update-carousel.js` e adicione no objeto `DEPARTMENTS`:

```javascript
novoDepto: {
    name: 'Nome do Departamento',
    folderId: 'ID_DA_PASTA_AQUI',
    htmlFile: 'pagina.html',
    carouselId: 'carouselId',
    maxPhotos: 10
}
```

4. **Deploy** a nova versão da Lambda
5. **Execute manualmente** para testar

## 📞 Suporte

Para problemas ou dúvidas:
- Verifique os logs no CloudWatch
- Confirme que a pasta do Drive está pública
- Teste a API Key no Google Cloud Console
