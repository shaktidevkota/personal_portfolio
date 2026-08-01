import { AnimatePresence, motion } from 'framer-motion'
import { useSlash } from '../context/SlashContext'

export default function SlashOverlay() {
  const { active, quote } = useSlash()

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <motion.line
              x1="-5"
              y1="102"
              x2="105"
              y2="-2"
              stroke="#3fd6a6"
              strokeWidth="0.6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.6, times: [0, 0.15, 0.6, 1], ease: 'easeOut' }}
            />
          </svg>
          {quote && (
            <motion.span
              className="relative mt-24 font-mono text-xs uppercase tracking-[0.3em] text-jade-bright"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: [0, 1, 1, 0], y: 0 }}
              transition={{ duration: 1.3, delay: 0.15 }}
            >
              {quote}
            </motion.span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
