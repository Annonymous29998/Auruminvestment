import { motion } from 'framer-motion'

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle: string
}) {
  return (
    <section className="py-12">
      <div className="aurum-container">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24 }}
          className="overflow-hidden rounded-3xl aurum-glass"
        >
          <div className="aurum-hairline-gold h-px w-full opacity-60" aria-hidden />
          <div className="p-7 sm:p-9">
            <div className="aurum-eyebrow">{eyebrow}</div>
            <div className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-white/95">
              {title}
            </div>
            <div className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65">{subtitle}</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
