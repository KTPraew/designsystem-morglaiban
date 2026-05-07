import type { ReactNode } from 'react'

type ChipVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error'

export interface ChipProps {
  variant?: ChipVariant
  children: ReactNode
  className?: string
}

const variantClasses: Record<ChipVariant, string> = {
  default: 'bg-neutral-200 text-neutral-700',
  primary: 'bg-primary-light text-primary',
  secondary: 'bg-secondary-light text-secondary-dark',
  success: 'bg-success-light text-success',
  warning: 'bg-warning-light text-warning',
  error: 'bg-error-light text-error',
}

export function Chip({ variant = 'default', children, className = '' }: ChipProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-3 py-1 text-label-sm font-medium',
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  )
}
