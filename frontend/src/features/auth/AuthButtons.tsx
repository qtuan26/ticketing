import { LOGIN_URL, type User } from './useUser'

const csrf = () => decodeURIComponent(document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] ?? '')
const cls = 'rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold hover:bg-white/10'

export default function AuthButtons({ user }: { user: User | null | undefined }) {
  if (user === undefined) return null
  if (!user) return <a href={LOGIN_URL} className={cls}>Đăng nhập</a>
  return (
    <form method="post" action="/logout" className="flex items-center gap-3" onSubmit={(e) => {
      (e.currentTarget.elements.namedItem('_csrf') as HTMLInputElement).value = csrf()
    }}>
      <span className="hidden text-sm sm:inline">{user.name}</span>
      <input type="hidden" name="_csrf" />
      <button className={cls}>Đăng xuất</button>
    </form>
  )
}
