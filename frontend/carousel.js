/**
 * Early Bird — Reusable Carousel Factory
 *
 * @param {object} config
 * @param {string} config.trackId      - ID of the carousel track element
 * @param {string} config.prevId       - ID of the previous button
 * @param {string} config.nextId       - ID of the next button
 * @param {string} config.dotsId       - ID of the dots container
 * @param {string} [config.counterId]  - ID of the "X / Y" counter element
 * @param {Array}  config.items        - Array of data items
 * @param {Function} config.renderItem - Function(item) => HTML string
 * @param {number} [config.autoPlayMs] - Auto-play interval in ms (default 4500)
 */
function createCarousel({ trackId, prevId, nextId, dotsId, counterId, items, renderItem, autoPlayMs = 4500 }) {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const dotsEl = document.getElementById(dotsId);
    const counterEl = counterId ? document.getElementById(counterId) : null;

    if (!track || !items || !items.length) return null;

    let current = 0;
    let timer = null;

    const vis = () => window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
    const maxIdx = () => Math.max(0, items.length - vis());
    const totalPages = () => Math.ceil(items.length / vis());

    function renderSlides() {
        const w = 100 / vis();
        track.innerHTML = items.map(item =>
            `<div class="carousel-slide" style="width:${w}%">${renderItem(item)}</div>`
        ).join('');
    }

    function renderDots() {
        dotsEl.innerHTML = '';
        for (let i = 0; i < totalPages(); i++) {
            const btn = document.createElement('button');
            btn.className = 'carousel-dot' + (i === 0 ? ' active' : '');
            btn.setAttribute('aria-label', 'Go to slide group ' + (i + 1));
            btn.addEventListener('click', () => { goTo(i * vis()); resetTimer(); });
            dotsEl.appendChild(btn);
        }
    }

    function updateUI() {
        track.style.transform = `translateX(-${current * (100 / vis())}%)`;
        const page = Math.floor(current / vis());
        dotsEl.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === page));
        if (counterEl) counterEl.textContent = `${current + 1} / ${items.length}`;
    }

    function goTo(idx) {
        current = Math.max(0, Math.min(idx, maxIdx()));
        updateUI();
    }

    function next() { goTo(current >= maxIdx() ? 0 : current + 1); }
    function prev() { goTo(current <= 0 ? maxIdx() : current - 1); }
    function startTimer() { timer = setInterval(next, autoPlayMs); }
    function resetTimer() { clearInterval(timer); startTimer(); }

    if (prevBtn) prevBtn.addEventListener('click', () => { prev(); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { next(); resetTimer(); });

    // Pause on hover
    const container = track.parentElement;
    container.addEventListener('mouseenter', () => clearInterval(timer));
    container.addEventListener('mouseleave', startTimer);

    // Swipe / touch support
    let touchX = 0;
    container.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    container.addEventListener('touchend', e => {
        const diff = touchX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) { diff > 0 ? next() : prev(); resetTimer(); }
    }, { passive: true });

    // Responsive resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            renderSlides();
            renderDots();
            current = Math.min(current, maxIdx());
            updateUI();
        }, 200);
    });

    renderSlides();
    renderDots();
    updateUI();
    startTimer();

    return { goTo, next, prev, destroy: () => clearInterval(timer) };
}
