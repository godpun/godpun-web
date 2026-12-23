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


;(() => {
 const photo=document.getElementById("heroPhoto");
 if(!photo)return;
 const slides=[["hero.jpg","Riñonera personalizada God Pun"],["images/sets/Set de viaje verde oliva con crema.png","Set verde oliva y crema"],["images/rinoneras/IMG_9843a.jpg","Riñonera artesanal God Pun"]];
 const pause=document.getElementById("heroPause");
 let current=0, timer, paused=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const loaded=new Map([[0,photo]]);
 const pending=slides.slice(1).map(([src,alt],n)=>new Promise(resolve=>{
  const img=new Image();img.onload=()=>{loaded.set(n+1,img);resolve()};img.onerror=resolve;img.src=src;
 }));
 function show(direction){
  const ready=[...loaded.keys()].sort((a,b)=>a-b);
  if(ready.length<2)return;
  current=ready[(ready.indexOf(current)+direction+ready.length)%ready.length];
  photo.src=slides[current][0];photo.alt=slides[current][1];
 }
 function schedule(){
  clearTimeout(timer);
  pause.textContent=paused?"▶":"Ⅱ";
  pause.setAttribute("aria-label",paused?"Reanudar rotación":"Pausar rotación");
  if(!paused&&!document.hidden)timer=setTimeout(()=>{show(1);schedule()},6000);
 }
 document.getElementById("heroPrev").onclick=()=>{show(-1);schedule()};
 document.getElementById("heroNext").onclick=()=>{show(1);schedule()};
 pause.onclick=()=>{paused=!paused;schedule()};
 document.addEventListener("visibilitychange",schedule);
 schedule();
})();
