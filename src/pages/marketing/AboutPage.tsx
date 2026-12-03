import { ShieldCheck, TrendingUp, Users } from 'lucide-react'
import { PageHero } from '@/components/marketing/PageHero'

export function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About Us"
        title="Aurum Investment"
        subtitle="An institutional gold investment platform built for African and global investors, featuring compliance-first onboarding and transparent portfolio reporting."
      />

      <section className="py-10">
        <div className="aurum-container">
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-3xl aurum-glass">
              <div className="p-6">
                <ShieldCheck className="h-6 w-6 text-gold" />
                <div className="mt-3 text-base font-semibold text-white/90">Trust & Compliance</div>
                <div className="mt-2 text-sm leading-relaxed text-white/70">
                  KYC verification, AML screening, and secure payment settlement are built in to protect account
                  ownership and full auditability.
                </div>
              </div>
            </div>
            <div className="rounded-3xl aurum-glass">
              <div className="p-6">
                <TrendingUp className="h-6 w-6 text-gold" />
                <div className="mt-3 text-base font-semibold text-white/90">Investor Reporting</div>
                <div className="mt-2 text-sm leading-relaxed text-white/70">
                  Real-time portfolio visibility with confirmed balances, plan return tracking, downloadable
                  receipts, and full activity logs.
                </div>
              </div>
            </div>
            <div className="rounded-3xl aurum-glass">
              <div className="p-6">
                <Users className="h-6 w-6 text-gold" />
                <div className="mt-3 text-base font-semibold text-white/90">Dedicated Settlement Desk</div>
                <div className="mt-2 text-sm leading-relaxed text-white/70">
                  Bank transfers, card assistance, and crypto deposits are settled through our dedicated custody and
                  compliance desk for fast, accurate crediting.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-3xl aurum-glass">
            <div className="p-6 text-sm leading-relaxed text-white/70">
              Aurum Investment is committed to clear plan terms, transparent fee structures, and verifiable
              settlement records across every tier.
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

