const secoesAnimadas = document.querySelectorAll(
    '.sobre, .cafes, .origem, .fazenda, .perguntas'
);

const animacaoObserver = new IntersectionObserver(function (elementos) {
    elementos.forEach(function (elemento) {
        if (elemento.isIntersecting) {
            elemento.target.classList.add('is-visible');

            animacaoObserver.unobserve(elemento.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
});

secoesAnimadas.forEach(function (secao) {
    animacaoObserver.observe(secao);
});

const linksNav = document.querySelectorAll(
    '.div_navegacao a[href^="#"]'
);

const linksMenu = document.querySelectorAll(
    '.menu_lateral_nav a'
);

const secoes = [];

linksNav.forEach(function (link) {
    const idSecao = link.getAttribute('href');
    const secao = document.querySelector(idSecao);

    if (secao) {
        secoes.push(secao);
    }
});

function ativarLink(id) {
    linksNav.forEach(function (link) {
        if (link.getAttribute('href') === '#' + id) {
            link.classList.add('is-active');
        } else {
            link.classList.remove('is-active');
        }
    });

    linksMenu.forEach(function (link) {
        if (link.getAttribute('href') === '#' + id) {
            link.classList.add('is-active');
        } else {
            link.classList.remove('is-active');
        }
    });
}

const navegacaoObserver = new IntersectionObserver(function (elementos) {
    const secoesVisiveis = elementos.filter(function (elemento) {
        return elemento.isIntersecting;
    });

    if (secoesVisiveis.length > 0) {
        secoesVisiveis.sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
        });

        const secaoAtual = secoesVisiveis[0];

        ativarLink(secaoAtual.target.id);
    }
}, {
    rootMargin: '-40% 0px -45% 0px',
    threshold: [0, 0.25, 0.5, 0.75, 1]
});

secoes.forEach(function (secao) {
    navegacaoObserver.observe(secao);
});

if (secoes.length > 0) {
    ativarLink(secoes[0].id);
}

const botaoMenu = document.querySelector('.menu_toggle');
const menuLateral = document.querySelector('.menu_lateral');
const fundoMenu = document.querySelector('.menu_overlay');
const botaoFechar = document.querySelector('.menu_fechar');

function abrirMenu() {
    menuLateral.classList.add('is-open');
    fundoMenu.classList.add('is-open');

    fundoMenu.hidden = false;

    menuLateral.setAttribute('aria-hidden', 'false');
    botaoMenu.setAttribute('aria-expanded', 'true');

    document.body.style.overflow = 'hidden';
}

function fecharMenu() {
    menuLateral.classList.remove('is-open');
    fundoMenu.classList.remove('is-open');

    menuLateral.setAttribute('aria-hidden', 'true');
    botaoMenu.setAttribute('aria-expanded', 'false');

    document.body.style.overflow = '';

    setTimeout(function () {
        if (!menuLateral.classList.contains('is-open')) {
            fundoMenu.hidden = true;
        }
    }, 300);
}

botaoMenu.addEventListener('click', function () {
    if (menuLateral.classList.contains('is-open')) {
        fecharMenu();
    } else {
        abrirMenu();
    }
});

botaoFechar.addEventListener('click', fecharMenu);

fundoMenu.addEventListener('click', fecharMenu);

linksMenu.forEach(function (link) {
    link.addEventListener('click', fecharMenu);
});

document.addEventListener('keydown', function (evento) {
    if (
        evento.key === 'Escape' &&
        menuLateral.classList.contains('is-open')
    ) {
        fecharMenu();
    }
});