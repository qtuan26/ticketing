import { useState } from 'react'
import { ZONES, type Layout, type Seat } from './useSeats'

type Props = { layout: Layout; selected: string[]; locked: boolean; onToggle: (id: string) => void }

export default function SeatMap({ layout, selected, locked, onToggle }: Props) {
  const [zoom, setZoom] = useState(1)
  const { seats, curve, blocks, stageLabel } = layout
  const rows = [...new Set(seats.map((s) => s.code[0]))].sort()
  const style = (s: Seat) =>
    s.status === 'SOLD' ? 'border-transparent bg-white/5 text-white/15'
    : s.status === 'HELD' ? 'border-orange-400 bg-orange-400 text-ink'
    : selected.includes(s.id) ? 'border-brand bg-brand text-ink scale-110 shadow-[0_0_14px] shadow-brand'
    : `${ZONES[s.zone].style} hover:-translate-y-1`

  return (
    <div className="rounded-3xl bg-ink p-4 text-white">
      <div className="flex justify-end gap-2">
        {[['−', -0.15], ['+', 0.15]].map(([label, step]) => (
          <button key={label} aria-label={label === '+' ? 'Phóng to' : 'Thu nhỏ'}
            onClick={() => setZoom((z) => Math.min(1.45, Math.max(0.55, z + Number(step))))}
            className="size-8 rounded-full border border-white/20">{label}</button>
        ))}
      </div>
      <div className="overflow-auto pb-10">
        <div className="mx-auto w-max space-y-2 px-4" style={{ zoom }}>
          <div className="mx-auto mb-10 w-3/4 rounded-b-[100%] border-b-4 border-brand bg-gradient-to-b from-transparent to-brand/25 py-4 text-center text-xs tracking-[0.3em] text-brand">
            {stageLabel}
          </div>
          {rows.map((row) => {
            const line = seats.filter((s) => s.code[0] === row).sort((a, b) => Number(a.code.slice(1)) - Number(b.code.slice(1)))
            const block = (i: number) => Math.floor((i * blocks) / line.length)
            return (
              <div key={row} className="flex items-center justify-center gap-1.5">
                <b className="w-5 text-xs text-white/40">{row}</b>
                {line.map((s, i) => (
                  <button key={s.id} disabled={locked || s.status !== 'AVAILABLE'} aria-pressed={selected.includes(s.id)}
                    title={`${s.code} · ${ZONES[s.zone].label} · ${s.price.toLocaleString('vi-VN')}đ`}
                    onClick={() => onToggle(s.id)}
                    style={{ translate: `0 ${-Math.abs(i - (line.length - 1) / 2) * curve}px`, marginLeft: i && block(i) !== block(i - 1) ? 24 : 0 }}
                    className={`size-8 shrink-0 rounded-t-xl rounded-b-md border text-[11px] font-semibold transition ${style(s)}`}>
                    {s.code.slice(1)}
                  </button>
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
