import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../animations/variants'
import Icon from './Icon'
import SkillBar from './SkillBar'

export default function SkillCard({ category, index }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay: (index % 2) * 0.08 }}
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-black/[0.06] bg-white p-7 shadow-[0_2px_20px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-[0_10px_40px_rgba(0,0,0,0.1)]"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-jade/10 text-jade-dim">
          <Icon name={category.icon} className="text-base" />
        </div>
        <span className="font-display text-sm font-bold tracking-wide text-ink">
          {category.title}
        </span>
        <div className="h-px flex-1 bg-black/[0.07]" />
      </div>
      <div className="flex flex-col gap-3.5">
        {category.skills.map((s) => (
          <SkillBar key={s.name} name={s.name} pct={s.pct} />
        ))}
      </div>
    </motion.div>
  )
}
