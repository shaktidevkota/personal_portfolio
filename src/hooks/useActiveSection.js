import { useEffect, useState } from 'react'

// Tracks whichever section's midpoint is closest to the viewport center,
// so the navbar can show one deliberate, unambiguous indicator at a time.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]?.replace('#', '') ?? '')

  useEffect(() => {
    const sections = ids
      .map((id) => document.querySelector(id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [ids])

  return active
}
