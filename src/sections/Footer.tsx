import { Link } from 'react-router-dom'
import { ImigongoPattern } from '@/components/patterns/ImigongoPattern'

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-12 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 md:flex-row md:justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 text-rwanda-gold/40">
            <ImigongoPattern variant="concentric" />
          </div>
          <div>
            <p className="font-bold">Rwanda Youth Idea Develop Hub</p>
            <p className="text-sm text-white/50">© {new Date().getFullYear()} Bizimana Fils · BMB DEV AI</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-white/60">
          <Link to="/" className="hover:text-rwanda-gold">
            Home
          </Link>
          <Link to="/ai" className="hover:text-rwanda-gold">
            BMB DEV AI
          </Link>
          <a href="#projects" className="hover:text-rwanda-gold">
            Projects
          </a>
          <Link to="/admin" className="hover:text-rwanda-gold">
            Admin
          </Link>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-white/30">
        Premium African digital ecosystem · Youth innovation · Rwanda
      </p>
    </footer>
  )
}
