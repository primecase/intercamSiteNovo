import { Link, useParams } from 'react-router-dom'
import SmartLink from '../components/SmartLink'
import { pageBySlug } from '../data/content'

export default function InfoPage() {
  const { slug = '' } = useParams()
  const page = pageBySlug(slug)

  if (!page) {
    return (
      <section className="container page-head">
        <h1>Página não encontrada</h1>
        <p className="lead">O endereço que você acessou não existe.</p>
        <Link to="/" className="btn btn-primary">
          Voltar ao início
        </Link>
      </section>
    )
  }

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <span className="eyebrow">{page.eyebrow}</span>
            <h1>{page.title}</h1>
            {page.subtitle && <p className="lead">{page.subtitle}</p>}
          </div>
          {page.image && <img className="page-hero-img" src={page.image} alt="" />}
        </div>
      </section>

      <div className="container prose">
        {page.sections.map((s, i) => (
          <section key={i} className="block">
            {s.title && <h2>{s.title}</h2>}
            {s.paragraphs?.map((t, j) => (
              <p key={j}>{t}</p>
            ))}
            {s.bullets && (
              <ul className="checks">
                {s.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            )}
            {s.highlight && (
              <div className="highlight">
                <strong>{s.highlight.value}</strong>
                <span>{s.highlight.text}</span>
              </div>
            )}
            {s.links && (
              <div className="link-cards">
                {s.links.map((l) => (
                  <SmartLink key={l.label} to={l.to} external={l.external} className="link-card">
                    {l.label} <span aria-hidden="true">→</span>
                  </SmartLink>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
