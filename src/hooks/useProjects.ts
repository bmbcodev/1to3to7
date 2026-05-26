import { useCallback, useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured, type Project } from '@/lib/supabase'
import { localStore } from '@/lib/localStore'

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false })
      setProjects((data as Project[]) ?? [])
    } else {
      setProjects(localStore.getProjects())
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const saveProject = async (project: Partial<Project> & { title: string }) => {
    if (isSupabaseConfigured && supabase) {
      if (project.id) {
        await supabase.from('projects').update(project).eq('id', project.id)
      } else {
        await supabase.from('projects').insert(project)
      }
    } else {
      const list = localStore.getProjects()
      if (project.id) {
        const idx = list.findIndex((p) => p.id === project.id)
        if (idx >= 0) list[idx] = { ...list[idx], ...project } as Project
      } else {
        list.unshift({
          id: crypto.randomUUID(),
          follower_count: 0,
          created_at: new Date().toISOString(),
          description: '',
          category: 'General',
          status: 'active',
          image_url: null,
          project_url: null,
          domain: null,
          metadata: {},
          ...project,
        } as Project)
      }
      localStore.setProjects(list)
    }
    await refresh()
  }

  const deleteProject = async (id: string) => {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('projects').delete().eq('id', id)
    } else {
      localStore.setProjects(localStore.getProjects().filter((p) => p.id !== id))
    }
    await refresh()
  }

  return { projects, loading, refresh, saveProject, deleteProject }
}
