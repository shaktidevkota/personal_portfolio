import { useEffect, useRef } from 'react'

// A faint green trail that only appears while hovering something clickable —
// a quiet reward for exploring the page, not a distraction everywhere else.
export default function CursorTrail() {
  const canvasRef = useRef(null)
  const pointsRef = useRef([])
  const activeRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const handleMove = (e) => {
      if (!activeRef.current) return
      pointsRef.current.push({ x: e.clientX, y: e.clientY, t: Date.now() })
      if (pointsRef.current.length > 18) pointsRef.current.shift()
    }

    const handleOver = (e) => {
      activeRef.current = Boolean(e.target.closest('a, button, [data-cursor-trail]'))
    }

    const handleOut = () => {
      activeRef.current = false
    }

    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseout', handleOut)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const now = Date.now()
      pointsRef.current = pointsRef.current.filter((p) => now - p.t < 260)
      const pts = pointsRef.current
      for (let i = 1; i < pts.length; i++) {
        const p1 = pts[i - 1]
        const p2 = pts[i]
        const age = 1 - (now - p2.t) / 260
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.strokeStyle = `rgba(63, 214, 166, ${0.35 * age})`
        ctx.lineWidth = 1.6 * age + 0.4
        ctx.lineCap = 'round'
        ctx.stroke()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseout', handleOut)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9998] hidden md:block"
      aria-hidden="true"
    />
  )
}
