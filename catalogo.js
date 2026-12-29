// CATÁLOGO GOD PUN — edita aquí precios, fotos, opciones y stock.
// stock: null = piezas terminadas por confirmar, 0 = sin piezas terminadas, 1 o más = unidades listas.
// fabricAvailable: true = tela disponible para confeccionar bajo pedido. Independiente del stock terminado.
// custom: "sí", "no" o "consultar". Los precios están expresados en COP.
const PRODUCTOS = [
  {
    "id": "GP-R01",
    "group": "rinoneras",
    "name": "Nara Baby",
    "image": "images/rinoneras/IMG_3141a.jpg",
    "category": "Riñonera",
    "price": 70000,
    "from": true,
    "stock": null,
    "custom": "consultar",
    "description": "Riñonera compacta. Las fotos muestran diferentes colores y ejemplos de pedidos anteriores.",
    "gallery": [
      "images/rinoneras/IMG_3141a.jpg",
      "images/rinoneras/IMG_9839abb.jpg",
      "images/rinoneras/IMG_9843a.jpg",
      "images/rinoneras/black and blue.jpg",
      "images/rinoneras/nude y rosa.jpg"
    ],
    "variants": [
      {
        "key": "color",
        "title": "Color de referencia",
        "options": [
          {
            "name": "Negro",
            "hex": "#242424",
            "sku": "GP-R01",
            "view": 0
          },
          {
            "name": "Marrón",
            "hex": "#795548",
            "sku": "GP-R02",
            "view": 1
          },
          {
            "name": "Caqui",
            "hex": "#b9a58a",
            "sku": "GP-R03",
            "view": 2
          }
        ]
      }
    ],
    "note": "Consulta el material, los colores y la personalización disponibles."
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
    "name": "Animal print · Jirafa",
    "image": "images/stock/Cosmetiquera artesanal God pun, estampado jirafa.png",
    "category": "Cosmetiquera",
    "price": 60000,
    "stock": 1,
    "unique": true,
    "custom": "no",
    "description": "Pieza única en estampado animal print con textura suave y cierre dorado. Disponible tal como fue confeccionada, sin personalización.",
    "gallery": [
      "images/stock/Cosmetiquera artesanal God pun, estampado jirafa.png",
      "images/stock/Cosmetiquera de jirafa artesanal.png"
    ]
  },
  {
    "id": "GP-MC-001",
    "group": "cuero",
    "name": "Negro labrado",
    "image": "images/cuero/GP-MC-001-01.jpg",
    "gallery": [
      "images/cuero/GP-MC-001-01.jpg",
      "images/cuero/GP-MC-001-02.jpg",
      "images/cuero/GP-MC-001-03.jpg"
    ],
    "category": "Neceser de cuero",
    "price": 140000,
    "stock": null,
    "size": "Medidas por confirmar",
    "leadTime": "Plazo de confección: confirmar antes de pagar.",
    "custom": "consultar",
    "description": "Neceser artesanal en cuero negro con acabado labrado."
  },
  {
    "id": "GP-RT-001",
    "group": "rinoneras",
    "name": "Militar",
    "category": "Riñonera",
    "image": "images/rinoneras/GP-RT-001-03.jpg",
    "gallery": [
      "images/rinoneras/GP-RT-001-03.jpg",
      "images/rinoneras/GP-RT-001-02.jpg",
      "images/rinoneras/GP-RT-001-01.jpg"
    ],
    "price": 70000,
    "customPrice": 80000,
    "stock": null,
    "fabricAvailable": true,
    "custom": "sí",
    "description": "Riñonera en tela estilo militar. El bordado de la foto es un ejemplo de personalización."
  },
  {
    "id": "GP-MC-002",
    "group": "cuero",
    "name": "Marrón liso",
    "category": "Neceser de cuero",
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
    "leadTime": "Plazo de confección: confirmar antes de pagar.",
    "description": "Neceser artesanal en cuero marrón de acabado liso. La última vista muestra un ejemplo de personalización."
  },
  {
    "id": "GP-CT-001",
    "group": "cosmetiqueras",
    "name": "Clásica",
    "category": "Cosmetiquera",
    "image": "images/cosmetiqueras/GP-CT-001-01.jpg",
    "gallery": [
      "images/cosmetiqueras/GP-CT-001-01.jpg",
      "images/cosmetiqueras/GP-CT-002-01.jpg",
      "images/cosmetiqueras/GP-CT-COL-001-01.jpg",
      "images/cosmetiqueras/GP-CT-COL-001-02.jpg"
    ],
    "price": 60000,
    "customPrice": 70000,
    "customLabel": "Con nombre o frase",
    "stock": null,
    "fabricAvailable": true,
    "custom": "sí",
    "description": "Cosmetiquera artesanal con opción de nombre o frase. Precio por unidad.",
    "variants": [
      {
        "key": "color",
        "title": "Color",
        "options": [
          {
            "name": "Celeste",
            "hex": "#9eb9cc",
            "sku": "GP-CT-001",
            "view": 0
          },
          {
            "name": "Palo rosa",
            "hex": "#d7a4aa",
            "sku": "GP-CT-002",
            "view": 1
          }
        ]
      }
    ],
    "note": "Las fotos conjuntas muestran ambas opciones; confirma el color antes de encargar."
  },
  {
    "id": "GP-GO-001",
    "group": "gorras",
    "name": "GP Signature",
    "category": "Gorra",
    "image": "images/gorras/Gorra crema con monograma GP.png",
    "gallery": [
      "images/gorras/Gorra crema con monograma GP.png",
      "images/gorras/Gorra God Pun, vista trasera.png"
    ],
    "price": 60000,
    "stock": null,
    "orderOnly": true,
    "custom": "sí",
    "description": "Gorra con monograma GP bordado y paneles laterales microperforados que favorecen la ventilación.",
    "variants": [
      {
        "key": "gorra",
        "title": "Color de gorra",
        "options": [
          {
            "name": "Beige",
            "hex": "#dccbb8"
          },
          {
            "name": "Negro",
            "hex": "#242424"
          },
          {
            "name": "Rojo",
            "hex": "#a52d37"
          },
          {
            "name": "Blanco",
            "hex": "#fffdfa"
          }
        ]
      },
      {
        "key": "bordado",
        "title": "Color de monograma GP",
        "options": [
          {
            "name": "Al tono",
            "hex": "tone"
          },
          {
            "name": "Blanco",
            "hex": "#fffdfa"
          },
          {
            "name": "Negro",
            "hex": "#242424"
          }
        ]
      }
    ],
    "note": "La foto muestra la gorra beige con bordado al tono. Otros colores y tiempos de entrega sujetos a confirmación."
  },
  {
    "id": "GP-TJ-001",
    "group": "totebags",
    "name": "Denim Essential",
    "category": "Tote bag",
    "image": "images/totebags/Tote bag God Pun sobre pared marfil.png",
    "gallery": [
      "images/totebags/Tote bag God Pun sobre pared marfil.png",
      "images/totebags/Detalle interior de tote bag de denim.png"
    ],
    "price": 45000,
    "stock": null,
    "custom": "consultar",
    "description": "Tote bag de jean oscuro, confeccionada sin forro. Tiene bolsillo interior y aro metálico para sujetar las llaves."
  }
];
const GRUPOS = [
 {id:"rinoneras",name:"Riñoneras",description:"Libertad para moverte. Piezas prácticas con carácter propio."},
 {id:"sets",name:"Sets y accesorios",description:"Todo en su lugar, para que disfrutes el camino."},
 {id:"cosmetiqueras",name:"Cosmetiqueras",description:"Pequeñas piezas que hacen la diferencia."},
 {id:"cuero",name:"Neceseres de cuero",description:"Piezas de acabado liso o labrado."},
 {id:"gorras",name:"Gorras",description:"Un esencial con el monograma GP. Elige tu combinación de colores."},
 {id:"totebags",name:"Tote bags",description:"Diseños con intención para acompañarte todos los días."}
];
const escapeHTML = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const moneda = n => "$" + new Intl.NumberFormat("es-CO").format(n);
const precio = p => p.price === null ? "Precio a consultar" : (p.from ? "Desde " : "") + moneda(p.price);
const enlace = texto => "https://wa.me/573018967968?text=" + encodeURIComponent(texto);
function mensaje(p,personalizado=false,variantes={}) {
  const opcion=personalizado ? " con personalización ("+moneda(p.customPrice)+")" : p.customPrice ? " sin personalización ("+moneda(p.price)+")" : "";
  const opciones=(p.variants||[]).map(g=>({group:g,option:g.options.find(o=>o.name===variantes[g.key])||g.options[0]}));
  const sku=opciones.find(x=>x.option.sku)?.option.sku||p.id;
  const combinacion=opciones.map(x=>" · "+x.group.title+": "+x.option.name).join("");
  return "Hola, God Pun. Me interesa "+p.category+" "+p.name+" ("+sku+")"+opcion+combinacion+". ¿Me confirmas disponibilidad, precio final y entrega?"+(!p.image?" ¿Me compartes una foto?":"");
}
function controlesVariantes(p) {
  if (!p.variants) return "";
  return '<div class="product-variants">'+p.variants.map(g=>'<div class="variant-group" role="group" aria-label="'+escapeHTML(g.title)+'"><p class="variant-label">'+escapeHTML(g.title)+': <strong data-variant-label="'+g.key+'" aria-live="polite">'+escapeHTML(g.options[0].name)+'</strong></p><div class="swatches">'+g.options.map((o,i)=>'<button type="button" class="swatch" data-variant="'+g.key+'" data-value="'+escapeHTML(o.name)+'" aria-pressed="'+(i===0)+'" aria-label="'+escapeHTML(g.title+": "+o.name)+'" title="'+escapeHTML(o.name)+'"><span class="swatch-dot'+(o.hex==="tone"?' swatch-tone':'')+'" style="--swatch:'+ (o.hex==="tone"?'#dccbb8':o.hex)+'"></span><span>'+escapeHTML(o.name)+'</span></button>').join("")+'</div></div>').join("")+'<p class="variant-note">'+escapeHTML(p.note)+'</p></div>';
}
function variantesElegidas(card) {
  return Object.fromEntries([...card.querySelectorAll("button[data-variant][aria-pressed=true]")].map(b=>[b.dataset.variant,b.dataset.value]));
}
function tarjeta(p) {
  const stock=p.orderOnly?"Bajo pedido · Consultar disponibilidad":p.stock===null?(p.fabricAvailable?"Stock terminado por confirmar":"Disponibilidad por confirmar"):p.stock===0?(p.fabricAvailable?"Sin piezas terminadas":"Agotado"):p.stock===1?"1 unidad lista":p.stock+" unidades listas";
  const estado=p.stock===0&&!p.fabricAvailable?"sold":p.stock>0?"available":"check";
  const permitePedir=p.stock!==0 || p.fabricAvailable;
  const custom=p.group==="gorras"?"Monograma GP: elige el color del bordado":p.custom==="sí"?(p.group==="cuero"?"Personalización bajo pedido":"Personalización antes de confeccionar"):p.custom==="no"?"Sin personalización":"Consultar posibilidad de personalización";
  const image=p.image ? '<a class="real-piece-image" href="'+encodeURI(p.image)+'" target="_blank" rel="noopener" aria-label="Ampliar foto de '+escapeHTML(p.name)+'"><img src="'+encodeURI(p.image)+'" alt="'+escapeHTML(p.category+" "+p.name)+'" loading="lazy" decoding="async"></a>' : "";
  const galeria=p.gallery && p.gallery.length>1 ? '<div class="product-gallery" role="group" aria-label="Vistas de '+escapeHTML(p.name)+'"><span>Vistas</span>'+p.gallery.map((foto,i)=>'<button type="button" data-gallery="'+p.id+'" data-view="'+i+'" aria-label="Mostrar vista '+(i+1)+'" aria-pressed="'+(i===0)+'">'+(i+1)+'</button>').join("")+'</div>' : "";
  const opciones=p.customPrice && permitePedir ? '<label class="product-option">Elige tu versión<select data-product="'+p.id+'" aria-label="Versión de '+escapeHTML(p.name)+'"><option value="base">Sin personalización · '+moneda(p.price)+'</option><option value="custom">'+escapeHTML(p.customLabel || "Personalizada")+' · '+moneda(p.customPrice)+'</option></select></label>' : "";
  const accion=!permitePedir ? '<span class="product-sold">Pieza agotada</span>' : '<a class="real-piece-link" data-order="'+p.id+'" href="'+enlace(mensaje(p))+'" target="_blank" rel="noopener">'+(!p.image?"Solicitar foto y disponibilidad":p.orderOnly?"Consultar combinación":p.fabricAvailable?"Encargar pieza":p.stock===null?"Consultar por WhatsApp":"Pedir por WhatsApp")+'</a>';
  return '<article class="real-piece-card'+(!p.image?' text-product':'')+'" data-id="'+p.id+'">'+image+galeria+'<div class="product-body"><div class="product-tags"><span class="stock-tag '+estado+'">'+stock+'</span>'+(p.fabricAvailable?'<span class="stock-tag material">Material disponible · Bajo pedido</span>':'')+(p.unique?'<span class="stock-tag unique">Pieza única</span>':'')+'</div><div class="real-piece-info"><div><p>'+escapeHTML(p.category)+' · '+p.id+'</p><h3>'+escapeHTML(p.name)+'</h3></div><span data-price="'+p.id+'">'+precio(p)+'</span></div><p class="product-copy">'+escapeHTML(p.description)+'</p>'+(p.size?'<p class="product-stock">'+escapeHTML(p.size)+'</p>':'')+'<p class="product-stock">'+escapeHTML(p.leadTime||(p.stock>0?"Entrega o despacho a coordinar.":"Plazo de entrega a confirmar antes de pagar."))+'</p>'+'<p class="product-stock">'+custom+'</p>'+opciones+controlesVariantes(p)+accion+'</div></article>';
}
const root = document.getElementById("catalogProducts");
const filtro = document.getElementById("catalogFilter");
const busqueda = document.getElementById("catalogSearch");
const normalizar = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
if (root && filtro) {
  root.innerHTML=GRUPOS.map(g=>'<section class="catalog-group" id="'+g.id+'" aria-labelledby="heading-'+g.id+'"><div class="catalog-group-heading"><div><h2 id="heading-'+g.id+'">'+g.name+'</h2><p class="catalog-group-copy">'+g.description+'</p></div></div><div class="real-pieces-grid">'+PRODUCTOS.filter(p=>p.group===g.id).map(tarjeta).join("")+'</div></section>').join("");
  function filtrar() {
    let n=0;
    for(const p of PRODUCTOS) {
      const coincideFiltro=filtro.value==="all" || (filtro.value==="available" && p.stock>0) || (filtro.value==="material" && p.fabricAvailable) || (filtro.value==="unique" && p.unique) || (filtro.value==="custom" && p.custom==="sí" && (p.stock!==0 || p.fabricAvailable));
      const palabras=normalizar(busqueda?.value||"").split(/\s+/).filter(Boolean);
      const contenido=normalizar([p.id,p.name,p.category,p.description,GRUPOS.find(g=>g.id===p.group)?.name,...(p.variants||[]).flatMap(g=>g.options.map(o=>o.name))].join(" "));
      const mostrar=coincideFiltro && palabras.every(palabra=>contenido.includes(palabra));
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
  busqueda?.addEventListener("input",filtrar);
  document.querySelectorAll(".catalog-categories a").forEach(a=>a.addEventListener("click",()=>{filtro.value=a.dataset.catalogFilter || "all";if(busqueda) busqueda.value="";filtrar();}));
  function mostrarVista(card,p,i) {
    if(!p?.gallery?.[i]) return;
    const link=card.querySelector(".real-piece-image");
    const img=link.querySelector("img");
    link.href=encodeURI(p.gallery[i]);
    img.src=encodeURI(p.gallery[i]);
    img.alt=p.category+" "+p.name+" — vista "+(i+1);
    link.setAttribute("aria-label","Ampliar vista "+(i+1)+" de "+p.name);
    card.querySelectorAll("button[data-gallery]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.view)===i)));
  }
  function elegir(card,key,value) {
    card.querySelectorAll('button[data-variant="'+key+'"]').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===value)));
    card.querySelector('[data-variant-label="'+key+'"]').textContent=value;
  }
  function actualizarPedido(card,p) {
    const personalizado=card.querySelector("select[data-product]")?.value==="custom";
    const pedido=card.querySelector("[data-order]");
    if(pedido) pedido.href=enlace(mensaje(p,personalizado,variantesElegidas(card)));
  }
  root.addEventListener("click",e=>{
    const variant=e.target.closest("button[data-variant]");
    if(variant) {
      const card=variant.closest(".real-piece-card");
      const p=PRODUCTOS.find(x=>x.id===card.dataset.id);
      const key=variant.dataset.variant;
      elegir(card,key,variant.dataset.value);
      const selected=variantesElegidas(card);
      const option=p.variants.find(g=>g.key===key)?.options.find(o=>o.name===variant.dataset.value);
      if(Number.isInteger(option?.view)) mostrarVista(card,p,option.view);
      const tone=card.querySelector('.swatch-tone');
      if(tone) {
        const color=p.variants[0].options.find(o=>o.name===selected.gorra);
        if(color) tone.style.setProperty("--swatch",color.hex);
      }
      actualizarPedido(card,p);
      return;
    }
    const button=e.target.closest("button[data-gallery]");
    if(!button) return;
    const p=PRODUCTOS.find(x=>x.id===button.dataset.gallery);
    const i=Number(button.dataset.view);
    const card=button.closest(".real-piece-card");
    mostrarVista(card,p,i);
    for(const g of p.variants||[]) {
      const option=g.options.find(o=>o.view===i);
      if(option) elegir(card,g.key,option.name);
    }
    actualizarPedido(card,p);
  });
  root.addEventListener("change",e=>{
    const id=e.target.dataset.product;
    if(!id) return;
    const p=PRODUCTOS.find(x=>x.id===id), personalizado=e.target.value==="custom";
    root.querySelector('[data-price="'+id+'"]').textContent=moneda(personalizado?p.customPrice:p.price);
    actualizarPedido(e.target.closest(".real-piece-card"),p);
  });
  filtrar();
}
