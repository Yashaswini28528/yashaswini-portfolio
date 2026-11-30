
import Section from '../components/Section'
import { education } from '../data/education'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="edu">
        {education.map((e) => (
          <li key={e.degree}>
            <h3>{e.degree}</h3>
            {e.institution && (
              <p className="company">{e.institution}</p>
            )}
            <p className="muted">
              Graduated {e.year} · Aggregate {e.aggregate}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
