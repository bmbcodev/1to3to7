import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { useProjects } from '@/hooks/useProjects'
import { useAnalytics } from '@/hooks/useAnalytics'
import { fetchLinkMetadata } from '@/lib/linkPreview'
import { localStore } from '@/lib/localStore'
import type { MediaItem } from '@/lib/supabase'

const COLORS = ['#c41e3a', '#d4af37', '#e38e2d', '#6b1d2a', '#4a90d9']

export function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { projects, saveProject, deleteProject, refresh } = useProjects()
  const { stats } = useAnalytics()

  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    category: '',
    status: 'active',
    project_url: '',
    image_url: '',
    domain: '',
  })

  const [mediaForm, setMediaForm] = useState({ title: '', media_type: 'image' as MediaItem['media_type'], file_url: '' })
  const [slideUrl, setSlideUrl] = useState('')
  const [feedbackSearch, setFeedbackSearch] = useState('')
  const [feedbackResults, setFeedbackResults] = useState<ReturnType<typeof localStore.getFeedback>>([])
  const [replyText, setReplyText] = useState('')
  const [aiReply, setAiReply] = useState('')

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data }) => {
        if (data.session) setAuthed(true)
      })
    } else {
      const token = sessionStorage.getItem('ryidh_admin')
      if (token === 'authenticated') setAuthed(true)
    }
  }, [])

  const login = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (isSupabaseConfigured && supabase) {
      const { error: err } = await supabase.auth.signInWithPassword({ email, password })
      if (err) {
        setError(err.message)
        return
      }
      setAuthed(true)
      return
    }
    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@rwandayouthhub.local'
    if (email === adminEmail && password.length >= 8) {
      sessionStorage.setItem('ryidh_admin', 'authenticated')
      setAuthed(true)
    } else {
      setError('Use admin email from .env and password 8+ chars (demo mode)')
    }
  }

  const logout = async () => {
    if (supabase) await supabase.auth.signOut()
    sessionStorage.removeItem('ryidh_admin')
    setAuthed(false)
  }

  const detectLink = async () => {
    if (!projectForm.project_url) return
    try {
      const meta = await fetchLinkMetadata(projectForm.project_url)
      setProjectForm((f) => ({
        ...f,
        title: f.title || meta.title,
        image_url: meta.image ?? meta.favicon,
        domain: meta.domain,
      }))
    } catch {
      setError('Could not fetch link preview')
    }
  }

  const addProject = async () => {
    await saveProject({
      title: projectForm.title,
      description: projectForm.description,
      category: projectForm.category || 'General',
      status: projectForm.status,
      project_url: projectForm.project_url || null,
      image_url: projectForm.image_url || null,
      domain: projectForm.domain || null,
      metadata: {},
    })
    setProjectForm({ title: '', description: '', category: '', status: 'active', project_url: '', image_url: '', domain: '' })
    await refresh()
  }

  const addMedia = () => {
    const list = localStore.getMedia()
    list.unshift({
      id: crypto.randomUUID(),
      title: mediaForm.title,
      description: null,
      media_type: mediaForm.media_type,
      file_url: mediaForm.file_url,
      file_size: null,
      created_at: new Date().toISOString(),
    })
    localStore.setMedia(list)
    setMediaForm({ title: '', media_type: 'image', file_url: '' })
  }

  const addSlide = () => {
    if (!slideUrl) return
    const slides = localStore.getSlides()
    slides.push({ id: crypto.randomUUID(), image_url: slideUrl, caption: 'Custom slide' })
    localStore.setSlides(slides)
    setSlideUrl('')
  }

  const searchFeedback = () => {
    setFeedbackResults(localStore.getFeedback().filter((f) => f.username.toLowerCase().includes(feedbackSearch.toLowerCase())))
  }

  const generateAiReply = () => {
    setAiReply(
      `Thank you for reaching out to Rwanda Youth Idea Develop Hub. We appreciate your message and will follow up shortly. — Bizimana Fils, Founder`,
    )
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050508] p-4">
        <form onSubmit={login} className="glass w-full max-w-md rounded-2xl p-8">
          <h1 className="mb-6 text-2xl font-bold">Founder Dashboard</h1>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin email"
            className="mb-3 w-full rounded-lg border border-white/20 bg-black/40 px-4 py-3"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="mb-4 w-full rounded-lg border border-white/20 bg-black/40 px-4 py-3"
            required
          />
          {error && <p className="mb-3 text-sm text-red-400">{error}</p>}
          <button type="submit" className="btn-primary w-full">
            Secure Login
          </button>
          <Link to="/" className="mt-4 block text-center text-sm text-white/50 hover:text-rwanda-gold">
            ← Back to site
          </Link>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050508] p-4 pt-8 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">
            Founder <span className="text-rwanda-gold">Dashboard</span>
          </h1>
          <div className="flex gap-2">
            <Link to="/" className="btn-ghost text-sm">
              View Site
            </Link>
            <button type="button" onClick={logout} className="btn-ghost text-sm">
              Logout
            </button>
          </div>
        </div>

        {/* Analytics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Visits', value: stats.totalVisits },
            { label: 'Unique Sessions', value: stats.uniqueSessions },
            { label: 'Projects', value: projects.length },
            { label: 'Top Device', value: stats.byDevice[0]?.name ?? '—' },
          ].map((c) => (
            <div key={c.label} className="glass rounded-xl p-4">
              <p className="text-xs text-white/50">{c.label}</p>
              <p className="text-2xl font-bold text-rwanda-gold">{c.value}</p>
            </div>
          ))}
        </div>

        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          <div className="glass rounded-xl p-4">
            <h3 className="mb-4 font-semibold">Visits by Device</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.byDevice.slice(0, 6)}>
                <XAxis dataKey="name" stroke="#888" fontSize={11} />
                <YAxis stroke="#888" fontSize={11} />
                <Tooltip contentStyle={{ background: '#16162a', border: '1px solid #333' }} />
                <Bar dataKey="value" fill="#d4af37" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="glass rounded-xl p-4">
            <h3 className="mb-4 font-semibold">Browsers</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={stats.byBrowser.slice(0, 5)} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70}>
                  {stats.byBrowser.slice(0, 5).map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#16162a' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Projects */}
        <div className="glass mb-8 rounded-xl p-6">
          <h3 className="mb-4 text-lg font-semibold">Manage Projects</h3>
          <div className="mb-4 grid gap-3 md:grid-cols-2">
            <input
              placeholder="Project URL (auto-detect)"
              value={projectForm.project_url}
              onChange={(e) => setProjectForm({ ...projectForm, project_url: e.target.value })}
              className="rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            />
            <button type="button" className="btn-ghost" onClick={detectLink}>
              Auto-detect logo & preview
            </button>
            <input
              placeholder="Title"
              value={projectForm.title}
              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
              className="rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            />
            <input
              placeholder="Category"
              value={projectForm.category}
              onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
              className="rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            />
            <textarea
              placeholder="Description"
              value={projectForm.description}
              onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
              className="rounded-lg border border-white/20 bg-black/30 px-3 py-2 md:col-span-2"
              rows={2}
            />
            <select
              value={projectForm.status}
              onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value })}
              className="rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            >
              <option value="active">Active</option>
              <option value="live">Live</option>
              <option value="building">Building</option>
            </select>
            {projectForm.image_url && (
              <img src={projectForm.image_url} alt="" className="h-16 w-16 rounded object-cover" />
            )}
          </div>
          <button type="button" className="btn-primary" onClick={addProject}>
            Add Project
          </button>
          <ul className="mt-4 space-y-2">
            {projects.map((p) => (
              <li key={p.id} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-sm">
                <span>{p.title}</span>
                <button type="button" className="text-red-400" onClick={() => deleteProject(p.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Media & Slides */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          <div className="glass rounded-xl p-6">
            <h3 className="mb-4 font-semibold">Upload Media</h3>
            <input
              placeholder="Title"
              value={mediaForm.title}
              onChange={(e) => setMediaForm({ ...mediaForm, title: e.target.value })}
              className="mb-2 w-full rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            />
            <select
              value={mediaForm.media_type}
              onChange={(e) => setMediaForm({ ...mediaForm, media_type: e.target.value as MediaItem['media_type'] })}
              className="mb-2 w-full rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
              <option value="pdf">PDF</option>
              <option value="document">Document</option>
              <option value="audio">Audio</option>
            </select>
            <input
              placeholder="File URL (Supabase Storage URL)"
              value={mediaForm.file_url}
              onChange={(e) => setMediaForm({ ...mediaForm, file_url: e.target.value })}
              className="mb-3 w-full rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            />
            <button type="button" className="btn-primary" onClick={addMedia}>
              Add Media
            </button>
          </div>
          <div className="glass rounded-xl p-6">
            <h3 className="mb-4 font-semibold">Background Slides</h3>
            <input
              placeholder="Image URL"
              value={slideUrl}
              onChange={(e) => setSlideUrl(e.target.value)}
              className="mb-3 w-full rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            />
            <button type="button" className="btn-primary" onClick={addSlide}>
              Add Slide
            </button>
          </div>
        </div>

        {/* Messaging & Feedback */}
        <div className="glass rounded-xl p-6">
          <h3 className="mb-4 font-semibold">Feedback Search & AI Reply</h3>
          <div className="mb-4 flex gap-2">
            <input
              value={feedbackSearch}
              onChange={(e) => setFeedbackSearch(e.target.value)}
              placeholder="Search username"
              className="flex-1 rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            />
            <button type="button" className="btn-ghost" onClick={searchFeedback}>
              Search
            </button>
          </div>
          {feedbackResults.map((f) => (
            <div key={f.id} className="mb-2 rounded-lg bg-white/5 p-3 text-sm">
              <strong>{f.username}</strong>: {f.content}
            </div>
          ))}
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Reply to visitor…"
            className="mb-2 w-full rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            rows={2}
          />
          <button type="button" className="btn-ghost mr-2" onClick={generateAiReply}>
            Generate AI Auto-Reply
          </button>
          {aiReply && <p className="mt-2 text-sm text-white/70">{aiReply}</p>}
        </div>
      </div>
    </div>
  )
}
