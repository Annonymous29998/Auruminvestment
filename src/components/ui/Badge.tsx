import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

export function Badge({
  tone = 'neutral',
  className,
  children,
}: {
  tone?: 'neutral' | 'success' | 'warning' | 'danger'
  className?: string
  children: ReactNode
}) {
  const tones: Record<string, string> = {
    neutral: 'bg-white/[0.06] text-white/78 ring-white/[0.11]',
    success: 'bg-emerald-400/[0.12] text-emerald-200 ring-emerald-400/25',
    warning: 'bg-amber-300/[0.12] text-amber-200 ring-amber-300/25',
    danger: 'bg-rose-400/[0.12] text-rose-200 ring-rose-400/25',
  }

  const dot: Record<string, string | null> = {
    neutral: null,
    success: 'bg-emerald-400',
    warning: 'bg-amber-300',
    danger: 'bg-rose-400',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide ring-1',
        tones[tone],
        className,
      )}
    >
      {dot[tone] ? <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', dot[tone])} aria-hidden /> : null}
      {children}
    </span>
  )
}
