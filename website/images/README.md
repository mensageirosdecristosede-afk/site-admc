# 📁 Images - Imagens e Logos dos Ministérios

Este diretório contém as imagens específicas dos ministérios e conteúdos do site.

---

## 📋 Arquivos

### Logos dos Ministérios

| Arquivo | Ministério | Usado em |
|---------|------------|----------|
| `logo samteen.png` | SAMTEEN | samteen.html |
| `logo samteenup v2.png` | SAMTEEN UP | samteen.html |
| `Restaurados-semfundo.png` | Restaurados | restaurados.html |
| `restaurados_logo.jpeg` | Restaurados | restaurados.html |
| `Logo Orquestra.png` | Lira de Davi | lira-de-davi.html |
| `Logo Orquestra-sem fundo.png` | Lira de Davi | lira-de-davi.html |
| `logo-uniao-feminina.jpg` | União Feminina | uniao-feminina.html |
| `logo-uniao-masculina.jpg` | União Masculina | uniao-masculina.html |
| `Logo Midia - Logo Midia.png` | Mídia | midia.html |
| `Logo-PODCAST.png` | Podcast | midia.html |
| `GSAM GERAL.png` | GSAM | ministerios.html |

### Logos da Igreja

| Arquivo | Descrição | Usado em |
|---------|-----------|----------|
| `logo_admc-transparente.png` | Logo sem fundo | index.html |
| `logo-fundo_branco.jpg` | Logo com fundo | fallback |
| `logo-admc-animada.mov` | Logo animada | (vídeo) |

### Liderança

| Arquivo | Pessoa | Usado em |
|---------|--------|----------|
| `boanerges.jpg` | Pr. Boanerges | sobre.html |
| `leivyson.jpg` | Pr. Leivyson | sobre.html |
| `helena.jpg` | Pra. Helena | sobre.html |

### Tema Anual

| Arquivo | Descrição |
|---------|-----------|
| `tema-admc-2026.jpeg` | Tema do ano 2026 |

### Financeiro

| Arquivo | Descrição | Usado em |
|---------|-----------|----------|
| `A4 Qr Code E Chave Pix...` | QR Code PIX | dizimos.html |
| `qrcode_pix_estatico_valido.png` | QR Code PIX pequeno | dizimos.html |

### Outros

| Arquivo | Descrição |
|---------|-----------|
| `Assistência Social (Story).png` | Banner assistência social |
| `logo-youtube-marca.png` | Logo YouTube |

---

## 🖼️ Formatos Recomendados

| Formato | Uso | Tamanho Máximo |
|---------|-----|----------------|
| `.png` | Logos com transparência | 500 KB |
| `.jpg` / `.jpeg` | Fotos | 300 KB |
| `.webp` | Imagens otimizadas | 200 KB |
| `.svg` | Ícones e logos vetoriais | 50 KB |

---

## ➕ Como Adicionar Nova Imagem

### 1. Preparar a Imagem

```bash
# Otimizar com ImageMagick (opcional)
convert imagem.png -resize 800x800\> -quality 85 imagem_otimizada.png
```

### 2. Copiar para o Diretório

```bash
cp /caminho/nova-imagem.png website/images/
```

### 3. Usar no HTML

```html
<img src="images/nova-imagem.png" alt="Descrição da imagem">
```

### 4. Deploy

```bash
./scripts/deploy.sh
```

---

## 🗑️ Arquivos que podem ser removidos

| Arquivo | Motivo |
|---------|--------|
| `*.jpeg:Zone.Identifier` | Metadado do Windows (WSL) |

Para limpar:
```bash
find website/images -name "*Zone.Identifier" -delete
```

---

## 🔄 Como fazer parte do todo

```
┌─────────────────────────────────────────────────────────────────┐
│                      FLUXO DAS IMAGENS                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  images/                                                        │
│     │                                                           │
│     ├── Logos ministérios ────▶ Páginas específicas            │
│     │   (samteen, restaurados...)     (samteen.html, etc)       │
│     │                                                           │
│     ├── Logos igreja ─────────▶ Header/Footer                  │
│     │   (logo_admc-transparente)      (todas as páginas)        │
│     │                                                           │
│     ├── Liderança ────────────▶ Página Sobre                   │
│     │   (boanerges, helena...)        (sobre.html)              │
│     │                                                           │
│     └── PIX/Financeiro ───────▶ Página Dízimos                 │
│         (qrcode_pix...)               (dizimos.html)            │
│                                                                 │
│                         │                                       │
│                         ▼                                       │
│                    S3 Bucket                                    │
│                 (via deploy.sh)                                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📝 Boas Práticas

1. **Nomeie descritivamente**: `logo-ministerio.png` não `img1.png`
2. **Otimize tamanho**: Máximo 500KB por imagem
3. **Use transparência**: Para logos, prefira PNG com fundo transparente
4. **Mantenha originais**: Guarde originais fora do projeto (Drive, etc)
5. **Evite espaços**: Use hífens no nome (`logo-samteen.png`)

---

## 📊 Tamanho Atual do Diretório

Para verificar:
```bash
du -sh website/images/
```

Mantenha abaixo de **50 MB** para deploy rápido.
