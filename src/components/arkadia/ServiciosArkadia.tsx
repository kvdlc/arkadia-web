import { ArrowUpRight, Check, Droplets, PlugZap, Radio } from 'lucide-react'
import { SERVICIOS } from '~/data/arkadia'
import { ICONOS_SERVICIO } from '~/components/arkadia/Iconos'
import { EncabezadoSeccion } from '~/components/arkadia/comunes'

const ENTIDADES = [
  { icono: Droplets, texto: 'Agua y alcantarillado' },
  { icono: PlugZap, texto: 'ELEPCO · energía eléctrica' },
  { icono: Radio, texto: 'CNT · telecomunicaciones' },
]

/**
 * Servicios del proyecto: agua y alcantarillado, energía eléctrica (ELEPCO) y
 * telecomunicaciones (CNT), con el terreno real como respaldo de archivo.
 */
export function ServiciosArkadia() {
  return (
    <section id="servicios" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <EncabezadoSeccion
            numero="05"
            antetitulo="Servicios"
            titulo={
              <>
                Infraestructura
                <br className="hidden sm:block" /> resuelta
              </>
            }
            texto="Agua y alcantarillado, energía eléctrica y telecomunicaciones: los tres servicios con los que se entregó el proyecto, gestionados con las empresas públicas del cantón y la provincia."
          />
          <div className="flex flex-col gap-2 border-t border-arkadia-linea pt-6 text-[10px] font-bold uppercase tracking-[0.14em] text-arkadia-texto/55 lg:border-t-0 lg:pt-0">
            {ENTIDADES.map((entidad) => (
              <span key={entidad.texto} className="flex items-center gap-2 whitespace-nowrap">
                <entidad.icono className="size-3.5 shrink-0 text-arkadia-morado" />
                {entidad.texto}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {SERVICIOS.map((servicio, indice) => {
            const Icono = ICONOS_SERVICIO[servicio.icono]
            return (
              <article
                key={servicio.titulo}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-arkadia-linea bg-arkadia-hueso p-6 transition-all duration-500 hover:-translate-y-1 hover:border-arkadia-morado/40 hover:bg-white hover:shadow-xl hover:shadow-arkadia-noche/5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-arkadia-morado/10 text-arkadia-morado transition-colors duration-300 group-hover:bg-arkadia-morado group-hover:text-white">
                    <Icono className="size-6" />
                  </span>
                  <span className="rounded-full border border-arkadia-linea bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/55">
                    {servicio.entidad}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-tight text-arkadia-noche">
                  {servicio.titulo}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-arkadia-texto/80">
                  {servicio.texto}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-arkadia-linea pt-4">
                  <span className="flex size-5 items-center justify-center rounded-full bg-arkadia-morado/10 text-arkadia-morado">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-arkadia-texto/55">
                    Servicio del proyecto
                  </span>
                  <span className="ml-auto font-display text-[10px] font-bold tracking-[0.14em] text-arkadia-morado/50">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <figure className="relative min-h-[300px] overflow-hidden rounded-[1.4rem] bg-arkadia-profundo">
            <img
              src="/img/arkadia/aereo-04.jpg"
              alt="Aéreo real del entorno del terreno de Residencial Arkadia"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-arkadia-profundo via-arkadia-profundo/25 to-transparent"
            />
            <figcaption className="absolute inset-x-5 bottom-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-arkadia-oro">
                Servicios entregados
              </p>
              <p className="mt-2 max-w-md font-display text-xl font-extrabold leading-tight text-white sm:text-2xl">
                Agua, alcantarillado, luz y telecomunicaciones.
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-white/65">
                La infraestructura que quedó en el proyecto, junto con las vías y el espacio común
                del residencial.
              </p>
            </figcaption>
          </figure>

          <div className="flex flex-col justify-between gap-5 rounded-[1.4rem] border border-arkadia-linea bg-arkadia-papel/60 p-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-arkadia-morado">
                Ficha de servicios
              </p>
              <dl className="mt-4 divide-y divide-arkadia-linea">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/50">
                    Agua y alcantarillado
                  </dt>
                  <dd className="text-right text-xs font-semibold text-arkadia-noche">Resuelto</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/50">
                    Energía eléctrica
                  </dt>
                  <dd className="text-right text-xs font-semibold text-arkadia-noche">ELEPCO</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/50">
                    Telecomunicaciones
                  </dt>
                  <dd className="text-right text-xs font-semibold text-arkadia-noche">CNT</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/50">
                    Estado
                  </dt>
                  <dd className="text-right text-xs font-semibold text-arkadia-morado">
                    Vendido y entregado
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-lg bg-white p-4">
              <p className="text-[11px] leading-relaxed text-arkadia-texto/65">
                El proyecto se entregó con los servicios básicos resueltos. La web conserva esta
                ficha como parte del archivo de Residencial Arkadia.
              </p>
              <a
                href="#contacto"
                className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-arkadia-morado transition-colors hover:text-arkadia-morado-oscuro"
              >
                Contactar al equipo
                <ArrowUpRight className="size-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
