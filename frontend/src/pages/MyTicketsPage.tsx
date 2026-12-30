import { useOutletContext } from 'react-router-dom'
import { LOGIN_URL, type User } from '../features/auth/useUser'
import TicketCard from '../features/tickets/TicketCard'

export default function MyTicketsPage() {
  const user = useOutletContext<User | null | undefined>()
  return (
    <main className="mx-auto max-w-5xl px-4 py-14">
      <h1 className="mb-8 font-display text-4xl font-bold">Vé của tôi</h1>
      {user === null && (
        <p className="rounded-3xl bg-mist p-5">
          <a href={LOGIN_URL} className="font-semibold underline decoration-brand">Đăng nhập</a> để xem vé của bạn.
        </p>
      )}
      {user && <><p className="mb-4 text-sm text-black/50">Vé mẫu minh họa</p><TicketCard /></>}
    </main>
  )
}
