import { PROYECTOS } from '~/config/proyectos'

const proyecto = PROYECTOS.arkadia!

/**
 * Datos de contacto y marca que consumen todos los componentes.
 *
 * Es un objeto plano: la instancia es de un solo proyecto (Residencial Arkadia)
 * y no hay override remoto, así que no hace falta resolver getters en cada render.
 */
export const sitio = {
  slug: proyecto.slug,
  nombre: proyecto.nombre,
  eslogan: proyecto.eslogan,
  host: proyecto.dominio,
  dominio: proyecto.web,
  titulo: proyecto.titulo,
  descripcion: proyecto.descripcion,
  ubicacion: proyecto.ubicacion,
  ubicacionCorta: proyecto.ubicacionCorta,
  barrio: proyecto.barrio,
  entrada: proyecto.entrada,
  whatsapp: proyecto.whatsapp,
  whatsappMostrar: proyecto.whatsappMostrar,
  telefonos: proyecto.telefonos,
  telefonoMostrar: proyecto.telefonos[0]!.mostrar,
  telefonoMostrarAlt: proyecto.telefonos[1]!.mostrar,
  web: proyecto.web,
  estatus: proyecto.estatus,
  colores: proyecto.colores,
  geo: proyecto.geo,
  coordenadas: proyecto.coordenadas,
  mapaQuery: proyecto.mapaQuery,
  videoYoutube: proyecto.videoYoutube,
  precioDesde: proyecto.precioDesde,
  precioM2: proyecto.precioM2,
  entradaDesde: proyecto.entradaDesde,
} as const

export function urlWhatsapp(mensaje: string, numero: string = sitio.whatsapp): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
}

export function mensajeInfo(nombre?: string): string {
  return [
    'Hola 👋, quiero información sobre el próximo proyecto de Residencial Arkadia.',
    nombre ? `Soy ${nombre}.` : '',
  ]
    .filter(Boolean)
    .join(' ')
}
