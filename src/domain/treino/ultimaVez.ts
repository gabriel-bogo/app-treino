// C34: no treino, cada exercício mostra (discreto) a carga e as repetições da
// última sessão em que ele foi feito, como base para a série de hoje.

import { formatarDataCurta } from '../datas'
import { formatarKg } from '../progressao/carga'
import type { RegistroSerie } from '../tipos'

export function textoUltimaVez(registros: RegistroSerie[], sessaoAtualId: string): string | null {
  return ultimaVez(registros, sessaoAtualId)?.texto ?? null
}

/** Texto da última vez e a sessão de onde veio (C35: para buscar o esforço avaliado). */
export function ultimaVez(registros: RegistroSerie[], sessaoAtualId: string): { texto: string; sessaoId: string } | null {
  const validos = registros.filter((r) => r.sessaoId !== sessaoAtualId && (r.tipo === 'trabalho' || r.tipo === 'extra') && r.reps !== null)
  if (!validos.length) return null
  const ultima = validos.reduce((a, b) => (b.feitaEm > a.feitaEm ? b : a))
  const series = validos.filter((r) => r.sessaoId === ultima.sessaoId).sort((a, b) => a.serie - b.serie)
  const cargas = [...new Set(series.map((s) => s.carga))]
  let detalhe: string
  if (cargas.length === 1) {
    const reps = series.map((s) => s.reps).join(', ')
    detalhe = cargas[0] === null ? `${reps} reps` : `${formatarKg(cargas[0])} kg × ${reps}`
  } else {
    detalhe = series.map((s) => (s.carga === null ? `${s.reps}` : `${formatarKg(s.carga)}×${s.reps}`)).join(' · ')
  }
  return { texto: `Última vez (${formatarDataCurta(ultima.data)}): ${detalhe}`, sessaoId: ultima.sessaoId }
}
