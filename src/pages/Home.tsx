import { Link } from 'react-router-dom'
import { home } from '../data/content'
import StoreButtons from '../components/StoreButtons'
import Vitrine from '../vitrine/Vitrine'

export default function Home() {
  return (
    <>
      <section className="hero" style={{ backgroundImage: 'url(/img/fundo.png)' }}>
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="pill">Desde 1943</span>
            <h1>
              {home.heroTitle[0]}
              <br />
              <em>{home.heroTitle[1]}</em>
            </h1>
            <p className="lead">{home.heroText}</p>
            <div className="hero-cta">
              <Link to="/cambio-turismo" className="btn btn-primary btn-lg">
                Conheça o Câmbio Turismo
              </Link>
              <Link to="/sobre" className="btn btn-ghost btn-lg">
                Nossa história
              </Link>
            </div>
            <p className="fineprint">
              Instituição autorizada pelo Banco Central do Brasil. Operações sujeitas a análise cadastral e às normas
              cambiais.
            </p>
          </div>
          <Vitrine />
        </div>
      </section>

      <section className="container band" id="app">
        <div>
          <span className="eyebrow">Aplicativo Intercam</span>
          <h2>Baixe o app e opere pelo celular</h2>
          <p>
            Realize suas operações de câmbio de forma online e segura, nas plataformas Android e iOS. Disponível para
            clientes cadastrados na Intercam.
          </p>
          <StoreButtons />
        </div>
        <img src="/img/app.jpg" alt="" />
      </section>

      <section className="container section">
        <span className="eyebrow">Principais serviços</span>
        <h2>Tudo em câmbio, em um só lugar</h2>
        <div className="cards">
          {home.services.map((s) => (
            <Link key={s.title} to={s.to} className="card">
              <div className="card-img" style={{ backgroundImage: `url(${s.image})` }} />
              <div className="card-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="more">Saiba mais →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <span className="eyebrow">O melhor para você</span>
          <h2>Benefícios de operar com a Intercam</h2>
          <div className="benefits">
            {home.benefits.map((b, i) => (
              <article key={b.title}>
                <span className="num">0{i + 1}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container history">
        <img src="/img/executivo.jpg" alt="" />
        <div>
          <span className="eyebrow">Conheça nossa história</span>
          <h2>Tradição, modernidade e confiança em cada operação</h2>
          <p>{home.history}</p>
          <Link to="/sobre" className="btn btn-primary">
            Conheça mais
          </Link>
        </div>
      </section>
    </>
  )
}
