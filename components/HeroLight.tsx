import CTAButton from './CTAButton'
import HeroAnimation from './HeroAnimation'
import { ShieldCheck } from 'lucide-react'

export default function HeroLight() {
  return (
    <section className="relative py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="w-full md:w-1/2 space-y-6 md:space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10">
              <ShieldCheck className="w-4 h-4 text-accent" />
              <span className="text-accent text-sm font-medium">Official LinkedIn API — 100% Safe</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-bold leading-tight text-gray-900">
              Scale Your LinkedIn Outreach —{' '}
              <span className="text-accent">
                Get 500 Qualified Prospects for $47
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-text-secondary text-lg md:text-xl max-w-xl">
              Get <strong className="text-text-primary">500+ Qualified Leads</strong> and{' '}
              <strong className="text-text-primary">1,500 New Followers</strong> in 90 Days – On Autopilot.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <CTAButton href="#start-free-trial" size="large">
                Start Free Trial →
              </CTAButton>
              <CTAButton href="#how-it-works" variant="secondary" size="large">
                View Demo
              </CTAButton>
            </div>

            {/* Micro-copy */}
            <p className="text-sm text-text-secondary">
              7 days free · Cancel anytime · 5 min setup
            </p>
          </div>

          {/* Right side - Animation */}
          <div className="w-full md:w-1/2">
            <HeroAnimation />
          </div>
        </div>
      </div>
    </section>
  )
}
