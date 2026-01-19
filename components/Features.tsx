import CTAButton from './CTAButton'

export default function Features() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            AI agent that operates 24/7{' '}
            <br className="hidden sm:block" />
            to enhance your LinkedIn organic growth.
          </h2>
          <p className="text-text-secondary text-lg">
            An AI agent that monitors LinkedIn feed, identifies the most relevant posts, 
            analyzes their content, and crafts meaningful comments. Refine them before 
            posting or enable auto-commenting for seamless engagement.
          </p>
        </div>

        {/* Result statement */}
        <p className="text-center text-xl md:text-2xl font-semibold text-text-primary mb-12">
          The result? <span className="text-accent">Increased profile views, more followers, and valuable new connections.</span>
        </p>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
          {/* Profile Views Card - Large */}
          <div className="bento-card md:col-span-2 lg:col-span-2">
            <h3 className="font-display text-xl md:text-2xl font-bold mb-4">
              Skyrocket Your LinkedIn Profile Views
            </h3>
            <div className="bg-background rounded-xl p-4 md:p-6">
              {/* Chart placeholder */}
              <div className="flex items-end justify-between h-40 md:h-48 gap-2">
                {[20, 35, 45, 30, 55, 80, 100].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-accent/20 rounded-t transition-all hover:bg-accent/40"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between mt-4">
                <div>
                  <p className="font-display text-3xl md:text-4xl font-bold text-accent">590</p>
                  <p className="text-text-secondary text-sm">profile views in the last 7 days</p>
                </div>
                <span className="text-accent font-semibold">+294.7% since last week</span>
              </div>
            </div>
          </div>

          {/* Unified Inbox Card */}
          <div className="bento-card row-span-2 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4">
              <span className="text-2xl">📥</span>
            </div>
            <h3 className="font-display text-xl md:text-2xl font-bold mb-2">
              Unified Inbox
            </h3>
            <p className="text-text-secondary mb-4 flex-1">
              Every comment you post can generate replies. Unified Inbox collects 
              all conversations in one place, so you never miss an opportunity.
            </p>
            <div className="bg-background rounded-xl p-4 space-y-3">
              {[
                { name: 'Sarah M.', message: 'Great insight! Let\'s connect...', time: '2m' },
                { name: 'John D.', message: 'Exactly what I needed!', time: '5m' },
                { name: 'Lisa K.', message: 'Can you share more about...', time: '12m' },
              ].map((msg) => (
                <div key={msg.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface transition-colors">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-sm">
                    {msg.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-text-primary text-sm font-medium truncate">{msg.name}</p>
                    <p className="text-text-secondary text-xs truncate">{msg.message}</p>
                  </div>
                  <span className="text-text-secondary text-xs">{msg.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Impressions Card */}
          <div className="bento-card">
            <h3 className="font-display text-xl font-bold mb-4">
              Boost Your Posts Impressions
            </h3>
            <div className="flex items-center gap-4 mb-2">
              <p className="font-display text-3xl font-bold text-accent">371</p>
              <span className="text-accent font-semibold text-sm">+666.7%</span>
            </div>
            <p className="text-text-secondary text-sm">Impressions in past 7 days</p>
          </div>

          {/* 24/7 Badge Card */}
          <div className="bento-card flex flex-col items-center justify-center text-center py-8">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4">
              <span className="text-3xl">⚡</span>
            </div>
            <p className="font-display text-2xl font-bold">24/7</p>
            <p className="text-text-secondary">Always Active</p>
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
