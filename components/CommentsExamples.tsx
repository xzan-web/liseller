'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// All images in a flat array
const allImages = [
  '/horiz com/2026-01-20 09.24.10_v2.jpg',
  '/horiz com/2026-01-20 09.24.49_v2.jpg',
  '/horiz com/2026-01-20 09.24.54_v2.jpg',
  '/horiz com/2026-01-20 09.25.00_v2.jpg',
  '/horiz com/2026-01-20 09.25.05_v2.jpg',
  '/horiz com/2026-01-20 09.25.10_v2.jpg',
  '/horiz com/2026-01-20 09.25.14_v2.jpg',
  '/horiz com/2026-01-20 09.25.20_v2.jpg',
  '/horiz com/2026-01-20 09.25.25_v2.jpg',
  '/horiz com/2026-01-20 09.25.29_v2.jpg',
  '/horiz com/2026-01-20 09.25.33_v2.jpg',
  '/horiz com/2026-01-20 09.25.36_v2.jpg',
  '/horiz com/2026-01-20 09.25.55_v2.jpg',
  '/horiz com/2026-01-20 09.26.11_v2.jpg',
  '/horiz com/2026-01-20 09.26.20_v2.jpg',
  '/horiz com/2026-01-20 09.26.34_v2.jpg',
]

export default function CommentsExamples() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))
  }

  // Get current image for mobile (1 image) and desktop pair (2 images)
  const currentImage = allImages[currentIndex]
  const nextImage = allImages[(currentIndex + 1) % allImages.length]

  return (
    <section id="comments-examples" className="py-16 md:py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-text-primary">
            Comments Examples
          </h2>
          <p className="text-accent font-semibold text-lg">
            Trigger Responses
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Mobile: Single image */}
          <div className="md:hidden">
            <div className="bento-card !p-2">
              <div className="relative aspect-square rounded-lg overflow-hidden bg-background">
                <Image
                  src={currentImage}
                  alt={`Comment example ${currentIndex + 1}`}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Desktop: Two images */}
          <div className="hidden md:grid md:grid-cols-2 gap-6">
            <div className="bento-card !p-4">
              <div className="relative aspect-square rounded-lg overflow-hidden bg-background">
                <Image
                  src={currentImage}
                  alt={`Comment example ${currentIndex + 1}`}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <div className="bento-card !p-4">
              <div className="relative aspect-square rounded-lg overflow-hidden bg-background">
                <Image
                  src={nextImage}
                  alt={`Comment example ${currentIndex + 2}`}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-12 w-10 h-10 md:w-12 md:h-12 rounded-full bg-surface border border-border flex items-center justify-center text-text-primary hover:border-accent hover:text-accent transition-colors"
            aria-label="Previous example"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-12 w-10 h-10 md:w-12 md:h-12 rounded-full bg-surface border border-border flex items-center justify-center text-text-primary hover:border-accent hover:text-accent transition-colors"
            aria-label="Next example"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-6 flex-wrap">
          {allImages.map((_, i) => (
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
