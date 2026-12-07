const loader = document.getElementById("loader");

if (loader) {
    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1000);
}

document.addEventListener("DOMContentLoaded", () => {

    const paginas = [
        [
            { texto: "DEMO DA TRADUÇÃO", href: "download.html" },
            { texto: "SOBRE", href: "sobre.html" },
            { texto: "MEMBROS", href: "membros.html" }
        ],
        [
            { texto: "FAN ARTS", href: "fanarts.html" },
            { texto: "WEB COMIC", href: "comic.html" },
            { texto: "PARCERIAS", href: "parcerias.html" }
        ],
        [
            { texto: "PERGUNTAS", href: "perguntas.html" },
            { texto: "BUGS", href: "bugs.html" },
            { texto: "LICENÇA", href: "licenca.html" }
        ]
    ];

    let paginaAtual = 0;

    const buttonSlot = document.getElementById("button-slot");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    if (!buttonSlot || !prevBtn || !nextBtn) return;

    function renderizarPagina() {
        buttonSlot.innerHTML = "";

        paginas[paginaAtual].forEach(botao => {
            const a = document.createElement("a");

            a.className = botao.texto.length > 10 ? "btn btn-compact" : "btn";
            a.href = botao.href;
            a.textContent = botao.texto;

            if (botao.target) {
                a.target = botao.target;
                a.rel = "noopener";
            }

            buttonSlot.appendChild(a);
        });
    }

    function trocarPagina(novaPagina, direcao) {
        buttonSlot.classList.remove(
            "slide-out-left",
            "slide-out-right",
            "slide-in-left",
            "slide-in-right"
        );

        buttonSlot.classList.add(
            direcao === "direita" ? "slide-out-left" : "slide-out-right"
        );

        setTimeout(() => {
            paginaAtual = novaPagina;
            renderizarPagina();

            buttonSlot.classList.remove("slide-out-left", "slide-out-right");
            buttonSlot.classList.add(
                direcao === "direita" ? "slide-in-right" : "slide-in-left"
            );
        }, 250);
    }

    prevBtn.addEventListener("click", () => {
        if (paginaAtual > 0) {
            trocarPagina(paginaAtual - 1, "esquerda");
        }
    });

    nextBtn.addEventListener("click", () => {
        if (paginaAtual < paginas.length - 1) {
            trocarPagina(paginaAtual + 1, "direita");
        }
    });

    renderizarPagina();

});
