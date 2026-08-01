import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'
import { skillCategories } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative bg-edge">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-jade via-jade-bright to-transparent" />
      <div className="section-container">
        <SectionHeading
          eyebrow="What I Work With"
          title="My Skill Set"
          desc="Grouped by category — tools and technologies I'm actively building expertise in."
          tone="dark"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.key} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
