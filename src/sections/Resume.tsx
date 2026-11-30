import { Download, Eye } from 'lucide-react'
import Section from '../components/Section'
import { site } from '../config/site'
import { resumeUrl } from '../lib/assets'

export default function Resume() {
  return (
    <Section id="resume" title="Resume">
      {resumeUrl ? (
        <div className="resume">
          <p className="muted">Last updated {site.resumeLastUpdated}</p>
          <div className="actions">
            <a className="btn btn--primary" href={resumeUrl} download={site.resumeFileName}>
              <Download size={16} /> Download resume
            </a>
            <a className="btn" href={resumeUrl} target="_blank" rel="noopener noreferrer">
              <Eye size={16} /> View resume
            </a>
          </div>
        </div>
      ) : (
        <p className="empty">
          My resume is available on request. <a className="link" href="#contact">Get in touch</a>.
          {import.meta.env.DEV && <><br /><small>Dev note: add a PDF to src/assets/resume/ to enable download and view.</small></>}
        </p>
      )}
    </Section>
  )
}
