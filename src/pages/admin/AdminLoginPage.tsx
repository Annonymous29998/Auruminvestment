import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  Eye,
  EyeOff,
  FileCheck2,
  Lock,
  LogIn,
  Mail,
  Shield,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react'
import { LoadingScreen } from '@/components/ui/LoadingScreen'
import { useAuth } from '@/features/auth/AuthProvider'
import { getAdminEmailAllowList } from '@/lib/env'
import { useToastStore } from '@/stores/toastStore'
import { cn } from '@/lib/utils'

const portalHighlights = [
  { label: 'Users & KYC', icon: FileCheck2 },
  { label: 'Payment Proofs', icon: Wallet },
  { label: 'Balances & Plans', icon: BarChart3 },
  { label: 'Control Users', icon: Users },
] as const

const ADMIN_LOGIN_DESKTOP_IMAGE = '/images/admin/aurum-admin-login-desktop.jpg'

export function AdminLoginPage() {
  const toast = useToastStore((s) => s.push)
  const { user, signIn, loading: authBooting } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberDevice, setRememberDevice] = useState(true)
  const [loading, setLoading] = useState(false)
  const [adminLoginPending, setAdminLoginPending] = useState(false)

  useEffect(() => {
    if (authBooting) return
    if (!user) return
    const from = (location.state as { from?: string } | null)?.from
    if (user.role === 'admin') {
      window.setTimeout(() => setAdminLoginPending(false), 0)
      navigate(from?.startsWith('/admin') ? from : '/admin', { replace: true })
      return
    }
    if (!adminLoginPending) {
      toast({ tone: 'danger', title: 'Admin access required', message: 'This account is not an admin.' })
      navigate('/app', { replace: true })
    }
  }, [adminLoginPending, authBooting, location.state, navigate, toast, user])

  useEffect(() => {
    if (!adminLoginPending) return
    if (!user) return
    let cancelled = false
    let attempt = 0
    const tick = () => {
      if (cancelled) return
      if (user.role === 'admin') {
        window.setTimeout(() => setAdminLoginPending(false), 0)
        navigate('/admin', { replace: true })
        return
      }
      attempt += 1
      if (attempt >= 30) {
        window.setTimeout(() => setAdminLoginPending(false), 0)
        toast({
          tone: 'danger',
          title: 'Admin access required',
          message:
            'This account does not have administrator access. Sign in with an admin account, or ask your platform owner to grant access.',
        })
        navigate('/app', { replace: true })
        return
      }
      window.setTimeout(tick, 200)
    }
    window.setTimeout(tick, 0)
    return () => {
      cancelled = true
    }
  }, [adminLoginPending, navigate, toast, user])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    let ok = false
    try {
      const normalizedEmail = email.trim().toLowerCase()
      const allowList = getAdminEmailAllowList()
      if (allowList && !allowList.includes(normalizedEmail)) {
        toast({
          tone: 'danger',
          title: 'Admin access required',
          message: 'This email is not allowed to access the admin console.',
        })
        return
      }
      setAdminLoginPending(true)
      await signIn({ email: email.trim(), password })
      ok = true
      const from = (location.state as { from?: string } | null)?.from
      navigate(from?.startsWith('/admin') ? from : '/admin', { replace: true })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to sign in'
      toast({ tone: 'danger', title: 'Sign in failed', message })
    } finally {
      setLoading(false)
      if (!ok) setAdminLoginPending(false)
    }
  }

  if (authBooting) {
    return <LoadingScreen label="Verifying administrator session…" />
  }

  return (
    <div className="bg-[#050912] text-slate-100 max-lg:min-h-dvh lg:fixed lg:inset-0 lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(24rem,0.8fr)] lg:grid-rows-1 lg:overflow-hidden">
      {/* Left Hero Panel (Desktop) */}
      <section className="relative hidden min-h-0 overflow-hidden border-r border-[#16233a] bg-[#04070e] lg:block">
        <img
          src={ADMIN_LOGIN_DESKTOP_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center brightness-110 contrast-105"
          decoding="async"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#050810]/55 via-transparent to-[#3a2808]/25"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#050810]/75 via-[#050810]/35 to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#050810]/94 via-[#050810]/68 to-transparent"
          aria-hidden
        />

        <div className="relative z-10 flex h-full min-h-0 flex-col px-10 py-8 xl:px-14">
          {/* Top Brand Bar */}
          <div className="flex shrink-0 items-start justify-between gap-6">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--gold-light)_0%,var(--gold)_48%,var(--gold2)_100%)] text-[#090A0E] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_12px_28px_-6px_rgba(215,182,97,0.45)]">
                <span className="font-display text-sm font-bold tracking-tight">Au</span>
              </div>
              <div className="leading-tight">
                <div className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                  Aurum
                </div>
                <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold/85">
                  Investment
                </div>
              </div>
            </Link>
            <p className="max-w-[230px] text-right text-sm font-medium leading-snug text-white/80">
              Secure investment control. Stronger operations.
            </p>
          </div>

          {/* Bottom Hero Copy & Highlights */}
          <div className="mt-auto max-w-xl pb-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(215,182,97,0.35)] bg-[#050810]/60 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5" />
              Operations Command Center
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-white xl:text-5xl">
              Administrator <span className="aurum-text-gold-gradient">Portal</span>
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80 xl:text-base">
              Review KYC verifications, confirm payment proofs, adjust investor balances, and oversee gold
              investment tiers from one unified console.
            </p>

            <ul className="mt-7 grid max-w-xl grid-cols-4 gap-4">
              {portalHighlights.map(({ label, icon: Icon }) => (
                <li key={label} className="flex flex-col items-center gap-2 text-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(215,182,97,0.5)] bg-[#050810]/55 text-gold shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-sm">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-[11px] font-medium leading-tight text-white/90">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs text-white/45">
            <span>© {new Date().getFullYear()} Aurum Investment</span>
            <span>999.9 Fine Gold Custody & Desk</span>
          </div>
        </div>
      </section>

      {/* Right Login Card Panel */}
      <section className="flex min-h-0 max-lg:min-h-dvh items-center justify-center overflow-y-auto bg-[#070c17] px-4 py-8 sm:px-8 lg:py-6">
        <div className="my-auto w-full max-w-md">
          {/* Mobile Brand Header */}
          <div className="mb-7 flex justify-center lg:hidden">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--gold-light),var(--gold)_48%,var(--gold2))] text-[#090A0E]">
                <span className="font-display text-sm font-bold">Au</span>
              </div>
              <div className="leading-tight">
                <div className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                  Aurum
                </div>
                <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold/85">
                  Admin Portal
                </div>
              </div>
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#1a2942] bg-[#0b1324] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            <div className="aurum-hairline-gold h-px w-full opacity-80" aria-hidden />
            <div className="p-7 sm:p-8">
              <div className="mb-6 text-center">
                <span className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[rgba(215,182,97,0.3)] bg-[rgba(215,182,97,0.12)] text-gold">
                  <ShieldCheck className="h-5.5 w-5.5" aria-hidden />
                </span>
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-white">Welcome Back</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Sign in to access the administration dashboard.
                </p>
              </div>

              <form onSubmit={onSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400"
                  >
                    Admin Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      id="admin-email"
                      type="email"
                      autoComplete="username"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="admin@aurum.com"
                      className="h-11 w-full rounded-xl border border-[#1f304d] bg-[#070e1c] pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-[rgba(215,182,97,0.28)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="Enter your password"
                      className="h-11 w-full rounded-xl border border-[#1f304d] bg-[#070e1c] pl-10 pr-11 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-[rgba(215,182,97,0.28)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-400 sm:text-sm">
                    <input
                      type="checkbox"
                      checked={rememberDevice}
                      onChange={(e) => setRememberDevice(e.target.checked)}
                      className="h-4 w-4 rounded border-[#263a5c] bg-[#070e1c] accent-[#d7b661]"
                    />
                    Remember this device
                  </label>
                  <Link
                    to="/auth/forgot-password"
                    className="text-xs font-medium text-gold hover:underline sm:text-sm"
                  >
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={loading || adminLoginPending}
                  className={cn(
                    'mt-1 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-[#090A0E] transition-all',
                    'bg-[linear-gradient(135deg,var(--gold-light)_0%,var(--gold)_48%,var(--gold2)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_30px_-8px_rgba(215,182,97,0.4)]',
                    'hover:brightness-105 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-65',
                  )}
                >
                  <LogIn className="h-4 w-4" aria-hidden />
                  {loading ? 'Signing in…' : adminLoginPending ? 'Checking access…' : 'Secure Login'}
                </button>
              </form>

              <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <Lock className="h-3.5 w-3.5 text-gold/80" aria-hidden />
                Authorized Personnel Only
              </p>

              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[rgba(215,182,97,0.2)] bg-[rgba(215,182,97,0.06)] px-3.5 py-2.5 text-xs leading-relaxed text-slate-300">
                <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                <p>This is a secured area. Unauthorized access is prohibited.</p>
              </div>
            </div>
          </div>

          <div className="mt-5 text-center">
            <Link to="/" className="text-sm text-slate-400 transition-colors hover:text-gold">
              Back to public website
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
