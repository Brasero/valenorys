import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'
import limiter from '@adonisjs/limiter/services/main'
import Inquiry from '#models/inquiry'

const valid = {
  company: 'Atelier Exemple',
  name: 'Camille Exemple',
  email: 'camille@example.test',
  source: 'home',
}

test.group('Demandes de contact', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())
  group.each.setup(() => limiter.clear())

  test('valide, normalise et conserve une demande', async ({ client, assert }) => {
    const response = await client
      .post('/contact')
      .withCsrfToken()
      .header('Accept', 'application/json')
      .json({
        ...valid,
        company: '  Atelier Exemple  ',
        email: 'CAMILLE@EXAMPLE.TEST',
        phone: '+33 6 00 00 00 00',
      })
    response.assertStatus(201)
    const inquiry = await Inquiry.firstOrFail()
    assert.equal(inquiry.company, 'Atelier Exemple')
    assert.equal(inquiry.email, 'camille@example.test')
    assert.equal(inquiry.source, 'home')
    assert.equal(inquiry.phone, '+33 6 00 00 00 00')
  })

  test('refuse les champs invalides sans enregistrer de demande', async ({ client, assert }) => {
    const response = await client
      .post('/contact')
      .withCsrfToken()
      .header('Accept', 'application/json')
      .json({ company: 'x', name: '', email: 'incorrect', source: 'other' })
    response.assertStatus(422)
    const errors = response.body().errors as { field: string }[]
    assert.includeMembers(
      errors.map((error) => error.field),
      ['company', 'name', 'email', 'source']
    )
    assert.lengthOf(await Inquiry.all(), 0)
  })

  test('protège les écritures par CSRF', async ({ client, assert }) => {
    const response = await client.post('/contact').header('Accept', 'application/json').json(valid)
    response.assertStatus(403)
    assert.lengthOf(await Inquiry.all(), 0)
  })

  test('refuse le champ piège sans enregistrer de demande', async ({ client, assert }) => {
    const response = await client
      .post('/contact')
      .withCsrfToken()
      .header('Accept', 'application/json')
      .json({ ...valid, website: 'https://example.test' })
    response.assertStatus(422)
    assert.lengthOf(await Inquiry.all(), 0)
  })

  test('limite les envois rapprochés et fournit un délai de reprise', async ({
    client,
    assert,
  }) => {
    for (let index = 0; index < 5; index++) {
      const response = await client
        .post('/contact')
        .withCsrfToken()
        .header('Accept', 'application/json')
        .json(valid)
      response.assertStatus(201)
    }
    const blocked = await client
      .post('/contact')
      .withCsrfToken()
      .header('Accept', 'application/json')
      .json(valid)
    blocked.assertStatus(429)
    assert.isAbove(Number(blocked.header('retry-after')), 0)
    assert.lengthOf(await Inquiry.all(), 5)
  })

  test('redirige les formulaires vers leur page avec confirmation', async ({ client, assert }) => {
    const response = await client
      .post('/contact')
      .withCsrfToken()
      .header('Accept', 'text/html')
      .form(valid)
      .redirects(0)
    response.assertStatus(303)
    response.assertHeader('location', '/#contact')
    assert.lengthOf(await Inquiry.all(), 1)
  })

  test('ne propose aucun accès public aux demandes enregistrées', async ({ client }) => {
    const response = await client.get('/inquiries').header('Accept', 'application/json')
    response.assertStatus(404)
  })
})
