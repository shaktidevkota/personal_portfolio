import SectionHeading from '../components/SectionHeading'
import CertCard from '../components/CertCard'
import { certificates } from '../data/portfolio'

export default function Certificates() {
  return (
    <section id="certificates" className="section-pad relative overflow-hidden bg-panel2">
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-jade/[0.05] blur-[90px]" />
      <div className="section-container relative">
        <SectionHeading eyebrow="Credentials" title="Certificates" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {certificates.map((c, i) => (
            <CertCard key={c.name} cert={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
