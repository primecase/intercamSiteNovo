import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Props = { to: string; external?: boolean; className?: string; children: ReactNode; onClick?: () => void }

// Link interno (SPA) ou externo (nova aba), conforme o destino.
export default function SmartLink({ to, external, className, children, onClick }: Props) {
  if (external || /^(https?:|mailto:|tel:)/.test(to)) {
    const isWeb = /^https?:/.test(to) || to.startsWith('/docs/')
    return (
      <a
        href={to}
        className={className}
        onClick={onClick}
        {...(isWeb ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
