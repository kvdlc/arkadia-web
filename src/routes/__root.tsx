import type { ReactNode } from 'react'
import { Outlet, HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import stylesCss from '../styles.css?url'
import { assets } from '~/data/assets'
import { sitio } from '~/data/site'
import { PROYECTOS } from '~/config/proyectos'
import { NavbarArkadia } from '~/components/arkadia/NavbarArkadia'
import { FooterArkadia } from '~/components/arkadia/FooterArkadia'
import { FloatingWhatsApp } from '~/components/FloatingWhatsApp'
import { VolverArriba } from '~/components/VolverArriba'

const proyecto = PROYECTOS.arkadia!

const pixelId = import.meta.env.VITE_META_PIXEL_ID as string | undefined

const pixelScript = pixelId
  ? {
      children: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`,
    }
  : null

function urlAbsoluta(ruta: string): string {
  if (/^https?:\/\//i.test(ruta)) return ruta
  return `${sitio.dominio}${ruta.startsWith('/') ? '' : '/'}${ruta}`
}

/**
 * Residencial Arkadia está 100 % vendido y entregado: el JSON-LD describe una
 * residencia de archivo, sin ofertas ni disponibilidad.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Residence',
  name: sitio.nombre,
  description: sitio.descripcion,
  url: sitio.dominio,
  image: [urlAbsoluta(assets.hero), urlAbsoluta(assets.og)],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'La Victoria, Pujilí',
    addressRegion: 'Cotopaxi',
    addressCountry: 'EC',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: sitio.geo.lat,
    longitude: sitio.geo.lng,
  },
  telephone: `+${sitio.telefonos[0]!.llamada}`,
  sameAs: [sitio.videoYoutube],
  amenityFeature: [
    'Parques',
    'Jardines',
    'Vías amplias',
    'Juegos infantiles',
    'Bordillos',
    'Canchas',
    'Seguridad',
    'Agua y alcantarillado',
    'Energía eléctrica (ELEPCO)',
    'Telecomunicaciones (CNT)',
  ].map((name) => ({
    '@type': 'LocationFeatureSpecification',
    name,
    value: true,
  })),
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Estado', value: 'Proyecto vendido y entregado · 100 %' },
    { '@type': 'PropertyValue', name: 'Lotes', value: '19 de 19 vendidos y entregados' },
    { '@type': 'PropertyValue', name: 'Superficie de lotes', value: '15955.37 m²' },
    { '@type': 'PropertyValue', name: 'Promedio por lote', value: '839.76 m²' },
    { '@type': 'PropertyValue', name: 'Rango de superficies', value: '810.98 a 937.25 m²' },
    { '@type': 'PropertyValue', name: 'Precio histórico', value: '37000 USD desde' },
    { '@type': 'PropertyValue', name: 'Precio por m² histórico', value: '45 USD' },
    { '@type': 'PropertyValue', name: 'Desarrollador', value: 'Blis Corp' },
  ],
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#6E2063' },
      { title: `${sitio.titulo}` },
      { name: 'description', content: proyecto.seo.descripcion },
      { name: 'keywords', content: proyecto.seo.keywords },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: 'Blis Corp' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'es_EC' },
      { property: 'og:site_name', content: sitio.nombre },
      { property: 'og:title', content: sitio.titulo },
      { property: 'og:description', content: proyecto.seo.descripcion },
      { property: 'og:url', content: `${sitio.dominio}/` },
      { property: 'og:image', content: urlAbsoluta(assets.og) },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      {
        property: 'og:image:alt',
        content: 'Residencial Arkadia · Proyecto vendido y entregado en La Victoria, Pujilí',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: sitio.titulo },
      { name: 'twitter:description', content: proyecto.seo.descripcion },
      { name: 'twitter:image', content: urlAbsoluta(assets.og) },
    ],
    links: [
      { rel: 'stylesheet', href: stylesCss },
      { rel: 'icon', type: 'image/png', href: assets.favicon },
      { rel: 'apple-touch-icon', href: '/img/arkadia/apple-touch-icon.png' },
      { rel: 'manifest', href: '/manifest.webmanifest' },
      { rel: 'preconnect', href: 'https://www.google.com' },
      { rel: 'preconnect', href: 'https://maps.google.com' },
      {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: '/fonts/montserrat-latin.woff2',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'preload',
        as: 'image',
        href: assets.hero,
        fetchPriority: 'high',
      },
    ],
    scripts: [
      { type: 'application/ld+json', children: JSON.stringify(jsonLd) },
      ...(pixelScript ? [pixelScript] : []),
    ],
  }),
  component: RootLayout,
  shellComponent: RootDocument,
})

function RootLayout() {
  return <Outlet />
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        <NavbarArkadia />
        {children}
        <FooterArkadia />
        <FloatingWhatsApp />
        <VolverArriba />
        <Scripts />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}",
          }}
        />
      </body>
    </html>
  )
}
