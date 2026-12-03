import { Link } from 'react-router-dom'
import { AurumMark } from '@/components/marketing/AurumMark'

export function MarketingFooter() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#040508]/80">
      <div className="aurum-hairline-gold h-px w-full opacity-35" aria-hidden />
      <div className="aurum-container py-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <AurumMark />
            <div className="mt-4 max-w-sm text-sm leading-relaxed text-white/58">
              A private-wealth fintech platform for African gold-backed opportunities. Verified deposit settlement,
              KYC/AML onboarding, and transparent investor reporting.
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div className="flex flex-col">
              <div className="aurum-eyebrow text-white/50">Platform</div>
              <div className="mt-4 space-y-2.5 text-sm">
                <Link className="block text-white/68 transition-colors hover:text-gold" to="/#how-it-works">
                  How It Works
                </Link>
                <Link className="block text-white/68 transition-colors hover:text-gold" to="/#about">
                  About Us
                </Link>
                <Link className="block text-white/68 transition-colors hover:text-gold" to="/#faq">
                  FAQ
                </Link>
                <Link className="block text-white/68 transition-colors hover:text-gold" to="/#contact">
                  Contact
                </Link>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="aurum-eyebrow text-white/50">Legal</div>
              <div className="mt-4 space-y-2.5 text-sm">
                <Link className="block text-white/68 transition-colors hover:text-gold" to="/terms">
                  Terms & Conditions
                </Link>
                <Link className="block text-white/68 transition-colors hover:text-gold" to="/privacy">
                  Privacy Policy
                </Link>
                <Link className="block text-white/68 transition-colors hover:text-gold" to="/aml-kyc">
                  AML/KYC Policy
                </Link>
                <Link className="block text-white/68 transition-colors hover:text-gold" to="/risk-disclosure">
                  Risk Disclosure
                </Link>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="aurum-eyebrow text-white/50">Trust</div>
              <div className="mt-4 space-y-2.5 text-sm text-white/58">
                <div>Published plan terms</div>
                <div>KYC verification required</div>
                <div>Confirmed before crediting</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-white/48 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Aurum Investment. All rights reserved.</div>
          <div>Payouts follow each plan’s published terms; operational factors may affect timing.</div>
        </div>
      </div>
    </footer>
  )
}
