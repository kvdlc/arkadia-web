import { ArrowRight, KeyRound, MapPin, Quote, Ruler, Trees } from 'lucide-react'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PROMEDIO,
  AREA_TOTAL,
  LANZAMIENTO,
  PRECIO_DESDE,
  TOTAL_LOTES,
} from '~/data/arkadia'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import {
  ContornoTopografico,
  DatoArchivo,
  EncabezadoSeccion,
  ListaChecks,
} from '~/components/arkadia/comunes'

const PILARES = [
  {
    icono: Ruler,
    titulo: 'Lotes amplios',
    texto: `De ${formatoM2(AREA_MINIMA)} a ${formatoM2(AREA_MAXIMA)} m², con un promedio de ${formatoM2(AREA_PROMEDIO)} m² por lote.`,
  },
  {
    icono: Trees,
    titulo: 'Un entorno de campo',
    texto:
      'La Victoria conserva el paisaje rural de Pujilí: cultivos, invernaderos y la hilera de eucaliptos del lindero.',
  },
  {
    icono: KeyRound,
    titulo: 'Un proyecto cerrado',
    texto:
      'Los 19 lotes se vendieron y se entregaron con escritura inmediata e independiente. Hoy la web es archivo.',
  },
]

/**
 * El proyecto: la ficha técnica, el terreno real y la ficha de lanzamiento.
 * No vende lotes: cuenta lo que se construyó y cómo se cerró.
 */
export function ProyectoArkadia() {
  return (
    <section
      id="proyecto"
      className="relative scroll-mt-24 overflow-hidden bg-arkadia-papel py-20 sm:py-28"
    >
      <ContornoTopografico className="opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <EncabezadoSeccion
              numero="01"
              antetitulo="El proyecto"
              titulo={
                <>
                  Diecinueve lotes amplios,
                  <br className="hidden sm:block" /> una comunidad entregada.
                </>
              }
              texto="Residencial Arkadia se desarrolló en La Victoria, Pujilí, provincia de Cotopaxi. Diecinueve lotes sobre un terreno con acceso por la vía La Maná – Pujilí, con los servicios y el espacio común resueltos."
            />

            <div className="mt-7">
              <ListaChecks
                items={[
                  `${TOTAL_LOTES} lotes: C1 a C19, de ${formatoM2(AREA_MINIMA)} a ${formatoM2(AREA_MAXIMA)} m²`,
                  `${formatoM2(AREA_TOTAL)} m² de superficie de lotes y ${formatoM2(AREA_PROMEDIO)} m² de promedio`,
                  'Parques, jardines, vías amplias, juegos infantiles, bordillos, canchas y seguridad',
                  'Agua y alcantarillado, energía eléctrica (ELEPCO) y telecomunicaciones (CNT)',
                  'Proyecto vendido y entregado: los 19 lotes tienen propietario',
                ]}
              />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="morado" size="lg" className="group">
                <a href="#plano">
                  Ver el plano de lotes
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button asChild variant="contorno" size="lg">
                <a href="#galeria">Explorar la galería</a>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-arkadia-linea pt-7">
              <DatoArchivo valor={String(TOTAL_LOTES)} etiqueta="lotes" />
              <DatoArchivo valor={formatoM2(AREA_TOTAL)} etiqueta="m² de lotes" />
              <DatoArchivo valor={formatoM2(AREA_PROMEDIO)} etiqueta="m² promedio" />
              <DatoArchivo valor="100 %" etiqueta="entregado" />
            </div>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="relative">
              <div className="grid grid-cols-2 gap-3">
                <figure className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[1.4rem] bg-arkadia-profundo">
                  <img
                    src="/img/arkadia/aereo-01.jpg"
                    alt="Aéreo real del terreno de Residencial Arkadia en La Victoria, Pujilí"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-arkadia-profundo/90 via-arkadia-profundo/5 to-transparent"
                  />
                  <figcaption className="absolute inset-x-4 bottom-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-arkadia-oro">
                      Aéreo real
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                      El terreno y la vía de acceso, desde el aire
                    </p>
                  </figcaption>
                </figure>

                <figure className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-arkadia-profundo">
                  <img
                    src="/img/arkadia/terreno-pinos.jpg"
                    alt="Foto real del terreno de Residencial Arkadia con la hilera de pinos"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-arkadia-profundo/85 via-transparent to-transparent"
                  />
                  <figcaption className="absolute inset-x-3 bottom-3">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/70">
                      Foto real
                    </p>
                    <p className="mt-1 font-display text-xs font-bold text-white">
                      La hilera de pinos
                    </p>
                  </figcaption>
                </figure>

                <figure className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-arkadia-profundo">
                  <img
                    src="/img/arkadia/terreno-duotono.jpg"
                    alt="Terreno de Residencial Arkadia en duotono morado"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-arkadia-profundo/80 via-transparent to-transparent"
                  />
                  <figcaption className="absolute inset-x-3 bottom-3">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/70">
                      Archivo de marca
                    </p>
                    <p className="mt-1 font-display text-xs font-bold text-white">
                      El terreno en duotono
                    </p>
                  </figcaption>
                </figure>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-lg bg-arkadia-linea">
                <div className="bg-arkadia-hueso px-3 py-3 text-center">
                  <p className="font-display text-lg font-extrabold leading-none text-arkadia-noche">
                    811
                    <span className="ml-1 text-[10px] font-bold text-arkadia-morado">m²</span>
                  </p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/55">
                    lote mínimo
                  </p>
                </div>
                <div className="bg-arkadia-hueso px-3 py-3 text-center">
                  <p className="font-display text-lg font-extrabold leading-none text-arkadia-noche">
                    937
                    <span className="ml-1 text-[10px] font-bold text-arkadia-morado">m²</span>
                  </p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/55">
                    lote máximo
                  </p>
                </div>
                <div className="bg-arkadia-hueso px-3 py-3 text-center">
                  <p className="font-display text-base font-extrabold leading-none text-arkadia-noche sm:text-lg">
                    {formatoM2(AREA_PROMEDIO)}
                    <span className="ml-1 text-[10px] font-bold text-arkadia-morado">m²</span>
                  </p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/55">
                    promedio
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Cita de marca */}
        <Reveal className="mt-16">
          <figure className="relative overflow-hidden rounded-[1.6rem] border border-arkadia-morado/15 bg-arkadia-hueso p-6 sm:p-10">
            <Quote className="absolute right-6 top-6 size-14 text-arkadia-morado/10" aria-hidden="true" />
            <blockquote className="max-w-4xl">
              <p className="font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-arkadia-noche sm:text-2xl">
                “En Arkadia creemos que un hogar no se define por sus paredes o su tamaño, sino por
                la sensación de comodidad y paz que te brinda.”
              </p>
              <figcaption className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-arkadia-morado">
                Texto de marca · Residencial Arkadia
              </figcaption>
            </blockquote>
          </figure>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {PILARES.map((pilar, indice) => (
            <Reveal key={pilar.titulo} delay={indice * 0.08}>
              <div className="group h-full border-t-2 border-arkadia-morado/25 pt-5 transition-colors duration-300 hover:border-arkadia-oro">
                <pilar.icono className="size-5 text-arkadia-morado" />
                <h3 className="mt-3 font-display text-base font-bold text-arkadia-noche">
                  {pilar.titulo}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-arkadia-texto/80">
                  {pilar.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Ficha de lanzamiento */}
        <div className="mt-14 overflow-hidden rounded-[1.5rem] bg-arkadia-profundo text-white">
          <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-arkadia-oro">
                Ficha de lanzamiento
              </p>
              <p className="mt-3 max-w-xl font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl">
                Precios históricos, no una oferta vigente.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">
                Los 19 lotes se vendieron. La web conserva las condiciones con las que se lanzó el
                proyecto: desde {formatoMoneda(PRECIO_DESDE)}, con financiamiento directo y
                escritura inmediata.
              </p>
              <a
                href="#ficha"
                className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-arkadia-oro transition-colors hover:text-white"
              >
                Ver la ficha histórica completa
                <ArrowRight className="size-3.5" />
              </a>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-3">
              {LANZAMIENTO.map((dato) => (
                <div key={dato.etiqueta} className="bg-arkadia-profundo px-4 py-4">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                    {dato.etiqueta}
                  </dt>
                  <dd className="mt-1.5 font-display text-sm font-extrabold leading-tight text-white">
                    {dato.valor}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 px-6 py-3.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white/40 sm:px-9">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-3.5 text-arkadia-oro" />
              La Victoria, Pujilí
            </span>
            <span>19 lotes · {formatoM2(AREA_TOTAL)} m²</span>
            <span>Vendido y entregado · 100 %</span>
          </div>
        </div>
      </div>
    </section>
  )
}
