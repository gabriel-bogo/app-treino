// C30: enviar o peso para o app Saúde do iPhone. Sites não acessam o HealthKit;
// o app abre um atalho do app Atalhos (criado pela pessoa) passando o peso como
// texto, e o atalho grava no Saúde ("Registrar Amostra de Saúde"). Nada sai do
// aparelho: é só um link shortcuts://, sem rede.

export const ATALHO_SAUDE_PADRAO = 'App Treino'

/** Peso no formato do iPhone em português (vírgula decimal): "107,7". */
export function textoPeso(kg: number): string {
  return (Math.round(kg * 10) / 10).toFixed(1).replace('.', ',')
}

export function linkAtalhoSaude(nomeAtalho: string, pesoKg: number): string {
  const nome = nomeAtalho.trim() || ATALHO_SAUDE_PADRAO
  return `shortcuts://run-shortcut?name=${encodeURIComponent(nome)}&input=text&text=${encodeURIComponent(textoPeso(pesoKg))}`
}
