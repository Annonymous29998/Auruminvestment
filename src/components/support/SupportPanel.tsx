import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Mail, MessageCircle, Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { getPaymentDisplaySettings, mergePaymentDisplayWithEnv } from '@/lib/api'
import { isSupabaseConfigured } from '@/lib/env'
import { hrefForTelegram, hrefForWhatsApp } from '@/lib/supportLinks'

export function SupportPanel() {
  const q = useQuery({
    queryKey: ['paymentDisplaySettings'],
    queryFn: getPaymentDisplaySettings,
    enabled: isSupabaseConfigured,
    staleTime: 60_000,
  })

  const display = useMemo(
    () => mergePaymentDisplayWithEnv(isSupabaseConfigured ? q.data ?? undefined : null),
    [q.data],
  )

  const wa = hrefForWhatsApp(display.whatsappLink)
  const tg = hrefForTelegram(display.telegramLink)
  const mail = display.supportEmail.trim()

  return (
    <div className="flex flex-col justify-between rounded-3xl aurum-glass p-6 sm:p-8">
      <div>
        <div className="aurum-eyebrow">Direct Support Desk</div>
        <div className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-white/95">
          {display.supportCardTitle}
        </div>
        <div className="mt-3 text-sm leading-relaxed text-white/65">{display.supportCardSubtitle}</div>
      </div>

      <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
        <a href={wa} target="_blank" rel="noreferrer">
          <Button variant="primary" className="w-full">
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </Button>
        </a>
        <a href={tg} target="_blank" rel="noreferrer">
          <Button variant="secondary" className="w-full">
            <Send className="h-4 w-4" />
            Telegram
          </Button>
        </a>
        <a href={mail ? `mailto:${mail}` : '#'}>
          <Button variant="secondary" className="w-full" disabled={!mail}>
            <Mail className="h-4 w-4" />
            Email
          </Button>
        </a>
      </div>
    </div>
  )
}
