# Lumina Odontología — Sitio web demo

Sitio web de demostración para una clínica dental ficticia, construido como HTML/CSS/JS puro. Listo para desplegar en Netlify sin build steps, sin frameworks, sin complicaciones.

## Estructura del proyecto

```
lumina/
├── index.html                  ← Página principal (landing)
├── servicios/                  ← 8 páginas internas de servicios
│   ├── ortodoncia.html
│   ├── implantes.html
│   ├── blanqueamiento.html
│   ├── diseno-sonrisa.html
│   ├── endodoncia.html
│   ├── odontopediatria.html
│   ├── limpieza.html
│   └── cirugia.html
├── css/
│   └── style.css               ← Estilos globales (un solo archivo)
├── js/
│   └── main.js                 ← JS mínimo (menú móvil + animaciones)
├── img/                        ← 15 placeholders SVG (reemplazar con imágenes reales)
└── README.md
```

## Cómo subirlo a Netlify

### Opción 1 — Drag & drop (lo más rápido)

1. Entra a [app.netlify.com/drop](https://app.netlify.com/drop)
2. Arrastra la carpeta `lumina/` completa a la ventana
3. Listo. Te da una URL tipo `https://nombre-random.netlify.app`
4. Para cambiar el dominio: Site settings → Change site name → algo como `lumina-odontologia.netlify.app`

### Opción 2 — Desde GitHub (recomendado si vas a seguir editando)

1. Sube la carpeta a un repo de GitHub
2. En Netlify: New site from Git → conecta el repo
3. Publish directory: `/` (raíz). No hay build command.
4. Deploy. Cada push hace redeploy automático.

## Reemplazar los placeholders de imágenes

Los SVG en `img/` son placeholders grises que indican qué tipo de imagen va en cada espacio. Para reemplazarlos:

1. Consigue tus imágenes reales (JPG o WebP recomendado, max 300KB cada una)
2. Nómbralas exactamente como los placeholders pero con `.jpg` en vez de `.svg`:
   - `hero.jpg` → Paciente sonriendo (vertical 4:5)
   - `about.jpg` → Interior de la clínica (vertical 4:5)
   - `directora.jpg` → Dra. Valentina, retrato (3:4)
   - `dra-valentina.jpg`, `dr-andres.jpg`, `dra-camila.jpg`, `dr-juanpablo.jpg` → Equipo (cuadrado 1:1)
   - `servicio-ortodoncia.jpg`, `servicio-implantes.jpg`, `servicio-blanqueamiento.jpg`, `servicio-diseno.jpg`, `servicio-endodoncia.jpg`, `servicio-ninos.jpg`, `servicio-limpieza.jpg`, `servicio-cirugia.jpg` → Cada servicio (vertical 4:5)
3. Colócalas en la carpeta `img/`
4. Haz un find & replace en todos los HTML: `.svg"` → `.jpg"`
   (O desde terminal: `sed -i 's/\.svg"/.jpg"/g' index.html servicios/*.html`)
5. Borra los `.svg` viejos si quieres

## Editar los datos de contacto

Busca y reemplaza estos valores si cambian:
- Teléfono: `3053209342` y `305 320 9342`
- Correo: `contacto@luminaodontologia.com`
- Dirección: `Carrera 76A #25-36`
- Número de WhatsApp en enlaces `wa.me/`: `573053209342`

## Editar textos

Todo el contenido está directamente en los HTML. Abre cualquier archivo en tu editor y edita el texto visible. No hay CMS ni backend.

## Stack técnico

- HTML5 semántico
- CSS puro con variables (sin frameworks)
- JavaScript vanilla (10 líneas)
- Fuentes: Fraunces (display) + Outfit (body) desde Google Fonts
- Iconos: SVG inline (sin librerías)

Cero dependencias, cero build. Funciona en cualquier hosting estático (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## Notas

- Todo el contenido (testimonios, historia, nombres de doctores, años de experiencia, precios, reseñas) es **completamente ficticio** — pensado solo como demo comercial.
- Las referencias a universidades (CES, Javeriana, UdeA, El Bosque, UCC) son reales pero los doctores son inventados.
- El sitio es responsive y funciona bien en móvil, tablet y escritorio.
