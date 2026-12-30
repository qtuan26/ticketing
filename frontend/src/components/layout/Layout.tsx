import { Outlet } from 'react-router-dom'
import { useUser } from '../../features/auth/useUser'
import Header from './Header'

export default function Layout() {
  const user = useUser()
  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <Header user={user} />
      <Outlet context={user} />
    </div>
  )
}
