# ========================================
# Variáveis de Configuração do Projeto
# ========================================
# IMPORTANTE: Não altere este arquivo!
# Todas as alterações devem ser feitas no arquivo terraform.tfvars
# ========================================

# Credenciais AWS
variable "aws_access_key" {
  description = "AWS Access Key ID"
  type        = string
  sensitive   = true
}

variable "aws_secret_key" {
  description = "AWS Secret Access Key"
  type        = string
  sensitive   = true
}

variable "aws_region" {
  description = "Região AWS principal"
  type        = string
  default     = "us-east-1"
}

# Configurações do Projeto
variable "project_name" {
  description = "Nome do projeto"
  type        = string
}

variable "environment" {
  description = "Ambiente (dev, prod)"
  type        = string
  default     = "prod"
}

variable "domain_name" {
  description = "Nome do domínio (deixe vazio se não tiver ainda)"
  type        = string
  default     = ""
}

# Informações da Igreja
variable "church_name" {
  description = "Nome completo da igreja"
  type        = string
}

variable "church_city" {
  description = "Cidade da igreja"
  type        = string
}

variable "church_state" {
  description = "Estado da igreja"
  type        = string
}

variable "church_phone" {
  description = "Telefone de contato da igreja"
  type        = string
}

variable "church_email" {
  description = "Email de contato da igreja"
  type        = string
}

variable "church_address" {
  description = "Endereço completo da igreja"
  type        = string
}

# Redes Sociais e Integrações
variable "instagram_username" {
  description = "Username do Instagram (sem @)"
  type        = string
  default     = ""
}

variable "facebook_page_url" {
  description = "URL da página do Facebook"
  type        = string
  default     = ""
}

variable "youtube_channel_id" {
  description = "ID do canal do YouTube"
  type        = string
  default     = ""
}

variable "whatsapp_number" {
  description = "Número do WhatsApp (formato internacional: 5562999999999)"
  type        = string
  default     = ""
}

variable "google_photos_album_id" {
  description = "ID do álbum do Google Photos"
  type        = string
  default     = ""
}

variable "igreja_digital_iframe_url" {
  description = "URL do iframe do sistema Igreja Digital"
  type        = string
  default     = ""
}

# Configurações de Segurança WAF
variable "enable_waf" {
  description = "Habilitar AWS WAF (dentro do Free Tier)"
  type        = bool
  default     = true
}

variable "rate_limit_requests" {
  description = "Limite de requisições por IP (5 minutos)"
  type        = number
  default     = 2000
}

# Configurações de Cache CloudFront
variable "cloudfront_price_class" {
  description = "Classe de preço do CloudFront"
  type        = string
  default     = "PriceClass_100" # Mais barato, somente US/Europa
}

variable "cloudfront_default_ttl" {
  description = "TTL padrão do cache (segundos)"
  type        = number
  default     = 86400 # 24 horas
}

variable "cloudfront_max_ttl" {
  description = "TTL máximo do cache (segundos)"
  type        = number
  default     = 31536000 # 1 ano
}

# Tags adicionais
variable "additional_tags" {
  description = "Tags adicionais para recursos"
  type        = map(string)
  default     = {}
}
