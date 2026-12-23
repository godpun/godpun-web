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

;(()=>{const photo=document.getElementById('heroPhoto');if(!photo)return;const slides=[['hero.jpg','Riñonera personalizada God Pun'],['images/sets/Set de viaje verde oliva con crema.png','Set verde oliva y crema'],['images/rinoneras/IMG_9843a.jpg','Riñonera artesanal God Pun']];let i=0,timer,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;const pause=document.getElementById('heroPause');let seq=0;function show(n){i=(n+slides.length)%slides.length;const token=++seq;const [src,alt]=slides[i];const img=new Image();img.onload=()=>{if(token!==seq)return;photo.style.opacity='0';setTimeout(()=>{if(token!==seq)return;photo.src=src;photo.alt=alt;photo.style.opacity='1'},250)};img.src=src}function start(){clearInterval(timer);pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Reanudar rotación':'Pausar rotación');if(!paused)timer=setInterval(()=>show(i+1),6000)}document.getElementById('heroPrev').onclick=()=>{show(i-1);start()};document.getElementById('heroNext').onclick=()=>{show(i+1);start()};pause.onclick=()=>{paused=!paused;start()};start()})();
