import { motion } from 'framer-motion'
import { fadeLeft, stagger, viewportOnce } from '../animations/variants'
import StatCard from '../components/StatCard'
import { aboutCopy, stats } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden bg-panel">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-jade/[0.05] blur-[90px]" />
      <div className="section-container">
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.25em] text-jade-bright">
          {aboutCopy.eyebrow}
        </p>

        <div className="grid gap-16 md:grid-cols-2 md:items-center">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <h2 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ivory md:text-[3rem]">
              {aboutCopy.title.split(',')[0]},
              <br />
              {aboutCopy.title.split(',')[1]}
            </h2>
            <p className="mt-6 text-[1.02rem] font-light leading-[1.9] text-white/55">
              {aboutCopy.body}
            </p>
          </motion.div>

          <motion.div
            variants={stagger()}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((s, i) => (
              <StatCard key={s.label} num={s.num} label={s.label} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
