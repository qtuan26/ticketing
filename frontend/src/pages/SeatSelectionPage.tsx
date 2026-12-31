import { useCallback, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import { LOGIN_URL, type User } from '../features/auth/useUser'
import { money } from '../features/events/data'
import Countdown from '../features/seats/Countdown'
import SeatLegend from '../features/seats/SeatLegend'
import SeatMap from '../features/seats/SeatMap'
import { useBooking } from '../features/seats/useBooking'
import { useSeats, ZONES } from '../features/seats/useSeats'

const MAX = 8
const primary = 'mt-5 w-full rounded-full bg-brand py-3 font-semibold disabled:opacity-40'

export default function SeatSelectionPage() {
  const { slug = '' } = useParams()
  const user = useOutletContext<User | null | undefined>()
  const { layout, error, reload } = useSeats(slug)
  const { booking, message, busy, hold, cancel, clear } = useBooking(slug, reload)
  const [selected, setSelected] = useState<string[]>([])
  const [limit, setLimit] = useState(false)
  const seats = layout?.seats
  const chosen = seats?.filter((s) => selected.includes(s.id) && s.status === 'AVAILABLE') ?? []
  const expired = useCallback(() => { clear(); setSelected([]); reload() }, [reload])

  const toggle = (id: string) => {
    const full = !selected.includes(id) && chosen.length >= MAX
    setLimit(full)
    if (!full) setSelected((cur) => cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id])
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link to={`/su-kien/${slug}`} className="text-sm font-semibold">← Trở lại sự kiện</Link>
      <h1 className="my-4 font-display text-3xl font-bold">Chọn ghế</h1>
      {user === null ? (
        <p><a href={LOGIN_URL} className="font-semibold underline">Đăng nhập</a> để chọn ghế.</p>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
          <section className="min-w-0 space-y-6">
            {error && <p>Chưa tải được sơ đồ ghế.</p>}
            {!error && !seats && <p>Đang tải…</p>}
            {layout && <SeatMap layout={layout} selected={booking ? [] : selected} locked={!!booking} onToggle={toggle} />}
            {seats && <SeatLegend seats={seats} />}
          </section>
          <aside className="rounded-3xl bg-mist p-6">
            {booking ? (
              <>
                <p className="text-sm">Ghế được giữ trong</p>
                <Countdown until={booking.expiresAt} onEnd={expired} />
                <p className="mt-4">Tổng: <b>{money(booking.totalAmount)}</b></p>
                <button className={primary} disabled>Thanh toán (sắp có)</button>
                <button onClick={() => { cancel(); setSelected([]) }} disabled={busy} className="mt-3 w-full text-sm underline">Hủy giữ ghế</button>
              </>
            ) : (
              <>
                <p className="text-sm text-black/50">Tối đa {MAX} ghế mỗi đơn</p>
                <ul className="my-4 space-y-2">
                  {chosen.map((s) => (
                    <li key={s.id} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-sm">
                      <span><b>{s.code}</b> · {ZONES[s.zone].label}</span>
                      <button aria-label={`Bỏ ghế ${s.code}`} onClick={() => toggle(s.id)}>✕</button>
                    </li>
                  ))}
                </ul>
                {!chosen.length && <p className="mb-3 text-sm">Chưa chọn ghế nào.</p>}
                {limit && <p role="alert" className="mb-3 text-sm text-orange-600">Mỗi đơn tối đa {MAX} ghế.</p>}
                <p>Tổng: <b>{money(chosen.reduce((t, s) => t + s.price, 0))}</b></p>
                <button className={primary} disabled={busy || !chosen.length} onClick={() => hold(chosen.map((s) => s.id))}>
                  {busy ? 'Đang giữ ghế…' : 'Giữ ghế'}
                </button>
              </>
            )}
            {message && <p role="alert" className="mt-4 text-sm text-red-600">{message}</p>}
          </aside>
        </div>
      )}
    </main>
  )
}
