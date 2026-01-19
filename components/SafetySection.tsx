export default function SafetySection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Is it safe?
          </h2>
          <p className="text-xl md:text-2xl text-accent font-semibold mb-8">
            Absolutely.
          </p>
          <p className="text-text-secondary text-lg mb-8">
            Liseller has two parts:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {/* Posts Monitoring */}
            <div className="bento-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">🔍</span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold mb-2">
                    1. Posts Monitoring Engine
                  </h3>
                  <p className="text-text-secondary">
                    We don&apos;t use your account for monitoring, unlike competitors, 
                    making it completely safe.
                  </p>
                </div>
              </div>
            </div>

            {/* Commenting Engine */}
            <div className="bento-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">💬</span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold mb-2">
                    2. Commenting Engine
                  </h3>
                  <p className="text-text-secondary">
                    We use the{' '}
                    <a 
                      href="https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/comments-api" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      official LinkedIn API
                    </a>
                    , ensuring no risks.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Trust badge */}
          <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
            <span className="text-accent">🛡️</span>
            <span className="text-accent text-sm font-medium">
              Official LinkedIn API Partner
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
