import { Search, MessageSquare } from 'lucide-react'

export default function SafetySection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-text-primary">
            Is it safe? <span className="text-accent">Absolutely.</span>
          </h2>
          <p className="text-text-secondary text-lg mb-8">
            LiSeller has two parts:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {/* Posts Monitoring */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Search className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold mb-2 text-gray-900">
                    Posts Monitoring Engine
                  </h3>
                  <p className="text-gray-600">
                    We don&apos;t use your account for monitoring, unlike competitors, 
                    making it completely safe.
                  </p>
                </div>
              </div>
            </div>

            {/* Commenting Engine */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold mb-2 text-gray-900">
                    Commenting Engine
                  </h3>
                  <p className="text-gray-600">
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

        </div>
      </div>
    </section>
  )
}
