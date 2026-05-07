import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  children: ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-surface hover:bg-primary-dark disabled:bg-neutral-200 disabled:text-neutral-700',
  secondary:
    'bg-surface text-primary border border-primary hover:bg-primary-light disabled:bg-neutral-200 disabled:text-neutral-700 disabled:border-neutral-200',
  ghost:
    'bg-transparent text-primary hover:bg-primary-light disabled:text-neutral-700',
  danger:
    'bg-error text-surface hover:bg-red-700 disabled:bg-neutral-200 disabled:text-neutral-700',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-label-md h-9',
  md: 'px-6 py-3 text-label-lg h-12',
  lg: 'px-8 py-3.5 text-label-lg h-14',
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center rounded-md font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}
