# ========================================
# OUTPUTS - INFORMAÇÕES IMPORTANTES
# ========================================

output "website_url" {
  description = "URL do site (CloudFront)"
  value       = var.domain_name != "" ? "https://${var.domain_name}" : "https://${aws_cloudfront_distribution.website.domain_name}"
}

output "cloudfront_distribution_id" {
  description = "ID da distribuição CloudFront"
  value       = aws_cloudfront_distribution.website.id
}

output "cloudfront_domain_name" {
  description = "Domain name do CloudFront"
  value       = aws_cloudfront_distribution.website.domain_name
}

output "s3_bucket_name" {
  description = "Nome do bucket S3"
  value       = aws_s3_bucket.website.id
}

output "s3_bucket_website_endpoint" {
  description = "Endpoint do website S3"
  value       = aws_s3_bucket_website_configuration.website.website_endpoint
}

output "waf_web_acl_arn" {
  description = "ARN do WAF Web ACL"
  value       = var.enable_waf ? aws_wafv2_web_acl.cloudfront[0].arn : "WAF não habilitado"
}

output "aws_region" {
  description = "Região AWS utilizada"
  value       = var.aws_region
}

# ========================================
# CERTIFICADO SSL (ACM)
# ========================================

output "acm_certificate_arn" {
  description = "ARN do certificado SSL"
  value       = var.domain_name != "" ? aws_acm_certificate.website[0].arn : "Domínio não configurado"
}

output "acm_certificate_status" {
  description = "Status do certificado SSL"
  value       = var.domain_name != "" ? aws_acm_certificate.website[0].status : "N/A"
}

output "acm_domain_validation_options" {
  description = "Registros DNS para validação do certificado (adicionar no GoDaddy)"
  value       = var.domain_name != "" ? aws_acm_certificate.website[0].domain_validation_options : []
  sensitive   = false
}

# ========================================
# INSTRUÇÕES PÓS-DEPLOY
# ========================================

output "next_steps" {
  description = "Próximos passos após deploy"
  value = <<-EOT
    
    ========================================
    ✅ INFRAESTRUTURA CRIADA COM SUCESSO!
    ========================================
    
    🌐 CloudFront: https://${aws_cloudfront_distribution.website.domain_name}
    📦 Bucket S3: ${aws_s3_bucket.website.id}
    🚀 CloudFront ID: ${aws_cloudfront_distribution.website.id}
    
    📋 PRÓXIMOS PASSOS:
    
    1️⃣  Verificar outputs: terraform output
    2️⃣  Configurar DNS no GoDaddy (ver acm_domain_validation_options)
    3️⃣  Aguardar validação do certificado (~5-30 min)
    4️⃣  Fazer deploy: ./scripts/deploy.sh
    
    ========================================
  EOT
}

output "cloudfront_cname_target" {
  description = "Use este valor para configurar CNAME no GoDaddy"
  value       = aws_cloudfront_distribution.website.domain_name
}
