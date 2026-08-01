import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function SkillBar({ name, pct }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <div ref={ref} className="grid grid-cols-[110px_1fr_36px] items-center gap-4 md:grid-cols-[150px_1fr_36px]">
      <span className="truncate whitespace-nowrap text-sm font-medium text-ink/85">{name}</span>
      <div className="relative h-[7px] overflow-hidden rounded-full bg-black/[0.07]">
        <motion.div
          className="relative h-full rounded-full bg-gradient-to-r from-jade-dim to-jade-bright"
          initial={{ width: '0%' }}
          animate={{ width: inView ? `${pct}%` : '0%' }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="absolute inset-0 -translate-x-full animate-[shimmer_2.4s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        </motion.div>
      </div>
      <span className="text-right font-mono text-xs font-semibold text-ink/45">{pct}%</span>
    </div>
  )
}
