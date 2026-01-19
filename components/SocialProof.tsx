export default function SocialProof() {
  const stats = [
    { value: '500+', label: 'Active Users' },
    { value: '1M+', label: 'Comments Generated' },
    { value: '3,500', label: 'Comments/Week' },
  ]

  const roles = ['SDRs', 'Founders', 'Agencies', 'Marketers', 'Coaches']

  return (
    <section className="py-12 md:py-16 border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Trusted by */}
          <p className="text-text-secondary text-sm uppercase tracking-wider">
            Trusted by 500+ LinkedIn professionals
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-accent">
                  {stat.value}
                </p>
                <p className="text-text-secondary text-xs sm:text-sm mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Role badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {roles.map((role) => (
              <span
                key={role}
                className="px-3 py-1.5 rounded-full bg-surface border border-border text-text-secondary text-xs md:text-sm"
              >
                {role}
              </span>
            ))}
          </div>

          {/* Logo placeholders */}
          <div className="flex items-center justify-center gap-8 md:gap-12 opacity-50">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-20 h-8 md:w-24 md:h-10 bg-surface rounded"
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
