import { useEffect, useState, Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'
import NodeField from '../components/NodeField'
import MagneticButton from '../components/MagneticButton'
import SwordsmanSilhouette from '../components/SwordsmanSilhouette'
import { profile } from '../data/portfolio'
import { useSlash } from '../context/SlashContext'

const ParticleField3D = lazy(() => import('../components/ParticleField3D'))

function RotatingRole() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % profile.roles.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="relative inline-block h-[1.4em] overflow-hidden align-bottom">
      {profile.roles.map((role, i) => (
        <motion.span
          key={role}
          className="absolute left-0 top-0 w-full whitespace-nowrap text-jade-bright"
          initial={false}
          animate={
            i === index
              ? { y: 0, opacity: 1 }
              : { y: i < index || (index === 0 && i === profile.roles.length - 1) ? -24 : 24, opacity: 0 }
          }
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          {role}
        </motion.span>
      ))}
      <span className="opacity-0">{profile.roles[0]}</span>
    </span>
  )
}

function scrollToId(id) {
  const el = document.querySelector(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const { triggerSlash } = useSlash()

  const go = (id) => {
    triggerSlash()
    scrollToId(id)
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full bg-jade/[0.14] blur-[100px]" />
        <div className="absolute -right-24 -bottom-24 h-[420px] w-[420px] rounded-full bg-[#4a5568]/[0.14] blur-[100px]" />
        <div className="absolute inset-0 grid-overlay" />
        <NodeField />
        <div className="absolute inset-0 opacity-70 mix-blend-screen">
          <Suspense fallback={null}>
            <ParticleField3D />
          </Suspense>
        </div>
        {/* ambient warrior silhouette — original geometric design, ~7% opacity */}
        <SwordsmanSilhouette className="pointer-events-none absolute right-[6%] top-1/2 hidden h-[80vh] -translate-y-1/2 text-jade opacity-[0.07] md:block" />
      </div>

      <div className="section-container relative z-[2] flex flex-col items-center pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-jade/25 bg-jade/[0.08] px-4 py-1.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.15em] text-jade-bright"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-jade-bright opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-jade-bright" />
          </span>
          {profile.status}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="font-display text-[clamp(2.4rem,6.5vw,5rem)] font-extrabold leading-[1.05] tracking-tight text-ivory"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mt-6 font-mono text-sm uppercase tracking-[0.08em] text-white/45"
        >
          <RotatingRole />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-6 max-w-lg text-[1.02rem] font-light leading-[1.85] text-white/50"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-11 flex flex-wrap justify-center gap-4"
        >
          <MagneticButton
            onClick={(e) => {
              e.preventDefault()
              go('#skills')
            }}
            href="#skills"
            className="inline-flex items-center gap-2 rounded-full bg-jade px-8 py-3.5 font-display text-sm font-bold text-ink transition-shadow hover:shadow-[0_12px_36px_rgba(43,180,137,0.3)]"
          >
            Explore My Skills <FiArrowDown />
          </MagneticButton>
          <MagneticButton
            onClick={(e) => {
              e.preventDefault()
              go('#projects')
            }}
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-3.5 font-display text-sm font-semibold text-white/70 transition-colors hover:border-white/40 hover:text-white"
          >
            View Projects <FiArrowUpRight />
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/25"
      >
        <motion.div
          className="h-12 w-px bg-gradient-to-b from-transparent to-jade/60"
          animate={{ height: [48, 18, 48], opacity: [1, 0.25, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        scroll
      </motion.div>
    </section>
  )
}
