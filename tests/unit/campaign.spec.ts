import { test } from '@japa/runner'
import { isChristmasOfferOpen } from '#services/campaign'

test.group('Fin de campagne', () => {
  test('accepte le dernier instant du 24 décembre à Paris', ({ assert }) => {
    assert.isTrue(isChristmasOfferOpen(new Date('2026-12-24T23:59:59+01:00')))
  })
  test('ferme l’offre dès le 25 décembre à Paris', ({ assert }) => {
    assert.isFalse(isChristmasOfferOpen(new Date('2026-12-25T00:00:00+01:00')))
  })
})
