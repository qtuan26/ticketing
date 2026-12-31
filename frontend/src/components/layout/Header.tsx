import { Link, NavLink } from 'react-router-dom'
import AuthButtons from '../../features/auth/AuthButtons'
import type { User } from '../../features/auth/useUser'

export default function Header({ user }: { user: User | null | undefined }) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-ink text-white">
      <div className="mx-auto flex w-full flex-wrap items-center gap-6 px-4 py-4 sm:px-10">
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="font-display text-3xl font-bold">chốt<span className="text-brand">.</span></Link>
        <nav className="flex gap-5 text-sm font-semibold text-white/70">
          <a href="/#su-kien" className="hover:text-white">Sự kiện</a>
          <NavLink to="/ve-cua-toi" className={({ isActive }) => isActive ? 'border-b-2 border-brand text-white' : ''}>Vé của tôi</NavLink>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <AuthButtons user={user} />
          <a href="/#su-kien" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-ink">Mua vé ngay</a>
        </div>
      </div>
    </header>
  )
}
