import { QRCodeSVG } from 'qrcode.react'

export default function TicketCard() {
  return (
    <article className="grid overflow-hidden rounded-3xl border border-black/10 md:grid-cols-[1fr_280px]">
      <div className="p-8">
        <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand-deep">Vé đã xác nhận</span>
        <h2 className="mt-3 font-display text-2xl font-bold">Chạm Đêm — Live in Saigon</h2>
        <p className="text-black/50">10.01.2027 · 20:00 · SECC, Quận 7</p>
        <div className="mt-6 flex gap-2 border-t border-dashed border-black/10 pt-6">
          {['C3', 'C4'].map((s) => <span key={s} className="rounded-xl bg-brand px-3 py-2 text-sm font-semibold">{s} · Vé thường</span>)}
        </div>
        <p className="mt-6 text-sm text-black/50">Tổng đã trả: <b className="text-ink">900.000đ</b></p>
      </div>
      <div className="flex flex-col items-center justify-center gap-4 border-t border-dashed border-black/15 p-8 md:border-l md:border-t-0">
        <QRCodeSVG value="CHOT-8UD-4659" size={160} />
        <b className="tracking-widest">CHOT-8UD-4659</b>
      </div>
    </article>
  )
}
