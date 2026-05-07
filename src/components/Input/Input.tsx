import type { InputHTMLAttributes } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  helperText?: string
  error?: string
}

export function Input({ label, helperText, error, id, required, className = '', ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label htmlFor={inputId} className="text-label-md text-neutral-900">
        {label}
        {required && <span className="text-error ml-0.5" aria-hidden="true">*</span>}
      </label>
      <input
        id={inputId}
        required={required}
        aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
        aria-invalid={error ? 'true' : undefined}
        className={[
          'h-12 w-full rounded-md border px-4 text-body-md text-neutral-900',
          'placeholder:text-neutral-500 outline-none transition-colors',
          'focus:border-primary focus:ring-2 focus:ring-primary-light',
          'disabled:bg-neutral-200 disabled:text-neutral-500 disabled:cursor-not-allowed',
          error
            ? 'border-error bg-error-light'
            : 'border-neutral-300 bg-surface hover:border-neutral-500',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="text-caption text-error">
          {error}
        </p>
      )}
      {!error && helperText && (
        <p id={`${inputId}-helper`} className="text-caption text-neutral-500">
          {helperText}
        </p>
      )}
    </div>
  )
}
