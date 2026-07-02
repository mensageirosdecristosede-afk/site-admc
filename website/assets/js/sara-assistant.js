/**
 * SARA - Assistente Virtual ADMC
 * Widget de boas-vindas com animação
 */

(function() {
    'use strict';

    // Configurações
    const CONFIG = {
        avatarUrl: 'images/sara-ia-whatsapp.png',
        whatsappNumber: '5511911811106',
        messages: [
            'Olá! Seja bem-vindo(a) à ADMC! 💚',
            'Sou a Sara, assistente virtual da igreja.',
            'Posso te ajudar com informações sobre cultos, ministérios e muito mais!'
        ],
        typingSpeed: 40, // ms por caractere
        messageDelay: 800, // delay entre mensagens
        showDelay: 2000, // delay para mostrar o widget após carregar a página
        hideAfter: null // null = não esconde automaticamente
    };

    // Estado
    let isOpen = false;
    let hasShownWelcome = false;

    // Criar estilos
    function injectStyles() {
        const styles = `
            /* Container principal da Sara */
            .sara-container {
                position: fixed;
                bottom: 100px;
                right: 20px;
                z-index: 9999;
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            }

            /* Avatar flutuante */
            .sara-avatar {
                width: 70px;
                height: 70px;
                border-radius: 50%;
                cursor: pointer;
                transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
                border: 3px solid #fff;
                object-fit: cover;
                animation: sara-pulse 2s infinite;
            }

            .sara-avatar:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 30px rgba(0, 0, 0, 0.35);
            }

            @keyframes sara-pulse {
                0%, 100% { box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25), 0 0 0 0 rgba(20, 83, 142, 0.4); }
                50% { box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25), 0 0 0 10px rgba(20, 83, 142, 0); }
            }

            /* Bolha de entrada */
            .sara-bubble-entry {
                position: absolute;
                bottom: 80px;
                right: 0;
                background: #fff;
                padding: 12px 16px;
                border-radius: 18px 18px 4px 18px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                max-width: 200px;
                opacity: 0;
                transform: translateY(20px) scale(0.8);
                transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                pointer-events: none;
            }

            .sara-bubble-entry.show {
                opacity: 1;
                transform: translateY(0) scale(1);
                pointer-events: auto;
            }

            .sara-bubble-entry p {
                margin: 0;
                font-size: 14px;
                color: #333;
                line-height: 1.4;
            }

            .sara-bubble-entry .sara-name {
                font-weight: 600;
                color: #14538e;
                font-size: 12px;
                margin-bottom: 4px;
            }

            /* Chat expandido */
            .sara-chat {
                position: absolute;
                bottom: 85px;
                right: 0;
                width: 320px;
                background: #fff;
                border-radius: 20px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
                overflow: hidden;
                opacity: 0;
                transform: translateY(20px) scale(0.9);
                transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                pointer-events: none;
            }

            .sara-chat.open {
                opacity: 1;
                transform: translateY(0) scale(1);
                pointer-events: auto;
            }

            /* Header do chat */
            .sara-chat-header {
                background: linear-gradient(135deg, #14538e 0%, #1a6eb8 100%);
                padding: 16px;
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .sara-chat-header img {
                width: 45px;
                height: 45px;
                border-radius: 50%;
                border: 2px solid rgba(255,255,255,0.3);
            }

            .sara-chat-header-info h4 {
                margin: 0;
                color: #fff;
                font-size: 16px;
                font-weight: 600;
            }

            .sara-chat-header-info p {
                margin: 2px 0 0;
                color: rgba(255,255,255,0.8);
                font-size: 12px;
            }

            .sara-chat-header-info .sara-status {
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .sara-chat-header-info .sara-status::before {
                content: '';
                width: 8px;
                height: 8px;
                background: #4ade80;
                border-radius: 50%;
                animation: sara-online 1.5s infinite;
            }

            @keyframes sara-online {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }

            .sara-chat-close {
                margin-left: auto;
                background: rgba(255,255,255,0.2);
                border: none;
                width: 30px;
                height: 30px;
                border-radius: 50%;
                color: #fff;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.2s;
            }

            .sara-chat-close:hover {
                background: rgba(255,255,255,0.3);
            }

            /* Corpo do chat */
            .sara-chat-body {
                padding: 16px;
                background: #f5f7fa;
                min-height: 200px;
                max-height: 300px;
                overflow-y: auto;
            }

            .sara-message {
                display: flex;
                gap: 10px;
                margin-bottom: 12px;
                animation: sara-message-in 0.3s ease;
            }

            @keyframes sara-message-in {
                from {
                    opacity: 0;
                    transform: translateY(10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            .sara-message-avatar {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                flex-shrink: 0;
            }

            .sara-message-content {
                background: #fff;
                padding: 10px 14px;
                border-radius: 4px 16px 16px 16px;
                box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                max-width: 220px;
            }

            .sara-message-content p {
                margin: 0;
                font-size: 14px;
                color: #333;
                line-height: 1.5;
            }

            /* Indicador de digitação */
            .sara-typing {
                display: flex;
                gap: 4px;
                padding: 8px 12px;
            }

            .sara-typing span {
                width: 8px;
                height: 8px;
                background: #14538e;
                border-radius: 50%;
                animation: sara-typing-dot 1.4s infinite ease-in-out;
            }

            .sara-typing span:nth-child(2) { animation-delay: 0.2s; }
            .sara-typing span:nth-child(3) { animation-delay: 0.4s; }

            @keyframes sara-typing-dot {
                0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
                40% { transform: scale(1); opacity: 1; }
            }

            /* Footer do chat */
            .sara-chat-footer {
                padding: 16px;
                background: #fff;
                border-top: 1px solid #eee;
            }

            .sara-whatsapp-btn {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                width: 100%;
                padding: 14px 20px;
                background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
                color: #fff;
                border: none;
                border-radius: 12px;
                font-size: 15px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
                text-decoration: none;
            }

            .sara-whatsapp-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
            }

            .sara-whatsapp-btn i {
                font-size: 20px;
            }

            /* Badge de notificação */
            .sara-badge {
                position: absolute;
                top: -5px;
                right: -5px;
                width: 22px;
                height: 22px;
                background: #ef4444;
                border-radius: 50%;
                border: 2px solid #fff;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #fff;
                font-size: 11px;
                font-weight: 700;
                animation: sara-badge-bounce 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            }

            @keyframes sara-badge-bounce {
                0% { transform: scale(0); }
                50% { transform: scale(1.2); }
                100% { transform: scale(1); }
            }

            /* Animação de wave no avatar */
            .sara-wave {
                animation: sara-wave-hand 0.5s ease;
            }

            @keyframes sara-wave-hand {
                0%, 100% { transform: rotate(0deg); }
                25% { transform: rotate(20deg); }
                75% { transform: rotate(-10deg); }
            }

            /* Responsivo */
            @media (max-width: 480px) {
                .sara-container {
                    bottom: 80px;
                    right: 10px;
                }

                .sara-chat {
                    width: calc(100vw - 30px);
                    right: -5px;
                }

                .sara-avatar {
                    width: 60px;
                    height: 60px;
                }
            }

            /* Esconder quando WhatsApp float está visível */
            .sara-container {
                bottom: 100px;
            }
        `;

        const styleSheet = document.createElement('style');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }

    // Criar HTML do widget
    function createWidget() {
        const container = document.createElement('div');
        container.className = 'sara-container';
        container.id = 'sara-widget';
        
        container.innerHTML = `
            <!-- Avatar flutuante -->
            <div class="sara-avatar-wrapper" style="position: relative;">
                <img src="${CONFIG.avatarUrl}" alt="Sara - Assistente ADMC" class="sara-avatar" id="sara-avatar">
                <span class="sara-badge" id="sara-badge" style="display: none;">1</span>
            </div>

            <!-- Bolha de entrada rápida -->
            <div class="sara-bubble-entry" id="sara-bubble">
                <p class="sara-name">Sara 💚</p>
                <p id="sara-bubble-text">Olá! Posso te ajudar?</p>
            </div>

            <!-- Chat expandido -->
            <div class="sara-chat" id="sara-chat">
                <div class="sara-chat-header">
                    <img src="${CONFIG.avatarUrl}" alt="Sara">
                    <div class="sara-chat-header-info">
                        <h4>Sara</h4>
                        <p class="sara-status">Online agora</p>
                    </div>
                    <button class="sara-chat-close" id="sara-close">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>
                </div>
                <div class="sara-chat-body" id="sara-messages">
                    <!-- Mensagens serão inseridas aqui -->
                </div>
                <div class="sara-chat-footer">
                    <a href="https://wa.me/${CONFIG.whatsappNumber}?text=Olá%20SARA!%20Vim%20pelo%20site%20da%20ADMC%20e%20gostaria%20de%20mais%20informações." 
                       class="sara-whatsapp-btn" 
                       target="_blank"
                       id="sara-whatsapp-btn">
                        <i class="fab fa-whatsapp"></i>
                        Continuar no WhatsApp
                    </a>
                </div>
            </div>
        `;

        document.body.appendChild(container);
    }

    // Animação de digitação
    function typeMessage(element, text) {
        return new Promise((resolve) => {
            let index = 0;
            element.textContent = '';
            
            function type() {
                if (index < text.length) {
                    element.textContent += text.charAt(index);
                    index++;
                    setTimeout(type, CONFIG.typingSpeed);
                } else {
                    resolve();
                }
            }
            
            type();
        });
    }

    // Adicionar mensagem ao chat
    function addMessage(text, showTyping = true) {
        return new Promise((resolve) => {
            const messagesContainer = document.getElementById('sara-messages');
            
            if (showTyping) {
                // Mostrar indicador de digitação
                const typingDiv = document.createElement('div');
                typingDiv.className = 'sara-message';
                typingDiv.id = 'sara-typing-indicator';
                typingDiv.innerHTML = `
                    <img src="${CONFIG.avatarUrl}" alt="Sara" class="sara-message-avatar">
                    <div class="sara-message-content">
                        <div class="sara-typing">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                `;
                messagesContainer.appendChild(typingDiv);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;

                // Simular tempo de digitação
                const typingTime = Math.min(text.length * 30, 1500);
                setTimeout(() => {
                    // Remover indicador de digitação
                    const typing = document.getElementById('sara-typing-indicator');
                    if (typing) typing.remove();

                    // Adicionar mensagem real
                    const messageDiv = document.createElement('div');
                    messageDiv.className = 'sara-message';
                    messageDiv.innerHTML = `
                        <img src="${CONFIG.avatarUrl}" alt="Sara" class="sara-message-avatar">
                        <div class="sara-message-content">
                            <p>${text}</p>
                        </div>
                    `;
                    messagesContainer.appendChild(messageDiv);
                    messagesContainer.scrollTop = messagesContainer.scrollHeight;
                    resolve();
                }, typingTime);
            } else {
                const messageDiv = document.createElement('div');
                messageDiv.className = 'sara-message';
                messageDiv.innerHTML = `
                    <img src="${CONFIG.avatarUrl}" alt="Sara" class="sara-message-avatar">
                    <div class="sara-message-content">
                        <p>${text}</p>
                    </div>
                `;
                messagesContainer.appendChild(messageDiv);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
                resolve();
            }
        });
    }

    // Mostrar bolha de boas-vindas
    function showWelcomeBubble() {
        if (hasShownWelcome) return;
        hasShownWelcome = true;

        const bubble = document.getElementById('sara-bubble');
        const bubbleText = document.getElementById('sara-bubble-text');
        const badge = document.getElementById('sara-badge');
        const avatar = document.getElementById('sara-avatar');

        // Animar avatar
        avatar.classList.add('sara-wave');
        setTimeout(() => avatar.classList.remove('sara-wave'), 500);

        // Mostrar badge
        badge.style.display = 'flex';

        // Mostrar bolha
        setTimeout(() => {
            bubble.classList.add('show');
            typeMessage(bubbleText, 'Olá! Posso te ajudar? 💚');
        }, 500);

        // Esconder bolha após alguns segundos
        setTimeout(() => {
            bubble.classList.remove('show');
        }, 8000);
    }

    // Abrir chat
    async function openChat() {
        if (isOpen) return;
        isOpen = true;

        const chat = document.getElementById('sara-chat');
        const bubble = document.getElementById('sara-bubble');
        const badge = document.getElementById('sara-badge');
        const messagesContainer = document.getElementById('sara-messages');

        // Esconder bolha e badge
        bubble.classList.remove('show');
        badge.style.display = 'none';

        // Limpar mensagens anteriores
        messagesContainer.innerHTML = '';

        // Abrir chat
        chat.classList.add('open');

        // Enviar mensagens sequencialmente
        for (let i = 0; i < CONFIG.messages.length; i++) {
            await new Promise(resolve => setTimeout(resolve, CONFIG.messageDelay));
            await addMessage(CONFIG.messages[i]);
        }
    }

    // Fechar chat
    function closeChat() {
        isOpen = false;
        const chat = document.getElementById('sara-chat');
        chat.classList.remove('open');
    }

    // Event listeners
    function setupEventListeners() {
        const avatar = document.getElementById('sara-avatar');
        const closeBtn = document.getElementById('sara-close');
        const bubble = document.getElementById('sara-bubble');

        avatar.addEventListener('click', () => {
            if (isOpen) {
                closeChat();
            } else {
                openChat();
            }
        });

        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeChat();
        });

        bubble.addEventListener('click', () => {
            openChat();
        });

        // Fechar ao clicar fora
        document.addEventListener('click', (e) => {
            const container = document.getElementById('sara-widget');
            if (isOpen && !container.contains(e.target)) {
                closeChat();
            }
        });
    }

    // Verificar se já mostrou hoje (usando localStorage)
    function shouldShowWelcome() {
        const lastShown = localStorage.getItem('sara_last_shown');
        const today = new Date().toDateString();
        
        if (lastShown !== today) {
            localStorage.setItem('sara_last_shown', today);
            return true;
        }
        
        return false;
    }

    // Inicializar
    function init() {
        // Não inicializar em páginas de erro
        if (document.querySelector('.error-page')) return;

        injectStyles();
        createWidget();
        setupEventListeners();

        // Mostrar boas-vindas após delay
        if (shouldShowWelcome()) {
            setTimeout(showWelcomeBubble, CONFIG.showDelay);
        }
    }

    // Iniciar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expor API global
    window.SaraAssistant = {
        open: openChat,
        close: closeChat,
        showWelcome: showWelcomeBubble
    };

})();
