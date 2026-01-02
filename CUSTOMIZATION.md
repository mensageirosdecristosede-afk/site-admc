# 🎨 CUSTOMIZAÇÃO - Site ADMC

Guia para personalizar o site com a identidade visual da sua igreja.

## 🎨 Cores e Identidade Visual

### Alterar Cores Principais

Edite: `website/assets/css/style.css`

```css
:root {
    /* Cores Principais - ALTERE AQUI */
    --primary-color: #0066cc;      /* Azul principal */
    --primary-dark: #004999;       /* Azul escuro */
    --primary-light: #3385d6;      /* Azul claro */
    --secondary-color: #ff6b35;    /* Laranja/vermelho */
    --accent-color: #ffd23f;       /* Amarelo/dourado */
}
```

**Sugestões de paletas de cores para igrejas:**

1. **Clássico Azul e Dourado**
   ```css
   --primary-color: #003d7a;
   --secondary-color: #d4af37;
   ```

2. **Moderno Verde e Azul**
   ```css
   --primary-color: #00695c;
   --secondary-color: #00acc1;
   ```

3. **Tradicional Vinho e Ouro**
   ```css
   --primary-color: #8b1538;
   --secondary-color: #ffc107;
   ```

## 🖼️ Adicionar Logo da Igreja

### Formato Recomendado
- Tamanho: 200x200px ou maior
- Formato: PNG com fundo transparente
- Peso: Máximo 100KB

### Como Adicionar

```bash
# Substitua o arquivo de logo
cp /caminho/seu-logo.png website/assets/img/logo.png

# Ou se for SVG:
cp /caminho/seu-logo.svg website/assets/img/logo.svg

# Atualize o HTML se mudar de PNG para SVG
# Em todos os arquivos .html, troque:
# <img src="assets/img/logo.png" ...>
# por:
# <img src="assets/img/logo.svg" ...>
```

## 📸 Adicionar Imagem de Fundo no Hero

### 1. Adicionar Foto

```bash
# Copie a foto para o diretório
cp sua-foto-igreja.jpg website/assets/img/hero-bg.jpg
```

### 2. Otimizar Imagem

```bash
# Redimensionar para 1920x1080px
# Comprimir para máximo 500KB
# Formatos suportados: JPG, PNG, WEBP
```

### 3. Aplicar no CSS

Já está configurado em `style.css`:
```css
.hero {
    background-image: url('../img/hero-bg.jpg');
}
```

## ✏️ Textos e Conteúdo

### Atualizar Nome da Igreja

Busque e substitua em TODOS os arquivos HTML:

```bash
# De:
Assembleia de Deus Mensageiros de Cristo

# Para:
[Nome da Sua Igreja]

# Comando para substituir automaticamente:
cd website
find . -name "*.html" -exec sed -i 's/Assembleia de Deus Mensageiros de Cristo/Nome da Sua Igreja/g' {} +
```

### Atualizar Cidade/Estado

```bash
# Buscar e substituir:
Valparaíso de Goiás
# Por:
Sua Cidade - Seu Estado
```

### Personalizar Horários de Cultos

Edite: `website/index.html` (seção de programação)

```html
<!-- Exemplo -->
<div class="culto-card">
    <h3>Domingo</h3>
    <p class="culto-horario">09:00 - Escola Dominical</p>
    <p class="culto-horario">18:00 - Culto de Celebração</p>
</div>
```

## 📞 Contatos

### 1. Atualizar Telefones

Edite os arquivos:
- `website/index.html`
- `website/contato.html`
- `website/sobre.html`

Substitua:
```html
+55 (62) XXXX-XXXX
```

### 2. Atualizar WhatsApp

Em TODOS os arquivos, substitua:
```html
https://wa.me/5562999999999
```

Por:
```html
https://wa.me/5562[SEUNUMERO]
```

**Formato correto:** 5562 + DDD (2 dígitos) + Número (9 dígitos)
**Exemplo:** 55629998877665

### 3. Atualizar Email

Substitua em todos os arquivos:
```
contato@admc.org.br
```

## 🌐 Redes Sociais

### Atualizar Links

Edite todos os arquivos HTML e substitua:

```html
<!-- Instagram -->
<a href="https://instagram.com/admcvg" ...>
<!-- Por: -->
<a href="https://instagram.com/[SEU_USUARIO]" ...>

<!-- Facebook -->
<a href="https://facebook.com/admcvg" ...>
<!-- Por: -->
<a href="https://facebook.com/[SUA_PAGINA]" ...>

<!-- YouTube -->
<a href="https://youtube.com/@admcvg" ...>
<!-- Por: -->
<a href="https://youtube.com/@[SEU_CANAL]" ...>
```

### Configurar IDs no Terraform

Edite: `terraform/terraform.tfvars`

```hcl
instagram_username = "seu_usuario"
youtube_channel_id = "UCxxxxx"  # ID do canal
facebook_page_url = "https://facebook.com/sua-pagina"
```

## 📍 Localização (Google Maps)

### 1. Obter Código do Mapa

1. Acesse [Google Maps](https://www.google.com/maps)
2. Busque o endereço da sua igreja
3. Clique em "Compartilhar"
4. Selecione "Incorporar um mapa"
5. Copie o código `<iframe>`

### 2. Adicionar ao Site

Edite: `website/contato.html`

Substitua o iframe existente pelo seu:
```html
<iframe 
    src="[SEU_CÓDIGO_AQUI]"
    width="100%" 
    height="450" 
    style="border:0;" 
    allowfullscreen="" 
    loading="lazy">
</iframe>
```

## 👥 Ministérios

### Adicionar/Remover Ministérios

Edite: `website/ministerios.html`

**Template de card de ministério:**

```html
<section id="[nome-ministerio]" class="section">
    <div class="container">
        <div style="max-width: 900px; margin: 0 auto;">
            <div style="text-align: center; margin-bottom: 3rem;">
                <div style="width: 100px; height: 100px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #0066cc, #3385d6); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                    <i class="fas fa-[icone]" style="font-size: 3rem; color: white;"></i>
                </div>
                <h2>Nome do Ministério</h2>
                <p>Descrição curta</p>
            </div>
            <p>Descrição completa...</p>
        </div>
    </div>
</section>
```

**Ícones disponíveis:** [Font Awesome Icons](https://fontawesome.com/icons)

## 🎯 Versículo em Destaque

Edite: `website/index.html`

```html
<p class="hero-verse">
    "Seu versículo aqui" - Referência Bíblica
</p>
```

## 📝 Página "Sobre"

Edite: `website/sobre.html`

Personalize:
- História da igreja
- Missão e visão
- Valores
- Liderança (adicione fotos)

## 🎨 Fontes

### Alterar Fonte Principal

Edite: `website/assets/css/style.css`

```css
:root {
    --font-primary: 'Inter', sans-serif;    /* Textos */
    --font-heading: 'Poppins', sans-serif;  /* Títulos */
}
```

**Fontes alternativas do Google Fonts:**
- Roboto
- Open Sans
- Montserrat
- Lato
- Raleway

Para adicionar nova fonte:
1. Acesse [Google Fonts](https://fonts.google.com)
2. Selecione a fonte
3. Copie o link `<link>` para o `<head>` de cada HTML
4. Atualize o CSS

## 🖼️ Favicon

### Criar Favicon

1. Crie imagem 512x512px
2. Use [Favicon Generator](https://realfavicongenerator.net)
3. Baixe os arquivos gerados
4. Substitua em `website/assets/img/`

```bash
cp favicon.ico website/assets/img/
cp favicon.png website/assets/img/
```

## 🚀 Deploy Após Customização

```bash
# Sempre que fizer alterações:
cd scripts
./deploy.sh

# Aguarde 5-10 minutos para CloudFront propagar
```

## ✅ Checklist de Customização

- [ ] Cores alteradas (CSS)
- [ ] Logo adicionado
- [ ] Foto de fundo hero
- [ ] Nome da igreja atualizado
- [ ] Cidade/estado corretos
- [ ] Telefones atualizados
- [ ] WhatsApp configurado
- [ ] Email correto
- [ ] Redes sociais linkadas
- [ ] Horários de cultos corretos
- [ ] Google Maps configurado
- [ ] Ministérios personalizados
- [ ] Sobre/História escrita
- [ ] Favicon adicionado
- [ ] Versículo atualizado

## 💡 Dicas de Design

1. **Mantenha Consistência:** Use as mesmas cores em todo o site
2. **Menos é Mais:** Evite poluir com muitos elementos
3. **Legibilidade:** Textos devem ter bom contraste com o fundo
4. **Mobile First:** Sempre teste no celular
5. **Imagens Otimizadas:** Comprima fotos antes de adicionar

## 🎨 Ferramentas Úteis

- **Cores:** [Coolors.co](https://coolors.co) - Gerar paletas
- **Imagens:** [TinyPNG](https://tinypng.com) - Comprimir
- **Ícones:** [Font Awesome](https://fontawesome.com) - Ícones gratuitos
- **Fontes:** [Google Fonts](https://fonts.google.com) - Fontes web
- **Favicon:** [RealFaviconGenerator](https://realfavicongenerator.net)

---

**🎨 Desenvolvido para ser facilmente customizável!**
