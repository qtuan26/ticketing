import { Bell } from 'lucide-react'

const SLOTS = [['19:00', 'Rào Rạt — Club Night', 'Vibe Club'], ['20:00', 'Mưa Ngâu Acoustic', 'Cà phê Đom Đóm'],
  ['21:00', 'Giấc Mộng Đêm Rằm', 'Nhà hát Thành phố'], ['22:00', 'Cười Xuyên Biên Giới', 'Rạp Cười']]

export default function SaleSchedule() {
  return (
    <aside className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-white/50">Lịch mở bán hôm nay</h2>
      <ul className="mt-3 divide-y divide-dashed divide-white/10">
        {SLOTS.map(([time, title, venue]) => (
          <li key={time} className="flex items-center gap-3 py-4">
            <b className="font-display text-xl text-brand">{time}</b>
            <div className="flex-1"><p className="font-semibold">{title}</p><p className="text-sm text-white/50">{venue}</p></div>
            <Bell className="size-4 text-white/60" />
          </li>
        ))}
      </ul>
    </aside>
  )
}
