import { Head } from '@inertiajs/react'
import MarketingLayout from '~/layouts/marketing'
import { ActionLink } from '~/components/brand/primitives'
export default function ErrorPage() {
  return (
    <MarketingLayout contact={false}>
      <Head title="500" />
      <section className="container error-page">
        <span>500</span>
        <h1>Un contretemps.</h1>
        <p>La page n’a pas pu être affichée. Réessayez dans quelques instants.</p>
        <ActionLink href="/">Retour à l’accueil</ActionLink>
      </section>
    </MarketingLayout>
  )
}
