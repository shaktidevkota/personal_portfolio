import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { fadeUp, viewportOnce } from '../animations/variants'
import SectionHeading from '../components/SectionHeading'
import Icon from '../components/Icon'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="section-pad bg-panel">
      <div className="section-container">
        <SectionHeading eyebrow="Work History" title="Experience" />

        <div className="mt-14 flex flex-col gap-5">
          {experience.map((job, i) => (
            <motion.div
              key={job.role}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className="grid grid-cols-[auto_1fr] gap-6 rounded-[20px] border border-white/[0.07] bg-white/[0.03] p-8 transition-colors hover:border-jade/25"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-jade/10 text-jade-bright">
                <Icon name={job.icon} className="text-lg" />
              </div>
              <div>
                <div className="mb-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-jade-bright">
                  {job.period}
                </div>
                <div className="font-display text-[1.05rem] font-bold text-ivory">
                  {job.role}
                </div>
                <div className="mb-3 text-sm text-white/40">{job.company}</div>
                <p className="text-[0.9rem] leading-[1.8] text-white/50">{job.desc}</p>
                {job.href ? (
                  <a
                    href={job.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-jade-bright transition-colors hover:text-jade"
                  >
                    View Repository <FiArrowUpRight className="text-sm" />
                  </a>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[0.68rem] text-white/45"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
