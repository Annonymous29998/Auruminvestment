import { Bell, Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/features/auth/AuthProvider'
import { getNotifications } from '@/lib/api'
import { useUiStore } from '@/stores/uiStore'

function getInitials(name: string) {
  const cleaned = name.trim()
  if (!cleaned) return 'AU'
  const parts = cleaned.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  return cleaned.slice(0, 2).toUpperCase()
}

export function DashboardTopbar({ admin }: { admin?: boolean }) {
  const { user } = useAuth()
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)
  const [scrolled, setScrolled] = useState(false)

  const userId = user?.id ?? ''
  const notificationsQ = useQuery({
    queryKey: ['notifications', userId],
    queryFn: () => getNotifications(userId),
    enabled: !admin && Boolean(userId),
    staleTime: 15_000,
    retry: 0,
  })
  const unreadCount = admin ? 0 : (notificationsQ.data ?? []).filter((n) => !n.read).length

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const label = user?.fullName ?? user?.email ?? ''

  return (
    <div
      className={[
        'sticky top-0 z-40 border-b backdrop-blur-2xl transition-all duration-200',
        scrolled
          ? 'border-white/[0.1] bg-[#07080D]/88 shadow-[0_18px_48px_rgba(0,0,0,0.6)]'
          : 'border-white/[0.07] bg-[#07080D]/55',
      ].join(' ')}
    >
      <div className="aurum-container">
        <div className="flex h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleSidebar}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white/[0.06] text-white/85 ring-1 ring-white/[0.1] transition hover:bg-white/[0.12] hover:text-white md:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="font-display text-sm font-semibold tracking-[-0.015em] text-white/92">
                {admin ? 'Admin Console' : 'Investor Portal'}
              </div>
              <span className="hidden rounded-full bg-[rgba(215,182,97,0.12)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold ring-1 ring-[rgba(215,182,97,0.22)] sm:inline-flex">
                {admin ? 'Operations' : 'Live'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link to={admin ? '/admin/announcements' : '/app/notifications'}>
              <button
                type="button"
                className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white/[0.05] text-white/75 ring-1 ring-white/[0.09] transition hover:bg-white/[0.1] hover:text-white"
                aria-label={unreadCount > 0 ? `Notifications (${unreadCount} unread)` : 'Notifications'}
              >
                <Bell className="h-4.5 w-4.5" />
                {unreadCount > 0 ? (
                  <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--gold-light),var(--gold))] px-1 text-[10px] font-bold leading-none text-[#090A0E] shadow-[0_0_12px_rgba(215,182,97,0.65)] ring-2 ring-[#07080D]">
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                ) : null}
              </button>
            </Link>
            <Link
              to={admin ? '/admin' : '/app/profile'}
              className="hidden items-center gap-2.5 rounded-full bg-white/[0.05] py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-white/88 ring-1 ring-white/[0.09] transition hover:bg-white/[0.1] hover:ring-white/[0.16] sm:inline-flex"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[linear-gradient(135deg,rgba(215,182,97,0.26),rgba(180,136,41,0.1))] font-display text-[11px] font-semibold text-gold ring-1 ring-[rgba(215,182,97,0.3)]">
                {getInitials(label)}
              </span>
              <span className="max-w-[160px] truncate text-xs font-semibold text-white/85">{label}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
