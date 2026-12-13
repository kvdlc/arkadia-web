import { Compass, MapPin, Navigation, Route, Satellite, Signpost } from 'lucide-react'
import { sitio } from '~/data/site'
import { assets } from '~/data/assets'
import { MapaGoogle } from '~/components/MapaGoogle'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { EncabezadoSeccion } from '~/components/arkadia/comunes'

const FILAS = [
  { etiqueta: 'Sector', valor: 'La Victoria' },
  { etiqueta: 'Cantón', valor: 'Pujilí' },
  { etiqueta: 'Provincia', valor: 'Cotopaxi' },
  { etiqueta: 'País', valor: 'Ecuador' },
  { etiqueta: 'Acceso', valor: 'Vía La Maná – Pujilí' },
]

/**
 * Ubicación real del predio en La Victoria, Pujilí, con las coordenadas
 * -0.938249, -78.689348 y el acceso por la vía La Maná – Pujilí.
 */
export function UbicacionArkadia() {
  const consulta = encodeURIComponent(sitio.mapaQuery)
  const mapaDirecciones = `https://www.google.com/maps/dir/?api=1&destination=${consulta}`
  const mapaAbierto = `https://www.google.com/maps/search/?api=1&query=${consulta}`

  return (
    <section id="ubicacion" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="07"
            antetitulo="Ubicación"
            titulo="La Victoria, Pujilí"
            texto="El predio está en La Victoria, cantón Pujilí, provincia de Cotopaxi, con entrada por la vía La Maná – Pujilí. El archivo conserva las coordenadas exactas del proyecto."
          />
          <p className="flex shrink-0 items-center gap-2 rounded-full border border-arkadia-linea bg-arkadia-papel px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-arkadia-texto/60">
            <Satellite className="size-3.5 text-arkadia-morado" />
            {sitio.coordenadas}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[1.4rem] border border-arkadia-linea bg-white p-2 shadow-[0_24px_70px_-50px_rgba(56,3,63,0.5)]">
              <MapaGoogle
                consulta={sitio.mapaQuery}
                titulo="Mapa de Residencial Arkadia en La Victoria, Pujilí, Cotopaxi, Ecuador"
                className="h-[340px] w-full rounded-[1.1rem] sm:h-[460px]"
                zoomInicial={14}
                poster={assets.mapa}
                badge="La Victoria · Pujilí"
              />
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="morado" className="group">
                <a href={mapaDirecciones} target="_blank" rel="noopener noreferrer">
                  <Navigation className="size-4" />
                  Cómo llegar
                </a>
              </Button>
              <Button asChild variant="contorno">
                <a href={mapaAbierto} target="_blank" rel="noopener noreferrer">
                  <MapPin className="size-4 text-arkadia-morado" />
                  Abrir en Google Maps
                </a>
              </Button>
            </div>
            <p className="mt-2 text-[11px] text-arkadia-texto/50">
              Mapa referencial con el pin del predio. Toca “Abrir mapa interactivo” para explorar las
              calles y el entorno.
            </p>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-[1.4rem] border border-arkadia-linea bg-arkadia-papel/70 p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-arkadia-morado/10 text-arkadia-morado">
                  <MapPin className="size-5" />
                </span>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-arkadia-morado">
                  Predio del proyecto
                </p>
                <p className="mt-1.5 font-display text-xl font-extrabold leading-tight text-arkadia-noche">
                  La Victoria, Pujilí
                  <span className="block text-arkadia-morado">Cotopaxi · Ecuador</span>
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-arkadia-texto/65">
                  {sitio.coordenadas} · {sitio.geo.lat.toFixed(6)}, {sitio.geo.lng.toFixed(6)}
                </p>

                <dl className="mt-5 divide-y divide-arkadia-linea border-y border-arkadia-linea">
                  {FILAS.map((fila) => (
                    <div key={fila.etiqueta} className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/50">
                        {fila.etiqueta}
                      </dt>
                      <dd className="text-right text-sm font-semibold text-arkadia-noche">
                        {fila.valor}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-[1.4rem] border border-arkadia-noche/10 bg-arkadia-noche p-6 text-white">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-white/10 text-arkadia-oro">
                    <Route className="size-4" />
                  </span>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-arkadia-oro">
                    Cómo llegar
                  </p>
                </div>
                <p className="mt-3 font-display text-sm font-bold leading-relaxed text-white">
                  {sitio.entrada}. El predio se ubica en el sector La Victoria, cantón Pujilí.
                </p>
                <a
                  href={mapaDirecciones}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white/60 transition-colors hover:text-arkadia-oro"
                >
                  Abrir la ruta en Maps
                  <Navigation className="size-3" />
                </a>
              </div>

              <div className="flex items-start gap-3 rounded-[1.4rem] border border-arkadia-linea bg-white p-4">
                <Compass className="mt-0.5 size-4 shrink-0 text-arkadia-morado" />
                <p className="text-[11px] leading-relaxed text-arkadia-texto/65">
                  Las coordenadas publicadas del proyecto son {sitio.coordenadas}. La web las
                  conserva como parte del archivo de Residencial Arkadia.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="flex items-start gap-3 rounded-lg border border-arkadia-linea bg-arkadia-papel/60 p-4">
            <MapPin className="mt-0.5 size-4 shrink-0 text-arkadia-morado" />
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/45">
                Coordenadas publicadas
              </p>
              <p className="mt-1 text-xs font-semibold text-arkadia-noche">{sitio.coordenadas}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-arkadia-linea bg-arkadia-papel/60 p-4">
            <Signpost className="mt-0.5 size-4 shrink-0 text-arkadia-morado" />
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/45">
                Acceso
              </p>
              <p className="mt-1 text-xs font-semibold text-arkadia-noche">
                Vía La Maná – Pujilí
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-arkadia-linea bg-arkadia-papel/60 p-4">
            <Compass className="mt-0.5 size-4 shrink-0 text-arkadia-morado" />
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-arkadia-texto/45">
                Desarrollador
              </p>
              <p className="mt-1 text-xs font-semibold text-arkadia-noche">Blis Corp</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
