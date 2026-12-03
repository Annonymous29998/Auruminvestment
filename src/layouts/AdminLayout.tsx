import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileCheck2,
  Gem,
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  Send,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react'
import { useAuth } from '@/features/auth/AuthProvider'
import { useToastStore } from '@/stores/toastStore'
import { cn } from '@/lib/utils'

type NavItem = {
  href: string
  label: string
  icon: typeof LayoutDashboard
  end?: boolean
}

type NavGroup = {
  heading: string
  items: NavItem[]
}

const navGroups: NavGroup[] = [
  {
    heading: 'Overview',
    items: [
      { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { href: '/admin/users', label: 'Users', icon: Users },
    ],
  },
  {
    heading: 'Compliance & Review',
    items: [
      { href: '/admin/approvals', label: 'Approvals', icon: ShieldCheck },
      { href: '/admin/proofs', label: 'Payment Proofs', icon: CreditCard },
      { href: '/admin/kyc', label: 'KYC Review', icon: FileCheck2 },
      { href: '/admin/withdrawals', label: 'Withdrawals', icon: Send },
    ],
  },
  {
    heading: 'Capital & Platform',
    items: [
      { href: '/admin/balances', label: 'Balances', icon: Wallet },
      { href: '/admin/plans', label: 'Manage Plans', icon: Gem },
      { href: '/admin/payment-methods', label: 'Payment Methods', icon: Landmark },
      { href: '/admin/announcements', label: 'Announcements', icon: Bell },
    ],
  },
]

const allNavItems = navGroups.flatMap((g) => g.items)

function getInitials(name: string) {
  const cleaned = name.trim()
  if (!cleaned) return 'AD'
  const parts = cleaned.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  return cleaned.slice(0, 2).toUpperCase()
}

export function AdminLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [desktopSidebarCollapsed, setDesktopSidebarCollapsed] = useState(false)
  const [hoverTooltip, setHoverTooltip] = useState<{ label: string; top: number } | null>(null)
  const { user, signOut } = useAuth()
  const toast = useToastStore((s) => s.push)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!mobileSidebarOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileSidebarOpen])

  const displayName = user?.fullName ?? user?.email ?? 'Administrator'
  const currentItem = allNavItems.find((item) =>
    item.end ? location.pathname === item.href : location.pathname.startsWith(item.href),
  )

  const showCollapsedTooltip = (event: React.MouseEvent<HTMLElement>, label: string) => {
    if (!desktopSidebarCollapsed) return
    const rect = event.currentTarget.getBoundingClientRect()
    setHoverTooltip({ label, top: rect.top + rect.height / 2 })
  }

  const hideCollapsedTooltip = () => setHoverTooltip(null)

  const onSignOut = async () => {
    setMobileSidebarOpen(false)
    try {
      await signOut()
      navigate('/admin/login', { replace: true })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to sign out'
      toast({ tone: 'danger', title: 'Sign out failed', message })
    }
  }

  return (
    <div className="min-h-dvh bg-[#040914] text-slate-100">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 border-r border-[#16233a] bg-[#060c18] text-slate-100 transition-[width,transform] duration-300 lg:translate-x-0',
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full',
          desktopSidebarCollapsed ? 'w-64 lg:w-20' : 'w-64',
        )}
      >
        <div className="flex h-full min-h-0 flex-col">
          {/* Sidebar Header */}
          <div
            className={cn(
              'border-b border-[#16233a]',
              desktopSidebarCollapsed ? 'px-3 py-5 lg:px-3' : 'p-5',
            )}
          >
            <div
              className={cn(
                'flex items-start justify-between gap-3',
                desktopSidebarCollapsed && 'lg:flex-col lg:items-center lg:justify-start',
              )}
            >
              <div
                className={cn(
                  'min-w-0',
                  desktopSidebarCollapsed && 'lg:flex lg:w-full lg:flex-col lg:items-center lg:gap-3',
                )}
              >
                <div className={cn(desktopSidebarCollapsed && 'lg:hidden')}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    Admin Panel
                  </p>
                  <Link to="/admin" className="mt-2.5 inline-flex items-center gap-2.5">
                    <div className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--gold-light)_0%,var(--gold)_48%,var(--gold2)_100%)] text-[#090A0E] shadow-[0_8px_22px_-6px_rgba(215,182,97,0.45)]">
                      <span className="font-display text-xs font-bold">Au</span>
                    </div>
                    <div className="leading-tight">
                      <div className="font-display text-sm font-semibold text-white">Aurum</div>
                      <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
                        Investment
                      </div>
                    </div>
                  </Link>
                </div>
                <Link
                  to="/admin"
                  className={cn(
                    'hidden items-center justify-center rounded-xl bg-[linear-gradient(135deg,var(--gold-light),var(--gold)_48%,var(--gold2))] p-2 text-[#090A0E]',
                    desktopSidebarCollapsed && 'lg:inline-flex',
                  )}
                  title="Aurum Admin"
                >
                  <span className="font-display text-xs font-bold">Au</span>
                </Link>
              </div>

              <button
                type="button"
                onClick={() => {
                  hideCollapsedTooltip()
                  setDesktopSidebarCollapsed((c) => !c)
                }}
                className={cn(
                  'hidden h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#1f304d] bg-[#0a1426] text-slate-300 transition-colors hover:bg-[#10203a] hover:text-white lg:inline-flex',
                  desktopSidebarCollapsed && 'lg:order-first',
                )}
                aria-label={desktopSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {desktopSidebarCollapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileSidebarOpen(false)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-[#0d1a2e] hover:text-white lg:hidden"
                aria-label="Close sidebar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p
              className={cn(
                'mt-3 text-xs text-slate-500',
                desktopSidebarCollapsed && 'lg:hidden',
              )}
            >
              Dashboard management & operations
            </p>
          </div>

          {/* Navigation Groups */}
          <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto p-3.5">
            {navGroups.map((group) => (
              <div key={group.heading} className="space-y-1">
                <p
                  className={cn(
                    'px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500',
                    desktopSidebarCollapsed && 'lg:hidden',
                  )}
                >
                  {group.heading}
                </p>
                {group.items.map((item) => {
                  const Icon = item.icon
                  const active = item.end
                    ? location.pathname === item.href
                    : location.pathname === item.href || location.pathname.startsWith(`${item.href}/`)
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setMobileSidebarOpen(false)}
                      onMouseEnter={(e) => showCollapsedTooltip(e, item.label)}
                      onMouseLeave={hideCollapsedTooltip}
                      className={cn(
                        'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                        desktopSidebarCollapsed && 'lg:justify-center lg:px-0',
                        active
                          ? 'bg-[rgba(215,182,97,0.14)] text-[#f7e4a6] shadow-[inset_0_0_0_1px_rgba(215,182,97,0.28)]'
                          : 'text-slate-400 hover:bg-[#0d182b] hover:text-slate-100',
                      )}
                      title={desktopSidebarCollapsed ? item.label : undefined}
                    >
                      <Icon
                        className={cn(
                          'h-4 w-4 shrink-0',
                          active ? 'text-gold' : 'text-slate-500 group-hover:text-slate-200',
                        )}
                      />
                      <span className={cn('truncate', desktopSidebarCollapsed && 'lg:hidden')}>
                        {item.label}
                      </span>
                    </Link>
                  )
                })}
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="border-t border-[#16233a] p-4">
            <p
              className={cn(
                'mb-2.5 truncate px-2 text-xs text-slate-400',
                desktopSidebarCollapsed && 'lg:hidden',
              )}
            >
              {displayName} <span className="text-gold/80">(Admin)</span>
            </p>
            <button
              type="button"
              onClick={onSignOut}
              onMouseEnter={(e) => showCollapsedTooltip(e, 'Sign Out')}
              onMouseLeave={hideCollapsedTooltip}
              title={desktopSidebarCollapsed ? 'Sign Out' : undefined}
              className={cn(
                'flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-xl border border-[#1c2c47] bg-[#0a1426] px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-[#11213b] hover:text-white',
                desktopSidebarCollapsed ? 'justify-center px-0' : 'justify-start',
              )}
            >
              <LogOut className="h-4 w-4 shrink-0 text-slate-400" />
              <span className={cn(desktopSidebarCollapsed && 'lg:hidden')}>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Collapsed Sidebar Hover Tooltip */}
      {hoverTooltip && desktopSidebarCollapsed ? (
        <div
          className="pointer-events-none fixed left-[88px] z-[80] hidden -translate-y-1/2 items-center rounded-lg border border-[#22324a] bg-[#081624] px-2.5 py-1.5 text-xs font-medium text-slate-100 shadow-xl lg:flex"
          style={{ top: hoverTooltip.top }}
        >
          <span className="whitespace-nowrap">{hoverTooltip.label}</span>
        </div>
      ) : null}

      {/* Mobile Backdrop */}
      {mobileSidebarOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      ) : null}

      {/* Main Content Area */}
      <div
        className={cn(
          'flex min-h-dvh min-w-0 flex-col transition-[padding] duration-300',
          desktopSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64',
        )}
      >
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 border-b border-[#16233a] bg-[#070e1c]/95 px-4 backdrop-blur-xl lg:px-8">
          <button
            type="button"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#1f304d] bg-[#0a1426] text-slate-200 transition hover:bg-[#10203a] lg:hidden"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Show sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-lg font-semibold tracking-[-0.015em] text-slate-50 sm:text-xl">
              {currentItem?.label ?? 'Admin Dashboard'}
            </h1>
            <span className="hidden rounded-full border border-[rgba(215,182,97,0.28)] bg-[rgba(215,182,97,0.1)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold sm:inline-flex">
              Live
            </span>
          </div>

          <div className="flex-1" />

          <Link
            to="/admin/announcements"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1f304d] bg-[#0a1426] text-slate-300 transition hover:bg-[#10203a] hover:text-white"
            aria-label="Announcements"
          >
            <Bell className="h-4 w-4" />
          </Link>

          <div className="hidden items-center gap-2.5 rounded-xl border border-[#1f304d] bg-[#0a1426] py-1.5 pl-2 pr-3 sm:inline-flex">
            <span className="grid h-6.5 w-6.5 place-items-center rounded-lg bg-[rgba(215,182,97,0.16)] font-display text-[11px] font-bold text-gold">
              {getInitials(displayName)}
            </span>
            <span className="max-w-[160px] truncate text-xs font-medium text-slate-200">{displayName}</span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
