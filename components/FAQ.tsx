'use client'

import { useState } from 'react'

const faqItems = [
  {
    category: 'Getting Started',
    questions: [
      {
        q: 'What is LiSeller?',
        a: 'An AI agent that monitors LinkedIn feed, identifies relevant posts, and crafts meaningful comments to boost your organic growth.',
      },
      {
        q: 'How long does setup take?',
        a: 'Most users complete setup in under 5 minutes. Just connect your LinkedIn and configure your first campaign.',
      },
      {
        q: 'What happens after the 7-day trial?',
        a: 'Your subscription continues at your selected plan rate. Cancel anytime before the trial ends to avoid charges.',
      },
    ],
  },
  {
    category: 'Safety & Compliance',
    questions: [
      {
        q: 'Is it safe to use? Will LinkedIn ban my account?',
        a: 'Absolutely safe. We use the official LinkedIn API for commenting (not risky browser automation). We don\'t use your account for monitoring. This is the same API LinkedIn provides to enterprise partners.',
      },
      {
        q: 'Is this compliant with LinkedIn\'s Terms of Service?',
        a: 'Yes. Unlike screen-scraping tools, Liseller uses LinkedIn\'s official Marketing API. This is the same technology used by LinkedIn\'s own partners.',
      },
      {
        q: 'What we access (and why) — for basic functionality',
        a: 'Basic profile — to connect your account. Posting/commenting permissions — only to publish comments you approve (or auto-mode if enabled). Nothing else — we don\'t read your DMs. It\'s standard OAuth — you\'ll be redirected to LinkedIn to approve access. We never ask for your LinkedIn password.',
      },
    ],
  },
  {
    category: 'Comment Quality',
    questions: [
      {
        q: 'Will comments sound robotic or generic?',
        a: 'No. Our AI analyzes post context, your brand voice, and your target audience to craft comments that sound authentically human. Compare our Smart Comments to competitors — the difference is obvious.',
      },
      {
        q: 'Will people know the comments are automated?',
        a: 'Our AI generates unique, contextual comments that match your personal style. You can review and edit before posting, or trust the AI once you\'ve calibrated your brand voice.',
      },
      {
        q: 'Do I need to approve comments before posting?',
        a: 'You choose: review and refine comments before posting, or enable auto-commenting for hands-free engagement. Most users start with review mode, then switch to auto after seeing the quality.',
      },
    ],
  },
  {
    category: 'ROI & Results',
    questions: [
      {
        q: 'Does this actually work? What results can I expect?',
        a: 'Users typically see 3-5x increase in profile views and 2-3x more connection requests within the first month. Results depend on your targeting and campaign setup — our templates help you start with proven strategies.',
      },
      {
        q: 'How many comments can I post per week?',
        a: 'Up to 3,500 comments per week depending on your plan — compared to LinkedIn\'s 200 connection request limit. That\'s 17x more touchpoints with prospects.',
      },
    ],
  },
  {
    category: 'Plans & Features',
    questions: [
      {
        q: 'Can I connect multiple LinkedIn accounts?',
        a: 'Yes! Starter allows 1 account, Pro allows 3, and Scale allows up to 10 accounts — perfect for agencies and teams.',
      },
      {
        q: 'What\'s the Unified Inbox feature?',
        a: 'Every comment you post can generate replies. Unified Inbox collects all these conversations in one place, so you can turn engagement into qualified leads without missing any opportunities.',
      },
    ],
  },
]

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 md:py-5 flex items-center justify-between text-left gap-4"
      >
        <span className="font-medium text-text-primary text-sm md:text-base">
          {question}
        </span>
        <svg
          className={`w-5 h-5 text-text-secondary flex-shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="pb-4 md:pb-5">
          <p className="text-text-secondary text-sm md:text-base leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <section className="py-16 md:py-24 bg-surface/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 md:mb-12 text-text-primary">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6 md:space-y-8">
          {faqItems.map((category) => (
            <div key={category.category} className="bento-card">
              <h3 className="font-display text-lg font-bold text-accent mb-4">
                {category.category}
              </h3>
              <div>
                {category.questions.map((item) => (
                  <FAQItem key={item.q} question={item.q} answer={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
