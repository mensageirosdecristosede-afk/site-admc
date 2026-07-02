/**
 * ==========================================================
 * Lambda para Atualização Automática dos Carrosseis ADMC
 * ==========================================================
 * 
 * Execução Automática: Todo dia 01 às 06:00 (BRT)
 * Execução Manual: Pode ser invocada a qualquer momento
 * 
 * Trigger: CloudWatch Events Rule (EventBridge)
 *   cron: 0 9 1 * ? *  (09:00 UTC = 06:00 BRT)
 * 
 * ============== CONFIGURAÇÃO AWS ==============
 * 
 * 1. Criar a Lambda:
 *    - Runtime: Node.js 20.x
 *    - Timeout: 60 segundos
 *    - Memory: 256 MB
 * 
 * 2. Variáveis de ambiente:
 *    - S3_BUCKET: site-admc-prod-c1b9964c
 *    - CLOUDFRONT_ID: E2VQ6V66Z8BVT4
 *    - GOOGLE_API_KEY: (sua API key do Google Cloud)
 * 
 * 3. Permissões IAM:
 *    - s3:PutObject no bucket
 *    - cloudfront:CreateInvalidation na distribuição
 * 
 * 4. Criar o EventBridge Rule:
 *    aws events put-rule \
 *      --name "admc-carousel-monthly-update" \
 *      --schedule-expression "cron(0 9 1 * ? *)" \
 *      --description "Atualiza carrosseis no dia 01 de cada mes"
 * 
 * 5. Associar a Lambda ao EventBridge
 * 
 * ============== PASTA DO DRIVE ==============
 * 
 * Pasta Geral: https://drive.google.com/drive/folders/1ufxwfhreAsGhXDWAaDYNoDiVKclSgLHg
 * 
 * Estrutura:
 * └── Fotos-Site-ADMC/
 *     ├── KIDS/              (10 fotos na raiz)
 *     ├── SAMTEEN/           (10 fotos na raiz)
 *     ├── CONGRESSO-ADMC/    (10 fotos na raiz)
 *     ├── UN.MASCULINA/      (10 fotos na raiz)
 *     ├── UN.FEMININA/       (10 fotos na raiz)
 *     ├── ORQUESTRA/         (10 fotos na raiz)
 *     ├── RESTAURADOS/       (10 fotos na raiz)
 *     ├── CONGREGACOES-ADMC/ (10 fotos na raiz)
 *     ├── ANIVERSARIO-ADMC/  (10 fotos na raiz)
 *     └── RITMOS/            (criar quando houver fotos)
 * 
 * IMPORTANTE: Manter sempre 10 fotos na RAIZ de cada pasta!
 * A Lambda pega apenas os arquivos na raiz, não em subpastas.
 */

const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { CloudFrontClient, CreateInvalidationCommand } = require('@aws-sdk/client-cloudfront');

const s3 = new S3Client({ region: 'us-east-1' });
const cloudfront = new CloudFrontClient({ region: 'us-east-1' });

// ============================================================
// CONFIGURAÇÃO DOS DEPARTAMENTOS
// Para adicionar novo departamento: adicione aqui E crie a pasta no Drive
// ============================================================
const DEPARTMENTS = {
    kids: {
        name: 'ADMC Kids',
        folderId: '1O3P3MPFAGJS-jzTeRtrnY0SHRqIvi4LZ',
        htmlFile: 'admc-kids.html',
        carouselId: 'kidsCarousel',
        maxPhotos: 10
    },
    samteen: {
        name: 'Mocidade SamTeen',
        folderId: '1qlGb6XI7oLjIgle7LTnrsFM3mCt11K8r',
        htmlFile: 'samteen.html',
        carouselId: 'samteen-carousel-track',
        maxPhotos: 10
    },
    congresso: {
        name: 'Congresso ADMC',
        folderId: '1YsHmuGUS23nm5lgrOufH0vk7MRZ_s3Lz',
        htmlFile: 'congresso.html',
        carouselId: 'congressoCarousel',
        maxPhotos: 10
    },
    uniaoMasculina: {
        name: 'União Masculina',
        folderId: '1w7mMUbgjwfBufwimZVUmhaQGw89PnaxM',
        htmlFile: 'uniao-masculina.html',
        carouselId: 'uniaoMasculinaCarousel',
        maxPhotos: 10
    },
    uniaoFeminina: {
        name: 'União Feminina',
        folderId: '1Leqdymvk25szbMhaKuKXjGvvQmfbz-UG',
        htmlFile: 'uniao-feminina.html',
        carouselId: 'uniaoFemininaCarousel',
        maxPhotos: 10
    },
    orquestra: {
        name: 'Orquestra Lira de Davi',
        folderId: '1MuvoI5TQpQO8ArkHTocVOOxcgR44ueS8',
        htmlFile: 'lira-de-davi.html',
        carouselId: 'orquestraCarousel',
        maxPhotos: 10
    },
    restaurados: {
        name: 'Restaurados Pela Graça',
        folderId: '1trknoCj8piC2fqdShzFkFiIrc5XhUApH',
        htmlFile: 'restaurados.html',
        carouselId: 'restauradosCarousel',
        maxPhotos: 10
    },
    congregacoes: {
        name: 'Congregações ADMC',
        folderId: '1XvDt1Rvthh9jkm8WPYRaEocgBHHOkqDv',
        htmlFile: 'filiais.html',
        carouselId: 'congregacoesCarousel',
        maxPhotos: 10
    },
    aniversario: {
        name: 'Aniversário ADMC',
        folderId: '1m0_kN-h2PUS7EbRWU3OyGaWPzo6ABeMu',
        htmlFile: 'sobre.html',
        carouselId: 'aniversarioCarousel',
        maxPhotos: 10
    },
    ritmos: {
        name: 'Grupo Ritmos',
        folderId: '1-5cHe9F5F4x-3MD_fQwGjfCfFfFMmq64',
        htmlFile: 'grupo-ritmos.html',
        carouselId: 'ritmosCarousel',
        maxPhotos: 10
    },
    missoes: {
        name: 'Missões',
        folderId: '16MjexJ9U5DRzRLLivuL6T_Bqb8-k87Pp',
        htmlFile: 'missoes.html',
        carouselId: 'missoesCarousel',
        maxPhotos: 10
    }
};

/**
 * Busca imagens de uma pasta do Google Drive usando API v3
 */
async function getPhotosFromDrive(folderId, maxResults = 10) {
    const apiKey = process.env.GOOGLE_API_KEY;
    
    if (!apiKey) {
        console.error('[Drive] GOOGLE_API_KEY não configurada!');
        return [];
    }
    
    // Query: arquivos de imagem na pasta, ordenados por data (mais recentes primeiro)
    const query = encodeURIComponent(`'${folderId}' in parents and mimeType contains 'image/' and trashed = false`);
    const fields = encodeURIComponent('files(id,name,mimeType,createdTime)');
    
    const url = `https://www.googleapis.com/drive/v3/files?` +
        `q=${query}` +
        `&key=${apiKey}` +
        `&fields=${fields}` +
        `&orderBy=createdTime desc` +
        `&pageSize=${maxResults}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.error) {
            console.error(`[Drive] Erro API: ${data.error.message}`);
            return [];
        }
        
        return (data.files || []).map(f => f.id);
    } catch (error) {
        console.error(`[Drive] Falha na requisição: ${error.message}`);
        return [];
    }
}

/**
 * Gera o conteúdo do arquivo carousel-config.js
 */
function generateCarouselConfigJS(allPhotos) {
    const now = new Date().toISOString();
    
    let deptConfigs = Object.entries(DEPARTMENTS).map(([key, config]) => {
        const photos = allPhotos[key] || [];
        const photosStr = photos.length > 0 
            ? photos.map(id => `            '${id}'`).join(',\n')
            : '';
        
        return `    ${key}: {
        name: '${config.name}',
        folderId: '${config.folderId}',
        htmlFile: '${config.htmlFile}',
        carouselId: '${config.carouselId}',
        maxPhotos: ${config.maxPhotos},
        photos: [
${photosStr}
        ]
    }`;
    }).join(',\n\n');

    return `/**
 * ============================================
 * CONFIGURAÇÃO CENTRALIZADA DOS CARROSSEIS
 * Site ADMC - Assembleia de Deus Mensageiros de Cristo
 * ============================================
 * 
 * ARQUIVO GERADO AUTOMATICAMENTE - NÃO EDITAR MANUALMENTE
 * 
 * Este arquivo é atualizado pela Lambda AWS:
 * - Automaticamente: Dia 01 de cada mês às 06:00 (BRT)
 * - Manualmente: Quando invocada via console AWS
 * 
 * Pasta geral do Drive: https://drive.google.com/drive/folders/1ufxwfhreAsGhXDWAaDYNoDiVKclSgLHg
 * 
 * Última atualização: ${now}
 */

const CAROUSEL_CONFIG = {

${deptConfigs}

};

// ========== FUNÇÕES UTILITÁRIAS ==========

/**
 * Gera URL da imagem do Google Drive
 * @param {string} fileId - ID do arquivo no Drive
 * @param {number} width - Largura da imagem (default: 1200)
 */
function getDriveImageUrl(fileId, width = 1200) {
    return \`https://lh3.googleusercontent.com/d/\${fileId}=w\${width}\`;
}

/**
 * Retorna a configuração de um departamento
 * @param {string} key - Chave do departamento (kids, samteen, etc)
 */
function getCarouselConfig(key) {
    return CAROUSEL_CONFIG[key] || null;
}

/**
 * Retorna todas as fotos de um departamento como URLs
 * @param {string} key - Chave do departamento
 */
function getCarouselPhotos(key) {
    const config = CAROUSEL_CONFIG[key];
    if (!config || !config.photos.length) return [];
    return config.photos.map(id => getDriveImageUrl(id));
}

/**
 * Inicializa um carrossel dinamicamente
 * @param {string} containerId - ID do elemento container
 * @param {string} configKey - Chave da configuração
 * @param {string} altPrefix - Prefixo para alt das imagens
 */
function initDynamicCarousel(containerId, configKey, altPrefix) {
    const config = CAROUSEL_CONFIG[configKey];
    if (!config || !config.photos.length) {
        console.warn('[Carousel] Sem fotos para:', configKey);
        return 0;
    }
    
    const container = document.getElementById(containerId);
    if (!container) {
        console.warn('[Carousel] Container não encontrado:', containerId);
        return 0;
    }
    
    const prefix = altPrefix || config.name;
    
    container.innerHTML = config.photos.map((id, index) => \`
        <div class="carousel-slide" style="min-width: 100%;">
            <img src="\${getDriveImageUrl(id)}" 
                 alt="\${prefix} - Foto \${index + 1}" 
                 style="width: 100%; height: 100%; object-fit: cover;"
                 loading="lazy">
        </div>
    \`).join('');
    
    return config.photos.length;
}

/**
 * Lista todos os departamentos configurados
 */
function listDepartments() {
    return Object.entries(CAROUSEL_CONFIG).map(([key, config]) => ({
        key,
        name: config.name,
        photoCount: config.photos.length,
        folderId: config.folderId
    }));
}

// ========== EXPORTAÇÃO ==========

if (typeof window !== 'undefined') {
    window.CAROUSEL_CONFIG = CAROUSEL_CONFIG;
    window.getDriveImageUrl = getDriveImageUrl;
    window.getCarouselConfig = getCarouselConfig;
    window.getCarouselPhotos = getCarouselPhotos;
    window.initDynamicCarousel = initDynamicCarousel;
    window.listDepartments = listDepartments;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CAROUSEL_CONFIG,
        getDriveImageUrl,
        getCarouselConfig,
        getCarouselPhotos
    };
}
`;
}

/**
 * Handler principal da Lambda
 */
exports.handler = async (event) => {
    console.log('='.repeat(60));
    console.log('[Lambda] ATUALIZAÇÃO DE CARROSSEIS - ADMC');
    console.log('[Lambda] Iniciado em:', new Date().toISOString());
    console.log('='.repeat(60));
    
    const bucket = process.env.S3_BUCKET || 'site-admc-prod-c1b9964c';
    const cloudfrontId = process.env.CLOUDFRONT_ID || 'E2VQ6V66Z8BVT4';
    const configPath = 'assets/js/carousel-config.js';
    
    const allPhotos = {};
    const results = [];
    let totalPhotos = 0;
    
    // Buscar fotos de cada departamento em paralelo
    console.log('\n[Lambda] Buscando fotos dos departamentos...\n');
    
    const promises = Object.entries(DEPARTMENTS).map(async ([key, config]) => {
        const photos = await getPhotosFromDrive(config.folderId, config.maxPhotos);
        allPhotos[key] = photos;
        totalPhotos += photos.length;
        
        const status = photos.length > 0 ? '✅' : '⚠️';
        console.log(`${status} ${config.name}: ${photos.length} fotos`);
        
        return {
            department: config.name,
            key,
            photosFound: photos.length,
            maxPhotos: config.maxPhotos
        };
    });
    
    const fetchResults = await Promise.all(promises);
    
    console.log('\n' + '-'.repeat(40));
    console.log(`[Lambda] Total: ${totalPhotos} fotos de ${Object.keys(DEPARTMENTS).length} departamentos`);
    console.log('-'.repeat(40) + '\n');
    
    // Gerar novo arquivo de configuração
    const newConfigContent = generateCarouselConfigJS(allPhotos);
    
    // Salvar no S3
    console.log('[Lambda] Salvando no S3...');
    try {
        await s3.send(new PutObjectCommand({
            Bucket: bucket,
            Key: configPath,
            Body: newConfigContent,
            ContentType: 'application/javascript',
            CacheControl: 'max-age=3600, public'
        }));
        console.log('[Lambda] ✅ Arquivo salvo no S3:', configPath);
    } catch (error) {
        console.error('[Lambda] ❌ Erro ao salvar no S3:', error.message);
        throw error;
    }
    
    // Invalidar cache do CloudFront
    console.log('[Lambda] Invalidando cache do CloudFront...');
    try {
        const invalidation = await cloudfront.send(new CreateInvalidationCommand({
            DistributionId: cloudfrontId,
            InvalidationBatch: {
                CallerReference: `carousel-${Date.now()}`,
                Paths: {
                    Quantity: 1,
                    Items: [`/${configPath}`]
                }
            }
        }));
        console.log('[Lambda] ✅ Cache invalidado. ID:', invalidation.Invalidation?.Id);
    } catch (error) {
        console.error('[Lambda] ⚠️ Erro ao invalidar cache (não crítico):', error.message);
    }
    
    // Resultado final
    const response = {
        statusCode: 200,
        body: {
            message: 'Carrosseis atualizados com sucesso!',
            timestamp: new Date().toISOString(),
            summary: {
                totalDepartments: Object.keys(DEPARTMENTS).length,
                totalPhotos: totalPhotos,
                bucket: bucket,
                file: configPath
            },
            departments: fetchResults
        }
    };
    
    console.log('\n' + '='.repeat(60));
    console.log('[Lambda] CONCLUÍDO COM SUCESSO');
    console.log('='.repeat(60));
    
    return response;
};

// ============================================================
// FUNÇÃO PARA TESTE LOCAL (Node.js)
// Execute: node lambda-update-carousel.js
// ============================================================
if (require.main === module) {
    console.log('\n🚀 Executando teste local...\n');
    
    // Simular variáveis de ambiente
    process.env.S3_BUCKET = 'site-admc-prod-c1b9964c';
    process.env.CLOUDFRONT_ID = 'E2VQ6V66Z8BVT4';
    // process.env.GOOGLE_API_KEY = 'sua-api-key-aqui';
    
    if (!process.env.GOOGLE_API_KEY) {
        console.log('⚠️  GOOGLE_API_KEY não configurada.');
        console.log('   Para testar localmente, defina a variável:');
        console.log('   export GOOGLE_API_KEY="sua-api-key-aqui"\n');
        process.exit(1);
    }
    
    exports.handler({}).then(result => {
        console.log('\nResultado:');
        console.log(JSON.stringify(result.body, null, 2));
    }).catch(err => {
        console.error('Erro:', err);
        process.exit(1);
    });
}
