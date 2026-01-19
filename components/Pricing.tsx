import CTAButton from './CTAButton'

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
    href: '/start-trial?plan=small',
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
    href: '/start-trial?plan=medium',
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
    href: '/start-plan?plan=large',
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 id="start-free-trial" className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Grow Your LinkedIn on Autopilot
          </h2>
          <p className="text-xl text-text-secondary">
            Starting at Just <span className="text-accent font-bold">$47</span>!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bento-card flex flex-col ${
                plan.highlighted
                  ? 'border-accent ring-2 ring-accent/20'
                  : ''
              }`}
            >
              {/* Header */}
              <div className="text-center mb-6">
                <h3 className="font-display text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-text-secondary text-lg">$</span>
                  <span className="font-display text-5xl font-bold text-accent">
                    {plan.price}
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <span className="text-accent mt-0.5">✓</span>
                    <span className="text-text-secondary">{feature}</span>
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
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-text-secondary text-xs mb-2">Filter cost:</p>
                <div className="grid grid-cols-2 gap-1 text-xs text-text-secondary">
                  <span>Search: {plan.filterCosts.search}</span>
                  <span>AI Filter: {plan.filterCosts.aiFilter}</span>
                  <span>Profile: {plan.filterCosts.profileFilter}</span>
                  <span>AI Comment: {plan.filterCosts.aiComment}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-text-secondary text-sm mt-6">
          *based on your filters consumption and campaign set up
        </p>
      </div>
    </section>
  )
}
