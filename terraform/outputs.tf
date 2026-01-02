# ========================================
# OUTPUTS - INFORMAÇÕES IMPORTANTES
# ========================================

output "website_url" {
  description = "URL do site (CloudFront)"
  value       = "https://${aws_cloudfront_distribution.website.domain_name}"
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
# INSTRUÇÕES PÓS-DEPLOY
# ========================================

output "next_steps" {
  description = "Próximos passos após deploy"
  value = <<-EOT
    
    ========================================
    ✅ INFRAESTRUTURA CRIADA COM SUCESSO!
    ========================================
    
    🌐 URL do Site: https://${aws_cloudfront_distribution.website.domain_name}
    📦 Bucket S3: ${aws_s3_bucket.website.id}
    🚀 CloudFront ID: ${aws_cloudfront_distribution.website.id}
    
    📋 PRÓXIMOS PASSOS:
    
    1️⃣  Fazer upload do site:
       cd ..
       ./scripts/deploy.sh
    
    2️⃣  Configurar domínio personalizado (opcional):
       - Registre um domínio gratuito em: freenom.com ou afraid.org
       - Adicione o domain_name no terraform.tfvars
       - Execute: terraform apply
    
    3️⃣  Monitoramento:
       - CloudWatch: https://console.aws.amazon.com/cloudwatch
       - WAF Dashboard: https://console.aws.amazon.com/wafv2
    
    4️⃣  Atualizações do site:
       - Edite os arquivos em website/
       - Execute: ./scripts/deploy.sh
    
    ⚠️  IMPORTANTE:
    - Mantenha suas credenciais AWS seguras
    - Adicione terraform.tfvars ao .gitignore
    - Monitore o Free Tier: https://console.aws.amazon.com/billing
    
    ========================================
  EOT
}
