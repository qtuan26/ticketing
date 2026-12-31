import { useState } from 'react'
import { useEvents } from './data'
import EventCard from './EventCard'

export default function EventList() {
  const { events, error } = useEvents()
  const [category, setCategory] = useState('Tất cả')
  const categories = ['Tất cả', ...new Set(events?.map((e) => e.category))]
  const shown = events?.filter((e) => category === 'Tất cả' || e.category === category)
  return (
    <section id="su-kien" className="w-full scroll-mt-20 px-4 py-12 sm:px-10">
      <h2 className="font-display text-4xl font-bold">Sự kiện đang chờ bạn</h2>
      <div className="mt-6 flex flex-wrap gap-3">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`rounded-full border px-4 py-2 text-sm font-medium ${c === category ? 'border-brand bg-brand' : 'border-black/10'}`}>{c}</button>
        ))}
      </div>
      {error && <p className="mt-8">Chưa tải được sự kiện, bạn thử lại sau nhé.</p>}
      {!error && !shown && <p className="mt-8 text-black/50">Đang tải…</p>}
      <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {shown?.map((e) => <EventCard key={e.slug} event={e} />)}
      </div>
    </section>
  )
}
