import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const items = [
  {
    q: 'Are returns guaranteed?',
    a: 'Yes—returns are guaranteed under each investment plan’s stated terms. Figures on the platform reflect those plan terms; they may be updated if a plan’s terms, schedules, or disclosures change.',
  },
  {
    q: 'How are payments confirmed?',
    a: 'Our team confirms bank and crypto payments as part of compliance checks, fraud prevention, and accurate reconciliation.',
  },
  {
    q: 'Do I need to complete KYC?',
    a: 'Yes. KYC verification is required before withdrawals and may be required before certain investment tiers. Upload documents directly from your dashboard.',
  },
  {
    q: 'Can I invest with crypto?',
    a: 'Yes. You can send BTC or USDT to the provided wallet addresses and upload a transaction hash or proof. Once confirmed on-chain and verified by our settlement desk, your balance is credited.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-16">
      <div className="aurum-container">
        <div className="max-w-2xl">
          <div className="aurum-eyebrow">FAQ</div>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-white/95 sm:text-3xl">
            Answers investors expect
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {items.map((it, idx) => {
            const open = openIndex === idx
            return (
              <div
                key={it.q}
                className={cn(
                  'overflow-hidden rounded-3xl aurum-glass transition-colors duration-200',
                  open && 'border-[rgba(215,182,97,0.28)]',
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : idx)}
                  aria-expanded={open}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02]"
                >
                  <div className="font-display text-sm font-semibold text-white/92 sm:text-[15px]">{it.q}</div>
                  <div
                    className={cn(
                      'grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/[0.05] ring-1 ring-white/[0.08] transition-colors',
                      open && 'bg-[rgba(215,182,97,0.14)] ring-[rgba(215,182,97,0.28)]',
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-white/60 transition-transform duration-200',
                        open && 'rotate-180 text-gold',
                      )}
                    />
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.07] px-6 py-5 text-sm leading-relaxed text-white/68">
                        {it.a}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
