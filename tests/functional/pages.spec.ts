import { test } from '@japa/runner'

test.group('Pages publiques', () => {
  for (const [url, component] of [
    ['/', 'home'],
    ['/noel', 'christmas'],
    ['/design-system', 'design_system'],
    ['/confidentialite', 'privacy'],
  ]) {
    test(`rend ${url} avec son contrat Inertia`, async ({ client, assert }) => {
      const response = await client.get(url).withInertia().header('Accept', 'text/html')
      response.assertStatus(200)
      assert.equal(response.body().component, component)
      assert.isObject(response.body().props.errors)
    })
  }
})
