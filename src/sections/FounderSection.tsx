import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionDivider } from '@/components/patterns/ImigongoPattern'

const SKILLS = [
  'Programming',
  'AI Systems',
  'Web Concepts',
  'Innovation Thinking',
  'Problem Solving',
  'Digital Branding',
  'Automobile Technology',
]

const INTERESTS = [
  'Coding',
  'Artificial Intelligence',
  'Technology',
  'Engineering',
  'Youth Development',
  'Digital Ecosystems',
  'Innovation',
  'Learning New Skills',
]

export function FounderSection() {
  return (
    <section id="founder" className="section-padding">
      <SectionDivider />
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12 text-center text-3xl font-bold md:text-4xl"
      >
        About the <span className="text-rwanda-gold">Founder</span>
      </motion.h2>

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
        <GlassCard glow watermark className="lg:col-span-1">
          <img
            src="/assets/founder.png"
            alt="Bizimana Fils"
            className="mx-auto mb-4 h-40 w-40 rounded-2xl object-cover"
            onError={(e) => {
              e.currentTarget.src = '/assets/logo.png'
            }}
          />
          <h3 className="text-center text-xl font-bold">Bizimana Fils</h3>
          <p className="text-center text-sm text-rwanda-gold">Rwanda</p>
          <p className="mt-4 text-center text-sm text-white/70">
            TVET Automobile Technology Student · Youth innovator building digital ecosystems for Rwanda&apos;s next generation.
          </p>
        </GlassCard>

        <GlassCard className="lg:col-span-2" watermark>
          <h4 className="mb-4 text-lg font-semibold text-rwanda-gold">Education</h4>
          <p className="mb-6 text-white/80">TVET Automobile Technology Student</p>

          <h4 className="mb-3 text-lg font-semibold text-rwanda-gold">Skills</h4>
          <div className="mb-6 flex flex-wrap gap-2">
            {SKILLS.map((s) => (
              <span key={s} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm">
                {s}
              </span>
            ))}
          </div>

          <h4 className="mb-3 text-lg font-semibold text-rwanda-gold">Interests</h4>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((i) => (
              <span key={i} className="rounded-full bg-rwanda-red/20 px-3 py-1 text-sm text-white/90">
                {i}
              </span>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
