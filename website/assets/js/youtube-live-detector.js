/**
 * YouTube Live Stream Detector
 * Detecta automaticamente quando há uma transmissão ao vivo ativa no canal
 */

(function() {
'use strict';

class YouTubeLiveDetector {
    constructor(config) {
        this.apiKey = config.apiKey;
        this.channelId = config.channelId;
        this.checkInterval = config.checkInterval || 300000; // 5 minutos padrão
        this.liveContainerId = config.liveContainerId || 'live-stream-container';
        this.isLive = false;
        this.currentVideoId = null;
    }

    /**
     * Inicia a verificação automática de live
     */
    start() {
        console.log('🔴 YouTube Live Detector iniciado');
        this.checkLiveStatus();
        // Verifica periodicamente
        setInterval(() => this.checkLiveStatus(), this.checkInterval);
    }

    /**
     * Verifica se há transmissão ao vivo ativa
     */
    async checkLiveStatus() {
        try {
            // Busca por transmissões ao vivo no canal
            const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${this.channelId}&eventType=live&type=video&key=${this.apiKey}`;
            
            const response = await fetch(url);
            const data = await response.json();

            if (data.error) {
                console.error('❌ Erro na API do YouTube:', data.error.message);
                return;
            }

            // Verifica se há alguma live ativa
            if (data.items && data.items.length > 0) {
                const liveVideo = data.items[0];
                this.currentVideoId = liveVideo.id.videoId;
                
                if (!this.isLive) {
                    console.log('🔴 Live detectada:', liveVideo.snippet.title);
                    this.showLiveStream(liveVideo);
                    this.isLive = true;
                }
            } else {
                if (this.isLive) {
                    console.log('⚫ Live finalizada');
                    this.hideLiveStream();
                    this.isLive = false;
                    this.currentVideoId = null;
                }
            }
        } catch (error) {
            console.error('❌ Erro ao verificar status da live:', error);
        }
    }

    /**
     * Exibe a seção de transmissão ao vivo
     */
    showLiveStream(liveVideo) {
        const container = document.getElementById(this.liveContainerId);
        if (!container) {
            console.error('Container de live não encontrado');
            return;
        }

        const liveTitle = liveVideo.snippet.title;
        const liveDescription = liveVideo.snippet.description;

        container.innerHTML = `
            <div style="background: linear-gradient(135deg, #ff0000 0%, #cc0000 100%); padding: 1rem; border-radius: 12px 12px 0 0;">
                <div style="display: flex; align-items: center; gap: 0.75rem; color: white;">
                    <i class="fas fa-circle" style="font-size: 0.75rem; animation: pulse 2s infinite;"></i>
                    <h3 style="margin: 0; font-size: 1.25rem; font-weight: 600;">AO VIVO AGORA</h3>
                </div>
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 0 0 12px 12px; box-shadow: 0 4px 20px rgba(255,0,0,0.15);">
                <h4 style="margin: 0 0 1rem 0; font-size: 1.1rem; color: #1a1a1a;">${liveTitle}</h4>
                <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 8px;">
                    <iframe 
                        style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
                        src="https://www.youtube.com/embed/${this.currentVideoId}?autoplay=1&mute=0" 
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowfullscreen>
                    </iframe>
                </div>
                <p style="margin-top: 1rem; font-size: 0.9rem; color: #5a5a6e; text-align: center;">
                    <i class="fas fa-users"></i> Assista nossa transmissão ao vivo
                </p>
            </div>
        `;

        // Exibe o container com animação
        container.style.display = 'block';
        container.style.animation = 'fadeIn 0.5s ease-in';

        // Scroll suave até a live
        setTimeout(() => {
            container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 500);
    }

    /**
     * Oculta a seção de transmissão ao vivo
     */
    hideLiveStream() {
        const container = document.getElementById(this.liveContainerId);
        if (container) {
            container.style.animation = 'fadeOut 0.5s ease-out';
            setTimeout(() => {
                container.style.display = 'none';
                container.innerHTML = '';
            }, 500);
        }
    }
}

// Adiciona animações CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }
`;
document.head.appendChild(style);

// Inicialização automática quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    // CONFIGURAÇÃO
    const API_KEY = 'AIzaSyAUuUcaJmhYb7s7syyivnLOXFAy7UeMrrk';
    const CHANNEL_ID_LIVE = 'UCzEOWqsPNs4AZTitKgp28AQ'; // Canal para lives
    const CHANNEL_ID_VIDEOS = 'UCBt9tDTU3DhNCHVgx9UaO1Q'; // Canal principal com vídeos populares

    // Inicializa detector de live
    const detector = new YouTubeLiveDetector({
        apiKey: API_KEY,
        channelId: CHANNEL_ID_LIVE,
        checkInterval: 900000, // Verifica a cada 15 minutos para reduzir custo de cota
        liveContainerId: 'live-stream-container'
    });
    detector.start();

    // Carrega vídeos do canal
    loadChannelVideos(API_KEY, CHANNEL_ID_VIDEOS, CHANNEL_ID_LIVE);
});

/**
 * Carrega vídeos mais acessados e últimas transmissões
 */
async function loadChannelVideos(apiKey, channelIdVideos, channelIdLive) {
    try {
        // Busca vídeos mais populares do canal principal
        const popularUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelIdVideos}&order=viewCount&type=video&maxResults=3&key=${apiKey}`;
        
        // Busca vídeos mais recentes do canal de lives
        const recentUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelIdLive}&order=date&type=video&maxResults=3&key=${apiKey}`;

        const [popularResponse, recentResponse] = await Promise.all([
            fetch(popularUrl),
            fetch(recentUrl)
        ]);

        const popularData = await popularResponse.json();
        const recentData = await recentResponse.json();

        // Renderiza vídeos populares (com views)
        if (popularData.items && popularData.items.length > 0) {
            const videoIds = popularData.items.map(v => v.id.videoId).join(',');
            const statsUrl = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${apiKey}`;
            const statsResponse = await fetch(statsUrl);
            const statsData = await statsResponse.json();
            
            // Mescla estatísticas com os vídeos
            const videosWithStats = popularData.items.map((video, index) => ({
                ...video,
                statistics: statsData.items?.[index]?.statistics || {}
            }));
            
            renderVideos('popular-videos-container', videosWithStats, true);
        } else {
            showNoVideos('popular-videos-container');
        }

        // Renderiza vídeos recentes (sem views)
        if (recentData.items && recentData.items.length > 0) {
            renderVideos('recent-videos-container', recentData.items, false);
        } else {
            showNoVideos('recent-videos-container');
        }

    } catch (error) {
        console.error('Erro ao carregar vídeos:', error);
        showNoVideos('popular-videos-container');
        showNoVideos('recent-videos-container');
    }
}

/**
 * Renderiza cards de vídeos
 */
function renderVideos(containerId, videos, showViews = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = videos.map(video => {
        const videoId = video.id.videoId;
        const title = video.snippet.title;
        const thumbnail = video.snippet.thumbnails.high?.url || video.snippet.thumbnails.medium?.url || video.snippet.thumbnails.default?.url;
        const publishedAt = new Date(video.snippet.publishedAt);
        const formattedDate = publishedAt.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
        
        // Formata views
        let viewsHtml = '';
        if (showViews && video.statistics?.viewCount) {
            const views = parseInt(video.statistics.viewCount);
            const formattedViews = views >= 1000 ? (views / 1000).toFixed(1) + 'K' : views;
            viewsHtml = `<span style="margin-left: 0.75rem;"><i class="fas fa-eye"></i> ${formattedViews}</span>`;
        }

        return `
            <a href="https://www.youtube.com/watch?v=${videoId}" target="_blank" style="text-decoration: none;">
                <div style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s; height: 100%;" 
                     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px rgba(0,0,0,0.15)';" 
                     onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 15px rgba(0,0,0,0.08)';">
                    <div style="position: relative;">
                        <img src="${thumbnail}" alt="${title}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover;">
                        <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s;"
                             onmouseover="this.style.opacity='1';" onmouseout="this.style.opacity='0';">
                            <i class="fas fa-play-circle" style="font-size: 3rem; color: white;"></i>
                        </div>
                    </div>
                    <div style="padding: 1rem;">
                        <h4 style="margin: 0 0 0.5rem 0; font-size: 0.95rem; color: #1a1a1a; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${title}</h4>
                        <p style="margin: 0; font-size: 0.8rem; color: #5a5a6e;">
                            <i class="fas fa-calendar-alt"></i> ${formattedDate}${viewsHtml}
                        </p>
                    </div>
                </div>
            </a>
        `;
    }).join('');
}

/**
 * Mostra mensagem quando não há vídeos
 */
function showNoVideos(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: #5a5a6e; grid-column: 1 / -1;">
            <i class="fas fa-video-slash" style="font-size: 2rem; margin-bottom: 1rem;"></i>
            <p>Nenhum vídeo encontrado</p>
        </div>
    `;
}

})(); // Fim do escopo isolado