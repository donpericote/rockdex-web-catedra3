# RockDex Web

Sitio web complementario de la aplicacion movil RockDex (Catedra III, Desarrollo de Soluciones Moviles, UCN).
Incluye un sitio publico (landing y paginas legales) y un panel de administracion con dashboard y CRUD de rocas.

## Funcionalidades

**Sitio publico**
- Landing: Navbar, Hero, botones simulados de Google Play / App Store, Caracteristicas, Capturas, FAQ (6 preguntas) y Footer.
- `/privacidad` (10 secciones), `/terminos`, `/desregistro` (formulario con validacion y confirmacion simulada), `/soporte` (contacto, FAQ y formulario validado).
- SEO: metadata por pagina, HTML semantico, Open Graph, favicon, `sitemap.xml`, `robots.txt`, texto alternativo en imagenes y `noindex` en el panel.

**Panel admin (`/admin`)**
- Layout con Sidebar, Header y area principal, con indicador de la seccion actual.
- Dashboard: 4 KPIs y 3 graficos (lineas, dona y barras) calculados desde las rocas; se actualizan al crear, editar o eliminar.
- CRUD de rocas: 30 rocas iniciales (10 por clasificacion), busqueda, filtros por clasificacion y estado, paginacion (8 por pagina), formulario con validacion y confirmacion de borrado.
- Los datos se guardan en el navegador (localStorage). No hay autenticacion real, segun el enunciado.

## Tecnologias

Next.js (App Router), React, Tailwind CSS 4, Recharts. Despliegue en Vercel.

## Instalacion y ejecucion

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # compilacion de produccion
npm start          # sirve la compilacion
```

Variable opcional (URL publica para sitemap y Open Graph):

```
NEXT_PUBLIC_SITE_URL=https://tu-dominio.vercel.app
```

Para regenerar las imagenes de las rocas: `node scripts/generate-rock-images.mjs`.

## Estructura

```
src/app/(public)/   landing y paginas publicas
src/app/admin/      panel de administracion
src/components/     componentes publicos y de admin
src/data/rocks.js   catalogo inicial (30 rocas)
src/lib/            estado de rocas, estadisticas ficticias, datos del sitio
public/             imagenes, capturas y og.png
docs/PRUEBAS.md     evidencia de pruebas
```

## Datos ficticios

Usuarios por mes, usuarios totales y descubrimientos por roca son datos de ejemplo (ver `src/lib/stats.js`).
