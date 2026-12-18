
document.addEventListener("DOMContentLoaded", function () {

    const menu = document.getElementById("menuPrincipal");
    const menuButton = document.querySelector(".menu-toggle");

    if (menu && menuButton) {

        const menuLinks = menu.querySelectorAll("a");

        menu.addEventListener("show.bs.collapse", function () {
            menuButton.setAttribute("aria-expanded", "true");
        });

        menu.addEventListener("hide.bs.collapse", function () {
            menuButton.setAttribute("aria-expanded", "false");
        });

        menuLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                const menuInstance = bootstrap.Collapse.getOrCreateInstance(menu);
                menuInstance.hide();
            });
        });

        document.addEventListener("click", function (event) {
            if (
                menu.classList.contains("show") &&
                !menu.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                const menuInstance = bootstrap.Collapse.getOrCreateInstance(menu);
                menuInstance.hide();
            }
        });
    }

    const elementosAnimados = document.querySelectorAll(
        ".info-section, .articulo-simple, .noticias-aside, .articulo-principal"
    );

    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observador.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.15
    });

    elementosAnimados.forEach(function (elemento) {
        elemento.classList.add("animacion-entrada");
        observador.observe(elemento);
    });

    document.querySelectorAll("a[href^='#']").forEach(function (enlace) {
        enlace.addEventListener("click", function (event) {
            const destino = document.querySelector(this.getAttribute("href"));

            if (destino) {
                event.preventDefault();

                destino.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    document.querySelectorAll("button, .articulo-simple").forEach(function (elemento) {
        elemento.addEventListener("click", function () {
            elemento.classList.add("elemento-activo");

            setTimeout(function () {
                elemento.classList.remove("elemento-activo");
            }, 250);
        });
    });

});
