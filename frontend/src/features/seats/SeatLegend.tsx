import { ZONES, type Seat, type Zone } from './useSeats'

export default function SeatLegend({ seats }: { seats: Seat[] }) {
  const zones = (Object.keys(ZONES) as Zone[]).filter((z) => seats.some((s) => s.zone === z))
  const states = [['Đang chọn', 'bg-brand'], ['Đang được giữ', 'bg-orange-400'], ['Đã bán', 'bg-black/15']]
  return (
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
      {zones.map((z) => (
        <li key={z} className="flex items-center gap-2">
          <span className={`size-4 rounded border bg-ink ${ZONES[z].style}`} />
          {ZONES[z].label} · <b>{seats.find((s) => s.zone === z)!.price.toLocaleString('vi-VN')}đ</b>
        </li>
      ))}
      {states.map(([label, color]) => (
        <li key={label} className="flex items-center gap-2"><span className={`size-4 rounded ${color}`} />{label}</li>
      ))}
    </ul>
  )
}
