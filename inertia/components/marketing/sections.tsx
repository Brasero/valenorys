import type { ReactNode } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { Card } from '~/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '~/components/ui/accordion'
import { SectionHeading, Accent } from '~/components/brand/primitives'
import { ApplicationPreview, WebsitePreview } from './previews'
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
    <section id="solutions" className="container section">
      <SectionHeading description="Des expertises complémentaires pour créer votre présence en ligne, développer votre activité et simplifier vos outils.">
        Votre ambition.
        <br />
        <Accent>La solution qui va avec.</Accent>
      </SectionHeading>
      <div className="service-grid">
        {services.map((service) => (
          <Card key={service.id} className="service-card gap-0 shadow-none">
            <div className="service-top">
              <span className="service-icon">
                <service.icon aria-hidden="true" />
              </span>
              <span>{service.category}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="#contact">
              Parlons de ce besoin
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Card>
        ))}
      </div>
    </section>
  )
}
export function Proofs() {
  return (
    <section id="demonstrations" className="container section proof-section">
      <SectionHeading description="Un site qui présente votre univers. Une application qui simplifie votre quotidien. Voici deux concepts de démonstration.">
        Du concret.
        <br />
        <Accent>Pour vous projeter.</Accent>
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
            <ApplicationPreview />
          </div>
          <figcaption>
            <strong>Vos projets, au même endroit.</strong>
            <span>Application métier · Données fictives</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
export function Process({ christmas = false }: { christmas?: boolean }) {
  const items = christmas ? christmasProcess : process
  return (
    <section id={christmas ? undefined : 'agence'} className="soft-section">
      <div className="container section">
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
      <h2>
        Des questions ?<br />
        Des réponses claires.
      </h2>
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
