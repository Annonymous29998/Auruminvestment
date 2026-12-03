import { forwardRef } from 'react'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
}

const styles: Record<Variant, string> = {
  primary:
    'text-[#090A0E] bg-[linear-gradient(135deg,var(--gold-light)_0%,var(--gold)_48%,var(--gold2)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_30px_-8px_rgba(215,182,97,0.38)] hover:brightness-105 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_16px_36px_-8px_rgba(215,182,97,0.48)] active:scale-[0.985] active:brightness-95',
  secondary:
    'text-white/90 bg-white/[0.06] hover:bg-white/[0.11] active:bg-white/[0.08] active:scale-[0.985] ring-1 ring-white/[0.12] hover:ring-white/[0.2] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
  ghost:
    'text-white/75 hover:text-white hover:bg-white/[0.07] active:bg-white/[0.05]',
  danger:
    'text-white bg-rose-500/85 hover:bg-rose-500 active:scale-[0.985] ring-1 ring-rose-300/30 shadow-[0_10px_24px_-8px_rgba(244,63,94,0.45)]',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-xs sm:text-sm rounded-xl',
  md: 'h-11 px-4.5 text-sm rounded-2xl',
  lg: 'h-12 px-6 text-[15px] rounded-2xl',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = 'secondary', size = 'md', disabled, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-semibold tracking-[-0.01em] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(215,182,97,0.5)] focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-55 disabled:active:scale-100',
        styles[variant],
        sizes[size],
        className,
      )}
      disabled={disabled}
      {...props}
    />
  )
})
