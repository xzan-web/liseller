'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Check } from 'lucide-react'

const useCases = [
  {
    id: 'sales',
    tab: 'Sales Professionals',
    image: 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=400&h=300&fit=crop&crop=face',
    headline: 'Bypass LinkedIn\'s 200 connection limit',
    value: 'Get 3,500 touchpoints per week. Warm up cold prospects before outreach.',
    useCase: 'Monitor prospect activity, comment before sending connection request',
    result: 'Sales teams see 3x higher acceptance rates',
  },
  {
    id: 'founders',
    tab: 'Founders & CEOs',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=300&fit=crop',
    headline: 'Grow your LinkedIn on autopilot',
    value: 'Build thought leadership while running your business',
    useCase: 'Comment on industry influencers, stay visible without daily effort',
    result: 'Get 500 qualified prospects for $47/month',
  },
  {
    id: 'agencies',
    tab: 'Lead Gen Agencies',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
    headline: 'Scale across 10+ client accounts',
    value: 'Safe, API-based automation that delivers measurable results',
    useCase: 'Manage multiple campaigns per client, track performance',
    result: 'Agencies scale services without scaling headcount',
  },
  {
    id: 'marketers',
    tab: 'Marketing Professionals',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    headline: 'Amplify your content visibility',
    value: 'Turn strategic comments into lead generation touchpoints',
    useCase: 'Engage with industry conversations, Unified Inbox captures leads',
    result: 'Marketing teams see 5x more profile views',
  },
  {
    id: 'coaches',
    tab: 'Coaches & Consultants',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop',
    headline: 'Your voice, amplified by AI',
    value: 'Comments that sound like you, engaging your ideal audience while you sleep',
    useCase: 'Comment on potential client posts, never miss CRM milestones',
    result: 'Coaches book 2x more discovery calls',
  },
]

export default function UseCases() {
  const [activeTab, setActiveTab] = useState('sales')
  const activeCase = useCases.find((uc) => uc.id === activeTab)!

  return (
    <section id="use-cases" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 md:mb-12 text-text-primary">
          Use Cases
        </h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12">
          {useCases.map((uc) => (
            <button
              key={uc.id}
              onClick={() => setActiveTab(uc.id)}
              className={`px-3 py-2 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
                activeTab === uc.id
                  ? 'bg-accent text-background'
                  : 'bg-surface border border-border text-text-secondary hover:text-text-primary hover:border-accent'
              }`}
            >
              {uc.tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bento-card max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Image */}
            <div className="flex justify-center md:justify-start">
              <div className="w-full md:w-56 aspect-[4/3] rounded-2xl overflow-hidden relative">
                <Image
                  src={activeCase.image}
                  alt={activeCase.tab}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="md:col-span-2 space-y-4">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-text-primary">
                {activeCase.headline}
              </h3>
              <p className="text-gray-600 text-lg">
                {activeCase.value}
              </p>
              <div className="pt-4 border-t border-border">
                <p className="text-gray-600 text-sm mb-2">
                  <strong className="text-gray-900">Use case:</strong> {activeCase.useCase}
                </p>
                <p className="text-accent font-semibold flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  {activeCase.result}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
