import { useState } from 'react'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionDivider } from '@/components/patterns/ImigongoPattern'

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const inbox = JSON.parse(localStorage.getItem('ryidh_contact') ?? '[]')
    inbox.push({ ...form, at: new Date().toISOString() })
    localStorage.setItem('ryidh_contact', JSON.stringify(inbox))
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="section-padding">
      <SectionDivider />
      <h2 className="mb-12 text-center text-3xl font-bold">
        Contact <span className="text-rwanda-gold">Hub</span>
      </h2>
      <GlassCard className="mx-auto max-w-xl" glow>
        <form onSubmit={submit} className="space-y-4">
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3"
          />
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
            className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3"
          />
          <textarea
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Message for Bizimana Fils…"
            rows={5}
            className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3"
          />
          <button type="submit" className="btn-primary w-full">
            Send Message
          </button>
          {sent && <p className="text-center text-sm text-green-400">Message received. The founder will respond soon.</p>}
        </form>
      </GlassCard>
    </section>
  )
}
