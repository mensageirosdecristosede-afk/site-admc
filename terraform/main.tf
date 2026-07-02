# ========================================
# INFRAESTRUTURA AWS - SITE ADMC
# ========================================
# Recursos: S3, CloudFront, ACM (SSL), WAF (Free Tier)
# ========================================

locals {
  # Mantém o nome do bucket original para não recriar
  bucket_name  = "${var.project_name}-${var.environment}-${random_id.bucket_suffix.hex}"
  s3_origin_id = "S3-${local.bucket_name}"
  
  # Lista de domínios para o certificado SSL
  domain_names = var.domain_name != "" ? [var.domain_name, "www.${var.domain_name}"] : []
}

# Gerador de ID aleatório para nome único do bucket
resource "random_id" "bucket_suffix" {
  byte_length = 4
}

# ========================================
# S3 BUCKET - HOSPEDAGEM ESTÁTICA
# ========================================

resource "aws_s3_bucket" "website" {
  bucket = local.bucket_name

  tags = merge(
    {
      Name = "ADMC Website"
      Type = "Static Website"
    },
    var.additional_tags
  )
}

# Configuração de website estático
resource "aws_s3_bucket_website_configuration" "website" {
  bucket = aws_s3_bucket.website.id

  index_document {
    suffix = "index.html"
  }

  error_document {
    key = "error.html"
  }
}

# Desabilitar bloqueio de acesso público
resource "aws_s3_bucket_public_access_block" "website" {
  bucket = aws_s3_bucket.website.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

# Política do bucket para acesso via CloudFront
resource "aws_s3_bucket_policy" "website" {
  bucket = aws_s3_bucket.website.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "PublicReadGetObject"
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:GetObject"
        Resource  = "${aws_s3_bucket.website.arn}/*"
      }
    ]
  })

  depends_on = [aws_s3_bucket_public_access_block.website]
}

# Versionamento do bucket
resource "aws_s3_bucket_versioning" "website" {
  bucket = aws_s3_bucket.website.id

  versioning_configuration {
    status = "Enabled"
  }
}

# ========================================
# ACM - CERTIFICADO SSL (GRATUITO)
# ========================================
# O certificado ACM é gratuito quando usado com CloudFront
# A validação será feita via DNS no GoDaddy
# Certificado Wildcard: cobre *.mensageirosdecristo.com

resource "aws_acm_certificate" "website" {
  count = var.domain_name != "" ? 1 : 0

  domain_name               = var.domain_name
  subject_alternative_names = ["*.${var.domain_name}"]
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }

  tags = merge(
    {
      Name = "ADMC SSL Certificate Wildcard"
    },
    var.additional_tags
  )
}

# ========================================
# CLOUDFRONT DISTRIBUTION - CDN
# ========================================

resource "aws_cloudfront_origin_access_identity" "website" {
  comment = "OAI for ${var.church_name} website"
}

resource "aws_cloudfront_distribution" "website" {
  enabled             = true
  is_ipv6_enabled     = true
  comment             = "${var.church_name} - ${var.church_city}"
  default_root_object = "index.html"
  price_class         = var.cloudfront_price_class
  web_acl_id          = var.enable_waf ? aws_wafv2_web_acl.cloudfront[0].arn : null

  # Aliases (domínios customizados) - adicione quando tiver domínio
  aliases = var.domain_name != "" ? [var.domain_name, "www.${var.domain_name}"] : []

  origin {
    domain_name = aws_s3_bucket_website_configuration.website.website_endpoint
    origin_id   = local.s3_origin_id

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "http-only"
      origin_ssl_protocols   = ["TLSv1.2"]
    }
  }

  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = local.s3_origin_id

    forwarded_values {
      query_string = false
      headers      = ["Origin", "Access-Control-Request-Headers", "Access-Control-Request-Method"]

      cookies {
        forward = "none"
      }
    }

    viewer_protocol_policy = "redirect-to-https"
    min_ttl                = 0
    default_ttl            = var.cloudfront_default_ttl
    max_ttl                = var.cloudfront_max_ttl
    compress               = true
  }

  # Cache behavior para assets estáticos
  ordered_cache_behavior {
    path_pattern     = "/assets/*"
    allowed_methods  = ["GET", "HEAD"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = local.s3_origin_id

    forwarded_values {
      query_string = false
      cookies {
        forward = "none"
      }
    }

    viewer_protocol_policy = "redirect-to-https"
    min_ttl                = 0
    default_ttl            = 86400   # 1 dia
    max_ttl                = 31536000 # 1 ano
    compress               = true
  }

  # Cache behavior para imagens
  ordered_cache_behavior {
    path_pattern     = "/assets/img/*"
    allowed_methods  = ["GET", "HEAD"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = local.s3_origin_id

    forwarded_values {
      query_string = false
      cookies {
        forward = "none"
      }
    }

    viewer_protocol_policy = "redirect-to-https"
    min_ttl                = 0
    default_ttl            = 86400
    max_ttl                = 31536000
    compress               = true
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = var.domain_name == ""
    acm_certificate_arn            = var.domain_name != "" ? aws_acm_certificate.website[0].arn : null
    ssl_support_method             = var.domain_name != "" ? "sni-only" : null
    minimum_protocol_version       = "TLSv1.2_2021"
  }

  custom_error_response {
    error_code         = 404
    response_code      = 404
    response_page_path = "/error.html"
  }

  custom_error_response {
    error_code         = 403
    response_code      = 403
    response_page_path = "/error.html"
  }

  tags = merge(
    {
      Name = "ADMC CloudFront Distribution"
    },
    var.additional_tags
  )
}

# ========================================
# WAF - WEB APPLICATION FIREWALL
# ========================================

resource "aws_wafv2_web_acl" "cloudfront" {
  count = var.enable_waf ? 1 : 0

  name  = "${var.project_name}-${var.environment}-waf"
  scope = "CLOUDFRONT"

  default_action {
    allow {}
  }

  # Regra 1: Rate limiting por IP
  rule {
    name     = "RateLimitRule"
    priority = 1

    action {
      block {}
    }

    statement {
      rate_based_statement {
        limit              = var.rate_limit_requests
        aggregate_key_type = "IP"
      }
    }

    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "RateLimitRule"
      sampled_requests_enabled   = true
    }
  }

  # Regra 2: AWS Managed Rules - Core Rule Set (proteção básica gratuita)
  rule {
    name     = "AWSManagedRulesCommonRuleSet"
    priority = 2

    override_action {
      none {}
    }

    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesCommonRuleSet"
        vendor_name = "AWS"
      }
    }

    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "AWSManagedRulesCommonRuleSetMetric"
      sampled_requests_enabled   = true
    }
  }

  # Regra 3: Proteção contra bots conhecidos
  rule {
    name     = "AWSManagedRulesKnownBadInputsRuleSet"
    priority = 3

    override_action {
      none {}
    }

    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesKnownBadInputsRuleSet"
        vendor_name = "AWS"
      }
    }

    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "AWSManagedRulesKnownBadInputsRuleSetMetric"
      sampled_requests_enabled   = true
    }
  }

  visibility_config {
    cloudwatch_metrics_enabled = true
    metric_name                = "${var.project_name}-waf-metric"
    sampled_requests_enabled   = true
  }

  tags = merge(
    {
      Name = "ADMC WAF"
    },
    var.additional_tags
  )
}

# ========================================
# INVALIDAÇÃO AUTOMÁTICA DO CACHE
# ========================================

# Null resource para invalidar cache após deploy
resource "null_resource" "cloudfront_invalidation" {
  triggers = {
    always_run = timestamp()
  }

  provisioner "local-exec" {
    command = "echo 'CloudFront Distribution criada. Execute ./scripts/deploy.sh para fazer deploy do site.'"
  }

  depends_on = [aws_cloudfront_distribution.website]
}
