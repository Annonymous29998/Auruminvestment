import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const items = [
  {
    initials: 'AK',
    name: 'Amina K.',
    role: 'Portfolio Analyst',
    quote:
      'The dashboard is crisp and the compliance flow is clear. I appreciate the verified payment settlement and transparent disclosures.',
  },
  {
    initials: 'KA',
    name: 'Kwame A.',
    role: 'SME Founder',
    quote:
      'Every plan’s terms are straightforward and the support desk responds quickly. It feels like a serious private-wealth platform.',
  },
  {
    initials: 'LS',
    name: 'Lerato S.',
    role: 'Private Investor',
    quote:
      'I can track my stated ROI, deposit confirmations, and timeline in one view. The KYC checklist made onboarding seamless.',
  },
]

export function Testimonials() {
  return (
    <section className="py-16">
      <div className="aurum-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="aurum-eyebrow">Investor Feedback</div>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-white/95 sm:text-3xl">
              Trust built through transparency
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-white/62">
              Real feedback from investors using the Aurum onboarding and reporting experience.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/[0.045] px-4 py-2 text-xs font-semibold text-white/85 ring-1 ring-[rgba(215,182,97,0.24)]">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            4.8 / 5.0 average rating
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {items.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.24, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-3xl aurum-glass p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/78">“{t.quote}”</p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,rgba(215,182,97,0.22),rgba(180,136,41,0.08))] font-display text-xs font-semibold text-gold ring-1 ring-[rgba(215,182,97,0.28)]">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white/90">{t.name}</div>
                  <div className="text-xs text-white/50">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
