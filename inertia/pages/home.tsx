import { Head } from '@inertiajs/react'
import MarketingLayout from '~/layouts/marketing'
import { AllianceMark } from '~/components/brand/alliance'
import { ActionLink, SectionLabel, Accent, formatPrice } from '~/components/brand/primitives'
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
      <section className="container studio-hero" aria-labelledby="home-title">
        <SectionLabel>Studio web indépendant</SectionLabel>
        <div className="hero-grid">
          <h1 id="home-title">
            Le digital qui fait
            <br />
            <Accent>avancer votre</Accent>
            <br />
            entreprise.
          </h1>
          <div className="hero-aside">
            <AllianceMark className="hero-alliance" />
            <p>
              Sites web, e-commerce et applications métier. Du design au développement, un
              partenaire à vos côtés.
            </p>
            <ActionLink href="#contact">Parlons de votre projet</ActionLink>
            <a className="text-link" href="#solutions">
              Explorer nos solutions <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-baseline">
          <SectionLabel index="01">Explorer les possibilités</SectionLabel>
          <p>Le partenaire digital de votre croissance.</p>
        </div>
      </section>
      <section className="container showcase" aria-label="Nos concepts interactifs">
        <ProjectExplorer />
      </section>
      <Reassurance />
      <Services />
      <Proofs />
      {campaign.isOpen && (
        <section className="container holiday-banner">
          <div>
            <SectionLabel>Noël 2026 · Offre de lancement</SectionLabel>
            <h2>
              Votre prochain site.
              <br />
              <Accent>Un vrai point de départ.</Accent>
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
