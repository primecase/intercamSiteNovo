import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { company, nav } from '../data/content'
import SmartLink from './SmartLink'

export default function Navbar() {
  const [open, setOpen] = useState<number | null>(null) // grupo com mega menu aberto
  const [mobile, setMobile] = useState(false)
  const [grupoMobile, setGrupoMobile] = useState<number | null>(null)
  const ref = useRef<HTMLElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const show = (i: number) => {
    window.clearTimeout(timer.current)
    setOpen(i)
  }
  const hideSoon = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(null), 160)
  }

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const group = open !== null ? nav[open] : null

  return (
    <header className="nav-wrap" ref={ref}>
      <div className="nav container" onMouseLeave={hideSoon}>
        <Link to="/" className="nav-logo" aria-label="Intercam – início">
          <img src="/img/logo.png" alt="Intercam" height={48} />
        </Link>

        <nav className={`nav-links ${mobile ? 'is-open' : ''}`} aria-label="Principal">
          {nav.map((g, i) => (
            <button
              key={g.label}
              className={`nav-item ${open === i ? 'is-active' : ''}`}
              aria-expanded={open === i}
              onMouseEnter={() => show(i)}
              onClick={() => show(i)}
            >
              {g.label}
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <a href={company.loginUrl} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
            Acessar conta
          </a>
          <a href={company.cadastroUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            Criar conta
          </a>
          <button
            className={`nav-burger ${mobile ? 'is-open' : ''}`}
            aria-label="Menu"
            aria-expanded={mobile}
            onClick={() => setMobile((m) => !m)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {group && (
          <div className="mega" role="menu" onMouseEnter={() => show(open as number)}>
            <div className="mega-panel" key={open}>
              <ul className="mega-list">
                {group.items.map((it) => (
                  <li key={it.label}>
                    <SmartLink to={it.to} external={it.external} className="mega-link">
                      <strong>{it.label}</strong>
                      {it.desc && <span>{it.desc}</span>}
                    </SmartLink>
                  </li>
                ))}
              </ul>
              <div className="mega-promo" style={{ backgroundImage: `url(${group.promo.image})` }}>
                <div className="mega-promo-body">
                  <h4>{group.promo.title}</h4>
                  <p>{group.promo.text}</p>
                  <SmartLink to={group.promo.cta.to} className="btn btn-primary btn-sm">
                    {group.promo.cta.label}
                  </SmartLink>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={`mobile-menu ${mobile ? 'is-open' : ''}`} aria-hidden={!mobile}>
        <div className="mobile-inner">
          <div className="mobile-panel container">
            <div className="mobile-cta">
              <a href={company.loginUrl} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                Acessar conta
              </a>
              <a href={company.cadastroUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                Criar conta
              </a>
            </div>
            {nav.map((g, i) => (
              <div key={g.label} className={`mg ${grupoMobile === i ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="mg-head"
                  aria-expanded={grupoMobile === i}
                  onClick={() => setGrupoMobile(grupoMobile === i ? null : i)}
                >
                  {g.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                <div className="mg-body">
                  <div className="mg-inner">
                    {g.items.map((it) => (
                      <SmartLink key={it.label} to={it.to} external={it.external}>
                        {it.label}
                      </SmartLink>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
