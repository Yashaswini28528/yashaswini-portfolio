import Section from '../components/Section'
import { skills } from '../data/skills'

export default function Skills() {
  return (
    <Section id="skills" title="Skills" lead="Grouped by area. The AI skills are the ones I am actively building on.">
      <div className="skills">
        {skills.map((g) => (
          <div className="skill-group" key={g.title}>
            <h3>{g.title}</h3>
            <ul className="chips">
              {g.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
