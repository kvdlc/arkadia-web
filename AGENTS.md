# Residencial Arkadia — web de archivo

Sitio del proyecto **Residencial Arkadia** (La Victoria, Pujilí · Cotopaxi · Ecuador), construido
sobre la plantilla aprobada de **TanStack Start + React 19 + Vite + Tailwind v4**.

El proyecto está **100 % vendido y entregado**. La web es una pieza de archivo y prestigio: no hay
disponibilidad, precios vigentes, reservas ni calculadora. El contacto existe para el **próximo
proyecto** de la marca.

> **Nota de nombres:** “La Victoria” es el sector del predio en Pujilí y forma parte de la
> dirección oficial. No hay referencias a otros proyectos de la marca.

## Comandos

```bash
npm install
npm run dev         # desarrollo en http://localhost:3000
npm run build       # vite build + tsc --noEmit
npm run start       # sirve .output/server/index.mjs
npm run preview
npm run typecheck
npm run test        # vitest: 22 tests
npm run lint
npm run imagenes    # regenera assets y mapa desde /workspace/arkadia
npm run mapa        # solo el mapa referencial OSM
```

Node >= 20.19. La instancia se construye con `VITE_PROYECTO=arkadia` (`.env` local y Coolify).

## Mapa del código

| Archivo | Rol |
|---|---|
| `src/config/proyectos.ts` | Configuración de la instancia: dominio, contacto, marca y SEO. |
| `src/data/arkadia.ts` | **Fuente de verdad**: 19 lotes, amenidades, servicios, ficha de lanzamiento, plano, galería y desarrollador. |
| `src/data/site.ts` / `src/data/assets.ts` | Datos de contacto y assets que consumen los componentes. |
| `src/components/arkadia/` | Toda la landing: hero, proyecto, plano, ficha, amenidades, servicios, galería, ubicación y contacto. |
| `src/components/arkadia/ArkadiaHome.tsx` | Orden de secciones y cinta de archivo. |
| `src/components/arkadia/Iconos.tsx` | Iconos SVG propios de las 7 amenidades y los 3 servicios. |
| `src/routes/__root.tsx` | SEO, JSON-LD `Residence`, navbar/footer y service worker. |
| `src/routes/index.tsx` / `politica-de-privacidad.tsx` | Home y política LOPDP. |
| `public/img/arkadia/` | Logos, fotos optimizadas, plano, mapa referencial, OG e iconos. |
| `public/sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `sw.js` | Metadatos de `arkadia.blis-corp.com`. |
| `capturas/` | Capturas desktop/tablet/móvil, secciones, plano, ficha, galería y visor. |

## Datos del proyecto

- **19 lotes**: C1 a C19, de **810,98 m²** (C2) a **937,25 m²** (C11).
- **15.955,37 m²** de superficie de lotes · promedio **839,76 m²**.
- Precio histórico: **desde $37.000** · **$45 / m²** · entrada desde **$5.000** + **crédito directo**.
- Entrega: **escritura inmediata / independiente**.
- Ubicación: **La Victoria, Pujilí, Cotopaxi, Ecuador** · entrada por la vía **La Maná – Pujilí**.
- Coordenadas: `0°56'17.7"S 78°41'21.7"W` (`-0.938249, -78.689348`).
- Amenidades: parques, jardines, vías amplias, juegos infantiles, bordillos, canchas y seguridad.
- Servicios: agua y alcantarillado, energía eléctrica (**ELEPCO**) y telecomunicaciones (**CNT**).
- Desarrollador: **Blis Corp**.
- Contacto: **093 9011 068** (principal) · **097 912 9707** (alterno).
- Video: `https://youtu.be/fJpuOwQj5KI`.

El estado público se escribe siempre **“Proyecto vendido y entregado · 100 %”**.

## Secciones de la home

`Hero → cinta → El proyecto (con ficha de lanzamiento) → Plano de lotes → Ficha histórica →
Amenidades → Servicios → Galería (con video) → Ubicación → Contacto (próximo proyecto) → Footer`.

- **Hero**: aéreo real de La Victoria, badge de marca, eslogan, ficha del proyecto y sello de
  vendido/entregado.
- **Plano**: el plano oficial de 19 lotes con 19 hotspots; al tocar un punto se actualiza la ficha
  del lote (superficie exacta, precio histórico y estado).
- **Ficha histórica**: tabla de 19 filas (C1–C19, m², “desde $37.000”, VENDIDO) con filtros por
  rango de superficie y totales.
- **Amenidades**: bento de 7 piezas con iconos SVG propios.
- **Servicios**: agua/alcantarillado, ELEPCO y CNT.
- **Galería**: 23 piezas con filtros, visor, teclado y contador; incluye el bloque de video.
- **Ubicación**: mapa referencial OSM con pin, coordenadas y acceso; al tocar se abre Google Maps.
- **Contacto**: CTA para el próximo proyecto, WhatsApp, dos teléfonos, ubicación y formulario que
  envía el lead con `proyecto: 'arkadia'`.

## Imágenes y mapa

`node scripts/preparar-imagenes.mjs` lee `/workspace/arkadia` y publica **JPEG de hasta 2000 px y
menos de 500 KB** en `public/img/arkadia/`:

- Aéreos reales (`aereo-01`, `aereo-03`, `aereo-04`, `terreno-aereo-2/3`), terreno (`terreno-pinos`,
  `terreno-duotono`) y obra (`obra-1`, `obra-4`).
- Renders (`render-1…5`) y amenidades (`amenidad-1…9`).
- Plano oficial de 19 lotes (`plano-lotes.jpg`, 2000×936) desde
  `canva/planos/plano-lotes-arkadia-aereo-2500px.png`.
- Logos, favicons, `og.jpg` (1200×630) y `logo-blis-corp.png`.

**No se usan** `plano-alterno-18-lotes-1600px.jpg`, `arkadia-familia-render.jpg` (es el plano
alterno de 18 lotes) ni los dos “render-parque” del backup (son fotos de evento de otro proyecto,
no parques). El plano de 21 lotes del backup tampoco es de Arkadia.

`node scripts/generar-mapa.mjs` compone `mapa-predio.jpg` (1200×800) con tiles de OpenStreetMap,
el pin del predio y la atribución **© OpenStreetMap contributors**. `npm run imagenes` encadena
ambos scripts.

## SEO y estáticos

- Título: `Residencial Arkadia · Proyecto vendido y entregado en Pujilí`.
- Canonical y OG: `https://arkadia.blis-corp.com` · `public/img/arkadia/og.jpg` (1200×630).
- JSON-LD `Residence` con dirección (La Victoria, Pujilí), geo, teléfono, amenidades y propiedades
  de archivo. **Sin `offers`**.
- `sitemap.xml` con `/` y `/politica-de-privacidad`; `robots.txt` apunta al sitemap.
- `manifest.webmanifest` con tema `#6E2063`, fondo `#F7F3EE` e iconos de marca.
- `sw.js` cachea `arkadia-1` y precarga el hero, logos e iconos.

## Leads

`src/components/arkadia/FormularioArkadia.tsx` usa la server function `enviarLead`
(`src/server/lead.ts`), que hace `POST https://blis-corp.com/api/leads` desde el servidor. Si
`LEADS_INTERNAL_TOKEN` está definido, agrega `x-internal-token` para omitir Turnstile. El teléfono
se normaliza a `593...`. Si la API falla, el formulario ofrece el fallback de WhatsApp.

## Verificación

- `npm run build` ✅ (Vite + Nitro + `tsc --noEmit`).
- `npm test` ✅ 22 tests.
- Sin desborde horizontal a 1440, 1024 y 390 px (`scrollWidth === clientWidth`).
- 19 hotspots en el plano, 19 filas en la ficha, 23 piezas en la galería, visor y menú móvil
  probados en Chromium.
- Sin imágenes rotas ni errores de consola en la verificación.
- Capturas en `capturas/`: `hero-desktop.png`, `home-desktop-full.png`, `sec-*.png`,
  `plano-desktop.png`, `ficha-desktop.png`, `galeria-desktop.png`, `hero-tablet.png`,
  `plano-tablet.png`, `hero-movil.png`, `menu-movil.png`, `plano-movil.png`, `ficha-movil.png`,
  `galeria-movil.png`, `galeria-visor.png`, `contacto-movil.png`, `politica-desktop.png`,
  `politica-movil.png`.

## Pendientes / notas

1. **No desplegar desde aquí**: el despliegue en Coolify lo hace el responsable del proyecto.
2. El dominio previsto es `arkadia.blis-corp.com`; el WordPress viejo publicitaba
   `arkadia.bliscorp.pe`. La instancia queda configurada con el dominio de Blis Corp.
3. El mapa referencial se genera con tiles de OpenStreetMap; si se regenera sin red, se conserva
   la última versión publicada.
4. No se hizo commit, push ni deploy.
