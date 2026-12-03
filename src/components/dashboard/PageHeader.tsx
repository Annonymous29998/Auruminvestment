import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

export function PageHeader({
  title,
  subtitle,
  right,
  className,
}: {
  title: string
  subtitle?: string
  right?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="min-w-0 flex-1">
        <h1 className="font-display text-2xl font-semibold tracking-[-0.025em] text-white/95 sm:text-[26px]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1.5 max-w-2xl text-pretty text-sm leading-relaxed text-white/60">{subtitle}</p>
        ) : null}
      </div>
      {right ? (
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">{right}</div>
      ) : null}
    </div>
  )
}
