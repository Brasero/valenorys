import { Head } from '@inertiajs/react'
import MarketingLayout from '~/layouts/marketing'
import { PageIntro } from '~/components/marketing/sections'
import { ActionLink } from '~/components/brand/primitives'

export default function Privacy() {
  return (
    <MarketingLayout contact={false}>
      <Head title="Vos données de contact" />
      <PageIntro description="Les informations utiles pour comprendre notre formulaire.">
        Vos données de contact.
      </PageIntro>
      <article className="container prose-page">
        <h2>Pour répondre à votre demande</h2>
        <p>
          Le formulaire recueille votre entreprise, votre nom et votre adresse e-mail. Le téléphone
          et le message complémentaire sont facultatifs. Ces informations servent à traiter votre
          demande et à échanger sur votre projet.
        </p>
        <h2>Un enregistrement, sans inscription marketing</h2>
        <p>
          Votre demande est enregistrée. Ce formulaire ne vous inscrit à aucune newsletter et
          n’effectue aucun paiement. Les demandes ne sont pas affichées publiquement.
        </p>
        <h2>Une demande de correction ou de suppression</h2>
        <p>
          Vous pouvez l’indiquer dans le message du formulaire de contact, avec l’adresse e-mail
          concernée.
        </p>
        <ActionLink href="/#contact">Nous contacter</ActionLink>
      </article>
    </MarketingLayout>
  )
}
