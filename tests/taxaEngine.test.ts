import { describe, expect, it } from 'vitest'
import { calcularTaxaJudiciaria } from '../src/engines/taxaEngine'

const settings = { ufesp: 40.07, salarioMinimo: 1743 }

describe('taxa judiciária', () => {
  it('execução de título extrajudicial: 2% na distribuição', () => {
    const r = calcularTaxaJudiciaria({ tipoAcao: 'execucao', valorCausa: 100000, settings })
    expect(r.valor).toBeCloseTo(2000, 2)
  })

  it('execução respeita o mínimo de 5 UFESPs', () => {
    const r = calcularTaxaJudiciaria({ tipoAcao: 'execucao', valorCausa: 1000, settings })
    expect(r.valor).toBeCloseTo(200.35, 2)
  })

  it('ação penal privada: 50 UFESPs na distribuição e aviso do recurso', () => {
    const r = calcularTaxaJudiciaria({ tipoAcao: 'penalPrivada', valorCausa: 0, settings })
    expect(r.valor).toBeCloseTo(2003.5, 2)
    expect(r.observacao).toContain('recurso')
  })
})
