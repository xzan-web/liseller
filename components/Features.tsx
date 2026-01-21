import CTAButton from './CTAButton'
import { HelpCircle } from 'lucide-react'

export default function Features() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-text-primary">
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
        <h3 className="text-center text-xl md:text-2xl font-semibold text-text-primary mb-12">
          The result? <span className="text-accent">Increased profile views, more followers, and valuable new connections.</span>
        </h3>

        {/* Two-column LinkedIn Analytics Style Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          {/* Profile Views Card - LinkedIn Style */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4 group relative">
                <h4 className="text-lg font-semibold text-gray-900">
                  Skyrocket Your LinkedIn Profile Views
                </h4>
                <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                <div className="absolute left-0 top-full mt-2 w-64 p-3 bg-white rounded-lg shadow-xl border border-gray-200 text-sm text-gray-600 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                  <p className="font-medium text-gray-900 mb-1">Profile Views</p>
                  <p>The number of times your profile was viewed. This shows the growth in visibility since using LiSeller.</p>
                </div>
              </div>
              {/* Stats row */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl font-bold text-gray-900">590</span>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900 leading-[1]">Profile</span>
                  <span className="text-sm font-bold text-gray-900 leading-[1]">views</span>
                </div>
                <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  ↑ 294.7% past 7 days
                </span>
              </div>
              
              {/* LinkedIn-style line chart - Cumulative Profile Views: 40, 95, 160, 230, 325, 445, 590 */}
              <div className="flex">
                {/* Y-axis */}
                <div className="flex flex-col justify-between h-32 pr-2 text-right min-w-[28px]">
                  <span className="text-xs text-gray-400">600</span>
                  <span className="text-xs text-gray-400">450</span>
                  <span className="text-xs text-gray-400">300</span>
                  <span className="text-xs text-gray-400">150</span>
                  <span className="text-xs text-gray-400">0</span>
                </div>
                
                {/* Chart */}
                <div className="flex-1">
                  <div className="h-32 relative border-l border-b border-gray-200">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {/* Grid lines */}
                      <line x1="0" y1="25" x2="100" y2="25" stroke="#E5E7EB" strokeWidth="0.5" strokeDasharray="2" />
                      <line x1="0" y1="50" x2="100" y2="50" stroke="#E5E7EB" strokeWidth="0.5" strokeDasharray="2" />
                      <line x1="0" y1="75" x2="100" y2="75" stroke="#E5E7EB" strokeWidth="0.5" strokeDasharray="2" />
                      
                      {/* Area fill - cumulative: 40, 95, 160, 230, 325, 445, 590 as % of 600 */}
                      <path 
                        d="M0,93.3 L16.67,84.2 L33.33,73.3 L50,61.7 L66.67,45.8 L83.33,25.8 L100,1.7 L100,100 L0,100 Z" 
                        fill="rgba(10, 102, 194, 0.1)"
                      />
                      
                      {/* Line */}
                      <path 
                        d="M0,93.3 L16.67,84.2 L33.33,73.3 L50,61.7 L66.67,45.8 L83.33,25.8 L100,1.7" 
                        fill="none"
                        stroke="#0A66C2"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                  <div className="flex justify-between mt-2">
                    {['Jan 13', 'Jan 14', 'Jan 15', 'Jan 16', 'Jan 17', 'Jan 18', 'Jan 19'].map((date, i) => (
                      <span key={i} className="text-xs text-gray-500">{date}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Impressions Card - LinkedIn Style */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4 group relative">
                <h4 className="text-lg font-semibold text-gray-900">
                  Boost Your Posts Impressions
                </h4>
                <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                <div className="absolute left-0 top-full mt-2 w-64 p-3 bg-white rounded-lg shadow-xl border border-gray-200 text-sm text-gray-600 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                  <p className="font-medium text-gray-900 mb-1">Content Performance — Impressions</p>
                  <p>The number of times your posts were displayed on screen. The graph shows the change in impressions on each day.</p>
                </div>
              </div>
              {/* Stats row */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl font-bold text-gray-900">371</span>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900 leading-[1]">Post</span>
                  <span className="text-sm font-bold text-gray-900 leading-[1]">impressions</span>
                </div>
                <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  ↑ 666.7% past 7 days
                </span>
              </div>
              
              {/* LinkedIn-style line chart - Cumulative Impressions: 15, 37, 67, 105, 161, 246, 371 */}
              <div className="flex">
                {/* Y-axis */}
                <div className="flex flex-col justify-between h-32 pr-2 text-right min-w-[28px]">
                  <span className="text-xs text-gray-400">400</span>
                  <span className="text-xs text-gray-400">300</span>
                  <span className="text-xs text-gray-400">200</span>
                  <span className="text-xs text-gray-400">100</span>
                  <span className="text-xs text-gray-400">0</span>
                </div>
                
                {/* Chart */}
                <div className="flex-1">
                  <div className="h-32 relative border-l border-b border-gray-200">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {/* Grid lines */}
                      <line x1="0" y1="25" x2="100" y2="25" stroke="#E5E7EB" strokeWidth="0.5" strokeDasharray="2" />
                      <line x1="0" y1="50" x2="100" y2="50" stroke="#E5E7EB" strokeWidth="0.5" strokeDasharray="2" />
                      <line x1="0" y1="75" x2="100" y2="75" stroke="#E5E7EB" strokeWidth="0.5" strokeDasharray="2" />
                      
                      {/* Area fill - cumulative: 15, 37, 67, 105, 161, 246, 371 as % of 400 */}
                      <path 
                        d="M0,96.3 L16.67,90.8 L33.33,83.3 L50,73.8 L66.67,59.8 L83.33,38.5 L100,7.3 L100,100 L0,100 Z" 
                        fill="rgba(10, 102, 194, 0.1)"
                      />
                      
                      {/* Line */}
                      <path 
                        d="M0,96.3 L16.67,90.8 L33.33,83.3 L50,73.8 L66.67,59.8 L83.33,38.5 L100,7.3" 
                        fill="none"
                        stroke="#0A66C2"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                  
                  {/* Date labels */}
                  <div className="flex justify-between mt-2">
                    {['Jan 13', 'Jan 14', 'Jan 15', 'Jan 16', 'Jan 17', 'Jan 18', 'Jan 19'].map((date, i) => (
                      <span key={i} className="text-xs text-gray-500">{date}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <CTAButton href="#start-free-trial" size="large">
            Start Free Trial
          </CTAButton>
          <p className="text-text-secondary text-sm mt-3">
            7 days free · Cancel anytime · 5 min setup
          </p>
        </div>
      </div>
    </section>
  )
}
