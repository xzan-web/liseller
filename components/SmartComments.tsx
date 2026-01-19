import Image from 'next/image'
import CTAButton from './CTAButton'

export default function SmartComments() {
  return (
    <section id="examples" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Your Comments Will Perform{' '}
            <span className="text-accent">10X Better</span>.
          </h2>
          <p className="text-text-secondary text-lg">
            Activate Smart Comments and Watch Your Account Grow.
          </p>
          <p className="text-text-secondary mt-2">
            Compare for yourself — Liseller comments on the left
          </p>
        </div>

        {/* Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          {/* LiSeller Comments */}
          <div className="bento-card border-accent/50">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl">🔥</span>
              <h3 className="font-display text-xl font-bold text-accent">
                LiSeller Smart Comments
              </h3>
            </div>
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-background">
              <Image
                src="/images/smart-comments-liseller.png"
                alt="LiSeller smart comments example"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Other Tools */}
          <div className="bento-card opacity-75">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl">😤</span>
              <h3 className="font-display text-xl font-bold text-text-secondary">
                Other Commenting Tools
              </h3>
            </div>
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-background">
              <Image
                src="/images/smart-comments-other.png"
                alt="Generic comments example"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <CTAButton href="#start-free-trial" size="large">
            Start Free Trial
          </CTAButton>
          <p className="text-text-secondary text-sm mt-3">
            7 days free · Cancel anytime · 2 min setup
          </p>
        </div>
      </div>
    </section>
  )
}
