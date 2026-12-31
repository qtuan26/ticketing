import { useCallback, useEffect, useState } from 'react'

export type Zone = 'VIP' | 'PREMIUM' | 'STANDARD'
export type Seat = { id: string; code: string; price: number; zone: Zone; status: 'AVAILABLE' | 'HELD' | 'SOLD' }
export type Layout = { stageLabel: string; curve: number; blocks: number; seats: Seat[] }

export const ZONES: Record<Zone, { label: string; style: string }> = {
  VIP: { label: 'VIP', style: 'border-amber-400 bg-amber-400/20 text-amber-200' },
  PREMIUM: { label: 'Premium', style: 'border-violet-400 bg-violet-400/20 text-violet-200' },
  STANDARD: { label: 'Thường', style: 'border-sky-400 bg-sky-400/15 text-sky-200' },
}

export function useSeats(slug: string) {
  const [layout, setLayout] = useState<Layout>()
  const [error, setError] = useState(false)
  const reload = useCallback(() => {
    fetch(`/api/bookings/events/${slug}/seats`)
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
      .then((data) => { setLayout(data); setError(false) })
      .catch(() => setError(true))
  }, [slug])
  useEffect(() => {
    reload()
    const timer = setInterval(reload, 5000)
    return () => clearInterval(timer)
  }, [reload])
  return { layout, error, reload }
}
