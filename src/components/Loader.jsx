import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center gap-4 bg-ink"
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }}
        >
          <div className="relative h-px w-40 overflow-hidden bg-white/10">
            <motion.div
              className="absolute inset-y-0 left-0 bg-jade"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
          <motion.span
            className="font-mono text-[0.65rem] uppercase tracking-[0.35em] text-steel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Sharpening the edges
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
