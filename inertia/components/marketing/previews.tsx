import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs'
import { AllianceMark } from '~/components/brand/alliance'
import { cn } from '~/lib/utils'

function WindowBar({ label }: { label: string }) {
  return (
    <div className="windowbar">
      <span className="traffic" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{label}</span>
    </div>
  )
}
export function WebsitePreview() {
  return (
    <div
      className="screen screen-web"
      role="img"
      aria-label="Concept fictif de site d’architecture : des lieux, des liens, avec une photographie d’intérieur."
    >
      <WindowBar label="Exemple de site · concept fictif" />
      <div className="screen-nav">
        <strong>atelier / espace</strong>
        <span>Projets · À propos · Contact</span>
      </div>
      <div className="web-title">
        <h3>
          Des lieux.
          <br />
          Des <span>liens.</span>
        </h3>
        <p>
          Des espaces pensés
          <br />
          pour votre quotidien.
        </p>
      </div>
      <img
        className="web-photo"
        src="/images/architecture.png"
        alt=""
        loading="lazy"
        width="1536"
        height="1024"
      />
      <div className="screen-bottom">
        <span>Architecture & intérieur</span>
        <span>
          Parlons de votre espace <ArrowUpRight />
        </span>
      </div>
    </div>
  )
}
export function ShopPreview() {
  return (
    <div
      className="screen screen-shop"
      role="img"
      aria-label="Concept fictif de boutique de céramiques : un vase et un bol en terre cuite."
    >
      <WindowBar label="Exemple de boutique · concept fictif" />
      <div className="screen-nav">
        <strong>terre / atelier</strong>
        <span>Les pièces · L’atelier · Panier</span>
      </div>
      <div className="shop-content">
        <div>
          <h3>
            La terre.
            <br />
            Le geste.
            <br />
            <span>Votre intérieur.</span>
          </h3>
          <p>
            Une collection artisanale
            <br />à découvrir en ligne.
          </p>
          <span className="fake-button">
            Découvrir les pièces <ArrowUpRight />
          </span>
        </div>
        <img src="/images/ceramique.png" alt="" loading="lazy" width="1536" height="1024" />
      </div>
      <div className="screen-bottom">
        <span>Des pièces singulières.</span>
        <span>Un concept pour se projeter.</span>
      </div>
    </div>
  )
}
const tasks = [
  {
    status: 'À préparer',
    category: 'CONTENUS',
    title: 'Rassembler les photos',
    note: 'Un dossier partagé',
  },
  {
    status: 'En création',
    category: 'DESIGN',
    title: 'Explorer une direction',
    note: 'Échange avec l’équipe',
  },
  {
    status: 'À valider',
    category: 'PROJET',
    title: 'Choisir la prochaine étape',
    note: 'Votre regard compte',
  },
] as const
export function ApplicationPreview() {
  return (
    <div
      className="screen screen-app"
      role="img"
      aria-label="Concept fictif d’application de suivi de projet, avec trois tâches à préparer, en création et à valider. Les données sont fictives."
    >
      <WindowBar label="Exemple d’application · données fictives" />
      <div className="app-shell">
        <div className="app-sidebar">
          <strong>
            <AllianceMark />
            <span>cap.</span>
          </strong>
          <span className="active">Mes projets</span>
          <span>Documents</span>
          <span>Planning</span>
          <span>Réglages</span>
          <small>Espace de démonstration</small>
        </div>
        <div className="app-main">
          <div className="app-top">
            <span>Mon espace / Projets</span>
            <span>CE</span>
          </div>
          <h3>
            Tout votre projet.
            <br />
            <span>Au même endroit.</span>
          </h3>
          <div className="app-actions">
            <span>Tableau des tâches</span>
            <span>Nouveau projet +</span>
          </div>
          <div className="kanban">
            {tasks.map((task) => (
              <div key={task.status}>
                <h4>{task.status}</h4>
                <article>
                  <small>{task.category}</small>
                  <strong>{task.title}</strong>
                  <span>{task.note}</span>
                </article>
              </div>
            ))}
          </div>
          <p className="app-caption">
            Un exemple d’outil conçu autour d’un quotidien professionnel.
          </p>
        </div>
      </div>
    </div>
  )
}
export function ProjectExplorer() {
  const [value, setValue] = useState('app')
  const [interacted, setInteracted] = useState(false)
  return (
    <Tabs
      value={value}
      onValueChange={(next) => {
        setInteracted(next !== value)
        setValue(next)
      }}
      className="digital-stage"
    >
      <div className="stage-top">
        <div className="stage-title">
          <AllianceMark />
          <span>Des idées aux interfaces.</span>
          <span className="stage-signature">L’alliance, en action.</span>
        </div>
        <TabsList className="demo-tabs" aria-label="Explorer les concepts">
          <TabsTrigger value="web">Site web</TabsTrigger>
          <TabsTrigger value="shop">Boutique</TabsTrigger>
          <TabsTrigger value="app">Application</TabsTrigger>
        </TabsList>
      </div>
      <div className="stage-inner">
        <TabsContent value="web" className={cn('demo-panel', interacted && 'concept-enter')}>
          <WebsitePreview />
        </TabsContent>
        <TabsContent value="shop" className={cn('demo-panel', interacted && 'concept-enter')}>
          <ShopPreview />
        </TabsContent>
        <TabsContent
          value="app"
          className={cn('demo-panel demo-panel-app', interacted && 'concept-enter')}
        >
          <ApplicationPreview />
        </TabsContent>
      </div>
      <div className="stage-caption">
        <span>Concepts fictifs pour explorer les possibilités.</span>
        <span>Site · Boutique · Application</span>
      </div>
    </Tabs>
  )
}
export function PreviewDetails() {
  return (
    <div className="offer-details">
      <span>
        <Check aria-hidden="true" />À votre image
      </span>
      <span>
        <Check aria-hidden="true" />
        Adapté au mobile
      </span>
    </div>
  )
}
