import { useQuery } from '@tanstack/react-query'
import { fetchGoldSpotTicker } from '@/lib/goldSpotTicker'

function formatTickerPrice(symbol: string, price: number) {
  if (symbol === 'XAU/USD') {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }
  return price.toLocaleString('en-US', { maximumFractionDigits: 0 })
}

function TickerCard({
  symbol,
  price,
  changePct,
}: {
  symbol: string
  price: number
  changePct: number
}) {
  const positive = changePct >= 0
  return (
    <div className="min-w-[220px] shrink-0 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/[0.08]">
      <div className="flex items-center justify-between gap-2">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">{symbol}</div>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
            positive ? 'bg-emerald-400/12 text-emerald-300' : 'bg-rose-400/12 text-rose-300'
          }`}
        >
          {positive ? '+' : ''}
          {changePct.toFixed(2)}%
        </span>
      </div>
      <div className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-white/95 tabular-nums">
        {formatTickerPrice(symbol, price)}
      </div>
    </div>
  )
}

export function GoldTicker() {
  const q = useQuery({
    queryKey: ['gold-spot-ticker'],
    queryFn: fetchGoldSpotTicker,
    staleTime: 60_000,
    refetchInterval: 120_000,
    retry: 1,
  })

  const quotes = q.data?.quotes ?? []
  const doubled = quotes.length ? [...quotes, ...quotes] : []

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-3xl aurum-glass">
      <div className="flex flex-wrap items-center gap-2.5 border-b border-white/[0.08] px-6 py-4">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
        </span>
        <div className="font-display text-sm font-semibold text-white/90">Live Gold Snapshot</div>
        {q.data?.asOfDate ? (
          <div className="ml-auto text-xs text-white/50 tabular-nums">Updated {q.data.asOfDate}</div>
        ) : null}
      </div>

      <div className="relative py-5">
        {q.isLoading ? (
          <div className="flex gap-3 overflow-hidden px-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="min-w-[220px] shrink-0 animate-pulse rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/[0.08]"
              >
                <div className="h-3 w-20 rounded bg-white/10" />
                <div className="mt-4 h-6 w-32 rounded bg-white/10" />
              </div>
            ))}
          </div>
        ) : q.isError || !doubled.length ? (
          <div className="px-6 py-3 text-sm text-white/60">
            Live prices are temporarily unavailable. Market history may still load from cache.
          </div>
        ) : (
          <div className="aurum-gold-marquee-mask">
            <div className="aurum-gold-marquee-track flex gap-3 px-4">
              {doubled.map((item, i) => (
                <TickerCard key={`${item.symbol}-${i}`} {...item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
