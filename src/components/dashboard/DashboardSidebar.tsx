import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileCheck2,
  Gem,
  Landmark,
  LayoutDashboard,
  LogOut,
  Send,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Badge } from '@/components/ui/Badge'
import { useAuth } from '@/features/auth/AuthProvider'
import { getNotifications } from '@/lib/api'
import { useUiStore } from '@/stores/uiStore'
import { cn } from '@/lib/utils'
import { useToastStore } from '@/stores/toastStore'

type Mode = 'app' | 'admin'

type NavItem = {
  to: string
  label: string
  icon: typeof LayoutDashboard
  end?: boolean
}

const appLinks: NavItem[] = [
  { to: '/app', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/app/plans', label: 'Investment Plans', icon: Gem },
  { to: '/app/investments', label: 'Investments', icon: BarChart3 },
  { to: '/app/transactions', label: 'Transactions', icon: CreditCard },
  { to: '/app/withdrawals', label: 'Withdrawals', icon: Wallet },
  { to: '/app/payment-proofs', label: 'Payment Proofs', icon: ShieldCheck },
  { to: '/app/kyc', label: 'KYC Verification', icon: FileCheck2 },
  { to: '/app/notifications', label: 'Notifications', icon: Bell },
  { to: '/app/profile', label: 'Profile Settings', icon: Settings },
]

const adminLinks: NavItem[] = [
  { to: '/admin', label: 'Admin Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/approvals', label: 'Approvals', icon: ShieldCheck },
  { to: '/admin/proofs', label: 'Payment Proofs', icon: CreditCard },
  { to: '/admin/payment-methods', label: 'Payment Methods', icon: Landmark },
  { to: '/admin/kyc', label: 'KYC Review', icon: FileCheck2 },
  { to: '/admin/plans', label: 'Manage Plans', icon: Gem },
  { to: '/admin/balances', label: 'Balances', icon: Wallet },
  { to: '/admin/withdrawals', label: 'Withdrawals', icon: Send },
  { to: '/admin/announcements', label: 'Announcements', icon: Bell },
]

function getInitials(name: string) {
  const cleaned = name.trim()
  if (!cleaned) return 'AU'
  const parts = cleaned.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  return cleaned.slice(0, 2).toUpperCase()
}

export function DashboardSidebar({ mode }: { mode: Mode }) {
  const toast = useToastStore((s) => s.push)
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const sidebarOpen = useUiStore((s) => s.sidebarOpen)
  const closeSidebar = useUiStore((s) => s.closeSidebar)
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed)
  const toggleSidebarCollapsed = useUiStore((s) => s.toggleSidebarCollapsed)

  const links = mode === 'admin' ? adminLinks : appLinks
  const userId = user?.id ?? ''
  const notificationsQ = useQuery({
    queryKey: ['notifications', userId],
    queryFn: () => getNotifications(userId),
    enabled: mode === 'app' && Boolean(userId),
    staleTime: 15_000,
    retry: 0,
  })
  const unreadCount = mode === 'app' ? (notificationsQ.data ?? []).filter((n) => !n.read).length : 0
  const displayName = user?.fullName ?? user?.email ?? ''
  const initials = getInitials(displayName)

  const kycTone =
    user?.kycStatus === 'approved'
      ? 'success'
      : user?.kycStatus === 'pending'
        ? 'warning'
        : user?.kycStatus === 'rejected'
          ? 'danger'
          : 'neutral'

  const renderNav = (collapsed: boolean, showCollapseToggle: boolean) => {
    const onNavigate = () => {
      if (sidebarOpen) closeSidebar()
    }
    const onSignOut = async () => {
      if (sidebarOpen) closeSidebar()
      try {
        await signOut()
        navigate(mode === 'admin' ? '/admin/login' : '/auth/login', { replace: true })
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unable to sign out'
        toast({ tone: 'danger', title: 'Sign out failed', message })
      }
    }

    return (
      <div className="flex h-full flex-col">
        <div className={cn('px-4 py-4', collapsed && 'px-3')}>
          <div className={cn('flex items-center', collapsed ? 'flex-col gap-3' : 'justify-between')}>
            <Link to="/" className={cn('group inline-flex items-center gap-3', collapsed && 'flex-col')}>
              <div className="relative grid h-10 w-10 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--gold-light)_0%,var(--gold)_48%,var(--gold2)_100%)] text-[#090A0E] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_12px_28px_-6px_rgba(215,182,97,0.4)] ring-1 ring-[rgba(240,215,140,0.4)]">
                <div className="font-display text-sm font-bold tracking-tight">Au</div>
              </div>
              {collapsed ? null : (
                <div className="leading-tight">
                  <div className="font-display text-[15px] font-semibold tracking-[-0.02em] text-white/95">Aurum</div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-gold/80">
                    {mode === 'admin' ? 'Admin' : 'Investment'}
                  </div>
                </div>
              )}
            </Link>
            {showCollapseToggle ? (
              <button
                type="button"
                onClick={toggleSidebarCollapsed}
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/[0.05] text-white/70 ring-1 ring-white/[0.09] transition hover:bg-white/[0.1] hover:text-white"
              >
                {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </button>
            ) : null}
          </div>
        </div>

        {collapsed ? null : (
          <div className="px-4">
            <div className="rounded-2xl bg-white/[0.035] p-3.5 ring-1 ring-white/[0.08]">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,rgba(215,182,97,0.24),rgba(180,136,41,0.08))] font-display text-xs font-semibold text-gold ring-1 ring-[rgba(215,182,97,0.3)]">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-white/92">{displayName}</div>
                  <div className="text-[11px] text-white/50">
                    {mode === 'admin' ? 'Administrator' : 'Investor Account'}
                  </div>
                </div>
              </div>
              {mode === 'app' ? (
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-2.5 text-[11px]">
                  <span className="text-white/50">KYC Status</span>
                  <Badge tone={kycTone}>
                    {user?.kycStatus === 'approved'
                      ? 'Verified'
                      : user?.kycStatus === 'pending'
                        ? 'Pending'
                        : user?.kycStatus === 'rejected'
                          ? 'Rejected'
                          : 'Required'}
                  </Badge>
                </div>
              ) : null}
            </div>
          </div>
        )}

        <nav className={cn('mt-5 flex-1 overflow-y-auto pb-4', collapsed ? 'px-2.5' : 'px-3')}>
          {!collapsed ? (
            <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
              {mode === 'admin' ? 'Operations' : 'Portfolio'}
            </div>
          ) : null}
          <div className={cn('space-y-1', collapsed && 'space-y-1.5')}>
            {links.map((l) => {
              const Icon = l.icon
              return (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  title={l.label}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      'group relative flex h-10.5 items-center rounded-xl text-[13.5px] font-medium transition-all duration-150',
                      collapsed ? 'justify-center px-0' : 'gap-3 px-3',
                      isActive
                        ? 'bg-[linear-gradient(135deg,rgba(215,182,97,0.18),rgba(180,136,41,0.06))] font-semibold text-white ring-1 ring-[rgba(215,182,97,0.28)]'
                        : 'text-white/65 hover:bg-white/[0.05] hover:text-white',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && !collapsed ? (
                        <span
                          className="absolute left-0 top-2.5 bottom-2.5 w-0.5 rounded-r-full bg-gold"
                          aria-hidden
                        />
                      ) : null}
                      <Icon
                        className={cn(
                          'h-4.5 w-4.5 shrink-0 transition-colors',
                          isActive ? 'text-gold' : 'text-white/55 group-hover:text-white/90',
                        )}
                      />
                      <span className={cn(collapsed ? 'sr-only' : 'flex-1 truncate')}>{l.label}</span>
                      {l.to === '/app/notifications' && unreadCount > 0 ? (
                        collapsed ? (
                          <span
                            className="absolute top-2 right-2 h-2 w-2 rounded-full bg-gold shadow-[0_0_8px_rgba(215,182,97,0.8)]"
                            aria-hidden
                          />
                        ) : (
                          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[rgba(215,182,97,0.2)] px-1.5 text-[10px] font-bold text-gold ring-1 ring-[rgba(215,182,97,0.35)]">
                            {unreadCount > 99 ? '99+' : unreadCount}
                          </span>
                        )
                      ) : null}
                    </>
                  )}
                </NavLink>
              )
            })}
          </div>
        </nav>

        <div className={cn('border-t border-white/[0.08] p-4', collapsed && 'px-3')}>
          {collapsed ? (
            <button
              type="button"
              onClick={onSignOut}
              title="Sign out"
              aria-label="Sign out"
              className="inline-flex h-10.5 w-full cursor-pointer items-center justify-center rounded-xl bg-white/[0.05] text-white/75 ring-1 ring-white/[0.09] transition hover:bg-white/[0.1] hover:text-white"
            >
              <LogOut className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignOut}
              className="flex h-10.5 w-full cursor-pointer items-center justify-between rounded-xl bg-white/[0.05] px-4 text-sm font-medium text-white/78 ring-1 ring-white/[0.09] transition hover:bg-white/[0.1] hover:text-white"
            >
              <span className="inline-flex items-center gap-2.5">
                <LogOut className="h-4 w-4 text-white/55" />
                Sign out
              </span>
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <>
      <aside
        className={cn(
          'sticky top-0 hidden h-dvh shrink-0 border-r border-white/[0.08] bg-[#07090E]/80 backdrop-blur-2xl transition-[width] duration-200 md:block',
          sidebarCollapsed ? 'w-[80px]' : 'w-[280px]',
        )}
      >
        {renderNav(sidebarCollapsed, true)}
      </aside>
      <AnimatePresence>
        {sidebarOpen ? (
          <motion.div
            className="fixed inset-0 z-70 bg-black/75 backdrop-blur-md md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => closeSidebar()}
          >
            <motion.aside
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -24, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="h-dvh w-[min(300px,calc(100vw-3rem))] border-r border-white/[0.1] bg-[#090B11]/96 shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
            >
              {renderNav(false, false)}
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
