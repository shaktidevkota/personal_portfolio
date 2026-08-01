import { motion, useMotionTemplate } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { fadeUp, viewportOnce } from '../animations/variants'
import Icon from './Icon'
import useTilt from '../hooks/useTilt'

export default function ProjectCard({ project, index }) {
  const { rotateX, rotateY, glowX, glowY, onMouseMove, onMouseLeave } = useTilt(5)
  const glowBg = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(43,180,137,0.16), transparent 60%)`

  return (
    <motion.a
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      href={project.href}
      target="_blank"
      rel="noreferrer"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay: (index % 2) * 0.1 }}
      whileHover={{ y: -5 }}
      className="group relative block overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-7 text-ink transition-shadow hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)]"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glowBg }}
      />
      <span className="pointer-events-none absolute inset-y-0 -left-full w-full bg-gradient-to-r from-transparent via-jade/[0.05] to-transparent transition-[left] duration-500 group-hover:left-full" />
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-jade/10 text-jade-dim">
          <Icon name={project.icon} className="text-lg" />
        </div>
        <FiArrowUpRight className="text-black/15 transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-jade-dim" />
      </div>
      <h3 className="mb-2 font-display text-[1.05rem] font-bold text-ink">{project.name}</h3>
      <p className="text-[0.85rem] leading-relaxed text-black/55">{project.desc}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-black/[0.08] bg-black/[0.03] px-3 py-1 text-[0.72rem] font-medium text-black/50 transition-colors group-hover:border-jade/25 group-hover:bg-jade/[0.08] group-hover:text-jade-dim"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.a>
  )
}
