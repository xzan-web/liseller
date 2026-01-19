'use client'

import { useState } from 'react'
import Image from 'next/image'

const examples = [
  {
    id: 1,
    images: ['/images/example-1a.png', '/images/example-1b.png'],
  },
  {
    id: 2,
    images: ['/images/example-2a.png', '/images/example-2b.png'],
  },
  {
    id: 3,
    images: ['/images/example-3a.png', '/images/example-3b.png'],
  },
]

export default function CommentsExamples() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? examples.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === examples.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="py-16 md:py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Comments Examples
          </h2>
          <p className="text-accent font-semibold text-lg">
            Trigger Responses
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {examples[currentIndex].images.map((img, i) => (
              <div key={i} className="bento-card !p-2 md:!p-4">
                <div className="relative aspect-square rounded-lg overflow-hidden bg-background">
                  <Image
                    src={img}
                    alt={`Comment example ${currentIndex + 1}-${i + 1}`}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-10 h-10 md:w-12 md:h-12 rounded-full bg-surface border border-border flex items-center justify-center text-text-primary hover:border-accent hover:text-accent transition-colors"
            aria-label="Previous example"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-10 h-10 md:w-12 md:h-12 rounded-full bg-surface border border-border flex items-center justify-center text-text-primary hover:border-accent hover:text-accent transition-colors"
            aria-label="Next example"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {examples.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-colors ${
                i === currentIndex ? 'bg-accent' : 'bg-border hover:bg-text-secondary'
              }`}
              aria-label={`Go to example ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
