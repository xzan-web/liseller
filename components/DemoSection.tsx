'use client'

import { useState } from 'react'
import CTAButton from './CTAButton'

const tabs = [
  { id: 'short-video', label: 'Watch Short Video (1 min)' },
  { id: 'webinar', label: 'Watch Webinar (27 min)' },
  { id: 'interactive-demo', label: 'Try the Interactive Demo' },
]

export default function DemoSection() {
  const [activeTab, setActiveTab] = useState('short-video')

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
            Turn your LinkedIn into growth machine.{' '}
            <span className="text-accent">See it in action.</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 md:px-6 md:py-3 rounded-xl text-sm md:text-base font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-accent text-background'
                  : 'bg-surface border border-border text-text-secondary hover:text-text-primary hover:border-accent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bento-card !p-0 overflow-hidden max-w-4xl mx-auto">
          {activeTab === 'short-video' && (
            <div className="aspect-video">
              <iframe
                src="https://www.youtube.com/embed/oARPcyuCL_I?si=-BnBsEgqcDDrL7xG"
                title="LiSeller Demo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}

          {activeTab === 'webinar' && (
            <div className="aspect-video bg-background flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎬</span>
                </div>
                <p className="text-text-primary font-medium mb-2">27 Minute Webinar</p>
                <p className="text-text-secondary text-sm mb-4">
                  Deep dive into LiSeller features and strategies
                </p>
                <CTAButton href="#" variant="secondary">
                  Watch Webinar
                </CTAButton>
              </div>
            </div>
          )}

          {activeTab === 'interactive-demo' && (
            <div className="aspect-video bg-background flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🖱️</span>
                </div>
                <p className="text-text-primary font-medium mb-2">Interactive Demo</p>
                <p className="text-text-secondary text-sm mb-4">
                  Try LiSeller campaign setup yourself
                </p>
                <CTAButton href="#" variant="secondary">
                  Launch Demo
                </CTAButton>
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center mt-8 md:mt-12">
          <CTAButton href="#start-free-trial" size="large">
            Start Free Trial →
          </CTAButton>
        </div>
      </div>
    </section>
  )
}
