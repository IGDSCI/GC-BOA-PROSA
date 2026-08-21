const elementosAnimados = document.querySelectorAll(
    '.sobre, .cafes, .origem, .fazenda, .perguntas'
);

const observer = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px'
    }
);

elementosAnimados.forEach(elemento => {
    observer.observe(elemento);
});

const linksNav = document.querySelectorAll('.div_navegacao a[href^="#"]');
const linksMenuLateral = document.querySelectorAll('.menu_lateral_nav a');
const secoesNav = [...linksNav].map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);

const ativarLinkNav = (id) => {
    const seletor = `#${id}`;
    linksNav.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === seletor);
    });
    linksMenuLateral.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === seletor);
    });
};

const observerNav = new IntersectionObserver(
    (entries) => {
        const visiveis = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visiveis.length) {
            ativarLinkNav(visiveis[0].target.id);
        }
    },
    {
        rootMargin: '-40% 0px -45% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1]
    }
);

secoesNav.forEach(secao => observerNav.observe(secao));

if (secoesNav.length) {
    ativarLinkNav(secoesNav[0].id);
}

const menuToggle = document.querySelector('.menu_toggle');
const menuLateral = document.querySelector('.menu_lateral');
const menuOverlay = document.querySelector('.menu_overlay');
const menuFechar = document.querySelector('.menu_fechar');

const abrirMenu = () => {
    menuLateral.classList.add('is-open');
    menuOverlay.classList.add('is-open');
    menuOverlay.hidden = false;
    menuLateral.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
};

const fecharMenu = () => {
    menuLateral.classList.remove('is-open');
    menuOverlay.classList.remove('is-open');
    menuLateral.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    window.setTimeout(() => {
        if (!menuLateral.classList.contains('is-open')) {
            menuOverlay.hidden = true;
        }
    }, 300);
};

menuToggle.addEventListener('click', () => {
    if (menuLateral.classList.contains('is-open')) {
        fecharMenu();
    } else {
        abrirMenu();
    }
});

menuFechar.addEventListener('click', fecharMenu);
menuOverlay.addEventListener('click', fecharMenu);

linksMenuLateral.forEach(link => {
    link.addEventListener('click', fecharMenu);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuLateral.classList.contains('is-open')) {
        fecharMenu();
    }
});