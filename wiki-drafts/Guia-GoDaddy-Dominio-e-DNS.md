# Guia GoDaddy - Dominio e DNS

Este guia documenta a configuracao basica do dominio mensageirosdecristo.com no GoDaddy.

## Conta de acesso

- Conta operacional vinculada: mensageirosdecristo.sede@gmail.com
- Recomendacao:
  - manter 2FA habilitado
  - registrar metodo de recuperacao de conta
  - limitar compartilhamento de credenciais

## Dominio principal

- Dominio: mensageirosdecristo.com
- Renovacao: anual (obrigatoria)

## Renovacao anual

Checklist minimo:

1. Confirmar data de expiracao no painel do GoDaddy.
2. Validar renovacao automatica habilitada.
3. Confirmar cartao/metodo de pagamento valido.
4. Registrar lembrete manual de renovacao (30 e 7 dias antes).

## Configuracao basica de DNS

### Caso de uso com Firebase Hosting

Para subdominio www:

- Tipo: CNAME
- Host: www
- Valor: ghs.googlehosted.com
- TTL: 1 hora (ou padrao)

Observacao:

- O valor final deve seguir exatamente o que o Firebase pedir na tela de dominio customizado.

### Dominio raiz (@)

O dominio raiz pode exigir:

- registros A especificos do Firebase
- e/ou TXT de verificacao de propriedade

Sempre usar os registros exibidos no fluxo de "Add custom domain" do Firebase.

## Erros comuns de DNS

### ERR_CERT_COMMON_NAME_INVALID

Causa comum:

- DNS apontado, mas dominio nao adicionado/validado no Firebase

Acao:

1. Adicionar dominio no Firebase Hosting.
2. Aplicar registros DNS exatamente como solicitado.
3. Aguardar emissao SSL.

### NXDOMAIN

Causa comum:

- registro ausente ou host incorreto

Acao:

1. Confirmar existencia do registro no GoDaddy.
2. Revisar host e valor.
3. Aguardar propagacao.

## Boas praticas de operacao DNS

- Evitar alteracoes simultaneas em varios registros sem plano.
- Registrar toda mudanca com data e motivo.
- Preferir alteracoes em janela de menor trafego.
- Validar apos cada alteracao (HTTP, HTTPS, certificado).

## Quando acionar suporte tecnico

Acionar Adeilson Araujo quando houver:

- falha de propagacao prolongada
- erro SSL apos configuracao correta
- necessidade de migracao de apontamento
- troca de estrategia de roteamento de dominio
