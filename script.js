// =========================
// MENÚ MOBILE
// =========================

const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

if (menuButton && mobileMenu) {
    menuButton.setAttribute("aria-expanded", "false");

    menuButton.addEventListener("click", function () {
        const isOpen = mobileMenu.classList.toggle("active");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );
    });

    // Cerrar el menú al elegir una sección.
    const mobileLinks = mobileMenu.querySelectorAll("a");

    mobileLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            mobileMenu.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Abrir menú");
        });
    });

    // Cerrar el menú con Escape.
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && mobileMenu.classList.contains("active")) {
            mobileMenu.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Abrir menú");
            menuButton.focus();
        }
    });
}


// =========================
// ANIMACIÓN SUAVE AL SCROLL
// =========================

const sections = document.querySelectorAll(
    ".intro, .collection, .message-section, .philosophy, .story, .statement, .contact"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    sections.forEach(function (section) {
        observer.observe(section);
    });
} else {
    // Compatibilidad con navegadores sin IntersectionObserver.
    sections.forEach(function (section) {
        section.classList.add("visible");
    });
}



// Portada fija hasta contar con las nuevas fotografías de colección.
