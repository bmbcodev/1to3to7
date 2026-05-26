import { useEffect } from 'react'
import { HeroSection } from '@/sections/HeroSection'
import { FounderSection } from '@/sections/FounderSection'
import { SkillsSection } from '@/sections/SkillsSection'
import { ProjectsSection } from '@/sections/ProjectsSection'
import { MediaSection } from '@/sections/MediaSection'
import { MessagingSection } from '@/sections/MessagingSection'
import { FeedbackSection } from '@/sections/FeedbackSection'
import { ContactSection } from '@/sections/ContactSection'
import { Footer } from '@/sections/Footer'
import { trackPageView } from '@/lib/analytics'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bot } from 'lucide-react'

export function HomePage() {
  useEffect(() => {
    trackPageView('/')
  }, [])

  return (
    <>
      <HeroSection />
      <FounderSection />
      <SkillsSection />
      <ProjectsSection />

      {/* AI Workspace CTA — solid preview card, links to full workspace */}
      <section id="ai-preview" className="section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="ai-workspace-solid mx-auto max-w-4xl overflow-hidden rounded-3xl border border-rwanda-gold/30 p-8 md:p-12"
        >
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-rwanda-red/20">
              <Bot size={40} className="text-rwanda-gold" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold md:text-3xl">
                BMB DEV <span className="text-rwanda-gold">AI Workspace</span>
              </h2>
              <p className="mt-2 text-white/60">
                File analysis · Code generation · PDF reading · Thinking modes · No glass transparency — built for clarity.
              </p>
            </div>
            <Link to="/ai" className="btn-primary shrink-0">
              Enter AI Workspace
            </Link>
          </div>
        </motion.div>
      </section>

      <MediaSection />
      <MessagingSection />
      <FeedbackSection />

      {/* Follow System */}
      <section id="follow" className="section-padding">
        <div className="glass mx-auto max-w-2xl rounded-2xl p-8 text-center glow-border">
          <h2 className="mb-4 text-2xl font-bold">
            Follow the <span className="text-rwanda-gold">Ecosystem</span>
          </h2>
          <p className="mb-6 text-white/60">
            Join innovators following Rwanda Youth Idea Develop Hub projects and updates.
          </p>
          <p className="text-3xl font-bold text-rwanda-gold">
            {JSON.parse(localStorage.getItem('ryidh_ecosystem_follow') ?? '[]').length}+ followers
          </p>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </>
  )
}
