import { Head } from '@inertiajs/react'
import MarketingLayout from '~/layouts/marketing'
import { ActionLink } from '~/components/brand/primitives'
export default function ErrorPage() {
  return (
    <MarketingLayout contact={false}>
      <Head title="404" />
      <section className="container error-page">
        <span>404</span>
        <h1>Cette page a pris un autre chemin.</h1>
        <p>Le lien demandé ne correspond à aucune page. Retrouvons le point de départ.</p>
        <ActionLink href="/">Retour à l’accueil</ActionLink>
      </section>
    </MarketingLayout>
  )
}
