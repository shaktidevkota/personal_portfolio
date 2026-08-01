import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../animations/variants'
import SectionHeading from '../components/SectionHeading'
import Icon from '../components/Icon'
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <section id="education" className="section-pad bg-ink">
      <div className="section-container">
        <SectionHeading eyebrow="Academic Background" title="Education" />

        <div className="relative mt-14">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-jade to-white/10" />
          <div className="flex flex-col gap-10">
            {education.map((e, i) => (
              <motion.div
                key={e.degree}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                transition={{ delay: i * 0.1 }}
                className="relative flex gap-7 pl-0"
              >
                <div className="relative z-[1] flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-jade bg-ink text-jade-bright">
                  <Icon name={e.icon} className="text-sm" />
                </div>
                <div className="flex-1 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6">
                  <div className="mb-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-jade-bright">
                    {e.period}
                  </div>
                  <div className="font-display text-[1.02rem] font-bold leading-snug text-ivory">
                    {e.degree}
                  </div>
                  <div className="mt-1 text-sm text-white/45">{e.school}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
