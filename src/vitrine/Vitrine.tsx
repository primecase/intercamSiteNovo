import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { company } from '../data/content'
import {
  bandeira,
  carregarTabs,
  getValores,
  ID_HOTSITE,
  PAINEL,
  type Item,
  type Tab,
  type TabKey,
  type Valores,
} from './api'
import { calcular, fmt, parseBR, validar } from './calc'

type Sel = { tab: TabKey; op: string; item: number; praca: number; fin: number; valor: string }

function initSel(tab: Tab, opKey?: string): Sel {
  const op = tab.ops.find((o) => o.key === opKey) ?? tab.ops[0]
  const item = op.vitrine.itensVitrine[0]
  return {
    tab: tab.key,
    op: op.key,
    item: item.id,
    praca: op.vitrine.pracas?.[0]?.id ?? 0,
    fin: op.vitrine.finalidades?.[0]?.id ?? 0,
    valor: fmt(item.valorInicial || 100),
  }
}

const nomeItem = (i: Item) => i.descricao || i.moeda.descricao

function MoedaSelect({ itens, value, ext, onChange }: { itens: Item[]; value: Item; ext: 'svg' | 'ico'; onChange: (i: Item) => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])
  return (
    <div className="vt-moeda" ref={ref}>
      <button type="button" className="vt-moeda-btn" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <img src={bandeira(value.moeda.codigoBacen, ext)} alt="" width={24} height={24} />
        <span>{nomeItem(value)}</span>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      {open && (
        <ul className="vt-moeda-list" role="listbox">
          {itens.map((i) => (
            <li key={i.id}>
              <button
                type="button"
                role="option"
                aria-selected={i.id === value.id}
                onClick={() => {
                  onChange(i)
                  setOpen(false)
                }}
              >
                <img src={bandeira(i.moeda.codigoBacen, ext)} alt="" width={22} height={22} />
                {nomeItem(i)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Painel({ tabs }: { tabs: Tab[] }) {
  const uid = useId()
  const [sel, setSel] = useState<Sel>(() => initSel(tabs[0]))
  const [res, setRes] = useState<{ key: string; data?: Valores; erro?: boolean } | null>(null)
  const [agora] = useState(() => new Date().toISOString())

  const tab = tabs.find((t) => t.key === sel.tab) ?? tabs[0]
  const op = tab.ops.find((o) => o.key === sel.op) ?? tab.ops[0]
  const itens = op.vitrine.itensVitrine
  const item = itens.find((i) => i.id === sel.item) ?? itens[0]
  const pracas = op.vitrine.pracas ?? []
  const finalidades = op.vitrine.finalidades ?? []
  const ehRemessa = op.valores === 'remessa'

  const reqKey = [op.key, item.id, sel.praca, sel.fin].join('|')
  useEffect(() => {
    const c = new AbortController()
    getValores(op, item, sel.praca, sel.fin, c.signal)
      .then((data) => setRes({ key: reqKey, data }))
      .catch(() => {
        if (!c.signal.aborted) setRes({ key: reqKey, erro: true })
      })
    return () => c.abort()
  }, [op, item, sel.praca, sel.fin, reqKey])

  const carregando = res?.key !== reqKey
  const valores = !carregando ? res?.data : undefined
  const falhou = !carregando && (res?.erro || !res?.data)
  const indisponivel = !!valores?.indisponivel || !!item.indisponivel

  const valorNum = parseBR(sel.valor)
  const erro = validar(valorNum, item.valorMinimo || 10, item.escala)
  const calc = valores && !erro && !indisponivel ? calcular(op, valorNum, valores) : null
  const casas = item.moeda.numeroCasaDecimais || 2

  const pronto = !!calc && !!valores
  const campos: Record<string, string | number | boolean> = {}
  if (calc && valores) {
    Object.assign(campos, {
      idPraca: ehRemessa ? 0 : sel.praca,
      idTipoPedido: op.tipoPedido,
      idItemVitrine: item.id,
      idMoeda: item.moeda.id,
      idVitrine: op.vitrine.id,
      idHotsite: ID_HOTSITE,
      valorAdicional: calc.tarifa,
      valorMe: valorNum,
      valorTotalMN: calc.total,
      idTaxaDolar: valores.idTaxaDolar || valores.idTaxa,
      valorTaxaAplicada: valores.valorTaxa,
      valorTaxaAplicadaSemDesconto: valores.valorTaxa,
      valorVet: Number(calc.vet.toFixed(casas)),
      IP: '',
      isEspecie: item.moeda.isEspecie,
      idTipoItemCarrinho: op.tipoItemCarrinho,
      idTipoOperacaoCarrinho: op.tipoOperacaoCarrinho,
      valorDesconto: 0,
      idTipoCartao: item.idTipoCartao ?? 0,
      dataViagem: agora,
      emitirCartaoAdicional: false,
      numeroCartao: '',
      isCompra: op.isCompra,
      idTaxa: valores.idTaxa,
      isRecarga: op.isRecarga,
    })
    const fin = finalidades.find((f) => f.id === sel.fin)
    if (ehRemessa && fin) Object.assign(campos, { Nid: fin.id, Ndescricao: fin.descricao })
  }

  return (
    <form className="vt" method="post" action={`${PAINEL}/PreLogin`} aria-busy={carregando}>
      {tabs.length > 1 && (
        <div className="vt-tabs" role="tablist" aria-label="Tipo de vitrine">
          {tabs.map((t) => (
            <button key={t.key} type="button" role="tab" aria-selected={t.key === tab.key} className={t.key === tab.key ? 'is-on' : ''} onClick={() => setSel(initSel(t))}>
              {t.label}
            </button>
          ))}
        </div>
      )}

      {tab.ops.length > 1 && (
        <div className="vt-ops" role="group" aria-label="Operação">
          {tab.ops.map((o) => (
            <button key={o.key} type="button" aria-pressed={o.key === op.key} className={o.key === op.key ? 'is-on' : ''} onClick={() => setSel(initSel(tab, o.key))}>
              {o.label}
            </button>
          ))}
        </div>
      )}

      {!ehRemessa && pracas.length > 0 && (
        <div className="vt-field">
          <label htmlFor={`${uid}-praca`}>Qual a sua região?</label>
          <select id={`${uid}-praca`} value={sel.praca} onChange={(e) => setSel({ ...sel, praca: Number(e.target.value) })}>
            {pracas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.descricao}
              </option>
            ))}
          </select>
        </div>
      )}

      {ehRemessa && finalidades.length > 0 && (
        <div className="vt-field">
          <label htmlFor={`${uid}-fin`}>Qual a sua finalidade?</label>
          <select id={`${uid}-fin`} value={sel.fin} onChange={(e) => setSel({ ...sel, fin: Number(e.target.value) })}>
            {finalidades.map((f) => (
              <option key={f.id} value={f.id}>
                {f.descricao}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="vt-rate">
        <span>Cotação {tab.key === 'ouro' && item.moeda.multiplicador ? `(${item.moeda.multiplicador}g)` : ''}</span>
        <strong>{valores ? `R$ ${fmt(valores.valorTaxa, 4)}` : '—'}</strong>
      </div>

      <div className="vt-row">
        <div className="vt-input">
          <span className="vt-sym">{item.moeda.simbolo}</span>
          <input
            inputMode="decimal"
            aria-label={`Valor em ${nomeItem(item)}`}
            aria-invalid={!!erro}
            value={sel.valor}
            onChange={(e) => setSel({ ...sel, valor: e.target.value.replace(/[^\d.,]/g, '') })}
            onBlur={() =>
              setSel((s) => {
                const n = parseBR(s.valor)
                return n > 0 ? { ...s, valor: fmt(n) } : s
              })
            }
          />
        </div>
        <MoedaSelect itens={itens} value={item} ext={op.ext} onChange={(i) => setSel({ ...sel, item: i.id, valor: fmt(i.valorInicial || 100) })} />
      </div>

      <div className="vt-row">
        <div className="vt-input is-out">
          <span className="vt-sym">R$</span>
          <output aria-label="Valor total em reais">{calc ? fmt(calc.total) : '—'}</output>
        </div>
        <div className="vt-moeda">
          <span className="vt-moeda-btn is-static">
            <img src={bandeira(790)} alt="" width={24} height={24} />
            <span>BRL</span>
          </span>
        </div>
      </div>

      {erro && <p className="vt-msg is-warn">{erro}</p>}
      {falhou && !erro && <p className="vt-msg is-warn">Cotação de {nomeItem(item)} indisponível no momento. Escolha outra moeda ou fale com nossa equipe.</p>}
      {indisponivel && <p className="vt-msg is-warn">{valores?.indisponivelText || item.indisponivelText || 'Item indisponível no momento. Fale com nossa central.'}</p>}

      {calc && (
        <details className="vt-det">
          <summary>Ver detalhes da operação</summary>
          <dl>
            <div>
              <dt>Valor base (cotação × valor)</dt>
              <dd>R$ {fmt(calc.base)}</dd>
            </div>
            {calc.impostos.map((i) => (
              <div key={i.descricao}>
                <dt>
                  {i.descricao} ({fmt(i.aliquota)}%)
                </dt>
                <dd>R$ {fmt(i.valor)}</dd>
              </div>
            ))}
            {calc.tarifa > 0 && (
              <div>
                <dt>Tarifa administrativa</dt>
                <dd>R$ {fmt(calc.tarifa)}</dd>
              </div>
            )}
            <div>
              <dt>Câmbio efetivo (VET)</dt>
              <dd>R$ {fmt(calc.vet, 4)}</dd>
            </div>
          </dl>
        </details>
      )}

      {Object.entries(campos).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={String(v)} />
      ))}

      <button type="submit" className="btn btn-primary btn-lg vt-cta" disabled={!pronto}>
        {op.cta}
      </button>
      <p className="vt-fine">
        Valores simulados, sujeitos a confirmação no momento da operação. Você será direcionado ao login da loja Intercam,
        disponível para clientes cadastrados. Dúvidas? <Link to="/canais">Fale conosco</Link> ou ligue{' '}
        <a href={company.phoneHref}>{company.phone}</a>.
      </p>
    </form>
  )
}

export default function Vitrine() {
  const [estado, setEstado] = useState<{ tabs: Tab[] } | 'erro' | null>(null)

  useEffect(() => {
    const c = new AbortController()
    carregarTabs(c.signal)
      .then((tabs) => setEstado({ tabs }))
      .catch(() => {
        if (!c.signal.aborted) setEstado('erro')
      })
    return () => c.abort()
  }, [])

  if (estado === null)
    return (
      <div className="vt vt-state" role="status">
        <span className="vt-spin" /> Carregando cotações…
      </div>
    )
  if (estado === 'erro' || estado.tabs.length === 0)
    return (
      <div className="vt vt-state">
        <h3>Vitrine indisponível no momento</h3>
        <p>Nenhuma cotação disponível agora. Fale com nossa equipe pelo telefone {company.phone}.</p>
        <Link to="/canais" className="btn btn-ghost">
          Canais de atendimento
        </Link>
      </div>
    )
  return <Painel tabs={estado.tabs} />
}
