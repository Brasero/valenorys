import type { SVGProps } from 'react'
import { cn } from '~/lib/utils'

export function AllianceMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={cn('alliance-mark', className)}
      {...props}
    >
      <path d="M9 35 L35 9 L64 38 L48 54 L35 41 L25 51 Z" fill="currentColor" />
      <path d="M91 65 L65 91 L36 62 L52 46 L65 59 L75 49 Z" fill="var(--primary)" />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <a href="/" aria-label="Valenorys, accueil" className={cn('brand', className)}>
      <AllianceMark />
      <span>
        valenorys<span className="brand-dot">.</span>
      </span>
    </a>
  )
}

export function AllianceUnderline() {
  return (
    <svg
      className="alliance-stroke"
      viewBox="0 0 240 16"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M2 11h77l8-7 13 10 13-10 8 7h117" />
    </svg>
  )
}
