document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burgerBtn');
    const menu = document.getElementById('mobileMenu');
    const body = document.body;

    const close = () => {
        if (menu?.classList.contains('open')) {
            burger.classList.remove('open');
            menu.classList.remove('open');
            body.classList.remove('menu-open');
        }
    };

    const open = (e) => {
        e.stopPropagation();
        burger.classList.add('open');
        menu.classList.add('open');
        body.classList.add('menu-open');
    };

    burger?.addEventListener('click', (e) => {
        if (menu.classList.contains('open')) close();
        else open(e);
    });

    // Закрытие при клике вне меню и бургера
    document.addEventListener('click', (e) => {
        if (!menu?.classList.contains('open')) return;
        if (!menu.contains(e.target) && !burger.contains(e.target)) close();
    });

    document.addEventListener('keydown', (e) => e.key === 'Escape' && close());

    document.querySelectorAll('.mobile-nav__link, .mobile-btn').forEach(link => link.addEventListener('click', close));


    // ========== Кнопка "Наверх" для мобильных ==========
    const scrollBtn = document.getElementById('scrollToTopBtn');
    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollBtn.classList.add('show');
            } else {
                scrollBtn.classList.remove('show');
            }
        });
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            scrollBtn.blur();
        });
    }
});