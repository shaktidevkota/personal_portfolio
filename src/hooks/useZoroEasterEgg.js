import { useCallback, useEffect, useRef } from 'react'

const SEQUENCE = 'zoro'
const QUOTE = 'Nothing Happened.'

// Two quiet ways in: type the word, or click the logo three times fast.
// Either way, the payoff is the same short line — no fanfare, no artwork.
export default function useZoroEasterEgg(triggerSlash) {
  const bufferRef = useRef('')
  const logoClicksRef = useRef([])

  useEffect(() => {
    const handleKey = (e) => {
      if (!e || typeof e.key !== 'string' || e.key.length !== 1) return
      bufferRef.current = (bufferRef.current + e.key.toLowerCase()).slice(-SEQUENCE.length)
      if (bufferRef.current === SEQUENCE) {
        bufferRef.current = ''
        triggerSlash(QUOTE)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [triggerSlash])

  const onLogoClick = useCallback(() => {
    const now = Date.now()
    logoClicksRef.current = [...logoClicksRef.current, now].filter((t) => now - t < 900)
    if (logoClicksRef.current.length >= 3) {
      logoClicksRef.current = []
      triggerSlash(QUOTE)
    }
  }, [triggerSlash])

  return { onLogoClick }
}
