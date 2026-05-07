import type { ReactNode } from 'react'

export interface CardProps {
  children: ReactNode
  interactive?: boolean
  accent?: boolean
  className?: string
  onClick?: () => void
}

export function Card({ children, interactive = false, accent = false, className = '', onClick }: CardProps) {
  const base = 'rounded-lg p-5 border transition-colors'
  const style = accent
    ? 'bg-secondary-light border-secondary-light'
    : 'bg-surface border-neutral-200'
  const hover = interactive
    ? 'cursor-pointer hover:border-primary hover:shadow-sm active:bg-primary-light'
    : ''

  return (
    <div
      className={[base, style, hover, className].filter(Boolean).join(' ')}
      onClick={onClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive && onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick() } : undefined
      }
    >
      {children}
    </div>
  )
}
