import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import CursorGlow from './components/CursorGlow'
import CursorTrail from './components/CursorTrail'
import ScrollProgressBar from './components/ScrollProgressBar'
import CutDivider from './components/CutDivider'
import Loader from './components/Loader'
import SlashOverlay from './components/SlashOverlay'
import WindLeaves from './components/WindLeaves'
import useScrollProgress from './hooks/useScrollProgress'
import useZoroEasterEgg from './hooks/useZoroEasterEgg'
import { SlashProvider, useSlash } from './context/SlashContext'

import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Education from './sections/Education'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Certificates from './sections/Certificates'
import Contact from './sections/Contact'
import Footer from './components/Footer'

function AppShell() {
  const { progress, scrolled } = useScrollProgress()
  const { triggerSlash } = useSlash()
  const { onLogoClick } = useZoroEasterEgg(triggerSlash)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Loader show={loading} />
      <SlashOverlay />
      <ScrollProgressBar progress={progress} />
      <CursorGlow />
      <CursorTrail />
      <WindLeaves />

      {/* faint green ambient aura, fixed and non-interactive */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] opacity-60"
        style={{
          background:
            'radial-gradient(60% 40% at 50% 0%, rgba(43,180,137,0.05), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <Navbar scrolled={scrolled} onLogoClick={onLogoClick} />

      <main>
        <Hero />
        <CutDivider />
        <About />
        <CutDivider />
        <Skills />
        <CutDivider />
        <Education />
        <CutDivider />
        <Experience />
        <CutDivider />
        <Projects />
        <CutDivider />
        <Certificates />
        <CutDivider />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default function App() {
  return (
    <SlashProvider>
      <AppShell />
    </SlashProvider>
  )
}