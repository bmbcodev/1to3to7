export type ThinkingMode =
  | 'einstein'
  | 'tesla'
  | 'edison'
  | 'researcher'
  | 'teacher'
  | 'engineer'
  | 'ux'

export const THINKING_MODES: {
  id: ThinkingMode
  label: string
  description: string
}[] = [
  { id: 'einstein', label: 'Einstein', description: 'Deep theoretical reasoning' },
  { id: 'tesla', label: 'Tesla', description: 'Visionary engineering intuition' },
  { id: 'edison', label: 'Edison', description: 'Iterative experimentation focus' },
  { id: 'researcher', label: 'Researcher', description: 'Evidence-based analysis' },
  { id: 'teacher', label: 'Teacher', description: 'Clear step-by-step guidance' },
  { id: 'engineer', label: 'Full Stack Engineer', description: 'Production-ready code' },
  { id: 'ux', label: 'UX Designer', description: 'Human-centered design thinking' },
]

const MODE_PROMPTS: Record<ThinkingMode, string> = {
  einstein: 'Respond as Einstein would: profound, curious, using thought experiments.',
  tesla: 'Respond as Tesla would: visionary, electrical metaphors, bold innovation.',
  edison: 'Respond as Edison would: practical, iterative, persistence-focused.',
  researcher: 'Respond as a rigorous researcher: citations mindset, structured findings.',
  teacher: 'Respond as a patient teacher: simple steps, examples, encouragement.',
  engineer: 'Respond as a senior full-stack engineer: clean code, architecture, best practices.',
  ux: 'Respond as a UX designer: user needs, accessibility, visual hierarchy.',
}

export async function askBmbDevAi(
  prompt: string,
  mode: ThinkingMode,
  context?: string,
): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY as string | undefined
  const system = `You are BMB DEV AI, the intelligence layer of Rwanda Youth Idea Develop Hub by founder Bizimana Fils. ${MODE_PROMPTS[mode]} Be helpful, premium, and youth-innovation focused.${context ? `\n\nContext:\n${context}` : ''}`

  if (apiKey && !apiKey.includes('optional')) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: prompt },
          ],
          max_tokens: 2000,
        }),
      })
      if (res.ok) {
        const data = await res.json()
        return data.choices?.[0]?.message?.content ?? 'No response generated.'
      }
    } catch {
      // fall through to local
    }
  }

  return generateLocalResponse(prompt, mode)
}

function generateLocalResponse(prompt: string, mode: ThinkingMode): string {
  const intro = `**BMB DEV AI** · ${THINKING_MODES.find((m) => m.id === mode)?.label} mode\n\n`
  const lower = prompt.toLowerCase()

  if (lower.includes('code') || lower.includes('react') || lower.includes('function')) {
    return `${intro}Here's a structured approach for your request:\n\n\`\`\`tsx\n// Rwanda Youth Hub component pattern\nexport function InnovationCard({ title, children }: { title: string; children: React.ReactNode }) {\n  return (\n    <article className="glass glow-border rounded-2xl p-6 transition hover:scale-[1.02]\">\n      <h3 className="text-rwanda-gold font-semibold">{title}</h3>\n      {children}\n    </article>\n  );\n}\n\`\`\`\n\n*Connect \`VITE_OPENAI_API_KEY\` in \`.env\` for live AI responses.*`
  }

  if (lower.includes('pdf') || lower.includes('document')) {
    return `${intro}Document analysis ready. Upload your PDF in the workspace panel — I'll extract key sections, summarize findings, and suggest action items for your youth innovation project.`
  }

  return `${intro}Thank you for engaging with the Rwanda Youth Idea Develop Hub ecosystem.\n\n**Your question:** ${prompt.slice(0, 200)}${prompt.length > 200 ? '…' : ''}\n\n**Analysis:** As your ${mode} persona assistant, I recommend breaking this into: (1) research phase, (2) prototype with BMB tools, (3) community feedback via the hub messaging system, (4) iterate with founder mentorship.\n\n> Add \`VITE_OPENAI_API_KEY\` to enable full cloud AI capabilities.`
}
