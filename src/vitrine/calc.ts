import { TipoPedido, type Op, type Valores } from './api'

export const parseBR = (t: string) => {
  const n = Number(t.replace(/\./g, '').replace(',', '.'))
  return Number.isFinite(n) ? n : NaN
}

export const fmt = (n: number, casas = 2) =>
  n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })

export type Calculo = {
  base: number
  impostos: { descricao: string; aliquota: number; valor: number }[]
  tarifa: number
  total: number
  vet: number
}

// Mesma regra do widget oficial: compra de espécie e recebimento DESCONTAM impostos e tarifa; os demais SOMAM.
export function calcular(op: Op, valorME: number, v: Valores): Calculo {
  const base = valorME * v.valorTaxa
  const impostos = (v.impostos ?? []).map((i) => ({ ...i, valor: (base * i.aliquota) / 100 }))
  const totalImpostos = impostos.reduce((s, i) => s + i.valor, 0)
  const tarifa = v.tarifaAdministrativa ?? 0
  const desconta = op.tipoPedido === TipoPedido.CompraEspecie || op.tipoPedido === TipoPedido.Recebimento
  const total = desconta ? base - totalImpostos - tarifa : base + totalImpostos + tarifa
  return { base, impostos, tarifa, total, vet: valorME > 0 ? total / valorME : 0 }
}

export function validar(valor: number, minimo: number, escala: number): string | null {
  if (!Number.isFinite(valor) || valor <= 0) return 'Informe um valor.'
  if (valor < minimo) return `Valor mínimo: ${fmt(minimo)}`
  const esc = escala || 10 // o widget oficial assume escala 10 quando não informada
  if (valor > esc && valor % esc > 0) return `Só é possível operar em múltiplos de ${esc}.`
  return null
}
