import Image from 'next/image'

export default function ConnectionLimits() {
  return (
    <section className="py-16 md:py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-text-primary">
            Forget About LinkedIn Connection Request Limits
          </h2>
        </div>

        {/* Two Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {/* LinkedIn Limit Card */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="mb-4">
              <h3 className="font-display text-lg font-bold text-gray-900">LinkedIn Limit</h3>
            </div>
            <p className="text-gray-600 mb-4">
              LinkedIn allows you to send only
            </p>
            <p className="text-4xl font-bold text-red-400">200</p>
            <p className="text-red-400">connections per week</p>
          </div>

          {/* LiSeller Card */}
          <div className="bg-accent/5 rounded-xl p-6 border border-accent/30 shadow-sm">
            <div className="mb-4">
              <h3 className="font-display text-lg font-bold text-accent">With LiSeller</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Commenting with LiSellerAI gives you up to
            </p>
            <p className="text-4xl font-bold text-accent">3,500</p>
            <p className="text-accent">comments per week</p>
          </div>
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

      </div>
    </section>
  )
}
