import { createContext, useCallback, useContext, useRef, useState } from 'react'

const SlashContext = createContext(null)

export function SlashProvider({ children }) {
  const [state, setState] = useState({ active: false, quote: null })
  const timeoutRef = useRef(null)

  const triggerSlash = useCallback((quote = null) => {
    clearTimeout(timeoutRef.current)
    setState({ active: true, quote })
    timeoutRef.current = setTimeout(() => {
      setState({ active: false, quote: null })
    }, quote ? 1500 : 550)
  }, [])

  return (
    <SlashContext.Provider value={{ ...state, triggerSlash }}>
      {children}
    </SlashContext.Provider>
  )
}

export function useSlash() {
  const ctx = useContext(SlashContext)
  if (!ctx) throw new Error('useSlash must be used within a SlashProvider')
  return ctx
}
