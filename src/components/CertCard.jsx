import { motion, useMotionTemplate } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { fadeUp, viewportOnce } from '../animations/variants'
import Icon from './Icon'
import useTilt from '../hooks/useTilt'

export default function CertCard({ cert, index }) {
  const { rotateX, rotateY, glowX, glowY, onMouseMove, onMouseLeave } = useTilt(4)
  const glowBg = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(43,180,137,0.14), transparent 60%)`

  return (
    <motion.a
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      href={cert.href}
      target="_blank"
      rel="noreferrer"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay: (index % 3) * 0.08 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 text-ivory transition-all hover:border-jade/35 hover:bg-white/[0.05] hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glowBg }}
      />
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-jade/10 text-jade-bright">
        <Icon name={cert.icon} className="text-lg" />
      </div>
      <div>
        <div className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white/40">
          {cert.issuer}
        </div>
        <div className="mt-1.5 font-display text-[0.95rem] font-bold leading-snug text-ivory">
          {cert.name}
        </div>
        {cert.date && <div className="mt-1 text-[0.78rem] text-white/35">{cert.date}</div>}
      </div>
      <div className="mt-auto flex items-center gap-1.5 pt-2 font-mono text-[0.75rem] font-semibold text-jade-bright transition-all group-hover:gap-2.5">
        View Certificate <FiArrowUpRight />
      </div>
    </motion.a>
  )
}
