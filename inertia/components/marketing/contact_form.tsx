import { useRef, useEffect, type RefObject } from 'react'
import { Form } from '@adonisjs/inertia/react'
import { usePage } from '@inertiajs/react'
import { ArrowUpRight, CheckCircle2, LoaderCircle } from 'lucide-react'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import { Textarea } from '~/components/ui/textarea'
import { Alert, AlertDescription, AlertTitle } from '~/components/ui/alert'
import { SectionLabel } from '~/components/brand/primitives'
import type { InquirySource } from '~/types/marketing'

function FocusErrors({
  errors,
  processing,
  container,
}: {
  errors: Record<string, string>
  processing: boolean
  container: RefObject<HTMLElement | null>
}) {
  useEffect(() => {
    if (!processing && Object.keys(errors).length) {
      container.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    }
  }, [errors, processing, container])
  return null
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p className="field-error" id={id}>
      {message}
    </p>
  ) : null
}
export function ContactForm({ source = 'home' }: { source?: InquirySource }) {
  const container = useRef<HTMLElement>(null)
  const page = usePage()
  const success = page.flash?.success
  const formError = page.props.errors.form
  const christmas = source === 'christmas'
  return (
    <section id="contact" className="contact-section" ref={container}>
      <div className="container contact-grid">
        <div>
          <SectionLabel>La suite commence ici</SectionLabel>
          <h2>
            {christmas ? (
              <>
                Votre site commence
                <br />
                par un échange.
              </>
            ) : (
              <>
                Et si on faisait
                <br />
                équipe ?
              </>
            )}
          </h2>
          <p>
            {christmas
              ? 'Demande sans engagement. Votre créneau sera confirmé après devis signé et versement de l’acompte.'
              : 'Parlez-nous de votre activité et de ce que vous souhaitez faire grandir. Le premier échange est sans engagement.'}
          </p>
          <p className="contact-signature">
            Le partenaire digital
            <br />
            de votre croissance.
          </p>
        </div>
        <Form route="inquiries.store" noValidate options={{ preserveScroll: true }} resetOnSuccess>
          {({ errors, processing }) => (
            <>
              <FocusErrors errors={errors} processing={processing} container={container} />
              <input type="hidden" name="source" value={source} />
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Votre site actuel</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              {success && (
                <Alert role="status" className="success-alert">
                  <CheckCircle2 aria-hidden="true" />
                  <AlertTitle>Demande enregistrée</AlertTitle>
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}
              {formError && (
                <Alert variant="destructive" role="alert">
                  <AlertTitle>Votre demande n’a pas été envoyée</AlertTitle>
                  <AlertDescription>{formError}</AlertDescription>
                </Alert>
              )}
              <fieldset disabled={processing} aria-busy={processing}>
                <legend className="sr-only">Vos coordonnées de contact</legend>
                <div className="fields">
                  <div className="field">
                    <Label htmlFor="company">
                      Votre entreprise <span>(obligatoire)</span>
                    </Label>
                    <Input
                      id="company"
                      name="company"
                      autoComplete="organization"
                      required
                      maxLength={120}
                      aria-invalid={!!errors.company}
                      aria-describedby={errors.company ? 'company-error' : undefined}
                    />
                    <FieldError id="company-error" message={errors.company} />
                  </div>
                  <div className="field">
                    <Label htmlFor="name">
                      Votre nom <span>(obligatoire)</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      autoComplete="name"
                      required
                      maxLength={120}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    <FieldError id="name-error" message={errors.name} />
                  </div>
                  <div className="field">
                    <Label htmlFor="email">
                      Votre e-mail <span>(obligatoire)</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    <FieldError id="email-error" message={errors.email} />
                  </div>
                  <div className="field">
                    <Label htmlFor="phone">
                      Téléphone <span>(facultatif)</span>
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    <FieldError id="phone-error" message={errors.phone} />
                  </div>
                </div>
                {!christmas && (
                  <div className="field message-field">
                    <Label htmlFor="message">
                      Votre projet <span>(facultatif)</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={3}
                      maxLength={2000}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    />
                    <FieldError id="message-error" message={errors.message} />
                  </div>
                )}
                <p className="form-info">Aucune commande ni aucun paiement à cette étape.</p>
                <Button type="submit" size="lg" className="submit-button" disabled={processing}>
                  {processing
                    ? 'Enregistrement…'
                    : christmas
                      ? 'Demander mon créneau'
                      : 'Demander un premier échange'}
                  {processing ? (
                    <LoaderCircle aria-hidden="true" className="animate-spin" />
                  ) : (
                    <ArrowUpRight aria-hidden="true" />
                  )}
                </Button>
                <p className="privacy-note">
                  Vos informations servent à traiter votre demande.{' '}
                  <a href="/confidentialite">Utilisation des données</a>.
                </p>
              </fieldset>
            </>
          )}
        </Form>
      </div>
    </section>
  )
}
