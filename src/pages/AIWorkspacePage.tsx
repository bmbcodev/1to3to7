import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronDown, ChevronUp, Paperclip, Send, Sparkles } from 'lucide-react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { ImigongoPattern } from '@/components/patterns/ImigongoPattern'
import { askBmbDevAi, THINKING_MODES, type ThinkingMode } from '@/lib/ai'
import { trackPageView } from '@/lib/analytics'
import { useEffect } from 'react'

type AiMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
  expanded?: boolean
}

function extractCodeBlocks(text: string) {
  const parts: { type: 'text' | 'code'; content: string; lang?: string }[] = []
  const regex = /```(\w*)\n([\s\S]*?)```/g
  let last = 0
  let match
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push({ type: 'text', content: text.slice(last, match.index) })
    parts.push({ type: 'code', content: match[2], lang: match[1] || 'tsx' })
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push({ type: 'text', content: text.slice(last) })
  return parts.length ? parts : [{ type: 'text' as const, content: text }]
}

export function AIWorkspacePage() {
  const [mode, setMode] = useState<ThinkingMode>('engineer')
  const [messages, setMessages] = useState<AiMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [fileContext, setFileContext] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    trackPageView('/ai')
  }, [])

  const handleFile = async (file: File) => {
    if (file.type.startsWith('text/') || file.name.endsWith('.json') || file.name.endsWith('.md')) {
      const text = await file.text()
      setFileContext(text.slice(0, 8000))
    } else if (file.type === 'application/pdf') {
      setFileContext(`[PDF uploaded: ${file.name} — connect OpenAI API for full PDF parsing]`)
    } else if (file.type.startsWith('image/')) {
      setFileContext(`[Image uploaded: ${file.name} — visual analysis available with API key]`)
    }
  }

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg: AiMessage = { id: crypto.randomUUID(), role: 'user', content: input }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setLoading(true)
    try {
      const reply = await askBmbDevAi(input, mode, fileContext || undefined)
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'assistant', content: reply, expanded: false }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="ai-workspace-solid flex min-h-screen flex-col text-white">
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 text-white/70 hover:text-white">
          <ArrowLeft size={20} /> Hub
        </Link>
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12">
            <motion.div
              className="absolute inset-0 text-rwanda-gold"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <ImigongoPattern variant="ring" />
            </motion.div>
            <img src="/assets/logo.png" alt="BMB DEV AI" className="relative z-10 h-12 w-12 rounded-full object-cover" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-rwanda-gold">BMB DEV AI</h1>
            <p className="text-xs text-white/50">Solid workspace · No transparency</p>
          </div>
        </div>
        <Sparkles className="text-rwanda-gold" />
      </header>

      <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        <aside className="border-b border-white/10 p-4 lg:w-64 lg:border-r lg:border-b-0">
          <p className="mb-2 text-xs tracking-wider text-white/50 uppercase">Thinking Mode</p>
          <div className="space-y-1">
            {THINKING_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                  mode === m.id ? 'bg-rwanda-red/30 text-rwanda-gold' : 'hover:bg-white/5'
                }`}
              >
                {m.label}
                <span className="block text-xs text-white/40">{m.description}</span>
              </button>
            ))}
          </div>
        </aside>

        <main className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto p-4 md:p-6">
            {messages.length === 0 && (
              <div className="flex h-full flex-col items-center justify-center text-center text-white/40">
                <p className="mb-2 text-lg">Welcome to BMB DEV AI</p>
                <p className="max-w-md text-sm">Upload files, generate code, analyze documents, create charts.</p>
              </div>
            )}
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-xl border border-white/10 p-4 ${
                    msg.role === 'user' ? 'ml-8 bg-white/5' : 'mr-8 bg-[#16162a]'
                  }`}
                >
                  {extractCodeBlocks(msg.content).map((part, i) =>
                    part.type === 'code' ? (
                      <SyntaxHighlighter
                        key={i}
                        language={part.lang}
                        style={vscDarkPlus}
                        customStyle={{ borderRadius: 8, marginTop: 8 }}
                      >
                        {part.content}
                      </SyntaxHighlighter>
                    ) : (
                      <div key={i} className="prose prose-invert max-w-none text-sm whitespace-pre-wrap">
                        {(msg.expanded ? part.content : part.content.slice(0, 600)) +
                          (!msg.expanded && part.content.length > 600 ? '…' : '')}
                      </div>
                    ),
                  )}
                  {msg.role === 'assistant' && msg.content.length > 600 && (
                    <button
                      type="button"
                      className="mt-2 flex items-center gap-1 text-xs text-rwanda-gold"
                      onClick={() =>
                        setMessages((msgs) =>
                          msgs.map((m) => (m.id === msg.id ? { ...m, expanded: !m.expanded } : m)),
                        )
                      }
                    >
                      {msg.expanded ? (
                        <>
                          <ChevronUp size={14} /> Collapse
                        </>
                      ) : (
                        <>
                          <ChevronDown size={14} /> See Full Answer
                        </>
                      )}
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
            {loading && (
              <div className="flex items-center gap-2 text-sm text-rwanda-gold">
                <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }}>
                  BMB DEV AI is thinking…
                </motion.span>
              </div>
            )}
          </div>

          <div className="border-t border-white/10 p-4">
            {fileContext && (
              <p className="mb-2 truncate text-xs text-white/40">Context loaded ({fileContext.length} chars)</p>
            )}
            <div className="flex gap-2">
              <input ref={fileRef} type="file" className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
              <button type="button" className="rounded-lg p-2 hover:bg-white/10" onClick={() => fileRef.current?.click()}>
                <Paperclip size={20} />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
                placeholder="Ask BMB DEV AI…"
                className="flex-1 rounded-xl border border-white/15 bg-[#16162a] px-4 py-3 outline-none focus:border-rwanda-gold"
              />
              <button type="button" className="btn-primary px-4" onClick={send} disabled={loading}>
                <Send size={18} />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
