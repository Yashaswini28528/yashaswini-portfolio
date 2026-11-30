import { ExternalLink } from 'lucide-react'
import Section from '../components/Section'
import { certifications } from '../data/certifications'
import { asset } from '../lib/assets'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      {certifications.length === 0 ? (
        <p className="empty">Certifications will appear here as I complete them.</p>
      ) : (
        <ul className="cards">
          {certifications.map((c) => {
            const img = asset(c.image)
            return (
              <li className="card" key={`${c.issuer}-${c.name}`}>
                {img && <img src={img} alt={`${c.name} certificate`} loading="lazy" className="card__img" />}
                <h3>{c.name}</h3>
                <p className="company">{c.issuer}</p>
                <p className="muted">{c.date}</p>
                {c.url && (
                  <a className="link" href={c.url} target="_blank" rel="noopener noreferrer">
                    View credential <ExternalLink size={14} />
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </Section>
  )
}
