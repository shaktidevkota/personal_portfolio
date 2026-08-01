import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const motionTags = {
  a: motion.a,
  button: motion.button,
  div: motion.div,
}

export default function MagneticButton({ as = 'a', className = '', children, ...props }) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const MotionAs = motionTags[as] || motion.a

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    setOffset({ x: relX * 0.25, y: relY * 0.3 })
  }

  const reset = () => setOffset({ x: 0, y: 0 })

  return (
    <MotionAs
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.5 }}
      className={className}
      {...props}
    >
      {children}
    </MotionAs>
  )
}
