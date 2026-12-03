import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Bell, Check, CheckCheck } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { useAuth } from '@/features/auth/AuthProvider'
import { getNotifications, markAllNotificationsRead, markNotificationRead } from '@/lib/api'
import { cn } from '@/lib/utils'

export function NotificationsPage() {
  const { user } = useAuth()
  const qc = useQueryClient()
  const userId = user?.id ?? ''

  const q = useQuery({
    queryKey: ['notifications', userId],
    queryFn: () => getNotifications(userId),
    enabled: Boolean(userId),
    placeholderData: [],
    retry: 0,
  })

  const items = q.data ?? []
  const unreadIds = items.filter((n) => !n.read).map((n) => n.id)

  const markOne = useMutation({
    mutationFn: (notificationId: string) => markNotificationRead({ userId, notificationId }),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['notifications', userId] })
    },
  })

  const markAll = useMutation({
    mutationFn: () => markAllNotificationsRead({ userId, notificationIds: unreadIds }),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['notifications', userId] })
    },
  })

  return (
    <div>
      <PageHeader
        title="Notifications"
        subtitle="System alerts, announcements, and verification updates."
        right={
          unreadIds.length > 0 ? (
            <Button
              variant="secondary"
              size="sm"
              disabled={markAll.isPending}
              onClick={() => markAll.mutate()}
            >
              <CheckCheck className="h-4 w-4" />
              Mark all read ({unreadIds.length})
            </Button>
          ) : null
        }
      />

      {q.isError ? (
        <EmptyState
          icon={<Bell className="h-5 w-5 text-gold" />}
          title="Unable to load notifications"
          description="Please refresh the page."
        />
      ) : items.length ? (
        <div className="space-y-3">
          {items.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                if (!n.read && !markOne.isPending) markOne.mutate(n.id)
              }}
              className={cn(
                'rounded-3xl aurum-glass transition',
                !n.read && 'cursor-pointer ring-1 ring-[rgba(215,182,97,0.35)] hover:ring-[rgba(215,182,97,0.55)]',
              )}
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {!n.read ? (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-gold shadow-[0_0_8px_rgba(215,182,97,0.8)]" />
                      ) : null}
                      <div className="text-sm font-semibold text-white/95">{n.title}</div>
                    </div>
                    <div className="mt-2 text-sm leading-relaxed text-white/70">{n.message}</div>
                    <div className="mt-3 text-xs text-white/50">{new Date(n.createdAt).toLocaleString()}</div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Badge
                      tone={
                        n.tone === 'success'
                          ? 'success'
                          : n.tone === 'warning'
                            ? 'warning'
                            : n.tone === 'danger'
                              ? 'danger'
                              : n.read
                                ? 'neutral'
                                : 'warning'
                      }
                    >
                      {n.read ? 'READ' : 'NEW'}
                    </Badge>
                    {!n.read ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        aria-label="Mark as read"
                        onClick={(e) => {
                          e.stopPropagation()
                          markOne.mutate(n.id)
                        }}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Bell className="h-5 w-5 text-gold" />}
          title="No notifications"
          description="Verification updates and announcements will appear here."
        />
      )}
    </div>
  )
}
