
document.addEventListener('DOMContentLoaded', () => {


    const header      = document.getElementById('header');
    const hamburger   = document.getElementById('hamburger-btn');
    const nav         = document.getElementById('main-nav');
    const navLinks    = document.querySelectorAll('.header__link');
    const nlForm      = document.getElementById('newsletter-form');


    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        header.classList.toggle('scrolled', scrollY > 50);
        lastScroll = scrollY;
    }, { passive: true });


    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('open');
    });


    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            nav.classList.remove('open');
        });
    });


    const sections = document.querySelectorAll('section[id]');

    function highlightNav() {
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const top    = section.offsetTop;
            const height = section.offsetHeight;
            const id     = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav, { passive: true });


    const revealTargets = document.querySelectorAll(
        '.product-card, .blog-card, .expert-card, .promo-banner__inner, .newsletter__inner, .testimonial-banner__inner'
    );

    revealTargets.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealTargets.forEach(el => revealObserver.observe(el));


    nlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        const email = emailInput.value.trim();

        if (email) {
            const btn = document.getElementById('newsletter-submit');
            btn.textContent = 'Subscribed ✓';
            btn.style.background = '#4caf50';
            emailInput.value = '';

            setTimeout(() => {
                btn.textContent = 'Subscribe';
                btn.style.background = '';
            }, 3000);
        }
    });


    const cardGroups = document.querySelectorAll('.products__grid, .blog__grid, .experts__grid');

    cardGroups.forEach(group => {
        const cards = group.children;
        Array.from(cards).forEach((card, i) => {
            card.style.transitionDelay = `${i * 0.08}s`;
        });
    });
});
