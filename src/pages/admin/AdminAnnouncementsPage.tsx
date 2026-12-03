import { useState } from 'react'
import type { FormEvent } from 'react'
import { Bell, Send } from 'lucide-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { adminListAnnouncements, adminSendAnnouncement } from '@/lib/api'
import { isSupabaseConfigured } from '@/lib/env'
import { uiCopy } from '@/lib/uiCopy'
import { useToastStore } from '@/stores/toastStore'

export function AdminAnnouncementsPage() {
  const toast = useToastStore((s) => s.push)
  const qc = useQueryClient()
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')

  const recentQ = useQuery({
    queryKey: ['admin', 'announcements'],
    queryFn: adminListAnnouncements,
    enabled: isSupabaseConfigured,
    retry: 0,
  })

  const m = useMutation({
    mutationFn: () => adminSendAnnouncement({ title, message }),
    onSuccess: async ({ recipientCount }) => {
      toast({
        tone: 'success',
        title: 'Announcement sent',
        message:
          recipientCount > 0
            ? `Delivered as an unread notification to ${recipientCount} investor account${recipientCount === 1 ? '' : 's'}.`
            : 'Saved to announcements.',
      })
      setTitle('')
      setMessage('')
      await qc.invalidateQueries({ queryKey: ['admin', 'announcements'] })
    },
    onError: (err) => {
      const msg = err instanceof Error ? err.message : 'Unable to send'
      toast({ tone: 'danger', title: 'Failed', message: msg })
    },
  })

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!isSupabaseConfigured) {
      toast({ tone: 'warning', title: uiCopy.toastBackendTitle, message: uiCopy.toastBackendMessage })
      return
    }
    if (!title.trim() || !message.trim()) {
      toast({ tone: 'warning', title: 'Missing fields', message: 'Add a title and message.' })
      return
    }
    m.mutate()
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Announcements"
        subtitle="Broadcast platform-wide notifications to all investor accounts in real time."
      />
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-0">
          <CardTitle className="text-base">New announcement</CardTitle>
          <Bell className="h-5 w-5 text-gold" />
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Scheduled maintenance update"
              />
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-32 w-full rounded-2xl bg-white/6 px-4 py-3 text-sm text-white/90 ring-1 ring-white/12 placeholder:text-white/45 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(215,182,97,0.35)]"
                placeholder="Write a clear, compliant message."
              />
            </div>
            <Button type="submit" variant="primary" className="w-full" disabled={m.isPending}>
              <Send className="h-4 w-4" />
              {m.isPending ? 'Broadcasting…' : 'Send announcement to all users'}
            </Button>
            <div className="text-xs text-white/55">
              All investor accounts immediately receive this broadcast in their Notifications inbox with an unread
              badge on the bell icon.
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-0">
          <CardTitle className="text-base">Recent broadcasts</CardTitle>
          <span className="text-xs text-white/45">{recentQ.data?.length ?? 0} sent</span>
        </CardHeader>
        <CardContent className="pt-5">
          {recentQ.data?.length ? (
            <div className="space-y-3">
              {recentQ.data.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-white/92">{item.title}</div>
                    <div className="text-xs text-white/45">{new Date(item.createdAt).toLocaleString()}</div>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/68">{item.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-white/50">No announcements sent yet.</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
