import useMousePosition from '../hooks/useMousePosition'

export default function CursorGlow() {
  const { x, y } = useMousePosition()

  return (
    <div
      className="pointer-events-none fixed z-[9999] hidden h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
      style={{
        left: x,
        top: y,
        background:
          'radial-gradient(circle, rgba(43,180,137,0.06) 0%, transparent 70%)',
        transition: 'left 0.15s ease, top 0.15s ease',
      }}
      aria-hidden="true"
    />
  )
}
