# Changelog

Todas as mudanças relevantes deste projeto serão documentadas aqui.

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
