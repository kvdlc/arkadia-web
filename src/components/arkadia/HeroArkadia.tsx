import { ArrowDown, ArrowRight, MapPin, Ruler, ShieldCheck, Trees } from 'lucide-react'
import { assets } from '~/data/assets'
import { sitio } from '~/data/site'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PROMEDIO,
  AREA_TOTAL,
  LOTES_VENDIDOS,
  PRECIO_DESDE,
  TOTAL_LOTES,
} from '~/data/arkadia'
import { formatoEntero, formatoM2, formatoMoneda } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { SelloEntregado } from '~/components/arkadia/comunes'

const DATOS_HERO = [
  { valor: String(TOTAL_LOTES), etiqueta: 'lotes C1–C19' },
  { valor: `${formatoM2(AREA_TOTAL)} m²`, etiqueta: 'de lotes' },
  { valor: `${formatoM2(AREA_PROMEDIO)} m²`, etiqueta: 'promedio por lote' },
  { valor: '811–937 m²', etiqueta: 'superficie por lote' },
  { valor: '100 %', etiqueta: 'vendido y entregado' },
]

/**
 * Hero de archivo: el aéreo real del terreno en La Victoria, el badge de marca,
 * la ubicación y el sello "Proyecto vendido y entregado". No hay llamada a la
 * venta ni selector de disponibilidad.
 */
export function HeroArkadia() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-arkadia-profundo pt-20 text-white"
    >
      <img
        src={assets.hero}
        alt="Vista aérea real del terreno de Residencial Arkadia en La Victoria, Pujilí"
        width={2000}
        height={1125}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[62%_45%] opacity-90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(56,3,63,0.98)_0%,rgba(56,3,63,0.92)_40%,rgba(56,3,63,0.58)_72%,rgba(33,41,52,0.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(760px_460px_at_14%_22%,rgba(247,202,0,0.16),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-arkadia-profundo via-arkadia-profundo/65 to-transparent"
      />

      {/* Retícula editorial muy sutil. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="mx-auto grid h-full max-w-7xl grid-cols-4 px-8">
          {[0, 1, 2, 3].map((linea) => (
            <div key={linea} className="border-l border-white/[0.06]" />
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 xl:gap-16">
          <Reveal>
            <div className="flex items-center gap-4">
              <img
                src={assets.logos.badge}
                alt="Logo de Residencial Arkadia"
                width={600}
                height={600}
                className="size-20 rounded-full object-cover ring-2 ring-arkadia-oro/40 sm:size-24"
              />
              <span aria-hidden="true" className="h-14 w-px bg-white/20 sm:h-16" />
              <p className="text-[10px] font-bold uppercase leading-relaxed tracking-[0.2em] text-white/60">
                La Victoria · Pujilí
                <br />
                Cotopaxi · Ecuador
                <br />
                <span className="text-arkadia-oro/85">Archivo del proyecto</span>
              </p>
            </div>

            <p className="mt-7 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-arkadia-oro">
              <MapPin className="size-3.5" />
              La Victoria, Pujilí · Cotopaxi
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.7rem,6vw,5.9rem)] font-black leading-[0.86] tracking-[-0.055em] text-white">
              Residencial
              <span className="texto-oro mt-1 block">Arkadia</span>
            </h1>

            <p className="mt-5 max-w-xl font-display text-xl font-light leading-tight tracking-[-0.01em] text-white/90 sm:text-2xl">
              “{sitio.eslogan}”
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              {TOTAL_LOTES} lotes amplios de {formatoM2(AREA_MINIMA)} a {formatoM2(AREA_MAXIMA)} m²
              en La Victoria, Pujilí. Un residencial cerrado y entregado: esta web conserva su
              archivo.
            </p>

            <div className="mt-6">
              <SelloEntregado tono="oscuro" />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="oro" size="lg" className="group">
                <a href="#proyecto">
                  Recorrer el archivo
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button asChild variant="outlineBlanco" size="lg">
                <a href="#plano">
                  <Ruler className="size-4 text-arkadia-oro" />
                  Ver el plano de {TOTAL_LOTES} lotes
                </a>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-white/55">
              <span className="inline-flex items-center gap-1.5">
                <Trees className="size-4 text-arkadia-oro" />
                {LOTES_VENDIDOS}/{TOTAL_LOTES} lotes entregados
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-arkadia-oro" />
                Desde {formatoMoneda(PRECIO_DESDE)} · histórico
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-arkadia-oro" />
                {sitio.entrada}
              </span>
            </div>
          </Reveal>

          <Reveal variante="derecha" delay={0.12}>
            <div className="relative mx-auto w-full max-w-[430px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-arkadia-oro/20 via-transparent to-arkadia-morado/30 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[1.4rem] border border-white/15 bg-arkadia-profundo/75 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl">
                <div className="relative h-44 overflow-hidden sm:h-48">
                  <img
                    src="/img/arkadia/aereo-01.jpg"
                    alt="Aéreo real del terreno de Residencial Arkadia"
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_45%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-arkadia-profundo via-arkadia-profundo/15 to-transparent"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-arkadia-profundo/60 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/85 backdrop-blur">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-arkadia-oro" />
                    Aéreo real · La Victoria
                  </span>
                  <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/70">
                      Predio del proyecto · Pujilí
                    </p>
                    <img
                      src={assets.logos.badge}
                      alt=""
                      width={600}
                      height={600}
                      className="size-12 rounded-full object-cover ring-1 ring-arkadia-oro/40"
                    />
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-arkadia-oro">
                    Ficha del proyecto
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10">
                    <div className="bg-arkadia-profundo/85 p-3">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Lotes
                      </p>
                      <p className="mt-1 font-display text-lg font-extrabold leading-none text-white">
                        {TOTAL_LOTES}
                        <span className="ml-1 text-[10px] font-semibold text-white/50">
                          / {TOTAL_LOTES}
                        </span>
                      </p>
                    </div>
                    <div className="bg-arkadia-profundo/85 p-3">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Superficie
                      </p>
                      <p className="mt-1 font-display text-lg font-extrabold leading-none text-white">
                        {formatoM2(AREA_TOTAL)}
                        <span className="ml-1 text-[10px] font-semibold text-white/50">m²</span>
                      </p>
                    </div>
                    <div className="bg-arkadia-profundo/85 p-3">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Promedio
                      </p>
                      <p className="mt-1 font-display text-lg font-extrabold leading-none text-white">
                        {formatoM2(AREA_PROMEDIO)}
                        <span className="ml-1 text-[10px] font-semibold text-white/50">m²</span>
                      </p>
                    </div>
                    <div className="bg-arkadia-profundo/85 p-3">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Rango
                      </p>
                      <p className="mt-1 font-display text-lg font-extrabold leading-none text-white">
                        {formatoEntero(AREA_MINIMA)}–{formatoEntero(AREA_MAXIMA)}
                        <span className="ml-1 text-[10px] font-semibold text-white/50">m²</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-arkadia-oro/25 bg-arkadia-oro/10 px-3 py-2.5">
                    <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-arkadia-oro">
                      Estado
                    </span>
                    <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.08em] text-white">
                      {TOTAL_LOTES}/{TOTAL_LOTES} entregados
                    </span>
                  </div>

                  <p className="mt-4 flex items-start gap-2 text-[10px] leading-relaxed text-white/45">
                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-arkadia-oro" />
                    {sitio.coordenadas} · {sitio.barrio}
                  </p>

                  <a
                    href="#ficha"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-bold text-arkadia-profundo transition-colors duration-300 hover:bg-arkadia-oro"
                  >
                    Ver la ficha histórica
                    <ArrowRight className="size-3.5" />
                  </a>
                </div>
              </div>

              <p className="mx-auto mt-3 w-fit rounded-full bg-arkadia-profundo/65 px-4 py-1.5 text-center text-[10px] leading-relaxed text-white/55 backdrop-blur">
                Archivo comercial. No hay lotes disponibles.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-arkadia-profundo/55 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-3 lg:grid-cols-5">
            {DATOS_HERO.map((dato, indice) => (
              <div
                key={dato.etiqueta}
                className={
                  indice === DATOS_HERO.length - 1
                    ? 'col-span-2 bg-arkadia-profundo/85 px-4 py-3 sm:col-span-1'
                    : 'bg-arkadia-profundo/85 px-4 py-3'
                }
              >
                <p className="font-display text-base font-extrabold leading-none tracking-[-0.02em] text-white sm:text-lg">
                  {dato.valor}
                </p>
                <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                  {dato.etiqueta}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 text-[9px] font-bold uppercase tracking-[0.16em] text-white/35">
            <span>La Victoria · Pujilí · Ecuador</span>
            <a
              href="#proyecto"
              className="hidden items-center gap-2 text-white/55 transition-colors hover:text-arkadia-oro sm:inline-flex"
            >
              Desliza para recorrer el archivo
              <ArrowDown className="size-3.5 animate-bounce" />
            </a>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-arkadia-oro" />
              100 % vendido y entregado
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
