// Integração com a API pública da vitrine (Primecase) usada pela loja virtual da Intercam.
// Somente leitura (GET). A compra em si acontece na loja da Primecase (POST para /PreLogin).

export const API = 'https://prd-ecommerce-int-api.primecase.com.br/api/vitrine'
export const PAINEL = 'https://prd-ecommerce-int-web.primecase.com.br'
export const ID_HOTSITE = 0

export const bandeira = (codigoBacen: string | number, ext: 'svg' | 'ico' = 'svg') =>
  `${PAINEL}/images/Bandeiras/${codigoBacen}.${ext}`

// Tipos de pedido / item de carrinho definidos pela plataforma (vitrineExterna.js).
export const TipoPedido = { VendaEspecie: 1, CompraEspecie: 2, Remessa: 3, Recebimento: 4, VendaOuro: 8 } as const
export const TipoItem = {
  VendaCartao: 1,
  VendaEspecie: 2,
  RecargaCartao: 3,
  CompraSaldoCartao: 4,
  CompraEspecie: 5,
  RecebimentoExterior: 6,
  RemessaExterior: 7,
  VendaOuro: 10,
} as const

export type Moeda = {
  id: number
  descricao: string
  codigoBacen: string
  simbolo: string
  numeroCasaDecimais: number
  isEspecie: boolean
  multiplicador: number
}
export type Item = {
  id: number
  descricao: string | null
  moeda: Moeda
  valorInicial: number
  valorMinimo: number
  escala: number
  idTipoCartao: number
  indisponivel?: boolean
  indisponivelText?: string | null
}
export type Praca = { id: number; descricao: string }
export type Finalidade = { id: number; descricao: string }
export type VitrineData = {
  id: number
  idTipoOperacao?: number
  pracas?: Praca[]
  finalidades?: Finalidade[]
  itensVitrine: Item[]
}
export type Imposto = { descricao: string; aliquota: number }
export type Valores = {
  valorTaxa: number
  impostos?: Imposto[]
  tarifaAdministrativa?: number
  idTaxa: number
  idTaxaDolar: number
  indisponivel?: boolean
  indisponivelText?: string | null
}

export type TabKey = 'especie' | 'cartao' | 'remessa' | 'ouro'
export type Op = {
  key: string
  label: string
  cta: string
  vitrine: VitrineData
  tipoPedido: number
  tipoItemCarrinho: number
  tipoOperacaoCarrinho: number
  isCompra: boolean
  isRecarga: boolean
  valores: 'turismo' | 'ouro' | 'remessa'
  ext: 'svg' | 'ico'
}
export type Tab = { key: TabKey; label: string; ops: Op[] }

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const sep = path.includes('?') ? '&' : '?'
  const res = await fetch(`${API}${path}${sep}idHotsite=${ID_HOTSITE}`, { signal })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const json = (await res.json()) as { data: T; errorMessage?: string | null }
  if (json.errorMessage) throw new Error(json.errorMessage)
  return json.data
}

export function getValores(op: Op, item: Item, praca: number, finalidade: number, signal?: AbortSignal) {
  const v = op.vitrine.id
  if (op.valores === 'remessa')
    return get<Valores>(
      `/GetValoresItemVitrineRemessa?idVitrine=${v}&idItemVitrine=${item.id}&idNatureza=${finalidade}`,
      signal,
    )
  const fn = op.valores === 'ouro' ? 'GetValoresItemOuro' : 'GetValoresItemTurismo'
  return get<Valores>(`/${fn}?idVitrine=${v}&idItemVitrine=${item.id}&idPraca=${praca}`, signal)
}

const safe = <T>(p: Promise<T>) => p.catch(() => null)

/** Carrega as vitrines e monta as abas/operações realmente disponíveis hoje. */
export async function carregarTabs(signal?: AbortSignal): Promise<Tab[]> {
  const disponiveis = await get<{ id: number }[]>('/GetVitrinesDisponiveis', signal)
  const turismo = (tipo: number, esp: boolean) =>
    safe(get<VitrineData>(`/GetVitrineTurismo?idTipoOperacao=${tipo}&isEspecie=${esp}`, signal))
  const [venda, compra, vendaC, compraC, envio, receb, ouro] = await Promise.all([
    turismo(1, true),
    turismo(2, true),
    turismo(1, false),
    turismo(2, false),
    safe(get<VitrineData>('/GetVitrineEnvio', signal)),
    safe(get<VitrineData>('/GetVitrineRecebimento', signal)),
    safe(get<VitrineData>('/GetVitrineOuro', signal)),
  ])
  const ok = (v: VitrineData | null): v is VitrineData =>
    !!v && disponiveis.some((d) => d.id === v.id) && !!v.itensVitrine?.length

  const base = { isRecarga: false, ext: 'svg' as const }
  const tabs: Tab[] = []

  const esp: Op[] = []
  if (ok(venda))
    esp.push({ ...base, key: 'esp-venda', label: 'Comprar moeda', cta: 'Comprar moeda', vitrine: venda, tipoPedido: TipoPedido.VendaEspecie, tipoItemCarrinho: TipoItem.VendaEspecie, tipoOperacaoCarrinho: venda.idTipoOperacao ?? 0, isCompra: false, valores: 'turismo' })
  if (ok(compra))
    esp.push({ ...base, key: 'esp-compra', label: 'Vender sua moeda', cta: 'Vender sua moeda', vitrine: compra, tipoPedido: TipoPedido.CompraEspecie, tipoItemCarrinho: TipoItem.CompraEspecie, tipoOperacaoCarrinho: compra.idTipoOperacao ?? 0, isCompra: true, valores: 'turismo' })
  if (esp.length) tabs.push({ key: 'especie', label: 'Espécie', ops: esp })

  const car: Op[] = []
  if (ok(vendaC)) {
    car.push({ ...base, key: 'car-venda', label: 'Comprar cartão', cta: 'Comprar cartão', vitrine: vendaC, tipoPedido: TipoPedido.VendaEspecie, tipoItemCarrinho: TipoItem.VendaCartao, tipoOperacaoCarrinho: vendaC.idTipoOperacao ?? 0, isCompra: false, valores: 'turismo' })
    car.push({ ...base, key: 'car-recarga', label: 'Recarga de cartão', cta: 'Recarregar cartão', vitrine: vendaC, tipoPedido: TipoPedido.VendaEspecie, tipoItemCarrinho: TipoItem.RecargaCartao, tipoOperacaoCarrinho: vendaC.idTipoOperacao ?? 0, isCompra: false, isRecarga: true, valores: 'turismo' })
  }
  if (ok(compraC))
    car.push({ ...base, key: 'car-compra', label: 'Vender saldo', cta: 'Vender saldo do cartão', vitrine: compraC, tipoPedido: TipoPedido.CompraEspecie, tipoItemCarrinho: TipoItem.CompraSaldoCartao, tipoOperacaoCarrinho: compraC.idTipoOperacao ?? 0, isCompra: true, valores: 'turismo' })
  if (car.length) tabs.push({ key: 'cartao', label: 'Cartão', ops: car })

  const rem: Op[] = []
  if (ok(envio))
    rem.push({ ...base, key: 'rem-envio', label: 'Envio', cta: 'Enviar para o exterior', vitrine: envio, tipoPedido: TipoPedido.Remessa, tipoItemCarrinho: TipoItem.RemessaExterior, tipoOperacaoCarrinho: TipoItem.RemessaExterior, isCompra: false, valores: 'remessa' })
  if (ok(receb))
    rem.push({ ...base, key: 'rem-receb', label: 'Recebimento', cta: 'Receber do exterior', vitrine: receb, tipoPedido: TipoPedido.Recebimento, tipoItemCarrinho: TipoItem.RecebimentoExterior, tipoOperacaoCarrinho: TipoItem.RecebimentoExterior, isCompra: false, valores: 'remessa' })
  if (rem.length) tabs.push({ key: 'remessa', label: 'Transferências', ops: rem })

  if (ok(ouro))
    tabs.push({ key: 'ouro', label: 'Ouro', ops: [{ ...base, key: 'ouro', label: 'Comprar ouro', cta: 'Comprar ouro', vitrine: ouro, tipoPedido: TipoPedido.VendaOuro, tipoItemCarrinho: TipoItem.VendaOuro, tipoOperacaoCarrinho: ouro.idTipoOperacao ?? 0, isCompra: false, valores: 'ouro', ext: 'ico' }] })

  return tabs
}
