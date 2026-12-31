import { useEffect, useState } from 'react'

type ApiEvent = { slug: string; title: string; category: string; description: string; startsAt: string; venue: string; price: number }
export type Event = ApiEvent & { date: string; time: string }

const zone = { timeZone: 'Asia/Ho_Chi_Minh' } as const

function toEvent(e: ApiEvent): Event {
  const d = new Date(e.startsAt)
  return {
    ...e,
    date: d.toLocaleDateString('vi-VN', { ...zone, day: '2-digit', month: '2-digit', year: 'numeric' }).replaceAll('/', '.'),
    time: d.toLocaleTimeString('vi-VN', { ...zone, hour: '2-digit', minute: '2-digit' }),
  }
}

export function useEvents() {
  const [events, setEvents] = useState<Event[]>()
  const [error, setError] = useState(false)
  useEffect(() => {
    fetch('/api/events')
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
      .then((list: ApiEvent[]) => setEvents(list.map(toEvent)))
      .catch(() => setError(true))
  }, [])
  return { events, error }
}

export const money = (v: number) => v.toLocaleString('vi-VN') + 'đ'
export const cover = 'bg-[radial-gradient(circle_at_70%_20%,#14e06e66,transparent_60%),linear-gradient(#0f1c14,#050705)]'
