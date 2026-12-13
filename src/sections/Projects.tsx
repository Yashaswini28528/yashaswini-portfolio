
import { ExternalLink } from 'lucide-react'
import Section from '../components/Section'
import { GithubIcon } from '../components/Icons'
import { projects } from '../data/projects'
import type { Project } from '../types'

const statusClass = (s: Project['status']) =>
  `status status--${s.toLowerCase().replace(' ', '-')}`

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      lead="Practical solutions to real-world engineering problems."
    >
      <div className="projects">
        {projects.map((p) => (
          <article className="project" key={p.id}>
            <div className="project__panel">
              <span className={statusClass(p.status)}>{p.status}</span>

              <h3>{p.title}</h3>

              <p className="project__intro">{p.summary}</p>

              <p>{p.description}</p>

              <h4>Technologies</h4>
              <ul className="chips">
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              {(p.demo || p.github || p.researchPaperUrl) && (
                <div className="actions">
                  {p.demo && (
                    <a
                      className="btn"
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                      Try Live Demo
                    </a>
                  )}

                  {p.github && (
                    <a
                      className="btn"
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GithubIcon width={16} height={16} />
                      GitHub
                    </a>
                  )}

                  {p.researchPaper && p.researchPaperUrl && (
                    <a
                      className="btn"
                      href={p.researchPaperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                      Research Paper
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
