import { site } from '../config/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.location}</span>
      </div>
    </footer>
  )
}
