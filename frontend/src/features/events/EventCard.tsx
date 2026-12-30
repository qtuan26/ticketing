import { Link } from 'react-router-dom'
import { cover, money, type Event } from './data'

export default function EventCard({ event }: { event: Event }) {
  const [day, month] = event.date.split('.')
  return (
    <Link to={`/su-kien/${event.slug}`} className="group">
      <div className={`aspect-[4/5] rounded-3xl p-3 ${cover}`}>
        <div className="w-14 overflow-hidden rounded-2xl bg-white text-center">
          <p className="bg-brand text-xs font-semibold">T.{month}</p>
          <p className="font-display text-xl font-bold">{day}</p>
        </div>
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-brand-deep">{event.category}</p>
      <h3 className="mt-2 font-display text-lg font-bold group-hover:text-brand-deep">{event.title}</h3>
      <p className="mt-1 text-sm text-black/50">{event.date} · {event.time}<br />{event.venue}</p>
      <p className="mt-3 text-sm">Từ <b>{money(event.price)}</b></p>
    </Link>
  )
}
