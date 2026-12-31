import EventList from '../features/events/EventList'
import HeroBanner from '../features/events/HeroBanner'
import SaleSchedule from '../features/events/SaleSchedule'

export default function HomePage() {
  return (
    <main>
      <div className="bg-ink text-white">
        <div className="grid min-h-[calc(100svh-5rem)] w-full gap-7 px-4 py-8 sm:px-10 lg:grid-cols-[1fr_420px]">
          <HeroBanner />
          <SaleSchedule />
        </div>
      </div>
      <EventList />
    </main>
  )
}
