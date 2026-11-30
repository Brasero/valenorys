import { Head } from '@inertiajs/react'
import MarketingLayout from '~/layouts/marketing'
import { AllianceUnderline } from '~/components/brand/alliance'
import { ActionLink, BrandTag, Accent, formatPrice } from '~/components/brand/primitives'
import { ProjectExplorer } from '~/components/marketing/previews'
import { Services, Proofs, Process, Faq, Reassurance } from '~/components/marketing/sections'
import type { MarketingPageProps } from '~/types/marketing'

export default function Home({ campaign }: MarketingPageProps) {
  return (
    <MarketingLayout campaign={campaign}>
      <Head title="Agence digitale">
        <meta
          name="description"
          content="Valenorys, le partenaire digital de votre croissance : sites web, e-commerce et applications métier, pensés pour votre entreprise."
        />
      </Head>
      <section className="container centered-hero">
        <BrandTag>Agence digitale indépendante</BrandTag>
        <h1>
          Le digital qui fait
          <br />
          <Accent>
            <span className="brand-word">
              avancer
              <AllianceUnderline />
            </span>{' '}
            votre entreprise.
          </Accent>
        </h1>
        <p className="hero-description">
          Sites web, e-commerce et applications métier. Nous transformons vos idées en solutions
          utiles, pensées pour vous.
        </p>
        <div className="center-actions">
          <ActionLink href="#contact">Parlons de votre projet</ActionLink>
          <ActionLink variant="outline" href="#solutions">
            Explorer nos solutions
          </ActionLink>
        </div>
        <p className="hero-signature">Le partenaire digital de votre croissance.</p>
        <ProjectExplorer />
      </section>
      <Reassurance />
      <Services />
      <Proofs />
      {campaign.isOpen && (
        <section className="container holiday-banner">
          <div>
            <span className="small-label">Offre de lancement · Noël 2026</span>
            <h2>
              Votre prochain site
              <br />
              <Accent>commence ici.</Accent>
            </h2>
            <p>Une page professionnelle. Domaine et hébergement standard inclus pendant un an.</p>
          </div>
          <div className="banner-offer">
            <strong>{formatPrice(campaign.priceCents)}</strong>
            <p>Paiement unique · Maintenance facultative</p>
            <ActionLink href="/noel">Découvrir l’offre de Noël</ActionLink>
          </div>
        </section>
      )}
      <Process />
      <Faq />
    </MarketingLayout>
  )
}
