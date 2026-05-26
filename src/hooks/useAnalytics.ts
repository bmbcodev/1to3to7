import { useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured, type AnalyticsRow } from '@/lib/supabase'
import { localStore } from '@/lib/localStore'

export function useAnalytics() {
  const [rows, setRows] = useState<AnalyticsRow[]>([])

  useEffect(() => {
    async function load() {
      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase
          .from('visitor_analytics')
          .select('*')
          .order('visited_at', { ascending: false })
          .limit(500)
        setRows((data as AnalyticsRow[]) ?? [])
      } else {
        setRows(localStore.getAnalytics())
      }
    }
    load()
  }, [])

  const stats = {
    totalVisits: rows.length,
    uniqueSessions: new Set(rows.map((r) => r.session_id)).size,
    byDevice: countBy(rows, 'device_type'),
    byBrowser: countBy(rows, 'browser'),
    byPage: countBy(rows, 'page_path'),
    byCountry: countBy(rows, 'country'),
  }

  return { rows, stats }
}

function countBy(rows: AnalyticsRow[], key: keyof AnalyticsRow) {
  const map: Record<string, number> = {}
  for (const row of rows) {
    const v = String(row[key] ?? 'unknown')
    map[v] = (map[v] ?? 0) + 1
  }
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}
