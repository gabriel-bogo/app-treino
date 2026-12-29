import type { Esforco } from '../tipos'

/** C27: escala do medidor de esforço (1 super tranquilo … 5 muito difícil). */
export const ESFORCOS: { n: Esforco; emoji: string; rotulo: string }[] = [
  { n: 1, emoji: '😌', rotulo: 'Super tranquilo' },
  { n: 2, emoji: '🙂', rotulo: 'Tranquilo' },
  { n: 3, emoji: '😐', rotulo: 'Na medida' },
  { n: 4, emoji: '😓', rotulo: 'Difícil' },
  { n: 5, emoji: '🥵', rotulo: 'Muito difícil' },
]

/** "😓 Difícil" */
export function textoEsforco(n: Esforco): string {
  const e = ESFORCOS.find((x) => x.n === n)!
  return `${e.emoji} ${e.rotulo}`
}
