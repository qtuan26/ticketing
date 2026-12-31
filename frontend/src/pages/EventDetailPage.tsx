import { Link, useParams } from 'react-router-dom'
import { cover, money, useEvents } from '../features/events/data'

export default function EventDetailPage() {
  const { slug } = useParams()
  const { events, error } = useEvents()
  if (!events && !error) return <main className="p-10">Đang tải…</main>
  const e = events?.find((x) => x.slug === slug)
  if (!e) return <main className="p-10">Không tìm thấy sự kiện. <Link to="/" className="underline">Về trang chủ</Link></main>
  const info = [['Thời gian', `${e.date} · ${e.time}`], ['Địa điểm', e.venue], ['Giá vé', `Từ ${money(e.price)}`], ['Ban tổ chức', 'Chốt Live']]
  return (
    <main className="min-h-screen bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:grid-cols-[360px_1fr]">
        <div className={`aspect-[4/5] rounded-3xl ${cover}`} />
        <div>
          <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase text-ink">{e.category}</span>
          <h1 className="mt-4 font-display text-5xl font-bold">{e.title}</h1>
          <p className="mt-4 text-white/60">{e.description}</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            {info.map(([k, v]) => (
              <div key={k}><dt className="text-xs uppercase tracking-widest text-white/40">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
          </dl>
          <Link to={`/su-kien/${e.slug}/chon-ghe`} className="mt-10 inline-block rounded-full bg-brand px-8 py-3 font-semibold text-ink">Chọn ghế</Link>
        </div>
      </div>
    </main>
  )
}
