import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Variant = 'diamond' | 'chevron' | 'concentric' | 'ring' | 'divider'

export function ImigongoPattern({
  variant = 'diamond',
  className = '',
  animate = false,
}: {
  variant?: Variant
  className?: string
  animate?: boolean
}) {
  const svg = VARIANTS[variant]
  const Wrapper = animate ? motion.div : 'div'
  const motionProps = animate
    ? {
        animate: { rotate: [0, 360] },
        transition: { duration: 24, repeat: Infinity, ease: 'linear' as const },
      }
    : {}

  return (
    <Wrapper className={className} {...motionProps}>
      {svg}
    </Wrapper>
  )
}

const VARIANTS: Record<Variant, ReactNode> = {
  diamond: (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <rect width="100" height="100" fill="none" />
      {[0, 8, 16, 24, 32].map((inset) => (
        <polygon
          key={inset}
          points={`50,${inset} ${100 - inset},50 50,${100 - inset} ${inset},50`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      ))}
      <polygon points="50,42 58,50 50,58 42,50" fill="currentColor" />
    </svg>
  ),
  chevron: (
    <svg viewBox="0 0 120 40" className="h-full w-full" aria-hidden>
      {Array.from({ length: 8 }).map((_, i) => (
        <path
          key={i}
          d={`M${i * 15} 40 L${i * 15 + 7.5} 0 L${i * 15 + 15} 40 Z`}
          fill={i % 2 === 0 ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
    </svg>
  ),
  concentric: (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      {[45, 38, 31, 24, 17, 10].map((r) => (
        <rect
          key={r}
          x={50 - r}
          y={50 - r}
          width={r * 2}
          height={r * 2}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      ))}
    </svg>
  ),
  ring: (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="2" />
      {[0, 45, 90, 135].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 50 50)`}>
          <path d="M50 50 L50 8 L58 18 L50 28 L42 18 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </g>
      ))}
      <circle cx="50" cy="50" r="4" fill="currentColor" />
    </svg>
  ),
  divider: (
    <svg viewBox="0 0 400 24" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
      <pattern id="zig" width="20" height="24" patternUnits="userSpaceOnUse">
        <path d="M0 24 L10 0 L20 24" fill="none" stroke="currentColor" strokeWidth="2" />
      </pattern>
      <rect width="400" height="24" fill="url(#zig)" />
    </svg>
  ),
}

export function ImigongoLoader() {
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        className="h-16 w-16 text-rwanda-gold"
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ImigongoPattern variant="diamond" animate />
      </motion.div>
      <p className="text-sm tracking-widest text-white/60 uppercase">Loading</p>
    </div>
  )
}

export function SectionDivider() {
  return (
    <div className="mx-auto my-8 max-w-4xl text-rwanda-gold/50">
      <ImigongoPattern variant="divider" />
    </div>
  )
}
