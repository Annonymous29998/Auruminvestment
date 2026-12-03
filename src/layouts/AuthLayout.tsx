import { Outlet, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react'
import { AurumMark } from '@/components/marketing/AurumMark'

export function AuthLayout() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div className="pointer-events-none absolute inset-0 aurum-grid-bg opacity-45" aria-hidden />
      <div className="relative aurum-container py-8 sm:py-10">
        <div className="flex items-center justify-between gap-4">
          <AurumMark />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.045] px-3.5 py-2 text-xs font-medium text-white/70 ring-1 ring-white/[0.09] transition hover:bg-white/[0.08] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-10 max-w-md overflow-hidden rounded-3xl aurum-glass-strong"
        >
          <div className="aurum-hairline-gold h-px w-full opacity-80" aria-hidden />
          <div className="border-b border-white/[0.08] px-6 py-6 sm:px-7">
            <div className="aurum-eyebrow">Investor Portal</div>
            <div className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-white/95">
              Aurum Investment
            </div>
            <div className="mt-1.5 text-sm leading-relaxed text-white/60">
              Gold-backed opportunities with compliance-first onboarding and verified payment confirmation.
            </div>
          </div>
          <div className="px-6 py-6 sm:px-7">
            <Outlet />
          </div>
        </motion.div>

        <div className="mx-auto mt-6 flex max-w-md flex-wrap items-center justify-between gap-3 px-1 text-xs text-white/48">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-gold/75" />
            Encrypted session
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-gold/75" />
            KYC/AML protected withdrawals
          </span>
        </div>
      </div>
    </div>
  )
}
