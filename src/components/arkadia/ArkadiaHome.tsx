import { HeroArkadia } from '~/components/arkadia/HeroArkadia'
import { ProyectoArkadia } from '~/components/arkadia/ProyectoArkadia'
import { PlanosArkadia } from '~/components/arkadia/PlanosArkadia'
import { FichaArkadia } from '~/components/arkadia/FichaArkadia'
import { AmenidadesArkadia } from '~/components/arkadia/AmenidadesArkadia'
import { ServiciosArkadia } from '~/components/arkadia/ServiciosArkadia'
import { GaleriaArkadia } from '~/components/arkadia/GaleriaArkadia'
import { UbicacionArkadia } from '~/components/arkadia/UbicacionArkadia'
import { ContactoArkadia } from '~/components/arkadia/ContactoArkadia'

const CINTA = [
  'Proyecto vendido y entregado',
  '19 lotes',
  '15.955,37 m²',
  'La Victoria · Pujilí',
  '811–937 m² por lote',
  'Archivo del proyecto',
]

function CintaArchivo() {
  return (
    <div className="overflow-hidden border-y border-arkadia-profundo/15 bg-arkadia-oro py-2.5">
      <div className="flex w-max animate-marquesina items-center">
        {[0, 1].map((copia) => (
          <div
            key={copia}
            aria-hidden={copia === 1}
            className="flex shrink-0 items-center gap-5 pr-5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-arkadia-profundo"
          >
            {CINTA.map((texto) => (
              <span key={`${copia}-${texto}`} className="flex items-center gap-5">
                {texto}
                <span aria-hidden="true" className="text-arkadia-profundo/40">
                  ◆
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * Landing de archivo de Residencial Arkadia.
 *
 * Orden editorial: presentación → proyecto → plano → ficha histórica →
 * amenidades → servicios → galería → ubicación → contacto para el próximo
 * proyecto.
 */
export function ArkadiaHome() {
  return (
    <main className="overflow-x-hidden bg-arkadia-papel">
      <HeroArkadia />
      <CintaArchivo />
      <ProyectoArkadia />
      <PlanosArkadia />
      <FichaArkadia />
      <AmenidadesArkadia />
      <ServiciosArkadia />
      <GaleriaArkadia />
      <UbicacionArkadia />
      <ContactoArkadia />
    </main>
  )
}
