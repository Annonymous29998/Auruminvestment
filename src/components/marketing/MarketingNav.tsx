import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { AurumMark } from '@/components/marketing/AurumMark'
import { useAuth } from '@/features/auth/AuthProvider'

const links = [
  { to: '/#how-it-works', label: 'How It Works', hash: '#how-it-works' },
  { to: '/#about', label: 'About', hash: '#about' },
  { to: '/#faq', label: 'FAQ', hash: '#faq' },
  { to: '/#contact', label: 'Contact', hash: '#contact' },
]

export function MarketingNav() {
  const { user } = useAuth()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isInvestor = Boolean(user && user.role !== 'admin')
  const cta = useMemo(() => {
    if (isInvestor) return { to: '/app', label: 'Dashboard' }
    return { to: '/auth/signup', label: 'Get Started' }
  }, [isInvestor])

  return (
    <header
      className={[
        'fixed left-0 top-0 z-50 w-full border-b backdrop-blur-2xl transition-all duration-200',
        scrolled
          ? 'border-white/[0.09] bg-[#07080D]/85 shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
          : 'border-white/[0.05] bg-[#07080D]/55',
      ].join(' ')}
    >
      <div className="aurum-container">
        <div className="relative flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AurumMark />
          </div>

          <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
            <div className="inline-flex items-center gap-1 rounded-full bg-white/[0.045] p-1 ring-1 ring-white/[0.09]">
              {links.map((l) => {
                const active = location.pathname === '/' && location.hash === l.hash
                return (
                  <Link
                    key={l.to}
                    to={l.to}
                    aria-current={active ? 'page' : undefined}
                    className={[
                      'inline-flex h-8.5 items-center justify-center rounded-full px-4 text-[13px] font-medium transition-all duration-150',
                      active
                        ? 'bg-white/[0.11] text-white ring-1 ring-white/[0.14]'
                        : 'text-white/68 hover:bg-white/[0.06] hover:text-white',
                    ].join(' ')}
                  >
                    {l.label}
                  </Link>
                )
              })}
            </div>
          </nav>

          <div className="flex items-center gap-2.5">
            {!isInvestor ? (
              <Link to="/auth/login" className="hidden sm:block">
                <Button variant="ghost" size="sm" className="h-10 px-4 text-white/80 hover:text-white">
                  Log in
                </Button>
              </Link>
            ) : null}
            <Link to={cta.to} className="hidden sm:block">
              <Button variant="primary" size="sm" className="h-10 rounded-xl px-4">
                {cta.label} <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white/[0.06] text-white/85 ring-1 ring-white/[0.1] transition hover:bg-white/[0.12] hover:text-white md:hidden"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-60 bg-black/80 backdrop-blur-md md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 24, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-3 top-3 w-[min(360px,calc(100vw-1.5rem))] overflow-hidden rounded-3xl bg-[#0B0D14]/96 shadow-[0_24px_80px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.12]"
            >
              <div className="aurum-hairline-gold h-px w-full opacity-75" aria-hidden />
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                <div className="font-display text-sm font-semibold text-white/90">Navigation</div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/[0.06] text-white/80 ring-1 ring-white/[0.1]"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="px-5 py-5">
                <div className="space-y-1.5">
                  {links.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="flex h-12 items-center justify-between rounded-2xl bg-white/[0.04] px-4 text-sm font-medium text-white/85 ring-1 ring-white/[0.08] transition hover:bg-white/[0.08] hover:text-white"
                    >
                      {l.label}
                      <ArrowRight className="h-4 w-4 text-gold/75" />
                    </Link>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-1 gap-2.5">
                  <Link to={cta.to} onClick={() => setOpen(false)}>
                    <Button variant="primary" className="w-full">
                      {cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  {!isInvestor ? (
                    <Link to="/auth/login" onClick={() => setOpen(false)}>
                      <Button variant="secondary" className="w-full">
                        Log in
                      </Button>
                    </Link>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
