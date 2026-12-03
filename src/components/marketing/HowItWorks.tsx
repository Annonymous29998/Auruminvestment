import { motion } from 'framer-motion'
import { FileCheck2, ShieldCheck, TrendingUp } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: FileCheck2,
    title: 'Create your account',
    desc: 'Register, verify your email, and set up your investor profile to enter the Aurum portal.',
  },
  {
    num: '02',
    icon: ShieldCheck,
    title: 'Complete KYC & fund',
    desc: 'Submit KYC documents and deposit via bank transfer, card assistance, or crypto. Our desk confirms every payment before crediting.',
  },
  {
    num: '03',
    icon: TrendingUp,
    title: 'Track your allocation',
    desc: 'Monitor active plans, stated returns, payment receipts, and account notifications from one clean dashboard.',
  },
]

export function HowItWorks() {
  return (
    <section className="py-16">
      <div className="aurum-container">
        <div className="max-w-2xl">
          <div className="aurum-eyebrow">How It Works</div>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-white/95 sm:text-3xl">
            Three disciplined steps from onboarding to payout
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/62">
            Built around clear compliance checks, verified reconciliation, and institutional investor reporting.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {steps.map((s, idx) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.24, delay: idx * 0.06 }}
                className="group relative overflow-hidden rounded-3xl aurum-glass p-6 transition-all duration-200 hover:border-[rgba(215,182,97,0.28)] sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(215,182,97,0.22),rgba(180,136,41,0.08))] ring-1 ring-[rgba(215,182,97,0.25)] transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5.5 w-5.5 text-gold" />
                  </div>
                  <span className="font-display text-xs font-semibold tracking-[0.2em] text-white/35">
                    {s.num}
                  </span>
                </div>
                <div className="mt-5 font-display text-lg font-semibold tracking-[-0.015em] text-white/95">
                  {s.title}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-white/62">{s.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
