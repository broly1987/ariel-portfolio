# Portafolio — Ariel Camilo Tavarez

Sitio multipágina en React + TypeScript + Vite, con tema claro/oscuro, español/inglés y galería de capturas por proyecto.

## Comandos

```bash
npm install      # una sola vez
npm run dev      # desarrollo en http://localhost:5173
npm run build    # typecheck + build de producción en dist/
npm run preview  # sirve dist/ en http://localhost:4173
npm run images   # convierte assets-src/ a WebP dentro de public/
```

## Estructura

```
src/
  pages/        una página por ruta (Home, Proyectos, Detalle, Sobre mí, Contacto, 404)
  components/   layout/ (navbar, footer) · ui/ (galería, secciones) · bloques de contenido
  data/         profile.ts (contacto) · projects.ts (proyectos) · skills.ts
  i18n/         todos los textos, es + en
```

Rutas: `/`, `/proyectos`, `/proyectos/:slug`, `/sobre-mi`, `/contacto`.

## Agregar capturas a un proyecto

1. Copiá los PNG o JPG a `assets-src/proyectos/<id-del-proyecto>/`, numerados en el orden
   en que querés que se vean: `01-login.png`, `02-dashboard.png`, …
2. `npm run images` — quedan en `public/proyectos/<id>/` como WebP (pesan ~15x menos).
3. En `src/data/projects.ts`, agregá las entradas de `images` con su descripción en
   español e inglés, y opcionalmente el `cover` que se ve en la card del listado.

Un proyecto sin imágenes muestra automáticamente el bloque "Capturas en preparación",
así que podés publicar sin esperar a tener las capturas.

## Cambiar datos de contacto

Todo está en `src/data/profile.ts`: email, WhatsApp (formato internacional sin `+`),
X/Twitter, ubicación y la foto del retrato.

## Publicar

El sitio es una SPA: el servidor tiene que devolver `index.html` en cualquier ruta.

- **Netlify**: ya está `public/_redirects`. Build `npm run build`, carpeta `dist`.
- **Vercel**: ya está `vercel.json`. Detecta Vite solo.
- **Servidor propio (Nginx)**: `try_files $uri $uri/ /index.html;`

Antes de publicar, cambiá `siteUrl` en `src/data/profile.ts` y las URLs absolutas de
`index.html` (`canonical`, `og:url`, `og:image`) por tu dominio real.
