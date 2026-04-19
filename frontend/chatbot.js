(function () {
    const QUICK_ACTIONS = [
        'How does the 50% first order offer work?',
        'How do I register my business?',
        'Show product categories',
        'Tell me more about Early Bird'
    ];

    const pageType = window.location.pathname.toLowerCase().includes('dashboard')
        ? 'dashboard'
        : 'home';
    const CHATBOT_POSITION_KEYS = {
        toggle: 'eb_chatbot_toggle_position',
        panel: 'eb_chatbot_panel_position'
    };

    let isThinking = false;
    let productsCache = [];

    function getApiUrl() {
        const isLocalFile = window.location.protocol === 'file:';
        const isFrontendDevServer =
            ['localhost', '127.0.0.1'].includes(window.location.hostname) &&
            window.location.port === '8080';

        return isLocalFile || isFrontendDevServer
            ? 'http://localhost:5000/api'
            : '/api';
    }

    function injectStyles() {
        if (document.getElementById('ebChatbotStyles')) return;
        const style = document.createElement('style');
        style.id = 'ebChatbotStyles';
        style.textContent = `
            .eb-typing-indicator { display: flex !important; align-items: center; gap: 4px; min-height: 18px; }
            .eb-typing-indicator span { 
                width: 6px; height: 6px; background-color: currentColor; border-radius: 50%; 
                display: inline-block; animation: eb-bounce 1.4s infinite ease-in-out both; opacity: 0.6;
            }
            .eb-typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
            .eb-typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
            .eb-chatbot-header-brand { display: flex; align-items: center; gap: 10px; }
            .eb-chatbot-avatar-wrap { position: relative; display: flex; align-items: center; }
            .eb-chatbot-avatar-icon { 
                width: 32px; height: 32px; background: rgba(255,255,255,0.2); 
                border-radius: 8px; display: flex; align-items: center; 
                justify-content: center; font-size: 18px; color: #fff;
            }
            .eb-chatbot-status-dot {
                width: 10px; height: 10px; background: #22c55e; border: 2px solid #1e3a8a;
                border-radius: 50%; position: absolute; bottom: -2px; right: -2px;
            }
            .eb-chatbot-header-text { display: flex; flex-direction: column; line-height: 1.2; }
            .eb-chatbot-header-text strong { font-size: 14px; color: #fff; }
            .eb-chatbot-header-text span { font-size: 10px; color: rgba(255,255,255,0.7); font-weight: 500; }
            
            /* Chatbot Movement and Positioning */
            .eb-chatbot-toggle { 
                position: fixed; bottom: 30px; right: 30px; z-index: 1000; cursor: move;
                transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease;
                touch-action: none;
                user-select: none;
            }
            .eb-chatbot-toggle:hover { transform: translateY(-5px) scale(1.05); }
            .eb-chatbot-panel { 
                position: fixed; bottom: 95px; right: 30px; z-index: 1000;
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); transform-origin: bottom right;
                touch-action: none;
                user-select: none;
            }
            .eb-chatbot-hidden { opacity: 0; transform: scale(0.8) translateY(30px); pointer-events: none; }
            .eb-chatbot-header { cursor: move; }
            .eb-dragging-active { transition: none !important; }
            
            @keyframes eb-bounce {
                0%, 80%, 100% { transform: scale(0); }
                40% { transform: scale(1.0); }
            }
        `;
        document.head.appendChild(style);
    }

    function createChatMarkup(prefix, embedded) {
        return `
            <div class="eb-chatbot-shell ${embedded ? 'eb-chatbot-embedded-shell' : ''}">
                <div class="eb-chatbot-header">
                    <div class="eb-chatbot-header-brand">
                        <div class="eb-chatbot-avatar-wrap">
                            <div class="eb-chatbot-avatar-icon"><i class="ri-robot-2-line"></i></div>
                            <span class="eb-chatbot-status-dot"></span>
                        </div>
                        <div class="eb-chatbot-header-text">
                            <strong>Early Bird Bot</strong>
                            <span>Always Online</span>
                        </div>
                    </div>
                    <div class="eb-chatbot-header-actions">
                        <button type="button" class="eb-chatbot-action" data-chat-clear="${prefix}" title="Clear conversation"><i class="ri-refresh-line"></i></button>
                        ${embedded ? '' : `<button type="button" class="eb-chatbot-close" data-chat-close="${prefix}" aria-label="Close chat"><i class="ri-close-line"></i></button>`}
                    </div>
                </div>
                <div class="eb-chatbot-messages" id="${prefix}Messages"></div>
                <div class="eb-chatbot-suggestions" id="${prefix}Suggestions"></div>
                <form class="eb-chatbot-form" id="${prefix}Form">
                    <input class="eb-chatbot-input" id="${prefix}Input" type="text" placeholder="Ask about products, pricing or support" autocomplete="off">
                    <button class="eb-chatbot-send" type="submit">Send</button>
                </form>
            </div>
        `;
    }

    function addMessage(prefix, text, type) {
        const messages = document.getElementById(`${prefix}Messages`);
        if (!messages) return;

        const bubble = document.createElement('div');
        bubble.className = `eb-chatbot-message ${type === 'user' ? 'eb-chatbot-user' : 'eb-chatbot-bot'}`;
        bubble.textContent = text;
        messages.appendChild(bubble);
        messages.scrollTop = messages.scrollHeight;
    }

    function addBotMessage(prefix, text, instant = false, callback = null) {
        if (instant) {
            addMessage(prefix, text, 'bot');
            return;
        }

        const messages = document.getElementById(`${prefix}Messages`);
        if (!messages) return;

        const bubble = document.createElement('div');
        bubble.className = 'eb-chatbot-message eb-chatbot-bot';
        messages.appendChild(bubble);

        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                bubble.textContent += text.charAt(i++);
                messages.scrollTop = messages.scrollHeight;
                setTimeout(typeWriter, 20);
            } else if (callback) {
                callback();
            }
        }
        typeWriter();
    }

    function addUserMessage(prefix, text) {
        addMessage(prefix, text, 'user');
    }

    function showTypingIndicator(prefix) {
        const messages = document.getElementById(`${prefix}Messages`);
        if (!messages) return;
        const typing = document.createElement('div');
        typing.id = `${prefix}Typing`;
        typing.className = 'eb-chatbot-message eb-chatbot-bot eb-typing-indicator';
        typing.innerHTML = '<span></span><span></span><span></span>';
        messages.appendChild(typing);
        messages.scrollTop = messages.scrollHeight;
    }

    function removeTypingIndicator(prefix) {
        const typing = document.getElementById(`${prefix}Typing`);
        if (typing) typing.remove();
    }

    function renderSuggestions(prefix) {
        const suggestions = document.getElementById(`${prefix}Suggestions`);
        if (!suggestions) return;

        suggestions.innerHTML = QUICK_ACTIONS.map(
            (item) => `<button type="button" class="eb-chatbot-chip" data-chat-prompt="${prefix}">${item}</button>`
        ).join('');
    }

    async function loadProducts() {
        if (productsCache.length > 0) {
            return productsCache;
        }

        try {
            const response = await fetch(`${getApiUrl()}/products`);
            if (!response.ok) {
                return [];
            }

            productsCache = await response.json();
            return productsCache;
        } catch (error) {
            return [];
        }
    }

    const INTENTS = [
        {
            keys: ['discount', '50%', 'first order'],
            answer: () => 'Your first order gets Early Bird pricing, which is 50% of the usual wholesale rate. After that, future orders use the wholesale price shown in the catalog.'
        },
        {
            keys: ['register', 'signup', 'sign up'],
            answer: () => 'To register, open "Register Free" on the homepage, fill your details, and verify OTP. You will need your name, email, phone, and business address.'
        },
        {
            keys: ['login', 'sign in'],
            answer: () => 'Use the Business Login button. Once logged in, you can manage your cart, place orders, and track your business in the dashboard.'
        },
        {
            keys: ['order', 'checkout', 'place an order'],
            answer: () => pageType === 'dashboard'
                ? 'Go to Products, add items to cart, then open the Cart or Payments section to place your order.'
                : 'After logging in, browse products in the dashboard and complete checkout from the cart section.'
        },
        {
            keys: ['payment', 'upi', 'billing'],
            answer: () => 'We support UPI-focused payments. Enter a valid UPI ID in the Payments section and click "Pay & Place Order".'
        },
        {
            keys: ['bye', 'thanks', 'thank you', 'done', 'exit'],
            answer: () => "You're welcome! I'll close this window now. Have a great day with Early Bird!",
            isClosing: true
        },
        {
            keys: ['product', 'category', 'catalog'],
            answer: async () => {
                const products = await loadProducts();
                if (products.length > 0) {
                    const categories = [...new Set(products.map(p => p.category))].slice(0, 8);
                    return `We have: ${categories.join(', ')}. Browse them in the dashboard Products section.`;
                }
                return 'We offer snacks, stationery, electronics, clothing, organic items, and more.';
            }
        },
        {
            keys: ['about', 'early bird', 'website', 'platform'],
            answer: () => 'Early Bird is India\'s largest eB2B platform helping small retailers modernize their supply chain with direct manufacturer access.'
        },
        {
            keys: ['safe', 'trust', 'secure'],
            answer: () => 'Early Bird is trusted by 50,000+ retailers. We use industry-standard encryption and secure UPI flows for all transactions.'
        },
        {
            keys: ['social', 'facebook', 'instagram', 'twitter', 'linkedin', 'whatsapp', 'github'],
            answer: () => 'You can follow us on Facebook, Instagram, Twitter (X), LinkedIn, and GitHub. We also have a dedicated WhatsApp community for our retail partners!'
        }
    ];

    async function getReply(rawText) {
        const text = rawText.toLowerCase().trim();

        for (const intent of INTENTS) {
            if (intent.keys.some(key => text.includes(key))) {
                return {
                    text: await intent.answer(),
                    shouldClose: intent.isClosing || false
                };
            }
        }

        return {
            text: 'I can help with info about Early Bird, registration, products, and payments. Try asking "What is Early Bird?" or "How it works?".',
            shouldClose: false
        };
    }

    async function handleMessage(prefix, text) {
        if (isThinking) return;

        addUserMessage(prefix, text);
        isThinking = true;
        showTypingIndicator(prefix);

        const replyObj = await getReply(text);

        // Simulate thinking time for a more natural feel
        setTimeout(() => {
            removeTypingIndicator(prefix);
            addBotMessage(prefix, replyObj.text, false, () => {
                if (replyObj.shouldClose && prefix === 'floatingChat') {
                    setTimeout(() => {
                        const panel = document.getElementById('ebChatbotPanel');
                        if (panel) panel.classList.add('eb-chatbot-hidden');
                    }, 2000);
                }
            });
            isThinking = false;
        }, 800);
    }

    function initializeChatInstance(prefix, options) {
        renderSuggestions(prefix);
        addBotMessage(
            prefix,
            options.welcomeMessage ||
            'Hi! I can help with products, first-order pricing, checkout, payment, and support.',
            true
        );

        const form = document.getElementById(`${prefix}Form`);
        const input = document.getElementById(`${prefix}Input`);
        const suggestions = document.getElementById(`${prefix}Suggestions`);

        if (form && input) {
            form.addEventListener('submit', async function (event) {
                event.preventDefault();
                const text = input.value.trim();
                if (!text) return;
                input.value = '';
                await handleMessage(prefix, text);
            });
        }

        if (suggestions) {
            suggestions.addEventListener('click', async function (event) {
                const button = event.target.closest('[data-chat-prompt]');
                if (!button) return;
                await handleMessage(prefix, button.textContent || '');
            });
        }

        // Clear functionality
        const clearBtn = document.querySelector(`[data-chat-clear="${prefix}"]`);
        if (clearBtn) {
            clearBtn.onclick = () => {
                const msgs = document.getElementById(`${prefix}Messages`);
                if (msgs) msgs.innerHTML = '';
                addBotMessage(prefix, 'Conversation cleared. How else can I help?', true);
            };
        }
    }

    function readStoredPosition(key) {
        try {
            const rawValue = localStorage.getItem(key);
            return rawValue ? JSON.parse(rawValue) : null;
        } catch (error) {
            return null;
        }
    }

    function writeStoredPosition(key, position) {
        try {
            localStorage.setItem(key, JSON.stringify(position));
        } catch (error) {
            // Ignore storage errors so drag still works.
        }
    }

    function getViewportBounds(el) {
        return {
            maxLeft: Math.max(0, window.innerWidth - el.offsetWidth),
            maxTop: Math.max(0, window.innerHeight - el.offsetHeight)
        };
    }

    function clampPosition(el, left, top) {
        const bounds = getViewportBounds(el);
        return {
            left: Math.min(Math.max(0, left), bounds.maxLeft),
            top: Math.min(Math.max(0, top), bounds.maxTop)
        };
    }

    function applyPosition(el, position) {
        const nextPosition = clampPosition(el, Number(position.left || 0), Number(position.top || 0));
        el.style.left = `${nextPosition.left}px`;
        el.style.top = `${nextPosition.top}px`;
        el.style.right = 'auto';
        el.style.bottom = 'auto';
    }

    function setDefaultPosition(el, defaults) {
        if (defaults.mode === 'bottom-right') {
            const left = window.innerWidth - el.offsetWidth - defaults.right;
            const top = window.innerHeight - el.offsetHeight - defaults.bottom;
            applyPosition(el, { left, top });
        }
    }

    function restorePosition(el, storageKey, defaults) {
        const storedPosition = readStoredPosition(storageKey);
        if (storedPosition) {
            applyPosition(el, storedPosition);
            return;
        }

        setDefaultPosition(el, defaults);
        writeStoredPosition(storageKey, {
            left: el.offsetLeft,
            top: el.offsetTop
        });
    }

    function makeDraggable(el, handle, storageKey) {
        let startPointerX = 0;
        let startPointerY = 0;
        let startLeft = 0;
        let startTop = 0;
        let moved = false;
        let activePointerId = null;

        handle.addEventListener('pointerdown', onPointerDown);

        function onPointerDown(event) {
            if (event.pointerType === 'mouse' && event.button !== 0) {
                return;
            }

            event.preventDefault();
            moved = false;
            activePointerId = event.pointerId;
            startPointerX = event.clientX;
            startPointerY = event.clientY;
            startLeft = el.offsetLeft;
            startTop = el.offsetTop;

            el.classList.add('eb-dragging-active');
            el.setPointerCapture?.(event.pointerId);

            handle.addEventListener('pointermove', onPointerMove);
            handle.addEventListener('pointerup', onPointerUp);
            handle.addEventListener('pointercancel', onPointerUp);
        }

        function onPointerMove(event) {
            if (event.pointerId !== activePointerId) {
                return;
            }

            event.preventDefault();
            const deltaX = event.clientX - startPointerX;
            const deltaY = event.clientY - startPointerY;
            const nextPosition = clampPosition(el, startLeft + deltaX, startTop + deltaY);
            moved = moved || Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3;

            applyPosition(el, nextPosition);
        }

        function onPointerUp(event) {
            if (event.pointerId !== activePointerId) {
                return;
            }

            activePointerId = null;
            el.classList.remove('eb-dragging-active');
            writeStoredPosition(storageKey, {
                left: el.offsetLeft,
                top: el.offsetTop
            });

            handle.removeEventListener('pointermove', onPointerMove);
            handle.removeEventListener('pointerup', onPointerUp);
            handle.removeEventListener('pointercancel', onPointerUp);

            setTimeout(() => {
                el.dataset.wasDragging = moved ? 'true' : 'false';
            }, 0);
        }
    }

    function createFloatingWidget() {
        if (document.getElementById('ebChatbotPanel')) {
            return;
        }

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'eb-chatbot-toggle';
        toggle.id = 'ebChatbotToggle';
        toggle.innerHTML =
            '<i class="ri-customer-service-2-line text-xl"></i><span>Ask Early Bird</span>';

        const panel = document.createElement('section');
        panel.className = 'eb-chatbot-panel eb-chatbot-hidden';
        panel.id = 'ebChatbotPanel';
        panel.innerHTML = createChatMarkup('floatingChat', false);

        document.body.append(toggle, panel);

        restorePosition(toggle, CHATBOT_POSITION_KEYS.toggle, {
            mode: 'bottom-right',
            right: 30,
            bottom: 30
        });
        restorePosition(panel, CHATBOT_POSITION_KEYS.panel, {
            mode: 'bottom-right',
            right: 30,
            bottom: 95
        });

        makeDraggable(toggle, toggle, CHATBOT_POSITION_KEYS.toggle);
        const panelHeader = panel.querySelector('.eb-chatbot-header');
        if (panelHeader) makeDraggable(panel, panelHeader, CHATBOT_POSITION_KEYS.panel);

        toggle.addEventListener('click', function () {
            if (toggle.dataset.wasDragging === 'true') return;
            panel.classList.remove('eb-chatbot-hidden');
            const input = document.getElementById('floatingChatInput');
            if (input) input.focus();
        });

        panel.addEventListener('click', function (event) {
            const closeButton = event.target.closest('[data-chat-close="floatingChat"]');
            if (!closeButton) return;
            panel.classList.add('eb-chatbot-hidden');
        });

        // Senior Developer UX: Close on Click Outside or Escape Key
        document.addEventListener('mousedown', function (event) {
            const isClickInside = panel.contains(event.target) || toggle.contains(event.target);
            if (!isClickInside && !panel.classList.contains('eb-chatbot-hidden')) {
                panel.classList.add('eb-chatbot-hidden');
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !panel.classList.contains('eb-chatbot-hidden')) {
                panel.classList.add('eb-chatbot-hidden');
            }
        });

        document.querySelectorAll('[data-open-chatbot]').forEach((element) => {
            element.addEventListener('click', function (event) {
                event.preventDefault();
                panel.classList.remove('eb-chatbot-hidden');
                const input = document.getElementById('floatingChatInput');
                if (input) input.focus();
            });
        });

        initializeChatInstance('floatingChat', {
            welcomeMessage:
                pageType === 'dashboard'
                    ? 'Hi! I can help with products, first-order pricing, checkout, payment, and account support.'
                    : 'Hi! I can help you understand Early Bird, registration, products, and the first-order 50% discount.'
        });

        window.addEventListener('resize', function () {
            applyPosition(toggle, readStoredPosition(CHATBOT_POSITION_KEYS.toggle) || {
                left: toggle.offsetLeft,
                top: toggle.offsetTop
            });
            applyPosition(panel, readStoredPosition(CHATBOT_POSITION_KEYS.panel) || {
                left: panel.offsetLeft,
                top: panel.offsetTop
            });
        });
    }

    function createEmbeddedChats() {
        document.querySelectorAll('[data-chatbot-embed]').forEach((container, index) => {
            const prefix = `embeddedChat${index}`;
            container.classList.add('eb-chatbot-embedded');
            container.innerHTML = createChatMarkup(prefix, true);

            initializeChatInstance(prefix, {
                welcomeMessage:
                    'Welcome to Support. Ask me about registration, products, first-order pricing, payments, or order flow.'
            });
        });
    }

    function init() {
        injectStyles();
        createFloatingWidget();
        createEmbeddedChats();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
