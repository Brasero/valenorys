import { readFile } from 'node:fs/promises'
import { test } from '@japa/runner'
import app from '@adonisjs/core/services/app'
// Independent test oracle: checks the stylesheet, not the catalogue display.
function contrastRatio(first: string, second: string) {
  const luminance = (hex: string) => {
    const channels = hex
      .slice(1)
      .match(/../g)!
      .map((part) => Number.parseInt(part, 16) / 255)
    const linear = channels.map((value) =>
      value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4)
    )
    return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722
  }
  const a = luminance(first)
  const b = luminance(second)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

test('les couleurs réellement déclarées protègent la lecture des composants', async ({
  assert,
}) => {
  const css = await readFile(app.makePath('inertia/css/tokens.css'), 'utf8')
  const token = (name: string) => {
    const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i'))
    if (!match) throw new Error(`Token manquant : ${name}`)
    return match[1]
  }
  for (const [foreground, background] of [
    ['foreground', 'background'],
    ['muted-foreground', 'background'],
    ['muted-foreground', 'secondary'],
    ['primary', 'background'],
    ['primary-foreground', 'primary'],
    ['primary-foreground', 'primary-hover'],
    ['destructive', 'background'],
  ])
    assert.isAtLeast(
      contrastRatio(token(foreground), token(background)),
      4.5,
      `${foreground}/${background}`
    )
  assert.isAtLeast(contrastRatio(token('input'), token('background')), 3)
  assert.isAtLeast(contrastRatio(token('ring'), token('background')), 3)
})
