import { MessageCircle, Filter, MessageSquare, Lock } from 'lucide-react'
import CTAButton from './CTAButton'

const benefits = [
  {
    icon: MessageCircle,
    title: 'Engage Your Prospects',
    description: 'LiSeller triggers the first interactions with your prospects. It uses personalized comments that get replies and likes.',
  },
  {
    icon: Filter,
    title: 'Attract the Right Audience',
    description: 'LiSeller uses AI to filter out content irrelevant to your brand. Engage only with the posts that matter to your ideal customers.',
  },
  {
    icon: MessageSquare,
    title: 'Reflect Your Brand',
    description: 'LiSeller crafts comments that match your brand\'s style and voice. Stand out and be truly authentic.',
  },
  {
    icon: Lock,
    title: 'Safe & API-Based',
    description: 'Official LinkedIn API — no browser automation, no account risk. The same technology used by LinkedIn partners.',
  },
]

export default function WhyLiseller() {
  return (
    <section className="py-16 md:py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 text-text-primary">
          Why LiSeller
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="bento-card text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent/10 flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-lg md:text-xl font-bold mb-2 text-text-primary">
                {benefit.title}
              </h3>
              <p className="text-text-secondary text-sm">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <CTAButton href="#start-free-trial" size="large">
            Start Free Trial
          </CTAButton>
          <p className="text-text-secondary text-sm mt-3">
            7 days free · 5 min setup
          </p>
        </div>
      </div>
    </section>
  )
}
