import { useEffect, useState } from 'react'

export type Booking = { id: string; totalAmount: number; expiresAt: string }

const csrf = () => decodeURIComponent(document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] ?? '')

export function useBooking(slug: string, onChange: () => void) {
  const [booking, setBooking] = useState<Booking | null>(null)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    fetch(`/api/bookings/current?eventSlug=${slug}`).then((r) => (r.status === 200 ? r.json() : null)).then(setBooking, () => {})
  }, [slug])

  async function send(url: string, init: RequestInit) {
    setBusy(true)
    setMessage('')
    const res = await fetch(url, { ...init, headers: { 'X-XSRF-TOKEN': csrf(), ...init.headers } }).catch(() => null)
    setBusy(false)
    onChange()
    if (!res?.ok) setMessage(res?.status === 409 ? 'Ghế vừa có người giữ, bạn chọn ghế khác nhé.' : 'Chưa thực hiện được, bạn thử lại.')
    return res?.ok ? res : null
  }

  async function hold(seatIds: string[]) {
    const res = await send('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
      body: JSON.stringify({ eventSlug: slug, seatIds }),
    })
    if (res) setBooking(await res.json())
  }

  async function cancel() {
    if (booking && (await send(`/api/bookings/${booking.id}`, { method: 'DELETE' }))) setBooking(null)
  }

  return { booking, message, busy, hold, cancel, clear: () => setBooking(null) }
}
