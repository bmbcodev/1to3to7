import { Home, FolderKanban, Bot, MessageCircle, User } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const ITEMS = [
  { to: '/#hero', icon: Home, label: 'Home' },
  { to: '/#projects', icon: FolderKanban, label: 'Projects' },
  { to: '/ai', icon: Bot, label: 'AI' },
  { to: '/#messages', icon: MessageCircle, label: 'Chat' },
  { to: '/#founder', icon: User, label: 'Founder' },
]

export function BottomNav() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/admin')) return null

  return (
    <nav className="glass-strong fixed right-4 bottom-4 left-4 z-50 flex justify-around rounded-2xl py-2 md:hidden">
      {ITEMS.map(({ to, icon: Icon, label }) => (
        <Link
          key={to}
          to={to}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] ${
            pathname === to || (to === '/ai' && pathname === '/ai')
              ? 'text-rwanda-gold'
              : 'text-white/60'
          }`}
        >
          <Icon size={20} />
          {label}
        </Link>
      ))}
    </nav>
  )
}
