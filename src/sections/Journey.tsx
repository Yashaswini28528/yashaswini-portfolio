
import Section from '../components/Section'

const engineeringFocus = [
  {
    topic: 'Applied AI & LLM Engineering',
    note: 'Generative AI, LLMs, prompt engineering, embeddings, vector databases, and Retrieval-Augmented Generation (RAG).',
  },
  {
    topic: 'Agentic AI & Tool Integration',
    note: 'AI agents, tool calling, agent workflows, context management, and integrating AI capabilities into applications.',
  },
  {
    topic: 'Full-Stack & Backend Engineering',
    note: 'React, TypeScript, C#, ASP.NET, Python, FastAPI, REST APIs, and database-driven application development.',
  },
  {
    topic: 'Deployment & AI Evaluation',
    note: 'Docker, containerization, cloud deployment concepts, application testing, and evaluating AI-powered systems.',
  },
]

export default function Journey() {
  return (
    <Section
      id="journey"
      title="Engineering Focus"
      lead="A combination of software engineering foundations and applied AI knowledge, focused on building practical, intelligent applications."
    >
      <ul className="journey">
        {engineeringFocus.map((item, index) => (
          <li key={item.topic}>
            <div className="journey__top">
              <h3>{item.topic}</h3>
              <span className="status">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <p className="muted">{item.note}</p>
          </li>
        ))}
      </ul>

      <p className="engineering-closing">
        Ready to collaborate, take ownership of meaningful challenges,
        and turn engineering knowledge into solutions that solve
        real-world problems.
      </p>
    </Section>
  )
}
