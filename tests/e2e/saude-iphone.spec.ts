import { test, expect } from '@playwright/test'
import { fazerOnboarding } from './ajudantes'

// C30: no iPhone, o peso de hoje tem "Enviar ao app Saúde", que abre o atalho do app Atalhos
test.use({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' })

test('C30: botão "Enviar ao app Saúde" abre o atalho com o peso; nome do atalho configurável', async ({ page }) => {
  await fazerOnboarding(page, { peso: '80,5' })
  const enviar = page.getByRole('link', { name: /Enviar ao app Saúde/ })
  await expect(enviar).toHaveAttribute('href', 'shortcuts://run-shortcut?name=App%20Treino&input=text&text=80%2C5')
  await page.goto('/#/configuracoes')
  const campo = page.getByLabel('Nome do atalho')
  await expect(campo).toHaveValue('App Treino')
  await campo.fill('Peso Saude')
  await campo.blur()
  await page.waitForTimeout(200)
  await page.goto('/')
  await expect(page.getByRole('link', { name: /Enviar ao app Saúde/ })).toHaveAttribute('href', /name=Peso%20Saude&input=text&text=80%2C5$/)
})
