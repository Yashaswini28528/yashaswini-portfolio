import { Mail } from 'lucide-react'
import { site } from '../config/site'
import { GithubIcon, LinkedinIcon } from './Icons'

export default function SocialLinks({ withEmail = false }: { withEmail?: boolean }) {
  return (
    <ul className="social" aria-label="Social links">
      <li>
        <a className="icon-btn" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
          <LinkedinIcon />
        </a>
      </li>
      <li>
        <a className="icon-btn" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
          <GithubIcon />
        </a>
      </li>
      {withEmail && (
        <li>
          <a className="icon-btn" href={`mailto:${site.email}`} aria-label="Send an email">
            <Mail size={18} />
          </a>
        </li>
      )}
    </ul>
  )
}
