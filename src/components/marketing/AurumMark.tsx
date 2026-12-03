import { Link } from 'react-router-dom'

export function AurumMark() {
  return (
    <Link to="/" className="group inline-flex items-center gap-3">
      <div className="relative grid h-10 w-10 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--gold-light)_0%,var(--gold)_48%,var(--gold2)_100%)] text-[#090A0E] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_14px_32px_-8px_rgba(215,182,97,0.42)] ring-1 ring-[rgba(240,215,140,0.45)] transition-transform duration-200 group-hover:scale-[1.03]">
        <div className="font-display text-sm font-bold tracking-tight">Au</div>
      </div>
      <div className="leading-tight">
        <div className="font-display text-[15px] font-semibold tracking-[-0.02em] text-white/95">Aurum</div>
        <div className="text-[11px] font-medium tracking-[0.12em] uppercase text-gold/80">Investment</div>
      </div>
    </Link>
  )
}
