import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiMapPin, FiPhone, FiGlobe, FiSend, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi'
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook, FaDiscord } from 'react-icons/fa'
import emailjs from '@emailjs/browser'
import { fadeUp, fadeRight, viewportOnce } from '../animations/variants'
import SectionHeading from '../components/SectionHeading'
import MagneticButton from '../components/MagneticButton'
import { profile, contactCopy } from '../data/portfolio'

const contactRows = [
  { icon: <FiMapPin />, label: 'Location', value: 'Bhaktapur, Nepal' },
  {
    icon: <FiMail />,
    label: 'Email',
    value: (
      <a href={`mailto:${profile.email}`} className="text-white/80 transition-colors hover:text-jade-bright">
        {profile.email}
      </a>
    ),
  },
  {
    icon: <FiPhone />,
    label: 'Phone',
    value: (
      <a href={`tel:${profile.phone}`} className="text-white/80 transition-colors hover:text-jade-bright">
        {profile.phone}
      </a>
    ),
  },
  {
    icon: <FiGlobe />,
    label: 'Languages',
    value: (
      <div className="space-y-1 text-white/80">
        {profile.languages.map((language) => (
          <span key={language} className="block text-sm">
            {language}
          </span>
        ))}
      </div>
    ),
  },
]

function ContactRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-4 rounded-3xl border border-jade/20 bg-white/[0.04] p-4 transition-all duration-200 hover:border-jade/40 hover:bg-jade/5">
      <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-jade/10 text-jade-bright">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[0.72rem] uppercase tracking-[0.2em] text-white/35">{label}</p>
        <div className="mt-1 text-sm leading-6 text-white/80">{value}</div>
      </div>
    </div>
  )
}

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState({ loading: false, type: '', message: '' })
  const [copyToast, setCopyToast] = useState('')

  useEffect(() => {
    if (!copyToast) return undefined
    const timer = window.setTimeout(() => setCopyToast(''), 2000)
    return () => window.clearTimeout(timer)
  }, [copyToast])

  const handleChange = (event) => {
    setFormState((prevState) => ({ ...prevState, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!formState.name || !formState.email || !formState.subject || !formState.message) {
      setStatus({ loading: false, type: 'error', message: 'Please fill in all required fields.' })
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        loading: false,
        type: 'error',
        message: 'EmailJS is not configured. Please add VITE_EMAILJS_* values to your .env file.',
      })
      return
    }

    setStatus({ loading: true, type: '', message: '' })

    try {
      await emailjs.send(serviceId, templateId, {
        from_name: formState.name,
        from_email: formState.email,
        phone: formState.phone,
        subject: formState.subject,
        message: formState.message,
      }, publicKey)

      setFormState({ name: '', email: '', phone: '', subject: '', message: '' })
      setStatus({ loading: false, type: 'success', message: 'Message sent successfully. I will get back to you soon.' })
    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus({ loading: false, type: 'error', message: 'Unable to send message. Please try again later.' })
    }
  }

  return (
    <section id="contact" className="section-pad bg-ink">
      <div className="section-container">
        <SectionHeading eyebrow={contactCopy.eyebrow} title={contactCopy.title} />

        <div className="mt-14 grid gap-10 xl:grid-cols-[1.5fr_1fr] xl:items-start">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
            <p className="mb-10 max-w-2xl text-[1rem] font-light leading-[1.85] text-white/45">
              {contactCopy.body}
            </p>

            <form onSubmit={handleSubmit} className="w-full max-w-full grid gap-5 rounded-[32px] border border-white/[0.06] bg-white/[0.04] p-7 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.65)]">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-3 text-white/80">
                  <span className="text-[0.68rem] uppercase tracking-[0.18em] text-white/40">Your Name</span>
                  <input
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="rounded-[20px] border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-white outline-none transition-all placeholder:text-white/35 focus:border-jade focus:bg-white/[0.06]"
                  />
                </label>

                <label className="flex flex-col gap-3 text-white/80">
                  <span className="text-[0.68rem] uppercase tracking-[0.18em] text-white/40">Your Email</span>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="rounded-[20px] border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-white outline-none transition-all placeholder:text-white/35 focus:border-jade focus:bg-white/[0.06]"
                  />
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-3 text-white/80">
                  <span className="text-[0.68rem] uppercase tracking-[0.18em] text-white/40">Phone <span className="text-white/40">(optional)</span></span>
                  <input
                    name="phone"
                    value={formState.phone}
                    onChange={handleChange}
                    placeholder="+977 98xxxxxxx"
                    className="rounded-[20px] border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-white outline-none transition-all placeholder:text-white/35 focus:border-jade focus:bg-white/[0.06]"
                  />
                </label>

                <label className="flex flex-col gap-3 text-white/80">
                  <span className="text-[0.68rem] uppercase tracking-[0.18em] text-white/40">Subject</span>
                  <input
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Project, internship or collaboration"
                    className="rounded-[20px] border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-white outline-none transition-all placeholder:text-white/35 focus:border-jade focus:bg-white/[0.06]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-3 text-white/80">
                <span className="text-[0.68rem] uppercase tracking-[0.18em] text-white/40">Message</span>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell me about your idea or message"
                  className="min-h-[160px] rounded-[24px] border border-white/[0.08] bg-white/[0.03] px-4 py-4 text-white outline-none transition-all placeholder:text-white/35 focus:border-jade focus:bg-white/[0.06]"
                />
              </label>

              {status.message && (
                <div
                  className={`rounded-[22px] border px-4 py-3 text-sm ${
                    status.type === 'success'
                      ? 'border-jade/30 bg-jade/10 text-jade-bright'
                      : 'border-crimson/20 bg-crimson/10 text-crimson'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {status.type === 'success' ? <FiCheckCircle /> : <FiAlertTriangle />}
                    <span>{status.message}</span>
                  </div>
                </div>
              )}

              <MagneticButton
                as="button"
                type="submit"
                disabled={status.loading}
                className="inline-flex items-center justify-center gap-3 rounded-[20px] bg-gradient-to-r from-jade to-jade-bright px-6 py-4 text-sm font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <FiSend className="h-5 w-5" />
                {status.loading ? 'Sending...' : 'Send Message'}
              </MagneticButton>
            </form>
          </motion.div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="w-full max-w-full rounded-[32px] border border-white/[0.06] bg-white/[0.04] p-8 shadow-[0_20px_80px_-52px_rgba(0,0,0,0.8)]"
          >
            <div className="mb-8">
              <div className="mb-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-jade/80 via-jade/40 to-jade/10" />
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-3xl bg-jade/10 text-jade-bright">
                  <FiMail className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-3xl font-semibold text-ivory">Contact Information</p>
                  <p className="text-sm text-white/45">Reach out anytime or connect through GitHub and LinkedIn.</p>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {contactRows.map((row) => (
                <ContactRow key={row.label} icon={row.icon} label={row.label} value={row.value} />
              ))}
            </div>

            <div className="mt-8 rounded-[28px] border border-jade/20 bg-panel2 p-6 shadow-inner shadow-jade/5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="text-sm uppercase tracking-[0.2em] text-white/35">Follow Me</p>
                {copyToast ? (
                  <motion.span
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="rounded-full border border-jade/20 bg-jade/10 px-3 py-1 text-[0.75rem] text-jade-bright"
                  >
                    {copyToast}
                  </motion.span>
                ) : null}
              </div>
              <div className="flex items-center gap-3">
                <motion.a
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full bg-panel2 text-white/70 transition-colors duration-200 hover:bg-jade hover:text-ink"
                >
                  <FaGithub className="h-5 w-5" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full bg-panel2 text-white/70 transition-colors duration-200 hover:bg-jade hover:text-ink"
                >
                  <FaLinkedin className="h-5 w-5" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full bg-panel2 text-white/70 transition-colors duration-200 hover:bg-jade hover:text-ink"
                >
                  <FaInstagram className="h-5 w-5" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  href={profile.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full bg-panel2 text-white/70 transition-colors duration-200 hover:bg-jade hover:text-ink"
                >
                  <FaFacebook className="h-5 w-5" />
                </motion.a>
                <motion.button
                  type="button"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(profile.discord)
                      setCopyToast(`Copied: ${profile.discord} — add me on Discord!`)
                    } catch {
                      setCopyToast('Unable to copy Discord username.')
                    }
                  }}
                  className="grid h-11 w-11 place-items-center rounded-full bg-panel2 text-white/70 transition-colors duration-200 hover:bg-jade hover:text-ink focus:outline-none"
                >
                  <FaDiscord className="h-5 w-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
