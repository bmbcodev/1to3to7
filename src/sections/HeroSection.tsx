import { motion } from 'framer-motion'
import { Globe, Mail, MessageCircle, Share2, Video } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ImigongoPattern } from '@/components/patterns/ImigongoPattern'
import { getVisitorId } from '@/lib/analytics'

export function HeroSection() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const followEcosystem = () => {
    const key = 'ryidh_ecosystem_follow'
    const followers = JSON.parse(localStorage.getItem(key) ?? '[]') as string[]
    const vid = getVisitorId()
    if (!followers.includes(vid)) {
      followers.push(vid)
      localStorage.setItem(key, JSON.stringify(followers))
    }
    alert('You are now following the Rwanda Youth Idea Develop Hub ecosystem!')
  }

  return (
    <section id="hero" className="section-padding flex min-h-screen items-center pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.img
            src="/assets/logo.png"
            alt="BMB Logo"
            className="mb-6 h-20 w-20"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <p className="mb-2 text-sm tracking-[0.3em] text-rwanda-gold uppercase">Premium African Digital Ecosystem</p>
          <h1 className="mb-4 text-4xl leading-tight font-bold md:text-5xl lg:text-6xl">
            Rwanda Youth
            <span className="block bg-gradient-to-r from-rwanda-red via-rwanda-gold to-white bg-clip-text text-transparent">
              Idea Develop Hub
            </span>
          </h1>
          <p className="mb-8 max-w-xl text-lg text-white/75">
            Empowering young Rwandan innovators through technology, AI systems, and community-driven project development.
            Founded by <strong className="text-rwanda-gold">Bizimana Fils</strong> · Powered by <strong>BMB DEV AI</strong>.
          </p>

          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-primary" onClick={() => scrollTo('projects')}>
              Explore Projects
            </button>
            <Link to="/ai" className="btn-ghost inline-flex items-center">
              Open BMB DEV AI
            </Link>
            <button type="button" className="btn-ghost" onClick={() => scrollTo('messages')}>
              Message Founder
            </button>
            <button type="button" className="btn-ghost" onClick={followEcosystem}>
              Follow Ecosystem
            </button>
          </div>

          <div className="mt-8 flex gap-4">
            {[Mail, Globe, Share2, MessageCircle, Video].map((Icon, i) => (
              <a
                key={i}
                href="#contact"
                className="rounded-full border border-white/20 p-2 text-white/70 transition hover:border-rwanda-gold hover:text-rwanda-gold"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative mx-auto"
        >
          <div className="absolute inset-0 flex items-center justify-center text-rwanda-gold/40">
            <motion.div
              className="h-72 w-72 md:h-96 md:w-96"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              <ImigongoPattern variant="ring" />
            </motion.div>
          </div>
          <img
            src="/assets/founder.png"
            alt="Bizimana Fils — Founder"
            className="relative z-10 mx-auto h-64 w-64 rounded-full object-cover ring-4 ring-rwanda-gold/60 md:h-80 md:w-80"
            onError={(e) => {
              e.currentTarget.src = '/assets/logo.png'
            }}
          />
          <motion.div
            className="glass-strong absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-xl px-6 py-2 text-center"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <p className="text-sm font-semibold text-rwanda-gold">Bizimana Fils</p>
            <p className="text-xs text-white/60">Founder · Rwanda</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
