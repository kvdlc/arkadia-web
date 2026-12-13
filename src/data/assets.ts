import { PROYECTOS } from '~/config/proyectos'

const proyecto = PROYECTOS.arkadia!

/** Assets de marca de Residencial Arkadia. */
export const assets = {
  logos: {
    principal: proyecto.logo,
    blanco: proyecto.logoClaro,
    badge: proyecto.logoBadge,
    horizontal: '/img/arkadia/logo-color.png',
    horizontalBlanco: '/img/arkadia/logo-blanco.png',
  },
  favicon: '/img/arkadia/favicon.png',
  icon192: '/img/arkadia/icon-192.png',
  icon512: '/img/arkadia/icon-512.png',
  hero: proyecto.hero,
  og: proyecto.seo.imagen ?? proyecto.hero,
  mapa: '/img/arkadia/mapa-predio.jpg',
  videoPoster: '/img/arkadia/video-poster.jpg',
  plano: '/img/arkadia/plano-lotes.jpg',
} as const
