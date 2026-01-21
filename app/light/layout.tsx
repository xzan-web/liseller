import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'LiSeller - Scale Your LinkedIn Outreach',
  description: 'AI agent that operates 24/7 to enhance your LinkedIn organic growth. Get 500 qualified prospects for $47.',
  keywords: ['LinkedIn', 'AI', 'automation', 'outreach', 'comments', 'engagement', 'lead generation'],
  openGraph: {
    title: 'LiSeller - Scale Your LinkedIn Outreach',
    description: 'AI agent that operates 24/7 to enhance your LinkedIn organic growth.',
    type: 'website',
    url: 'https://www.liseller.com/light',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LiSeller - Scale Your LinkedIn Outreach',
    description: 'AI agent that operates 24/7 to enhance your LinkedIn organic growth.',
  },
}

export default function LightLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="light-theme bg-background min-h-screen">
      {children}
    </div>
  )
}
