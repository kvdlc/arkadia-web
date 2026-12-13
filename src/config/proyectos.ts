/**
 * Configuración de la instancia Residencial Arkadia.
 *
 * La web es una pieza de archivo y prestigio: el proyecto está 100 % vendido y
 * entregado. No hay disponibilidad, precios vigentes ni reservas; el contacto
 * existe para el próximo proyecto de la marca.
 */

export interface ColoresProyecto {
  /** Morado principal de marca. Hex #rrggbb. */
  primario: string
  /** Azul noche de texto y fondos. */
  secundario: string
  /** Oro de acento (sellos y detalles). */
  acento: string
  /** Morado profundo de fondos editoriales. */
  nocturno: string
}

export interface SeoProyecto {
  titulo: string
  descripcion: string
  keywords: string
  /** Imagen absoluta o ruta pública para Open Graph. */
  imagen?: string
}

export interface Telefono {
  /** Número para `tel:`, con código de país y sin espacios. */
  llamada: string
  /** Número tal como se muestra. */
  mostrar: string
  etiqueta: string
}

export interface Proyecto {
  slug: string
  nombre: string
  eslogan: string
  /** Dominio sin protocolo, por ejemplo "arkadia.blis-corp.com". */
  dominio: string
  titulo: string
  descripcion: string
  /** Línea de ubicación pública. */
  ubicacion: string
  /** Ubicación corta para el hero. */
  ubicacionCorta: string
  /** Sector y parroquia del predio. */
  barrio: string
  /** Acceso vial publicado. */
  entrada: string
  /** WhatsApp en formato internacional sin "+" ni espacios. */
  whatsapp: string
  whatsappMostrar: string
  telefonos: Telefono[]
  web: string
  estatus: string
  colores: ColoresProyecto
  logo: string
  logoClaro: string
  logoBadge: string
  hero: string
  videoYoutube: string
  seo: SeoProyecto
  geo: { lat: number; lng: number }
  /** Coordenadas en grados, minutos y segundos, tal como se publican. */
  coordenadas: string
  mapaQuery: string
  /** Precio histórico de lanzamiento, en USD. */
  precioDesde: number
  /** Precio unitario histórico, en USD por m². */
  precioM2: number
  /** Entrada histórica desde, en USD. */
  entradaDesde: number
}

const IMG = '/img/arkadia'

export const PROYECTOS: Record<string, Proyecto> = {
  arkadia: {
    slug: 'arkadia',
    nombre: 'Residencial Arkadia',
    eslogan: 'Construye la vida de tus sueños',
    dominio: 'arkadia.blis-corp.com',
    titulo: 'Residencial Arkadia · Proyecto vendido y entregado en Pujilí',
    descripcion:
      'Residencial Arkadia: 19 lotes de 811 a 937 m² en La Victoria, Pujilí, Cotopaxi. 15.955,37 m² en total. Proyecto vendido y entregado. Plano oficial, ficha histórica, amenidades y contacto para el próximo lanzamiento.',
    ubicacion: 'La Victoria, Pujilí · Cotopaxi · Ecuador',
    ubicacionCorta: 'La Victoria, Pujilí',
    barrio: 'La Victoria · Pujilí',
    entrada: 'Entrada por la vía La Maná – Pujilí',
    whatsapp: '593939011068',
    whatsappMostrar: '093 9011 068',
    telefonos: [
      { llamada: '593939011068', mostrar: '093 9011 068', etiqueta: 'Contacto principal' },
      { llamada: '593979129707', mostrar: '097 912 9707', etiqueta: 'Contacto alterno' },
    ],
    web: 'https://arkadia.blis-corp.com',
    estatus: 'Proyecto vendido y entregado · 100 %',
    colores: {
      primario: '#6E2063',
      secundario: '#212934',
      acento: '#F7CA00',
      nocturno: '#38033F',
    },
    logo: `${IMG}/logo-badge.png`,
    logoClaro: `${IMG}/logo-badge.png`,
    logoBadge: `${IMG}/logo-badge.png`,
    hero: `${IMG}/hero.jpg`,
    videoYoutube: 'https://youtu.be/fJpuOwQj5KI',
    seo: {
      titulo: 'Residencial Arkadia · Proyecto vendido y entregado en Pujilí',
      descripcion:
        '19 lotes de 811 a 937 m² en La Victoria, Pujilí, Cotopaxi. 15.955,37 m². Proyecto 100 % vendido y entregado. Plano de lotes, ficha histórica, amenidades y contacto para el próximo proyecto.',
      keywords:
        'residencial arkadia, la victoria pujilí, lotes pujilí, lotes cotopaxi, urbanización pujilí, arkadia blis corp, proyecto vendido, bienes raíces cotopaxi, ecuador',
      imagen: `${IMG}/og.jpg`,
    },
    // 0°56'17.7"S 78°41'21.7"W
    geo: { lat: -0.938249, lng: -78.689348 },
    coordenadas: '0°56\'17.7"S 78°41\'21.7"W',
    mapaQuery: '-0.938249,-78.689348',
    precioDesde: 37000,
    precioM2: 45,
    entradaDesde: 5000,
  },
}

export const SLUG_POR_DEFECTO = 'arkadia'

/** Normaliza un hostname o URL: minúsculas, sin protocolo, ruta, "www." ni puerto. */
export function normalizarHost(host: string | undefined | null): string {
  return (host ?? '')
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '')
    .replace(/:\d+$/, '')
    .replace(/^www\./, '')
}

/**
 * Devuelve el slug del proyecto para un hostname.
 * Cualquier host desconocido (incluido localhost) cae al proyecto por defecto.
 */
export function resolverSlug(hostname?: string | null): string {
  const host = normalizarHost(hostname)
  if (!host) return SLUG_POR_DEFECTO
  const proyecto = Object.values(PROYECTOS).find(
    (p) => normalizarHost(p.dominio) === host || normalizarHost(p.web) === host,
  )
  return proyecto?.slug ?? SLUG_POR_DEFECTO
}

export function obtenerProyecto(slug?: string | null): Proyecto {
  if (slug && PROYECTOS[slug]) return PROYECTOS[slug]
  return PROYECTOS[SLUG_POR_DEFECTO]!
}

/**
 * Slug activo al iniciar la app. Prioriza `VITE_PROYECTO` (fijado en el build)
 * y, si no existe, resuelve por hostname.
 */
export function resolverSlugActivo(): string {
  const desdeEnv = import.meta.env.VITE_PROYECTO as string | undefined
  if (desdeEnv && PROYECTOS[desdeEnv]) return desdeEnv
  if (typeof window !== 'undefined' && window.location?.hostname) {
    return resolverSlug(window.location.hostname)
  }
  return SLUG_POR_DEFECTO
}
