import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi'
import { profile } from '../data/portfolio'
import useActiveSection from '../hooks/useActiveSection'
import { useSlash } from '../context/SlashContext'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

function scrollToId(id) {
  const el = document.querySelector(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar({ scrolled, onLogoClick }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(links.map((l) => l.href))
  const { triggerSlash } = useSlash()

  const go = (href) => {
    triggerSlash()
    scrollToId(href)
  }

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-6 py-4 backdrop-blur-xl transition-colors duration-300 md:px-12 ${
        scrolled ? 'bg-ink/95 shadow-[0_4px_30px_rgba(0,0,0,0.4)]' : 'bg-ink/70'
      } border-b border-white/[0.06]`}
    >
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault()
          onLogoClick?.()
          go('#home')
        }}
        className="group font-display text-lg font-bold tracking-tight text-ivory"
      >
        Shakti<span className="text-jade-bright">.</span>
      </a>

      <ul className="hidden items-center gap-1 lg:flex">
        {links.map((l) => {
          const isActive = active === l.href.replace('#', '')
          return (
            <li key={l.href} className="relative">
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className={`relative z-[1] block px-3 py-1.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] transition-colors ${
                  isActive ? 'text-jade-bright' : 'text-white/50 hover:text-white/85'
                }`}
              >
                {l.label}
              </a>
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-0 rounded-full border border-jade/25 bg-jade/[0.08]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </li>
          )
        })}
        <li className="ml-3">
          <a
            href={profile.resumeHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => triggerSlash()}
            className="flex items-center gap-1 rounded-full bg-jade px-4 py-2 font-display text-[0.8rem] font-bold text-ink transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(43,180,137,0.35)]"
          >
            Resume <FiArrowUpRight />
          </a>
        </li>
      </ul>

      <button
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
        className="text-2xl text-white/80 lg:hidden"
      >
        {open ? <FiX /> : <FiMenu />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full flex flex-col gap-1 border-b border-white/[0.06] bg-ink/98 p-4 backdrop-blur-xl lg:hidden"
          >
            {links.map((l) => {
              const isActive = active === l.href.replace('#', '')
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    setOpen(false)
                    go(l.href)
                  }}
                  className={`rounded-lg px-3 py-2.5 font-mono text-sm uppercase tracking-wide ${
                    isActive ? 'bg-jade/[0.08] text-jade-bright' : 'text-white/60 hover:bg-white/5 hover:text-jade-bright'
                  }`}
                >
                  {l.label}
                </a>
              )
            })}
            <a
              href={profile.resumeHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => triggerSlash()}
              className="mt-1 flex items-center justify-center gap-1 rounded-full bg-jade px-4 py-2.5 font-display text-sm font-bold text-ink"
            >
              Resume <FiArrowUpRight />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

