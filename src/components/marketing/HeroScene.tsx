import { motion } from 'framer-motion'
import { CheckCircle2, Lock, ShieldCheck, TrendingUp, Users } from 'lucide-react'
import type { ReactNode } from 'react'

function MetricPillar({
  title,
  value,
  sub,
  icon,
}: {
  title: string
  value: string
  sub: string
  icon: ReactNode
}) {
  return (
    <div className="rounded-2xl bg-white/[0.035] p-4 ring-1 ring-white/[0.08] transition-colors hover:bg-white/[0.055] hover:ring-[rgba(215,182,97,0.22)]">
      <div className="flex items-center justify-between gap-3">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">{title}</div>
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,rgba(215,182,97,0.18),rgba(180,136,41,0.06))] ring-1 ring-[rgba(215,182,97,0.25)]">
          {icon}
        </div>
      </div>
      <div className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-white/95">{value}</div>
      <div className="mt-1 text-xs leading-relaxed text-white/55">{sub}</div>
    </div>
  )
}

export function HeroScene() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="relative mt-10 overflow-hidden rounded-[28px] aurum-glass-strong text-left sm:mt-12"
    >
      {/* Top subtle gold hairline */}
      <div className="aurum-hairline-gold h-px w-full opacity-80" aria-hidden />

      {/* Obsidian + warm gold ambient stage (zero purple) */}
      <div className="pointer-events-none absolute inset-0 aurum-grid-bg opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 -top-36 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(215,182,97,0.18),transparent_65%)] blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-44 left-1/2 h-[380px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(180,136,41,0.18),transparent_65%)] blur-3xl"
        aria-hidden
      />

      <div className="relative p-5 sm:p-8 lg:p-10">
        {/* Top institutional status strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
              Aurum Institutional Vault Desk
            </span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] px-3 py-1 text-[11px] font-semibold tracking-wide text-gold/90 ring-1 ring-[rgba(215,182,97,0.22)]">
            <Lock className="h-3 w-3" />
            999.9 Fine Gold · Audited Custody
          </div>
        </div>

        {/* Center showcase: Bullion emblem + Structured pillars */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-center">
          {/* Left: Sculpted Gold Bullion & Allocation Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl aurum-card-gold p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="aurum-eyebrow">Fine Gold Allocation</div>
                  <div className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                    999.9 <span className="aurum-text-gold-gradient">Au</span>
                  </div>
                </div>
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--gold-light),var(--gold)_52%,var(--gold2))] text-[#090A0E] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_12px_28px_rgba(215,182,97,0.35)]">
                  <span className="font-display text-base font-bold tracking-tight">Au</span>
                </div>
              </div>

              {/* Architectural bullion bar graphic */}
              <div className="mt-6 rounded-2xl bg-black/45 p-4 ring-1 ring-[rgba(215,182,97,0.2)]">
                <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
                  <span>Bullion Standard</span>
                  <span className="text-gold">LBMA Grade</span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full w-4/5 rounded-full bg-[linear-gradient(90deg,var(--gold2),var(--gold-light))]" />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-white/70">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    Verified deposit settlement
                  </span>
                  <span className="font-semibold text-white/90">Verified</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-white/55">
                <span>Settlement & Reporting</span>
                <span className="font-medium text-white/80">24/7 Investor Portal</span>
              </div>
            </div>
          </div>

          {/* Right: 3 Structured Pillars */}
          <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1 xl:grid-cols-3">
            <MetricPillar
              title="Onboarding"
              value="KYC + AML"
              sub="Identity verification protecting every withdrawal and account tier."
              icon={<ShieldCheck className="h-4 w-4 text-gold" />}
            />
            <MetricPillar
              title="Coverage"
              value="Pan-African"
              sub="Curated regional gold opportunities with full transparency."
              icon={<Users className="h-4 w-4 text-gold" />}
            />
            <MetricPillar
              title="Plan ROI"
              value="Stated Terms"
              sub="Clear fixed durations and guaranteed payout terms per plan."
              icon={<TrendingUp className="h-4 w-4 text-gold" />}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
