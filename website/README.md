# 📁 Website - Código Fonte do Site

Este diretório contém todos os arquivos HTML, CSS, JavaScript e imagens do site da ADMC.

---

## 📋 Estrutura

```
website/
├── index.html              # Página inicial
├── sobre.html              # Sobre a igreja
├── ministerios.html        # Lista de ministérios
├── oracao-contato.html     # Pedidos de oração e contato
├── dizimos.html            # Dízimos e ofertas
├── error.html              # Página de erro 404
│
├── 📁 assets/              # CSS, JS e ícones
│   └── README.md           # Documentação dos assets
│
├── 📁 images/              # Imagens e logos
│   └── README.md           # Documentação das imagens
│
└── [páginas de ministérios]
```

---

## 📄 Páginas

### Páginas Principais

| Arquivo | Descrição |
|---------|-----------|
| `index.html` | Página inicial com destaques e acesso rápido |
| `sobre.html` | História e informações da igreja |
| `ministerios.html` | Lista de todos os ministérios |
| `oracao-contato.html` | Formulário de oração e contato |
| `dizimos.html` | Informações sobre dízimos e ofertas (PIX) |
| `error.html` | Página exibida em erros 404 |

### Páginas de Ministérios

| Arquivo | Ministério |
|---------|------------|
| `restaurados.html` | 🎸 Restaurados Pela Graça (Louvor) |
| `samteen.html` | 👥 SAMTEEN (Jovens) |
| `admc-kids.html` | 👶 ADMC Kids (Crianças) |
| `uniao-masculina.html` | 👨 União Masculina (Omega) |
| `uniao-feminina.html` | 👩 União Feminina (Alfa) |
| `lira-de-davi.html` | 🎵 Lira de Davi (Orquestra) |
| `grupo-ritmos.html` | 🕺 Grupo Ritmos (Coreografia) |
| `midia.html` | 🎥 Equipe de Mídia |
| `ebd.html` | 📖 Escola Bíblica Dominical |
| `escola-teologia.html` | 🎓 Escola de Teologia |
| `missoes.html` | ✈️ Missões |
| `assistencia-social.html` | 🤝 Assistência Social |
| `noe.html` | 👴 NOE (Melhor Idade) |
| `filiais.html` | ⛪ Congregações e Filiais |
| `congresso.html` | 🎪 Congresso |

---

## 🎨 Padrão de Páginas

Todas as páginas seguem a mesma estrutura:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Página - ADMC</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
    <!-- Header com navegação -->
    <header>...</header>
    
    <!-- Conteúdo principal -->
    <main>...</main>
    
    <!-- Footer -->
    <footer>...</footer>
    
    <!-- Scripts -->
    <script src="assets/js/main.js"></script>
    <script src="assets/js/integrations.js"></script>
</body>
</html>
```

---

## ✏️ Como Editar

### Alterar Texto
1. Abra o arquivo `.html` desejado
2. Localize o texto a ser alterado
3. Faça a modificação
4. Salve e teste no navegador

### Adicionar Nova Página
1. Copie uma página existente como modelo
2. Renomeie o arquivo
3. Edite o conteúdo
4. Adicione link no menu de navegação (`ministerios.html`)

### Alterar Estilos
- Edite `assets/css/style.css`
- Veja [assets/README.md](assets/README.md) para detalhes

---

## 🧪 Testar Localmente

```bash
# Opção 1: Abrir diretamente no navegador
# Clique duplo no arquivo index.html

# Opção 2: Servidor local (Python)
cd website
python3 -m http.server 8000
# Acesse: http://localhost:8000

# Opção 3: Servidor local (Node.js)
npx serve website
```

---

## 🚀 Deploy

Após editar, faça o deploy:

```bash
# Da raiz do projeto
./scripts/deploy.sh chatbot-admc
```

O script:
1. Publica todos os arquivos da pasta `website/` no Firebase Hosting
2. Atualiza automaticamente o conteúdo servido
3. Exibe no terminal a URL final publicada

---

## 🔄 Como fazer parte do todo

```
┌─────────────────────────────────────────────────────────────────┐
│                      FLUXO DO WEBSITE                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   website/                                                      │
│      │                                                          │
│      ├── *.html ─────────────┐                                  │
│      │                       │                                  │
│      ├── assets/             │    deploy.sh                     │
│      │   ├── css/style.css ──┼────────────────▶ Firebase Hosting │
│      │   ├── js/*.js ────────┤                    │             │
│      │   └── img/* ──────────┤                    │             │
│      │                       │                    ▼             │
│      └── images/* ───────────┘               CDN global         │
│                                                   │             │
│                                                   ▼             │
│                                              Usuários           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

Todos os arquivos do `website/` são enviados para o Firebase Hosting e distribuídos globalmente.

---

## 📝 Boas Práticas

1. **Otimize imagens**: Comprima antes de adicionar (máx. 500KB)
2. **Teste responsividade**: Verifique em mobile, tablet e desktop
3. **Valide HTML**: Use o [W3C Validator](https://validator.w3.org/)
4. **Mantenha consistência**: Siga o padrão visual existente
5. **Atualize navegação**: Ao criar página, adicione no menu
