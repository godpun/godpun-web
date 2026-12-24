// CATÁLOGO GOD PUN — edita aquí precios, fotos, opciones y stock.
// stock: null = piezas terminadas por confirmar, 0 = sin piezas terminadas, 1 o más = unidades listas.
// fabricAvailable: true = tela disponible para confeccionar bajo pedido. Independiente del stock terminado.
// custom: "sí", "no" o "consultar". Los precios están expresados en COP.
const PRODUCTOS = [
  {
    "id": "GP-R01",
    "group": "rinoneras",
    "name": "Nara Baby · Negra",
    "image": "images/rinoneras/IMG_3141a.jpg",
    "category": "Riñonera",
    "price": 70000,
    "from": true,
    "stock": null,
    "custom": "consultar",
    "description": "Ejemplo de un pedido personalizado. Consulta disponibilidad de material para confeccionar la tuya."
  },
  {
    "id": "GP-R02",
    "group": "rinoneras",
    "name": "Nara Baby · Marrón",
    "image": "images/rinoneras/IMG_9839abb.jpg",
    "category": "Riñonera",
    "price": 70000,
    "from": true,
    "stock": null,
    "custom": "consultar",
    "description": "Ejemplo de un pedido personalizado. Consulta disponibilidad de material para confeccionar la tuya."
  },
  {
    "id": "GP-R03",
    "group": "rinoneras",
    "name": "Nara Baby · Caqui",
    "image": "images/rinoneras/IMG_9843a.jpg",
    "category": "Riñonera",
    "price": 70000,
    "from": true,
    "stock": null,
    "custom": "consultar",
    "description": "Ejemplo de un pedido personalizado. Consulta disponibilidad de material para confeccionar la tuya."
  },
  {
    "id": "GP-S01",
    "group": "sets",
    "name": "Verde oliva & crema",
    "image": "images/sets/Set de viaje verde oliva con crema.png",
    "category": "Set de viaje",
    "price": 130000,
    "customPrice": 140000,
    "stock": null,
    "custom": "sí",
    "description": "Set de viaje en tonos verde oliva y crema. La personalización de la fotografía es un ejemplo de un pedido anterior."
  },
  {
    "id": "GP-S02",
    "group": "sets",
    "name": "Rojo",
    "image": "images/sets/Set de accesorios rojos Mind Club.png",
    "category": "Set de accesorios",
    "price": 130000,
    "customPrice": 140000,
    "stock": null,
    "custom": "sí",
    "description": "Set de accesorios rojo. La personalización de la fotografía es un ejemplo de un pedido anterior."
  },
  {
    "id": "GP-C01",
    "group": "cosmetiqueras",
    "name": "Animal print",
    "image": null,
    "category": "Cosmetiquera",
    "price": 60000,
    "stock": null,
    "unique": true,
    "custom": "no",
    "description": "Pieza única, tal como fue creada. No admite modificaciones ni personalización. Consulta para ver su foto y confirmar si sigue disponible."
  },
  {
    "id": "GP-MC-001",
    "group": "cuero",
    "name": "Negra labrada",
    "image": "images/cuero/GP-MC-001-01.jpg",
    "gallery": [
      "images/cuero/GP-MC-001-01.jpg",
      "images/cuero/GP-MC-001-02.jpg",
      "images/cuero/GP-MC-001-03.jpg"
    ],
    "category": "Mariconera de cuero",
    "price": 140000,
    "stock": null,
    "size": "Medidas por confirmar",
    "leadTime": "Confección bajo pedido: hasta 7 días hábiles.",
    "custom": "consultar",
    "description": "Mariconera artesanal en cuero negro con acabado labrado."
  },
  {
    "id": "GP-RT-001",
    "group": "rinoneras",
    "name": "Militar",
    "category": "Riñonera",
    "image": "images/rinoneras/GP-RT-001-01.jpg",
    "gallery": [
      "images/rinoneras/GP-RT-001-01.jpg",
      "images/rinoneras/GP-RT-001-02.jpg",
      "images/rinoneras/GP-RT-001-03.jpg"
    ],
    "price": 70000,
    "customPrice": 80000,
    "stock": null,
    "fabricAvailable": true,
    "custom": "sí",
    "description": "Riñonera en tela estilo militar, con o sin personalización."
  },
  {
    "id": "GP-MC-002",
    "group": "cuero",
    "name": "Marrón lisa",
    "category": "Mariconera de cuero",
    "image": "images/cuero/GP-MC-002-01.jpg",
    "gallery": [
      "images/cuero/GP-MC-002-01.jpg",
      "images/cuero/GP-MC-002-02.jpg",
      "images/cuero/GP-MC-002-03.jpg",
      "images/cuero/GP-MC-002-04.jpg"
    ],
    "price": 160000,
    "stock": null,
    "custom": "sí",
    "size": "Medidas por confirmar",
    "leadTime": "Confección bajo pedido: hasta 7 días hábiles.",
    "description": "Mariconera artesanal en cuero marrón de acabado liso. La última vista muestra un ejemplo de personalización."
  },
  {
    "id": "GP-CT-001",
    "group": "cosmetiqueras",
    "name": "Celeste",
    "category": "Cosmetiquera",
    "image": "images/cosmetiqueras/GP-CT-001-01.jpg",
    "gallery": ["images/cosmetiqueras/GP-CT-001-01.jpg","images/cosmetiqueras/GP-CT-COL-001-01.jpg","images/cosmetiqueras/GP-CT-COL-001-02.jpg"],
    "price": 60000,
    "customPrice": 70000,
    "customLabel": "Con nombre o frase",
    "stock": null,
    "fabricAvailable": true,
    "custom": "sí",
    "description": "Cosmetiquera artesanal en color celeste. Las vistas 2 y 3 muestran ambos colores sin personalizar. Precio por unidad."
  },
  {
    "id": "GP-CT-002",
    "group": "cosmetiqueras",
    "name": "Palo rosa",
    "category": "Cosmetiquera",
    "image": "images/cosmetiqueras/GP-CT-002-01.jpg",
    "gallery": ["images/cosmetiqueras/GP-CT-002-01.jpg","images/cosmetiqueras/GP-CT-COL-001-01.jpg","images/cosmetiqueras/GP-CT-COL-001-02.jpg"],
    "price": 60000,
    "customPrice": 70000,
    "customLabel": "Con nombre o frase",
    "stock": null,
    "fabricAvailable": true,
    "custom": "sí",
    "description": "Cosmetiquera artesanal en color palo rosa. Las vistas 2 y 3 muestran ambos colores sin personalizar. Precio por unidad."
  }
];
const GRUPOS = [
 {id:"rinoneras",name:"Riñoneras",description:"Libertad para moverte. Piezas prácticas con carácter propio."},
 {id:"sets",name:"Sets y accesorios",description:"Todo en su lugar, para que disfrutes el camino."},
 {id:"cosmetiqueras",name:"Cosmetiqueras",description:"Pequeñas piezas que hacen la diferencia."},
 {id:"cuero",name:"Mariconeras de cuero",description:"Piezas artesanales de acabado liso o labrado."}
];
const escapeHTML = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const moneda = n => "$" + new Intl.NumberFormat("es-CO").format(n);
const precio = p => p.price === null ? "Precio a consultar" : (p.from ? "Desde " : "") + moneda(p.price);
const enlace = texto => "https://wa.me/573018967968?text=" + encodeURIComponent(texto);
function mensaje(p,personalizado=false) {
  const opcion=personalizado ? " con personalización ("+moneda(p.customPrice)+")" : p.customPrice ? " sin personalización ("+moneda(p.price)+")" : "";
  return "Hola, God Pun. Me interesa "+p.category+" "+p.name+" ("+p.id+")"+opcion+". ¿Me confirmas disponibilidad, precio final y entrega?"+(!p.image?" ¿Me compartes una foto?":"");
}
function tarjeta(p) {
  const stock=p.stock===null?(p.fabricAvailable?"Entrega inmediata por confirmar":"Disponibilidad por confirmar"):p.stock===0?(p.fabricAvailable?"Sin piezas terminadas":"Agotado"):p.stock===1?"1 unidad lista":p.stock+" unidades listas";
  const estado=p.stock===0&&!p.fabricAvailable?"sold":p.stock>0?"available":"check";
  const permitePedir=p.stock!==0 || p.fabricAvailable;
  const custom=p.custom==="sí"?(p.group==="cuero"?"Personalización bajo pedido":"Personalización antes de confeccionar · Máx. 4 días"):p.custom==="no"?"Sin personalización":"Consultar posibilidad de personalización";
  const image=p.image ? '<a class="real-piece-image" href="'+encodeURI(p.image)+'" target="_blank" rel="noopener" aria-label="Ampliar foto de '+escapeHTML(p.name)+'"><img src="'+encodeURI(p.image)+'" alt="'+escapeHTML(p.category+" "+p.name)+'" loading="lazy" decoding="async"></a>' : "";
  const galeria=p.gallery && p.gallery.length>1 ? '<div class="product-gallery" role="group" aria-label="Vistas de '+escapeHTML(p.name)+'"><span>Vistas</span>'+p.gallery.map((foto,i)=>'<button type="button" data-gallery="'+p.id+'" data-view="'+i+'" aria-label="Mostrar vista '+(i+1)+'" aria-pressed="'+(i===0)+'">'+(i+1)+'</button>').join("")+'</div>' : "";
  const opciones=p.customPrice && permitePedir ? '<label class="product-option">Elige tu versión<select data-product="'+p.id+'" aria-label="Versión de '+escapeHTML(p.name)+'"><option value="base">Sin personalización · '+moneda(p.price)+'</option><option value="custom">'+escapeHTML(p.customLabel || "Personalizada")+' · '+moneda(p.customPrice)+'</option></select></label>' : "";
  const accion=!permitePedir ? '<span class="product-sold">Pieza agotada</span>' : '<a class="real-piece-link" data-order="'+p.id+'" href="'+enlace(mensaje(p))+'" target="_blank" rel="noopener">'+(!p.image?"Solicitar foto y disponibilidad":p.fabricAvailable?"Encargar pieza":p.stock===null?"Consultar por WhatsApp":"Pedir por WhatsApp")+'</a>';
  return '<article class="real-piece-card'+(!p.image?' text-product':'')+'" data-id="'+p.id+'">'+image+galeria+'<div class="product-body"><div class="product-tags"><span class="stock-tag '+estado+'">'+stock+'</span>'+(p.fabricAvailable?'<span class="stock-tag material">Material disponible · Bajo pedido</span>':'')+(p.unique?'<span class="stock-tag unique">Pieza única</span>':'')+'</div><div class="real-piece-info"><div><p>'+escapeHTML(p.category)+' · '+p.id+'</p><h3>'+escapeHTML(p.name)+'</h3></div><span data-price="'+p.id+'">'+precio(p)+'</span></div><p class="product-copy">'+escapeHTML(p.description)+'</p>'+(p.size?'<p class="product-stock">'+escapeHTML(p.size)+'</p>':'')+(p.leadTime?'<p class="product-stock">'+escapeHTML(p.leadTime)+'</p>':'')+'<p class="product-stock">'+custom+'</p>'+opciones+accion+'</div></article>';
}
const root = document.getElementById("catalogProducts");
const filtro = document.getElementById("catalogFilter");
if (root && filtro) {
  root.innerHTML=GRUPOS.map(g=>'<section class="catalog-group" id="'+g.id+'" aria-labelledby="heading-'+g.id+'"><div class="catalog-group-heading"><div><h2 id="heading-'+g.id+'">'+g.name+'</h2><p class="catalog-group-copy">'+g.description+'</p></div></div><div class="real-pieces-grid">'+PRODUCTOS.filter(p=>p.group===g.id).map(tarjeta).join("")+'</div></section>').join("");
  function filtrar() {
    let n=0;
    for(const p of PRODUCTOS) {
      const mostrar=filtro.value==="all" || (filtro.value==="available" && p.stock>0) || (filtro.value==="material" && p.fabricAvailable) || (filtro.value==="unique" && p.unique) || (filtro.value==="custom" && p.custom==="sí" && (p.stock!==0 || p.fabricAvailable));
      const card=root.querySelector('[data-id="'+p.id+'"]');
      card.hidden=!mostrar;
      if(mostrar) n++;
    }
    for(const g of GRUPOS) {
      const el=document.getElementById(g.id);
      el.hidden=!el.querySelector(".real-piece-card:not([hidden])");
    }
    document.getElementById("catalogEmpty").hidden=n!==0;
    document.getElementById("catalogResult").textContent=n+" "+(n===1?"pieza":"piezas");
  }
  filtro.addEventListener("change",filtrar);
  document.querySelectorAll(".catalog-categories a").forEach(a=>a.addEventListener("click",()=>{filtro.value="all";filtrar();}));
  root.addEventListener("click",e=>{
    const button=e.target.closest("button[data-gallery]");
    if(!button) return;
    const p=PRODUCTOS.find(x=>x.id===button.dataset.gallery);
    const i=Number(button.dataset.view);
    if(!p?.gallery?.[i]) return;
    const card=button.closest(".real-piece-card");
    const link=card.querySelector(".real-piece-image");
    const img=link.querySelector("img");
    link.href=encodeURI(p.gallery[i]);
    img.src=encodeURI(p.gallery[i]);
    img.alt=p.category+" "+p.name+" — vista "+(i+1);
    link.setAttribute("aria-label","Ampliar vista "+(i+1)+" de "+p.name);
    card.querySelectorAll("button[data-gallery]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
  });
  root.addEventListener("change",e=>{
    const id=e.target.dataset.product;
    if(!id) return;
    const p=PRODUCTOS.find(x=>x.id===id), personalizado=e.target.value==="custom";
    root.querySelector('[data-price="'+id+'"]').textContent=moneda(personalizado?p.customPrice:p.price);
    root.querySelector('[data-order="'+id+'"]').href=enlace(mensaje(p,personalizado));
  });
  filtrar();
}
