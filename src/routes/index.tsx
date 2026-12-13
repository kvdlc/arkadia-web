import { createFileRoute } from '@tanstack/react-router'
import { ArkadiaHome } from '~/components/arkadia/ArkadiaHome'
import { sitio } from '~/data/site'

export const Route = createFileRoute('/')({
  head: () => ({
    links: [{ rel: 'canonical', href: `${sitio.dominio}/` }],
  }),
  component: ArkadiaHome,
})
