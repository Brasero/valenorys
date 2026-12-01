import type { ReactNode, ComponentProps } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '~/components/ui/button'
import { Badge } from '~/components/ui/badge'
import { AllianceMark } from './alliance'
import { cn } from '~/lib/utils'

export function ActionLink({
  children,
  className,
  href,
  variant = 'default',
  ...props
}: Omit<ComponentProps<'a'>, 'children'> & {
  children: ReactNode
  variant?: 'default' | 'outline' | 'secondary' | 'ghost'
}) {
  return (
    <Button asChild variant={variant} size="lg" className={cn('action-link', className)}>
      <a href={href} {...props}>
        {children}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  )
}
export function BrandTag({ children }: { children: ReactNode }) {
  return (
    <Badge variant="outline" className="brand-tag">
      <AllianceMark />
      {children}
    </Badge>
  )
}
export function SectionHeading({
  children,
  description,
  className,
}: {
  children: ReactNode
  description?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('section-heading', className)}>
      <h2>{children}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}
export function Accent({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('accent', className)}>{children}</span>
}
export function SectionLabel({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className="section-label">
      {index && <span>{index} /</span>}
      {children}
    </p>
  )
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(cents / 100)
}
