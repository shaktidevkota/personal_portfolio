import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// A leaf shape drifting across in a light gust — original, simple geometry,
// nothing anime-specific. Appears occasionally, never loops constantly, so
// it reads as ambient weather rather than a persistent animation.
function Leaf({ id, top, duration, scale, onDone }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="fixed z-[3] h-5 w-5 text-jade/25"
      style={{ top: `${top}%`, left: '-6%', scale }}
      initial={{ x: '0vw', y: 0, rotate: 0, opacity: 0 }}
      animate={{
        x: '112vw',
        y: [0, -18, 10, -8, 0],
        rotate: [0, 40, -25, 60, 20],
        opacity: [0, 0.9, 0.9, 0.9, 0],
      }}
      transition={{ duration, ease: 'easeInOut' }}
      onAnimationComplete={() => onDone(id)}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M12 2c5 0 9 4 9 9-5 1-9-1-9-1s-4 2-9 1c0-5 4-9 9-9z"
      />
      <path stroke="currentColor" strokeWidth="0.6" d="M12 2v18" fill="none" />
    </motion.svg>
  )
}

export default function WindLeaves() {
  const [leaves, setLeaves] = useState([])

  useEffect(() => {
    const spawn = () => {
      const id = Date.now() + Math.random()
      setLeaves((prev) => [
        ...prev,
        {
          id,
          top: 15 + Math.random() * 65,
          duration: 9 + Math.random() * 5,
          scale: 0.7 + Math.random() * 0.6,
        },
      ])
    }

    // First leaf drifts by after a calm pause; then only occasionally.
    const initial = setTimeout(spawn, 6000)
    const interval = setInterval(spawn, 16000 + Math.random() * 8000)
    return () => {
      clearTimeout(initial)
      clearInterval(interval)
    }
  }, [])

  const remove = (id) => setLeaves((prev) => prev.filter((l) => l.id !== id))

  return (
    <div className="pointer-events-none fixed inset-0 z-[3] overflow-hidden">
      <AnimatePresence>
        {leaves.map((l) => (
          <Leaf key={l.id} {...l} onDone={remove} />
        ))}
      </AnimatePresence>
    </div>
  )
}
