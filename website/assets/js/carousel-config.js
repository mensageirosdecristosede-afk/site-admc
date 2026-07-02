/**
 * ============================================
 * CONFIGURAÇÃO CENTRALIZADA DOS CARROSSEIS
 * Site ADMC - Assembleia de Deus Mensageiros de Cristo
 * ============================================
 * 
 * Este arquivo é ATUALIZADO AUTOMATICAMENTE pela Lambda AWS
 * no dia 01 de cada mês, ou manualmente quando necessário.
 * 
 * Pasta geral do Drive: https://drive.google.com/drive/folders/1ufxwfhreAsGhXDWAaDYNoDiVKclSgLHg
 * 
 * Para adicionar um novo departamento:
 * 1. Crie a pasta no Drive dentro da pasta geral
 * 2. Adicione a configuração na Lambda
 * 3. Rode a Lambda manualmente ou aguarde o dia 01
 * 
 * Última atualização: 2026-01-13T20:03:19.000Z
 */

const CAROUSEL_CONFIG = {
    
    // ========== DEPARTAMENTOS ==========
    
    kids: {
        name: 'ADMC Kids',
        folderId: '1O3P3MPFAGJS-jzTeRtrnY0SHRqIvi4LZ',
        htmlFile: 'admc-kids.html',
        carouselId: 'kidsCarousel',
        maxPhotos: 10,
        photos: [
            '1-fpHyvGw1n5oF5iSf6KoRPpVJnlYVVI0',
            '19GbbqUAR2tQaPftM5ILGenUl3MdAkAjU',
            '1FOedQqXZHZIm1kNzKxnLrmX8aAZYTs75',
            '1FV57hzAxTNPPL2jz54asDBbpGsdpkCl0',
            '1Ks59sjwulahcZWRDKuyy3tHdQc7E-faW',
            '1QNZuLkqLWKtFWFnSARr99HDD79L9I68o',
            '1SARbbCM5Q3QPwVen1SC3uL-efwd7BpEU',
            '1YnEG1rR5lL7smvlTExS-sKTZqKdAH0ij',
            '1klclyuXHBrma3E1WWPvvveD7ToAjuOio',
            '1oHPortnAT9g2HHXM6sjgt701PZf7Fdem'
        ]
    },
    
    samteen: {
        name: 'Mocidade SamTeen',
        folderId: '1qlGb6XI7oLjIgle7LTnrsFM3mCt11K8r',
        htmlFile: 'samteen.html',
        carouselId: 'samteen-carousel-track',
        maxPhotos: 10,
        photos: [
            '1ANTKLoKDQ20r0UYTbj6oxn_lkRcd8Bzz',
            '1KJ8jJb_sy4ErBDvs66Bz9nqHzNQo70Oa',
            '1Y4ZNr94rtQvSjWmzIGfWuo0k7twOT85K',
            '1dxoxmJ1Arpoukm2HCupSsqSjG73ZZkTD',
            '1lDoUiq6rWgjw_mdrxqgKDTT0l27r41IU'
        ]
    },
    
    congresso: {
        name: 'Congresso ADMC',
        folderId: '1YsHmuGUS23nm5lgrOufH0vk7MRZ_s3Lz',
        htmlFile: 'congresso.html',
        carouselId: 'congressoCarousel',
        maxPhotos: 10,
        photos: []
    },
    
    uniaoMasculina: {
        name: 'União Masculina',
        folderId: '1w7mMUbgjwfBufwimZVUmhaQGw89PnaxM',
        htmlFile: 'uniao-masculina.html',
        carouselId: 'uniaoMasculinaCarousel',
        maxPhotos: 10,
        photos: []
    },
    
    uniaoFeminina: {
        name: 'União Feminina',
        folderId: '1Leqdymvk25szbMhaKuKXjGvvQmfbz-UG',
        htmlFile: 'uniao-feminina.html',
        carouselId: 'uniaoFemininaCarousel',
        maxPhotos: 10,
        photos: []
    },
    
    orquestra: {
        name: 'Orquestra Lira de Davi',
        folderId: '1MuvoI5TQpQO8ArkHTocVOOxcgR44ueS8',
        htmlFile: 'lira-de-davi.html',
        carouselId: 'orquestraCarousel',
        maxPhotos: 10,
        photos: []
    },
    
    restaurados: {
        name: 'Restaurados Pela Graça',
        folderId: '1trknoCj8piC2fqdShzFkFiIrc5XhUApH',
        htmlFile: 'restaurados.html',
        carouselId: 'restauradosCarousel',
        maxPhotos: 10,
        photos: []
    },
    
    congregacoes: {
        name: 'Congregações ADMC',
        folderId: '1XvDt1Rvthh9jkm8WPYRaEocgBHHOkqDv',
        htmlFile: 'filiais.html',
        carouselId: 'congregacoesCarousel',
        maxPhotos: 10,
        photos: []
    },
    
    aniversario: {
        name: 'Aniversário ADMC',
        folderId: '1m0_kN-h2PUS7EbRWU3OyGaWPzo6ABeMu',
        htmlFile: 'sobre.html',
        carouselId: 'aniversarioCarousel',
        maxPhotos: 10,
        photos: []
    },
    
    ritmos: {
        name: 'Grupo Ritmos',
        folderId: '1-5cHe9F5F4x-3MD_fQwGjfCfFfFMmq64',
        htmlFile: 'grupo-ritmos.html',
        carouselId: 'ritmosCarousel',
        maxPhotos: 10,
        photos: []
    },
    
    missoes: {
        name: 'Missões',
        folderId: '16MjexJ9U5DRzRLLivuL6T_Bqb8-k87Pp',
        htmlFile: 'missoes.html',
        carouselId: 'missoesCarousel',
        maxPhotos: 10,
        photos: []
    }
};

// ========== FUNÇÕES UTILITÁRIAS ==========

/**
 * Gera URL da imagem do Google Drive
 * @param {string} fileId - ID do arquivo no Drive
 * @param {number} width - Largura da imagem (default: 1200)
 */
function getDriveImageUrl(fileId, width = 1200) {
    return `https://lh3.googleusercontent.com/d/${fileId}=w${width}`;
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
 * Inicializa um carrossel dinamicamente (para uso futuro)
 * @param {string} containerId - ID do elemento container
 * @param {string} configKey - Chave da configuração
 * @param {string} altPrefix - Prefixo para alt das imagens
 */
function initDynamicCarousel(containerId, configKey, altPrefix) {
    const config = CAROUSEL_CONFIG[configKey];
    if (!config || !config.photos.length) {
        console.warn(`[Carousel] Sem fotos para: ${configKey}`);
        return 0;
    }
    
    const container = document.getElementById(containerId);
    if (!container) {
        console.warn(`[Carousel] Container não encontrado: ${containerId}`);
        return 0;
    }
    
    const prefix = altPrefix || config.name;
    
    container.innerHTML = config.photos.map((id, index) => `
        <div class="carousel-slide" style="min-width: 100%;">
            <img src="${getDriveImageUrl(id)}" 
                 alt="${prefix} - Foto ${index + 1}" 
                 style="width: 100%; height: 100%; object-fit: cover;"
                 loading="lazy">
        </div>
    `).join('');
    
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

// Para uso em Node.js (Lambda)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CAROUSEL_CONFIG,
        getDriveImageUrl,
        getCarouselConfig,
        getCarouselPhotos
    };
}
