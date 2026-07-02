# Changelog

Todas as mudanças relevantes deste projeto serão documentadas aqui.

## [v2026.07.02-site-content-and-tools] - 2026-07-02

### Added
- Novas páginas institucionais no site: devocional, FAQ e ministério da família.
- Novos scripts de apoio para rotinas de atualização e automação.
- Recursos adicionais de imagens para seções atualizadas do website.

### Changed
- Atualizações amplas de conteúdo em múltiplas páginas da igreja.
- Ajustes de estilo e comportamento frontend em CSS e JavaScript.
- Atualizações na configuração Terraform ainda presente no repositório.

### Removed
- Remoção da imagem antiga `helena.jpg`, substituída por novo arquivo de imagem.

## [v2026.07.01-gcp-migration] - 2026-07-01

### Added
- Configuração de deploy estático via Firebase Hosting (`firebase.json`).
- Definição de projeto Firebase padrão (`.firebaserc`) para `chatbot-admc`.
- Fluxo documentado de migração AWS -> GCP/Firebase no README principal.

### Changed
- Scripts de automação migrados de AWS/Terraform para Firebase Hosting:
  - `scripts/setup.sh`
  - `scripts/deploy.sh`
  - `scripts/destroy.sh`
- Documentação atualizada para o novo fluxo GCP/Firebase:
  - `README.md`
  - `scripts/README.md`
  - `website/README.md`
  - `terraform/README.md` (marcado como legado)
  - `YOUTUBE_LIVE_SETUP.md`
- Ajuste de cache headers no hosting estático para melhor performance.
- Intervalo padrão de checagem de live do YouTube alterado para 15 minutos, reduzindo consumo de cota gratuita.

### Fixed
- Correção do project ID de deploy para `chatbot-admc`.
