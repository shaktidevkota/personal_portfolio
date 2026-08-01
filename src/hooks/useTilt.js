import { useMotionValue, useSpring, useTransform } from 'framer-motion'

// Subtle 3D tilt driven by Framer Motion values (so it composes cleanly with
// other motion transforms like hover-lift) plus a glow position for a
// radial highlight — restrained, precise, no wobble.
export default function useTilt(maxTilt = 6) {
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 300,
    damping: 28,
  })
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 300,
    damping: 28,
  })
  const glowX = useTransform(px, (v) => `${v * 100}%`)
  const glowY = useTransform(py, (v) => `${v * 100}%`)

  const onMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  const onMouseLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return { rotateX, rotateY, glowX, glowY, onMouseMove, onMouseLeave }
}
