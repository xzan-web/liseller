import CTAButton from './CTAButton'
import { Check, HelpCircle } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: 47,
    features: [
      'Up to 500 comments*',
      'Monitor posts by targeted keywords',
      'Track posts from selected profiles',
      'Create up to 5 campaigns',
      'Connect up to 1 LinkedIn account',
    ],
    filterCosts: {
      search: '$0.006',
      aiFilter: '$0.002',
      profileFilter: '$0.15',
      aiComment: '$0.021',
    },
    cta: 'Start Free Trial',
    href: 'https://www.liseller.com/start-trial-final-step?plan=small&utm_source=lp.li_green',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 197,
    features: [
      'Up to 2500 comments*',
      'Monitor posts by targeted keywords',
      'Track posts from selected profiles',
      'Create up to 20 campaigns',
      'Connect up to 3 LinkedIn accounts',
    ],
    filterCosts: {
      search: '$0.005',
      aiFilter: '$0.0014',
      profileFilter: '$0.013',
      aiComment: '$0.017',
    },
    cta: 'Start Free Trial',
    href: 'https://www.liseller.com/start-trial?plan=medium&utm_source=lp.li_green',
    highlighted: true,
  },
  {
    name: 'Scale',
    price: 497,
    features: [
      'Up to 8500 comments*',
      'Monitor posts by targeted keywords',
      'Track posts from selected profiles',
      'Create up to 50 campaigns',
      'Connect up to 10 LinkedIn accounts',
    ],
    filterCosts: {
      search: '$0.004',
      aiFilter: '$0.0011',
      profileFilter: '$0.01',
      aiComment: '$0.014',
    },
    cta: 'Start Plan Now',
    href: 'https://www.liseller.com/start-plan?plan=large&utm_source=lp.li_green',
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 id="start-free-trial" className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-text-primary">
            Grow Your LinkedIn on Autopilot
          </h2>
          <p className="text-xl text-text-secondary">
            Turn LinkedIn into a lead machine while you focus on your business.
          </p>
          <p className="text-accent text-sm mt-4 font-medium">
            7 days free · Cancel anytime · 5 min setup
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-xl border shadow-sm flex flex-col ${
                plan.highlighted
                  ? 'border-accent ring-2 ring-accent/20 p-8 scale-105 z-10'
                  : 'border-gray-200 p-6'
              }`}
            >
              {/* Header */}
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <h3 className="font-display text-xl font-bold text-gray-900">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className="px-2 py-0.5 bg-accent text-white text-xs font-semibold rounded-full">
                      Most Popular
                    </span>
                  )}
                </div>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-gray-500 text-lg">$</span>
                  <span className="font-display text-5xl font-bold text-accent">
                    {plan.price}
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <CTAButton
                href={plan.href}
                variant={plan.highlighted ? 'primary' : 'secondary'}
                fullWidth
              >
                {plan.cta}
              </CTAButton>

              {/* Filter costs */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-gray-500 text-xs mb-2">Filter cost:</p>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                  <span className="group relative flex items-center gap-1 cursor-help">
                    Search: {plan.filterCosts.search}
                    <HelpCircle className="w-3 h-3 text-gray-400" />
                    <span className="absolute bottom-full left-0 mb-1 w-48 p-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                      Find LinkedIn posts by keywords or from specific profiles.
                    </span>
                  </span>
                  <span className="group relative flex items-center gap-1 cursor-help">
                    AI Filter: {plan.filterCosts.aiFilter}
                    <HelpCircle className="w-3 h-3 text-gray-400" />
                    <span className="absolute bottom-full left-0 mb-1 w-48 p-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                      Smart semantic filtering of found posts (keeps only relevant ones).
                    </span>
                  </span>
                  <span className="group relative flex items-center gap-1 cursor-help">
                    Profile: {plan.filterCosts.profileFilter}
                    <HelpCircle className="w-3 h-3 text-gray-400" />
                    <span className="absolute bottom-full left-0 mb-1 w-48 p-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                      Filter post authors by profile criteria (country, role, status, etc.).
                    </span>
                  </span>
                  <span className="group relative flex items-center gap-1 cursor-help">
                    AI Comment: {plan.filterCosts.aiComment}
                    <HelpCircle className="w-3 h-3 text-gray-400" />
                    <span className="absolute bottom-full left-0 mb-1 w-48 p-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                      Generate a comment for the selected post using AI.
                    </span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-text-secondary text-xs mt-12">
          *based on your filters consumption and campaign set up
        </p>
      </div>
    </section>
  )
}
