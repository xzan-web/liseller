import Image from 'next/image'
import CTAButton from './CTAButton'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center py-12 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="space-y-6 md:space-y-8">
            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-slide-up">
              Scale Your LinkedIn Outreach —{' '}
              <span className="text-accent">
                Get 500 Qualified Prospects for $47
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-text-secondary text-lg md:text-xl max-w-xl animate-slide-up delay-100">
              <strong className="text-text-primary">Explode your activity feed</strong> with likes, 
              responses, and connection requests.{' '}
              <strong className="text-text-primary">Make your profile stand out in one hour with AI.</strong>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-200">
              <CTAButton href="#start-free-trial" size="large">
                Start Free Trial →
              </CTAButton>
              <CTAButton href="#how-it-works" variant="secondary" size="large">
                View Demo
              </CTAButton>
            </div>

            {/* Micro-copy */}
            <p className="text-text-secondary text-sm animate-slide-up delay-300">
              7 days free · Cancel anytime · 5 min setup
            </p>
          </div>

          {/* Right side - Image */}
          <div className="relative animate-slide-in-right delay-300">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-accent/20 blur-3xl rounded-3xl" />
              
              {/* Main image card */}
              <div className="relative bento-card !p-0 overflow-hidden">
                <Image
                  src="/images/hero-frame.webp"
                  alt="LiSeller Dashboard showing LinkedIn engagement"
                  width={600}
                  height={450}
                  className="w-full h-auto"
                  priority
                />
              </div>

              {/* Floating notification */}
              <div className="absolute -bottom-4 -left-4 sm:-left-8 bento-card !p-3 !rounded-xl shadow-xl animate-float" style={{ animationDuration: '6s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-accent">✓</span>
                  </div>
                  <div>
                    <p className="text-text-primary text-sm font-medium">Comment posted!</p>
                    <p className="text-text-secondary text-xs">2 replies received</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
