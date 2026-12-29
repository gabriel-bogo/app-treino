import { describe, expect, it } from 'vitest'
import { textoUltimaVez } from './ultimaVez'
import type { RegistroSerie } from '../tipos'

const r = (sessaoId: string, data: string, serie: number, carga: number | null, reps: number | null, tipo: RegistroSerie['tipo'] = 'trabalho'): RegistroSerie => ({
  id: `${sessaoId}-${serie}-${tipo}`,
  sessaoId,
  exercicioId: 'x',
  ordemExercicio: 0,
  serie,
  tipo,
  carga,
  reps,
  repsAlvo: 10,
  feitaEm: `${data}T10:0${serie}:00.000Z`,
  data,
})

describe('C34: última vez do exercício', () => {
  it('pega a sessão mais recente, ignora a atual e a aproximação', () => {
    const regs = [
      r('a', '2026-10-01', 1, 30, 10),
      r('b', '2026-10-13', 1, 20, 10, 'aproximacao'),
      r('b', '2026-10-13', 1, 40, 10),
      r('b', '2026-10-13', 2, 40, 10),
      r('b', '2026-10-13', 3, 40, 9),
      r('hoje', '2026-10-20', 1, 42, 8),
    ]
    expect(textoUltimaVez(regs, 'hoje')).toBe('Última vez (13/10): 40 kg × 10, 10, 9')
  })
  it('cargas diferentes por série e peso do corpo', () => {
    expect(textoUltimaVez([r('a', '2026-10-13', 1, 40, 10), r('a', '2026-10-13', 2, 42.5, 8)], 'hoje')).toBe('Última vez (13/10): 40×10 · 42,5×8')
    expect(textoUltimaVez([r('a', '2026-10-13', 1, null, 15), r('a', '2026-10-13', 2, null, 12)], 'hoje')).toBe('Última vez (13/10): 15, 12 reps')
  })
  it('sem histórico: nada', () => {
    expect(textoUltimaVez([], 'hoje')).toBeNull()
  })
})
