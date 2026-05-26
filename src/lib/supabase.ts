import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isSupabaseConfigured = Boolean(url && key && !url.includes('your-project'))

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, key!)
  : null

export type Project = {
  id: string
  title: string
  description: string
  category: string
  status: string
  image_url: string | null
  project_url: string | null
  domain: string | null
  metadata: Record<string, unknown>
  follower_count: number
  created_at: string
}

export type MediaItem = {
  id: string
  title: string
  description: string | null
  media_type: 'image' | 'video' | 'document' | 'pdf' | 'audio'
  file_url: string
  file_size: number | null
  created_at: string
}

export type Message = {
  id: string
  conversation_id: string
  sender_type: 'visitor' | 'admin' | 'ai'
  content: string | null
  attachment_url: string | null
  reactions: string[]
  created_at: string
}

export type Conversation = {
  id: string
  visitor_id: string
  display_name: string
  pinned: boolean
  archived: boolean
  last_message_at: string
}

export type FeedbackItem = {
  id: string
  username: string
  content: string
  rating: number | null
  created_at: string
}

export type AnalyticsRow = {
  id: string
  session_id: string
  device_type: string | null
  browser: string | null
  country: string | null
  screen_size: string | null
  operating_system: string | null
  referral_source: string | null
  page_path: string | null
  visited_at: string
}
