import Section from '../components/Section'
import { testimonials } from '../data/testimonials'
import { asset } from '../lib/assets'

export default function Testimonials() {
  if (testimonials.length === 0) return null
  return (
    <Section id="testimonials" title="Testimonials">
      <ul className="cards cards--wide">
        {testimonials.map((t) => {
          const photo = asset(t.photo)
          return (
            <li className="card quote" key={`${t.name}-${t.company}`}>
              <blockquote>{t.text}</blockquote>
              <div className="quote__who">
                {photo && <img src={photo} alt="" width={44} height={44} loading="lazy" />}
                <div>
                  <strong>{t.name}</strong>
                  <span className="muted">{t.designation}, {t.company}</span>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
