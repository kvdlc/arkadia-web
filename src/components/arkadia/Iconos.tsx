import type { SVGProps } from 'react'

type IconoProps = SVGProps<SVGSVGElement>

const BASE = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

/** Parque: árbol, suelo y camino. */
export function IconoParque({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M12 3 6.8 11h3L5.5 16.2h4.3V21h4.4v-4.8h4.3L14.2 11h3L12 3Z" />
      <path d="M2 21h20" opacity=".55" />
      <path d="M3 18.2c2.6-1.2 4.2-1.2 6 0M15 18.2c2.2-1.2 4-1.2 6 0" opacity=".5" />
    </svg>
  )
}

/** Jardines: flor y hoja. */
export function IconoJardin({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M12 12.5V21" />
      <path d="M12 17.5c-2.8 0-4.6-1.5-5.2-4.2 2.9-.4 4.7.9 5.2 4.2Zm0 0c2.8 0 4.6-1.5 5.2-4.2-2.9-.4-4.7.9-5.2 4.2Z" />
      <circle cx="12" cy="7.2" r="2.1" />
      <path d="M12 3.2v1.9M12 9.3v1.9M8.2 7.2h1.9M13.9 7.2h1.9" opacity=".7" />
    </svg>
  )
}

/** Vías amplias: calle en perspectiva con eje discontinuo. */
export function IconoVia({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M4 21 9.2 3h5.6L20 21" />
      <path d="M12 4.5v2.2M12 9.2v2.2M12 14v2.2M12 19v1.4" opacity=".7" />
      <path d="M2 21h20" />
      <path d="M6.7 21 9.2 3M17.3 21 14.8 3" opacity=".35" />
    </svg>
  )
}

/** Juegos infantiles: tobogán y columpio. */
export function IconoJuegos({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M3.5 20.5V5.5h4" />
      <path d="M4 5.5 11 15" />
      <path d="M9.5 15H13" />
      <circle cx="12" cy="16.6" r="1.1" />
      <path d="M15 5.5h5.5M15 5.5V20.5M20.5 5.5V20.5" />
      <path d="M16.7 5.5v6.2M18.8 5.5v6.2" />
      <path d="M16.7 11.7h2.1" />
      <path d="M2 20.5h20" />
    </svg>
  )
}

/** Bordillos: perfil de acera con bloques. */
export function IconoBordillo({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M3 18.5h18" />
      <path d="M3 18.5V14l3-1.2V9.5h12v3.3L21 14v4.5" />
      <path d="M6 16.8h.01M9 16.8h.01M12 16.8h.01M15 16.8h.01M18 16.8h.01" strokeWidth="2.2" />
      <path d="M3 21h18" opacity=".45" />
      <path d="M7 9.5v3.3M12 9.5v3.3M17 9.5v3.3" opacity=".5" />
    </svg>
  )
}

/** Cancha deportiva con línea central y círculo. */
export function IconoCancha({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="1.2" />
      <path d="M12 5.5v13" />
      <circle cx="12" cy="12" r="2.7" />
      <path d="M2.5 9.2H5v5.6H2.5M21.5 9.2H19v5.6h2.5" />
    </svg>
  )
}

/** Seguridad: escudo con check. */
export function IconoSeguridad({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M12 2.8 4.8 5.6v5.8c0 4.6 3 8.2 7.2 9.8 4.2-1.6 7.2-5.2 7.2-9.8V5.6L12 2.8Z" />
      <path d="m8.6 11.9 2.4 2.4 4.4-4.6" />
    </svg>
  )
}

/** Agua potable: gota y onda. */
export function IconoAgua({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M12 2.8s6 6.2 6 10a6 6 0 0 1-12 0c0-3.8 6-10 6-10Z" />
      <path d="M8.5 13.6c1.1 1 2.2 1 3.5 0s2.4-1 3.5 0" opacity=".65" />
    </svg>
  )
}

/** Energía eléctrica: rayo dentro de un círculo. */
export function IconoEnergia({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <circle cx="12" cy="12" r="9" opacity=".55" />
      <path d="m13.2 6.5-4.5 6.2h2.8l-.7 4.8 4.5-6.2h-2.8l.7-4.8Z" />
    </svg>
  )
}

/** Telecomunicaciones: antena y ondas. */
export function IconoTelecom({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M12 21v-7" />
      <path d="M8.5 14h7" />
      <circle cx="12" cy="12" r="1.1" />
      <path d="M8.4 8.4a5.1 5.1 0 0 1 7.2 0" />
      <path d="M5.9 5.9a8.6 8.6 0 0 1 12.2 0" />
      <path d="M3.5 3.5a12 12 0 0 1 17 0" opacity=".5" />
    </svg>
  )
}

export const ICONOS_AMENIDAD = {
  parques: IconoParque,
  jardines: IconoJardin,
  vias: IconoVia,
  juegos: IconoJuegos,
  bordillos: IconoBordillo,
  canchas: IconoCancha,
  seguridad: IconoSeguridad,
} as const

export const ICONOS_SERVICIO = {
  agua: IconoAgua,
  energia: IconoEnergia,
  telecom: IconoTelecom,
} as const
