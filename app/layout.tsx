import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LiSeller - Scale Your LinkedIn Outreach',
  description: 'AI agent that operates 24/7 to enhance your LinkedIn organic growth. Get 500 qualified prospects for $47.',
  keywords: ['LinkedIn', 'AI', 'automation', 'outreach', 'comments', 'engagement', 'lead generation'],
  openGraph: {
    title: 'LiSeller - Scale Your LinkedIn Outreach',
    description: 'AI agent that operates 24/7 to enhance your LinkedIn organic growth.',
    type: 'website',
    url: 'https://www.liseller.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LiSeller - Scale Your LinkedIn Outreach',
    description: 'AI agent that operates 24/7 to enhance your LinkedIn organic growth.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link 
          href="https://api.fontshare.com/v2/css?f[]=clash-display@700&f[]=satoshi@400;500;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="font-sans antialiased">
        {/* Mesh gradient background */}
        <div className="mesh-gradient">
          <div className="mesh-blob mesh-blob-1" />
          <div className="mesh-blob mesh-blob-2" />
          <div className="mesh-blob mesh-blob-3" />
        </div>
        {children}
      </body>
    </html>
  )
}
