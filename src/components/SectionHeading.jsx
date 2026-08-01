import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../animations/variants'

export default function SectionHeading({
  eyebrow,
  title,
  desc,
  align = 'left',
  tone = 'light',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'
  const titleColor = tone === 'dark' ? 'text-ink' : 'text-ivory'
  const eyebrowColor = tone === 'dark' ? 'text-jade-dim' : 'text-jade-bright'

  return (
    <div className={alignClass}>
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className={`mb-3 font-mono text-xs font-medium uppercase tracking-[0.25em] ${eyebrowColor}`}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className={`font-display text-4xl font-bold leading-[1.06] tracking-tight md:text-5xl ${titleColor}`}
      >
        {title}
      </motion.h2>
      {desc && (
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className={`mt-4 max-w-xl text-[0.97rem] leading-relaxed ${
            tone === 'dark' ? 'text-black/55' : 'text-white/45'
          } ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {desc}
        </motion.p>
      )}
    </div>
  )
}
