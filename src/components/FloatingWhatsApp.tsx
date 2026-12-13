import { useEffect, useState } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { mensajeInfo, urlWhatsapp } from '~/data/site'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'
import { cn } from '~/lib/utils'

export function FloatingWhatsApp() {
  const [enContacto, setEnContacto] = useState(false)
  const ruta = useRouterState({ select: (estado) => estado.location.pathname })

  useEffect(() => {
    const contacto = document.querySelector('#contacto')
    if (!contacto) return
    const observador = new IntersectionObserver(
      ([entrada]) => setEnContacto(Boolean(entrada?.isIntersecting)),
      { threshold: 0.08 },
    )
    observador.observe(contacto)
    return () => observador.disconnect()
  }, [ruta])

  if (ruta !== '/') return null

  return (
    <a
      href={urlWhatsapp(mensajeInfo())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir al equipo de Residencial Arkadia por WhatsApp"
      className={cn(
        'wa-flotante fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-wa text-white shadow-xl shadow-wa/40 transition-all duration-500 ease-out hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arkadia-morado focus-visible:ring-offset-2',
        enContacto && 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
