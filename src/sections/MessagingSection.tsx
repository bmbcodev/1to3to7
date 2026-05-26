import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Paperclip, Send, Smile } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionDivider } from '@/components/patterns/ImigongoPattern'
import { getVisitorId } from '@/lib/analytics'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

type ChatMessage = {
  id: string
  sender_type: 'visitor' | 'admin' | 'ai'
  content: string
  created_at: string
  reactions: string[]
}

const EMOJIS = ['👍', '❤️', '🔥', '✨', '🇷🇼', '🚀']

export function MessagingSection() {
  const [displayName, setDisplayName] = useState(() => localStorage.getItem('ryidh_display_name') ?? '')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [conversationId, setConversationId] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (!conversationId || !isSupabaseConfigured || !supabase) return
    const channel = supabase
      .channel(`messages:${conversationId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` },
        (payload) => {
          setMessages((m) => [...m, payload.new as ChatMessage])
        },
      )
      .subscribe()
    return () => {
      void supabase?.removeChannel(channel)
    }
  }, [conversationId])

  const initChat = async () => {
    if (!displayName.trim()) return
    localStorage.setItem('ryidh_display_name', displayName)
    const visitorId = getVisitorId()

    if (isSupabaseConfigured && supabase) {
      const { data: existing } = await supabase
        .from('conversations')
        .select('id')
        .eq('visitor_id', visitorId)
        .maybeSingle()

      let convId = existing?.id
      if (!convId) {
        const { data } = await supabase
          .from('conversations')
          .insert({ visitor_id: visitorId, display_name: displayName })
          .select('id')
          .single()
        convId = data?.id
      }
      setConversationId(convId ?? null)

      if (convId) {
        const { data: msgs } = await supabase
          .from('messages')
          .select('*')
          .eq('conversation_id', convId)
          .order('created_at')
        setMessages((msgs as ChatMessage[]) ?? [])
      }
    } else {
      const key = `ryidh_chat_${visitorId}`
      setConversationId(visitorId)
      setMessages(JSON.parse(localStorage.getItem(key) ?? '[]'))
    }
  }

  const sendMessage = async () => {
    if (!input.trim() || !conversationId) return
    const msg: ChatMessage = {
      id: crypto.randomUUID(),
      sender_type: 'visitor',
      content: input,
      created_at: new Date().toISOString(),
      reactions: [],
    }

    if (isSupabaseConfigured && supabase) {
      await supabase.from('messages').insert({
        conversation_id: conversationId,
        sender_type: 'visitor',
        content: input,
      })
    } else {
      const key = `ryidh_chat_${getVisitorId()}`
      const list = [...messages, msg]
      localStorage.setItem(key, JSON.stringify(list))
      setMessages(list)
    }

    setInput('')
    if (isSupabaseConfigured) setMessages((m) => [...m, msg])
  }

  const addReaction = (msgId: string, emoji: string) => {
    setMessages((msgs) =>
      msgs.map((m) => (m.id === msgId ? { ...m, reactions: [...m.reactions, emoji] } : m)),
    )
  }

  return (
    <section id="messages" className="section-padding pb-32 md:pb-20">
      <SectionDivider />
      <h2 className="mb-8 text-center text-3xl font-bold">
        Social <span className="text-rwanda-gold">Messaging</span>
      </h2>

      <GlassCard className="mx-auto max-w-3xl" glow>
        {!conversationId ? (
          <div className="space-y-4">
            <p className="text-white/70">Create a display name to message the founder in real time.</p>
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your display name"
              className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 outline-none focus:border-rwanda-gold"
            />
            <button type="button" className="btn-primary w-full" onClick={initChat}>
              Start Conversation
            </button>
          </div>
        ) : (
          <>
            <div className="mb-4 max-h-80 space-y-3 overflow-y-auto rounded-xl bg-black/20 p-4">
              {messages.length === 0 && (
                <p className="text-center text-sm text-white/50">Send your first message to Bizimana Fils</p>
              )}
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: m.sender_type === 'visitor' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${m.sender_type === 'visitor' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                      m.sender_type === 'visitor'
                        ? 'bg-rwanda-red/40'
                        : m.sender_type === 'ai'
                          ? 'bg-rwanda-gold/20'
                          : 'bg-white/10'
                    }`}
                  >
                    <p className="text-sm">{m.content}</p>
                    <div className="mt-1 flex gap-1">
                      {m.reactions.map((r, i) => (
                        <span key={i} className="text-xs">
                          {r}
                        </span>
                      ))}
                      {EMOJIS.slice(0, 3).map((e) => (
                        <button
                          key={e}
                          type="button"
                          className="text-xs opacity-50 hover:opacity-100"
                          onClick={() => addReaction(m.id, e)}
                        >
                          {e}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={bottomRef} />
            </div>
            <div className="flex gap-2">
              <button type="button" className="rounded-lg p-2 hover:bg-white/10" aria-label="Attach">
                <Paperclip size={20} />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type a message…"
                className="flex-1 rounded-xl border border-white/20 bg-black/30 px-4 py-2 outline-none"
              />
              <button type="button" className="btn-primary px-4" onClick={sendMessage}>
                <Send size={18} />
              </button>
            </div>
            <p className="mt-2 flex items-center gap-1 text-xs text-white/40">
              <Smile size={12} /> React with emojis · Founder replies live from admin dashboard
            </p>
          </>
        )}
      </GlassCard>
    </section>
  )
}
