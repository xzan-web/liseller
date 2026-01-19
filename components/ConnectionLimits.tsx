import Image from 'next/image'

export default function ConnectionLimits() {
  return (
    <section className="py-16 md:py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Forget About LinkedIn Connection Request Limits
          </h2>
          <p className="text-xl md:text-2xl">
            LinkedIn allows you to send only{' '}
            <span className="text-text-secondary font-semibold">200 connections per week</span>.
          </p>
          <p className="text-xl md:text-2xl mt-2">
            Commenting with LiSellerAI gives you up to{' '}
            <span className="text-accent font-bold">3,500 comments per week</span>{' '}
            because we use an official LinkedIn API.
          </p>
        </div>

        {/* Illustration */}
        <div className="max-w-2xl mx-auto">
          <div className="bento-card !p-4 md:!p-8">
            <div className="relative aspect-[16/9] rounded-xl overflow-hidden">
              <Image
                src="/images/connection-limits.png"
                alt="LiSeller bypasses LinkedIn connection limits"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Comparison badges */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 mt-8">
          <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-surface border border-border">
            <span className="text-2xl">🚫</span>
            <div>
              <p className="text-text-secondary text-sm">LinkedIn Limit</p>
              <p className="font-display text-xl font-bold">200/week</p>
            </div>
          </div>
          <span className="text-text-secondary text-2xl">→</span>
          <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-accent/10 border border-accent">
            <span className="text-2xl">✅</span>
            <div>
              <p className="text-accent text-sm">With LiSeller</p>
              <p className="font-display text-xl font-bold text-accent">3,500/week</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
