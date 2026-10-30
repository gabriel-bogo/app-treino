import { describe, expect, it } from 'vitest'
import { linkAtalhoSaude, textoPeso } from './saudeIphone'

describe('C30: enviar peso ao app Saúde pelo Atalhos', () => {
  it('peso com vírgula e 1 casa', () => {
    expect(textoPeso(80)).toBe('80,0')
    expect(textoPeso(72.35)).toBe('72,4')
  })
  it('link do atalho com nome e peso codificados', () => {
    expect(linkAtalhoSaude('Meu Atalho', 72.5)).toBe('shortcuts://run-shortcut?name=Meu%20Atalho&input=text&text=72%2C5')
    expect(linkAtalhoSaude('  ', 72.5)).toContain('name=App%20Treino')
  })
})
