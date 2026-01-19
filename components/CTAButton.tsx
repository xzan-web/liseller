'use client'

import { clsx } from 'clsx'

interface CTAButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  size?: 'default' | 'large'
  href?: string
  onClick?: () => void
  className?: string
  fullWidth?: boolean
}

export default function CTAButton({
  children,
  variant = 'primary',
  size = 'default',
  href,
  onClick,
  className,
  fullWidth = false,
}: CTAButtonProps) {
  const baseClasses = clsx(
    'font-medium transition-all duration-200 rounded-xl inline-flex items-center justify-center gap-2',
    {
      'btn-primary': variant === 'primary',
      'btn-secondary': variant === 'secondary',
      'px-6 py-3 text-base': size === 'default',
      'px-8 py-4 text-lg': size === 'large',
      'w-full': fullWidth,
    },
    className
  )

  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {children}
    </button>
  )
}
