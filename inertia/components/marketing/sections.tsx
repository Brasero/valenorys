import type { ReactNode } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '~/components/ui/accordion'
import { SectionHeading, SectionLabel, Accent } from '~/components/brand/primitives'
import { ShopPreview, WebsitePreview } from './previews'
import {
  services,
  process,
  christmasProcess,
  homeQuestions,
  christmasQuestions,
} from '~/lib/content'

export function Reassurance({ christmas = false }: { christmas?: boolean }) {
  const labels = christmas
    ? ['Un site à votre image', 'Maintenance facultative', 'Un périmètre précis']
    : ['Un interlocuteur dédié', 'Un périmètre clair', 'Des tarifs transparents']
  return (
    <div className="container reassurance">
      {labels.map((label) => (
        <span key={label}>
          <Check aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  )
}
export function Services() {
  return (
    <section id="solutions" className="container section services-section">
      <SectionLabel index="02">Nos expertises</SectionLabel>
      <SectionHeading description="Une vitrine pour vous faire connaître. Une boutique pour vendre. Un outil pour travailler mieux. Nous partons de votre besoin.">
        Le bon outil.
        <br />
        <Accent>Pour la bonne ambition.</Accent>
      </SectionHeading>
      <ol className="service-list">
        {services.map((service, index) => (
          <li key={service.id}>
            <a className="service-row" href="#contact">
              <span className="service-index">0{index + 1}</span>
              <div>
                <h3>{service.category}</h3>
                <span>{service.title}</span>
              </div>
              <p>{service.description}</p>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
export function Proofs() {
  return (
    <section id="demonstrations" className="container section proof-section">
      <SectionLabel index="03">Le champ des possibles</SectionLabel>
      <SectionHeading description="Deux univers, deux façons de donner vie à une activité. Des concepts de démonstration pour imaginer votre prochain site ou votre boutique.">
        Votre différence.
        <br />
        <Accent>À l’écran.</Accent>
      </SectionHeading>
      <div className="proof-grid">
        <figure>
          <div className="proof-frame">
            <WebsitePreview />
          </div>
          <figcaption>
            <strong>Votre univers, en ligne.</strong>
            <span>Site web · Concept fictif</span>
          </figcaption>
        </figure>
        <figure>
          <div className="proof-frame">
            <ShopPreview />
          </div>
          <figcaption>
            <strong>Un savoir-faire à découvrir.</strong>
            <span>E-commerce · Concept fictif</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
export function Process({ christmas = false }: { christmas?: boolean }) {
  const items = christmas ? christmasProcess : process
  return (
    <section id={christmas ? undefined : 'agence'} className="method-section">
      <div className="container section">
        <SectionLabel index={christmas ? '02' : '04'}>La méthode Valenorys</SectionLabel>
        <SectionHeading
          description={
            christmas
              ? undefined
              : 'Un interlocuteur dédié, des échanges clairs et votre regard à chaque étape.'
          }
        >
          {christmas ? (
            <>
              Trois étapes.
              <br />
              <Accent>On avance ensemble.</Accent>
            </>
          ) : (
            <>
              Un projet digital.
              <br />
              <Accent>Une équipe avec vous.</Accent>
            </>
          )}
        </SectionHeading>
        <div className="process-grid">
          {items.map((item, index) => (
            <article key={item.title}>
              <span className="step-num">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
export function Faq({ christmas = false }: { christmas?: boolean }) {
  const questions = christmas ? christmasQuestions : homeQuestions
  return (
    <section className="container section faq">
      <div>
        <SectionLabel>Avant de se lancer</SectionLabel>
        <h2>
          Des questions ?<br />
          Des réponses claires.
        </h2>
      </div>
      <Accordion type="single" collapsible>
        {questions.map((item, index) => (
          <AccordionItem key={item.question} value={`question-${index}`}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>
              <p>{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
export function PageIntro({ children, description }: { children: ReactNode; description: string }) {
  return (
    <div className="container document-intro">
      <h1>{children}</h1>
      <p>{description}</p>
    </div>
  )
}
