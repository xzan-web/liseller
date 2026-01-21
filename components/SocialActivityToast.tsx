'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function SocialActivityToast() {
  const [isVisible, setIsVisible] = useState(false)
  const [signupCount] = useState(Math.floor(Math.random() * 10) + 12) // 12-21

  useEffect(() => {
    // Show toast after 5 seconds
    const showTimer = setTimeout(() => {
      setIsVisible(true)
    }, 5000)

    // Hide toast after 10 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false)
    }, 15000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 left-4 z-50 animate-slide-up">
      <div className="bento-card !p-4 flex items-center gap-3 shadow-xl max-w-xs">
        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
          <span className="text-accent text-lg">👋</span>
        </div>
        <div>
          <p className="text-text-primary text-sm font-medium">
            {signupCount} people signed up today
          </p>
          <p className="text-text-secondary text-xs">
            Join 500+ LinkedIn professionals
          </p>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="ml-2 text-text-secondary hover:text-text-primary transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
