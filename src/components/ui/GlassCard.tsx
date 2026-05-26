import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { ImigongoPattern } from '../patterns/ImigongoPattern'

export function GlassCard({
  children,
  className = '',
  glow = false,
  watermark = false,
}: {
  children: ReactNode
  className?: string
  glow?: boolean
  watermark?: boolean
}) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`glass relative overflow-hidden rounded-2xl p-6 ${glow ? 'glow-border' : ''} ${className}`}
    >
      {watermark && (
        <div className="imigongo-watermark absolute inset-0 flex items-center justify-center text-white">
          <ImigongoPattern variant="diamond" className="h-48 w-48" />
        </div>
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
