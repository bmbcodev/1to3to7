import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { DEFAULT_RWANDA_SLIDES } from '@/lib/localStore'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

const INTERVAL_MS = 15000

export function SlideshowBackground() {
  const [slides, setSlides] = useState<string[]>(DEFAULT_RWANDA_SLIDES)
  const [index, setIndex] = useState(0)
  const [loaded, setLoaded] = useState<Set<number>>(new Set())

  useEffect(() => {
    async function loadSlides() {
      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase
          .from('background_slides')
          .select('image_url')
          .eq('active', true)
          .order('sort_order')
        if (data?.length) {
          setSlides(data.map((d) => d.image_url))
        }
      }
    }
    loadSlides()
  }, [])

  useEffect(() => {
    slides.forEach((src, i) => {
      const img = new Image()
      img.src = src
      img.onload = () => setLoaded((prev) => new Set(prev).add(i))
    })
  }, [slides])

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, INTERVAL_MS)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={slides[index]}
            alt=""
            className={`h-full w-full object-cover transition-opacity duration-700 ${loaded.has(index) ? 'opacity-100' : 'opacity-0'}`}
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-[#050508]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(196,30,58,0.12),transparent_55%)]" />
    </div>
  )
}
