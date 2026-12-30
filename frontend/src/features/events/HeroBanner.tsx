import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cover, EVENTS, money } from './data'

export default function HeroBanner() {
  const [i, setI] = useState(0)
  const e = EVENTS[i]
  return (
    <div className={`flex min-h-[460px] flex-col justify-end rounded-3xl p-8 ${cover}`}>
      <span className="w-fit rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase text-ink">{e.category}</span>
      <h1 className="mt-4 max-w-xl font-display text-5xl font-bold leading-tight">{e.title}</h1>
      <p className="mt-3 text-white/70">{e.venue} · {e.time} · {e.date}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link to={`/su-kien/${e.slug}`} className="rounded-full bg-brand px-6 py-3 font-semibold text-ink">Xem chi tiết ↗</Link>
        <span>Từ <b>{money(e.price)}</b></span>
        <div className="ml-auto flex gap-2">
          {EVENTS.map((x, n) => (
            <button key={x.slug} aria-label={x.title} onClick={() => setI(n)} className={`h-2 rounded-full ${n === i ? 'w-8 bg-brand' : 'w-3 bg-white/30'}`} />
          ))}
        </div>
      </div>
    </div>
  )
}
