import type { Project, MediaItem, FeedbackItem, AnalyticsRow } from './supabase'

const KEYS = {
  projects: 'ryidh_projects',
  media: 'ryidh_media',
  feedback: 'ryidh_feedback',
  analytics: 'ryidh_analytics',
  slides: 'ryidh_slides',
  messages: 'ryidh_messages',
  conversations: 'ryidh_conversations',
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export const localStore = {
  getProjects: (): Project[] => read(KEYS.projects, defaultProjects()),
  setProjects: (p: Project[]) => write(KEYS.projects, p),

  getMedia: (): MediaItem[] => read(KEYS.media, []),
  setMedia: (m: MediaItem[]) => write(KEYS.media, m),

  getFeedback: (): FeedbackItem[] => read(KEYS.feedback, []),
  setFeedback: (f: FeedbackItem[]) => write(KEYS.feedback, f),

  getAnalytics: (): AnalyticsRow[] => read(KEYS.analytics, []),
  pushAnalytics: (row: Omit<AnalyticsRow, 'id'>) => {
    const list = read<AnalyticsRow[]>(KEYS.analytics, [])
    list.push({ ...row, id: crypto.randomUUID() })
    write(KEYS.analytics, list.slice(-5000))
  },

  getSlides: (): { id: string; image_url: string; caption: string }[] =>
    read(KEYS.slides, defaultSlides()),
  setSlides: (s: { id: string; image_url: string; caption: string }[]) =>
    write(KEYS.slides, s),
}

function defaultSlides() {
  return DEFAULT_RWANDA_SLIDES.map((url, i) => ({
    id: `slide-${i}`,
    image_url: url,
    caption: RWANDA_CAPTIONS[i] ?? 'Rwanda',
  }))
}

export const DEFAULT_RWANDA_SLIDES = [
  'https://images.unsplash.com/photo-1578009606236-6b4bfe47c589?w=1920&q=80',
  'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920&q=80',
  'https://images.unsplash.com/photo-1580060839135-75ef657efca9?w=1920&q=80',
  'https://images.unsplash.com/photo-1609137144813-7d3267faff0a?w=1920&q=80',
  'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1920&q=80',
  'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1920&q=80',
  'https://images.unsplash.com/photo-1523805004326-793f59d41acb?w=1920&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920&q=80',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80',
  'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1920&q=80',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1920&q=80',
  'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1920&q=80',
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1920&q=80',
  'https://images.unsplash.com/photo-1506905925346-793f59d41acb?w=1920&q=80',
  'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=1920&q=80',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80',
  'https://images.unsplash.com/photo-1418065460483-41e692a25c00?w=1920&q=80',
  'https://images.unsplash.com/photo-1506905925346-793f59d41acb?w=1920&q=80',
  'https://images.unsplash.com/photo-1475924156734-496f6baa6102?w=1920&q=80',
]

const RWANDA_CAPTIONS = [
  'Volcanoes National Park',
  'Kigali Skyline',
  'Rwanda Hills',
  'Lake Kivu',
  'Mountain Gorillas',
  'Green Landscapes',
  'Visit Rwanda',
  'Sunset Over Hills',
  'Misty Valleys',
  'African Highlands',
  'Forest Canopy',
  'Night City Lights',
  'Tourism Heritage',
  'Rolling Terrain',
  'Waterfalls',
  'Savanna Dawn',
  'Urban Innovation',
  'Youth Future',
  'Digital Rwanda',
  'Innovation Hub',
  'Community Growth',
  'African Excellence',
]

function defaultProjects(): Project[] {
  return [
    {
      id: '1',
      title: 'BMB DEV AI',
      description: 'Advanced AI workspace for coding, analysis, and youth innovation.',
      category: 'AI Systems',
      status: 'live',
      image_url: '/assets/logo.png',
      project_url: '/ai',
      domain: 'rwandayouthhub.local',
      metadata: {},
      follower_count: 128,
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Youth Innovation Lab',
      description: 'Digital ecosystem connecting young Rwandan innovators.',
      category: 'Community',
      status: 'building',
      image_url: null,
      project_url: null,
      domain: null,
      metadata: {},
      follower_count: 64,
      created_at: new Date().toISOString(),
    },
  ]
}
