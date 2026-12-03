import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, FileCheck2, Landmark, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GoldChart } from '@/components/marketing/GoldChart'
import { GoldTicker } from '@/components/marketing/GoldTicker'
import { HeroScene } from '@/components/marketing/HeroScene'
import { HowItWorks } from '@/components/marketing/HowItWorks'
import { Testimonials } from '@/components/marketing/Testimonials'
import { Faq } from '@/components/marketing/Faq'
import { SupportPanel } from '@/components/support/SupportPanel'
import { Button } from '@/components/ui/Button'

export function HomePage() {
  return (
    <div>
      <section id="top" className="relative scroll-mt-28 overflow-hidden py-14 sm:py-20">
        <div className="aurum-container">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.045] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold/95 ring-1 ring-[rgba(215,182,97,0.28)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Institutional-Grade Gold Investing
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
            >
              Invest in{' '}
              <span className="aurum-text-gold-gradient">African Gold</span>{' '}
              Opportunities
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/68 sm:text-lg"
            >
              Direct access to structured gold-backed investment plans with compliance-first onboarding,
              verified deposit settlement, and transparent investor reporting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center"
            >
              <Link to="/auth/login" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Start Investing <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/#how-it-works" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  How It Works
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.22 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/55"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-gold/85" />
                KYC / AML verified withdrawals
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-gold/85" />
                Bank transfer & crypto deposits
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-gold/85" />
                Dedicated account support
              </span>
            </motion.div>

            <HeroScene />
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <GoldTicker />
            <GoldChart />
          </div>
        </div>
      </section>

      <div id="how-it-works" className="scroll-mt-28">
        <HowItWorks />
      </div>

      <section id="about" className="scroll-mt-28 py-14">
        <div className="aurum-container">
          <div className="relative overflow-hidden rounded-3xl aurum-glass">
            <div className="aurum-hairline-gold h-px w-full opacity-60" aria-hidden />
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-start lg:p-10">
              <div className="lg:col-span-5">
                <div className="aurum-eyebrow">About Aurum</div>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-white/95 sm:text-3xl">
                  Built for discipline, custody clarity, and investor confidence
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/65">
                  Aurum Investment focuses on African gold-backed opportunities with clear published terms,
                  verified deposit reconciliation, and KYC/AML-aligned onboarding. Every allocation and
                  transaction is recorded in your investor portal for complete visibility.
                </p>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
                {[
                  {
                    icon: Landmark,
                    k: 'Verified deposits',
                    v: 'Bank and crypto transfers are reviewed and confirmed by our desk before being credited.',
                  },
                  {
                    icon: FileCheck2,
                    k: 'KYC protection',
                    v: 'Identity verification safeguards account ownership and every withdrawal request.',
                  },
                  {
                    icon: TrendingUp,
                    k: 'Clear reporting',
                    v: 'Track active allocations, payout schedules, receipts, and account activity in one place.',
                  },
                  {
                    icon: ShieldCheck,
                    k: 'Published terms',
                    v: 'ROI rates and durations follow each plan’s stated, guaranteed return structure.',
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.k}
                      className="rounded-2xl bg-white/[0.035] p-5 ring-1 ring-white/[0.08] transition-colors hover:bg-white/[0.055] hover:ring-[rgba(215,182,97,0.22)]"
                    >
                      <div className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,rgba(215,182,97,0.18),rgba(180,136,41,0.06))] ring-1 ring-[rgba(215,182,97,0.24)]">
                        <Icon className="h-4.5 w-4.5 text-gold" />
                      </div>
                      <div className="mt-3.5 text-sm font-semibold text-white/92">{item.k}</div>
                      <div className="mt-1.5 text-xs leading-relaxed text-white/60 sm:text-sm">{item.v}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="testimonials" className="scroll-mt-28">
        <Testimonials />
      </div>

      <div id="faq" className="scroll-mt-28">
        <Faq />
      </div>

      <section id="contact" className="scroll-mt-28 py-14">
        <div className="aurum-container">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-stretch">
            <SupportPanel />
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl aurum-card-gold p-6 sm:p-8">
              <div>
                <div className="aurum-eyebrow">Investor Standard</div>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-white/95">
                  Transparent terms, human support, zero guesswork
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/68">
                  From your first deposit confirmation to final payout, our team maintains clear records,
                  straightforward plan terms, and responsive direct channels whenever you need assistance.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link to="/auth/signup" className="w-full sm:w-auto">
                  <Button variant="primary" className="w-full sm:w-auto">
                    Create Account <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/risk-disclosure" className="w-full sm:w-auto">
                  <Button variant="secondary" className="w-full sm:w-auto">
                    Risk Disclosure
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
