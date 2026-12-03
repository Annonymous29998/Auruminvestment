import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('rounded-3xl aurum-glass', className)}>
      <div className="px-6 py-10 text-center sm:px-8">
        {icon ? (
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,rgba(215,182,97,0.16),rgba(180,136,41,0.06))] ring-1 ring-[rgba(215,182,97,0.22)]">
            {icon}
          </div>
        ) : null}
        <div className="font-display text-lg font-semibold tracking-[-0.015em] text-white/92">{title}</div>
        {description ? (
          <div className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/60">{description}</div>
        ) : null}
        {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
      </div>
    </div>
  )
}
