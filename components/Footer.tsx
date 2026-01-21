import Image from 'next/image'

const footerLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Blog', href: 'https://www.liseller.com/linkedin-growth-blog' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Strategies', href: 'https://www.liseller.com/linkedin-growth-strategies' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <Image 
              src="/logo-liseller.svg" 
              alt="LiSeller" 
              width={120} 
              height={63}
              className="h-12 w-auto"
            />
          </a>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-text-secondary hover:text-text-primary transition-colors text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-text-secondary text-sm">
            © {new Date().getFullYear()} LiSeller. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
