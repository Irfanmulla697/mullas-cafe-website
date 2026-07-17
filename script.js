// Mobile Menu Toggle Script
// Get hamburger and menu elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const body = document.body;

// Function to close menu
function closeMenu() {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
    body.classList.remove('show-mobile-menu');
}

// Toggle menu when hamburger is clicked
hamburger.addEventListener('click', function() {
    const isActive = navMenu.classList.contains('active');
    if (isActive) {
        closeMenu();
    } else {
        navMenu.classList.add('active');
        hamburger.classList.add('active');
        body.classList.add('show-mobile-menu');
    }
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Close menu when clicking on the overlay
document.addEventListener('click', function(event) {
    if (body.classList.contains('show-mobile-menu') &&
        !navMenu.contains(event.target) &&
        !hamburger.contains(event.target)) {
        closeMenu();
    }

});

// ==================== TESTIMONIAL 3-CARD CAROUSEL ====================
(function () {
    const track     = document.getElementById('tTrack');
    const viewport  = document.getElementById('tViewport');
    const prevBtn   = document.getElementById('tPrev');
    const nextBtn   = document.getElementById('tNext');
    const dotsWrap  = document.getElementById('tDots');

    if (!track || !viewport) return;

    const slides = Array.from(track.querySelectorAll('.t-slide'));
    const total  = slides.length;
    let current  = 0;         // current page index
    let perView  = 3;         // slides visible at once
    let pageCount = 0;
    let dots      = [];

    /* ---- helpers ---- */
    function getSlidesPerView() {
        const w = window.innerWidth;
        if (w <= 600) return 1;
        if (w <= 900) return 2;
        return 3;
    }

    /* measure the pixel offset for a given page */
    function getOffset(pageIdx) {
        const slideEl   = slides[0];
        const slideW    = slideEl.getBoundingClientRect().width;
        const gap       = 24; // must match CSS gap
        return pageIdx * perView * (slideW + gap);
    }

    function buildDots() {
        dotsWrap.innerHTML = '';
        dots = [];
        for (let i = 0; i < pageCount; i++) {
            const d = document.createElement('button');
            d.className = 'dot t-dot';
            d.setAttribute('aria-label', `Go to page ${i + 1}`);
            if (i === 0) d.classList.add('active');
            d.addEventListener('click', () => goTo(i));
            dotsWrap.appendChild(d);
            dots.push(d);
        }
    }

    function updateDots() {
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function goTo(pageIdx) {
        current = Math.max(0, Math.min(pageIdx, pageCount - 1));
        track.style.transform = `translateX(-${getOffset(current)}px)`;
        updateDots();
    }

    function setup() {
        perView    = getSlidesPerView();
        pageCount  = Math.ceil(total / perView);
        current    = 0;
        track.style.transform = 'translateX(0)';
        buildDots();
    }

    /* ---- arrows ---- */
    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    /* ---- keyboard ---- */
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft')  goTo(current - 1);
        if (e.key === 'ArrowRight') goTo(current + 1);
    });

    /* ---- touch / swipe ---- */
    let touchStartX = 0;
    viewport.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    viewport.addEventListener('touchend', e => {
        const delta = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(delta) > 50) delta < 0 ? goTo(current + 1) : goTo(current - 1);
    }, { passive: true });

    /* ---- resize ---- */
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(setup, 150);
    });

    /* ---- init ---- */
    setup();
})();

// ==================== ACTIVE LINK HIGHLIGHTING ====================
const sections = document.querySelectorAll('section');

const observerOptions = {
    root: null,
    rootMargin: '-90px 0px -60% 0px', // Adjusted to factor in fixed navbar height
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentId = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    if(section.hasAttribute('id')) {
        observer.observe(section);
    }
});
