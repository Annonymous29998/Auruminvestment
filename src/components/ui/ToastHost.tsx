import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, TriangleAlert, X, XCircle } from 'lucide-react'
import { useEffect } from 'react'
import { useToastStore } from '@/stores/toastStore'

const tones = {
  neutral: {
    icon: Info,
    ring: 'ring-white/12',
    iconBox: 'bg-white/[0.07] text-gold ring-white/12',
    bar: 'bg-gold/80',
  },
  success: {
    icon: CheckCircle2,
    ring: 'ring-emerald-400/25',
    iconBox: 'bg-emerald-400/12 text-emerald-300 ring-emerald-400/20',
    bar: 'bg-emerald-400',
  },
  warning: {
    icon: TriangleAlert,
    ring: 'ring-amber-300/25',
    iconBox: 'bg-amber-300/12 text-amber-200 ring-amber-300/20',
    bar: 'bg-amber-300',
  },
  danger: {
    icon: XCircle,
    ring: 'ring-rose-400/25',
    iconBox: 'bg-rose-400/12 text-rose-300 ring-rose-400/20',
    bar: 'bg-rose-400',
  },
} as const

const TOAST_MS = 3400

export function ToastHost() {
  const items = useToastStore((s) => s.items)
  const remove = useToastStore((s) => s.remove)

  useEffect(() => {
    if (!items.length) return
    const t = items[0]
    const timer = window.setTimeout(() => remove(t.id), TOAST_MS)
    return () => window.clearTimeout(timer)
  }, [items, remove])

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-100 flex w-[min(420px,calc(100vw-2rem))] flex-col gap-2.5">
      <AnimatePresence initial={false}>
        {items.map((t) => {
          const def = tones[t.tone]
          const Icon = def.icon
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className={`pointer-events-auto relative overflow-hidden rounded-2xl aurum-glass-strong ring-1 ${def.ring}`}
            >
              <div className={`absolute inset-y-0 left-0 w-1 ${def.bar}`} aria-hidden />
              <div className="flex items-start gap-3 px-4 py-3.5 pl-5">
                <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${def.iconBox}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-white/95">{t.title}</div>
                      {t.message ? (
                        <div className="mt-0.5 text-xs leading-relaxed text-white/68 sm:text-sm">
                          {t.message}
                        </div>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(t.id)}
                      className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-white/[0.05] text-white/60 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
                      aria-label="Dismiss notification"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
