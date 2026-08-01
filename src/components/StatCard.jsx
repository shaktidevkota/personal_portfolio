import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function AnimatedNumber({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState('0')
  const numeric = parseInt(value, 10)
  const isSymbol = Number.isNaN(numeric)

  useEffect(() => {
    if (!inView) return
    if (isSymbol) {
      setDisplay(value)
      return
    }
    let start = null
    const duration = 1400
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const suffix = value.replace(/[0-9]/g, '')
      setDisplay(Math.floor(eased * numeric) + suffix)
      if (progress < 1) requestAnimationFrame(step)
      else setDisplay(value)
    }
    requestAnimationFrame(step)
  }, [inView, isSymbol, numeric, value])

  return <span ref={ref}>{display}</span>
}

export default function StatCard({ num, label, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition-colors hover:border-jade/30"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-jade/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="relative block font-display text-3xl font-extrabold text-jade-bright">
        <AnimatedNumber value={num} />
      </span>
      <span className="relative mt-1 block text-[0.7rem] uppercase tracking-[0.14em] text-white/40">
        {label}
      </span>
    </motion.div>
  )
}
