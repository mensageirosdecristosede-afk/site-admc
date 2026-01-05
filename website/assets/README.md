# 📁 Assets - Recursos Estáticos

Este diretório contém os recursos estáticos do site: CSS, JavaScript e ícones.

---

## 📋 Estrutura

```
assets/
├── README.md           # Este arquivo
├── css/
│   └── style.css       # Estilos globais do site
├── js/
│   ├── main.js         # Funcionalidades gerais
│   └── integrations.js # Integrações com APIs externas
└── img/
    ├── logo.png        # Logo principal da ADMC
    ├── logo-alt.jpg    # Logo alternativa
    ├── favicon.ico     # Favicon do navegador
    ├── favicon.png     # Favicon PNG
    └── apple-touch-icon.png  # Ícone para iOS
```

---

## 📁 Subdiretórios

### css/
Contém os estilos visuais do site.

| Arquivo | Descrição |
|---------|-----------|
| `style.css` | Estilos globais: cores, fontes, layout, responsividade |

### js/
Contém os scripts JavaScript.

| Arquivo | Descrição |
|---------|-----------|
| `main.js` | Menu mobile, scroll suave, animações |
| `integrations.js` | YouTube API, Instagram embed, WhatsApp |

### img/
Contém ícones e logos do sistema.

| Arquivo | Uso |
|---------|-----|
| `logo.png` | Header do site |
| `logo-alt.jpg` | Fundo branco (fallback) |
| `favicon.ico` | Aba do navegador |
| `apple-touch-icon.png` | Ícone no iOS |

---

## 🎨 css/style.css

### Variáveis CSS

```css
:root {
    --primary-color: #1a365d;    /* Azul escuro */
    --secondary-color: #e2e8f0;  /* Cinza claro */
    --accent-color: #ecc94b;     /* Dourado */
    --text-color: #2d3748;       /* Texto */
    --white: #ffffff;
}
```

### Seções Principais

| Seção | Linhas | Descrição |
|-------|--------|-----------|
| Reset | 1-50 | Normalização de estilos |
| Variáveis | 51-70 | Cores e fontes |
| Layout | 71-200 | Grid e containers |
| Header | 201-350 | Navegação e logo |
| Hero | 351-450 | Banner principal |
| Cards | 451-600 | Cartões de ministérios |
| Footer | 601-750 | Rodapé |
| Responsivo | 751+ | Media queries |

### Como Alterar Cores

1. Localize `:root` no início do arquivo
2. Altere os valores das variáveis
3. Todas as cores do site mudarão automaticamente

---

## ⚡ js/main.js

### Funcionalidades

| Função | Descrição |
|--------|-----------|
| `toggleMenu()` | Abre/fecha menu mobile |
| `smoothScroll()` | Scroll suave para âncoras |
| `animateOnScroll()` | Animações ao rolar |
| `lazyLoadImages()` | Carregamento lazy de imagens |

### Uso

```html
<script src="assets/js/main.js"></script>
```

---

## 🔗 js/integrations.js

### Integrações

| API | Função | Configuração |
|-----|--------|--------------|
| YouTube | Embed de vídeos | `youtube_channel_id` em terraform.tfvars |
| Instagram | Feed de posts | `instagram_username` em terraform.tfvars |
| WhatsApp | Botão de contato | `whatsapp_number` em terraform.tfvars |

### Uso

```html
<script src="assets/js/integrations.js"></script>
```

### Configuração

As variáveis são injetadas automaticamente durante o deploy via Terraform.

---

## ✏️ Como Editar

### Alterar Estilos

```bash
# Edite o arquivo CSS
nano website/assets/css/style.css

# Teste localmente (abra um HTML no navegador)
# Faça deploy
./scripts/deploy.sh
```

### Adicionar Novo Estilo

1. Localize a seção apropriada no CSS
2. Adicione suas regras
3. Use as variáveis CSS existentes para consistência

### Adicionar Novo Script

1. Crie o arquivo em `assets/js/`
2. Adicione `<script src="assets/js/novo.js"></script>` no HTML
3. Coloque antes do `</body>`

---

## 🔄 Como fazer parte do todo

```
┌─────────────────────────────────────────────────────────────────┐
│                      FLUXO DOS ASSETS                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  assets/                                                        │
│     │                                                           │
│     ├── css/style.css ────────▶ Aparência visual               │
│     │                               │                           │
│     ├── js/main.js ───────────▶ Interatividade                 │
│     │                               │                           │
│     ├── js/integrations.js ───▶ YouTube/Instagram              │
│     │                               │                           │
│     └── img/* ────────────────▶ Ícones e logos                 │
│                                     │                           │
│                                     ▼                           │
│                              Páginas HTML                       │
│                           (website/*.html)                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

Os assets são referenciados por todas as páginas HTML e definem a aparência e comportamento do site.

---

## 📝 Boas Práticas

1. **CSS**: Use variáveis para cores, mantenha organizado por seções
2. **JavaScript**: Prefira funções pequenas, documente código complexo
3. **Imagens**: Otimize tamanho, use formatos modernos (WebP)
4. **Nomes**: Use nomes descritivos em inglês ou português consistente
