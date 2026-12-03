import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
  Activity,
  ArrowRight,
  Bell,
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  FileCheck2,
  Gem,
  Landmark,
  RefreshCw,
  Send,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { Skeleton } from '@/components/ui/Skeleton'
import { formatUsd } from '@/features/investments/calculator'
import { isSupabaseConfigured } from '@/lib/env'
import {
  adminGetOverviewMetrics,
  adminListPaymentProofs,
  adminListPendingInvestments,
  adminListPendingWithdrawals,
} from '@/lib/api'
import { uiCopy, userFacingErrorMessage } from '@/lib/uiCopy'
import { useToastStore } from '@/stores/toastStore'
import { cn } from '@/lib/utils'

const BALANCE_HIDDEN_KEY = 'aurum-admin-balance-hidden'

function readBalanceHidden(): boolean {
  try {
    return window.localStorage.getItem(BALANCE_HIDDEN_KEY) === '1'
  } catch {
    return false
  }
}

export function AdminOverviewPage() {
  const qc = useQueryClient()
  const toast = useToastStore((s) => s.push)
  const [lastRefreshedAt, setLastRefreshedAt] = useState<Date | null>(null)
  const [balanceHidden, setBalanceHidden] = useState<boolean>(readBalanceHidden)
  const [refreshing, setRefreshing] = useState(false)

  const metricsQ = useQuery({
    queryKey: ['admin', 'overview-metrics'],
    queryFn: adminGetOverviewMetrics,
    enabled: isSupabaseConfigured,
  })

  const pendingInvQ = useQuery({
    queryKey: ['admin', 'pending-investments'],
    queryFn: adminListPendingInvestments,
    enabled: isSupabaseConfigured,
  })

  const pendingProofsQ = useQuery({
    queryKey: ['admin', 'pending-payment-proofs'],
    queryFn: () => adminListPaymentProofs({ status: 'pending' }),
    enabled: isSupabaseConfigured,
  })

  const pendingWithdrawalsQ = useQuery({
    queryKey: ['admin', 'pending-withdrawals'],
    queryFn: adminListPendingWithdrawals,
    enabled: isSupabaseConfigured,
  })

  const handleRefresh = async () => {
    setRefreshing(true)
    try {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ['admin', 'overview-metrics'] }),
        qc.invalidateQueries({ queryKey: ['admin', 'pending-investments'] }),
        qc.invalidateQueries({ queryKey: ['admin', 'pending-payment-proofs'] }),
        qc.invalidateQueries({ queryKey: ['admin', 'pending-withdrawals'] }),
        qc.invalidateQueries({ queryKey: ['admin', 'users'] }),
      ])
      const now = new Date()
      setLastRefreshedAt(now)
      toast({ tone: 'success', title: 'Dashboard refreshed', message: `Updated at ${now.toLocaleTimeString()}.` })
    } catch {
      toast({ tone: 'danger', title: 'Refresh failed', message: 'Could not refresh dashboard metrics.' })
    } finally {
      setRefreshing(false)
    }
  }

  const toggleBalanceHidden = () => {
    setBalanceHidden((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem(BALANCE_HIDDEN_KEY, next ? '1' : '0')
      } catch {
        // ignore storage errors
      }
      return next
    })
  }

  const statCards = [
    {
      label: 'Total users',
      value: metricsQ.data ? String(metricsQ.data.usersCount) : '—',
      href: '/admin/users',
      icon: Users,
      iconClass: 'bg-blue-500/15 text-blue-300',
      isBalance: false,
    },
    {
      label: 'Total balances',
      value: metricsQ.data ? formatUsd(metricsQ.data.totalBalanceUsd) : '—',
      href: '/admin/balances',
      icon: Wallet,
      iconClass: 'bg-emerald-500/15 text-emerald-300',
      isBalance: true,
    },
    {
      label: 'Pending proofs',
      value: metricsQ.data ? String(metricsQ.data.pendingProofsCount) : '—',
      href: '/admin/proofs',
      icon: CreditCard,
      iconClass: 'bg-amber-500/15 text-amber-300',
      isBalance: false,
    },
    {
      label: 'KYC pending',
      value: metricsQ.data ? String(metricsQ.data.pendingKycCount) : '—',
      href: '/admin/kyc',
      icon: FileCheck2,
      iconClass: 'bg-[rgba(215,182,97,0.18)] text-gold',
      isBalance: false,
    },
    {
      label: 'Pending plans',
      value: pendingInvQ.data ? String(pendingInvQ.data.length) : '—',
      href: '/admin/approvals',
      icon: ShieldCheck,
      iconClass: 'bg-violet-500/15 text-violet-300',
      isBalance: false,
    },
    {
      label: 'Withdrawals',
      value: pendingWithdrawalsQ.data ? String(pendingWithdrawalsQ.data.length) : '—',
      href: '/admin/withdrawals',
      icon: Send,
      iconClass: 'bg-rose-500/15 text-rose-300',
      isBalance: false,
    },
  ]

  const quickLinks = [
    {
      title: 'Approvals & Deposits',
      description: 'Approve pending investment requests and verify deposit confirmations.',
      href: '/admin/approvals',
      icon: ShieldCheck,
      iconClass: 'bg-violet-500/15 text-violet-300',
    },
    {
      title: 'Payment Proofs',
      description: 'Inspect uploaded receipts in-app and archive approved or rejected proofs.',
      href: '/admin/proofs',
      icon: CreditCard,
      iconClass: 'bg-amber-500/15 text-amber-300',
    },
    {
      title: 'KYC Verification Queue',
      description: 'Open government IDs and address documents in-app and approve accounts.',
      href: '/admin/kyc',
      icon: FileCheck2,
      iconClass: 'bg-[rgba(215,182,97,0.18)] text-gold',
    },
    {
      title: 'Investor Balances',
      description: 'Credit confirmed deposits or adjust individual investor wallet balances.',
      href: '/admin/balances',
      icon: Wallet,
      iconClass: 'bg-emerald-500/15 text-emerald-300',
    },
    {
      title: 'Manage Investment Plans',
      description: 'Configure minimum deposits, stated ROI percentages, durations, and active status.',
      href: '/admin/plans',
      icon: Gem,
      iconClass: 'bg-blue-500/15 text-blue-300',
    },
    {
      title: 'Payment Methods & Support',
      description: 'Update bank transfer accounts, BTC/USDT addresses, and support links.',
      href: '/admin/payment-methods',
      icon: Landmark,
      iconClass: 'bg-cyan-500/15 text-cyan-300',
    },
  ]

  const pendingItems: Array<{
    id: string
    kind: string
    title: string
    subtitle: string
    amount: string
    href: string
  }> = [
    ...(pendingProofsQ.data ?? []).slice(0, 3).map((p) => ({
      id: `proof-${p.id}`,
      kind: 'Payment Proof',
      title: p.userEmail || p.userId,
      subtitle: `${String(p.method).toUpperCase()} · ${new Date(p.createdAt).toLocaleDateString()}`,
      amount: formatUsd(p.amountUsd),
      href: '/admin/proofs',
    })),
    ...(pendingInvQ.data ?? []).slice(0, 3).map((inv) => ({
      id: `inv-${inv.id}`,
      kind: 'Investment',
      title: inv.userEmail || inv.userId,
      subtitle: `${inv.planName} · ${new Date(inv.createdAt).toLocaleDateString()}`,
      amount: formatUsd(inv.amountUsd),
      href: '/admin/approvals',
    })),
    ...(pendingWithdrawalsQ.data ?? []).slice(0, 3).map((w) => ({
      id: `wd-${w.id}`,
      kind: 'Withdrawal',
      title: w.userEmail || w.userId,
      subtitle: new Date(w.createdAt).toLocaleDateString(),
      amount: formatUsd(w.amountUsd),
      href: '/admin/withdrawals',
    })),
  ].slice(0, 6)

  return (
    <div className="space-y-8 text-slate-100">
      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-slate-50 sm:text-4xl">
            Dashboard overview
          </h1>
          <p className="text-sm text-slate-400">
            Manage investors, KYC reviews, payment proofs, and gold plans from one place.
          </p>
          {lastRefreshedAt ? (
            <p className="text-xs text-slate-500">
              Last refreshed: {lastRefreshedAt.toLocaleTimeString()}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/announcements"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#1f304d] bg-[#0a1426] px-4 text-sm font-medium text-slate-200 transition hover:bg-[#11213b] hover:text-white"
          >
            <Bell className="h-4 w-4 text-gold" />
            Broadcast
          </Link>
          <button
            type="button"
            onClick={() => void handleRefresh()}
            disabled={refreshing || metricsQ.isFetching}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#1f304d] bg-[#0a1426] px-4 text-sm font-medium text-slate-100 transition hover:bg-[#11213b] disabled:opacity-60"
          >
            <RefreshCw className={cn('h-4 w-4 text-gold', (refreshing || metricsQ.isFetching) && 'animate-spin')} />
            Refresh
          </button>
        </div>
      </div>

      {!isSupabaseConfigured ? (
        <div className="rounded-2xl border border-[#18263b] bg-[#0b1628] p-6 text-sm text-slate-300">
          {uiCopy.emptyStateBackendDescription}
        </div>
      ) : metricsQ.isError ? (
        <EmptyState
          icon={<Activity className="h-5 w-5 text-gold" />}
          title="Unable to load admin metrics"
          description={userFacingErrorMessage(metricsQ.error)}
        />
      ) : null}

      {/* Stat Cards Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {metricsQ.isLoading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-2xl" />)
          : statCards.map((s) => {
              const Icon = s.icon
              const displayValue = s.isBalance && balanceHidden ? '••••••' : s.value
              return (
                <div
                  key={s.label}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#18263b] bg-[#0b1628] p-5 shadow-[0_18px_50px_rgba(2,6,23,0.32)] transition-colors hover:border-[rgba(215,182,97,0.35)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={s.href}
                      className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl', s.iconClass)}
                    >
                      <Icon className="h-5 w-5" />
                    </Link>
                    {s.isBalance ? (
                      <button
                        type="button"
                        onClick={toggleBalanceHidden}
                        aria-label={balanceHidden ? 'Show balances' : 'Hide balances'}
                        title={balanceHidden ? 'Show balances' : 'Hide balances'}
                        className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-slate-100"
                      >
                        {balanceHidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    ) : null}
                  </div>
                  <Link to={s.href} className="mt-4 block">
                    <p className="text-xs font-medium text-slate-400">{s.label}</p>
                    <p
                      className={cn(
                        'mt-1 font-display font-semibold leading-snug text-slate-50 tabular-nums',
                        s.isBalance ? 'text-lg sm:text-xl' : 'text-2xl',
                      )}
                    >
                      {displayValue}
                    </p>
                  </Link>
                </div>
              )
            })}
      </div>

      {/* 2-Column Platform Management + Pending Review Queue */}
      <div className="grid gap-6 xl:grid-cols-[1.18fr_0.82fr]">
        {/* Left: Platform Management */}
        <div className="rounded-2xl border border-[#18263b] bg-[#0a1527] p-6 shadow-[0_18px_50px_rgba(2,6,23,0.32)]">
          <div className="mb-5">
            <h2 className="font-display text-xl font-semibold text-slate-50 sm:text-2xl">
              Platform management
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Quick shortcuts for the operations you review and manage most.
            </p>
          </div>
          <div className="space-y-3">
            {quickLinks.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className="group block rounded-2xl border border-[#18263b] bg-[#06111f] p-4 transition-colors hover:border-[rgba(215,182,97,0.3)] hover:bg-[#0b1a30]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={cn(
                          'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                          item.iconClass,
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-50 group-hover:text-gold">{item.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-gold" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Right: Live Pending Queue */}
        <div className="rounded-2xl border border-[#18263b] bg-[#0a1527] p-6 shadow-[0_18px_50px_rgba(2,6,23,0.32)]">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-slate-50 sm:text-2xl">
                Pending Queue
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Latest proofs, plans, and withdrawals waiting for action.
              </p>
            </div>
            <Badge tone={pendingItems.length ? 'warning' : 'success'}>
              {pendingItems.length ? `${pendingItems.length} open` : 'Clear'}
            </Badge>
          </div>

          {pendingInvQ.isLoading || pendingProofsQ.isLoading || pendingWithdrawalsQ.isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-20 rounded-2xl" />
              <Skeleton className="h-20 rounded-2xl" />
              <Skeleton className="h-20 rounded-2xl" />
            </div>
          ) : pendingItems.length ? (
            <div className="space-y-3">
              {pendingItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.href}
                  className="group block rounded-2xl border border-[#18263b] bg-[#06111f] p-4 transition-colors hover:border-[rgba(215,182,97,0.3)] hover:bg-[#0b1a30]"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Badge tone="warning">{item.kind}</Badge>
                      </div>
                      <p className="mt-2 truncate text-sm font-medium text-slate-100">{item.title}</p>
                      <p className="mt-0.5 text-xs text-slate-400">{item.subtitle}</p>
                    </div>
                    <div className="sm:text-right">
                      <p className="font-display text-sm font-semibold text-gold tabular-nums">{item.amount}</p>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400 group-hover:text-slate-200">
                        Review <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#18263b] bg-[#06111f] px-6 py-12 text-center">
              <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold text-slate-100">All queues are clear</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                No pending proofs, investment requests, or withdrawals need attention right now.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
