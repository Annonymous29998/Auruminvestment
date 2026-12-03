import { useQuery } from '@tanstack/react-query'
import { ArrowRight, BarChart3, CheckCircle2, FileCheck2, ShieldCheck, Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAuth } from '@/features/auth/AuthProvider'
import { getBalanceUsd, getInvestments, getPaymentProofs } from '@/lib/api'
import { formatUsd } from '@/features/investments/calculator'

export function DashboardOverviewPage() {
  const { user } = useAuth()
  const userId = user?.id ?? ''

  const balanceQ = useQuery({
    queryKey: ['balance', userId],
    queryFn: () => getBalanceUsd(userId),
    enabled: Boolean(userId),
    placeholderData: 0,
    retry: 0,
  })

  const investmentsQ = useQuery({
    queryKey: ['investments', userId],
    queryFn: () => getInvestments(userId),
    enabled: Boolean(userId),
    placeholderData: [],
    retry: 0,
  })

  const proofsQ = useQuery({
    queryKey: ['proofs', userId],
    queryFn: () => getPaymentProofs(userId),
    enabled: Boolean(userId),
    placeholderData: [],
    retry: 0,
  })

  const active = (investmentsQ.data ?? []).filter((i) => i.status === 'active').length
  const pendingInv = (investmentsQ.data ?? []).filter((i) => i.status === 'pending').length
  const pendingProofs = (proofsQ.data ?? []).filter((p) => p.status === 'pending').length

  const kycApproved = user?.kycStatus === 'approved'
  const kycTone =
    user?.kycStatus === 'approved'
      ? 'success'
      : user?.kycStatus === 'pending'
        ? 'warning'
        : user?.kycStatus === 'rejected'
          ? 'danger'
          : 'neutral'

  const firstName = user?.fullName?.trim().split(/\s+/)[0]

  return (
    <div>
      <PageHeader
        title={firstName ? `Welcome back, ${firstName}` : 'Overview'}
        subtitle="Track your confirmed balance, active gold allocations, and account verification."
        right={
          <Link to="/app/plans" className="w-full sm:w-auto">
            <Button variant="primary" size="sm" className="w-full sm:w-auto">
              Explore Plans <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl aurum-card-gold p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-gold/85">Total Balance</div>
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,rgba(215,182,97,0.24),rgba(180,136,41,0.08))] ring-1 ring-[rgba(215,182,97,0.3)]">
              <Wallet className="h-4.5 w-4.5 text-gold" />
            </div>
          </div>
          <div className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-white tabular-nums sm:text-[28px]">
            {formatUsd(balanceQ.data ?? 0)}
          </div>
          <div className="mt-2 text-xs text-white/58">Reflects confirmed deposits and account activity.</div>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-0">
            <CardTitle className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
              Active Plans
            </CardTitle>
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.05] ring-1 ring-white/[0.08]">
              <BarChart3 className="h-4.5 w-4.5 text-gold" />
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="font-display text-2xl font-semibold text-white/95 tabular-nums sm:text-[28px]">
              {active}
            </div>
            <div className="mt-2 text-xs text-white/55">Currently running gold allocations.</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-0">
            <CardTitle className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
              Pending Review
            </CardTitle>
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.05] ring-1 ring-white/[0.08]">
              <ShieldCheck className="h-4.5 w-4.5 text-gold" />
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="font-display text-2xl font-semibold text-white/95 tabular-nums sm:text-[28px]">
              {pendingInv}
            </div>
            <div className="mt-2 text-xs text-white/55">
              {pendingProofs > 0 ? `${pendingProofs} payment proof(s) in review` : 'Awaiting confirmation.'}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-0">
            <CardTitle className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
              KYC Verification
            </CardTitle>
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.05] ring-1 ring-white/[0.08]">
              <FileCheck2 className="h-4.5 w-4.5 text-gold" />
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="mt-1">
              <Badge tone={kycTone} className="px-3 py-1.5 text-xs">
                {user?.kycStatus === 'approved'
                  ? 'Approved'
                  : user?.kycStatus === 'pending'
                    ? 'In Review'
                    : user?.kycStatus === 'rejected'
                      ? 'Action Required'
                      : 'Not Submitted'}
              </Badge>
            </div>
            <div className="mt-3 text-xs text-white/55">
              {kycApproved ? 'Withdrawals and all plans unlocked.' : 'Required before withdrawals.'}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <div className="overflow-hidden rounded-3xl aurum-glass lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
            <div>
              <div className="font-display text-base font-semibold text-white/92">Recent Investments</div>
              <div className="mt-0.5 text-xs text-white/55">Latest allocations and stated payouts.</div>
            </div>
            <Link
              to="/app/investments"
              className="text-xs font-semibold text-gold transition hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="p-6">
            {investmentsQ.isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            ) : investmentsQ.data?.length ? (
              <div className="space-y-3">
                {investmentsQ.data.slice(0, 4).map((i) => (
                  <div
                    key={i.id}
                    className="flex flex-col gap-3 rounded-2xl bg-white/[0.035] p-4 ring-1 ring-white/[0.08] transition hover:bg-white/[0.055] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="truncate text-sm font-semibold text-white/92">{i.planName}</div>
                        <Badge
                          tone={
                            i.status === 'active'
                              ? 'success'
                              : i.status === 'pending'
                                ? 'warning'
                                : i.status === 'rejected'
                                  ? 'danger'
                                  : 'neutral'
                          }
                        >
                          {i.status.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="mt-1 text-xs text-white/50">
                        {new Date(i.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                    </div>
                    <div className="text-sm font-semibold tabular-nums sm:text-right">
                      <span className="text-white/75">{formatUsd(i.amountUsd)}</span>
                      <span className="mx-1.5 text-white/35">→</span>
                      <span className="text-gold">{formatUsd(i.projectedReturnUsd)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-white/[0.03] p-6 text-center ring-1 ring-white/[0.07]">
                <div className="text-sm font-semibold text-white/85">No investments yet</div>
                <p className="mt-1 text-xs text-white/55">
                  Choose a gold investment plan to create your first allocation.
                </p>
                <div className="mt-4">
                  <Link to="/app/plans">
                    <Button variant="secondary" size="sm">
                      Browse Plans <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl aurum-glass lg:col-span-5">
          <div className="border-b border-white/[0.08] px-6 py-5">
            <div className="font-display text-base font-semibold text-white/92">Account Checklist</div>
            <div className="mt-0.5 text-xs text-white/55">Complete onboarding for full platform access.</div>
          </div>
          <div className="space-y-3 p-6">
            <Link
              to="/app/kyc"
              className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.035] p-4 ring-1 ring-white/[0.08] transition hover:bg-white/[0.07] hover:ring-[rgba(215,182,97,0.25)]"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className={kycApproved ? 'h-4.5 w-4.5 shrink-0 text-emerald-400' : 'h-4.5 w-4.5 shrink-0 text-gold'}
                />
                <div>
                  <div className="text-sm font-semibold text-white/90">Verify identity (KYC)</div>
                  <div className="text-xs text-white/50">
                    {kycApproved ? 'Completed & verified' : 'Upload ID to unlock withdrawals'}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-white/45" />
            </Link>

            <Link
              to="/app/plans"
              className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.035] p-4 ring-1 ring-white/[0.08] transition hover:bg-white/[0.07] hover:ring-[rgba(215,182,97,0.25)]"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className={
                    (investmentsQ.data?.length ?? 0) > 0
                      ? 'h-4.5 w-4.5 shrink-0 text-emerald-400'
                      : 'h-4.5 w-4.5 shrink-0 text-gold'
                  }
                />
                <div>
                  <div className="text-sm font-semibold text-white/90">Choose an investment plan</div>
                  <div className="text-xs text-white/50">Compare tiers, duration & stated ROI</div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-white/45" />
            </Link>

            <Link
              to="/app/payment-proofs"
              className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.035] p-4 ring-1 ring-white/[0.08] transition hover:bg-white/[0.07] hover:ring-[rgba(215,182,97,0.25)]"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className={
                    (proofsQ.data?.length ?? 0) > 0
                      ? 'h-4.5 w-4.5 shrink-0 text-emerald-400'
                      : 'h-4.5 w-4.5 shrink-0 text-gold'
                  }
                />
                <div>
                  <div className="text-sm font-semibold text-white/90">Submit payment proof</div>
                  <div className="text-xs text-white/50">Upload receipt for desk reconciliation</div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-white/45" />
            </Link>

            <div className="pt-1 text-xs leading-relaxed text-white/48">
              Deposits and investments are activated after confirmation. Keep your account name consistent across
              payment references.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
