// ========================================
// INTEGRAÇÕES - YouTube, Instagram, Google Photos, etc
// ========================================

// Configurações (serão carregadas do backend/config)
const CONFIG = {
    youtube: {
        channelId: 'UCBt9tDTU3DhNCHVgx9UaO1Q', // Canal ADMCSede
        apiKey: '', // Opcional - usar embed sem API key
        maxResults: 6
    },
    instagram: {
        username: 'admcsede',
        accessToken: '' // Será configurado
    },
    googlePhotos: {
        albumId: 'An3Ye6M2TYyoxtGk7'
    },
    whatsapp: {
        number: '5561989520028'
    }
};

// ========================================
// YOUTUBE INTEGRATION
// ========================================

async function loadYouTubeVideos() {
    const container = document.getElementById('youtubeVideos');
    if (!container) return;

    showLoading('youtubeVideos');

    try {
        // Método 1: Usando API do YouTube (requer API key)
        // Se não tiver API key, use o Método 2 abaixo
        
        if (CONFIG.youtube.apiKey && CONFIG.youtube.channelId) {
            const response = await fetch(
                `https://www.googleapis.com/youtube/v3/search?key=${CONFIG.youtube.apiKey}&channelId=${CONFIG.youtube.channelId}&part=snippet,id&order=date&maxResults=${CONFIG.youtube.maxResults}&type=video`
            );
            
            const data = await response.json();
            
            if (data.items && data.items.length > 0) {
                displayYouTubeVideos(data.items);
            } else {
                showYouTubeEmbedAlternative();
            }
        } else {
            // Método 2: Embed direto do último vídeo do canal
            showYouTubeEmbedAlternative();
        }
    } catch (error) {
        console.error('Erro ao carregar vídeos:', error);
        showYouTubeEmbedAlternative();
    }
}

function displayYouTubeVideos(videos) {
    const container = document.getElementById('youtubeVideos');
    container.innerHTML = '';

    videos.forEach(video => {
        const videoId = video.id.videoId;
        const title = video.snippet.title;
        const thumbnail = video.snippet.thumbnails.medium.url;

        const videoCard = `
            <div class="video-card">
                <a href="https://www.youtube.com/watch?v=${videoId}" target="_blank">
                    <img src="${thumbnail}" alt="${title}" class="video-thumbnail">
                    <div style="padding: 1rem;">
                        <h3 style="font-size: 1rem; margin-bottom: 0.5rem;">${title}</h3>
                        <span style="color: #5a5a6e; font-size: 0.875rem;">
                            <i class="fab fa-youtube"></i> Assistir no YouTube
                        </span>
                    </div>
                </a>
            </div>
        `;
        
        container.innerHTML += videoCard;
    });
}

function showYouTubeEmbedAlternative() {
    const container = document.getElementById('youtubeVideos');
    
    // Criar grid com cards do canal
    container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px; color: white;">
            <i class="fab fa-youtube" style="font-size: 4rem; margin-bottom: 1rem; opacity: 0.9;"></i>
            <h3 style="margin: 1rem 0;">Canal ADMC Sede no YouTube</h3>
            <p style="margin-bottom: 2rem; opacity: 0.9;">Assista aos nossos cultos, louvores e mensagens</p>
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <a href="https://www.youtube.com/channel/${CONFIG.youtube.channelId}" target="_blank" class="btn btn-primary" style="background: white; color: #667eea;">
                    <i class="fab fa-youtube"></i> Ver Canal
                </a>
                <a href="https://www.youtube.com/channel/${CONFIG.youtube.channelId}?sub_confirmation=1" target="_blank" class="btn btn-primary" style="background: #ff0000; color: white;">
                    <i class="fas fa-bell"></i> Inscrever-se
                </a>
            </div>
        </div>
    `;
}

// ========================================
// INSTAGRAM INTEGRATION
// ========================================

async function loadInstagramFeed() {
    const container = document.getElementById('instagramFeed');
    if (!container) return;

    showLoading('instagramFeed');

    try {
        // Opção 1: Usar Instagram Basic Display API (requer access token)
        if (CONFIG.instagram.accessToken) {
            const response = await fetch(
                `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&access_token=${CONFIG.instagram.accessToken}&limit=6`
            );
            
            const data = await response.json();
            
            if (data.data && data.data.length > 0) {
                displayInstagramPosts(data.data);
            } else {
                showInstagramEmbedAlternative();
            }
        } else {
            // Opção 2: Widget embed do Instagram
            showInstagramEmbedAlternative();
        }
    } catch (error) {
        console.error('Erro ao carregar Instagram:', error);
        showInstagramEmbedAlternative();
    }
}

function displayInstagramPosts(posts) {
    const container = document.getElementById('instagramFeed');
    container.innerHTML = '';

    posts.forEach(post => {
        const mediaUrl = post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url;
        const caption = post.caption ? post.caption.substring(0, 100) + '...' : '';

        const postCard = `
            <div class="instagram-post">
                <a href="${post.permalink}" target="_blank">
                    <img src="${mediaUrl}" alt="${caption}" class="instagram-image">
                    <div style="padding: 1rem;">
                        <p style="font-size: 0.875rem; color: #5a5a6e;">${caption}</p>
                    </div>
                </a>
            </div>
        `;
        
        container.innerHTML += postCard;
    });
}

function showInstagramEmbedAlternative() {
    const container = document.getElementById('instagramFeed');
    
    // Criar card de convite para Instagram
    container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); border-radius: 12px; color: white;">
            <i class="fab fa-instagram" style="font-size: 4rem; margin-bottom: 1rem;"></i>
            <h3 style="margin: 1rem 0;">@${CONFIG.instagram.username}</h3>
            <p style="margin-bottom: 2rem; opacity: 0.9;">Siga-nos no Instagram para ver fotos, stories e novidades da ADMC</p>
            <a href="https://www.instagram.com/${CONFIG.instagram.username}/" target="_blank" class="btn btn-primary" style="background: white; color: #e1306c; font-weight: 600;">
                <i class="fab fa-instagram"></i> Seguir no Instagram
            </a>
        </div>
    `;
}

// ========================================
// GOOGLE PHOTOS INTEGRATION
// ========================================

function loadGooglePhotosAlbum() {
    const container = document.getElementById('googlePhotos');
    if (!container) return;

    const albumId = CONFIG.googlePhotos.albumId;
    
    if (albumId) {
        // Método 1: Usando iframe embed do Google Photos
        container.innerHTML = `
            <div style="text-align: center;">
                <iframe 
                    src="https://photos.app.goo.gl/${albumId}?embedded=true" 
                    width="100%" 
                    height="600" 
                    frameborder="0"
                    allowfullscreen
                    style="border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
                </iframe>
                <p style="margin-top: 1rem;">
                    <a href="https://photos.app.goo.gl/${albumId}" target="_blank" class="btn btn-primary">
                        <i class="fas fa-images"></i> Ver Álbum Completo
                    </a>
                </p>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="loading">
                <p>Álbum de fotos em breve!</p>
            </div>
        `;
    }
}

// ========================================
// IGREJA DIGITAL INTEGRATION
// ========================================

function loadIgrejaDigital() {
    const container = document.getElementById('igrejaDigital');
    if (!container) return;

    const iframeUrl = ''; // URL do iframe do Igreja Digital
    
    if (iframeUrl) {
        container.innerHTML = `
            <iframe 
                src="${iframeUrl}" 
                width="100%" 
                height="800" 
                frameborder="0"
                style="border-radius: 12px;">
            </iframe>
        `;
    }
}

// ========================================
// WHATSAPP INTEGRATION
// ========================================

function openWhatsApp(message = '') {
    const defaultMessage = message || 'Olá! Vim pelo site da ADMC';
    const encodedMessage = encodeURIComponent(defaultMessage);
    const url = `https://wa.me/${CONFIG.whatsapp.number}?text=${encodedMessage}`;
    window.open(url, '_blank');
}

// Adicionar evento ao botão de WhatsApp se houver
document.addEventListener('DOMContentLoaded', () => {
    const whatsappButtons = document.querySelectorAll('[data-whatsapp]');
    whatsappButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const message = button.dataset.whatsappMessage || '';
            openWhatsApp(message);
        });
    });
});

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Carregar integrações conforme a página
    if (document.getElementById('youtubeVideos')) {
        loadYouTubeVideos();
    }
    
    if (document.getElementById('instagramFeed')) {
        loadInstagramFeed();
    }
    
    if (document.getElementById('googlePhotos')) {
        loadGooglePhotosAlbum();
    }
    
    if (document.getElementById('igrejaDigital')) {
        loadIgrejaDigital();
    }
});

// Exportar funções
window.loadYouTubeVideos = loadYouTubeVideos;
window.loadInstagramFeed = loadInstagramFeed;
window.loadGooglePhotosAlbum = loadGooglePhotosAlbum;
window.openWhatsApp = openWhatsApp;
