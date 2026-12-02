# Martín Kanneman — Desarrollo Web, Infraestructura y Seguridad

Proyecto web de punta a punta basado en **WordPress + WooCommerce**, con infraestructura VPS en AWS, contenedores Docker y seguridad defensiva.

## Estructura de archivos

```
martinkanneman.dev.ar/
├── index.html          # HTML estructural de la página (nav, main, panel, footer)
├── css/
│   └── style.css       # Estilos CSS (temas, grilla, componentes UI)
├── js/
│   └── main.js         # Lógica del sitio: datos de proyectos, chips, paneles, tema
├── assets/             # (para futuras imágenes) - carpeta para src de fotos
└── README.md           # Este archivo
```

### Archivos clave

- **`index.html`** – Contiene solo el markup HTML; enlaza CSS (`css/style.css`) y JS (`js/main.js`).
- **`css/style.css`** – Variables de color, media queries, estilos de nav, panels, tab, chip, etc.
- **`js/main.js`** – Scripts dinámicos: generación de chips TECH, paneles "perfil", "wordpress", "github", "experiencia", manejo de eventos (hashchange, file input, tema).

## Datos de ejemplo (eliminar al cargar proyecto real)

```js
var WP=[
  {n:"Tienda online WooCommerce",u:"tu-tienda.com",h:"",t:"E-commerce",s:"WooCommerce · Elementor",img:"",ejemplo:true},
  ...
];
var REPOS=["docker-wordpress-stack", ...];
var EXP=[...];
var GH="https://github.com/KannemanM?tab=repositories";
```

## Inicio rápido

```bash
cd ~ && docker compose up -d   # ya mostrado en el terminal
wp core verify-checksums       # verificación de WordPress
git push origin main
```

## Notas

- El sitio usa **preload fonts** desde Google Fonts (Inter, JetBrains Mono).
- Tema claro/dark controlado por el botón de icono "Cambiar tema" (#22).
- Las carpetas `assets/` están reservadas para imágenes de perfil/foto.
