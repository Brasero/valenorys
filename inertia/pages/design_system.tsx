import { useCssTokens } from '~/hooks/use_css_tokens'
import { Head } from '@inertiajs/react'
import { CheckCircle2, ArrowUpRight } from 'lucide-react'
import MarketingLayout from '~/layouts/marketing'
import { AllianceMark, Wordmark } from '~/components/brand/alliance'
import { ActionLink, BrandTag, SectionLabel } from '~/components/brand/primitives'
import { Button } from '~/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '~/components/ui/card'
import { Badge } from '~/components/ui/badge'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import { Textarea } from '~/components/ui/textarea'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '~/components/ui/tabs'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '~/components/ui/accordion'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from '~/components/ui/sheet'
import { Alert, AlertTitle, AlertDescription } from '~/components/ui/alert'
import { Separator } from '~/components/ui/separator'
import { contrastRatio } from '~/lib/contrast'

const tokens = [
  ['background', 'Fond papier'],
  ['foreground', 'Texte principal'],
  ['primary', 'Terracotta d’action'],
  ['secondary', 'Crème de marque'],
  ['muted', 'Surface légère'],
  ['muted-foreground', 'Texte secondaire'],
  ['input', 'Limite de contrôle'],
  ['destructive', 'Erreur explicite'],
] as const
const pairs = [
  ['foreground', 'background'],
  ['muted-foreground', 'background'],
  ['primary', 'background'],
  ['primary-foreground', 'primary'],
  ['destructive', 'background'],
] as const

export default function DesignSystem() {
  const values = useCssTokens([...tokens.map((token) => token[0]), ...pairs.flat()])
  return (
    <MarketingLayout contact={false}>
      <Head title="Design system">
        <meta name="robots" content="noindex" />
      </Head>
      <div className="container design-catalog">
        <header>
          <BrandTag>Fondations & composants</BrandTag>
          <h1>Le système Valenorys.</h1>
          <p>
            Une bibliothèque réutilisable, construite avec shadcn/ui et les fondations de la marque.
            Cette page montre les composants réellement utilisés par les pages.
          </p>
          <nav aria-label="Sections du design system">
            <a href="#identity">Identité</a>
            <a href="#colors">Couleurs</a>
            <a href="#actions">Actions</a>
            <a href="#fields">Champs</a>
            <a href="#interactions">Interactions</a>
          </nav>
        </header>
        <section id="identity">
          <h2>Identité et typographie</h2>
          <div className="catalog-identity">
            <Wordmark />
            <AllianceMark />
            <BrandTag>Le partenaire digital de votre croissance.</BrandTag>
          </div>
          <p>
            Manrope compose les titres. Inter accompagne la lecture. Les polices sont hébergées dans
            l’application.
          </p>
          <div className="type-examples">
            <SectionLabel index="01">Un repère dans la page</SectionLabel>
            <h2>Une idée. Une alliance.</h2>
            <h3>Une présence qui vous ressemble.</h3>
            <p>
              Un texte courant à 16 px, avec une hauteur de ligne confortable et une longueur de
              lecture contenue.
            </p>
          </div>
        </section>
        <section id="colors">
          <h2>Couleurs sémantiques</h2>
          <p>
            Les valeurs affichées proviennent des variables CSS actives. Le terracotta historique
            décoratif n’est pas utilisé pour les petits textes sur crème.
          </p>
          <div className="color-grid">
            {tokens.map(([name, label]) => (
              <div key={name} className="color-token">
                <div className="color-swatch" style={{ backgroundColor: `var(--${name})` }} />
                <strong>{label}</strong>
                <code>--{name}</code>
                <span>{values[name] || 'Chargement…'}</span>
              </div>
            ))}
          </div>
          <h3>Contrastes des fondations</h3>
          <div className="contrast-table">
            {pairs.map(([foreground, background]) => (
              <div key={foreground + background}>
                <span>
                  {foreground} / {background}
                </span>
                <strong>
                  {values[foreground] && values[background]
                    ? `${contrastRatio(values[foreground], values[background]).toFixed(2)}:1`
                    : 'Mesure après chargement'}
                </strong>
              </div>
            ))}
          </div>
          <p className="fineprint">
            La mesure sRGB porte sur les couleurs opaques. Elle ne constitue pas un audit complet
            WCAG 2.2 AA.
          </p>
        </section>
        <section id="actions">
          <h2>Actions et hiérarchie</h2>
          <div className="component-row">
            <Button>Action principale</Button>
            <Button variant="outline">Action secondaire</Button>
            <Button variant="secondary">Action de soutien</Button>
            <Button variant="ghost">Action discrète</Button>
            <Button variant="destructive">Action destructive</Button>
            <Button disabled>Indisponible</Button>
          </div>
          <div className="component-row">
            <ActionLink href="/#contact">Action avec destination</ActionLink>
            <Badge>Badge</Badge>
            <Badge variant="secondary">Information</Badge>
            <Badge variant="outline">Contour</Badge>
          </div>
          <p>
            Une action principale par groupe. Les contours des actions secondaires restent
            perceptibles et le focus clavier est visible.
          </p>
        </section>
        <section id="fields">
          <h2>Champs et messages</h2>
          <p>Exemples de présentation uniquement, sans envoi de données.</p>
          <div className="catalog-fields">
            <div className="field">
              <Label htmlFor="example-name">Nom du contact</Label>
              <Input id="example-name" defaultValue="Camille Exemple" />
            </div>
            <div className="field">
              <Label htmlFor="example-invalid">Adresse e-mail</Label>
              <Input
                id="example-invalid"
                aria-invalid="true"
                aria-describedby="example-error"
                defaultValue="adresse incomplète"
              />
              <p id="example-error" className="field-error">
                Saisissez une adresse e-mail valide.
              </p>
            </div>
            <div className="field">
              <Label htmlFor="example-disabled">Champ indisponible</Label>
              <Input id="example-disabled" disabled defaultValue="Indisponible" />
            </div>
            <div className="field">
              <Label htmlFor="example-message">Votre projet</Label>
              <Textarea id="example-message" rows={3} />
            </div>
          </div>
          <Alert className="success-alert">
            <CheckCircle2 aria-hidden="true" />
            <AlertTitle>Demande enregistrée</AlertTitle>
            <AlertDescription>Le message confirme le résultat réel de l’action.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>Une correction est nécessaire</AlertTitle>
            <AlertDescription>
              L’erreur s’explique par un texte, avec une indication pour continuer.
            </AlertDescription>
          </Alert>
        </section>
        <section id="interactions">
          <h2>Composants interactifs</h2>
          <Tabs defaultValue="overview">
            <TabsList aria-label="Exemple d’onglets">
              <TabsTrigger value="overview">Vue d’ensemble</TabsTrigger>
              <TabsTrigger value="details">Détails</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              Les flèches du clavier permettent de passer d’un onglet à l’autre.
            </TabsContent>
            <TabsContent value="details">
              Le panneau est relié à l’onglet actif et peut être atteint au clavier.
            </TabsContent>
          </Tabs>
          <Separator />
          <Accordion type="single" collapsible>
            <AccordionItem value="reuse">
              <AccordionTrigger>Comment réutiliser les composants ?</AccordionTrigger>
              <AccordionContent>
                Importez les primitives depuis components/ui, puis assemblez les composants de
                marque dans votre page. Les couleurs proviennent des mêmes variables.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <div className="component-row">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">
                  Ouvrir un panneau
                  <ArrowUpRight aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Un panneau accessible</SheetTitle>
                  <SheetDescription>
                    Le focus reste dans le panneau, Échap le ferme et le bouton d’origine retrouve
                    le focus.
                  </SheetDescription>
                </SheetHeader>
                <div className="p-6">
                  <SheetClose asChild>
                    <Button>Fermer le panneau</Button>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </section>
        <section>
          <h2>Surfaces réutilisables</h2>
          <div className="catalog-cards">
            <Card>
              <CardHeader>
                <CardTitle>Un titre clair</CardTitle>
                <CardDescription>Une information secondaire lisible.</CardDescription>
              </CardHeader>
              <CardContent>Un composant de surface ne dicte pas le contenu métier.</CardContent>
            </Card>
            <Card className="shadow-none">
              <CardHeader>
                <CardTitle>Une variation sobre</CardTitle>
                <CardDescription>Les mêmes fondations.</CardDescription>
              </CardHeader>
              <CardContent>Les pages d’accueil et Noël utilisent la même bibliothèque.</CardContent>
            </Card>
          </div>
        </section>
      </div>
    </MarketingLayout>
  )
}
