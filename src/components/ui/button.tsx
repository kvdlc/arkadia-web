import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '~/lib/utils'

const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arkadia-morado focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        morado: 'bg-arkadia-morado text-white shadow-lg shadow-arkadia-morado/25 hover:bg-arkadia-morado-oscuro hover:shadow-arkadia-morado/35 active:translate-y-px',
        noche:
          'bg-arkadia-noche text-white shadow-lg shadow-arkadia-noche/20 hover:bg-arkadia-noche-suave active:translate-y-px',
        contorno:
          'border border-arkadia-morado/35 bg-white/70 text-arkadia-noche hover:border-arkadia-morado hover:bg-arkadia-morado/5',
        blanco:
          'bg-white text-arkadia-noche shadow-lg shadow-black/10 hover:bg-arkadia-morado-suave',
        outlineBlanco: 'border border-white/50 text-white hover:bg-white/10',
        oro:
          'bg-arkadia-oro text-arkadia-noche shadow-lg shadow-arkadia-oro/25 hover:bg-arkadia-oro-claro active:translate-y-px',
        wa: 'bg-wa text-white shadow-lg shadow-wa/25 hover:bg-wa/90',
        fantasma: 'text-arkadia-morado hover:bg-arkadia-morado/10',
      },
      size: {
        default: 'h-11 px-5',
        sm: 'h-9 px-3.5 text-xs',
        lg: 'h-12 px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'morado',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
