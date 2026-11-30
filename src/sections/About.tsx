import Section from '../components/Section'
import { about } from '../config/about'
import { site } from '../config/site'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="about">
        <div className="prose">
          {about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <dl className="facts">
          <div><dt>Based in</dt><dd>{site.location}</dd></div>
          <div><dt>Background</dt><dd>Electronics and Communication Engineering</dd></div>
          <div><dt>Focus</dt><dd>Generative AI, RAG, agentic and AI-powered applications</dd></div>
          <div><dt>Availability</dt><dd>{site.availability}</dd></div>
        </dl>
      </div>
    </Section>
  )
}
