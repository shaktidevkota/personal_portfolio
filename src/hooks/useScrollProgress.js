import { useEffect, useState } from 'react'

export default function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handle = () => {
      const h = document.documentElement
      const scrollTop = h.scrollTop || document.body.scrollTop
      const height = h.scrollHeight - h.clientHeight
      setProgress(height > 0 ? scrollTop / height : 0)
      setScrolled(scrollTop > 60)
    }
    window.addEventListener('scroll', handle, { passive: true })
    handle()
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return { progress, scrolled }
}
