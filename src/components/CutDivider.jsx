import { motion } from 'framer-motion'
import { viewportOnce } from '../animations/variants'

// The signature motif: one clean diagonal cut, drawn once, no wasted strokes.
// Reused as the seam between every section instead of a flat border.
export default function CutDivider({ tone = 'jade' }) {
  const stroke = tone === 'jade' ? '#2bb489' : 'rgba(216,220,203,0.35)'

  return (
    <div className="relative h-px w-full overflow-visible" aria-hidden="true">
      <svg
        viewBox="0 0 1200 24"
        preserveAspectRatio="none"
        className="absolute -top-3 left-0 h-6 w-full"
      >
        <motion.path
          d="M0 22 L 560 22 L 620 2 L 1200 2"
          fill="none"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
        />
      </svg>

      {/* minimalist katana glyph marking the cut point — line art only */}
      <motion.svg
        viewBox="0 0 24 24"
        className="absolute -top-[13px] left-[51.5%] h-5 w-5 -translate-x-1/2 text-jade-bright"
        initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
        whileInView={{ opacity: 0.85, scale: 1, rotate: 0 }}
        viewport={viewportOnce}
        transition={{ delay: 0.7, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        <line x1="4" y1="20" x2="18" y2="6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="14" y1="10" x2="18" y2="6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="6" y1="14" x2="9.5" y2="17.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="5" cy="19" r="1.4" fill="currentColor" />
      </motion.svg>
    </div>
  )
}
