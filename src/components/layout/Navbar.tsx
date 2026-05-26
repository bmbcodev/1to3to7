import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#founder', label: 'Founder' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#media', label: 'Media' },
  { href: '#messages', label: 'Messages' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-strong fixed top-0 right-0 left-0 z-50 mx-4 mt-4 rounded-2xl md:mx-8"
    >
      <nav className="flex items-center justify-between px-4 py-3 md:px-6">
        <Link to="/" className="flex items-center gap-3">
          <img src="/assets/logo.png" alt="BMB" className="h-10 w-10 rounded-full object-cover ring-2 ring-rwanda-gold/50" />
          <div className="hidden sm:block">
            <p className="text-xs tracking-widest text-rwanda-gold uppercase">Rwanda Youth</p>
            <p className="text-sm font-bold">Idea Develop Hub</p>
          </div>
        </Link>

        {onHome && (
          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-rwanda-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center gap-2">
          <Link to="/ai" className="btn-primary hidden text-sm sm:inline-flex">
            BMB DEV AI
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && onHome && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="border-t border-white/10 px-4 pb-4 lg:hidden"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
          <Link to="/ai" onClick={() => setOpen(false)} className="btn-primary mt-2 block text-center text-sm">
            BMB DEV AI
          </Link>
        </motion.div>
      )}
    </motion.header>
  )
}
