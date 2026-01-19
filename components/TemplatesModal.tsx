'use client'

import { useState, useEffect } from 'react'
import CTAButton from './CTAButton'

export default function TemplatesModal() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Exit intent detection
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !isOpen) {
        setIsOpen(true)
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    return () => document.removeEventListener('mouseleave', handleMouseLeave)
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="relative bento-card max-w-lg w-full animate-slide-up">
        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-text-secondary hover:text-text-primary transition-colors"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div className="text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
            Not Sure Where To Start?
          </h2>
          <p className="text-text-secondary mb-8">
            Explore our exclusive templates designed to jumpstart your professional journey. 
            Find the one that speaks to you and set your success in motion!
          </p>

          {/* Template previews */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-lg bg-surface border border-border"
                aria-hidden="true"
              />
            ))}
          </div>

          <CTAButton href="/linkedin-growth-strategies" fullWidth>
            View all templates
          </CTAButton>
        </div>
      </div>
    </div>
  )
}
