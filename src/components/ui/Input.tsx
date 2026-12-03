import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn(
        'h-11 w-full rounded-2xl bg-white/[0.04] px-4 text-sm text-white/95 ring-1 ring-white/[0.11] placeholder:text-white/38 transition-all duration-150 hover:bg-white/[0.055] hover:ring-white/[0.18] focus-visible:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(215,182,97,0.48)]',
        className,
      )}
      {...props}
    />
  )
})
