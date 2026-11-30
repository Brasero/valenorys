import './types'
import type { Page } from '@inertiajs/core'
import { client } from './client'
import ReactDOMServer from 'react-dom/server'
import { TuyauProvider } from '@adonisjs/inertia/react'
import { resolvePageComponent } from '@adonisjs/inertia/helpers'
import { createInertiaApp, type ResolvedComponent } from '@inertiajs/react'

export default function render(page: Page) {
  return createInertiaApp({
    page,
    title: (title) => (title ? `${title} — Valenorys` : 'Valenorys'),
    render: ReactDOMServer.renderToString,
    resolve: async (name) => {
      const component = await resolvePageComponent(
        `./pages/${name}.tsx`,
        import.meta.glob<{ default: ResolvedComponent }>('./pages/**/*.tsx', { eager: true })
      )
      return component.default
    },
    setup: ({ App, props }) => (
      <TuyauProvider client={client}>
        <App {...props} />
      </TuyauProvider>
    ),
  })
}
