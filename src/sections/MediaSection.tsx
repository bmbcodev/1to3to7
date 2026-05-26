import { useEffect, useState } from 'react'
import { Download, FileText, Image, Music, Video } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionDivider } from '@/components/patterns/ImigongoPattern'
import { supabase, isSupabaseConfigured, type MediaItem } from '@/lib/supabase'
import { localStore } from '@/lib/localStore'

const ICONS = {
  image: Image,
  video: Video,
  document: FileText,
  pdf: FileText,
  audio: Music,
}

export function MediaSection() {
  const [items, setItems] = useState<MediaItem[]>([])

  useEffect(() => {
    async function load() {
      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase.from('media_items').select('*').order('created_at', { ascending: false })
        setItems((data as MediaItem[]) ?? [])
      } else {
        setItems(localStore.getMedia())
      }
    }
    load()
  }, [])

  return (
    <section id="media" className="section-padding">
      <SectionDivider />
      <h2 className="mb-12 text-center text-3xl font-bold">
        Media <span className="text-rwanda-gold">Hub</span>
      </h2>

      {items.length === 0 ? (
        <GlassCard className="mx-auto max-w-lg text-center">
          <p className="text-white/60">Media content will appear here. Admin can upload images, videos, PDFs, and audio.</p>
        </GlassCard>
      ) : (
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = ICONS[item.media_type]
            return (
              <GlassCard key={item.id} glow>
                <div className="mb-3 flex items-center gap-2">
                  <Icon size={20} className="text-rwanda-gold" />
                  <span className="text-xs uppercase">{item.media_type}</span>
                </div>
                <h3 className="font-semibold">{item.title}</h3>
                {item.description && <p className="mt-1 text-sm text-white/60">{item.description}</p>}
                {item.media_type === 'image' && (
                  <img src={item.file_url} alt="" className="mt-3 max-h-40 rounded-lg object-cover" />
                )}
                {item.media_type === 'video' && (
                  <video src={item.file_url} controls className="mt-3 w-full rounded-lg" />
                )}
                {item.media_type === 'audio' && <audio src={item.file_url} controls className="mt-3 w-full" />}
                <a
                  href={item.file_url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost mt-4 inline-flex items-center gap-2 text-sm"
                >
                  <Download size={16} /> Download
                </a>
              </GlassCard>
            )
          })}
        </div>
      )}
    </section>
  )
}
