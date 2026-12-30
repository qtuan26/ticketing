import { useState } from 'react'
import { EVENTS } from './data'
import EventCard from './EventCard'

export default function EventList() {
  const [category, setCategory] = useState('Tất cả')
  const categories = ['Tất cả', ...new Set(EVENTS.map((e) => e.category))]
  const shown = EVENTS.filter((e) => category === 'Tất cả' || e.category === category)
  return (
    <section id="su-kien" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12">
      <h2 className="font-display text-4xl font-bold">Sự kiện đang chờ bạn</h2>
      <div className="mt-6 flex flex-wrap gap-3">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`rounded-full border px-4 py-2 text-sm font-medium ${c === category ? 'border-brand bg-brand' : 'border-black/10'}`}>{c}</button>
        ))}
      </div>
      <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((e) => <EventCard key={e.slug} event={e} />)}
      </div>
    </section>
  )
}
