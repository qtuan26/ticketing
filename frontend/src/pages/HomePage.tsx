import EventList from '../features/events/EventList'
import HeroBanner from '../features/events/HeroBanner'
import SaleSchedule from '../features/events/SaleSchedule'

export default function HomePage() {
  return (
    <main>
      <div className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-7 px-4 py-8 lg:grid-cols-[1fr_380px]">
          <HeroBanner />
          <SaleSchedule />
        </div>
      </div>
      <EventList />
    </main>
  )
}
