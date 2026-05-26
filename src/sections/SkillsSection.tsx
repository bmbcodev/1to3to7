import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionDivider } from '@/components/patterns/ImigongoPattern'

const SKILL_LEVELS = [
  { name: 'AI Systems', level: 88 },
  { name: 'Programming', level: 85 },
  { name: 'Web Development', level: 82 },
  { name: 'Innovation Thinking', level: 90 },
  { name: 'Digital Branding', level: 78 },
  { name: 'Automobile Technology', level: 75 },
]

function AnimatedBar({ level, name }: { level: number; name: string }) {
  const width = useMotionValue(0)
  const w = useTransform(width, (v) => `${v}%`)

  useEffect(() => {
    const controls = animate(width, level, { duration: 1.2, ease: 'easeOut' })
    return controls.stop
  }, [level, width])

  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span>{name}</span>
        <span className="text-rwanda-gold">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div className="h-full rounded-full bg-gradient-to-r from-rwanda-red to-rwanda-gold" style={{ width: w }} />
      </div>
    </div>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding">
      <SectionDivider />
      <h2 className="mb-12 text-center text-3xl font-bold">
        Skills <span className="text-rwanda-gold">Ecosystem</span>
      </h2>
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {SKILL_LEVELS.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <GlassCard>
              <AnimatedBar {...skill} />
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
