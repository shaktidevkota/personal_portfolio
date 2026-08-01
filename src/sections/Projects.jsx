import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/portfolio'

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const visibleProjects = showAll ? projects : projects.slice(0, 4)

  return (
    <section id="projects" className="section-pad relative bg-edge">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-jade-bright to-jade" />
      <div className="section-container">
        <SectionHeading eyebrow="What I've Built" title="Projects" tone="dark" />

        <div className="mt-14">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={showAll ? 'expanded' : 'collapsed'}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <div className="grid gap-6 md:grid-cols-2">
                {visibleProjects.map((p, i) => (
                  <ProjectCard key={p.name} project={p} index={i} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {projects.length > 4 ? (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-full border border-black/[0.08] bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-jade/25 hover:bg-jade/[0.08] hover:text-jade-dim"
            >
              {showAll ? 'Show Less' : 'Show More'}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
