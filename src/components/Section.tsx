import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  lead?: string
  children: ReactNode
}

export default function Section({ id, title, lead, children }: Props) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="section__head">
          <h2 id={`${id}-title`}>{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
