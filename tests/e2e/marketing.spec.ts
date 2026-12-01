import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('les deux pages rendent le contenu côté serveur et se réorganisent', async ({
  page,
  request,
}) => {
  const browserErrors: string[] = []
  page.on('pageerror', (error) => browserErrors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') browserErrors.push(message.text())
  })
  const response = await request.get('/')
  const html = await response.text()
  expect(html).toContain('Le digital qui fait')
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 })
    for (const url of ['/', '/noel']) {
      await page.goto(url)
      await expect(page.locator('h1')).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width
      )
    }
  }
  expect(browserErrors).toEqual([])
})

test('les onglets et le menu mobile se pilotent au clavier', async ({ page }, testInfo) => {
  await page.goto('/')
  // Radix makes the SSR tablist tabbable after its focus handlers are mounted.
  await expect(page.getByRole('tablist', { name: 'Explorer les concepts' })).toHaveAttribute(
    'tabindex',
    '0'
  )
  const app = page.getByRole('tab', { name: 'Application', exact: true })
  await app.focus()
  await page.keyboard.press('Home')
  await expect(page.getByRole('tab', { name: 'Site web', exact: true })).toHaveAttribute(
    'aria-selected',
    'true'
  )
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'Boutique', exact: true })).toHaveAttribute(
    'aria-selected',
    'true'
  )
  await page.setViewportSize({ width: 390, height: 1000 })
  const menu = page.getByRole('button', { name: 'Ouvrir le menu' })
  await menu.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.screenshot({ path: testInfo.outputPath('menu-mobile.png') })
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await expect(menu).toBeFocused()
})

test('la demande affiche les erreurs puis la confirmation réelle', async ({ page }, testInfo) => {
  await page.goto('/#contact')
  await page.getByRole('button', { name: 'Demander un premier échange' }).click()
  await expect(page.locator('#company')).toHaveAttribute('aria-invalid', 'true')
  await expect(page.locator('#company')).toBeFocused()
  await page.locator('#contact').screenshot({ path: testInfo.outputPath('contact-erreurs.png') })
  await page.locator('#company').fill('Atelier E2E')
  await page.locator('#name').fill('Camille Exemple')
  await page.locator('#email').fill('parcours@example.test')
  await page.getByRole('button', { name: 'Demander un premier échange' }).click()
  await expect(page.getByRole('status')).toContainText('Votre demande a bien été enregistrée.')
  await expect(page.locator('#company')).toHaveValue('')
  await page.locator('#contact').screenshot({ path: testInfo.outputPath('contact-confirme.png') })
})

test('les pages, les concepts et le catalogue passent les contrôles automatiques AA', async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 })
    for (const url of ['/', '/noel', '/design-system', '/confidentialite']) {
      await page.goto(url)
      await page.evaluate(() => document.fonts.ready)
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      expect(
        results.violations.map(({ id, nodes }) => ({
          id,
          nodes: nodes.map((node) => node.failureSummary),
        }))
      ).toEqual([])
      if (url === '/') {
        for (const concept of ['Site web', 'Boutique']) {
          await page.getByRole('tab', { name: concept, exact: true }).click()
          const conceptResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze()
          expect(
            conceptResults.violations.map(({ id, nodes }) => ({
              id,
              nodes: nodes.map((node) => node.failureSummary),
            }))
          ).toEqual([])
        }
      }
    }
  }
})

test('la landing conserve le forfait et enregistre une demande de Noël', async ({ page }) => {
  await page.goto('/noel')
  await expect(page.locator('.deal-price')).toContainText('490')
  await expect(page.locator('.deal-payments')).toContainText('245')
  await page.getByRole('link', { name: 'Réserver mon site internet', exact: true }).click()
  await expect(page.locator('#contact')).toBeInViewport()
  await expect(page.locator('input[name="source"]')).toHaveValue('christmas')
  await page.locator('#company').fill('Atelier Noël E2E')
  await page.locator('#name').fill('Camille Exemple')
  await page.locator('#email').fill('noel@example.test')
  await page.getByRole('button', { name: 'Demander mon créneau', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('Votre demande a bien été enregistrée.')
})

test('les pages sans formulaire renvoient vers le contact de l’accueil', async ({ page }) => {
  await page.goto('/design-system')
  await page
    .getByRole('navigation', { name: 'Navigation principale', exact: true })
    .getByRole('link', { name: 'Parlons de votre projet', exact: true })
    .click()
  await expect(page).toHaveURL(/\/#contact$/)
  await expect(page.locator('#company')).toBeVisible()
})
