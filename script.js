const rolagem = document.getElementById('rolagem');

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

    rolagem.style.overflow = 'hidden';
}

function fecharMenu() {
    menuLateral.classList.remove('is-open');
    fundoMenu.classList.remove('is-open');

    menuLateral.setAttribute('aria-hidden', 'true');
    botaoMenu.setAttribute('aria-expanded', 'false');

    rolagem.style.overflow = '';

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

const fotoAmpliada = document.querySelector('.foto_ampliada');
const imagemAmpliada = fotoAmpliada.querySelector('figure img');
const legendaAmpliada = fotoAmpliada.querySelector('figcaption');
const botaoFecharFoto = fotoAmpliada.querySelector('.foto_ampliada_fechar');
const setaAnterior = fotoAmpliada.querySelector('.foto_ampliada_anterior');
const setaProxima = fotoAmpliada.querySelector('.foto_ampliada_proxima');

let fotosAbertas = [];
let fotoAtual = 0;
let elementoAntesDaFoto = null;
let inicioDoToque = null;

function mostrarFoto(indice) {
    fotoAtual = (indice + fotosAbertas.length) % fotosAbertas.length;

    const imagem = fotosAbertas[fotoAtual];

    imagemAmpliada.src = imagem.currentSrc || imagem.src;
    imagemAmpliada.alt = imagem.alt;

    if (fotosAbertas.length > 1) {
        legendaAmpliada.textContent = imagem.alt + ' (' + (fotoAtual + 1) + '/' + fotosAbertas.length + ')';
    } else {
        legendaAmpliada.textContent = imagem.alt;
    }
}

function abrirFoto(imagens, indice) {
    fotosAbertas = imagens;
    elementoAntesDaFoto = document.activeElement;

    setaAnterior.hidden = imagens.length < 2;
    setaProxima.hidden = imagens.length < 2;

    mostrarFoto(indice);

    fotoAmpliada.hidden = false;
    rolagem.style.overflow = 'hidden';

    botaoFecharFoto.focus();
}

function fecharFoto() {
    fotoAmpliada.hidden = true;
    rolagem.style.overflow = '';

    imagemAmpliada.removeAttribute('src');

    if (elementoAntesDaFoto) {
        elementoAntesDaFoto.focus();
    }
}

const gruposDeFotos = {};

document.querySelectorAll('[data-ampliar]').forEach(function (imagem) {
    const grupo = imagem.dataset.ampliar;

    if (!gruposDeFotos[grupo]) {
        gruposDeFotos[grupo] = [];
    }

    gruposDeFotos[grupo].push(imagem);
});

Object.keys(gruposDeFotos).forEach(function (grupo) {
    const imagens = gruposDeFotos[grupo];

    imagens.forEach(function (imagem, indice) {
        imagem.tabIndex = 0;
        imagem.setAttribute('role', 'button');
        imagem.setAttribute('aria-label', 'Ampliar foto: ' + imagem.alt);

        imagem.addEventListener('click', function () {
            abrirFoto(imagens, indice);
        });

        imagem.addEventListener('keydown', function (evento) {
            if (evento.key === 'Enter' || evento.key === ' ') {
                evento.preventDefault();
                abrirFoto(imagens, indice);
            }
        });
    });
});

botaoFecharFoto.addEventListener('click', fecharFoto);

setaAnterior.addEventListener('click', function () {
    mostrarFoto(fotoAtual - 1);
});

setaProxima.addEventListener('click', function () {
    mostrarFoto(fotoAtual + 1);
});

fotoAmpliada.addEventListener('click', function (evento) {
    if (evento.target === fotoAmpliada) {
        fecharFoto();
    }
});

fotoAmpliada.addEventListener('touchstart', function (evento) {
    inicioDoToque = evento.touches[0].clientX;
}, { passive: true });

fotoAmpliada.addEventListener('touchend', function (evento) {
    if (inicioDoToque === null || fotosAbertas.length < 2) {
        return;
    }

    const distancia = evento.changedTouches[0].clientX - inicioDoToque;

    inicioDoToque = null;

    if (Math.abs(distancia) > 50) {
        mostrarFoto(distancia < 0 ? fotoAtual + 1 : fotoAtual - 1);
    }
});

document.addEventListener('keydown', function (evento) {
    if (fotoAmpliada.hidden) {
        return;
    }

    if (evento.key === 'Escape') {
        fecharFoto();
    } else if (evento.key === 'ArrowLeft' && fotosAbertas.length > 1) {
        mostrarFoto(fotoAtual - 1);
    } else if (evento.key === 'ArrowRight' && fotosAbertas.length > 1) {
        mostrarFoto(fotoAtual + 1);
    }
});
