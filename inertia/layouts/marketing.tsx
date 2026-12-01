import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Menu } from 'lucide-react'
import { Wordmark } from '~/components/brand/alliance'
import { ActionLink, formatPrice } from '~/components/brand/primitives'
import { Button } from '~/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from '~/components/ui/sheet'
import { ContactForm } from '~/components/marketing/contact_form'
import type { Campaign, InquirySource } from '~/types/marketing'

export default function MarketingLayout({
  children,
  campaign,
  christmas = false,
  contact = true,
}: {
  children: ReactNode
  campaign?: Campaign
  christmas?: boolean
  contact?: boolean
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const source: InquirySource = christmas && campaign?.isOpen ? 'christmas' : 'home'
  const contactHref = contact ? '#contact' : '/#contact'
  const links = [
    { label: 'Nos solutions', href: '/#solutions' },
    { label: 'Les concepts', href: '/#demonstrations' },
    { label: 'Le studio', href: '/#agence' },
  ]
  return (
    <>
      <a className="skip-link" href="#main">
        Aller au contenu
      </a>
      {campaign?.isOpen && (
        <div className="promo">
          {christmas ? (
            <>
              <span>Offre de lancement · Noël 2026</span>
              <span>Jusqu’au {campaign.deadlineLabel}</span>
            </>
          ) : (
            <a href="/noel">
              <span>
                Offre de Noël · Votre site professionnel à {formatPrice(campaign.priceCents)}
              </span>
              <span>
                Découvrir l’offre
                <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          )}
        </div>
      )}
      <header className="container site-header">
        <Wordmark />
        {christmas ? (
          <a className="back-link" href="/">
            Découvrir l’agence
            <ArrowUpRight aria-hidden="true" />
          </a>
        ) : (
          <>
            <nav className="desktop-nav" aria-label="Navigation principale">
              {links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
              <ActionLink className="header-contact" href={contactHref}>
                Parlons de votre projet
              </ActionLink>
            </nav>
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="mobile-menu" aria-label="Ouvrir le menu">
                  Menu
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="mobile-sheet">
                <SheetHeader>
                  <SheetTitle>Valenorys</SheetTitle>
                  <SheetDescription>Le partenaire digital de votre croissance.</SheetDescription>
                </SheetHeader>
                <nav aria-label="Navigation mobile">
                  {links.map((link) => (
                    <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                      {link.label}
                    </a>
                  ))}
                  <ActionLink href={contactHref} onClick={() => setMenuOpen(false)}>
                    Parlons de votre projet
                  </ActionLink>
                </nav>
              </SheetContent>
            </Sheet>
          </>
        )}
      </header>
      <main id="main">
        {children}
        {contact && <ContactForm source={source} />}
      </main>
      <footer className="container site-footer">
        <div className="footer-top">
          <Wordmark />
          <p>
            Le partenaire digital
            <br />
            de votre croissance.
          </p>
          <a href="#main">
            Retour en haut
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="footer-bottom">
          <span>Valenorys · Agence digitale indépendante</span>
          <a href="/confidentialite">Utilisation des données</a>
        </div>
      </footer>
    </>
  )
}
