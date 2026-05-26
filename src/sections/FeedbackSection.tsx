import { useState } from 'react'
import { Search } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { supabase, isSupabaseConfigured, type FeedbackItem } from '@/lib/supabase'
import { localStore } from '@/lib/localStore'

export function FeedbackSection() {
  const [username, setUsername] = useState('')
  const [content, setContent] = useState('')
  const [rating, setRating] = useState(5)
  const [search, setSearch] = useState('')
  const [results, setResults] = useState<FeedbackItem[]>([])
  const [submitted, setSubmitted] = useState(false)

  const submit = async () => {
    if (!username.trim() || !content.trim()) return
    const item = {
      id: crypto.randomUUID(),
      username: username.trim(),
      content,
      rating,
      created_at: new Date().toISOString(),
    }
    if (isSupabaseConfigured && supabase) {
      await supabase.from('feedback').insert({ username: item.username, content: item.content, rating: item.rating })
    } else {
      const list = localStore.getFeedback()
      list.unshift(item)
      localStore.setFeedback(list)
    }
    setSubmitted(true)
    setContent('')
  }

  const searchFeedback = () => {
    const all = isSupabaseConfigured ? [] : localStore.getFeedback()
    const q = search.toLowerCase()
    setResults(all.filter((f) => f.username.toLowerCase().includes(q)))
  }

  return (
    <section id="feedback" className="section-padding">
      <h2 className="mb-8 text-center text-3xl font-bold">
        Community <span className="text-rwanda-gold">Feedback</span>
      </h2>
      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
        <GlassCard>
          <h3 className="mb-4 font-semibold">Leave Feedback</h3>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="mb-3 w-full rounded-lg border border-white/20 bg-black/30 px-3 py-2"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Your review…"
            rows={4}
            className="mb-3 w-full rounded-lg border border-white/20 bg-black/30 px-3 py-2"
          />
          <label className="mb-3 block text-sm">
            Rating: {rating}/5
            <input type="range" min={1} max={5} value={rating} onChange={(e) => setRating(+e.target.value)} className="w-full" />
          </label>
          <button type="button" className="btn-primary w-full" onClick={submit}>
            Submit Feedback
          </button>
          {submitted && <p className="mt-2 text-sm text-green-400">Thank you for your feedback!</p>}
        </GlassCard>

        <GlassCard>
          <h3 className="mb-4 font-semibold">Search by Username</h3>
          <div className="mb-4 flex gap-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search username…"
              className="flex-1 rounded-lg border border-white/20 bg-black/30 px-3 py-2"
            />
            <button type="button" className="btn-ghost px-3" onClick={searchFeedback}>
              <Search size={18} />
            </button>
          </div>
          <div className="max-h-60 space-y-2 overflow-y-auto">
            {results.map((r) => (
              <div key={r.id} className="rounded-lg bg-white/5 p-3 text-sm">
                <p className="font-medium text-rwanda-gold">{r.username}</p>
                <p className="text-white/70">{r.content}</p>
                <p className="text-xs text-white/40">{new Date(r.created_at).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
