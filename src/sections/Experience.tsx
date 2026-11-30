import Section from '../components/Section'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="timeline">
        {experience.map((e) => (
          <li key={`${e.company}-${e.role}`} className="timeline__item">
            <div className="timeline__meta">
              <span>{e.period}</span>
              <span>{e.location}</span>
            </div>
            <div>
              <h3>{e.role}</h3>
              <p className="company">{e.company}</p>
              <p className="muted">{e.summary}</p>
              <ul className="bullets">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
