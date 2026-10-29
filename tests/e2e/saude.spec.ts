import { test, expect } from '@playwright/test'
import { fazerOnboarding, importarBackup, perfilFicticio, pesosFicticios } from './ajudantes'

test('registrar peso de hoje na tela inicial; registrar de novo substitui', async ({ page }) => {
  await fazerOnboarding(page, { peso: '64,5' })
  // o peso inicial já conta como registro de hoje
  await expect(page.getByText('64,5 kg')).toBeVisible()
  await page.getByRole('button', { name: 'Editar' }).click()
  await page.getByLabel('Peso (kg)').fill('64,1')
  await page.getByRole('button', { name: 'Salvar', exact: true }).click()
  await expect(page.getByText('64,1 kg')).toBeVisible()
  await page.goto('/#/saude')
  await expect(page.locator('tbody tr')).toHaveCount(1)
})

test('saúde mostra tendência, gráfico, IMC, faixa adequada e cintura', async ({ page }) => {
  await importarBackup(page, {
    perfil: [perfilFicticio()],
    registrosCorpo: pesosFicticios(40, 86, 90),
    configuracoes: [{ id: 'app', primeiroUsoEm: new Date().toISOString(), som: true, trocasNoPlano: {} }],
  })
  await page.goto('/#/saude')
  await expect(page.getByText('Peso de tendência')).toBeVisible()
  await expect(page.getByRole('img', { name: /Gráfico de peso/ })).toBeVisible()
  await expect(page.getByText(/Para 1,78 m: 58,6 a 78,9 kg/)).toBeVisible()
  await expect(page.getByText('Sobrepeso', { exact: true })).toBeVisible()
  await expect(page.getByText(/90,0 cm · Sem risco aumentado/)).toBeVisible()
  await expect(page.getByText(/Provável massa muscular/)).toBeVisible()
  await expect(page.getByText(/IMC é uma estimativa/)).toBeVisible()
  // lembrete visual: não registrou hoje
  await page.goto('/')
  await expect(page.getByText('Você ainda não registrou o peso hoje.')).toBeVisible()
})

test('C29: barra de navegação fica sempre no rodapé (só o conteúdo rola)', async ({ page }) => {
  await fazerOnboarding(page, { nivel: 'Intermediário', dias: '4', duracao: 45 })
  await page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('button', { name: 'Saúde' }).click()
  const nav = page.getByRole('navigation', { name: 'Navegação principal' })
  const altura = page.viewportSize()!.height
  const noRodape = async () => {
    const caixa = (await nav.boundingBox())!
    expect(Math.abs(caixa.y + caixa.height - altura)).toBeLessThan(2)
  }
  await noRodape()
  // rola o conteúdo até o fim: a janela não se move e a barra continua embaixo
  await page.locator('#rolagem').evaluate((el) => el.scrollTo(0, el.scrollHeight))
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
  await noRodape()
  // abrir e fechar o teclado (focar e sair de um campo) não desloca a barra
  await nav.getByRole('button', { name: 'Início' }).click()
  await page.getByRole('button', { name: 'Editar' }).click()
  const campo = page.getByLabel('Peso (kg)')
  await campo.focus()
  await campo.blur()
  await noRodape()
})
