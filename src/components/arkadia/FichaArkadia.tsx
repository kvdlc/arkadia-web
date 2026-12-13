import { useState } from 'react'
import { BadgeCheck, Check, Info, Layers, KeyRound, Ruler } from 'lucide-react'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PROMEDIO,
  AREA_TOTAL,
  ENTRADA_DESDE,
  LOTES,
  LOTES_VENDIDOS,
  PRECIO_DESDE,
  PRECIO_M2,
  RANGOS,
  TOTAL_LOTES,
  enRango,
  type RangoId,
} from '~/data/arkadia'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { DatoArchivo, EncabezadoSeccion, SelloEntregado } from '~/components/arkadia/comunes'
import { cn } from '~/lib/utils'

/**
 * Ficha histórica: los 19 lotes con su superficie exacta, el precio de
 * lanzamiento y el estado final. Se puede filtrar por rango de superficie.
 */
export function FichaArkadia() {
  const [filtro, setFiltro] = useState<RangoId>('todos')
  const visibles = LOTES.filter((lote) => enRango(lote.area, filtro))
  const areaVisible = Math.round(visibles.reduce((total, lote) => total + lote.area, 0) * 100) / 100

  return (
    <section id="ficha" className="scroll-mt-24 bg-arkadia-hueso py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="03"
            antetitulo="Ficha histórica"
            titulo={
              <>
                Los 19 lotes,
                <br className="hidden sm:block" /> uno por uno
              </>
            }
            texto="La ficha comercial del proyecto: cada lote con su superficie exacta, el precio histórico de lanzamiento y su estado final. Los 19 figuran como vendidos y entregados."
          />
          <div className="shrink-0">
            <SelloEntregado />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="border border-arkadia-linea bg-white p-4 sm:p-5">
            <DatoArchivo valor={String(TOTAL_LOTES)} etiqueta="lotes en total" />
          </div>
          <div className="border border-arkadia-linea bg-white p-4 sm:p-5">
            <DatoArchivo valor={`${formatoM2(AREA_TOTAL)} m²`} etiqueta="de lotes" />
          </div>
          <div className="border border-arkadia-linea bg-white p-4 sm:p-5">
            <DatoArchivo valor={formatoMoneda(PRECIO_DESDE)} etiqueta="precio histórico desde" />
          </div>
          <div className="border border-arkadia-linea bg-white p-4 sm:p-5">
            <DatoArchivo valor="100 %" etiqueta="vendido y entregado" />
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {RANGOS.map((rango) => (
            <button
              key={rango.id}
              type="button"
              onClick={() => setFiltro(rango.id)}
              aria-pressed={filtro === rango.id}
              className={cn(
                'flex items-center justify-between gap-4 rounded-lg border px-4 py-3 text-left transition-colors duration-200',
                filtro === rango.id
                  ? 'border-arkadia-morado bg-arkadia-morado text-white'
                  : 'border-arkadia-linea bg-arkadia-papel/60 hover:border-arkadia-morado/40',
              )}
            >
              <div>
                <p
                  className={cn(
                    'font-display text-sm font-bold',
                    filtro === rango.id ? 'text-white' : 'text-arkadia-noche',
                  )}
                >
                  {rango.nombre}
                </p>
                <p
                  className={cn(
                    'mt-0.5 text-[11px]',
                    filtro === rango.id ? 'text-white/65' : 'text-arkadia-texto/60',
                  )}
                >
                  {rango.cantidad} {rango.cantidad === 1 ? 'lote' : 'lotes'} ·{' '}
                  {formatoM2(rango.total)} m²
                </p>
              </div>
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full',
                  filtro === rango.id
                    ? 'bg-white/15 text-arkadia-oro'
                    : 'bg-arkadia-morado/10 text-arkadia-morado',
                )}
              >
                <Layers className="size-4" />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 overflow-hidden border border-arkadia-linea bg-white shadow-[0_20px_60px_-45px_rgba(56,3,63,0.4)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-arkadia-linea px-4 py-3.5 sm:px-5">
            <div>
              <p className="font-display text-sm font-bold text-arkadia-noche">
                Ficha de lotes · {TOTAL_LOTES} registros
              </p>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-arkadia-texto/45">
                Precio histórico desde {formatoMoneda(PRECIO_DESDE)} · {LOTES_VENDIDOS} de{' '}
                {TOTAL_LOTES} vendidos
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {RANGOS.map((rango) => (
                <button
                  key={rango.id}
                  type="button"
                  onClick={() => setFiltro(rango.id)}
                  aria-pressed={filtro === rango.id}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors duration-200',
                    filtro === rango.id
                      ? 'border-arkadia-morado bg-arkadia-morado text-white'
                      : 'border-arkadia-linea bg-white text-arkadia-texto/65 hover:border-arkadia-morado/50 hover:text-arkadia-morado',
                  )}
                >
                  {rango.nombre}
                </button>
              ))}
            </div>
          </div>

          <div className="scroll-fino overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <caption className="sr-only">
                Ficha histórica de los 19 lotes de Residencial Arkadia: código, superficie, precio
                histórico y estado
              </caption>
              <thead className="bg-arkadia-noche text-white">
                <tr>
                  <th
                    scope="col"
                    className="px-2 py-3 text-[9px] font-bold uppercase tracking-[0.12em] sm:px-5 sm:text-[10px]"
                  >
                    Lote
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-3 text-right text-[9px] font-bold uppercase tracking-[0.12em] sm:px-3 sm:text-[10px]"
                  >
                    Superficie
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-3 text-right text-[9px] font-bold uppercase tracking-[0.12em] sm:px-3 sm:text-[10px]"
                  >
                    Precio desde
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-3 text-right text-[9px] font-bold uppercase tracking-[0.12em] sm:px-5 sm:text-[10px]"
                  >
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-arkadia-linea/80">
                {visibles.map((lote, indice) => (
                  <tr
                    key={lote.numero}
                    className={cn(
                      'fila-ficha transition-colors duration-200',
                      indice % 2 === 1 ? 'bg-arkadia-papel/40' : 'bg-white',
                    )}
                  >
                    <th scope="row" className="px-2 py-2.5 font-normal sm:px-5">
                      <span className="inline-flex items-center gap-2">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-arkadia-morado/10 font-display text-[10px] font-extrabold text-arkadia-morado sm:size-8 sm:text-[11px]">
                          {lote.codigo}
                        </span>
                        <span className="hidden font-display text-sm font-semibold text-arkadia-noche sm:inline">
                          Lote {lote.codigo}
                        </span>
                      </span>
                    </th>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right tabular-nums text-arkadia-texto sm:px-3">
                      {formatoM2(lote.area)} m²
                    </td>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right font-semibold tabular-nums text-arkadia-noche sm:px-3">
                      {formatoMoneda(lote.precioDesde)}
                    </td>
                    <td className="px-2 py-2.5 text-right sm:px-5">
                      <span
                        className="inline-flex size-6 items-center justify-center rounded-full bg-arkadia-morado/10 text-arkadia-morado sm:hidden"
                        aria-label="Vendido y entregado"
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className="hidden items-center gap-1 rounded-full bg-arkadia-morado/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-arkadia-morado sm:inline-flex">
                        <Check className="size-2.5" strokeWidth={3} />
                        Vendido
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-arkadia-papel">
                <tr>
                  <th
                    scope="row"
                    className="px-2 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-arkadia-noche sm:px-5"
                  >
                    {visibles.length} lotes
                  </th>
                  <td className="px-2 py-3 text-right font-bold tabular-nums text-arkadia-noche sm:px-3">
                    {formatoM2(areaVisible)} m²
                  </td>
                  <td className="px-2 py-3 text-right font-bold tabular-nums text-arkadia-noche sm:px-3">
                    Desde {formatoMoneda(PRECIO_DESDE)}
                  </td>
                  <td className="px-2 py-3 text-right sm:px-5">
                    <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-arkadia-morado">
                      100 % vendido
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          <div className="flex flex-col gap-3 rounded-lg border border-arkadia-morado/25 bg-arkadia-morado-suave/70 p-5 sm:flex-row sm:items-start">
            <Info className="mt-0.5 size-5 shrink-0 text-arkadia-morado" />
            <div>
              <p className="text-sm font-bold text-arkadia-noche">
                Precio histórico, no disponibilidad actual
              </p>
              <p className="mt-1 text-sm leading-relaxed text-arkadia-texto/80">
                El lanzamiento fue desde {formatoMoneda(PRECIO_DESDE)} y {formatoMoneda(PRECIO_M2)} por
                m², con entrada desde {formatoMoneda(ENTRADA_DESDE)} y crédito directo. Los 19 lotes
                están vendidos: la web conserva el archivo, no una oferta vigente.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-arkadia-linea bg-white p-5 sm:flex-row sm:items-start">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-arkadia-morado/10 text-arkadia-morado">
              <BadgeCheck className="size-3.5" />
            </span>
            <div>
              <p className="text-sm font-bold text-arkadia-noche">
                {formatoM2(AREA_TOTAL)} m² de superficie de lotes
              </p>
              <p className="mt-1 text-sm leading-relaxed text-arkadia-texto/80">
                La suma de los 19 lotes da {formatoM2(AREA_TOTAL)} m², con un promedio de{' '}
                {formatoM2(AREA_PROMEDIO)} m². El plano no declara área bruta de la parcela ni
                superficie de vías.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-arkadia-linea bg-white p-5 sm:flex-row sm:items-start">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-arkadia-morado/10 text-arkadia-morado">
              <KeyRound className="size-3.5" />
            </span>
            <div>
              <p className="text-sm font-bold text-arkadia-noche">
                Escritura inmediata / independiente
              </p>
              <p className="mt-1 text-sm leading-relaxed text-arkadia-texto/80">
                Cada lote se entregó con escritura independiente. El rango de superficies va de{' '}
                {formatoM2(AREA_MINIMA)} m² (C2) a {formatoM2(AREA_MAXIMA)} m² (C11).
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-arkadia-texto/40">
          <Ruler className="size-3.5 text-arkadia-morado" />
          Superficies exactas del plano oficial · archivo del proyecto
        </p>
      </div>
    </section>
  )
}
