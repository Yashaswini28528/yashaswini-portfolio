
import { ArrowDown, Download, Mail } from 'lucide-react'
import { site } from '../config/site'
import { profileUrl, resumeUrl } from '../lib/assets'
import SocialLinks from '../components/SocialLinks'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__role">
            FULL-STACK ENGINEERING · APPLIED AI
          </p>

          <h1>{site.firstName}</h1>

          <p className="hero__title">
            Software Engineer | Applied AI & Product Engineering
          </p>

          <p className="hero__intro">
            I build software that connects engineering with real-world
            problems. With a foundation in full-stack development, I'm
            focused on developing practical AI-powered applications
            using LLMs, RAG, and AI agents — from building intelligent
            systems to making them useful in real products.
          </p>

          <p className="hero__focus">
            Focused on AI Engineering & Forward Deployed Engineering.
          </p>

          <div className="actions">
            {resumeUrl && (
              <a
                className="btn btn--primary"
                href={resumeUrl}
                download={site.resumeFileName}
              >
                <Download size={16} />
                Download resume
              </a>
            )}

            <a className="btn" href="#projects">
              <ArrowDown size={16} />
              View projects
            </a>

            <a className="btn" href="#contact">
              <Mail size={16} />
              Contact me
            </a>
          </div>

          <SocialLinks />
        </div>

        <figure className="portrait">
          {profileUrl ? (
            <img
              src={profileUrl}
              alt={site.profileAlt}
              width={480}
              height={480}
              fetchPriority="high"
            />
          ) : (
            <div
              className="portrait__placeholder"
              role="img"
              aria-label="Profile photo placeholder"
            >
              <span>YS</span>
            </div>
          )}
        </figure>
      </div>
    </section>
  )
}
