/**
 * Datos oficiales de Residencial Arkadia.
 *
 * Fuente única de verdad: 19 lotes (C1–C19) de 810,98 a 937,25 m², con una
 * suma de 15.955,37 m² y un promedio de 839,76 m². Precio histórico de
 * lanzamiento: desde USD 37.000, a USD 45 por m², con entrada desde USD 5.000
 * y crédito directo. El proyecto está vendido y entregado.
 *
 * Para sumar una foto a la galería, copia el archivo a `public/img/arkadia/`
 * (máx. 2000 px de ancho y 500 KB), agrega una entrada a `GALERIA` y, si
 * corresponde, marca su categoría. El visor y los textos alternativos se
 * actualizan solos.
 */

export const TOTAL_LOTES = 19
export const LOTES_VENDIDOS = 19
export const AREA_MINIMA = 810.98
export const AREA_MAXIMA = 937.25
export const AREA_TOTAL = 15955.37
export const AREA_PROMEDIO = 839.76
export const PRECIO_DESDE = 37000
export const PRECIO_M2 = 45
export const ENTRADA_DESDE = 5000
export const ESTADO_LOTE = 'Vendido' as const
export const ESTADO_PROYECTO = 'Vendido y entregado' as const

export interface LoteArkadia {
  numero: number
  /** Código del plano: C1 … C19. */
  codigo: string
  /** Superficie exacta del plano, en m². */
  area: number
  /** Precio histórico de lanzamiento, en USD ("desde"). */
  precioDesde: number
  estado: typeof ESTADO_LOTE
}

/** Superficies exactas del plano oficial, en el orden C1–C19. */
const AREAS: number[] = [
  813.72, 810.98, 813.93, 812.87, 815.8, 814.73, 815.65, 816.56, 824.28, 823.35, 937.25, 860.05,
  858.87, 857.69, 856.52, 855.34, 854.16, 852.99, 860.63,
]

export const LOTES: LoteArkadia[] = AREAS.map((area, indice) => ({
  numero: indice + 1,
  codigo: `C${indice + 1}`,
  area,
  precioDesde: PRECIO_DESDE,
  estado: ESTADO_LOTE,
}))

export const lotePorNumero = (numero: number): LoteArkadia =>
  LOTES.find((lote) => lote.numero === numero) ?? LOTES[0]!

export type RangoId = 'todos' | 'hasta-815' | '815-860' | 'mas-860'

export interface RangoSuperficie {
  id: RangoId
  nombre: string
  cantidad: number
  total: number
}

const DEFINICION_RANGOS: Array<{ id: RangoId; nombre: string; desde: number; hasta: number }> = [
  { id: 'todos', nombre: 'Todos', desde: 0, hasta: Number.POSITIVE_INFINITY },
  { id: 'hasta-815', nombre: 'Hasta 815 m²', desde: 0, hasta: 815 },
  { id: '815-860', nombre: '815 – 860 m²', desde: 815, hasta: 860 },
  { id: 'mas-860', nombre: 'Más de 860 m²', desde: 860, hasta: Number.POSITIVE_INFINITY },
]

export function enRango(area: number, rango: RangoId): boolean {
  const definicion = DEFINICION_RANGOS.find((item) => item.id === rango)!
  return area > definicion.desde && area <= definicion.hasta
}

export const RANGOS: RangoSuperficie[] = DEFINICION_RANGOS.map((definicion) => {
  const lotes = LOTES.filter((lote) => enRango(lote.area, definicion.id))
  return {
    id: definicion.id,
    nombre: definicion.nombre,
    cantidad: lotes.length,
    total: Math.round(lotes.reduce((suma, lote) => suma + lote.area, 0) * 100) / 100,
  }
})

export interface PuntoPlano {
  x: number
  y: number
}

/**
 * Posición de cada hotspot, en porcentaje del ancho y alto del plano oficial.
 * Se ubicó sobre el lote, por encima del número y la superficie impresos, para
 * no tapar la lectura del plano.
 */
export const PUNTOS_PLANO: Record<number, PuntoPlano> = {
  1: { x: 80.95, y: 69.1 },
  2: { x: 73.33, y: 69.5 },
  3: { x: 65.7, y: 70.0 },
  4: { x: 58.08, y: 70.4 },
  5: { x: 50.46, y: 70.8 },
  6: { x: 42.84, y: 71.2 },
  7: { x: 35.21, y: 71.6 },
  8: { x: 27.59, y: 72.1 },
  9: { x: 19.97, y: 72.5 },
  10: { x: 12.35, y: 72.9 },
  11: { x: 73.36, y: 23.6 },
  12: { x: 65.73, y: 25.0 },
  13: { x: 58.1, y: 26.3 },
  14: { x: 50.48, y: 27.6 },
  15: { x: 42.85, y: 28.9 },
  16: { x: 35.22, y: 30.2 },
  17: { x: 27.6, y: 31.6 },
  18: { x: 19.97, y: 32.9 },
  19: { x: 12.35, y: 34.2 },
}

export interface PlanoArkadia {
  id: 'lotes'
  nombre: string
  descripcion: string
  src: string
  ancho: number
  alto: number
  alt: string
  puntos: Record<number, PuntoPlano>
}

export const PLANO: PlanoArkadia = {
  id: 'lotes',
  nombre: 'Plano oficial de 19 lotes',
  descripcion:
    'Plano oficial sobre el aéreo del terreno: C19 a C11 en la fila superior y C10 a C1 en la inferior, con la vía de acceso en amarillo.',
  src: '/img/arkadia/plano-lotes.jpg',
  ancho: 2000,
  alto: 936,
  alt: 'Plano oficial de Residencial Arkadia con los 19 lotes C1 a C19, sus superficies y la vía de acceso',
  puntos: PUNTOS_PLANO,
}

export interface Amenidad {
  icono: 'parques' | 'jardines' | 'vias' | 'juegos' | 'bordillos' | 'canchas' | 'seguridad'
  titulo: string
  texto: string
  imagen: string
  alt: string
  /** object-position para recortar la imagen dentro de la tarjeta. */
  posicion?: string
  /** Clases de la tarjeta dentro del bento. */
  clase?: string
}

export const AMENIDADES: Amenidad[] = [
  {
    icono: 'parques',
    titulo: 'Parques',
    texto:
      'Un parque central con pérgola, caminos y arbolado: el punto de encuentro del residencial.',
    imagen: '/img/arkadia/amenidad-8.jpg',
    alt: 'Render aéreo del parque central con pérgola de Residencial Arkadia',
    clase: 'lg:col-span-2 lg:row-span-2',
  },
  {
    icono: 'canchas',
    titulo: 'Canchas',
    texto: 'Una cancha deportiva para el juego y la vida activa de la comunidad.',
    imagen: '/img/arkadia/canchas.jpg',
    alt: 'Render aéreo de la cancha deportiva y el área de juegos de Residencial Arkadia',
    clase: 'lg:col-span-2',
  },
  {
    icono: 'jardines',
    titulo: 'Jardines',
    texto: 'Jardines y arbolado que acompañan cada vía del proyecto.',
    imagen: '/img/arkadia/amenidad-6.jpg',
    alt: 'Render de una vía de Residencial Arkadia con jardines laterales',
    clase: '',
  },
  {
    icono: 'vias',
    titulo: 'Vías amplias',
    texto: 'Calles de amplio perfil, con aceras y espacio para el tránsito peatonal.',
    imagen: '/img/arkadia/amenidad-1.jpg',
    alt: 'Render de una vía amplia con aceras de Residencial Arkadia',
    clase: '',
  },
  {
    icono: 'juegos',
    titulo: 'Juegos infantiles',
    texto: 'Un área de juegos dentro del parque, pensada para los más chicos.',
    imagen: '/img/arkadia/juegos.jpg',
    alt: 'Render de los juegos infantiles del parque de Residencial Arkadia',
    clase: '',
  },
  {
    icono: 'bordillos',
    titulo: 'Bordillos',
    texto: 'Bordillos y acabados que ordenan la vía y protegen las áreas verdes.',
    imagen: '/img/arkadia/amenidad-4.jpg',
    alt: 'Render de una calle con bordillos y alumbrado de Residencial Arkadia',
    clase: '',
  },
  {
    icono: 'seguridad',
    titulo: 'Seguridad',
    texto: 'Accesos claros y un residencial cerrado, pensado para vivir con tranquilidad.',
    imagen: '/img/arkadia/amenidad-5.jpg',
    alt: 'Render aéreo del acceso y la vía principal de Residencial Arkadia',
    clase: 'lg:col-span-2',
  },
]

export interface ServicioArkadia {
  icono: 'agua' | 'energia' | 'telecom'
  entidad: string
  titulo: string
  texto: string
}

export const SERVICIOS: ServicioArkadia[] = [
  {
    icono: 'agua',
    entidad: 'Agua y alcantarillado',
    titulo: 'Agua potable y alcantarillado',
    texto:
      'El proyecto se entregó con su red de agua potable y alcantarillado resuelta para los 19 lotes.',
  },
  {
    icono: 'energia',
    entidad: 'ELEPCO',
    titulo: 'Energía eléctrica',
    texto:
      'Acometida eléctrica y alumbrado de las vías internas, gestionados con la Empresa Eléctrica Provincial Cotopaxi.',
  },
  {
    icono: 'telecom',
    entidad: 'CNT',
    titulo: 'Telecomunicaciones',
    texto:
      'Infraestructura de telecomunicaciones de CNT disponible para el sector y para las viviendas del residencial.',
  },
]

export interface DatoLanzamiento {
  etiqueta: string
  valor: string
}

/** Ficha histórica de lanzamiento (archivo del proyecto, no oferta vigente). */
export const LANZAMIENTO: DatoLanzamiento[] = [
  { etiqueta: 'Precio histórico', valor: 'Desde $37.000' },
  { etiqueta: 'Precio por m²', valor: '$45 / m²' },
  { etiqueta: 'Entrada', valor: 'Desde $5.000' },
  { etiqueta: 'Financiamiento', valor: 'Crédito directo' },
  { etiqueta: 'Entrega', valor: 'Escritura inmediata / independiente' },
  { etiqueta: 'Estado final', valor: 'Vendido y entregado' },
]

export type CategoriaGaleria = 'aereos' | 'terreno' | 'obra' | 'renders' | 'amenidades'

export interface FotoArkadia {
  src: string
  categoria: CategoriaGaleria
  titulo: string
  descripcion: string
  alt: string
  /** object-position para recortar la imagen dentro de la tarjeta. */
  posicion?: string
  /** Clases de la tarjeta en la grilla (para las piezas destacadas). */
  clase?: string
}

/**
 * Galería del proyecto: el terreno real, los aéreos, los renders y las
 * amenidades del archivo. Está preparada para crecer: agrega una entrada y la
 * grilla, el filtro y el visor se actualizan solos.
 */
export const GALERIA: FotoArkadia[] = [
  {
    src: '/img/arkadia/aereo-01.jpg',
    categoria: 'aereos',
    titulo: 'El terreno desde el aire',
    descripcion:
      'Aéreo real del predio en La Victoria: el loteo, la vía de acceso y el entorno de Pujilí.',
    alt: 'Vista aérea real del terreno de Residencial Arkadia en La Victoria, Pujilí',
    clase: 'sm:col-span-2',
  },
  {
    src: '/img/arkadia/aereo-03.jpg',
    categoria: 'aereos',
    titulo: 'Loteo y vías',
    descripcion: 'La lectura aérea del terreno con la vía La Maná – Pujilí al fondo.',
    alt: 'Aéreo del loteo y las vías del entorno de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/aereo-04.jpg',
    categoria: 'aereos',
    titulo: 'Entorno del proyecto',
    descripcion: 'El paisaje rural de La Victoria, entre cultivos, invernaderos y eucaliptos.',
    alt: 'Aéreo del entorno rural de La Victoria, Pujilí',
  },
  {
    src: '/img/arkadia/terreno-aereo-2.jpg',
    categoria: 'aereos',
    titulo: 'Aéreo del predio · 02',
    descripcion: 'Otra vista del terreno del proyecto desde el dron.',
    alt: 'Segunda vista aérea del terreno de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/terreno-aereo-3.jpg',
    categoria: 'aereos',
    titulo: 'Aéreo del predio · 03',
    descripcion: 'El límite del predio y el camino de acceso vistos desde el aire.',
    alt: 'Tercera vista aérea del terreno de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/terreno-pinos.jpg',
    categoria: 'terreno',
    titulo: 'La hilera de pinos',
    descripcion: 'El terreno real, con la hilera de eucaliptos que acompaña el lindero del proyecto.',
    alt: 'Foto real del terreno de Residencial Arkadia con la hilera de pinos',
    clase: 'sm:col-span-2',
  },
  {
    src: '/img/arkadia/terreno-duotono.jpg',
    categoria: 'terreno',
    titulo: 'Terreno en duotono',
    descripcion: 'La misma vista del terreno tratada en el morado de la marca.',
    alt: 'Foto del terreno de Residencial Arkadia con tratamiento duotono morado',
  },
  {
    src: '/img/arkadia/obra-1.jpg',
    categoria: 'obra',
    titulo: 'Trabajos en el terreno',
    descripcion: 'Maquinaria y movimientos de tierra durante la preparación del predio.',
    alt: 'Retroexcavadora trabajando en el terreno de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/obra-4.jpg',
    categoria: 'obra',
    titulo: 'Camino de acceso',
    descripcion: 'El camino de acceso y la maquinaria que acompañó la habilitación del terreno.',
    alt: 'Maquinaria sobre el camino de acceso del proyecto Residencial Arkadia',
  },
  {
    src: '/img/arkadia/render-1.jpg',
    categoria: 'renders',
    titulo: 'Calle y viviendas',
    descripcion: 'Render de una calle del residencial, con viviendas, aceras y jardines.',
    alt: 'Render de una calle con viviendas de Residencial Arkadia',
    clase: 'sm:col-span-2',
  },
  {
    src: '/img/arkadia/render-2.jpg',
    categoria: 'renders',
    titulo: 'Acceso al residencial',
    descripcion: 'La llegada al proyecto, con el perfil de las viviendas y el arbolado.',
    alt: 'Render del acceso a Residencial Arkadia',
  },
  {
    src: '/img/arkadia/render-3.jpg',
    categoria: 'renders',
    titulo: 'Viviendas y paisajismo',
    descripcion: 'Una perspectiva de las viviendas y los jardines del render oficial.',
    alt: 'Render de viviendas y jardines de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/render-4.jpg',
    categoria: 'renders',
    titulo: 'Vías internas',
    descripcion: 'El trazado de las calles y la relación de las casas con el espacio público.',
    alt: 'Render de las vías internas de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/render-5.jpg',
    categoria: 'renders',
    titulo: 'Perspectiva de calle',
    descripcion: 'Una calle arbolada del residencial, con alumbrado y aceras.',
    alt: 'Render de una calle arbolada de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/amenidad-1.jpg',
    categoria: 'amenidades',
    titulo: 'Vía principal',
    descripcion: 'Render de la vía principal, con aceras, alumbrado y jardines.',
    alt: 'Render de la vía principal de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/amenidad-2.jpg',
    categoria: 'amenidades',
    titulo: 'Calle arbolada',
    descripcion: 'Una calle del residencial con arbolado y espacio peatonal.',
    alt: 'Render de una calle arbolada de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/amenidad-3.jpg',
    categoria: 'amenidades',
    titulo: 'Alumbrado y aceras',
    descripcion: 'El perfil de la calle con alumbrado, aceras y bordillos.',
    alt: 'Render de una calle con alumbrado y aceras de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/amenidad-4.jpg',
    categoria: 'amenidades',
    titulo: 'Bordillos y jardinería',
    descripcion: 'El detalle de los bordillos y la jardinería lateral de las vías.',
    alt: 'Render de bordillos y jardinería de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/amenidad-5.jpg',
    categoria: 'amenidades',
    titulo: 'Acceso y rotonda',
    descripcion: 'Vista aérea del acceso, la rotonda y el parque del proyecto.',
    alt: 'Render aéreo del acceso y la rotonda de Residencial Arkadia',
    clase: 'sm:col-span-2',
  },
  {
    src: '/img/arkadia/amenidad-6.jpg',
    categoria: 'amenidades',
    titulo: 'Jardines del acceso',
    descripcion: 'La calle de ingreso con sus jardines y áreas verdes.',
    alt: 'Render de los jardines del acceso de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/juegos.jpg',
    categoria: 'amenidades',
    titulo: 'Juegos infantiles',
    descripcion: 'El área de juegos infantiles del parque, con sus columpios y caminos.',
    alt: 'Render de los juegos infantiles de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/amenidad-8.jpg',
    categoria: 'amenidades',
    titulo: 'Parque central',
    descripcion: 'El parque con la pérgola, los caminos y el arbolado del residencial.',
    alt: 'Render aéreo del parque central de Residencial Arkadia',
  },
  {
    src: '/img/arkadia/canchas.jpg',
    categoria: 'amenidades',
    titulo: 'Cancha deportiva',
    descripcion: 'La cancha del residencial vista desde el aire, junto al área de juegos.',
    alt: 'Render aéreo de la cancha deportiva de Residencial Arkadia',
    clase: 'sm:col-span-2',
  },
]

export const CATEGORIAS: Array<{ id: CategoriaGaleria | 'todas'; nombre: string }> = [
  { id: 'todas', nombre: 'Todo el archivo' },
  { id: 'aereos', nombre: 'Aéreos' },
  { id: 'terreno', nombre: 'Terreno' },
  { id: 'obra', nombre: 'Obra' },
  { id: 'renders', nombre: 'Renders' },
  { id: 'amenidades', nombre: 'Amenidades' },
]

export const DESARROLLADOR = {
  nombre: 'Blis Corp',
  rol: 'Desarrollador del proyecto',
  desde: 'Desde 2017',
  texto:
    'Blis Corp es la desarrolladora inmobiliaria del proyecto. Acompañó Arkadia desde la habilitación del terreno hasta la entrega de los 19 lotes, con el respaldo de su equipo comercial y técnico.',
  firma: 'Kevin Valdez · CEO',
  logo: '/img/arkadia/logo-monograma.png',
} as const
