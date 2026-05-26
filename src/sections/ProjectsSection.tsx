import { motion } from 'framer-motion'
import { ExternalLink, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionDivider } from '@/components/patterns/ImigongoPattern'
import { useProjects } from '@/hooks/useProjects'
import { getVisitorId } from '@/lib/analytics'

export function ProjectsSection() {
  const { projects, loading } = useProjects()

  const followProject = (projectId: string) => {
    const key = `ryidh_follow_${projectId}`
    const list = JSON.parse(localStorage.getItem(key) ?? '[]') as string[]
    const vid = getVisitorId()
    if (!list.includes(vid)) {
      list.push(vid)
      localStorage.setItem(key, JSON.stringify(list))
    }
  }

  return (
    <section id="projects" className="section-padding">
      <SectionDivider />
      <h2 className="mb-4 text-center text-3xl font-bold">
        Projects <span className="text-rwanda-gold">Ecosystem</span>
      </h2>
      <p className="mx-auto mb-12 max-w-2xl text-center text-white/60">
        Discover youth innovation projects, follow updates, and launch into the digital future.
      </p>

      {loading ? (
        <p className="text-center text-white/50">Loading projects…</p>
      ) : (
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <GlassCard glow watermark className="flex h-full flex-col">
                <div className="mb-4 aspect-video overflow-hidden rounded-xl bg-black/40">
                  {project.image_url ? (
                    <img src={project.image_url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-4xl text-rwanda-gold/30">◇</div>
                  )}
                </div>
                <span className="mb-1 text-xs tracking-wider text-rwanda-gold uppercase">{project.category}</span>
                <h3 className="mb-2 text-xl font-bold">{project.title}</h3>
                <p className="mb-4 flex-1 text-sm text-white/65">{project.description}</p>
                <div className="mb-4 flex items-center justify-between text-xs">
                  <span className="rounded-full bg-white/10 px-2 py-1 capitalize">{project.status}</span>
                  {project.domain && <span className="text-white/50">{project.domain}</span>}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => followProject(project.id)}
                    className="btn-ghost flex flex-1 items-center justify-center gap-1 text-sm"
                  >
                    <Heart size={16} /> Follow
                  </button>
                  {project.project_url?.startsWith('/') ? (
                    <Link to={project.project_url} className="btn-primary flex flex-1 justify-center text-sm">
                      Open
                    </Link>
                  ) : project.project_url ? (
                    <a
                      href={project.project_url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary flex flex-1 items-center justify-center gap-1 text-sm"
                    >
                      Open <ExternalLink size={14} />
                    </a>
                  ) : (
                    <button type="button" className="btn-primary flex-1 text-sm opacity-50" disabled>
                      Soon
                    </button>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}
