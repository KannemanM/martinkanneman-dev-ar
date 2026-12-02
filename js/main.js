/* ====== EDITÁ ACÁ TUS DATOS ======
   Cada objeto "ejemplo:true" muestra una etiqueta "ejemplo". Borrá esa propiedad cuando cargues el proyecto real. */

var WP=[
  {n:"Tienda online WooCommerce",u:"",h:"",t:"E-commerce",s:"WooCommerce · WordPress",img:"",ejemplo:false},
  {n:"Sitio institucional",u:"",h:"",t:"Institucional",s:"WordPress · Yoast SEO",img:"",ejemplo:false},
  {n:"Catálogo de productos",u:"",h:"",t:"Catálogo",s:"WordPress · Gutenberg",img:"",ejemplo:false},
  {n:"Red de sitios",u:"",h:"",t:"Multisitio",s:"WordPress Multisite · LEMP",img:"",ejemplo:false}
];

var REPOS=[
  {n:"super",       h:"https://github.com/KannemanM/super",    d:"SuperScanner — Escáner de códigos de barras y comparador de precios de supermercados argentinos (Mas Online, Carrefour, Vea). Frontend estático + serverless.", l:"JavaScript", c:"#F7DF1E", st:0, up:"Actualizado hace poco"},
  {n:"family-board",h:"https://github.com/KannemanM/family-board",d:"Family Board - Tablero de actividades familiares", l:"TypeScript", c:"#3178C6", st:0, up:"Actualizado hace poco"},
  {n:"control-de-horarios",h:"https://github.com/KannemanM/control-de-horarios",d:"Control de horarios - resgistro de horarios de operarios", l:"TypeScript", c:"#3178C6", st:0, up:"Actualizado hace poco"},
  {n:"link-in-bio",h:"https://github.com/KannemanM/link-in-bio", d:"Página de enlaces personal con panel de administración, avatar editable, seguimiento de clics y despliegue con Docker Compose.", l:"JavaScript", c:"#F7DF1E", st:0, up:"Actualizado hace poco"},
  {n:"gecom-stock-plugin",h:"https://github.com/KannemanM/gecom-stock-plugin", d:"Plugin de WordPress para mostrar stock en tiempo real de GECOM en WooCommerce (consulta API, caché, shortcode, AJAX).", l:"PHP", c:"#777BB4", st:0, up:"Actualizado hace poco"},
  {n:"super-scanner",h:"https://github.com/KannemanM/super-scanner", d:"Plugin de WordPress para escanear códigos de barras y comparar precios en supermercados argentinos.", l:"PHP", c:"#777BB4", st:0, up:"Actualizado hace poco"},
  {n:"alias",h:"https://github.com/KannemanM/alias", d:"panel de alias", l:"TypeScript", c:"#3178C6", st:0, up:"Actualizado hace poco"},
  {n:"descargador-iconos-svg",h:"https://github.com/KannemanM/descargador-iconos-svg", d:"Descargador de íconos SVG", l:"HTML/CSS", c:"#2965F1", st:0, up:"Actualizado hace poco"},
  {n:"youtube-shorts-embed-generator",h:"https://github.com/KannemanM/youtube-shorts-embed-generator", d:"Generador embed de YouTube Shorts", l:"HTML/JavaScript", c:"#F7DF1E", st:0, up:"Actualizado hace poco"}
];

var GH="https://github.com/KannemanM?tab=repositories";

var EXP=[
  {c:"Freelance",r:"Soporte Técnico y Consultoría Web",d:"2020 — Presente",live:true},
  {c:"Futura — Agencia Web",r:"Desarrollador Web y Gestor de Tiendas Online",d:"Abr 2023 — Actualidad",live:true},
  {c:"Mar del Plata Digital",r:"Desarrollador Web WordPress",d:"Oct 2022 — 2026",live:false}
];

var TECH=["WordPress","WooCommerce","Docker","PHP","JavaScript","Linux","Nginx","AWS","MySQL","Git"];

/* ====== FIN DATOS ====== */

var $=function(i){return document.getElementById(i)};

$("chips").innerHTML=TECH.map(function(t){return '<span class="chip'+(t==="Docker"?' h':'')+'">'+t+'</span>'}).join("");

var ej=function(o){return o.ejemplo?'<span class="ej">ejemplo</span>':''};

$("p-wordpress").innerHTML=WP.map(function(p){
  var th=p.img?'<img src="'+p.img+'" alt="">':p.n.charAt(0);
  var nm=p.h?'<a class="name" href="'+p.h+'" target="_blank" rel="noopener">'+p.n+' ↗</a>':'<span class="name">'+p.n+' '+ej(p)+'</span>';
  return '<div class="item"><div class="thumb">'+th+'</div><div class="mid">'+nm+'<div class="sub m">'+p.u+'</div><div class="sub">'+p.s+'</div></div><span class="bd">'+p.t+'</span></div>';
}).join("");

$("p-github").innerHTML=REPOS.map(function(r){
  var nm=r.h?'<a class="name" href="'+r.h+'" target="_blank" rel="noopener">'+r.n+'</a>':'<span class="name">'+r.n+' '+ej(r)+'</span>';
  return '<div class="item"><div class="mid">'+nm+'<div class="sub">'+r.d+'</div><div class="meta"><span><i style="background:'+r.c+'"></i>'+r.l+'</span>'+(r.st>0?'<span>★ '+r.st+'</span>':'')+'<span>'+r.up+'</span></div></div></div>';
}).join("");

$("p-experiencia").innerHTML=EXP.map(function(e){
  return '<div class="item"><span class="dot" style="'+(e.live?'':'background:var(--line2);box-shadow:none')+'"></span><div class="mid"><span class="name">'+e.c+'</span><div class="sub">'+e.r+'</div><div class="sub m">'+e.d+'</div></div>'+(e.live?'<span class="bd ok">Actual</span>':'')+'</div>';
}).join("");

var FOOT={wordpress:'',github:'<a class="more" href="'+GH+'" target="_blank" rel="noopener">Ver todos los repositorios →</a>'};

function show(t){
  if(!$("p-"+t)) t="perfil";
  document.querySelectorAll(".pane").forEach(function(p){p.classList.toggle("on",p.id==="p-"+t)});
  document.querySelectorAll(".tab").forEach(function(b){b.setAttribute("aria-selected",b.dataset.t===t)});
  $("foot").innerHTML=FOOT[t]||"";
}

$("tabs").addEventListener("click",function(e){var b=e.target.closest(".tab"); if(b){location.hash=b.dataset.t; show(b.dataset.t)}});

window.addEventListener("hashchange",function(){show(location.hash.slice(1))});

show(location.hash.slice(1));

$("av").addEventListener("click",function(){$("file").click()});

$("file").addEventListener("change",function(e){
  var f=e.target.files[0]; if(!f) return;
  var r=new FileReader(); r.onload=function(){$("foto").src=r.result}; r.readAsDataURL(f);
});

$("theme").addEventListener("click",function(){
  var r=document.documentElement, cur=r.getAttribute("data-theme");
  if(!cur) cur=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";
  r.setAttribute("data-theme",cur==="dark"?"light":"dark");
});