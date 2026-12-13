import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Maximize2,
  MousePointerClick,
  Ruler,
} from 'lucide-react'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PROMEDIO,
  AREA_TOTAL,
  LOTES,
  PLANO,
  PRECIO_DESDE,
  PRECIO_M2,
  TOTAL_LOTES,
  lotePorNumero,
} from '~/data/arkadia'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { cn } from '~/lib/utils'
import { ContornoTopografico, EncabezadoSeccion } from '~/components/arkadia/comunes'

/**
 * Plano oficial de 19 lotes con un hotspot por lote. Al pasar el cursor o tocar
 * un punto se actualiza la ficha del panel derecho con la superficie exacta.
 * Es un plano de archivo: los 19 lotes figuran vendidos y entregados.
 */
export function PlanosArkadia() {
  const [seleccionado, setSeleccionado] = useState(19)
  const [resaltado, setResaltado] = useState<number | null>(null)

  const numeroActivo = resaltado ?? seleccionado
  const lote = lotePorNumero(numeroActivo)

  const mover = (delta: number) => {
    const actual = LOTES.findIndex((item) => item.numero === seleccionado)
    const siguiente = (actual + delta + LOTES.length) % LOTES.length
    setSeleccionado(LOTES[siguiente]!.numero)
    setResaltado(null)
  }

  return (
    <section
      id="plano"
      className="relative scroll-mt-24 overflow-hidden bg-arkadia-profundo py-20 text-white sm:py-28"
    >
      <ContornoTopografico tono="oscuro" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_460px_at_85%_0%,rgba(110,32,99,0.55),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            tono="oscuro"
            numero="02"
            antetitulo="Plano de lotes"
            titulo="19 lotes sobre el aéreo del terreno"
            texto="La numeración y las superficies del plano oficial. Toca un punto para revisar la ficha histórica de cada lote: C1 a C19, de 810,98 a 937,25 m²."
          />
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/65">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-arkadia-oro" />
              {TOTAL_LOTES} de {TOTAL_LOTES} vendidos
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
              <MousePointerClick className="size-3.5 text-arkadia-oro" />
              Lotes interactivos
            </span>
          </div>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-[minmax(0,1fr)_350px] lg:items-start">
          <div className="min-w-0">
            <div className="rounded-[1.5rem] border border-white/15 bg-white/[0.04] p-2 shadow-2xl shadow-black/20 sm:p-3">
              <div className="flex flex-col gap-2 border-b border-white/10 px-1 pb-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-full bg-arkadia-oro/15 text-arkadia-oro">
                    <Ruler className="size-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                      Plano oficial · {TOTAL_LOTES} lotes
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.1em] text-white/40">
                      C1–C19 · superficies exactas
                    </p>
                  </div>
                </div>
                <a
                  href={PLANO.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-white/70 transition-colors hover:border-arkadia-oro/60 hover:text-arkadia-oro"
                >
                  <Maximize2 className="size-3" />
                  Abrir en tamaño completo
                </a>
              </div>

              <div className="mt-2 flex items-center justify-between gap-3 px-1">
                <p className="text-[10px] leading-relaxed text-white/45">
                  Toca un punto del plano para ver su superficie.
                </p>
                <span
                  aria-live="polite"
                  className="shrink-0 rounded-full border border-arkadia-oro/50 bg-arkadia-oro/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-arkadia-oro"
                >
                  {lote.codigo} · {formatoM2(lote.area)} m²
                </span>
              </div>

              <div className="mt-2">
                <div className="scroll-fino overflow-x-auto rounded-[1.1rem]">
                  <div className="relative min-w-[820px] overflow-hidden rounded-[1.1rem] bg-arkadia-papel sm:min-w-0">
                    <img
                      src={PLANO.src}
                      alt={PLANO.alt}
                      width={PLANO.ancho}
                      height={PLANO.alto}
                      loading="lazy"
                      className="block h-auto w-full"
                    />

                    {LOTES.map((item) => {
                      const punto = PLANO.puntos[item.numero]
                      if (!punto) return null
                      const activo = item.numero === numeroActivo
                      return (
                        <button
                          key={item.numero}
                          type="button"
                          onClick={() => setSeleccionado(item.numero)}
                          onMouseEnter={() => setResaltado(item.numero)}
                          onMouseLeave={() => setResaltado(null)}
                          onFocus={() => setResaltado(item.numero)}
                          onBlur={() => setResaltado(null)}
                          aria-label={`Lote ${item.codigo}: ${formatoM2(item.area)} m², vendido y entregado`}
                          aria-pressed={item.numero === seleccionado}
                          title={`${item.codigo} · ${formatoM2(item.area)} m² · Vendido`}
                          style={{ left: `${punto.x}%`, top: `${punto.y}%` }}
                          className={cn(
                            'absolute z-10 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 text-[8px] font-black tabular-nums shadow-[0_2px_8px_rgba(0,0,0,0.45)] transition-all duration-200 sm:size-7 sm:text-[9px]',
                            activo
                              ? 'scale-125 bg-arkadia-oro text-arkadia-profundo ring-2 ring-white'
                              : 'bg-arkadia-morado text-white hover:scale-125 hover:bg-arkadia-oro hover:text-arkadia-profundo',
                          )}
                        >
                          {item.numero}
                        </button>
                      )
                    })}

                    <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/40 bg-arkadia-profundo/85 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                      Plano oficial · {TOTAL_LOTES} lotes
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-3">
                <p className="text-[10px] leading-relaxed text-white/45">{PLANO.descripcion}</p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-white/60 sm:hidden">
                  Desliza para recorrer
                  <ArrowDown className="size-3" />
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45">
              <span className="inline-flex items-center gap-2">
                <span className="flex size-5 items-center justify-center rounded-full bg-arkadia-morado text-white ring-1 ring-white/60">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                Lote vendido y entregado
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-5 rounded-full border border-white bg-arkadia-oro" />
                Lote seleccionado
              </span>
              <span className="hidden sm:inline">Numeración y superficies del plano oficial</span>
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="rounded-[1.4rem] border border-white/15 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-arkadia-oro">
                    Lote seleccionado
                  </p>
                  <p
                    data-testid="lote-seleccionado"
                    className="mt-1 font-display text-[3.4rem] font-black leading-[0.85] tracking-[-0.05em] text-white"
                  >
                    {lote.codigo}
                  </p>
                </div>
                <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-arkadia-oro/40 bg-arkadia-oro/15 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-arkadia-oro">
                  <Check className="size-3" strokeWidth={3} />
                  Vendido
                </span>
              </div>

              <p className="mt-3 font-display text-2xl font-bold text-white">
                {formatoM2(lote.area)}{' '}
                <span className="text-base font-semibold text-white/55">m²</span>
              </p>

              <dl className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Precio histórico</dt>
                  <dd className="font-display text-lg font-bold text-arkadia-oro">
                    Desde {formatoMoneda(PRECIO_DESDE)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Precio por m²</dt>
                  <dd className="font-semibold text-white">{formatoMoneda(PRECIO_M2)} / m²</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Estado</dt>
                  <dd className="font-semibold text-white">Vendido y entregado</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Superficie</dt>
                  <dd className="font-semibold text-white/85">{formatoM2(lote.area)} m²</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Plano</dt>
                  <dd className="text-right font-semibold text-white/70">Oficial · 19 lotes</dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => mover(-1)}
                  aria-label="Lote anterior"
                  className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-arkadia-oro hover:text-arkadia-oro"
                >
                  <ArrowRight className="size-4 rotate-180" />
                </button>
                <div className="flex-1 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">
                  {lote.numero} / {LOTES.length}
                </div>
                <button
                  type="button"
                  onClick={() => mover(1)}
                  aria-label="Lote siguiente"
                  className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-arkadia-oro hover:text-arkadia-oro"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>

              <a
                href="#ficha"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-[12px] font-bold text-arkadia-profundo transition-colors duration-300 hover:bg-arkadia-oro"
              >
                Ver en la ficha histórica
                <ArrowDown className="size-3.5" />
              </a>

              <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.04] p-3.5">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">
                  Resumen del plano
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-white/60">
                  {TOTAL_LOTES} lotes · {formatoM2(AREA_TOTAL)} m² · promedio {formatoM2(AREA_PROMEDIO)}{' '}
                  m² · rango {formatoM2(AREA_MINIMA)}–{formatoM2(AREA_MAXIMA)} m².
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[1.4rem] border border-arkadia-oro/25 bg-arkadia-oro/10 p-4">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-arkadia-oro">
                <Ruler className="size-3.5" />
                Archivo técnico
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-white/60">
                El plano se conserva tal como se publicó. Los 19 lotes ya tienen propietario y la
                comercialización está cerrada.
              </p>
            </div>

            <a
              href="#contacto"
              className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/45 transition-colors hover:text-white"
            >
              ¿Buscas el próximo proyecto?
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
