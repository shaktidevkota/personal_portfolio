import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] bg-[#050607] px-6 py-8 text-center">
      <p className="flex items-center justify-center gap-2 font-mono text-[0.75rem] tracking-[0.04em] text-white/25">
        Designed &amp; built by <span className="text-jade-bright">Shakti Raj Devkota</span>
        <Icon name="sword" className="text-jade-dim/70" />· 2026
      </p>
    </footer>
  )
}
