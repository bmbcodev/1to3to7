import { supabase, isSupabaseConfigured } from './supabase'
import { localStore } from './localStore'

const SESSION_KEY = 'ryidh_session'

function getSessionId(): string {
  let id = sessionStorage.getItem(SESSION_KEY)
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem(SESSION_KEY, id)
  }
  return id
}

function detectDevice(): string {
  const w = window.innerWidth
  if (w < 640) return 'phone'
  if (w < 1024) return 'tablet'
  if (w < 1536) return 'desktop'
  return 'large'
}

function detectBrowser(): string {
  const ua = navigator.userAgent
  if (ua.includes('Firefox')) return 'Firefox'
  if (ua.includes('Edg')) return 'Edge'
  if (ua.includes('Chrome')) return 'Chrome'
  if (ua.includes('Safari')) return 'Safari'
  return 'Other'
}

function detectOS(): string {
  const ua = navigator.userAgent
  if (ua.includes('Win')) return 'Windows'
  if (ua.includes('Mac')) return 'macOS'
  if (ua.includes('Linux')) return 'Linux'
  if (ua.includes('Android')) return 'Android'
  if (ua.includes('iPhone') || ua.includes('iPad')) return 'iOS'
  return 'Unknown'
}

export async function trackPageView(pagePath: string): Promise<void> {
  const payload = {
    session_id: getSessionId(),
    device_type: detectDevice(),
    browser: detectBrowser(),
    country: 'RW',
    screen_size: `${window.innerWidth}x${window.innerHeight}`,
    operating_system: detectOS(),
    referral_source: document.referrer || 'direct',
    page_path: pagePath,
    visited_at: new Date().toISOString(),
  }

  if (isSupabaseConfigured && supabase) {
    await supabase.from('visitor_analytics').insert(payload)
    return
  }

  localStore.pushAnalytics(payload)
}

export function getVisitorId(): string {
  const key = 'ryidh_visitor'
  let id = localStorage.getItem(key)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(key, id)
  }
  return id
}
