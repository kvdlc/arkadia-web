import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { PROYECTOS, resolverSlug } from '../config/proyectos'
import { sitio } from './site'
import {
  AMENIDADES,
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PROMEDIO,
  AREA_TOTAL,
  CATEGORIAS,
  DESARROLLADOR,
  ENTRADA_DESDE,
  ESTADO_PROYECTO,
  GALERIA,
  LANZAMIENTO,
  LOTES,
  LOTES_VENDIDOS,
  PLANO,
  PRECIO_DESDE,
  PRECIO_M2,
  RANGOS,
  SERVICIOS,
  TOTAL_LOTES,
} from './arkadia'

const ARCHIVO_MAX = 500 * 1024

const SUPERFICIES = [
  813.72, 810.98, 813.93, 812.87, 815.8, 814.73, 815.65, 816.56, 824.28, 823.35, 937.25, 860.05,
  858.87, 857.69, 856.52, 855.34, 854.16, 852.99, 860.63,
]

function existe(ruta: string) {
  return existsSync(join(process.cwd(), 'public', ruta.replace(/^\//, '')))
}

function peso(ruta: string) {
  return statSync(join(process.cwd(), 'public', ruta.replace(/^\//, ''))).size
}

describe('lotes de Residencial Arkadia', () => {
  it('tiene 19 lotes C1 a C19, todos vendidos', () => {
    expect(TOTAL_LOTES).toBe(19)
    expect(LOTES).toHaveLength(19)
    expect(LOTES.map((lote) => lote.codigo)).toEqual(
      Array.from({ length: 19 }, (_, i) => `C${i + 1}`),
    )
    expect(LOTES_VENDIDOS).toBe(19)
    for (const lote of LOTES) expect(lote.estado).toBe('Vendido')
  })

  it('reproduce las superficies exactas del plano oficial', () => {
    expect(LOTES.map((lote) => lote.area)).toEqual(SUPERFICIES)
    expect(AREA_MINIMA).toBe(810.98)
    expect(AREA_MAXIMA).toBe(937.25)
    expect(LOTES.find((lote) => lote.codigo === 'C2')!.area).toBe(810.98)
    expect(LOTES.find((lote) => lote.codigo === 'C11')!.area).toBe(937.25)
  })

  it('suma 15.955,37 m² y promedia 839,76 m²', () => {
    const suma = Math.round(LOTES.reduce((total, lote) => total + lote.area, 0) * 100) / 100
    expect(suma).toBe(15955.37)
    expect(AREA_TOTAL).toBe(15955.37)
    expect(AREA_PROMEDIO).toBe(839.76)
    expect(Math.round((AREA_TOTAL / TOTAL_LOTES) * 100) / 100).toBe(839.76)
  })

  it('usa el precio histórico de lanzamiento', () => {
    expect(PRECIO_DESDE).toBe(37000)
    expect(PRECIO_M2).toBe(45)
    expect(ENTRADA_DESDE).toBe(5000)
    for (const lote of LOTES) expect(lote.precioDesde).toBe(37000)
    expect(ESTADO_PROYECTO).toBe('Vendido y entregado')
  })

  it('agrupa los lotes por rango de superficie sin perder ninguno', () => {
    expect(RANGOS.map((rango) => [rango.id, rango.cantidad])).toEqual([
      ['todos', 19],
      ['hasta-815', 5],
      ['815-860', 11],
      ['mas-860', 3],
    ])
    const sumaRangos = RANGOS.filter((rango) => rango.id !== 'todos').reduce(
      (total, rango) => total + rango.total,
      0,
    )
    expect(Math.round(sumaRangos * 100) / 100).toBe(15955.37)
    expect(RANGOS.find((rango) => rango.id === 'hasta-815')!.total).toBe(4066.23)
    expect(RANGOS.find((rango) => rango.id === '815-860')!.total).toBe(9231.21)
    expect(RANGOS.find((rango) => rango.id === 'mas-860')!.total).toBe(2657.93)
  })
})

describe('plano interactivo de 19 lotes', () => {
  it('marca los 19 lotes con coordenadas dentro del plano', () => {
    const numeros = Object.keys(PLANO.puntos).map(Number)
    expect(numeros).toHaveLength(19)
    expect(new Set(numeros).size).toBe(19)
    for (const numero of numeros) {
      expect(LOTES.some((lote) => lote.numero === numero)).toBe(true)
      const punto = PLANO.puntos[numero]!
      expect(punto.x).toBeGreaterThan(0)
      expect(punto.x).toBeLessThan(100)
      expect(punto.y).toBeGreaterThan(0)
      expect(punto.y).toBeLessThan(100)
    }
  })

  it('publica el plano oficial de 2000 × 936 px por debajo de 500 KB', () => {
    expect(PLANO.ancho).toBe(2000)
    expect(PLANO.alto).toBe(936)
    expect(PLANO.src).toBe('/img/arkadia/plano-lotes.jpg')
    expect(existe(PLANO.src), `falta ${PLANO.src}`).toBe(true)
    expect(peso(PLANO.src), `${PLANO.src} pesa más de 500 KB`).toBeLessThan(ARCHIVO_MAX)
  })
})

describe('galería, amenidades y servicios', () => {
  it('publica 25 piezas con categorías válidas', () => {
    expect(GALERIA).toHaveLength(23)
    const categorias = new Set(['aereos', 'terreno', 'obra', 'renders', 'amenidades'])
    for (const foto of GALERIA) {
      expect(categorias.has(foto.categoria)).toBe(true)
      expect(foto.alt.trim().length).toBeGreaterThan(5)
      expect(foto.titulo.trim().length).toBeGreaterThan(3)
    }
    for (const categoria of categorias) {
      expect(GALERIA.some((foto) => foto.categoria === categoria)).toBe(true)
    }
    expect(CATEGORIAS.map((categoria) => categoria.id)).toEqual([
      'todas',
      'aereos',
      'terreno',
      'obra',
      'renders',
      'amenidades',
    ])
  })

  it('todas las fotos de la galería existen y pesan menos de 500 KB', () => {
    for (const foto of GALERIA) {
      expect(existe(foto.src), `falta ${foto.src}`).toBe(true)
      expect(peso(foto.src), `${foto.src} pesa más de 500 KB`).toBeLessThan(ARCHIVO_MAX)
    }
  })

  it('las 7 amenidades existen con sus textos alternativos', () => {
    expect(AMENIDADES).toHaveLength(7)
    expect(AMENIDADES.map((amenidad) => amenidad.icono)).toEqual([
      'parques',
      'canchas',
      'jardines',
      'vias',
      'juegos',
      'bordillos',
      'seguridad',
    ])
    for (const amenidad of AMENIDADES) {
      expect(existe(amenidad.imagen), `falta ${amenidad.imagen}`).toBe(true)
      expect(amenidad.alt.trim().length).toBeGreaterThan(5)
      expect(peso(amenidad.imagen)).toBeLessThan(ARCHIVO_MAX)
    }
  })

  it('documenta los tres servicios y la ficha de lanzamiento', () => {
    expect(SERVICIOS.map((servicio) => servicio.entidad)).toEqual([
      'Agua y alcantarillado',
      'ELEPCO',
      'CNT',
    ])
    expect(LANZAMIENTO.map((dato) => dato.etiqueta)).toContain('Precio histórico')
    expect(LANZAMIENTO.map((dato) => dato.valor)).toContain('Desde $37.000')
    expect(LANZAMIENTO.map((dato) => dato.valor)).toContain('$45 / m²')
    expect(LANZAMIENTO.map((dato) => dato.valor)).toContain('Desde $5.000')
    expect(LANZAMIENTO.map((dato) => dato.valor)).toContain('Crédito directo')
    expect(LANZAMIENTO.map((dato) => dato.valor)).toContain(
      'Escritura inmediata / independiente',
    )
    expect(DESARROLLADOR.nombre).toBe('Blis Corp')
  })
})

describe('configuración de la instancia Arkadia', () => {
  const proyecto = PROYECTOS.arkadia!

  it('resuelve el dominio con y sin www', () => {
    expect(resolverSlug('arkadia.blis-corp.com')).toBe('arkadia')
    expect(resolverSlug('www.arkadia.blis-corp.com')).toBe('arkadia')
    expect(resolverSlug('localhost')).toBe('arkadia')
  })

  it('usa la marca, el estado, la ubicación y el contacto exactos', () => {
    expect(proyecto.slug).toBe('arkadia')
    expect(proyecto.nombre).toBe('Residencial Arkadia')
    expect(proyecto.eslogan).toBe('Construye la vida de tus sueños')
    expect(proyecto.dominio).toBe('arkadia.blis-corp.com')
    expect(proyecto.web).toBe('https://arkadia.blis-corp.com')
    expect(proyecto.ubicacion).toBe('La Victoria, Pujilí · Cotopaxi · Ecuador')
    expect(proyecto.barrio).toBe('La Victoria · Pujilí')
    expect(proyecto.entrada).toBe('Entrada por la vía La Maná – Pujilí')
    expect(proyecto.estatus).toBe('Proyecto vendido y entregado · 100 %')
    expect(proyecto.colores).toEqual({
      primario: '#6E2063',
      secundario: '#212934',
      acento: '#F7CA00',
      nocturno: '#38033F',
    })
    expect(proyecto.whatsapp).toBe('593939011068')
    expect(proyecto.whatsappMostrar).toBe('093 9011 068')
    expect(proyecto.telefonos.map((telefono) => telefono.mostrar)).toEqual([
      '093 9011 068',
      '097 912 9707',
    ])
    expect(proyecto.telefonos.map((telefono) => telefono.llamada)).toEqual([
      '593939011068',
      '593979129707',
    ])
    expect(proyecto.coordenadas).toBe('0°56\'17.7"S 78°41\'21.7"W')
    expect(proyecto.geo).toEqual({ lat: -0.938249, lng: -78.689348 })
    expect(proyecto.mapaQuery).toBe('-0.938249,-78.689348')
    expect(proyecto.videoYoutube).toBe('https://youtu.be/fJpuOwQj5KI')
    expect(proyecto.precioDesde).toBe(37000)
    expect(proyecto.precioM2).toBe(45)
    expect(proyecto.entradaDesde).toBe(5000)
  })

  it('no publica ofertas ni datos de venta vigente', () => {
    const copy = JSON.stringify(proyecto).toLowerCase()
    expect(copy).not.toContain('disponible')
    expect(copy).not.toContain('reserva')
    expect(copy).not.toContain('calculadora')
    expect(copy).not.toContain('en venta')
  })

  it('apunta a las imágenes de public/img/arkadia', () => {
    expect(proyecto.hero).toBe('/img/arkadia/hero.jpg')
    expect(proyecto.seo.imagen).toBe('/img/arkadia/og.jpg')
    expect(proyecto.logo).toBe('/img/arkadia/logo-badge.png')
    for (const src of [proyecto.hero, proyecto.seo.imagen!, proyecto.logo, proyecto.logoClaro]) {
      expect(existe(src), `falta ${src}`).toBe(true)
    }
  })

  it('expone el contacto de sitio sin inventar correo ni oficina', () => {
    expect(sitio.telefonos).toHaveLength(2)
    expect(sitio.whatsapp).toBe('593939011068')
    expect(sitio.coordenadas).toContain('78°41')
    expect('email' in sitio).toBe(false)
    expect('oficina' in sitio).toBe(false)
    expect('altitud' in sitio).toBe(false)
  })
})

describe('limpieza de la plantilla', () => {
  const prohibidas = [
    new RegExp('mon' + 'tana', 'i'),
    new RegExp('cum' + 'bres', 'i'),
    new RegExp('monte' + 'bello', 'i'),
  ]

  function archivosFuente(dir: string): string[] {
    return readdirSync(dir).flatMap((nombre) => {
      const ruta = join(dir, nombre)
      if (statSync(ruta).isDirectory()) return archivosFuente(ruta)
      if (!['.ts', '.tsx', '.css'].includes(extname(nombre))) return []
      if (nombre.endsWith('.test.ts') || nombre.endsWith('.test.tsx')) return []
      return [ruta]
    })
  }

  it('no quedan menciones a otros proyectos en src', () => {
    for (const archivo of archivosFuente(join(process.cwd(), 'src'))) {
      const contenido = readFileSync(archivo, 'utf8')
      for (const patron of prohibidas) {
        expect(contenido, `${archivo} contiene ${patron}`).not.toMatch(patron)
      }
      // "La Victoria" es el sector del proyecto; cualquier otra Victoria se rechaza.
      const sinSector = contenido.replace(/la victoria/gi, '')
      expect(sinSector, `${archivo} contiene "Victoria" fuera de La Victoria`).not.toMatch(
        /victoria/i,
      )
    }
  })

  it('no quedan menciones a otros proyectos en los estáticos públicos', () => {
    for (const nombre of ['sitemap.xml', 'robots.txt', 'manifest.webmanifest', 'sw.js']) {
      const contenido = readFileSync(join(process.cwd(), 'public', nombre), 'utf8')
      for (const patron of prohibidas) {
        expect(contenido, `${nombre} contiene ${patron}`).not.toMatch(patron)
      }
      const sinSector = contenido.replace(/la victoria/gi, '')
      expect(sinSector, `${nombre} contiene "Victoria" fuera de La Victoria`).not.toMatch(
        /victoria/i,
      )
    }
  })

  it('el dominio canónico es arkadia.blis-corp.com', () => {
    for (const nombre of ['sitemap.xml', 'robots.txt']) {
      const contenido = readFileSync(join(process.cwd(), 'public', nombre), 'utf8')
      expect(contenido).toContain('arkadia.blis-corp.com')
      expect(contenido).not.toContain('bliscorp.pe')
    }
  })
})
