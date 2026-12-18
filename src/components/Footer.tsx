import { Link } from 'react-router-dom'
import { company, nav } from '../data/content'
import SmartLink from './SmartLink'
import StoreButtons, { LinkedinIcon } from './StoreButtons'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img src="/img/logo.png" alt="Intercam" height={56} />
          <p className="footer-tag">{company.tagline}</p>
          <p className="muted">
            Telefone: <a href={company.phoneHref}>{company.phone}</a>
            <br />
            E-mail: <a href={`mailto:${company.emailDpo}`}>{company.emailDpo}</a>
          </p>
          <StoreButtons />
          <a
            className="social"
            href={company.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn da Intercam"
          >
            <LinkedinIcon />
          </a>
        </div>
        {nav.map((g) => (
          <div key={g.label}>
            <h5>{g.label}</h5>
            <ul>
              {g.items.map((it) => (
                <li key={it.label}>
                  <SmartLink to={it.to} external={it.external}>
                    {it.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container footer-legal">
        <p>
          {company.legalName} — instituição autorizada pelo Banco Central do Brasil. Consulte a instituição no{' '}
          <a href={company.bcb} target="_blank" rel="noopener noreferrer">
            site do BCB
          </a>
          .
        </p>
        <p>
          © {year} Intercam. Todos os direitos reservados ·{' '}
          <Link to="/politica-de-privacidade">Política de privacidade e cookies</Link>
        </p>
      </div>
    </footer>
  )
}
