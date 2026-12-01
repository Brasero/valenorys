import { Head } from '@inertiajs/react'
import { Check, ShieldCheck } from 'lucide-react'
import MarketingLayout from '~/layouts/marketing'
import { AllianceMark } from '~/components/brand/alliance'
import {
  ActionLink,
  SectionLabel,
  Accent,
  SectionHeading,
  formatPrice,
} from '~/components/brand/primitives'
import { WebsitePreview, PreviewDetails } from '~/components/marketing/previews'
import { Reassurance, Process, Faq } from '~/components/marketing/sections'
import { Alert, AlertTitle, AlertDescription } from '~/components/ui/alert'
import { inclusions } from '~/lib/content'
import type { MarketingPageProps } from '~/types/marketing'

export default function Christmas({ campaign }: MarketingPageProps) {
  return (
    <MarketingLayout christmas campaign={campaign}>
      <Head title="Offre de Noël">
        <meta
          name="description"
          content="Un site professionnel d’une page à 490 €, domaine et hébergement standard inclus pendant un an. Offre de lancement Valenorys, Noël 2026."
        />
      </Head>
      <section className="container christmas-hero">
        <SectionLabel>Le forfait de Noël · 2026</SectionLabel>
        <div className="christmas-intro">
          <h1>
            Un site à votre image.
            <br />
            <Accent>Un départ à {formatPrice(campaign.priceCents)}.</Accent>
          </h1>
          <p className="hero-description">
            Votre savoir-faire mérite une vitrine à son image. Créons votre site d’une page,
            simplement.
          </p>
        </div>
        {!campaign.isOpen && (
          <Alert className="campaign-closed">
            <AlertTitle>La campagne de Noël est terminée.</AlertTitle>
            <AlertDescription>
              Le forfait ci-dessous présente l’offre passée. Contactez-nous pour un devis adapté à
              votre projet.
            </AlertDescription>
          </Alert>
        )}
        <div className="deal-panel">
          <div className="deal-copy">
            <span className="offer-label">
              <AllianceMark />
              {campaign.isOpen ? 'Le forfait de Noël' : 'Forfait de la campagne 2026'}
            </span>
            <div className="deal-price">
              <strong>{formatPrice(campaign.priceCents)}</strong>
              <span>
                Paiement unique
                <br />
                Hébergement inclus 1 an
              </span>
            </div>
            <p>
              Une page professionnelle, à votre image.
              <br />
              Domaine et hébergement standard inclus pendant un an.
            </p>
            <ActionLink href="#contact">
              {campaign.isOpen ? 'Réserver mon site internet' : 'Discutons de votre projet'}
            </ActionLink>
            <p className="deal-note">
              Demande sans engagement.
              <br />
              {campaign.isOpen
                ? 'Réservation après devis signé et acompte.'
                : 'Un devis sera établi pour votre besoin.'}
            </p>
            <div className="deal-payments">
              <div>
                <span className="payment-step">01</span>
                <span>À la commande</span>
                <strong>{formatPrice(campaign.depositCents)}</strong>
              </div>
              <div>
                <span className="payment-step">02</span>
                <span>À la livraison</span>
                <strong>{formatPrice(campaign.balanceCents)}</strong>
              </div>
            </div>
          </div>
          <div className="deal-visual">
            <div className="preview-toolbar">
              <span />
              Votre activité. Sa nouvelle vitrine.
            </div>
            <WebsitePreview />
            <p>Exemple de conception · Concept fictif</p>
            <PreviewDetails />
          </div>
        </div>
      </section>
      <Reassurance christmas />
      <section className="container section inclusions-section">
        <SectionLabel index="01">Le périmètre</SectionLabel>
        <SectionHeading description="Vous savez ce que comprend votre site avant de vous engager.">
          L’essentiel pour démarrer.
          <br />
          <Accent>Tout est défini.</Accent>
        </SectionHeading>
        <ul className="inclusion-grid">
          {inclusions.map((item) => (
            <li key={item}>
              <Check aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="inclusion-note">
          Textes, logo et photos à fournir. Les fonctionnalités supplémentaires font l’objet d’un
          devis.
        </p>
      </section>
      <Process christmas />
      <section className="container conditions">
        <div>
          <ShieldCheck aria-hidden="true" />
          <h3>Et après la première année ?</h3>
        </div>
        <p>
          Le domaine et l’hébergement standard se renouvellent. Leur tarif sera précisé dans le
          devis avant engagement. La maintenance reste facultative.
        </p>
        <p className="fineprint">
          Le régime de TVA et la qualification HT/TTC du tarif seront précisés sur le devis.
        </p>
      </section>
      <Faq christmas />
    </MarketingLayout>
  )
}
